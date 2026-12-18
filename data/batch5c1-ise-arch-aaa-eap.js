/**
 * Batch 5C.1 Enterprise Identity & Access Control (Cisco ISE 3.3/3.4, AAA, RADIUS/RadSec, TACACS+ & EAP Internals):
 * - Subcategory 1 (ise-deployment-lifecycle): 8 topics covering ISE 3.3/3.4 node personas (PAN/MnT/PSN/pxGrid),
 *   distributed WAN latency & sizing, Smart Licensing tiers, SNS/ESXi/AWS/Azure installation, Split vs Full upgrades,
 *   configuration vs operational backup/restore DR, ERS/OpenAPI/pxGrid 2.0/pxGrid Direct, and MnT/Syslog forensics.
 * - Subcategory 2 (ise-aaa-radius-tacacs-eap): 12 topics covering RADIUS wire anatomy & Blast-RADIUS defense,
 *   RadSec (TCP/2083) & DTLS, RADIUS least-outstanding/Audit-Session-Id/CoA correlation, TACACS+ RFC 8907 internals,
 *   802.1X EAPoL state machine & host-modes, EAP-TLS 1.3 RFC 9190, TEAP EAP Chaining, legacy PEAP/EAP-FAST & IoT MAB,
 *   Windows/macOS/Linux supplicants, EAP/RADIUS MTU fragmentation, AD/Entra ID/LDAP stores, and switch scale tuning.
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find(v => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') {
        vendor.estimatedHours += hours;
      }
    }
  };

  const iseCat = {
    id: 'identity-ise',
    name: 'Identity & Access Control (Cisco ISE 3.3 / 3.4)',
    icon: '🔐',
    summary:
      'Zero Trust Network Access with Cisco ISE 3.3/3.4: IBNS 2.0 (C3PL) on IOS-XE, EAP-TLS & TEAP EAP-Chaining, Profiling, dACLs, TrustSec SGTs, CoA, TACACS+, and ClearPass comparison.'
  };

  const lifecycleSub = {
    id: 'ise-deployment-lifecycle',
    name: 'Cisco ISE 3.3/3.4 Architecture, Personas, Sizing & Upgrades',
    summary:
      'Distributed ISE 3.3/3.4 persona decoupling (PAN/MnT/PSN/pxGrid), WAN RTT budgets and session scaling, Essentials/Advantage/Premier Smart Licensing, SNS/VM/AWS/Azure deployment, Split vs Full upgrades, Backup/DR restore, ERS/OpenAPI/pxGrid automation, and MnT/Syslog telemetry forensics.'
  };

  const aaaSub = {
    id: 'ise-aaa-radius-tacacs-eap',
    name: 'AAA Protocols, RADIUS/RadSec, TACACS+ & EAP Internals',
    summary:
      'Wire-level RADIUS AV-pairs and Message-Authenticator hardening, RadSec (TLS TCP/2083 & DTLS), least-outstanding load balancing and CoA session correlation, TACACS+ RFC 8907 internals, 802.1X EAPoL state machines, EAP-TLS 1.3 (RFC 9190), TEAP EAP Chaining, legacy PEAP/EAP-FAST containment, Windows/macOS/Linux supplicants, EAP/RADIUS fragmentation MTU tuning, AD/Entra ID/LDAP stores, and access switch storm tuning.'
  };

  // ===========================================================================
  // SUBCATEGORY 1: CISCO ISE 3.3/3.4 ARCHITECTURE, PERSONAS, SIZING & UPGRADES
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. ise34-personas-pan-mnt-psn-pxgrid
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    lifecycleSub,
    {
      id: 'ise34-personas-pan-mnt-psn-pxgrid',
      title: 'Cisco ISE 3.3/3.4 Node Personas: PAN, MnT, PSN, pxGrid & Dedicated Split Topologies',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect resilient Cisco ISE 3.3/3.4 distributed clusters by separating Policy Administration (PAN), Monitoring & Troubleshooting (MnT), Policy Service (PSN), and pxGrid 2.0/pxGrid Direct workloads across dedicated virtual or SNS appliances.',
      tags: ['ISE 3.4', 'PAN', 'MnT', 'PSN', 'pxGrid 2.0', 'pxGrid Direct', 'Cluster Architecture', 'Replication'],
      overview:
        'Small pilot deployments often run all four Cisco ISE personas—PAN, MnT, PSN, and pxGrid—on two standalone nodes, yet carrying that converged pattern past several thousand endpoints creates severe lock contention between database writes, high-rate syslog indexing, and live EAP-TLS/RADIUS processing. In ISE 3.3/3.4, enterprise clusters split control, observability, enforcement, and context-broker roles onto dedicated appliances or right-sized VMs so heavy MnT report queries or pxGrid bulk downloads never starve PSN UDP/1812 queues or stall PAN-to-PSN policy replication.',
      keyConcepts: [
        {
          term: 'Policy Administration Node (PAN) — Primary vs Secondary Control Plane',
          detail:
            'Hosts the authoritative Oracle policy database, Admin GUI, and write-capable ERS/OpenAPI surface. Primary PAN pushes incremental and full policy updates over TLS/TCP `12001` (`Sync` / replication channel) and Oracle `1521` to Secondary PAN and PSNs; Secondary PAN stays standby for policy writes and replicates MnT/policy metadata.'
        },
        {
          term: 'Monitoring & Troubleshooting (MnT) — Log Collector & CoA Proxy',
          detail:
            'Runs active/active syslog and ISE Messaging Service ingestion (`TCP/9093`/`9094` internal bus plus legacy `UDP/20514`), stores Live Logs and historical analytics in its reporting database, and issues operator-triggered CoA requests from the MnT UI through the owning PSN.'
        },
        {
          term: 'Policy Service Node (PSN) — Stateless-Style Enforcement Plane',
          detail:
            'Executes live RADIUS (`1812/1813`), RadSec (`2083`), TACACS+ (`49`), CoA (`1700`), Profiling probes (`DHCP`, `SNMP`, `HTTP`, `RADIUS`), Guest/BYOD portals (`8443`), Posture, and TrustSec SXP. PSNs cache compiled policies locally and continue authenticating endpoints even if both PANs go offline.'
        },
        {
          term: 'pxGrid 2.0 Broker & ISE 3.4 pxGrid Direct',
          detail:
            'pxGrid 2.0 (`TCP/8910` WebSockets/STOMP with mTLS) distributes live session, SGT, and profiling context to NGFWs, NDR, and SIEMs, and accepts Adaptive Network Control (ANC) quarantine actions. `pxGrid Direct` in ISE 3.3/3.4 polls external CMDB/ServiceNow REST APIs directly from PAN/PSN into Endpoint Identity Groups without maintaining a custom pxGrid agent.'
        },
        {
          term: 'Deployment Scale Tiers: Standalone vs 2-Node Converged vs Dedicated Split',
          detail:
            'Standalone (`1` node) fits lab/POC only. A 2-node converged deployment scales up to small campuses when combined endpoints stay well below small-node ceilings. Dedicated split deployments separate `2x PAN/MnT` (or `2x PAN + 2x MnT`) from `2–50x PSNs` and dedicated `2x pxGrid` nodes so analytics I/O never competes with authentication threads.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Separately scaling PAN, MnT, PSN, and pxGrid aligns each node with a single failure and resource domain. During interviews, highlight that Primary PAN is Active/Standby for configuration writes while MnT is Active/Active for syslog ingestion (NADs should log to both MnTs or rely on PSN-to-MnT messaging), and PSNs form horizontally scaled enforcement pools.',
        'Preconditions: Synchronize NTP (`stratum <= 3`) and forward/reverse DNS (`A` + `PTR`) across all ISE nodes before registration; install System Certificates with matching SANs and `EAP Authentication`, `Admin`, `pxGrid`, and `SAML` usages; verify bidirectional firewall permits for `TCP/443`, `TCP/1521`, `TCP/12001`, `TCP/9093-9094`, and `TCP/8910` across management subnets.',
        'Platform Limits: A single large distributed ISE 3.4 deployment supports up to `2` PANs, `2` MnTs, `4` pxGrid nodes, and up to `50` PSNs (supporting up to `2,000,000` concurrent endpoints on `SNS-3795`/Large VM topologies with dedicated PAN/MnT/pxGrid). Never assign `pxGrid` and `Primary PAN` together on high-churn deployments above `50,000` concurrent sessions.',
        'Operational Risk Warning: Do not deregister a Secondary PAN or swap Primary PAN roles while `Sync` status shows `In Progress` or while bulk ERS/OpenAPI imports are executing—partial replication leaves PSNs running stale authorization rules or invalid NAD shared secrets until manual full-sync completes.',
        'Deterministic Rollback: Before promoting a standalone node into a distributed deployment or separating personas, capture a full Configuration Backup (`Administration > System > Backup & Restore`) and record `show application status ise`; if persona registration or replication stalls, deregister the newly added secondary peer from Primary PAN (`Deployment > Nodes > Deregister`), restore node persona flags, and verify `Sync` returns to `Completed`.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 Dedicated Split Persona Verification & Internal Service Health Commands',
          platform: 'Cisco ISE 3.4 ADE-OS CLI',
          code: `! === Verify ISE Node Persona Services, Replication & Certificate Bindings ===
show application status ise
show ports
show ntp
nslookup ise-pan1.ise.lab.internal
nslookup ise-mnt1.ise.lab.internal
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-pan1/admin# show application status ise
! ISE PROCESS NAME                       STATE            PROCESS ID
! --------------------------------------------------------------------
! Database Listener                      running          4112
! Database Server                        running          68 PROCESSES
! Application Server                     running          9842
! Profiler Database                      running          5301
! ISE Indexing Engine                    running          10412
! AD Connector                           running          11290
! M&T Session Database                   disabled (dedicated PAN role)
! M&T Log Collector                      disabled (dedicated PAN role)
! Certificate Authority Service          running          12018
! pxGrid Infrastructure Service          disabled (dedicated pxGrid node)
!
! ise-psn1/admin# show application status ise
! Application Server                     running          8410
! ISE Messaging Service                  running          9104
! Profiler Database                      running          5122
! PassiveID WMI Service                  running          7419`
        },
        {
          title: 'ISE 3.4 Dedicated Split Deployment Topology & Inter-Node Firewall Policy Model',
          platform: 'Cisco ISE 3.4 Deployment Architecture',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- Logical Node Matrix (corp.example / ise.lab.internal) ---
! Node               FQDN                            IP             Personas
! ise-pan1           ise-pan1.ise.lab.internal       10.200.50.11   Primary PAN
! ise-pan2           ise-pan2.ise.lab.internal       10.200.51.11   Secondary PAN
! ise-mnt1           ise-mnt1.ise.lab.internal       10.200.50.12   Primary MnT
! ise-mnt2           ise-mnt2.ise.lab.internal       10.200.51.12   Secondary MnT
! ise-pxg1           ise-pxg1.ise.lab.internal       10.200.50.13   pxGrid Primary
! ise-psn1..4        ise-psn1..4.ise.lab.internal    10.200.50/51.21-22 Dedicated PSN
!
! --- Mandatory Inter-Node TCP Flows (PAN <-> MnT <-> PSN <-> pxGrid) ---
! permit tcp 10.200.50.0/23 10.200.50.0/23 eq 443     ! GUI / Admin / Sync API
! permit tcp 10.200.50.0/23 10.200.50.0/23 eq 1521    ! Oracle DB Replication
! permit tcp 10.200.50.0/23 10.200.50.0/23 eq 12001   ! JGroups / Policy Sync
! permit tcp 10.200.50.0/23 10.200.50.0/23 range 9093 9094 ! ISE Messaging Service
! permit tcp 10.200.50.0/23 10.200.50.0/23 eq 8910    ! pxGrid 2.0 WebSocket/STOMP`
        }
      ],
      expected:
        'Simulated evidence: `show application status ise` on `ise-pan1` confirms `Database Server` and `Application Server` are `running` while M&T and pxGrid daemons remain offloaded to `ise-mnt1/2` and `ise-pxg1`, and inter-node `TCP/1521`, `TCP/12001`, and `TCP/9093-9094` synchronization completes cleanly.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 Deployment Topologies & Persona Isolation Trade-Offs',
        headers: ['Deployment Model', 'Node Placement', 'Max Concurrent Scale Profile', 'Failure & Resource Blast Radius'],
        rows: [
          ['2-Node Converged', 'Both nodes run PAN+MnT+PSN (+optional pxGrid)', 'Small campus / branch hubs (< 20K–50K)', 'MnT reports or pxGrid queries share CPU/disk I/O with live RADIUS'],
          ['Medium Hybrid Split', '2x PAN+MnT + N dedicated PSNs (+pxGrid)', 'Mid-sized enterprise (50K–250K)', 'PSNs isolated from GUI/MnT; PAN and MnT still share disk IOPS'],
          ['Large Dedicated Split', '2x PAN + 2x MnT + 2x pxGrid + up to 50x PSNs', 'Global enterprise (up to 2M endpoints)', 'Full isolation between policy writes, analytics I/O, pub-sub, and AAA'],
          ['Split + Node Groups', 'Dedicated split with regional PSN Node Groups', 'Multi-region WAN enterprises', 'Localizes SXP/Profiling/Session cache within each region']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'PSNs continue authenticating existing NADs, yet newly added Catalyst switches or updated Authorization Profiles fail to take effect across one DC',
          causes: [
            'Inter-node firewall or asymmetric routing dropped `TCP/12001` or `TCP/1521` between Primary PAN and the affected PSN, leaving the PSN stuck in `Replication Stopped` or `Out of Sync`.',
            'Clock skew exceeding `5 minutes` or an expired `Admin` / `Messaging` certificate broke TLS replication.'
          ],
          resolution: [
            'Inspect `Administration > System > Deployment` sync status and test `show ntp` plus TCP reachability (`traceroute` / firewall logs) on `1521`, `12001`, and `9093-9094`.',
            'Verify node certificates under `Certificates > System Certificates` and initiate `Sync` from Primary PAN once transport and NTP are restored.'
          ]
        },
        {
          symptom:
            'ISE Live Logs stop displaying new authentications in the GUI even though endpoints authenticate successfully via PSNs',
          causes: [
            '`ISE Messaging Service` (`TCP/9093-9094`) or `M&T Log Collector` stalled on Primary MnT, or MnT disk filled due to unpurged reports/core dumps.',
            'Dedicated PSN failed over logging buffer toward Secondary MnT while operator viewed only Primary MnT.'
          ],
          resolution: [
            'Run `show application status ise` and `show disks` on both MnT nodes to check `M&T Log Collector` and `/opt` disk utilization.',
            'Restart stalled MnT collector via `application stop ise` / `application start ise` during an approved window, or clear excess telemetry/core archives first.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does decoupling MnT onto dedicated nodes materially protect live 802.1X authentication performance on large Cisco ISE clusters?',
          a: 'MnT performs heavy continuous disk writes for session logging and bursty read queries for historical reports and Live Logs. Moving MnT off PAN and PSNs isolates high disk IOPS and JVM heap spikes so RADIUS/EAP-TLS packet threads on PSNs and policy transactions on Primary PAN experience predictable low latency.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens to live wired and wireless 802.1X authentications if both Primary and Secondary PAN go offline simultaneously for two hours?',
          a: 'Existing PSNs retain a local replica of the policy database, NAD definitions, and identity source connectors, so active 802.1X, MAB, TACACS+, and SGT enforcement continue authenticating against PSNs. Only administrative writes, ERS/OpenAPI mutations, new Guest sponsor approvals tied to PAN, and certificate issuance from the internal ISE CA are unavailable until a PAN returns.',
          difficulty: 'Principal'
        },
        {
          q: 'How does ISE 3.4 `pxGrid Direct` differ operationally from a traditional `pxGrid 2.0` integration?',
          a: 'Traditional pxGrid 2.0 acts as a bidirectional WebSocket/STOMP broker where external tools subscribe to ISE session/SGT topics or push ANC actions. `pxGrid Direct` flips the model for asset visibility: ISE natively pulls JSON attributes from external CMDBs (such as ServiceNow) over HTTPS into Endpoint Identity Dictionaries without deploying or maintaining an intermediary pxGrid client.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can two separate ISE nodes running `Primary PAN` and `Primary MnT` still allow operators to trigger manual CoA from the Live Logs GUI?',
          a: 'When an administrator triggers a CoA from the MnT Live Logs view, MnT looks up the `Authentication PSN` that owns that `Audit-Session-Id` and proxies the CoA request via internal messaging/API to that owning PSN, which then transmits the UDP `1700` CoA packet to the NAD using the PSN’s configured IP and shared secret.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Dedicated Split ISE 3.4 Persona Health & Replication Plane',
        objectives: [
          'Verify persona service mapping (`PAN`, `MnT`, `PSN`, `pxGrid`) via ADE-OS CLI.',
          'Audit inter-node replication ports and verify survivability when PAN is temporarily unreachable from a test PSN.'
        ],
        steps: [
          'Run `show application status ise` and `show ntp` on each ISE node and confirm only persona-appropriate services are `running`.',
          'Confirm forward and reverse DNS (`A` and `PTR`) resolve consistently for every node FQDN in `ise.lab.internal`.',
          'Inspect `Deployment > Nodes` sync status, make a benign Endpoint Identity Group test entry on Primary PAN, and confirm replication completes on all PSNs within seconds.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Cisco pxGrid',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_pxgrid.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 2. ise-sizing-latency-distributed-wan
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    lifecycleSub,
    {
      id: 'ise-sizing-latency-distributed-wan',
      title: 'ISE Distributed Sizing, WAN RTT Budgets, Node Groups & Multi-Region PSN Placement',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Size Cisco ISE 3.3/3.4 deployments accurately across concurrent sessions, authentications-per-second (TPS), WAN round-trip latency boundaries, PSN Node Groups, and Active Directory proximity.',
      tags: ['ISE Sizing', 'WAN RTT', 'Node Groups', 'PSN Placement', 'SNS-3755', 'SNS-3795', 'Scalability', 'AD Latency'],
      overview:
        'Most enterprise ISE bottlenecks are not caused by raw concurrent endpoint counts alone—they occur when architects ignore authentication burst rates (TPS), WAN round-trip time (RTT) between PSNs and Active Directory/PKI responders, or inter-node replication limits across continents. An EAP-TLS authentication exchanges 8–14 sequential round trips between supplicant, switch, PSN, AD/OCSP, and back; adding 180 ms of WAN RTT to every hop turns sub-second onboarding into a timeout storm during shift changes or campus power recovery.',
      keyConcepts: [
        {
          term: 'Concurrent Sessions vs Authentication Rate (TPS) vs Feature Tax',
          detail:
            'Hardware and VM sizing depends on peak `Auth/sec` (TPS) as much as total active endpoints. Enabling heavy Profiler probes (`SNMP`, `HTTP`, `NMAP`), Posture assessment, and TrustSec SXP simultaneously on a PSN reduces its sustainable TPS compared to pure RADIUS 802.1X.'
        },
        {
          term: 'Cisco Official WAN RTT Limits (`<= 300 ms` Inter-Node, `< 100 ms` AD/NAD Ideal)',
          detail:
            'ISE inter-node latency (PAN-to-PSN/MnT) must stay `<= 300 ms` RTT with minimal jitter and zero packet fragmentation so Oracle/JGroups replication does not stall. NAD-to-PSN and PSN-to-AD/OCSP links should stay well under `100 ms` (ideally `< 20–50 ms` local DC) to avoid supplicant `supp-timeout` expiration.'
        },
        {
          term: 'PSN Node Groups for Regional Session & SXP Affinity',
          detail:
            'Grouping regional PSNs into a `Node Group` keeps distributed profiling ownership, TrustSec SXP bindings, and endpoint attribute synchronization inside that regional cluster while still replicating global policy from central PANs.'
        },
        {
          term: 'SNS-37xx / VM Sizing Profiles (`Eval`, `Small`, `Medium`, `Large`)',
          detail:
            'ISE ships with hardware/VM profiles: `SNS-3715` / `Small VM` (16 vCPU, 32 GB RAM), `SNS-3755` / `Medium VM` (24 vCPU, 96 GB RAM), and `SNS-3795` / `Large VM` (48 vCPU, 256 GB RAM). Matching VM specs strictly—rather than under-allocating vCPU/RAM—unlocks higher JVM heap allocations and higher concurrent session tables.'
        },
        {
          term: 'Regional PSN vs Central PSN over WAN/SD-WAN',
          detail:
            'Medium campuses (`>= 500–1,000` users or high-RTT WAN `> 80–100 ms`) warrant local/regional PSNs paired with local Read-Only/Writable AD Domain Controllers and local OCSP/CRL mirrors, whereas small low-RTT (`< 40 ms`) branches authenticate cleanly across dual WAN circuits to regional hub PSNs.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects size ISE along four orthogonal axes: (1) peak authentications per second during building shift starts or power restoration, (2) concurrent endpoint count across wired/wireless/VPN, (3) WAN RTT to PAN, MnT, AD, and OCSP, and (4) feature load (Profiling, Posture, TACACS+, TrustSec). Always place PSNs close to both the NADs and the identity/revocation dependencies (AD DCs and OCSP/CRL servers).',
        'Preconditions: Inventory peak endpoint boot storms (`ports * switches`), measure p95/p99 WAN RTT and packet loss between regions and central PAN/MnT, confirm local AD Site & Services subnets map each PSN to its nearest healthy Domain Controller, and benchmark VM storage latency (`< 5 ms` write latency, `>= 500 MB/s` sequential disk throughput).',
        'Platform Limits: Exceeding `300 ms` RTT between PAN and remote PSNs induces Oracle `ORA-` replication timeouts and queue backlogs; running a `Medium` VM (`96 GB` RAM) in a `Large` deployment without `256 GB` RAM throttles JVM garbage collection and causes MnT/PSN restarts under heavy load. Cisco caps a single ISE deployment at `50` PSNs and `2,000,000` concurrent active sessions on dedicated Large/SNS-3795 topologies.',
        'Operational Risk Warning: Placing a remote PSN in Asia or Europe while pointing its Active Directory join or OCSP responder back to a US datacenter (`180 ms` RTT) defeats local PSN placement—every single EAP-TLS or TEAP session stalls waiting on transoceanic Kerberos/LDAP/OCSP round trips.',
        'Deterministic Rollback: When a new regional PSN or Node Group suffers high replication lag or AD timeout spikes, redirect regional NAD `aaa group server radius` priority temporarily back to the closest healthy hub PSN pair, remove the troubled PSN from the regional Node Group, and verify `show aaa servers` plus MnT latency metrics stabilize before re-introducing it.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 Disk/Hardware Profile & Inter-Node RTT Validation Commands',
          platform: 'Cisco ISE 3.4 ADE-OS CLI',
          code: `! === Validate Hardware Resources, Disk I/O Speed & WAN RTT to PAN/AD ===
show inventory
show memory
show cpu usage
tech-support disk-benchmark
ping 10.200.50.11 count 20
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-eu-psn1/admin# show inventory
! Appliance Model: ISE-VM-K9 (Large Profile: 48 vCPU, 256 GB RAM, 1.2 TB Disk)
!
! ise-eu-psn1/admin# ping 10.200.50.11 count 5
! PING 10.200.50.11 (10.200.50.11) 56(84) bytes of data.
! 64 bytes from 10.200.50.11: icmp_seq=1 ttl=59 time=94.2 ms
! 64 bytes from 10.200.50.11: icmp_seq=2 ttl=59 time=94.5 ms
! --- 10.200.50.11 ping statistics ---
! 5 packets transmitted, 5 received, 0% packet loss, rtt min/avg/max/mdev = 94.1/94.4/94.8/0.3 ms`
        },
        {
          title: 'Catalyst 9300 Regional PSN Ordering & AD Site-Aware NAD Configuration',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Prioritize Regional EU PSNs Ahead of Central Hub PSNs ===
radius server ISE-EU-PSN1
 address ipv4 10.210.50.21 auth-port 1812 acct-port 1813
 timeout 3
 retransmit 2
 automate-tester username ise-probe idle-time 5
 key 7 <REDACTED>
!
radius server ISE-US-PSN1
 address ipv4 10.200.50.21 auth-port 1812 acct-port 1813
 timeout 4
 retransmit 2
 automate-tester username ise-probe idle-time 5
 key 7 <REDACTED>
!
aaa group server radius ISE_EU_REGION
 server name ISE-EU-PSN1
 server name ISE-US-PSN1
 deadtime 5
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-EU-01# show aaa servers
! RADIUS: id 1, priority 1, host 10.210.50.21, auth-port 1812, acct-port 1813
!      State: current UP, duration 184220s, previous duration 0s
!      Avg Response Time: 14 ms, Authen Requests: 49210, Timeouts: 2
! RADIUS: id 2, priority 2, host 10.200.50.21, auth-port 1812 acct-port 1813
!      State: current UP, Avg Response Time: 108 ms (Standby Backup)`
        }
      ],
      expected:
        'Simulated evidence: `show inventory` confirms the Large ISE VM sizing (`48 vCPU / 256 GB`), inter-region RTT to Primary PAN measures `94.4 ms` (well below the `300 ms` limit), and `show aaa servers` on `C9300-EU-01` confirms `14 ms` average response against local `ISE-EU-PSN1` with `ISE-US-PSN1` held as standby.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 Appliance / VM Sizing & Feature Capacity Matrix',
        headers: ['Platform / VM Tier', 'Compute & Memory Footprint', 'Recommended Role in Enterprise', 'Key Scaling Bottleneck to Watch'],
        rows: [
          ['SNS-3715 / Small VM', '16 vCPU, 32 GB RAM, 600 GB+', 'Lab, small standalone, or small branch PSN', 'Low JVM heap ceiling for Profiler/MnT'],
          ['SNS-3755 / Medium VM', '24 vCPU, 96 GB RAM, 1.2 TB+', 'Dedicated PAN, pxGrid, or mid-size regional PSN', 'CPU saturation under Posture + heavy TLS 1.3'],
          ['SNS-3795 / Large VM', '48 vCPU, 256 GB RAM, 2.4 TB+', 'Dedicated MnT or high-TPS DC/Campus PSN', 'Requires 10G NIC & >= 500 MB/s disk IOPS'],
          ['Regional PSN Node Group', '2+ Medium/Large PSNs per geo', 'Multi-continent deployments (`WAN RTT < 300 ms`)', 'Local AD DC + OCSP replica must sit co-located']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Regional EU branch laptops take 12–18 seconds to pass 802.1X EAP-TLS or hit `5440 Endpoint abandoned EAP session` despite deploying local `ISE-EU-PSN1`',
          causes: [
            'Active Directory Sites and Services lacked subnet mapping for `10.210.50.0/24`, causing `ISE-EU-PSN1` to query Domain Controllers across a `140 ms` transatlantic WAN.',
            'Or the Certificate Authentication Profile pointed OCSP/CRL URLs only to a central US responder without a local HTTP CDP/OCSP VIP.'
          ],
          resolution: [
            'Check ISE `AD Diagnostic Tool` and `ise-psc.log` / Live Log authentication latency breakdown (`AD lookup time` vs `OCSP time`).',
            'Map `10.210.50.0/24` to the EU AD Site in AD Sites & Services and deploy a local OCSP/CDP HTTP responder or CRL cache.'
          ]
        },
        {
          symptom:
            'Remote Asia-Pacific PSN frequently shows `Replication Queue Full` and fails policy syncs from Primary PAN in North America',
          causes: [
            'WAN RTT exceeded `300 ms` or experienced packet loss/PMTUD drops over an un-tuned IPsec tunnel.',
            'Underlying VM storage exceeded `15 ms` write latency during Oracle replication commits.'
          ],
          resolution: [
            'Measure ICMP RTT with DF bit (`ping -M do -s 1472`) and run `tech-support disk-benchmark` on the PSN CLI.',
            'Correct WAN MTU/QoS prioritization for `TCP/1521` & `TCP/12001`, or split into an independent regional ISE deployment if RTT permanently exceeds `300 ms`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a 150 ms WAN RTT impact an EAP-TLS 802.1X onboarding much more severely than a simple MAB authentication?',
          a: 'MAB completes in a single RADIUS `Access-Request` / `Access-Accept` exchange (1 RTT), whereas EAP-TLS requires 8–14 sequential round trips across EAPoL, fragmented TLS certificate messages, AD SID lookup, and OCSP validation. Multiplying 150 ms across a dozen serial round trips pushes total auth time close to supplicant and switch `supp-timeout` thresholds.',
          difficulty: 'Senior'
        },
        {
          q: 'What are the exact architectural prerequisites for putting a PSN behind a 180 ms WAN link from Primary PAN in a single ISE deployment?',
          a: 'Inter-node RTT must remain under `300 ms` with clean MTU (`1500` bytes without silent fragment drops) and QoS protection for `1521`/`12001`, and the remote region MUST have co-located Active Directory Domain Controllers (mapped via AD Sites and Services) plus local OCSP/CDP reachability so live authentications never traverse the WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'When should a Principal architect deploy two completely separate ISE PAN deployments across continents instead of one global deployment with regional PSNs?',
          a: 'When inter-region WAN RTT exceeds `300 ms`, when data-sovereignty/GDPR mandates prohibit MnT user logs or endpoint telemetry from replicating across regions, or when peak global endpoint count exceeds single-deployment limits (`2,000,000` endpoints / `50` PSNs).',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cisco require matching exact vCPU, RAM, and thick disk IOPS reservations on ISE virtual appliances instead of allowing hypervisor memory ballooning?',
          a: 'ISE runs an in-memory JVM application server, Oracle database, and high-throughput profiling/MnT buffers; hypervisor CPU overcommit or memory ballooning causes garbage-collection pauses (`Stop-the-World`) that drop UDP RADIUS packets and break JGroups cluster keepalives, falsely triggering split/dead-node alarms.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Measure ISE Hardware Sizing Readiness & AD Site Latency',
        objectives: [
          'Verify VM/appliance disk throughput and inter-node RTT budgets.',
          'Observe RADIUS response latency differences between local vs WAN PSNs.'
        ],
        steps: [
          'Execute `tech-support disk-benchmark` and `show inventory` on the test ISE VM and verify compute matches `Small`, `Medium`, or `Large` baselines.',
          'Run `show aaa servers` on the edge Catalyst switch before and after reordering a local PSN vs remote PSN in `aaa group server radius`.',
          'In ISE `Administration > Identity Management > Active Directory > Diagnostic Tool`, verify the PSN binds to the lowest-RTT regional Domain Controller.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring RADIUS (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 3. ise-licensing-essentials-adv-premier
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    lifecycleSub,
    {
      id: 'ise-licensing-essentials-adv-premier',
      title: 'Cisco ISE 3.x Licensing Tiers (Essentials, Advantage, Premier), Device Admin & Smart Licensing',
      level: 'Senior',
      studyTime: '2h',
      reviewDate: '2026-12-18',
      designBrief:
        'Map Cisco ISE 3.x features accurately across Essentials, Advantage, Premier, Device Admin, and VM/Node licenses under Smart Licensing Using Policy (SLUP) without unexpected compliance lockouts.',
      tags: ['ISE Licensing', 'Essentials', 'Advantage', 'Premier', 'Device Admin', 'Smart Licensing', 'SLUP', 'CSSM'],
      overview:
        'Cisco ISE 3.x retired legacy Base/Plus/Apex perpetual PAKs in favor of concurrent session subscription tiers—Essentials, Advantage, and Premier—alongside node-level VM and TACACS+ Device Admin entitlements managed through Smart Licensing Using Policy (SLUP). Architects routinely over-buy Premier for every IoT sensor that only needs Essentials, or accidentally consume Advantage/Premier seats across an entire campus by leaving profiling or posture checks enabled globally.',
      keyConcepts: [
        {
          term: 'Concurrent Endpoint Session Tiers (`Essentials`, `Advantage`, `Premier`)',
          detail:
            '`Essentials` covers core 802.1X, MAB, Guest, basic TrustSec SGT assignment, and RADIUS. `Advantage` adds Profiler, BYOD/MyDevices, MDM/UEM integration, pxGrid/pxGrid Direct, and TrustSec orchestration (note: `Advantage` embeds `Essentials`). `Premier` adds Endpoint Posture/Compliance and Threat-Centric NAC (TC-NAC) (and embeds `Advantage` + `Essentials`).'
        },
        {
          term: 'ISE VM Licenses vs Physical SNS Appliances',
          detail:
            'Physical SNS-36xx/37xx appliances include hardware node entitlement, whereas virtual machines (ESXi/KVM/AWS/Azure) require one `ISE-VM-S/M/L` subscription per VM node based on its compute tier regardless of endpoint count.'
        },
        {
          term: 'Device Admin (`TACACS+`) Per-Node Entitlement',
          detail:
            'Enabling the Device Admin Work Center (`TACACS+` on `TCP/49`) requires a dedicated `ISE Device Admin` license on the deployment (`1` per deployment or per enabled TACACS+ PSN depending on SKU rules) and is independent of Essentials/Advantage/Premier endpoint counts.'
        },
        {
          term: 'Smart Licensing Using Policy (SLUP) & Air-Gapped Reporting',
          detail:
            'ISE 3.x SLUP connects to Cisco Smart Software Manager (CSSM) directly, via an HTTPS proxy, or via CSSM On-Premises / offline RUM (`Resource Utilization Measurement`) files. Unlike strict legacy enforcement, SLUP tracks actual peak concurrent consumption and notifies admins via compliance alerts without arbitrarily dropping live 802.1X logins during temporary license bursts.'
        },
        {
          term: 'Avoiding Accidental Tier Consumption (MAB IoT vs Corporate PCs)',
          detail:
            'A single authentication event only consumes the highest tier triggered for that active session: if an IP camera only uses MAB + static Identity Group (`Essentials`), it does NOT consume an `Advantage` or `Premier` seat—unless global Profiling or Posture policies evaluate/assign attributes to it.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: ISE 3.x licensing is concurrent, not named-user or total-MAC-database-size. Explain clearly that a 20,000-device campus where 12,000 endpoints are active at 11:00 AM only needs ~12,000–13,000 concurrent licenses—and splitting tiers (e.g., `10,000 Premier` for laptops + `5,000 Essentials` for IoT/printers without posture) saves significant OpEx when authorization policies isolate Posture/Profiling rules properly.',
        'Preconditions: Audit active feature dependencies before ordering SKUs (confirm whether `pxGrid`, `Profiler`, `BYOD`, `TrustSec`, `Posture`, or `TACACS+` are required), verify CSSM Virtual Account alignment, and confirm firewall egress (`TCP/443` to `smartreceiver.cisco.com`) or CSSM On-Premises / offline RUM schedule.',
        'Platform Limits: Peak concurrent license consumption tracks simultaneous active RADIUS/Posture/BYOD sessions across the entire deployment; dual-homed endpoints connecting on both wired Ethernet and Wi-Fi simultaneously consume `2` concurrent endpoint seats (unless they share an identical session profile or single active interface). Missing a `Device Admin` license disables TACACS+ Work Center policy edits.',
        'Operational Risk Warning: Enabling `ISE Profiler` probes across all VLANs or leaving `Posture` conditions in default catch-all Policy Sets causes headless printers and guest phones to consume expensive `Advantage` / `Premier` seats unnecessarily—and disabling Smart Licensing registration without exporting RUM reports causes prolonged compliance warnings.',
        'Deterministic Rollback: If a newly activated `Advantage` or `Premier` evaluation/feature causes unintended license overconsumption, disable the specific Profiler probe or scope the Posture/BYOD authorization policy back to the targeted `Corporate-Workstations` Identity Group, re-sync Smart Licensing (`Administration > System > Licensing`), and verify `Consumed Count` drops in the next polling cycle.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 Smart Licensing Status & Endpoint Consumption Audit Commands',
          platform: 'Cisco ISE 3.4 CLI & GUI Model',
          code: `! === Verify ISE Smart Licensing Transport, RUM Sync & Active Feature Usage ===
show license status
show application status ise
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-pan1/admin# show license status
! Smart Licensing Using Policy: ENABLED
! Transport Type: Direct (https://smartreceiver.cisco.com/licservice/license)
! Virtual Account: CORP-ENT-NAC-PROD
! Last ACK Received: 2026-12-18 08:15:02 UTC (Next Report: 2026-12-19 08:15:02 UTC)
!
! License Usage Summary (Peak Concurrent):
!   ISE-ESSENTIALS : 4,210 active  (Purchased: 6,000) -> COMPLIANT
!   ISE-ADVANTAGE  : 7,840 active  (Purchased: 9,000) -> COMPLIANT
!   ISE-PREMIER    : 5,110 active  (Purchased: 6,000) -> COMPLIANT
!   ISE-VM-LARGE   : 6 nodes       (Purchased: 6)     -> COMPLIANT
!   ISE-DEV-ADMIN  : 1 active      (Purchased: 1)     -> COMPLIANT`
        },
        {
          title: 'Offline Air-Gapped RUM Export & CSSM On-Premises Sync Workflow',
          platform: 'Cisco ISE 3.4 Air-Gapped SLUP',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- GUI Workflow for Air-Gapped Enterprises ---
! 1. Administration > System > Licensing > Smart Licensing:
!    Set Transport Mode = Offline (or SSM On-Premises: https://cssm.corp.internal)
! 2. Click "Generate Usage Report (RUM)" -> Downloads ise_rum_20261218.tar
! 3. Upload RUM file to Cisco CSSM Portal -> Download ACK file (ack_20261218.xml)
! 4. Import ACK file back into ISE > Licensing > Upload Authorization/ACK
!
! --- Policy Scoping Guardrail to Save Advantage/Premier Licenses ---
! Policy Set 1 (IoT-MAB): If Wired_MAB AND IdentityGroup=Static-Cameras -> Permit_Camera_VLAN (Essentials ONLY)
! Policy Set 2 (Corp-Dot1X): If TEAP/EAP-TLS AND Posture=Compliant -> Permit_Corp_SGT (Premier)`
        }
      ],
      expected:
        'Simulated evidence: `show license status` confirms `Smart Licensing Using Policy: ENABLED` with separate concurrent counts across `ISE-ESSENTIALS (4,210)`, `ISE-ADVANTAGE (7,840)`, `ISE-PREMIER (5,110)`, `ISE-VM-LARGE (6)`, and `ISE-DEV-ADMIN (1)` all reporting `COMPLIANT`.',
      comparisonTable: {
        title: 'Cisco ISE 3.x Licensing Tiers Feature & Entitlement Comparison',
        headers: ['Feature / Capability', 'Essentials', 'Advantage (Includes Essentials)', 'Premier (Includes Advantage)', 'Device Admin'],
        rows: [
          ['802.1X / MAB / Guest Portals', 'Included', 'Included', 'Included', 'Not included'],
          ['Basic TrustSec SGT Assignment', 'Included', 'Included', 'Included', 'Not included'],
          ['Profiling / BYOD / MDM / pxGrid', 'No', 'Included', 'Included', 'Not included'],
          ['Posture Assessment / TC-NAC', 'No', 'No', 'Included', 'Not included'],
          ['TACACS+ CLI/RBAC Device Admin', 'No', 'No', 'No', 'Dedicated License']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Smart Licensing dashboard reports unexpected `ISE-ADVANTAGE` or `ISE-PREMIER` license overage even though only 5,000 laptops run Posture',
          causes: [
            'Endpoint Profiling probes (`DHCP`/`RADIUS`/`HTTP`) were left enabled globally, tagging 8,000 IoT/printer sessions with profiled attributes (`Advantage` consumption).',
            'Employees docked on wired Ethernet AND connected to corporate Wi-Fi concurrently consume two simultaneous seats per person.'
          ],
          resolution: [
            'Review `Administration > System > Licensing > License Consumption` breakdown by MAC/endpoint feature.',
            'Disable unnecessary wireless SSIDs or scope Profiling/Posture policies exclusively to target Identity Groups.'
          ]
        },
        {
          symptom:
            'ISE 3.4 Smart Licensing registration fails behind an enterprise SSL-inspecting proxy (`SSL Handshake Error`)',
          causes: [
            'Perimeter proxy replaces the `smartreceiver.cisco.com` certificate with an internal Proxy Sub-CA not imported into ISE `Trusted Certificates`.',
            'Or proxy requires NTLM/Kerberos auth unsupported by ISE SLUP transport.'
          ],
          resolution: [
            'Import the Enterprise Proxy Root/Sub-CA into `Administration > System > Certificates > Trusted Certificates` (or whitelist `smartreceiver.cisco.com` from SSL inspection), or switch to CSSM On-Premises / Offline RUM reporting.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If an enterprise runs 10,000 corporate laptops with 802.1X + Posture and 6,000 IoT sensors using static MAB without profiling, do they need 16,000 `Premier` licenses?',
          a: 'No. Because ISE 3.x licensing tracks concurrent consumption per active feature set, the 10,000 laptops with Posture consume `Premier` licenses while the 6,000 static-MAB sensors only consume `Essentials` licenses—provided global Profiling and Posture rules do not evaluate or touch those IoT endpoints.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the operational difference between an `ISE-VM` license and an `ISE-ESSENTIALS` / `ADVANTAGE` / `PREMIER` license?',
          a: 'The `ISE-VM` license entitles the virtual machine compute footprint itself (`Small`, `Medium`, or `Large` per VM node; physical SNS appliances already include hardware entitlement), whereas `Essentials`, `Advantage`, and `Premier` entitle concurrent authenticated endpoint sessions across the cluster.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can a single employee walking into an office with a docked ThinkPad consume two concurrent ISE licenses simultaneously?',
          a: 'ISE licenses active concurrent RADIUS sessions by unique endpoint MAC address (`Calling-Station-Id`) and NAS session context. When a laptop connects to wired `802.1X` on the dock MAC and simultaneously stays associated to corporate Wi-Fi on its WLAN MAC, two concurrent sessions exist on PSNs and consume two seats.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Smart Licensing Using Policy (SLUP) protect campus uptime if an ISE cluster loses internet access to Cisco CSSM for 60 days?',
          a: 'SLUP in ISE 3.x does not hard-block live 802.1X/MAB/TACACS+ authentications upon temporary CSSM communication loss or transient overage. Operators receive compliance alerts and can export offline `RUM` usage reports for manual upload to CSSM or route through a local CSSM On-Premises satellite.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audit ISE 3.4 Smart Licensing Tier Consumption & Policy Scoping',
        objectives: [
          'Inspect `show license status` and correlate active sessions with `Essentials`/`Advantage`/`Premier` tiers.',
          'Verify how scoping Profiling/Posture rules affects tier consumption.'
        ],
        steps: [
          'Run `show license status` on Primary PAN and record active peak counts per tier.',
          'Open `Administration > System > Licensing` and inspect which endpoints are triggering `Advantage` (Profiling/pxGrid) vs `Premier` (Posture).',
          'Test switching Smart Licensing transport between Direct/Proxy and Offline RUM export/import in a lab deployment.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE Licensing Guide',
          url: 'https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/ise-licensing-guide-og.html'
        },
        {
          label: 'Cisco ISE 3.4 Release Notes',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/release_notes/b_ise_34_RN.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Basic Setup',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_basic_setup.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 4. ise-install-sns-vm-azure-aws
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    lifecycleSub,
    {
      id: 'ise-install-sns-vm-azure-aws',
      title: 'ISE 3.4 Installation Targets: SNS Appliances, ESXi/KVM VMs & Cloud (AWS EC2 / Azure)',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Deploy Cisco ISE 3.4 cleanly on SNS-37xx physical appliances, VMware ESXi/KVM hypervisors, and AWS EC2 or Microsoft Azure using Zero-Touch Provisioning (ZTP), storage IOPS verification, and hybrid cloud routing guardrails.',
      tags: ['ISE 3.4 Install', 'SNS-3755', 'VMware ESXi', 'KVM', 'AWS EC2', 'Azure', 'ZTP', 'Cloud-Init'],
      overview:
        'Cisco ISE 3.4 supports physical SNS-36xx/37xx hardware, on-premises hypervisors (ESXi, KVM, Hyper-V, Nutanix AHV), and native cloud instances in AWS EC2 and Microsoft Azure. While the ADE-OS software image looks identical after boot, subtle deployment mistakes—thin-provisioned disks, unreserved VMware CPU/RAM, missing Cloud-Init ZTP user-data in AWS/Azure, or running PAN in a cloud VPC over flaky VPNs—cause catastrophic database corruption or 45-minute boot loops.',
      keyConcepts: [
        {
          term: 'Cisco SNS-36xx / SNS-37xx Physical Hardware (CIMC & RAID-10)',
          detail:
            'Purpose-built Cisco UCS hardware (`SNS-3715/3755/3795` M6) pre-qualified for ISE IOPS, 10G/25G NIC drivers, and out-of-band CIMC KVM virtual media mounting. Always verify CIMC firmware and RAID battery/cache write-back status before ISO install.'
        },
        {
          term: 'ESXi / KVM VM Requirements (100% Reservation & Thick Provisioning)',
          detail:
            'ISE VMs require `100%` vCPU and RAM reservations, `VMXNET3` paravirtual NICs (`virtio` on KVM), paravirtual SCSI controllers, and `Thick Provision Eager Zeroed` VMDKs delivering `>= 500 MB/s` sequential disk throughput and `< 5 ms` write latency.'
        },
        {
          term: 'ISE 3.3/3.4 Zero-Touch Provisioning (ZTP) via Cloud-Init / User-Data',
          detail:
            'Automated installations pass hostname, IP, netmask, gateway, DNS, NTP, timezone, admin password, and SSH key inside an ISO/OVF properties disk or AWS/Azure `user-data` script—eliminating interactive console setup prompts across multi-node rollouts.'
        },
        {
          term: 'Native AWS EC2 & Azure Marketplace Deployment Constraints',
          detail:
            'In AWS (`c5/m5/m6i` + `gp3` EBS tuned for high IOPS) and Azure (`Standard_D/E` series + Premium SSD), ISE uses static private VPC/VNet IPs attached via Private Link, Direct Connect, ExpressRoute, or IPsec/RadSec tunnels. Never expose PAN/MnT management GUIs (`TCP/443`) directly to the public internet.'
        },
        {
          term: 'Hybrid Cloud PAN/PSN Topology Considerations',
          detail:
            'Running a Cloud PSN for branch RadSec (`TCP/2083`) or cloud VPN works cleanly when Direct Connect/ExpressRoute holds RTT `< 100–150 ms` back to on-prem PAN/AD, whereas placing Primary PAN in AWS/Azure requires ultra-reliable redundant hybrid links and local Cloud AD/OCSP access.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Choosing between SNS hardware, on-prem ESXi/KVM, and AWS/Azure depends on failure domains, IOPS ownership, and latency to NADs/AD. SNS appliances isolate ISE completely from shared hypervisor/SAN outages (critical when ISE authenticates the hypervisor management network itself—avoiding chicken-and-egg boot deadlocks!).',
        'Preconditions: Validate forward and reverse DNS (`A` + `PTR`) before ZTP boot; verify exact disk size (`600 GB` minimum Small, `1.2 TB` Medium, `2.4 TB` Large); confirm ESXi/KVM host BIOS power profile is set to `High Performance`; verify AWS/Azure security groups permit only explicit RFC 1918/VPN sources on `443`, `1812/1813`, `2083`, `49`, `1700`, `1521`, `12001`, and `9093-9094`.',
        'Platform Limits: Deploying ISE on `gp2` default EBS or shared slow SATA NAS without IOPS guarantees fails `tech-support disk-benchmark` and causes `Application Server` startup timeouts (> 30 minutes). AWS/Azure ISE instances do NOT support L2 multicast/broadcast Profiling probes natively without ERSPAN/GRE/DHCP helper forwarding.',
        'Operational Risk Warning: Never install ISE PSNs exclusively inside a virtualized VMware cluster whose vCenter, ESXi hosts, or iSCSI SAN ports themselves rely on `802.1X` Closed Mode authenticated by those very ISE VMs—a datacenter cold power recovery will deadlock both hypervisors and ISE permanently.',
        'Deterministic Rollback: Keep pre-cutover hypervisor snapshots ONLY while ISE services are cleanly powered down (never snapshot a running Oracle database VM!), or retain the previous SNS/VM node powered down until post-install validation passes; on failed ZTP cloud launches, terminate the cloud instance, adjust `user-data` parameters, and redeploy cleanly.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 Zero-Touch Provisioning (ZTP) Cloud-Init / User-Data Configuration',
          platform: 'Cisco ISE 3.4 ZTP (AWS / Azure / KVM)',
          code: `#cloud-config / ISE ZTP User-Data Example (ise.lab.internal)
hostname=ise-aws-psn1
ip_address=10.220.50.21
netmask=255.255.255.0
default_gateway=10.220.50.1
primary_nameserver=10.200.10.10
dns_domain=ise.lab.internal
ntp_server=10.200.10.20
timezone=UTC
username=admin
password=<STRONG_BOOTSTRAP_SECRET>
ise_persona=psn
primary_pan_fqdn=ise-pan1.ise.lab.internal
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-aws-psn1/admin# show running-config
! hostname ise-aws-psn1
! interface GigabitEthernet 0
!   ip address 10.220.50.21 255.255.255.0
! ip domain-name ise.lab.internal
! ip name-server 10.200.10.10
! ntp server 10.200.10.20`
        },
        {
          title: 'Post-Install Disk IOPS, Interface MTU & Application Readiness Validation',
          platform: 'Cisco ISE 3.4 ADE-OS CLI',
          code: `! === Execute Immediately After First Boot Before Joining Deployment ===
show version
show disks
show interface GigabitEthernet 0
tech-support disk-benchmark
show application status ise
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-aws-psn1/admin# tech-support disk-benchmark
! Sequential Write Throughput : 642 MB/sec  [PASS >= 300 MB/s]
! Sequential Read Throughput  : 810 MB/sec  [PASS >= 500 MB/s]
! Random 4K Write Latency Avg : 1.4 ms      [PASS < 5 ms]
! Random 4K Read IOPS         : 18420 IOPS  [PASS]
!
! ise-aws-psn1/admin# show application status ise
! Application Server                     running          7841
! ISE Messaging Service                  running          8412`
        }
      ],
      expected:
        'Simulated evidence: ZTP `user-data` provisions `ise-aws-psn1` (`10.220.50.21`) automatically into `ise.lab.internal`, `tech-support disk-benchmark` validates `642 MB/sec` write throughput and `1.4 ms` write latency, and `show application status ise` confirms `Application Server` is `running`.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 Deployment Targets Comparison: SNS vs ESXi/KVM vs AWS/Azure',
        headers: ['Evaluation Criterion', 'Physical SNS-37xx', 'On-Prem ESXi / KVM VM', 'Native Cloud (AWS EC2 / Azure)'],
        rows: [
          ['Bootstrap & Automation', 'CIMC ISO + ZTP answer file', 'OVA / ISO + OVF ZTP properties', 'Marketplace AMI / VHD + Cloud-Init `user-data`'],
          ['Boot Deadlock Risk (802.1X)', 'Zero hypervisor dependency', 'High if ESXi management uses 802.1X', 'Depends on cloud Direct Connect / VPN'],
          ['Disk IOPS & Reservations', 'Guaranteed hardware RAID-10', 'Requires 100% reserve + Thick Eager Zeroed', 'Requires provisioned `gp3` IOPS / Premium SSD'],
          ['Best Use Case', 'Core PAN/MnT & campus PSN resilience', 'Flexible enterprise DC clusters', 'Cloud VPN, branch RadSec & hybrid DR']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Newly installed ISE 3.4 VM sits at `Application Server initializing` for 45+ minutes or fails to start Oracle database after boot',
          causes: [
            'Hypervisor used `Thin Provisioned` disk on contended NAS/SAN with write latency exceeding `15–25 ms` or missed `100%` RAM/CPU reservations.',
            'Forward and reverse DNS (`PTR` record) for the node IP failed to resolve during database initialization.'
          ],
          resolution: [
            'Run `nslookup <node-ip>` and `tech-support disk-benchmark` from ADE-OS CLI.',
            'Re-provision VM with `Thick Eager Zeroed` storage, `100%` CPU/RAM reservation, and verified `A` + `PTR` DNS entries.'
          ]
        },
        {
          symptom:
            'AWS/Azure ISE instance boots cleanly via ZTP, yet DHCP profiling and wireless local-subnet visibility remain completely blank',
          causes: [
            'Cloud VPC/VNet blocks Layer 2 broadcast traffic, preventing passive DHCP/ARP discovery without explicit IP Helper forwarding.',
            'Security Group or NACL blocked UDP `67/68` or SNMP `161/162` from campus relays.'
          ],
          resolution: [
            'Configure `ip helper-address <cloud-psn-ip>` on campus SVIs for DHCP profiling (or forward `RADIUS Accounting` attributes from WLC/switches), and permit explicit RFC 1918 profiler ports across Direct Connect/ExpressRoute security groups.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why should an enterprise architect never host ALL ISE PSNs exclusively inside a virtualized cluster whose own ESXi management and storage ports require 802.1X Closed Mode?',
          a: 'After a datacenter power outage, ESXi hosts and SAN/iSCSI interfaces cannot authenticate onto Closed Mode switch ports without ISE, while ISE VMs cannot boot because the ESXi hosts lack network/storage connectivity—creating a total mutual boot deadlock. At least physical SNS appliances or explicit bypass/Critical Auth policies are mandatory for infrastructure ports.',
          difficulty: 'Principal'
        },
        {
          q: 'Why are `Thin Provisioned` VMDKs and hypervisor live snapshots while powered ON considered anti-patterns for Cisco ISE VMs?',
          a: 'ISE performs heavy continuous Oracle and MnT disk commits; thin provisioning creates allocation jitter and latency spikes above `10 ms`, while taking live VM snapshots freezes disk writes (`stuns` the VM) long enough to corrupt active Oracle transactions or drop JGroups cluster heartbeats.',
          difficulty: 'Senior'
        },
        {
          q: 'How does ISE 3.4 Zero-Touch Provisioning (ZTP) in AWS/Azure change node commissioning and certificate bootstrap workflows?',
          a: 'ZTP injects networking, NTP, DNS, credentials, and SSH keys via Cloud-Init `user-data` on first boot, eliminating manual serial console prompts. However, operators must still ensure `A`/`PTR` DNS exists before ZTP runs and automate or install valid PKI `Admin`/`EAP` certificates before joining Primary PAN.',
          difficulty: 'Senior'
        },
        {
          q: 'When deploying an ISE PSN inside AWS or Azure to authenticate remote campus branches via RadSec, what single dependency most often degrades login latency?',
          a: 'If the cloud PSN joins an on-premises Active Directory domain or validates client certificates against an on-premises OCSP responder across a congested or high-RTT VPN without a co-located VPC Domain Controller/OCSP replica, every EAP-TLS or TEAP session suffers multi-hop WAN round-trip delays.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate ISE 3.4 ZTP Bootstrap & Storage IOPS Readiness',
        objectives: [
          'Verify DNS `A`/`PTR` and NTP prerequisites prior to ISE node installation.',
          'Validate disk I/O benchmarks and interface status post-boot before node registration.'
        ],
        steps: [
          'Prepare a ZTP configuration payload (ISO or cloud `user-data`) with `ise-lab01.ise.lab.internal`, DNS, and NTP.',
          'Verify `nslookup` resolves both hostname and reverse IP (`PTR`) cleanly.',
          'Run `tech-support disk-benchmark` and confirm write latency `< 5 ms` before registering the node to Primary PAN.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Basic Setup',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_basic_setup.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco ISE 3.4 Release Notes',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/release_notes/b_ise_34_RN.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 5. ise34-patch-upgrade-split-vs-full
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    lifecycleSub,
    {
      id: 'ise34-patch-upgrade-split-vs-full',
      title: 'ISE 3.3 to 3.4 Lifecycle Upgrades: Split vs Full Upgrade, URT Pre-Checks & Hot Patches',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute low-risk Cisco ISE 3.3-to-3.4 upgrades and patch cycles by mastering Upgrade Readiness Tool (URT) validation, Split Upgrade phase sequencing, Backup-Restore migrations, and ISE 3.4 Hot Patch / ZTP patching.',
      tags: ['ISE 3.4 Upgrade', 'Split Upgrade', 'Full Upgrade', 'URT', 'Backup-Restore', 'Hot Patch', 'Lifecycle'],
      overview:
        'Upgrading a distributed Cisco ISE deployment is not a single software reload—it is an orchestrated database schema migration and persona handoff across PAN, MnT, pxGrid, and PSN nodes. Choosing between an in-place **Full Upgrade**, a two-phase **Split Upgrade** (designed to preserve RADIUS availability by keeping half the PSNs online while the Secondary PAN upgrades and promotes), or a **Backup-Restore Migration** onto fresh 3.4 VMs determines both your maintenance window duration and your true rollback speed.',
      keyConcepts: [
        {
          term: 'Upgrade Readiness Tool (URT) Pre-Flight Validation',
          detail:
            'Mandatory pre-upgrade bundle run on Primary PAN (`application configure ise` / GUI) that clones and dry-runs schema upgrades against your live DB, checks `/opt` disk headroom, system certificate expiry (`>= 90 days`), DNS/NTP integrity, AD joins, and invalid custom dictionaries before touching production.'
        },
        {
          term: 'Split Upgrade (Rolling Two-Deployment Cutover)',
          detail:
            'Splits the cluster into an upgraded Deployment B (`Secondary PAN` -> upgraded & promoted to new Primary PAN + dedicated `MnT/pxGrid` + `PSN Wave 1`) while `PSN Wave 2` stays active on old Deployment A serving NADs. Once Wave 1 is verified, remaining PSNs and old PAN upgrade and rejoin. Minimizes downtime but prohibits policy writes during the split window.'
        },
        {
          term: 'Full Upgrade vs Fresh VM Backup-Restore Migration',
          detail:
            'Full Upgrade runs in-place sequentially (`Secondary PAN` -> `PSNs` -> `Primary PAN`) with higher total maintenance downtime. Fresh **Backup-Restore Migration** spins up clean ISE 3.4 VMs alongside the 3.3 cluster, restores Configuration Backup onto the new 3.4 Primary PAN, and swings NADs or replaces nodes—yielding instant fallback to untouched 3.3 VMs.'
        },
        {
          term: 'ISE 3.4 Patching, Hot Patches & Pre-Staging',
          detail:
            'ISE 3.4 separates cumulative numbered patches (requiring application/node restart) from targeted **Hot Patches** (narrow security/bug fixes applied cleanly with minimal service disruption) and supports GUI/CLI automated multi-node patch staging (`repository` pull -> verify checksum -> staged install).'
        },
        {
          term: 'Rollback Boundaries: Pre-Promotion vs Post-Promotion',
          detail:
            'During a Split Upgrade, before remaining old-version PSNs upgrade, you can still revert NAD priority to old PSNs or deregister upgraded nodes. Once ALL nodes migrate and old schema is retired, rollback requires restoring the pre-upgrade ISE Configuration Backup onto the target baseline version.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In a Split Upgrade, the **Secondary PAN** is always upgraded FIRST and automatically promoted to Primary PAN of the new target-version deployment, while the old Primary PAN becomes temporarily isolated until upgraded last. Explain that if NADs are split across PSN Wave 1 and Wave 2 with proper `automate-tester` / `deadtime`, endpoints fail over smoothly between versions without losing campus access.',
        'Preconditions: Run `URT` within `48 hours` before the change window and resolve every blocker (`Trust Certificates`, `Disk Space >= 200 GB free`, `Invalid AD Join`, `Replication Healthy`); capture BOTH a fresh encrypted Configuration Backup AND Operational Backup off-box to SFTP/S3; freeze all policy/ERS edits and disable PAN Auto-Failover prior to starting.',
        'Platform Limits: Direct upgrade paths depend on source version (`ISE 3.1/3.2/3.3 -> ISE 3.4` directly supported; `ISE 2.7/3.0` require intermediate jumps or Backup-Restore); during Split Upgrade, policy changes made on the upgraded PAN do NOT replicate back to old-version PSNs, and split-mode duration must remain short (hours, never weeks).',
        'Operational Risk Warning: Leaving **PAN Auto-Failover** enabled or modifying Authorization Policies mid-Split-Upgrade creates conflicting policy databases or split-brain promotion; similarly, upgrading an ISE node whose `System Certificate` is expired or lacks `SAN` entries breaks post-upgrade inter-node TLS registration.',
        'Deterministic Rollback: For **Backup-Restore Migration**, keep the old 3.3 cluster powered ON (or gracefully isolated) until 48h soak passes—rollback simply flips NAD RADIUS priorities back to 3.3 PSN IPs. For **In-Place/Split Upgrade**, trigger the pre-upgrade VM/node rollback (or clean reinstall of target baseline version + restore of encrypted Configuration Backup + `include-adeos` bundle).'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.3/3.4 CLI Upgrade Staging, Repository Verification & Patch Commands',
          platform: 'Cisco ISE 3.3/3.4 ADE-OS CLI',
          code: `! === 1. Pre-Upgrade Repository, Disk & URT Verification ===
show repository SFTP_UPGRADES
show disks
application upgrade prepare ise-upgradebundle-3.3.x-to-3.4.x.SPA.tar.gz SFTP_UPGRADES
!
! === 2. ISE 3.4 Patch Installation & Status Checks ===
show version
show application status ise
! patch install ise-patchbundle-3.4.0.608-Patch2-250101.SPA.tar.gz SFTP_UPGRADES
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-pan2/admin# show version
! Cisco Identity Services Engine
! Version      : 3.4.0.608
! Install Date : 2026-12-18 02:14:11 UTC
! Patch(es)    : 2 (Hotpatch: CSCwk99123)
!
! ise-pan2/admin# show disks
! disk: /opt      1.8 TB total, 1.3 TB free (28% used) [PASS FOR UPGRADE]`
        },
        {
          title: 'Split Upgrade Sequence & Catalyst NAD Controlled PSN Wave Swing',
          platform: 'Cisco ISE 3.3 -> 3.4 + IOS-XE 17.15',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- Phase A: Freeze PAN Auto-Failover & Backup on 3.3 Primary PAN ---
! Step 1: Run URT bundle on ise-pan1 -> 0 Errors, 0 Blockers
! Step 2: Export encrypted CFG + Operational Backup to SFTP_UPGRADES
! Step 3: Split Upgrade GUI Wave 1:
!         Upgrade ise-pan2 (Sec PAN -> Promoted 3.4 Primary PAN), ise-mnt2, ise-psn2
!
! --- Phase B: Verify Catalyst NADs Shift Cleanly to Upgraded Wave 1 PSN ---
! C9300-IDF1# show aaa servers
! RADIUS: id 1, host 10.200.50.21 (ise-psn1 3.3) -> DEAD (upgrading in Wave 2)
! RADIUS: id 2, host 10.200.51.21 (ise-psn2 3.4) -> UP (Avg 11 ms, Handling Auth)
!
! --- Phase C: Upgrade Remaining Nodes (ise-psn1, ise-mnt1, old ise-pan1) ---
! Step 4: Join upgraded nodes to 3.4 Primary PAN (ise-pan2) -> Sync Completed
! Step 5: Re-enable PAN Auto-Failover & Verify AD/PKI/CoA End-to-End`
        }
      ],
      expected:
        'Simulated evidence: `show version` confirms `3.4.0.608` with Patch `2` installed, `show disks` confirms `72%` free capacity on `/opt`, and during Split Upgrade `show aaa servers` shows `ise-psn2 (3.4)` seamlessly absorbing authentication traffic while `ise-psn1 (3.3)` upgrades in Wave 2.',
      comparisonTable: {
        title: 'Cisco ISE Upgrade Methodologies Comparison',
        headers: ['Upgrade Method', 'Authentication Continuity', 'Rollback Speed & Safety', 'Best Enterprise Fit'],
        rows: [
          ['Split Upgrade (GUI/CLI)', 'High (PSN Wave 2 stays active while Wave 1 upgrades)', 'Moderate (requires backup restore once Wave 2 completes)', 'Large distributed clusters needing rolling cutover'],
          ['Full Upgrade (In-Place)', 'Low/Brief Outage during sequential DB migration', 'Requires fresh install + backup restore on failure', 'Small/Medium deployments with maintenance window'],
          ['Backup-Restore on New VMs', 'Highest (old cluster untouched in parallel)', 'Instant (swing NADs/VIPs back to old 3.3 cluster)', 'Major hardware/VM refreshes or risk-averse cores'],
          ['ISE 3.4 Hot Patching', 'Minimal restart scope per node', 'Fast (`patch remove` CLI)', 'Targeted PSIRT/CVE remediations between patches']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'URT or ISE 3.3->3.4 upgrade aborts during pre-checks with `Insufficient disk space on /opt` or `System Certificate validation error`',
          causes: [
            'Old MnT logs, leftover `.tar.gz` bundles in `/opt/backup` / `localdisk`, or core dumps exhausted free space.',
            'Node `Admin` or `EAP` certificate expired or had mismatched FQDN/SAN entries.'
          ],
          resolution: [
            'Delete stale local upgrade bundles via `delete disk:/...`, purge old MnT operational archives, and verify `show disks` has `>= 40%` / `200 GB+` free.',
            'Renew/bind valid CA-signed system certificates across all nodes prior to re-running URT.'
          ]
        },
        {
          symptom:
            'After Split Upgrade completes Phase 1, newly upgraded 3.4 PSNs reject corporate 802.1X users with `AD connection failed`',
          causes: [
            'Upgraded 3.4 node changed its machine account / Kerberos clock skew or required `RC4` removal (`AES` Kerberos encryption types) mismatched with an older AD domain policy.',
            'Or firewall rules dropped AD/DNS ports during the new VM/IP rebuild.'
          ],
          resolution: [
            'Open `Administration > Identity Management > Active Directory > Diagnostic Tool` on the upgraded PSN, re-verify AD join status (`Leave/Rejoin` if machine password drifted), and confirm `AES128/AES256` Kerberos support on the domain.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'During a Cisco ISE Split Upgrade, why is the Secondary PAN upgraded first instead of the Primary PAN?',
          a: 'Upgrading the Secondary PAN first preserves the active Primary PAN in read-only/stable state while the Secondary PAN migrates the Oracle schema and promotes itself to Primary PAN of the upgraded deployment. That way, if Wave 1 hits a schema or certificate failure, the untouched original Primary PAN and Wave 2 PSNs remain intact.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cisco strongly require running the Upgrade Readiness Tool (URT) before every major ISE upgrade even when disk space looks healthy?',
          a: 'URT performs an offline simulation of the target Oracle DB schema upgrade against a clone of your actual production database, exposing latent corrupt records, conflicting dictionary attributes, stale certificates, and broken AD joins before any production node is modified.',
          difficulty: 'Senior'
        },
        {
          q: 'When would a Principal architect choose a Backup-Restore Migration onto fresh ISE 3.4 VMs over an in-place Split Upgrade?',
          a: 'When moving across multiple major versions (e.g., `3.0 -> 3.4`), resizing VM compute/disk profiles simultaneously, migrating from old SNS hardware to newer hypervisors/cloud, or when management demands an instant zero-reinstall rollback by keeping the legacy cluster powered on in parallel.',
          difficulty: 'Principal'
        },
        {
          q: 'What two configuration states must NEVER be left enabled or modified during an active ISE Split Upgrade?',
          a: 'First, `PAN Auto-Failover` must be disabled prior to splitting so nodes do not trigger unexpected promotions mid-upgrade. Second, administrators must freeze all policy, NAD, and ERS/OpenAPI writes because edits on the upgraded deployment will not sync back to legacy-version PSNs still serving users.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Run URT Pre-Checks & Rehearse Split vs Backup-Restore Readiness',
        objectives: [
          'Verify SFTP repository connectivity, disk headroom, and URT pre-flight health.',
          'Validate staged patch and version reporting via ADE-OS CLI.'
        ],
        steps: [
          'Configure an SFTP repository (`SFTP_UPGRADES`) in ISE and confirm `show repository SFTP_UPGRADES` lists staged bundles cleanly.',
          'Execute `application upgrade prepare` with the URT package and inspect every warning/error line.',
          'Take a full encrypted Configuration Backup, verify checksum integrity, and practice `show version` / `show application status ise` post-patch validation.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Release Notes',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/release_notes/b_ise_34_RN.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — New and Changed Information',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/new_and_changed_info.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 6. ise-backup-restore-cfg-operational-dr
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    lifecycleSub,
    {
      id: 'ise-backup-restore-cfg-operational-dr',
      title: 'ISE Backup & Restore Architecture: Configuration vs Operational DB, System Certs & DR Recovery',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design repeatable Cisco ISE disaster recovery (DR) using Configuration vs Operational backups, ADE-OS OS/System Certificate key preservation, SFTP/NFS/AWS S3 repositories, and strict node-rejoin sequencing.',
      tags: ['ISE Backup', 'ISE Restore', 'Disaster Recovery', 'ADE-OS', 'Configuration DB', 'Operational DB', 'S3 Repository'],
      overview:
        'Taking scheduled Cisco ISE backups without understanding the boundary between **Configuration Backup**, **Operational Backup**, **ADE-OS System Certificates**, and **Active Directory Machine Accounts** creates false confidence that shatters during a real datacenter outage. In ISE 3.3/3.4, a Configuration Backup must be restored onto an identical-version, identically named Primary PAN before rebuilding or re-registering secondary nodes—and missing the encryption passphrase or `include-adeos` CLI/cert exports locks out your own recovery.',
      keyConcepts: [
        {
          term: 'Configuration Backup vs Operational Backup',
          detail:
            '`Configuration Backup` (taken on Primary PAN) captures Policy Sets, NADs, Identity Stores, ERS/OpenAPI configs, internal endpoints, and ISE CA/System Certs (when encrypted with key). `Operational Backup` (taken on MnT) captures historical RADIUS/TACACS+ logs and analytics reports—never restore huge Operational DBs just to recover authentication availability.'
        },
        {
          term: 'Encryption Key & ADE-OS (`include-adeos`) + Certificate Chain Preservation',
          detail:
            'ISE requires an encryption key on every backup; losing that passphrase renders the `.tar.gpg` archive permanently unrecoverable! Additionally, restoring onto a fresh appliance requires matching IP/hostname/DNS (or explicit post-restore cert re-issuance) and exporting `ADE-OS` interface/DNS/NTP settings (`backup ... ade-os`) or maintaining Infrastructure-as-Code templates.'
        },
        {
          term: 'Off-Box Repositories: SFTP, NFS & AWS S3 (ISE 3.3/3.4)',
          detail:
            'Never store backups solely on `localdisk`—a disk or hypervisor loss destroys both ISE and its backups. Configure encrypted off-box `SFTP` or native `AWS S3` repositories (`ISE 3.3/3.4`) and verify repository reachability alerts.'
        },
        {
          term: 'Mandatory DR Restore Order Across Distributed Personas',
          detail:
            'Restore Configuration Backup ONLY onto a standalone/fresh **Primary PAN** matching the exact ISE version and patch level. Once PAN boots cleanly, **deregister** unreachable dead peer nodes (`Deployment > Nodes`), then install fresh MnT/PSN/pxGrid nodes, rejoin them to Primary PAN, and re-join each PSN to Active Directory.'
        },
        {
          term: 'Active Directory & External PKI Post-Restore Caveats',
          detail:
            'AD domain join credentials (computer account passwords) live per-node and rotate periodically; after restoring a backup older than 30 days or deploying fresh PSN VMs, you must run `Leave/Rejoin` on Active Directory Identity Stores before EAP-TLS/TEAP/MSCHAPv2 queries succeed.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Separate RTO (auth survivability) from RPO (policy and log retention). PSNs survive PAN loss autonomously for hours/days, so DR restoration prioritizes getting a Primary PAN up from the latest nightly Configuration Backup (`10–30 minutes` restore), verifying AD/PKI/System certs, and syncing healthy PSNs—while MnT Operational Backups restore asynchronously onto MnT without delaying network access.',
        'Preconditions: Document exact ISE build version + installed patch numbers alongside every backup; test repository read/write access; escrow the backup encryption passphrase in an enterprise secrets vault (`HashiCorp Vault` / PAM); capture `show running-config` (`ADE-OS`) and export System Certificates with private keys separately as a belt-and-suspenders safeguard.',
        'Platform Limits: Restoring a Configuration Backup onto a **different ISE base version** or different patch level (where DB schemas diverge) fails validation; restoring a PAN backup with a **different hostname/FQDN** breaks embedded `Admin`/`EAP` system certificates unless regenerated; running backups during peak authentication storms competes for disk I/O unless scheduled off-peak.',
        'Operational Risk Warning: Restoring an outdated Configuration Backup onto Primary PAN while existing Secondary PAN / PSNs remain registered with newer endpoint/certificate serials triggers replication conflicts or invalidates recently issued BYOD/ISE CA client certificates.',
        'Deterministic Rollback: Perform regular **quarterly DR restore drills** onto an isolated lab subnet (`ise.lab.internal`) to validate passphrase correctness, version alignment, and restore time; if a production restore onto a replacement PAN fails mid-flight, wipe the replacement node via `application reset-config ise`, verify exact version/patch match, and re-run `restore` from the verified `.tar.gpg` archive.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 CLI Configuration Backup, ADE-OS Backup & Restore Verification',
          platform: 'Cisco ISE 3.4 ADE-OS CLI',
          code: `! === 1. Configure Off-Box SFTP Repository & Verify Write Access ===
configure terminal
 repository SFTP_DR_VAULT
  url sftp://10.200.60.50/ise-backups
  user ise-backup-svc password plain <VAULT_SECRET>
 end
!
! === 2. Execute On-Demand Configuration + ADE-OS Backup & Verify History ===
backup ise-cfg-20261218 repository SFTP_DR_VAULT ise-config encryption-key plain <ESCROWED_KEY>
show backup history
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-pan1/admin# show backup history
! Thu Dec 18 01:00:12 UTC 2026: backup ise-cfg-20261218-CFG10-261218-0100.tar.gpg
!   to repository SFTP_DR_VAULT: success
! Thu Dec 18 01:12:45 UTC 2026: backup ise-mnt-20261218-OPS10-261218-0112.tar.gpg
!   to repository SFTP_DR_VAULT: success`
        },
        {
          title: 'DR Primary PAN Recovery & Post-Restore Restore/AD Validation Sequence',
          platform: 'Cisco ISE 3.4 DR Recovery CLI',
          code: `! === Execute ONLY on Fresh Target Primary PAN Matching Version + Patch Level ===
show version
show repository SFTP_DR_VAULT
restore ise-cfg-20261218-CFG10-261218-0100.tar.gpg repository SFTP_DR_VAULT encryption-key plain <ESCROWED_KEY>
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-pan1-dr/admin# restore ise-cfg-20261218-CFG10-261218-0100.tar.gpg ...
! % Restore initiated. Application Server stopping...
! % Restoring Oracle Configuration DB & Internal Certificate Store...
! % Restore finished successfully. Restarting ISE Application Services...
!
! --- Post-Restore Mandatory Checklist ---
! 1. Verify show application status ise -> All PAN processes running
! 2. Login GUI -> Administration > System > Deployment -> Deregister dead DC1 peers
! 3. Register fresh MnT/PSNs -> Confirm Sync Status = Completed
! 4. Re-join AD Domain on all PSNs -> Run AD Diagnostic Tool = PASS`
        }
      ],
      expected:
        'Simulated evidence: `show backup history` logs successful encrypted `.tar.gpg` configuration (`CFG10`) and operational (`OPS10`) uploads to `SFTP_DR_VAULT`, and `restore` on matching-patch `ise-pan1-dr` restores the Oracle policy DB and internal certificate store cleanly.',
      comparisonTable: {
        title: 'Cisco ISE Backup Types & Scope Comparison',
        headers: ['Backup Artifact', 'Source Persona', 'Contents Captured', 'Recovery Role & Timing'],
        rows: [
          ['Configuration Backup (`CFG`)', 'Primary PAN only', 'Policy sets, NADs, IDs, RBAC, ISE CA & System Certs', 'Mandatory first step for DR restoration (RTO priority)'],
          ['Operational Backup (`OPS`)', 'Primary MnT only', 'RADIUS/TACACS+ Live Logs, reports, historical posture DB', 'Compliance/forensics restore after PAN/PSNs are live'],
          ['ADE-OS System Config (`show run`)', 'Every ISE node', 'Hostname, IP/subnet, static routes, DNS, NTP, repo URLs', 'Recreates OS networking before `restore` runs'],
          ['System Cert Private Export', 'PAN / Per-node', 'PKCS#12 (`.pfx`) Admin, EAP, pxGrid, SAML certs + keys', 'Emergency insurance if node FQDN/cert regeneration needed']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'DR `restore` command aborts immediately with `Backup file version/patch mismatch` or `Invalid decryption key`',
          causes: [
            'Fresh recovery VM was installed on `ISE 3.4 Patch 0` while the `.tar.gpg` backup was captured on `ISE 3.4 Patch 2`.',
            'Backup passphrase entered during restore did not match the escrowed encryption key (or trailing space/shell escaping altered it).'
          ],
          resolution: [
            'Install the exact matching ISE base version AND patch level on the target node (`show version` must match the source metadata), then re-run `restore` using the exact escrowed passphrase.'
          ]
        },
        {
          symptom:
            'After restoring Primary PAN from backup onto a replacement datacenter, all PSNs fail TLS registration (`Peer certificate verification failed`)',
          causes: [
            'Restored PAN inherited certificates signed for old IPs/SANs or a stale internal ISE CA chain while new PSNs had mismatched hostnames or untrusted intermediate CAs.',
            'Or NTP time on the fresh VM drifted more than `5 minutes` from CA validity dates.'
          ],
          resolution: [
            'Verify `show ntp` and `nslookup` (`A` + `PTR`) match the restored node FQDN, confirm Trusted CA certificates under `System Certificates`, and issue new System Certificates signed by your enterprise Sub-CA for any replacement nodes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must a Cisco ISE Configuration Backup NEVER be restored directly onto a Secondary PAN or PSN in a live distributed cluster?',
          a: 'ISE Configuration Backups capture the authoritative Oracle database owned by the Primary PAN. Restoring onto a standalone/fresh node configured as Primary PAN establishes the clean source of truth; once restored, surviving or newly built Secondary PAN, MnT, and PSN nodes join and replicate down from that Primary PAN.',
          difficulty: 'Senior'
        },
        {
          q: 'What critical data is STILL missing after restoring a Configuration Backup if an engineer forgot to export ADE-OS configs and test Active Directory joins?',
          a: 'Configuration Backups restore ISE application policies, yet freshly installed VMs require OS-level IP/routing/DNS/NTP (`ADE-OS`), and AD Domain Controller machine-account passwords rotated since the backup date will fail Kerberos auth until operators run `Leave/Rejoin` on each PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does separating `Configuration Backup` from `Operational Backup` dramatically reduce Mean Time to Recovery (MTTR) during a major datacenter outage?',
          a: 'MnT Operational databases routinely grow to hundreds of gigabytes of historical syslog/session records, taking hours to transfer and re-index. Configuration backups are comparatively small (`1–10 GB`), allowing Primary PAN and PSNs to restore full network access control rapidly while MnT analytics restore separately afterward.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if an organization encrypts ISE backups without escrowing the backup key and loses Primary PAN?',
          a: 'ISE encrypts all `.tar.gpg` backup archives symmetrically using that key (including embedded credentials and internal CA private keys). Without the passphrase, Cisco TAC cannot decrypt the archive—forcing a complete greenfield policy rebuild from scratch.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Encrypted ISE Backup, Off-Box SFTP Vault & Sandbox Restore',
        objectives: [
          'Configure an off-box SFTP/S3 repository and verify successful encrypted Configuration + Operational backups.',
          'Validate version-matched `restore` sequencing in an isolated sandbox.'
        ],
        steps: [
          'Create `SFTP_DR_VAULT`, verify `show repository SFTP_DR_VAULT`, and execute an encrypted `ise-config` backup.',
          'Capture `show running-config` (`ADE-OS`) and `show version` alongside the backup file metadata.',
          'On an isolated matching-version lab PAN, run `restore` from `SFTP_DR_VAULT` and verify policy sets, certificates, and AD diagnostics.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Basic Setup',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_basic_setup.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 7. ise-ers-openapi-pxgrid-automation
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    lifecycleSub,
    {
      id: 'ise-ers-openapi-pxgrid-automation',
      title: 'ISE 3.4 Automation & Context Sharing: ERS API, OpenAPI v1, pxGrid 2.0 & pxGrid Direct',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Automate Cisco ISE 3.4 cleanly using modern REST OpenAPI (TCP/443), legacy ERS API (TCP/9060) rate-limit guardrails, pxGrid 2.0 WebSocket/STOMP pub-sub, and pxGrid Direct CMDB ingestion.',
      tags: ['ISE OpenAPI', 'ERS API', 'pxGrid 2.0', 'pxGrid Direct', 'ANC Quarantine', 'REST API', 'Automation'],
      overview:
        'Enterprise NAC automation frequently breaks when scripts hammer Primary PAN with unthrottled ERS writes or attempt to push configuration edits to PSNs. Cisco ISE 3.4 exposes four distinct integration planes: legacy **ERS** (`TCP/9060`) for NAD/Endpoint/SGT CRUD operations, modern **ISE OpenAPI** (`TCP/443`) for deployment, certificates, policy sets, and ANC, **pxGrid 2.0** (`TCP/8910`) for real-time WebSocket/STOMP session streaming and SOAR quarantine, and **pxGrid Direct** for native CMDB pull ingestion without custom middleware.',
      keyConcepts: [
        {
          term: 'Legacy ERS API (`TCP/9060`) Rate Limits & PAN Affinity',
          detail:
            'External RESTful Services (`ERS`) operates exclusively on **Primary PAN** (disabled by default; must be enabled under `Admin > Settings > API Settings`) with strict concurrency caps (`~5` concurrent calls / low RPS burst tolerance) and paginated lists (`?size=100&page=1`). Exceeding concurrency returns `HTTP 429` or degrades PAN UI latency.'
        },
        {
          term: 'ISE 3.4 OpenAPI (`TCP/443`) — Modern Declarative REST Surface',
          detail:
            'Replaces XML/ERS quirks with native OpenAPI 3.0 JSON schemas over standard `HTTPS/443` (`https://ise-pan1.ise.lab.internal/api/v1/...`), covering Policy Sets, Deployment/Upgrades, TrustSec, Certificates, Endpoint Bulk/CRUD, and Active Directory/RADIUS checks with cleaner Swagger documentation and native RBAC.'
        },
        {
          term: 'pxGrid 2.0 (`TCP/8910` WebSockets + STOMP + mTLS)',
          detail:
            'Publish-subscribe message bus on dedicated pxGrid nodes allowing firewalls (FMC/PAN-OS), SIEM/SOAR, and NDR platforms to subscribe to `/topic/com.cisco.ise.session` (IP-to-User-to-SGT mappings) and `/topic/com.cisco.ise.radius.failure`, or execute REST ANC quarantine actions.'
        },
        {
          term: 'pxGrid Direct (Zero-Middleware CMDB Pull in ISE 3.3/3.4)',
          detail:
            'Built-in connector that periodically pulls JSON asset tables (asset owner, medical device class, patch state) from ServiceNow or REST CMDBs straight into ISE Endpoint dictionaries for direct use inside Authorization Policy rules.'
        },
        {
          term: 'Adaptive Network Control (ANC) Policy Triggers via API/pxGrid',
          detail:
            'Allows EDR/SOAR platforms to assign an `ANC Policy` (`Quarantine` / `ShutDown` / `PortBounce`) to a compromised MAC/IP, automatically triggering a PSN CoA to move the endpoint into an isolated quarantine VLAN/SGT without modifying static switch configs.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Distinguish **control-plane mutations** (`ERS`/`OpenAPI` directed strictly to Primary PAN with `429` exponential backoff + pagination) from **real-time context telemetry** (`pxGrid 2.0` WebSockets directed to dedicated pxGrid nodes). Never query `ERS` from a firewall or polling loop every 10 seconds to discover active IP-to-user sessions—use `pxGrid 2.0` `SessionDirectory` or MnT APIs instead!',
        'Preconditions: Enable `ERS` and `OpenAPI` explicitly under `Administration > System > Settings > API Settings`, create dedicated least-privilege API Admin accounts (`ERS Admin` / `ERS Operator` / `OpenAPI Role`) rather than super-admin, verify mTLS client certs (`pxGrid` EKU) for pxGrid 2.0 subscribers, and import CMDB CA certs before enabling `pxGrid Direct`.',
        'Platform Limits: ERS (`TCP/9060`) enforces low concurrent request limits (`~5` active connections on PAN) and caps list endpoints at `100` items per page (`size=100`); OpenAPI (`TCP/443`) supports higher JSON throughput but writes still serialize through Primary PAN Oracle DB; pxGrid 2.0 clusters scale up to `4` pxGrid nodes supporting tens of thousands of active consumer updates per second.',
        'Operational Risk Warning: Deploying an unthrottled SOAR playbook that issues bulk `ERS` MAC updates or rapid `ANC Quarantine` CoAs across thousands of endpoints simultaneously can saturate PAN JVM threads and trigger campus-wide CoA storms; similarly, deleting an active `ANC Policy` without unassigning endpoints leaves stale quarantine state.',
        'Deterministic Rollback: Wrap automated `ERS`/`OpenAPI` scripts in `--dry-run` diff checks and export an ISE Configuration Backup (or object JSON snapshot) before bulk API imports; if an erroneous SOAR `ANC Quarantine` isolates healthy subnets, execute `clear` on the ANC endpoint assignment via `/api/v1/anc/clear` (or GUI `Operations > Adaptive Network Control`) to fire immediate CoA restoration.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 OpenAPI & ERS Automation Requests (Read, Paginate & ANC Control)',
          platform: 'Cisco ISE 3.4 REST API (OpenAPI / ERS)',
          code: `# === 1. ISE OpenAPI v1: Query Deployment Nodes & Health (TCP/443) ===
curl -sk -u "api_readonly@corp.example:<SECRET>" \\
  -H "Accept: application/json" \\
  "https://ise-pan1.ise.lab.internal/api/v1/deployment/node"

# === 2. Legacy ERS API: Paginated Endpoint Lookup (TCP/9060, max size=100) ===
curl -sk -u "ers_operator@corp.example:<SECRET>" \\
  -H "Accept: application/json" \\
  "https://ise-pan1.ise.lab.internal:9060/ers/config/endpoint?size=100&page=1"

# === Simulated IOS-XE / ISE CLI Output (offline model) ===
# HTTP/1.1 200 OK (OpenAPI /api/v1/deployment/node)
# {
#   "response": [
#     {"hostname": "ise-pan1", "roles": ["PrimaryAdmin"], "nodeStatus": "Connected"},
#     {"hostname": "ise-psn1", "roles": ["PolicyService"], "nodeStatus": "Connected"}
#   ]
# }`
        },
        {
          title: 'pxGrid 2.0 WebSocket/STOMP Session Integration & ISE CLI Verification',
          platform: 'Cisco ISE 3.4 pxGrid 2.0 & ADE-OS CLI',
          code: `! === Verify pxGrid & API Services on ISE Nodes ===
show application status ise | include pxGrid
show ports | include 8910
show ports | include 9060
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-pxg1/admin# show application status ise | include pxGrid
! pxGrid Infrastructure Service          running          14221
! pxGrid Publisher Subscriber Service    running          14409
! pxGrid Connection Manager              running          14582
! pxGrid Controller                      running          14710
!
! --- pxGrid 2.0 Client Onboarding Steps (ise-pxg1.ise.lab.internal:8910) ---
! 1. POST https://ise-pxg1.ise.lab.internal:8910/pxgrid/control/AccountActivate (mTLS Cert)
! 2. POST .../ServiceLookup -> {"name": "com.cisco.ise.session"}
! 3. Open WebSocket wss://ise-pxg1.ise.lab.internal:8910/pxgrid/ise/pubsub
!    SUBSCRIBE destination:/topic/com.cisco.ise.session`
        }
      ],
      expected:
        'Simulated evidence: OpenAPI `/api/v1/deployment/node` returns clean `Connected` node status over `TCP/443`, paginated `ERS` returns 100-item slices over `TCP/9060`, and `show application status ise` confirms all four `pxGrid` daemons (`Infrastructure`, `PubSub`, `Connection Manager`, `Controller`) are `running` on `TCP/8910`.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 Programmatic & Context-Sharing Interfaces',
        headers: ['Interface', 'Port & Protocol', 'Primary Target Node', 'Optimal Enterprise Use Case'],
        rows: [
          ['ISE OpenAPI v1', '`TCP/443` HTTPS JSON', 'Primary PAN (some read APIs across cluster)', 'Modern Policy Set, Deployment, Cert & Bulk API automation'],
          ['ERS REST API', '`TCP/9060` HTTPS JSON/XML', 'Primary PAN exclusively', 'Legacy Ansible/Terraform NAD, SGT, Endpoint CRUD (`<= 5` concurrent)'],
          ['pxGrid 2.0', '`TCP/8910` WebSocket/STOMP (mTLS)', 'Dedicated pxGrid Nodes', 'Real-time IP/User/SGT streaming to NGFW, SIEM, NDR & ANC'],
          ['pxGrid Direct', '`TCP/443` Outbound JSON Pull', 'PAN / PSN Connector', 'Zero-agent CMDB/ServiceNow attribute sync into ISE policies']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ansible or Python inventory script syncing 4,000 Catalyst switches to ISE returns `HTTP 429 Too Many Requests` or `504 Gateway Timeout` on `TCP/9060`',
          causes: [
            'Script opened 20+ parallel worker threads against `ERS` (`TCP/9060`), exceeding Primary PAN’s `~5` concurrent ERS worker limit.',
            'Or script omitted `size=100` pagination, timing out trying to fetch large objects synchronously.'
          ],
          resolution: [
            'Bound concurrency to `<= 3–4` threads with jittered exponential backoff on `HTTP 429/503`, enforce `size=100` pagination, or migrate supported workflows to `ISE 3.4 OpenAPI` bulk endpoints on `TCP/443`.'
          ]
        },
        {
          symptom:
            'Third-party NGFW or SIEM pxGrid 2.0 integration stays `Pending Approval` or disconnects with `SSLHandshakeException` on `TCP/8910`',
          causes: [
            'External client certificate lacked `Client Authentication` + `Server Authentication` EKUs or its issuing CA was absent from ISE `Trusted Certificates`.',
            'Or `Automatic Approval` was disabled under `Administration > pxGrid Services > Settings`.'
          ],
          resolution: [
            'Import the client CA chain into `Trusted Certificates`, ensure client cert SAN/EKU meets `pxGrid` template requirements, approve the client in `pxGrid Services > Client Management`, and test `wss://ise-pxg1.ise.lab.internal:8910`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must a Python automation pipeline writing NADs or Identity Groups into ISE ALWAYS target Primary PAN rather than round-robining API calls across PSNs?',
          a: 'Primary PAN owns the authoritative writable Oracle configuration database; Secondary PAN and PSNs hold read-only replicated copies. Write requests sent to PSNs or a Secondary PAN fail or get rejected, whereas sending throttled calls (`ERS` / `OpenAPI`) to Primary PAN ensures clean atomic replication across the cluster.',
          difficulty: 'Senior'
        },
        {
          q: 'What makes `pxGrid 2.0` (`TCP/8910`) fundamentally more scalable for NGFW User-ID/SGT feeds than polling `ERS` or `MnT` REST APIs?',
          a: 'Polling REST APIs repeatedly forces ISE PAN/MnT to serialize tens of thousands of database records every few seconds regardless of whether anything changed. `pxGrid 2.0` uses a persistent WebSocket/STOMP push stream on dedicated pxGrid nodes, delivering only incremental session login/logoff/SGT-change deltas in real time.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `pxGrid Direct` simplify enforcing IoT/medical/corporate asset policies in ISE 3.4 compared to writing a custom pxGrid client?',
          a: 'Instead of building and hosting an external daemon that authenticates via mTLS to pxGrid 2.0 and pushes attributes in, `pxGrid Direct` lets ISE natively poll REST JSON tables from ServiceNow or internal CMDBs on a schedule and expose those CMDB columns directly as Authorization Policy conditions.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must `ERS` automation clients implement strict concurrency throttling (`<= 4` threads) and exponential backoff on `HTTP 429`?',
          a: 'The legacy `ERS` servlet on `TCP/9060` shares Primary PAN JVM resources and imposes tight per-PAN concurrency limits (`~5` concurrent requests). Firing dozens of simultaneous `POST`/`PUT` threads triggers `429 Too Many Requests` drops and risks slowing the Admin UI and policy replication threads.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Automate ISE 3.4 OpenAPI Queries & Verify pxGrid 2.0 Pub-Sub Health',
        objectives: [
          'Verify RBAC-scoped `OpenAPI` and `ERS` API access against Primary PAN.',
          'Confirm `pxGrid 2.0` WebSocket endpoints and certificate trust chains.'
        ],
        steps: [
          'Enable `ERS` and `OpenAPI` under `Administration > System > Settings > API Settings` and create a read-only API admin account.',
          'Execute an OpenAPI `GET /api/v1/deployment/node` call over `TCP/443` and a paginated `ERS` `GET /ers/config/endpoint?size=100&page=1` call over `TCP/9060`.',
          'Check `pxGrid Services > Client Management` and verify `show application status ise` confirms all pxGrid services running on `TCP/8910`.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Cisco pxGrid',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_pxgrid.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — New and Changed Information',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/new_and_changed_info.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 8. ise-telemetry-syslog-mnt-forensics
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    lifecycleSub,
    {
      id: 'ise-telemetry-syslog-mnt-forensics',
      title: 'ISE Observability & Forensics: Messaging Service, Remote Syslog, TCP Dump & PrRT Debugs',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master Cisco ISE 3.3/3.4 observability internals—ISE Messaging Service transport to MnT, TLS/TCP Remote Syslog SIEM forwarding, Diagnostic TCP Dump ring buffers, and PrRT/ISE-PSC debug hygiene.',
      tags: ['ISE Telemetry', 'MnT', 'Remote Syslog', 'TCP Dump', 'PrRT', 'ise-psc.log', 'Forensics', 'SIEM'],
      overview:
        'When an 802.1X failure disappears before reaching MnT Live Logs—or when SIEM dashboards miss authentication rejections during a campus storm—engineers must look deeper than the GUI summary table. Cisco ISE 3.3/3.4 streams internal audit events over the encrypted **ISE Messaging Service** (`TCP/9093-9094`) to MnT, forwards structured CEF/Syslog categories over **TCP or TLS (`TCP/6514`)** to external SIEMs, and provides built-in `TCP Dump` and `prrt-JNI` / `ise-psc.log` diagnostics on every PSN.',
      keyConcepts: [
        {
          term: 'ISE Messaging Service (`TCP/9093-9094`) vs Legacy UDP/20514 Syslog',
          detail:
            'Modern ISE 3.x clusters transport PSN authentication/accounting/system logs to MnT collectors over a reliable TLS-secured `ISE Messaging Service` broker (`TCP/9093-9094`) instead of fire-and-forget UDP—preventing silent Live Log gaps during transient WAN congestion.'
        },
        {
          term: 'Remote Syslog Targets (UDP/TCP vs TLS `6514`) & Category Filtering',
          detail:
            'Configure external SIEM targets (`siem.corp.example`) under `Administration > System > Logging > Remote Logging Targets` using `TCP` or `TLS (6514)` (never rely solely on unbuffered UDP across WANs) and map only needed `Logging Categories` (`Passed`, `Failed`, `AAA Audit`, `Accounting`, `Profiler`) to control SIEM ingestion costs.'
        },
        {
          term: 'MnT Live Logs vs Historical Reports vs Local Suppressed-Repeated-Auth',
          detail:
            'Live Logs stream recent `24h` memory-indexed events, whereas `Reports` query the MnT database. Remember that ISE enables **Suppress Repeated Successful Authentications** or **Syslog Aggregation** options under `Logging`—an unexpected missing success record may simply be suppressed deduplication!'
        },
        {
          term: 'PSN-Side Forensics: GUI TCP Dump & `ise-psc.log` / `prrt-JNI.log`',
          detail:
            'Every PSN exposes GUI/CLI packet capture (`Operations > Troubleshoot > Diagnostic Tools > General Tools > TCP Dump` with max file size & ring rotation) alongside `prrt-JNI.log` (low-level RADIUS/EAP engine) and `ise-psc.log` (policy evaluation, AD, OCSP, SGT assignment).'
        },
        {
          term: 'Debug Log-Level Hygiene (`WARN` vs `DEBUG` on `runtime-AAA` / `prrt`)',
          detail:
            'Elevating PSN log components (`runtime-AAA`, `prrt-server`, `active-directory`) to `DEBUG` captures full packet attribute traces and TLS handshake details, yet leaving `DEBUG` active under production load generates gigabytes per hour, fills `/opt` log partitions, and cuts PSN auth capacity.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace the two independent telemetry paths cleanly: (1) PSN `prrt-server` / `ise-psc` writes local logs AND pushes events over `ISE Messaging Service` (`TCP/9093-9094`) to BOTH Primary and Secondary MnT nodes (which also forward configured `Remote Syslog` categories to the corporate SIEM), and (2) NADs themselves optionally mirror switch-level syslog (`%DOT1X-5-FAIL`, `%AUTHMGR-5-FAIL`) directly to the SIEM so if an entire PSN goes unreachable, switch telemetry proves the packets never reached ISE.',
        'Preconditions: Synchronize NTP in UTC across all ISE nodes, NADs, and SIEM collectors; validate CA trust chains before enabling `Secure Syslog (TLS 6514)` to `siem.corp.example`; verify MnT disk sizing (`>= 1.2–2.4 TB`) and retention purge thresholds (`Administration > System > Maintenance > Operational Data Purging`).',
        'Platform Limits: MnT Live Logs buffer recent active windows (typically last `24 hours` / bounded row count), whereas long-term compliance retention belongs on external SIEMs; enabling `TCP Dump` on a busy 10G PSN without capture filters (`host 10.200.10.55 and (port 1812 or port 2083)`) drops frames or fills local disk quickly.',
        'Operational Risk Warning: Never leave `DEBUG` log levels enabled on `prrt-server`, `runtime-AAA`, or `PassiveID` after closing an incident—excessive log disk churn triggers high I/O wait, stalls MnT collection, and risks crashing PSN services if `/var` or `/opt` hits `100%` utilization.',
        'Deterministic Rollback: After capturing forensic traces (`Download Support Bundle` / `TCP Dump`), immediately execute `Reset to Default` under `Operations > Troubleshoot > Debug Wizard > Debug Log Configuration`, stop any active GUI `TCP Dump`, and confirm `show disks` plus `show logging system` return to normal baseline.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 Forensic Log Inspection, Disk Check & Filtered Packet Capture',
          platform: 'Cisco ISE 3.4 ADE-OS CLI',
          code: `! === 1. Inspect Local Disks, Debug Status & Live RADIUS/Policy Logs ===
show disks
show logging application ise-psc.log tail
show logging application prrt-JNI.log tail
!
! === 2. Filtered PSN Packet Capture (cli-level or GUI Diagnostic Tools) ===
! debug-capture / GUI TCP Dump Filter:
!   Interface: GigabitEthernet 0
!   BPF Filter: host 10.10.50.10 and (port 1812 or port 1813 or port 1700 or port 2083)
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-psn1/admin# show logging application ise-psc.log tail
! 2026-12-18 14:22:09,412 INFO  [Thread-48] cisco.cpm.prrt.impl.PrRTLogger -
!   SessionID=0a0a320a000014226762e110, User=host/lt-0482.corp.example,
!   NAS=10.10.50.10, AuthMethod=EAP-TLS, PolicySet=Corp-Wired,
!   Result=Access-Accept, AuthZProfile=Corp-Workstation-SGT10, LatencyMs=18`
        },
        {
          title: 'Catalyst 9300 NAD-Side Logging & ISE Remote Syslog Verification',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Pair ISE MnT Logs with Catalyst Switch Dot1x/MAB Syslog Correlation ===
logging host 10.200.60.80 transport tcp port 6514
logging source-interface Loopback0
service timestamps log datetime msec show-timezone
!
! === Verify Live Switch Auth Forensics ===
show access-session interface GigabitEthernet1/0/14 details
show logging | include DOT1X|MAB|AUTHMGR|RADIUS
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-ACC-04# show access-session interface GigabitEthernet1/0/14 details
!             Interface:  GigabitEthernet1/0/14
!                IIF-ID:  0x1A220041
!           MAC Address:  0050.5699.42a1
!          IPv4 Address:  10.30.14.88
!             User-Name:  host/lt-0482.corp.example
!                Status:  Authorized
!                Domain:  DATA
!       Acct Session ID:  0x00000491
!   Server Policies:
!             SGT Value:  10
!        Security Group:  Corp_Employees
!      Method status list:
!        Method           State
!        dot1x            Authc Success`
        }
      ],
      expected:
        'Simulated evidence: `ise-psc.log` correlates `SessionID=0a0a320a000014226762e110` for `host/lt-0482.corp.example` returning `Access-Accept` with `Corp-Workstation-SGT10` in `18 ms`, matching `show access-session` on `C9300-ACC-04` (`Authc Success`, `SGT Value: 10`).',
      comparisonTable: {
        title: 'Cisco ISE 3.4 Diagnostic & Forensic Telemetry Layers',
        headers: ['Telemetry Layer', 'Where It Lives', 'What It Proves', 'Operational Caveat'],
        rows: [
          ['MnT Live Logs / Reports', 'Primary & Secondary MnT (`TCP/9093-9094`)', 'Full ISE policy hit, identity store, latency, CoA outcome', 'Shows nothing if NAD never reached PSN or messaging stalled'],
          ['Remote Syslog (`TLS 6514`)', 'MnT -> External SIEM (`siem.corp.example`)', 'Long-term immutable audit & SOC correlation', 'Suppression filters can drop repeated passed auths'],
          ['`ise-psc.log` & `prrt-JNI.log`', 'Local PSN disk (`/opt/CSCOcpm/logs`)', 'Exact AD/OCSP/TLS cipher failure & policy trace', 'Enabling `DEBUG` creates massive disk I/O if left on'],
          ['PSN GUI `TCP Dump`', 'Local PSN NIC (`eth0`)', 'Wire proof of RADIUS/EAP fragments, CoA, AD/OCSP packets', 'Always use host/port BPF filters & stop after capture']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Endpoints fail 802.1X on `C9300-ACC-04` yet ZERO `Failed Attempts` records appear in ISE MnT Live Logs',
          causes: [
            'Network ACL, routing drop, or wrong `radius server` IP prevented `Access-Request` UDP/1812 packets from ever reaching the PSN.',
            'Or `ISE Messaging Service` (`TCP/9093-9094`) between that PSN and MnT failed, queuing events locally on the PSN.'
          ],
          resolution: [
            'Run `show access-session` + `show aaa servers` on the switch and launch filtered `TCP Dump` (`port 1812`) on the target PSN to verify packet arrival.',
            'Check `show logging application prrt-JNI.log tail` directly on the PSN and verify `ISE Messaging Service` status on MnT.'
          ]
        },
        {
          symptom:
            'PSN reports high disk I/O wait and sluggish RADIUS responses hours after a previous troubleshooting session',
          causes: [
            'Operator turned `runtime-AAA` or `prrt-server` debug level to `DEBUG` via Debug Wizard and forgot to click `Reset to Default`.',
            'Or an active unbounded `TCP Dump` capture continued rotating multi-gigabyte PCAPs in `/opt`.'
          ],
          resolution: [
            'Open `Operations > Troubleshoot > Debug Wizard > Debug Log Configuration` -> click `Reset to Default` on every node.',
            'Stop any active `TCP Dump` sessions, delete leftover temp PCAPs, and verify `show disks` clears warning thresholds.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If a laptop fails 802.1X on a Catalyst 9300 port and nothing shows up in ISE Live Logs, how do you isolate whether the drop happened on the network vs inside ISE Messaging Service?',
          a: 'Inspect `show aaa servers` on the switch (checking `Authen Requests` vs `Timeouts`) and run a filtered `TCP Dump` (`port 1812`) plus `show logging application prrt-JNI.log tail` directly on the target PSN. If the PSN logs the attempt locally in `prrt-JNI.log` while MnT Live Logs remain empty, the break is inside `ISE Messaging Service` (`9093-9094`) between PSN and MnT rather than the switch-to-PSN path.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cisco recommend sending ISE Remote Syslog to an enterprise SIEM over `TCP` or `TLS (6514)` instead of standard `UDP/514`?',
          a: 'ISE authentication logs often exceed `1,024–2,048` bytes per event when carrying full AV-pairs, certificate SANs, and posture results, causing UDP syslog truncation or silent packet loss across congested WAN paths. `TCP/TLS (6514)` preserves complete payloads, prevents truncation, and encrypts sensitive identity metadata in transit.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can leaving `DEBUG` enabled on `prrt-server` and `runtime-AAA` cause a secondary PSN outage after an incident appears resolved?',
          a: 'Verbose `DEBUG` logging writes detailed per-packet state transitions and hex dumps synchronously to `/opt` logs for every single authentication across thousands of endpoints, saturating disk IOPS, inflating garbage collection, and eventually filling `/opt` until ISE daemons crash.',
          difficulty: 'Senior'
        },
        {
          q: 'How does the `ISE Messaging Service` (`TCP/9093-9094`) improve MnT reliability in ISE 3.3/3.4 compared to legacy UDP syslog collection?',
          a: 'Legacy UDP/20514 syslog dropped Live Log records whenever MnT restarted or WAN links experienced micro-congestion. The Kafka-style `ISE Messaging Service` queues and reliably streams telemetry over mutually authenticated TLS channels (`TCP/9093-9094`), ensuring logs recover cleanly after brief MnT interruptions.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Correlate PSN Packet Capture, `ise-psc.log`, MnT Live Logs & Switch Session State',
        objectives: [
          'Trace one end-to-end 802.1X authentication across switch CLI, PSN PCAP, and `ise-psc.log`.',
          'Practice safe Debug Wizard enablement and mandatory post-capture `Reset to Default`.'
        ],
        steps: [
          'Start a host-filtered `TCP Dump` (`port 1812 or port 1813`) on the test PSN and authenticate one wired endpoint.',
          'Correlate the switch `Acct Session ID` / `Audit-Session-Id` against `ise-psc.log` and MnT Live Logs.',
          'Temporarily elevate `runtime-AAA` to `DEBUG` for one failure reproduction, export the Support Bundle, and immediately execute `Reset to Default`.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // SUBCATEGORY 2: AAA PROTOCOLS, RADIUS/RADSEC, TACACS+ & EAP INTERNALS
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 9. nac-radius-udp-ports-avpairs
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-radius-udp-ports-avpairs',
      title: 'RADIUS Protocol Internals (RFC 2865/2866/3579): UDP Ports, Blast-RADIUS & Cisco AV-Pairs',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Dissect RADIUS wire anatomy—RFC 2865/2866/3579 packet headers, HMAC-MD5 Message-Authenticator hardening against Blast-RADIUS (CVE-2024-3596), standard IETF attributes, and Cisco VSA AV-pairs.',
      tags: ['RADIUS', 'RFC 2865', 'RFC 3579', 'Message-Authenticator', 'Blast-RADIUS', 'Cisco AV-Pair', 'VSA', 'UDP 1812'],
      overview:
        'Despite decades of service, classic UDP RADIUS (`1812` Authentication / `1813` Accounting, superseding legacy `1645/1646`) remains widely misunderstood at the wire level. Unlike TLS-encrypted protocols, classic UDP RADIUS hides ONLY specific attributes—`User-Password` (`Attr 2`, RFC 2865 MD5 XOR) and `Tunnel-Password` (`Attr 69`, RFC 2868 MD5+Salt)—leaving usernames, MAC addresses, `NAS-IP-Address`, `Tunnel-Private-Group-ID` VLAN tags, and Cisco Vendor-Specific Attributes (`Vendor 9`) completely readable in packet captures (while Tunneled EAP methods such as `EAP-TLS`/`PEAP`/`TEAP` protect inner credentials inside an EAP-layer TLS tunnel). Integrity relies on `Message-Authenticator` (`Attr 80`, RFC 3579) to defeat Blast-RADIUS (`CVE-2024-3596`), whereas full packet confidentiality requires **RadSec** (`RFC 6614` TLS / `RFC 7360` DTLS).',
      keyConcepts: [
        {
          term: 'RADIUS Packet Anatomy (`Code`, `Identifier`, `Length`, `16-Byte Authenticator`)',
          detail:
            'Every RADIUS message begins with a 20-byte header: `Code` (`1=Access-Request`, `2=Access-Accept`, `3=Access-Reject`, `4=Accounting-Request`, `5=Accounting-Response`, `11=Access-Challenge`), 1-byte `Identifier` matching request/response, 2-byte `Length` (max `4096`), and 16-byte `Request/Response Authenticator`.'
        },
        {
          term: '`Message-Authenticator` (`Attr 80` / RFC 3579) & Blast-RADIUS (`CVE-2024-3596`) Defense',
          detail:
            'In classic RFC 2865 without EAP, `Access-Request` carried only a random 16-byte `Request Authenticator`, enabling Blast-RADIUS chosen-prefix MD5 collision forgery to convert `Access-Reject` into `Access-Accept` over unencrypted UDP! Enforcing `Message-Authenticator` (HMAC-MD5 over the entire packet, mandatory on ALL requests & responses in IOS-XE 17.15 + ISE 3.4 patches) neutralizes forgery until RadSec replaces UDP entirely.'
        },
        {
          term: 'Standard Port Numbers (`1812/1813` vs `1645/1646`) & `1700/3799` CoA',
          detail:
            'IANA assigned `UDP/1812` (Auth) and `UDP/1813` (Acct); Cisco legacy IOS defaults used `1645/1646`. Mixing `1812` on ISE with `1645` on a switch causes silent timeouts! Dynamic Authorization (`CoA/DM`) defaults to `UDP/1700` on Cisco IOS-XE/ISE (vs RFC 5176 standard `UDP/3799`).'
        },
        {
          term: 'Core IETF Attributes Used in Campus NAC',
          detail:
            'Key attributes include `User-Name (1)`, `NAS-IP-Address (4)`, `Service-Type (6)`, `Framed-IP-Address (8)`, `Filter-Id (11)`, `Class (25)`, `Called-Station-Id (30)`, `Calling-Station-Id (31)`, `Acct-Session-Id (44)`, `Tunnel-Type/Medium/Private-Group-ID (64/65/81)` for dynamic VLAN assignment, and `EAP-Message (79)`.'
        },
        {
          term: 'Cisco VSA (`Attr 26`, `Vendor-Id 9`) `cisco-av-pair` Enforcement Payloads',
          detail:
            'Cisco IOS-XE enforces granular NAC constructs via VSA `cisco-av-pair`: `ACS:CiscoSecure-Defined-ACL=<dACL>`, `cts:security-group-tag=<hex>-00`, `url-redirect=...`, `url-redirect-acl=...`, `device-traffic-class=voice`, `Audit-Session-Id=...`, and `ip:inacl#1=...`.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace how `Access-Request` attributes inform ISE policy: `Service-Type = Framed` / `Call-Check` distinguishes `802.1X` vs `MAB` (`Service-Type=Call-Check` or `Attr 6`), `Calling-Station-Id` carries the endpoint MAC, `NAS-IP-Address` + `NAS-Port-Id` identify the switch and physical interface, `Class (25)` acts as an opaque PSN state tag echoed back in `Accounting-Request`, and `EAP-Message (79)` encapsulates EAPoL frames across RADIUS.',
        'Preconditions: Standardize `auth-port 1812 acct-port 1813` across all NAD templates; strip legacy `1645/1646` configs; enable `radius-server attribute 6 on-for-login-auth`, `attribute 8 include-in-access-req`, `attribute 25 access-request include`, and `attribute 31 mac format ietf upper-case`; apply `Blast-RADIUS` `Message-Authenticator` enforcement patches on ISE (`3.3/3.4`) and IOS-XE.',
        'Platform Limits: RADIUS payload length is strictly capped at `4096 bytes` per UDP datagram (RFC 2865), and individual string attributes cap at `253 bytes` (forcing long `EAP-Message` TLS payloads or huge ACLs to split across multiple `Attr 79` or `cisco-av-pair` TLVs). Leaving `UDP/1812` unencrypted exposes identity attributes to passive WAN sniffers.',
        'Operational Risk Warning: Enabling strict `Require Message-Authenticator` enforcement on an ISE PSN globally before patching legacy wireless controllers, UPS devices, or third-party VPN concentrators that omit `Attr 80` on non-EAP `Access-Request` packets will silently drop those legacy device authentications.',
        'Deterministic Rollback: Keep Blast-RADIUS `Require Message-Authenticator` toggled per NAD group or phased rollout in ISE (`Administration > System > Settings > Security Settings` / NAD profile); if a legacy NAD breaks non-EAP MAB/TACACS-fallback auth, exempt only that legacy NAD profile temporarily while migrating it to patched firmware or RadSec.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 RFC-Compliant RADIUS Attributes, Ports & Message-Authenticator Hardening',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === 1. Standardize IANA Ports (1812/1813) & Canonical Attribute Formatting ===
radius-server attribute 6 on-for-login-auth
radius-server attribute 8 include-in-access-req
radius-server attribute 25 access-request include
radius-server attribute 31 mac format ietf upper-case
radius-server attribute 31 send nas-port-detail mac-only
radius-server vsa send authentication
radius-server vsa send accounting
!
! === 2. Enforce Blast-RADIUS (CVE-2024-3596) Message-Authenticator Verification ===
radius server ISE-PSN-1
 address ipv4 10.200.50.21 auth-port 1812 acct-port 1813
 require-message-authenticator
 key 7 <REDACTED>
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-ACC-01# show radius server-group all
! Server group ISE_PROD_GRP
!   Sharecount = 1  sg_unconfigured = FALSE
!   Type = standard  Memlocks = 1
!   Server(10.200.50.21:1812,1813) Transactions:
!     Authen: 1842, Accepts: 1790, Rejects: 52, Challenges: 4920
!     Message-Authenticator Required: TRUE, Invalid/Dropped: 0`
        },
        {
          title: 'Simulated RADIUS Access-Request & Access-Accept Wire Attribute Inspection',
          platform: 'RFC 2865 / RFC 3579 Wire Model (Wireshark / ISE Live Log)',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- Frame 1: Switch -> ISE PSN (UDP 1812 Access-Request) ---
!   Code: Access-Request (1), Identifier: 0x4A, Length: 248
!   User-Name (1): "host/LT-0482.corp.example"
!   NAS-IP-Address (4): 10.10.50.10
!   NAS-Port-Id (87): "GigabitEthernet1/0/14"
!   Service-Type (6): Framed (2)
!   Calling-Station-Id (31): "00-50-56-99-42-A1"
!   Framed-MTU (12): 1400
!   EAP-Message (79): [EAP-Response/Identity]
!   Cisco-AVPair (26/9): "audit-session-id=0A0A320A000014226762E110"
!   Message-Authenticator (80): 0x89f3c2... (HMAC-MD5 verified)
!
! --- Frame 2: ISE PSN -> Switch (UDP 1812 Access-Accept) ---
!   Code: Access-Accept (2), Identifier: 0x4A, Length: 196
!   Tunnel-Type (64): VLAN (13), Tunnel-Medium-Type (65): IEEE-802 (6)
!   Tunnel-Private-Group-ID (81): "110"
!   Cisco-AVPair (26/9): "ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-CORP_PC_ACL-6762e110"
!   Cisco-AVPair (26/9): "cts:security-group-tag=000a-00"
!   Message-Authenticator (80): 0x41a8d7...`
        }
      ],
      expected:
        'Simulated evidence: `show radius server-group all` confirms `Message-Authenticator Required: TRUE` with `0` invalid/dropped packets on `1812/1813`, and the wire trace decodes `Calling-Station-Id`, `audit-session-id`, `Tunnel-Private-Group-ID=110`, `ACS:CiscoSecure-Defined-ACL`, and `cts:security-group-tag=000a-00` cleanly.',
      comparisonTable: {
        title: 'Key RADIUS Attributes & Cisco VSAs in Enterprise NAC',
        headers: ['Attribute / ID', 'RFC / Vendor', 'Direction', 'Operational Role'],
        rows: [
          ['`User-Name` (1) / `Calling-Station-Id` (31)', 'RFC 2865', 'NAD -> PSN', 'Supplicant identity + endpoint MAC (`ietf upper-case`)'],
          ['`NAS-IP-Address` (4) / `NAS-Port-Id` (87)', 'RFC 2865/2869', 'NAD -> PSN', 'Switch identity + physical switchport for profiling/logs'],
          ['`Message-Authenticator` (80)', 'RFC 3579', 'Bidirectional', 'HMAC-MD5 integrity seal defeating Blast-RADIUS forgery'],
          ['`Tunnel-Private-Group-ID` (81)', 'RFC 2868', 'PSN -> NAD', 'Dynamic VLAN ID/Name push (`64=13`, `65=6`, `81=110`)'],
          ['`Cisco-AVPair` (`26`, Vendor `9`)', 'Cisco VSA', 'Bidirectional', '`audit-session-id`, `ACS:CiscoSecure-Defined-ACL`, `cts:security-group-tag`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Legacy `Access-Request` packets from a non-EAP branch firewall or printer appliance time out after applying ISE security patches',
          causes: [
            'ISE enforces `Message-Authenticator (Attr 80)` validation globally to mitigate Blast-RADIUS (`CVE-2024-3596`), while the legacy NAD firmware omitted `Attr 80` on PAP/MAB requests.',
            'Or Catalyst switch still used legacy `1645/1646` ports instead of `1812/1813`.'
          ],
          resolution: [
            'Verify `Attr 80` presence in PSN `TCP Dump` on `UDP/1812`; upgrade NAD firmware or configure `require-message-authenticator` cleanly, and isolate unpatched legacy NADs only if temporarily necessary until migrated to RadSec.'
          ]
        },
        {
          symptom:
            'ISE grants `Access-Accept` with `Corp_VLAN`, yet Catalyst switch fails to assign the dynamic VLAN or strips the `SGT`',
          causes: [
            'ISE returned `Tunnel-Private-Group-ID (81)` without mandatory companion attributes `Tunnel-Type (64) = VLAN` and `Tunnel-Medium-Type (65) = 802`, or `radius-server vsa send authentication` was omitted on the switch.',
            'Or the pushed VLAN ID did not exist in the switch local VLAN database.'
          ],
          resolution: [
            'Include all three RFC 2868 VLAN attributes (`64`, `65`, `81`), ensure `radius-server vsa send authentication` is configured on IOS-XE, and confirm the target VLAN exists (`show vlan brief`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What security weakness in classic UDP RADIUS does the Blast-RADIUS (`CVE-2024-3596`) vulnerability exploit, and how does `Message-Authenticator (Attr 80)` block it?',
          a: 'Classic RFC 2865 non-EAP `Access-Request` packets lack an authenticated integrity MAC over the request itself, allowing an on-path attacker to use a chosen-prefix MD5 collision on the `Response Authenticator` to forge an `Access-Accept` packet. Enforcing `Message-Authenticator` (`Attr 80`, HMAC-MD5 keyed with the shared secret) on BOTH `Access-Request` and responses breaks chosen-prefix collision forgery.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cisco recommend `radius-server attribute 31 mac format ietf upper-case` and `attribute 25 access-request include` on Catalyst switches?',
          a: 'Standardizing `Calling-Station-Id (31)` in `IETF` uppercase hyphenated format keeps MAC normalization uniform across wired, wireless, and multi-vendor NADs in ISE Endpoint dictionaries, while including `Class (25)` ensures session state correlation across re-authentications and RADIUS accounting records.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is classic UDP RADIUS considered cleartext-metadata even though engineers configure a pre-shared secret between Catalyst switches and ISE?',
          a: 'The RADIUS shared secret is used for packet authenticators, `Message-Authenticator` (`Attr 80`, RFC 3579) HMAC-MD5 integrity, MD5-XOR hiding of `User-Password (2)` (`RFC 2865`) in PAP, and MD5+Salt hiding of `Tunnel-Password (69)` (`RFC 2868`). Every outer control attribute—including `User-Name`, `Calling-Station-Id`, `Framed-IP-Address`, and `Tunnel-Private-Group-ID`—transits the wire unencrypted (though tunneled EAP methods protect inner EAP credentials via TLS), so full packet confidentiality requires **RadSec** (`RFC 6614` TLS or `RFC 7360` DTLS).',
          difficulty: 'Senior'
        },
        {
          q: 'Why must a RADIUS `Access-Accept` returning a dynamic VLAN via `Tunnel-Private-Group-ID (81)` always be paired with `Tunnel-Type (64)` and `Tunnel-Medium-Type (65)`?',
          a: 'RFC 2868 defines `Tunnel-Private-Group-ID (81)` generically for L2TP/PPTP/VLAN tunneling; without `Tunnel-Type = VLAN (13)` and `Tunnel-Medium-Type = IEEE-802 (6)`, IOS-XE cannot interpret attribute 81 as a campus Ethernet 802.1Q VLAN assignment and ignores it.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Inspect RADIUS Attributes, Blast-RADIUS Hardening & Cisco VSAs',
        objectives: [
          'Validate `1812/1813` port alignment, `Message-Authenticator` enforcement, and `VSA` delivery.',
          'Decode live RADIUS attributes (`Attr 31`, `Attr 64/65/81`, `Attr 80`, `Cisco-AVPair`) via capture.'
        ],
        steps: [
          'Configure `radius-server vsa send authentication`, `attribute 31 mac format ietf upper-case`, and `require-message-authenticator` on a Catalyst 9300.',
          'Capture a live 802.1X authentication on PSN port `1812` and verify `Message-Authenticator (80)` is present in `Access-Request`, `Access-Challenge`, and `Access-Accept`.',
          'Verify `show access-session` confirms applied dACL, VLAN, and SGT match the returned Cisco AV-Pairs.'
        ]
      },
      references: [
        {
          label: 'RFC 2865: Remote Authentication Dial In User Service (RADIUS)',
          url: 'https://www.rfc-editor.org/info/rfc2865'
        },
        {
          label: 'RFC 3579: RADIUS Support For Extensible Authentication Protocol (EAP)',
          url: 'https://www.rfc-editor.org/info/rfc3579'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring VLAN RADIUS Attributes (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_vlan_radius_attributes.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 10. nac-radsec-dtls-radius-tls2083
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-radsec-dtls-radius-tls2083',
      title: 'RadSec (RADIUS over TLS RFC 6614 & DTLS RFC 7360): TCP/2083 Encryption, PKI & CoA Mechanics',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Replace cleartext-metadata UDP/MD5 RADIUS with RadSec TLS (RFC 6614, TCP/2083) or DTLS (RFC 7360, UDP/2083) on IOS-XE 17.15 and Cisco ISE 3.4 using mutual X.509 certificate authentication and shared-connection CoA.',
      tags: ['RadSec', 'RFC 6614', 'RFC 7360', 'TCP 2083', 'DTLS', 'ISE 3.4', 'PKI', 'mTLS', 'Blast-RADIUS'],
      overview:
        'As enterprises extend NAC across untrusted SD-WAN circuits, Internet breakouts, and cloud-hosted ISE PSNs, unencrypted UDP/1812 RADIUS becomes untenable—exposing user/MAC attributes in cleartext, suffering UDP IP fragmentation drops, and relying on weak MD5 shared secrets vulnerable to Blast-RADIUS. **RadSec (`RFC 6614` TLS over `TCP/2083` / `RFC 7360` DTLS over `UDP/2083`)** encapsulates full RADIUS Authentication, Accounting, and Dynamic Authorization (`CoA`) inside a mutually authenticated TLS/DTLS session with fixed standardized secret `radsec`/`radius/dtls`.',
      keyConcepts: [
        {
          term: 'RadSec Transport (`TCP/2083` TLS vs `UDP/2083` DTLS)',
          detail:
            'Standard RadSec (RFC 6614) binds a persistent `TCP/2083` TLS tunnel between Catalyst NAD and ISE PSN, eliminating UDP packet-size limits and NAT timeout problems. IOS-XE 17.x and ISE also support `DTLS` (`UDP/2083`) where avoiding TCP head-of-line blocking under WAN loss is desired.'
        },
        {
          term: 'Mutual X.509 PKI Authentication (`radsec` Fixed Secret)',
          detail:
            'RFC 6614 replaces per-switch manual shared secrets with mutual TLS certificate verification (both the Catalyst switch PKI `trustpoint` and ISE PSN `RADIUS DTLS/TLS` certificate validate against trusted Enterprise CA chains) and uses the literal standardized string `radsec` internally for packet authenticators.'
        },
        {
          term: 'Single-Socket Bidirectional CoA Inside RadSec',
          detail:
            'Unlike classic UDP RADIUS where PSNs initiate separate reverse `UDP/1700` connections back to every switch (often blocked by branch NAT/firewalls!), RadSec enables CoA requests to ride back inside the already-established `TCP/2083` TLS connection initiated outbound by the switch.'
        },
        {
          term: 'EAP-TLS / Fragmentation Relief Over TCP/2083',
          detail:
            'Wrapping EAP-TLS certificate exchanges inside a persistent TCP/2083 TLS tunnel eliminates UDP IP fragmentation drops at intermediate firewalls—TLS automatically segments large RADIUS payloads cleanly over TCP MSS.'
        },
        {
          term: 'RadSec Connection Scaling & Head-of-Line Blocking Caveats',
          detail:
            'Because each NAD maintains long-lived TLS state on the PSN, PSNs must size TCP file-descriptor/TLS session budgets (`up to thousands of NADs per PSN`), and lossy WAN circuits can trigger TCP head-of-line stalling if one switch tunnels hundreds of ports through a single TCP connection unless `DTLS` or dual-PSN sessions are used.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: RadSec solves three huge architectural pain points simultaneously: (1) complete confidentiality and cryptographic integrity against Blast-RADIUS and WAN sniffing, (2) zero per-switch shared-secret sprawl (rotating NAD credentials uses automated EST/SCEP PKI renewals instead of Touching 2,000 switch configs), and (3) NAT-friendly branch CoA riding inbound over the outbound switch-initiated `TCP/2083` socket.',
        'Preconditions: Synchronize NTP (`show ntp`) on every NAD and ISE PSN before certificate exchange; enroll every Catalyst switch with a device certificate (`EST` or `SCEP` PKI trustpoint) carrying `Client Authentication` + `Server Authentication` EKUs and matching hostname/SAN; enable `Enable RADIUS DTLS/TLS` on ISE NAD definitions and bind the PSN `RADIUS DTLS` System Certificate.',
        'Platform Limits: Older Catalyst switches or third-party IoT switches may lack RFC 6614 support; if an enterprise CA certificate expires or NTP drifts on a branch Catalyst 9300, the TLS handshake fails completely until fixed (making `Critical Auth` fallback essential!). On very large `10,000+ NAD` deployments, distribute RadSec connections evenly across multiple PSNs rather than terminating every switch on one PSN.',
        'Operational Risk Warning: Deploying RadSec without an automated enrollment/renewal protocol (`EST` RFC 7030 or `SCEP`) creates a ticking time bomb when switch trustpoint certificates expire simultaneously—causing mass 802.1X AND CoA failure across entire buildings.',
        'Deterministic Rollback: Keep classic `UDP/1812` server definitions staged (or retain `aaa group` fallback entries) during phased RadSec cutovers; if a TLS trustpoint or cipher mismatch stalls authentication on a pilot switch, switch the `aaa group server radius` priority back to the `UDP/1812` server entry (`no protocol tls` or alternate server group) and verify `show aaa servers` returns `UP`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 RadSec (TCP/2083 TLS) & PKI Trustpoint Configuration',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === 1. Configure PKI Trustpoints (Enterprise Root/Sub-CA + Switch Cert) ===
crypto pki trustpoint CORP-EST-CA
 enrollment url https://ca.corp.example:8443/.well-known/est
 subject-name CN=c9300-br1.corp.example
 revocation-check crl none
 rsakeypair TP-RADSEC-KEY 2048
!
! === 2. Configure RadSec Server Profile (RFC 6614, TCP 2083) ===
radius server ISE-PSN1-RADSEC
 address ipv4 10.200.50.21 auth-port 2083 acct-port 2083
 protocol tls
 tls connection timeout 5
 tls idle-timeout 60
 tls trustpoint client CORP-EST-CA
 tls trustpoint server CORP-EST-CA
 tls match-server-identity hostname ise-psn1.ise.lab.internal
!
aaa group server radius ISE_RADSEC_GRP
 server name ISE-PSN1-RADSEC
 ip radius source-interface Loopback0
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BR1# show radius tls connections
! Server: ISE-PSN1-RADSEC (10.200.50.21:2083)
!   State: CONNECTED (TLSv1.3 / TLS_AES_256_GCM_SHA384)
!   Trustpoint Client: CORP-EST-CA, Server Identity Verified: ise-psn1.ise.lab.internal
!   Packets Sent: 4120, Received: 4118, CoA-over-TLS: Enabled`
        },
        {
          title: 'ISE 3.4 RadSec NAD Binding & DTLS/TLS Certificate Diagnostics',
          platform: 'Cisco ISE 3.4 + IOS-XE 17.15',
          code: `! === Verify RadSec Port Listening & Certificate Trust on ISE ===
show ports | include 2083
show logging application ise-psc.log tail | include RADSEC
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-psn1/admin# show ports | include 2083
! tcp        0      0 10.200.50.21:2083       0.0.0.0:*               LISTEN
! udp        0      0 10.200.50.21:2083       0.0.0.0:*               LISTEN
!
! --- ISE GUI Configuration Model (Network Devices > C9300-BR1) ---
! Network Device IP: 10.10.90.1/32
! [x] RADIUS Authentication Settings -> Shared Secret: (standard UDP fallback if used)
! [x] Enable RADIUS DTLS/TLS -> Port: 2083 -> Match Client Cert SAN/CN
! Certificates > System Certificates > ise-psn1: Bind "RADIUS DTLS" Usage`
        }
      ],
      expected:
        'Simulated evidence: `show radius tls connections` on `C9300-BR1` displays `CONNECTED` (`TLSv1.3`) to `10.200.50.21:2083` with verified server identity `ise-psn1.ise.lab.internal` and `CoA-over-TLS: Enabled`, while `show ports` on `ise-psn1` confirms listening sockets on port `2083`.',
      comparisonTable: {
        title: 'Classic UDP RADIUS vs RadSec TLS (`TCP/2083`) vs RadSec DTLS (`UDP/2083`)',
        headers: ['Architecture Dimension', 'Classic UDP RADIUS (`1812/1813`)', 'RadSec TLS (`TCP/2083`)', 'RadSec DTLS (`UDP/2083`)'],
        rows: [
          ['Payload Confidentiality', 'Password/Tunnel-Pwd hidden only (metadata cleartext; EAP TLS only for inner tunnel)', 'Full TLS encryption (RFC 6614)', 'Full DTLS encryption (RFC 7360)'],
          ['Blast-RADIUS Mitigation', 'Requires `Message-Authenticator`', 'Cryptographically immune inside TLS', 'Cryptographically immune inside DTLS'],
          ['NAT / Firewall CoA Behavior', 'Separate reverse `UDP/1700` required', 'Rides inside outbound `TCP/2083` socket', 'Uses established DTLS session / NAT state'],
          ['Lossy WAN Behavior', 'Retransmit timers per request', 'TCP head-of-line blocking under packet loss', 'No TCP HoL blocking; best for noisy WANs']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show radius tls connections` cycles continuously between `CONNECTING` and `DISCONNECTED` after enabling RadSec on `C9300-BR1`',
          causes: [
            'Switch clock lacked NTP synchronization, causing X.509 certificate validity check failure, OR `tls match-server-identity hostname` did not match the ISE PSN certificate SAN.',
            'Or ISE PSN lacked a certificate bound to the `RADIUS DTLS` usage role (`System Certificates`).'
          ],
          resolution: [
            'Verify `show clock` / `show ntp status` on switch and ISE, inspect `show crypto pki certificates` on the switch, and verify ISE `System Certificates` binds the `RADIUS DTLS` usage with matching SAN FQDN.'
          ]
        },
        {
          symptom:
            'RadSec TCP/2083 connects cleanly and authenticates endpoints, yet ISE CoA quarantine/reauth fails at branches behind NAT',
          causes: [
            'ISE NAD configuration had `Send CoA over RadSec` disabled or sent CoA out to the un-NATted `NAS-IP-Address` on `UDP/1700` instead of reusing the active `TCP/2083` RadSec connection.'
          ],
          resolution: [
            'Enable CoA over RadSec/TLS inside ISE Network Device RadSec settings (`Send CoA using TLS/DTLS connection`) and ensure the switch does not force mismatched `dynamic-author` UDP expectations.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does RadSec (`TCP/2083`) solve branch NAT firewall CoA failures that break traditional `UDP/1812` + `UDP/1700` designs?',
          a: 'In classic RADIUS, the branch switch initiates outbound `UDP/1812` through a NAT/PAT firewall, yet ISE must initiate a brand-new inbound `UDP/1700` CoA connection back toward the branch—which NAT and stateful firewalls block. In RadSec, the switch initiates one persistent outbound `TCP/2083` TLS tunnel, and ISE sends CoA messages right back down that existing authenticated TCP stream.',
          difficulty: 'Principal'
        },
        {
          q: 'How does RadSec authenticate peers instead of configuring unique 32-character RADIUS shared secrets on 2,000 switches?',
          a: 'RadSec (RFC 6614) uses mutual X.509 PKI authentication during the TLS/DTLS handshake—both the Catalyst switch trustpoint and the ISE PSN RADIUS DTLS/TLS certificate validate each other via trusted Enterprise CAs—while standardized dummy secret `radsec` is used at the inner RADIUS packet layer.',
          difficulty: 'Senior'
        },
        {
          q: 'When would a Principal architect choose RadSec over `DTLS (UDP/2083)` instead of `TLS (TCP/2083)` for remote wireless or SD-WAN campuses?',
          a: 'Over lossy WAN links (LTE/broadband SD-WAN), a single dropped packet inside `TCP/2083` pauses every concurrent EAP authentication multiplexed on that switch’s single TCP stream (head-of-line blocking) until TCP retransmits. `DTLS (UDP/2083)` preserves full encryption and Blast-RADIUS immunity while letting individual RADIUS exchanges retry independently without stalling parallel users.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is `Critical Auth` (`AAA_DOWN`) plus automated PKI renewal (`EST`/`SCEP`) even more critical when running RadSec than UDP RADIUS?',
          a: 'Because RadSec depends entirely on valid mutual X.509 certificates and NTP time accuracy: if the switch trustpoint certificate expires or CRL/OCSP fails hard without renewal, 100% of RadSec TLS tunnels drop simultaneously across the site—making automated `EST` renewal and IBNS 2.0 `Critical Auth` essential survival layers.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Deploy RadSec (`TCP/2083`) Mutual TLS Between Catalyst 9300 & ISE 3.4',
        objectives: [
          'Bind PKI trustpoints on IOS-XE and `RADIUS DTLS` certificate usage on ISE 3.4.',
          'Verify encrypted `TCP/2083` auth, accounting, and CoA delivery.'
        ],
        steps: [
          'Import Enterprise Root/Sub-CA certificates into both Catalyst `crypto pki trustpoint` and ISE `Trusted Certificates`, and enroll switch identity certs.',
          'Configure `protocol tls` on port `2083` on the Catalyst `radius server` and enable RadSec on the ISE Network Device entry.',
          'Verify `show radius tls connections` reads `CONNECTED` and capture traffic on port `2083` to prove attributes and credentials are fully encrypted.'
        ]
      },
      references: [
        {
          label: 'RFC 6614: Transport Layer Security (TLS) Encryption for RADIUS',
          url: 'https://www.rfc-editor.org/info/rfc6614'
        },
        {
          label: 'RFC 7360: Datagram Transport Layer Security (DTLS) as a Transport Layer for RADIUS',
          url: 'https://www.rfc-editor.org/info/rfc7360/'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring RadSec (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radsec.html'
        },
        {
          label: 'Cisco Catalyst 9500 Configuring RadSec (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sec/b_1715_sec_9500_cg/configuring_radsec.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 11. nac-radius-loadbalance-coa-reauth
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-radius-loadbalance-coa-reauth',
      title: 'RADIUS Load Balancing (`least-outstanding`), Interim Accounting & CoA Session Correlation',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master native IOS-XE RADIUS `least-outstanding` session pinning, Accounting Interim Updates (`newinfo periodic`), `Audit-Session-Id` correlation, and RFC 5176 CoA ACK/NAK behavior.',
      tags: ['RADIUS Load Balance', 'least-outstanding', 'CoA', 'RFC 5176', 'Audit-Session-Id', 'Interim Accounting', 'IOS-XE 17.15'],
      overview:
        'Dynamic NAC workflows—captive portal posture compliance, profiler VLAN changes, and SOAR ANC quarantine—rely entirely on asynchronous **Change of Authorization (CoA, RFC 5176)** packets reaching the exact Catalyst session record milliseconds or hours after login. When switches lack `aaa accounting update newinfo periodic`, fail to send `Audit-Session-Id`, or misconfigure load-balanced `preferred-server` pinning across PSNs, CoA fails silently with `404/503 Session Context Not Found` even while initial 802.1X works cleanly.',
      keyConcepts: [
        {
          term: 'IOS-XE `load-balance method least-outstanding` & EAP Session Pinning',
          detail:
            'Distributes new EAP conversations across PSNs with the fewest active unanswered transactions (`batch-size 25` rotates after 25 sessions rather than per-packet!), while automatically pinning all subsequent `Access-Challenge` round trips of an in-flight EAP conversation to the SAME PSN—without needing an external F5 load balancer.'
        },
        {
          term: 'Accounting `Start`, `Interim-Update` (`newinfo periodic`) & `Stop`',
          detail:
            '`aaa accounting dot1x default start-stop` emits `Acct-Status-Type=Start` at authorization, yet the endpoint frequently acquires DHCP IP (`Framed-IP-Address`) AFTER initial 802.1X completes! Enabling `aaa accounting update newinfo periodic <minutes>` forces the switch to send updated `Interim-Update` packets once DHCP/IPDT learns the client IP so ISE MnT/pxGrid and CoA hold accurate IP-to-Session mappings.'
        },
        {
          term: '`Audit-Session-Id` & `Acct-Session-Id` Correlation Mechanics',
          detail:
            'Every IBNS 2.0 session generates a globally unique 24-hex-character `cisco-av-pair="audit-session-id=..."` binding switch IP, timestamp, and sequence counter. ISE keys live sessions and constructs CoA packets (`CoA-Request` Port-Bounce, Reauth, or Disconnect) using `Audit-Session-Id` + `Calling-Station-Id` so multi-auth ports with 3 endpoints never bounce the wrong device!'
        },
        {
          term: 'RFC 5176 CoA Action Types & NAK Codes (`402`, `503`, `504`)',
          detail:
            'ISE issues three main CoA payloads over `UDP/1700` (or RadSec): `Reauthenticate` (`subscriber:command=reauthenticate`, non-disruptive re-eval preserving link), `Port-Bounce` (`bounce-host-port`, drops link 1–3s to force DHCP renewal after VLAN change), and `Disconnect-Request` (`CoA-Terminate`). Switch returns `CoA-ACK (44)` or `CoA-NAK (45)` with RFC 5176 `Error-Cause` (`402=Missing Attr`, `503=Session Context Not Found`, `504=Invalid Request`).'
        },
        {
          term: '`ignore-acct-port` / `ignore-auth-port` & `non-responsive` Isolation',
          detail:
            'In `aaa group server radius`, `batch-size` and `deadtime` prevent one hung PSN from stalling accounting queues (`aaa accounting send stop-record authentication failure` ensures rejected/terminated contexts close cleanly on MnT).'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace why `aaa accounting update newinfo` (or `newinfo periodic 1440`) is mandatory in modern campus NAC: 802.1X authenticates BEFORE DHCP assigns an IPv4/IPv6 address, so the initial `Access-Request` has no IP. Once `IP Device Tracking` (`device-tracking`) learns `10.30.14.88`, `newinfo` fires an immediate `Accounting Interim-Update` carrying `Framed-IP-Address`, updating ISE MnT, pxGrid firewalls, and enabling IP-targeted ANC CoA.',
        'Preconditions: Enable `device-tracking` (`ip device tracking` / `device-tracking policy`) on access VLANs/ports; configure `aaa accounting identity default start-stop group ISE_PROD_GRP` (IBNS 2.0 `identity` accounting handles both dot1x and MAB uniformly); configure `aaa server radius dynamic-author` trusting EVERY PSN IP and matching `domain` / `auth-type any` (`all`).',
        'Platform Limits: Setting `aaa accounting update periodic` too aggressively (e.g., every `1 minute` across `100,000` endpoints) floods PSNs and MnT with `~1,667` extra accounting writes per second! Cisco best practice uses `newinfo` (event-driven IP/attribute change trigger) paired with long `periodic 1440` (`24h`) safety refreshes.',
        'Operational Risk Warning: Configuring `aaa server radius dynamic-author` with `auth-type session-key` mismatches or omitting `ignore-server-key` vs explicit per-PSN `server-key`, or allowing `CoA` `Port-Bounce` globally on industrial PLC/VoIP VLANs, silently breaks posture remediation or drops live hospital/OT equipment links.',
        'Deterministic Rollback: If aggressive `periodic` accounting saturates MnT CPU or a new `CoA` profile triggers unwanted port bounces, increase `periodic` back to `1440` (`aaa accounting update newinfo periodic 1440`), revert the ISE Authorization Profile CoA flag from `Port-Bounce` to `Reauthenticate`, and inspect `show aaa dynamic-author statistics` to verify zero pending NAK storms.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Native Load-Balancing, Newinfo Accounting & Dynamic-Author CoA',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === 1. Identity Accounting with Event-Driven Newinfo Updates ===
aaa accounting identity default start-stop group ISE_PROD_GRP
aaa accounting update newinfo periodic 1440
aaa accounting send stop-record authentication failure
!
! === 2. Native Least-Outstanding RADIUS Load Balancing (Batch Pinning) ===
aaa group server radius ISE_PROD_GRP
 server name ISE-PSN-DC1
 server name ISE-PSN-DC2
 load-balance method least-outstanding batch-size 25
 deadtime 5
!
! === 3. RFC 5176 Dynamic Author (CoA) Receiver Configuration ===
aaa server radius dynamic-author
 client 10.200.50.21 server-key 7 <REDACTED>
 client 10.200.51.21 server-key 7 <REDACTED>
 auth-type any
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-ACC-01# show aaa dynamic-author statistics
! Dynamic Author Statistics:
!   COA requests received   : 1284
!   COA ACK responses sent  : 1281
!   COA NAK responses sent  : 3 (503 Session Context Not Found: 3)`
        },
        {
          title: 'CoA Transaction & Audit-Session-Id Verification on Switch & ISE',
          platform: 'Cisco IOS-XE 17.15 + RFC 5176 CoA Model',
          code: `show access-session interface GigabitEthernet1/0/14 details
show device-tracking database interface GigabitEthernet1/0/14
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-ACC-01# show access-session interface GigabitEthernet1/0/14 details
!       Audit-Session-ID: 0A0A320A000014226762E110
!           IPv4 Address: 10.30.14.88
!            MAC Address: 0050.5699.42a1
!                 Status: Authorized
!
! --- Simulated ISE PSN CoA-Request (UDP 1700 -> Switch:1700) ---
! Code: CoA-Request (43), Identifier: 0x9E
!   Calling-Station-Id (31): "00-50-56-99-42-A1"
!   Cisco-AVPair (26/9): "audit-session-id=0A0A320A000014226762E110"
!   Cisco-AVPair (26/9): "subscriber:command=reauthenticate"
! --- Switch Reply ---
! Code: CoA-ACK (44), Identifier: 0x9E`
        }
      ],
      expected:
        'Simulated evidence: `show aaa dynamic-author statistics` records `1,281 CoA-ACK` responses against `1,284` requests, and `show access-session` confirms `Audit-Session-ID: 0A0A320A000014226762E110` plus learned `IPv4 Address: 10.30.14.88` propagated via `newinfo` interim accounting.',
      comparisonTable: {
        title: 'RADIUS CoA Actions & RFC 5176 NAK Failure Signatures',
        headers: ['CoA Command / Response', 'Wire Payload / Code', 'Switch Behavior on Endpoint', 'Typical Engineering Use Case'],
        rows: [
          ['`Reauthenticate`', '`subscriber:command=reauthenticate`', 'Keeps link UP; re-runs auth/dACL/SGT exchange', 'Posture upgrade (`Quarantine -> Permit`), role shift'],
          ['`Port-Bounce`', '`bounce-host-port`', 'Cycles PHY link down/up (`1-3s`)', 'Cross-VLAN move forcing OS DHCP renewal'],
          ['`Disconnect / Terminate`', '`Disconnect-Request` (Code 40)', 'Immediately clears session & drops port auth', 'Compromised endpoint revocation / guest expiry'],
          ['`CoA-NAK (Error 503)`', 'Code 45 + `Error-Cause=503`', 'Switch rejects CoA; session unchanged', 'Endpoint unplugged, roamed, or `Audit-Session-Id` stale']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE Profiler detects a Canon printer and fires CoA, yet ISE reports `CoA Failed` and `show aaa dynamic-author statistics` shows zero received CoA packets',
          causes: [
            'Catalyst switch lacked `aaa server radius dynamic-author` entry for the specific PSN IP originating the CoA (or shared key mismatch).',
            'Or an intermediate firewall/ACL dropped `UDP/1700` from ISE PSN subnet to switch `Loopback0`.'
          ],
          resolution: [
            'Verify `aaa server radius dynamic-author` lists EVERY PSN IP with matching secret and `auth-type any`, confirm firewall rules permit `UDP/1700` (`PSNs -> NAD Loopbacks`), and check `show aaa dynamic-author statistics`.'
          ]
        },
        {
          symptom:
            'Switch logs `CoA NAK 503 Session Context Not Found` whenever SOAR/ANC sends quarantine by IP address (`10.30.14.88`)',
          causes: [
            'Missing `device-tracking` or `aaa accounting update newinfo` meant ISE never received the post-DHCP `Framed-IP-Address` Interim-Update.',
            'Or endpoint roamed to another switch/AP whose `Accounting-Start` had not overwritten the stale PSN mapping yet.'
          ],
          resolution: [
            'Enable `device-tracking` and `aaa accounting identity default start-stop` + `aaa accounting update newinfo periodic 1440`, then confirm MnT Live Sessions displays accurate endpoint IPv4/IPv6 addresses.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is `aaa accounting update newinfo periodic 1440` vastly superior to `aaa accounting update periodic 5` across a 50,000-port campus?',
          a: 'Running 5-minute periodic updates across 50,000 active sessions floods PSNs and MnT with ~167 redundant accounting packets every second even when nothing changed. `newinfo` triggers an immediate `Interim-Update` ONLY when a meaningful session attribute changes (such as `IP Device Tracking` discovering a post-DHCP IPv4/IPv6 address), while `1440` adds a gentle 24-hour heartbeat.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact problem does `load-balance method least-outstanding batch-size 25` solve on IOS-XE switches without requiring an external F5 load balancer?',
          a: 'Pure per-packet round-robin splits multi-round `Access-Request`/`Access-Challenge` EAP-TLS exchanges across different PSNs, breaking TLS state. `least-outstanding batch-size 25` selects the PSN with lowest active pending queue for each new session batch while keeping all EAP frames of an individual session pinned to that same PSN.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do Catalyst switches running IBNS 2.0 prefer `aaa accounting identity default start-stop` over legacy `aaa accounting dot1x default start-stop`?',
          a: 'Legacy `dot1x` accounting only tracks 802.1X sessions and misses MAB or WebAuth events unless separate accounting lists are bound. `aaa accounting identity` uniformly logs `Start`, `Interim-Update`, and `Stop` records for `802.1X`, `MAB`, and `WebAuth` under the single `Audit-Session-Id` context.',
          difficulty: 'Senior'
        },
        {
          q: 'When troubleshooting a `CoA-NAK Error-Cause 503 (Session Context Not Found)`, what are the three most common engineering root causes?',
          a: '(1) The endpoint physically unplugged or roamed to another switch/WLC while ISE still held the old session record, (2) `Audit-Session-Id` was not sent or differed between authentication and CoA (`radius-server vsa send authentication` missing), or (3) a silent switch reload cleared local session tables without `Accounting-Stop` reaching MnT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate `least-outstanding`, `newinfo` Accounting & CoA ACK/NAK Forensics',
        objectives: [
          'Observe `newinfo` Interim-Update transmitting client IP to ISE after DHCP completion.',
          'Trigger `Reauthenticate` vs `Port-Bounce` CoA and inspect `show aaa dynamic-author statistics`.'
        ],
        steps: [
          'Configure `aaa accounting identity default start-stop`, `aaa accounting update newinfo periodic 1440`, and `load-balance method least-outstanding batch-size 25`.',
          'Authenticate a DHCP client on `Gi1/0/14` and verify MnT Live Sessions populates the client IPv4 address within seconds of DHCP ACK.',
          'Trigger a CoA Reauthenticate from ISE MnT Live Logs and verify `CoA ACK responses sent` increments on the switch.'
        ]
      },
      references: [
        {
          label: 'RFC 5176: Dynamic Authorization Extensions to RADIUS (CoA)',
          url: 'https://www.rfc-editor.org/info/rfc5176'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring RADIUS Server Load Balancing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/radius_server_load_balancing.html'
        },
        {
          label: 'Cisco Catalyst 9300 Change of Authorization Support (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/change_of_authorization_support.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 12. nac-tacacs-device-admin-command-sets
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-tacacs-device-admin-command-sets',
      title: 'TACACS+ (RFC 8907) Protocol Internals: Single-Connect TCP/49, Shell Profiles & Regex Command Sets',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer rock-solid TACACS+ (RFC 8907 & RFC 9887 over TLS 1.3) Device Administration with TCP/49 single-connection reuse, exact sequence-state mechanics, Shell Profiles, regex Command Set pitfalls, and break-glass local fallback.',
      tags: ['TACACS+', 'RFC 8907', 'RFC 9887', 'TCP 49', 'Command Sets', 'Shell Profile', 'Single-Connection', 'Device Admin', 'RBAC'],
      overview:
        'While RADIUS dominates endpoint access, **TACACS+ (`RFC 8907` / modern TLS extension `RFC 9887`)** governs infrastructure CLI/API device administration because it runs reliably over `TCP/49`, decouples **Authentication**, **per-command Authorization**, and **Accounting**, and shields the body (via MD5 XOR obfuscation in `RFC 8907` or full TLS 1.3 encryption in `RFC 9887`) rather than only a single password field. Yet subtle mistakes in IOS-XE `method-list` ordering, omitting `aaa authorization config-commands`, miswriting ISE `Command Set` regexes, or misunderstanding `single-connection` socket resets routinely lock engineers out of switches or leave Tier-1 operators with unintended root config rights.',
      keyConcepts: [
        {
          term: 'RFC 8907 Wire Anatomy (`12-Byte Cleartext Header` + `MD5-Obfuscated Body` vs `RFC 9887` TLS 1.3)',
          detail:
            'Classic TACACS+ (`RFC 8907` Sec 4.5 & 10.1) uses an **unencrypted 12-byte cleartext header** (`version=0xC0/0xC1`, `type=1/2/3`, `seq_no`, `flags` [`UNENCRYPTED`, `SINGLE_CONNECT`], `session_id`, `length`) followed by a body using iterated MD5 XOR pseudo-random pad **obfuscation**—explicitly NOT true cryptographic encryption and lacking integrity/replay protection! Management VRFs isolate *routing* only (NOT payload confidentiality); protect RFC 8907 inside IPsec/trusted OOB links or deploy **`RFC 9887` TACACS+ over TLS 1.3 (`TCP/300`)**.'
        },
        {
          term: '`single-connection` Persistent Socket Reuse vs Per-Command TCP Teardown',
          detail:
            'Without `single-connection`, every submitted CLI command (`show run`, `conf t`, `interface ...`) triggers an AuthZ/Acct AAA transaction that opens and closes a new `TCP/49` 3-way handshake—generating massive socket churn on ISE PSNs during Ansible/Netmiko runs! (Note: individual typed keystrokes stay inside the SSH channel to the switch.) `single-connection` multiplexes AAA transactions over one persistent `TCP/49` socket (using distinct `session_id`s).'
        },
        {
          term: 'Shell Profiles (`priv-lvl`, `custom attributes`) vs Command Sets (First-Match Regex)',
          detail:
            '`Shell Profile` establishes session privilege (`priv-lvl=15`, `autocommand`, or NX-OS `shell:roles="network-operator"`). `Command Sets` evaluate individual executed commands top-down using `Permit` / `Deny` / `DenyAlways` matching against `command` + `arguments` (e.g., permitting `show` with any args while denying `reload` or `erase`).'
        },
        {
          term: '`aaa authorization config-commands` & IOS-XE Fallback Semantics',
          detail:
            'Without `aaa authorization config-commands`, IOS-XE authorizes `configure terminal` (`exec` / level 15) and then skips TACACS+ authorization for every sub-command typed inside config mode (`router bgp`, `no vlan 10`)! Additionally, `if-authenticated` permits already logged-in sessions to keep working ONLY if TACACS+ servers are unreachable (`ERROR`), NOT when TACACS+ explicitly returns `FAIL` (denied command).'
        },
        {
          term: 'Emergency Break-Glass Local Access & Console Protection',
          detail:
            'Production AAA lists always bind `CONSOLE_AUTH local group TACACS_GRP` (local first on physical serial console!) and `VTY_AUTH group TACACS_GRP local` (local fallback ONLY when all TACACS+ servers return `ERROR`/timeout—never on wrong password) paired with vaulted local `username ... privilege 15 secret`.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Walk through the three independent TACACS+ phases when an engineer SSHs to a Catalyst switch: (1) `AuthN` validates AD password/MFA via `VTY_AUTH`, (2) `AuthZ EXEC` checks `Shell Profile` assigning `priv-lvl=15` (or `priv-lvl=1`), (3) `AuthZ Commands 15` sends EVERY command + arguments (including config sub-commands if `config-commands` is enabled!) to ISE Command Set evaluation, and (4) `Acct Commands 15` logs both successes and rejected attempts to MnT.',
        'Preconditions: Ensure `ISE Device Admin` license is active and Device Admin persona is enabled on target PSNs; verify `TCP/49` reachability from `Loopback0`/management VRF to PSNs; stage local emergency admin user (`secret 9` scrypt/type-9 hash!) BEFORE enabling `aaa authorization` on VTY lines; test a second SSH window while keeping the original SSH session open!',
        'Platform Limits: Classic TACACS+ (`RFC 8907` Sections 4.5 & 10.1) leaves a 12-byte cleartext header and applies MD5 XOR body obfuscation rather than AES/TLS with integrity checks—a Management VRF provides routing segmentation, NOT payload confidentiality, so FIPS/NIST compliance requires IPsec transport wrapping or **`RFC 9887` TACACS+ over TLS 1.3 (`TCP/300`)**. `Command Sets` evaluate regex strictly against exact IOS/NX-OS expanded command tokens (`configure terminal`, NOT `conf t`—the switch expands abbreviations before sending the `TACACS+ AUTHOR REQUEST`).',
        'Operational Risk Warning: Never apply `aaa authorization commands 15 default group TACACS_GRP` without `local` or `if-authenticated` fallback AND never remove your open SSH session before validating `show` + `configure terminal` authorization in a separate parallel SSH session—a broken Command Set (`Permit` missing `exit`/`show`) can lock out active admins instantaneously.',
        'Deterministic Rollback: Keep an active SSH session open during AAA edits (`configure terminal` -> `aaa ...`) or use IOS-XE `configure replace ... revert trigger timer 5`! If a Command Set typo locks out `conf t` over VTY, connect via out-of-band console (`CONSOLE_AUTH` checks `local` first), remove or revert the `aaa authorization` line, and restore clean policy on ISE.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 RFC 8907 TACACS+ Hardening, Single-Connect & Config-Command AuthZ',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === 1. Local Emergency Account (Type-9 Scrypt Hash) & Loopback Source ===
username breakglass-admin privilege 15 secret 9 $9$x8K2...<VAULT_HASH>
ip tacacs source-interface Loopback0
!
! === 2. TACACS+ Servers with Single-Connection Multiplexing ===
tacacs server ISE-TAC-DC1
 address ipv4 10.200.50.21
 key 7 <REDACTED>
 single-connection
 timeout 5
tacacs server ISE-TAC-DC2
 address ipv4 10.200.51.21
 key 7 <REDACTED>
 single-connection
 timeout 5
!
aaa group server tacacs+ ISE_TAC_GRP
 server name ISE-TAC-DC1
 server name ISE-TAC-DC2
!
! === 3. Decoupled AuthN, Config-Command AuthZ & Accounting ===
aaa authentication login VTY_AUTH group ISE_TAC_GRP local
aaa authentication login CON_AUTH local group ISE_TAC_GRP
aaa authorization exec VTY_EXEC group ISE_TAC_GRP local if-authenticated
aaa authorization commands 1 VTY_CMD1 group ISE_TAC_GRP if-authenticated
aaa authorization commands 15 VTY_CMD15 group ISE_TAC_GRP if-authenticated
aaa authorization config-commands
aaa accounting exec default start-stop group ISE_TAC_GRP
aaa accounting commands 15 default start-stop group ISE_TAC_GRP
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9500-CORE-01# show running-config | section aaa authorization
! aaa authorization exec VTY_EXEC group ISE_TAC_GRP local if-authenticated
! aaa authorization commands 15 VTY_CMD15 group ISE_TAC_GRP if-authenticated
! aaa authorization config-commands`
        },
        {
          title: 'TACACS+ Socket Verification, ISE Command Set Model & Simulated AuthZ Trace',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4 Device Admin',
          code: `show tacacs
test aaa group ISE_TAC_GRP netops_user <TEST_PASS> new-code
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9500-CORE-01# show tacacs
! Tacacs+ Server: 10.200.50.21:49
!          Socket opens: 1 (single-connection active)
!         Socket closes: 0
!          Packet reads: 4820, Packet writes: 4820
!         Server status: UP
!
! --- ISE Device Admin Command Set Model (Tier2_NetOps_CmdSet) ---
!   Rule 1: DENY ALWAYS | cmd="reload"    | args=""        -> Explicit Block
!   Rule 2: DENY ALWAYS | cmd="erase"     | args=".*"      -> Explicit Block
!   Rule 3: DENY        | cmd="aaa"       | args=".*"      -> Block AAA edits
!   Rule 4: PERMIT      | cmd="show"      | args=".*"      -> Full Read Access
!   Rule 5: PERMIT      | cmd="configure" | args="terminal" -> Enter Config
!   Rule 6: PERMIT      | cmd="interface" | args="^(GigabitEthernet|TwentyFiveGigE).*"
!   Unmatched Commands: DENY (Implicit Deny)`
        }
      ],
      expected:
        'Simulated evidence: `show tacacs` confirms `Socket opens: 1 (single-connection active)` with `4,820` read/write cycles over a single persistent `TCP/49` socket (`Server status: UP`), while ISE `Tier2_NetOps_CmdSet` explicitly blocks `reload`/`erase`/`aaa` and permits expanded `configure terminal` + interface-scoped commands.',
      comparisonTable: {
        title: 'TACACS+ RFC 8907 Evaluation Behavior & Method-List Edge Cases',
        headers: ['Scenario / Configuration', 'Switch & ISE Behavior', 'Security / Operational Impact', 'Recommended Standard'],
        rows: [
          ['`aaa authorization config-commands` omitted', 'Only EXEC (`conf t`) checked; sub-commands unchecked', 'Operator allowed `conf t` can run `router` or `no vlan`!', 'ALWAYS enable `aaa authorization config-commands`'],
          ['`single-connection` omitted', 'New TCP 3-way handshake per typed CLI command', 'High socket/CPU churn during Ansible/SSH sessions', 'Enable `single-connection` on IOS-XE + ISE'],
          ['`if-authenticated` in command list', 'Allows commands ONLY if ALL TACACS+ servers timeout', 'Explicit ISE `FAIL` (`Deny`) still blocks command cleanly', 'Include `if-authenticated` on VTY command lists'],
          ['`Permit` regex on raw abbreviation (`conf t`)', 'Switch expands `conf t` -> `configure terminal` first', 'Short regex misses expanded command; fails silently', 'Always write Command Sets using full expanded IOS tokens']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Tier-2 NetOps engineers granted `configure terminal` in ISE Command Sets can also execute `no router bgp 65100` even though `router` is NOT permitted in the Command Set',
          causes: [
            'Catalyst IOS-XE configuration omitted `aaa authorization config-commands`, causing the switch to skip TACACS+ queries once the user entered `(config)#` mode.'
          ],
          resolution: [
            'Add `aaa authorization config-commands` globally and verify in ISE MnT TACACS+ Live Logs that individual `(config)#` sub-commands (`interface`, `vlan`, `router`) trigger `Author` queries.'
          ]
        },
        {
          symptom:
            'Ansible `cisco.ios` playbooks running 50 `show` commands fail mid-run with `Authorization failed` or TCP connection resets on ISE PSN',
          causes: [
            'Legacy `single-connection` mismatch or intermediate stateful firewall idle-timeout dropped a quiet persistent `TCP/49` socket without TCP RST reaching IOS-XE.',
            'Or ISE Command Set lacked an explicit `Permit` for `terminal length 0` sent automatically by Netmiko/Ansible.'
          ],
          resolution: [
            'Check ISE TACACS+ Live Logs for `Command=terminal args=length 0` denials; permit `terminal length 0` in automation Command Sets and confirm firewall TCP idle timeouts exceed SSH session timers.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does omitting `aaa authorization config-commands` render ISE Command Set granular restrictions almost useless on an IOS-XE switch?',
          a: 'Without `aaa authorization config-commands`, IOS-XE only queries TACACS+ for Exec-level commands (like `show` or `configure terminal`). The moment `configure terminal` is permitted, the engineer can execute ANY configuration sub-command (`no interface`, `no router ospf`, `reload` config edits) completely unchecked by ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'If an ISE Command Set explicitly returns `FAIL` (`Deny`) for `reload`, does adding `if-authenticated` on `aaa authorization commands 15` allow the user to run `reload` anyway?',
          a: 'No! In Cisco AAA semantics, `FAIL` is an authoritative rejection from an active TACACS+ server and immediately denies the command. `if-authenticated` (and `local`) ONLY triggers when the TACACS+ server group returns `ERROR` (all servers unreachable/timed out) while the admin already passed initial login.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should TACACS+ Command Sets in ISE always match full expanded IOS keywords (`configure` + `terminal`) instead of CLI shortcuts (`conf t`)?',
          a: 'IOS-XE parses and expands CLI abbreviations locally before constructing the RFC 8907 `Author Request` packet. Even if the engineer types `conf t`, the switch sends `cmd=configure` and `cmd-arg=terminal` to ISE—so regexes written for `conf` fail to match.',
          difficulty: 'Senior'
        },
        {
          q: 'What security limitation exists natively inside the RFC 8907 TACACS+ wire protocol itself, and how do enterprise architects mitigate it?',
          a: 'Per RFC 8907 Sections 4.5 & 10.1, classic TACACS+ leaves its 12-byte header completely cleartext and relies on legacy iterated MD5 XOR obfuscation (explicitly NOT cryptographic encryption, and lacking message integrity or replay protection—and a Management VRF only isolates routing, NOT packet inspection on the wire). Enterprise designs must therefore encapsulate TACACS+ inside IPsec/trusted isolated OOB links or migrate to **`RFC 9887` TACACS+ over TLS 1.3 (`TCP/300`)** once supported across controller/switch software releases.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Per-Command TACACS+ AuthZ & Validate Single-Connection Sockets',
        objectives: [
          'Verify `aaa authorization config-commands` enforces sub-commands in ISE Command Sets.',
          'Verify `single-connection` socket multiplexing and break-glass local fallback.'
        ],
        steps: [
          'Configure `TACACS_GRP` with `single-connection`, `aaa authorization commands 15`, and `aaa authorization config-commands`.',
          'Permit `show`, `configure terminal`, and `terminal length 0` while denying `reload` in ISE; verify `show tacacs` maintains `Socket opens: 1`.',
          'Test blocking `TCP/49` temporarily and verify `CON_AUTH` still admits the emergency `local` account on serial console.'
        ]
      },
      references: [
        {
          label: 'RFC 8907: The Terminal Access Controller Access-Control System Plus (TACACS+) Protocol (Sec 4.5 & 10)',
          url: 'https://www.rfc-editor.org/rfc/rfc8907.html'
        },
        {
          label: 'RFC 9887: TACACS+ over TLS 1.3',
          url: 'https://www.rfc-editor.org/info/rfc9887/'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring TACACS+ (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_tacacs_.html'
        },
        {
          label: 'Cisco Catalyst 9500 Configuring TACACS+ (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sec/b_1715_sec_9500_cg/configuring_tacacs_.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 13. nac-eap-over-lan-8021x-state-machine
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-eap-over-lan-8021x-state-machine',
      title: 'IEEE 802.1X EAPoL State Machine: Controlled/Uncontrolled Ports, Timers & Host-Modes',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Trace the IEEE 802.1X EAPoL (EtherType 0x888E) state machine across Supplicant, Authenticator, and ISE PSN—mastering Controlled vs Uncontrolled virtual ports, IOS-XE dot1x timers, and host-mode isolation.',
      tags: ['802.1X', 'EAPoL', '0x888E', 'RFC 3748', 'Host Mode', 'multi-auth', 'multi-domain', 'IOS-XE 17.15'],
      overview:
        'IEEE 802.1X splits every physical access switchport into an **Uncontrolled Port** (passing only `EAPoL` `0x888E` frames to destination multicast MAC `01:80:C2:00:00:03` prior to authorization) and a **Controlled Port** (blocking or filtering user data/DHCP until `Access-Accept` transitions the session to Authorized). Misunderstanding EAPoL state transitions, `tx-period`/`supp-timeout` timers, or choosing `multi-domain` where a dock/VMware laptop presents multiple DATA MACs causes silent port drops that look like RADIUS failures.',
      keyConcepts: [
        {
          term: 'Three-Party Model & Link-Local `01:80:C2:00:00:03` (`EtherType 0x888E`)',
          detail:
            '`Supplicant` (endpoint NIC/OS) speaks Layer 2 `EAPoL` (`0x888E`) exclusively to the directly connected `Authenticator` (Catalyst switchport). Because `01:80:C2:00:00:03` is a non-forwardable IEEE reserved bridge multicast MAC, switches never flood EAPoL across VLANs—the switch strips EAPoL and re-encapsulates the inner `EAP` payload inside RADIUS `EAP-Message (79)` toward the `Authentication Server` (ISE PSN).'
        },
        {
          term: 'EAPoL Frame Sequence (`Start`, `Req/Identity`, `Resp/Identity`, `Success`/`Failure`, `Logoff`)',
          detail:
            'Link-up fires `session-started`: Authenticator sends `EAP-Request/Identity` (or Supplicant initiates `EAPoL-Start`). Supplicant returns `EAP-Response/Identity` -> switch forwards to ISE -> ISE negotiates EAP method (`TLS`/`TEAP`) via `Access-Challenge` -> `Access-Accept` causes the switch to send `EAP-Success` and open the Controlled Port (or push dACL/VLAN/SGT).'
        },
        {
          term: 'IOS-XE `host-mode` Semantics (`single-host`, `multi-host`, `multi-domain`, `multi-auth`)',
          detail:
            '`single-host`: 1 MAC total. `multi-host`: dangerous legacy mode where 1st MAC authenticates and EVERY subsequent MAC piggybacks free! `multi-domain`: exactly 1 VOICE MAC + 1 DATA MAC (fails if a hub, dock, or local VM bridges a 2nd DATA MAC!). `multi-auth`: 1 VOICE MAC + multiple independently authenticated DATA MACs (preferred standard).'
        },
        {
          term: 'Critical IOS-XE `dot1x` Timers (`tx-period`, `supp-timeout`, `max-reauth-req`, `quiet-period`)',
          detail:
            '`tx-period` (`default 30s`, tuned `5–10s`) governs delay between initial `EAP-Request/Identity` probes; `supp-timeout` (`default 30s`, tuned `10s`) bounds wait for supplicant response to EAP challenges; `max-reauth-req` (`default 2`) counts retries before failing; `quiet-period` (`default 60s`, tuned `5–15s`) pauses re-attempts after auth failure.'
        },
        {
          term: 'Pre-Auth Open vs Low-Impact ACL vs Closed Mode Controlled Port States',
          detail:
            '`authentication open` permits traffic on the Controlled Port before/despite failure (Monitor Mode); `Low-Impact Mode` attaches a permissive pre-auth ACL allowing DHCP/DNS/AD while blocking corporate apps; `Closed Mode` restricts the Uncontrolled Port strictly to EAPoL (plus optional CDP/LLDP) until authorized.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace the exact encapsulation transition at the Catalyst switch: the endpoint sends `Ethernet II + EAPoL (0x888E) + EAP` -> the Catalyst switch terminates L2 EAPoL completely, extracts the `EAP` bytes, wraps them inside `IP + UDP/1812 + RADIUS EAP-Message (Attr 79)`, and forwards them to ISE PSN. On `Access-Accept`, the switch programs hardware UADP/ACL/VLAN/SGT bindings on the Controlled Port and transmits `EAP-Success` down the wire.',
        'Preconditions: Enable `dot1x system-auth-control` globally; configure `spanning-tree portfast` on edge ports so STP forwarding delays (`30s`!) do not swallow initial EAPoL/DHCP frames; verify any intermediate VoIP phone passes EAPoL frames (`01:80:C2:00:00:03`) and enable `authentication host-mode multi-domain` or `multi-auth`.',
        'Platform Limits: Each Catalyst 9300/9200 port enforces hardware session table caps (`e.g., max 8–32 MAB/802.1X sessions per port` under `multi-auth` depending on ASIC platform limits); placing an unmanaged desktop switch running `multi-auth` with `> 10` hosts or rapid MAC flaps triggers MAC-move/violation errors.',
        'Operational Risk Warning: Deploying `authentication host-mode multi-host` in production allows an attacker to plug a cheap 5-port switch behind an authenticated printer or desktop and gain completely unauthenticated network access; conversely, leaving `tx-period 30` and `max-req 2` unchanged makes headless MAB printers wait `60–90 seconds` before failing over if sequential mode is configured instead of concurrent IBNS 2.0.',
        'Deterministic Rollback: If overly aggressive `dot1x timeout supp-timeout 2` or `multi-domain` causes legitimate multi-MAC workstations or slow VoIP phones to drop, raise `supp-timeout` to `10`, switch `host-mode` to `multi-auth`, or temporarily apply `authentication open` (Monitor Mode) on the affected port template while capturing EAPoL debugs.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 802.1X EAPoL Timer Tuning, Multi-Auth & Low-Impact Pre-Auth Template',
          platform: 'Cisco IOS-XE 17.15',
          code: `dot1x system-auth-control
!
ip access-list extended ACL_PREAUTH_LOWIMPACT
 permit udp any eq bootpc any eq bootps
 permit udp any any eq domain
 permit icmp any any echo
 deny ip any any
!
template CORP_EDGE_DOT1X
 switchport mode access
 switchport access vlan 110
 switchport voice vlan 210
 spanning-tree portfast
 access-session host-mode multi-auth
 access-session port-control auto
 access-session closed
 dot1x pae authenticator
 dot1x timeout tx-period 7
 dot1x timeout supp-timeout 10
 dot1x max-req 2
 dot1x max-reauth-req 2
 service-policy type control subscriber PM_CAMPUS_IBNS2
!
interface GigabitEthernet1/0/14
 source template CORP_EDGE_DOT1X
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-ACC-01# show derived-config interface GigabitEthernet1/0/14
! Derived configuration : 268 bytes
! interface GigabitEthernet1/0/14
!  access-session host-mode multi-auth
!  access-session closed
!  dot1x pae authenticator`
        },
        {
          title: '802.1X State Machine & EAPoL Session Diagnostics on IOS-XE',
          platform: 'Cisco IOS-XE 17.15',
          code: `show dot1x interface GigabitEthernet1/0/14 details
show authentication sessions interface GigabitEthernet1/0/14 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-ACC-01# show dot1x interface GigabitEthernet1/0/14 details
! Dot1x Info for GigabitEthernet1/0/14
! -----------------------------------
! PAE                       = AUTHENTICATOR
! QuietPeriod               = 60
! ServerTimeout             = 0
! SuppTimeout               = 10
! ReAuthMax                 = 2
! MaxReq                    = 2
! TxPeriod                  = 7
! Dot1x Authenticator Client List
! -------------------------------
! EAP Controlled Port       = AUTHORIZED
! Supplicant                = 0050.5699.42a1
! Auth SM State             = AUTHENTICATED
! Auth BEND SM State        = IDLE`
        }
      ],
      expected:
        'Simulated evidence: `show dot1x interface GigabitEthernet1/0/14 details` confirms `PAE = AUTHENTICATOR`, `TxPeriod = 7`, `SuppTimeout = 10`, `Auth SM State = AUTHENTICATED`, and `EAP Controlled Port = AUTHORIZED` under `host-mode multi-auth`.',
      comparisonTable: {
        title: 'IEEE 802.1X `host-mode` Behaviors on Catalyst 9000',
        headers: ['Host Mode', 'Voice Domain Cap', 'Data Domain Cap', 'Security & Operational Verdict'],
        rows: [
          ['`single-host`', 'None (shares 1 total)', '1 MAC total', 'Strictest, breaks IP Phone + PC daisy-chain'],
          ['`multi-host`', 'Shared open', '1st MAC auths all', 'Insecure anti-pattern; never deploy on corporate LAN'],
          ['`multi-domain`', '1 Voice MAC', '1 Data MAC', 'Breaks when USB-C dock + laptop MAC or bridged VM share port'],
          ['`multi-auth`', '1 Voice MAC', 'Multiple independently authed MACs', 'Enterprise standard for phone + PC + VM/dock ports']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Workstation plugged behind a desk IP Phone stays stuck in `Auth SM State = CONNECTING` until timing out into MAB',
          causes: [
            'Laptop `Wired AutoConfig (Dot3Svc)` service was disabled, OR the desk IP Phone dropped `01:80:C2:00:00:03` EAPoL frames due to old phone firmware or CDP/LLDP power negotiation failure.',
            'Or `multi-domain` already held a stale MAC from a docked laptop when a second laptop plugged into the phone PC port (`security-violation`).'
          ],
          resolution: [
            'Check `show dot1x interface ... details` and `show access-session` for `SECURITY_VIOLATION` or zero `EAPoL` RX counters.',
            'Switch port to `multi-auth`, confirm phone PC-port EAPoL pass-through, and start `Dot3Svc` on Windows.'
          ]
        },
        {
          symptom:
            'Switchport alternates between `AUTHENTICATED` and `IDLE` every few minutes with `%DOT1X-5-FAIL` in logs',
          causes: [
            'Excessive `supp-timeout` aggressiveness (`<= 2s`) dropped slow TLS 1.3 or smart-card PIN prompts on endpoints.',
            'Or physical Layer 1 flap (`err-disable`/PoE reset/loose RJ45) reset the EAPoL state machine (`link-down`).'
          ],
          resolution: [
            'Inspect interface flap counters (`show interfaces ... counters errors` and `show power inline`), and tune `dot1x timeout supp-timeout 10` + `tx-period 7`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a laptop running a bridged Linux/Windows virtual machine or USB-C dock suddenly lose connectivity on an 802.1X switchport configured with `multi-domain`?',
          a: '`multi-domain` strictly permits ONLY one MAC address in the DATA domain and one MAC in the VOICE domain. When a bridged VM or dock presents a second data-domain MAC address, IOS-XE raises an authentication violation and drops the extra MAC—whereas `multi-auth` authenticates each DATA MAC independently.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens at Layer 2 when a Cisco Catalyst switch receives an `EAPoL` frame addressed to `01:80:C2:00:00:03`, and why does EAPoL never traverse an uplink trunk?',
          a: '`01:80:C2:00:00:03` is an IEEE 802.1D reserved link-local bridge multicast address. The Catalyst switch intercepts the frame directly on the access port’s Uncontrolled Port (`EAPoL` `0x888E`), never floods it across the VLAN or uplink trunks, and encapsulates the inner `EAP` message inside `RADIUS` `Attr 79` toward ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does `spanning-tree portfast` have a direct operational impact on `802.1X` onboarding time on edge switchports?',
          a: 'Without `portfast`, an edge port spends up to `30 seconds` transitioning through STP `Listening` and `Learning` states (`802.1D` fallback) while blocking user/DHCP traffic even after 802.1X authorizes the Controlled Port—causing DHCP timeouts and OS supplicant retries before data passes.',
          difficulty: 'Senior'
        },
        {
          q: 'In `show dot1x interface`, what distinguishes the `Auth SM State` (PAE state machine) from the `Auth BEND SM State` (Backend Authentication state machine)?',
          a: '`Auth SM State` tracks the link-facing EAPoL conversation with the endpoint supplicant (`CONNECTING`, `AUTHENTICATING`, `AUTHENTICATED`, `HELD`), whereas `Auth BEND SM State` tracks the back-end RADIUS exchange with ISE (`REQUEST`, `RESPONSE`, `SUCCESS`, `FAIL`, `IDLE`), allowing engineers to isolate whether a stall sits toward the user NIC or toward ISE.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Trace 802.1X EAPoL State Machine, Timers & Multi-Auth vs Multi-Domain',
        objectives: [
          'Verify `EAPoL` `0x888E` transitions on an IOS-XE access port.',
          'Observe `multi-domain` violation vs `multi-auth` multi-MAC behavior.'
        ],
        steps: [
          'Apply `CORP_EDGE_DOT1X` with `tx-period 7`, `supp-timeout 10`, and `multi-domain` on a test port and verify `show dot1x interface ... details`.',
          'Introduce a second DATA MAC (e.g., bridged VM) on the same port and observe the violation trigger; switch to `multi-auth` and confirm independent authentication.',
          'Capture frames on the port mirror and verify `EAPoL-Start`, `Request/Identity`, `Response/Identity`, and `EAP-Success` sequences.'
        ]
      },
      references: [
        {
          label: 'RFC 3748: Extensible Authentication Protocol (EAP)',
          url: 'https://www.rfc-editor.org/info/rfc3748'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring IEEE 802.1x Port-Based Authentication (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco Catalyst 9500 Configuring IEEE 802.1x Port-Based Authentication (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sec/b_1715_sec_9500_cg/configuring_ieee_802_1x_port_based_authentication.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 14. nac-eap-tls-mutual-auth-tls13
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-eap-tls-mutual-auth-tls13',
      title: 'EAP-TLS (RFC 5216 / RFC 9190) Mutual Authentication & TLS 1.3 Cryptographic Handshake',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master EAP-TLS cryptographic handshakes across TLS 1.2 (RFC 5216) and TLS 1.3 (RFC 9190) in ISE 3.4—covering encrypted client certs, Commitment Messages, MSK/EMSK derivation, Certificate Authentication Profiles (CAP), and Strong Cert Mapping (KB5014754).',
      tags: ['EAP-TLS', 'RFC 5216', 'RFC 9190', 'TLS 1.3', 'ISE 3.4', 'PKI', 'CAP', 'KB5014754'],
      overview:
        'EAP-TLS remains the gold standard for enterprise zero-trust network access because both the client supplicant and ISE PSN prove identity cryptographically using X.509 certificates—eliminating shared passwords, NT hashes, and phishing completely. However, migrating to **EAP-TLS 1.3 (RFC 9190)** in Cisco ISE 3.4 introduces distinct cryptographic behaviors—including encrypted certificate messages, post-handshake **Commitment Messages**, and new TLS 1.3 cipher suites—while Windows Active Directory hardening (`KB5014754` Strong Certificate Mapping) requires embedding user/computer Security Identifiers (`SID` OID `1.3.6.1.4.1.311.25.2`) cleanly inside certificates.',
      keyConcepts: [
        {
          term: 'Mutual X.509 Validation & Key Derivation (`MSK` / `EMSK`)',
          detail:
            'In EAP-TLS, the supplicant validates the ISE PSN `EAP Authentication` certificate (chain to Trusted Root CA, SAN hostname match, EKU `Server Authentication 1.3.6.1.5.5.7.3.1`), while ISE validates the client certificate (chain to Trusted CA, EKU `Client Authentication 1.3.6.1.5.5.7.3.2`, CRL/OCSP status). Both derive identical `Master Session Key (MSK)` / `EMSK` material exported via `MS-MPPE-Send/Recv-Key` for WPA3/MACsec MKA.'
        },
        {
          term: 'TLS 1.2 (RFC 5216) vs TLS 1.3 (RFC 9190) Wire Handshake',
          detail:
            'In TLS 1.2, `Certificate` and `CertificateRequest` traverse in cleartext before `ChangeCipherSpec`, leaking client identity/CNs to passive observers. In **TLS 1.3 (RFC 9190, supported in ISE 3.4)**, everything after `ServerHello` is encrypted with ephemeral ECDHE keys—protecting client identity privacy—and RFC 9190 adds a mandatory `Commitment Message` (empty TLS application record `0x00`) before `EAP-Success` so the supplicant knows the server accepted its client cert.'
        },
        {
          term: 'ISE Certificate Authentication Profile (`CAP`) & Binary Certificate Comparison',
          detail:
            'An ISE `CAP` maps a field (`SAN - User Principal Name`, `SAN - DNS Name`, `Common Name`, or `Identity Match`) to an Identity Store (`AD` / `LDAP`) AND optionally executes **Binary Certificate Comparison** (comparing the presented cert bytes against the `userCertificate` attribute stored in AD—note: fails for cloud/Intune SCEP certs unless published to AD!).'
        },
        {
          term: 'Microsoft `KB5014754` Strong Certificate Mapping (`OID 1.3.6.1.4.1.311.25.2`)',
          detail:
            'Modern Windows Domain Controllers enforce Strong Certificate Mapping (`KB5014754`), rejecting weak Subject/UPN-only mappings unless the X.509 certificate embeds the AD `SID` extension (`1.3.6.1.4.1.311.25.2`). While ISE AD lookup via `CAP` queries AD directly over Kerberos/LDAP, aligning PKI templates with Strong Mapping prevents breaks across AD CS / NPS / Kerberos.'
        },
        {
          term: 'EAP-TLS Session Resumption (`Stateless TLS Tickets` & `Session ID`)',
          detail:
            'Re-authenticating every 60 minutes via full asymmetric ECDHE/RSA handshakes stresses PSN CPUs during roaming or reauth intervals. Enabling **TLS Session Resumption** allows fast symmetric-ticket re-auth (`1–2` RTTs) across PSNs in the same ISE deployment when ticket keys sync.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Contrast why EAP-TLS 1.3 (RFC 9190) requires both updated supplicants (Windows 11 22H2+/macOS/Linux OpenSSL 3) AND ISE 3.4 with `Allow TLS 1.3` enabled under `Allowed Protocols`. Also explain clearly when **Binary Certificate Comparison** inside ISE `CAP` MUST be turned OFF: if Intune/Jamf NDES/SCEP issues machine certificates without writing them back into the on-prem AD `userCertificate` attribute, enabling Binary Comparison breaks 100% of logins!',
        'Preconditions: Ensure ISE PSNs trust the entire issuing Sub-CA + Root CA chain (`Administration > System > Certificates > Trusted Certificates` with `Trust for authentication within ISE`); verify ISE `EAP Authentication` System Cert contains `Server Authentication` EKU, matching SAN DNS, and RSA >= 2048 or ECDSA P-256/384; configure OCSP/CRL fallback policies cleanly.',
        'Platform Limits: TLS 1.3 removes legacy RSA key transport, SHA-1, and 3DES/RC4 ciphers completely—old embedded barcode scanners, printers, or Windows 7/CE terminals fail TLS 1.3 negotiation unless isolated onto a legacy policy set permitting TLS 1.2 (`Allow TLS 1.2` + `Allow TLS 1.3` simultaneously on ISE!). Full asymmetric EAP-TLS handshakes cost significantly more PSN CPU than resumed tickets or MAB.',
        'Operational Risk Warning: Enabling `Allow TLS 1.3` without testing legacy wireless barcode scanners or older supplicants—or enabling `Binary Certificate Comparison` against Intune-issued certs not synced to AD—causes immediate campus-wide `12515` / `12520` EAP-TLS rejection outages.',
        'Deterministic Rollback: Keep `TLS 1.2` enabled alongside `TLS 1.3` inside ISE `Allowed Protocols` (`EAP-TLS` settings) during phased TLS 1.3 enablement; if a specific supplicant population breaks on TLS 1.3 cipher/commitment handling, disable TLS 1.3 on the targeted `Allowed Protocols` service (`no Allow TLS 1.3`) and inspect `ise-psc.log` TLS alert codes.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 EAP-TLS 1.3 Allowed Protocols, CAP & OpenSSL Chain Verification',
          platform: 'Cisco ISE 3.4 + PKI Verification',
          code: `# === Verify ISE PSN EAP Certificate Chain, SAN & EKU via OpenSSL ===
openssl s_client -connect ise-psn1.ise.lab.internal:443 -showcerts -tls1_3 </dev/null
openssl x509 -in client_device.pem -noout -text | grep -E "Subject:|DNS:|Principal|Extended Key Usage|1.3.6.1.4.1.311.25.2"
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- client_device.pem (Decoded X.509 Attributes) ---
!   Subject: CN = lt-0482.corp.example
!   X509v3 Subject Alternative Name:
!     DNS: lt-0482.corp.example
!     othername: NT Principal Name: host/lt-0482.corp.example@corp.example
!   X509v3 Extended Key Usage:
!     TLS Web Client Authentication (1.3.6.1.5.5.7.3.2)
!   1.3.6.1.4.1.311.25.2 (MS AD Strong SID Mapping): S-1-5-21-...-4821`
        },
        {
          title: 'Simulated ISE 3.4 EAP-TLS Live Log & TLS 1.3 Commitment Handshake Trace',
          platform: 'Cisco ISE 3.4 + RFC 9190 EAP-TLS 1.3 Model',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- ISE Allowed Protocols: CORP_DOT1X_PROTOCOLS ---
!   [x] Allow EAP-TLS
!       [x] Allow TLS 1.2   [x] Allow TLS 1.3 (RFC 9190)
!       [x] Stateless Session Resume (Ticket Lifetime: 14400 sec)
!   Certificate Authentication Profile (CAP_CORP_AD):
!       Identity Store: AD_CORP_EXAMPLE
!       Use Identity From: Subject Alternative Name (SAN) -> DNS / UPN
!       Binary Certificate Comparison: DISABLED (Intune SCEP + AD CS Mixed)
!
! --- ISE Live Log Detailed Step Trace (EAP-TLS 1.3) ---
! 11001 Received RADIUS Access-Request (EAP-Response/Identity)
! 12500 Extracted EAP-TLS ClientHello (TLS 1.3) -> Sending ServerHello + Encrypted Cert
! 12508 Validating Client Certificate Chain against CA_CORP_SUB1 -> OCSP: GOOD
! 12512 Sent TLS 1.3 Commitment Message (RFC 9190) -> Received EAP-Response Ack
! 22037 Authentication Passed (CAP_CORP_AD -> AD Machine Group: Corp_Laptops)
! 11002 Returned Access-Accept + MS-MPPE Keys + SGT=10`
        }
      ],
      expected:
        'Simulated evidence: `openssl x509` confirms client EKU `1.3.6.1.5.5.7.3.2`, matching `SAN DNS/UPN`, and Microsoft SID OID `1.3.6.1.4.1.311.25.2`, while the ISE Live Log trace validates TLS 1.3 encrypted certificate exchange, RFC 9190 `Commitment Message`, OCSP `GOOD`, and `Access-Accept` with `MS-MPPE` keys.',
      comparisonTable: {
        title: 'EAP-TLS 1.2 (RFC 5216) vs EAP-TLS 1.3 (RFC 9190) in Cisco ISE 3.4',
        headers: ['Handshake Aspect', 'EAP-TLS 1.2 (RFC 5216)', 'EAP-TLS 1.3 (RFC 9190 / ISE 3.4)'],
        rows: [
          ['Client Certificate Privacy', 'Sent in cleartext in TLS handshake', 'Encrypted after `ServerHello` (identity hidden on wire)'],
          ['Key Exchange & Ciphers', 'RSA or ECDHE (supports legacy ciphers)', 'Mandatory Ephemeral ECDHE (PFS) + AEAD (`AES-GCM`/`ChaCha20`)'],
          ['Round Trips & Resumption', '2-RTT full handshake; Session ID/Ticket', '1-RTT handshake + Stateless Session Resumption + `Commitment Msg`'],
          ['AD/Intune CAP Compatibility', 'Identical CAP SAN/CN + OCSP/CRL checks', 'Identical CAP checks; requires TLS 1.3-capable supplicant']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Intune-enrolled Windows laptops fail EAP-TLS in ISE Live Logs with `12520 Certificate validation failed: Binary comparison mismatch`',
          causes: [
            'ISE `Certificate Authentication Profile` had `Binary Certificate Comparison` checked, expecting the cert blob to exist inside on-prem AD `userCertificate`—yet Intune SCEP issues certs without writing them back to AD.'
          ],
          resolution: [
            'Uncheck `Binary Certificate Comparison` inside `CAP_CORP_AD` when using MDM/Intune SCEP certs (or deploy AD CS Intune Certificate Connector / SAN-based AD lookup + OCSP).'
          ]
        },
        {
          symptom:
            'EAP-TLS fails immediately after `ServerHello` with `12505 Client sent TLS alert: Unknown CA` or `Bad Certificate`',
          causes: [
            'Endpoint did not trust the ISE PSN `EAP Authentication` Issuing Sub-CA or Root CA inside its Trusted Root Store.',
            'Or the endpoint MDM profile checked `Server Name` against `ise.corp.example` while the PSN certificate SAN listed only `ise-psn1.ise.lab.internal`.'
          ],
          resolution: [
            'Verify via `openssl` that ISE PSN sends the full intermediate CA chain and its SAN lists every FQDN pinned in MDM supplicant profiles, and ensure Root/Sub-CA certs are pushed via GPO/Intune/Jamf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does EAP-TLS 1.3 (RFC 9190) improve endpoint privacy on open Wi-Fi and wired networks compared to EAP-TLS 1.2 (RFC 5216)?',
          a: 'In TLS 1.2, the server and client `Certificate` messages (containing hostnames, usernames, and serial numbers) cross the wire unencrypted before encryption activates. In TLS 1.3 (RFC 9190), ephemeral ECDHE encryption begins immediately after `ServerHello`, encrypting both server and client certificates so passive attackers cannot harvest device hostnames or user UPNs.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the purpose of the RFC 9190 `Commitment Message` at the end of an EAP-TLS 1.3 handshake?',
          a: 'In TLS 1.3, the client sends its encrypted `Certificate` + `Finished` and cannot tell from TLS alone whether the server accepted its certificate before receiving unprotected `EAP-Success` (which could be spoofed by a rogue AP/switch). RFC 9190 mandates a server-encrypted empty application-data `Commitment Message` inside the TLS 1.3 channel confirming mutual authentication succeeded before emitting `EAP-Success`.',
          difficulty: 'Principal'
        },
        {
          q: 'When deploying Microsoft Intune SCEP device certificates for 802.1X EAP-TLS, why must you verify `Binary Certificate Comparison` settings inside ISE `CAP`?',
          a: 'Binary Certificate Comparison forces ISE to query the Active Directory `userCertificate` attribute and match it byte-for-byte against the presented cert. Intune SCEP issues certificates straight to endpoints without storing them in AD, so enabling Binary Comparison rejects valid Intune-enrolled laptops.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is `EAP-TLS Session Resumption` critical on large campus and Wi-Fi deployments?',
          a: 'Every full EAP-TLS handshake executes expensive asymmetric ECDHE/RSA signature operations across multiple EAP round trips. Session Resumption caches a symmetric session ticket across ISE PSNs so hourly re-authentications and fast Wi-Fi roams complete in 1–2 round trips with a fraction of the PSN CPU load.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate EAP-TLS 1.3 Mutual Cert Handshake & CAP Mapping in ISE 3.4',
        objectives: [
          'Verify X.509 EKUs, SANs, and CA trust chains on both endpoint and ISE PSN.',
          'Compare TLS 1.2 vs TLS 1.3 (RFC 9190) packet capture visibility in ISE Live Logs.'
        ],
        steps: [
          'Inspect client and PSN certificates using `openssl x509 -text` to confirm `Client Auth` / `Server Auth` EKUs and matching SAN FQDNs.',
          'Enable `Allow EAP-TLS` with `TLS 1.3` and `Session Resumption` in ISE `Allowed Protocols` and bind a `CAP` mapped to `SAN`.',
          'Authenticate a Windows 11/Linux client and confirm ISE Live Logs record `EAP-TLS`, `TLSv1.3`, and derived `MS-MPPE` keys.'
        ]
      },
      references: [
        {
          label: 'RFC 5216: The EAP-TLS Authentication Protocol',
          url: 'https://www.rfc-editor.org/info/rfc5216'
        },
        {
          label: 'RFC 9190: EAP-TLS 1.3: Using the Extensible Authentication Protocol with TLS 1.3',
          url: 'https://www.rfc-editor.org/info/rfc9190'
        },
        {
          label: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3',
          url: 'https://www.rfc-editor.org/info/rfc8446/'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 15. nac-teap-eap-chaining-migration
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-teap-eap-chaining-migration',
      title: 'TEAP (RFC 9930 / RFC 7170) & EAP Chaining: Crypto-Binding TLVs, PAC Removal & PEAP Migration',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect TEAP (RFC 9930, obsoleting historical RFC 7170) with Machine + User EAP Chaining in Cisco ISE 3.4—covering Phase 1/2 tunnels, Intermediate-Result & Crypto-Binding TLVs, RFC 7170 -> RFC 9930 changes, Credential Guard SSO impacts, and vendor release caveats.',
      tags: ['TEAP', 'RFC 9930', 'RFC 7170', 'RFC 9427', 'EAP Chaining', 'Crypto-Binding TLV', 'ISE 3.4', 'Credential Guard', 'PEAP Migration'],
      overview:
        'Classic single-pass `802.1X` authenticates *either* the computer at boot *or* the signed-in user—creating a dangerous blind spot where an employee logs into a personal unmanaged laptop with domain credentials, OR an attacker boots a stolen corporate laptop without valid user posture. **TEAP (Tunnel Extensible Authentication Protocol)** solves this inside one outer TLS tunnel by sequentially executing **Inner Method 1 (Machine)** and **Inner Method 2 (User)** (`EAP Chaining`) sealed via cryptographic `Crypto-Binding TLV`. Originally specified in **RFC 7170** (2014), TEAP was formally replaced in February 2026 by **RFC 9930** (which **obsoletes RFC 7170** and **updates RFC 9427**)—though deployed Cisco ISE 3.4 and Windows 11 builds currently implement the `RFC 7170` + `RFC 9427` TLS 1.3 behavior until vendor updates adopt `RFC 9930` clarifications.',
      keyConcepts: [
        {
          term: 'Phase 1 Outer TLS Tunnel & Phase 2 Sequential TLVs',
          detail:
            'TEAP Phase 1 establishes an encrypted TLS 1.2/1.3 tunnel (server X.509 cert authentication—eliminating EAP-FAST anonymous Diffie-Hellman risks!). Inside Phase 2, TEAP executes multiple sequential inner EAP conversations (`EAP-Payload TLV`) for Machine and User separated by `Intermediate-Result TLV` and finalized by `Result TLV`.'
        },
        {
          term: '`RFC 9930` (Feb 2026) vs Historical `RFC 7170` & Vendor Support Caveat',
          detail:
            '**RFC 9930** obsoletes RFC 7170 and updates RFC 9427: (1) resolves `IMSK`/`S-IMCK`/`Crypto-Binding` compound-key ambiguities from Sec 5 & 6.2.5 and updates Appendix C diagrams, (2) aligns inner `EAP-MSCHAPv2` derivation with EAP-FAST, (3) **removes all PAC provisioning** (never implemented), (4) strengthens inner/outer identity privacy guidance, and (5) deprecates TLS 1.0/1.1 (`RFC 8996`). Do NOT assume every deployed Cisco ISE or Windows build automatically applies RFC 9930 updates—verify vendor release notes.'
        },
        {
          term: '`Crypto-Binding TLV` (Defeating Tunnel-Splicing / MITM Attacks)',
          detail:
            'Prevents an attacker from tricking a legitimate endpoint into completing an inner EAP exchange inside an attacker-controlled outer tunnel (`Asokan` tunnel-splicing attack). Both ISE and the supplicant compute a `Compound MAC` combining outer TLS key material with each inner EAP `MSK`/`EMSK` inside `Crypto-Binding TLV`—mismatch aborts immediately.'
        },
        {
          term: 'EAP Chaining Outcomes in ISE 3.4 Authorization Policies',
          detail:
            'ISE exposes granular `Session:EapChainingResult` conditions: `User and Machine both succeeded` (full corporate VLAN + SGT), `Machine succeeded and User failed` (pre-login / restricted AD GPO/SCCM access), `User succeeded and Machine failed` (unmanaged personal device -> quarantine/BYOD SGT), and `Both failed`.'
        },
        {
          term: 'Windows 11 Native TEAP Supplicant & Credential Guard SSO Nuance',
          detail:
            'Windows 10 (2004+) and Windows 11 include a native Microsoft TEAP supplicant supporting `EAP-TLS` + `EAP-TLS` or `EAP-MSCHAPv2` chaining. Crucially, **Windows Credential Guard blocks cached/SSO NTLMv1 and MSCHAPv2 credentials** (forcing interactive prompts or failing unattended SSO/machine profiles)—making **TEAP + dual Machine/User `EAP-TLS` certs** mandatory in enterprise fleets.'
        },
        {
          term: 'Zero-Disruption Migration Strategy (`PEAP/EAP-FAST -> TEAP`)',
          detail:
            'Never cut over an entire campus GPO/Intune profile in one night: first enable `Allow TEAP` alongside `PEAP`/`EAP-TLS` in ISE `Allowed Protocols`, deploy machine + user certificates via AD CS/Intune, pilot TEAP chaining on IT/Canary OUs with `Both Succeeded` vs `Machine Only` policy rules, and only then retire `PEAP-MSCHAPv2`.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Explain both the protocol evolution (`RFC 7170` historical baseline -> `RFC 9930` Feb 2026 standard updating `RFC 9427`) AND why TEAP is NOT "PEAP with a new name": (1) TEAP standardizes **Compound Authentication (`EAP Chaining`)** so ISE evaluates Machine + User identity in one authorization decision, (2) TEAP mandates `Crypto-Binding TLVs` (`IMSK`/`S-IMCK` derivations clarified in `RFC 9930` to eliminate legacy interop bugs), and (3) TEAP paired with dual `EAP-TLS` inner certs eliminates Windows Credential Guard SSO/saved-hash failures without weakening `LsaCfgFlags`. Always note vendor release lag: ISE 3.4 and Windows 11 shipped under `RFC 7170` + `RFC 9427` before `RFC 9930`.',
        'Preconditions: Deploy **both** Machine certificates (`host/fqdn`) and User certificates (`UPN`) to corporate endpoints via AD CS auto-enrollment or Intune SCEP/PKCS; verify Windows 11 builds (`22H2+`) and patch Cisco ISE (`3.2+` / `3.4` recommended for TEAP TLS 1.3 per RFC 9427 and Windows native TEAP interoperability fixes); configure ISE `Allowed Protocols` with `Allow TEAP` + `Allow EAP-TLS` inner method (never disable Credential Guard as a workaround).',
        'Platform Limits: Older macOS/iOS native supplicants historically lacked Machine+User EAP Chaining parity compared to Windows 11 / Cisco Secure Client NAM (forcing macOS fleets to use `EAP-TLS` device certs or NAM); executing two sequential inner `EAP-TLS` exchanges inside one outer TLS tunnel increases certificate payload size—making `Framed-MTU` tuning (`1300B`) essential! Also check per-vendor release notes before relying on `RFC 9930` inner MSCHAPv2 or removed-PAC edge behavior.',
        'Operational Risk Warning: Configuring TEAP inner `EAP-MSCHAPv2` under Windows Credential Guard (which blocks cached/SSO MSCHAPv2 hashes and interrupts automated SSO logins)—or forgetting an authorization rule for `Machine succeeded and User failed` during pre-Windows-logon GPO boot—blocks domain login scripts, SCCM patching, and user sign-in on newly rebooted laptops!',
        'Deterministic Rollback: Keep `PEAP` / `EAP-TLS` enabled inside ISE `Allowed Protocols` and preserve existing `Non-TEAP` Authorization rules underneath TEAP rules during rollout; if a Windows update or driver bug breaks TEAP on a pilot OU, revert the GPO/Intune `802.1X` XML profile back to `EAP-TLS` (machine-only) while troubleshooting `ise-psc.log` TEAP TLV dumps.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 TEAP Allowed Protocols & EAP Chaining Policy Set Model',
          platform: 'Cisco ISE 3.4 Policy Architecture',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- 1. ISE Allowed Protocols: CORP_TEAP_PROTOCOLS ---
!   [x] Allow TEAP (ISE 3.4 RFC 7170 + RFC 9427 TLS 1.3; RFC 9930 target standard)
!       Outer TLS: Allow TLS 1.2 + TLS 1.3 (TLS 1.0/1.1 deprecated per RFC 8996)
!       Inner Methods: [x] Allow EAP-TLS (Machine + User)
!                      [ ] EAP-MSCHAPv2 (Disabled - Credential Guard SSO conflict)
!       [x] Require Cryptobinding
!       [x] Basic Password Auth / Anonymous PAC Provisioning: Disabled
!
! --- 2. ISE Authorization Policy Evaluation (Top-Down) ---
!   Rule 1: TEAP_Corp_Machine_AND_User
!     IF NetworkAccess:EapChainingResult == "User and Machine both succeeded"
!        AND AD:ExternalGroups == "Corp_Users"
!     THEN PermitAccess -> VLAN 110 + SGT 10 (Corp_Full_Access) + dACL_CORP_FULL
!
!   Rule 2: TEAP_PreLogon_Machine_Only
!     IF NetworkAccess:EapChainingResult == "Machine succeeded and User failed"
!     THEN PermitAccess -> VLAN 110 + SGT 15 (PreLogon_AD_Only) + dACL_AD_GPO_ONLY
!
!   Rule 3: TEAP_BYOD_User_Unmanaged_Device
!     IF NetworkAccess:EapChainingResult == "User succeeded and Machine failed"
!     THEN PermitAccess -> VLAN 140 + SGT 40 (Quarantine_BYOD)`
        },
        {
          title: 'Simulated TEAP Chaining Live Log Trace & Windows Native Profile Verification',
          platform: 'Cisco ISE 3.4 + Windows 11 Native Supplicant',
          code: `# === Verify Windows 11 Wired 802.1X Profile & Credential Guard State ===
netsh lan show profiles
# Look for: Authentication Mode = User or Computer, EAP Type = TEAP (Method 55; RFC 9930 / hist. RFC 7170)
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- ISE Live Log: TEAP EAP-Chaining Sequence (Session 0A0A320A00001812) ---
! 12800 Initiating TEAP Phase 1 Outer TLS Tunnel (TLSv1.3) -> Established
! 12810 Phase 2 Inner Method 1: EAP-TLS (host/LT-0482.corp.example) -> SUCCESS
! 12812 Sent Intermediate-Result TLV (SUCCESS) + Crypto-Binding TLV (Verified)
! 12820 Phase 2 Inner Method 2: EAP-TLS (alice.kowalski@corp.example) -> SUCCESS
! 12822 Sent Result TLV (SUCCESS) + Crypto-Binding TLV (Compound MAC Verified)
! 15036 Authorization Policy Matched: TEAP_Corp_Machine_AND_User -> SGT=10`
        }
      ],
      expected:
        'Simulated evidence: ISE Live Log completes TEAP Phase 1 outer TLS 1.3 tunnel, sequentially validates Inner Method 1 (`host/LT-0482.corp.example`) and Inner Method 2 (`alice.kowalski@corp.example`), verifies `Crypto-Binding TLV` Compound MACs, and matches `TEAP_Corp_Machine_AND_User` (`SGT=10`).',
      comparisonTable: {
        title: 'TEAP Standard Evolution (`RFC 7170` vs `RFC 9930` [Feb 2026]) & Protocol Comparison',
        headers: ['Specification / Feature', 'RFC 7170 (Historical 2014)', 'RFC 9930 (Current Feb 2026, Updates RFC 9427)', 'ISE 3.4 / Windows 11 Operational Reality'],
        rows: [
          ['Status & TLS Versions', 'Initial TEAPv1; allowed TLS 1.2 (later TLS 1.3 via RFC 9427)', 'Obsoletes RFC 7170; deprecates TLS 1.0/1.1 (`RFC 8996`); integrates TLS 1.3 (`RFC 9427`)', 'ISE 3.4 supports TLS 1.2/1.3 per RFC 9427; Windows/vendor `RFC 9930` uptake varies by patch level'],
          ['`IMSK`/`S-IMCK` & Crypto-Binding', 'Section 5 / 6.2.5 ambiguities caused real-world vendor mismatches', 'Clarifies `IMSK`/`S-IMCK`/`Compound MAC` math & updates Appendix C flows', 'Always test target ISE + Windows/NAM build pair before mass rollout'],
          ['Inner `EAP-MSCHAPv2` & CredGuard', 'Key derivation mismatched EAP-FAST in edge implementations', 'Aligns inner MSCHAPv2 derivation with EAP-FAST; Credential Guard still blocks SSO hashes', 'Use inner `EAP-TLS` (Machine + User); Credential Guard blocks cached SSO MSCHAPv2'],
          ['PAC Provisioning & Privacy', 'Defined PAC TLVs & EAP-FAST-style provisioning', '**Removes all PAC mechanisms** (never implemented) & adds identity privacy guidance', 'Enterprise ISE 3.4 deployments use X.509 certs (`EAP-TLS` inner), zero PACs']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Windows 11 laptops authenticate cleanly at login screen (`Machine Only`) yet fail unattended SSO or prompt unexpectedly (`User failed`) right after user sign-in',
          causes: [
            'Windows Credential Guard blocked cached/SSO NTLMv1 or `EAP-MSCHAPv2` credentials inside the TEAP profile instead of using inner `EAP-TLS` User Certificates.',
            'Or user certificate had missing `UPN` in `SAN` or lacked auto-enrollment before first cached domain logon.'
          ],
          resolution: [
            'Switch TEAP Inner Method 2 from `EAP-MSCHAPv2` to `EAP-TLS` (User Certificate) in Windows XML/Intune profile (never disable Credential Guard), verify user cert `SAN UPN` matches AD `userPrincipalName`, and ensure `Rule 2 (PreLogon)` allows AD DC reachability.'
          ]
        },
        {
          symptom:
            'TEAP fails midway through Phase 2 with ISE error `12834 Crypto-Binding TLV mismatch` or `TEAP tunnel negotiation failed`',
          causes: [
            'Mismatched supplicant vs ISE `IMSK`/`S-IMCK` Compound MAC derivation (`RFC 7170` Sec 5/6.2.5 interop ambiguity addressed by `RFC 9930`).',
            'Or an outer TLS proxy/inspection device or MTU fragment drop corrupted Phase 2 TLV packets.'
          ],
          resolution: [
            'Confirm patched OS + ISE software release pair (`Windows 11 22H2+` / Cisco Secure Client NAM + patched ISE 3.4), verify `Framed-MTU` (`<= 1300B`) if traversing WAN/IPsec, and inspect `prrt-JNI.log` for exact TLV failure step.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does TEAP `Crypto-Binding TLV` mathematically stop an Asokan MITM tunnel-splicing attack?',
          a: 'Even if an attacker relays an endpoint’s inner EAP-TLS exchange through a rogue outer tunnel, the attacker does not hold BOTH the legitimate outer TLS Master Secret and the inner EAP `MSK`/`EMSK`. `Crypto-Binding TLV` computes a Compound MAC derived from both outer and inner secrets (whose `IMSK`/`S-IMCK` derivation was clarified in RFC 9930)—so any spliced tunnel fails verification and aborts immediately.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must enterprises deploying Windows 11 with Credential Guard configure TEAP with inner `EAP-TLS` rather than inner `EAP-MSCHAPv2`?',
          a: 'Windows Credential Guard isolates NTLM/NT password secrets inside VBS virtualization-based security and blocks sending cached/SSO NTLMv1 and MSCHAPv2 credentials—breaking seamless SSO/machine logins or forcing repeated manual credential prompts, while disabling Credential Guard is unsafe. Using `EAP-TLS` certificates for BOTH Machine and User inner methods inside TEAP eliminates MSCHAPv2 SSO failures while preserving full compound identity.',
          difficulty: 'Senior'
        },
        {
          q: 'What changed between historical RFC 7170 (2014) and RFC 9930 (February 2026) for TEAP, and why does release validation still matter?',
          a: 'RFC 9930 obsoletes RFC 7170 and updates RFC 9427 by clarifying `IMSK`/`S-IMCK`/`Crypto-Binding` derivations that previously caused multi-vendor interoperability bugs, aligning inner `EAP-MSCHAPv2` derivation with EAP-FAST, removing all unused PAC provisioning, updating Appendix C call flows, and deprecating TLS 1.0/1.1 (`RFC 8996`). However, existing ISE 3.4 and Windows 11 builds were shipped around RFC 7170 + RFC 9427, so engineers must verify exact vendor patch/release support rather than assuming instant RFC 9930 behavior.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens to a freshly booted corporate laptop at the Windows Ctrl+Alt+Del logon screen if an engineer forgets to write an ISE Authorization Policy rule for `Machine succeeded and User failed`?',
          a: 'Before a user signs in, TEAP only passes Machine authentication (`Machine succeeded and User failed`). Without a dedicated pre-logon rule granting minimal AD/DNS/Kerberos/GPO reachability (`VLAN/dACL`), the port drops to default Deny—blocking AD sign-in and locking the laptop user out completely.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an enterprise migrating from `EAP-FAST` to `TEAP` disable `Anonymous Diffie-Hellman` PAC provisioning?',
          a: 'Legacy `EAP-FAST Phase 0` auto-provisioned PACs using unauthenticated anonymous Diffie-Hellman (`ADH`), allowing an active MITM attacker to impersonate ISE and capture credentials. TEAP validates the ISE PSN using full X.509 server certificates in Phase 1 before any inner credentials flow—and RFC 9930 formally removes all legacy PAC mechanisms.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Deploy TEAP (RFC 9930 / RFC 7170) Machine+User EAP Chaining & Pre-Logon Policy',
        objectives: [
          'Configure TEAP with inner `EAP-TLS` (Machine + User) in ISE 3.4 and document RFC 7170 -> RFC 9930 differences.',
          'Validate pre-logon `Machine Only` vs post-logon `Both Succeeded` CoA transitions.'
        ],
        steps: [
          'Enable `Allow TEAP` with `EAP-TLS` inner method and `Require Cryptobinding` in ISE `Allowed Protocols` (disabling inner `MSCHAPv2` and PAC provisioning).',
          'Create Authorization Rules matching `EapChainingResult = Machine succeeded and User failed` (AD/DNS dACL) above `User and Machine both succeeded` (Full SGT 10).',
          'Boot a Windows 11 test VM, observe `Machine Only` authorization at the login screen, sign in with a domain user carrying a UPN cert, and confirm ISE elevates to `Full SGT 10`.'
        ]
      },
      references: [
        {
          label: 'RFC 9930: Tunnel Extensible Authentication Protocol (TEAP) (Obsoletes RFC 7170, Feb 2026)',
          url: 'https://www.rfc-editor.org/rfc/rfc9930.html'
        },
        {
          label: 'RFC 9427: TLS-Based Extensible Authentication Protocol (EAP) Types for Use with TLS 1.3',
          url: 'https://www.rfc-editor.org/info/rfc9427/'
        },
        {
          label: 'RFC 7170 (Historical): Tunnel Extensible Authentication Protocol (TEAP) Version 1',
          url: 'https://www.rfc-editor.org/info/rfc7170'
        },
        {
          label: 'Microsoft Docs: Windows Defender Credential Guard Considerations and Known Issues',
          url: 'https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/considerations-known-issues'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 16. nac-eap-fast-peap-tls-legacy-iot
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-eap-fast-peap-tls-legacy-iot',
      title: 'Legacy EAP Containment & Headless IoT: PEAP-MSCHAPv2, EAP-FAST, EAP-MD5 & Hardened MAB',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Audit and safely retire vulnerable legacy EAP methods (EAP-MD5, PEAP-MSCHAPv2, EAP-FAST) while engineering defense-in-depth containment for headless IoT/OT devices requiring MAB.',
      tags: ['PEAP-MSCHAPv2', 'EAP-FAST', 'EAP-MD5', 'EAP-GTC', 'MAB Hardening', 'Legacy IoT', 'Zero Trust'],
      overview:
        'Greenfield Zero Trust designs assume every device speaks `EAP-TLS` or `TEAP`, yet brownfield enterprises routinely inherit `PEAPv0/EAP-MSCHAPv2`, `EAP-FAST`, legacy `EAP-MD5` switches/IP phones, and thousands of headless printers, badge readers, HVAC controllers, and medical pumps lacking any 802.1X supplicant. Principal engineers must understand the exact cryptographic flaws forcing retirement of legacy EAP methods while building compensating `MAB + Profiling + IP/MAC/Switchport Containment` boundaries that stop MAC spoofing.',
      keyConcepts: [
        {
          term: '`EAP-MD5` — Zero Encryption, Offline Dictionary Crack & No MSK Keys',
          detail:
            'Legacy challenge-response (`RFC 3748`) using MD5 over cleartext challenges with NO outer TLS tunnel. Trivially vulnerable to offline dictionary/brute-force attacks and incapable of deriving wireless `PMK`/`MSK` or MACsec `CAK` keys (completely forbidden on Wi-Fi!). Disable globally in production ISE `Allowed Protocols`.'
        },
        {
          term: '`PEAPv0 / EAP-MSCHAPv2` & Evil-Twin Relay / Credential Guard Failures',
          detail:
            'Wraps inner `MSCHAPv2` inside TLS, yet MSCHAPv2 relies on single-DES / unsalted MD4 NT hashes—meaning if an endpoint skips validating the RADIUS server cert (`Do not verify server identity`), an attacker rogue AP/switch captures MSCHAPv2 challenge-responses and cracks the AD password offline (`hashcat`). Cached SSO/machine NTLM exchanges are also blocked by Windows Credential Guard.'
        },
        {
          term: '`PEAP-GTC` (Generic Token Card) & `EAP-FAST` (RFC 4851)',
          detail:
            '`PEAP-GTC` replaces MSCHAPv2 with cleartext/OTP token challenges inside TLS (used for legacy RSA SecurID / LDAP password logins where NT hashes are unavailable). `EAP-FAST` used `PAC` files for speed, yet its Phase 0 anonymous Diffie-Hellman provisioning lacks server identity authentication and is superseded by `TEAP`.'
        },
        {
          term: 'Why Headless IoT/OT Devices Fall Back to `MAB` (MAC Auth Bypass)',
          detail:
            'When an endpoint fails to respond to `EAP-Request/Identity`, the Catalyst switch extracts its source MAC address and sends a RADIUS `Access-Request` (`User-Name` & `User-Password` = MAC address, `Service-Type = Call-Check`). Note: MAB proves **ONLY MAC visibility**, never cryptographic device identity!'
        },
        {
          term: 'Compensating Controls for Hardened MAB (`Profiling + dACL + Sticky Port`)',
          detail:
            'Never grant `MAB` access to general corporate subnets! Isolate MAB IoT into dedicated VLANs/SGTs (`IoT_Cameras`, `Printers`), constrain traffic via strict port/destination `dACL`s (only NVR/Print Server IPs), bind `Profiling` (`OUI` + `DHCP` + `CDP`/`LLDP`), and pair with `switchport port-security` (`DAI` + `IPSG`) or `IBNS 2.0` `link-down` session clear.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Contrast cryptographic authenticity (`EAP-TLS` / `TEAP`) against transport-only wrappers (`PEAP-MSCHAPv2` / `PEAP-GTC`) and non-cryptographic `MAB`. Interviewers test whether you know how `PEAP-MSCHAPv2` fails when clients omit server cert validation (Evil-Twin MSCHAPv2 capture), why `EAP-MD5` cannot run on Wi-Fi (no `MSK` generation), and why `MAB` ALWAYS requires multi-factor behavioral + L2/L3 containment.',
        'Preconditions: Audit MnT `Authentication Summary` by `EAP Protocol` (`PEAP`, `EAP-FAST`, `EAP-MD5`, `MAB`) to inventory every legacy client BEFORE turning off weak protocols in `Allowed Protocols`; deploy dedicated isolated `Allowed Protocols` sets per Policy Set (`Legacy_MAB_Only` vs `Corp_Dot1X_Strict`) rather than allowing `EAP-MD5` in corporate Policy Sets.',
        'Platform Limits: Standard Catalyst `MAB` re-evaluates only on port link-flap, reauth timer, or ISE CoA; if an attacker inserts a rogue hub inline without dropping port link or clones a printer MAC on a different closet port, pure static MAB passes until `Profiler` detects conflicting OS/DHCP/HTTP fingerprints or `Port-Security` / `DAI` triggers.',
        'Operational Risk Warning: Disabling `PEAP-MSCHAPv2` or `EAP-MD5` globally across `Default Network Access` overnight without migrating legacy Zebra printers, older barcode scanners, or VOIP switches breaks warehouse/clinic operations instantly—always isolate legacy exceptions into a tight Policy Set scoped by `Network Device Group` or `SSID` with an explicit deprecation deadline.',
        'Deterministic Rollback: Keep legacy `Allowed Protocols` objects (`LEGACY_IOT_TRANSITION`) defined in ISE (disabled or scoped to a narrow quarantine/exception Policy Set); if disabling `PEAP` breaks a critical uninventoried legacy device class, temporarily attach only that `Identity Group` or `Location` back to the scoped transition Policy Set while scheduling hardware/cert remediation.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Hardened MAB + Port-Security + DAI Containment for Headless IoT',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Restrictive dACL Pushed by ISE for IP Cameras (MAB Only) ===
! (Configured in ISE Policy > Policy Elements > Results > Authorization > dACLs)
! permit udp any eq bootpc any eq bootps
! permit udp any host 10.200.10.10 eq domain
! permit tcp any host 10.200.80.20 eq 554   ! RTSP to NVR Server ONLY
! permit tcp any host 10.200.80.20 eq 443
! deny   ip  any any log
!
! === Switchport L2 Anti-Spoofing Guardrails Alongside IBNS 2.0 MAB ===
interface GigabitEthernet1/0/22
 description IOT-CAMERA-HALL-NORTH
 switchport access vlan 320
 switchport mode access
 ip dhcp snooping limit rate 15
 ip verify source
 switchport port-security
 switchport port-security maximum 1
 switchport port-security violation restrict
 service-policy type control subscriber PM_IOT_MAB_ONLY
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-ACC-02# show port-security interface GigabitEthernet1/0/22
! Port Security              : Enabled
! Port Status                : Secure-up
! Violation Mode             : Restrict
! Maximum MAC Addresses      : 1`
        },
        {
          title: 'ISE 3.4 Protocol Audit & Scoped Legacy Transition Policy Set Model',
          platform: 'Cisco ISE 3.4 Policy Model',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- ISE Allowed Protocols: CORP_STRICT_PROTOCOLS ---
!   [x] Allow EAP-TLS   [x] Allow TEAP   [ ] Allow PEAP (Disabled)
!   [ ] Allow EAP-FAST (Disabled)        [ ] Allow EAP-MD5 (Disabled)
!   [ ] Process Host Lookup (MAB off on strict Corp-Dot1X-Only Policy Set)
!
! --- ISE Policy Set 2: IOT_HEADLESS_MAB (Scoped to IoT Ports / Profiler) ---
!   Allowed Protocols: MAB_ONLY
!   AuthZ Rule 1: IF EndpointIdentityGroup == "Axis-Cameras"
!                    AND Profiler:LogicalProfile == "Video-Surveillance"
!                    AND Radius:NAS-Port-Type == "Ethernet"
!                 THEN VLAN 320 + SGT 30 + dACL_CAMERA_NVR_ONLY
!   AuthZ Rule 2: IF Profiler:NmapScan/OS != "Embedded-Linux" (Anomaly!)
!                 THEN CoA-Quarantine -> VLAN 999 (Spoofed Laptop Detected!)`
        }
      ],
      expected:
        'Simulated evidence: `CORP_STRICT_PROTOCOLS` disables `PEAP`, `EAP-FAST`, and `EAP-MD5`, while `IOT_HEADLESS_MAB` restricts `Gi1/0/22` to `port-security maximum 1`, `ip verify source`, `Profiler LogicalProfile == Video-Surveillance`, and `dACL_CAMERA_NVR_ONLY` (`SGT 30`).',
      comparisonTable: {
        title: 'Legacy EAP & MAB Risk Profile vs Hardened Remediation',
        headers: ['Auth Protocol', 'Primary Cryptographic / Operational Flaw', 'Breaks Modern OS?', 'Recommended Remediation'],
        rows: [
          ['`EAP-MD5`', 'No outer TLS; offline dictionary crack; zero MSK keys', 'Unsupported on Wi-Fi / modern MDMs', 'Disable globally; migrate to `EAP-TLS` or `MAB+dACL`'],
          ['`PEAPv0/MSCHAPv2`', 'Weak NT hash; Evil-Twin capture if server cert unchecked', 'Fails SSO/cached Auth with Win11 Credential Guard', 'Migrate to `TEAP` or `EAP-TLS`'],
          ['`EAP-FAST`', 'Phase 0 anonymous DH PAC risk; Cisco-proprietary', 'No native Windows/macOS built-in', 'Migrate to open standard `TEAP` (RFC 9930 / hist. 7170)'],
          ['Plain `MAB`', 'Zero cryptography; MAC easily spoofed from label', 'Works on all headless NICs', 'Enforce `Profiler` anomaly + `dACL` + `DAI`/`IPSG`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Legacy handheld warehouse scanner fails Wi-Fi onboarding with `12902 EAP-PEAP inner MSCHAPv2 failed` after enabling Windows AD AES-only hardening or disabling NTLM',
          causes: [
            'MSCHAPv2 relies strictly on NTLM/RC4-HMAC password hashes (`NTLMv1/v2` domain controller policy)—blocking NTLM on Domain Controllers immediately breaks all `PEAP-MSCHAPv2` authentications!'
          ],
          resolution: [
            'Migrate the scanner fleet to `EAP-TLS` device certificates (via SCEP/manual cert load) or isolate onto a dedicated IoT PSK/MAB + micro-segmented VLAN if the legacy hardware physically lacks certificate support.'
          ]
        },
        {
          symptom:
            'Security audit team demonstrates unplugging an office printer (`MAB`) and spoofing its MAC on a Kali laptop to reach internal corporate servers',
          causes: [
            'ISE placed the `MAB` printer into the same flat corporate VLAN (`permit ip any any`) without `dACL` isolation or `Profiler` anomaly CoA.',
            'Switch lacked `port-security` / `DAI` / `IP Source Guard` and did not restrict printer access strictly to the Print Server.'
          ],
          resolution: [
            'Move MAB printers into an isolated VLAN/SGT, push a tight `dACL` permitting ONLY Print Server ports (`TCP/9100`, `443` from print server, `DHCP`/`DNS`), and configure ISE Profiler Anomaly Detection (`Windows`/`Linux` fingerprint triggers quarantine CoA).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is `EAP-MD5` completely unusable on enterprise WPA2/WPA3-Enterprise Wi-Fi networks in addition to being cryptographically weak?',
          a: 'WPA2/WPA3-Enterprise requires the RADIUS server and supplicant to derive an identical Pairwise Master Key (`PMK` from EAP `MSK`) during authentication to complete the subsequent 4-way handshake (`EAPoL-Key`). `EAP-MD5` performs only a simple challenge-response and generates zero `MSK`/`EMSK` key material.',
          difficulty: 'Senior'
        },
        {
          q: 'How does disabling NTLMv1/NTLM authentication on Active Directory Domain Controllers silently break `PEAP-MSCHAPv2` across an entire enterprise?',
          a: 'Inner `EAP-MSCHAPv2` verifies user passwords by forwarding MSCHAPv2 challenge/response fields over Winbind/Netlogon to Active Directory using the account’s NTLM hash. Hardening AD Domain Controllers to reject NTLM immediately breaks every `PEAP-MSCHAPv2` login, whereas `EAP-TLS` and `TEAP` (`EAP-TLS` inner) continue working cleanly.',
          difficulty: 'Principal'
        },
        {
          q: 'If an attacker reads a printer MAC off its sticker, unplugs the printer, and clones that MAC onto a laptop Ethernet adapter, what layered defenses stop lateral movement?',
          a: '(1) Strict `MAB` micro-segmentation (`Printer VLAN/SGT` + `dACL` permitting ONLY the Print Server IP, never domain controllers or corporate servers), (2) ISE `Profiling` (`DHCP Option 55/60`, `TCP SYN`, `HTTP User-Agent`) detecting the laptop OS mismatch and firing an immediate `CoA Quarantine`, and (3) `DHCP Snooping` + `DAI` + `IPSG` preventing IP spoofing.',
          difficulty: 'Principal'
        },
        {
          q: 'When might an engineer still encounter `PEAP-GTC` during a brownfield enterprise migration, and what limitation does it have?',
          a: '`PEAP-GTC` (Generic Token Card) exchanges plaintext/OTP prompts inside the outer TLS tunnel, allowing authentication against LDAP-only stores or hardware MFA tokens that cannot perform MSCHAPv2. However, it still lacks mutual client-certificate identity and fails native Windows supplicants without third-party plugins (like Cisco Secure Client NAM).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audit Legacy EAP Protocols & Build Hardened MAB Containment for IoT',
        objectives: [
          'Verify `CORP_STRICT_PROTOCOLS` rejects `EAP-MD5` and `PEAP-MSCHAPv2` while admitting `EAP-TLS`/`TEAP`.',
          'Enforce `MAB + dACL + Profiler Anomaly` containment on an IoT port.'
        ],
        steps: [
          'Create separate `Allowed Protocols` lists: `CORP_STRICT` (`EAP-TLS` + `TEAP` only) and `IOT_MAB_ONLY` (`MAB` only).',
          'Configure `Gi1/0/22` with `port-security maximum 1`, `ip dhcp snooping`, `ip verify source`, and a tight ISE `dACL` permitting only DHCP/DNS/NVR IP.',
          'Simulate a spoofed MAC presenting Linux/Windows DHCP options and confirm ISE Profiler triggers CoA quarantine.'
        ]
      },
      references: [
        {
          label: 'RFC 3748: Extensible Authentication Protocol (EAP)',
          url: 'https://www.rfc-editor.org/info/rfc3748'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 17. nac-supplicant-windows-macos-linux
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-supplicant-windows-macos-linux',
      title: 'Enterprise Supplicant Engineering: Windows Dot3Svc/NAM, macOS Mobileconfig & Linux wpa_supplicant',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Configure production 802.1X supplicants deterministically across Windows 11 (Wired AutoConfig & Cisco Secure Client NAM), macOS/iOS MDM `.mobileconfig` payloads, and Linux `NetworkManager` / `wpa_supplicant` with strict server cert pinning.',
      tags: ['Supplicants', 'Dot3Svc', 'Windows 11', 'macOS MDM', 'wpa_supplicant', 'NetworkManager', 'OpenSSL 3', '802.1X'],
      overview:
        'Half of enterprise NAC rollouts stall not inside Cisco ISE or Catalyst switches, but inside inconsistent endpoint supplicants. Windows disables wired `802.1X` (`Dot3Svc`) by default out of the box; macOS rejects any ISE server certificate violating strict Apple `TLS` lifetime/SAN/SHA-256 rules; and modern Linux distributions (`RHEL 9` / `Ubuntu 24.04` running `OpenSSL 3.x`) silently abort connections when server chains rely on legacy signatures or missing `domain-suffix-match` SAN validation.',
      keyConcepts: [
        {
          term: 'Windows `Dot3Svc` (Wired AutoConfig), GPO Profiles & `User or Computer` Mode',
          detail:
            'Windows Workstation OS ships with `Wired AutoConfig (Dot3Svc)` set to Manual/Stopped! GPO/Intune must set `Dot3Svc` to Automatic AND push a `Wired Network (IEEE 802.3)` XML profile specifying `authMode = userOrComputer` (or `TEAP`), `Validate Server Certificate` pinning ONLY the Enterprise Root CA + explicit ISE PSN FQDNs (`ise-psn*.ise.lab.internal`), and `Do not prompt user`.'
        },
        {
          term: 'Cisco Secure Client Network Access Manager (NAM) vs Native Supplicants',
          detail:
            'Replaces inconsistent Windows/macOS built-in supplicants when complex pre-login VPN/Wi-Fi/wired handoffs, strict EAP-Chaining (`TEAP`), or fast connection prioritization (preferring wired Ethernet and disabling Wi-Fi when docked) are required.'
        },
        {
          term: 'macOS / iOS MDM `.mobileconfig` (`com.apple.firstactiveethernet.managed` & TLS Rules)',
          detail:
            'Apple devices require MDM payload `PayloadType = com.apple.firstactiveethernet.managed` (for wired) or `com.apple.wifi.managed` containing `PayloadCertificateAnchorUUID` (Root/Sub-CA) AND `TLSTrustedServerNames` (explicit PSN SANs), plus `System` mode for Login Window / headless Mac minis vs `User` mode. Apple enforces strict TLS: `<= 398` days (or `<= 825` private/enterprise rules depending on OS), `SAN` required, `SHA-256+`.'
        },
        {
          term: 'Linux `NetworkManager` (`nmcli` `802-1x`) & `wpa_supplicant` Headless Servers',
          detail:
            'Linux servers and developer laptops use `wpa_supplicant` (even on wired `wired` driver `-D wired`) or `NetworkManager` (`802-1x.eap tls`, `ca-cert`, `client-cert`, `private-key`, `domain-suffix-match "ise.lab.internal"`). `OpenSSL 3.x` rejects SHA-1 CAs and requires valid TLS 1.2/1.3 renegotiation/ciphers.'
        },
        {
          term: 'Preventing Silent Server-Cert Spoofing (`Do Not Prompt` + SAN Pinning)',
          detail:
            'Never ship a supplicant profile with `Validate Server Certificate` unchecked or without explicit `Trusted Server Names` (`SAN`): otherwise any rogue Wi-Fi AP or switch running FreeRADIUS with a valid public Let’s Encrypt certificate for `evil.example` will be accepted by the endpoint!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Contrast the three OS configuration pipelines cleanly: Windows manages wired/wireless via GPO/Intune CSP XML profiles (`Dot3Svc` / `WlanSvc`), macOS/iOS via signed MDM `.mobileconfig` referencing an installed Root CA UUID + `TLSTrustedServerNames`, and Linux via `NetworkManager` `802-1x` keyfiles or `wpa_supplicant` `ap_scan=0` wired blocks. Always verify BOTH cryptographic root pinning AND explicit SAN name pinning across every OS.',
        'Preconditions: Standardize ISE PSN `EAP Authentication` certificate SANs (`ise-psn1.ise.lab.internal` OR a shared DNS/SAN string like `radius.ise.lab.internal` included on every PSN cert!) before baking MDM/GPO profiles—adding a new PSN later must not require pushing new MDM profiles to 20,000 endpoints; confirm `Dot3Svc` is running on Windows.',
        'Platform Limits: Apple USB-C Ethernet dongles (`AX88179` / `Realtek`) occasionally present changing MACs or miss `firstactiveethernet` binding unless `System` mode + `SetupModes` match macOS hardware interface matching; Windows native `802.1X` cannot run `TEAP` and `EAP-TLS` fallback simultaneously inside one profile (single EAP type per SSID/wired profile).',
        'Operational Risk Warning: Pushing an 802.1X GPO or `.mobileconfig` that omits `Trusted Root CA` pinning or specifies a misspelled `TLSTrustedServerNames` wildcard (`*.ise.lab.internal` when Apple/Windows expects explicit FQDN or exact suffix) locks every remote laptop off the corporate LAN instantaneously on next reboot.',
        'Deterministic Rollback: Deploy supplicant profile updates through staged Intune/Jamf/Ansible pilot rings (`Canary -> IT -> Department -> Global`) while switches stay in `Low-Impact Mode` (`Monitor` or `Pre-Auth ACL` allowing Intune/AD/MDM sync!); if a broken MDM profile drops laptops off wired Ethernet, keep Wi-Fi fallback or a remediation script (`netsh lan delete profile` / `nmcli con down`) ready to restore connectivity.'
      ],
      cliConfigs: [
        {
          title: 'Linux NetworkManager (`nmcli`) & `wpa_supplicant` Wired 802.1X EAP-TLS Profile',
          platform: 'Linux (RHEL 9 / Ubuntu 24.04) + ISE 3.4',
          code: `# === 1. Provision Headless Linux Wired 802.1X via NetworkManager (nmcli) ===
nmcli connection add type ethernet ifname eth0 con-name CORP-DOT1X \\
  802-1x.eap tls \\
  802-1x.identity "host/srv-app01.corp.example" \\
  802-1x.ca-cert /etc/pki/ca-trust/source/anchors/corp-root-ca.pem \\
  802-1x.domain-suffix-match "ise.lab.internal" \\
  802-1x.client-cert /etc/pki/tls/certs/srv-app01.crt \\
  802-1x.private-key /etc/pki/tls/private/srv-app01.key \\
  802-1x.private-key-password "<VAULT_KEY_PASS>"
nmcli connection up CORP-DOT1X
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [root@srv-app01 ~]# nmcli -f GENERAL.STATE,802-1X connection show CORP-DOT1X
! GENERAL.STATE:                          activated
! 802-1X.EAP:                             tls
! 802-1X.IDENTITY:                        host/srv-app01.corp.example
! 802-1X.DOMAIN-SUFFIX-MATCH:             ise.lab.internal`
        },
        {
          title: 'Windows 11 Wired AutoConfig (`Dot3Svc`) Diagnostics & macOS MDM Payload Structure',
          platform: 'Windows 11 & macOS MDM Payload Model',
          code: `# === Windows 11 Diagnostics (PowerShell / Netsh) ===
Get-Service Dot3Svc
netsh lan show interfaces
netsh lan show profiles
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! PS C:\\> netsh lan show interfaces
!   Name                   : Ethernet
!   State                  : Authentication succeeded.
!   EAP Type               : TEAP (RFC 9930 / hist. RFC 7170)
!   Profile                : CORP-WIRED-TEAP
!
! --- macOS MDM .mobileconfig Critical Keys (com.apple.firstactiveethernet.managed) ---
! <key>EAPClientConfiguration</key>
! <dict>
!   <key>AcceptEAPTypes</key> <array><integer>13</integer></array> <!-- 13 = EAP-TLS -->
!   <key>PayloadCertificateAnchorUUID</key> <array><string>CA-UUID-ROOT</string></array>
!   <key>TLSTrustedServerNames</key>
!     <array><string>ise-psn1.ise.lab.internal</string><string>ise-psn2.ise.lab.internal</string></array>
!   <key>UserName</key> <string>host/%HardwareUUID%.corp.example</string>
! </dict>`
        }
      ],
      expected:
        'Simulated evidence: `nmcli` activates `CORP-DOT1X` cleanly on Linux with `802-1X.DOMAIN-SUFFIX-MATCH: ise.lab.internal`, while `netsh lan show interfaces` on Windows 11 verifies `Dot3Svc` is running and reports `State: Authentication succeeded` under `CORP-WIRED-TEAP`.',
      comparisonTable: {
        title: 'Enterprise OS 802.1X Supplicant Behavior & Pitfalls Matrix',
        headers: ['Operating System', 'Wired Service / Tool', 'Server Cert Pinning Mechanism', 'Top Operational Pitfall'],
        rows: [
          ['Windows 11', '`Dot3Svc` (Wired AutoConfig) or Cisco NAM', 'GPO/Intune `Trusted Root CA` + Server FQDN list', '`Dot3Svc` starts Manual/Stopped by default on clean OS'],
          ['macOS / iOS', 'MDM `.mobileconfig` (`firstactiveethernet`)', '`PayloadCertificateAnchorUUID` + `TLSTrustedServerNames`', 'Strict Apple TLS validity/SAN rules & USB-C dock MAC shifts'],
          ['Linux (RHEL/Ubuntu)', '`NetworkManager` / `wpa_supplicant -D wired`', '`ca-cert` + `domain-suffix-match`', '`OpenSSL 3.x` rejects SHA-1 / missing `domain-suffix-match`'],
          ['Cisco Secure Client NAM', 'Unified cross-OS agent', 'XML profile CA thumbprint + SAN pinning', 'Must disable conflicting native `Dot3Svc` control']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Newly imaged Windows 11 laptops work fine on corporate Wi-Fi (`WlanSvc`), yet fail completely on wired Ethernet ports with zero EAPoL packets arriving at the switch',
          causes: [
            'Windows `Wired AutoConfig (Dot3Svc)` service was left in its default `Manual (Stopped)` startup state in the OS image or GPO.'
          ],
          resolution: [
            'Enable `Dot3Svc` Startup Type = `Automatic` via GPO (`Computer Configuration > Policies > Windows Settings > Security Settings > System Services`) or Intune Remediation Script and confirm `netsh lan show interfaces` shows active 802.1X.'
          ]
        },
        {
          symptom:
            'macOS laptops fail EAP-TLS right after renewing the ISE PSN `EAP Authentication` certificate, even though Windows and Linux clients keep authenticating',
          causes: [
            'Renewed ISE PSN certificate had a validity period > `825 days` (or > `398 days` depending on Apple policy), lacked the exact `FQDN` in `SAN` matching `TLSTrustedServerNames`, or used `SHA-1` / weak RSA `< 2048` bits.'
          ],
          resolution: [
            'Reissue the ISE `EAP Authentication` certificate with `<= 398–825 days` validity, `SHA-256` signature, `Server Authentication` EKU, and exact `DNS` SAN entries matching MDM `TLSTrustedServerNames`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must an enterprise include a shared logical SAN (or list ALL PSN FQDNs) in ISE `EAP Authentication` certificates before deploying Windows/macOS supplicant profiles?',
          a: 'Enterprise supplicants validate both the CA chain AND the RADIUS server certificate hostname (`TLSTrustedServerNames` / Windows Server Certificate Validation). If profiles only pin `ise-psn1.ise.lab.internal`, adding `ise-psn3` later causes every endpoint routed to `ise-psn3` to reject the TLS handshake until MDM/GPO updates reach all 20,000 endpoints.',
          difficulty: 'Principal'
        },
        {
          q: 'What catastrophic security gap opens if an administrator unchecks `Validate server identity` inside Windows or macOS 802.1X profiles to speed up deployment?',
          a: 'Without server certificate validation and SAN pinning, an attacker running an Evil-Twin rogue Wi-Fi AP or rogue switchport with FreeRADIUS can present ANY self-signed certificate; the client will happily connect and leak inner PEAP-MSCHAPv2 challenge-responses or credentials straight to the attacker.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does a freshly installed Windows 11 laptop connect over Wi-Fi 802.1X immediately while failing silently on a Closed Mode wired Catalyst 9300 port?',
          a: 'Windows enables Wireless AutoConfig (`WlanSvc`) automatically when Wi-Fi adapters exist, whereas `Wired AutoConfig (Dot3Svc)` ships disabled (`Manual` / Stopped) by default—preventing Windows from answering `EAP-Request/Identity` on wired NICs until GPO/Intune starts `Dot3Svc`.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `802-1x.domain-suffix-match` in Linux `NetworkManager` protect headless Linux servers compared to supplying `ca-cert` alone?',
          a: 'Supplying `ca-cert` alone confirms only that the server certificate was signed by your CA—meaning ANY compromised web server cert signed by the same internal Sub-CA could impersonate ISE! `domain-suffix-match "ise.lab.internal"` forces `wpa_supplicant` to verify that the certificate `SAN dNSName` actually ends with your dedicated ISE namespace.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Provision & Verify Cross-OS Supplicants (Windows, macOS & Linux)',
        objectives: [
          'Configure `Dot3Svc` on Windows and `nmcli` `802-1x` on Linux with strict CA + SAN pinning.',
          'Validate ISE PSN certificate compliance against Apple/OpenSSL 3 requirements.'
        ],
        steps: [
          'Verify ISE `EAP Authentication` cert SAN, EKU (`1.3.6.1.5.5.7.3.1`), SHA-256 signature, and validity window via `openssl`.',
          'Start `Dot3Svc` on Windows (`netsh lan show interfaces`) and add a `CORP-DOT1X` profile on Linux via `nmcli` with `domain-suffix-match`.',
          'Test changing `domain-suffix-match` to a wrong domain and confirm the Linux supplicant intentionally aborts the TLS handshake rather than trusting an arbitrary cert.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        },
        {
          label: 'Microsoft Learn — Server Certificate Deployment Overview',
          url: 'https://learn.microsoft.com/en-us/windows-server/networking/core-network-guide/cncg/server-certs/server-certificate-deployment-overview'
        },
        {
          label: 'Microsoft Intune — Configure SCEP Certificate Profiles',
          url: 'https://learn.microsoft.com/en-us/mem/intune/protect/certificates-scep-configure'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 18. nac-radius-fragmentation-mtu-jumbo
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-radius-fragmentation-mtu-jumbo',
      title: 'RADIUS / EAP Fragmentation, Path MTU Blackholes, TLS Cert Chains & Framed-MTU Tuning',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Diagnose and eliminate EAP-TLS/TEAP silent stalls across IPsec/GRE/SD-WAN/CAPWAP networks by separating EAP application fragmentation (L/M flags) from UDP IP fragmentation and tuning Framed-MTU.',
      tags: ['EAP Fragmentation', 'Framed-MTU', 'PMTUD', 'IPsec MTU', 'EAP-TLS', 'CAPWAP', 'Wireshark', 'SD-WAN'],
      overview:
        'One of the sneakiest production NAC failures strikes ONLY certificate-based `EAP-TLS` and `TEAP` endpoints at remote SD-WAN/IPsec branches while `MAB` and `PEAP` work flawlessly. Why? Because X.509 certificate chains (ISE server cert + Issuing Sub-CA + Root CA, totaling `2,800–4,500 bytes`) exceed both `1500B` Ethernet and `1360–1420B` encrypted tunnel MTUs. Unless you align **EAP-layer fragmentation** (`Framed-MTU` / ISE `EAP-TLS Fragment Size`) cleanly beneath the path IP MTU, `UDP/1812` packets get IP-fragmented and silently dropped by branch firewalls or DF-bit tunnel routers.',
      keyConcepts: [
        {
          term: 'Two Independent Fragmentation Layers: EAP-Layer vs IP/UDP-Layer',
          detail:
            'In **EAP-layer fragmentation**, ISE splits the large TLS handshake payload across multiple sequential small RADIUS `Access-Challenge` packets (`EAP-TLS Flags: L=Length, M=More Fragments`), each comfortably fitting inside a single unfragmented IP packet. In **IP-layer fragmentation**, one oversized `UDP/1812` datagram gets chopped into `IP Fragment 1 (UDP port 1812)` + `IP Fragment 2 (NO UDP header!)`, which stateful firewalls and WAN ACLs routinely drop!'
        },
        {
          term: 'RADIUS `Framed-MTU (Attr 12)` vs ISE `EAP-TLS Fragment Size`',
          detail:
            'Switch/WLC optionally signals `Framed-MTU (Attr 12)` (e.g., `1300`) inside `Access-Request`, while ISE enforces its configured `EAP-TLS Fragment Size` (found in `Allowed Protocols` / `System Settings`, default often `1100` bytes; legacy Cisco WLCs/CAPWAP FlexConnect often require `<= 1024–1100` bytes!). ISE uses the **smaller** of `Framed-MTU` and its configured fragment ceiling.'
        },
        {
          term: 'Certificate Chain Bloat (`Root + Sub-CA + Server + AIA/CRL bloat`)',
          detail:
            'Sending unnecessary Root CA certificates inside the server TLS chain, using `4096-bit RSA` across 3-tier CAs, or stuffing 5 massive CRL URLs inflates the `Certificate` message to `4–6 KB`, multiplying EAP round trips across WANs and pushing single UDP packets over path MTU if fragmentation thresholds are too high.'
        },
        {
          term: 'Branch SD-WAN / IPsec / CAPWAP Overhead Math',
          detail:
            'A standard `1500B` WAN underlay minus IPsec/ESP/NAT-T/SD-WAN encapsulation leaves ~`1360–1410B` inner IP MTU. Adding `20B` IP + `8B` UDP + `~100B` RADIUS headers/AV-pairs means any EAP fragment above `~1200B` triggers IP fragmentation across the branch tunnel! Lowering `EAP-TLS Fragment Size` to `1024` (and switch `radius-server attribute 12` / `Framed-MTU` to `1200–1300`) keeps every RADIUS packet unfragmented.'
        },
        {
          term: 'Why RadSec (`TCP/2083`) Avoids UDP Fragmentation Drops Completely',
          detail:
            'Because RadSec uses TCP, TLS segments naturally obey TCP MSS (`~1340B` after `ip tcp adjust-mss`)—so branch firewalls never encounter fragment-2 UDP packets lacking L4 port headers.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace packet-by-packet why `MAB` and `PEAP` work across a `1380B` branch IPsec tunnel while `EAP-TLS` stalls permanently right after `ServerHello`: `MAB` packets are ~`250B`, and `PEAP` only sends one server cert (~`1200B`), whereas `EAP-TLS` sends the entire Server Cert + Intermediate CA chain (~`3,200B`). If ISE `Fragment Size` is raised to `1400B` or `Framed-MTU` is `1500B`, the resulting `1480B+` UDP RADIUS packet hits IP fragmentation inside the IPsec tunnel and dies on firewall virtual-reassembly or non-initial fragment drops!',
        'Preconditions: Calculate effective Path MTU across all WAN/VPN/CAPWAP hops between NADs and ISE PSNs (`ping -M do -s 1372` / IOS `ping ... df-bit size ...`); verify ISE `EAP-TLS` / `TEAP` `Fragment Size` (`1024–1100` bytes safe baseline); strip redundant self-signed Root CAs from PSN outbound TLS chains (supplicants already pin Root CA locally!).',
        'Platform Limits: Setting ISE `EAP-TLS Fragment Size` excessively low (`e.g., 500 bytes`) doubles the number of serial `Access-Challenge` round trips across WANs, increasing authentication latency; conversely, exceeding `1100–1200 bytes` over CAPWAP/IPsec causes silent `DF`/IP-fragment drops. Classic Catalyst `radius-server` defaults (`Framed-MTU 1500`) do NOT auto-discover downstream IPsec tunnel MTUs.',
        'Operational Risk Warning: Raising ISE global `EAP-TLS Fragment Size` (`e.g., to 1450 bytes`) on a shared PAN deployment in an attempt to speed up wired LAN logins silently breaks EAP-TLS and TEAP at remote IPsec/FlexConnect wireless branches across the entire enterprise.',
        'Deterministic Rollback: Keep ISE `Fragment Size` at `1024`–`1100` bytes (or adjust per `Allowed Protocols` policy if separated by site) and configure `Framed-MTU 1250` on branch NAD templates; if a branch suffers `5440` EAP stalls after an MTU change, drop `Fragment Size` back to `1024`, verify clean single-IP-packet `UDP/1812` frames in Wireshark, or migrate branch NADs to `RadSec TCP/2083`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Path MTU Probing & Branch Tunnel Framed-MTU Tuning',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === 1. Test Effective Path MTU from Branch Switch Loopback0 to ISE PSN ===
ping 10.200.50.21 source Loopback0 size 1472 df-bit
ping 10.200.50.21 source Loopback0 size 1360 df-bit
!
! === 2. Cap RADIUS Framed-MTU Below Branch IPsec/SD-WAN Tunnel Ceiling ===
radius-server attribute 12 default 1250
! (Or on C9800 WLC / AP CAPWAP FlexConnect profiles: Framed-MTU 1024-1200)
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BR2# ping 10.200.50.21 source Loopback0 size 1472 df-bit
! Type escape sequence to abort.
! Sending 5, 1472-byte ICMP Echos to 10.200.50.21, timeout is 2 seconds:
! .....   (0% success - Fragmentation needed over SD-WAN IPsec!)
! C9300-BR2# ping 10.200.50.21 source Loopback0 size 1360 df-bit
! !!!!!   (100% success - Safe unfragmented tunnel ceiling)`
        },
        {
          title: 'Wireshark / ISE TCP Dump Signature: EAP-Layer vs Broken IP-Layer Fragmentation',
          platform: 'RFC 5216 EAP-TLS Wire Forensics + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- GOOD: EAP-Layer Fragmentation (Single Unfragmented IP/UDP Packets) ---
! Packet 1: PSN -> BranchSwitch | IP Len=1148 (DF/No IP Frags) | UDP 1812 -> ...
!           EAP-TLS: Flags=0xC0 (L=1 Length Included, M=1 More Fragments), TotalLen=3120
! Packet 2: BranchSwitch -> PSN | EAP-TLS Ack (Flags=0x00)
! Packet 3: PSN -> BranchSwitch | IP Len=1148 (No IP Frags) | EAP-TLS Flags=0x40 (M=1)
! Packet 4: BranchSwitch -> PSN | EAP-TLS Ack
! Packet 5: PSN -> BranchSwitch | IP Len=980  (No IP Frags) | EAP-TLS Flags=0x00 (Final)
!
! --- BROKEN: IP-Layer UDP Fragmentation Dropped by Firewall ---
! Packet 1: PSN -> BranchSwitch | IP Len=1500 | IP Flag=MF (More Fragments), Offset=0
! Packet 2: PSN -> BranchSwitch | IP Len=180  | IP Fragment Offset=1480 (NO UDP HEADER -> DROPPED!)
! ISE Live Log Result: 5440 Endpoint abandoned EAP session`
        }
      ],
      expected:
        'Simulated evidence: `ping ... size 1472 df-bit` fails across the branch SD-WAN tunnel while `size 1360 df-bit` succeeds `100%`; tuning `Framed-MTU` to `1250` and ISE `EAP-TLS Fragment Size` to `1024` forces clean EAP-layer fragmentation (`Flags=0xC0 L+M`, `IP Len=1148`) with zero IP-level UDP fragments.',
      comparisonTable: {
        title: 'EAP-Layer Fragmentation vs IP-Layer UDP Fragmentation vs RadSec TCP MSS',
        headers: ['Mechanism', 'Where Splitting Happens', 'Packet Loss / Firewall Behavior', 'Recommended Design Threshold'],
        rows: [
          ['EAP-Layer Fragmentation (`L`/`M`)', 'Inside ISE EAP-TLS / TEAP engine', 'Each UDP packet `< Path MTU`; passes stateful firewalls', 'Set ISE `Fragment Size = 1024-1100B`'],
          ['IP-Layer UDP Fragmentation', 'OS IP stack (`>1500B` or `>Tunnel MTU`)', '2nd IP fragment lacks UDP port; dropped by firewalls/ACLs', 'Avoid completely via `Framed-MTU` tuning'],
          ['CAPWAP / FlexConnect Wi-Fi', 'AP <-> WLC CAPWAP UDP/5246 tunnel', 'Extra CAPWAP + DTLS header eats ~60–100B MTU', 'Keep WLC `Framed-MTU <= 1100B` (or `1024B`)'],
          ['RadSec (`TCP/2083`)', 'TCP transport segmentation (`MSS`)', 'Zero IP/UDP fragmentation; obeys TCP MSS cleanly', 'Preferred long-term fix for WAN/SD-WAN branches']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Branch office behind IPsec VPN authenticates MAB printers fine, yet 100% of EAP-TLS laptops stall and show `5440 Endpoint abandoned EAP session` in ISE',
          causes: [
            'ISE PSN sent a `1,400+ byte` `Access-Challenge` containing a large cert chain, which exceeded the `1,380B` branch IPsec tunnel MTU and fragmented at IP layer.',
            'Branch firewall or VPN gateway dropped IP fragment #2 (`Fragment Offset > 0`), so the switch never received the complete `UDP/1812` packet.'
          ],
          resolution: [
            'Run `ping <psn-ip> size 1400 df-bit` from the branch switch to find exact tunnel MTU, set ISE `EAP-TLS Fragment Size` to `1024` (and `radius-server attribute 12 default 1200`), or deploy RadSec `TCP/2083`.'
          ]
        },
        {
          symptom:
            'After replacing a 2-tier PKI with a deeper 3-tier CA or adding 4096-bit RSA certificates, branch 802.1X authentication times increase sharply and wireless clients drop',
          causes: [
            'Larger certificate chains nearly doubled the number of sequential EAP-TLS `Fragment` round trips across high-RTT links, tripping `supp-timeout` or `reauth` limits.'
          ],
          resolution: [
            'Use compact `ECDSA P-256` or `RSA 2048` certificates without embedding redundant Root CAs in the TLS chain, enable `EAP-TLS Session Resumption`, and tune `dot1x timeout supp-timeout 10`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do stateful firewalls frequently allow the first fragment of a `1,500-byte` RADIUS `Access-Challenge` through yet silently drop the second fragment?',
          a: 'In UDP/IP fragmentation, only Fragment 1 (`Offset=0`) contains the 8-byte UDP header (`SrcPort 1812`, `DstPort ...`). Fragment 2 (`Offset=1480`) contains only raw payload bytes with no L4 port header, so stateless ACLs permitting `udp eq 1812` or strict anti-fragmentation firewall policies silently drop Fragment 2—causing the switch to wait forever for a complete UDP datagram.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain the behavioral difference between the `L` flag and the `M` flag in an `EAP-TLS` `Access-Challenge` packet.',
          a: 'When ISE fragments a large TLS handshake message at the EAP layer, the **first** fragment sets both `L=1` (`TLS Message Length` included—telling the supplicant the total reassembled byte count to allocate) and `M=1` (`More Fragments` following). Intermediate fragments set `M=1` (`L=0`), and the final fragment sets both `L=0` and `M=0`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does changing `Framed-MTU` to `1200` on a Catalyst switch resolve branch EAP-TLS drops without lowering the Ethernet interface MTU below `1500`?',
          a: 'RADIUS `Framed-MTU (Attr 12)` is a control-plane hint inside `Access-Request` telling the ISE PSN the maximum EAP packet size to emit (`1200B`), forcing ISE to split TLS certificates into smaller EAP-layer fragments cleanly while leaving user data-plane Ethernet frames at full `1500B` (or `9000B`).',
          difficulty: 'Senior'
        },
        {
          q: 'Why does deploying `RadSec (TCP/2083)` eliminate RADIUS MTU/fragmentation bugs even over complex double-encapsulated SD-WAN tunnels?',
          a: 'RadSec encapsulates RADIUS inside a TCP TLS stream governed by standard TCP `MSS` (`Maximum Segment Size`) clamping and PMTUD. Large `3–4 KB` EAP-TLS certificate exchanges are segmented cleanly into valid unfragmented TCP segments without relying on brittle UDP IP fragmentation.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce IP-Fragmented RADIUS Drops & Fix via Framed-MTU / EAP Fragmentation',
        objectives: [
          'Measure true DF-bit Path MTU across a GRE/IPsec branch link.',
          'Compare Wireshark IP-level UDP fragments vs clean EAP-layer `L/M` fragments.'
        ],
        steps: [
          'Simulate a `1360B` WAN tunnel MTU between a branch Catalyst switch and ISE PSN.',
          'Test `ping ... size 1472 df-bit` vs `size 1330 df-bit` from the switch `Loopback0` to confirm path limit.',
          'Set `Framed-MTU` / ISE `EAP-TLS Fragment Size` to `1024`, trigger an EAP-TLS login, and verify Wireshark captures zero IP-layer fragments (`IP Flags: Don’t fragment` / single packet per EAP fragment).'
        ]
      },
      references: [
        {
          label: 'RFC 5216: The EAP-TLS Authentication Protocol',
          url: 'https://www.rfc-editor.org/info/rfc5216'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring RADIUS (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring RadSec (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radsec.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 19. nac-identity-stores-ad-entra-ldap
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-identity-stores-ad-entra-ldap',
      title: 'ISE 3.4 Identity Stores: Multi-Forest Active Directory, Entra ID (Azure AD), LDAPS & ID Sequences',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect identity resolution across multi-forest Active Directory joins, cloud-only Microsoft Entra ID (Graph/REST/SAML), LDAPS/ODBC stores, and Identity Source Sequences without fall-through traps.',
      tags: ['Active Directory', 'Entra ID', 'LDAPS', 'Identity Source Sequence', 'Multi-Forest', 'RODC', 'ISE 3.4', 'SAML'],
      overview:
        'Every Cisco ISE authorization decision depends on resolving identity attributes and group memberships from authoritative directories—yet modern enterprises rarely run a single clean Active Directory forest anymore. Mergers create multi-forest AD domains, cloud-first workstation initiatives deploy **Microsoft Entra-joined (non-AD)** laptops lacking on-prem computer objects, and Linux/IoT teams store service identities in **LDAPS (`TCP/636`)** or SQL/ODBC. Misconfiguring **Identity Source Sequences** (`Treat as if user was not found` vs fall-through) or AD join permissions breaks authentications silently or opens cross-store impersonation holes.',
      keyConcepts: [
        {
          term: 'Active Directory Join Architecture (Per-PSN Domain Join & Least Privilege)',
          detail:
            'Each ISE PSN independently joins the AD domain (creating its own machine account via Kerberos/RPC/LDAP) using a temporary join credential—ISE NEVER stores Domain Admin passwords persistently! Note: `Writable` Domain Controllers are required in the AD site to join initially and manage machine password rotation (avoid pointing ISE solely at an `RODC` without writable fallback).'
        },
        {
          term: 'Multi-Forest AD: Transitive Trusts vs Multiple AD Join Points',
          detail:
            'ISE 3.x supports joining up to `50` separate AD join points (for untrusted acquired forests) OR joining a primary hub domain and traversing two-way forest trusts (`Enable Trust`). Caution: traversing broken/firewalled one-way trusts causes `30s+` RPC lookup stalls—prefer direct join points for isolated forests.'
        },
        {
          term: 'Microsoft Entra ID Integration in ISE 3.3/3.4 (Cloud-Only Laptops & SAML/REST)',
          detail:
            'Entra-joined (`Azure AD Joined`, non-hybrid) laptops have **NO computer object in on-premises AD**! ISE 3.3/3.4 supports native **Microsoft Entra ID** integration via `REST Identity Store` / Microsoft Graph API (validating user/device group attributes, `Intune` MDM compliance, and `OAuth` / `SAML 2.0` for Guest/Sponsor/BYOD portals), paired with `EAP-TLS` Intune SCEP certificates.'
        },
        {
          term: 'Generic `LDAPS (TCP/636)` & `ODBC` Identity Stores',
          detail:
            'Used for non-AD OpenLDAP, FreeIPA, or database-backed IoT registries. Crucial limitation: generic LDAP supports password bind (`PAP`/`PEAP-GTC`) and attribute/group lookups (`CAP` + `EAP-TLS`), yet CANNOT authenticate `PEAP-MSCHAPv2` unless AD NTLM/Netlogon or custom cleartext/NT-hash attributes exist.'
        },
        {
          term: 'Identity Source Sequences & `Break on User Not Found` Logic',
          detail:
            'An `Identity Source Sequence` searches stores top-to-bottom (`CAP_AD -> AD_CORP -> Internal_Users`). Understanding `Do not access other stores / Treat as if user was not found` governs whether a bad password in Store 1 falls through to Store 2 (`Wait/Retry` brute-force hazard!) vs aborting immediately when the user EXISTS in Store 1.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Clearly explain how `EAP-TLS` authenticates Entra-only laptops cleanly even when there is no on-prem AD object: Intune deploys an `EAP-TLS` device cert carrying the Intune Device ID (`DeviceId`) in SAN/CN; ISE trusts the Root/Sub-CA, verifies the cert via OCSP/CRL, and queries the **Entra ID / Intune MDM REST** connector (instead of AD!) to retrieve device compliance (`Compliant=True`) and Entra security groups before granting corporate `SGT`!',
        'Preconditions: Open required AD ports between every ISE PSN and regional DCs (`UDP/TCP 88` Kerberos, `389/3268` LDAP/GC, `445` SMB, `135` + dynamic RPC `49152-65535`, `53` DNS, `123` NTP); import LDAP/Entra CA certs into `Trusted Certificates`; register the ISE Enterprise App in Microsoft Entra ID with least-privilege Graph API read permissions.',
        'Platform Limits: AD `Machine/User Group` lookups cache briefly, yet querying non-indexed custom AD attributes or traversing slow broken forest trusts drags `AD Lookup Time` past `2,000 ms`; ISE caps AD join points (`50` domains) and requires careful scoping of `Groups` imported into ISE (`Import ONLY NAC security groups`, never `100,000` distribution lists!).',
        'Operational Risk Warning: Checking `Continue to next store in sequence` on authentication failures (`Bad Password`) lets attackers probe internal ISE accounts after failing AD, or locks out AD user accounts (`BadPwdCount`) if multiple fallback Identity Stores repeatedly pass the wrong password; likewise, leaving `RODC`-only subnets without writable DC reachability breaks ISE AD machine-password rotation every 30 days.',
        'Deterministic Rollback: Keep fallback `Identity Source Sequences` modular (`SEQ_CORP_EAPTLS`, `SEQ_ENTRA_CLOUD`); if an Entra ID Graph API credential rotation or AD trust edit breaks authentication, switch the affected Policy Set `Authentication Policy` store back to the proven local `AD_CORP` / `CAP_CORP` store while testing with the ISE `AD Diagnostic Tool` and `REST ID Store Test`.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 Active Directory Join, Kerberos & Diagnostics Verification',
          platform: 'Cisco ISE 3.4 ADE-OS & AD Diagnostic Tool',
          code: `! === Verify DNS SRV Records & NTP Alignment Required for AD Kerberos ===
nslookup -type=srv _ldap._tcp.dc._msdcs.corp.example
nslookup -type=srv _kerberos._tcp.corp.example
show ntp
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ise-psn1/admin# nslookup -type=srv _kerberos._tcp.corp.example
! _kerberos._tcp.corp.example   service = 0 100 88 dc01.corp.example.
! _kerberos._tcp.corp.example   service = 0 100 88 dc02.corp.example.
!
! --- ISE GUI > Identity Management > Active Directory > Diagnostic Tool ---
!   Node: ise-psn1 | Domain: corp.example | Site: DC1-Campus
!   [PASS] DNS SRV Resolution -> dc01.corp.example (10.200.10.11, RTT 2ms)
!   [PASS] Kerberos TGT / Machine Account Trust Verification
!   [PASS] Global Catalog (3268) & Group Lookup: "Corp_Laptops" (4 ms)`
        },
        {
          title: 'ISE 3.4 Entra ID Cloud-Only EAP-TLS + Intune Compliance Policy Model',
          platform: 'Cisco ISE 3.4 Identity Stores & Policy Model',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! --- 1. Hybrid Identity Source Sequence: SEQ_CORP_HYBRID ---
!   Step 1: CAP_CORP_CERT (Subject Alternative Name lookup)
!           -> Primary Store: AD_CORP (Hybrid AD-Joined Devices)
!           -> Fallback if "User Not Found" ONLY -> ENTRA_CLOUD_ID (Entra-Only Devices)
!   [x] Do NOT treat "Invalid Password / Access Denied" as "User Not Found"
!
! --- 2. ISE 3.4 Authorization Policy for Entra-Only Laptops (No On-Prem AD Object) ---
!   Rule: ENTRA_MANAGED_COMPLIANT
!     IF AuthMethod == EAP-TLS
!        AND ENTRA_ID:DeviceCompliance == "Compliant"
!        AND ENTRA_ID:SecurityGroups CONTAINS "Entra-Corp-Workstations"
!     THEN PermitAccess -> VLAN 110 + SGT 10 (Corp_Full_Access)
!   Rule: ENTRA_NONCOMPLIANT
!     IF AuthMethod == EAP-TLS AND ENTRA_ID:DeviceCompliance == "NonCompliant"
!     THEN Quarantine -> VLAN 145 + SGT 45 + URL-Redirect-Intune-Remediation`
        }
      ],
      expected:
        'Simulated evidence: `nslookup -type=srv` resolves `_kerberos._tcp.corp.example` to `dc01.corp.example`, the AD Diagnostic Tool passes TGT + Global Catalog lookup in `4 ms`, and `SEQ_CORP_HYBRID` cleanly routes Entra-only devices via `ENTRA_ID:DeviceCompliance == Compliant` without requiring on-prem AD computer accounts.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 External Identity Stores Capabilities Matrix',
        headers: ['Identity Store Type', 'Protocols Supported', 'Cloud-Only / Non-AD Support', 'Key Engineering Requirement'],
        rows: [
          ['Active Directory (`AD Join`)', '`EAP-TLS`, `TEAP`, `PEAP-MSCHAPv2`, `PAP`', 'On-prem / Hybrid AD only', 'Per-PSN join, writable DC site reachability, DNS SRV'],
          ['Microsoft Entra ID (Graph/SAML)', '`EAP-TLS` (w/ Intune), `SAML` Portals, `REST`', 'Full native Entra-only laptop & user support', 'App registration secrets/certs + outbound `TCP/443`'],
          ['Generic `LDAPS (TCP/636)`', '`EAP-TLS` (CAP), `PAP`, `PEAP-GTC`', 'OpenLDAP / FreeIPA / Non-AD directories', 'Cannot run `PEAP-MSCHAPv2` without NTLM hash'],
          ['`ODBC` SQL Database', '`PAP` / Custom Auth & Attribute enrichment', 'Custom IoT / App DBs', 'Read-only SQL views & TLS DB connections']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Entra-ID Cloud-Only laptops with valid Intune SCEP certificates fail 802.1X in ISE Live Logs with `22056 Subject not found in the applicable identity store`',
          causes: [
            '`Certificate Authentication Profile` (`CAP`) pointed exclusively to on-premises `Active Directory`, which contains zero computer objects for Entra-only endpoints.',
            'Or `Identity Source Sequence` failed to fall through when AD returned `User Not Found`.'
          ],
          resolution: [
            'Configure ISE 3.4 `Entra ID` / `MDM Intune` integration (`REST Identity Store` / `MDM` connector), set `CAP` to evaluate certificate attributes (`SAN`/`CN`) or skip AD binary lookup, and query `ENTRA_ID` / `MDM:ComplianceStatus` in Authorization rules.'
          ]
        },
        {
          symptom:
            'One PSN suddenly stops authenticating AD users (`24432 Kerberos error: Pre-authentication failed` / `Client not found in Kerberos database`) after 30+ days uptime',
          causes: [
            'PSN machine account password failed automated 30-day AD rotation due to blocked `TCP/445`/`TCP/135`/dynamic RPC ports or pointing solely at a Read-Only Domain Controller (`RODC`).'
          ],
          resolution: [
            'Verify bidirectional Kerberos + RPC ports to a Writable Domain Controller, run `Leave` and `Rejoin` on that specific PSN in `Administration > Identity Management > Active Directory`, and run the `AD Diagnostic Tool`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can an enterprise deploying `Entra-ID-only` (Azure AD Joined, zero on-prem AD) Windows 11 laptops NOT simply reuse a legacy ISE `CAP -> Active Directory` machine policy?',
          a: 'Entra-only laptops have no computer object inside on-premises Active Directory, so ISE `CAP` lookups against `AD_CORP` immediately return `22056 Subject not found`. Architects must either map the certificate against ISE 3.4 Microsoft Entra ID / Intune MDM REST attributes (`DeviceId` / `Compliance`) or disable AD identity store dependency in the CAP while authenticating strictly on trusted PKI + OCSP + MDM status.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must an ISE `Identity Source Sequence` NEVER treat an explicit `Invalid Credentials / Access Denied` error the same way as `User Not Found`?',
          a: 'If `Access Denied` triggers fall-through to a second store (`AD_Forest_B` or `Internal_Users`), an attacker brute-forcing a locked or disabled AD account causes repeated attempts across downstream directories—and if the same username exists in an unmonitored `Internal_Users` fallback, it creates a dangerous authentication bypass.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can generic `LDAPS (TCP/636)` validate user accounts for `EAP-TLS` (`CAP`) and `PEAP-GTC`, yet completely fail `PEAP-MSCHAPv2`?',
          a: '`MSCHAPv2` requires a challenge-response verification computed against the user’s unsalted `MD4` NT password hash over Microsoft Netlogon/Winbind RPC (`AD Join`). Standard `LDAPS` binds only accept plaintext passwords (`Simple Bind`) and never expose raw password hashes for MSCHAPv2 challenge validation.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should an ISE administrator import ONLY specific NAC-relevant security groups into ISE Active Directory settings rather than clicking `Select All` on a 50,000-group enterprise forest?',
          a: 'Importing tens of thousands of distribution lists and nested non-NAC groups bloats the Oracle policy database, slows PAN-to-PSN replication, and increases memory/query latency during every `AD Group` evaluation in Authorization rules.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Multi-Store Identity Source Sequences & AD Diagnostic Health',
        objectives: [
          'Verify DNS SRV, NTP, and Kerberos TGT health via ISE `AD Diagnostic Tool`.',
          'Test strict `Break on User Not Found` vs `Invalid Password` fall-through behavior.'
        ],
        steps: [
          'Verify `_kerberos._tcp` and `_ldap._tcp` DNS SRV records from PSN CLI (`nslookup -type=srv`).',
          'Import only targeted NAC security groups (`Corp_Laptops`, `NetOps_Admins`) under ISE `Active Directory > Groups` and run `Test User` diagnostics.',
          'Build a two-store `Identity Source Sequence` (`AD_CORP` -> `Internal_Users`), verify non-existent test users fall through while bad AD passwords stop immediately at Store 1.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco ISE 3.4 Release Notes',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/release_notes/b_ise_34_RN.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring Local Authentication Using LDAP (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_local_authentication_using_LDAP.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 20. nac-access-switch-radius-scale-tuning
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    aaaSub,
    {
      id: 'nac-access-switch-radius-scale-tuning',
      title: 'Access Switch & WLC AAA Scale Tuning: Reauth Storms, Interface Templates, Throttle & CoPP',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent campus-wide authentication meltdowns during building power recovery or synchronized timer bursts by tuning IOS-XE `radius-server throttle`, staggered reauth jitter, `IBNS 2.0` interface templates, and Catalyst 9000 CoPP punt queues.',
      tags: ['AAA Scale', 'Reauth Storm', 'radius-server throttle', 'Interface Templates', 'CoPP', 'IBNS 2.0', 'Catalyst 9300', 'Storm Control'],
      overview:
        'A Cisco ISE cluster sized for normal `200 TPS` daily traffic can be brought to its knees in 10 seconds when an IDF closet loses building power and `800` ports reboot simultaneously—or when an `authentication timer reauthenticate 3600` policy synchronizes 5,000 endpoints onto the exact same hourly second! Engineering access-switch survivability at scale requires tuning `radius-server throttle` queues, eliminating redundant periodic reauth timers in favor of `CoA` + `Session Resumption`, standardizing `source template` deployment, and auditing Catalyst 9000 `system-cpp-police-dot1x` / `aaa` Control Plane Policing queues.',
      keyConcepts: [
        {
          term: 'Post-Power-Outage `Thundering Herd` & `radius-server throttle`',
          detail:
            'When an 8-switch C9300 stack (`384` ports) powers up at once, 384 devices fire `EAPoL-Start` + `MAB` within 2 seconds—each launching 8–12 EAP-TLS packets (`~4,000` UDP packets!). Configuring `radius-server throttle access <inflight>` (e.g., `50–100`) and `throttle accounting` caps concurrent inflight UDP transactions per PSN so the PSN UDP receive socket (`net.core.rmem_max`) does not overflow and drop half-completed EAP sessions.'
        },
        {
          term: 'Synchronized Reauthentication Storms vs Event-Driven `CoA` + Jitter',
          detail:
            'Setting fixed `authentication timer reauthenticate 3600` without jitter causes thousands of endpoints that booted together during a power restoration to re-authenticate in lockstep every hour! Cisco recommends longer session timeouts (`8–24h` via RADIUS `Session-Timeout` with ISE `reauth` or `EAP-TLS Session Resumption`) plus CoA for real policy/posture shifts rather than aggressive 15–60 minute reauth hammering.'
        },
        {
          term: 'IBNS 2.0 `source template` Hygiene (`1,000+` Ports Without Config Drift)',
          detail:
            'Repeating 18 lines of C3PL/IBNS 2.0 CLI across 48 interfaces per switch bloats NVRAM, slows `show running-config`, and invites manual drift. IOS-XE `template CORP_EDGE_DOT1X` + `source template CORP_EDGE_DOT1X` compresses port configs to 2 lines and propagates template updates atomically across every access port.'
        },
        {
          term: 'Catalyst 9000 CoPP (`system-cpp-police-dot1x` & `aaa`) Punt Protection',
          detail:
            'Every `EAPoL` (`0x888E`) and `RADIUS` control packet hitting a Catalyst 9300/9500 is punted from UADP ASIC to IOSd CPU via Control Plane Policing (`show platform hardware fed switch active qos queue stats internal cpu policer`). Unbounded EAPoL floods from malfunctioning NICs or rogue tools hit `system-cpp-police-dot1x` rate limits—always monitor `Dot1x`/`AAA` hardware policer drops during storms.'
        },
        {
          term: 'Accounting Queue Separation (`suppress` & `deadtime` Isolation)',
          detail:
            'During an outage, stalled RADIUS accounting retries (`Start/Stop`) can fill IOS-XE internal AAA process buffers if `aaa accounting` points to dead servers; pairing `automate-tester` + `deadtime 5` + `load-balance method least-outstanding` shifts accounting away from failed PSNs immediately.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Walk through what happens when a 10-story headquarters experiences a brief UPS transfer and 4,000 ports + 300 APs drop and reconnect at `T=0`: (1) Catalyst switches throttle concurrent outbound transactions cleanly via `radius-server throttle access 50` and spread retries across regional PSNs via `least-outstanding batch-size 25`, (2) ISE PSNs rely on `EAP-TLS Session Resumption` + local `AD/OCSP` caches so CPU stays well under `60%`, and (3) `8–24h` reauth windows + `CoA` eliminate hourly synchronized follow-up storms.',
        'Preconditions: Benchmark `show platform hardware fed switch active qos queue stats internal cpu policer` baselines on representative Catalyst 9300/9500 hardware; standardize `template` definitions across Catalyst Center / Ansible golden configs; verify `Session-Timeout` (`>= 28800s` = `8h`) + `Termination-Action = RADIUS-Request` on ISE Authorization Profiles.',
        'Platform Limits: Catalyst 9300 `system-cpp-police-dot1x` enforces platform-default packets-per-second CPU punt caps (typically hundreds to ~1,000+ pps per stack); lowering `dot1x timeout tx-period` below `5s` or `supp-timeout` below `5s` amplifies retry bursts exponentially during CPU-bound storms—making `tx-period 7–10s` and `supp-timeout 10s` the safer high-scale sweet spot.',
        'Operational Risk Warning: Disabling `CoPP` (`no service-policy input system-cpp-policy`) or setting `Session-Timeout = 300` (`5 minutes`) globally across `20,000` endpoints causes continuous 100% control-plane CPU saturation on both Catalyst switches and ISE PSNs—effectively creating a self-inflicted DoS attack.',
        'Deterministic Rollback: Keep `template` edits versioned in Git/Catalyst Center; if overly tight `radius-server throttle access` (`e.g., 10`) slows legitimate 8-switch stack onboarding or aggressive `Session-Timeout` floods PSNs, restore `throttle access 50` (or remove throttle override) and extend `Session-Timeout` in the ISE Authorization Profile to `28800–43200s`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 High-Scale RADIUS Throttle, CoPP Check & Source Template',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === 1. Cap Per-Server Inflight Burst & Enable Least-Outstanding Pinning ===
radius-server throttle access 50
radius-server throttle accounting 50
radius-server dead-criteria time 5 tries 3
!
aaa group server radius ISE_PROD_GRP
 server name ISE-PSN-DC1
 server name ISE-PSN-DC2
 load-balance method least-outstanding batch-size 25
 deadtime 5
!
! === 2. Atomic Interface Template Deployment Across 384+ Stack Ports ===
template ACCESS_HIGH_SCALE
 switchport mode access
 switchport access vlan 110
 switchport voice vlan 210
 spanning-tree portfast
 access-session host-mode multi-auth
 access-session port-control auto
 access-session closed
 dot1x pae authenticator
 dot1x timeout tx-period 10
 dot1x timeout supp-timeout 10
 service-policy type control subscriber PM_CAMPUS_IBNS2
!
interface range GigabitEthernet1/0/1 - 48
 source template ACCESS_HIGH_SCALE
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-STK1# show template interface binding
! Template Name      Interface Range
! ACCESS_HIGH_SCALE  Gi1/0/1 - Gi1/0/48`
        },
        {
          title: 'Catalyst 9000 CoPP Dot1x/AAA Punt & RADIUS Queue Telemetry Verification',
          platform: 'Cisco IOS-XE 17.15 Hardware & AAA CLI',
          code: `show platform hardware fed switch active qos queue stats internal cpu policer | include DOT1X|AAA|RADIUS
show radius statistics
show access-session summary
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-STK1# show platform hardware fed switch active qos queue stats internal cpu policer | include Dot1x|AAA
!  Dot1x Auth          2000       0          184290          0        (0 hardware drops)
!  AAA                 2000       0           94112          0        (0 hardware drops)
!
! C9300-STK1# show radius statistics
!                                    Auth.      Acct.       Both
! Maximum in-flight requests:           50         50
! Current in-flight requests:           12          3
! Throttled transactions:               18          0  (Protected PSN UDP buffer during burst)
! Timeouts / Retransmits:                0          0`
        }
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active qos queue stats internal cpu policer` confirms `0` hardware drops on `Dot1x Auth` and `AAA` punt queues, while `show radius statistics` verifies `radius-server throttle access 50` buffered `18` excess burst requests cleanly (`0` PSN timeouts).',
      comparisonTable: {
        title: 'Access Switch AAA Scale Bottlenecks & Deterministic Mitigations',
        headers: ['Scale Bottleneck', 'Root Trigger Mechanism', 'Telemetry Signature', 'Engineering Mitigation'],
        rows: [
          ['Power-Recovery Auth Storm', '384+ ports firing EAP-TLS simultaneously', 'ISE PSN UDP drops / `Timeouts` climb', '`radius-server throttle access 50` + `least-outstanding`'],
          ['Hourly Reauth Lockstep', 'Short fixed `Session-Timeout` (`3600s`)', 'Periodic CPU spikes on exact :00 minute mark', 'Set `Session-Timeout 8–24h` + `EAP-TLS Session Resume` + `CoA`'],
          ['Malfunctioning Supplicant Flood', 'Broken NIC sends `EAPoL-Start` loop (`>2000 pps`)', 'Hardware drops in `Dot1x Auth` CoPP policer', 'Identify noisy port via `show dot1x` + `err-disable`/shutdown'],
          ['CLI Config Bloat across 2,000 ports', 'Inline 18-line IBNS 2.0 per port', 'Slow config sync & human drift', 'Standardize `template` + `source template`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After a building power restoration, half the laptops on a 4-switch Catalyst 9300 stack time out into Critical Auth or MAB even though ISE PSNs are reachable',
          causes: [
            'Unthrottled burst sent hundreds of simultaneous EAP-TLS transactions plus retries, overflowing PSN UDP socket receive buffers or hitting `tx-period 2` / `supp-timeout 2` overly aggressive timers.',
            'Or `dot1x` CoPP policer on the stack master dropped `EAPoL` bursts.'
          ],
          resolution: [
            'Enable `radius-server throttle access 50`, raise `tx-period` / `supp-timeout` to `10s`, verify `least-outstanding` distributes across multiple PSNs, and check `cpu policer` stats.'
          ]
        },
        {
          symptom:
            'ISE PSN CPU spikes identically at `09:00`, `10:00`, and `11:00` every day causing transient `slow AD response` warnings',
          causes: [
            'All workstations booted at `08:00` and received an identical `3600s` (`1h`) RADIUS `Session-Timeout` with full reauthentication and disabled TLS Session Resumption.'
          ],
          resolution: [
            'Increase ISE `Session-Timeout` (`Reauthentication` timer) to `28800–86400` seconds (`8–24h`), rely on `CoA` for dynamic posture/security changes, and enable `EAP-TLS Session Resumption`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does `radius-server throttle access 50` protect an ISE PSN during a post-power-outage campus boot storm without dropping endpoints?',
          a: 'Instead of blasting 384+ simultaneous `Access-Request` streams into the PSN UDP socket buffer at once (causing tail drops and cascading 5-second retries), `throttle access 50` queues excess outbound transactions cleanly inside IOS-XE and releases new EAP requests as inflight transactions complete—keeping PSN CPU and UDP sockets stable.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can setting a short 30-minute `Session-Timeout` on `802.1X` profiles actually degrade campus stability compared to an `8–24 hour` timeout paired with `CoA`?',
          a: 'Endpoints that power on together after a morning arrival or power outage share identical countdown clocks, triggering synchronized hourly authentication storms that spike PSN, AD, and OCSP CPUs simultaneously. Long `8–24h` timers paired with `EAP-TLS Session Resumption` and event-driven `CoA` keep security dynamic with minimal steady-state churn.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prove on a Catalyst 9300 whether missing `EAPoL` responses are caused by an endpoint NIC bug vs Catalyst hardware Control Plane Policing (`CoPP`) dropping frames before `IOSd` sees them?',
          a: 'Inspect `show platform hardware fed switch active qos queue stats internal cpu policer | include Dot1x|AAA`. Rising hardware `Dropped` counters on the `Dot1x Auth` queue prove the UADP ASIC CoPP policer clipped an `EAPoL` flood before reaching the switch software `dot1x` process.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is deploying `IBNS 2.0` via `source template` operationally superior to pasting 20 lines of C3PL configuration directly onto every access interface?',
          a: 'Interface templates shrink per-port running-config footprints by ~85%, prevent accidental syntax drift between closets, and allow pushing a timer, `host-mode`, or `service-policy` change atomically to hundreds of interfaces by editing one template definition.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Tune Catalyst 9300 High-Scale RADIUS Throttling, Templates & CoPP Verification',
        objectives: [
          'Deploy `source template` IBNS 2.0 configuration across switchport ranges cleanly.',
          'Validate `radius-server throttle` and `cpu policer` counters under multi-port bounce.'
        ],
        steps: [
          'Configure `radius-server throttle access 50`, `throttle accounting 50`, and `ACCESS_HIGH_SCALE` template applied via `source template`.',
          'Trigger simultaneous port re-authentication across a multi-port range (`clear access-session interface range ...`) and inspect `show radius statistics` for `Throttled transactions` and `Current in-flight requests`.',
          'Confirm `show platform hardware fed switch active qos queue stats internal cpu policer` reports zero unexpected `Dot1x Auth` / `AAA` drops.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring RADIUS Server Load Balancing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/radius_server_load_balancing.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring IEEE 802.1x Port-Based Authentication (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        }
      ]
    },
    3
  );
})();
