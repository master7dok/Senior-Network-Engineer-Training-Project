/**
 * Batch 5B Enterprise Routing: EIGRP, IS-IS, Redistribution, VRF-Lite, MPLS L3VPN, Segment Routing & SD-WAN Handover
 * - Subcategory (igp-redist-mpls-sr) under routing-sdwan: 16 Principal/Senior IOS-XE topics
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

  const routingCat = {
    id: 'routing-sdwan',
    name: 'Enterprise Routing & Catalyst SD-WAN',
    icon: '🔀',
    summary:
      'Production IOS-XE BGP & OSPF hardening (BFD, NSF/Graceful Restart, RPKI, VRF-Lite) alongside Cisco Catalyst SD-WAN (Manager, Controller, Validator, OMP, TLOCs, and AAR).'
  };

  const igpRedistMplsSub = {
    id: 'igp-redist-mpls-sr',
    name: 'EIGRP, IS-IS, Redistribution, MPLS L3VPN & Segment Routing',
    summary:
      'Principal-level IOS-XE mastery across EIGRP DUAL/Named/Stub/OTP, IS-IS NSAP/TLVs/leaking/MT, multi-point redistribution loops, PBR TCAM limits, VRF-Lite, LDP/L3VPN, SR-MPLS/SRv6/TI-LFA platform boundaries, and SD-WAN OMP handovers.'
  };

  // ===========================================================================
  // 1. rt-eigrp-dual-fd-fc-sia
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-eigrp-dual-fd-fc-sia',
      title: 'EIGRP DUAL Finite State Machine, Feasibility Condition, Active Query Scope & SIA Root-Cause Triage',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master the DUAL finite state machine—distinguishing Feasible Distance from Reported Distance, enforcing loop-free Feasibility Condition backups, bounding Active query propagation, and isolating Stuck-in-Active (SIA) failures.',
      tags: ['IOS-XE 17.15', 'EIGRP', 'DUAL', 'Feasibility Condition', 'SIA', 'LFA', 'Catalyst 8000', 'Catalyst 9500'],
      overview:
        'Enhanced Interior Gateway Routing Protocol (EIGRP) delegates loop-free path selection and rapid local failover to the Diffusing Update Algorithm (DUAL). While a pre-computed Feasible Successor enables local control-plane switchover without querying neighbors, losing the last valid Successor without a Feasible Successor forces prefixes from Passive into Active state, broadcasting DUAL Queries across every non-stub neighbor until Replies return. When asymmetric packet loss, oversubscribed CoPP queues, or uncontained query scopes delay Replies past the active-time timer, neighbors drop in Stuck-in-Active (SIA) resets—turning localized WAN flaps into campus-wide routing outages.',
      keyConcepts: [
        {
          term: 'Feasible Distance (FD) vs Reported Distance (RD / AD)',
          detail:
            'Reported Distance (`RD`) is the composite metric advertised by an upstream neighbor to reach a destination. Feasible Distance (`FD`) is the lowest historical local total metric (`RD + local link cost`) calculated for that prefix since the last transition out of `Active` state; `FD` only decreases during `Passive` state and resets only after local recomputation.'
        },
        {
          term: 'Feasibility Condition (FC: RD < FD) & Loop-Freedom Proof',
          detail:
            'A neighbor path qualifies as a loop-free Feasible Successor (`FS`) if and only if its `RD` is strictly less than the local router’s current `FD` (`RD < FD`). Because an upstream router whose own distance to the destination is strictly smaller than our best historical distance cannot possibly be routing back through us, DUAL confirms loop-free backup eligibility locally without waiting for network-wide flooding.'
        },
        {
          term: 'Passive vs Active State & Diffusing Query Scope',
          detail:
            'If a Successor fails and an `FS` exists in the EIGRP topology table, DUAL promotes the `FS` locally in `Passive` state—incurring only hardware FIB programming latency (`tens to low hundreds of ms` when paired with BFD or L1 link-down, never zero-loss universally). When no `FS` passes `RD < FD`, DUAL marks the prefix `Active`, locks the route, and sends reliable `Query` packets to all non-stub neighbors until all `Reply` messages arrive.'
        },
        {
          term: 'SIA-Query / SIA-Reply & Active-Time Lifecycle (180s / 90s)',
          detail:
            'By default (`timers active-time 3`), EIGRP allows 180 seconds for all outstanding `Reply` messages. At the halfway point (90 seconds), the querying router transmits a targeted `SIA-Query`; if the downstream neighbor responds with `SIA-Reply`, the peering stays alive while upstream queries finish. Missing `SIA-Reply` or missing `Reply` at 180 seconds logs `%DUAL-3-SIA` and tears down that neighbor adjacency.'
        },
        {
          term: 'DUAL-Based Unequal-Cost Variance & IP FRR (LFA)',
          detail:
            '`variance <1-128>` installs multiple ECMP/UCMP paths into the RIB only for neighbors already meeting the Feasibility Condition (`RD < FD`) whose total metric falls within `variance * FD`. EIGRP IP FRR (`fast-reroute per-prefix`) pre-programs the best `FS` repair path directly into CEF/hardware FIB ahead of failure.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before tuning EIGRP DUAL in production, ensure consistent K-values across every router in the autonomous system, deploy `passive-interface default` on all user/server VLANs so Queries never stall on host subnets, and document exact query boundaries at WAN distribution points.',
        'Platform Limits: Catalyst 9300/9500 UADP switches rely on IOSd/FED hardware adjacency updates (`fast-reroute` repair paths consume extra FIB/adjacency entries), whereas Catalyst 8300/8500 and ASR1K QFP routers scale higher concurrent DUAL peerings and support hardware-offloaded BFD down to `50ms x 3`. Always enforce `maximum-prefix` and `timers active-time` consistently across core and branch SKUs.',
        'Operational Risk Warning: Disabling `active-time` (`timers active-time disabled`) or stretching it blindly masks unidirectional MTU/ACL drops and traps prefixes in `Active` state indefinitely, preventing convergence onto valid alternate routes. Furthermore, relying on `Feasible Successor` failover does NOT produce zero packet loss across every failure mode—multi-hop L2 transport failures without BFD or physical carrier loss still wait for Hello/Hold expiration (`15s` default) before DUAL triggers.',
        'Deterministic Rollback: Export pre-change `show ip eigrp topology all-links` and `show ip eigrp neighbors detail` snapshots. If `timers`, `variance`, or `fast-reroute` modifications induce route oscillation or RIB exhaustion, revert via `no fast-reroute per-prefix`, `variance 1`, and `timers active-time 3`, or roll back atomically using `configure replace flash:pre_eigrp.cfg force`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Named EIGRP DUAL Hardening, Per-Prefix FRR & Query/Prefix Protection',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / Catalyst 9500)',
          code: `router eigrp ENT_CORE
 !
 address-family ipv4 unicast autonomous-system 100
  eigrp router-id 10.255.0.1
  ! Bound SIA detection cleanly rather than disabling active-time
  timers active-time 3
  maximum-prefix 15000 80 warning-only
  !
  af-interface default
   passive-interface
  exit-af-interface
  !
  af-interface HundredGigE1/0/49
   no passive-interface
   bfd
   authentication mode hmac-sha-256 EIGRP_CORE_KEY
   hello-interval 5
   hold-time 15
  exit-af-interface
  !
  topology base
   ! Pre-install Feasible Successor into CEF/FIB for sub-second repair
   fast-reroute per-prefix all
   variance 1
  exit-topology
 exit-address-family`
        },
        {
          title: 'DUAL Topology, Active Query & SIA Diagnostics with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip eigrp topology 10.44.0.0/16
show ip eigrp topology active
show ip eigrp neighbors detail
show logging | include DUAL-3-SIA|DUAL-5-NBRCHANGE
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-R1# show ip eigrp topology 10.44.0.0/16
! EIGRP-IPv4 VR(ENT_CORE) Topology Entry for AS(100)/ID(10.255.0.1) for 10.44.0.0/16
!   State is Passive, Query origin flag is 1, 1 Successor(s), FD is 1638400
!   Routing Descriptor Blocks:
!   10.10.1.2 (HundredGigE1/0/49), from 10.10.1.2, Send flag is 0x0
!       Composite metric is (1638400/1310720), route is Internal
!       Vector metric: ... Minimum bandwidth is 100000000 Kbit, Total Delay is 25000000 picoseconds
!       Repair Path: 10.10.2.2, via HundredGigE1/0/50 (Feasible Successor: RD 1310720 < FD 1638400)
!   10.10.2.2 (HundredGigE1/0/50), from 10.10.2.2, Send flag is 0x0
!       Composite metric is (2293760/1310720), route is Internal
!
! Core-R1# show ip eigrp topology active
! EIGRP-IPv4 VR(ENT_CORE) Topology Table for AS(100)/ID(10.255.0.1)
! Codes: P - Passive, A - Active, U - Update, Q - Query, R - Reply, r - reply Status, s - sia Status
! A 10.88.12.0/24, 0 Successors, FD is Inaccessible, Q remaining: 1
!     10.10.99.6 (Tunnel10), r, Q, s (Waiting 98s -> SIA-Query sent)`
        }
      ],
      expected:
        'Simulated evidence: `show ip eigrp topology 10.44.0.0/16` proves `Passive` state with a pre-staged `Repair Path` via `HundredGigE1/0/50` whose `RD (1310720)` is strictly `< FD (1638400)`, while `show ip eigrp topology active` flags `10.88.12.0/24` stuck waiting on `Tunnel10` (`r, Q, s`) after transmitting `SIA-Query`.',
      comparisonTable: {
        title: 'DUAL Route States & Recovery Mechanics',
        headers: ['Scenario', 'Condition Evaluated', 'DUAL Action', 'Convergence / Risk Profile'],
        rows: [
          ['Feasible Successor Available', '`RD(backup) < FD(current)`', 'Remains `Passive`; promotes FS (or activates FRR repair)', 'Sub-second after link/BFD down; zero Query packets sent'],
          ['Backup Fails Feasibility Check', '`RD(backup) >= FD(current)`', 'Enters `Active`; sends `Query` to all non-stub peers', 'Convergence bounded by multi-hop Query/Reply RTT'],
          ['All Replies Received', 'All `r` flags clear before `active-time`', 'Selects new lowest metric Successor, updates `FD`', 'Returns to `Passive`; may temporarily blackhole while `Active`'],
          ['Missing Reply at 90s / 180s', 'Unidirectional loss / CoPP punt drop / deep chain', 'Sends `SIA-Query` at 90s; resets peer at 180s (`%DUAL-3-SIA`)', 'Cascading neighbor drops across uncontained WAN topologies']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`%DUAL-3-SIA: Route 10.88.12.0/24 stuck-in-active state in IP-EIGRP 100` fires repeatedly on `Core-R1` whenever a remote branch flaps',
          causes: [
            'Remote WAN spokes are not configured as `eigrp stub` and lack summary boundaries, forcing `Core-R1` to flood DUAL Queries across low-speed WAN tunnels.',
            'Asymmetric MTU mismatch or ACL/CoPP rate-limiting on `Tunnel10` drops large unicast EIGRP `Reply` or `SIA-Reply` packets even while tiny 60-byte multicast Hellos keep the adjacency alive.'
          ],
          resolution: [
            'Inspect `show ip eigrp topology active` to pinpoint the exact unanswered neighbor (`r` and `s` flags) and test bidirectional unicast MTU (`ping <peer> size 1400 df-bit`) across the WAN link.',
            'Configure `eigrp stub` at branch spokes and `summary-address` at distribution hubs to eliminate query propagation, and fix the MTU/CoPP drop blocking reliable EIGRP RTP packets.'
          ]
        },
        {
          symptom:
            '`variance 2` is configured under `topology base`, yet `show ip route 10.44.0.0` installs only one next-hop even though a backup path in `show ip eigrp topology all-links` has metric `1.4 * FD`',
          causes: [
            'The backup path fails the Feasibility Condition (`RD >= FD`), so DUAL excludes it from `Feasible Successor` status—and `variance` strictly ignores non-feasible links to prevent routing loops.'
          ],
          resolution: [
            'Compare the backup neighbor’s `RD` against the primary `FD` in `show ip eigrp topology all-links`.',
            'Adjust link `delay` cleanly on the upstream path so the alternate path passes `RD < FD`, or keep deterministic active/standby routing without forcing unsafe unequal-cost load sharing.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through how DUAL decides whether a failing primary path transitions cleanly inside Passive state or triggers network-wide Active Queries, and explain the exact mathematical proof preventing loops.',
          a: 'When the Successor fails, DUAL checks the topology table for any backup path satisfying the Feasibility Condition (`Reported Distance < current Feasible Distance`). If one exists, it becomes the new Successor immediately in `Passive` state without sending Queries. Loop freedom holds because `FD` tracks our best historical distance to the destination: any neighbor whose own `RD` is strictly less than our `FD` cannot possibly be forwarding through us (otherwise its `RD` would exceed our `FD`).',
          difficulty: 'Principal'
        },
        {
          q: 'Why can two routers maintain an EIGRP adjacency with zero Hello/Hold drops for hours, yet suffer a `%DUAL-3-SIA` reset the moment a downstream subnet disappears?',
          a: 'EIGRP Hellos are tiny multicast (`224.0.0.10`) best-effort packets that do not require RTP acknowledgment, whereas Queries, Updates, and Replies use Reliable Transport Protocol (`RTP`) with unicast sequence numbers and larger payloads. Path MTU blackholes, asymmetric firewall policies blocking unicast IP protocol 88, or `CoPP` drops on reliable EIGRP traffic allow Hellos to pass while silently dropping `Reply` and `SIA-Reply` packets until the 180-second `active-time` expires.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is `fast-reroute per-prefix all` in EIGRP safer than aggressive `hello-interval 1 / hold-time 3` tuning across WAN circuits, and where does FRR still fall short?',
          a: 'Lowering EIGRP Hello/Hold to 1s/3s risks spurious control-plane adjacency flaps during minor CPU spikes or WAN microbursts. `fast-reroute per-prefix` pre-installs the loop-free `Feasible Successor` repair path into CEF/hardware FIB so failure recovery follows hardware link-down or hardware BFD instead of EIGRP timers. However, FRR provides zero protection if no neighbor meets `RD < FD`, and multi-hop L2 failures without BFD still wait for interface/Hello expiration.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should an enterprise architect never deploy `timers active-time disabled` as a permanent workaround for SIA flaps?',
          a: 'Disabling `active-time` suppresses the symptom (`%DUAL-3-SIA` neighbor reset) while leaving the prefix permanently frozen in `Active` state. Affected routers continue waiting forever for lost Replies, refusing to converge onto legitimate alternate paths or withdraw stale routes until manual process intervention.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce Feasibility Condition Pass/Fail & Isolate a Simulated SIA Query Stall',
        objectives: [
          'Verify `FD` vs `RD` inequality (`RD < FD`) on parallel links and confirm `fast-reroute per-prefix` repair path installation.',
          'Observe `Active` state query flags (`Q`, `r`, `s`) and `SIA-Query` behavior when RTP Replies are filtered.'
        ],
        steps: [
          'Build a 3-router triangle (`R1–R2–R3`) with `R1–R3` set to higher delay than `R1–R2–R3` and run `show ip eigrp topology all-links` on `R1` to compare `RD` vs `FD`.',
          'Tune delay on `R2–R3` so `R3` fails `RD < FD`, then shut down `R1–R2` and capture `Active` query propagation before restoring.',
          'Block unicast protocol 88 `Reply` traffic on `R3` inbound to `R1`, trigger a loopback shut on `R3`, and watch `show ip eigrp topology active` transition through `SIA-Query` (`s` flag) at 90s.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring EIGRP (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_eigrp.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — Enhanced Interior Gateway Routing Protocol (EIGRP)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — EIGRP Loop-Free Alternate IP Fast Reroute (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_eigrp_loop_free_alternate_ip_fast_reroute.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 2. rt-eigrp-named-wide-metrics
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-eigrp-named-wide-metrics',
      title: 'Classic vs Named EIGRP Mode, 64-Bit Wide Metrics, rib-scale & Safe In-Place Migration',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate Classic 32-bit EIGRP bandwidth blindness on 10G/25G/40G/100G links using Named Mode 64-bit Wide Metrics, picosecond latency resolution, metric rib-scale, and hitless eigrp upgrade-cli transitions.',
      tags: ['IOS-XE 17.15', 'EIGRP Named Mode', 'Wide Metrics', 'rib-scale', 'eigrp upgrade-cli', '100G Routing'],
      overview:
        'Classic EIGRP computes a 32-bit composite metric capped at 10 Gbps (`10^7 / 10,000,000 kbps = 1`), making 10G, 25G, 40G, and 100G links mathematically indistinguishable in path selection—often misrouting high-speed campus cores over slow 10G backups that happen to share identical hop counts. Named EIGRP introduces unified multi-AF configuration (`router eigrp <NAME>`), SHA-256 authentication, and 64-bit Wide Metrics with picosecond delay granularity (`65536` scaling constant) plus `metric rib-scale` (default `128`) to compress 64-bit composite paths cleanly into the 32-bit IPv4 RIB.',
      keyConcepts: [
        {
          term: 'Classic 32-Bit Bandwidth Ceiling (10 Gbps Collapse)',
          detail:
            'Classic EIGRP calculates `256 * ((10^7 / min_bw_kbps) + sum_delay_tens_us)` with `K1=1, K3=1`. Because integer division truncates `10^7 / 25,000,000` (`25G`) and `10^7 / 100,000,000` (`100G`) down to `0` (clamped to `1`), Classic EIGRP sees 10G, 25G, 40G, and 100G interfaces as identical bandwidth unless engineers manually override `delay` everywhere.'
        },
        {
          term: '64-Bit Wide Metrics Formula & Picosecond Latency',
          detail:
            'Named EIGRP multiplies throughput (`(10^7 * 65536) / min_bw_kbps`) and latency (`(delay_picoseconds * 65536) / 10^6`) inside a 64-bit space using `K1=1, K3=1, K6=0` (and optional `K6` extended jitter/energy attributes). A 100G link yields a throughput term of `6553` versus `65536` for 10G—restoring exact path differentiation up to `655 Tbps`.'
        },
        {
          term: 'metric rib-scale (64-Bit Topology to 32-Bit RIB)',
          detail:
            'Because the IOS-XE IPv4/IPv6 RIB stores only a 32-bit route metric, Named EIGRP divides the 64-bit Wide Metric by `metric rib-scale` (default `128`) before installing routes in `show ip route`. Lowering `rib-scale` risks overflowing the 32-bit RIB ceiling (`4,294,967,295`) on slow WAN links, while inconsistent `rib-scale` between redistribution boundaries skews external comparisons.'
        },
        {
          term: 'Named Mode Hierarchy (af-interface & topology base)',
          detail:
            'Named mode consolidates IPv4, IPv6, and VRF address families under one `router eigrp <VIRTUAL-INSTANCE>` stanza, cleanly separating interface-level peering knobs (`af-interface`: `passive-interface`, `authentication mode hmac-sha-256`, `split-horizon`, `summary-address`) from routing-table policy (`topology base`: `redistribute`, `distribute-list`, `variance`, `fast-reroute`).'
        },
        {
          term: 'Mixed Classic/Named Interoperability & eigrp upgrade-cli',
          detail:
            'Named EIGRP automatically detects Classic neighbors and down-scales TLVs seamlessly—however, mixed Wide/Classic domains collapse back to Classic precision on hops lacking Wide Metric TLVs unless `metric version 64bit` runs end-to-end. Running `eigrp upgrade-cli <NAME>` translates Classic stanzas into Named syntax in-place.'
        }
      ],
      architectureDetails: [
        'Preconditions: Audit all K-values, `distribute-list`, `offset-list`, and manual `delay` overrides across every router in the AS before enabling Named EIGRP. Remember that `offset-list` values configured for Classic metrics become nearly negligible (`128x` diluted or mismatched) under 64-bit Wide scale unless refactored to bandwidth/delay or `route-map` metrics.',
        'Platform Limits: Catalyst 9300/9500/9600 and Catalyst 8300/8500 on IOS-XE 17.15 support full Named EIGRP Wide Metrics and `hmac-sha-256` authentication. Legacy branch routers running pre-15.x IOS cannot parse Wide Metric TLVs (`K1..K6`), forcing automatic fallback to 32-bit Classic TLV scaling across those specific adjacencies.',
        'Operational Risk Warning: Executing `eigrp upgrade-cli` on a production router briefly triggers EIGRP neighbor resynchronization if interface authentication or stub syntax changes mid-conversion, and changing `metric rib-scale` alters reported RIB metrics immediately (potentially flipping preferred paths against OSPF/BGP during mixed-protocol administrative distance/metric tie-breaking). Never mix custom K-values (`metric weights`) between Named and Classic peers.',
        'Deterministic Rollback: Save the complete Classic configuration to `flash:pre_named_eigrp.cfg` before running `eigrp upgrade-cli`. Because IOS-XE provides no automatic `downgrade-cli` command, rollback requires restoring `configure replace flash:pre_named_eigrp.cfg force` within a verified change window.'
      ],
      cliConfigs: [
        {
          title: 'Named EIGRP Dual-Stack Configuration with Wide Metrics, SHA-256 & Custom rib-scale',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `router eigrp CORE_FABRIC
 !
 address-family ipv4 unicast autonomous-system 200
  eigrp router-id 10.255.1.1
  metric weights 0 1 0 1 0 0 0
  ! Default rib-scale is 128; tune only uniformly across the entire AS
  metric rib-scale 128
  !
  af-interface default
   passive-interface
  exit-af-interface
  !
  af-interface HundredGigE1/0/49
   no passive-interface
   authentication mode hmac-sha-256 KEY_CORE_SHA256
  exit-af-interface
  !
  topology base
   fast-reroute per-prefix all
  exit-topology
 exit-address-family
 !
 address-family ipv6 unicast autonomous-system 200
  eigrp router-id 10.255.1.1
  af-interface HundredGigE1/0/49
   no passive-interface
  exit-af-interface
 exit-address-family`
        },
        {
          title: 'In-Place Upgrade Command & Wide Metrics Verification with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `! In-place conversion from Classic "router eigrp 200" to Named instance:
! Router(config)# router eigrp 200
! Router(config-router)# eigrp upgrade-cli CORE_FABRIC
!
show eigrp address-family ipv4 protocols
show eigrp address-family ipv4 topology 10.200.0.0/16
show ip route 10.200.0.0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500# show eigrp address-family ipv4 protocols
! EIGRP-IPv4 VR(CORE_FABRIC) Address-Family Protocol for AS(200)
!   Metric weight K1=1, K2=0, K3=1, K4=0, K5=0 K6=0
!   Metric rib-scale: 128
!   Metric version: 64bit
!   EIGRP-RIB-Metric = (Wide-Metric / 128)
!
! Core-9500# show eigrp address-family ipv4 topology 10.200.0.0/16
! EIGRP-IPv4 VR(CORE_FABRIC) Topology Entry for AS(200)/ID(10.255.1.1) for 10.200.0.0/16
!   State is Passive, Query origin flag is 1, 1 Successor(s), FD is 1310720, RIB is 10240
!   10.1.1.2 (HundredGigE1/0/49): Composite metric is (1310720/655360), Minimum bandwidth 100000000 Kbit (100G)
!   10.1.2.2 (TenGigabitEthernet1/0/1): Composite metric is (6553600/655360), Minimum bandwidth 10000000 Kbit (10G)`
        }
      ],
      expected:
        'Simulated evidence: `show eigrp address-family ipv4 protocols` confirms `Metric version: 64bit` with `Metric rib-scale: 128`, and `show eigrp address-family ipv4 topology` cleanly differentiates `100G` (`FD 1310720`, `RIB 10240`) from `10G` (`6553600`) without manual interface delay hacks.',
      comparisonTable: {
        title: 'Classic EIGRP vs Named EIGRP Mode Comparison',
        headers: ['Feature / Behavior', 'Classic Mode (`router eigrp <AS>`)', 'Named Mode (`router eigrp <NAME>`)'],
        rows: [
          ['Metric Width & Speed Ceiling', '32-bit (`10 Gbps` cap; 10G/25G/100G tie)', '64-bit Wide Metrics (differentiates up to `655 Tbps`)'],
          ['Delay Resolution', '`10 microseconds` units (`delay` CLI)', '`Picoseconds` internal (`bandwidth`/`delay` scaled by `65536`)'],
          ['Authentication Support', 'MD5 key-chain only', 'MD5 + `HMAC-SHA-256` per `af-interface`'],
          ['Configuration Scoping', 'Split across global `router eigrp` + interface `ip ... eigrp`', 'Centralized under `af-interface` and `topology base`'],
          ['VRF & Dual-Stack', 'Separate `ipv6 router eigrp` process', 'Unified IPv4, IPv6, and multi-VRF AFs inside one instance']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After migrating a distribution pair to Named EIGRP, traffic still splits equally across a `100G` primary trunk and a `10G` backup link',
          causes: [
            'The downstream switch still runs Classic EIGRP (or `metric version 32bit` compatibility), causing the Named router to accept down-scaled Classic metrics where 100G and 10G share identical bandwidth components.',
            'An old interface `delay` command carried over from Classic migration artificially inflated the 100G path metric.'
          ],
          resolution: [
            'Verify `show eigrp address-family ipv4 protocols` reports `Metric version: 64bit` on ALL peers along the path and inspect `show interface` for stale manual `delay` overrides.',
            'Complete `eigrp upgrade-cli` on the remaining Classic neighbors so end-to-end 64-bit TLVs take effect.'
          ]
        },
        {
          symptom:
            'External routes redistributed from EIGRP with custom `offset-list` penalties suddenly swap preference after upgrading one core router to Named Mode',
          causes: [
            'Legacy `offset-list` integer increments (e.g., `+5000`) add to the 64-bit Wide Metric prior to `rib-scale 128` division, shrinking their relative weight by ~`256x` compared to Classic 32-bit scale.'
          ],
          resolution: [
            'Remove legacy `offset-list` tuning prior to Named Mode rollout and replace it with explicit interface `bandwidth`/`delay` adjustments or `summary-metric` / `route-map` policies.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain the exact math that breaks Classic 32-bit EIGRP on 25G/40G/100G campus cores and how Named Mode Wide Metrics restores deterministic ECMP/primary pathing.',
          a: 'Classic EIGRP sets bandwidth cost to `(10^7 / min_bw_kbps) * 256`. Any interface faster than `10 Gbps` (`10,000,000 kbps`) evaluates `10^7 / bw` to less than `1`, which integer arithmetic clamps to `1`, making 10G, 25G, 40G, and 100G equal. Wide Metrics introduces a `65536` multiplier (`(10^7 * 65536) / bw_kbps`) and picosecond latency (`delay_ps * 65536 / 10^6`) in 64-bit registers, cleanly ranking 100G (`6553`) ahead of 40G (`16384`), 25G (`26214`), and 10G (`65536`).',
          difficulty: 'Principal'
        },
        {
          q: 'What role does `metric rib-scale 128` perform in Named EIGRP, and what happens if two routers in the same routing domain run mismatched `rib-scale` values?',
          a: '`metric rib-scale` divides the 64-bit DUAL composite metric down so it fits inside the 32-bit IOS-XE IPv4/IPv6 RIB (`show ip route`). Since EIGRP neighbors exchange raw Wide Metric vector components (bandwidth and picosecond delay) rather than pre-divided RIB numbers, mismatched `rib-scale` does not break EIGRP path calculation itself, but it produces wildly inconsistent RIB metrics when comparing routes across redistribution boundaries or SNMP/telemetry monitoring.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `eigrp upgrade-cli` remain safe for most syntax yet still require removing `offset-list` and verifying authentication before running in production?',
          a: '`eigrp upgrade-cli` parses Classic interface and process commands into `af-interface` and `topology base` automatically, preserving AS numbers and router-IDs. However, numeric `offset-list` adjustments become negligible under 64-bit Wide scale, and any manual `ip authentication` mismatch across stack/SVL members or missed `passive-interface` scope can drop adjacencies mid-conversion.',
          difficulty: 'Senior'
        },
        {
          q: 'What operational benefits beyond 64-bit metrics justify deploying Named EIGRP even on 1G/10G branch Catalyst 8200 routers?',
          a: 'Named Mode is the only EIGRP CLI supporting `HMAC-SHA-256` authentication (meeting modern enterprise security audits that ban MD5), unifies IPv4/IPv6/VRF address families inside a single stanza, and forces cleaner interface scoping (`af-interface default` -> `passive-interface`) rather than scattering EIGRP commands across dozens of SVIs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Convert Classic EIGRP to Named Mode & Verify 10G vs 100G Wide Metric Pathing',
        objectives: [
          'Demonstrate 10G vs 100G tie blindness under Classic EIGRP and resolution via `eigrp upgrade-cli`.',
          'Calculate and verify `RIB Metric = Wide FD / 128` across `show eigrp address-family ipv4 topology` and `show ip route`.'
        ],
        steps: [
          'Configure Classic `router eigrp 200` across two routers linked by parallel `10G` (`bandwidth 10000000`) and `100G` (`bandwidth 100000000`) interfaces with equal delay, and confirm ECMP installs both links blindly.',
          'Take a pre-change backup (`copy running-config flash:pre_named_eigrp.cfg`), execute `eigrp upgrade-cli CORE_FABRIC` on both peers, and verify `Metric version: 64bit`.',
          'Inspect `show eigrp address-family ipv4 topology` and `show ip route` to prove `100G` becomes the sole Successor and `RIB Metric` equals `Wide FD / 128`.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — Classic to Named EIGRP Migration',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-classic-to-named.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — EIGRP Wide Metrics',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-wid-met.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring EIGRP Wide Metrics (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_eigrp_wide_metrics.html'
        }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 3. rt-eigrp-stub-summary-leak
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-eigrp-stub-summary-leak',
      title: 'EIGRP Stub Design (receive-only, connected, summary, leak-map), Auto-Summary & WAN Query Containment',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Contain WAN DUAL query storms and prevent hub-and-spoke transit backhauling by combining EIGRP Stub peer TLVs, leak-map granular exceptions, Null0 summary boundaries, and explicit auto-summary safeguards.',
      tags: ['IOS-XE 17.15', 'EIGRP Stub', 'leak-map', 'summary-address', 'Null0', 'Query Containment', 'WAN'],
      overview:
        'Large enterprise WANs running uncontained EIGRP fail catastrophically during link flaps because hub routers forward DUAL Queries across hundreds of branch spokes, turning every remote tunnel flap into a multi-minute SIA cascade. By marking branch routers with `eigrp stub` (defaulting to `connected summary`), spokes advertise a Stub Peer flag inside EIGRP Hellos that instructs upstream distribution routers never to query them—while simultaneously suppressing transit advertisements through spokes. Pairing stub containment with `summary-address` + `Null0` boundaries on distribution hubs (and selective `leak-map` exemptions where asymmetric ingress demands a specific `/25` or `/32`) isolates local topology churn cleanly to the local domain.',
      keyConcepts: [
        {
          term: 'EIGRP Stub Modes (receive-only, connected, summary, static, redistributed)',
          detail:
            'Configuring `eigrp stub` with no options defaults to `connected summary`, advertising only directly connected and summary prefixes while rejecting Queries from upstream neighbors. `receive-only` suppresses ALL outbound route advertisements completely (requiring static or default routing upstream); `static` and `redistributed` explicitly permit those route types only when paired intentionally.'
        },
        {
          term: 'Stub Peer TLV & Query Suppression Mechanics',
          detail:
            'When a branch router sends Hellos carrying the `Stub` TLV bit, upstream hubs record that neighbor as `Stub Peer Advertising` and skip adding it to the `Reply Status` table during DUAL Queries. This guarantees an unreachable or slow spoke can never trigger `%DUAL-3-SIA` on the regional hub.'
        },
        {
          term: 'eigrp stub leak-map & Selective Specific-Prefix Leaks',
          detail:
            'Because `eigrp stub` (or `summary-address` on a hub) suppresses component/redistributed/static routes by default, dual-homed branches requiring host-level or per-subnet steering must attach `eigrp stub leak-map <ROUTE-MAP>` (or `summary-address <net> <mask> leak-map <ROUTE-MAP>`) matching an ACL/prefix-list of permitted specific prefixes.'
        },
        {
          term: 'summary-address Null0 Loop Guard & auto-summary Trap',
          detail:
            'Creating `summary-address 10.40.0.0 255.255.0.0` at a regional hub terminates DUAL Queries cleanly—if `10.40.12.0/24` drops while any other component remains up, the hub answers upstream Queries immediately without propagating them—and installs a local `Null0` discard route (`AD 5`) so packets for missing sub-blocks drop instead of looping back to default gateways. Modern IOS-XE disables `auto-summary` by default (`no auto-summary`), preventing discontiguous classful blackholes (`10.x` across `172.16.x`).'
        },
        {
          term: 'Anti-Transit Protection at Dual-Homed Branches',
          detail:
            'Without `eigrp stub`, a dual-homed branch attached to WAN-A and WAN-B can temporarily advertise routes learned from Hub-A back into Hub-B if core links fail—pulling enterprise backbone traffic across a small branch LTE/broadband circuit. `eigrp stub` blocks learned EIGRP dynamic routes from ever being re-advertised upstream.'
        }
      ],
      architectureDetails: [
        'Preconditions: Map every branch topology to verify that spokes are true leaf nodes (zero downstream EIGRP routers attached behind them) before applying `eigrp stub`; verify `no auto-summary` across every IOS-XE router and pre-stage explicit `ip prefix-list` entries for any `leak-map` exceptions.',
        'Platform Limits: Catalyst 9300/9500 and Catalyst 8200/8300 support up to thousands of `summary-address` and `leak-map` entries, bounded primarily by `show ip eigrp interfaces` neighbor counts (`100–500+` per DMVPN/WAN hub depending on C8300/C8500 memory/CPU tier). Note that configuring `eigrp stub` causes an immediate graceful neighbor flap to exchange the updated Stub Peer TLV.',
        'Operational Risk Warning: Applying `eigrp stub` on a distribution switch or regional hub that must transit routes between two campus buildings immediately blackholes all dynamic EIGRP routes downstream of it! Similarly, enabling `eigrp stub receive-only` without configuring a hub `summary-address` or static return route renders branch LANs completely unreachable.',
        'Deterministic Rollback: Keep console/out-of-band management open before toggling `eigrp stub` because the EIGRP peer resets to renegotiate capabilities. Roll back by removing `eigrp stub` under the address-family (or `router eigrp`), or deleting the `summary-address ... leak-map` entry if component routes disappear unexpectedly.'
      ],
      cliConfigs: [
        {
          title: 'Branch Spoke Stub with Leak-Map Exception & Hub Summary Boundary',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 Hub / C8200 Branch)',
          code: `! === Branch Spoke Router (Dual-Homed Anti-Transit & Query Containment) ===
ip prefix-list PFX_BRANCH_VOICE_LEAK seq 10 permit 10.40.12.0/24
!
route-map RM_STUB_LEAK permit 10
 match ip address prefix-list PFX_BRANCH_VOICE_LEAK
!
router eigrp BRANCH_WAN
 address-family ipv4 unicast autonomous-system 100
  no auto-summary
  eigrp stub connected summary leak-map RM_STUB_LEAK
  af-interface Tunnel10
   no passive-interface
  exit-af-interface
 exit-address-family
!
! === Regional Distribution Hub Summarization Boundary ===
router eigrp HUB_WAN
 address-family ipv4 unicast autonomous-system 100
  af-interface Tunnel10
   summary-address 10.40.0.0 255.255.0.0
  exit-af-interface
 exit-address-family`
        },
        {
          title: 'Stub Peer TLV, Summary Null0 & Leak Verification with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip eigrp neighbors detail
show ip eigrp topology summary
show ip route 10.40.0.0 255.255.0.0 longer-prefixes
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Hub-C8300# show ip eigrp neighbors detail
! EIGRP-IPv4 VR(HUB_WAN) Neighbors for AS(100)
! H   Address        Interface   Hold Uptime   SRTT  RTO  Q  Seq
! 0   10.254.0.12    Tu10          13 02:14:09   18  108  0  441
!    Version 26.0/2.0, Retrans: 0, Retries: 0, Prefixes: 3
!    Topology-ids from peer - 0
!    Stub Peer Advertising (CONNECTED SUMMARY ) Routes
!    Suppressing queries
!
! Hub-C8300# show ip route 10.40.0.0 255.255.0.0 longer-prefixes
! D     10.40.0.0/16 is a summary, 04:11:02, Null0
! D     10.40.12.0/24 [90/130816] via 10.254.0.12, 02:14:05, Tunnel10`
        }
      ],
      expected:
        'Simulated evidence: `show ip eigrp neighbors detail` confirms `Stub Peer Advertising (CONNECTED SUMMARY ) Routes` and `Suppressing queries` toward `10.254.0.12`, while `show ip route longer-prefixes` shows the hub `Null0` summary (`10.40.0.0/16`) coexisting cleanly with the leaked `/24` branch prefix (`10.40.12.0/24`).',
      comparisonTable: {
        title: 'EIGRP Stub Mode Behavioral Matrix',
        headers: ['Stub Option', 'Advertised by Spoke', 'Answers Upstream Queries?', 'Typical Enterprise Role'],
        rows: [
          ['`connected summary` (default)', 'Connected + manual summary routes', 'No (`Suppressing queries`)', 'Standard branch office / IDF routed spoke'],
          ['`receive-only`', 'None (0 routes advertised)', 'No', 'Ultra-small static-routed branch behind NAT/hub'],
          ['`connected static`', 'Connected + static routes (e.g., local printer LANs)', 'No', 'Branch with local static routes behind L3 switch'],
          ['`connected summary leak-map`', 'Connected + summaries + matched `route-map` specifics', 'No', 'Dual-homed branch leaking specific `/24` for asymmetric ingress']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After enabling `eigrp stub` on a dual-homed regional branch router, an internal subnet behind a downstream L3 firewall (`static route` on the branch) disappears from the entire enterprise core',
          causes: [
            'Bare `eigrp stub` defaults exclusively to `connected summary`, silently suppressing `static` and `redistributed` routes unless explicitly permitted.'
          ],
          resolution: [
            'Verify stub flags via `show ip eigrp neighbors detail` on the upstream hub.',
            'Update the branch stub declaration to `eigrp stub connected summary static` (or attach a `leak-map` matching the downstream static subnets).'
          ]
        },
        {
          symptom:
            'A hub `summary-address 10.40.0.0 255.255.0.0` causes traffic for an unallocated `10.40.99.5` IP inside a branch firewall zone to drop silently on the hub instead of routing out a specific firewall static route',
          causes: [
            'EIGRP `summary-address` installs a local `Null0` discard route (`AD 5`) on the hub; if no more-specific `/24` exists in the RIB (or `Null0` captures the aggregate), longest-prefix match drops unmatched sub-ranges.'
          ],
          resolution: [
            'Inspect `show ip route 10.40.99.5` to verify whether `Null0` caught the packet.',
            'Install or leak the exact `/24` route for `10.40.99.0/24` into the hub RIB (longest-prefix match beats `10.40.0.0/16 Null0`), or tighten the summary mask to match only contiguous branch allocations.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does configuring `eigrp stub` on dual-homed branch routers solve two completely separate production problems at the same time?',
          a: 'First, the Stub Peer TLV signals upstream hubs to suppress DUAL `Query` packets toward spokes (`Suppressing queries`), eliminating remote branches as sources of `%DUAL-3-SIA` failures during core flaps. Second, because stub spokes refuse to re-advertise EIGRP routes learned from Hub-A into Hub-B, a branch can never accidentally become a low-bandwidth transit path when core WAN links fail.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does `summary-address` on a distribution hub install a `Null0` route at Administrative Distance `5`, and what loop happens if you manually raise its distance to `255`?',
          a: 'When summarizing `10.40.0.0/16` upstream while sending a default `0.0.0.0/0` downstream, packets aimed at a dead or unallocated `10.40.99.10` subnet match `10.40.0.0/16` back to the hub from the core, and without `Null0`, the hub would follow `0.0.0.0/0` back toward the core/edge in a forwarding loop until TTL expires. Setting distance `255` disables the `Null0` safety valve and reopens that exact loop.',
          difficulty: 'Principal'
        },
        {
          q: 'In Named EIGRP, how do you summarize `10.40.0.0/16` out a WAN tunnel while still leaking `10.40.12.0/24` for active/active WAN ingress steering?',
          a: 'Configure `summary-address 10.40.0.0 255.255.0.0 leak-map RM_LEAK` under `af-interface Tunnel10` (and pair with `eigrp stub leak-map` if the router is also a stub spoke). Ensure the `route-map` matches an `ip prefix-list` permitting `10.40.12.0/24` cleanly—an empty or `permit any` ACL leaks the entire table and defeats query containment.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can leaving legacy `auto-summary` enabled on one forgotten router in an enterprise running discontiguous `10.x.x.x` subnets across `172.16.x.x` WAN links silently blackhole 50% of branch traffic?',
          a: 'When `auto-summary` crosses a major classful network boundary (`10.0.0.0/8` -> `172.16.0.0/16`), both regional hubs summarize their local branches into an identical `10.0.0.0/8` route toward the `172.16.x.x` transit core. Core routers then pick whichever `10.0.0.0/8` hub is closer or ECMP across both, sending packets destined for West Coast `10.20.x.x` to the East Coast hub where `10.0.0.0/8 Null0` drops them.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce EIGRP Query Containment with Stub TLVs, Null0 Summaries & Leak-Map',
        objectives: [
          'Verify `Suppressing queries` status in `show ip eigrp neighbors detail` before and after stub deployment.',
          'Validate `summary-address ... leak-map` selective `/24` leakage alongside a `/16` `Null0` aggregate.'
        ],
        steps: [
          'On a 3-router Hub-Spoke-Spoke topology, shut a LAN loopback on `Hub` while debugging `eigrp packets query` on `Spoke1` (non-stub) to observe incoming Queries.',
          'Apply `eigrp stub connected summary` on `Spoke1`, verify `Suppressing queries` on `Hub`, and repeat the loopback shut to confirm zero Queries hit `Spoke1`.',
          'Add `summary-address 10.40.0.0 255.255.0.0 leak-map RM_LEAK` permitting `10.40.12.0/24` and confirm `Null0` plus the specific `/24` coexist in `show ip route`.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — EIGRP Stub Routing',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — EIGRP Prefix Limit Support (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_eigrp_prefix_limit_support.html'
        },
        {
          label: 'FRRouting Official Documentation — EIGRP Daemon (eigrpd)',
          url: 'https://docs.frrouting.org/en/latest/eigrpd.html'
        }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 4. rt-eigrp-otp-dmvpn-scale
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-eigrp-otp-dmvpn-scale',
      title: 'EIGRP Over-the-Top (OTP), DMVPN Phase 3 nhrp redirect/shortcut & Split-Horizon WAN Designs',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect scalable enterprise WAN overlays without PE-CE provider coupling—contrasting EIGRP Over-the-Top (LISP data-plane encapsulation) against DMVPN Phase 3 NHRP redirect/shortcut dynamic spoke-to-spoke tunnels.',
      tags: ['IOS-XE 17.15', 'EIGRP OTP', 'DMVPN Phase 3', 'NHRP', 'LISP Encap', 'Split-Horizon', 'Catalyst 8000'],
      overview:
        'Enterprises transitioning across carrier MPLS, dark-fiber Ethernet, or hybrid internet circuits often need private CE-to-CE dynamic routing without handing prefix policy or IGP metrics to a telecom PE—or without tearing down and rebuilding hub-bound traffic trombones. Two distinct IOS-XE architectures solve this: EIGRP Over-the-Top (OTP) pairs multi-hop unicast Route-Reflector-style EIGRP control planes with automatic LISP data encapsulation over an existing IP underlay (`UDP/4341`), while DMVPN Phase 3 pairs mGRE + IPSec with `ip nhrp redirect` and `ip nhrp shortcut` so spokes bypass hub summarization restrictions and build on-demand direct spoke-to-spoke tunnels.',
      keyConcepts: [
        {
          term: 'EIGRP Over-the-Top (OTP) Control & LISP Data Plane',
          detail:
            'OTP establishes multi-hop unicast EIGRP adjacencies (`neighbor <ip> <intf> remote <max-hops> lisp-encap`) or Hub Route Reflector (`remote-neighbors source <intf> unicast-listen lisp-encap`) across a provider IP/MPLS underlay without running EIGRP on the provider WAN. Data packets are dynamically encapsulated in LISP (`UDP/4341`, unencrypted unless paired with IPSec/GETVPN) directly toward the remote CE underlay IP.'
        },
        {
          term: 'DMVPN Phase 2 vs Phase 3 Split-Horizon & Next-Hop-Self',
          detail:
            'Legacy DMVPN Phase 2 forced hubs to disable `no ip split-horizon eigrp` AND `no ip next-hop-self eigrp` while prohibiting summarization—so every spoke held specific routes pointing directly to remote spoke tunnel IPs. DMVPN Phase 3 allows the hub to retain `summary-address` (and even `0.0.0.0/0`) with `ip next-hop-self eigrp` enabled, dramatically shrinking spoke routing tables.'
        },
        {
          term: 'DMVPN Phase 3 NHRP Redirect & NHRP Shortcut Override',
          detail:
            'When Spoke-1 sends spoke-to-spoke traffic via the Hub following a summary route, the Hub forwards the initial packets, detects ingress/egress on the same `mGRE` interface, and replies with an `NHRP Traffic Indication` (`ip nhrp redirect`). Spoke-1 issues an `NHRP Resolution Request` to Spoke-2, builds a dynamic IPSec/mGRE tunnel, and installs an `NHRP` `/32` or prefix override (`%` flag in RIB via `ip nhrp shortcut`) bypassing the Hub.'
        },
        {
          term: 'MTU / MSS Fragmentation Tax on LISP-OTP & mGRE/IPSec',
          detail:
            'OTP LISP encapsulation adds ~`36 bytes` (IPv4) of outer IP+UDP+LISP header (`max 1464` inner MTU over 1500-byte WAN); DMVPN `mGRE + IPSec AES-GCM + NAT-T` strips `60–90+ bytes` (`ip mtu 1400`, `ip tcp adjust-mss 1360`). Unclamped tunnels silently hang TLS/SMB flows when ICMP Fragmentation Needed is filtered.'
        },
        {
          term: 'OTP Route Reflector Single-Point vs Dual-RR Redundancy',
          detail:
            'In large EIGRP OTP deployments, a dedicated Hub acts as an EIGRP OTP Route Reflector (`lisp-encap`, passive transit or control-plane only with `next-hop-self` disabled). Always deploy dual redundant OTP RRs with `remote-neighbors` on separate POPs so a single RR reload never orphans new spoke registrations.'
        }
      ],
      architectureDetails: [
        'Preconditions: Verify bidirectional IP reachability across the WAN underlay between all CE Loopback/WAN interfaces (`UDP/4341` permitted for OTP LISP data plane; `UDP/500`, `UDP/4500`, `ESP`, and `GRE` permitted for DMVPN), and align `ip mtu` + `ip tcp adjust-mss` prior to migration.',
        'Platform Limits: EIGRP OTP (`lisp-encap`) and high-scale DMVPN Phase 3 + IPSec crypto are Catalyst 8200/8300/8500 and ASR1000 QFP router capabilities—Catalyst 9300/9500 campus switches do NOT offer hardware IPSec crypto or full OTP/DMVPN WAN headend scale (9500 supports basic non-IPSec NHRP/GRE only). Note also that native EIGRP OTP LISP encapsulation provides ZERO encryption on its own.',
        'Operational Risk Warning: Deploying EIGRP OTP across public internet circuits without wrapping it inside IPSec/GETVPN exposes all internal enterprise traffic in cleartext inside `UDP/4341` LISP frames! On DMVPN hubs, forgetting `no ip split-horizon eigrp` in Phase 2/3 or applying `ip nhrp redirect` on spokes instead of the Hub breaks direct spoke-to-spoke shortcut resolution and forces 100% hub hairpinning.',
        'Deterministic Rollback: Stage DMVPN Phase 3 or OTP on a parallel `Tunnel` or secondary `VRF` (`vrf` in Named EIGRP) during cutover; if NHRP shortcut resolution or LISP encap stalls, shift traffic back by raising the new interface EIGRP `delay` or shutting the test `Tunnel` / removing `remote-neighbors`.'
      ],
      cliConfigs: [
        {
          title: 'EIGRP OTP Route Reflector + DMVPN Phase 3 Hub Configuration',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / ASR1000)',
          code: `! === 1. EIGRP Over-the-Top (OTP) Route Reflector (Control-Plane Hub) ===
router eigrp OTP_WAN
 address-family ipv4 unicast autonomous-system 300
  ! Accept dynamic OTP spoke registrations via Loopback0 over provider IP underlay
  remote-neighbors source Loopback0 unicast-listen lisp-encap 10
  af-interface Loopback0
   no passive-interface
   no split-horizon
   ! Keep next-hop-self disabled on pure RR so spokes build direct LISP data plane
   no next-hop-self
  exit-af-interface
 exit-address-family
!
! === 2. DMVPN Phase 3 Hub mGRE + EIGRP Summarization ===
interface Tunnel100
 ip address 172.30.0.1 255.255.255.0
 ip mtu 1400
 ip tcp adjust-mss 1360
 ip nhrp network-id 100
 ip nhrp redirect
 tunnel source GigabitEthernet0/0/0
 tunnel mode gre multipoint
!
router eigrp DMVPN_P3
 address-family ipv4 unicast autonomous-system 301
  af-interface Tunnel100
   no passive-interface
   no split-horizon
   summary-address 10.0.0.0 255.0.0.0
  exit-af-interface
 exit-address-family`
        },
        {
          title: 'DMVPN Phase 3 Spoke Shortcut, OTP LISP Encap & Simulated Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === DMVPN Phase 3 Spoke Key Stanza ===
! interface Tunnel100
!  ip nhrp shortcut
!  ip nhrp nhs 172.30.0.1 nbma 203.0.113.10 multicast
!
show ip nhrp shortcut
show ip nhrp detail
show eigrp address-family ipv4 neighbors detail
show lisp session
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Spoke2-C8200# show ip nhrp shortcut
! Status: ok, CEF Adj: ok
! Target/Mask        NHOP            NBMA             Tunnel     Age
! 10.22.0.0/16       172.30.0.11     198.51.100.11    Tunnel100  00:04:12
!
! Spoke2-C8200# show ip route 10.22.0.0
! Routing entry for 10.22.0.0/16
!   Known via "eigrp 301", distance 90, metric 28160000, type internal
!   Redistributing via eigrp 301
!   Last update from 172.30.0.1 on Tunnel100, 00:04:12 ago
!   Routing Descriptor Blocks:
!   * 172.30.0.11 (Default-originated/NHRP shortcut), via Tunnel100`
        }
      ],
      expected:
        'Simulated evidence: `show ip nhrp shortcut` confirms direct spoke-to-spoke NHRP override (`10.22.0.0/16 -> NBMA 198.51.100.11`) triggered by Hub `ip nhrp redirect`, while `show ip route 10.22.0.0` shows spoke `Spoke2` bypassing the Hub summary next-hop (`172.30.0.1`) directly to `172.30.0.11`.',
      comparisonTable: {
        title: 'EIGRP OTP vs DMVPN Phase 2 vs DMVPN Phase 3',
        headers: ['Architecture Attribute', 'EIGRP OTP (LISP-Encap)', 'DMVPN Phase 2', 'DMVPN Phase 3'],
        rows: [
          ['Data-Plane Encapsulation', 'Dynamic LISP (`UDP/4341`), plaintext unless IPSec/GETVPN', 'mGRE + IPSec (`ESP`/`UDP 4500`)', 'mGRE + IPSec (`ESP`/`UDP 4500`)'],
          ['Hub Summarization Allowed?', 'Yes (with `no next-hop-self` on RR)', 'No (breaks spoke-to-spoke next-hop)', 'Yes (`ip nhrp redirect/shortcut` overrides)'],
          ['Hub `split-horizon` / `next-hop-self`', '`no split-horizon`, `no next-hop-self` on RR', '`no split-horizon`, `no next-hop-self` mandatory', '`no split-horizon`; `next-hop-self` permitted'],
          ['Spoke-to-Spoke Discovery', 'Direct via EIGRP CE-ID/LISP locator', 'Next-hop preserved in EIGRP Update + NHRP', 'On-demand via Hub `NHRP Traffic Indication`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'DMVPN Phase 3 spokes reach `Hub` subnets cleanly, yet spoke-to-spoke traffic (`10.21.0.0/16 <-> 10.22.0.0/16`) remains permanently hairpinned through `Hub`',
          causes: [
            '`ip nhrp redirect` was omitted on the Hub `Tunnel100`, or `ip nhrp shortcut` was omitted on one/both Spokes.',
            'Spokes sit behind symmetric port-translating NAT (`PAT`) that breaks direct spoke-to-spoke IPSec/NHRP resolution.'
          ],
          resolution: [
            'Confirm `ip nhrp redirect` on Hub `Tunnel100` and `ip nhrp shortcut` on Spoke `Tunnel100`, then inspect `show ip nhrp traffic` for `Traffic Indication` packets.',
            'Verify NBMA public IPs in `show ip nhrp` are directly reachable over `UDP/500`/`4500` without symmetric PAT blocking direct peer initiation.'
          ]
        },
        {
          symptom:
            'EIGRP OTP neighbors establish `UP` between branch `C8200` routers over a carrier L3VPN underlay, yet data-plane `ping` between branch LANs drops 100%',
          causes: [
            'Carrier or perimeter firewall blocks `UDP/4341` (LISP data plane) while permitting IP protocol 88 (EIGRP control plane) or vice versa.',
            'Wait-list or `lisp-encap` source interface mismatches an unrouted private IP not reachable across the provider WAN.'
          ],
          resolution: [
            'Run `show lisp session` and test `UDP/4341` reachability between the configured `remote-neighbors source` underlay IPs.',
            'Permit `UDP/4341` across transit ACLs/firewalls and ensure `ip mtu 1460` / `ip tcp adjust-mss 1420` accounts for the 36-byte LISP header.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can DMVPN Phase 3 Hubs advertise `summary-address 10.0.0.0/8` or `0.0.0.0/0` with `next-hop-self` enabled and still achieve direct spoke-to-spoke tunnels, whereas DMVPN Phase 2 breaks?',
          a: 'In DMVPN Phase 2, spokes rely purely on EIGRP preserving the original spoke tunnel IP (`no next-hop-self`), which fails if the Hub summarizes routes (summarization forces the Hub to claim ownership as next-hop). Phase 3 decouples next-hop discovery from EIGRP: when the Hub forwards initial spoke-to-spoke flows, `ip nhrp redirect` sends an NHRP Traffic Indication back to the source spoke, whose `ip nhrp shortcut` resolves the remote spoke’s NBMA IP and installs a CEF/RIB NHRP override.',
          difficulty: 'Principal'
        },
        {
          q: 'When would an enterprise architect deploy EIGRP Over-the-Top (OTP) over an existing carrier MPLS circuit instead of standard PE-CE BGP/EIGRP peering?',
          a: 'EIGRP OTP eliminates carrier routing coupling when merging acquired sites or migrating WANs—branch CEs run EIGRP directly across the provider IP service using `lisp-encap` (`UDP/4341`) without asking the ISP to support EIGRP VRF-Lite/PE-CE, preserving custom EIGRP metrics, Named Mode wide metrics, and fast convergence under enterprise control. However, OTP provides zero encryption natively unless layered with GETVPN or IPSec.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must an EIGRP OTP Route Reflector leave `next-hop-self` disabled while simultaneously disabling `split-horizon` on its tunnel/loopback source?',
          a: 'Disabling `split-horizon` lets the OTP RR reflect routes learned from Spoke-A out the exact same logical interface toward Spoke-B. Leaving `next-hop-self` disabled preserves Spoke-A’s underlay NBMA/Loopback address as the LISP encapsulation target so Spoke-A and Spoke-B exchange data directly instead of tromboning through the RR.',
          difficulty: 'Senior'
        },
        {
          q: 'What packet fragmentation failure silently breaks large TLS handshakes on newly deployed DMVPN Phase 3 and EIGRP OTP branches even when `ping 10.22.1.1` passes?',
          a: 'Standard 100-byte ICMP pings fit well below the encapsulation overhead, whereas 1500-byte `DF=1` HTTPS/TLS packets exceed the tunnel effective MTU (`~1400B` for mGRE+IPSec or `~1464B` for LISP-OTP). If PMTUD ICMP Type 3 Code 4 messages are blocked, large TLS packets hang indefinitely until `ip mtu` and `ip tcp adjust-mss` (`1360` or `1420`) clamp the MSS during the TCP SYN handshake.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build DMVPN Phase 3 EIGRP Summarization with NHRP Redirect/Shortcut Verification',
        objectives: [
          'Prove hub hairpinning prior to shortcut resolution, followed by direct spoke-to-spoke CEF redirection.',
          'Validate `ip tcp adjust-mss 1360` and `no split-horizon` behavior on mGRE Hub interfaces.'
        ],
        steps: [
          'Bring up a 3-router mGRE topology (`Hub`, `Spoke1`, `Spoke2`) running Named EIGRP with `summary-address 10.0.0.0/8` on `Hub` `Tunnel100`.',
          'Before enabling `ip nhrp shortcut` on `Spoke1`, run `traceroute 10.22.1.1` from `Spoke1` to observe the 2-hop hairpin through `172.30.0.1`.',
          'Enable `ip nhrp redirect` on `Hub` and `ip nhrp shortcut` on both spokes, trigger a new flow, and verify `show ip nhrp shortcut` and single-hop `traceroute` directly to `Spoke2`.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — EIGRP Over-the-Top (OTP)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-over-the-top.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — EIGRP OTP VRF Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-otp-vrf.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Addressing Configuration Guide — Configuring NHRP (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_nhrp.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 5. rt-isis-nsap-levels-dis
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-isis-nsap-levels-dis',
      title: 'IS-IS Architecture: NSAP/NET Addressing, L1/L2/L1-L2 Adjacencies, Overload Bit & DIS vs OSPF DR',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect IS-IS routing hierarchies from the ground up—decoding NSAP/NET identifiers, enforcing Level-1 vs Level-2 area boundaries, preventing suboptimal ATT-bit defaults, contrasting preemptive DIS against OSPF DR, and draining cores safely via Overload Bit.',
      tags: ['IOS-XE 17.15', 'IS-IS', 'NSAP NET', 'Level-1 Level-2', 'DIS', 'Overload Bit', 'Catalyst 9500'],
      overview:
        'Intermediate System to Intermediate System (IS-IS, ISO 10589 / RFC 1195) anchors massive service provider MPLS cores, Segment Routing underlays, and Cisco SD-Access fabrics because its router-boundary area model avoids OSPF interface-split complexity. Every IS-IS router operates within a single area identified by a Network Entity Title (NET), forms Level-1 intra-area or Level-2 backbone adjacencies directly over Layer 2 Data Link frames (`SAP 0xFEFE`), elects a preemptive Designated IS (DIS) without BDRs, and relies on the Attached (`ATT`) bit or `set-overload-bit` to steer transit cleanly during maintenance.',
      keyConcepts: [
        {
          term: 'NSAP / NET Structure (AFI + Area ID + System ID + NSEL)',
          detail:
            'A standard private IP-underlay NET (`49.0001.1921.6800.1001.00`) breaks into `AFI 49` (private local area), `Area ID` (`0001`, variable `1–13` bytes), fixed `6-byte System ID` (`1921.6800.1001`, commonly BCD-encoded from Loopback0), and `1-byte NSEL` (`00` indicating the router itself). Every router requires a globally unique System ID inside its flooding domain.'
        },
        {
          term: 'L1 vs L2 vs L1-L2 Area Boundary Model (Router-Level vs OSPF Interface-Level)',
          detail:
            'Unlike OSPF where interfaces belong to different areas and ABRs bridge them, an entire IS-IS router sits inside one area. `Level-1` routers only form L1 adjacencies with identical `Area ID` peers; `Level-2` routers form the contiguous backbone across identical OR differing `Area ID`s; default IOS-XE `is-type level-1-2` runs BOTH databases simultaneously, wasting memory/CPU unless pinned to `level-2-only` in flat cores.'
        },
        {
          term: 'ATT (Attached) Bit & Nearest-Exit Default Routing Trap',
          detail:
            'When an `L1-L2` router connects to other Level-2 areas, it sets the `ATT` bit in its L1 LSP (`0x01`). Pure `Level-1` routers automatically generate a `0.0.0.0/0` default route pointing to the closest L1-L2 border node—causing suboptimal asymmetrical routing if one L1-L2 router sits slightly closer than the optimal L2 WAN exit.'
        },
        {
          term: 'Preemptive DIS vs OSPF DR/BDR Election',
          detail:
            'On broadcast Ethernet LANs, IS-IS elects one Designated Intermediate System (`DIS`, highest `isis priority 0–127`, default `64`, tie-broken by highest SNPA/MAC) to originate a Pseudonode LSP and transmit periodic `CSNP` summaries every 10 seconds. Crucially, DIS election IS preemptive (`no BDR`), and all non-DIS routers form full adjacencies with every neighbor rather than stopping at `2-Way`.'
        },
        {
          term: 'Overload Bit (set-overload-bit) for Graceful Maintenance & BGP Sync',
          detail:
            'Setting `set-overload-bit` raises the `OL` flag in the router’s LSP (`0x04`), instructing all peers to route around it for transit traffic while preserving direct reachability to its own locally attached stub prefixes. Pairing `set-overload-bit on-startup wait-for-bgp` prevents silent BGP blackholes during core router bootups until BGP converges.'
        }
      ],
      architectureDetails: [
        'Preconditions: Standardize a deterministic BCD System ID scheme derived directly from `Loopback0` IPv4 addresses (`10.255.0.1` -> `0102.5500.0001`), explicitly set `is-type level-2-only` (unless an explicit two-level hierarchy is engineered), and always enable `metric-style wide` across every node.',
        'Platform Limits: Catalyst 9300/9500/9600 and Catalyst 8300/8500 support IOS-XE IS-IS across IPv4/IPv6 (`multi-topology`) and VRF instances; note that Catalyst 9200 Network Essentials licensing excludes full dynamic IS-IS routing (requires Advantage). Always check `show clns interface` and `show isis database` limits when running SD-Access or multi-area MPLS.',
        'Operational Risk Warning: Cloning VM/router templates (C8000V/CSR) with identical `net 49.0001...` System IDs causes catastrophic LSP sequence-number thrashing across the backbone. Leaving default `is-type level-1-2` on a flat enterprise core doubles LSP flooding and SPF calculations unnecessarily, while forgetting `set-overload-bit on-startup wait-for-bgp` causes transit packets to drop at booting core routers before MP-BGP finishes importing routes.',
        'Deterministic Rollback: Prior to flipping `is-type` or changing `net`, capture `show isis neighbors`, `show isis database`, and `show ip route isis`. Revert draining by executing `no set-overload-bit`, or restore the saved `net`/`is-type` stanza via `configure replace flash:pre_isis.cfg force`.'
      ],
      cliConfigs: [
        {
          title: 'Production Flat-Core Level-2 IS-IS with Overload BGP-Sync & Passive Loopback',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `router isis CORE_ISIS
 net 49.0001.0102.5500.0001.00
 is-type level-2-only
 metric-style wide
 ! Prevent transit blackholing on reboot until BGP converges
 set-overload-bit on-startup wait-for-bgp
 ! Suppress unnecessary IP interface flooding on management/user SVIs
 passive-interface Loopback0
 log-adjacency-changes
!
interface Loopback0
 ip address 10.255.0.1 255.255.255.255
 ip router isis CORE_ISIS
!
interface HundredGigE1/0/49
 ip address 10.10.1.1 255.255.255.254
 ip router isis CORE_ISIS
 isis network point-to-point
 isis priority 100 level-2
 bfd interval 50 min_rx 50 multiplier 3
 isis bfd`
        },
        {
          title: 'IS-IS Adjacency, DIS, Overload Flag & Database Inspection with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show isis neighbors detail
show isis database
show clns interface HundredGigE1/0/49
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500-1# show isis neighbors detail
! System Id      Type Interface   IP Address      State Holdtime Circuit Id
! Core-9500-2    L2   Hu1/0/49    10.10.1.2       UP    27       00
!   Area Address(es): 49.0001
!   SNPA: 001e.bd00.2211, BFD: Up (v4)
!   State Changed: 3d14h, LAN Priority: 000 (Point-to-Point), Format: Phase V
!
! Core-9500-1# show isis database
! IS-IS Level-2 Link State Database:
! LSPID                 LSP Seq Num  LSP Checksum  LSP Holdtime/Rmn  ATT/P/OL
! Core-9500-1.00-00   * 0x0000004A   0x9A12        1180 / 1180       0/0/0
! Core-9500-2.00-00     0x0000003C   0x4F88        1045 / 1045       0/0/1
! ! Note: Core-9500-2 has OL=1 (Overload Bit active during planned maintenance/boot)`
        }
      ],
      expected:
        'Simulated evidence: `show isis neighbors detail` confirms an `L2 UP` point-to-point adjacency (`Circuit Id 00`, zero DIS pseudonode) backed by `BFD: Up`, while `show isis database` displays `Core-9500-2.00-00` advertising `ATT/P/OL = 0/0/1` (`OL=1`) to steer transit traffic off `Core-9500-2` cleanly.',
      comparisonTable: {
        title: 'IS-IS DIS vs OSPF DR & Level Hierarchy',
        headers: ['Architectural Dimension', 'IS-IS (`DIS` & `L1/L2`)', 'OSPF (`DR/BDR` & `Areas`)'],
        rows: [
          ['LAN Election Preemption', '`DIS` is preemptive; adding higher priority takes over cleanly', '`DR` is non-preemptive (avoids churn until DR fails)'],
          ['Backup Designated Node', 'None (`no BDR`; any peer can become DIS immediately)', 'Mandatory `BDR` maintained on multi-access segments'],
          ['Broadcast Peer Adjacencies', 'Full adjacency with ALL neighbors (not just DIS)', '`DROTHER` stays `2-Way` with other `DROTHER`s'],
          ['Area Boundary Placement', 'On routers (`L1` / `L2` / `L1-L2`); link carries L1, L2, or both', 'Inside interfaces (`Area 0` ABR splits areas per link)'],
          ['Graceful Transit Drain', '`set-overload-bit` (`OL=1`) in LSP', '`max-metric router-lsa` (`65535` stub-router)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Two newly commissioned `Catalyst 8000V` routers across `Area 49.0001` repeatedly drop IS-IS adjacencies or exhibit missing routes with rapid LSP sequence increments',
          causes: [
            'Both virtual routers were deployed from the same base template and share the identical `6-byte System ID` inside their `net` address (`49.0001.1921.6800.1001.00`), causing each router to purge/overwrite the other’s LSP.'
          ],
          resolution: [
            'Run `show isis database` and `show clns protocol` on both nodes to verify `System ID` uniqueness.',
            'Assign a unique `net` System ID derived from each router’s unique `Loopback0` IP and clear IS-IS (`clear isis *`) cleanly.'
          ]
        },
        {
          symptom:
            'An edge `Level-1` router connected to dual `L1-L2` distribution nodes routes all internet/datacenter traffic over the slower secondary WAN exit',
          causes: [
            'Both `L1-L2` routers advertise the `ATT` bit into `Area 49.0001`; the `L1` router blindly installs `0.0.0.0/0` toward whichever `L1-L2` node sits at lower internal L1 metric—completely unaware of actual external L2 WAN latency/costs.'
          ],
          resolution: [
            'Inspect `show ip route 0.0.0.0` on the `L1` node and `show isis database` for `ATT=1`.',
            'Implement controlled L2-to-L1 route leaking on the `L1-L2` ABRs (or collapse the domain to flat `level-2-only`) so `L1` nodes see true end-to-end wide metrics.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can two IS-IS routers configured with completely different `Area ID`s (`49.0001` vs `49.0002`) still establish an `UP` adjacency over a direct link, whereas two `Level-1` routers in differing areas fail?',
          a: 'In IS-IS, `Area ID` matching is enforced strictly for `Level-1` adjacencies. `Level-2` forms the inter-area backbone, so `Level-2` and `Level-1-2` routers deliberately ignore `Area ID` mismatches on L2 Hellos and bring up an `L2` adjacency across differing areas—provided their `System ID`s remain unique.',
          difficulty: 'Senior'
        },
        {
          q: 'How does IS-IS `DIS` differ functionally from OSPF `DR`, and why can IS-IS afford preemptive DIS election without a `BDR`?',
          a: 'In OSPF, `DROTHER` peers do not synchronize LSAs directly with each other—they only form `FULL` adjacencies with the `DR` and `BDR`, so preempting the `DR` would tear down and rebuild `FULL` states across the LAN. In IS-IS, every router on a broadcast LAN forms full adjacencies with ALL other neighbors and exchanges LSPs directly; the `DIS` simply originates the Pseudonode LSP and sends periodic `CSNP` summaries every 10s, allowing clean preemption with zero adjacency tear-down.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is `set-overload-bit on-startup wait-for-bgp` considered mandatory on core MPLS/BGP routers running IS-IS?',
          a: 'During a core router reboot, IS-IS converges within seconds—long before MP-BGP re-establishes peerings and imports hundreds of thousands of VPN/Internet prefixes. Without `wait-for-bgp`, peers immediately send transit packets through the rebooted router, which drops them due to incomplete BGP FIB state. Holding `OL=1` until BGP converges steers transit traffic via redundant cores until forwarding is ready.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an engineer immediately change `is-type` from its IOS-XE default (`level-1-2`) to `level-2-only` when building a single-area enterprise core?',
          a: 'Leaving routers at default `level-1-2` forces every node to maintain two separate Link-State Databases (L1 and L2), send separate L1 and L2 IIH Hellos on every broadcast interface, generate duplicate LSPs, and run two SPF engines—doubling control-plane overhead for zero architectural gain in a single-level core.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Level-2 IS-IS Core, Verify P2P vs DIS Pseudonode & Test Overload Drain',
        objectives: [
          'Contrast broadcast DIS Pseudonode LSP (`R1.01-00`) against `isis network point-to-point` (`Circuit Id 00`).',
          'Demonstrate transit traffic rerouting around a core node when `set-overload-bit` (`OL=1`) is enabled.'
        ],
        steps: [
          'Deploy a 3-router IS-IS core (`R1`, `R2`, `R3`) with `is-type level-2-only` and `metric-style wide`, leaving Ethernet links at broadcast default first and inspecting `show isis database` for `.01-00` Pseudonode LSPs.',
          'Configure `isis network point-to-point` on `/31` links and verify Pseudonode LSPs disappear cleanly.',
          'Apply `set-overload-bit` on `R2` and confirm `show isis database` sets `OL=1` while `R1->R3` transit shifts to the direct `R1–R3` link without breaking `R2` Loopback reachability.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring IS-IS Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_is_is_routing.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — Integrated IS-IS Overview and Configuration',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html'
        },
        {
          label: 'FRRouting Official Documentation — IS-IS Daemon (isisd)',
          url: 'https://docs.frrouting.org/en/latest/isisd.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 6. rt-isis-tlv-lsp-csnp-psnp
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-isis-tlv-lsp-csnp-psnp',
      title: 'IS-IS TLV Extensibility, LSP Flooding, CSNP/PSNP Synchronization & MTU Padding Traps',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Decode IS-IS Layer 2 CLNS transport, Type-Length-Value (TLV) protocol extensibility, CSNP/PSNP database synchronization mechanics, and the critical pitfalls of IS-IS Hello padding across inconsistent L2 MTU circuits.',
      tags: ['IOS-XE 17.15', 'IS-IS TLV', 'CSNP PSNP', 'LSP Flooding', 'Hello Padding', 'MTU', 'CLNS'],
      overview:
        'IS-IS owes its multi-decade longevity across IPv4, IPv6, MPLS Traffic Engineering, Segment Routing, and EVPN underlays to its Type-Length-Value (TLV) encoding inside Link State PDUs (LSPs) riding directly inside Layer 2 Ethernet frames (`802.2 LLC SAP 0xFEFE`) rather than IP headers. Because IS-IS carries no IP transport dependency, it resists IP-layer spoofing and extends effortlessly via new TLVs without redesigning the base protocol—yet its default `hello padding` behavior intentionally inflates IIH frames to full interface MTU (`1497+` bytes), surfacing hidden carrier MTU defects immediately or creating silent LSP flooding blackholes if disabled carelessly.',
      keyConcepts: [
        {
          term: 'CLNS Layer 2 Encapsulation & Security Isolation',
          detail:
            'IS-IS PDUs (`IIH`, `LSP`, `CSNP`, `PSNP`) encapsulate directly inside 802.2 LLC frames (`DSAP=0xFE, SSAP=0xFE, Control=0x03`), NOT inside IP packets (`IP protocol 89` is OSPF). An attacker on a remote subnet cannot inject forged IS-IS packets across Layer 3 hops because IS-IS never routes over IP.'
        },
        {
          term: 'Core vs Extended IS-IS TLVs (128/130 vs 22/135/235/236)',
          detail:
            'Every IS-IS PDU is a header plus variable `TLV` tuples (`Type`, `Length`, `Value`): `TLV 1` (Area Addr), `TLV 129` (NLPID: `0xCC` IPv4 / `0x8E` IPv6), `TLV 132` (Interface IP), and `TLV 137` (Dynamic Hostname). Legacy narrow metrics use `TLV 2` (6-bit metric) and `TLV 128/130`, whereas modern `metric-style wide` uses `TLV 22` (24-bit Extended IS Reachability + Sub-TLVs for TE/SR) and `TLV 135` (32-bit Extended IP Reachability), plus `TLV 235/236` for Multi-Topology IPv6.'
        },
        {
          term: 'LSPID Structure (SystemID.Pseudonode-Fragment) & Remaining Lifetime',
          detail:
            'An LSP Identifier such as `0102.5500.0001.00-02` encodes the originating `System ID`, `00` for real router (`01+` for LAN Pseudonode), and `02` for LSP Fragment number when a single node exceeds `lsp-mtu` (`1492` default). Unlike OSPF counting LSA age *upward* to `3600s`, IS-IS counts `Holdtime` *downward* from `max-lsp-lifetime` (`1200s` default) toward `0` (`purge`), refreshing every `900s` (`lsp-refresh-interval`).'
        },
        {
          term: 'CSNP vs PSNP Synchronization (P2P vs Broadcast LAN)',
          detail:
            '`CSNP` (Complete Sequence Number PDU) lists the entire LSDB summary; on broadcast LANs the `DIS` multicasts `CSNP`s every `10s` (`no explicit ACK`), and peers request missing LSPs via `PSNP`. On Point-to-Point links, `CSNP` is sent once at adjacency startup and every received `LSP` is explicitly acknowledged with a `PSNP` (`retransmit` if unacknowledged).'
        },
        {
          term: 'Hello Padding (IIH Padding) & lsp-mtu Traps',
          detail:
            'By default, IOS-XE pads every IS-IS Hello (`IIH`) to the full interface MTU (`1497` bytes on 1500B Ethernet) to detect asymmetric carrier L2 MTU blackholes BEFORE forming an adjacency. Disabling `no isis hello padding` allows the adjacency to form over a 1400B MTU link—but causes large `1492`-byte `LSP` updates to drop silently unless `lsp-mtu` is lowered too!'
        }
      ],
      architectureDetails: [
        'Preconditions: Standardize physical/L2 MTU end-to-end across transit trunks (`system mtu` / interface `mtu 9000` or `1500` consistent), set `lsp-mtu` cleanly below the lowest underlay link MTU (e.g., `1400` on encapsulated MPLS/GRE links, `1492` default on clean Ethernet), and enable IS-IS HMAC-MD5 or SHA cryptographic authentication (`authentication mode md5` / `key-chain`) on exposed WAN links.',
        'Platform Limits: Catalyst 9500/9600 and Catalyst 8300/8500 on IOS-XE 17.15 support RFC 5310 HMAC-SHA authentication for IS-IS (`authentication mode` with `key-chain` using `cryptographic-algorithm hmac-sha-256`) and up to 256 LSP fragments per System ID (`00`–`FF`). Watch `lsp-gen-interval` and `lsp-refresh-interval` when scaling beyond `2,000+` prefixes.',
        'Operational Risk Warning: Applying `no isis hello padding` as a blind fix for an adjacency stuck in `INIT` over a QinQ/VPLS circuit lets the Hello succeed at 60 bytes while `1492`-byte `LSP` floods fail silently—resulting in an `UP` neighbor whose LSDB never converges (`missing routes` / `retransmit storms`). Conversely, keeping `hello padding` enabled protects against partial LSDB corruption by refusing broken-MTU links outright.',
        'Deterministic Rollback: Capture `show isis database detail`, `show clns traffic`, and `show isis lsp-log` prior to modifying `lsp-mtu`, `hello padding`, or authentication key-chains. If LSDB checksum or retransmission errors spike after a key/MTU change, restore `lsp-mtu 1492` and `hello padding` (or roll back the `key-chain` transition mode) via `configure replace flash:pre_isis_tlv.cfg force`.'
      ],
      cliConfigs: [
        {
          title: 'IS-IS Wide TLV, HMAC-SHA Authentication, LSP Timers & Encapsulation MTU Alignment',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / Catalyst 9500)',
          code: `key chain ISIS_HMAC_KEYS
 key 1
  key-string 0 Str0ng_Core_ISIS_Key_2026
  cryptographic-algorithm hmac-sha-256
!
router isis CORE_ISIS
 net 49.0001.0102.5500.0001.00
 is-type level-2-only
 metric-style wide
 ! Explicitly harden LSP & SNP PDU authentication
 authentication mode md5 level-2
 authentication key-chain ISIS_HMAC_KEYS level-2
 ! Keep lsp-mtu safe below tunnel/QinQ overhead only when underlay is constrained
 lsp-mtu 1440
 max-lsp-lifetime 65535
 lsp-refresh-interval 65000
!
interface HundredGigE1/0/49
 ip router isis CORE_ISIS
 isis network point-to-point
 ! Keep default hello padding enabled on physical L2/L3 trunks to catch MTU mismatches early
 isis hello padding`
        },
        {
          title: 'TLV, LSP Fragment, CSNP/PSNP & Authentication Verification with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show isis database detail
show clns traffic | include IS-IS|LSP|CSNP|PSNP|Auth
show isis lsp-log
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-R1# show isis database detail
! IS-IS Level-2 Link State Database:
! LSPID                 LSP Seq Num  LSP Checksum  LSP Holdtime/Rmn  ATT/P/OL
! Core-R1.00-00       * 0x00000091   0xE21A        64882/64882       0/0/0
!   Area Address: 49.0001
!   NLPID:        0xCC (IPv4) 0x8E (IPv6)
!   Hostname:     Core-R1 (TLV 137)
!   Router ID:    10.255.0.1 (TLV 134)
!   Metric: 10         IS-Extended Core-R2.00 (TLV 22)
!   Metric: 10         IP-Extended 10.255.0.1/32 (TLV 135)
!
! Core-R1# show clns traffic | include IS-IS|CSNP|PSNP|Auth
! IS-IS: CSNP Sent: 14, CSNP Rcvd: 14, PSNP Sent: 82, PSNP Rcvd: 79
! IS-IS: Auth Failures: 0, LSP Checksum Errors: 0, Retransmitted LSPs: 1`
        }
      ],
      expected:
        'Simulated evidence: `show isis database detail` displays modern `TLV 22` (`IS-Extended`), `TLV 135` (`IP-Extended`), `TLV 137` (`Hostname`), and `NLPID 0xCC/0x8E`, while `show clns traffic` confirms synchronized `CSNP`/`PSNP` exchanges with zero `Auth Failures` or `LSP Checksum Errors`.',
      comparisonTable: {
        title: 'IS-IS PDU Types & Key TLV Functions',
        headers: ['PDU / TLV Identifier', 'Scope & Transport', 'Core Engineering Function'],
        rows: [
          ['`IIH` (L1/L2/P2P Hello)', 'Multicast L2 (`0180.c200.0014/15` or P2P)', 'Discovers neighbors, verifies Area/Auth/MTU (`hello padding`), elects DIS'],
          ['`LSP` (Link State PDU)', 'Flooded across L1 or L2 domain', 'Carries topology/prefix TLVs; counts lifetime down to `0` (`max-lsp-lifetime`)'],
          ['`CSNP` (Complete SNP)', '10s multicast by DIS; once at P2P up', 'Summarizes full LSDB headers (`LSPID`, `Seq`, `Checksum`, `Holdtime`)'],
          ['`PSNP` (Partial SNP)', 'Multicast LAN or unicast P2P', 'Requests missing LSPs (LAN/P2P) and acknowledges received LSPs (P2P)'],
          ['`TLV 22` & `TLV 135`', 'Inside L1/L2 LSP (`metric-style wide`)', '24-bit link metrics (+ TE/SR sub-TLVs) and 32-bit IPv4 prefix reachability']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'An IS-IS peer over a carrier QinQ circuit stays stuck in `INIT`, while removing `hello padding` brings it `UP` yet leaves remote prefixes missing from `show ip route`',
          causes: [
            'The carrier circuit passes standard 1500B IP frames (`1514` L2) but drops 1518+ byte QinQ-tagged `IIH` padded frames or `1492`-byte `LSP` frames.'
          ],
          resolution: [
            'Re-enable `isis hello padding` to prevent silent partial sync, inspect physical/carrier MTU using `ping <peer> size 1500 df-bit`, and either raise carrier MTU to `1522+` (`jumbo`) or reduce `clns mtu` / `lsp-mtu 1400` symmetrically across the domain.'
          ]
        },
        {
          symptom:
            '`show clns traffic` increments `Retransmitted LSPs` rapidly on a P2P trunk while CPU stays elevated',
          causes: [
            'A mismatched `authentication key-chain` or asymmetric `LSP` MTU/checksum drop prevents the peer from sending `PSNP` acknowledgments for flooded LSP fragments.'
          ],
          resolution: [
            'Verify matching authentication mode (`md5` vs `hmac-sha-256`) and `key-chain` on both routers via `show isis lsp-log` and `debug isis update-packets`.',
            'Ensure `lsp-mtu` does not exceed the smallest `clns mtu` along any P2P path in the flooding domain.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can IS-IS incorporate brand-new technologies like IPv6, MPLS-TE, Multi-Topology, and Segment Routing SIDs without rewriting its core packet engine, unlike OSPFv2 requiring OSPFv3?',
          a: 'OSPFv2 hard-coded IPv4 semantics into its packet headers, Router-LSA link structures, and Network-LSA LS-IDs, forcing an entirely separate protocol (`OSPFv3`, RFC 5340) for IPv6. IS-IS rides directly on Layer 2 CLNS (`SAP 0xFEFE`) and stores every piece of routing state inside generic `TLV` tuples (`TLV 22`, `135`, `236`, Segment Routing sub-TLVs)—so supporting a new address family or MPLS label index simply requires defining a new TLV codepoint.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain why blindly adding `no isis hello padding` to fix an IS-IS adjacency stuck in `INIT` often turns a visible adjacency alarm into an invisible LSDB split-brain.',
          a: 'IS-IS deliberately pads Hello (`IIH`) packets to the interface MTU to verify full-MTU L2 integrity before admitting the neighbor. Turning padding off lets small 60-byte Hellos form an `UP` adjacency over an MTU-impaired carrier link, yet large `1492`-byte `LSP` floods still drop silently in transit—leaving both peers `UP` with unsynchronized routing tables.',
          difficulty: 'Principal'
        },
        {
          q: 'Contrast how IS-IS `CSNP` and `PSNP` achieve reliable flooding on a Point-to-Point link versus a broadcast Ethernet LAN.',
          a: 'On a Point-to-Point link, peers exchange one initial `CSNP` upon startup to sync databases, and every subsequent `LSP` flood is explicitly acknowledged by a `PSNP` (retransmitted until acked). On a broadcast LAN, no explicit `PSNP` ACKs are sent for normal floods—instead, the `DIS` multicasts a full `CSNP` every `10` seconds, allowing any router missing an LSP to request it via `PSNP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does IS-IS use `LSP Holdtime` counting downward to `0` (`max-lsp-lifetime 1200s` default) rather than OSPF’s upward-counting `LS Age`, and what happens if `lsp-refresh-interval` exceeds `max-lsp-lifetime`?',
          a: 'Counting downward toward zero makes purge evaluation uniform: any router whose LSP reaches `0` expires it (`purge`), and the originator refreshes its LSP every `lsp-refresh-interval` (`900s` default) to reset the countdown. Setting `lsp-refresh-interval` larger than `max-lsp-lifetime` causes valid LSPs to time out and get purged from all peers before the originator refreshes them.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Analyze IS-IS TLV 22/135/137, CSNP/PSNP Counters & MTU Hello-Padding Failure',
        objectives: [
          'Inspect `TLV 22`, `TLV 135`, and `TLV 137` in `show isis database detail` under `metric-style wide`.',
          'Reproduce and diagnose an MTU blackhole where `no isis hello padding` masks `LSP` synchronization loss.'
        ],
        steps: [
          'Configure `metric-style wide` on a 2-router IS-IS pair and inspect `show isis database detail` to map `TLV 22` neighbor descriptors and `TLV 135` IP prefixes.',
          'Lower the L2 path MTU on an intermediate switch/bridge to `1400` bytes while keeping router interfaces at `1500` and verify `IIH` hello padding prevents adjacency formation.',
          'Test `no isis hello padding` temporarily to observe `UP` adjacency paired with stuck `PSNP`/missing large LSP fragments, then align `lsp-mtu 1350` and re-enable `hello padding` cleanly.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — Integrated IS-IS Overview',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring IS-IS Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_is_is_routing.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — IS-IS Security and Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-scty-0.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 7. rt-isis-leaking-mt-fast-conv
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-isis-leaking-mt-fast-conv',
      title: 'IS-IS L2-to-L1 Route Leaking, Multi-Topology (RFC 5120), Wide Metrics & SPF/PRC Fast Convergence',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate suboptimal L1 ATT-bit routing via L2-to-L1 route leaking protected by the RFC 5302 Up/Down bit, isolate IPv4/IPv6 topologies with RFC 5120 Multi-Topology, and accelerate failover using PRC, iSPF, and sub-second SPF throttling.',
      tags: ['IOS-XE 17.15', 'IS-IS Route Leaking', 'Multi-Topology', 'RFC 5120', 'Up/Down Bit', 'PRC', 'Fast Convergence'],
      overview:
        'Out-of-the-box multi-level IS-IS suffers two operational traps in dual-homed enterprise topologies: pure Level-1 routers blindly follow the nearest L1-L2 border node’s ATT-bit `0.0.0.0/0` default regardless of actual Level-2 WAN distance, and default Single-Topology IPv6 mode blackholes IPv6 prefixes whenever a single link in the shortest IPv4 path lacks IPv6 configuration. Engineered L2-to-L1 route leaking (loop-protected by the Up/Down bit in TLV 135), RFC 5120 Multi-Topology (`multi-topology` under IPv6 AF), Wide Metrics (`metric-style wide`), and exponential SPF/LSP throttling + Partial Route Calculation (PRC) achieve crisp sub-second IGP convergence without topology coupling.',
      keyConcepts: [
        {
          term: 'L2-to-L1 Route Leaking & the Up/Down Bit Loop Guard',
          detail:
            'Configuring `redistribute isis ip level-2 into level-1 route-map <RM>` on dual L1-L2 ABRs injects specific L2 prefixes into the L1 area so L1 routers pick the truly optimal exit based on cumulative wide metrics rather than nearest-ABR `ATT` bit. Crucially, the ABR marks leaked prefixes with the `Up/Down` (`U/D`) bit set (`Down=1`) inside `TLV 135`; peer L1-L2 routers strictly refuse to re-advertise any `U/D=1` L1 prefix back into Level-2, guaranteeing loop freedom.'
        },
        {
          term: 'RFC 5120 Multi-Topology (MT-IS-IS) vs Single-Topology IPv6 Trap',
          detail:
            'Legacy `Single-Topology` IS-IS shares one SPF tree for both IPv4 (`MT 0`) and IPv6 (`MT 2` disabled): if an interface along the shortest IPv4 path drops IPv6, IPv6 packets still get routed onto that IPv4-only hop and drop! Enabling `multi-topology` under `address-family ipv6` builds independent `TLV 222/236` MT-2 topologies and runs separate SPFs so IPv4 and IPv6 diverge safely during phased dual-stack rollouts.'
        },
        {
          term: '24-Bit / 32-Bit Wide Metrics Ceiling vs 6-Bit Narrow Cap',
          detail:
            'Legacy narrow metrics cap individual IS-IS interface metrics at `63` (6-bit) and total path metric at `1023`, breaking 10G/25G/100G cost differentiation and prohibiting L2-to-L1 leaking loop protection cleanly (`Up/Down` bit lives cleanly in `TLV 135`). Enabling `metric-style wide` unlocks `16,777,214` per-link metrics (`TLV 22` / `TLV 135`), Traffic Engineering sub-TLVs, and Segment Routing SIDs.'
        },
        {
          term: 'Full SPF vs iSPF vs Partial Route Calculation (PRC)',
          detail:
            'When a router link or adjacency changes, IS-IS runs Dijkstra SPF (`iSPF` recalculates only the affected sub-tree). When only a leaf IP prefix (`TLV 135`) flaps while router-to-router topology (`TLV 22`) stays intact, IS-IS triggers `Partial Route Calculation (PRC)`—updating only the changed prefix inside milliseconds without running full SPF.'
        },
        {
          term: 'Exponential SPF/LSP-Gen/PRC Throttling & BFD Integration',
          detail:
            'IOS-XE defaults wait seconds before originating LSPs or triggering SPF on bursty flaps. Tuning `spf-interval 5 50 200`, `lsp-gen-interval 5 50 200`, `prc-interval 5 50 200`, and `isis bfd` triggers first computation within `50ms` while applying exponential backoff during continuous link-flap storms.'
        }
      ],
      architectureDetails: [
        'Preconditions: Ensure `metric-style wide` runs on 100% of Level-1 and Level-2 routers before activating L2-to-L1 route leaking or `multi-topology` (mixed narrow/wide routers silently drop `TLV 135` / `TLV 236` routes!). Audit every dual-homed L1-L2 border pair so identical `route-map` leaking prefixes match on both ABRs.',
        'Platform Limits: Catalyst 9500/9600 and Catalyst 8300/8500 on IOS-XE 17.15 support RFC 5120 Multi-Topology (`multi-topology` transition mode during migration, then pure `multi-topology`), `iSPF`, `PRC`, and local microloop avoidance (`microloop avoidance protected`). Keep leaked L2-to-L1 prefix sets strictly filtered to loopbacks/core summaries (`<500` prefixes) so branch L1 switch FIBs stay lean.',
        'Operational Risk Warning: Toggling `multi-topology` straight from Single-Topology IPv6 without `multi-topology transition` drops IPv6 IS-IS reachability across the area until all routers flip simultaneously! Similarly, leaking full L2 BGP/IGP tables (`permit any`) into small L1 campus closets removes the entire memory benefit of Level-1 segmentation.',
        'Deterministic Rollback: Snapshot `show isis topology`, `show isis ipv6 topology`, and `show isis rib` prior to edits. If `multi-topology` transition or aggressive `spf-interval` timers trigger CPU churn, revert via `multi-topology transition` (or `no multi-topology`) and restore conservative `spf-interval 5 1000 5000` or `configure replace flash:pre_isis_mt.cfg force`.'
      ],
      cliConfigs: [
        {
          title: 'IS-IS L2-to-L1 Controlled Route Leaking, RFC 5120 MT IPv6 & Fast-Convergence Timers',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `ip prefix-list PFX_L2_CORE_SUMMARIES seq 10 permit 10.255.0.0/16 le 32
ip prefix-list PFX_L2_CORE_SUMMARIES seq 20 permit 10.100.0.0/16
!
route-map RM_LEAK_L2_TO_L1 permit 10
 match ip address prefix-list PFX_L2_CORE_SUMMARIES
!
router isis ENT_CORE
 net 49.0010.0102.5500.0011.00
 is-type level-1-2
 metric-style wide
 ! Sub-second initial reaction (50ms) with exponential flap-dampening (max 5s)
 spf-interval 5 50 200
 lsp-gen-interval 5 50 200
 prc-interval 5 50 200
 ispf level-1-2
 microloop avoidance protected
 ! Leak selected L2 core routes down into L1 area (Up/Down bit prevents loop back to L2)
 redistribute isis ip level-2 into level-1 route-map RM_LEAK_L2_TO_L1
 !
 address-family ipv6
  multi-topology
  spf-interval 5 50 200
  prc-interval 5 50 200
 exit-address-family`
        },
        {
          title: 'Up/Down Bit, Multi-Topology RIB & SPF/PRC Log Verification with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show isis rib 10.255.0.2 255.255.255.255
show isis database detail | include 10.255.0.2|Metric:
show isis spf-log
show isis ipv6 topology
!
! === Simulated IOS-XE CLI Output (offline model) ===
! L1-Edge-SW1# show isis rib 10.255.0.2 255.255.255.255
! IS-IS IPv4 local RIB for Tag ENT_CORE:
!   10.255.0.2/32, [L1/30] (down-bit set), via 10.10.11.1, TenGigabitEthernet1/0/1
!     LSPID: ABR-1.00-00, Metric: 30, Up/Down Bit: 1 (L2->L1 leaked)
!
! L1-Edge-SW1# show isis spf-log
! Level 2 SPF Log:
!  When         Duration  Nodes  Count  Last Trigger LSP
!  00:14:02     3 ms      42     1      PRC: Core-PE2.00-00 (Prefix-only update)
!  02:41:19     8 ms      42     1      iSPF: ABR-2.00-00 (Link Down)`
        }
      ],
      expected:
        'Simulated evidence: `show isis rib` confirms `10.255.0.2/32` learned in Level-1 with `Up/Down Bit: 1` (`[L1/30]`) via the optimal `ABR-1` exit, and `show isis spf-log` records `3 ms` `PRC` execution for leaf-prefix updates versus `8 ms` `iSPF` for link topology changes.',
      comparisonTable: {
        title: 'IS-IS Convergence Mechanisms & Topology Controls',
        headers: ['Mechanism', 'Trigger Condition', 'CPU & Scope Impact', 'Key Operational Caveat'],
        rows: [
          ['Full SPF', 'Major topology changes / initial sync', 'Rebuilds entire Shortest Path Tree', 'Use `spf-interval` throttling to prevent CPU thrash'],
          ['Incremental SPF (`ispf`)', 'Single link/node flap in stable graph', 'Recalculates only affected sub-tree', 'Supports both L1 and L2 under `metric-style wide`'],
          ['Partial Route Calc (`PRC`)', 'Leaf prefix (`TLV 135`) add/withdraw only', 'Updates IP leaves without SPF tree rebuild', 'Requires `passive-interface` on access SVIs to stay fast'],
          ['L2->L1 Leaking (`Up/Down=1`)', 'Explicit `redistribute isis ip level-2 into level-1`', 'Prevents suboptimal `ATT`-bit exit', 'Filter strictly via `route-map` to protect L1 memory'],
          ['RFC 5120 `multi-topology`', 'Asymmetric IPv4 vs IPv6 link enablement', 'Separate IPv4 (`MT 0`) and IPv6 (`MT 2`) SPFs', 'Roll out via `multi-topology transition` first']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After enabling `ipv6 router isis` on select core links in a dual-stack campus, IPv6 traffic between dual-stack branches suddenly blackholes across an IPv4-only intermediate router',
          causes: [
            'IS-IS is still operating in Single-Topology mode (`no multi-topology`), so the IPv6 control plane follows the unified IPv4 SPF path across a router interface where IPv6 is disabled.'
          ],
          resolution: [
            'Check `show isis protocols` and `show isis ipv6 topology` to verify whether `MT-2` (`Multi-Topology`) is active.',
            'Deploy `multi-topology transition` under `address-family ipv6` across all routers sequentially, then finalize `multi-topology` once every node emits `TLV 236`.'
          ]
        },
        {
          symptom:
            'An L2-to-L1 leaked prefix (`10.255.0.2/32`) appears inside `Area 49.0010` on `ABR-1` yet fails to propagate cleanly through a legacy router running narrow metrics',
          causes: [
            'The legacy router uses `metric-style narrow` (`TLV 128/130`), ignoring `TLV 135` leaked routes (or stripping the RFC 5302 `Up/Down` loop flag behavior expected in wide mode).'
          ],
          resolution: [
            'Verify `metric-style wide` on every router via `show clns protocol` and upgrade any `narrow` or `transition` devices to pure `metric-style wide`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does the IS-IS `Up/Down` bit inside `TLV 135` guarantee zero routing loops when two redundant `L1-L2` ABRs leak Level-2 prefixes down into the same `Level-1` area?',
          a: 'When `ABR-1` leaks an L2 route into L1, it sets the `Up/Down` (`U/D`) bit to `1` (`Down`) in the L1 `TLV 135` advertisement. When `ABR-2` receives that L1 LSP, IS-IS rules strictly forbid any `L1-L2` router from re-advertising a `Down=1` L1 prefix back up into Level-2—breaking the L2->L1->L2 reflection cycle while letting L1 routers calculate true end-to-end wide metric paths.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can Single-Topology IPv6 IS-IS silently blackhole IPv6 traffic even when every router along the IPv6-capable backup path is healthy?',
          a: 'In Single-Topology mode, IS-IS computes a single unified SPF tree using IPv4 `TLV 22` links. If the shortest physical path `R1 -> R2 -> R3` carries IPv4 on all links while `R2` lacks IPv6 on `R2–R3`, `R1` still chooses `R2` as its next hop for `R3`’s IPv6 prefixes and drops IPv6 packets at `R2`. Enabling RFC 5120 `multi-topology` creates separate `MT-2` (`TLV 222/236`) link-state trees so IPv6 routes independently around `R2`.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational difference between `iSPF` and `PRC` in IS-IS convergence, and how does `passive-interface` on access SVIs maximize `PRC`?',
          a: '`iSPF` runs when a router-to-router link (`TLV 22`) changes, rebuilding only the affected branch of the SPF graph. `PRC` (Partial Route Calculation) triggers when only a leaf IP subnet (`TLV 135`) is added or withdrawn while the underlying node graph remains unchanged—updating FIB prefixes in ~2–5 ms without touching SPF. Keeping user SVIs `passive-interface` prevents spurious interface flaps from triggering full/iSPF topology events.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must you migrate an active dual-stack IS-IS core from Single-Topology to RFC 5120 Multi-Topology via `multi-topology transition` rather than toggling `multi-topology` directly?',
          a: 'Switching directly to `multi-topology` causes a router to immediately stop advertising IPv6 prefixes in standard `TLV 135/22` and move them exclusively into `MT-2` `TLV 236/222`, which un-migrated Single-Topology neighbors ignore—causing a hard IPv6 outage mid-cutover. `multi-topology transition` advertises BOTH TLVs simultaneously until every router supports `MT-2`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Verify L2-to-L1 Up/Down Bit Leaking & RFC 5120 Multi-Topology Divergence',
        objectives: [
          'Demonstrate asymmetric exit elimination via `redistribute isis ip level-2 into level-1` and inspect `Up/Down Bit: 1`.',
          'Prove IPv6 blackholing in Single-Topology mode vs automatic recovery under RFC 5120 `multi-topology`.'
        ],
        steps: [
          'Build a 4-router diamond (`L1-Spoke` dual-homed to `ABR-1` and `ABR-2`, both reaching `Core-PE` in L2 with `ABR-2 -> Core-PE` carrying metric `1000` vs `10` on `ABR-1`), and verify `L1-Spoke` breaks tie wrongly via `ATT` bit if `L1-Spoke -> ABR-2` metric is `5` vs `10`.',
          'Enable `redistribute isis ip level-2 into level-1 route-map RM_LEAK` on both ABRs and confirm `L1-Spoke` shifts to `ABR-1` with `Up/Down Bit: 1`.',
          'Disable IPv6 on `ABR-1 -> Core-PE` under Single-Topology to observe the IPv6 drop, then enable `multi-topology transition` -> `multi-topology` and confirm IPv6 shifts cleanly via `ABR-2`.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — IS-IS Fast Convergence',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-fsc-0.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — IS-IS Microloop Avoidance',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-uloop-local-avoid.html'
        },
        {
          label: 'IETF RFC 5120 — M-ISIS: Multi Topology (MT) Routing in Intermediate System to Intermediate Systems',
          url: 'https://www.rfc-editor.org/info/rfc5120/'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 8. rt-isis-vs-ospf-sp-core
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-isis-vs-ospf-sp-core',
      title: 'Engineering Trade-Offs: IS-IS vs OSPF for Large Enterprise Cores, MPLS/SR Underlays & Operational Simplicity',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Make defensible Principal architecture decisions between IS-IS and OSPFv2/v3 for large campus cores, Cisco SD-Access, and MPLS/Segment Routing underlays based on protocol mechanics, scaling limits, and operational staff readiness.',
      tags: ['IOS-XE 17.15', 'IS-IS vs OSPF', 'Architecture Trade-Offs', 'MPLS Underlay', 'SD-Access', 'Principal Design'],
      overview:
        'Selecting between IS-IS and OSPFv2/OSPFv3 for a large enterprise core or MPLS/SR underlay is rarely settled by raw SPF runtime alone—both run Dijkstra at comparable speed on modern Catalyst 9500/8500 CPUs. Instead, the decisive trade-offs center on address-family unification (one IS-IS instance carrying IPv4+IPv6+SR vs separate OSPFv2 and OSPFv3 processes), area-splitting agility (`L2` backbone flexibility vs rigid `Area 0` ABR constraints), Layer 2 CLNS transport security vs IP-layer exposure, Cisco SD-Access LAN automation alignment, and realistic NOC troubleshooting familiarity.',
      keyConcepts: [
        {
          term: 'Protocol Extensibility & Dual-Stack Consolidation',
          detail:
            'IS-IS runs a single daemon, single LSDB, and single flooding mechanism across IPv4, IPv6 (`MT-2`), MPLS-TE, and Segment Routing via modular TLVs. Classic enterprise OSPF requires maintaining separate `router ospf` (IPv4, RFC 2328) and `router ospfv3` (IPv6 or RFC 5838 multi-AF) processes with distinct LSA types (`Type 1/2/3/5` vs `Type 8/9`), doubling troubleshooting state.'
        },
        {
          term: 'Area Expansion Flexibility (Router Boundary vs Interface ABR)',
          detail:
            'Adding or merging a backbone region in OSPF forces every area to physically touch `Area 0` (or rely on fragile `virtual-link` hacks). Because IS-IS assigns areas per router (`L1` vs `L2`) rather than per interface, splitting a growing `Level-2` core or attaching new `Level-1` pods requires zero `Area 0` physical topology contortions.'
        },
        {
          term: 'Transport Security & Control-Plane Blast Radius',
          detail:
            'IS-IS operates over Layer 2 CLNS frames (`802.2 SAP 0xFEFE`) and cannot be injected or spoofed from remote L3 subnets—unlike OSPF (`IP protocol 89`), which demands strict `GTSM`/infrastructure ACLs on every router edge to block multi-hop IP spoofing (especially over tunnels/virtual-links).'
        },
        {
          term: 'Granular LSA Filtering & Campus Engineering Familiarity',
          detail:
            'OSPF dominates standard enterprise campuses because engineers immediately understand `Area 0`, `Stub`/`NSSA` LSA types (`Type 3/5/7`), `filter-list`, and IP-based Wireshark captures. Note also that IS-IS lacks OSPF’s rich intra-backbone area type toolbox (`Totally Stubby` / `NSSA` per-link isolation) without explicit `L1`/`L2` redistribution or `prefix-list` distribution controls.'
        },
        {
          term: 'Cisco SD-Access & Service Provider MPLS/SR Alignment',
          detail:
            'Cisco Catalyst Center LAN Automation and SD-Access Fabrics natively deploy flat `IS-IS` (`Level-2-only`, `metric-style wide`) for the L3 underlay precisely because IS-IS converges cleanly over unnumbered/P2P links without `Area 0` address-planning rigidities. Similarly, service-provider MPLS/SR cores strongly favor IS-IS for `TLV 22/135` sub-TLV agility.'
        }
      ],
      architectureDetails: [
        'Preconditions: Evaluate your NOC skill baseline, multi-vendor ecosystem (Catalyst 9500, Juniper MX/QFX, Arista EOS, Palo Alto/Fortinet NGFWs), and IPv6/Segment Routing roadmap BEFORE committing an enterprise standard to IS-IS or OSPF. Never mix IS-IS and OSPF inside the same core layer unless cleanly demarcated at BGP ASBR borders.',
        'Platform Limits: Catalyst 9200 Network Essentials licensing supports basic stub OSPF (`1` process, limited routes) but excludes IS-IS completely (`Advantage` license required for IS-IS on Catalyst 9000!). Additionally, perimeter NGFWs (Palo Alto PAN-OS, Fortinet FortiOS, Check Point Gaia) feature battle-tested OSPFv2/v3 support across VDOMs/VRs, whereas several firewall/SD-WAN platforms omit IS-IS or limit its features.',
        'Operational Risk Warning: Mandating IS-IS across a small/mid-size enterprise whose firewall and branch teams exclusively know OSPF introduces severe Mean-Time-To-Repair (`MTTR`) risk during 3 AM outages—especially when firewall/SD-WAN appliances cannot peer IS-IS cleanly and force unnecessary redistribution boundaries.',
        'Deterministic Rollback: When migrating an enterprise core from OSPF to IS-IS (ships-in-the-night parallel deployment), run IS-IS at a worse Administrative Distance (`distance 125` vs OSPF `110`) during burn-in, validate full LSDB and traceroute parity, flip AD (`115` vs OSPF raised to `130`), and preserve the untouched OSPF process disabled/passive until post-change soak completes.'
      ],
      cliConfigs: [
        {
          title: 'Ships-in-the-Night Parallel IS-IS Cutover Under OSPF (Safe AD Staging)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === Parallel Cutover Pattern: Keep OSPF (AD 110) Active While Validating IS-IS ===
router isis NEW_CORE
 net 49.0001.0102.5500.0001.00
 is-type level-2-only
 metric-style wide
 ! Stage IS-IS worse than OSPF (110) during initial LSDB burn-in
 distance 125 0.0.0.0 255.255.255.255
 passive-interface Loopback0
!
interface HundredGigE1/0/49
 ip address 10.10.1.1 255.255.255.254
 ip router isis NEW_CORE
 isis network point-to-point
 ! Existing OSPF remains untouched until validation sign-off
 ip ospf 10 area 0
 ip ospf network point-to-point`
        },
        {
          title: 'Dual-Protocol Underlay Audit & AD Preference Verification with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip protocols | include Routing Protocol|Distance
show isis rib 10.255.0.2 255.255.255.255
show ip route 10.255.0.2
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500-1# show isis rib 10.255.0.2 255.255.255.255
! IS-IS IPv4 local RIB for Tag NEW_CORE:
!   10.255.0.2/32, [L2/10], via 10.10.1.2, HundredGigE1/0/49
!
! Core-9500-1# show ip route 10.255.0.2
! Routing entry for 10.255.0.2/32
!   Known via "ospf 10", distance 110, metric 2, type intra area
!   Last update from 10.10.1.2 on HundredGigE1/0/49, 4w2d ago
! ! Once IS-IS local RIB matches 100%, remove "distance 125" and raise OSPF AD or shut OSPF`
        }
      ],
      expected:
        'Simulated evidence: `show isis rib` verifies complete `L2` IS-IS convergence (`10.255.0.2/32 [L2/10]`) ahead of cutover while `show ip route` safely retains `ospf 10` (`AD 110 < 125`) in the live FIB until final AD cutover.',
      comparisonTable: {
        title: 'Principal Decision Matrix: IS-IS vs OSPF',
        headers: ['Evaluation Criterion', 'IS-IS (`metric-style wide`)', 'OSPFv2 / OSPFv3'],
        rows: [
          ['Primary Best-Fit Domains', 'MPLS/SR SP cores, Cisco SD-Access underlays, large multi-AF cores', 'Campus/branch routing, NGFW/cloud/SD-WAN edge peering, Essentials SKUs'],
          ['Transport Layer', 'Layer 2 CLNS (`SAP 0xFEFE`, immune to L3 spoofing)', 'Layer 3 IP (`Protocol 89`; requires ACLs/GTSM at edges)'],
          ['IPv4 + IPv6 Unification', 'Single process + single LSDB (`MT-0`/`MT-2` TLVs)', 'Separate `ospf` / `ospfv3` processes (or RFC 5838 AFs)'],
          ['Firewall / Multi-Vendor Parity', 'Limited on NGFWs / Essentials switches', 'Universal across virtually every router, firewall & load balancer'],
          ['Area Contiguity Rule', 'Router-level L1/L2; no `Area 0` physical constraint', 'Strict `Area 0` backbone hub (`virtual-link` workaround if broken)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After selecting IS-IS for a campus core modernization, two branch `Catalyst 9200` access switches and a perimeter firewall refuse `router isis` CLI commands',
          causes: [
            'Catalyst 9200 running `Network Essentials` licensing lacks IS-IS routing feature entitlement, and many enterprise NGFW policies/appliances omit IS-IS support.'
          ],
          resolution: [
            'Keep IS-IS strictly within the `Advantage`-licensed core/aggregation underlay (`C9500`/`C9300` SD-Access), and run `eBGP` or `OSPF` cleanly at the firewall/branch edge boundary without leaking raw edge flaps into the IS-IS core.'
          ]
        },
        {
          symptom:
            'During a ships-in-the-night OSPF-to-IS-IS migration, flipping `distance` from `125` to `115` fails to switch routes onto IS-IS on half the core routers',
          causes: [
            'OSPF retains its default `AD 110`, which still beats IS-IS’s default `AD 115` (`110 < 115`). Removing `distance 125` leaves IS-IS at `115`, losing every prefix tie to OSPF `110`.'
          ],
          resolution: [
            'Either lower IS-IS `distance 105` temporarily (or raise OSPF `distance 130` uniformly across all routers in a coordinated step) while checking `show ip route` before gracefully decommissioning OSPF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When designing a brand-new enterprise core, under what concrete technical and organizational criteria do you select IS-IS over OSPF, and when is OSPF objectively the superior architectural choice?',
          a: 'Select IS-IS when building an MPLS/Segment Routing core, Cisco SD-Access underlay, or dual-stack SP-style backbone (`Advantage`-licensed Catalyst 9500/8500) where single-protocol IPv4/IPv6 TLVs, L2 CLNS isolation from IP spoofing, and flexible `L2` domain splitting matter—and staff are trained on IS-IS. Choose OSPF when peering directly with multi-vendor NGFWs, cloud gateways, SD-WAN edges, or `Network Essentials` switches where universal vendor support and lower NOC MTTR outweigh TLV extensibility.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can running IS-IS (`AD 115`) in parallel with OSPF (`AD 110`) during an IGP migration create silent asymmetric routing if half your routers drop OSPF while others keep OSPF at default AD?',
          a: 'Because OSPF `AD 110` beats IS-IS `AD 115`, any router still running OSPF continues installing OSPF paths (e.g., via an older backup link) while routers where OSPF was shut down switch to IS-IS paths—creating asymmetric traffic flows or temporary loops if costs differ. Always standardize AD inversion (`IS-IS 105` or `OSPF 130`) across all nodes first before turning OSPF off.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cisco Catalyst Center LAN Automation for SD-Access underlays automatically provision IS-IS rather than OSPF?',
          a: 'IS-IS uses Layer 2 CLNS transport and carries IP reachability inside `TLV 135`, enabling plug-and-play adjacency discovery across freshly auto-provisioned `/31` links without needing rigid OSPF `Area 0` design checks, area-type mismatches (`Stub`/`NSSA`), or separate OSPFv2/OSPFv3 processes for dual-stack fabrics.',
          difficulty: 'Senior'
        },
        {
          q: 'How does IS-IS protect its control plane natively against remote IP spoofing attacks compared to OSPF (`IP protocol 89`), and what extra step does OSPF require?',
          a: 'IS-IS encapsulates PDUs directly in Ethernet 802.2 LLC frames (`SAP 0xFEFE`) with no IP header—meaning non-directly-connected attackers cannot route spoofed IS-IS packets to a router. OSPF runs over IP (`Protocol 89`), requiring explicit infrastructure ACLs on edge/WAN interfaces plus `ttl-security` (`GTSM`) where supported to block forged multi-hop OSPF packets.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Execute Zero-Outage Ships-in-the-Night OSPF-to-IS-IS AD Cutover',
        objectives: [
          'Validate complete IS-IS `local RIB` convergence behind active OSPF (`AD 110`) using `distance 125`.',
          'Demonstrate safe atomic switchover using `distance 105` prior to OSPF removal.'
        ],
        steps: [
          'Establish a 3-router OSPF `Area 0` triangle (`R1–R2–R3`) with continuous `ping` traffic between `R1` and `R3` loopbacks.',
          'Deploy `router isis NEW_CORE` (`level-2-only`, `metric-style wide`, `distance 125`) across all links and verify `show isis rib` matches 100% of OSPF prefixes while `show ip route` stays on OSPF.',
          'Lower IS-IS `distance 105` across `R1–R3`, confirm `show ip route` transitions to `i L2 [105/...]` without dropping traffic, then decommission `router ospf` and restore default IS-IS `distance 115`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring IS-IS Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_is_is_routing.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring OSPF (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf.html'
        },
        {
          label: 'IETF RFC 2328 — OSPF Version 2',
          url: 'https://www.rfc-editor.org/info/rfc2328/'
        }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 9. rt-redist-seeds-ad-metrics
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-redist-seeds-ad-metrics',
      title: 'Redistribution Mechanics: Seed Metrics, Connected/Subnets Traps & Default AD (170 vs 110 vs 115 vs 20/200)',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate silent prefix drops during protocol redistribution by mastering IOS-XE seed metric requirements, the OSPF subnets trap, connected-interface inclusion behavior, BGP match internal external defaults, and Administrative Distance precedence.',
      tags: ['IOS-XE 17.15', 'Route Redistribution', 'Seed Metric', 'Administrative Distance', 'OSPF Subnets', 'BGP'],
      overview:
        'Most redistribution outages occur before a single routing loop even begins—routes silently vanish at the ASBR because engineers omit mandatory seed metrics or misunderstand IOS-XE redistribution filtering rules. Unlike OSPF (which defaults to seed metric `20` Type `E2`) and BGP (which imports IGP metrics into MED), EIGRP assigns an infinite seed metric to foreign protocols (`OSPF`, `IS-IS`, `BGP`) unless explicitly seeded, OSPF drops classless VLSM prefixes without `subnets`, redistributing OSPF into BGP silently excludes `External` Type-5/7 routes without `match internal external`, and IS-IS redistributes only Level-2 routes by default (`level-2`) unless `level-1-2` is specified.',
      keyConcepts: [
        {
          term: 'Protocol Seed Metric Rules (Infinite vs Fixed Defaults)',
          detail:
            'Redistributing into `EIGRP` from `OSPF`/`IS-IS`/`BGP` fails silently (`infinite metric`) unless `metric <bw> <delay> <rel> <load> <mtu>` or `default-metric` is supplied (`connected`/`static` take interface metrics). Redistributing into `OSPF` defaults to cost `20` Type `E2` (`1` from BGP); `IS-IS` defaults to cost `0` (`level-2` only unless `level-1-2` stated); `BGP` copies the source IGP metric into `MED` automatically.'
        },
        {
          term: 'The OSPF subnets Keyword & Redistributed Connected Inclusion',
          detail:
            'Running `redistribute eigrp 100` inside `router ospf` without appending `subnets` instructs IOS-XE to drop EVERY CIDR/VLSM prefix (logging `% Only classful networks will be redistributed`). Additionally, `redistribute <IGP_A>` into `<IGP_B>` ALSO injects directly connected interfaces participating in `IGP_A`—meaning an interface active in `EIGRP` enters `OSPF` automatically even without `redistribute connected`!'
        },
        {
          term: 'OSPF-to-BGP match internal external Trap',
          detail:
            'In IOS-XE `router bgp`, `redistribute ospf 1` defaults strictly to `internal` (`O` and `O IA`) routes ONLY! External `E1`/`E2` and NSSA `N1`/`N2` prefixes already inside OSPF are silently ignored unless you configure `redistribute ospf 1 match internal external 1 external 2 nssa-external 1 nssa-external 2`.'
        },
        {
          term: 'Administrative Distance Precedence (170 vs 110 vs 115 vs 20/200)',
          detail:
            'IOS-XE ranks local protocols strictly via AD (`Connected 0`, `Static 1`, `eBGP 20`, `EIGRP Internal 90`, `OSPF 110`, `IS-IS 115`, `EIGRP External 170`, `iBGP 200`). Crucially, a router only redistributes prefixes that are ACTUALLY installed in its active RIB (`show ip route`) from that source protocol—if `eBGP 20` beats `OSPF 110` for prefix `X`, `redistribute ospf` stops advertising `X`!'
        },
        {
          term: 'BGP bgp redistribute-internal Guardrail',
          detail:
            'By default, IOS-XE forbids redistributing `iBGP` (`AD 200`) into an IGP (`OSPF`/`EIGRP`) to prevent massive internet/backbone route leaks and loop hazards inside an AS. Enabling `bgp redistribute-internal` overrides that safeguard and should only be used with strict `prefix-list` / `route-map` boundaries.'
        }
      ],
      architectureDetails: [
        'Preconditions: Document the exact prefixes expected to cross every redistribution boundary using explicit `ip prefix-list` + `route-map` filters (NEVER deploy unfiltered `redistribute <proto>` statements in production!), verify active RIB ownership via `show ip route`, and pre-configure `redistribute maximum-prefix` thresholds in OSPF/EIGRP.',
        'Platform Limits: Catalyst 9300/9500/9600 and Catalyst 8300/8500 enforce identical IOS-XE RIB-to-Redistribution rules (`active RIB required`). On Catalyst 9200/9300 access/distribution closets, accidental injection of >`10,000` redistributed BGP prefixes into OSPF/EIGRP can exhaust `Network Essentials` or `SDM` FIB tables (`redistribute maximum-prefix` prevents meltdown).',
        'Operational Risk Warning: Assuming `redistribute ospf 1` into BGP exports all customer external routes silently drops every `O E1`/`O E2` prefix—while forgetting `metric` on `redistribute ospf 1` into EIGRP drops 100% of OSPF prefixes immediately with zero syslog error! Equally dangerous is failing to realize that only RIB-winning routes get redistributed when two protocols learn the same prefix.',
        'Deterministic Rollback: Apply `route-map` filters with `deny` safety entries before enabling `redistribute`, and keep `redistribute maximum-prefix <limit> <warn%>` enabled (`router ospf` -> `redistribute maximum-prefix 5000 80`). Roll back immediately by removing the `redistribute` line under the target protocol or restoring via `configure replace`.'
      ],
      cliConfigs: [
        {
          title: 'Deterministic Seed Metrics, OSPF Subnets, OSPF->BGP Match All & Prefix Guardrails',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `ip prefix-list PFX_ALLOWED_REDIST seq 10 permit 10.50.0.0/16 le 24
!
route-map RM_TO_EIGRP permit 10
 match ip address prefix-list PFX_ALLOWED_REDIST
 set tag 110
!
route-map RM_TO_OSPF permit 10
 match ip address prefix-list PFX_ALLOWED_REDIST
 set metric-type type-1
 set tag 90
!
router eigrp ENT_DIST
 address-family ipv4 unicast autonomous-system 100
  topology base
   ! Mandatory seed metric for OSPF->EIGRP (10G BW, 100us delay, 255 rel, 1 load, 1500 MTU)
   redistribute ospf 10 metric 10000000 10 255 1 1500 route-map RM_TO_EIGRP
  exit-topology
 exit-address-family
!
router ospf 10
 ! Mandatory "subnets" keyword + overload protection against runaway leaks
 redistribute maximum-prefix 2000 80
 redistribute eigrp 100 subnets route-map RM_TO_OSPF
!
router bgp 65100
 address-family ipv4 unicast
  ! Match internal AND external OSPF routes explicitly when intended
  redistribute ospf 10 match internal external 1 external 2 route-map RM_TO_OSPF`
        },
        {
          title: 'RIB Ownership, Seed Metric & Redistribution Verification with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip protocols | section Redistributing
show ip ospf database external 10.50.10.0
show ip eigrp topology 10.50.20.0/24
show ip route 10.50.0.0 255.255.0.0 longer-prefixes
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Dist-9500# show ip protocols | section Redistributing
!   Redistributing: ospf 10, eigrp 100
!     Default metric: 10000000 10 255 1 1500
!
! Dist-9500# show ip ospf database external 10.50.10.0
!   LS Type: AS External Link
!   Link State ID: 10.50.10.0 (External Network Number )
!   Network Mask: /24
!   Metric Type: 1 (Comparable directly to link state metric)
!   Metric: 20, External Route Tag: 90
!
! Dist-9500# show ip eigrp topology 10.50.20.0/24
!   State is Passive, FD is 2170880 (Redistributed from ospf 10, tag 110)`
        }
      ],
      expected:
        'Simulated evidence: `show ip ospf database external` confirms VLSM `/24` external Type-1 LSA injection with `Tag 90` (`subnets` applied), while `show ip eigrp topology` confirms OSPF-sourced `/24` installation using the explicit EIGRP seed metric (`Tag 110`).',
      comparisonTable: {
        title: 'IOS-XE Redistribution Defaults & Trap Matrix',
        headers: ['Target Protocol', 'Default Seed Metric', 'Primary Silent Drop Trap', 'Mandatory Best Practice'],
        rows: [
          ['EIGRP (`Classic`/`Named`)', '`Infinity` (for dynamic IGPs/BGP)', 'Zero routes injected if `metric` omitted', 'Always specify `metric <bw> <dly> 255 1 1500` + `route-map`'],
          ['OSPFv2 (`router ospf`)', 'Cost `20` Type `E2` (`1` from BGP)', 'Drops all VLSM prefixes if `subnets` omitted', 'Append `subnets` + set `redistribute maximum-prefix`'],
          ['IS-IS (`router isis`)', 'Cost `0`, `level-2` only', 'L1/L1-L2 routes ignored unless specified', 'Use `metric-style wide` + explicit `level-1`/`level-2`'],
          ['BGP (`router bgp`)', 'Copies source IGP metric to `MED`', '`redistribute ospf` ignores `E1`/`E2`/`N1`/`N2`', 'Add `match internal external 1 external 2` if needed']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After configuring `redistribute ospf 10` inside Named EIGRP `topology base`, `show ip eigrp topology` shows zero OSPF routes injected while connected subnets appear normally',
          causes: [
            'Neither `metric` on the `redistribute ospf 10` command nor `default-metric` under `topology base` was configured, so IOS-XE assigns an infinite seed metric to OSPF prefixes and discards them.'
          ],
          resolution: [
            'Add `metric 10000000 10 255 1 1500` directly to `redistribute ospf 10` (and confirm with `show ip eigrp topology` + `show ip protocols`).'
          ]
        },
        {
          symptom:
            'A core BGP border router running `redistribute ospf 10` advertises campus `O` and `O IA` subnets into BGP cleanly, yet fails to advertise static-redistributed `O E2` firewall prefixes',
          causes: [
            'IOS-XE BGP `redistribute ospf 10` matches `internal` OSPF routes exclusively by default and ignores `external 1/2` and `nssa-external` LSAs.'
          ],
          resolution: [
            'Update the BGP stanza to `redistribute ospf 10 match internal external 1 external 2 route-map RM_TO_BGP` (filtered strictly by `ip prefix-list` so unwanted external routes never leak into BGP).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does redistributing `OSPF` into `EIGRP` without a seed metric silently install zero routes, whereas redistributing `EIGRP` into `OSPF` without `subnets` only installs `/8`, `/16`, and `/24` classful boundaries?',
          a: 'EIGRP refuses to invent bandwidth/delay vector values for dynamic protocols like OSPF/IS-IS/BGP, defaulting their seed metric to `infinity` (unreachable) until `metric` or `default-metric` is provided. OSPF assigns a default cost of `20` (`E2`), but legacy IOS/IOS-XE `redistribute` syntax requires the `subnets` keyword to admit classless VLSM prefixes—omitting `subnets` drops every non-classful CIDR block silently.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can a connected subnet configured ONLY under `network` in EIGRP suddenly appear in OSPF as a Type-5 External LSA even though `redistribute connected` was never configured?',
          a: 'On IOS-XE, `redistribute eigrp 100 subnets` inside OSPF walks the active RIB for routes matching EIGRP **plus** all directly connected interfaces covered by EIGRP `network` statements (because EIGRP treats those interfaces as part of its protocol topology). Always filter `redistribute` via a strict `route-map` matching an `ip prefix-list` rather than expecting connected links to stay excluded.',
          difficulty: 'Principal'
        },
        {
          q: 'Suppose a border router runs `eBGP` (`AD 20`) and `OSPF` (`AD 110`), receives `10.90.0.0/24` via BOTH protocols, and configures `redistribute ospf 1` into EIGRP. Why does `10.90.0.0/24` disappear from EIGRP?',
          a: 'IOS-XE redistribution strictly reads the **active global/VRF RIB** (`show ip route`), NOT the protocol’s internal LSDB or BGP table. Because `eBGP` (`AD 20`) beats `OSPF` (`AD 110`) in the active RIB, `10.90.0.0/24` is owned by `bgp` in the RIB—so `redistribute ospf 1` finds no active OSPF route to inject into EIGRP.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `redistribute ospf 1` under `router bgp` silently drop firewall routes that already sit inside the OSPF LSDB as `O E2`, and what exact caution applies when adding `match external`?',
          a: 'IOS-XE defaults BGP’s `redistribute ospf` to `match internal` only (`O` and `O IA`) specifically as a safety mechanism to prevent re-injecting external BGP/static routes bouncing across ASBRs. Adding `match internal external 1 external 2` exports `E1`/`E2` LSAs, so it MUST be paired with an explicit `route-map` + `ip prefix-list` (or route tag denial) to avoid feeding BGP routes back into BGP via OSPF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce Seed Metric, OSPF Subnets & Active-RIB Preemption Traps',
        objectives: [
          'Verify silent route omission when EIGRP lacks a seed metric and when OSPF omits `subnets`.',
          'Prove how AD precedence (`eBGP 20` vs `OSPF 110`) suppresses OSPF redistribution.'
        ],
        steps: [
          'On a 2-protocol ASBR (`R2`), configure `redistribute ospf 10` in Named EIGRP without `metric` and confirm `show ip eigrp topology` remains empty for OSPF `/24` prefixes.',
          'Add `metric 10000000 10 255 1 1500` on EIGRP and test `redistribute eigrp 100` in OSPF with vs without `subnets` for a `/26` subnet.',
          'Inject `10.90.0.0/24` via `eBGP` (`AD 20`) onto `R2` alongside `OSPF` (`AD 110`) and confirm `redistribute ospf 10` immediately withdraws `10.90.0.0/24` from EIGRP.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Protocol-Independent Features (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/protocol_independent_features.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — IP Routing Protocol-Independent Features',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — OSPF Limit on Redistributed Routes (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf_limit_on_number_of_redistributed_routes.html'
        }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 10. rt-redist-two-way-tag-loop
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-redist-two-way-tag-loop',
      title: 'Two-Way Multi-Point Redistribution Loops (EIGRP EX 170 -> OSPF 110 -> EIGRP), Route Tags & AD Manipulation',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate catastrophic multi-point two-way redistribution routing loops and suboptimal path flipping between EIGRP and OSPF by pairing bidirectional Route Tags, domain Administrative Distance alignment, and EIGRP external AD overrides.',
      tags: ['IOS-XE 17.15', 'Two-Way Redistribution', 'Route Loops', 'Route Tags', 'AD Manipulation', 'EIGRP EX 170', 'OSPF 110'],
      overview:
        'Single-point redistribution between two routing protocols cannot loop on its own—but enterprise M&A integrations and dual-core migrations routinely connect two or more ASBRs performing mutual two-way redistribution (`EIGRP <-> OSPF`). Because EIGRP assigns Administrative Distance `170` to external routes (`D EX`) while OSPF assigns `110` uniformly to both internal and external (`O E1`/`O E2`) LSAs, an external route originating in the EIGRP domain (`AD 170`) gets injected into OSPF (`AD 110`) by ASBR-1, wins the AD race (`110 < 170`) on ASBR-2, and gets injected straight back into EIGRP as a preferred shorter-looking path—triggering persistent forwarding loops and route flapping until tagged and AD-hardened.',
      keyConcepts: [
        {
          term: 'Anatomy of the EIGRP EX (170) -> OSPF (110) Feedback Loop',
          detail:
            'Suppose prefix `172.20.10.0/24` enters the EIGRP domain as `D EX` (`AD 170`). `ASBR-1` redistributes it into OSPF (`O E2`). `ASBR-2` now sees `172.20.10.0/24` via BOTH EIGRP (`D EX`, `AD 170`) and OSPF (`O E2`, `AD 110`). Because `110 < 170`, `ASBR-2` drops its native EIGRP path, installs OSPF toward `ASBR-1` (looping through the OSPF core back to `ASBR-1`), and if `ASBR-1` loses its original link or metrics invert, both ASBRs oscillate routing ownership endlessly.'
        },
        {
          term: 'Bidirectional Route-Map Tagging (set tag / match tag deny)',
          detail:
            'Every multi-point ASBR MUST apply matching `route-map` tags in both directions: when injecting EIGRP into OSPF, stamp `set tag 100` (`EIGRP-origin`) and deny `match tag 200` (`OSPF-origin`); when injecting OSPF into EIGRP, stamp `set tag 200` and deny `match tag 100`! Both ASBRs share the identical tag policy so neither ASBR ever bounces foreign routes back into their home domain.'
        },
        {
          term: 'Why Route Tags Alone Still Fail Without AD Alignment (Suboptimal Hairpinning)',
          detail:
            'Route tags block protocol-to-protocol **re-redistribution**, NOT wrong local RIB selection! Even with perfect tags, `ASBR-2` still prefers OSPF (`AD 110`) over EIGRP External (`AD 170`) in its own RIB—forcing `ASBR-2` to route EIGRP-domain external traffic *through the entire OSPF core* to `ASBR-1` (and breaking symmetry if `ASBR-2` sits right next to the destination).'
        },
        {
          term: 'Targeted AD Manipulation (distance ospf external 175 vs EIGRP distance)',
          detail:
            'To prevent `OSPF External (110)` from beating `EIGRP External (170)` on `ASBR-2` (or `OSPF External` from hijacking native `EIGRP Internal 90` when summarized), either raise OSPF external AD per-router (`distance ospf external 175`, leaving intra/inter at `110`) or selectively lower EIGRP external AD (`distance eigrp 90 105`) ONLY where engineered cleanly.'
        },
        {
          term: 'Distinguishing Per-Prefix AD (`distance <ad> <src-ip> <mask> <acl>`) vs Process-Wide AD',
          detail:
            'Process-wide `distance ospf external 175` safely demotes ALL OSPF external LSAs below EIGRP `D EX 170` everywhere on the ASBRs without breaking internal OSPF `110`, whereas targeted `distance <ad> <advertising-rid> <wildcard> <prefix-acl>` scopes AD overrides to specific legacy prefixes during staged M&A migrations.'
        }
      ],
      architectureDetails: [
        'Preconditions: Map ALL redistribution boundaries across both domains (never assume there are only two ASBRs—check forgotten GRE/DMVPN routers too!), assign globally reserved domain Route Tags (`Tag 100 = EIGRP`, `Tag 200 = OSPF`, `Tag 65000 = BGP`), and confirm symmetric `route-map` policies on every boundary before enabling mutual redistribution.',
        'Platform Limits: Catalyst 9300/9500/9600 and Catalyst 8300/8500 support 32-bit route tags (`0–4294967295`) across EIGRP Named Mode (`TLV` extended tag support), OSPF Type-5/7 LSAs, IS-IS (`TLV 135` tag sub-TLV), and BGP. Beware legacy EIGRP `route-tag` incompatibilities if ultra-old IOS (<12.4) switches sit in the topology, and avoid excessive `distance <ad> ... <acl>` permutations that complicate audits.',
        'Operational Risk Warning: Deploying `distance eigrp 90 105` blindly on an ASBR where legitimate `O E2` routes from the OSPF side ALSO leak into EIGRP can cause `ASBR-1` to prefer the `EIGRP` redistributed copy (`AD 105`) over `ASBR-1`’s native `O E2` (`110`)—reversing the exact same loop in the opposite direction! Raising `distance ospf external 175` ONLY fixes EIGRP-external preference if OSPF-side externals aren’t simultaneously competing with another protocol at AD `171–179`. Always combine Route Tags + explicit Prefix-Lists (`source of truth`) + AD hygiene.',
        'Deterministic Rollback: Keep out-of-band console/management access outside the redistributed IGPs. If a redistribution loop triggers `%OSPF-4-FLOOD_WAR` or rapid RIB churn, immediately shut one ASBR’s redistribution (`no redistribute ...`) to break the two-point cycle back to single-point stability, then restore the pre-change baseline via `configure replace`.'
      ],
      cliConfigs: [
        {
          title: 'Multi-Point Two-Way EIGRP <-> OSPF Protection (Route Tags + OSPF External AD 175)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300 ASBR-1 & ASBR-2)',
          code: `! === Apply IDENTICAL Policy on BOTH ASBR-1 and ASBR-2 ===
route-map RM_EIGRP_TO_OSPF deny 10
 description Drop routes originally tagged by OSPF (200) to block loop-back
 match tag 200
!
route-map RM_EIGRP_TO_OSPF permit 20
 set metric-type type-1
 set tag 100
!
route-map RM_OSPF_TO_EIGRP deny 10
 description Drop routes originally tagged by EIGRP (100) to block loop-back
 match tag 100
!
route-map RM_OSPF_TO_EIGRP permit 20
 set tag 200
!
router ospf 10
 ! Prevent OSPF External (default 110) from hijacking native EIGRP External (170)
 distance ospf external 175
 redistribute maximum-prefix 5000 80
 redistribute eigrp 100 subnets route-map RM_EIGRP_TO_OSPF
!
router eigrp ENT_CORE
 address-family ipv4 unicast autonomous-system 100
  topology base
   redistribute ospf 10 metric 10000000 10 255 1 1500 route-map RM_OSPF_TO_EIGRP
  exit-topology
 exit-address-family`
        },
        {
          title: 'Tag Verification, AD Inspection & Loop Detection with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip route 172.20.10.0
show ip ospf database external 172.20.10.0
show route-map RM_OSPF_TO_EIGRP
show ip protocols | include Distance|Tag
!
! === Simulated IOS-XE CLI Output (offline model) ===
! ASBR-2# show ip route 172.20.10.0
! Routing entry for 172.20.10.0/24
!   Known via "eigrp 100", distance 170, metric 2585600, type external
!   Redistributing via eigrp 100, ospf 10
!   Tag 500 (from local EIGRP external source)
!   ! Notice OSPF E2 (AD 175) lost cleanly to EIGRP EX (AD 170) -> Zero hairpin!
!
! ASBR-2# show route-map RM_OSPF_TO_EIGRP
! route-map RM_OSPF_TO_EIGRP, deny, sequence 10
!   Match clauses:
!     tag 100
!   Policy routing matches: 148 packets (blocked 148 EIGRP-originated prefixes from re-entry)`
        }
      ],
      expected:
        'Simulated evidence: `show ip route 172.20.10.0` on `ASBR-2` retains the direct `eigrp 100` external path (`AD 170`) instead of switching to the OSPF-learned copy (`AD 175`), while `RM_OSPF_TO_EIGRP` sequence 10 actively drops `tag 100` prefixes from looping back into EIGRP.',
      comparisonTable: {
        title: 'Two-Way Redistribution Defense Layers',
        headers: ['Control Layer', 'Problem Solved', 'What Remains Vulnerable Alone?'],
        rows: [
          ['Bidirectional Route Tags (`100` / `200`)', 'Blocks prefix re-injection across protocol boundaries', 'Does NOT fix wrong local AD selection (`OSPF 110 < EIGRP EX 170`)'],
          ['`distance ospf external 175`', 'Prevents `O E1/E2` from overriding `EIGRP D EX 170` on ASBRs', 'Does NOT stop protocol re-injection without Tags/Prefix-Lists'],
          ['Explicit `ip prefix-list` Ownership', 'Confines each domain exclusively to its owned address space', 'Requires disciplined IPAM updates whenever new subnets launch'],
          ['`redistribute maximum-prefix`', 'Halts runaway table feedback loops from crashing core FIB', 'Acts as circuit breaker after fault rather than preventative filter']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After bringing up a second datacenter interconnect `ASBR-2` with mutual `EIGRP <-> OSPF` redistribution, traceroute to `172.20.10.5` bounces repeatedly between `ASBR-1` and `ASBR-2` before TTL expires',
          causes: [
            '`ASBR-2` lacked `RM_OSPF_TO_EIGRP` tag denial and `distance ospf external 175`, so `ASBR-2` chose OSPF (`AD 110`) toward `ASBR-1` over its direct EIGRP External (`AD 170`) link and injected it back into EIGRP.'
          ],
          resolution: [
            'Immediately remove one direction of redistribution on `ASBR-2` (`no redistribute ospf 10`) to break the loop.',
            'Deploy matching bidirectional `set tag` / `deny tag` route-maps plus `distance ospf external 175` on BOTH `ASBR-1` and `ASBR-2` before re-enabling dual-ASBR redistribution.'
          ]
        },
        {
          symptom:
            'Routes tagged with `set tag 100` in OSPF fail to match `match tag 100` inside `RM_OSPF_TO_EIGRP` on an older secondary branch router',
          causes: [
            'A legacy Classic EIGRP neighbor or third-party firewall sitting between `ASBR-1` and `ASBR-2` stripped or overwrote the route tag during intermediate redistribution.'
          ],
          resolution: [
            'Verify tag preservation end-to-end with `show ip ospf database external` and `show ip eigrp topology <prefix>`.',
            'Enforce strict `ip prefix-list` ownership boundaries (`EIGRP_SUBNETS` vs `OSPF_SUBNETS`) alongside route tags so tag stripping can never permit feedback loops.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Trace packet-by-packet why mutual two-way redistribution between EIGRP and OSPF at two ASBRs breaks immediately on `EIGRP External (D EX)` prefixes even when `EIGRP Internal` prefixes survive.',
          a: 'EIGRP Internal carries `AD 90` (`< OSPF 110`), so an ASBR retains its native EIGRP Internal path over OSPF’s advertised copy. EIGRP External (`D EX`) carries `AD 170` (`> OSPF 110`): once `ASBR-1` injects `D EX` into OSPF (`AD 110`), `ASBR-2` prefers the OSPF `110` copy over its own direct `D EX 170` route, drops the direct path, and injects the OSPF-learned prefix straight back into EIGRP—creating a persistent hairpin or oscillating forwarding loop.',
          difficulty: 'Principal'
        },
        {
          q: 'If both `ASBR-1` and `ASBR-2` already enforce symmetric `set tag 100` / `deny tag 100` and `set tag 200` / `deny tag 200` route-maps, what suboptimal routing bug STILL occurs unless you adjust Administrative Distance?',
          a: 'Route tags only stop a router from re-redistributing a tagged prefix back into the originating protocol; they do NOT alter which route wins the ASBR’s own RIB. `ASBR-2` will still see `OSPF E2 (AD 110)` beat `EIGRP EX (AD 170)` in `show ip route`, forcing `ASBR-2` to trombone external EIGRP traffic all the way across the OSPF backbone to `ASBR-1` instead of using its local EIGRP link.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare raising `distance ospf external 175` versus lowering `distance eigrp 90 105` on dual-ASBR `EIGRP <-> OSPF` boundaries—which mistake does lowering EIGRP external AD introduce?',
          a: 'Lowering EIGRP external AD to `105` solves `EIGRP-origin` externals (`105 < OSPF 110`), but simultaneously makes `OSPF-origin` externals redistributed into EIGRP (`105`) beat native `OSPF E1/E2` (`110`) on the other ASBR! Raising `distance ospf external 175` cleanly demotes OSPF external LSAs below EIGRP `170` while preserving OSPF intra/inter-area `110`—and pairing with `route-map` tags + `prefix-list` ownership prevents the reverse flip.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can `distance 175 <src-rid> 0.0.0.0 <acl>` fail silently in OSPF when you write the neighbor interface IP instead of the OSPF Router-ID?',
          a: 'In IOS-XE `router ospf`, the `<source-ip>` field of the `distance` command matches the **advertising router’s OSPF Router-ID** (for `E1`/`E2` LSAs, the ASBR’s OSPF RID found in `show ip ospf database external`), NOT the physical interface IP of the directly connected OSPF neighbor. Entering the link IP silently matches zero LSAs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce EIGRP EX 170 -> OSPF 110 Loop & Fix with Route Tags + OSPF External AD',
        objectives: [
          'Demonstrate live AD inversion (`OSPF 110` overriding `EIGRP D EX 170`) across dual ASBRs.',
          'Verify tag denial counters (`match tag 100` / `200`) and clean EIGRP `AD 170` restoration via `distance ospf external 175`.'
        ],
        steps: [
          'Build a 4-router ring (`EIGRP-Edge` <-> `ASBR-1` & `ASBR-2` <-> `OSPF-Core`) and inject a static route `172.20.10.0/24` into EIGRP on `EIGRP-Edge` (`D EX 170`).',
          'Enable unfiltered mutual redistribution on `ASBR-1` and `ASBR-2`, then observe `show ip route 172.20.10.0` flipping to `O E2 [110/...]` on `ASBR-2` and looping traceroutes.',
          'Add symmetric `RM_EIGRP_TO_OSPF` / `RM_OSPF_TO_EIGRP` tag filters plus `distance ospf external 175` on both ASBRs, and verify `ASBR-2` returns to `D EX [170/...]` with clean traceroute.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — Enhanced Route Tags in EIGRP',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-en-rou-tags.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Protocol-Independent Features (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/protocol_independent_features.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Troubleshooting IP Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/troubleshooting_ip_routing.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 11. rt-redist-pbr-cat9k-tcam
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-redist-pbr-cat9k-tcam',
      title: 'Policy-Based Routing (PBR) Next-Hop Verification, Recursive PBR & Catalyst 9000 SDM/TCAM Hardware Carve-Outs',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design deterministic Policy-Based Routing (PBR) on IOS-XE routers vs Catalyst 9000 switches—distinguishing next-hop vs default next-hop, IP SLA availability tracking, recursive next-hops, and Catalyst 9000 SDM TCAM allocation traps.',
      tags: ['IOS-XE 17.15', 'PBR', 'Policy-Based Routing', 'IP SLA', 'Recursive PBR', 'Catalyst 9000 SDM', 'TCAM'],
      overview:
        'Policy-Based Routing (PBR) overrides standard destination-based CEF lookups at ingress (`ip policy route-map`) to steer traffic by source IP, DSCP, or L4 port toward specialized firewalls or secondary WAN circuits. Yet moving a PBR `route-map` blindly from a Catalyst 8300/ASR1K router onto a Catalyst 9300/9500/9600 switch routinely triggers `%FMANRP_PBR-3-UNSUPPORTED_RMAP`, exhausts shared NAT/PBR hardware TCAM pools, or silently blackholes traffic when an unverified next-hop sits behind a dead L2 ISP modem.',
      keyConcepts: [
        {
          term: 'set ip next-hop vs set ip default next-hop Precedence',
          detail:
            '`set ip next-hop <ip>` evaluates **BEFORE** the normal routing table (`show ip route`), hijacking even connected LAN/SVI prefixes unless the ACL explicitly denies internal subnets! Conversely, `set ip default next-hop <ip>` runs **AFTER** normal RIB lookup—only engaging if NO explicit non-default route exists for the destination (except `0.0.0.0/0`).'
        },
        {
          term: 'set ip next-hop verify-availability & IP SLA Liveness',
          detail:
            'Standard `set ip next-hop <ip>` only checks whether `<ip>` sits in an `up/up` directly connected ARP subnet—if an upstream ISP modem hangs or a firewall dies behind a switch, PBR keeps blackholing packets forever. Attaching `set ip next-hop verify-availability <ip> <seq> track <obj>` pairs PBR with ICMP/HTTP `IP SLA` probes so PBR automatically falls back to the secondary next-hop or normal RIB upon probe failure.'
        },
        {
          term: 'Recursive PBR (set ip next-hop recursive) vs Connected Next-Hop Limits',
          detail:
            'On IOS-XE QFP routers (Catalyst 8300/8500, ASR1K), `set ip next-hop recursive <ip>` resolves multi-hop PBR targets dynamically via the RIB (`Loopback` or distant tunnel IP). On Catalyst 9000 UADP switches, hardware PBR generally mandates **directly connected** next-hops (`verify-availability` / `recursive` support is strictly hardware-restricted or unsupported—check platform release notes!).'
        },
        {
          term: 'Catalyst 9000 SDM TCAM Carve-Outs (sdm prefer custom acl / nat)',
          detail:
            'On Catalyst 9300/9500/9600 switches, hardware PBR ACEs share a dedicated TCAM pool with NAT (`pbr` allocation under `sdm prefer nat` or `sdm prefer custom acl` -> `pbr <2K–16K> priority <1–8>` on High-Performance SKUs). Changing SDM templates requires a full **system reload** (`sdm prefer custom commit` + `reload`). Additionally, PBR and NAT are mutually prohibited on the same Catalyst 9500 interface.'
        },
        {
          term: 'Router-Generated Traffic (ip local policy route-map) & VRF-Aware PBR',
          detail:
            'Interface `ip policy route-map` ONLY affects transit packets entering that interface—never packets originated by the router’s own CPU (`ping`, `BGP`, `RADIUS`, `TACACS+`). Locally originated packets require global `ip local policy route-map`. In multi-tenant topologies, `VRF-aware PBR` uses `set vrf <name>` or `set ip vrf <name> next-hop`.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before enabling PBR on a Catalyst 9300/9500/9600 SVI, inspect `show sdm prefer` to verify non-zero PBR/NAT TCAM entries (default campus templates may allocate `0` or minimal PBR capacity!), ensure every PBR ACL explicitly `deny`s internal RFC 1918 / management subnets ahead of `permit`, and verify no NAT configuration shares the same interface.',
        'Platform Limits: Catalyst 8200/8300/8500 and ASR1000 QFP platforms execute full software/QFP PBR (`recursive`, `IP SLA verify-availability`, DSCP/packet-length matching, PBR+NAT) at wire/crypto throughput. Catalyst 9500 High-Performance models allow custom `sdm prefer custom acl` PBR pools from `2K` to `16K` entries (rounded to `2K`), whereas fixed C9500-12Q/16X/24Q/40X and C9200/C9300 lack arbitrary custom ACL carving and fail unsupported `route-map` clauses with `%FMANRP_PBR-3-UNSUPPORTED_RMAP` (or software-punt traffic to CPU!).',
        'Operational Risk Warning: Deploying a `permit ip any any` PBR `route-map` with `set ip next-hop` on an SVI immediately intercepts intra-campus East-West traffic, SVI gateway pings, and even DHCP/ARP helper traffic—routing local LAN traffic out toward an internet firewall! Never deploy PBR without explicit `deny` ACL lines for connected/campus supernets—and never attach unsupported match clauses (`length`, `dscp` combinations outside UADP template) on C9K cores without checking `show platform software fed active pbr` / `%FMANRP_PBR` logs.',
        'Deterministic Rollback: Remove `no ip policy route-map <name>` on the single ingress interface (`1-second` non-disruptive reversion back to CEF RIB forwarding). If an `sdm prefer` change has not yet been reloaded, cancel via `no sdm prefer`; if reloaded, restore the prior SDM template and schedule a reload window.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 8300 SLA-Tracked PBR + Catalyst 9500 SDM Carve-Out & Safe RFC1918 Bypass',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / Catalyst 9500)',
          code: `! === 1. IP SLA Next-Hop Tracking (Catalyst 8300 / ASR1000 WAN Edge) ===
ip sla 101
 icmp-echo 198.51.100.1 source-interface GigabitEthernet0/0/1
 frequency 5
ip sla schedule 101 life forever start-time now
track 101 ip sla 101 reachability
!
ip access-list extended ACL_PBR_GUEST_EGRESS
 ! MANDATORY: Never intercept local campus/corporate destinations via PBR!
 deny   ip 10.50.0.0 0.0.255.255 10.0.0.0 0.255.255.255
 deny   ip 10.50.0.0 0.0.255.255 172.16.0.0 0.15.255.255
 permit ip 10.50.0.0 0.0.255.255 any
!
route-map RM_PBR_GUEST permit 10
 match ip address ACL_PBR_GUEST_EGRESS
 set ip next-hop verify-availability 198.51.100.1 10 track 101
 set ip next-hop verify-availability 203.0.113.1 20
!
interface GigabitEthernet0/0/2.50
 encapsulation dot1Q 50
 ip policy route-map RM_PBR_GUEST
!
! === 2. Catalyst 9500 High-Performance Custom SDM Allocation (Requires Reload) ===
! sdm prefer custom acl
!  pbr 4000 priority 1
!  exit
! sdm prefer custom commit`
        },
        {
          title: 'PBR Policy Hit Counters, SDM TCAM & Platform Programming Audit with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip policy
show route-map RM_PBR_GUEST
show track 101
show sdm prefer
show logging | include FMANRP_PBR
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Edge-C8300# show ip policy
! Interface          Route map
! Gi0/0/2.50         RM_PBR_GUEST
!
! Edge-C8300# show route-map RM_PBR_GUEST
! route-map RM_PBR_GUEST, permit, sequence 10
!   Match clauses:
!     ip address (access-lists): ACL_PBR_GUEST_EGRESS
!   Set clauses:
!     ip next-hop verify-availability 198.51.100.1 10 track 101  [up]
!     ip next-hop verify-availability 203.0.113.1 20  [down/standby]
!   Policy routing matches: 84219 packets, 91402110 bytes
!
! Core-9500# show sdm prefer | include PBR|Template
! Current SDM Template: Custom ACL Template
!   Number of PBR/NAT ACEs: 4096 (used: 184)`
        }
      ],
      expected:
        'Simulated evidence: `show route-map RM_PBR_GUEST` confirms `verify-availability 198.51.100.1` tracked `[up]` via `track 101` with active match counters (`84219 packets`), while `show sdm prefer` on the Catalyst 9500 confirms `4096` hardware `PBR/NAT ACEs` allocated in TCAM.',
      comparisonTable: {
        title: 'PBR Feature & Platform Compatibility Matrix',
        headers: ['PBR Capability', 'Catalyst 8200/8300/8500 & ASR1K (QFP)', 'Catalyst 9300/9500/9600 (UADP ASIC)'],
        rows: [
          ['`set ip next-hop` (Connected)', 'Supported in QFP data plane', 'Supported in hardware TCAM (requires SDM allocation)'],
          ['`set ip default next-hop`', 'Evaluates after RIB lookup (except `0/0`)', 'Platform/SDM-dependent; verify `%FMANRP_PBR` logs'],
          ['`verify-availability` / `track`', 'Full IP SLA + object-tracking fallback', 'Restricted/unsupported on many C9K SKUs (verify per release)'],
          ['`set ip next-hop recursive`', 'Full multi-hop RIB resolution', 'Unsupported in hardware (directly connected next-hop required)'],
          ['Coexistence with NAT on Same Intf', 'Supported cleanly', 'Prohibited on same interface (shares SDM `pbr` TCAM pool)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After applying `ip policy route-map RM_PBR_GUEST` on a Catalyst 9500 SVI, users in VLAN 50 lose connectivity to internal DNS/AD servers (`10.10.5.10`) even though external internet works',
          causes: [
            'The PBR ACL used `permit ip 10.50.0.0 0.0.255.255 any` without prior `deny` lines for `10.0.0.0/8`, and `set ip next-hop` executed BEFORE normal routing—forwarding internal server requests out the internet firewall.'
          ],
          resolution: [
            'Prepend explicit `deny` entries matching all internal campus/DC prefixes (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) at top of `ACL_PBR_GUEST_EGRESS` (or switch to `set ip default next-hop` where supported).'
          ]
        },
        {
          symptom:
            'Applying a complex PBR policy on a Catalyst 9500 core logs `%FMANRP_PBR-3-UNSUPPORTED_RMAP` and either drops the policy or spikes switch CPU via software forwarding',
          causes: [
            'The `route-map` used unsupported QFP-only clauses (`recursive`, multi-track `verify-availability`, or unsupported match qualifiers) or the current `sdm prefer` template allocated zero PBR TCAM entries.'
          ],
          resolution: [
            'Inspect `show sdm prefer` and `show logging | include FMANRP_PBR|TCAM`.',
            'Carve `sdm prefer nat` or `sdm prefer custom acl` (`pbr <entries>`) with a scheduled reload, simplify the `route-map` to directly connected next-hops, or offload complex SLA-tracked PBR onto a Catalyst 8300 edge router.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can switching a `route-map` clause from `set ip next-hop` to `set ip default next-hop` prevent an internal campus outage even when an engineer forgets to list every internal subnet in the PBR ACL?',
          a: '`set ip next-hop` evaluates ahead of the normal routing table (`show ip route`), hijacking packets destined to internal connected/OSPF/BGP routes toward the override next-hop. `set ip default next-hop` runs ONLY if the router lacks any explicit non-default route (`0.0.0.0/0` excluded) in its routing table—allowing internal campus destinations to route normally while still steering external internet traffic.',
          difficulty: 'Principal'
        },
        {
          q: 'What hardware and TCAM architectural constraints punish engineers who copy-paste Catalyst 8300 PBR `route-map` templates verbatim onto Catalyst 9500 campus switches?',
          a: 'Catalyst 9500 UADP switches rely on fixed-stage TCAM carved via `sdm prefer` (`sdm prefer nat` or `sdm prefer custom acl` requiring a reload, sharing `2K–16K` entries with NAT, and prohibiting PBR+NAT on the same interface). Moreover, UADP hardware PBR generally mandates directly connected next-hops and throws `%FMANRP_PBR-3-UNSUPPORTED_RMAP` on QFP-only features like `set ip next-hop recursive` or complex `IP SLA` tracking.',
          difficulty: 'Principal'
        },
        {
          q: 'If a router itself originates RADIUS or SNMP packets from its loopback interface across an interface configured with `ip policy route-map`, why does `show route-map` hit counter remain at zero?',
          a: 'Inbound interface `ip policy route-map` only intercepts **transit packets** entering that physical/logical interface. Control-plane traffic generated by the router’s own CPU (`IOSd`) bypasses ingress interface policies unless explicitly bound using global `ip local policy route-map <name>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is bare `set ip next-hop 198.51.100.1` without `verify-availability` unsafe when steering guest Wi-Fi traffic through an ISP gateway router sitting behind a media converter or Layer 2 switch?',
          a: 'Without `IP SLA` reachability verification (`verify-availability ... track <id>`), IOS-XE only validates whether the interface facing `198.51.100.1` is `up/up` and holds an ARP entry. If the ISP upstream dies while the local L2 switch port remains `up/up`, PBR silently blackholes 100% of guest traffic indefinitely instead of failing over to the backup circuit.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Contrast `set ip next-hop` vs `default next-hop`, IP SLA Fallback & SDM Carve-Out Audit',
        objectives: [
          'Observe internal campus traffic interception under `set ip next-hop` vs preservation under `set ip default next-hop`.',
          'Test automatic `IP SLA` PBR failover (`track 101` Down -> backup `seq 20`) and audit Catalyst 9500 `show sdm prefer` TCAM capacity.'
        ],
        steps: [
          'Configure `RM_PBR_GUEST` on a Catalyst 8300 test router with `set ip next-hop` and a `permit any` ACL, observe internal OSPF subnet interception, then add explicit RFC 1918 `deny` lines.',
          'Attach `track 101` (`ip sla 101`) to `verify-availability` sequence 10, block ICMP toward `198.51.100.1` to force `track 101` Down, and confirm traffic switches cleanly to sequence 20 (`203.0.113.1`).',
          'Run `show sdm prefer` on a Catalyst 9500 lab switch to check available `PBR/NAT ACEs` before deploying hardware PBR.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — Policy-Based Routing (PBR)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pbr.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — PBR Recursive Next-Hop Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pbr-rec-next-hop-support.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — VRF-Aware PBR (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_vrf_aware_pbr.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 12. rt-vrf-lite-isolation-leaking
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-vrf-lite-isolation-leaking',
      title: 'Enterprise VRF-Lite Segmentation, GRE/802.1Q VRF Stitching & Controlled Shared-Services Route Leaking',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect multi-tenant enterprise isolation without full MPLS cores using VRF-Lite (`vrf definition`), 802.1Q/GRE front-door VRF stitching, and strict BGP Route-Target `import map` shared-services leaking without exposing tenant-to-tenant bypasses.',
      tags: ['IOS-XE 17.15', 'VRF-Lite', 'Route Leaking', 'GRE Tunnel VRF', 'Route-Target', 'Multi-Tenancy', 'Catalyst 9500'],
      overview:
        'VRF-Lite virtualizes Layer 3 routing tables and forwarding instances on Catalyst 9300/9500/9600 switches and Catalyst 8300 routers without deploying MPLS LDP or MP-BGP backbones. By dedicating isolated `vrf definition` instances per zone (Corporate, OT/IoT, Guest, PCI) and extending them hop-by-hop across `802.1Q` subinterfaces or `tunnel vrf` GRE trunks, enterprises achieve clean routing isolation—yet poorly designed shared-services leaking (such as `ip route vrf ... global` shortcuts or unfiltered `route-target import` stanzas) frequently bypass perimeter firewalls or break overlapping-address tenants.',
      keyConcepts: [
        {
          term: 'vrf definition (Multi-AF) vs Legacy ip vrf',
          detail:
            'Modern IOS-XE mandates `vrf definition <NAME>` with explicit `address-family ipv4` and `address-family ipv6` blocks (plus `rd` when using BGP local leaking), replacing legacy IPv4-only `ip vrf`. Assigning an interface to a VRF (`vrf forwarding <NAME>`) immediately **strips its existing IPv4/IPv6 addresses**—always re-apply IP config inside the same commit/paste.'
        },
        {
          term: '802.1Q Per-VRF Subinterfaces vs GRE Front-Door VRF (`tunnel vrf`)',
          detail:
            'Across campus trunks, each VRF maps to a dedicated VLAN SVI or routed `802.1Q` subinterface (`encapsulation dot1Q`). Across a shared IP underlay where dedicated L2 VLANs cannot traverse intermediate L3 hops, `tunnel vrf <UNDERLAY>` separates the outer GRE/IPSec underlay transport table from `vrf forwarding <TENANT>` on the `Tunnel` interface—eliminating recursive tunnel lookup loops.'
        },
        {
          term: 'Controlled Local Route Leaking via MP-BGP RD/RT + import map',
          detail:
            'Instead of bridging VRFs externally or using brittle static `global` leaks, configuring `rd <ASN>:<N>`, `route-target export/import`, and `import map <ROUTE-MAP>` under `vrf definition` leverages local MP-BGP RIB redistribution (`address-family ipv4 vrf`) to leak strictly specific shared-services prefixes (e.g., DNS/ISE/NTP `/32`s) between `VRF_SHARED` and tenant VRFs with zero external cables.'
        },
        {
          term: 'Static Global-to-VRF Leaking Traps (ip route vrf ... global)',
          detail:
            'Using `ip route vrf GUEST 10.10.5.10 255.255.255.255 10.1.1.2 global` (plus a static return route `ip route 172.25.0.0 ... Vlan250` back from global) bypasses firewall inspection unless explicitly hairpinned, fails completely if multiple tenant VRFs reuse overlapping RFC 1918 space (`192.168.10.0/24`), and breaks dynamic failover.'
        },
        {
          term: 'Shared-Services Transit Hairpin Prevention',
          detail:
            'If `VRF_CORP` and `VRF_OT` both import `VRF_SHARED` (`RT 65100:999`), ensure `VRF_SHARED` does NOT re-export `VRF_CORP` routes with `RT 65100:999` or act as a transit router—otherwise `VRF_OT` reaches `VRF_CORP` directly inside the switch ASIC, completely bypassing the enterprise NGFW.'
        }
      ],
      architectureDetails: [
        'Preconditions: Document an unambiguous VRF-to-VLAN/Subinterface mapping table across all distribution/core nodes, confirm non-overlapping tenant address blocks wherever shared-services leaking is planned, and keep shared services cleanly in a dedicated `VRF_SHARED` (or firewall DMZ) rather than leaking straight into the `global` management routing table.',
        'Platform Limits: Catalyst 9300 Network Advantage scales up to `256` VRFs (`1K` on Catalyst 9500/9600, `4K` on Catalyst 8300/8500 depending on DRAM/TCAM SDM template; Catalyst 9200 Network Essentials supports at most `1` user VRF + Mgmt-vrf, `4` on C9200 Advantage). Furthermore, `vrf forwarding` on a Catalyst 9000 SVI strips IP addressing instantly—never apply `vrf forwarding` remotely over an in-band SVI management IP!',
        'Operational Risk Warning: Applying `vrf forwarding` on a live uplink SVI drops management SSH/HTTPS/BGP sessions immediately because IOS-XE clears `ip address` on that interface! Likewise, leaking routes locally inside the core switch between `VRF_PCI` and `VRF_CORP` using `route-target` skips stateful firewall policy completely—every sensitive inter-VRF boundary MUST hairpin through an NGFW/firewall `802.1Q` trunk instead of local switch leaking.',
        'Deterministic Rollback: Export `show running-config vrf` and `show ip route vrf *` baselines prior to edits. If local RT leaking creates an unwanted inter-VRF bypass or management isolation, remove `route-target import` / `import map` under `vrf definition` (`non-disruptive`) or revert `vrf forwarding` + re-apply IP configuration atomically via `configure replace flash:pre_vrf.cfg force`.'
      ],
      cliConfigs: [
        {
          title: 'VRF-Lite Definition, GRE Front-Door Tunnel & Filtered MP-BGP Shared-Services Leak',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `vrf definition VRF_CORP
 rd 65100:10
 route-target export 65100:10
 ! Leak ONLY approved DNS/ISE shared-services /32s from VRF_SHARED
 import map RM_ALLOW_SHARED_ONLY
 route-target import 65100:999
 address-family ipv4
 exit-address-family
!
vrf definition VRF_SHARED
 rd 65100:999
 route-target export 65100:999
 route-target import 65100:10
 address-family ipv4
 exit-address-family
!
ip prefix-list PFX_SHARED_SERVICES seq 10 permit 10.250.5.10/32
ip prefix-list PFX_SHARED_SERVICES seq 20 permit 10.250.5.20/32
route-map RM_ALLOW_SHARED_ONLY permit 10
 match ip address prefix-list PFX_SHARED_SERVICES
!
! === Front-Door Underlay VRF GRE Stitching (Zero Recursive Loop) ===
interface Tunnel10
 vrf forwarding VRF_CORP
 ip address 172.16.10.1 255.255.255.252
 tunnel source GigabitEthernet0/0/1
 tunnel destination 198.51.100.2
 tunnel vrf VRF_UNDERLAY
!
router bgp 65100
 bgp log-neighbor-changes
 address-family ipv4 vrf VRF_CORP
  redistribute connected
 exit-address-family
 address-family ipv4 vrf VRF_SHARED
  redistribute connected
 exit-address-family`
        },
        {
          title: 'VRF-Lite Table, Leaked Route & Tunnel VRF Audit with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show vrf detail
show ip route vrf VRF_CORP 10.250.5.10
show ip bgp vpnv4 vrf VRF_CORP
show interface Tunnel10 | include VRF|Tunnel
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500# show vrf detail VRF_CORP
! VRF VRF_CORP (VRF Id = 2); default RD 65100:10; default VPNID <not set>
!   Export VPN route-target communities:
!     RT:65100:10
!   Import VPN route-target communities:
!     RT:65100:999
!   Import route-map for ipv4 unicast: RM_ALLOW_SHARED_ONLY
!
! Core-9500# show ip route vrf VRF_CORP 10.250.5.10
! Routing Table: VRF_CORP
! Routing entry for 10.250.5.10/32
!   Known via "bgp 65100", distance 20, metric 0 (connected), external path
!   Redistributing via bgp 65100
!   Routing Descriptor Blocks:
!   * directly connected, via Loopback999 (VRF_SHARED)`
        }
      ],
      expected:
        'Simulated evidence: `show vrf detail VRF_CORP` confirms `Import route-map: RM_ALLOW_SHARED_ONLY` filtering `RT:65100:999`, and `show ip route vrf VRF_CORP 10.250.5.10` verifies clean `/32` cross-VRF leakage (`via Loopback999 (VRF_SHARED)`) without leaking other `VRF_SHARED` or peer tenant subnets.',
      comparisonTable: {
        title: 'Enterprise VRF-Lite Inter-Connectivity & Leaking Patterns',
        headers: ['Pattern', 'Isolation Strength', 'Overlapping IP Safe?', 'Best Architectural Fit'],
        rows: [
          ['802.1Q / SVI VRF-Lite via NGFW', 'Highest (stateful L7 inspection)', 'Yes (with NAT on NGFW)', 'PCI / OT / Guest-to-Corp policy boundaries'],
          ['`tunnel vrf` Front-Door GRE Stitching', 'High (isolated L3 control planes)', 'Yes (per-tunnel VRF)', 'Extending VRF-Lite across non-MPLS routed WANs'],
          ['Local MP-BGP `RD/RT` + `import map`', 'Medium (stateless ASIC routing)', 'No (requires unique tenant CIDRs)', 'High-speed DNS/NTP/ISE `/32` shared services'],
          ['Static `ip route vrf ... global`', 'Low (manual, fragile failover)', 'No (breaks on overlap)', 'Legacy temporary migration shortcuts only']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After entering `vrf forwarding VRF_CORP` on `Vlan100`, users in VLAN 100 lose their default gateway completely and SSH to the switch drops',
          causes: [
            'IOS-XE immediately removes `ip address` and `ipv6 address` from any interface the moment `vrf forwarding` is applied or modified, to prevent accidental IP leaks into the wrong VRF.'
          ],
          resolution: [
            'Re-apply `ip address <gateway> <mask>` (and `ip helper-address` if DHCP relay must target a global/VRF server) immediately after `vrf forwarding` via console or staged `configure replace`.'
          ]
        },
        {
          symptom:
            'A GRE `Tunnel10` configured with `vrf forwarding VRF_CORP` flaps continuously (`%TUN-5-RECURDOWN: Tunnel10 temporarily disabled due to recursive routing`)',
          causes: [
            '`tunnel vrf <UNDERLAY>` was omitted, so IOS-XE attempts to resolve `tunnel destination` inside `VRF_CORP` instead of the outer transport VRF—and once `Tunnel10` learns a route to the tunnel destination across itself, recursive routing tears down the tunnel.'
          ],
          resolution: [
            'Add `tunnel vrf VRF_UNDERLAY` (or confirm `tunnel destination` resolves exclusively in the global/underlay routing table rather than through `Tunnel10`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does IOS-XE automatically delete configured IP addresses when you apply `vrf forwarding <NAME>` to an SVI, and how does `configure replace` protect remote engineers during brownfield VRF-Lite migrations?',
          a: 'Deleting the IP address prevents traffic on an interface from transiently routing inside the wrong VRF or overlapping IP space while the forwarding context switches. Applying `vrf forwarding` interactively over SSH drops the session before you can paste `ip address` back; staging the complete VRF + IP interface block in a file and applying `configure replace` (or using console / OOB `Mgmt-vrf`) applies both atomically.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is local MP-BGP `RD/RT` leaking with `import map` structurally superior to `ip route vrf ... global`—and when must you still reject local switch leaking completely in favor of an NGFW hairpin?',
          a: 'MP-BGP local leaking stays strictly inside named VRFs without polluting the switch’s global management table, supports dynamic protocol state and granular `import map` prefix lists, and scales cleanly across dual-homed switches. However, local leaking routes packets directly in UADP hardware ASICs without stateful inspection—so zero-trust boundaries (`Guest -> Corp`, `Corp -> OT/PCI`) MUST always traverse an external firewall via `802.1Q` subinterfaces instead of local leaking.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain the exact role of `tunnel vrf` on a GRE `Tunnel` interface carrying `vrf forwarding VRF_CORP` across a multi-hop WAN.',
          a: 'On a VRF-Lite GRE tunnel, `vrf forwarding VRF_CORP` binds the **inner** passenger IP address and dynamic routing protocol (`OSPF`/`EIGRP`/`BGP`) to `VRF_CORP`, while `tunnel vrf VRF_UNDERLAY` pins the **outer** `tunnel source` and `tunnel destination` packet lookup to the underlay VRF (or omits `tunnel vrf` to use the global table). Without `tunnel vrf`, outer transport packets look inside `VRF_CORP`, fail reachability or trigger `%TUN-5-RECURDOWN`.',
          difficulty: 'Principal'
        },
        {
          q: 'How can importing `RT 65100:999` (`VRF_SHARED`) into both `VRF_CORP` and `VRF_IOT` accidentally create a tenant-to-tenant bypass across `VRF_SHARED`?',
          a: 'If `VRF_SHARED` imports routes from BOTH `VRF_CORP` and `VRF_IOT` AND allows `VRF_SHARED`’s `export` policy (or default BGP `route-target export 65100:999`) to carry learned tenant routes onward—or if `VRF_CORP` leaks a summary overlapping `VRF_IOT`—traffic can bounce through `VRF_SHARED` or reach tenant-A directly. Always apply `import map` + strict `/32` `export map` on `VRF_SHARED` so ONLY shared service IPs ever carry `RT 65100:999`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build VRF-Lite Shared-Services Leak with `import map` & Front-Door `tunnel vrf` GRE',
        objectives: [
          'Isolate `VRF_CORP` and `VRF_IOT` completely while selectively leaking `10.250.5.10/32` from `VRF_SHARED`.',
          'Verify `tunnel vrf` eliminates `%TUN-5-RECURDOWN` when tunneling `VRF_CORP` across `VRF_UNDERLAY`.'
        ],
        steps: [
          'Configure `VRF_CORP`, `VRF_IOT`, and `VRF_SHARED` with unique `rd` values on a Catalyst 9500/8300 lab node and verify zero cross-VRF reachability initially.',
          'Configure MP-BGP `address-family ipv4 vrf` + `import map RM_ALLOW_SHARED_ONLY` permitting only `10.250.5.10/32` (`VRF_SHARED`), and prove `10.250.5.99/32` remains unreachable from `VRF_CORP`.',
          'Bring up `Tunnel10` inside `VRF_CORP` using `tunnel vrf VRF_UNDERLAY` and verify clean GRE tunnel establishment across two underlay routers.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring VRF-Lite (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_vrf_lite.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — VRF-Lite PE-CE Configuration',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-vrf-lite-pe-ce.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — GRE Tunnel IP Source and Destination VRF Membership (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_generic_routing_encapsulation_gre__tunnel_ip_source_and_destination_vrf_membership.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 13. rt-mpls-ldp-label-forwarding
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-mpls-ldp-label-forwarding',
      title: 'MPLS Data & Control Plane: LDP Session/Label Allocation, PHP (implicit-null) & LFIB Label Switching',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master MPLS label-switched forwarding internals—LDP UDP/646 discovery and TCP/646 transport sessions, LIB vs LFIB programming, Penultimate Hop Popping (implicit-null vs explicit-null), and LDP-IGP synchronization against silent core blackholes.',
      tags: ['IOS-XE 17.15', 'MPLS', 'LDP', 'LFIB', 'PHP implicit-null', 'LDP-IGP Sync', 'Catalyst 9500'],
      overview:
        'Multiprotocol Label Switching (MPLS) enables BGP-free core (`P`) routers to switch multi-tenant L3VPN or L2VPN packets purely via fixed 32-bit shim labels (`4 bytes`, carrying 20-bit label, 3-bit Traffic Class/EXP QoS, 1-bit Bottom-of-Stack `S`, and 8-bit TTL) instead of inspecting inner customer IP headers. While Label Distribution Protocol (LDP) automates label bindings effortlessly across an OSPF or IS-IS underlay, asymmetric `/32` Loopback reachability, missing LDP Transport IP paths, disabled `mpls ldp sync` after interface recovery, or mismatched MPLS MTU (`1508+` bytes) routinely trigger catastrophic silent blackholes even when `show ip route` looks 100% healthy.',
      keyConcepts: [
        {
          term: 'LDP Discovery (UDP/646) vs Session Establishment (TCP/646) & Transport IP',
          detail:
            'MPLS routers discover directly connected LDP peers via multicast `UDP/646` (`224.0.0.2`) Hello messages carrying an **LDP Router ID / Transport IP** (highest Loopback IP by default). The actual LDP session then builds over **TCP/646** between the two Transport IPs—if `Loopback0` is summarized (`!= /32`), filtered, or unreachable in the IGP, Hello discovery succeeds (`Discovery Sources`) while the TCP session stays stuck in `Non-Existent` forever!'
        },
        {
          term: 'RIB, LIB, FIB & LFIB Data/Control Plane Separation',
          detail:
            'Each LSR allocates a local label per IGP FEC (typically `Loopback0 /32` via `mpls ldp label allocate global host-routes` to save label memory) and distributes bindings via Downstream Unsolicited mode into the **LIB** (`show mpls ldp bindings`). Only the label bound to the IGP-best next-hop enters the hardware **LFIB** (`show mpls forwarding-table`) and **FIB** (`CEF` `push` at ingress PE, `swap` at P, `pop` at penultimate P).'
        },
        {
          term: 'Penultimate Hop Popping (PHP: implicit-null 3 vs explicit-null 0)',
          detail:
            'To prevent the egress PE from performing **two** lookups (popping the outer transport label in LFIB AND looking up the inner VPN label or IP header), the egress PE advertises special reserved label **`3` (`implicit-null` / `Pop Label`)** to its upstream `P` neighbor. The penultimate `P` pops the outer label before forwarding—leaving only the inner VPN label (`or raw IP`) for the egress PE. If QoS DSCP/EXP preservation across the final hop is required, `mpls ldp explicit-null` advertises label `0` instead.'
        },
        {
          term: 'LDP-IGP Synchronization (mpls ldp sync) Against Transient Blackholes',
          detail:
            'When a core trunk flaps and recovers, OSPF/IS-IS converges onto that link in milliseconds—BEFORE `TCP/646` LDP finishes exchanging labels! Without `mpls ldp sync` (`Router(config-router)# mpls ldp sync`), core P routers shift labeled traffic onto the recovered link and drop packets (`untagged` / missing LFIB) for seconds until LDP converges. `mpls ldp sync` holds the IGP link metric at `maximum` (`65535` OSPF / `16777214` IS-IS) until LDP completes label exchange.'
        },
        {
          term: 'MPLS MTU Overhead & Label Stack Tax',
          detail:
            'Standard L3VPN stacks two labels (`8 bytes`: outer Transport + inner VPN) atop 1500B IP packets (`1508B` L3 / `1522B+` Ethernet with VLAN tag), and L2VPN/TI-LFA can push 3–5 labels (`1520B+`). Always configure `mpls mtu` / physical `mtu 9000` (or minimum `1530+`) across every MPLS core interface so labeled jumbo frames never fragment or silently drop.'
        }
      ],
      architectureDetails: [
        'Preconditions: Standardize `/32` `Loopback0` addressing in OSPF/IS-IS without summarization (because LDP binds labels strictly to exact FEC prefix+mask matches!), configure `mpls ldp router-id Loopback0 force`, enable `mpls ldp autoconfig` inside OSPF/IS-IS alongside `mpls ldp sync`, and verify uniform `mtu >= 1530` (ideally `9000`) across all core trunks.',
        'Platform Limits: Catalyst 9500 (UADP 3.0 & C9500X Q200) and Catalyst 9600 support hardware MPLS LDP, L3VPN, and `mpls ldp sync` under Network Advantage licensing (`b_1715_mpls_9500_cg.html`), whereas Catalyst 9200 and standard Catalyst 9300 campus access switches do NOT serve as full enterprise MPLS core LSR/PE platforms (`9300` has strict MPLS limitations; check Feature Navigator!). Catalyst 8300/8500 and ASR1K scale deeper MPLS label tables and QoS/EXP marking.',
        'Operational Risk Warning: Summarizing `/32` Loopbacks into a `/24` inside OSPF/IS-IS breaks end-to-end MPLS LSPs immediately (`untagged` in `show mpls forwarding-table`) because LDP performs exact-mask FEC matching—breaking L3VPN connectivity while normal IP pings to `/24` still work! Similarly, deploying `mpls ldp sync` on a link facing a non-MPLS firewall or broken peer leaves that IGP link permanently stuck at `max-metric` (`65535`).',
        'Deterministic Rollback: Keep `Loopback0 /32` advertisements intact; if enabling `mpls ldp sync` stalls an IGP cost permanently due to an LDP peer failure, clear via `no mpls ldp sync` (or `mpls ldp igp sync holddown <ms>`), or restore pre-change MPLS state via `configure replace`.'
      ],
      cliConfigs: [
        {
          title: 'Hardened IOS-XE MPLS LDP Core, Host-Route Allocation & OSPF LDP-IGP Sync',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `mpls label protocol ldp
mpls ldp router-id Loopback0 force
! Allocate local LDP labels ONLY for /32 loopbacks (dramatically shrinks LFIB/LIB)
mpls ldp label
 allocate global host-routes
!
router ospf 10
 router-id 10.255.0.1
 ! Auto-enable MPLS LDP on all Area 0 interfaces + hold max-metric until LDP syncs
 mpls ldp autoconfig area 0
 mpls ldp sync
!
interface HundredGigE1/0/49
 description MPLS Core Trunk to P2
 mtu 9000
 ip address 10.10.1.1 255.255.255.254
 ip ospf 10 area 0
 ip ospf network point-to-point
 mpls ip`
        },
        {
          title: 'LDP Discovery, LIB/LFIB Label Switching & PHP Inspection with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show mpls ldp neighbor
show mpls forwarding-table
show mpls ldp bindings 10.255.0.3 32
show mpls interfaces
!
! === Simulated IOS-XE CLI Output (offline model) ===
! P1-C9500# show mpls ldp neighbor
!     Peer LDP Ident: 10.255.0.2:0; Local LDP Ident 10.255.0.1:0
!         TCP connection: 10.255.0.2.646 - 10.255.0.1.42119
!         State: Oper; Msgs sent/rcvd: 842/840; Downstream
!         Up time: 2d08h
!         LDP discovery sources:
!           HundredGigE1/0/49, Src IP addr: 10.10.1.2
!
! P1-C9500# show mpls forwarding-table
! Local      Outgoing   Prefix           Bytes Label   Outgoing   Next Hop
! Label      Label      or Tunnel Id     Switched      interface
! 1004       Pop Label  10.255.0.2/32    84910212      Hu1/0/49   10.10.1.2
! 1005       2019       10.255.0.3/32    192044110     Hu1/0/49   10.10.1.2
! ! Note: 1004 shows "Pop Label" (PHP implicit-null advertised by directly connected 10.255.0.2)`
        }
      ],
      expected:
        'Simulated evidence: `show mpls ldp neighbor` verifies an active `TCP/646` `Oper` session to `10.255.0.2:0`, and `show mpls forwarding-table` proves `Pop Label` (PHP `implicit-null` for directly connected `10.255.0.2/32`) alongside label-swap (`1005 -> 2019`) toward `10.255.0.3/32`.',
      comparisonTable: {
        title: 'MPLS LDP Tables & Reserved Label Mechanics',
        headers: ['Component / Label', 'Protocol Owner', 'Forwarding Role & Key Failure Mode'],
        rows: [
          ['`LIB` (`show mpls ldp bindings`)', 'LDP control plane', 'Stores ALL label bindings learned from every LDP peer (not all installed)'],
          ['`LFIB` (`show mpls forwarding-table`)', 'LDP + IGP best path', 'Programmed in ASIC/QFP; matches incoming label -> swap/pop action'],
          ['Label `3` (`implicit-null` / PHP)', 'Egress LSR -> Penultimate P', 'Triggers `Pop Label` one hop early to avoid double lookup at egress PE'],
          ['Label `0` (`explicit-null`)', 'Optional `mpls ldp explicit-null`', 'Forces penultimate P to push/swap label `0` so `EXP` QoS bits reach egress PE'],
          ['`Untagged` / `No Label` in LFIB', 'Broken LDP/IGP or `/32` summary', 'Pops label stack early; fatal blackhole inside BGP-free P cores']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show mpls ldp discovery` detects neighbor `10.255.0.2` via `Hu1/0/49`, yet `show mpls ldp neighbor` remains completely empty (`TCP/646` never comes `Oper`)',
          causes: [
            'The LDP Transport IP (`10.255.0.2`) is either missing from `show ip route`, filtered by an edge ACL blocking `TCP/646`, or advertised as a `/24` instead of `/32`.'
          ],
          resolution: [
            'Verify bidirectional IP reachability using `ping 10.255.0.2 source Loopback0` and inspect `show ip ospf interface` / ACLs for `TCP/646` drops.',
            'Confirm `mpls ldp router-id Loopback0 force` and ensure Loopback0 advertises as `/32` (`ip ospf network point-to-point` on Loopbacks if needed).'
          ]
        },
        {
          symptom:
            'After a core fiber repair between `PE1` and `P1`, `ping <remote-PE-loopback>` succeeds immediately while customer L3VPN traffic drops for 10–15 seconds every time the link recovers',
          causes: [
            'OSPF/IS-IS converged onto the recovered trunk ahead of LDP (`TCP/646` session rebuild), leaving `P1`’s LFIB briefly `No Label` / `Untagged` for VPN transport.'
          ],
          resolution: [
            'Enable `mpls ldp sync` under `router ospf` / `router isis` so the IGP holds maximum link metric until LDP session synchronization completes (`show mpls ldp igp sync`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `show mpls ldp discovery` report a live neighbor over `UDP/646` while `show mpls ldp neighbor` remains empty and every MPLS L3VPN tunnel fails?',
          a: 'LDP decouples neighbor discovery from session transport: routers broadcast link-local `UDP/646` Hellos (`224.0.0.2`) advertising their `Transport Address` (defaulting to the highest Loopback IP), then build a multi-hop `TCP/646` session between those Transport Addresses. If `Loopback0` is omitted from the IGP, passively filtered, or blocked on `TCP/646`, `UDP/646` discovery succeeds while the `TCP/646` LDP neighbor session never opens.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain what Penultimate Hop Popping (PHP) `implicit-null` (label `3`) actually eliminates at the egress PE—and why a Service Provider might deliberately override it with `explicit-null` (label `0`).',
          a: 'Without PHP, the egress PE receives an outer Transport label plus an inner VPN label, requiring one LFIB lookup to pop the Transport label and a second lookup on the VPN label (or IP header for global MPLS). Advertising `implicit-null` (label `3`) instructs the penultimate P router to pop the outer Transport label one hop early (`Pop Label`), saving the egress PE a redundant lookup. However, popping the outer header removes its `MPLS EXP` QoS bits—so operators requiring end-to-end EXP QoS markings into the egress PE enable `mpls ldp explicit-null` (label `0`).',
          difficulty: 'Principal'
        },
        {
          q: 'Why does summarizing `/32` Loopbacks into `/24` inside an MPLS core IGP instantly break MPLS L3VPN connectivity while normal `ping` between Loopbacks still works?',
          a: 'MPLS LDP enforces strict exact-prefix FEC matching: when a remote PE advertises an MP-BGP VPNv4 route with `Next-Hop = 10.255.0.3`, ingress PE CEF looks up an exact `/32` transport label binding for `10.255.0.3/32`. If an ABR summarizes `10.255.0.0/24`, LDP fails to match `/32` against `/24`, marks the LFIB entry `Untagged` / `No Label`, and BGP-free P routers drop the unlabeled VPN payload.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `mpls ldp sync` protect labeled customer traffic during link flaps, and what single deployment mistake turns `mpls ldp sync` into a permanent capacity loss?',
          a: '`mpls ldp sync` keeps an interface’s IGP cost at maximum (`65535` OSPF / `16777214` IS-IS) after link-up until the `TCP/646` LDP session reaches `Oper` and exchanges labels, forcing traffic onto redundant MPLS-ready paths in the meantime. If enabled on an interface facing a non-MPLS device (or a router missing `mpls ip`), LDP never syncs and the IGP leaves that healthy trunk perpetually costed-out unless `mpls ldp igp sync holddown` or interface `no mpls ldp igp sync` is applied.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Verify LDP TCP/646 Session, LFIB PHP Pop Action & LDP-IGP Sync Holddown',
        objectives: [
          'Trace `Push`, `Swap`, and `Pop Label` (`implicit-null`) entries across a 3-router `PE1–P1–PE2` MPLS chain.',
          'Observe `Untagged` blackhole behavior when summarizing `Loopback0 /32` or breaking LDP prior to `mpls ldp sync`.'
        ],
        steps: [
          'Build a 3-router OSPF `Area 0` + LDP chain (`PE1–P1–PE2`), configure `mpls ldp label allocate global host-routes`, and trace `show mpls forwarding-table` on `PE1` (`Push`), `P1` (`Pop Label` toward `PE2`), and `PE2`.',
          'Add `mpls ldp explicit-null` on `PE2` and inspect `P1`’s LFIB changing from `Pop Label` to outgoing label `0`.',
          'Enable `mpls ldp sync` under OSPF, temporarily block `TCP/646` on `P1–PE2`, and observe OSPF holding link metric `65535` until `TCP/646` restores.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 MPLS Configuration Guide — Multiprotocol Label Switching Overview (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/multiprotocol_label___switching__mpls_.html'
        },
        {
          label: 'Cisco Catalyst 9500 MPLS Configuration Guide — Configuring MPLS Static Labels (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/configuring_mpls_static_labels.html'
        },
        {
          label: 'Cisco Catalyst 9500 MPLS Configuration Guide — Troubleshooting MPLS (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/troubleshooting_for_multiprotocol_label_switching.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 14. rt-mpls-l3vpn-mpbgp-rd-rt
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-mpls-l3vpn-mpbgp-rd-rt',
      title: 'MPLS L3VPN Architecture: MP-BGP VPNv4/v6, Route Distinguisher vs Route Target & PE-CE Protocols',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect scalable multi-tenant MPLS L3VPN fabrics—separating Route Distinguisher uniqueness from Route Target topology policy, tracing 2-label data-plane forwarding, and preventing PE-CE loops across eBGP, OSPF Sham-Links, and EIGRP SoO.',
      tags: ['IOS-XE 17.15', 'MPLS L3VPN', 'MP-BGP VPNv4', 'Route Distinguisher', 'Route Target', 'PE-CE', 'SoO', 'Sham-Link'],
      overview:
        'MPLS Layer 3 VPNs (RFC 4364) decouple customer VRF routing state cleanly from core `P` switches by exchanging customer routes exclusively between Provider Edge (`PE`) routers via Multiprotocol BGP (`VPNv4`/`VPNv6`) while forwarding packets across a two-label MPLS stack. Misunderstanding the boundary between the 64-bit Route Distinguisher (uniqueness only) and Extended Community Route Targets (VRF policy), or overlooking PE-CE protocol loop rules (`AS-Path` duplication on dual-homed BGP CEs, OSPF `DN-bit` / `Sham-Link` backdoor eclipsing, or EIGRP `Site-of-Origin`), creates silent customer isolation failures or severe dual-PE loops.',
      keyConcepts: [
        {
          term: 'Route Distinguisher (RD) vs Route Target (RT)',
          detail:
            'A `64-bit RD` (`ASN:NN`, e.g., `65100:101`) prepends to a `32-bit IPv4` prefix to form a unique `96-bit VPNv4` address—strictly allowing overlapping customer subnets (`10.10.0.0/16`) to coexist inside the shared MP-BGP table without dropping paths (`unique RD per PE per VRF` preserves ECMP/backup paths behind a Route Reflector!). Conversely, `Route Target (RT)` BGP Extended Communities control which VRFs **export** and **import** those routes.'
        },
        {
          term: 'Two-Label MPLS L3VPN Data Plane (Transport + VPN Label)',
          detail:
            'At ingress `PE1`, CEF pushes **two labels**: the inner **VPN Label** (bottom-of-stack `S=1`, signaled by egress `PE2` MP-BGP identifying the exact customer VRF/egress adjacency) and the outer **Transport Label** (signaled by LDP/SR identifying `PE2`’s `Loopback0`). Core `P` switches swap only the outer Transport Label (`PHP` pops it before `PE2`), so `PE2` performs one single LFIB lookup on the inner VPN Label directly to the CE.'
        },
        {
          term: 'PE-CE BGP Traps: as-override, allowas-in & SoO',
          detail:
            'When two customer sites share identical private ASN `65001`, remote `CE2` drops routes coming from `CE1` because `65001` already sits in `AS_PATH` (`BGP loop check`). Fixing it via `neighbor as-override` (PE rewrites `65001` -> provider `65100`) or `allowas-in` breaks AS-path loop detection at dual-homed sites unless paired with `neighbor <ce> soo 65001:1` (`Site-of-Origin`) extended community filtering!'
        },
        {
          term: 'PE-CE OSPF: Superbackbone DN-Bit, Domain-ID & Sham-Link',
          detail:
            'MPLS VPN OSPF treats MP-BGP as a Superbackbone (`Area 0` equivalent): matching `Domain-ID` maps remote sites to `O IA` (Inter-Area), mismatching maps to `O E2`, and the PE sets the RFC 4577 `DN-bit` (`Down Bit`) + `Domain-Tag` on Type-3/5/7 LSAs so dual-homed PEs never reflect VPN routes back into MP-BGP. When a slow L2/GRE **backdoor link** connects two sites directly (`O` intra-area beats `O IA` over MPLS!), creating an OSPF `Sham-Link` between PE VRF Loopbacks makes the MPLS core appear intra-area (`O`) so MPLS cost rules traffic cleanly.'
        },
        {
          term: 'PE-CE EIGRP: Cost Community & Site-of-Origin (SoO)',
          detail:
            'IOS-XE PE routers preserve EIGRP internal/external metrics across MP-BGP using BGP Extended Communities (`EIGRP Cost Community` + `Route Origin`), preventing suboptimal backdoor preference (`Pre-Bestpath` POI) and relying on `route-map` `set extcommunity soo` on VRF CE interfaces to prevent dual-homed EIGRP CEs from bouncing VPN routes back into the alternate PE.'
        }
      ],
      architectureDetails: [
        'Preconditions: Ensure end-to-end MPLS LDP/SR `/32` Loopback transport reachability between every PE (`show mpls forwarding-table` shows valid Transport Labels—never `Untagged`), activate `address-family vpnv4` with `send-community extended` (mandatory—standard communities alone strip `RT`/`SoO`/`EIGRP Cost`!), and assign unique `rd` values per PE per VRF (`<PE_Loopback_IP>:<VRF_ID>`) if redundant PEs sit behind Route Reflectors.',
        'Platform Limits: Catalyst 9500 (Network Advantage) and Catalyst 9600 support MPLS L3VPN PE/P roles (`b_1715_mpls_9500_cg.html`), whereas Catalyst 8300/8500 and ASR1000 QFP routers provide higher VPNv4 route scale (`hundreds of thousands` vs tens of thousands on campus switch TCAM/FIB), native `6VPE`, and deep PE-CE policy flexibility. Always confirm `mpls ldp` + `send-community extended` on RR peerings.',
        'Operational Risk Warning: Reusing the exact same `RD` across two dual-homed PEs (`PE1` and `PE2`) behind an MP-BGP Route Reflector causes the RR to select only ONE best VPNv4 path and suppress the backup path—destroying dual-PE active/active load sharing and slowing failover! Likewise, enabling `as-override` or `allowas-in` on a dual-homed site WITHOUT configuring `soo` triggers an immediate BGP routing loop between `PE1` and `PE2`.',
        'Deterministic Rollback: Save pre-change `show bgp vpnv4 unicast all` and `show ip route vrf <name>` baselines. If a `route-target` import leak or PE-CE `as-override`/`sham-link` misconfiguration loops traffic, withdraw the `route-target import` / `sham-link` or `as-override` stanza immediately via `configure replace`.'
      ],
      cliConfigs: [
        {
          title: 'PE MPLS L3VPN MP-BGP VPNv4, Unique per-PE RD, RT Policy & EIGRP/BGP SoO Protection',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300 PE)',
          code: `vrf definition CUST_A
 rd 10.255.0.1:101
 route-target export 65100:101
 route-target import 65100:101
 address-family ipv4
 exit-address-family
!
route-map RM_SOO_SITE1 permit 10
 set extcommunity soo 65100:11
!
interface GigabitEthernet0/0/3.101
 encapsulation dot1Q 101
 vrf forwarding CUST_A
 ip address 172.16.101.1 255.255.255.252
 ! Enforce EIGRP SoO loop guard on dual-homed PE-CE interface
 ip vrf sitemap RM_SOO_SITE1
!
router bgp 65100
 bgp log-neighbor-changes
 neighbor 10.255.0.250 remote-as 65100
 neighbor 10.255.0.250 update-source Loopback0
 !
 address-family vpnv4
  neighbor 10.255.0.250 activate
  neighbor 10.255.0.250 send-community extended
 exit-address-family
 !
 address-family ipv4 vrf CUST_A
  neighbor 172.16.101.2 remote-as 65001
  neighbor 172.16.101.2 as-override
  neighbor 172.16.101.2 soo 65100:11
  redistribute eigrp 101
 exit-address-family`
        },
        {
          title: 'VPNv4 RD/RT/SoO, Two-Label MPLS Stack & VRF FIB Audit with Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp vpnv4 unicast vrf CUST_A 10.101.2.0/24
show mpls forwarding-table vrf CUST_A
show ip cef vrf CUST_A 10.101.2.0/24 detail
!
! === Simulated IOS-XE CLI Output (offline model) ===
! PE1-C8300# show bgp vpnv4 unicast vrf CUST_A 10.101.2.0/24
! BGP routing table entry for 10.255.0.1:101:10.101.2.0/24, version 44
!   Paths: (1 available, best #1, table CUST_A)
!   65001
!     10.255.0.2 (metric 20) from 10.255.0.250 (10.255.0.250)
!       Origin incomplete, localpref 100, valid, internal, best
!       Extended Community: RT:65100:101 SoO:65100:22
!       mpls labels in/out nolabel/24018
!
! PE1-C8300# show ip cef vrf CUST_A 10.101.2.0/24 detail
! 10.101.2.0/24, epoch 0
!   recursive via 10.255.0.2 label 24018
!     nexthop 10.10.1.2 HundredGigE1/0/49 label 1005-(local:1005)
! ! Two-label push confirmed: Outer Transport=1005, Inner VPN=24018`
        }
      ],
      expected:
        'Simulated evidence: `show bgp vpnv4 unicast` proves `RT:65100:101` + `SoO:65100:22` preservation with VPN label `24018`, while `show ip cef vrf CUST_A` verifies hardware two-label imposition (`Outer Transport=1005`, `Inner VPN=24018`) via `PE2` (`10.255.0.2`).',
      comparisonTable: {
        title: 'MPLS L3VPN PE-CE Loop Prevention & Backdoor Controls',
        headers: ['PE-CE Protocol', 'Dual-Homed Loop Mechanism', 'Backdoor Link Trap & Fix'],
        rows: [
          ['eBGP (`as-override` / `allowas-in`)', '`SoO` Extended Community (`neighbor ... soo`)', 'eBGP (`20`) beats IGP (`110`), requiring cost/local-pref alignment'],
          ['OSPF (RFC 4577)', 'Automatic `DN-bit` (Type 3/5/7) + `Domain-Tag`', 'Backdoor `O` beats MPLS `O IA`; fix via OSPF `Sham-Link` over VRF Loopbacks'],
          ['EIGRP', '`ip vrf sitemap` (`set extcommunity soo`)', 'Backdoor internal beats MPLS; BGP `EIGRP Cost Community` preserves path math'],
          ['Static / Connected', 'Manual metric / AD discipline', 'Dual-PE floating static `AD` tuning required for deterministic active/standby']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show bgp vpnv4 unicast all` shows customer routes from `PE2`, yet `show ip route vrf CUST_A` remains empty on `PE1`',
          causes: [
            'Mismatched `route-target export` on `PE2` and `route-target import` on `PE1`, OR `send-community extended` was omitted on the MP-BGP RR/PE peering (stripping all `RT`s in transit).'
          ],
          resolution: [
            'Inspect `Extended Community` inside `show bgp vpnv4 unicast all <prefix>` to verify `RT:65100:101` arrived cleanly.',
            'Add `send-community extended` on every `address-family vpnv4` neighbor (both PEs and Route Reflectors) and align `route-target import/export` values.'
          ]
        },
        {
          symptom:
            'Customer traffic between Site-1 and Site-2 prefers a slow `100M` L2 backdoor Ethernet link instead of the primary `10G` MPLS L3VPN core whenever PE-CE runs OSPF',
          causes: [
            'Without a `Sham-Link`, routes crossing the MPLS L3VPN superbackbone enter Site-1 OSPF as Inter-Area (`O IA`), whereas routes across the backdoor link remain Intra-Area (`O`)—and OSPF strictly prefers `O` over `O IA` regardless of bandwidth cost!'
          ],
          resolution: [
            'Create dedicated `/32` VRF Loopbacks on `PE1` and `PE2` advertised strictly via MP-BGP (NOT via OSPF!), configure `area 0 sham-link <PE1_Lo> <PE2_Lo> cost 1` under `router ospf <pid> vrf CUST_A`, and verify MPLS paths switch to Intra-Area (`O`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can changing a customer VRF’s `Route Distinguisher (RD)` never isolate or leak traffic between two tenants, and why should dual-homed PEs use unique per-PE `RD`s (`<PE_IP>:<VRF>`)?',
          a: 'The `RD` is strictly a `64-bit` BGP table prefix disambiguator turning overlapping IPv4 subnets into unique `96-bit VPNv4` NLRI—it carries zero import/export policy authority (`Route Target` extended communities govern which VRFs import which routes). Using unique per-PE `RD`s guarantees that an MP-BGP Route Reflector sees `PE1` and `PE2` advertisements as distinct VPNv4 prefixes rather than overwriting one during BGP best-path selection, preserving multi-path and fast PIC backup visibility.',
          difficulty: 'Principal'
        },
        {
          q: 'Walk through the exact MPLS label stack at ingress `PE1`, core `P1`, and egress `PE2` when `PE1` forwards an IP packet inside `VRF CUST_A`, and explain why `P1` needs zero knowledge of `CUST_A`.',
          a: '`PE1` performs a `VRF CUST_A` CEF lookup that recursively points to `PE2`’s Loopback and pushes two labels: bottom-of-stack (`S=1`) **VPN Label** (allocated by `PE2` MP-BGP) plus outer (`S=0`) **Transport Label** (allocated by LDP for `PE2` `/32`). Core `P1` switches solely on the outer Transport Label (`swap` or `PHP Pop` if penultimate) and never inspects the VPN Label or inner customer IP—preserving complete BGP-free core isolation until `PE2` looks up the inner VPN Label straight to the egress CE interface.',
          difficulty: 'Principal'
        },
        {
          q: 'When running OSPF as the PE-CE protocol across an MPLS L3VPN with a low-speed backdoor link between two sites, why does adjusting OSPF interface `cost` fail completely until you configure a `Sham-Link`?',
          a: 'By RFC 2328 / RFC 4577 rules, OSPF always prefers **Intra-Area (`O`)** paths over **Inter-Area (`O IA`)** paths regardless of metric. Because routes traversing the MPLS superbackbone normally appear at the remote CE as `O IA` while routes over the direct backdoor link appear as `O`, OSPF unconditionally chooses the slow backdoor. Establishing an OSPF `Sham-Link` between VRF Loopbacks on the PEs bridges the area directly over MPLS as an unnumbered P2P link, elevating MPLS paths to `O` Intra-Area so standard OSPF costs govern pathing.',
          difficulty: 'Senior'
        },
        {
          q: 'What breaks immediately if you forget `send-community extended` under `address-family vpnv4` on a single MP-BGP Route Reflector in an MPLS L3VPN?',
          a: 'Route Targets (`RT`), Site-of-Origin (`SoO`), OSPF `Domain-ID`, and EIGRP `Cost Community` are ALL carried as **BGP Extended Communities** (Type 16). IOS-XE strips extended communities by default unless `send-community extended` (or `both`) is configured on every RR/PE `vpnv4` neighbor—causing remote PEs to receive VPNv4 prefixes with zero RTs and reject them silently from every VRF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Trace Two-Label VPNv4 Stack, Unique per-PE RD & OSPF Sham-Link Over Backdoor',
        objectives: [
          'Verify two-label `Outer Transport + Inner VPN` CEF imposition in `show ip cef vrf CUST_A detail`.',
          'Observe backdoor `O` eclipsing MPLS `O IA` and restore primary MPLS pathing via `sham-link`.'
        ],
        steps: [
          'Bring up `PE1–P1–PE2` with `VRF CUST_A`, unique per-PE `rd`s, and `send-community extended`, then inspect `show ip cef vrf CUST_A <prefix> detail` to read both pushed MPLS labels.',
          'Add an OSPF backdoor GRE/Ethernet link (`cost 5000`) between `CE1` and `CE2` and confirm `CE1` shifts onto the backdoor `O` route despite `cost 5000`.',
          'Configure `/32` VRF Loopbacks in MP-BGP (excluded from CE OSPF) and add `area 0 sham-link` on `PE1`/`PE2` (`cost 10`), verifying traffic returns to the MPLS `O` path.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 MPLS Configuration Guide — Configuring MPLS Layer 3 VPN (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/configuring_mpls_layer_3_vpn.html'
        },
        {
          label: 'Cisco Catalyst 9500 MPLS Configuration Guide — EIGRP MPLS VPN PE-CE Site of Origin (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/configuring_eigrp___mpls_vpn_pe_ce_site_of_origin.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — BGP AS Override & Split Horizon',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp-as-override-split-horizon.html'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 15. rt-sr-mpls-srv6-tilfa-overview
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-sr-mpls-srv6-tilfa-overview',
      title: 'Segment Routing (SR-MPLS Prefix/Adj-SIDs vs SRv6) & Topology-Independent LFA (TI-LFA) 50ms Protection',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Differentiate SR-MPLS (Prefix-SID + Adj-SID inside standardized SRGB) from SRv6 uSID IPv6 source routing, verify TI-LFA post-convergence protection with microloop avoidance, and enforce strict Catalyst 9500/9600 vs Cat8K/ASR1K platform support boundaries.',
      tags: ['IOS-XE 17.15', 'Segment Routing', 'SR-MPLS', 'SRv6 uSID', 'TI-LFA', 'Catalyst 8000', 'Catalyst 9500', 'RFC 8402'],
      overview:
        'Segment Routing (RFC 8402) removes LDP and RSVP-TE control-plane state from the core by encoding ordered forwarding instructions ("Segments" / SIDs) directly inside IS-IS or OSPF advertisements. In **SR-MPLS**, global `Prefix-SID` indices map cleanly onto an identical Segment Routing Global Block (`SRGB 16000–23999`) to reuse existing MPLS label-switching silicon while local `Adj-SID`s steer strict links; in **SRv6** (RFC 8986), compressed 128-bit IPv6 `uSID` (`usid-f3216`) headers eliminate MPLS encapsulation altogether. Paired with **TI-LFA (Topology-Independent LFA)** and microloop avoidance, routers compute guaranteed loop-free post-convergence backup paths across arbitrary graphs—provided architects respect hard Catalyst 9500/9600 vs Catalyst 8000/ASR1000 hardware capability boundaries.',
      keyConcepts: [
        {
          term: 'SR-MPLS Prefix-SID vs Adjacency-SID & SRGB Consistency',
          detail:
            'A `Prefix-SID` (`index <N>`) is globally significant across the IGP domain and translates to `Label = SRGB_Start + Index` (e.g., `16000 + 10 = 16010`). Keeping identical `SRGB` blocks (`16000–23999`) across every node simplifies operations by giving a Loopback the exact same label everywhere—even though unequal SRGBs technically work via per-hop translation. An `Adj-SID` is locally significant (allocated from the dynamic range / `SRLB`) representing one specific physical interface/neighbor for strict TE or TI-LFA repair.'
        },
        {
          term: 'SRv6 Network Programming & Compressed uSID (usid-f3216)',
          detail:
            '`SRv6` replaces MPLS shim stacks completely with native IPv6 packet forwarding (`Locator:Function:Arguments`), eliminating LDP and MPLS LFIB tables. Cisco IOS-XE (`17.12.1a+`) implements `uSID` (`usid-f3216`—`32-bit` block prefix + `16-bit` micro-SIDs packed up to 6 hops inside a single 128-bit IPv6 destination address), dramatically shrinking SRH header overhead across BGP L3VPN, IS-IS, and Flex-Algo.'
        },
        {
          term: 'TI-LFA (Topology-Independent LFA) & Post-Convergence Protection',
          detail:
            'Classic IP LFA (`RFC 5286`) often fails in ring/square topologies (`0–60%` coverage) where no direct neighbor sits closer to the destination, and Remote-LFA requires targeted LDP sessions. **TI-LFA** uses the IGP LSDB to compute the exact **post-convergence** loop-free path for 100% of symmetric topologies, encoding a `P/Q`-space repair list (typically `1–2` extra `Prefix-SID` + `Adj-SID`s) right at failure detection—delivering `~50ms`-class protection ONLY when paired with sub-10ms physical L1/BFD link-down signaling (never guaranteeing zero packet loss!).'
        },
        {
          term: 'Microloop Avoidance (Segment-List Delay During Convergence)',
          detail:
            'Even with `TI-LFA`, neighboring routers update FIBs at slightly different millisecond speeds after a failure—creating brief 10–50ms transient microloops. Segment Routing Microloop Avoidance (`microloop avoidance segment-routing`) temporarily steers traffic along a loop-free SR segment list until every router in the IGP finishes SPF convergence.'
        },
        {
          term: 'Catalyst 9500/9600 vs Catalyst 8000 / ASR1000 Platform Support Boundaries',
          detail:
            'Critical hardware reality on IOS-XE `17.15`: **SRv6 (`uSID-f3216`)**, **SRv6 Flex-Algo (`17.18+`)**, and full **SR-TE / TI-LFA** feature stacks are **IOS-XE WAN/Edge router** capabilities (**Catalyst 8200/8300/8500/8000V** and **ASR 1000 RP3 / ESP100-X / ESP200-X**, alongside **IOS-XR** core routers). Campus switches (**Catalyst 9500/9600** UADP 3.0 & Q200) run classic **MPLS LDP, L3VPN, 6PE/6VPE, and IP FRR LFA**, NOT SRv6 data-plane routing or full SRv6-TE/TI-LFA—always verify exact SKU support in Cisco Feature Navigator before designing SR cores on campus switches!'
        }
      ],
      architectureDetails: [
        'Preconditions: Standardize IS-IS `level-2-only` with `metric-style wide` (or OSPFv2 `segment-routing` areas), reserve uniform `SRGB 16000 23999` across every SR-MPLS node (avoiding overlap with static MPLS labels or LDP dynamic ranges), and verify hardware interface MTU (`9000` or `>=1550`) for multi-SID TI-LFA label stacks / SRv6 headers.',
        'Platform Limits: Verify Cisco Feature Navigator per exact PID/ASIC: Catalyst 8200/8300/8500/C8000V and ASR1000 (`RP3/ESP-X`) support SR-MPLS and SRv6 `usid-f3216` (`17.12.1a+`) + IS-IS `TI-LFA` and microloop avoidance; Catalyst 9500/9600 campus switches support classic MPLS LDP/L3VPN (`b_1715_mpls_9500_cg.html`) and standard IP LFA FRR, NOT native SRv6 forwarding or full SRv6-TE! Also confirm line-rate SID/label push depth limits (`MSD`—Maximum SID Depth, typically `3–6` labels on QFP/switches).',
        'Operational Risk Warning: Assuming Catalyst 9500/9600 UADP campus cores support drop-in `SRv6` or full `TI-LFA` features simply because IOS-XE 17.x shares common CLI syntax causes fatal project redesigns mid-procurement! Likewise, promising customers packet-loss-free switching via 50ms TI-LFA is dishonest—multi-hop L2 metro-E failures without hardware BFD still wait for Hello timeouts (`seconds` of loss), and even physical fiber cuts incur `5–50ms+` optical/LOS/ASIC switchover drops.',
        'Deterministic Rollback: During LDP-to-SR-MPLS migration (`SR-preferred` or `mapping-server` staged rollout), retain LDP running in parallel (`segment-routing mpls` coexists cleanly with `mpls ldp`, with `ldp` preferred by default unless `sr-prefer` is set). Roll back immediately by removing `sr-prefer` (returning forwarding to LDP) or disabling `fast-reroute ti-lfa`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 8300/8500 IS-IS SR-MPLS, Standardized SRGB, TI-LFA & SRv6 uSID Blueprint',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / Catalyst 8500 / ASR1K)',
          code: `! === 1. SR-MPLS Global Block & IS-IS Prefix-SID + TI-LFA ===
segment-routing mpls
 global-block 16000 23999
 connected-prefix-sid-map
  address-family ipv4
   10.255.0.1/32 index 1 range 1
  exit-address-family
!
router isis SR_CORE
 net 49.0001.0102.5500.0001.00
 is-type level-2-only
 metric-style wide
 segment-routing mpls
 ! Prefer SR labels over LDP once verified
 ! segment-routing mpls sr-prefer
 fast-reroute per-prefix level-2 all
 fast-reroute ti-lfa level-2
 microloop avoidance segment-routing
!
! === 2. SRv6 uSID (usid-f3216) Configuration Snippet (Cat8K/ASR1K 17.12+) ===
! segment-routing srv6
!  encapsulation
!   source-address fc00:0:1::1
!  locators
!   locator LOC_MAIN
!    prefix fc00:0:1::/48
!    format usid-f3216`
        },
        {
          title: 'SRGB, Prefix-SID, Adj-SID, TI-LFA Repair & SRv6 Audit with Simulated Output',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / ASR1K)',
          code: `show segment-routing mpls lb
show isis segment-routing prefix-sid-map
show isis fast-reroute summary
show mpls forwarding-table labels 16002
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-C8500# show segment-routing mpls lb
!   SRGB: 16000 - 23999 (Active, Size: 8000)
!
! Core-C8500# show mpls forwarding-table labels 16002
! Local      Outgoing   Prefix           Bytes Label   Outgoing   Next Hop
! Label      Label      or Tunnel Id     Switched      interface
! 16002      16002      10.255.0.2/32    412091840     Te0/0/0    10.10.1.2
!     [Repair] 16003    10.255.0.2/32    (TI-LFA P/Q stack: 16003 + Adj-SID 24011 via Te0/0/1)`
        }
      ],
      expected:
        'Simulated evidence: `show segment-routing mpls lb` confirms standardized `SRGB: 16000 - 23999`, and `show mpls forwarding-table labels 16002` verifies consistent end-to-end label `16002` (`16000 + index 2`) paired with a pre-computed `TI-LFA` `[Repair]` stack (`16003 + Adj-SID 24011`) pre-installed in the forwarding plane.',
      comparisonTable: {
        title: 'SR-MPLS vs SRv6 uSID vs Legacy LDP & Platform Matrix',
        headers: ['Architecture Attribute', 'MPLS LDP (Classic)', 'SR-MPLS (RFC 8402 / 8660)', 'SRv6 uSID (RFC 8986)'],
        rows: [
          ['Control Plane Protocols', 'IGP + separate `LDP TCP/646`', 'IGP only (IS-IS/OSPF TLVs)', 'IGP only (`IS-IS` IPv6 TLVs); zero MPLS'],
          ['Data Plane Header', '32-bit MPLS labels (per-router random)', '32-bit MPLS labels (`SRGB + Index`)', '128-bit IPv6 (`usid-f3216` compressed)'],
          ['Fast Reroute Coverage', 'Classic LFA / Remote-LFA (tLDP needed)', '`TI-LFA` (100% topology coverage, no tLDP)', '`TI-LFA` native IPv6 repair path'],
          ['Catalyst 9500/9600 Support', 'Full LDP + L3VPN (`17.15` Adv)', 'Limited/platform-specific (check FN; IP-LFA native)', 'Unsupported for SRv6 WAN data plane'],
          ['Catalyst 8300/8500 & ASR1K', 'Full LDP + L3VPN', 'Full SR-MPLS + TI-LFA + uLoop', 'Supported `17.12.1a+` (`usid-f3216`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'In a multi-vendor SR-MPLS core, `show mpls forwarding-table` shows different outgoing labels (`20002` vs `16002`) for the same Prefix-SID index `2`, breaking TI-LFA repairs',
          causes: [
            'One node was configured with a non-standard `SRGB` (`20000–27999`) overlapping existing dynamic LDP labels, or its `SRGB` block failed to allocate at boot due to conflicting labels.'
          ],
          resolution: [
            'Run `show segment-routing mpls lb` across all nodes to catch SRGB range mismatches.',
            'Standardize `global-block 16000 23999` globally (scheduling a clean process/node maintenance window if dynamic labels already occupy `16000+`).'
          ]
        },
        {
          symptom:
            'A campus architect tries deploying `segment-routing srv6` and IS-IS `ti-lfa` templates from `Catalyst 8500` onto `Catalyst 9500` core switches and hits unsupported CLI / hardware forwarding gaps',
          causes: [
            'Catalyst 9500/9600 UADP campus switch ASICs and IOS-XE 17.15 switch feature sets target classic MPLS LDP/L3VPN/SD-Access rather than full Catalyst 8000 / ASR1000 / IOS-XR SRv6 uSID and SR-TE pipelines.'
          ],
          resolution: [
            'Verify exact hardware PID support in Cisco Feature Navigator before design freeze.',
            'Keep `SRv6`/`TI-LFA` WAN/SP edges on Catalyst 8300/8500, ASR1K (`RP3/ESP-X`), or IOS-XR routers, and run standard MPLS LDP + IP LFA FRR (or VXLAN EVPN / SD-Access) on Catalyst 9500/9600 campus cores.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `TI-LFA` guarantee 100% loop-free link and node protection coverage in arbitrary square or asymmetric ring topologies where standard RFC 5286 IP LFA drops to 0% coverage?',
          a: 'Standard IP LFA only admits a neighbor `N` as a repair backup if `N`’s shortest path does not loop back through the protected link—which often fails in symmetric rings where `N` routes back through the primary router. `TI-LFA` explicitly computes the post-convergence shortest path from the LSDB and pushes a short `Segment List` (`P`-node `Prefix-SID` + `Adj-SID` to `Q`-node) onto the packet, steering it directly into the loop-free post-convergence space without waiting for targeted LDP sessions.',
          difficulty: 'Principal'
        },
        {
          q: 'Contrast the operational value of standardizing an identical `SRGB` (`16000–23999`) across an SR-MPLS domain against relying on per-node unequal SRGB label translation.',
          a: 'While SR-MPLS mathematically allows each router to maintain a distinct `SRGB` (computing `Next-Hop SRGB Start + Index` at every swap), heterogeneous labels turn packet captures, LFIB debugging, and `TI-LFA` repair-stack audits into a troubleshooting nightmare. Keeping `16000–23999` identical everywhere guarantees that Prefix-SID `10` maps universally to label `16010` on every hop.',
          difficulty: 'Principal'
        },
        {
          q: 'If a project sponsor asks for "SRv6 with 50ms zero-loss TI-LFA" running end-to-end across Catalyst 9500-48Y4C campus cores and Catalyst 8300 WAN routers, which two technical realities must you correct immediately?',
          a: 'First, **platform support**: `SRv6 uSID` (`17.12.1a+`) and full `SRv6-TE`/`TI-LFA` are **Catalyst 8000 / ASR 1000 / IOS-XR** routing capabilities—Catalyst 9500 campus switches support classic MPLS LDP/L3VPN and IP LFA, NOT native SRv6 data-plane forwarding. Second, **convergence honesty**: `50ms` protection requires sub-10ms L1/BFD trigger detection and still incurs `5–50ms` transit frame drops during switchover—never "zero packet loss."',
          difficulty: 'Principal'
        },
        {
          q: 'How does SRv6 compressed `uSID` (`usid-f3216`) overcome the heavy MTU overhead that limited early full-128-bit Segment Routing Header (`SRH`) deployments?',
          a: 'Classic SRv6 placed one full `16-byte` (128-bit) IPv6 SID per hop inside the `SRH`, inflating a 5-hop path by `80+ bytes`. `uSID` (`usid-f3216`) reserves a shared `32-bit` block prefix followed by compact `16-bit` micro-SIDs packed sequentially right inside the standard `128-bit` IPv6 Destination Address (`up to 6 hops in 0 SRH bytes`), shifting and popping segments via standard IPv6 longest-prefix forwarding.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Verify SR-MPLS Prefix-SID SRGB Mapping & Pre-Staged TI-LFA Repair Stack',
        objectives: [
          'Observe LDP-to-SR-MPLS seamless coexistence and label parity (`16000 + index`).',
          'Inspect `TI-LFA` `[Repair]` `Adj-SID` push entries in `show mpls forwarding-table` on a square ring.'
        ],
        steps: [
          'Build a 4-router square ring (`R1–R2–R3–R4`) on `C8000V` / `IOS-XR` with IS-IS `level-2-only`, `metric-style wide`, and identical `SRGB 16000 23999` (`index 1..4`).',
          'Tune `R1–R4–R3` metrics asymmetrically so standard IP LFA has no valid backup for `R1 -> R3` over `R1–R2–R3`, then enable `fast-reroute per-prefix` and `fast-reroute ti-lfa`.',
          'Inspect `show mpls forwarding-table` and `show isis fast-reroute` on `R1` to observe the pre-computed `TI-LFA` `Prefix-SID + Adj-SID` repair list protecting `R3`.'
        ]
      },
      references: [
        {
          label: 'IETF RFC 8402 — Segment Routing Architecture',
          url: 'https://www.rfc-editor.org/info/rfc8402/'
        },
        {
          label: 'IETF RFC 8986 — Segment Routing over IPv6 (SRv6) Network Programming',
          url: 'https://www.rfc-editor.org/info/rfc8986/'
        },
        {
          label: 'Cisco Catalyst 9500 MPLS Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — IS-IS Microloop Avoidance',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-uloop-local-avoid.html'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 16. rt-sdwan-wan-handover-bgp-omp
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    igpRedistMplsSub,
    {
      id: 'rt-sdwan-wan-handover-bgp-omp',
      title: 'Catalyst SD-WAN cEdge (C8000V/C8300) Service-Side OMP <-> BGP/OSPF Mutual Redistribution Loop Prevention',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent catastrophic overlay-to-LAN routing loops at dual-cEdge SD-WAN hubs and branches by mastering OMP AD 251/252 behavior, OSPF RFC 4577 DN-bit automatic tagging, and BGP Site-of-Origin (SoO), propagate-aspath, and overlay-as controls.',
      tags: ['IOS-XE SD-WAN 17.15', 'Catalyst SD-WAN', 'OMP', 'cEdge C8300', 'BGP SoO', 'OSPF DN-bit', 'Loop Prevention'],
      overview:
        'Deploying dual-redundant Catalyst SD-WAN cEdge routers (`C8300` / `C8000V`) at a campus core or datacenter requires running mutual redistribution between the SD-WAN overlay (**OMP**, Administrative Distance `251`) and service-side LAN routing (**BGP** or **OSPF** inside a `Service VPN`). Without strict loop guards, routes advertised from `cEdge-1` into the LAN core get reflected by the campus switch/firewall to `cEdge-2` and injected right back into OMP—creating multi-site blackholes or infinite overlay oscillation. IOS-XE SD-WAN combines RFC 4577 `DN-bit` / `Domain-ID` for OSPF with automatic `Site-of-Origin (SoO)` (`SDWAN Down` `AD 252`), `propagate-aspath`, and `overlay-as` for BGP handovers.',
      keyConcepts: [
        {
          term: 'OMP AD 251 vs LAN BGP/OSPF & SDWAN-Down AD 252',
          detail:
            'By design, Catalyst SD-WAN assigns `OMP` routes an Administrative Distance of `251` (`252` on `vEdge`/cEdge Down-flagged routes) so local service-side LAN routes (`eBGP 20`, `OSPF 110`, `iBGP 200`) ALWAYS win over OMP overlays for local prefixes. If `cEdge-2` receives an OMP-originated route bounced back from the local LAN carrying matching Site-ID `SoO`, IOS-XE flags it `SDWAN Down` (`AD 252`), preferring valid OMP (`251`) and blocking re-injection into OMP.'
        },
        {
          term: 'Service-Side OSPF Loop Prevention (RFC 4577 DN-Bit & Domain-ID)',
          detail:
            'When `cEdge-1` redistributes OMP routes into a Service-VPN OSPF process (`redistribute omp`), IOS-XE automatically sets the **DN-bit** (`Down Bit` = 1) on Type-3/Type-5/Type-7 LSAs (`RFC 4577` behavior). When `cEdge-2` receives those LSAs from the campus Catalyst 9500 core, it inspects the `DN-bit`, refuses to install/redistribute them back into OMP, and prevents an `OMP -> OSPF -> OMP` loop automatically—UNLESS an intermediate legacy router or firewall strips/ignores the DN-bit (in which case explicit `domain-id` / `route-map` tags are mandatory!).'
        },
        {
          term: 'Service-Side BGP Loop Prevention (SoO, propagate-aspath & overlay-as)',
          detail:
            'Because BGP lacks an OSPF DN-bit, Catalyst SD-WAN stamps an automatic **Site-of-Origin (`SoO`)** extended community matching the cEdge `site-id` whenever redistributing OMP into BGP (`redistribute omp`). For sites connecting to external MPLS/WAN ASNs or legacy branches where `SoO` might be stripped across non-BGP hops, enabling `propagate-aspath` carries the real BGP `AS_PATH` inside OMP across the SD-WAN fabric, while global `sdwan -> omp -> overlay-as <ASN>` prepends a unified SD-WAN ASN into BGP paths.'
        },
        {
          term: 'cEdge Service-Side iBGP vs eBGP Handover Pitfall',
          detail:
            'Peering cEdges via **eBGP** (`AD 20`) to a Catalyst 9500 core beats `OMP (251)` cleanly—whereas peering via **iBGP** (`AD 200`) still beats `OMP (251)` locally (`200 < 251`) YET breaks multi-site transit unless `send-community extended` (carrying `SoO`) traverses all LAN core switches/route reflectors unchanged.'
        },
        {
          term: 'Dual-cEdge TLOC-Extension + OMP Graceful Restart Interaction',
          detail:
            'When deploying dual cEdges with `TLOC-extension` and mutual BGP/OSPF redistribution, ensure `omp graceful-restart` (`12 hours` default) aligns with BGP/OSPF timers AND apply outbound `prefix-list` / `route-map` filters on `redistribute bgp` / `redistribute ospf` inside `sdwan omp` so local LAN-only transit subnets or `0.0.0.0/0` defaults never leak accidentally into every remote branch.'
        }
      ],
      architectureDetails: [
        'Preconditions: Configure identical `site-id` values on dual cEdges residing at the same physical site (mandatory for automatic BGP `SoO` loop blocking—mismatched `site-id`s defeat `SoO` immediately!), confirm `send-community both` / `extended` across every service-side BGP peer, and restrict `redistribute` directions with explicit `route-map` / `ip prefix-list` site ownership guards.',
        'Platform Limits: Catalyst 8200/8300/8500 and Catalyst 8000V running IOS-XE SD-WAN `17.15` (Controller Mode managed via Catalyst SD-WAN Manager `20.15`) enforce strict CLI/Feature Template control—never edit service-side `router bgp` or `router ospf` directly via local CLI in Controller Mode without updating the SD-WAN Manager Template/Configuration Group, or vManage will overwrite/reject drift. Also watch `OMP` route scaling (`2,000–10,000+` routes depending on C8200 vs C8300/C8500 RAM).',
        'Operational Risk Warning: Assigning **different** `site-id`s (`1001` vs `1002`) to two cEdges connected to the same Campus Core VLAN completely disables `SoO` loop protection—allowing `cEdge-1` -> Campus Core -> `cEdge-2` -> OMP loops! Equally catastrophic is peering `Service VPN` OSPF through a firewall/router running an old OS or NSSA config that clears the `DN-bit` without deploying backup Route Tags (`set tag` / `deny tag`).',
        'Deterministic Rollback: Leverage Catalyst SD-WAN Manager **Configuration Rollback / Automatic Rollback Timer** (`control-connection` safeguard): if a flawed BGP/OSPF/OMP template edit disconnects the cEdge from Catalyst SD-WAN Controller (`vSmart`/`vManage`) beyond the timer (`5 min` default), the cEdge automatically rolls back to the last working configuration snapshot.'
      ],
      cliConfigs: [
        {
          title: 'cEdge Service VPN 10 Mutual OMP <-> BGP & OSPF Loop-Safe Configuration',
          platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst C8300 / C8000V)',
          code: `! === Unified Site Identity & OMP Overlay-AS Loop Prevention ===
system
 site-id 100
!
sdwan
 omp
  no shutdown
  graceful-restart
  ! Optional unified SD-WAN ASN prepended across BGP-OMP handovers
  overlay-as 65400
  address-family ipv4 vrf 10
   advertise bgp
   advertise ospf external
  exit-address-family
!
! === Service VPN 10 BGP Handover (SoO + AS-Path Propagation + Prefix Guard) ===
router bgp 65100
 address-family ipv4 vrf 10
  bgp router-id 10.10.255.1
  ! Carry original BGP AS_PATH across OMP overlay so remote sites reject loops natively
  redistribute omp propagate-aspath route-map RM_OMP_TO_LAN_BGP
  neighbor 10.10.1.2 remote-as 65200
  neighbor 10.10.1.2 send-community extended
  neighbor 10.10.1.2 route-map RM_LAN_BGP_IN in
 exit-address-family
!
! === Alternative Service VPN 10 OSPF Handover (Automatic RFC 4577 DN-bit + Tag Backup) ===
router ospf 10 vrf 10
 redistribute omp subnets route-map RM_OMP_TO_OSPF_TAG`
        },
        {
          title: 'OMP Route, SoO/AS-Path & OSPF DN-Bit Verification with Simulated Output',
          platform: 'Cisco IOS-XE SD-WAN 17.15',
          code: `show sdwan omp routes vpn 10 detail
show bgp vpnv4 unicast vrf 10 10.50.0.0/16
show ip bgp vrf 10 10.50.0.0/16
show ip ospf database external 10.50.0.0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! (IOS-XE SD-WAN Controller Mode cEdge)
! Hub-cEdge1# show sdwan omp routes vpn 10 10.50.0.0/16 detail
! ---------------------------------------------------
! VPN 10, Prefix 10.50.0.0/16, Originator 10.255.10.50
!   Attributes: installed, chosen, C, I, R
!   Site-ID: 200, Overlay-AS: 65400, AS-Path: 65250
!   Extended Community: SoO:65400:200
!
! Hub-cEdge2# show ip bgp vrf 10 10.50.0.0/16
! BGP routing table entry for 10.50.0.0/16, version 88
!   Paths: (1 available, no best path)
!   65200 65400 65250
!     10.10.1.2 from 10.10.1.2 (10.10.1.2)
!       Origin incomplete, metric 0, localpref 100, valid, external
!       Extended Community: SoO:65100:100 (SDWAN-Down: matches local site-id 100)`
        }
      ],
      expected:
        'Simulated evidence: `show sdwan omp routes vpn 10 detail` confirms `AS-Path` preservation (`65250`) and `Overlay-AS: 65400`, while `Hub-cEdge2`’s `show ip bgp vrf 10` detects `SoO:65100:100` (`SDWAN-Down: matches local site-id 100`), refusing to re-inject the bounced LAN route back into OMP.',
      comparisonTable: {
        title: 'Catalyst SD-WAN Service-Side Loop Prevention Mechanisms',
        headers: ['Service-Side Protocol', 'Primary Built-In Loop Guard', 'Secondary Hardening Knob', 'Failure Trigger if Omitted'],
        rows: [
          ['OSPF (`Service VPN`)', 'Automatic `DN-bit` (`RFC 4577`) on `redistribute omp`', 'Explicit `route-map` Tags + `domain-id`', 'Loops if downstream firewall/legacy router strips `DN-bit`'],
          ['BGP (`Service VPN`)', 'Automatic `SoO` (`site-id`) + `SDWAN-Down AD 252`', '`propagate-aspath` + `overlay-as`', 'Loops if dual cEdges get unique `site-id`s or `send-community extended` off'],
          ['EIGRP (`Service VPN`)', 'Automatic `SoO` tagging (`site-id`)', 'Explicit `ip prefix-list` site ownership', 'Suboptimal transit if both cEdges lack identical site-id']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After adding a second `C8300` (`Hub-cEdge2`) to a dual-homed SD-WAN campus core running BGP, remote branch traffic intermittently bounces between `Hub-cEdge1` and `Hub-cEdge2` over the campus core',
          causes: [
            '`Hub-cEdge2` was provisioned with `site-id 101` instead of `site-id 100` (breaking `SoO` loop recognition), OR `send-community extended` was missing on the campus switch BGP peering.'
          ],
          resolution: [
            'Verify matching `site-id` on both hub cEdges (`show sdwan running-config system`), enable `send-community extended` on all service-side BGP peers, and configure `overlay-as` + `redistribute omp propagate-aspath`.'
          ]
        },
        {
          symptom:
            'Mutual `OMP <-> OSPF` redistribution across two cEdges separated by a Layer 3 security firewall inside `Service VPN 10` causes an `OMP -> OSPF -> Firewall -> OMP` feedback loop',
          causes: [
            'The intermediate firewall runs two separate OSPF redistribution instances or does not preserve the RFC 4577 `DN-bit` across its virtual-router boundary, causing `Hub-cEdge2` to accept the leaked route as a fresh external LSA and inject it into OMP.'
          ],
          resolution: [
            'Attach an explicit bidirectional `route-map` tag policy (`set tag 65400` on `OMP -> OSPF` and `deny match tag 65400` on `OSPF -> OMP`) alongside strict site `ip prefix-list` filters inside the SD-WAN Manager OSPF template.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does assigning different `site-id` numbers (`100` vs `101`) to two Catalyst SD-WAN cEdges attached to the same campus BGP core break loop prevention immediately?',
          a: 'Catalyst SD-WAN generates BGP `Site-of-Origin (SoO)` extended communities directly from each router’s `site-id` and relies on matching `site-id`s (`SDWAN-Down` / `AD 252`) to recognize routes that bounced out of `cEdge-1` into the LAN and back into `cEdge-2`. Giving them distinct `site-id`s makes `cEdge-2` treat `cEdge-1`’s reflected prefixes as coming from an unrelated site and re-inject them straight into OMP.',
          difficulty: 'Principal'
        },
        {
          q: 'When running `OMP <-> BGP` mutual redistribution on a cEdge (`C8300`), explain the distinct roles of `SoO`, `propagate-aspath`, and `overlay-as`—and why `SoO` alone fails across multi-hop legacy MPLS interworking.',
          a: '`SoO` stops single-site reflection (`cEdge-1 -> LAN -> cEdge-2 -> OMP`) cleanly when extended communities survive intact. However, if a prefix crosses a non-SD-WAN MPLS migration gateway or ISP that strips extended communities—or traverses another AS—`SoO` vanishes. Enabling `propagate-aspath` preserves the true BGP `AS_PATH` inside OMP, and `overlay-as <ASN>` stamps a dedicated SD-WAN ASN into BGP updates so native BGP `AS_PATH` loop checks block multi-site loops anywhere.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `OMP` default to Administrative Distance `251` on Catalyst SD-WAN cEdges instead of `110` or `20`, and what happens if `eBGP` (`AD 20`) or `OSPF` (`AD 110`) learns a site’s own prefix via the SD-WAN LAN?',
          a: 'Setting `OMP` to `AD 251` guarantees that local service-side IGPs (`OSPF 110`, `EIGRP 90/170`) and `BGP` (`eBGP 20`, `iBGP 200`) always take precedence over remote SD-WAN overlay routes for prefixes reachable inside the local campus. Only `SDWAN-Down` routes (`AD 252`) sit worse than OMP, preventing a reflected local copy of a remote prefix from beating legitimate OMP reachability.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must an engineer never rely exclusively on OSPF’s automatic RFC 4577 `DN-bit` if a third-party firewall sits between two cEdges inside a shared `Service VPN`?',
          a: 'Because RFC 4577 `DN-bit` loop suppression only works if every router inside that OSPF domain preserves the `DN-bit` unchanged in LSAs. If an intermediate NGFW terminates OSPF in one zone and redistributes into another (or lacks `DN-bit` transparency), the bit is stripped—so pairing `OMP -> OSPF` with explicit `route-map` `set tag` / `deny match tag` + `ip prefix-list` filtering guarantees deterministic loop immunity.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate SD-WAN cEdge Service-Side OMP <-> BGP SoO & OSPF DN-Bit Loop Prevention',
        objectives: [
          'Observe `SoO` (`SDWAN-Down`) automatic blocking in `show ip bgp vrf 10` when dual cEdges share identical `site-id`.',
          'Verify `propagate-aspath` + `overlay-as` visibility and explicit `route-map` fallback tagging for OSPF.'
        ],
        steps: [
          'Deploy two `C8000V` cEdges (`site-id 100`) peering `Service VPN 10` eBGP (`send-community extended`) toward a shared campus Catalyst switch.',
          'Inject `10.50.0.0/16` from a remote branch `site-id 200` over OMP (`overlay-as 65400`, `propagate-aspath`) and trace its path from `cEdge1` -> Campus Switch -> `cEdge2`.',
          'Inspect `show ip bgp vrf 10 10.50.0.0/16` on `cEdge2` to confirm `SoO:65100:100` triggers `SDWAN-Down` (`AD 252`), preventing re-advertisement back to `vSmart`.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — BGP Neighbor Site of Origin (SoO)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-neighbor-soo-0.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring BGP (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bgp.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide — VRF-Lite PE-CE Configuration',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-vrf-lite-pe-ce.html'
        }
      ]
    },
    3
  );
})();
