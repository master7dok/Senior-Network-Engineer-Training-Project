/**
 * Batch 5D.2C EVPN Multi-Site, DCI & NDFC Masterclass — Advanced Operations & Troubleshooting (10 Topics):
 * - Category: evpn-multisite-dci-ndfc-masterclass
 * - Subcategory: ms-advanced-operations (10 topics, IDs ms5d2c-ops-*)
 *
 * Reference Environment: EuroForge Multi-Site Fabric
 * - Sites: DC-ALPHA (Site 101), DC-BETA (Site 102), DR-GAMMA (Site 103)
 * - Fabric Nodes: ALPHA/BETA/GAMMA Leaves, Spines, and BGWs
 * - DCI & Route Servers: DCI-CARRIER-A, DCI-CARRIER-B, ISN-RS-01, ISN-RS-02
 * - Controller & Telemetry: ND-CLUSTER-01 (Nexus Dashboard + NDFC + NDI)
 * - Firewalls & Tenants: FW-ALPHA-HA, FW-BETA-HA; TENANT-ERP, TENANT-OT-WMS, TENANT-SHARED
 *
 * Governance notes:
 * - All CLI outputs, telemetry payloads, and verification snippets are Simulated evidence (Device tested: 0).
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

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'evpn-multisite-dci-ndfc-masterclass',
    name: 'EVPN Multi-Site, DCI & NDFC Masterclass',
    icon: '🌍',
    summary: 'Enterprise multi-site VXLAN BGP EVPN fabric engineering on Cisco Nexus 9000 NX-OS 10.4(x) and Nexus Dashboard: Anycast BGWs, Inter-Site Networks, DCI policy, NDFC orchestration, GIR maintenance, and cross-site troubleshooting.'
  };

  const SUB_OPS = {
    id: 'ms-advanced-operations',
    name: 'Advanced Multi-Site Operations & Troubleshooting',
    summary: 'Multi-site operational baselines, gNMI/NX-API telemetry and NTP-correlated syslog, cross-site counter and packet triage, EVPN Multi-Site route visibility, drift auditing, false-green app isolation, selective MTU/DCI faults, backup saturation, controller-vs-ASIC divergence, and major incident command.'
  };

  const PLATFORM_SIM = 'Cisco NX-OS 10.4(x) / Nexus Dashboard (NDFC/NDI) — Simulated evidence';

  const REFS = {
    nxTshoot104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/10_x/troubleshooting/b-cisco-nexus-9000-series-nx-os-troubleshooting-guide-104x.html',
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVerifyEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_verifying_vxlan_bgp_evpn.html',
    nxProgrammability104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/programmability/guide/b-cisco-nexus-9000-series-nx-os-programmability-guide-104x.html',
    nxTelemetry104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/programmability/guide/b-cisco-nexus-9000-series-nx-os-programmability-guide-104x/m-telemetry.html',
    nxSysMgmt104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/system_management/configuration/guide/b-cisco-nexus-9000-series-nx-os-system-management-configuration-guide-104x.html',
    nxEthanalyzer104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/system-management/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-104x/m_configuring_ethanalyzer.html',
    ndfcConfigGuide: 'https://www.cisco.com/c/en/us/td/docs/net_mgmt/nexus_dashboard_fabric_controller/lates/config/guide/ndfc-fabric-controller-config-guide.html',
    ndiUserGuide: 'https://www.cisco.com/c/en/us/td/docs/net_mgmt/nexus_dashboard_insights/lates/user/guide/nd-insights-user-guide.html',
    ndUserGuide: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/sw/nexus_dashboard/lates/user/guide/b_nexus_dashboard_user_guide.html',
    rfc5424: 'https://www.rfc-editor.org/rfc/rfc5424',
    rfc5905: 'https://www.rfc-editor.org/rfc/rfc5905',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136'
  };

  // =========================================================================
  // 1. ms5d2c-ops-baselines-health-kpis
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-baselines-health-kpis',
    title: 'Production Multi-Site Operational Baselines, Capacity Trend Analysis & Golden State Snapshots',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Establish quantitative golden-state operational baselines across DC-ALPHA, DC-BETA, and DR-GAMMA, track TCAM/MAC/EVPN scale trends on NX-OS 10.4(x) hardware, and automate pre-change health snapshots via ND-CLUSTER-01.',
    tags: ['Baselines', 'KPIs', 'Golden State', 'Capacity Planning', 'TCAM', 'EuroForge'],
    overview: 'Troubleshooting a degraded multi-site fabric without a recorded **golden state** forces engineers to guess whether 18,400 EVPN Type-2 routes, 68% LPM TCAM occupancy, or 140 ms DCI RTT to `DR-GAMMA` is a symptom or steady-state normal. In the EuroForge architecture (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, `ISN-RS-01/02`, and `ND-CLUSTER-01`), mature operations define explicit **per-layer KPI envelopes** covering underlay optical DOM margins, BGP EVPN RIB/L2RIB/FIB counts, BGW Anycast VIP vs PIP state, and hardware forwarding tables (`show hardware capacity`). Pairing daily automated snapshots with trend thresholds catches creeping exhaustion—such as silent `/32` Type-2 growth in `TENANT-ERP` or backup window queue drops on `DCI-CARRIER-A`—before an outage occurs.',
    keyConcepts: [
      { term: 'Multi-Site Golden State Snapshot Architecture', detail: 'A golden snapshot captures deterministic read-only telemetry across three planes: (1) Underlay & DCI (`show ip ospf neighbors`, `show bgp ipv4 unicast summary`, optical DOM), (2) Overlay Control Plane (`show bgp l2vpn evpn summary`, `show nve multisite dci-links`, `show l2route summary`), and (3) ASIC Resource Utilization (`show hardware capacity`, `show system internal forwarding`).' },
      { term: 'Hardware Table & TCAM Capacity Headroom Thresholds', detail: 'Nexus 9300/9500 Cloud Scale ASICs enforce hard limits across Host (`/32` IPv4 / MAC), LPM (`/24`–`/31` Type-5), and ACL/QoS TCAM banks. Warning alerts at 70% and critical escalations at 85% prevent silent route installation failures when `TENANT-ERP` or `TENANT-OT-WMS` scales during failovers.' },
      { term: 'DCI Utilization, RTT & Microburst Baselines', detail: 'Baseline `DCI-CARRIER-A` and `DCI-CARRIER-B` not only by 5-minute SNMP averages, but by 10-second/1-second interface queue drops, optical receive power (dBm), and baseline RTT (`DC-ALPHA <-> DC-BETA` vs `DC-ALPHA <-> DR-GAMMA`) to distinguish steady replication growth from carrier reroutes.' },
      { term: 'Steady-State Control-Plane Churn Envelopes', detail: 'Record normal daily BGP EVPN update rates, MAC move counters (`show l2route mac-move`), and ARP suppression hit ratios (`show ip arp suppression-cache statistics`) so abnormal VM migration loops or silent host flapping stand out immediately.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Multi-Site Baseline Collection Pipeline',
        title: 'EuroForge Multi-Site Baseline Collection Pipeline',
        detail: 'ASCII Operational Baseline Pipeline:\n```\n[DC-ALPHA / DC-BETA / DR-GAMMA Leaves, Spines & BGWs] + [ISN-RS-01/02]\n         | (Scheduled NX-API / gNMI / NDFC Pre-Check Snapshots)\n         v\n[ND-CLUSTER-01 (NDFC + NDI)] ---> Golden Baseline Store (T0 / Daily / Pre-Change)\n         |---> Delta Engine: Diffs BGP counts, NVE peers, TCAM %, CRC & Buffer Drops\n         |---> Capacity Forecast: Projects 30/60/90-day Host/LPM/DCI runway\n```'
      },
      {
        term: 'Pre-Change vs Post-Change Delta Discipline',
        title: 'Pre-Change vs Post-Change Delta Discipline',
        detail: 'Every planned change on `ALPHA-BGW-01/02`, `FW-ALPHA-HA`, or `ISN-RS-01/02` compares a fresh snapshot (`T_pre`) against the golden baseline first, then diffs `T_post` against `T_pre`. Comparing against a stale month-old baseline masks gradual drift introduced by prior changes.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Before running baseline collection scripts or `show tech-support` sweeps across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`, stagger heavy CLI/NX-API polling windows and throttle concurrency per site so control-plane CPU on BGWs and `ND-CLUSTER-01` collectors does not spike during peak `TENANT-ERP` trading or batch hours.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Baseline KPI auditing is strictly read-only (`show` / telemetry GET); if an automated collection cron or NDI telemetry sensor group causes elevated `nginx`/`telemetry` CPU on a Leaf or BGW, disable only the new sensor subscription or polling job (`no telemetry` / pause NDFC collection policy) and restore the prior polling interval.'
      },
        { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: synchronize NTP across all fabrics (`DC-ALPHA`/`DC-BETA`/`DR-GAMMA`) and capture clean baseline KPIs before maintenance; unsynchronized telemetry timestamps corrupt root-cause correlation.' }
      ],
    cliConfigs: [
      {
        title: 'EuroForge Golden-State Baseline & ASIC Capacity Sweep on BGW/Leaf (Simulated evidence)',
        label: 'EuroForge Golden-State Baseline & ASIC Capacity Sweep on BGW/Leaf (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Executed on ALPHA-BGW-01 (Site-ID 101) to capture golden state KPIs
show clock
show version | include NXOS:|uptime
show nve multisite dci-links
show nve multisite fabric-links
show bgp l2vpn evpn summary
show nve peers | count
show l2route summary
show hardware capacity forwarding | include Host|LPM|MPLS|Mac
show interface Ethernet1/49-52 counters errors
! Expected: 0 DCI/fabric link drops, 100% expected EVPN peer count, <70% TCAM/LPM`
      },
      {
        title: 'Simulated NX-API / NDFC Baseline KPI Snapshot Record (Simulated evidence)',
        label: 'Simulated NX-API / NDFC Baseline KPI Snapshot Record (Simulated evidence)',
        platform: 'Cisco Nexus Dashboard 4.1+ / NX-API JSON-RPC — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Golden Baseline Diff Record emitted by ND-CLUSTER-01 (10.200.10.50)
{
  "fabric": "EuroForge-MultiSite",
  "timestamp_utc": "2026-12-21T06:00:00Z",
  "sites": {
    "DC-ALPHA": { "site_id": 101, "bgw_vip": "10.101.254.100", "evpn_routes": 18420, "lpm_tcam_pct": 42, "dci_crc_delta": 0 },
    "DC-BETA":  { "site_id": 102, "bgw_vip": "10.102.254.100", "evpn_routes": 18415, "lpm_tcam_pct": 39, "dci_crc_delta": 0 },
    "DR-GAMMA": { "site_id": 103, "bgw_vip": "10.103.254.100", "evpn_routes": 18412, "lpm_tcam_pct": 31, "dci_crc_delta": 0 }
  },
  "tenants_monitored": ["TENANT-ERP", "TENANT-OT-WMS", "TENANT-SHARED"],
  "baseline_status": "WITHIN_ENVELOPE"
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ALPHA-BGW-01` reports clean DCI and fabric links, consistent EVPN route counts (~18.4k across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`), LPM/Host hardware capacity below 70%, and zero CRC deltas in the `ND-CLUSTER-01` golden record.',
    comparisonTable: {
      title: 'EuroForge Multi-Site Operational KPI Envelope & Escalation Thresholds',
      headers: ['KPI Domain', 'Authoritative Probe / Metric', 'Healthy Golden Envelope', 'Warning / Critical Threshold'],
      rows: [
        ['Underlay & DCI Optics', '`show interface transceiver details`, CRC/input errors', 'Rx power within vendor DOM spec; 0 CRC/min', '> 1 CRC/min or Rx within 2 dB of Lo-Warn'],
        ['EVPN Control Plane', '`show bgp l2vpn evpn summary`, `show l2route summary`', 'All `ISN-RS-01/02` & Spine RRs Established; stable PfxRcd', '> 5% sudden route drop or sustained `OutQ` > 0'],
        ['Hardware ASIC Scale', '`show hardware capacity forwarding`', 'Host/MAC/LPM/ACL TCAM < 70% used', '70–84% Warning; >= 85% Critical freeze on new VRFs'],
        ['DCI Microburst & Loss', '1s/10s QoS queue tail-drop & ECN counters', '0 output drops on EF/AF31 queues; < 0.1% BE drop', 'Any drop on `TENANT-ERP` / control-plane DSCP queues'],
        ['Cross-Site Latency', 'IP SLA / synthetic probe `DC-ALPHA <-> DC-BETA / DR-GAMMA`', 'ALPHA-BETA ~4 ms; ALPHA-GAMMA ~18 ms (+/- 1 ms)', '> 25% RTT jump indicating carrier fiber reroute']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly provisioned `TENANT-ERP` subnets fail to forward on older `GAMMA-LEAF-01` while `DC-ALPHA` and `DC-BETA` work normally',
        causes: [
          'LPM/Host hardware table utilization on `GAMMA-LEAF-01` quietly crossed 95% due to un-summarized external BGP routes leaked into `TENANT-SHARED`.',
          'Because capacity trend thresholds were not monitored in `ND-CLUSTER-01`, the ASIC refused new FIB entries while `show bgp l2vpn evpn` still looked green.'
        ],
        resolution: [
          'Compare `show hardware capacity forwarding` on `GAMMA-LEAF-01` against the golden baseline to confirm LPM exhaustion.',
          'Summarize or filter unneeded external prefixes on the border policy, clear or re-trigger FIB programming only after headroom returns below 75%, and add NDI capacity alerts.'
        ]
      },
      {
        symptom: 'Monthly capacity report shows `DCI-CARRIER-A` average utilization at 38%, yet `TENANT-OT-WMS` scanner sessions reset every night',
        causes: [
          'Five-minute SNMP polling averages mask 150-millisecond microbursts during `23:00` storage snapshots that overflow shallow egress buffers on `ALPHA-BGW-01`.',
          'No 1-second/10-second QoS queue drop baseline existed to separate average throughput from burst queue saturation.'
        ],
        resolution: [
          'Enable sub-10-second streaming telemetry on `DCI-CARRIER-A` egress queue drop counters and baseline peak burst occupancy.',
          'Apply traffic shaping / strict-priority QoS separation for `TENANT-OT-WMS` and `TENANT-ERP` control/interactive queues across the DCI.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Defining & Diffing a Multi-Site Golden Baseline Snapshot',
      objectives: [
        'Capture a consistent Layer 1–13 baseline checklist across `ALPHA-BGW-01`, `BETA-BGW-01`, and `ISN-RS-01`',
        'Calculate TCAM/LPM headroom and identify silent saturation masked by 5-minute SNMP averages'
      ],
      steps: [
        'Record `show hardware capacity forwarding`, `show bgp l2vpn evpn summary`, and `show nve multisite dci-links` outputs as baseline `T0` for all three EuroForge sites.',
        'Simulate adding 4,000 external `/24` Type-5 prefixes to `TENANT-SHARED` and evaluate the delta in LPM percentage and `show l2route summary`.',
        'Document warning (70%) and critical (85%) escalation triggers plus pre-change/post-change snapshot gates in your site runbook.'
      ]
    },
    interviewQA: [
      { q: 'Why do 5-minute SNMP interface graphs frequently miss DCI congestion in multi-site EVPN fabrics?', a: 'B1-B2: Five-minute averages smooth out brief traffic spikes, hiding packet drops that hurt live applications. Senior Detail: Replication bursts or TCP incast fill 100G egress buffers in tens of milliseconds. Averaged over 300 seconds, a 100% burst lasting 2 seconds barely registers on SNMP, whereas 1-second gNMI/MDT queue drop counters and `show queuing interface` tail-drop deltas expose the exact congestion window. Follow-up: Which EuroForge paths require sub-10s queue telemetry? `DCI-CARRIER-A`, `DCI-CARRIER-B`, and `FW-ALPHA-HA`/`FW-BETA-HA` service-insertion trunks.', difficulty: 'Foundation' },
      { q: 'What belongs in a minimal yet authoritative multi-site golden state snapshot before changing a BGW?', a: 'B1-B2: Capture BGP EVPN counts, NVE peers/DCI link status, hardware capacity, and interface error counters before touching config. Senior Detail: On `ALPHA-BGW-01/02`, snapshot `show nve multisite dci-links`, `show nve multisite fabric-links`, `show bgp l2vpn evpn summary`, `show l2route summary`, `show hardware capacity forwarding`, and `show interface counters errors` with synchronized UTC timestamps. That dataset lets you immediately diff control-plane loss vs ASIC exhaustion vs optical errors after the change. Follow-up: Why compare post-change against `T_pre` rather than a 30-day-old baseline? Prior approved changes distort month-old baselines and obscure regressions caused by the current change.', difficulty: 'Intermediate' },
      { q: 'How can `show bgp l2vpn evpn` report full route convergence while a Leaf drops packets for a newly added `TENANT-ERP` subnet?', a: 'B1-B2: Control-plane BGP can hold a route even if the switch hardware table is full and cannot install it. Senior Detail: When Host or LPM TCAM reaches 100% on a Nexus 9300 Leaf, MP-BGP continues accepting EVPN Type-2/Type-5 routes into `Adj-RIB-In` and RIB, while ULIB/FIB installation fails or silently defers (`show forwarding route` missing the prefix). Tracking `show hardware capacity forwarding` against a 70%/85% baseline prevents hitting this silent control-plane/data-plane split. Follow-up: Which NX-OS command verifies whether a prefix actually reached the ASIC FIB? `show forwarding ipv4 route <prefix> vrf <tenant>` (or `show system internal forwarding`).', difficulty: 'Senior' },
      { q: 'Design a capacity trend governance policy for EuroForge as `TENANT-ERP`, `TENANT-OT-WMS`, and `TENANT-SHARED` double in VM density over 12 months.', a: 'B1-B2: Track MAC, IP host, LPM, and DCI bandwidth growth monthly and trigger action well before hitting hardware limits. Senior Detail: Collect daily gNMI/NDFC snapshots into `ND-CLUSTER-01`, compute 30/90-day linear and peak-burst projections per Leaf hardware profile, enforce a hard 75% VRF/LPM admission gate in NDFC templates, and validate `DR-GAMMA` failover headroom assuming full active workload migration from `DC-ALPHA`. Include quarterly Type-5 summarization audits on `FW-ALPHA-HA`/`FW-BETA-HA` borders. Follow-up: Why size `DR-GAMMA` for `DC-ALPHA` failure rather than steady-state load? A site evacuation shifts 100% of `TENANT-ERP` host routes and DCI east-west traffic onto `DR-GAMMA` BGWs simultaneously.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'Cisco Nexus Dashboard Insights User Guide', url: REFS.ndiUserGuide },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Verification Guide 10.4(x)', url: REFS.nxVerifyEvpn104 }
    ]
  });

  // =========================================================================
  // 2. ms5d2c-ops-telemetry-syslog-ntp
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-telemetry-syslog-ntp',
    title: 'Streaming Telemetry (gNMI/NX-API), Syslog Correlation, Accurate NTP Timestamps & Controller Event Streams',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build sub-second observability across EuroForge using NX-OS 10.4(x) Model-Driven Telemetry (gNMI/gRPC), NX-API, RFC 5424 syslog correlation, strict Stratum-1/2 NTP discipline, and ND-CLUSTER-01 event streams.',
    tags: ['Telemetry', 'gNMI', 'NX-API', 'Syslog', 'NTP', 'Nexus Dashboard'],
    overview: 'Correlating a cross-site micro-outage between `DC-ALPHA`, `ISN-RS-01`, and `DC-BETA` is impossible if `ALPHA-BGW-01` logs timestamps in local CEST without millisecond precision while `BETA-LEAF-02` drifts 14 seconds behind UTC. Modern NX-OS 10.4(x) operations combine **Model-Driven Telemetry (MDT)** via gNMI/gRPC dial-out and dial-in sensors, **NX-API REST/JSON-RPC** for on-demand state snapshots, structured **RFC 5424 syslog** with `service timestamps log datetime msec show-timezone`, and **Nexus Dashboard Insights (`ND-CLUSTER-01`)** event streams. Accurate **NTP** synchronization (RFC 5905) across every Leaf, Spine, BGW, ISN route server, and firewall turns scattered logs into a single causal timeline.',
    keyConcepts: [
      { term: 'Model-Driven Telemetry (gNMI / gRPC Dial-Out & Dial-In)', detail: 'Unlike periodic SNMP MIB walks, NX-OS 10.4(x) `feature telemetry` streams structured DME/YANG paths (such as `sys/bgp`, `sys/eps/epId-1`, `sys/intf/phys-*`) in GPB or JSON over gRPC at 1–10 second intervals or `on-change` triggers directly to `ND-CLUSTER-01` collectors.' },
      { term: 'NTP Millisecond Accuracy & Timezone Discipline', detail: 'Every node in `DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, and `ISN-RS-01/02` must synchronize to redundant internal NTP servers (`10.200.10.20`, `10.200.10.21`) over `VRF management` with `clock timezone UTC 0 0` and `logging timestamp milliseconds` so cross-site BGP flaps, BFD timeouts, and firewall resets align to the exact millisecond.' },
      { term: 'On-Change Event Streams vs Periodic Cadence Sensors', detail: 'Use **on-change** subscriptions for state transitions (BGP peer state, NVE peer up/down, interface oper-status, MAC moves) and **cadence** subscriptions (e.g., 5s–10s) for counters (egress queue drops, CRC deltas, CPU/TCAM) to avoid flooding collector pipelines while preserving transient spikes.' },
      { term: 'Syslog + NDI Controller Event Correlation', detail: 'Correlating NX-OS syslog (`%BGP-5-ADJCHANGE`, `%BFD-5-SESSION_STATE_DOWN`, `%NVE-5-PEER_STATE`) with `ND-CLUSTER-01` NDFC deployment audit logs immediately reveals whether a fault followed a controller template push, a carrier link flap, or an unscheduled manual CLI edit.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Unified Telemetry, Syslog & NTP Correlation Architecture',
        title: 'EuroForge Unified Telemetry, Syslog & NTP Correlation Architecture',
        detail: 'ASCII Observability Architecture:\n```\n[ALPHA/BETA/GAMMA Leaves, Spines, BGWs] + [ISN-RS-01/02] + [FW-ALPHA/BETA-HA]\n   |-- NTP (UDP 123, UTC msec) <-------- [NTP Core 10.200.10.20 / .21]\n   |-- gRPC MDT / gNMI (TCP 50004) ----> [ND-CLUSTER-01 NDI Collector 10.200.10.60]\n   |-- RFC 5424 Syslog (msec UTC) -----> [Central SIEM + NDI Log Correlator]\n   |-- NDFC Audit Stream --------------> [Change vs Fault Correlation Timeline]\n```'
      },
      {
        term: 'Management VRF Source-Interface Consistency',
        title: 'Management VRF Source-Interface Consistency',
        detail: 'Pin NTP, syslog, and telemetry dial-out destinations to `use-vrf management` (`mgmt0`) or a dedicated out-of-band/in-band telemetry loopback consistently across all sites. Mixing in-band `default` VRF syslog with OOB `management` gNMI creates blind spots precisely when the underlay or DCI flaps.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never deploy aggressive 1-second dial-out telemetry subscriptions across broad DME subtrees (`depth unbounded` on full RIB/MAC tables) on production Leaves or BGWs without verifying collector ingest capacity and switch `telemetry` process CPU; oversized subscriptions can queue or drop GPB messages and saturate management uplinks.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Stage telemetry changes via `checkpoint pre-telemetry` and bind new sensor groups to a single canary Leaf (`ALPHA-LEAF-01`) first. If switch CPU or collector lag increases, remove only the new `subscription` ID (`no subscription 610`) or roll back cleanly without impacting BGP/NVE forwarding.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure UTC Millisecond NTP, Structured Syslog & NX-OS 10.4(x) MDT Telemetry (Simulated evidence)',
        label: 'Configure UTC Millisecond NTP, Structured Syslog & NX-OS 10.4(x) MDT Telemetry (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  clock timezone UTC 0 0
  ntp server 10.200.10.20 prefer use-vrf management
  ntp server 10.200.10.21 use-vrf management
  ntp source-interface mgmt0
  logging timestamp milliseconds
  logging server 10.200.10.20 6 use-vrf management facility local6
  feature telemetry
  telemetry
    destination-profile
      use-vrf management
    destination-group 101
      ip address 10.200.10.60 port 50004 protocol gRPC encoding GPB
    sensor-group 201
      path sys/bgp/inst/dom-default/peer depth 1
      path sys/eps/epId-1/nws depth 1
    subscription 601
      snsr-grp 201 sample-interval 5000
      dst-grp 101`
      },
      {
        title: 'Correlated Cross-Site Syslog & Telemetry Verification Output (Simulated evidence)',
        label: 'Correlated Cross-Site Syslog & Telemetry Verification Output (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ntp peer-status
! Peer 10.200.10.20: Stratum 2, Reach 377, Offset +0.42 ms (Synced)
show telemetry transport
! Session 101 -> 10.200.10.60:50004 | Status: Connected | Protocol: gRPC/GPB
show logging last 6
! 2026-12-21T02:14:08.112Z ALPHA-BGW-01 %BFD-5-SESSION_STATE_DOWN: BFD session to 10.250.1.2 (DCI-CARRIER-A) down
! 2026-12-21T02:14:08.118Z ISN-RS-01    %BGP-5-ADJCHANGE: neighbor 10.101.254.100 Down - BFD Session Down
! 2026-12-21T02:14:08.129Z BETA-BGW-01  %BGP-5-ADJCHANGE: EVPN route withdrawn via 10.101.254.100`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ntp peer-status` confirms sub-millisecond offset synchronization across sites, `show telemetry transport` shows an active gRPC/GPB session to `ND-CLUSTER-01`, and UTC millisecond syslogs reconstruct the exact 17 ms propagation from `ALPHA-BGW-01` BFD loss to `BETA-BGW-01` route withdrawal.',
    comparisonTable: {
      title: 'Multi-Site Observability Mechanisms in NX-OS 10.4(x) & Nexus Dashboard',
      headers: ['Telemetry Plane', 'Transport / Protocol', 'Cadence / Trigger', 'Primary Operational Use Case'],
      rows: [
        ['Model-Driven Telemetry (Dial-Out)', 'gRPC / GPB or JSON', '5s–10s cadence or on-change', 'Continuous interface, queue drop, BGP, and NVE KPI streaming to `ND-CLUSTER-01`'],
        ['gNMI Dial-In', 'gRPC / Protobuf (TLS)', 'On-demand / streaming subscribe', 'Collector-initiated queries and targeted automation verification'],
        ['NX-API REST / JSON-RPC', 'HTTPS (`POST /ins`)', 'On-demand / pre-post change', 'Structured CLI/DME snapshots for golden-state diffing and CI checks'],
        ['Syslog (RFC 5424 / msec UTC)', 'UDP/TCP 514 or TLS 6514', 'Event-driven (immediate)', 'Fault causality ordering across `DC-ALPHA`, `ISN-RS-01`, `DC-BETA`, and `FW-ALPHA-HA`'],
        ['SNMPv3 Polling / Traps', 'UDP 161/162', '60s–300s legacy polling', 'Basic chassis environmental fallback; insufficient for microbursts']
      ]
    },
    troubleshooting: [
      {
        symptom: '`ND-CLUSTER-01` NDI timeline shows `BETA-BGW-01` withdrew routes 8 seconds BEFORE `ALPHA-BGW-01` logged an interface flap',
        causes: [
          '`ALPHA-BGW-01` lacked `clock timezone UTC 0 0` or its `ntp server` pointed to `default` VRF instead of `use-vrf management`, causing clock drift.',
          'Without synchronized NTP `Reach 377` and `logging timestamp milliseconds`, log correlation inverts cause and effect.'
        ],
        resolution: [
          'Standardize `clock timezone UTC 0 0`, `ntp server ... use-vrf management`, and `logging timestamp milliseconds` across all EuroForge fabrics.',
          'Validate `show ntp peer-status` offset < 5 ms on every Leaf, Spine, BGW, ISN, and firewall before trusting cross-site causality.'
        ]
      },
      {
        symptom: 'gRPC telemetry session on `ALPHA-LEAF-02` drops intermittently during `TENANT-ERP` burst events, leaving gaps in NDI dashboards',
        causes: [
          'Telemetry `destination-profile` was bound to the in-band `default` VRF over a congested link rather than `use-vrf management`, or the sensor group queried `depth unbounded` on a massive BGP table.',
          'TCP backpressure on `mgmt0` caused the NX-OS telemetry agent to drop buffered GPB frames.'
        ],
        resolution: [
          'Scope sensor paths to targeted DME subtrees (`depth 1`) and split on-change event subscriptions from 10-second counter subscriptions.',
          'Pin `use-vrf management` in `destination-profile` and verify `show telemetry transport` shows zero `Dropped` messages.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Correlating Cross-Site BFD & EVPN Events via UTC Syslog and gNMI',
      objectives: [
        'Validate sub-5 ms NTP sync and UTC millisecond logging across two sites and an ISN route server',
        'Verify gRPC telemetry transport and trace an event sequence across `ALPHA-BGW-01`, `ISN-RS-01`, and `BETA-BGW-01`'
      ],
      steps: [
        'Audit `show ntp peer-status` and `show running-config | include logging|ntp|clock` on `ALPHA-BGW-01`, `ISN-RS-01`, and `BETA-BGW-01`.',
        'Enable `feature telemetry` with a scoped `sys/bgp` and `sys/eps` sensor group toward `10.200.10.60:50004` (`use-vrf management`) and verify `show telemetry transport`.',
        'Simulate a controlled BFD hold-timer drop on `DCI-CARRIER-A` and reconstruct the millisecond timeline across all three nodes.'
      ]
    },
    interviewQA: [
      { q: 'Why must all multi-site Nexus switches log in UTC with millisecond timestamps and synchronized NTP rather than local site timezones?', a: 'B1-B2: Different timezones or drifted clocks make it impossible to tell which site failed first during an outage. Senior Detail: When `DC-ALPHA` (CET), `DR-GAMMA` (GMT), and `ND-CLUSTER-01` (UTC) log events across an EVPN Multi-Site flap, a 1-second or 1-hour offset scrambles causal ordering between BFD down, BGP withdraw, and firewall failover. Enforcing `clock timezone UTC 0 0`, `logging timestamp milliseconds`, and Stratum-2 NTP (`Reach 377`) keeps event correlation accurate within single-digit milliseconds. Follow-up: What happens if NTP points to `default` VRF on a Leaf whose `mgmt0` is the only path to the NTP server? NTP stays unsynchronized (`Reach 0`) unless `use-vrf management` is specified.', difficulty: 'Foundation' },
      { q: 'What is the operational difference between gNMI dial-out telemetry and NX-API REST snapshots on NX-OS 10.4(x)?', a: 'B1-B2: Telemetry streams live updates continuously, while NX-API runs on-demand queries for state checks. Senior Detail: Model-Driven Telemetry pushes DME/YANG updates continuously over gRPC/GPB (cadence or `on-change`) to `ND-CLUSTER-01` for trend and anomaly detection. NX-API REST/JSON-RPC provides request-response access to structured CLI or DME objects—ideal for deterministic pre-change/post-change baseline diffs and automated CI verification. Follow-up: Why avoid `depth unbounded` on high-churn BGP tables in a 1-second MDT subscription? It spikes switch CPU and risks collector backpressure drops.', difficulty: 'Intermediate' },
      { q: 'How do you prevent telemetry and syslog blind spots during a severe DCI or Spine-Leaf underlay outage?', a: 'B1-B2: Send logs and telemetry over the out-of-band management network (`mgmt0`) whenever possible so data-plane failures cannot block monitoring. Senior Detail: In EuroForge, binding `telemetry destination-profile use-vrf management`, `logging server ... use-vrf management`, and `ntp ... use-vrf management` isolates observability traffic onto dedicated OOB switches. If an OOB failure occurs or in-band telemetry is also required, maintain dual collectors with deterministic VRF routing so at least one telemetry plane survives. Follow-up: What should you check on NX-OS if `show telemetry transport` shows `Reconnecting`? Verify `use-vrf management` reachability, TCP port 50004 firewall rules, and TLS certificate validity.', difficulty: 'Senior' },
      { q: 'During an intermittent `TENANT-ERP` slowdown across `DC-ALPHA` and `DC-BETA`, syslog is clean, yet users report 3-second freezes every hour. How do you adapt telemetry to catch it?', a: 'B1-B2: Syslog only logs link/peer state changes, so you need short-interval queue and counter telemetry to catch traffic bursts. Senior Detail: Add 1-to-5-second MDT cadence subscriptions on egress QoS queue drops, pause frames, `DCI-CARRIER-A/B` microburst watermarks, and `on-change` MAC-move DME paths (`show l2route mac-move`), correlated with `FW-ALPHA-HA` session table exhaustion logs. Correlating those millisecond timestamps against application trace logs exposes transient congestion or L2 loop churn that never triggers an interface-down syslog. Follow-up: Once isolated, why scale back unnecessary 1-second sensors? Reducing persistent telemetry cadence preserves collector storage and switch control-plane headroom.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Programmability Guide 10.4(x) — Model-Driven Telemetry', url: REFS.nxTelemetry104 },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104 },
      { label: 'RFC 5424 — The Syslog Protocol', url: REFS.rfc5424 },
      { label: 'RFC 5905 — Network Time Protocol Version 4', url: REFS.rfc5905 }
    ]
  });

  // =========================================================================
  // 3. ms5d2c-ops-cross-site-packet-triage
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-cross-site-packet-triage',
    title: 'Cross-Site Interface Error Analysis (show interface counters errors), Underlay Convergence & Cross-Site Packet Capture Triage',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose silent Layer 1 optical degradation across DCI trunks, trace underlay IGP/BFD convergence flaps across Spine ECMP paths, and capture VXLAN-encapsulated control and data traffic safely using Ethanalyzer and ERSPAN.',
    tags: ['Counters Errors', 'Optical DOM', 'Underlay Convergence', 'Ethanalyzer', 'ERSPAN', 'Packet Capture'],
    overview: 'A link does not need to drop `line-protocol` to cripple multi-site throughput. A single dirty 100G QSFP28 fiber on `ALPHA-BGW-01` facing `DCI-CARRIER-A` can accumulate `FCS-Err` and `Rcv-Err` counters at 10^-5 BER—low enough to keep BGP/BFD alive via small keepalives while shredding 1450-byte `TENANT-ERP` TCP flows on one ECMP hash bucket. Effective cross-site triage pairs **physical/ASIC error counter isolation** (`show interface counters errors`, `show interface transceiver details`, `show hardware internal errors`) with **underlay convergence correlation** (`show bfd neighbors`, `show ip ospf event-history`) and **targeted packet capture** (`ethanalyzer` for CPU/control-plane traffic and hardware **SPAN/ERSPAN** for ASIC data-plane transit).',
    keyConcepts: [
      { term: 'Silent Optical Degradation & ECMP Polarization', detail: 'Because small BGP/BFD control packets (~64–90 bytes) have far lower bit-error probability than 1500+ byte VXLAN frames, a failing fiber or marginal SFP/QSFP optics lane causes selective TCP retransmissions only for flows hashing onto that physical link.' },
      { term: 'Ethanalyzer Scope Boundary (Control Plane vs Data Plane)', detail: 'On Nexus 9000, `ethanalyzer local interface inband` captures **only traffic punted to or sourced by the supervisor CPU** (BGP, OSPF, ARP, ICMP to SVI, glean). Hardware-switched VXLAN transit flows between `DC-ALPHA` and `DC-BETA` bypass the CPU entirely and require hardware **SPAN** or **ERSPAN**.' },
      { term: 'Underlay IGP / BFD Flap & Dampening Behavior', detail: 'Repeated sub-second optical flaps on `DCI-CARRIER-A` trigger rapid BFD drops (`3 x 50 ms` or `3 x 300 ms`), causing ECMP re-hashing and BGP next-hop churn. Without `carrier-delay` or IP Event Dampening, a flapping link continuously blackholes flows during each SPF/BGP reconvergence cycle.' },
      { term: 'Cross-Site VXLAN Outer vs Inner Capture Matching', detail: 'When using ERSPAN or an external capture tap on `ALPHA-BGW-01` and `BETA-BGW-01`, filter on outer UDP port `4789` and outer VTEP VIPs (`10.101.254.100` <-> `10.102.254.100`), then inspect inner `VNI`, inner DSCP, and `Don\'t Fragment (DF)` / TCP MSS flags to prove whether drops happen inside the DCI or at an edge host.' }
    ],
    architectureDetails: [
      {
        term: 'Control-Plane (Ethanalyzer) vs Data-Plane (ERSPAN) Capture Boundary',
        title: 'Control-Plane (Ethanalyzer) vs Data-Plane (ERSPAN) Capture Boundary',
        detail: 'ASCII Packet Capture Scope:\n```\n[Server Flow] -> [ALPHA-LEAF-01] -> [ALPHA-BGW-01 ASIC] ===(UDP 4789)===> [DCI-CARRIER-A]\n                       |                    |\n                (CPU-punted BGP/ARP)   (HW-Switched Transit)\n                       v                    v\n                 [Ethanalyzer]       [SPAN / ERSPAN Session]\n                 (Control Plane)     (Data Plane Outer+Inner)\n```'
      },
      {
        term: 'Cross-Site Capture Synchronization Workflow',
        title: 'Cross-Site Capture Synchronization Workflow',
        detail: 'Always run simultaneous captures on egress of `ALPHA-BGW-01` (`DCI-CARRIER-A`) and ingress of `BETA-BGW-01` (`DCI-CARRIER-A`) bounded by identical 5-tuple filters and NTP UTC timestamps. Comparing egress-sent vs ingress-received packet counts definitively proves whether the carrier dropped packets in transit.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never run unfiltered `ethanalyzer` (`limit-captured-frames 0` without a strict `capture-filter`) or unthrottled ERSPAN across a 100G DCI trunk during peak production; excessive CPU capture or un-sampled ERSPAN replication can overload the supervisor CoPP queue or double DCI link utilization.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Always specify `limit-captured-frames 500` and strict `capture-filter` expressions in `ethanalyzer`, and configure ERSPAN sessions with `mtu 1500` / rate-limited ACLs in `shut` state until verified. Remove diagnostic monitor sessions (`no monitor session 10`) immediately after capturing evidence, or drain a degraded DCI member cleanly using `bgp graceful-shutdown` before replacing optics.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect DCI Interface Errors, Optical DOM & Underlay Convergence (Simulated evidence)',
        label: 'Inspect DCI Interface Errors, Optical DOM & Underlay Convergence (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Executed on ALPHA-BGW-01 (Site-ID 101)
show interface Ethernet1/49 counters errors
! Port       Align-Err  FCS-Err  Xmit-Err  Rcv-Err  UnderSize  OutDiscards
! Eth1/49            0    14820         0    14820          0            0
show interface Ethernet1/49 transceiver details | include Lane|Rx Power|Tx Power|Alarm
! Lane 2 Rx Power: -11.84 dBm (Low Warning -10.50 dBm)
show bfd neighbors details | include OurAddr|NeighAddr|State|Up/Down
show ip ospf event-history adjacency | last 10`
      },
      {
        title: 'Scoped Ethanalyzer Control-Plane & ERSPAN Data-Plane Capture (Simulated evidence)',
        label: 'Scoped Ethanalyzer Control-Plane & ERSPAN Data-Plane Capture (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! 1) Control-plane capture (CPU-bound BGP/BFD to ISN-RS-01 only)
ethanalyzer local interface inband capture-filter "host 10.250.250.1 and (port 179 or port 3784)" limit-captured-frames 200 display-filter "bgp or bfd"

! 2) Hardware data-plane ERSPAN for VXLAN outer UDP 4789 (bounded by ACL)
ip access-list ACL-ERSPAN-VXLAN
  10 permit udp host 10.101.254.100 host 10.102.254.100 eq 4789
monitor session 10 type erspan-source
  description Triage-DCI-CARRIER-A-VXLAN
  source interface Ethernet1/49 both
  filter access-group ACL-ERSPAN-VXLAN
  destination ip 10.200.10.65
  erspan-id 101
  vrf default
  mtu 1500
  no shut`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 counters errors` exposes 14,820 `FCS-Err`/`Rcv-Err` tied to a `-11.84 dBm` low-Rx optical lane on `DCI-CARRIER-A`, while scoped `ethanalyzer` isolates BGP/BFD control traffic and ACL-filtered ERSPAN captures hardware-forwarded VXLAN UDP 4789 frames.',
    comparisonTable: {
      title: 'Cross-Site Counter & Packet Capture Diagnostic Matrix',
      headers: ['Fault Signature', 'Primary NX-OS Evidence', 'Capture / Isolation Tool', 'Root Cause vs Next Action'],
      rows: [
        ['`FCS-Err` / `Rcv-Err` climbing, `OutDiscards` = 0', '`show interface counters errors` + `transceiver details`', 'Optical DOM check; no packet capture needed first', 'Dirty fiber, failing QSFP28, or carrier DWDM attenuation; drain BGP & replace/clean'],
        ['`OutDiscards` climbing, `FCS-Err` = 0', '`show queuing interface` + MDT 1s drops', 'ACL-filtered ERSPAN checking inner DSCP/burst', 'Egress buffer exhaustion / microbursts on DCI; adjust QoS shaping/ECMP'],
        ['BGP/BFD flapping without physical down', '`show bfd neighbors`, `show ip ospf event-history`', '`ethanalyzer` filter `port 179 or port 3784`', 'Underlay congestion, CoPP drop, or carrier micro-interruptions'],
        ['VXLAN data packets lost silently in transit', '`show forwarding` + simultaneous BGW counters', 'ACL-filtered ERSPAN on `ALPHA-BGW-01` & `BETA-BGW-01`', 'Compares outer UDP 4789 egress vs ingress to prove carrier vs fabric drop']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Half of `TENANT-ERP` TCP connections between `DC-ALPHA` and `DC-BETA` stall at ~400 KB/s while `ping` between BGWs shows 0% loss',
        causes: [
          'Optical lane 2 on `ALPHA-BGW-01` `Eth1/49` (`DCI-CARRIER-A`) has `-11.84 dBm` Rx power and accumulating `FCS-Err`, dropping ~1.5% of 1500B frames.',
          '64-byte ICMP test packets mostly pass and hash across healthy ECMP links (`DCI-CARRIER-B`), creating a false-clean impression.'
        ],
        resolution: [
          'Run `show interface counters errors` and `show interface transceiver details` across all DCI uplinks on `ALPHA-BGW-01/02` and `BETA-BGW-01/02`.',
          'Gracefully drain `Eth1/49` via `bgp graceful-shutdown` or interface `shutdown` after confirming `DCI-CARRIER-B` headroom, then clean/replace the optic.'
        ]
      },
      {
        symptom: 'Engineer ran `ethanalyzer local interface inband` on `ALPHA-BGW-01` and saw zero `TENANT-ERP` VXLAN packets, concluding traffic never reached the BGW',
        causes: [
          '`ethanalyzer` captures only supervisor CPU-punted frames, whereas normal VXLAN encapsulation/decapsulation runs at line rate in the Cloud Scale ASIC.',
          'Misinterpreting CPU capture absence as data-plane absence wastes incident time on healthy control-plane components.'
        ],
        resolution: [
          'Use ACL-filtered `monitor session type erspan-source` on the BGW DCI/fabric interface or check hardware counters (`show policy-map interface` / `show hardware`).',
          'Verify matching outer UDP 4789 counters on `ALPHA-BGW-01` egress and `BETA-BGW-01` ingress.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Isolating Dirty-Fiber ECMP Drops vs Hardware-Switched VXLAN Captures',
      objectives: [
        'Distinguish optical `FCS-Err` anomalies from congestion `OutDiscards` across dual DCI carriers',
        'Build an ACL-scoped ERSPAN filter for outer VXLAN UDP 4789 traffic without overloading CPU or DCI bandwidth'
      ],
      steps: [
        'Inspect `show interface counters errors` and `show interface transceiver details` across `Eth1/49-52` on `ALPHA-BGW-01` and `BETA-BGW-01`.',
        'Construct an `ethanalyzer` command matching only `ISN-RS-01` BGP/BFD traffic (`limit-captured-frames 200`).',
        'Configure a bounded ERSPAN `monitor session` matching outer UDP `4789` between `10.101.254.100` and `10.102.254.100`, verify packet inspection, then cleanly remove the session.'
      ]
    },
    interviewQA: [
      { q: 'What is the single biggest mistake engineers make when using `ethanalyzer` on a Cisco Nexus 9000 VXLAN BGW?', a: 'B1-B2: Expecting `ethanalyzer` to show regular server-to-server VXLAN data packets. Senior Detail: `ethanalyzer` only captures frames punted to or generated by the supervisor CPU (BGP, OSPF, BFD, ARP, ICMP to SVI). Hardware-forwarded VXLAN packets between `DC-ALPHA` and `DC-BETA` stay inside the Cloud Scale ASIC pipeline and never touch the CPU. Use hardware SPAN/ERSPAN to inspect transit VXLAN frames. Follow-up: What risk occurs if you run `ethanalyzer` without `limit-captured-frames` or filters during a storm? High CPU or missed CoPP control packets.', difficulty: 'Foundation' },
      { q: 'How do `FCS-Err` and `OutDiscards` in `show interface counters errors` point to completely different root causes on `DCI-CARRIER-A`?', a: 'B1-B2: `FCS-Err` indicates physical link/optic corruption, while `OutDiscards` indicates queue congestion drops. Senior Detail: Rising `FCS-Err`/`Rcv-Err` signals corrupted bits arriving from a bad QSFP28, dirty patch panel, or carrier optical span. Rising `OutDiscards` means packets arrived intact but exceeded egress buffer depth due to DCI oversubscription, microbursts, or missing QoS shaping. Follow-up: Why can a 1% `FCS-Err` rate leave `BGP Established` intact while breaking `TENANT-ERP`? Keepalives are tiny and retryable, whereas TCP throughput collapses under 1% packet loss.', difficulty: 'Intermediate' },
      { q: 'When capturing VXLAN packets across `DC-ALPHA` and `DC-BETA` via ERSPAN, why filter by outer VTEP VIPs and run captures at both sites simultaneously?', a: 'B1-B2: Matching outer UDP 4789 keeps capture volume low, and comparing both ends proves whether the carrier dropped packets. Senior Detail: An ACL matching `udp host 10.101.254.100 host 10.102.254.100 eq 4789` avoids capturing unrelated local rack traffic. Comparing sequence numbers or inner IP IDs leaving `ALPHA-BGW-01` against those arriving at `BETA-BGW-01` isolates carrier transit drops from downstream Leaf/firewall drops in minutes. Follow-up: Why set `mtu 1500` or truncate ERSPAN frames when capturing 9000-byte jumbo flows? To prevent ERSPAN encapsulation itself from fragmenting or saturating the monitoring link.', difficulty: 'Senior' },
      { q: 'A carrier insists `DCI-CARRIER-A` is clean, yet `show bfd neighbors` on `ALPHA-BGW-01` logged three 400 ms flaps overnight with zero `FCS-Err` increments. How do you prove where the fault lies?', a: 'B1-B2: Check CoPP drops, optical Rx power history, and carrier protection-switch events alongside BFD timestamps. Senior Detail: Clean optical protection switches (APS/ROADM reroutes) or micro-outages in carrier Ethernet rings can drop frames for 200–400 ms without producing malformed FCS frames. Correlate UTC millisecond `BFD-5-SESSION_STATE_DOWN` timestamps with `show policy-map interface control-plane` (ruling out local CoPP starvation), `show interface transceiver details` DOM history, and `ISN-RS-01` simultaneous peer logs. If `ALPHA-BGW-01` and `BETA-BGW-01` drop BFD toward `ISN-RS-01` on `DCI-CARRIER-A` at the exact millisecond while `DCI-CARRIER-B` stays solid, you have objective carrier-path proof. Follow-up: How can you reduce false BFD flaps during sub-50 ms optical protection? Tune BFD timers (e.g., `300 ms x 3`) above optical APS switchover time.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Ethanalyzer Configuration Guide 10.4(x)', url: REFS.nxEthanalyzer104 },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });

  // =========================================================================
  // 4. ms5d2c-ops-evpn-route-visibility
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-evpn-route-visibility',
    title: 'Cross-Site EVPN Route Visibility (show bgp l2vpn evpn, show nve peers, show nve multisite) & Change Correlation',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace EVPN Type-2, Type-3, and Type-5 route rewrite chains across Local Leaf -> Site BGW -> ISN-RS -> Remote BGW -> Remote Leaf, verify Multi-Site VIP/PIP state, and correlate route anomalies with recent policy changes.',
    tags: ['EVPN Visibility', 'NVE Multisite', 'BGW', 'Type-2', 'Type-5', 'ISN-RS'],
    overview: 'In a single EVPN fabric, a host route has one next-hop: the originating Leaf VTEP. Across EuroForge Multi-Site, a **Border Gateway (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`, `GAMMA-BGW-01/02`)** acts as a **next-hop-self VXLAN relay**, terminating local intra-site tunnels on its `Loopback0/1` VTEP and re-originating EVPN Type-2/Type-3/Type-5 routes across `DCI-CARRIER-A/B` toward `ISN-RS-01/02` with its **Multi-Site Anycast VIP** (`10.101.254.100`). Mastering cross-site visibility means verifying three decoupled planes in order: (1) `show nve multisite` state (VIP, DCI-links, Fabric-links), (2) `show nve peers` split between Fabric-side VTEPs and Remote BGW VIPs, and (3) `show bgp l2vpn evpn` + `show l2route` next-hop/RT/VNI rewrites—all correlated against recent NDFC/CLI change timelines.',
    keyConcepts: [
      { term: 'Multi-Site BGW Next-Hop Rewrite (Fabric VTEP <-> Anycast VIP)', detail: '`ALPHA-BGW-01` learns `TENANT-ERP` host `10.11.10.50/32` from `ALPHA-LEAF-01` (`10.101.0.11`), re-originates the EVPN Type-2/Type-5 NLRI to `ISN-RS-01/02` with next-hop `10.101.254.100` (Anycast VIP), and `BETA-BGW-01` rewrites it again to its local `10.102.254.100` (or `BETA-BGW` VTEP) for `DC-BETA` Leaves.' },
      { term: 'DCI-Links vs Fabric-Links Split-Horizon & DF Election', detail: '`show nve multisite dci-links` and `show nve multisite fabric-links` determine whether a BGW is permitted to forward BUM/unicast between intra-site fabric and DCI. If all DCI links fail, a BGW withdraws its Anycast VIP or blocks fabric-to-DCI bridging to prevent asymmetric blackholing.' },
      { term: 'NVE Peer Segmentation & Route-Target Consistency', detail: 'On `ALPHA-BGW-01`, `show nve peers` lists intra-site Leaves under `Fabric` peer-type and `DC-BETA`/`DR-GAMMA` BGW VIPs under `DCI` peer-type. Missing `DCI` peers despite `BGP Established` usually points to missing `multisite ingress-replication` on the VNI, RT mismatch, or underlay VIP reachability loss.' },
      { term: 'Route-Type 2/3/5 Change Correlation', detail: 'When a subnet disappears in `DC-BETA`, correlate `show bgp l2vpn evpn vni <vni>` path age (`Last update`) against `ND-CLUSTER-01` deployment timestamps to spot newly added route-maps, missing `multisite border-gateway` VNI flags, or `route-target` edits.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Multi-Site EVPN Control & Next-Hop Rewrite Chain',
        title: 'EuroForge Multi-Site EVPN Control & Next-Hop Rewrite Chain',
        detail: 'ASCII Next-Hop Rewrite Chain:\n```\n[ALPHA-LEAF-01: 10.101.0.11] --(iBGP EVPN NH=10.101.0.11)--> [ALPHA-BGW-01/02]\n                                                                   | (Rewrite NH -> VIP 10.101.254.100)\n                                                                   v (eBGP EVPN via DCI-CARRIER-A/B)\n[ISN-RS-01 / ISN-RS-02] --(Preserves NH=10.101.254.100)--> [BETA-BGW-01/02]\n                                                                   | (Rewrite NH -> BETA-BGW VTEP)\n                                                                   v (iBGP EVPN)\n                                                            [BETA-LEAF-01]\n```'
      },
      {
        term: 'Selective VNI Extension Boundary (`multisite` vs Site-Local)',
        title: 'Selective VNI Extension Boundary (`multisite` vs Site-Local)',
        detail: 'Not every VNI in EuroForge should stretch across sites: `TENANT-OT-WMS` local shop-floor L2VNIs remain site-local inside `DC-ALPHA`, whereas `TENANT-ERP` L3VNI and selected L2VNIs explicitly carry `multisite ingress-replication` (or DCI multicast) on the BGWs. Always verify `show nve vni <vni>` `MS` flags.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never issue `clear bgp l2vpn evpn *` or toggle `evpn multisite border-gateway` on both `ALPHA-BGW-01` and `ALPHA-BGW-02` simultaneously while diagnosing missing routes; clearing both BGWs tears down all cross-site `TENANT-ERP` and `TENANT-SHARED` forwarding across `DC-ALPHA`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before modifying any BGW `route-map`, `route-target`, or `nve1` `multisite` VNI configuration, capture `checkpoint pre-evpn-vis` and test policy changes on a single non-active BGW or single test VRF/VNI first so `rollback running-config checkpoint pre-evpn-vis` restores prior EVPN advertisements deterministically.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify BGW Multi-Site Link State, NVE Peers & VNI Extension Flags (Simulated evidence)',
        label: 'Verify BGW Multi-Site Link State, NVE Peers & VNI Extension Flags (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Executed on ALPHA-BGW-01 (Site-ID 101, Anycast VIP 10.101.254.100)
show evpn multisite status
! Site ID: 101 | Border Gateway: Enabled | Anycast VIP: 10.101.254.100 (UP)
show nve multisite dci-links
! Eth1/49 (DCI-CARRIER-A): Up | Eth1/50 (DCI-CARRIER-B): Up
show nve multisite fabric-links
! Eth1/51-52 (TO-ALPHA-SPINE): Up
show nve peers
! Interface  Peer-IP          State  LearnType  Uptime    Router-Mac         Peer-Type
! nve1       10.101.0.11      Up     CP         18d04h    0011.2233.4401     Fabric
! nve1       10.102.254.100   Up     CP         18d04h    0022.3344.5500     DCI
! nve1       10.103.254.100   Up     CP         18d04h    0033.4455.6600     DCI
show nve vni 201110`
      },
      {
        title: 'Trace Cross-Site Type-2 / Type-5 Next-Hop & Age Correlation on BETA-BGW-01 (Simulated evidence)',
        label: 'Trace Cross-Site Type-2 / Type-5 Next-Hop & Age Correlation on BETA-BGW-01 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Executed on BETA-BGW-01 checking TENANT-ERP subnet 10.11.10.0/24 from DC-ALPHA
show bgp l2vpn evpn 10.11.10.0
! Route Distinguisher: 10.101.254.100:50011 (VRF TENANT-ERP L3VNI 50011)
! BGP routing table entry for [5]:[0]:[0]:[24]:[10.11.10.0]/224
!   10.101.254.100 from 10.250.250.1 (ISN-RS-01), age 00:14:22
!   Extended Community: RT:65100:50011 ENCAP:8 Router MAC:0011.22aa.bb01
show bgp l2vpn evpn neighbors 10.250.250.1 advertised-routes | include 10.11.
show l2route evpn mac-ip all | include 10.11.10.50`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ALPHA-BGW-01` confirms `Site ID 101`, active `dci-links` and `fabric-links`, separated `Fabric` vs `DCI` NVE peers, and `BETA-BGW-01` shows the Type-5 route for `10.11.10.0/24` arriving from `ISN-RS-01` with `DC-ALPHA` VIP `10.101.254.100` and exact update age `00:14:22` for change correlation.',
    comparisonTable: {
      title: 'Multi-Site EVPN Visibility Checkpoints Across EuroForge Planes',
      headers: ['Checkpoint Command', 'Node Role', 'Healthy Indicator', 'Failure / Misconfiguration Clue'],
      rows: [
        ['`show nve multisite dci-links` / `fabric-links`', 'BGW (`ALPHA/BETA/GAMMA`)', 'Both DCI and Fabric links `Up`', 'Missing `evpn multisite dci-tracking` or `fabric-tracking` breaks failover'],
        ['`show nve peers`', 'BGW', '`Fabric` peers = local Leaves; `DCI` peers = remote VIPs', 'Missing `DCI` peer means no Type-3 IMET/VIP reachability or missing `multisite` VNI'],
        ['`show bgp l2vpn evpn <prefix>`', '`ISN-RS-01` / BGW', 'Next-hop = origin BGW VIP (`10.101.254.100`), valid RMAC', 'Local Leaf IP leaked onto ISN (`next-hop-unchanged` bug) or missing RT'],
        ['`show l2route evpn mac-ip`', 'Remote Leaf (`BETA-LEAF-01`)', 'Remote host synced to local VTEP/MAC/ARP tables', 'Route stuck in BGP without `l2route` points to missing local VRF/L2VNI'],
        ['BGP Path Age vs NDFC Job Log', '`ND-CLUSTER-01` + BGW', 'Route age aligns to planned maintenance', 'Age matches unplanned deploy/CLI edit = direct change causality']
      ]
    },
    troubleshooting: [
      {
        symptom: '`ISN-RS-01` holds EVPN Type-2 routes for `TENANT-ERP` from `DC-ALPHA`, yet `BETA-LEAF-01` never installs them and `show nve peers` on `BETA-BGW-01` lacks `10.101.254.100`',
        causes: [
          'The VNI on `BETA-BGW-01/02` was configured without `multisite ingress-replication` (or `multisite mcast-group`), or `Route-Target` import on `TENANT-ERP` differs between `DC-ALPHA` and `DC-BETA`.',
          'Alternatively, `BETA-BGW-01` lacks an underlay route to Anycast VIP `10.101.254.100/32`, failing BGP next-hop validation.'
        ],
        resolution: [
          'Check `show bgp l2vpn evpn` on `BETA-BGW-01` for `inaccessible` next-hop `10.101.254.100` and verify `show ip route 10.101.254.100` in the DCI underlay.',
          'Verify `show nve vni` Multi-Site replication flags and matching `route-target import/export` values across `DC-ALPHA` and `DC-BETA`.'
        ]
      },
      {
        symptom: 'Cross-site traffic works when routed through `ALPHA-BGW-01`, but fails whenever flows hash to `ALPHA-BGW-02`',
        causes: [
          '`ALPHA-BGW-02` lost its `evpn multisite fabric-tracking` uplink to `ALPHA-SPINE-01/02` or was missing a newly added L2VNI/L3VNI under `interface nve1`.',
          'Because `ALPHA-BGW-01` and `ALPHA-BGW-02` share Anycast VIP `10.101.254.100`, remote sites still ECMP-hash half of return traffic to the broken `ALPHA-BGW-02`.'
        ],
        resolution: [
          'Run `show nve multisite fabric-links`, `show nve multisite dci-links`, and `show nve vni` side-by-side on `ALPHA-BGW-01` and `ALPHA-BGW-02`.',
          'Remediate the missing VNI or fabric link on `ALPHA-BGW-02` (or verify `dci-tracking` withdraws VIP `10.101.254.100` properly during partial link isolation).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing an EVPN Type-2 & Type-5 Route Across Two EuroForge Sites',
      objectives: [
        'Track exact next-hop transformations from `ALPHA-LEAF-01` through `ALPHA-BGW-01` and `ISN-RS-01` to `BETA-LEAF-01`',
        'Detect asymmetric Anycast BGW drift between `ALPHA-BGW-01` and `ALPHA-BGW-02`'
      ],
      steps: [
        'Run `show nve multisite status`, `show nve multisite dci-links`, and `show nve peers` on `ALPHA-BGW-01` and `ALPHA-BGW-02`.',
        'Inspect `show bgp l2vpn evpn` for `10.11.10.0/24` on `ALPHA-LEAF-01`, `ALPHA-BGW-01`, `ISN-RS-01`, and `BETA-BGW-01`, noting Next-Hop and Router-MAC at each hop.',
        'Compare BGP path `age` timestamps against a simulated `ND-CLUSTER-01` policy deployment log to prove cause-and-effect.'
      ]
    },
    interviewQA: [
      { q: 'Why does `show nve peers` on `ALPHA-BGW-01` show both individual Leaf VTEPs and remote BGW Anycast VIPs?', a: 'B1-B2: The BGW bridges the local site fabric to the remote site DCI by keeping two separate sets of VXLAN peers. Senior Detail: In EVPN Multi-Site, `ALPHA-BGW-01` establishes `Fabric` NVE adjacencies to intra-site Leaves (`10.101.0.x`) and `DCI` NVE adjacencies to remote site BGW Anycast VIPs (`10.102.254.100`, `10.103.254.100`), terminating and re-encapsulating VXLAN headers so intra-site VTEP scale never leaks across sites. Follow-up: What happens if a Leaf VTEP IP leaks unmodified to `ISN-RS-01`? Remote Leaves cannot reach site-local VTEP IPs over the DCI, causing silent blackholing.', difficulty: 'Foundation' },
      { q: 'What happens operationally if `evpn multisite dci-tracking` is missing or misconfigured on `ALPHA-BGW-01`?', a: 'B1-B2: If all DCI links go down without tracking, the BGW may keep advertising the shared Anycast VIP locally and blackhole cross-site traffic. Senior Detail: With `evpn multisite dci-tracking`, losing all DCI uplinks on `ALPHA-BGW-01` automatically stops it from attracting intra-site traffic destined for remote sites, steering flows cleanly to `ALPHA-BGW-02`. Conversely, `fabric-tracking` stops an isolated BGW from attracting return DCI traffic via the Anycast VIP. Follow-up: How do you verify both tracking states quickly? `show nve multisite dci-links` and `show nve multisite fabric-links`.', difficulty: 'Intermediate' },
      { q: 'In `show bgp l2vpn evpn`, `BETA-BGW-01` shows a Type-5 route from `ISN-RS-01`, yet `BETA-LEAF-01` does not receive it. Name three causes.', a: 'B1-B2: Check next-hop reachability to the remote BGW VIP, VRF Route-Target import, and NDFC/CLI L3VNI membership. Senior Detail: First, if `BETA-BGW-01` lacks an underlay route to `10.101.254.100` (`inaccessible`), BGP will not select or re-advertise the path as best. Second, mismatched `route-target` import/export on `TENANT-ERP` drops it from the VRF RIB. Third, missing `vni <L3VNI> associate-vrf` or `next-hop-self` policy on `BETA-BGW-01` blocks propagation to `BETA-LEAF-01`. Follow-up: Which command confirms whether `BETA-BGW-01` actually exported it to `BETA-LEAF-01`? `show bgp l2vpn evpn neighbors <BETA-LEAF-01-IP> advertised-routes`.', difficulty: 'Senior' },
      { q: 'How do you correlate `show bgp l2vpn evpn` path timestamps with controller events when troubleshooting an intermittent single-BGW outage?', a: 'B1-B2: Compare BGP route update ages across both site BGWs against NDFC audit logs using synchronized UTC clocks. Senior Detail: When `ALPHA-BGW-01` shows path age `42d` while `ALPHA-BGW-02` shows `00:08:15` for `TENANT-ERP`, check `ND-CLUSTER-01` deployment history and UTC syslog around `T - 8m15s`. A discrepancy often exposes a failed incremental template push, an unintended `route-map` edit, or an underlay flap confined to `ALPHA-BGW-02`. Side-by-side diffs of `show nve vni` and `show bgp l2vpn evpn` between the redundant BGWs pinpoint asymmetric drift. Follow-up: Should you clear BGP on `ALPHA-BGW-01` to "sync" them? No—fixing the missing state on `ALPHA-BGW-02` avoids breaking the healthy path.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Verification Guide 10.4(x)', url: REFS.nxVerifyEvpn104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9136 — IP Prefix Advertisement in EVPN (Type-5)', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 5. ms5d2c-ops-drift-compliance-auditing
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-drift-compliance-auditing',
    title: 'Continuous Configuration Drift Governance & Pre-Incident Change Timeline Reconstruction',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate undocumented manual CLI drift in NDFC-managed fabrics (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`), distinguish benign operational overrides from hazardous Out-of-Sync intents, and reconstruct exact pre-incident change timelines.',
    tags: ['Config Drift', 'Compliance', 'NDFC', 'Timeline Reconstruction', 'Auditing', 'Governance'],
    overview: 'Even well-designed NDFC-automated fabrics suffer **configuration drift** during urgent incidents: an engineer logs directly into `ALPHA-LEAF-02` via SSH to tweak a port MTU, add a static route in `TENANT-SHARED`, or change an access VLAN—forgetting to reconcile `ND-CLUSTER-01`. Days later, an unrelated NDFC `Recalculate & Deploy` either overwrites the emergency fix (causing a repeat outage) or flags `Out-of-Sync` compliance across 40 switches, stalling legitimate deployments. Strong drift governance combines continuous **NDFC Configuration Compliance** (`CC`) monitoring, NX-OS `show accounting log` + Git/config-archive diffs, and strict **timeline reconstruction** before executing any remediation.',
    keyConcepts: [
      { term: 'Intent-vs-Running Drift Classification', detail: 'Classify NDFC `Out-of-Sync` findings into three buckets: (1) **Hazardous operational drift** (altered BGP route-maps, mismatched `vPC` peer-keepalive/MTU, manual RT edits), (2) **Shadow emergency fixes** that belong in NDFC templates, and (3) **Benign/expected telemetry or diagnostic state** (which should use approved NDFC freeform/policy profiles rather than ad-hoc CLI).' },
      { term: 'Pre-Incident Change Timeline Reconstruction', detail: 'Reconstruct the 24–72 hour window before an incident by merging four authoritative sources: NDFC Deployment History, NX-OS `show accounting log` (exact CLI commands, user, source IP, timestamp), `show file bootflash:` / Git config archive diffs, and `ND-CLUSTER-01` NDI anomaly timelines.' },
      { term: 'Why Blind "Deploy All" on Out-of-Sync Fabrics Is Dangerous', detail: 'Clicking `Recalculate & Deploy` blindly on an `Out-of-Sync` fabric can generate `no ...` removals for manually created VRFs, static routes, or emergency ACLs that live `TENANT-ERP` workloads depend on.' },
      { term: 'Break-Glass CLI Reconciliation Workflow', detail: 'When emergency SSH edits are unavoidable during a Sev-1 outage, tag the change ticket immediately, convert the fix into an NDFC policy/freeform intent within 24 hours, and verify `Pending Config` preview shows zero unintended removals before deploying.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Drift Detection & Timeline Reconstruction Pipeline',
        title: 'EuroForge Drift Detection & Timeline Reconstruction Pipeline',
        detail: 'ASCII Governance Workflow:\n```\n[Emergency / Ad-Hoc SSH Edit on ALPHA-LEAF-02] ---> [NX-OS Accounting Log + Archive Diff]\n         |\n         v (NDFC Periodic Compliance Poll)\n[ND-CLUSTER-01 Flags: Out-of-Sync (CC)] ---> [Preview Diff (Pending Config)]\n         |---> Safe Policy? ---> [Import into NDFC Freeform/Template -> Deploy]\n         |---> Unauthorized? --> [Ticket Correlation -> Staged Rollback/Reconcile]\n```'
      },
      {
        term: 'NX-OS Accounting Log & Checkpoint Correlation',
        title: 'NX-OS Accounting Log & Checkpoint Correlation',
        detail: 'Enable `aaa accounting default` (or local `show accounting log`) and automated config-archive backups (`feature scheduler` or NDFC periodic backup) across `DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, and `ISN-RS-01/02` so even un-ticketed CLI edits leave an immutable audit trail.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never push NDFC `Deploy` to clear an `Out-of-Sync` alarm without reading every single `Pending Config` line (`no ...` and `shut` statements in particular) across all target devices; automated remediation of unknown drift can sever active `TENANT-ERP` or `FW-ALPHA-HA` links.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before reconciling drift via NDFC or CLI, archive the current running configuration (`copy running-config bootflash:pre-reconcile.cfg`) and create an NX-OS `checkpoint pre-reconcile`. Reconcile one switch or redundant pair at a time during an approved window so `rollback running-config checkpoint pre-reconcile` reverses any regression within seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Reconstruct Recent CLI Changes & Config Diffs on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Reconstruct Recent CLI Changes & Config Diffs on NX-OS 10.4(x) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Executed on ALPHA-LEAF-02 during pre-incident timeline reconstruction
show accounting log | last 12
! Thu Dec 21 01:42:11 2026:type=update:id=10.200.10.99@pts/1:user=netops-oncall:cmd=configure terminal ; interface Ethernet1/14 ; mtu 1500 (SUCCESS)
! Thu Dec 21 01:42:34 2026:type=update:id=10.200.10.99@pts/1:user=netops-oncall:cmd=configure terminal ; router bgp 65101 ; vrf TENANT-ERP ; maximum-paths 2 (SUCCESS)
show diff rollback-patch checkpoint golden-20261220 running-config
! -   mtu 9216
! +   mtu 1500
! -   maximum-paths 4
! +   maximum-paths 2`
      },
      {
        title: 'Simulated ND-CLUSTER-01 (NDFC) Compliance Drift & Pending Diff Record (Simulated evidence)',
        label: 'Simulated ND-CLUSTER-01 (NDFC) Compliance Drift & Pending Diff Record (Simulated evidence)',
        platform: 'Cisco NDFC 12.x / Nexus Dashboard 4.1+ — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# NDFC Configuration Compliance (CC) Audit Report — DC-ALPHA
{
  "cluster": "ND-CLUSTER-01",
  "fabric": "DC-ALPHA",
  "switch": "ALPHA-LEAF-02",
  "cc_status": "Out-of-Sync",
  "detected_at_utc": "2026-12-21T01:45:00Z",
  "last_ndfc_deploy_utc": "2026-12-19T22:00:00Z",
  "pending_remediation_preview": [
    "interface Ethernet1/14",
    "  mtu 9216",
    "router bgp 65101",
    "  vrf TENANT-ERP",
    "    maximum-paths 4"
  ],
  "operator_action": "VERIFY_IMPACT_BEFORE_DEPLOY"
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show accounting log` pinpoints the exact SSH user (`netops-oncall`), timestamp (`01:42:11`), and CLI commands that lowered `Eth1/14` MTU to `1500`, while `show diff rollback-patch` and the `ND-CLUSTER-01` compliance preview confirm exact alignment before deploying remediation.',
    comparisonTable: {
      title: 'Drift Governance & Timeline Evidence Sources Across EuroForge',
      headers: ['Audit Artifact', 'Primary Source', 'What It Proves', 'Operational Blind Spot If Used Alone'],
      rows: [
        ['NDFC Compliance (`CC`)', '`ND-CLUSTER-01`', 'Exact delta between controller intent and switch `running-config`', 'Does not always show *who* ran the SSH command or *why*'],
        ['NX-OS `show accounting log`', 'Each Leaf / Spine / BGW / ISN', 'Exact CLI command, username, source IP, and timestamp', 'Local circular buffer rolls over unless shipped to SIEM/TACACS+'],
        ['`show diff rollback-patch`', 'NX-OS Checkpoint vs `running-config`', 'Line-by-line semantic diff against pre-change snapshot', 'Requires disciplined pre-change checkpoint creation'],
        ['NDFC Deployment History', '`ND-CLUSTER-01`', 'Approved controller pushes, template versions, and job results', 'Invisible to out-of-band direct SSH CLI edits'],
        ['NDI Anomaly / Change Correlation', '`ND-CLUSTER-01` NDI', 'Time-aligned fault spikes overlaid onto configuration changes', 'Requires synchronized NTP across switches and controller']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Every NDFC `Recalculate & Deploy` on `DC-BETA` proposes deleting a `TENANT-SHARED` static route required by `FW-BETA-HA`',
        causes: [
          'During an earlier incident, an engineer added the static route directly via SSH on `BETA-BGW-01/02` without creating a matching NDFC policy or freeform block.',
          'Because NDFC maintains authoritative intent, any future sync attempts to remove un-modeled CLI lines.'
        ],
        resolution: [
          'Do NOT click Deploy; inspect `Pending Config` to capture the exact static route stanza.',
          'Create the corresponding NDFC static route policy (or switch freeform config) in `ND-CLUSTER-01`, verify `Recalculate` shows zero destructive `no` lines, and bring the fabric cleanly back to `In-Sync`.'
        ]
      },
      {
        symptom: 'Multi-site outage began at `02:00 UTC`, yet NDFC shows zero deployments since `18:00 UTC` the previous day',
        causes: [
          'An engineer bypassed `ND-CLUSTER-01` and edited `ISN-RS-01` or `ALPHA-BGW-01` directly via CLI, or an external `FW-ALPHA-HA` / carrier change altered routing.',
          'Relying solely on controller deployment logs misses direct CLI edits and external peer changes.'
        ],
        resolution: [
          'Inspect `show accounting log` and TACACS+ command accounting across BGWs and `ISN-RS-01/02` around `01:45–02:05 UTC`.',
          'Run `show diff rollback-patch` against the latest golden config backup to reveal any un-tracked CLI edits.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reconstructing Out-of-Band CLI Drift & Safe NDFC Reconciliation',
      objectives: [
        'Use `show accounting log` and `show diff rollback-patch` to pinpoint unauthorized CLI changes',
        'Practice classifying NDFC `Pending Config` lines before deciding between Deploy vs Intent Import'
      ],
      steps: [
        'Create a baseline `checkpoint golden-test` on a lab Leaf, then modify an interface MTU and BGP `maximum-paths` via CLI.',
        'Inspect `show accounting log` and `show diff rollback-patch checkpoint golden-test running-config` to reconstruct the exact edit timeline.',
        'Evaluate a simulated NDFC `Pending Config` preview and document when to accept NDFC override vs import an emergency fix into controller intent.'
      ]
    },
    interviewQA: [
      { q: 'Why is blindly clicking "Deploy" on an `Out-of-Sync` NDFC switch dangerous during a production incident?', a: 'B1-B2: NDFC may delete emergency CLI fixes or un-modeled routes that live applications currently rely on. Senior Detail: NDFC treats its database intent as truth; if an engineer previously added a `TENANT-ERP` static route, QoS policy, or BGP neighbor via SSH without updating NDFC, `Recalculate & Deploy` emits `no ...` commands to erase them. Always inspect every line of `Pending Config` first. Follow-up: What is the proper fix when an out-of-band CLI edit is actually required permanently? Import it into an NDFC policy or freeform block before deploying.', difficulty: 'Foundation' },
      { q: 'Which four records should you merge to build a complete pre-incident change timeline across EuroForge?', a: 'B1-B2: Combine NDFC deployment history, switch accounting logs, config diffs, and NDI/syslog timelines. Senior Detail: NDFC history catches planned controller pushes; `show accounting log` / TACACS+ captures direct SSH edits; golden-backup config diffs (`show diff rollback-patch`) expose exact line changes; and NDI/syslog correlates when symptoms started down to the millisecond. Follow-up: Why can `show accounting log` miss edits made three days ago? Its local circular buffer overwrites under heavy automation unless shipped to central TACACS+/SIEM.', difficulty: 'Intermediate' },
      { q: 'How do you handle a legitimate Sev-1 break-glass CLI change on `ALPHA-BGW-01` in an NDFC-managed fabric?', a: 'B1-B2: Document the emergency edit immediately and reconcile it into NDFC within 24 hours so future deployments do not erase it. Senior Detail: Take a `checkpoint` prior to the edit, apply the minimal targeted CLI fix, record it in the incident ticket, and then model the exact intent in `ND-CLUSTER-01` (via native policy or `freeform`), verifying `Recalculate` shows `In-Sync` with zero unexpected diffs. Follow-up: Why avoid leaving switches permanently in `Out-of-Sync` state? Normal operations lose automated deployment safety and drift compounds silently across pairs.', difficulty: 'Senior' },
      { q: 'Suppose `ALPHA-BGW-01` and `ALPHA-BGW-02` report `In-Sync` in `ND-CLUSTER-01`, yet `ISN-RS-01` exhibits asymmetric route preference. How could drift still exist?', a: 'B1-B2: External devices outside NDFC—such as `ISN-RS-01`, `FW-ALPHA-HA`, or `DCI-CARRIER-A`—or operational state like `bgp graceful-shutdown` might have drifted. Senior Detail: NDFC compliance only audits devices and config blocks inside its managed fabric scope (or specific template intents). Manual edits on unmanaged ISN route servers, firewalls, or carrier routers—or transient runtime state (`clear`, dynamic BGP communities, interface shut state excluded from intent)—create asymmetric forwarding while fabric switches read `In-Sync`. Extend config archiving and accounting checks to `ISN-RS-01/02` and `FW-ALPHA/BETA-HA`. Follow-up: How can NDFC also manage `ISN-RS-01/02`? Place ISNs in an External/LAN Classic fabric under read/audit or full compliance.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Fabric Controller (NDFC) Configuration Guide', url: REFS.ndfcConfigGuide },
      { label: 'Cisco Nexus Dashboard User Guide', url: REFS.ndUserGuide },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104 }
    ]
  });

  // =========================================================================
  // 6. ms5d2c-ops-false-green-app-vs-evpn
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-false-green-app-vs-evpn',
    title: 'Triage: Monitoring Green & EVPN Healthy While Application/DNS Fails (Isolating App/DB/DNS vs Network)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Resolve "everything in NDFC/NDI is green, yet TENANT-ERP fails" escalations by proving end-to-end fabric health with deterministic probes and isolating DNS, firewall state/TCP MSS, and app/DB dependency faults.',
    tags: ['False Green', 'Fault Isolation', 'DNS', 'Firewall', 'TENANT-ERP', 'Triage'],
    overview: 'One of the hardest Principal-level scenarios is the **"false-green" incident**: `ND-CLUSTER-01` shows 100% green fabrics, `show bgp l2vpn evpn` is stable across `DC-ALPHA` and `DC-BETA`, and ICMP `ping` succeeds—yet `TENANT-ERP` web tiers time out trying to reach `DC-BETA` databases or `TENANT-SHARED` DNS resolvers. Blaming the EVPN overlay wastes hours when the fault sits in **Layer 14–17 boundaries**: split-brain DNS in `TENANT-SHARED`, stateful asymmetric routing or TCP idle timeouts on `FW-ALPHA-HA`/`FW-BETA-HA`, TLS certificate expiry, DB connection-pool exhaustion, or host-level `iptables`/NIC offload drops. Deterministic **network-vs-application boundary proofs** rapidly separate transport health from service failures.',
    keyConcepts: [
      { term: 'Why ICMP Ping & BGP Green Are Necessary But Insufficient', detail: 'ICMP Echo uses tiny stateless UDP/ICMP-like probes that bypass TCP port 443/1521 firewall inspection, DNS resolution, host socket queues, and application TLS handshakes. A green `ping` proves basic IP reachability—never L4–L7 service health.' },
      { term: 'Cross-Site DNS & Anycast Service Reachability (`TENANT-SHARED`)', detail: 'When `TENANT-ERP` in `DC-ALPHA` resolves names against `TENANT-SHARED` DNS (`10.13.53.10`) in `DC-BETA` (or local Anycast DNS VIPs), stale DNS records after a DR test, UDP fragmentation on EDNS0, or blocked TCP/53 zone transfers mimic a network outage.' },
      { term: 'Stateful Firewall Asymmetry (`FW-ALPHA-HA` / `FW-BETA-HA`)', detail: 'In multi-site designs with active/standby firewalls per site, if `TENANT-ERP` sends SYN through `FW-ALPHA-HA` and return SYN-ACK crosses the DCI via `FW-BETA-HA` (which lacks the session state), stateful inspection drops the return packet silently while EVPN RIBs look 100% healthy.' },
      { term: 'Deterministic TCP Three-Way Handshake & Socket Proof', detail: 'Testing a raw TCP connect (`nc -vz`, `curl -v`, or synthetic L4 probe) from the source Leaf/host subnet to the target service IP:port isolates L1–L15 transport (`SYN -> SYN-ACK -> ACK` succeeds in < 5 ms) from L16–L17 application/DB saturation (TCP connects, then `RST` or HTTP 503/hang).' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Network vs App/DNS/Firewall Isolation Boundary',
        title: 'EuroForge Network vs App/DNS/Firewall Isolation Boundary',
        detail: 'ASCII Isolation Decision Flow:\n```\n[App Timeout in DC-ALPHA (TENANT-ERP)] -> 1) Verify EVPN Type-2/5 + L3VNI FIB on ALPHA/BETA Leaves\n   |-> 2) Test DNS Lookup (`dig @10.13.53.10`) -> Fails? Isolate UDP/TCP 53 & TENANT-SHARED Route\n   |-> 3) Test Raw TCP Port (`SYN -> SYN-ACK` vs RST/Drop):\n          * No SYN-ACK, EVPN clean -> Inspect FW-ALPHA-HA / FW-BETA-HA Drops (Asymmetry/Policy)\n          * SYN-ACK < 5ms, App Hangs -> Hand Off Packet + Socket Proof to App/DB Owners\n```'
      },
      {
        term: 'Proving Symmetry Across `FW-ALPHA-HA` and `FW-BETA-HA`',
        title: 'Proving Symmetry Across `FW-ALPHA-HA` and `FW-BETA-HA`',
        detail: 'Verify that `TENANT-ERP` Type-5 default/summary routes from `FW-ALPHA-HA` carry higher Local Preference or preferred AS-Path inside `DC-ALPHA`, and `FW-BETA-HA` inside `DC-BETA` (or use Source NAT / PBR / dedicated service VRFs) so inter-VRF traffic never enters one firewall and exits another.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never disable stateful TCP checks or bypass `FW-ALPHA-HA`/`FW-BETA-HA` security policies during triage to "test if the firewall is at fault"; doing so violates segmentation between `TENANT-ERP`, `TENANT-OT-WMS`, and `TENANT-SHARED`. Always inspect firewall session/drop logs and run scoped packet captures first.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Keep isolation tests read-only (`dig`, `nc`, `show bgp`, firewall session lookups, and bounded packet captures). If an approved policy adjustment (such as adding a temporary diagnostic permit/log rule or adjusting route-map preference on `FW-ALPHA-HA` border) is needed, snapshot both firewall and border switch configs beforehand so one command/commit reverts it.'
      }
    ],
    cliConfigs: [
      {
        title: 'Prove Clean EVPN Overlay & Border Path on ALPHA-LEAF-01 and ALPHA-BGW-01 (Simulated evidence)',
        label: 'Prove Clean EVPN Overlay & Border Path on ALPHA-LEAF-01 and ALPHA-BGW-01 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Verify TENANT-ERP -> TENANT-SHARED (DNS 10.13.53.10) & DB (10.11.20.40)
show ip route 10.13.53.10 vrf TENANT-ERP
! 10.13.53.0/24, ubest/mbest: 1/0, *via 10.101.0.251%default, [20/0], bgp-65101, tag 65500 (FW-ALPHA-HA Border)
show forwarding ipv4 route 10.13.53.10 vrf TENANT-ERP
! Next-hop resolved to VTEP 10.101.0.251 (ALPHA-BORDER-01) RMAC 0011.2244.5501
show ip route 10.11.20.40 vrf TENANT-ERP
! 10.11.20.0/24, *via 10.101.254.100%default (ALPHA-BGW Anycast VIP -> DC-BETA)`
      },
      {
        title: 'Host-Level DNS, TCP Handshake & Firewall Symmetry Proof (Simulated evidence)',
        label: 'Host-Level DNS, TCP Handshake & Firewall Symmetry Proof (Simulated evidence)',
        platform: 'Linux App Host / Firewall Session Check — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# 1) DNS resolution test against TENANT-SHARED resolver 10.13.53.10
dig +time=2 +tries=1 @10.13.53.10 erp-db.euroforge.internal
# ;; ANSWER SECTION: erp-db.euroforge.internal. 30 IN A 10.11.20.40  (Query time: 3 msec)

# 2) Raw TCP connect test to DB port 1521 (proves EVPN + FW-ALPHA-HA pass L4 cleanly)
nc -vz -w 3 10.11.20.40 1521
# Connection to 10.11.20.40 1521 port [tcp/*] succeeded!

# 3) Application-layer probe exposes L7 DB pool exhaustion, NOT EVPN loss
curl -sS -o /dev/null -w "connect=%{time_connect}s starttransfer=%{time_starttransfer}s http=%{http_code}\n" http://10.11.20.80:8080/health
# connect=0.004s starttransfer=15.002s http=503`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ALPHA-LEAF-01` confirms clean FIB resolution toward `FW-ALPHA-HA` and `DC-BETA` BGW VIP, `dig` resolves in 3 ms, raw TCP `1521` connects in 4 ms (`connect=0.004s`), and HTTP `starttransfer=15.002s / http=503` provides objective evidence that the fault sits inside the application/DB tier rather than EVPN.',
    comparisonTable: {
      title: 'Isolating False-Green Symptoms: Network vs DNS vs Firewall vs App/DB',
      headers: ['Observed Symptom', 'EVPN / FIB State', 'Boundary Test Result', 'True Fault Owner & Next Step'],
      rows: [
        ['`ping` OK, `dig` times out intermittently', 'Clean Type-5 to `TENANT-SHARED`', 'UDP 53 fails or returns `SERVFAIL`/stale IP', 'DNS team / `FW-ALPHA-HA` UDP 53 inspection or DNS service crash'],
        ['`ping` OK, TCP `SYN` gets no `SYN-ACK`', 'Clean Type-2/5 in both sites', '`nc -vz` times out; `FW-BETA-HA` logs `SYN` miss', 'Network/Security: asymmetric routing across `FW-ALPHA-HA`/`FW-BETA-HA`'],
        ['TCP `SYN-ACK` in 4 ms, HTTP/DB hangs 15s', 'Clean Type-2/5 & 0 DCI drops', '`time_connect=0.004s`, `time_starttransfer=15s`', 'Application/DB team: thread/connection pool deadlock or slow SQL'],
        ['TCP connects, immediate TLS/RST failure', 'Clean L1–L13 & NVE counters', '`openssl s_client` shows expired cert / cipher mismatch', 'App/Platform team: expired certificate or SNI/proxy misconfiguration']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After migrating `TENANT-ERP` app VMs from `DC-ALPHA` to `DC-BETA`, inter-VRF calls to `TENANT-SHARED` fail silently while same-VRF traffic works',
        causes: [
          'The migrated VM in `DC-BETA` sends inter-VRF traffic through `FW-BETA-HA`, while return traffic from `TENANT-SHARED` (still anchored in `DC-ALPHA`) routes via `FW-ALPHA-HA`.',
          'Because `FW-ALPHA-HA` has no TCP session state for the `SYN` sent through `FW-BETA-HA`, it drops the `SYN-ACK` silently.'
        ],
        resolution: [
          'Verify firewall session tables on both `FW-ALPHA-HA` and `FW-BETA-HA` simultaneously during a `nc -vz` test.',
          'Restore symmetric firewall pathing via per-site border route preference (AS-Path prepending / MED / Local-Pref) or source-NAT / dedicated firewall transit routing.'
        ]
      },
      {
        symptom: '`ND-CLUSTER-01` is 100% green, yet `TENANT-ERP` batch jobs fail with `UnknownHostException` across `DC-ALPHA` and `DC-BETA`',
        causes: [
          'Following a planned `DR-GAMMA` DNS test, `TENANT-SHARED` secondary resolvers cached stale records or firewall DNS-ALG dropped >512-byte EDNS0 UDP responses.',
          'BGP EVPN and `show nve peers` remain completely healthy because IP transport is intact.'
        ],
        resolution: [
          'Run `dig @10.13.53.10 +bufsize=1232` and `dig +tcp @10.13.53.10` from the affected host subnet to distinguish DNS service records from UDP fragmentation/ALG drops.',
          'Escalate stale DNS records to Identity/DNS owners or adjust firewall EDNS0/UDP payload inspection if oversized DNS packets are dropped.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Network-vs-Application Boundary Proof in a Multi-Site Fabric',
      objectives: [
        'Combine NX-OS FIB verification with `dig`, `nc`, and `curl` timing metrics to prove where latency/drops originate',
        'Detect stateful firewall asymmetry between `FW-ALPHA-HA` and `FW-BETA-HA`'
      ],
      steps: [
        'Verify `show ip route vrf TENANT-ERP` and `show forwarding ipv4 route vrf TENANT-ERP` on `ALPHA-LEAF-01` for `TENANT-SHARED` DNS (`10.13.53.10`) and `DC-BETA` DB (`10.11.20.40`).',
        'Run `dig`, `nc -vz`, and `curl -w` timing breakdowns from a test host and classify whether failure occurs at DNS, L4 TCP handshake, or L7 `time_starttransfer`.',
        'Inspect asymmetric return paths between `FW-ALPHA-HA` and `FW-BETA-HA` and document the border route-policy fix.'
      ]
    },
    interviewQA: [
      { q: 'Why does a clean `ping` between `DC-ALPHA` and `DC-BETA` fail to prove that `TENANT-ERP` can reach its database?', a: 'B1-B2: `ping` only tests basic IP reachability with tiny packets, bypassing firewalls, TCP ports, DNS, and app services. Senior Detail: ICMP Echo does not exercise TCP 1521/443 stateful firewall rules, EDNS0 DNS resolution against `TENANT-SHARED`, host `iptables`/socket queues, or TLS handshakes. Always follow `show forwarding` with `dig` and a raw TCP connect timing test (`nc -vz` / `curl -w`) to isolate transport from L4–L7 failures. Follow-up: What does `time_connect=0.004s` combined with `time_starttransfer=15s` prove? The network and firewall passed TCP cleanly in 4 ms; the application/DB stalled before sending the first byte.', difficulty: 'Foundation' },
      { q: 'How does stateful firewall asymmetry happen in a multi-site EVPN fabric with `FW-ALPHA-HA` and `FW-BETA-HA`?', a: 'B1-B2: Outbound packets cross one site\'s firewall while return packets come back through the other site\'s firewall, which drops them. Senior Detail: If `TENANT-ERP` in `DC-ALPHA` reaches `TENANT-SHARED` via `FW-ALPHA-HA`, but `TENANT-SHARED` prefers a Type-5 summary advertised by `FW-BETA-HA` in `DC-BETA`, return `SYN-ACK` packets hit `FW-BETA-HA` without a matching session entry and are silently dropped. EVPN control-plane tables look completely healthy throughout. Follow-up: How do you prove this quickly? Capture or inspect session-miss counters on both `FW-ALPHA-HA` and `FW-BETA-HA` simultaneously during a single TCP test.', difficulty: 'Intermediate' },
      { q: 'An application owner insists "the network is dropping packets" because `TENANT-ERP` API calls return HTTP 503 every 20 seconds while NDFC is green. What exact evidence settles the dispute?', a: 'B1-B2: Present FIB checks, zero interface/DCI drop counters, and `curl` TCP-connect vs first-byte timings. Senior Detail: Capture three artifacts from the same 5-minute window: (1) `ALPHA-LEAF-01` and `ALPHA-BGW-01` zero CRC/queue drop deltas plus resolved `show forwarding` next-hop, (2) a simultaneous TCP/ERSPAN trace showing `SYN -> SYN-ACK` completing in < 5 ms followed by an HTTP `503` payload generated by the server itself, and (3) `curl -w` metrics showing consistent sub-5 ms `time_connect`. An HTTP 503 comes from the server socket—not an EVPN drop. Follow-up: What if TCP `SYN` retransmits before failing? Then the fault is in the network, firewall, or host NIC/iptables.', difficulty: 'Senior' },
      { q: 'How should EuroForge architect DNS (`TENANT-SHARED`) and stateful firewalls (`FW-ALPHA-HA`/`FW-BETA-HA`) so multi-site VM mobility does not create false-green outages?', a: 'B1-B2: Anchor site-local services cleanly with Anycast/per-site preferences and enforce symmetric firewall routing or state-aware design. Senior Detail: Use site-local Anycast DNS VIPs or health-checked GSLB for `TENANT-SHARED` resolvers so `DC-ALPHA` hosts query `DC-ALPHA` DNS by default, and enforce strict border route preferences (AS-path/MED or source-NAT on firewall-egress interfaces / dedicated per-site service VRFs) so inter-VRF flows stay pinned to the originating site firewall—or deploy active-active synced firewall clusters only where DCI latency and vendor support permit. Follow-up: What happens if you stretch a stateful firewall cluster across a 20 ms `DR-GAMMA` link? State sync lag causes asymmetric drops during bursts.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'Cisco Nexus Dashboard Insights User Guide', url: REFS.ndiUserGuide }
    ]
  });

  // =========================================================================
  // 7. ms5d2c-ops-single-tenant-or-mtu-loss
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-single-tenant-or-mtu-loss',
    title: 'Triage: Single-Tenant Isolation, Selective Large-Packet MTU Blackholes & Single-DCI-Path Loss',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Isolate single-tenant EVPN failures (`TENANT-OT-WMS` isolated while `TENANT-ERP` works), detect silent VXLAN MTU blackholes on `DCI-CARRIER-A/B` with DF-bit ping sweeps, and pinpoint single-DCI-path ECMP failures.',
    tags: ['MTU Blackhole', 'DF-bit', 'Single-Tenant', 'ECMP Path', 'DCI', 'VXLAN Overhead'],
    overview: 'Partial failures are far trickier than full fabric outages. In EuroForge, three classic partial-failure signatures recur across multi-site environments: (1) **Single-tenant isolation**, where `TENANT-OT-WMS` fails between `DC-ALPHA` and `DR-GAMMA` while `TENANT-ERP` runs cleanly (pointing to per-VRF RT, L3VNI NVE binding, or per-VRF firewall/BGP policy rather than underlay failure); (2) **Selective large-packet MTU blackholing**, where SSH and `ping` work yet SMB/TLS/database payloads stall because VXLAN adds 50–54 bytes (or 78+ with CloudSec/MACsec) across a carrier path capped at 1500 or 1546 bytes; and (3) **Single-DCI-path loss**, where flows hashing onto `DCI-CARRIER-B` succeed while flows hashing onto `DCI-CARRIER-A` drop silently.',
    keyConcepts: [
      { term: 'Single-Tenant Isolation vs Shared Underlay', detail: 'Because `TENANT-ERP`, `TENANT-OT-WMS`, and `TENANT-SHARED` ride the exact same `DCI-CARRIER-A/B` fibers, Spine ECMP links, and BGW NVE tunnels, a failure affecting **only one tenant** eliminates Layer 1, underlay OSPF/BGP, and BGW VIP reachability as root causes, narrowing triage directly to that tenant\'s VRF, L3VNI, `multisite` VNI config, Route-Targets, or border policy.' },
      { term: 'VXLAN Overhead & Carrier MTU Blackhole Math', detail: 'Standard Ethernet 1500B IP packets (`1514B` L2) become `1550B`–`1554B` IP (outer IP `20B` + UDP `8B` + VXLAN `8B` + inner Ethernet `14B` + `4B` optional 802.1Q) with outer VXLAN `DF=1` set by Nexus ASICs. If `DCI-CARRIER-A` silently drops frames > 1500B (or 1540B), small packets pass while 1400–1500B inner packets vanish without ICMP `Fragmentation Needed` reaching the host.' },
      { term: 'Outer DF=1 Ping Sweep Methodology', detail: 'Run `ping <remote-BGW-VIP> df-bit packet-size 1550` (and `1600`, `8900`) on `ALPHA-BGW-01` across both `DCI-CARRIER-A` and `DCI-CARRIER-B` source interfaces (`source <carrier-p2p-ip>`) to expose exact carrier MTU ceilings per circuit.' },
      { term: 'Per-Path DCI ECMP Isolation', detail: 'When `ALPHA-BGW-01` load-balances over `DCI-CARRIER-A` and `DCI-CARRIER-B`, varying UDP/IP source ports or pinning test probes to each physical DCI interface exposes single-carrier drops or MTU mismatches hidden by ECMP.' }
    ],
    architectureDetails: [
      {
        term: 'VXLAN Frame Overhead vs DCI Carrier MTU Ceiling',
        title: 'VXLAN Frame Overhead vs DCI Carrier MTU Ceiling',
        detail: 'ASCII MTU Encapsulation Budget:\n```\nInner Host IP (1500B, DF=1) + Inner Eth (14B) = 1514B\n  + VXLAN (8B) + UDP (8B) + Outer IP (20B) = 1550B Outer IP (1564B Outer Eth)\n  (+ optional CloudSec/IPsec = 1600B+)\n\n[ALPHA-BGW-01 MTU 9216] ===> [DCI-CARRIER-A (Policed @ 1500B!)] --X DROPPED SILENTLY\n                       ===> [DCI-CARRIER-B (MTU 9000)]         --> PASSES\n```'
      },
      {
        term: 'Per-VRF L3VNI Consistency Check Across Sites',
        title: 'Per-VRF L3VNI Consistency Check Across Sites',
        detail: 'For `TENANT-OT-WMS` to route across `DC-ALPHA` and `DR-GAMMA`, its L3VNI (`50012`) must be present under `vrf context`, mapped to `vlan <id> vn-segment 50012`, bound as `member vni 50012 associate-vrf` under `interface nve1` on **every** Leaf and BGW, and enabled for `multisite` replication on all BGWs.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never change `system jumbomtu` or lower `mtu` on live DCI or Spine-Leaf P2P interfaces mid-incident without verifying OSPF/IS-IS `mtu-ignore` implications and VXLAN requirements; an asymmetric OSPF MTU mismatch tears down the entire underlay adjacency immediately (`EXSTART`/`EXCHANGE` stuck).'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If a carrier circuit (`DCI-CARRIER-A`) enforces a temporary sub-1550B MTU ceiling while waiting for carrier remediation, do not shrink fabric-wide underlay MTU—instead drain `DCI-CARRIER-A` via `bgp graceful-shutdown` (shifting 100% traffic to `DCI-CARRIER-B` if capacity allows) or apply temporary TCP MSS clamping (`ip tcp adjust-mss 1360`) only on the affected tenant SVI after taking `checkpoint pre-mss`.'
      }
    ],
    cliConfigs: [
      {
        title: 'DF-Bit Per-Carrier MTU Probe & Single-DCI-Path Isolation on ALPHA-BGW-01 (Simulated evidence)',
        label: 'DF-Bit Per-Carrier MTU Probe & Single-DCI-Path Isolation on ALPHA-BGW-01 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Test DCI-CARRIER-A (local P2P 10.250.1.1 -> ISN/peer 10.250.1.2) vs DCI-CARRIER-B (10.250.2.1 -> 10.250.2.2)
ping 10.250.1.2 source 10.250.1.1 packet-size 1472 df-bit count 5
! Success rate is 100 percent (5/5)  -> 1500B IP OK
ping 10.250.1.2 source 10.250.1.1 packet-size 1550 df-bit count 5
! Success rate is 0 percent (0/5)    -> Carrier-A silently drops 1550B VXLAN outer frames!
ping 10.250.2.2 source 10.250.2.1 packet-size 1600 df-bit count 5
! Success rate is 100 percent (5/5)  -> Carrier-B supports jumbo VXLAN frames
show interface Ethernet1/49-50 | include Ethernet|MTU`
      },
      {
        title: 'Isolate Single-Tenant (TENANT-OT-WMS) NVE, VRF & Route-Target Breakdown (Simulated evidence)',
        label: 'Isolate Single-Tenant (TENANT-OT-WMS) NVE, VRF & Route-Target Breakdown (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Executed on GAMMA-BGW-01 (DR-GAMMA) when TENANT-OT-WMS fails while TENANT-ERP works
show vrf TENANT-OT-WMS detail | include VRF-ID|L3VNI|RT
show nve vni 50012
! Interface VNI      Multicast-group   State Mode Type [BD/VRF]      Flags
! nve1      50012    UnicastBGP        Down  CP   L3 [TENANT-OT-WMS] (Missing SVI VLAN 2012!)
show ip route vrf TENANT-OT-WMS
show bgp l2vpn evpn vni 50012`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `df-bit` probes prove `DCI-CARRIER-A` passes 1472B payloads (1500B IP) yet drops 1550B VXLAN frames while `DCI-CARRIER-B` passes 1600B cleanly; in the single-tenant check, `show nve vni 50012` reveals `State: Down` on `GAMMA-BGW-01` due to a missing L3VNI SVI (`Vlan2012`), isolating the fault strictly to `TENANT-OT-WMS`.',
    comparisonTable: {
      title: 'Partial Multi-Site Failure Signatures: Single-Tenant vs MTU vs Single-DCI-Path',
      headers: ['Failure Pattern', 'Affected Scope', 'Diagnostic Signature', 'Immediate Mitigation'],
      rows: [
        ['Single-Tenant Isolation (`TENANT-OT-WMS` only)', '1 VRF / L3VNI; other VRFs 100% healthy', '`show nve vni <l3vni>` `Down`, missing RT import, or VRF ACL', 'Fix L3VNI SVI/`nve1` binding or RT policy on affected VRF only'],
        ['VXLAN MTU Blackhole on DCI', 'All tenants; SSH/`ping` OK, large TLS/SMB stalls', '`ping ... df-bit packet-size 1550` fails 100%', 'Drain sub-MTU carrier (`DCI-CARRIER-A`) or clamp MSS temporarily'],
        ['Single-DCI-Path Corruption / Drop', '~50% of cross-site flows degrade/timeout', 'Pinning probe to `DCI-CARRIER-A` fails; `B` passes', 'Graceful BGP drain on degraded carrier path & escalate to carrier'],
        ['Selective L2VNI Non-Extension', 'L3 routed OK; stretched L2 subnet fails', 'L2VNI lacks `multisite ingress-replication` on BGW', 'Add `multisite` replication & verify Type-3 IMET peer state']
      ]
    },
    troubleshooting: [
      {
        symptom: 'SSH logins from `DC-ALPHA` to `DC-BETA` work across `TENANT-ERP`, yet HTTPS payloads > 1400 bytes hang for ~50% of sessions',
        causes: [
          'A carrier maintenance on `DCI-CARRIER-A` reset intermediate L2 MPLS/QinQ transport MTU to `1500B`, while `DCI-CARRIER-B` remained at `9000B`.',
          'Because `ALPHA-BGW-01` hashes 50% of UDP 4789 flows onto `DCI-CARRIER-A` with `DF=1`, every large packet on that ECMP bucket is dropped silently.'
        ],
        resolution: [
          'Run `ping <peer> source <link-ip> packet-size 1550 df-bit` independently over `DCI-CARRIER-A` and `DCI-CARRIER-B`.',
          'Apply `bgp graceful-shutdown` or interface `shutdown` on `DCI-CARRIER-A` links (verifying `DCI-CARRIER-B` capacity) until the carrier restores >= 1600B MTU.'
        ]
      },
      {
        symptom: '`TENANT-OT-WMS` lost cross-site reachability to `DR-GAMMA` immediately after adding `GAMMA-BGW-02`, while `TENANT-ERP` and `TENANT-SHARED` remain unaffected',
        causes: [
          'On `GAMMA-BGW-02`, `vlan 2012` (`vn-segment 50012`) or `interface Vlan2012` (`vrf member TENANT-OT-WMS` + `ip forward`) was omitted, leaving `nve1` L3VNI `50012` in `Down` state.',
          'Shared underlay and `TENANT-ERP` VNIs work normally because their SVIs and L3VNIs were provisioned.'
        ],
        resolution: [
          'Inspect `show nve vni 50012` and `show interface Vlan2012` on both `GAMMA-BGW-01` and `GAMMA-BGW-02`.',
          'Provision the missing L3VNI VLAN/SVI (`ip forward`, `no shut`) and confirm `show nve vni 50012` transitions to `Up`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: DF-Bit Per-Circuit MTU Sweeping & Single-Tenant L3VNI Audit',
      objectives: [
        'Calculate exact VXLAN outer packet sizes and run per-carrier `df-bit` probes across `DCI-CARRIER-A` and `DCI-CARRIER-B`',
        'Audit `TENANT-OT-WMS` L3VNI `50012` end-to-end across `DC-ALPHA` and `DR-GAMMA` BGWs'
      ],
      steps: [
        'Run `ping ... df-bit` at `1472`, `1550`, and `1600` bytes pinned separately to `DCI-CARRIER-A` and `DCI-CARRIER-B` P2P endpoints.',
        'Simulate an omitted L3VNI SVI (`Vlan2012`) on `GAMMA-BGW-02` and observe `show nve vni 50012` `Down` state while `TENANT-ERP` stays `Up`.',
        'Restore the SVI and verify `TENANT-OT-WMS` Type-5 route installation and forwarding across `DR-GAMMA`.'
      ]
    },
    interviewQA: [
      { q: 'Why does a 1500-byte carrier MTU limit on `DCI-CARRIER-A` break large VXLAN TCP transfers while `ping` and SSH keep working?', a: 'B1-B2: VXLAN adds 50+ bytes of outer header, pushing normal 1500-byte server packets over the 1500-byte carrier limit so they get dropped. Senior Detail: Inner 1500B IP frames encapsulated with VXLAN become 1550–1554B outer IP packets (`DF=1`). Tiny SSH keystrokes and 64B `ping` packets fit below 1500B, while bulk HTTP/SMB/DB segments exceed it and vanish inside the carrier without returning ICMP `Fragmentation Needed` to the tenant host. Follow-up: What is the fastest CLI test on `ALPHA-BGW-01` to catch this? `ping <dci-peer> source <p2p-ip> packet-size 1550 df-bit`.', difficulty: 'Foundation' },
      { q: 'When `TENANT-OT-WMS` fails across `DC-ALPHA` and `DR-GAMMA` while `TENANT-ERP` works perfectly, what layers of the 17-layer tree can you immediately rule out?', a: 'B1-B2: You can rule out shared physical fiber, underlay OSPF/BGP, VTEP reachability, and basic DCI connectivity. Senior Detail: Since `TENANT-ERP` traverses the identical Spines, BGW VIPs, `ISN-RS-01/02`, and `DCI-CARRIER-A/B` circuits, shared L1 and underlay planes are healthy. Focus immediately on `TENANT-OT-WMS` L3VNI/L2VNI `nve1` bindings (`show nve vni`), VRF Route-Target import/export, per-VRF TCAM limits, and tenant-specific firewall policies. Follow-up: What common BGW omission leaves an L3VNI `Down`? Missing `interface Vlan<id>` with `ip forward` and `vrf member`.', difficulty: 'Intermediate' },
      { q: 'Why does shrinking `system jumbomtu` across a Nexus fabric NOT fix a carrier DCI MTU mismatch—and what happens if you reduce OSPF P2P MTU on only one side?', a: 'B1-B2: Lowering fabric MTU does not shrink host packets without MSS clamping or PMTUD, and mismatched OSPF MTU breaks the underlay adjacency. Senior Detail: OSPF embeds interface MTU in DBD packets; changing MTU on one side without `ip ospf mtu-ignore` stalls adjacency in `EXSTART`, taking down the entire site-to-DCI path. Instead, keep fabric MTU at `9216`, drain the sub-MTU DCI circuit (`bgp graceful-shutdown`) onto the healthy `9000B` carrier, or apply targeted edge `ip tcp adjust-mss` only if no healthy jumbo path exists. Follow-up: What minimum outer MTU is safe for standard VXLAN without CloudSec? At least 1550–1600B (9216B recommended).', difficulty: 'Senior' },
      { q: 'How do you isolate a single-carrier blackhole when `ALPHA-BGW-01` ECMP-hashes across `DCI-CARRIER-A` and `DCI-CARRIER-B`?', a: 'B1-B2: Test each carrier interface directly using explicit source IPs and inspect per-interface counters and BGP next-hops. Senior Detail: Standard BGW-VIP-to-BGW-VIP pings hit only one ECMP hash bucket. Pin `df-bit` ICMP probes (`1472B`, `1550B`, `8900B`) to each physical P2P subnet (`10.250.1.x` vs `10.250.2.x`), compare `show interface counters errors` / `OutDiscards` per uplink, and use `show routing hash` / ERSPAN to confirm which carrier drops VXLAN UDP 4789. Once confirmed, drain the broken carrier via BGP community/graceful-shutdown without interrupting `DCI-CARRIER-B`. Follow-up: Why use `bgp graceful-shutdown` rather than hard `shut` first? It lets BGP converge onto `DCI-CARRIER-B` before tearing down the physical link.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 8. ms5d2c-ops-backup-saturation-external-rt
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-backup-saturation-external-rt',
    title: 'Triage: Nightly Storage/Backup DCI Saturation & External WAN/BGP Policy Leakage Across Sites',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Resolve nightly 02:00 UTC DCI queue starvation caused by un-shaped backup/replication floods and prevent external WAN/BGP route leakage or suboptimal site tromboning across EuroForge BGWs.',
    tags: ['Backup Saturation', 'QoS', 'DCI', 'BGP Leakage', 'Tromboning', 'Route Policy'],
    overview: 'Two high-impact multi-site operational failures rarely look like hardware faults: (1) **Nightly DCI saturation**, where `01:00–04:00 UTC` snapshot replication from `DC-ALPHA` to `DR-GAMMA` fills shared `DCI-CARRIER-A/B` egress buffers, starving `TENANT-ERP` latency-sensitive transactions and even triggering BGP/BFD hold-timer drops if control-plane DSCP markings are not protected; and (2) **External WAN/BGP policy leakage**, where missing `route-map` tags, `soO` (Site-of-Origin) loops, or overly broad `/16` vs `/24` external advertisements pull `DC-BETA` WAN traffic through `DC-ALPHA` borders, saturating the DCI with unwanted North-South trombone traffic.',
    keyConcepts: [
      { term: 'VXLAN Outer DSCP Preservation (`qos copy-policy` / Trust DSCP)', detail: 'By default or misconfiguration, VXLAN encapsulation must preserve inner tenant DSCP (`EF`/`CS6` for BGP/BFD and `AF31` for `TENANT-ERP`, vs `CS1`/Scavenger for storage backup) into the outer IP header so `DCI-CARRIER-A/B` queues protect control-plane and interactive traffic during backup spikes.' },
      { term: 'Control-Plane & Interactive Queue Starvation Under Backup Load', detail: 'When bulk TCP/NVMe replication hits 100% of a 10G/40G/100G DCI circuit without egress QoS shaping or WRED, queuing latency jumps from 18 ms to 300+ ms, causing TCP timeouts in `TENANT-ERP` and potential BFD drops if carrier/BGW queues treat `CS6` as Best Effort.' },
      { term: 'External WAN/BGP Policy Leakage & Site Tromboning', detail: 'If `DC-ALPHA` Border Leaves import an external WAN `/16` summary or branch `/24` and re-export it into EVPN Type-5 without site-tagged communities (`65100:101`) or `as-path` filtering, `DC-BETA` servers may reach local `DC-BETA` WAN branches across the DCI via `DC-ALPHA`.' },
      { term: 'Loop Prevention Between External WAN & Multi-Site EVPN', detail: 'Always tag external routes redistributed or peered at `DC-ALPHA` and `DC-BETA` borders with distinct BGP communities (and `route-tag` / `SoO`), denying `DC-ALPHA`-learned WAN prefixes from re-advertising out `DC-BETA` WAN routers back into the MPLS/SD-WAN core.' }
    ],
    architectureDetails: [
      {
        term: 'DCI Backup Congestion vs WAN Policy Tromboning Flows',
        title: 'DCI Backup Congestion vs WAN Policy Tromboning Flows',
        detail: 'ASCII Congestion & Leakage Map:\n```\n1) Backup Saturation (02:00 UTC):\n   [ALPHA Backup CS1] ==(Unshaped 98G)==> [DCI-CARRIER-A/B] --> Starves [TENANT-ERP AF31] & [BFD CS6]\n\n2) External WAN Route Leakage:\n   [WAN Branch] ---> [DC-ALPHA Border] ==(Type-5 w/o Site Tag)==> [DCI] ===> [DC-BETA Hosts]\n   (DC-BETA hosts trombone across DCI instead of using local DC-BETA WAN gateway!)\n```'
      },
      {
        term: 'Multi-Site Border Tagging & Local-Exit Preference',
        title: 'Multi-Site Border Tagging & Local-Exit Preference',
        detail: 'Each EuroForge site border stamps incoming WAN routes with a site-exit community (`65100:101` for `DC-ALPHA`, `65100:102` for `DC-BETA`) and raises `LOCAL_PREF` (e.g., `200` local vs `150` remote) on the local border while denying re-redistribution into external WAN peers, keeping North-South traffic local to each site unless the local WAN fails.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never push a restrictive `route-map` or `qos service-policy` onto `ALPHA-BGW-01/02` or external Border Leaves during active backup or peak hours without verifying implicit `deny` clauses and `class-default` allocations; a missing final `permit` or 0% `class-default` bandwidth cap can drop all production traffic instantly.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Take `checkpoint pre-qos-rt-fix` on the target BGW/Border, stage new QoS policies in `police`/`shape` monitor or generous bandwidth ratios first, and verify `show bgp ipv4 unicast` / `show bgp l2vpn evpn` prefix counts after route-map edits. Revert immediately via `no service-policy output ...` or `rollback running-config checkpoint pre-qos-rt-fix`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify DCI Egress Queue Drops & Backup Traffic Classification on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Verify DCI Egress Queue Drops & Backup Traffic Classification on ALPHA-BGW-01 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Executed at 02:15 UTC during nightly backup slowdown
show queuing interface Ethernet1/49 | include Queue|Drop|Tx
! Egress Queue q-default (BE/CS1): Tx 94.2 Gbps | Dropped Packets: 4,829,110
! Egress Queue q3 (AF31-ERP):      Tx  1.1 Gbps | Dropped Packets: 0
show policy-map interface Ethernet1/49 output
! Verify Scavenger/Backup (CS1) is capped/shaped rather than starving default/AF31
show interface Ethernet1/49 | include 30 second|output rate
!   30 second output rate 95412000000 bits/sec, 8120400 packets/sec`
      },
      {
        title: 'Prevent External WAN Route Leakage & Site Tromboning on Border/BGW (Simulated evidence)',
        label: 'Prevent External WAN Route Leakage & Site Tromboning on Border/BGW (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Tag DC-ALPHA WAN prefixes and block re-export of DC-BETA-originated WAN prefixes
ip community-list standard CL-WAN-FROM-BETA permit 65100:102
route-map RM-WAN-OUT-ALPHA deny 10
  match community CL-WAN-FROM-BETA
route-map RM-WAN-OUT-ALPHA permit 20
  match tag 101
! Inspect EVPN Type-5 external routes for unexpected cross-site tromboning
show bgp l2vpn evpn 10.180.0.0/16
! Verify local DC-BETA border advertises LP 200 vs remote DC-ALPHA LP 150`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show queuing interface Ethernet1/49` isolates 4.8M drops to the `q-default`/`CS1` backup queue while `q3` (`AF31` `TENANT-ERP`) experiences zero drops, and `RM-WAN-OUT-ALPHA` uses community `65100:102` to stop `DC-BETA` WAN prefixes from looping or tromboning out `DC-ALPHA`.',
    comparisonTable: {
      title: 'DCI Saturation vs External WAN Route Leakage Triage Guide',
      headers: ['Operational Symptom', 'Time / Topology Pattern', 'Primary Verification', 'Structural Remediation'],
      rows: [
        ['Nightly latency spikes (`01:00–04:00 UTC`)', 'Correlates with backup/storage replication jobs', '`show queuing interface`, 1s MDT drops', 'Mark backup `CS1`, enforce outer DSCP trust & egress QoS shaping'],
        ['BGP/BFD drops during traffic bursts', 'DCI utilization near 100%, control packets starved', '`show policy-map interface`, CoPP stats', 'Guarantee `CS6` strict priority across BGW & `DCI-CARRIER-A/B`'],
        ['`DC-BETA` WAN traffic crosses `DC-ALPHA` DCI', 'Asymmetric or high DCI baseline all day', '`show bgp l2vpn evpn <wan-prefix>` LP/origin', 'Site-specific BGP communities (`65100:101/102`) + higher local LP'],
        ['WAN-to-EVPN routing loop / flapping', 'Same external prefix toggles between sites', '`show bgp ipv4 unicast` AS-path/tag churn', 'Deny remote site-tagged communities on outbound WAN `route-map`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Every night at `02:00 UTC`, `TENANT-ERP` sessions between `DC-ALPHA` and `DR-GAMMA` freeze and `ALPHA-BGW-01` logs `BFD-5-SESSION_STATE_DOWN`',
        causes: [
          'Un-marked `TENANT-SHARED` storage backup replication saturates `DCI-CARRIER-A/B` at 98%+, and VXLAN outer DSCP mapping collapsed all flows into `default` queue.',
          'Carrier QoS dropped un-marked BFD/BGP control packets alongside bulk backup frames.'
        ],
        resolution: [
          'Inspect `show queuing interface` on `ALPHA-BGW-01` DCI ports during the `02:00 UTC` window and check outer DSCP values via ERSPAN.',
          'Classify backup traffic as `CS1` (Scavenger/Bulk) with a bounded egress bandwidth cap, preserve `AF31` (`TENANT-ERP`) and `CS6` (BGP/BFD) in outer VXLAN headers, and coordinate matching carrier QoS classes.'
        ]
      },
      {
        symptom: 'A new branch WAN subnet `10.180.40.0/24` in `DC-BETA` adds 8 Gbps of unexpected traffic across `DCI-CARRIER-A`',
        causes: [
          'A `route-map` edit on `DC-ALPHA` Border Leaf redistributed a broader `/16` or set `LOCAL_PREF 200` on `DC-ALPHA` without site-exit community filtering.',
          '`DC-BETA` hosts therefore routed branch traffic across `DC-ALPHA` instead of exiting `DC-BETA` locally.'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn 10.180.40.0` on `BETA-LEAF-01` and `ISN-RS-01` to identify which border holds best-path `LOCAL_PREF`.',
          'Enforce `65100:101`/`65100:102` site-exit communities and `LOCAL_PREF 200` for local-site WAN borders vs `150` for remote-site backup borders.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Separating Backup Bulk Traffic from ERP & Stopping WAN BGP Leakage',
      objectives: [
        'Diagnose egress queue saturation using `show queuing interface` without blaming hardware links',
        'Design BGP community filtering (`65100:101` / `65100:102`) to prevent cross-site WAN loops and tromboning'
      ],
      steps: [
        'Inspect `show queuing interface` and `show policy-map interface` outputs on `ALPHA-BGW-01` under simulated backup saturation.',
        'Verify outer VXLAN DSCP preservation for `CS6` (control), `AF31` (`TENANT-ERP`), and `CS1` (backup).',
        'Write and trace `RM-WAN-OUT-ALPHA` and `RM-WAN-OUT-BETA` route-maps ensuring local WAN prefixes prefer local exit (`LP 200`) and never loop back out a remote site.'
      ]
    },
    interviewQA: [
      { q: 'How can nightly storage replication cause BGP/BFD flaps on `DCI-CARRIER-A` even when the physical fiber has zero CRC errors?', a: 'B1-B2: Un-shaped bulk traffic fills egress buffers, causing queuing delays and tail drops that starve BGP and BFD packets. Senior Detail: If backup streams enter the same default/Best-Effort queue as BFD (`UDP 3784`) and BGP (`TCP 179`)—either because inner DSCP was not copied to the outer VXLAN header or the carrier lacks strict-priority `CS6` queuing—queue latency exceeds `3 x BFD` intervals and tears down sessions. Follow-up: Which DSCP markings should remain separated across the DCI? `CS6` for control plane, `AF31`/`EF` for latency-sensitive `TENANT-ERP`, and `CS1` (capped) for nightly backups.', difficulty: 'Foundation' },
      { q: 'Why does copying inner DSCP to the outer VXLAN IP header matter on `ALPHA-BGW-01`?', a: 'B1-B2: Carrier routers only inspect the outer IP header of VXLAN packets when deciding QoS queue priority. Senior Detail: `DCI-CARRIER-A/B` underlay nodes cannot peek inside UDP 4789 to see inner tenant markings. Unless NX-OS preserves/maps inner DSCP into the outer VXLAN IP ToS field, `TENANT-ERP` and `CS1` backup packets look identical to the carrier and suffer identical tail drops during saturation. Follow-up: What command shows which queue dropped packets on the BGW? `show queuing interface <intf>` (and `show policy-map interface`).', difficulty: 'Intermediate' },
      { q: 'How do you stop external WAN routes learned at `DC-ALPHA` from leaking out `DC-BETA` WAN routers and creating an active routing loop?', a: 'B1-B2: Tag external routes at each site border with BGP communities and block remote-tagged routes from being re-advertised to external WAN peers. Senior Detail: Stamp routes received from `DC-ALPHA` WAN with community `65100:101` and `DC-BETA` WAN with `65100:102`. On outbound WAN `route-map`s at `DC-ALPHA`, explicitly `deny` `65100:102` (and vice versa at `DC-BETA`), while setting `LOCAL_PREF 200` locally and `150` for remote-site backup paths. Follow-up: What happens if a `route-map` omits the final `permit` sequence? All valid local routes are dropped too.', difficulty: 'Senior' },
      { q: 'Suppose `DC-BETA` servers suddenly send 10 Gbps of branch WAN traffic across `DCI-CARRIER-A` to `DC-ALPHA`, even though `DC-BETA` has its own healthy WAN link. How do you diagnose and fix it?', a: 'B1-B2: Check `show bgp l2vpn evpn` for those WAN prefixes to see why `DC-ALPHA` is winning BGP best-path over `DC-BETA`\'s local border. Senior Detail: Common triggers include a more-specific `/24` advertised at `DC-ALPHA` vs `/16` at `DC-BETA`, an accidental `LOCAL_PREF 250` on `DC-ALPHA` border, or a dropped eBGP session on `DC-BETA` WAN. Inspect `show bgp l2vpn evpn <prefix>` on `BETA-LEAF-01` to compare prefix length, `LOCAL_PREF`, and AS-Path, restore symmetric prefix granularity and local-exit `LP 200`, and verify DCI egress rate drops immediately. Follow-up: Why avoid fixing this with static overrides on individual Leaves? Static routes break automated failover if `DC-BETA` WAN later goes down.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN External Routing Configuration Guide 10.4(x)', url: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_external_routing_connections_vxlan.html' },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });

  // =========================================================================
  // 9. ms5d2c-ops-ndfc-success-data-broken
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-ndfc-success-data-broken',
    title: 'Triage: Controller Reports Deployment Success & Compliant While Data-Plane Forwarding Fails',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Resolve the most deceptive controller-managed failure mode: NDFC reports "Deployment Success" and "In-Sync", yet ASIC FIB, vPC peer-link consistency, NVE state, or VTEP/RMAC resolution breaks data-plane forwarding.',
    tags: ['NDFC', 'Deployment Success', 'ASIC FIB', 'vPC Consistency', 'Control vs Data Plane', 'Triage'],
    overview: 'A controller confirming **"Deployment Success" and "In-Sync"** only proves one thing: NX-OS accepted the CLI/NX-API syntax generated by `ND-CLUSTER-01` without a parser error. It does **not** guarantee that `interface nve1` brought up the VNI, that vPC peers passed Type-1 consistency checks, that BGP EVPN imported the Route-Target, or that the Cloud Scale ASIC programmed the hardware adjacency. When `ND-CLUSTER-01` shows green while `TENANT-ERP` drops packets across `DC-ALPHA` and `DC-BETA`, Principal engineers bypass the green controller badge and audit **four hardware/runtime layers**: (1) NVE & VNI operational state (`show nve vni`), (2) vPC Type-1/VTEP VIP consistency (`show vpc consistency-parameters global`), (3) Hardware FIB & adjacency (`show forwarding ipv4 route`, `show hardware internal`), and (4) Underlay/overlay runtime reachability.',
    keyConcepts: [
      { term: 'Syntax Acceptance vs Runtime Operational State', detail: 'NDFC validates configuration text against switch `running-config` (`In-Sync`). If a new VNI lacks its underlying `vlan <id>` or `interface Vlan<id>` on a single Leaf, or if `nve1` `source-interface` is down, the CLI parses cleanly (`Deployment Success`) while runtime forwarding fails.' },
      { term: 'vPC Consistency & Silent Orphan Port Isolation', detail: 'Deploying a new `vn-segment` on `ALPHA-LEAF-01` without matching VLAN-to-VNI mapping on its vPC peer `ALPHA-LEAF-02` passes individual CLI syntax checks—yet `show vpc consistency-parameters` suspends the VLAN on the secondary vPC leg, dropping 50% of server LACP flows.' },
      { term: 'Control-Plane RIB vs Cloud Scale ASIC FIB Divergence', detail: 'If TCAM/LPM space exhausts, an RMAC fails resolution, or a rare NX-OS software-to-ASIC sync defect occurs, `show bgp l2vpn evpn` and `show ip route vrf` look populated while `show forwarding ipv4 route` shows `Drop` or missing adjacency.' },
      { term: 'Intent Gap: Correct Syntax, Wrong Operational Semantics', detail: 'Deploying a valid `route-target` string (`65100:50999` instead of `65100:50011`) or applying an attachment policy to the wrong Leaf group leaves NDFC `In-Sync` and `Success` while isolating the tenant completely.' }
    ],
    architectureDetails: [
      {
        term: 'NDFC Syntax Acceptance vs ASIC Data-Plane Execution Gap',
        title: 'NDFC Syntax Acceptance vs ASIC Data-Plane Execution Gap',
        detail: 'ASCII Verification Gap:\n```\n[ND-CLUSTER-01 NDFC] --(NX-API Push)--> [NX-OS Parser: 200 OK -> "Deployment Success / In-Sync"]\n                                                  |\n   +----------------------------------------------+----------------------------------------------+\n   |                                              |                                              |\n   v (Runtime State)                              v (vPC Consistency)                            v (ASIC FIB)\n[show nve vni: Down?]                    [show vpc consistency: Suspend?]               [show forwarding: Missing/Drop?]\n```'
      },
      {
        term: 'Mandatory Post-Deployment Data-Plane Verification Gates',
        title: 'Mandatory Post-Deployment Data-Plane Verification Gates',
        detail: 'Never close an NDFC change ticket solely on `Completed / In-Sync` status. Gate every production `ND-CLUSTER-01` deploy on automated post-checks verifying: `show nve vni` = `Up`, `show vpc` = `up` with zero suspended VLANs, `show bgp l2vpn evpn` prefix presence, and `show forwarding ipv4 route` hardware programming.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'When NDFC reports `Success` while data-plane forwarding fails, never blindly hit `Deploy` again or reload a Leaf without first capturing `show forwarding`, `show vpc consistency-parameters`, and `show nve vni`; reloading destroys transient ASIC/L2RIB state that Cisco TAC needs to diagnose hardware programming defects.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If a newly deployed NDFC network/VRF causes data-plane loss despite `Deployment Success`, record the runtime evidence first, then roll back via NDFC (`Detach` / revert intent to prior committed template revision and preview `Pending Config`) or restore pre-change NX-OS `checkpoint` if controller access is degraded.'
      }
    ],
    cliConfigs: [
      {
        title: 'Detect Runtime NVE & vPC Suspension Behind an NDFC "In-Sync" Badge (Simulated evidence)',
        label: 'Detect Runtime NVE & vPC Suspension Behind an NDFC "In-Sync" Badge (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! NDFC reports ALPHA-LEAF-01/02 "Deployment Success" & "In-Sync"
show vpc brief | include Vlan|consistency
! vPC Peer-link status: up | VLANs suspended due to Type-1/VNI mismatch: 1110
show vpc consistency-parameters vlans | include 1110|VNI
! Vlan1110   VXLAN VNI Mapping   101110 (Local)   101119 (Peer)  <-- TYPO IN INTENT!
show nve vni 101110
! nve1  101110  UnicastBGP  Up  CP  L2 [1110]`
      },
      {
        title: 'Detect RIB-to-ASIC Hardware FIB Divergence on Cloud Scale Leaf (Simulated evidence)',
        label: 'Detect RIB-to-ASIC Hardware FIB Divergence on Cloud Scale Leaf (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Control-plane RIB holds prefix, yet hardware FIB failed to program adjacency
show ip route 10.11.20.0/24 vrf TENANT-ERP
! 10.11.20.0/24, ubest/mbest: 1/0, *via 10.101.254.100%default, [200/0], bgp-65101
show forwarding ipv4 route 10.11.20.0/24 vrf TENANT-ERP
! Prefix 10.11.20.0/24 -> Next-hop: Drop (Unresolved RMAC / LPM Table Full)
show system internal forwarding ipv4 route 10.11.20.0/24 vrf TENANT-ERP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Even though `ND-CLUSTER-01` displays `Deployment Success` and `In-Sync`, `show vpc consistency-parameters vlans` exposes a mismatched VLAN-to-VNI mapping (`101110` vs `101119`) suspending `Vlan1110` on the vPC peer, and `show forwarding ipv4 route` catches a RIB-to-ASIC `Drop` state invisible to controller syntax checks.',
    comparisonTable: {
      title: 'Why NDFC "Success / In-Sync" Can Coexist With Data-Plane Failure',
      headers: ['Failure Layer', 'Why NDFC Still Shows Green', 'Authoritative Switch Verification', 'Remediation Path'],
      rows: [
        ['vPC VLAN/VNI Type-1 Mismatch', 'Each switch parsed its own valid CLI line', '`show vpc consistency-parameters vlans`', 'Align NDFC network/VNI attachment across both vPC peers & re-deploy'],
        ['NVE VNI Operational `Down`', '`member vni` exists in config text', '`show nve vni <vni>` + `show vlan id <id>`', 'Create missing `vn-segment` / SVI or bring up `nve1` `source-interface`'],
        ['Semantic Route-Target Typo', 'Valid `rt` syntax deployed cleanly', '`show bgp l2vpn evpn` + `show vrf detail`', 'Fix `route-target` template parameter in NDFC & verify EVPN import'],
        ['ASIC FIB / LPM Exhaustion', 'Control plane accepted CLI & BGP routes', '`show forwarding ipv4 route` + `show hardware capacity`', 'Free LPM/Host TCAM headroom, capture diagnostics, refresh/re-install FIB']
      ]
    },
    troubleshooting: [
      {
        symptom: '`ND-CLUSTER-01` deployed `Vlan1110` (`TENANT-ERP`) across `ALPHA-LEAF-01` and `ALPHA-LEAF-02` with `Success`, yet 50% of traffic from dual-homed ESXi hosts drops',
        causes: [
          'An override profile on `ALPHA-LEAF-02` mapped `Vlan1110` to `vn-segment 101119` instead of `101110`; each switch passed NDFC syntax compliance independently.',
          'vPC consistency checking detected the VNI mismatch and suspended `Vlan1110` on `ALPHA-LEAF-02`\'s vPC member ports.'
        ],
        resolution: [
          'Run `show vpc brief` and `show vpc consistency-parameters vlans` on both `ALPHA-LEAF-01` and `ALPHA-LEAF-02`.',
          'Remove the conflicting override in `ND-CLUSTER-01`, deploy matching `vn-segment 101110`, and confirm `Vlan1110` leaves suspended state.'
        ]
      },
      {
        symptom: 'NDFC `In-Sync` confirms a new `TENANT-SHARED` subnet exists on `BETA-LEAF-01`, and `show ip route` lists it, yet packets drop at `BETA-LEAF-01`',
        causes: [
          'The hardware FIB entry shows `Drop` in `show forwarding ipv4 route` due to LPM table exhaustion or an unresolved remote BGW Router-MAC adjacency.',
          'Controller compliance checks `running-config` text only—not ASIC hardware forwarding tables.'
        ],
        resolution: [
          'Run `show forwarding ipv4 route <prefix> vrf TENANT-SHARED` and `show hardware capacity forwarding` on `BETA-LEAF-01`.',
          'Resolve TCAM exhaustion or missing RMAC/NVE adjacency, capture `show tech-support forwarding` if an ASIC sync bug is suspected, and re-verify `show forwarding`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Beyond Controller Green Badges (NDFC Success vs ASIC Verification)',
      objectives: [
        'Identify a vPC VLAN/VNI mismatch suspended at runtime despite clean switch CLI parsing',
        'Verify RIB-to-ASIC parity using `show ip route` alongside `show forwarding ipv4 route`'
      ],
      steps: [
        'Review a simulated NDFC `Deployment Success` log for `ALPHA-LEAF-01/02` and list three runtime checks NDFC syntax compliance does not test.',
        'Inspect `show vpc consistency-parameters vlans` to catch a mismatched VNI suspending a production VLAN.',
        'Compare `show ip route vrf TENANT-ERP` against `show forwarding ipv4 route vrf TENANT-ERP` to verify valid RMAC and VTEP next-hop programming in hardware.'
      ]
    },
    interviewQA: [
      { q: 'What does NDFC "Deployment Success" and "In-Sync" actually prove—and what does it NOT prove?', a: 'B1-B2: It proves the switch accepted the configuration text without syntax errors, not that packets are actually forwarding in hardware. Senior Detail: `Deployment Success` confirms NX-API/CLI commit and `In-Sync` confirms `running-config` matches controller intent. It does not prove `nve1` VNI state is `Up`, vPC consistency checks passed across peers, BGP EVPN imported the Route-Target, or the Cloud Scale ASIC programmed the FIB. Follow-up: Name three runtime commands required after an NDFC deploy. `show nve vni`, `show vpc brief`, and `show forwarding ipv4 route`.', difficulty: 'Foundation' },
      { q: 'How can a vPC pair (`ALPHA-LEAF-01` and `ALPHA-LEAF-02`) both report `In-Sync` in `ND-CLUSTER-01` while suspending a production VLAN?', a: 'B1-B2: Each switch can have valid local syntax that disagrees with its vPC peer, triggering vPC runtime suspension. Senior Detail: If a switch-level override or stale port profile maps `Vlan1110` to `101110` on `ALPHA-LEAF-01` and `101119` on `ALPHA-LEAF-02`, both configs parse cleanly and match their individual intents. At runtime, CFS/vPC Type-1 consistency detects the mismatch and suspends `Vlan1110` on the secondary peer. Follow-up: What symptom do dual-homed LACP servers see? Deterministic 50% packet loss based on port-channel hash.', difficulty: 'Intermediate' },
      { q: 'You observe a prefix present in `show ip route vrf TENANT-ERP` on `BETA-LEAF-01`, yet `show forwarding ipv4 route` shows `Drop`. What are the top causes?', a: 'B1-B2: Hardware table exhaustion, unresolved VTEP/RMAC adjacency, or a software-to-ASIC programming desync. Senior Detail: First check `show hardware capacity forwarding` for Host/LPM TCAM exhaustion. Second, verify the EVPN Router-MAC extended community and NVE peer adjacency (`show nve peers`, `show forwarding adjacency`). Third, if capacity and adjacencies are healthy, collect `show tech-support forwarding` before any process restart to diagnose an NX-OS FIB sync defect. Follow-up: Why avoid rebooting the Leaf before collecting `show forwarding`? Rebooting erases the forensic ASIC state needed for RCA.', difficulty: 'Senior' },
      { q: 'Design an automated post-deployment validation gate for `ND-CLUSTER-01` so "false-green" NDFC deployments fail closed in CI/CD pipelines.', a: 'B1-B2: After every NDFC deploy, automatically query switches via NX-API/gNMI to verify runtime NVE, vPC, BGP EVPN, and hardware FIB state. Senior Detail: Build a post-deploy verification stage triggered by `ND-CLUSTER-01` webhooks: (1) assert `0` suspended VLANs in `show vpc brief`, (2) assert `Up` state on all target VNIs in `show nve vni`, (3) assert expected Type-2/Type-5 prefix counts and `Established` peers in `show bgp l2vpn evpn`, (4) verify `show hardware capacity` < 80% and `show forwarding` non-drop adjacency for canary prefixes, and (5) trigger an automated NDFC intent rollback/alert if any runtime assertion fails. Follow-up: Why test canary prefixes in `show forwarding` rather than just `show ip route`? Only `show forwarding` proves the Cloud Scale ASIC actually installed the path.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Fabric Controller (NDFC) Configuration Guide', url: REFS.ndfcConfigGuide },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Verification Guide 10.4(x)', url: REFS.nxVerifyEvpn104 }
    ]
  });

  // =========================================================================
  // 10. ms5d2c-ops-incident-command-rca
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'ms5d2c-ops-incident-command-rca',
    title: 'Major Multi-Site Incident Command, Evidence Preservation During Service Restore & Executive Post-Incident RCA',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Lead Sev-1 multi-site outages across DC-ALPHA, DC-BETA, and DR-GAMMA with clear Incident Commander / Tech Lead separation, a 90-second read-only evidence lock before mitigation, safe GIR/BGP service restoration, and blameless executive RCA.',
    tags: ['Incident Command', 'RCA', 'Evidence Preservation', 'GIR', 'Sev-1', 'Leadership'],
    overview: 'During a Sev-1 outage affecting `TENANT-ERP` across `DC-ALPHA` and `DC-BETA`, uncoordinated troubleshooting causes secondary outages: three engineers SSH into `ALPHA-BGW-01` simultaneously, one restarts BGP while another pushes an NDFC deploy, destroying root-cause evidence and doubling recovery time. Principal engineers enforce structured **Major Incident Command**: separating **Incident Commander (IC)** (coordination, business updates, change freeze) from **Technical Lead** (hypothesis tracking, read-only **90-second evidence lock** before any disruptive action, and deterministic service restore via GIR/graceful BGP drain). Afterward, an **Executive Post-Incident RCA** translates low-level EVPN/ASIC findings into factual timelines, blast-radius quantification, systemic safeguards, and verifiable prevention owners.',
    keyConcepts: [
      { term: 'Role Separation: Incident Commander vs Technical Lead vs Scribe', detail: 'The **IC** owns stakeholder communication, bridge discipline, and change-freeze authority; the **Tech Lead** owns the 17-layer hypothesis board and approves every CLI/NDFC action; the **Scribe** records UTC timestamps, exact commands run, and artifact paths so no parallel unapproved edits occur.' },
      { term: '90-Second Evidence Preservation Lock Before Mitigation', detail: 'Even under Sev-1 pressure, take 60–90 seconds to run a scripted read-only snapshot (`show nve peers`, `show nve multisite`, `show bgp l2vpn evpn`, `show interface counters errors`, `show accounting log`, `show hardware capacity`) on the impacted BGW/Leaf before executing `bgp graceful-shutdown`, GIR isolation, or failovers.' },
      { term: 'Controlled Service Restoration (GIR / Graceful Drain Over Blind Restarts)', detail: 'Restore service through deterministic traffic shifting—such as NX-OS **GIR (`system mode maintenance`)** on a misbehaving Spine/BGW or `bgp graceful-shutdown` on `DCI-CARRIER-A`—rather than blind `reload` or `clear bgp *` commands that drop healthy flows.' },
      { term: 'Executive & Blameless Engineering RCA Structure', detail: 'A Principal RCA separates **Trigger** (e.g., carrier fiber cut + missing `dci-tracking`), **Contributing Systemic Gaps** (e.g., un-monitored TCAM, missing pre-deploy check), **Verified Evidence** (UTC syslog/CLI/telemetry), **Customer Impact**, and **Actionable Corrective Items** with owners and due dates—never blaming individuals.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Sev-1 Incident Command & Evidence-Safe Recovery Flow',
        title: 'EuroForge Sev-1 Incident Command & Evidence-Safe Recovery Flow',
        detail: 'ASCII Incident Lifecycle:\n```\n[Sev-1 Alert] -> [Bridge Freeze: 1 IC + 1 Tech Lead + 1 Scribe]\n       |\n       v (T+0 to T+2m: Read-Only 90s Evidence Lock across BGWs / Leaves / ND-CLUSTER-01)\n[Hypothesis Board] -> Isolate Blast Radius (Single Tenant vs Single Carrier vs Full Site)\n       |\n       v (Checkpoint + Controlled Restore: GIR Isolate / BGP Graceful Drain / Failover)\n[Verify Data-Plane + App Health] -> [Release Bridge] -> [Blameless Executive & Technical RCA]\n```'
      },
      {
        term: 'Pre-Staged Read-Only Incident Triage Bundle',
        title: 'Pre-Staged Read-Only Incident Triage Bundle',
        detail: 'Maintain an automated NX-API / Python read-only "Sev-1 First-Responder Bundle" on `ND-CLUSTER-01` (or bastion) that pulls synchronized `T_incident` state across `DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, and `ISN-RS-01/02` in under 90 seconds, storing immutable artifacts for post-incident RCA.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never authorize two engineers to push competing mitigations simultaneously (e.g., an NDFC `Deploy` on `ND-CLUSTER-01` while someone edits `ALPHA-BGW-01` via CLI or engages GIR maintenance mode); parallel conflicting changes corrupt config state and prolong Sev-1 recovery.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before every Sev-1 mitigation step (GIR `system mode maintenance`, `bgp graceful-shutdown`, or firewall failover), capture an explicit `checkpoint pre-sev1-mitigation` and state the 60-second abort criterion aloud on the bridge (e.g., "If `TENANT-ERP` packet loss does not drop within 60 seconds of draining `ALPHA-BGW-02`, issue `no system mode maintenance` immediately").'
      }
    ],
    cliConfigs: [
      {
        title: '90-Second Sev-1 Evidence Preservation Lock Before Mitigation (Simulated evidence)',
        label: '90-Second Sev-1 Evidence Preservation Lock Before Mitigation (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Executed on ALPHA-BGW-02 prior to GIR isolation so forensic state is preserved
terminal length 0
show clock
show accounting log | last 30
show nve multisite status
show nve multisite dci-links
show nve peers
show bgp l2vpn evpn summary
show interface counters errors
show hardware capacity forwarding
! Save running state & pre-mitigation checkpoint
checkpoint pre-sev1-mitigation
copy running-config bootflash:sev1-20261221-alpha-bgw-02.cfg`
      },
      {
        title: 'Controlled Multi-Site Service Restore via GIR / Graceful BGP Drain (Simulated evidence)',
        label: 'Controlled Multi-Site Service Restore via GIR / Graceful BGP Drain (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Isolate degraded ALPHA-BGW-02 cleanly so ALPHA-BGW-01 carries 100% of DC-ALPHA DCI
show system mode
configure terminal
  configure maintenance profile maintenance-mode
    router bgp 65101
      isolate
  system mode maintenance
! Verify remote BETA-BGW-01 shifted next-hop / traffic cleanly onto ALPHA-BGW-01
show bgp l2vpn evpn summary
show nve multisite status`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): The 90-second read-only evidence bundle captures `accounting log`, NVE/BGP state, interface errors, and `checkpoint pre-sev1-mitigation` on `ALPHA-BGW-02`, after which `system mode maintenance` (GIR) gracefully isolates the degraded BGW so `ALPHA-BGW-01` restores `TENANT-ERP` traffic without dropping active BGP tables prematurely.',
    comparisonTable: {
      title: 'Ad-Hoc Sev-1 Firefighting vs Structured Multi-Site Incident Command',
      headers: ['Operational Dimension', 'Ad-Hoc Firefighting', 'Principal Incident Command'],
      rows: [
        ['Bridge Authority', 'Multiple engineers running competing CLI/NDFC edits', '1 IC (comms/freeze) + 1 Tech Lead (actions) + 1 Scribe'],
        ['Evidence Handling', 'Immediate `clear bgp *` / `reload` destroys forensics', '90s read-only snapshot + `checkpoint` before mitigation'],
        ['Mitigation Method', 'Blind restarts or broad interface `shutdown`', 'Targeted GIR isolation, `bgp graceful-shutdown`, or verified failover'],
        ['Rollback Discipline', 'Improvised manual undoing under panic', 'Pre-stated 60s abort criteria + deterministic `checkpoint` revert'],
        ['Post-Incident RCA', 'Blame-focused or vague ("transient BGP glitch")', 'Fact-verified UTC timeline, systemic gaps, and tracked corrective owners']
      ]
    },
    troubleshooting: [
      {
        symptom: 'During a `DC-ALPHA` Sev-1 outage, an engineer ran `reload` on `ALPHA-BGW-02` to restore traffic, which temporarily fixed it—and the exact outage returned 72 hours later with no root-cause logs',
        causes: [
          'Reloading erased volatile `show forwarding`, L2RIB, and `show accounting log` memory state before a read-only evidence bundle was captured.',
          'Without knowing whether the cause was LPM exhaustion, a rogue host MAC move, or a carrier micro-loop, no permanent fix could be deployed.'
        ],
        resolution: [
          'Enforce a mandatory 90-second scripted read-only capture + `checkpoint` before any GIR isolation or device reload.',
          'Pair GIR (`system mode maintenance`) for fast service restoration with preserved pre-mitigation `show tech-support` files for offline RCA.'
        ]
      },
      {
        symptom: 'Two engineers simultaneously pushed an NDFC `Deploy` from `ND-CLUSTER-01` while another toggled `DCI-CARRIER-A` via SSH, turning a single-carrier brownout into a full `DC-ALPHA` isolation',
        causes: [
          'Lack of Incident Commander change-freeze discipline allowed uncoordinated actions across controller and CLI planes.',
          'Parallel remediation masked which change helped and severed the remaining healthy `DCI-CARRIER-B` path.'
        ],
        resolution: [
          'Assign a single IC to lock `ND-CLUSTER-01` deployments and SSH sessions to Tech-Lead-approved commands only.',
          'Roll back the conflicting edit via `checkpoint`, verify single-path stability, and document one serial remediation step at a time.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing a 90-Second Evidence Lock, GIR Isolation & Executive RCA Brief',
      objectives: [
        'Execute a non-destructive read-only evidence capture and `checkpoint` before running mitigation',
        'Draft a crisp 5-part Executive & Technical RCA separating trigger, systemic gap, evidence, and corrective action'
      ],
      steps: [
        'Execute the 90-second evidence sweep (`show clock`, `show accounting log`, `show nve multisite`, `show bgp l2vpn evpn`, `show hardware capacity`, `checkpoint`) on a lab BGW.',
        'Stage a simulated GIR `system mode maintenance` isolation on `ALPHA-BGW-02` with a written 60-second abort criterion (`no system mode maintenance`).',
        'Write a 1-page Executive RCA summarizing Trigger, Customer Impact, Verified Timeline (UTC), Root Cause vs Contributing Gaps, and 3 owner-assigned preventive controls.'
      ]
    },
    interviewQA: [
      { q: 'Why does a Principal Incident Lead insist on a 60-to-90-second read-only evidence lock before rebooting or clearing BGP during a Sev-1 outage?', a: 'B1-B2: Rebooting or clearing BGP destroys the live state needed to find the real cause, almost guaranteeing the outage will repeat. Senior Detail: Transient L2RIB sequence mismatches, ASIC FIB `Drop` states, interface error deltas, and local accounting logs vanish on `reload` or `clear bgp *`. A scripted 90-second read-only capture preserves the exact evidence while barely affecting total MTTR, enabling permanent remediation after service restore. Follow-up: What should happen immediately after capturing that evidence? Shift traffic cleanly using GIR or `bgp graceful-shutdown` rather than blind restarts.', difficulty: 'Foundation' },
      { q: 'How do Incident Commander (IC) and Technical Lead responsibilities differ on a major multi-site outage bridge?', a: 'B1-B2: The IC manages communications, roles, and discipline, while the Tech Lead directs technical diagnostics and fixes. Senior Detail: Separating IC from Tech Lead prevents the senior engineer debugging `ALPHA-BGW-01` from being interrupted every 5 minutes for executive ETAs. The IC enforces the change freeze (blocking rogue NDFC pushes or parallel SSH edits), tracks timers, and updates leadership; the Tech Lead maintains the 17-layer hypothesis board and approves single serialized actions. Follow-up: Who logs exact command timestamps? A dedicated Scribe.', difficulty: 'Intermediate' },
      { q: 'Why is NX-OS Graceful Insertion and Removal (GIR / `system mode maintenance`) superior to `shutdown` or `reload` when mitigating a degraded BGW?', a: 'B1-B2: GIR drains BGP and traffic gracefully onto the redundant BGW before isolating the switch, minimizing packet drops. Senior Detail: Shutting down links abruptly or reloading `ALPHA-BGW-02` drops in-flight packets until remote `BETA-BGW-01` and `DR-GAMMA` detect dead peers and reconverge. GIR applies `maintenance-mode` BGP graceful-shutdown / isolate policies first so `DC-ALPHA` and remote sites shift onto `ALPHA-BGW-01` smoothly while keeping `ALPHA-BGW-02` online for offline forensic inspection. Follow-up: What is the 60-second rollback command if GIR causes unexpected loss? `no system mode maintenance`.', difficulty: 'Senior' },
      { q: 'What separates an executive-ready Principal Post-Incident RCA from a weak "human error / network glitch" report?', a: 'B1-B2: A strong RCA proves the timeline with real logs, exposes systemic gaps instead of blaming people, and assigns verifiable fixes. Senior Detail: Structure the RCA around five factual sections: (1) Business Impact & Blast Radius (`TENANT-ERP` duration, unaffected tenants), (2) UTC-synchronized Causal Timeline (`T0` change/fault -> detection -> 90s lock -> GIR restore), (3) Technical Root Cause + Systemic Contributing Factors (e.g., missing `dci-tracking`, no `show forwarding` post-deploy check, stale drift), (4) Why Mitigation Worked, and (5) Time-bound Preventive Engineering Controls (CI validation gate, 1s MDT alert, runbook update) with named owners. Follow-up: How do you prevent RCA action items from rotting in a backlog? Tie them to change-freeze review gates or quarterly reliability reviews.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x) — GIR / Maintenance Mode', url: REFS.nxSysMgmt104 },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'Cisco Nexus Dashboard Insights User Guide', url: REFS.ndiUserGuide }
    ]
  });
})();
