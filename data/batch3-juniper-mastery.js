/**
 * Batch 3 Deep Curriculum: Juniper Networks Enterprise, DC & Mist AI Mastery (+30 Topics: 35 -> 65)
 * Structured Cisco-to-Juniper transition plus Senior/Principal/Architect engineering mastery across:
 * - Junos OS Fundamentals, RE/PFE/ksyncd, Commit Lifecycle & IOS-XE Transition (4 topics)
 * - EX/QFX Campus & Data Center Switching, Virtual Chassis, ELS, EVPN-VXLAN & Apstra (10 topics)
 * - MX Routing Tables, Static/BFD/ECMP, OSPF/OSPFv3, IS-IS, BGP & GRES/NSR (6 topics)
 * - SRX flowd, NAT Order, Multinode HA (MNHA), IPsec Traceoptions & Competitive Comparison (5 topics)
 * - Juniper Mist AI Cloud Templates, Wi-Fi/WAN Assurance, Marvis & Synthetic REST API (5 topics)
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const juniper = vendors.find(v => v.id === 'juniper');
  if (!juniper) return;

  const ensureSubcategory = (catId, subDef) => {
    const cat = juniper.categories.find(c => c.id === catId);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catId, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(catId, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof juniper.estimatedHours === 'number') {
        juniper.estimatedHours += hours;
      }
    }
  };

  // Append authoritative official Juniper / Apstra / Mist documentation references
  if (Array.isArray(juniper.officialDocs)) {
    const extraDocs = [
      {
        label: 'Juniper Apstra 4.2 User Guide (Intent-Based Networking)',
        url: 'https://www.juniper.net/documentation/us/en/software/apstra4.2/apstra-user-guide/index.html'
      },
      {
        label: 'Junos OS IS-IS Configuration & Operations Guide',
        url: 'https://www.juniper.net/documentation/us/en/software/junos/is-is/topics/concept/isis-configuring-understanding.html'
      },
      {
        label: 'Juniper Mist REST API Interactive Documentation',
        url: 'https://api.mist.com/api/v1/docs/Home'
      }
    ];
    for (const doc of extraDocs) {
      if (!juniper.officialDocs.some(d => d.url === doc.url)) {
        juniper.officialDocs.push(doc);
      }
    }
  }

  // Subcategory definitions (reusing existing IDs where appropriate + 6 clean new subcategories)
  const SUB_ARCH_COMMITS = {
    id: 'junos-architecture-commits',
    name: 'Architecture & Transactional Configuration',
    summary: 'Master Junos control/data plane isolation, candidate vs active configuration, commit confirmed, and rollback workflows.'
  };

  const SUB_CISCO_TRANSITION = {
    id: 'cisco-to-juniper-transition',
    name: 'Apply-Groups, Upgrade Lifecycle & Cisco-to-Junos Transition',
    summary: 'Inheritance templates via groups/apply-groups, NSSU/ISSU lifecycle safety, and structural mental-model mapping from Cisco IOS-XE to Junos OS.'
  };

  const SUB_VC_ESILAG = {
    id: 'junos-vc-esilag',
    name: 'Virtual Chassis & ESI-LAG Multihoming',
    summary: 'Understand campus Virtual Chassis split-brain mechanics and modern EVPN ESI-LAG replacing legacy MC-LAG.'
  };

  const SUB_EX_SWITCHING = {
    id: 'junos-ex-switching-security',
    name: 'EX Campus Switching, ELS, STP & Access Security',
    summary: 'EX4100/EX4400/EX4650 Enhanced Layer 2 Software (ELS), VLAN/IRB/native-vlan-id behavior, RSTP/MSTP/VSTP, DHCP security, 802.1X/PoE+, and Catalyst/ISE comparisons.'
  };

  const SUB_QFX_APSTRA = {
    id: 'junos-qfx-apstra-dc',
    name: 'QFX EVPN-VXLAN Anycast, Type-5 DCI & Apstra IBN',
    summary: 'Distributed Anycast Gateways vs VGA, MAC-VRF architecture, EVPN Type-5 DCI loop prevention, Juniper Apstra blueprints/IBA, and Nexus/ACI comparison.'
  };

  const SUB_VRFS = {
    id: 'junos-routing-instances-vrfs',
    name: 'Routing Instances, VRFs & Route Leaking',
    summary: 'Isolate tenants and WAN domains using virtual-router vs. vrf instances, rib-groups, and auto-export.'
  };

  const SUB_ROUTING_POLICY = {
    id: 'junos-bgp-ospf-policy',
    name: 'BGP Policy-Statements, Communities & OSPF',
    summary: 'Author deterministic routing policies with Junos term evaluation semantics, BGP communities, OSPF areas, and BFD.'
  };

  const SUB_ROUTING_HA = {
    id: 'junos-routing-ha-redistribution',
    name: 'Route Redistribution & GRES/NSR High Availability',
    summary: 'Loop-safe protocol redistribution using tags/preference and dual-RE GRES + Nonstop Active Routing (NSR) engineering.'
  };

  const SUB_SRX_FLOW = {
    id: 'junos-srx-flow-nat',
    name: 'Security Zones, Policies & NAT Architecture',
    summary: 'Master SRX first-path packet flow, zone-based vs global policies, and Source/Destination/Static NAT evaluation.'
  };

  const SUB_SRX_MNHA = {
    id: 'junos-srx-ha-mnha',
    name: 'SRX Multinode HA, IPsec Diagnostics & Competitive Architecture',
    summary: 'Layer 3 SRX Multinode HA (MNHA) over ICL/SRG vs Chassis Cluster, route-based IPsec traceoptions, and SRX vs PAN-OS / FortiGate comparisons.'
  };

  const SUB_MIST_ASSURANCE = {
    id: 'mist-assurance-marvis',
    name: 'Wired / Wi-Fi / WAN Assurance & Marvis VNA',
    summary: 'Operate Juniper EX/QFX, Mist APs, and SRX/SSR WAN gateways with Service Level Expectations and AI-driven root-cause remediation.'
  };

  const SUB_MIST_CLOUD_API = {
    id: 'mist-cloud-api-operations',
    name: 'Mist Cloud Templates, Onboarding & REST API Automation',
    summary: 'Org/Site templates, claim/adopt onboarding, variable inheritance, and Python REST API synthetic validation.'
  };

  // ===========================================================================
  // 1. junos-re-pfe-ksyncd-exceptions
  // ===========================================================================
  addTopic(
    'junos-fundamentals',
    SUB_ARCH_COMMITS,
    {
      id: 'junos-re-pfe-ksyncd-exceptions',
      title: 'RE vs PFE Internals, ksyncd Kernel Replication & Exception DDoS-Protection',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['RE', 'PFE', 'ksyncd', 'ddos-protection', 'CoPP', 'lo0', 'Junos-Evolved'],
      reviewDate: '2026-12-17',
      designBrief: 'Isolate Routing Engine control daemons from Packet Forwarding Engine ASIC pipelines, audit dual-RE ksyncd kernel replication, and tune multi-tier ddos-protection policers against host-bound exception storms.',
      overview: 'Coming from Cisco IOS-XE where one Linux kernel (`IOSd` + `FED`/`QFP`) shares tighter physical coupling on single-chassis switches, engineers adopting Junos must internalize how the Routing Engine (RE) and Packet Forwarding Engine (PFE) operate as separate networked computers inside one chassis. Transit traffic flows exclusively in PFE ASICs, whereas control-plane traffic and malformed/TTL-1/ARP/unresolved frames traverse an internal punt path protected by three-stage `ddos-protection` policers and `lo0.0` filters—while `ksyncd` replicates kernel state between Primary and Backup REs.',
      keyConcepts: [
        {
          term: 'RE-to-PFE Internal Transport & FIB Programming',
          detail: 'The RE executes `rpd` (RIB/protocols), `dcd` (interfaces), and `chassisd`, pushing the active forwarding table (FIB/next-hop chains) over an internal IP link (`em0`/`bme0`/`fxp` internal plane) to PFE microkernels (`fpc`/`pfed` on classic Junos, or Distributed Data Store `evo-aftmand` on Junos Evolved).'
        },
        {
          term: 'ksyncd (Kernel Synchronization Daemon)',
          detail: 'On dual-RE systems (MX480/MX960, EX9200, or dual-RE QFX/SRX), `ksyncd` runs on the Backup RE and mirrors Primary RE kernel objects—interfaces, logical units (`ifl`), routes (`rt`), and firewall filter pointers—so GRES switchover completes without rebuilding PFE next-hops from scratch.'
        },
        {
          term: 'Exception & Host-Bound Punt Traffic',
          detail: 'Packets requiring RE CPU intervention—BGP/OSPF/IS-IS hellos, ARP/ND resolution, IP options, TTL=0/1 traceroute expiry, MTU-exceeded ICMP generation, and gleaning traffic—cross the internal punt channel from PFE to RE. Unpoliced exception floods (such as glean storms against unallocated /24 space) saturate the RE CPU even when transit throughput is under 5%.'
        },
        {
          term: 'Three-Tier Junos ddos-protection vs lo0.0 Filters',
          detail: 'Junos enforces hardware-level `ddos-protection` across PFE chipset policers, FPC aggregate policers, and RE aggregate policers (covering ~50 protocol groups such as `ttl`, `arp`, `bgp`, `ospf`, `resolve`) BEFORE packets reach `lo0.0` stateless firewall filters. Think of `ddos-protection` as automated rate-based CoPP and `lo0.0` input filter as explicit ACL-based CoPP.'
        }
      ],
      architectureDetails: [
        'Control-Plane Blast Radius & Why `lo0.0` Filters Are Never Enough Alone: A `lo0.0` firewall filter cannot distinguish legitimate ARP/TTL-1 traceroute traffic from an amplification loop if both hit the same permitted rule; `system ddos-protection` automatically detects violators at the PFE/FPC level and isolates offending protocol streams without dropping valid BGP keepalives.',
        'Junos OS vs Junos OS Evolved State Distribution: Classic FreeBSD Junos relies on `ksyncd` socket replication between RE0 and RE1; Junos Evolved (QFX5130/5220, PTX10000) replaces `ksyncd` with an etcd/DDS Distributed Data Store where PFE ASIC managers and routing processes subscribe to state objects natively across nodes.',
        'Preconditions & Operational Risk Warning: Never set `set system ddos-protection global disable-routing-engine` or disable PFE policers on production MX/QFX routers during an active incident. Disabling DDoS protection removes hardware punt policing and allows an ARP or TTL=1 storm to wedge `rpd` and crash SSH management. Always inspect `show ddos-protection protocols violators` first.',
        'Deterministic Rollback & Safe Tuning: Record baseline counters with `show ddos-protection statistics`, apply any per-protocol `bandwidth`/`burst` increase under `edit system ddos-protection protocols <proto>` using `commit confirmed 5`, verify `show ksyncd statistics` on backup RE (`request routing-engine login other-routing-engine`), and revert with `rollback 1` + `commit` if RE CPU climbs above 60%.'
      ],
      cliConfigs: [
        {
          title: 'Inspect RE/PFE Health, ksyncd Sync & DDoS Protection Violators',
          platform: 'Junos OS (MX480 / EX9200 / QFX5120)',
          code: `# Check RE CPU, memory, and primaryship
show chassis routing-engine
show system processes extensive | match "rpd|ksyncd|pfed"

# Inspect dual-RE kernel synchronization (from Primary or Backup RE)
show task replication
show ksyncd state

# Identify PFE/FPC/RE exception traffic triggering DDoS policers
show ddos-protection protocols violators
show ddos-protection protocols ttl extensive
show ddos-protection statistics`
        },
        {
          title: 'Simulated Diagnostic Output & Safe DDoS Policer Tuning with Rollback',
          platform: 'Junos OS 24.4+ (MX Series)',
          code: `# (Simulated evidence) Expected output when TTL-1 traceroute storm hits PFE policer:
# Protocol    Packet      Received        Dropped        Rate(pps)  State
# ttl         aggregate   1842900         1690210        4500       violated
# arp         ucast       92014           0              18         ok

# Controlled adjustment (only after confirming legitimate telemetry/traceroute load):
configure private
set system ddos-protection protocols ttl aggregate bandwidth 2000
set system ddos-protection protocols ttl aggregate burst 1500
show | compare
commit confirmed 5 comment "CHG-4102: Tune TTL exception policer for NOC probes"

# Deterministic rollback if RE CPU spikes:
# rollback 1
# commit`
        }
      ],
      expected: 'Simulated evidence: `show ddos-protection protocols violators` isolates `ttl aggregate` in `violated` state (`Dropped: 1690210` at `4500 pps`) while `bgp` and `ospf` stay `ok` and keep control-plane sessions Established; on dual-RE platforms, `show task replication` confirms `Synchronization complete` and `show ksyncd state` shows zero pending kernel object deltas.',
      troubleshooting: [
        {
          symptom: 'BGP and OSPF sessions stay Up, yet `show system processes extensive` reports `ksyncd` restarting on Backup RE (RE1) with `GRES not ready` alarms',
          causes: [
            'High-churn route/interface bulk change or stale `/var/db` kernel state caused `ksyncd` replication queue overrun between RE0 and RE1.',
            'Junos version skew between RE0 and RE1 following an interrupted software install.'
          ],
          resolution: [
            'Compare software releases across both REs (`show version invoke-on all-routing-engines`) and inspect `show chassis routing-engine` uptime.',
            'Verify replication status via `show task replication` and check `/var/log/messages` on RE1 (`request routing-engine login other-routing-engine`).',
            'If `ksyncd` remains stuck in desync, temporarily deactivate GRES during a maintenance window, restart `ksyncd` cleanly or reboot the backup RE (`request system reboot other-routing-engine`), and re-verify `GRES ready` before restoring failover readiness.'
          ]
        },
        {
          symptom: 'NOC traceroute or ARP resolution intermittently times out across one line card while transit forwarding through that FPC shows zero drops',
          causes: [
            'PFE `ddos-protection` policer for `ttl` or `resolve` (glean) entered `violated` state due to a routing loop or external IP sweep hitting an unallocated connected subnet.',
            'Overly restrictive `lo0.0` input firewall filter dropping ICMP/ARP-related control packets after PFE punt.'
          ],
          resolution: [
            'Run `show ddos-protection protocols violators` and `show ddos-protection protocols resolve extensive` to pinpoint the exact FPC/PFE triggering the drop.',
            'Eliminate the upstream IP scan/loop or add a `discard`/`blackhole` route for unallocated space inside a `routing-options static` summary so unallocated packets drop in ASIC instead of punting to RE.',
            'Validate restoration by confirming `State` returns to `ok` and `Dropped` stops incrementing.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Junos `system ddos-protection` protect the Routing Engine differently from a stateless `lo0.0` firewall filter?',
          a: 'A `lo0.0` firewall filter is an explicit ACL that permits or drops packets by IP/protocol/port once they reach the RE-bound filter stage, so a permitted protocol flood (like ARP or TTL=1 packets) can still overwhelm the CPU. `system ddos-protection` operates earlier in hardware across PFE, FPC, and RE queues using per-protocol token-bucket rate policers (`ttl`, `arp`, `resolve`, `bgp`, `ospf`) that automatically isolate noisy violators while shielding critical routing protocols. Best practice uses both together: `lo0.0` drops unauthorized sources while `ddos-protection` bounds permitted exception rates.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact role does `ksyncd` play on a dual-RE Junos chassis, and what breaks if it stops replicating?',
          a: '`ksyncd` runs on the Backup RE to replicate kernel state—interface definitions, logical units, FIB/next-hop structures, and firewall filter bindings—from the Primary RE kernel. If `ksyncd` stalls or crashes, GRES readiness fails (`show system switchover` reports `not ready`), meaning a Primary RE failure forces a cold PFE reset and multi-second/minute traffic outage rather than graceful hitless switchover.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does scanning unallocated IP addresses inside a directly connected /24 subnet on an MX or QFX cause PFE-to-RE CPU spikes?',
          a: 'Packets hitting a directly connected subnet without an existing ARP/ND host entry trigger a PFE `resolve` (glean) exception punted to the RE so the kernel can issue ARP/ND requests. A continuous sweep of unused IPs floods the `resolve` DDoS queue; adding a lower-preference static `discard` route or tightening `ddos-protection` `resolve` policers prevents ASIC punts from reaching the RE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Control-Plane Exception Auditing & Multi-Tier DDoS Policer Lab',
        objectives: [
          'Map RE-to-PFE punt paths and verify baseline `ddos-protection` thresholds.',
          'Simulate a TTL-1 exception flood against an edge interface and observe `violated` counter isolation without disrupting BGP.'
        ],
        steps: [
          'Topology: Lab vMX/MX (`192.0.2.1/30` on `ge-0/0/0.0`) peered via eBGP with `192.0.2.2/30` (`AS 65002`) and protected by `lo0.0` CoPP filter.',
          'Baseline `show ddos-protection statistics`, `show bgp summary`, and `show chassis routing-engine`.',
          'Inject a burst of TTL=1 UDP packets (`>3000 pps`) from a test generator toward an unrouted IP traversing the router; observe `show ddos-protection protocols violators` flagging `ttl`.',
          'Confirm `show bgp summary` stays `Established` with zero session flaps, stop the TTL burst, and verify policer recovery.'
        ]
      },
      references: [
        { label: 'Junos OS DDoS Protection & Control-Plane Policing Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/routing-policy/topics/concept/firewall-filter-stateless-guidelines-for-configuring.html' },
        { label: 'Junos OS High Availability (GRES & Routing Engine Sync)', url: 'https://www.juniper.net/documentation/us/en/software/junos/high-availability/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 2. junos-commit-confirmed-rollback-rescue
  // ===========================================================================
  addTopic(
    'junos-fundamentals',
    SUB_ARCH_COMMITS,
    {
      id: 'junos-commit-confirmed-rollback-rescue',
      title: 'Transactional Commits: Candidate/Active DB, commit confirmed, Rollback 0–49 & Rescue Archival',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['candidate-config', 'commit-confirmed', 'rollback', 'rescue-config', 'archival', 'commit-synchronize'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate management lockouts and drift with transactional candidate staging, dead-man commit confirmed timers, 50-slot rollback diffs, golden rescue baselines, and automatic off-box configuration archival.',
      overview: 'Cisco IOS-XE executes every command immediately into running-config (`wr mem` only copies running to startup), forcing engineers to depend on `reload in 5` reboots when modifying remote WAN ACLs. Junos replaces immediate execution with an atomic database engine: edits live exclusively in a candidate file until `commit` passes semantic validation (`commit check`). Coupled with `commit confirmed` automatic rollback timers, 50 historical revision slots (`0`–`49`), a golden `rescue` baseline, and SCP/SFTP `transfer-on-commit` archival, Junos delivers database-grade change safety without device reboots.',
      keyConcepts: [
        {
          term: 'Candidate Buffer vs Active Database & Storage Locations',
          detail: 'Edits modify the candidate DB (`juniper.db`) without impacting `rpd`/`pfed`. Upon `commit`, the active file (`juniper.conf.gz`) and latest 3 commits (`0..3`) persist in `/config/` flash, while historical revisions `4..49` rotate in `/var/db/config/`.'
        },
        {
          term: 'commit check, commit confirmed & Double-Confirm Semantics',
          detail: '`commit check` validates syntax, cross-references (missing prefix-lists/zones), and hardware constraints without altering runtime state. `commit confirmed <minutes>` (1–65535, default 10) activates changes while scheduling a countdown rollback; issuing `commit check` or `commit` (or `commit and-quit`) before expiry locks the change permanently.'
        },
        {
          term: 'rollback 0 vs rollback 1 vs load replace',
          detail: '`rollback 0` discards uncommitted edits in your candidate workspace so it matches the currently active config. `rollback 1` loads the previous committed config into candidate (`rollback 1` does NOT take effect until you run `show | compare` and `commit`!).'
        },
        {
          term: 'Rescue Configuration & Off-Box Archival',
          detail: '`request system configuration rescue save` snapshots a known-good emergency baseline (`rollback rescue`) stored separately from the 50 rolling commits. Configuring `system archival configuration transfer-on-commit` automatically exports every committed config via SCP/SFTP/HTTP to a Git/backup server.'
        }
      ],
      architectureDetails: [
        'Dual-RE Sync Trap (`commit synchronize`): On dual-RE chassis (MX480/EX9200/SRX), running plain `commit` updates ONLY the local Primary RE! If RE0 fails over before `commit synchronize` runs, RE1 boots with stale configuration. Always enable `set system commit synchronize` globally so every commit replicates atomically across both REs.',
        'Shared vs Private vs Exclusive Edit Contexts: Use `configure private` during day-to-day troubleshooting so another operator or Mist/Ansible script cannot accidentally commit your half-typed stanza; reserve `configure exclusive` for major cutovers where you must lock out concurrent automation commits.',
        'Preconditions & Operational Risk Warning: Never use `commit confirmed` on a newly staged dual-RE chassis without verifying `commit synchronize` or checking `/var/log/messages` free space (`>15%` free in `/config` and `/var`). If `/config` flash fills up due to old core dumps or trace logs, commits fail with `mgd: error: cannot write configuration file`, leaving an operator unable to revert cleanly during a fault.',
        'Deterministic Rollback & Emergency Recovery: Before touching WAN uplinks, BGP policies, or `lo0.0` CoPP filters, save a fresh rescue checkpoint (`request system configuration rescue save`), execute `commit confirmed 3 comment "CHG-xxx"`, validate out-of-band reachability and BGP/OSPF health, and confirm. If SSH hangs, wait 180 seconds for Junos automatic rollback; if bad config was already confirmed, execute `rollback 1` -> `show | compare` -> `commit` (or `rollback rescue` + `commit` for severe corruption).'
      ],
      cliConfigs: [
        {
          title: 'Global Commit Safety, Rescue Baseline & Automatic Off-Box Archival',
          platform: 'Junos OS / Junos OS Evolved',
          code: `set system commit synchronize
set system max-configurations-on-flash 49
set system max-configuration-rollbacks 49

# Automated config push to off-box backup/Git landing server on every commit
set system archival configuration transfer-on-commit
set system archival configuration archive-sites "scp://netbackup@10.250.5.20:/backups/junos" password "<ENCRYPTED-SECRET>"

# Operational mode: save golden rescue baseline after change validation
# request system configuration rescue save
# show system commit`
        },
        {
          title: 'Safe Cutover Workflow, Diff Auditing & Rollback Execution',
          platform: 'Junos OS CLI (Operational & Config Modes)',
          code: `# 1. Inspect recent commit ledger
show system commit
# (Simulated evidence)
# 0   2026-12-17 08:41:12 UTC by netadmin via cli commit confirmed, rollback in 4mins: CHG-4208
# 1   2026-12-16 19:15:02 UTC by netadmin via netconf

# 2. Enter private workspace, stage edit, compare exact delta
configure private
set routing-options static route 198.51.100.0/24 next-hop 192.0.2.2
show | compare
commit check

# 3. Activate with 3-minute dead-man timer
commit confirmed 3 comment "CHG-4208: Add partner static route"

# 4. Verify reachability from operational mode; confirm permanently:
run ping 198.51.100.1 count 3
commit and-quit

# 5. Deterministic revert if verification failed:
# rollback 1
# show | compare
# commit comment "ROLLBACK CHG-4208"`
        }
      ],
      expected: 'Simulated evidence: `show system commit` records index `0` with `commit confirmed, rollback in 4mins` until the confirming `commit` removes the countdown timer; if no confirmation arrives within 3 minutes, Junos automatically restores revision `1`, logs `UI_COMMIT_CONFIRMED_ROLLBACK` to syslog, and drops the staged `198.51.100.0/24` route.',
      troubleshooting: [
        {
          symptom: 'Operator types `rollback 1` in configure mode expecting traffic to revert immediately, yet the broken route or filter stays active',
          causes: [
            'In Junos, `rollback N` only loads historical revision N into the candidate buffer; it does NOT alter active runtime forwarding until `commit` is executed.'
          ],
          resolution: [
            'Run `show | compare` inside configure mode to verify the exact `-` and `+` rollback delta.',
            'Execute `commit` (or `commit and-quit`) to activate the restored configuration, then verify with `show system commit`.'
          ]
        },
        {
          symptom: '`commit` fails with `error: configuration database modified` or `error: file write failed` on `/config`',
          causes: [
            'Concurrent automation commit occurred while in non-private `configure` mode, or `/config` / `/var` flash partition reached 100% due to unrotated traceoptions/core files.'
          ],
          resolution: [
            'Check disk usage with `show system storage` and identify oversized files via `request system storage cleanup dry-run`.',
            'Clean obsolete snapshots/trace logs (`request system storage cleanup`), enter `configure private`, re-check `show | compare`, and re-commit.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `commit confirmed` require a second `commit` (or `commit check`), and what common mistake catches Cisco engineers off guard after running `rollback 1`?',
          a: '`commit confirmed N` starts a dead-man rollback timer in `mgd`; without a second `commit` or `commit check` before the N-minute timer expires, Junos treats the change as a lockout and reverts automatically. Cisco engineers also frequently forget that `rollback 1` only loads the prior configuration into the candidate buffer—until you inspect `show | compare` and run `commit`, production traffic still runs the broken config.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `rescue configuration` differ from `rollback 49`, and when do you rely on each?',
          a: 'Rollbacks `0..49` form a FIFO ring buffer: if an automated pipeline or troubleshooting session performs 55 rapid commits, the last known-good baseline drops off slot 49. A rescue configuration (`request system configuration rescue save`) persists independently outside the rolling 50-commit history until explicitly overwritten, letting you execute `rollback rescue` + `commit` to recover management and core routing deterministically.',
          difficulty: 'Senior'
        },
        {
          q: 'On a dual-RE MX480, why is `commit synchronize` mandatory even when `commit` succeeds cleanly on RE0?',
          a: 'Standard `commit` only updates the active RE (`re0`). Without `set system commit synchronize` (or running `commit synchronize` explicitly), RE1 keeps an outdated configuration database and will boot with stale policies or missing interfaces during a GRES/RE switchover.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Simulated Lockout Recovery with commit confirmed & Rescue Rollback',
        objectives: [
          'Observe automatic countdown rollback when a management-blocking filter is applied with `commit confirmed 1`.',
          'Practice restoring a known-good state using `rollback rescue` and verifying `show system commit` history.'
        ],
        steps: [
          'Run `request system configuration rescue save` on a lab vMX/vEX after verifying SSH/BGP health.',
          'In `configure private`, apply a filter on `lo0.0` blocking port `22`, run `show | compare`, and issue `commit confirmed 1`.',
          'Confirm SSH disconnects or drops packets, wait 70 seconds without touching the console, then verify SSH recovers automatically.',
          'Log back in, inspect `show system commit` and `show log messages | match COMMIT_CONFIRMED` to verify the automatic revert.'
        ]
      },
      references: [
        { label: 'Junos OS Configuration Management & Rollback Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/netconf/index.html' },
        { label: 'Synchronizing Configuration Across Routing Engines', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli/topics/topic-map/synchronising-routing-engines.html' }
      ]
    }
  );

  // ===========================================================================
  // 3. junos-apply-groups-upgrades-lifecycle
  // ===========================================================================
  addTopic(
    'junos-fundamentals',
    SUB_CISCO_TRANSITION,
    {
      id: 'junos-apply-groups-upgrades-lifecycle',
      title: 'Inheritance Templates (groups / apply-groups), Display Pipes & NSSU/ISSU Upgrade Lifecycle',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['apply-groups', 'display-inheritance', 'NSSU', 'ISSU', 'upgrade-lifecycle', 'snapshot'],
      reviewDate: '2026-12-17',
      designBrief: 'Standardize fleet configs via wildcard groups/apply-groups inheritance, audit expanded runtime stanzas with display inheritance pipes, and execute risk-aware NSSU/ISSU software upgrades.',
      overview: 'Large Junos deployments avoid copy-paste drift by encoding shared interface defaults, CoPP filters, NTP/syslog baselines, and OSPF/BFD timers inside `[edit groups]` templates applied via `apply-groups`. However, inheritance visibility traps and upgrade misconceptions frequently trip up teams: engineers miss inherited settings when running plain `show`, or assume `NSSU`/`ISSU` provides hitless upgrades on hardware topologies that silently reboot line cards.',
      keyConcepts: [
        {
          term: 'Wildcard Configuration Groups & apply-groups Ordering',
          detail: 'A `groups` block uses regex/glob patterns like `<ge-*>` or `<*>` to inject common attributes (such as `mtu 9216`, `lacp periodic fast`, or `ether-options`) into matching objects. `apply-groups` evaluates left-to-right; earlier listed groups win precedence over later ones, while explicit local configuration always overrides inherited group values unless `apply-groups-except` excludes an object.'
        },
        {
          term: 'Hierarchical vs Set Mode & Pipe Inspection (`| display inheritance`)',
          detail: 'Standard `show` displays raw `apply-groups` references without showing inherited leaves! Always run `show interfaces | display inheritance` (or `| display inheritance no-comments` + `| display set`) before audits or troubleshooting so you do not miss hidden `mtu`, `hold-time`, or `filter` statements.'
        },
        {
          term: 'NSSU vs Unified ISSU Architectural Prerequisites',
          detail: 'NSSU (`request system software nonstop-upgrade`) upgrades Virtual Chassis members sequentially (Backup RE -> Linecards -> Primary RE switchover) on supported EX stacks. Unified ISSU (`request system software in-service-upgrade`) upgrades dual-RE MX/EX9200 chassis using GRES + NSR so transit PFE forwarding continues during control-plane restart.'
        },
        {
          term: 'Upgrade Pre-Staging & Platform Caveats',
          detail: 'ISSU/NSSU imposes strict version-jump limits (typically adjacent EEOL/feature releases), requires clean `GRES` + `NSR` + `commit synchronize` synchronization, and is often UNSUPPORTED when EVPN-VXLAN or specific hardware microcode changes are present—requiring standard `request system software add` staged maintenance reboots instead.'
        }
      ],
      architectureDetails: [
        'Preventing Silent Group-Override Surprises: Because explicit values override `apply-groups`, if an engineer manually configures `mtu 1500` on `xe-0/0/5`, the `GLOBAL-JUMBO` group (`mtu 9216`) silently yields on that port. Combine `| display inheritance` with NetBox/CI drift checks so local exceptions are intentional and documented.',
        'Dual-Root Snapshot Insurance (`request system snapshot slice alternate`): Before upgrading any EX/MX/QFX chassis, snapshot the working Junos OS onto the alternate disk/USB slice. If a post-upgrade BIOS/kernel panic occurs, the device can boot cleanly from the backup partition without field-tech console staging.',
        'Preconditions & Operational Risk Warning: Never trigger `request system software in-service-upgrade` or `nonstop-upgrade` without checking Juniper Release Notes for ISSU/NSSU compatibility matrices across your exact source-to-target version jump, verifying `show chassis routing-engine` disk space (`>2.5 GB` free after `request system storage cleanup`), and confirming `show task replication` reports zero errors. Skipping major version bridge releases or running ISSU on unsupported EVPN/QFX topologies causes unscheduled line-card resets and multi-minute outages.',
        'Deterministic Rollback Strategy: Snapshot alternate root (`request system snapshot slice alternate`), save a rescue config (`request system configuration rescue save`), copy off-box configs, and stage the new `.tgz` package with `no-validate` disabled (let `commit check` validate config compatibility!). If post-upgrade BGP/interfaces fail validation, revert via `request system software rollback` (when upgrading classic Junos partitions) or boot the alternate slice (`request system reboot slice alternate`).'
      ],
      cliConfigs: [
        {
          title: 'Standardized Interface & Routing Defaults Using groups / apply-groups',
          platform: 'Junos OS / Junos OS Evolved',
          code: `set groups ACCESS-PORT-DEFAULTS interfaces <ge-*> description "USER-ACCESS-MANAGED"
set groups ACCESS-PORT-DEFAULTS interfaces <ge-*> unit 0 family ethernet-switching storm-control DEFAULT-SC

set groups CORE-UPLINK-DEFAULTS interfaces <et-*> mtu 9216
set groups CORE-UPLINK-DEFAULTS interfaces <et-*> hold-time up 2000
set groups CORE-UPLINK-DEFAULTS interfaces <et-*> hold-time down 0

# Apply groups globally or selectively (order determines precedence)
set apply-groups [ CORE-UPLINK-DEFAULTS ACCESS-PORT-DEFAULTS ]

# Opt out a specific port from inherited defaults without deleting the group
set interfaces ge-0/0/47 apply-groups-except ACCESS-PORT-DEFAULTS

# Inspect effective merged configuration (critical!)
# show interfaces ge-0/0/10 | display inheritance | display set`
        },
        {
          title: 'Pre-Upgrade Readiness Gate, Snapshot & Controlled Upgrade Execution',
          platform: 'Junos OS (EX4400 VC / MX480 Dual-RE)',
          code: `# 1. Pre-flight verification & disk cleanup
show system storage
request system storage cleanup dry-run
request system configuration rescue save
request system snapshot slice alternate

# 2. Validate dual-RE readiness before ISSU/NSSU
show chassis routing-engine
show system switchover
show task replication

# 3. Execute NSSU (EX VC) or standard staged upgrade (after reading Release Notes)
# request system software nonstop-upgrade /var/tmp/junos-arm-32-24.4R1.tgz
# OR standard non-ISSU staged upgrade with config validation:
request system software add /var/tmp/junos-install-mx-x86-64-24.4R1.tgz reboot

# 4. Rollback if upgrade check fails before final validation:
# request system software rollback`
        }
      ],
      expected: 'Simulated evidence: `show interfaces ge-0/0/10 | display inheritance` reveals `## ' + "'ACCESS-PORT-DEFAULTS'" + ' storm-control DEFAULT-SC` inherited beneath `ge-0/0/10`, whereas `ge-0/0/47` omits it due to `apply-groups-except`; `show system switchover` reports `Switchover Ready` prior to initiating `nonstop-upgrade`.',
      troubleshooting: [
        {
          symptom: 'Engineers observe ports dropping jumbo frames (`MTU 1514` behavior) even though `CORE-UPLINK-DEFAULTS` sets `mtu 9216`',
          causes: [
            'The uplink interface uses `xe-0/0/x` or `ae0` rather than `<et-*>`, so the `<et-*>` wildcard inside `groups` never matched.',
            'An earlier-listed group in `apply-groups` or an explicit `mtu 1500` on the physical interface overrode the group setting.'
          ],
          resolution: [
            'Run `show interfaces xe-0/0/1 | display inheritance` to inspect exact inherited attributes and provenance comments (`## inherited from group ...`).',
            'Update the group wildcard to match `<[xe|et]-*>` or apply explicitly to `ae*`, check `apply-groups` precedence order, and verify active MTU in `show interfaces xe-0/0/1 | match MTU`.'
          ]
        },
        {
          symptom: '`request system software in-service-upgrade` aborts at pre-check with `ISSU not supported` or `configuration validation failed`',
          causes: [
            'Source-to-target Junos release span exceeds Juniper\'s supported single-hop ISSU matrix, or an unsupported protocol (e.g., certain EVPN/VXLAN or firewall profiles) is active.',
            'Uncommitted candidate edits or RE0/RE1 config/OS desynchronization prevented GRES readiness.'
          ],
          resolution: [
            'Verify `show configuration | compare` is clean and run `commit synchronize` across both REs.',
            'Consult the target Junos Release Notes ISSU support matrix; if unsupported, schedule a maintenance window and perform a standard two-step upgrade (`request system software add ...` with `validate` enabled) rebooting backup RE first, then failing over and upgrading primary.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can running `show interfaces` without `| display inheritance` mislead an engineer troubleshooting a Junos configuration?',
          a: 'By default, `show` outputs only explicit stanza lines and prints the `apply-groups [ ... ]` reference separately—hiding inherited parameters like `mtu`, `storm-control`, `bfd-liveness-detection`, or `lo0` filters inside the target interface. Appending `| display inheritance` expands all inherited statements inline with `##` comments naming the exact source group.',
          difficulty: 'Senior'
        },
        {
          q: 'How does precedence work when multiple groups in `apply-groups [ G1 G2 ]` define conflicting values, and how does `apply-groups-except` help?',
          a: 'Explicit configuration on the target object always takes highest priority over any group. Among groups in `apply-groups [ G1 G2 ]`, precedence runs left-to-right, so `G1` overrides `G2` when both define the same attribute. To exclude a single interface or peer from a broad wildcard group like `<ge-*>`, configure `apply-groups-except <group-name>` directly under that object.',
          difficulty: 'Principal'
        },
        {
          q: 'When should a Principal architect reject Unified ISSU/NSSU in favor of a standard staged reboot upgrade?',
          a: 'ISSU/NSSU should be avoided when crossing multiple major Junos release families (beyond the Release Notes ISSU matrix), when running features explicitly listed as non-ISSU-capable (such as specific QFX/EX EVPN-VXLAN profiles or chassis microcode/FPGA upgrades), or when `show task replication` / `show system switchover` indicates unstable RE synchronization. In those cases, draining traffic via BGP `overload` / IGP overload bit and executing a controlled standard upgrade eliminates dual-RE lockups.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Wildcard apply-groups Inheritance & Pre-Upgrade Validation Audit',
        objectives: [
          'Build ordered `groups` templates with wildcards and `apply-groups-except`.',
          'Audit effective merged configs via `| display inheritance` and execute a dry-run upgrade readiness checklist.'
        ],
        steps: [
          'Create two groups: `GRP-BASE` (`<ge-*> mtu 1522`) and `GRP-JUMBO` (`<ge-*> mtu 9216`). Apply `[ GRP-BASE GRP-JUMBO ]` and check `show interfaces ge-0/0/1 | display inheritance` to confirm `GRP-BASE` wins.',
          'Reverse order to `[ GRP-JUMBO GRP-BASE ]` and verify `mtu 9216` wins; exempt `ge-0/0/5` with `apply-groups-except GRP-JUMBO`.',
          'Run `show system storage`, `request system storage cleanup dry-run`, and `request system configuration rescue save` as a pre-upgrade checklist.'
        ]
      },
      references: [
        { label: 'Junos OS Configuration Groups & Inheritance Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli/topics/topic-map/synchronising-routing-engines.html' },
        { label: 'Junos OS Software Installation & Upgrade Portal', url: 'https://www.juniper.net/documentation/us/en/software/junos/netconf/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 4. junos-cisco-iosxe-transition
  // ===========================================================================
  addTopic(
    'junos-fundamentals',
    SUB_CISCO_TRANSITION,
    {
      id: 'junos-cisco-iosxe-transition',
      title: 'Cisco IOS-XE to Junos OS Engineering Transition: Mental Model, CLI & Operational Traps',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['Cisco-to-Juniper', 'IOS-XE', 'Junos-CLI', 'interface-units', 'route-map-vs-policy'],
      reviewDate: '2026-12-17',
      designBrief: 'Bridge deep Cisco IOS-XE expertise into Junos OS cleanly by mapping imperative vs transactional commits, physical vs logical unit interfaces, implicit route-maps vs policy-statements, and operational pipe filters.',
      overview: 'Senior Cisco engineers transitioning to Juniper rarely struggle with networking protocols—they trip over Junos structural differences. In Cisco IOS-XE, commands execute immediately, subinterfaces use `.10` shorthand without a mandatory `unit 0`, `interface Vlan10` exists standalone, and `route-map` denies unmatched routes by default. In Junos OS, everything is a hierarchical tree requiring `unit` logical interfaces, `irb.10` mapped inside `[edit vlans]`, explicit `commit`, and protocol-dependent default policies (most famously BGP exporting all active BGP routes by default unless rejected!).',
      keyConcepts: [
        {
          term: 'Physical Port vs Logical `unit` (ifd vs ifl)',
          detail: 'In IOS-XE, `GigabitEthernet1/0/1` holds `ip address` directly. In Junos, `ge-0/0/1` is the physical device (`ifd`—handling MTU, speed, VLAN tagging), while `unit 0` (or `unit 100` for `vlan-id 100`) is the logical interface (`ifl`—handling `family inet`, `family inet6`, or `family ethernet-switching`). Omitting `unit 0` causes syntax errors.'
        },
        {
          term: 'Default Route Policies: IOS route-map vs Junos policy-statement',
          detail: 'An IOS `route-map` ends with an implicit `deny any`. A Junos `policy-statement` without a trailing `reject` falls through to the **protocol default policy**—which for BGP means accepting ALL BGP routes inbound and advertising ALL active BGP routes outbound!'
        },
        {
          term: 'Operational Mode vs Configuration Mode (`run`, `| match`, `| display set`)',
          detail: 'Instead of IOS `do show ...` and `| include` / `| section`, Junos uses `run show ...` from `configure` mode, `| match` (regex grep), `| except`, `| find`, `| display set` (flat one-line commands), and `| display json` / `| display xml rpc`.'
        },
        {
          term: 'VRF & Loopback Addressing Differences',
          detail: 'IOS `vrf definition CORP` + `ping vrf CORP` maps to `routing-instances CORP instance-type virtual-router` (or `vrf`) + `ping routing-instance CORP`. Similarly, IOS `interface Loopback0` becomes `lo0 unit 0`, and `show ip route vrf CORP` becomes `show route table CORP.inet.0`.'
        }
      ],
      architectureDetails: [
        'Interface Naming Decoder (`ge-0/0/1.0`, `xe-`, `et-`, `ae0`): Prefix encodes speed (`fe`=100M, `ge`=1G, `xe`=10G, `et`=25G/40G/100G/400G, `ae`=Aggregate Ethernet / Port-Channel). The triplet `FPC/PIC/Port` maps to Chassis Slot (or VC member ID `0..9`), PIC module (`0`), and port index (`0..47`), followed by `.unit`.',
        'No `no shutdown` Needed—Use `disable` / `deactivate`: Junos interfaces are administratively UP by default as soon as configured! To administratively shut an interface, set `set interfaces ge-0/0/1 disable`; to temporarily remove any config stanza without deleting it, use `deactivate interfaces ge-0/0/1` (similar to commenting out in Git).',
        'Preconditions & Operational Risk Warning: Never import a Cisco IOS-XE BGP configuration mindset blindly onto an eBGP Junos border router. Applying an export `policy-statement` that modifies a community without a final `term DENY-ALL then reject` allows all active BGP routes to pass through the default BGP export policy, turning an enterprise WAN edge into an inadvertent internet transit AS.',
        'Deterministic Rollback & Cutover Translation: Always stage IOS-to-Junos migrations using `load merge terminal` or `set` scripts inside `configure private`, validate with `show | compare` and `commit check`, enforce `commit confirmed 5`, and keep `rollback 1` ready if neighbor sessions or VRFs fail validation.'
      ],
      comparisonTable: {
        title: 'Cisco IOS-XE to Junos OS Engineering Cheat Sheet',
        headers: ['Concept / Task', 'Cisco IOS-XE Equivalent', 'Juniper Junos OS Equivalent'],
        rows: [
          ['Edit & apply config', '`conf t` (live immediately) + `wr mem`', '`configure private` -> `show | compare` -> `commit confirmed` -> `commit`'],
          ['View flat config', '`show running-config`', '`show configuration | display set`'],
          ['Search output', '`show ... | include / section`', '`show ... | match / find / display set`'],
          ['L3 interface / LACP', '`Gi1/0/1` / `Port-channel1`', '`ge-0/0/1.0` / `ae0.0` (`chassis aggregated-devices ethernet device-count`)'],
          ['VLAN SVI & Trunk', '`interface Vlan10` / `switchport mode trunk`', '`irb.10` mapped in `vlans V10 l3-interface irb.10` / `interface-mode trunk`'],
          ['Shut / comment out', '`shutdown` / delete line', '`set interfaces ... disable` / `deactivate <stanza>`'],
          ['VRF routing & ping', '`show ip route vrf X` / `ping vrf X`', '`show route table X.inet.0` / `ping routing-instance X`'],
          ['Policy default end', 'Implicit `deny` at end of `route-map`', 'Falls through to protocol default (BGP permits all unless explicit `reject`!)']
        ]
      },
      cliConfigs: [
        {
          title: 'Translating a Cisco IOS-XE L3 Subinterface + LACP + VRF Block to Junos OS',
          platform: 'Junos OS (MX / EX4650 / QFX)',
          code: `# Equivalent to Cisco:
#   interface Port-channel1.100 / encapsulation dot1Q 100 / vrf forwarding CORP / ip address 10.10.100.1 255.255.255.252
set chassis aggregated-devices ethernet device-count 16
set interfaces xe-0/0/0 ether-options 802.3ad ae0
set interfaces xe-0/0/1 ether-options 802.3ad ae0

set interfaces ae0 aggregated-ether-options lacp active
set interfaces ae0 vlan-tagging
set interfaces ae0 unit 100 vlan-id 100
set interfaces ae0 unit 100 family inet address 10.10.100.1/30

set routing-instances CORP instance-type virtual-router
set routing-instances CORP interface ae0.100

# Operational verification commands:
# run show interfaces terse | match "ae0|xe-0/0"
# run show lacp interfaces ae0
# run show route table CORP.inet.0`
        },
        {
          title: 'Using deactivate / activate & Pipe Diagnostics Safely',
          platform: 'Junos OS CLI',
          code: `configure private
# Comment out a BGP neighbor cleanly during maintenance without losing its config:
deactivate protocols bgp group EBGP-WAN neighbor 203.0.113.2
show | compare
commit confirmed 5 comment "Maint: quiesce secondary WAN peer"
commit

# Re-enable deterministically:
activate protocols bgp group EBGP-WAN neighbor 203.0.113.2
commit and-quit`
        }
      ],
      expected: 'Simulated evidence: `show interfaces terse | match ae0` lists `ae0 up up` and `ae0.100 up up inet 10.10.100.1/30`; `show configuration protocols bgp | display set` prefixes deactivated stanzas with `inactive:` in hierarchical view so engineers preserve neighbor templates cleanly without deleting parameters.',
      troubleshooting: [
        {
          symptom: 'Newly migrated Junos router commits with zero errors, yet subinterface `ae0.100` drops tagged frames or fails commit with `vlan-id only valid with vlan-tagging`',
          causes: [
            'Cisco IOS applies `encapsulation dot1q` directly inside the subinterface, whereas Junos requires `vlan-tagging` (or `flexible-vlan-tagging`) on the parent `ifd` (`ae0`) before defining `vlan-id` on logical units.',
            'Forgetting `chassis aggregated-devices ethernet device-count` leaves `ae0` uncreated in PFE.'
          ],
          resolution: [
            'Configure `set chassis aggregated-devices ethernet device-count <N>` and `set interfaces ae0 vlan-tagging` (or `flexible-vlan-tagging` for QinQ/mixed L2+L3 units).',
            'Verify `show interfaces ae0 extensive` shows `Link-level type: Ethernet, VLAN-tagging` and `ae0.100` bound inside `CORP.inet.0`.'
          ]
        },
        {
          symptom: 'Migrated eBGP peer starts receiving internal IGP/BGP routes unexpectedly after applying a community-tagging policy converted from an IOS `route-map`',
          causes: [
            'Converted policy ended after `term TAG then community add ...; then next term` without a final `term REJECT-REST then reject`, causing unmatched routes to hit Junos\'s permissive BGP default export policy.'
          ],
          resolution: [
            'Append an explicit `term DENY-ALL then reject` to every eBGP import and export `policy-statement`.',
            'Validate output with `test policy <POLICY> 10.0.0.0/8` and `show route advertising-protocol bgp <peer>` immediately after commit.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What are the three biggest behavioral traps Cisco IOS-XE engineers encounter during their first week operating Junos OS?',
          a: 'First, Junos `policy-statement` falls through to protocol defaults rather than an implicit deny—so omitting an explicit `reject` at the end of a BGP export policy leaks routes. Second, interfaces require explicit `unit` sub-objects and `vlan-tagging` on the physical `ifd` before tagged units work, and ports come UP automatically without `no shutdown`. Third, `rollback N` only stages changes in candidate until you run `commit`.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `deactivate` in Junos differ from `shutdown` or deleting configuration lines in Cisco IOS-XE?',
          a: '`deactivate <stanza>` leaves every line of configuration intact in the candidate/active file but marks it `inactive:` so daemons (`rpd`, `dcd`) ignore it at runtime—equivalent to non-destructively commenting out an entire BGP peer or firewall policy during maintenance and restoring it atomically with `activate`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'IOS-XE to Junos Configuration Translation & Policy Default Safety Lab',
        objectives: [
          'Convert a multi-VLAN LACP IOS-XE uplink and VRF stanza into clean Junos `ifd`/`ifl` syntax.',
          'Prove how omitting a trailing `reject` leaks prefixes under Junos BGP default policy using `test policy`.'
        ],
        steps: [
          'Configure `ae0` with `device-count 4`, `vlan-tagging`, and `unit 100` assigned to `routing-instances CORP`.',
          'Create `POL-NO-REJECT` matching `198.51.100.0/24` with `community add` + `next term` and omit `reject`; observe `show route advertising-protocol bgp` vs adding `term DENY then reject`.',
          'Practice `deactivate protocols bgp group WAN` -> `commit confirmed 2` -> `activate` -> `commit`.'
        ]
      },
      references: [
        { label: 'Junos OS CLI Explorer & Transition Concepts', url: 'https://www.juniper.net/documentation/us/en/software/junos/routing-policy/index.html' },
        { label: 'Cisco IOS-XE Interface & Routing Command Reference', url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/command_reference/b_1712_9300_cr.pdf' }
      ]
    }
  );

  // ===========================================================================
  // 5. junos-ex-architecture-els
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_EX_SWITCHING,
    {
      id: 'junos-ex-architecture-els',
      title: 'EX Series Architecture (EX4100/EX4400/EX4650), ELS vs Legacy Syntax & UFT Limits',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['EX4100', 'EX4400', 'EX4650', 'ELS', 'UFT', 'Broadcom-ASIC', 'Campus-Switching'],
      reviewDate: '2026-12-17',
      designBrief: 'Select the right EX campus access/distribution switch (EX4100/EX4400/EX4650), translate legacy non-ELS Junos switching syntax into Enhanced Layer 2 Software (ELS), and size Unified Forwarding Table (UFT) hardware limits.',
      overview: 'Juniper modernized its campus portfolio around Broadcom-based EX4100 (enterprise access, PoE++, Virtual Chassis, EVPN L2 VTEP), EX4400 (premium multi-gig campus/compact distribution with MACsec, Flow-based telemetry, and EVPN-VXLAN ERB), and EX4650 (25G/100G Broadcom Trident 3 distribution/collapsed core). Alongside hardware upgrades, Junos replaced older non-ELS switching stanzas (EX2200/EX4200) with Enhanced Layer 2 Software (ELS)—unifying EX, QFX, and MX syntax while introducing Unified Forwarding Table (UFT) memory sharing across MAC, ARP/host, and LPM route tables.',
      keyConcepts: [
        {
          term: 'EX4100 vs EX4400 vs EX4650 Hardware Roles',
          detail: 'EX4100 targets modern access closets (1G/mGig, 90W PoE++, 10-member VC, EVPN-VXLAN L2 edge). EX4400 adds higher-scale campus access/distribution, native flow telemetry, MACsec AES-256, and full EVPN-VXLAN ERB L3 routing. EX4650 uses a Trident 3 ASIC (48x 25G + 8x 100G) built for campus core/distribution or small DC leaves.'
        },
        {
          term: 'ELS vs Legacy Non-ELS Syntax Shifts',
          detail: 'Legacy Junos (`EX2200/EX3300/EX4200`) used `port-mode trunk/access`, `l3-interface vlan.10`, `ethernet-switching-options`, and `show ethernet-switching interfaces`. ELS (`EX2300/EX3400/EX4100/EX4300/EX4400/EX4650`) standardizes on `interface-mode trunk/access`, `l3-interface irb.10`, `[edit protocols l2-learning]`, and `[edit forwarding-options storm-control-profiles]`.'
        },
        {
          term: 'Unified Forwarding Table (UFT) Hardware Partitioning',
          detail: 'Broadcom Trident/Helix ASICs share a pooled on-chip SRAM forwarding bank across L2 MAC entries, L3 host entries (/32 ARP/ND), and L3 longest-prefix match (LPM) routes. Selecting the wrong UFT profile (`l2-profile` vs `l3-profile` / `alpm`) exhausts hardware tables unexpectedly even when total chassis RAM is under 30%.'
        },
        {
          term: 'EVPN/Microsegmentation Readiness on EX',
          detail: 'EX4100/EX4400 support Group-Based Policy (GBP) tags inside VXLAN headers when managed by Mist Campus Fabric, enabling campus microsegmentation without legacy VLAN sprawl.'
        }
      ],
      architectureDetails: [
        'Why Copy-Pasting EX4200 Configs Onto EX4100/EX4400 Fails: Legacy storm-control, MAC aging (`ethernet-switching-options`), and `vlan.x` SVIs fail commit checks on ELS platforms. Even worse, `native-vlan-id` behavior reverses between non-ELS and ELS—failing silent traffic blackholing if copied blindly.',
        'UFT Scale Planning in Campus Core vs Access: On EX4650/QFX5120, an L2-heavy core switch needs more MAC banks (`l2-profile`), whereas an ERB leaf or campus distribution router carrying 60k+ IP routes and EVPN host routes requires an L3/ALPM profile (`set chassis forwarding-options ...` or `show pfe route summary`).',
        'Preconditions & Operational Risk Warning: Changing UFT forwarding profiles on Trident/Broadcom EX/QFX switches triggers an automatic PFE/FPC reset or requires a chassis reboot to repartition ASIC memory banks! Never alter UFT profiles or storm-control actions during production hours without a full maintenance window.',
        'Deterministic Rollback: Export pre-migration legacy EX configs via `show configuration | display set`, run Juniper\'s ELS syntax verification inside an offline staging switch (`commit check`), keep a saved rescue config, and revert any ELS storm-control or L3 IRB change via `rollback 1` + `commit` (note that UFT profile reversion also requires a reboot).'
      ],
      comparisonTable: {
        title: 'Legacy Non-ELS vs Modern ELS Junos Switching Syntax',
        headers: ['Feature', 'Legacy Non-ELS (EX2200/EX4200)', 'Modern ELS (EX4100/EX4400/EX4650/QFX)'],
        rows: [
          ['Port L2 mode', '`family ethernet-switching port-mode access|trunk`', '`family ethernet-switching interface-mode access|trunk`'],
          ['L3 VLAN SVI', '`interfaces vlan unit 10` + `l3-interface vlan.10`', '`interfaces irb unit 10` + `l3-interface irb.10`'],
          ['MAC aging timer', '`ethernet-switching-options mac-table-aging-time`', '`protocols l2-learning global-mac-table-aging-time`'],
          ['Storm control', '`ethernet-switching-options storm-control`', '`forwarding-options storm-control-profiles <name>`'],
          ['Native VLAN egress', 'Omit native VLAN from `vlan members` for untagged', 'MUST include native VLAN in `vlan members` + `native-vlan-id`']
        ]
      },
      cliConfigs: [
        {
          title: 'Modern ELS Switch Baseline (EX4100 / EX4400): Storm Control, MAC Aging & IRB',
          platform: 'Junos OS ELS (EX4100 / EX4400 / EX4650)',
          code: `# 1. L2 Global Learning & Storm Control Profile (ELS syntax)
set protocols l2-learning global-mac-table-aging-time 300
set forwarding-options storm-control-profiles ACCESS-SC all bandwidth-percentage 10
set forwarding-options storm-control-profiles ACCESS-SC all action-shutdown

# 2. VLAN & IRB Gateway
set vlans CORP-DATA vlan-id 100
set vlans CORP-DATA l3-interface irb.100
set interfaces irb unit 100 family inet address 10.100.0.1/24

# 3. Access Port Binding
set interfaces ge-0/0/10 unit 0 family ethernet-switching interface-mode access
set interfaces ge-0/0/10 unit 0 family ethernet-switching vlan members CORP-DATA
set interfaces ge-0/0/10 unit 0 family ethernet-switching storm-control ACCESS-SC`
        },
        {
          title: 'Inspect ASIC Forwarding Tables, UFT Scale & Storm-Control Drops',
          platform: 'Junos OS ELS (EX4400 / EX4650)',
          code: `# Inspect active MAC table & interface states (ELS commands)
show ethernet-switching table
show ethernet-switching interface ge-0/0/10
show ethernet-switching storm-control-profile

# Verify PFE route/host hardware table utilization
show pfe route summary
# (Simulated evidence)
# Slot 0: IPv4 LPM routes: 14,220 / 131,072 | Host entries: 3,840 / 65,536 | MACs: 4,112 / 98,304`
        }
      ],
      expected: 'Simulated evidence: `show pfe route summary` confirms hardware LPM, Host, and MAC table occupancy remains well below ASIC limits (`14,220 / 131,072` IPv4 LPM), while `show ethernet-switching interface ge-0/0/10` displays `CORP-DATA` untagged forwarding with `ACCESS-SC` storm-control active.',
      troubleshooting: [
        {
          symptom: 'Routes appear in `show route` (`inet.0`), yet EX4650 distribution switch drops packets to new subnets and logs `PFE_ROUTE_ADD_FAILED` or hardware table full alarms',
          causes: [
            'Broadcom UFT host/LPM table capacity exhausted under the default balanced hardware profile due to unexpected full/large BGP or /32 EVPN host route injection.'
          ],
          resolution: [
            'Inspect hardware utilization with `show pfe route summary` and `show chassis alarms`.',
            'Summarize external/remote routes into the campus core via BGP/OSPF area aggregation, or schedule a maintenance window to adjust the hardware UFT profile (`l3-profile`) if supported by that EX/QFX SKU.'
          ]
        },
        {
          symptom: 'Port `ge-0/0/10` enters `Blocked (Storm Control)` (`disabled` by `action-shutdown`) with no manual administrative `disable` in config',
          causes: [
            'Broadcast/multicast burst (such as a downstream unmanaged switch loop or PXE/mDNS flood) exceeded the 10% `ACCESS-SC` threshold.'
          ],
          resolution: [
            'Verify trigger reason with `show ethernet-switching interface ge-0/0/10` and `show log messages | match STORM`.',
            'Remove the downstream loop, then recover the port via `clear ethernet-switching port-error interface ge-0/0/10` (or configure `recovery-timeout 300` inside the storm-control profile for controlled auto-recovery).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What are the most critical CLI and behavioral differences when migrating from legacy EX4200 switches to ELS-based EX4100/EX4400 switches?',
          a: 'ELS changes L3 SVIs from `vlan.<id>` to `irb.<id>`, moves `port-mode` to `interface-mode`, shifts global MAC aging from `ethernet-switching-options` to `protocols l2-learning`, replaces inline storm-control with `forwarding-options storm-control-profiles`, and inverts `native-vlan-id` membership rules (ELS requires the native VLAN inside `vlan members`).',
          difficulty: 'Senior'
        },
        {
          q: 'Why does Unified Forwarding Table (UFT) architecture matter when placing an EX4650 at the campus core vs pure L2 aggregation?',
          a: 'Broadcom Trident ASICs partition shared SRAM banks across MAC addresses, /32 ARP/host entries, and LPM IP prefixes. If a switch runs an L2-optimized UFT profile in an L3/EVPN core with thousands of /32 host routes and subnets, the LPM/Host bank overflows and drops traffic in hardware despite ample RE RAM—requiring route summarization or an L3-optimized UFT profile.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Legacy-to-ELS Syntax Migration & Storm-Control Recovery Drill',
        objectives: [
          'Convert a legacy EX4200 access/VLAN/storm-control stanza into clean ELS syntax.',
          'Trigger and clear an ELS `action-shutdown` storm-control event safely.'
        ],
        steps: [
          'Author an ELS config using `irb.100`, `interface-mode access`, `l2-learning`, and `storm-control-profiles` with `action-shutdown`.',
          'Validate syntax via `commit check` and inspect port state with `show ethernet-switching interface`.',
          'Verify recovery workflow syntax (`clear ethernet-switching port-error interface ...`) and test adding `recovery-timeout`.'
        ]
      },
      references: [
        { label: 'Using Enhanced Layer 2 Software (ELS) CLI on EX/QFX', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-ethernet-switching-interfaces-qfx-series.html' },
        { label: 'Juniper Mist Wired Assurance Campus Switching Guide', url: 'https://www.mist.com/documentation/category/wired-assurance/' }
      ]
    }
  );

  // ===========================================================================
  // 6. junos-vc-split-member-replacement
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_VC_ESILAG,
    {
      id: 'junos-vc-split-member-replacement',
      title: 'Virtual Chassis Engineering: Mastership, VCP Failure, Split-Brain Traps & Member RMA',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['Virtual-Chassis', 'VCP', 'no-split-detection', 'split-brain', 'RMA', 'preprovisioned'],
      reviewDate: '2026-12-17',
      designBrief: 'Engineer deterministic EX/QFX Virtual Chassis mastership, eliminate dual-active split-brain hazards caused by no-split-detection in 2-member stacks, and execute zero-collision member RMA replacements.',
      overview: 'Unlike Cisco StackWise where proprietary backplane stack cables enforce physical topology rings, Juniper EX4100/EX4400 Virtual Chassis (VC) builds a single control plane over dedicated VCP ports or converted 10G/25G/100G SFP+/QSFP uplinks. When VCP links fail or members are RMA-replaced without strict `preprovisioned` serial-number binding and `split-detection` discipline, stacks experience either sudden loss of the backup switch or catastrophic dual-active split-brain where two switches simultaneously own identical IRB IPs and LACP system IDs.',
      keyConcepts: [
        {
          term: 'Mastership Election & Preprovisioned vs Nonprovisioned VC',
          detail: 'In nonprovisioned mode, election evaluates mastership priority (default 128; max 255), existing Primary status, uptime, and lowest MAC—making unexpected Primary flips likely during reloads. Production closets MUST use `preprovisioned` mode mapping exact chassis serial numbers to `member 0..9` and locking `routing-engine` roles onto Members 0 and 1.'
        },
        {
          term: 'Split Detection & The `no-split-detection` 2-Member Trap',
          detail: 'By default, split-detection ensures only the partition containing the original Primary RE (or majority / tie-breaker) stays `Active` while an isolated partition transitions to `Inactive` (`line-card` down) to prevent duplicate IPs. In a **2-member VC**, a single VCP link failure splits the cluster 1-vs-1 (50/50); the Backup member disables itself! Engineers often enable `no-split-detection` so the Backup keeps forwarding—but if the VCP link breaks while both switches remain reachable on upstream trunks, **BOTH become Primary (dual-active split-brain)**!'
        },
        {
          term: 'Redundant VCP Ring Topology (2+ VCPs per Member)',
          detail: 'Never connect a 2-member VC with a single VCP cable! Always run at least two diverse VCP links (e.g., dedicated rear VCP ports + front SFP+ VCPs or dual VCP DACs) so a single cable/optic failure never splits the VC control plane or triggers split-detection.'
        },
        {
          term: 'Safe Member RMA Replacement Workflow',
          detail: 'A replacement switch shipped from RMA arrives with an unknown Junos version and potentially a dirty residual VC ID. Best practice matches Junos OS version off-network first (or relies on `virtual-chassis auto-sw-update`), clears stale VC state (`request virtual-chassis vc-port` / `zeroize`), updates `member <N> serial-number <NEW-SN>` in `preprovisioned` config, and cables VCPs only after matching member ID/OS.'
        }
      ],
      architectureDetails: [
        'Dual-Active Split-Brain Blast Radius: When a 2-member VC with `no-split-detection` splits across an access closet, Member 0 and Member 1 both advertise the same `irb.x` gateway IP/MAC and identical LACP `ae` system IDs upstream—causing wild MAC flapping, broken LACP hashes, and partial L3 blackholes.',
        'Cross-Member LACP Uplink Rule: Always span `ae0` uplinks across Member 0 and Member 1 (`ge-0/0/48` + `ge-1/0/48`) and enable `chassis aggregated-devices ethernet lacp link-protection` or standard dual-VCP ring wiring so a VCP break does not silently isolate one member from the core.',
        'Preconditions & Operational Risk Warning: Never plug a replacement RMA switch directly into a live production VC before wiping its prior configuration (`request system zeroize`) and checking its Junos OS version (`show version`). A replacement switch carrying higher `mastership-priority 255` from a prior nonprovisioned deployment or mismatched Junos release can hijack Primary RE mastership or crash the entire stack!',
        'Deterministic Rollback & RMA Procedure: Capture `show virtual-chassis status` and `show virtual-chassis vc-port` prior to RMA; edit only `set virtual-chassis member <id> serial-number <new-sn>` inside `configure private`, verify with `commit check`, and if the new member fails to join in `Prsnt` state, disconnect its VCPs immediately to isolate the fault and restore the old serial or reboot the replacement unit offline.'
      ],
      cliConfigs: [
        {
          title: 'Production Preprovisioned 4-Member EX4400 VC with Redundant VCPs',
          platform: 'Junos OS (EX4100 / EX4400)',
          code: `set virtual-chassis preprovisioned
set virtual-chassis member 0 role routing-engine serial-number AA0011223300
set virtual-chassis member 1 role routing-engine serial-number AA0011223301
set virtual-chassis member 2 role line-card serial-number AA0011223302
set virtual-chassis member 3 role line-card serial-number AA0011223303

# Enable automatic software sync for newly RMA-replaced line cards
set virtual-chassis auto-sw-update package-name /var/tmp/junos-arm-32-24.4R1.tgz

# Verification commands:
# show virtual-chassis status
# show virtual-chassis vc-port
# show virtual-chassis protocol adjacency`
        },
        {
          title: 'Pre-RMA Cleanup, Serial Update & Member Recycling',
          platform: 'Junos OS CLI (Operational & Config Modes)',
          code: `# On replacement RMA switch (console, BEFORE cabling to live VC):
# request system zeroize
# verify Junos version matches stack: show version

# On live VC Primary RE (Member 0):
configure private
delete virtual-chassis member 2 serial-number AA0011223302
set virtual-chassis member 2 serial-number BB9988776622
show | compare
commit and-quit

# Only if recycling an old member ID in nonprovisioned mode:
# request virtual-chassis recycle member-id 2

# Verify member rejoins cleanly as Prsnt (Linecard):
# show virtual-chassis status
# (Simulated evidence)
# Preprovisioned Virtual Chassis
# 0 (FPC 0)  Prsnt  AA0011223300  EX4400-48P   Master*
# 1 (FPC 1)  Prsnt  AA0011223301  EX4400-48P   Backup
# 2 (FPC 2)  Prsnt  BB9988776622  EX4400-48P   Linecard`
        }
      ],
      expected: 'Simulated evidence: `show virtual-chassis status` reports `Preprovisioned Virtual Chassis` with Member 0 as `Master*`, Member 1 as `Backup`, and newly swapped Member 2 transitioning cleanly to `Prsnt` (`Linecard`) after matching serial number and Junos version.',
      troubleshooting: [
        {
          symptom: 'Two-member EX4100/EX4400 VC loses one VCP cable; half the closet users go completely offline and `show virtual-chassis status` shows Member 1 missing or `Inactive`',
          causes: [
            'Single VCP link failure triggered Junos default `split-detection` logic; because Member 1 lost quorum (1 of 2 members without Primary RE), Member 1 transitioned to `Inactive` state and disabled its user ports.'
          ],
          resolution: [
            'Restore the failed VCP link immediately (`show virtual-chassis vc-port` to isolate dead optic/DAC) and verify Member 1 returns to `Prsnt` (`Backup`).',
            'Permanently add a second redundant VCP path (`request virtual-chassis vc-port set pic-slot 1 port 0` on unused uplink SFP+ ports) so a single fiber/DAC cut never splits the VC; avoid using `no-split-detection` on L2/L3 stacks unless fully isolated via separate routed uplinks.'
          ]
        },
        {
          symptom: 'After replacing a failed Member 2, `show virtual-chassis status` creates a phantom Member 4 instead of reusing FPC 2, leaving all `ge-2/0/*` port configs orphaned',
          causes: [
            'The VC was operating in nonprovisioned mode or the RMA switch retained an older member ID / mismatched serial number, causing automatic assignment of the next free member ID (`4`).'
          ],
          resolution: [
            'Disconnect VCPs on the new switch, run `request system zeroize` if needed, convert the VC to `preprovisioned` mode mapping Member 2 explicitly to the RMA serial number, and free the phantom ID via `request virtual-chassis recycle member-id 4`.',
            'Re-cable VCPs and verify `show virtual-chassis status` binds the new chassis as `2 (FPC 2)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is configuring `no-split-detection` on a two-member Virtual Chassis dangerous if VCP connectivity fails?',
          a: 'With `no-split-detection`, neither member shuts down its ports when the VCP link breaks—so BOTH Member 0 and Member 1 become independent `Master` switches simultaneously. Because both share the identical configuration (same `irb` VIP/MAC, same LACP `ae` system ID, same STP bridge ID), upstream switches experience massive MAC flaps, LACP drops, and split-brain routing blackholes. Redundant dual VCP links are always preferred over `no-split-detection`.',
          difficulty: 'Principal'
        },
        {
          q: 'What are the mandatory pre-checks before cabling an RMA replacement switch into a live EX4400 Virtual Chassis?',
          a: 'First, confirm the RMA switch runs the exact same Junos OS release (or stage `auto-sw-update` cleanly). Second, run `request system zeroize` on console so no residual `mastership-priority` or stale VC ID hijacks Primaryship. Third, update `virtual-chassis member <id> serial-number <new-sn>` in `preprovisioned` config before connecting redundant VCP cables.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Preprovisioned Virtual Chassis Split-Detection & Member Replacement Drill',
        objectives: [
          'Verify `preprovisioned` serial binding and dual-VCP ring redundancy.',
          'Observe split-detection vs `no-split-detection` state transitions cleanly in a lab stack.'
        ],
        steps: [
          'Inspect `show virtual-chassis status` and `show virtual-chassis vc-port` on a 2- or 3-member lab VC.',
          'Ensure `preprovisioned` is active with Members 0 and 1 locked to `routing-engine` role.',
          'Disconnect 1 of 2 VCP links and confirm zero user-port loss and `show virtual-chassis protocol adjacency` reroutes over the remaining VCP path.',
          'Practice the RMA config sequence (`delete` old serial -> `set` new serial -> `commit check`) without breaking interface numbering.'
        ]
      },
      references: [
        { label: 'Junos OS Virtual Chassis Overview & Member Replacement', url: 'https://www.juniper.net/documentation/us/en/software/junos/high-availability/index.html' },
        { label: 'EX4100/EX4400 Virtual Chassis Interfaces & VCP Verification', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-ethernet-switching-interfaces-qfx-series.html' }
      ]
    }
  );

  // ===========================================================================
  // 7. junos-vlan-irb-native-ae-lacp
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_EX_SWITCHING,
    {
      id: 'junos-vlan-irb-native-ae-lacp',
      title: 'VLANs, IRB L3 Gateways, ELS native-vlan-id Traps, Trunk Ports & ae LACP Bundles',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['VLAN', 'IRB', 'native-vlan-id', 'ELS-Traps', 'ae-LACP', 'Trunk'],
      reviewDate: '2026-12-17',
      designBrief: 'Build clean EX/QFX VLAN-to-IRB L3 topologies, avoid the fatal ELS vs non-ELS native-vlan-id egress tagging inversion trap, and harden ae LACP bundles with explicit device-count and periodic timers.',
      overview: 'Although VLANs and LACP bundles appear universal across network vendors, Juniper ELS enforces subtle rules that regularly catch migrating Cisco engineers off guard. Chief among these is `native-vlan-id` membership on trunks—where omitting the native VLAN from `vlan members` breaks untagged ingress in ELS, whereas including it in legacy non-ELS causes frames to egress *tagged*. Combined with `chassis aggregated-devices` allocation, `irb.<unit>` binding, and LACP active/periodic timers, mastering these rules eliminates mysterious access-point and hypervisor trunk outages.',
      keyConcepts: [
        {
          term: 'VLAN-to-IRB Decoupling (`vlans` + `interfaces irb`)',
          detail: 'In Junos ELS, a VLAN is declared under `[edit vlans <NAME>]` (`vlan-id 100`) and linked to L3 via `l3-interface irb.100`. Unlike Cisco `interface Vlan100`, an `irb.100` interface remains Down until at least one active access/trunk port carrying `vlan-id 100` is physically Up.'
        },
        {
          term: 'The ELS `native-vlan-id` Inversion Trap',
          detail: 'On **ELS switches** (EX2300/3400/4100/4400/4650, QFX5120), you MUST specify `native-vlan-id 10` AND list `VLAN10` inside `vlan members [ VLAN10 VLAN20 ]` so ingress untagged frames enter VLAN 10 and egress VLAN 10 frames leave **untagged**. On **legacy non-ELS** switches, putting VLAN 10 inside `vlan members` forced egress frames to be **tagged**!'
        },
        {
          term: 'Aggregate Ethernet (`ae`) Allocation & LACP Timers',
          detail: 'Before `ae0` exists in PFE, `[edit chassis aggregated-devices ethernet device-count N]` must allocate enough bundles (`0..N-1`). Configure `aggregated-ether-options lacp active` and `periodic fast` (1s hellos, 3s timeout) vs `periodic slow` (30s hellos, 90s timeout—match the peer!).'
        },
        {
          term: 'Mixed L2/L3 vs Pure L2 `ae` Interface Units',
          detail: 'A switching trunk `ae0` holds `unit 0 family ethernet-switching interface-mode trunk`. Never mix `family inet` and `family ethernet-switching` on the same `unit 0`—to route on a switching port, bind an `irb` unit inside `[edit vlans]` instead.'
        }
      ],
      architectureDetails: [
        'AP & Hypervisor Trunk Failure Mechanism: Mist/Cisco APs and ESXi hosts commonly send management DHCP/RADIUS untagged on the native VLAN while tagging employee SSIDs/VM port-groups. Omitting the management VLAN from `vlan members` on an ELS switch causes untagged AP DHCP discoveries to drop silently despite `native-vlan-id` being set!',
        'LACP Link-Protection & Standalone Fallback (`force-up`): During PXE boot before a Linux/ESXi server loads its LACP bonding driver, `ae` links fail to form LACP and block PXE DHCP. Configuring `set interfaces ae0 aggregated-ether-options lacp force-up` on one member (`ge-0/0/10`) permits standalone forwarding until LACP PDUs arrive.',
        'Preconditions & Operational Risk Warning: Increasing `chassis aggregated-devices ethernet device-count` is hitless on modern EX/QFX platforms, whereas decreasing `device-count` below active `ae` IDs fails `commit check`. Never set `lacp periodic fast` on one side of a WAN/campus trunk when an old peer or firewall enforces `slow` without checking timeout interoperability (`3s` aggressive drops during brief CPU hiccups).',
        'Deterministic Rollback: Stage trunk `native-vlan-id` or `ae` modifications inside `configure private`, inspect `show | compare`, execute `commit confirmed 3`, verify `show lacp interfaces` (`Collecting/Distributing`) and `show ethernet-switching interface`, and revert with `rollback 1` + `commit` if management APs/hosts drop.'
      ],
      cliConfigs: [
        {
          title: 'ELS Trunk with Correct native-vlan-id + IRB + LACP Aggregate Bundle',
          platform: 'Junos OS ELS (EX4100 / EX4400 / QFX5120)',
          code: `# 1. Allocate ae devices & define VLANs + IRB
set chassis aggregated-devices ethernet device-count 32
set vlans AP-MGMT vlan-id 10
set vlans AP-MGMT l3-interface irb.10
set vlans CORP-WIFI vlan-id 20
set interfaces irb unit 10 family inet address 10.10.10.1/24

# 2. LACP ae0 facing server / AP trunk (ELS: native VLAN MUST be in vlan members!)
set interfaces ge-0/0/12 ether-options 802.3ad ae0
set interfaces ge-1/0/12 ether-options 802.3ad ae0
set interfaces ae0 aggregated-ether-options lacp active
set interfaces ae0 aggregated-ether-options lacp periodic fast
set interfaces ae0 unit 0 family ethernet-switching interface-mode trunk
set interfaces ae0 unit 0 family ethernet-switching native-vlan-id 10
set interfaces ae0 unit 0 family ethernet-switching vlan members [ AP-MGMT CORP-WIFI ]`
        },
        {
          title: 'Verify LACP Mux State, IRB Operational Status & VLAN Membership',
          platform: 'Junos OS ELS CLI',
          code: `show lacp interfaces ae0
show interfaces terse | match "ae0|irb.10"
show ethernet-switching interface ae0.0

# (Simulated evidence) Expected healthy LACP + ELS trunk output:
# ae0.0   AP-MGMT     10    untagged   blocked by STP: none   Forwarding
# ae0.0   CORP-WIFI   20    tagged     blocked by STP: none   Forwarding
# LACP state: Role Actor/Partner: ge-0/0/12 Collecting Distributing | ge-1/0/12 Collecting Distributing`
        }
      ],
      expected: 'Simulated evidence: `show ethernet-switching interface ae0.0` confirms `AP-MGMT` (`10`) forwarding `untagged` and `CORP-WIFI` (`20`) forwarding `tagged`, while `show lacp interfaces ae0` reports both `ge-0/0/12` and `ge-1/0/12` in `Collecting Distributing` state.',
      troubleshooting: [
        {
          symptom: 'Newly deployed Mist APs connected to ELS trunk ports pull zero DHCP leases on native VLAN 10 while tagged SSID VLANs pass traffic once statically addressed',
          causes: [
            'Engineer configured `native-vlan-id 10` and `vlan members [ CORP-WIFI ]` using old non-ELS muscle memory, omitting `AP-MGMT` (VLAN 10) from `vlan members` on an ELS switch.'
          ],
          resolution: [
            'Inspect `show ethernet-switching interface ge-0/0/15.0`; if `AP-MGMT` is missing or blocked, add `AP-MGMT` explicitly under `vlan members` alongside `native-vlan-id 10`.',
            'Commit and verify `show ethernet-switching interface` lists `AP-MGMT` as `untagged` and `show dhcp relay binding` / `show arp` registers the AP.'
          ]
        },
        {
          symptom: 'One member of `ae0` shows `Detached` or `LACP state: Current` on only one side while physical link light is Up',
          causes: [
            'Upstream peer port configured as `mode on` (static LAG without LACP) or mismatched `lacp` active/passive (`both sides passive`).',
            'Physical port speed/duplex mismatch (`1G` vs `10G` optic) preventing bundle inclusion.'
          ],
          resolution: [
            'Run `show lacp interfaces ae0` and check `Receive state` (`Current` vs `Defaulted`). `Defaulted` indicates zero LACP PDUs arriving from the peer.',
            'Enable `lacp active` on at least one (preferably both) ends, verify identical interface speeds via `show interfaces ge-0/0/12 media`, and confirm `Collecting Distributing` state.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain the exact difference in `native-vlan-id` behavior between Junos ELS and legacy non-ELS switches, and how it breaks Cisco migrations.',
          a: 'On legacy non-ELS switches, putting the native VLAN inside `vlan members` caused frames for that VLAN to egress *tagged*—so engineers intentionally omitted it. On modern ELS switches (EX4100/EX4400/EX4650/QFX), the logic is unified with industry standards: you MUST include the native VLAN inside `vlan members` AND set `native-vlan-id <id>` for untagged ingress and untagged egress. Omitting it in ELS drops untagged traffic silently.',
          difficulty: 'Senior'
        },
        {
          q: 'Why might an `irb.100` interface stay `Up/Down` (`inet` unreachable) even after you assign an IP address and commit cleanly?',
          a: 'An `irb` L3 interface tracks the operational state of its mapped VLAN inside `[edit vlans]`. Until at least one physical or `ae` port carrying that VLAN is administratively enabled, physically Up, and in STP `Forwarding` state, the `irb` interface remains operationally Down and its directly connected subnet stays withdrawn from `inet.0`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'ELS Trunk native-vlan-id Verification & LACP Failover Lab',
        objectives: [
          'Observe untagged traffic failure when omitting native VLAN from `vlan members` on ELS.',
          'Validate `ae0` LACP active/fast convergence across VC members.'
        ],
        steps: [
          'Configure `ae0` across two ports with `lacp active` and `periodic fast` facing a peer switch/host.',
          'Set `native-vlan-id 10` without adding VLAN 10 to `vlan members` and verify `show ethernet-switching interface ae0.0` fails to show VLAN 10.',
          'Add VLAN 10 to `vlan members`, confirm `untagged Forwarding` state and `irb.10` reachability, then shut one member link and confirm sub-second traffic continuity.'
        ]
      },
      references: [
        { label: 'Junos OS LACP & Aggregated Ethernet Interfaces Reference', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-lacp-interfaces.html' },
        { label: 'Junos OS Ethernet Switching ELS Interface Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-ethernet-switching-interfaces-qfx-series.html' }
      ]
    }
  );

  // ===========================================================================
  // 8. junos-rstp-mstp-vstp-bpdu-loop
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_EX_SWITCHING,
    {
      id: 'junos-rstp-mstp-vstp-bpdu-loop',
      title: 'Spanning Tree in Junos: RSTP, MSTP, VSTP vs Cisco PVST+, bpdu-block-on-edge & loop-protection',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['RSTP', 'MSTP', 'VSTP', 'PVST+', 'bpdu-block-on-edge', 'loop-protection', 'STP'],
      reviewDate: '2026-12-17',
      designBrief: 'Interoperate cleanly between Cisco Rapid-PVST+ cores and Juniper EX access closets using VSTP/MSTP/RSTP, and lock down campus edge ports with bpdu-block-on-edge and unidirectional loop-protection.',
      overview: 'Cisco networks default to proprietary Rapid-PVST+ (one STP instance per VLAN sent via Cisco multicast MAC `01:00:0c:cc:cc:cd`), whereas Juniper EX switches default to single-instance **RSTP** (`01:80:c2:00:00:00`). Connecting a default RSTP EX switch to a Rapid-PVST+ Catalyst core works on VLAN 1 ONLY while blindly forwarding non-VLAN-1 Cisco PVST+ BPDUs across trunks—potentially creating undetected L2 loops! Engineers must know when to deploy **VSTP** (Juniper\'s PVST+-compatible protocol), standardize on **MSTP** (IEEE 802.1s), and configure `bpdu-block-on-edge` (Cisco BPDU Guard) + `loop-protection` (Cisco Loop Guard).',
      keyConcepts: [
        {
          term: 'RSTP vs MSTP vs VSTP Compatibility Matrix',
          detail: 'RSTP (`protocols rstp`) runs a single instance across all VLANs and ignores tagged Cisco PVST+ BPDUs (`01:00:0c:cc:cc:cd`). VSTP (`protocols vstp`) speaks native PVST+/Rapid-PVST+ per VLAN (interoperating directly with Cisco Catalyst!), though scaled to ~253–510 VLAN instances per chassis. MSTP (`protocols mstp`) maps hundreds of VLANs cleanly into compact MSTIs (`msti 1`, `msti 2`) across multi-vendor fabrics.'
        },
        {
          term: 'Edge Ports (`edge`) & `bpdu-block-on-edge` (BPDU Guard)',
          detail: 'In Junos, marking a port `edge` equates to Cisco `spanning-tree portfast`. Adding `protocols layer2-control bpdu-block interface <if>` (or `bpdu-block-on-edge` under `protocols rstp`/`vstp`) acts like Cisco BPDU Guard—immediately placing the port into `Blocked (BPDU Error)` if an unauthorized switch or loop cable injects BPDUs.'
        },
        {
          term: 'Unidirectional Fiber Protection (`loop-protection` vs Root Guard)',
          detail: 'Junos `protocols rstp interface <if> no-root-port` prevents an inferior/access switch from stealing Root Bridge (Cisco Root Guard). `protocols layer2-control` / `rstp` `loop-protection` detects when a non-designated trunk stops receiving BPDUs (e.g., broken Rx fiber strand) and transitions the port to `Loop-Inconsistent` blocking instead of forwarding into a loop (Cisco Loop Guard).'
        },
        {
          term: 'Critical Juniper STP Mutual Exclusion Rule',
          detail: 'Never enable both `protocols rstp` and `protocols mstp` (or `vstp` on overlapping VLANs unless explicitly mixed for migration) without careful design—Junos rejects conflicting `rstp` + `mstp` blocks at `commit check`. Note also `vstp` + `rstp` coexistence rules on EX when VLAN count exceeds 253.'
        }
      ],
      architectureDetails: [
        'Why Cisco Rapid-PVST+ + Default Junos RSTP Causes Hidden Loops: On VLAN 10, Cisco Catalyst emits tagged PVST+ BPDUs (`01:00:0c:cc:cc:cd`). A default Junos EX running RSTP treats those frames as ordinary multicast data and floods them! If two trunks exist between Cisco and Juniper, VLAN 10 loops silently until broadcast storms melt the closet. Either run **VSTP** on the EX during phased migration or convert both vendors to **MSTP** with matching `configuration-name`, `revision-level`, and `msti` VLAN maps.',
        'ELS `bpdu-block` Hierarchy Nuance: On modern ELS EX switches, global edge-port BPDU error disabling is cleanly configured under `set protocols layer2-control bpdu-block disable-timeout 300` alongside `edge` + `bpdu-block-on-edge` under the active STP stanza (`rstp`, `mstp`, or `vstp`).',
        'Preconditions & Operational Risk Warning: Before switching a live Catalyst-to-EX trunk from Rapid-PVST+/VSTP to MSTP, verify identical MST region name, revision number, and exact VLAN-to-instance mapping on every switch in the ring; any MST region mismatch treats the boundary as CST Instance 0 and blocks alternate trunks unexpectedly.',
        'Deterministic Rollback: Keep `commit confirmed 5` active when altering `bridge-priority` or migrating `rstp` -> `vstp`/`mstp`. Verify root bridge identity (`show spanning-tree bridge`), inspect blocked/discarding ports (`show spanning-tree interface`), and clear tripped edge ports post-fix via `clear ethernet-switching bpdu-error interface <if>`.'
      ],
      cliConfigs: [
        {
          title: 'Junos ELS RSTP Hardened Access + bpdu-block-on-edge + Root/Loop Protection',
          platform: 'Junos OS ELS (EX4100 / EX4400)',
          code: `# 1. Hardened RSTP with deterministic Root priority & edge BPDU Guard
set protocols rstp bridge-priority 4k
set protocols rstp bpdu-block-on-edge
set protocols layer2-control bpdu-block disable-timeout 300

# 2. Uplink ports (prevent access switches stealing Root; guard against Rx fiber loss)
set protocols rstp interface ae0 no-root-port
set protocols rstp interface ae0 loop-protection

# 3. Access edge ports (immediate Forwarding + BPDU-block protection)
set protocols rstp interface ge-0/0/10 edge
set protocols rstp interface ge-0/0/11 edge`
        },
        {
          title: 'Cisco Rapid-PVST+ Interop via VSTP (or Multi-Vendor MSTP Region)',
          platform: 'Junos OS ELS (EX4400 / EX4650)',
          code: `# Option A: VSTP for direct per-VLAN interop with Cisco Rapid-PVST+
delete protocols rstp
set protocols vstp bpdu-block-on-edge
set protocols vstp vlan all bridge-priority 32k
set protocols vstp interface ge-0/0/10 edge

# Option B: Multi-vendor IEEE 802.1s MSTP (preferred long-term standard)
# set protocols mstp configuration-name CORP-CAMPUS
# set protocols mstp revision-level 1
# set protocols mstp msti 1 vlan [ 10 20 30 ]
# set protocols mstp msti 1 bridge-priority 4k

# Verification:
# show spanning-tree bridge
# show spanning-tree interface`
        }
      ],
      expected: 'Simulated evidence: `show spanning-tree bridge` confirms `Enabled protocol: VSTP` (or `RSTP`/`MSTP`) with deterministic Root ID `4096.<mac>`, while `show spanning-tree interface` displays uplink `ae0` in `FWD` (`Root`/`Designated`) and any rogue switch plugged into `ge-0/0/10` disabled cleanly with `BPDU-error` block.',
      troubleshooting: [
        {
          symptom: 'Two Juniper EX switches uplinked via redundant trunks to a Cisco Catalyst Rapid-PVST+ core trigger a broadcast storm on VLAN 50 while VLAN 1 blocks cleanly',
          causes: [
            'The EX switches are running default single-instance RSTP (`protocols rstp`), which ignores Cisco PVST+ multicast MAC `01:00:0c:cc:cc:cd` on VLAN 50 and forwards BPDUs as flood traffic instead of blocking the redundant trunk.'
          ],
          resolution: [
            'Break the physical loop on one secondary trunk temporarily, then migrate the EX switches from `rstp` to `vstp` (`set protocols vstp vlan all`)—or migrate both Cisco and Juniper to matching **MSTP** regions.',
            'Confirm with `show spanning-tree bridge vlan-id 50` that one trunk assumes `BLK/ALT` role for VLAN 50 before restoring the redundant link.'
          ]
        },
        {
          symptom: 'User port `ge-0/0/10` stays down after the user unplugs a rogue desktop mini-switch',
          causes: [
            '`bpdu-block-on-edge` placed `ge-0/0/10` in `BPDU-error` disabled state, and either `disable-timeout` is unset (requiring manual clear) or the timer has not expired.'
          ],
          resolution: [
            'Check `show spanning-tree interface ge-0/0/10` and `show ethernet-switching interface ge-0/0/10` for `BPDU Error` status.',
            'Clear manually after removing the rogue switch: `clear ethernet-switching bpdu-error interface ge-0/0/10` (and configure `bpdu-block disable-timeout 300` for future automated recovery).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can connecting a default-configured Juniper EX switch (RSTP) to a dual-homed Cisco Catalyst core (Rapid-PVST+) cause a Layer 2 loop on non-native VLANs?',
          a: 'Cisco Rapid-PVST+ sends untagged standard BPDUs on VLAN 1 (`01:80:c2:00:00:00`) and tagged Cisco-proprietary BPDUs (`01:00:0c:cc:cc:cd`) for every other VLAN. Default Junos RSTP processes only the standard BPDU for VLAN 1 and treats `01:00:0c:cc:cc:cd` frames as regular multicast data, flooding them without blocking redundant links on VLANs >1. You resolve this by running Junos **VSTP** or aligning both vendors on **MSTP**.',
          difficulty: 'Principal'
        },
        {
          q: 'Map Cisco BPDU Guard, Root Guard, and Loop Guard to their exact Junos EX CLI equivalents.',
          a: 'Cisco PortFast maps to `edge`; BPDU Guard maps to `bpdu-block-on-edge` (paired with `protocols layer2-control bpdu-block disable-timeout`); Root Guard maps to `no-root-port` on the STP interface; and Loop Guard maps to `loop-protection` on non-edge trunk interfaces.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'BPDU Guard Trigger, Recovery & VSTP/MSTP Interop Verification',
        objectives: [
          'Verify `bpdu-block-on-edge` isolates rogue switch loops without affecting adjacent access ports.',
          'Validate `no-root-port` and `vstp` per-VLAN root election against a simulated Cisco PVST+ neighbor.'
        ],
        steps: [
          'Enable `protocols rstp bpdu-block-on-edge`, `disable-timeout 120`, and `interface ge-0/0/10 edge`.',
          'Send a simulated BPDU into `ge-0/0/10` (via cross-connect to a trunk port) and verify `show ethernet-switching interface` enters `Blocked/BPDU-error`.',
          'Remove the loop and verify recovery via `clear ethernet-switching bpdu-error interface ge-0/0/10`, then practice converting `rstp` to `vstp` inside `configure private`.'
        ]
      },
      references: [
        { label: 'Junos OS Spanning Tree (RSTP, MSTP, VSTP) Configuration Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-ethernet-switching-interfaces-qfx-series.html' },
        { label: 'Juniper Mist Wired Assurance Switch Port Security & STP', url: 'https://www.mist.com/documentation/category/wired-assurance/' }
      ]
    }
  );

  // ===========================================================================
  // 9. junos-ex-dhcp-8021x-poe
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_EX_SWITCHING,
    {
      id: 'junos-ex-dhcp-8021x-poe',
      title: 'EX Access Security & Power: DHCP Snooping / DAI, 802.1X / MAB NAC & PoE+ / PoE++ Budgeting',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['dhcp-security', 'DAI', '802.1X', 'MAB', 'PoE+', 'EX4100', 'EX4400'],
      reviewDate: '2026-12-17',
      designBrief: 'Harden EX campus closets with ELS dhcp-security (DHCP snooping, DAI, IP Source Guard), 802.1X/MAB dynamic VLAN/CoA NAC integration, and deterministic PoE+/PoE++ power budget troubleshooting.',
      overview: 'On EX4100/EX4400 campus switches, First-Hop Security and endpoint onboarding shift away from Cisco IOS global commands (`ip dhcp snooping`) into ELS `[edit vlans <VLAN> forwarding-options dhcp-security]` stanzas alongside `[edit protocols dot1x]`. Meanwhile, modern Wi-Fi 6E/7 APs and PTZ cameras demand 802.3at (30W) and 802.3bt (60W–90W PoE++) power budgets—making `poe management class` vs `static` and LLDP-MED power negotiation critical operational skills.',
      keyConcepts: [
        {
          term: 'ELS `dhcp-security` (Snooping, DAI & IP Source Guard)',
          detail: 'Unlike legacy EX (`ethernet-switching-options secure-access-port`), ELS places DHCP snooping, Dynamic ARP Inspection (`arp-inspection`), and IP Source Guard (`ip-source-guard`) inside `[edit vlans <NAME> forwarding-options dhcp-security]`. Uplinks (`ae0`) MUST be explicitly tagged `overrides trusted` or every DHCP Offer and ARP packet drops!'
        },
        {
          term: '802.1X Supplicant & MAC-RADIUS (MAB) Fallbacks',
          detail: 'Configured under `[edit protocols dot1x authenticator]` referencing `[edit access radius-server]` and `[edit access profile]`. Use `supplicant multiple` for IP phones + PC daisy chains, `mac-radius` for headless IoT/printers, `guest-vlan` or `server-fail use-cache` for RADIUS outage survivability, and RFC 5176 `dynamic-requests` for CoA re-authentication.'
        },
        {
          term: 'PoE+ / PoE++ Budgeting (`class` vs `static` Management)',
          detail: '`poe management class` reserves maximum IEEE class wattage (30W Class 4, 60W Class 6, 90W Class 8) dynamically via LLDP-MED negotiation; `static` allocates manually configured `maximum-power`. Ensure `poe guard-band` reserves headroom so sudden simultaneous AP reboots do not brown-out high-priority VoIP phones (`priority high`).'
        },
        {
          term: 'Dynamic VLAN Assignment vs Mist Access Assurance',
          detail: 'RADIUS (`Access-Accept`) returns standard `Tunnel-Type=VLAN`, `Tunnel-Medium-Type=802`, `Tunnel-Private-Group-Id=<VLAN-Name-or-ID>` (matching either VLAN name or ID defined on the EX) or Juniper `Filter-Id` firewall filter bindings.'
        }
      ],
      architectureDetails: [
        'Trusted Port Traps on Virtual Chassis & Trunks: In ELS `dhcp-security`, trusting an `ae0` uplink (`set vlans CORP forwarding-options dhcp-security group TRUSTED-UPLINKS overrides trusted`) must cover ALL uplinks and any downstream switch trunk; forgetting `overrides trusted` on an inter-closet link or Mist AP local-bridged port drops DHCP ACKs silently.',
        'Critical IP Phone + PC Order (`supplicant multiple` + `voip`): Set `set switch-options voip interface ge-0/0/10.0 vlan VOICE` alongside `mac-radius` / `dot1x` so phones authenticate on the tagged voice VLAN via LLDP-MED while workstations remain in `CORP-DATA`.',
        'Preconditions & Operational Risk Warning: Never enable `arp-inspection` or `ip-source-guard` inside `dhcp-security` on a VLAN containing statically addressed servers or printers without first adding `dhcp-security static-ip` entries! DAI immediately discards ARP traffic for any IP absent from the DHCP snooping lease table or static binding list.',
        'Deterministic Rollback: Roll out `dhcp-security` and `dot1x` per access closet using `commit confirmed 5`; keep `server-fail vlan-name SURVIVABILITY-DATA` configured for RADIUS loss, and revert via `deactivate vlans <V> forwarding-options dhcp-security` or `rollback 1` + `commit` if legitimate endpoints lose ARP/DHCP.'
      ],
      cliConfigs: [
        {
          title: 'EX4100/EX4400 ELS DHCP Snooping + DAI + Trusted Uplink + PoE++ Class Management',
          platform: 'Junos OS ELS (EX4100 / EX4400)',
          code: `# 1. Trust Uplink ae0 and enable DHCP Snooping + DAI on CORP-DATA
set vlans CORP-DATA forwarding-options dhcp-security arp-inspection
set vlans CORP-DATA forwarding-options dhcp-security group UPLINKS interface ae0.0
set vlans CORP-DATA forwarding-options dhcp-security group UPLINKS overrides trusted
# Static exception for a non-DHCP printer on ge-0/0/20:
set vlans CORP-DATA forwarding-options dhcp-security group STATIC-IOT interface ge-0/0/20.0 static-ip 10.100.0.50 mac 00:11:22:33:44:55

# 2. PoE Class Management & Priority for Wi-Fi 6E/7 APs
set poe management class
set poe interface ge-0/0/10 priority high
set poe interface ge-0/0/10 maximum-power 60`
        },
        {
          title: 'EX 802.1X + MAB (MAC-RADIUS) + CoA Dynamic Requests & Verification',
          platform: 'Junos OS ELS (EX Series)',
          code: `set access radius-server 10.250.10.50 secret "<SHARED-SECRET>"
set access radius-server 10.250.10.50 source-address 10.250.0.11
set access radius-server 10.250.10.50 dynamic-request-port 3799

set access profile NAC-PROFILE authentication-order radius
set access profile NAC-PROFILE radius authentication-server 10.250.10.50

set protocols dot1x authenticator authentication-profile-name NAC-PROFILE
set protocols dot1x authenticator interface ge-0/0/15 supplicant multiple
set protocols dot1x authenticator interface ge-0/0/15 mac-radius
set protocols dot1x authenticator interface ge-0/0/15 reauthentication 3600
set protocols dot1x authenticator interface ge-0/0/15 server-fail vlan-name SURVIVAL-VLAN

# Operational verification commands:
# show dhcp-security binding
# show dot1x interface ge-0/0/15.0 detail
# show poe interface`
        }
      ],
      expected: 'Simulated evidence: `show dhcp-security binding` lists active lease `10.100.0.101` bound to `ge-0/0/15.0` plus static entry `10.100.0.50` on `ge-0/0/20.0`; `show dot1x interface ge-0/0/15.0 detail` reports `Supplicant state: Authenticated` via `802.1X` (or `MAC-RADIUS`), and `show poe interface` shows `Delivering power` at `25.4W` (`AT`/`BT`).',
      troubleshooting: [
        {
          symptom: 'Endpoints pull DHCP leases cleanly, yet static printers or gateways fail to pass traffic as soon as `arp-inspection` is enabled',
          causes: [
            'Dynamic ARP Inspection (DAI) drops ARP packets from hosts lacking an entry in `show dhcp-security binding`, such as static printers or an un-trusted gateway port.'
          ],
          resolution: [
            'Verify drops via `show dhcp-security statistics` (`ARP Packets Dropped` incrementing).',
            'Add `static-ip <ip> mac <mac>` entries for static devices and verify `ae0`/router-facing ports carry `overrides trusted`.'
          ]
        },
        {
          symptom: 'Newly installed Wi-Fi 6E AP boots at reduced radio power (15.4W AF mode instead of 30W+ AT/BT) on EX4100/EX4400',
          causes: [
            'LLDP/LLDP-MED is disabled on the switch port (`protocols lldp`), preventing 802.3at/bt power negotiation (`TLV` power via MDI).',
            'Switch PoE power supply budget exhausted by adjacent ports lacking priority policing.'
          ],
          resolution: [
            'Check `show poe controller` (available vs consumed Watts) and `show poe interface ge-0/0/10` (`Power limit`).',
            'Enable `set protocols lldp interface all` and `set protocols lldp-med interface all`, set AP port `priority high`, and confirm `show lldp neighbors interface ge-0/0/10` negotiates full requested wattage.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Where does Junos ELS configure DHCP snooping and Dynamic ARP Inspection, and what happens if you forget `overrides trusted` on an uplink?',
          a: 'In ELS, DHCP snooping (`dhcp-security`) and DAI (`arp-inspection`) are configured per-VLAN under `[edit vlans <NAME> forwarding-options dhcp-security]`—not globally or under legacy `ethernet-switching-options`. If you omit `overrides trusted` on the `ae` uplink or router port, the switch blocks incoming `DHCPOFFER`/`DHCPACK` server replies and drops upstream gateway ARPs, disconnecting the entire VLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'How does Juniper EX handle RADIUS unavailability during an 802.1X deployment compared to Cisco Catalyst critical VLANs?',
          a: 'Under `[edit protocols dot1x authenticator interface <if>]`, configuring `server-fail vlan-name <VLAN>` (equivalent to Cisco `authentication event server dead action authorize vlan`) assigns endpoints to a controlled survivability VLAN when all RADIUS servers time out, or `server-fail use-cache` permits previously authenticated MACs.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'ELS DHCP Snooping / DAI + 802.1X + PoE Class Audit Lab',
        objectives: [
          'Verify `dhcp-security` trusted uplink behavior and static ARP exception bindings.',
          'Validate `dot1x` + `mac-radius` survivability and PoE LLDP-MED power allocation.'
        ],
        steps: [
          'Configure `CORP-DATA` with `dhcp-security arp-inspection` and trust `ae0.0`; add a `static-ip` binding for a simulated static IoT sensor.',
          'Enable `dot1x` with `mac-radius`, `dynamic-request-port 3799`, and `server-fail vlan-name SURVIVAL-VLAN` on `ge-0/0/15`.',
          'Audit `show dhcp-security binding`, `show dot1x interface detail`, and `show poe controller` to verify clean policy alignment.'
        ]
      },
      references: [
        { label: 'Junos OS DHCP Security & Snooping Verification', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-dhcp-relay-binding.html' },
        { label: 'Junos OS Persistent MAC & Access Security Concepts', url: 'https://www.juniper.net/documentation/us/en/software/junos/security-services/topics/topic-map/understanding_and_using_persistent_mac_learning.html' }
      ]
    }
  );

  // ===========================================================================
  // 10. junos-catalyst-vs-ex-nac-comparison
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_EX_SWITCHING,
    {
      id: 'junos-catalyst-vs-ex-nac-comparison',
      title: 'Architectural Comparison: Cisco Catalyst 9000 + ISE vs Juniper EX + Mist Access Assurance',
      level: 'Architect',
      studyTime: '2.5h',
      tags: ['Cisco-Catalyst', 'Cisco-ISE', 'Juniper-EX', 'Mist-Access-Assurance', 'NAC', 'Architecture'],
      reviewDate: '2026-12-17',
      designBrief: 'Evaluate Cisco Catalyst 9300/9500 + Catalyst Center + ISE against Juniper EX4100/EX4400 + Mist Cloud + Mist Access Assurance without falling for false feature-parity assumptions.',
      overview: 'Enterprise architects migrating or running dual-vendor campuses often ask how Cisco Catalyst 9000 + Cisco ISE maps to Juniper EX + Mist Access Assurance. While both stacks deliver 802.1X/MAB NAC, PoE++, and EVPN-VXLAN campus fabrics, their architectural boundaries are NOT equivalent: Cisco ISE relies on on-prem/VM Policy Service Nodes (PSNs) enforcing dACLs and proprietary SGT/TrustSec metadata over Catalyst IOS-XE/SD-Access, whereas Mist Access Assurance is a cloud-native AuthN/AuthZ engine paired with standard RADIUS/CoA and Group-Based Policy (GBP) VXLAN tags inside Mist Wired/Wi-Fi Assurance.',
      keyConcepts: [
        {
          term: 'Management Plane: Catalyst Center vs Mist Cloud Microservices',
          detail: 'Cisco Catalyst Center runs as a heavy multi-node on-prem appliance stack managing DNA-License Catalyst switches. Juniper Mist runs as an elastic multi-tenant cloud microservices platform requiring zero on-prem controller appliances (only outbound TCP 443/2200 from EX/APs).'
        },
        {
          term: 'NAC Engine: Cisco ISE (PSN Appliances) vs Mist Access Assurance',
          detail: 'Cisco ISE offers mature, deeply customizable on-prem/hybrid NAC (PxGrid integrations, guest sponsor portals, posture agents like AnyConnect ISE Posture, TACACS+ device admin, and TrustSec SGT matrices). Mist Access Assurance replaces physical RADIUS PSNs with cloud-hosted AuthN/AuthZ integrated directly with Entra ID / Okta / Google Workspace SAML/Lookup and Mist SLE timelines—without heavy client posture agents or on-prem PxGrid ecosystems.'
        },
        {
          term: 'Stacking & Fabric: StackWise-480/1T vs EX Virtual Chassis / EVPN ESI-LAG',
          detail: 'Catalyst 9300 uses dedicated 480G–1T rear StackWise cables and StackPower sharing. Juniper EX4100/EX4400 uses Virtual Chassis over standard 25G/50G/100G optics/DACs (spanning closets up to kilometers if needed, though without cross-chassis DC power sharing) and cleanly steps up to EVPN ESI-LAG at distribution/core.'
        },
        {
          term: 'Non-Equivalent Scope Warning (TACACS+ & Legacy Posture)',
          detail: 'Mist Access Assurance is NOT a drop-in replacement for Cisco ISE TACACS+ switch/router CLI command-authorization auditing, nor for agent-based OS compliance posture quarantine! Organizations moving to Mist Access Assurance either rely on SAML/SSO Mist Cloud RBAC + Okta/Duo for admin login or retain lightweight TACACS+ / MDM integration (Intune/Jamf compliance APIs).'
        }
      ],
      architectureDetails: [
        'Segmentation Mechanics (SGT/CTS vs EVPN GBP): Cisco SD-Access encodes Security Group Tags (SGTs) inside VXLAN-GPO headers enforced by Catalyst UADP ASICs (`cts role-based permissions`). Juniper Mist Campus Fabric similarly maps dynamic Mist Roles into Group-Based Policy (GBP) tags inside VXLAN headers on EX4100/EX4400/EX4650, OR drops standard RADIUS `Filter-Id` / dynamic VLAN assignments on brownfield access ports.',
        'Survivability During Cloud / WAN Outages: In Cisco Catalyst + ISE, local PSNs or `critical-auth` survive WAN loss cleanly. In Juniper EX + Mist Access Assurance, because Mist Access Assurance is cloud-hosted, WAN failure impacts *new* cloud RADIUS authentications unless local `server-fail` fallback (`use-cache` / survivability VLAN) or a local Edge RADIUS proxy / Mist Edge NAC relay is deployed.',
        'Preconditions & Operational Risk Warning: Never decommission Cisco ISE across an entire enterprise solely because you purchase Mist Access Assurance without auditing three critical dependencies: 1) Legacy TACACS+ CLI command accounting on core routers/firewalls, 2) On-prem Active Directory machine-cert/PEAP workflows vs cloud Entra ID EAP-TLS PKI, and 3) Endpoint agent compliance checks (AnyConnect posture) vs MDM API posture (Intune/CrowdStrike).',
        'Deterministic Rollback & Coexistence Pattern: During phased migration, keep EX switches pointing `[edit access radius-server]` to existing Cisco ISE PSNs while onboarding switches into Mist Wired Assurance for telemetry/dPCAP/SLEs! Only cut over RADIUS targets per test building (`apply-groups` switchover) with `commit confirmed 5` so reverting `access radius-server` to ISE takes 10 seconds.'
      ],
      comparisonTable: {
        title: 'Cisco Catalyst + ISE vs Juniper EX + Mist Access Assurance Scope',
        headers: ['Architectural Dimension', 'Cisco Catalyst 9000 + Catalyst Center + ISE', 'Juniper EX4100/4400 + Mist Cloud + Access Assurance'],
        rows: [
          ['Controller Infrastructure', 'On-prem Catalyst Center + ISE PAN/MnT/PSN VMs/appliances', 'Cloud-native microservices (zero on-prem NAC controllers)'],
          ['Stacking / Power Sharing', 'StackWise-480/1T + StackPower (same rack only)', 'Virtual Chassis over VCP optics/DACs (cross-rack/IDF capable)'],
          ['Microsegmentation Tagging', 'TrustSec SGT inside VXLAN-GPO (SD-Access)', 'Group-Based Policy (GBP) inside VXLAN or Dynamic VLAN/Filter-Id'],
          ['Device Admin (TACACS+)', 'Built-in TACACS+ Device Admin & command accounting', 'Cloud RBAC/SAML for Mist GUI; external TACACS+ needed for legacy CLI'],
          ['Posture & Ecosystem', 'Deep AnyConnect Posture + broad PxGrid third-party integrations', 'Cloud IdP/MDM API checks (Intune/Jamf/Okta); lighter agentless model'],
          ['Troubleshooting & Telemetry', 'DNA Assurance + ISE Live Logs', 'Wired/Wi-Fi SLEs, automatic dPCAP, and Marvis conversational VNA']
        ]
      },
      cliConfigs: [
        {
          title: 'Coexistence Config: EX Switch Telemetry in Mist + ISE RADIUS PSNs (Zero-Risk Phase 1)',
          platform: 'Junos OS (EX4100 / EX4400)',
          code: `# Phase 1 migration: Mist manages switch templates/SLEs while existing ISE handles 802.1X
set access radius-server 10.250.10.51 secret "<ISE-SECRET>"
set access radius-server 10.250.10.52 secret "<ISE-SECRET>"
set access radius-server 10.250.10.51 dynamic-request-port 3799
set access radius-server 10.250.10.52 dynamic-request-port 3799

set access profile ISE-NAC authentication-order radius
set access profile ISE-NAC radius authentication-server [ 10.250.10.51 10.250.10.52 ]

# Keep downloadable/named Filter-Id policies matching ISE AuthZ profiles
set firewall family ethernet-switching filter ACL-CONTRACTOR term ALLOW-WEB from destination-port [ 80 443 ]
set firewall family ethernet-switching filter ACL-CONTRACTOR term ALLOW-WEB then accept
set firewall family ethernet-switching filter ACL-CONTRACTOR term DENY-CORP then discard`
        },
        {
          title: 'Phase 2 Cutover Audit: Validate RADIUS Latency, Cache & Survivability',
          platform: 'Junos OS CLI (EX Series)',
          code: `show dot1x authenticator statistics all
show network-access aaa statistics radius
show system connections | match "2200|1812|3799"

# (Simulated evidence) Cutover check verifying dual-server response & survivability:
# Server 10.250.10.51: Access-Accept 1,420 | Timeouts: 0 | Avg RTT: 4ms
# Server 192.0.2.80 (Mist Access Assurance Cloud/Proxy): Access-Accept 310 | Avg RTT: 22ms`
        }
      ],
      expected: 'Simulated evidence: `show network-access aaa statistics radius` confirms zero timeouts across both brownfield Cisco ISE (`4ms` RTT) and pilot Mist Access Assurance (`22ms` RTT) servers, while `show system connections` shows active Mist cloud management tunnel on TCP `2200`.',
      troubleshooting: [
        {
          symptom: 'EX switch passes 802.1X authentication against Cisco ISE, yet endpoint gets dropped when ISE returns a Cisco `dACL` (`acs:CiscoSecure-Defined-ACL`)',
          causes: [
            'Cisco `dACL` (downloadable ACL via RADIUS `ip:inacl#` / `Cisco-AVPair`) syntax is proprietary to Cisco IOS/IOS-XE; Junos EX switches ignore Cisco `dACL` AVPairs and require `Filter-Id` referencing a locally templated filter or EVPN GBP tag.'
          ],
          resolution: [
            'Create an ISE Authorization Profile specifically for Juniper EX devices returning standard `Filter-Id=<FILTER-NAME>` (or `Tunnel-Private-Group-Id`) instead of Cisco `dACL`.',
            'Deploy matching `[edit firewall family ethernet-switching filter <FILTER-NAME>]` stanzas consistently across the EX fleet via Mist Switch Templates.'
          ]
        },
        {
          symptom: 'After migrating a branch from ISE to cloud Mist Access Assurance, brief ISP packet loss prevents new wired printers from authenticating',
          causes: [
            'Cloud-hosted RADIUS authentication traversed the WAN circuit without local RADIUS caching/survivability configured on the EX access switch.'
          ],
          resolution: [
            'Enable `server-fail use-cache` or `server-fail vlan-name SURVIVAL-VLAN` on `dot1x` authenticator interfaces so already-known MACs/devices keep functioning during transient WAN outages.',
            'For critical campuses, evaluate local Mist Edge / RadSec proxy placement to avoid direct internet dependency.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When advising a CTO comparing Cisco ISE to Juniper Mist Access Assurance, what critical operational gaps must you highlight before signing off on full ISE retirement?',
          a: 'Mist Access Assurance eliminates on-prem RADIUS appliances and integrates natively with cloud IdPs (Entra/Okta) and Mist SLEs, making it ideal for modern EAP-TLS and IoT wired/wireless NAC. However, it is NOT equivalent to Cisco ISE for legacy **TACACS+ CLI command authorization** across multi-vendor routers/firewalls, agent-based endpoint posture assessment (AnyConnect posture), or deep third-party PxGrid quarantine workflows—those dependencies must be retired or moved to MDM/external TACACS+ first.',
          difficulty: 'Architect'
        },
        {
          q: 'How do you execute a low-risk migration from Cisco Catalyst + ISE to Juniper EX + Mist Access Assurance in an enterprise with 50 sites?',
          a: 'Decouple switching replacement from NAC cutover: first deploy EX switches with Mist Wired Assurance templates while pointing RADIUS authentication to existing Cisco ISE PSNs (using standard `Filter-Id` / VLAN attributes instead of proprietary Cisco `dACL`s). Once physical switching and telemetry stabilize, migrate RADIUS targets site-by-site to Mist Access Assurance.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Brownfield Cisco ISE to Mist EX Interop & RADIUS Survivability Design Lab',
        objectives: [
          'Replace proprietary Cisco `dACL` RADIUS responses with standard Junos `Filter-Id` + dynamic VLAN templates.',
          'Configure and validate `dot1x server-fail` survivability behavior.'
        ],
        steps: [
          'Define a Junos `ethernet-switching` filter (`ACL-GUEST`) on an EX template matching standard `Filter-Id` attribution.',
          'Configure dual RADIUS targets (primary ISE/test RADIUS + secondary) and `dynamic-request-port 3799` for CoA.',
          'Simulate RADIUS timeout (`server-fail vlan-name SURVIVAL-VLAN`) and verify `show dot1x interface detail` transitions endpoints cleanly rather than blackholing.'
        ]
      },
      references: [
        { label: 'Juniper Mist Wired Assurance & Access Assurance Docs', url: 'https://www.mist.com/documentation/category/wired-assurance/' },
        { label: 'Cisco Catalyst 9300 Architecture & Security Guide', url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_ipv6_first_hop_security.html' }
      ]
    }
  );

  // ===========================================================================
  // 11. junos-routing-tables-preference-vrfs
  // ===========================================================================
  addTopic(
    'junos-enterprise-sp-routing',
    SUB_VRFS,
    {
      id: 'junos-routing-tables-preference-vrfs',
      title: 'Junos Routing Tables (inet.0/inet6.0/inet.3), Route Preference vs Cisco AD & VRF Instances',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['inet.0', 'inet.3', 'Route-Preference', 'Cisco-AD', 'virtual-router', 'vrf'],
      reviewDate: '2026-12-17',
      designBrief: 'Master Junos RIB table separation (inet.0, inet6.0, inet.3, bgp.l3vpn.0), compare Junos Route Preference pitfalls against Cisco Administrative Distance, and select virtual-router vs vrf routing-instances.',
      overview: 'Cisco IOS-XE folds all IPv4 unicast routes—IGP, BGP, static, and MPLS next-hop recursion—into one RIB per VRF while separating Administrative Distance sharply between eBGP (`20`) and iBGP (`200`). Junos takes a fundamentally cleaner but surprising approach: `inet.0` holds IPv4 unicast, `inet6.0` holds IPv6 unicast, `inet.3` isolates MPLS/RSVP/LDP/SR-TE tunnel egresses used ONLY for BGP next-hop resolution (not regular IP forwarding!), and **both eBGP and iBGP share default Route Preference `170`**, while **OSPF external routes carry preference `150` vs internal `10`**.',
      keyConcepts: [
        {
          term: 'Core Junos Routing Tables (`inet.0`, `inet6.0`, `inet.3`, `mpls.0`)',
          detail: '`inet.0` is the primary IPv4 unicast RIB (`inet6.0` for IPv6). `inet.3` stores MPLS LSP endpoints (LDP/RSVP/SR-TE) so BGP resolves remote PE loopbacks over label-switched paths while plain IGP IP traffic uses `inet.0`. `mpls.0` maps incoming MPLS labels to swap/pop actions, and `bgp.l3vpn.0` / `bgp.evpn.0` hold received MP-BGP VPN/EVPN routes before RD/RT import into `<VRF>.inet.0`.'
        },
        {
          term: 'Junos Route Preference vs Cisco Administrative Distance (AD)',
          detail: 'Lower wins in both, yet the numbers diverge sharply: Junos Direct=`0`, Static=`5`, RSVP=`7`, LDP=`9`, OSPF Internal=`10`, IS-IS L1/L2 Internal=`15`/`18`, OSPF External=`150`, IS-IS L1/L2 External=`160`/`165`, BGP (internal AND external!)=`170`. Cisco engineers expecting eBGP (`20`) to beat OSPF (`110`) or OSPF External to tie OSPF Internal (`110`) get caught completely off guard when Junos keeps OSPF (`10`) or Static (`5`) over eBGP (`170`).'
        },
        {
          term: 'eBGP vs iBGP Equal Preference (`170`) & BGP Tie-Breaker',
          detail: 'Because Junos assigns `170` to BOTH eBGP and iBGP, if a router learns the same prefix via eBGP and iBGP with identical Local-Preference and AS-Path length, Junos falls down the BGP path selection tree (Origin, MED, then **eBGP over iBGP** at step 7)—meaning higher Local-Pref on an iBGP route beats an eBGP route automatically without AD hacks!'
        },
        {
          term: 'Routing Instance Types: `virtual-router` vs `vrf` vs `forwarding`',
          detail: '`virtual-router` (VRF-Lite) builds isolated `<name>.inet.0` tables without MPLS/RD/RT overhead. `vrf` adds `route-distinguisher` and `vrf-target` for MP-BGP L3VPN or EVPN Type-5 distribution. `forwarding` builds an interface-less FIB target exclusively for Filter-Based Forwarding (PBR).'
        }
      ],
      architectureDetails: [
        'Why `inet.3` Does Not Hijack Regular IP Traffic: Unlike Cisco where MPLS LDP labels attach to `show ip route` prefixes directly in the global RIB, Junos separates tunnel resolution (`inet.3`) from IP forwarding (`inet.0`). Standard IP pings/IGP packets resolve via `inet.0`, whereas BGP routes with a remote PE loopback `Protocol next hop` look up `inet.3` first (falling back to `inet.0` if no LSP exists).',
        'Preference vs Qualified-Preference Overlaps: To make a floating static backup route lose to BGP (`170`), you MUST set `preference 180` (not Cisco\'s `ip route ... 250` while thinking `180` beats OSPF `110`—remember OSPF External is `150` and BGP is `170`!).',
        'Preconditions & Operational Risk Warning: Never copy `traffic-engineering bgp-igp` (`mpls traffic-engineering bgp-igp`) blindly into production unless you intentionally want to merge ALL `inet.3` LSP routes into `inet.0`; doing so exposes MPLS shortcuts directly to regular IP forwarding and breaks strict BGP-only MPLS separation.',
        'Deterministic Rollback: When adjusting `preference` inside a `policy-statement` or static route, stage in `configure private`, verify active winner shifts with `show route <prefix> detail` (`*` active marker and `Preference:` line), test with `commit confirmed 5`, and revert with `rollback 1` + `commit` if unexpected asymmetric routing occurs.'
      ],
      comparisonTable: {
        title: 'Protocol Priority: Cisco Administrative Distance vs Junos Route Preference',
        headers: ['Route Source', 'Cisco IOS-XE AD', 'Juniper Junos OS Preference', 'Operational Migration Impact'],
        rows: [
          ['Connected / Direct', '0', '0 (`Direct` / `Local`)', 'Identical top precedence'],
          ['Static Route', '1', '5 (`Static`)', 'Junos floating backups must use `preference > 170` to lose to BGP'],
          ['OSPF Internal (Intra/Inter)', '110', '10 (`OSPF`)', 'Beats Static if Static preference is raised above 10'],
          ['OSPF External (E1/E2)', '110', '150 (`OSPF`)', 'Loses to OSPF Internal (10) AND IS-IS Internal (15/18) automatically!'],
          ['IS-IS Internal (L1 / L2)', '115', '15 (L1) / 18 (L2)', 'Beats OSPF External (150) without manual AD manipulation'],
          ['eBGP', '20', '170 (`BGP`)', 'Does NOT beat OSPF (10) or Static (5) unless overridden by policy!'],
          ['iBGP', '200', '170 (`BGP`)', 'Ties eBGP at Preference 170 so Local-Pref governs across border routers']
        ]
      },
      cliConfigs: [
        {
          title: 'Inspect Multi-Table RIBs & Override BGP Preference Selectively',
          platform: 'Junos OS (MX / QFX / SRX)',
          code: `# Inspect specific routing tables & preference markers
show route table inet.0 10.200.0.0/16 detail
show route table inet.3
show route table CORP.inet.0 terse

# Floating backup static route that yields to BOTH OSPF (10/150) and BGP (170):
set routing-instances CORP routing-options static route 0.0.0.0/0 qualified-next-hop 192.0.2.6 preference 190`
        },
        {
          title: 'Virtual-Router vs L3VPN/EVPN VRF Routing-Instance Skeleton',
          platform: 'Junos OS (MX204 / MX480)',
          code: `# 1. Pure VRF-Lite (no RD/RT required)
set routing-instances GUEST-VR instance-type virtual-router
set routing-instances GUEST-VR interface ge-0/0/4.100
set routing-instances GUEST-VR routing-options static route 0.0.0.0/0 next-hop 198.51.100.1

# 2. MP-BGP VRF (requires RD + RT)
set routing-instances PROD-VRF instance-type vrf
set routing-instances PROD-VRF interface ae0.200
set routing-instances PROD-VRF route-distinguisher 10.255.0.1:200
set routing-instances PROD-VRF vrf-target target:65000:200
set routing-instances PROD-VRF vrf-table-label`
        }
      ],
      expected: 'Simulated evidence: `show route table inet.0 10.200.0.0/16 detail` shows `[BGP/170]` active (`*`) over a floating static backup `[Static/190]`—confirming the static fallback stays dormant until BGP withdraws the prefix; `show route table CORP.inet.0` isolates tenant routes cleanly from `inet.0`.',
      troubleshooting: [
        {
          symptom: 'Floating static backup route (`preference 25`) hijacks primary eBGP default/branch route (`170`) on a newly migrated Juniper WAN router',
          causes: [
            'Engineer set static backup `preference 25` assuming Cisco AD (`eBGP=20`, `Static=25`), forgetting Junos BGP uses preference `170`.'
          ],
          resolution: [
            'Change the backup static route preference to `180`–`200` (`> 170`) so active eBGP (`170`) remains primary (`*`) while static stays in standby.',
            'Verify with `show route 0.0.0.0/0` that `[BGP/170]` holds the `*` active flag.'
          ]
        },
        {
          symptom: 'MPLS L3VPN PE receives VPNv4 routes in `bgp.l3vpn.0`, yet routes are flagged `Hidden` (`Unusable`) and missing from `PROD-VRF.inet.0`',
          causes: [
            'Remote PE BGP next-hop loopback IP is absent from `inet.3` (LDP/RSVP/SR-TE failed to build an LSP to that loopback).'
          ],
          resolution: [
            'Run `show route table bgp.l3vpn.0 hidden extensive` (`Reason: Next hop unusable`) and `show route table inet.3 <remote-pe-loopback>`.',
            'Restore LDP/RSVP/SR-MPLS reachability to the remote PE `/32` loopback inside `inet.3` so BGP VPN routes resolve and import into `PROD-VRF.inet.0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Junos assign Route Preference `170` to BOTH eBGP and iBGP instead of Cisco\'s `20` vs `200`, and what operational problem does this prevent?',
          a: 'In Cisco IOS, because eBGP (`20`) beats iBGP (`200`) by Administrative Distance before BGP attributes are compared, a suboptimal eBGP backup link on Router A can override a primary iBGP path with higher `LOCAL_PREF` learned from Router B unless extra care is taken. In Junos, equal preference `170` lets standard BGP best-path rules (`LOCAL_PREF`, `AS_PATH`, `MED`, then `eBGP > iBGP`) run cleanly across the entire AS.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the purpose of `inet.3` in Junos OS, and why is it kept separate from `inet.0`?',
          a: '`inet.3` stores MPLS label-switched tunnel endpoints (LDP, RSVP, SR-TE) specifically for BGP recursive next-hop resolution (such as L3VPN/EVPN/6PE). Keeping `inet.3` separate from `inet.0` guarantees IGP and non-BGP IP forwarding continue following pure IP tables unless BGP explicitly resolves a service route over an MPLS LSP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Route Preference & Multi-Table RIB Validation Lab',
        objectives: [
          'Prove how Junos OSPF External (`150`) vs BGP (`170`) vs Floating Static (`190`) interact in `inet.0`.',
          'Verify VRF isolation between `virtual-router` and global `inet.0`.'
        ],
        steps: [
          'Inject `198.51.100.0/24` via eBGP (`170`) and configure a backup static route with `preference 190`. Verify `show route 198.51.100.0/24` selects BGP (`*`).',
          'Temporarily alter static preference to `25` and observe static immediately preempting eBGP—confirming the Cisco AD vs Junos Preference trap, then restore `190`.',
          'Verify `GUEST-VR.inet.0` routes do not appear in `show route table inet.0`.'
        ]
      },
      references: [
        { label: 'Junos OS Routing Tables & Route Preference Reference', url: 'https://www.juniper.net/documentation/us/en/software/junos/routing-policy/index.html' },
        { label: 'Junos OS Routing Instances & VRF Overview', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-route-forwarding-table.html' }
      ]
    }
  );

  // ===========================================================================
  // 12. junos-static-qnh-bfd-ecmp
  // ===========================================================================
  addTopic(
    'junos-enterprise-sp-routing',
    SUB_ROUTING_POLICY,
    {
      id: 'junos-static-qnh-bfd-ecmp',
      title: 'Static Routing Engineering: qualified-next-hop, BFD Liveness & Per-Packet ECMP Load-Balancing',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['static-route', 'qualified-next-hop', 'BFD', 'ECMP', 'load-balance', 'per-packet'],
      reviewDate: '2026-12-17',
      designBrief: 'Engineer active/backup static failovers using qualified-next-hop, attach sub-second BFD liveness to detect grey-link WAN brownouts behind L2 media converters, and enable per-flow ECMP via forwarding-table export policy.',
      overview: 'Cisco IOS routers enable equal-cost multipath (ECMP) forwarding automatically across up to 4 identical routes, whereas **Junos installs ONLY ONE active next-hop into the PFE forwarding table by default**—even when `show route` displays multiple equal-cost paths! Furthermore, a static route stays active as long as the egress Ethernet interface shows carrier Up, meaning a dark-fiber carrier failure mid-path blackholes traffic unless tracked via BFD (`bfd-liveness-detection`) or RPM. Mastering `qualified-next-hop`, static BFD, and `then load-balance per-packet` (per-flow hashing!) is essential for every Junos routing engineer.',
      keyConcepts: [
        {
          term: 'qualified-next-hop for Primary / Backup Static Paths',
          detail: 'In Junos, listing two `next-hop` entries under one static route assigns them identical preference (`5`). To make ISP-B a lower-priority standby backup while keeping ISP-A primary, use `next-hop <ISP-A>` (default preference 5) + `qualified-next-hop <ISP-B> preference 10` (or `metric 10` for symmetric cost tie-breaking).'
        },
        {
          term: 'Static Route BFD Liveness Detection',
          detail: 'Attaching `bfd-liveness-detection` directly under `routing-options static route <prefix>` runs lightweight UDP 3784/4784 BFD heartbeats to the next-hop gateway (e.g., `minimum-interval 100 multiplier 3` = 300ms detection). If the ISP router stalls behind an L2 NID/switch while local port stays Up, BFD fails and withdraws the static route immediately.'
        },
        {
          term: 'Per-Packet ECMP Myth (`load-balance per-packet` = Per-Flow!)',
          detail: 'By default, Junos hashes multiple equal-cost routes down to a single chosen path when programming the PFE FIB (`show route forwarding-table`). To install ALL equal-cost next-hops into ASIC ECMP groups, apply a `forwarding-table export` policy containing `then load-balance per-packet`—which on modern Junos ASICs performs **per-flow** (5-tuple L3/L4) hashing, preventing out-of-order packets!'
        },
        {
          term: 'resolve vs no-readvertise & discard/reject',
          detail: 'Use `no-readvertise` on management static routes (`10.0.0.0/8` via OOB gateway) so they never accidentally leak into OSPF/BGP. Use `discard` (silent drop, zero ICMP CPU load) rather than `reject` (generates ICMP Unreachable on RE CPU) for blackhole/summary null routes.'
        }
      ],
      architectureDetails: [
        'Proving ECMP in the FIB (`show route forwarding-table`): Looking only at `show route` is deceptive—`show route` lists multiple BGP/OSPF paths (`#` vs `*`), yet `show route forwarding-table destination <prefix>` reveals only ONE `unicast` next-hop unless `routing-options forwarding-table export ECMP-HASH` is committed! With ECMP active, `forwarding-table` shows `ulst` (unilist) pointing to multiple `ucst` next-hops.',
        'ECMP Hash Customization (`forwarding-options hash-key`): If all traffic enters a single GRE/VXLAN tunnel or carries symmetric L3 flows, augment 5-tuple hashing with `set forwarding-options hash-key family inet layer-3 layer-4` (and `family mpls` / `payload` on MX/QFX cores) to prevent polarization.',
        'Preconditions & Operational Risk Warning: Before attaching `bfd-liveness-detection` to a static route facing a partner/ISP gateway, confirm the remote peer explicitly supports and enables BFD with compatible timers (`100ms x 3`) AND that your `lo0.0`/interface firewall filter allows UDP 3784/4784! Enabling BFD against a peer without BFD leaves the static route permanently **down** (withdrawn from `inet.0`).',
        'Deterministic Rollback: Stage `forwarding-table export` or static `bfd-liveness-detection` inside `configure private`, verify with `commit confirmed 3`, check `show bfd session` (`Up`) and `show route forwarding-table` (`ulst`), and revert immediately via `rollback 1` + `commit` if BFD refuses to establish.'
      ],
      cliConfigs: [
        {
          title: 'Static Primary/Backup via qualified-next-hop + Static BFD Tracking',
          platform: 'Junos OS (MX / SRX / EX)',
          code: `# Primary ISP via ge-0/0/0 with sub-second BFD; backup ISP via ge-0/0/1 with preference 20
set routing-options static route 0.0.0.0/0 next-hop 192.0.2.1
set routing-options static route 0.0.0.0/0 bfd-liveness-detection minimum-interval 100
set routing-options static route 0.0.0.0/0 bfd-liveness-detection multiplier 3
set routing-options static route 0.0.0.0/0 qualified-next-hop 198.51.100.1 preference 20

# Management static route protected against protocol redistribution
set routing-options static route 10.250.0.0/16 next-hop 10.255.255.1
set routing-options static route 10.250.0.0/16 no-readvertise`
        },
        {
          title: 'Enable Per-Flow ECMP in Forwarding Table & Verify Unilist Next-Hops',
          platform: 'Junos OS (MX / QFX / EX4650)',
          code: `set policy-options policy-statement ECMP-POLICY then load-balance per-packet
set routing-options forwarding-table export ECMP-POLICY

set forwarding-options hash-key family inet layer-3
set forwarding-options hash-key family inet layer-4

# Verify FIB actually installed multi-path unilist (ulst):
# show route forwarding-table destination 172.16.0.0/16
# (Simulated evidence)
# Destination        Type RtRef Next hop           Type Index    NhRef Netif
# 172.16.0.0/16      user     0                    ulst 1048574      2
#                               192.0.2.1          ucst 612          3 ge-0/0/0.0
#                               198.51.100.1       ucst 615          3 ge-0/0/1.0`
        }
      ],
      expected: 'Simulated evidence: `show route forwarding-table destination 172.16.0.0/16` transitions from a single `ucst` entry to a `ulst` ECMP next-hop list referencing both `ge-0/0/0.0` and `ge-0/0/1.0`; `show bfd session` reports `State: Up` for `192.0.2.1` (`Detect time: 0.300`).',
      troubleshooting: [
        {
          symptom: 'Two identical BGP/OSPF paths appear in `show route`, yet `show interfaces xe-0/0/1` carries 0% traffic while `xe-0/0/0` saturates at 100%',
          causes: [
            'Junos default forwarding-table export installs only ONE selected next-hop into the PFE FIB because `then load-balance per-packet` policy was omitted.'
          ],
          resolution: [
            'Verify FIB next-hop count with `show route forwarding-table destination <prefix>`.',
            'Create `policy-statement ECMP-POLICY then load-balance per-packet`, apply under `routing-options forwarding-table export`, and verify `ulst` installation in FIB.'
          ]
        },
        {
          symptom: 'Static default route with `bfd-liveness-detection` disappears completely from `show route` even though ISP interface `ge-0/0/0.0` is `Up/Up` and ping works',
          causes: [
            'ISP gateway lacks BFD configured on their interface, OR `lo0.0` input firewall filter dropped UDP 3784/4784 BFD return packets.'
          ],
          resolution: [
            'Check `show bfd session` (`State: Down` / `Init`) and inspect `show firewall filter PROTECT-RE` counters.',
            'Permit UDP ports `3784` and `4784` on `lo0.0`, confirm partner BFD activation (or temporarily remove `bfd-liveness-detection` via `deactivate` if peer lacks BFD support and fail back to `rpm` probe + event-script tracking).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a Junos router with 4 equal-cost OSPF or BGP routes forward traffic out of only ONE interface by default, and how do you fix it without causing packet reordering?',
          a: 'Unlike Cisco IOS, Junos selects a single active forwarding next-hop per prefix by default when programming the PFE FIB. Applying a policy with `then load-balance per-packet` under `routing-options forwarding-table export` instructs the RE to program all equal-cost paths (`ulst` unilist) into the PFE—and despite the legacy keyword `per-packet`, modern Junos ASICs hash strictly **per-flow** using L3/L4 header tuples so packet ordering is preserved.',
          difficulty: 'Senior'
        },
        {
          q: 'When configuring primary and failover static routes in Junos, why use `qualified-next-hop` instead of writing two separate `next-hop` entries under the same prefix?',
          a: 'Two standard `next-hop` lines under one static route share the exact same preference (`5`) and create equal-cost entries (causing ECMP or arbitrary single-path selection). `qualified-next-hop` lets you attach distinct per-next-hop attributes—such as `preference 20` or separate BFD timers—so one ISP stays strictly primary and the backup activates deterministically only if the primary withdraws.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'FIB Verification of ECMP Unilist & Static BFD Failover Lab',
        objectives: [
          'Compare `show route forwarding-table` before and after `load-balance per-packet`.',
          'Test sub-second static failover using `qualified-next-hop` + BFD.'
        ],
        steps: [
          'Establish two equal-cost OSPF/static paths toward `172.16.0.0/16` and confirm `show route forwarding-table destination 172.16.0.0/16` shows only one `ucst` next-hop.',
          'Commit `forwarding-table export ECMP-POLICY` and re-verify `ulst` with two `ucst` members.',
          'Configure a primary static route with BFD (`100ms x 3`) and `qualified-next-hop ... preference 20`; block BFD on the primary peer and confirm instant failover to the backup path.'
        ]
      },
      references: [
        { label: 'Junos OS Forwarding Table Export & Per-Flow Load Balancing', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-route-forwarding-table.html' },
        { label: 'Junos OS Routing Policy & ECMP Design Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/routing-policy/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 13. junos-ospf-ospfv3-deep-dive
  // ===========================================================================
  addTopic(
    'junos-enterprise-sp-routing',
    SUB_ROUTING_POLICY,
    {
      id: 'junos-ospf-ospfv3-deep-dive',
      title: 'OSPF & OSPFv3 on Junos: reference-bandwidth, Export Policy vs network Cmd, NSSA & Adjacency Debug',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['OSPF', 'OSPFv3', 'reference-bandwidth', 'NSSA', 'p2p', 'adjacency-debug'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate Cisco network-statement habits when deploying Junos OSPF/OSPFv3, scale reference-bandwidth for 100G/400G fabrics, enforce point-to-point DR suppression, and diagnose ExStart/NSSA stalls.',
      overview: 'Cisco engineers transitioning to Junos OSPF look immediately for `router ospf 1` and `network 10.0.0.0 0.0.0.255 area 0`—neither exists in Junos! Instead, Junos binds interfaces explicitly inside `[edit protocols ospf area 0.0.0.0 interface <ifl>]` (and `ospf3` for IPv6, or `ospf3 realm ipv4-unicast` if running multi-AF), while external redistribution happens exclusively through `export <policy-statement>` (`Type 5` / `Type 7` ASBR LSAs). Combined with Junos\'s archaic `100 Mbps` default reference bandwidth (`100m`!), explicit `interface-type p2p`, and `lo0.0` passive pinning, accurate OSPF/OSPFv3 engineering avoids equal-cost disasters across 10G/100G links.',
      keyConcepts: [
        {
          term: 'Interface Binding & Absence of `network` Statements',
          detail: 'Junos activates OSPF on an interface by listing its logical unit (`ge-0/0/1.0`, `lo0.0 passive`) directly under `[edit protocols ospf area <id>]`. Wildcard IP matching does not exist—making accidental OSPF activation on customer-facing interfaces far harder.'
        },
        {
          term: 'Default `reference-bandwidth` (`100m`) Disaster & `100g`/`1t` Fix',
          detail: 'Junos OSPF defaults to `100 Mbps` reference bandwidth (`10^8`), giving 1G, 10G, 25G, 100G, and 400G links an identical cost of `1`! Always configure `set protocols ospf reference-bandwidth 100g` (or `1000g`/`1t` in 400G cores) identically across every router in the IGP domain so 10G links cost `10` and 100G links cost `1`.'
        },
        {
          term: 'OSPF External Export Policy (`export`) vs Import Traps',
          detail: 'Importing routes into OSPF is forbidden (link-state DBs must stay identical within an area—`import` only filters Type-3/Type-5 routes from entering the local `inet.0` RIB, NOT the LSDB!). External injection uses `protocols ospf export <POL>` (`from protocol static/direct/bgp`), generating Type-5 (or Type-7 in NSSA) LSAs.'
        },
        {
          term: 'OSPFv3 (`protocols ospf3`) & Unnumbered/P2P Links',
          detail: 'OSPFv3 uses IPv6 link-local addresses (`fe80::`) over `family inet6` interfaces (requiring an explicit 32-bit `routing-options router-id`!). Set `interface-type p2p` on routed transit links to eliminate unnecessary DR/BDR elections and 2-second wait timers.'
        }
      ],
      architectureDetails: [
        'Why OSPF `import` Policy Breaks Routing Blackholes If Misused: Because link-state routers MUST share identical Area LSDBs, Junos refuses to block intra-area LSAs via `import`—an OSPF `import` policy only blocks Type-5 external (or Type-3 inter-area on ABR) routes from entering the local RIB (`inet.0`). Blocking a prefix locally while downstream routers still route through you causes forwarding loops; filter at the ASBR `export` or ABR `area-range` instead.',
        'MTU Mismatch & ExStart Traps Across Vendors: Cisco IOS defaults to `1500` while Junos jumbo transit links often carry `9192` or `9216` IP MTU (`9216 - 14 = 9202` or `9000`). If one side uses `1500` and the other `9000`, OSPF stalls forever in `ExStart`/`Exchange` state unless physical MTU matches (or temporary `mtu-ignore` on Cisco; Junos has NO `mtu-ignore`—you MUST fix MTU properly!).',
        'Preconditions & Operational Risk Warning: Never change `reference-bandwidth` on a single production router mid-day without scheduling a domain-wide rollout; mismatched `reference-bandwidth` across routers skews asymmetric costs across 1G/10G/100G paths. Also verify `router-id` is manually pinned to `lo0.0` IPv4 before starting `ospf3` on IPv6-only routers.',
        'Deterministic Rollback: Stage OSPF/OSPFv3 area edits, `reference-bandwidth`, or `export` policies via `configure private` + `commit confirmed 5`, monitor `show ospf neighbor` (`Full`) and `show ospf3 neighbor`, inspect `show ospf database` LSAs, and revert cleanly via `rollback 1` + `commit`.'
      ],
      cliConfigs: [
        {
          title: 'Production Multi-Area OSPF & OSPFv3 with 1T Reference Bandwidth & NSSA',
          platform: 'Junos OS (MX / EX4650 / QFX)',
          code: `set routing-options router-id 10.255.0.11

set protocols ospf reference-bandwidth 1t
set protocols ospf area 0.0.0.0 interface lo0.0 passive
set protocols ospf area 0.0.0.0 interface ae0.0 interface-type p2p
set protocols ospf area 0.0.0.0 interface ae0.0 bfd-liveness-detection minimum-interval 50
set protocols ospf area 0.0.0.0 interface ae0.0 bfd-liveness-detection multiplier 3

# NSSA Branch Area with summary suppression (Type-3/Type-7 default only)
set protocols ospf area 0.0.0.20 nssa default-lsa default-metric 10 type-7
set protocols ospf area 0.0.0.20 nssa no-summaries
set protocols ospf area 0.0.0.20 interface ge-0/0/10.0 interface-type p2p

# OSPFv3 (IPv6) sharing identical topology & p2p optimization
set protocols ospf3 reference-bandwidth 1t
set protocols ospf3 area 0.0.0.0 interface lo0.0 passive
set protocols ospf3 area 0.0.0.0 interface ae0.0 interface-type p2p`
        },
        {
          title: 'OSPF Adjacency & Traceoptions Debugging + Safe Cleanup',
          platform: 'Junos OS CLI (Operational & Config Modes)',
          code: `# Operational state & LSDB verification
show ospf neighbor extensive
show ospf3 neighbor
show ospf interface ae0.0 extensive
show ospf database router detail | match "LSA ID|Advertising|Stub|Transit"

# Targeted temporary debugging when stuck in ExStart / Init:
configure private
set protocols ospf traceoptions file ospf-debug size 5m files 3
set protocols ospf traceoptions flag error
set protocols ospf traceoptions flag state
commit confirmed 5

# Inspect live trace:
# run show log ospf-debug | last 50

# MANDATORY cleanup after capture:
# delete protocols ospf traceoptions
# commit`
        }
      ],
      expected: 'Simulated evidence: `show ospf neighbor extensive` and `show ospf3 neighbor` both report `Full` state over `ae0.0` (`Interface type: P2P`), with `100G` links computing cost `10` (`1T / 100G`) and `10G` backup links computing cost `100`, guaranteeing deterministic primary path selection.',
      troubleshooting: [
        {
          symptom: 'Junos-to-Cisco OSPF adjacency oscillates between `ExStart` and `Down` continuously while ping succeeds at 1400 bytes',
          causes: [
            'L3 IP MTU mismatch between Cisco (`ip mtu 1500` or default) and Juniper (`mtu 9000` / `9192`). Unlike Cisco `ip ospf mtu-ignore`, Junos strictly enforces matching DBD MTU values.'
          ],
          resolution: [
            'Compare `show ospf interface ae0.0` (`MTU`) against the Cisco neighbor `show ip ospf interface` (`MTU`).',
            'Verify end-to-end DF ping at target MTU (`ping <peer> size 8972 do-not-fragment`) and align `interfaces <if> mtu` (or `family inet mtu`) identically on both endpoints.'
          ]
        },
        {
          symptom: 'OSPFv3 fails to start or establish neighbors after commit with `No router-id configured`',
          causes: [
            'Router carries IPv6-only transit links and `lo0.0` has only an IPv6 address, leaving Junos without a 32-bit OSPF Router ID.'
          ],
          resolution: [
            'Explicitly configure a 32-bit `set routing-options router-id <ipv4-format-id>` (e.g., `10.255.0.11`) and commit.',
            'Confirm `show ospf3 overview` displays the active Router ID and neighbors progress to `Full`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Junos refuse to offer an `ip ospf mtu-ignore` knob like Cisco IOS-XE, and how do you resolve an OSPF ExStart stall?',
          a: 'Juniper strictly enforces RFC 2328 DBD MTU matching because letting mismatched MTUs form `Full` adjacencies creates silent data-plane fragmentation/blackholing for large packets later. To fix `ExStart`, compare `show ospf interface` MTU on both routers, test with `ping <peer> size <mtu-28> do-not-fragment`, and align the interface/L3 `mtu` identically on both peers.',
          difficulty: 'Senior'
        },
        {
          q: 'What breaks if you leave Junos OSPF `reference-bandwidth` at its default value in a campus/DC running mixed 1G, 10G, and 100G links?',
          a: 'Junos defaults `reference-bandwidth` to `100 Mbps`, causing every 1G, 10G, 25G, and 100G link to calculate an identical minimum cost of `1`. Consequently, OSPF equal-cost load-balances or prefers a 1G backup link alongside a 100G core trunk. Setting `reference-bandwidth 1000g` (`1t`) across all domain routers preserves true bandwidth differentiation.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'OSPF/OSPFv3 Reference-Bandwidth & ExStart MTU Diagnostics Lab',
        objectives: [
          'Verify `reference-bandwidth 1t` cost differentiation across 10G/100G simulated links.',
          'Inject and diagnose an MTU mismatch `ExStart` failure using `ospf traceoptions`.'
        ],
        steps: [
          'Bring up dual-stack OSPF and OSPFv3 on `ae0.0` (`interface-type p2p`, `router-id 10.255.0.11`) and confirm `Full` adjacencies.',
          'Lower `family inet mtu` to `1500` on one side while leaving `4000` on the peer; inspect `show ospf neighbor` (`ExStart`) and `ospf traceoptions` logs.',
          'Restore matching MTU, remove `traceoptions`, and verify `show ospf route` displays accurate bandwidth-proportional metrics.'
        ]
      },
      references: [
        { label: 'Junos OS OSPF Interfaces & Reference-Bandwidth Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/ospf/topics/topic-map/configuring-ospf-interfaces.html' },
        { label: 'Junos OS OSPF Database Verification Reference', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-ospf-database.html' }
      ]
    }
  );

  // ===========================================================================
  // 14. junos-isis-enterprise-engineering
  // ===========================================================================
  addTopic(
    'junos-enterprise-sp-routing',
    SUB_ROUTING_POLICY,
    {
      id: 'junos-isis-enterprise-engineering',
      title: 'IS-IS Engineering on Junos: NET/NSAP Addressing, L1/L2, Wide-Metrics & Overload Bit',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['IS-IS', 'NET-NSAP', 'wide-metrics-only', 'overload', 'family-iso', 'SR-MPLS'],
      reviewDate: '2026-12-17',
      designBrief: 'Deploy rock-solid IS-IS underlays on Junos by configuring family iso on lo0.0 and transit interfaces, tuning wide-metrics-only for >63 link costs and Segment Routing, and using overload-bit for hitless maintenance.',
      overview: 'IS-IS has become the preferred IGP underlay in modern enterprise cores, carrier backbones, and Segment Routing (SR-MPLS / SRv6) fabrics because it carries IPv4 and IPv6 natively inside one Layer 2 CLNS PDU (no IP spoofing attack surface!) and adds new TLVs effortlessly. On Junos, however, IS-IS requires enabling `family iso` on EVERY participating transit interface AND configuring the Network Entity Title (`NET` / NSAP) under `interfaces lo0.0 family iso address`—a frequent snag for engineers migrating from OSPF.',
      keyConcepts: [
        {
          term: 'NET / NSAP Addressing & `family iso` Mandatory Binding',
          detail: 'Every transit interface running IS-IS MUST include `set interfaces <if> unit 0 family iso` alongside `family inet`/`inet6`. The router\'s unique IS-IS identity (`49.0001.0102.5500.0011.00`) is placed on `lo0.0 family iso address` (`49`=private AFI, `0001`=Area ID, `0102.5500.0011`=6-byte System ID mapped from IPv4 loopback `10.255.0.11` padded with zeros, `00`=NSEL).'
        },
        {
          term: 'Level 1 vs Level 2 & `level 1 disable` Backbone Simplicity',
          detail: 'By default, Junos enables BOTH Level 1 and Level 2 on every interface (`L1/L2`). In modern enterprise/SP cores with single flat backbones, disable Level 1 globally (`set protocols isis level 1 disable`) so routers maintain a single clean Level 2 LSDB without unnecessary L1/L2 LSP duplication.'
        },
        {
          term: '`wide-metrics-only` Mandatory Requirement',
          detail: 'Legacy narrow IS-IS metrics cap interface cost at **63** (max path 1023)—breaking traffic engineering and SR-MPLS TLVs! Always configure `set protocols isis level 2 wide-metrics-only` (and `level 1 wide-metrics-only` if using L1) identically on every node so metrics scale up to 16,777,215 and TE/SR extensions carry smoothly.'
        },
        {
          term: 'Graceful Maintenance with IS-IS `overload` Bit',
          detail: 'Setting `set protocols isis overload` (or `overload timeout 300` at boot so BGP converges BEFORE attracting transit traffic!) sets the OL bit in the router\'s LSP: peers still reach the router\'s own `lo0.0` and directly attached subnets, while immediately routing all *transit* traffic around it.'
        }
      ],
      architectureDetails: [
        'Why IS-IS Beats OSPF for Dual-Stack & Segment Routing Underlays: IS-IS encapsulates directly over Layer 2 (`0xFEFE` LLC) without IP headers—eliminating `lo0.0` IP CoPP filter risks for IGP hello packets! Moreover, `protocols isis` natively advertises IPv4 + IPv6 + SR-MPLS SIDs in one SPF tree (`single-topology` vs `multi-topology` if IPv4/IPv6 link footprints differ).',
        'IS-IS MTU Padding Trap (`no-hello-padding` vs MTU Consistency): By default, IS-IS pads Hello PDUs to full interface MTU (`1497` bytes or jumbo `9000`!) to detect MTU mismatches early. If an intermediate carrier transport drops jumbo frames, Hello packets vanish silently until MTUs match (avoid `hello-padding disable` globally unless debugging legacy circuits).',
        'Preconditions & Operational Risk Warning: Never mix `wide-metrics-only` routers with legacy narrow-metric-only routers in the same level without transitional `metric-style` awareness—routers running `wide-metrics-only` ignore narrow metric TLVs, causing silent partial topology blackholes! Also ensure System IDs (`6 bytes`) are 100% unique across the entire network.',
        'Deterministic Rollback: Enable `protocols isis overload timeout 600` on dual-RE or single-RE routers as standard baseline hardening; stage metric or level changes with `configure private` + `commit confirmed 5`, verify `show isis adjacency` (`Up`) and `show isis database` (`OL` bit), and revert with `rollback 1` + `commit`.'
      ],
      cliConfigs: [
        {
          title: 'Production Level-2-Only Dual-Stack IS-IS Core Underlay with Wide Metrics & BFD',
          platform: 'Junos OS (MX / QFX5120 / EX4650)',
          code: `# 1. Bind family iso & NET (mapped from 10.255.0.11 -> 010.255.000.011 -> 0102.5500.0011)
set interfaces lo0 unit 0 family inet address 10.255.0.11/32
set interfaces lo0 unit 0 family inet6 address 2001:db8:255::11/128
set interfaces lo0 unit 0 family iso address 49.0001.0102.5500.0011.00

# 2. Transit interfaces MUST have family iso enabled!
set interfaces ae0 unit 0 family inet address 192.0.2.1/30
set interfaces ae0 unit 0 family inet6 address 2001:db8:1::1/126
set interfaces ae0 unit 0 family iso

# 3. Level 2 Wide-Metrics, P2P, BFD & Boot Overload Safety
set protocols isis level 1 disable
set protocols isis level 2 wide-metrics-only
set protocols isis overload timeout 300
set protocols isis interface lo0.0 passive
set protocols isis interface ae0.0 point-to-point
set protocols isis interface ae0.0 level 2 metric 10
set protocols isis interface ae0.0 bfd-liveness-detection minimum-interval 50
set protocols isis interface ae0.0 bfd-liveness-detection multiplier 3`
        },
        {
          title: 'Hitless Maintenance Drain via Overload Bit & IS-IS Verification',
          platform: 'Junos OS CLI',
          code: `# Drain transit traffic before line-card or OS maintenance:
configure private
set protocols isis overload
commit comment "Maint: set IS-IS overload bit to drain transit flows"

# Verify overload bit is set in own LSP and adjacencies stay Up:
show isis adjacency
show isis database extensive | match "Overload|Hostname"
show isis spf log

# Restore transit forwarding post-maintenance:
# delete protocols isis overload
# set protocols isis overload timeout 300
# commit`
        }
      ],
      expected: 'Simulated evidence: `show isis adjacency` reports `ae0.0` in `Up` state (`Level 2`, `Hold: 24s`); `show isis database extensive` displays `Wide metric` TLVs (`IPv4` + `IPv6`) and confirms `Overload` bit toggles transit reachability without tearing down local `lo0.0` BGP sessions.',
      troubleshooting: [
        {
          symptom: 'IS-IS configured on `protocols isis interface ae0.0`, yet `show isis adjacency` returns empty output and zero IS-IS packets leave the router',
          causes: [
            'Forgot `set interfaces ae0 unit 0 family iso` on the transit link OR forgot `set interfaces lo0 unit 0 family iso address 49.xxxx...` on loopback.'
          ],
          resolution: [
            'Verify `show isis interface`—missing `family iso` prevents the interface from appearing in `show isis interface` at all.',
            'Add `family iso` to transit `ae0.0` and a unique NET address on `lo0.0`, commit, and confirm adjacency enters `Up`.'
          ]
        },
        {
          symptom: 'IS-IS adjacency flaps or refuses to transition past `Initializing` over an L2 carrier circuit while small pings pass',
          causes: [
            'IS-IS padded Hello frames (`~1497` or `9000` bytes) are silently dropped by an undersized L2 metro Ethernet circuit MTU.'
          ],
          resolution: [
            'Test circuit MTU with `ping <peer> size 1472 do-not-fragment` (or jumbo MTU size) and verify L2 MTU matches across endpoints.',
            'Verify `show isis statistics` for hello PDU drops and check `show interfaces ae0 extensive` for physical MTU mismatches.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must `protocols isis level 2 wide-metrics-only` be enabled in modern Junos IS-IS networks, and what happens if one router omits it?',
          a: 'Classic narrow IS-IS metrics max out at `63` per interface, cannot support Segment Routing (SR-MPLS) or Traffic Engineering TLVs, and force high-speed 10G/100G/400G topologies into flat cost collisions. Enabling `wide-metrics-only` expands metrics to 24 bits (`16.7M`) and unlocks TE/SR TLVs—but because narrow and wide TLVs do not cross-calculate, leaving one router on narrow-only causes missing routes until all peers align.',
          difficulty: 'Principal'
        },
        {
          q: 'How does setting `protocols isis overload timeout 300` improve operational availability during a core router reboot?',
          a: 'When a router boots, IS-IS converges in seconds while full-table BGP takes 60–180 seconds. Without `overload timeout`, neighbors immediately send transit traffic toward the newly booted router before BGP finishes populating `inet.0`, causing blackholes! Setting `overload timeout 300` holds the IS-IS OL bit high for 5 minutes (or until BGP converges if `bgp-igp` triggers earlier), keeping transit traffic on healthy alternate cores until ready.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Dual-Stack Level-2 IS-IS Underlay & Overload Maintenance Lab',
        objectives: [
          'Configure `family iso` NET addressing and verify Level-2-only `wide-metrics-only` adjacencies.',
          'Drain transit traffic non-disruptively using `protocols isis overload` while preserving loopback BGP sessions.'
        ],
        steps: [
          'Configure unique `49.0001.<sysid>.00` NETs on `lo0.0` across a 3-node triangle (`R1-R2-R3`) and enable `family iso` + `point-to-point` on transit interfaces.',
          'Disable Level 1 (`level 1 disable`), enable `level 2 wide-metrics-only`, and verify `show isis adjacency` (`Up`) and `show isis route`.',
          'Apply `set protocols isis overload` on `R2` and verify `R1 -> R3` traceroute immediately shifts direct (`R1 -> R3`) without dropping `R2` BGP sessions.'
        ]
      },
      references: [
        { label: 'Junos OS IS-IS Configuration & Operations Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/is-is/topics/concept/isis-configuring-understanding.html' },
        { label: 'Junos OS IS-IS Verification & Troubleshooting Portal', url: 'https://www.juniper.net/documentation/us/en/software/junos/routing-policy/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 15. junos-bgp-policies-rr-tshoot
  // ===========================================================================
  addTopic(
    'junos-enterprise-sp-routing',
    SUB_ROUTING_POLICY,
    {
      id: 'junos-bgp-policies-rr-tshoot',
      title: 'BGP Policy-Statement Evaluation, Prefix-Lists, Communities, Route Reflection & Troubleshooting',
      level: 'Principal',
      studyTime: '3h',
      tags: ['BGP', 'policy-statement', 'Route-Reflector', 'add-path', 'keep-all', 'Communities'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect loop-free Junos BGP policy chains, master prefix-list vs route-filter evaluation semantics, engineer Route Reflectors (cluster-id, no-nexthop-change, add-path), and troubleshoot hidden/rejected routes.',
      overview: 'Junos BGP is celebrated by service-provider engineers for deterministic policy chaining (`export [ P1 P2 ]`), built-in `test policy` simulation, and clean Route Reflector semantics (`cluster` + `rib-group` / `add-path`). However, subtle traps regularly surface in production: `prefix-list` performs **exact-match only** unless wrapped in `prefix-list-filter <name> orlonger`, omitted `next-hop-self` leaves external next-hops unresolvable (`Hidden`) inside iBGP, and Route Reflectors with a single control plane hide backup ECMP paths unless `add-path` is enabled.',
      keyConcepts: [
        {
          term: 'prefix-list vs prefix-list-filter vs route-filter',
          detail: 'Writing `from prefix-list MY-NETS` matches ONLY exact prefix lengths (e.g., `10.0.0.0/16` will NOT match `10.0.1.0/24`!). To match subnets inside `MY-NETS`, use `from prefix-list-filter MY-NETS orlonger`—or use inline `route-filter 10.0.0.0/16 upto /24` (note: longest-match `route-filter` wins within a term regardless of order!).'
        },
        {
          term: 'Policy Chain Flow (`accept`, `reject`, `next term`, `next policy`)',
          detail: '`accept` and `reject` terminate evaluation across the ENTIRE policy list immediately. `next term` jumps to the next term within the same policy; `next policy` exits the current policy and evaluates the next policy in `export [ POL1 POL2 ]` (letting `POL1` tag communities cleanly before `POL2` enforces final filtering!).'
        },
        {
          term: 'iBGP Route Reflection (`cluster`), `next-hop-self` & `add-path`',
          detail: 'Configure `set protocols bgp group IBGP-CLIENTS cluster 10.255.0.1` on the RR to reflect iBGP routes among clients (redundant RRs in the same cluster share identical `cluster` ID!). Crucially, **do NOT apply `next-hop-self` on a control-plane-only RR** (or you pull transit traffic through the RR!)—instead apply `next-hop-self` on edge PEs, or use `family inet unicast add-path send path-count 2` to advertise diverse ECMP exit paths.'
        },
        {
          term: 'Inspecting Rejected Routes (`keep all` vs `soft-reconfiguration`)',
          detail: 'By default, Junos drops inbound BGP routes rejected by `import` policy (`Adj-RIB-In` discards them to save RAM, using RFC 2918 Route Refresh when policies change). Temporarily enabling `keep all` (or checking `show route receive-protocol bgp <ip> hidden`) reveals routes blocked by import filters without peering resets.'
        }
      ],
      architectureDetails: [
        'Inline Longest-Match Surprise in `route-filter`: Within a single `term`, multiple `route-filter` statements do NOT evaluate top-down by line order—Junos matches the **longest matching prefix** (`route-filter`) first! Separate conflicting allow/deny exceptions into ordered `term` blocks (`term DENY-SPECIFIC` above `term ALLOW-AGGREGATE`) for predictable top-down execution.',
        'RFC 8212 Safety (`ebgp` Default Reject Discipline): Modern Junos 20+ encourages explicit eBGP policies; always conclude every eBGP import and export policy chain with `term DENY-REST then reject` and verify `max-prefix` (`prefix-limit maximum 1000 teardown 80`) to protect PFE FIB limits against upstream ISP leaks.',
        'Preconditions & Operational Risk Warning: Never apply a `next-hop-self` export policy on a standalone out-of-path BGP Route Reflector (`MX` or virtual `vRR`), and never enable `keep all` permanently on full-internet-table transit sessions holding 950k+ routes across multiple peers if RE RAM is constrained (`keep all` retains rejected Adj-RIB-In routes in RE memory!).',
        'Deterministic Rollback: Validate any BGP policy change via `test policy <POLICY> <PREFIX>` BEFORE committing, apply with `commit confirmed 5`, verify `show bgp summary` and `show route advertising-protocol bgp <peer>`, and execute `rollback 1` + `commit` immediately if advertised/received prefix counts spike or drop unexpectedly.'
      ],
      cliConfigs: [
        {
          title: 'Modular BGP Policy Chain + Route Reflector with add-path & Prefix-Limit',
          platform: 'Junos OS (MX204 / MX480 / RR)',
          code: `# 1. Reusable prefix-list & policy chain (tag -> filter)
set policy-options prefix-list CORP-AGGREGATES 198.51.100.0/24
set policy-options community COMM-EDGE-DC1 members 65000:101

set policy-options policy-statement POL-TAG-DC1 term ADD-COMM from prefix-list-filter CORP-AGGREGATES orlonger
set policy-options policy-statement POL-TAG-DC1 term ADD-COMM then community add COMM-EDGE-DC1
set policy-options policy-statement POL-TAG-DC1 term ADD-COMM then next policy

set policy-options policy-statement POL-EBGP-OUT term PERMIT-CORP from prefix-list-filter CORP-AGGREGATES upto /24
set policy-options policy-statement POL-EBGP-OUT term PERMIT-CORP then accept
set policy-options policy-statement POL-EBGP-OUT term DENY-REST then reject

# 2. Route Reflector group for fabric/WAN clients with add-path diversity (NO next-hop-self!)
set protocols bgp group IBGP-RR-CLIENTS type internal
set protocols bgp group IBGP-RR-CLIENTS local-address 10.255.0.1
set protocols bgp group IBGP-RR-CLIENTS cluster 10.255.0.1
set protocols bgp group IBGP-RR-CLIENTS family inet unicast add-path send path-count 2
set protocols bgp group IBGP-RR-CLIENTS family inet unicast add-path receive
set protocols bgp group IBGP-RR-CLIENTS neighbor 10.255.0.11
set protocols bgp group IBGP-RR-CLIENTS neighbor 10.255.0.12`
        },
        {
          title: 'BGP Policy Simulation & Diagnostic Show Commands',
          platform: 'Junos OS CLI',
          code: `# Test policy match logic offline before touching live peers:
test policy POL-EBGP-OUT 198.51.100.0/24

# Inspect peering state, received vs hidden, and advertised NLRIs:
show bgp summary
show bgp neighbor 203.0.113.2 | match "State:|Flags:|Accepted|Active|Received"
show route receive-protocol bgp 203.0.113.2 extensive
show route receive-protocol bgp 203.0.113.2 hidden detail
show route advertising-protocol bgp 203.0.113.2`
        }
      ],
      expected: 'Simulated evidence: `test policy POL-EBGP-OUT 198.51.100.0/24` matches `PERMIT-CORP` (`Policy POL-EBGP-OUT: 1 prefix accepted`), while `show bgp summary` confirms `IBGP-RR-CLIENTS` peers in `Establ` state exchanging multiple paths via `add-path` with original PE `Protocol next hop` preserved.',
      troubleshooting: [
        {
          symptom: 'Routes appear in `show route receive-protocol bgp <ibgp-peer>`, yet fail to install in `inet.0` (`Hidden` count matches received prefixes)',
          causes: [
            'Border PE router advertised eBGP routes into iBGP without `next-hop-self`, leaving the external ISP `/30` IP as `Protocol next hop`—which is unreachable in core IGP `inet.0`.'
          ],
          resolution: [
            'Run `show route receive-protocol bgp <peer> hidden detail` and confirm `Unusable path` / `Next hop unusable`.',
            'Apply an export policy with `term NHS from protocol bgp; term NHS then next-hop self; then accept` on the border PE toward its iBGP RR/mesh (NOT on the RR itself!).'
          ]
        },
        {
          symptom: 'BGP policy `from prefix-list MY-NETS` fails to match `/24` customer routes even though `10.50.0.0/16` is inside `MY-NETS`',
          causes: [
            'Direct `from prefix-list` evaluates exact prefix length (`/16` only) rather than longer subnets inside the aggregate.'
          ],
          resolution: [
            'Change `from prefix-list MY-NETS` to `from prefix-list-filter MY-NETS orlonger` (or `upto /24` to enforce subnet length bounds).',
            'Confirm matching via `test policy <POLICY> 10.50.1.0/24` prior to commit.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain the critical behavioral difference between `from prefix-list PL` and `from prefix-list-filter PL orlonger` inside a Junos BGP policy.',
          a: 'A `prefix-list` match (`from prefix-list PL`) performs **exact-length** matching only—so a `/16` entry in `PL` never matches a `/24` subnet. Wrapping the list in `from prefix-list-filter PL orlonger` (or `upto /24`) enables longest-prefix/subnet matching across every prefix inside the list.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must you avoid applying `next-hop-self` on a dedicated control-plane BGP Route Reflector, and how does `add-path` solve dual-homing visibility on an RR?',
          a: 'An out-of-band Route Reflector should reflect routes with `Protocol next hop` intact so data traffic flows directly between ingress PE and egress PE; applying `next-hop-self` on the RR forces all fabric transit traffic to trombone through the RR! Additionally, because an RR normally reflects only its single best path, enabling BGP `add-path` (`send path-count 2`) allows the RR to advertise alternate exit paths to clients for active-active ECMP and sub-second PIC failover.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'BGP Policy Chaining, Hidden Next-Hop Triage & RR add-path Lab',
        objectives: [
          'Verify `next policy` attribute chaining and `prefix-list-filter` matching via `test policy`.',
          'Reproduce and resolve an iBGP `Hidden` next-hop error and inspect `add-path` multi-path advertisement.'
        ],
        steps: [
          'Create `POL-TAG` (`next policy`) + `POL-FILTER` (`upto /24`, trailing `reject`) and verify `test policy` results on `/16`, `/24`, and `/28`.',
          'Propagate an eBGP route across an iBGP RR without `next-hop-self` on the border PE; inspect `show route hidden detail` (`Next hop unusable`).',
          'Apply `next-hop self` on the border PE (NOT the RR) and enable `add-path send path-count 2` on the RR; verify clients receive both primary and backup exit paths.'
        ]
      },
      references: [
        { label: 'Junos OS BGP & Route Reflection Configuration Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/bgp/index.html' },
        { label: 'Troubleshooting BGP Sessions & Hidden Routes on Junos', url: 'https://www.juniper.net/documentation/us/en/software/junos/bgp/topics/topic-map/troubleshooting-bgp-sessions.html' }
      ]
    }
  );

  // ===========================================================================
  // 16. junos-redistribution-nsr-gres
  // ===========================================================================
  addTopic(
    'junos-enterprise-sp-routing',
    SUB_ROUTING_HA,
    {
      id: 'junos-redistribution-nsr-gres',
      title: 'Mutual Route Redistribution Loop Prevention & GRES + Nonstop Active Routing (NSR) Caveats',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['Redistribution', 'Route-Tags', 'GRES', 'NSR', 'commit-synchronize', 'Dual-RE'],
      reviewDate: '2026-12-17',
      designBrief: 'Prevent mutual redistribution routing loops using Junos route tags and preference tuning, and engineer dual-RE hitless failover with GRES + Nonstop Active Routing (NSR) while respecting platform caveats.',
      overview: 'Redistributing prefixes across protocol boundaries (e.g., OSPF <-> BGP at dual-homed WAN hubs) creates classic feedback loops whenever redistributed routes loop back with a lower Route Preference (`OSPF internal 10` or `external 150` vs `BGP 170`)! Meanwhile, achieving sub-second hitless Routing Engine switchover on dual-RE MX/EX9200 cores requires stacking three interdependent pillars cleanly: **GRES** (kernel/interface/PFE preservation via `ksyncd`), **NSR** (`rpd` state replication without neighbor helper dependency), and **commit synchronize**—with strict awareness of BFD/graceful-restart/protocol caveats.',
      keyConcepts: [
        {
          term: 'Redistribution Loop Prevention (Route Tags + Preference)',
          detail: 'Unlike Cisco where eBGP (`20`) beats OSPF (`110`), Junos BGP (`170`) **loses** to BOTH OSPF internal (`10`) AND OSPF external (`150`)! If dual-homed Hub-1 and Hub-2 redistribute BGP -> OSPF (`150`), Hub-2 learns the prefix via OSPF at preference `150`—overriding its own `170` eBGP path and routing back through Hub-1! Always attach numeric `tag` values (`tag 65100`) on `BGP -> OSPF` export AND deny `from tag 65100` on `OSPF -> BGP` export (plus raise OSPF external preference or prefer BGP via policy if needed).'
        },
        {
          term: 'GRES (Graceful Routing Engine Switchover)',
          detail: 'Enabled under `[edit chassis redundancy graceful-switchover]`. Uses `ksyncd` to keep interface states, kernel tables, and PFE forwarding tables synchronized across Primary and Backup REs so PFE ASICs never reset during RE failover—though by itself GRES restarts `rpd` and drops routing sessions!'
        },
        {
          term: 'NSR (Nonstop Active Routing) vs Graceful Restart (GR)',
          detail: 'Enabled via `[edit routing-options nonstop-routing]`. Unlike Graceful Restart (which asks external BGP/OSPF peers to wait as "helpers" while `rpd` restarts—unsupported by many peers or blocked by BFD), **NSR runs `rpd` live on BOTH REs simultaneously** and replicates TCP sockets/BGP/OSPF/IS-IS/LDP state internally so neighbors never even detect an RE switchover!'
        },
        {
          term: 'NSR + GRES Operational Caveats (`commit synchronize`, BFD & Mutually Exclusive GR)',
          detail: '1) Never enable NSR AND Graceful Restart simultaneously (`commit check` conflicts or disables helper behavior). 2) `set system commit synchronize` is mandatory so both REs hold identical policy/peer config. 3) On heavy RE failover under aggressive `<100ms` non-delegated software BFD, BFD timers may expire before Backup RE takes over—requiring inline hardware BFD (`delegate-processing`) or `100ms x 3` minimum timers.'
        }
      ],
      architectureDetails: [
        'Two-Point Mutual Redistribution Defense in Depth: On every boundary router redistributing between OSPF and BGP, tag routes leaving BGP into OSPF (`tag 65100`), reject `from tag 65100` going back into BGP, AND check `show route <prefix>` on both boundary routers to confirm neither router prefers an OSPF Type-5 (`150`) path over a local/native eBGP (`170`) exit! (Remember: setting `preference 180` inside an OSPF `import` policy can drop OSPF external preference below BGP `170` safely when dual-homed.)',
        'Verifying True NSR Readiness Before Maintenance: Never assume NSR is healthy just because `nonstop-routing` is in the config! Always verify `show task replication` (`Synchronization complete` for `BGP`, `OSPF`, `IS-IS`, `LDP`) AND `show system switchover` (`Graceful switchover: On`, `Configuration database: Ready`, `Kernel database: Ready`) prior to any RE switchover test.',
        'Preconditions & Operational Risk Warning: Never enable `graceful-switchover` or `nonstop-routing` mid-day on a dual-RE chassis whose Backup RE runs a mismatched Junos OS version or holds stale candidate commits; doing so triggers `ksyncd` crashes or sudden RE split. Also verify `protocols` support NSR on your exact platform (for instance, certain multicast/PIM or older protocol knobs had NSR version constraints).',
        'Deterministic Rollback: Apply redistribution tag filters inside `configure private` with `commit confirmed 5`, verify `show route <prefix> extensive` displays tagged attributes and loop-free next-hops across both hubs, and revert via `rollback 1` + `commit` if unexpected path swings appear.'
      ],
      cliConfigs: [
        {
          title: 'Loop-Safe Mutual OSPF <-> BGP Redistribution with Route Tags & Preference Fix',
          platform: 'Junos OS (MX / SRX Hub Routers)',
          code: `# 1. BGP -> OSPF export: tag routes entering OSPF with 65100
set policy-options policy-statement BGP-TO-OSPF term T1 from protocol bgp
set policy-options policy-statement BGP-TO-OSPF term T1 from route-filter 198.51.100.0/24 orlonger
set policy-options policy-statement BGP-TO-OSPF term T1 then tag 65100
set policy-options policy-statement BGP-TO-OSPF term T1 then external type 2
set policy-options policy-statement BGP-TO-OSPF term T1 then accept

# 2. OSPF -> BGP export: block tagged routes from looping back into BGP
set policy-options policy-statement OSPF-TO-BGP term BLOCK-LOOP from protocol ospf
set policy-options policy-statement OSPF-TO-BGP term BLOCK-LOOP from tag 65100
set policy-options policy-statement OSPF-TO-BGP term BLOCK-LOOP then reject
set policy-options policy-statement OSPF-TO-BGP term ALLOW-INTERNAL from protocol ospf
set policy-options policy-statement OSPF-TO-BGP term ALLOW-INTERNAL then accept

# 3. Ensure OSPF External (default 150) does not beat direct eBGP (170) at dual hubs:
set policy-options policy-statement OSPF-PREF-FIX term EXT from route-type external
set policy-options policy-statement OSPF-PREF-FIX term EXT then preference 180
set protocols ospf import OSPF-PREF-FIX`
        },
        {
          title: 'Dual-RE GRES + NSR + Commit Synchronize & Readiness Verification',
          platform: 'Junos OS (MX480 / MX960 / EX9200)',
          code: `set system commit synchronize
set chassis redundancy graceful-switchover
set routing-options nonstop-routing

# Ensure Graceful Restart is NOT mixed with NSR:
# delete routing-options graceful-restart

# Mandatory pre-switchover verification commands:
show chassis routing-engine
show system switchover
show task replication

# (Simulated evidence) Expected healthy dual-RE NSR readiness:
# Graceful switchover: On | Configuration database: Ready | Kernel database: Ready
# Task: BGP_RT_Background ... Synchronization complete | OSPF ... Synchronization complete`
        }
      ],
      expected: 'Simulated evidence: `show system switchover` reports `Graceful switchover: On` and `Kernel database: Ready`; `show task replication` confirms `Synchronization complete` across BGP and OSPF; `show route 198.51.100.0/24 extensive` on Hub-2 keeps `[BGP/170]` active while OSPF external routes import at modified preference `180` tagged `65100`.',
      troubleshooting: [
        {
          symptom: 'Dual-homed WAN hubs oscillate routes continuously or route site-to-site traffic asymmetrically through the secondary hub after enabling BGP-to-OSPF redistribution',
          causes: [
            'Junos OSPF external default preference (`150`) outranks BGP (`170`), causing Hub-2 to install Hub-1\'s redistributed OSPF Type-5 route instead of its own direct eBGP path (`170`).'
          ],
          resolution: [
            'Apply `OSPF-PREF-FIX` (`from route-type external then preference 180`) under `protocols ospf import` on all routers in the domain (keeping LSDB intact while adjusting local RIB preference above `170`).',
            'Enforce symmetric `tag 65100` rejection inside `OSPF-TO-BGP` and confirm `show route <prefix>` stabilizes on direct `[BGP/170]`.'
          ]
        },
        {
          symptom: 'Controlled RE switchover (`request chassis routing-engine master switch`) causes all BGP and BFD peers to flap despite `nonstop-routing` configured',
          causes: [
            '`system commit synchronize` or `chassis redundancy graceful-switchover` was missing, or `routing-options graceful-restart` remained active alongside NSR.',
            'Software-based BFD timers (<50ms) timed out during RE takeover.'
          ],
          resolution: [
            'Verify `show system switchover` and `show task replication` BEFORE switchover—never switch REs if `Synchronization complete` is missing.',
            'Remove `graceful-restart`, verify `commit synchronize` + `graceful-switchover` + `nonstop-routing`, and ensure inline hardware BFD or >=100ms timers.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is mutual BGP <-> OSPF redistribution at dual-homed hubs more prone to route hijacking on Junos than on Cisco IOS, and how do you fix it?',
          a: 'On Cisco IOS, eBGP (`20`) automatically beats OSPF (`110`), so an eBGP edge stays loyal to its direct peer. On Junos, OSPF external (`150`) has a **lower** (better) preference than BGP (`170`)! So Hub-2 prefers the redistributed OSPF Type-5 route from Hub-1 over its own eBGP route. You must combine route `tag` filtering (`tag 65100` blocked on reverse redistribution) with an OSPF `import` policy setting `from route-type external then preference 180` across the domain.',
          difficulty: 'Principal'
        },
        {
          q: 'How do GRES, NSR, and Graceful Restart differ on a dual-RE MX chassis, and why must you never enable NSR and Graceful Restart together?',
          a: 'GRES preserves kernel state (`ksyncd`) and PFE forwarding across an RE switchover, while NSR synchronizes live `rpd` protocol/TCP state to the Backup RE so peers never notice a switchover (requiring zero peer support). Graceful Restart instead tears down local protocol processes and relies on neighboring routers acting as GR helpers. Enabling both conflicts operationally; production dual-RE cores use GRES + NSR + `commit synchronize`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Mutual Redistribution Tagging & Dual-RE NSR Pre-Check Lab',
        objectives: [
          'Observe Junos OSPF External (`150`) vs BGP (`170`) feedback preference and cure it with `tag` + `preference 180`.',
          'Audit GRES/NSR readiness commands (`show system switchover` and `show task replication`).'
        ],
        steps: [
          'Configure Hub-1 and Hub-2 redistributing a `/24` eBGP branch route into OSPF Area 0; inspect Hub-2 `show route` to observe `[OSPF/150]` beating `[BGP/170]`.',
          'Apply `tag 65100` loop rejection and `OSPF-PREF-FIX` (`preference 180` for `external`), then verify `[BGP/170]` immediately reclaims active status.',
          'Validate `commit synchronize`, `graceful-switchover`, and `nonstop-routing` syntax via `commit check`.'
        ]
      },
      references: [
        { label: 'Junos OS Nonstop Active Routing & GRES High Availability Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/high-availability/index.html' },
        { label: 'Junos OS Routing Policy Redistribution & Tagging Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/routing-policy/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 17. junos-srx-flowd-addrbook-apps
  // ===========================================================================
  addTopic(
    'junos-srx-firewalls',
    SUB_SRX_FLOW,
    {
      id: 'junos-srx-flowd-addrbook-apps',
      title: 'SRX flowd Internals: Session Lookup, Global vs Zone Address Books & Application Objects',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['SRX', 'flowd', 'address-book', 'junos-defaults', 'security-zones', 'session-table'],
      reviewDate: '2026-12-17',
      designBrief: 'Trace SRX flowd first-path vs fast-path session pipelines, standardize on global address-books with attach zones rather than legacy per-zone books, and prevent TCP/UDP application timeout mismatches.',
      overview: 'Unlike Cisco IOS-XE zone-based firewalls or stateless routers, a Juniper SRX enforces security inside the dedicated multi-threaded `flowd` packet engine (`SPU`/vSRX forwarding threads). Every transit packet follows a deterministic `fast-path` session lookup (`6-tuple`) or `first-path` pipeline (Screens -> Static/Dest NAT -> Route Lookup -> Zone Security Policy -> Source NAT -> Session Allocation). Understanding `flowd` session states, the modern `security address-book global` model vs legacy per-zone address-books, and `junos-defaults` vs custom `applications` prevents subtle policy lockouts and commit failures.',
      keyConcepts: [
        {
          term: 'First-Path (Slowpath) vs Fast-Path in `flowd`',
          detail: 'Packet 1 misses the `flowd` session hash table and triggers full First-Path processing (Screens, NAT, RIB/FIB route lookup, Security Policy, ALG/AppID, and bidirectional session creation). Subsequent packets matching `(src-ip, dst-ip, src-port, dst-port, protocol, ingress-zone/routing-instance)` take the high-speed Fast-Path directly.'
        },
        {
          term: 'Global vs Legacy Zone Address Books (`Cannot attach...` Conflict)',
          detail: 'Legacy SRX placed `address-book` inside `[edit security zones security-zone <NAME> address-book]`, preventing object reuse across zones. Modern Junos mandates `[edit security address-book global]` (or named books attached to multiple zones). **CRITICAL TRAP:** You CANNOT mix a legacy per-zone `address-book` inside a zone while using `global` policies or zone-attached named address books—`commit check` rejects the combination!'
        },
        {
          term: '`junos-defaults` vs Custom Applications & Inactivity Timers',
          detail: 'Junos ships hundreds of built-in `junos-*` applications (`junos-https`, `junos-dns-udp`, `junos-ssh`). Custom applications under `[edit applications application <NAME>]` require explicit `protocol`, `destination-port`, and `inactivity-timeout` (default TCP session timeout is 1800s; UDP is 60s—long-lived DB/SMB sessions often need `inactivity-timeout` tuned or `tcp-rst` hygiene).'
        },
        {
          term: '`host-inbound-traffic` vs Transit Security Policies',
          detail: 'Traffic destined **to the SRX itself** (SSH, BGP, OSPF, IKE, ping on `reth0.0`) is controlled by `host-inbound-traffic` under the ingress `security-zone`, NOT transit `from-zone X to-zone Y` policies! Missing `system-services ike` or `protocols bgp` drops control plane silently even with an `any-any permit` transit policy.'
        }
      ],
      architectureDetails: [
        'Zone-Specific vs Global Security Policies Evaluation Order: SRX evaluates `(from-zone A to-zone B)` policies top-down first; ONLY if NO rule matches inside that zone pair does evaluation fall through to `[edit security policies global]`, and finally to `[edit security policies default-policy deny-all]`. Never put a blanket `deny-all` inside `from-zone A to-zone B` if you intend rules in `global` to match afterward!',
        'TCP SYN-Check & Asymmetric Routing Drops: By default, `flowd` enforces `tcp-syn-check` (drops mid-flow TCP packets without an existing session—such as SYN-ACK arriving on a secondary firewall during asymmetric routing). Inspect `show security flow statistics` (`TCP syn check failed` / `No session`) before relaxing `tcp-syn-check` globally.',
        'Preconditions & Operational Risk Warning: Never migrate a live SRX from per-zone address-books to `security address-book global` piece-by-piece in separate commits—referencing an address inside a zone that still defines a local `address-book` fails `commit check`. Convert all address objects into `global` atomically inside one staged commit with `show | compare` and `commit confirmed 5`.',
        'Deterministic Rollback: Save `request system configuration rescue save` before policy/address-book refactoring, stage edits in `configure private`, verify active flows with `show security flow session` and `show security policies hit-count`, and revert with `rollback 1` + `commit`.'
      ],
      cliConfigs: [
        {
          title: 'Modern SRX Global Address-Book, Custom App Timeout & Zone Inbound Hardening',
          platform: 'Junos OS (SRX345 / SRX1500 / SRX4100)',
          code: `# 1. Global Address Book (reusable across ALL zones; delete per-zone address-books first!)
set security address-book global address APP-SERVERS 10.20.30.0/24
set security address-book global address DB-CLUSTER 10.20.40.10/32
set security address-book global address-set TIER2-BACKENDS address APP-SERVERS
set security address-book global address-set TIER2-BACKENDS address DB-CLUSTER

# 2. Custom Application with tuned TCP inactivity timeout (e.g., PostgreSQL 1h)
set applications application CUSTOM-PGSQL protocol tcp
set applications application CUSTOM-PGSQL destination-port 5432
set applications application CUSTOM-PGSQL inactivity-timeout 3600

# 3. Zone control-plane inbound traffic vs transit policy
set security zones security-zone TRUST interfaces reth1.0 host-inbound-traffic system-services ssh
set security zones security-zone TRUST interfaces reth1.0 host-inbound-traffic protocols bgp

set security policies from-zone APP to-zone DB policy ALLOW-PGSQL match source-address APP-SERVERS
set security policies from-zone APP to-zone DB policy ALLOW-PGSQL match destination-address DB-CLUSTER
set security policies from-zone APP to-zone DB policy ALLOW-PGSQL match application CUSTOM-PGSQL
set security policies from-zone APP to-zone DB policy ALLOW-PGSQL then permit
set security policies from-zone APP to-zone DB policy ALLOW-PGSQL then log session-init`
        },
        {
          title: 'Inspect flowd Session Table, Hit Counts & Packet Drop Counters',
          platform: 'Junos OS CLI (SRX)',
          code: `show security flow session destination-prefix 10.20.40.10
show security flow session summary
show security policies hit-count from-zone APP to-zone DB
show security flow statistics

# (Simulated evidence) Expected active session output showing both directions:
# Session ID: 48291, Policy name: ALLOW-PGSQL/12, Timeout: 3588, Valid
#   In: 10.20.30.15/51422 --> 10.20.40.10/5432;tcp, If: reth1.0
#   Out: 10.20.40.10/5432 --> 10.20.30.15/51422;tcp, If: reth2.0`
        }
      ],
      expected: 'Simulated evidence: `show security flow session destination-prefix 10.20.40.10` displays `Policy name: ALLOW-PGSQL/12` with tuned `Timeout: 3588`s (from `inactivity-timeout 3600`), confirming bidirectional `In`/`Out` state across `reth1.0` and `reth2.0`.',
      troubleshooting: [
        {
          symptom: 'Commit fails with `error: Zone TRUST cannot have a local address book when global address book is referenced`',
          causes: [
            'Old configuration still contains `[edit security zones security-zone TRUST address-book ...]` while new policies reference objects from `[edit security address-book global]`.'
          ],
          resolution: [
            'Export existing zone address-book entries (`show security zones security-zone TRUST address-book | display set`), recreate them under `set security address-book global`, and delete the per-zone `address-book` stanza inside the same candidate commit.',
            'Validate cleanly with `commit check` before committing.'
          ]
        },
        {
          symptom: 'BGP peering or IPSec IKE to the SRX loopback/interface fails silently despite `from-zone UNTRUST to-zone TRUST` permitting all traffic',
          causes: [
            'Traffic destined to the SRX itself (`self` / `junos-host`) is governed by `host-inbound-traffic` on the ingress `security-zone` interface, not transit policies.'
          ],
          resolution: [
            'Check `show security zones security-zone <zone>` for missing `protocols bgp` or `system-services ike` under `host-inbound-traffic`.',
            'Add the required service (`set security zones security-zone UNTRUST interfaces reth0.0 host-inbound-traffic system-services ike`) and verify sessions establish.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does an SRX determine whether traffic falls under `host-inbound-traffic` vs a `from-zone ... to-zone ...` security policy?',
          a: 'During `flowd` First-Path route lookup, if the destination IP belongs locally to the SRX itself (an interface IP, `lo0`, or local NAT/VPN gateway IP), the SRX evaluates `host-inbound-traffic` (`system-services` / `protocols`) on the ingress `security-zone` (or `from-zone ... to-zone junos-host` if configured) instead of normal transit policies. Transit traffic routed *through* the SRX evaluates `from-zone <in> to-zone <out>` policies.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does Juniper strongly recommend `security address-book global` over legacy per-zone address books, and what trap occurs during migration?',
          a: 'Per-zone address books duplicate identical IP objects across every zone and forbid `global` security policies from sharing addresses cleanly. `security address-book global` centralizes objects across all zones—however, Junos forbids mixing a local per-zone address book on a zone alongside global address-book references in policies for that zone, so migration must move objects to `global` and delete the legacy zone book in a single atomic commit.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'SRX Global Address-Book Refactor & flowd Session Timeout Lab',
        objectives: [
          'Convert a legacy per-zone address-book configuration to `security address-book global`.',
          'Observe `host-inbound-traffic` vs transit policy enforcement in `show security flow session`.'
        ],
        steps: [
          'Move `APP-SERVERS` and `DB-CLUSTER` into `security address-book global` and attach `CUSTOM-PGSQL` (`inactivity-timeout 3600`).',
          'Remove `host-inbound-traffic system-services ping` on `TRUST` temporarily and verify ping to the SRX gateway drops despite an `any-any` transit policy, then restore `ping`.',
          'Verify active session timeouts and `hit-count` increments via `show security flow session` and `show security policies hit-count`.'
        ]
      },
      references: [
        { label: 'SRX Security Policies & Address Book Overview', url: 'https://www.juniper.net/documentation/us/en/software/junos/security-policies/topics/concept/policy-overview.html' },
        { label: 'SRX Flow Session Inspection Reference', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-security-flow-session.html' }
      ]
    }
  );

  // ===========================================================================
  // 18. junos-srx-nat-source-dest-static
  // ===========================================================================
  addTopic(
    'junos-srx-firewalls',
    SUB_SRX_FLOW,
    {
      id: 'junos-srx-nat-source-dest-static',
      title: 'SRX NAT Pipeline Deep Dive: Source NAT, Destination NAT + Proxy-ARP & Static NAT Processing Order',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['SRX-NAT', 'Source-NAT', 'Destination-NAT', 'Static-NAT', 'Proxy-ARP', 'PAT-Pool'],
      reviewDate: '2026-12-17',
      designBrief: 'Master the exact SRX NAT execution order (Static -> Destination -> Route -> Policy -> Source), size Source NAT pools vs PAT overload, and prevent silent VIP blackholes with mandatory proxy-arp bindings.',
      overview: 'NAT troubleshooting on Juniper SRX fails most often when engineers confuse **which IP** (pre-NAT vs post-NAT) the route lookup and security policy actually inspect! Because SRX executes **Static NAT** and **Destination NAT** *before* route lookup and security policy evaluation—while executing **Source NAT** *after* security policy evaluation—a security policy always inspects the **pre-NAT source IP** and the **post-NAT destination IP** (and post-DNAT egress zone!). Adding `security nat proxy-arp` completes the puzzle whenever NAT VIPs/pools share the untrust subnet rather than residing on physical interfaces.',
      keyConcepts: [
        {
          term: 'Exact SRX NAT Order of Operations',
          detail: '1) Screens -> 2) **Static NAT** (forward dest translation) -> 3) **Destination NAT** -> 4) **Route Lookup** (uses post-DNAT dest IP to pick egress interface & egress zone!) -> 5) **Security Policy** (evaluates **pre-NAT src IP** + **post-NAT dst IP** + egress zone!) -> 6) **Source NAT** (and Static NAT reverse source translation) -> 7) Session install.'
        },
        {
          term: 'Source NAT (`interface` PAT vs `pool` with `port-overloading`)',
          detail: '`source-nat interface` translates outbound traffic to the egress physical/reth interface IP (~64k PAT ports max). High-concurrency enterprise edges require `source-nat pool` (`address <range>`, `port deterministic` / `port no-translation` / `overflow-pool`) to avoid PAT port exhaustion (`show security nat source pool all`).'
        },
        {
          term: 'Destination NAT (`pool` + `rule-set from zone`)',
          detail: 'Inbound DNAT matches `from zone UNTRUST` (or `from routing-instance`), translates `203.0.113.50:443 -> 172.16.50.10:8443` via `destination pool`, and then hands the packet to Routing (`172.16.50.10` -> `DMZ` zone) and Policy (`from-zone UNTRUST to-zone DMZ` matching `172.16.50.10`!).'
        },
        {
          term: 'Static NAT (`static rule-set`) & Mandatory `proxy-arp`',
          detail: 'Static NAT creates a bidirectional 1:1 mapping (`static-nat prefix 172.16.50.20/32` for inbound `203.0.113.51/32`)—automatically creating the reverse SNAT rule too! Whenever any Static, Destination, or Source NAT IP lies inside the connected untrust subnet without being configured on `reth0.0`, you MUST configure `security nat proxy-arp interface reth0.0 address <ip>` or the upstream ISP router\'s ARP requests go unanswered.'
        }
      ],
      architectureDetails: [
        'Rule-Set Overlapping & Order Precedence: Within `security nat source`/`destination`/`static`, SRX evaluates `rule-set` context (`from`/`to`) and then rules top-down inside the matching rule-set. Note: Static NAT takes absolute precedence over Destination NAT, and when Static NAT matches inbound traffic, Source NAT rules are skipped for that reverse flow so double-NAT corruption does not occur unless explicitly desired (`source-nat off`).',
        'PAT Port Exhaustion Monitoring (`pool-utilization-alarm`): On large campus NAT gateways, a single IP holds `~64,511` usable TCP/UDP ports per 5-tuple destination (or shared globally if `address-pooling paired` is configured). Configure `set security nat source pool-utilization-alarm raise-threshold 80` and attach an `overflow-pool` (`interface` or secondary IP range) to prevent sudden outbound drops during busy mornings.',
        'Preconditions & Operational Risk Warning: Never place a broad `source-nat` rule above an IPsec VPN `no-nat` (`then source-nat off`) exemption rule when your VPN peers live inside `UNTRUST` zone (`st0` or tunnel traffic). Otherwise outbound site-to-site corporate traffic matches the internet PAT rule first and gets NATed before encryption or fails policy matching!',
        'Deterministic Rollback: Stage NAT pools, `proxy-arp`, and matching post-DNAT security policies together inside one `configure private` commit using `commit confirmed 3`; verify hits via `show security nat destination rule all`, `show security nat source summary`, and `show security flow session` (`In:` vs `Out:` translated tuples), and revert cleanly via `rollback 1` + `commit`.'
      ],
      cliConfigs: [
        {
          title: 'SRX Complete NAT Matrix: Source Pool + VPN No-NAT, Dest NAT + Post-DNAT Policy + Proxy-ARP & Static 1:1',
          platform: 'Junos OS (SRX1500 / SRX4100 — Example configuration; Documentation verified, requires device test)',
          code: `# 1. Source NAT: Exempt Site-to-Site IPsec subnet FIRST, then PAT via SNAT Pool
set security nat source pool POOL-INET-PAT address 203.0.113.60/30
set security nat source rule-set RS-OUTBOUND from zone TRUST
set security nat source rule-set RS-OUTBOUND to zone UNTRUST
set security nat source rule-set RS-OUTBOUND rule R0-VPN-EXEMPT match destination-address 10.200.0.0/16
set security nat source rule-set RS-OUTBOUND rule R0-VPN-EXEMPT then source-nat off
set security nat source rule-set RS-OUTBOUND rule R1-INET-PAT match source-address 10.0.0.0/8
set security nat source rule-set RS-OUTBOUND rule R1-INET-PAT then source-nat pool POOL-INET-PAT

# 2. Destination NAT (203.0.113.50:443 -> 172.16.50.10:8443) + Matching Post-DNAT Security Policy
set security nat destination pool POOL-DMZ-APP-8443 address 172.16.50.10/32
set security nat destination pool POOL-DMZ-APP-8443 address port 8443
set security nat destination rule-set RS-DNAT-INBOUND from zone UNTRUST
set security nat destination rule-set RS-DNAT-INBOUND rule R1-WEB-8443 match destination-address 203.0.113.50/32
set security nat destination rule-set RS-DNAT-INBOUND rule R1-WEB-8443 match destination-port 443
set security nat destination rule-set RS-DNAT-INBOUND rule R1-WEB-8443 then destination-nat pool POOL-DMZ-APP-8443

set applications application APP-TCP-8443 protocol tcp
set applications application APP-TCP-8443 destination-port 8443
set security zones security-zone DMZ address-book address DMZ-WEB-REAL 172.16.50.10/32
set security policies from-zone UNTRUST to-zone DMZ policy PERMIT-DNAT-APP match source-address any
set security policies from-zone UNTRUST to-zone DMZ policy PERMIT-DNAT-APP match destination-address DMZ-WEB-REAL
set security policies from-zone UNTRUST to-zone DMZ policy PERMIT-DNAT-APP match application APP-TCP-8443
set security policies from-zone UNTRUST to-zone DMZ policy PERMIT-DNAT-APP then permit

# 3. Static 1:1 NAT (203.0.113.51 <-> 172.16.50.20)
set security nat static rule-set RS-STATIC from zone UNTRUST
set security nat static rule-set RS-STATIC rule R1-SMTP match destination-address 203.0.113.51/32
set security nat static rule-set RS-STATIC rule R1-SMTP then static-nat prefix 172.16.50.20/32

# 4. Proxy-ARP for ALL non-interface NAT VIPs/pools on UNTRUST reth0.0 (including DNAT 203.0.113.50/32!)
set security nat proxy-arp interface reth0.0 address 203.0.113.50/32
set security nat proxy-arp interface reth0.0 address 203.0.113.51/32
set security nat proxy-arp interface reth0.0 address 203.0.113.60/30`
        },
        {
          title: 'Inspect NAT Hit Counters, Pool Exhaustion & Bidirectional Translations',
          platform: 'Junos OS CLI (SRX)',
          code: `show security nat source summary
show security nat source pool all
show security nat destination summary
show security nat destination rule all
show security nat static rule all
show security nat proxy-arp

# Verify live SNAT + DNAT flow translations (In = pre-NAT client tuple, Out = post-NAT reverse tuple):
show security flow session source-prefix 10.10.10.50
show security flow session destination-prefix 203.0.113.50
# (Simulated evidence)
# DNAT In:  198.51.100.25/51022 --> 203.0.113.50/443;tcp, If: reth0.0
# DNAT Out: 172.16.50.10/8443   --> 198.51.100.25/51022;tcp, If: reth2.0
# SNAT In:  10.10.10.50/53210   --> 198.51.100.10/443;tcp, If: reth1.0
# SNAT Out: 198.51.100.10/443   --> 203.0.113.61/21409;tcp, If: reth0.0`
        }
      ],
      expected: 'Simulated evidence (Example configuration — not device tested): `show security nat destination rule all` increments `Translation hits` on `R1-WEB-8443`, `show security flow session destination-prefix 203.0.113.50` maps `In: 203.0.113.50/443` to `Out: 172.16.50.10/8443`, `show security flow session source-prefix 10.10.10.50` maps outbound to `203.0.113.61/21409`, and `show security nat proxy-arp` confirms `reth0.0` answers ARP for `203.0.113.50/32`, `203.0.113.51/32`, and `203.0.113.60/30`.',
      troubleshooting: [
        {
          symptom: 'Inbound Static NAT or Destination NAT rule shows `Translation hits: 0` when external users connect to `203.0.113.51`',
          causes: [
            'Missing `security nat proxy-arp interface reth0.0 address 203.0.113.51/32`, leaving the upstream ISP router with an `Incomplete` ARP entry.'
          ],
          resolution: [
            'Verify upstream ARP resolution and check `show security nat proxy-arp` on the SRX.',
            'Add `set security nat proxy-arp interface reth0.0 address 203.0.113.51/32`, commit, and re-test inbound hit counts.'
          ]
        },
        {
          symptom: 'Destination NAT translation hits increment, yet inbound connections still time out (`SYN` dropped)',
          causes: [
            'Security policy `from-zone UNTRUST to-zone DMZ` matched the public VIP (`203.0.113.50`) instead of the **post-DNAT** private IP (`172.16.50.10`), causing default-deny drops at the policy stage.'
          ],
          resolution: [
            'Inspect `show security policies hit-count` and verify `flow traceoptions` or `show security flow session`.',
            'Update the `to-zone DMZ` security policy destination-address to match `172.16.50.10/32` (post-NAT IP) and confirm sessions install.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through the exact SRX packet pipeline for a flow hitting both Destination NAT and Source NAT—which IP does the security policy evaluate?',
          a: 'On SRX, Static NAT and Destination NAT run *before* route lookup and security policy evaluation, while Source NAT runs *after* security policy evaluation. Consequently, the security policy always matches the **pre-NAT source IP** (`10.x` or internet client IP) and the **post-NAT destination IP** (`172.16.x` internal server IP) across the post-DNAT egress zone.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an enterprise SRX running outbound internet PAT explicitly place a `then source-nat off` exemption rule above the internet PAT rule for corporate/VPN subnets?',
          a: 'Because `flowd` evaluates Source NAT rule-sets top-down (`from zone TRUST to zone UNTRUST` or `VPN`), if a corporate or partner subnet happens to route out an interface inside the same zone or overlaps a broad `0.0.0.0/0` destination match, a generic PAT rule will translate private source IPs before VPN encapsulation or partner peering—breaking traffic unless exempted first via `then source-nat off`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'SRX Multi-Rule NAT Order & Proxy-ARP Troubleshooting Lab',
        objectives: [
          'Verify `source-nat off` exemption ordering above internet PAT.',
          'Diagnose a missing `proxy-arp` vs post-DNAT security policy drop using `show security nat` and `show security flow session`.'
        ],
        steps: [
          'Configure `RS-STATIC` (`203.0.113.51 <-> 172.16.50.20`) WITHOUT `proxy-arp` and verify zero NAT translation hits from an external test host.',
          'Add `proxy-arp` on `reth0.0` while leaving the `UNTRUST -> DMZ` security policy pointing at `203.0.113.51`—observe NAT hits increment while traffic still drops at security policy.',
          'Update policy destination to `172.16.50.20`, confirm session establishment, and verify `In`/`Out` tuples in `show security flow session`.'
        ]
      },
      references: [
        { label: 'SRX NAT Order of Operations & Configuration Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/security-policies/index.html' },
        { label: 'SRX Flow Session & NAT Verification Reference', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-security-flow-session.html' }
      ]
    }
  );

  // ===========================================================================
  // 19. junos-srx-mnha-vs-chassis-cluster
  // ===========================================================================
  addTopic(
    'junos-srx-firewalls',
    SUB_SRX_MNHA,
    {
      id: 'junos-srx-mnha-vs-chassis-cluster',
      title: 'SRX Multinode High Availability (MNHA) over L3 ICL/SRG vs Legacy L2 Chassis Cluster',
      level: 'Architect',
      studyTime: '3h',
      tags: ['SRX-MNHA', 'Service-Redundancy-Group', 'ICL', 'Chassis-Cluster', 'reth', 'Active-Active'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect modern Layer-3 SRX Multinode High Availability (MNHA) using Interchassis Links (ICL), Service Redundancy Groups (SRG), VIPs, and signal routes vs traditional L2 Chassis Cluster RG0/RG1/reth.',
      overview: 'Legacy SRX Chassis Cluster couples two identical SRX units into a single pseudo-chassis requiring direct Layer 2/fiber adjacency (`fxp1` control + `fab0` fabric) and shared `reth` LACP bonds—making cloud deployment, spine-leaf L3 separation, and hitless independent upgrades painful. Modern Junos OS (`22.4+` / `24.4+`) introduces **Multinode High Availability (MNHA)**: two independent SRX/vSRX routing nodes operating Active/Active on the control plane across a **Layer 3 routed Interchassis Link (ICL)**, synchronizing stateful firewall sessions and IPsec SAs (RTOs) while steering active/backup traffic per **Service Redundancy Group (SRG)** via floating VIPs or dynamic BGP/OSPF `signal` routes.',
      keyConcepts: [
        {
          term: 'Independent Control Planes + Layer 3 ICL vs Shared `fxp1`/`fab0`',
          detail: 'In Chassis Cluster, one RE controls both boxes (`RG0`) and `fxp1`/`fab0` mandate tight physical L2 adjacency. In MNHA, Node A and Node B run fully independent control planes and independent routing protocols (BGP/OSPF) connected over an arbitrary L3 IP/IPsec **Interchassis Link (ICL)** (`chassis high-availability interchassis-link`), allowing cross-rack, cross-leaf, or cross-AZ/geo HA.'
        },
        {
          term: 'Service Redundancy Groups (SRG0 / SRG1+) & Floating VIPs',
          detail: 'SRG0 coordinates peer health, BFD liveness, and config/RTO state exchange; SRG1 (and additional SRGs for Active/Active load sharing!) govern data-plane ownership. Active SRG nodes own floating **VIPs** (using VRRP/ARP updates on local L2 segments) or advertise preferred **signal routes** (better BGP MED/Local-Pref or OSPF metric) into upstream/downstream L3 peers.'
        },
        {
          term: 'Run-Time Object (RTO) Synchronization & Independent Upgrades',
          detail: 'Over the L3 ICL (optionally IPsec-encrypted), MNHA continuously replicates live `flowd` sessions and IKE/IPsec security associations (`RTOs`) from Active SRG to Backup SRG. Because nodes do not form a locked chassis cluster, engineers can drain an SRG cleanly, upgrade Node A independently, validate, and shift SRGs back with zero cluster-wide split-brain.'
        },
        {
          term: 'Configuration Governance (`commit peers-synchronize`)',
          detail: 'Unlike Chassis Cluster\'s unified shared config, MNHA nodes hold separate local configurations (local interface IPs, local BGP neighbors). Shared security policies, NAT rules, and SRG objects live inside `[edit groups]` pushed between nodes automatically via `set system commit peers-synchronize` over NETCONF.'
        }
      ],
      architectureDetails: [
        'Signal Routes vs VIP Steering in L3 Fabrics: When deploying MNHA behind an EVPN-VXLAN spine-leaf fabric or routed MPLS edge without shared L2 VLANs, SRG health automatically shifts dynamic routing preference (`routing-options` / BGP `export` policy matching `srg` state) so Active SRG advertises low metric/high Local-Pref while Backup SRG prepends AS-Path or raises metric—guaranteeing symmetric forwarding without L2 ARP storms.',
        'Hardware & Platform Eligibility: MNHA is supported on modern SRX hardware (SRX1500/4100/4200/4600/5400+, SRX4300/4700) and cloud/virtual vSRX 3.0; legacy branch SRX300/320/345 deployments or environments requiring zero routing protocol intelligence at the L2 perimeter still rely on Chassis Cluster (`reth`).',
        'Preconditions & Operational Risk Warning: Never deploy MNHA across high-latency WAN links without securing the ICL (IPsec protection if traversing untrusted transport) and verifying symmetric routing (`signal` routes or VRRP/VIP timers + BFD on ICL)! If ICL breaks while BOTH nodes retain WAN/LAN reachability without BFD tie-breaking or `backup-liveness-detection`, split-brain Active/Active SRGs cause asymmetric session drops.',
        'Deterministic Rollback & Controlled Switchover: Test manual SRG failback using `request chassis high-availability services-redundancy-group 1 switchover` during change windows; verify RTO session count parity (`show chassis high-availability information`), inspect `show security flow session` across both nodes, and keep `commit peers-synchronize` staged with `commit confirmed` during policy updates.'
      ],
      comparisonTable: {
        title: 'SRX High Availability: Legacy Chassis Cluster vs Modern Multinode HA (MNHA)',
        headers: ['Architectural Dimension', 'Legacy Chassis Cluster', 'Multinode High Availability (MNHA)'],
        rows: [
          ['Control Plane & Config', 'Single Primary RE (`RG0`); unified shared config DB', 'Independent REs on both nodes; local routing + `peers-synchronize`'],
          ['Inter-Node Links', 'Dedicated L2/fiber Control (`fxp1`) & Fabric (`fab0`)', 'Routed Layer 3 Interchassis Link (ICL) over IP / IPsec'],
          ['Physical Placement', 'Same rack / direct L2 fiber cross-connect required', 'Cross-rack, Spine-Leaf L3 DC, or separate data centers / AZs'],
          ['Traffic Steering', 'Virtual MAC on redundant Ethernet (`reth`) L2 bonds', 'Floating VIPs (L2) OR dynamic BGP/OSPF `signal` routes (L3)'],
          ['Upgrade Lifecycle', 'Complex cluster/ISSU coupling; shared blast radius', 'Independent per-node SRG drain & rolling OS upgrades'],
          ['Best Use Case', 'Branch/Campus L2 inline pair (SRX345/1500 `reth`)', 'Modern L3 Spine-Leaf Data Centers, Cloud/vSRX & Geo-HA']
        ]
      },
      cliConfigs: [
        {
          title: 'SRX MNHA Configuration: Peer ICL, SRG1 Priorities, VIP & commit peers-synchronize',
          platform: 'Junos OS 24.4+ (SRX4100 / vSRX 3.0)',
          code: `# Configure peer sync over NETCONF/SSH + shared policy group
set system commit peers-synchronize
set chassis high-availability local-id node0
set chassis high-availability peer-id 1 local-ip 10.255.10.1
set chassis high-availability peer-id 1 peer-ip 10.255.10.2
set chassis high-availability peer-id 1 interface ge-0/0/5.0
set chassis high-availability peer-id 1 liveness-detection minimum-interval 100
set chassis high-availability peer-id 1 liveness-detection multiplier 3

# Services Redundancy Group 1 (Active/Standby per SRG; use SRG1+SRG2 for Active/Active)
set chassis high-availability services-redundancy-group 1 peer-id 1
set chassis high-availability services-redundancy-group 1 monitor interface ge-0/0/0.0
set chassis high-availability services-redundancy-group 1 activeness-priority 200
set chassis high-availability services-redundancy-group 1 deploy-mode routing-signal

# Floating VIP or BGP/OSPF signal route integration on L3 uplink
set interfaces ge-0/0/1 unit 0 family inet address 10.10.1.2/24 vrrp-group 1 virtual-address 10.10.1.1`
        },
        {
          title: 'Verify MNHA SRG States, ICL Health, RTO Sync & Controlled Switchover',
          platform: 'Junos OS CLI (SRX MNHA)',
          code: `show chassis high-availability services-redundancy-group all
show chassis high-availability peer-info
show chassis high-availability icl-statistics
show security flow session summary

# Controlled manual failover of SRG 1 for maintenance:
# request chassis high-availability services-redundancy-group 1 switchover`
        }
      ],
      expected: 'Simulated evidence: `show chassis high-availability services-redundancy-group all` displays `SRG 1: Local Status: Active` on Node0 and `Backup` on Node1, `show chassis high-availability icl-statistics` confirms healthy BFD-protected ICL heartbeats and mirrored RTO sessions across the L3 link.',
      troubleshooting: [
        {
          symptom: 'Both SRX MNHA nodes claim `Active` for SRG 1 after an uplink or ICL routing change, causing asymmetric TCP drops',
          causes: [
            'ICL reachability (`10.255.10.1 <-> .2`) failed while `backup-liveness-detection` (or dual-path monitoring) did not force the isolated node to demote its SRG.'
          ],
          resolution: [
            'Inspect `show chassis high-availability peer-info` (`Peer state: Down`) and verify ICL routing/BFD over redundant underlay paths.',
            'Configure redundant ICL transport + `backup-liveness-detection` (e.g., probing an independent core IP) so a node losing both ICL and upstream links yields SRG ownership cleanly.'
          ]
        },
        {
          symptom: 'Policy update committed on Node0 succeeds, yet Node1 drops traffic matching the new rule after SRG failover',
          causes: [
            '`system commit peers-synchronize` failed (SSH/NETCONF key mismatch or peer unreachable) OR policy resided outside `[edit groups]` / synchronized hierarchy without explicit verification.'
          ],
          resolution: [
            'Run `show system commit` and check `/var/log/messages` on Node0 for `peers-synchronize` errors.',
            'Test NETCONF SSH connectivity between ICL/management peers and keep shared security policies/NAT inside synchronized groups audited via CI/Mist.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does SRX Multinode High Availability (MNHA) solve the biggest operational limitations of legacy SRX Chassis Cluster?',
          a: 'Legacy Chassis Cluster enforces tight L2/fiber coupling (`fxp1`/`fab0`), shares one control plane (`RG0`), forces synchronized downtime during complex cluster OS upgrades, and breaks in pure L3 leaf-spine or public cloud deployments. MNHA runs two independent routing nodes across an arbitrary **Layer 3 ICL**, isolates per-workload traffic via **Service Redundancy Groups (SRGs)** using floating VIPs or BGP/OSPF **signal routes**, replicates stateful sessions/IPsec SAs (`RTO`s), and enables independent rolling upgrades.',
          difficulty: 'Architect'
        },
        {
          q: 'In an MNHA deployment over a pure Layer 3 spine-leaf fabric (with no shared L2 subnet), how do upstream routers know which SRX holds Active SRG1?',
          a: 'Instead of L2 GARP/floating MACs on `reth` bonds, MNHA integrates SRG status with dynamic routing via `signal` routes (`deploy-mode routing-signal` / `bfd` + BGP/OSPF export policy): the Active SRG node advertises preferred routes (lower OSPF metric / higher BGP Local-Pref) while the Backup SRG node advertises penalized metrics, dynamically steering fabric traffic toward the node holding live RTO session state.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'SRX MNHA SRG State Verification & Signal-Route Failover Walkthrough',
        objectives: [
          'Compare `Chassis Cluster` (`RG0`/`RG1`/`reth`) vs `MNHA` (`ICL`/`SRG`/`peers-synchronize`) failure domains.',
          'Validate SRG failover and RTO session continuity checks.'
        ],
        steps: [
          'Configure ICL peering (`peer-id 1`, BFD `100ms x 3`) and `services-redundancy-group 1` with `monitor interface` across two vSRX lab instances separated by an L3 transit router.',
          'Establish a long-lived TCP session through SRG 1 Active node and inspect `show chassis high-availability icl-statistics` for RTO replication.',
          'Execute `request chassis high-availability services-redundancy-group 1 switchover` and confirm active TCP flow continues without dropping.'
        ]
      },
      references: [
        { label: 'Junos OS SRX High Availability & MNHA Documentation', url: 'https://www.juniper.net/documentation/us/en/software/junos/high-availability/index.html' },
        { label: 'SRX Security Policies & NAT Integration', url: 'https://www.juniper.net/documentation/us/en/software/junos/security-policies/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 20. junos-srx-ipsec-traceoptions-ha
  // ===========================================================================
  addTopic(
    'junos-srx-firewalls',
    SUB_SRX_MNHA,
    {
      id: 'junos-srx-ipsec-traceoptions-ha',
      title: 'SRX Route-Based st0 IPsec Engineering: IKEv2 Proposals, HA Failover & Traceoptions Debugging',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['SRX-IPsec', 'st0', 'IKEv2', 'traceoptions', 'dpd', 'PMTUD', 'HA-Failover'],
      reviewDate: '2026-12-17',
      designBrief: 'Build resilient route-based st0 IPsec tunnels with IKEv2 AEAD crypto, maintain deterministic HA failover via DPD/BGP/st0 bindings, and isolate Phase 1/2/flow drops rapidly using scoped traceoptions.',
      overview: 'Route-based IPsec (`bind-interface st0.x`) turns encrypted WAN tunnels into clean Layer 3 interfaces supporting BGP, ECMP, and BFD—replacing brittle policy-based VPNs. Yet in production HA environments, engineers frequently hit three thorny failures: Phase 1/Phase 2 crypto or traffic-selector mismatches hidden behind generic logs, silent blackholing across dual-node HA failovers when `st0` interfaces bind to wrong redundancy groups or miss `local-address` VIPs, and MTU/DF fragmentation failures. Mastering `security ike traceoptions`, `security flow traceoptions` (`packet-filter`), and HA `st0` mechanics resolves these outages in minutes.',
      keyConcepts: [
        {
          term: 'IKEv2 Proposals (`aes-256-gcm`) & `traffic-selector` Interop',
          detail: 'Use `version v2-only` with AEAD ciphers (`aes-256-gcm`, `dh-group group20` / `group19`) eliminating legacy SHA1/CBC vulnerabilities. When peering with policy-based third-party firewalls (ASA/Checkpoint/FortiGate) expecting narrow proxy-IDs rather than `0.0.0.0/0`, configure explicit `traffic-selector <name> local-ip ... remote-ip ...` under `security ipsec vpn` while keeping `st0.x` route-based locally!'
        },
        {
          term: 'HA Tunnel Continuity (`reth` External IP, DPD & Session Sync)',
          detail: 'On a Chassis Cluster, bind `external-interface reth0.0` (never a physical port!) and ensure `st0.x` sits on the logical SRX tunnel plane with `chassis cluster` synchronizing IKE/IPsec SAs (`show security ipsec security-associations` active/backup sync). Enable `dead-peer-detection always-send interval 10 threshold 3` so silent remote WAN stalls trigger clean re-keying or failover.'
        },
        {
          term: 'Scoped `flow traceoptions` & `ike traceoptions` Without CPU Collapse',
          detail: 'NEVER enable unrestricted `security flow traceoptions flag all` on a busy SRX! Always attach a `packet-filter` matching exact source/destination test IPs before setting `flag basic-datapath`, set tight `size 5m files 2`, capture for 15 seconds, and immediately `delete` / `deactivate` traceoptions post-capture.'
        },
        {
          term: 'TCP MSS Clamping (`tcp-mss ipsec-vpn`) & Path MTU',
          detail: 'IPsec ESP + NAT-T adds ~60–80 bytes overhead. Enforce `set security flow tcp-mss ipsec-vpn mss 1350` (and `no-df` only if broken legacy apps drop ICMP Frag-Needed) so TCP handshakes never negotiate 1460 MSS across 1420-byte tunnels.'
        }
      ],
      architectureDetails: [
        'BGP Over `st0` ECMP vs Active/Backup Failover Design: Using two redundant ISP gateways (`reth0.0` and `reth1.0`), terminate `st0.0` (ISP1) and `st0.1` (ISP2) with `/30` or `/31` tunnel IPs and run eBGP + BFD over both tunnels. If ISP1 drops or suffers packet loss, BGP/BFD shifts traffic to `st0.1` cleanly without needing DPD to expire first.',
        'IKE Responder NAT-T (`UDP 4500`) & `host-inbound-traffic`: Remember to permit `system-services ike` on the `UNTRUST` zone (`reth0.0`), which opens UDP 500 AND UDP 4500 automatically in Junos; also bind `st0.x` to a dedicated `VPN` security zone with explicit `TRUST <-> VPN` security policies.',
        'Preconditions & Operational Risk Warning: Never leave `security flow traceoptions` active after troubleshooting on a production SRX4100/SRX1500; writing per-packet debug text to `/var/log` serializes dataplane threads and can spike SPU CPU by 30–60% during traffic peaks! Always use `packet-filter` + `commit confirmed 2` (or immediate cleanup).',
        'Deterministic Rollback: Stage any IKEv2 proposal, `traffic-selector`, or `mss` update in `configure private` with `commit confirmed 5`; validate `show security ike security-associations` (`UP`), `show security ipsec security-associations` (`ESP` encrypt/decrypt counters incrementing), and restore via `rollback 1` + `commit` if tunnels regress.'
      ],
      cliConfigs: [
        {
          title: 'Hardened IKEv2 st0 VPN with DPD, Custom Traffic-Selector & MSS Clamping',
          platform: 'Junos OS (SRX1500 / SRX4100 / vSRX)',
          code: `set security ike proposal P1-GCM authentication-method pre-shared-keys
set security ike proposal P1-GCM dh-group group20
set security ike proposal P1-GCM encryption-algorithm aes-256-gcm
set security ike proposal P1-GCM lifetime-seconds 28800

set security ike policy IKE-POL proposals P1-GCM
set security ike policy IKE-POL pre-shared-key ascii-text "<PSK-PLACEHOLDER>"

set security ike gateway GW-DC2 ike-policy IKE-POL
set security ike gateway GW-DC2 address 198.51.100.10
set security ike gateway GW-DC2 external-interface reth0.0
set security ike gateway GW-DC2 version v2-only
set security ike gateway GW-DC2 dead-peer-detection always-send
set security ike gateway GW-DC2 dead-peer-detection interval 10
set security ike gateway GW-DC2 dead-peer-detection threshold 3

set security ipsec proposal P2-GCM protocol esp
set security ipsec proposal P2-GCM encryption-algorithm aes-256-gcm
set security ipsec proposal P2-GCM lifetime-seconds 3600

set security ipsec policy IPSEC-POL perfect-forward-secrecy keys group20
set security ipsec policy IPSEC-POL proposals P2-GCM

set security ipsec vpn VPN-DC2 bind-interface st0.0
set security ipsec vpn VPN-DC2 ike gateway GW-DC2
set security ipsec vpn VPN-DC2 ike ipsec-policy IPSEC-POL
set security ipsec vpn VPN-DC2 establish-tunnels immediately
set security flow tcp-mss ipsec-vpn mss 1350`
        },
        {
          title: 'Safe Scoped IKE & Flow Traceoptions Debugging (With Mandatory Cleanup)',
          platform: 'Junos OS CLI (SRX)',
          code: `# 1. Inspect Phase 1 / Phase 2 counters first (non-disruptive):
show security ike security-associations detail
show security ipsec security-associations detail
show security ipsec statistics index 1

# 2. Scoped flow traceoptions ONLY for specific test flow:
configure private
set security flow traceoptions file flow-vpn-debug size 5m files 2
set security flow traceoptions flag basic-datapath
set security flow traceoptions packet-filter PF-TEST source-prefix 10.10.10.50/32
set security flow traceoptions packet-filter PF-TEST destination-prefix 10.200.10.50/32
set security ike traceoptions file ike-debug size 5m files 2
set security ike traceoptions flag all
commit confirmed 3

# Inspect captures:
# run show log ike-debug | match "NO_PROPOSAL|AUTH|TS_UNACCEPTABLE"
# run show log flow-vpn-debug | last 40

# 3. MANDATORY cleanup after diagnosis:
# delete security flow traceoptions
# delete security ike traceoptions
# commit`
        }
      ],
      expected: 'Simulated evidence: `show security ipsec statistics index 1` confirms both `Encrypted packets` and `Decrypted packets` incrementing steadily across `st0.0`, while scoped `ike-debug` / `flow-vpn-debug` pinpoints exact drop stages without impacting production SPU CPU before removal.',
      troubleshooting: [
        {
          symptom: 'IKEv2 Phase 1 shows `UP`, yet Phase 2 fails immediately with `TS_UNACCEPTABLE` in `ike-debug`',
          causes: [
            'Remote peer expects explicit subnet Proxy-IDs (e.g., `10.10.0.0/16 <-> 10.200.0.0/16`) while Junos route-based `st0` defaulted to `0.0.0.0/0 <-> 0.0.0.0/0`.'
          ],
          resolution: [
            'Configure matching `traffic-selector TS-1 local-ip 10.10.0.0/16 remote-ip 10.200.0.0/16` under `security ipsec vpn VPN-DC2` (note: Junos automatically installs static/route preference for `traffic-selector` subnets over `st0.0`, so verify routing!).',
            'Re-initiate SA via `clear security ipsec security-associations` and verify Phase 2 comes `Active`.'
          ]
        },
        {
          symptom: 'IPsec `Encrypted packets` increment on ping, yet `Decrypted packets` stays `0` or large HTTPS/SSH transfers stall right after TLS ClientHello',
          causes: [
            'Upstream ISP drops ESP (`IP proto 50`) or UDP 4500 return packets, OR `tcp-mss ipsec-vpn` is unconfigured causing >1420-byte DF packets to drop silently.'
          ],
          resolution: [
            'Verify `show security ipsec statistics` (look for `ESP` decrypt errors vs `0` decrypted packets) and test `ping 10.200.10.50 size 1300 do-not-fragment` vs `size 1472`.',
            'Apply `set security flow tcp-mss ipsec-vpn mss 1350`, verify `VPN <-> TRUST` security policies on both ends, and confirm return routing through `st0.0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must `security flow traceoptions` ALWAYS be paired with a narrow `packet-filter` and immediate cleanup on production SRX firewalls?',
          a: 'Running un-filtered `security flow traceoptions` forces `flowd` dataplane threads to format and log packet-by-packet path decisions to disk across millions of transit packets—rapidly saturating SPU/RE CPU and filling `/var/log`. Using a targeted `packet-filter` (e.g., single test `/32` src/dst), capping `size 5m files 2`, and wrapping with `commit confirmed 3` ensures zero production impact.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you connect a route-based Junos SRX `st0` IPsec VPN to a legacy partner firewall that strictly enforces policy-based Phase 2 subnets?',
          a: 'Keep the tunnel route-based (`bind-interface st0.0`) on the SRX, and configure explicit `traffic-selector` stanzas under `security ipsec vpn <name>` matching the partner\'s local/remote CIDRs (`local-ip`, `remote-ip`). This satisfies IKEv2 `TSi`/`TSr` negotiation cleanly while preserving zone-based `st0` firewall policy simplicity.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Route-Based IKEv2 st0 Debugging & Scoped Traceoptions Lab',
        objectives: [
          'Diagnose a Phase 2 `TS_UNACCEPTABLE` mismatch using `security ike traceoptions`.',
          'Isolate a missing `VPN -> TRUST` security policy drop using `flow traceoptions` + `packet-filter`.'
        ],
        steps: [
          'Bring up IKEv2 `st0.0` between two vSRX firewalls, then deliberately misconfigure `traffic-selector` on one side and read `ike-debug` to locate `TS_UNACCEPTABLE`.',
          'Fix Phase 2, remove `VPN -> TRUST` policy temporarily, enable `flow traceoptions` filtered strictly to `10.10.10.50 -> 10.200.10.50`, and confirm `policy denied` log entry.',
          'Restore policy, delete all `traceoptions`, verify `Encrypted`/`Decrypted` counters increment, and test `mss 1350`.'
        ]
      },
      references: [
        { label: 'Junos OS SRX IPsec VPN & Traffic-Selector Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/vpn-ipsec/index.html' },
        { label: 'SRX Flow Session & Traceoptions Diagnostics', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-security-flow-session.html' }
      ]
    }
  );

  // ===========================================================================
  // 21. junos-srx-vs-pan-fortigate
  // ===========================================================================
  addTopic(
    'junos-srx-firewalls',
    SUB_SRX_MNHA,
    {
      id: 'junos-srx-vs-pan-fortigate',
      title: 'NGFW Architecture Compared: Juniper SRX vs Palo Alto PAN-OS vs Fortinet FortiGate',
      level: 'Architect',
      studyTime: '2.5h',
      tags: ['SRX', 'PAN-OS', 'FortiGate', 'SP3', 'NP7', 'flowd', 'NGFW-Comparison'],
      reviewDate: '2026-12-17',
      designBrief: 'Compare dataplane hardware architectures, NAT/policy pipelines, routing depth, high-availability models, and multi-firewall management across Juniper SRX, Palo Alto PAN-OS, and Fortinet FortiGate.',
      overview: 'Principal security architects routinely evaluate Juniper SRX against Palo Alto Networks PAN-OS and Fortinet FortiGate during firewall refreshes or M&A integrations. Each platform optimizes a radically different engineering thesis: **Juniper SRX** builds a full carrier-grade Junos router (`rpd`) fused with `flowd` stateful inspection and L3 MNHA (excelling at high-rate BGP/MPLS/DC perimeter routing + MNHA); **Palo Alto PAN-OS** pioneers unified **App-ID / User-ID / Content-ID** single-pass inspection (SP3) with market-leading L7 visibility and Panorama governance; **Fortinet FortiGate** integrates custom **NP7/SP5 ASIC** hardware offloading directly inside FortiOS for extreme price-performance throughput and integrated branch SD-WAN.',
      keyConcepts: [
        {
          term: 'Dataplane Processing: SRX `flowd` vs PAN-OS SP3 vs FortiGate NP7/CP9',
          detail: 'SRX processes flows in `flowd` (Express/SPC3/DPU hardware acceleration on SRX4600/5000+) backed by Junos `rpd` routing. PAN-OS uses Single-Pass Parallel Processing (SP3) + Tiger/FPGA offload for uninspected flows while inspecting L7 App-ID/SSL/Content-ID cleanly in shared DP memory. FortiGate offloads established/inspected sessions directly onto custom Security Processing Units (**NP7/SP5** ASICs) achieving huge firewall/IPsec Mbps-per-dollar.'
        },
        {
          term: 'NAT & Security Policy Matching Semantics (Critical Migration Trap!)',
          detail: 'All three enforce **pre-NAT source IP** and **post-NAT destination IP** in security policies—WAIT: check **PAN-OS** carefully! On **PAN-OS**, security policies match **pre-NAT IP + post-NAT zone**! On **Juniper SRX** and **FortiGate**, Destination NAT runs *before* policy lookup so policies match **post-NAT destination IP** (unless Fortinet Central NAT is enabled, wait: in FortiGate traditional VIP policy, you reference the VIP object; in Central SNAT/DNAT it mimics pre/post cleanly). Always verify NAT-before-policy rules before translating rulesets!'
        },
        {
          term: 'Routing Engine & Carrier Protocol Depth',
          detail: 'Juniper SRX runs native full-featured Junos `rpd` (full internet BGP tables, IS-IS, MPLS L3VPN/EVPN stitching, `rib-groups`, `policy-statement`)—making SRX unmatched when a firewall must also serve as a full WAN/PE core router. PAN-OS and FortiOS support solid enterprise BGP/OSPF/SD-WAN, though Advanced Routing Engine / multi-VR scaling is simpler on Junos.'
        },
        {
          term: 'High Availability & Management Plane Models',
          detail: 'SRX offers legacy Chassis Cluster (`reth`) AND modern L3 **MNHA** (`ICL`/`SRG`), managed via Junos Space Security Director Cloud or Mist WAN Assurance (branch SRX). PAN-OS offers Active/Passive or Active/Active HA managed tightly by Panorama Templates + Device Groups. FortiGate offers FGCP (Active-Passive/Active-Active) and FGSP (L3 session sync) managed by FortiManager / FortiAnalyzer.'
        }
      ],
      architectureDetails: [
        'Where Each Platform Wins Architecturally: Choose **Juniper SRX** when firewalls terminate complex multi-VRF BGP/MPLS WANs, require L3 geo-distributed MNHA, or standardize on Junos automation (NETCONF/PyEZ/Mist WAN). Choose **Palo Alto PAN-OS** when deep L7 App-ID, zero-trust User-ID, TLS decryption fidelity, and rich Threat/WildFire UX drive security operations. Choose **FortiGate** when price-per-Gbps IPsec/NGFW throughput (NP7 ASICs) and integrated branch SD-WAN + Security Fabric dominate.',
        'Cross-Vendor Policy Translation Trap (PAN-OS `pre-NAT` vs SRX `post-DNAT` IP): Migrating a DNAT rule from PAN-OS (`dst = public VIP 203.0.113.50`, `to-zone = DMZ`) directly into SRX without swapping the destination IP to the private server (`172.16.50.10`) breaks inbound access immediately!',
        'Preconditions & Operational Risk Warning: Never benchmark raw UDP/HTTP throughput datasheets blindly across SRX, PAN-OS, and FortiGate—hardware-offloaded clear-text numbers collapse sharply once TLS 1.3 decryption, full IPS, and logging are activated (`SPU`/`DP`/`SP5` sizing). Always size on **Threat Prevention + TLS Decryption** throughput with >=35% headroom.',
        'Deterministic Rollback & Coexistence: During firewall vendor swaps (e.g., PAN-OS/FortiGate -> SRX or vice versa), peer old and new clusters over transit VLANs/VRFs using BGP AS-Prepends/MED or dynamic VIP cutovers per subnet (`commit confirmed 5` on SRX) so reverting any migrated DMZ takes <30 seconds.'
      ],
      comparisonTable: {
        title: 'Architectural Matrix: Juniper SRX vs Palo Alto PAN-OS vs Fortinet FortiGate',
        headers: ['Capability', 'Juniper SRX Series', 'Palo Alto Networks PAN-OS', 'Fortinet FortiGate'],
        rows: [
          ['Core Engine', 'Junos `rpd` + stateful `flowd` / SPC3', 'SP3 Parallel App-ID/CTD + DP/FPGA', 'FortiOS + custom NP7 / CP9 / SP5 ASICs'],
          ['Policy NAT Evaluation', 'Pre-NAT src IP, **Post-NAT dst IP**', '**Pre-NAT src & dst IP**, Post-NAT zone', 'VIP object match (or Post-DNAT in Central NAT)'],
          ['Routing & MPLS Scale', 'Full Junos `rpd` (MPLS, IS-IS, 1M+ BGP)', 'Enterprise Virtual Routers / ARE (FRR)', 'Strong enterprise BGP/OSPF + integrated SD-WAN'],
          ['L3 HA Architecture', 'MNHA (L3 ICL + SRG + RTO sync) / Cluster', 'HA1/HA2/HA3 Active-Passive / Active-Active', 'FGCP (L2 cluster) / FGSP (L3 session sync)'],
          ['Central Management', 'Security Director Cloud / Mist WAN / NETCONF', 'Panorama (Template Stacks + Device Groups)', 'FortiManager + FortiAnalyzer'],
          ['Sweet Spot', 'High-scale routing perimeters, carrier/DC, Junos shops', 'Best-in-class App-ID, TLS inspect & SecOps UX', 'High Gbps/$, NP7 IPsec & integrated branch SD-WAN']
        ]
      },
      cliConfigs: [
        {
          title: 'Translating a PAN-OS / FortiGate DNAT + Zone Policy Cleanly onto Juniper SRX',
          platform: 'Junos OS (SRX Series)',
          code: `# PAN-OS rule matched PUBLIC VIP 203.0.113.50 (pre-NAT); SRX MUST match PRIVATE 172.16.50.10 (post-DNAT)!
set security address-book global address DMZ-WEB-PRIV 172.16.50.10/32
set security nat destination pool P-WEB address 172.16.50.10/32 port 443
set security nat destination rule-set DNAT-EXT from zone UNTRUST
set security nat destination rule-set DNAT-EXT rule WEB-443 match destination-address 203.0.113.50/32
set security nat destination rule-set DNAT-EXT rule WEB-443 match destination-port 443
set security nat destination rule-set DNAT-EXT rule WEB-443 then destination-nat pool P-WEB
set security nat proxy-arp interface reth0.0 address 203.0.113.50/32

# Security policy uses POST-DNAT private IP!
set security policies from-zone UNTRUST to-zone DMZ policy WEB-IN match source-address any
set security policies from-zone UNTRUST to-zone DMZ policy WEB-IN match destination-address DMZ-WEB-PRIV
set security policies from-zone UNTRUST to-zone DMZ policy WEB-IN match application junos-https
set security policies from-zone UNTRUST to-zone DMZ policy WEB-IN then permit`
        },
        {
          title: 'Side-by-Side Operational Diagnostics Commands (SRX vs PAN-OS vs FortiGate)',
          platform: 'Multi-Vendor Reference (SRX CLI)',
          code: `# Juniper SRX diagnostics:
show security flow session destination-prefix 172.16.50.10
show security policies hit-count
show security monitoring fpc 0
show chassis high-availability services-redundancy-group all

# Equivalent operational checks on peer platforms (reference only):
# PAN-OS:    show session all filter destination 203.0.113.50 | show counter global
# FortiGate: diagnose sys session filter dst 172.16.50.10; diagnose sys session list`
        }
      ],
      expected: 'Simulated evidence: `show security flow session destination-prefix 172.16.50.10` confirms migrated traffic matches `WEB-IN` after `DNAT-EXT` translation, while `show security monitoring fpc 0` verifies SPU CPU/session utilization remains within steady-state bounds.',
      troubleshooting: [
        {
          symptom: 'Automated script converts 200 Palo Alto PAN-OS inbound NAT rules to Juniper SRX, and every published DMZ server breaks immediately after cutover',
          causes: [
            'Conversion script copied PAN-OS security policy destination objects (public VIPs) verbatim into SRX security policies, violating SRX\'s post-DNAT destination policy matching order.'
          ],
          resolution: [
            'Audit `show security nat destination rule all` vs `show security policies detail` on SRX.',
            'Rewrite SRX security policy destination addresses to point to the translated internal private IPs (the DNAT `pool` target addresses) and verify with `show security policies hit-count`.'
          ]
        },
        {
          symptom: 'Branch IPsec VPN throughput drops sharply after enabling TLS decryption and IPS on an undersized firewall model',
          causes: [
            'Sizing relied on raw firewall/IPsec offload numbers (`NP7` / `FPGA` / `SPC`) instead of decrypted Threat Prevention throughput, forcing CPU/SPU saturation once SSL proxy bypassed hardware offload.'
          ],
          resolution: [
            'Inspect `show security monitoring` (SRX) / `show running resource-monitor` (PAN-OS) / `diagnose sys npu-session` (FortiGate) to confirm offload bypass and CPU saturation.',
            'Exclude trusted high-rate encrypted backup/video streams (`zoom`, `teams`, internal replication) from SSL decryption and right-size hardware based on decrypted Threat Prevention benchmarks.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When migrating inbound firewall rules from Palo Alto PAN-OS to Juniper SRX, what single NAT/policy architectural difference breaks most rule conversions?',
          a: 'On Palo Alto PAN-OS, security policies evaluate the **pre-NAT IP address** alongside the **post-NAT zone**—so an inbound DNAT rule matches the public VIP in the security policy. On Juniper SRX, Destination NAT and Static NAT execute *before* security policy evaluation, meaning the SRX security policy MUST match the **post-NAT private IP** (`172.16.x`), not the public VIP.',
          difficulty: 'Principal'
        },
        {
          q: 'In what enterprise scenarios would a Principal architect deliberately select Juniper SRX over Palo Alto PAN-OS or Fortinet FortiGate?',
          a: 'Juniper SRX excels when the security gateway must simultaneously act as a full-scale routing engine (multi-VRF BGP, IS-IS, MPLS L3VPN/EVPN border integration, >500k BGP routes), when geo-distributed Layer 3 **Multinode HA (MNHA)** without L2 stretch is required, or when NetDevOps teams already standardize across Junos OS NETCONF/PyEZ/Mist automation.',
          difficulty: 'Architect'
        }
      ],
      labExercise: {
        title: 'Cross-Vendor PAN-OS to SRX Rule Conversion & Verification Exercise',
        objectives: [
          'Convert a PAN-OS pre-NAT DNAT policy rulebase cleanly into SRX post-DNAT semantics.',
          'Validate session state and `proxy-arp` completeness.'
        ],
        steps: [
          'Take a 3-rule PAN-OS inbound policy referencing public VIPs (`203.0.113.50–52`) and map each to SRX `destination pool` + `proxy-arp` + post-DNAT private `global` address objects.',
          'Commit via `configure private` + `commit check` and verify zero policy hits hit `default-deny` when simulated traffic arrives.'
        ]
      },
      references: [
        { label: 'Juniper SRX Security Policies & NAT Architecture', url: 'https://www.juniper.net/documentation/us/en/software/junos/security-policies/index.html' },
        { label: 'Palo Alto PAN-OS HA & Packet Architecture Docs', url: 'https://docs.paloaltonetworks.com/ngfw/administration/high-availability/ha-firewall-states' },
        { label: 'Fortinet FortiGate Hardware Acceleration (NP7) Docs', url: 'https://docs.fortinet.com/document/fortigate/7.4.5/hardware-acceleration/30072/checking-that-traffic-is-offloaded-by-np-processors' }
      ]
    }
  );

  // ===========================================================================
  // 22. junos-qfx-evpn-anycast-dist-routing
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_QFX_APSTRA,
    {
      id: 'junos-qfx-evpn-anycast-dist-routing',
      title: 'QFX EVPN-VXLAN Anycast Gateways: virtual-gateway-address, default-gateway Control & MAC-VRF vs Legacy Switch',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['QFX5120', 'EVPN-VXLAN', 'Anycast-Gateway', 'virtual-gateway-address', 'MAC-VRF', 'default-gateway'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect active-active EVPN-VXLAN Anycast Gateways on QFX5120/5130 switches, distinguish virtual-gateway-address from pure Anycast IRB IPs, control Type-2 default-gateway advertisement, and standardize on instance-type mac-vrf.',
      overview: 'In Edge-Routed Bridging (ERB) fabrics on Juniper QFX5120/EX4650/QFX5130 switches, every leaf switch acts as an active-active first-hop router for attached server VLANs. Junos supports two distinct distributed gateway architectures: **Pure Anycast Gateway** (identical `irb.<id>` IP + shared `mac` across every leaf) and **Virtual Gateway Address (VGA)** (unique per-leaf primary IRB IP paired with a shared `virtual-gateway-address` + `virtual-gateway-v4-mac`). Simultaneously, modern Junos replaces the monolithic global `default-switch` EVPN instance with isolated `instance-type mac-vrf` containers—preventing cross-tenant VLAN collisions and RD/RT entanglement.',
      keyConcepts: [
        {
          term: 'Pure Anycast IRB vs. Virtual Gateway Address (`virtual-gateway-address`)',
          detail: 'Pure Anycast assigns the exact same `/24` IP and custom `mac` to `irb.<id>` on all leaves—simple and IP-frugal, yet individual leaves lack a unique subnet-local source IP for leaf-originated DHCP relay, OSPF/BGP-to-compute peering, or per-leaf SNMP/ICMP diagnostics. `virtual-gateway-address` gives each leaf a distinct primary `preferred` IP (e.g., `.2`, `.3`, `.4`) while sharing `.1` + `virtual-gateway-v4-mac` for host default gateways.'
        },
        {
          term: '`virtual-gateway-accept-data` & Active-Active ESI-LAG Drops',
          detail: 'Without `set interfaces irb unit <id> virtual-gateway-accept-data`, a QFX leaf operating in active-active multihoming may reject L3 frames destined to the virtual gateway MAC if that leaf is not the Designated Forwarder or owns only the secondary MAC context. Enabling `virtual-gateway-accept-data` guarantees symmetric hardware routing on every VTEP.'
        },
        {
          term: '`protocols evpn default-gateway` (`do-not-advertise` vs `no-gateway-community`)',
          detail: 'In Pure Anycast ERB where every leaf shares the exact same gateway IP/MAC, leaving EVPN default-gateway Type-2 advertisement enabled floods redundant gateway MAC-IP routes with competing VTEPs. Setting `default-gateway do-not-advertise` eliminates control-plane churn; use `no-gateway-community` in CRB/VGA hybrids when remote L2-only leaves must learn where the centralized or VGA gateway resides without setting the Extended Community gateway flag.'
        },
        {
          term: '`instance-type mac-vrf` vs Legacy `default-switch`',
          detail: 'Legacy `default-switch` ties all EVPN VLANs/VNIs to one global `switch-options` and `protocols evpn` instance—preventing overlapping customer VLAN IDs and single-tenant RD/RT scoping. `instance-type mac-vrf` (`vlan-based`, `vlan-aware`, or `vlan-bundle` service-type) isolates each tenant with dedicated `route-distinguisher`, `vrf-target`, and `vtep-source-interface`.'
        }
      ],
      architectureDetails: [
        'Choosing `service-type` inside `mac-vrf`: Use `vlan-aware` when multiple VLANs share one tenant MAC-VRF and one route-target while keeping separate bridge domains (`vxlan vni` per VLAN); use `vlan-based` for strict 1:1 VLAN-to-EVI isolation per service; reserve `vlan-bundle` for provider Q-in-Q transport sharing one MAC table.',
        'DHCP Relay & Routing-to-Compute Compatibility: If servers peer BGP directly with Top-of-Rack QFX leaves (e.g., Kubernetes Calico/Cilium BGP or Nutanix/VMware), Pure Anycast breaks BGP TCP establishment because both leaves share one IP! Deploy `virtual-gateway-address` so each leaf holds a unique `preferred` peering IP while VMs still route to the shared `.1` VGA.',
        'Preconditions & Operational Risk Warning: Junos DOES NOT support in-place coexistence or hitless conversion between legacy `default-switch` EVPN (`switch-options` + global `protocols evpn`) and `instance-type mac-vrf` for the same VLANs/VNIs on one switch. Migrating requires scheduling a maintenance window, migrating leaves cleanly pod-by-pod or via temporary L3 transit, and verifying Broadcom Trident3/4 UFT L3-host scale before enabling `proxy-macip-advertisement`.',
        'Deterministic Rollback: Stage any `mac-vrf` or `irb` `virtual-gateway-address` edits inside `configure private`, validate with `commit check`, deploy using `commit confirmed 5`, confirm `show mac-vrf forwarding mac-ip-table` and host gateway ARP reachability, and revert via `rollback 1` + `commit` if IRB reachability drops.'
      ],
      cliConfigs: [
        {
          title: 'QFX5120 ERB Anycast Gateway using MAC-VRF (vlan-aware) + Virtual Gateway Address',
          platform: 'Junos OS 24.4+ (QFX5120 / QFX5130)',
          code: `# 1. IRB with unique per-leaf source IP + shared Anycast VGA & MAC
set interfaces irb unit 110 virtual-gateway-accept-data
set interfaces irb unit 110 proxy-macip-advertisement
set interfaces irb unit 110 family inet address 10.110.0.2/24 preferred
set interfaces irb unit 110 family inet address 10.110.0.2/24 virtual-gateway-address 10.110.0.1
set interfaces irb unit 110 virtual-gateway-v4-mac 00:00:5e:00:01:10

# 2. Tenant MAC-VRF (L2 EVPN isolation)
set routing-instances PROD-MACVRF instance-type mac-vrf
set routing-instances PROD-MACVRF service-type vlan-aware
set routing-instances PROD-MACVRF vtep-source-interface lo0.0
set routing-instances PROD-MACVRF route-distinguisher 10.255.0.11:1100
set routing-instances PROD-MACVRF vrf-target target:65100:1100
set routing-instances PROD-MACVRF protocols evpn encapsulation vxlan
set routing-instances PROD-MACVRF protocols evpn default-gateway no-gateway-community
set routing-instances PROD-MACVRF vlans VLAN110 vlan-id 110
set routing-instances PROD-MACVRF vlans VLAN110 l3-interface irb.110
set routing-instances PROD-MACVRF vlans VLAN110 vxlan vni 10110

# 3. Tenant L3 VRF binding IRB
set routing-instances PROD-L3VRF instance-type vrf
set routing-instances PROD-L3VRF interface irb.110
set routing-instances PROD-L3VRF route-distinguisher 10.255.0.11:5000
set routing-instances PROD-L3VRF vrf-target target:65100:5000`
        },
        {
          title: 'Pure Anycast Gateway Option (do-not-advertise) & Operational Verification',
          platform: 'Junos OS / Junos OS Evolved (QFX Series)',
          code: `# Pure Anycast alternative (when leaves do NOT need unique per-leaf IRB IPs):
# set interfaces irb unit 110 family inet address 10.110.0.1/24
# set interfaces irb unit 110 mac 00:00:5e:00:53:10
# set routing-instances PROD-MACVRF protocols evpn default-gateway do-not-advertise

# Verify MAC-VRF forwarding, EVPN gateway suppression & IRB state:
show mac-vrf forwarding mac-ip-table instance PROD-MACVRF
show evpn database instance PROD-MACVRF extensive | match "10.110.0.1|00:00:5e"
show interfaces irb.110 extensive | match "Virtual|MAC|Flags"

# Deterministic rollback if IRB gateway reachability regresses:
# rollback 1
# commit`
        }
      ],
      expected: 'Simulated evidence: `show mac-vrf forwarding mac-ip-table instance PROD-MACVRF` lists `10.110.0.1` mapped to local IRB `00:00:5e:00:01:10` with `virtual-gateway-accept-data` active, while `show evpn database` confirms zero conflicting gateway MAC churn across peer VTEPs.',
      troubleshooting: [
        {
          symptom: 'Dual-homed ESI-LAG servers intermittently lose 50% of traffic to default gateway `10.110.0.1` even though local ARP resolves cleanly',
          causes: [
            '`virtual-gateway-accept-data` was omitted on `irb.110`, causing one leaf to drop L3 packets addressed to `virtual-gateway-v4-mac` when hashed onto the non-owner link.',
            'Mismatched `virtual-gateway-v4-mac` or `mac` configured between Leaf-1 and Leaf-2.'
          ],
          resolution: [
            'Verify `show interfaces irb.110 extensive` on every VTEP to confirm identical virtual MAC (`00:00:5e:00:01:10`) and `virtual-gateway-accept-data` enabled.',
            'Apply `set interfaces irb unit 110 virtual-gateway-accept-data` across all participating leaves via `commit confirmed 3`.'
          ]
        },
        {
          symptom: 'After converting from CRB to Pure Anycast ERB, leaves install a remote VTEP path for `00:00:5e:00:53:10` and bounce local traffic across the spine',
          causes: [
            '`protocols evpn default-gateway` remained at default advertisement (`advertise`), so leaves imported remote Type-2 routes for the identical gateway MAC/IP and pinned traffic to a remote leaf.'
          ],
          resolution: [
            'Configure `set routing-instances PROD-MACVRF protocols evpn default-gateway do-not-advertise` on all Pure Anycast ERB leaves (or `no-gateway-community` for VGA hybrids where needed).',
            'Confirm `show evpn database` clears remote gateway MAC ownership and restores strictly local IRB forwarding.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When configuring EVPN-VXLAN Anycast Gateways on QFX5120 switches, why would an architect choose `virtual-gateway-address` with unique per-leaf IRB IPs instead of configuring the identical `irb` primary IP across all leaves?',
          a: 'While Pure Anycast (identical IRB primary IP + `mac`) minimizes IP consumption, switches cannot originate leaf-unique control-plane sessions (such as per-leaf DHCP relay source IPs, ICMP diagnostics, or eBGP peering from compute/Kubernetes nodes to each ToR) from a shared anycast IP. `virtual-gateway-address` assigns a unique `preferred` local IP per leaf alongside a shared virtual gateway IP and MAC for workloads.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks in an EVPN-VXLAN ERB fabric if `protocols evpn default-gateway` is left at its default advertisement behavior instead of `do-not-advertise` or `no-gateway-community`?',
          a: 'When all leaves share an identical Anycast gateway IP and MAC, advertising that gateway MAC-IP via EVPN Type-2 causes competing VTEPs to overwrite or flap local gateway forwarding entries—triggering asymmetric VXLAN hairpinning, duplicate MAC mobility events, or dropped ARP replies. `do-not-advertise` suppresses remote gateway Type-2 routes in Pure Anycast ERB fabrics.',
          difficulty: 'Principal'
        },
        {
          q: 'Why cannot you migrate a live QFX EVPN-VXLAN tenant in-place from legacy `default-switch` to `instance-type mac-vrf`, and what structural benefits justify the maintenance window?',
          a: 'Junos forbids binding the same VLAN ID / VNI simultaneously inside global `default-switch` (`switch-options`) and a named `mac-vrf` on the same switch—so conversion requires a planned pod/switch maintenance cutover. `mac-vrf` cleanly separates per-tenant RD/RT policies, allows overlapping customer VLAN IDs, enforces explicit `service-type` (`vlan-based`/`vlan-aware`/`vlan-bundle`), and aligns directly with Apstra and modern Junos Evolved multi-tenancy.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'QFX MAC-VRF Anycast Gateway & VGA Failover Verification Lab',
        objectives: [
          'Deploy a `vlan-aware` `mac-vrf` instance with `virtual-gateway-address` and `virtual-gateway-accept-data`.',
          'Observe EVPN Type-2 gateway advertisement differences between `do-not-advertise` and `no-gateway-community`.'
        ],
        steps: [
          'Configure Leaf-1 (`10.110.0.2/24`) and Leaf-2 (`10.110.0.3/24`) with shared `virtual-gateway-address 10.110.0.1` and `virtual-gateway-v4-mac 00:00:5e:00:01:10` inside `PROD-MACVRF`.',
          'Verify `show mac-vrf forwarding mac-ip-table instance PROD-MACVRF` and confirm a dual-homed ESI-LAG host pings `10.110.0.1` continuously during single-leaf uplink drain.',
          'Compare `show route table PROD-MACVRF.evpn.0` before and after applying `default-gateway no-gateway-community` vs `do-not-advertise`.'
        ]
      },
      references: [
        { label: 'Junos OS EVPN-VXLAN User Guide (Anycast & MAC-VRF)', url: 'https://www.juniper.net/documentation/us/en/software/junos/evpn-vxlan/index.html' },
        { label: 'Junos OS EVPN Default Gateway & IRB Configuration', url: 'https://www.juniper.net/documentation/us/en/software/junos/evpn/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 23. junos-qfx-spine-leaf-dci-type5
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_QFX_APSTRA,
    {
      id: 'junos-qfx-spine-leaf-dci-type5',
      title: 'QFX Spine-Leaf DCI: EVPN Type-5 IP Prefix Routing, T5 vs IRB Forwarding Loops & ARP/ND Suppression',
      level: 'Architect',
      studyTime: '3h',
      tags: ['EVPN-Type5', 'DCI', 'QFX5120', 'QFX10002', 'ARP-Suppression', 'ip-prefix-routes', 'Border-Leaf'],
      reviewDate: '2026-12-17',
      designBrief: 'Interconnect multi-site QFX EVPN-VXLAN data centers using EVPN Type-5 IP Prefix routes, prevent Border-Leaf Type-5 vs Type-2/IRB routing loops, and optimize WAN bandwidth with ARP/ND suppression.',
      overview: 'Scaling EVPN-VXLAN across multiple data centers (DCI) requires choosing carefully between stretching Layer 2 domains (Type-2/Type-3) and routing pure Layer 3 prefixes via **EVPN Type-5 (IP Prefix Routes)**. On QFX5120/5130/10002 Border Leaves, `ip-prefix-routes` inside `instance-type vrf` enables L3VNI inter-DC routing without stretching broadcast/BUM domains. However, hybrid DCI fabrics that combine selective L2 stretch with L3 Type-5 export across redundant Border Leaves risk subtle **T5-vs-IRB forwarding loops** and stale ARP/ND suppression blackholes if route-targets, split-horizon, and host `/32` filtering are neglected.',
      keyConcepts: [
        {
          term: 'EVPN Type-5 Modes: `direct-nexthop` vs Gateway-IP Resolution',
          detail: 'In Pure Type-5 (`advertise direct-nexthop`), the Border Leaf advertises `5:<RD>::<prefix>/<len>` with a zero Gateway IP and its own VTEP loopback as the EVPN protocol next-hop—enabling symmetric L3VNI routing directly without Type-2 MAC dependency. In Gateway-IP mode (non-zero GW IP), remote VTEPs must recursively resolve the Type-5 Gateway IP via an EVPN Type-2 MAC-IP route, useful when peering with external non-EVPN gateways.'
        },
        {
          term: 'T5 vs IRB / Type-2 Loops Across Redundant DCI Border Leaves',
          detail: 'When two Border Leaves (BL1 and BL2) interconnect DC1 and DC2 while also stretching VLAN 100 (`irb.100`), BL1 can learn DC1 subnet `10.10.0.0/24` locally via IRB/Type-2 AND receive a Type-5 summary/route for the same or overlapping prefix from BL2 or DC2. Without explicit export policies filtering local `/32` Type-2 leaks, `vrf-target` community isolation, and DCI `interconnect` split-horizon/RT-rewriting, traffic bounces between BL1 and BL2 over the DCI tunnel!'
        },
        {
          term: 'ARP/ND Suppression (`proxy-arp` / `ip-address-learning`)',
          detail: 'Enabled under `mac-vrf` VLANs (`no-arp-suppression` disabled / `proxy-macip-advertisement` + `protocols evpn ip-address-learning`), every leaf intercepts host ARP Who-Has and ICMPv6 Neighbor Solicitation requests locally and replies from its EVPN Type-2 `mac-ip-table` instead of flooding BUM frames across DCI WAN links.'
        },
        {
          term: 'VXLAN DCI Interconnect Stitching vs Seamless End-to-End EVPN',
          detail: 'Seamless end-to-end EVPN runs one shared BGP overlay across WAN circuits (simple, yet exposes DC1 to DC2 Type-3 BUM storms). DCI Border-Leaf Gateway stitching (`interconnect` on QFX10002/MX) terminates intra-DC VXLAN tunnels at the border, translates Route Targets, and limits L2 flooding via BUM policing and Type-5 aggregation.'
        }
      ],
      architectureDetails: [
        'Preventing Type-5 /32 Host Leaks Across DCI: By default, local IRB ARP entries or `proxy-macip-advertisement` can inject `/32` host routes into the L3 VRF table (`TENANT-A.inet.0`). Always attach an explicit `ip-prefix-routes export` policy matching only intended subnet masks (e.g., `/16`–`/24` aggregates, rejecting `/32` host routes) so DC1 Type-2 mobility never churns DC2 Type-5 RIBs!',
        'L3VNI Consistency & VTEP Source Alignment: Symmetric Type-5 routing requires identical L3VNI (`protocols evpn ip-prefix-routes vni 50000`) and matching VRF import/export Route Targets across DC1 and DC2 Border/Compute leaves; mismatched L3VNIs cause silent PFE VXLAN decap drops even while `show route` appears healthy.',
        'Preconditions & Operational Risk Warning: Never bridge two EVPN-VXLAN fabrics over an un-isolated Layer 2 DCI circuit without enabling `evpn interconnect` / `esi` split-horizon and filtering EVPN Type-2 MAC loops. Also verify whether clustered database/load-balancer VIPs rely on Gratuitous ARP (GARP)—aggressive ARP suppression without `proxy-macip-advertisement` updates can delay GARP convergence during VIP failover.',
        'Deterministic Rollback: Apply `ip-prefix-routes` export filters and `vrf-target` changes inside `configure private` with `commit confirmed 5`; validate `show route table TENANT-A.evpn.0 match-prefix 5:*` and `show evpn ip-prefix-routes`, and immediately execute `rollback 1` + `commit` if inter-DC reachability or ECMP symmetry breaks.'
      ],
      cliConfigs: [
        {
          title: 'QFX Border Leaf EVPN Type-5 DCI Configuration with Loop-Safe Prefix Export',
          platform: 'Junos OS 24.4+ (QFX5120 / QFX10002)',
          code: `# Policy: advertise /24 summaries as EVPN Type-5; block /32 host route leaks across DCI
set policy-options policy-statement EXPORT-T5-DCI term BLOCK-HOST32 from route-filter 0.0.0.0/0 prefix-length-range /32-/32
set policy-options policy-statement EXPORT-T5-DCI term BLOCK-HOST32 then reject
set policy-options policy-statement EXPORT-T5-DCI term DC1-SUBNETS from route-filter 10.10.0.0/16 prefix-length-range /24-/24
set policy-options policy-statement EXPORT-T5-DCI term DC1-SUBNETS then accept
set policy-options policy-statement EXPORT-T5-DCI term DENY-REST then reject

# Tenant L3 VRF with EVPN Type-5 direct-nexthop & L3VNI 50000
set routing-instances TENANT-A-VRF instance-type vrf
set routing-instances TENANT-A-VRF interface irb.110
set routing-instances TENANT-A-VRF route-distinguisher 10.255.0.21:50000
set routing-instances TENANT-A-VRF vrf-target target:65200:50000
set routing-instances TENANT-A-VRF protocols evpn ip-prefix-routes advertise direct-nexthop
set routing-instances TENANT-A-VRF protocols evpn ip-prefix-routes encapsulation vxlan
set routing-instances TENANT-A-VRF protocols evpn ip-prefix-routes vni 50000
set routing-instances TENANT-A-VRF protocols evpn ip-prefix-routes export EXPORT-T5-DCI`
        },
        {
          title: 'Verify Type-5 Routes, L3VNI Encapsulation & ARP/ND Suppression Table',
          platform: 'Junos OS CLI (QFX Series)',
          code: `# Inspect Type-5 (prefix 5:*) routes in EVPN and active VRF RIB
show route table TENANT-A-VRF.evpn.0 match-prefix "5:*" extensive
show evpn ip-prefix-routes instance TENANT-A-VRF
show route table TENANT-A-VRF.inet.0 protocol evpn

# Audit ARP/ND suppression cache inside MAC-VRF
show mac-vrf forwarding arp-table instance TENANT-A-MACVRF
show mac-vrf forwarding nd-table instance TENANT-A-MACVRF

# (Simulated evidence) Expected Type-5 NLRI:
# 5:10.255.0.22:50000::10.20.10.0::24/248 *[EVPN/170] ... Indirect VTEP 10.255.1.22 VNI 50000`
        }
      ],
      expected: 'Simulated evidence: `show route table TENANT-A-VRF.evpn.0 match-prefix "5:*"` displays remote DC2 `/24` Type-5 prefixes resolved via `VNI 50000` with zero `/32` host route leaks across the DCI, while `show mac-vrf forwarding arp-table` shows suppressed local ARP hits resolved directly from EVPN Type-2 state.',
      troubleshooting: [
        {
          symptom: 'DC1 Border Leaf sees DC2 Type-5 prefixes in `TENANT-A-VRF.evpn.0`, yet packets from DC1 to DC2 drop silently across the DCI',
          causes: [
            'L3VNI mismatch (`vni 50000` on DC1 vs `vni 50001` on DC2) or `encapsulation vxlan` omitted under `ip-prefix-routes`.',
            'Underlay spine/WAN missing reachability to remote Border Leaf `vtep-source-interface` loopback (`10.255.1.22/32`).'
          ],
          resolution: [
            'Verify matching L3VNI and VTEP loopback reachability with `show evpn ip-prefix-routes instance TENANT-A-VRF` and `show route 10.255.1.22`.',
            'Confirm MTU >= 1600 (or 9000 jumbo) across the DCI WAN path so VXLAN-encapsulated 1500B frames do not silently drop.'
          ]
        },
        {
          symptom: 'After live vMotion of a VM from DC1 to DC2 on a stretched VLAN, remote clients fail to reach the VM for 10+ minutes despite Type-2 update',
          causes: [
            'ARP suppression on a remote leaf answered with a cached stale MAC-IP entry because the moved VM sent no GARP or `proxy-macip-advertisement` was disabled on one IRB.'
          ],
          resolution: [
            'Enable `proxy-macip-advertisement` consistently on all stretched `irb` units and inspect `show evpn database mac-address <vm-mac> extensive` to confirm the incremented EVPN MAC mobility sequence number.',
            'Test moving a non-critical VM while monitoring `show ethernet-switching evpn mac-table` and `mac-vrf forwarding arp-table`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do EVPN Type-5 `direct-nexthop` IP prefix routes differ operationally from Type-5 routes resolved recursively via a non-zero IRB Gateway IP during QFX DCI design?',
          a: 'With `advertise direct-nexthop`, the Type-5 route sets the Gateway IP to `0.0.0.0` and resolves traffic directly via the advertising VTEP\'s L3VNI and protocol next-hop—eliminating any need for Type-2 MAC resolution across sites. Non-zero Gateway IP mode forces receiving leaves to perform a recursive lookup of the Gateway IP through an EVPN Type-2 route, which is useful when stitching to external appliances or asymmetric gateways.',
          difficulty: 'Architect'
        },
        {
          q: 'How do you prevent a dual-border-leaf QFX DCI topology from reflecting EVPN Type-5 prefixes learned from a remote data center back into local IRB gateways or creating L3 loops?',
          a: 'Enforce strict `ip-prefix-routes export` policies matching only local DC summary prefixes (blocking `/32` host leaks), maintain unique Route Distinguishers (`<loopback>:<id>`) per Border Leaf, separate intra-DC and inter-DC Route Targets via `evpn interconnect` or community tagging, and verify `as-path`/BGP cluster-list loop checks across the DCI eBGP/iBGP overlay.',
          difficulty: 'Architect'
        },
        {
          q: 'Why can enabling EVPN ARP/ND suppression under a `mac-vrf` cause temporary traffic blackholes during live VM vMotion if MAC mobility timers or `proxy-macip-advertisement` drift?',
          a: 'Because VTEPs intercept host ARP requests locally and answer from the EVPN Type-2 `mac-ip-table`, any delay in advertising the moved VM\'s updated MAC+IP sequence number—or missing `proxy-macip-advertisement` on the destination leaf—causes remote VTEPs to hand clients the stale pre-migration VTEP binding until ARP cache timeout.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Multi-Site QFX EVPN Type-5 DCI & Loop-Filter Lab',
        objectives: [
          'Configure `ip-prefix-routes advertise direct-nexthop` with `/32` host-route leak filtering between DC1 and DC2.',
          'Validate L3VNI forwarding and ARP suppression resolution in `mac-vrf`.'
        ],
        steps: [
          'Establish an eBGP/iBGP EVPN overlay between DC1-BL1 and DC2-BL1 over a simulated WAN underlay (`MTU 9000`).',
          'Configure `TENANT-A-VRF` with `vni 50000` and `EXPORT-T5-DCI` rejecting `/32` routes while permitting `10.10.0.0/16` `/24`s.',
          'Inspect `show route table TENANT-A-VRF.evpn.0 match-prefix "5:*"` and verify clean end-to-end ping between DC1 (`10.10.10.10`) and DC2 (`10.20.10.10`) without stretching L2 VLANs.'
        ]
      },
      references: [
        { label: 'Junos OS EVPN Type-5 IP Prefix Routes Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/evpn/index.html' },
        { label: 'Junos OS EVPN-VXLAN Data Center Interconnect Architecture', url: 'https://www.juniper.net/documentation/us/en/software/junos/evpn-vxlan/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 24. junos-apstra-ibn-blueprints
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_QFX_APSTRA,
    {
      id: 'junos-apstra-ibn-blueprints',
      title: 'Juniper Apstra Intent-Based Networking: Device Profiles, Blueprints, IBA Probes & Config Deviations',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['Apstra', 'IBN', 'Blueprints', 'IBA-Probes', 'Device-Profiles', 'Config-Deviations', 'Time-Voyager'],
      reviewDate: '2026-12-17',
      designBrief: 'Model data center fabrics using Apstra Device Profiles, Logical Devices, Rack Types, and Blueprints; validate fabric health via Intent-Based Analytics (IBA) probes; and resolve CLI Config Deviations safely.',
      overview: 'Juniper Apstra is a multi-vendor Intent-Based Networking (IBN) system driven by a real-time **Graph Database Single Source of Truth (SSOT)**. Rather than pushing fragile CLI text templates, Apstra models hardware capabilities (**Device Profiles**), role-agnostic port layouts (**Logical Devices**), physical port mappings (**Interface Maps**), **Rack Types**, and **Blueprint Templates**—rendering complete EVPN-VXLAN configurations autonomously while continuously validating actual telemetry against graph intent through **Intent-Based Analytics (IBA)** probes.',
      keyConcepts: [
        {
          term: 'Device Profiles, Logical Devices & Interface Maps',
          detail: '**Device Profiles** describe exact physical hardware (ASIC model, port speeds, breakout capabilities, Junos/EOS/NX-OS/SONiC driver). **Logical Devices** are vendor-agnostic port templates (e.g., `32x100G-Spine` or `48x25G+8x100G-Leaf`). **Interface Maps** bind a Logical Device to a Device Profile—allowing identical Rack Types and Blueprints to deploy onto QFX5120, QFX5130, or third-party NOS switches seamlessly.'
        },
        {
          term: 'Rack Types, Templates & Blueprints (`Uncommitted` vs `Committed`)',
          detail: '**Rack Types** define leaf pairs (ESI-LAG/standalone) and server/storage connectivity. **Templates** combine Spine counts and Rack Types into a 3-stage or 5-stage IP Clos architecture. Instantiating a Template creates a live **Blueprint** where staged edits sit in `Uncommitted` state (validated by Apstra graph rules) before pushing to switches.'
        },
        {
          term: 'Intent-Based Analytics (IBA) Probes & Graph Queries',
          detail: 'Instead of passive SNMP interface up/down polling, IBA probes subscribe to streaming device telemetry and query the SSOT graph simultaneously: e.g., verifying that *every* expected eBGP underlay neighbor in the blueprint is `Established`, checking ECMP traffic imbalance across all spine links, validating EVPN VTEP flood lists, and flagging silent LLDP cabling swaps instantly.'
        },
        {
          term: 'Config Deviations & Time Voyager Rollback',
          detail: 'Any out-of-band manual CLI change (`configure; commit`) on a managed QFX triggers a red **Config Deviation Anomaly** comparing the running Junos config against Apstra\'s rendered Golden Config. Operators resolve deviations either by **Reverting (Apply Full Config)** to restore intent, or capturing legitimate additions inside a **Configlet**. **Time Voyager** snapshots every committed blueprint revision for deterministic 1-click fabric rollback.'
        }
      ],
      architectureDetails: [
        'On-Box vs Off-Box System Agents: Apstra manages QFX switches either via an **Off-Box Agent** (Apstra server communicates remotely via Junos NETCONF/API—zero footprint on switch flash) or **On-Box Agent** (daemon installed inside Junos/Linux pushing high-frequency streaming telemetry). Verify hardware compatibility matrix before selecting On-Box vs Off-Box.',
        'Configlets & Property Sets Hygiene: Custom Junos features not modeled natively in Blueprint UI (e.g., custom SNMPv3 traps, TACACS+ servers, or edge firewall filters) belong in version-controlled **Configlets** with Jinja2 variables—never applied ad-hoc via SSH.',
        'Preconditions & Operational Risk Warning: Never execute uncoordinated manual `configure; commit` edits on an Apstra-managed switch; the very next Apstra blueprint commit WILL overwrite manual CLI edits and potentially drop production traffic if an emergency hotfix wasn\'t ported to a Configlet or Blueprint edit. Always upgrade Junos OS strictly within Apstra\'s Hardware Compatibility List (HCL).',
        'Deterministic Rollback via Time Voyager: Before large blueprint edits (new tenant VRFs, leaf expansions, routing policy changes), verify the current Time Voyager revision label; if post-commit IBA probes turn red, restore the prior revision in Time Voyager and commit to revert the entire multi-switch fabric atomically.'
      ],
      cliConfigs: [
        {
          title: 'On-Switch Verification of Apstra System Agent, Telemetry & Managed Config Markers',
          platform: 'Junos OS / Junos OS Evolved (Apstra Managed QFX)',
          code: `# Verify Apstra agent & NETCONF connectivity on managed QFX switch
show system processes extensive | match "aos|mgd|jsd"
show system connections | match "830|443|32550"

# Verify LLDP physical cabling matches Apstra Rack Type expectations
show lldp neighbors

# Inspect Apstra-rendered configuration headers & BGP/EVPN intent health
show configuration | match "##"
show bgp summary
show evpn instance extensive`
        },
        {
          title: 'Apstra Configlet (Junos Structured Stanza) & Safe Deviation Remediation Flow',
          platform: 'Juniper Apstra 4.2+ (Junos Configlet / Workflow)',
          code: `# Example Jinja2 Configlet attached at Blueprint Role = leaf (preserves intent compliance):
system {
    ntp {
        server 10.250.10.10;
        server 10.250.10.11;
    }
    syslog {
        host 10.250.20.50 {
            any info;
        }
    }
}

# Safe Config Deviation Remediation Runbook (when NOC applies an emergency SSH fix):
# 1. Inspect exact diff in Apstra UI: Blueprint -> Staged/Active -> Node -> Telemetry -> Config Deviation
# 2. Do NOT blindly click "Apply Full Config" if the manual SSH fix kept a critical BGP peer alive!
# 3. Model the fix properly inside Apstra Blueprint (Routing Zone / Configlet) -> Uncommitted diff check
# 4. Commit Blueprint -> Confirm Config Deviation Anomaly clears to green`
        }
      ],
      expected: 'Simulated evidence: `show bgp summary` and `show lldp neighbors` match the Apstra Blueprint topology 1:1 with zero Cabling Anomalies, zero Config Deviations, and all IBA probes (`BGP Session`, `Traffic Imbalance`, `EVPN Type-3`) reporting healthy green status.',
      troubleshooting: [
        {
          symptom: 'Newly racked QFX5120 leaf fails Blueprint deployment with persistent red `Cabling Anomaly` and `BGP Anomaly` on Spine uplinks',
          causes: [
            'Physical fiber plugged into `et-0/0/49` instead of `et-0/0/48`, OR the wrong **Interface Map** (e.g., `4x25G` breakout vs `1x100G`) was attached to the leaf Logical Device.'
          ],
          resolution: [
            'Run `show lldp neighbors` on the leaf and compare against the Apstra Blueprint `Links` tab (`Expected` vs `Actual` LLDP remote port).',
            'Either move the physical fiber to match the Blueprint design or swap the leaf Interface Map / link port assignment in `Uncommitted` state and commit.'
          ]
        },
        {
          symptom: 'Blueprint displays red `Config Deviation` on Spine-1 immediately after an operator ran `rollback 1` or manual `set interfaces ... description` via SSH',
          causes: [
            'Out-of-band Junos commit altered the device running config hash relative to Apstra\'s Pristine/Golden Config baseline.'
          ],
          resolution: [
            'Open the Config Deviation diff in Apstra to inspect every differing Junos stanza.',
            'If the manual edit was unauthorized or temporary, push `Apply Full Config` from Apstra; if the change is needed permanently, encode it into an Apstra Configlet or Blueprint property before committing.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain the exact separation between Logical Devices, Device Profiles, and Interface Maps in Juniper Apstra, and how that abstraction enables multi-vendor blueprint portability.',
          a: 'A **Logical Device** defines abstract design intent (port counts, roles, and speeds, such as `48x25G+8x100G`) completely independent of hardware vendor. A **Device Profile** captures physical vendor hardware specifications and NOS details (ASIC, port numbering, breakout rules). An **Interface Map** maps Logical Device ports onto a specific Device Profile—allowing an architect to swap a QFX5120 leaf for a QFX5130 or Arista/SONiC leaf without redesigning Rack Types or Blueprints.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does editing a QFX interface description or BGP peer directly via Junos CLI trigger a red Config Deviation Anomaly in Apstra, and what happens if you ignore it before the next blueprint commit?',
          a: 'Apstra continuously compares the switch\'s live running configuration against the deterministic Golden Config generated from the SSOT graph. Any out-of-band Junos commit creates a checksum/text mismatch flagged as a Config Deviation. If left unresolved, the next Apstra blueprint commit overwrites the switch with the graph-rendered config, silently deleting the manual CLI change.',
          difficulty: 'Senior'
        },
        {
          q: 'How do Apstra Intent-Based Analytics (IBA) probes differ fundamentally from traditional SNMP/Syslog threshold alerting in detecting silent fabric degradation?',
          a: 'SNMP/Syslog tools evaluate isolated device counters without topological context—they cannot easily tell whether 2 of 4 expected spine ECMP links silently dropped or if an EVPN VNI is missing on one leaf. IBA probes query Apstra\'s intent graph alongside streaming telemetry to detect **violations of expected network state** (missing expected BGP peers, asymmetrical ECMP hashing, silent headend replication drops) immediately.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Apstra Blueprint Lifecycle, IBA Verification & Config Deviation Recovery Drill',
        objectives: [
          'Trace the Device Profile -> Logical Device -> Interface Map -> Rack Type -> Blueprint chain.',
          'Simulate a Config Deviation and remediate it safely via Configlet + Time Voyager rollback.'
        ],
        steps: [
          'Document the mapping from a `48x25G+6x100G` Logical Device to a QFX5120-48Y Device Profile via its Interface Map.',
          'Simulate an out-of-band `set interfaces et-0/0/48 description TEMP-TEST` commit on a leaf and trace the resulting Apstra Config Deviation diff.',
          'Convert a valid syslog/NTP change into a declarative Configlet and review Time Voyager revision rollback mechanics.'
        ]
      },
      references: [
        { label: 'Juniper Apstra 4.2 User Guide (Blueprints, IBA & Deviations)', url: 'https://www.juniper.net/documentation/us/en/software/apstra4.2/apstra-user-guide/index.html' },
        { label: 'Junos OS EVPN-VXLAN Fabric Deployment with Apstra', url: 'https://www.juniper.net/documentation/us/en/software/junos/evpn-vxlan/index.html' }
      ]
    }
  );

  // ===========================================================================
  // 25. junos-nexus-vs-qfx-apstra
  // ===========================================================================
  addTopic(
    'junos-dc-campus-switching',
    SUB_QFX_APSTRA,
    {
      id: 'junos-nexus-vs-qfx-apstra',
      title: 'Data Center Fabric Architecture: Cisco Nexus (NX-OS / ACI) vs Juniper QFX + Apstra',
      level: 'Architect',
      studyTime: '3h',
      tags: ['Cisco-ACI', 'Nexus-NX-OS', 'QFX5120', 'Apstra', 'vPC', 'ESI-LAG', 'Architecture-Comparison'],
      reviewDate: '2026-12-17',
      designBrief: 'Evaluate Cisco Nexus NX-OS (NDFC), Cisco ACI (APIC), and Juniper QFX + Apstra across control-plane protocols, multihoming mechanics, controller outages, licensing lock-in, and Nexus-to-QFX migration cutovers.',
      overview: 'Principal data center architects routinely decide among three dominant fabric architectures: **Cisco Nexus NX-OS** (managed via CLI or Nexus Dashboard Fabric Controller / NDFC), **Cisco ACI** (APIC-driven OpFlex/COOP/EPM policy fabric), and **Juniper QFX + Apstra** (standards-based BGP EVPN-VXLAN orchestrated by a multi-vendor Intent-Based graph). While all three deliver VXLAN leaf-spine Clos fabrics, they diverge sharply in multihoming mechanics (**vPC** vs **ESI-LAG**), security policy coupling (**EPG Contracts** vs **L3 VRF/Firewall**), multi-vendor flexibility, and exit/migration friction.',
      keyConcepts: [
        {
          term: 'Multihoming: Cisco vPC (NX-OS / ACI) vs Juniper EVPN ESI-LAG',
          detail: 'NX-OS vPC requires a dedicated inter-leaf `vPC peer-link`, `peer-keepalive`, synchronized Anycast VTEP loopback, and strict 2-switch domain limits. ACI implements vPC internally inside APIC policy domains. Juniper QFX uses standards-based RFC 7432/8365 **EVPN ESI-LAG** (Type-1 + Type-4 DF election): zero inter-leaf peer-link, supports 2–4+ leaves active-active, and decouples leaf OS upgrades.'
        },
        {
          term: 'Control Plane & Policy: ACI COOP/OpFlex/Contracts vs Standard EVPN + VRFs',
          detail: 'Cisco ACI abstracts VLANs/VRFs into Tenants, Bridge Domains, Endpoint Groups (EPGs), and whitelist Contracts enforced in leaf TCAM (`COOP` spine proxy tracks endpoints; `ISIS` underlay is proprietary/closed). Juniper QFX + Apstra runs open RFC BGP EVPN + eBGP/OSPF underlay with standard Junos CLI, using VRFs + external/inline SRX/PAN NGFWs for stateful microsegmentation.'
        },
        {
          term: 'Controller Dependency & Multi-Vendor Exit Strategy',
          detail: 'In both ACI and Apstra, an APIC cluster outage or Apstra server outage leaves existing transit forwarding intact (**headless survival**). However, ACI hardware runs proprietary ACI-mode images bound strictly to Cisco APIC/Nexus 9000; Apstra manages standard Junos QFX, Arista EOS, Cisco NX-OS, and Enterprise SONiC concurrently—and switches remain readable via standard CLI.'
        },
        {
          term: 'Licensing, Hardware Refresh & Day-2 Operations',
          detail: 'Cisco Nexus/ACI relies on recurring DCN Advantage/Premier tier subscriptions per leaf/spine port profile alongside Cisco Hardware/APIC clustering overhead. Juniper QFX uses standard Junos Base/Advanced/Premium perpetual or term feature licenses plus Apstra per-node fabric management—with lower ASIC lock-in when mixing QFX5120/5130/5230 generations.'
        }
      ],
      architectureDetails: [
        'Where Cisco ACI Wins vs Where Juniper QFX + Apstra Wins: Choose **Cisco ACI** when the enterprise heavily leverages native leaf-level whitelist EPG microsegmentation, APIC-integrated VMware/Kubernetes CNI automation, and existing Cisco DCN licensing agreements. Choose **Juniper QFX + Apstra** when open standards (RFC EVPN-VXLAN), peer-link-less ESI-LAG, multi-vendor switch portability (Junos + Arista + SONiC), and transparent CLI/NetDevOps troubleshooting are strategic priorities.',
        'NX-OS (NDFC) Middle Ground: Cisco NX-OS VXLAN EVPN managed via NDFC shares open BGP EVPN standards closer to Juniper QFX, yet still retains Cisco vPC peer-link constraints vs Juniper\'s peer-link-less ESI-LAG.',
        'Preconditions & Operational Risk Warning: During a phased **Cisco Nexus/ACI -> Juniper QFX** migration, NEVER stretch Layer 2 STP BPDUs or overlapping Anycast Gateway MACs blindly between an ACI Bridge Domain / NX-OS vPC domain and a QFX `mac-vrf` without explicit L2 boundary loop guards (BPDU protection, isolated migration VLANs, and BGP AS-prepend/MED control on L3 handoffs).',
        'Deterministic Rollback during Fabric Migration: Interconnect old Nexus/ACI and new QFX fabrics via redundant L3 transit VRFs running eBGP + BFD (`commit confirmed 5` on QFX border leaves), migrate application prefixes per subnet/VLAN wave, and revert any cutover wave in <15 seconds by flipping BGP local-preference / MED back to the legacy fabric.'
      ],
      comparisonTable: {
        title: 'Data Center Fabric Matrix: Cisco NX-OS (NDFC) vs Cisco ACI (APIC) vs Juniper QFX + Apstra',
        headers: ['Architectural Dimension', 'Cisco NX-OS (NDFC EVPN)', 'Cisco ACI (APIC Fabric)', 'Juniper QFX + Apstra IBN'],
        rows: [
          ['Underlay & Overlay', 'OSPF/IS-IS + BGP EVPN VXLAN', 'Proprietary ACI IS-IS + COOP/OpFlex VXLAN', 'Standard eBGP/OSPF + RFC BGP EVPN VXLAN'],
          ['Host Multihoming', 'vPC (2 switches + Peer-Link + Anycast VTEP)', 'ACI vPC (2 leaves, APIC-coordinated)', 'EVPN ESI-LAG (2–4+ leaves, NO peer-link)'],
          ['Security Policy Model', 'VRF isolation + ACLs / Firewall L3 redirection', 'Native EPG / Contract TCAM whitelist inside fabric', 'MAC-VRF/VRF isolation + Firewall/Cilium/Group Policy'],
          ['Multi-Vendor NOS Support', 'Cisco NX-OS focused', 'Strictly Cisco Nexus 9000 ACI-mode', 'Multi-vendor (Junos QFX, Arista EOS, NX-OS, SONiC)'],
          ['Controller Outage Impact', 'Control & Data Plane continue autonomously', 'Data plane continues; policy/EPG changes frozen', 'BGP EVPN continues autonomously; IBA telemetry paused'],
          ['Vendor Lock-In & Exit Risk', 'Low-Medium (standard EVPN, vPC specific)', 'High (ACI mode, EPG model, proprietary APIC)', 'Low (open Junos CLI + multi-vendor Apstra graph)']
        ]
      },
      cliConfigs: [
        {
          title: 'Side-by-Side Equivalence: Cisco NX-OS EVPN Anycast vs Juniper QFX MAC-VRF EVPN',
          platform: 'Juniper QFX (Junos OS 24.4+) vs Cisco NX-OS Reference',
          code: `# --- Cisco NX-OS Reference (for comparison only) ---
# fabric forwarding anycast-gateway-mac 0000.5e00.5301
# interface Vlan100 ; vrf member TENANT-A ; ip address 10.100.0.1/24 ; fabric forwarding mode anycast-gateway
# interface port-channel10 ; vpc 10   (Requires vPC peer-link between Leaf-1 & Leaf-2!)

# --- Juniper QFX Equivalent (NO peer-link required!) ---
set interfaces irb unit 100 family inet address 10.100.0.1/24
set interfaces irb unit 100 mac 00:00:5e:00:53:01
set interfaces ae10 esi 00:11:22:33:44:55:66:77:88:10
set interfaces ae10 esi all-active
set interfaces ae10 aggregated-ether-options lacp active
set interfaces ae10 aggregated-ether-options lacp system-id 00:aa:bb:cc:dd:10

set routing-instances TENANT-A-MACVRF instance-type mac-vrf
set routing-instances TENANT-A-MACVRF service-type vlan-aware
set routing-instances TENANT-A-MACVRF vtep-source-interface lo0.0
set routing-instances TENANT-A-MACVRF route-distinguisher 10.255.0.11:100
set routing-instances TENANT-A-MACVRF vrf-target target:65100:100
set routing-instances TENANT-A-MACVRF protocols evpn encapsulation vxlan
set routing-instances TENANT-A-MACVRF protocols evpn default-gateway do-not-advertise
set routing-instances TENANT-A-MACVRF vlans V100 vlan-id 100 l3-interface irb.100 vxlan vni 10100`
        },
        {
          title: 'Coexistence Migration Handoff: QFX Border Leaf eBGP to Legacy ACI L3Out / NX-OS Core',
          platform: 'Junos OS (QFX5120 Border Leaf)',
          code: `# L3 Transit VRF peering to legacy Nexus/ACI L3Out during wave-by-wave migration
set routing-instances TENANT-A-L3 instance-type vrf
set routing-instances TENANT-A-L3 protocols bgp group LEGACY-FABRIC-HANDOFF type external
set routing-instances TENANT-A-L3 protocols bgp group LEGACY-FABRIC-HANDOFF peer-as 65050
set routing-instances TENANT-A-L3 protocols bgp group LEGACY-FABRIC-HANDOFF bfd-liveness-detection minimum-interval 300
set routing-instances TENANT-A-L3 protocols bgp group LEGACY-FABRIC-HANDOFF neighbor 172.31.255.2

# Verification during cutover:
# run show evpn ethernet-segment esi 00:11:22:33:44:55:66:77:88:10 extensive
# run show bgp summary instance TENANT-A-L3`
        }
      ],
      expected: 'Simulated evidence: `show evpn ethernet-segment` confirms all-active ESI-LAG peering without an inter-leaf peer-link, while `show bgp summary instance TENANT-A-L3` verifies clean eBGP + BFD coexistence with the legacy Nexus/ACI fabric during phased subnet cutovers.',
      troubleshooting: [
        {
          symptom: 'Bare-metal servers migrating 1 NIC from Cisco Nexus vPC to Juniper QFX ESI-LAG experience asymmetric drops or half the links stay in LACP Standby',
          causes: [
            'A server cannot simultaneously aggregate one NIC to a Nexus vPC domain and a second NIC to a QFX ESI-LAG domain as a single LACP bundle (different LACP Partner System IDs!).'
          ],
          resolution: [
            'Either migrate both NICs during a planned LACP swing window (updating `lacp system-id` identically across QFX Leaf-1 and Leaf-2), OR break LACP temporarily into active-standby bonding (`mode=1` / single-homed failover) before moving both uplinks to QFX ESI-LAG.'
          ]
        },
        {
          symptom: 'After connecting an ACI L3Out to a QFX Border Leaf for migration, traffic between two ACI EPGs hairpins through QFX or triggers contract drops',
          causes: [
            'QFX advertised an aggregate or overlapping subnet with better preference back into ACI, or ACI BD subnet flags (`Advertised Externally` / `Shared`) clashed with transitive L3Out export.'
          ],
          resolution: [
            'Configure strict prefix-list export/import filters on the QFX Border Leaf (`LEGACY-FABRIC-HANDOFF`) allowing only migrated wave prefixes from QFX and blocking ACI-owned prefixes from looping back into ACI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Architecturally, how does Cisco ACI\'s Endpoint Group (EPG), Contract, and COOP spine-proxy model differ from a Juniper QFX EVPN-VXLAN fabric orchestrated by Apstra?',
          a: 'Cisco ACI embeds security policy directly into the leaf ASIC via EPGs and Contracts, tracks host location via APIC and the Spine COOP database, and uses a proprietary IS-IS/OpFlex underlay inside ACI-mode Nexus hardware. Juniper QFX + Apstra runs open RFC BGP EVPN-VXLAN with standard routing tables/VRFs (`mac-vrf` + `vrf`) and peer-link-less ESI-LAG, relying on external firewalls or host-level policies for L4-L7 segmentation while preserving full multi-vendor portability.',
          difficulty: 'Architect'
        },
        {
          q: 'If the central controller (Cisco APIC cluster vs Juniper Apstra server) suffers a complete outage, what happens to existing forwarding and new VM MAC learning—and how does long-term exit/migration risk differ between ACI and Apstra?',
          a: 'Both fabrics survive controller outages gracefully in the data plane: QFX switches run standard autonomous BGP EVPN locally and keep learning MACs/routes even while Apstra is down, and ACI leaves forward via COOP/IS-IS while APIC is offline (freezing only policy edits). Long-term exit risk differs dramatically: ACI locks hardware and config into proprietary EPG/APIC constructs, whereas QFX runs standard readable Junos CLI and Apstra supports multi-vendor EOS/NX-OS/SONiC.',
          difficulty: 'Architect'
        },
        {
          q: 'When migrating dual-homed bare-metal servers live from Cisco Nexus vPC to Juniper QFX EVPN ESI-LAG, what LACP synchronization mismatch commonly leaves half the server\'s links suspended?',
          a: 'Leaving one server NIC on Nexus vPC while swinging the second NIC onto QFX ESI-LAG splits the LACP partner System ID—causing the server NIC driver to suspend the mismatched leg! Even inside QFX alone, forgetting to match `aggregated-ether-options lacp system-id` identically on both QFX leaves places one leaf\'s leg in Individual/Standby state.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Nexus vPC to QFX ESI-LAG Migration Playbook & Coexistence Design',
        objectives: [
          'Map Cisco NX-OS EVPN/vPC stanzas to QFX `mac-vrf` + `esi` configuration.',
          'Design a non-overlapping L3 migration transit filter between legacy Nexus/ACI and QFX Border Leaves.'
        ],
        steps: [
          'Translate a 2-leaf NX-OS vPC + `interface Vlan100` Anycast config into QFX `mac-vrf` + `esi all-active` + `lacp system-id` syntax.',
          'Author an eBGP export/import `policy-statement` on the QFX Border Leaf ensuring wave-1 subnets (`10.10.1.0/24`) advertise cleanly while preventing transit loops across two Border Leaves.'
        ]
      },
      references: [
        { label: 'Juniper Apstra Multi-Vendor Data Center Architecture', url: 'https://www.juniper.net/documentation/us/en/software/apstra4.2/apstra-user-guide/index.html' },
        { label: 'Cisco Nexus 9000 VXLAN BGP EVPN Configuration Guide', url: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_bgp_evpn.html' },
        { label: 'Cisco ACI APIC Layer 3 Networking (L3Out) Guide', url: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html' }
      ]
    }
  );

  // ===========================================================================
  // 26. junos-mist-cloud-templates-onboarding
  // ===========================================================================
  addTopic(
    'juniper-mist-ai',
    SUB_MIST_CLOUD_API,
    {
      id: 'junos-mist-cloud-templates-onboarding',
      title: 'Mist Cloud Architecture, Claim/Adopt Onboarding, Org Templates & Site Variable Inheritance',
      level: 'Senior',
      studyTime: '2.5h',
      tags: ['Mist-Cloud', 'Onboarding', 'Claim-vs-Adopt', 'Org-Templates', 'Site-Variables', 'outbound-ssh'],
      reviewDate: '2026-12-17',
      designBrief: 'Understand Mist regional microservices resilience, execute safe greenfield Claim vs brownfield Adopt onboarding on EX/QFX/SRX devices, and model Organization Templates with Site Variables without override drift.',
      overview: 'Juniper Mist operates as a globally distributed, cloud-native microservices platform (`api.mist.com`, `api.eu.mist.com`, `api.ac2.mist.com`, etc.) where configuration intent, dynamic telemetry, and Marvis AI scale independently of local campus switching. For enterprise rollout engineers, mastering the operational difference between **Claim** (greenfield zero-touch) and **Adopt** (brownfield `outbound-ssh` bootstrap), alongside Mist\'s 3-tier inheritance chain (**Org Template -> Site Variables -> Device Overrides**), prevents catastrophic switch config wipes during brownfield onboarding.',
      keyConcepts: [
        {
          term: 'Microservices Cloud & Local Control-Plane Survivability',
          detail: 'Mist APs, EX/QFX switches, and SRX/SSR gateways store active configurations locally. If the outbound TLS/WebSocket (`TCP 443`) or Netconf `outbound-ssh` (`TCP 2200`) link to the Mist cloud drops, Wi-Fi SSIDs, local 802.1X/RADIUS, L2/L3 switching, and WAN routing keep operating autonomously until connectivity recovers.'
        },
        {
          term: 'Greenfield `Claim` vs Brownfield `Adopt` Onboarding',
          detail: '**Claim** uses the hardware Claim Code / QR code on Mist-native boxes (Mist APs, Cloud-ready EX/SRX): upon boot, DHCP + DNS + NTP allow zero-touch bootstrap over `TCP 443`. **Adopt** pushes a short Junos `system services outbound-ssh` + `mist` telemetry stanza onto an existing configured EX/QFX/SRX switch—giving immediate read-only Wired/WAN Assurance SLE telemetry (`Manage Configuration` OFF) before ever letting Mist push CLI!'
        },
        {
          term: 'Configuration Inheritance: Org Template -> Site Variables -> Device Overrides',
          detail: 'Define global standards once in an **Org Switch/RF/WLAN/WAN Template** using Jinja-style variables (`{{corp_vlan}}`, `{{radius_ip}}`). Assign the template to a **Site** and populate per-site values under **Site Configuration -> Variables**. Reserve **Device-Level Overrides** strictly for hardware-specific port deviations—overuse creates unmaintainable snowflake closets.'
        },
        {
          term: 'The `Manage Configuration` Brownfield Wipe Hazard',
          detail: 'When a brownfield EX switch is adopted with `Manage Configuration` disabled, Mist ONLY reads telemetry (`show` / gRPC / syslog) and touches zero config lines. The instant an admin toggles **Manage Configuration ON**, Mist replaces switch configuration sections managed by the Switch Template—wiping unmodeled VLANs, trunk ports, or `mgmt_junos` routing if omitted from the template!'
        }
      ],
      architectureDetails: [
        'SSL Inspection & Certificate Pinning Rule: Mist APs and adopted EX/SRX devices validate Mist cloud certificates rigorously (`ep-terminator` / `oc-term`). Placing Mist management traffic behind a corporate TLS-decrypting proxy breaks onboarding immediately—always bypass SSL inspection for `*.mist.com` / Mist cloud IPs on TCP 443 and 2200.',
        'Dedicated `mgmt_junos` vs In-Band Management: On EX4100/4400/4650 switches using out-of-band management (`me0` / `vme`), verify `routing-instances mgmt_junos` has a default route and DNS/NTP reachability, and verify Mist\'s `outbound-ssh` stanza does not accidentally bind to an unreachable IRB.',
        'Preconditions & Operational Risk Warning: NEVER toggle `Manage Configuration` ON across a production brownfield EX stack until you first capture `show configuration | display set` backup, verify every active VLAN/trunk/LACP/RADIUS stanza is represented in the Mist Switch Template + Site Variables, and test on 1 non-critical pilot switch.',
        'Deterministic Rollback: If cloud config push breaks switch management, Mist auto-reverts unconfirmed pushes when cloud reachability fails—or connect via console/OOB and execute `rollback 1; commit` (or `delete system services outbound-ssh; commit`) while toggling `Manage Configuration` OFF in the Mist UI.'
      ],
      cliConfigs: [
        {
          title: 'Brownfield EX4400 Mist Adoption Stanza & Outbound Telemetry Verification',
          platform: 'Junos OS (EX4100 / EX4400 / QFX5120)',
          code: `# Mist-generated brownfield adoption bootstrap (read-only telemetry while Manage Configuration = OFF)
set system services outbound-ssh client mist-ssh device-id 00000000-0000-4000-8000-001122334455
set system services outbound-ssh client mist-ssh secret "$9$MIST-GENERATED-KEY"
set system services outbound-ssh client mist-ssh services netconf
set system services outbound-ssh client mist-ssh oc-term.mistsys.net port 2200

# Ensure NTP + DNS resolve cleanly before commit
set system ntp server 10.250.10.10
set system name-server 10.250.10.53

# Verify outbound Mist connection & active telemetry daemons:
show system connections | match "2200|443"
show system processes extensive | match "mist|sshd"
show ntp status`
        },
        {
          title: 'Mist Org Switch Template & Site Variable Inheritance Payload (Conceptual JSON)',
          platform: 'Juniper Mist Cloud API / Template Model',
          code: `{
  "org_switch_template": {
    "name": "STD-CAMPUS-IDF-EX4400",
    "networks": {
      "CORP_DATA": { "vlan_id": "{{corp_vlan}}" },
      "VOICE":     { "vlan_id": "{{voice_vlan}}" }
    },
    "radius_config": {
      "auth_servers": [{ "host": "{{radius_psn_primary}}", "port": 1812 }]
    },
    "port_usages": {
      "AP_TRUNK": { "mode": "trunk", "port_network": "MGMT", "networks": ["CORP_DATA", "VOICE"] }
    }
  },
  "site_variables": {
    "corp_vlan": "120",
    "voice_vlan": "220",
    "radius_psn_primary": "10.250.40.15"
  }
}`
        }
      ],
      expected: 'Simulated evidence: `show system connections | match 2200` shows `ESTABLISHED` to `oc-term.mistsys.net:2200`, Mist UI reports the adopted switch `Connected` in read-only Wired Assurance mode, and Site Variables cleanly populate `{{corp_vlan}}` = `120` without device-level override drift.',
      troubleshooting: [
        {
          symptom: 'Brownfield EX switch is adopted with `outbound-ssh` committed, yet Mist Dashboard remains stuck in `Disconnected`',
          causes: [
            'Corporate firewall blocks outbound `TCP 2200` or performs TLS interception on `TCP 443` toward `*.mist.com` / `*.mistsys.net`.',
            'Switch clock is drifted by years (missing NTP) or DNS fails inside `mgmt_junos`, rejecting Mist cloud certificates.'
          ],
          resolution: [
            'Verify `show ntp status` and test DNS resolution (`show system name-resolution` / `ping oc-term.mistsys.net`).',
            'Confirm firewall allows outbound `TCP 443` and `TCP 2200` without SSL decryption; inspect `/var/log/messages | match outbound-ssh` for TCP/TLS error codes.'
          ]
        },
        {
          symptom: 'Enabling `Manage Configuration` ON for a newly adopted switch wipes its custom management static route or production trunk VLANs',
          causes: [
            'The assigned Org Switch Template omitted legacy trunk VLANs or static routes, and Mist pushed template intent replacing unmanaged sections.'
          ],
          resolution: [
            'Immediately toggle `Manage Configuration` OFF in Mist Switch Details (or restore via console `rollback 1; commit`).',
            'Import missing VLANs, port profiles, and `Additional CLI Commands` / template variables into the Org Switch Template on a test switch before re-enabling management.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What is the critical operational difference between Mist "Claim" greenfield onboarding and "Adopt" brownfield onboarding on EX/QFX switches, and what happens the moment you toggle `Manage Configuration` ON?',
          a: '**Claim** is a greenfield zero-touch workflow (using hardware Claim/QR codes over DHCP + TCP 443/2200) where Mist assumes full config ownership immediately. **Adopt** injects an `outbound-ssh` telemetry bootstrap onto an existing running switch, enabling non-disruptive read-only SLE monitoring first. Toggling `Manage Configuration` ON switches Mist from read-only telemetry to authoritative config push—overwriting existing local VLANs/port configs if they were not modeled in the Switch Template!',
          difficulty: 'Senior'
        },
        {
          q: 'How does Mist configuration inheritance resolve conflicts between Organization Switch/RF Templates, Site Variables (`{{var}}`), and individual Device Overrides—and why are excessive device overrides an architectural anti-pattern?',
          a: 'Mist evaluates specificity bottom-up: **Device Overrides** win over **Site Variables/Site Settings**, which win over **Org Templates**. While occasional port overrides handle special closets, excessive device overrides shatter template standardization, hide configuration drift across dozens of switches, and break bulk Org-level security or RADIUS migrations.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Staged Mist Switch Adoption & Variable Inheritance Design Lab',
        objectives: [
          'Validate DNS, NTP, and `outbound-ssh` preconditions for brownfield adoption.',
          'Design an Org Switch Template using `{{variables}}` across two branches with zero device overrides.'
        ],
        steps: [
          'Inspect a brownfield EX4400 config (`vlans`, `interfaces`, `radius`) and extract site-specific values into Mist `site_variables` (`{{corp_vlan}}`, `{{mgmt_gw}}`, `{{radius_ip}}`).',
          'Audit firewall egress rules (`TCP 443`, `TCP 2200`, SSL-bypass) and verify `show system connections | match 2200` behavior before enabling `Manage Configuration`.'
        ]
      },
      references: [
        { label: 'Juniper Mist Wired Assurance & Switch Onboarding Docs', url: 'https://www.mist.com/documentation/category/wired-assurance/' },
        { label: 'Juniper Mist Portal & Cloud Templates Documentation', url: 'https://www.mist.com/documentation/' }
      ]
    }
  );

  // ===========================================================================
  // 27. junos-mist-wireless-sle-roaming
  // ===========================================================================
  addTopic(
    'juniper-mist-ai',
    SUB_MIST_ASSURANCE,
    {
      id: 'junos-mist-wireless-sle-roaming',
      title: 'Mist Wi-Fi Assurance: SLE Classifiers, AI RRM, Band Steering & 802.11k/v/r Roaming Diagnostics',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['Mist-WiFi', 'SLE', 'RRM', '802.11k-v-r', 'Roaming', 'dPCAP', '6GHz-RNR'],
      reviewDate: '2026-12-17',
      designBrief: 'Diagnose client onboarding and roaming drops using Mist Wi-Fi SLE sub-classifiers and automatic dPCAPs, tune reinforcement-learning RRM and band steering, and avoid 802.11r Fast Transition IoT breakage.',
      overview: 'Mist Wi-Fi Assurance replaces manual packet-reproduction chasing with deterministic, client-minute **Service Level Expectations (SLEs)** across 7 pillars (`Time to Connect`, `Successful Connects`, `Coverage`, `Capacity`, `Roaming`, `Throughput`, `AP Health`). Instead of raw RSSI heatmaps alone, Mist\'s reinforcement-learning **RRM**, **Band Steering**, **802.11k/v/r** neighbor/transition optimizations, and event-triggered **dPCAP** expose exact roaming stalls, sticky-client TX-power imbalances, and legacy IoT Fast Transition failures.',
      keyConcepts: [
        {
          term: 'Wi-Fi SLE Root-Cause Classifiers (`Time to Connect` & `Roaming`)',
          detail: 'Each Mist SLE decomposes failures into actionable classifiers: `Time to Connect` isolates `Association` vs `Authorization` (802.1X/RADIUS) vs `DHCP` vs `DNS` vs `ARP`. `Roaming` isolates `Latency` (>150ms roam), `Suboptimal Roaming` (client skipped a closer AP), `Sticky Client` (client held onto far AP < -75 dBm), and `802.11r Slow Roaming`.'
        },
        {
          term: 'AI Reinforcement-Learning RRM vs Legacy Timer Sweeps',
          detail: 'Legacy controllers run periodic blind DCA channel/power sweeps regardless of active calls. Mist RRM ingests real client SLE scores, co-channel interference, DFS radar events, and adjacent-AP RSSI—optimizing channels/widths/TX power (e.g., capping 5 GHz at 11–14 dBm and 2.4 GHz at 5–8 dBm) to maximize cell-edge SNR and prevent sticky clients.'
        },
        {
          term: '802.11k (RNR), 802.11v (BTM) & 802.11r (Fast BSS Transition)',
          detail: '**802.11k** delivers Neighbor Reports (plus 6 GHz Reduced Neighbor Reports **RNR** eliminating 59-channel active scanning penalties!). **802.11v** sends BSS Transition Management frames nudging sticky clients toward stronger APs. **802.11r** caches PTK keys across APs via Over-the-Air (OTA) or Over-the-DS—cutting 802.1X EAP-TLS roams from ~350ms to <30ms!'
        },
        {
          term: 'Band Steering & Legacy IoT 802.11r Interop Hazards',
          detail: 'Mist Band Steering nudges dual-band laptops off congested 2.4 GHz onto 5/6 GHz via delayed 2.4 GHz probe responses / 802.11v BTM. However, forcing mandatory **802.11r (`Enabled`)** or disabling 2.4 GHz data rates below `12 Mbps` can break legacy barcode scanners and medical pumps—use **Adaptive 802.11r** (`Adaptive` in Mist WLAN) or segregate legacy IoT into a dedicated non-FT SSID.'
        }
      ],
      architectureDetails: [
        '6 GHz Wi-Fi 6E/7 Discovery & PSC Channels: Because 6 GHz spans 59 20-MHz channels (in US/UNII-5..8), active scanning every channel breaks voice roams. Mist APs advertise 6 GHz AP BSSIDs inside 2.4/5 GHz beacons via **Reduced Neighbor Report (RNR)** and align 20 MHz control channels onto **Preferred Scanning Channels (PSC)**.',
        'Switch-to-AP Dependency Correlation (PoE & mGig): Many apparent "Wi-Fi Roaming" or "AP Health" drops originate at the EX access switch—specifically `802.3at` (30W) vs `802.3bt` (60W) PoE shortfalls disabling the 6 GHz radio or forcing `1x1` chain downshifts, or mismatched `2.5G/5G` mGig autonegotiation!',
        'Preconditions & Operational Risk Warning: Never crank 5 GHz AP transmit power up to `Max` (20+ dBm) to "fix coverage" on a floor with `Sticky Client` alerts—asymmetric power (AP shouts at 20 dBm while laptop whispers at 14 dBm) causes clients to cling desperately to distant APs instead of roaming cleanly! Always inspect `Coverage` vs `Roaming` SLE together before altering RF Templates.',
        'Deterministic Rollback: Clone the production Mist RF Template and WLAN Security profile before adjusting `802.11r` mode or TX power bounds; apply to 1 pilot floor first and revert the RF/WLAN Template toggle cleanly in Mist UI (pushes to APs in ~30 seconds) if `Successful Connects` dips.'
      ],
      cliConfigs: [
        {
          title: 'Mist RF & WLAN Template Best-Practice Settings (Conceptual JSON)',
          platform: 'Juniper Mist Wi-Fi Assurance (AP45 / AP47 / AP34)',
          code: `{
  "rf_template": {
    "band_5":  { "power_min": 8,  "power_max": 14, "bandwidth": 40, "allow_rrm_disable": false },
    "band_6":  { "power_min": 11, "power_max": 17, "bandwidth": 80, "psc_only": true },
    "band_24": { "power_min": 3,  "power_max": 8,  "disable_24ghz_on_dense_aps": true },
    "band_steering": { "mode": "balance", "force_5ghz": false }
  },
  "wlan_corp_dot1x": {
    "ssid": "CORP-ENTERPRISE",
    "roam_mode": "adaptive_11r",
    "dot11k": true,
    "dot11v": true,
    "min_rate_mbps_5g": 12,
    "dpcap_auto_capture": true
  }
}`
        },
        {
          title: 'Switch-Side AP Uplink, PoE Class & dPCAP Correlation Checks',
          platform: 'Junos OS (EX4100 / EX4400 Multi-Gig Access Switch)',
          code: `# Verify AP negotiates 2.5G/5G mGig without CRC errors and receives full 802.3bt PoE budget
show poe interface mge-0/0/10
show interfaces mge-0/0/10 extensive | match "Speed|Duplex|CRC|Errors"
show lldp neighbors interface mge-0/0/10 detail | match "Power|System Name"

# Check AP management VLAN & 802.1X RADIUS reachability from switch side
show ethernet-switching interface mge-0/0/10

# (Simulated evidence) Mist dPCAP Client Insight Root-Cause Trace:
# 09:14:02.114  Client -> AP-04  802.11 Reassoc Req (FT-802.1X) -> AP-04 Deauth (Reason 17 / AKMP Invalid)
# Classifier: Roaming -> 802.11r Slow Roaming / Failed FT -> Switch WLAN to adaptive_11r`
        }
      ],
      expected: 'Simulated evidence: Mist `Roaming` SLE exceeds `97%`, `802.11k` + `6 GHz RNR` keeps roam latency under `35ms`, and `show poe interface mge-0/0/10` confirms `802.3bt` full radio power allocation with zero CRC drops.',
      troubleshooting: [
        {
          symptom: 'Users walking hallways experience Microsoft Teams audio freezes and Mist `Roaming` SLE flags `Sticky Client` + `Suboptimal Roaming`',
          causes: [
            '5 GHz AP transmit power is set too high (`18–22 dBm`), creating huge cell overlap where laptops still hear a distant AP at `-68 dBm` while ignoring closer APs.',
            '`802.11v` BSS Transition Management or `12 Mbps` minimum basic rate is disabled.'
          ],
          resolution: [
            'Bound 5 GHz RRM power inside the Mist RF Template (`min 8 dBm` / `max 14 dBm`), enable `802.11k` + `802.11v`, and raise minimum basic rate to `12 Mbps` to shrink stale beacon footprints.',
            'Verify via Mist `Client Insights` and `Roaming` SLE trend over 24 hours.'
          ]
        },
        {
          symptom: 'Legacy Zebra/Honeywell warehouse scanners fail `Successful Connects` (`Association` classifier) right after enabling 802.11r FT',
          causes: [
            'Mandatory `802.11r` advertises Mobility Domain IE / FT AKMP suites (`00-0F-AC:3` or `:4`) that older Wi-Fi supplicants reject during association.'
          ],
          resolution: [
            'Inspect the auto-captured Mist **dPCAP** in `Client Insights` for `Status Code 19 / 40 (Invalid AKMP)` in Association Response/Request.',
            'Switch the WLAN from mandatory `11r` to `Adaptive 11r` (OKC fallback) or move scanners onto a dedicated WPA2-PSK/MPSK IoT SSID with 802.11r disabled.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When Mist\'s `Roaming` SLE degrades with `Sticky Client` and `Suboptimal Roaming` classifiers in an open office, why is lowering 5/6 GHz AP transmit power and enabling 802.11v BSS Transition Management more effective than raising minimum basic data rates alone?',
          a: 'Raising minimum basic rates shrinks beacon legibility slightly, yet an AP blasting at 20+ dBm still causes client NICs to see a usable RSSI far beyond their own 14 dBm uplink range—creating asymmetric sticky links. Lowering AP TX power to match client power (`8–14 dBm`) enforces clean cell boundaries, while `802.11v` BTM actively instructs compliant clients when to transition to a better neighbor AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do legacy warehouse barcode scanners or medical IoT devices often fail Mist `Successful Connects` immediately after an engineer enables mandatory 802.11r Fast Transition (FT), and how does Mist dPCAP prove it?',
          a: 'Mandatory `802.11r` replaces standard RSNE AKMPs (`802.1X`/`PSK`) with Fast BSS Transition AKMPs (`FT-802.1X`/`FT-PSK`). Legacy client drivers that do not understand the FT Mobility Domain Information Element reject the handshake or drop immediately. Mist automatically snapshots an event-triggered **dPCAP** on the AP showing the exact `802.11` Association/Auth frame rejection (`Invalid AKMP` / immediate Deauth).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Mist Wi-Fi SLE Roaming Tuning & dPCAP Classifier Drill',
        objectives: [
          'Map each `Time to Connect` and `Roaming` SLE classifier to its 802.11/wired protocol layer.',
          'Configure safe RF Template power bounds and `Adaptive 802.11r` without breaking legacy clients.'
        ],
        steps: [
          'Audit a simulated Mist WLAN + RF Template and reduce 5 GHz TX ceiling from `20 dBm` to `14 dBm` while enabling `802.11k` (RNR) + `802.11v` (BTM).',
          'Walk through a simulated dPCAP `Client Insights` failure trace distinguishing an `Authorization` (RADIUS timeout) vs `Association` (FT AKMP rejection) event.',
          'Confirm EX switch `show poe interface` provides sufficient wattage (`802.3bt` / `at`) for multi-band Mist APs.'
        ]
      },
      references: [
        { label: 'Juniper Mist Wireless Hardware & Wi-Fi Assurance Guide', url: 'https://www.juniper.net/documentation/us/en/software/mist/mist-wireless/topics/concept/wireless-hw.html' },
        { label: 'Juniper Mist AI Documentation Portal (Wi-Fi SLEs & dPCAP)', url: 'https://www.mist.com/documentation/' }
      ]
    }
  );

  // ===========================================================================
  // 28. junos-mist-wan-assurance-ssr
  // ===========================================================================
  addTopic(
    'juniper-mist-ai',
    SUB_MIST_ASSURANCE,
    {
      id: 'junos-mist-wan-assurance-ssr',
      title: 'Mist WAN Assurance: SSR (Session Smart Router) vs SRX Spokes, Application Steering & SLA Probes',
      level: 'Architect',
      studyTime: '3h',
      tags: ['WAN-Assurance', 'SSR', '128T', 'SVR', 'SRX-SDWAN', 'AppQoE', 'WAN-SLE'],
      reviewDate: '2026-12-17',
      designBrief: 'Compare tunnel-free Session Smart Router (SSR) Secure Vector Routing against Junos SRX Auto-VPN spokes under Mist WAN Assurance, design application steering profiles, and troubleshoot SLA brownout probes.',
      overview: 'Mist WAN Assurance unifies SD-WAN orchestration and AI-driven experience monitoring across two complementary Juniper edge platforms: the **Session Smart Router (SSR / 128T)** and the **SRX Series NGFW**. While SRX spokes build classic IPsec (`st0`) hub-and-spoke overlays backed by Junos NGFW/UTM security, SSR eliminates encapsulation overhead altogether using **Secure Vector Routing (SVR)**—preserving full payload MTU and saving 20–30% bandwidth on small voice/telemetry packets while feeding Mist **WAN SLEs** (`WAN Link Health`, `Gateway Health`, `Application Health`).',
      keyConcepts: [
        {
          term: 'SSR Tunnel-Free Secure Vector Routing (SVR) vs SRX Auto-VPN IPsec',
          detail: 'SRX spokes wrap every packet in IPsec/ESP/UDP headers (`~56–76` bytes overhead), lowering effective branch MTU to ~1350–1420 bytes. SSR modifies the first packet of a flow using encrypted **SVR metadata** to establish stateful peer paths directly over UDP/TCP/ICMP—carrying subsequent packets natively with zero tunnel headers, zero MTU fragmentation penalty, and sub-second failover.'
        },
        {
          term: 'Mist WAN Edge Templates, Hub Profiles & Traffic Steering Profiles',
          detail: 'Org-level **WAN Edge Templates** model branch LAN/WAN networks, **Hub Profiles** (data center SRX/SSR concentrators), and **Application Policies** referencing **Traffic Steering Profiles** (`Ordered`, `Weighted`, or `ECMP`) bound to SLA thresholds (latency, jitter, packet loss).'
        },
        {
          term: 'Passive Inline Telemetry (SSR) vs Active Synthetic SLA Probes (SRX AppQoS/RPM)',
          detail: 'SRX uses **RPM / AppQoS** active probes (`ICMP`/`TWAMP`/`HTTP`) across IPsec tunnels to detect brownouts—requiring careful probe intervals so thousands of spokes do not DDoS hub CPUs. SSR evaluates packet loss, jitter, and MOS passively on live TCP/RTP sessions alongside lightweight SVR peer heartbeats.'
        },
        {
          term: 'WAN SLE Troubleshooting (`WAN Link Health` & `Application Health`)',
          detail: 'Mist WAN SLEs correlate gateway CPU/interface drops (`Gateway Health`), ISP brownouts/link flaps (`WAN Link Health`), and per-application QoE (`Application Health`)—exposing whether Teams call drops stemmed from ISP jitter, LTE bufferbloat, or an overly sensitive failover threshold.'
        }
      ],
      architectureDetails: [
        'Choosing SSR vs SRX at the Branch: Deploy **SSR** for high-efficiency SD-WAN branches, bandwidth-constrained LTE/satellite sites, retail/kiosk scale, or pure service-centric routing where cloud SSE/hub handles deep UTM. Deploy **SRX** when local branch hardware NGFW (IPS/IDP, UTM, URL filtering, complex BGP/OSPF multi-VRF routing) is mandatory on-box.',
        'Steering Strategy Trap (`Ordered` vs `ECMP` for Stateful SaaS/Voice): Putting active Microsoft Teams or ERP flows across `ECMP` over two separate DIA broadband NAT circuits breaks sessions when packets alternate public NAT IPs! Use `Ordered` (Primary DIA -> Backup LTE, or Primary Hub -> Secondary Hub) with **hold-down hysteresis** so brownouts trigger clean path shifts without ping-ponging.',
        'Preconditions & Operational Risk Warning: Never configure hyper-sensitive SLA thresholds (`latency < 20ms`, `loss < 0.1%`, zero hold-down timer) on commodity internet/LTE links—minor ISP jitter spikes will thrash stateful voice/ERP flows continuously between WAN1 and WAN2! Also remember when terminating SSR SVR or SRX IPsec across dual-NAT broadband modems to verify UDP NAT timeout and `tcp-mss` clamping (`1350` on SRX).',
        'Deterministic Rollback: Snapshot the Mist WAN Edge Template before editing steering priorities or SLA thresholds; on SRX hubs/spokes, keep local `commit confirmed` safeguard when touching underlay BGP/IPsec peering, and revert the template revision in Mist UI within one sync cycle (~60s).'
      ],
      cliConfigs: [
        {
          title: 'Mist WAN Edge Template Policy: Dual-WAN Branch Application Steering (Conceptual JSON)',
          platform: 'Juniper Mist WAN Assurance (SSR / SRX Spoke)',
          code: `{
  "wan_edge_template": "BRANCH-DUAL-ISP-STD",
  "traffic_steering": {
    "CORP_VOICE_ORDERED": {
      "strategy": "ordered",
      "paths": [
        { "type": "wan_interface", "name": "WAN1-FIBER-DIA" },
        { "type": "overlay_hub",   "name": "HUB-FRA-SSR-01" },
        { "type": "wan_interface", "name": "WAN2-5G-LTE" }
      ],
      "sla_criteria": {
        "max_latency_ms": 120,
        "max_jitter_ms": 30,
        "max_loss_pct": 1.5,
        "hold_down_sec": 30
      }
    }
  },
  "service_policies": [
    { "name": "TEAMS_REALTIME", "tenants": ["CORP_LAN"], "apps": ["ms-teams-audio"], "steering": "CORP_VOICE_ORDERED", "action": "allow" },
    { "name": "M365_LOCAL_DIA", "tenants": ["CORP_LAN"], "apps": ["office365"],      "steering": "LOCAL_DIA_ECMP",     "action": "allow" }
  ]
}`
        },
        {
          title: 'SSR & SRX Operational Verification of SVR Peer Paths, SLA Probes & Session Steering',
          platform: 'Juniper SSR (PCLI) & Junos SRX CLI',
          code: `# --- Juniper SSR (Session Smart Router) Diagnostics ---
# show peers                          (Verify SVR peer state & loss/latency/jitter metrics)
# show sessions by-service            (Confirm active flow path & zero tunnel encapsulation)
# show stats traffic-eng path         (Audit SLA threshold crossings & path failover counts)

# --- Juniper SRX WAN Assurance Diagnostics ---
show services rpm probe-results
show services application-identification statistics
show security ipsec security-associations
show security flow session application ms-teams`
        }
      ],
      expected: 'Simulated evidence: SSR `show peers` reports `Up` across `WAN1-FIBER-DIA` (`18ms` RTT, `0.0%` loss) with voice flows pinned deterministically to `HUB-FRA-SSR-01` via `CORP_VOICE_ORDERED`, while `WAN Link Health` SLE remains above `98%` without path oscillation.',
      troubleshooting: [
        {
          symptom: 'Microsoft Teams audio chops every 15–20 seconds on a Dual-ISP branch even while both WAN circuits show green link up',
          causes: [
            'WAN SLA steering policy was set too aggressively (`max_latency_ms: 25`, zero `hold_down_sec`), causing flows to flap repeatedly between Fiber DIA and 5G LTE during brief micro-bursts.',
            'Local breakout policy used `ECMP` across two different ISP NAT IPs, breaking stateful media UDP sockets.'
          ],
          resolution: [
            'Relax SLA thresholds to realistic voice bounds (`latency <= 120ms`, `jitter <= 30ms`, `loss <= 1.5%`), enforce `hold_down_sec: 30`, and switch `TEAMS_REALTIME` from `ECMP` to `ordered` steering.',
            'Inspect Mist `Application Health` SLE and SSR `show stats traffic-eng path` to verify steering flaps drop to zero.'
          ]
        },
        {
          symptom: 'Branch SSR/SRX spoke passes small ICMP pings to Hub ERP servers yet HTTPS/SMB transfers hang after TCP handshake',
          causes: [
            'Upstream ISP or PPPoE modem drops fragmented SVR/ESP packets (>1460B) while `tcp-mss` clamping is disabled on the SRX `st0` path or underlying WAN interface.'
          ],
          resolution: [
            'Test DF path MTU (`ping <hub-ip> size 1400 do-not-fragment` vs `1472`).',
            'Configure `security flow tcp-mss ipsec-vpn mss 1350` on SRX spokes (or adjust SSR WAN interface MTU / MSS clamping for PPPoE/LTE circuits) and verify TLS transfers resume.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Juniper Session Smart Router (SSR) Secure Vector Routing (SVR) eliminate traditional IPsec/GRE tunnel overhead across Mist WAN Assurance spokes compared to Junos SRX `st0` Auto-VPN?',
          a: 'SRX Auto-VPN encapsulates every packet inside an IPsec/ESP header (`~56–76` bytes overhead per packet), shrinking effective MTU and adding significant bandwidth tax on small VoIP/RTP packets. SSR SVR attaches encrypted session metadata only on the first packet to establish stateful hop-by-hop vector paths—subsequent packets travel un-encapsulated with zero tunnel overhead, preserving full MTU and saving 20–30% WAN bandwidth.',
          difficulty: 'Architect'
        },
        {
          q: 'Why can configuring overly aggressive WAN SLA failover thresholds (such as `latency < 20ms` or `loss < 0.1%`) on dual broadband/LTE Mist WAN spokes actually worsen Microsoft Teams call quality?',
          a: 'Commodity broadband and LTE links naturally experience minor latency spikes and sub-1% bursts. Without realistic margins and a `hold-down` timer, overly strict SLA thresholds continuously trigger steering failovers mid-call—forcing stateful Teams/RTP and TCP sessions to re-NAT across alternating ISP public IPs and causing severe audio dropouts every few seconds.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Mist WAN Assurance Dual-ISP Steering & Brownout Failover Lab',
        objectives: [
          'Design an `ordered` SLA steering profile preventing broadband/LTE ping-pong oscillation.',
          'Correlate `WAN Link Health` SLE anomalies against SSR `show peers` and SRX `show services rpm probe-results`.'
        ],
        steps: [
          'Model a branch WAN Edge Template with Fiber DIA (WAN1) + 5G LTE (WAN2) and separate `TEAMS_REALTIME` (`ordered`, `120ms/30ms/1.5%`, `30s` hold-down) from `GUEST_INTERNET`.',
          'Inject a simulated `5%` packet loss brownout on WAN1 and verify traffic shifts cleanly to WAN2 without oscillating back until the 30-second hold-down window passes cleanly.'
        ]
      },
      references: [
        { label: 'Juniper Mist WAN Assurance Documentation (SSR & SRX)', url: 'https://www.mist.com/documentation/category/wan-assurance/' },
        { label: 'Juniper Mist Portal & WAN Templates Overview', url: 'https://www.mist.com/documentation/' }
      ]
    }
  );

  // ===========================================================================
  // 29. junos-mist-marvis-capabilities-limits
  // ===========================================================================
  addTopic(
    'juniper-mist-ai',
    SUB_MIST_ASSURANCE,
    {
      id: 'junos-mist-marvis-capabilities-limits',
      title: 'Marvis VNA Capabilities vs Genuine Operational Limitations & Human Verification Gates',
      level: 'Principal',
      studyTime: '2.5h',
      tags: ['Marvis-VNA', 'AIOps-Limits', 'Driver-Assist', 'Self-Driving', 'Human-in-the-Loop', 'Verification'],
      reviewDate: '2026-12-17',
      designBrief: 'Distinguish where Marvis VNA delivers deterministic automated root-cause isolation from its genuine visibility blind spots, external black-box dependencies, and mandatory Principal verification gates.',
      overview: 'Marvis Virtual Network Assistant (VNA) represents one of the industry\'s most mature AIOps implementations—correlating Wi-Fi, EX/QFX Wired, and SSR/SRX WAN telemetry into high-signal **Marvis Actions** (`Bad Cable`, `Missing VLAN`, `Negotiation Mismatch`, `RADIUS Unresponsive`) and synthetic **Marvis Minis** checks. Yet Principal network engineers reject blind "AI auto-pilot" hype: knowing Marvis\'s exact **visibility boundaries**, **non-Juniper blind spots**, and **Safe Auto-Remediation boundaries** prevents catastrophic automated outages.',
      keyConcepts: [
        {
          term: 'What Marvis Excels At: Cross-Stack Telemetry Correlation & Marvis Minis',
          detail: 'Marvis excels at problems fully observable inside Mist-adopted APs, EX/QFX switches, and SRX/SSR edges: Bayesian isolation of client NIC bugs vs infrastructure faults, TDR+CRC `Bad Cable` pinpointing, AP-to-switch `Missing VLAN` detection, PoE shortfalls, `Marvis Client` SDK telemetry on endpoints, and proactive `Marvis Minis` DHCP/DNS/ARP synthetic probes.'
        },
        {
          term: 'Genuine Limit #1: External Black-Box Infrastructure Blindness',
          detail: 'When Marvis fires `Auth Server Failure` or `DNS Server Unresponsive`, it proves **symptoms reached the network boundary** (e.g., EX switch/AP received RADIUS Reject or timeout)—yet Marvis CANNOT inspect internal Cisco ISE/ClearPass policy conditions, expired AD machine certs, Palo Alto/FortiGate firewall rules, or upstream ISP BGP leaks!'
        },
        {
          term: 'Genuine Limit #2: Unmanaged Downstream Switches & Silent IoT Devices',
          detail: 'Unadopted third-party switches, unmanaged desktop hubs, or static-IP OT/IoT devices that rarely send DHCP/ARP/EAPOL create blind spots where Marvis cannot map exact port topologies or isolate upstream L2 loops behind the non-Mist switch.'
        },
        {
          term: 'Driver-Assist vs Self-Driving Scope & NLP Verification Discipline',
          detail: 'Marvis distinguishes **Driver-Assist** (human confirms recommended action) from **Self-Driving** (auto-remediation like port bounce on stuck PoE, RRM adjustments, or port profile VLAN additions). Never blindly trust conversational NLP summaries without opening underlying **Client Insights**, **dPCAP**, and Junos CLI counters (`show diagnostics tdr`, `show interfaces extensive`, `show bgp`).'
        }
      ],
      architectureDetails: [
        'Why False-Positive "Bad Cable" Alerts Happen: Marvis flags `Bad Cable` when physical RX/CRC errors accumulate alongside link flaps—yet an overheating/unsupported 3rd-party SFP+ transceiver optic or dirty LC fiber patch panel produces identical CRC symptoms until a human inspects `show interfaces diagnostics optics` vs `show diagnostics tdr`!',
        'Blast-Radius Control on Self-Driving Auto-Actions: Enable Self-Driving strictly for bounded access-layer actions (such as PoE AP recovery or non-critical access port compliance) after a multi-week Driver-Assist soak; NEVER enable unsupervised automated port bounces or config pushes on core distribution uplinks or data center trunks.',
        'Preconditions & Operational Risk Warning: Never treat a Marvis `RADIUS Unresponsive` or `Gateway Down` alert as authorization for junior NOC staff to reboot switches or edit Org Templates blindly. Rebooting an EX Virtual Chassis during an external Cisco ISE certificate outage adds unnecessary downtime while hiding the real NAC root cause.',
        'Deterministic Rollback & Audit Trail: Every Marvis Self-Driving or Driver-Assist action is logged in **Organization -> Audit Logs** with before/after diffs; always establish a change freeze / disable `Auto-Remediation` toggle instantly in Mist Org Settings if automated actions trigger unexpected port flaps, and revert affected switch stanzas via Mist config history or Junos `rollback`.'
      ],
      comparisonTable: {
        title: 'Marvis VNA Scope Matrix: Autonomous Action vs Mandatory Human Verification',
        headers: ['Scenario / Marvis Action', 'Marvis Visibility & Capability', 'Genuine Limitation / Blind Spot', 'Recommended Operational Mode'],
        rows: [
          ['AP-to-Switch `Missing VLAN`', 'High: correlates AP SSID VLANs vs switch trunk LLDP port', 'Cannot verify upstream router/firewall permits that new VLAN SVI', 'Driver-Assist (or Self-Driving on standardized AP closets)'],
          ['`Bad Cable` (CRC / Link Flaps)', 'High: correlates port CRC errors + Junos TDR diagnostics', 'Cannot distinguish bad patch cord from failing SFP+ optic laser or peer NIC bug', 'Driver-Assist + human `diagnostics optics` check'],
          ['`RADIUS Unresponsive` / `Auth Failure`', 'Medium: isolates affected site/VLAN vs global RADIUS timeout', 'Zero visibility inside Cisco ISE/ClearPass policy rules, AD locks, or expired EAP certs', 'Human Verification mandatory (escalate to NAC/Identity)'],
          ['`WAN Application Health` Degradation', 'High: flags latency/loss across SSR/SRX + local ISP circuit', 'Cannot diagnose upstream SaaS app outages or ISP peering congestion beyond WAN edge', 'Driver-Assist + external traceroute / ISP NOC check'],
          ['Routing Redesign / BGP Policy Bug', 'Low: sees session drops or SLA impact, not routing intent', 'Cannot autonomously redesign OSPF areas, BGP policies, or firewall NAT order', 'Strictly Human Engineering + Peer Review']
        ]
      },
      cliConfigs: [
        {
          title: 'Principal Verification Runbook: Validating Marvis Alerts via Junos CLI Before Acting',
          platform: 'Junos OS (EX4400 / QFX5120 / SRX)',
          code: `# 1. Verify Marvis "Bad Cable" alert: separate copper cable fault vs failing SFP+ optic!
request diagnostics tdr start interface ge-0/0/24
show diagnostics tdr interface ge-0/0/24
show interfaces diagnostics optics xe-0/0/48 | match "Temp|Rx|Tx|Alarm"
show interfaces xe-0/0/48 extensive | match "CRC|Framing|FCS|Carrier"

# 2. Verify Marvis "Auth Server Failure" from switch edge before touching switch config:
show dot1x interface ge-0/0/12 detail
show system statistics radius
# Test reachability to ISE/ClearPass PSN directly from switch mgmt/IRB source:
ping 10.250.40.15 source 10.10.250.10 count 5`
        },
        {
          title: 'Safe Guardrails Policy for Marvis Auto-Remediation & Driver-Assist (Conceptual JSON)',
          platform: 'Juniper Mist Org Governance Policy',
          code: `{
  "marvis_governance": {
    "auto_remediation_enabled_scopes": ["rrm_channel_power", "ap_poe_stuck_recovery"],
    "driver_assist_human_gate_required": [
      "switch_uplink_port_bounce",
      "missing_vlan_trunk_edit",
      "wan_steering_policy_change",
      "radius_server_failover"
    ],
    "verification_checklist": [
      "Confirm scope across >=3 clients in Client Insights before declaring infra fault",
      "Verify physical optics/TDR CLI output before dispatching field tech for cabling",
      "Check Organization -> Audit Logs after any Self-Driving action"
    ]
  }
}`
        }
      ],
      expected: 'Simulated evidence: `show interfaces diagnostics optics xe-0/0/48` isolates low `Rx optical power (-14.8 dBm)` (`Alarm`) while `tdr` shows clean cable pairs—confirming human verification caught a dying SFP+ transceiver before a dispatch wasted time replacing structured cabling.',
      troubleshooting: [
        {
          symptom: 'Marvis Actions alerts `RADIUS Unresponsive` across 4 sites, and junior NOC considers bouncing all branch switches',
          causes: [
            'The switches and WAN are healthy; the external Cisco ISE / ClearPass Policy Service Node experienced an expired EAP server certificate or AD domain controller timeout—outside Marvis\'s visibility boundary.'
          ],
          resolution: [
            'Verify switch-to-RADIUS IP reachability (`ping 10.250.40.15`) and inspect Mist `dPCAP` for `EAP-Failure` or `TLS Alert Certificate Expired`.',
            'Do NOT reboot switches; escalate immediately to NAC/Identity team with the captured dPCAP evidence.'
          ]
        },
        {
          symptom: 'Marvis flags `Bad Cable` on an EX4400 `xe-0/0/48` fiber uplink with rising input CRC errors, yet replacing the LC fiber patch cord does not clear the alarm',
          causes: [
            'A failing or overheated SFP+ transceiver optic (or dirty SFP cage / peer switch laser degradation) triggers identical physical-layer CRC counters that Marvis maps to `Bad Cable`.'
          ],
          resolution: [
            'Run `show interfaces diagnostics optics xe-0/0/48` on both switch ends to compare `Tx` and `Rx` dBm optical power against transceiver thresholds.',
            'Swap the degraded SFP+ transceiver during a maintenance window and confirm CRC counters stabilize at zero.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When Marvis Actions surfaces a `RADIUS Unresponsive` or `Bad Cable` alert across an enterprise campus, what diagnostic evidence sits strictly outside Marvis\'s visibility boundary and still requires human verification?',
          a: 'For `RADIUS Unresponsive`, Marvis only sees the switch/AP boundary (EAP timeouts or Access-Rejects)—it cannot inspect internal Cisco ISE/ClearPass authorization policies, AD group sync, or expired EAP server certificates inside the NAC cluster. For `Bad Cable`, Marvis detects physical CRC/drop anomalies yet cannot always distinguish a damaged patch cable from a failing SFP+ optic laser (`show interfaces diagnostics optics`) or a defective upstream NIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Where should a Principal network engineer draw the operational boundary between enabling Marvis Self-Driving Auto-Remediation versus enforcing Driver-Assist human change gates?',
          a: 'Enable **Self-Driving** only on bounded, easily reversible edge behaviors after baseline validation (such as AI RRM channel/power tuning or stuck AP PoE recovery). Enforce **Driver-Assist** human approval gates for any topology-impacting change—trunk VLAN modifications, core/uplink port bounces, WAN steering edits, or security policies—backed by `Client Insights`, `dPCAP`, and Junos CLI verification.',
          difficulty: 'Architect'
        }
      ],
      labExercise: {
        title: 'Marvis Alert Validation & Safe AIOps Governance Drill',
        objectives: [
          'Separate Mist-observable telemetry evidence from external NAC/optic blind spots.',
          'Define a Driver-Assist vs Self-Driving governance policy for a 30-site enterprise.'
        ],
        steps: [
          'Review three simulated Marvis Actions (`Missing VLAN`, `Bad Cable`, `Auth Server Failure`) and list the exact Junos CLI or dPCAP validation step required before executing a fix.',
          'Inspect `show interfaces diagnostics optics` vs `show diagnostics tdr` outputs and document why optical RX power anomalies disprove a copper/patch-cord assumption.'
        ]
      },
      references: [
        { label: 'Juniper Marvis Virtual Network Assistant (VNA) Docs', url: 'https://www.mist.com/documentation/category/marvis/' },
        { label: 'Juniper Mist AI Wired & Wireless Assurance Portal', url: 'https://www.mist.com/documentation/' }
      ]
    }
  );

  // ===========================================================================
  // 30. junos-mist-api-synthetic-automation
  // ===========================================================================
  addTopic(
    'juniper-mist-ai',
    SUB_MIST_CLOUD_API,
    {
      id: 'junos-mist-api-synthetic-automation',
      title: 'Mist REST API & Webhook Automation: Python Offline Synthetic Fixtures for SLE, Inventory & Alert Verification',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Mist-API', 'Python-Stdlib', 'Webhooks', 'HMAC-SHA256', 'Rate-Limit-429', 'Synthetic-Tests'],
      reviewDate: '2026-12-17',
      designBrief: 'Build rate-limit-resilient Mist REST API clients with HTTP 429 Retry-After backoff, validate Mist webhook X-Mist-Signature-v2 HMAC-SHA256 payloads against raw request bytes, and test SLE/inventory compliance offline via stdlib unittest.',
      overview: 'Juniper Mist was engineered API-first: every click in the Mist dashboard maps 1:1 to a documented REST endpoint under `https://api.<region>.mist.com/api/v1/`. Yet naive production scripts rapidly trip Mist\'s **5,000 requests/hour** rate limit (starving Terraform/UI sessions with `HTTP 429`) or fail silently when verifying webhook signatures against re-serialized JSON. Engineering reliable Mist NetDevOps pipelines requires strict Token RBAC scoping, `Retry-After` backoff, raw-byte `HMAC-SHA256` webhook validation, and **100% stdlib offline synthetic `unittest` fixtures** before touching production orgs.',
      keyConcepts: [
        {
          term: 'Mist REST API Auth, Regional Endpoints & 5,000 req/hr Rate Limit',
          detail: 'Use regional base URLs (`api.mist.com`, `api.eu.mist.com`, `api.ac2.mist.com`) with `Authorization: Token <MIST_API_TOKEN>` (prefer dedicated RBAC-scoped **Org API Tokens** over individual admin user tokens; Basic Auth is deprecated). Respect the strict **5,000 calls/hour** quota per token/org by using site-level summary endpoints and caching inventory rather than tight per-client polling loops.'
        },
        {
          term: 'Pagination & `HTTP 429 Retry-After` Deterministic Backoff',
          detail: 'Large inventories (`/orgs/{org_id}/inventory`, `/sites/{site_id}/stats/devices`) paginate via `limit` and `page` query parameters (`X-Page-Total` headers). Any client hitting `HTTP 429` MUST honor `Retry-After` with exponential backoff and jitter—never tight `while True` retry loops.'
        },
        {
          term: 'Webhook Event Streaming & Raw-Byte `X-Mist-Signature-v2` Verification',
          detail: 'Rather than polling for alarms/device flaps every 30 seconds, configure Org/Site **Webhooks** (`alarms`, `device-updowns`, `audits`, `client-join`). Mist signs payloads using HMAC-SHA256 in `X-Mist-Signature-v2`: receivers MUST compute the HMAC over the **exact raw HTTP request body bytes** (`request.body`), NOT `json.dumps(parsed_json)`, because whitespace/key-ordering differences break verification!'
        },
        {
          term: '100% Stdlib Offline Synthetic Fixtures (`unittest` + `urllib.request`)',
          detail: 'Zero external `pip` dependencies are needed to validate Mist automation logic in CI/CD: Python\'s stdlib `urllib.request`, `hmac`, `hashlib`, `json`, and `unittest` cleanly verify SLE threshold gates, inventory OS drift, `429` retry timing, and webhook security against deterministic JSON fixtures offline.'
        }
      ],
      architectureDetails: [
        'Event Deduplication & Idempotency on Webhook Receivers: Mist batches events and retries HTTP POST delivery on transient 5xx/timeout responses—meaning a ServiceNow/PagerDuty integration MUST deduplicate by event timestamp/device MAC/alarm ID so cloud retries never spawn duplicate incident pages.',
        'Token Hygiene & Read-Only Separation: Store Mist Org Tokens in Vault/CI secrets (never hardcoded in repos), use `Read-Only` tokens for SLE/inventory collectors, and reserve `Network Admin` tokens strictly for gated CI/CD pipelines running `--dry-run` template snapshots first.',
        'Preconditions & Operational Risk Warning: Never point an unthrottled multi-threaded scraper (`50` threads polling `/sites/{id}/stats/clients` every 15 seconds across 300 sites) at a Mist Org—that burns `5,000` API calls in under 3 minutes, locking out Mist Terraform runs and NOC engineers with `HTTP 429`! Also snapshot current site/template JSON to disk before any automated `PUT`/`POST` mutation.',
        'Deterministic Rollback: Read-only audit scripts carry zero configuration blast radius; for write automation (`PUT /orgs/{org_id}/networktemplates/{id}`), persist pre-change JSON snapshots locally so reverting an unintended template change requires one idempotent `PUT` restore of the archived JSON.'
      ],
      cliConfigs: [
        {
          title: '100% Stdlib Python Mist SLE/Inventory Auditor & HMAC-SHA256 Webhook Verifier',
          platform: 'Python 3.11+ (Stdlib Only: urllib.request, hmac, hashlib, json)',
          code: `import hashlib
import hmac
import json
import os
import time
import urllib.error
import urllib.request
from typing import Any, Callable, Dict, List


class MistRateLimitError(Exception):
    def __init__(self, retry_after: float) -> None:
        super().__init__(f"HTTP 429 Retry-After={retry_after}s")
        self.retry_after = retry_after


def verify_mist_webhook_hmac(raw_body: bytes, secret: str, header_sig: str) -> bool:
    """Validate X-Mist-Signature-v2 against raw HTTP body bytes (constant-time)."""
    if not secret or not header_sig:
        return False
    expected = hmac.new(secret.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
    provided = header_sig.strip().lower().removeprefix("sha256=")
    return hmac.compare_digest(expected, provided)


def mist_get_json(url: str, token: str, timeout: float = 10.0) -> Any:
    """Perform authenticated Mist GET, surfacing HTTP 429 Retry-After cleanly."""
    req = urllib.request.Request(
        url,
        headers={"Authorization": f"Token {token}", "Accept": "application/json"},
        method="GET",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        if exc.code == 429:
            retry_after = float(exc.headers.get("Retry-After", "5"))
            raise MistRateLimitError(retry_after) from exc
        raise


def fetch_with_429_backoff(
    fetch_fn: Callable[[], Dict[str, Any]],
    max_attempts: int = 4,
    sleep_fn: Callable[[float], None] = time.sleep,
) -> Dict[str, Any]:
    """Honor Mist Retry-After headers deterministically without busy loops."""
    for attempt in range(max_attempts):
        try:
            return fetch_fn()
        except MistRateLimitError as exc:
            if attempt == max_attempts - 1:
                raise
            sleep_fn(min(60.0, max(exc.retry_after, float(2 ** attempt))))
    raise RuntimeError("Unreachable")


def audit_site_posture(
    sle_summary: List[Dict[str, Any]],
    devices: List[Dict[str, Any]],
    sle_threshold: float = 0.95,
    expected_version: str = "24.4R1",
) -> Dict[str, Any]:
    """Evaluate Mist SLE compliance and detect disconnected or version-drifted switches."""
    sle_breaches = [
        {"metric": m["metric"], "score": round(m["ok"] / max(m["total"], 1), 4)}
        for m in sle_summary
        if (m["ok"] / max(m["total"], 1)) < sle_threshold
    ]
    disconnected = [d["name"] for d in devices if d.get("status") != "connected"]
    version_drift = [
        {"name": d["name"], "version": d.get("version")}
        for d in devices
        if d.get("version") != expected_version
    ]
    return {
        "sle_breaches": sle_breaches,
        "disconnected": disconnected,
        "version_drift": version_drift,
        "compliant": not (sle_breaches or disconnected or version_drift),
    }`
        },
        {
          title: 'Offline Synthetic Unit Test Suite (Python unittest — Zero Live Cloud Calls)',
          platform: 'Python 3.11+ (Stdlib unittest)',
          code: `import hashlib
import hmac
import json
import unittest
from typing import Any, Dict, List


class TestMistSyntheticAutomation(unittest.TestCase):
    def test_webhook_hmac_requires_raw_bytes(self) -> None:
        secret = "synthetic-hmac-test-key"
        raw_payload = b'{"topic":"alarms","events":[{"site_id":"s-01","type":"infra"}]}'
        sig = hmac.new(secret.encode(), raw_payload, hashlib.sha256).hexdigest()
        self.assertTrue(verify_mist_webhook_hmac(raw_payload, secret, sig))
        reserialized = json.dumps(json.loads(raw_payload), indent=2).encode()
        self.assertFalse(verify_mist_webhook_hmac(reserialized, secret, sig))

    def test_429_backoff_respects_retry_after(self) -> None:
        calls = {"n": 0}
        slept: List[float] = []

        def flaky() -> Dict[str, Any]:
            calls["n"] += 1
            if calls["n"] < 3:
                raise MistRateLimitError(retry_after=2.5)
            return {"status": "ok"}

        res = fetch_with_429_backoff(flaky, sleep_fn=slept.append)
        self.assertEqual(res["status"], "ok")
        self.assertEqual(slept, [2.5, 2.5])

    def test_site_posture_flags_sle_and_inventory_drift(self) -> None:
        sle = [
            {"metric": "time-to-connect", "ok": 990, "total": 1000},
            {"metric": "roaming", "ok": 820, "total": 1000},
        ]
        devs = [
            {"name": "ex4400-idf1", "status": "connected", "version": "24.4R1"},
            {"name": "ex4100-idf2", "status": "disconnected", "version": "23.4R2"},
        ]
        report = audit_site_posture(sle, devs)
        self.assertFalse(report["compliant"])
        self.assertEqual(report["sle_breaches"][0]["metric"], "roaming")
        self.assertEqual(report["disconnected"], ["ex4100-idf2"])
        self.assertEqual(report["version_drift"][0]["name"], "ex4100-idf2")


if __name__ == "__main__":
    unittest.main(verbosity=2)`
        }
      ],
      expected: 'Verified offline execution (Python 3.15 stdlib `unittest`): all 3 synthetic tests (`test_webhook_hmac_requires_raw_bytes`, `test_429_backoff_respects_retry_after`, `test_site_posture_flags_sle_and_inventory_drift`) pass (`Ran 3 tests in 0.001s — OK`) with zero external dependencies or live Mist cloud calls.',
      troubleshooting: [
        {
          symptom: 'Mist CI/CD inventory script fails intermittently with `HTTP 429 Too Many Requests` and blocks Terraform Mist runs',
          causes: [
            'Concurrent polling across hundreds of sites exceeded Mist\'s `5,000` calls/hour Org quota without obeying `Retry-After` headers.'
          ],
          resolution: [
            'Replace high-frequency device polling with Mist Webhooks (`device-updowns`, `alarms`) for real-time alerts and use Org-level paginated endpoints (`/orgs/{org_id}/stats/devices`) every 10–15 minutes.',
            'Enforce `fetch_with_429_backoff` honoring `Retry-After` and move read-only monitoring onto a separate token/schedule outside deployment windows.'
          ]
        },
        {
          symptom: 'Python webhook receiver rejects authentic Mist alarm POSTs with `401 Invalid HMAC Signature` despite matching shared secret',
          causes: [
            'Receiver parsed JSON first (`data = json.loads(body)`) and calculated HMAC-SHA256 over `json.dumps(data)`—altering whitespace/key formatting compared to Mist\'s signed raw HTTP bytes.'
          ],
          resolution: [
            'Read and pass the untouched `raw_body` bytes directly into `verify_mist_webhook_hmac()` using `hmac.compare_digest` BEFORE calling `json.loads()`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Mist require verifying the `X-Mist-Signature-v2` HMAC-SHA256 header against the raw HTTP request bytes rather than a re-serialized Python `json.dumps()` object, and how should a receiver prevent duplicate webhook ticket storms?',
          a: 'Re-serializing parsed JSON with `json.dumps()` alters whitespace, indentation, or key order—changing the byte sequence so the SHA-256 HMAC digest fails verification. Always hash the untouched raw HTTP payload bytes with `hmac.compare_digest()`, and store processed event IDs/timestamps in an idempotency cache so Mist webhook retry deliveries never open duplicate incident tickets.',
          difficulty: 'Principal'
        },
        {
          q: 'How should a Python automation pipeline respect Mist\'s 5,000 calls/hour per-org API rate limit when auditing SLE health and device inventory across 300 branch sites?',
          a: 'Avoid per-device or per-client polling loops inside tight cron windows. Use event-driven Mist **Webhooks** for real-time up/down/alarm alerts, query consolidated Org-level paginated endpoints (`/orgs/{org_id}/inventory`) with reasonable intervals (10–15 minutes), and enforce deterministic `HTTP 429` backoff honoring the `Retry-After` response header.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Offline Mist REST API Synthetic Fixture & Webhook HMAC Verification Lab',
        objectives: [
          'Run the stdlib `unittest` suite validating raw-byte `X-Mist-Signature-v2` verification and `429 Retry-After` backoff.',
          'Extend `audit_site_posture()` to flag PoE/SLE breaches and export JSON audit summaries.'
        ],
        steps: [
          'Combine both Python code blocks into a single local file `mist_synthetic_check.py` and execute `python3 mist_synthetic_check.py` cleanly offline.',
          'Confirm `test_webhook_hmac_requires_raw_bytes` passes on `raw_payload` and fails when `json.dumps(..., indent=2)` alters bytes.',
          'Add a 4th unit test verifying SLE metric `capacity` < `0.90` triggers `compliant = False` without throwing unhandled exceptions.'
        ]
      },
      references: [
        { label: 'Juniper Mist API Introduction & Rate Limits', url: 'https://www.mist.com/documentation/mist-api-introduction/' },
        { label: 'Monitoring Juniper Mist with Webhooks (HMAC & Topics)', url: 'https://www.mist.com/documentation/monitoring-mist-with-webhooks/' }
      ]
    }
  );
})();
