/**
 * Batch 5B Enterprise BGP Mastery Curriculum (1 subcategory, 16 topics):
 * - Subcategory (bgp-enterprise-wan): BGP Best Path, Scale, Policy & Enterprise WAN Engineering
 *   attached to existing Cisco category 'routing-sdwan' (Enterprise Routing & Catalyst SD-WAN).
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

  const bgpWanSub = {
    id: 'bgp-enterprise-wan',
    name: 'BGP Best Path, Scale, Policy & Enterprise WAN Engineering',
    summary:
      'CCIE-level BGP FSM and session bring-up, 13-step best-path tie-breakers, MED/AIGP, AS-Path manipulation, Standard/Extended/Large communities, Route Reflectors, Multipath/Add-Path/PIC, Route-Maps/ORF, GTSM/TCP-AO/RPKI, Slow-Peer, Graceful Shutdown vs GR/NSR, multihoming, AWS/Azure hybrid BGP, Peer Templates/BMP, VRF-Lite leaking, and missing-route triage.'
  };

  // ===========================================================================
  // 1. rt-bgp-fsm-ibgp-ebgp-nexthop
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-fsm-ibgp-ebgp-nexthop',
      title: 'BGP FSM, TCP Session Bring-Up, ebgp-multihop, update-source, next-hop-self & Sync Rules',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master the 6-state BGP FSM on TCP/179, active/passive connection-mode race mitigation, ebgp-multihop vs disable-connected-check, Loopback0 update-source binding, next-hop-self (including the all keyword trap on Route Reflectors), and legacy BGP synchronization.',
      tags: ['IOS-XE 17.15', 'BGP FSM', 'TCP/179', 'ebgp-multihop', 'update-source', 'next-hop-self', 'iBGP'],
      overview:
        'Unlike OSPF or IS-IS, which discover neighbors over multicast link-local packets, BGP runs atop unicast TCP port 179 and relies on deterministic reachability, source-IP matching, and TTL/connected checks before an OPEN message ever exchanges. Misunderstanding why a neighbor flaps between Connect and Active, why eBGP defaults to TTL=1, or why iBGP preserves the original eBGP next-hop IP causes persistent session stalls and silent forwarding blackholes across WAN edges and Route Reflectors.',
      keyConcepts: [
        {
          term: 'BGP 6-State FSM (Idle → Connect → Active → OpenSent → OpenConfirm → Established)',
          detail:
            'In `Idle`, BGP allocates resources and blocks incoming TCP/179 unless passive listening matches; in `Connect`, it waits for the outbound TCP 3-way handshake; if TCP fails, `ConnectRetry` drops it to `Active` to listen and retry. Once TCP succeeds, `OpenSent` transmits BGP OPEN (ASN, Hold Time, BGP Identifier, Capabilities), `OpenConfirm` awaits KEEPALIVE, and `Established` streams UPDATEs. Effective Hold Time negotiates to `min(local, peer)` (`60s/180s` default on IOS-XE, or `0` to disable keepalives).'
        },
        {
          term: 'TCP Source Collision & `neighbor ... transport connection-mode passive`',
          detail:
            'Both peers simultaneously opening TCP/179 can trigger dual-SYN collision resolution where the higher BGP Router-ID keeps its session while the lower RID tears down one socket. On hub-and-spoke or firewall-traversed peers, pinning `transport connection-mode passive` on the server/hub guarantees clean deterministic TCP initiation from the spoke.'
        },
        {
          term: '`update-source Loopback0` & `ebgp-multihop` vs `disable-connected-check`',
          detail:
            'IOS-XE stamps BGP TCP packets with the egress physical interface IP unless `neighbor <ip> update-source Loopback0` is configured—causing peer OPEN/TCP-source rejection when peering between loopbacks. For eBGP, IOS-XE enforces both a directly connected subnet check AND `TTL=1`. Use `disable-connected-check` ONLY for directly connected loopback-to-loopback eBGP peers (keeping TTL=1 safety), versus `ebgp-multihop <hops>` when intermediate L3 hops separate eBGP speakers.'
        },
        {
          term: '`next-hop-self` & the `next-hop-self all` Route Reflector Trap',
          detail:
            'Because BGP is an inter-AS protocol, an edge router advertising an eBGP prefix into iBGP leaves `NEXT_HOP` set to the external ISP interface by default. If internal iBGP routers lack that ISP transit `/30` in their IGP, the route stays invalid (`inaccessible`). `neighbor <ibgp> next-hop-self` rewrites `NEXT_HOP` to the edge router `Loopback0` for eBGP-learned routes—NOT iBGP-reflected routes—unless you mistakenly append `next-hop-self all`, which hijacks transit through a Route Reflector.'
        },
        {
          term: 'iBGP Split-Horizon & Legacy Synchronization (`no synchronization`)',
          detail:
            'To prevent loops without an internal `AS_PATH`, an iBGP speaker NEVER advertises routes learned from one iBGP peer to another iBGP peer (requiring full mesh or Route Reflectors). Legacy `synchronization` required every transit iBGP prefix to also exist in the IGP before forwarding/advertising; IOS-XE disables it (`no synchronization`) because modern cores use full-mesh iBGP, MPLS, or VXLAN overlays.'
        }
      ],
      architectureDetails: [
        'Architecture: Pair iBGP sessions exclusively between `Loopback0` `/32` endpoints advertised via a lean IGP (OSPF/IS-IS), set `no bgp default ipv4-unicast`, and explicitly enable `update-source Loopback0` plus `next-hop-self` on ASBRs toward internal peers.',
        'Interview Explanation: When a candidate says "Active means the neighbor is good," correct them immediately: `Active` in `show bgp summary` is a failure state meaning BGP is actively retrying TCP port 179 and failing to reach `OpenSent`; `Established` shows an integer prefix count (not a state word) in `State/PfxRcd`.',
        'Preconditions & Platform Limits: Before activating BGP on Catalyst 9200/9300/9500, verify `Network Advantage` licensing (`Essentials` blocks full BGP on Cat9K, whereas Catalyst 8300/ASR1K/IOS-XR support full BGP in routing images). On UADP Catalyst 9300, avoid redistributing WAN BGP tables into IGP—keep IGP strictly for `/32` loopbacks and transit links.',
        'Operational Risk Warning: Configuring `ebgp-multihop 255` blindly on a direct ISP handoff removes TTL=1 anti-spoofing protection, and configuring `neighbor <rr-client> next-hop-self all` on a dedicated Route Reflector breaks symmetric data paths by pulling all transit traffic through the RR control-plane box.',
        'Deterministic Rollback: Capture `show bgp all summary` and `show running-config | section router bgp`. If an `update-source` or `next-hop-self` edit drops sessions or blackholes transit, restore the pre-change neighbor block via `configure replace flash:pre-bgp.cfg force` or remove `all` from `next-hop-self` followed by `clear ip bgp <peer> soft out`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE ASBR Session Bring-Up: Loopback iBGP, eBGP Direct & Multihop Templates',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / C9500)',
          code: `router bgp 65100
 bgp router-id 10.255.0.1
 bgp log-neighbor-changes
 no bgp default ipv4-unicast
 !
 ! 1. Directly connected eBGP ISP peer (TTL=1 default)
 neighbor 198.51.100.1 remote-as 64512
 neighbor 198.51.100.1 description ISP-A-DIRECT
 !
 ! 2. Loopback-to-loopback eBGP over single L3 link (keeps TTL=1 check via disable-connected-check)
 neighbor 192.0.2.10 remote-as 64520
 neighbor 192.0.2.10 update-source Loopback0
 neighbor 192.0.2.10 disable-connected-check
 !
 ! 3. Multi-hop eBGP peering across firewall / carrier L3 hops
 neighbor 203.0.113.25 remote-as 64530
 neighbor 203.0.113.25 ebgp-multihop 3
 neighbor 203.0.113.25 update-source Loopback0
 !
 ! 4. Internal iBGP peer over Loopback0 with next-hop-self (eBGP routes only)
 neighbor 10.255.0.2 remote-as 65100
 neighbor 10.255.0.2 update-source Loopback0
 !
 address-family ipv4 unicast
  neighbor 198.51.100.1 activate
  neighbor 192.0.2.10 activate
  neighbor 203.0.113.25 activate
  neighbor 10.255.0.2 activate
  neighbor 10.255.0.2 next-hop-self
  no synchronization
 exit-address-family`
        },
        {
          title: 'BGP FSM Diagnostics, TCP/179 Inspection & Simulated CLI Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast summary
show bgp ipv4 unicast neighbors 203.0.113.25 | include BGP state|Local host|Foreign host|Hold time|Minimum time
show tcp brief all | include 179
show bgp ipv4 unicast 172.16.40.0/24
!
! === Simulated IOS-XE CLI Output (offline model) ===
! EDGE-RTR1# show bgp ipv4 unicast summary
! BGP router identifier 10.255.0.1, local AS number 65100
! Neighbor        V    AS MsgRcvd MsgSent TblVer InQ OutQ Up/Down  State/PfxRcd
! 10.255.0.2      4 65100    1420    1418    892   0    0 1d04h        48
! 198.51.100.1    4 64512   94120     312    892   0    0 3d11h     12450
! 203.0.113.25    4 64530       0       0      1   0    0 00:08:12 Active
!
! EDGE-RTR1# show bgp ipv4 unicast neighbors 203.0.113.25 | include BGP state|Local host|Last reset
! BGP state = Active
! Last reset 00:02:14, due to BGP Notification received, illegal AS / TTL expired
! External BGP neighbor may be up to 3 hops away.
! Local host: 10.255.0.1, Local port: 49218  Foreign host: 203.0.113.25, Foreign port: 179`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast summary` distinguishes healthy `Established` sessions (`48` and `12450` prefixes received) from failing peer `203.0.113.25` stalled in `Active` with `MsgRcvd=0`, while `show bgp ... neighbors` isolates the root cause (`External BGP neighbor may be up to 3 hops away` / `TTL expired` or `update-source` mismatch) on the `10.255.0.1:49218 -> 203.0.113.25:179` TCP socket.',
      comparisonTable: {
        title: 'eBGP vs iBGP Session Mechanics & Next-Hop Behavior',
        headers: ['Parameter', 'Direct eBGP', 'Multihop eBGP', 'Internal iBGP'],
        rows: [
          ['Default IP TTL', '1 (strict connected check)', 'User-configured (`2–255`)', '255 (across IGP paths)'],
          ['Typical Peering IP', 'Connected P2P `/30` or `/31`', 'Loopback or remote VIP', '`Loopback0 /32` via IGP'],
          ['`NEXT_HOP` Rewrite', 'Always rewritten to self IP', 'Rewritten to `update-source`', 'Preserved from eBGP unless `next-hop-self`'],
          ['Default Admin Distance', '20', '20', '200'],
          ['Loop Prevention', 'Rejects own ASN in `AS_PATH`', 'Rejects own ASN in `AS_PATH`', 'iBGP split-horizon (no iBGP-to-iBGP relay)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Two routers ping each other between `Loopback0` addresses cleanly, yet `show bgp summary` remains stuck in `Active` or `Idle` for an iBGP peering',
          causes: [
            'One side omitted `neighbor <peer> update-source Loopback0`, so its TCP SYN uses the outgoing physical interface IP, which the remote peer drops because it does not match its configured `neighbor` statement.',
            'An ACL, CoPP policy, or transit firewall blocks `TCP/179` in one direction.'
          ],
          resolution: [
            'Inspect `show tcp brief all | include 179` and `debug ip tcp transactions` (bounded) or `show access-lists` to verify source/destination IP alignment.',
            'Add `neighbor <ip> update-source Loopback0` symmetrically on both peers and permit bidirectional `TCP/179` (source or destination ephemeral/179) in interface ACLs.'
          ]
        },
        {
          symptom:
            'Remote internal router receives an external prefix via iBGP (`show bgp` lists it without `>`), and transit traffic drops silently',
          causes: [
            'The ASBR advertised the eBGP route into iBGP without `next-hop-self` and without advertising the ISP `/30` transit link into OSPF/IS-IS, leaving `NEXT_HOP` `inaccessible`.'
          ],
          resolution: [
            'Verify via `show bgp ipv4 unicast <prefix>` whether `(inaccessible)` appears next to the external `NEXT_HOP` IP.',
            'Configure `neighbor <ibgp-peer> next-hop-self` (without `all` on RRs) on the ASBRs rather than leaking external ISP `/30` subnets into your internal IGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does IOS-XE differentiate between `neighbor x.x.x.x disable-connected-check` and `neighbor x.x.x.x ebgp-multihop 2` when peering eBGP over directly connected loopbacks?',
          a: '`ebgp-multihop 2` raises outbound IP TTL to 2 and disables the connected-subnet check, allowing packets to traverse another router. `disable-connected-check` bypasses ONLY the connected-subnet check while keeping `TTL=1`, so two directly attached routers can peer over `Loopback0` without opening the session to multi-hop spoofing attacks.',
          difficulty: 'Principal'
        },
        {
          q: 'In `show bgp summary`, one neighbor reads `Connect` and the other reads `Active` simultaneously. What is happening at the TCP layer?',
          a: 'Both states indicate TCP port 179 has not yet reached `ESTABLISHED`. `Connect` means the router initiated TCP SYN and is awaiting SYN-ACK within `ConnectRetry`; once that timer expires or TCP fails (RST/timeout), it transitions to `Active`, listening for an inbound SYN while waiting to retry outbound TCP.',
          difficulty: 'Senior'
        },
        {
          q: 'When you configure `neighbor 10.255.0.10 next-hop-self` on a BGP Route Reflector, which routes actually get their next-hop rewritten, and why is adding `all` usually catastrophic?',
          a: 'Standard `next-hop-self` rewrites `NEXT_HOP` ONLY for routes learned via eBGP—it leaves iBGP-learned routes from clients untouched. Adding `all` forces the RR to rewrite `NEXT_HOP` on reflected iBGP routes to its own IP, dragging all customer/WAN data-plane traffic directly through the Route Reflector.',
          difficulty: 'Principal'
        },
        {
          q: 'Why did Cisco IOS/IOS-XE disable `bgp synchronization` by default, and in what rare legacy topology would disabling it actually create a forwarding blackhole?',
          a: 'Synchronization prevented an AS from advertising an iBGP-learned route externally until the IGP also learned that prefix, avoiding transit blackholes if non-BGP routers sat in the core. Today cores run full-mesh iBGP, RRs, or MPLS/VXLAN overlays so `no synchronization` is standard; if un-encapsulated non-BGP routers still sit mid-path in a transit core, disabling sync causes them to drop packets for BGP destinations they lack in their IGP RIB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Debug Loopback iBGP, eBGP Direct TTL=1 & `next-hop-self` Resolution',
        objectives: [
          'Diagnose an `Active` iBGP session caused by missing `update-source Loopback0` using `show tcp brief`.',
          'Observe an `inaccessible` eBGP next-hop in `show bgp` and fix it with `next-hop-self`.'
        ],
        steps: [
          'Bring up two routers (`R1`, `R2`) running OSPF on `Loopback0` and an eBGP peer `ISP1` connected only to `R1`.',
          'Configure iBGP between `R1` and `R2` omitting `update-source Loopback0` on `R2`; verify `Active` state and inspect `show tcp brief all | include 179`.',
          'Add `update-source Loopback0` on `R2`, observe `ISP1` prefix marked `(inaccessible)` on `R2`, then apply `next-hop-self` on `R1` to install the route into `R2` RIB/CEF.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — Configuring BGP (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bgp.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — Configuring eBGP and iBGP',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-ebgp-ibgp-0.html'
        },
        {
          label: 'IETF RFC 4271 (Border Gateway Protocol 4 — FSM & Session Mechanics)',
          url: 'https://www.rfc-editor.org/info/rfc4271/'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 2. rt-bgp-13-step-bestpath
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-13-step-bestpath',
      title: 'BGP 13-Step Best-Path Selection, Weight/LP/AS-Path/Origin/MED & Hidden Pre-Conditions',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Evaluate Cisco IOS-XE BGP pre-selection eligibility gates (NHT reachability, RPKI ROV, AS-loop, suppress-inactive) and all 13 deterministic best-path tie-breakers from Weight down to lowest neighbor IP.',
      tags: ['IOS-XE 17.15', 'BGP Best-Path', 'Weight', 'Local-Preference', 'AS-Path', 'MED', 'NHT'],
      overview:
        'Before Cisco IOS-XE ever compares Weight or Local Preference, a BGP path must survive strict admissibility gates—most notably Next-Hop Tracking (NHT) reachability in the RIB, AS-loop freedom, and RPKI origin validity. Once multiple valid candidate paths enter the decision process, IOS-XE walks a strict 13-step hierarchy where subtle defaults—like oldest-eBGP-path stability vs `compare-routerid`, or `Origin` precedence (`i < e < ?`)—frequently override an engineer’s intuition.',
      keyConcepts: [
        {
          term: 'Step 0 Pre-Conditions (Before Weight Is Ever Checked)',
          detail:
            'A path is excluded from best-path contention entirely if: (1) `NEXT_HOP` is unreachable in the RIB (monitored dynamically by `bgp nexthop trigger` / NHT); (2) own ASN appears in `AS_PATH` (without `allowas-in`); (3) path is marked RPKI `Invalid` (unless `bgp bestpath prefix-validate allow-invalid`); (4) legacy `synchronization` is enabled without IGP match; or (5) `bgp suppress-inactive` hides routes losing to lower-AD static/IGP entries.'
        },
        {
          term: 'Steps 1–4: Weight → Local-Preference → Locally Originated → AIGP',
          detail:
            '1) Highest Cisco-local `Weight` (never leaves the router; `32768` for locally originated, `0` learned); 2) Highest `LOCAL_PREF` (AS-wide outbound exit selector, default `100`); 3) Locally originated via `network` / `redistribute` / `aggregate-address` (`network`/`redistribute` beats `aggregate-address` if both exist locally); 4) Lowest `AIGP` accumulated IGP metric (when enabled).'
        },
        {
          term: 'Steps 5–8: Shortest AS-Path → Origin → MED → eBGP Over iBGP',
          detail:
            '5) Shortest `AS_PATH` (ignoring `AS_CONFED_*` segments, counting `AS_SET` as length `1`; skipped only if `bgp bestpath as-path ignore`); 6) Lowest `Origin` code (`IGP i < EGP e < Incomplete ?`); 7) Lowest `MED` (by default only compared across paths from the same neighbor AS); 8) `eBGP` preferred over `iBGP` (confederation-eBGP counts as iBGP at this step).'
        },
        {
          term: 'Steps 9–13: Hot-Potato IGP Metric → Oldest Path → RID → Cluster → Neighbor IP',
          detail:
            '9) Lowest IGP metric to `NEXT_HOP` (hot-potato exit); 10) If both are external (`eBGP`) and `bgp bestpath compare-routerid` is off, keep the **oldest** established path to prevent churn; 11) Lowest BGP `Router-ID` (or `ORIGINATOR_ID` if reflected); 12) Shortest `CLUSTER_LIST` length; 13) Lowest neighbor peering IP address.'
        },
        {
          term: 'Next-Hop Tracking (NHT) & `bgp maxas-limit` Protection',
          detail:
            'IOS-XE enables event-driven BGP NHT (`bgp nexthop trigger delay 5`), updating BGP within seconds of an IGP change instead of waiting for the 60s BGP scanner. Meanwhile, `bgp maxas-limit 75` rejects corrupted internet updates carrying absurdly padded AS-Paths (`>75` hops) before they exhaust IOSd memory or FIB pointers.'
        }
      ],
      architectureDetails: [
        'Architecture: Standardize enterprise outbound traffic steering cleanly at Step 2 (`LOCAL_PREF`) across ASBRs and reserve Step 1 (`Weight`) only for strictly local box overrides (such as dual-router active/standby WAN migration) because Weight never propagates across iBGP.',
        'Interview Explanation: When two paths tie through Step 8 (eBGP vs iBGP) and both are eBGP, IOS-XE does NOT immediately pick the lowest Router-ID—Step 10 picks the **oldest** path to prevent route flapping! Only enabling `bgp bestpath compare-routerid` forces deterministic lowest-RID selection on eBGP ties.',
        'Preconditions & Platform Limits: On Catalyst 9300/9500 (UADP) and Catalyst 8300/ASR1K (QFP), `show ip bgp <prefix>` always displays `best` (`>`) or the exact tie-break suppression reason (e.g., `not best reason: Router ID`, `MED`, or `IGP metric`). Never apply `bgp bestpath as-path ignore` on public Internet routers—it allows longer AS paths to loop or skew transit unless tightly controlled.',
        'Operational Risk Warning: Using `redistribute` (`Origin ?`) on one router and `network` (`Origin i`) on a second router for the exact same internal prefix creates subtle Step 6 asymmetries whenever AS-Path length ties—often leaving one data center unexpectedly idle.',
        'Deterministic Rollback: Export `show bgp ipv4 unicast <critical-prefixes>` before tuning Weight, Local-Pref, or `bgp bestpath` knobs. Revert unintended path shifts cleanly via `route-map` sequence adjustments plus `clear ip bgp * soft in` (non-disruptive) rather than tearing down TCP sessions.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Best-Path Tuning, NHT Delay, Deterministic Compare-RID & Max-AS Guard',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / C9500)',
          code: `router bgp 65100
 bgp log-neighbor-changes
 bgp deterministic-med
 bgp bestpath compare-routerid
 bgp maxas-limit 75
 !
 ! Enforce Origin i consistently when originating enterprise supernets
 network 198.51.100.0 mask 255.255.255.0
 !
 address-family ipv4 unicast
  bgp nexthop trigger enable
  bgp nexthop trigger delay 2
  !
  ! Steer primary ISP via Step 2 (Local-Pref 200) and backup via LP 150
  neighbor 192.0.2.1 route-map RM_ISP_PRIMARY_IN in
  neighbor 192.0.2.5 route-map RM_ISP_BACKUP_IN in
 exit-address-family
!
route-map RM_ISP_PRIMARY_IN permit 10
 set local-preference 200
 set origin igp
!
route-map RM_ISP_BACKUP_IN permit 10
 set local-preference 150`
        },
        {
          title: 'Inspecting Tie-Break Reasons (`not best reason`) & Simulated IOS-XE Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast 203.0.113.0/24
show bgp ipv4 unicast 203.0.113.0/24 bestpath-compare
show bgp ipv4 unicast rib-failure
!
! === Simulated IOS-XE CLI Output (offline model) ===
! CORE-RTR1# show bgp ipv4 unicast 203.0.113.0/24
! BGP routing table entry for 203.0.113.0/24, version 4412
! Paths: (3 available, best #2, table default)
!   Refresh Epoch 1
!   64512 64599
!     192.0.2.5 (metric 20) from 10.255.0.2 (10.255.0.2)
!       Origin IGP, metric 0, localpref 150, valid, internal
!       rx pathid: 0, tx pathid: 0
!   64512 64599
!     192.0.2.1 from 192.0.2.1 (198.51.100.11)
!       Origin IGP, metric 0, localpref 200, valid, external, best
!       rx pathid: 0, tx pathid: 0x0
!   64512 64599
!     192.0.2.9 (inaccessible) from 10.255.0.3 (10.255.0.3)
!       Origin IGP, metric 0, localpref 250, valid, internal
!       rx pathid: 0, tx pathid: 0`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 203.0.113.0/24` proves Path #3 (`localpref 250`) lost at Step 0 because its next-hop `192.0.2.9` is `(inaccessible)` in the IGP RIB, allowing Path #2 (`localpref 200`, `external`) to beat Path #1 (`localpref 150`, `internal`) cleanly at Step 2 and win `best`.',
      comparisonTable: {
        title: 'Cisco IOS-XE BGP 13-Step Decision Hierarchy (After Step 0 NHT/Loop Checks)',
        headers: ['Step', 'Attribute / Tie-Breaker', 'Winning Criterion', 'Scope / Caveat'],
        rows: [
          ['1', 'Weight', 'Highest (`0–65535`)', 'Router-local only; never advertised'],
          ['2', 'LOCAL_PREF', 'Highest (default `100`)', 'AS-wide across iBGP; stripped on eBGP'],
          ['3', 'Locally Originated', 'Local `0.0.0.0` NH beats learned', '`network`/`redistribute` beats local `aggregate`'],
          ['4–6', 'AIGP → AS_PATH → Origin', 'Lowest AIGP → Shortest AS → `i < e < ?`', '`AS_SET` counts as `1`; confed ignored'],
          ['7–8', 'MED → eBGP vs iBGP', 'Lowest MED → `eBGP` beats `iBGP`', 'MED default compares same neighbor AS only'],
          ['9–13', 'IGP Cost → Age → RID → Cluster → IP', 'Lowest IGP → Oldest eBGP → Lowest ID/Len/IP', 'Step 10 skipped if `compare-routerid` set']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Engineer sets `local-preference 300` on backup edge router `EDGE-2`, yet `CORE-1` still selects `EDGE-1` (`local-preference 200`)',
          causes: [
            'The route from `EDGE-2` carries an `(inaccessible)` next-hop on `CORE-1` (missing `next-hop-self` or IGP outage), disqualifying it at Step 0 before Local Preference is evaluated.',
            'Alternatively, `CORE-1` had a local `Weight` override (`weight 500`) toward `EDGE-1`, winning at Step 1.'
          ],
          resolution: [
            'Run `show bgp ipv4 unicast <prefix>` on `CORE-1` and inspect all candidate paths for `(inaccessible)`, `Weight`, and `localpref`.',
            'Fix `next-hop-self` on `EDGE-2` or remove unintended local `Weight` values so Step 2 (`LOCAL_PREF`) governs exit selection.'
          ]
        },
        {
          symptom:
            'Two redundant edge routers flap primary traffic back and forth unpredictably after ISP link bounces when AS-Path lengths tie',
          causes: [
            'Both paths tie up through Step 9, and Step 10 (`oldest eBGP path`) locks onto whichever eBGP neighbor happened to recover earliest rather than a deterministic router.'
          ],
          resolution: [
            'Differentiate primary vs secondary cleanly at Step 2 (`LOCAL_PREF`) or enable `bgp bestpath compare-routerid` if deterministic lowest-RID tie-breaking is desired over age-based stickiness.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a BGP candidate path with `Weight 5000` and `Local-Preference 400` still lose to a path with `Weight 0` and `Local-Preference 100`?',
          a: 'Weight and Local-Preference are only evaluated if the path passes Step 0 admissibility. If the `Weight 5000` path has an `inaccessible` BGP `NEXT_HOP` in the RIB, is marked RPKI `Invalid`, or fails AS-loop checks, BGP disqualifies it completely before Step 1.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the operational difference between Step 10 (oldest eBGP path) and Step 11 (lowest Router-ID), and when should you enable `bgp bestpath compare-routerid`?',
          a: 'By default on IOS-XE, if two eBGP paths tie up through Step 9, Step 10 picks the **oldest** established path so a flapping neighbor recovering later does not trigger an extra forwarding churn. Enabling `bgp bestpath compare-routerid` skips age preference and enforces deterministic selection by lowest BGP Router-ID—helpful when predictable ECMP/active path assignment matters more than flap damping.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Step 3 handle a prefix that exists both via `redistribute static` and local `aggregate-address 10.20.0.0 255.255.0.0 summary-only` on the same router?',
          a: 'At Step 3 (locally originated), IOS-XE assigns `Weight 32768` to local paths, and further prefers `network` or `redistribute` paths over locally synthesized `aggregate-address` paths if both represent the exact same prefix.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can mixing `network` statements on Edge-A and `redistribute connected` on Edge-B cause unexpected single-ISP bias even when you never changed Weight, LP, or AS-Path?',
          a: '`network` sets `Origin = IGP (i)` while `redistribute` defaults to `Origin = Incomplete (?)`. At Step 6, `i` strictly beats `?`, so Edge-A wins 100% of ties unless you explicitly normalize `set origin igp` in outbound/redistribution route-maps.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Prove Step 0 Inaccessibility, Origin Precedence & Oldest-Path Tie-Breaking',
        objectives: [
          'Verify Step 0 NHT disqualification vs Step 2 `LOCAL_PREF` dominance.',
          'Observe Step 6 (`i` vs `?`) and Step 10 (`oldest` vs `compare-routerid`) in `show bgp`.'
        ],
        steps: [
          'Advertise `203.0.113.0/24` with `network` (`Origin i`) from `R1` and `redistribute static` (`Origin ?`) from `R2` with identical LP and AS-Path; verify `R1` wins at Step 6 on `R3`.',
          'Normalize both to `Origin i`, drop `R1` briefly and restore it so `R2` is older; confirm `R2` retains `best` due to Step 10.',
          'Enable `bgp bestpath compare-routerid` on `R3` and observe immediate deterministic flip to the lower Router-ID peer.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Best Path Selection Overview',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-overview-0.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Next-Hop Address Tracking (NHT)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-nexthop-track.html'
        },
        {
          label: 'IETF RFC 4271 — BGP-4 Decision Process',
          url: 'https://www.rfc-editor.org/info/rfc4271/'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 3. rt-bgp-med-aigp-deterministic
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-med-aigp-deterministic',
      title: 'BGP MED Subtle Traps, bgp always-compare-med, bgp deterministic-med & AIGP Across Domains',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate non-deterministic MED ordering bugs (RFC 4271 pairwise comparison trap) with bgp deterministic-med, differentiate always-compare-med and missing-as-worst, and deploy AIGP (RFC 7311) for end-to-end optimal routing across multi-AS cores.',
      tags: ['IOS-XE 17.15', 'BGP MED', 'deterministic-med', 'always-compare-med', 'AIGP', 'Cold-Potato'],
      overview:
        'Multi-Exit Discriminator (MED) is the most misunderstood attribute in BGP operations: by default IOS-XE compares candidate paths sequentially in arrival order and skips MED comparison whenever adjacent paths belong to different neighbor ASNs—producing non-deterministic, order-dependent routing flips and potential oscillation! Worse, when large enterprises stitch multiple internal ASNs (mergers, regional MPLS domains, seamless MPLS), standard AS-Path length blinds BGP to massive geographic IGP distance differences—a gap solved cleanly by Accumulated IGP (AIGP).',
      keyConcepts: [
        {
          term: 'Why Default Pairwise MED Breaks Determinism (Arrival-Order Dependency)',
          detail:
            'Without `bgp deterministic-med`, IOS-XE compares the newest path against the oldest path pairwise in reverse chronological order. If Path A (`AS 64512, MED 100`), Path B (`AS 64520, MED 50`), and Path C (`AS 64512, MED 200`) arrive in sequence `[A, B, C]`, A beats B on IGP/RID, then A vs C compares MED (`100 < 200`); if they arrive `[C, B, A]`, B might beat C on IGP metric and then lose to A—producing completely different winners depending solely on peer flap order!'
        },
        {
          term: '`bgp deterministic-med` vs `bgp always-compare-med`',
          detail:
            '`bgp deterministic-med` groups all paths from the same neighbor AS together first, picks the single lowest-MED winner per AS, and THEN compares the AS winners using subsequent tie-breakers (fixing arrival-order nondeterminism). `bgp always-compare-med` goes further—it forces MED comparison even between DIFFERENT neighbor ASNs (e.g., ISP-A MED vs ISP-B MED), which is dangerous on public peering unless you normalize inbound MEDs via `set metric`.'
        },
        {
          term: '`bgp bestpath med missing-as-worst` & `confed` Flags',
          detail:
            'By default IOS-XE treats a missing MED attribute as `0` (the best possible value!). Setting `bgp bestpath med missing-as-worst` treats absent MED as `4294967295` (worst), preventing un-tagged backup routes from accidentally preempting explicit MED-engineered links. `bgp bestpath med confed` extends MED comparison across internal confederation sub-ASs.'
        },
        {
          term: 'AIGP (Accumulated IGP Metric, RFC 7311) Across Multi-AS Enterprises',
          detail:
            'When an enterprise connects regional AS `65101`, `65102`, and `65103`, standard BGP stops caring about IGP cost once `AS_PATH` length ties (`2` hops vs `2` hops)—even if one path crosses a 10ms metro link and the other crosses a 180ms transoceanic circuit. AIGP (`neighbor ... aigp` + `set aigp-metric igp-cost`) carries a cumulative IGP metric across trusted internal ASNs and evaluates it at **Step 4** (before `AS_PATH`!).'
        },
        {
          term: 'Cold-Potato vs Hot-Potato Routing via MED',
          detail:
            'By default, Step 9 (IGP metric) creates hot-potato routing—handing traffic off at the nearest exit. Advertising MED from a peer invites cold-potato routing (carrying traffic across the sender’s backbone closer to the destination before egressing at the lowest-MED peering point).'
        }
      ],
      architectureDetails: [
        'Architecture: Enable `bgp deterministic-med` unconditionally on every IOS-XE BGP router as a day-zero standard, and keep `bgp always-compare-med` DISABLED unless every upstream peer agrees to a shared MED scale or you explicitly rewrite MED inbound.',
        'Interview Explanation: Contrast the two knobs concisely: `deterministic-med` fixes *how* paths are grouped (group by neighbor ASN first so peer bounce order never flips best-path), whereas `always-compare-med` changes *who* is compared against whom (compares MED across different neighbor ASNs). Cisco recommends ALWAYS enabling `deterministic-med`, and rarely `always-compare-med`.',
        'Preconditions & Platform Limits: Changing `bgp deterministic-med` or `always-compare-med` alters active best-path calculations without tearing down TCP sessions, but triggers immediate re-evaluation across all prefixes in IOSd. Verify AIGP (`neighbor <ip> aigp`) is enabled ONLY inside a single administrative trust boundary (e.g., dual-AS merger or Seamless MPLS)—never exchange AIGP with untrusted Internet eBGP peers (IOS-XE strips AIGP unless explicitly configured per neighbor).',
        'Operational Risk Warning: Enabling `bgp always-compare-med` on a dual-ISP WAN router without normalizing inbound MED causes one ISP setting MED=0 and another ISP setting MED=20000 (their internal IGP cost!) to unexpectedly divert 100% of traffic onto the MED=0 ISP even if the other path has better AS-Path/latency.',
        'Deterministic Rollback: Record `show bgp ipv4 unicast <prefixes>` and `show ip route` before enabling `deterministic-med`, `missing-as-worst`, or `aigp`. Roll back immediately via `no bgp always-compare-med` or `no neighbor <ip> aigp` + `clear ip bgp * soft in`—no TCP session reset is required.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Deterministic MED Hardening & Cross-Domain AIGP Policy',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8500 / ASR1K / C9500)',
          code: `router bgp 65101
 bgp log-neighbor-changes
 ! Always enforce deterministic grouping per neighbor AS
 bgp deterministic-med
 ! Treat missing MED as worst (4294967295) instead of 0
 bgp bestpath med missing-as-worst
 !
 ! Trusted internal merger AS 65102 carrying AIGP metric
 neighbor 10.250.1.2 remote-as 65102
 neighbor 10.250.1.2 description CORE-DOMAIN-65102
 !
 address-family ipv4 unicast
  neighbor 10.250.1.2 activate
  neighbor 10.250.1.2 aigp
  neighbor 10.250.1.2 route-map RM_AIGP_OUT out
 exit-address-family
!
route-map RM_AIGP_OUT permit 10
 set aigp-metric igp-cost`
        },
        {
          title: 'AIGP Metric Verification & Deterministic MED Comparison Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast 10.80.0.0/16
show bgp ipv4 unicast neighbors 10.250.1.2 | include AIGP|MED
show running-config | include bgp deterministic|always-compare|missing-as-worst
!
! === Simulated IOS-XE CLI Output (offline model) ===
! CORE-DC1# show bgp ipv4 unicast 10.80.0.0/16
! BGP routing table entry for 10.80.0.0/16, version 1184
! Paths: (2 available, best #1, table default)
!   65102 65103
!     10.250.1.2 (metric 10) from 10.250.1.2 (10.255.2.2)
!       Origin IGP, metric 0, localpref 100, valid, external, best
!       AIGP: 45, rx pathid: 0, tx pathid: 0x0
!   65104
!     10.250.2.2 (metric 20) from 10.250.2.2 (10.255.4.2)
!       Origin IGP, metric 0, localpref 100, valid, external
!       AIGP: 210, rx pathid: 0, tx pathid: 0
! ! Note: 2-AS path (65102 65103, AIGP 45) beats 1-AS path (65104, AIGP 210) at Step 4!`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 10.80.0.0/16` demonstrates AIGP winning at Step 4—the 2-hop AS path `65102 65103` with lower accumulated IGP cost (`AIGP: 45`) defeats the shorter 1-hop AS path `65104` (`AIGP: 210`), overriding Step 5 shortest AS_PATH cleanly across domain boundaries.',
      comparisonTable: {
        title: 'MED & AIGP Behavioral Knobs Compared',
        headers: ['IOS-XE Knob / Attribute', 'Default Behavior', 'Modified Behavior', 'Production Recommendation'],
        rows: [
          ['`bgp deterministic-med`', 'Disabled (pairwise arrival-order eval)', 'Groups paths by neighbor AS first', 'ENABLE everywhere on day zero'],
          ['`bgp always-compare-med`', 'Disabled (same neighbor AS only)', 'Compares MED across different ASNs', 'Keep OFF unless normalizing inbound MED'],
          ['`bgp bestpath med missing-as-worst`', 'Missing MED treated as `0` (best)', 'Missing MED treated as `4294967295` (worst)', 'Enable when MED drives backup failover'],
          ['`neighbor ... aigp` (RFC 7311)', 'Disabled', 'Compares end-to-end IGP cost at Step 4', 'Enable across trusted multi-AS internal cores']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After a link bounce on `ISP-A`, traffic shifts to `ISP-B` and stays stuck on `ISP-B` even after `ISP-A` recovers with the exact same attributes as before',
          causes: [
            '`bgp deterministic-med` is missing on the router, so changing the path insertion order in the BGP table altered pairwise MED comparison across interleaved neighbor ASNs.'
          ],
          resolution: [
            'Inspect `show running-config | section router bgp` and add `bgp deterministic-med` across all edge and RR routers.',
            'Verify deterministic path selection stability via `show bgp ipv4 unicast <prefix>` after controlled peer resets.'
          ]
        },
        {
          symptom:
            'An enterprise dual-AS backbone routes European branch traffic over a high-latency transatlantic link because both AS exits show equal AS-Path length',
          causes: [
            'Standard BGP stops evaluating IGP cost across AS boundaries (local IGP metric Step 9 sees only the local exit hop, not remote transit cost).'
          ],
          resolution: [
            'Enable `neighbor <ip> aigp` and `route-map RM_AIGP set aigp-metric igp-cost` on internal inter-AS peerings so total end-to-end IGP distance drives Step 4 selection.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can two identical IOS-XE routers running default BGP settings select different best paths for the exact same prefix when `bgp deterministic-med` is disabled?',
          a: 'Without `bgp deterministic-med`, BGP evaluates paths sequentially from newest to oldest in the table and skips MED whenever two adjacent entries come from different neighbor ASNs. Because peer bring-up order differs across routers, an intermediate different-AS path can block two same-AS paths from ever comparing their MEDs—producing inconsistent winners until `bgp deterministic-med` groups same-AS paths first.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is `bgp always-compare-med` considered hazardous on dual-ISP enterprise Internet edge routers?',
          a: 'Different ISPs derive MED using incompatible scales (one sends MED=0, another exports internal IGP metrics like 14,500, and a third omits MED which defaults to 0). Comparing un-normalized MED values across unrelated ASNs causes arbitrary asymmetric shifts unless inbound `route-map` policies explicitly zero or rewrite MED.',
          difficulty: 'Senior'
        },
        {
          q: 'What single change does `bgp bestpath med missing-as-worst` make, and what outage pattern does it prevent?',
          a: 'Normally an absent MED evaluates as `0` (highest preference). If a backup transit router accidentally omits MED while the primary sets `MED 50`, the backup steals all traffic (`0 < 50`). Enabling `missing-as-worst` evaluates absent MED as `4294967295`, ensuring explicit low-MED primaries always win.',
          difficulty: 'Senior'
        },
        {
          q: 'How does AIGP (RFC 7311) interact with `AS_PATH` length in the IOS-XE best-path algorithm, and why should you never accept AIGP from public Internet peers?',
          a: 'AIGP is evaluated at Step 4—strictly BEFORE Step 5 (`AS_PATH` length)—so an external provider injecting manipulated `AIGP 1` values could hijack traffic even across a longer AS-Path. Restrict `neighbor ... aigp` strictly to internal multi-AS enterprise/service-provider trust domains.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce Arrival-Order MED Inversion & Validate AIGP Multi-AS Steering',
        objectives: [
          'Demonstrate inconsistent MED selection without `bgp deterministic-med` and verify fix.',
          'Configure `aigp` across two private ASNs and observe Step 4 beating Step 5 AS-Path length.'
        ],
        steps: [
          'Connect `R1` to two peers in `AS 65200` (`MED 100`, `MED 200`) and one peer in `AS 65300` (`no MED`); vary bring-up order without `deterministic-med` and observe path winner flip.',
          'Enable `bgp deterministic-med` and verify `MED 100` wins deterministically regardless of session bounce order.',
          'Enable `aigp` + `set aigp-metric igp-cost` between two simulated regional ASNs (`65101 <-> 65102`) and verify lower cumulative IGP beats shorter AS-Path.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Accumulated IGP (AIGP) Attribute',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp-accumulated-igp.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Cost Community & Best Path Controls',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-cost-comm-0.html'
        },
        {
          label: 'FRRouting BGP Documentation — Deterministic MED & Best-Path Selection',
          url: 'https://docs.frrouting.org/en/latest/bgp.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 4. rt-bgp-aspath-prepend-loop-sec
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-aspath-prepend-loop-sec',
      title: 'AS-Path Prepending, as-override, allowas-in, replace-as, 4-Byte ASNs & Loop Prevention',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer inbound traffic via AS-Path prepending (and know why >3x prepends fail against LP), resolve MPLS/SD-WAN duplicate-ASN drops with as-override vs allowas-in + SoO, execute hitless ASN migrations with local-as replace-as, and handle 4-byte ASNs.',
      tags: ['IOS-XE 17.15', 'AS-Path Prepend', 'as-override', 'allowas-in', 'local-as', '4-Byte ASN', 'SoO'],
      overview:
        'Because eBGP rejects any route containing its own ASN in `AS_PATH` to guarantee loop freedom, enterprises deploying identical ASNs across MPLS VPNs or acquiring another company’s ASN encounter immediate route drops unless `as-override`, `allowas-in`, or `local-as` migration flags are applied safely. Yet bypassing loop checks blindly on dual-homed sites creates catastrophic L3 loops—making `Site-of-Origin (SoO)` and `replace-as` precision engineering mandatory.',
      keyConcepts: [
        {
          term: 'AS-Path Prepending & Diminishing Returns Beyond 3x Prepend',
          detail:
            'Prepending your own ASN outbound (`set as-path prepend 65100 65100`) increases `AS_PATH` length at Step 5 for inbound steering across ISPs. However, if ISP-B’s customers set higher `LOCAL_PREF` (Step 2) toward ISP-B—or if ISP-B strips/caps excessive prepends—adding 10x prepends fails completely while risking `bgp maxas-limit` drops; keep prepends `1–3x` and verify via looking-glass tools.'
        },
        {
          term: '`as-override` (PE-Side) vs `allowas-in` (CE-Side) & SoO Loop Risk',
          detail:
            'When Branch-A and Branch-B both run `AS 65100` across an MPLS L3VPN (`AS 65000`), Branch-B drops Branch-A routes because `65100` appears in `AS_PATH`. On the PE, `neighbor <ce> as-override` rewrites `65100 -> 65000` before advertising to Branch-B; on the CE, `neighbor <pe> allowas-in 1` accepts its own ASN once. DANGER: On a dual-homed CE connected to PE-1 and PE-2, `allowas-in` or `as-override` disables AS-Path loop protection—pair with BGP Extended Community `Site-of-Origin (SoO)` (`neighbor <ce> soo 65000:10`) so PEs never reflect a site’s route back to the same site!'
        },
        {
          term: 'Hitless ASN Migration: `local-as ... no-prepend replace-as dual-as`',
          detail:
            'During ISP or M&A consolidation (`AS 65100 -> AS 65900`), configure `neighbor <peer> local-as 65100 no-prepend replace-as dual-as` under `router bgp 65900`. `dual-as` accepts OPEN messages targeting EITHER `65100` or `65900`; `no-prepend` stops IOS-XE from prepending `65100` onto routes received inbound from that peer; and `replace-as` omits `65900` outbound so the peer sees ONLY legacy `65100` until the remote side cuts over to `remote-as 65900`.'
        },
        {
          term: '`remove-private-as [all] [replace-as]`',
          detail:
            'Never leak private ASNs (`64512–65534`, `4200000000–4294967294`) onto the public Internet. `neighbor <isp> remove-private-as` strips trailing private ASNs outbound—EXCEPT if a public ASN sits behind a private ASN in `AS_PATH`, unless `all` (or `all replace-as` to preserve path length) is specified.'
        },
        {
          term: '4-Byte ASNs (`ASPLAIN` vs `ASDOT` & `AS_TRANS 23456`)',
          detail:
            'IOS-XE defaults to `ASPLAIN` integer notation (`4200000100`) rather than `ASDOT` (`64086.16964`, enabled via `bgp asnotation dot`). Legacy 2-byte speakers incapable of RFC 6793 negotiate `AS_TRANS (23456)` in `AS_PATH` and carry real 4-byte ASNs inside optional transitive `AS4_PATH`.'
        }
      ],
      architectureDetails: [
        'Architecture: Use `as-override` paired with unique per-site `SoO` extended communities on MPLS PE-CE interfaces so remote branch routers need zero `allowas-in` overrides; use `local-as no-prepend replace-as dual-as` during phased ASN mergers.',
        'Interview Explanation: Remember the exact asymmetry of `local-as` flags: `no-prepend` removes the *real* local ASN (`65900`) from routes learned **inbound** from the external peer, whereas `replace-as` substitutes the `local-as` (`65100`) in place of the real ASN (`65900`) on routes sent **outbound** to that peer—preventing unintended +1 AS-path inflation.',
        'Preconditions & Platform Limits: Never enable `as-override` or `allowas-in` on a dual-homed branch router without configuring identical `SoO` values on BOTH local WAN uplinks (and filtering `SoO` on the PE/MPLS edge). Verify partner routers support 4-byte ASNs (`RFC 6793`) and align `ASPLAIN` vs `ASDOT` formatting in automation/regex templates before turning up `>65535` ASNs.',
        'Operational Risk Warning: Enabling `allowas-in 2` on a dual-homed CE connected to two WAN carriers without `SoO` allows Site-A prefixes to travel `Site-A -> Carrier-1 -> Carrier-2 -> Site-A` and loop right back into Site-A’s own BGP table if a local LAN route drops or changes metric.',
        'Deterministic Rollback: Save pre-migration `show bgp ipv4 unicast neighbors <peer> advertised-routes` and `received-routes`. To revert `local-as` or `as-override` issues without re-addressing peers, remove the keyword or restore the pre-change neighbor block via `configure replace`, triggering a single clean session reset only on that impacted peer.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE PE as-override + SoO Loop Guard, Prepending & Hitless local-as Migration',
          platform: 'Cisco IOS-XE 17.15 (ASR1K / Catalyst 8300 / C9500)',
          code: `! === 1. Outbound AS-Path Prepending (Backup ISP) ===
route-map RM_ISP_B_OUT permit 10
 match ip address prefix-list PL_OUR_PI
 set as-path prepend 65100 65100
!
! === 2. MPLS PE-CE with as-override + Site-of-Origin (SoO) Anti-Loop ===
router bgp 65000
 address-family ipv4 vrf CUST_A
  neighbor 10.1.10.2 remote-as 65100
  neighbor 10.1.10.2 as-override
  neighbor 10.1.10.2 soo 65000:101
 exit-address-family
!
! === 3. Phased ASN Migration (New AS 65900 masquerading as Old AS 65100) ===
router bgp 65900
 bgp log-neighbor-changes
 neighbor 198.51.100.1 remote-as 64512
 neighbor 198.51.100.1 local-as 65100 no-prepend replace-as dual-as
 neighbor 198.51.100.1 remove-private-as all replace-as`
        },
        {
          title: '4-Byte ASN & SoO / AS-Path Inspection With Simulated CLI Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast neighbors 198.51.100.1 | include local AS|4-byte|capabilities
show bgp vpnv4 unicast vrf CUST_A 10.200.1.0/24
show bgp ipv4 unicast neighbors 198.51.100.1 advertised-routes
!
! === Simulated IOS-XE CLI Output (offline model) ===
! PE1# show bgp vpnv4 unicast vrf CUST_A 10.200.1.0/24
! BGP routing table entry for 65000:10:10.200.1.0/24, version 312
! Paths: (1 available, best #1, table CUST_A)
!   65000
!     10.255.0.11 (metric 15) from 10.255.0.100 (10.255.0.100)
!       Origin IGP, localpref 100, valid, internal, best
!       Extended Community: RT:65000:10 SoO:65000:101
! ! Notice PE1 drops reflection back to CE1 (10.1.10.2) because SoO:65000:101 matches!`
        }
      ],
      expected:
        'Simulated evidence: `show bgp vpnv4 unicast vrf CUST_A 10.200.1.0/24` confirms the PE stamped `Extended Community: SoO:65000:101` onto Branch-A prefixes while `as-override` rewrote duplicate `65100 -> 65000`—blocking Branch-A’s own dual-homed uplink from looping `10.200.1.0/24` back into the branch.',
      comparisonTable: {
        title: 'AS-Path Loop-Relax & Migration Mechanisms Compared',
        headers: ['Feature', 'Configured On', 'What It Modifies', 'Critical Safety Requirement'],
        rows: [
          ['`as-override`', 'Provider / Hub PE', 'Replaces CE ASN in `AS_PATH` with PE ASN outbound', 'Enforce `SoO` on multi-homed CEs'],
          ['`allowas-in <n>`', 'Customer / Spoke CE', 'Permits own ASN up to `n` times inbound', 'Keep `n=1` + pair with `SoO` / outbound filters'],
          ['`local-as ... replace-as`', 'Migrating Router', 'Emulates legacy ASN cleanly in OPEN & `AS_PATH`', 'Use `dual-as` during phased cutover'],
          ['`remove-private-as all`', 'Edge Router outbound', 'Strips private ASNs even behind public ASNs', 'Add `replace-as` if preserving hop length']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Two remote branch offices using `AS 65100` peer with an MPLS WAN (`AS 65000`), establish `Established` BGP, yet neither site sees the other’s LAN prefixes',
          causes: [
            'Remote PE advertises `AS_PATH: 65000 65100`, and the receiving CE discards the UPDATE silently due to standard eBGP AS-loop prevention (`65100` equals local ASN).'
          ],
          resolution: [
            'Verify dropped updates via `debug ip bgp updates` (`denied due to: AS-PATH contains our own AS`).',
            'Configure `as-override` + `SoO` on the PE (preferred provider pattern) or `allowas-in 1` on the CEs alongside strict inbound/outbound prefix filtering.'
          ]
        },
        {
          symptom:
            'Dual-homed branch loops traffic continuously across two WAN PEs right after enabling `allowas-in 1` when its primary LAN SVI flaps',
          causes: [
            'Without `Site-of-Origin (SoO)`, PE-1 accepts Branch-1’s prefix via PE-2 and re-advertises it back into Branch-1 with `allowas-in 1` permitting the loop.'
          ],
          resolution: [
            'Assign identical `soo 65000:<site-id>` across both PE interfaces serving the branch (or tag a site-specific BGP community filtered inbound/outbound on the CEs).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can prepending your own ASN 8 times outbound fail to shift inbound traffic off a backup ISP, and what actually overrides it?',
          a: 'Upstream ISPs evaluate `LOCAL_PREF` (Step 2) strictly BEFORE `AS_PATH` length (Step 5). If a peer or customer sets higher `LOCAL_PREF` toward that ISP—or if the ISP filters/caps excessively long AS paths—8x prepending does nothing. Also, advertising a more-specific `/24` out the desired ISP always beats an aggregate `/22` regardless of prepends.',
          difficulty: 'Senior'
        },
        {
          q: 'Contrast `as-override` vs `allowas-in` when connecting multiple branch sites sharing ASN `65100`, and explain why `SoO` becomes mandatory on dual-homed branches.',
          a: '`as-override` runs on the PE and replaces the CE’s ASN with the PE’s ASN outbound so CEs keep normal loop checks; `allowas-in` runs on the CE and relaxes its own inbound AS-loop check. On any dual-homed branch, both mechanisms weaken AS-Path loop rejection across the two links, so `Site-of-Origin (SoO)` is required to stop PE-1 from reflecting a site’s routes back down via PE-2.',
          difficulty: 'Principal'
        },
        {
          q: 'When configuring `neighbor 198.51.100.1 local-as 65100 no-prepend replace-as dual-as` under `router bgp 65900`, what exact AS_PATH does the peer receive vs what enters your local BGP table?',
          a: '`dual-as` lets the peer open the session using either `65100` or `65900`; `no-prepend` stops IOS-XE from prepending `65100` (`local-as`) onto routes received **inbound** from that peer so your internal table avoids +1 AS inflation; and `replace-as` omits `65900` **outbound** so the peer sees only legacy `65100` (until the peer updates its `remote-as 65900`).',
          difficulty: 'Principal'
        },
        {
          q: 'Why does plain `neighbor x.x.x.x remove-private-as` sometimes leave a private ASN visible in `AS_PATH` when sending routes to an ISP?',
          a: 'Standard `remove-private-as` aborts stripping if ANY public ASN appears alongside private ASNs in the path (e.g., `65100 64512 3356` fails to strip `65100`/`64512`). Adding `remove-private-as all` strips all private ASNs anywhere in the path (optionally `replace-as` to swap them with your public ASN).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Resolve Duplicate-ASN Drops With `as-override` + `SoO` & Test `local-as` Migration',
        objectives: [
          'Observe AS-loop drops on two `AS 65100` branches across a central `AS 65000` hub.',
          'Deploy `as-override` + `soo` and verify hitless ASN migration with `local-as no-prepend replace-as dual-as`.'
        ],
        steps: [
          'Peer `CE1` (`AS 65100`) and `CE2` (`AS 65100`) via `PE1` (`AS 65000`); inspect `debug ip bgp updates` showing `AS-PATH contains our own AS`.',
          'Add `as-override` and distinct `soo` values (`65000:101` vs `65000:102`) on `PE1`; confirm end-to-end reachability without loops.',
          'Migrate `CE1` process from `65100` to `65900` using `local-as 65100 no-prepend replace-as dual-as` without changing `PE1` config.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP AS-Override and Split-Horizon Configuration',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp-as-override-split-horizon.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — Dual-AS & Local-AS Migration Policy',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-dual-as.html'
        },
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — 4-Byte ASN Support (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bgp_support_for_4_byte_asn.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 5. rt-bgp-communities-std-ext-large
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-communities-std-ext-large',
      title: 'Standard, Extended & Large BGP Communities (RFC 8092), Well-Known (no-export, gshut) & Transit TE',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design scalable BGP policy signaling using 32-bit Standard, 64-bit Extended, and 96-bit Large Communities (RFC 8092) for 4-byte ASNs, enforce well-known scope communities (no-export, graceful-shutdown, blackhole), and avoid community-wiping mistakes.',
      tags: ['IOS-XE 17.15', 'BGP Communities', 'Large Communities', 'RFC 8092', 'no-export', 'RTBH', 'gshut'],
      overview:
        'Hardcoding static IP prefix-lists across dozens of WAN routers collapses operationally as networks grow; BGP communities solve this by tagging prefixes with policy metadata (`region`, `customer`, `backup-LP`, `RTBH`) evaluated cleanly at upstream edges. Because legacy 32-bit Standard Communities (`AA:NN`) cannot represent 4-byte ASNs without collisions, modern networks combine Standard/Well-Known communities (`no-export`, `65535:0` `graceful-shutdown`, `65535:666` `BLACKHOLE`), 64-bit Extended Communities (VPN Route-Targets/SoO), and 96-bit Large Communities (`RFC 8092`).',
      keyConcepts: [
        {
          term: 'Standard Communities (`AA:NN`) & `send-community` Stripping Default',
          detail:
            'A 32-bit `COMMUNITIES` attribute formatted via `ip bgp-community new-format` (`65100:200` instead of raw 32-bit integer). CRITICAL IOS-XE DEFAULT: BGP strips ALL communities outbound unless `neighbor <ip> send-community [standard | extended | large | both | all]` is configured inside the address-family!'
        },
        {
          term: 'Well-Known Communities (`no-export`, `no-advertise`, `local-as`, `gshut`, `blackhole`)',
          detail:
            '`no-export` (`65535:65281`) blocks advertisement outside the local AS (still sent to iBGP/confed peers); `no-advertise` (`65535:65282`) stops advertisement to ANY BGP peer (even iBGP); `local-as` (`65535:65283`) blocks leaving a confederation sub-AS; `graceful-shutdown` (`65535:0`, RFC 8326) requests peers lower LP during planned maintenance; `blackhole` (`65535:666`, RFC 7999) triggers ISP upstream DDoS null-routing.'
        },
        {
          term: 'Extended Communities (64-Bit: RT, SoO, Link Bandwidth & Cost)',
          detail:
            '64-bit attributes (`Type:GlobalAdmin:LocalAdmin`) structured for VPN Route Targets (`RT:65000:10`), `Site-of-Origin (SoO)`, `Link Bandwidth` (unequal-cost multipath), and `Cost Community` (`poi igp` for EIGRP-over-MPLS SoO/tie-break).'
        },
        {
          term: 'Large BGP Communities (`RFC 8092`: 96-Bit `GA:LD1:LD2`)',
          detail:
            'Standard `AA:NN` uses 16-bit fields, which cannot encode a 4-byte ASN like `4200000100` alongside an action code. Large Communities allocate three 32-bit unsigned integers (`GlobalAdmin:LocalData1:LocalData2`, e.g., `4200000100:1:200`), natively supporting 4-byte ASNs for ISP TE (`action:target-ASN`) without collisions.'
        },
        {
          term: 'The `additive` Trap & `set comm-list ... delete` Hygiene',
          detail:
            'Running `set community 65100:100` inside a `route-map` **overwrites** every existing community on the route—wiping upstream `no-export` or customer tags! Always append `additive` (`set community 65100:100 additive`), and always scrub internal engineering communities at eBGP borders using `set comm-list CL_INTERNAL delete`.'
        }
      ],
      architectureDetails: [
        'Architecture: Enable `ip bgp-community new-format` globally, transmit `send-community all` (Standard + Extended + Large) to internal peers/RRs, and strictly strip internal communities outbound toward ISPs while only emitting explicitly authorized TE/RTBH/well-known communities.',
        'Interview Explanation: Distinguish `no-export` vs `no-advertise`: `no-export` still propagates across all iBGP peers and Route Reflectors inside your AS (so every internal edge router sees the route, e.g., for IXP peering prefixes), stopping only at eBGP borders; `no-advertise` keeps the prefix locked strictly on the single receiving router.',
        'Preconditions & Platform Limits: Before sending `BLACKHOLE` (`65535:666`) or TE communities (`ISP-ASN:70`) to an ISP, verify the carrier’s exact accepted prefix-length floor (many carriers permit `/32` ONLY when tagged `65535:666`, otherwise rejecting specifics `>/24`). Ensure IOS-XE 17.x supports `ip large-community-list` and `send-community` flags for `large` when peering with 4-byte ASNs.',
        'Operational Risk Warning: Forgetting `additive` on an internal Route Reflector or hub `route-map` silently erases `no-export` or `SoO` tags—potentially leaking private partner routes out to public ISPs or disabling MPLS loop protection. Equally risky: leaving `send-community` enabled toward an ISP without outbound community scrubbing leaks internal engineering tags or allows external actors to spoof your internal LP triggers if you trust inbound communities without stripping them first!',
        'Deterministic Rollback: Inspect `show bgp ipv4 unicast <prefix>` before modifying community lists. To restore overwritten tags or stop unintended community leakage, add/remove `additive` or `set comm-list ... delete` in the `route-map` and execute non-disruptive `clear ip bgp <peer> soft in` / `soft out`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Standard, Large Community (RFC 8092), Scrubbing & Safe Additive Policy',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / C9500)',
          code: `ip bgp-community new-format
!
! Match internal tags & ISP Large Community for 4-byte ASN TE
ip community-list expanded CL_STRIP_INTERNAL permit ^65100:[0-9]+$
ip large-community-list standard LC_ISP_PREPEND permit 4200001000:10:2
!
! 1. Tag customer prefix safely with additive + no-export
route-map RM_PARTNER_IN permit 10
 match ip address prefix-list PL_PARTNER_NETS
 set community 65100:500 no-export additive
!
! 2. Scrub internal communities outbound to public ISP & add Large Community
route-map RM_ISP_OUT permit 10
 match ip address prefix-list PL_OUR_PI
 set comm-list CL_STRIP_INTERNAL delete
 set large-community 4200001000:10:2 additive
!
router bgp 65100
 address-family ipv4 unicast
  neighbor 10.255.0.2 send-community both
  neighbor 10.255.0.2 send-community large
  neighbor 198.51.100.1 send-community all
  neighbor 198.51.100.1 route-map RM_ISP_OUT out`
        },
        {
          title: 'Verifying Standard & Large Communities + Simulated IOS-XE Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast community 65100:500
show bgp ipv4 unicast large-community 4200001000:10:2
show bgp ipv4 unicast 198.51.100.0/24
!
! === Simulated IOS-XE CLI Output (offline model) ===
! EDGE-RTR1# show bgp ipv4 unicast 198.51.100.0/24
! BGP routing table entry for 198.51.100.0/24, version 7102
! Paths: (1 available, best #1, table default)
!   Advertised to update-groups:
!      2 (send-community: standard extended large)
!   Local
!     0.0.0.0 from 0.0.0.0 (10.255.0.1)
!       Origin IGP, metric 0, weight 32768, valid, sourced, local, best
!       Community: 65100:500 no-export
!       Large Community: 4200001000:10:2
! ! Note: no-export prevents update-group 2 from leaking 198.51.100.0/24 to public eBGP peers`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` confirms both `Community: 65100:500 no-export` and `Large Community: 4200001000:10:2` preserved together (thanks to `additive`), and confirms `no-export` suppresses advertisement to external eBGP peers while permitting internal iBGP propagation.',
      comparisonTable: {
        title: 'BGP Community Types & Well-Known Semantics',
        headers: ['Type / Well-Known Value', 'Bit Width & Format', 'Primary Engineering Use', 'Propagation Scope'],
        rows: [
          ['Standard Community', '32-bit (`ASN:Value`)', '2-byte ASN LP/prepend/region tags', 'Transitive if `send-community` enabled'],
          ['Extended Community', '64-bit (`Type:GA:LA`)', 'VPN `RT`, `SoO`, `Link-BW`, `Cost`', 'Transitive/non-transitive per subtype'],
          ['Large Community (RFC 8092)', '96-bit (`GA:LD1:LD2`)', '4-byte ASN TE without bit-packing hacks', 'Transitive if `send-community large` enabled'],
          ['`no-export` (`65535:65281`)', '32-bit Well-Known', 'Keep IXP/partner routes inside local AS', 'All iBGP/confed; blocked at eBGP'],
          ['`no-advertise` (`65535:65282`)', '32-bit Well-Known', 'Pin host/RTBH locally on receiving router', 'Never advertised to any BGP peer']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Edge router tags ISP-A routes with `65100:200` inbound, yet `CORE-RTR` inside the same AS displays zero communities on those routes',
          causes: [
            '`neighbor 10.255.0.2 send-community` (or `send-community both`) is omitted on the edge router’s iBGP neighbor configuration, causing IOS-XE to strip communities by default.'
          ],
          resolution: [
            'Add `neighbor <ip> send-community both` (and `large` if using RFC 8092) inside `address-family ipv4 unicast` on all ASBRs and Route Reflectors.',
            'Issue `clear ip bgp <peer> soft out` and confirm `Community:` populates on `CORE-RTR`.'
          ]
        },
        {
          symptom:
            'Customer `/32` DDoS blackhole route (`65535:666`) vanishes or loses `no-export` protection after passing through a hub router’s `route-map`',
          causes: [
            'Hub `route-map` ran `set community 65100:999` WITHOUT the `additive` keyword, erasing the incoming `65535:666` / `no-export` tags.'
          ],
          resolution: [
            'Append `additive` to every `set community` and `set large-community` stanza that should preserve upstream tags, then trigger `clear ip bgp * soft out`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why did the IETF introduce Large BGP Communities (RFC 8092) when 64-bit Extended Communities already existed?',
          a: 'Standard 32-bit communities (`16:16`) cannot fit a 4-byte ASN (`>65535`), and 64-bit Extended Communities only leave a cramped 2-byte Local Administrator field when storing a 4-byte ASN—breaking standard `action:target-ASN` TE schemas. Large Communities (`32:32:32`) give both the operator ASN and two full 32-bit data fields cleanly.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if an enterprise accepts community-driven Local-Preference triggers from customers (`65100:80`) yet forgets to scrub those communities on inbound untrusted transit peers?',
          a: 'Any external peer can inject `65100:80` or `65100:250` into your AS and remotely manipulate your internal Local-Preference or trigger internal RTBH drops (`65535:666`)! Always strip your own community namespace (`set comm-list CL_OUR_TAGS delete`) at every external trust boundary inbound.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain the exact difference between `no-export`, `no-advertise`, and `local-as` well-known BGP communities.',
          a: '`no-advertise` blocks re-advertisement to ANY BGP peer (iBGP or eBGP). `no-export` permits propagation across iBGP and Route Reflectors inside your AS (including across confederation sub-ASs) but blocks true external eBGP advertisement. `local-as` (`no-export-subconfed`) stops advertisement even across eBGP peers inside a confederation sub-AS.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does configuring `set community 65100:100` without `additive` cause sudden production policy regressions on a Route Reflector or aggregation router?',
          a: 'Without `additive`, `set community` replaces the entire existing `COMMUNITIES` attribute—silently stripping previously attached `no-export`, `BLACKHOLE`, or customer region tags. Always pair `set community` with `additive` unless intentionally resetting all tags.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce `additive`, Internal Community Scrubbing & Large Community Signaling',
        objectives: [
          'Demonstrate default outbound community stripping and fix with `send-community all`.',
          'Prove `no-export` scope vs `no-advertise` and test `CL_STRIP_INTERNAL delete` at eBGP border.'
        ],
        steps: [
          'Tag `192.0.2.0/24` with `65100:500 no-export` and Large Community `4200001000:1:200` on `R1` without `send-community` toward `R2`; verify tags disappear on `R2`.',
          'Enable `send-community both` and `send-community large` on `R1 -> R2`; verify tags arrive intact on `R2` (`iBGP`), while `no-export` blocks `R2 -> ISP1` (`eBGP`).',
          'Verify `route-map` without `additive` wipes tags, then restore `additive` plus `set comm-list ... delete` for non-well-known internal tags.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — Configuring BGP Large Communities (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bgp_large_community.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Large Communities Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-large-comm.html'
        },
        {
          label: 'IETF RFC 8326 — Graceful BGP Session Shutdown (65535:0 Well-Known Community)',
          url: 'https://www.rfc-editor.org/info/rfc8326/'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 6. rt-bgp-route-reflectors-clusters
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-route-reflectors-clusters',
      title: 'Route Reflector Scale, ORIGINATOR_ID, CLUSTER_LIST, Suboptimal Hot-Potato & Diverse-Path',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate N*(N-1)/2 iBGP full-mesh limits with RFC 4456 Route Reflectors, prevent reflection loops with ORIGINATOR_ID and CLUSTER_LIST, align shared vs distinct cluster-id topologies, and solve RR path-hiding and suboptimal hot-potato routing.',
      tags: ['IOS-XE 17.15', 'Route Reflector', 'RFC 4456', 'CLUSTER_LIST', 'ORIGINATOR_ID', 'ORR', 'Diverse-Path'],
      overview:
        'Route Reflectors (RFC 4456) replace `N*(N-1)/2` iBGP full meshes with hub-and-spoke reflection, reducing 100 routers from 4,950 peerings down to 200 sessions to redundant RRs. Yet poorly engineered RRs introduce two subtle architectural failures: split-cluster loops if `cluster-id` values collide or clients bypass RRs asymmetrically, and suboptimal routing / path-hiding because a centralized RR evaluates Step 9 (IGP metric) from *its own* viewpoint and reflects only ONE winning path to all clients.',
      keyConcepts: [
        {
          term: 'RFC 4456 Reflection Matrix (Client vs Non-Client Rules)',
          detail:
            '1) From an **eBGP** peer -> reflect to ALL clients and non-clients; 2) From a **Route Reflector Client** -> reflect to ALL other clients, non-clients, and eBGP peers; 3) From a **Non-Client iBGP** peer -> reflect ONLY to **clients** and eBGP peers (NEVER to other non-clients, preserving standard iBGP split-horizon across the non-client core).'
        },
        {
          term: '`ORIGINATOR_ID` & `CLUSTER_LIST` Loop Prevention',
          detail:
            'Because RR breaks standard iBGP split-horizon, RFC 4456 adds two non-transitive attributes: `ORIGINATOR_ID` (set by the first RR to the originating iBGP speaker’s BGP RID; any speaker seeing its own RID rejects the route) and `CLUSTER_LIST` (each RR prepends its 4-byte `bgp cluster-id`; any RR seeing its own `cluster-id` in `CLUSTER_LIST` drops the UPDATE).'
        },
        {
          term: 'Shared `cluster-id` (PoP Pair) vs Distinct `cluster-id` (Hierarchical/Multi-PoP)',
          detail:
            'Inside ONE PoP, configuring the **same** `bgp cluster-id` on RR-1 and RR-2 stops RR-1 from storing redundant reflections from RR-2 (saving RIB memory on 1M-route cores)—PROVIDED RR-1 and RR-2 peer with the exact same clients. If RR-1 loses a client link while RR-2 keeps it, shared `cluster-id` causes RR-1 to drop RR-2’s reflected route! If client meshes differ or RRs sit in separate regions, assign **unique** `cluster-id`s (default = Router-ID) and link RRs cleanly.'
        },
        {
          term: 'RR Path-Hiding & Suboptimal Hot-Potato Skew',
          detail:
            'Suppose West-Edge and East-Edge both advertise `0.0.0.0/0` into an East-hosted RR. The RR runs Step 9 (IGP metric) from **East-RR**, picks East-Edge, and reflects ONLY East-Edge’s path to West-Client—forcing West-Client traffic to hairpin across the continent to East-Edge instead of exiting West-Edge locally!'
        },
        {
          term: 'Remedies: `bgp best-external`, `diverse-path`, `ORR` & `Add-Path`',
          detail:
            '1) **Optimal Route Reflection (`bgp optimal-route-reflection` / ORR)** lets the RR calculate IGP SPF from the *client’s* IGP perspective; 2) **Diverse-Path (`bgp additional-paths` / shadow RR)** or **Add-Path (RFC 7911)** delivers both primary and backup paths to clients; 3) **`bgp best-external`** forces a backup edge router to advertise its local eBGP path to the RR even when it prefers the primary exit via iBGP.'
        }
      ],
      architectureDetails: [
        'Architecture: Deploy redundant out-of-path Route Reflectors (`RR1`, `RR2`) with dedicated control-plane VMs/routers (or Catalyst 8500/CSR/XRV9k), keep them OUT of the transit forwarding path, NEVER set `next-hop-self` on them, and use `bgp best-external` + Add-Path or ORR where regional hot-potato symmetry matters.',
        'Interview Explanation: Explain why two RRs inside the same PoP sharing `bgp cluster-id 10.0.0.1` MUST peer directly with every client AND maintain a direct iBGP session (or shared visibility): if a client loses its BGP session to RR-1 while staying up to RR-2, RR-1 will reject RR-2’s reflection of that client’s routes because `10.0.0.1` matches RR-1’s own `cluster-id`—creating a partial blackhole for any client connected only to RR-1!',
        'Preconditions & Platform Limits: Dedicated Route Reflectors holding full Internet tables (`~1M IPv4 + 210k IPv6`) require generous control-plane DRAM (`8–16 GB+` on Catalyst 8500/ASR1K/vRR) and `table-map` or `no bgp route-install` (Selective RIB Download / control-plane-only RR) if running on hardware switches like Catalyst 9500 where UADP FIB TCAM cannot hold full DFZ routes.',
        'Operational Risk Warning: Configuring `neighbor <client> next-hop-self all` or altering `AS_PATH`/`LOCAL_PREF` inconsistently between RR-1 and RR-2 causes persistent oscillation or drags gigabits of transit traffic onto control-plane RRs. Remember Step 12 (`CLUSTER_LIST` length) also acts as a tie-breaker—unequal RR hierarchy depths can skew path selection unintentionally.',
        'Deterministic Rollback: Keep pre-change RR cluster/peer configs backed up. To recover from shared `cluster-id` partitioning or unintended next-hop rewrites without dropping client meshes, assign unique `bgp cluster-id`s or remove `next-hop-self` followed by `clear ip bgp * soft out`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Route Reflector With Cluster-ID, Best-External & Diverse-Path Protection',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8500 / ASR1K / Virtual RR)',
          code: `! === 1. Route Reflector (RR1) Configuration ===
router bgp 65100
 bgp router-id 10.255.0.101
 bgp log-neighbor-changes
 ! Distinct cluster-id avoids partial-client partition blackhole (or match RR2 if identical mesh)
 bgp cluster-id 10.255.0.101
 !
 ! Non-client peer to RR2 (must stay non-client; never reflect non-client to non-client)
 neighbor 10.255.0.102 remote-as 65100
 neighbor 10.255.0.102 update-source Loopback0
 !
 ! Peer group / template for RR Clients (NEVER set next-hop-self on RR!)
 template peer-policy TP_RR_CLIENT
  route-reflector-client
  send-community both
  additional-paths send receive
  advertise additional-paths best 2
 exit-peer-policy
 !
 neighbor 10.255.0.1 remote-as 65100
 neighbor 10.255.0.1 update-source Loopback0
 !
 address-family ipv4 unicast
  bgp additional-paths select best 2
  neighbor 10.255.0.102 activate
  neighbor 10.255.0.102 send-community both
  neighbor 10.255.0.1 activate
  neighbor 10.255.0.1 inherit peer-policy TP_RR_CLIENT
 exit-address-family
!
! === 2. Edge Client (EDGE-2) Advertising Backup External Path via best-external ===
! router bgp 65100
!  address-family ipv4 unicast
!   bgp best-external`
        },
        {
          title: 'Inspecting ORIGINATOR_ID, CLUSTER_LIST & Simulated IOS-XE Reflection Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast 198.51.100.0/24
show bgp ipv4 unicast update-group
show bgp ipv4 unicast neighbors 10.255.0.1 | include Route-Reflector|Additional|Cluster
!
! === Simulated IOS-XE CLI Output (offline model) ===
! EDGE-CLIENT3# show bgp ipv4 unicast 198.51.100.0/24
! BGP routing table entry for 198.51.100.0/24, version 9912
! Paths: (2 available, best #1, table default)
!   64512
!     10.255.0.1 (metric 10) from 10.255.0.101 (10.255.0.101)
!       Origin IGP, localpref 200, valid, internal, best
!       Originator: 10.255.0.1, Cluster list: 10.255.0.101
!       rx pathid: 1, tx pathid: 0x0
!   64520
!     10.255.0.2 (metric 15) from 10.255.0.101 (10.255.0.101)
!       Origin IGP, localpref 150, valid, internal, backup/repair
!       Originator: 10.255.0.2, Cluster list: 10.255.0.101
!       rx pathid: 2, tx pathid: 0`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` on `EDGE-CLIENT3` verifies RR `10.255.0.101` preserved original edge next-hops (`10.255.0.1` and `10.255.0.2`) without rewriting `next-hop-self`, stamped `Originator:` and `Cluster list: 10.255.0.101`, and delivered BOTH primary (`pathid: 1`) and backup (`pathid: 2`) paths cleanly via Add-Path.',
      comparisonTable: {
        title: 'Solving Route Reflector Path-Hiding & Hot-Potato Skew',
        headers: ['Solution', 'Mechanism', 'Pros', 'Limitation / Requirement'],
        rows: [
          ['Shared `cluster-id`', 'Both PoP RRs use same `cluster-id`', 'Drops duplicate RR reflections (saves RAM)', 'Requires identical client connectivity on both RRs'],
          ['`bgp best-external`', 'Edge advertises local eBGP even if iBGP wins', 'Prevents backup edge hiding its ISP route', 'Needs Add-Path or distinct RD at RR to propagate'],
          ['Add-Path (RFC 7911)', '4-byte Path-ID per NLRI on RR->client', 'Clients see primary + backup exits directly', 'Capability change resets sessions; both sides need support'],
          ['Diverse-Path Shadow RR', 'Second RR selects 2nd-best path only', 'Works on legacy clients lacking Add-Path', 'Doubles RR reflection sessions; only 2 paths max']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After a client `R4` loses its session to `RR-1` (staying connected to `RR-2`), other clients peering ONLY with `RR-1` lose reachability to `R4` prefixes even though `RR-1 <-> RR-2` is Established',
          causes: [
            '`RR-1` and `RR-2` share the same `bgp cluster-id`, so `RR-1` rejects `RR-2`’s reflected UPDATEs for `R4` because `CLUSTER_LIST` contains `RR-1`’s own cluster ID.'
          ],
          resolution: [
            'Either ensure every client maintains healthy redundant sessions to BOTH `RR-1` and `RR-2` (`RR-1` link fault repair) OR configure unique `bgp cluster-id` values on `RR-1` and `RR-2` (default RID) when partial meshes exist.'
          ]
        },
        {
          symptom:
            'West-Coast branch traffic routes across the WAN to East-Coast ISP exit even though West-Coast Edge has an identical local ISP exit',
          causes: [
            'Centralized East-Coast RR evaluated Step 9 (IGP metric) from its East location, picked East-Edge as best, and suppressed West-Edge’s exit from reflection.'
          ],
          resolution: [
            'Deploy `Add-Path` (`advertise additional-paths all` / `best 2`) on the RR so West-Client receives both East and West paths and evaluates Step 9 locally, or deploy regional RRs / Optimal Route Reflection (ORR).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Under RFC 4456, why does a Route Reflector never reflect routes learned from one non-client iBGP peer to another non-client iBGP peer?',
          a: 'Non-client peers represent the traditional full-mesh core (including inter-RR sessions). Reflecting non-client to non-client would break iBGP split-horizon across the core without guaranteeing client-only tree ordering—instead, non-clients must form a full mesh (or peer via a higher-tier RR) while non-client routes reflect strictly down to clients.',
          difficulty: 'Senior'
        },
        {
          q: 'What exact failure happens when two RRs share the same `bgp cluster-id` and one client loses its TCP session to RR-1 while remaining connected to RR-2?',
          a: 'RR-2 reflects the client’s routes to RR-1 carrying the shared `cluster-id` in `CLUSTER_LIST`. RR-1 sees its own `cluster-id` and drops those updates per loop prevention! Any node peering exclusively with RR-1—or RR-1 itself—loses reachability to that client until unique `cluster-id`s or full dual-homing is restored.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `ORIGINATOR_ID` prevent a routing loop if a Route Reflector client mistakenly establishes a direct iBGP session with another client and loops a route?',
          a: 'The first RR sets `ORIGINATOR_ID` to the BGP Router-ID of the internal speaker that originated the route into the AS. If that reflected route ever circles back to the original speaker, it detects its own RID in `ORIGINATOR_ID` and immediately discards the UPDATE.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does `bgp best-external` alone fail to fix backup-path hiding behind a single-path Route Reflector?',
          a: '`bgp best-external` forces the backup edge router (`EDGE-2`) to send its eBGP path up to the RR even when `EDGE-2` prefers `EDGE-1` via iBGP. However, by default the RR still selects only ONE best path (`EDGE-1`) and suppresses `EDGE-2` toward clients—unless you combine `best-external` with `Add-Path`, `Diverse-Path`, or unique VPNv4 Route Distinguishers.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Shared vs Unique Cluster-ID Partitioning & Add-Path Behind RR',
        objectives: [
          'Observe `CLUSTER_LIST` drop behavior when shared `cluster-id` RRs suffer an asymmetric client outage.',
          'Configure `bgp best-external` + `Add-Path` so clients learn both primary and backup ASBR exits.'
        ],
        steps: [
          'Configure `RR1` and `RR2` with identical `bgp cluster-id 10.255.0.250` and client `C1`; shut `C1<->RR1` while keeping `C1<->RR2` up and verify `C1` routes vanish from `RR1`.',
          'Remove shared `cluster-id` (revert to unique RIDs) and confirm `RR1` immediately accepts `C1` routes via `RR2` with `CLUSTER_LIST` length 2.',
          'Enable `bgp best-external` on backup `EDGE2` and `additional-paths` on `RR1`; verify client sees both exits.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Route Reflector Multiple Cluster IDs',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-multicluster-id.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Diverse Path (Shadow RR) Using Best-External',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg_diverse_path.html'
        },
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — BGP Next-Hop Unchanged (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/bgp_next_hop_unchanged.html'
        },
        {
          label: 'IETF RFC 4456 — BGP Route Reflection',
          url: 'https://www.rfc-editor.org/info/rfc4456/'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 7. rt-bgp-multipath-addpath-pic
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-multipath-addpath-pic',
      title: 'BGP maximum-paths (iBGP/eBGP/eiBGP), Add-Path (RFC 7911) & BGP PIC Edge/Core Fast Convergence',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master strict BGP ECMP multipath tie-requirements (and as-path multipath-relax), eiBGP multipath caveats, RFC 7911 Add-Path multi-path signaling, and Prefix Independent Convergence (PIC) Core vs Edge O(1) FIB repair.',
      tags: ['IOS-XE 17.15', 'BGP Multipath', 'eiBGP', 'Add-Path', 'RFC 7911', 'BGP PIC Edge', 'BGP PIC Core'],
      overview:
        'By default BGP installs only a single best path into the RIB and FIB, wasting redundant WAN capacity and forcing linear O(N) FIB updates during link failures—which can stretch convergence across 500,000+ routes into tens of seconds. Unlocking true active-active forwarding via `maximum-paths`, relaxing AS-Path matching carefully across dual-ISP peers, delivering backup paths with RFC 7911 Add-Path, and pre-computing hierarchical CEF/QFP/UADP pointers with BGP PIC Core/Edge transforms BGP into a sub-second forwarding plane.',
      keyConcepts: [
        {
          term: 'Strict Multipath Eligibility (Steps 1–9 Must Tie + `multipath-relax`)',
          detail:
            'For IOS-XE to install `m` paths (`maximum-paths 4` for eBGP, `maximum-paths ibgp 4` for iBGP, `maximum-paths eibgp 4` across both), ALL attributes up through Step 9 must match identically: `Weight`, `LOCAL_PREF`, `AIGP`, `AS_PATH` length AND exact AS sequence (unless `bgp bestpath as-path multipath-relax` permits equal-length *different* AS sequences!), `Origin`, `MED`, and `IGP metric` to `NEXT_HOP`!'
        },
        {
          term: 'eBGP vs iBGP vs eiBGP Multipath (`maximum-paths eibgp`)',
          detail:
            'Standard `maximum-paths` balances only eBGP paths; `maximum-paths ibgp` balances only iBGP paths; `maximum-paths eibgp` (in VRF or non-VRF with `bgp bestpath igp-metric ignore` / MPLS) lets an ASBR balance across its local eBGP exit AND an iBGP backup exit simultaneously. CAUTION: Ensure the iBGP peer does not also enable `eibgp` pointing back to you—or a forwarding ping-pong loop occurs!'
        },
        {
          term: 'Add-Path (RFC 7911) vs Unique RD Per-PE',
          detail:
            'In non-MPLS IPv4 or shared-RD VPNv4 topologies behind a Route Reflector, only one path propagates. Add-Path appends a 4-byte Path-ID per NLRI (`additional-paths send receive`, `advertise additional-paths all` or `best 2`) so edge routers receive multiple distinct paths (same or different next-hops) for multipath or PIC backup.'
        },
        {
          term: 'BGP PIC Core vs BGP PIC Edge (O(1) Hierarchical FIB Repair)',
          detail:
            'Standard FIB flattens prefixes directly to physical adjacencies—so if an IGP path or eBGP next-hop dies, IOSd/CEF must walk 900k prefixes sequentially (`O(N)`). **PIC Core** inserts an indirection layer between BGP prefixes and the IGP recursive next-hop (IGP repair updates 1 pointer for all 900k prefixes). **PIC Edge** (`bgp additional-paths install`) pre-programs BOTH a primary path and a pre-computed `repair` backup next-hop in CEF/QFP/UADP hardware so an eBGP failure flips traffic in sub-second `O(1)` time without waiting for BGP control-plane convergence!'
        },
        {
          term: 'CEF Polarization & Platform Hardware Support (`Cat9K` vs `Cat8K/ASR1K`)',
          detail:
            'Multipath still hashes per-flow (`L3/L4` CEF polarization must be verified with `show ip cef <prefix>`). Note hardware boundaries: Catalyst 8300/8500 (`QFP`) and ASR1K/Catalyst 9500X (`Q200`) implement hierarchical PIC Edge pointers cleanly in hardware, whereas entry Catalyst 9200/9300 closets hold constrained FIB/adjacency entries—never deploy full-table PIC Edge on branch access switches.'
        }
      ],
      architectureDetails: [
        'Architecture: Pair `bgp additional-paths select backup` + `bgp additional-paths install` (PIC Edge) + `ip cef load-sharing algorithm universal` across WAN edge routers (Cat8K/ASR1K) and aggregation cores (Cat9500/C9600), fed by Add-Path-enabled Route Reflectors.',
        'Interview Explanation: Differentiate PIC Core vs PIC Edge crisply: PIC Core fixes **internal IGP transit** failures (the BGP `NEXT_HOP` IP stays reachable via an alternate IGP link/LFA), whereas PIC Edge fixes **external eBGP edge** failures (the primary ASBR or ISP next-hop itself dies, requiring immediate failover to an alternate BGP `NEXT_HOP` pre-installed as a repair path in FIB).',
        'Preconditions & Platform Limits: Enabling `capability additional-paths` (`send`/`receive`) resets active BGP neighbor sessions during capability negotiation—schedule a maintenance window! Verify `maximum-paths` counts match actual ECMP hardware group limits (e.g., `8–16` ECMP paths depending on UADP/Q200/QFP generation) and verify equal IGP costs (`metric`) to next-hops if expecting iBGP multipath.',
        'Operational Risk Warning: Enabling `bgp bestpath as-path multipath-relax` across two completely different ISPs without verifying identical latency/MTU/NAT behavior breaks stateful flows or causes extreme TCP jitter across asymmetric paths. Likewise, `maximum-paths eibgp` on two symmetrical border routers peering via iBGP without careful asymmetric-loop guards can ping-pong traffic between them.',
        'Deterministic Rollback: Capture `show ip route <prefix>`, `show ip cef <prefix> internal`, and `show bgp ipv4 unicast summary` prior to change. Remove `bgp additional-paths install` or reduce `maximum-paths 1` to revert forwarding behavior immediately; removing `additional-paths send receive` resets the negotiated RR capability.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE BGP Multipath (multipath-relax), Add-Path & PIC Edge Configuration',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / ASR1K / C9500)',
          code: `router bgp 65100
 bgp log-neighbor-changes
 ! Allow ECMP across two ISPs of equal AS-Path length but different ASNs
 bgp bestpath as-path multipath-relax
 !
 address-family ipv4 unicast
  ! Enable eBGP + iBGP ECMP up to 4 paths
  maximum-paths 4
  maximum-paths ibgp 4
  !
  ! BGP PIC Edge: select & install pre-computed backup repair path in CEF/QFP
  bgp additional-paths select backup
  bgp additional-paths install
  !
  ! Negotiate Add-Path with Route Reflector
  neighbor 10.255.0.101 remote-as 65100
  neighbor 10.255.0.101 update-source Loopback0
  neighbor 10.255.0.101 additional-paths send receive
  neighbor 10.255.0.101 advertise additional-paths backup
 exit-address-family`
        },
        {
          title: 'CEF Repair-Path & Multipath Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip route 198.51.100.0
show ip cef 198.51.100.0/24 internal
show bgp ipv4 unicast 198.51.100.0/24 multipath
!
! === Simulated IOS-XE CLI Output (offline model) ===
! WAN-EDGE1# show ip cef 198.51.100.0/24 internal
! 198.51.100.0/24, epoch 2, flags [rib defined all labels]
!   recursive via 10.255.0.11
!     nexthop 10.10.1.2 TenGigabitEthernet0/0/0 (primary)
!   recursive via 10.255.0.12, repair
!     nexthop 10.10.2.2 TenGigabitEthernet0/0/1 (backup/repair)`
        }
      ],
      expected:
        'Simulated evidence: `show ip cef 198.51.100.0/24 internal` confirms hierarchical PIC Edge programming—both `primary` (`10.255.0.11`) and pre-staged `repair` (`10.255.0.12`) recursive paths sit inside CEF so an `EDGE-1` / primary ISP failure switches hardware forwarding without awaiting BGP table walks.',
      comparisonTable: {
        title: 'BGP Multipath, Add-Path & PIC Mechanisms Compared',
        headers: ['Technology', 'Forwarding Behavior', 'Scale / Speed Impact', 'Key Prerequisite / Caveat'],
        rows: [
          ['`maximum-paths` (eBGP/iBGP)', 'Active-active ECMP in RIB/FIB', 'Utilizes parallel WAN circuits', 'Attributes Steps 1–9 must tie cleanly'],
          ['`as-path multipath-relax`', 'ECMP across equal-length distinct ASNs', 'Enables dual-ISP load sharing', 'Watch latency asymmetry across ISPs'],
          ['Add-Path (RFC 7911)', 'Control-plane delivery of >1 path', 'Eliminates RR backup path-hiding', 'Capability negotiation bounces session'],
          ['BGP PIC Core / Edge', 'Hierarchical repair pointer in CEF', 'O(1) sub-second repair across 900k prefixes', 'PIC Edge needs backup path in Loc-RIB']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Configured `maximum-paths 4` and `maximum-paths ibgp 4`, yet `show ip route` installs only ONE path even though `show bgp` displays two valid exits with identical LP and AS-Path length',
          causes: [
            'The two paths differ in **exact ASNs** along the `AS_PATH` (`64512 64599` vs `64520 64599`) without `bgp bestpath as-path multipath-relax`, OR their IGP metrics to the two BGP `NEXT_HOP`s (`10.255.0.1` metric 10 vs `10.255.0.2` metric 20) differ at Step 9.'
          ],
          resolution: [
            'Inspect `show bgp ipv4 unicast <prefix>` side-by-side across Steps 1–9.',
            'Add `bgp bestpath as-path multipath-relax` for multi-provider ECMP, or equalize OSPF/IS-IS link metrics if Step 9 differs on iBGP multipath.'
          ]
        },
        {
          symptom:
            'Configured `bgp additional-paths install` (PIC Edge), yet `show ip cef <prefix> internal` shows zero `repair` path',
          causes: [
            'Only ONE path exists in the local BGP Loc-RIB because the upstream Route Reflector has not advertised the backup path via Add-Path (or `bgp additional-paths select backup` was omitted).'
          ],
          resolution: [
            'Verify `show bgp ipv4 unicast neighbors <rr>` confirms `Additional paths Send/Receive` negotiated and verify `bgp additional-paths select backup` is configured.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can two iBGP paths with identical Weight, Local-Pref, AS-Path, Origin, and MED still refuse to install as ECMP when `maximum-paths ibgp 4` is configured?',
          a: 'BGP multipath still enforces Step 9 (IGP metric to `NEXT_HOP`) unless `bgp bestpath igp-metric ignore` is configured. If the IGP cost to Border-1 is `10` and Border-2 is `20`, Step 9 breaks the tie and prevents iBGP ECMP.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is `maximum-paths eibgp 4` dangerous outside MPLS VPN PEs if enabled asymmetrically or without understanding forwarding loops?',
          a: 'With `eibgp` multipath, a border router forwards half its traffic out its local eBGP peer and the other half across iBGP to a sibling border router. If the sibling border router ALSO enables `eibgp` without MPLS labels separating the hops, packets sent across iBGP can hash right back to the first border router—creating an immediate forwarding loop!',
          difficulty: 'Principal'
        },
        {
          q: 'Explain how BGP PIC Edge achieves O(1) sub-second failover across 950,000 Internet routes when a primary ISP next-hop disappears.',
          a: 'Instead of keeping 950,000 flat FIB entries that IOSd must rewrite one-by-one when a primary peer fails, PIC Edge constructs a two-level hierarchical FIB pointing all 950k prefixes to a shared Path-List containing `{Primary_NH, Backup/Repair_NH}`. When BFD or link-down invalidates `Primary_NH`, CEF/QFP updates ONE Path-List pointer in hardware, immediately shifting all 950k prefixes onto `Repair_NH`.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if you enable `bgp bestpath as-path multipath-relax` when receiving the same prefix from ISP-A (`AS 174 3356`) and ISP-B (`AS 701 3356`) with identical `MED`?',
          a: 'Even though `AS_PATH` contents differ (`174` vs `701`), `multipath-relax` evaluates only `AS_PATH` length (`2 == 2`), allowing IOS-XE to install both ISP-A and ISP-B as ECMP active paths in the RIB/FIB provided Steps 1–4 and 6–9 also match.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Equal-Length Dual-ISP Multipath & Verify Hierarchical PIC Repair Path',
        objectives: [
          'Prove why `multipath-relax` is required for different-ISP ECMP.',
          'Validate pre-staged `repair` path inside `show ip cef ... internal` via Add-Path + PIC Edge.'
        ],
        steps: [
          'Peer `R1` to `ISP-A (AS 64512)` and `ISP-B (AS 64520)` both advertising `203.0.113.0/24` (`length 2`) with `maximum-paths 2`; observe single best path.',
          'Enable `bgp bestpath as-path multipath-relax` and confirm `show ip route 203.0.113.0` installs BOTH paths.',
          'Enable `bgp additional-paths select backup` and `bgp additional-paths install` on a client behind an Add-Path RR; verify `repair` next-hop appears in `show ip cef 203.0.113.0/24 internal`.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Multipath and PIC Edge Configuration',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Additional Paths (Add-Path)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-additional-paths.html'
        },
        {
          label: 'Cisco Catalyst 9500 MPLS Configuration Guide — eiBGP Multipath (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/configuring_eibgp___multipath.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — eiBGP Multipath for Non-VRF Interfaces',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-eibgp-multipath-for-nonvrf-interfaces.html'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 8. rt-bgp-policy-orf-soft-reconfig
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-policy-orf-soft-reconfig',
      title: 'Route-Maps (continue, match), Prefix-Lists, AS-Path Regex, soft-reconfiguration & Prefix ORF',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Build deterministic modular BGP policies with route-map continue chaining, AND/OR match logic, ge/le prefix-list bounds, AS-Path regex anchors, Route Refresh vs DRAM-heavy soft-reconfiguration inbound, and Prefix Outbound Route Filtering (ORF).',
      tags: ['IOS-XE 17.15', 'route-map', 'continue', 'prefix-list', 'AS-Path Regex', 'Route Refresh', 'ORF'],
      overview:
        'Enterprise BGP outages regularly stem from three policy mistakes: misunderstanding `match` AND/OR evaluation inside `route-map` clauses, omitting explicit `permit`/`deny` fallback sequences, or leaving `soft-reconfiguration inbound` enabled on full-table routers—which silently doubles `Adj-RIB-In` DRAM consumption even though modern IOS-XE negotiates Route Refresh (RFC 2918 / RFC 7313) automatically. Pairing modular `continue` policies with Prefix Outbound Route Filtering (ORF) keeps WAN control planes lean, readable, and safe.',
      keyConcepts: [
        {
          term: 'Route-Map Evaluation: Vertical AND vs Horizontal OR & `continue <seq>`',
          detail:
            'Within one `route-map` sequence: multiple criteria on the **same line** (`match community C1 C2`) behave as logical **OR**, whereas separate `match` lines (`match ip address prefix-list P1` + `match as-path 10`) behave as logical **AND**! Normally a matching `permit` exits immediately; adding `continue [next-seq]` executes the `set` actions and continues evaluation to build modular multi-stage pipelines (e.g., tag communities in seq 10, adjust LP in seq 20, accept in seq 100).'
        },
        {
          term: '`ip prefix-list` Bounds (`ge` / `le`) vs `as-path access-list` Regex',
          detail:
            '`ip prefix-list PL seq 10 permit 10.0.0.0/8 le 24` permits any subnet inside `10.0.0.0/8` with mask `/8` through `/24` (always enforce `network_mask <= ge <= le`). In `ip as-path access-list`, `_` matches start, end, space, or parenthesis boundaries (`^$` = locally originated routes ONLY; `^64512_` = learned directly from neighbor `64512`; `_64599$` = originated by `64599`).'
        },
        {
          term: 'Route Refresh (RFC 2918/7313) vs `soft-reconfiguration inbound` DRAM Cost',
          detail:
            'Every IOS-XE router negotiates BGP `Route Refresh` (`RFC 2918`) and `Enhanced Route Refresh` (`BoRR`/`EoRR`, `RFC 7313`), letting `clear ip bgp <peer> soft in` re-pull routes live from the peer with ZERO extra local RAM! Enabling `soft-reconfiguration inbound` forces IOS-XE to keep an un-filtered copy of every received prefix in DRAM (`Adj-RIB-In`), risking out-of-memory reloads on full Internet tables (`~950k+` routes) just to run `show bgp ... received-routes`.'
        },
        {
          term: 'Prefix Outbound Route Filtering (ORF, RFC 5291/5292)',
          detail:
            'Instead of having an upstream hub/ISP transmit 950,000 prefixes across a constrained WAN link only for your router to discard 949,900 of them inbound, `neighbor <peer> capability orf prefix-list both` pushes your inbound `ip prefix-list` up to the peer so the peer filters routes **before sending** UPDATEs!'
        },
        {
          term: 'Policy Ordering & Implicit `deny` Discipline',
          detail:
            'Every `ip prefix-list`, `ip as-path access-list`, and `route-map` terminates in an implicit `deny all`. When editing an inbound filter, verify whether an explicit catch-all `permit 100` (for `route-map` with `prefix-list`) or `deny` bogons + `permit 0.0.0.0/0 le 24` exists before applying it to a live neighbor.'
        }
      ],
      architectureDetails: [
        'Architecture: Use `ip prefix-list` + `route-map` (`continue` where modular tagging applies), rely on native `Route Refresh` (`RFC 2918/7313`) instead of `soft-reconfiguration inbound` on large-scale peers, and negotiate Prefix ORF on constrained hub-to-spoke or selective ISP circuits.',
        'Interview Explanation: Explain why an ISP engineer never leaves `soft-reconfiguration inbound` enabled across 20 full-table peers on a 4 GB router: storing 20 unfiltered 950k-prefix tables in IOSd DRAM wastes gigabytes of RAM just to support `received-routes`, whereas `Route Refresh` (`clear ip bgp <peer> soft in`) uses zero steady-state RAM and `BMP` handles pre-policy visibility out-of-band.',
        'Preconditions & Platform Limits: Before enabling `capability orf prefix-list` on a production session, verify peer support and expect a **BGP session reset** (capability negotiation triggers `NOTIFICATION`/re-open). Do not attach a `route-map` containing `set` + `continue` on older IOS releases without testing—`continue` works inbound and outbound in IOS-XE 17.x (`continue` outbound requires matching IOS-XE feature support). On Catalyst 9200/9300 closets, keep `soft-reconfiguration inbound` disabled strictly to protect limited control-plane DRAM.',
        'Operational Risk Warning: Executing `clear ip bgp *` (a **hard** reset!) instead of `clear ip bgp * soft in` tears down every BGP TCP session across the router, triggering global reconvergence and customer outages. Equally dangerous: forgetting `^$` in outbound eBGP `as-path` filtering if a prefix-list accidentally widens, turning your enterprise into an Internet transit AS.',
        'Deterministic Rollback: Validate `route-map` edits with `show route-map` before attaching them to a neighbor. If a new inbound `route-map` drops expected prefixes, remove/revert the sequence immediately and run `clear ip bgp <peer> soft in` (NOT hard clear!) to restore routes in seconds without dropping established TCP state.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Modular Route-Map (`continue`), AS-Path Regex, Route Refresh & Prefix ORF',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / C9500)',
          code: `ip prefix-list PL_WANTED_PARTNER seq 10 permit 198.51.100.0/24
ip prefix-list PL_WANTED_PARTNER seq 20 permit 203.0.113.0/24 le 25
!
ip as-path access-list 10 permit ^$
ip as-path access-list 20 permit ^64512_[0-9]+$
!
! Modular inbound route-map using continue (Seq 10 tags, Seq 20 sets LP, Seq 30 permits)
route-map RM_MODULAR_IN permit 10
 match as-path 20
 set community 65100:64512 additive
 continue 20
!
route-map RM_MODULAR_IN permit 20
 match ip address prefix-list PL_WANTED_PARTNER
 set local-preference 220
!
! Strict anti-transit outbound filter (own originated prefixes ONLY via ^$)
route-map RM_STRICT_OUT permit 10
 match ip address prefix-list PL_OUR_PI
 match as-path 10
!
router bgp 65100
 address-family ipv4 unicast
  ! Negotiate ORF so ISP only sends PL_WANTED_PARTNER prefixes
  neighbor 192.0.2.1 remote-as 64512
  neighbor 192.0.2.1 capability orf prefix-list send
  neighbor 192.0.2.1 prefix-list PL_WANTED_PARTNER in
  ! Apply modular policy on second peer without DRAM-heavy soft-reconfiguration
  neighbor 192.0.2.5 remote-as 64512
  neighbor 192.0.2.5 route-map RM_MODULAR_IN in
  neighbor 192.0.2.5 route-map RM_STRICT_OUT out`
        },
        {
          title: 'Route-Refresh, ORF Table Inspection & Simulated IOS-XE Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast neighbors 192.0.2.1 received prefix-filter
show bgp ipv4 unicast neighbors 192.0.2.1 | include Route refresh|ORF
show route-map RM_MODULAR_IN
! Soft-reset safely (NEVER run hard 'clear ip bgp *' in production!):
! clear ip bgp 192.0.2.5 soft in
!
! === Simulated IOS-XE CLI Output (offline model) ===
! EDGE-RTR1# show bgp ipv4 unicast neighbors 192.0.2.1 | include Route refresh|ORF
!   Route refresh: advertised and received(old & new)
!   Outbound Route Filter (ORF) type (128) Prefix-list:
!     Send-mode: advertised, received
!     Receive-mode: not advertised, not received
!
! EDGE-RTR1# show route-map RM_MODULAR_IN
! route-map RM_MODULAR_IN, permit, sequence 10
!   Match clauses: as-path (as-path filter): 20
!   Set clauses: community 65100:64512 additive
!   Continue to sequence: 20
!   Policy routing matches: 148 packets`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 192.0.2.1` verifies both `Route refresh (old & new)` and `Outbound Route Filter (ORF) Prefix-list Send-mode: advertised, received`, while `show route-map RM_MODULAR_IN` confirms `sequence 10` executed `set community ... additive` and continued into `sequence 20`.',
      comparisonTable: {
        title: 'BGP Policy Refresh & Filtering Mechanisms Compared',
        headers: ['Mechanism', 'DRAM Impact', 'Session Reset?', 'Operational Role'],
        rows: [
          ['`Route Refresh` (`RFC 2918/7313`)', 'Zero extra RAM', 'No (`soft in` non-disruptive)', 'Standard on-demand policy re-evaluation'],
          ['`soft-reconfiguration inbound`', '2x `Adj-RIB-In` RAM per peer', 'No', 'Only for `received-routes` on legacy peers'],
          ['`Prefix ORF` (`RFC 5291/5292`)', 'Reduces local/wire load', 'Yes (capability change)', 'Push `prefix-list` up to sender before transit'],
          ['`route-map continue`', 'Minimal CPU', 'No (`soft in` applies)', 'Modular multi-clause tag/LP policy chaining']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Running `show bgp ipv4 unicast neighbors 192.0.2.5 received-routes` returns `% Inbound soft reconfiguration not enabled on 192.0.2.5` while engineering expects to audit filtered prefixes',
          causes: [
            'Modern IOS-XE negotiates Route Refresh by default and disables `soft-reconfiguration inbound` to avoid storing unfiltered `Adj-RIB-In` tables in DRAM.'
          ],
          resolution: [
            'Do NOT blindly turn on `soft-reconfiguration inbound` on full-table routers! Instead use `BMP` (`bmp server`) for pre-policy visibility, test the `prefix-list`/`route-map` logic in a staging policy check, or enable `soft-reconfiguration inbound` only on small-table (`<5k` prefix) partner peers.'
          ]
        },
        {
          symptom:
            'Route-map `seq 10` sets a community (`match as-path 20 -> set community 65100:64512`), yet `seq 20` (`set local-preference 220`) never executes for matching routes',
          causes: [
            'Without the `continue` keyword inside `permit 10`, IOS-XE exits the `route-map` immediately upon the first matching `permit` stanza.'
          ],
          resolution: [
            'Add `continue 20` inside `route-map RM_MODULAR_IN permit 10` and execute `clear ip bgp <peer> soft in`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Cisco recommend relying on BGP Route Refresh (RFC 2918 / RFC 7313) rather than enabling `soft-reconfiguration inbound` on full-table Internet peers?',
          a: '`soft-reconfiguration inbound` retains an unfiltered duplicate copy of every received prefix inside IOSd DRAM (`Adj-RIB-In`). Across multiple 950k-route DFZ peers, that wastes gigabytes of control-plane memory and risks OOM crashes—whereas `Route Refresh` asks the peer to re-transmit its `Adj-RIB-Out` on demand with zero steady-state memory penalty.',
          difficulty: 'Senior'
        },
        {
          q: 'What does `Enhanced Route Refresh` (RFC 7313) improve over original RFC 2918 Route Refresh during large policy changes?',
          a: 'Original Route Refresh gave no start/end delimiters, so stale prefixes withdrawn by a new inbound policy could linger until a full table refresh finished or get confused with newly arrived updates. Enhanced Route Refresh frames the dump with `BoRR` (Begin-of-Route-Refresh) and `EoRR` (End-of-Route-Refresh) markers so stale entries are cleanly purged at `EoRR`.',
          difficulty: 'Principal'
        },
        {
          q: 'Inside one IOS-XE `route-map` sequence, what is the Boolean evaluation difference between `match community C1 C2` on one line versus two separate `match` lines?',
          a: 'Multiple objects listed on a single `match` statement (`match community C1 C2`) evaluate as logical **OR** (matches if `C1` OR `C2` is present). Separate `match` lines (`match ip address prefix-list P1` and `match as-path 10`) evaluate as logical **AND** (both must match).',
          difficulty: 'Senior'
        },
        {
          q: 'How does Prefix ORF (`capability orf prefix-list`) save bandwidth and CPU on constrained WAN or small branch routers?',
          a: 'ORF lets the receiving router push its inbound `ip prefix-list` dynamically to the upstream peer during capability negotiation. The upstream router then evaluates that filter on its **outbound** side and suppresses unwanted prefixes before they ever consume WAN bandwidth or local BGP parsing CPU.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Modular `continue` Route-Map, `AS_PATH` Regex & Prefix ORF Verification',
        objectives: [
          'Verify vertical AND / horizontal OR evaluation plus `continue` fall-through.',
          'Configure Prefix ORF and confirm filtered prefixes never cross the wire.'
        ],
        steps: [
          'Create `route-map RM_MODULAR_IN` with `seq 10` (`continue 20`) tagging `65100:64512` and `seq 20` matching `PL_WANTED_PARTNER` to raise LP to `220`.',
          'Enable `capability orf prefix-list send` on `R1` and `capability orf prefix-list receive` on `R2`; verify `show bgp ... received prefix-filter` on `R2`.',
          'Confirm `R2` stops transmitting prefixes outside `PL_WANTED_PARTNER` to `R1`, and verify `clear ip bgp ... soft in` refreshes policy without resetting TCP.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Route-Map Continue Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-route-map-continue.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Soft Reconfiguration & Route Refresh',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-soft-config.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Outbound Route Filtering (Prefix ORF)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-prefix-export.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Enhanced Route Refresh (RFC 7313)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg_enhan_route_refresh.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 9. rt-bgp-security-gtsm-ao-rpki
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-security-gtsm-ao-rpki',
      title: 'BGP Control-Plane Hardening: GTSM/TTL Security, MD5 vs TCP-AO, maximum-prefix, IRR & RPKI/ROV Limits',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Harden eBGP against off-path TCP resets and route hijacks with GTSM (RFC 5082), TCP-AO hitless key rollover (RFC 5925) vs legacy MD5, maximum-prefix thresholds, IRR prefix filtering, and RPKI Route Origin Validation (including what ROV cannot stop).',
      tags: ['IOS-XE 17.15', 'GTSM', 'TTL Security', 'TCP-AO', 'RFC 5925', 'RPKI', 'IRR', 'BGP Security'],
      overview:
        'Because BGP runs atop unencrypted TCP/179 by default, an unhardened WAN router accepts spoofed RST floods, suffers TCP MD5 session resets during password rotation, or blindly accepts fat-fingered route leaks and origin hijacks. Production IOS-XE hardening layers Generalized TTL Security Mechanism (GTSM), TCP Authentication Option (`TCP-AO`) with hitless key-chain lifetimes, strict `maximum-prefix` and `as-path` / IRR filters, and RPKI Route Origin Validation—while explicitly recognizing RPKI’s boundary against AS-Path forgery.',
      keyConcepts: [
        {
          term: 'GTSM / TTL Security (`ttl-security hops <n>`, RFC 5082)',
          detail:
            'Default `TTL=1` stops a router from forwarding your eBGP packet, yet an attacker 4 hops away can still spoof a packet arriving at your router with `TTL=1`! `neighbor <ip> ttl-security hops 1` forces BOTH peers to emit BGP TCP segments at `TTL=255` and drop any inbound segment with `TTL < (255 - 1) = 254` in hardware/CoPP—mathematically blocking off-path remote spoofing! Note: BOTH peers must configure `ttl-security`, and it is mutually exclusive with `ebgp-multihop`.'
        },
        {
          term: 'TCP MD5 (`RFC 2385`) vs TCP-AO (`RFC 5925`) Hitless Key Rotation',
          detail:
            'Legacy `neighbor <ip> password` uses weak MD5 hashes and lacks key-ID/lifetime sequencing—changing the password without micro-second simultaneous peer cutover resets the BGP session! `TCP-AO` (`neighbor <ip> ao <keychain>`, `RFC 5925`) upgrades MAC algorithms to `HMAC-SHA-1-96` / `AES-128-CMAC`, protects TCP sequence numbers/options, and enables zero-reset overlapping key rotation via `key chain` `send-lifetime` / `accept-lifetime`.'
        },
        {
          term: '`maximum-prefix` & `bgp attribute-filter` Hardening',
          detail:
            '`neighbor <ip> maximum-prefix 20000 80 restart 15` logs a warning at `80%` (`16,000` prefixes) and tears down the session if a peer leaks `20,000`+ routes, auto-retrying after 15 minutes (`warning-only` logs without dropping). Pair with `bgp attribute-filter` / `bgp maxas-limit` to quarantine malformed experimental attributes.'
        },
        {
          term: 'IRR (`bgpq4`) Filtering vs RPKI/ROV (`Valid` / `Invalid` / `NotFound`)',
          detail:
            'Internet Routing Registry (IRR) tools like `bgpq4` generate strict inbound `ip prefix-list`s for direct peers/customers from RPSL `route:`/`as-set:` objects. RPKI ROV (`bgp rpki server tcp ...`) validates cryptographically signed ROAs (`Origin-ASN`, `Prefix`, `MaxLength`): reject `Invalid` (`match rpki invalid -> deny`), accept `Valid` and `NotFound`.'
        },
        {
          term: 'What RPKI/ROV CANNOT Stop (Path Forgery & Route Leaks)',
          detail:
            'RPKI ROV inspects **ONLY** the **origin** ASN (`last ASN` in `AS_PATH`) and prefix mask `<= MaxLength`. If an attacker prepends the real victim’s ASN behind their own ASN (`AS_PATH: Attacker_AS Victim_AS`), RPKI sees `Victim_AS` as origin and marks the hijacked path **`Valid`**! Stopping path forgery requires BGPsec/ASPA or strict IRR/peer-cone prefix-lists alongside RPKI.'
        }
      ],
      architectureDetails: [
        'Architecture: Combine GTSM (`ttl-security hops 1`), `TCP-AO` key chains (where carrier-supported; else strong MD5), CoPP rate-limiting on TCP/179, IRR-generated peer prefix-lists, `maximum-prefix`, and dual redundant RPKI-RTR cache validators rejecting `RPKI Invalid`.',
        'Interview Explanation: Explain why GTSM (`ttl-security hops 1`) is far stronger than default `TTL=1`: an attacker across the Internet can easily craft a packet that reaches your WAN port with `TTL=1` left, hitting your BGP TCP stack—whereas no remote packet traversing >=2 L3 hops can ever arrive at your WAN port with `TTL >= 254`, letting line-card/CoPP discard spoofed SYN/RST attacks before TCP/IOSd ever inspects MD5 or TCP-AO.',
        'Preconditions & Platform Limits: Before enabling `ttl-security hops 1` or `ao <keychain>`, verify the remote ISP/partner router explicitly supports RFC 5082 / RFC 5925 (many older carriers still support only MD5 and `TTL=1`—enabling GTSM unilaterally immediately breaks peering!). Check Catalyst 9300/9500 vs Catalyst 8300/ASR1K `TCP-AO` feature parity across your exact IOS-XE 17.x release, and deploy >=2 diverse RPKI-RTR caches (`port 323`).',
        'Operational Risk Warning: Setting `maximum-prefix` too close to normal prefix counts (e.g., `105%` on a growing peer) without `warning-only` causes sudden unannounced session outages; conversely, rejecting `RPKI NotFound` drops large portions of valid Internet routes lacking ROAs.',
        'Deterministic Rollback: Keep pre-change `show bgp ipv4 unicast neighbors <ip>` and `key chain` configs saved. To roll back failed GTSM or TCP-AO negotiations immediately, remove `ttl-security` / `ao` on the neighbor block (restoring prior `password` if applicable) and verify TCP/179 returns to `Established`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE TCP-AO Key-Chain Rotation, GTSM TTL Security & Maximum-Prefix Policy',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / ASR1K / C9500)',
          code: `key chain BGP_AO_PEER1 tcp
 key 1
  key-id 10
  key-string 0 <AO_KEY_1_REDACTED>
  cryptographic-algorithm hmac-sha-1
  send-lifetime 00:00:00 Jan 1 2026 infinite
  accept-lifetime 00:00:00 Jan 1 2026 infinite
 ! Overlap Key 2 during hitless rotation before retiring Key 1
!
ip prefix-list PL_BOGONS_DENY seq 10 deny 10.0.0.0/8 le 32
ip prefix-list PL_BOGONS_DENY seq 20 deny 172.16.0.0/12 le 32
ip prefix-list PL_BOGONS_DENY seq 30 deny 192.168.0.0/16 le 32
ip prefix-list PL_BOGONS_DENY seq 100 permit 0.0.0.0/0 le 24
!
route-map RM_SECURED_IN deny 10
 match rpki invalid
route-map RM_SECURED_IN permit 20
 match ip address prefix-list PL_BOGONS_DENY
!
router bgp 65100
 bgp log-neighbor-changes
 bgp maxas-limit 75
 !
 neighbor 198.51.100.1 remote-as 64512
 neighbor 198.51.100.1 ao BGP_AO_PEER1
 neighbor 198.51.100.1 ttl-security hops 1
 !
 address-family ipv4 unicast
  bgp rpki server tcp 10.200.60.21 port 323 refresh 600
  neighbor 198.51.100.1 activate
  neighbor 198.51.100.1 maximum-prefix 50000 80 restart 10
  neighbor 198.51.100.1 route-map RM_SECURED_IN in
 exit-address-family`
        },
        {
          title: 'GTSM, TCP-AO Key & Maximum-Prefix Verification With Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast neighbors 198.51.100.1 | include TTL|AO|Maximum|RPKI
show tcp brief all | include 179
show key chain BGP_AO_PEER1
!
! === Simulated IOS-XE CLI Output (offline model) ===
! EDGE-RTR1# show bgp ipv4 unicast neighbors 198.51.100.1 | include TTL|AO|Maximum
!   External BGP neighbor may be up to 1 hop away (GTSM enabled, min TTL 254).
!   TCP-AO enabled with key-chain BGP_AO_PEER1 (active SendID: 10, RecvID: 10)
!   Maximum prefixes allowed 50000 (warning threshold 80%, restart 10 min)
!   Current prefixes accepted: 14210 (28.4% of limit)`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 198.51.100.1` verifies `GTSM enabled (min TTL 254)`, active `TCP-AO` keychain `BGP_AO_PEER1` (`SendID: 10, RecvID: 10`), and `maximum-prefix 50000` holding safely at `14210` (`28.4%`) while `RM_SECURED_IN` drops RPKI `Invalid` and bogon prefixes.',
      comparisonTable: {
        title: 'BGP Control-Plane Security Controls & Protection Boundaries',
        headers: ['Security Mechanism', 'Threat Mitigated', 'Hardware / Protocol Cost', 'Blind Spot / Limitation'],
        rows: [
          ['GTSM (`ttl-security hops 1`)', 'Off-path remote TCP SYN/RST spoofing', 'Line-rate TTL >=254 check before CPU', 'Both peers must enable; blocked if >N hops'],
          ['`TCP-AO` (`RFC 5925`)', 'On-path TCP tampering & reset injection', 'HMAC-SHA-1/AES-CMAC + key-ID rotation', 'Older carrier/peer OSs support MD5 only'],
          ['`maximum-prefix`', 'Accidental peer full-table leak / OOM', 'Minimal counter per neighbor', 'Triggers session drop unless `warning-only` set'],
          ['IRR + RPKI/ROV (`RFC 6811`)', 'Wrong origin ASN / fat-fingered sub-prefixes', 'RTR cache sync (`port 323`) + TCAM entries', 'ROV does NOT validate AS-Path forgery']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After enabling `neighbor 198.51.100.1 ttl-security hops 1` on your WAN router, the previously Established ISP peering drops to `Idle`/`Active`',
          causes: [
            'The ISP router is still using default `eBGP TTL=1`, so its BGP packets arrive with `TTL=1`, failing your local GTSM check (`TTL < 254`) and getting dropped silently.'
          ],
          resolution: [
            'Confirm with `show access-lists` / `show platform hardware ... drops` (`ttl` check) and coordinate symmetric GTSM activation with the ISP, or revert to `no neighbor ... ttl-security` until the carrier configures matching `ttl-security hops 1`.'
          ]
        },
        {
          symptom:
            'During an audit, a forged announcement `AS 64599 -> AS 64512 -> 198.51.100.0/24` still shows `V` (Valid) in the BGP table even though RPKI ROV is active and `AS 64599` is unauthorized',
          causes: [
            'RPKI Route Origin Validation authenticates ONLY the rightmost origin ASN (`64512`), not intermediate AS hops (`64599`)—a forged-origin path hijack passes ROV cleanly.'
          ],
          resolution: [
            'Pair RPKI ROV with strict IRR-derived customer-cone `prefix-list` + `as-path` filters on peerings and monitor external path changes via BMP/looking-glass alerting.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does GTSM (`ttl-security hops 1`, RFC 5082) defeat remote spoofed TCP RST attacks against eBGP far better than standard eBGP `TTL=1`?',
          a: 'Standard eBGP `TTL=1` sets *your* outbound TTL to 1, but still accepts an incoming BGP TCP segment arriving with `TTL=1`—which an attacker anywhere on the Internet can spoof by setting their initial TTL to match the hop distance! With GTSM, you emit `TTL=255` and discard any inbound packet with `TTL < 254`, making it physically impossible for an off-path attacker >=2 routers away to pass the TTL gate.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact operational limitation of BGP TCP MD5 (`RFC 2385`) does `TCP-AO` (`RFC 5925`) eliminate in carrier/enterprise peering?',
          a: 'TCP MD5 has a single active secret per neighbor without Key-IDs or lifetime overlap—rotating keys in production almost always resets the BGP TCP session unless both organizations type the new key within the same millisecond. `TCP-AO` embeds explicit `SendID`/`RecvID` tags and key-chain `accept-lifetime`/`send-lifetime` windows, allowing completely hitless key rollover alongside stronger HMAC-SHA-1 / AES-CMAC cryptography.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `neighbor 198.51.100.1 maximum-prefix 50000 80` drop the BGP session when prefix #50,001 arrives even if an inbound `route-map` would have denied that prefix?',
          a: 'Check IOS-XE default behavior carefully: by default `maximum-prefix` counts prefixes *accepted after* inbound policy (`Post-Policy`), EXCEPT when `soft-reconfiguration inbound` is enabled or on platforms/options where pre-policy counts apply (`save` / vendor differences)—and if a customer/ISP leaks 60k un-filtered routes permitted by a wide `0.0.0.0/0 le 24` filter, the session trips immediately! Always verify exact `maximum-prefix` scope and use `restart <minutes>` or `warning-only` purposefully.',
          difficulty: 'Senior'
        },
        {
          q: 'If an enterprise deploys RPKI ROV (`match rpki invalid -> deny`), can a sophisticated attacker still hijack their prefix without triggering an RPKI Invalid drop?',
          a: 'Yes. Because RPKI ROV validates ONLY the **origin ASN** and **maxLength**, an attacker can prepend the victim’s legitimate ASN at the end of a fabricated `AS_PATH` (`Attacker_AS Victim_AS`). Upstream routers see `Victim_AS` as the origin, evaluate the ROA as `Valid`, and accept the hijacked path unless IRR peer-cone filters, ASPA, or BGPsec are enforced.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce GTSM `TTL>=254`, Hitless TCP-AO Rotation & ROV Validation Limits',
        objectives: [
          'Verify GTSM drop behavior on TTL < 254 vs symmetric `ttl-security hops 1`.',
          'Rotate a `TCP-AO` key chain from Key 1 to Key 2 without resetting the BGP TCP socket.'
        ],
        steps: [
          'Enable `ttl-security hops 1` on `R1` only while `R2` remains at default TTL=1; inspect session drop and `show bgp neighbors` TTL threshold.',
          'Enable matching `ttl-security hops 1` and `ao BGP_AO_PEER1` (`Key 1`) on both routers; verify `Established` uptime stays uninterrupted.',
          'Add `Key 2` with active overlapping `accept-lifetime` / `send-lifetime`, transition active `SendID`, and confirm zero `BGP-5-ADJCHANGE` reset.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Maximum Prefix Limit Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-max-prefix.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Origin AS Validation (RPKI)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-origin-as-0.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Attribute Filtering',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-attribute-filter.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — Securing Routing Protocols (TCP-AO & GTSM)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-scty-0.html'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 10. rt-bgp-dampening-slow-peer
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-dampening-slow-peer',
      title: 'Why Route Flap Dampening Harmed Production (RIPE-378/719) & Diagnosing BGP Slow-Peer Update Stalls',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Understand why default RFC 2439 Route Flap Dampening triggered widespread multi-minute Internet blackholes (RIPE-378/RIPE-719), and diagnose/isolate BGP Slow-Peer TCP send-queue stalls dragging down entire update-groups.',
      tags: ['IOS-XE 17.15', 'Route Flap Dampening', 'RIPE-378', 'RIPE-719', 'BGP Slow Peer', 'Update-Group'],
      overview:
        'Two subtle BGP control-plane mechanisms silently destroy convergence across large WANs and ISP cores: legacy **Route Flap Dampening (RFD)** and **BGP Slow Peers**. RFD was built to protect 1990s CPUs from route churn, yet path-hunting amplification made default RFD suppress completely healthy prefixes for up to 60 minutes (documented in RIPE-378). Meanwhile, a single slow peer with a congested WAN link or small TCP receive window stalls the shared `update-group` buffer in IOS-XE—delaying critical route updates to *every* healthy peer in that group.',
      keyConcepts: [
        {
          term: 'RFC 2439 Route Flap Dampening Mechanics (`1000 / 2000 / 750 / 15 / 60`)',
          detail:
            'Default `bgp dampening` adds `+1000` penalty per withdrawal/attribute change (`500` on some implementations for attribute-only changes), suppresses the route once penalty crosses `Suppress Limit = 2000`, decays exponentially via `Half-Life = 15 min`, unsuppresses below `Reuse Limit = 750`, and caps max penalty/duration at `Max-Suppress = 60 min`.'
        },
        {
          term: 'Why RFD Harmed Production (RIPE-378 & Path-Hunting Amplification)',
          detail:
            'A single physical link flap anywhere on the Internet forces distant ASs to cycle through multiple backup AS-Paths ("path hunting") before converging on withdrawal—emitting 4–12 distinct BGP `UPDATE`s for **one** flap! Those redundant updates immediately push penalties past `2000`, causing downstream routers to suppress (`d`) completely stable networks for 30–60 minutes (`RIPE-378` recommended disabling RFD; `RIPE-719` permits it ONLY with high suppress thresholds `>= 6000`).'
        },
        {
          term: 'BGP Update-Groups & How One Slow Peer Stalls Healthy Peers',
          detail:
            'To avoid formatting 950,000 prefixes separately for every peer, IOS-XE packs all peers sharing an identical outbound policy into one `update-group`. If ONE peer in that group suffers packet loss, tiny TCP window (`TCP ZeroWindow`), or overloaded CPU, the shared `update-group` replication stalls once its TCP send buffer fills—holding back updates for every healthy neighbor in the same group!'
        },
        {
          term: 'Detecting & Isolating Slow Peers (`bgp slow-peer`)',
          detail:
            'Enable `bgp slow-peer detection threshold <seconds>` (e.g. `120–300s` under `address-family` or `template peer-policy`) AND `bgp slow-peer split-update-group dynamic [permanent]`. When one neighbor lags behind the group by `> threshold` seconds, IOS-XE ejects that slow peer into a separate slow update-group so healthy peers keep converging at full speed.'
        },
        {
          term: 'IOS-XE Telemetry for Update-Group Stalls (`OutQ` & `Slow Peer`)',
          detail:
            'Inspect `show bgp ipv4 unicast update-group` (checking `Format`, `Pending`, `Slow-peer` status) alongside `show bgp summary` (`OutQ > 0` persistent!) and `show tcp brief` / `show bgp neighbors | include Send|Buffer` to isolate TCP window bottlenecks.'
        }
      ],
      architectureDetails: [
        'Architecture: Keep `bgp dampening` **DISABLED** on enterprise WAN edges and Route Reflectors (or follow RIPE-719 strictly with `suppress >= 6000` only if facing massive peer instability), and deploy `bgp slow-peer detection threshold 120` + `split-update-group dynamic` on every Route Reflector and distribution hub serving >=10 BGP neighbors.',
        'Interview Explanation: When asked why enabling default `bgp dampening` causes mysterious 45-minute outages after a brief 5-second carrier flap, cite path-hunting amplification (RIPE-378): one single flap upstream generates multiple intermediate `AS_PATH` updates while BGP converges, each adding `+1000` penalty until the prefix crosses `2000` and enters `d` (dampened) suppression despite the underlying link already being stable.',
        'Preconditions & Platform Limits: Before tuning `bgp slow-peer detection threshold` below `120s`, verify WAN/VPN RTT variance across your branch estate—setting `threshold 10` on a congested satellite or 4G branch router falsely classifies legitimate slow links as chronic slow peers and fragments update-groups unnecessarily (raising IOSd memory/CPU slightly per extra group).',
        'Operational Risk Warning: Running `clear ip bgp dampening` clears accumulated penalties locally, yet upstream providers still running default RFD keep suppressing your prefix! Likewise, ignoring `bgp slow-peer` on a 100-spoke Route Reflector lets one dying branch router freeze route advertisements for 99 healthy data centers/branches.',
        'Deterministic Rollback: Check `show bgp ipv4 unicast dampened-paths` and `show bgp ipv4 unicast update-group` before edits. Remove accidental dampening immediately with `no bgp dampening` + `clear ip bgp dampening`; revert aggressive slow-peer splitting cleanly with `no bgp slow-peer split-update-group dynamic`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Slow-Peer Isolation & Safe Anti-RFD Baseline',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8500 / ASR1K / Route Reflector)',
          code: `router bgp 65100
 bgp log-neighbor-changes
 ! NOTE: Leave 'bgp dampening' DISABLED per RIPE-378 / modern best practice!
 ! (If strictly mandated by carrier policy, apply RIPE-719 >=6000 threshold route-map only)
 !
 template peer-policy TP_RR_CLIENTS
  route-reflector-client
  send-community both
  slow-peer detection threshold 120
  slow-peer split-update-group dynamic
 exit-peer-policy
 !
 address-family ipv4 unicast
  bgp slow-peer detection threshold 120
  bgp slow-peer split-update-group dynamic
  ! Inspecting & recovering a chronically wedged slow peer:
  ! neighbor 10.255.0.88 slow-peer split-update-group permanent`
        },
        {
          title: 'Update-Group OutQ & Slow-Peer Isolation Diagnostics With Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast update-group
show bgp ipv4 unicast neighbors slow-peers
show bgp ipv4 unicast dampened-paths
show bgp ipv4 unicast summary
!
! === Simulated IOS-XE CLI Output (offline model) ===
! RR1# show bgp ipv4 unicast update-group
! BGP version 4 update-group 1, internal, Address Family: IPv4 Unicast
!   BGP Update version : 482910/482910, messages 0
!   Topology: global, highest version: 482910, tail marker: 482910
!   Has 18 members: 10.255.0.1 10.255.0.2 ... (healthy converged)
!
! BGP version 4 update-group 2, internal, Address Family: IPv4 Unicast
!   BGP Update version : 481020/482910, messages 1402
!   Slow-peer update-group, dynamically split from group 1
!   Has 1 member:
!    * 10.255.0.88 (Slow-peer detected 00:04:18 ago, OutQ: 89241)`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast update-group` shows 18 healthy members in `update-group 1` converged cleanly at version `482910/482910`, while degraded peer `10.255.0.88` (`OutQ: 89241`) was automatically split into `Slow-peer update-group 2`—protecting the 18 healthy peers from update stalls.',
      comparisonTable: {
        title: 'BGP Stability Controls: Legacy RFD vs RIPE-719 vs Slow-Peer Protection',
        headers: ['Control', 'Default Behavior', 'Production Impact', 'Recommended Setting'],
        rows: [
          ['Default RFD (`bgp dampening`)', 'Suppress `2000`, Half-life `15m`, Max `60m`', 'Suppresses stable prefixes during path hunting', 'DISABLED (RIPE-378)'],
          ['RIPE-719 Tuned RFD', 'Suppress `>= 6000`, Max `60m`', 'Absorbs normal path hunting without blackholing', 'Optional on huge DFZ edges only'],
          ['Slow-Peer Split (`dynamic`)', 'Off (all policy-matched peers share group)', 'One congested peer stalls entire update-group', 'ENABLE (`threshold 120` + `split dynamic`)'],
          ['Slow-Peer `permanent`', 'Manual per-neighbor isolation', 'Keeps chronically slow branch permanently separated', 'Apply to known low-BW/lossy spokes']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After a 3-second ISP peering bounce, `show bgp` on an enterprise core displays `d` next to a remote partner `/24` for 35 minutes even though the partner link is completely stable',
          causes: [
            'Legacy `bgp dampening` is enabled with default `2000` suppress threshold, and path-hunting updates pushed the prefix penalty over `2000`.'
          ],
          resolution: [
            'Verify via `show bgp ipv4 unicast dampened-paths` and `show bgp <prefix>` (`dampinfo: penalty ... suppressed`).',
            'Clear immediately with `clear ip bgp dampening <prefix>` and permanently remove `bgp dampening` from the BGP template per RIPE-378.'
          ]
        },
        {
          symptom:
            'All 20 branch routers behind an RR take 4+ minutes to learn a newly advertised data center `/24` even though CPU is 5% and 19 links are completely idle',
          causes: [
            'Branch #20 is experiencing heavy WAN packet loss / low TCP window (`OutQ` climbing), stalling the shared `update-group` across all 20 members.'
          ],
          resolution: [
            'Inspect `show bgp summary` (`OutQ` column) and `show bgp ipv4 unicast update-group`.',
            'Enable `bgp slow-peer detection threshold 120` and `bgp slow-peer split-update-group dynamic` (and fix Branch #20 WAN congestion/MTU).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why did RIPE-378 recommend turning OFF Cisco default BGP Route Flap Dampening (`1000/2000/750/15/60`), and how does path hunting trigger false suppression?',
          a: 'When a single prefix withdraws upstream, distant BGP speakers do not receive the withdrawal instantaneously—they step through 3–8 alternate backup paths ("path hunting") before converging. Each intermediate update increments RFD penalty (`+1000`), easily crossing the `2000` suppress ceiling even for a single isolated link bounce—blackholing healthy routes for 30–60 minutes.',
          difficulty: 'Principal'
        },
        {
          q: 'How can a single congested branch router on a slow WAN circuit delay BGP convergence for 30 completely unrelated high-speed data centers?',
          a: 'IOS-XE builds one shared `update-group` for all neighbors with identical outbound policies so it formats UPDATE messages only once. If one member stops ACKing TCP segments (`OutQ` fills), the shared update-group throttles formatting/replication to the slowest member’s pace unless `bgp slow-peer split-update-group dynamic` splits the slow peer out.',
          difficulty: 'Principal'
        },
        {
          q: 'What does the `h` vs `d` flag in `show bgp ipv4 unicast` tell you when Route Flap Dampening is configured?',
          a: '`h` (`history`) means the prefix previously flapped and carries a decaying penalty below the suppress threshold (or is currently withdrawn with recorded history—it is NOT suppressed if valid). `d` (`dampened`) means the penalty exceeded `suppress-limit` (`2000`), so BGP actively withholds the route from best-path selection and advertisement until penalty decays below `reuse-limit` (`750`).',
          difficulty: 'Senior'
        },
        {
          q: 'If `bgp slow-peer split-update-group dynamic` moves a lagging peer into a separate slow update-group, when does that peer return to its original group?',
          a: 'With `dynamic` (without `permanent`), once the slow peer clears its TCP `OutQ` backlog and catches up to the main group’s table version for a recovery interval, IOS-XE automatically merges it back into the primary update-group to preserve memory/CPU efficiency. Using `permanent` keeps it isolated until manually cleared.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce RFD Path-Hunting Suppression & Isolate a Slow-Peer Update Stall',
        objectives: [
          'Demonstrate default `bgp dampening` suppressing a prefix after rapid attribute flips.',
          'Observe `OutQ` stalling an update-group and verify `slow-peer split-update-group dynamic` recovery.'
        ],
        steps: [
          'Enable `bgp dampening` on `R1` and toggle `R2`’s advertised MED/path three times in 15 seconds; observe `d` flag in `show bgp dampened-paths` and remove `bgp dampening`.',
          'Configure `R1` as an RR for `R2` and `R3` inside one `update-group`; throttle `R3`’s link or TCP receive window while injecting 5,000 prefixes on `R1`.',
          'Enable `bgp slow-peer detection threshold 60` + `split-update-group dynamic` on `R1`; verify `R2` converges immediately while `R3` splits into a slow update-group.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Slow Peer Detection and Isolation',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-slow-peer-0.html'
        },
        {
          label: 'FRRouting BGP Documentation — Dampening & Peer Groups',
          url: 'https://docs.frrouting.org/en/latest/bgp.html'
        },
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — Configuring BGP (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bgp.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 11. rt-bgp-gr-vs-nsr-gshut
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-gr-vs-nsr-gshut',
      title: 'BGP Graceful Restart (RFC 4724) vs IOS-XE NSR + Graceful Shutdown (graceful-shutdown)',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Contrast BGP Graceful Restart (RFC 4724), IOS-XE Nonstop Routing (NSR/SSO), and RFC 8326 Graceful Shutdown (65535:0) with strict operational honesty—distinguishing intact-datapath control-plane restarts from node/link crashes where stale routes amplify blackholing.',
      tags: ['IOS-XE 17.15', 'Graceful Restart', 'NSR', 'SSO', 'Graceful Shutdown', 'RFC 8326', 'BFD C-Bit'],
      overview:
        'Few topics generate more false security in enterprise architectures than Graceful Restart (GR) and Nonstop Routing (NSR). Neither GR nor NSR prevents packet loss during a power outage, supervisor hardware failure on a single-SUP switch, or fiber cut! Both protect **only** against **control-plane restarts or RP/SUP switchovers where the physical data plane stays alive**—and during a real node crash, blind GR stale routes actively **delay** failover and worsen packet loss unless coordinated with C-bit BFD. For planned maintenance, **BGP Graceful Shutdown (`RFC 8326`, community `65535:0`)** drains traffic deterministically *before* teardown.',
      keyConcepts: [
        {
          term: 'Graceful Restart (`RFC 4724`) Scope & Stale-Route Blackhole Trap',
          detail:
            'GR negotiates `Restart Time` (`120s`) and `Stalepath Time` (`360s`). If a router’s BGP process restarts or switches over while its **forwarding plane stays intact**, the peer marks routes **stale** (`Forwarding State` bit) and keeps forwarding until `End-of-RIB` arrives. CRITICAL LIMITATION: If the restarting router **actually crashed completely** or lost a data link, the peer’s retained stale routes continue blackholing traffic into the dead router until `restart-time` expires (`120s` outage!)—UNLESS hardware C-bit BFD immediately tears down the link.'
        },
        {
          term: 'IOS-XE Nonstop Routing (`NSR` / `neighbor ha-mode sso`) vs GR',
          detail:
            'GR is **peer-assisted** (requires remote ISP/peer capability support and causes brief TCP reset + End-of-RIB re-sync). **NSR** (`neighbor <ip> ha-mode sso`) is **completely transparent to peers**: on dual-RP/dual-SUP hardware (ASR1006-X, Catalyst 8500/9600/9400 Dual-SUP, or C9500 SVL), Active RP continuously checkpoints both TCP socket state (`TCP sequence/ACK`) and BGP RIB state to Standby RP so an RP/SUP switchover never even drops the TCP session! Note: single-RP routers (Cat8300/C9300 standalone) cannot run true dual-RP NSR—only GR.'
        },
        {
          term: 'BFD Control-Plane Independent (`C-bit`) Interaction With GR/NSR',
          detail:
            'If BFD runs in software CPU without hardware offload (`C-bit = 0`), a control-plane reload stops BFD packets, making the peer kill the BGP session and purge GR stale routes immediately—breaking GR! Conversely, hardware-offloaded BFD (`C-bit = 1`) stays alive during an RP switchover (allowing GR/NSR to survive) while still failing sub-second on an actual fiber cut.'
        },
        {
          term: 'Planned Maintenance: BGP Graceful Shutdown (`RFC 8326`, `65535:0`)',
          detail:
            'Before upgrading or draining a router cleanly, NEVER simply `shut` the BGP session or wait on GR timers. Configuring `neighbor <ip> shutdown graceful <sec> local-preference <lp>` (or `bgp graceful-shutdown all`) tags outbound routes with well-known community `65535:0` (`GRACEFUL_SHUTDOWN`) and lowers `LOCAL_PREF` (e.g. to `0`), allowing peers across the AS/Internet to shift flows smoothly onto healthy alternate exits *before* TCP teardown!'
        },
        {
          term: 'Honest Convergence Boundaries (Never Claim Universal Hitless Failover)',
          detail:
            'Neither GR, NSR, nor Graceful Shutdown delivers universal packet-loss-free switching: (1) an unplanned single-node crash or fiber cut always drops packets in flight until BFD/IGP/PIC reconverges (`50ms–500ms+`); (2) Graceful Shutdown still experiences brief micro-drops if an ISP ignores `65535:0` or if in-flight packets arrive during exact FIB switchover; (3) GR helper mode (`bgp graceful-restart`) helps intact-dataplane restarts only.'
        }
      ],
      architectureDetails: [
        'Architecture: Use **NSR (`ha-mode sso`)** on dual-RP/SUP routers (`C9600/C9400 Dual-SUP`, `ASR1006-X`, `C9500 SVL`) paired with **GR helper** (`bgp graceful-restart`) for external peerings and **BGP Graceful Shutdown (`RFC 8326`)** as the mandatory pre-drain step in every maintenance runbook.',
        'Interview Explanation: When an interviewer asks "Does enabling BGP Graceful Restart guarantee zero packet loss during a router reload or crash?", answer bluntly: **No!** GR protects *only* when the control plane restarts while the data plane remains operational (e.g., SSO/ISSU RP switchover or daemon restart). During an actual power loss, cold reload, or link cut, GR’s stale-route retention creates a multi-minute blackhole unless hardware C-bit BFD or physical link-down detects the forwarding outage immediately.',
        'Preconditions & Platform Limits: Verify platform hardware architecture before enabling `ha-mode sso` (NSR): dual-SUP/dual-RP (`C9400/C9600/ASR1006-X`) or StackWise Virtual (`C9500 SVL`) supports true TCP/BGP state sync; single-RP routers (`Catalyst 8300`, standalone `C9500`) cannot execute NSR and rely on GR + redundant edge peers. Verify remote peers honor `65535:0` (`GRACEFUL_SHUTDOWN`) in their inbound route-maps (`set local-preference 0`)—otherwise `neighbor ... shutdown graceful` with `community 65535:0` alone has no effect!',
        'Operational Risk Warning: Enabling `bgp graceful-restart` unconditionally on a dual-router WAN edge WITHOUT hardware C-bit BFD or fast link-down detection leaves peers routing traffic into a crashed single-SUP router for `120` seconds while holding stale paths. Also remember changing `bgp graceful-restart` capability negotiates in `OPEN` and resets active BGP sessions!',
        'Deterministic Rollback: To abort an active planned drain cleanly, run `no neighbor <ip> shutdown graceful ...` (or `no bgp graceful-shutdown all`), immediately restoring normal `LOCAL_PREF` without bouncing TCP. Keep `show bgp summary` and `show redundancy` baselines prior to touching `ha-mode sso` or GR timers.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE NSR (`ha-mode sso`), Graceful Restart Coordination & RFC 8326 Graceful Shutdown',
          platform: 'Cisco IOS-XE 17.15 (Dual-SUP C9600 / ASR1006-X / C9500 SVL)',
          code: `! === 1. Receiver Policy Honoring Well-Known 65535:0 (GRACEFUL_SHUTDOWN) ===
ip community-list standard CL_GSHUT permit graceful-shutdown
!
route-map RM_PEER_IN permit 10
 match community CL_GSHUT
 set local-preference 0
 continue 20
!
route-map RM_PEER_IN permit 20
 ! Normal policy continues here
!
! === 2. BGP Process: NSR for Dual-RP/SUP + GR Helper + Planned Maintenance Drain ===
router bgp 65100
 bgp log-neighbor-changes
 bgp graceful-restart restart-time 120
 bgp graceful-restart stalepath-time 360
 !
 address-family ipv4 unicast
  ! Dual-RP/SVL transparent Nonstop Routing (no TCP reset on RP switchover)
  neighbor 10.255.0.101 ha-mode sso
  !
  ! Planned maintenance drain on eBGP peer (tags 65535:0, lowers LP to 0 for 180s before teardown)
  ! Run ONLY during maintenance start:
  ! neighbor 198.51.100.1 shutdown graceful 180 local-preference 0
 exit-address-family`
        },
        {
          title: 'NSR, Graceful Restart & Graceful Shutdown Verification With Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast neighbors 10.255.0.101 | include Graceful|SSO|NSR
show bgp ipv4 unicast neighbors 198.51.100.1 | include Graceful|Shutdown
show redundancy states
!
! === Simulated IOS-XE CLI Output (offline model) ===
! CORE-SVL1# show bgp ipv4 unicast neighbors 10.255.0.101 | include Graceful|SSO|NSR
!   SSO/NSR enabled: Yes, synced with Standby RP (state: Steady)
!   Graceful Restart Capability: advertised and received (F-bit preserved)
!
! CORE-SVL1# show bgp ipv4 unicast neighbors 198.51.100.1 | include Graceful|Shutdown
!   Graceful shutdown active: time remaining 142 sec, local-pref 0, community 65535:0`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors` confirms `SSO/NSR enabled: Yes, synced with Standby RP (state: Steady)` on the internal RR peer and `Graceful shutdown active (community 65535:0, local-pref 0)` draining the eBGP peer smoothly prior to link maintenance—while preserving clear separation from unplanned forwarding failures.',
      comparisonTable: {
        title: 'BGP Resiliency & Drain Mechanisms Compared Honestly',
        headers: ['Mechanism', 'Data-Plane Crash Protection?', 'Control-Plane RP Switchover', 'Peer Cooperation Required?'],
        rows: [
          ['Graceful Restart (`RFC 4724`)', 'NO (stale routes blackhole dead node!)', 'Preserves intact-DP forwarding up to `120s`', 'Yes (peer must support GR helper + reset on enable)'],
          ['IOS-XE NSR (`ha-mode sso`)', 'NO (single chassis/SVL link cut still drops)', 'Transparent TCP/BGP failover to Standby RP', 'No (completely transparent to peers; needs dual-RP/SVL)'],
          ['Graceful Shutdown (`RFC 8326`)', 'N/A (pre-outage traffic drain)', 'Drains flows via `65535:0` before reload', 'Yes (peers must lower LP on `65535:0` inbound)'],
          ['Hardware C-Bit BFD + PIC Edge', 'Sub-second (`~150ms`) link/node repair', 'Survives RP restart if BFD offloaded (`C=1`)', 'Yes (both peers run BFD; Add-Path/alternate exit)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Dual-SUP router triggers an unexpected RP switchover (`SSO`), yet `show bgp summary` on the remote ISP resets to `00:00:05` instead of staying `Established`',
          causes: [
            '`neighbor <isp> ha-mode sso` (NSR) was omitted on the eBGP neighbor (or the remote eBGP peer lacked GR/detected software BFD drop without C-bit), tearing down TCP during switchover.'
          ],
          resolution: [
            'Inspect `show bgp neighbors <ip> | include SSO|Graceful` and `show bfd neighbors details` (`C-bit`).',
            'Enable `ha-mode sso` on dual-RP/SVL peers where supported and ensure BFD runs hardware-offloaded (`C=1`) or coordinate GR helper timers cleanly.'
          ]
        },
        {
          symptom:
            'Configured `neighbor 198.51.100.1 shutdown graceful 180 local-preference 0` before maintenance, yet inbound traffic from the ISP keeps arriving until the link is shut',
          causes: [
            'The upstream ISP either ignores well-known community `65535:0` inbound (`no CL_GSHUT match`) OR `send-community` is missing on the neighbor so `65535:0` was stripped outbound!'
          ],
          resolution: [
            'Verify `send-community` is active on the peer (`show bgp neighbors <ip> advertised-routes`), confirm via ISP looking glass that `LOCAL_PREF` dropped, or pair with temporary outbound `AS-Path prepend` if an older carrier lacks RFC 8326 support.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does enabling BGP Graceful Restart (`RFC 4724`) sometimes make an unplanned router power-off outage MUCH worse than leaving GR disabled?',
          a: 'GR only helps when the **control plane** restarts while the **forwarding plane keeps passing packets**. If a router suffers a total power loss or kernel panic, GR causes upstream peers to hold **stale** routes pointing at the dead router for `restart-time` (`120s`), delaying switchover to redundant paths unless link-down or hardware C-bit BFD immediately overrides GR.',
          difficulty: 'Principal'
        },
        {
          q: 'Differentiate IOS-XE Nonstop Routing (NSR) from Graceful Restart (GR) in terms of hardware requirements and peer visibility.',
          a: 'GR requires both peers to negotiate RFC 4724 capabilities; during switchover the TCP socket resets and peers hold stale FIB entries until End-of-RIB sync completes. NSR (`ha-mode sso`) requires redundant dual-RP/SUP or SVL hardware locally to mirror live TCP sequence numbers and BGP RIB state to the standby RP, making RP switchover 100% invisible to remote peers without needing peer GR support.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does RFC 8326 BGP Graceful Shutdown (`65535:0`) shift traffic more safely before an OS upgrade than relying on Graceful Restart during the reload?',
          a: 'Graceful Shutdown proactively lowers `LOCAL_PREF` (typically to `0`) across peers *minutes before* any interface or BGP process goes down, letting global control planes converge onto healthy backup exits cleanly while the draining link is still 100% functional—avoiding dependence on stale FIB timers or blind in-flight drops.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if an organization deploys software-CPU BFD (`100ms x 3`) alongside BGP Graceful Restart during a supervisor switchover?',
          a: 'Because software BFD relies on the control-plane CPU (`C-bit = 0`), BFD stops responding during the supervisor switchover. Within 300ms the peer’s BFD session expires and immediately forces BGP teardown—wiping out GR stale paths prematurely instead of waiting gracefully for control-plane recovery.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Pre-Maintenance Drain With RFC 8326 Graceful Shutdown (`65535:0`)',
        objectives: [
          'Verify `65535:0` outbound advertisement lowers peer `LOCAL_PREF` to `0` before link teardown.',
          'Compare GR stale-path retention against immediate link/BFD teardown.'
        ],
        steps: [
          'Configure `CL_GSHUT` (`permit graceful-shutdown` -> `set local-preference 0`) inbound on `ISP-SIM` and `CORE-2` facing `EDGE-1`.',
          'Issue `neighbor <ip> shutdown graceful 120 local-preference 0` on `EDGE-1` and observe immediate `LOCAL_PREF 0` shift onto `EDGE-2` with zero TCP reset yet.',
          'Verify `show bgp ipv4 unicast` shows traffic shifted completely off `EDGE-1` before executing the simulated reload.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — Configuring BGP Graceful Shutdown (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bgp_graceful_shutdown.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Graceful Restart Per Neighbor',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-grace-restart-neighbor.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Nonstop Routing (NSR) With SSO',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-nsr-sso-0.html'
        },
        {
          label: 'IETF RFC 8326 — Graceful BGP Session Shutdown',
          url: 'https://www.rfc-editor.org/info/rfc8326/'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 12. rt-bgp-dual-isp-multihoming
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-dual-isp-multihoming',
      title: 'Dual-ISP Enterprise Multihoming: Full Table vs Default+Customer, Symmetric Return & Conditional Default',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect enterprise dual-ISP Internet edges choosing intentionally between Default-only, Default+Customer (~100k), and Full DFZ (~1M+ routes) within platform DRAM/TCAM bounds, enforce anti-transit filtering, conditional default origination, and symmetric stateful return.',
      tags: ['IOS-XE 17.15', 'Dual-ISP', 'Multihoming', 'Full DFZ', 'Conditional Default', 'Anti-Transit', 'Asymmetry'],
      overview:
        'Dual-homed enterprise Internet borders fail in production for four predictable reasons: pulling 950,000+ IPv4 and 210,000+ IPv6 DFZ routes onto a platform whose FIB/TCAM collapses under load, omitting `as-path ^$` anti-transit guards (turning the enterprise into a free carrier bridge between ISP-A and ISP-B), originating an unconditional `0.0.0.0/0` into the campus even when the router’s own ISP uplink died, or splitting active/active inbound/outbound across stateful firewalls causing silent asymmetric TCP drops.',
      keyConcepts: [
        {
          term: 'Table Sizing Strategy: Default-Only vs Default+Customer vs Full DFZ',
          detail:
            '1) **Default-Only (`0.0.0.0/0`)**: Tiny FIB (`<10` routes), ideal for branch/Catalyst 9300/9500 edges, yet blind to ISP upstream outages behind the ISP edge router. 2) **Default + ISP Customer/Direct Routes (`~50k–180k`)**: Captures optimal local ISP customer paths and shorter AS exits while fitting comfortably inside mid-size Catalyst 8300/9500 FIB limits. 3) **Full Internet DFZ (`~950k–1.1M IPv4 + 210k IPv6`)**: Best granular outbound visibility across Tier-1s, yet requires high-DRAM/FIB routers (`Catalyst 8500` / `ASR1006-X` / `C9500X` Q200 with scale profile)—NEVER dump full DFZ into a Catalyst 9300 or low-DRAM branch router!'
        },
        {
          term: 'Mandatory Anti-Transit Filtering (`PL_OUR_PI` + `as-path ^$`)',
          detail:
            'When dual-homed to `ISP-A` and `ISP-B`, if `ISP-A` goes down or looks longer than your internal path, your edge router would happily re-advertise `ISP-B`’s full DFZ into `ISP-A` unless stopped! Enforce **BOTH** an explicit `ip prefix-list PL_OUR_OWN_PI` (matching ONLY your owned RIR PI/PA `/24`–`/22` blocks) AND `ip as-path access-list 10 permit ^$` outbound to every ISP.'
        },
        {
          term: 'Conditional Default Origination (`default-information originate route-map` / `default-originate`)',
          detail:
            'Never advertise `0.0.0.0/0` unconditionally into OSPF or iBGP from an edge router—if its eBGP ISP peering drops while its LAN stays up, it blackholes campus Internet traffic! Instead, use `neighbor <ibgp> default-originate route-map RM_TRACK_ISP` (in BGP) or `default-information originate route-map RM_TRACK_ISP` (in OSPF) watching a real ISP-learned summary/loopback route in the RIB (not just interface up/up).'
        },
        {
          term: 'Inbound vs Outbound Steering Without Breaking Stateful Firewalls',
          detail:
            'Outbound steers cleanly via `LOCAL_PREF` across iBGP; inbound relies on ISP TE communities, `/24` prefix-splitting (only if you own `/23`+ PI space—never de-aggregate below `/24` on DFZ!), and bounded `1–3x` AS-Path prepending. CRITICAL: If stateful NGFWs sit in active/passive or independent standalone pairs *behind* `EDGE-1` and `EDGE-2`, asymmetric return (`out ISP-A -> back ISP-B`) bypasses Firewall-A’s TCP state table! Keep firewalls in HA behind a shared L3 transit/SVI tier or perform distinct NAT pools per ISP.'
        },
        {
          term: 'Table-Map / Selective RIB Download (`table-map ... filter`)',
          detail:
            'On routers needing full BGP best-path visibility in DRAM while keeping hardware FIB small, `table-map RM_FIB_SELECTIVE filter` lets IOSd calculate full DFZ best-paths in BGP yet install ONLY `0.0.0.0/0` + critical specifics into the ASIC/CEF forwarding table!'
        }
      ],
      architectureDetails: [
        'Architecture: Pair `EDGE-1 (ISP-A)` and `EDGE-2 (ISP-B)` over a high-bandwidth iBGP interconnect (or shared DMZ firewall/transit tier), originate PI space via static `Null0` pull-up routes (`ip route 203.0.112.0 255.255.254.0 Null0`), enforce outbound `PL_OUR_PI` + `^$`, and track upstream ISP prefixes before originating internal default.',
        'Interview Explanation: When asked how to prevent asymmetric routing drops in a dual-ISP active/active enterprise edge with two standalone perimeter firewalls, explain BOTH clean options: (a) place the HA firewall cluster *inside* the iBGP/edge router tier (using distinct SNAT pools per ISP or synchronized state behind the routers so edge asymmetry resolves cleanly before reaching the firewall), OR (b) run primary/backup (`LP 200` vs `LP 150` + ISP TE community/prepend) when single-pool state symmetry is mandatory.',
        'Preconditions & Platform Limits: Before requesting Full DFZ from two ISPs (`~2M` total paths in BGP table before best-path selection!), audit `show platform hardware qfp active infrastructure bqs` / `show platform resources` (`Cat8300`/`ASR1K`) or UADP SDM limits (`C9300` max ~32k–64k IPv4 routes; `C9500` UADP 3.0 ~256k IPv4; `C9500X` Q200 up to 2M+ depending on profile). Never turn on full DFZ on UADP 2.0/3.0 access/dist switches!',
        'Operational Risk Warning: Advertising `network 203.0.112.0 mask 255.255.254.0` dynamically via a volatile connected/OSPF route causes global ISP RFD/flap churn whenever an internal SVI bounces—always anchor PI announcements to a permanent `Null0` summary route. Never omit `^$` outbound to ISPs; an accidental prefix-list widening turns a 1 Gbps enterprise circuit into a global transit bottleneck in seconds.',
        'Deterministic Rollback: Save pre-change `show bgp summary`, `show ip route 0.0.0.0`, and `advertised-routes` snapshots. To revert an active/active or default-origination change without disconnecting ISPs, adjust `LOCAL_PREF` / `route-map` sequences and execute `clear ip bgp * soft in` / `soft out`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Dual-ISP Edge: Anti-Transit, Null0 Anchor, Conditional Default & LP Steering',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / 8500 / ASR1K)',
          code: `! === 1. Permanent Null0 Pull-Up Route Anchoring Owned /23 PI Block ===
ip route 203.0.112.0 255.255.254.0 Null0
!
ip prefix-list PL_OUR_PI seq 10 permit 203.0.112.0/23
ip prefix-list PL_OUR_PI seq 20 permit 203.0.112.0/24
ip prefix-list PL_OUR_PI seq 30 permit 203.0.113.0/24
!
ip prefix-list PL_ISP_ALIVE seq 10 permit 198.51.100.0/24
ip prefix-list PL_ISP_DEFAULT_CUST seq 10 permit 0.0.0.0/0
ip prefix-list PL_ISP_DEFAULT_CUST seq 20 permit 0.0.0.0/0 ge 8 le 24
!
ip as-path access-list 10 permit ^$
!
route-map RM_ISP_A_IN deny 10
 match rpki invalid
route-map RM_ISP_A_IN permit 20
 match ip address prefix-list PL_ISP_DEFAULT_CUST
 set local-preference 200
!
route-map RM_ISP_A_OUT permit 10
 match ip address prefix-list PL_OUR_PI
 match as-path 10
!
route-map RM_COND_DEF permit 10
 match ip address prefix-list PL_ISP_ALIVE
!
router bgp 65100
 bgp log-neighbor-changes
 bgp deterministic-med
 no bgp default ipv4-unicast
 address-family ipv4 unicast
  network 203.0.112.0 mask 255.255.254.0
  neighbor 192.0.2.1 remote-as 64512
  neighbor 192.0.2.1 activate
  neighbor 192.0.2.1 maximum-prefix 150000 80 restart 10
  neighbor 192.0.2.1 route-map RM_ISP_A_IN in
  neighbor 192.0.2.1 route-map RM_ISP_A_OUT out
  ! Conditional default to internal firewall/core ONLY when ISP-A prefix exists in BGP
  neighbor 10.255.0.10 remote-as 65100
  neighbor 10.255.0.10 activate
  neighbor 10.255.0.10 next-hop-self
  neighbor 10.255.0.10 default-originate route-map RM_COND_DEF
 exit-address-family`
        },
        {
          title: 'Anti-Transit Audit, Conditional Default Verification & Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast neighbors 192.0.2.1 advertised-routes
show bgp ipv4 unicast neighbors 10.255.0.10 advertised-routes | include 0.0.0.0
show ip route summary
!
! === Simulated IOS-XE CLI Output (offline model) ===
! EDGE-1# show bgp ipv4 unicast neighbors 192.0.2.1 advertised-routes
!    Network          Next Hop            Metric LocPrf Weight Path
! *> 203.0.112.0/23   0.0.0.0                  0         32768 i
! Total number of prefixes 1
!
! EDGE-1# show ip route summary
! Route Source    Networks    Subnets     Replicates  Overhead    Memory (bytes)
! bgp 65100       12400       109840      0           9779200     34224000
! ! Healthy Default+Customer table (~122k prefixes), strictly 1 prefix advertised to ISP-A!`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 192.0.2.1 advertised-routes` verifies strictly `Total number of prefixes 1` (`203.0.112.0/23`, Path `i`, zero leaked `ISP-B` routes), while `show ip route summary` confirms a clean ~122k Default+Customer footprint well below hardware TCAM exhaustion.',
      comparisonTable: {
        title: 'Dual-ISP Routing Table Architectures Compared',
        headers: ['Model', 'Approx. IPv4 Prefix Count', 'Traffic Engineering Visibility', 'Target Hardware Tier'],
        rows: [
          ['Default-Only (`0.0.0.0/0`)', '1–2 routes', 'Blind beyond directly connected ISP', 'Branch routers / Catalyst 9300/9500'],
          ['Default + ISP Customer Routes', '~50k–180k routes', 'Optimal for ISP peers without full DFZ cost', 'Catalyst 8300 / C9500 (UADP 3.0)'],
          ['Full Internet DFZ', '~950k–1.1M routes (+210k v6)', 'Complete global AS-Path & RPKI visibility', 'Catalyst 8500 / ASR1K / C9500X (Q200)'],
          ['Full DFZ + `table-map filter`', '1M BGP RIB / <50k HW FIB', 'Full BGP best-path eval, lean ASIC FIB', 'RAM-rich RR / hybrid edge routers']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After `ISP-A` fiber drops upstream past the carrier’s NTU (carrier NID stays physically up/up while ISP BGP goes down), `EDGE-1` keeps attracting 50% of outbound campus traffic into a blackhole',
          causes: [
            '`EDGE-1` advertised `0.0.0.0/0` unconditionally (`default-originate` without `route-map`) or redistributed a static default into OSPF without tracking ISP-A BGP reachability.'
          ],
          resolution: [
            'Attach `route-map RM_COND_DEF` (matching an actual ISP-learned route like `198.51.100.0/24` or tracking IP SLA/BGP peer) to `default-originate` / `default-information originate` so `EDGE-1` withdraws `0.0.0.0/0` immediately when `ISP-A` BGP drops.'
          ]
        },
        {
          symptom:
            'After turning up `ISP-B`, monitoring alerts show outbound traffic leaving `ISP-A` while inbound replies return via `ISP-B`, breaking stateful TCP flows at two standalone perimeter firewalls',
          causes: [
            'Outbound preferred `ISP-A` (`LOCAL_PREF 200`), while external ISPs preferred `ISP-B` inbound—and standalone firewalls behind each router held independent TCP state tables.'
          ],
          resolution: [
            'Place the HA stateful firewall cluster behind an L3 edge router tier using distinct ISP NAT pools OR align inbound/outbound preference (`LOCAL_PREF` + ISP TE community / `/24` split matching distinct NAT IPs per ISP).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must every dual-homed enterprise BGP edge anchor its public PI block to an internal `ip route ... Null0` static summary rather than relying purely on dynamically learned internal routes?',
          a: 'Without a static `Null0` pull-up route, if an internal OSPF subnet or LAN VLAN flaps, BGP withdraws the entire public `/23` or `/22` announcement globally across both ISPs—causing Internet-wide BGP churn and potential RFD suppression. The `Null0` route guarantees the public aggregate stays stable while silently discarding unallocated sub-space inside the block.',
          difficulty: 'Senior'
        },
        {
          q: 'Explain how a dual-homed enterprise accidentally becomes a free global transit AS between ISP-A and ISP-B, and name the exact two outbound filters that prevent it.',
          a: 'Because BGP advertises its best paths to every eBGP neighbor by default, if `EDGE-1` learns a prefix from `ISP-B` and wins best-path, it advertises that prefix to `ISP-A` unless blocked outbound. Prevent it with defense-in-depth: apply **both** `ip prefix-list` permitting strictly your owned PI/PA prefixes AND `ip as-path access-list permit ^$` (locally originated routes only) outbound on every ISP peering.',
          difficulty: 'Senior'
        },
        {
          q: 'When should a Principal Architect choose Default + ISP Customer Routes (`~120k`) over Full DFZ (`~1M`) on a dual-ISP WAN edge?',
          a: 'Default+Customer captures optimal direct-peering exits across each provider’s customer cone without overloading mid-tier hardware DRAM/TCAM (`C9500`, `C8300-1N1S-4T2X` base RAM) or waiting 60+ seconds for 2M paths to converge on reload. Choose Full DFZ only when you have >=2 Tier-1 transits plus IXP peering requiring granular multi-hop AS-Path/RPKI steering AND high-scale hardware (`C8500` / `ASR1K` / `C9500X`).',
          difficulty: 'Principal'
        },
        {
          q: 'Why does configuring `neighbor <internal> default-originate` without a `route-map` fail catastrophically during an upstream carrier partial outage?',
          a: 'Unconditional `default-originate` keeps advertising `0.0.0.0/0` into your internal network even if the router’s external ISP BGP session is down or stalled—attracting internal traffic straight to a dead border router. Pairing `default-originate route-map RM_TRACK` withdraws the internal default the instant the tracked upstream ISP route vanishes from the BGP RIB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build an Anti-Transit Dual-ISP Edge With `Null0` Anchor & Conditional Default',
        objectives: [
          'Prove `^$` + `PL_OUR_PI` blocks transit leakage between two simulated ISPs.',
          'Verify `default-originate route-map` withdraws internal `0.0.0.0/0` when `ISP-A` withdraws its beacon prefix.'
        ],
        steps: [
          'Connect `EDGE-1` to `ISP-A`, `ISP-B`, and `CORE-SW`; originate `203.0.112.0/23` anchored to `Null0`.',
          'Apply `RM_ISP_OUT` (`match prefix-list PL_OUR_PI` + `match as-path ^$`) and verify neither `ISP-A` nor `ISP-B` sees the other’s routes through `EDGE-1`.',
          'Drop `ISP-A`’s beacon route `198.51.100.0/24` and confirm `EDGE-1` immediately withdraws `0.0.0.0/0` from `CORE-SW`.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — Configuring a Basic BGP Network (Aggregate & Null0)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-basic-net-0.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Selective Route Download (Table-Map Filter)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-selective-download.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Best External Advertisement',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-best-external-0.html'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 13. rt-bgp-cloud-aws-azure-hybrid
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-cloud-aws-azure-hybrid',
      title: 'Enterprise BGP Over AWS Direct Connect & Azure ExpressRoute: Private/Public VIF, AS-Prepend & BFD Failover',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design deterministic hybrid-cloud BGP across AWS Direct Connect (100-prefix hard reset cap, 7224:7100–7300 communities) and Azure ExpressRoute (dual MSEE Private Peering, AS-Prepend/Local-Pref symmetry), with sub-second BFD failover and backup IPSec arbitration.',
      tags: ['IOS-XE 17.15', 'AWS Direct Connect', 'Azure ExpressRoute', 'BFD', 'Hybrid Cloud', 'BGP Communities'],
      overview:
        'Extending enterprise BGP into AWS Direct Connect (DX) and Azure ExpressRoute (ER) introduces strict cloud-provider control-plane quotas and routing behaviors that differ sharply from carrier MPLS. Advertising 101 prefixes over an AWS Private/Transit VIF drops the BGP session immediately into `Idle`; longest-prefix-match always overrides AWS DX preference communities (`7224:7300`); and pairing DX/ER with a backup Internet IPSec VPN creates hidden asymmetric return blackholes unless summarization and BGP preference match on both cloud and on-prem borders.',
      keyConcepts: [
        {
          term: 'AWS Direct Connect VIFs, Hard 100-Prefix Cap & `7224:*` Communities',
          detail:
            'AWS DX offers **Private VIF** (single VGW, ASN `64512` default), **Transit VIF** (DX Gateway -> Transit Gateway), and **Public VIF** (AWS public services using public ASN/IPs). CRITICAL LIMIT: AWS drops the Private/Transit VIF BGP session completely if you advertise **>100 prefixes**! Always summarize on-premises routes outbound (`aggregate-address ... summary-only`). Steer AWS->on-prem return traffic using AWS DX communities (`7224:7100` Low, `7224:7200` Med, `7224:7300` High LP) and regional scope (`7224:9100`/`9200`/`9300`).'
        },
        {
          term: 'Why Longest-Prefix Match Overrides AWS `7224:7300` & ExpressRoute Prepending',
          detail:
            'If Primary Link-A advertises aggregate `10.50.0.0/16` with `7224:7300` (High LP) while Backup Link-B (or a backup Site-to-Site IPSec VPN!) advertises more-specific `10.50.10.0/24` with `7224:7100` (Low LP), **BOTH AWS and Azure route `10.50.10.5` over Backup Link-B** because longest-prefix match precedes all BGP attributes! Keep exact prefix masks identical across Primary DX/ER and Backup VPN.'
        },
        {
          term: 'Azure ExpressRoute Dual-MSEE Peering & Prefix Quotas',
          detail:
            'Every ExpressRoute circuit delivers TWO redundant `/30` BGP peerings terminating on two independent Microsoft Enterprise Edge (MSEE) routers inside the carrier meet-me (`AS 12076` for Azure). Private Peering allows `200` routes (Standard) or `4,000–10,000` (Premium/FastPath), whereas Microsoft Peering accepts public prefixes only with strict RIR/route-filter validation. Steer Azure->on-prem return across dual ER circuits cleanly via **AS-Path prepending** from on-prem or ExpressRoute **Connection Weight** inside Azure.'
        },
        {
          term: 'BFD Over Direct Connect & ExpressRoute (`300ms x 3`)',
          detail:
            'Carrier Layer 2 Ethernet circuits into AWS/Azure often mask physical fiber cuts behind carrier NIDs (`up/up` stays green for 180s BGP Hold Time!). Enabling async BFD (`interval 300 min_rx 300 multiplier 3` = `900ms` detection on IOS-XE toward AWS DX and Azure MSEE) triggers sub-second BGP failover—note AWS/Azure typically require `300ms x 3` minimum timers (never `50ms`!).'
        },
        {
          term: 'Backup IPSec VPN Asymmetry & Stateful Firewall Traps',
          detail:
            'If DX/ER connects directly to an AWS TGW/Azure vHub while backup IPSec VPN lands on a separate firewall/VPN GW, advertising `/16` out DX and `/24` out VPN—or failing to adjust BGP LP/Weight symmetrically—sends outbound flows out DX and return flows back through the VPN firewall, dropping packets on `non-SYN` firewall checks.'
        }
      ],
      architectureDetails: [
        'Architecture: Aggregate on-premises blocks cleanly (`<=10–30` summaries) before advertising into AWS DX (`<100` limit!) or Azure ER; establish dual eBGP sessions with `bfd interval 300 min_rx 300 multiplier 3` (`neighbor ... fall-over bfd`); and ensure identical `/16` summary masks across primary DX/ER and backup IPSec VPN.',
        'Interview Explanation: Emphasize two cloud-specific BGP invariants: (1) Longest-Prefix Match ALWAYS beats BGP communities (`7224:7300`), AS-Path prepending, and Local-Pref—so a single forgotten `/24` leaked on a backup IPSec tunnel hijacks cloud return traffic off a 10G Direct Connect circuit; (2) AWS Private/Transit VIFs enforce a hard `100`-prefix ceiling that resets BGP (`Cease/Maximum Prefix`) instead of silently dropping route #101.',
        'Preconditions & Platform Limits: Before enabling BFD on Catalyst 8300/8500/9500 facing AWS DX or Azure MSEE, verify exact cloud timer floors (`300ms x 3` on AWS DX/Azure ExpressRoute MSEE; sub-100ms timers fail negotiation or flap under carrier micro-jitter). Confirm `send-community` is active toward AWS DX so `7224:7300` communities actually transmit.',
        'Operational Risk Warning: Applying `maximum-prefix` carelessly on on-prem routers without `aggregate-address ... summary-only` outbound causes an accidental internal OSPF redistribution burst to breach AWS’s 100-prefix limit, instantly tearing down your primary cloud production interconnect.',
        'Deterministic Rollback: Save pre-change `show bgp summary`, `advertised-routes`, and `bfd neighbors` snapshots. If an AS-Path prepend, DX community, or summary aggregate disrupts cloud reachability, revert the outbound `route-map` or `aggregate-address` stanza and execute `clear ip bgp <cloud-peer> soft out`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Hybrid Cloud BGP: AWS Direct Connect (`7224:7300`, Summary, BFD) & Azure ER',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / C8500 / ASR1K)',
          code: `interface TenGigabitEthernet0/0/0.100
 description AWS-DX-TRANSIT-VIF-PRIMARY
 encapsulation dot1Q 100
 ip address 169.254.10.2 255.255.255.252
 bfd interval 300 min_rx 300 multiplier 3
!
interface TenGigabitEthernet0/0/1.200
 description AZURE-ER-MSEE1-PRIMARY
 encapsulation dot1Q 200
 ip address 10.254.1.1 255.255.255.252
 bfd interval 300 min_rx 300 multiplier 3
!
ip prefix-list PL_ONPREM_SUMMARY seq 10 permit 10.0.0.0/8
ip prefix-list PL_ONPREM_SUMMARY seq 20 permit 172.16.0.0/12
!
route-map RM_AWS_DX_PRIMARY_OUT permit 10
 match ip address prefix-list PL_ONPREM_SUMMARY
 set community 7224:7300 additive
!
route-map RM_AZURE_ER_BACKUP_OUT permit 10
 match ip address prefix-list PL_ONPREM_SUMMARY
 set as-path prepend 65100 65100
!
router bgp 65100
 bgp log-neighbor-changes
 address-family ipv4 unicast
  ! Strict summary-only aggregation ensures NEVER exceeding AWS 100-prefix hard limit!
  aggregate-address 10.0.0.0 255.0.0.0 summary-only
  !
  ! AWS Direct Connect Peer (with send-community for 7224:7300 + BFD 300x3)
  neighbor 169.254.10.1 remote-as 64512
  neighbor 169.254.10.1 password 7 <REDACTED>
  neighbor 169.254.10.1 fall-over bfd
  neighbor 169.254.10.1 send-community
  neighbor 169.254.10.1 route-map RM_AWS_DX_PRIMARY_OUT out
  !
  ! Azure ExpressRoute MSEE-1 Peer (AS 12076 + BFD 300x3)
  neighbor 10.254.1.2 remote-as 12076
  neighbor 10.254.1.2 fall-over bfd
  neighbor 10.254.1.2 route-map RM_AZURE_ER_BACKUP_OUT out
 exit-address-family`
        },
        {
          title: 'Cloud BGP Prefix Count, BFD Session State & Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bfd neighbors details
show bgp ipv4 unicast neighbors 169.254.10.1 advertised-routes
show bgp ipv4 unicast neighbors 10.254.1.2 | include BGP state|BFD|Prefix
!
! === Simulated IOS-XE CLI Output (offline model) ===
! HYBRID-EDGE1# show bfd neighbors details | include 169.254.10.1|10.254.1.2|State|MinTx
! IPv4 Sessions
! NeighAddr          LD/RD         RH/RS     State     Int
! 169.254.10.1       11/4097       Up        Up        Te0/0/0.100
!  MinTxInt: 300000, MinRxInt: 300000, Multiplier: 3 (Detect time: 900 ms)
! 10.254.1.2         12/8194       Up        Up        Te0/0/1.200
!  MinTxInt: 300000, MinRxInt: 300000, Multiplier: 3 (Detect time: 900 ms)
!
! HYBRID-EDGE1# show bgp ipv4 unicast neighbors 169.254.10.1 advertised-routes
! *> 10.0.0.0/8       0.0.0.0 (aggregated)                 32768 i
! Total number of prefixes 1  (safely below AWS 100-prefix hard reset cap!)`
        }
      ],
      expected:
        'Simulated evidence: `show bfd neighbors details` verifies both AWS DX (`169.254.10.1`) and Azure MSEE (`10.254.1.2`) BFD sessions `Up` at `300 ms x 3 = 900 ms` detection, and `advertised-routes` confirms strict aggregation (`Total number of prefixes 1`) safely below AWS’s 100-prefix disconnect limit.',
      comparisonTable: {
        title: 'AWS Direct Connect vs Azure ExpressRoute BGP Behavior',
        headers: ['Parameter', 'AWS Direct Connect (Private/Transit VIF)', 'Azure ExpressRoute (Private Peering)'],
        rows: [
          ['Default Cloud ASN', '`64512` (customizable per TGW/DXGW)', '`12076` (Microsoft global ASN)'],
          ['On-Premises Prefix Limit', 'Hard `100` prefixes (drops BGP at #101!)', '`200` (Standard) / `4,000–10,000` (Premium)'],
          ['Inbound Return Steering', 'BGP communities (`7224:7100/7200/7300`) + prepend', 'AS-Path prepending + ExpressRoute Gateway Weight'],
          ['BFD Support & Minimums', 'Async BFD (`300ms x 3` default/recommended)', 'Async BFD (`300ms x 3` to dual MSEE routers)'],
          ['Redundancy Architecture', 'User-provisioned dual VIFs / DX locations', 'Mandatory Primary + Secondary MSEE per circuit']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'AWS Direct Connect Transit VIF drops BGP repeatedly with `%BGP-3-NOTIFICATION: received from neighbor 169.254.10.1 6/1 (Maximum Number of Prefixes Reached)` right after adding a new branch site',
          causes: [
            'Adding branch subnets pushed total advertised prefixes from 99 to 101, breaching AWS’s hard 100-prefix ceiling on Private/Transit VIFs.'
          ],
          resolution: [
            'Verify prefix count via `show bgp ipv4 unicast neighbors 169.254.10.1 advertised-routes`.',
            'Replace individual branch `/24` advertisements with regional supernets (`aggregate-address ... summary-only` + `PL_ONPREM_SUMMARY` outbound `prefix-list`) so total count stays well under `100`.'
          ]
        },
        {
          symptom:
            'Azure ExpressRoute Primary (`Circuit-A`) is tagged with lower cost/weight on-prem, yet Azure workloads continue returning via Backup `IPSec VPN` or `Circuit-B`',
          causes: [
            'Backup `IPSec VPN` or `Circuit-B` advertises more-specific `/24` branch subnets while `Circuit-A` advertises only `/16`—causing Azure longest-prefix-match to override AS-Path prepending and connection weight.'
          ],
          resolution: [
            'Compare exact received prefix masks inside the Azure ExpressRoute Route Table / Effective Routes (`az network vnet-gateway list-bgp-peer-status` / `learned-routes`) and match identical summary prefix lengths across `Circuit-A`, `Circuit-B`, and backup VPN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What happens operationally when an enterprise advertises prefix #101 over an AWS Direct Connect Private or Transit VIF, and how do you prevent it structurally?',
          a: 'AWS immediately sends a BGP `NOTIFICATION` (`Cease / Maximum Number of Prefixes Reached`) and tears down the entire Direct Connect BGP session until the advertised count drops to `<=100` and the session resets. Prevent it structurally by enforcing `aggregate-address ... summary-only` plus an explicit outbound `ip prefix-list` containing only supernet blocks (e.g., `<= 20` prefixes).',
          difficulty: 'Senior'
        },
        {
          q: 'On AWS Direct Connect, Link-A advertises `10.40.0.0/16` with `7224:7300` (High Preference) while Backup Link-B advertises `10.40.20.0/24` with `7224:7100` (Low Preference). Which link carries AWS return traffic to `10.40.20.5`, and why?',
          a: 'Backup Link-B carries 100% of traffic to `10.40.20.5`! Longest-Prefix Match (`/24 > /16`) ALWAYS takes precedence in IP routing before BGP `LOCAL_PREF`, `7224:7300` communities, or AS-Path prepending are ever compared.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Azure ExpressRoute deliver TWO `/30` BGP sessions per circuit to two MSEE routers, and why should you enable `bfd interval 300 min_rx 300 multiplier 3` on both?',
          a: 'Microsoft provisions dual active/active MSEE routers inside the ExpressRoute peering location so one router upgrade or maintenance window drops only one `/30` while the second MSEE continues forwarding. Because the L2 carrier circuit between your router and MSEE rarely drops physical link on upstream MSEE or carrier core faults, `300ms x 3` BFD detects a path loss in `900ms` instead of waiting 180 seconds for BGP Hold-Time.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can configuring `bfd interval 50 min_rx 50 multiplier 3` on an AWS Direct Connect or Azure ExpressRoute router cause unnecessary cloud failover flaps?',
          a: 'Cloud providers run BFD toward shared multi-tenant edge gateways (`MSEE` / `DX` endpoints) over carrier Ethernet paths with normal microsecond/millisecond jitter—AWS and Azure specify `300ms x 3` minimum intervals. Forcing `50ms x 3` (`150ms`) exceeds cloud gateway timers or trips false BFD timeouts during normal optical switching.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Cloud Summary Caps, DX Communities & 900ms BFD Failover',
        objectives: [
          'Aggregate granular campus `/24`s into a single supernet to stay below the 100-prefix cloud cap.',
          'Validate `7224:7300` community emission and `300ms x 3` BFD teardown speed.'
        ],
        steps: [
          'Inject 150 simulated `/24` OSPF routes into BGP and verify `aggregate-address 10.0.0.0 255.0.0.0 summary-only` reduces `advertised-routes` to `1` prefix.',
          'Apply `RM_AWS_DX_PRIMARY_OUT` (`set community 7224:7300`) with `send-community` and confirm `7224:7300` arrives on the simulated cloud peer.',
          'Enable `bfd interval 300 min_rx 300 multiplier 3` (`fall-over bfd`), drop the simulated carrier path via L2 VLAN shut, and verify `<1s` BFD-driven BGP withdrawal.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — Configuring BFD (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Support for BFD',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-sup-for-bfd.html'
        },
        {
          label: 'IETF RFC 5880 — Bidirectional Forwarding Detection (BFD)',
          url: 'https://www.rfc-editor.org/info/rfc5880/'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 14. rt-bgp-peer-templates-dynamic
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-peer-templates-dynamic',
      title: 'Peer Templates, Session vs Policy Inheritance, Dynamic BGP Neighbors (bgp listen range) & BMP Telemetry',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate repetitive per-neighbor BGP configs by decoupling template peer-session and template peer-policy inheritance (replacing rigid peer-groups), scale dynamic spokes via bgp listen range with max limits, and stream pre/post-policy BGP telemetry with BMP (RFC 7854).',
      tags: ['IOS-XE 17.15', 'Peer Templates', 'peer-session', 'peer-policy', 'Dynamic BGP', 'BMP', 'RFC 7854'],
      overview:
        'Large enterprise hubs with hundreds of DMVPN spokes, VRF tenants, or Route Reflector clients collapse operationally when engineers copy-paste identical neighbor stanzas or struggle with legacy `peer-group` limitations that tightly couple TCP session parameters with address-family policies. IOS-XE separates `template peer-session` and `template peer-policy` with multi-level inheritance, scales zero-touch hubs via `bgp listen range`, and streams raw pre-policy `Adj-RIB-In` visibility out-of-band using BGP Monitoring Protocol (BMP).',
      keyConcepts: [
        {
          term: 'Legacy `peer-group` vs Decoupled `peer-session` & `peer-policy` Templates',
          detail:
            'A legacy `peer-group` bundles session settings (`timers`, `ebgp-multihop`, `password`) together with outbound policies (`route-map`, `send-community`)—forcing every member to share identical outbound policy! Modern IOS-XE decouples them: `template peer-session` governs TCP/transport (`timers`, `bfd`, `ttl-security`, `update-source`) globally, while `template peer-policy` governs AF policies (`route-reflector-client`, `route-map`, `maximum-prefix`)—and IOS-XE still builds optimal dynamic `update-groups` automatically in the background!'
        },
        {
          term: 'Hierarchical Template Inheritance (`inherit peer-session` / `inherit peer-policy`)',
          detail:
            'Both `peer-session` and `peer-policy` support chained inheritance (`inherit peer-policy BASE_RR 1` -> child overrides specific knobs while inheriting defaults cleanly), with local neighbor commands overriding inherited templates (`more specific wins`). Note: `peer-policy` allows up to 7 inheritance levels per neighbor.'
        },
        {
          term: 'Dynamic BGP Neighbors (`bgp listen range` + `bgp listen limit`)',
          detail:
            'Instead of pre-configuring 500 DMVPN/IPSec/auto-scaling branch neighbor IPs, configure `bgp listen range 10.200.0.0/16 peer-group PG_SPOKES` (or `alternate-as` list for multi-ASN hubs) paired with `bgp listen limit 500` to cap total dynamic sessions and protect hub CPU/memory against rogue TCP connection floods.'
        },
        {
          term: 'BGP Monitoring Protocol (`BMP`, RFC 7854)',
          detail:
            '`bmp server 1` streams continuous TCP telemetry to an external collector (OpenBMP/GoBMP/Kentik) covering Peer Up/Down transitions, Route Monitoring (**Pre-Policy `Adj-RIB-In`** even for routes rejected by inbound filters!, **Post-Policy `Adj-RIB-In`**, and **Loc-RIB**), and periodic stats—eliminating both screen-scraping CLI and DRAM-heavy `soft-reconfiguration inbound`!'
        },
        {
          term: 'Dynamic Peer Group Coupling Caveat',
          detail:
            'In IOS-XE `bgp listen range <cidr> peer-group <name>` STILL requires referencing a `peer-group` wrapper (which itself can inherit `peer-session`/`peer-policy`), and dynamic neighbors always act passively (awaiting inbound TCP/179 SYN from spokes).'
        }
      ],
      architectureDetails: [
        'Architecture: Standardize all static iBGP/eBGP hubs on `template peer-session` + `template peer-policy` (never raw legacy `peer-group` alone), reserve `bgp listen range` + `bgp listen limit` + `TCP-AO`/MD5 + `maximum-prefix` for auto-scaling DMVPN/overlay spokes, and stream pre-policy `Adj-RIB-In` telemetry via BMP (`bmp server`).',
        'Interview Explanation: When asked why `template peer-session` + `template peer-policy` replaced `peer-group` in modern IOS-XE designs, highlight decoupling plus automatic update-groups: `peer-group` forced identical outbound policy and coupled TCP parameters with AF policies, whereas separate templates let you share TCP session hygiene across peers that need different AF policies while IOS-XE dynamically groups identical outbound policies into `update-groups` automatically.',
        'Preconditions & Platform Limits: Never deploy `bgp listen range 0.0.0.0/0` facing untrusted networks without strict `TCP-AO`/`password`, `ttl-security`, and `bgp listen limit <n>`—otherwise an attacker scanning TCP/179 can exhaust all dynamic neighbor slots (`bgp listen limit` default `100` on IOS-XE!). Verify BMP collector reachability over the out-of-band `Mgmt-vrf` (or isolated management path) so BMP traffic never interferes with production data paths.',
        'Operational Risk Warning: Editing a base `template peer-session` (e.g., changing `timers` or `password`) or `template peer-policy` (`capability`) cascades immediately to EVERY neighbor inheriting that template—potentially resetting dozens of live peers simultaneously if a capability-changing command is added.',
        'Deterministic Rollback: Inspect `show bgp ipv4 unicast template peer-policy` and `peer-session` inheritance trees before editing shared templates. Test edits on a canary `override` child template first, and roll back via `configure replace` or reverting the single line in the template stanza.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Decoupled Peer Templates, Dynamic Listen Range & BMP Telemetry',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8500 / ASR1K / C9500)',
          code: `router bgp 65100
 bgp log-neighbor-changes
 no bgp default ipv4-unicast
 bgp listen limit 250
 bgp listen range 10.200.0.0/16 peer-group PG_DYNAMIC_SPOKES
 !
 ! 1. Transport / Session Template (Timers, Loopback, BFD)
 template peer-session TS_IBGP_CORE
  remote-as 65100
  update-source Loopback0
  fall-over bfd
  timers 10 30
 exit-peer-session
 !
 ! 2. Address-Family Policy Templates (with Inheritance)
 template peer-policy TP_BASE_POLICY
  send-community both
  maximum-prefix 10000 80 restart 10
 exit-peer-policy
 !
 template peer-policy TP_RR_CLIENT
  inherit peer-policy TP_BASE_POLICY 1
  route-reflector-client
  soft-reconfiguration inbound
 exit-peer-policy
 !
 ! 3. Dynamic Spoke Peer-Group Wrapper
 neighbor PG_DYNAMIC_SPOKES peer-group
 neighbor PG_DYNAMIC_SPOKES remote-as 65200
 neighbor PG_DYNAMIC_SPOKES password 7 <REDACTED>
 !
 ! Static RR Client using decoupled templates
 neighbor 10.255.0.11 inherit peer-session TS_IBGP_CORE
 !
 ! 4. BMP Collector (Out-of-Band Pre-Policy + Post-Policy Telemetry)
 bmp server 1
  address 10.200.99.50 port-number 11019
  initial-delay 5
  stats-reporting-period 60
  activate
 !
 address-family ipv4 unicast
  neighbor PG_DYNAMIC_SPOKES activate
  neighbor PG_DYNAMIC_SPOKES maximum-prefix 500 80
  neighbor PG_DYNAMIC_SPOKES bmp-activate server 1
  neighbor 10.255.0.11 activate
  neighbor 10.255.0.11 inherit peer-policy TP_RR_CLIENT
  neighbor 10.255.0.11 bmp-activate server 1
 exit-address-family`
        },
        {
          title: 'Template Inheritance, Dynamic Neighbors & BMP Server Status With Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast template peer-policy TP_RR_CLIENT
show bgp ipv4 unicast summary | include Dynamic|10.200
show bgp bmp server 1
!
! === Simulated IOS-XE CLI Output (offline model) ===
! HUB-RTR1# show bgp ipv4 unicast summary | include 10.200|Dynamic
! *10.200.1.14     4 65200     412     409    912   0    0 02:14:08       12
! *10.200.1.15     4 65200     398     395    912   0    0 01:49:22       12
! Dynamically created based on a listen range command
! Dynamically created neighbors: 2, Subnet ranges: 1
!
! HUB-RTR1# show bgp bmp server 1
! BMP Server 1 (address: 10.200.99.50, port: 11019): UP (connected 3d08h)
!   Stats reporting period: 60s, Initial delay: 5s
!   Pre-policy Adj-RIB-In & Post-policy Adj-RIB-In streaming active`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast summary` marks auto-created dynamic peers `*10.200.1.14` and `*10.200.1.15` (`Dynamically created based on a listen range command`), while `show bgp bmp server 1` confirms `UP` TCP streaming of Pre-Policy and Post-Policy `Adj-RIB-In` to `10.200.99.50:11019`.',
      comparisonTable: {
        title: 'BGP Scaling & Telemetry Constructs Compared',
        headers: ['Construct', 'Primary Purpose', 'Inheritance / Flexibility', 'Scale / Safety Guardrail'],
        rows: [
          ['Legacy `peer-group`', 'Group identical outbound updates', 'Rigid (couples session + policy)', 'Still required for `bgp listen range`'],
          ['`template peer-session`', 'Standardize TCP/timers/BFD/source', 'Single-inheritance tree', 'Watch capability changes affecting all peers'],
          ['`template peer-policy`', 'Standardize AF filtering/RR/communities', 'Up to 7 inheritance levels', 'IOS-XE auto-optimizes `update-group`s'],
          ['`bgp listen range`', 'Zero-touch dynamic branch/spoke peers', 'Passive TCP listener per CIDR', 'Enforce `bgp listen limit` + auth + `max-prefix`'],
          ['`BMP` (`RFC 7854`)', 'Real-time pre/post-policy visibility', 'Per-neighbor or all-peers stream', 'Replaces DRAM-costly `soft-reconfiguration`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'New branch spoke `10.200.5.9` fails to form dynamic BGP with `HUB-RTR1` even though `10.200.0.0/16` matches `bgp listen range` and TCP/179 is open',
          causes: [
            'Total dynamic peers reached `bgp listen limit` (default `100` if unspecified), OR spoke `10.200.5.9` runs a different ASN than `PG_DYNAMIC_SPOKES remote-as 65200` without `alternate-as` configured.'
          ],
          resolution: [
            'Check `show bgp summary | include Dynamically` and `show logging | include BGP-3-DYNAMIC|LIMIT`.',
            'Raise `bgp listen limit <n>` appropriately or add `alternate-as` under `bgp listen range` for multi-ASN dynamic spokes.'
          ]
        },
        {
          symptom:
            'Engineers need to verify why an upstream ISP prefix was dropped by an inbound `route-map`, yet `soft-reconfiguration inbound` is disabled to preserve router DRAM',
          causes: [
            'Without `soft-reconfiguration inbound` or BMP, IOS-XE discards rejected pre-policy updates immediately after evaluation.'
          ],
          resolution: [
            'Enable `bmp server` + `bmp-activate` on critical peers to stream Pre-Policy `Adj-RIB-In` directly to a BMP analytics server (`GoBMP`/`OpenBMP`) with negligible router DRAM cost.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why did Cisco introduce `template peer-session` and `template peer-policy` when `peer-group` already existed?',
          a: 'Legacy `peer-group` coupled TCP session parameters together with address-family policies and forced every member to share the identical outbound policy. Separating `peer-session` (TCP/transport) from `peer-policy` (AF filtering/RR/communities) allows flexible multi-level inheritance while IOS-XE dynamically forms optimal internal `update-groups` behind the scenes.',
          difficulty: 'Senior'
        },
        {
          q: 'What security and capacity risk arises if an engineer deploys `bgp listen range 10.0.0.0/8 peer-group SPOKES` on a hub router without additional guardrails?',
          a: 'Any host inside `10.0.0.0/8` probing TCP/179 can trigger BGP socket/FSM allocation, exhausting dynamic neighbor slots (`bgp listen limit`) or injecting bogus routes if authentication (`password`/`TCP-AO`) and `maximum-prefix` are omitted. Always narrow the CIDR, enforce authentication + `bgp listen limit`, and apply strict `maximum-prefix` and inbound prefix-lists on the peer-group.',
          difficulty: 'Senior'
        },
        {
          q: 'How does BGP Monitoring Protocol (BMP, RFC 7854) give network architects better visibility than `show bgp ... received-routes` without consuming massive router DRAM?',
          a: 'Enabling `soft-reconfiguration inbound` stores a full duplicate `Adj-RIB-In` in router DRAM. BMP instead mirrors raw pre-policy UPDATEs (including routes subsequently rejected by your inbound `route-map`!) plus post-policy routes and stats out-of-band over TCP to an external collector—keeping router DRAM lean while preserving full historical auditability.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does a router configured with `bgp listen range` never initiate an outbound TCP SYN to a spoke even after learning the spoke’s IP in the routing table?',
          a: 'Dynamic BGP neighbors created via `bgp listen range` operate strictly in passive listener mode (`transport connection-mode passive` semantics)—the hub waits for remote spokes to initiate TCP/179 into the listening subnet rather than polling every IP inside a `/16` prefix.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Convert Legacy Peer-Groups to Inherited Templates, Dynamic Listen Range & BMP',
        objectives: [
          'Build inherited `peer-session` and `peer-policy` templates and verify via `show bgp template`.',
          'Bring up dynamic BGP spokes via `bgp listen range` and confirm `Dynamically created` status.'
        ],
        steps: [
          'Create `TS_IBGP_CORE` and two-tier `TP_BASE_POLICY -> TP_RR_CLIENT`; attach to `R2` and check `show bgp ipv4 unicast template peer-policy TP_RR_CLIENT`.',
          'Configure `bgp listen range 10.200.0.0/24 peer-group PG_DYNAMIC_SPOKES` + `bgp listen limit 50` on `HUB-R1` and connect `SPOKE-1` passively.',
          'Verify `show bgp summary` marks `SPOKE-1` with `*` (`Dynamically created`) and inspect `show bgp ipv4 unicast update-group`.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Dynamic Neighbors',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp-dynamic-neighbors.html'
        },
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — Configuring BGP Monitoring Protocol (BMP, IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bgp_monitoring_protocol.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — Configuring BGP Peer Templates & Neighbor Grouping',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-neighbor-0.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 15. rt-bgp-vrf-leaking-conditional
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-vrf-leaking-conditional',
      title: 'VRF-Lite BGP Import/Export Route-Targets, Conditional Advertisement (advertise-map) & Conditional Injection',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Leak selective shared-service subnets cleanly across VRF-Lite instances via BGP Route-Targets + import/export maps without static global-table hairpins, and engineer failover via BGP Conditional Advertisement (non-exist-map) and Conditional Route Injection (inject-map).',
      tags: ['IOS-XE 17.15', 'VRF-Lite', 'Route Leaking', 'Route-Target', 'advertise-map', 'inject-map', 'Conditional BGP'],
      overview:
        'Modern segmented campuses and multi-tenant WAN edges rely on VRF-Lite to isolate Corp, OT, Guest, and Shared-Services without running full MPLS cores—yet leaking specific DNS/AD/backup subnets cleanly across VRFs via static `ip route vrf ... global` entries creates fragile asymmetric routing loops. Using BGP VRF `route-target import/export` with `import map`/`export map` leaks routes deterministically inside a single chassis, while BGP Conditional Advertisement (`advertise-map` + `non-exist-map`) and Conditional Route Injection (`bgp inject-map`) automate backup prefix announcement and granular traffic engineering.',
      keyConcepts: [
        {
          term: 'VRF-Lite BGP Route-Target Leaking (`rd` + `route-target` + `import/export map`)',
          detail:
            'Within a single IOS-XE router (`Catalyst 9500` or `C8300` without MPLS!), defining `rd` + `route-target export/import` under `vrf definition` lets `router bgp` copy selected VPNv4-tagged prefixes cleanly between `vrf CORP` and `vrf SHARED` in control-plane RIB—while `import map` and `export map` strictly whitelist ONLY shared-service `/24` or `/32` prefixes instead of leaking entire VRFs!'
        },
        {
          term: 'Why BGP RT Leaking Beats Static `ip route vrf A ... global` Hacks',
          detail:
            'Static inter-VRF leaking requires manual static mirror entries on every box, drops dynamically when upstream interfaces change without extra tracking, and breaks if overlapping IPs exist. BGP RT leaking dynamically tracks originating interface/BGP liveness and enforces strict `route-map` policy boundaries in both directions (remember: **both** VRFs need return visibility!).'
        },
        {
          term: 'BGP Conditional Advertisement (`advertise-map` + `non-exist-map` / `exist-map`)',
          detail:
            '`neighbor <backup-isp> advertise-map RM_ADV_PREFIX non-exist-map RM_TRACK_PRIMARY` suppresses `RM_ADV_PREFIX` toward `<backup-isp>` **as long as** the route matched by `RM_TRACK_PRIMARY` exists in the local **BGP RIB**! The moment the primary ISP withdraws that tracked route, BGP automatically begins advertising the backup prefix (or vice-versa with `exist-map`).'
        },
        {
          term: 'Crucial `non-exist-map` Gotcha: BGP Loc-RIB ONLY (Not IGP RIB!)',
          detail:
            '`non-exist-map` evaluates prefixes strictly inside the **BGP table** (`show bgp`), NOT static routes or OSPF/EIGRP-only routes unless redistributed/injected into BGP! Also, `RM_TRACK_PRIMARY` must match an **exact** prefix via `ip prefix-list` (not an arbitrary wide range with `le`/`ge` in many IOS-XE parser versions—keep the tracked prefix exact!).'
        },
        {
          term: 'BGP Conditional Route Injection (`bgp inject-map ... exist-map [copy-attributes]`)',
          detail:
            'When holding only a `/22` aggregate from an upstream router yet needing to announce a more-specific `/24` internally or to one ISP ONLY while a specific tracking/parent condition exists in BGP, `bgp inject-map RM_INJECT exist-map RM_EXIST` dynamically synthesizes the `/24` inside BGP without static `Null0` clutter.'
        }
      ],
      architectureDetails: [
        'Architecture: Use BGP `route-target` + `import map` / `export map` for intra-router VRF-Lite shared-service leaking (checking if security policy demands routing through an NGFW instead—BGP leaking bypasses firewall inspection!); use `advertise-map ... non-exist-map` for clean active/cold-standby WAN backup prefix announcements.',
        'Interview Explanation: When asked why an engineer’s `neighbor ... advertise-map ADV non-exist-map TRACK` keeps advertising to the backup ISP even though the primary OSPF/static default is healthy, reveal the #1 trap: `non-exist-map` checks ONLY the **BGP table** (`Loc-RIB`), NOT the IP routing table! If the tracked prefix exists only in OSPF or static routing without entering BGP, BGP thinks it is absent and triggers the backup advertisement permanently.',
        'Preconditions & Platform Limits: Before leaking routes between VRFs on Catalyst 9300/9500 (`UADP`), verify `vrf definition` supports `address-family ipv4` + `rd` + `route-target` under your license (`Network Advantage`) and remember VRF-to-VRF leaking bypasses external stateful firewalls—never leak `GUEST` directly into `CORP` without an inline NGFW or strict ACL! For `non-exist-map` / `inject-map`, remember IOS-XE evaluates the BGP scanner (`60s` default or event-triggered per release), so failover is slower (`~5–60s`) than pre-advertised `LOCAL_PREF` + `AS-Path prepend`.',
        'Operational Risk Warning: Configuring `route-target import 65100:100` on `vrf CORP` **without** an `import map` pulls EVERY prefix exported by `65100:100` into `vrf CORP`—potentially exposing internal management subnets or overlapping IP ranges across tenants.',
        'Deterministic Rollback: Save `show bgp vpnv4 unicast all` and `show ip route vrf <vrf>` baselines before enabling leaking. Revert unintended leaked prefixes instantaneously by removing the `route-target import` / `import map` line inside `vrf definition`; disable conditional advertisement cleanly with `no neighbor ... advertise-map ...`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE VRF-Lite BGP Route-Target Leaking & Conditional Advertisement',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. VRF-Lite Route-Target Leaking (CORP <-> SHARED_SVC Only) ===
ip prefix-list PL_SHARED_DNS seq 10 permit 10.200.50.0/24
ip prefix-list PL_CORP_USERS seq 10 permit 10.10.0.0/16
!
route-map RM_IMP_FROM_SHARED permit 10
 match ip address prefix-list PL_SHARED_DNS
!
route-map RM_IMP_FROM_CORP permit 10
 match ip address prefix-list PL_CORP_USERS
!
vrf definition CORP
 rd 65100:10
 address-family ipv4
  route-target export 65100:10
  route-target import 65100:50
  import map RM_IMP_FROM_SHARED
 exit-address-family
!
vrf definition SHARED_SVC
 rd 65100:50
 address-family ipv4
  route-target export 65100:50
  route-target import 65100:10
  import map RM_IMP_FROM_CORP
 exit-address-family
!
! === 2. BGP Conditional Advertisement (Backup ISP Only When Primary Prefix Vanishes) ===
ip prefix-list PL_BACKUP_ADV seq 10 permit 203.0.113.0/24
ip prefix-list PL_PRIMARY_WATCH seq 10 permit 198.51.100.0/24
!
route-map RM_ADV_TO_BACKUP permit 10
 match ip address prefix-list PL_BACKUP_ADV
!
route-map RM_WATCH_PRIMARY permit 10
 match ip address prefix-list PL_PRIMARY_WATCH
!
router bgp 65100
 address-family ipv4 vrf CORP
  redistribute connected
  neighbor 192.0.2.5 remote-as 64520
  neighbor 192.0.2.5 advertise-map RM_ADV_TO_BACKUP non-exist-map RM_WATCH_PRIMARY
 exit-address-family
!
 address-family ipv4 vrf SHARED_SVC
  redistribute connected
 exit-address-family`
        },
        {
          title: 'VRF-Lite Leaked Routes & Conditional Advertisement State With Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip route vrf CORP 10.200.50.0
show bgp vpnv4 unicast all 10.200.50.0/24
show bgp vrf CORP ipv4 unicast neighbors 192.0.2.5 | include Condition|Advertised
!
! === Simulated IOS-XE CLI Output (offline model) ===
! DIST-SW1# show ip route vrf CORP 10.200.50.0
! Routing Table: CORP
! Routing entry for 10.200.50.0/24
!   Known via "bgp 65100", distance 20, metric 0 (connected), type external
!   Redistributing via bgp 65100
!   Routing Descriptor Blocks:
!   * directly connected, via Vlan50 (SHARED_SVC)
!
! DIST-SW1# show bgp vrf CORP ipv4 unicast neighbors 192.0.2.5 | include Condition
!   Condition-map RM_WATCH_PRIMARY, Advertise-map RM_ADV_TO_BACKUP, status: Withdraw
! ! Status 'Withdraw' confirms primary beacon 198.51.100.0/24 IS present in BGP RIB!`
        }
      ],
      expected:
        'Simulated evidence: `show ip route vrf CORP 10.200.50.0` proves `SHARED_SVC` subnet `10.200.50.0/24` leaked directly into `vrf CORP` via BGP Route-Target `65100:50` (`import map RM_IMP_FROM_SHARED`), while `Condition-map RM_WATCH_PRIMARY` reports `status: Withdraw`, proving `203.0.113.0/24` stays suppressed on the cold-standby ISP until `198.51.100.0/24` disappears from the BGP table.',
      comparisonTable: {
        title: 'VRF Leaking & Conditional BGP Engineering Techniques',
        headers: ['Technique', 'Mechanism', 'Key Requirement', 'Primary Use Case / Caveat'],
        rows: [
          ['BGP RT + `import map` (VRF-Lite)', 'Local VPNv4 RT import/export inside BGP', '`rd`, `route-target`, bidirectional `import map`', 'Clean intra-router shared services (bypasses FW!)'],
          ['Static `ip route vrf ... global`', 'Cross-table static recursive pointer', 'Manual static mirror in reverse table', 'Fragile; lacks dynamic health tracking'],
          ['`advertise-map` + `non-exist-map`', 'Suppresses backup route while beacon up', 'Tracked beacon MUST live in BGP Loc-RIB', 'Active/cold-standby WAN failover (`5–60s` scan)'],
          ['`bgp inject-map` + `exist-map`', 'Synthesizes `/24` out of `/22` aggregate', '`inject-map` sets `ip address` + `route-source`', 'Granular inbound `/24` steering while parent exists']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`vrf CORP` imports `10.200.50.0/24` from `vrf SHARED_SVC` cleanly (`show ip route vrf CORP` displays it), yet pings from `CORP` hosts to `10.200.50.10` fail silently',
          causes: [
            'Leaking was configured unidirectionally—`vrf SHARED_SVC` lacked `route-target import 65100:10` (`import map RM_IMP_FROM_CORP`) so `SHARED_SVC` has no return route back to `CORP`!'
          ],
          resolution: [
            'Inspect `show ip route vrf SHARED_SVC <corp-client-ip>` to verify reverse reachability.',
            'Add symmetrical `route-target export/import` + `import map` on `vrf SHARED_SVC` (or verify firewall policy if an inline firewall handles return routing).'
          ]
        },
        {
          symptom:
            '`neighbor 192.0.2.5 advertise-map RM_ADV_TO_BACKUP non-exist-map RM_WATCH_PRIMARY` reports `status: Advertise` permanently even though primary `198.51.100.0/24` is reachable via OSPF',
          causes: [
            '`198.51.100.0/24` sits in the OSPF/static RIB only—not in the **BGP Loc-RIB**—so `non-exist-map` evaluates it as missing (`non-existent`), OR the tracked prefix-list uses a loose range instead of an exact prefix.'
          ],
          resolution: [
            'Verify `show bgp vrf CORP ipv4 unicast 198.51.100.0/24` exists as a valid BGP route in the exact prefix length specified in `PL_PRIMARY_WATCH`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does leaking `SHARED_SVC` (`10.200.50.0/24`) into `vrf CORP` via `route-target import` still leave `CORP -> SHARED_SVC` broken until `SHARED_SVC` also imports `CORP`?',
          a: 'BGP Route-Target leaking inside a VRF only imports destination reachability into that VRF’s FIB; it does NOT rewrite source IPs or inject stateful reverse-path entries! Unless `vrf SHARED_SVC` also imports `CORP`’s user prefix via `route-target import` + `import map` (or points to a shared stateful firewall), return packets fail reverse lookup and drop.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must a principal architect ask "Should this VRF leak happen inside the Catalyst 9500 BGP RIB or pass through an NGFW?" before configuring `import map`?',
          a: 'BGP Route-Target leaking exchanges traffic directly inside ASIC hardware at line rate, completely bypassing stateful firewall inspection, IPS, and Zero-Trust logging. Only leak low-risk shared infrastructure (or strictly pair with dedicated VRFs/ACLs) when hardware firewall traversal is explicitly unnecessary.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the #1 bug when configuring BGP Conditional Advertisement (`non-exist-map`), and how do you verify whether `RM_ADV` is currently suppressed or active?',
          a: '`non-exist-map` checks **only** the BGP Loc-RIB (not OSPF/EIGRP/static RIB!) and requires an exact prefix match. Verify real-time state with `show bgp ipv4 unicast neighbors <ip> | include Condition`: `status: Withdraw` means the primary beacon exists and the backup prefix is safely suppressed; `status: Advertise` means the beacon vanished and backup advertisement is active.',
          difficulty: 'Principal'
        },
        {
          q: 'In what scenario would you use `bgp inject-map ... exist-map` instead of simply adding a static `ip route 203.0.113.0 255.255.255.0 Null0` and `network` statement?',
          a: '`bgp inject-map` dynamically injects a more-specific `/24` into BGP **only** while its covering aggregate and parent source prefix remain healthy in BGP (`exist-map`), and automatically withdraws the `/24` if the upstream exit fails—whereas a static `Null0` + `network` keeps announcing the `/24` unconditionally even if your transit link toward that block died.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Leak Shared Services Between VRF-Lite VRFs & Test `non-exist-map` Failover',
        objectives: [
          'Configure symmetric BGP RT leaking between `CORP` and `SHARED_SVC` with narrow `import map` filters.',
          'Validate `status: Withdraw -> Advertise` transition on `advertise-map ... non-exist-map`.'
        ],
        steps: [
          'Build `vrf CORP` and `vrf SHARED_SVC` with distinct `rd` and `route-target`s + `import map` permitting ONLY `10.200.50.0/24` and `10.10.0.0/16`; confirm full ping while keeping `10.99.0.0/16` isolated.',
          'Attach `advertise-map RM_ADV_TO_BACKUP non-exist-map RM_WATCH_PRIMARY` toward `BACKUP-ISP` while `198.51.100.0/24` arrives via `PRIMARY-ISP`; verify `status: Withdraw`.',
          'Withdraw `198.51.100.0/24` from `PRIMARY-ISP` and confirm `BACKUP-ISP` receives `203.0.113.0/24` once `status: Advertise` engages.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — Configuring Multi-VRF CE (VRF-Lite, IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_multi_vrf_ce.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP VRF Conditional Advertisement',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-vrf-conditional-adv.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Event-Driven VPN Import',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-event-vpn-import-0.html'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // 16. rt-bgp-triage-missing-routes
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    bgpWanSub,
    {
      id: 'rt-bgp-triage-missing-routes',
      title: 'Systematic BGP Triage: Received vs Accepted vs Installed, Next-Hop Unreachable, RIB-Failure & RPKI Invalid',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute a deterministic 4-stage BGP missing-route triage pipeline from wire/Adj-RIB-In through inbound policy/RPKI/AS-loop gates, best-path/NHT eligibility, and RIB-Failure (including bgp suppress-inactive caveats) down to CEF/FED hardware ASIC tables.',
      tags: ['IOS-XE 17.15', 'BGP Troubleshooting', 'RIB-Failure', 'suppress-inactive', 'RPKI Invalid', 'Next-Hop Unreachable'],
      overview:
        'When an application team reports "BGP is Established, yet subnet `198.51.100.0/24` is missing from the routing table," random guessing (`clear ip bgp *`) both causes unnecessary outages and destroys diagnostic evidence. Senior IOS-XE engineers trace missing BGP prefixes cleanly across four strict checkpoints: (1) Did the peer advertise it (`Adj-RIB-In`)? (2) Did inbound policy, AS-loop, or RPKI drop/flag it? (3) Did it lose best-path or show `(inaccessible)` next-hop? (4) Did a lower-AD static/OSPF route trigger `r` (`RIB-failure`)—and is `bgp suppress-inactive` silently hiding it from downstream peers?',
      keyConcepts: [
        {
          term: 'Stage 1 (Wire & `Adj-RIB-In`): Did the Peer Even Send the Prefix?',
          detail:
            'Run `show bgp ipv4 unicast neighbors <peer> received-routes` (if `soft-reconfiguration inbound` or check BMP collector) or run a narrowly filtered `debug ip bgp updates <acl>` + `clear ip bgp <peer> soft in` for the single prefix. If the sender’s `advertised-routes` omits it, debug the **sender’s** outbound `route-map`, `no-export`/`no-advertise` community, or iBGP split-horizon!'
        },
        {
          term: 'Stage 2 (Inbound Acceptance Gates): Policy Deny, AS-Loop, RPKI `Invalid` & Dampening',
          detail:
            'If received on the wire yet absent from `show bgp <prefix>`, IOS-XE rejected it during inbound parsing for one of four reasons: (a) denied by inbound `prefix-list`/`route-map`; (b) own ASN present in `AS_PATH` (`AS-PATH contains our own AS`); (c) `ORIGINATOR_ID` / `CLUSTER_LIST` RR loop match; or (d) missing mandatory transitive attribute / malformed path.'
        },
        {
          term: 'Stage 3 (BGP Table Eligibility): Next-Hop `(inaccessible)` & RPKI `I` Flag',
          detail:
            'If `show bgp <prefix>` displays the entry **without `>` (best)** or **`*` (valid)**, inspect the line directly under the `AS_PATH`: `(inaccessible)` means Next-Hop Tracking failed to resolve the BGP `NEXT_HOP` IP in the global/VRF RIB (fix IGP or `next-hop-self`!); `I` (`Invalid`) means RPKI ROV invalidated it (excluded from best-path unless `allow-invalid`); `d` (`dampened`) means RFD suppressed it.'
        },
        {
          term: 'Stage 4 (RIB & Hardware FIB): `r` (`RIB-Failure`) & the `bgp suppress-inactive` Trap',
          detail:
            'Status code `r` (`RIB-failure`) in `show bgp` means BGP elected the route as valid/best (`*r>`), tried to install it into `show ip route`, and failed—99% of the time because a **lower Administrative Distance** route (Static AD `1`, OSPF AD `110`, EIGRP AD `90`) already occupies `show ip route` (`110 < iBGP 200`). CRITICAL TRAP: By default IOS-XE STILL advertises `r` routes to BGP peers—EXCEPT if `bgp suppress-inactive` is configured, which blocks advertising ANY `r` route!'
        },
        {
          term: 'Stage 5 (Control-to-Hardware Consistency): `show ip cef` vs `FED`/`QFP`',
          detail:
            'If `show ip route` shows the BGP entry cleanly yet traffic still blackholes, run `show ip cef <prefix> detail` and `show platform software fed switch active ip route <prefix> detail` (`C9500`) / `show platform hardware qfp active feature cef prefix` (`C8300/ASR1K`) plus `show consistency-checker l3 ipv4` to isolate RIB-to-ASIC hardware sync faults.'
        }
      ],
      architectureDetails: [
        'Architecture: Adopt the 4-stage top-down BGP verification flow (`Adj-RIB-In -> Loc-RIB flags [*, >, I, d, r] -> Global/VRF RIB -> CEF/FED ASIC`) and keep `bgp log-neighbor-changes` + BMP pre-policy telemetry active so silent drops are auditable without enabling `soft-reconfiguration inbound` on full tables.',
        'Interview Explanation: When an engineer sees `r>` (`RIB-failure`) next to a prefix in `show bgp`, clarify two common misconceptions: (1) `r` is rarely an error—it usually just means OSPF (`AD 110`) or a static route (`AD 1`) beat iBGP (`AD 200`) in the RIB; (2) check immediately with `show bgp ipv4 unicast rib-failure` to verify the exact reason (`Higher admin distance` vs `Hardware FIB full`), and verify whether `bgp suppress-inactive` is configured because `suppress-inactive` stops that `r` route from propagating to other peers!',
        'Preconditions & Platform Limits: Before running `debug ip bgp updates` on a router carrying a 950k DFZ table, **ALWAYS** bind it to a narrow `access-list` matching ONLY the single `/24` prefix—unfiltered `debug ip bgp updates` on a full-table router can wedge IOSd CPU and drop live sessions! On Catalyst 9300/9500, always inspect `show bgp rib-failure` for `FIB full` / `TCAM resource` alerts if scaling past `>32k–256k` routes.',
        'Operational Risk Warning: Never clear all BGP peers (`clear ip bgp *`) during missing-route triage; hard resets wipe healthy sessions and obscure whether the failure was `Adj-RIB-In`, `(inaccessible)`, `RPKI Invalid`, or `RIB-failure`. Likewise, never raise OSPF AD above 200 blindly to "fix" an `r` flag—fix the redistribution/IGP overlap cleanly instead.',
        'Deterministic Rollback: Document `show bgp <prefix>`, `show bgp rib-failure`, and `show ip route <prefix>` before touching policy or AD settings. Revert temporary targeted debugs immediately (`undebug all`) and adjust policies cleanly via `clear ip bgp <peer> soft in` / `soft out`.'
      ],
      cliConfigs: [
        {
          title: 'Systematic 4-Stage BGP Triage Command Playbook',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / C9500)',
          code: `! === Stage 1: Verify Peer Health & Advertised/Received State ===
show bgp ipv4 unicast summary
! (Check BMP collector or narrow debug if soft-reconfig off):
access-list 199 permit ip host 198.51.100.0 host 255.255.255.0
debug ip bgp updates 199 in
clear ip bgp 192.0.2.1 soft in
! IMMEDIATELY after observing 1 update cycle:
undebug all
!
! === Stage 2 & 3: Inspect Loc-RIB Flags (*, >, I, d, r, inaccessible) ===
show bgp ipv4 unicast 198.51.100.0/24
show bgp ipv4 unicast rpki table | include 198.51.100
!
! === Stage 4: Isolate RIB-Failure, Suppress-Inactive & Hardware FIB ===
show bgp ipv4 unicast rib-failure
show ip route 198.51.100.0 255.255.255.0
show ip cef 198.51.100.0/24 detail
show consistency-checker l3 ipv4`
        },
        {
          title: 'Diagnosing RIB-Failure (`r>`), Inaccessible Next-Hop & Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === Simulated IOS-XE CLI Output (offline model) ===
! CORE-RTR1# show bgp ipv4 unicast 198.51.100.0/24
! BGP routing table entry for 198.51.100.0/24, version 8819
! Paths: (2 available, best #1, table default, RIB-failure(17))
!   64512
!     192.0.2.1 (metric 15) from 10.255.0.101 (10.255.0.101)
!       Origin IGP, localpref 200, valid, internal, best
!       rx pathid: 0, tx pathid: 0x0
!   64520
!     198.18.0.2 (inaccessible) from 10.255.0.102 (10.255.0.102)
!       Origin IGP, localpref 100, valid, internal
!
! CORE-RTR1# show bgp ipv4 unicast rib-failure
! Network            Next Hop                      RIB-failure   RIB-failure Reason
! 198.51.100.0/24    192.0.2.1                     Yes           Higher admin distance
! ! Root cause: OSPF (AD 110) or Static (AD 1) holds 198.51.100.0/24 over iBGP (AD 200)!`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` exposes BOTH issues cleanly—Path #2 lost at Step 0 due to `(inaccessible)` next-hop `198.18.0.2`, while Path #1 won best (`RIB-failure(17)`) yet failed RIB insertion, confirmed by `show bgp ipv4 unicast rib-failure` as `Higher admin distance` (OSPF/Static beating iBGP AD `200`).',
      comparisonTable: {
        title: 'BGP Missing-Route Failure Signatures & Definitive Fixes',
        headers: ['Observed Signature', 'BGP Stage Where Blocked', 'Most Probable Root Cause', 'Definitive Corrective Action'],
        rows: [
          ['Prefix completely absent in `show bgp`', 'Stage 1/2 (Wire / Inbound Policy)', 'Denied by `route-map`/AS-loop/RR `cluster-id` or sender suppressed', 'Check sender `advertised-routes`, `no-export`, BMP, or narrow `debug updates`'],
          ['Valid `*` missing; shows `(inaccessible)`', 'Stage 3 (Step 0 NHT Gate)', 'BGP `NEXT_HOP` IP missing from IGP RIB', 'Enable `next-hop-self` on ASBR or fix IGP transit reachability'],
          ['Prefix marked `I` (RPKI Invalid)', 'Stage 3 (Origin Validation)', 'Origin ASN or mask violates RIR ROA `maxLength`', 'Fix RIR ROA (`maxLength`) or check `RM_IN` RPKI policy'],
          ['Prefix marked `r>` (`RIB-failure`)', 'Stage 4 (BGP-to-RIB Install)', 'Lower-AD static/OSPF route OR hardware FIB full', 'Run `show bgp rib-failure`; clear static overlap or free TCAM'],
          ['`show ip route` valid, traffic drops', 'Stage 5 (RIB-to-FIB/ASIC)', 'CEF adjacency stale or UADP/QFP hardware skew', 'Inspect `show ip cef ... detail` & `show consistency-checker l3 ipv4`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A core router shows `*r> 198.51.100.0/24` in `show bgp`, yet downstream eBGP/iBGP peers stop receiving `198.51.100.0/24` from this core router',
          causes: [
            '`bgp suppress-inactive` is configured under `router bgp`—causing IOS-XE to stop advertising any BGP prefix currently marked `r` (`RIB-failure`) due to a lower-AD static or OSPF route in the RIB.'
          ],
          resolution: [
            'Inspect `show running-config | include suppress-inactive` and `show bgp rib-failure`.',
            'Remove the stale overlapping static/OSPF route (so BGP installs cleanly into RIB) OR remove `bgp suppress-inactive` if advertising non-BGP-active prefixes is intentional.'
          ]
        },
        {
          symptom:
            'An eBGP ISP peer confirms `show bgp neighbors <us> advertised-routes` sends `203.0.113.0/24`, yet `show bgp 203.0.113.0/24` on our router returns `% Network not in table`',
          causes: [
            'Either our inbound `route-map` / `prefix-list` rejected `203.0.113.0/24` (e.g., `RPKI Invalid` deny or missing `permit` catch-all), OR `AS_PATH` contained our own ASN `65100` (AS-loop drop).'
          ],
          resolution: [
            'Run a targeted `access-list` + `debug ip bgp updates <acl> in` followed by `clear ip bgp <peer> soft in` (and `undebug all` immediately) or query BMP pre-policy state to see the exact drop reason (`denied due to: AS-PATH` vs `denied due to policy`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through the exact difference between a prefix completely missing from `show bgp`, a prefix present with `(inaccessible)`, and a prefix marked `r>` (`RIB-failure`).',
          a: 'Missing completely means the peer never sent it OR inbound policy / AS-loop / RR-loop checks dropped it before `Loc-RIB` storage. Present with `(inaccessible)` means it entered `Loc-RIB`, yet NHT failed to resolve `NEXT_HOP` in the RIB so it cannot contend for best-path (`>`). Marked `r>` means BGP accepted it and picked it as best (`>`), yet the global/VRF RIB rejected installation—usually due to a lower-AD static/IGP route or hardware FIB exhaustion.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can enabling `bgp suppress-inactive` turn a harmless `RIB-failure` (`r>`) into a multi-site downstream outage?',
          a: 'Normally IOS-XE still advertises a BGP best path marked `r>` to neighbors even though OSPF or a static route won the local RIB. With `bgp suppress-inactive`, IOS-XE forbids advertising any BGP route not actually installed in the IP RIB—so a single overlapping `/24` static or OSPF route on a core hub silently stops that prefix from being advertised to all downstream BGP peers!',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an engineer NEVER run an unfiltered `debug ip bgp updates` during a missing-route incident on a full-table Internet router?',
          a: 'Logging every UPDATE across ~950,000 IPv4 and ~210,000 IPv6 routes overwhelms IOSd CPU and console/logging buffers within seconds, causing BGP keepalive starvation and dropping live production sessions. Always bind `debug ip bgp updates <acl> in` to a single host/prefix ACL, test one `soft in` refresh, and run `undebug all` immediately.',
          difficulty: 'Senior'
        },
        {
          q: 'If `show bgp <prefix>` shows `*>`, `show ip route <prefix>` shows the BGP entry via `Ten0/0/0`, yet packets to that host still drop inside a Catalyst 9500, where do you look next?',
          a: 'Software RIB (`IOSd`) is healthy, so inspect CEF (`show ip cef <prefix> detail`) and hardware silicon tables (`show platform software fed switch active ip route <prefix> detail` plus `show consistency-checker l3 ipv4` and `fwd-asic drops exceptions`) to catch RIB-to-FED hardware desynchronization, `Null0` stale adjacencies, or ACL/uRPF drops.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce and Resolve All Four BGP Missing-Route Failure Classes',
        objectives: [
          'Observe and fix an inbound `AS-PATH` / `route-map` drop, `(inaccessible)` next-hop, and `r>` `RIB-failure`.',
          'Prove how `bgp suppress-inactive` halts propagation of `r>` prefixes to downstream peers.'
        ],
        steps: [
          'Send `198.51.100.0/24` from `ISP-1` to `CORE-1`: first block it via inbound `route-map` and verify via targeted `debug ip bgp updates <acl> in` + `soft in` (`undebug all` right after).',
          'Remove `next-hop-self` on `CORE-1` toward `CORE-2` and verify `(inaccessible)` in `show bgp` on `CORE-2`; restore `next-hop-self`.',
          'Install an overlapping static route `ip route 198.51.100.0 255.255.255.0 Null0` on `CORE-1`, verify `r>` + `show bgp rib-failure`, then toggle `bgp suppress-inactive` to observe downstream withdrawal on `CORE-2`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Routing Configuration Guide — Troubleshooting IP Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/troubleshooting_ip_routing.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — BGP Consistency Checker',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-consistency-check-0.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing — Displaying BGP Received Routes & Troubleshooting',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-rec-routes-0.html'
        }
      ]
    },
    3
  );
})();
