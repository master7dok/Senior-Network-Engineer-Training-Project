/**
 * Batch 5C.2 Cisco Catalyst Center Expert Engineering — Module 3 (16 Topics: Waves 4 & 5 Part A):
 * - Subcategory 6 (catc-assurance-forensics): 6 topics (Assurance Health Scores & Green-vs-Outage Limits,
 *   Telemetry Pipelines & Missing-Data Triage, Client Onboarding ISE/DHCP/DNS Correlation, Wireless Roaming/RF/iCAP/Sensors,
 *   Path Trace / Device 360 / Client 360 / Environmentals, Proactive Anomaly & Historical Trend Analysis)
 * - Subcategory 7 (catc-pnp-templates-compliance): 6 topics (PnP Architecture/SUDI/C9200-9500 Flows,
 *   PnP Claiming/RMA/Greenfield-vs-Brownfield, Template Editor Velocity-vs-Jinja2 & Traps, Composite/Versioning/Preview Diff,
 *   Standardized Access/VLAN/NTP/Syslog/SNMP/RADIUS Templates, Drift vs Intent Compliance & Rollback)
 * - Subcategory 8 (catc-topology-governance): 4 topics (Physical vs Logical CDP/LLDP/Stack/SVL Discovery,
 *   Diagnosing Stale LLDP/One-Sided/Duplicate/Speed Anomalies, Evidence-Based Compliance Scoring & Change Gates,
 *   Enterprise Maintenance Collisions & Freeze Window Governance)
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
    summary: 'Complete Principal-level engineering mastery of Cisco Catalyst Center.'
  };

  const SUB_ASSUR = {
    id: 'catc-assurance-forensics',
    name: 'Assurance Forensics, Telemetry & Client/Site Health',
    summary: 'Assurance 1-10 scoring boundaries, missing telemetry triage, ISE/DHCP/DNS client onboarding correlation, iCAP/sensors, Path Trace, Device 360, and environmental metrics.'
  };

  const SUB_PNP_TPL = {
    id: 'catc-pnp-templates-compliance',
    name: 'Plug and Play (PnP), Velocity/Jinja2 Templates & Golden Drift',
    summary: 'PnP Option 43/DNS/SUDI onboarding, Claim/RMA/Brownfield caveats, Velocity vs Jinja2 engines, mandatory diff previews, golden port/system templates, and rollback.'
  };

  const SUB_TOPO_GOV = {
    id: 'catc-topology-governance',
    name: 'CDP/LLDP Topology Integrity & Evidence Compliance Governance',
    summary: 'Physical vs logical topology abstractions, resolving stale LLDP/duplicate/speed anomalies, transparent compliance weights, and multisite freeze governance.'
  };

  const REFS = {
    assur237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/2-3-7/b_cisco_catalyst_assurance_2_3_7_ug.html',
    assur32: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-2-x/cisco-catalyst-assurance-user-guide-3-2-x.html',
    ug237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237.html',
    ug32: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-2-x/user-guide/cisco-catalyst-center-user-guide-3-2-x.html',
    admin237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/admin_guide/b_cisco_catalyst_center_admin_guide_237.html',
    pnpTshoot: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/pnp-troubleshooting.html',
    iseTech: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/b_reintegrate_cisco_ise_with_cisco_catalyst_center.html',
    ds237: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/nb-06-dna-center-data-sheet-cte-en.html',
    icap: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/guide-c07-744044.html',
    mfgProf: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated-profile-mfg-nonfabric.html',
    baseTshoot: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/b_cisco_dna_center_base_automation_services_troubleshooting_guide.html',
    devnet: 'https://developer.cisco.com/docs/dna-center/'
  };

  // =========================================================================
  // SUBCATEGORY 6: ASSURANCE FORENSICS & TELEMETRY (6 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_ASSUR, {
    id: 'catc-assurance-scores-green-during-outage',
    title: 'Assurance Health Scores (Network, Device, Client, App, Site) & Why "10/10 Green" Fails During Outages',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Interpret Catalyst Center Assurance 1-10 health weighting across Device/Client/Application/Site dimensions and explain exact scenarios where Assurance reports 10/10 green during a severe application outage.',
    tags: ['Assurance', 'Health Score', 'False Green', 'Application Health', 'KPI'],
    overview: 'Catalyst Center aggregates telemetry into intuitive **1–10 scores** (`Healthy 8–10`, `Fair/Degraded 4–7`, `Poor 1–3`) across Network, Device, Client, Site, and Application views. Yet one of the deadliest executive misconceptions is treating a green Assurance badge (`10/10`) as end-to-end SLA proof! **Assurance only measures what it observes within its managed telemetry scope**—external firewalls, DNS servers, MPLS provider blackholes, asymmetric routing, and non-monitored apps still drop production traffic while switch CPU and link interfaces stay 10/10 green.',
    keyConcepts: [
      { term: 'Five Score Domains (Device vs Client vs App vs Site vs Network)', detail: '**Device Health** scores CPU/memory/temp/links. **Client Health** scores wired/wireless onboarding (EAP/DHCP/DNS latency) and RSSI/SNR. **App Health** relies on AVC/NetFlow exporter telemetry on enabled switches/routers. **Site & Network Health** average child rollups.' },
      { term: 'Six Classic "Assurance Green During Outage" Scenarios', detail: '(1) External NGFW/cloud WAF dropped HTTPS TCP/443 silently; (2) Upstream Core DNS server failed outside switch NetFlow visibility; (3) Asymmetric routing dropped SYN/ACK state on firewall; (4) Plant MES/ERP app port crashed at OS layer while L2/L3 network remained healthy; (5) BGP prefix withdrawn at ISP PE upstream; (6) Telemetry exporter blocked so stale cached score persists briefly before graying out!' },
      { term: 'Assurance Limitations & Synthetic Probes (ThousandEyes / Sensors)', detail: 'Passive switch metrics cannot verify end-to-end synthetic HTTP/TCP completion; combine Assurance Device/Client scores with active Cisco Catalyst 9000 ThousandEyes agents or Wireless Sensors (Aironet 1800s/active sensors) for true app path observability.' }
    ],
    architectureDetails: [
      'Weighted aggregation blind spots: On a 50-switch site, 1 critical single-homed OT firewall uplink flaking or dropping micro-bursts can leave overall Site Health `98% / 9` because 49 access switches score `10/10`—never rely purely on site averages; inspect P1/P2 Issues & Top N drops!',
      'Customizing Health KPI thresholds: Default Catalyst Center CPU/memory/RF client thresholds may be too noisy in high-density factories; customize per-KPI weights cleanly in `Assurance Settings` rather than ignoring noisy red dashboards.',
      'Precondition & Risk Warning: Never clear a P1 application outage ticket purely by glancing at green Catalyst Center Network Health; corroborate with Path Trace, firewall traffic logs, DNS queries, and server sockets.',
      'Deterministic Rollback: Threshold customizations in Assurance Settings can be reset to Cisco factory defaults independently with zero device config impact.'
    ],
    cliConfigs: [
      {
        title: 'Correlating Green Device Health Against End-to-End Drop Reality (IOS-XE + Firewall)',
        platform: 'Cisco IOS-XE 17.12+ & Assurance Path Trace Boundary Check',
        code: `! Switch Assurance sees CPU 14%, Mem 42%, Link Up -> Score = 10/10!
! Yet ERP client fails because Firewall/DNS/NAT upstream drops flow:
show ip route 198.51.100.50         ! Verify next-hop leaves toward FW, not blackholed!
show flow monitor DNA_MON cache     ! Inspect NetFlow TCP reset / zero return-bytes!
ping 198.51.100.50 source Vlan110   ! Test source-SVI L3 reachability!
! Next: check PAN-OS / FTD session table for SYN-only asymmetric drops!`
      },
      {
        title: 'Querying Degraded Issues Regardless of Site Average Score (REST API)',
        platform: 'Catalyst Center Assurance API (2.3.7.x / 3.x)',
        code: `# Query P1/P2 active issues directly rather than relying solely on aggregated site health:
GET /dna/intent/api/v1/issues?priority=P1&issueStatus=ACTIVE
GET /dna/intent/api/v1/device-health?health=POOR`
      }
    ],
    expected: 'Simulated evidence: Correlating `Assurance 9/10` switch scores against downstream firewall/DNS synthetic probes exposes packet drops outside Catalyst Center visibility cleanly.',
    comparisonTable: {
      title: 'Why Assurance Reports Green (`10/10`) During Outages',
      headers: ['Failure Layer', 'Switch Telemetry Sees', 'Why App Still Fails'],
      rows: [
        ['**External Firewall Policy / Asymmetric Routing**', 'Clean switch CPU/RAM & link up/up', 'SYN leaves switch port cleanly; firewall drops asymmetric return traffic silently'],
        ['**Upstream DNS / Auth / Backend DB Crash**', 'Ethernet/Wi-Fi RF healthy (`-58 dBm`)', 'Client associates & holds IP cleanly yet app resolves/connects to dead backend'],
        ['**ISP / WAN Provider BGP Blackhole**', 'Edge router physical SFP optical signal fine', 'ISP silently drops prefix beyond handoff; NetFlow sees outgoing SYNs only'],
        ['**Micro-burst Tail Drops (`< 300ms`)**', '5-minute average port utilization `< 20%`', 'Voice/PLC buffer queue tail-drops occur below polling window resolution']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Plant manager escalates total SAP/ERP web outage in `PL-S01-MFG`, while NOC points at green `10/10` Site Health in Catalyst Center',
        causes: ['Switch ports, PoE, CPU, and local APs are 100% healthy, yet upstream firewall IPS/SSL policy or WAN BGP route leak dropped SAP traffic beyond the Catalyst 9300/9500 boundary (`unmonitored datapath`).'],
        resolution: ['Never rely on switch health alone: run Catalyst Center **Path Trace**, check `show flow monitor` return traffic, verify DNS resolution (`nslookup`), and inspect firewall session logs (`test security-policy-match`).']
      },
      {
        symptom: 'Site Health drops abruptly to `4/10` every Monday 08:00 AM without packet drops',
        causes: ['Client Health component includes transient failed/roaming personal phones (`randomized MAC` probing) hitting default aggressive onboarding thresholds.'],
        resolution: ['Drill into Client Health failure reasons (`AAA`, `DHCP`, `Association`), separate IoT/guest noise from Corporate SSIDs, and tune Assurance health threshold weights properly.']
      }
    ],
    interviewQA: [
      { q: 'Why can Catalyst Center Assurance report `10/10` green Infrastructure Health during a critical business application outage?', a: 'B1-B2: Assurance watches switches and Wi-Fi links, not external firewalls, ISPs, DNS, or application servers. Senior Detail: Device and Client health measure switch CPU/interfaces, EAP/DHCP onboarding, and RF SNR inside Cisco’s telemetry domain. External NGFW policy blocks, asymmetric firewall routing drops, ISP BGP blackholes, expired backend TLS certs, and crashed servers all leave switch interfaces 10/10 green unless synthetic ThousandEyes / E2E monitors catch them.', difficulty: 'Principal' },
      { q: 'How can 1 critical uplink problem hide inside a Site Health score of `9/10` (`97%`)?', a: 'Site Health averages dozens of healthy access switches against one degraded distribution or firewall uplink—masking localized blast radius unless you inspect active P1/P2 Issues directly.', difficulty: 'Senior' },
      { q: 'What is the operational difference between passive Assurance AVC/NetFlow telemetry and Catalyst 9000 ThousandEyes integration?', a: 'Passive NetFlow sees traffic volume and reset flags locally on switches; embedded ThousandEyes agents execute active synthetic HTTP/DNS/BGP path probes testing external cloud, SaaS, and WAN hops outside controller control.', difficulty: 'Senior' },
      { q: 'When a manufacturing site complains of intermittent VoIP stutter while Catalyst Center reports `20%` average port utilization, why might Assurance miss it?', a: 'Sub-second switch ASIC buffer micro-bursts tail-drop packets inside millisecond timescales averaged cleanly across standard 5-minute polling intervals (`show platform hardware fed active qos queue stats` catches true tail-drops).', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Separate Infrastructure Health From End-to-End Application Reachability',
      objectives: ['Offline `issues` & `device-health` JSON fixtures'],
      steps: [
        'Compare `site-health` aggregated percentages vs individual P1 issues.',
        'Trace a synthetic ERP outage step-by-step where LAN Health is 10/10 while firewall/DNS causes application timeout.',
        'Identify where `verify` commands (`show flow monitor`, `show platform hardware fed ... qos`) close blind spots.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Assurance User Guide, Release 2.3.7.x', url: REFS.assur237 },
      { label: 'Cisco Catalyst Assurance User Guide, Release 3.2.x', url: REFS.assur32 }
    ]
  });

  addTopic(cisco, CAT, SUB_ASSUR, {
    id: 'catc-telemetry-pipelines-missing-data-triage',
    title: 'Telemetry Architecture (SNMP/Syslog/NetFlow/gRPC MDT/IPDT) & "No Data" Triage',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Trace all 5 Catalyst Center telemetry ingestion channels (SNMP traps, Syslog, IPFIX NetFlow, gRPC Model-Driven Telemetry, and ISE pxGrid) and systematically diagnose grey/stale "No Data" widgets.',
    tags: ['Telemetry', 'No Data', 'gRPC MDT', 'NetFlow', 'Syslog', 'SNMP', 'IPDT'],
    overview: 'Assurance charts turn gray (`No Data`) despite switches showing **Reachable + Managed** whenever one or more pushed telemetry exporters silently drop traffic. Unlike Inventory discovery (controller-initiated SNMP/SSH pulls), Assurance relies on **switch-initiated outbound pushes** over UDP/TCP toward Catalyst Center’s Enterprise VIP—meaning ACLs, reverse routing, `ip device tracking` (IPDT), NTP drift, and exporter VRF mismatches break Assurance invisibly!',
    keyConcepts: [
      { term: 'Five Outbound Switch-to-Controller Telemetry Streams', detail: '(1) **SNMP Traps** (`UDP/162`) for link/state faults; (2) **Syslog** (`UDP/514` or TCP) for switch/WLC onboarding events; (3) **NetFlow/AVC** (`UDP/6007` or `9995`) for app/TCP latency metrics; (4) **gRPC Dial-Out MDT** (`TCP/25103` / configured receiver) for fast KPI counters; (5) **ISE pxGrid** (`TCP/8910`) for 802.1X identity context.' },
      { term: 'Switch Source Interface & VRF Binding Traps', detail: 'If a switch runs `Mgmt-vrf` for Loopback0/Management yet NetFlow/Syslog exporters lack `source Loopback0` or `vrf Mgmt-vrf`, telemetry leaves out the wrong routing table or wrong source IP and gets dropped by Catalyst Center’s collector whitelist!' },
      { term: 'IP Device Tracking (IPDT) / SISF Dependency for Wired Clients', detail: 'Without IOS-XE `device-tracking` (`IPDT`), wired endpoints stay invisible or show missing IP addresses in Client 360 even when SNMP/Syslog work cleanly!' }
    ],
    architectureDetails: [
      'Watch NetFlow ASIC memory impact on legacy/small platforms: Enabling heavy Full NetFlow / Encrypted Traffic Analytics across every access edge port can exhaust TCAM/flow caches; follow official Catalyst Center Telemetry Profiles matching switch hardware family.',
      'Precondition & Risk Warning: Enabling `device-tracking` aggressively without proper `device-tracking policy` (max bindings per port, reachable switchport safeguards) historically triggered IP conflicts during Windows duplicate-IP probes unless IOS-XE SISF defaults (`tracking auto-source` / `device-tracking`) are validated cleanly!',
      'Deterministic Rollback: Toggle problematic Site Telemetry NetFlow exporters off in `Design > Network Settings > Telemetry` and re-provision target switches cleanly, or strip faulty `flow monitor` statements per interface.'
    ],
    cliConfigs: [
      {
        title: 'Diagnosing Missing Assurance Telemetry on Catalyst 9300/9800 (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `! 1. Confirm telemetry receiver connection ESTABLISHED (gRPC MDT)
show telemetry ietf subscription all
show telemetry internal connection

! 2. Confirm NetFlow exporter source IP, port & packets sent (not stuck at 0!)
show flow exporter DNA_FLOW_EXP statistics

! 3. Confirm Syslog host, source-interface & SNMP traps
show logging | include Trap logging|logging host
show snmp trap

! 4. Confirm wired endpoint tracking (IPDT/SISF) & clock sync
show device-tracking database
show ntp associations`
      },
      {
        title: 'Verify Collector Firewall Permits (Bidirectional Control + Inbound Telemetry)',
        platform: 'Enterprise Firewall Policy / Cisco Catalyst Center 2.3.7.x Audit',
        code: `# Direction: Managed Switches (10.240.0.0/16) -> Catalyst Center Enterprise VIP (10.255.10.50)
#   UDP/514  (Syslog)        UDP/162 (SNMP Traps)     UDP/6007 or 9995 (NetFlow IPFIX)
#   TCP/25103 (gRPC Dial-Out MDT — verify exact port in installed release Admin Guide!)
#   TCP/443  (PnP / Wireless Telemetry)               UDP/123 (Symmetric NTP sync!)`
      }
    ],
    expected: 'Simulated evidence: `show telemetry internal connection` and firewall ACL audit isolate dropped MDT gRPC/TLS/Syslog/SNMP trap flows toward Enterprise VIP `10.255.10.50` when devices appear `Managed` without metrics.',
    comparisonTable: {
      title: 'Telemetry Stream -> Missing Symptom -> Exact Check',
      headers: ['Broken Telemetry Feed', 'Assurance Symptom', 'Switch CLI Verification'],
      rows: [
        ['**gRPC MDT (`TCP`)**', 'Interface Rx/Tx & CPU time-series graphs show `No Data` gaps', '`show telemetry internal connection` (Look for `Active` vs `Connecting`)'],
        ['**Syslog / SNMP Traps**', 'Missing interface flap & client failure timelines', '`show logging` + verify `logging source-interface Loopback0`'],
        ['**NetFlow / AVC**', 'Application Health panel empty / 0 flows', '`show flow exporter ... statistics` + verify non-zero transmitted packets'],
        ['**ISE pxGrid (`TCP/8910`)**', 'Client 360 shows MAC/IP only without AD Username or SGT', 'Verify ISE pxGrid approval & Trustpool certs in System Settings'],
        ['**NTP Clock Skew (`>5s`)**', 'Telemetry arrives yet Client/Issue timelines show misaligned holes', '`show ntp associations` on both switch and cluster']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly provisioned Polish manufacturing site shows switches `Managed` yet Client 360 & Device KPI charts read `No Data` for 48 hours',
        causes: ['Data center firewall allowed controller-initiated outbound `SSH/SNMP/NETCONF` (`DC -> Plant`), yet blocked switch-initiated **inbound telemetry** (`Plant -> DC VIP UDP/514, 162, 6007, TCP/25103`).'],
        resolution: ['Permit inbound UDP/TCP telemetry destinations from `10.240.0.0/16` toward Enterprise VIP `10.255.10.50`, confirm `show telemetry internal connection` flips to `Active`, and verify charts populate within 10 minutes.']
      },
      {
        symptom: 'Wired laptops appear on Catalyst 9300 Inventory ports by MAC address, yet `Client 360` lacks IP addresses',
        causes: ['IOS-XE `device-tracking` (`IPDT/SISF`) policy was disabled or missing on access trunks/ports so switch never learned/exported client IP bindings.'],
        resolution: ['Apply validated `device-tracking attach-policy` via Catalyst Center Site Provisioning (configuring trust on uplink trunks so binding table scales safely).']
      }
    ],
    interviewQA: [
      { q: 'Why does a Catalyst switch often pass `Reachable` & `Managed` in Inventory while Catalyst Center Assurance shows blank `No Data` charts?', a: 'B1-B2: Discovery connects FROM controller TO switch, while Telemetry connects FROM switch BACK to controller, so firewalls or source-interface mismatches block the return telemetry stream. Senior Detail: Inventory polls originate from Catalyst Center (`VIP -> Switch`), whereas Assurance relies on switch-initiated Syslog, SNMP traps, NetFlow, and gRPC MDT pushes back toward the Enterprise VIP. Unpermitted return firewall rules, wrong `logging source-interface`, VRF mismatch, or >5s NTP skew drop telemetry silently.', difficulty: 'Principal' },
      { q: 'Why is `logging source-interface Loopback0` (matching the managed IP) critical for Catalyst Center Syslog correlation?', a: 'Assurance matches incoming syslog packets by source IP against the known `managementIpAddress` in inventory; if syslogs source from a dynamic transit `/31` IP, Catalyst Center may fail correlating the event to the device UUID.', difficulty: 'Senior' },
      { q: 'What breaks specifically inside Client 360 if `ISE pxGrid` disconnects while switch Syslog/MDT keeps working?', a: 'Catalyst Center loses real-time authenticated username (`sAMAccountName`), AD group, posture status, and TrustSec SGT enrichment—showing raw MAC/IP without identity context.', difficulty: 'Senior' },
      { q: 'What switch-side feature is mandatory to report wired client IP addresses accurately to Catalyst Center Assurance?', a: 'IOS-XE **IP Device Tracking (IPDT / SISF)** (`device-tracking`) tracks client IP-to-MAC bindings cleanly on access ports while trusting uplinks (`trusted port`) to protect CAM/binding tables.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Debug Telemetry `No Data` Using Exporter & Internal Connection Logs',
      objectives: ['IOS-XE CLI reference commands', 'Firewall Enterprise VIP matrix'],
      steps: [
        'Inspect `show telemetry internal connection` & `show flow exporter statistics` output markers.',
        'Cross-check directional firewall flows (`Controller->Switch` vs `Switch->Controller VIP`).',
        'Verify `device-tracking` uplink trust requirement preventing false binding exhaustion.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Assurance User Guide, Release 2.3.7.x', url: REFS.assur237 },
      { label: 'Catalyst Center Base Automation Services Troubleshooting Guide', url: REFS.baseTshoot }
    ]
  });

  addTopic(cisco, CAT, SUB_ASSUR, {
    id: 'catc-assurance-onboarding-ise-dhcp-dns-correlation',
    title: 'Client Onboarding Root-Cause Correlation Across Catalyst Center, ISE, DHCP, DNS & Wireless',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Diagnose client onboarding failures systematically across all 4 sequential phases (**L1/Wireless Assoc -> L2 802.1X ISE EAP -> L3 DHCP DORA -> DNS Resolution**) inside Client 360.',
    tags: ['Client Onboarding', 'Client 360', 'ISE', 'DHCP', 'DNS', 'Root Cause'],
    overview: 'When an operator opens a ticket saying "Wi-Fi / Ethernet won’t connect on Plant Floor 2", Junior engineers blame "the network". Catalyst Center Assurance **Client 360** breaks every client session cleanly into deterministic time-series stages: **(1) Association / Link Up**, **(2) Authentication (ISE 802.1X / MAB via pxGrid)**, **(3) IP Addressing (DHCP Discover/Offer/Request/ACK & NAK latencies)**, and **(4) Reachability / DNS Latency**. Correlating controller event timelines alongside IOS-XE and ISE logs separates ISE cert rejections from exhausted DHCP scopes in under 2 minutes.',
    keyConcepts: [
      { term: 'Four-Phase Onboarding Failure Pinpointing', detail: '**Phase 1 (Association/Auth Failure)** points to RF, PMK/PSK, or EAP/ISE (`Access-Reject` / cert EKU / timeout). **Phase 2 (Auth Succeeded -> DHCP Timed Out / NAK)** proves ISE passed (`Vlan=110`), yet helper-address, DHCP Snooping untrusted trunk, or exhausted DHCP scope dropped the lease! **Phase 3 (IP Assigned -> DNS High Latency / NXDOMAIN)** isolates DNS/AD outage.' },
      { term: 'Why Correlation Between Catalyst Center & ISE Saves Triage Time', detail: 'When pxGrid connects, Client 360 displays the exact Cisco ISE **Auth Failure Reason** (`EAP-TLS client cert expired`, `Unknown CA`, `MAB not found`) right on the client timeline—preventing pointless AP reboots or switch VLAN edits!' },
      { term: 'Client Telemetry vs Switch Enforcement Reality', detail: 'Assurance reports historical onboarding failure events within ~15–60 seconds; confirm live switch port state (`show authentication sessions int ... details` and `show ip dhcp snooping binding`) before changing port templates.' }
    ],
    architectureDetails: [
      'Classic DHCP-after-ISE trap: If ISE returns a Dynamic VLAN assignment (`Tunnel-Private-Group-ID = 140`) yet `VLAN 140` was **never created on the access switch** (`vlan 140`) OR lacks `ip helper-address` on its SVI, ISE logs show bright green `Access-Accept` while Assurance Client 360 traps the client permanently in **`DHCP Timeout`**!',
      'DNS correlation limitation: If wireless clients reach internal IP addresses smoothly while corporate apps fail due to Split-DNS `NXDOMAIN`, Client 360’s DNS Response Latency chart highlights spike/error codes across the exact time window.',
      'Precondition & Risk Warning: Never reboot a Catalyst 9800 WLC or clear global DHCP bindings when Assurance points to localized VLAN/helper/ISE failures on one floor—you impact thousands of healthy sessions.',
      'Deterministic Rollback: Revert temporary DHCP debug/relay changes (`no ip helper-address ...`) or switch IBNS policy edits immediately if Client 360 failure rates jump higher post-change.'
    ],
    cliConfigs: [
      {
        title: 'Cross-Layer CLI Verification When Assurance Flags DHCP Timeout Post-ISE Pass',
        platform: 'Cisco IOS-XE 17.12/17.15 (Access & Distribution Switches)',
        code: `! 1. Confirm ISE returned expected Dynamic VLAN / dACL on the access port:
show authentication sessions interface GigabitEthernet1/0/18 details

! 2. Confirm that assigned VLAN actually exists locally AND on uplink trunk!
show vlan id 140
show interfaces trunk | include Po1|140

! 3. Confirm DHCP Snooping trusts ONLY the real uplink Port-channel & check Option 82:
show ip dhcp snooping
show ip dhcp snooping statistics

! 4. Confirm Distribution SVI carries active DHCP helper-address toward valid server:
show running-config interface Vlan140 | include helper-address|ip address`
      },
      {
        title: 'Client Onboarding Phase Isolation Logic (Assurance Triage Standard)',
        platform: 'Cisco Catalyst Center 2.3.7.x / ISE 3.3+ NOC Playbook',
        code: `IF Stage == "Association": Inspect WLC RRM/SNR/Max-Clients/PMF/802.11r FT compatibility
IF Stage == "AAA / 802.1X": Check ISE Live Logs + cert chain/EKU + PSN UDP/1812 reachability
IF Stage == "DHCP":       Verify Switch VLAN exists + SVI helper-address + DHCP scope free IPs + DAI/Snooping trust
IF Stage == "DNS":        Test internal/split DNS servers & UDP/53 ACLs from client VLAN SVI`
      }
    ],
    expected: 'Simulated evidence: Correlating ISE Live Logs (`Access-Accept` ok) with `show ip dhcp snooping statistics` / relay counters isolates DHCP IP exhaustion vs ISE rejection vs DNS timeout during onboarding.',
    comparisonTable: {
      title: 'Client 360 Failure Signature -> True Root Cause',
      headers: ['Assurance Client 360 Timeline Signal', 'False Assumption', 'Actual Engineering Root Cause'],
      rows: [
        ['Association OK -> `AAA Timeout`', 'User typed wrong password', 'Switch-to-ISE PSN RADIUS `UDP/1812` blocked or NAD shared secret mismatch'],
        ['AAA Succeeded -> `DHCP Discover No Offer`', 'DHCP Server crashed globally', 'Assigned `VLAN 140` missing on switch, or DHCP Snooping blocked untrusted trunk!'],
        ['AAA Succeeded -> `DHCP NAK` Loop', 'Faulty client OS', 'Rogue DHCP or mismatched helper relay after roaming across subnets'],
        ['DHCP OK (`10.101.10.55`) -> `DNS Timeout`', 'Wi-Fi AP broken', 'DNS server unreachable from client VRF or UDP/53 blocked by branch firewall']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All laptops at `DE-S07-RND` pass Cisco ISE `Access-Accept` (Dynamic VLAN `120`), yet Client 360 turns red showing `DHCP Timeout` across 100% of users',
        causes: ['Switch provisioning deployed IBNS 2.0 policy assigning `VLAN 120`, yet `vlan 120` wasn’t created on access switches (or `VLAN 120` was omitted from uplink `switchport trunk allowed vlan` / distribution SVI lacked `ip helper-address`).'],
        resolution: ['Create `vlan 120` across access stack, allow `120` on uplink trunks, verify `ip helper-address` on Dist SVI, and monitor Client 360 flip to `10/10`.']
      },
      {
        symptom: 'Industrial handheld scanners disconnect every 60 minutes with `Client Onboarding -> AAA Rejection` after Wi-Fi security audit',
        causes: ['Audit turned off legacy protocol or enforced `EAP-TLS` without pushing updated client PKI certificate profile onto Zebra/Honeywell OT scanners.'],
        resolution: ['Correlate Client 360 failure reason with ISE MnT log code, verify OT scanner certificate enrollment/profile, and preserve isolated OT policy cleanly.']
      }
    ],
    interviewQA: [
      { q: 'Client 360 in Catalyst Center shows an endpoint passed 802.1X Authentication cleanly yet sits stuck at `DHCP Timeout`. What are your top 4 checks?', a: 'B1-B2: Check if the assigned VLAN exists, trunk carries it, DHCP Snooping trusts the uplink, and the DHCP scope still has free IPs. Senior Detail: Verify: (1) Dynamic VLAN returned by ISE actually exists on the access switch (`show vlan id`), (2) that VLAN is permitted on uplink trunks (`show int trunk`), (3) Distribution SVI has reachable `ip helper-address` and unexhausted DHCP pool, and (4) `ip dhcp snooping trust` is configured on the uplink so DHCP Offers aren’t dropped!', difficulty: 'Principal' },
      { q: 'Why does Catalyst Center Assurance require ISE pxGrid integration to maximize client onboarding root-cause visibility?', a: 'Without pxGrid, Catalyst Center sees only raw EAP/RADIUS timeouts from switch/WLC syslogs. With pxGrid, Assurance ingests granular ISE Live Auth failure codes, identity groups, and SGT policies directly into Client 360.', difficulty: 'Senior' },
      { q: 'How does Assurance distinguish an RF/Association drop from a DHCP failure during initial wireless connection?', a: 'Assurance tracks stateful 802.11 Association, 4-way handshake / EAPoL exchange, and DHCP DORA frames sequentially; failing before DHCP Discover isolates Association/AAA, whereas failing after `DHCP Discover` proves L2 wireless association and 802.1X succeeded.', difficulty: 'Senior' },
      { q: 'What causes a burst of `DHCP NAK` events in Client 360 specifically when users walk between two building floors?', a: 'Subnet mismatch across Layer 3 VLAN boundaries when roaming (client attempts renewing prior subnet IP on new VLAN before switching scope, or stale Fast Transition / FlexConnect VLAN mapping).', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Correlate Simulated Onboarding Faults (ISE vs DHCP vs DNS)',
      objectives: ['Offline Client 360 timeline scenarios in `#/academy/tshoot` (Incidents #12–#13)'],
      steps: [
        'Inspect synthetic onboarding telemetry timestamps across `Association -> AAA -> DHCP -> DNS`.',
        'Run the 4 CLI commands separating `Access-Accept + missing VLAN` from `RADIUS timeout`.',
        'Verify deterministic fix without rebooting healthy APs.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Assurance User Guide, Release 2.3.7.x', url: REFS.assur237 },
      { label: 'Cisco Catalyst Assurance User Guide, Release 3.2.x', url: REFS.assur32 }
    ]
  });

  addTopic(cisco, CAT, SUB_ASSUR, {
    id: 'catc-assurance-wireless-roaming-icap-sensors',
    title: 'Wireless Assurance Deep Dive: Roaming Analytics, RF Interference, Intelligent Capture (iCAP) & Sensors',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Isolate sticky clients, 802.11r/v/k roaming drops, co-channel RF interference, and non-Wi-Fi bursts remotely using Catalyst Center Event Timelines, Intelligent Capture (iCAP), and active Wi-Fi Sensors.',
    tags: ['Wireless Assurance', 'Roaming', 'Intelligent Capture', 'iCAP', 'Sensors', 'RF'],
    overview: 'Note our module scope: full C9800 RF/tag mastery belongs to its dedicated wireless track, while here we focus strictly on how **Catalyst Center Assurance** visualizes and isolates wireless failures remotely across 2,000 APs! Key capabilities include Client **Event Timelines** (showing roaming AP hops & latency spikes in milliseconds), **Intelligent Capture (iCAP)** (streaming 802.11 management/data frames straight from supported Cisco APs without walking the factory floor with Wireshark!), and dedicated **Wi-Fi Assurance Sensors**.',
    keyConcepts: [
      { term: 'Intelligent Capture (iCAP) Anomaly vs Scheduled Capture', detail: 'Supported AP models (`C9120`/`C9130`/`CW9166` etc. per Compatibility Matrix) automatically capture over-the-air onboarding/roaming failures (`Anomaly Capture`) or run live client packet streams (`Scheduled/Live Data Capture`) straight into Catalyst Center PCAP downloads!' },
      { term: 'Client Roaming Timeline & Sticky-Client Telemetry', detail: 'Assurance plots exact RSSI (`-78 dBm` cliff), SNR (`<15 dB`), Channel Utilization, Co-Channel Interference, and inter-AP handoff timings (`802.11r` Fast Transition vs full slow EAP re-auth) whenever a mobile AGV robot drops packets.' },
      { term: 'Active Wireless Sensors vs Passive AP Telemetry', detail: 'Dedicated Cisco sensors simulate actual enterprise client logins (`802.1X`, `DHCP`, `DNS`, `HTTPS/Webex`) continuously—catching silent authentication/DHCP degradation across warehouses *before* morning shift workers arrive!' }
    ],
    architectureDetails: [
      'Hardware support dependency for iCAP: Full Data Packet Capture & Spectrum Capture inside iCAP require specific Cisco AP families (`C9100`/`CW` Wave 2+ as documented in Cisco Intelligent Capture Guide); older Wave 1 APs lack full iCAP offload—always check matrix before assuming iCAP works everywhere!',
      'iCAP concurrency & AP radio overhead: Running full **Data Packet Capture** streams heavy frames over CAPWAP/data paths toward Catalyst Center; keep data captures strictly scoped to `1–5` suspect client MACs and short durations so production wireless throughput isn’t degraded.',
      'Precondition & Risk Warning: NEVER extrapolate healthy daytime office Sensor tests as uniform RF coverage inside a steel-racked cold storage aisle (`WHS`) where forklift scanners roam behind metal racking blocking 5/6 GHz.',
      'Deterministic Rollback: Stop live iCAP client subscriptions immediately after exporting `.pcap` (`Scheduled Capture -> Stop`) so AP offload buffers return to normal forwarding.'
    ],
    cliConfigs: [
      {
        title: 'Correlating Catalyst Center Roaming Anomaly With C9800 / AP Telemetry (IOS-XE)',
        platform: 'Cisco Catalyst 9800 WLC IOS-XE 17.12 / 17.15',
        code: `! Inspect live client roam state & 802.11k/v/r fast transition counters on WLC:
show wireless client mac-address aabb.cc11.2233 detail | include State|AP Name|RSSI|SNR|FT|802.11
show wireless client mac-address aabb.cc11.2233 mobility history
show ap name PL-S01-AP12 auto-rf dot11 5ghz | include Channel|Load|Interference`
      },
      {
        title: 'Remote Client Triage Flow via Catalyst Center Wireless Assurance',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Wireless Assurance Workflow',
        code: `# 1. Client 360 -> Filter timeline window to exact forklift/laptop drop minute
# 2. Check RF panel: Look for RSSI < -75 dBm, SNR < 15 dB, or Ch Util > 60%
# 3. Check Event Viewer: Look for "AAA Failure on Roam" vs "802.11 Deauth Reason Code"
# 4. Enable iCAP Anomaly/Onboarding Capture on target APs -> Download .pcap -> Inspect 4-way handshake / EAPoL!`
      }
    ],
    expected: 'Simulated evidence: Client 360 timeline + `show wireless client ... mobility history` + scoped `iCAP` `.pcap` exports isolate `802.11r` roam drops and `-78 dBm` RSSI cliffs without walking factory aisles.',
    comparisonTable: {
      title: 'Catalyst Center Remote Wireless Tools vs Field Visit',
      headers: ['Assurance Feature', 'What It Captures', 'Key Platform Prerequisite'],
      rows: [
        ['**Client 360 Roaming Timeline**', 'RSSI/SNR curves, AP transitions, deauth codes', 'C9800 WLC + Assurance telemetry streaming'],
        ['**iCAP (Anomaly / Data Capture)**', 'Over-the-air 802.11 mgmt/EAP/data `.pcap` remotely', 'Supported AP models (`C91xx`/`CW91xx`) + iCAP enabled in Assurance'],
        ['**RF & CleanAir Spectrum Analytics**', 'Non-Wi-Fi radar/BT/microwave bursts & Co-Channel load', 'CleanAir-enabled AP radios streaming spectrum feed'],
        ['**Active Wireless Sensors**', '24x7 synthetic client Onboarding/App test SLA', 'Dedicated sensor AP/hardware assigned to building floor']
      ]
    },
    troubleshooting: [
      {
        symptom: 'AGV logistics robots drop TCP ERP sessions walking between Plant Bay 3 and Bay 4 while Assurance shows green overall RF health',
        causes: ['Sticky client holds weak `-82 dBm` signal on Bay 3 AP instead of roaming, OR 802.11r FT/OKC failure forces slow full EAP-TLS re-auth (`>1.2s` voice/TCP drop) across AP handoffs.'],
        resolution: ['Open Client 360 Roam timeline + trigger iCAP Onboarding capture, confirm `802.11` Reassociation/EAP frame gap, adjust minimum Tx data rates / RRM coverage thresholds cleanly, and validate FT handshake behavior with AGV NIC vendor.']
      },
      {
        symptom: 'Engineer attempts enabling Intelligent Capture (iCAP) Data Capture on an older warehouse AP fleet and toggle fails',
        causes: ['Legacy AP model lacks hardware support for full iCAP Data Capture OR WLC/AP IOS-XE version falls below minimum iCAP requirement in Intelligent Capture guide.'],
        resolution: ['Verify exact AP model compatibility per Cisco Intelligent Capture Deployment Guide; fall back to `radioactive-trace` (`debug wireless mac`) on Catalyst 9800 WLC cleanly.']
      }
    ],
    interviewQA: [
      { q: 'How does Catalyst Center Intelligent Capture (iCAP) solve wireless intermittent drops across remote factories without sending an engineer with an air-capture dongle?', a: 'B1-B2: Supported APs remotely record Wi-Fi over-the-air frames right to Catalyst Center when an error happens or on demand. Senior Detail: On compatible C9100/CW91xx APs, iCAP streams management, EAPoL/4-way handshake, and client data frames directly into Catalyst Center Anomaly/Scheduled `.pcap` captures—revealing exact 802.11 deauth reasons, slow roams, or retries remotely.', difficulty: 'Senior' },
      { q: 'Why does having active Wireless Sensors catch morning plant outages earlier than passive client telemetry?', a: 'Overnight when shift workers are away, passive client metrics drop to zero; active Sensors continuously simulate synthetic 802.1X, DHCP, DNS, and app probes, alerting NOC before 06:00 AM shift start.', difficulty: 'Senior' },
      { q: 'What separates a bad RF interference failure from an 802.11r/AAA roaming failure inside Client 360 Event Timelines?', a: 'RF issues display degraded RSSI (`<-75 dBm`), low SNR, high channel utilization, or non-Wi-Fi interference spikes prior to drop, whereas AAA/roaming bugs show clean `-55 dBm` signal followed immediately by reassociation timeouts or EAP failure codes.', difficulty: 'Principal' },
      { q: 'Why should iCAP Full Data Packet Capture be restricted narrowly by target MAC and duration?', a: 'Exporting full payload Wi-Fi traffic across CAPWAP increases AP CPU/backhaul load; limit Data Capture strictly to targeted reproducing client MACs cleanly.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Interpret Client 360 Roaming Timeline & Compare iCAP vs WLC `ra-trace`',
      objectives: ['Offline Client 360 Roaming scenario fixture (`TSHOOT_SIM_SCENARIOS`)'],
      steps: [
        'Inspect synthetic AP roam RSSI vs EAP timeout markers.',
        'Check AP model support boundaries inside Cisco Intelligent Capture Deployment Guide.',
        'Verify clean capture stop / deactivation procedures.'
      ]
    },
    references: [
      { label: 'Cisco Intelligent Capture Deployment Guide', url: REFS.icap },
      { label: 'Cisco Catalyst Assurance User Guide, Release 3.2.x', url: REFS.assur32 }
    ]
  });

  addTopic(cisco, CAT, SUB_ASSUR, {
    id: 'catc-assurance-pathtrace-device360-power-env',
    title: 'Operational Forensics: Path Trace, Device 360, Command Runner & Power/Environmental/PoE Analytics',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Combine Catalyst Center Path Trace (with ACL/NAT/ECMP inspection), Device 360 hardware diagnostics, PoE exhaustion dashboards, and Command Runner without misinterpreting multi-path ECMP flows.',
    tags: ['Path Trace', 'Device 360', 'Command Runner', 'PoE Analytics', 'CPU', 'Environmental'],
    overview: 'Before logging into five switches one by one via SSH, Catalyst Center gives operators three high-speed triage surfaces: **Path Trace** (visualizes hop-by-hop L2/L3 interfaces, ACLs, NAT, and QoS statistics between source and destination IPs), **Device 360** (combines CPU/memory/temp/fan/PSU/PoE graphs alongside active interfaces and config diff history), and **PoE / Power Load Monitoring** (flags overloaded edge switches before adding security cameras or APs). Understanding Path Trace caveats—like ECMP hash unpredictability or firewall policy opacity—keeps operators sharp.',
    keyConcepts: [
      { term: 'Path Trace Operation & ECMP / Non-Cisco Boundary Limits', detail: 'Path Trace traces routing/ARP/MAC tables hop-by-hop across **Catalyst Center managed switches/routers**, highlighting ACL matches (`Access Control List` trace toggle) and QoS stats. Across ECMP equal-cost links or third-party firewalls (`PAN-OS`/`FortiGate`), Path Trace shows multiple possible hops or stops cleanly at the unknown hop.' },
      { term: 'Device 360 Hardware & Environmental Forensics', detail: 'Graphs historical CPU/memory leaks, PSU redundancy losses, chassis intake temperatures (vital in un-airconditioned plant cabinets!), fan RPM alerts, and interface CRC/output-drop timelines without scraping CLI archives manually.' },
      { term: 'PoE Capacity & Endpoint Draw Visibility', detail: 'Catalyst Center’s PoE Analytics tracks available PoE wattage per stack (`802.3af/at/bt` UPOE+), per-port draw, and switches nearing power overload across 2,000 switches cleanly.' }
    ],
    architectureDetails: [
      'Path Trace load & source ACL privilege warning: Running Path Trace with **ACL Trace / Interface Stats** invokes active control-plane queries across intermediate hops—avoid running tight continuous automated Path Trace loops every 10 seconds across Core SVLs!',
      'PoE Budget planning rule for dual-PSU failure: When Device 360 shows a 48-port switch drawing `950 W` across two `1100 W` PSUs in Redundant (`1+1`) mode, losing ONE PSU in a factory power blink can drop half the PoE cameras unless true N+1 PSU headroom is verified!',
      'Precondition & Risk Warning: Path Trace simulates forwarding based on current RIB/FIB/MAC state—it does NOT verify stateful return-path symmetry through third-party inline security appliances (`NGFW`/`ADC`).',
      'Deterministic Rollback: Diagnostic read-only tools (Path Trace, Device 360, Command Runner `show`) cause zero device configuration mutations.'
    ],
    cliConfigs: [
      {
        title: 'Validating Device 360 PoE, Environmental & CPU Findings via CLI (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12 / 17.15 (Catalyst 9300)',
        code: `! 1. Inspect exact remaining PoE wattage & StackPower budget
show power inline
show stack-power

! 2. Inspect chassis intake temperature, fans & PSU redundancy
show environment all | include Temp|PSU|FAN|BAD|FAULT

! 3. Cross-check Device 360 CPU / Memory spike causes
show processes cpu sorted | exclude 0.00
show processes memory platform sorted | head 20`
      },
      {
        title: 'Path Trace Intent Check Parameters (REST API / UI Conceptual Standard)',
        platform: 'Cisco Catalyst Center 2.3.7.x Path Trace Flow Analysis API',
        code: `# Execute Path Trace between plant PLC (10.101.140.25) and SCADA Server (10.200.50.10):
# POST /dna/intent/api/v1/flow-analysis
# {
#   "sourceIP": "10.101.140.25",
#   "destIP": "10.200.50.10",
#   "inclusions": ["INTERFACE-STATS", "QOS-STATS", "DEVICE-STATS"]
# }`
      }
    ],
    expected: 'Simulated evidence: Device 360 PoE/PSU/thermal checks (`show power inline`, `show environment all`) and Path Trace (`L2/L3 + ACL`) pinpoint exact hop drops while documenting Path Trace firewall boundaries.',
    comparisonTable: {
      title: 'Catalyst Center Operational Triage Surface Matrix',
      headers: ['Tool', 'Strengths', 'Critical Blind Spot / Limitation'],
      rows: [
        ['**Path Trace**', 'Rapidly reveals L2/L3 path, MTU/speed drops, Cisco ACL blocks', 'Cannot look inside non-Cisco firewalls; shows multiple paths on ECMP without packet hashing'],
        ['**Device 360**', 'Historical CPU/mem leaks, PoE draw, fan/temp spikes in plant IDF closets', 'Delayed 5-min rollups miss millisecond micro-burst buffer drops'],
        ['**Command Runner**', 'Safe fleet-wide read-only `show` capture over API/UI', 'Blocks `conf t`; relies on healthy VTY + SSH credentials']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Plant IDF closet Catalyst 9300 stops powering 4 new Wi-Fi 6E APs while Device 360 PSU icon looks green',
        causes: ['Switch carries dual PSUs yet StackPower / remaining PoE allocation ceiling (`show power inline`) exceeded per-switch allocation—or AP requires UPOE/802.3at while port negotiated lower power class without LLDP-MED.'],
        resolution: ['Inspect `show power inline`, upgrade PSU capacity or redistribute PoE load across stack, and verify LLDP is enabled globally (`lldp run`).']
      },
      {
        symptom: 'Path Trace stops cleanly at a blank "External Cloud / Unknown Node" right between Core C9606R and Data Center Server subnet',
        causes: ['Traffic crosses an inline Palo Alto / FortiGate NGFW unmanaged by Catalyst Center (so controller sees no CDP/LLDP/routing next hop beyond the firewall handoff).'],
        resolution: ['Use Path Trace to prove clean forwarding up to the firewall ingress interface, then pivot to firewall session/policy inspection at that exact zone boundary.']
      }
    ],
    interviewQA: [
      { q: 'Why does Catalyst Center Path Trace stop or show an opaque "Unknown Device" when tracing traffic across an enterprise firewall?', a: 'B1-B2: Path Trace only maps Cisco devices it manages and discovers. Senior Detail: Path Trace constructs forwarding graphs by querying routing, ARP, CAM, and ACL tables directly on Catalyst Center managed devices. Once traffic hits an external Palo Alto/FortiGate NGFW or MPLS provider PE outside controller inventory, trace resolution stops cleanly at that exit handoff.', difficulty: 'Senior' },
      { q: 'How does Catalyst Center PoE Analytics prevent unplanned plant outages when IoT/camera teams request adding 15 new PoE devices?', a: 'PoE dashboards display actual drawn wattage vs allocated vs redundant N+1 PSU reserves per switch/stack—exposing closets that appear healthy today yet would exceed single-PSU survivability if one PSU fails.', difficulty: 'Senior' },
      { q: 'Why does Device 360 Environmental telemetry matter specifically inside manufacturing plants compared to climate-controlled corporate offices?', a: 'Shop-floor IDF cabinets sit near furnaces, loading docks, or uncooled dust filters; Device 360 temperature/fan trends predict imminent thermal throttling or fan failures days before emergency shutdowns.', difficulty: 'Senior' },
      { q: 'Why can two consecutive Path Trace runs between the same endpoints display different intermediate Distribution hops?', a: 'Equal-Cost Multi-Path (`ECMP`) routing or LACP Port-Channels split flows across parallel links; Path Trace surfaces active L3 ECMP candidates unless an exact 5-tuple hash matches a single deterministic switch ASIC interface.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Interpret PoE N+1 Headroom & Cross-Boundary Path Trace Limits',
      objectives: ['`#/academy/cisco` PoE N+1 calculator & `show power inline` sample'],
      steps: [
        'Test dual 1100W PSU (`Redundant`) budget on `#/academy/cisco` PoE calculator cleanly.',
        'Trace a Path Trace diagram hitting an unmanaged firewall boundary and identify next diagnostic target.',
        'Review `show environment all` temperature & fan failure signatures.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Assurance User Guide, Release 2.3.7.x', url: REFS.assur237 },
      { label: 'Cisco Catalyst Center 2.3.7 Data Sheet (PoE & Path Trace)', url: REFS.ds237 }
    ]
  });

  addTopic(cisco, CAT, SUB_ASSUR, {
    id: 'catc-assurance-historical-trends-ai-baselining',
    title: 'Historical Telemetry Retention, AI Personalized Baselining, Anomaly Detection & Capacity Trends',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Leverage 14-day to 90-day Assurance trend baselines and AI Network Analytics to isolate gradual RF degradation, memory leaks, and transient endpoint capacity growth without alert fatigue.',
    tags: ['AI Analytics', 'Baselining', 'Data Retention', 'Trend Analysis', 'Transient Endpoints'],
    overview: 'Real-time red alerts only catch acute failures; **slow chronic degradations** (a gradual IOS-XE memory leak climbing 1% daily over 3 weeks, a neighboring factory AP pushing channel utilization steadily up, or transient guest/IoT devices hitting appliance retention limits) require **historical trend baselining**. Catalyst Center’s **AI Network Analytics** computes per-site dynamic upper/lower tolerance envelopes instead of brittle static thresholds—while enforcing explicit **14-day transient endpoint** and time-series retention boundaries.',
    keyConcepts: [
      { term: 'AI Personalized Baselining vs Static Thresholds', detail: 'A busy warehouse hitting 45% 5 GHz channel utilization during shift overlap is normal for *that building* while 45% at 03:00 AM Sunday is abnormal. AI Analytics builds peer-and-history comparative baselines reducing false-positive noise.' },
      { term: 'Concurrent vs 14-Day Transient Endpoint Scale Accounting', detail: 'Per Cisco Data Sheets, appliances have separate **Concurrent** (`25k` Standard / `40k` `-L`) and **14-Day Transient** (`75k` / `120k`) caps! High-turnover retail, stadium, or delivery yards where thousands of temporary trucks/BYOD phones hit Wi-Fi daily hit the *transient* ceiling first!' },
      { term: 'Time-Series Retention & Assurance Storage Headroom', detail: 'Assurance writes dense telemetry continuously into appliance SSDs/NVMe; monitoring `/data` disk usage and purging stale retired sites prevents Assurance ingestion stalls.' }
    ],
    architectureDetails: [
      'Slow memory leak detection pattern: Correlate `show processes memory` CLI captures via Command Runner whenever Assurance Device Health trend lines cross steady multi-week upward slopes (`>= 75%` steady state).',
      'Data migration / upgrade retention caveat: During major appliance replacements or backup restorations without full NFS Assurance snapshots, historical analytics beyond short windows may reset unless full Assurance Backup restores.',
      'Precondition & Risk Warning: Do NOT ignore steadily rising transient endpoint counts (`near 75,000` on `DN3-HW-APL` / `VA`)—silent telemetry drops and truncated Client 360 history occur when endpoint tables saturate appliance retention caps.',
      'Deterministic Rollback: AI Analytics cloud insights are read-only telemetry analysis; disconnecting optional cloud AI connectors pauses anomaly enrichment immediately with zero LAN impact.'
    ],
    cliConfigs: [
      {
        title: 'Python Device Health Trend Slope Detector (Linear Regression Check)',
        platform: 'Python 3.11+ Assurance Trend Analyzer Concept',
        code: `def detect_monotonic_climb(samples: list[float], threshold_pct: float = 80.0) -> bool:
    if len(samples) < 4:
        return False
    rising_steps = sum(1 for a, b in zip(samples, samples[1:]) if b > a)
    return (rising_steps >= len(samples) - 2) and (samples[-1] >= threshold_pct)

print("Leak detected:", detect_monotonic_climb([61.0, 66.5, 73.0, 82.4]))  # True!`
      },
      {
        title: 'IOS-XE Memory & Interface Trend Baseline Commands',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `show memory statistics
show processes memory sorted | head 15
show interfaces counters errors`
      }
    ],
    expected: 'Simulated evidence: Multi-week regression trend analyzer detects gradual TCAM/CPU/CRC creep (`trend_slope > threshold`) ahead of sudden switch brownouts.',
    comparisonTable: {
      title: 'Acute Alert vs Chronic Historical Trend Investigation',
      headers: ['Pattern', 'Best Tool', 'Actionable Outcome'],
      rows: [
        ['Steady 3-week switch memory climb (`60% -> 88%`)', 'Device 360 30-day Memory Trend + CLI', 'Catch IOS-XE memory leak CSC before unexpected reload crash'],
        ['Busy logistics gate cycling 8,000 transient truck devices/week', 'Client Scale Audit (`75k` 14-day cap)', 'Upgrade to `-L`/`-XL` or tune guest/probe retention cleanly'],
        ['Shift-change Wi-Fi retries at `06:00` every weekday', 'AI Analytics / Site Client Health Heatmap', 'Tune DCA/TPC & channel width ahead of next plant shift']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Switch unexpectedly reboots due to watchdog memory exhaustion every ~45 days while live NOC dashboards missed it',
        causes: ['Threshold alerts fired at `90%` minutes before crash; nobody tracked the slow linear `45% -> 85%` upward memory slope over weeks inside Assurance Device Health Trends.'],
        resolution: ['Run automated **Device Health Trend Analyzer** weekly flagging switches exhibiting continuous positive memory/CPU slopes >=75%, inspect `show processes memory sorted`, and schedule controlled IOS-XE SMU/patch upgrade.']
      },
      {
        symptom: 'Client 360 stops displaying historical data past 4 days despite 14-day retention settings',
        causes: ['High guest/MAB transient churn exceeded the Standard appliance `75,000` 14-day transient endpoint budget or disk storage throttled Assurance retention.'],
        resolution: ['Audit transient client counts (`randomized MACs`, guest yards) against appliance Data Sheet limits and size up to `-L`/`-XL` or mitigate rogue MAC probe floods.']
      }
    ],
    interviewQA: [
      { q: 'Why do Catalyst Center appliance sizing guides specify BOTH "Concurrent Endpoints" AND "Transient Endpoints over 14 Days"?', a: 'B1-B2: Many temporary devices come and go over two weeks, using history database space even if not online together. Senior Detail: A Standard `DN3-HW-APL` / Virtual Appliance supports `25,000` active concurrent clients yet caps at `75,000` transient endpoints over 14 days. Factories with rotating delivery fleets, guest portals, or randomized iOS/Android MAC rotation quickly hit the 75k history ceiling first.', difficulty: 'Principal' },
      { q: 'How does AI Personalized Baselining reduce alert fatigue across 50 diverse buildings?', a: 'Instead of firing identical alerts when RF utilization hits 40% everywhere, AI learns building-specific historical and peer norms so NOC acts on genuine anomalies rather than expected shift spikes.', difficulty: 'Senior' },
      { q: 'How would you use Assurance historical metrics or Python trend tools to prevent a memory-leak reload before an outage?', a: 'Sample daily memory utilization across 7–30 day rolling windows, detect sustained monotonic positive slope exceeding ~75–80%, isolate the leaking daemon (`show processes memory sorted`), and upgrade cleanly during planned maintenance.', difficulty: 'Senior' },
      { q: 'What happens to historical Assurance trend graphs if you rebuild a single-node appliance using only an Automation backup?', a: 'Automation backups store sites, configs, inventory intent, and SWIM metadata—NOT Assurance historical time-series databases (`NFS Assurance backup` required for telemetry history).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Run `detect_monotonic_climb()` & Inspect Transient Scale Ceilings',
      objectives: ['Offline trend dataset (`labs/catc-health-trend-analyzer/`)'],
      steps: [
        'Test `detect_monotonic_climb()` against stable noisy series vs genuine slow memory leak.',
        'Compare Concurrent vs Transient endpoint limits for a `DN3-HW-APL` vs `DN3-HW-APL-L`.',
        'Verify Automation vs Assurance NFS backup retention boundary.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center 2.3.7 Data Sheet (Transient Endpoint Limits)', url: REFS.ds237 },
      { label: 'Cisco Catalyst Assurance User Guide, Release 3.2.x', url: REFS.assur32 }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 7: PLUG & PLAY, TEMPLATES & COMPLIANCE (6 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_PNP_TPL, {
    id: 'catc-pnp-architecture-option43-sudi-platforms',
    title: 'Plug and Play (PnP) Architecture: DHCP Option 43, DNS `pnpserver`, SUDI X.509 & C9200/C9300/C9500 Flows',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Architect Zero-Touch PnP onboarding cleanly across C9200, C9300, and C9500 switches using Option 43 / DNS / Cloud Redirect, SUDI X.509 verification, and clean blank-switch boot prerequisites.',
    tags: ['Plug and Play', 'PnP', 'Option 43', 'SUDI', 'Day 0', 'Zero-Touch'],
    overview: '**Cisco Network Plug and Play (PnP)** eliminates manually pre-staging thousands of switches in central warehouses: ship factory-sealed switches straight to `PL-S01-MFG`, plug in an uplink, and PnP discovers Catalyst Center automatically. Yet real-world PnP stalls frequently because of three misunderstandings: **(1)** Option 43 ASCII string syntax (`5A1D;B2;K4;I<IP>;J80/443`), **(2)** pre-existing `startup-config` / `vlan.dat` preventing PnP agent startup, and **(3)** **C9200/C9300/C9500 platform interface & stack caveats** during Day-0 bootstrap!',
    keyConcepts: [
      { term: 'PnP Discovery Precedence (Option 43 -> DNS `pnpserver` -> Cloud Redirect)', detail: 'An unconfigured Catalyst boots DHCP client on VLAN 1 (or routed SVI/mgmt port where applicable), inspects **DHCP Option 43** (`5A1D;B2;K4;I<Enterprise_VIP>;J443` or `J80`), falls back to querying DNS **`pnpserver.<domain>`**, and finally queries Cisco PnP Connect (`devicehelper.cisco.com`) if internet reaches Cisco cloud.' },
      { term: 'SUDI X.509 Hardware Identity Verification', detail: 'Every Cisco Catalyst hardware platform ships with a tamper-resistant **Secure Unique Device Identifier (SUDI)** certificate embedded in hardware ACT2/Trust Anchor chip—allowing Catalyst Center PnP HTTPS sessions (`TCP/443`) to verify hardware authenticity cryptographically!' },
      { term: 'Platform Limitations (`C9200` vs `C9300` vs `C9500` Stack/SVL PnP)', detail: 'C9200/C9300 standalone or StackWise stacks support full PnP Day-0 onboarding (active stack switch handles PnP once stack forms!). On **C9500 StackWise Virtual (SVL) pairs**, NEVER attempt blind zero-touch SVL formation via raw Day-0 PnP alone—configure SVL/DAD dual chassis prerequisites deterministically via documented staged sequences first!' }
    ],
    architectureDetails: [
      'Blank-box requirement: PnP runs ONLY when `startup-config` is absent (`Config Register 0x2102`, clean NVRAM). A single factory/QA test line saved in NVRAM disables the Day-0 PnP agent completely—requiring `write erase` + `delete flash:vlan.dat` + `delete nvram:*.cer` (or `pnpa service reset`) + reload!',
      'DHCP Option 43 `K4` HTTPS vs `K4 ... J80`: Using HTTP (`J80` / port 80) for legacy PnP discovery is common inside closed plant staging VLANs, whereas production HTTPS (`J443` + valid trusted CA/SUDI) protects Day-0 bootstrap credentials across enterprise WANs!',
      'Precondition & Risk Warning: NEVER enable **Auto-Claim / Smart Account Cloud Redirect** blindly on an unverified staging network where unvetted rogue switches or accidental connections might auto-receive production Day-0 templates and Golden configs!',
      'Deterministic Rollback: Keep out-of-band console recovery kits on site; if PnP fails halfway (`Config Mismatch`), abort agent via console (`no pnp profile ...`), run `write erase`, verify Option 43 (`show pnp trace`), or paste validated offline bootstrap template safely.'
    ],
    cliConfigs: [
      {
        title: 'IOS-XE DHCP Server Option 43 Config & Switch Console PnP Triage',
        platform: 'Cisco IOS-XE 17.12/17.15 (DHCP Relay/Server & Switch)',
        code: `! === 1. DHCP Scope Serving PnP Discovery ===
ip dhcp pool BRANCH_PNP_STAGING
 network 10.240.99.0 255.255.255.0
 default-router 10.240.99.1
 dns-server 10.250.10.10
 domain-name corp.example
 ! 5A = Cisco PnP; 1D = version; B2 = IPv4; K4 = HTTP/HTTPS transport; I = VIP; J = port (80 or 443)
 option 43 ascii "5A1D;B2;K4;I10.255.10.50;J443"

! === 2. Switch Console Diagnostics When Unclaimed Device Fails to Appear ===
show pnp profile
show pnp trace          ! Shows exact Option 43 parse, DNS lookup, or TCP/443 cert fail!
show pnp tech-support   ! Detailed PnP FSM & SUDI logs
show crypto pki certificates | include SUDI`
      },
      {
        title: 'Clean Reset to Re-Trigger Zero-Touch PnP After Bench Testing',
        platform: 'Cisco IOS-XE 17.12+ Lab / RMA Prep',
        code: `write erase
delete /force flash:vlan.dat
delete /force flash:pnp*
reload
! Ensure 'Save system configuration? [yes/no]: no' on reload prompt!`
      }
    ],
    expected: 'Simulated evidence: DHCP `Option 43` `5A1N;B2;K4;I10.255.10.50;J443` + SUDI/TLS trust bootstrap connects factory-fresh `C9200`/`C9300` switches to PnP Unclaimed queue without manual console staging.',
    comparisonTable: {
      title: 'Catalyst Platform PnP Onboarding Support & Caveats',
      headers: ['Platform', 'PnP Behavior & Nuance', 'Required Staging Safeguard'],
      rows: [
        ['**Catalyst 9200 / 9200L**', 'Boot VLAN 1 DHCP PnP cleanly; lower flash headroom', 'Ensure `install remove inactive` before Day-0 Golden upgrade'],
        ['**Catalyst 9300 StackWise**', 'Form StackWise cables BEFORE powering up so Stack Master drives PnP for full stack', 'Set explicit `switch priority` & verify matching license SKU'],
        ['**Catalyst 9500 (Standalone / SVL)**', 'Mgmt `Gi0/0` (`Mgmt-vrf`) vs routed port PnP caveat; **SVL requires multi-chassis staging**', 'Use standalone bootstrap / pre-formed SVL before full Catalyst Center Claim!']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Brand-new warehouse Catalyst 9300 plugs into live switchport, gets DHCP IP `10.240.99.45`, yet never appears in Catalyst Center PnP',
        causes: ['Upstream distribution switch lacked `VLAN 99` PnP interface trust, DHCP Option 43 had typo (`5A1D;K4...` missing `;B2;`), OR `ACL` blocked TCP/443/80 toward `10.255.10.50`.'],
        resolution: ['Inspect `show pnp trace` over console: confirm Option 43 parsed controller IP cleanly, test reachability to `10.255.10.50:443`, or fall back to DNS `pnpserver.corp.example` A-record.']
      },
      {
        symptom: 'Re-used lab switch hangs in boot with CLI prompt instead of launching PnP client',
        causes: ['Residual `startup-config` or `pnp-tech-discovery-cfg` left on flash/NVRAM inhibited automatic PnP boot sequence.'],
        resolution: ['Run `write erase`, `delete /force flash:vlan.dat`, `delete /force flash:pnp*`, reload answering `no` to save config.']
      }
    ],
    interviewQA: [
      { q: 'Explain the exact discovery fallback order a blank Catalyst 9300 uses in Plug and Play (PnP), and decode Option 43 `5A1D;B2;K4;I10.255.10.50;J443`.', a: 'B1-B2: It checks DHCP Option 43 first, then DNS `pnpserver`, then Cisco cloud redirect. Senior Detail: With no startup-config, the switch gets DHCP on VLAN 1 and tries: (1) DHCP Option 43 (`5A`=Cisco PnP, `1D`=version, `B2`=IPv4, `K4`=HTTPS/HTTP, `I`=Controller IP, `J`=Port `443`/`80`), (2) DNS query `pnpserver.<domain>`, (3) cloud `devicehelper.cisco.com` (Cisco Smart Account redirect).', difficulty: 'Principal' },
      { q: 'Why does a switch sent straight from a bench testing room often refuse to trigger PnP at a remote plant?', a: 'Even one saved test config line in `startup-config` or residual `pnp*` files on flash blocks the PnP agent! Switches MUST undergo full `write erase`, `delete vlan.dat`, and clean reload without saving.', difficulty: 'Senior' },
      { q: 'How does PnP behave differently on a 3-switch Catalyst 9300 StackWise ring versus a 2-chassis Catalyst 9500 StackWise Virtual (SVL) pair?', a: 'A physically cabled C9300 StackWise stack forms its stack automatically at boot and executes PnP cleanly via the elected Stack Active switch. In contrast, C9500 SVL pairs require explicit dual-chassis SVL/DAD configuration and reload conversion before operating as one logical switch—do not expect single-shot Zero-Touch PnP to conjure an SVL pair magically out of two unconfigured boxes.', difficulty: 'Principal' },
      { q: 'Why does SUDI matter inside Catalyst Center PnP onboarding?', a: 'The factory-installed hardware Secure Unique Device Identifier (SUDI) X.509 certificate provides cryptographic serial identity proof during TLS connection, blocking rogue hosts from impersonating target switch serial numbers during claim.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Validate Option 43 Syntax & Pre-Flight Clean-Slate PnP Script',
      objectives: ['DHCP Option 43 spec', '`show pnp trace` reference output'],
      steps: [
        'Parse every field of `5A1D;B2;K4;I10.255.10.50;J443` and verify DNS fallback A-record `pnpserver`.',
        'Verify clean-wipe commands removing residual `vlan.dat` and `pnp*` artifacts before shipping switches.',
        'Compare Day-0 workflow limitations across C9200, C9300 StackWise, and C9500 SVL.'
      ]
    },
    references: [
      { label: 'Network Plug and Play Troubleshooting Guide for Catalyst Center', url: REFS.pnpTshoot },
      { label: 'Validated Profile: Manufacturing (Non-Fabric) Vertical', url: REFS.mfgProf }
    ]
  });

  addTopic(cisco, CAT, SUB_PNP_TPL, {
    id: 'catc-pnp-claiming-rma-greenfield-brownfield',
    title: 'PnP Lifecycle: Device Claiming, Day-0/1/N Stages, Image Dependencies, Partial Onboarding & RMA',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Manage end-to-end PnP Claiming, Day-0 bootstrap vs Day-1/Day-N workflows, mandatory target image ordering, and deterministic recovery from half-applied Partial Provisioning.',
    tags: ['PnP Claim', 'Day 0', 'Day 1', 'Day N', 'Partial Onboarding', 'RMA'],
    overview: 'Once an unclaimed switch phones home, the engineer executes **Claim**: mapping exact serial number -> target Site Building -> Golden Image -> Day-0 Bootstrap CLI Template + variable inputs. Distinguishing **Day 0 (reachability & initial management)** vs **Day 1 (Site Inheritance & Network Profiles)** vs **Day N (ongoing Template/Compliance drift remediation)** avoids overloading Day-0 templates and stops **Partial Provisioning** deadlocks!',
    keyConcepts: [
      { term: 'Day 0 vs Day 1 vs Day N Separation of Concerns', detail: '**Day 0** pushes ONLY minimal bootstrap config (hostname, Loopback0, OSPF/uplink routing, SSH/SNMPv3, management ACLs) so the box stays reachable after disconnecting PnP VLAN 1! **Day 1** assigns site Network Settings + Profiles (Syslog/NTP/ISE/QoS). **Day N** manages incremental VLAN/port changes.' },
      { term: 'Golden Image Sequencing Trap During PnP Claim', detail: 'If you claim a switch requiring a Golden IOS-XE upgrade simultaneously with a heavy Day-0 template containing newer IOS-XE 17.12 commands while the box shipped on 17.6, PnP MUST **upgrade the image BEFORE applying version-dependent templates**—otherwise incompatible Day-0 CLI fails!' },
      { term: 'Partial Provisioning & PnP "Reset" Recovery', detail: 'If PnP drops connectivity mid-Day-0 (e.g., Day-0 shut down VLAN 1 before configuring uplink trunk/SVI!), the task stalls in `Onboarding Failed / Partial`. Recover via Catalyst Center PnP **Reset**, console cleanup, and explicit bootstrap verification!' }
    ],
    architectureDetails: [
      'Critical Day-0 Cutover Rule: NEVER issue `no interface Vlan1` / `shutdown` on the active PnP transport interface inside the top lines of a Day-0 CLI template before routing/Loopback0 is established—you sever the controller’s live HTTPS PnP session mid-push!',
      'Smart Account Pre-Provisioning (Zero-Touch at Branch): Pre-populate expected serial numbers + site claims in Catalyst Center PnP before boxes even physically arrive at a new branch office (`greenfield`), so local hands only rack cables and power on!',
      'Precondition & Risk Warning: Claiming the wrong serial number to the wrong country Site pushes incorrect management IPs (`Loopback0` conflict!) and regional AAA secrets across live links.',
      'Deterministic Rollback: Click **Actions > Reset** in Catalyst Center `Provision > Plug and Play` to clear stuck claim state back to `Unclaimed`, or console in and reload clean blank NVRAM.'
    ],
    cliConfigs: [
      {
        title: 'Safe Minimal Day-0 PnP Bootstrap Template Blueprint (C9300 Access)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x PnP Day-0 Template (Simulated)',
        code: `hostname {{siteCode}}-SW{{switchNum}}
ip domain-name corp.example
! Create management Loopback0 & uplink FIRST before ever altering PnP bootstrap interface!
interface Loopback0
 ip address {{mgmtLoopback}} 255.255.255.255
 no shutdown
!
interface TwentyFiveGigE1/1/1
 description UPLINK-TO-DIST
 switchport mode trunk
 switchport trunk native vlan 999
 switchport trunk allowed vlan {{allowedVlans}}
 no shutdown
!
netconf-yang
ip ssh version 2`
      },
      {
        title: 'Pre-Claim Validation Matrix (API / Console Checks)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x PnP Claim & Pre-Flight Check',
        code: `# Before clicking Claim in Provision > Plug and Play:
#   1. Confirm exact Hardware Serial (matching BOM) & Platform ID
#   2. Attach Golden Image FIRST if running older factory IOS-XE!
#   3. Run Template Preview with exact switch variables (hostname, mgmtLoopback, allowedVlans)
#   4. Ensure Day-0 does NOT kill PnP VLAN1 session prematurely (save cleanup for Day-1!)`
      }
    ],
    expected: 'Simulated evidence: Strict Day-0 PnP claims reserve minimal reachable SSH/Routing config only, preventing uplink lockouts, while RMA swaps trigger `Reset` / serial re-binding cleanly before template attach.',
    comparisonTable: {
      title: 'Day-0 vs Day-1 vs Day-N Provisioning Responsibilities',
      headers: ['Phase', 'Scope & Contents', 'Failure Recovery Strategy'],
      rows: [
        ['**Day 0 (PnP Bootstrap)**', 'Image upgrade + minimal Hostname, Loopback0, Uplink, SSH/SNMPv3', 'PnP **Reset** + OOB console re-wipe (`write erase`)'],
        ['**Day 1 (Site Onboarding)**', 'Site Network Settings (NTP/DNS/Syslog/AAA/Telemetry) + Profiles', 'Re-provision with CLI diff preview'],
        ['**Day N (Operations)**', 'New VLANs, IBNS2 port modes, QoS updates, drift remediation', 'Compliance Fix / Revert from pre-change snapshot']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Switch claims cleanly, downloads Golden Image, reboots, then hangs permanently in PnP `Error / Contact Lost` halfway through Day-0 template push',
        causes: ['Day-0 template immediately ran `interface Vlan1 -> shutdown` or replaced trunk allowed-VLAN lists dropping the very DHCP/PnP transit VLAN the switch was using before Loopback0 OSPF converged!'],
        resolution: ['Keep Day-0 strictly minimal (`uplinks + Loopback0 + routing`) leaving transit PnP access intact until Day-1 cutover; click PnP **Reset**, console wipe (`write erase`), and reclaim with safe Day-0.']
      },
      {
        symptom: 'New factory C9300 fails PnP Day-0 template with CLI syntax errors on modern commands',
        causes: ['Switch arrived from distribution warehouse on legacy `17.3` IOS-XE while Day-0 template targeted `17.12` syntax, and image upgrade wasn’t ordered prior to template apply (or failed compatibility).'],
        resolution: ['Bind Golden Image inside PnP workflow plan so PnP completes IOS-XE upgrade + reboot *prior* to Day-0 CLI template execution.']
      }
    ],
    interviewQA: [
      { q: 'Why should a PnP Day-0 template stay strictly minimal instead of containing 800 lines of full Access QoS, IBNS 2.0, and VLAN 1 shutdown?', a: 'B1-B2: Large templates can break the switch’s PnP connection mid-setup or fail on old software. Senior Detail: Day-0 executes inside a fragile bootstrap transport (`VLAN 1 DHCP`). Disabling VLAN 1 or deploying complex access security/ACLs before Loopback0 routing and Day-1 profiles stabilize can brick remote PnP reachability mid-script! Keep Day-0 purely minimal (`hostname, Loopback0, uplink, SSH/SNMP`), letting Day-1 provisioning push full standards safely.', difficulty: 'Principal' },
      { q: 'How do you handle a factory-shipped switch carrying outdated IOS-XE `17.3` when your corporate Day-0/Day-1 configs depend on `17.12` CLI?', a: 'Specify the target Golden Image directly in the PnP Claim workflow so Catalyst Center automatically stages and activates `17.12` *before* executing the CLI bootstrap template.', difficulty: 'Senior' },
      { q: 'How does pre-claiming (Zero-Touch at Branch) work even before UPS/DHL delivers the switch chassis?', a: 'Upload the expected serial number from Cisco Smart Account / BOM into Catalyst Center PnP beforehand, pre-assigning its Site, Golden Image, and Day-0 variables so local staff only plug power and uplink cables.', difficulty: 'Senior' },
      { q: 'What is the proper recovery procedure if a Day-0 PnP push gets stuck at `Error` partway through configuring a switch?', a: 'Never leave half-baked configs running: run **PnP Reset** in Catalyst Center (preserving/fixing variables in the template), console in, `write erase` + `delete vlan.dat` + `reload`, and execute a clean reclaim.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Separate Safe Day-0 Bootstrap vs Day-1 Provisioning Profiles',
      objectives: ['Simulated new branch onboarding BOM (`C9200`/`C9300`)'],
      steps: [
        'Inspect the sample Day-0 CLI template verifying `Loopback0` and uplink come *before* management lockdowns.',
        'Order the 4 sequential Claim dependencies (`Serial Match -> Golden Image -> Day-0 Preview -> Claim`).',
        'Document exact PnP Reset rollback steps for `Partial Onboarding` failures.'
      ]
    },
    references: [
      { label: 'Network Plug and Play Troubleshooting Guide for Catalyst Center', url: REFS.pnpTshoot },
      { label: 'Cisco Catalyst Center User Guide, Release 3.2.x', url: REFS.ug32 }
    ]
  });

  addTopic(cisco, CAT, SUB_PNP_TPL, {
    id: 'catc-templates-velocity-vs-jinja2-syntax-variables',
    title: 'Template Editor Engineering: Apache Velocity (VTL) vs Jinja2, Variable Validation, Loops & Pitfalls',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Author maintainable Day-N templates in Catalyst Center using Jinja2 and Apache Velocity VTL, enforcing strict input validation, type safety, conditional guards, and avoiding Velocity numeric-variable pitfalls.',
    tags: ['Template Editor', 'Jinja2', 'Velocity', 'VTL', 'Variables', 'Conditions', 'Loops'],
    overview: 'Catalyst Center’s **Template Editor** supports two distinct templating engines: modern **Jinja2** (`{{ var }}`, `{% if %}`, `{% for %}`) and legacy **Apache Velocity (VTL)** (`$var`, `#if()`, `#foreach()`). Knowing when to choose Jinja2, how Velocity breaks when variables start with digits (`$1vlan` fails!), how **Source-Bound Variables** auto-pull interface/IP/site data directly from Catalyst Center Inventory, and how to validate inputs prevents catastrophic empty-string CLI deployments.',
    keyConcepts: [
      { term: 'Jinja2 vs Apache Velocity (VTL) Selection Rules', detail: 'Prefer **Jinja2** for new Day-0/Day-N templates—familiar Pythonic syntax (`{% for port in ports %}`, filters like `| default()`, whitespace control). Maintain **Velocity** ONLY where existing corporate templates already depend on legacy `#foreach` blocks (`#if( $var )`), obeying VTL’s rule that **variables MUST start with an alphabetical letter (never digits)**.' },
      { term: 'Unbound User Inputs vs Bound-to-Inventory Variables', detail: 'Mark variables (`site_ntp`, `mgmt_ip`) with strict regex/range input types OR **bind them straight to Catalyst Center DB attributes** (`__device.hostname`, `interface.portName`) so operators cannot accidentally mistype IPs or hostnames at deploy time!' },
      { term: 'Mandatory Undefined/Empty Guard Conditionals', detail: 'Always wrap optional config blocks inside `{% if voice_vlan is defined and voice_vlan %}` so leaving an optional variable blank never pushes half-broken syntax (`switchport voice vlan `) onto 400 switches!' }
    ],
    architectureDetails: [
      'Interactive mode commands inside templates: CLI templates running legacy IOS-XE prompts (`crypto key generate`, `do write mem` vs reload prompts) need `#INTERACTIVE` / `<IQ>` / `<R>` directives in Velocity/Jinja2 OR should avoid interactive prompts altogether using non-interactive IOS-XE flags!',
      'Loop safety in templates: Always limit Jinja2 `{% for %}` interface iterations cleanly with explicit interface capability checks (`if "GigabitEthernet" in intf.portName and intf.isUplink == false`) so an Access Port standardization loop NEVER touches `TenGigE`/`TwentyFiveGigE` uplinks!',
      'Precondition & Risk Warning: NEVER edit an active Committed Template Version blindly and auto-provision—changing one `#if` / `{% if %}` condition across a Global template alters every bound Network Profile!',
      'Deterministic Rollback: Catalyst Center Template Editor versions every Commit sequentially (`v1 -> v2 -> v3`); compare diffs side-by-side and revert/re-commit prior clean template version (`v2`), followed by explicit Compliance Preview before re-deploying.'
    ],
    cliConfigs: [
      {
        title: 'Production Jinja2 Standardized Access Port + Voice VLAN Template (With Uplink Guard!)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Template Editor (Jinja2)',
        code: `{# Safe Jinja2 Access-Port Template — Guards against empty vars AND excludes uplinks! #}
{% if ntp_primary is defined and ntp_primary %}
ntp server {{ ntp_primary }} prefer
{% endif %}
{% if syslog_host is defined and syslog_host %}
logging host {{ syslog_host }}
{% endif %}

{% for port in access_ports %}
{% if port.role == "ACCESS" %}
interface {{ port.name }}
 description {{ port.desc | default("CORP-ACCESS-PORT") }}
 switchport mode access
 switchport access vlan {{ port.data_vlan }}
{% if port.voice_vlan %}
 switchport voice vlan {{ port.voice_vlan }}
{% endif %}
 spanning-tree portfast
 spanning-tree bpduguard enable
{% endif %}
{% endfor %}`
      },
      {
        title: 'Legacy Apache Velocity (VTL) Equivalent & Variable Naming Caution',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Template Editor (Velocity VTL)',
        code: `## Velocity VTL: Variables MUST begin with a letter (e.g. $dataVlan OK, $1stVlan INVALID!)
#if( $syslogHost && $syslogHost != "" )
logging host $syslogHost
#end
#foreach( $portName in $accessPortList )
interface $portName
 switchport access vlan $dataVlan
 spanning-tree portfast
#end`
      }
    ],
    expected: 'Simulated evidence: Jinja2 `{% for intf in access_ports %}` template loops safely configure standardized edge VLANs/Voice VLANs while explicitly excluding uplink Trunk/Port-Channel interfaces.',
    comparisonTable: {
      title: 'Jinja2 vs Apache Velocity (VTL) in Catalyst Center',
      headers: ['Dimension', 'Jinja2 Engine', 'Apache Velocity (VTL)'],
      rows: [
        ['**Syntax Style**', '`{{ var }}`, `{% if %}`, `{% for %}`', '`$var`, `#if()`, `#foreach()`'],
        ['**Variable Naming Rule**', 'Python identifiers (`letter/_` start)', 'Strictly must start with alphabetical letter (`a-zA-Z`); digits break parser!'],
        ['**Filters / Defaults**', 'Rich native filters (`default()`, `upper`, `trim`)', 'Limited Java string helpers (`#if` null checks verbose)'],
        ['**Recommended Standard**', '**Standard for all new 2.3.7.x / 3.x templates**', 'Legacy maintenance only']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Velocity template fails compilation cleanly on `Simulate` citing unrecognized token `$1_vlan`',
        causes: ['Apache Velocity strictly forbids variable names starting with numbers (`$1_vlan`, `$2nd_dns`), treating `$1` as literal text + malformed syntax.'],
        resolution: ['Rename variable cleanly starting with an alphabetical character (`$primaryVlan`, `$secondaryDns`) or migrate template to Jinja2.']
      },
      {
        symptom: 'Access-port standardization template runs across Building 4 and shuts down Core uplink `TenGigabitEthernet1/1/1`!',
        causes: ['`{% for %}` loop lacked a filter distinguishing `ACCESS` edge interfaces from `TRUNK`/`UPLINK` ports when passing inventory interface objects.'],
        resolution: ['Filter explicitly on explicit port lists or `role == "ACCESS"` AND enforce mandatory **Template Preview (`Simulation`)** review against real Building 4 device context before deploy!']
      }
    ],
    interviewQA: [
      { q: 'When authoring new configuration templates in Catalyst Center 2.3.7/3.x, would you choose Jinja2 or Apache Velocity, and what Velocity syntax trap catches engineers out?', a: 'B1-B2: Choose Jinja2 because it uses Python syntax and filters cleanly; watch out for Velocity’s strict rule against variable names starting with numbers. Senior Detail: Jinja2 provides superior defaults, whitespace control, and Python/Ansible parity. Apache Velocity (`VTL`) throws subtle parsing failures whenever variable identifiers start with digits (`$1vlan`), making careful identifier rules and pre-deploy Simulation mandatory.', difficulty: 'Senior' },
      { q: 'How do you guarantee a Jinja2 loop updating interface descriptions and `portfast` across 48-port switches never touches uplink trunks?', a: 'Never iterate raw `interfaces` blindly: enforce explicit condition guards (`if port.role == "ACCESS"` or explicit excluded uplink regexes `!(Te|Hu|Twe|Po)`) AND inspect generated CLI during mandatory Preview before approving deployment.', difficulty: 'Principal' },
      { q: 'Why should template variables leverage Catalyst Center Inventory/Site Bindings alongside regex input validation?', a: 'Binding variables directly to Inventory attributes eliminates human copy-paste typos (wrong IP, wrong VLAN ID, empty banner) and rejects invalid formats at input time rather than mid-SSH push.', difficulty: 'Senior' },
      { q: 'What happens operationally if an optional variable (`voice_vlan`) lacks an `{% if voice_vlan %}` guard and stays empty?', a: 'Jinja2 renders incomplete CLI (`switchport voice vlan `), causing IOS-XE parser rejection (`% Incomplete command`) and pushing switches into Partial Execution / Non-Compliant status.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Validate Jinja2 Simulation Preview & Input Validation Rules',
      objectives: ['Jinja2 access-port snippet + synthetic device variable fixture'],
      steps: [
        'Trace how `{% if port.role == "ACCESS" %}` skips uplink `Po1`/`Twe1/1/1` safely.',
        'Test missing `voice_vlan` (`null`/`""`) proving conditional omits invalid empty CLI lines.',
        'Contrast `$1vlan` Velocity trap against `vlan_primary` naming standards.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide, Release 2.3.7.x', url: REFS.ug237 },
      { label: 'Cisco Catalyst Center User Guide, Release 3.2.x', url: REFS.ug32 }
    ]
  });

  addTopic(cisco, CAT, SUB_PNP_TPL, {
    id: 'catc-composite-templates-preview-drift-rollback',
    title: 'Composite Templates, Versioning, Configuration Previews, Partial Execution & Drift Remediation',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Chain modular Composite Templates cleanly (`NTP -> Syslog -> SNMP -> Cleanup`), preview device-specific CLI diffs before execution, handle mid-script partial failures, and perform deterministic rollback.',
    tags: ['Composite Templates', 'Config Preview', 'Config Drift', 'Partial Execution', 'Rollback'],
    overview: 'Monolithic 500-line templates break across 50 diverse sites. Instead, engineer **small modular Regular Templates** (`Tpl-NTP-Std`, `Tpl-Syslog-Std`, `Tpl-SNMPv3`, `Tpl-Cleanup-Legacy`) sequenced inside **Composite Templates** with explicit version tags! Crucially: Catalyst Center Configuration **Preview** (especially enhanced visibility in `2.3.7+`) MUST be audited per-device before approving change push—because IOS-XE executes line-by-line without automatic full-file transactional rollback on partial mid-template failures!',
    keyConcepts: [
      { term: 'Modular Composite Template Sequencing (`Order = Execution Priority`)', detail: 'Bundle independent standards into ordered sequences: e.g. Step 1 create VLANs -> Step 2 configure SNMPv3/NTP -> Step 3 remove stale deprecated SNMPv2c strings (`Cleanup`). Keeps modules reusable across Office vs Factory Network Profiles!' },
      { term: 'Mandatory Configuration Preview (`2.3.7+` Enhanced Visibility) Before Deploy', detail: 'Preview renders the EXACT resolved IOS-XE CLI strings for specific target switches alongside variable values BEFORE pressing Deploy—catching unwanted `no` commands or missing variables while zero traffic is affected!' },
      { term: 'Partial Execution Behavior & Transactional Reality', detail: 'Unlike Juniper Junos `commit` (atomic all-or-nothing candidate config), standard CLI template pushes over Catalyst Center push lines sequentially: if line 15 of 40 fails (`% Invalid input`), lines 1–14 are ALREADY active in `running-config`!' }
    ],
    architectureDetails: [
      'Site exceptions via conditionals cleanly: Rather than maintaining 12 copy-pasted NTP templates (`NTP-PL`, `NTP-DE`, `NTP-US`), pass a site-bound `ntp_list` variable or conditional exception block inside ONE version-controlled Golden Template.',
      'Intent vs Operational State Drift detection: Catalyst Center Configuration Compliance compares running-config archives against Golden Template intent—differentiating cosmetic line-order drift vs genuine unauthorized local admin edits (`Config Drift`).',
      'Precondition & Risk Warning: NEVER turn on "auto-remediate configuration drift blindly" on 2,000 production switches—unintended out-of-band emergency fixes added during an incident would be wiped automatically without CAB approval!',
      'Deterministic Rollback: ALWAYS trigger an on-demand **Configuration Archive / Backup (`copy run flash:pre-chg.cfg`)** BEFORE deploying templates; if partial execution leaves broken state on lines 1–14, use `configure replace flash:pre-chg.cfg` (or explicit inverse CLI template!) cleanly!'
    ],
    cliConfigs: [
      {
        title: 'Safe Configuration Archive & Deterministic Atomic Rollback (`configure replace`)',
        platform: 'Cisco IOS-XE 17.12 / 17.15 (Pre/Post Template Push)',
        code: `! Before Template Deploy: Confirm archive exists on flash!
write memory
copy running-config flash:pre-catc-change.cfg

! Check rendered vs running state after template push:
show archive config differences flash:pre-catc-change.cfg system:running-config

! DETERMINISTIC ROLLBACK if partial CLI push breaks port/routing cleanly:
configure replace flash:pre-catc-change.cfg force`
      },
      {
        title: 'Composite Template Modular Cleanup Sequence Example',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Composite Template Sequence',
        code: `# Sequence 1: Tpl-Core-NTP-Syslog       (Add standard NTP & SIEM receivers FIRST!)
# Sequence 2: Tpl-SNMPv3-AuthPriv       (Add new v3 group/user & verify!)
# Sequence 3: Tpl-ACL-Mgmt-Restrict     (Ensure Enterprise VIP permitted BEFORE cleanup!)
# Sequence 4: Tpl-Cleanup-Legacy        (Safely remove old SNMPv2c / deprecated Telnet lines!)`
      }
    ],
    expected: 'Simulated evidence: Running `Template Preview` diff validation + `archive` snapshot enables deterministic `<10 min` `configure replace flash:...` rollback if an ordered composite push fails.',
    comparisonTable: {
      title: 'Atomic Junos Commit vs IOS-XE Sequential Template Deployment',
      headers: ['Stage', 'Partial Error Impact', 'Safe Prevention / Recovery Control'],
      rows: [
        ['**Line 14 of 30 rejects (`% Invalid input`)**', 'Lines 1–13 stay active in `running-config` (`Partial Failure`)', 'Archive pre-change `flash:` snapshot -> use `configure replace ... force`'],
        ['**Unreviewed variable expansion (`blank`)**', 'Deletes ACL/helper or binds wrong VLAN', 'Mandatory Config **Preview** review + automated forbidden-CLI scan'],
        ['**Cleanup ordering mistake**', 'Removes old management ACL/SNMP before new access added -> lockout!', 'Put **Cleanup** module LAST in Composite sequence AFTER new access verification']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Deploying a Composite Template cleaning up old SNMPv2c communities and enabling SNMPv3 throws `Deployment Failed` at line 22 leaving switches half-configured',
        causes: ['Catalyst Center ran `no snmp-server community OLD` on Sequence 1 while it was still polling discovery via SNMPv2c, OR line 22 hit an interface-specific syntax rejection mid-push, leaving lines 1–21 committed!'],
        resolution: ['Always place **Additive** configs (new SNMPv3/NTP/Syslog) BEFORE **Cleanup** (`no ...`) modules, verify `Preview`, and archive `flash:pre-chg.cfg` for instant `configure replace` rollback.']
      },
      {
        symptom: 'Switch keeps flagging `Configuration Drift` daily even after pushing Golden Template cleanly twice',
        causes: ['Local admin has a scheduled EEM script mutating interface description OR IOS-XE reformats command order/default lines differently than literal template text (`cosmetic parser normalization`).'],
        resolution: ['Compare Expected vs Observed compliance diff in UI; align template syntax identically to `show running-config` canonical IOS-XE output (e.g. expanded IP wildcard masks), or educate ops against unapproved manual CLI edits.']
      }
    ],
    interviewQA: [
      { q: 'If a 40-line Catalyst Center CLI template fails with a syntax error on line 25, what state is the Catalyst 9300 switch left in?', a: 'B1-B2: Lines 1–24 stay active on the switch because standard IOS-XE template execution pushes line-by-line rather than atomic rollback. Senior Detail: Unless wrapped by rollback semantics, partial execution leaves the first 24 lines live in `running-config` and aborts lines 25–40 (`Partial Execution` / `Error`). That is why archiving `pre-change.cfg` on flash for `configure replace ... force` plus reviewing mandatory Configuration Preview beforehand is critical.', difficulty: 'Principal' },
      { q: 'In a Composite Template migrating 2,000 switches from legacy SNMPv2c/old NTP to SNMPv3/new NTP, why MUST `Cleanup` be placed last?', a: 'Deleting old SNMP/ACL/AAA credentials *before* verifying new SNMPv3/AAA works can sever Catalyst Center or admin reachability mid-deployment. Always Add New -> Verify -> Delete Old last.', difficulty: 'Senior' },
      { q: 'Why do senior engineers avoid turning on unattended "auto-remediate config drift" across manufacturing campuses?', a: 'Emergency incident fixes applied locally via CLI (like a plant port workaround) have not yet entered Git/Templates; automatic overwrite wipes emergency mitigations without CAB visibility and can cause repeat outages.', difficulty: 'Principal' },
      { q: 'How does Catalyst Center Template Editor Versioning help during an unexpected template bug?', a: 'Every committed edit saves an immutable revision (`v1`, `v2`, `v3`) with side-by-side diffs so operators can immediately inspect what changed and revert active template version to the last known-good revision.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Rehearse Partial Execution Rollback (`configure replace`) & Composite Ordering',
      objectives: ['IOS-XE `configure replace` archive procedure', 'Composite Template sequence'],
      steps: [
        'Inspect `show archive config differences` confirming exact pre-vs-post config delta visibility.',
        'Trace the 4-stage Composite sequence keeping Cleanup last.',
        'Verify `catc-tools.js` Compliance & Change case `comp-ntp-drift` Expected/Observed/Rollback output.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide, Release 2.3.7.x', url: REFS.ug237 },
      { label: 'Cisco Catalyst Center 2.3.7 Release Notes (Preview Enhancements)', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/release_notes/b_cisco_catalyst_center_237_release_notes.html' }
    ]
  });

  addTopic(cisco, CAT, SUB_PNP_TPL, {
    id: 'catc-templates-standardization-vlan-ntp-syslog-radius',
    title: 'Standardized Enterprise Templates: VLANs, NTP, Syslog, SNMPv3, RADIUS/IBNS2 & Access/Voice Ports',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Build repeatable Golden Templates across 50 sites covering Layer 2 VLAN baselines, NTP/Syslog/SNMPv3 observability, RADIUS deadtime/CoA dependencies, Access/Voice ports, and site exceptions.',
    tags: ['Standardization', 'VLAN Template', 'NTP', 'Syslog', 'SNMPv3', 'RADIUS', 'Voice VLAN'],
    overview: 'Standardizing 2,000 campus switches eliminates "snowflake configuration" errors across 10 countries. Instead of hand-crafting 50 variants of switch configs, standardize core blocks modularly: **(1) Corporate VLAN Baseline + Description**, **(2) Auth-hardened NTP & Syslog**, **(3) SNMPv3 AuthPriv + Management ACL**, **(4) RADIUS / ISE Server Groups & CoA** (verifying shared secrets and `Loopback0` source!), and **(5) Standardized Access / Voice VLAN Port Profiles** accommodating manufacturing plant OT exceptions cleanly.',
    keyConcepts: [
      { term: 'RADIUS Template Dependencies (`source-interface` + ISE NAD Sync)', detail: 'NEVER deploy a new `radius server` or `aaa` template unless `ip radius source-interface Loopback0` matches the exact IP registered inside Cisco ISE Network Devices AND the shared key matches ISE identically!' },
      { term: 'Standardized Access + Voice Port Template', detail: 'Combines explicit `switchport mode access`, data & `switchport voice vlan` (where phones exist), `spanning-tree portfast`, `bpduguard enable`, `storm-control`, `ip dhcp snooping limit rate`, and structured interface descriptions (`CORP-EDGE` / `OT-CELL`).' },
      { term: 'Controlled Multisite Exception Flags (`is_ot_plant`, `has_voice`)', detail: 'Model site deviations via boolean/enum site tags (`enable_voice_vlan=false` inside shop-floor warehouse/PLC switch profiles) instead of forking duplicate templates per country!' }
    ],
    architectureDetails: [
      'VLAN provisioning safety: Creating standardized corporate VLAN IDs (`110 Data`, `120 Voice`, `130 Guest`, `140 OT-PLC`) consistently across switches prevents Dynamic VLAN `Access-Accept` blackholes when ISE assigns VLANs by ID or Name.',
      'Management plane cleanup hygiene: Explicitly audit and remove legacy plaintext protocols (`no ip http server` if unused outside PnP, `no transport input telnet`, `no snmp-server community public/private RO/RW`) AFTER verifying encrypted alternatives (`SSHv2`, `SNMPv3`, `HTTPS`) pass tests.',
      'Precondition & Risk Warning: Pushing `spanning-tree bpduguard enable` or `portfast` blindly across ports connected to unmanaged downstream manufacturing mini-switches (`PLC/HMI`) will **err-disable** active factory assembly lines! Tag OT industrial ports explicitly (`ot_edge=true`)!',
      'Deterministic Rollback: Stage access-port and VLAN templates onto 1 test switch / empty closet first; keep `errdisable recovery cause bpduguard` bounds documented and `configure replace` snapshots ready.'
    ],
    cliConfigs: [
      {
        title: 'Standardized Access, Voice VLAN & RADIUS Dependency Baseline (Jinja2 Preview)',
        platform: 'Cisco IOS-XE 17.12 / 17.15 (Catalyst 9200 / 9300)',
        code: `! === 1. Standard VLANs ===
vlan 110
 name CORP_DATA
vlan 120
 name CORP_VOICE
vlan 140
 name OT_INDUSTRIAL

! === 2. Standardized Edge Port (Non-OT Corporate Closet) ===
interface GigabitEthernet1/0/10
 description STD-CORP-USER-VOICE
 switchport mode access
 switchport access vlan 110
 switchport voice vlan 120
 spanning-tree portfast
 spanning-tree bpduguard enable
 storm-control broadcast level 5.00
 no cdp tlv location`
      },
      {
        title: 'RADIUS & CoA Template Prerequisites (Must Match Cisco ISE NAD IP & Secret)',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `ip radius source-interface Loopback0
aaa server radius dynamic-author
 client 10.250.30.11 server-key <SYNTHETIC_RAD_KEY>
 auth-type any
! Verify ISE NAD uses same Loopback0 IP before pushing AAA auth updates!`
      }
    ],
    expected: 'Simulated evidence: Standardized Day-N baseline pushes consistent VLANs, NTP, Syslog, SNMPv3, and RADIUS/ISE bindings across brownfield closets with pre-push diff inspection.',
    comparisonTable: {
      title: 'Standard Template Modules & Multi-Site Exception Controls',
      headers: ['Template Module', 'Global Standard Baseline', 'Controlled Site Exception'],
      rows: [
        ['**VLANs**', '110 Data, 120 Voice, 130 Guest, 140 OT', 'Extra plant-specific legacy machine VLAN IDs via site loop'],
        ['**NTP / Syslog**', 'Regional NTP Stratum + Global SIEM', 'Local plant NTP appliance fallback during WAN isolation'],
        ['**Edge Ports**', 'PortFast + BPDU Guard + Voice VLAN + 802.1X', 'OT Cell ports exclude Voice VLAN + check downstream industrial rings before BPDU Guard'],
        ['**RADIUS / AAA**', 'Regional ISE PSNs + CoA `source-interface Loopback0`', 'Local manufacturing survivable PSN node IP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Pushing standardized Corporate Edge Port template across Plant Bay 2 immediately err-disables 4 robot cell ports',
        causes: ['Plant Bay 2 links connect to small unmanaged/IE industrial switches emitting BPDUs, and generic edge template unconditionally enabled `spanning-tree bpduguard enable`.'],
        resolution: ['Recover port cleanly (`shutdown` / `no shutdown` after removing conflicting `bpduguard` on that verified inter-switch link or properly tagging uplink role), and enforce explicit `role == "USER_EDGE"` checks inside access templates.']
      },
      {
        symptom: 'VoIP desk phones boot cleanly into Data VLAN 110 (`DHCP` fails on phone voice scope) after port standardization',
        causes: ['Template forgot `switchport voice vlan 120` OR omitted `cdp run` / `lldp run` preventing Cisco/3rd-party phones from negotiating Voice VLAN tags!'],
        resolution: ['Include both `switchport voice vlan {{ voice_vlan }}` and verify global `lldp run` + `cdp run` (where needed) in Site base templates.']
      }
    ],
    interviewQA: [
      { q: 'Why must a Catalyst Center `RADIUS` CLI template always verify ISE NAD alignment BEFORE deployment across 50 sites?', a: 'B1-B2: If the switch’s RADIUS shared secret or source IP doesn’t match Cisco ISE, authentication breaks everywhere. Senior Detail: Pushing `ip radius source-interface Loopback0` or rotating RADIUS/CoA keys without matching Network Device records inside Cisco ISE PSN causes silent `Invalid Authenticator` / dropped UDP 1812/1700 CoA failures across all attached 802.1X ports.', difficulty: 'Senior' },
      { q: 'What dangerous operational difference exists between pushing `spanning-tree bpduguard enable` to corporate office ports versus manufacturing OT ports?', a: 'Office edge jacks plug directly into PCs/phones; manufacturing cells often host DIN-rail industrial switches/PLC hubs emitting legitimate BPDUs that trigger instant `err-disable` shutdown if BPDU Guard is pushed blindly.', difficulty: 'Principal' },
      { q: 'Why use conditional boolean parameters inside ONE master template instead of maintaining 10 separate country copies of a template?', a: 'Duplicate country templates drift apart rapidly whenever security adds a syslog collector or cipher rule; one parameterized master template guarantees every site inherits global fixes automatically while keeping documented site exceptions explicit.', difficulty: 'Senior' },
      { q: 'When cleaning up legacy Telnet and SNMPv2c via templates, what verification prevents cutting off your own remote management?', a: 'Verify active SSHv2 (`transport input ssh`) + SNMPv3 AuthPriv sessions AND `ACL_CATC_ONLY` permits work cleanly on a test switch FIRST before applying `no transport input telnet` / `no snmp-server community` cleanup.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Inspect Compliance Diff on Missing NTP/Syslog & Voice/OT Port Standards',
      objectives: ['`#/academy/catalyst-center` Compliance & Change Tab (`comp-ntp-drift`)'],
      steps: [
        'Inspect Expected vs Observed vs Diff inside `comp-ntp-drift` case.',
        'Trace how `port.role` separates Corporate User+Voice ports from OT industrial inter-switch cells.',
        'Confirm deterministic rollback (`configure replace` snapshot) requirements before deployment.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide, Release 2.3.7.x', url: REFS.ug237 },
      { label: 'Validated Profile: Manufacturing (Non-Fabric) Vertical', url: REFS.mfgProf }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 8: TOPOLOGY INTEGRITY & COMPLIANCE GOVERNANCE (4 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_TOPO_GOV, {
    id: 'catc-topology-physical-vs-logical-abstraction',
    title: 'Topology Discovery Internals: Physical vs Logical Views, StackWise, SVL, WLC & Port-Channel Links',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Interpret Catalyst Center CDP/LLDP/Port-Channel topology graphs accurately by switching between Physical Chassis links and Logical SVL/MEC abstractions without hiding single-leg failures.',
    tags: ['Topology', 'CDP', 'LLDP', 'Physical vs Logical', 'Port-Channel', 'SVL'],
    overview: 'Catalyst Center’s Topology Map correlates **CDP, LLDP, ARP/MAC, StackWise, SVL, and EtherChannel (`Port-channel`)** telemetry from managed switches, routers, WLCs, APs, and connected third-party firewalls. Crucially, the **Logical collapsed view** often draws ONE neat green line (`Po11`) between `DIST-SW03` and `ACC-SW11`—hiding the fact that Member-2’s fiber uplink (`Te2/1/1`) went dark leaving the entire closet single-homed!',
    keyConcepts: [
      { term: 'Physical Interface View vs Collapsed Logical Group View', detail: '**Logical View** groups redundant bundled uplinks (`Port-channel10`, SVL MEC) and clusters (`C9500 SVL`, `C9300 3x Stack`) for macro topology readability. **Physical View** expands every chassis member (`Switch 1/2/3`) and individual 10G/25G transceiver pair (`Te1/1/1` Up vs `Te2/1/1` Down) needed for failure-domain audits!' },
      { term: 'Discovery Protocol Roles (CDP vs LLDP vs CAPWAP)', detail: 'Cisco switches exchange rich native **CDP** (`Cisco Discovery Protocol`: Mgmt IP, Platform PID, Native VLAN mismatch alerts), while **LLDP** discovers non-Cisco switches/firewalls/VoIP (`LLDP-MED`). Access Points appear anchored beneath WLC AND physically linked to PoE switch ports via CDP/LLDP.' },
      { term: 'Automated Path Highlighting vs Actual L2/L3 Forwarding', detail: 'Expanding physical links and tracing port-channel member health proves physical link diversity across switch chassis (`Switch 1 -> Core A` AND `Switch 2 -> Core B`), catching "both uplinks plugged into same stack member" wiring errors!' }
    ],
    architectureDetails: [
      'Physical diversity validation (`Cross-Stack EtherChannel`): A 2-member C9300 access stack MUST cable uplink 1 on `Member 1` and uplink 2 on `Member 2` toward separate SVL distribution chassis; topology inspection catching two uplinks on `Member 1` stops a single power-supply loss from isolating the stack!',
      'AP physical PoE port mapping: Using CDP/LLDP on switchports feeding `CW9166` APs links wireless outages cleanly back to exact switchport PoE and fiber bottlenecks inside Device 360.',
      'Precondition & Risk Warning: NEVER plan an upgrade or cable removal purely from a collapsed Logical topology map; always expand individual Port-Channel members and check `show etherchannel summary` live!',
      'Deterministic Rollback: Topology Explorer is read-only visualization; physical link/member corrections require planned cabling or port-channel troubleshooting.'
    ],
    cliConfigs: [
      {
        title: 'Inspecting True Physical Diversity Behind Logical Port-Channels (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `! Verify every Port-channel member is 'P' (bundled in port-channel) AND physically distributed!
show etherchannel summary
! Check CDP & LLDP neighbor details matching Catalyst Center topology API:
show cdp neighbors detail | include Device ID|IP address|Platform|Interface
show lldp neighbors detail | include System Name|Port id|Management Addresses`
      },
      {
        title: 'Fetch Physical Topology Graph Directly via Catalyst Center API',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x REST Topology API v1',
        code: `GET /dna/intent/api/v1/topology/physical-topology
# Returns JSON: { "response": { "nodes": [...], "links": [{ "source": "...", "target": "...", "startPortName": "...", "endPortName": "...", "linkStatus": "..." }] } }`
      }
    ],
    expected: 'Simulated evidence: Correlating `/topology/physical-topology` + `show lldp neighbors detail` distinguishes physical stacked member links from logical Port-Channel bundles accurately.',
    comparisonTable: {
      title: 'Topology Views & Hidden Risks Caught Only in Physical View',
      headers: ['Architecture Case', 'Logical Collapsed View', 'Physical Member View Reveals'],
      rows: [
        ['**Degraded 2x10G MEC (`Po11`)**', 'Shows `Po11` Green Up/Up', '`Te1/1/1` Up + `Te2/1/1` **Down** -> zero redundancy!'],
        ['**Both Uplinks on Stack Member 1**', 'Shows neat redundant dual lines', 'Both `Te1/1/1` & `Te1/1/2` terminate on Chassis 1 -> single chassis SPOF!'],
        ['**SVL Pair (`C9500-48Y4C`)**', 'Single Distribution Switch icon', 'Dual independent physical chassis linked via SVL `Hu1/0/49,51` & DAD links']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus distribution reboot disconnects entire 3-switch closet even though Topology map showed `Po11` green before maintenance',
        causes: ['Logical `Po11` stayed Up on 1 surviving member while the second fiber uplink (`Te2/1/1`) had silently dropped days earlier (`port-channel-member-loss` hidden in collapsed logical view).'],
        resolution: ['Always audit **Physical Link View** AND run `show etherchannel summary` verifying EVERY bundled member state (`P`) before touching upstream distribution switches.']
      },
      {
        symptom: 'Topology map shows Cisco switches floating disconnected from Palo Alto / Fortinet core firewall handoffs',
        causes: ['Firewall vendor disables Cisco proprietary CDP (and LLDP wasn’t enabled on firewall subinterfaces/uplinks), severing neighbor visibility.'],
        resolution: ['Enable standard **LLDP** on Palo Alto/Fortinet/Aruba boundary interfaces so Catalyst Center correlates L2 edge links cleanly (`one-sided-neighbor` eliminated).']
      }
    ],
    interviewQA: [
      { q: 'Why can a collapsed Logical Topology view in Catalyst Center mislead you right before upgrading a Distribution switch?', a: 'B1-B2: A collapsed link shows a bundle as green up even if half of its physical cables are down. Senior Detail: Logical EtherChannel groups (`Po11`) display `Up` as long as a single member link works—hiding failed redundant legs (`Te2/1/1 Down`) or physical SPOF cabling where both fibers sit on Stack Member 1! Always switch to Physical view and verify `show etherchannel summary` before maintenance.', difficulty: 'Principal' },
      { q: 'Why do Palo Alto NGFWs or Aruba switches frequently appear as unlinked "one-sided neighbors" or missing links unless explicitly tuned?', a: 'Cisco CDP is Cisco-proprietary (often dropped or ignored by third-party devices); enabling IEEE **LLDP** symmetrically on both Catalyst Center switches and third-party firewalls/switches closes topology gaps.', difficulty: 'Senior' },
      { q: 'What extra asset insight do you gain by correlating CDP/LLDP between Access Switches and Wireless Access Points in Catalyst Center?', a: 'It pinpoints the exact physical PoE port (`Gi2/0/48`) and speed (`2.5G` mGig vs `1G` fallback) powering every ceiling AP—speeding physical cable/PoE fault isolation dramatically.', difficulty: 'Senior' },
      { q: 'How can `labs/catc-topology-graph-builder/` or `#/academy/catalyst-center` Topology Explorer prove physical diversity automatically?', a: 'Graph builders inspect node link degrees (`>= 2` distinct parent nodes/chassis) and flag single-chassis, single-link, or degraded Port-Channel members before cutovers.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Toggle Physical vs Logical Mode & Simulate Link Loss in Topology Explorer',
      objectives: ['`#/academy/catalyst-center` Tab 4 (Topology Explorer)'],
      steps: [
        'Open `PL-S01-MFG` topology and toggle between `Physical Chassis` and `Logical Device / Port-Channel` abstractions.',
        'Inspect highlighted anomalies (`port-channel-member-loss`, `unexpected-link-speed`, `one-sided-neighbor`).',
        'Switch to `DE-S07-RND` and simulate failing `D3` to prove single-uplink `ACC-LAB2` disconnects immediately.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center 2.3.7 Data Sheet (Topology & SVL)', url: REFS.ds237 }
    ]
  });

  addTopic(cisco, CAT, SUB_TOPO_GOV, {
    id: 'catc-topology-stale-lldp-duplicates-speed-anomalies',
    title: 'Topology Anomalies: Stale CDP/LLDP Entries, Duplicate Hostnames, Stack Replacement & Speed Mismatches',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Identify why automated topology maps lie (`180s` stale CDP caches, missing LLDP, duplicate sysNames, half-replaced stack members, 100M speed drops) and build deterministic verification scripts.',
    tags: ['Stale LLDP', 'Duplicate Hostnames', 'Speed Mismatch', 'Topology Errors', 'Verification'],
    overview: 'Automated CDP/LLDP topology discovery is invaluable, yet **NEVER blindly represents live physical reality!** Hold-time caches (`180s` CDP / `120s` LLDP) retain ghost neighbors after cabling moves, VoIP/OT subnets strip LLDP, M&A duplicate hostnames merge separate sites together on screen, and fiber media converters quietly downgrade a `1G` uplink to **`100M`**. Knowing all 8 common discovery anomalies turns raw graphs into reliable evidence.',
    keyConcepts: [
      { term: 'Stale Neighbor Caches (`180s CDP` / `120s LLDP` Holdtime) & Inventory Lag', detail: 'When field techs move an AP or switch uplink between ports, the old switch port keeps the ghost CDP record until its 180s holdtimer expires—AND Catalyst Center holds stale graph links until the next Inventory/Topology sync runs!' },
      { term: 'One-Sided Neighbors & Missing LLDP Visibility', detail: 'If Switch A runs CDP+LLDP while Firewall B blocks CDP and runs passive-only LLDP, topologies show asymmetric/orphaned links or miss non-Cisco endpoints entirely.' },
      { term: 'Unexpected Link Speed (`100M`/`1G` instead of `10G`/`25G`)', detail: 'Dirty fiber ends, copper Cat5e patch cords on mGig 2.5G AP ports, or auto-neg mismatch silently downgrade link speeds—Topology maps still draw a green "connected" line unless speed thresholds are explicitly audited!' }
    ],
    architectureDetails: [
      'Duplicate hostname collision hazard: As seen in M&A environments (`DE-S07-RND`), two different access switches named `RND-SW-01` make CDP Device ID string matching ambiguous—always enforce unique FQDN/hostname naming standards (`CC-SSS-TYP-SWNN`) cleanly.',
      'Stack member replacement mismatch: Replacing Member 2 physically leaves stale old port-to-MAC/CDP edges cached until `Resync` refreshes Physical Component tables.',
      'Precondition & Risk Warning: Never push link-shutdown remediation templates onto an apparent "redundant" neighbor discovered solely from an old cached topology diagram without checking live `show cdp neighbors` / `show interfaces status` directly first!',
      'Deterministic Rollback: Trigger non-disruptive Inventory Resync on affected boundary switches and clear verified obsolete CDP/LLDP neighbor caches (`clear cdp table` safely rebuilds neighbors within 60s) when auditing stale topology data.'
    ],
    cliConfigs: [
      {
        title: 'Live Switch Verification Against Topology Map Anomalies (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `! Verify live Holdtime (if counting down near 0 without reset -> neighbor is STALE!)
show cdp neighbors
show lldp neighbors

! Check actual negotiated link speed & duplex vs expected 10G/25G/2.5G design
show interfaces status | include Gi|Te|Twe|Hu
! Flag unexpected 100M / half-duplex / 1000Mb on 10G-rated trunks!
show interfaces TwentyFiveGigE1/0/49 | include rate|duplex|FEC|CRC`
      },
      {
        title: 'Python Unexpected Link Speed & Orphan Uplink Anomaly Detector',
        platform: 'Python 3.11+ Topology Graph Sanity Audit',
        code: `def flag_topology_anomalies(links: list[dict]) -> list[str]:
    issues = []
    for l in links:
        if l.get("expected_mbps") and l.get("actual_mbps", 0) < l["expected_mbps"]:
            issues.append(f"SPEED_DEGRADED {l['id']}: {l['actual_mbps']}M < {l['expected_mbps']}M")
        if l.get("status") != "up":
            issues.append(f"LINK_DOWN {l['id']}: {l['a']} <-> {l['b']}")
    return issues`
      }
    ],
    expected: 'Simulated evidence: Topology auditor flags one-sided LLDP links, `half-duplex`/speed mismatches (`100M` on gigabit trunks), and lingering stale neighbor entries ahead of maintenance.',
    comparisonTable: {
      title: 'Eight Topology Discovery Inconsistencies Taught in Workbench',
      headers: ['Anomaly Type', 'Why Automatic Discovery Gets Fooled', 'Exact Verification Check'],
      rows: [
        ['**Stale CDP / LLDP**', '180s/120s TTL cache + delayed sync shows moved port on old jack', 'Inspect CDP `Holdtime` counting down + run Resync'],
        ['**One-Sided Neighbor**', 'Firewall drops CDP; asymmetric LLDP rx/tx', 'Enable `lldp transmit/receive` symmetrically on boundary'],
        ['**Missing LLDP**', '`no lldp run` globally hides non-Cisco IP phones/switches', 'Standardize `lldp run` globally in baseline templates'],
        ['**Duplicate Hostname**', 'Two M&A closets share `SW-01` -> node/edge confusion', 'Compare chassis Serials/FQDNs + standardize hostnames'],
        ['**Stack Replacement**', 'Swapped Member 2 keeps old serial/neighbor ghosts briefly', 'Run `show switch` + controller Inventory Resync'],
        ['**Port-Channel Loss**', 'Logical bundle green while 1 physical leg down', 'Expand physical links / `show etherchannel summary`'],
        ['**Missing Redundant Uplink**', 'Single fiber to Standby SVL only', 'Topology degree audit (`>= 2` diverse parent links)'],
        ['**Unexpected Speed**', 'Bad cable/optics drop 2.5G AP to 100M / 10G to 1G', 'Check `actual_mbps < expected_mbps` in interface audit']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Topology diagram shows AP `PL-S01-AP01` connected simultaneously to BOTH switchport `Gi1/0/22` AND `Te2/0/48` after ceiling cabling work',
        causes: ['Tech unplugged AP from `Gi1/0/22` and moved it to `Te2/0/48` 60 seconds ago; `Gi1/0/22` holds the stale 180s CDP neighbor entry until TTL hits zero (`stale-cdp`), AND topology snapshot was captured mid-transition!'],
        resolution: ['Confirm live `show interfaces status` shows `Gi1/0/22` `notconnect`, wait 180s (or `clear cdp table` non-disruptively), and trigger Topology/Inventory Resync.']
      },
      {
        symptom: 'OT switch `ACC-OT-35` shows green `up` in topology yet plant HMI latency spikes badly under video inspection loads',
        causes: ['Faulty Cat5e / damaged multimode patch negotiated **`100M`** instead of `1G` (`unexpected-link-speed`), while Catalyst Center link icon stayed green (`status == up`).'],
        resolution: ['Audit link speed metadata (`actual < expected`), inspect SFP DOM / cable length via TDR (`test cable-diagnostics tdr`), and replace faulty optic/patch cord.']
      }
    ],
    interviewQA: [
      { q: 'Give four concrete reasons why an automatically discovered Catalyst Center topology diagram does NOT always reflect physical reality.', a: 'B1-B2: Caches stay stale after moves, firewalled links hide one side, duplicate names merge boxes, and bundled links hide failed cables. Senior Detail: (1) 180s CDP / 120s LLDP holdtimes and delayed Resyncs keep moved devices on old ports (`stale-cdp`), (2) Asymmetric CDP/LLDP rules across firewalls hide one-sided neighbors, (3) Collapsed logical Port-Channels show green when 1 physical cable died, (4) M&A duplicate hostnames or downgraded `100M` speeds mask hidden bottlenecks.', difficulty: 'Principal' },
      { q: 'How can you tell from IOS-XE CLI whether a CDP entry on an access port is stale vs actively refreshing?', a: 'Run `show cdp neighbors` repeatedly over 65 seconds: an active neighbor refreshes back to ~180s every 60s hello interval, whereas a stale/unplugged ghost counts steadily down toward 0s.', difficulty: 'Senior' },
      { q: 'Why does link speed degradation (`10G -> 1G` or `1G -> 100M`) bypass basic Up/Down connectivity monitors?', a: 'Both endpoints establish Carrier and Ethernet link-up cleanly at the slower rate—requiring automated interface `speed` vs `expected_bandwidth` threshold comparisons in telemetry/API scripts.', difficulty: 'Senior' },
      { q: 'How does `labs/catc-topology-graph-builder/` distinguish a healthy redundant access closet from an orphan single-uplink closet?', a: 'It evaluates physical link redundancy per logical switch, confirming uplinks terminate across >= 2 distinct upstream switches/chassis with full expected speed rather than counting logical Port-Channels alone.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Identify & Fix 8 Discovery Anomalies Across Campus Topology Graphs',
      objectives: ['`#/academy/catalyst-center` Tab 4 (`PL-S01-MFG` & `DE-S07-RND`)'],
      steps: [
        'Inspect `PL-S01-MFG` link `L6` (`100M` speed drop) and `L5` (`port-channel-member-loss`).',
        'Inspect `DE-S07-RND` duplicate hostname collision (`RND-SW-01`) & orphan link `D3`.',
        'Validate `flag_topology_anomalies()` logic flagging both down links and speed degradations.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: REFS.admin237 },
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet }
    ]
  });

  addTopic(cisco, CAT, SUB_TOPO_GOV, {
    id: 'catc-evidence-compliance-scoring-rules',
    title: 'Evidence-Based Network Compliance: Deterministic Scoring Rules, Expected-vs-Observed Diffs & Change Gates',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Eliminate arbitrary opaque risk numbers by building evidence-driven compliance scoring across configuration drift, software EoL, VLAN consistency, backups, redundancy, and flash readiness.',
    tags: ['Compliance', 'Change Management', 'Scoring Rules', 'Drift', 'Backup Check', 'Approval Gate'],
    overview: 'Executive compliance scores mean nothing if nobody can explain **how `72 / 100` was calculated or why a switch blocked a change window**! True Principal engineering compliance dashboards start from explicit **verifiable invariants**: (1) Golden Config Intent vs Observed Running Config, (2) Golden Software Match, (3) Hardware Lifecycle Status, (4) Verified Recent Backup, (5) Dual-Uplink Redundancy, (6) Flash Readiness (`>= 2.5x`), (7) VLAN/Description Hygiene—producing reproducible Expected/Observed/Diff/Rollback evidence per device.',
    keyConcepts: [
      { term: 'Transparent Weighted Compliance Scoring (Zero Opaque Magic)', detail: 'Define explicit documented penalty deductions (`score = 100 - sum(rule.weight)`): e.g. Config Drift `-20`, Unsupported SW `-20`, Missing Redundancy `-15`, Missing Backup `-10`, Insufficient Flash `-10`, VLAN Mismatch `-10`, EoSW HW `-10`, Missing Desc `-5`. Combine score thresholds with hard gate blockers (never approve SWIM/Template push when `missingBackup` OR `insufficientFlash`!).' },
      { term: 'Resolving Compliance False Positives', detail: 'Compliance false positives arise when Catalyst Center flags cosmetic line reordering, runtime timestamps, or legacy out-of-scope interface descriptions (`interface Null0`) as "Non-Compliant". Maintain explicit exclusion filters and canonical IOS-XE formatting inside Golden baselines!' },
      { term: 'Pre-Change Evidence Checklist (Expected -> Observed -> Impact -> Rollback)', detail: 'Never ask a Change Advisory Board (CAB) for blind approval: attach Expected State, Observed Diff, Blast Radius Impact, Validation Command, Remediation Diff, and Deterministic Rollback per site.' }
    ],
    architectureDetails: [
      'Intent vs Running vs Startup 3-way drift: A switch can match Golden Intent in `running-config` while having an unsaved `startup-config`, OR hold a stale archive snapshot on Catalyst Center—check BOTH live startup parity (`show archive config differences`) AND controller archive timestamp!',
      'False positive hygiene prevents alert blindness: When compliance dashboards cry wolf on 1,500 switches because of benign banner spacing differences, engineers disable alerts entirely—sanitize whitespace/comment parsers carefully!',
      'Precondition & Risk Warning: Never waive a `BLOCK_HIGH_RISK` change gate (such as upgrading a manufacturing switch missing dual uplinks and short on `flash-3:`) purely to hit a quarterly patching metric.',
      'Deterministic Rollback: Any template/config remediation launched from Compliance MUST archive `flash:pre-remediation.cfg` cleanly beforehand and re-verify compliance score returns to `>= 85/100` post-change.'
    ],
    cliConfigs: [
      {
        title: 'Transparent Rule-Based Compliance Score & Gate Logic (`catc-tools.js` Spec)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Educational Compliance Engine',
        code: `# Base = 100 pts (Clamped 0..100). Hard Blockers: missingBackup or insufficientFlash!
# Deductions:
#   configDrift (-20) | unsupportedSw (-20) | missingRedundancy (-15)
#   vlanMismatch (-10)| missingBackup (-10) | insufficientFlash (-10) | hardwareEol (-10) | missingDesc (-5)
# Gate Decisions:
#   score >= 85 AND backup_ok AND flash_ok -> APPROVE_CHANGE
#   score >= 65                            -> HOLD_REMEDIATE_FIRST
#   score <  65                            -> BLOCK_HIGH_RISK`
      },
      {
        title: 'Resolving Compliance False Positive (Canonical IOS-XE Baseline)',
        platform: 'Cisco IOS-XE 17.12+ Configuration Hygiene Baseline',
        code: `! Avoid false drift triggers in Compliance regex / Golden rules:
!   - Ignore dynamic lines: 'ntp clock-period', '! Last configuration change', crypto cert timestamps
!   - Store exact canonical Cisco output (expanded subnet masks 255.255.255.0, not /24!)`
      }
    ],
    expected: 'Simulated evidence: Deterministic Python compliance engine computes transparent weighted readiness (`40%` collection, `30%` flash/SWIM, `15%` HA/redundancy, `15%` hygiene) blocking `Ready` status on hard blockers.',
    comparisonTable: {
      title: 'Compliance Signal -> Operational Action',
      headers: ['Evidence Finding', 'Penalty & Gate Effect', 'Required Operator Action'],
      rows: [
        ['**Missing Recent Backup**', '`-10` + Hard Gate Block', 'Run config archive / `copy run` backup before ANY change!'],
        ['**Insufficient Flash (`<2.5x`)**', '`-10` + Hard Gate Block', 'Run `install remove inactive` across all stack members'],
        ['**Single Uplink (`Po1` degraded)**', '`-15` (`HOLD` / `BLOCK`)', 'Restore dual uplink redundancy before maintenance reload'],
        ['**Golden Config Drift (`NTP`)**', '`-20` (`HOLD_REMEDIATE`)', 'Inspect Expected vs Observed diff -> Preview -> Standardize']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Compliance dashboard marks 1,400 switches `Non-Compliant` immediately after importing a Golden SNMP/NTP compliance rule despite matching running configs',
        causes: ['Rule matched exact literal text including `!` comments or unexpanded prefix syntax (`/24`), or compared stale archived config captured *prior* to yesterday’s sync (`compliance false positive`).'],
        resolution: ['Trigger Inventory & Config Archive Resync first, rewrite compliance rule regexes matching exact canonical IOS-XE `running-config` output, and exclude dynamic timestamps.']
      },
      {
        symptom: 'High-risk manufacturing switch `MX-S40-MFG-SW15` receives manual emergency override despite missing flash (`1120 MB < 3100 MB`) and single uplink leg',
        causes: ['PM team looked only at average regional score rather than switch-level Evidence Gate (`Score 40/100 BLOCK_HIGH_RISK`).'],
        resolution: ['Enforce automated Change Gate blocking `APPROVE` whenever flash `< 2.5x`, backup missing, or HA/Po1 degraded; fix hardware readiness first!']
      }
    ],
    interviewQA: [
      { q: 'Why should an enterprise Compliance Dashboard NEVER compute arbitrary 0–100 risk scores without transparent rule weights?', a: 'B1-B2: Teams must know exact reasons why a switch failed so they know what to fix before a change window. Senior Detail: Arbitrary black-box risk scores erode engineering and CAB trust; transparent weighted deductions paired with hard safety blockers (missing backups, `<2.5x` flash, degraded HA redundancy) give reproducible go/no-go change evidence.', difficulty: 'Principal' },
      { q: 'What typically triggers a "Compliance False Positive" across 1,000+ Catalyst switches after authoring a new Golden check?', a: 'Differences between author’s shorthand CLI (`/24` or order of ACEs) and canonical IOS-XE NVRAM storage formatting, stale config archives awaiting resync, or unignored dynamic lines (`ntp clock-period`, cert lifetimes).', difficulty: 'Senior' },
      { q: 'Even if a switch scores `85 / 100` globally, what two single preconditions must still force a `HOLD` ahead of a SWIM upgrade or template push?', a: 'Missing verified pre-change configuration backup AND insufficient free flash (`< 2.5x`) on any physical stack member—because either defect turns a minor runtime error into an unrecoverable outage.', difficulty: 'Principal' },
      { q: 'How does `#/academy/catalyst-center` Tab 5 verify that a learner evaluates change risk properly?', a: 'Tab 5 presents explicit rule deductions alongside side-by-side Expected, Observed, Diff, Impact, Validation, Remediation, and Rollback records, grading `APPROVE` vs `HOLD` vs `BLOCK` decisions.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Evaluate Evidence-Based Compliance Change Gates in `#/academy/catalyst-center`',
      objectives: ['`#/academy/catalyst-center` Tab 5 (Compliance & Change Dashboard)'],
      steps: [
        'Inspect `PL-S01-MFG-SW12` (`Score 70/100 HOLD_REMEDIATE_FIRST`) and verify deduction weights.',
        'Switch to `MX-S40-MFG-SW15` (`Score 40/100 BLOCK_HIGH_RISK`) and confirm missing flash + Po1 leg blockers.',
        'Review deterministic rollback and remediation commands before granting change approval.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide, Release 3.2.x', url: REFS.ug32 },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x.html' }
    ]
  });

  addTopic(cisco, CAT, SUB_TOPO_GOV, {
    id: 'catc-multisite-maintenance-collision-freeze',
    title: 'Multisite Maintenance Collision Prevention, Change Freezes & Cross-Team Coordination',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Prevent multi-team overlapping network changes (e.g. Regional WAN SD-WAN cutover colliding with Catalyst Center SWIM Distribution/Activation) across 50 sites using Change Freezes and ITSM windows.',
    tags: ['Maintenance Collision', 'Change Freeze', 'ITSM', 'CAB', 'Concurrency', 'Governance'],
    overview: 'At 50-site multinational scale, outages rarely come from a single isolated mistake—they erupt from **two well-meaning teams colliding during overlapping windows**! Example: WAN Engineering reloads the regional Data Center C8300/firewall failover leg at 01:00 UTC simultaneously while Campus Automation triggers a Catalyst Center SWIM activation or ISE PSN split upgrade at the factory relying on that exact WAN DC! Preventing collisions requires synchronized ITSM blackout calendars, Catalyst Center Maintenance Windows, and pre-execution locks.',
    keyConcepts: [
      { term: 'Blast-Radius Collision Matrix (Underlay + WAN + Identity + Controller)', detail: 'NEVER overlap changes touching: (1) Campus Distribution/Access SWIM + Regional ISE PSN upgrades, (2) Branch LAN Template pushes + WAN circuit cutover, (3) Catalyst Center Cluster Upgrade + Any automated SWIM/Provision/PnP rollout!' },
      { term: 'Change Freeze & Plant Shift Calendar Locking', detail: 'Maintain programmatic JSON/ITSM blackout windows (`MFG_SHIFT_FREEZE`, `QUARTER_END_FINANCE`, `DC_CORE_FREEZE`) checked automatically by SWIM/Template pipelines before triggering `POST` mutations.' },
      { term: 'Explicit Device Lock / Active-Change Tagging', detail: 'Query ServiceNow/CMDB open active change records + Catalyst Center recent `/task` queue BEFORE starting any wave so two engineers never push conflicting templates onto the same building.' }
    ],
    architectureDetails: [
      'Controller-first maintenance discipline: During Catalyst Center cluster OS/app upgrades (which take 2–4 hours), put ALL regional PnP/SWIM/NetBox-push automation cron jobs explicitly into **Paused / Maintenance Freeze** so scheduled pipelines don’t trip HTTP 503 storms or partial states.',
      'Cross-vendor coordination at factories (`Catalyst LAN` + `PAN-OS Firewall` + `Aruba/C9800 Wireless`): Stagger vendor changes on distinct nights with a minimum 24-hour soak verification between layers so root causes stay unambiguous if an app regresses.',
      'Precondition & Risk Warning: NEVER initiate an enterprise SWIM or template campaign without verifying BOTH global corporate freeze calendars AND local plant shift calendars (holiday schedules vary across 10 countries!).',
      'Deterministic Rollback: Keep ITSM Change Ticket owners online on synchronized bridge bridges during overlapping global boundaries and pause queued SWIM/Provision batches immediately if ANY upstream WAN/ISE alert fires.'
    ],
    cliConfigs: [
      {
        title: 'Programmatic Maintenance Collision & Blackout Window Gate (Python 3.11+)',
        platform: 'Python 3.11+ ITSM / Change Pre-Flight Gate',
        code: `def evaluate_window_collision(site_code: str, planned_utc: str, active_windows: list[dict]) -> tuple[bool, list[str]]:
    conflicts = []
    for win in active_windows:
        if win["scope"] in ("GLOBAL", site_code) and win["window_utc"] == planned_utc:
            conflicts.append(f"COLLISION with {win['ticket_id']} ({win['team']}): {win['summary']}")
    return (len(conflicts) == 0, conflicts)

ok, errs = evaluate_window_collision(
    "PL-S01-MFG", "2026-12-20T01:00Z",
    [{"ticket_id": "CHG009142", "team": "WAN-Core", "scope": "GLOBAL", "window_utc": "2026-12-20T01:00Z", "summary": "EMEA ISE PSN Patching"}]
)
print("Clear to proceed:", ok, errs)`
      },
      {
        title: 'Pre-Window Dependency Verification Checklist',
        platform: 'Cisco Catalyst Center 2.3.7.x / ITSM Multi-Site Change SOP',
        code: `# Verify 30 minutes BEFORE opening ANY Catalyst Center maintenance batch:
#   1. Confirm Catalyst Center cluster all 3 nodes Ready & zero unplanned alerts
#   2. Confirm regional Cisco ISE PSNs 100% synced & reachable (no concurrent PSN patch!)
#   3. Confirm branch WAN circuits UP & no active Carrier maintenance on target Country
#   4. Confirm local Plant Production line genuinely IDLE & OOB console session tested`
      }
    ],
    expected: 'Simulated evidence: Programmatic ITSM change gate checks regional freeze windows, overlapping site maintenance IDs, and shared DC dependency windows before approving any plant upgrade wave.',
    comparisonTable: {
      title: 'Dangerous Concurrent Multi-Team Collisions & Safe Separation',
      headers: ['Concurrent Overlap (FORBIDDEN)', 'Combined Outage Mechanism', 'Safe Staggered Rule'],
      rows: [
        ['SWIM Switch Wave + ISE PSN Upgrade', 'Switches reload into 802.1X while ISE PSNs restart -> mass plant port outage!', 'Stagger >= 24h apart; verify ISE `Healthy` before SWIM'],
        ['Catalyst Center Upgrade + Template CI/CD Job', 'CI/CD hits `503` mid-deploy leaving partial configs on branches', 'Pause automated pipelines cleanly during controller upgrades'],
        ['Campus Core SWIM + WAN Firewall Cutover', 'Simultaneous control-plane flaps obscure root cause & overwhelm NOC', '1 infrastructure layer per window + clean soak baseline']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All upgraded `C9300` switches in Czechia reboot cleanly into `17.12.4`, yet 100% of factory workstations fail network access (`Auth-Fail`) for 25 minutes',
        causes: ['Security team ran a scheduled Cisco ISE PSN patch restart (`Split Upgrade`) in the exact same `02:00 UTC` window without checking SWIM calendar—so switches rebooted and requested fresh 802.1X authentications while PSNs were down!'],
        resolution: ['Implement cross-team ITSM freeze integration & mandatory `evaluate_window_collision()` check validating Cisco ISE health + WAN health before ANY SWIM/Template change opens.']
      },
      {
        symptom: 'Nightly GitOps script partially applied templates to 12 sites then crashed with HTTP `503` leaving mixed state',
        causes: ['Platform team started Catalyst Center `2.3.7 -> 3.x` appliance upgrade right when nightly GitOps automation ran unpaused.'],
        resolution: ['Add automated Maintenance Mode flag / ITSM blackout gate pausing all scheduled API pipelines prior to Catalyst Center cluster updates.']
      }
    ],
    interviewQA: [
      { q: 'Why can upgrading switches via SWIM during the same night as a Cisco ISE PSN patch cause a severe outage even if both changes pass individually?', a: 'B1-B2: Rebooting switches forces every endpoint to re-authenticate at once, which fails if ISE is restarting at the same time. Senior Detail: When 40 switches reboot post-SWIM, hundreds of wired and wireless endpoints drop cached sessions and fire simultaneous 802.1X/MAB requests; if the regional ISE PSN is simultaneously offline for patching, endpoints cannot re-authenticate (and fail-open Critical Auth won’t serve newly booted ports cleanly unless configured!). Always enforce 24h layer isolation across ITSM.', difficulty: 'Principal' },
      { q: 'How do local holiday/shift calendars across 10 countries impact automated global Catalyst Center campaigns?', a: 'A national holiday in Germany is a normal 24/7 production shift in Mexico or Singapore, and quarter-end financial freezes lock office sites while factories run weekends—requiring per-site calendar checks inside wave planners.', difficulty: 'Senior' },
      { q: 'What safeguards must run before kicking off a Catalyst Center controller upgrade with respect to external API automation?', a: 'Pause CI/CD GitOps template pipelines, NetBox sync crons, and PnP auto-claim jobs ahead of cluster maintenance so clients do not hit HTTP 503 storms or leave half-complete tasks across the 2–4 hour upgrade window.', difficulty: 'Senior' },
      { q: 'If an upstream WAN carrier failure triggers mid-way through a 3-site SWIM campaign, what immediate decision should the NOC make?', a: 'Freeze downstream unstarted waves immediately via Stop Condition, let already-rebooting switches finish stabilizing locally (`auto-abort-timer` or OOB verify), and defer unaffected sites until WAN redundancy returns.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Enforce Automated Maintenance Collision & Country Calendar Gates',
      objectives: ['Offline ITSM open-change fixture (`evaluate_window_collision()`)'],
      steps: [
        'Run `evaluate_window_collision()` confirming `GLOBAL` ISE maintenance blocks plant SWIM launch.',
        'Build a multi-layer staggered schedule isolating WAN, ISE, Catalyst Center cluster, and Campus SWIM waves.',
        'Document emergency abort / communication bridge steps.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center ITSM Integration Guide, Release 3.2.x / 3.3.x', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3_2_x/itsm_ig/cisco-catalyst-center-itsm-ig-3-2-x.html' },
      { label: 'Cisco Catalyst Center Administrator Guide, Release 2.3.7.x', url: REFS.admin237 }
    ]
  });

  addTopic(cisco, CAT, SUB_PNP_TPL, {
    id: 'catc-pnp-brownfield-lan-automation-vs-discovery',
    title: 'Greenfield LAN Automation & PnP vs Brownfield Onboarding: New Branch vs Acquired Plant Playbooks',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Choose deterministically between Single-Switch PnP, Greenfield LAN Automation (IS-IS Routed Underlay), and Brownfield Discovery across new branches vs newly acquired manufacturing sites without wiping live configs.',
    tags: ['LAN Automation', 'PnP vs Brownfield', 'New Branch', 'Acquired Plant', 'IS-IS Underlay'],
    overview: 'Remember our architectural rule: full SD-Access fabric LISP/VXLAN mastery belongs in its own batch, yet **Catalyst Center provisioning** demands knowing where **PnP**, **LAN Automation (automated IS-IS/PnP underlay)**, and **Brownfield Discovery** intersect! Onboarding a greenfield branch (`C9300` stack out of boxes) differs fundamentally from onboarding an acquired manufacturing plant (`ACQ-OLDPLANT`) running live STP trunks, legacy VLANs, and production PLCs.',
    keyConcepts: [
      { term: 'Single-Switch PnP vs Automated LAN Automation (IS-IS)', detail: '**Standard PnP** bootstraps independent switches using static Day-0 templates (great for traditional L2/L3 branch closets). **LAN Automation** uses a configured Seed Switch Pair (`C9500`/`C9300`) + dedicated `LAN` IP pool to automatically PnP-discover downstream blank switches over L2 links, assign `/31` routed P2P links, build an IS-IS routed underlay, and stop automatically!' },
      { term: 'Brownfield Acquired Plant Rule (Discovery-Only First)', detail: 'NEVER trigger LAN Automation or PnP `write erase` onto live brownfield plants! LAN Automation pushes IS-IS underlay interfaces and expects blank edge switches; brownfield plants must onboard via Quarantine Discovery Area -> Backups -> Incremental Day-N standardization.' },
      { term: 'Branch WAN Handoff Synchronization', detail: 'In a brand-new branch with C8300 WAN router + C9300 access switches, confirm WAN management/DHCP Option 43 path reaches Catalyst Center BEFORE factory personnel plug in downstream access stacks!' }
    ],
    architectureDetails: [
      'LAN Automation Seed prerequisite trap: Starting LAN Automation while legacy STP switches or rogue DHCP servers sit downstream on the target seed VLAN causes IP conflicts or incomplete IS-IS P2P peer formation (`lan-automation` requires strictly blank switches!).',
      'Precondition & Risk Warning: NEVER initiate LAN Automation against an active production distribution switchport carrying live server/plant VLANs—seed port automation wipes trunk VLANs into `/31` P2P L3 routed links!',
      'Deterministic Rollback: Click **Stop LAN Automation** cleanly in Catalyst Center (`unlocking` seed ports only after verification), restore any errant seed interface from pre-change `flash:backup.cfg`, or switch brownfield sites cleanly back to passive Discovery monitoring.'
    ],
    cliConfigs: [
      {
        title: 'Greenfield New Branch vs Brownfield Acquired Plant Decision Matrix',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Discovery vs LAN Auto Playbook',
        code: `# === SCENARIO 1: Greenfield Branch Office (Blank C9300 Stack + WAN Ready) ===
#   -> Method: PnP (Option 43 / DNS pnpserver) -> Golden Image -> Minimal Day-0 -> Site Profiles
#   -> Precheck: Confirm clean blank flash (no startup-config), BOM serial pre-claimed, OOB available

# === SCENARIO 2: Greenfield Routed Campus Building (2-Core Seed + 20 Blank C9300 Closets) ===
#   -> Method: LAN Automation (Seed Switch -> /31 LAN Pool + IS-IS Routed Underlay -> Explicit STOP)
#   -> Precheck: Zero live hosts/switches on seed links; dedicated non-overlapping LAN pool reserved!

# === SCENARIO 3: Newly Acquired Manufacturing Plant (Live Production 24/6!) ===
#   -> Method: Read-Only SNMP/SSH Discovery inside Quarantine Area -> Backups -> Naming Hygiene -> Day-N!`
      },
      {
        title: 'Verifying LAN Automation Underlay Result Post-Stop (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12/17.15 (Seed & Discovered Switches)',
        code: `! Verify LAN Automation converted seed-to-access into clean /31 L3 IS-IS P2P links:
show isis neighbors
show ip interface brief | include Loopback0|TwentyFiveGigE
show pnp active`
      }
    ],
    expected: 'Simulated evidence: Clear workflow separation keeps existing brownfield sites on scoped Loopback0 Discovery + incremental Template compliance while limiting LAN Automation/PnP exclusively to greenfield underlay builds.',
    comparisonTable: {
      title: 'Selecting the Right Catalyst Center Onboarding Mechanism',
      headers: ['Onboarding Mechanism', 'Requires Blank Switch?', 'Target Use Case', 'Critical Hazard If Misused'],
      rows: [
        ['**Standard PnP Claim**', 'Yes (`write erase`)', 'New standalone/stack switches & new branches', 'Day-0 shutting down VLAN1 drops mid-bootstrap'],
        ['**LAN Automation (Seed)**', 'Yes (blank edges)', 'Greenfield routed access campus (`IS-IS /31`)', 'Converts live ports on Seed switches -> breaks existing L2 VLANs!'],
        ['**SNMP/SSH Discovery**', 'No (Live brownfield)', 'Existing plants & acquired factories (`ACQ`)', 'Pushing Switching Profiles blindly via Provision before backups']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Greenfield LAN Automation leaves 6 new access switches unreachable after clicking "Stop LAN Automation"',
        causes: ['Engineer clicked Stop prematurely *before* IS-IS routing and Loopback0 reachability converged across all hops, OR LAN pool lacked enough `/31` + `/32` addresses (`LAN` pool exhausted mid-run).'],
        resolution: ['Always size `LAN` IP pool generously (`>= 4x` links + loopbacks), wait for explicit Onboarding `Completed` status in LAN Automation UI BEFORE stopping, and verify `show isis neighbors` first!']
      },
      {
        symptom: 'New branch switch sits un-bootstrapped in shipping carton on site because WAN router DHCP pool forgot Option 43',
        causes: ['Router provisioning omitted `option 43 ascii "5A1D;B2;K4;I<VIP>;J443"` AND DNS lacked `pnpserver.<domain>` A-record inside internal resolvers.'],
        resolution: ['Add DNS `pnpserver` central A-record across regional DNS + add Option 43 cleanly to branch DHCP scope so PnP triggers without rolling site hands.']
      }
    ],
    interviewQA: [
      { q: 'When onboarding a newly acquired live manufacturing plant versus building a brand-new greenfield branch, which Catalyst Center onboarding workflows apply to each?', a: 'B1-B2: Use Discovery in a quarantine area for live acquired plants and Zero-Touch PnP for blank branches. Senior Detail: Never run PnP resets or LAN Automation on a live acquired factory because PnP requires blank switches (`write erase`) and LAN Automation converts seed uplinks into L3 `/31` IS-IS links. Use read-only Discovery in an M&A Staging Area for acquired sites, and PnP (or LAN Automation for blank routed buildings) on greenfield builds.', difficulty: 'Principal' },
      { q: 'What happens if your `LAN` IP pool runs out of `/31` P2P subnets halfway through a LAN Automation discovery wave?', a: 'Remaining downstream access switches receive DHCP addresses initially yet fail L3 IS-IS link provisioning cleanly; you must wait/stop safely, assign an additional non-overlapping `LAN` pool, and re-run cleanly.', difficulty: 'Senior' },
      { q: 'Why do network architects create a global DNS `pnpserver.<domain>` record even when most branches deploy DHCP Option 43?', a: 'DNS `pnpserver` serves as an automatic universal fallback whenever a local branch DHCP server (Windows/Infoblox/ISR) omits or mistypes the Option 43 string.', difficulty: 'Senior' },
      { q: 'Why should an engineer wait for explicit convergence verification (`show isis neighbors`) before clicking **Stop** in Catalyst Center LAN Automation?', a: 'Stopping early interrupts active PnP Day-0 pushes or leaves P2P loopback advertisement incomplete—isolating half-onboarded switches without SSH access.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Classify Greenfield Branch, Routed Seed & Brownfield Plant Onboarding Plans',
      objectives: ['3 synthetic onboarding profiles (New Branch C9300, Greenfield 20-Closet, Acquired Plant)'],
      steps: [
        'Match each profile explicitly to PnP vs LAN Automation vs Quarantine Discovery.',
        'Calculate required `/31` P2P + `/32` Loopback IP addresses in a `LAN` pool for a 20-switch dual-homed campus (`>= 40 P2P /31 + 22 /32`).',
        'Verify `option 43` and DNS `pnpserver` dual-fallback bootstrap hygiene.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center SD-Access LAN Automation Deployment Guide', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/tech_notes/cisco-catalyst-center-sda-lan-automation-deployment-guide.html' },
      { label: 'Network Plug and Play Troubleshooting Guide for Catalyst Center', url: REFS.pnpTshoot }
    ]
  });
})();
