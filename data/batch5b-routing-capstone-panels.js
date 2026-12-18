// Batch 5B Enterprise Routing Capstone Assignments & Expert Interview Panels:
// +5 Enterprise Routing Architecture Assignments (#10-14: arch-rt-*)
// +6 Timed Cisco Routing Mock Interview Panels (#46-51: cisco-rt-*)
// 100% offline file:// compatible; synthetic RFC 1918/5737/3849/6598 addressing only; zero fetch() or ES module imports.
(() => {
  'use strict';

  window.ARCHITECTURE_ASSIGNMENTS = window.ARCHITECTURE_ASSIGNMENTS || [];
  window.INTERVIEW_PANELS = window.INTERVIEW_PANELS || [];

  window.ARCHITECTURE_ASSIGNMENTS.push(
    {
      id: 'arch-rt-global-bgp-dual-isp-wan',
      title: 'Multi-Region Dual-ISP + AWS Direct Connect & Azure ExpressRoute Hybrid BGP WAN',
      roleFocus: 'Principal Enterprise WAN & BGP Routing Architect · Catalyst 8500/8300 & IOS-XE 17.15',
      businessDrivers:
        'Replace brittle single-ISP WAN edges and asymmetric cloud VPN failovers across two global hubs (EMEA Frankfurt + US-East Ashburn) with a deterministic Dual-ISP and Hybrid Cloud BGP edge on Catalyst 8500-12X / Catalyst 8300 routers running IOS-XE 17.15 (QFP). Eliminate transit-AS leakage between ISP-A and ISP-B, guarantee symmetric return paths across AWS Direct Connect, Azure ExpressRoute, and backup IPsec VTIs, support non-disruptive maintenance drains (`gshut`), and defend the perimeter against BGP hijacks and TCP/179 spoofing.',
      requirements: [
        'Dual-ISP Outbound/Inbound TE & Strict Zero-Transit Guardrails: Peer regional edges (`EDGE-1` to `ISP-A AS 64510`, `EDGE-2` to `ISP-B AS 64520`) via `/31` eBGP transit links and `iBGP` full mesh / Route Reflectors (`AS 65100`) with `next-hop-self`, `bgp deterministic-med`, and explicit `LOCAL_PREF` (`200` ISP-A primary vs `150` ISP-B secondary). Advertise ONLY enterprise aggregate `Null0`-anchored prefixes (`198.51.100.0/24` EMEA, `203.0.113.0/24` AMER) using strict outbound `prefix-list` + `as-path access-list ^$` filters and inbound `no-export` tagging where required so the enterprise never becomes transit between ISP-A and ISP-B.',
        'Hybrid Cloud Interconnects (AWS Direct Connect & Azure ExpressRoute + Backup IPsec): Terminate AWS Direct Connect Transit VIFs (`AS 64512`) and Azure ExpressRoute Private Peering (`AS 12076`) onto redundant `C8500`/`C8300` subinterfaces. Align `LOCAL_PREF` (`250` on DX/ER vs `120` on backup Internet IPsec VTI) with symmetric outbound AS-Path prepending (`2x–3x` on backup IPsec) and `Null0` regional summarization (`<=100` prefixes per DX VIF, `<=200` summarized routes per ER peering) to avoid asymmetric cloud firewall drops and BGP prefix-limit session resets.',
        'BGP Control-Plane Hardening & RPKI Route Origin Validation (ROV): Enforce `GTSM` (`neighbor ... ttl-security hops 1`) and `TCP-AO` key chains on sessions where the upstream carrier explicitly verifies RFC 5082 / RFC 5925 support (falling back to standard `TTL=1` + MD5 + CoPP TCP/179 policing where legacy carrier peers reject GTSM/TCP-AO). Configure `maximum-prefix <limit> 80 restart 5`, IRR-filtered inbound prefix-lists, bogon drops, and dual redundant `RPKI-RTR` validators (`port 323`) rejecting `RPKI Invalid` prefixes while allowing `Valid`/`Not-Found`.',
        'Sub-Second Failover, BGP PIC Edge & Graceful Shutdown (`RFC 8326`): Enable `bfd` (`100ms x 3` on ExpressRoute/LAN handoffs, `300ms x 3` on supported DX/ISP links), `bgp recursion host`, `bgp additional-paths`, and `BGP PIC Edge` on `EDGE-1/EDGE-2` so alternate exit FIB repair completes within `~150–400 ms` upon peer/BFD loss. Standardize maintenance drains via `RFC 8326` `Graceful Shutdown` community (`65535:0` / `graceful-shutdown`) outbound and `local-preference 0` inbound prior to circuit/chassis maintenance.',
        'Edge Security & Telemetry: Enable `loose uRPF` (`ip verify unicast source reachable-via any`) paired with `BGP RTBH` (`Null0` trigger community `65100:666`)—explicitly prohibiting `strict uRPF` on multihomed dual-ISP edges—and stream `BMP` + `gNMI` RIB/FIB/BFD counters over isolated `VRF Mgmt-intf`.'
      ],
      constraints: [
        'QFP DRAM & Table Scaling Reality: Full Internet DFZ (`~950k+` IPv4 + `200k+` IPv6 prefixes) is permitted ONLY on `Catalyst 8500` / high-DRAM `C8300` (`>=16–32 GB`) hub routers; branch or constrained edges must ingest `Default + Customer/Cloud` (`<=25k` prefixes) using `Route Refresh` (`RFC 2918`) + `ORF` instead of full tables.',
        'Graceful Restart vs Physical Cut Truthfulness: Never claim loss-free failover via BGP Graceful Restart (`RFC 4724`). GR preserves forwarding ONLY during control-plane SSO/daemon restarts while data planes stay up; physical fiber cuts or carrier NTU silent blackholes rely on `BFD` + `BGP PIC Edge` and still incur brief (`~100–400 ms`) in-flight packet loss during FIB pointer repair.',
        'Carrier & Cloud Precondition Checks: Enabling `ttl-security hops 1` or `TCP-AO` unilaterally without carrier confirmation immediately tears down eBGP, and exceeding `100` advertised prefixes on an AWS DX Private/Transit VIF resets the cloud BGP session completely.'
      ],
      deliverables: [
        'Multi-Region Hybrid WAN HLD covering `EMEA` & `AMER` Dual-ISP edges, `AWS Direct Connect`, `Azure ExpressRoute`, backup IPsec VTIs, and zero-transit routing boundaries.',
        'BGP Policy, Community & Summarization Matrix (`AS 65100` aggregates, `LOCAL_PREF`, `MED` deterministic rules, `gshut 65535:0`, `RTBH 65100:666`, RPKI ROV, and Cloud VIF limits).',
        'Platform Scaling & Security Baseline (`C8500/C8300 QFP` DRAM sizing, carrier `GTSM`/`TCP-AO` verification sheet, `loose uRPF`, `CoPP`, and `BMP`/`gNMI` observability).',
        'Maintenance Drain (`gshut`) & Failure-Domain Acceptance Runbook proving carrier NTU silent blackhole recovery, AWS DX-to-IPsec failover, RPKI Invalid drop, and `<30 min` rollback.'
      ],
      gradingRubric: [
        {
          criterion: 'Dual-ISP & Hybrid Cloud Traffic Engineering',
          weight: '30%',
          expectation: 'Enforces `Null0`-anchored aggregates, strict zero-transit AS-Path `^$` + prefix filters, symmetric `LOCAL_PREF`/`AS-Path` prepend between DX/ER and backup IPsec, and cloud VIF prefix-limit compliance.'
        },
        {
          criterion: 'BGP Best-Path Determinism & Maintenance Drains',
          weight: '25%',
          expectation: 'Configures `bgp deterministic-med`, `next-hop-self`, `BGP PIC Edge`, `BFD` timers appropriate per transport, and pre-maintenance `RFC 8326` `graceful-shutdown` without claiming lossless GR on physical link cuts.'
        },
        {
          criterion: 'Control-Plane Hardening, RPKI & uRPF Accuracy',
          weight: '25%',
          expectation: 'Uses `loose uRPF` (explicitly rejecting `strict uRPF` on multihomed WAN edges), dual `RPKI-RTR` validators rejecting `Invalid`, `maximum-prefix`, and carrier-verified `GTSM`/`TCP-AO`.'
        },
        {
          criterion: 'Platform Sizing, Preconditions & Simulated Validation',
          weight: '20%',
          expectation: 'Correctly scopes full DFZ vs Default+Customer by `C8500`/`C8300` DRAM, includes pre-cutover verification gates, `<30 min` rollback, and reproducible `# (Simulated evidence)` tests.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Each region deploys `2x Catalyst 8500-12X` (`EDGE-1` -> `ISP-A AS 64510` and `AWS DX AS 64512`; `EDGE-2` -> `ISP-B AS 64520` and `Azure ER AS 12076`) running `IOS-XE 17.15` (`QFP`), peering via `iBGP` (`AS 65100`) over `Loopback0` (`OSPF Area 0` underlay) with `next-hop-self`, `bgp deterministic-med`, and `BGP PIC Edge`. Outbound/inbound TE steers Internet traffic onto `ISP-A` (`LOCAL_PREF 200`, un-prepended `/24` aggregates) and cloud traffic onto `DX`/`ER` (`LOCAL_PREF 250`) ahead of backup Internet IPsec (`LOCAL_PREF 120`, `3x` AS-Path prepend). Dual `RPKI-RTR` validators reject hijacked `Invalid` origins, `loose uRPF` + `RTBH (65100:666)` scrub ingress spoofing without asymmetric drops, and `RFC 8326` `graceful-shutdown` (`65535:0`) drains traffic cleanly prior to maintenance.',
        addressingMatrix: [
          'Autonomous Systems & Owned Aggregates: Enterprise AS 65100 | EMEA 198.51.100.0/24 (Null0 anchor) | AMER 203.0.113.0/24 (Null0 anchor) | Internal Regional Summaries 10.10.0.0/16 & 10.20.0.0/16',
          'ISP & Cloud eBGP Transit Links (/31): EMEA EDGE-1 <-> ISP-A (AS 64510) 192.0.2.0/31 | EDGE-2 <-> ISP-B (AS 64520) 192.0.2.2/31 | AWS DX Transit VIF (AS 64512) 169.254.10.0/30 | Azure ER Primary/Sec (AS 12076) 169.254.20.0/30 & .4/30',
          'Backup IPsec VTIs & Loopbacks: EDGE-1 Tunnel10 100.64.10.0/31 | EDGE-2 Tunnel20 100.64.10.2/31 | EDGE-1 Lo0 10.250.0.11/32 | EDGE-2 Lo0 10.250.0.12/32',
          'BGP TE & Communities: ISP-A LP 200 / ISP-B LP 150 | DX & ER LP 250 / Backup IPsec LP 120 + 3x Prepend | 65535:0 Graceful Shutdown | 65100:666 RTBH Null0 | RPKI-RTR Collectors 10.254.0.31-32:323',
          'Management & Telemetry (VRF Mgmt-intf): 10.254.0.0/24 (BMP Collector .40, gNMI Collector .41, TACACS+ .20)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== HYBRID DUAL-ISP + CLOUD BGP TOPOLOGY ===\n' +
          '  [ISP-A AS 64510]          [ISP-B AS 64520]         [AWS DX AS 64512]    [Azure ER AS 12076]\n' +
          '   | eBGP /31 (LP 200)       | eBGP /31 (LP 150)      | Transit VIF (LP 250) | Priv Peer (LP 250)\n' +
          '  +-------------------+     +-------------------+     +--------------------+-------------------+\n' +
          '  | EDGE-1 (C8500)    |=====| EDGE-2 (C8500)    |     | Backup IPsec VTI (LP 120, 3x Prepend)      |\n' +
          '  | Lo0 10.250.0.11   |iBGP | Lo0 10.250.0.12   |-----+--------------------------------------------+\n' +
          '  +---------+---------+     +---------+---------+\n' +
          '            |   OSPF Area 0 + BFD     |\n' +
          '            +------------+------------+\n' +
          '                         | [Core C9500 SVL + RPKI-RTR .31/.32]\n\n' +
          '=== ACCEPTANCE & FAILURE DOMAIN CHECKLIST (SIMULATED EVIDENCE) ===\n' +
          '1. Zero-Transit & Aggregate Verification: `show bgp ipv4 unicast neighbors 192.0.2.1 advertised-routes` on `EDGE-1` lists ONLY `198.51.100.0/24` with origin `IGP` (`AS_PATH: 65100`) and zero `ISP-B` routes.\n' +
          '2. Carrier NTU Silent Blackhole Test: Blocking carrier-side BGP keepalives while physical optical link stays `up/up` triggers `BFD (300ms x 3)` down in `~900 ms`; `BGP PIC Edge` shifts CEF FIB to `EDGE-2` in `<250 ms` (`show ip cef 0.0.0.0/0 internal` confirms backup repair path active).\n' +
          '3. AWS Direct Connect -> IPsec Failover: Admin-shutting DX VIF shifts `10.100.0.0/16` cloud traffic symmetrically onto `Tunnel20` (`LP 120`) within `<1.5 s` (`0` stateful cloud firewall drops); restoring DX VIF cleanly reclaims `LP 250` without route flapping.\n' +
          '4. RPKI ROV & Maintenance Drain (`gshut`): Injecting a simulated ROA-mismatch `/24` returns `Validation State: invalid` in `show bgp ipv4 unicast` and is denied from RIB/FIB; activating `route-map GSHUT_OUT` appends community `65535:0 (gshut)` and `local-preference 0`, draining `ISP-A` traffic onto `ISP-B` before interface shutdown (`<30 min` rollback via `configure replace flash:pre-wan.cfg force`).'
      }
    },
    {
      id: 'arch-rt-ospf-isis-l3-core-redesign',
      title: '50-Site Campus & Manufacturing Core Redesign: Multi-Area OSPF vs Flat IS-IS Level 2 Underlay, Stub/NSSA & <300ms LFA/TI-LFA Convergence',
      roleFocus: 'Principal Enterprise IGP & Core Routing Architect · Catalyst 9500/9600 & Catalyst 8300',
      businessDrivers:
        'Eliminate chronic SPF storms, 4,500+ un-summarized external/connected LSAs, ECMP distortion caused by default `100 Mbps` OSPF reference bandwidth, and 3–10 second convergence outages across a 50-site global campus and manufacturing backbone. Deliver an Architecture Decision Record comparing a disciplined Multi-Area OSPF core against a Flat IS-IS Level 2 underlay, engineering `<300 ms` failover (`<50 ms` LFA/TI-LFA where topology permits) while respecting strict Catalyst 9200/9300/9500 hardware and licensing boundaries.',
      requirements: [
        'Option A — Multi-Area OSPFv2/v3 Core Blueprint: Segment the 50 sites into a redundant `Area 0` core (`C9500/C9600` cores + `C8300` WAN hubs) with uniform `auto-cost reference-bandwidth 1000000` (`1 Tbps`) across EVERY router. Convert pure branch/campus sites to `Totally Stubby` (`area X stub no-summary`) and manufacturing/OT sites hosting local external redistributions to `Totally NSSA` (`area Y nssa no-summary` with deterministic `router-id` and `translate type7 always` on the primary ABR). Deploy ABR `area X range` summarization paired with a direct intra-area ABR-to-ABR link to prevent partitioned-site blackholes, and enable `prefix-suppression` on transit links (excluding loopbacks and non-zero `Forwarding Address` links).',
        'Option B — Flat IS-IS Level 2 Underlay Alternative: Design a comparative single-area `IS-IS` core (`net 49.0001.<sysid>.00`, `is-type level-2-only`, `metric-style wide`, `network point-to-point` on Ethernet links to eliminate `DIS`/`CSNP` overhead, `BFD`, `fast-reroute per-prefix`, and `RFC 5120` Multi-Topology IPv4/IPv6). Document operational simplicity (CLNS adjacency decoupled from IP addresses, native TLV extensibility for SR-MPLS/TI-LFA) vs OSPF familiarity.',
        'Hardware & Licensing Enforcement (`C9200`/`C9300` vs `C9500`/`C8300`): Explicitly enforce Catalyst platform boundaries—`C9200` and `C9300 Network Essentials` support single-area/stub OSPF routed access ONLY and CANNOT run IS-IS, multi-VRF OSPF, or TI-LFA/MPLS. Restrict IS-IS Level 2 or complex NSSA/FRR cores to `C9500/C9600`/`C9300` (`Network Advantage`) and `Catalyst 8300/8500`.',
        'Sub-300ms Convergence & IP-FRR (`LFA` / `TI-LFA`) Engineering: Tune `BFD` (`50–100 ms x 3` with `carrier-delay down msec 0` / `up 2000`), `timers throttle spf 50 200 5000`, `timers throttle lsa all 50 200 5000`, `timers lsa arrival 100`, `Incremental SPF` (`ispf`), and `fast-reroute per-prefix`. Audit ring/square topologies explicitly because standard IP-LFA yields `0%` repair coverage in symmetric square rings unless `Remote-LFA` or Segment Routing `TI-LFA` is enabled.',
        'LSDB Overload Protection & Graceful Maintenance: Configure `max-lsa 12000 75 warning-only` + `redistribute maximum-prefix`, `max-metric router-lsa on-startup wait-for-bgp` (or IS-IS `set-overload-bit on-startup wait-for-bgp`) to prevent cold-boot transit blackholes, and pre-maintenance cost-out (`ip ospf cost 65535` / `isis metric 16777214`) before pulling fiber.'
      ],
      constraints: [
        'Uniform Reference Bandwidth & Wide Metrics: Leaving even one core/distribution switch at default OSPF `100 Mbps` reference bandwidth or IS-IS `narrow` metrics (`max 63`) collapses `10G`/`25G`/`100G` paths to cost `1` (or narrow cap), breaking ECMP and invalidating LFA loop-free inequality checks.',
        'Honest LFA & Sub-300ms Claims: `<50 ms` IP-FRR happens ONLY for prefixes where `show ip ospf fast-reroute` / `show isis fast-reroute` confirms a precomputed backup next-hop in CEF; remaining prefixes rely on `BFD + iSPF` (`~200–350 ms`). Never claim `<50 ms` without measuring topology coverage first.',
        'Stub/NSSA Parameter Consistency: Every router inside a stub or NSSA area MUST share identical `stub`/`nssa` flags (`no-summary` goes ONLY on ABRs) or adjacency drops immediately in `INIT`/`DOWN` due to E-bit/N-bit Hello mismatch.'
      ],
      deliverables: [
        'Architecture Decision Record (ADR) comparing Multi-Area OSPF (Area 0 + Totally Stubby / NSSA) vs Flat IS-IS Level 2 Underlay across 50 sites, licensing TCO (`Essentials` vs `Advantage`), and SR/TI-LFA readiness.',
        'Area / Level Topology, ABR Summarization (`area range` + intra-area link), NSSA Type-7/5 Translator Plan, and CLNS `NET` Addressing Table.',
        'Uniform Convergence Profile (`1 Tbps` reference bandwidth / `wide` metrics, `BFD`, `iSPF`, `LFA/TI-LFA` coverage audit, and `max-metric` / `overload-bit` startup guards).',
        'Pre-Maintenance Cost-Out & Failure-Domain Acceptance Runbook (`# (Simulated evidence)` proofs for ABR link loss, NSSA translator failover, square-ring LFA gap vs TI-LFA, and `<30 min` rollback).'
      ],
      gradingRubric: [
        {
          criterion: 'Multi-Area OSPF vs Flat IS-IS ADR & Platform Boundaries',
          weight: '30%',
          expectation: 'Contrasts OSPF `Area 0`/Stub/NSSA against IS-IS L2 `metric-style wide`/`network point-to-point` accurately and respects `C9200`/`C9300 Essentials` OSPF-only limits vs `Advantage`/`C8300` IS-IS/FRR support.'
        },
        {
          criterion: 'Area Summarization, NSSA & LSDB Stability',
          weight: '25%',
          expectation: 'Mandates intra-area ABR-to-ABR link under `area range`, `nssa no-summary` + deterministic `router-id`, `prefix-suppression` exclusions for FA/loopbacks, and `max-lsa`/`overload-bit` protection.'
        },
        {
          criterion: 'Convergence Math & LFA/TI-LFA Honesty',
          weight: '25%',
          expectation: 'Standardizes `reference-bandwidth 1000000` (`1 Tbps`), matches `lsa arrival <= 0.5 * hold`, pairs `BFD` + `carrier-delay`, and identifies symmetric square-ring `0%` standard LFA gaps requiring `Remote-LFA`/`TI-LFA`.'
        },
        {
          criterion: 'Cutover Discipline & Simulated Evidence',
          weight: '20%',
          expectation: 'Specifies phased area migration without E-bit/N-bit Hello drops, graceful cost-out drains, `<30 min` rollback, and verifiable `# (Simulated evidence)` acceptance tests.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Option A (Multi-Area OSPF — optimal when `C9300 Network Essentials` routed access stacks participate directly in IGP): Deploy `Area 0` across regional `C9500-48Y4C` / `C9600` cores and `C8300` WAN hubs (`reference-bandwidth 1000000`), assign corporate sites to `Totally Stubby` (`area X stub no-summary`) and OT/ASBR sites to `Totally NSSA` (`area Y nssa no-summary` with `translate type7 always` on `ABR-1`), anchor ABR summarization (`area X range`) with an intra-area `ABR-1 <-> ABR-2` link, and enable `BFD (50ms x 3)` + `iSPF` + `fast-reroute per-prefix`. Option B (Flat IS-IS Level 2 — optimal when all core/edge nodes hold `Network Advantage`/`C8300` licenses and plan `SR-MPLS` + `TI-LFA`): Run single-level `is-type level-2-only` with `metric-style wide`, `network point-to-point` (no `DIS`), `RFC 5120` Multi-Topology, and `segment-routing mpls` `TI-LFA` guaranteeing 100% post-convergence repair coverage even across asymmetric square rings.',
        addressingMatrix: [
          'IGP Scale Baseline: 50 Sites | 4,500+ Legacy Prefixes Compressed to 50 Regional /16 Summaries + Loopbacks | OSPF Ref-BW 1000000 (1 Tbps) | IS-IS metric-style wide',
          'OSPF Area Mapping: Area 0 Backbone Cores & WAN | Areas 10-39 Totally Stubby (Corp Offices) | Areas 40-59 Totally NSSA (Plants w/ Local OT Redistribution)',
          'IS-IS Option NET Scheme: Area 49.0001 | System-ID Encoded from Lo0 (e.g., 10.250.0.11 -> 49.0001.0102.5000.0011.00) | is-type level-2-only | network point-to-point',
          'Convergence Timers: BFD 50ms x 3 (Core) / 100ms x 3 (WAN) | carrier-delay down msec 0 / up 2000 | SPF throttle 50/200/5000ms | LSA throttle 50/200/5000ms / arrival 100ms',
          'Protection Guards: max-lsa 12000 75 warning-only | max-metric router-lsa on-startup wait-for-bgp | Pre-Maintenance Drain cost 65535 (OSPF) / 16777214 (IS-IS)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== MULTI-AREA OSPF vs FLAT IS-IS L2 CORE TOPOLOGY ===\n' +
          '      [C8300 WAN-HUB-1]=======Area 0 / IS-IS L2=======[C8300 WAN-HUB-2]\n' +
          '         |       \\                                     /       |\n' +
          '         |        \\ (SR-MPLS TI-LFA / IP-FRR LFA)     /        |\n' +
          '   [C9500 ABR-1]---(Intra-Area Direct Link)---[C9500 ABR-2]\n' +
          '         |                                             |\n' +
          '   +-----+---------------------------------------------+-----+\n' +
          '   | Area 10 Totally Stubby (Corp) / Area 40 Totally NSSA (OT)|\n' +
          '   | Summary: area 10 range 10.10.0.0/16 | Type-3 Def Only   |\n' +
          '   +---------------------------------------------------------+\n\n' +
          '=== ACCEPTANCE & FAILURE DOMAIN CHECKLIST (SIMULATED EVIDENCE) ===\n' +
          '1. LSDB Compression & Stub Verification: `show ip ospf database` inside `Area 10` shows ONLY `Type-1/2` intra-area LSAs and `1x` `Type-3` default `0.0.0.0/0` (`0` Type-4/5 external LSAs); `show isis topology` in Option B confirms uniform `Level-2` wide metrics (`10` on `100G`, `40` on `25G`, `100` on `10G`).\n' +
          '2. NSSA Translator Failover & Intra-Area Summary Check: Shutting `ABR-1` `Area 0` uplink keeps `10.10.0.0/16` reachable via `ABR-1 <-> ABR-2` intra-area link without blackhole; `ABR-2` (`higher RID`) promotes `Type-7/5` translation cleanly in `<300 ms`.\n' +
          '3. Ring LFA Gap vs TI-LFA Check: `show ip ospf fast-reroute` flags `0%` repair coverage on a test 4-node square ring (`no LFA inequality match`), whereas enabling `segment-routing mpls` + `fast-reroute ti-lfa` on Option B (`C8300/C9500 Advantage`) reaches `100%` repair-path coverage (`<50 ms` CEF switchover).\n' +
          '4. Cold-Boot Overload Guard & Graceful Drain: Reloading `WAN-HUB-1` advertises `max-metric` (`65535`) / `overload-bit` until BGP converges (`wait-for-bgp`), preventing transit blackholes; raising link cost to `65535` drains traffic smoothly before fiber maintenance (`<30 min` rollback via `configure replace flash:pre-igp.cfg force`).'
      }
    },
    {
      id: 'arch-rt-vrf-mpls-sdwan-migration',
      title: 'Zero-Downtime MPLS L3VPN & VRF-Lite Segmentation Cutover to Catalyst SD-WAN (cEdge OMP <-> BGP/OSPF Handover & Tag Loop Prevention)',
      roleFocus: 'Principal WAN Migration & Segmentation Architect · Catalyst 8300 cEdge, ASR1K PE & Catalyst 9500 Core',
      businessDrivers:
        'Migrate a 30-site multi-VRF enterprise (`VRF CORP`, `VRF OT_PROD`, `VRF GUEST`, `VRF MGMT`) off legacy dual-MPLS L3VPN (`MP-BGP VPNv4`, `RD/RT`, PE-CE OSPF/BGP) onto dual-transport Catalyst SD-WAN (`C8300` `cEdge` IOS-XE 17.15 Controller Mode over `MPLS` + `DIA Biz-Internet`) without losing VRF segmentation, triggering dual-homing routing loops across `OMP <-> BGP/OSPF`, or causing legacy MPLS PE-CE backdoor OSPF shortcuts during staged per-site cutovers.',
      requirements: [
        'End-to-End VRF & Service VPN Segmentation: Map MPLS VRFs cleanly 1:1 into Catalyst SD-WAN Service VPNs (`VPN 10 CORP`, `VPN 20 OT_PROD`, `VPN 30 GUEST`, `VPN 40 MGMT`) using southbound `VRF-Lite` 802.1Q subinterfaces to `C9500` distribution cores. Enforce explicit hub-firewall inspection (`Service Insertion` / NGFW) for any `CORP <-> OT_PROD` flow and restrict controlled shared-services leaking (AD/DNS/NTP) to read-only hub `Route-Target` import/export policies.',
        'MPLS-to-SD-WAN Hub Gateways & Mutual Redistribution Tag Loop Prevention (`OMP <-> BGP/OSPF`): Deploy dual regional **MPLS-SDWAN Hub cEdges** (`2x C8500/C8300`) bridging `OMP` (`AD 251`) and legacy `MPLS PE` (`eBGP AD 20` / `OSPF AD 110`) during the multi-wave coexistence phase. Eliminate two-way redistribution loops (`OMP <-> OSPF` / `EIGRP EX 170 <-> OSPF 110`) by stamping deterministic **route tags (`tag 65110` / `OMP tag` / BGP `SoO` extended community)** on every redistributed boundary and blocking self-originated tags inbound at both redundant hub cEdges.',
        'PE-CE OSPF Backdoor, Sham-Link & `Down-Bit` Trap Prevention: On dual-homed campus sites temporarily connected to BOTH a legacy MPLS PE and a new SD-WAN cEdge, preserve matching `OSPF Domain-ID` or inject SD-WAN routes via explicit `LOCAL_PREF` / higher-preference routing (`down-bit` / `domain-tag` verified) so OSPF never prefers a slower legacy PE-CE link or loops external `E2` routes (`AD 110`) back into `OMP` (`AD 251`).',
        'Wave-Based Coexistence & Deterministic Rollback: Execute cutovers in 4 reversible waves (`Wave 0 Hub Gateways + Tag Loop Dry-Run` -> `Wave 1 Single-Router Canary Branches` -> `Wave 2 Dual-cEdge Campus Sites with Return-Path Audit` -> `Wave 3 Legacy PE-CE Decommission`). Steer per-prefix cutover cleanly using longer-prefix `/25` or `AS-Path` / `LOCAL_PREF` shifts with `<15 min` `rollback` to legacy MPLS PE-CE.',
        'TLOC BFD Tuning, Application-Aware Routing (AAR) & MSS Clamping: Separate BFD timers by TLOC color (`mpls` `1000ms x 3` vs `biz-internet` `1000ms x 5` to prevent broadband micro-jitter flaps), configure AAR SLAs (`<150 ms` latency, `<1%` loss, `<30 ms` jitter), and apply `ip tcp adjust-mss 1360` across IPsec TLOCs (`MTU 1400–1420`) to eliminate fragmentation stalls.'
      ],
      constraints: [
        'cEdge Controller Mode & Hardware Scope: `Catalyst 8300/8500` must run IOS-XE 17.15 in **Controller Mode (`cEdge`)**; `Catalyst 9300/9500` campus switches do NOT terminate SD-WAN OMP IPsec TLOCs natively and operate exclusively as `VRF-Lite`/routed L3 peers southbound.',
        'OMP AD 251 vs IGP AD 110/170 Hazard: Because `OMP` administrative distance (`251`) is numerically worse than `OSPF (110)`, `EIGRP (90/170)`, and `eBGP (20)`, ANY un-tagged route leaked from `Hub-cEdge1` into campus OSPF will immediately win over `OMP` on `Hub-cEdge2` and loop back into the SD-WAN fabric unless tag/SoO filtering blocks it.',
        'Honest Cutover Disruption Truth: Even in dual-homed coexistence, shifting stateful flows from native `1500B` MPLS PE-CE onto `1400B` IPsec overlay or across stateful firewalls incurs brief (`~100–300 ms` BFD/OMP to `1–3 s` stateful TCP) reconvergence—schedule business-critical ERP cutovers inside approved maintenance windows.'
      ],
      deliverables: [
        'MPLS-to-SDWAN Segmentation & Coexistence HLD mapping legacy `RD/RT` VRFs to SD-WAN `Service VPNs`, Hub Gateways, and NGFW service insertion.',
        'Redistribution & Tag Loop Prevention Specification (`OMP AD 251` vs `OSPF 110` vs `eBGP 20`, deterministic route tags, `SoO`, and `Domain-ID` rules).',
        'Wave 0–3 Migration Runbook with pre-shift verification gates, `AAR`/`BFD`/`MSS 1360` profiles, and `<15 min` traffic reversion procedures.',
        'Acceptance & Loop-Simulation Checklist (`# (Simulated evidence)` proofs for dual-hub tag block, asymmetric return audit, MPLS TLOC brownout SLA shift, and PE-CE retirement).'
      ],
      gradingRubric: [
        {
          criterion: 'VRF-Lite & Service VPN Segmentation Fidelity',
          weight: '25%',
          expectation: 'Maintains strict 1:1 VRF-to-VPN isolation (`CORP`, `OT_PROD`, `GUEST`, `MGMT`), forbids un-inspected `CORP <-> OT_PROD` leaks, and validates `RD/RT` mapping at Hub Gateways.'
        },
        {
          criterion: 'OMP <-> BGP/OSPF Tag Loop Prevention Mastery',
          weight: '30%',
          expectation: 'Explicitly resolves `OMP AD 251` vs `OSPF 110`/`eBGP 20`/`EIGRP EX 170` loops across redundant hub cEdges using route tags, `SoO`, and `Domain-ID`/`down-bit` hygiene.'
        },
        {
          criterion: 'Coexistence Cutover Sequencing & MSS/BFD Hygiene',
          weight: '25%',
          expectation: 'Delivers staged Wave 0–3 migration avoiding asymmetric stateful firewall drops, tunes color-specific `BFD` + `AAR`, sets `TCP MSS 1360`, and avoids false zero-loss claims.'
        },
        {
          criterion: 'Rollback Safety & Simulated Validation',
          weight: '20%',
          expectation: 'Provides `<15 min` reversible prefix steering back to MPLS PE-CE, clear Stop Criteria, and reproducible `# (Simulated evidence)` verification checks.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Maintain legacy `MPLS L3VPN` (`VPNv4`, `PE-CE BGP/OSPF`) and new `Catalyst SD-WAN` (`C8300` `cEdge` IOS-XE 17.15) side-by-side through regional `2x C8500` Hub Gateways bridging `VPN 10/20/30/40` to `MPLS PEs`. Stamp all `OMP -> OSPF/BGP` exports with `tag 65110` + `BGP SoO 65100:10` and deny `tag 65110` / `SoO 65100:10` on `OSPF/BGP -> OMP` redistribution at both Hub Gateways so neither hub re-injects fabric routes back into `OMP` despite `OSPF AD 110 < OMP AD 251`. Sites cut over per wave via `LOCAL_PREF`/`OSPF` metric shifts (`1–3 s` TCP path shift), enforcing `TCP MSS 1360` and `AAR` SLAs before decommissioning legacy PE-CE ports.',
        addressingMatrix: [
          'VRF to SD-WAN VPN Mapping: VRF CORP -> VPN 10 (RT 65100:10) | VRF OT_PROD -> VPN 20 (RT 65100:20) | VRF GUEST -> VPN 30 (RT 65100:30) | VRF MGMT -> VPN 40 (RT 65100:40)',
          'Overlay Transport TLOCs: MPLS Color (Private, BFD 1000ms x 3) | Biz-Internet Color (Public, BFD 1000ms x 5) | System-IP Range 10.250.10.1-30/32 | Site-ID 100..3000',
          'Loop-Prevention Tags & ADs: OMP AD 251 | eBGP AD 20 | OSPF AD 110 | EIGRP Int/Ext AD 90/170 | Hub-1/2 Mutual Deny Tag 65110 (Site Tag 65120) + BGP SoO 65100:<SiteID>',
          'Overlay MTU & AAR SLA: Underlay Physical MTU 1500 -> IPsec TLOC MTU 1420 + ip tcp adjust-mss 1360 | Voice/ERP AAR Threshold: Loss <1%, Latency <150ms, Jitter <30ms',
          'Hub Gateway Peering (VRF CORP): Hub-cEdge1 <-> MPLS-PE1 10.251.1.0/31 (AS 65100 <-> AS 64500) | Hub-cEdge1 <-> Core C9500 10.251.10.0/31 (VLAN 1010 VRF-Lite)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== MPLS L3VPN <-> CATALYST SD-WAN COEXISTENCE TOPOLOGY ===\n' +
          '   [Legacy MPLS Core (MP-BGP VPNv4)]           [Catalyst SD-WAN Overlay (OMP + IPsec)]\n' +
          '         | PE-1                 | PE-2                | TLOC: mpls + biz-internet\n' +
          '   +-----+------+        +------+-----+         +-----+-------+        +-------------+\n' +
          '   | Hub-cEdge1 |========| Hub-cEdge2 |         | Branch-cEdge|        | Campus-cEdge|\n' +
          '   | Tag 65110  |  OMP   | Tag 65110  |         | VPN 10/20/40|        | VRF-Lite    |\n' +
          '   +-----+------+        +------+-----+         +-------------+        +------+------+\n' +
          '         |  VRF-Lite 802.1Q     |                                             |\n' +
          '         +----------+-----------+                                      [C9500 Core SVL]\n' +
          '                    | [NGFW Service Insertion: CORP <-> OT_PROD]\n\n' +
          '=== ACCEPTANCE & LOOP PREVENTION CHECKLIST (SIMULATED EVIDENCE) ===\n' +
          '1. Mutual Tag Loop Prevention: On `Hub-cEdge2`, `show ip route vrf 10 10.42.0.0` confirms prefix learned via `OMP (AD 251)` rather than `OSPF E2 (AD 110)`; `show route-map DENY_OMP_TAG_65110` increments `matches` proving self-originated `OMP -> OSPF` routes are blocked from re-entering `OMP`.\n' +
          '2. VRF Isolation & Controlled Shared-Service Check: `ping vrf 20 10.10.50.10` (`OT_PROD` -> `CORP` workstation) fails directly (`VRF` isolation intact) while `OT_PROD` -> `10.254.20.10` (`NTP/AD` VIP via Hub NGFW) succeeds with stateful firewall log inspection.\n' +
          '3. Brownout AAR & MSS Verification: Injecting `2%` packet loss on `mpls` TLOC triggers `BFD/AAR` shift to `biz-internet` within `~3–5 s`; `ping vrf 10 10.42.10.5 size 1380 df-bit` passes cleanly while `TCP MSS 1360` prevents TLS/ERP fragmentation stalls.\n' +
          '4. Staged Cutover & Fast Rollback: Shifting `Branch-12` prefix `LOCAL_PREF` from `MPLS PE` (`150`) to `SD-WAN Hub` (`250`) moves traffic cleanly; `rollback` via vManage/Manager template revert or `LOCAL_PREF` restoration returns traffic to legacy MPLS PE-CE in `<5 min`.'
      }
    },
    {
      id: 'arch-rt-multicast-ot-video-fabric',
      title: 'Plant OT SCADA Telemetry, Physical Security & Enterprise Live Video Multicast (IGMPv3, SSM 232/8, Anycast-RP MSDP, PIM RPF & 2P6Q3T QoS)',
      roleFocus: 'Principal Multicast & Industrial QoS Network Architect · Catalyst 9500/9300 & Catalyst 8300',
      businessDrivers:
        'Unify three mission-critical real-time streams across an enterprise campus and 24/7 manufacturing facility: (1) OT SCADA / EtherNet/IP multicast telemetry serving `100 Mbps` PLCs sensitive to L2 broadcast/multicast floods, (2) high-bitrate Physical Security IP camera feeds, and (3) CEO All-Hands Enterprise Live Video across `2x C9500-48Y4C` SVL cores, `C9300` closets, and `C8300` WAN hubs—without CPU punt meltdowns, RP single points of failure, or silent WAN policer drops.',
      requirements: [
        'SSM (`232.0.0.0/8`) for Modern Video vs Anycast-RP + MSDP for Legacy ASM (`239.0.0.0/8`): Mandate **Source-Specific Multicast (`IGMPv3` + `ip pim ssm default`)** for all modern IP cameras and Live Video encoders so receivers build `(S,G)` trees directly with zero RP or MSDP dependency. For legacy OT SCADA equipment restricted to `IGMPv2` ASM (`239.10.0.0/16`), deploy **Anycast-RP (`Lo100 10.250.250.1/32`)** across redundant regional `C9500`/`C8300` cores linked via **MSDP** (or RFC 4610 PIM Anycast-RP) with `ip pim register-source Loopback0` and strict `accept-register` ACLs.',
        'Deterministic IGMPv3 Snooping, Querier Placement & PLC Protection: Enable `ip igmp snooping` and configure deterministic `ip igmp snooping querier` on core distribution SVIs (never rely on accidental lowest-IP access switch queriers). Explicitly prohibit `no ip igmp snooping` (which floods multi-megabit video streams onto `100M` PLCs and crashes PLC Ethernet stacks), prohibit `ip igmp join-group` on high-rate SVIs (use hardware-only `ip igmp static-group` for OIF verification), and enable `fast-leave` ONLY on single-host edge ports.',
        'RPF Alignment, Multicast ECMP, DR & Boundary Hygiene: Align unicast IGP (`OSPF`/`IS-IS`) metrics symmetrically with physical multicast links so `RPF` succeeds cleanly (`show ip rpf`), enable `ip multicast multipath` on `C9500`/`C8300` ECMP topologies, set `ip pim dr-priority 200` on active FHR/core routers, and apply `ip multicast boundary <acl> filter-autorp` on every WAN and OT firewall boundary to block `224.0.1.39/40`, `224.0.0.0/24`, and `239.0.0.0/8` scope leakage.',
        'Multicast Addressing & TTL Guardrails: Forbid all multicast group IPs matching `*.0.0.x` or `*.128.0.x` (`239.0.0.x`, `239.128.0.x`, `232.0.0.x`) because IEEE `32:1` L2 MAC mapping aliases them onto reserved control-plane `0100.5e00.00xx` flooding MACs. Enforce encoder/SCADA source `TTL >= 16` (`TTL=1` drops at the first routed SVI hop!).',
        'End-to-End QoS Boundaries (`2P6Q3T` UADP vs `C8300` `HQoS` Shaping): Enforce `DSCP/CoS` trust ONLY on authenticated Cisco phones/APs (`table-map` on `C9300/C9500`), marking desktop/camera/SCADA traffic on ingress (`EF 46` Voice `Priority 1 <=15%`, `AF41 34` Interactive Video `Priority 2`, `AF31 26` OT SCADA control, `AF21 18` Bulk Multicast Video). Tune `C9300/C9500` `2P6Q3T` `qos queue-softmax-multiplier` for `25G->1G` microbursts and configure `C8300` `QFP` `HQoS` parent `shape average` at `93–95%` of ISP `CIR`.'
      ],
      constraints: [
        'UADP vs QFP Hardware Boundaries: Never deploy `Catalyst 9200` (`~6 MB` UADP Mini buffers) directly facing a sub-rate carrier policer expecting HQoS shaping—sub-rate WAN shaping belongs strictly on `C8300`/`ASR1K` (`QFP`). Subtract `5–7%` from carrier `CIR` on parent `shape average` to account for Ethernet FCS/QinQ/IPsec overhead or silent ISP policer drops will hit `EF`/`AF31` despite clean `show policy-map` counters.',
        'PLC CPU & Buffer Sensitivity: Leaving `no ip igmp snooping` or choosing `239.0.0.x` (MAC aliasing) floods multi-megabit camera video onto `100 Mbps` PLCs, frequently triggering EtherNet/IP watchdog faults and unplanned line stops.',
        'PIM Register & CPU Punt Protection: Leaving `ip igmp join-group` active on a `>10 Mbps` video VLAN forces CPU software replication on `C9300/C9500` (`CoPP` punt exhaustion); always verify hardware replication via `ip igmp static-group` instead.'
      ],
      deliverables: [
        'Enterprise & Plant Multicast HLD separating `SSM (232/8)` Video from `Anycast-RP MSDP ASM (239/8)` OT SCADA with strict `MAC-aliasing-safe` IPAM blocks.',
        'IGMPv3 Snooping, Querier, PIM DR/RPF, `ip multicast multipath`, and Boundary ACL Specification.',
        'End-to-End QoS Trust, `Catalyst 9300/9500` `2P6Q3T` Buffer-Tuning, and `Catalyst 8300` `QFP HQoS` (`94% CIR`) Policy Matrix.',
        'Acceptance & Microburst Triage Runbook (`# (Simulated evidence)` proofs for Anycast-RP MSDP failover, zero PLC flood under `100 Mbps` camera load, RPF ECMP check, and `25G->1G` microburst validation).'
      ],
      gradingRubric: [
        {
          criterion: 'SSM vs Anycast-RP MSDP & MAC Aliasing Hygiene',
          weight: '30%',
          expectation: 'Applies `SSM 232/8` (`IGMPv3`) to video/cameras and `Anycast-RP + MSDP` to legacy `IGMPv2` OT SCADA, forbids `*.0.0.x`/`*.128.0.x` aliasing groups, and enforces `accept-register` + `TTL > 1`.'
        },
        {
          criterion: 'L2 Snooping, Querier & OT Flood Protection',
          weight: '25%',
          expectation: 'Places `ip igmp snooping querier` deterministically at core/distribution, prohibits global snooping disable and `join-group` CPU punts on high-rate VLANs, and restricts `fast-leave` to single-host ports.'
        },
        {
          criterion: 'RPF Alignment, Multipath & QoS Hardware Accuracy',
          weight: '25%',
          expectation: 'Pairs `ip multicast multipath` + `dr-priority`, aligns `2P6Q3T` UADP (`Priority 1 <=15%`, `queue-softmax-multiplier`) vs `C8300` `QFP` `HQoS` (`94% CIR`), and rejects `C9200` as a WAN shaper.'
        },
        {
          criterion: 'Operational Safety & Simulated Validation',
          weight: '20%',
          expectation: 'Provides clear OT freeze-window preconditions, `<30 min` rollback, and reproducible `# (Simulated evidence)` proofs across MSDP, RPF, and QoS queue stats.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy `IGMPv3 + PIM SSM (232.10.0.0/16)` for Enterprise Live Video and Physical Security cameras, eliminating RP/MSDP dependencies, while serving legacy `IGMPv2` OT SCADA groups (`239.10.1.0/24` — avoiding all `*.0.0.x`/`*.128.0.x` MAC-aliasing blocks) via `Anycast-RP (Lo100 10.250.250.1/32)` + `MSDP` mesh across `CORE-1` and `CORE-2` (`C9500-48Y4C`). Core SVIs anchor `ip igmp snooping querier` and `ip pim dr-priority 200`; `ip multicast multipath` + `ip multicast boundary` protect ECMP RPF and WAN/OT edges. QoS enforces `C9300/C9500` `2P6Q3T` hardware queuing (`EF 46` P1 policed `<=15%`, `AF41 34` P2, `AF31 26` SCADA, `softmax` burst tuning) and `C8300 QFP` `HQoS` parent shaping at `94%` of WAN `CIR`.',
        addressingMatrix: [
          'Multicast IPAM (Aliasing-Free): SSM Video 232.10.1.0/24 & Cameras 232.10.2.0/24 (IGMPv3) | OT SCADA ASM 239.10.1.0/24 (IGMPv2) | Forbidden Aliasing Ranges: 239.0.0.x, 239.128.0.x, 232.0.0.x',
          'Anycast-RP & MSDP Peering: Core-1 & Core-2 Anycast Lo100 10.250.250.1/32 | MSDP Source Lo0 10.250.0.11/32 <-> 10.250.0.12/32 | PIM DR Prio 200',
          'QoS Class Mapping (2P6Q3T UADP): P1 EF (46) Voice <=15% Policed | P2 AF41 (34) Live Video | Q3 AF31 (26) OT SCADA | Q4 AF21 (18) Security Cameras | Q5 DF (0) Best Effort',
          'WAN HQoS (Catalyst 8300 QFP): 200 Mbps Carrier CIR -> Parent shape average 188000000 (94%) | Child LLQ 28M + SCADA 20M + Video 50M + Default WRED',
          'OT Protection VLANs: VLAN 300 PLCs (10.30.20.0/24, 100M access, IGMP Snooping v2/v3 ON, No fast-leave on trunks, static-group OIF test only)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== MULTICAST OT SCADA + LIVE VIDEO + QoS TOPOLOGY ===\n' +
          '  [Video Encoder S=10.20.50.10]-----(SSM 232.10.1.10, IGMPv3, TTL=32)\n' +
          '  [OT SCADA Server S=10.30.10.20]--(ASM 239.10.1.10, IGMPv2, TTL=16)\n' +
          '                |\n' +
          '       [CORE-1 C9500 (Anycast-RP 10.250.250.1)]===MSDP===[CORE-2 C9500 (Anycast-RP 10.250.250.1)]\n' +
          '                | 2P6Q3T UADP (P1 EF<=15%, P2 AF41)             | C8300 QFP WAN (HQoS 94% CIR)\n' +
          '       [C9300 IDF (IGMPv3 Snooping ON)]                 [Remote Branch Video/SCADA]\n' +
          '                | 100M Ports (0 Video Flood)\n' +
          '       [Siemens PLC VLAN 300]\n\n' +
          '=== ACCEPTANCE & FAILURE DOMAIN CHECKLIST (SIMULATED EVIDENCE) ===\n' +
          '1. SSM & Anycast-RP MSDP Failover: `show ip mroute 232.10.1.10` confirms `(10.20.50.10, 232.10.1.10)` built directly with `Flags: sT` (zero RP hit); `show ip msdp sa-cache` shows `(10.30.10.20, 239.10.1.10)` synced between `CORE-1` and `CORE-2`—reloading `CORE-1` retains `CORE-2` RP reachability in `<300 ms` via IGP convergence.\n' +
          '2. Zero PLC Flooding & Aliasing Audit: While `10.20.50.10` streams `25 Mbps` video to `232.10.1.10`, `show ip igmp snooping groups vlan 300` shows `0` video joins and `show interfaces Fa1/0/10` (PLC port) reports `0` output multicast video packets.\n' +
          '3. RPF & ECMP Multipath Check: `show ip rpf 10.20.50.10` returns valid `RPF neighbor` matching IGP ECMP (`ip multicast multipath` distributes `(S,G)` joins across both core uplinks).\n' +
          '4. Catalyst `2P6Q3T` & `C8300 HQoS` Microburst Audit: `show platform hardware fed switch active qos queue stats` shows `0` `EF`/`AF31` drops after `softmax-multiplier` tuning, and `C8300` `show policy-map interface` shapes cleanly at `188 Mbps` (`0` silent ISP policer tail-drops; `<30 min` rollback via `configure replace flash:pre-mcast-qos.cfg force`).'
      }
    },
    {
      id: 'arch-rt-ipv6-dualstack-nat64-edge',
      title: 'Enterprise Dual-Stack IPv6 Migration with NAT64/DNS64, 6VPE, RA-Guard, DHCPv6 & PMTUD Edge Resiliency',
      roleFocus: 'Principal Enterprise IPv6 & Core Routing Architect · Catalyst 9500/9300 & Catalyst 8300/ASR1K',
      businessDrivers:
        'Execute a controlled enterprise migration to Dual-Stack IPv6 (`GUA` + `ULA` management/OOB) across campus closets, data centers, and an IPv4-only legacy MPLS core (`6VPE`), while allowing greenfield IPv6-only IoT/BYOD segments to reach legacy IPv4-only SaaS and internal applications cleanly via `NAT64`/`DNS64` + `PREF64 (RFC 8781)`—without disabling DNSSEC, inducing IPv6 PMTUD blackholes, or breaking Layer-2 First-Hop Security.',
      requirements: [
        'Hierarchical IPv6 Addressing Plan (`GUA` + `ULA` + `/64` LANs + `/127` P2P): Carve a synthetic RIPE/ARIN `/40` GUA allocation (`2001:db8:1000::/40`) on nibble boundaries (`/48` per region, `/56` per site, `/64` per VLAN for SLAAC compliance), use `/127` (`RFC 6164`) on every routed P2P link to prevent neighbor-cache ping-pong exhaustion, and dedicate `fd00:100::/48` `ULA` exclusively for OOB management (`VRF Mgmt-intf`) and non-routed telemetry.',
        'Dual-Stack IGP & `6VPE` Over IPv4 MPLS Backbone: Run `OSPFv3` (`RFC 5838` dual AF or IPv6 AF) with `RFC 7166` HMAC-SHA authentication trailers (replacing legacy RFC 4552 IPsec SPIs) or `MP-BGP` IPv6 Unicast inside sites. Deploy **`6VPE` (`MP-BGP VPNv6` over `IPv4 LDP`)** across the IPv4-only MPLS WAN (`mpls mtu >= 1530` on every `P`/`PE` hop) so multi-VRF IPv6 routes traverse the backbone without requiring native IPv6 LDP on core `P` routers.',
        'Client Onboarding (`SLAAC + RDNSS` vs `Stateful DHCPv6`) & `RA-Guard` FHS: Enable `SLAAC` (`A=1`) + `RDNSS` (`RFC 8106`) + stateless `DHCPv6` (`O=1`) on corporate Wi-Fi/BYOD VLANs (mandatory because Android endpoints ignore Stateful DHCPv6-only!), reserving `M=1, A=0` Stateful `DHCPv6` strictly for wired/server VLANs. Harden `C9300` access stacks with `ipv6 nd raguard` (`device-role host` on access ports ONLY; explicit `device-role router` on verified router/distribution uplink trunks!), `ipv6 dhcp guard`, `ipv6 snooping`, and `device-tracking` `limit address-count 6` per port to protect `2,000–4,000` entry FHS binding tables against `RFC 8981` privacy-address exhaustion.',
        'Stateful `NAT64` / `DNS64` (`64:ff9b::/96`) & `PREF64` (`RFC 8781`): Terminate Stateful `NAT64` (`64:ff9b::/96` well-known NSP) on redundant **`Catalyst 8300`/`ASR1K` (`QFP`)** edge routers—explicitly prohibiting `NAT64` placement on `Catalyst 9200/9300` switches lacking QFP Stateful NAT64. Advertise `PREF64` inside Router Advertisements (`RFC 8781`) to support `464XLAT (CLAT)` for legacy IPv4-literal apps, and configure `DNS64` exclusion zones so local DNSSEC-validating stub resolvers do not fail `SERVFAIL`.',
        'PMTUD Integrity & NDP Exhaustion Hardening: Explicitly permit mandatory `ICMPv6` messages (`Type 1 Destination Unreachable`, `Type 2 Packet-Too-Big`, `Type 3 Time Exceeded`, `Type 4 Parameter Problem`, plus link-local `NDP 133–136`) across every perimeter firewall, router ACL, and CoPP policy (`RFC 4890`), apply `ipv6 tcp adjust-mss 1340` on tunnel interfaces, and enforce `ipv6 nd cache interface-limit` + `/127` links to defeat NDP scanning exhaustion.'
      ],
      constraints: [
        'Platform Feature Parity (`QFP` vs `UADP`): `Catalyst 9200/9300` closets CANNOT run Stateful `NAT64` or multi-VRF `6VPE` PE roles; `NAT64` requires `C8300/C8500`/`ASR1K` (`QFP`) or NGFW/ADC appliances, and `6VPE` on `C9500` requires `Network Advantage` + verified MPLS `SDM`/label capacity (`mpls mtu >= 1530`).',
        'RA-Guard Uplink Misconfiguration Blast Radius: Applying `device-role host` `RA-Guard` policy onto a switch-to-router or inter-switch uplink trunk immediately strips IPv6 default gateways from 100% of VLAN hosts—uplink trunk classification MUST pass pre-flight audit.',
        'PMTUD & Android Non-Negotiables: Under `RFC 8200`, routers do NOT fragment IPv6 packets in flight—blocking `ICMPv6 Type 2 (Packet-Too-Big)` creates silent TLS/SSH hangs above tunnel MTU, while `M=1, A=0` breaks Android endpoints entirely.'
      ],
      deliverables: [
        'Enterprise IPv6 Address Plan (`GUA /40` nibble allocation, `/64` VLANs, `/127` P2P links, `ULA` OOB, `64:ff9b::/96` NAT64 NSP).',
        'Campus FHS (`RA-Guard`, `DHCPv6-Guard`, `device-tracking` limits) & `SLAAC+RDNSS` Onboarding Matrix.',
        '`6VPE` MPLS Backbone (`mpls mtu >= 1530`) & `Catalyst 8300 QFP` Stateful `NAT64`/`DNS64`/`PREF64` Architecture Blueprint.',
        'PMTUD, NDP & Dual-Stack Acceptance Checklist (`# (Simulated evidence)` proofs for `PTB Type 2`, `RA-Guard` rogue-router drop, `NAT64/464XLAT` translation, and `<30 min` rollback).'
      ],
      gradingRubric: [
        {
          criterion: 'IPv6 Addressing, SLAAC/DHCPv6 & RA-Guard Accuracy',
          weight: '30%',
          expectation: 'Designs nibble-aligned `/64` + `/127` addressing, pairs `SLAAC+RDNSS` for Android/BYOD compatibility, enforces `device-role router` on uplinks, and caps `device-tracking` against `RFC 8981` exhaustion.'
        },
        {
          criterion: 'NAT64/DNS64, PREF64 & 6VPE Architecture',
          weight: '25%',
          expectation: 'Places Stateful `NAT64` strictly on `C8300/ASR1K` (`QFP`, rejecting `C9300`), plans `PREF64`/`CLAT` + DNSSEC exclusions, and ensures `mpls mtu >= 1530` + IPv4 LDP continuity for `6VPE`.'
        },
        {
          criterion: 'PMTUD & NDP Security Engineering',
          weight: '25%',
          expectation: 'Enforces `RFC 4890` `ICMPv6 Type 2 PTB` across ACLs/CoPP, sets `ipv6 tcp adjust-mss 1340` on tunnels, and blocks NDP cache exhaustion via `/127` links + cache limits.'
        },
        {
          criterion: 'Rollout Phasing, Preconditions & Simulated Validation',
          weight: '20%',
          expectation: 'Sequences dual-stack + IPv6-only pilot waves with DNS/IPv4 fallback, `<30 min` rollback, and verifiable `# (Simulated evidence)` tests.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Allocate `2001:db8:1000::/40` across EMEA (`2001:db8:1000::/48`) and AMER (`2001:db8:1100::/48`) with `/64` per VLAN, `/127` (`RFC 6164`) P2P links, and `fd00:100::/48` `ULA` OOB. Campus closets run `OSPFv3` (`RFC 7166` auth-trailer) + `SLAAC (A=1)` + `RDNSS (RFC 8106)` + `RA-Guard` (`host` on access, `router` on uplinks) with `device-tracking` max `6` addresses/port. Legacy IPv4 MPLS carries multi-VRF IPv6 via `6VPE` (`VPNv6` over `IPv4 LDP`, `mpls mtu 1540`), while redundant `C8300` (`QFP`) edges execute Stateful `NAT64` (`64:ff9b::/96`) + `PREF64` RA option + DNS64 exclusions with explicit `ICMPv6 Type 2 PTB` firewall permits.',
        addressingMatrix: [
          'GUA & ULA Allocation: Global Enterprise 2001:db8:1000::/40 | EMEA 2001:db8:1000::/48 | Site-1 2001:db8:1010::/56 (VLANs /64) | P2P /127 (RFC 6164) | OOB ULA fd00:100::/48',
          'NAT64 & DNS64: Well-Known NSP 64:ff9b::/96 (C8300 QFP Pools 198.51.100.128/26) | PREF64 RA Lifetime 1800s | DNS64 Excluded DNSSEC Zones: corp.example.net',
          '6VPE Backbone: VPNv6 MP-BGP over IPv4 Loopback0 10.250.0.1-20/32 (IPv4 LDP Next-Hop ::FFFF:10.250.0.x) | Core MPLS MTU 1540',
          'Campus Onboarding & FHS: Wi-Fi/BYOD SLAAC A=1, O=1, RDNSS | Wired Servers M=1, A=0 Stateful DHCPv6 | C9300 device-tracking limit address-count 6 | NDP cache interface-limit 500',
          'PMTUD & Edge Hardening: Permit ICMPv6 Types 1,2,3,4,133-136 | Tunnel ipv6 tcp adjust-mss 1340 | OSPFv3 RFC 7166 HMAC-SHA-256 Auth-Trailer'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== DUAL-STACK IPv6 + NAT64/DNS64 + 6VPE TOPOLOGY ===\n' +
          '  [IPv6-Only IoT/BYOD VLAN (SLAAC+RDNSS+PREF64)]       [Dual-Stack Campus VLAN]\n' +
          '                | C9300 (RA-Guard: host on access, router on uplink)\n' +
          '  +-------------+---------------------------------------------+\n' +
          '  |               CORE C9500 (OSPFv3 RFC 7166)                |\n' +
          '  +------+---------------------------------------------+------+\n' +
          '         | 6VPE (VPNv6 / IPv4 LDP, MPLS MTU 1540)      | Stateful NAT64 (64:ff9b::/96)\n' +
          '  [IPv4-Only MPLS P/PE]                         [C8300 QFP Edge + DNS64]\n' +
          '         |                                             |\n' +
          '  [Remote Site IPv6 VRF]                        [Legacy IPv4 SaaS / Apps]\n\n' +
          '=== ACCEPTANCE & FAILURE DOMAIN CHECKLIST (SIMULATED EVIDENCE) ===\n' +
          '1. RA-Guard & NDP Exhaustion Test: Injecting a rogue RA (`fe80::dead:beef`) on `C9300` access port `Gi1/0/12` logs `%FM-4-RAGUARD_DROP` (`show ipv6 nd raguard policy`), while legitimate core RAs traverse `Po1` (`device-role router`) cleanly; `device-tracking` caps dynamic privacy hosts at `6` per port.\n' +
          '2. 6VPE & PMTUD Integrity Test: `show bgp vpnv6 unicast all` resolves remote `2001:db8:1020::/64` via `::FFFF:10.250.0.2` over IPv4 LDP; `ping ipv6 2001:db8:1020::10 size 1500 df` across `1440B` tunnel returns `ICMPv6 Type 2 Packet-Too-Big (MTU 1440)` and TLS/SSH completes with zero hang.\n' +
          '3. Stateful NAT64 / PREF64 Test: An IPv6-only client resolves legacy IPv4 host `198.51.100.50` -> `64:ff9b::c633:6432`; `show nat64 translations` on `C8300` confirms stateful QFP translation (`C9300` remains L2/L3 transit only).\n' +
          '4. Safe Rollback Check: Disabling IPv6 RA advertising (`ipv6 nd ra suppress all`) and withdrawing `64:ff9b::/96` reverts affected VLANs to IPv4-only fallback in `<10 min` (`configure replace flash:pre-ipv6.cfg force`).'
      }
    }
  );

  window.INTERVIEW_PANELS.push(
    {
      id: 'cisco-rt-bgp-bestpath-wan-panel',
      title: 'Principal · BGP 13-Step Best Path, MED Traps, Route Reflectors & Dual-ISP Hybrid TE',
      brief:
        'During a Dual-ISP + AWS Direct Connect WAN outage, `EDGE-2` sets `LOCAL_PREF 300` yet `CORE-1` keeps forwarding via `EDGE-1`, an older ISP route mysteriously outranks a lower `MED` path from a third ISP until BGP resets, a Route Reflector hides backup paths from clients, and a carrier NTU silent cut leaves the optical port `up/up`. Give a 1-minute Principal triage and architecture fix.',
      answer:
        'Check Step 0 before blaming the 13 steps: if `EDGE-2`’s BGP `NEXT_HOP` is unreachable in `CORE-1`’s IGP/RIB (`show bgp ipv4 unicast <pfx>` lacks `valid/best` or `next-hop` is missing `next-hop-self`), `LOCAL_PREF 300` is completely ignored! Next, fix arrival-order `MED` inversion (`ISP-C` vs `ISP-A` vs `ISP-B` non-deterministic grouping) by enabling `bgp deterministic-med` (always) plus `bgp always-compare-med` (if comparing across distinct neighbor ASNs, or prefer `LOCAL_PREF` cleanly). Behind Route Reflectors (`RR`), single best-path reflection suppresses backup paths—deploy `BGP Add-Path` (`RFC 7911`) + `BGP PIC Edge` (`bgp recursion host`) so clients retain alternate exits in FIB. Finally, defeat carrier NTU silent L2 cuts with `BFD` (`300ms x 3`) over eBGP + `RFC 8326` `graceful-shutdown` (`65535:0`) for planned drains, never relying on BGP `GR` for physical cuts.',
      topics: [
        'rt-bgp-13-step-bestpath',
        'rt-bgp-med-aigp-deterministic',
        'rt-bgp-route-reflectors-clusters',
        'rt-bgp-dual-isp-multihoming'
      ]
    },
    {
      id: 'cisco-rt-ospf-isis-lsdb-panel',
      title: 'Principal · OSPF O>OIA>E1>E2, FA/NSSA Translators vs IS-IS DIS/TLVs & Fast SPF',
      brief:
        'Adding a fast `25G` inter-area link fails to pull traffic off a slow `1G` path, a branch `NSSA` loses its default route after migration from `Stub`, `IS-IS` peers over a carrier QinQ link hang in `INIT`, and a 4-node square ring shows `0%` LFA fast-reroute coverage. Walk through all four root causes and fixes.',
      answer:
        'Respect OSPF RFC 2328 / RFC 3101 strict hierarchy before metric: `O > O IA > Type-1 External (E1, N1) > Type-2 External (E2, N2)`—an intra-area `O` `1G` path (`cost 100`) ALWAYS beats an inter-area `O IA` `25G` path (`cost 4`), and Type-1 (`E1`/`N1`) ALWAYS beats Type-2 (`E2`/`N2`) regardless of total cost (`Type-7 P=1 > Type-5` on exact ties per RFC 3101); standardize `auto-cost reference-bandwidth 1000000` (`1 Tbps`) and keep critical intra-area paths inside the same area. For `NSSA`, unlike `area X stub`, standard `area X nssa` injects NO default route unless you add `default-information-originate` or `area X nssa no-summary` (`Totally NSSA`), and dual NSSA ABRs elect the highest `RID` for `Type-7/5` translation (`FA` must remain reachable!). On IS-IS QinQ `INIT` hangs, mismatched `MTU` (L1/L2 `IIH` padding to full `1497/1500B` fails across undersized QinQ) is the #1 culprit—fix physical MTU or tune `clns mtu` consistently and use `isis network point-to-point` to bypass `DIS` overhead. Finally, standard `IP-LFA` (`RFC 5286`) yields `0%` backup coverage in symmetric square rings; deploy `Remote-LFA` or Segment Routing `TI-LFA` for 100% topological protection.',
      topics: [
        'rt-ospf-path-selection-e1-e2',
        'rt-ospf-area-design-stub-nssa',
        'rt-isis-nsap-levels-dis',
        'rt-ospf-timers-spf-ti-lfa'
      ]
    },
    {
      id: 'cisco-rt-redist-vrf-mpls-panel',
      title: 'Principal · Two-Way Redistribution Tag Loops (170 vs 110), VRF-Lite Leak & MPLS L3VPN/SR',
      brief:
        'Bringing up a second DC interconnect `ASBR-2` running mutual `EIGRP <-> OSPF` (or adding a second `C8300` SD-WAN hub bridging `OMP <-> OSPF`) triggers immediate route oscillation, while `MPLS VPNv4` shows remote routes in `show bgp vpnv4 unicast all` that fail to install in `VRF_CORP`. Diagnose and cure both in 1 minute.',
      answer:
        'Identify the Administrative Distance inversion trap immediately: external `EIGRP` (`AD 170`) or SD-WAN `OMP` (`AD 251`) loses to `OSPF` (`AD 110`). When `ASBR-1` redistributes an EIGRP/OMP prefix into OSPF, `ASBR-2` learns it via OSPF (`AD 110`), prefers OSPF over EIGRP/OMP (`170`/`251`), and redistributes it straight back—causing perpetual metric cycling and blackholes! Fix permanently by stamping a deterministic `route tag` (and/or BGP `SoO` extended community) on every redistribution direction (`EIGRP/OMP -> OSPF` tags `65110`, `OSPF -> EIGRP/OMP` tags `65120`) and explicitly denying self-originated tags inbound at BOTH `ASBR-1` and `ASBR-2` (or raising external OSPF AD > 170 only as secondary defense). On `MPLS L3VPN`, routes sitting in `show bgp vpnv4 unicast all` yet missing from `show ip route vrf VRF_CORP` point to either `Route-Target import` mismatch on the receiving PE or an unbroken `LDP`/`SR` LSP gap to the remote PE `/32` `Loopback` (`show mpls forwarding-table` / `show bgp vpnv4 unicast ...` `inaccessible` next-hop).',
      topics: [
        'rt-redist-two-way-tag-loop',
        'rt-vrf-lite-isolation-leaking',
        'rt-mpls-l3vpn-mpbgp-rd-rt',
        'rt-sdwan-wan-handover-bgp-omp'
      ]
    },
    {
      id: 'cisco-rt-mcast-qos-panel',
      title: 'Senior · Multicast RPF/Anycast-RP MSDP, Catalyst 2P6Q3T vs HQoS & Microburst Triage',
      brief:
        'An OT/video multicast group sits stuck in `(*, 239.10.20.50)` with `RPF nbr 0.0.0.0` (and MSDP `Up` yet empty `sa-cache`), while a `200 Mbps` Metro-E circuit on a `Catalyst 8300` suffers severe Teams/VoIP drops despite `show policy-map interface` showing zero drops. Separate and fix both faults.',
      answer:
        'Separate Multicast RPF/MSDP state from sub-rate WAN policer blindness: (1) `RPF nbr 0.0.0.0` proves unicast routing has no PIM-enabled path back to the source/RP (`show ip rpf <src>` + confirm `ip pim sparse-mode` on the exact ECMP/IGP ingress interface—or check `TTL=1` drops and missing `ip multicast multipath`); when MSDP is `Up` yet `sa-cache` is empty, verify `ip pim rp-address` matches the identical Anycast-RP `/32` (`10.250.250.1`), `connect-source Loopback0` uses unique per-core `/32`s (`not` the Anycast IP!), and `RPF` toward the MSDP peer succeeds cleanly. (2) On the `200 Mbps` Metro-E over a `1G` handoff, `show policy-map` reads `0` drops because the `C8300` bursts at `1 Gbps` line rate into the ISP’s `200M` token-bucket policer, which silently drops excess `EF` packets upstream! Fix by wrapping the MQC LLQ child policy inside a `QFP` `HQoS` parent `policy-map` with `shape average 188000000` (`~94%` of CIR to leave headroom for FCS/QinQ/IPsec), and reserve `Catalyst 9300/9500` `2P6Q3T` `queue-softmax-multiplier` tuning for campus `25G->1G` microbursts.',
      topics: [
        'rt-mcast-pim-sm-rp-rpf',
        'rt-mcast-anycast-rp-msdp',
        'rt-qos-cat9k-uadp-vs-cat8k-hqos',
        'rt-qos-voip-teams-microbursts'
      ]
    },
    {
      id: 'cisco-rt-ipv6-fhrp-bfd-panel',
      title: 'Senior · IPv6 PMTUD/RA-Guard/NAT64, Asymmetric BFD, HSRPv2 Preempt & Sub-300ms HA',
      brief:
        'After enabling IPv6 FHS and a strict WAN firewall, IPv6 SSH/TLS hangs after handshake, Android phones fail `M=1, A=0` DHCPv6, `NAT64` fails on a `C9300`, `BFD Echo` flaps across a firewall link, and an `HSRPv2` primary switch blackholes VLAN traffic for 40 seconds immediately after reboot. Fix all five.',
      answer:
        'Clear all five failures cleanly: (1) IPv6 SSH/TLS hanging after TCP handshake is classic `ICMPv6 Type 2 (Packet-Too-Big)` filtering (`RFC 8200` forbids in-flight router fragmentation!) plus ensure `ipv6 nd raguard` uses `device-role router` on switch uplinks (never `host`, which drops legitimate RAs VLAN-wide); (2) Android does NOT support Stateful DHCPv6-only (`M=1, A=0`), so deploy `SLAAC (A=1) + RDNSS (RFC 8106)` on BYOD/Wi-Fi; (3) `Catalyst 9300` lacks general QFP Stateful `NAT64`—terminate `64:ff9b::/96` on `Catalyst 8300`/`ASR1K` (`QFP`) with `PREF64`/`464XLAT` and DNSSEC exclusions; (4) `BFD Echo` loops packets back via the peer’s forwarding plane using your own IP as source/destination, which `uRPF`/firewalls/redirect-checks drop—run `no bfd echo` (pure `BFD Async` mode) across firewalls/SVIs/multihop; and (5) an `HSRPv2` switch preempting immediately upon boot grabs the Active MAC before OSPF/BGP/SVI CEF finishes converging—always configure `standby <grp> preempt delay minimum 120` (or `reload 120`) alongside object tracking.',
      topics: [
        'rt-ipv6-pmtud-ra-guard-tshoot',
        'rt-ipv6-nat64-6pe-6vpe',
        'rt-bfd-async-echo-multihop',
        'rt-fhrp-hsrp-vrrp-glbp'
      ]
    },
    {
      id: 'cisco-rt-forwarding-cef-panel',
      title: 'Architect · RIB/FIB/CEF Hardware Walk, LPM Before AD, Strict uRPF & L2->L3 Core Migration',
      brief:
        'Explain why (1) `show ip route` looks healthy while a `C9500` drops packets (`FED`/`AOM`), (2) an `ip route 10.80.0.0/16 198.51.100.1` (`AD 1`) loses to an `iBGP` `/24` (`AD 200`), (3) enabling `Strict uRPF` breaks a dual-ISP edge cleanly serving both circuits, and (4) you cannot migrate a single stretched `VLAN 20` (`10.20.0.0/24`) across 6 closets to L3 routed access one closet per weekend without re-IPing.',
      answer:
        'Give an Architect-grade hardware and forwarding explanation: (1) On `Catalyst 9500` (`UADP`), `IOSd` RIB feeds `CEF` FIB -> `AOM` -> `FED` hardware TCAM/tables; check `show platform software fed switch active aom summary` (`pending-issue`) and `show ip cef <pfx> detail` (`drop`/`glean`/`unresolved adjacency`) rather than trusting RIB alone (`C8300` uses `QFP` via `show platform hardware qfp active feature cef`). (2) Forwarding ALWAYS runs **Longest Prefix Match (LPM)** across installed RIB prefixes BEFORE comparing **Administrative Distance (`AD`)** (`AD` arbitrates ONLY identical prefix length)—so `/24` (`iBGP AD 200`) beats `/16` (`Static AD 1`) every time! (3) `Strict uRPF` requires the ingress interface to match the exact best FIB egress path for the source IP, dropping valid asymmetric return packets on dual-ISP multihomed routers—use `Loose uRPF` (`reachable-via any`) + `RTBH` on Internet edges and reserve `Strict uRPF` for single-homed customer/access ports. (4) Traditional L3 routed access terminates `VLAN 20` SVIs locally per closet; stretching `10.20.0.0/24` across routed L3 links without re-IPing creates overlapping `/24` announcements and broken ARP unless you either re-IP per closet or introduce an `EVPN/VXLAN` overlay (and remember `C9300 Network Essentials` supports stub/single-area OSPF routed access, while multi-VRF/EVPN requires `Network Advantage`).',
      topics: [
        'rt-rib-fib-cef-hardware-walk',
        'rt-lpm-ad-recursive-ecmp',
        'rt-urpff-asymmetric-ecmp',
        'rt-campus-l2-to-l3-migration'
      ]
    }
  );
})();
