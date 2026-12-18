/**
 * Batch 4A — Enterprise Security & Application Delivery Deep Curriculum:
 * - Part 1: 8 Advanced F5 BIG-IP Architecture, Security, Automation & Troubleshooting Topics
 * - Part 2: 8 Advanced Check Point R81.20/R82 Gaia, SecureXL, CoreXL & Cross-Vendor Topics
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const services = vendors.find((v) => v.id === 'services');
  if (!services) return;

  const ensureCategory = (catDef) => {
    let cat = services.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      services.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (catDef, subDef) => {
    const cat = ensureCategory(catDef);
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(catDef, subDef);
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof services.estimatedHours === 'number') {
        services.estimatedHours += hours;
      }
    }
  };

  const catF5 = { id: 'adc-load-balancing-f5', name: 'ADC & Global Traffic Management (F5 BIG-IP)' };
  const subF5Adv = {
    id: 'f5-enterprise-engineering',
    name: 'F5 TMOS/CMP, DSC HA, ASM/APM, AS3 Automation & Packet Diagnostics'
  };

  const catCP = { id: 'enterprise-ngfw-checkpoint', name: 'Check Point R82 & Perimeter Security' };
  const subCPAdv = {
    id: 'checkpoint-enterprise-engineering',
    name: 'Check Point SecureXL, CoreXL, NAT Order, VPN, Gaia Routing & Diagnostics'
  };

  // =========================================================================
  // PART 1: 8 ADVANCED F5 BIG-IP TOPICS
  // =========================================================================

  addTopic(catF5, subF5Adv, {
    id: 'svc-f5-tmm-cmp-architecture',
    title: 'F5 TMOS Control vs TMM Data Plane, Clustered Multiprocessing (CMP) DAG Hashing & Core Pinning',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['F5', 'TMOS', 'TMM', 'CMP', 'DAG', 'tmctl', 'iRules'],
    designBrief: 'Separate F5 Linux control-plane CPU from TMM dataplane cores, eliminate single-TMM pinpoints caused by non-CMP iRules or SNAT/routing mismatches, and audit Disaggregator (DAG) traffic distribution with tmctl.',
    overview: 'BIG-IP TMOS splits the appliance into two distinct execution worlds: a Linux host control plane (`mcpd`, `tmm` management, SNMP, SSH, GUI `httpd`, Control-Plane daemons) and the real-time **Traffic Management Microkernel (TMM)** user-space dataplane that owns network interfaces directly. Under **Clustered Multiprocessing (CMP)**, multiple TMM instances share packet processing across CPU cores using a hardware/FPGA **Disaggregator (DAG)**. However, one careless iRule using a global variable or unsupported Virtual Server setting silently demotes an entire Virtual Server to single-TMM mode—crashing throughput on one core while 15 other cores sit idle.',
    keyConcepts: [
      {
        term: 'TMM User-Space Dataplane vs Linux Control Plane',
        detail: 'TMM bypasses the Linux kernel TCP/IP stack for transit traffic (`switch` / NIC DMA -> TMM). By default on BIG-IP appliances, management (`mgmt` interface) runs inside Linux kernel routing tables while self-IPs and Virtual Servers run inside TMM routing/ARP/NDP tables (`net route`), so `ping` from Linux Bash without `-I` or TMM routing context can mislead diagnostics.'
      },
      {
        term: 'Clustered Multiprocessing (CMP) & DAG Hash Modes',
        detail: 'Hardware **DAG** hashes inbound flows deterministically onto a specific TMM core (`0..N-1`) using `cmp-hash`: default (`src-ip` / `dst-ip` / `default` 4-tuple depending on VLAN CMP-hash setting). Both client-side and server-side legs of a connection MUST hash back to the SAME TMM owning that connection state, otherwise internal IPC proxy forwarding adds cross-core latency.'
      },
      {
        term: 'CMP Demotion Triggers (`cmp-enabled no` & Global Variables)',
        detail: 'Referencing legacy Tcl global `::var` variables inside an iRule disables CMP across that Virtual Server—pinning ALL connections onto `TMM 0`! Use `static::` for read-only constants, `table` / subtables (`session` table) for shared state, and verify `cmp-enabled yes` via `tmsh show ltm virtual <vs> field-fmt`.'
      },
      {
        term: 'Telemetry & Counter Inspection (`tmctl` & `sys tmm-info`)',
        detail: '`tmsh show sys tmm-info` displays per-TMM CPU utilization, memory, and active connection counts. `tmctl` queries raw shared-memory TMM tables directly (`tmctl -d blade tmm/if_stats` or `virtual_server_stat`) with negligible lock overhead compared to parsing giant logs.'
      }
    ],
    architectureDetails: [
      'Symmetric Client/Server Hashing with `vlan cmp-hash`: If ingress VLAN-Client hashes by `dst-ip` while egress VLAN-Server hashes by `src-ip`, return packets from pool members can land on a different TMM (`TMM 3`) than the TMM holding the client TCP state (`TMM 1`), forcing inter-TMM steering overhead. Standardize `cmp-hash` (typically `dst-ip` or `src-ip` matched per topology) on carrier/fabric VLANs carefully.',
      'Linux Host Memory vs TMM Memory Split: TMM statically reserves the majority of RAM at boot (`tmm` hugepages). Enabling heavy control-plane modules (AVR Analytics, REST Java `restjavad`, `icrd`) without sizing `provision` memory causes Linux OOM kills on `restjavad` or `httpd` while TMM dataplane stays up—never shrink host memory allocation blindly when running AS3/APM.',
      'Preconditions & Operational Risk Warning: Changing `vlan cmp-hash` or `tmm` provisioning (`sys provision`) restarts `tmm` on the active unit! Never modify `cmp-hash` or provision levels on an Active standalone/HA unit without first failing traffic cleanly to the Standby peer (`tmsh run sys failover standby`).',
      'Deterministic Rollback: Snapshot running config (`tmsh save sys ucs /var/local/ucs/pre-cmp-chg.ucs`) and inspect `tmsh show ltm virtual` `CMP` status. If an iRule upgrade demotes CMP (`TMM 0` spikes to 100%), detach the modified iRule via `tmsh modify ltm virtual <vs> rules { <old_irule> }` or restore `static::` scoping and reload the Virtual Server profile cleanly.'
    ],
    cliConfigs: [
      {
        title: 'CMP Status Audit, Per-TMM Load Check & Non-CMP iRule Remediation',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` & Bash — Example / Requires device test)',
        code: `# 1. Inspect Virtual Server CMP eligibility and TMM distribution
tmsh show sys tmm-info
tmsh show ltm virtual /Common/vs_api_443 field-fmt | grep -E "name|cmp-enabled|cmp-mode"
tmsh show ltm profile tcp /Common/f5-tcp-wan

# 2. Check DAG disaggregation & per-TMM table drops via tmctl
tmctl -d blade tmm/xfrag_stat
tmctl -d blade virtual_server_stat -s name,tmm,clientside.cur_conns,clientside.pkts_in

# 3. Anti-Pattern vs CMP-Safe iRule Refactor:
# BAD (Demotes Virtual Server to TMM 0 only!):
# when HTTP_REQUEST { set ::global_cnt [expr {$::global_cnt + 1}] }
#
# GOOD (Preserves full CMP across all TMMs):
# when RULE_INIT { set static::env_banner "prod-eu-01" }
# when HTTP_REQUEST {
#   table incr -subtable "req_counters" [IP::client_addr]
# }`
      },
      {
        title: 'TMM vs Linux Host Memory & Process Health Inspection',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` / Bash Read-Only)',
        code: `tmsh show sys memory
tmsh show sys hardware
tmsh show sys cpu
bigstart status mcpd tmm restjavad icrd
# Verify TMM-owned routing table vs Linux kernel routing table
tmsh list net route
ip route show`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `tmsh show ltm virtual` prints `cmp-enabled yes` and `cmp-mode all-cpus`; `tmsh show sys tmm-info` shows balanced `Global CPU Usage (%)` across `tmm0`..`tmm7` within +/-10% variance rather than `tmm0` pinned at 98%.',
    comparisonTable: {
      title: 'BIG-IP TMM Microkernel vs Linux Host Plane Responsibilities',
      headers: ['Plane', 'Key Processes', 'Traffic / State Owned', 'Troubleshooting Command'],
      rows: [
        ['Dataplane (TMM)', '`tmm0..tmmN`', 'VIPs, SNAT, Self-IPs, LTM/ASM/APM forwarding, TCP/TLS proxies', '`tmsh show sys tmm-info`, `tmctl`'],
        ['Control Plane (Linux)', '`mcpd`, `httpd`, `restjavad`, `csyncd`', 'Mgmt interface, GUI, iControl REST/AS3, HA ConfigSync, SNMP/SSH', '`bigstart status`, `/var/log/ltm`'],
        ['Disaggregator (DAG)', 'Hardware/FPGA switch & `dag` driver', 'Hashing inbound flows deterministically across TMM cores', '`tmsh list net vlan <v> cmp-hash`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Virtual Server latency spikes and drops SYN packets above 1.2 Gbps even though `top` shows total appliance CPU at only 18%',
        causes: [
          'An engineer added a legacy iRule containing a global `::` variable (e.g., `set ::debug 1`), forcing `mcpd` to demote the Virtual Server to `cmp-enabled no` (`TMM 0` only), saturating core 0 at 100% while cores 1–7 stay idle.'
        ],
        resolution: [
          'Run `tmsh show sys tmm-info` to confirm `tmm0` is pinned near 100% while sibling TMMs are under 5%, then check `tmsh list ltm virtual <vs> cmp-enabled`.',
          'Refactor global `::vars` into `static::` constants or `table` subtables and re-enable CMP.'
        ]
      },
      {
        symptom: 'ICMP ping succeeds from BIG-IP Bash toward a pool member, yet Virtual Server monitor traffic (`TMM`) marks the node Down',
        causes: [
          'Linux Bash `ping` defaulted to the `mgmt` kernel routing table instead of TMM’s self-IP/dataplane interface (`net route`), masking a missing TMM static route or broken VLAN tag on TMM.'
        ],
        resolution: [
          'Test TMM connectivity explicitly using `-I <self_ip_or_vlan>` or `rdexec` (for Route Domains) and verify `tmsh show net arp` + `tmsh list net route`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why can adding a single `::global_variable` in an F5 iRule collapse Virtual Server throughput on a 16-core BIG-IP?',
        a: 'Because `::` variables are not shared across independent TMM processes—to maintain consistent state, BIG-IP automatically demotes the Virtual Server out of Clustered Multiprocessing (`cmp-enabled no`) onto `TMM 0` alone. That limits the entire Virtual Server to one CPU core. Replacing `::` globals with `static::` (read-only) or the shared `table` command restores full multi-TMM scaling.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you verify whether BIG-IP `mgmt` routing differs from TMM dataplane routing during a backend reachability outage?',
        a: '`mgmt` uses Linux kernel routing (`ip route show` / `tmsh list sys management-route`), whereas client/server pool traffic uses TMM routes (`tmsh list net route` scoped per Route Domain). Running plain `ping` in Bash may exit via `mgmt` cleanly while TMM drops packets—always bind `ping -I <self-ip>` (or `rdexec <id>`) and inspect `tmsh show net arp`.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does changing `vlan cmp-hash` affect asymmetric CPU load on inline or multi-VLAN BIG-IP topologies?',
        a: 'DAG relies on `cmp-hash` (e.g., `src-ip`, `dst-ip`, or default L4) to pin both client-side and server-side legs to the same TMM core. If mismatched hashes send return server traffic to a different TMM, the receiving TMM must proxy packets internally across memory rings to the owning TMM, wasting CPU cycles.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Diagnose CMP Demotion and Compare TMM vs Mgmt Routing',
      objectives: [
        'Observe `cmp-enabled` transition from `yes` to `no` when introducing a `::` variable.',
        'Trace separate `net route` vs `sys management-route` lookups in TMOS.'
      ],
      steps: [
        'Create a lab iRule incrementing `set ::hit_test 1`, attach it to a test Virtual Server, and run `tmsh show ltm virtual <vs> field-fmt | grep cmp`.',
        'Observe `cmp-enabled no` and monitor `tmm0` in `tmsh show sys tmm-info` under synthetic load.',
        'Refactor to `table incr -subtable hits [IP::client_addr]`, reload, and verify `cmp-enabled yes` returns.'
      ]
    },
    references: [
      { label: 'F5 K14358 — Overview of Clustered Multiprocessing (CMP)', url: 'https://my.f5.com/manage/s/article/K14358' },
      { label: 'F5 K13030 — Forcing the mcpd process to reload configuration & TMM architecture', url: 'https://my.f5.com/manage/s/article/K13030' }
    ]
  });

  addTopic(catF5, subF5Adv, {
    id: 'svc-f5-ha-dsc-traffic-groups',
    title: 'F5 Device Service Clustering (DSC): Trust Domains, ConfigSync, Traffic Groups, Failover & Split-Brain Prevention',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['F5', 'DSC', 'ConfigSync', 'Traffic Group', 'Failover', 'HA', 'Split-Brain'],
    designBrief: 'Architect Active/Standby BIG-IP DSC clusters with redundant unicast Network Failover links, deterministic Traffic Group failover order, HA Groups/VLAN Failsafe, and strict ConfigSync ownership guardrails.',
    overview: 'BIG-IP High Availability uses **Device Service Clustering (DSC)** rather than legacy active-standby hardwired pairs. DSC separates **ConfigSync (`csyncd`)**, **State Mirroring**, and **Failover Heartbeats (`sod` / `haproxy`)** into distinct control channels and introduces **Traffic Groups** (`traffic-group-1`, `traffic-group-local-only`) so individual Virtual Addresses and SNAT Pools can fail over independently or stay locked as a cohesive unit. Misconfiguring unicast failover interfaces, leaving `auto-sync` unsafe, or neglecting VLAN/Gateway Failsafe triggers silent split-brain ARP collisions or stale ConfigSync overwrites.',
    keyConcepts: [
      {
        term: 'Device Trust Domain & `device-group` Types (`Sync-Failover` vs `Sync-Only`)',
        detail: '`Root` trust certificates authenticate cluster peers on TCP `4353` (`iQuery`/trust) and `443`. A **`Sync-Failover`** group synchronizes LTM/APM/ASM configs AND coordinates failover (`Active/Standby`, up to 8 members, typically 2 for deterministic campus/DC ADC); **`Sync-Only`** replicates shared WAF/DNS policies across independent pairs.'
      },
      {
        term: 'Traffic Groups & Floating vs Non-Floating Objects',
        detail: '`traffic-group-local-only` holds node-specific Self-IPs, management IPs, and device identity. **`traffic-group-1`** holds floating Self-IPs, Virtual Addresses, and SNAT pools, plus an assigned **MAC Masquerade** address so failover generates a fast Gratuitous ARP without requiring switches to wait on CAM aging if gratuitous ARP drops.'
      },
      {
        term: 'Network Failover Channels vs Redundant Heartbeat Paths',
        detail: 'Network failover sends UDP port `1026` heartbeats over configured unicast/multicast Self-IPs (never solely over a single management interface!). Best practice configures BOTH a dedicated direct HA Self-IP VLAN AND an out-of-band/transit Self-IP fallback (plus hardware failover cable on supported appliances) so rebooting one switch never triggers split-brain Active/Active!'
      },
      {
        term: 'HA Groups, Gateway Failsafe & `Force Offline` Safety',
        detail: '**HA Groups** calculate a health score across trunks, pools, and active clusters so a peer losing 50% of its uplink LACP ports yields `Active` cleanly. **VLAN Failsafe** fails over if zero traffic is observed on a critical VLAN within a timeout (`>= 10s` recommended to avoid false triggers on quiet maintenance VLANs).'
      }
    ],
    architectureDetails: [
      'Why Single-Path HA Heartbeat Causes Split-Brain Active/Active: If ONLY one HA Self-IP (`10.250.250.1/30`) carries failover heartbeats and that HA patchcord disconnects, BOTH BIG-IP peers stop hearing UDP `1026`, assume the peer died, and promote `traffic-group-1` simultaneously—causing violent MAC/GARP flapping on upstream ToRs! Pair two diverse unicast failover paths (HA VLAN + client/server transit Self-IP) before going live.',
      'Preconditions & Operational Risk Warning: Never push `ConfigSync` (`run cm config-sync to-group`) from the wrong peer after an asymmetrical out-of-band edit (`Changes Pending` conflict!). Always check `show cm sync-status` and `Timestamp` of the latest edit first—syncing from an older Standby box overwrites production Active configuration immediately!',
      'MAC Masquerade Caveat: Configuring a `mac-masquerade-address` per Traffic Group speeds failover, but NEVER assign the exact same MAC Masquerade address across two different HA clusters sharing an upstream L2 VLAN broadcast domain—identical VRRP-style MACs across clusters cause silent switch CAM corruption.',
      'Deterministic Rollback: Before editing HA failover objects or triggering ConfigSync, save a local UCS on BOTH peers (`tmsh save sys ucs /var/local/ucs/pre-ha-sync.ucs`), test failover on Standby (`force-offline` / `standby`), and if an unexpected Active promotion breaks routing, immediately execute `tmsh run sys failover offline` on the degraded unit so upstream switches converge cleanly back onto the healthy peer.'
    ],
    cliConfigs: [
      {
        title: 'DSC Unicast Failover, ConfigSync, Connection Mirroring & MAC Masquerade Setup',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` — Documentation-verified example)',
        code: `# 1. Bind ConfigSync & Mirroring to Dedicated High-Speed HA Self-IP
tmsh modify cm device /Common/bigip01.lab.local configsync-ip 10.250.250.1 \\
  mirror-ip 10.250.250.1 \\
  unicast-address { { effective-ip 10.250.250.1 effective-port 1026 } { effective-ip 10.10.20.11 effective-port 1026 } }

# 2. Configure MAC Masquerade on Floating Traffic Group (unique per HA cluster!)
tmsh modify cm traffic-group /Common/traffic-group-1 mac 02:12:34:56:78:01 auto-failback-enabled false

# 3. Deterministic Manual ConfigSync from Authoritative Active Unit ONLY
tmsh show cm sync-status
# Confirm "Changes Pending" source, then push:
tmsh run cm config-sync to-group DG-PROD-FAILOVER`
      },
      {
        title: 'Inspect DSC Cluster Trust, Failover State & Traffic-Group Ownership',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` Read-Only)',
        code: `tmsh show cm sync-status
tmsh show cm failover-status
tmsh show cm traffic-group
tmsh show sys ha-mirror
tmsh show net interface
grep -E "sod|Failover|mcpd" /var/log/ltm | tail -n 30`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `tmsh show cm sync-status` returns `Status: In Sync`, `tmsh show cm traffic-group` shows `traffic-group-1` `active` on `bigip01` and `standby` on `bigip02`, and `unicast-address` confirms two diverse failover paths.',
    comparisonTable: {
      title: 'BIG-IP DSC Control Channels & Failure Domains',
      headers: ['Channel', 'Default Port / Transport', 'Recommended Interface', 'Failure Impact if Misconfigured'],
      rows: [
        ['Failover Heartbeat (`sod`)', 'UDP `1026`', 'Dedicated HA Self-IP + Transit Self-IP fallback', 'Single-path loss triggers Split-Brain Active/Active'],
        ['ConfigSync (`csyncd`)', 'TCP `4353` / HTTPS', 'Dedicated HA Self-IP (never WAN/untrusted)', 'Config drift (`Changes Pending`) or accidental Standby overwrite'],
        ['State Mirroring', 'TCP `1028` / `1029`', 'Dedicated low-latency HA VLAN (`>=10G` on high CPS)', 'TMM CPU saturation or missed long-lived session recovery'],
        ['Trust / CMI', 'TCP `4353` / `443`', 'Mgmt or HA Self-IPs cleanly reachable', '`Disconnected` peer; cannot add/re-sync devices']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Both BIG-IP peers report `Active` for `traffic-group-1` after ToR switch maintenance, causing intermittent TLS resets',
        causes: [
          'Only one HA VLAN carried `unicast-address` failover traffic and that VLAN was shut down or pruned across ToRs during maintenance—causing Active/Active split-brain.'
        ],
        resolution: [
          'Immediately verify `tmsh show cm failover-status` and `tmsh show net trunk` on both peers; run `tmsh run sys failover standby` on the unintended peer to stop MAC flapping.',
          'Restore the HA VLAN and add a second `unicast-address` heartbeat via the production transit Self-IP subnet.'
        ]
      },
      {
        symptom: 'Executing `config-sync to-group` fails with `Sync Failed — Device certificate expired` or `Standalone Changes Pending`',
        causes: [
          'Internal DSC device trust certificates expired or NTP clock skew exceeded tolerance (`> 5 min`), OR both peers had independent local edits requiring manual authoritative push (`force-full-load-push`).'
        ],
        resolution: [
          'Check `date` / `ntpq -p` and `tmsh show sys crypto cert` on both units; renew device trust via `tmsh run cm trust-domain ...` if expired, then compare objects before running an authoritative sync.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why should `auto-failback` remain disabled on `traffic-group-1` in most production F5 Active/Standby deployments?',
        a: 'With `auto-failback` disabled (`auto-failback-enabled false`), once traffic shifts to a healthy Standby after an outage or flap on Unit 1, Unit 1 stays Standby after recovery rather than triggering a second unscheduled failback GARP/connection blip while engineers investigate root cause.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the operational danger of enabling `auto-sync` without strict change governance on a BIG-IP cluster?',
        a: 'If an engineer edits a Virtual Server on the Standby unit or both units simultaneously during an incident, `auto-sync` (or pushing from the wrong box) can immediately synchronize the incomplete/wrong configuration onto the Active unit and drop production VIPs. Enterprise teams keep manual `ConfigSync` controlled via CI/CD (`AS3`/`DO`) or explicit `Changes Pending` review.',
        difficulty: 'Principal'
      },
      {
        q: 'Why does F5 recommend at least two separate `unicast-address` entries for Network Failover instead of relying solely on `mgmt`?',
        a: 'The management port sits on the Linux host control plane and is often plugged into an out-of-band management switch that can reload or isolate independently of the TMM dataplane. Pairing a dedicated HA TMM Self-IP VLAN with a second dataplane Self-IP eliminates single-link split-brain risk.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Verify Two-Path DSC Failover & Prevent ConfigSync Overwrite',
      objectives: [
        'Inspect `traffic-group-1` ownership and verify dual `unicast-address` failover endpoints.',
        'Safely force Standby failover (`run sys failover standby`) and observe GARP / MAC Masquerade handoff.'
      ],
      steps: [
        'Run `tmsh show cm sync-status` and `tmsh show cm traffic-group` on both lab VE peers.',
        'Disable `auto-failback-enabled`, initiate `tmsh run sys failover standby` on the Active peer, and confirm `Active` transfers cleanly without reverting on its own.',
        'Inspect `/var/log/ltm` timestamps for `sod` transition messages.'
      ]
    },
    references: [
      { label: 'F5 K13946 — Troubleshooting ConfigSync and Device Service Clustering Issues', url: 'https://my.f5.com/manage/s/article/K13946' },
      { label: 'F5 K14135 — Defining Network Failover & Traffic Groups', url: 'https://my.f5.com/manage/s/article/K14135' }
    ]
  });

  addTopic(catF5, subF5Adv, {
    id: 'svc-f5-asm-awaf-bot-mitigation',
    title: 'F5 Advanced WAF (ASM) Architecture: Staging vs Enforcement, Entity Learning, DoS Profiles & False-Positive Promotion',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['F5', 'AWAF', 'ASM', 'WAF', 'OWASP', 'Bot Defense', 'DoS'],
    designBrief: 'Operate F5 Advanced WAF (bd/asm) safely in production using Transparent -> Blocking transitions, Staging timers, Attack Signature sets, Bot Defense profiles, and controlled policy-diff rollouts.',
    overview: 'Unlike stateless network ACLs, **F5 Advanced WAF (ASM)** runs an external proxy inspection engine (`bd` process communicating with `tmm` via internal IPC) enforcing HTTP RFC compliance, file types, URL/parameter entities, Attack Signatures, and L7 Behavioral DoS. Deploying a WAF straight into Blocking mode without signature staging or explicit entity tuning instantly breaks legitimate ERP, JSON API, and SSO SAML payloads (`HTTP 400/Support ID`). Senior engineers manage policy lifecycle systematically via **Staging**, **Policy Builder Learning**, **Signature Sets**, and surgical exception scoping.',
    keyConcepts: [
      {
        term: 'Enforcement Mode (`Transparent` vs `Blocking`) & Signature Staging',
        detail: 'Global **Transparent** logs violations with a unique **Support ID** without dropping traffic. Even when switching the policy to **Blocking**, newly introduced Attack Signatures or entities stay in **Staging** for a defined window (e.g., 7 days) so false positives surface in logs before enforcement begins (`Enforce Ready` -> `Enforce`).'
      },
      {
        term: 'TMM -> `bd` Process Pipeline & Memory Pressure',
        detail: '`tmm` parses L4/TLS first and passes HTTP streams via shared-memory IPC to the ASM **`bd` daemon**. Large file uploads, unexcluded binary blobs, or runaway Policy Builder learning queues spike `bd` memory or trigger ASM bypass-on-overload if `long_request_buffer_size` / memory limits exhaust.'
      },
      {
        term: 'Surgical False-Positive Tuning (Entity vs Signature Disable)',
        detail: 'Never disable a SQLi/XSS Attack Signature globally across an entire application just because one Base64 SAML assertion or free-text field triggers it! Override the signature strictly on the specific **Parameter** (`SAMLResponse`) or **URL** (`/api/v1/export`) to keep OWASP protection intact everywhere else.'
      },
      {
        term: 'Behavioral L7 DoS & Bot Defense Signatures',
        detail: 'WAF DoS profiles distinguish volumetric L3/L4 floods from **L7 Heavy-URL / Stress-based DoS** (slowloris, expensive `/search` queries) by tracking TPS per client IP/TLS fingerprint/device-ID and selectively issuing JavaScript challenges or rate-limiting bots.'
      }
    ],
    architectureDetails: [
      'JSON / REST API Schema Parsing (`Content Profiles`): Standard HTML form parsing misinterprets nested JSON strings containing quotes or SQL keywords (`SELECT ...`) as XSS/SQLi attacks. Attach a **JSON Content Profile** (or OpenAPI/Swagger spec import) to API URLs so ASM parses keys/values structurally instead of treating the entire JSON body as raw text.',
      'Preconditions & Operational Risk Warning: Never toggle a production ASM policy from `Transparent` to `Blocking` without reviewing the **Staging Ready** queue, verifying Support ID pages do not leak internal server names, and confirming **Policy Sync** (`Sync-Failover` / `Sync-Only`) completes cleanly before failing over HA nodes (`asm` policies are synced inside DSC/ASM sync groups!).',
      'ASM CPU/Memory Bypass (`bypass upon bd failure`): By default in fail-open configurations, if `bd` restarts or crashes under memory exhaustion, TMM temporarily passes traffic uninspected to preserve availability—audit `/var/log/asm` and `tmsh show sys memory` for `bd` restarts.',
      'Deterministic Rollback: Export an **XML/JSON Policy Snapshot** (`Export Policy`) before applying signature updates or switching to `Blocking`. If a release triggers mass Support ID blocks, switch Enforcement Mode immediately back to `Transparent` (`tmsh modify asm policy ... enforcement-mode transparent` + `apply`) or re-import the baseline snapshot without deleting the Virtual Server.'
    ],
    cliConfigs: [
      {
        title: 'Inspect ASM Policy State, `bd` Health & Toggle Transparent/Blocking Rollback',
        platform: 'F5 BIG-IP AWAF/ASM 17.x (`tmsh` & Bash — Example / Requires device test)',
        code: `# 1. Verify ASM daemon (bd / policy_builder) health and active policies
bigstart status asm bd
tmsh list asm policy /Common/pol_erp_waf enforcement-mode active
tmsh show asm statistics

# 2. Check recent ASM violation triggers & bd memory ceiling warnings
grep -E "bd|oom|bypass|exceeded" /var/log/asm | tail -n 25

# 3. Emergency Safe Fallback (Switch Blocking -> Transparent & Apply Policy)
tmsh modify asm policy /Common/pol_erp_waf enforcement-mode transparent
tmsh publish asm policy /Common/pol_erp_waf`
      },
      {
        title: 'Export Clean ASM Policy Baseline & Audit Virtual Server Attachment',
        platform: 'F5 BIG-IP AWAF/ASM 17.x (`tmsh`)',
        code: `tmsh show ltm virtual /Common/vs_erp_443 policies
tmsh list ltm policy /Common/asm_auto_l7_policy__vs_erp_443
# Export ASM policy snapshot via tmsh prior to Signature Set update:
tmsh save asm policy /Common/pol_erp_waf xml-file /var/tmp/pol_erp_waf_prechg.xml`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `bigstart status asm bd` reports `run` on all blades, newly staged signatures accumulate hit telemetry in `Transparent` without generating `Support ID` blocks, and scoped parameter exceptions clear SAML/JSON false positives while retaining global SQLi enforcement.',
    comparisonTable: {
      title: 'F5 AWAF False-Positive Remediation Tradeoffs',
      headers: ['Remediation Scope', 'Security Impact', 'Operational Effort', 'Recommended Use Case'],
      rows: [
        ['Global Signature Disable', 'High risk — blinds WAF app-wide', 'Minimal (1 click)', 'Avoid in production except confirmed broken vendor rule'],
        ['URL-Level Signature Exception', 'Medium — leaves all parameters on that path uninspected for rule', 'Low', 'Legacy CMS admin endpoint requiring raw HTML posts'],
        ['Parameter + Signature Override', 'Low risk — disables rule on 1 field (`SAMLResponse`) only', 'Moderate', 'Enterprise standard for SSO tokens, JSON fields & search boxes'],
        ['OpenAPI / JSON Schema Import', 'Optimal — enforces exact types/lengths on REST APIs', 'High initial setup', 'Modern microservices & mobile API gateways']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Users hit an `F5 Request Rejected — Support ID: 1492019283` block right after IdP SAML SSO redirect',
        causes: [
          'The `SAMLResponse` HTTP POST parameter contains Base64 characters (`+`, `/`, `=`) or embedded XML tokens matching a newly enforced XSS/Command-Execution signature.'
        ],
        resolution: [
          'Search ASM Event Logs by `Support ID 1492019283` to identify the exact violating parameter (`SAMLResponse`) and Signature ID.',
          'Exempt ONLY that Signature ID on the explicit `SAMLResponse` parameter (never globally across the policy) and apply policy.'
        ]
      },
      {
        symptom: 'Large 50 MB CSV upload stalls with `HTTP 502` while small GET/POST requests through AWAF work normally',
        causes: [
          'Request length exceeded `Maximum Request Length` in ASM HTTP Protocol Compliance or `long_request_buffer_size` forced `bd` buffering timeout.'
        ],
        resolution: [
          'Inspect ASM Event Logs for `Request length exceeds defined buffer size` and `/var/log/asm`.',
          'Bypass ASM scanning strictly for verified authenticated `/upload` binary paths via Local Traffic Policy (`ASM disable` action) or raise tuned buffer ceilings cleanly.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why must a Security Engineer never disable an Attack Signature globally to fix a single false positive in F5 AWAF?',
        a: 'Global disablement removes that signature across every URL, header, and parameter in the application—exposing login forms or query strings to real exploits. Instead, trace the exact `Support ID`, identify the offending parameter or URL (such as `SAMLResponse` or a JSON payload), and suppress that specific signature strictly on that entity.',
        difficulty: 'Senior'
      },
      {
        q: 'Explain the architectural difference between `tmm` and `bd` in BIG-IP AWAF and what happens if `bd` crashes.',
        a: '`tmm` terminates TCP and TLS in real time and forwards parsed HTTP buffers over IPC to the `bd` daemon, which executes ASM signatures and schema checks. If `bd` crashes or hits memory limits, BIG-IP logs the event in `/var/log/asm` and—depending on bypass system variables—temporarily fails open (bypassing WAF checks to keep the site up) while `bigd`/`sod` restarts `bd`.',
        difficulty: 'Principal'
      },
      {
        q: 'How does F5 AWAF Signature Staging protect production applications during automated Threat Campaign or Attack Signature updates?',
        a: 'Updated signatures enter Staging automatically rather than immediate Blocking. During the staging period (e.g., 7 days), any matches log violations (`Staging`) for engineer review and entity exception tuning without dropping live user sessions until promoted to Enforced.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Scoped Support ID Exception vs Global Signature Disable',
      objectives: [
        'Use a Support ID event log entry to pinpoint an exact violating parameter and signature.',
        'Apply a parameter-scoped signature override and validate via staged -> enforced workflow.'
      ],
      steps: [
        'Send a synthetic POST containing `SAMLResponse=PD94bWw+PHNjcmlwdD4=` to a lab Virtual Server protected in `Transparent` mode.',
        'Retrieve the generated `Support ID` in ASM Event Logs and note the exact Parameter name + Signature ID.',
        'Disable that Signature ID strictly on Parameter `SAMLResponse` (keeping global enforcement active), test Blocking mode, and confirm normal fields still block `<script>` XSS.'
      ]
    },
    references: [
      { label: 'F5 K14800 — Configuring Attack Signature Staging in BIG-IP ASM/AWAF', url: 'https://my.f5.com/manage/s/article/K14800' },
      { label: 'F5 TechDocs 17.5 — BIG-IP ASM / Advanced WAF Attack Mitigation & DoS', url: 'https://techdocs.f5.com/en-us/bigip-17-5-0/big-ip-asm-implementations/preventing-dos-attacks-on-applications.html' }
    ]
  });

  addTopic(catF5, subF5Adv, {
    id: 'svc-f5-apm-saml-oauth-sso',
    title: 'F5 BIG-IP APM Architecture: VPE Per-Session/Per-Request Policies, SAML 2.0/OIDC Federation & Session Exhaustion',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['F5', 'APM', 'SAML', 'OAuth', 'OIDC', 'VPE', 'Zero Trust', 'VPN'],
    designBrief: 'Build SAML 2.0 and OIDC Access Policy Manager (APM) flows in Visual Policy Editor (VPE), isolate Per-Session vs Per-Request authentication, and diagnose MRHSession cookie loops and CCU license exhaustion.',
    overview: '**BIG-IP Access Policy Manager (APM)** acts as an inline identity-aware proxy handling SAML 2.0 Service Provider (SP) / IdP federation, OAuth 2.0 / OIDC JWT validation, Kerberos Constrained Delegation (KCD) SSO to legacy IIS/ERP apps, and BIG-IP Edge Client Network Access VPNs. Understanding APM’s **`apmd` / `tmm` session table architecture**, **`MRHSession`** cookie lifecycle, and **Connectivity/Access license (`CCU`)** exhaustion limits prevents catastrophic SSO outage loops during corporate morning login storms.',
    keyConcepts: [
      {
        term: 'Visual Policy Editor (VPE): Per-Session vs Per-Request Policy',
        detail: '**Per-Session Policies** execute once at `/my.policy`, issuing the **`MRHSession`** + `LastMRH_Session` cookies stored in TMM memory (`Inactivity` / `Max Session` timeouts). **Per-Request Policies** evaluate every HTTP request afterward (e.g., step-up MFA on `/admin`, dynamic JWT validation, or API URL access checks) without tearing down the main session.'
      },
      {
        term: 'SAML 2.0 SP -> IdP (Entra ID / Okta) Flow & Skew Pitfalls',
        detail: 'Unauthenticated user hits VIP -> APM (`SAML Auth` agent) redirects (`HTTP 302`) to Entra ID/Okta -> user authenticates -> IdP POSTs signed XML `SAMLResponse` to `/saml/sp/profile/post/acs` -> APM verifies X.509 signature, `Audience` URI, `RelayState`, and timestamps (`NotBefore` / `NotOnOrAfter`), creating the APM session.'
      },
      {
        term: 'Access (`Access Sessions`) vs CCU (`Connectivity Users`) Licensing',
        detail: 'Every browser landing at `/my.policy` consumes an **Access Session** (even before completing login!). VPN (`Network Access`) and Webtop portal tunnels ALSO consume **CCU (Concurrent User)** licenses (`tmsh show apm license`). Unauthenticated bots or health checks hitting `/my.policy` without a static-asset bypass can exhaust Access Sessions in minutes!'
      },
      {
        term: 'SSO Translation: SAML/OIDC -> Legacy Kerberos (KCD) / Header Injection',
        detail: 'APM excels at bridging modern Phishing-Resistant MFA (Entra ID FIDO2) in front of 15-year-old internal apps: APM validates the external SAML/OIDC token and transparently injects a **Kerberos ticket (KCD)** or signed HTTP header (`X-Authenticated-User`) toward backend servers—never exposing AD directly to the DMZ.'
      }
    ],
    architectureDetails: [
      'Why Unauthenticated Health Probes & Scanners Exhaust APM Access Sessions: If a synthetic monitor or bot hits `https://app.corp.example/` repeatedly without storing the `MRHSession` cookie, APM redirects each stateless GET to `/my.policy` and allocates a brand-new `In-Progress` session (`5 min` timeout default), rapidly consuming thousands of Access license slots! Terminate monitoring on a dedicated non-APM health path or disable APM inside an iRule (`ACCESS::disable`) for `/healthz`.',
      'Preconditions & Operational Risk Warning: Never push an APM SAML SP metadata change or update an external IdP signing certificate on a single-slot override without leaving the **previous IdP cert active during overlap** (`Verify Signature` multiple certs or timed cutover). Also ensure NTP clock drift across BIG-IP HA peers and Entra/Okta stays under `< 60 seconds`, or SAML `NotBefore` validation fails intermittently across HA failover.',
      'Domain Cookie Scope (`SSO Domains`): For seamless SSO across `app1.corp.example` and `app2.corp.example`, configure **Multi-Domain SSO** (`Domain Cookie` mode) cleanly; mismatched cookie domain attributes trigger infinite `/my.policy` <-> `/saml/sp/...` redirect loops.',
      'Deterministic Rollback: Export VPE Access Profiles (`ng-export` / `tmsh save sys config` / Archive `.ucs`) before revising VPE branches or SAML IdP connectors. To revert a broken SAML change immediately without interrupting other VIPs, detach the newly edited Access Profile and re-attach the prior known-good Access Profile via `tmsh modify ltm virtual <vs> profiles replace-all-with { ... }`.'
    ],
    cliConfigs: [
      {
        title: 'Inspect APM Session Counts, CCU License Usage & SAML Assertion Failures',
        platform: 'F5 BIG-IP APM 17.x (`tmsh` & `sessiondump` — Diagnostic)',
        code: `# 1. Check active Access & Connectivity (CCU) license exhaustion
tmsh show apm license
tmsh show apm access-info all

# 2. Query active sessions or inspect a user's session variables cleanly
sessiondump -allkeys | grep -E "session\.logon\.last\.username|session\.saml" | head -n 40
# Terminate a stuck user session by SID:
# sessiondump -delete <8_hex_sid>

# 3. Verify NTP clock alignment (critical for SAML NotBefore/NotOnOrAfter!) & APM logs
ntpq -p
grep -E "SAML|apmd|Access|license" /var/log/apm | tail -n 35`
      },
      {
        title: 'iRule Bypassing APM License Allocation on `/healthz` Synthetic Probes',
        platform: 'F5 BIG-IP APM 17.x (iRule Example — Documentation verified)',
        code: `# Prevent L4/L7 monitors from allocating phantom In-Progress APM sessions
when HTTP_REQUEST {
  if { [HTTP::path] eq "/healthz" } {
    ACCESS::disable
    pool /Common/pool_app_health
  }
}`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `tmsh show apm license` displays `total access sessions` and `current connectivity users` well under platform cap (`< 70%`), `ntpq -p` shows `< 10ms` offset against strata-1/2 NTP, and `sessiondump` verifies `session.saml.last.nameID` populated without `/my.policy` redirect loops.',
    comparisonTable: {
      title: 'F5 APM Policy & Protocol Patterns Compared',
      headers: ['Pattern', 'Executed When', 'State Consumed', 'Typical Use Case'],
      rows: [
        ['Per-Session Policy (VPE)', 'Once at initial unauthenticated access', 'Allocates TMM APM session (`MRHSession`)', 'SAML/OIDC login, AD group mapping, Endpoint Check, VPN tunnel'],
        ['Per-Request Policy', 'Every HTTP request inside existing session', 'Zero new Access Session (uses subroutine checks)', 'Step-up MFA on `/wire-transfer`, API path RBAC, URL categorization'],
        ['OAuth / OIDC Resource Server', 'Per API bearer token (cached)', 'Minimal JWT cache in TMM', 'Protecting REST/gRPC APIs with Entra/Okta JWT signature validation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All users receive `Access Policy Evaluation is already in progress` or infinite redirects between Entra ID and BIG-IP `/saml/sp/profile/post/acs`',
        causes: [
          'Clock skew between BIG-IP and IdP exceeded SAML assertion `NotBefore` tolerance, OR IdP rotated its SAML signing certificate without uploading the new public cert to BIG-IP `SAML IdP Connector`, OR a reverse proxy/CDN stripped the `MRHSession` cookie (`SameSite` / `HttpOnly` / domain mismatch).'
        ],
        resolution: [
          'Run `grep SAML /var/log/apm` (with APM debug logging temporarily enabled during maintenance) to spot `Signature verification failed` or `Assertion not yet valid`.',
          'Check `ntpq -p` and verify the `MRHSession` `Set-Cookie` header survives any upstream CDN/WAF.'
        ]
      },
      {
        symptom: 'Morning shift users see `Maximum number of concurrent access sessions reached` (`ERR_ACCESS_POLICY`) while active VPN user count looks normal',
        causes: [
          'Public health checks, monitoring bots, or browser pre-fetch tabs created thousands of stuck `In-Progress` sessions (which sit in memory for 300s default before expiring) because `/healthz` or static favicon paths were not bypassed via `ACCESS::disable`.'
        ],
        resolution: [
          'Check `tmsh show apm license` (`current active sessions` vs `current active access sessions`), isolate phantom sources via `/var/log/apm`, and apply `ACCESS::disable` in an iRule or `Static Host`/HTTP path check for `/healthz` and unauthenticated bots.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why can synthetic health checks hitting a SAML-protected BIG-IP VIP bring down employee logins during peak hours?',
        a: 'Every stateless HTTP GET without a valid `MRHSession` cookie enters APM VPE and allocates an **Access Session** (`In-Progress` until timeout, default 5 minutes). Thousands of unauthenticated probes or API bots consume the appliance’s Access Session license pool (`tmsh show apm license`) even though none of them ever complete SAML login. Exempt `/healthz` with `ACCESS::disable` or a LTM-only VIP.',
        difficulty: 'Principal'
      },
      {
        q: 'When would you choose an APM Per-Request Policy over expanding the main VPE Per-Session Policy?',
        a: 'Per-Session Policies run once at login; they cannot pause mid-session when an already authenticated user tries to access a sensitive `/admin/wire` path 2 hours later. Per-Request Policies inspect every request and can invoke Step-Up MFA or dynamic API authorization without invalidating the main session.',
        difficulty: 'Senior'
      },
      {
        q: 'What are the 3 most common root causes when SAML 2.0 authentication works against Entra ID on BIG-IP Unit 1 but fails right after HA failover to Unit 2?',
        a: '(1) Clock skew (`ntpq -p`) on Unit 2 breaking `NotBefore`/`NotOnOrAfter` checks, (2) asymmetric ConfigSync where Unit 2 lacked the updated IdP certificate or SP key, or (3) Unit 2 lacking outbound DNS/CRL/OCSP reachability from TMM Self-IP.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Debug SAML Assertion Verification & Protect APM License Pool',
      objectives: [
        'Inspect `tmsh show apm license` and identify `In-Progress` session churn.',
        'Trace a simulated SAML verification error in `/var/log/apm` and isolate `/healthz` via `ACCESS::disable`.'
      ],
      steps: [
        'Poll a test APM VIP 20 times via `curl -I` without cookies and observe `tmsh show apm license` increment `active sessions`.',
        'Attach the `ACCESS::disable` iRule for `/healthz`, re-run the `curl` probes against `/healthz`, and verify `0` new APM sessions allocate.',
        'Inspect `sessiondump -allkeys` for a logged-in session to confirm extracted SAML attributes.'
      ]
    },
    references: [
      { label: 'F5 K15072 — Debugging SAML Issues in BIG-IP APM (/var/log/apm)', url: 'https://my.f5.com/manage/s/article/K15072' },
      { label: 'F5 K13267 — Understanding BIG-IP APM Access vs CCU Licenses', url: 'https://my.f5.com/manage/s/article/K13267' }
    ]
  });

  addTopic(catF5, subF5Adv, {
    id: 'svc-f5-as3-do-declarative-cicd',
    title: 'F5 Automation Toolchain: Declarative AS3, Declarative Onboarding (DO), Telemetry Streaming (TS) & Idempotent GitOps',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['F5', 'AS3', 'Declarative Onboarding', 'Telemetry Streaming', 'iControl REST', 'GitOps'],
    designBrief: 'Replace imperative tmsh/iControl REST scripts with declarative F5 Automation Toolchain (DO for platform L1–L3/HA, AS3 per-tenant App Services, TS for metrics/logs) and enforce safe GitOps diffing and tenant isolation.',
    overview: 'Imperative `tmsh` or raw `/mgmt/tm/ltm/...` REST scripts break silently on retries (`already exists`, partial edits leaving orphaned pools/profiles behind). The **F5 Automation Toolchain** solves this via declarative JSON schemas running as iControl LX extensions inside `restnoded`/`restjavad`: **Declarative Onboarding (DO)** configures DNS/NTP/VLANs/Self-IPs/DSC HA, **Application Services 3 Extension (AS3)** atomically deploys/deletes isolated application Tenants (`Partition`), and **Telemetry Streaming (TS)** pushes high-volume JSON metrics/ASM/LTM logs to Splunk, Prometheus, or Datadog.',
    keyConcepts: [
      {
        term: 'Declarative Onboarding (DO) vs AS3 Scope Separation',
        detail: '**DO** (`/mgmt/shared/declarative-onboarding`) owns global/infrastructure objects (hostname, licensing, VLANs, Self-IPs, routes, DSC cluster trust). **AS3** (`/mgmt/shared/appsvcs/declare`) owns L4–L7 Virtual Servers, Pools, Profiles, WAF policies, and iRules grouped strictly into AS3 **`Tenant` partitions**—never manage `/Common` shared infrastructure with AS3 deletes!'
      },
      {
        term: 'AS3 Per-Tenant Idempotency & Atomic Rollback',
        detail: 'POSTing a single-tenant AS3 declaration (`?async=true` or targeting `/declare/<TenantName>`) computes the full delta and deletes any unmanaged VIPs/pools inside THAT `Tenant`—automatically rolling back the entire tenant transaction if a referenced SSL cert or monitor fails validation!'
      },
      {
        term: 'Target `/Common/Shared` Reference Trap (`use` vs `bigip`)',
        detail: 'Never place app VIPs directly in `/Common` via AS3 if manual VIPs also live there (`AS3` owns the partition it declares!). Reference pre-existing `/Common` certs or pools via `{"bigip": "/Common/my_cert"}` pointers while keeping AS3 resources isolated per app tenant (`/Tenant_Payments`).'
      },
      {
        term: 'Telemetry Streaming (TS) Consumers & Poll vs Push',
        detail: '**TS** (`/mgmt/shared/telemetry/declare`) pairs declarative **Pull Consumers** (Prometheus `/metrics` scrape endpoint) with high-speed **Request Logging / HSL Push Consumers** (Splunk HEC, Azure Monitor, OpenTelemetry/ELK) cleanly without custom `syslog-ng` hacks.'
      }
    ],
    architectureDetails: [
      'Memory Sizing for `restjavad` & `restnoded` (`provision.extramb`): Both AS3 and DO run inside Java/Node control-plane daemons (`restjavad`, `restnoded`). On appliances loaded with 20+ AS3 tenants or large WAF declarations, default host memory triggers `HTTP 502` timeouts or `restjavad` restarts—raise `sys db provision.extramb` (e.g., `1024` or `2048` on multi-GB hosts) during maintenance windows before scaling AS3 pipelines.',
      'Preconditions & Operational Risk Warning: Never POST a full multi-tenant AS3 declaration omitting an existing AS3 tenant (that immediately **DELETES** the omitted tenant!). Always deploy per-tenant endpoints (`/mgmt/shared/appsvcs/declare/Tenant_Payments`), check `dryRun` / `?controls.trace=true` or `show=expanded` in CI, and NEVER declare `/Common` as an AS3 tenant alongside imperative `/Common` VIPs.',
      'HA Peer AS3 Synchronization Behavior: Posting AS3 to the Active BIG-IP updates `mcpd` inside that Tenant and optionally triggers ConfigSync (`syncToGroup`), or CI/CD deploys deterministically to the Active device and triggers `config-sync` explicitly so `Standby` stays aligned.',
      'Deterministic Rollback: AS3 retains previous declaration epochs (`/mgmt/shared/appsvcs/declare?age=1` or Git commit history). To roll back a failed application deployment, simply POST the previous verified Git JSON file (`Tenant_Payments.json`) to `/mgmt/shared/appsvcs/declare/Tenant_Payments`—AS3 atomically removes newly added objects and restores prior pool/profile bindings.'
    ],
    cliConfigs: [
      {
        title: 'AS3 Declarative Tenant Declaration (HTTPS Virtual Server + Pool + HTTP Monitor)',
        platform: 'F5 AS3 v3.50+ JSON Schema (`/mgmt/shared/appsvcs/declare/Tenant_Orders`)',
        code: `{
  "class": "AS3",
  "action": "deploy",
  "persist": true,
  "declaration": {
    "class": "ADC",
    "schemaVersion": "3.50.0",
    "id": "gitops-sha-9f412a",
    "Tenant_Orders": {
      "class": "Tenant",
      "App_Orders_API": {
        "class": "Application",
        "vs_orders_443": {
          "class": "Service_HTTPS",
          "virtualAddresses": ["198.51.100.80"],
          "pool": "pool_orders_8443",
          "serverTLS": { "bigip": "/Common/clientssl_orders_prod" },
          "snat": "self",
          "profileTCP": { "ingress": "wan", "egress": "lan" }
        },
        "pool_orders_8443": {
          "class": "Pool",
          "monitors": [{ "bigip": "/Common/https_head_200" }],
          "members": [{ "servicePort": 8443, "serverAddresses": ["10.20.30.11", "10.20.30.12"] }]
        }
      }
    }
  }
}`
      },
      {
        title: 'Validate Installed AS3/DO Versions & Run Safe Idempotent Tenant Check',
        platform: 'curl / Bash against F5 iControl REST API (Lab / Synthetic Target)',
        code: `# 1. Query AS3 & DO extension readiness + memory ceiling on BIG-IP
curl -sk -u admin:<vault_token> https://192.0.2.10/mgmt/shared/appsvcs/info | jq '{version, release, schemaCurrent}'
curl -sk -u admin:<vault_token> https://192.0.2.10/mgmt/shared/declarative-onboarding/info

# 2. Fetch current live Tenant declaration (export baseline before CI deploy)
curl -sk -u admin:<vault_token> https://192.0.2.10/mgmt/shared/appsvcs/declare/Tenant_Orders > Tenant_Orders_backup.json

# 3. Check BIG-IP restjavad / restnoded health if AS3 returns 502/504
# tmsh list sys db provision.extramb
# bigstart status restjavad restnoded`
      }
    ],
    expected: 'Simulated evidence (Example CI response): `POST /mgmt/shared/appsvcs/declare/Tenant_Orders` returns `200 OK` (`code: 200`, `message: "success"`, `tenant: "Tenant_Orders"`), creating `/Tenant_Orders/App_Orders_API/vs_orders_443` atomically without touching `/Common` or other tenants.',
    comparisonTable: {
      title: 'F5 Automation Mechanisms Compared',
      headers: ['Method', 'Idempotency', 'Rollback Granularity', 'Best Fit'],
      rows: [
        ['Raw `tmsh` via SSH', 'Low (imperative line-by-line)', 'Manual `no` or full UCS', 'Interactive emergency triage only'],
        ['Imperative iControl REST', 'Low (manual GET->PATCH->POST)', 'Complex custom Python error handling', 'Ad-hoc queries (`show` telemetry)'],
        ['Declarative Onboarding (DO)', 'High (full platform baseline)', 'Re-POST prior DO JSON', 'Day-0/Day-1 VLAN, Self-IP, NTP, DSC HA cluster bootstrap'],
        ['AS3 (Per-Tenant Partition)', 'High (atomic schema validation)', 'Re-POST prior Tenant JSON', 'CI/CD L4–L7 Virtual Servers, WAF, Pools & SSL profiles']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CI/CD pipeline fails with `HTTP 502 Bad Gateway` or `restjavad timeout` when deploying an AS3 declaration',
        causes: [
          'Control-plane `restjavad` ran out of Java heap memory (`provision.extramb` too small) OR declaration posted synchronously without `?async=true` on a large 500-VIP config.'
        ],
        resolution: [
          'Inspect `/var/log/restjavad.0.log` and `tmsh show sys db provision.extramb`.',
          'Increase `provision.extramb` during a maintenance window, use `?async=true` polling `/mgmt/shared/appsvcs/task/<id>`, and split declarations per `Tenant` (`/declare/<Tenant>`).'
        ]
      },
      {
        symptom: 'Deploying `Tenant_B` accidentally deleted `Tenant_A` Virtual Servers in production',
        causes: [
          'The pipeline POSTed a root AS3 payload to `/mgmt/shared/appsvcs/declare` containing ONLY `Tenant_B` (without `Tenant_A`), instructing AS3 to remove unlisted AS3-managed tenants!'
        ],
        resolution: [
          'Immediately re-POST the Git backup containing `Tenant_A` (or target `/mgmt/shared/appsvcs/declare/Tenant_A`).',
          'Update CI scripts to ALWAYS post strictly to per-tenant endpoints (`/mgmt/shared/appsvcs/declare/<TenantName>`).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why should an enterprise CI/CD pipeline ALWAYS target `/mgmt/shared/appsvcs/declare/<Tenant>` instead of the root `/declare` endpoint?',
        a: 'Root `/declare` treats the posted JSON as the complete desired state for ALL AS3-managed tenants on the BIG-IP: omitting a tenant deletes it! Targeting `/declare/<Tenant>` isolates changes, prevents cross-team deletions, shrinks payload size, and lowers `restjavad`/`mcpd` lock duration.',
        difficulty: 'Principal'
      },
      {
        q: 'What happens if an AS3 declaration references a `/Common/missing_cert` SSL profile midway through deploying 10 objects?',
        a: 'AS3 validates schema and `mcpd` transaction integrity atomically inside the tenant transaction: the invalid certificate reference causes the entire Tenant declaration to fail cleanly (`422 Unprocessable Entity` / rolled back), leaving the prior working Virtual Server configuration intact.',
        difficulty: 'Senior'
      },
      {
        q: 'How do Declarative Onboarding (DO) and AS3 divide configuration responsibility on an HA BIG-IP pair?',
        a: 'DO bootstraps and manages device-level infrastructure (hostname, DNS, NTP, VLANs, Self-IPs, routes, DSC trust & failover), whereas AS3 manages tenant-scoped application delivery objects (Virtual Servers, Pools, Monitors, iRules, WAF policies).',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Atomic Per-Tenant AS3 Deployment & Intentional Rollback Test',
      objectives: [
        'Validate AS3 schema error handling when referencing an invalid monitor.',
        'Prove per-tenant endpoint isolation preserves other AS3 tenants.'
      ],
      steps: [
        'Deploy `Tenant_Alpha` and `Tenant_Beta` via separate `/mgmt/shared/appsvcs/declare/<Tenant>` calls.',
        'Modify `Tenant_Alpha.json` to reference a non-existent `/Common/missing_mon` monitor, POST to `/declare/Tenant_Alpha`, and observe transactional failure with zero impact to `Tenant_Alpha` live state or `Tenant_Beta`.',
        'Fix the monitor, POST cleanly, then revert to commit 1 and verify removal of test members.'
      ]
    },
    references: [
      { label: 'F5 CloudDocs — Application Services 3 Extension (AS3) User Guide', url: 'https://clouddocs.f5.com/products/extensions/f5-appsvcs-extension/latest/' },
      { label: 'F5 CloudDocs — Declarative Onboarding (DO) Overview', url: 'https://clouddocs.f5.com/products/extensions/f5-declarative-onboarding/latest/' }
    ]
  });

  addTopic(catF5, subF5Adv, {
    id: 'svc-f5-ltm-persistence-monitors-deep',
    title: 'F5 LTM Health Monitors (ECV/Inband/EAV), Persistence Engines (Cookie Encrypt/UIE) & Mirroring Tradeoffs',
    level: 'Senior',
    studyTime: '2.5h',
    reviewDate: '2026-12-18',
    tags: ['F5', 'LTM', 'Health Monitors', 'Persistence', 'Mirroring', 'UIE', 'ECV'],
    designBrief: 'Eliminate false-positive pool flaps via strict HTTP ECV Send/Receive/Reverse strings, choose secure encrypted cookie persistence vs memory-heavy Universal Persistence (UIE), and size Connection/Persistence Mirroring safely.',
    overview: 'Default `tcp` or generic `http` health monitors only prove a backend TCP port is listening—allowing F5 to keep routing customers to an Apache worker returning `HTTP 500 Maintenance` or an exhausted database pool! Conversely, overly aggressive `1s/3s` EAV shell scripts or `Connection Mirroring` enabled on high-churn HTTP Virtual Servers silently exhaust `bigd` or HA-link CPU. Mastering **ECV (`Send` / `Receive` / `Receive Disable`)**, **Persistence precedence**, and **Mirroring boundaries** stabilizes production ADCs.',
    keyConcepts: [
      {
        term: 'ECV (`Send`/`Receive`/`Receive Disable`) vs Passive `Inband` vs `EAV`',
        detail: 'Always specify **`HTTP/1.1`** + **`Host:`** + `\r\n\r\n` in custom HTTP Send strings and a strict `Receive String` (`200 OK|HEALTHY`)! Setting **`Receive Disable String`** (`DRAINING`) enables graceful server-initiated draining (drops to `Forced Offline`/`Disabled` for new connections while active sessions drain). Avoid external bash/curl **`EAV` monitors** at scale because spawning OS sub-processes forks Linux CPU heavily inside `bigd`.'
      },
      {
        term: '`Timeout = 3 * Interval + 1` & Pool `min-active-members`',
        detail: 'Always obey **`Timeout >= 3 * Interval + 1`** (e.g., `interval 5`, `timeout 16`) so one transient packet drop does not flap a node down. Pair with **`Action On Service Down: Reject` or `Reselect`** cleanly (note: default `None` leaves established TCP flows bound to a dead pool member until timeout!).'
      },
      {
        term: 'Stateless Cookie Insert/Encrypt vs State-Table Persistence (`source_addr`, `UIE`)',
        detail: '**Cookie Insert (`HTTP Cookie`)** stores persistence on the client browser (zero TMM RAM, works across HA failover cleanly—enable **Cookie Encryption** so internal backend IPs/ports are not leaked!). **Source Address** & **Universal Persistence (`UIE` via iRule `persist uie`)** allocate memory entries in TMM’s persistence table and require **Persistence Mirroring** to survive Active->Standby failover.'
      },
      {
        term: 'Connection Mirroring vs Persistence Mirroring Impact',
        detail: 'Do **NOT** enable `Connection Mirroring` on short-lived stateless HTTP/HTTPS VIPs! Mirroring every short-lived TCP state packet (`SYN/FIN/ACK`) over the HA link doubles CPU/network overhead for zero user benefit (browsers retry HTTP automatically). Reserve Connection Mirroring strictly for long-lived non-retryable stateful TCP protocols (e.g., persistent mainframes, legacy SAP/DB sockets).'
      }
    ],
    architectureDetails: [
      'Why HTTP/1.1 Monitors Fail Without `Connection: Close`: On BIG-IP `tmsh` monitor `Send` strings (`GET /healthz HTTP/1.1\\r\\nHost: app.corp.example\\r\\nConnection: Close\\r\\n\\r\\n`), omitting `Connection: Close` on HTTP/1.1 keepalive backends leaves `bigd` waiting for server FIN until the monitor `timeout` hits—marking healthy servers `Down` every single check!',
      'Graceful Member Maintenance via `Receive Disable String`: Rather than manually toggling BIG-IP GUI status on 40 members during CI/CD deploys, configure `recv-disable "MAINTENANCE"` on the HTTP monitor: once an app server flips `/healthz` to return `200 OK MAINTENANCE`, `bigd` stops sending NEW users immediately while existing persistent transactions finish cleanly.',
      'Preconditions & Operational Risk Warning: Never turn on `Connection Mirroring` across high-CPS (>10k CPS) web Virtual Servers or without checking HA Self-IP throughput (`tmsh show sys ha-mirror`), and verify `Cookie Encryption` passphrases match across HA Sync-Failover pairs.',
      'Deterministic Rollback: Keep fallback generic `https_443` / `tcp` monitors defined before editing custom ECV regexes (`recv` strings). If a tightened `recv` regex marks the entire pool offline mistakenly (`0/N members`), swap the monitor back to baseline `tmsh modify ltm pool <pool> monitor <prev_mon>`—restoring traffic within one `interval` (`5s`).'
    ],
    cliConfigs: [
      {
        title: 'Production HTTP/1.1 ECV Monitor (`Receive Disable`), Encrypted Cookie & Reselect Pool',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` — Documentation-verified example)',
        code: `# 1. Strict HTTP/1.1 Monitor with Connection: Close & Receive-Disable Drain
tmsh create ltm monitor http /Common/mon_api_http11 \\
  interval 5 timeout 16 \\
  send "GET /healthz HTTP/1.1\\r\\nHost: api.corp.example\\r\\nConnection: Close\\r\\n\\r\\n" \\
  recv "HTTP/1\\.[01] 200 OK" \\
  recv-disable "MAINTENANCE"

# 2. Encrypted Cookie Persistence (zero TMM state; hides backend IP/port!)
tmsh create ltm persistence cookie /Common/pers_cookie_enc \\
  method insert cookie-encryption required cookie-encryption-passphrase "<vault_secret>" \\
  httponly enable secure enable

# 3. Pool with Service-Down Action Reselect & Slow Ramp
tmsh modify ltm pool /Common/pool_api_8080 \\
  monitor /Common/mon_api_http11 \\
  service-down-action reselect \\
  slow-ramp-time 30`
      },
      {
        title: 'Inspect Monitor Flaps, Persistence Table Entries & Mirroring Overhead',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` Read-Only)',
        code: `tmsh show ltm pool /Common/pool_api_8080 members
tmsh show ltm persistence persist-records all-properties
tmsh show sys ha-mirror
# Trace live bigd monitor probes when a single node flaps:
# tmsh modify sys db bigd.debug value enable   # (Disable immediately after capture -> /var/log/bigdlog!)`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `tmsh show ltm pool members` confirms `availability: available`, flipping backend `/healthz` body to `200 OK MAINTENANCE` marks only that node `disabled (monitor)` for new flows, and `Set-Cookie: BIGipServerpool_api_8080=!...; HttpOnly; Secure` masks real server IP/port.',
    comparisonTable: {
      title: 'F5 LTM Persistence Methods Compared',
      headers: ['Method', 'TMM Memory Cost', 'Survives Failover Without Mirroring', 'Primary Failure / Edge Case'],
      rows: [
        ['Cookie Insert (Encrypted)', 'None (stateless)', 'Yes (re-submitted by browser)', 'Non-HTTP clients (APIs without cookie jar) ignore cookies'],
        ['Source Address Affinity', 'Medium (per client IP)', 'Only with Persistence Mirroring', 'Corporate NAT / mobile CGNAT skews 1000s of users onto 1 member'],
        ['Universal Persistence (`UIE`)', 'High (iRule key string)', 'Only with Persistence Mirroring', 'Requires fallback or `session` timeout discipline to prevent RAM pressure'],
        ['SSL Session ID', 'Medium', 'Limited under TLS 1.3 tickets', 'Obsoleted by TLS 1.3 session ticket rotation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Custom HTTP/1.1 monitor marks healthy backend Nginx/Envoy pods Down exactly every 16 seconds (`timeout` reached)',
        causes: [
          'Monitor `send` string used `HTTP/1.1` without `Connection: Close\\r\\n\\r\\n` (or missing trailing double `\\r\\n\\r\\n`), causing the backend to hold the HTTP/1.1 keepalive socket open until `bigd` times out.'
        ],
        resolution: [
          'Verify raw `nc` / `curl` response and inspect `/var/log/bigdlog` (`bigd.debug`).',
          'Add `Connection: Close\\r\\n\\r\\n` to the `send` string and ensure `timeout >= 3 * interval + 1`.'
        ]
      },
      {
        symptom: 'Even though member `10.20.30.11` was marked Down by monitor, active TCP clients keep timing out against it instead of failing over',
        causes: [
          'Pool `Action On Service Down` was left at default `None`, so BIG-IP continues forwarding packets for existing TCP/persistence entries toward the Down member until TCP expires.'
        ],
        resolution: [
          'Set `service-down-action reset` (clean client RST forcing browser reconnect) or `reselect` (for stateless/UDP/idempotent pools) on the pool.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does F5 warn against enabling `Connection Mirroring` on high-traffic HTTPS web Virtual Servers?',
        a: 'Connection Mirroring replicates every state transition (`SYN`, `ESTABLISHED`, `FIN`, sequence deltas) across the HA VLAN to the Standby TMM. On high-CPS web traffic, this burns huge TMM CPU and HA bandwidth while modern HTTP clients automatically reconnect cleanly after HA failover anyway—especially when using stateless Encrypted Cookie persistence.',
        difficulty: 'Principal'
      },
      {
        q: 'How does `Action On Service Down: None` vs `Reset` vs `Reselect` change client recovery when a backend server crashes?',
        a: '`None` (default) drops nothing and leaves established flows hanging toward the dead node. `Reset` actively sends TCP `RST` to clients so browsers/load-generators immediately open fresh connections onto healthy members. `Reselect` binds a new backend member mid-flow (safe mainly for stateless UDP or specific L7 retries, risky for stateful mid-TCP streams).',
        difficulty: 'Senior'
      },
      {
        q: 'Why should BIG-IP HTTP Cookie Insert always enable `Cookie Encryption` in enterprise environments?',
        a: 'Unencrypted BIG-IP persistence cookies (`BIGipServerpool=167772170.20480.0000`) directly encode the internal RFC 1918 server IP and backend TCP port in predictable little-endian decimal, exposing internal infrastructure topology to external attackers.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: HTTP/1.1 Keepalive Monitor Bug & Graceful `recv-disable` Drain',
      objectives: [
        'Reproduce and fix a missing `Connection: Close\\r\\n\\r\\n` monitor timeout.',
        'Drain one member cleanly using HTTP response body `MAINTENANCE` without CLI edits.'
      ],
      steps: [
        'Create an HTTP/1.1 monitor omitting `Connection: Close` against a mock Nginx keepalive container; observe member timeout at `16s`.',
        'Add `Connection: Close\\r\\n\\r\\n` and `recv-disable "MAINTENANCE"`; confirm pool transitions `Up`.',
        'Switch one container’s `/healthz` body to return `MAINTENANCE` and verify `tmsh show ltm pool members` moves only that node to disabled drain state.'
      ]
    },
    references: [
      { label: 'F5 K2167 — Constructing HTTP Requests for the HTTP/HTTPS Health Monitor', url: 'https://my.f5.com/manage/s/article/K2167' },
      { label: 'F5 K84303332 — Overview of Connection and Persistence Mirroring', url: 'https://my.f5.com/manage/s/article/K84303332' }
    ]
  });

  addTopic(catF5, subF5Adv, {
    id: 'svc-f5-http2-grpc-tcp-profiles',
    title: 'F5 BIG-IP HTTP/2 Full-Proxy vs MRF, gRPC Multiplexing, Asymmetric `tcp-wan` vs `tcp-lan` Profiles & Reset Causes',
    level: 'Principal',
    studyTime: '2.5h',
    reviewDate: '2026-12-18',
    tags: ['F5', 'HTTP/2', 'gRPC', 'TCP Profiles', 'WAN', 'LAN', 'Nagle', 'Reset'],
    designBrief: 'Optimize client-vs-server TCP split-proxy buffering using f5-tcp-wan and f5-tcp-lan profiles, enable HTTP/2 and gRPC multiplexing with proper header/frame enforcement, and prevent proxy buffer-bloat stalls.',
    overview: 'A core advantage of F5 BIG-IP’s **Full-Proxy Architecture** is independent optimization of the high-latency/lossy **Client-Side WAN leg** and the ultra-fast **Server-Side DC LAN leg**. Applying a single default `tcp` profile on both legs leaves BBR/CUBIC congestion windows, `SACK`, `Delayed ACK`, and `send-buffer` sizes misaligned—causing slow client downloads or stalled backend worker threads. Adding **HTTP/2** and **gRPC** requires Message Routing Framework (`MRF`) / HTTP/2 profile awareness (`concurrent-streams-per-connection`, `ALPN h2`) so multiplexed streams don’t fail silently as HTTP/1.1.',
    keyConcepts: [
      {
        term: 'Split TCP Optimization (`f5-tcp-wan` Ingress vs `f5-tcp-lan` Egress)',
        detail: 'Assign **`f5-tcp-wan`** (client-facing) with larger receive windows, SACK, and loss-tolerant congestion control (`woodside`/`cubic`), and **`f5-tcp-lan`** (server-facing) with tighter timeouts, disabled Nagle (`nagle disabled`), and fast server recovery so BIG-IP absorbs slow mobile downloads in TMM RAM while freeing backend Tomcat/NGINX sockets immediately!'
      },
      {
        term: 'HTTP/2 Profile (`http2`) & ALPN `h2` Negotiation',
        detail: 'Client-side TLS **ALPN** negotiates `h2` in ClientHello/ServerHello. Attach an `http2` profile (`activation-mode always` or `alpn`) on Client-Side (and optionally Server-Side if backend speaks HTTP/2/gRPC; otherwise BIG-IP cleanly **downgrades HTTP/2 -> HTTP/1.1** toward legacy HTTP/1.1 pools!).'
      },
      {
        term: 'gRPC Over HTTP/2 (`h2` End-to-End Requirement)',
        detail: 'Unlike standard web apps that tolerate HTTP/2 -> HTTP/1.1 translation, **gRPC requires end-to-end HTTP/2 framing, binary protobuf payloads, and HTTP/2 Trailers (`grpc-status`)**! Both client-side and server-side legs MUST carry HTTP/2 profiles (or pure L4 FastL4 passthrough when TLS inspection isn’t needed).'
      },
      {
        term: 'TCP `Proxy Buffer` & `Reset On Timeout` Hazards',
        detail: 'If `proxy-buffer-high` is too small on high-BDP WAN downloads, server sockets pause cleanly; if `idle-timeout` expires silently (`reset-on-timeout disabled`), clients and backends hold zombie sockets until application keepalives fail—keep `reset-on-timeout enabled` so both peers reclaim hung flows.'
      }
    ],
    architectureDetails: [
      'Why HTTP/2 Profile Without HTTP/2 Server Support Breaks gRPC: Setting client-side `http2` ONLY without server-side `http2` makes BIG-IP translate client `h2` streams into `HTTP/1.1` toward the pool—stripping gRPC trailers and rejecting `application/grpc` binary streams. Verify `activation-mode always` on server-side `http2` profile (`h2c` cleartext or `h2` ServerSSL ALPN) for gRPC services!',
      'Connection Reuse (`OneConnect`) Interaction with HTTP/2: HTTP/2 already multiplexes up to `100+` concurrent streams over ONE TCP socket; avoid combining non-standard NTLM/Kerberos auth Virtual Servers with aggressive server-side connection multiplexing (`OneConnect` 0.0.0.0 mask) unless authentication happens purely in BIG-IP APM first.',
      'Preconditions & Operational Risk Warning: Changing TCP/HTTP2 profiles on an active Virtual Server (`modify ltm virtual ... profiles`) immediately applies to NEW connections (and may reset streams on HTTP/2 profile add/remove). Never attach a `oneconnect` profile with `/0` source mask on a VIP passing per-connection stateful client IP/Windows Integrated Auth.',
      'Deterministic Rollback: Keep baseline `tcp` / `f5-tcp-wan`+`f5-tcp-lan` profile references tracked in AS3 or prior `tmsh list ltm virtual` output; reverting `profiles replace-all-with` restores HTTP/1.1 or previous TCP window behavior cleanly for subsequent flows.'
    ],
    cliConfigs: [
      {
        title: 'Split WAN/LAN TCP Profiles & End-to-End HTTP/2 gRPC Virtual Server Setup',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` — Documentation-verified example)',
        code: `# 1. Create Tuned HTTP/2 Profiles (Client ALPN + Server Cleartext h2c for internal gRPC)
tmsh create ltm profile http2 /Common/h2_client_wan concurrent-streams-per-connection 100 activation-mode alpn
tmsh create ltm profile http2 /Common/h2_server_grpc concurrent-streams-per-connection 128 activation-mode always

# 2. Bind Split TCP (client-side WAN / server-side LAN) + End-to-End HTTP/2 for gRPC
tmsh modify ltm virtual /Common/vs_grpc_api_443 profiles replace-all-with { \\
  /Common/f5-tcp-wan { context clientside } \\
  /Common/f5-tcp-lan { context serverside } \\
  /Common/http { } \\
  /Common/h2_client_wan { context clientside } \\
  /Common/h2_server_grpc { context serverside } \\
  /Common/clientssl_grpc_prod { context clientside } \\
}`
      },
      {
        title: 'Audit HTTP/2 Stream Multiplexing, Re-transmits & TCP Profile Statistics',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` Read-Only)',
        code: `tmsh show ltm profile http2 /Common/h2_client_wan
tmsh show ltm profile http2 /Common/h2_server_grpc
tmsh show ltm profile tcp /Common/f5-tcp-wan
tmsh show ltm profile tcp /Common/f5-tcp-lan`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `tmsh show ltm profile http2` displays active HTTP/2 multiplexed `Concurrent Streams` and `0` frame errors; `f5-tcp-wan` absorbs client WAN loss retransmits cleanly while `f5-tcp-lan` keeps server-side RTT sub-millisecond.',
    comparisonTable: {
      title: 'F5 BIG-IP LTM HTTP/2 & gRPC Deployment Topologies',
      headers: ['Mode', 'Client Leg', 'Server Leg', 'Tradeoff / Caveat'],
      rows: [
        ['Web Offload (h2 -> HTTP/1.1)', '`h2` (ALPN)', '`HTTP/1.1` (`OneConnect`)', 'Lets legacy HTTP/1.1 backends gain browser HTTP/2 speed'],
        ['End-to-End gRPC (L7 Proxy)', '`h2` (ALPN)', '`h2` / `h2c` (`always`)', 'Required for gRPC headers, trailers, streaming & L7 routing'],
        ['Pure L4 TLS Passthrough', 'FastL4 / Performance L4', 'FastL4 (TLS end-to-end)', 'Zero TMM HTTP/2 visibility or L7 routing, lowest CPU']
      ]
    },
    troubleshooting: [
      {
        symptom: 'gRPC clients receive `UNIMPLEMENTED` or `RST_STREAM` (`protocol error`) immediately behind BIG-IP VIP',
        causes: [
          'The Virtual Server had client-side `http2` only (translating `h2` down to `HTTP/1.1` on the server side) OR lacked an `http` profile, breaking `grpc-status` HTTP/2 trailers.'
        ],
        resolution: [
          'Inspect `tmsh list ltm virtual <vs> profiles` and verify BOTH `clientside` (`alpn`) and `serverside` (`always` if backend expects `h2c`, or `alpn` with ServerSSL) HTTP/2 profiles are attached.'
        ]
      },
      {
        symptom: 'High-volume external file downloads occupy backend IIS/Tomcat worker threads for minutes despite fast LAN',
        causes: [
          'Server-side and client-side shared a tiny default TCP `proxy-buffer-low`/`high` or `f5-tcp-lan` on both sides, preventing TMM from buffering the entire payload off the backend server.'
        ],
        resolution: [
          'Ensure `f5-tcp-wan` (`context clientside`) and `f5-tcp-lan` (`context serverside`) are cleanly split and verify TCP `send-buffer-size` / `proxy-buffer-high` headroom.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why must gRPC Virtual Servers using L7 HTTP inspection attach HTTP/2 profiles on BOTH `clientside` and `serverside`?',
        a: 'A client-side-only HTTP/2 profile converts incoming HTTP/2 into HTTP/1.1 toward the pool. Because gRPC mandates HTTP/2 binary framing and trailing HEADERS frames (`grpc-status`), HTTP/1.1 translation breaks gRPC streams unless both sides run HTTP/2 (or pure L4 passthrough is used).',
        difficulty: 'Principal'
      },
      {
        q: 'How does splitting `f5-tcp-wan` (client) and `f5-tcp-lan` (server) reduce backend server resource exhaustion?',
        a: 'Because BIG-IP acts as a full TCP proxy, TMM rapidly drains responses from backend servers into BIG-IP memory over `f5-tcp-lan` (`zero` Nagle delay, fast server cleanup), releasing precious backend application threads immediately while pacing slow external mobile clients gracefully over `f5-tcp-wan`.',
        difficulty: 'Senior'
      },
      {
        q: 'What risk occurs if `reset-on-timeout` is disabled on a BIG-IP TCP profile serving Stateful Firewall / NAT peers?',
        a: 'When an idle flow ages out of BIG-IP TMM quietly without sending TCP `RST`, clients and backend servers believe the socket is still valid and continue retransmitting or blocking threads until OS TCP keepalive timeouts expire minutes later.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Split WAN/LAN TCP Buffers & End-to-End gRPC HTTP/2 Verification',
      objectives: [
        'Compare `f5-tcp-wan` vs `f5-tcp-lan` parameters via `tmsh list`.',
        'Verify `h2` ALPN negotiation and server-side HTTP/2 trailer preservation.'
      ],
      steps: [
        'Run `tmsh list ltm profile tcp f5-tcp-wan all-properties` vs `f5-tcp-lan all-properties` and record window/Nagle differences.',
        'Attach client+server `http2` profiles to a lab gRPC VIP and inspect stream counts via `tmsh show ltm profile http2` while running `grpcurl`.',
        'Remove server-side `http2` temporarily to observe HTTP/1.1 downgrade failure on gRPC, then restore.'
      ]
    },
    references: [
      { label: 'F5 TechDocs — HTTP/2 Full-Proxy Profile Configuration (ALPN & Streams)', url: 'https://techdocs.f5.com/en-us/bigip-15-1-0/big-ip-http2-full-proxy-configuration/http2-full-proxy-configuring.html' },
      { label: 'F5 K7559 — Overview of TCP Profiles (wan-optimized vs lan-optimized)', url: 'https://my.f5.com/manage/s/article/K7559' }
    ]
  });

  addTopic(catF5, subF5Adv, {
    id: 'svc-f5-tcpdump-f5ethtrailer-upgrades',
    title: 'Precision F5 Packet Triage (`tcpdump 0.0:nnnp`, `f5ethtrailer` RST Causes, `ssldump`) & TMOS Volume Upgrades (`HD1.1`->`HD1.2`)',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['F5', 'tcpdump', 'f5ethtrailer', 'RST Cause', 'ssldump', 'Upgrade', 'qkview', 'UCS'],
    designBrief: 'Capture correlated client+server flows with tcpdump 0.0:nnnp and f5ethtrailer RST causes, decrypt live TLS legs safely using ssldump/SSLKEYLOGFILE, and execute dual-volume HD1.1->HD1.2 TMOS upgrades with iHealth pre-checks.',
    overview: 'Guessing why BIG-IP resets a TCP session without `f5ethtrailer` wastes hours because client-side and server-side sockets have completely different SNAT IPs, ephemeral ports, and TCP sequence numbers in a full proxy! Enabling F5’s **internal packet trailer (`0.0:nnn` + `tm.rstcause.pkt`)** embeds exact TMM Reset Causes, flow IDs, peer connection correlation (`p` flag), and VIP names right inside the `.pcap` for Wireshark. Paired with **dual-boot volume TMOS upgrades (`HD1.1` -> `HD1.2`)**, engineers upgrade HA clusters cleanly with instant boot-volume fallback.',
    keyConcepts: [
      {
        term: '`tcpdump -i 0.0:nnnp` Pseudo-Interface & Peer Flow Correlation',
        detail: '`0.0` captures across ALL TMM interfaces (`-s 0` preserves full packet + trailer). `:nnn` requests maximum `f5ethtrailer` metadata (`Low`, `Med`, `High`: VIP name, flow ID, TMM number, RST cause), and **`p`** instructs TMM to automatically capture the linked server-side/client-side peer flow even if the BPF filter only matched one side!'
      },
      {
        term: '`tm.rstcause.pkt` & `tm.rstcause.log` (Zero-Guesswork RST Triage)',
        detail: 'Enabling `tm.rstcause.log` logs exact human-readable reset triggers into `/var/log/ltm` (e.g., `TCP idle timeout`, `ASM policy reject`, `No route`). Enabling `tm.rstcause.pkt` temporarily embeds that text inside the `f5ethtrailer` and TCP RST payload (`disable` after capture in security-sensitive internet-facing VIPs!).'
      },
      {
        term: 'TLS Leg Decryption (`ssldump` / `tcp.f5_tls` / `SSLKEYLOGFILE` iRule)',
        detail: 'Modern TLS 1.3 or ECDHE (Forward Secrecy) ciphers CANNOT be decrypted with just the server RSA private key! On F5, correlate client vs server encrypted flows using a temporary lab/maintenance **`SSLKEYLOGFILE` iRule** (`SSL::sessionsecret` / TLS master-secret logging to `/var/log/ltm` scoped strictly by test client IP!) so Wireshark decrypts TLS 1.2/1.3 cleanly.'
      },
      {
        term: 'Safe TMOS Volume Upgrade (`HD1.1` -> `HD1.2`) & Pre-Checks',
        detail: 'Never overwrite the running boot volume! Extract a clean `qkview`, upload to F5 iHealth Upgrade Advisor, save a **passphrase-encrypted `.ucs`** (`tmsh save sys ucs ... passphrase ...`) + single-config `.scf` off-box, install the new `.iso` onto an unused volume (`HD1.2`), verify `ConfigSync` + Standby first, reboot Standby into `HD1.2`, fail over, verify, then upgrade Peer 1.'
      }
    ],
    architectureDetails: [
      'Why `tcpdump` on `0.0:nnnp` Must Be Narrowly Filtered: Capturing on `0.0:nnnp` across a 40 Gbps BIG-IP without a tight host/port BPF filter (`host 198.51.100.25 and port 443`) saturates the Linux management/disk bus (`pkts dropped by kernel`)! Always scope BPF filters narrowly, write to `/shared/tmp/` (never tiny `/` root!), and specify `-c 50000` count limits.',
      'Why `tm.rstcause.pkt` Must Be Reverted After Diagnostics: Leaving `tm.rstcause.pkt enable` permanently on external internet VIPs leaks internal F5 Virtual Server names and security/WAF rejection reasons inside clear-text RST packet payloads to external attackers. Keep `tm.rstcause.log enable` (internal logs only) and always reset `tm.rstcause.pkt` to `disable` after capturing.',
      'Preconditions & Operational Risk Warning: Never install a TMOS `.iso` or hotfix directly onto the currently booted volume (`tmsh show sys software status`), and NEVER proceed with an HA volume reboot if Service Check Date (`License Check Date` vs ISO release date!) is expired—reactivating a license AFTER reboot leaves `mcpd` failing to load TMM config (`Configuration failed to load`)! Always run `tmsh run sys license` / verify `Service Check Date` BEFORE upgrading.',
      'Deterministic Rollback: Keep both `HD1.1` (prior working OS + config) and off-box encrypted `.ucs` ready. If Standby fails validation on `HD1.2`, fail back/leave traffic on Active (`HD1.1`) and reboot the faulty node cleanly back into `HD1.1` via `tmsh reboot volume HD1.1` (zero re-imaging needed!).'
    ],
    cliConfigs: [
      {
        title: 'Capture Correlated Flows with `f5ethtrailer` RST Cause & Safe Log Cleanup',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` / Bash — Diagnostic)',
        code: `# 1. Enable internal RST logging & temporary packet trailer metadata
tmsh modify sys db tm.rstcause.log value enable
tmsh modify sys db tm.rstcause.pkt value enable

# 2. Capture client-side + correlated peer server-side flows into /shared/tmp (bounded!)
tcpdump -s 0 -ni 0.0:nnnp -c 20000 -w /shared/tmp/case_443.pcap "host 198.51.100.25 and port 443"

# 3. MANDATORY Post-Capture Security Hygiene: disable external RST payload string!
tmsh modify sys db tm.rstcause.pkt value disable
grep -i "RST" /var/log/ltm | tail -n 20`
      },
      {
        title: 'Pre-Upgrade Verification, Encrypted UCS Backup & Side-by-Side HD1.2 Volume Install',
        platform: 'F5 BIG-IP TMOS 17.x (`tmsh` / Bash)',
        code: `# 1. Pre-flight: check License Service Check Date & active boot volumes
tmsh show sys license | grep -E "Service Check Date|License End"
tmsh show sys software status

# 2. Off-box backups (passphrase encrypts private keys inside UCS!) & qkview
tmsh save sys ucs /shared/tmp/bigip01_pre175.ucs passphrase "<vault_pass>"
tmsh save sys config file /shared/tmp/bigip01_pre175.scf no-passphrase
nice -n 19 qkview -f /shared/tmp/bigip01_prechg.qkview

# 3. Install ISO to INACTIVE volume HD1.2 (never active HD1.1!) -> verify before reboot
tmsh install sys software image BIGIP-17.1.1.4-0.0.9.iso volume HD1.2 create-volume
tmsh show sys software status
# Standby cutover & rollback command if needed:
# tmsh reboot volume HD1.2
# Rollback: tmsh reboot volume HD1.1`
      }
    ],
    expected: 'Simulated evidence (Example capture & upgrade output): Wireshark `f5ethtrailer` dissector reveals `RST Cause: [0x2a1481b:3411] TCP handshake timeout` plus paired internal SNAT flow ID; `tmsh show sys software status` displays `HD1.1` active and `HD1.2` `complete` ready for Standby cutover.',
    comparisonTable: {
      title: 'F5 Packet Capture Noise & Volume Upgrade Options',
      headers: ['Flag / Tool', 'What It Exposes', 'Safety / Overhead Caveat'],
      rows: [
        ['`tcpdump -i 0.0:nnn`', 'All TMM traffic + `f5ethtrailer` VIP, TMM core, RST cause', 'Write to `/shared/tmp`, use strict host/port BPF filters'],
        ['`tcpdump -i 0.0:nnnp`', 'Adds automatic peer-side flow correlation (`SNAT`/backend leg)', 'Essential when tracking asymmetric NAT/SSL resets'],
        ['`tm.rstcause.pkt`', 'Injects exact internal reset reason text in packet trailer', 'Turn OFF immediately after capture on external VIPs'],
        ['Dual-Volume (`HD1.1` / `HD1.2`)', 'Installs new TMOS side-by-side preserving old OS + config', 'Allows instant single-reboot rollback (`reboot volume HD1.1`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Upgrade reboot completes onto `HD1.2`, yet `tmsh show cm failover-status` shows `INOPERATIVE` and `mcpd` fails to load config',
        causes: [
          'The license `Service Check Date` on the appliance was older than the new TMOS ISO build date—reactivating license wasn’t run before installing `HD1.2` (`License has expired for this software version`).'
        ],
        resolution: [
          'Either re-license the device immediately (`SOA`/`get_dossier` -> activate license -> `reloadlic` + `tmsh load sys config`) OR perform fast rollback via `tmsh reboot volume HD1.1` to restore traffic within minutes.'
        ]
      },
      {
        symptom: '`tcpdump` capture file misses the server-side SYN/ACK despite filtering the VIP and server IP',
        causes: [
          'Engineer captured on a single VLAN without `:nnnp` peer flow correlation, OR BIG-IP SNAT changed the source IP on the server leg so the server-side BPF filter missed the SNAT IP.'
        ],
        resolution: [
          'Re-run capture with `-ni 0.0:nnnp host <client_ip> and port <vip_port>`—the trailing `p` automatically captures the matching SNAT server-side flow regardless of translated IPs.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'How does the `:nnnp` modifier in F5 `tcpdump -i 0.0:nnnp` solve full-proxy troubleshooting across SNAT and TLS boundaries?',
        a: 'In a full proxy, client-side and server-side legs have different IPs (due to SNAT), ports, and sequence numbers. `:nnn` embeds internal `f5ethtrailer` flow IDs and exact TMM RST causes, while `p` automatically instructs TMM to dump the paired peer-side flow whenever the client-side filter matches—capturing both sides cleanly.',
        difficulty: 'Principal'
      },
      {
        q: 'Why must you always check the BIG-IP `Service Check Date` BEFORE rebooting into a newly installed TMOS volume?',
        a: 'Every BIG-IP release checks its build date against the license’s `Service Check Date`. If the license was not reactivated beforehand, the appliance boots into `HD1.2` with a license verification failure, refusing to load `/config/bigip.conf` into TMM and dropping all VIPs until re-licensed or rolled back.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can’t `ssldump` using only a server RSA private key decrypt modern F5 VIP traffic?',
        a: 'Modern TLS 1.2 ECDHE and TLS 1.3 cipher suites enforce Perfect Forward Secrecy (PFS) using ephemeral session keys that are never derivable from the static RSA/ECDSA certificate private key. Decryption requires extracting per-session pre-master secrets via an ephemeral debug iRule scoped strictly to test traffic (`SSLKEYLOGFILE`).',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Capture & Read `f5ethtrailer` RST Cause in Wireshark',
      objectives: [
        'Enable `tm.rstcause.log` + `tm.rstcause.pkt` safely in lab.',
        'Capture an injected TCP idle/pool-down RST with `0.0:nnnp` and confirm `f5ethtrailer` dissector fields.'
      ],
      steps: [
        'Enable `tm.rstcause.pkt` and start `tcpdump -s 0 -ni 0.0:nnnp -c 1000 -w /shared/tmp/rst.pcap host <test_client>`.',
        'Trigger a connection against a VIP whose pool members are forced offline (`service-down-action reset`).',
        'Disable `tm.rstcause.pkt` immediately, open `/shared/tmp/rst.pcap` in Wireshark, expand `F5 Ethernet Trailer`, and verify the exact RST cause string + peer flow ID.'
      ]
    },
    references: [
      { label: 'F5 K13637 — Capturing Internal TMM Information with tcpdump (0.0:nnn)', url: 'https://my.f5.com/manage/s/article/K13637' },
      { label: 'F5 K13223 — Configuring the BIG-IP System to Log TCP RST Causes', url: 'https://my.f5.com/manage/s/article/K13223' }
    ]
  });

  // =========================================================================
  // PART 2: 8 ADVANCED CHECK POINT R81.20 / R82 TOPICS
  // =========================================================================

  addTopic(catCP, subCPAdv, {
    id: 'svc-cp-packet-flow-securexl',
    title: 'Check Point R82 Packet Flow (`fw ctl chain`), SecureXL Acceleration (KPPAK vs UPPAK) & Slow-Path F2F Triggers',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Check Point', 'R82', 'SecureXL', 'KPPAK', 'UPPAK', 'fw ctl chain', 'fwaccel', 'F2F'],
    designBrief: 'Trace Check Point inbound/outbound kernel hook chains with fw ctl chain, separate SecureXL Accelerated vs Medium/PSL vs Slow Path (F2F) flows via fwaccel stats, and pinpoint features that disable hardware/SecureXL templates.',
    overview: 'Check Point Security Gateways rely on **SecureXL** to offload established connections away from heavy firewall inspection (`fwk` worker instances). Under R81.20/R82, SecureXL runs either in Kernel Mode (**KPPAK**) or User Space Mode (**UPPAK** on high-scale appliances/Maestro). When misconfigured NAT, deep inspection, or specific VPN/QoS features break SecureXL **Accept/Drop Templates**, packets fall back to **Medium Path (PSL)** or **Slow Path (`F2F` — Forward-to-Firewall)**—spiking `fwk` CPU to 100% even at moderate Gbps throughput.',
    keyConcepts: [
      {
        term: 'Three Execution Paths: Fast Path (`SecureXL`), Medium (`PSL`), Slow (`F2F`)',
        detail: '**Accelerated (Fast Path)**: Packet matches an established connection in SecureXL’s hash table (and **Accept Templates** let even the FIRST `SYN` of recurring connections bypass `fwk` entirely!). **Medium Path (PSL)**: TCP streaming/IPS/Application Control inspection inside SecureXL/PSL without full rulebase walk. **Slow Path (F2F)**: Punted up to a CoreXL `fwk` worker for first-packet rule matching, heavy logging, or unsupported features.'
      },
      {
        term: '`KPPAK` (Kernel) vs `UPPAK` (User-Space SecureXL) in R81.20/R82',
        detail: 'Traditional gateways ran SecureXL inside Linux kernel space (`KPPAK`). Newer high-throughput appliances and Quantum/Maestro platforms can operate User-Space SecureXL (`UPPAK`), avoiding kernel context-switching overhead via user-space NIC polling (DPDK/af_xdp-like fast paths). Verify active mode with `fwaccel stat`.'
      },
      {
        term: 'Feature Conflicts That Break Accept Templates / Offload (`fwaccel stats -p`)',
        detail: 'Using **Time Objects** in Security Policy, **Log per-packet / aggressive Accounting**, specific **Domain/Dynamic Objects** without template caching, or **`fwaccel templates` disabled** suppresses SecureXL Accept Templates—meaning every single short-lived HTTPS/DNS `SYN` hits `F2F` slow path! Inspect exact violation reasons via `fwaccel stats -p`.'
      },
      {
        term: '`fw ctl chain` Hook Order Verification',
        detail: '`fw ctl chain` reveals the live ordered module list per packet (`SecureXL inbound` -> `fw VM inbound` -> `NAT` -> `IPS` -> `fw VM outbound` -> `SecureXL outbound`). Any custom third-party hook or unexpectedly placed module alters latency and drop location.'
      }
    ],
    architectureDetails: [
      'Why First-Packet Rule Hits (`Accept Templates`) Matter More Than Fast-Path PPS on Web Traffic: High-CPS workloads (DNS, microservices HTTPS, health probes) spend 90% of CPU on connection establishment (`SYN` -> Rulebase lookup), not bulk byte forwarding. Verify **Accept Templates** (`fwaccel templates -s`) and **Drop Templates** (`CXL/SXL drop templates`) are enabled; if a single cleanup/drop rule uses a `Time` object high in the rulebase, SecureXL disables Accept/Drop templates for ALL rules underneath it!',
      'IPv6 vs IPv4 Separate Counters: Always check BOTH `fwaccel stats -s` (IPv4) and `fwaccel6 stats -s` (IPv6); engineers frequently tune IPv4 templates while unaccelerated IPv6 traffic saturates `fwk` workers.',
      'Preconditions & Operational Risk Warning: Never run `fwaccel off` permanently on a live production gateway to "debug" a connectivity bug—disabling SecureXL pushes 100% of Gbps transit traffic straight onto `fwk` CPU cores (`F2F`) and can collapse a busy perimeter gateway within seconds! If testing `F2F` isolation, run `fwaccel off` ONLY during an approved low-traffic window or use `fwaccel dbg` / `fw ctl zdebug` without disabling acceleration.',
      'Deterministic Rollback: Record `fwaccel stat` and `fwaccel stats -p` baselines before modifying Policy Packages or SecureXL kernel parameters (`/etc/fw.boot/modules/fwkern.conf`). If a policy change causes `F2F` spike (e.g., adding a `Time` object or `Log Accounting` to top rule), remove the offending rule attribute in SmartConsole, publish/install policy, and run `fwaccel on` if acceleration was ever paused.'
    ],
    cliConfigs: [
      {
        title: 'Audit SecureXL Mode (KPPAK/UPPAK), F2F Violations & Kernel Chain Order',
        platform: 'Check Point Gaia R81.20 / R82 (Expert Mode Read-Only)',
        code: `# 1. Confirm SecureXL enabled, KPPAK vs UPPAK mode & accelerated interfaces
fwaccel stat
fwaccel6 stat

# 2. Summary of Accelerated vs Medium (PSL) vs Slow Path (F2F) & Drop Causes
fwaccel stats -s
fwaccel stats -p
fwaccel templates -s

# 3. Inspect exact inbound/outbound kernel hook sequence
fw ctl chain
# Reset counters briefly to measure live 30s delta: fwaccel stats -r`
      },
      {
        title: 'Targeted `F2F` Traffic Inspection Without Disabling SecureXL Globally',
        platform: 'Check Point Gaia R82 (Expert Mode Diagnostic)',
        code: `# Inspect active connection table acceleration flags ('f' = offloaded, 'F2F' = slow path)
fw tab -t connections -u | head -n 40

# Clear or verify template blockers (check rulebase hits vs time objects)
fwaccel conns -s
# Safe non-disruptive debug reset after diagnostics:
fwaccel dbg resetall`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `fwaccel stat` reports `Accelerator Status: on` (`UPPAK` or `KPPAK` enabled), `fwaccel stats -s` shows `Accelerated conns/Total` `> 85%` and `F2F packets` `< 15%`, and `fwaccel templates -s` confirms `Accept Templates: enabled` (`0` template-suppression rule hits).',
    comparisonTable: {
      title: 'Check Point R82 Packet Execution Paths Compared',
      headers: ['Execution Path', 'Handled By', 'Typical Traffic', 'CPU Impact'],
      rows: [
        ['Fast Path (Accelerated)', 'SecureXL (`KPPAK`/`UPPAK`) / ASIC', 'Established L3/L4 flows + Accept Template `SYN`s', 'Minimal (handles ~80–95% transit volume)'],
        ['Medium Path (`PSL` / Streaming)', 'SecureXL + Passive Streaming Lib', 'IPS / Application Control / URL Filtering without full F2F', 'Moderate'],
        ['Slow Path (`F2F`)', 'CoreXL `fwk` Firewall Workers', '1st packet (`SYN`) not matched by template, VPN control, ALG', 'Highest — saturates `fwk` cores if templates break']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Gateway CPU hits 95% on `fwk` workers (`cpview`) during normal 3 Gbps web load while `fwaccel stat` still claims `on`',
        causes: [
          'SecureXL **Accept Templates** were automatically disabled because an admin inserted a **Time Object** rule near the top of the Access Policy, or enabled `Aggressive Aging` / unsupported NAT tracking across every rule.'
        ],
        resolution: [
          'Run `fwaccel stats -s`, `fwaccel templates -s`, and `fwaccel stats -p` to confirm `F2F packets` surged and Accept Templates report disabled/blocked.',
          'Move rules containing Time Objects below high-hit stateless/web rules (or isolate them cleanly), reinstall policy, and verify `Accept Templates` re-enable.'
        ]
      },
      {
        symptom: 'Specific TCP connection works when `fwaccel off` is tested in lab, yet breaks when SecureXL is active',
        causes: [
          'Asymmetric routing (firewall sees `SYN` or `ACK` on different legs) or an out-of-state TCP flag/sequence check in SecureXL state lookup dropped offloaded packets.'
        ],
        resolution: [
          'Check `fwaccel stats -p` and `fw ctl zdebug + drop` for `TCP state` / `First packet isn’t SYN` drops.',
          'Fix routing symmetry across the cluster/ToR switches rather than leaving SecureXL disabled.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'How can a single Time Object placed near rule #1 of a Check Point policy collapse firewall throughput on R82?',
        a: 'SecureXL **Accept Templates** allow new `SYN` packets to establish in the Fast Path without waking `fwk` workers—ONLY for rules evaluated before any non-template-compatible match. Because Time Objects force rule-evaluation checks on `fwk` (`F2F`), placing one near the top invalidates Accept Templates for every rule beneath it, punting new CPS straight to `F2F`.',
        difficulty: 'Principal'
      },
      {
        q: 'Differentiate Check Point Fast Path, Medium Path (`PSL`), and Slow Path (`F2F`), and how you verify their ratio.',
        a: 'Fast Path (`Accelerated`) forwards known L3/L4 connections and Accept-Template SYNs directly in SecureXL (`KPPAK`/`UPPAK`). Medium Path (`PSL`) runs streaming IPS/App-Control inspections inside SecureXL. Slow Path (`F2F`) punts packets up to CoreXL `fwk` workers. Run `fwaccel stats -s` to measure exact packet/connection percentages.',
        difficulty: 'Senior'
      },
      {
        q: 'What changed between `KPPAK` and `UPPAK` SecureXL modes in newer Check Point R81.20/R82 gateways?',
        a: '`KPPAK` runs SecureXL inside the Linux kernel module space, whereas `UPPAK` (User Space Acceleration) moves SecureXL packet forwarding and connection tables into high-speed user-space polling engines—cutting kernel syscall/context-switch overhead on modern Quantum/Maestro appliances.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Measure `F2F` vs Accelerated Ratio & Diagnose Template Suppression',
      objectives: [
        'Inspect `fw ctl chain`, `fwaccel stat`, and `fwaccel stats -s/-p` on a Check Point lab VE.',
        'Measure live `F2F` spike when adding a template-breaking Time rule above HTTP allow rules.'
      ],
      steps: [
        'Baseline `fwaccel stats -s` and `fwaccel templates -s` under synthetic HTTP client load (`100 CPS`).',
        'Insert a Time-restricted rule above the main HTTPS rule in SmartConsole, install policy, and observe `fwaccel templates -s` + `F2F` percentage jump.',
        'Move the Time rule below high-hit rules (rollback) and confirm Accept Templates restore Fast Path CPS.'
      ]
    },
    references: [
      { label: 'Check Point R82 Security Gateway Guide — SecureXL Architecture', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityGateway_Guide/Content/Topics-FWG/SecureXL.htm' },
      { label: 'Check Point R82 Performance Tuning — SecureXL Commands and Debug (fwaccel)', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_PerformanceTuning_AdminGuide/Content/Topics-PTG/CLI/SecureXL-Commands-and-Debug.htm' }
    ]
  });

  addTopic(catCP, subCPAdv, {
    id: 'svc-cp-corexl-snd-sizing',
    title: 'Check Point CoreXL Multi-Core Architecture: SND vs `fwk` Worker Sizing, `mq_mconfig` Multi-Queue & IRQ Affinity',
    level: 'Principal',
    studyTime: '2.5h',
    reviewDate: '2026-12-18',
    tags: ['Check Point', 'CoreXL', 'SND', 'fwk', 'Multi-Queue', 'fw ctl affinity', 'cpview'],
    designBrief: 'Balance CPU cores between SND network dispatchers and CoreXL fwk firewall workers based on SecureXL offload ratio, configure NIC Multi-Queue (mq_mconfig), and resolve single-core IRQ saturation.',
    overview: 'Even with 32 CPU cores, a Check Point gateway stalls at ~1–2 Gbps if NIC receive interrupts or **SND (`Secure Network Distributor`)** cores saturate while **CoreXL firewall workers (`fwk`)** sit idle—or vice versa! **CoreXL** partitions physical CPU cores into two complementary teams: **SND cores** (handling NIC Rx/Tx interrupts, RSS queues, and **SecureXL** forwarding) and **`fwk` instances** (parallel firewall rule/TLS/IPS inspection engines). Tuning the **SND-to-FWK ratio** and enabling **NIC Multi-Queue (`mq_mconfig`)** unlocks full appliance throughput.',
    keyConcepts: [
      {
        term: 'SND (`Secure Network Distributor`) vs `fwk` Worker Roles',
        detail: '**SND** owns NIC driver RX/TX queues, executes **SecureXL Fast Path** forwarding directly, and hashes non-accelerated (`F2F`) flows deterministically onto a specific **`fwk`** worker core so both sides of a TCP stream stay on the same `fwk` instance (`fw ctl multik stat`).'
      },
      {
        term: 'Core Allocation Ratio Rules (High SecureXL Offload vs Heavy Inspection)',
        detail: 'Check `cpconfig` -> CoreXL or `fw ctl multik stat`: If **SND cores run at 90–100%** while **`fwk` cores sit at 20%** (common on high-PPS L3/L4 gateways where 90%+ is accelerated by SecureXL), allocate **MORE cores to SND** (`Dynamic Dispatcher` / `sim affinity`). Conversely, if `fwk` cores peg at 95% (heavy HTTPS Inspection + IPS + Threat Prevention) while SND sits at 25%, give **MORE cores to `fwk`**!'
      },
      {
        term: 'NIC Multi-Queue (`mq_mconfig`) & RSS Balancing',
        detail: 'Without Multi-Queue (`mq_mconfig -a`), a single 10G/25G/40G NIC driver pins all receive interrupts onto **1 single SND core** regardless of how many SND cores exist! Enabling `mq_mconfig` distributes NIC RX/TX queues via RSS hashes across ALL allocated SND cores (`ethtool -S`).'
      },
      {
        term: 'Dynamic Split & `sim affinity` / Hyperthreading Rules',
        detail: 'R81.20/R82 supports **Dynamic CoreXL Balancing** (dynamically shifting cores or tuning SND/FWK counts via `fw ctl affinity -l`). Avoid manual pinning mistakes on NUMA systems—assign NIC IRQs to SND cores on the **same NUMA socket** as the PCIe NIC slot (`lscpu` / `cat /proc/interrupts`).'
      }
    ],
    architectureDetails: [
      'Why Dynamic Dispatcher (`fw ctl multik set_mode`) Matters Against Elephant Flows: Older static hash distribution could overload one `fwk` core with multiple elephant TLS inspection flows while adjacent `fwk` cores sat underutilized. Enabling Dynamic Dispatcher (`fw ctl multik dynamic_dispatching on`) assigns new `F2F` connections to the least-loaded `fwk` instance cleanly.',
      'Preconditions & Operational Risk Warning: Changing CoreXL worker count (`cpconfig`) or enabling/modifying NIC **Multi-Queue (`mq_mconfig`)** requires a **reboot (`cpstop; cpstart` or full system reboot)** and temporarily drops links! Always perform CoreXL core-count or Multi-Queue changes on the **Standby cluster member first**, fail traffic over cleanly, validate in `cpview`, then modify the peer.',
      'Virtual Machine (CloudGuard / ESXi / KVM) vCPU Oversubscription Hazard: CoreXL relies on strict dedicated `fwk` polling/execution; provisioning vCPUs without host physical CPU reservation or enabling mismatched `vmxnet3` multiqueue limits causes phantom `sim` ring drops (`rx_missed_errors`) at modest packet rates.',
      'Deterministic Rollback: Document `fw ctl affinity -l -r -v`, `fw ctl multik stat`, and `mq_mconfig -s` before changes. If an affinity override or `mq_mconfig` change causes NUMA thrashing or drops on a Standby node, revert `mq_mconfig` or restore previous CoreXL instance count via `cpconfig`, reboot the Standby unit cleanly, and confirm `ClusterXL` `Ready` state before allowing traffic.'
    ],
    cliConfigs: [
      {
        title: 'Inspect CoreXL `fwk` vs SND Load, NIC Affinity & Multi-Queue State',
        platform: 'Check Point Gaia R81.20 / R82 (Expert Mode Read-Only)',
        code: `# 1. Inspect CoreXL instances, packet distribution & active connections per fwk
fw ctl multik stat
fw ctl multik gconn -s

# 2. Check NIC IRQ -> SND core affinity & HyperThreading/NUMA mapping
fw ctl affinity -l -r -v
cat /proc/interrupts | grep -E "eth|mlx|i40e|ixgbe" | head -n 30

# 3. Audit NIC Multi-Queue status & drop counters
mq_mconfig -s
netstat -ni
# Real-time visual dashboard: cpview -> CPU / Network / CoreXL`
      },
      {
        title: 'Verify Dynamic Dispatching & Safely Queue Multi-Queue Tuning on Standby',
        platform: 'Check Point Gaia R81.20 / R82 (Expert Mode — Maintenance Window)',
        code: `# Inspect whether Dynamic Dispatching is active across CoreXL workers
fw ctl multik dynamic_dispatching get_mode

# Enable Multi-Queue across active 10G/25G data interfaces (requires reboot!)
# mq_mconfig -a
# cpconfig  -> Adjust CoreXL FW instances on Standby unit, then reboot cleanly`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `fw ctl multik stat` lists balanced `Conns` and `Peak` across `fw_0..fw_11`, `mq_mconfig -s` confirms multi-queue `On` across all 10G/25G data interfaces, and `cat /proc/interrupts` shows RX queues distributed across SND cores.',
    comparisonTable: {
      title: 'Check Point CoreXL Bottleneck Signatures & Fixes',
      headers: ['Symptom in `cpview` / `top`', 'Root Cause', 'Corrective Action'],
      rows: [
        ['1 SND core at 100%, other SNDs idle, `fwk` < 20%', 'Single-queue NIC pinning or Multi-Queue (`mq_mconfig`) disabled', 'Enable `mq_mconfig -a` (maintenance reboot) & align RSS queues'],
        ['All SND cores at 95%, all `fwk` cores < 25%', 'High SecureXL offload saturating too few SND dispatchers', 'Reduce `fwk` count in `cpconfig` to give more cores to SND'],
        ['All `fwk` cores at 95%, SND cores < 20%', 'Heavy TLS Inspection / IPS / F2F saturating workers', 'Increase `fwk` count, fix broken SecureXL templates, enable Dynamic Dispatcher'],
        ['Single `fwk` core at 99%, sibling `fwk` < 30%', 'Static hash collision on heavy elephant flows', 'Enable Dynamic Dispatcher (`fw ctl multik dynamic_dispatching on`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Packet drops (`rx_missed` / `cpview` SoftIRQ spikes) start at just 1.8 Gbps on a 24-core appliance with 6 SND cores allocated',
        causes: [
          'NIC Multi-Queue (`mq_mconfig`) was disabled (or only 1 RSS queue configured on VM NIC), forcing 100% of interrupts on `eth1` onto CPU core `0`.'
        ],
        resolution: [
          'Run `fw ctl affinity -l -r -v` and `cat /proc/interrupts` to verify only 1 IRQ queue exists for `eth1`.',
          'Enable Multi-Queue via `mq_mconfig -a` on the Standby member during maintenance, reboot, and confirm all SND cores now process RX interrupts.'
        ]
      },
      {
        symptom: 'Enabling HTTPS Inspection pushed CPU usage of every `fwk` worker to 98% while cores `0–3` (SND) stay below 15%',
        causes: [
          'Gateway was provisioned with too many SND cores relative to heavy `fwk` TLS inspection load.'
        ],
        resolution: [
          'Verify `fw ctl multik stat` vs `cpview` CPU per core, adjust `cpconfig` CoreXL instance count on Standby to shift cores from SND to `fwk`, and exclude trusted/pinned streaming CDNs cleanly from HTTPS decryption.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'If `cpview` shows SND cores at 95% and CoreXL `fwk` instances at 15%, what kind of traffic is dominating and how do you tune CoreXL?',
        a: 'Mostly **SecureXL-accelerated Fast Path** traffic (high PPS/CPS routed cleanly through SND/SecureXL without hitting `fwk`). Increasing `fwk` cores would actually *hurt* performance by starving SND! Reduce `fwk` instance count in `cpconfig` (giving more cores to SND) and verify `mq_mconfig` Multi-Queue is enabled.',
        difficulty: 'Principal'
      },
      {
        q: 'Why can enabling NIC Multi-Queue (`mq_mconfig`) double gateway throughput without upgrading hardware?',
        a: 'Without Multi-Queue, a NIC sends all RX hardware interrupts to one single CPU core (one SND instance), creating a single-core SoftIRQ ceiling regardless of total cores. `mq_mconfig` activates multiple RSS queues mapped across all SND cores.',
        difficulty: 'Senior'
      },
      {
        q: 'What problem does Check Point CoreXL Dynamic Dispatcher solve?',
        a: 'Static 5-tuple hashing can assign several elephant/heavy-TLS streams onto the same `fwk` core by chance, pinning it at 100% while sibling workers sit idle. Dynamic Dispatcher evaluates live worker utilization and assigns new `F2F` connections to the least busy `fwk` instance.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Correlate `cpview` Core Utilization with `fw ctl multik stat` & IRQs',
      objectives: [
        'Distinguish SND vs `fwk` cores via `fw ctl affinity -l -r -v`.',
        'Verify Dynamic Dispatcher mode and Multi-Queue queue distribution.'
      ],
      steps: [
        'Run `fw ctl multik stat` and `fw ctl affinity -l -r -v` on a Check Point lab gateway and map which CPU IDs are `fwk` vs `eth*` IRQs.',
        'Generate mixed accelerated vs IPS/F2F traffic and observe which team of cores scales in `cpview`.',
        'Document safe Standby-first steps and rollback procedure before altering `cpconfig` core counts.'
      ]
    },
    references: [
      { label: 'Check Point R82 Security Gateway Guide — CoreXL Multi-Core Architecture', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityGateway_Guide/Content/Topics-FWG/CoreXL.htm' },
      { label: 'Check Point R82 Performance Tuning — fw ctl multik', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_PerformanceTuning_AdminGuide/Content/Topics-PTG/CLI/fw-ctl-multik-and-fw6-ctl-multik.htm' }
    ]
  });

  addTopic(catCP, subCPAdv, {
    id: 'svc-cp-smartconsole-policy-layers',
    title: 'Check Point SmartConsole Policy Architecture: Ordered vs Inline Layers, Updatable Objects, MDS & `mgmt_cli` GitOps',
    level: 'Principal',
    studyTime: '2.5h',
    reviewDate: '2026-12-18',
    tags: ['Check Point', 'SmartConsole', 'Inline Layer', 'Updatable Objects', 'MDS', 'mgmt_cli', 'Policy'],
    designBrief: 'Structure multi-team Check Point Rulebases cleanly using Ordered vs Inline Layers, dynamic Updatable Objects for SaaS/Cloud feeds, Multi-Domain Server (MDS) global/local policy inheritance, and atomic mgmt_cli API automation.',
    overview: 'Flat 2,000-line Check Point rulebases quickly become unmaintainable when networking, branch SD-WAN, and application teams edit the same table. Check Point R81.20/R82 addresses this through **Ordered Policy Layers** (sequential multi-checkpoint evaluation), **Inline Policy Layers** (sub-rulebases gated by a parent rule, with explicit **`Implicit Cleanup`** behavior traps!), **Updatable Objects** (live cloud-synced AWS/Azure/Microsoft 365 IP feeds), and **Multi-Domain Server (MDS)** global-before/after inheritance—all programmable via **`mgmt_cli`** REST APIs.',
    keyConcepts: [
      {
        term: 'Ordered Layers vs Inline Layers (`Implicit Cleanup: Drop` vs `Accept`)',
        detail: 'In **Ordered Layers**, a packet MUST match an `Accept` rule in Layer 1 *and* Layer 2 *and* Layer 3 independently (`AND` logic). In an **Inline Layer**, only packets matching the **Parent Rule** enter the sub-layer (`OR`/branch logic); crucially, the default Implicit Cleanup of a newly created Inline Layer is **`Drop`** (unless switched to `Accept` or an explicit final `Cleanup` rule logs drops!).'
      },
      {
        term: 'Updatable Objects vs Dynamic Objects',
        detail: '**Updatable Objects** (`Microsoft 365`, `AWS`, `Azure`, `TOR` feeds updated automatically from Check Point Cloud Services) eliminate brittle manual IP lists for SaaS bypass/routing. **Dynamic Objects** resolve locally on each gateway (`dynamic_objects`)—ideal for gateway-specific interface/VPN ranges shared inside one unified Global Policy.'
      },
      {
        term: 'Multi-Domain Security Management (MDS): Global vs Domain Assignment',
        detail: 'MDS separates tenants or regions into isolated **Domain Management Servers (`CMA`s)** while pushing corporate security baselines via a **Global Policy** (`Global Pre` rules before Domain rules, `Global Post` rules after) so local admins cannot delete mandatory corporate blocks.'
      },
      {
        term: '`mgmt_cli` Publish -> Verify -> Install Session Lifecycle',
        detail: 'Every SmartConsole / `mgmt_cli` edit runs inside an isolated **Session** until **`publish`** commits it to the SMS PostgreSQL database, followed by **`verify-policy`** and **`install-policy`**. Un-published concurrent sessions hold object locks (`Locked by another admin`) unless discarded or taken over safely.'
      }
    ],
    architectureDetails: [
      'Why Ordered Layers Enforce Zero-Trust Separation of Duties: Placing `Firewall Access Control` in Ordered Layer 1 and `Application Control / URL Filtering` in Ordered Layer 2 prevents a team editing Layer 2 URL rules from accidentally opening a new TCP/IP port blocked at Layer 1—both layers must `Accept` independently.',
      'Preconditions & Operational Risk Warning: Never hit `Install Policy` on multiple gateways without checking `Revision / Changes` (`show-changes` via `mgmt_cli`) when another admin left half-finished edits, and never forget that setting a brand-new Inline Layer’s Implicit Cleanup to `Drop` WITHOUT an explicit `Log` cleanup rule silently drops traffic with zero entries in SmartLog!',
      'Updatable Objects Cloud Reachability Dependency: Because Updatable Objects refresh via Check Point Cloud (`updates.checkpoint.com`), verify SMS and Gateway `HTTPS` management proxy reachability (`curl_cli` / `autoupdater`); stale feeds during proxy outages freeze at the last valid cached list rather than failing open.',
      'Deterministic Rollback: Check Point automatically snapshots Policy Revisions (`Database Revisions` / `Policy Installation History`). If an `install-policy` breaks critical traffic, open SmartConsole -> `Install Policy` -> select the exact prior working **Policy Revision** (or run `mgmt_cli revert-to-revision`), install onto the target gateway/cluster, and confirm rule hit restoration in SmartLog.'
    ],
    cliConfigs: [
      {
        title: 'Atomic `mgmt_cli` Session Workflow: Add Rule, Verify, Publish & Install (Plus Revision Audit)',
        platform: 'Check Point R82 Management API (`mgmt_cli` on SMS / API Client — Lab Example)',
        code: `# 1. Authenticate cleanly into an isolated management session
mgmt_cli login user api_automation > /tmp/cp_sid.txt

# 2. Verify Updatable Object cache & policy readiness before edits
mgmt_cli show updatable-objects-repository-content limit 10 -s /tmp/cp_sid.txt

# 3. Add explicit rule inside an Inline Layer, verify, publish & install
mgmt_cli add access-rule layer "Inline_App_Finance" position "top" \\
  name "Allow_M365_Finance" source "Net_Finance_Workstations" \\
  destination "Microsoft 365 Services" service "HTTPS" action "Accept" track "Log" -s /tmp/cp_sid.txt

mgmt_cli verify-policy policy-package "Standard_Corp_DC" -s /tmp/cp_sid.txt
mgmt_cli publish -s /tmp/cp_sid.txt
mgmt_cli install-policy policy-package "Standard_Corp_DC" access true targets "GW-DC-Cluster" -s /tmp/cp_sid.txt
mgmt_cli logout -s /tmp/cp_sid.txt`
      },
      {
        title: 'Inspect Installed Policy Revision, Dynamic Objects & Layer Order on Gateway',
        platform: 'Check Point Gaia R82 Gateway (Expert Mode Read-Only)',
        code: `fw stat
fw ctl get int fwx_max_conns
dynamic_objects -l
# Check Updatable Object sync status on Management / Gateway:
# autoupdatercli show`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `mgmt_cli verify-policy` returns `0` errors (`no shadowed rules`), `install-policy` succeeds cleanly on both ClusterXL members, and `fw stat` prints the exact matching installation timestamp and policy package name across peers.',
    comparisonTable: {
      title: 'Check Point Policy Structuring Options Compared',
      headers: ['Construct', 'Evaluation Semantics', 'Default Implicit End Action', 'Ideal Enterprise Use'],
      rows: [
        ['Ordered Layer', 'Sequential `AND` across layers (packet must pass ALL layers)', 'Configurable (`Drop` default on Network; `Accept` optional on App)', 'Strict separation between L3/L4 Firewall Team & L7 App/URL Team'],
        ['Inline Layer', 'Branch `IF-parent-matches -> sub-rules`', '**`Drop`** by default (can silently drop without logs!)', 'Per-zone / per-app micro-policies without evaluating 2,000 global rows'],
        ['Updatable Object', 'Cloud-updated SaaS/Cloud IP/domain lists', 'N/A (used inside Source/Dest)', 'AWS, Azure, Office 365, Cloudflare & Geo/TOR dynamic feeds'],
        ['Global Policy (MDS)', 'Shared Global Pre / Post wrapper around Domain policy', 'Domain-inherited', 'Enforcing CISO mandatory blocks across 30+ regional CMAs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'HTTPS traffic matches Parent Rule #12 (`Action: Inline Layer`), yet packets vanish with zero drop logs in SmartLog',
        causes: [
          'The Inline Layer ended with `Implicit Cleanup: Drop` (without a visible logged final `Any Any Drop Log` rule inside the sub-layer), silently discarding unmatched sub-rules.'
        ],
        resolution: [
          'Open the Inline Layer in SmartConsole, add an explicit bottom rule `Any -> Any -> Drop -> Track: Log` (or change Implicit Cleanup to `Accept` ONLY if intended as an exception filter), publish, and install.'
        ]
      },
      {
        symptom: '`mgmt_cli publish` or SmartConsole install fails with `Object <X> is locked by session <Y>`',
        causes: [
          'An automation script crashed before calling `publish`/`discard` or an admin left an un-published GUI session open editing the same object.'
        ],
        resolution: [
          'Run `mgmt_cli show sessions details-level full` to inspect uncommitted changes inside the locked session; discard abandoned test sessions cleanly or coordinate takeover before installing.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Contrast Check Point **Ordered Layers** vs **Inline Layers**—when does a misconfigured Inline Layer cause silent drops?',
        a: 'In **Ordered Layers**, packets pass through every enabled layer sequentially and must be accepted by ALL of them (`AND` semantics). In an **Inline Layer**, packets only enter the sub-layer when they hit its Parent Rule—and because new Inline Layers default to an unlogged **Implicit Drop** at the bottom, forgetting an explicit logged Cleanup rule causes silent drops.',
        difficulty: 'Principal'
      },
      {
        q: 'Why does `mgmt_cli` require both `publish` AND `install-policy`, unlike editing a local FortiGate or PAN-OS firewall?',
        a: 'Check Point Management Server (SMS) keeps changes isolated in a versioned admin session database (`PostgreSQL`). `publish` merges the session into the SMS database (`Revision`), making it visible to peers; `install-policy` compiles that package into `.pf` / kernel tables and pushes it over SIC to target gateways.',
        difficulty: 'Senior'
      },
      {
        q: 'How do **Updatable Objects** reduce operational risk compared to manually maintained FQDN or subnet groups for Microsoft 365 / AWS?',
        a: 'Updatable Objects subscribe directly to Check Point Cloud metadata feeds refreshed automatically (`autoupdater`), eliminating stale IP breakages and manual ticket churn whenever cloud providers rotate hundreds of `/24` egress ranges.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Enforce Clean Inline Cleanup Logging & Ordered Layer Precedence',
      objectives: [
        'Prove that Ordered Layer 1 blocks traffic even if Ordered Layer 2 has `Any Any Accept`.',
        'Fix silent Implicit Cleanup drops inside an Inline Layer.'
      ],
      steps: [
        'Configure Ordered Layer 1 (`Network`) denying `TCP/8080`, while Ordered Layer 2 (`App Control`) allows `Any`; verify `TCP/8080` drops at Layer 1.',
        'Create an Inline Layer for `DMZ-Web`, send an unpermitted port, verify SmartLog shows NO drop log when explicit cleanup is omitted, then add an explicit `Drop + Log` cleanup rule and re-verify log visibility.'
      ]
    },
    references: [
      { label: 'Check Point R82 Security Management — Ordered Layers and Inline Layers', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/Content/Topics-SECMG/Ordered-Layers-and-Inline-Layers.htm' },
      { label: 'Check Point R82 CLI Reference — mgmt_cli', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_CLI_ReferenceGuide/Content/Topics-CLIG/MDSG/mgmt_cli.htm' }
    ]
  });

  addTopic(catCP, subCPAdv, {
    id: 'svc-cp-nat-order-proxyarp',
    title: 'Check Point NAT Pipeline: Automatic vs Manual NAT Priority, NAT Merge, `local.arp` Proxy-ARP & Pre/Post-NAT `fw monitor`',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Check Point', 'NAT', 'Manual NAT', 'Automatic NAT', 'local.arp', 'Proxy ARP', 'fw monitor'],
    designBrief: 'Resolve Check Point NAT shadow bugs across Manual/Automatic/Merge tables, distinguish Pre-NAT Security Policy matching from Post-NAT routing, configure Gaia Proxy-ARP vs local.arp reliably, and capture 4-point fw monitor traces.',
    overview: 'Check Point NAT bugs confuse engineers migrating from PAN-OS or Junos SRX because **Security Policy ALWAYS evaluates Pre-NAT Source and Pre-NAT Destination IPs** (in the inbound `fw VM`), while **Manual NAT vs Automatic NAT** rules follow a rigid multi-bucket evaluation order (`Manual Pre-Auto` -> `Automatic Static` -> `Automatic Hide` -> `Manual Post-Auto`) combined with a **NAT Merge** setting! Omitting **Proxy-ARP** (configured cleanly in Gaia `clish` or `local.arp`) or breaking **Anti-Spoofing** silently drops inbound NAT VIPs before a single hit increments.',
    keyConcepts: [
      {
        term: 'Check Point Packet Order: Pre-NAT Policy vs NAT vs Post-NAT Route',
        detail: 'Inbound packet arrives (`i` in `fw monitor`) -> **Anti-Spoofing** -> **Security Policy** (matches **Pre-NAT Source + Pre-NAT Destination IP**!) -> **NAT Translation** (`I` in `fw monitor`!) -> Routing lookup uses **Post-NAT Destination IP** -> Egress (`o`/`O`). Unlike Junos SRX/PAN-OS zones, Check Point Security Policy matches the **public VIP** (`203.0.113.50`) rather than the private DMZ server IP!'
      },
      {
        term: 'Exact NAT Rulebase Precedence (4 Buckets)',
        detail: '1) **Manual NAT rules placed ABOVE Automatic NAT** (top-to-bottom), 2) **Automatic Static NAT** (longest-prefix/alphabetical), 3) **Automatic Hide NAT** (network/gateway objects), 4) **Manual NAT rules placed BELOW Automatic NAT**. Placing a broad Hide NAT override in Bucket 1 shadows VPN exempt rules in Bucket 4 unless VPN `No-NAT` sits higher in Bucket 1!'
      },
      {
        term: 'NAT Merge (`Automatic ARP` + `Translate Destination on Client Side`)',
        detail: 'Check Point defaults to **`Translate destination on client side`** (DNAT executes before routing on inbound!) and **`Automatic ARP`** (gateway auto-replies ARP for Automatic NAT public VIPs if Global Properties `Merge manual proxy ARP configuration` is enabled!). For **Manual Static/DNAT**, ALWAYS add an explicit Gaia Proxy-ARP entry (`add arp proxy ...`) or `$FWDIR/conf/local.arp`!'
      },
      {
        term: '4-Point `fw monitor` Inspection (`i`, `I`, `o`, `O`)',
        detail: '`fw monitor -e "accept host(203.0.113.50) or host(172.16.50.10);"` prints four capture checkpoints per direction: `i` (pre-inbound VM), `I` (post-inbound VM / post-DNAT), `o` (pre-outbound VM), `O` (post-outbound VM / post-SNAT)—proving at which exact kernel checkpoint Check Point rewrote or dropped the packet.'
      }
    ],
    architectureDetails: [
      'Why Static 1:1 NAT Fails Over VPN Without `No-NAT` Ordering: If an Automatic Hide NAT sits on an internal `/16` object while a partner site-to-site VPN expects un-NATted private IPs, Check Point matches the VPN `No-NAT` ONLY if placed as a **Manual NAT rule in Bucket 1 (above Automatic rules)**—or via Global Properties `Don’t hide internal networks behind the Gateway` for specific VPN communities.',
      'Gaia CLI Proxy-ARP vs Legacy `local.arp`: On R80.20+, configuring Proxy-ARP cleanly inside **Gaia Clish (`add arp proxy ipv4-address <vip> interface <ext_if>`)** stores entries inside `dbset`, persists cleanly across Gaia snapshots/ClusterXL sync, and shows transparently in `show arp proxy all`—prefer Gaia `add arp proxy` over hand-editing `$FWDIR/conf/local.arp` on cluster members unless legacy manual MAC matching is required.',
      'Preconditions & Operational Risk Warning: Never enable **`Manual NAT` source+destination wildcard rules** in Bucket 1 without explicit `Original` IP/Service filters—even a single mis-scoped `Original Dest = Any` Manual NAT rule silently breaks management SSH/SIC or cluster heartbeat traffic! Always keep `SIC` and `ClusterXL` VIPs out of NAT buckets.',
      'Deterministic Rollback: Export current NAT rulebase (`mgmt_cli show nat-rulebase`) and Gaia Proxy-ARP (`clish -c "show arp proxy all"`). If a NAT edit breaks outbound or VIP flows, disable/revert the modified Manual NAT rule in SmartConsole (`Install Policy` -> prior revision) or remove the broken Gaia Proxy-ARP (`delete arp proxy ipv4-address <vip>`).'
    ],
    cliConfigs: [
      {
        title: 'Gaia Proxy-ARP, `fw monitor` 4-Point Pre/Post-NAT Trace & Connection Table Check',
        platform: 'Check Point Gaia R82 (`clish` & Expert Mode — Example / Diagnostic)',
        code: `# 1. Configure persistent Proxy-ARP for Manual Static/DNAT VIP in Gaia Clish
clish -c "add arp proxy ipv4-address 203.0.113.50 interface eth0 real-ipv4-address 203.0.113.2"
clish -c "save config"
clish -c "show arp proxy all"

# 2. Verify live 4-point NAT transformation in kernel (i -> I -> o -> O)
fw monitor -F "203.0.113.50,0,0,443,0" -F "172.16.50.10,0,0,8443,0" -p all -l 100

# 3. Inspect NAT rule hit counters & xlate state inside active connection table
fw tab -t fwx_alloc -u | head -n 30
fw tab -t connections -u | grep -E "203\.0\.113\.50|172\.16\.50\.10"`
      },
      {
        title: 'Verify Anti-Spoofing Topology & Automatic ARP Merge Flags on Gateway',
        platform: 'Check Point Gaia R82 (Expert Mode Read-Only)',
        code: `fw ctl get int fwx_do_proxy_arp
fw ctl get int fw_allow_simultaneous_ping
# Inspect interface Anti-Spoofing networks compiled onto eth0 / eth1:
fw getifs
fw ctl pstat`
      }
    ],
    expected: 'Simulated evidence (Example trace): `fw monitor` displays `i` hitting `203.0.113.50:443`, `I` rewritten to `172.16.50.10:8443` (DMZ server), and `o`/`O` forwarding out DMZ interface; `show arp proxy all` confirms `203.0.113.50` answered on `eth0`.',
    comparisonTable: {
      title: 'Check Point vs PAN-OS vs Junos SRX Policy NAT Evaluation',
      headers: ['NGFW Platform', 'Security Policy Checks Source IP As...', 'Security Policy Checks Dest IP As...', 'Manual Proxy-ARP Requirement'],
      rows: [
        ['Check Point R82', '**Pre-NAT** Source IP', '**Pre-NAT** Destination VIP (`203.0.113.50`)', 'Gaia `add arp proxy` / `local.arp` for Manual NAT'],
        ['Palo Alto PAN-OS', '**Pre-NAT** Source IP', '**Pre-NAT** Destination VIP (with **Post-NAT Zone**)', 'ARP automatic only when NAT matches untrust interface IP/subnet properly (check `proxy-arp`)'],
        ['Juniper Junos SRX', '**Pre-NAT** Source IP', '**Post-NAT** Private Server IP (`172.16.50.10`)', 'Explicit `security nat proxy-arp` required for ALL non-interface NAT VIPs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Converted an Automatic Static NAT rule to Manual NAT for custom port translation (`443 -> 8443`), and inbound traffic stopped completely with zero policy hits',
        causes: [
          'Check Point creates **Automatic ARP** entries automatically ONLY for Automatic NAT objects—Manual NAT rules require an explicit Gaia Proxy-ARP entry (`add arp proxy`) or `$FWDIR/conf/local.arp`!'
        ],
        resolution: [
          'Check ISP router ARP table (`Incomplete`) and `clish -c "show arp proxy all"`.',
          'Add `add arp proxy ipv4-address 203.0.113.50 interface eth0` on both ClusterXL nodes (or via SmartConsole Automatic ARP merge checks) and save.'
        ]
      },
      {
        symptom: 'An engineer migrated from Junos SRX to Check Point and wrote the Check Point Security Policy matching the internal server object (`172.16.50.10`)—causing Cleanup Rule Drops',
        causes: [
          'Check Point Security Policy matches **Pre-NAT** Destination (`203.0.113.50`) rather than Post-NAT (`172.16.50.10`).'
        ],
        resolution: [
          'Run `fw ctl zdebug + drop` to see drops matching `203.0.113.50`, update the Security Policy Destination to the public VIP object (`203.0.113.50`), and re-install.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'An engineer moves from Palo Alto/Junos SRX to Check Point and configures an inbound DNAT rule—which destination IP must the Check Point Security Policy permit?',
        a: 'In Check Point, **Security Policy always matches Pre-NAT Source and Pre-NAT Destination (`203.0.113.50`)**, because inbound DNAT runs *after* Security Policy evaluation (between `i` and `I` / routing). That is the opposite of Junos SRX (post-NAT destination IP) and distinct from PAN-OS (pre-NAT IP + post-NAT zone).',
        difficulty: 'Principal'
      },
      {
        q: 'Why does Manual NAT in Check Point often show `0` hits when Automatic Static NAT worked fine for the exact same public IP?',
        a: 'SmartConsole auto-generates Proxy-ARP replies ONLY for **Automatic NAT** rules. Moving to **Manual NAT** (for example, to add port translation `443 -> 8443` or custom exemptions) skips automatic ARP unless you configure Gaia Proxy-ARP (`add arp proxy`) or `$FWDIR/conf/local.arp`.',
        difficulty: 'Senior'
      },
      {
        q: 'In `fw monitor`, what happens between capture points `i` and `I` vs `o` and `O`?',
        a: '`i` captures the frame entering the inbound `fw VM` chain (pre-policy, pre-DNAT); `I` captures after inbound `fw VM` (post-policy and post-client-side DNAT). Outbound, `o` sits pre-outbound VM and `O` sits post-outbound VM (showing final Source NAT / post-SNAT IP).',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Prove Pre-NAT Policy Matching & Manual Proxy-ARP Using `fw monitor`',
      objectives: [
        'Trace `203.0.113.50:443 -> 172.16.50.10:8443` across `i`, `I`, `o`, and `O` in `fw monitor`.',
        'Verify Manual Proxy-ARP resolution in Gaia Clish.'
      ],
      steps: [
        'Configure a Manual NAT rule mapping `203.0.113.50:443 -> 172.16.50.10:8443` and initially write the Security Policy permitting `172.16.50.10` (intentional error) without `add arp proxy`.',
        'Observe `Incomplete` ARP upstream, add `add arp proxy` in Gaia Clish, then observe `fw ctl zdebug + drop` dropping `203.0.113.50` at the Access Control Cleanup rule.',
        'Switch Security Policy Destination to `203.0.113.50`, install policy, and confirm `fw monitor` displays `i` (`203.0.113.50:443`) -> `I` (`172.16.50.10:8443`).'
      ]
    },
    references: [
      { label: 'Check Point R82 Security Management — Configuring the NAT Policy', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/Content/Topics-SECMG/Configuring-NAT-Policy.htm' },
      { label: 'Check Point R82 Security Management — Automatic and Proxy ARP', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/Content/Topics-SECMG/Automatic_and_Proxy_ARP.htm' },
      { label: 'Check Point R82 CLI Reference — fw monitor', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_CLI_ReferenceGuide/Content/Topics-CLIG/FWG/fw-monitor.htm' }
    ]
  });

  addTopic(catCP, subCPAdv, {
    id: 'svc-cp-ipsec-vpn-communities',
    title: 'Check Point Site-to-Site IPsec VPN: Star vs Meshed Communities, Route-Based VTI vs Domain-Based `user.def` & `vpn tu`',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Check Point', 'IPsec', 'VPN', 'VTI', 'Star Community', 'ike.elg', 'vpnd', 'vpn tu'],
    designBrief: 'Architect multi-branch Star and Meshed VPN Communities cleanly, decide between Domain-Based encryption domains and Route-Based VTI + BGP, avoid Supernet Proxy-ID collapses across non-Check-Point peers, and troubleshoot IKEv2 via vpn tu and ike.elg.',
    overview: 'Check Point defaults to **Domain-Based IPsec VPN** driven by **`VPN Communities`** (`Star` or `Meshed`) and each gateway’s **Encryption Domain**, unlike PAN-OS/FortiGate/Junos which favor **Route-Based Virtual Tunnel Interfaces (`vpntX`)**. That fundamental difference triggers Check Point’s most infamous third-party VPN outage: Check Point tries to aggregate subnets into a single **Supernet Proxy-ID** or fails Phase 2 traffic-selector negotiation (`TS_UNACCEPTABLE`) against Palo Alto/Cisco peers unless configured with **Per-Subnet** pairs or **Route-Based VTIs**!',
    keyConcepts: [
      {
        term: 'Star vs Meshed VPN Communities & Spoke-to-Spoke (`Route through center`)',
        detail: 'A **Meshed Community** builds full-mesh SAs between all peers. A **Star Community** locks Center Gateways (`HQ`) to Satellites (`Branches`); enabling **`Allow traffic between Satellite Gateways`** routes branch-to-branch traffic through HQ Hubs *provided* HQ routing and community policies allow hairpinning across the VPN zone.'
      },
      {
        term: 'Domain-Based Encryption Domain vs Route-Based VTI (`vpntX`)',
        detail: 'Domain-Based VPN matches traffic entering/leaving each gateway’s **VPN Domain** object and encrypts without explicit `st0`/`vpnt` routing interfaces. **Route-Based VPN** adds Gaia **`vpnt<id>`** numbered/unnumbered interfaces so **BGP/OSPF** drives dynamic failover over dual-ISP tunnels—essential for SD-WAN/cloud Azure/AWS peers (`0.0.0.0/0` Phase 2 selector!).'
      },
      {
        term: 'Third-Party Phase 2 Trap (`One IPsec SA per Subnet Pair` vs `Supernet`)',
        detail: 'By default in Domain-Based mode, Check Point tries to optimize SAs (`One VPN tunnel per gateway pair` -> `0.0.0.0/0` or summarized supernet Proxy-IDs!). Strict policy-based peers (ASA, older SRX, strongSwan) immediately reject mismatched Proxy-IDs (`TS_UNACCEPTABLE`) unless switched to **`One VPN tunnel per subnet pair`** (or converted to Route-Based `0.0.0.0/0`).'
      },
      {
        term: 'IKE/IPsec Triage Tools (`vpn tu`, `ike.elg`, `vpnd.elg`, `vpn debug`)',
        detail: '`vpn tu` interactively displays and clears specific peer Phase 1/Phase 2 SAs cleanly without bouncing other branches (`cpview` -> VPN). `$FWDIR/log/ike.elg` (generated via `vpn debug ikeon`) reveals exact vendor transform-set/Proxy-ID mismatches.'
      }
    ],
    architectureDetails: [
      'Why Overly Broad VPN Domain Objects Hijack Local/Internet Traffic: Never leave `VPN Domain` set to `All IP Addresses behind Gateway` (`Topology -> Calculate automatically`) when a gateway connects to partner networks or Cloud/Internet default routes—a new branch route inside the topology automatically pulls unintended subnets into VPN encryption! Always bind an explicit manual **Group object** (`Grp_VPN_Domain_SiteA`) representing ONLY intended internal CIDRs.',
      'Preconditions & Operational Risk Warning: Never edit `user.def.NGX` (`max_subnet_for_range`, `subnet_for_range_and_peer`) globally without documenting which specific third-party peer requires non-standard subnet compression (`Global Properties -> VPN -> Tunnel Management` per community is cleaner in R82!). Also remember: running `vpn debug on` without `vpn debug off` afterward fills `/var/log` rapidly on busy VPN hubs.',
      'Route-Based VTI Requirement on Both ClusterXL Members: Every `vpnt<id>` interface MUST exist identically in Gaia Clish (`add vpn tunnel <id> type numbered ...`) on BOTH ClusterXL Active and Standby members (`cluster` topology sync) before SmartConsole `Get Interfaces with Topology` sees the VTI!',
      'Deterministic Rollback: Run `vpn tu` -> option `7` (delete single peer IKE+IPsec SAs) to force clean renegotiation without disturbing 100 other branch tunnels. If a newly added subnet breaks Phase 2 against a partner, revert the manual VPN Domain group change in SmartConsole, re-install policy, and delete ONLY that peer’s SAs via `vpn tu`.'
    ],
    cliConfigs: [
      {
        title: 'Gaia Route-Based VTI (`vpnt10`) Setup & IKE/IPsec Peer Diagnostics',
        platform: 'Check Point Gaia R82 (`clish` & Expert Mode — Documentation-verified example)',
        code: `# 1. Create Numbered Route-Based VTI in Gaia Clish (repeat identically on ClusterXL Peer 2!)
clish -c "add vpn tunnel 10 type numbered local 169.254.10.1 remote 169.254.10.2 peer PAN-HUB-01"
clish -c "set interface vpnt10 mtu 1400"
clish -c "save config"

# 2. Expert Mode: Inspect active IKE/IPsec SAs cleanly via non-destructive CLI
vpn tu tlist
vpn tu list | grep -A 8 "198.51.100.25"

# 3. Enable targeted IKEv2 debug for 60s -> inspect -> MANDATORY disable
vpn debug ikeon
# Reproduce handshake, inspect $FWDIR/log/ike.elg (readable via IKEView or grep TS_), then:
vpn debug ikeoff`
      },
      {
        title: 'Inspect `vpnd` Process, Active Encryption Domain & Dropped VPN Packets',
        platform: 'Check Point Gaia R82 (Expert Mode Read-Only)',
        code: `fw tab -t ike2_sas -u
fw tab -t ipsec_sa_table -u
grep -E "TS_UNACCEPTABLE|NO_PROPOSAL_CHOSEN|INVALID_ID" $FWDIR/log/ike.elg | tail -n 20
# Delete single peer SAs cleanly via interactive menu:
# vpn tu`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `vpn tu list` confirms active Phase 1 IKEv2 (`AES-256-GCM`) and Phase 2 IPsec SAs with `inbound`/`outbound` SPIs incrementing and `vpnt10` MTU set to `1400`; deleting a single peer SA via `vpn tu` renegotiates in `< 2s` without disturbing sibling tunnels.',
    comparisonTable: {
      title: 'Check Point VPN Encapsulation & SA Granularity Options',
      headers: ['Mode', 'Phase 2 Selectors Sent', 'Dynamic Routing (BGP/OSPF)', 'Compatibility With PAN-OS / FortiGate / Cloud'],
      rows: [
        ['`One tunnel per gateway pair` (Supernet)', 'Single summarized / `0.0.0.0/0` (Domain-Based)', 'No', 'Often fails against third-party policy-based peers'],
        ['`One tunnel per subnet pair`', 'Explicit src/dst CIDR pairs per pair', 'No', 'High compatibility with legacy ASA/Policy peers (can exceed SA limits at scale)'],
        ['Route-Based VTI (`vpntX` + `0.0.0.0/0`)', '`0.0.0.0/0 <-> 0.0.0.0/0`', '**Yes (BGP / OSPF / ECMP)**', '**Best practice** for AWS/Azure, PAN-OS `st0` & FortiGate VTI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'IKEv2 Phase 1 completes against a Palo Alto partner, yet Phase 2 loops with `TS_UNACCEPTABLE` inside `$FWDIR/log/ike.elg`',
        causes: [
          'Check Point sent a Supernet / summarized Proxy-ID (`One tunnel per gateway pair`) while the Palo Alto peer enforces exact subnet Proxy-IDs or Route-Based `0.0.0.0/0` mismatch.'
        ],
        resolution: [
          'Run `vpn debug ikeon`, read exact proposed TS payloads in `ike.elg`, and either switch BOTH sides cleanly to **Route-Based VTI (`0.0.0.0/0`)** OR change Check Point Tunnel Management to **`One VPN tunnel per subnet pair`** matching the partner’s exact Proxy-IDs.'
        ]
      },
      {
        symptom: 'Adding a new `/24` subnet behind an unrelated partner router suddenly stopped local server traffic from reaching a branch VPN',
        causes: [
          'The gateway used **`Calculate automatically based on Topology`** for its VPN Domain (`All IP Addresses Behind Interface`), inadvertently sucking overlapping or external subnets into the encryption domain!'
        ],
        resolution: [
          'Create an explicit static Network Group object containing strictly valid local subnets, bind it as the **Manual VPN Domain**, re-install policy, and refresh SAs with `vpn tu`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does a Check Point gateway frequently fail Phase 2 (`TS_UNACCEPTABLE`) when peering with Cisco ASA or Palo Alto unless Tunnel Management is adjusted?',
        a: 'In Domain-Based mode, Check Point defaults to `One VPN tunnel per gateway pair` (aggregating local/remote Encryption Domains into summarized or `0.0.0.0/0` selectors). Third-party peers expecting exact per-subnet Proxy-IDs reject that selector. Fix by using Route-Based VTI (`0.0.0.0/0` on both sides) or setting `One VPN tunnel per subnet pair`.',
        difficulty: 'Principal'
      },
      {
        q: 'Why should production Check Point gateways NEVER leave `VPN Domain` set to `Calculate automatically based on Topology`?',
        a: 'Automatic topology derives the Encryption Domain from every route behind internal interfaces. If someone adds a static route (`0.0.0.0/0` or a wide partner supernet) on an internal port, Check Point attempts to encrypt traffic for unrelated external/partner networks—causing silent drops.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you reset a single hung IPsec tunnel on Check Point without disconnecting 50 healthy remote branches?',
        a: 'Never run `vpn restart` or `cpstop`! Use **`vpn tu`** (`Delete all IPsec+IKE SAs for a given peer IP`), which tears down SAs strictly for that single peer IP and triggers clean immediate renegotiation.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Convert Failed Supernet Proxy-ID to Route-Based `vpnt10` & Inspect `ike.elg`',
      objectives: [
        'Capture and diagnose `TS_UNACCEPTABLE` via `vpn debug ikeon`.',
        'Deploy identical `vpnt10` VTI interfaces across Gaia Clish and run BGP across the tunnel.'
      ],
      steps: [
        'Pair a Check Point VE (`Domain-Based Supernet`) with a strongSwan/FRR/PAN peer enforcing `/24` selectors; enable `vpn debug ikeon` and inspect `ike.elg` for `TS_UNACCEPTABLE`.',
        'Disable debug (`vpn debug ikeoff`), provision `vpnt10` (`169.254.10.1/30`, MTU `1400`) on Gaia Clish + SmartConsole, and switch the partner to Route-Based `0.0.0.0/0`.',
        'Reset strictly that peer with `vpn tu` and confirm active Phase 2 SPI encryption counters.'
      ]
    },
    references: [
      { label: 'Check Point R82 Site-to-Site VPN — Route-Based VPN (VTI)', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SitetoSiteVPN_AdminGuide/Content/Topics-VPNSG/Route-Based-VPN.htm' },
      { label: 'Check Point R82 CLI Reference — vpn tu tlist & Status', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SitetoSiteVPN_AdminGuide/Content/Topics-CLIG/VPNSG/vpn-tu-tlist.htm' }
    ]
  });

  addTopic(catCP, subCPAdv, {
    id: 'svc-cp-gaia-routing-bgp-ospf',
    title: 'Check Point Gaia Routing (`routed`), BGP/OSPF Graceful Restart, PBR & Topology Anti-Spoofing Sync',
    level: 'Principal',
    studyTime: '2.5h',
    reviewDate: '2026-12-18',
    tags: ['Check Point', 'Gaia', 'routed', 'BGP', 'OSPF', 'Anti-Spoofing', 'PBR', 'Graceful Restart'],
    designBrief: 'Configure BGP, OSPF, Route-Maps, and Policy-Based Routing cleanly in Check Point Gaia (routed), enforce non-zero-loss Graceful Restart limits, and prevent dynamic routing from triggering Anti-Spoofing drops.',
    overview: 'Routing on Check Point lives inside the **Gaia OS** (`routed` daemon configured in **`clish`** or Gaia WebUI), NOT inside SmartConsole—yet the firewall kernel enforces **Anti-Spoofing** using topology compiled inside SmartConsole! Whenever OSPF or BGP shifts a branch prefix onto a backup WAN/VTI interface without updating SmartConsole Interface Topology (`External` / `Leads to` groups), **every dynamically rerouted packet drops silently on Anti-Spoofing**!',
    keyConcepts: [
      {
        term: 'Gaia `routed` Control Plane vs `fw` Kernel Anti-Spoofing Split',
        detail: '`routed` learns OSPF/BGP routes and installs them into the Linux FIB (`ip route`). Simultaneously, SmartConsole pushes compiled Anti-Spoofing network groups per interface (`fw getifs`). If BGP re-learns `10.50.0.0/16` via backup `eth2` while SmartConsole only expects `10.50.0.0/16` on `eth1`, `fw` drops traffic!'
      },
      {
        term: 'Preventing Dynamic Anti-Spoofing Blackholes (`Specific Group` + `Allow Specific` / `Detect`)',
        detail: 'For multi-homed dynamic OSPF/BGP interfaces (`eth1` + `eth2` + `vpnt10`), NEVER rely on fixed auto-calculated subnet masks! Put a shared **Supernet / Branch Aggregate Group** inside **`Override` Anti-Spoofing (`Specific`)** on every eligible transit/VTI interface—or run `Detect` mode during staged cutover to log mismatches before `Prevent`.'
      },
      {
        term: 'ClusterXL Active/Standby Dynamic Routing (`Non-Stop Forwarding` / GR Caveats)',
        detail: 'In ClusterXL HA, ONLY the Active member participates fully (or Active advertises preferred `MED`/`AS-Path prepend` while Standby runs passive/backup or re-establishes on failover). Enabling **BGP/OSPF Graceful Restart** helps keep forwarding intact during `routed` restart ONLY when the cluster datapath survives—it does **NOT** prevent drops on hardware/link crashes (`stale` routes cause blackholes if failover lags!).'
      },
      {
        term: 'Gaia Policy-Based Routing (`pbr`) vs Check Point Security Order',
        detail: 'Gaia `set pbr table` routes packets by source IP/interface/table cleanly before/after firewall inspection without requiring VRF virtualization, making it essential for dual-ISP egress where management or specific DMZ servers must return via ISP-2.'
      }
    ],
    architectureDetails: [
      'Why Dynamic `routed` Edits Must Always Be Followed by `save config` in `clish`: Changes made in Gaia `clish` modify active `routed` and kernel routes immediately, but vanish upon reboot unless explicitly persisted with **`save config`**! Verify `show configuration` vs active `ip route` routinely.',
      'Preconditions & Operational Risk Warning: Never toggle `Anti-Spoofing` to `Prevent` on a BGP/OSPF-peered core gateway without confirming ALL redundant ECMP/backup paths share the same permissible topology group (`Specific`), and never change BGP AS numbers or OSPF router-ID (`set router-id`) mid-day (restarts active `routed` neighbor sessions!). Always configure explicit **Route Maps / Prefix-Lists** inbound and outbound so a Check Point firewall never accidentally becomes transit between two WANs.',
      'Monitoring `routed` Health Separately from `fw`: A crashing or hung `routed` process loses dynamic routes while `fw` stays up (`cpview` -> Routing). Monitor `cpstat os -f routing` and `show bgp peers` via SNMP/Syslog.',
      'Deterministic Rollback: Snapshot `clish -c "show configuration" > /var/tmp/gaia_prechg.clish` and `save config` BEFORE modifying BGP/OSPF or PBR. If a new route-map or PBR table blackholes traffic, delete the PBR rule (`delete pbr rule ...`) or restore prior `route-map` lines in `clish` and verify neighbor state in `show bgp peers` / `show ospf neighbors`.'
    ],
    cliConfigs: [
      {
        title: 'Gaia Clish BGP Route-Map, Graceful Restart, OSPF & PBR Baseline',
        platform: 'Check Point Gaia R82 (`clish` — Documentation-verified example)',
        code: `# 1. BGP ASN, Router-ID, Route-Map Prefix Protection & Peer Configuration
clish -c "set as 65120"
clish -c "set router-id 10.255.120.1"
clish -c "set routemap RM-WAN-IN id 10 on"
clish -c "set routemap RM-WAN-IN id 10 allow"
clish -c "set routemap RM-WAN-IN id 10 match network 10.0.0.0/8 between 8 and 24"
clish -c "set bgp external remote-as 65000 on"
clish -c "set bgp external remote-as 65000 peer 172.16.10.2 on"
clish -c "set bgp external remote-as 65000 peer 172.16.10.2 import-routemap RM-WAN-IN preference 10 on"
clish -c "set bgp graceful-restart on"
clish -c "save config"`
      },
      {
        title: 'Inspect Gaia `routed` BGP/OSPF Tables & Anti-Spoofing Drops Simultaneously',
        platform: 'Check Point Gaia R82 (`clish` + Expert Mode Read-Only)',
        code: `clish -c "show bgp peers"
clish -c "show ospf neighbors"
clish -c "show route summary"
clish -c "show pbr summary"
# Check if Anti-Spoofing is dropping dynamically rerouted traffic:
fw ctl zdebug + drop | grep -iE "spoof|Anti-Spoofing"`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `show bgp peers` reports `Established`, `show route` displays learned `10.0.0.0/8` prefixes cleanly filtered via `RM-WAN-IN`, and `fw ctl zdebug + drop` shows `0` Anti-Spoofing drops during primary->backup WAN reconvergence.',
    comparisonTable: {
      title: 'Check Point Gaia Dynamic Routing & Topology Controls',
      headers: ['Component', 'Configured Where', 'ClusterXL Failover Role', 'Common Failure Trap'],
      rows: [
        ['BGP / OSPF (`routed`)', 'Gaia OS (`clish` / WebUI)', 'Only Active peers fully; Standby stands ready / GR', 'Missing `save config` loses routes after reboot'],
        ['Anti-Spoofing Topology', 'SmartConsole (`Gateway -> Topology`)', 'Synced via Policy Install', 'BGP failover moves subnet to backup port -> Anti-Spoof Drop!'],
        ['PBR (`Policy-Based Routing`)', 'Gaia OS (`clish`)', 'Requires identical config on both members', 'PBR overrides main routing table even if next-hop dies unless tracked (`ping`/`route`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Primary MPLS BGP link drops and Backup ISP BGP installs all branch routes in `show route`, yet branch-to-DC traffic fails 100%',
        causes: [
          'Backup interface `eth2` had SmartConsole **Anti-Spoofing** set to a static `Internal/Specific` object excluding the branch subnets, OR `eth2` was tagged `External` while branches sit inside internal RFC 1918 space routed over private VTI/backup!'
        ],
        resolution: [
          'Confirm the drop via `fw ctl zdebug + drop` (`Address spoofing`).',
          'Update both Primary and Backup transit interface topologies in SmartConsole to allow the shared dynamic branch aggregate group (verify in `Detect` first, then `Prevent`).'
        ]
      },
      {
        symptom: 'After an unplanned reboot, all BGP neighbors and static routes disappeared from Gaia',
        causes: [
          'Engineer entered BGP/route configuration in `clish` (which activates immediately in `routed`), but exited without executing **`save config`**.'
        ],
        resolution: [
          'Restore from Gaia snapshot/backup `.clish` script, verify `show bgp peers`, and ALWAYS run `save config` + `show configuration` comparison.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why can BGP/OSPF failover across two Check Point interfaces succeed in the Gaia routing table (`show route`) yet still drop 100% of packets?',
        a: 'Gaia `routed` updates the OS routing table, while the Check Point `fw` kernel enforces **Anti-Spoofing** based on static interface topology compiled inside SmartConsole. If the backup interface’s Anti-Spoofing group omits the dynamically learned subnets, `fw` drops every rerouted packet as spoofed!',
        difficulty: 'Principal'
      },
      {
        q: 'What is the single most common human operational mistake when editing routing in Gaia `clish`?',
        a: 'Forgetting **`save config`**! Unlike IOS-XE where changes live in `running-config` transparently until `wr`, `clish` writes live changes into memory immediately; without `save config`, a cluster reboot months later wipes the entire routing update.',
        difficulty: 'Senior'
      },
      {
        q: 'Why doesn’t enabling BGP Graceful Restart on ClusterXL guarantee zero packet loss during Active->Standby failover?',
        a: 'Graceful Restart only preserves forwarding on routers whose own forwarding ASIC survives control-plane restart. If an Active ClusterXL firewall suffers hardware/link failure, neighbors holding stale routes toward the failed Active MAC/IP **extend blackholing** until timers expire unless ClusterXL GARP + fast BFD/peer convergence shifts traffic cleanly.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Reproduce Dynamic Failover Anti-Spoofing Drop & Fix Topology Sync',
      objectives: [
        'Observe `routed` reconverging BGP onto backup `eth2` while `fw` drops traffic on `Address spoofing`.',
        'Verify `save config` persistence.'
      ],
      steps: [
        'Configure two BGP paths (`eth1` primary, `eth2` backup) on a Gaia lab firewall, restricting `eth2` Anti-Spoofing strictly to its local `/30`.',
        'Shut down `eth1`, verify `10.50.0.0/16` installs via `eth2` in `show route`, then run `fw ctl zdebug + drop` to capture `Address spoofing` drops.',
        'Add `10.50.0.0/16` to `eth2` Anti-Spoofing group in SmartConsole, install policy, verify traffic restores, and run `clish -c "save config"`.'
      ]
    },
    references: [
      { label: 'Check Point R82 Gaia Advanced Routing Guide — BGP, OSPF & PBR', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_Gaia_Advanced_Routing_AdminGuide/Content/Topics-GARG/BGP.htm' },
      { label: 'Check Point R82 Security Management — NAT and Anti-Spoofing', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/Content/Topics-SECMG/NAT_and_Anti-Spoofing.htm' }
    ]
  });

  addTopic(catCP, subCPAdv, {
    id: 'svc-cp-https-inspection-identity',
    title: 'Check Point HTTPS Inspection (`Outbound`/`Inbound` Proxy CA, TLS 1.3 & Bypass) + Identity Awareness (`AD Query`/`Collector`/`pdpd`)',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Check Point', 'HTTPS Inspection', 'TLS 1.3', 'Identity Awareness', 'pdpd', 'pepd', 'AD Query'],
    designBrief: 'Deploy Check Point Outbound and Inbound HTTPS Inspection using Subordinate Enterprise CAs and Updatable Bypass Lists without breaking certificate-pinned apps, and correlate Identity Awareness sources cleanly (AD Query vs Identity Collector vs Terminal Servers).',
    overview: 'Visibility into encrypted SaaS and IPS exploits requires **HTTPS Inspection** combined with user/group context from **Identity Awareness**. Without **HTTPS Inspection**, Application Control/URL Filtering sees only SNI/server certs and IPS/Threat Emulation remain blind to encrypted malware. Simultaneously, choosing unstable WMI **AD Query** polling instead of **Identity Collector** or **Terminal Server Identity Agents** causes wrong-user identity attribution on shared VDI/Citrix hosts and triggers high domain-controller CPU load.',
    keyConcepts: [
      {
        term: 'Outbound Forward Proxy (`Sub-CA`) vs Inbound Server Inspection (`Server Cert`)',
        detail: '**Outbound Inspection** installs a Check Point Subordinate CA signed by your Enterprise PKI (`AD CS`); endpoints trust it via GPO/MDM while the gateway generates dynamic leaf certificates on the fly (using **Untrusted Certificate handling** to reject expired/revoked upstream certs!). **Inbound Inspection** imports your external server’s real TLS key/cert to inspect DMZ web servers.'
      },
      {
        term: 'Updatable Category Bypasses & Certificate Pinning Exceptions',
        detail: 'Pinning apps (Apple/Microsoft update agents, banking APIs, `AWS CLI`, corporate EDR agents) reject corporate Proxy CAs! Build structured **Bypass Rules** above your Inspect rule using **Updatable Objects / Bypass Categories** (`Financial`, `Health`, `Check Point Pinning Bypass`) + custom host exceptions (`fw debug tls` / SmartLog `Inspect Error`).'
      },
      {
        term: 'Identity Awareness Daemons: `pdpd` (Collector) vs `pepd` (Enforcer)',
        detail: '**PDP (`pdpd`)** receives login events from AD Query, Identity Collector, Captive Portal, or RADIUS/Syslog and builds `IP -> User/Group` tables. **PEP (`pepd`)** enforces Access Roles in the kernel (`fw`). Large enterprises share one dedicated **PDP Gateway** publishing identities to multiple remote PEP Enforcement Gateways (`PDP/PEP Sharing`).'
      },
      {
        term: 'Identity Collector vs Legacy AD Query vs Multi-User Hosts (MUH)',
        detail: 'Avoid polling Domain Controllers via WMI (`AD Query` breaks under WinRM hardening and scales poorly). Deploy **Check Point Identity Collector** (lightweight Security Event Log / Syslog forwarder from DCs/ISE/ClearPass!) and **Identity Agent for Terminal Servers** on Citrix/RDS hosts so multi-user sessions map per-port instead of last-login-wins!'
      }
    ],
    architectureDetails: [
      'Why TLS 1.3 Inspection Requires R81.20+ & Updated Cipher Alignment: Legacy gateways downgrade TLS 1.3 or bypass when encountering unsupported curves (`X25519` / OCSP stapling). Verify `Global Properties -> HTTPS Inspection` allows TLS 1.3 + modern ECDSA/RSA ciphers and inspect `cpstat https_inspection` for bypass-on-error spikes.',
      'Preconditions & Operational Risk Warning: NEVER enable Outbound HTTPS Inspection on a corporate branch before pushing the Check Point **Outbound CA Certificate** to 100% of workstations, Linux servers (CA bundle `/etc/pki`), and mobile MDM stores—otherwise every browser displays a critical MITM security block! Always pilot in a dedicated `Access Role` test group first.',
      'Zero-Trust Multi-Source Ordering in `pdpd`: Assign clear source priorities (`Captive Portal` / `Identity Collector` > `AD Query`) and realistic timeout TTLs so DHCP lease reassignments don’t grant User B’s laptop User A’s old Access Role permissions.',
      'Deterministic Rollback: Keep a **Top Bypass Rule** pre-staged (`Source: Pilot_Bypass_Group -> Any -> Bypass`) in the HTTPS Inspection rulebase; if a SaaS release breaks TLS, add the domain/category to the Bypass rule and install Policy (`< 30s`). For Identity Awareness lockouts, inspect `pdp monitor ip <ip>`, revert broken Access Roles to explicit network groups temporarily, or disable failing PDP source without tearing down `fw`.'
    ],
    cliConfigs: [
      {
        title: 'Inspect HTTPS Inspection Bypass Counters, TLS Errors & PDP/PEP User Mappings',
        platform: 'Check Point Gaia R82 (Expert Mode Read-Only / Diagnostic)',
        code: `# 1. Inspect HTTPS Inspection throughput, bypasses & handshake failures
cpstat https_inspection
fw ctl get int tls_allow_bypass_on_error

# 2. Query Identity Awareness PDP & PEP live IP-to-User mappings
pdp monitor ip 10.20.40.15
pdp monitor all | head -n 40
pep show user all
pdp connections status

# 3. Inspect TLS inspection & PDP logs cleanly
grep -E "tls|handshake|pin|bypass" $FWDIR/log/fwk.elg | tail -n 20`
      },
      {
        title: 'Check Multi-Domain PDP Sharing & Non-Disruptive `pdp` Debug Reset',
        platform: 'Check Point Gaia R82 (Expert Mode)',
        code: `# Verify Identity Collector / AD connections & timeout metrics
pdp status
pdp timeouts
# Clear single stale IP identity safely if DHCP reassigned:
# pdp control revoke_ip 10.20.40.15`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `cpstat https_inspection` reports active `Inspected connections` alongside clean `Bypassed` counters for pinned categories, while `pdp monitor ip 10.20.40.15` returns exact `User` + `AD Groups` mapped via `Identity Collector` (`Source: IDC`).',
    comparisonTable: {
      title: 'Check Point Identity Sources Compared',
      headers: ['Source', 'DC Load / Protocol', 'Supports Shared RDS/Citrix', 'Recommended Enterprise Role'],
      rows: [
        ['Identity Collector (IDC)', 'Low (agentless Event Collector / Syslog / ISE)', 'No (use IDC + TS Agent)', '**Primary** domain user discovery across modern AD / NAC'],
        ['AD Query (Legacy WMI)', 'High WMI/DCOM polling on DCs', 'No', 'Legacy fallback only; avoid in hardened Windows Server 2022/2025'],
        ['Identity Agent (Terminal Server)', 'Lightweight endpoint/RDS agent', '**Yes (`MUH` port allocation)**', 'Mandatory for Citrix VDI / Windows RDS jump hosts'],
        ['Captive Portal', 'Browser HTTP/SAML/RADIUS prompt', 'Single user per browser', 'Guest Wi-Fi, BYOD & fallback step-up authentication']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Linux CI runners and Python `pip`/`curl` fail with `SSL: CERTIFICATE_VERIFY_FAILED` immediately after enabling Outbound HTTPS Inspection',
        causes: [
          'Windows workstations trusted the Check Point Sub-CA via AD GPO, whereas Linux VMs/Python use `/etc/ssl/certs/ca-certificates.crt` or Python `certifi` stores lacking the internal CA!'
        ],
        resolution: [
          'Check `pdp` / source subnet rules and either push the Enterprise Root+Sub CA bundle to Linux trust stores (`update-ca-certificates`) OR add a dedicated **Bypass rule** for Linux/automation server subnets toward package repositories (`pypi.org`, `github.com`).'
        ]
      },
      {
        symptom: 'User B on a shared Citrix server suddenly receives User A’s privileged ERP Access Role in SmartLog',
        causes: [
          'Identity Collector / AD Query only tracks one `IP -> User` mapping per IP—whoever logged in last on the shared Citrix IP overwrote the previous user!'
        ],
        resolution: [
          'Verify `pdp monitor ip <citrix_ip>` shows single-user overwrite (`non-MUH`).',
          'Deploy Check Point **Terminal Servers Identity Agent** on Citrix/RDS hosts (`MUH` mode assigning unique ephemeral TCP source-port ranges per user session).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does **Identity Awareness** break on Citrix / Windows Terminal Servers unless you deploy the **Terminal Servers Identity Agent**?',
        a: 'Network-level sources like AD Query, Identity Collector, or RADIUS map `1 IP -> 1 User`. Because 40 users on one Citrix/RDS server share one IP address, the last login overwrites everyone else’s identity! The Terminal Servers Identity Agent assigns unique ephemeral port ranges per user session so `pdpd` tracks `(IP + Port) -> User`.',
        difficulty: 'Principal'
      },
      {
        q: 'Why should an enterprise avoid deploying Check Point Outbound HTTPS Inspection using a self-signed gateway CA instead of an Enterprise Subordinate CA?',
        a: 'A gateway-generated self-signed root requires pushing individual untrusted certs per firewall cluster across every endpoint and breaks cleanly when migrating clusters. Signing Check Point’s Sub-CA under your existing trusted **Enterprise AD CS Root** leverages existing endpoint trust chains across Windows/macOS/Linux.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the operational advantage of separating `pdpd` and `pepd` across multiple Check Point gateways?',
        a: 'Instead of making 30 perimeter/branch gateways each poll Active Directory or Syslog independently, 2 redundant central **PDP Gateways** collect all user logins (`IDC`/`ISE`/Captive Portal) and push compact `IP -> Group` deltas to all 30 **PEP Gateways**, slashing DC load and ensuring consistent identity tables.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Trace Pinning Bypass Failure & Validate `pdp` Identity Revocation',
      objectives: [
        'Simulate a certificate-pinned CLI tool failing behind Outbound HTTPS Inspection and remediate via Bypass rule.',
        'Inspect and revoke a stale IP-to-User record cleanly via `pdp monitor` / `pdp control`.'
      ],
      steps: [
        'Observe a test script trusting only a pinned public CA fail (`TLS alert`) when hitting an Inspected VIP; inspect `cpstat https_inspection` and SmartLog error.',
        'Add an explicit Host/Category Bypass rule above the global Inspect rule, install policy, and verify TLS success.',
        'Query `pdp monitor ip 10.20.40.15` for a synthetic user, run `pdp control revoke_ip 10.20.40.15`, and verify cleanup without restarting `pdpd`.'
      ]
    },
    references: [
      { label: 'Check Point R82 Security Management — HTTPS Inspection', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/Content/Topics-SECMG/HTTPS-Inspection.htm' },
      { label: 'Check Point R82 Identity Awareness — Configuring Identity Awareness', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_IdentityAwareness_AdminGuide/Content/Topics-IDAG/Configuring-Identity-Awareness.htm' }
    ]
  });

  addTopic(catCP, subCPAdv, {
    id: 'svc-cp-vs-panos-fortigate-matrix',
    title: 'Check Point R82 (`cpview`/`zdebug`) Deep Triage & Cross-Vendor Comparison: Check Point vs Palo Alto PAN-OS vs FortiGate',
    level: 'Architect',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Check Point', 'Palo Alto', 'Fortinet', 'cpview', 'zdebug', 'Architecture Comparison', 'Snapshots'],
    designBrief: 'Diagnose Check Point drop reasons in seconds using cpview and fw ctl zdebug + drop, execute Gaia snapshot/Take rollbacks safely, and compare Check Point R82 vs PAN-OS vs FortiOS architectural tradeoffs objectively.',
    overview: 'Senior Security Architects routinely evaluate or operate **Check Point R82**, **Palo Alto PAN-OS**, and **Fortinet FortiOS** side-by-side across M&A integrations and RFPs. Treating them as identical "next-gen firewalls" leads to fatal policy/NAT/HA design mistakes: their packet pipelines (Pre-NAT vs Post-NAT policy, **SecureXL** software/UPPAK vs **PAN SP3** FPGA/DP vs **FortiGate NP7** ASIC offload), management planes (**SmartConsole/MDS** vs **Panorama/SCM** vs **FortiManager**), and troubleshooting toolchains (**`cpview` / `fw ctl zdebug + drop`** vs **`show counter global` / `flow basic`** vs **`diagnose debug flow`**) are fundamentally distinct.',
    keyConcepts: [
      {
        term: '`cpview` + `fw ctl zdebug + drop` Live Diagnostic Trio',
        detail: '**`cpview`** provides live per-second telemetry (CPU per SND/`fwk`, drops, SecureXL %, ClusterXL `pstat`, VPN/TLS errors) with zero packet impact. When traffic drops silently in SmartLog, **`fw ctl zdebug -m fw + drop`** streams kernel drop reasons in real time (`Anti-Spoofing`, `Rulebase drop`, `TCP state`, `NAT failed`)—never leave `zdebug` running unattended on busy boxes!'
      },
      {
        term: 'Check Point Gaia Upgrades (`CDUSE` / Blink) & Snapshots',
        detail: 'Check Point upgrades via **`CDUSE` (Deployment Agent)** or **Blink** clean images, protected by local **`Gaia Snapshots`** (`add snapshot`) for major R81.20->R82 OS upgrades and **`Take` Uninstall** for Jumbo Hotfix Accumulators (`JHF`). Remember: Gaia snapshots require sufficient `/var/log` / LVM free space (`lvs` check!).'
      },
      {
        term: 'Architectural Triad: Software Acceleration (`SecureXL`) vs Custom Data Planes (`PAN SP3` / `FortiASIC`)',
        detail: '**Check Point** scales via x86 multi-core `CoreXL` + `SecureXL` (`KPPAK`/`UPPAK`) and **Maestro** hyperscale orchestrators. **Palo Alto** isolates Control Plane (`MP`) from Dataplane (`DP`) using single-pass **SP3** hardware regex/FPGA/DP cores. **FortiGate** embeds **NP7/SPU** custom ASICs offloading L4/IPsec/VXLAN in hardware directly off CPU.'
      },
      {
        term: 'Policy & Management Workflow Contrast (SMS vs Panorama vs FortiManager)',
        detail: 'Check Point separates **Database Revision (`Publish`)** from **Policy Compilation/Push (`Install`)** and supports **Pre-NAT** policy matching. Panorama manages **Device Groups + Templates** with **Pre-NAT IP / Post-NAT Zone**. FortiManager manages **ADOMs + Policy Packages** matching **Pre-NAT IPs** (VIP object matching).'
      }
    ],
    architectureDetails: [
      'When Check Point Excels vs When PAN-OS or FortiGate Wins: Check Point R82 shines in ultra-complex multi-tenant **MDS governance**, mature **Maestro** horizontal scaling across up to 52 appliances, and granular kernel/packet visibility (`fw monitor`, `zdebug`). Palo Alto excels in **App-ID** visibility, unified **SP3** single-pass throughput, and **Strata/Prisma SASE** integration. FortiGate dominates branch **SD-WAN price/performance** and **NP7** hardware IPsec/VXLAN throughput.',
      'Preconditions & Operational Risk Warning: Never run heavy `fw ctl debug` kernel module buffers on a 90%-loaded production Check Point gateway (`zdebug` uses small 1 MB buffer safely, whereas full `fw ctl debug -buf 32768` can starve CPU!). Always check LVM volume free headroom (`df -h` and `vgs`) BEFORE creating a Gaia Snapshot—a full snapshot LVM pool freezes logging and stalls policy install!',
      'Wait on `cpinfo` Upload Discipline: Collecting `cpinfo` can take minutes and generate large files in `/var/log`; write `cpinfo -z -o /var/log/tmp/case.cpinfo.gz` and remove stale diagnostic bundles promptly.',
      'Deterministic Rollback: For Jumbo Hotfix (`JHF`) regressions, execute `installer uninstall <package_num>` via Clish (`CDUSE` / `CPU` offline roll back -> reboot cleanly). For major R81.20 -> R82 OS regressions during maintenance, revert via Gaia `set snapshot revert <pre_upgrade_snap>` and reboot cleanly on Standby first.'
    ],
    cliConfigs: [
      {
        title: 'Check Point `fw ctl zdebug + drop`, Snapshot Pre-Flight & Cross-Vendor Equivalent Reference',
        platform: 'Check Point Gaia R82 (Expert Mode & `clish` — Diagnostic / Maintenance)',
        code: `# 1. Live silent-drop tracer (safe 1MB kernel debug buffer — press Ctrl+C to auto-stop!)
fw ctl zdebug -m fw + drop | grep 10.20.30.40

# 2. Check LVM space BEFORE taking Gaia Upgrade Snapshot or JHF Take
vgs
df -h /var/log
clish -c "show snapshots"
# Create & verify pre-maintenance snapshot:
# clish -c "add snapshot pre-r82-jhf-take"

# 3. Cross-Vendor Quick Diagnostic Comparison (Same Incident: Silent Packet Drop):
# Check Point: fw ctl zdebug + drop | fw monitor -e "accept host(10.1.1.5);"
# PAN-OS:      show counter global filter packet-filter yes delta yes | debug dataplane packet-diag
# FortiOS:     diagnose debug flow filter addr 10.1.1.5 -> diagnose debug flow trace start 50`
      },
      {
        title: 'Verify Active JHF Take Level, `cpview` Snapshot Export & Hardware Health',
        platform: 'Check Point Gaia R82 (`clish` + Expert Mode Read-Only)',
        code: `cpinfo -y all | head -n 40
clish -c "show installer status"
cphaprob state
cpview -p
# Export cpview 24h history database for TAC offline review:
# cpview -s export /var/tmp/cpview_history.dat`
      }
    ],
    expected: 'Simulated evidence (Example baseline): `fw ctl zdebug + drop` identifies the exact dropped IP reason (`fw_log_drop: reason = Rulebase drop` or `TCP state`) within seconds, `vgs` shows `>= 20%` unallocated PE headroom before snapshotting, and `cpinfo -y all` confirms identical Jumbo Hotfix Take across both HA peers.',
    comparisonTable: {
      title: 'Enterprise NGFW Architecture Matrix: Check Point R82 vs PAN-OS vs FortiGate',
      headers: ['Dimension', 'Check Point R82', 'Palo Alto PAN-OS', 'Fortinet FortiOS 7.6'],
      rows: [
        ['Dataplane Acceleration', 'Software `SecureXL` (`KPPAK`/`UPPAK`) + `CoreXL` (`SND`/`fwk`)', 'Dedicated `DP` + custom **SP3** regex/FPGA offload', 'Custom **NP7 / SPU** hardware ASIC flow + CP9 SSL/IPS'],
        ['Rule Evaluation & NAT IP', '**Pre-NAT** Src + **Pre-NAT** Dst VIP', '**Pre-NAT** Src/Dst IP + **Post-NAT** Dest Zone', '**Pre-NAT** VIP object match (Pre-NAT Zone) or Central NAT'],
        ['Native VPN Model', 'Domain-Based `VPN Communities` + optional `vpntX` VTI', 'Route-Based `tunnel.X` interfaces (Policy-less Proxy-IDs)', 'Route-Based `ipsec-interface` + native SD-WAN SLA'],
        ['HA Architecture', 'ClusterXL (`cphaprob`) + Maestro Hyperscale', 'Active/Passive (`HA1`/`HA2`) & Active/Active (`HA3`)', 'FGCP Active/Passive (`HA` heartbeat + session pickup) & FGSP'],
        ['Live Drop Debug CLI', '`fw ctl zdebug + drop` / `fw monitor`', '`show counter global` / `debug dataplane packet-diag`', '`diagnose debug flow` / `diagnose sniffer packet`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Gaia Snapshot creation or JHF Take installation aborts partway with `Not enough free space in Volume Group vg_splat`',
        causes: [
          'Check Point LVM requires unallocated Physical Extents (`Free PE` in `vgs`—NOT free inside `/var/log` filesystem!) to allocate CoW snapshot volumes, or old unused snapshots consumed all VG space.'
        ],
        resolution: [
          'Run `vgs` and `lvs` + `clish -c "show snapshots"` to verify unallocated VG headroom.',
          'Delete obsolete historical snapshots (`delete snapshot <old>`) before retrying JHF Take or upgrade.'
        ]
      },
      {
        symptom: 'Traffic drops inside kernel with `First packet isn’t SYN` in `fw ctl zdebug + drop` after connecting dual-ISP firewalls across an active L3 switch',
        causes: [
          'Asymmetric routing: `SYN` crossed Peer/Interface A while `SYN-ACK` or data crossed a different firewall or un-synced path.'
        ],
        resolution: [
          'Inspect `cphaprob -a if`, `cphaprob syncstat`, and upstream switch ECMP/BGP paths; restore symmetric ingress/egress routing or configure proper ClusterXL state sync (`Sync` network).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Compare **Check Point R82**, **Palo Alto PAN-OS**, and **FortiGate** on how Security Policy evaluates Destination NAT traffic—why do migrations often break here?',
        a: 'Check Point matches the **Pre-NAT Public VIP** (`203.0.113.50`) in Security Policy (`NAT` runs after policy). Palo Alto matches the **Pre-NAT Public VIP** (`203.0.113.50`) combined with the **Post-NAT Destination Zone** (`DMZ`). FortiGate (in standard VIP mode) requires matching the **`VIP Object`** (`203.0.113.50 -> 172.16.50.10`) explicitly as destination unless Central NAT is enabled. Translating rules 1:1 blindly breaks inbound NAT after every migration!',
        difficulty: 'Architect'
      },
      {
        q: 'Why does `df -h` showing 100 GB free inside `/var/log` still allow `clish "add snapshot"` to fail with "insufficient space"?',
        a: 'Gaia Snapshots are LVM copy-on-write volumes allocated from **unallocated space inside the LVM Volume Group (`vgs`)**, not free filesystem blocks already formatted into `/var/log`. Always inspect `vgs` and prune stale snapshots beforehand.',
        difficulty: 'Principal'
      },
      {
        q: 'What makes `fw ctl zdebug + drop` safer than `fw ctl debug` on a live production Check Point gateway?',
        a: '`fw ctl zdebug` allocates only a tiny fixed 1 MB ring buffer, enables zero heavy module flags beyond drop events, and automatically resets kernel debug flags the moment you press `Ctrl+C`—avoiding forgotten debug buffers filling memory or pegging CPU.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Pinpoint Silent Drops via `fw ctl zdebug + drop` & Compare Multi-Vendor NAT Rules',
      objectives: [
        'Trace a simulated Anti-Spoofing and `First packet isn’t SYN` drop cleanly in `fw ctl zdebug`.',
        'Translate one DMZ HTTPS rule accurately across Check Point R82, PAN-OS, and FortiOS.'
      ],
      steps: [
        'Run `fw ctl zdebug -m fw + drop` while sending an out-of-state bare `ACK` packet (`hping3 -A`) through a lab Check Point VE; capture exact drop reason.',
        'Check `vgs` and `clish -c "show snapshots"` to verify snapshot VG allocation margin.',
        'Write side-by-side policy + NAT rules for `203.0.113.50:443 -> 172.16.50.10:8443` across Check Point (`Pre-NAT VIP`), PAN-OS (`Pre-NAT IP + Post-NAT DMZ zone`), and FortiGate (`VIP object`).'
      ]
    },
    references: [
      { label: 'Check Point R82 Performance Tuning — cpview & Diagnostics', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_PerformanceTuning_AdminGuide/Content/Topics-PTG/CLI/cpview.htm' },
      { label: 'Check Point R82 Gaia Admin Guide — Snapshot Management & CPUSE', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_Gaia_AdminGuide/Content/Topics-GAG/Snapshot-Management.htm' }
    ]
  });
})();
