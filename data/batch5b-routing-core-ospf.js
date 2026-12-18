/**
 * Batch 5B Enterprise Routing Core, Forwarding Pipeline & Advanced OSPFv2/OSPFv3 Curriculum:
 * - Subcategory 1 (routing-forwarding-fundamentals): 7 topics covering RIB/FIB/CEF hardware walk (Cat9K UADP vs Cat8K QFP),
 *   LPM/AD/recursion/ECMP polarization, strict vs loose uRPF, MTU/MSS/PMTUD over tunnels, reliable static + IP SLA/EOT/EEM,
 *   campus L2-to-L3 routed access migration, and asymmetric/blackhole triage.
 * - Subcategory 2 (ospf-enterprise-engineering): 9 topics covering OSPF FSM & MTU failures, LSA 1-7 & Forwarding Address,
 *   multi-area Stub/NSSA/translator election, RFC 2328/3101 path selection, ABR/ASBR summarization, virtual/sham links,
 *   fast convergence & IP-FRR/TI-LFA, OSPFv3 AFs & IPsec/Auth-Trailer, and scaling/VRF troubleshooting.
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

  const fwdSub = {
    id: 'routing-forwarding-fundamentals',
    name: 'Forwarding Pipeline, RIB/FIB/CEF & Layer 2-to-Layer 3 Core Architecture',
    summary:
      'IOS-XE control-plane RIB to CEF FIB and adjacency hardware walks on Catalyst 9000 UADP and Catalyst 8000 QFP, LPM/AD/recursion and ECMP polarization, uRPF enforcement, MTU/MSS/PMTUD over tunnels, IP SLA/EOT/EEM failover, L2-to-L3 routed access migration, and blackhole/asymmetry triage.'
  };

  const ospfSub = {
    id: 'ospf-enterprise-engineering',
    name: 'Advanced OSPFv2 & OSPFv3 Enterprise Engineering',
    summary:
      'Production OSPFv2 and OSPFv3 engineering on IOS-XE: neighbor FSM/MTU failures, LSA types 1–7 and Forwarding Address rules, Stub/NSSA/translator election, RFC 2328/3101 path selection, ABR/ASBR summarization, virtual/sham links, SPF/LSA throttling and LFA/TI-LFA, OSPFv3 address families, and VRF-Lite scaling.'
  };

  // ===========================================================================
  // SUBCATEGORY 1: FORWARDING PIPELINE, RIB/FIB/CEF & L2-TO-L3 CORE ARCHITECTURE
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. rt-rib-fib-cef-hardware-walk
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    fwdSub,
    {
      id: 'rt-rib-fib-cef-hardware-walk',
      title: 'Control Plane RIB vs CEF FIB & Adjacency Table Hardware Walk (Cat9K UADP vs Cat8K QFP)',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Trace IOS-XE packet forwarding end-to-end from IOSd control-plane RIB into CEF FIB and Adjacency rewrite tables—contrasting Catalyst 9000 UADP FED/AOM programming with Catalyst 8000 / ASR1000 QFP FMAN-FP pipelines, glean throttling, and hardware consistency verification.',
      tags: [
        'IOS-XE 17.15',
        'RIB',
        'CEF',
        'FIB',
        'Adjacency Table',
        'UADP FED',
        'QFP',
        'Hardware Forwarding'
      ],
      overview:
        'Enterprise routing engineers routinely mistake a valid entry in `show ip route` for guaranteed hardware forwarding. In Cisco IOS-XE, the Routing Information Base (RIB) lives inside the `iosd` control-plane daemon, whereas transit packets never consult `iosd` or the RIB directly. Instead, Cisco Express Forwarding (CEF) compiles best paths into a longest-prefix Forwarding Information Base (FIB) and pre-built Layer 2 header rewrites in the Adjacency Table, then pushes those objects asynchronously down to silicon-specific forwarding managers—`FED` and `AOM` driving UADP ALPM/TCAM on Catalyst 9000 switches, or `FMAN-RP`/`FMAN-FP` programming Quantum Flow Processor (QFP) PPE microcode and DRAM/TCAM on Catalyst 8300/8500 and ASR1000 routers. Understanding glean, receive, drop, and punt adjacencies—and catching RIB-to-ASIC programming drift—separates senior architects from guesswork.',
      keyConcepts: [
        {
          term: 'Control-Plane RIB (`show ip route`) vs Data-Plane CEF FIB (`show ip cef`)',
          detail:
            'The RIB aggregates protocol best paths (Connected, Static, OSPF, EIGRP, BGP) per VRF inside `iosd`. CEF flattens recursive next-hops into an optimized multiway radix/mtrie FIB structure (`fib`) bound to physical egress interfaces and adjacency indices so hardware pipelines resolve L3 forwarding in deterministic O(1) lookup cycles.'
        },
        {
          term: 'Adjacency Table Rewrite & Special Adjacencies (`Glean`, `Receive`, `Null0`, `Punt`)',
          detail:
            '`show adjacency` stores the pre-computed L2 rewrite string (destination MAC, source MAC, 802.1Q tag/encap) per resolved next-hop. Special adjacencies govern edge cases: `Glean` marks connected subnets without resolved ARP/ND entries (punting packet 1 to RP for ARP), `Receive` handles router-owned IPs, `Discard`/`Null0` drops in hardware, and `Punt` elevates exception packets (TTL=1, IP options) to CPU.'
        },
        {
          term: 'Catalyst 9000 UADP Hardware Walk (`IOSd -> FMFP -> AOM -> FED -> UADP`)',
          detail:
            'On Catalyst 9300/9500, RIB/CEF updates flow from `iosd` via `FMAN-RP`/`FMFP` to the Forwarding Engine Driver (`FED`) and Asynchronous Object Manager (`AOM`), which programs UADP ALPM/TCAM L3 tables and L2 rewrite memories. Inspect synchronization via `show platform software fed switch active aom summary` and `show platform software fed switch active ip route`.'
        },
        {
          term: 'Catalyst 8000 / ASR1000 QFP Hardware Walk (`IOSd -> FMAN-RP -> IPC -> FMAN-FP -> QFP`)',
          detail:
            'On Catalyst 8300/8500 and ASR1000 routers, `FMAN-RP` distributes CEF/adjacency objects across internal IPC to `FMAN-FP` (`fman_fp_image`), which programs the QFP hardware data structures in packet-processing DRAM/TCAM for parallel PPE thread execution. Verify via `show platform software object-manager fp active statistics` and `show platform hardware qfp active feature cef-mpls ...`.'
        },
        {
          term: 'ARP Glean Throttling & Anti-DoS Protection',
          detail:
            'When an attacker scans thousands of unallocated hosts inside a connected `/22` SVI, every miss hits a `Glean` adjacency and punts to CPU for ARP resolution. Catalyst 9000 CoPP (`system-cpp-police-forus` / ARP policer) and QFP glean rate-limiters cap CPU punt rates—and architects prevent glean storms with `/31` transit links, strict edge ACLs, or dedicated `Null0` host/subnet protections.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In IOS-XE, RIB-to-FIB separation means control-plane CPU (`iosd`) never touches transit packets unless CEF is disabled or an exception adjacency (`Glean`, `Punt`, `No-route`, IP options) triggers. Interviewers look for clear mastery of the two distinct hardware halves: `FIB` answers "where is the prefix and which adjacency index applies?" while `Adjacency` supplies the exact L2 header rewrite bytes pushed onto the frame.',
        'Preconditions: Verify `ip cef` (and `ipv6 cef`) is globally active, confirm VRF definitions match subinterface bindings, and record baseline `show ip route summary`, `show ip cef summary`, and `show platform software object-manager fp active statistics` (Cat8K) or `show platform software fed switch active aom summary` (Cat9K) before changing routing policy or SDM templates.',
        'Platform Limits: Catalyst 9300 UADP 2.0 holds roughly 32K–64K IPv4 routes depending on `sdm prefer` (`default` vs `nat`/`custom`), whereas Catalyst 9500/9500X scales from 256K up to 2M+ FIB entries and Catalyst 8300/8500 QFP scales to millions of FIB routes in DRAM. Exceeding hardware FIB/ALPM or AOM capacity triggers `Pending`/`Failed` AOM objects or software fallback (`punt-to-cpu`), silently collapsing throughput.',
        'Operational Risk Warning: Never execute `no ip cef` or `no ip route-cache cef` on a live production switch or router—disabling CEF forces packets into software process switching (`iosd`), breaking hardware VRF forwarding, MPLS/EVPN, uRPF, and ECMP while driving control-plane CPU to 100%.',
        'Deterministic Rollback: Restore `ip cef` immediately if disabled; for stuck AOM/CEF hardware state after an adjacency flap, first clear the dynamic neighbor (`clear arp-cache <ip>` or `clear ip cef <prefix>`), verify `pending-issue`/`error-object` counts return to `0`, and schedule a controlled standby RP/chassis reload if FED/FMAN-FP hardware tables remain wedged.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500 / Catalyst 8300 CEF Hardening & Glean/Switchover Baseline',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. Ensure Global CEF & Distributed Forwarding Active ===
ip cef
ipv6 cef
! Prevent recursive/glean storms on unused SVI ranges using /31 P2P transit links
interface TwentyFiveGigE1/0/1
 description L3-CORE-P2P-UPLINK
 no switchport
 ip address 10.254.0.0 255.255.255.254
 ip mtu 9100
 load-interval 30
!
! === 2. Enable Hardware CEF Consistency Checking & Logging ===
cef table consistency-check type scan-rib-ios
cef table consistency-check type scan-lc-rp
cef table consistency-check auto-repair delay 10 holddown 300
!
! === 3. Keep Management & Routing Separate from Data-Plane Glean ===
ip route 10.200.0.0 255.255.0.0 Null0 250 name AGGREGATE-BLACKHOLE-GUARD`
        },
        {
          title: 'RIB, FIB, Adjacency, Cat9K FED/AOM & Cat8K QFP Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip route 10.40.20.0 255.255.255.0
show ip cef 10.40.20.0 255.255.255.0 detail
show adjacency TwentyFiveGigE1/0/1 detail
show platform software fed switch active ip route 10.40.20.0/24
show platform software fed switch active aom summary
show platform software object-manager fp active statistics
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-CORE-01# show ip cef 10.40.20.0 255.255.255.0 detail
! 10.40.20.0/24, epoch 4, flags [rib defined all labels]
!   nexthop 10.254.0.1 TwentyFiveGigE1/0/1
!
! C9500-CORE-01# show adjacency TwentyFiveGigE1/0/1 detail
! Protocol Interface                 Address
! IP       TwentyFiveGigE1/0/1       10.254.0.1(7)
!                                    34182 packets, 4129804 bytes
!                                    epoch 0, sourced in sev-epoch 4
!                                    Encap length 14
!                                    70EA1A22010270EA1A1100010800
!                                    ARP
!
! C9500-CORE-01# show platform software fed switch active aom summary
! AOM Statistics:
!   Total objects       : 14820
!   Pending-issue       : 0
!   Pending-ack         : 0
!   Error objects       : 0`
        }
      ],
      expected:
        'Simulated evidence: `show ip cef 10.40.20.0 255.255.255.0 detail` binds the prefix to `nexthop 10.254.0.1 TwentyFiveGigE1/0/1`, `show adjacency` displays the resolved 14-byte Ethernet MAC header rewrite (`70EA1A22010270EA1A1100010800`), and `show platform software fed switch active aom summary` confirms `Pending-issue: 0` and `Error objects: 0` across UADP hardware.',
      comparisonTable: {
        title: 'IOS-XE Control Plane & Hardware Forwarding Planes: Cat9K UADP vs Cat8K QFP',
        headers: ['Pipeline Component', 'Control Plane (IOSd)', 'Catalyst 9000 (UADP 2.0/3.0)', 'Catalyst 8000 / ASR1K (QFP)'],
        rows: [
          ['Primary Table / Engine', 'RIB (`show ip route`)', 'FED + UADP ALPM/TCAM FIB', 'FMAN-FP + QFP PPE DRAM/TCAM'],
          ['Rewrite Storage', 'CEF `show adjacency`', 'UADP Adjacency Rewrite Table', 'QFP PPE Adjacency + Encap Memory'],
          ['Object Sync Daemon', 'CEF Broker / FMAN-RP', 'AOM (`fed ... aom summary`)', 'FMAN Object Manager (`object-manager fp`)'],
          ['Hardware Verification CLI', '`show ip cef` / `show adjacency`', '`show platform software fed switch active ip route`', '`show platform hardware qfp active feature cef-mpls ...`'],
          ['Unresolved Connected Host', '`Glean` adjacency in CEF', 'Punted via `system-cpp-police-forus` CoPP', 'QFP Glean policer -> RP ARP process']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Traffic to `10.40.20.15` blackholes at a Catalyst 9500 core even though `show ip route` and `show ip cef` both list a valid next-hop',
          causes: [
            'Asynchronous Object Manager (`AOM`) failed to program the route or adjacency into UADP FED hardware due to ALPM/TCAM exhaustion or an object dependency stall.',
            'Stale MAC rewrite in the hardware adjacency table after silent L2 port move or ARP mismatch.'
          ],
          resolution: [
            'Run `show platform software fed switch active aom summary` and `show platform software fed switch active ip route 10.40.20.0/24` to check for `Pending`/`Error` objects or missing ASIC entry.',
            'Run `show consistency-checker l3 ipv4` and refresh adjacency with `clear arp-cache 10.254.0.1` (or `clear ip cef 10.40.20.0 255.255.255.0`).'
          ]
        },
        {
          symptom:
            'Catalyst 8300 edge router experiences sudden CPU spikes in `IOSd` and `FED/FMAN` punt counters while transit traffic slows sharply',
          causes: [
            'External port scan hitting an unallocated `/22` connected SVI triggers continuous `Glean` adjacency punts into RP CPU for ARP resolution.',
            'Packets carrying IP options or mismatched tunnel MTU trigger software exception processing.'
          ],
          resolution: [
            'Check `show platform hardware qfp active statistics drop` and `show platform software punt-path ...` / `show ip cef summary` to confirm high `Glean` or `Punt` volume.',
            'Shrink transit interfaces to `/31`, apply edge ACLs dropping scanning/unused space, and configure `ip options drop` where legacy IP options are unauthorized.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does the IOS-XE forwarding path diverge internally between a Catalyst 9500 (`UADP`) and a Catalyst 8300 (`QFP`) after `IOSd` installs a route in the RIB?',
          a: 'On Catalyst 9500, `IOSd` builds the CEF FIB/adjacency and passes updates via `FMAN-RP` and `AOM` into the Forwarding Engine Driver (`FED`), which programs UADP ASIC ALPM/TCAM and rewrite memories. On Catalyst 8300, `FMAN-RP` sends objects over IPC to `FMAN-FP`, which compiles data structures in DRAM/TCAM executed by parallel QFP Packet Processing Engine (PPE) microcode threads.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact 14 bytes does `show adjacency detail` display on an Ethernet routed uplink, and why does `Encap length 18` appear on a router subinterface?',
          a: 'On an untagged routed interface (`no switchport`), the 14-byte rewrite string is the 6-byte destination MAC, 6-byte source MAC, and 2-byte EtherType (`0x0800` for IPv4). On an 802.1Q subinterface (`encapsulation dot1Q 100`), CEF pre-computes the 4-byte `0x8100 + VLAN ID` tag right inside the adjacency string, raising encap length to 18 bytes.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can `show platform software fed switch active aom summary` show `Pending-issue: 42` even when `show ip route` looks healthy?',
          a: 'AOM manages dependency ordering between hardware objects (interface -> adjacency -> FIB entry -> route). If an underlying adjacency, ECMP load-balance handle, or TCAM/ALPM table runs out of hardware space or hits a stalled dependency, parent FIB objects sit in `Pending-issue`—meaning software `iosd` shows the route while UADP hardware still drops or misroutes packets.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do network architects recommend `/31` addressing on routed transit links instead of `/29` or `/24` beyond simply conserving IPv4 space?',
          a: 'Every unallocated IP inside a connected subnet resolves to a `Glean` adjacency in CEF. Using `/24` or `/29` transit subnets exposes dozens or hundreds of unused IPs that punt packets to the control-plane CPU for ARP generation during scans, whereas `/31` (RFC 3021) has zero broadcast/unused host addresses to exploit.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Walk RIB, CEF FIB, Adjacency & Hardware Verification on IOS-XE',
        objectives: [
          'Correlate `show ip route`, `show ip cef detail`, and `show adjacency detail` for a multi-hop prefix.',
          'Verify `AOM` / `object-manager` synchronization and observe a `Glean` vs `Null0` adjacency.'
        ],
        steps: [
          'Configure a `/31` routed P2P link between two IOS-XE nodes and inspect `show ip cef <remote-loopback> detail` and `show adjacency <if> detail`.',
          'Add a static discard route `ip route 192.0.2.0 255.255.255.0 Null0` and confirm `show ip cef 192.0.2.0/24` resolves directly to `discard` / `Null0` adjacency.',
          'Verify `show platform software fed switch active aom summary` (Cat9K) or `show platform software object-manager fp active statistics` (Cat8K) reports zero pending or error objects.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring IP Unicast Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ip_unicast_routing.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — IP Routing Overview',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-iprouting.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Troubleshooting IP Routing',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/troubleshooting_ip_routing.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 2. rt-lpm-ad-recursive-ecmp
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    fwdSub,
    {
      id: 'rt-lpm-ad-recursive-ecmp',
      title: 'Longest Prefix Match, Administrative Distance Tie-Breaks, Recursive Lookup & ECMP Polarization',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master forwarding vs control-plane decision precedence—LPM overriding Administrative Distance, recursive next-hop resolution traps (including GRE `%TUN-5-RECURDOWN`), and eliminating multi-tier CEF ECMP hash polarization with L4 port inclusion and unique per-tier seeds.',
      tags: [
        'LPM',
        'Administrative Distance',
        'Recursive Routing',
        'ECMP',
        'CEF Polarization',
        'IOS-XE 17.15',
        'Load Balancing'
      ],
      overview:
        'Two of the costliest enterprise routing errors stem from conflating RIB selection with FIB forwarding and misunderstanding ECMP hashing across tiered fabrics. Longest Prefix Match (LPM) ALWAYS governs packet forwarding regardless of Administrative Distance (AD)—an iBGP `/25` (`AD 200`) beats a static `/24` (`AD 1`) every single time—while AD only resolves competing sources for the exact same prefix and mask inside the RIB. Meanwhile, recursive lookups flatten indirect next-hops through the IGP at CEF programming time, yet misconfigured GRE/overlay advertisements easily induce `%TUN-5-RECURDOWN` oscillation. Finally, deploying identical default CEF `universal` L3 hashing across Distribution and Core switches causes severe ECMP polarization where half of your parallel 25G/100G uplinks carry zero traffic.',
      keyConcepts: [
        {
          term: 'Longest Prefix Match (LPM) Precedence Over Administrative Distance',
          detail:
            'In the data plane, CEF matches the most specific subnet mask first (`/32 > /25 > /24 > /0`). Administrative Distance (Connected `0`, Static `1`, eBGP `20`, EIGRP internal `90`, OSPF `110`, IS-IS `115`, RIP `120`, EIGRP external `170`, iBGP `200`) ONLY arbitrates which protocol enters the RIB when two protocols learn the identical prefix and mask.'
        },
        {
          term: 'Recursive Lookup Resolution & Hierarchical CEF',
          detail:
            'When BGP or a static route points to a non-connected next-hop (`ip route 10.50.0.0 255.255.0.0 10.255.0.2`), IOS-XE recursively looks up `10.255.0.2` via IGP until resolving a connected egress interface. CEF collapses this pointer into the FIB (and uses hierarchical PIC pointers on Cat9500/Cat8K so an IGP next-hop shift updates thousands of BGP prefixes via one parent pointer change).'
        },
        {
          term: 'GRE Recursive Routing Loop (`%TUN-5-RECURDOWN`)',
          detail:
            'If an overlay routing protocol (OSPF/EIGRP/BGP) running *across* a GRE tunnel accidentally learns a more-specific or lower-AD route to the tunnel outer `tunnel destination` IP through the tunnel itself, CEF tries to encapsulate the packet inside itself—triggering `%TUN-5-RECURDOWN: Tunnel0 temporarily disabled due to recursive routing`.'
        },
        {
          term: 'CEF ECMP Hash Polarization Across Multi-Tier Topologies',
          detail:
            'By default, `ip cef load-sharing algorithm universal` computes a 32-bit hash over `(src-ip, dst-ip)` using a hardware-generated seed. If two adjacent tiers (Access -> Distribution -> Core) receive identical flow subsets with identical hash inputs/seeds, every flow hashing to bucket 0 at Tier 1 ALSO hashes to bucket 0 at Tier 2—starving half the Tier 2 ECMP uplinks completely.'
        },
        {
          term: 'Mitigating Polarization & Avoiding `per-packet` Reordering',
          detail:
            'Configure `ip cef load-sharing algorithm include-ports source destination` (adds TCP/UDP L4 port entropy) and override the hash seed per tier (`universal <unique-hex-id>` where supported, or Cat9K `ip cef load-sharing algorithm include-ports source destination`) while verifying with `show ip cef exact-route <src> <dst>`. Never enable `ip load-sharing per-packet`—it forces out-of-order TCP packet delivery and jitter.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal engineers clearly separate *RIB insertion* (AD compares identical prefixes across protocols; protocol metric breaks ties inside a single protocol) from *FIB forwarding* (LPM always wins across different prefix lengths). On multi-tier Clos/campus fabrics, explaining how equal hash modulo reduction (`hash(flow) mod N`) maps a biased bucket subset into Tier 2 demonstrates deep packet-pipeline mastery.',
        'Preconditions: Audit protocol ADs (`show ip protocols`), verify `maximum-paths` alignment across OSPF/BGP/EIGRP (up to 4–32 depending on license/platform), and confirm tunnel endpoints (`tunnel destination`) are strictly isolated in an underlay VRF (`tunnel vrf`) or pinned via specific static/underlay routes never advertised inside the overlay.',
        'Platform Limits: Catalyst 9300/9500 defaults to `maximum-paths 4` in OSPF (configurable up to 8–32 based on platform/UADP generation) and supports hardware L3+L4 CEF load-sharing. Note that certain Catalyst 9000 platforms share a global CEF hash seed across stack/chassis unless explicitly differentiated or paired with port-channel `src-dst-mixed-ip-port` hash diversity.',
        'Operational Risk Warning: Adjusting `distance` globally without prefix filtering or introducing an overlapping `/25` static/aggregate route silently hijacks traffic from an entire OSPF/BGP `/24` because LPM beats AD `1` vs `200` unconditionally. Similarly, running `ip load-sharing per-packet` on high-speed ECMP uplinks degrades encrypted/TCP throughput via severe out-of-order segments.',
        'Deterministic Rollback: Save pre-change CEF config (`show running-config | include cef|distance|maximum-paths`) and validate path selection with `show ip cef exact-route`. If ECMP imbalance or routing hijacking occurs, revert `ip cef load-sharing algorithm` to baseline or remove the offending more-specific prefix/AD override and verify recovery with `show ip cef <prefix>`.'
      ],
      cliConfigs: [
        {
          title: 'Anti-Polarization L4 CEF ECMP, Recursive Static Guard & Tunnel Loop Isolation',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. Eliminate L3-Only Polarization Across Campus/WAN Tiers ===
ip cef load-sharing algorithm include-ports source destination
!
router ospf 100
 maximum-paths 8
!
! === 2. Recursive Static Route Requires Explicit 'recursive' Keyword on IOS-XE ===
! Without 'recursive' or valid IGP reachability, non-connected next-hop may fail install
ip route 172.20.0.0 255.255.0.0 10.255.0.12 name CORE-LOOPBACK-RECURSIVE
!
! === 3. Prevent GRE %TUN-5-RECURDOWN via Underlay VRF Separation ===
vrf definition UNDERLAY-WAN
 rd 65100:999
 address-family ipv4
 exit-address-family
!
interface Tunnel10
 description OVERLAY-CORP-GRE
 ip address 10.253.10.1 255.255.255.252
 tunnel source GigabitEthernet0/0/0
 tunnel destination 198.51.100.2
 tunnel vrf UNDERLAY-WAN`
        },
        {
          title: 'Verifying LPM vs AD, Recursive Resolution & Exact ECMP Path Selection',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip route 172.20.10.0
show ip cef 172.20.10.0 255.255.255.0 internal
show ip cef exact-route 10.10.1.50 172.20.10.20
show ip cef exact-route 10.10.1.50 172.20.10.20 51204 443
show cef interface GigabitEthernet0/0/1
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C8300-EDGE-01# show ip cef 172.20.10.0 255.255.255.0 internal
! 172.20.10.0/24, epoch 2, flags [rib defined all labels], RIB[S], refcnt 6
!   recursive via 10.255.0.12[RM:IPv4:0], fib 7F82B1041200, 1 terminal fib
!     path list 7F82B1098400, 2 locks, per-destination, flags 0x4D
!       path 7F82B10984A0, share 1/1, type recursive nexthop, for IPv4
!         nexthop 10.255.0.12, IPv4 midchain, recursive via 10.254.0.1 Te0/0/0
!         nexthop 10.255.0.12, IPv4 midchain, recursive via 10.254.0.5 Te0/0/1
!
! C8300-EDGE-01# show ip cef exact-route 10.10.1.50 172.20.10.20 51204 443
! 10.10.1.50 -> 172.20.10.20 =>IP adj out of TenGigabitEthernet0/0/1, addr 10.254.0.5`
        }
      ],
      expected:
        'Simulated evidence: `show ip cef 172.20.10.0/24 internal` displays recursive resolution through `10.255.0.12` fanned across two ECMP terminal adjacencies (`Te0/0/0` and `Te0/0/1`), while `show ip cef exact-route` using L4 ports `51204 -> 443` hashes deterministically onto `TenGigabitEthernet0/0/1` via `include-ports` CEF balancing.',
      comparisonTable: {
        title: 'Routing Decision Hierarchy & CEF Load-Sharing Modes',
        headers: ['Mechanism', 'Evaluation Stage', 'Primary Criterion', 'Operational Pitfall'],
        rows: [
          ['Administrative Distance (AD)', 'RIB Insertion (Control Plane)', 'Lowest AD wins for *exact* same prefix/mask', 'Losing to an overlapping `/25` even if AD=1'],
          ['Protocol Metric', 'RIB Insertion (Intra-Protocol)', 'Lowest cost/composite metric / BGP path attr', 'Ignoring LPM or AD difference across protocols'],
          ['Longest Prefix Match (LPM)', 'CEF FIB Lookup (Data Plane)', 'Longest matching mask (`/32` beats `/24`)', 'Unintended more-specific route hijacking traffic'],
          ['CEF `universal` (L3 Only)', 'ECMP Bucket Selection', 'Src/Dst IP + per-device hash seed', 'Multi-tier ECMP polarization if seeds align'],
          ['CEF `include-ports` (L3+L4)', 'ECMP Bucket Selection', 'Src/Dst IP + Src/Dst TCP/UDP port', 'Non-IP/GRE single-tunnel flows still hash to 1 path']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A static route `ip route 10.80.0.0 255.255.0.0 198.51.100.1` (`AD 1`) sits in the config, yet traffic for `10.80.5.10` keeps forwarding out an iBGP path (`AD 200`)',
          causes: [
            'iBGP learned a more-specific `/24` (`10.80.5.0/24`) while the static route is `/16` (`10.80.0.0/16`), so LPM selects `/24` before AD is ever compared.',
            'Alternatively, the static next-hop `198.51.100.1` is unreachable in the RIB, preventing the static route from entering the RIB.'
          ],
          resolution: [
            'Run `show ip route 10.80.5.10` and `show ip cef 10.80.5.10` to reveal the exact longest matching prefix installed in FIB.',
            'Align prefix specificity (`/24` vs `/16`) or filter the unintended more-specific BGP prefix via `ip prefix-list` inbound.'
          ]
        },
        {
          symptom:
            'Dual 25G core uplinks run `OSPF` ECMP (`maximum-paths 4`), yet `TenGigabitEthernet1/0/1` carries 92% of traffic while `TenGigabitEthernet1/0/2` carries <8%',
          causes: [
            'Traffic is dominated by single-pair NAT/tunnel/proxy flows (`src-ip`, `dst-ip` identical) while CEF uses default L3-only `universal` hashing.',
            'Upstream distribution switch uses identical CEF hash parameters/seeds, producing multi-tier ECMP polarization.'
          ],
          resolution: [
            'Verify per-flow hashing via `show ip cef exact-route <src> <dst> <sport> <dport>` and inspect `show interface` 30-second rates.',
            'Enable `ip cef load-sharing algorithm include-ports source destination` on IOS-XE routers/switches and ensure upstream EtherChannels use complementary `src-dst-mixed-ip-port` hashing.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If an iBGP peer advertises `10.60.12.0/24` (`AD 200`) and you configure `ip route 10.60.0.0 255.255.0.0 192.0.2.1` (`AD 1`), which path forwards packet `10.60.12.45` and why?',
          a: 'The iBGP path forwards the packet. Administrative Distance (`1` vs `200`) is ONLY evaluated when two routing sources compete for the identical prefix and mask (`10.60.12.0/24` vs `10.60.12.0/24`). Because `/24` is a longer prefix match than `/16`, both routes enter the RIB and CEF LPM deterministically chooses `10.60.12.0/24`.',
          difficulty: 'Senior'
        },
        {
          q: 'Explain mechanically how ECMP polarization starves links in a 3-tier campus (Access -> Distribution -> Core) even when every router has 4 equal-cost paths.',
          a: 'When Tier 1 hashes flows across 4 links using `(src-ip, dst-ip)` and a deterministic hash algorithm, all traffic landing on Uplinks 1 and 2 corresponds only to hash buckets `{0, 1}`. If Tier 2 Distribution runs the exact same hash function and seed, those packets re-hash to the exact same buckets `{0, 1}`—leaving Uplinks 3 and 4 at Tier 2 completely idle.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does placing `tunnel vrf UNDERLAY-WAN` on a GRE tunnel permanently prevent `%TUN-5-RECURDOWN` oscillation?',
          a: 'Separating the outer tunnel source/destination into `UNDERLAY-WAN` isolates the physical transport routing table from the overlay VRF (`global` or `CORP`) running OSPF/BGP inside the tunnel. Even if the overlay advertises the outer `tunnel destination` prefix, that advertisement stays confined to the overlay VRF and can never overwrite the underlay recursive next-hop.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is `ip cef load-sharing algorithm include-ports source destination` useless for balancing site-to-site IPsec ESP or GRE traffic between two hub routers?',
          a: 'Encapsulated GRE (IP protocol 47) and ESP (IP protocol 50) packets have no TCP/UDP Layer 4 port headers in the outer IP packet, and every packet between the two tunnel endpoints shares the exact same outer `(src-ip, dst-ip)`. Balancing single-tunnel aggregates requires multiple outer IPs (multipoint/DMVPN TLOCs), GRE key entropy, or L2/MPLS entropy labels.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Test LPM vs AD Precedence, Recursive Static Resolution & ECMP Hash Distribution',
        objectives: [
          'Demonstrate LPM overriding Administrative Distance `1` vs `200` and `110` in the CEF FIB.',
          'Observe `show ip cef exact-route` bucket shifts before and after enabling `include-ports source destination`.'
        ],
        steps: [
          'Configure a `/16` static route `ip route 10.99.0.0 255.255.0.0 <next-hop-A>` (`AD 1`) alongside an iBGP-advertised `/24` subset `10.99.10.0/24` (`AD 200`); verify `show ip cef 10.99.10.5` selects the `/24` iBGP path despite higher AD.',
          'Configure two equal-cost `/31` links and verify `show ip cef exact-route` for two flows sharing `(src-ip, dst-ip)` with different TCP ports (`443` vs `8443`).',
          'Enable `ip cef load-sharing algorithm include-ports source destination` and confirm the flows now distribute across both uplinks.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Protocol-Independent Features (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/protocol_independent_features.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — IP Routing Protocol-Independent Features',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — Load-Sharing IP Packets Over Multiple Paths',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-load-ip-packets-0.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 3. rt-urpff-asymmetric-ecmp
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    fwdSub,
    {
      id: 'rt-urpff-asymmetric-ecmp',
      title: 'Strict vs Loose uRPF, Asymmetric Routing Traps & ACL/CEF Drop Diagnostics',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Deploy Unicast Reverse Path Forwarding (`rx` strict vs `any` loose, `allow-default`, exception ACLs) without dropping legitimate asymmetric multi-homed flows, DHCP broadcasts, or VRF traffic—and diagnose hardware uRPF drops in UADP/QFP.',
      tags: [
        'uRPF',
        'Strict vs Loose',
        'Asymmetric Routing',
        'Anti-Spoofing',
        'CEF',
        'IOS-XE 17.15',
        'BCP 38'
      ],
      overview:
        'Unicast Reverse Path Forwarding (uRPF, RFC 3704 / BCP 38) harnesses the CEF FIB directly in forwarding silicon to drop IP-spoofed packets before they consume firewall, NAT, or server capacity. Yet deploying Strict uRPF (`ip verify unicast source reachable-via rx`) blindly on dual-homed WAN edges, HSRP campus trunks, or asymmetric ISP peerings triggers immediate silent outages whenever return traffic enters an interface that differs from the best outbound CEF path. Conversely, misconfiguring Loose uRPF with `allow-default` when a `0.0.0.0/0` default route exists nullifies anti-spoofing completely except for explicit `Null0` blackholes. Senior engineers match Strict vs Loose mode to topological symmetry, pair DHCP/exception ACLs cleanly, and isolate silent hardware uRPF discards in UADP and QFP telemetry.',
      keyConcepts: [
        {
          term: 'Strict uRPF (`reachable-via rx`) & Topological Symmetry Mandate',
          detail:
            'Strict uRPF checks the source IP in the ingress VRF CEF FIB and permits the packet ONLY if the *same ingress interface* is an active egress path back to that source IP (including ECMP members). Ideal for single-homed stub access closets or customer edge ports (`BCP 38`); fatal on dual-homed routers experiencing asymmetric routing.'
        },
        {
          term: 'Loose uRPF (`reachable-via any`) & The `allow-default` Trap',
          detail:
            'Loose uRPF verifies only that the source IP resolves to *any* valid non-`Null0` route in the VRF FIB regardless of egress interface—making it safe for multi-homed internet edges and remote-triggered blackhole (`RTBH`) filtering. CRITICAL TRAP: appending `allow-default` when a `0.0.0.0/0` route exists matches EVERY unallocated source IP, reducing Loose uRPF to a `Null0`-only check!'
        },
        {
          term: 'Exception ACLs & DHCP (`0.0.0.0`) Handling',
          detail:
            'When applying uRPF (`rx` or `any <acl>`), an optional standard/extended ACL evaluates packets that *fail* the RPF check: entries matching `permit` in the ACL are bypassed and logged (`ip verify unicast ... <acl>`), while denied packets drop. Note that DHCP `DISCOVER`/`REQUEST` (`src 0.0.0.0`) bypasses uRPF automatically for BOOTP/DHCP relay unless blocked explicitly—verify platform caveats on SVIs running DHCP Snooping.'
        },
        {
          term: 'Multi-VRF & Asymmetric ECMP Interactions',
          detail:
            'uRPF evaluates strictly against the FIB of the ingress interface VRF (`ip verify unicast source reachable-via ...`). In ECMP (`maximum-paths >= 2`), Strict uRPF passes packets arriving on *any* of the active ECMP interfaces for that source prefix, EXCEPT when one link uses a different BGP Local-Preference/OSPF cost causing strictly unidirectional transit.'
        },
        {
          term: 'Hardware Enforcement & Drop Telemetry (`show ip interface` / QFP / FED)',
          detail:
            'uRPF runs in hardware on both Catalyst 9000 UADP and Catalyst 8000 QFP at line rate—meaning failed packets never trigger CPU debugs (`debug ip packet` sees nothing!). Confirm drops via `show ip interface <if> | include verify` (`verification drops` / `suppressed verification drops`) and `show platform hardware qfp active statistics drop` (`URPF_DROP`).'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In IOS-XE, uRPF leverages the exact CEF radix/ALPM table already maintained for destination lookups, adding a reverse source-IP lookup stage in the ingress pipeline. Architects distinguish Strict mode (anti-spoofing for customer/access edge) from Loose mode (ISP-facing edge accepting asymmetric BGP paths while blocking bogons/RTBH `Null0` sources).',
        'Preconditions: Confirm `ip cef` is globally active, audit routing symmetry across all redundant links (`show ip route` + `show ip bgp` + `show ip cef exact-route`), map legitimate `Null0` or default routes, and attach an exception ACL with `log` temporarily during pilot validation before enabling strict enforcement.',
        'Platform Limits: Catalyst 9300/9500 UADP supports hardware IPv4/IPv6 uRPF (`ipv6 verify unicast source reachable-via ...`), though older/entry Catalyst 9200 SKUs have tighter TCAM/feature boundaries (check Release Notes before applying ACL-coupled uRPF across 48+ SVIs). Note that uRPF on GRE/IPsec tunnels inspects the *inner* decrypted packet only when configured on the `Tunnel` interface and *outer* IP on the physical WAN interface.',
        'Operational Risk Warning: Enabling Strict uRPF (`rx`) on an HSRP campus SVI where traffic leaves Switch A and returns via Switch B, or on dual-ISP interfaces without symmetric BGP best-path parity, causes an immediate hard blackhole for legitimate user traffic with zero syslog alerts unless monitored via `verification drops` counters.',
        'Deterministic Rollback: Remove `no ip verify unicast source reachable-via ...` (or swap `rx` -> `any` without `allow-default`) on the impacted ingress interface; traffic restores instantaneously in hardware with zero session reset or protocol flap.'
      ],
      cliConfigs: [
        {
          title: 'Strict uRPF on Stub Customer Port vs Loose uRPF + RTBH on Dual-ISP Edge',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / Catalyst 9500)',
          code: `! === 1. Exception ACL for Authorized Asymmetric Partner / DHCP Health ===
ip access-list standard ACL_URPF_EXCEPT
 permit 192.0.2.0 0.0.0.255 log
!
! === 2. Strict uRPF on Single-Homed Access / Customer Edge ===
interface GigabitEthernet0/0/1
 description CUST-SINGLE-HOMED-STUB
 ip address 198.51.100.1 255.255.255.252
 ip verify unicast source reachable-via rx ACL_URPF_EXCEPT
!
! === 3. Loose uRPF on Dual-ISP Asymmetric Peering (NO allow-default!) ===
interface TenGigabitEthernet0/1/0
 description ISP-A-ASYMMETRIC-PEERING
 ip address 203.0.113.2 255.255.255.252
 ip verify unicast source reachable-via any
!
! === 4. IPv6 Strict uRPF on Dual-Stack Access SVI ===
interface Vlan120
 description CORP-USER-VLAN
 ip address 10.120.0.1 255.255.255.0
 ipv6 address 2001:DB8:120::1/64
 ip verify unicast source reachable-via rx
 ipv6 verify unicast source reachable-via rx`
        },
        {
          title: 'Diagnosing Hardware uRPF Drops via Interface Counters & QFP/FED Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip interface TenGigabitEthernet0/1/0 | include verify|drops
show ip cef 198.51.100.25
show platform hardware qfp active statistics drop
show platform software fed switch active ifm mappings
show access-lists ACL_URPF_EXCEPT
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C8300-WAN-01# show ip interface TenGigabitEthernet0/1/0 | include verify|drops
!   IP verify source reachable-via RX
!    184920 verification drops
!    0 suppressed verification drops
!
! C8300-WAN-01# show platform hardware qfp active statistics drop
! -------------------------------------------------------------------------
! Global Drop Stats                         Packets                  Octets
! -------------------------------------------------------------------------
! IpUrpf                                     184920                11834880`
        }
      ],
      expected:
        'Simulated evidence: `show ip interface TenGigabitEthernet0/1/0` confirms `184920 verification drops` caused by `IP verify source reachable-via RX` on an asymmetric ISP peering link, matching `IpUrpf 184920` inside `show platform hardware qfp active statistics drop`. Switching the peering port to `reachable-via any` halts the false-positive drops immediately.',
      comparisonTable: {
        title: 'uRPF Modes & Topological Fit Matrix',
        headers: ['uRPF Configuration', 'FIB Validation Rule', 'Asymmetric Path Behavior', 'Recommended Deployment Boundary'],
        rows: [
          ['`reachable-via rx` (Strict)', 'Source IP exists & egress = ingress interface', 'DROPS asymmetric traffic immediately', 'Single-homed customer links, access SVIs'],
          ['`reachable-via rx allow-default`', 'Permits ingress if `0.0.0.0/0` uses ingress', 'Permits if default route uses same link', 'Single-ISP stub branch router only'],
          ['`reachable-via any` (Loose)', 'Source IP exists in VRF FIB (non-Null0)', 'PERMITS asymmetric multi-ISP paths', 'Dual-ISP DFZ edge + RTBH (`Null0`) mitigation'],
          ['`reachable-via any allow-default`', 'Source matches any route including `0.0.0.0/0`', 'PERMITS nearly all traffic (weak!)', 'Avoid unless only dropping explicit `Null0` prefixes'],
          ['`rx/any <ACL>`', 'Failed packets checked against ACL permit', 'Permits listed exceptions cleanly', 'Gradual rollout logging or known asymmetric peers']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After hardening both dual-ISP routers (`EDGE-1`, `EDGE-2`) with `ip verify unicast source reachable-via rx`, half of inbound SaaS connections silently fail even though ICMP pings from `EDGE-1` succeed',
          causes: [
            'Outbound traffic prefers `EDGE-1` (higher BGP Local-Preference), while remote ISPs return packets via `EDGE-2` (`AS-Path` shorter)—failing Strict `rx` uRPF check on `EDGE-2`.',
            'ICMP pings sourced from `EDGE-1` exit `EDGE-1` and often return to `EDGE-1` peering subnet directly, masking the transit asymmetry.'
          ],
          resolution: [
            'Verify `show ip interface <wan-if> | include verify` on `EDGE-2` for rapidly climbing `verification drops` and `IpUrpf` QFP counters.',
            'Switch external ISP peering interfaces from `reachable-via rx` to `reachable-via any` (without `allow-default` when receiving full/partial ISP tables) or remove Strict uRPF from asymmetric WAN trunks.'
          ]
        },
        {
          symptom:
            'Loose uRPF (`reachable-via any allow-default`) fails to block spoofed RFC 1918 or unallocated source packets entering from an untrusted partner link',
          causes: [
            'The VRF contains a `0.0.0.0/0` default route and `allow-default` was configured, causing every non-`Null0` source IP to match the default route and pass uRPF.',
            'No explicit `Null0` discard route or inbound ACL exists for RFC 1918 / bogon blocks.'
          ],
          resolution: [
            'Remove `allow-default` if the partner/ISP sends specific prefixes, or install explicit `Null0` blackhole routes (`ip route 10.0.0.0 255.0.0.0 Null0`) combined with strict inbound anti-bogon `ip access-group` filters.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does adding `allow-default` to Loose uRPF (`ip verify unicast source reachable-via any allow-default`) effectively disable bogon anti-spoofing when a default route exists?',
          a: 'Loose uRPF only verifies that *some* route exists for the source IP. When `allow-default` is active and `0.0.0.0/0` sits in the FIB, any spoofed IP that does not hit a more-specific `Null0` blackhole matches `0.0.0.0/0` and passes—rendering Loose uRPF only useful for explicit RTBH `Null0` drops.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Strict uRPF behave on a dual-uplink Catalyst 9300 running OSPF ECMP vs an active/standby HSRP campus SVI?',
          a: 'Over OSPF ECMP (`maximum-paths 2`), CEF populates both physical uplinks in the FIB path list for the source prefix, so Strict uRPF accepts packets arriving on either ECMP interface. Across an HSRP pair, however, the active router owns the outbound path while return traffic landing on the standby distribution switch points back across the inter-switch link rather than the ingress uplink—breaking Strict uRPF.',
          difficulty: 'Senior'
        },
        {
          q: 'If `debug ip packet detail` shows zero output while Strict uRPF is silently dropping customer packets, where do you prove the drop in 15 seconds?',
          a: 'Hardware CEF drops uRPF failures directly inside the UADP or QFP forwarding pipeline before packets ever punt to `IOSd` CPU. You prove it immediately via `show ip interface <if> | include verify` (`verification drops`) and `show platform hardware qfp active statistics drop` (`IpUrpf`) on Cat8K or `show platform hardware fed switch active fwd-asic drops` on Cat9K.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you stage Strict uRPF safely across 40 branch WAN interfaces without risking an unannounced outage from unexpected asymmetric flows?',
          a: 'Attach a permit-any exception ACL with `log` (`ip verify unicast source reachable-via rx ACL_URPF_LOG_ONLY` containing `permit ip any any log`) first. Any flow that fails the RPF check hits the ACL `permit` instead of dropping and generates a syslog alert showing exact failing source IPs so you fix routing symmetry before enforcing drops.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce Strict uRPF Asymmetric Drop, Loose RTBH Drop & Exception ACL Audit',
        objectives: [
          'Observe Strict `rx` uRPF dropping asymmetric return traffic in hardware counters.',
          'Validate Loose `any` uRPF permitting asymmetric paths while dropping an explicit `Null0` RTBH source.'
        ],
        steps: [
          'Build a triangle topology (`R1` dual-homed to `R2` and `R3`) where `R1` prefers `R2` outbound (`OSPF cost 10`) while `R3` sends traffic to `R1` (`cost 50` on `R1->R3`).',
          'Apply `ip verify unicast source reachable-via rx` on `R1` facing `R3`; generate test traffic from `R3` and observe `verification drops` increment on `show ip interface`.',
          'Change `R1` facing `R3` to `reachable-via any`, verify asymmetric traffic succeeds, then add `ip route <spoofed-src> 255.255.255.255 Null0` on `R1` and confirm Loose uRPF drops packets from that `Null0` source.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring Unicast Reverse Path Forwarding (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_unicast_reverse_path_forwarding.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring IP Unicast Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ip_unicast_routing.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 4. rt-mtu-mss-pmtud-tunnels
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    fwdSub,
    {
      id: 'rt-mtu-mss-pmtud-tunnels',
      title: 'IPv4/IPv6 MTU, TCP MSS Clamping, DF Bit, PMTUD Blackholes & GRE/IPsec Fragmentation',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent silent TLS/SMB/API hangs over GRE, IPsec, and MPLS/VXLAN overlays by engineering L2/L3 MTU budgets, `ip tcp adjust-mss` / `ipv6 tcp adjust-mss`, ICMP Type 3 Code 4 / ICMPv6 Type 2 PTB preservation, and DF-bit fragmentation rules.',
      tags: [
        'MTU',
        'TCP MSS',
        'PMTUD',
        'ICMPv6 PTB',
        'GRE',
        'IPsec',
        'Fragmentation',
        'IOS-XE 17.15'
      ],
      overview:
        'Few network outages baffle junior teams faster than the "ping works, TCP connects, yet HTTPS/API/SAML stalls forever" failure. Every encapsulation layer—GRE (`24B`), IPsec ESP AES-GCM (`50–62B` + optional `8B` NAT-T), VXLAN (`50B`), or carrier QinQ (`4B`)—eats into the 1500-byte Ethernet payload ceiling. When endpoints set the IPv4 Don\'t Fragment (`DF=1`) bit or use IPv6 (where `RFC 8200` strictly prohibits intermediate router fragmentation), oversized packets rely on Path MTU Discovery (PMTUD) returning ICMP Type 3 Code 4 (*Fragmentation Needed*) or ICMPv6 Type 2 (*Packet Too Big*). Any firewall or CoPP policer discarding those ICMP feedback messages triggers a silent PMTUD blackhole. Mastering exact tunnel overhead math, directional `ip tcp adjust-mss` clamping, and fragmentation trade-offs prevents overlay data-plane hangs.',
      keyConcepts: [
        {
          term: 'L2 Interface MTU vs L3 `ip mtu` vs TCP MSS Math',
          detail:
            'Physical Ethernet MTU (`1500B`, or jumbo `9198B`/`9216B`) sets the maximum L3 packet before L2 drop; `ip mtu` bounds the IP packet size before L3 IPv4 fragmentation; TCP `MSS` (Maximum Segment Size = `IP MTU - 20B IP - 20B TCP = 1460B` for IPv4, or `- 40B IPv6 - 20B TCP = 1440B`) caps payload inside the `SYN`/`SYN-ACK` handshake.'
        },
        {
          term: 'GRE + IPsec Encapsulation Overhead & Recommended `1400/1360` Baseline',
          detail:
            'Standard GRE adds `24B` (20B outer IP + 4B GRE); IPsec ESP tunnel mode with AES-256-GCM + UDP NAT-T adds `~54–66B` (up to `~73B` with AES-CBC-SHA256 padding). Over a `1500B` ISP circuit, setting `ip mtu 1400` and `ip tcp adjust-mss 1360` on the `Tunnel` interface gives safe headroom for TCP timestamps/options without outer fragmentation.'
        },
        {
          term: 'IPv4 PMTUD (`DF=1`) vs IPv6 Mandatory Source Fragmentation (`RFC 8200`)',
          detail:
            'In IPv4, packets with `DF=0` fragment at mid-path routers (hurting CPU/QFP), whereas `DF=1` triggers ICMP Type 3 Code 4 (*Frag Needed, Next-Hop MTU*). In IPv6 (`RFC 8200`), intermediate routers NEVER fragment packets—every packet exceeding link `ipv6 mtu` drops and relies strictly on ICMPv6 Type 2 (*Packet Too Big*) reaching the sender.'
        },
        {
          term: 'Why `ip tcp adjust-mss` Only Protects TCP (Not UDP/QUIC/IKE/DTLS)',
          detail:
            '`ip tcp adjust-mss 1360` rewrites the MSS option inside TCP `SYN` and `SYN-ACK` packets in both directions on the interface—fixing HTTPS, SSH, SMB, and SQL seamlessly even if PMTUD ICMP is blocked. However, UDP applications (QUIC/HTTP3, large DNSSEC responses, Kerberos UDP, WireGuard/DTLS) have no SYN MSS negotiation and STILL fail silently if PMTUD ICMP is blocked!'
        },
        {
          term: '`tunnel path-mtu-discovery` vs `crypto ipsec df-bit clear` Trade-Offs',
          detail:
            '`tunnel path-mtu-discovery` lets the GRE/IPsec tunnel dynamically track outer path MTU drops and reflect ICMP PTB back to inner hosts. `crypto ipsec df-bit clear` strips `DF=1` before encryption as a tactical workaround when an ISP drops PMTUD ICMP—forcing post-encryption or pre-encryption fragmentation on router QFP/CPU at significant throughput penalty.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects verify all three layers simultaneously: physical L2 transport (`mtu`), virtual tunnel `ip mtu` / `ipv6 mtu`, and TCP clamping (`adjust-mss`). They also explain why standard `ping <dst>` (64-byte ICMP) passes 100% of the time while TLS fails right after `ClientHello`—the server\'s `ServerHello` + X.509 certificate chain exceeds `~1420B` with `DF=1` and drops silently at the tunnel ingress.',
        'Preconditions: Measure true physical path MTU end-to-end across underlay ISP circuits using `ping <peer> size 1500 df-bit` on IOS-XE (total 1500-byte IPv4 datagram), audit CoPP and perimeter ACLs to confirm ICMP Type 3 Code 4 and ICMPv6 Type 2 are explicitly permitted inbound/outbound, and verify jumbo MTU (`system mtu 9198` on Cat9K) consistently on all campus/DC transit trunks.',
        'Platform Limits: Catalyst 9300/9500 switches do NOT support hardware IPsec crypto offloads (except `C9300X` UADP 2.0sec or `C9500X` hardware limitations per release; standard Cat9K lacks QFP IPsec!), whereas Catalyst 8300/8500 QFP handles line-rate IPsec encryption and pre-fragmentation. Note also `ip mtu` changes on Cat9K SVIs vs physical L3 ports follow `system mtu` ceilings (requires reload on some Cat9200/9300 platforms when raising `system mtu`!).',
        'Operational Risk Warning: Applying `ip tcp adjust-mss 1360` with an overly low value globally on high-speed datacenter interfaces shrinks packet payload efficiency and doubles packet-per-second load on firewalls, while blocking ICMPv6 Type 2 on perimeter firewalls silently breaks ALL IPv6 UDP/QUIC and large TLS connections across the enterprise.',
        'Deterministic Rollback: Keep pre-change interface `mtu`, `ip mtu`, and `adjust-mss` lines documented; remove `no ip tcp adjust-mss` or revert `ip mtu 1500` cleanly if unexpected overhead shifts occur, and replace temporary `crypto ipsec df-bit clear` workarounds once perimeter ICMP Type 3 Code 4 / Type 2 filtering is corrected.'
      ],
      cliConfigs: [
        {
          title: 'Hardened GRE/IPsec Tunnel MTU, Dual-Stack TCP MSS Clamping & PMTUD ACL',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / Catalyst 9500)',
          code: `! === 1. Permit Essential PMTUD ICMPv4 & ICMPv6 Messages on Perimeter ACL ===
ip access-list extended ACL_WAN_INBOUND
 permit icmp any any packet-too-big
 permit icmp any any time-exceeded
 permit icmp any any unreachables
!
ipv6 access-list ACL_WAN_V6_INBOUND
 permit icmp any any packet-too-big
 permit icmp any any time-exceeded
!
! === 2. GRE Tunnel Over 1500B Underlay with Safe MSS Clamping ===
interface Tunnel100
 description BRANCH-TO-HQ-IPSEC-GRE
 ip address 10.250.100.1 255.255.255.252
 ipv6 address 2001:DB8:250:100::1/126
 ip mtu 1400
 ipv6 mtu 1380
 ip tcp adjust-mss 1360
 ipv6 tcp adjust-mss 1320
 tunnel source TenGigabitEthernet0/0/0
 tunnel destination 198.51.100.10
 tunnel path-mtu-discovery`
        },
        {
          title: 'DF-Bit Path MTU Probing, Tunnel Diagnostics & Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `ping 198.51.100.10 size 1500 df-bit
ping 10.250.100.2 size 1400 df-bit
ping 10.250.100.2 size 1401 df-bit
show interfaces Tunnel100 | include MTU|BW|packets|drops
show ip interface Tunnel100 | include MTU|MSS|PMTUD
show platform hardware qfp active statistics drop | include Frag|Mtu
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C8300-BR-01# ping 198.51.100.10 size 1500 df-bit
! Type escape sequence to abort.
! Sending 5, 1500-byte ICMP Echos to 198.51.100.10, timeout is 2 seconds:
! Packet sent with the DF bit set
! !!!!!
! Success rate is 100 percent (5/5), round-trip min/avg/max = 11/12/14 ms
!
! C8300-BR-01# ping 10.250.100.2 size 1401 df-bit
! Packet sent with the DF bit set
! M.M.M
! Success rate is 0 percent (0/5)
! ! ('M' confirms Fragmentation Needed ICMP Type 3 Code 4 received at MTU 1400!)
!
! C8300-BR-01# show ip interface Tunnel100 | include MTU|MSS
!   MTU is 1400 bytes
!   TCP MSS adjust is set to 1360`
        }
      ],
      expected:
        'Simulated evidence: Underlay sweep passes `size 1500 df-bit` (`1500B`), while inside `Tunnel100` (`ip mtu 1400`, `ip tcp adjust-mss 1360`) a `1401`-byte IPv4 datagram returns `M` (`ICMP Fragmentation Needed`), confirming PMTUD feedback reaches the sender instead of creating a silent blackhole.',
      comparisonTable: {
        title: 'Encapsulation Overhead & Safe IP MTU / TCP MSS Engineering Table',
        headers: ['Transport / Overlay Type', 'Header Overhead', 'Max IP MTU (1500B L2)', 'Safe `adjust-mss` (IPv4)', 'Key Fragmentation Rule'],
        rows: [
          ['Native Ethernet (Untagged)', '0B extra', '1500B', '1460B (default)', 'Baseline RFC 894 Ethernet frame'],
          ['GRE (Standard IPv4)', '+24B (20 IP + 4 GRE)', '1476B', '1436B', 'Use `tunnel path-mtu-discovery`'],
          ['IPsec Tunnel (AES-GCM-256)', '+54B to +62B (with NAT-T)', '~1420B', '1380B', 'Enable ICMP Type 3 Code 4 outbound/inbound'],
          ['GRE over IPsec (with NAT-T)', '+78B to +90B', '1400B', '1360B', 'Standard WAN branch baseline (`1400/1360`)'],
          ['VXLAN (Campus/DC Overlay)', '+50B (outer Eth+IP+UDP+VXLAN)', '1500B (requires >=1550B underlay)', 'N/A (raise underlay >=1600B/9198B)', 'Never fragment VXLAN; raise physical jumbo MTU']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After migrating branch WAN to GRE+IPsec, SSH banners and small `curl` requests work, yet HTTPS logins (SAML/Entra ID) and SMB file opens hang indefinitely',
          causes: [
            'TCP 3-way handshake succeeds (`SYN`/`SYN-ACK` are 60 bytes), but TLS `ServerHello` + certificates (`1460B` MSS with `DF=1`) exceed the `1400B` tunnel ceiling.',
            'Upstream firewall drops ICMP Type 3 Code 4 (*Fragmentation Needed*) replies, breaking Path MTU Discovery.'
          ],
          resolution: [
            'Test tunnel path with `ping <remote-lan> size 1400 df-bit` vs `size 1401 df-bit` on IOS-XE to pinpoint the exact L3 byte ceiling.',
            'Configure `ip mtu 1400` and `ip tcp adjust-mss 1360` on the `Tunnel` (or inner LAN ingress) interface and explicitly allow `packet-too-big` in perimeter ACLs.'
          ]
        },
        {
          symptom:
            'IPv4 HTTPS works cleanly over `ip tcp adjust-mss 1360`, yet IPv6 HTTP/3 (QUIC over UDP/443) and Kerberos-UDP fail over a 1420-byte WAN tunnel',
          causes: [
            '`ipv6 tcp adjust-mss` only affects TCP `SYN` packets—UDP/QUIC carries no MSS option and sets `DF`-equivalent semantics under IPv6 `RFC 8200`.',
            'Perimeter firewall blocks incoming ICMPv6 Type 2 (*Packet Too Big*), stopping the server/client from lowering QUIC packet size.'
          ],
          resolution: [
            'Permit ICMPv6 Type 2 (`packet-too-big`) bidirectionally across every firewall and WAN ACL (`permit icmp any any packet-too-big`).',
            'Verify `ipv6 mtu 1380` on the tunnel and confirm QUIC PMTUD (`DPLPMTUD`) reduces UDP datagrams cleanly.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `ping 10.250.100.2 size 1401 df-bit` on IOS-XE probe a 1401-byte IP packet, and what single-character output proves PMTUD is working rather than blackholing?',
          a: 'Cisco IOS-XE `ping size` specifies the total Layer 3 IPv4 datagram size (including the 20-byte IP header and 8-byte ICMP header), so `size 1401 df-bit` exceeds a 1400-byte tunnel MTU by 1 byte. When the tunnel ingress or mid-path router returns ICMP Type 3 Code 4 (*Fragmentation Needed*), IOS-XE prints `M` instead of `.` (timeout), proving PMTUD feedback reached the source.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare Cisco IOS-XE `ping size` vs Linux `ping -s`: if you want to emit an exact 1400-byte Layer 3 IPv4 packet on both platforms, what exact number do you type on each?',
          a: 'On Cisco IOS-XE, `size` is the entire Layer 3 IP datagram size (`ping 10.1.1.1 size 1400 df-bit` sends `1400` bytes on the wire at L3). On Linux (`iputils`), `-s` specifies only the ICMP payload, so you subtract 28 bytes (`ping -M do -s 1372 10.1.1.1`) to emit the identical 1400-byte L3 packet.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does configuring `ip tcp adjust-mss 1360` fail to protect UDP-based QUIC (HTTP/3) or IPsec IKEv2 fragmentation across a reduced-MTU GRE tunnel?',
          a: '`ip tcp adjust-mss` only inspects and modifies the TCP `MSS` option inside TCP `SYN`/`SYN-ACK` packets. UDP protocols have no TCP handshake or MSS option; they rely entirely on Path MTU Discovery (`ICMP Type 3 Code 4` / `ICMPv6 Type 2`) or application-layer DPLPMTUD (`RFC 8899`) to shrink datagrams.',
          difficulty: 'Senior'
        },
        {
          q: 'Under RFC 8200, why is permitting ICMPv6 Type 2 (`Packet Too Big`) strictly non-negotiable compared to legacy IPv4 networks that survived with `df-bit clear` workarounds?',
          a: 'RFC 8200 forbids intermediate IPv6 routers from fragmenting packets in transit—only the originating source host may fragment an IPv6 packet. If a firewall drops ICMPv6 Type 2 messages, there is no router-side fragmentation fallback (`df-bit clear` equivalent), guaranteeing an unrecoverable blackhole for oversized UDP and un-clamped packets.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate End-to-End Tunnel MTU, TCP MSS Clamping & PMTUD Blackhole Recovery',
        objectives: [
          'Verify exact L3 datagram ceiling on an IOS-XE GRE tunnel using `ping size <N> df-bit`.',
          'Confirm directional TCP MSS rewriting (`1460 -> 1360`) and clean ICMP PTB handling.'
        ],
        steps: [
          'Build a GRE tunnel (`Tunnel10`) over a `1500`-byte physical link, set `ip mtu 1400` and `tunnel path-mtu-discovery`, then run `ping <remote> size 1401 df-bit` to observe `M` return.',
          'Apply `ip tcp adjust-mss 1360` on `Tunnel10` and verify via packet capture (`monitor capture` or Wireshark) that `SYN` and `SYN-ACK` MSS options rewrite down to `1360`.',
          'Simulate a blocked ICMP `packet-too-big` ACL and verify TCP still completes with MSS `1360` while large `df-bit` pings stall (`.` instead of `M`).'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Configuration Guide — Configuring TCP MSS Adjustment (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_tcp_mss_adjustment.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Configuration Guide — Configuring IPv6 over IPv4 GRE Tunnels (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_ipv6_over_ipv4_gre_tunnels.html'
        },
        {
          label: 'IETF RFC 8200 — Internet Protocol, Version 6 (IPv6) Specification',
          url: 'https://www.rfc-editor.org/info/rfc8200/'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 5. rt-static-sla-eem-track
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    fwdSub,
    {
      id: 'rt-static-sla-eem-track',
      title: 'Reliable Static Routing, IP SLA Tracked Objects, Enhanced Object Tracking & EEM Policy Failover',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer deterministic non-BGP WAN failover using IP SLA probes, pinned `/32` probe routes, Enhanced Object Tracking (`boolean or` / `threshold` hysteresis), floating statics, and EEM applets for NAT cleanup without inducing probe oscillation.',
      tags: [
        'IOS-XE 17.15',
        'IP SLA',
        'Enhanced Object Tracking',
        'Static Routing',
        'EEM',
        'WAN Failover',
        'Hysteresis'
      ],
      overview:
        'A plain static default route (`ip route 0.0.0.0 0.0.0.0 198.51.100.1`) remains active in the IOS-XE RIB as long as the local Ethernet link shows `up/up`—leaving branch offices completely isolated whenever an upstream carrier ONT, media converter, or ISP aggregation router loses upstream transit silently. Pairing IP SLA active probes with Enhanced Object Tracking (EOT) turns static and policy-based routes into reachability-driven paths. Yet naive IP SLA setups routinely cause self-inflicted oscillation storms: failing to pin probe destinations with dedicated `/32` host routes out the primary ISP lets probes succeed over the backup circuit and flip the primary route back into a broken loop, while single-target ICMP probes risk false failovers if one external resolver throttles ICMP. Boolean multi-target tracking, `delay down/up` hysteresis, and scoped Embedded Event Manager (EEM) applets provide carrier-grade deterministic failover.',
      keyConcepts: [
        {
          term: 'The Pinned `/32` IP SLA Probe Route Mandate',
          detail:
            'If `ip sla 10` pings `1.1.1.1` without a pinned static route (`ip route 1.1.1.1 255.255.255.255 <ISP-A-GW>`) or PBR source routing, the moment ISP-A fails over to ISP-B (`0.0.0.0/0`), the probe traverses ISP-B, receives replies, flips `track 10` back UP, restores the broken ISP-A default route, fails again, and oscillates forever.'
        },
        {
          term: 'Enhanced Object Tracking (`track list boolean or/and` & Thresholds)',
          detail:
            'Never trust a single remote IP (`8.8.8.8` alone) for ISP failover. Track two independent targets (`track 11` for `1.1.1.1` out ISP-A and `track 12` for `9.9.9.9` out ISP-A) and combine them under `track 100 list boolean or`—so ISP-A stays active if *either* target responds, failing over ONLY when both fail simultaneously.'
        },
        {
          term: 'Hysteresis (`delay down 10 up 30`) & `ip route ... track`',
          detail:
            'Applying `delay down 10 up 30` on `track 100` prevents transient 2-second micro-drops from tearing down active sessions and enforces a 30-second clean-soak window before failing back to ISP-A. Attach `track 100` to the primary static route (`AD 1`) alongside a floating backup static (`AD 200`).'
        },
        {
          term: 'Route/Interface EOT Integration (`track ip route reachability`, HSRP/VRRP, PBR)',
          detail:
            'EOT extends beyond IP SLA: `track <n> ip route <prefix> reachability` watches RIB presence, `track <n> interface <if> line-protocol` tracks physical/subinterface health, and `set ip next-hop verify-availability` binds PBR decisions directly to tracked objects (`standby 10 track 100 decrement 30` for FHRP gateway preemption).'
        },
        {
          term: 'EEM Applet Remediation (`event track` & NAT/Session Flushing)',
          detail:
            'When failover shifts outbound NAT from ISP-A public IP to ISP-B public IP, existing UDP VoIP/SIP/IPsec NAT translations stay pinned to the dead ISP-A outside IP until timeout. An EEM applet triggered by `event track 100 state down` can execute scoped `clear ip nat translation` commands, notify syslog/SNMP, and enforce `maxrun` guardrails.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Explain how IP SLA (`icmp-echo`/`tcp-connect`), EOT (`track`), and EEM form a three-layer control loop: IP SLA generates synthetic liveness telemetry, EOT smooths raw pass/fail pulses with boolean aggregation and asymmetric `down/up` damping, and EEM executes one-shot state cleanup (such as clearing stale NAT translations) that static RIB swaps cannot perform.',
        'Preconditions: Confirm `ip sla` responder/ICMP allowance across ISP-A next-hop, install dedicated `/32` pinned static routes (or `ip local policy` PBR) to probe destinations that are NEVER used by production endpoints (or use ISP-A/ISP-B distinct test reflectors), and verify Network Advantage/Essentials EEM & IP SLA feature support on IOS-XE 17.15.',
        'Platform Limits: Catalyst 9200/9300 Network Essentials supports basic IP SLA (`icmp-echo`) and EOT, whereas full responder/jitter probes and multi-action EEM Tcl/applet features scale further on Network Advantage and Catalyst 8000 routers. Running hundreds of 1-second IP SLA probes across large branch routers increases `IP SLA` CPU process overhead—keep `frequency` >= 5–10 seconds for non-BFD internet failover.',
        'Operational Risk Warning: Pinning `1.1.1.1/32` or `8.8.8.8/32` via a hard static route out ISP-A means *production users trying to reach 1.1.1.1 DNS will drop whenever ISP-A dies*! Always probe non-production monitoring IPs, ISP gateway/loopback hops, or configure dedicated probe-only `/32` addresses (`ip local policy route-map` matching router-generated probe source IP) so production DNS never blackholes.',
        'Deterministic Rollback: Remove `track 100` from the primary `ip route` (`ip route 0.0.0.0 0.0.0.0 198.51.100.1`), disable the EEM applet with `event none` or `no event manager applet <name>`, and delete the `/32` probe pin routes so standard default routing restores immediately without rebooting.'
      ],
      cliConfigs: [
        {
          title: 'Multi-Target Boolean IP SLA + EOT Hysteresis + Scoped EEM Failover Template',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / Catalyst 9500)',
          code: `! === 1. Pin Dedicated Probe Targets Out ISP-A (Never Use Prod DNS IPs!) ===
ip route 198.51.100.253 255.255.255.255 TenGigabitEthernet0/0/0 198.51.100.1 name SLA-PIN-ISP-A-1
ip route 198.51.100.254 255.255.255.255 TenGigabitEthernet0/0/0 198.51.100.1 name SLA-PIN-ISP-A-2
!
! === 2. Dual Independent IP SLA ICMP Probes ===
ip sla 11
 icmp-echo 198.51.100.253 source-interface TenGigabitEthernet0/0/0
 timeout 2000
 frequency 5
ip sla schedule 11 life forever start-time now
!
ip sla 12
 icmp-echo 198.51.100.254 source-interface TenGigabitEthernet0/0/0
 timeout 2000
 frequency 5
ip sla schedule 12 life forever start-time now
!
! === 3. Enhanced Object Tracking with Boolean OR + Asymmetric Delay ===
track 11 ip sla 11 reachability
track 12 ip sla 12 reachability
track 100 list boolean or
 object 11
 object 12
 delay down 10 up 30
!
! === 4. Tracked Primary Default + Floating Backup Static ===
ip route 0.0.0.0 0.0.0.0 198.51.100.1 track 100 name PRIMARY-ISP-A
ip route 0.0.0.0 0.0.0.0 203.0.113.1 200 name BACKUP-ISP-B
!
! === 5. Scoped EEM Applet to Flush Stale NAT Entries & Log Failover ===
event manager applet EEM-ISP-A-FAILOVER
 event track 100 state down maxrun 20
 action 1.0 syslog priority alerts msg "ISP-A Track 100 DOWN - switching default to ISP-B and clearing stale UDP NAT"
 action 2.0 cli command "enable"
 action 3.0 cli command "clear ip nat translation udp forced"`
        },
        {
          title: 'IP SLA, Track List, EEM History & RIB Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip sla summary
show track 100
show ip route track-table
show event manager policy registered
show ip route 0.0.0.0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C8300-BR-02# show ip sla summary
! ID           Type        Destination       Stats       Return      Last
!                                            (ms)        Code        Run
! -----------------------------------------------------------------------
! *11          icmp-echo   198.51.100.253    RTT=14      OK          2s ago
! *12          icmp-echo   198.51.100.254    -           Timeout     1s ago
!
! C8300-BR-02# show track 100
! Track 100
!   List boolean or
!   Boolean OR is Up
!     2 changes, last change 01:42:18
!     object 11 Up
!     object 12 Down
!   Delay up 30 secs, down 10 secs
!   Tracked by:
!     Static IP Routing 0
!     EEM applet EEM-ISP-A-FAILOVER`
        }
      ],
      expected:
        'Simulated evidence: `show ip sla summary` reports probe `12` timed out while probe `11` passed (`RTT=14 ms OK`), and `show track 100` evaluates `Boolean OR is Up`, keeping the primary `ISP-A` default route stable instead of flapping on a single upstream probe target failure.',
      comparisonTable: {
        title: 'Static Failover Mechanisms: Plain Static vs IP SLA/EOT vs Dynamic Routing/BFD',
        headers: ['Mechanism', 'Detects Silent Upstream Failure?', 'Failover Speed', 'Oscillation Risk', 'Operational Best Fit'],
        rows: [
          ['Plain Static + Floating Static', 'No (only physical link down)', 'Immediate on L1 down', 'Low', 'Direct P2P dark fiber with optical loss'],
          ['Single IP SLA + `track`', 'Yes (end-to-end L3/L4)', '10–15s (probe + delay)', 'High without pinned `/32`', 'Avoid single target; fragile if target blocks ICMP'],
          ['Multi-Target Boolean EOT + EEM', 'Yes (multi-hop resilience)', '10–20s with hysteresis', 'Low with `/32` pin + delay', 'Dual-ISP static branches lacking BGP/SD-WAN'],
          ['eBGP + Hardware BFD', 'Yes (control + data plane)', '<150ms–300ms', 'Minimal with BFD damping', 'Enterprise WAN / MPLS / dual-homed ISP edge']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Primary default route flaps between `ISP-A` and `ISP-B` every 15–30 seconds whenever `ISP-A` loses internet reachability while physical Ethernet stays `up/up`',
          causes: [
            'No pinned `/32` static route or `ip local policy` binds the IP SLA probe target exclusively out `ISP-A`—so once failover activates `ISP-B`, the SLA probe routes out `ISP-B`, succeeds, and brings `track 10` back UP.',
            'Missing `delay down/up` hysteresis causes a borderline lossy link to oscillate continuously.'
          ],
          resolution: [
            'Add explicit `/32` static routes pointing probe targets via `ISP-A` egress interface (`ip route <probe-ip> 255.255.255.255 <ISP-A-if> <ISP-A-gw>`), or bind router-originated SLA traffic via `ip local policy route-map`.',
            'Add `delay down 10 up 30` under `track 100` and confirm `show track` reports `Tracked by: Static IP Routing` cleanly.'
          ]
        },
        {
          symptom:
            'After `track 100` cleanly switches `0.0.0.0/0` to `ISP-B`, new web browsing works yet SIP phones and branch UDP tunnels stay broken until manually rebooted',
          causes: [
            'Active NAT translation entries (`show ip nat translations`) remain bound to the old `ISP-A` outside translated global IP for UDP flows that keep transmitting before NAT idle timeout expires.'
          ],
          resolution: [
            'Verify stale translations with `show ip nat translations | include <ISP-A-public-IP>`.',
            'Add an EEM applet triggered by `event track 100 state down` and `state up` running `clear ip nat translation udp forced` (or scoped inside IP ranges) while keeping SSH/management TCP sessions intact.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does an unpinned IP SLA probe (`icmp-echo 8.8.8.8`) create a permanent 15-second route-flap loop the moment primary ISP-A fails upstream?',
          a: 'When `track 10` goes Down, IOS-XE removes the primary `0.0.0.0/0` via ISP-A and installs the floating backup `0.0.0.0/0` via ISP-B. On the very next IP SLA interval, the probe packet to `8.8.8.8` follows the new default route out ISP-B, receives a reply, flips `track 10` back Up, restores the broken ISP-A route, and repeats the crash endlessly.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is pinning `8.8.8.8/32` or `1.1.1.1/32` out ISP-A for SLA probing an operational trap, and what is the clean alternative?',
          a: 'Installing a static `/32` route for `8.8.8.8` out ISP-A means *all* LAN clients using `8.8.8.8` for DNS follow that static `/32` route and lose DNS resolution completely whenever ISP-A fails! Instead, either probe dedicated non-DNS monitoring targets or apply `ip local policy route-map` matching a router loopback source IP so only locally generated SLA probes force-exit ISP-A.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `track 100 list boolean or` paired with `delay down 10 up 30` eliminate false failovers during both upstream target throttling and borderline link brownouts?',
          a: '`boolean or` keeps `track 100` Up as long as at least one diverse reflector IP responds, preventing a single remote ICMP rate-limiter from triggering WAN failover. Asymmetric `delay down 10 up 30` ignores brief 1–2 packet drops yet holds the circuit in backup for 30 continuous clean seconds before preempting back to primary.',
          difficulty: 'Senior'
        },
        {
          q: 'What critical risk arises if an EEM applet executes `clear ip nat translation *` blindly during an active failover, and how should you scope it?',
          a: '`clear ip nat translation *` drops dynamic TCP sessions too (such as ongoing HTTPS downloads or active management sessions if translated), whereas `clear ip nat translation udp forced` (or clearing only translations bound to the failed interface global IP) evicts sticky SIP/VoIP/UDP NAT entries without tearing down unrelated TCP traffic or stalling EEM `maxrun`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Build Loop-Free Multi-Target IP SLA Failover with Boolean EOT & EEM',
        objectives: [
          'Demonstrate self-healing failover without probe oscillation using pinned `/32` routes and `boolean or` tracking.',
          'Observe asymmetric `delay down/up` hysteresis and EEM syslog/CLI execution.'
        ],
        steps: [
          'Configure two simulated ISP uplinks (`ISP-A` primary, `ISP-B` floating AD `200`) and create IP SLA probes `11` and `12` bound to dedicated ISP-A pinned `/32` targets.',
          'Group probes under `track 100 list boolean or` with `delay down 5 up 15` and attach `track 100` to the primary default route + an EEM `event track 100 state down` logger.',
          'Block probe `11` upstream and confirm `track 100` remains Up; block both `11` and `12` and verify `ISP-B` activates after 5 seconds without oscillating.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Configuration Guide — Configuring Enhanced Object Tracking (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_enhanced___object_tracking.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — Recursive Static Route Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-recursive-static-route-xe.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — PBR Match Track Object',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pbr-match-track-object.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 6. rt-campus-l2-to-l3-migration
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    fwdSub,
    {
      id: 'rt-campus-l2-to-l3-migration',
      title: 'Migrating Campus STP Core/Distribution to Layer 3 Routed Access Without Breaking Production VLANs',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute zero-surprise migrations from spanning-tree L2 trunks + HSRP distribution gateways to Layer 3 Routed Access (`no switchport` ECMP + OSPF/BFD)—resolving Network Essentials licensing ceilings, DHCP/SVI gateway handoffs, and legacy L2 adjacency dependencies.',
      tags: [
        'Routed Access',
        'L2-to-L3 Migration',
        'OSPF',
        'BFD',
        'ECMP',
        'Catalyst 9300',
        'Catalyst 9500',
        'STP Elimination'
      ],
      overview:
        'Traditional Layer 2 campus distribution topologies force every IDF closet trunk through Spanning Tree (`Rapid-PVST+`/`MSTP`) and centralized HSRP/VRRP gateways—blocking 50% of expensive redundant uplinks, risking broadcast storms across buildings, and coupling entire floors to STP Topology Change Notification (TCN) MAC flushes. Migrating to Layer 3 Routed Access pushes the L3 boundary down onto each access stack (`Catalyst 9300`), converting dual uplinks into active-active `/31` routed P2P ports (`no switchport`) running OSPF (`ip ospf network point-to-point`) + BFD + ECMP. Yet brownfield migrations fail catastrophically when architects overlook three prerequisites: Catalyst 9300 `Network Essentials` 1,000-route OSPF limits, legacy endpoints hardcoding cross-closet L2 subnets, and dual-gateway ARP/DHCP race conditions during SVI cutover.',
      keyConcepts: [
        {
          term: 'Eliminating STP Blocking & Unifying ECMP Uplinks via `no switchport`',
          detail:
            'Converting distribution-to-access links from `switchport trunk` to `no switchport` routed `/31` interfaces completely removes Spanning Tree from inter-closet uplinks. Both 10G/25G uplinks become simultaneously active forwarding ECMP paths (`maximum-paths 4`) with sub-second BFD + OSPF LFA/TI-LFA convergence instead of 2–30s STP/HSRP timers.'
        },
        {
          term: 'Catalyst 9300 Licensing Boundary (`Network Essentials` vs `Network Advantage`)',
          detail:
            'Before designing routed access, audit `show license summary`! Catalyst 9200/9300 `Network Essentials` supports OSPF Routed Access (`ospfv2`/`ospfv3` limited to ~1,000 dynamic routes and basic stub-area/single-area deployment), whereas full OSPF scale, multi-VRF (`VRF-Lite`), BGP, EIGRP, IS-IS, and EVPN/SDA require `Network Advantage`.'
        },
        {
          term: 'Isolating Broadcast Domains & Auditing Legacy L2 Stretch Dependencies',
          detail:
            'In Routed Access, VLAN 10 on IDF-1 and VLAN 10 on IDF-2 MUST become distinct L3 subnets (`10.10.11.0/24` vs `10.10.12.0/24`)—same-subnet L2 broadcast cannot cross L3 routed uplinks natively! Before cutover, audit building management (BMS), legacy printers, multicast discovery (`mDNS`), and static-IP badge controllers for hidden L2 adjacency requirements.'
        },
        {
          term: 'Gateway SVI & DHCP Scope Cutover Sequencing (Zero Dual-Gateway Split-Brain)',
          detail:
            'Never leave the same subnet SVI `up/up` simultaneously on both Distribution (HSRP) and Access (`C9300`) during migration—duplicate default gateways trigger ARP poisoning and intermittent half-drops. Lower DHCP leases (`8d -> 2h`) 10 days ahead, pre-stage Access SVIs in `shutdown` with `ip helper-address`, migrate one closet-specific subnet at a time, shut down the Distribution SVI, `no shut` the Access SVI, and let OSPF advertise the new `/24`.'
        },
        {
          term: 'Dual-Uplink Staged Cutover (Uplink 2 Routed While Uplink 1 Drains)',
          detail:
            'For closets running dedicated per-closet VLANs that already exist as separate subnets, an engineer can pre-build one `/31` routed uplink (`Twe1/0/2`) with a temporary `/30` transit or dedicated L3 subinterface to validate OSPF + BFD reachability to Core/Dist BEFORE shutting the final L2 trunk (`Twe1/0/1`) and migrating the SVI gateway downward.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Explain why Routed Access solves both stability and utilization simultaneously: STP loops become physically impossible across uplinks (replaced by L3 TTL decrement and IGP loop-free topology), broadcast domains shrink to a single closet stack, and both redundant distribution links carry active traffic via ECMP. Balance this honestly against the operational rule that every closet needs unique IP subnets (or VXLAN EVPN overlay if L2 mobility across buildings is truly mandatory).',
        'Preconditions: Confirm `Network Advantage` (or Essentials within the 1,000-route OSPF routed-access cap), lower DHCP lease timers (`2h`) across migrating scopes, inventory all static-IP devices inside target VLANs, assign deterministic `/31` uplink IPs and per-closet `/24` user/voice/IoT prefixes, and configure `passive-interface default` + `auto-cost reference-bandwidth 100000` on every OSPF node.',
        'Platform Limits: Catalyst 9300 `Network Essentials` enforces the 1,000-route OSPF limit and omits VRF-Lite (`vrf definition`) and BGP—exceeding route caps drops prefixes silently from RIB/FIB. Catalyst 9200/9300/9500 all support `no switchport` routed interfaces and hardware BFD (`bfd interval 100 min_rx 100 multiplier 3`), though verify `bfd` + `stackwise` NSF/xFSU reload interaction.',
        'Operational Risk Warning: Attempting an in-place cutover while two closets share the identical IP subnet (`10.10.20.0/24`) splits the subnet across an L3 boundary—breaking hosts across closets and injecting overlapping `/24` routes into OSPF from two different switches! Similarly, forgetting `ip helper-address` on the new Access SVI strands every rebooting AP and laptop without DHCP.',
        'Deterministic Rollback: Keep the legacy Distribution SVIs and HSRP configs backed up (`flash:pre-l3-mig.cfg`) and merely `shutdown` (not deleted) during the cutover window, and retain one L2 trunk configuration snippet ready. If a legacy BMS/OT app fails without L2 stretch, `shutdown` the Access SVI, `no shutdown` the Distribution SVI, and restore the trunk port-channel configuration in under 3 minutes.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Layer 3 Routed Access Stack Template (OSPF + BFD + Passive Access)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Access Stack Loopback & User/Voice SVIs (Unique Per Closet!) ===
interface Loopback0
 ip address 10.255.10.11 255.255.255.255
!
interface Vlan110
 description IDF1-CORP-DATA-10.11.10.0/24
 ip address 10.11.10.1 255.255.255.0
 ip helper-address 10.200.10.11
 ip helper-address 10.200.10.12
!
! === 2. Routed /31 ECMP Uplinks with BFD & P2P OSPF ===
interface TwentyFiveGigE1/0/1
 description TO-DIST-01-L3
 no switchport
 ip address 10.254.1.1 255.255.255.254
 ip ospf network point-to-point
 ip ospf authentication key-chain OSPF_KEY
 bfd interval 100 min_rx 100 multiplier 3
!
interface TwentyFiveGigE2/0/1
 description TO-DIST-02-L3
 no switchport
 ip address 10.254.1.3 255.255.255.254
 ip ospf network point-to-point
 ip ospf authentication key-chain OSPF_KEY
 bfd interval 100 min_rx 100 multiplier 3
!
! === 3. Hardened OSPF Process with Passive-Default & Prefix-Suppression ===
router ospf 100
 router-id 10.255.10.11
 auto-cost reference-bandwidth 100000
 passive-interface default
 no passive-interface TwentyFiveGigE1/0/1
 no passive-interface TwentyFiveGigE2/0/1
 prefix-suppression
 bfd all-interfaces
 maximum-paths 4
 network 10.255.10.11 0.0.0.0 area 10
 network 10.254.1.0 0.0.0.3 area 10
 network 10.11.10.0 0.0.0.255 area 10`
        },
        {
          title: 'Pre-Cutover License/STP Audit & Post-Cutover Routed ECMP Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show license summary
show ip ospf neighbor detail
show bfd neighbors
show ip route 10.200.10.0
show spanning-tree vlan 110
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9300-IDF1# show ip ospf neighbor
! Neighbor ID     Pri   State           Dead Time   Address         Interface
! 10.255.0.1        0   FULL/  -        00:00:34    10.254.1.0      TwentyFiveGigE1/0/1
! 10.255.0.2        0   FULL/  -        00:00:37    10.254.1.2      TwentyFiveGigE2/0/1
!
! C9300-IDF1# show bfd neighbors
! IPv4 Sessions
! NeighAddr                              LD/RD         RH/RS     State     Int
! 10.254.1.0                           4097/4097       Up        Up        Twe1/0/1
! 10.254.1.2                           4098/4098       Up        Up        Twe2/0/1
!
! C9300-IDF1# show ip route 10.200.10.0
! Routing entry for 10.200.10.0/24
!   Known via "ospf 100", distance 110, metric 11, type intra area
!   Routing Descriptor Blocks:
!   * 10.254.1.0, from 10.255.0.1, via TwentyFiveGigE1/0/1
!   * 10.254.1.2, from 10.255.0.2, via TwentyFiveGigE2/0/1`
        }
      ],
      expected:
        'Simulated evidence: `show ip ospf neighbor` confirms `FULL/ -` (no DR/BDR wait on P2P links) across both `Twe1/0/1` and `Twe2/0/1`, `show bfd neighbors` shows both `Up`, and `show ip route 10.200.10.0` confirms active-active dual-path ECMP load-sharing with Spanning Tree scoped strictly to `Vlan110` access edge ports.',
      comparisonTable: {
        title: 'L2 Distribution (STP + HSRP) vs L3 Routed Access Architecture',
        headers: ['Design Dimension', 'Legacy L2 Access (STP + HSRP)', 'L3 Routed Access (`no switchport` + OSPF)', 'Migration Prerequisite'],
        rows: [
          ['Uplink Utilization', '50% blocked by STP alternate port (unless vPC/SVL)', '100% Active-Active ECMP across all uplinks', 'Assign unique `/31` per uplink'],
          ['Failure Convergence', '1–3s RSTP / HSRP timers + MAC TCN flush', '<150–300ms BFD + OSPF / <50ms IP-FRR', 'Enable `bfd` + `ospf network point-to-point`'],
          ['Broadcast Blast Radius', 'Spans entire building/campus per VLAN', 'Contained strictly inside single access stack', 'Unique `/24` subnets per closet (no shared VLANs)'],
          ['IOS-XE Licensing Floor', 'Network Essentials', 'Essentials (<=1K OSPF routes) / Advantage (VRF/BGP)', 'Audit `show license summary` before purchase'],
          ['Cross-Closet L2 Stretch', 'Native Ethernet VLAN trunking', 'Unsupported natively (requires EVPN/VXLAN overlay)', 'Re-IP or relocate legacy L2-bound servers/BMS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After cutting over `IDF-1` VLAN 110 to a routed Access SVI, wireless laptops get IP addresses yet half fail to reach datacenter servers (`10.200.10.0/24`) for 20 minutes',
          causes: [
            'The legacy `Vlan110` SVI was left `up/up` (or HSRP still active) on `DIST-02` while `IDF-1` also brought up `10.11.10.1/24`—causing duplicate gateway ARP and asymmetric OSPF advertisement from both `DIST-02` and `IDF-1`.',
            'Distribution switches still hold stale `/24` connected routes over an abandoned trunk port.'
          ],
          resolution: [
            'Immediately run `show ip route 10.11.10.0` on Core/Dist to verify ONLY `IDF-1` originates `10.11.10.0/24`, and shut down legacy `Vlan110` SVIs on both `DIST-01` and `DIST-02`.',
            'Issue `clear arp-cache` on `IDF-1` or wait for lowered DHCP lease / gratuitous ARP convergence.'
          ]
        },
        {
          symptom:
            'A Catalyst 9300 running `Network Essentials` stops installing newly migrated branch/core routes (`O`/`O IA`) midway through a campus L2-to-L3 rollout',
          causes: [
            '`Network Essentials` on Catalyst 9300 enforces a ~1,000-route dynamic OSPF scale ceiling (and blocks multi-VRF OSPF).',
            'Core/WAN distribution routers leaked full BGP/enterprise prefixes into the access OSPF area without ABR summarization or Totally Stubby area configuration.'
          ],
          resolution: [
            'Check `show license summary` and `show ip route summary` on the access stack.',
            'Configure `area 10 stub no-summary` (Totally Stubby) on Distribution ABRs and Access stacks so each `C9300` holds only intra-area closet prefixes plus a single `0.0.0.0/0` default route—or upgrade the stack to `Network Advantage`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can you not migrate a single stretched corporate VLAN (`VLAN 20`, `10.20.0.0/24` spanning 6 closets) to L3 Routed Access one closet per weekend without re-IPing?',
          a: 'L3 Routed Access eliminates L2 trunks between closets and distribution, so each closet becomes an isolated broadcast domain requiring its own unique L3 subnet. If two closets keep `10.20.0.0/24` active behind L3 uplinks, OSPF injects conflicting `/24` advertisements from two different routers and hosts inside the same `/24` cannot ARP across routed boundaries.',
          difficulty: 'Principal'
        },
        {
          q: 'What license limitation catches teams off guard when converting Catalyst 9300 closets from L2 STP to OSPF Routed Access?',
          a: 'Catalyst 9300 `Network Essentials` restricts OSPF ("OSPF Routed Access") to ~1,000 routes and prohibits VRF-Lite and BGP. If the campus core leaks 1,500+ enterprise routes into the access area without Totally Stubby (`area X stub no-summary`) summarization or `Network Advantage` DNA/RTU licensing, routes silently fail to install.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you sequence DHCP and SVI cutover on maintenance night so clients neither lose leases nor hit split-brain gateways?',
          a: 'Drop DHCP scope lease times to `2 hours` days ahead; pre-configure the new Access SVI (including `ip helper-address`) in `shutdown`; during the cutover window `shutdown` the Distribution HSRP SVIs and trunk L2 ports, wait 5 seconds, `no shutdown` the Access SVI and routed `/31` uplinks, confirm OSPF `FULL` and single-origin `/24` route propagation from the Core.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should every routed access OSPF uplink configure `ip ospf network point-to-point` alongside `passive-interface default` and `prefix-suppression`?',
          a: 'Setting `point-to-point` on `/31` Ethernet links skips the 40-second DR/BDR Wait timer and omits Type-2 Network LSAs; `passive-interface default` ensures user SVIs never accidentally form unauthorized OSPF adjacencies; and `prefix-suppression` prevents hundreds of transit `/31` link subnets from cluttering every switch RIB and FIB.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Migrate a Dual-Uplink Access Switch from Rapid-PVST+ & HSRP to L3 Routed Access',
        objectives: [
          'Replace L2 trunk + HSRP Distribution SVI with `/31` OSPF P2P + BFD ECMP uplinks.',
          'Validate Totally Stubby (`area 10 stub no-summary`) containment on a simulated Essentials-tier stack.'
        ],
        steps: [
          'Verify initial reachability from an access host across an L2 trunk + HSRP Distribution pair (`VLAN 110`).',
          'Shut down the Distribution `Vlan110` SVIs, convert the two uplinks on `ACC-1` and `DIST-1/2` to `no switchport` `/31` links with `ip ospf network point-to-point` and `bfd interval 100 min_rx 100 multiplier 3`.',
          'Bring up `Vlan110` SVI on `ACC-1`, verify `show ip ospf neighbor` (`FULL/ -`), `show bfd neighbors` (`Up`), and ECMP dual-path routing across both uplinks.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring OSPF (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Configuration Guide — Configuring HSRP (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring___hsrp.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring Bidirectional Forwarding Detection (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 7. rt-blackhole-asymmetry-triage
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    fwdSub,
    {
      id: 'rt-blackhole-asymmetry-triage',
      title: 'Diagnosing Asymmetric Routing, Silent Blackholes & Suboptimal Transit Using CEF, Traceroute & NetFlow',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Isolate silent blackholes, ECMP partial-link drops, stateful middlebox asymmetry, and regional trombone detours methodically using bidirectional traceroute, `show ip cef exact-route`, hardware consistency checkers, Flexible NetFlow, and EPC.',
      tags: [
        'Troubleshooting',
        'Asymmetric Routing',
        'Silent Blackhole',
        'Traceroute',
        'CEF exact-route',
        'Flexible NetFlow',
        'EPC',
        'IOS-XE 17.15'
      ],
      overview:
        'When users report "half of web sessions time out, or backups between Warsaw servers detour through Frankfurt at 80 ms," standard ping tests routinely report 100% success and lull engineers down false paths. Packet loss or latency across modern enterprise cores usually comes from one of four distinct mechanisms: partial ECMP link blackholes (where 1 of 4 paths is broken), asymmetric forwarding through stateful firewalls (`SYN` traverses FW-A, `SYN-ACK` returns via FW-B and drops silently), control-plane RIB vs hardware ASIC FIB mismatch, or missing summary discard routes creating transient routing loops. Principal engineers replace blind configuration changes with a disciplined four-tool triage sequence: bidirectional sourced `traceroute`, `show ip cef exact-route`, Flexible NetFlow flow-tuple verification, and hardware packet trace / Embedded Packet Capture (`EPC`).',
      keyConcepts: [
        {
          term: 'Bidirectional Traceroute & Multi-Path ECMP Blindness',
          detail:
            'Running `traceroute` from one direction ONLY prints the *ingress* interface IPs of routers along the forward path—and says ZERO about the return path (`ICMP TTL Exceeded` returns independently!). Furthermore, standard traceroute varies UDP destination ports per probe, so if 1 of 4 ECMP links has a blackhole, traceroute displays confusing intermittent `*` hops rather than pinpointing the bad link.'
        },
        {
          term: 'Pinpointing Single-Flow Blackholes with `show ip cef exact-route`',
          detail:
            'When 25% or 50% of flows stall over an ECMP bundle, use `show ip cef exact-route <src-ip> <dst-ip> <sport> <dport>` on IOS-XE to identify the *exact* egress interface and adjacency selected by hardware hashing for a failing flow—then correlate against `show adjacency` and interface error/drop counters on that single member.'
        },
        {
          term: 'Stateful Firewall & uRPF Asymmetry Signatures',
          detail:
            'In active/standby or independent dual-edge topologies, outbound `SYN` passing through Firewall-1 creates state only on Firewall-1; if asymmetric OSPF cost or BGP MED returns `SYN-ACK` through Firewall-2 (or Strict uRPF interface B), Firewall-2 drops the non-SYN packet silently. Look for one-way hits in Flexible NetFlow (`show flow monitor`) where ingress bytes exist on Router-A while egress return packets traverse Router-B.'
        },
        {
          term: 'Suboptimal Trombone Transit & Missing `Null0` Loop Signatures',
          detail:
            'When a branch advertises `/24` out DC-1 (OSPF `E2 20`) and loses its summary `/16` discard route on DC-2, unallocated IPs in `/16` bounce between DC-1 and DC-2 via `0.0.0.0/0` until `TTL=0`—showing repeating 2-hop loops in `traceroute` (`!H` / `* * *` or alternating `10.1.0.1 -> 10.1.0.2 -> 10.1.0.1`).'
        },
        {
          term: 'Non-Intrusive Proof via Flexible NetFlow & Embedded Packet Capture (`EPC`)',
          detail:
            'Flexible NetFlow (`flow record` tracking `interface input`, `interface output`, `ipv4 src/dst`, `transport ports`, `bytes`) proves path asymmetry across thousands of live flows at low overhead, while `monitor capture` (`EPC` on Cat9K/Cat8K) captures exact pre-encap/post-encap frames in control/data buffers to prove whether a packet ever left the router.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Teach interviewers your structured triage funnel: (1) Reproduce with exact 5-tuple (`src`, `dst`, `proto`, `sport`, `dport`) and bidirectional `traceroute source <if>`, (2) Check control/data plane parity via `show ip route`, `show ip cef exact-route`, and `show consistency-checker l3 ipv4`, (3) Verify middlebox symmetry via Flexible NetFlow (`input/output` interface) and firewall logs, (4) Capture live packet proof via scoped `EPC` or Cat8K `debug platform packet-trace` before editing any routing metric.',
        'Preconditions: Synchronize NTP across all routers/firewalls/NetFlow collectors so flow timestamps align; verify management/loopback ICMP rate-limiting does not distort traceroute `*` output; confirm flash buffer capacity (`>=50 MB`) before running `monitor capture` EPC exports.',
        'Platform Limits: `EPC` (`monitor capture`) captures hardware-forwarded traffic on Catalyst 9300/9500 via punting sampled/matched packets to CPU buffer—ALWAYS attach a narrow ACL (`match ipv4 <host/32> <host/32>`) and packet/duration cap (`limit duration 30 packets 1000`)! Unfiltered EPC on a 10G/100G core overloads CPU `punt` queues immediately.',
        'Operational Risk Warning: "Fixing" an asymmetric blackhole by casually lowering OSPF cost or adding static `/32` routes without locating the upstream cause masks multi-site loops and commonly triggers a secondary blackhole on another VLAN or breaks failover convergence.',
        'Deterministic Rollback: Stop and clear active captures (`monitor capture CAP1 stop`, `no monitor capture CAP1`), remove temporary debug ACLs/packet-trace filters (`no debug platform packet-trace`), and revert any surgical cost/route-map adjustment via saved pre-change diff if symmetry shifts unexpectedly.'
      ],
      cliConfigs: [
        {
          title: 'Flexible NetFlow Asymmetry Monitor & Scoped EPC Capture Template',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. Flexible NetFlow Record for Bidirectional Interface Visibility ===
flow record REC-ASYM-AUDIT
 match ipv4 protocol
 match ipv4 source address
 match ipv4 destination address
 match transport source-port
 match transport destination-port
 match interface input
 collect interface output
 collect counter bytes long
 collect counter packets long
!
flow monitor MON-ASYM-AUDIT
 record REC-ASYM-AUDIT
 cache timeout active 60
!
interface TenGigabitEthernet1/0/1
 ip flow monitor MON-ASYM-AUDIT input
 ip flow monitor MON-ASYM-AUDIT output
!
! === 2. Safely Scoped Embedded Packet Capture (EPC) ===
ip access-list extended ACL_EPC_TARGET
 permit ip host 10.40.20.15 host 172.16.50.80
 permit ip host 172.16.50.80 host 10.40.20.15
!
! Run in Exec mode during triage only:
! monitor capture CAP_TRIAGE interface TenGigabitEthernet1/0/1 both
! monitor capture CAP_TRIAGE access-list ACL_EPC_TARGET
! monitor capture CAP_TRIAGE limit duration 30 packets 500
! monitor capture CAP_TRIAGE start`
        },
        {
          title: 'Multi-Plane Blackhole Isolation CLI & Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `traceroute 172.16.50.80 source 10.40.20.1 numeric
show ip cef exact-route 10.40.20.15 172.16.50.80 54120 443
show flow monitor MON-ASYM-AUDIT cache format table
show consistency-checker l3 ipv4
show monitor capture CAP_TRIAGE buffer brief
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-CORE-01# show ip cef exact-route 10.40.20.15 172.16.50.80 54120 443
! 10.40.20.15 -> 172.16.50.80 =>IP adj out of TenGigabitEthernet1/0/2, addr 10.254.0.9
!
! C9500-CORE-01# show flow monitor MON-ASYM-AUDIT cache format table
! IPV4 SRC ADDR    IPV4 DST ADDR    TRNS SRC  TRNS DST  INTF INPUT    INTF OUTPUT   PKTS
! 10.40.20.15      172.16.50.80     54120     443       Te1/0/10      Te1/0/2       142
! 172.16.50.80     10.40.20.15      443       54120     Te1/0/5       Te1/0/10      0 (Dropped at FW-2!)`
        }
      ],
      expected:
        'Simulated evidence: `show ip cef exact-route` maps outbound `(10.40.20.15:54120 -> 172.16.50.80:443)` out `Te1/0/2` (Firewall-1 path), whereas `show flow monitor MON-ASYM-AUDIT` proves return packets enter via `Te1/0/5` (Firewall-2 path) with asymmetric drops downstream, isolating the exact split path without guessing.',
      comparisonTable: {
        title: 'Routing Triage Tools: What Each Proves vs Blind Spots',
        headers: ['Diagnostic Tool', 'What It Definitively Proves', 'Critical Blind Spot', 'Production Safety Rule'],
        rows: [
          ['`traceroute` (Single-Sourced)', 'Forward hop sequence & outer latency', 'Hides return path & masks ECMP link drops', 'Always run from BOTH endpoints (`source` pinned)'],
          ['`show ip cef exact-route`', 'Exact ECMP link & adjacency for a 5-tuple', 'Control/FIB view; not physical wire transmission', 'Pair with `show consistency-checker l3 ipv4`'],
          ['Flexible NetFlow (`MON-ASYM`)', 'Actual ingress & egress interfaces per flow', 'Samples/cache aggregation lags ~60s', 'Track both `input` and `output` interfaces'],
          ['`EPC` (`monitor capture`)', 'Exact byte-level packet arrival/departure', 'Punts matched packets to CPU on switches', 'Mandatory host/32 ACL + `limit packets` cap'],
          ['Cat8K `packet-trace`', 'Exact QFP feature-by-feature drop reason', 'Cat8000 / ASR1000 only (not Cat9K UADP)', 'Match narrow IP filter & disable after test']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '50% of HTTP clients fail to load an internal ERP application (`TCP 443`) while `ping 172.16.50.80` from the core switch passes 100%',
          causes: [
            'One of two ECMP links (`Te1/0/2`) terminates on a firewall or line-card port experiencing silent L1/MAC/ACL drops, or hashes outbound traffic to `FW-1` while return enters `FW-2`.',
            'ICMP pings from the switch loopback hash onto healthy `Te1/0/1`, hiding the failing `Te1/0/2` flow bucket.'
          ],
          resolution: [
            'Run `show ip cef exact-route <client> <server> <sport> 443` for failing vs working client sessions to correlate failures exclusively to `Te1/0/2`.',
            'Inspect `show interface Te1/0/2`, `show adjacency Te1/0/2 detail`, and NetFlow `input/output` interface parity; fix the asymmetric metric/BGP MED or isolate the faulty link.'
          ]
        },
        {
          symptom:
            'Traffic between two regional campuses (`10.30.0.0/16` in Warsaw and `10.40.0.0/16` in Krakow) suddenly jumps from 6 ms RTT to 85 ms RTT with zero link down syslogs',
          causes: [
            'A missing or withdrawn specific `/24` on the direct MPLS/SD-WAN hub caused one side to match a broader `0.0.0.0/0` or `/16` summary advertised out the Frankfurt central internet/cloud breakout.',
            'Asymmetric OSPF `E1` vs `E2` redistribution metric or BGP `Local-Preference` override.'
          ],
          resolution: [
            'Run bidirectional `traceroute` from Warsaw source to Krakow destination and vice versa to see which direction detours via Frankfurt.',
            'Run `show ip route <prefix>` and `show ip bgp <prefix>` on the detoured regional router to restore the specific local advertisement or fix redistribution metrics.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a single-direction `traceroute` from Client A to Server B show completely clean 1 ms hops while the connection still drops due to an asymmetric routing loop or firewall mismatch?',
          a: '`traceroute` only traces the *forward* L3 path by soliciting ICMP Time Exceeded messages back from each intermediate hop. Even if the forward path is optimal and symmetrical up to the destination, Server B\'s *return* packets (`SYN-ACK`) can take an entirely different asymmetric WAN path through a separate stateful firewall that drops them silently.',
          difficulty: 'Senior'
        },
        {
          q: 'When 1 out of 4 ECMP links is silently dropping packets on a Catalyst 9500 core, how do you identify the broken path in 30 seconds without shutting down links blindly?',
          a: 'Capture the failing client/server 5-tuple (`src-ip`, `dst-ip`, `sport`, `dport`) and execute `show ip cef exact-route <src> <dst> <sport> <dport>` alongside a working session\'s 5-tuple. If every failing session hashes onto `TenGigabitEthernet1/0/3` while working sessions hash onto `1/0/1`, `1/0/2`, and `1/0/4`, inspect `1/0/3` hardware adjacency, DOM optics, and `consistency-checker` immediately.',
          difficulty: 'Principal'
        },
        {
          q: 'What makes capturing `interface input` alongside `interface output` inside a Flexible NetFlow record uniquely powerful for proving stateful asymmetry?',
          a: 'Viewing `IPV4 SRC/DST`, `TRNS SRC/DST`, `INTF INPUT`, and `INTF OUTPUT` side-by-side across live flows reveals instantaneously if forward packets arrive on `Te1/0/10` and exit `Te1/0/2` (`FW-1`) while reverse `(DST->SRC)` packets enter via `Te1/0/5` (`FW-2`)—or show `INTF OUTPUT = Null0` during silent discard.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must an engineer NEVER run an unfiltered `monitor capture` (`EPC`) on a live 100G Catalyst 9500 distribution core?',
          a: 'On Catalyst 9000 switches, `EPC` captures transit data-plane frames by copying/punting matched traffic to CPU capture buffers. Running `match any` on a multi-gigabit uplink floods the CPU punt pipeline, tripping CoPP policers and dropping legitimate OSPF/BGP/STP control traffic—always constrain EPC with an exact host-pair ACL and `limit duration 30 packets 500`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Isolate a Simulated Asymmetric Firewall Drop & Single-ECMP Blackhole',
        objectives: [
          'Use `show ip cef exact-route` to map a failing 5-tuple onto one faulty ECMP path.',
          'Configure a scoped `Flexible NetFlow` monitor and narrow `EPC` ACL capture safely.'
        ],
        steps: [
          'Establish 2-way ECMP between `CORE-1` and `DIST-1/2` (`Te1/0/1` and `Te1/0/2`) and apply an outbound silent drop ACL on one path (`Te1/0/2`) simulating a half-broken link.',
          'Test multiple L4 ports until one fails, then run `show ip cef exact-route <src> <dst> <sport> <dport>` to verify the failing 5-tuple hashes to `Te1/0/2`.',
          'Configure `flow monitor` matching `(src, dst, ports, input, output)` and a host-scoped `monitor capture` (`limit packets 100`) to confirm asymmetric return or missing egress frames.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Troubleshooting IP Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/troubleshooting_ip_routing.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring Unicast Reverse Path Forwarding (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_unicast_reverse_path_forwarding.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — NetFlow Policy Routing',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-netflow-policy-rtg.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // SUBCATEGORY 2: ADVANCED OSPFv2 & OSPFv3 ENTERPRISE ENGINEERING
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 8. rt-ospf-adjacency-fsm-mtu
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospf-adjacency-fsm-mtu',
      title: 'OSPF Adjacency FSM (INIT/EXSTART/EXCHANGE) Failures, MTU Mismatch, Network Types & Auth',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Decode every OSPFv2 adjacency FSM hang (`INIT`, `2-WAY`, `EXSTART`, `EXCHANGE`, `LOADING`), understand why mismatched `Broadcast` vs `Point-to-Point` reaches `FULL` yet blackholes routes, replace `mtu-ignore` band-aids, and harden HMAC-SHA-256 auth.',
      tags: [
        'OSPFv2',
        'FSM',
        'EXSTART',
        'MTU Mismatch',
        'Network Types',
        'HMAC-SHA-256',
        'IOS-XE 17.15',
        'RFC 2328'
      ],
      overview:
        'Every OSPF neighbor state is a deterministic diagnostic clue pointing straight to the exact protocol phase that failed. A peer stalled in `INIT` signals unidirectional Hello visibility or authentication/ACL asymmetry; all peers stalled in `2-WAY` indicates everyone holds `priority 0`; an `EXSTART`/`EXCHANGE` stall almost universally points to an IP MTU mismatch inside Database Description (`DBD`) headers or a duplicate Router-ID; and a `LOADING` stall reveals lost or fragmented Link State Updates (`LSU`). Even subtler is the classic production trap where one side runs default `Broadcast` while the peer runs `Point-to-Point`—both sides reach `FULL`, yet zero routes install because one router demands a Type-2 Network LSA that the other never generates. Mastering FSM transitions, network types, and `key chain` SHA-256 authentication makes OSPF adjacency triage second nature.',
      keyConcepts: [
        {
          term: 'The 7-State OSPF FSM Diagnostic Map',
          detail:
            '`Down -> Attempt (NBMA) -> Init -> 2-Way -> ExStart -> Exchange -> Loading -> Full`. Stuck in `INIT`: peer receives our Hello, or we receive peer Hello without seeing our own RID in its Neighbor list (one-way L1/ACL drop). Stuck in `2-WAY`: normal for `DROTHER <-> DROTHER`; outage only if all routers set `priority 0`. Stuck in `EXSTART`: DBD Master/Slave negotiation fails (MTU mismatch or duplicate RID).'
        },
        {
          term: 'Why `EXSTART` Fails on IP MTU Mismatch & Why `ip ospf mtu-ignore` Is Dangerous',
          detail:
            'In `EXSTART`, peers exchange initial empty DBD packets carrying the local `Interface MTU` field (`RFC 2328`). If a neighbor\'s advertised MTU exceeds the local `ip mtu`, IOS-XE rejects the DBD and cycles endlessly (`EXSTART` -> `DOWN`). Configuring `ip ospf mtu-ignore` skips ONLY that DBD header check—subsequent multi-LSA `LSU` packets still size up to MTU and silently drop if the underlay/tunnel drops large frames!'
        },
        {
          term: 'OSPF Network Types & The `Broadcast` vs `Point-to-Point` `FULL`-Yet-Empty Trap',
          detail:
            '`Broadcast` (`10s/40s`, DR/BDR elected) and `Point-to-Point` (`10s/40s`, no DR/BDR) share identical Hello/Dead timers! Consequently, mismatching `Broadcast` on Router-A against `Point-to-Point` on Router-B still brings the adjacency to `FULL`! However, Router-A creates a Type-1 link expecting a DR\'s Type-2 Network LSA while Router-B creates a pure P2P link—breaking SPF topology linkage and dropping all routes.'
        },
        {
          term: '`Point-to-Point` on `/30`/`/31` Ethernet Links & NBMA/P2MP Modes',
          detail:
            'Default Ethernet interfaces use `Broadcast` (forcing a 40s DR `Wait` timer on startup and generating extra Type-2 LSAs). Setting `ip ospf network point-to-point` on every `/30`/`/31` routed link eliminates DR/BDR elections, cuts bring-up latency, and shrinks LSDB size. Over multipoint overlays (DMVPN), `point-to-multipoint` (`30s/120s`) treats hubs/spokes safely without DR elections.'
        },
        {
          term: 'Migrating MD5 to Key-Chain Cryptographic SHA-256 (`RFC 5709`)',
          detail:
            'Legacy `ip ospf message-digest-key` uses weak MD5 without hitless multi-key rollover discipline. IOS-XE 17.15 supports `key chain` (`cryptographic-algorithm hmac-sha-256`) bound via `ip ospf authentication key-chain <name>`, enabling scheduled overlapping `send-lifetime` / `accept-lifetime` key rotation with zero neighbor bounce.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Anchor your answer around the two-step Hello parameter check (`Area ID`, `Mask` on Broadcast/NBMA, `Hello/Dead`, `Stub/NSSA E/N flags`, `Authentication`) that gates reaching `2-WAY`, followed by the DBD `MTU` and `RID` uniqueness checks that gate `EXSTART -> EXCHANGE -> FULL`, and finally the Type-1/Type-2 LSDB graph symmetry required for actual SPF route installation.',
        'Preconditions: Standardize `ip mtu` (`1500` or `9000` on campus/DC, `1400` on GRE/IPsec tunnels) across both ends before turning up OSPF, verify unique `/32` `Loopback0` Router-IDs (`router-id`), configure `ip ospf network point-to-point` on all P2P `/30`/`/31` Ethernet interfaces, and stage matching `key chain` HMAC-SHA-256 keys.',
        'Platform Limits: Catalyst 9000 and Catalyst 8000 share identical IOS-XE OSPF FSM semantics, though `C9200`/`C9300` CoPP (`system-cpp-police-routing-control`) caps punt rates for multicast `224.0.0.5`/`224.0.0.6` OSPF packets if excessive neighbors share a single flat broadcast SVI (>50 peers on one VLAN slows DR flooding and risks CPU spikes).',
        'Operational Risk Warning: Applying `ip ospf mtu-ignore` permanently masks a real underlying L2 QinQ/tunnel MTU defect—everything appears `FULL` in small lab tests, then fails catastrophically as soon as the LSDB grows large enough to trigger full-MTU `LSU` updates during a major core convergence event!',
        'Deterministic Rollback: Keep pre-change `ip ospf` interface parameters documented (`show running-config interface <if>`). If an authentication key rollover or network-type change stalls adjacency, temporarily revert the interface `key-chain` or restore matched `network` types (`ip ospf network point-to-point` on both sides) while checking `debug ip ospf adj` briefly with `no debug all` cleanup.'
      ],
      cliConfigs: [
        {
          title: 'Hardened OSPFv2 P2P Interface with Key-Chain HMAC-SHA-256 Auth',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. Hitless Rollover Key-Chain (HMAC-SHA-256) ===
key chain KC_OSPF_CORE
 key 10
  key-string 7 <REDACTED_KEY10>
  cryptographic-algorithm hmac-sha-256
  accept-lifetime 00:00:00 Jan 1 2026 infinite
  send-lifetime 00:00:00 Jan 1 2026 infinite
!
! === 2. Hardened P2P Routed Ethernet Link (Skip DR/BDR & Match MTU) ===
interface TwentyFiveGigE1/0/5
 description CORE-01-TO-CORE-02
 no switchport
 ip address 10.254.10.0 255.255.255.254
 ip mtu 9000
 ip ospf network point-to-point
 ip ospf authentication key-chain KC_OSPF_CORE
 ip ospf 100 area 0
!
! === 3. OSPF Process with Deterministic RID & Adjacency Logging ===
router ospf 100
 router-id 10.255.0.1
 log-adjacency-changes detail
 passive-interface default
 no passive-interface TwentyFiveGigE1/0/5`
        },
        {
          title: 'FSM, MTU, Network-Type & Auth Diagnostics + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip ospf neighbor detail
show ip ospf interface TwentyFiveGigE1/0/5
show key chain KC_OSPF_CORE
show ip ospf statistics error
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-CORE-01# show ip ospf neighbor detail
!  Neighbor 10.255.0.2, interface address 10.254.10.1
!     In the area 0 via interface TwentyFiveGigE1/0/5
!     Neighbor priority is 0, State is EXSTART, 6 state changes
!     DR is 0.0.0.0 BDR is 0.0.0.0
!     Options is 0x12 in Hello (E-bit, L-bit)
!     Last DBD seq 0x1A2F, Dead timer due in 00:00:36
!
! C9500-CORE-01# show ip ospf statistics error
!   OSPF-100:
!     Interface TenGigabitEthernet1/0/8:
!       142 MTU mismatch on DBD received (Peer MTU 1500, Local MTU 9000)`
        }
      ],
      expected:
        'Simulated evidence: `show ip ospf neighbor detail` shows neighbor `10.255.0.2` stuck in `EXSTART` (`6 state changes`), and `show ip ospf statistics error` immediately proves `142 MTU mismatch on DBD received (Peer MTU 1500, Local MTU 9000)` without needing intrusive CPU debugs.',
      comparisonTable: {
        title: 'OSPF Network Types & Common FSM Hang Signatures',
        headers: ['Network Type / FSM State', 'Timers (Hello/Dead)', 'DR / BDR Elected?', 'Primary Root Cause When Failing'],
        rows: [
          ['`Broadcast` (Ethernet Default)', '10s / 40s', 'Yes (`224.0.0.6` DR/BDR)', 'Unmatched subnet mask or all priorities = `0` (`2-WAY` hang)'],
          ['`Point-to-Point` (Serial / Tuned Eth)', '10s / 40s', 'No (faster convergence)', 'Mismatched `Broadcast` on peer -> `FULL` yet ZERO routes!'],
          ['`Point-to-Multipoint` (DMVPN/Hub)', '30s / 120s', 'No (preserves next-hop)', 'Timer mismatch against default `Broadcast` (`10s` vs `30s`)'],
          ['Stuck in `INIT`', 'N/A', 'N/A', 'Unidirectional L1/ACL drop (`224.0.0.5`) or missing NBMA `neighbor`'],
          ['Stuck in `EXSTART` / `EXCHANGE`', 'N/A', 'N/A', 'IP MTU mismatch on DBD (`mtu-ignore` trap) or duplicate RID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show ip ospf neighbor` shows `FULL/ -` on `Router-A` and `FULL/DR` on `Router-B`, yet neither router installs any OSPF prefixes learned across that link',
          causes: [
            '`Router-A` has `ip ospf network point-to-point` configured while `Router-B` runs default `Broadcast`; both share `10s/40s` timers so FSM reaches `FULL`, yet `Router-B` awaits a Type-2 LSA that `Router-A` never originates.'
          ],
          resolution: [
            'Run `show ip ospf interface <if> | include Network Type` on both peers.',
            'Standardize both sides to `ip ospf network point-to-point` on `/30`/`/31` links (`Broadcast` only if multi-access transit actually requires DR/BDR).'
          ]
        },
        {
          symptom:
            'OSPF neighbor oscillates between `INIT` and `DOWN` every 40 seconds immediately after enabling `key chain` HMAC-SHA-256 authentication',
          causes: [
            'Key ID, pre-shared key string, or `cryptographic-algorithm hmac-sha-256` differs on one router, or `accept-lifetime`/`send-lifetime` expired due to unsynchronized NTP clocks.'
          ],
          resolution: [
            'Inspect `show ip ospf statistics error` (`Auth type/key mismatch`) and `show clock` / `show key chain <name>` (`valid now` flags).',
            'Synchronize NTP across both peers and align `key <id>`, `key-string`, and `hmac-sha-256` algorithm identically.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How can two directly connected OSPFv2 routers mismatch `ip ospf network point-to-point` vs `Broadcast`, successfully reach `FULL` adjacency, and still blackhole 100% of transit routes across the link?',
          a: 'Both `Point-to-Point` and `Broadcast` share 10s Hello / 40s Dead timers and never negotiate network type inside Hello packets, so the adjacency reaches `FULL`. However, the `Broadcast` router models the segment as a Transit link pointing to a Type-2 Network LSA (DR), while the `Point-to-Point` router emits no Type-2 LSA and builds a P2P Type-1 link—causing SPF graph mismatch and pruning every route via that link.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `show ip ospf statistics error` catch an OSPF `EXSTART` MTU mismatch or authentication failure faster and safer than running `debug ip ospf adj` on a busy core?',
          a: '`show ip ospf statistics error` is a read-only hardware/daemon counter view reporting exact `MTU mismatch on DBD`, `Authentication mismatch`, and `Area mismatch` counters per interface with zero CPU debug overhead, whereas enabling `debug ip ospf` on an active core with dozens of peers risks console/CPU saturation.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens operationally when an engineer configures `ip ospf mtu-ignore` to clear an `EXSTART` hang across an undersized GRE or carrier QinQ circuit?',
          a: '`mtu-ignore` bypasses only the initial DBD MTU header check so the adjacency reaches `FULL` for small LSDBs. The first time a topology change triggers a full-MTU `LSU` (`>1400B`), the undersized underlay drops the oversized `LSU` silently, forcing retransmission timeouts and `LOADING` stalls right during an outage.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cisco recommend `key chain` with `hmac-sha-256` over legacy `ip ospf message-digest-key <id> md5` in modern IOS-XE 17.x deployments?',
          a: '`key chain` supports stronger cryptographic HMAC-SHA-256 digests (`RFC 5709`) required by enterprise security audits AND enables overlapping `send-lifetime`/`accept-lifetime` timestamps so teams rotate OSPF authentication keys hitlessly across production cores without tearing down adjacencies.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Trigger & Diagnose `EXSTART` MTU Mismatch, `Broadcast`-vs-`P2P` Trap & SHA-256 Key Rotation',
        objectives: [
          'Observe `EXSTART` stall via `show ip ospf statistics error` when `ip mtu` mismatches (`1500` vs `1400`).',
          'Reproduce `FULL`-state route loss under asymmetric `Broadcast` vs `Point-to-Point` network types.'
        ],
        steps: [
          'Set `ip mtu 1400` on `R1` and `1500` on `R2`; verify `show ip ospf neighbor` hangs in `EXSTART` and check `show ip ospf statistics error`.',
          'Align `ip mtu 1500`, then configure `ip ospf network point-to-point` ONLY on `R1` (leaving `R2` default `Broadcast`); confirm `show ip ospf neighbor` reaches `FULL`, yet `show ip route ospf` shows no routes across the link.',
          'Configure `ip ospf network point-to-point` on `R2` and bind matching `key chain` HMAC-SHA-256 auth on both sides to verify clean route installation.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring OSPF (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — OSPFv2 Cryptographic Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-ospfv2-crypto-authen.html'
        },
        {
          label: 'IETF RFC 2328 — OSPF Version 2',
          url: 'https://www.rfc-editor.org/info/rfc2328/'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 9. rt-ospf-lsa-1-to-7-lsdb
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospf-lsa-1-to-7-lsdb',
      title: 'OSPFv2 LSA Types 1–7 Anatomy, Forwarding Address (0.0.0.0 vs Non-Zero) & LSDB Overload Protection',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master OSPFv2 LSDB anatomy across LSA Types 1–7, decode when a non-zero `Forwarding Address` prevents suboptimal ASBR hops—or silently blackholes external routes—and protect IOS-XE memory using `max-lsa`, `redistribute maximum-prefix`, and `max-metric router-lsa`.',
      tags: [
        'OSPFv2',
        'LSDB',
        'LSA Types 1-7',
        'Forwarding Address',
        'max-lsa',
        'Stub Router',
        'IOS-XE 17.15'
      ],
      overview:
        'Understanding OSPF begins with reading the Link-State Database (`show ip ospf database`) natively rather than relying purely on `show ip route`. Each of the seven core OSPFv2 LSA types (`Type 1` Router, `Type 2` Network, `Type 3` Summary, `Type 4` ASBR Summary, `Type 5` AS External, `Type 7` NSSA External, plus `Type 6` historical MOSPF / `Type 9–11` Opaque LSAs for MPLS-TE/SR) serves a strict flooding scope and Advertising Router rule. Nowhere do these mechanics matter more operationally than in the `Forwarding Address` (`FA`) field inside Type 5 and Type 7 LSAs: when non-zero, `FA` bypasses the ASBR entirely so traffic takes the optimal hop directly to the external next-hop—yet if `FA` becomes unreachable inside OSPF (`O` / `O IA`) due to passive filtering or prefix suppression, the external route sits invisibly in the LSDB and never enters the RIB! Combine that fluency with LSDB overload protection (`max-lsa`) and `max-metric router-lsa` graceful maintenance draining.',
      keyConcepts: [
        {
          term: 'LSA Types 1–5 & 7 Flooding Scope & Advertising Router Ownership',
          detail:
            '`Type 1` (Router) & `Type 2` (Network DR) stay strictly intra-area. `Type 3` (Summary) & `Type 4` (ASBR Summary) are regenerated hop-by-hop by ABRs (`Advertising Router` changes at every ABR!). `Type 5` (AS External) floods domain-wide with *unchanged* ASBR `Advertising Router` (except Stub/NSSA). `Type 7` (NSSA External) originates inside an NSSA and is translated to `Type 5` by the elected ABR.'
        },
        {
          term: 'Forwarding Address (`FA = 0.0.0.0` vs Non-Zero `FA`) in Type 5 & Type 7 LSAs',
          detail:
            'When `FA = 0.0.0.0`, routers forward toward the ASBR\'s Router-ID (`Type 1` or `Type 4`). For `Type 5`, IOS-XE sets `FA` to the redistributed route\'s next-hop IP ONLY when ALL 3 conditions hold: the next-hop interface runs OSPF, is NOT `passive-interface`, and is `Broadcast`/`NBMA` (`non-P2P`). For `Type 7` (NSSA), `FA` is ALWAYS non-zero (preferring an OSPF non-passive link, else an OSPF loopback/interface IP) so translated Type 5s bypass redundant ABRs cleanly.'
        },
        {
          term: 'The Non-Zero Forwarding Address Blackhole Trap',
          detail:
            'Under `RFC 2328` / `RFC 3101`, if a Type 5 or translated Type 5 LSA carries a non-zero `FA`, every OSPF router MUST locate an *intra-area or inter-area OSPF route (`O` or `O IA`)* to reach that `FA`—never using another external route (`E1/E2`) or static/BGP route! If an engineer enables `prefix-suppression` on the interface holding `FA`, or filters `FA` at the ABR with `area range ... not-advertise`, every downstream router drops the external prefix silently!'
        },
        {
          term: 'LSDB Overload Protection (`max-lsa`) & Redistribution Ceilings',
          detail:
            'Accidentally redistributing BGP into OSPF injects tens of thousands of Type-5 LSAs, spiking CPU SPF runs and exhausting memory. Configure `max-lsa <limit> [threshold%] [warning-only | ignore-time]` inside `router ospf` alongside `redistribute ... route-map` + `redistribute maximum-prefix <limit>` to isolate runaway route leaks before crashing core routers.'
        },
        {
          term: 'Graceful Draining via `max-metric router-lsa` (`RFC 6987` Stub Router)',
          detail:
            'Before reloading or upgrading a core OSPF router, `max-metric router-lsa` sets all non-stub transit link costs in Type-1 LSA to `65535` (`0xFFFF`), draining transit traffic cleanly onto parallel cores while keeping the router\'s directly connected stub prefixes reachable—and `max-metric router-lsa on-startup <sec>` (or `wait-for-bgp`) prevents premature blackholing while BGP converges post-boot!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Walk through `show ip ospf database external <prefix>` field-by-field: `Link State ID` (network), `Advertising Router` (ASBR or NSSA translator RID), `Metric Type` (`1` or `2`), and `Forward Address` (`0.0.0.0` vs non-zero). Clearly distinguish why `Type 3` changes `Advertising Router` at each ABR (distance-vector-like area boundary) whereas `Type 5` preserves the original ASBR RID (hence needing `Type 4` whenever `FA = 0.0.0.0`).',
        'Preconditions: Tag all redistributed routes (`set tag`) and cap redistributed volume via `redistribute maximum-prefix` before attaching `max-lsa` thresholds; verify that every NSSA ABR and shared-DMZ ASBR advertises its `FA` subnet/loopback reliably as an `O`/`O IA` route across Area 0.',
        'Platform Limits: Catalyst 9300 Network Essentials caps total dynamic OSPF routes (`~1,000`) independently of `max-lsa`; on Catalyst 9500/8300/8500, default `max-lsa` is disabled (`0` / unlimited), leaving the router vulnerable to full BGP-into-OSPF redistribution meltdowns unless explicitly configured (for example `max-lsa 12000 75` in enterprise cores).',
        'Operational Risk Warning: Setting `max-lsa` too low without `warning-only` or testing triggers an automatic OSPF adjacency shutdown (`ignore-time` 5 minutes by default!) across *all* OSPF neighbors on the router the moment a threshold crosses—converting a partial redistribution mistake into a complete campus isolation outage.',
        'Deterministic Rollback: Remove `max-metric router-lsa` immediately (`no max-metric router-lsa`) once maintenance finishes; if `max-lsa` tripped `ignore` state, remove the runaway redistribution source first, then recover immediately with `clear ip ospf process` or `no max-lsa` rather than waiting out the ignore timer.'
      ],
      cliConfigs: [
        {
          title: 'OSPF LSDB Overload Guard, Redistribution Cap & Graceful Stub-Router Drain',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `router ospf 100
 router-id 10.255.0.1
 ! === 1. Protect LSDB Against Accidental BGP->OSPF Redistribution ===
 max-lsa 10000 75 warning-only
 redistribute maximum-prefix 2000 80 warning-only
 !
 ! === 2. Prevent Premature Transit Before BGP Converges on Reload ===
 max-metric router-lsa on-startup wait-for-bgp
!
! === 3. Manual Maintenance Drain (Remove After Upgrade!) ===
! router ospf 100
!  max-metric router-lsa include-stub`
        },
        {
          title: 'Inspecting Type-1/3/4/5/7 LSAs, Forwarding Address & Overload Counters',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip ospf database
show ip ospf database external 192.168.50.0
show ip ospf database nssa-external 10.90.0.0
show ip ospf max-lsa
show ip ospf rib 192.168.50.0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-CORE-01# show ip ospf database external 192.168.50.0
!             OSPF Router with ID (10.255.0.1) (Process ID 100)
!                 Type-5 AS External Link States
!   LS age: 412
!   Options: (No TOS-capability, DC, Upward)
!   LS Type: AS External Link
!   Link State ID: 192.168.50.0 (External Network Number )
!   Advertising Router: 10.255.0.20
!   LS Seq Number: 80000003
!   Network Mask: /24
!         Metric Type: 2 (Larger than any link state path)
!         Metric: 20
!         Forward Address: 10.10.99.254
!         External Route Tag: 65200
!
! C9500-CORE-01# show ip ospf rib 192.168.50.0
! ! Empty output when Forward Address 10.10.99.254 lacks an O/O IA route!`
        }
      ],
      expected:
        'Simulated evidence: `show ip ospf database external 192.168.50.0` confirms the Type-5 LSA exists in the LSDB (`Age: 412`, `Forward Address: 10.10.99.254`, `Tag: 65200`), yet `show ip ospf rib 192.168.50.0` returns empty because `10.10.99.254` is missing from OSPF intra/inter-area routing (`O` or `O IA`).',
      comparisonTable: {
        title: 'OSPFv2 LSA Types 1–7 Reference Matrix',
        headers: ['LSA Type', 'Official Name', 'Originator', 'Flooding Scope', 'Key Operational Role / Caveat'],
        rows: [
          ['Type 1', 'Router LSA', 'Every OSPF router', 'Intra-Area only', 'Carries P2P/Transit/Stub/VLink links; `65535` = Stub Router'],
          ['Type 2', 'Network LSA', 'DR on Broadcast/NBMA', 'Intra-Area only', 'Skipped when `ip ospf network point-to-point` is used'],
          ['Type 3', 'Summary LSA', 'ABR', 'Inter-Area (across Area 0)', 'Adv Router rewritten at each ABR; summarized via `area range`'],
          ['Type 4', 'ASBR Summary LSA', 'ABR', 'Inter-Area (across Area 0)', 'Points to ASBR RID; unused if `FA != 0.0.0.0`'],
          ['Type 5', 'AS External LSA', 'ASBR (or NSSA ABR)', 'Domain-wide (non-Stub/NSSA)', 'Adv Router unchanged; `FA` must resolve via `O`/`O IA`'],
          ['Type 7', 'NSSA External LSA', 'ASBR inside NSSA', 'Source NSSA only', 'Translated to Type 5 (`P-bit`) by highest-RID NSSA ABR']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Redistributed route `192.168.50.0/24` is visible in `show ip ospf database external` on every core router, yet `show ip route 192.168.50.0` fails on every router outside the ASBR',
          causes: [
            'The Type-5 (or NSSA-translated Type-5) LSA carries a non-zero `Forward Address` (`10.10.99.254`), and `10.10.99.254` is NOT reachable via an OSPF `O` or `O IA` route (e.g., suppressed by `prefix-suppression`, filtered by `area range ... not-advertise`, or dropped from area advertisement).'
          ],
          resolution: [
            'Run `show ip ospf database external 192.168.50.0` to read `Forward Address`, then run `show ip route <FA>` on downstream routers.',
            'Advertise the `FA` subnet/loopback into OSPF (`O`/`O IA`) without suppression, OR configure `area <id> nssa translate type7 suppress-fa` on NSSA translator ABRs so translated Type-5 LSAs carry `FA = 0.0.0.0`.'
          ]
        },
        {
          symptom:
            'All OSPF neighbors drop simultaneously with `%OSPF-4-MAX_LSA_EXCEEDED` after an engineer edits a redistribution route-map on an edge router',
          causes: [
            'A missing `match` clause in the redistribution `route-map` dumped thousands of BGP/static routes into OSPF, exceeding `max-lsa` without `warning-only` and forcing the router into `ignore` hold-down.'
          ],
          resolution: [
            'First fix or remove the broken `redistribute` statement on the ASBR (`no redistribute bgp ...`) so Type-5 count falls.',
            'Verify via `show ip ospf max-lsa` and issue `clear ip ospf process` (or wait out `ignore-time`) to restore OSPF adjacencies cleanly.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Under what exact three interface conditions does Cisco IOS-XE populate a non-zero `Forwarding Address` inside a Type-5 External LSA?',
          a: 'IOS-XE sets a non-zero Forwarding Address (equal to the external route\'s next-hop IP) inside a Type-5 LSA ONLY if the next-hop egress interface on the ASBR: (1) is enabled in OSPF, (2) is NOT configured as `passive-interface`, and (3) uses a `Broadcast` or `NBMA` (non-point-to-point) OSPF network type.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can `show ip ospf database external` display a valid Type-5 LSA on a core router while `show ip ospf rib` and `show ip route` omit that route completely?',
          a: 'If the Type-5 LSA carries a non-zero `Forwarding Address`, RFC 2328 requires every receiving router to have an active OSPF intra-area (`O`) or inter-area (`O IA`) route to that Forwarding Address (static, connected-unadvertised, BGP, or external routes do not satisfy it). When that `FA` IP is missing or suppressed from OSPF, the external LSA stays orphaned in the LSDB.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `max-metric router-lsa on-startup wait-for-bgp` prevent silent transit blackholes when a core router reboots?',
          a: 'After a reload, OSPF typically converges in seconds while full iBGP/eBGP tables take 30–90 seconds to download. Without `max-metric router-lsa on-startup wait-for-bgp`, OSPF immediately pulls transit traffic through the half-converged core router—dropping packets destined for unlearned BGP prefixes. Advertising `65535` metric until BGP finishes convergence keeps transit traffic on the surviving peer safely.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should production cores deploy `max-lsa <limit> 75 warning-only` first (paired with `redistribute maximum-prefix`) instead of blindly enabling hard `max-lsa` shutdown?',
          a: 'Hard `max-lsa` protects memory during massive leaks, yet a mis-sized hard ceiling tears down *all* OSPF adjacencies on the switch simultaneously (`ignore` state)—turning an isolated external leak into a total core outage. Running `warning-only` + `redistribute maximum-prefix` bounds leaks at the ASBR ingress while generating immediate syslog alerts.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce a Non-Zero Forwarding Address Blackhole & Graceful Stub-Router Drain',
        objectives: [
          'Observe Type-5/Type-7 non-zero `Forwarding Address` behavior in `show ip ospf database` and `show ip ospf rib`.',
          'Validate `max-metric router-lsa` transit draining without interrupting local stub subnets.'
        ],
        steps: [
          'Configure an NSSA (`area 20 nssa`) on `ASBR-1 -> ABR-1 -> CORE-1` and redistribute `192.168.50.0/24` into OSPF on `ASBR-1`; inspect `show ip ospf database external` on `CORE-1` to observe the non-zero `FA`.',
          'Filter the `FA` subnet out of Area 0 at `ABR-1` (`area 20 range ... not-advertise`) and prove `192.168.50.0/24` remains in `CORE-1` LSDB yet disappears from `show ip route`.',
          'Restore `FA` reachability (or apply `area 20 nssa translate type7 suppress-fa`), then apply `max-metric router-lsa` on `CORE-1` and confirm transit paths shift onto `CORE-2` immediately.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — OSPF Link-State Database Overload Protection (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf_link_state_database_overload_protection.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — OSPF Limit on Redistributed Routes (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf_limit_on_number_of_redistributed_routes.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — Forwarding Address Suppression in Translated Type-5 LSAs',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-for-add-supp.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 10. rt-ospf-area-design-stub-nssa
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospf-area-design-stub-nssa',
      title: 'Multi-Area OSPF Design: Backbone Contiguity, Stub, Totally Stubby, NSSA & Type-7/5 Translator Election',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect scalable multi-area OSPF domains around Area 0 backbone contiguity rules, Stub vs Totally Stubby vs NSSA (`no-summary`, `default-information-originate`), and deterministic RFC 3101 Type-7/5 ABR translator election.',
      tags: [
        'Multi-Area OSPF',
        'Area 0',
        'Stub',
        'Totally Stubby',
        'NSSA',
        'Type-7/5 Translator',
        'RFC 3101',
        'IOS-XE 17.15'
      ],
      overview:
        'OSPF\'s two-tier hub-and-spoke area hierarchy (`Area 0` backbone plus non-backbone areas `1..N`) scales enterprise routing by bounding full Dijkstra Type-1/2 LSDB flooding inside each area while exchanging summarized Type-3 reachability across ABRs. Yet multi-area deployments break silently when Area 0 loses contiguity (causing ABRs to discard non-backbone Type-3 LSAs per loop-prevention rules) or when engineers deploy `NSSA` expecting an automatic default route—only to discover Standard NSSA injects *zero* default route unless `default-information-originate` or Totally NSSA (`no-summary`) is configured! Equally vital in dual-ABR NSSA branches is understanding `RFC 3101` Type-7-to-Type-5 Translator election (highest Router-ID wins), `P-bit` clearing (`no-redistribution`), and `translate type7 always` failback behavior.',
      keyConcepts: [
        {
          term: 'Area 0 Contiguity & The ABR Split-Brain / Loop-Prevention Rule',
          detail:
            'Every non-backbone area MUST connect directly (or via Virtual Link) to Area 0, and Area 0 itself must remain contiguous. Under `RFC 2328` / `RFC 3509`, a true Cisco ABR (having active interfaces in Area 0 AND non-backbone Area X) refuses to compute routes from Type-3 Summary LSAs learned inside non-backbone Area X—preventing inter-area loops, yet blackholing Area X if its ABR loses all active Area 0 links!'
        },
        {
          term: 'Stub vs Totally Stubby (`area X stub no-summary`)',
          detail:
            'Standard `Stub` (`area X stub` on ALL routers in area) strips Type 4 & 5 LSAs while the ABR injects a Type-3 `0.0.0.0/0` default (keeping all inter-area Type-3 prefixes). `Totally Stubby` adds `no-summary` on ABRs ONLY—stripping Type 3, 4, and 5 LSAs so branch routers store ONLY intra-area routes plus one Type-3 `0.0.0.0/0`.'
        },
        {
          term: 'NSSA (`area X nssa`) & The Missing Default Route Trap',
          detail:
            'Unlike Stub areas, `area X nssa` (configured on ALL routers in the NSSA) permits local ASBR redistribution as `Type 7` LSAs while blocking incoming `Type 4/5` from the backbone. CRITICAL GOTCHA: Standard `area X nssa` does NOT inject a default route automatically! You MUST explicitly add `area X nssa default-information-originate` (injects Type-7 `0.0.0.0/0`) or configure Totally NSSA (`area X nssa no-summary` on ABRs, which injects Type-3 `0.0.0.0/0`).'
        },
        {
          term: 'RFC 3101 Type-7 to Type-5 Translator Election & `P-bit` Semantics',
          detail:
            'When two redundant ABRs bridge an NSSA to Area 0, only ONE ABR translates `Type 7` into `Type 5` to prevent duplicate LSDB flooding—the ABR with the **highest Router-ID** wins automatically (`Unconditionally` or `Conditional`). A Type-7 LSA is ONLY translated if its `P-bit` (Propagate) is set; configuring `redistribute ... nssa-only` or `no-redistribution` on an ABR ASBR controls whether routes stay local or enter Area 0.'
        },
        {
          term: 'Matching `E-bit` / `N-bit` Hello Flags & `no-redistribution` on ABR-ASBRs',
          detail:
            'Every router on an OSPF link MUST agree on area flag bits inside Hello packets (`E=1, N=0` Standard; `E=0, N=0` Stub; `E=0, N=1` NSSA)—mismatches prevent adjacency from even leaving `DOWN`! When an NSSA ABR also acts as an ASBR (e.g., redistributing BGP/static), `area X nssa no-redistribution` stops those redistributed routes from entering the NSSA as Type 7 while still injecting them as Type 5 into Area 0.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Contrast the four special area types concisely by LSA filtering and default-route behavior: `Stub` drops `4/5` (+ Type-3 default); `Totally Stubby` drops `3/4/5` (+ Type-3 default); `NSSA` drops `4/5`, allows local `Type 7`, and injects *NO* default unless requested; `Totally NSSA` drops `3/4/5`, allows local `Type 7`, and automatically injects Type-3 default.',
        'Preconditions: Verify Area 0 backbone redundancy (at least two links or SVL/ring paths so Area 0 never partitions), lock deterministic `router-id` values on dual NSSA ABRs so Type-7/5 translator election is predictable, and confirm every router inside a Stub/NSSA receives matching `area X stub` or `area X nssa` statements before cutover.',
        'Platform Limits: `no-summary` is a Cisco extension configured ONLY on ABRs (`area X stub no-summary` / `area X nssa no-summary`); stub interior routers keep plain `area X stub` / `area X nssa`. Note that Catalyst 9300 Network Essentials supports single-area/stub OSPF routed access cleanly while complex multi-ABR NSSA translation/VRF designs belong on Network Advantage or Catalyst 9500/8300 cores.',
        'Operational Risk Warning: Converting an active standard area to `stub` or `nssa` live drops EVERY adjacency inside that area immediately (`E-bit`/`N-bit` Hello mismatch) until all routers in the area are updated! Always stage stub/NSSA conversions during maintenance windows starting with leaf routers first or via automated simultaneous config batches.',
        'Deterministic Rollback: Keep exact `area <id>` stanzas saved prior to change; if adjacency stalls on `E/N` option mismatch (`show ip ospf statistics error`), either complete the `area X stub`/`nssa` command on the lagging neighbor or revert `no area X stub`/`no area X nssa` on ABRs immediately.'
      ],
      cliConfigs: [
        {
          title: 'Dual-ABR Totally NSSA Configuration with Explicit Translator Priority & Default Originate',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === On Primary NSSA ABR (Highest RID 10.255.0.20 Wins Type-7/5 Translation) ===
router ospf 100
 router-id 10.255.0.20
 ! Totally NSSA: blocks Type 3/4/5 into Area 30 and auto-injects Type-3 0.0.0.0/0
 area 30 nssa no-summary
 ! Optional deterministic fallback if primary ABR reloads:
 ! area 30 nssa translate type7 always
!
! === On Interior NSSA Branch / ASBR Router ===
router ospf 100
 router-id 10.255.30.5
 area 30 nssa
 redistribute static metric-type 1 tag 3000 route-map RM_BRANCH_STATIC
!
! === Note: For Standard NSSA (WITH inter-area Type 3, NO no-summary), add on ABR: ===
! area 30 nssa default-information-originate metric 10 metric-type 1`
        },
        {
          title: 'Verifying NSSA Role, Type-7/5 Translator Election & LSDB Reduction + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip ospf 100 | section Area 30
show ip ospf database nssa-external
show ip ospf database external
show ip ospf statistics error
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-ABR-02# show ip ospf 100 | section Area 30
!     Area 30
!         Number of interfaces in this area is 2
!         It is a NSSA area
!         Generating default route into NSSA area (Type-3, no-summary)
!         Perform type-7/type-5 LSA translation
!         Area has no authentication
!         SPF algorithm last executed 00:14:22.104 ago
!
! C9500-ABR-02# show ip ospf database nssa-external
!                 Type-7 AS External Link States (Area 30)
! Link ID         ADV Router      Age         Seq#       Checksum Tag
! 172.30.99.0     10.255.30.5     318         0x80000002 0x0041C2 3000`
        }
      ],
      expected:
        'Simulated evidence: `show ip ospf 100` on `C9500-ABR-02` (`RID 10.255.0.20`) confirms `It is a NSSA area`, `Generating default route into NSSA area (Type-3, no-summary)`, and active `Perform type-7/type-5 LSA translation` for the branch Type-7 LSA `172.30.99.0` tagged `3000`.',
      comparisonTable: {
        title: 'OSPF Area Types Comparison Matrix',
        headers: ['Area Type', 'LSA Types Permitted Inside', 'Local ASBR Allowed?', 'Default Route Behavior', 'ABR / Router Config Scope'],
        rows: [
          ['Standard Area', 'Type 1, 2, 3, 4, 5', 'Yes (Type 5)', 'None unless `default-information originate`', 'Default area mode'],
          ['Stub Area', 'Type 1, 2, 3 (+ Type 3 `0/0`)', 'No', 'Auto Type-3 `0.0.0.0/0` (cost 1)', '`area X stub` on ALL routers'],
          ['Totally Stubby', 'Type 1, 2 (+ ONLY Type 3 `0/0`)', 'No', 'Auto Type-3 `0.0.0.0/0`', '`area X stub no-summary` on ABRs only'],
          ['NSSA', 'Type 1, 2, 3, 7', 'Yes (Type 7)', 'NO auto default! Add `default-information-originate`', '`area X nssa` on ALL routers'],
          ['Totally NSSA', 'Type 1, 2, 7 (+ Type 3 `0/0`)', 'Yes (Type 7)', 'Auto Type-3 `0.0.0.0/0`', '`area X nssa no-summary` on ABRs only']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After converting a branch site (`Area 30`) to Standard `area 30 nssa`, local branch routers see Area 0 Type-3 routes yet lose `0.0.0.0/0` internet reachability completely',
          causes: [
            'Standard `area 30 nssa` (without `no-summary`) blocks incoming Type-5 `0.0.0.0/0` from Area 0 AND does NOT automatically originate a default route from the ABR.'
          ],
          resolution: [
            'Configure `area 30 nssa default-information-originate` on the NSSA ABRs (injecting Type-7 `0.0.0.0/0`), OR switch ABRs to Totally NSSA (`area 30 nssa no-summary`) which automatically generates a Type-3 `0.0.0.0/0`.'
          ]
        },
        {
          symptom:
            'Redistributed branch static route `172.30.99.0/24` appears in `Area 30` as a Type-7 LSA, yet Area 0 core routers never learn it as a Type-5 LSA',
          causes: [
            'The elected NSSA translator ABR (`highest RID`) went down or had `no area 30 nssa translate` / `P-bit = 0` on the Type-7 LSA (`redistribute ... nssa-only` or ABR acting as ASBR cleared P-bit).',
            'Type-7 Forwarding Address in the NSSA is unreachable from Area 0.'
          ],
          resolution: [
            'Inspect `show ip ospf 100 | section Area 30` on both ABRs to confirm active `Perform type-7/type-5 LSA translation` status, and run `show ip ospf database nssa-external 172.30.99.0` to verify `Options: (Type-7, P-bit set)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does converting an existing branch area from `Stub` to standard `NSSA` (`area X nssa`) immediately blackhole internet/default-route traffic if the engineer omits one extra keyword?',
          a: 'A `Stub` area ABR automatically injects a Type-3 `0.0.0.0/0` default route. Standard `area X nssa` blocks incoming Type-5 LSAs (including a backbone `0.0.0.0/0`) yet does NOT generate any default route automatically! You must explicitly configure `area X nssa default-information-originate` (Type-7 default) or use `area X nssa no-summary` (Type-3 default).',
          difficulty: 'Senior'
        },
        {
          q: 'What happens inside an OSPF ABR when its last active Area 0 link fails—why do remote routers in Area 10 suddenly stop accepting Type-3 Summary LSAs from another surviving Area 10 path?',
          a: 'As long as an ABR still holds *any* configured up Area 0 interface (or under `RFC 3509` active neighbor in Area 0), it obeys the OSPF loop-prevention rule: never install routes from Type-3 Summary LSAs received via a non-backbone area (`Area 10`). If Area 0 partitions behind that ABR, inter-area traffic drops until an Area 0 virtual link or physical repair restores backbone contiguity.',
          difficulty: 'Principal'
        },
        {
          q: 'Between two dual-homed NSSA ABRs (`ABR-1 RID 10.255.0.10` and `ABR-2 RID 10.255.0.20`), how does RFC 3101 elect the Type-7-to-Type-5 translator, and when would you override it with `translate type7 always`?',
          a: 'RFC 3101 deterministically elects the NSSA ABR with the **highest Router-ID** (`ABR-2`) to translate Type-7 LSAs into Type-5 LSAs so Area 0 avoids duplicate LSA floods. If `ABR-2` fails, `ABR-1` takes over cleanly; `translate type7 always` is reserved only when both ABRs deliberately need active simultaneous translation for asymmetric redundancy or legacy interoperability.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact Hello mismatch prevents two directly connected switches from ever leaving `DOWN` when only one side configures `area 30 stub`?',
          a: 'Every OSPF Hello packet carries option flags including the `E-bit` (ExternalRoutingCapability) and `N-bit` (NSSA). A standard area sets `E=1, N=0`, whereas a Stub area sets `E=0, N=0`. Because option flags must match identically before forming a neighbor relationship, IOS-XE rejects the peer Hellos (`Stub/NSSA mismatch` in `show ip ospf statistics error`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Engineer Dual-ABR Totally NSSA & Verify RFC 3101 Type-7/5 Failover',
        objectives: [
          'Demonstrate the missing default route in standard `NSSA` vs automatic Type-3 default in `Totally NSSA`.',
          'Observe RFC 3101 Type-7/5 translator failover from highest-RID ABR to secondary ABR.'
        ],
        steps: [
          'Build `Area 30` behind two ABRs (`ABR-1 RID 10.255.0.10`, `ABR-2 RID 10.255.0.20`) and configure `area 30 nssa` on all Area 30 interfaces; verify `show ip route` on the branch has NO `0.0.0.0/0`.',
          'Add `no-summary` on both ABRs (`area 30 nssa no-summary`), redistribute `172.30.99.0/24` on the branch ASBR, and confirm `ABR-2` wins `Perform type-7/type-5 LSA translation`.',
          'Isolate `ABR-2` from Area 0 and verify `ABR-1` seamlessly promotes itself to Type-7/5 translator so `172.30.99.0/24` survives in Area 0.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring NSSA for OSPFv2 (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_nssa_for_ospfv2.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — OSPF Areas & Translation',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-area-trans-0.html'
        },
        {
          label: 'IETF RFC 3101 — The OSPF Not-So-Stubby Area (NSSA) Option',
          url: 'https://www.rfc-editor.org/info/rfc3101/'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 11. rt-ospf-path-selection-e1-e2
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospf-path-selection-e1-e2',
      title: 'OSPF RFC 2328 / RFC 3101 Path Selection Order (O > O IA > Type-1 [E1/N1] > Type-2 [E2/N2]), RFC 1583 & Metric Traps',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master exact OSPF route preference (`O > O IA > E1/N1 > E2/N2`), RFC 3101 vs RFC 1587 external tie-breaking, `compatible rfc1583` inter-area loop prevention, `auto-cost reference-bandwidth` standardization, and `E1` vs `E2` asymmetric exit traps.',
      tags: [
        'OSPFv2',
        'RFC 2328',
        'RFC 3101',
        'RFC 1583',
        'Path Selection',
        'E1 vs E2',
        'Reference Bandwidth',
        'IOS-XE 17.15'
      ],
      overview:
        'Engineers migrating from EIGRP or BGP into multi-area OSPF frequently assume "lowest metric always wins"—only to watch a 10 Gbps inter-area path lose unconditionally to a 10 Mbps intra-area path with cost 10,000! OSPF strictly enforces topological path hierarchy FIRST (`Intra-Area O > Inter-Area O IA > Type-1 External [E1, N1] > Type-2 External [E2, N2]`) before ever comparing numeric metrics (`N1` belongs in Type-1 alongside `E1`—NEVER rank `E2 > N1`!). Subtle interactions across `RFC 3101` (preferring `Type-7 P-bit=1 > Type-5 > Type-7 P-bit=0` on exact equal-cost external ties), `no compatible rfc1583` (eliminating multi-ABR ASBR routing loops), default `100 Mbps` reference bandwidth flattening `1G/10G/25G/100G` to equal cost `1`, and default `E2 metric 20` hiding internal WAN hops cause real-world asymmetric routing and silent transit loops.',
      keyConcepts: [
        {
          term: 'Strict RFC 2328 / RFC 3101 Route Preference Hierarchy',
          detail:
            'OSPF compares eligible paths to the same prefix in unbreakable tier order: (1) `O` (Intra-Area) beats `O IA`; (2) `O IA` beats all External routes (`E1/N1/E2/N2`); (3) Type-1 External (`E1` and `N1`, comparing total `internal + external` cost) ALWAYS beats Type-2 External (`E2` and `N2`) regardless of metric; (4) ONLY when equal-cost `Type-5` and `Type-7` paths tie on tier, external seed metric, AND internal forward cost to their FA/ASBR does `RFC 3101 Sec 2.5(6)(e)` apply `Type-7 (P-bit=1) > Type-5 > Type-7 (P-bit=0) > highest RID` (`N1 > E1` and `N2 > E2` on exact tie—reversing legacy `RFC 1587`!).'
        },
        {
          term: 'External Type 1 (`E1`) vs External Type 2 (`E2`) & Tie-Breaker Rules',
          detail:
            '`E2` (default on IOS-XE `redistribute`, seed metric `20`—or `1` from BGP!) carries a static external metric that ignores internal OSPF hops—ONLY using the internal forward cost to the ASBR/FA as a tie-breaker when two `E2` advertisements share the identical seed metric. `E1` (`metric-type 1`) adds internal link costs to the seed metric, ensuring redundant branches choose the nearest DC/WAN exit deterministically.'
        },
        {
          term: '`compatible rfc1583` vs `no compatible rfc1583` (`RFC 2328` Default)',
          detail:
            'Legacy `RFC 1583` allowed routers to compute ASBR reachability across non-backbone paths equally with backbone paths, inducing inter-area routing loops when two ABRs shared different non-backbone metrics to an ASBR. Modern IOS-XE defaults to `no compatible rfc1583` (`RFC 2328`), preferring intra-area non-backbone paths over backbone paths and pruning loops—NEVER mix `rfc1583` modes across routers!'
        },
        {
          term: '`auto-cost reference-bandwidth` Standardization Trap',
          detail:
            'IOS-XE\'s legacy `100 Mbps` (`100`) reference bandwidth (`cost = ref / bw`) calculates `cost = 1` for `100M`, `1G`, `10G`, `25G`, `40G`, and `100G`! Setting `auto-cost reference-bandwidth 1000000` (`1 Tbps`, giving `100G=10`, `25G=40`, `10G=100`, `1G=1000`) MUST be applied uniformly on EVERY router in the OSPF domain to avoid asymmetric cost mismatches.'
        },
        {
          term: 'BGP-to-OSPF Default Seed Metric (`1`) & Per-Interface `ip ospf cost` Override',
          detail:
            'Note the subtle IOS-XE pitfall: `redistribute static/connected/eigrp` defaults to `E2` metric `20`, whereas `redistribute bgp` defaults to `E2` metric `1`! Combined with `E2` ignoring internal hop costs, an unintended BGP redistribute can hijack traffic across an entire campus unless overridden with explicit `metric-type 1`, `metric`, and `route-map` route tagging.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace an engineer-facing tie-breaker puzzle step-by-step: compare `Prefix/Mask` (LPM always first!), then `Intra-Area O` > `Inter-Area O IA` > `Type-1 External (E1 vs N1)` > `Type-2 External (E2 vs N2)`, showing how `E2` uses internal cost to ASBR/FA ONLY on identical seed metrics—and why `E1` is best practice for dual-ASBR WAN exits.',
        'Preconditions: Standardize `auto-cost reference-bandwidth` (`100000` or `1000000`) across every OSPF device at day zero, enforce identical `no compatible rfc1583` compliance across mixed IOS/IOS-XE/NX-OS/FRR routers, and mandate `metric-type 1` + `set tag` on every redistribution route-map.',
        'Platform Limits: `auto-cost reference-bandwidth` values on IOS-XE run up to `4,294,967` Mbps (~4.29 Tbps), and individual OSPF interface costs cap at `65535` (16-bit integer). If you pick `1 Tbps` (`1000000`), a legacy `10 Mbps` serial link saturates cleanly at `65535` rather than wrapping.',
        'Operational Risk Warning: Changing `auto-cost reference-bandwidth` on only Core switches while leaving Distribution/Access switches at default `100` creates immediate asymmetric paths where Core routes via 25G (`cost 40`) while Access routes via 1G (`cost 1`), potentially bypassing stateful security appliances or saturating slow backup links.',
        'Deterministic Rollback: Document pre-change `show ip ospf | include Reference|RFC|compatible` and `show ip route` baselines before altering reference bandwidth or external metric types; revert `auto-cost reference-bandwidth <old>` or `redistribute ... metric-type 2` uniformly across all changed devices in reverse edge-to-core order.'
      ],
      cliConfigs: [
        {
          title: 'Uniform 1 Tbps Reference Bandwidth, RFC 2328 Compliance & Tagged E1 Redistribution',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. Standardize Reference Bandwidth & RFC 2328 Mode Everywhere ===
router ospf 100
 router-id 10.255.0.1
 auto-cost reference-bandwidth 1000000
 no compatible rfc1583
!
! === 2. Always Use E1 + Route Tagging on Dual-ASBR External Exits ===
ip prefix-list PL_DC_STATIC seq 10 permit 172.31.0.0/16 le 24
!
route-map RM_STATIC_TO_OSPF permit 10
 match ip address prefix-list PL_DC_STATIC
 set metric-type type-1
 set metric 50
 set tag 65100
!
router ospf 100
 redistribute static subnets route-map RM_STATIC_TO_OSPF`
        },
        {
          title: 'Inspecting Reference Bandwidth, RFC 1583 Flag & E1/E2 Route Selection + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip ospf 100 | include Reference|compatible|Metric
show ip ospf rib 172.31.10.0
show ip route 172.31.10.0
show ip ospf database external 172.31.10.0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-CORE-01# show ip ospf 100 | include Reference|compatible
!  Reference bandwidth unit is 1000000 mbps
!  RFC 1583 compatibility is disabled
!
! C9500-CORE-01# show ip route 172.31.10.0
! Routing entry for 172.31.10.0/24
!   Known via "ospf 100", distance 110, metric 60, type extern 1
!   Last update from 10.254.0.1 on TwentyFiveGigE1/0/1, 00:08:41 ago
!   Routing Descriptor Blocks:
!   * 10.254.0.1, from 10.255.0.11, via TwentyFiveGigE1/0/1
!       Route metric is 60, traffic share count is 1
!       Route tag 65100`
        }
      ],
      expected:
        'Simulated evidence: `show ip ospf 100` verifies uniform `Reference bandwidth unit is 1000000 mbps` and `RFC 1583 compatibility is disabled`, and `show ip route 172.31.10.0` shows `type extern 1` with combined metric `60` (`50` seed + `10` for 100G internal path) tagged `65100` via nearest `ASBR 10.255.0.11`.',
      comparisonTable: {
        title: 'OSPF Path Selection Rules & Metric Traps',
        headers: ['Comparison Scenario', 'Winning Route', 'Why It Wins', 'Common Operational Trap'],
        rows: [
          ['`O` (cost 5000) vs `O IA` (cost 10)', '`O` (Intra-Area)', 'Intra-area unconditionally outranks inter-area', 'Assuming lower cost forces `O IA` over `O`'],
          ['`O IA` (cost 2000) vs `E1` (cost 20)', '`O IA` (Inter-Area)', 'Inter-area unconditionally outranks external', 'MPLS backdoor `O` beating MPLS `O IA`!'],
          ['`E1` (total cost 500) vs `E2` (cost 20)', '`E1` (External Type 1)', '`E1` always beats `E2` regardless of metric', 'One ASBR injecting `E1` hijacks all `E2` ASBR traffic'],
          ['`E2` (20, fwd 100) vs `E2` (10, fwd 5000)', '`E2` (seed 10)', 'Lowest `E2` external metric wins blindly', 'Traffic crosses slow WAN just for lower `E2` seed'],
          ['`N1` (total cost 450) vs `E2` (seed 5)', '`N1` (Type-1 External)', 'Type-1 (`E1`/`N1`) ALWAYS beats Type-2 (`E2`/`N2`)', 'Incorrectly ranking `E2 > N1`'],
          ['`N1 (P=1)` vs `E1` (equal cost 60)', '`N1` (Type-7, P-bit=1)', 'RFC 3101 Sec 2.5 prefers `Type-7 P=1 > Type-5 > Type-7 P=0` on exact ties', 'Assuming Type-5 beats Type-7 as in legacy RFC 1587']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After adding a 25G direct fiber link between Campus Buildings A and B alongside an existing 1G backup link, `show ip route` installs BOTH links as equal-cost ECMP (`1G + 25G`) causing packet loss',
          causes: [
            '`auto-cost reference-bandwidth` was left at default `100` Mbps—making both `1G` (`100/1000 -> 1`) and `25G` (`100/25000 -> 1`) compute OSPF cost `1`.'
          ],
          resolution: [
            'Deploy `auto-cost reference-bandwidth 1000000` (`1 Tbps`) uniformly across EVERY router in the OSPF domain (`25G = 40`, `1G = 1000`) so the 25G path becomes strictly preferred.'
          ]
        },
        {
          symptom:
            'Campus traffic to cloud/partner prefix `198.18.0.0/16` routes all the way across a congested transatlantic WAN to the secondary datacenter even though the local DC router advertises it cleanly',
          causes: [
            'Secondary DC injected `198.18.0.0/16` with `metric-type 1` (`E1`) or lower `E2` seed (`metric 1` from `redistribute bgp`) while local DC injected default `E2` (`metric 20`).',
            'Because `E1` beats `E2` unconditionally and `E2 1` beats `E2 20` regardless of internal WAN latency, local users detour across the ocean.'
          ],
          resolution: [
            'Inspect `show ip ospf database external 198.18.0.0` for conflicting `Metric Type` (`1` vs `2`) and `Metric` values across both ASBR `Advertising Router` entries.',
            'Standardize both DCs to `metric-type type-1` with identical seed metric (`50`) so internal OSPF WAN cost deterministically steers each region to its closest DC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If `ASBR-1` redistributes `10.90.0.0/16` as `E1` (`seed 50`, internal path cost `1000`) while `ASBR-2` redistributes the identical `/16` as `E2` (`seed 20`, internal path cost `1`), which path installs in the RIB?',
          a: '`ASBR-1` (`E1`, total metric `1050`) installs unconditionally. Under RFC 2328, Type-1 External (`E1`) routes are ALWAYS preferred over Type-2 External (`E2`) routes regardless of numeric metric comparison (`1050` vs `20`).',
          difficulty: 'Senior'
        },
        {
          q: 'Under what exact scenario does RFC 3101 reverse legacy RFC 1587 tie-breaking when comparing an NSSA `Type-7` route against a `Type-5` route, and why does `no compatible rfc1583` also matter?',
          a: 'When eligible Type-7 (`N1`/`N2`) and Type-5 (`E1`/`E2`) routes share the exact same Type-1/Type-2 preference tier, equal external seed metric, AND equal internal forward cost to their ASBR/Forwarding Address (`FA`), **RFC 3101 Sec 2.5(6)(e)** breaks the tie as **`Type-7 (P-bit=1) > Type-5 > Type-7 (P-bit=0) > highest Advertising Router RID`**—so an exact-tie `N1`/`N2` with `P-bit=1` beats `E1`/`E2` (reversing legacy **RFC 1587**, which always preferred Type-5 over Type-7!). Note also that routes with an unreachable non-zero `FA` or unreachable `ASBR` are disqualified first, and different prefix lengths never compete in OSPF (`LPM` wins forwarding). Separately, `no compatible rfc1583` (`RFC 2328 Sec 16.4.1`) prefers non-backbone intra-area ASBR paths over Area 0/inter-area paths before cost, preventing dual-ABR inter-area loops.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does leaving `redistribute bgp 65100 subnets` at its default OSPF seed metric frequently ambush engineers compared to `redistribute static subnets`?',
          a: 'In Cisco IOS-XE, `redistribute static` or `eigrp` defaults to `E2` seed metric `20`, whereas `redistribute bgp` defaults to `E2` seed metric `1`! If a BGP exit injects prefixes at `E2 1` while another router injects static/connected backups at `E2 20`, the BGP path wins globally across the entire OSPF domain regardless of internal cost.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if you raise `auto-cost reference-bandwidth` to `1000000` (`1 Tbps`) on a dual-core Catalyst 9500 pair while leaving 20 Catalyst 9300 routed access stacks at default `100`?',
          a: 'The `C9500` cores advertise transit link costs of `10` (`100G`) / `40` (`25G`) / `100` (`10G`), while the `C9300` stacks still advertise `1` for both `25G` and `1G` uplinks. Because each router computes its own outbound Type-1 link cost independently, forward paths from Core to Access follow Core costs while return paths follow Access costs—causing severe asymmetric forwarding and broken ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Verify RFC 2328 Path Hierarchy, Reference Bandwidth Tuning & E1 vs E2 Failover',
        objectives: [
          'Prove `O > O IA > E1 > E2` precedence regardless of artificial metric inflation.',
          'Eliminate `1G + 25G` false ECMP using uniform `auto-cost reference-bandwidth 1000000`.'
        ],
        steps: [
          'Observe default `cost = 1` on both a `1G` and `10G` OSPF link (`show ip ospf interface`), then deploy `auto-cost reference-bandwidth 1000000` across all lab routers and confirm `10G = 100` vs `1G = 1000`.',
          'Inject `172.31.10.0/24` as `E2 metric 10` on a distant ASBR and as `E1 metric 500` on a local ASBR; verify `show ip route 172.31.10.0` strictly selects the `E1` path.',
          'Reconfigure both ASBRs to uniform `E1` (`metric 50`) with route tags (`65100`) and confirm optimal local-ASBR routing + seamless failover.'
        ]
      },
      references: [
        {
          label: 'IETF RFC 2328 — OSPF Version 2',
          url: 'https://www.rfc-editor.org/info/rfc2328/'
        },
        {
          label: 'IETF RFC 3101 — The OSPF Not-So-Stubby Area (NSSA) Option',
          url: 'https://www.rfc-editor.org/info/rfc3101/'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — Shortest Path First & External Preferences',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-short-path-0.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 12. rt-ospf-abr-summarization-fa
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospf-abr-summarization-fa',
      title: 'ABR Inter-Area (area range), ASBR External Summarization (summary-address) & Suboptimal Routing',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design fault-tolerant ABR (`area range`) and ASBR (`summary-address`) aggregation with automatic `Null0` loop guards, avoid the `distribute-list` LSA-flooding misconception, and prevent asymmetric blackholes across dual ABRs.',
      tags: [
        'OSPF Summarization',
        'area range',
        'summary-address',
        'Null0 Discard',
        'distribute-list',
        'ABR',
        'ASBR',
        'IOS-XE 17.15'
      ],
      overview:
        'Without disciplined route summarization at area boundaries and external redistribution borders, every transient user VLAN flap inside a remote building forces full Type-3 or Type-5 flooding and SPF recalculation across the entire enterprise core. Unlike distance-vector protocols that summarize arbitrarily on any interface, OSPF permits summarization ONLY at two strict architectural boundaries: on ABRs summarizing intra-area routes leaving an area (`area <id> range`), and on ASBRs (or NSSA Type-7/5 translator ABRs) summarizing external routes (`summary-address`). Equally critical is understanding why IOS-XE auto-installs a `Null0` discard route alongside every summary, why `distribute-list` never filters OSPF LSAs from flooding downstream, and how summarizing partitioned `/24` pools behind dual ABRs triggers 50% silent blackholes.',
      keyConcepts: [
        {
          term: 'ABR Inter-Area Summarization (`area <src-area> range <net> <mask>`)',
          detail:
            'Configured ONLY on ABRs facing the source area (`src-area`)—never on interior routers or on the receiving area! As long as at least one intra-area (`Type-1`/`Type-2`) subnet inside the range remains up in `src-area`, the ABR originates ONE aggregated Type-3 Summary LSA into Area 0 (suppressing all component `/24` LSAs), inheriting the *highest* (worst) component metric by default under RFC 2328.'
        },
        {
          term: 'ASBR External Summarization (`summary-address <net> <mask>`) & NSSA Translation',
          detail:
            'Configured ONLY on the ASBR injecting Type-5/Type-7 external routes (`summary-address 172.24.0.0 255.255.248.0`), or on the elected NSSA ABR translating Type-7 into Type-5 LSAs (`summary-address` suppresses translated Type 5s into Area 0). Adding `not-advertise` suppresses an internal or external block completely (`area range ... not-advertise` / `summary-address ... not-advertise`).'
        },
        {
          term: 'Automatic `Null0` Discard Route Loop Prevention',
          detail:
            'Whenever an ABR or ASBR advertises a summary (`10.20.0.0/16`), IOS-XE automatically installs `O 10.20.0.0/16 is a summary, Null0` (`AD 110`, configurable via `discard-route internal`/`external`). If a packet arrives for an unallocated subnet `10.20.99.5` inside that `/16`, `Null0` drops it immediately instead of bouncing the packet back toward a default route (`0.0.0.0/0`) in a TTL-exhaustion loop!'
        },
        {
          term: 'Why `distribute-list` in OSPF Filters ONLY the Local RIB (Not LSA Flooding!)',
          detail:
            'Because link-state routing demands identical intra-area LSDBs on every router in an area, applying `distribute-list PL_BLOCK in` on an OSPF router prevents ONLY *that router* from installing the prefix in its local RIB—the LSA STILL floods unchanged to downstream peers! Downstream routers then calculate shortest path *through* this router, creating an instant silent blackhole! Real LSA filtering uses `area <id> filter-list prefix <name> in/out` on ABRs or `ip ospf database-filter all out` on interfaces.'
        },
        {
          term: 'Dual-ABR Asymmetric Partition Blackhole Trap',
          detail:
            'If `ABR-1` and `ABR-2` both summarize `10.20.0.0/16` from `Area 20` into `Area 0`, and an intra-area fiber cut inside `Area 20` isolates `10.20.5.0/24` behind `ABR-1` ONLY (unreachable from `ABR-2`), `ABR-2` STILL advertises `10.20.0.0/16` into `Area 0` because `10.20.1.0/24` is still up! Traffic landing on `ABR-2` destined for `10.20.5.0/24` hits `ABR-2`\'s summary `Null0` route and drops silently unless an intra-area Area 20 link connects `ABR-1 <-> ABR-2`!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Clearly separate the three OSPF filtering scopes for interviewers: (1) Intra-area LSA filtering is impossible (`distribute-list` filters RIB only and creates blackholes!), (2) Inter-area ABR Type-3 filtering uses `area <id> range ... not-advertise` or `area <id> filter-list prefix`, and (3) External filtering uses ASBR `redistribute route-map` or `summary-address ... not-advertise`.',
        'Preconditions: Ensure contiguous IP block allocation per OSPF area (`10.20.0.0/16` strictly assigned to `Area 20`), maintain a direct intra-area link between redundant ABRs (`ABR-1 <-> ABR-2` in Area 20) so no area partition forces `Null0` drops, and leave `discard-route internal`/`external` enabled.',
        'Platform Limits: Catalyst 9300/9500/8300 process summarization in `iosd` control plane; `area range` summarizes ONLY intra-area routes (`Type 1/2`), NEVER inter-area Type-3 routes received via Area 0! Likewise, `summary-address` on an ABR that is NOT the ASBR (except NSSA Type-7/5 translator) has zero effect on incoming Type-5 LSAs.',
        'Operational Risk Warning: Applying `distribute-list in` on a mid-path OSPF transit router to "hide" a route creates an immediate silent blackhole whenever neighbors route through it, and deploying `no discard-route` to remove the `Null0` summary triggers ping-pong `0.0.0.0/0` loops against core routers during unallocated IP scans.',
        'Deterministic Rollback: Remove `no area <id> range <net> <mask>` or `no summary-address <net> <mask>` cleanly; individual component Type-3/Type-5 LSAs re-flood across the OSPF domain within seconds without bouncing any neighbor adjacencies.'
      ],
      cliConfigs: [
        {
          title: 'ABR Inter-Area Range, Prefix Filter-List & ASBR Summary-Address Template',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. ABR Aggregation & Inter-Area Type-3 Filtering ===
ip prefix-list PL_AREA20_OUT seq 10 deny 10.20.254.0/24
ip prefix-list PL_AREA20_OUT seq 20 permit 0.0.0.0/0 le 32
!
router ospf 100
 ! Aggregate contiguous Area 20 subnets into a single Type-3 LSA into Area 0
 area 20 range 10.20.0.0 255.255.0.0
 ! Suppress internal transit /31 block cleanly without blackholing via Null0
 area 20 range 10.254.20.0 255.255.255.0 not-advertise
 ! Filter specific Type-3 LSA leakage across Area 20 ABR boundary
 area 20 filter-list prefix PL_AREA20_OUT out
!
! === 2. ASBR External Summarization (Type-5 / NSSA Type-7/5 Translator) ===
router ospf 100
 summary-address 172.24.0.0 255.255.248.0 tag 65240
 discard-route internal
 discard-route external`
        },
        {
          title: 'Verifying Summary LSAs, Null0 Discard Guard & Missing Component Checks',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip route 10.20.0.0
show ip route 172.24.0.0
show ip ospf database summary 10.20.0.0
show ip ospf 100 | section Ranges|Summary
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-ABR-01# show ip route 10.20.0.0
! Routing entry for 10.20.0.0/16, 1 known subnets
!   Attached (1 connections)
!   Variably subnetted with 2 masks
! O        10.20.0.0/16 is a summary, 04:12:08, Null0
!
! C9500-ABR-01# show ip ospf 100 | section Ranges
!   Area 20
!     Area has no authentication
!     Area ranges are
!       10.20.0.0/16 Passive(0) Active(1) advertise cost 10`
        }
      ],
      expected:
        'Simulated evidence: `show ip route 10.20.0.0` confirms the automatically installed `Null0` summary discard guard (`O 10.20.0.0/16 is a summary, Null0`) alongside `Area ranges are 10.20.0.0/16 Active(1) advertise cost 10`, preventing component `/24` churn from reaching Area 0.',
      comparisonTable: {
        title: 'OSPF Summarization & Filtering Mechanisms Compared',
        headers: ['Command', 'Where Applied', 'LSA Types Affected', 'Creates `Null0` Route?', 'Blocks LSA Flooding?'],
        rows: [
          ['`area <id> range <net> <mask>`', 'ABR (on source area)', 'Type 1/2 -> summarized Type 3', 'Yes (`discard-route internal`)', 'Yes (suppresses specifics into Area 0)'],
          ['`summary-address <net> <mask>`', 'ASBR (or NSSA Translator ABR)', 'Type 5 / translated Type 5', 'Yes (`discard-route external`)', 'Yes (suppresses specific Type 5s)'],
          ['`area <id> filter-list prefix`', 'ABR (Type-3 boundary)', 'Type 3 Summary LSAs only', 'No', 'Yes (stops Type-3 generation at ABR)'],
          ['`distribute-list <acl> in`', 'Any OSPF router', 'None (Local RIB only!)', 'No', 'NO! LSAs still flood downstream (blackhole risk!)'],
          ['`ip ospf database-filter all out`', 'Specific OSPF interface', 'All outbound LSAs on link', 'No', 'Yes (blocks flooding out that single link)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After configuring `area 0 range 10.20.0.0 255.255.0.0` on an Area 20 ABR, `Area 0` core routers continue receiving all 32 individual `/24` Type-3 LSAs',
          causes: [
            'The `range` statement was applied under `area 0` (the receiving area) instead of `area 20` (the originating source area where Type-1/2 prefixes live).'
          ],
          resolution: [
            'Move the command from `area 0 range ...` to `area 20 range 10.20.0.0 255.255.0.0`, verify `show ip ospf | section Ranges` shows `Active(1)`, and verify Area 0 LSDB compresses to one Type-3 LSA.'
          ]
        },
        {
          symptom:
            'A core user trying to reach `10.20.5.50` gets `Destination Host Unreachable` right at `ABR-2` even though `10.20.5.0/24` is up and reachable behind `ABR-1`',
          causes: [
            'An internal Area 20 link between `ABR-1` and `ABR-2` failed, partitioning `10.20.5.0/24` behind `ABR-1` only.',
            'Because `ABR-2` still sees `10.20.1.0/24`, it keeps advertising `10.20.0.0/16` into Area 0 with an automatic `Null0` discard route—dropping `10.20.5.50` traffic arriving via `ABR-2`!'
          ],
          resolution: [
            'Verify `show ip route 10.20.5.0` on `ABR-2` (missing specific `/24`, matching only `10.20.0.0/16 -> Null0`).',
            'Restore the direct intra-area link between `ABR-1` and `ABR-2` inside Area 20 (or withdraw the `/16` summary on the partitioned ABR).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does applying `distribute-list 10 in` under `router ospf 100` to block a sensitive subnet frequently cause a silent network blackhole instead of simply hiding the route?',
          a: 'OSPF requires every router in an area to hold an identical LSDB so Dijkstra builds a loop-free graph. `distribute-list in` blocks ONLY local RIB insertion on that router while still flooding the unchanged LSA downstream; downstream neighbors still compute shortest paths through that router and forward packets into a blackhole.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is an intra-area direct link inside Area 20 between dual redundant ABRs (`ABR-1 <-> ABR-2`) mandatory whenever you deploy `area 20 range 10.20.0.0 255.255.0.0`?',
          a: 'If Area 20 partitions so `10.20.5.0/24` exists behind `ABR-1` while `10.20.1.0/24` exists behind `ABR-2`, *both* ABRs still advertise `10.20.0.0/16` into Area 0 and install local `Null0` summary discard routes. Half the core traffic destined for `10.20.5.0/24` hits `ABR-2`, matches `Null0`, and drops! A direct Area 20 link lets `ABR-2` learn `10.20.5.0/24` intra-area via `ABR-1`.',
          difficulty: 'Principal'
        },
        {
          q: 'Under RFC 2328, how does an ABR calculate the advertised Type-3 metric for `area 20 range 10.20.0.0 255.255.0.0` when `10.20.1.0/24` has cost `10` and `10.20.2.0/24` has cost `100`—and what happens when `10.20.2.0/24` flaps?',
          a: 'Under RFC 2328 (default in IOS-XE, unlike legacy RFC 1583 minimum cost), the summary LSA adopts the **highest** (worst) metric among active component routes (`100`). Whenever `10.20.2.0/24` goes down, the summary LSA metric updates to `10`, triggering a Type-3 metric update unless you lock a fixed summary cost (`area 20 range ... cost 100`).',
          difficulty: 'Principal'
        },
        {
          q: 'If an engineer configures `summary-address 172.24.0.0 255.255.248.0` on an Area 0 core ABR to compress Type-5 LSAs originated by a distant ASBR, why does nothing summarize?',
          a: 'Because Type-5 External LSAs flood domain-wide with the original ASBR\'s Advertising Router unchanged. `summary-address` works ONLY on the originating ASBR itself—or on the elected NSSA Type-7-to-Type-5 translator ABR where Type 7 is converted into Type 5.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure ABR/ASBR Summarization & Observe Dual-ABR Partition Null0 Drop',
        objectives: [
          'Aggregate Area 20 subnets via `area 20 range` and external subnets via `summary-address`, inspecting `Null0` discard routes.',
          'Simulate a dual-ABR Area 20 partition to observe `Null0` drop behavior and recover via an inter-ABR Area 20 link.'
        ],
        steps: [
          'Create four `/24` loopbacks (`10.20.1.0/24`–`10.20.4.0/24`) in `Area 20` behind `ABR-1` and `ABR-2`, then add `area 20 range 10.20.0.0 255.255.0.0` on both ABRs and verify `Area 0` sees one Type-3 LSA.',
          'Check `show ip route 10.20.0.0` on `ABR-1` to confirm `Null0` summary route installation.',
          'Break the internal link inside `Area 20` so `10.20.4.0/24` isolates behind `ABR-1` ONLY; trace from `Area 0` via `ABR-2` to observe `ABR-2` dropping `10.20.4.x` via `Null0`, then restore the `ABR-1 <-> ABR-2` Area 20 link.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring OSPF (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — Distribute-List & Prefix-List Filtering in OSPF',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-distribute-prefix-list.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — Forwarding Address Suppression in Translated Type-5 LSAs',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-for-add-supp.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 13. rt-ospf-sham-virtual-link-transit
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospf-sham-virtual-link-transit',
      title: 'Virtual Links, Sham-Links Over MPLS L3VPN & Avoiding Backdoor IGP Shortcut Loops',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Heal discontiguous Area 0 topologies with Virtual Links (`DNA` LSAs, Area 0 auth inheritance, `capability transit`) and defeat MPLS L3VPN backdoor OSPF hijacks using Sham-Links, `/32` BGP-only PE loopbacks, and strict DN-bit loop rules.',
      tags: [
        'OSPF Virtual Link',
        'Sham-Link',
        'MPLS L3VPN',
        'Superbackbone',
        'Backdoor Link',
        'DN-Bit',
        'Domain-ID',
        'IOS-XE 17.15'
      ],
      overview:
        'Two specialized OSPF tunnel constructs repeatedly appear in complex enterprise acquisitions and carrier MPLS WAN migrations: Virtual Links (`area <transit> virtual-link <rid>`) and MPLS L3VPN Sham-Links (`area <id> sham-link <src> <dst>`). A Virtual Link stitches an isolated non-backbone area or partitioned Area 0 across a *Standard* transit area using unnumbered Area 0 adjacencies and `DoNotAge` (`DNA`) LSAs—carrying hidden traps around transit area restrictions (never Stub/NSSA!) and Area 0 authentication inheritance. Conversely, when two enterprise sites run OSPF over a carrier MPLS L3VPN ("superbackbone"), PE routers advertise site routes across the MPLS core as Inter-Area (`O IA`) Type-3 LSAs—causing ANY slow legacy Metro-E or DMVPN backdoor link carrying Intra-Area (`O`) LSAs to hijack 100% of production traffic! Deploying an OSPF Sham-Link elevates the MPLS backbone to Intra-Area (`O`) equality while preventing PE-CE redistribution loops.',
      keyConcepts: [
        {
          term: 'OSPF Virtual Link Rules, `DNA` LSAs & Area 0 Auth Inheritance',
          detail:
            'Configured between two ABRs sharing a *Standard* non-backbone transit area (`area 10 virtual-link <peer-rid>`—stub and NSSA transit areas are strictly forbidden!). The virtual link belongs logically to `Area 0`, suppresses Hello flooding via `DoNotAge` (`DNA`) LSAs, and critically inherits **Area 0** authentication (`area 0 authentication key-chain ...`)—so adding `area 0` authentication silently breaks unauthenticated virtual links!'
        },
        {
          term: '`capability transit` & Suboptimal Non-Backbone Forwarding',
          detail:
            'Enabled by default in IOS-XE, `capability transit` lets an ABR hosting a virtual link calculate shorter forwarding paths directly through the transit area (`Area 10`) instead of taking a longer hairpin via `Area 0`—verify whether traffic shifts across transit routers unexpectedly when deploying virtual links.'
        },
        {
          term: 'MPLS L3VPN OSPF Superbackbone (`O IA` / `O E2`) & Domain-ID Semantics',
          detail:
            'When PEs run `router ospf <pid> vrf <name>` and redistribute into MP-BGP VPNv4 (`RFC 4577`), BGP carries OSPF route type, metric, and `Domain-ID` in extended communities. If receiving PE\'s `Domain-ID` matches originating PE\'s `Domain-ID`, routes enter the remote site as Type-3 `O IA` (Inter-Area); if `Domain-ID` mismatches (e.g., mismatched OSPF process IDs without explicit `domain-id`), routes downgrade to Type-5 `O E2`!'
        },
        {
          term: 'Why Slow Backdoor Links Hijack MPLS L3VPN Traffic & How Sham-Links Fix It',
          detail:
            'Because the MPLS superbackbone emits Type-3 `O IA` routes across the WAN while an encrypted backup or local fiber backdoor inside Area 0 emits Intra-Area `O` routes, OSPF\'s `O > O IA` preference unconditionally sends ALL traffic over the slow backdoor regardless of cost! Configuring an MPLS **Sham-Link** (`area 0 sham-link <PE1-lo> <PE2-lo> cost 10`) forms a logical intra-area `O` adjacency across MP-BGP so MPLS (`O cost 10`) cleanly beats the backdoor (`O cost 5000`).'
        },
        {
          term: 'Sham-Link `/32` Loopback Isolation & `DN-bit` / `VPN Route Tag` Loop Guards',
          detail:
            'CRITICAL SHAM-LINK RULE: The `/32` VRF loopbacks used as Sham-Link endpoints (`PE1-lo`, `PE2-lo`) MUST be advertised ONLY via MP-BGP VPNv4—NEVER advertised into the PE-CE OSPF process! Otherwise the Sham-Link resolves through OSPF instead of MPLS and collapses (`%OSPF-4-SHAM_LINK_DOWN`). Meanwhile, PE routers stamp the `DN-bit` (Type 3/5/7) and `VPN Route Tag` (`0xD000 + BGP_AS`) so dual-homed CEs never loop redistributed MPLS routes back into another PE.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Clearly distinguish when each construct applies: Virtual Links are a *tactical temporary bridge* across an enterprise IGP transit area during M&A or backbone fiber cuts (never a permanent design, because transit area instability breaks Area 0), whereas Sham-Links are a *standard carrier/enterprise MPLS L3VPN pattern* strictly needed whenever a secondary intra-area backdoor exists alongside MPLS PE-CE OSPF.',
        'Preconditions: For Virtual Links, confirm transit area is Standard (not Stub/NSSA), match `area 0` authentication on both ABRs, and target the peer\'s fixed `Router-ID` (never an interface IP!). For Sham-Links, provision dedicated `/32` PE VRF loopbacks redistributed solely into MP-BGP VPNv4, verify identical `domain-id` across PEs, and confirm PE-to-PE reachability for those `/32`s in `show bgp vpnv4 unicast vrf <VRF>`.',
        'Platform Limits: Virtual Links and Sham-Links operate in `iosd` control plane; on Catalyst 9500/8300/ASR1000 MPLS PE platforms, `sham-link` requires VRF/MPLS L3VPN licensing (`Network Advantage` / `DNA Advantage` + MPLS support—note Catalyst 9200/9300 Essentials does NOT support MPLS L3VPN PEs!).',
        'Operational Risk Warning: Advertising the Sham-Link `/32` endpoint loopback into the PE-CE OSPF process causes the Sham-Link to route recursively through CE backdoor OSPF instead of MPLS, flapping continuously and destabilizing enterprise WAN convergence. Similarly, configuring `capability vrf-lite` on an MPLS PE disables `DN-bit` loop checking and causes immediate mutual redistribution loops!',
        'Deterministic Rollback: Remove `no area <id> sham-link <src> <dst>` or `no area <id> virtual-link <rid>` cleanly without touching physical BGP/MPLS underlay sessions; adjust backdoor OSPF interface cost higher (`ip ospf cost 65000`) or isolate backdoor links into a separate area/BGP policy if reverting Sham-Links.'
      ],
      cliConfigs: [
        {
          title: 'PE MPLS L3VPN OSPF Sham-Link & Tactical Virtual Link Reference Config',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8500 / ASR1000 / Catalyst 9500 PE)',
          code: `! === 1. Dedicated VRF Loopback for Sham-Link (BGP VPNv4 ONLY—Never in OSPF!) ===
interface Loopback100
 vrf forwarding CORP
 ip address 10.255.100.1 255.255.255.255
!
router bgp 65000
 address-family ipv4 vrf CORP
  network 10.255.100.1 mask 255.255.255.255
  redistribute ospf 100 match internal external 1 external 2
!
! === 2. PE-CE OSPF VRF Instance with Sham-Link & Matching Domain-ID ===
router ospf 100 vrf CORP
 router-id 10.255.100.1
 domain-id 0.0.0.100
 redistribute bgp 65000 subnets
 area 0 sham-link 10.255.100.1 10.255.100.2 cost 10
!
! === 3. Tactical Virtual Link Across Standard Transit Area 10 (Inherit Area 0 Auth) ===
! router ospf 10
!  area 0 authentication message-digest
!  area 10 virtual-link 10.255.0.2`
        },
        {
          title: 'Verifying Sham-Link Up/DNA State, Domain-ID & Backdoor Cost Selection',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip ospf sham-links
show ip ospf virtual-links
show ip ospf 100 neighbor vrf CORP
show ip ospf 100 database router vrf CORP | include Link|Metric|DoNotAge
show bgp vpnv4 unicast vrf CORP 10.255.100.2
!
! === Simulated IOS-XE CLI Output (offline model) ===
! PE-01# show ip ospf sham-links
! Sham Link OSPF_SL0 to address 10.255.100.2 is up
! Area 0 source address 10.255.100.1
!   Run as demand circuit
!   DoNotAge LSA allowed. Cost of using 10 indicates up.
!   Transmit Delay is 1 sec, State POINT_TO_POINT,
!   Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
!
! PE-01# show ip ospf 100 neighbor vrf CORP
! Neighbor ID     Pri   State           Dead Time   Address         Interface
! 10.255.100.2      0   FULL/  -           -        10.255.100.2    OSPF_SL0`
        }
      ],
      expected:
        'Simulated evidence: `show ip ospf sham-links` verifies `OSPF_SL0 to address 10.255.100.2 is up` in `Area 0` with `Cost 10` and `DoNotAge LSA allowed`, while `show ip ospf 100 neighbor vrf CORP` shows `FULL/ -` across `OSPF_SL0` (`Dead Time -`), allowing MPLS intra-area `O` paths to outrank high-cost backdoor links.',
      comparisonTable: {
        title: 'OSPF Virtual Link vs MPLS L3VPN Sham-Link Comparison',
        headers: ['Architectural Attribute', 'OSPF Virtual Link', 'MPLS L3VPN Sham-Link'],
        rows: [
          ['Primary Problem Solved', 'Connects discontiguous Area 0 across standard area', 'Stops slow backdoor (`O`) beating MPLS (`O IA`)'],
          ['Underlying Transport', 'OSPF transit area (`Area X`, non-Stub/NSSA)', 'MPLS L3VPN MP-BGP VPNv4 core between PEs'],
          ['Endpoint Addressing', 'Peer ABR `Router-ID` (`area X virtual-link <rid>`)', 'PE VRF `/32` loopbacks (`BGP-only`, never in OSPF!)'],
          ['LSA Aging / Flooding', '`Demand Circuit` (`DoNotAge` LSAs suppressed)', '`Demand Circuit` (`DoNotAge` LSAs over `OSPF_SL*`)'],
          ['Top Failure Mode', 'Transit area set to Stub/NSSA or missing Area 0 auth', 'Advertising `/32` Sham-Link loopbacks into PE-CE OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After configuring `area 0 sham-link 10.255.100.1 10.255.100.2` on both MPLS PEs, `OSPF_SL0` flaps endlessly every few seconds or stays stuck in `DOWN`/`INIT`',
          causes: [
            'The `/32` loopback subnet `10.255.100.1/32` was accidentally matched by an OSPF `network` statement inside `router ospf 100 vrf CORP`—causing the Sham-Link endpoints to resolve via CE OSPF instead of MP-BGP MPLS!',
            'Or MP-BGP VPNv4 lacks routes for `10.255.100.2/32` (missing `network` statement or RT import/export).'
          ],
          resolution: [
            'Run `show ip route vrf CORP 10.255.100.2` on `PE-01` and ensure it reads `Known via "bgp 65000"`, NEVER `Known via "ospf 100"`.',
            'Remove the Sham-Link `/32` from OSPF `network` statements (`passive-interface` is NOT enough—it must NOT be advertised into OSPF at all!) and advertise it solely inside `router bgp` `address-family ipv4 vrf CORP`.'
          ]
        },
        {
          symptom:
            'An OSPF Virtual Link (`area 10 virtual-link 10.255.0.2`) fails to come up even though both ABRs reach `FULL` across Area 10',
          causes: [
            'Area 10 was configured as `stub` or `nssa` (Virtual Links cannot traverse Stub or NSSA areas), OR `area 0 authentication message-digest` / `key-chain` is enabled on Area 0 while omitted on the Virtual Link.'
          ],
          resolution: [
            'Verify Area 10 is a standard area (`show ip ospf | section Area 10`), verify the `virtual-link` targets the exact `Router-ID` (not interface IP), and configure matching `area 10 virtual-link <rid> authentication ...` matching Area 0\'s auth policy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does adding a slow 50 Mbps encrypted Metro-E backdoor link between two MPLS-connected branches immediately divert 100% of traffic away from a 10 Gbps MPLS L3VPN PE-CE OSPF WAN?',
          a: 'By default (`RFC 4577`), MPLS PEs convert site OSPF routes across the MP-BGP superbackbone into Type-3 Inter-Area (`O IA`) LSAs. If the 50 Mbps backdoor link connects both sites inside `Area 0`, it propagates Intra-Area (`O`) LSAs—and because `O` always beats `O IA` regardless of bandwidth or cost, every branch router unconditionally shifts onto the 50 Mbps backdoor!',
          difficulty: 'Principal'
        },
        {
          q: 'Why must a Sham-Link `/32` loopback (`10.255.100.1/32`) NEVER be advertised by a `network` statement into the PE-CE OSPF process?',
          a: 'A Sham-Link tunnels OSPF Hellos across the MPLS LSPs using the PE VRF `/32` loopbacks learned solely via MP-BGP VPNv4. If OSPF (`AD 110`) also advertises `10.255.100.2/32` across the customer backdoor, OSPF (`AD 110`) beats iBGP (`AD 200`) in the VRF RIB—causing the Sham-Link to route through the CE backdoor it was supposed to override and collapsing into an oscillation loop.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if `PE-1` runs `router ospf 10 vrf CORP` and `PE-2` runs `router ospf 20 vrf CORP` without configuring an explicit `domain-id` on either PE?',
          a: 'When no explicit `domain-id` is set, IOS-XE encodes the local OSPF process ID (`0.0.0.10` vs `0.0.0.20`) into the BGP `OSPF Domain ID` extended community. Because the Domain-IDs mismatch, `PE-2` treats `PE-1`\'s internal site routes as foreign external routes and injects them as Type-5 `O E2` LSAs instead of Type-3 `O IA` LSAs!',
          difficulty: 'Senior'
        },
        {
          q: 'If you enable `area 0 authentication key-chain KC_CORE` across an OSPF backbone while keeping `Area 10` unauthenticated, why does a previously working `area 10 virtual-link` drop immediately?',
          a: 'Logically, an OSPF Virtual Link is an unnumbered point-to-point tunnel belonging to **Area 0**, NOT the transit area (`Area 10`). Therefore, it inherits `Area 0`\'s authentication mandate (`RFC 2328`) and drops adjacency until you configure matching `area 10 virtual-link <rid> authentication key-chain KC_CORE` on both ABRs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce MPLS L3VPN Backdoor Hijack & Remediate with OSPF Sham-Link',
        objectives: [
          'Demonstrate `O` backdoor traffic hijacking over MPLS `O IA` superbackbone routes.',
          'Configure BGP-only `/32` loopbacks and verify `OSPF_SL0` `FULL` intra-area MPLS preference.'
        ],
        steps: [
          'Connect `CE-1` and `CE-2` via `PE-1`/`PE-2` MPLS L3VPN (`ospf 100 vrf CORP`) AND via a direct `CE-1 <-> CE-2` Area 0 backdoor link (`ip ospf cost 5000`); observe `CE-1` preferring the high-cost backdoor (`O`) over MPLS (`O IA`).',
          'Create `Loopback100` in VRF `CORP` on `PE-1` and `PE-2`, advertise them ONLY in `router bgp` `address-family ipv4 vrf CORP`, and verify `show ip route vrf CORP` learns the peer loopback via `bgp`.',
          'Add `area 0 sham-link <lo-1> <lo-2> cost 10` on both PEs, verify `show ip ospf sham-links` shows `up`, and confirm `CE-1` cleanly shifts traffic back onto MPLS (`O cost < backdoor`).'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — OSPF Sham-Link Support for MPLS VPN',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-sham-link-0.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — VRF-Lite PE-CE OSPF Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-vrf-lite-pe-ce.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring VRF-Lite (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_vrf_lite.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 14. rt-ospf-timers-spf-ti-lfa
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospf-timers-spf-ti-lfa',
      title: 'OSPF Fast Convergence: LSA/SPF Throttling, Incremental SPF, Prefix-Suppression & IP-FRR/LFA',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer sub-second OSPF convergence safely without CPU storms: combine hardware BFD + carrier-delay, sub-second `timers throttle spf/lsa`, `ispf`, `prefix-suppression`, and <50ms precomputed CEF IP-FRR/LFA/TI-LFA repair paths.',
      tags: [
        'OSPF Fast Convergence',
        'SPF Throttling',
        'LSA Pacing',
        'Incremental SPF',
        'Prefix-Suppression',
        'IP-FRR',
        'LFA / TI-LFA',
        'IOS-XE 17.15'
      ],
      overview:
        'Out-of-the-box OSPFv2 takes 40 seconds to notice a silent optical failure, waits 5 seconds before running Dijkstra (`spf-delay`), and overwrites every RIB/FIB entry sequentially—creating unacceptable multi-second blackholes for real-time voice, financial trading, and ERP workflows. Yet aggressively lowering Hello/Dead timers (`ip ospf dead-interval minimal`) inside `iosd` CPU routinely collapses large cores during control-plane bursts or ISSU upgrades! Modern sub-second IOS-XE convergence splits the problem cleanly across four hardware-accelerated layers: (1) sub-second failure detection via hardware-offloaded **BFD** + asymmetric `carrier-delay`, (2) millisecond initial LSA/SPF exponential throttling (`50/200/5000 ms`), (3) **Incremental SPF** (`ispf`) + **`prefix-suppression`** shrinking LSDB graph size, and (4) pre-installed **IP-FRR / LFA / Remote-LFA / TI-LFA** backup paths switching CEF adjacencies in `<50 ms` *before* control-plane SPF finishes.',
      keyConcepts: [
        {
          term: 'Hardware BFD (`100ms x 3`) vs CPU-Bound `dead-interval minimal`',
          detail:
            'Legacy OSPF `ip ospf dead-interval minimal hello-multiplier 4` sends 250ms Hellos processed inside `iosd` CPU—one CoPP policer hit or CPU spike drops neighbors unnecessarily. Hardware-offloaded BFD (`bfd interval 100 min_rx 100 multiplier 3`) executes keepalives in UADP/QFP silicon independently of control-plane load, achieving deterministic 300ms detection cleanly.'
        },
        {
          term: 'Exponential LSA & SPF Throttling (`timers throttle spf` / `lsa`) & Arrival Pacing',
          detail:
            'Default `timers throttle spf 5000 10000 10000` stalls 5 full seconds before first SPF! Tuning `timers throttle spf 50 200 5000` and `timers throttle lsa all 50 200 5000` triggers first SPF/LSA in `50 ms` for isolated faults while backing off exponentially (`200ms -> 400ms ... -> 5000ms`) during flapping storms. Keep `timers lsa arrival` (`<= 80ms`) <= half the peer\'s `lsa-hold` (`200ms`) so valid updates are never dropped!'
        },
        {
          term: 'Incremental SPF (`ispf`) & `prefix-suppression` Optimization',
          detail:
            '`ispf` recalculates ONLY the affected subtree of the Shortest Path Tree when a stub leaf prefix changes (avoiding full Dijkstra across 500+ nodes), while `prefix-suppression` omits `/30`/`/31` transit interface prefixes from Type-1/Type-2 LSAs—shrinking FIB size and SPF runtime dramatically (exclude management interfaces or non-zero Forwarding Address links if needed!).'
        },
        {
          term: 'Precomputed `<50 ms` Data-Plane Protection: LFA vs Remote-LFA vs TI-LFA',
          detail:
            'Wait-free `fast-reroute per-prefix enable` precomputes a Loop-Free Alternate (`LFA`) backup next-hop in CEF (`RFC 5286` inequality: `Dist(N, D) < Dist(N, S) + Dist(S, D)`). Standard LFA fails in symmetric square rings where the neighbor\'s shortest path loops back through $S$; **Remote-LFA (`RFC 7490`)** tunnels via targeted LDP to a `PQ` node, while **TI-LFA** over Segment Routing provides 100% topological post-convergence coverage across any graph!'
        },
        {
          term: 'Transient Micro-Loop Avoidance (`microloop avoidance`)',
          detail:
            'When LFA is unavailable (or during link-up restoration), neighboring routers updating their FIBs asynchronously can bounce packets briefly in a 10–100 ms micro-loop. `microloop avoidance` (`rib-update-delay` or SR-based micro-loop avoidance) sequences FIB updates cleanly until peers converge.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace the 4-component convergence budget (`T_total = T_detect + T_flood + T_spf + T_fib`) and contrast reactive SPF (`~250–500 ms` end-to-end with BFD + `50ms` SPF) against proactive **IP-FRR / LFA** (`<50 ms` CEF pointer flip upon physical link/BFD down without waiting for LSA flooding or SPF!). Always add the honest engineering truth: LFA coverage depends strictly on topology symmetry—if a node sits in a square ring without Remote-LFA or TI-LFA, standard LFA drops to 0% for affected destinations.',
        'Preconditions: Standardize `timers throttle spf`, `timers throttle lsa all`, and `timers lsa arrival` uniformly across every OSPF router in the area (`arrival <= 0.5 * hold`), pair `carrier-delay msec 0` down / `2000` up on optical interfaces with BFD `dampening`, and run `show ip ospf fast-reroute` baseline checks to measure actual per-prefix LFA repair coverage before promising `<50 ms` SLAs.',
        'Platform Limits: Standard IP-FRR (`fast-reroute per-prefix`) on Catalyst 9500/8300 requires Network Advantage (`IOS-XE`) and consumes extra CEF repair-path memory entries (`~2x` protected prefixes). Note `prefix-suppression` should NOT suppress loopbacks (ignored automatically) or links carrying an ASBR\'s non-zero `Forwarding Address` (`ip ospf prefix-suppression disable` per interface where needed!).',
        'Operational Risk Warning: Setting `timers lsa arrival` *higher* than a peer\'s `timers throttle lsa` minimum hold time causes the local router to silently ignore rapid successive LSAs during legitimate multi-hop failovers—stalling convergence for `max-wait` seconds! Also, omitting `carrier-delay` up-debounce (`2000ms`) on flapping SFPs causes BFD/OSPF churn storms.',
        'Deterministic Rollback: Remove `no fast-reroute per-prefix ...`, revert `no timers throttle spf` / `no timers throttle lsa all` back to defaults cleanly without bouncing adjacencies, and disable `no prefix-suppression` immediately if traceroute visibility of transit `/31` hops or Forwarding Address reachability breaks.'
      ],
      cliConfigs: [
        {
          title: 'Sub-Second OSPF Convergence: BFD, Throttling, iSPF, Prefix-Suppression & IP-FRR/LFA',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. Interface Optical Debounce & Hardware BFD ===
interface TwentyFiveGigE1/0/1
 carrier-delay down msec 0
 carrier-delay up msec 2000
 ip ospf network point-to-point
 bfd interval 100 min_rx 100 multiplier 3
!
! === 2. Sub-Second OSPF Throttling, iSPF, Prefix-Suppression & LFA IP-FRR ===
ip prefix-list PL_HIGH_PRIO_LOOPBACKS seq 10 permit 10.255.0.0/16 le 32
!
router ospf 100
 router-id 10.255.0.1
 auto-cost reference-bandwidth 1000000
 ispf
 prefix-suppression
 bfd all-interfaces
 timers throttle spf 50 200 5000
 timers throttle lsa all 50 200 5000
 timers lsa arrival 80
 ! Precompute <50ms backup CEF paths preferring loopbacks & diverse linecards
 fast-reroute per-prefix enable area 0 prefix-priority high
 fast-reroute per-prefix tie-break srlg-disjoint index 10
 fast-reroute per-prefix tie-break linecard-disjoint index 20
 prefix-priority high route-map RM_FRR_PRIO
!
route-map RM_FRR_PRIO permit 10
 match ip address prefix-list PL_HIGH_PRIO_LOOPBACKS`
        },
        {
          title: 'Verifying LFA Backup Paths in CEF, SPF Timing & Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip ospf fast-reroute
show ip route 10.255.0.50
show ip cef 10.255.0.50 detail
show ip ospf statistics spf
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-CORE-01# show ip route 10.255.0.50
! Routing entry for 10.255.0.50/32
!   Known via "ospf 100", distance 110, metric 20, type intra area
!   Routing Descriptor Blocks:
!   * 10.254.0.1, from 10.255.0.50, via TwentyFiveGigE1/0/1
!       Route metric is 20, traffic share count is 1
!       Repair Path: 10.254.0.9, via TwentyFiveGigE1/0/2
!
! C9500-CORE-01# show ip cef 10.255.0.50 detail
! 10.255.0.50/32, epoch 3, flags [rib defined all labels]
!   nexthop 10.254.0.1 TwentyFiveGigE1/0/1
!     repair: attached-nexthop 10.254.0.9 TwentyFiveGigE1/0/2`
        }
      ],
      expected:
        'Simulated evidence: `show ip route 10.255.0.50` and `show ip cef 10.255.0.50 detail` both confirm the precomputed hardware `Repair Path: 10.254.0.9, via TwentyFiveGigE1/0/2` installed right alongside primary `TwentyFiveGigE1/0/1`, enabling `<50 ms` CEF switchover on link/BFD loss prior to SPF execution.',
      comparisonTable: {
        title: 'OSPF Fast Convergence & IP-FRR Protection Matrix',
        headers: ['Feature / Mechanism', 'Convergence Role', 'Typical Recovery Time', 'Key Limitation / Prerequisite'],
        rows: [
          ['Hardware BFD (`100ms x 3`)', 'Sub-second failure detection', '~300 ms detection', 'Requires BFD support on both peers; watch NSF C-bit'],
          ['`timers throttle spf 50 200 5000`', 'Eliminates 5s initial SPF wait', '~50–250 ms full control convergence', 'Keep `arrival <= 0.5 * lsa-hold` on every neighbor'],
          ['`ispf` + `prefix-suppression`', 'Shrinks LSDB & partial SPT runs', 'Reduces SPF CPU 30–70%', 'Exclude links holding non-zero Forwarding Addresses'],
          ['Per-Prefix LFA (`RFC 5286`)', 'Pre-installed CEF backup path', '<50 ms data-plane switchover', 'Topologically fails on symmetric square rings (~60–80% coverage)'],
          ['TI-LFA (Segment Routing)', 'Post-convergence SR repair list', '<50 ms across 100% topologies', 'Requires Segment Routing (`SR-MPLS`/`SRv6`) enabled']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After enabling `fast-reroute per-prefix enable area 0`, `show ip route 10.255.0.50` shows ZERO `Repair Path` on a 4-switch square ring core (`SW1-SW2-SW3-SW4`)',
          causes: [
            'In a symmetric square ring where all links share equal cost `10`, `SW1`\'s alternate neighbor `SW4` reaches `SW3` at equal cost (`20`) via `SW1` itself—violating the strict RFC 5286 LFA loop-free inequality (`Dist(N,D) < Dist(N,S) + Dist(S,D)` fails or ties toward `S`!).'
          ],
          resolution: [
            'Verify per-prefix coverage via `show ip ospf fast-reroute`.',
            'Add a diagonal/triangle cross-link in the core (turning squares into triangles), adjust asymmetric costs carefully if dual-homed, or deploy MPLS Remote-LFA / Segment Routing TI-LFA for 100% ring coverage.'
          ]
        },
        {
          symptom:
            'During rapid link tests, downstream OSPF routers delay learning a topology update by 5 seconds even though `timers throttle lsa all 50 200 5000` is configured on the originator',
          causes: [
            'The receiving neighbor still runs default `timers lsa arrival 1000` (`1000 ms`), which exceeds the originator\'s `200 ms` hold timer and causes the receiver to drop the second LSA arrival as "too early" until the originator\'s backoff expires.'
          ],
          resolution: [
            'Configure `timers lsa arrival 80` (`<= 0.5 * hold`) uniformly across ALL OSPF routers alongside `timers throttle lsa all 50 200 5000`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `timers lsa arrival` set to `1000 ms` while peers run `timers throttle lsa all 50 200 5000` cause mysterious 5-second convergence stalls during multi-event failovers?',
          a: 'When a peer generates LSA #1 at `0 ms` and LSA #2 (`hold=200 ms`) at `200 ms`, a receiver enforcing `arrival = 1000 ms` discards LSA #2 because it arrived inside the `1000 ms` arrival guard window—forcing the sender to wait out exponential retransmission backoffs up to `5000 ms`. Always set `arrival <= 0.5 * hold` (`<= 80 ms`).',
          difficulty: 'Principal'
        },
        {
          q: 'How does `prefix-suppression` speed up OSPF convergence, and what two operational things break if you apply it blindly without exclusions?',
          a: '`prefix-suppression` removes `/30`/`/31` transit interface IP prefixes from Type-1 and Type-2 LSAs, shrinking LSDB and FIB size so SPF runs faster. Blindly suppressing transit links breaks: (1) direct reachability to intermediate transit interface IPs if NMS monitoring or source-pinned `traceroute` targets rely on them, and (2) external Type-5/Type-7 routes whose non-zero `Forwarding Address` resides on that suppressed interface!',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cisco recommend hardware-offloaded BFD + `carrier-delay down msec 0` over tuning `ip ospf dead-interval minimal hello-multiplier 4` in dense enterprise cores?',
          a: 'OSPF fast hellos (`250 ms`) are processed in the router\'s `iosd` control-plane CPU and share CoPP queues; a transient CPU spike or BGP table scan drops hellos and causes cascading false neighbor flaps. Hardware BFD executes millisecond keepalives in UADP/QFP ASICs independently of control-plane CPU load.',
          difficulty: 'Senior'
        },
        {
          q: 'What exact diagnostic evidence proves IP-FRR (`LFA`) is actively protecting a prefix in the data plane before a failure ever occurs?',
          a: '`show ip route <prefix>` explicitly prints `Repair Path: <backup-nh>, via <backup-if>` beneath the primary Descriptor Block, and `show ip cef <prefix> detail` confirms `repair: attached-nexthop <backup-nh> <backup-if>` is programmed directly into the CEF FIB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Tune OSPF Sub-Second Convergence & Validate Precomputed LFA Repair Paths in CEF',
        objectives: [
          'Configure synchronized `timers throttle spf/lsa` + `arrival`, `ispf`, `prefix-suppression`, and `fast-reroute`.',
          'Inspect `show ip route` and `show ip cef detail` to verify pre-installed LFA repair paths across a triangle core.'
        ],
        steps: [
          'Build a 3-router triangle (`R1-R2-R3`) with `Loopback0` prefixes and enable `timers throttle spf 50 200 5000`, `timers throttle lsa all 50 200 5000`, `timers lsa arrival 80`, `ispf`, and `prefix-suppression`.',
          'Observe `/31` transit prefixes disappear from `show ip route` on remote routers while loopbacks stay reachable.',
          'Enable `fast-reroute per-prefix enable area 0` on `R1` and confirm `show ip cef <R3-lo0> detail` displays `repair: attached-nexthop` via `R2`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — OSPFv2 Loop-Free Alternate IP Fast Reroute (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospfv2_loop_free_alternate_ip_fast_reroute.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — OSPF LSA & SPF Throttling',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-lsa-throt-0.html'
        },
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — OSPF Incremental SPF',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-incre-spf-0.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 15. rt-ospfv3-address-families-sec
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospfv3-address-families-sec',
      title: 'OSPFv3 Address-Families (IPv4 + IPv6 Single Protocol) & IPsec vs Auth-Trailer Authentication',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Consolidate dual-stack IPv4 and IPv6 routing into unified RFC 5838 `router ospfv3` Address-Families, master Type-8/Type-9 LSA PRC separation and `FE80::` link-local requirements, and deploy RFC 7166 Auth-Trailer over legacy IPsec SPIs.',
      tags: [
        'OSPFv3',
        'RFC 5340',
        'RFC 5838',
        'Address Families',
        'Auth Trailer',
        'RFC 7166',
        'IPv6 Link-Local',
        'IOS-XE 17.15'
      ],
      overview:
        'Legacy dual-stack networks operate two completely independent routing engines side by side—`router ospf` for IPv4 and `ipv6 router ospf` for IPv6—doubling operational troubleshooting, authentication keys, and timer maintenance. `RFC 5838` OSPFv3 Address Families (`router ospfv3 <pid>`) unify both IPv4 and IPv6 topology management under one protocol engine while preserving strictly isolated per-AF LSDBs (`instance-id 64` for IPv4, `0` for IPv6) and per-AF RIBs. Architecturally, OSPFv3 also decouples pure topology (`Type 1/2`) from IP prefixes (`Type 8 Link LSA` + `Type 9 Intra-Area-Prefix LSA`), enabling fast Partial Route Calculation (`PRC`) on leaf subnet updates, and modernizes security via `RFC 7166` Cryptographic Authentication Trailers (`key chain` HMAC-SHA-256) in place of cumbersome static IPsec SPI keys.',
      keyConcepts: [
        {
          term: 'Traditional `ipv6 router ospf` (`RFC 5340`) vs `router ospfv3` AF (`RFC 5838`)',
          detail:
            'Legacy `ipv6 router ospf <pid>` carries IPv6 ONLY. Unified `router ospfv3 <pid>` defines `address-family ipv4 unicast` and `address-family ipv6 unicast` (plus VRF variants), binding interfaces via `ospfv3 <pid> ipv4 area <id>` and `ospfv3 <pid> ipv6 area <id>`. Separate protocol `instance-id` values (`0` = IPv6, `64` = IPv4) ride the same OSPFv3 packet format while maintaining independent LSDBs.'
        },
        {
          term: 'Mandatory IPv6 Link-Local (`FE80::`) Even for IPv4-Only AF Links',
          detail:
            'ALL OSPFv3 packets—even inside `address-family ipv4 unicast`—encapsulate over IPv6 (`FE80::` link-local source, `FF02::5` / `FF02::6` multicast)! Consequently, `ipv6 enable` (or an explicit IPv6 address generating `FE80::`) is **strictly mandatory** on every OSPFv3 IPv4-AF interface, and CoPP/ACLs must allow IPv6 multicast `FF02::5`/`FF02::6`.'
        },
        {
          term: 'OSPFv3 Type-8 (`Link`) & Type-9 (`Intra-Area-Prefix`) LSAs & Fast PRC',
          detail:
            'OSPFv3 removes all IP prefixes from `Type 1` Router and `Type 2` Network LSAs, making them pure Router-ID graph maps. Interface IPv6 link-local addresses + attached subnet prefixes move into `Type 8` (Link-local scope, includes IPv4-mapped `Link-LSA` next-hop info for IPv4 AF) and `Type 9` (Intra-Area scope), so adding a loopback triggers lightweight **PRC** rather than full SPF.'
        },
        {
          term: 'OSPFv3 Authentication: IPsec (`RFC 4552`) vs Cryptographic Auth-Trailer (`RFC 7166`)',
          detail:
            'OSPFv3 stripped the OSPFv2 auth header out of the common header. Historically, `RFC 4552` relied on manual IPsec AH/ESP Security Parameter Indexes (`SPI`), which complicated multi-vendor key rollover and Virtual Links. Modern IOS-XE 17.15 recommends **Authentication Trailer (`RFC 7166`)**: `ospfv3 authentication key-chain <name>` using HMAC-SHA-256 appended after the OSPFv3 payload for hitless key rotation.'
        },
        {
          term: 'OSPFv3 `router-id` & IPv4 Next-Hop Resolution via `Link-LSA`',
          detail:
            'Even in pure IPv6 networks, OSPFv3 retains a 32-bit `router-id` (`10.255.0.1`). For `address-family ipv4 unicast`, the interface carries an IPv4 address (`ip address`) AND `ipv6 enable`: OSPFv3 encodes the router\'s IPv4 interface IP inside its `Type 8 Link-LSA` so IPv4 neighbors resolve valid IPv4 next-hops into the IPv4 RIB/FIB!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Highlight the three major leaps from OSPFv2 to OSPFv3 Address-Families: (1) pure graph separation (`Type 1/2` topology vs `Type 8/9` prefixes -> `PRC` instead of full SPF on edge subnet churn), (2) unified dual-stack engine (`RFC 5838`) still using IPv6 `FE80::` link-locals for IPv4 AF transport, and (3) `RFC 7166` Authentication Trailer with `key chain` HMAC-SHA-256 replacing rigid IPsec SPI management.',
        'Preconditions: Enable `ipv6 unicast-routing` globally, ensure `ipv6 enable` runs on every OSPFv3 interface (including IPv4-only AF transit links), verify explicit 32-bit `router-id` under `router ospfv3`, and confirm multi-vendor peer support (`IOS-XE`, `NX-OS`, `Junos`, `EOS`, `FRR`) for `RFC 7166` Auth-Trailer before retiring IPsec SPIs.',
        'Platform Limits: Do NOT run `ipv6 router ospf <pid>` and `router ospfv3 <pid>` (`address-family ipv6`) on the same interface concurrently without distinct instance IDs. Catalyst 9300 Network Essentials carries similar dual-stack route limits (~1,000 total OSPF routes) while Catalyst 9500/8300 support full-scale `ospfv3` AFs, BFD (`ospfv3 bfd`), NSR, and `max-metric router-lsa`.',
        'Operational Risk Warning: Removing `ipv6 enable` from an interface configured for `ospfv3 10 ipv4 area 0` (because an engineer thinks "this link only routes IPv4!") kills OSPFv3 transport immediately and tears down the IPv4 adjacency! Likewise, mixing `RFC 4552` IPsec auth on one peer against `RFC 7166` Auth-Trailer on the other drops packets silently.',
        'Deterministic Rollback: Keep pre-migration `router ospf` / `ipv6 router ospf` stanzas ready during brownfield migration to `router ospfv3`; run dual-process shadow validation with higher AD during parallel staging, or revert the interface `ospfv3 <pid> ipv4/ipv6 area` bindings cleanly to restore legacy OSPFv2/v3 separation.'
      ],
      cliConfigs: [
        {
          title: 'Unified RFC 5838 OSPFv3 Dual-Stack (IPv4 + IPv6) with RFC 7166 Auth-Trailer & BFD',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `ipv6 unicast-routing
!
key chain KC_OSPFV3_SHA256
 key 1
  key-string 7 <REDACTED_V3_KEY>
  cryptographic-algorithm hmac-sha-256
  accept-lifetime 00:00:00 Jan 1 2026 infinite
  send-lifetime 00:00:00 Jan 1 2026 infinite
!
interface TwentyFiveGigE1/0/5
 description DUAL-STACK-OSPFV3-P2P
 no switchport
 ip address 10.254.20.0 255.255.255.254
 ! CRITICAL: ipv6 enable required even for IPv4 AF transport over FE80::!
 ipv6 enable
 ipv6 address 2001:DB8:254:20::0/127
 ospfv3 network point-to-point
 ospfv3 authentication key-chain KC_OSPFV3_SHA256
 ospfv3 10 ipv4 area 0
 ospfv3 10 ipv6 area 0
 bfd interval 100 min_rx 100 multiplier 3
!
router ospfv3 10
 router-id 10.255.0.1
 auto-cost reference-bandwidth 1000000
 !
 address-family ipv4 unicast
  passive-interface default
  no passive-interface TwentyFiveGigE1/0/5
  bfd all-interfaces
 exit-address-family
 !
 address-family ipv6 unicast
  passive-interface default
  no passive-interface TwentyFiveGigE1/0/5
  bfd all-interfaces
 exit-address-family`
        },
        {
          title: 'OSPFv3 AF Neighbors, Type-8/Type-9 LSAs & Auth-Trailer Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ospfv3 neighbor
show ospfv3 interface TwentyFiveGigE1/0/5
show ospfv3 database link
show ospfv3 database prefix
show ip route ospfv3
show ipv6 route ospf
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-CORE-01# show ospfv3 neighbor
!           OSPFv3 10 address-family ipv4 (router-id 10.255.0.1)
! Neighbor ID     Pri   State           Dead Time   Interface ID    Interface
! 10.255.0.2        0   FULL/  -        00:00:35    14              Twe1/0/5
!
!           OSPFv3 10 address-family ipv6 (router-id 10.255.0.1)
! Neighbor ID     Pri   State           Dead Time   Interface ID    Interface
! 10.255.0.2        0   FULL/  -        00:00:35    14              Twe1/0/5
!
! C9500-CORE-01# show ospfv3 interface TwentyFiveGigE1/0/5 | include Link|Auth|Instance
!   Link-local address FE80::72EA:1AFF:FE11:1, Interface ID 14
!   Area 0, Process ID 10, Instance ID 64, Router ID 10.255.0.1
!   HMAC-SHA-256 authentication enabled via key chain KC_OSPFV3_SHA256 (Auth-Trailer)`
        }
      ],
      expected:
        'Simulated evidence: `show ospfv3 neighbor` displays independent `FULL/ -` adjacencies for both `address-family ipv4` (`Instance ID 64`) and `address-family ipv6` (`Instance ID 0`) over link-local `FE80::72EA:1AFF:FE11:1`, authenticated via `HMAC-SHA-256` Auth-Trailer (`KC_OSPFV3_SHA256`).',
      comparisonTable: {
        title: 'OSPFv2 vs Traditional OSPFv3 (RFC 5340) vs Unified OSPFv3 AF (RFC 5838)',
        headers: ['Feature', 'OSPFv2 (RFC 2328)', 'OSPFv3 Legacy (`ipv6 router ospf`)', 'OSPFv3 AF (`router ospfv3` RFC 5838)'],
        rows: [
          ['Supported Address Families', 'IPv4 Unicast only', 'IPv6 Unicast only', 'IPv4 Unicast + IPv6 Unicast (per-AF LSDBs)'],
          ['Transport Encapsulation', 'IPv4 (`224.0.0.5/.6`)', 'IPv6 Link-Local (`FE80::`, `FF02::5/.6`)', 'IPv6 Link-Local (`FE80::`, `FF02::5/.6`) for BOTH AFs!'],
          ['Leaf Subnet Change Impact', 'Full intra-area SPF run', 'Partial Route Calculation (`Type 9` PRC)', 'Partial Route Calculation (`Type 9` PRC)'],
          ['Authentication Method', 'Cleartext / MD5 / SHA-256 `key chain`', 'IPsec AH/ESP (`RFC 4552`) or Auth-Trailer', 'RFC 7166 Auth-Trailer (`key chain` HMAC-SHA-256)'],
          ['Instance ID Separation', 'Different process IDs only', 'Interface `instance` ID (`0` default)', '`0` (IPv6 AF) vs `64` (IPv4 AF) natively']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After configuring `ospfv3 10 ipv4 area 0` on an IPv4-only routed trunk (`ip address 10.254.20.0/31`), `show ospfv3 neighbor` stays completely empty with zero Hellos sent',
          causes: [
            '`ipv6 enable` (or an IPv6 address) was omitted on the interface, leaving the link with NO `FE80::` link-local address for OSPFv3 IPv4-AF transport.',
            'Or `ipv6 unicast-routing` is missing globally.'
          ],
          resolution: [
            'Enable `ipv6 unicast-routing` globally and configure `ipv6 enable` on every interface running `ospfv3 <pid> ipv4 area <id>`.',
            'Verify `show ipv6 interface brief <if>` displays an active `FE80::` link-local address and confirm `show ospfv3 interface` transitions `UP`.'
          ]
        },
        {
          symptom:
            'Cisco `C9500` running `ospfv3 authentication key-chain` (RFC 7166 Auth-Trailer) fails to peer with a peer router configured with `ospfv3 authentication ipsec spi` (RFC 4552)',
          causes: [
            'RFC 7166 Authentication Trailer appends a cryptographic trailer to OSPFv3 packets while setting the `AT-bit` in LLS/OSPFv3 headers, which is incompatible on the wire with RFC 4552 IPsec ESP/AH encapsulation.'
          ],
          resolution: [
            'Standardize both peers on **RFC 7166 Authentication Trailer** (`ospfv3 authentication key-chain ...`) with matching `hmac-sha-256` keys and `key-id`s (supported across modern IOS-XE, NX-OS, Junos, EOS, and FRR).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does `router ospfv3` keep IPv4 and IPv6 routing topologies completely independent when both run under one `ospfv3 10` process on the same interface?',
          a: 'Under RFC 5838, OSPFv3 assigns distinct `Instance ID` values inside the packet header (`Instance ID 64` for IPv4 unicast, `0` for IPv6 unicast) and builds completely separate LSDBs, SPF trees, and RIB entries per address-family—so disabling IPv6 AF on one transit link never disrupts IPv4 AF routing on that link.',
          difficulty: 'Senior'
        },
        {
          q: 'How does an OSPFv3 router running `address-family ipv4 unicast` discover its neighbor\'s IPv4 next-hop address if OSPFv3 Hellos travel purely over IPv6 `FE80::`?',
          a: 'Each OSPFv3 router encodes its interface\'s IPv4 address inside its `Type 8 Link-LSA` (with IPv4 address-family encoding). Receiving neighbors extract that IPv4 next-hop from the peer\'s `Type 8 Link-LSA` rather than from the outer IPv6 `FE80::` packet header, populating valid IPv4 CEF adjacencies.',
          difficulty: 'Principal'
        },
        {
          q: 'Why have enterprise architects largely migrated away from RFC 4552 IPsec SPIs to RFC 7166 Cryptographic Authentication Trailer for OSPFv3?',
          a: 'RFC 4552 requires configuring manual static IPsec Security Associations (`SPI`, hex keys) per interface or area, lacks smooth multi-vendor key rollover, and complicates Virtual Links and hardware CoPP offloads. RFC 7166 Auth-Trailer uses standard `key chain` HMAC-SHA-256 with overlapping lifetimes for zero-downtime key rotation.',
          difficulty: 'Senior'
        },
        {
          q: 'What breaks inside an OSPFv3 deployment if a perimeter/CoPP ACL blocks `FF02::5` / `FF02::6` multicast while allowing all global unicast IPv4 and IPv6 subnets?',
          a: 'Both OSPFv3 IPv6 and IPv4 address-families transmit Hellos and flooded updates using link-local multicast (`FF02::5` AllSPFRouters, `FF02::6` AllDRouters) sourced from `FE80::/10` (`IPv6 Next Header 89`). Dropping `FF02::5`/`FF02::6` or `FE80::/10` tears down BOTH IPv6 and IPv4 OSPF adjacencies instantaneously.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Deploy Unified RFC 5838 OSPFv3 Dual-Stack with Auth-Trailer & Verify IPv4 Next-Hops',
        objectives: [
          'Run IPv4 and IPv6 routing inside a single `router ospfv3 10` process using `FE80::` link-local transport.',
          'Configure `RFC 7166` HMAC-SHA-256 Auth-Trailer and inspect `Instance ID 64` vs `0` in `show ospfv3`.'
        ],
        steps: [
          'Enable `ipv6 unicast-routing`, assign IPv4 `/31` + `ipv6 enable` on `R1 <-> R2`, and verify IPv4-only AF adjacency fails if `ipv6 enable` is removed.',
          'Bind `ospfv3 10 ipv4 area 0` and `ospfv3 10 ipv6 area 0` plus `key chain` HMAC-SHA-256 auth on both routers.',
          'Verify `show ospfv3 neighbor`, inspect `show ospfv3 database link` (`Type-8`) for the IPv4 next-hop, and validate ping reachability for both IPv4 and IPv6 loopbacks.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17.x IP Routing Configuration Guide — OSPFv3 Address-Family Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-afsupport-v3.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring OSPFv3 Authentication Trailer (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospfv3_authentication_trailer.html'
        },
        {
          label: 'IETF RFC 5340 — OSPF for IPv6',
          url: 'https://www.rfc-editor.org/info/rfc5340/'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 16. rt-ospf-scale-vrf-troubleshooting
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    routingCat,
    ospfSub,
    {
      id: 'rt-ospf-scale-vrf-troubleshooting',
      title: 'OSPF Scaling Limits, Sham/Domain-ID Loops, LSDB Churn Containment & Multi-Area Triage Playbook',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect high-scale multi-VRF OSPF deployments safely—defeating the VRF-Lite `DN-bit` blackhole via `capability vrf-lite` (while protecting MPLS PEs!), bounding LSDB churn, sizing NSR vs NSF/SSO, and executing a 6-step Principal triage playbook.',
      tags: [
        'OSPF Scaling',
        'VRF-Lite',
        'DN-Bit',
        'capability vrf-lite',
        'NSR vs NSF',
        'LSDB Churn',
        'Triage Playbook',
        'IOS-XE 17.15'
      ],
      overview:
        'As enterprise OSPF networks expand across dozens of VRF-Lite segments, hundreds of access stacks, and multi-site MPLS/SD-WAN borders, minor protocol defaults turn into systemic failure multipliers. The single most notorious VRF-Lite OSPF trap occurs when engineers configure `router ospf 10 vrf CORP` across two Catalyst 9500 distribution switches without MPLS—neighbors reach `FULL` and `show ip ospf database` displays every Type-3/Type-5 LSA cleanly, yet **zero routes install in `show ip route vrf CORP`** because IOS-XE stamped the MPLS `DN-bit` (`Down Bit`) and `VPN Route Tag`, causing the peer VRF router to drop them as suspected MPLS loops unless `capability vrf-lite` is enabled! Beyond VRF-Lite loop rules, Principal engineers must balance `NSR` vs `NSF/SSO`, bound LSDB churn (`retransmission-limit`, `max-lsa`, `limit-adj-form`), and execute a rigorous 6-step LSDB-to-FIB triage playbook.',
      keyConcepts: [
        {
          term: 'The VRF-Lite `DN-bit` & `VPN Route Tag` Trap (`capability vrf-lite`)',
          detail:
            'Whenever IOS-XE runs OSPF inside a VRF (`router ospf 10 vrf CORP`), it assumes it is an MPLS L3VPN PE and automatically enables `Down Bit` (`DN-bit`) checking on Type-3/5/7 LSAs plus `VPN Route Tag` (`0xD000 + AS`) loop detection! On non-MPLS VRF-Lite campuses (`C9500`/`C9300` trunks), ANY Type-3/5/7 LSA generated by one VRF-Lite switch gets rejected by its peer VRF-Lite switch until **`capability vrf-lite`** is configured! Conversely, NEVER add `capability vrf-lite` on an actual MPLS PE router or mutual MP-BGP<->OSPF loops will erupt!'
        },
        {
          term: 'Area Scale Boundaries & Churn Containment (`max-lsa`, `retransmission-limit`)',
          detail:
            'Keep individual OSPF areas bounded (typically `<=50–100` routers and `<2,000–5,000` LSAs) with clean ABR summarization, `passive-interface default`, `ip ospf network point-to-point`, and `prefix-suppression`. Protect against broken/noisy adjacencies stalling flooding queues using `retransmission-limit <max>` (prevents one stuck neighbor from holding LSA retransmit lists forever) and `max-lsa` overload ceilings.'
        },
        {
          term: 'OSPF High Availability: `NSF/SSO` (`ietf`/`cisco`) vs `NSR` (Non-Stop Routing)',
          detail:
            '`NSF` (`nsf cisco` or `nsf ietf`, requiring `SSO` dual-RP/SVL) relies on *neighboring helper routers* temporarily retaining stale forwarding paths while the restarting router rebuilds OSPF (vulnerable if BFD isn\'t hardware-independent!). `NSR` (`nsr` under `router ospf` on dual-RP `C9400`/`C9600`/`ASR1K` and `C9500 SVL`) synchronizes OSPF adjacencies and LSDB state natively to the standby RP with zero helper dependency, at higher RP memory/CPU sync cost.'
        },
        {
          term: 'Protecting OSPF Control Plane (`Router-ID` Stability & CoPP `routing-control`)',
          detail:
            'Never let OSPF auto-pick a physical/SVI IP as `router-id`—if that interface flaps, every LSA originated by that router ages out and triggers full network SPF! Hardcode `router-id` (or per-VRF unique `router-id`) to a never-down `Loopback`, and audit `show policy-map control-plane` (`system-cpp-police-routing-control`) on Catalyst 9000 so bursty multicast `224.0.0.5` floods aren\'t starved.'
        },
        {
          term: 'The 6-Step Principal OSPF Multi-Area Triage Playbook',
          detail:
            '1) Verify L1/MTU/CoPP & `show ip ospf neighbor` (FSM state); 2) Verify `show ip ospf interface` (area ID, network type, timers, auth, passive status); 3) Run `show ip ospf statistics error`; 4) Inspect `show ip ospf database` (`Adv Router`, `Seq`, `DN-bit`, `P-bit`, `Forward Address`); 5) Check `show ip ospf rib` (`local-rib`) vs `show ip route` (AD, `distribute-list`, `max-routes`); 6) Confirm `show ip cef` & UADP/QFP hardware sync.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Explain the VRF-Lite vs MPLS PE contract with surgical clarity: MPLS PE routers MUST inspect the `DN-bit` and `VPN Route Tag` (`no capability vrf-lite`, default) so dual-homed CE sites never reflect MP-BGP routes back into a second PE; pure VRF-Lite CE/campus switches lacking MP-BGP MUST configure `capability vrf-lite` inside each `router ospf <pid> vrf <name>` so Type-3/5/7 LSAs install cleanly.',
        'Preconditions: Inventory VRF roles (PE vs pure VRF-Lite CE) before deploying VRF OSPF, lock static unique `router-id` values per VRF OSPF process, verify `Network Advantage` licensing for multi-VRF OSPF (`C9300/C9500`), and establish baseline `show ip ospf database database-summary` counts per area.',
        'Platform Limits: Each VRF OSPF instance consumes separate `iosd` memory, Hello timers, and RIB/FIB resources—Cisco Catalyst 9300 supports up to 64–256 VRFs (platform/release dependent; Network Advantage required!) while Catalyst 9500/8300 scales to 1,000+ VRFs. Note also that IOS-XE limits total concurrent OSPF processes per chassis (typically 32 on smaller switches, up to hundreds on Cat8K/ASR1K) and `NSR` consumes additional standby RP CPU/IPC bandwidth during large LSDB churn.',
        'Operational Risk Warning: Configuring `capability vrf-lite` on an actual MPLS L3VPN PE router breaks `RFC 4577` loop prevention immediately—allowing dual-homed sites to re-advertise MPLS-learned Type-3/5 routes back into the alternate PE at `AD 110` vs `iBGP AD 200`, triggering a severe enterprise-wide routing loop! Conversely, forgetting `capability vrf-lite` on VRF-Lite campus cores causes 100% inter-area/external VRF blackholes.',
        'Deterministic Rollback: Toggle `no capability vrf-lite` or `capability vrf-lite` cleanly with `clear ip ospf <pid> process` (in maintenance window) if LSAs were flagged or rejected; revert `no nsr` back to `nsf ietf` if dual-RP IPC sync stalls during extreme scale bursts.'
      ],
      cliConfigs: [
        {
          title: 'VRF-Lite Campus OSPF Core (capability vrf-lite + NSR + Churn Guard)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 SVL / Catalyst 9600 / C8300)',
          code: `vrf definition CORP
 rd 65100:10
 address-family ipv4
 exit-address-family
!
! === VRF-Lite Campus Distribution / Core Switch (NO MPLS MP-BGP!) ===
router ospf 110 vrf CORP
 router-id 10.255.10.1
 ! MANDATORY on non-PE VRF-Lite switches so Type-3/5/7 DN-bit is ignored!
 capability vrf-lite
 !
 ! High Availability & Churn Containment
 nsr
 nsf ietf
 max-lsa 5000 75 warning-only
 auto-cost reference-bandwidth 1000000
 passive-interface default
 no passive-interface TenGigabitEthernet1/0/1.10
 prefix-suppression
 timers throttle spf 50 200 5000
 timers throttle lsa all 50 200 5000
 timers lsa arrival 80`
        },
        {
          title: '6-Step Multi-Area & VRF OSPF Triage Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip ospf 110 | include VRF|Capability|NSR|NSF|Router ID
show ip ospf 110 database database-summary
show ip ospf 110 database summary 10.40.0.0
show ip ospf 110 rib 10.40.0.0
show ip route vrf CORP 10.40.0.0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500-DIST-01# show ip ospf 110 database summary 10.40.0.0
!             OSPF Router with ID (10.255.10.1) (Process ID 110)
!                 Summary Net Link States (Area 0)
!   LS age: 124
!   Options: (No TOS-capability, DC, Downward)
!   LS Type: Summary Links(Network)
!   Link State ID: 10.40.0.0 (summary Network Number)
!   Advertising Router: 10.255.10.2
!   ! NOTE: 'Downward' = DN-bit set! Ignored in VRF RIB unless capability vrf-lite is on!
!
! C9500-DIST-01# show ip route vrf CORP 10.40.0.0
! % Network not in table`
        }
      ],
      expected:
        'Simulated evidence: `show ip ospf 110 database summary 10.40.0.0` exposes `Options: (No TOS-capability, DC, Downward)` (`DN-bit` set on the Type-3 LSA inside `VRF CORP`), explaining why `show ip route vrf CORP 10.40.0.0` reports `% Network not in table` until `capability vrf-lite` is added on the VRF-Lite core switch.',
      comparisonTable: {
        title: 'OSPF VRF Roles & High-Availability Mechanisms',
        headers: ['Feature / Mode', 'Correct Placement', 'Behavior / Impact', 'Fatal Misconfiguration'],
        rows: [
          ['`no capability vrf-lite` (Default)', 'MPLS L3VPN PE routers ONLY', 'Sets & checks `DN-bit` + VPN Tag to block PE-CE loops', 'Leaving disabled on non-PE VRF-Lite switches -> Type 3/5/7 dropped!'],
          ['`capability vrf-lite`', 'Campus/Branch VRF-Lite CE routers', 'Skips `DN-bit`/VPN-Tag checks so Type 3/5/7 install', 'Enabling on MPLS PE -> catastrophic BGP<->OSPF loop!'],
          ['`nsf ietf` / `nsf cisco`', 'Single/Dual-RP with helper peers', 'Peers hold routes during graceful RP restart', 'Pairing with non-C-bit BFD -> immediate adjacency teardown'],
          ['`nsr` (Non-Stop Routing)', 'Dual-RP (`C9400/C9600/ASR1K`) & `C9500 SVL`', 'Standby RP maintains live OSPF state with zero helper need', 'Oversubscribing RP CPU/IPC under massive LSDB churn'],
          ['`max-lsa` + `retransmit-limit`', 'Every enterprise OSPF router', 'Bounds memory leaks & isolates stuck retransmit peers', 'Hard `max-lsa` without warning dropping entire core']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Two VRF-Lite distribution switches (`router ospf 110 vrf CORP`) show `FULL` OSPF adjacency and see Type-3 and Type-5 LSAs in `show ip ospf database`, yet `show ip route vrf CORP` lacks every inter-area and external prefix',
          causes: [
            'Without `capability vrf-lite`, IOS-XE treats any VRF OSPF instance as an MPLS PE—discarding Type-3/5/7 LSAs whose `Options` carry `Downward` (`DN-bit`) or matching VPN route tags.'
          ],
          resolution: [
            'Confirm via `show ip ospf 110 database summary` that `Downward` (`DN-bit`) appears in `Options`, verify the switches are pure VRF-Lite (NOT MPLS PEs running MP-BGP), and configure `capability vrf-lite` under `router ospf 110 vrf CORP` on all VRF-Lite nodes.'
          ]
        },
        {
          symptom:
            'Core `C9500` SVL switchover drops OSPF neighbors briefly despite `nsf ietf` being configured on all neighbors',
          causes: [
            'Software/echo-mode BFD lacked Control-Plane Independent (`C-bit`) support during supervisor switchover, tearing down OSPF immediately before NSF grace LSAs took effect.',
            'Or peer routers lacked `nsf` helper capability.'
          ],
          resolution: [
            'Verify `show bfd neighbors details` (`Control plane independent` / `Echo` behavior during SSO) and enable `nsr` alongside `nsf ietf` where supported by platform/SVL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can two VRF-Lite campus switches form a `FULL` OSPF adjacency and hold identical Type-3 Summary LSAs in `show ip ospf database`, yet completely refuse to install those routes into `show ip route vrf CORP`?',
          a: 'IOS-XE assumes any `router ospf <pid> vrf <name>` instance is an MPLS L3VPN PE router by default (`RFC 4577`), checking the `Downward` (`DN`) bit and VPN Route Tag (`0xD000 + AS`) on Type-3/5/7 LSAs. Because peer VRF routers see those loop-prevention flags set, they reject the LSAs for RIB calculation until you add `capability vrf-lite` on non-MPLS VRF-Lite routers.',
          difficulty: 'Principal'
        },
        {
          q: 'What catastrophic failure occurs if an engineer mistakenly copies `capability vrf-lite` onto an actual MPLS L3VPN PE router connected to a dual-homed customer site?',
          a: 'Enabling `capability vrf-lite` disables `DN-bit` and `VPN Route Tag` loop checking on the PE. Routes redistributed from MP-BGP into OSPF by `PE-1` cross the customer site to `PE-2`, where `PE-2` accepts them into OSPF (`AD 110`) instead of rejecting the `DN-bit`, overriding `iBGP` (`AD 200`) and redistributing them back into MP-BGP in a persistent routing loop.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare how OSPF `NSR` differs operationally from `NSF/SSO` during a Catalyst 9600 dual-supervisor switchover when peered with third-party firewalls that do not support OSPF Graceful Restart.',
          a: '`NSF` requires neighboring routers to act as Graceful Restart helpers—holding stale routes while the restarting router re-forms adjacencies; third-party firewalls lacking helper support tear down the peering and drop traffic. `NSR` replicates live OSPF adjacency states and LSDB sequence numbers continuously to the standby supervisor so the peer never sees a reset or needs helper support.',
          difficulty: 'Senior'
        },
        {
          q: 'Walk through the exact order of inspection in your OSPF triage playbook when a route exists in `show ip ospf database` on a router yet is absent from `show ip route`.',
          a: 'First check `show ip ospf database` for non-zero `Forwarding Address` reachability (`O`/`O IA`), `DN-bit` (`Downward` option in VRF), or `P-bit` (`NSSA`); second check `show ip ospf rib` (`local-rib`) to separate SPF calculation issues from RIB `AD` (`static`/`BGP` beating `110`) or `distribute-list` filtering; third verify ABR Area 0 contiguity (`RFC 3509` loop rule) and `max-routes`/license limits.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce VRF-Lite `DN-Bit` Route Drop & Execute Full LSDB-to-CEF Triage',
        objectives: [
          'Observe Type-3 `Downward` (`DN-bit`) blocking route installation in VRF-Lite OSPF until `capability vrf-lite` is applied.',
          'Validate the 6-step diagnostic sequence from `show ip ospf database` through `show ip ospf rib` to `show ip cef`.'
        ],
        steps: [
          'Configure `vrf definition CORP` and `router ospf 110 vrf CORP` across two switches (`ABR` and `Core`) with a Type-3 `Area 10` prefix (`10.40.0.0/24`); verify `show ip ospf neighbor` reaches `FULL`.',
          'Run `show ip ospf database summary 10.40.0.0` to observe `Options: (... Downward)` and confirm `show ip route vrf CORP 10.40.0.0` returns `% Network not in table`.',
          'Configure `capability vrf-lite` on the VRF-Lite nodes (non-MPLS), run `clear ip ospf 110 process`, and confirm `10.40.0.0/24` installs cleanly in `show ip ospf rib`, `show ip route vrf CORP`, and `show ip cef vrf CORP`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring VRF-Lite (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_vrf_lite.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring OSPF Nonstop Routing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf_nsr.html'
        },
        {
          label: 'Cisco Catalyst 9500 IP Routing Configuration Guide — Configuring OSPF Local RIB (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf_local_rib.html'
        }
      ]
    },
    3
  );
})();
