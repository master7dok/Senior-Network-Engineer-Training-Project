/**
 * Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module H (10 Topics):
 * - Subcategory: nexus-ops-lifecycle (10 topics, IDs nx5d2a-ops-*)
 *
 * Governance notes:
 * - All CLI outputs and verification snippets are Simulated evidence (Device tested: 0).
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
    id: 'nexus-dc-masterclass',
    name: 'Cisco Nexus, NX-OS & Data Center Expert Masterclass',
    icon: '🏢',
    summary: 'Senior/Principal-level Data Center networking, Cisco Nexus 9000 Cloud Scale platforms, NX-OS administration, Layer 2 switching, vPC Expert Masterclass, Layer 3 underlay routing, physical optics, and lifecycle operations.'
  };

  const SUB_OPS = {
    id: 'nexus-ops-lifecycle',
    name: 'Nexus Operations, Upgrades, Maintenance & Incident RCA',
    summary: 'Production multi-plane health checks, operational and microburst baselines, 64-bit NX-OS image lifecycle (nxos64-cs vs nxos64-msll, SMUs, EPLD), upgrade pre-validation, ISSU eligibility and limitations, vPC GIR maintenance sequencing, rollback vs downgrade vs recovery, RMA planning, congestion troubleshooting, and blameless incident RCA.'
  };

  const PLATFORM_SIM = 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence';

  const REFS = {
    nxos104SysMgmt: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/system_management/configuration/guide/b-cisco-nexus-9000-series-nx-os-system-management-configuration-guide-104x.html',
    nxos103SysMgmt: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/103x/system_management/configuration/guide/b-cisco-nexus-9000-series-nx-os-system-management-configuration-guide-103x.html',
    n9kGuidesList: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    nxDatasheetList: 'https://www.cisco.com/c/en/us/products/switches/nexus-9000-series-switches/datasheet-listing-base.html',
    nx9300Ds: 'https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/datasheet-c78-736677.html',
    nxVpcGuide104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html',
    rfc5424: 'https://www.rfc-editor.org/rfc/rfc5424'
  };

  // =========================================================================
  // 1. nx5d2a-ops-prod-health-checks
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-prod-health-checks',
    title: 'Production Nexus Health Checks: Multi-Plane Pre-Flight & Daily Posture Audit',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build a repeatable production Nexus 9000 pre-flight and post-change health check workflow covering image/uptime state, hardware modules, vPC domain parity, interface error deltas, and supervisor CPU/memory headroom.',
    tags: ['Nexus 9000', 'NX-OS', 'Health Checks', 'Operations', 'vPC', 'Pre-Flight'],
    overview: 'Daily fleet posture audits and change-window pre-flight checks on **Cisco Nexus 9000** switches require inspecting multiple planes in a fixed order rather than relying on a green ping or interface up/up status. By pairing **`show version`**, **`show module`**, **`show vpc`**, **`show interface counters errors`**, **`show system resources`**, and **`show processes cpu`** with crash and reset history (`show cores`, `show system reset-reason`), engineers establish an objective golden baseline that separates latent hardware or optical degradation from change-induced regressions.',
    keyConcepts: [
      { term: 'Software Identity, Uptime & Reset Forensics (`show version`, `show module`)', detail: '`show version` confirms the booted 64-bit NX-OS image, chassis PID/serial, and last reset reason, while `show module` verifies that every supervisor, fixed forwarding ASIC, fabric module, and line card is `ok` / `active` rather than `powered-dn` or `testing`. Checking `show cores` ensures no silent daemon core dumps accumulated prior to maintenance.' },
      { term: 'Dual-Peer vPC & Consistency Posture (`show vpc`)', detail: 'Even when links look `connected`, a degraded Peer-Keepalive, a single suspended VLAN, or a Type-1 consistency mismatch turns the next routine change into an outage. `show vpc` and `show vpc consistency-parameters global` confirm peer adjacency, role state, and zero suspended vPC ports before touching either switch.' },
      { term: 'Physical Error Deltas & Control-Plane Headroom', detail: '`show interface counters errors` exposes incrementing `CRC`, `Stomped-CRC`, `InDiscards`, and `OutDiscards` across optics and queues, whereas `show system resources` and `show processes cpu` verify supervisor memory headroom and confirm user-space daemons (`bgp`, `netstack`, `snmpd`) are not trending toward exhaustion.' }
    ],
    architectureDetails: [
      { term: 'Multi-Plane Dependency Ordering', title: 'Multi-Plane Dependency Ordering', detail: 'Evaluate hardware and environment health (PSUs, fans, modules, `bootflash:` space) before control-plane and overlay state. A switch running on one failed PSU or experiencing silent `netstack` CPU saturation can appear healthy to L3 neighbor checks while remaining one minor perturbation away from a service outage.' },
      { term: 'Pre-Change vs Post-Change Diff Discipline', title: 'Pre-Change vs Post-Change Diff Discipline', detail: 'Save structured outputs of the six core health commands plus `show ip route summary`, `show bgp all summary`, and `show mac address-table count` immediately before and after every change window. Comparing exact route counts, MAC counts, and error counters eliminates subjective "looks fine" sign-offs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: Never begin an upgrade, optical swap, or routing maintenance if `show cores` shows recent unhandled daemon crashes, `show vpc` reports an unreachable Peer-Keepalive, or `show environment` flags a failed PSU/fan tray. Also avoid running `clear counters` before archiving pre-change error snapshots—wiping cumulative `CRC` or `OutDiscards` hides pre-existing cabling faults.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and containment: Capture a named `checkpoint pre-health-change` on both switches and archive `show tech-support` to `bootflash:` prior to edits. If post-change checks show new `CRC` bursts, rising `processes cpu`, or missing vPC/routing state beyond the planned blast radius, revert immediately with `rollback running-config checkpoint pre-health-change atomic` or back out physical optic/patch changes.' }
    ],
    cliConfigs: [
      {
        title: 'Production Multi-Plane Health Sweep — Platform, Modules & vPC (Simulated evidence)',
        label: 'Production Multi-Plane Health Sweep — Platform, Modules & vPC (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show version | include "NXOS: version|NXOS image file|Kernel uptime|Reason"
show module
show cores
show system reset-reason
show vpc brief
show vpc peer-keepalive`
      },
      {
        title: 'Interface Error & Supervisor Resource Audit (Simulated evidence)',
        label: 'Interface Error & Supervisor Resource Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface counters errors | exclude " 0 *0 *0 *0 *0 *0"
show interface status | include err-disabled|sfpAbsent
show system resources
show processes cpu sort | head lines 15
show logging last 30`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show version` confirms the intended NX-OS release and clean uptime, `show module` reports `ok` across all slots with zero files in `show cores`, `show vpc brief` confirms `Peer adjacency formed ok` and `peer is alive`, `show interface counters errors` shows zero incrementing `CRC`/`Stomped-CRC`, and `show system resources` confirms ample free RAM and low CPU load.',
    comparisonTable: {
      title: 'Production Health Check Matrix: Command, Plane & Escalation Threshold',
      headers: ['Command', 'Plane Audited', 'Healthy Baseline', 'Hold / Escalation Trigger'],
      rows: [
        ['`show version` / `show cores`', 'OS & Crash State', 'Target release; empty core table', 'Unexpected reset reason or recent core file'],
        ['`show module`', 'Chassis & Line Cards', 'All modules `ok` / `active`', 'Any module `powered-dn`, `fail`, or mismatch'],
        ['`show vpc`', 'Dual-Chassis L2 HA', 'Adjacency `ok`, Keepalive `alive`, 0 suspended', 'Keepalive down, suspended VLANs, or role split'],
        ['`show interface counters errors`', 'L1 Optics & ASIC Queues', 'Zero active `CRC`/`Stomped-CRC` deltas', 'Incrementing `CRC` or rising `OutDiscards`'],
        ['`show system resources` / `show processes cpu`', 'Supervisor Control Plane', 'Low load avg, >30% free RAM', 'Sustained CPU >75% or memory leak trend']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Pre-flight audit on a production leaf finds a 2-day-old daemon core dump in `show cores` even though all interfaces are forwarding',
        causes: [
          'A non-forwarding user-space process (`snmpd`, `lldp`, or `tacacs`) crashed and was silently restarted by `sysmgr` with stateful recovery.',
          'Known NX-OS software defect triggered by malformed telemetry or polling bursts.'
        ],
        resolution: [
          'Inspect `show system internal sysmgr service name <daemon>` and `show logging logfile` around the core timestamp without rebooting.',
          'Hold non-emergency feature changes, offload the core file from `bootflash:` for TAC/bug-scrub analysis, and verify whether a targeted SMU is required.'
        ]
      },
      {
        symptom: 'Daily fleet health script flags rising `RxNoBuf` / `InDiscards` on one leaf while `show processes cpu` remains below 15%',
        causes: [
          'Ingress ASIC buffer exhaustion or VLAN/MAC table drop occurring in hardware without punting traffic to the supervisor CPU.',
          'Mismatched MTU or ingress microburst from a bursty storage/compute host.'
        ],
        resolution: [
          'Run `show interface Ethernet1/x counters detailed` and `show queuing interface Ethernet1/x` to separate MTU giants from queue tail-drops.',
          'Correlate interface MTU (`system jumbomtu`) and QoS queuing counters against host NIC settings before clearing error counters.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pre-Flight Golden Snapshot & Health Gate Checklist',
      objectives: ['Assemble a single repeatable CLI bundle covering all 6 health dimensions', 'Define objective Go/No-Go gates before touching production vPC peers'],
      steps: [
        'Record baseline outputs for `show version`, `show module`, `show vpc`, `show interface counters errors`, `show system resources`, and `show processes cpu` on both vPC peers.',
        'Add `show cores`, `show environment`, and `dir bootflash:` checks to verify crash history, thermal/PSU redundancy, and free storage.',
        'Document three explicit No-Go conditions that automatically abort a planned maintenance window prior to configuration changes.'
      ]
    },
    interviewQA: [
      { q: 'Why must a production Nexus health check inspect both `show cores` and `show module` even when `show ip route` looks normal?', a: 'B1-B2: Because NX-OS restarts crashed daemons automatically and hides past instability until you check crash logs and module status. Senior Detail: SysMgr can restart a failed user-space daemon (`bgp`, `snmpd`, `vpc`) in seconds, leaving routing up while a memory leak or hardware fault festers. Checking `show cores` and `show module` reveals hidden control-plane crashes or degraded fabric/line-card slots before a change window compounds the fault.', difficulty: 'Senior' },
      { q: 'What is the operational danger of running `clear counters all` at the start of a health check?', a: 'B1-B2: It erases historical error trends that tell you whether a link problem existed before your change. Senior Detail: Without an archived pre-clear snapshot, you lose cumulative `CRC`, `Stomped-CRC`, and `OutDiscards` baselines used to isolate bad optics or pre-existing microburst congestion. Always capture `show interface counters errors` first, then track fresh deltas separately.', difficulty: 'Senior' },
      { q: 'Which findings in `show vpc` should immediately freeze a scheduled firmware or routing change?', a: 'B1-B2: Any unreachable Peer-Keepalive, suspended VLANs, or consistency mismatch on either switch. Senior Detail: If Peer-Keepalive is down (`peer is not reachable`), rebooting or isolating one switch can trigger dual-active split-brain if the Peer-Link also drops. Similarly, Type-1 mismatches or suspended vPC ports indicate existing configuration drift that must be resolved before introducing software version asymmetry.', difficulty: 'Principal' },
      { q: 'How do `show system resources` and `show processes cpu` complement each other during supervisor triage?', a: 'B1-B2: `show system resources` shows overall CPU, load averages, and RAM usage, while `show processes cpu` identifies which specific process is busy. Senior Detail: High `load avg` with normal user-space `%us` can reflect I/O wait or kernel/interrupt overhead (`%sy`/`%hi`), whereas `show processes cpu sort` pinpoints whether `netstack` (punted packets), `bgp` (route churn), or `snmpd` (polling storms) is driving utilization.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.n9kGuidesList }
    ]
  });

  // =========================================================================
  // 2. nx5d2a-ops-monitoring-baselines
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-monitoring-baselines',
    title: 'Monitoring, Operational Baselines & Microburst Telemetry (Syslog, SNMPv3 & gNMI)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Establish quantitative Nexus 9000 operational baselines combining RFC 5424 syslog severity governance, rate-safe SNMPv3 polling, and gRPC/gNMI model-driven streaming telemetry for sub-second queue and microburst visibility.',
    tags: ['Monitoring', 'Baselines', 'Syslog', 'SNMPv3', 'Streaming Telemetry', 'gNMI', 'Microbursts'],
    overview: 'Alerting only when a link drops or a BGP neighbor resets misses the early warning signs of data center degradation. Effective Nexus 9000 observability pairs **RFC 5424 syslog** event correlation and bounded **SNMPv3** inventory/state polling with **model-driven streaming telemetry (gRPC / gNMI)** capable of exporting hardware buffer occupancy, queue depth watermarks, and optical DOM trends at sub-second to 5-second cadence—exposing microbursts and slow optical decay long before applications experience hard outages.',
    keyConcepts: [
      { term: 'Quantitative Baselines Beyond Up/Down Status', detail: 'A useful baseline records normal operating envelopes across time-of-day and batch windows: supervisor CPU/RAM percentiles, BGP/EVPN prefix counts, MAC/ARP table fill ratios vs TCAM limits, optical Rx/Tx dBm margins, and baseline egress queue drops per interface.' },
      { term: 'Syslog Governance & SNMPv3 Polling Guardrails', detail: 'Syslog (`logging level`, `logging source-interface`, `use-vrf management`) captures instantaneous state transitions (`%BGP-5-ADJCHANGE`, `%ETHPORT-5-IF_DOWN`, `%PFC-4-WATCHDOG`). Meanwhile, SNMPv3 (`authPriv`) remains useful for inventory and slow counters, but aggressive bulk walks of huge RIB/MAC MIBs can spike `snmpd` CPU unless view-restricted and polled at 60–300s intervals.' },
      { term: 'Model-Driven Streaming Telemetry & Microburst Visibility', detail: 'Traditional 5-minute SNMP counter averages smooth out 10-millisecond storage or AI/compute incast spikes. Nexus 9000 NX-OS supports `feature telemetry` pushing OpenConfig/NX-OS YANG paths over gRPC (`dial-out` or `gNMI dial-in`) plus hardware buffer watermark telemetry to detect sub-second queue saturation.' }
    ],
    architectureDetails: [
      { term: 'Separating Control-Plane Telemetry from Data-Plane Saturation', title: 'Separating Control-Plane Telemetry from Data-Plane Saturation', detail: 'Exporting telemetry and syslog via `mgmt0` (`vrf management`) keeps monitoring traffic isolated from production tenant congestion. However, if `mgmt0` is single-homed or congested, high-frequency gNMI subscriptions can drop export batches without impacting production forwarding.' },
      { term: 'Optical DOM & Thermal Trend Alerting', title: 'Optical DOM & Thermal Trend Alerting', detail: 'Tracking transceiver Rx optical power (`show interface transceiver details`) and ASIC temperatures over weeks catches failing lasers, dust-contaminated LC connectors, and blocked rack airflow weeks before `CRC` bursts or thermal alarms erupt.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: Subscribing to unrestricted high-frequency YANG paths (for example, full BGP RIB or MAC tables every 1 second) or running unthrottled SNMP MIB walks across large Nexus 9000 tables can exhaust supervisor CPU and `telemetry` daemon memory. Always benchmark `show processes cpu` and CoPP drops in a lab or single pilot leaf before rolling new telemetry profiles across a fabric.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and containment: Capture `checkpoint pre-telemetry` before modifying `telemetry` destination groups or SNMP views. If `snmpd` or `telemetry` CPU rises abnormally after enabling new subscriptions, immediately execute `no sensor-group` / `no destination-group` (or `no feature telemetry` / `rollback running-config checkpoint pre-telemetry`) to restore supervisor stability without affecting data-plane forwarding.' }
    ],
    cliConfigs: [
      {
        title: 'Syslog Management VRF & Rate-Safe SNMPv3 Baseline (Simulated evidence)',
        label: 'Syslog Management VRF & Rate-Safe SNMPv3 Baseline (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
logging server 192.0.2.50 5 use-vrf management facility local7
logging source-interface mgmt0
logging timestamp milliseconds
!
snmp-server user netops auth sha256 <AUTH-SECRET-PLACEHOLDER> priv aes-128 <PRIV-SECRET-PLACEHOLDER>
snmp-server host 192.0.2.51 traps version 3 priv netops use-vrf management
show logging info
show snmp user`
      },
      {
        title: 'NX-OS Streaming Telemetry & Hardware Buffer Baseline Check (Simulated evidence)',
        label: 'NX-OS Streaming Telemetry & Hardware Buffer Baseline Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature telemetry
telemetry
  destination-group 10
    ip address 192.0.2.55 port 57000 protocol gRPC encoding GPB
  sensor-group 100
    data-source NX-API
    path "show queuing interface" depth 0
  subscription 100
    dst-grp 10
    snsr-grp 100 sample-interval 5000
    source-interface mgmt0
show telemetry transport
show telemetry control database`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show logging info` confirms millisecond timestamps and OOB `vrf management` export, `show snmp user` shows `authPriv` AES-128 enforcement without v1/v2c communities, and `show telemetry transport` confirms active gRPC GPB export sessions over `mgmt0` without elevating `telemetry` or `snmpd` CPU.',
    comparisonTable: {
      title: 'Nexus 9000 Observability Channels: Latency, Overhead & Best Use',
      headers: ['Mechanism', 'Cadence / Trigger', 'Supervisor Load Profile', 'Primary Engineering Value'],
      rows: [
        ['Syslog (RFC 5424)', 'Event-driven (<1s)', 'Very low (rate-limited)', 'Instantaneous state flips, auth, hardware alarms'],
        ['SNMPv3 (`authPriv`)', '60–300s polling', 'Moderate to high on large tables', 'Inventory, slow counters, legacy NMS integration'],
        ['gRPC / gNMI Telemetry', '1–10s / on-change', 'Low–moderate (scoped YANG paths)', 'Queue depth, microburst drops, DOM/TCAM trends'],
        ['Hardware Buffer Watermarks', 'Sub-ms ASIC peak tracking', 'Minimal (ASIC-collected)', 'Exposing microbursts hidden by 5-min averages']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NMS reports missing telemetry samples and periodic `telemetry` timeouts even though `mgmt0` ping succeeds',
        causes: [
          'Sensor path depth or sample interval is too aggressive across thousands of virtual interfaces, overflowing the gRPC export queue.',
          'Collector TLS/gRPC endpoint port (`57000`) is blocked or MTU-fragmented along the OOB management path.'
        ],
        resolution: [
          'Inspect `show telemetry transport` for dropped/failed RPC counts and `show telemetry event-stats` for queue backpressure.',
          'Scope sensor paths explicitly, increase sample intervals from 1s to 5–10s for non-burst counters, and verify TCP reachability via `vrf management`.'
        ]
      },
      {
        symptom: 'High `snmpd` CPU spikes every 5 minutes correlate with brief CLI sluggishness on core Nexus 9500 switches',
        causes: [
          'Multiple monitoring tools running overlapping SNMP `GetBulk` walks over full ARP, MAC, or IP routing MIBs.',
          'Legacy SNMPv2c polling without MIB view filtering.'
        ],
        resolution: [
          'Verify top CPU consumers via `show processes cpu sort` and inspect active NMS pollers (`show snmp sessions`).',
          'Restrict SNMP MIB views to exclude high-cardinality routing/ARP tables and migrate high-frequency counter collection to gNMI streaming telemetry.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing a Multi-Tier Nexus Telemetry & Baseline Profile',
      objectives: ['Separate event-driven syslog, slow-poll SNMPv3, and gRPC telemetry scopes', 'Define baseline thresholds that detect microbursts and optical decay early'],
      steps: [
        'Configure RFC 5424 syslog with millisecond timestamps over `vrf management` and list 5 critical severity-3/4/5 mnemonics to alert on immediately.',
        'Specify a scoped gRPC/gNMI sensor profile capturing interface queuing drops, transceiver DOM power, and TCAM utilization without polling full BGP RIBs.',
        'Define baseline warning vs critical thresholds for DOM Rx margin, buffer tail-drops, and supervisor memory utilization.'
      ]
    },
    interviewQA: [
      { q: 'Why does a 5-minute SNMP interface utilization graph routinely miss data center microburst packet loss?', a: 'B1-B2: Because 5-minute averages smooth out short spikes that fill switch buffers in milliseconds. Senior Detail: A 25G/100G port can experience 10–50 ms of 100% fan-in saturation, overflowing shared Cloud Scale egress thresholds and triggering TCP RTOs, while averaging under 20% across a 300-second SNMP interval. Hardware peak buffer watermarks and high-cadence queuing telemetry expose those sub-second bursts.', difficulty: 'Senior' },
      { q: 'What happens to Nexus 9000 supervisor performance if you enable unrestricted SNMP bulk walks alongside aggressive streaming telemetry?', a: 'B1-B2: Both `snmpd` and `telemetry` compete for supervisor CPU and can slow down CLI or control-plane responsiveness. Senior Detail: Polling massive MIBs like `ipNetToMediaTable` or `dot1dTpFdbTable` drives `snmpd` CPU high, while overly broad 1-second YANG subscriptions inflate `telemetry` serialization overhead. Always scope YANG/MIB paths, separate polling tiers, and monitor `show processes cpu`.', difficulty: 'Principal' },
      { q: 'Why should `logging source-interface mgmt0` and `use-vrf management` be mandatory in production Nexus monitoring designs?', a: 'B1-B2: They force logs and telemetry over the out-of-band management network so production traffic issues cannot block monitoring. Senior Detail: Binding syslog, SNMP, and telemetry to `vrf management` prevents tenant VRF routing flaps or East-West link saturation from silencing alerts right when operators need forensic visibility most, while providing consistent collector firewall source IPs.', difficulty: 'Senior' },
      { q: 'Which operational baselines besides CPU and link utilization provide the earliest warning of silent hardware degradation?', a: 'B1-B2: Transceiver optical power margins, non-zero CRC counters, TCAM occupancy, and PSU/fan sensor trends. Senior Detail: A creeping 3–4 dB drop in optical Rx power (`show interface transceiver details`) or steady TCAM growth (`show hardware access-list resource utilization`) predicts impending link flaps or route-install failures days or weeks before an interface goes down.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'RFC 5424 — The Syslog Protocol', url: REFS.rfc5424 }
    ]
  });

  // =========================================================================
  // 3. nx5d2a-ops-software-lifecycle
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-software-lifecycle',
    title: 'NX-OS Software Lifecycle, 64-Bit Images (nxos64-cs vs nxos64-msll), SMUs & EPLD',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Navigate Cisco NX-OS 10.x release trains, select the correct 64-bit platform image (`nxos64-cs` vs `nxos64-msll`), apply targeted SMUs safely, and manage EPLD/BIOS hardware firmware compatibility.',
    tags: ['NX-OS', 'Software Lifecycle', 'nxos64-cs', 'nxos64-msll', 'SMU', 'EPLD'],
    overview: 'Modern **Cisco NX-OS 10.x** releases transitioned Nexus 9000 switches to unified **64-bit** system images, eliminating legacy 32-bit memory ceiling constraints while splitting hardware families across **`nxos64-cs`** (Cloud Scale ASIC switches) and **`nxos64-msll`** (Merchant+ / legacy `-R` / 9200/9300-PX/TX platforms). Long-term lifecycle governance requires balancing Long-Term Maintenance releases against feature trains, applying targeted **Software Maintenance Upgrades (SMUs)** for PSIRTs or specific bugs without full OS jumps, and aligning **EPLD** FPGA/CPLD firmware with the target NX-OS release.',
    keyConcepts: [
      { term: '64-Bit Image Families (`nxos64-cs` vs `nxos64-msll`)', detail: 'In NX-OS 10.2(x)–10.4(x)+, **`nxos64-cs.<ver>.bin`** supports Cloud Scale Nexus 9300-EX/FX/FX2/FX3/GX/GX2/H and 9500-EX/FX/GX line cards, whereas **`nxos64-msll.<ver>.bin`** targets Nexus 9500 `-R`/`-R2` deep-buffer line cards and older merchant-silicon models. Always verify the exact Release Notes hardware matrix before staging an image.' },
      { term: 'Software Maintenance Upgrades (SMUs)', detail: 'An **SMU** is a lightweight `.rpm` patch targeting a specific defect or PSIRT vulnerability without upgrading the entire NX-OS train. Depending on the affected subsystem, an SMU may activate non-disruptively (`install activate` hot-patch) or require a process/switch reload (`cold` SMU)—verified explicitly via `show install all impact` or SMU metadata before scheduling.' },
      { term: 'EPLD & BIOS Firmware Alignment', detail: '**EPLDs** (FPGAs/CPLDs) control chassis power sequencing, hardware telemetry, optical transceivers, and reset logic. EPLD images (`n9000-epld.<ver>.img`) are **not** bundled inside the main NX-OS `.bin` file; upgrading NX-OS without checking EPLD compatibility leaves hardware bugs unpatched, while upgrading EPLDs is always disruptive (chassis/module power-cycle).' }
    ],
    architectureDetails: [
      { term: 'Recommended Release Strategy & End-of-SW-Maintenance', title: 'Recommended Release Strategy & End-of-SW-Maintenance', detail: 'Enterprise data centers standardize on Cisco-recommended Long-Term Maintenance / MD releases rather than chasing bleeding-edge feature trains unless a specific hardware SKU or EVPN/telemetry capability mandates it. Track End-of-Software-Maintenance (EoSM) and End-of-Vulnerability-Support dates per hardware SKU.' },
      { term: 'RPM Package Management & Clean Bootflash Lifecycle', title: 'RPM Package Management & Clean Bootflash Lifecycle', detail: 'Active SMUs and feature RPMs appear in `show install active` and `show install committed`. Forgetting to run `install commit` after activating an SMU causes the patch to disappear on the next unplanned power cycle, while leaving stale `.bin`, `.rpm`, and EPLD files in `bootflash:` starves upgrade staging space.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: Never assume an SMU is non-disruptive without reading its Cisco SMU README and `install add`/`activate` metadata, and never attempt an EPLD upgrade (`install epld`) during a live single-path window—EPLD updates disrupt forwarding while FPGAs reprogram and reload. Attempting to load an `nxos64-cs` image on an `-R` chassis (or vice versa) fails validation or prevents boot.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and recovery: Before committing a newly activated SMU, keep the previous base image and RPM metadata intact so `install deactivate <package>` cleanly backs out a problematic patch. For full NX-OS + EPLD windows, note that while NX-OS can be rolled back via `install all` or boot variables, EPLDs are typically backward-compatible within supported ranges and should not be casually downgraded unless TAC explicitly directs it.' }
    ],
    cliConfigs: [
      {
        title: '64-Bit Image, Active SMU & EPLD Version Inspection (Simulated evidence)',
        label: '64-Bit Image, Active SMU & EPLD Version Inspection (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show version | include "NXOS image file|BIOS|NXOS:"
show install active
show install committed
show version module 1 epld
dir bootflash: | include nxos64|epld|CSC`
      },
      {
        title: 'SMU Staging, Impact Check & Commit Sequence (Simulated evidence)',
        label: 'SMU Staging, Impact Check & Commit Sequence (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
install add bootflash:nxos64-cs.10.4.3.F.CSCxx12345.rpm
show install inactive
show install packages | include CSCxx12345
! Activate only after verifying hot vs reload impact in SMU release notes
! install activate nxos64-cs.10.4.3.F.CSCxx12345.rpm
! install commit`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show version` verifies a 64-bit `nxos64-cs` (or `nxos64-msll` for `-R`/legacy) image, `show install active` and `show install committed` confirm SMU persistence across reloads, and `show version module 1 epld` displays current FPGA/CPLD revisions compared against the target release bundle.',
    comparisonTable: {
      title: 'NX-OS Software Artifact Types: Scope, Persistence & Disruption Profile',
      headers: ['Artifact', 'Naming Example', 'Typical Disruption Profile', 'Commit / Persistence Rule'],
      rows: [
        ['Base 64-bit OS (Cloud Scale)', '`nxos64-cs.10.4.x.bin`', 'Disruptive reload (unless strict ISSU)', 'Persists via `boot nxos` / `install all`'],
        ['Base 64-bit OS (Merchant/R)', '`nxos64-msll.10.4.x.bin`', 'Disruptive reload (chassis/LC dependent)', 'Persists via `boot nxos` / `install all`'],
        ['SMU Patch (`.rpm`)', '`nxos64-cs.<ver>.CSC*.rpm`', 'Hot-patch or reload (SMU-specific)', 'Must run `install commit` to survive reload'],
        ['EPLD Firmware (`.img`)', '`n9000-epld.<ver>.img`', 'Always disruptive (FPGA reprogram + reload)', 'Hardware flash persists across OS changes']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Critical PSIRT SMU disappears after a facility power bounce on a Nexus 93180YC-FX3 leaf',
        causes: [
          'Engineer ran `install add` and `install activate` during the patch window but omitted `install commit`.',
          'Uncommitted packages revert automatically upon the next cold boot.'
        ],
        resolution: [
          'Compare `show install active` against `show install committed` immediately after every SMU activation.',
          'Re-add/activate if needed and run `install commit` after post-patch validation passes.'
        ]
      },
      {
        symptom: 'Newly replaced line card or switch experiences phantom SFP DOM/fan telemetry glitches after upgrading to NX-OS 10.4(x)',
        causes: [
          'Base NX-OS `.bin` was upgraded, but matching `n9000-epld` FPGA/CPLD firmware stayed on an outdated release.',
          'Hardware logic bug fixed only in newer EPLD release notes.'
        ],
        resolution: [
          'Compare `show version module <N> epld` against the Cisco NX-OS 10.4(x) EPLD Release Notes table.',
          'Schedule a maintenance window to drain the vPC peer and run `install epld bootflash:n9000-epld.<ver>.img module all`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: NX-OS Image, SMU & EPLD Lifecycle Matrix',
      objectives: ['Map hardware PIDs to `nxos64-cs` vs `nxos64-msll` images', 'Build a safe SMU commit and EPLD alignment procedure'],
      steps: [
        'Classify Nexus 93180YC-FX3, 9364C-GX, and 9504 `-R2` line cards into `nxos64-cs` vs `nxos64-msll` image tracks.',
        'Document the exact CLI sequence (`install add`, `install activate`, verification gate, `install commit`) and explain what happens if a reload occurs before `install commit`.',
        'Explain why EPLD upgrades are scheduled separately or inside a drained maintenance window rather than assumed to ride inside `.bin`.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between `nxos64-cs` and `nxos64-msll` images in Cisco NX-OS 10.x?', a: 'B1-B2: They are 64-bit NX-OS images built for different Nexus 9000 hardware families. Senior Detail: `nxos64-cs` targets Cloud Scale ASIC platforms (Nexus 9300-EX/FX/FX2/FX3/GX/GX2/H and 9500 Cloud Scale line cards), while `nxos64-msll` targets Merchant Silicon / `-R`/`-R2` deep-buffer and older 9200/9300-PX/TX models. Using the wrong family fails installation compatibility checks.', difficulty: 'Senior' },
      { q: 'Why can an SMU patch vanish weeks later after an unexpected power outage even though it was active in production?', a: 'B1-B2: Because `install activate` applies the patch in runtime without making it permanent across reboots unless you commit it. Senior Detail: NX-OS uses a two-phase RPM workflow where `install activate` tests the SMU while `install commit` persists the package activation into boot state. Skipping `install commit` causes the switch to roll back to the pre-SMU package set on reload.', difficulty: 'Senior' },
      { q: 'Are EPLD upgrades included inside the main NX-OS `.bin` software upgrade, and are they non-disruptive?', a: 'B1-B2: No—EPLD firmware is packaged in a separate `.img` file and upgrading it is always disruptive. Senior Detail: EPLDs update hardware FPGAs/CPLDs governing power, reset, and peripheral timing. They must be checked against the target NX-OS EPLD Release Notes and installed via `install epld` inside a drained maintenance window because affected modules/chassis power-cycle.', difficulty: 'Principal' },
      { q: 'When should an engineering team deploy an SMU instead of performing a full NX-OS maintenance-release upgrade?', a: 'B1-B2: When fixing a single urgent security vulnerability or known bug without absorbing the risk of a full OS upgrade. Senior Detail: Full OS upgrades require full regression validation, upgrade-path checks, and broader behavioral changes. An SMU isolates a targeted defect/PSIRT—often hot-patched without reload—allowing rapid fleet risk reduction while keeping the validated base release stable.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Switches Datasheets', url: REFS.nxDatasheetList }
    ]
  });

  // =========================================================================
  // 4. nx5d2a-ops-upgrade-planning
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-upgrade-planning',
    title: 'NX-OS Upgrade Planning & Pre-Change Validation',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer a zero-surprise NX-OS upgrade runbook covering bootflash capacity checks, SHA-512/MD5 integrity verification, `show incompatibility nxos`, `show install all impact`, and pre-window rollback preparation.',
    tags: ['NX-OS Upgrade', 'install all', 'Pre-Validation', 'Checksum', 'bootflash', 'Change Control'],
    overview: 'Production Nexus 9000 upgrades fail far more often from skipped pre-validation than from the reload itself. A disciplined **NX-OS upgrade plan** validates release-note upgrade paths (including mandatory intermediate hops), stages the `.bin` image with generous `bootflash:` headroom, proves cryptographic file integrity via **SHA-512/MD5**, and runs **`show incompatibility nxos`** plus **`show install all impact`** ahead of the maintenance window to expose feature incompatibilities, disruptive reboot requirements, and module firmware constraints before any production traffic is drained.',
    keyConcepts: [
      { term: 'Bootflash Storage & Integrity Verification (`dir bootflash:`, SHA-512 / MD5)', detail: 'Staging a 2+ GB 64-bit NX-OS image plus unpacking space, active logs, checkpoints, and `show tech-support` archives fails if `bootflash:` is cluttered with old images or core dumps. Always keep sufficient free space (typically >=2x image size plus tech-support overhead) and verify `show file bootflash:<image> sha512sum` / `md5sum` against Cisco’s published hash before scheduling the window.' },
      { term: 'Feature & Configuration Compatibility (`show incompatibility nxos`)', detail: '`show incompatibility nxos bootflash:<image>` scans the running configuration against the target image’s compatibility database to flag deprecated commands, unsupported transceiver/feature combinations, or mandatory syntax conversions before upgrade.' },
      { term: 'Impact Simulation & Upgrade Path (`show install all impact`)', detail: '`show install all impact nxos bootflash:<image>` dry-runs the full installer without touching runtime state. It reports whether the upgrade is `disruptive` or `non-disruptive`, lists every module’s current vs target version, flags BIOS/bootflash checks, and identifies missing intermediate upgrade hops.' }
    ],
    architectureDetails: [
      { term: 'Release-Note Upgrade Matrix & Intermediate Hop Validation', title: 'Release-Note Upgrade Matrix & Intermediate Hop Validation', detail: 'Large version jumps (for example, 9.3(x) 32-bit to 10.4(x) 64-bit) often require an intermediate release step (such as 10.2(x) or 10.3(x)) to convert binary databases, boot variables, and filesystem layouts cleanly. Never extrapolate an upgrade path—verify the exact source-to-target row in the Cisco Nexus 9000 Upgrade Guide.' },
      { term: 'Pre-Change Artifact & Config Preservation', title: 'Pre-Change Artifact & Config Preservation', detail: 'Prior to executing `install all`, save `copy running-config startup-config`, create an on-box checkpoint (`checkpoint pre-upgrade`), copy `startup-config` and `show tech-support` off-box via SCP/SFTP, and verify OOB console server access (`terminal server`) in case `mgmt0` fails to recover post-reload.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: Never run `install all` if `show file sha512sum` / `md5sum` fails to match Cisco’s published hash, if `show incompatibility nxos` returns active configuration conflicts, or if `bootflash:` free space is marginal—running out of `bootflash:` mid-extraction or booting a corrupted binary can drop the switch into the `loader>` prompt. Also verify OOB serial console reachability before reloading.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and backout: Keep the prior validated NX-OS `.bin` image staged on `bootflash:` throughout the maintenance window alongside the off-box configuration backup and `checkpoint pre-upgrade`. If post-upgrade verification fails on the first peer, keep traffic on the untouched peer, inspect `show install all status`, and either roll back via `install all nxos bootflash:<old-image>` (after checking `show incompatibility-all`) or restore boot variables cleanly inside the reserved backout window.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Window Storage, Checksum & Compatibility Validation (Simulated evidence)',
        label: 'Pre-Window Storage, Checksum & Compatibility Validation (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
dir bootflash: | include "bytes free|nxos64"
show file bootflash:nxos64-cs.10.4.3.F.bin sha512sum
show file bootflash:nxos64-cs.10.4.3.F.bin md5sum
show incompatibility nxos bootflash:nxos64-cs.10.4.3.F.bin
show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin`
      },
      {
        title: 'Pre-Upgrade Config Save, Checkpoint & Boot Execution Gate (Simulated evidence)',
        label: 'Pre-Upgrade Config Save, Checkpoint & Boot Execution Gate (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
copy running-config startup-config
checkpoint pre-upgrade-1043
show boot
! Execute only after traffic drain, OOB console check, and Go/No-Go sign-off:
! install all nxos bootflash:nxos64-cs.10.4.3.F.bin
! show install all status`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `dir bootflash:` confirms ample free space with the prior `.bin` retained, `sha512sum`/`md5sum` matches Cisco’s published digest, `show incompatibility nxos` reports zero incompatible configurations, and `show install all impact` prints the exact module upgrade matrix (`disruptive` vs `non-disruptive`) prior to execution.',
    comparisonTable: {
      title: 'NX-OS Pre-Upgrade Validation Commands & Failure Prevention',
      headers: ['Validation Step', 'Command', 'What It Catches', 'Action on Failure'],
      rows: [
        ['Free Space Audit', '`dir bootflash:`', 'Insufficient space for extraction/logs', 'Purge obsolete cores/PCAPs/old images (keep N-1)'],
        ['Hash Integrity', '`show file ... sha512sum` / `md5sum`', 'Truncated SCP transfer or corrupt binary', 'Delete image and re-transfer from verified repo'],
        ['Config Compatibility', '`show incompatibility nxos ...`', 'Deprecated CLI or unsupported feature syntax', 'Remediate config syntax before window opens'],
        ['Installer Dry-Run', '`show install all impact ...`', 'Unexpected disruptive reload or missing hop', 'Adjust window/drain plan or stage intermediate release']
      ]
    },
    troubleshooting: [
      {
        symptom: '`show install all impact` aborts with an incompatibility or insufficient space warning 48 hours before the change window',
        causes: [
          'Legacy `32-bit` or deprecated CLI syntax in `running-config` conflicts with the target 64-bit NX-OS image.',
          'Old `show tech-support` archives, packet captures, or multiple obsolete `.bin` files consume `bootflash:` space.'
        ],
        resolution: [
          'Run `show incompatibility nxos bootflash:<target.bin>` to list exact offending config lines and remediate them in pre-change prep.',
          'Remove obsolete `.tar.gz`/`.pcap`/ancient `.bin` files while retaining the currently booted N-1 image for rollback.'
        ]
      },
      {
        symptom: 'Switch drops to `loader>` prompt during scheduled `install all` reload instead of booting the new NX-OS image',
        causes: [
          'Corrupted binary transfer because SHA-512/MD5 verification was skipped prior to installation.',
          '`boot nxos` variable points to a misspelled filename or removed file.'
        ],
        resolution: [
          'Connect via OOB serial console, run `dir bootflash:` from `loader>`, and boot the retained N-1 image (`boot nxos64-cs.<old>.bin`).',
          'Once back in NX-OS, validate `boot nxos` variables, delete the corrupted target file, re-transfer, and verify `sha512sum`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pre-Change NX-OS Upgrade Readiness Gate',
      objectives: ['Validate a target 64-bit NX-OS image end-to-end without reloading', 'Build a Go/No-Go artifact checklist'],
      steps: [
        'Calculate required `bootflash:` free space for retaining N-1 image + staging N image + `show tech-support` archive.',
        'Draft the exact pre-change command block (`sha512sum`, `show incompatibility nxos`, `show install all impact`, `checkpoint`, `copy run start`).',
        'Define the exact OOB console recovery plan if the switch fails to reach SSH after reboot.'
      ]
    },
    interviewQA: [
      { q: 'Why is running `show install all impact` days before the maintenance window essential even when you already read the release notes?', a: 'B1-B2: It tests the exact target image against your live switch’s running configuration, modules, and bootflash state without changing anything. Senior Detail: Release notes list generic matrices, whereas `show install all impact` inspects the actual chassis hardware, active features, BIOS/EPLD dependencies, and free storage—revealing unexpected `Upgrade will be disruptive` flags or configuration incompatibilities while there is still time to adjust.', difficulty: 'Senior' },
      { q: 'Why must you verify `sha512sum` or `md5sum` on `bootflash:` rather than trusting that SCP completed cleanly?', a: 'B1-B2: A network glitch or truncated copy can leave a broken image file on flash that fails to boot during reload. Senior Detail: Comparing `show file bootflash:<img.bin> sha512sum` against Cisco’s official checksum proves bit-for-bit integrity after transfer and before the change window—preventing an avoidable `loader>` prompt recovery.', difficulty: 'Senior' },
      { q: 'What is the purpose of keeping the N-1 NX-OS `.bin` image on `bootflash:` during an upgrade?', a: 'B1-B2: It gives you an immediate local recovery image if the new release fails validation or refuses to boot. Senior Detail: If the upgraded switch drops to `loader>` or exhibits critical post-upgrade forwarding/protocol defects, having the validated N-1 `.bin` already on `bootflash:` lets you boot or reinstall it immediately without waiting for slow serial/TFTP/SCP transfers during an outage.', difficulty: 'Senior' },
      { q: 'What happens if you try to jump directly across an unsupported multi-major NX-OS release span?', a: 'B1-B2: The installer can reject the upgrade or risk config/database conversion errors after reload. Senior Detail: Transitions such as 32-bit 9.3(x) to 64-bit 10.4(x) often mandate an intermediate NX-OS release to migrate persistent databases (PSS), boot variables, and deprecated CLI stanzas cleanly. Skipping required intermediate hops breaks upgrade guarantees.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 NX-OS 10.3(x) System Management Configuration Guide', url: REFS.nxos103SysMgmt }
    ]
  });

  // =========================================================================
  // 5. nx5d2a-ops-issu-eligibility
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-issu-eligibility',
    title: 'ISSU Eligibility, Prerequisites & Limitations on Nexus 9000',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Assess Cisco Nexus 9000 In-Service Software Upgrade (ISSU) eligibility honestly—distinguishing standard disruptive `install all`, Enhanced ISSU (LXC), and Dual-Supervisor SSO, and enforcing release/feature/hop gates.',
    tags: ['ISSU', 'Enhanced ISSU', 'NX-OS', 'install all', 'Limitations', 'High Availability'],
    overview: 'A dangerous misconception in data center operations is assuming **ISSU (In-Service Software Upgrade)** is universally available or universally non-disruptive across Nexus 9000 switches. In reality, **standard `install all` on single-supervisor Nexus 9300 switches defaults to a disruptive reload**, while non-disruptive **Enhanced ISSU** (containerized LXC fast-reload) and **Dual-Supervisor Nexus 9500 SSO ISSU** apply only to specific hardware models, supported release-pair matrices, and restricted feature sets—with many features, EPLD updates, and major-version transitions forcing a disruptive upgrade regardless.',
    keyConcepts: [
      { term: 'Disruptive `install all` Default vs Enhanced ISSU vs Dual-Sup ISSU', detail: 'On fixed Nexus 9300 platforms, `install all` performs a **disruptive reload** unless the hardware SKU, source/target NX-OS pair, and active feature set explicitly support **Enhanced ISSU** (`install all ... non-disruptive`), which freezes data-plane ASIC forwarding briefly while restarting NX-OS inside Linux containers. Modular Nexus 9500 chassis require **dual supervisors** in stateful switchover (`HA standby`) for ISSU—and even then only across supported release paths.' },
      { term: 'Strict Feature, Topology & Hop-Count Eligibility Gates', detail: 'ISSU eligibility is fragile: certain features (specific multicast, EVPN/VXLAN scale options, SPAN/telemetry modes, or non-ISSU-capable RPMs/SMUs), active **EPLD** mismatches, spanning-tree topology changes, or skipping intermediate NX-OS releases disqualify ISSU. Furthermore, Enhanced ISSU requires a brief control-plane freeze where BGP/LACP/BFD graceful restart timers must survive the sub-minute supervisor transition.' },
      { term: 'Interpreting `show install all impact` Truthfully', detail: 'Never rely on assumptions—always inspect the `Upgrade will be disruptive` vs `Upgrade will be non-disruptive` summary and `Reason` field in `show install all impact nxos bootflash:<img.bin>`. If NX-OS warns that the upgrade will be disruptive (for instance, due to BIOS upgrade, non-ISSU feature, or unsupported hop), treat the window as a full traffic-draining reload.' }
    ],
    architectureDetails: [
      { term: 'vPC Peer-by-Peer Rolling Upgrade vs ISSU Tradeoff', title: 'vPC Peer-by-Peer Rolling Upgrade vs ISSU Tradeoff', detail: 'Because servers and uplinks in a well-designed **vPC** or **Clos** fabric are dual-homed across independent switches, draining and upgrading one switch at a time via clean disruptive `install all` (GIR/BGP drain) is often **safer and more predictable** than relying on Enhanced ISSU on live traffic—especially across major release jumps or when BIOS/EPLD updates are bundled.' },
      { term: 'Control-Plane Hold Timers & LACP/BFD Interaction', title: 'Control-Plane Hold Timers & LACP/BFD Interaction', detail: 'Even when Enhanced ISSU or Dual-Sup ISSU is supported, ISSU is **not** magic immunity from drops: while the control plane restarts/switches over, hardware forwarding continues using stale FIB/MAC tables, and peers must sustain Graceful Restart / LACP slow-timers without tearing down adjacencies.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: ISSU is **not** universally supported across all Nexus 9000 platforms, releases, or feature profiles, and Enhanced ISSU is **not** guaranteed to achieve zero packet loss if control-plane timers expire or topology changes occur mid-freeze. Never schedule a business-hours non-drained upgrade solely on the assumption that ISSU will be non-disruptive without proving `show install all impact` reports `non-disruptive` AND validating the exact Cisco ISSU Support Matrix.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and recovery: Even when attempting an eligible ISSU upgrade, drain or isolate critical single-homed workloads first and execute on **one vPC/Clos peer at a time** so the surviving peer protects production capacity. Keep `checkpoint pre-issu` and the N-1 `.bin` on `bootflash:`; if ISSU aborts or degrades forwarding, leave the switch isolated/drained and reinstall or boot the N-1 image cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'ISSU Impact & Non-Disruptive Eligibility Verification (Simulated evidence)',
        label: 'ISSU Impact & Non-Disruptive Eligibility Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin non-disruptive
show redundancy status
show spanning-tree issu-impact
show vpc brief
! Inspect output: if "Upgrade will be disruptive" appears, do NOT treat as non-disruptive`
      },
      {
        title: 'Disruptive vs Non-Disruptive Decision Gate & Graceful Restart Check (Simulated evidence)',
        label: 'Disruptive vs Non-Disruptive Decision Gate & Graceful Restart Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show bgp all summary | include "Graceful Restart"
show lacp interface | include "Rate|Fast|Slow"
! Note: LACP Fast (1s) timers can flap during control-plane ISSU freeze
! When ISSU is ineligible or BIOS/EPLD updates apply, drain peer and run standard install all:
! install all nxos bootflash:nxos64-cs.10.4.3.F.bin`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show install all impact ... non-disruptive` explicitly reports either `non-disruptive` eligibility (along with `show spanning-tree issu-impact` passing) or states the exact `disruptive` blocker (such as BIOS upgrade, unsupported feature, or major hop), preventing false assumptions before the change window.',
    comparisonTable: {
      title: 'Nexus 9000 Upgrade Modes: Requirements, Behavior & Operational Reality',
      headers: ['Mode', 'Platform Scope', 'Data-Plane Behavior', 'Common Disqualifiers'],
      rows: [
        ['Standard `install all` (Default)', 'All Nexus 9300/9500', 'Full OS reload (disruptive on single-sup)', 'None—requires traffic drain on peer first'],
        ['Enhanced ISSU (LXC)', 'Select Nexus 9300-EX/FX/FX2/FX3/GX', 'Brief CP freeze; ASIC keeps forwarding', 'Major hops, BIOS/EPLD change, unsupported features'],
        ['Dual-Sup SSO ISSU', 'Nexus 9500 w/ Dual Supervisors', 'Active-to-Standby sup switchover', 'Single sup, standby not `ha-standby`, incompatible path'],
        ['Peer-by-Peer Rolling Drain', 'vPC / Clos Redundant Pairs', 'Traffic drained to peer before reload', 'Orphan single-homed hosts not dual-connected']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Scheduled `install all ... non-disruptive` fails pre-check immediately with `Non-disruptive upgrade not supported`',
        causes: [
          'The source-to-target NX-OS version jump crosses a major release boundary or includes a mandatory BIOS update.',
          'An active feature, Spanning Tree edge/topology state (`show spanning-tree issu-impact`), or LACP fast timer violates ISSU prerequisites.'
        ],
        resolution: [
          'Read the exact blocker printed by `show install all impact ... non-disruptive` and `show spanning-tree issu-impact`.',
          'Pivot cleanly to a drained vPC peer-by-peer standard `install all` maintenance window rather than forcing an unsupported ISSU.'
        ]
      },
      {
        symptom: 'Downstream servers flap LACP port-channels briefly during an eligible Enhanced ISSU upgrade',
        causes: [
          'Server NICs use LACP **fast rate (1-second)** timers that expire while the Nexus control plane freezes during LXC container reload.',
          'BGP/OSPF neighbors lack Graceful Restart support, causing brief route withdrawal.'
        ],
        resolution: [
          'Audit `show lacp interface` and server bond settings (`lacp rate normal` / 30s slow PDU) prior to any future ISSU attempts.',
          'Where servers require 1-second LACP fast timers, drain the peer via GIR/vPC shutdown before upgrading rather than relying on ISSU.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: ISSU Eligibility Audit & Go/No-Go Matrix',
      objectives: ['Interpret `show install all impact` disruptive vs non-disruptive flags', 'Compare Enhanced ISSU risk against vPC peer-by-peer draining'],
      steps: [
        'Run/simulate `show install all impact nxos bootflash:<img.bin> non-disruptive` and `show spanning-tree issu-impact` and document 4 reasons NX-OS forces a disruptive upgrade.',
        'Analyze why LACP 1-second fast timers (`lacp rate fast`) conflict with Enhanced ISSU control-plane freeze windows.',
        'Write a policy rule explaining when your team mandates full vPC traffic drain instead of ISSU.'
      ]
    },
    interviewQA: [
      { q: 'Is ISSU universally supported and non-disruptive across all Cisco Nexus 9000 switches and NX-OS upgrades?', a: 'B1-B2: No—ISSU has strict hardware, software-path, and feature prerequisites, and standard `install all` on single-supervisor Nexus 9300 defaults to disruptive. Senior Detail: Enhanced ISSU (LXC) on Nexus 9300 and Dual-Supervisor SSO ISSU on Nexus 9500 apply only to specific supported release-pair matrices, compatible feature sets, and clean STP/BIOS states. Major jumps, EPLD/BIOS changes, or excluded features automatically force a disruptive upgrade.', difficulty: 'Principal' },
      { q: 'Why do many principal engineers still drain a vPC peer before upgrading even when `show install all impact` says Enhanced ISSU is eligible?', a: 'B1-B2: Draining traffic to the redundant peer eliminates dependence on ISSU freeze timers and catches bugs safely on one switch first. Senior Detail: Even during a valid Enhanced ISSU, the control plane freezes briefly while ASIC forwarding relies on frozen tables; LACP fast-rate peers, BFD timers, or STP topology changes can still trigger flaps. Draining via GIR/BGP shifts traffic deterministically to the untouched peer.', difficulty: 'Principal' },
      { q: 'What does `show spanning-tree issu-impact` check, and why can STP block an ISSU?', a: 'B1-B2: It verifies that Spanning Tree port states and topology are stable enough to survive a control-plane pause without causing loops or blocks. Senior Detail: Non-edge designated/root ports undergoing TCNs or missing ISSU-safe port configurations risk losing BPDU continuity during supervisor reload/switchover. If `show spanning-tree issu-impact` fails, NX-OS aborts non-disruptive ISSU.', difficulty: 'Senior' },
      { q: 'How do you prove definitively whether a planned `install all` command will reload disruptively or not?', a: 'B1-B2: Run `show install all impact nxos bootflash:<image> non-disruptive` and inspect the upgrade table summary before the window. Senior Detail: Never assume from model numbers alone; `show install all impact` evaluates the exact current image, target image, BIOS, active features, and redundancy status on that specific switch and prints `Upgrade will be disruptive` with the reason if any prerequisite fails.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.n9kGuidesList }
    ]
  });

  // =========================================================================
  // 6. nx5d2a-ops-vpc-maint-gir
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-vpc-maint-gir',
    title: 'vPC Maintenance Sequencing & Graceful Insertion and Removal (GIR)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Automate deterministic vPC peer draining and restoration using NX-OS Graceful Insertion and Removal (`system mode maintenance`), BGP/OSPF graceful draining, one-peer-at-a-time gating, and abort/rollback criteria.',
    tags: ['GIR', 'Graceful Insertion and Removal', 'vPC', 'Maintenance', 'BGP', 'OSPF', 'NX-OS'],
    overview: 'Manually shutting dozens of BGP neighbors, OSPF interfaces, and vPC ports before maintenance is slow and error-prone. **NX-OS Graceful Insertion and Removal (GIR)** via **`system mode maintenance`** automates traffic isolation into a repeatable state machine: it applies BGP `graceful-maintenance` / AS-path prepending and OSPF `max-metric` / stub-router advertisement, waits for L3 flows to drain onto the surviving peer, and cleanly isolates vPC/L2 ports—always operating on **one vPC peer at a time** (Operational Secondary first) with strict inter-peer verification and abort gates.',
    keyConcepts: [
      { term: 'GIR Architecture (`system mode maintenance` & Profiles)', detail: 'GIR operates through customizable **maintenance-mode** and **normal-mode** profiles (`configure maintenance profile maintenance-mode`) plus snapshot tracking (`show system mode`). Issuing `system mode maintenance` executes the ordered shutdown sequence; `no system mode maintenance` reverses the exact tracked state cleanly.' },
      { term: 'Ordered L3-Before-L2 Drain Mechanics', detail: 'In a vPC leaf/aggregation pair, north-south return traffic arrives over L3 uplinks while servers connect via L2 vPCs. GIR drains **L3 routing protocols first** (BGP `graceful-maintenance`, OSPF `max-metric`) so spines/cores stop routing return packets toward the target switch before vPC member ports are isolated (`vpc` / `shutdown`), minimizing packet loss during transition.' },
      { term: 'One-Peer-at-a-Time Discipline & Abort Gates', detail: 'Verify Operational Secondary via `show vpc role`, check `show vpc orphan-ports` for single-homed risk, and drain Peer-B only. After reload/upgrade, verify Peer-B clears `delay restore`, restores full BGP/OSPF/vPC parity, and carries live traffic cleanly before initiating GIR on Peer-A.' }
    ],
    architectureDetails: [
      { term: 'GIR `isolate` vs `reload` & Custom Profile Hygiene', title: 'GIR `isolate` vs `reload` & Custom Profile Hygiene', detail: 'Default GIR profiles gracefully isolate BGP/OSPF/ISIS/EIGRP and vPC domains (`system mode maintenance [dont-generate-profile]`), while custom profiles allow adding explicit `shut`/`no shut` sequences or timeouts (`system mode maintenance timeout <min>`). Always inspect `show maintenance profile` before relying on auto-generated profiles.' },
      { term: 'Post-Maintenance Re-Insertion & `delay restore` Convergence', title: 'Post-Maintenance Re-Insertion & `delay restore` Convergence', detail: 'When exiting maintenance (`no system mode maintenance`), GIR restores interfaces and routing sessions in reverse order—allowing L2 vPC Peer-Link and SVI/routing tables to stabilize before re-advertising best paths so traffic is not blackholed by premature BGP advertisement.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: GIR reduces transient packet loss but does **not** guarantee zero packet loss for single-homed **orphan ports** (`show vpc orphan-ports`) or asymmetric flows lacking redundant L2/L3 paths. Never activate `system mode maintenance` on both vPC peers simultaneously, and never proceed if the surviving peer shows failed Peer-Keepalive, degraded uplinks, or insufficient capacity for 100% of rack load.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and abort: Define an explicit maintenance abort timer (`system mode maintenance timeout`) and pre-stage `checkpoint pre-gir`. If traffic metrics degrade during the drain phase on Peer-B (for example, surviving Peer-A shows link drops or missing routes), abort immediately and run `no system mode maintenance` (or `rollback running-config checkpoint pre-gir`) to restore Peer-B without ever reloading.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-GIR Audit & Maintenance Mode Profile Inspection (Simulated evidence)',
        label: 'Pre-GIR Audit & Maintenance Mode Profile Inspection (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc role
show vpc orphan-ports
show system mode
show maintenance profile maintenance-mode
checkpoint pre-gir-maint
copy running-config startup-config`
      },
      {
        title: 'Executing GIR Isolate, Traffic Drain Verification & Clean Restore (Simulated evidence)',
        label: 'Executing GIR Isolate, Traffic Drain Verification & Clean Restore (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  system mode maintenance timeout 30
  ! Enter maintenance mode gracefully (drains L3 then isolates vPC/L2):
  system mode maintenance
end
show system mode
show interface counters | include "Eth1/49|Eth1/50|rate"
! After upgrade & post-boot verification, restore normal operation:
! configure terminal
!   no system mode maintenance`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system mode` transitions cleanly from `Normal` to `Maintenance`, BGP/OSPF uplink utilization drops toward zero as flows shift to the Operational Primary peer, and `no system mode maintenance` restores routing adjacencies and vPC forwarding without leaving orphaned `shutdown` commands behind.',
    comparisonTable: {
      title: 'Manual Port Shutdown vs BGP Drain Only vs NX-OS GIR (`system mode maintenance`)',
      headers: ['Attribute', 'Manual `shutdown` Loops', 'L3 Drain Only (BGP/OSPF)', 'NX-OS GIR (`system mode maintenance`)'],
      rows: [
        ['L3-Before-L2 Ordering', 'Often missed by operators', 'L3 only (L2 vPC stays live)', 'Enforced automatically by profile'],
        ['Restoration Symmetry', 'Prone to forgotten `no shut`', 'Must manually un-drain protocols', 'Single `no system mode maintenance`'],
        ['Config Snapshot Safety', 'Manual diff required', 'Manual route-map cleanup', 'Auto-tracks normal vs maintenance state'],
        ['Single-Homed Orphan Impact', 'Hard drop when shut', 'Flows keep using orphan port', 'Isolated during full GIR (audit first!)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Entering `system mode maintenance` stalls or fails partway through isolation on a Nexus 9300 leaf',
        causes: [
          'Auto-generated maintenance profile references a protocol or interface configuration modified manually after the profile was cached.',
          'Maintenance mode timeout expired before BGP graceful-shutdown timers completed.'
        ],
        resolution: [
          'Check `show system mode` and `show maintenance on-going` / `show logging last 50` to identify the exact failed profile line.',
          'Inspect `show maintenance profile maintenance-mode`, regenerate or adjust the profile, or revert cleanly with `no system mode maintenance`.'
        ]
      },
      {
        symptom: 'After exiting GIR (`no system mode maintenance`), L2 vPC ports come up before L3 EVPN/BGP routes finish converging, briefly dropping routed traffic',
        causes: [
          'vPC `delay restore` or `delay restore interface-vlan` timer is shorter than BGP/IGP convergence time.',
          'Normal-mode profile restored vPC member links prior to verifying underlay/overlay BGP establishment.'
        ],
        resolution: [
          'Check `show vpc` `Delay-restore status` and `show bgp all summary` convergence timing.',
          'Align `delay restore` (typically `120–150s`) and `delay restore interface-vlan` with BGP/EVPN convergence so SVIs and vPCs un-suppress only after routing stabilizes.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing a Zero-Mistake vPC GIR Rolling Window',
      objectives: ['Map `system mode maintenance` sequencing to L3/vPC convergence', 'Build abort/rollback triggers between Peer-B and Peer-A'],
      steps: [
        'Write the exact pre-GIR verification gates (`show vpc role`, `show vpc peer-keepalive`, `show vpc orphan-ports`, capacity check on surviving peer).',
        'Inspect a simulated `maintenance-mode` profile and trace the order of BGP graceful-maintenance, OSPF max-metric, and vPC isolation.',
        'Specify the 5 post-restore checks required on Peer-B before Peer-A is permitted to enter `system mode maintenance`.'
      ]
    },
    interviewQA: [
      { q: 'How does NX-OS GIR (`system mode maintenance`) reduce risk compared to manually shutting down interfaces before a reload?', a: 'B1-B2: It automatically drains routing protocols first, isolates links in a tracked profile, and restores everything in reverse order with one command. Senior Detail: Manual `shutdown` scripts often drop L2 vPCs before BGP/OSPF withdraws reachability—blackholing north-south traffic—and risk leaving interfaces forgotten in `admin down` afterward. GIR encapsulates L3-before-L2 ordering and provides deterministic `no system mode maintenance` restoration.', difficulty: 'Senior' },
      { q: 'Why must you still audit `show vpc orphan-ports` even when using `system mode maintenance`?', a: 'B1-B2: Because GIR isolates the switch completely, which disconnects any server plugged into only that switch. Senior Detail: Orphan ports have no redundant L2 path to the surviving vPC peer. Auditing `show vpc orphan-ports` beforehand lets you fail over clustered hosts or notify application owners before GIR isolates their only uplink.', difficulty: 'Senior' },
      { q: 'What checks must pass on the surviving vPC peer before you place the target peer into GIR?', a: 'B1-B2: Confirm Peer-Keepalive is alive, the surviving peer is healthy and has capacity, and no critical vPCs are already suspended. Senior Detail: Verify `show vpc peer-keepalive` (`peer is alive`), `show environment` (redundant PSUs/fans OK), `show interface` uplink utilization (<50% so 100% rack traffic fits post-drain), and `show vpc consistency-parameters global` (`success`).', difficulty: 'Principal' },
      { q: 'Why does `system mode maintenance` drain BGP and OSPF before isolating vPC ports?', a: 'B1-B2: To make upstream routers stop sending traffic to that switch before its server-facing links go down. Senior Detail: If vPCs drop while Spine/Core ECMP routes still point to the switch, return traffic arrives at a switch that lost local server connectivity—causing drops until Peer-Link forwarding or routing convergence catches up. L3 drain shifts upstream paths away first.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 }
    ]
  });

  // =========================================================================
  // 7. nx5d2a-ops-backup-downgrade-diff
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-backup-downgrade-diff',
    title: 'Config Rollback vs Software Downgrade vs System Restore vs Hardware Recovery',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate recovery confusion during outages by distinguishing NX-OS configuration rollback (`checkpoint`), software downgrade (`install all` + `show incompatibility-all`), full system restore, and `loader>` hardware boot recovery.',
    tags: ['Rollback', 'Downgrade', 'System Restore', 'Checkpoint', 'loader>', 'Boot Recovery'],
    overview: 'Under incident pressure, engineers frequently conflate **configuration rollback**, **software downgrade**, **full system restore**, and **hardware/boot recovery**—wasting critical minutes or worsening outages by rebooting switches unnecessarily. In **Cisco NX-OS**, a bad CLI change requires an atomic **`checkpoint` rollback** without reboot; a defective OS release requires an **`install all` downgrade** gated by `show incompatibility-all`; a corrupted config/startup state requires a **system restore** from off-box backup; and a missing/corrupted boot binary requires **`loader>` prompt** recovery.',
    keyConcepts: [
      { term: '1. Configuration Rollback (`checkpoint` / `rollback running-config`)', detail: 'Reverts **only running configuration state** (ACLs, BGP policies, VLANs, QoS) back to a known-good snapshot (`checkpoint <name>`) using `rollback running-config checkpoint <name> atomic`—zero OS change and zero switch reload required.' },
      { term: '2. Software Downgrade (`show incompatibility-all` & `install all`)', detail: 'Reverts the **NX-OS operating system version** back to the N-1 `.bin` image. Unlike config rollback, downgrading always checks `show incompatibility-all nxos bootflash:<old.bin>` because newer releases may have added CLI syntax or upgraded persistent PSS schemas that the older OS cannot parse.' },
      { term: '3. System Restore vs 4. Hardware / Boot Recovery (`loader>`)', detail: '**System restore** rebuilds a wiped or corrupted `startup-config` / `bootflash:` config state (`write erase` + reload or `copy scp: startup-config` + `copy startup-config running-config`), whereas **hardware/boot recovery** rescues a switch stuck at `loader>` or `switch(boot)#` by repairing `boot nxos` variables or booting via USB/TFTP.' }
    ],
    architectureDetails: [
      { term: 'Atomic vs Best-Effort Rollback & Session Manager', title: 'Atomic vs Best-Effort Rollback & Session Manager', detail: 'Using `rollback running-config checkpoint <name> atomic` rolls back cleanly only if the entire diff applies cleanly; `best-effort` skips un-rollbackable lines (and must be audited carefully via `show rollback log exec`). Combining `configure session` with `commit` prevents half-applied BGP/ACL edits.' },
      { term: 'Boot Variable Hygiene (`show boot` & `copy run start`)', title: 'Boot Variable Hygiene (`show boot` & `copy run start`)', detail: 'Manually changing `boot nxos bootflash:<img.bin>` in config mode without running `copy running-config startup-config` causes the switch to boot the old image on the next power cycle—creating silent config/OS drift across vPC peers.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: Never run `install all` to downgrade NX-OS without first resolving every item flagged by `show incompatibility-all nxos bootflash:<old.bin>`; forcing a downgrade with incompatible new-version config lines can drop critical interfaces or fail feature startup after reboot. Never run `write erase` without first confirming an intact off-box config backup and OOB console access.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback selection rule: Always match the lowest-blast-radius mechanism to the fault—use `rollback running-config checkpoint` for config errors (seconds, no reboot), `install deactivate` for faulty uncommitted SMUs, `install all` downgrade (on a drained peer) for OS regressions, and `loader>` USB/TFTP boot only when `bootflash:` images or `boot nxos` variables fail.' }
    ],
    cliConfigs: [
      {
        title: 'Config Checkpoint Rollback vs Software Downgrade Pre-Check (Simulated evidence)',
        label: 'Config Checkpoint Rollback vs Software Downgrade Pre-Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Case 1: Config Rollback (No Reboot) ===
show checkpoint summary
show diff rollback-patch running-config checkpoint pre-change
rollback running-config checkpoint pre-change atomic
show rollback log exec
!
! === Case 2: Software Downgrade Pre-Check ===
show incompatibility-all nxos bootflash:nxos64-cs.10.3.4a.M.bin
! Only after remediating incompatibilities & draining peer:
! install all nxos bootflash:nxos64-cs.10.3.4a.M.bin`
      },
      {
        title: 'Boot Variable Verification & Loader Recovery Reference (Simulated evidence)',
        label: 'Boot Variable Verification & Loader Recovery Reference (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Verify NX-OS Boot Variables ===
show boot
! configure terminal
!   boot nxos bootflash:nxos64-cs.10.3.4a.M.bin
! copy running-config startup-config
!
! === Case 4: Emergency loader> Prompt Recovery (OOB Serial Console) ===
! loader> dir
! loader> boot nxos64-cs.10.3.4a.M.bin`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show diff rollback-patch` previews exact CLI reversals before `rollback running-config ... atomic` applies them without reboot; `show incompatibility-all` isolates version-specific commands prior to OS downgrade; and `show boot` confirms identical `Current` and `Config` boot variables.',
    comparisonTable: {
      title: 'NX-OS Recovery Mechanisms Compared: Scope, Disruption & Primary Tool',
      headers: ['Recovery Type', 'What Failed', 'Reboot Needed?', 'Primary NX-OS Tooling'],
      rows: [
        ['Config Rollback', 'Erroneous ACL/BGP/VLAN CLI edit', 'No (seconds)', '`checkpoint` + `rollback running-config ... atomic`'],
        ['Software Downgrade', 'OS bug / forwarding regression in new `.bin`', 'Yes (drained peer)', '`show incompatibility-all` + `install all`'],
        ['System Restore', 'Corrupted `startup-config` / blanked chassis', 'Yes / Reload config', 'Off-box backup restore + `copy run start`'],
        ['Hardware / Boot Recovery', 'Corrupt image or broken `boot nxos` pointer', 'Yes (OOB console)', '`loader> boot ...` / USB recovery + `boot nxos`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Switch boots back into the old NX-OS version after a scheduled facility power test weeks after an upgrade',
        causes: [
          'Engineer upgraded via manual `boot nxos` edit or skipped `copy running-config startup-config` after validating.',
          '`startup-config` still pointed to the previous `.bin` filename.'
        ],
        resolution: [
          'Verify `show boot` (`Current Boot Variables` vs `Boot Variables on next reload`) and `show version`.',
          'Re-align `boot nxos bootflash:<target.bin>` and execute `copy running-config startup-config` across both vPC peers.'
        ]
      },
      {
        symptom: '`rollback running-config checkpoint <name> atomic` aborts without reverting a broken routing policy change',
        causes: [
          'A feature (`feature bgp` or interface submode) changed state in a way `atomic` rollback flagged as dependent.',
          'Another user modified `running-config` concurrently or exceeded checkpoint buffer limits.'
        ],
        resolution: [
          'Run `show diff rollback-patch running-config checkpoint <name>` to inspect the exact conflicting stanza.',
          'Resolve the blocking dependency (or verify safety before using `best-effort` + `show rollback log exec`) rather than rebooting blind.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Recovery Decision Tree & Rollback Drill',
      objectives: ['Select the fastest, lowest-impact recovery path for 4 failure classes', 'Verify `show diff rollback-patch` and `show boot` parity'],
      steps: [
        'Map 4 outage scenarios (mistyped BGP route-map, memory leak in new 10.4(x) image, wiped `startup-config`, switch stuck at `loader>`) to the exact recovery mechanism.',
        'Demonstrate using `show diff rollback-patch running-config checkpoint <name>` prior to committing an atomic rollback.',
        'Document why `show incompatibility-all` is mandatory before downgrading NX-OS whereas `show incompatibility` is used before upgrading.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between `show incompatibility` and `show incompatibility-all` in NX-OS?', a: 'B1-B2: `show incompatibility` checks upgrades to newer releases, while `show incompatibility-all` checks compatibility when downgrading to an older release. Senior Detail: Newer NX-OS versions introduce commands and binary features that older releases cannot understand. Running `show incompatibility-all nxos bootflash:<older.bin>` scans running configuration and feature state to catch features you must disable before downgrading.', difficulty: 'Principal' },
      { q: 'Why should you always try `checkpoint` + `rollback running-config` before considering a switch reload after a bad config change?', a: 'B1-B2: Config rollback reverses CLI mistakes in seconds without dropping traffic or rebooting the switch. Senior Detail: Reloading a Nexus switch risks losing volatile logs, drops active forwarding/orphan ports, and still boots `startup-config` (which might already contain the broken config if `copy run start` was run). `show diff rollback-patch` + `rollback ... atomic` fixes config drift cleanly in place.', difficulty: 'Senior' },
      { q: 'How can a Nexus switch silently revert to an older NX-OS version months after what looked like a successful manual upgrade?', a: 'B1-B2: If the `boot nxos` variable was changed in running config without saving to `startup-config`. Senior Detail: `show boot` shows both current boot variables and boot variables on next reload. Omitting `copy running-config startup-config` (or leaving `boot nxos` pointing to an old `.bin`) leaves a latent time-bomb until the next power cycle.', difficulty: 'Senior' },
      { q: 'When a Nexus 9000 drops to the `loader>` prompt, what is the fastest way to bring it back online?', a: 'B1-B2: Connect via OOB serial console, list files on `bootflash:`, and boot a known-good `.bin` image directly. Senior Detail: From `loader>`, run `dir` to confirm available `.bin` files on `bootflash:` (or `usb1:`), execute `boot <known-good.bin>`, then once NX-OS boots, verify `sha512sum`, repair `boot nxos`, and run `copy running-config startup-config`.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 NX-OS 10.3(x) System Management Configuration Guide', url: REFS.nxos103SysMgmt }
    ]
  });

  // =========================================================================
  // 8. nx5d2a-ops-rma-hardware-replace
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-rma-hardware-replace',
    title: 'Hardware Replacement & RMA Planning for Nexus 9000 Switches',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Plan zero-mistake Cisco Nexus 9000 chassis/FRU RMA replacements covering off-box config/license readiness, airflow/PSU SKU verification, optical port mapping, and vPC peer pre-staging.',
    tags: ['RMA', 'Hardware Replacement', 'Nexus 9000', 'Airflow', 'Licensing', 'vPC'],
    overview: 'Replacing a failed **Cisco Nexus 9000** chassis, supervisor, line card, or power supply under outage pressure turns catastrophic if the spare arrives with mismatched airflow, missing licenses, or a different NX-OS version than its surviving vPC peer. Effective **RMA planning** maintains daily off-box backups, documents exact PID/serial and **port-side exhaust (PSE) vs port-side intake (PSI)** SKUs, pre-stages the matching NX-OS version and configuration on the replacement unit via `mgmt0`/console *before* cabling Peer-Links or vPC ports, and validates `delay restore` and consistency parity prior to traffic re-admission.',
    keyConcepts: [
      { term: 'Pre-RMA Readiness: Configs, Checkpoints & Smart Licensing', detail: 'Maintain automated daily off-box backups of `show running-config` (without stripping critical crypto/SNMP/TACACS stanzas unless vaulted separately), `show inventory` serials, and **Smart Licensing / CSSM** registration or offline PLR/SLR entitlement records so a replacement chassis does not lose licensed features.' },
      { term: 'Physical & Environmental Verification (Airflow, PSUs & Optics)', detail: 'Verify exact PID suffixes (`-B` / PSE vs `-F` / PSI airflow for fan trays and PSUs), AC/DC PSU wattage (`C13`/`C15`/`C19` cords), rack rails, and transceiver compatibility matrix before dispatch. Mixing PSI and PSE fans or PSUs triggers `Fan/PSU airflow mismatch` alarms and thermal throttling.' },
      { term: 'vPC Peer RMA Sequencing (Stage Before Cabling Production Ports)', detail: 'Never cable a blank or version-mismatched RMA switch straight into a live vPC Peer-Link! Bench-stage the RMA unit via console/`mgmt0` first: match the surviving peer’s exact NX-OS and EPLD version, verify `show license usage`, apply the sanitized target config (with vPC Peer-Link/member interfaces temporarily `shutdown` or isolated), verify config parity, and only then rack, cable, and bring up Peer-Keepalive -> Peer-Link -> vPCs.' }
    ],
    architectureDetails: [
      { term: 'Port-Mapping & Optical Patching Discipline', title: 'Port-Mapping & Optical Patching Discipline', detail: 'Label every single fiber/DAC cable at both ends before disconnecting the failed switch and capture `show interface description`, `show cdp neighbors` / `show lldp neighbors`, and `show port-channel summary`. Swapping `Eth1/49` and `Eth1/50` or cross-wiring Peer-Link ports during a stressful rack swap causes LACP `(I)` individual-port failures or STP loops.' },
      { term: 'vPC Role, `auto-recovery` & `delay restore` During Replacement', title: 'vPC Role, `auto-recovery` & `delay restore` During Replacement', detail: 'While Peer-2 is dead or being replaced, surviving Peer-1 operates as `operational primary`. When the staged RMA Peer-2 joins via Peer-Keepalive and Peer-Link, non-preemptive election keeps Peer-1 as Primary while Peer-2’s `delay restore` timer holds vPCs down until BGP/SVIs/MAC sync stabilize.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: Never connect an unconfigured or NX-OS-version-mismatched RMA switch directly to an active vPC Peer-Link or live server LACP bundle—booting default factory configs or mismatched STP/vPC parameters can blackhole traffic or trigger rogue STP Root elections on surviving ports. Also never mix PSE and PSI fans/PSUs inside one Nexus chassis.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and containment: Keep the surviving vPC peer untouched carrying 100% of dual-homed workloads throughout RMA staging. If the newly cabled RMA peer exhibits Type-1 consistency errors, missing VLANs, or L1 `CRC` bursts upon Peer-Link bring-up, immediately `shutdown` the Peer-Link and vPC member ports on the RMA switch (keeping Peer-1 isolated and stable) while remediating off-line.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-RMA Inventory, License & Wiring Capture (Simulated evidence)',
        label: 'Pre-RMA Inventory, License & Wiring Capture (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show inventory
show environment fan | include Direction|Status
show environment power | include Actual|Status
show license status
show interface description
show lldp neighbors`
      },
      {
        title: 'RMA Bench-Stage Verification Before Peer-Link Cabling (Simulated evidence)',
        label: 'RMA Bench-Stage Verification Before Peer-Link Cabling (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Verify RMA matches surviving vPC peer NX-OS & EPLD before physical rack cut-in:
show version | include "NXOS: version|NXOS image"
show version module 1 epld
show vpc consistency-parameters global
show vpc brief
show port-channel summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show inventory` and `show environment` confirm exact chassis PID, serial, and matching fan/PSU airflow direction; on the staged RMA peer, `show version` matches the surviving peer’s NX-OS release and `show vpc brief` + `show vpc consistency-parameters global` pass parity checks cleanly after Peer-Link bring-up.',
    comparisonTable: {
      title: 'Nexus 9000 RMA Sequence: Risky Rack Swap vs Staged Pre-Cutover Workflow',
      headers: ['Phase', 'Ad-Hoc Rack Swap (High Risk)', 'Staged RMA Workflow (Recommended)'],
      rows: [
        ['OS / EPLD Parity', 'Discovered only after cabling Peer-Link', 'Matched on bench via console/`mgmt0` before racking'],
        ['Configuration Load', 'Pasted over serial with live ports up', 'Loaded & audited with vPC/uplink ports isolated'],
        ['Airflow & PSU Check', 'Noticed after thermal alarm post-boot', 'Verified via PID (`-B`/`-F`) & `show environment` pre-rack'],
        ['Peer Bring-Up Order', 'Random cable insertion', 'Peer-Keepalive -> Peer-Link -> Uplink/L3 -> vPC members']
      ]
    },
    troubleshooting: [
      {
        symptom: 'RMA Nexus 93180YC-FX3 boots cleanly on the bench, then logs critical airflow mismatch and ramps fans to 100% upon power-on',
        causes: [
          'Replacement fan trays or PSUs have mismatched airflow SKUs (mixing port-side intake and port-side exhaust).',
          'Smart-hands tech reused old PSUs of one airflow direction with new RMA chassis fans of the opposite direction.'
        ],
        resolution: [
          'Run `show environment fan` and `show environment power` to identify the mismatched FRU PID/airflow direction.',
          'Ensure every fan module and PSU matches the rack’s hot/cold aisle orientation (`PSE` vs `PSI`) before racking into production.'
        ]
      },
      {
        symptom: 'After racking an RMA vPC peer and plugging in all cables, vPCs remain suspended and servers lose half their LACP bandwidth',
        causes: [
          'RMA switch was cabled before restoring the full configuration or before matching the surviving peer’s `vpc domain` / `system-mac` / `peer-switch` settings.',
          'Fiber patch cables were swapped between `Eth1/49` and `Eth1/50` relative to the surviving peer’s port-channel mapping.'
        ],
        resolution: [
          'Inspect `show vpc brief`, `show vpc consistency-parameters global`, and `show lldp neighbors` on both peers.',
          'Isolate the RMA switch’s vPC ports, match exact NX-OS version/domain/Type-1 settings and physical port map, then bring up Peer-Keepalive and Peer-Link first.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: vPC Peer RMA Pre-Staging & Bring-Up Runbook',
      objectives: ['Build a zero-downtime vPC peer replacement checklist', 'Verify airflow, licensing, OS parity, and cabling order'],
      steps: [
        'List every artifact that must already exist off-box before a switch dies (encrypted config backup, license entitlement, cabling map, serial inventory).',
        'Write the exact 6-step bench staging procedure for an RMA Nexus 9300 before moving it to the production cabinet.',
        'Specify the exact cable-connection order (OOB `mgmt0` -> Peer-Keepalive -> Peer-Link -> L3 uplinks -> vPC member ports) and explain why.'
      ]
    },
    interviewQA: [
      { q: 'Why should you never cable a factory-fresh RMA Nexus switch directly into a live vPC Peer-Link before staging it on a bench?', a: 'B1-B2: Because a blank or version-mismatched switch can disrupt the live vPC domain, trigger STP issues, or drop traffic on connected ports. Senior Detail: Bench-staging via console/`mgmt0` lets you upgrade/downgrade NX-OS and EPLD to match the surviving peer, restore licensing and sanitized config, verify `show boot`, and keep Peer-Link/vPC ports controlled until Peer-Keepalive and consistency parameters align.', difficulty: 'Senior' },
      { q: 'What happens if a replacement Nexus chassis mixes port-side intake (PSI) and port-side exhaust (PSE) fans or PSUs?', a: 'B1-B2: The switch raises hardware airflow-mismatch alarms, forces fans to high speed, and risks overheating or shutting down. Senior Detail: Nexus 9000 switches require uniform airflow across all fan trays and power supplies matching the data center hot/cold aisle layout (`show environment fan` / `power`). Always verify FRU PID suffixes before installation.', difficulty: 'Senior' },
      { q: 'In what physical and logical order should you bring up links when inserting a staged RMA vPC peer back into production?', a: 'B1-B2: Connect OOB management and Peer-Keepalive first, then Peer-Link, then L3 uplinks, and finally downstream vPC server ports. Senior Detail: Establishing Peer-Keepalive before Peer-Link prevents split-brain uncertainty; bringing up L3 uplinks before `delay restore` releases vPC member ports ensures routing tables and SVIs are converged before hosts begin sending traffic into the newly restored peer.', difficulty: 'Principal' },
      { q: 'Which licensing and configuration surprises delay Nexus RMA recovery most often when teams lack pre-RMA documentation?', a: 'B1-B2: Missing off-box backups, forgotten Smart License entitlements, and unmapped port-to-cable labels. Senior Detail: Without `show inventory` serials, CSSM/SLR license re-hosting procedures, and accurate `show lldp neighbors` / `show interface description` maps, engineers waste hours reconstructing port-channel wiring and feature licenses (`LAN_ENTERPRISE_SERVICES_PKG`) during an active P1 outage.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Switches Datasheets', url: REFS.nxDatasheetList }
    ]
  });

  // =========================================================================
  // 9. nx5d2a-ops-congestion-perf-tshoot
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-congestion-perf-tshoot',
    title: 'Congestion, Microburst & Performance Troubleshooting in Production',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Isolate production Nexus 9000 throughput drops and tail-latency spikes by correlating hardware egress queue drops, shared-buffer microburst watermarks, QoS/PFC pause frames, CoPP drops, and safe `ethanalyzer` captures.',
    tags: ['Congestion', 'Microbursts', 'QoS', 'PFC', 'ethanalyzer', 'Performance Troubleshooting'],
    overview: 'Production application slowdowns on Nexus 9000 fabrics rarely look like 100% sustained link saturation. Instead, engineers face **sub-second microbursts**, **speed step-down fan-in** (100G spine to 25G/10G server), **QoS queue drops**, **PFC pause propagation**, or **CoPP control-plane throttling** while average link graphs look deceptively calm. Resolving these faults rapidly requires separating **hardware ASIC buffer drops** (`show queuing interface`, `show hardware internal buffer info pkt-stats`) from **Layer-1 CRC errors** and using surgical control-plane packet inspection (`ethanalyzer`) without overloading the supervisor CPU.',
    keyConcepts: [
      { term: 'Hardware Queue Drops vs Average Link Utilization', detail: 'A 25G port averaging 15% over 5 minutes can drop thousands of packets inside 20 ms bursts from parallel storage reads or RPC fan-in. Inspecting `show queuing interface Ethernet1/x` (`Tx Pkts`, `Tx Dropped Pkts`, `WRED/ECN`) and `show interface counters detailed` separates real egress buffer exhaustion from physical layer noise.' },
      { term: 'Pause Frames (`802.3x` / `802.1Qbb` PFC) & Head-of-Line Stalls', detail: 'When lossless storage or RoCEv2 queues emit continuous pause frames (`RxPPP` / `TxPPP` in `show interface priority-flow-control`), a single hung receiver NIC can freeze upstream spine/leaf queues—causing cascading latency across unrelated flows unless **PFC Watchdog** detects and drops stalled queues.' },
      { term: 'Surgical `ethanalyzer` Usage (`inband` vs Data-Plane SPAN)', detail: '`ethanalyzer local interface inband` captures **only traffic punted to/from the supervisor CPU** (ARP, BGP, LACP, ICMP to switch IP, CoPP-punted packets)—it does **not** see normal ASIC-switched data-plane packets! To inspect transit data-plane flows without impacting CPU, configure hardware **SPAN / ERSPAN** to an external collector.' }
    ],
    architectureDetails: [
      { term: 'QoS Classification, DSCP Trust & Queue Starvation', title: 'QoS Classification, DSCP Trust & Queue Starvation', detail: 'Verify `show policy-map interface Ethernet1/x type queuing` and `show policy-map system type qos`. Misclassified DSCP markings or strict-priority queue starvation can starve bulk/default queues (`q-default`) during bursts even when overall port bandwidth appears available.' },
      { term: 'CoPP Protection vs Legitimate Control-Plane Bursts', title: 'CoPP Protection vs Legitimate Control-Plane Bursts', detail: 'If performance complaints stem from slow BGP convergence, ARP resolution stalls, or SSH lag rather than bulk throughput, inspect `show policy-map interface control-plane` for `violated` counters in ARP, glean, or routing classes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: Running unfiltered `ethanalyzer` captures without `limit-captured-frames` or capture filters (`display-filter` / `capture-filter`) can spike supervisor CPU during control-plane storms. Likewise, applying `SPAN` / `ERSPAN` on congested 100G/400G uplinks without rate awareness or disabling PFC Watchdog on active RoCEv2/FCoE ports can amplify production packet loss.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and containment: Capture `checkpoint pre-qos-tshoot` before modifying QoS queuing, WRED/ECN, or PFC watchdog settings. Remove temporary `monitor session` SPAN/ERSPAN configurations immediately after capture (`no monitor session <id>`), and if a new QoS/ECN tuning policy worsens tail drops, revert cleanly via `rollback running-config checkpoint pre-qos-tshoot atomic`.' }
    ],
    cliConfigs: [
      {
        title: 'Hardware Queue Drops, Buffer Watermarks & PFC Pause Triage (Simulated evidence)',
        label: 'Hardware Queue Drops, Buffer Watermarks & PFC Pause Triage (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface Ethernet1/12 counters errors
show interface Ethernet1/12 counters detailed | include "discard|drop|pause|Rx|Tx"
show queuing interface Ethernet1/12
show hardware internal buffer info pkt-stats
show interface Ethernet1/12 priority-flow-control
show queuing pfc-queue Ethernet1/12`
      },
      {
        title: 'CoPP Inspection & Bounded Supervisor `ethanalyzer` Capture (Simulated evidence)',
        label: 'CoPP Inspection & Bounded Supervisor `ethanalyzer` Capture (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show policy-map interface control-plane | include "class-map|confirmed|violated"
! Always bound frame count and filter on inband CPU captures:
ethanalyzer local interface inband capture-filter "tcp port 179 or arp" limit-captured-frames 100
! Note: For transit ASIC data-plane flows, use hardware SPAN/ERSPAN instead of ethanalyzer`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show queuing interface` isolates exact per-queue `dropped` vs `ECN-marked` packets, `show interface priority-flow-control` exposes surging `RxPPP`/`TxPPP` pause frames if a host is stalling links, and bounded `ethanalyzer` captures confirm supervisor control-plane frames without pegging CPU.',
    comparisonTable: {
      title: 'Nexus 9000 Drop & Latency Signatures: Counter Pattern to Root Cause',
      headers: ['Observed Counter Signature', 'Fault Domain', 'Primary Verification Command', 'Remediation Direction'],
      rows: [
        ['`CRC` / `Stomped-CRC` rising', 'Layer-1 optic / fiber patch', '`show interface transceiver details`', 'Clean/reseat or swap SFP/QSFP & fiber'],
        ['`OutDiscards` / Queue drops, 0 `CRC`', 'Egress microburst / speed step-down', '`show queuing interface`', 'Tune ECN/AFD, upgrade host link, widen ECMP'],
        ['Surging `RxPPP` / `TxPPP`, throughput stall', 'PFC pause storm / hung NIC', '`show queuing pfc-queue`', 'Enable PFC Watchdog; isolate faulty NIC'],
        ['CoPP `violated` drops + `netstack` CPU', 'Control-plane punt flood', '`show policy-map interface control-plane`', 'Bounded `ethanalyzer`; block punt source']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Database and storage nodes report erratic p99 latency spikes every few minutes while switch CPU stays at 8% and SNMP port load averages 22%',
        causes: [
          'Parallel storage reads or 100G-to-25G speed step-down fan-in creates sub-second microbursts exceeding egress queue thresholds.',
          'Default tail-drop queuing without ECN/AFD forces TCP timeouts instead of smooth sender pacing.'
        ],
        resolution: [
          'Poll `show queuing interface` and `show hardware internal buffer info pkt-stats` during a burst window to confirm queue `dropped` deltas and peak buffer occupancy.',
          'Enable WRED/ECN + AFD/DPP on the queuing policy or upgrade bottlenecked 10G/25G server uplinks / add LACP members.'
        ]
      },
      {
        symptom: 'Engineer runs `ethanalyzer local interface inband` to debug slow SMB/iSCSI transit throughput between two servers and sees zero server packets',
        causes: [
          'Misunderstanding NX-OS architecture: transit server-to-server packets are switched purely in Cloud Scale ASIC hardware and never reach the supervisor CPU.',
          '`ethanalyzer local interface inband` only captures CPU-punted control/exception packets.'
        ],
        resolution: [
          'Verify whether packets are dropping in hardware via `show queuing interface` and `show interface counters errors`.',
          'Configure a temporary hardware `monitor session` (SPAN or ERSPAN) to capture live transit packets onto a dedicated packet-capture host.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Microburst, PFC & `ethanalyzer` Scope Diagnostic Drill',
      objectives: ['Differentiate ASIC hardware drops from supervisor CoPP drops', 'Use `ethanalyzer` safely only for CPU-bound traffic and SPAN for transit traffic'],
      steps: [
        'Compare `show interface counters errors`, `show queuing interface`, `show interface priority-flow-control`, and `show policy-map interface control-plane` to build a 4-branch drop triage tree.',
        'Explain why `ethanalyzer local interface inband` must always include `limit-captured-frames` and why it cannot capture normal ASIC-switched server flows.',
        'Draft the exact rollback steps after deploying a temporary ERSPAN session or QoS ECN test policy.'
      ]
    },
    interviewQA: [
      { q: 'Why does `ethanalyzer local interface inband` fail to show normal server-to-server TCP traffic on a Nexus 9000?', a: 'B1-B2: Because `ethanalyzer` only sees packets sent to the switch’s control-plane CPU, while server traffic is forwarded directly in ASIC hardware. Senior Detail: Inband captures inspect CPU-punted packets (ARP, BGP, OSPF, LACP, ICMP to the switch, CoPP-redirected traffic). To capture transit data-plane flows without overloading the supervisor, you must use hardware SPAN or ERSPAN (`monitor session`).', difficulty: 'Senior' },
      { q: 'How do you prove whether packet loss is caused by dirty fiber versus egress microburst congestion?', a: 'B1-B2: Dirty fiber causes `CRC` errors on ingress, whereas microbursts cause queue `OutDiscards` on egress with zero `CRC` errors. Senior Detail: Check `show interface counters errors` and `show interface transceiver details` for physical `CRC`/`FCS` and DOM Rx power first; then inspect `show queuing interface` and `show hardware internal buffer info pkt-stats` to confirm buffer-pool tail-drops during bursts.', difficulty: 'Senior' },
      { q: 'What is a PFC pause storm and how does PFC Watchdog protect the rest of the fabric?', a: 'B1-B2: A faulty device keeps sending pause frames so upstream switches stop transmitting, freezing whole ports until PFC Watchdog intervenes. Senior Detail: IEEE 802.1Qbb PFC pauses specific CoS queues rather than dropping frames; if a NIC hangs while holding XOFF, backpressure propagates hop-by-hop across the leaf-spine fabric (`RxPPP`/`TxPPP` surge). PFC Watchdog detects queues paused beyond `watch-dog-interval` and temporarily drops traffic to break the deadlock.', difficulty: 'Principal' },
      { q: 'What safety flags should always accompany `ethanalyzer` on a live production Nexus switch?', a: 'B1-B2: Always restrict captures with `limit-captured-frames` and a specific `capture-filter` so you do not overwhelm the switch CPU. Senior Detail: Unbounded `ethanalyzer` runs during a control-plane storm waste supervisor CPU and disk I/O. Always bound frame count (`limit-captured-frames 100`), apply BPF `capture-filter` expressions, and write large traces only when needed rather than leaving captures running indefinitely.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Switches Overview Datasheet', url: REFS.nx9300Ds }
    ]
  });

  // =========================================================================
  // 10. nx5d2a-ops-incident-rca
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'nx5d2a-ops-incident-rca',
    title: 'Data Center Incident Management & Blameless Root Cause Analysis (RCA)',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Lead P1/P2 Nexus data center incidents from initial blast-radius containment and volatile evidence preservation (`show tech-support`, `show cores`, logs) through TAC escalation and blameless systemic RCA corrective gates.',
    tags: ['Incident Management', 'RCA', 'Postmortem', 'TAC', 'Evidence Preservation', 'Operations'],
    overview: 'In high-stakes data center outages, restoring business connectivity quickly and discovering the true root cause often collide when operators reload switches prematurely and erase volatile diagnostic state. Disciplined **Data Center Incident Management** enforces an ordered workflow: **stabilize and isolate blast radius**, **preserve forensic evidence** (`show tech-support`, `show logging logfile`, `show cores`, `show system reset-reason`), **validate business-layer recovery** alongside application owners, **escalate cleanly** to vendor TAC with complete bundles, and drive **blameless Root Cause Analysis (RCA)** that converts human slips into automated engineering guardrails.',
    keyConcepts: [
      { term: 'Evidence Preservation Before Destructive Recovery', detail: 'Unless a hardware lockup leaves no CLI response, always capture `show tech-support details`, `show logging logfile`, `show cores`, `show system reset-reason`, and `show processes memory` to `bootflash:` (or SCP off-box) *before* reloading a switch or clearing counters. Volatile MTS queues, process memory maps, and transient STP/vPC logs vanish permanently on reboot.' },
      { term: 'Scope Isolation & Business-Layer Validation', detail: 'Never declare an incident resolved merely because `show vpc brief` or `show bgp summary` looks green. Confirm blast radius boundaries (single leaf vs rack vs fabric-wide; L2 vs L3 vs storage VLAN) and verify end-to-end application health, database cluster quorum, and synthetic probes with service owners before closing the bridge.' },
      { term: 'Blameless RCA & Engineering Corrective Gates', detail: 'Blameless postmortems reject "engineer error" as a root cause and ask *why the system allowed a single error to cause a P1*: missing `checkpoint` automation, unvalidated `show install all impact`, absent Type-2 trunk diff checks, or single-homed server orphan ports. Every RCA closes with measurable, time-bound corrective gates.' }
    ],
    architectureDetails: [
      { term: 'TAC Escalation Packaging & Timestamps', title: 'TAC Escalation Packaging & Timestamps', detail: 'When opening a Severity-1/2 Cisco TAC case, bundle exact topology diagrams, change-window diffs, synchronized UTC timestamps (verifying `show clock` / NTP alignment across switches), `show tech-support` from *both* vPC peers, and any `.core` files from `bootflash:`—eliminating multi-hour back-and-forth triage delays.' },
      { term: 'Separation of Restore-Service vs Root-Cause Tracks', title: 'Separation of Restore-Service vs Root-Cause Tracks', detail: 'On major incident bridges, assign distinct roles: an **Incident Commander** (comms, business validation), a **Mitigation Lead** (traffic drain, GIR, rollback), and a **Forensics/Evidence Lead** capturing outputs in parallel so service restoration is fast without losing RCA proof.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition and Risk: Blindly rebooting a misbehaving Nexus switch or running `clear counters` / `write erase` during an active P1 incident destroys volatile root-cause evidence (`sysmgr` MTS buffers, CPU history, core context) and frequently converts a recoverable control-plane stall into a recurring mystery outage without preventing recurrence.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback and containment during incidents: If the outage started immediately after a scheduled change, prioritize safe **traffic isolation or configuration rollback** (`system mode maintenance` on the suspect vPC peer or `rollback running-config checkpoint <pre-change> atomic`) *after* taking a 60-second snapshot of `show logging last 200` and `show tech-support`—restoring service cleanly while retaining full RCA artifacts.' }
    ],
    cliConfigs: [
      {
        title: 'Rapid P1 Evidence Preservation Bundle Before Any Reload (Simulated evidence)',
        label: 'Rapid P1 Evidence Preservation Bundle Before Any Reload (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show clock
show version | include "NXOS:|uptime|Reason"
show system reset-reason
show cores
show logging logfile | last 200
show tech-support > bootflash:p1-evidence-tech.txt
! Offload p1-evidence-tech.txt and any core files via SCP over vrf management`
      },
      {
        title: 'TAC-Ready Multi-Plane Snapshot & Change Diff Check (Simulated evidence)',
        label: 'TAC-Ready Multi-Plane Snapshot & Change Diff Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show vpc consistency-parameters global
show bgp all summary
show processes cpu history
show accounting log | last 50
show diff rollback-patch running-config checkpoint pre-change`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show accounting log` pinpoints exact recent CLI edits, `show cores` and `show system reset-reason` capture crash/reload history, `show tech-support > bootflash:...` preserves multi-plane diagnostics off the live reload path, and `show diff rollback-patch` isolates exact configuration deltas for RCA.',
    troubleshooting: [
      {
        symptom: 'Recurring weekly leaf forwarding stall cannot be diagnosed because the on-call team immediately power-cycles the switch during every incident',
        causes: [
          'No incident runbook enforces capturing `show tech-support`, `show cores`, and `show processes cpu history` prior to reload.',
          'Volatile kernel/ASIC counters and `sysmgr` state are wiped on every cold reboot, forcing Cisco TAC to wait for another outage.'
        ],
        resolution: [
          'Update the P1 runbook: drain traffic onto the surviving vPC peer first (`system mode maintenance` / GIR), capture `show tech-support` + `show logging logfile` + `show cores` to `bootflash:`, and only then reload.',
          'Configure persistent syslog export (`vrf management`) and automated core offload so transient failures leave durable off-box evidence.'
        ]
      },
      {
        symptom: 'Post-incident RCA concludes "engineer typed wrong VLAN" and the exact same outage recurs 3 months later on a different rack',
        causes: [
          'Blame-focused RCA stopped at human error rather than fixing missing systemic guardrails.',
          'No automated pre-change peer consistency check, peer-review gate, or `checkpoint` rollback rule was implemented.'
        ],
        resolution: [
          'Re-run a blameless 5-Whys analysis focusing on tooling and process gaps (automated CI/CD config lint, pre-change `show vpc consistency-parameters`, mandatory `checkpoint`).',
          'Track corrective engineering actions with owners and verification tests until closed.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: P1 Nexus Incident Command, Evidence Capture & Blameless RCA',
      objectives: ['Execute a 5-minute evidence preservation sequence before containment reload', 'Draft a blameless RCA converting a human slip into systemic guardrails'],
      steps: [
        'Write the exact 7-command P1 evidence bundle (`show clock`, `show accounting log`, `show cores`, `show system reset-reason`, `show logging logfile`, `show tech-support > bootflash:...`, `copy ... scp:`) and explain why `show accounting log` is critical.',
        'Define 3 business-validation checks required alongside CLI checks before closing a DC network P1 bridge.',
        'Draft a blameless RCA with 3 concrete engineering gates (automation, telemetry alert, maintenance guardrail) for a simulated vPC Type-2 VLAN blackhole outage.'
      ]
    },
    interviewQA: [
      { q: 'Why is immediately rebooting a misbehaving Nexus switch often the worst first move during an unresolved P1 incident?', a: 'B1-B2: Rebooting erases the logs, memory state, and crash context needed to find out why the outage happened, and may not fix a config or peer issue. Senior Detail: If a redundant vPC/Clos peer can absorb traffic via GIR/drain, capturing `show tech-support`, `show cores`, `show logging logfile`, and `show accounting log` before reloading preserves volatile ASIC/SysMgr evidence for TAC and prevents repeat blind outages.', difficulty: 'Senior' },
      { q: 'What is the value of `show accounting log` in the first five minutes of a data center incident?', a: 'B1-B2: It shows every recent CLI or API command executed on the switch, who ran it, and exactly when. Senior Detail: Correlating `show accounting log` timestamps (`show clock`) against `%ETHPORT`/`%BGP`/`%VPC` syslog events immediately confirms whether an outage was change-induced—allowing rapid targeted `checkpoint` rollback instead of guessing.', difficulty: 'Senior' },
      { q: 'Why do mature engineering organizations insist on "blameless" RCAs rather than blaming the operator who ran a bad command?', a: 'B1-B2: Blaming a person makes teams hide mistakes and leaves the underlying unsafe process broken for the next engineer. Senior Detail: Blameless RCA treats human error as a symptom of missing guardrails—driving systemic fixes such as automated pre-flight checks, `configure session`, GIR templates, Type-2 trunk diff validation, and safer rollback tooling.', difficulty: 'Principal' },
      { q: 'Why is checking only network CLI (`show vpc`, `show bgp`) insufficient before closing a P1 incident bridge?', a: 'B1-B2: Network protocols can recover while servers, storage, or applications remain stuck or degraded. Senior Detail: Stateful firewalls, VMware/KVM NIC teams, database clusters, or iSCSI paths may require session resets or failover validation after a network transient. Always pair network verification with application-owner synthetic and business-metric confirmation.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.n9kGuidesList }
    ]
  });

})();
