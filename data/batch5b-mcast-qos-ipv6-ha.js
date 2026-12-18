/**
 * Batch 5B Enterprise Multicast, QoS, IPv6 Transition & Routing High Availability:
 * - Subcategory (mcast-qos-ipv6-routha): 17 deep Principal/CCIE topics under routing-sdwan
 *   - Topics 1–5: L2/L3 Multicast (IGMPv2/v3, Snooping, PIM-SM, Anycast-RP/MSDP, SSM, BiDir-PIM, OT/Video Triage)
 *   - Topics 6–9: Enterprise QoS (Trust Boundaries, Table-Maps, MQC LLQ/CBWFQ/WRED, Cat9K UADP vs Cat8K HQoS, Voice/Microbursts)
 *   - Topics 10–13: IPv6 Engineering & Triage (Addressing/NDP/DAD/SLAAC/DHCPv6, MP-BGP/OSPFv3/EIGRPv6, NAT64/6PE/6VPE, PMTUD/RA-Guard)
 *   - Topics 14–17: Routing High Availability (HSRP/VRRP/GLBP, BFD Async/Echo/Multihop, NSF+SSO vs NSR vs GR, Sub-300ms Convergence)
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

  const mcastQosIpv6HaSub = {
    id: 'mcast-qos-ipv6-routha',
    name: 'Multicast, Enterprise QoS, IPv6 Transition & Routing High Availability',
    summary:
      'L2/L3 multicast engineering (IGMPv2/v3, PIM-SM, Anycast-RP/MSDP, SSM, BiDir-PIM), enterprise QoS trust and hardware queuing (UADP 2P6Q3T vs Cat8K QFP HQoS), dual-stack IPv6/6PE/6VPE/NAT64, FHRP, BFD, NSF/SSO vs NSR, and sub-300ms convergence.'
  };

  // ===========================================================================
  // 1. rt-mcast-igmp-snooping-querier
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-mcast-igmp-snooping-querier',
      title: 'L2 Multicast: IGMPv2 vs v3, IGMP Snooping, Proxy Reporting, Deterministic Querier Placement & Flooding Bugs',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent silent VLAN multicast flooding and premature group timeouts on Catalyst 9200/9300/9500 by aligning IGMPv2/v3 snooping, explicit host tracking, deterministic L2 querier election, and 32:1 MAC aliasing avoidance.',
      tags: [
        'IOS-XE 17.15',
        'Multicast',
        'IGMPv2',
        'IGMPv3',
        'IGMP Snooping',
        'IGMP Querier',
        'MAC Aliasing',
        'Catalyst 9300'
      ],
      overview:
        'Layer 2 Ethernet switches flood broadcast and multicast frames out every port in a VLAN unless IGMP snooping constrains forwarding to interested receiver ports and multicast router (`mrouter`) uplinks. While IGMP snooping ships enabled globally by default on Catalyst 9000 IOS-XE, pure L2 VLANs without an SVI running PIM lack a periodic General Query generator—causing snooping tables to miss reports or expire prematurely unless a deterministic IGMP Snooping Querier is placed at the aggregation core. Architects must also understand IGMPv2 report suppression versus IGMPv3 (`224.0.0.22`) explicit tracking and avoid the infamous 32:1 IPv4-to-MAC multicast aliasing trap (`239.0.0.x` / `239.128.0.x` mapping onto link-local `0100.5e00.00xx` flooding all ports).',
      keyConcepts: [
        {
          term: 'IGMPv2 (RFC 2236) vs IGMPv3 (RFC 3376) Membership Mechanics',
          detail:
            'IGMPv2 sends Membership Reports to the group address itself (`(*,G)` ASM), uses host report suppression (only one host responds per query), and sends Leave to `224.0.0.2`, triggering a 2-second Last-Member Query delay unless Fast-Leave (`immediate-leave`) is enabled. IGMPv3 sends Membership Reports to `224.0.0.22` without report suppression, encoding `(S,G)` `INCLUDE`/`EXCLUDE` source lists required for SSM and deterministic explicit host tracking.'
        },
        {
          term: 'IGMP Snooping & Dynamic `mrouter` Port Discovery',
          detail:
            'Catalyst 9000 UADP ASICs punt IGMP control packets to CPU so IOS-XE populates hardware L2 multicast replication tables (`OIF` port lists) per `(VLAN, Group)` while dynamically learning `mrouter` ports from incoming PIM Hellos (`224.0.0.13`) or IGMP General Queries (`224.0.0.1`). If a distribution switch lacks an `mrouter` port, receivers never reach upstream sources.'
        },
        {
          term: 'Proxy Reporting vs Report Suppression & Explicit Tracking',
          detail:
            'In IGMPv2 snooping, the switch suppresses duplicate reports toward the upstream router (`Report Suppression`) so only one consolidated report leaves the VLAN, preventing control-plane storms. Enabling IGMPv3 or `ip igmp snooping vlan <id> explicit-tracking` disables suppression and tracks per-host/port joins in memory, enabling sub-second per-port pruning on IGMPv3 Leaves without waiting for Group-Specific Query timers.'
        },
        {
          term: 'Deterministic IGMP Querier Placement (Lowest-IP Rule)',
          detail:
            'In an isolated L2 VLAN (such as camera, IPTV, or OT PLC segments without an active PIM SVI), enabling `ip igmp snooping querier` lets a Catalyst switch source General Queries (`0.0.0.0` or explicit `address <ip>`). Multiple queriers elect the lowest source IP address; align the querier on the STP Root Bridge / primary core distribution switch so queries do not cross backup inter-switch links unnecessarily.'
        },
        {
          term: '32:1 Multicast MAC Aliasing & Link-Local Flooding Bug (`239.0.0.x`)',
          detail:
            'IPv4 multicast maps only the low 23 bits of a 28-bit group IP into MAC `0100.5e00.0000`–`0100.5e7f.ffff`, meaning 32 distinct multicast IPs share one L2 MAC. Worse, groups whose 2nd/3rd octets end with `0.0` or `128.0` (e.g., `239.0.0.10`, `239.128.1.5`) alias onto `0100.5e00.00xx`—the exact MAC range used by link-local `224.0.0.x` control protocols—forcing Catalyst ASICs to flood those frames out every port in the VLAN even with IGMP snooping active.'
        }
      ],
      architectureDetails: [
        'Preconditions: Confirm `ip igmp snooping` is enabled globally, verify whether endpoints speak IGMPv2 or IGMPv3 (never mix IGMPv3 SSM hosts onto a legacy switch running IGMPv2-only snooping), and ensure every non-PIM L2 multicast VLAN has an explicit `ip igmp snooping querier address <ip>` aligned with the STP root distribution switch.',
        'Platform Limits: Catalyst 9200 (`UADP 2.0 Mini`) supports up to ~1,000–2,000 L2 IGMP snooping groups depending on SDM template, whereas Catalyst 9300/9500 (`UADP 2.0/3.0`) scales higher (`~8K–32K` multicast entries). `immediate-leave` MUST only be configured on single-host access ports; enabling it on multi-host trunks or IP-phone+PC ports drops traffic for remaining receivers whenever one host leaves.',
        'Operational Risk Warning: Selecting `239.0.0.x`, `239.128.0.x`, `224.0.0.x`, or `239.0.1.x` in enterprise video/OT designs triggers unavoidable hardware flooding across every access port due to MAC aliasing with `0100.5e00.00xx` / `0100.5e00.01xx`. Also, enabling `ip igmp snooping querier` with source IP `0.0.0.0` may be silently ignored by strict IGMPv3 stacks or lose election unpredictably to another switch.',
        'Deterministic Rollback: Capture pre-change `show ip igmp snooping` and `show ip igmp snooping mrouter` baselines. If immediate-leave or querier placement disrupts receivers, immediately remove `no ip igmp snooping vlan <id> immediate-leave` or `no ip igmp snooping querier` and issue `clear ip igmp snooping membership` only during maintenance if stale hardware entries persist.'
      ],
      cliConfigs: [
        {
          title: 'Deterministic IGMPv3 Snooping, Querier Placement & Safe Group Addressing',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Global IGMP Snooping & Explicit Tracking ===
ip igmp snooping
ip igmp snooping querier
ip igmp snooping querier timer expiry 120
!
! === 2. Pure L2 Multicast VLAN (No PIM SVI) Deterministic Querier ===
vlan 140
 name OT_SCADA_MCAST
!
ip igmp snooping vlan 140
ip igmp snooping vlan 140 querier
! Use a deterministic IP aligned with Primary Core/STP Root (lowest IP wins)
ip igmp snooping vlan 140 querier address 10.140.0.2
ip igmp snooping vlan 140 querier version 3
ip igmp snooping vlan 140 explicit-tracking
! Enable Fast-Leave ONLY on single-endpoint access ports, NOT on trunks
interface GigabitEthernet1/0/12
 switchport mode access
 switchport access vlan 140
! On routed SVI uplinks when PIM IS present, configure static mrouter only as last resort
! ip igmp snooping vlan 140 mrouter interface Port-channel1`
        },
        {
          title: 'IGMP Snooping, Querier, mrouter & Hardware Replication Verification',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `show ip igmp snooping vlan 140
show ip igmp snooping querier vlan 140
show ip igmp snooping mrouter vlan 140
show ip igmp snooping groups vlan 140
show platform software fed switch active ip igmp snooping groups vlan 140
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-SW1# show ip igmp snooping querier vlan 140
! Vlan      IP Address               IGMP Version   Port
! -------------------------------------------------------------
! 140       10.140.0.2               v3             Switch
!
! Core-SW1# show ip igmp snooping mrouter vlan 140
! Vlan    ports
! ----    -----
!  140    Po1(dynamic), Router
!
! Core-SW1# show ip igmp snooping groups vlan 140
! Vlan      Group                    Type        Version     Port List
! -----------------------------------------------------------------------
! 140       239.10.20.50             igmp        v3          Gi1/0/12, Po1`
        }
      ],
      expected:
        'Simulated evidence: `show ip igmp snooping querier vlan 140` confirms deterministic election of `10.140.0.2` running `v3`, `show ip igmp snooping mrouter` shows `Po1(dynamic)` toward the upstream router, and `show ip igmp snooping groups` proves `239.10.20.50` is pruned strictly to `Gi1/0/12` and `Po1` with zero flood to unrelated ports.',
      comparisonTable: {
        title: 'IGMPv2 vs IGMPv3 & Snooping Modes Comparison',
        headers: ['Attribute', 'IGMPv2 (RFC 2236)', 'IGMPv3 (RFC 3376)', 'Architectural Impact'],
        rows: [
          ['Destination IP of Reports', 'Multicast Group IP (`239.x.x.x`)', '`224.0.0.22` (All IGMPv3 Routers)', 'Legacy L2 switches ignoring `224.0.0.22` drop IGMPv3 joins'],
          ['Source Filtering `(S,G)`', 'Unsupported (`(*,G)` ASM only)', 'Supported (`INCLUDE` / `EXCLUDE`)', 'IGMPv3 required for native SSM (`232.0.0.0/8`)'],
          ['Report Suppression', 'Enabled (1 host responds per VLAN)', 'Disabled (all hosts report)', 'IGMPv3 enables `explicit-tracking` without losing receiver list'],
          ['Leave Latency (Default)', '~2–3s Group-Specific Query', 'Sub-second with `explicit-tracking`', 'Avoids `immediate-leave` outages on multi-host ports'],
          ['MAC Aliasing Risk (`239.0.0.x`)', 'Floods all ports (`0100.5e00.00xx`)', 'Floods all ports (`0100.5e00.00xx`)', 'Never allocate `x.0.0.y` or `x.128.0.y` multicast groups']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'IPTV/SCADA multicast stream flows cleanly for 3 minutes after receiver boot, then stops completely across an isolated L2 VLAN',
          causes: [
            'No PIM router SVI exists on the VLAN and `ip igmp snooping querier` was never enabled—so no periodic General Queries trigger host Membership Reports before the 260-second group membership interval expires.',
            'An unauthorized downstream switch with a lower IP took over querier election across a trunk link, causing the local switch to lose `mrouter` state when topology shifted.'
          ],
          resolution: [
            'Verify with `show ip igmp snooping querier` and `show ip igmp snooping mrouter`.',
            'Enable `ip igmp snooping vlan <id> querier` and assign a deterministic low `querier address` on the primary core/distribution switch.'
          ]
        },
        {
          symptom:
            'Enabling IGMP snooping still leaves a 40 Mbps video stream (`239.0.0.45`) flooding out every 100M access port on Catalyst 9200/9300',
          causes: [
            'Group `239.0.0.45` maps its low 23 bits to MAC `0100.5e00.002d`, overlapping the reserved link-local MAC range `0100.5e00.00xx` (`224.0.0.x`) which switches unconditionally flood in hardware.'
          ],
          resolution: [
            'Verify MAC mapping (`show mac address-table multicast vlan <id>`) showing `0100.5e00.002d` marked for flood.',
            'Renumber the application multicast group out of `x.0.0.y`, `x.128.0.y`, `x.0.1.y`, and `x.128.1.y` into clean enterprise block `239.10.x.y`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does assigning multicast group `239.0.0.50` or `239.128.0.50` defeat IGMP snooping completely on a Catalyst 9300 switch even when snooping is enabled and healthy?',
          a: 'IPv4-to-Ethernet multicast mapping discards bits 4–8 of the 32-bit IP address, placing only the lower 23 bits after `0100.5e`. Both `239.0.0.50` and `239.128.0.50` map to `0100.5e00.0032`—colliding with the reserved `0100.5e00.00xx` link-local control range (`224.0.0.x`). Because switches must flood link-local control frames (`OSPF`, `PIM`, `VRRP`), ASIC hardware bypasses IGMP snooping pruning and floods `239.0.0.50` out every port in the VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks operationally if you enable `ip igmp snooping vlan 10 immediate-leave` on a switch port connected to a hypervisor host or an IP phone + PC daisy-chain?',
          a: '`immediate-leave` tells the switch to delete the `(VLAN, Group)` port entry immediately upon seeing a single IGMPv2 Leave without sending a Group-Specific Query. If two VMs on the hypervisor or both the phone and PC listen to the same multicast group, one leaving instantly cuts off the surviving receiver until the next General Query interval (up to 60–125 seconds). Use IGMPv3 with `explicit-tracking` instead.',
          difficulty: 'Senior'
        },
        {
          q: 'How does IGMPv2 report suppression interact with IGMPv3 explicit host tracking on an access switch?',
          a: 'IGMPv2 uses report suppression (`Proxy Reporting`) so only one receiver report reaches the upstream router per query cycle, hiding exact host counts from the router. IGMPv3 disables host-level report suppression by design and sends reports to `224.0.0.22`, allowing `explicit-tracking` on Catalyst 9000 switches to record every `(Host IP, Port, Source, Group)` state for zero-wait IGMPv3 pruning.',
          difficulty: 'Senior'
        },
        {
          q: 'If two distribution switches both run `ip igmp snooping querier` on VLAN 140 while an upstream PIM router also exists on VLAN 140, which device actually becomes the active Querier?',
          a: 'By RFC 2236/3376 election rules, the device sourcing IGMP General Queries with the lowest non-zero IPv4 address wins Querier election across the broadcast domain. Note that an SVI running PIM (`ip pim sparse-mode`) becomes an active IGMP Querier automatically; if an L2 snooping querier uses a lower IP than the PIM SVI, the L2 switch wins Querier while the PIM router remains an `mrouter`—so always keep PIM SVI IPs lower than fallback L2 snooping querier IPs.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Deterministic IGMPv3 Snooping Querier & MAC Aliasing Audit',
        objectives: [
          'Configure deterministic IGMPv3 snooping with explicit-tracking and verify `mrouter` port learning.',
          'Validate the 32:1 IPv4-to-MAC multicast aliasing collision for `239.0.0.10` vs `239.10.10.10`.'
        ],
        steps: [
          'Enable `ip igmp snooping vlan 140 querier address 10.140.0.2` and `explicit-tracking` on Switch 1, leaving Switch 2 with `address 10.140.0.3`.',
          'Run `show ip igmp snooping querier vlan 140` on both switches to prove `10.140.0.2` wins deterministic election.',
          'Compare `show ip igmp snooping groups` and `show mac address-table multicast` when joining `239.0.0.10` versus `239.10.10.10` to verify flooding behavior.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring IGMP',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/configuring_igmp.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Constraining IP Multicast in a Switched Ethernet Network',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/constraining_ip_multicast_in_switched_ethernet.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: IGMP Explicit Tracking',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/igmp_explicit_tracking.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 2. rt-mcast-pim-sm-rp-rpf
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-mcast-pim-sm-rp-rpf',
      title: 'PIM Sparse Mode (`(*,G)` to `(S,G)` SPT Switchover), RPF Checks, DR Election & PIM Assert Winner Rules',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master the PIM-SM state machine on IOS-XE—FHR PIM Register encapsulation, RP shared tree to LHR SPT switchover (`spt-threshold`), RPF validation/ECMP tie-breaking, DR priority, and PIM Assert prevention on shared VLANs.',
      tags: [
        'IOS-XE 17.15',
        'PIM-SM',
        'RFC 7761',
        'RPF',
        'SPT Switchover',
        'PIM DR',
        'PIM Assert'
      ],
      overview:
        'Protocol Independent Multicast Sparse Mode (PIM-SM, RFC 7761) builds multicast distribution trees strictly on demand without flooding traffic across the entire campus. Understanding how traffic starts on the Rendezvous Point Tree (`(*,G)` RPT) via First-Hop Router (FHR) PIM Register encapsulation and then pivots to the shortest-path Source Tree (`(S,G)` SPT) is essential for troubleshooting blackholes and duplicate streams. Every hop validates incoming multicast packets against the unicast RIB/MRIB via Reverse Path Forwarding (RPF), while multi-access segments elect a Designated Router (DR) and resolve duplicate senders through deterministic PIM Assert rules.',
      keyConcepts: [
        {
          term: 'FHR PIM Register & RP `(*,G)` to `(S,G)` SPT Switchover',
          detail:
            'When source `S` transmits to group `G`, the FHR Designated Router encapsulates initial packets into unicast PIM Register messages (`IP proto 103`) toward the RP. The RP de-encapsulates and forwards down the `(*,G)` RPT while sending an `(S,G)` Join back to `S` and a `Register-Stop` to FHR. Once packets reach the Last-Hop Router (LHR), IOS-XE triggers immediate SPT switchover (`ip pim spt-threshold 0` default) after packet 1 by sending an `(S,G)` Join directly toward `S` and an `(S,G,rpt)` Prune toward the RP.'
        },
        {
          term: 'Reverse Path Forwarding (RPF) & ECMP Tie-Breaking',
          detail:
            'Before forwarding any multicast packet, a PIM router looks up the Source IP (for `(S,G)`) or RP IP (for `(*,G)`) in the unicast RIB/MRIB. If the packet did NOT arrive on the exact RPF incoming interface (`IIF`), hardware drops it immediately to prevent L3 multicast loops. When multiple equal-cost IGP paths exist, IOS-XE picks the neighbor with the highest IP address as the RPF neighbor unless `ip multicast multipath` is enabled to hash across ECMP links.'
        },
        {
          term: 'PIM Designated Router (DR) Election (`Highest IP` / Priority)',
          detail:
            'On shared Ethernet segments, PIM routers elect a single DR using `ip pim dr-priority <0-4294967295>` (default `1`), breaking ties by highest interface IP—the exact opposite of IGMP Querier (lowest IP). Only the FHR DR generates PIM Registers for local sources, and only the LHR DR sends `(*,G)`/`(S,G)` Joins upstream for local IGMP receivers.'
        },
        {
          term: 'PIM Assert Winner Rules (`AD`, `Metric`, `Highest IP`)',
          detail:
            'If two upstream PIM routers sit on the same receiver LAN and both forward `(S,G)` traffic (for example, one on `(*,G)` and one on `(S,G)`), receivers get duplicate packets until PIM Assert runs. Routers compare `(Administrative Distance to S, Metric to S, Highest Interface IP)`—lowest AD wins, then lowest metric, then highest IP—pruning the loser’s OIF immediately.'
        },
        {
          term: 'SPT Switchover Threshold (`0` vs `infinity`) & `ip mroute` Overrides',
          detail:
            'Setting `ip pim spt-threshold infinity` keeps all flows permanently on the `(*,G)` RPT via the RP, reducing `(S,G)` TCAM consumption on leaf switches at the risk of overloading the RP with high-bitrate streams. When unicast routing differs intentionally from the multicast topology (e.g., firewall bypass), static `ip mroute <src> <mask> <rpf-nh>` overrides RPF without altering unicast routing.'
        }
      ],
      architectureDetails: [
        'Preconditions: Enable `ip multicast-routing` globally and `ip pim sparse-mode` on every L3 interface/SVI along BOTH the unicast path to the RP AND the unicast path to Source `S`. Verify Loopback interfaces hosting RPs or peering IGP links are also PIM-enabled.',
        'Platform Limits: Catalyst 9300 (`UADP 2.0`) scales up to `4K–8K` mroutes depending on `sdm prefer`, whereas Catalyst 9500/9600 (`UADP 3.0`/`Q200`) scales up to `32K` mroutes. Remember that `ip multicast multipath` splits flows per `(S,G)` or `(S,G,next-hop)` hash—if a single high-rate `(S,G)` hits one link while all other traffic routes elsewhere, RPF still pins each `(S,G)` to one deterministic `IIF`.',
        'Operational Risk Warning: Forgetting `ip pim sparse-mode` on a single transit core VLAN/p2p link causes silent RPF failure (`A` flag absent or `0.0.0.0` RPF nbr) even when OSPF/BGP unicast reachability is 100% healthy. Also, pairing HSRP Active (`priority 110`) on Switch A with an accidental higher PIM DR IP on Switch B sends multicast egress out Switch B while unicast returns via Switch A—provoking PIM Asserts and asymmetric jitter.',
        'Deterministic Rollback: Export `show ip pim neighbor`, `show ip rpf <source>`, and `show ip mroute` before tuning `spt-threshold`, `dr-priority`, or `ip mroute`. Revert immediately via `no ip pim spt-threshold infinity` or `no ip mroute ...` and clear transient stale state selectively with `clear ip mroute <group>` (never `clear ip mroute *` during live trading/broadcast traffic).'
      ],
      cliConfigs: [
        {
          title: 'PIM-SM Core/Access Deployment with Deterministic DR Alignment & RPF ECMP',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9300)',
          code: `! === 1. Global Multicast & ECMP RPF Hashing ===
ip multicast-routing
ip multicast multipath
! Keep default spt-threshold 0 (switch to SPT immediately) unless RP-only pinning needed
!
! === 2. Align PIM DR with HSRP Active Gateway on Access/Core SVI ===
interface Vlan120
 description Client Receivers + Sources VLAN
 ip address 10.120.0.2 255.255.255.0
 standby 120 ip 10.120.0.1
 standby 120 priority 110
 standby 120 preempt delay minimum 60
 ip pim sparse-mode
 ! Highest DR priority pins FHR/LHR DR onto primary distribution switch
 ip pim dr-priority 200
!
! === 3. Transit Routed Uplink + Static RPF Override Example ===
interface TenGigabitEthernet1/0/1
 no switchport
 ip address 10.255.1.1 255.255.255.252
 ip pim sparse-mode
! Optional: override RPF only if multicast source path bypasses a unicast-only firewall
! ip mroute 172.16.50.0 255.255.255.0 10.255.1.2`
        },
        {
          title: 'PIM Neighbors, DR Election, RPF Check & mroute State Verification',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9300)',
          code: `show ip pim neighbor
show ip rpf 172.16.50.10
show ip mroute 239.10.20.50
show ip mroute 239.10.20.50 count
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Dist-Core1# show ip pim neighbor
! Neighbor          Interface                Uptime/Expires    Ver   DR
! Address                                                            Prio/Mode
! 10.120.0.3        Vlan120                  2d04h/00:01:28    v2    100 / S P G
! 10.255.1.2        TenGigabitEthernet1/0/1  2d04h/00:01:32    v2    1   / DR S P G
!
! Dist-Core1# show ip rpf 172.16.50.10
! RPF information for ? (172.16.50.10)
!   RPF interface: TenGigabitEthernet1/0/1
!   RPF neighbor: ? (10.255.1.2)
!   RPF route/mask: 172.16.50.0/24
!   RPF type: unicast (ospf 10)
!   Doing distance-preferred lookups across tables
!
! Dist-Core1# show ip mroute 239.10.20.50
! (*, 239.10.20.50), 01:14:09/stopped, RP 10.255.255.100, flags: SJC
!   Incoming interface: TenGigabitEthernet1/0/1, RPF nbr 10.255.1.2
!   Outgoing interface list:
!     Vlan120, Forward/Sparse, 01:14:09/00:02:41
!
! (172.16.50.10, 239.10.20.50), 01:14:07/00:02:58, flags: JT
!   Incoming interface: TenGigabitEthernet1/0/1, RPF nbr 10.255.1.2
!   Outgoing interface list:
!     Vlan120, Forward/Sparse, 01:14:07/00:02:41`
        }
      ],
      expected:
        'Simulated evidence: `show ip pim neighbor` confirms `v2` adjacencies (`S P G`), `show ip rpf 172.16.50.10` validates `TenGigabitEthernet1/0/1` via `ospf 10`, and `show ip mroute 239.10.20.50` displays both `(*,G)` (`flags: SJC`) and switched-over `(S,G)` (`flags: JT`, `T` indicating SPT bit set) forwarding cleanly onto `Vlan120`.',
      comparisonTable: {
        title: 'PIM-SM State Flags, Elections & Tie-Breakers',
        headers: ['Mechanism', 'Election / Comparison Criteria', 'Tie-Breaker', 'Key Operational Consequence'],
        rows: [
          ['PIM DR Election', 'Configured `ip pim dr-priority` (default `1`)', 'Highest Interface IP', 'Only DR sends Registers (FHR) and Joins (LHR)'],
          ['IGMP Querier Election', 'Lowest non-zero IPv4 interface address', 'N/A (unique IP)', 'Independent from DR; mismatch causes sub-optimal pathing'],
          ['PIM Assert Winner', '1. Lowest AD to Source, 2. Lowest IGP Metric', 'Highest Interface IP', 'Prevents duplicate `(S,G)` frames on shared L2 segments'],
          ['RPF ECMP Selection', 'Unicast RIB lowest AD / longest match', 'Highest Next-Hop IP (default)', '`ip multicast multipath` distributes `(S,G)` across ECMP'],
          ['`(*,G)` vs `(S,G)` Tree', 'RPT built toward RP; SPT built toward Source `S`', '`spt-threshold` (default `0`)', '`T` flag confirms SPT switchover succeeded']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show ip mroute` shows `(*, 239.10.20.50)` with `RPF nbr 0.0.0.0` or `Incoming interface: Null`, and receivers get zero packets',
          causes: [
            'The RP address (`10.255.255.100`) is unreachable in the unicast routing table, or the transit interface toward the RP is missing `ip pim sparse-mode`.',
            'If `RPF nbr` is valid on LHR but `(S,G)` never appears, the FHR interface facing Source `S` is missing `ip pim sparse-mode` or `ip pim dr-priority` elected a router without unicast path to the RP.'
          ],
          resolution: [
            'Run `show ip rpf <RP_IP>` and `show ip rpf <Source_IP>` along every hop from LHR -> RP -> FHR.',
            'Ensure `ip pim sparse-mode` is active on all L3 links and Loopbacks used for RP/peering, and verify PIM neighbor adjacency on every hop.'
          ]
        },
        {
          symptom:
            'Receivers on `Vlan120` experience doubled multicast frame rates (`200%` PPS) for 3–5 seconds after SPT switchover',
          causes: [
            'Two PIM routers on `Vlan120` both have `Vlan120` in their OIF (`(*,G)` via RP on Switch B and `(S,G)` via SPT on Switch A) before PIM Assert completes.',
            'One router runs a mismatched PIM DR or stale HSRP/IGMP state creating temporary dual forwarding.'
          ],
          resolution: [
            'Inspect `show ip pim interface Vlan120 detail` and look for `%PIM-5-ASSERT` syslog entries.',
            'Align `ip pim dr-priority 200` on the same distribution switch holding HSRP Active / STP Root so `(*,G)` and `(S,G)` stay anchored on one upstream switch.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `show ip mroute` show a healthy `(S,G)` entry on the RP while the Last-Hop Router remains stuck with only `(*,G)` and receives zero traffic after SPT switchover?',
          a: 'When the LHR triggers SPT switchover (`spt-threshold 0`), it sends an `(S,G)` Join toward Source `S` along the unicast path to `S`—which often differs topologically from the path to the RP—and simultaneously sends an `(S,G,rpt)` Prune toward the RP. If a transit router on the direct path to `S` lacks `ip pim sparse-mode`, drops PIM Joins, or fails its RPF check toward `S`, the SPT Join stalls while the RP stops forwarding down the RPT.',
          difficulty: 'Principal'
        },
        {
          q: 'On a shared subnet with two Catalyst 9500 gateways (`R1 = 10.120.0.2`, `R2 = 10.120.0.3`), why can PIM Assert elect `R2` as the Assert Winner even though `R1` is both HSRP Active and PIM DR with priority 200?',
          a: 'PIM Assert ignores `dr-priority` and HSRP priority completely! The Assert state machine evaluates strictly `(1) lowest Administrative Distance to Source S, (2) lowest IGP metric to S, (3) highest interface IP address`. If `R1` and `R2` have equal OSPF AD (`110`) and identical OSPF metric to `S`, `R2` (`10.120.0.3`) wins the Assert election over `R1` (`10.120.0.2`) purely by higher IP.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational difference between configuring `ip pim spt-threshold infinity` globally versus keeping the default `0`?',
          a: 'Default `0` switches every receiver onto a dedicated `(S,G)` Source Tree immediately after the first packet, optimizing path latency and offloading the RP—at the cost of creating `(S,G)` hardware state across core routers. `spt-threshold infinity` pins all receivers onto the `(*,G)` Shared Tree via the RP indefinitely, conserving `(S,G)` TCAM on low-end switches but turning the RP into a bandwidth bottleneck and adding triangular latency.',
          difficulty: 'Senior'
        },
        {
          q: 'When should an engineer use `ip mroute` static multicast routes instead of changing OSPF metrics to fix an RPF failure?',
          a: 'When unicast traffic must intentionally traverse an asymmetric path—such as routing unicast through an inline stateful firewall or dedicated WAN circuit while pulling high-bitrate multicast around the firewall or over a direct dark-fiber link. `ip mroute` modifies only the MRIB used by PIM RPF checks without touching unicast RIB forwarding.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Trace FHR Register, SPT Switchover & Deterministic PIM Assert Winner',
        objectives: [
          'Verify `(*,G)` to `(S,G)` SPT switchover (`T` flag) between FHR, RP, and LHR.',
          'Induce an equal-cost dual-upstream LAN condition and verify PIM Assert winner selection.'
        ],
        steps: [
          'Configure `ip multicast-routing` and `ip pim sparse-mode` across a 4-router ring with a static RP.',
          'Initiate an IGMP join on LHR and send UDP multicast from source behind FHR; inspect `show ip mroute` before and after packet 1 (`T` flag set).',
          'Add an `ip mroute` mismatch on one hop, observe RPF failure in `show ip mroute count` and `show ip rpf`, then remediate cleanly.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring PIM',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/configuring_pim.html'
        },
        {
          label: 'RFC 7761: Protocol Independent Multicast - Sparse Mode (PIM-SM)',
          url: 'https://www.rfc-editor.org/info/rfc7761/'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Optimizing PIM Sparse Mode',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/ip_multicast_optimization__optimizing_pim_sparse_mode_in_a_large_ip_multicast_deployment.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 3. rt-mcast-anycast-rp-msdp
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-mcast-anycast-rp-msdp',
      title: 'Resilient RP Architectures: Static RP vs BSR/Auto-RP vs Anycast-RP with MSDP Mesh Across Campus Cores',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate single-point-of-failure Rendezvous Points by comparing Static RP, Auto-RP, BSR, MSDP Anycast-RP, and RFC 4610 PIM Anycast-RP—including MSDP Source-Active peering, `originator-id`, and failover convergence.',
      tags: [
        'IOS-XE 17.15',
        'Anycast-RP',
        'MSDP',
        'RFC 4610',
        'BSR',
        'Auto-RP',
        'Multicast HA'
      ],
      overview:
        'Because PIM-SM relies on a Rendezvous Point (RP) to bridge new sources and new receivers, placing a single Static RP on one core switch creates a catastrophic multicast failure domain if that core reloads. Legacy dynamic discovery mechanisms—Cisco Auto-RP (`224.0.1.39`/`224.0.1.40`) and standards-based BSR (RFC 5059)—only elect one active RP per group range and require 60–180 seconds of candidate RP hold-time expiry to fail over. Enterprise cores achieve sub-second IGP-driven RP resiliency using Anycast-RP: two or more cores share an identical `/32` Loopback IP advertised into OSPF/IS-IS while synchronizing active source registrations across an MSDP (`TCP/639`) mesh or RFC 4610 PIM Anycast-RP set.',
      keyConcepts: [
        {
          term: 'Static RP vs Auto-RP (`224.0.1.39/40`) vs BSR (RFC 5059)',
          detail:
            'Static RP (`ip pim rp-address`) requires zero control-plane discovery overhead and offers zero spoofing surface, but manual consistency across routers. Auto-RP uses dense-mode flooding of `224.0.1.39/40` (requiring `ip pim autorp listener` in pure SM networks) and supports priority-less highest-IP election. BSR exchanges hop-by-hop PIM Bootstrap messages using tunable RP priority (`0–255`, lowest wins) and hash-mask RP load splitting, yet both Auto-RP and BSR suffer multi-minute Candidate-RP dead timers during node failure.'
        },
        {
          term: 'Anycast-RP Topology (Shared `/32` Loopback + IGP Anycast)',
          detail:
            'Both `Core-1` and `Core-2` configure an identical `/32` Loopback (e.g., `Loopback10: 10.255.255.100/32`) and advertise it into OSPF/IS-IS, while every router statically configures `ip pim rp-address 10.255.255.100`. Every FHR and LHR automatically uses the topologically nearest core. When `Core-1` reloads, IGP/BFD reconverges the `/32` route to `Core-2` without altering RP configuration on any router.'
        },
        {
          term: 'MSDP Full Mesh (`TCP/639`) & `originator-id` Mechanics',
          detail:
            'Without state sync between Anycast-RPs, an FHR registers Source `S` with `Core-1` while an LHR joins `(*,G)` at `Core-2`, leaving the two RPs blind to each other. An MSDP peering session (`ip msdp peer <Core2-Lo0> connect-source Loopback0`) over unique `Loopback0` IPs exchanges `Source-Active (SA)` TLVs carrying `(S,G)`. Setting `ip msdp originator-id Loopback0` prevents SA-cache RPF drops where `Core-2` would otherwise reject an SA claiming to originate from its own shared Anycast `/32`!'
        },
        {
          term: 'RFC 4610 PIM Anycast-RP (MSDP-Free IPv4 & IPv6 Alternative)',
          detail:
            'IOS-XE supports RFC 4610 PIM Anycast-RP (`ip pim anycast-rp <anycast-ip> <peer-unique-ip>`), where the RP receiving a PIM Register forwards copied Register messages directly to all peer RPs in the Anycast-RP set using unique unicast Loopback IPs. This removes MSDP (`TCP/639`), SA state complexity, and IPv4-only limitations—supporting IPv6 PIM-SM Anycast-RP natively.'
        },
        {
          term: 'MSDP SA Filtering, Caching & RPF Loop Rules',
          detail:
            'Production MSDP meshes must deploy `ip msdp sa-filter in/out` ACLs to strip auto-RP (`224.0.1.39/40`), link-local (`224.0.0.0/24`), and private lab leaks, and enable `ip msdp cache-sa-state` so late-joining LHRs discover already-active sources immediately without waiting up to 60 seconds for the next periodic SA refresh.'
        }
      ],
      architectureDetails: [
        'Preconditions: Assign every core RP a globally unique `Loopback0` (for MSDP peering / `originator-id` / RFC 4610 RP-set) separate from the shared Anycast `/32` (`Loopback10`). Enable `ip pim sparse-mode` on both Loopbacks, permit `TCP/639` in core/CoPP ACLs for MSDP, and configure `ip msdp cache-sa-state` on all MSDP peers.',
        'Platform Limits: MSDP scales easily across 2–6 campus/WAN core RPs in a full mesh (`ip msdp mesh-group` skips redundant SA forwarding inside the mesh); larger SP deployments require MSDP RPF peer topologies aligned with BGP. Note that MSDP only exists for IPv4—IPv6 PIM-SM requires BSR or RFC 4610 `ipv6 pim anycast-rp` (or Embedded-RP). Also verify Cisco Catalyst 9200/9300 Network Advantage licensing for full PIM-SM/MSDP.',
        'Operational Risk Warning: Configuring `ip msdp peer` using the shared Anycast `/32` as `connect-source` or omitting `ip msdp originator-id Loopback0` causes every received SA message to fail MSDP RPF/self-origin checks and drop silently, breaking cross-core multicast whenever FHR and LHR hash to different RPs.',
        'Deterministic Rollback: Keep `show ip msdp peer`, `show ip msdp sa-cache`, and `show ip pim rp mapping` snapshots prior to cutover. If MSDP or RFC 4610 peering causes loops or missing registrations, temporarily force all routers to point to one surviving RP’s unique `Loopback0` via `ip pim rp-address <Core1-Lo0> override` or withdraw the Anycast `/32` Loopback from IGP on the faulty core.'
      ],
      cliConfigs: [
        {
          title: 'Campus Core Anycast-RP with MSDP Mesh (`Core-1` Example)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9600)',
          code: `! === 1. Unique Management/Peering Loopback vs Shared Anycast RP Loopback ===
interface Loopback0
 description Unique Router-ID & MSDP Peering Source
 ip address 10.255.0.1 255.255.255.255
 ip pim sparse-mode
!
interface Loopback10
 description Shared Anycast-RP Address (identical on Core-1 and Core-2)
 ip address 10.255.255.100 255.255.255.255
 ip pim sparse-mode
!
! === 2. Static RP Binding & MSDP Mesh Peering ===
ip pim rp-address 10.255.255.100
!
ip msdp cache-sa-state
ip msdp originator-id Loopback0
ip msdp peer 10.255.0.2 connect-source Loopback0 remote-as 65100
ip msdp mesh-group CORE_ANYCAST 10.255.0.2
ip msdp sa-filter in 10.255.0.2 list MSDP_SA_ALLOW
ip msdp sa-filter out 10.255.0.2 list MSDP_SA_ALLOW
!
ip access-list standard MSDP_SA_ALLOW
 permit 239.0.0.0 0.255.255.255
 deny any log`
        },
        {
          title: 'RFC 4610 MSDP-Free PIM Anycast-RP Option & MSDP Diagnostics',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9600)',
          code: `! === Alternative: RFC 4610 PIM Anycast-RP (No TCP/639 MSDP Needed) ===
! ip pim anycast-rp 10.255.255.100 10.255.0.1
! ip pim anycast-rp 10.255.255.100 10.255.0.2
!
! === Operational Verification Commands ===
show ip msdp summary
show ip msdp sa-cache
show ip pim rp mapping
show ip rpf 10.255.255.100
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-1# show ip msdp summary
! MSDP Peer Status Summary
! Peer Address     AS    State    Uptime/  Reset SA    Peer Name
!                                 Downtime Count Count
! 10.255.0.2       65100 Up       14d06h   0     42    Core-2
!
! Core-1# show ip msdp sa-cache
! MSDP Source-Active Cache - 42 entries
! (172.16.50.10, 239.10.20.50), RP 10.255.0.2, BGP/AS 65100, 00:42:11/00:05:18, Peer 10.255.0.2`
        }
      ],
      expected:
        'Simulated evidence: `show ip msdp summary` confirms `Core-2` (`10.255.0.2`) in `Up` state with `42` active SA entries and `0` resets, while `show ip msdp sa-cache` shows `(172.16.50.10, 239.10.20.50)` stamped with `RP 10.255.0.2` (`originator-id Loopback0`) so `Core-1` immediately triggers `(S,G)` Joins across the core.',
      comparisonTable: {
        title: 'Enterprise RP Redundancy Models Comparison',
        headers: ['RP Architecture', 'Failover Time', 'State Sync Protocol', 'IPv6 Support', 'Best Production Fit'],
        rows: [
          ['Single Static RP', 'None (SPOF)', 'None', 'Yes', 'Lab / single-router edge only'],
          ['Auto-RP (`224.0.1.39/40`)', '60–180s (hold-time)', 'Dense-mode flooding', 'No (IPv4 only)', 'Legacy Cisco campuses; avoid in greenfield'],
          ['BSR (RFC 5059)', '60–180s (C-RP hold)', 'PIM hop-by-hop', 'Yes', 'Multi-vendor RP load-sharing where BSR timer acceptable'],
          ['MSDP Anycast-RP', 'Sub-second (IGP + BFD)', 'MSDP (`TCP/639`) SA mesh', 'No (IPv4 only)', 'Dual/quad-core IPv4 enterprise campuses & inter-AS'],
          ['RFC 4610 PIM Anycast-RP', 'Sub-second (IGP + BFD)', 'PIM Register relay', 'Yes (IPv4 & IPv6)', 'Greenfield dual-stack IOS-XE cores without MSDP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'MSDP session is `Up` between `Core-1` and `Core-2`, yet `show ip msdp sa-cache` stays empty (`0 entries`) while sources are actively sending to `Core-1`',
          causes: [
            '`ip msdp originator-id Loopback0` is missing, so SA packets carry the shared Anycast IP (`10.255.255.100`) as RP address and `Core-2` rejects them because `10.255.255.100` matches its own local RP IP (RPF/loop drop).',
            'MSDP peer RPF check fails because the remote peer IP (`10.255.0.2`) lacks a valid BGP/IGP/mesh-group RPF match (for instance, different AS numbers without eBGP path or omitted `ip msdp mesh-group`).'
          ],
          resolution: [
            'Verify `show ip msdp peer 10.255.0.2` counters (`RPF failures`, `SA messages filtered`).',
            'Add `ip msdp originator-id Loopback0` and `ip msdp mesh-group CORE_ANYCAST <peer>` on both core switches.'
          ]
        },
        {
          symptom:
            'After adding BSR `ip pim bsr-candidate`, a rogue branch switch starts acting as RP and breaks production Anycast-RP',
          causes: [
            'Router without `ip pim rp-address <anycast> override` prefers dynamically learned BSR RP mappings over static RP entries, or `ip pim bsr-border` was omitted on WAN/access edge links.'
          ],
          resolution: [
            'Configure `ip pim bsr-border` on all WAN, partner, and untrusted campus boundaries.',
            'Add `override` keyword (`ip pim rp-address 10.255.255.100 override`) or disable BSR/Auto-RP completely in static Anycast-RP deployments.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does MSDP Anycast-RP fail silently unless `ip msdp originator-id Loopback0` is configured on both core RPs?',
          a: 'By default, an RP stamps its own RP IP (the shared Anycast `/32`, e.g., `10.255.255.100`) inside the MSDP SA TLV RP-address field. When `Core-2` receives that SA, it sees its own local RP IP `10.255.255.100` as the originator and discards the SA to prevent loops. Setting `originator-id Loopback0` substitutes each RP’s unique `Loopback0` IP (`10.255.0.1` vs `10.255.0.2`), passing peer RPF validation.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare how failover speed differs between BSR candidate-RP redundancy and Anycast-RP when a primary core switch crashes.',
          a: 'BSR detects an active RP crash only after the Candidate-RP Advertisement Hold-Time expires (default `150` seconds) and then floods a new RP-Set across the domain, causing a multi-minute multicast blackhole for new joins. Anycast-RP delegates failover entirely to the unicast IGP (`OSPF`/`IS-IS` + `BFD`), reconverging the shared `/32` RP route to the surviving core in sub-second time while existing `(S,G)` SPT trees continue unaffected.',
          difficulty: 'Senior'
        },
        {
          q: 'When would you choose RFC 4610 PIM Anycast-RP over MSDP Anycast-RP, and when does MSDP remain mandatory?',
          a: 'Choose RFC 4610 PIM Anycast-RP inside a single autonomous enterprise core (including IPv6!) because it eliminates TCP/639 MSDP peering, SA-cache memory, and MSDP RPF troubleshooting—the RP simply clones PIM Registers to peer RPs in its `ip pim anycast-rp` list. MSDP remains mandatory when exchanging `(S,G)` source announcements across separate PIM domains or distinct ASNs where no shared Anycast-RP set exists.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must an engineer configure `ip msdp cache-sa-state` on Anycast-RP peers even though it increases control-plane memory?',
          a: 'MSDP sends periodic SA announcements only every ~60 seconds. Without `cache-sa-state`, if an LHR sends a new `(*,G)` Join to `Core-2` 5 seconds after `Core-1` sent an SA for an existing active source, `Core-2` discards the SA and stalls the receiver for up to 55 seconds until the next SA refresh. Caching SA state lets `Core-2` generate an `(S,G)` Join immediately upon receiving `(*,G)`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Deploy Dual-Core MSDP Anycast-RP & Validate Asymmetric FHR/LHR Registration',
        objectives: [
          'Build an Anycast `/32` RP shared across two cores with unique `Loopback0` MSDP peering.',
          'Prove that an FHR registering on Core-1 bridges to an LHR joined on Core-2 via MSDP SA cache.'
        ],
        steps: [
          'Configure `Loopback10` (`10.255.255.100/32`) on `Core-1` and `Core-2`, advertise into OSPF, and enable `ip pim rp-address 10.255.255.100` globally.',
          'Bring up `ip msdp peer` between `Loopback0` addresses with `originator-id Loopback0`, `mesh-group`, and `cache-sa-state`.',
          'Send a test stream from behind `Core-1` to a receiver behind `Core-2` and verify `show ip msdp sa-cache` and `show ip mroute`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring MSDP',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/configuring___msdp.html'
        },
        {
          label: 'RFC 4610: Anycast-RP Using Protocol Independent Multicast (PIM)',
          url: 'https://www.rfc-editor.org/info/rfc4610/'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring Basic IP Multicast Routing',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/configuring_basic_ip___multicast_routing.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 4. rt-mcast-ssm-bidir-pim
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-mcast-ssm-bidir-pim',
      title: 'Source-Specific Multicast (`SSM 232.0.0.0/8`), BiDir-PIM DF Election & Removing Shared-Tree RP Dependencies',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate ASM shared-tree fragility and `(S,G)` TCAM exhaustion at scale by choosing correctly between SSM (`RFC 4607`) for known-source broadcasts and BiDir-PIM (`RFC 5015`) with DF election for many-to-many fabrics.',
      tags: [
        'IOS-XE 17.15',
        'SSM',
        'RFC 4607',
        'BiDir-PIM',
        'DF Election',
        'IGMPv3',
        'TCAM Scale'
      ],
      overview:
        'Traditional PIM-SM Any-Source Multicast (ASM) carries twin scaling headaches: one-to-many distribution (IPTV, market data feeds) incurs unnecessary RP registration and shared-tree overhead, while many-to-many workloads (financial trading floors, VXLAN/ACI underlay BUM replication, distributed telemetry) explode `(S,G)` hardware state across core switches (`N sources * M groups`). Source-Specific Multicast (SSM, RFC 4607) eliminates RPs and `(*,G)` trees altogether by anchoring receivers directly to `(S,G)` via IGMPv3/MLDv2. Conversely, Bidirectional PIM (BiDir-PIM) eliminates `(S,G)` trees completely, keeping ONLY shared `(*,G)` trees governed by per-link Designated Forwarder (DF) elections.',
      keyConcepts: [
        {
          term: 'Source-Specific Multicast (SSM, `232.0.0.0/8` / `FF3x::/32`)',
          detail:
            'In SSM, every multicast channel is uniquely identified by `(S,G)` (`Source + Group`). Receivers learn Source `S` out-of-band (via SDP, REST, or app directory) and signal `IGMPv3 INCLUDE(S,G)` directly to the LHR, which builds a shortest-path `(S,G)` tree straight to `S`—completely bypassing RPs, MSDP, PIM Registers, and `(*,G)` shared trees.'
        },
        {
          term: 'IGMPv3 Requirement & Legacy IGMPv2 SSM-Mapping Workaround',
          detail:
            'Because IGMPv2 cannot encode a source IP `S`, legacy IGMPv2 receivers joining `232.x.x.x` fail silently unless the LHR translates IGMPv2 reports via `ip igmp ssm-map` (static prefix/DNS lookup mapping `G -> S`). Note: never add an RP for `232.0.0.0/8`—IOS-XE rejects RP state for SSM ranges (`ip pim ssm default` or `ip pim ssm range <acl>`).'
        },
        {
          term: 'Bidirectional PIM (`BiDir-PIM`, RFC 5015) `(*,G)`-Only Forwarding',
          detail:
            'BiDir-PIM enables bidirectional traffic flow up AND down a single `(*,G)` tree rooted at the RP (or Anycast-RP / Phantom RP). Sources never trigger PIM Registers and LHRs never perform SPT switchover—every core switch holds just `1` `(*,G)` mroute per group even with `5,000` active senders, avoiding `(S,G)` TCAM exhaustion.'
        },
        {
          term: 'BiDir-PIM Designated Forwarder (DF) Election (`Offer / Winner / Backoff`)',
          detail:
            'Because `(*,G)` in BiDir-PIM accepts traffic from sources without RPF source-specific checks, loops on shared Ethernet segments are prevented by electing exactly ONE Designated Forwarder (DF) per RP per link. Routers exchange PIM DF Offer/Winner control packets comparing `(AD to RP, Metric to RP, Highest IP)`. Only the DF forwards packets onto the upstream direction toward the RP.'
        },
        {
          term: 'BiDir-PIM "Phantom RP" Redundancy Pattern',
          detail:
            'Because BiDir-PIM does NOT use PIM Register messages, classic MSDP Anycast-RP cannot work for BiDir-PIM! Instead, architects deploy a **Phantom RP**: `Core-1` advertises a `/30` loopback containing the RP IP (e.g., `10.255.255.2/30`, RP=`10.255.255.1`), while `Core-2` advertises a less-specific `/29` (`10.255.255.2/29`). The RP address `.1` exists on neither router directly—yet all traffic flows symmetrically toward the winning longest-prefix core without needing MSDP.'
        }
      ],
      architectureDetails: [
        'Preconditions: For SSM, enable `ip igmp version 3` on every receiver SVI/L3 port and `ip pim ssm default` (or custom ACL if extending SSM into `239.x.x.x`) identically on all routers. For BiDir-PIM, enable `ip pim bidir-enable` globally on EVERY PIM router in the domain (mixing non-BiDir routers in a BiDir transit path breaks DF election and drops/loops traffic).',
        'Platform Limits: Catalyst 9300/9500/9600 (`IOS-XE 17.x`) and Catalyst 8000/ASR1K support SSM natively across hardware and QFP; verify `BiDir-PIM` hardware support explicitly by SKU/ASIC (`C9500/C9600/C9300X` vs restricted branch `C9200/C9200L` which may omit or software-punt BiDir!). Also remember BiDir-PIM cannot share the exact same RP IP cleanly with standard ASM MSDP Anycast-RP.',
        'Operational Risk Warning: Deploying `ip pim ssm range <acl>` inconsistently (e.g., `239.100.0.0/16` configured as SSM on LHRs while core routers treat `239.100.0.0/16` as ASM) causes the LHR to send `(S,G)` Joins that core routers accept without RP alignment—or fail if mixed with `(*,G)` receivers. Likewise, enabling BiDir on only half the hops causes silent DF election failures (`RPF`/`DF` blackholes).',
        'Deterministic Rollback: Snapshot `show ip pim rp mapping`, `show ip pim interface df`, and `show ip igmp groups` prior to policy edits. Revert custom SSM ACLs back to `ip pim ssm default` and verify IGMPv3/SSM-map cleanup; revert BiDir test groups cleanly by restoring `no ip pim rp-address <bidir-rp> bidir` before removing `ip pim bidir-enable`.'
      ],
      cliConfigs: [
        {
          title: 'SSM (`232/8` + Custom Range) with IGMPv3 & BiDir-PIM + DF Configuration',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9600)',
          code: `! === 1. SSM Deployment (Zero RP Required) ===
ip multicast-routing
ip pim ssm range SSM_GROUPS
!
ip access-list standard SSM_GROUPS
 permit 232.0.0.0 0.255.255.255
 permit 239.232.0.0 0.0.255.255
!
interface Vlan150
 description Video / Market Data Receivers
 ip address 10.150.0.2 255.255.255.0
 ip pim sparse-mode
 ip igmp version 3
! Legacy IGMPv2 fallback mapping for non-v3 devices:
! ip igmp ssm-map enable
! ip igmp ssm-map static SSM_SRC_ACL 172.16.80.10
!
! === 2. BiDir-PIM Deployment (Many-to-Many (*,G) Only) ===
ip pim bidir-enable
ip pim rp-address 10.255.255.1 BIDIR_GROUPS bidir
ip access-list standard BIDIR_GROUPS
 permit 239.200.0.0 0.0.255.255`
        },
        {
          title: 'Verify SSM Channel State, BiDir DF Winner & SSM-Map Status',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9600)',
          code: `show ip mroute 232.10.10.5
show ip igmp groups 232.10.10.5 detail
show ip pim interface df
show ip pim rp mapping
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500# show ip mroute 232.10.10.5
! (172.16.80.10, 232.10.10.5), 03:18:44/00:02:49, flags: sTIZ
!   Incoming interface: TenGigabitEthernet1/0/1, RPF nbr 10.255.1.2
!   Outgoing interface list:
!     Vlan150, Forward/Sparse, 03:18:44/00:02:49
!
! Core-9500# show ip pim interface df
! * implies this system is the DF
! Interface                RP               DF Winner        Metric     Uptime
! TenGigabitEthernet1/0/1  10.255.255.1     *10.255.1.1      110/2      14d02h
! Vlan150                  10.255.255.1     *10.150.0.2      110/1      14d02h`
        }
      ],
      expected:
        'Simulated evidence: `show ip mroute 232.10.10.5` confirms native SSM `(S,G)` state (`flags: sTIZ`, where `s` = SSM and zero `(*,G)` exists), while `show ip pim interface df` confirms `Core-9500` (`*10.255.1.1` / `*10.150.0.2`) elected as BiDir Designated Forwarder for `10.255.255.1`.',
      comparisonTable: {
        title: 'PIM-SM (ASM) vs SSM vs BiDir-PIM Architecture Matrix',
        headers: ['Design Dimension', 'PIM-SM (ASM)', 'PIM-SSM (RFC 4607)', 'BiDir-PIM (RFC 5015)'],
        rows: [
          ['Tree Types Maintained', '`(*,G)` RPT + `(S,G)` SPT', '`(S,G)` SPT only', '`(*,G)` Shared Tree only'],
          ['RP & MSDP Needed?', 'Yes (RP + MSDP/4610 for HA)', 'No (zero RP, zero MSDP)', 'Yes (RP / Phantom RP; no MSDP)'],
          ['PIM Register Encapsulation', 'Yes (FHR -> RP)', 'No', 'No (always native `(*,G)` upstream)'],
          ['Host Signaling Required', 'IGMPv2 or IGMPv3', 'IGMPv3 (`INCLUDE`) or `ssm-map`', 'IGMPv2 or IGMPv3'],
          ['Ideal Workload Scale', 'General campus ASM (<5K `(S,G)`)', '1-to-Many Video/Market Data (zero RP attack surface)', 'Many-to-Many (Trading, VXLAN/ACI IPN, N>1000 senders)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Receivers send IGMP joins for `232.10.10.5` (`SSM`), yet `show ip mroute` shows zero state and video fails to start',
          causes: [
            'The receiver application or OS still sends IGMPv2 `(*,G)` Membership Reports (`232.10.10.5`), which IOS-XE ignores for SSM ranges unless `ip igmp ssm-map` translates group `G` to Source `S`.',
            'Interface IGMP version remained at default `v2` (`show ip igmp interface` confirms) or `ip pim ssm default` was omitted on an older IOS/IOS-XE configuration.'
          ],
          resolution: [
            'Check `show ip igmp interface <if>` and `show ip igmp groups detail` to see whether `Flags: v3` vs `v2` reports arrive.',
            'Enable `ip igmp version 3` on the receiver SVI and fix host NIC IGMPv3 stack, or configure `ip igmp ssm-map static` as a documented bridge for legacy IGMPv2 endpoints.'
          ]
        },
        {
          symptom:
            'In a BiDir-PIM fabric, traffic from a source reaches the RP cleanly but stops before reaching a newly connected downstream segment, or loops across a backup link',
          causes: [
            'A transit router or switch along the path lacks `ip pim bidir-enable`, causing it to reject `(*,G)` upstream traffic from non-RPF interfaces or ignore DF election messages.',
            'An engineer configured standard MSDP Anycast-RP instead of a Phantom RP `/30` vs `/29` for BiDir groups.'
          ],
          resolution: [
            'Run `show ip pim interface df` on every hop to verify a single consistent `*DF Winner` per link.',
            'Verify `ip pim bidir-enable` globally on all routers and migrate BiDir RP HA to Phantom RP longest-prefix routing.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does SSM (`232.0.0.0/8`) fundamentally harden multicast security against rogue source spoofing compared to PIM-SM ASM?',
          a: 'In PIM-SM ASM, any rogue host on the network can send packets to `239.10.10.1` and trigger PIM Registers to the RP, hijacking or poisoning every receiver’s `(*,G)` tree. In SSM, receivers explicitly subscribe to `(S,G)` using `IGMPv3 INCLUDE(S,G)`, building a tree strictly toward legitimate Source `S` with zero RP or shared tree—packets from any unauthorized sender `S2` to the same group `G` never match any `(S2,G)` subscription and are dropped at the FHR.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can you not pair BiDir-PIM with MSDP Anycast-RP for Rendezvous Point high availability, and what architecture replaces it?',
          a: 'MSDP Anycast-RP relies on First-Hop Routers encapsulating traffic into PIM Registers to the RP, which triggers MSDP `Source-Active` advertisements between RPs. BiDir-PIM never sends PIM Registers and never builds `(S,G)` state! Instead, BiDir-PIM uses a **Phantom RP**: two core routers advertise overlapping unequal-length subnets (`/30` on Primary, `/29` on Secondary) containing a virtual RP IP that neither router configures on an interface—routing all `(*,G)` traffic deterministically to the longest-prefix core.',
          difficulty: 'Principal'
        },
        {
          q: 'How does BiDir-PIM prevent Layer 2/Layer 3 forwarding loops on `(*,G)` shared trees without using source-based RPF checks?',
          a: 'Standard RPF checks incoming packets against a specific source `S`, which doesn’t exist in BiDir-PIM’s `(*,G)`-only model. Instead, BiDir-PIM runs per-link **Designated Forwarder (DF)** election per RP (`Offer/Winner/Backoff`). On any subnet, only the single winning DF router is permitted to accept downstream frames and forward them upstream toward the RP, breaking all upstream-downstream loops deterministically.',
          difficulty: 'Senior'
        },
        {
          q: 'When migrating an enterprise broadcast app from `239.50.50.50` (ASM) to `232.50.50.50` (SSM), what breaks immediately if legacy field sensors only run IGMPv2?',
          a: 'IGMPv2 Membership Reports cannot specify a Source IP `S`, so IOS-XE discards IGMPv2 joins for `232.0.0.0/8` SSM groups. Until sensors upgrade to IGMPv3 (`224.0.0.22`), you must configure `ip igmp ssm-map enable` and `ip igmp ssm-map static <acl> <source-ip>` on the LHR gateway to synthesize `(S,G)` Joins from incoming IGMPv2 reports.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Contrast PIM-SSM Channel Creation & BiDir-PIM DF Election',
        objectives: [
          'Validate pure `(S,G)` tree construction in `232.0.0.0/8` with zero RP configured.',
          'Observe BiDir-PIM `(*,G)` state and DF election winner across a shared multi-router segment.'
        ],
        steps: [
          'Enable `ip pim ssm default` and `ip igmp version 3` on a receiver SVI; join `(172.16.80.10, 232.10.10.5)` and verify `flags: sTIZ` via `show ip mroute`.',
          'Enable `ip pim bidir-enable` and bind `239.200.0.0/16` to a Phantom RP `/30` vs `/29` across two core routers.',
          'Inspect `show ip pim interface df` and shut down the winning DF uplink to verify seamless DF re-election.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring Source-Specific Multicast (SSM)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/configuring_ssm.html'
        },
        {
          label: 'RFC 4607: Source-Specific Multicast for IP',
          url: 'https://www.rfc-editor.org/info/rfc4607/'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: SSM Channel-Based Filtering for Multicast',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/ip_multicast_optimization__ssm_channel_based_filtering_for_multicast.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 5. rt-mcast-ot-scada-video-tshoot
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-mcast-ot-scada-video-tshoot',
      title: 'Industrial OT SCADA/Video Multicast Troubleshooting: RPF Mismatches, TTL Thresholds, mroute Stalls & Floods',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute systematic L1-to-ASIC triage for broken OT SCADA (CIP/EtherNet-IP/IEC 61850) and IP video multicast across Catalyst 9000 networks—catching TTL=1 defaults, asymmetric RPF failures, `mroute` inactivity stalls, and UADP hardware OIF desyncs.',
      tags: [
        'IOS-XE 17.15',
        'Multicast Troubleshooting',
        'OT SCADA',
        'TTL=1',
        'RPF Failure',
        'UADP FED',
        'Video Multicast'
      ],
      overview:
        'Troubleshooting production multicast fails catastrophically when engineers treat it like unicast IP (`ping` and `traceroute` never reveal multicast forwarding state). Across industrial OT plants (Allen-Bradley EtherNet/IP Class 1 I/O, IEC 61850 MMS, SCADA historians) and physical security IP camera networks, four distinct failure classes dominate: encoders/PLCs transmitting IP packets with `TTL=1` (dropped at the first L3 gateway), asymmetric firewall/WAN routing triggering silent RPF drops, bursty telemetry hitting the 3-minute `(S,G)` expiration timer (`mroute` stall), and UADP hardware replication (`OIF`) desynchronization or snooping floods saturating 100 Mbps PLC NICs.',
      keyConcepts: [
        {
          term: 'The `TTL=1` & `ip pim multicast-boundary` Threshold Trap',
          detail:
            'Many OT PLCs, IP cameras, and RTP encoders ship with default IP header `TTL=1` to keep traffic within a local subnet. When traffic hits an L3 SVI, IOS-XE decrements TTL to `0` and drops the packet silently (before PIM Register or routing!). Conversely, setting `ip multicast ttl-threshold <n>` on an interface deliberately drops transit multicast whose remaining TTL is below `<n>`—useful for containment, fatal if left misconfigured.'
        },
        {
          term: 'Asymmetric Routing & RPF Failure Signatures (`RPF failed` Counters)',
          detail:
            'If unicast traffic from a SCADA server goes through a stateful firewall (`FW1`) while multicast flows through a bypass core link (`R2`), `R2` receives multicast on an interface that disagrees with its unicast RIB (`FW1`). `show ip mroute count` reveals incrementing `RPF failed` packet counters while `show ip rpf <source>` pinpoints the exact asymmetric interface mismatch.'
        },
        {
          term: '3-Minute `(S,G)` Inactivity Aging & Bursty SCADA Stalls',
          detail:
            'PIM-SM expires inactive `(S,G)` state after 180 seconds (`00:03:00`) if packet rate drops to zero. Low-frequency OT telemetry (e.g., 1 burst every 4 minutes) tears down the `(S,G)` SPT between bursts, forcing the FHR to re-register through the RP and re-trigger SPT switchover on every transmission—frequently dropping the first 1–2 UDP frames during switchover.'
        },
        {
          term: 'Hardware ASIC vs Control-Plane Desync (`FED` OIF Audit)',
          detail:
            'On Catalyst 9300/9500 UADP switches, `show ip mroute` shows control-plane intent, whereas `show platform software fed switch active ip multicast groups` reveals the actual programmed ASIC replication index (`RI`) and `OIF` port mask. A missing `OIF` or `CPU` flag in FED explains why hardware drops or CPU-punts a stream that looks healthy in the RIB.'
        },
        {
          term: 'Standard `mtrace` & Active `igmp join-group` Isolation Workflow',
          detail:
            'Never wait for end-users to test cameras. Configure a temporary `ip igmp join-group <group>` (or `mtrace <src> <dst> <group>` hop-by-hop query) on the LHR SVI to force a router-originated join, isolate whether the break lies at L3 PIM (`FHR -> RP -> LHR`) or L2 access (`LHR -> IGMP Snooping -> Receiver`), and clean up immediately afterward.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before troubleshooting a live OT/Video incident, verify exact `(Source IP, Group IP, VLAN ID)`, confirm whether receivers use IGMPv2 or IGMPv3, and capture a baseline `show ip mroute <group> count` over 10 seconds to separate zero-ingress from RPF-drop vs OIF-missing states.',
        'Platform Limits: Catalyst 9200/9300 access switches connected to legacy `100 Mbps` half/full-duplex PLCs cannot absorb flooded multi-megabit video streams—always verify `show interfaces` input/output drops alongside IGMP snooping. Note also that `ip igmp join-group` punts matched multicast packets to the switch CPU (`fast-switched/process`), so NEVER leave `ip igmp join-group` active on a high-bitrate (>5–10 Mbps) core SVI—use `ip igmp static-group` instead for hardware-only OIF testing!',
        'Operational Risk Warning: Disabling IGMP snooping globally (`no ip igmp snooping`) to "fix" missing multicast in an OT plant floods every camera/video stream across all 100M PLC ports, frequently crashing embedded PLC Ethernet stacks (`EtherNet/IP` watchdog faults) and halting production lines.',
        'Deterministic Rollback: Remove any temporary `ip igmp join-group`, `ip igmp static-group`, or `ip mroute` diagnostic overrides immediately after isolating the hop (`no ip igmp static-group <g>`). Restore any modified `ttl-threshold` or `multicast-boundary` ACLs from pre-change snapshots.'
      ],
      cliConfigs: [
        {
          title: 'Safe L3 Multicast Pinning (`static-group` vs `join-group`) & Boundary Containment',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Hardware-Only Multicast OIF Test (Never Punches CPU!) ===
interface Vlan160
 description OT Camera Receiver VLAN
 ip address 10.160.0.2 255.255.255.0
 ip pim sparse-mode
 ! Use static-group for high-rate video testing (forwards in ASIC, zero CPU punt)
 ! ip igmp static-group 239.160.10.20 source 10.200.5.50
!
! === 2. Containment: Keep Site-Local Multicast Out of WAN Uplinks ===
ip access-list standard OT_LOCAL_SCOPE
 deny   239.160.0.0 0.0.255.255
 permit any
!
interface TenGigabitEthernet1/0/1
 description WAN Core Trunk
 ip multicast boundary OT_LOCAL_SCOPE
! Optional: drop streams with TTL <= 2 before crossing WAN
! ip multicast ttl-threshold 3`
        },
        {
          title: 'End-to-End Multicast Triage CLI Sequence & Simulated Fault Signatures',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `show ip rpf 10.200.5.50
show ip mroute 239.160.10.20 count
show ip mroute 239.160.10.20 active
show platform software fed switch active ip multicast groups 239.160.10.20
show ip igmp snooping groups vlan 160
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Plant-Core# show ip mroute 239.160.10.20 count
! IP Multicast Statistics
! 12 routes using 6432 bytes of memory
! 4 groups, 2.00 average sources per group
! Forwarding Counts: Pkt Count/Pkts per second/Avg Pkt Size/Kilobits per second
! Other counts: Total/RPF failed/Other drops(OIF-null, rate-limit etc)
!
! Group: 239.160.10.20, Source count: 1, Packets forwarded: 14, Packets received: 4820
!   RP-tree: Forwarding: 0/0/0/0, Other: 0/0/0
!   Source: 10.200.5.50/32, Forwarding: 14/0/1316/0, Other: 4806/4806/0
!
! ^^^ Evidence: 4806 of 4820 packets hit "RPF failed" (Other: Total/RPF failed/Other)!`
        }
      ],
      expected:
        'Simulated evidence: `show ip mroute 239.160.10.20 count` exposes `4806` `RPF failed` discards out of `4820` received packets from `10.200.5.50`, pinpointing asymmetric pathing before checking downstream IGMP snooping or camera endpoints.',
      comparisonTable: {
        title: 'Multicast Outage Symptom-to-Root-Cause Triage Matrix',
        headers: ['Observed Symptom', 'Primary Diagnostic Command', 'Root Cause Signature', 'Targeted Remediation'],
        rows: [
          ['FHR never creates `(S,G)` despite encoder sending', 'SPAN/EPC on FHR ingress port', 'Source IP packet has `TTL=1`', 'Increase encoder/PLC IP `TTL >= 16`'],
          ['`Packets received` rises, `Forwarding` = 0', '`show ip mroute <g> count`', '`RPF failed` column incrementing', 'Fix IGP symmetry or add `ip mroute` override'],
          ['`(S,G)` exists, `OIF` = empty (`Null`)', '`show ip mroute <g>` / `show ip igmp groups`', 'No LHR receiver join or `boundary` ACL block', 'Fix IGMP querier/version or `multicast boundary`'],
          ['`OIF` lists `Vlan160`, receivers get nothing', '`show ip igmp snooping groups vlan 160`', 'Missing `mrouter` port or `239.0.0.x` MAC clash', 'Fix PIM/Querier or renumber out of `x.0.0.y`'],
          ['Control plane OK, ASIC drops frames', '`show platform software fed ... multicast`', 'UADP FED `OIF` or `RI` hardware mismatch', 'Check SDM scale or clear stale group']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A 10 Mbps H.264 surveillance camera stream (`TTL=16`) arrives at FHR `Vlan10`, `show ip mroute` shows `(10.200.5.50, 239.160.10.20)` with `0 packets forwarded`, and FHR CPU spikes to 70%',
          causes: [
            'An engineer configured `ip igmp join-group 239.160.10.20` on a core SVI during troubleshooting and forgot to remove it, forcing UADP ASICs to punt all 10 Mbps of UDP frames to the switch CPU.',
            'Or `ip multicast boundary` / `ip pim register-rate-limit` is misconfigured on the FHR.'
          ],
          resolution: [
            'Inspect `show running-config | include join-group` and `show processes cpu platform sorted`.',
            'Replace `ip igmp join-group` immediately with `ip igmp static-group` (ASIC-switched only) whenever simulating receivers on high-rate streams.'
          ]
        },
        {
          symptom:
            'EtherNet/IP multicast I/O packets from a Rockwell PLC cross an L2 trunk cleanly yet vanish completely when routed across an L3 distribution boundary',
          causes: [
            'Factory-default EtherNet/IP Class 1 multicast packets emit with IP `TTL=1` (`1` hop limit), so the L3 SVI decrements TTL to `0` and drops them silently.',
            'Or the PLC multicast address falls in `239.192.x.x` blocked by a site `ip multicast boundary` ACL.'
          ],
          resolution: [
            'Run Embedded Packet Capture (`monitor capture`) on the PLC ingress switchport to inspect exact IP `TTL` and destination group.',
            'Adjust the PLC/adapter multicast `TTL` parameter (`>= 8`) or switch the I/O connection from Multicast to Unicast.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can running `ip igmp join-group 239.160.10.20` on a Catalyst 9500 core SVI to test a 150 Mbps video stream degrade routing CPU, and what command tests safely in hardware?',
          a: '`ip igmp join-group` turns the switch itself into an IP receiver, instructing the UADP ASIC to punt every matching packet up the CPU interface (`process-switched`) so the switch can answer pings/sockets. On high-rate video or market data streams, this saturates CoPP multicast punt queues and drops control traffic. Always use `ip igmp static-group <group>` instead, which populates the hardware `OIF` port mask cleanly without CPU punting.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prove in 15 seconds from IOS-XE CLI whether zero multicast throughput stems from an asymmetric firewall path versus a missing downstream IGMP join?',
          a: 'Run `show ip mroute <group> count` and compare `Other: RPF failed` against `OIF` state. If `RPF failed` increments rapidly alongside `Packets received`, packets are arriving on the wrong ingress interface due to unicast/multicast asymmetry (`show ip rpf <src>` pinpoints where). If `RPF failed` is `0` and `Packets received` increments while `Outgoing interface list` is `Null`, the upstream path is fine and the downstream IGMP receiver/snooping path failed.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do industrial OT SCADA and IP video cameras frequently work inside a single VLAN yet fail across a single L3 routed hop even when PIM-SM and RP are 100% healthy?',
          a: 'Many OT PLC protocols (EtherNet/IP Class 1 I/O) and IP cameras default to IP `TTL=1` so local multicast never leaks outside the cell. When packets hit an L3 SVI, IOS-XE decrements TTL from `1` to `0` and discards them before PIM Register or forwarding occurs—and since `TTL=1` drops don’t generate `(S,G)` mroute state, only ingress packet capture reveals the `ttl 1` header.',
          difficulty: 'Senior'
        },
        {
          q: 'What does `mtrace <source> <receiver> <group>` diagnose that standard ICMP `traceroute` completely misses?',
          a: 'Standard `traceroute` follows the forward unicast path from source to destination. `mtrace` walks **backward** along the active multicast tree from the Last-Hop Router (`receiver`) toward the `source` using IGMP Traceroute Query/Response packets, reporting per-hop RPF neighbors, PIM/IGMP protocols, TTL thresholds, and exact per-hop packet loss or forwarding errors.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Diagnose Simulated TTL=1, Asymmetric RPF & `static-group` Multicast Failures',
        objectives: [
          'Distinguish `RPF failed` packet drops from `Null OIF` drops using `show ip mroute count`.',
          'Validate ASIC-only receiver simulation using `ip igmp static-group` without CPU punting.'
        ],
        steps: [
          'Inject an asymmetric static unicast route on a transit router so `show ip rpf` disagrees with the actual multicast ingress link.',
          'Observe `RPF failed` counters climbing in `show ip mroute <g> count`, then correct via `ip mroute` and confirm `Forwarding` counters climb.',
          'Apply `ip igmp static-group` on an isolated SVI and confirm hardware `OIF` activation via `show platform software fed ... multicast`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Troubleshooting IP Multicast',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/troubleshooting_ip_multicast.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: IP Multicast Routing Technology Overview',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/ip_multicast_routing___technology_overview.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 6. rt-qos-trust-dscp-cos-boundary
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-qos-trust-dscp-cos-boundary',
      title: 'Enterprise QoS Trust Boundaries (Phone/AP/Switch), DSCP-to-CoS Mapping & Catalyst 9000 Table-Maps',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Enforce zero-trust QoS perimeter boundaries across Catalyst 9000 closets using MQC `trust device`, Auto-QoS/RFC 8325 AP mappings, and `table-map` DSCP/CoS translation—eliminating legacy `mls qos` traps.',
      tags: [
        'IOS-XE 17.15',
        'QoS',
        'Trust Boundary',
        'DSCP',
        'CoS',
        'Table-Map',
        'RFC 8325',
        'Catalyst 9300'
      ],
      overview:
        'Quality of Service collapses the moment an access switch either wipes legitimate voice/video markings at an AP trunk or trusts arbitrary `DSCP 46 (EF)` tags generated by an unmanaged workstation. Unlike legacy Catalyst 3750/4500 platforms that relied on global `mls qos` and `mls qos trust`, Catalyst 9000 IOS-XE runs exclusively on Modular QoS CLI (MQC) with `table-map` policies. Architects must place explicit trust boundaries per device role—untrusted PC ports (remark to `DSCP 0`), conditional CDP/LLDP-MED IP Phone ports (`trust device cisco-phone`), wireless AP trunks preserving DSCP/WMM markings (RFC 8325), and `table-map` conversions between 6-bit L3 DSCP and 3-bit L2 `802.1p CoS` across trunks.',
      keyConcepts: [
        {
          term: 'Conditional vs Unconditional QoS Trust Boundaries',
          detail:
            'PCs and IoT endpoints are **untrusted**—ingress `service-policy` resets incoming DSCP/CoS to `0` (`default`) or classifies trusted local softphones by destination IP/port ACLs. IP phones behind a PC daisy-chain use conditional trust (`trust device cisco-phone` or `cts`/`LLDP-MED`), trusting `CoS 5`/`DSCP 46` ONLY from the phone voice VLAN while scrubbing PC data VLAN traffic to `0`. Wireless APs and inter-switch trunks use unconditional `trust dscp`.'
        },
        {
          term: 'IOS-XE MQC Replacement of Legacy `mls qos`',
          detail:
            'On Catalyst 9000 (`UADP 2.0/3.0`), `mls qos` commands do not exist. By default (with NO QoS policy attached), Catalyst 9000 switches preserve incoming DSCP values untouched across L2/L3 hops (`trust` is implicit unless remarked) while still honoring default queue scheduling (`CS6`/`EF`). Attaching an explicit MQC ingress `service-policy` establishes enforceable trust boundaries and metering.'
        },
        {
          term: 'DSCP-to-CoS & CoS-to-DSCP `table-map` Mechanics',
          detail:
            'DSCP uses 6 bits (`0–63`), whereas `802.1Q` `CoS` uses only 3 bits (`0–7`). By default, DSCP’s top 3 bits (IP Precedence `DSCP >> 3`) map to CoS: `EF (46)` -> `CoS 5`, `AF41 (34)` -> `CoS 4`, `CS6 (48)` -> `CoS 6`, `AF21 (18)` -> `CoS 2`. Explicit `table-map` policies override default translations (e.g., mapping `AF31/CS3` SIP signaling `DSCP 24/26` cleanly to `CoS 3` or mapping non-standard vendor marks onto enterprise PHBs).'
        },
        {
          term: 'Wireless AP Trunks & RFC 8325 WMM Alignment',
          detail:
            'Because Cisco Catalyst 9100 APs encapsulate client Wi-Fi frames inside CAPWAP (`UDP 5246/5247`), the access switch port connecting the AP sees only outer IP headers (`DSCP`) and outer Ethernet `CoS`. Aligning WMM Access Categories (`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`) per RFC 8325 on the 9800 WLC and applying `trust dscp` on AP switchports prevents voice degradation over wireless.'
        },
        {
          term: 'Control-Plane Protection (`CS6/CS7` Trust Discipline)',
          detail:
            'Never blanket-remark `DSCP 48 (CS6)` or `DSCP 56 (CS7)` to `0` on routing/infrastructure trunks—OSPF, BGP, BFD, and PIM hellos use `CS6` (`IPP 6`) to survive link congestion. Conversely, scrub any user-originated `CS6/CS7` at access ports down to `DSCP 0` so workstations cannot inject frames into network-control queues.'
        }
      ],
      architectureDetails: [
        'Preconditions: Document exact enterprise PHB matrix (`EF 46` Voice, `CS4 32`/`AF41 34` Interactive Video, `CS3 24`/`AF31 26` Signaling, `AF21 18` Transactional Data, `CS1 8` Scavenger, `DF 0` Best-Effort), verify CDP/LLDP is operational on IP Phone ports, and check `auto qos` vs custom MQC templates before mass switchport rollout.',
        'Platform Limits: Catalyst 9200/9300 UADP hardware shares QoS policy TCAM labels across interfaces sharing the exact same `policy-map`—avoid creating per-port unique policy-maps that exhaust hardware QoS label tables! Also remember untagged native VLAN traffic on 802.1Q trunks has NO `802.1Q` header and therefore carries ZERO `CoS` bits—rely on `DSCP` across routed/trunk links rather than `CoS`.',
        'Operational Risk Warning: Applying an ingress "scrub-all-to-DSCP-0" policy blindly onto an AP trunk or uplink port-channel strips every Teams/VoIP/CAPWAP QoS tag site-wide before traffic ever reaches the WAN router. Conversely, leaving access ports completely untrusted with `EF` policer absent enables a single rogue client or misconfigured media player to starve voice queues.',
        'Deterministic Rollback: Save pre-change `show running-config` and `show policy-map interface` counters. Roll back an incorrect port trust policy cleanly via `interface range ...` -> `no service-policy input <policy-name>` (never delete the global `policy-map` object until detached from all interfaces!).'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 MQC Trust Boundaries: Untrusted PC, Phone+PC & AP Trunk',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Table-Map: Scrub Untrusted DSCP to Default (0) ===
table-map SCRUB_TO_DEFAULT
 default copy
! Or strict zeroing via policy-map class-default: set dscp default
!
table-map DSCP_TO_COS_CORP
 map from 46 to 5
 map from 34,32 to 4
 map from 26,24 to 3
 map from 18 to 2
 map from 8 to 1
 default copy
!
! === 2. Untrusted Endpoint Policy (Scrub PC DSCP, Police Rogue EF) ===
policy-map PM_UNTRUSTED_ACCESS
 class class-default
  set dscp default
  set cos 0
!
! === 3. Conditional Trust Policy for Cisco Phone + PC ===
policy-map PM_PHONE_TRUST
 class class-default
  trust device cisco-phone
  set dscp dscp table SCRUB_TO_DEFAULT
!
! === 4. Wireless AP & Inter-Switch Uplink Trust ===
policy-map PM_TRUST_DSCP
 class class-default
  trust dscp
!
interface GigabitEthernet1/0/10
 description Desk Port - IP Phone + Corporate PC
 switchport access vlan 10
 switchport voice vlan 110
 service-policy input PM_PHONE_TRUST
!
interface TenGigabitEthernet1/0/1
 description Catalyst 9130 AP Port (CAPWAP DSCP Preserved)
 switchport mode access
 switchport access vlan 130
 service-policy input PM_TRUST_DSCP`
        },
        {
          title: 'Verify Active Trust Boundary, Table-Maps & MQC Marking Counters',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `show policy-map interface GigabitEthernet1/0/10 input
show policy-map interface TenGigabitEthernet1/0/1 input
show table-map DSCP_TO_COS_CORP
show cdp neighbors GigabitEthernet1/0/10 detail | include Device ID|Platform
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Access-SW1# show policy-map interface GigabitEthernet1/0/10 input
!  GigabitEthernet1/0/10
!
!   Service-policy input: PM_PHONE_TRUST
!     Class-map: class-default (match-any)
!       184920 packets
!       Match: any
!       QoS Set
!         dscp dscp table SCRUB_TO_DEFAULT
!       Device Trust: cisco-phone (Trusted via CDP: SEP001EBD441122)
!         Trusted markings preserved on Voice VLAN 110`
        }
      ],
      expected:
        'Simulated evidence: `show policy-map interface GigabitEthernet1/0/10 input` verifies conditional `Device Trust: cisco-phone` actively authenticated via CDP (`SEP001EBD441122`) preserving voice markings on VLAN 110 while untrusted ports scrub rogue markings via `PM_UNTRUSTED_ACCESS`.',
      comparisonTable: {
        title: 'Enterprise QoS Trust Boundary Matrix (Catalyst 9000 IOS-XE)',
        headers: ['Port Role', 'Recommended MQC Trust', 'Fallback if Device Missing', 'Primary Risk if Misconfigured'],
        rows: [
          ['Standard User / Printer PC', 'Untrusted (`set dscp default`)', 'N/A', 'Workstation spoofs `EF 46` / `CS6 48` starving voice/control'],
          ['IP Phone + Daisy-Chained PC', 'Conditional (`trust device cisco-phone`)', 'Untrusted (scrubs to `0`)', 'Static `trust cos` without CDP lets PC spoof `CoS 5`'],
          ['Enterprise Wi-Fi AP (CAPWAP)', '`trust dscp` (`PM_TRUST_DSCP`)', 'Preserve DSCP on AP VLAN', 'Untrusted scrub erases RFC 8325 WMM priorities'],
          ['L2 802.1Q / L3 Switch Uplinks', '`trust dscp` (preserve PHBs)', 'N/A', 'Untagged native VLAN lacks `CoS` bits (must trust `DSCP`)'],
          ['Teams Softphone on Trusted PC', 'L3/L4 ACL classification + policer', 'Scrub unmarked traffic', 'Blind `trust dscp` exposes entire PC to DSCP spoofing']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Users on Catalyst 9130 APs report choppy Microsoft Teams audio on wired-to-wireless hops even though the 9800 WLC QoS profile is healthy',
          causes: [
            'The access switch port facing the Catalyst 9130 AP inherited an untrusted desktop `PM_UNTRUSTED_ACCESS` policy that resets incoming CAPWAP outer `DSCP 46` to `0` (`DF`).',
            'Or the WLC/switch skipped RFC 8325 DSCP-to-UP alignment, dropping voice packets out of `AC_VO` into `AC_BE`.'
          ],
          resolution: [
            'Verify `show policy-map interface <ap-port> input` to catch unexpected `set dscp default` actions.',
            'Apply `PM_TRUST_DSCP` (`trust dscp`) on all AP switchports and confirm outer CAPWAP `EF` preservation across the path.'
          ]
        },
        {
          symptom:
            'A third-party SIP desk phone (Poly/Yealink) using LLDP-MED connects to a port configured with `trust device cisco-phone`, and its audio drops into best-effort during bursts',
          causes: [
            '`trust device cisco-phone` relies strictly on Cisco CDP device capability advertisements—non-Cisco SIP phones advertising only LLDP-MED fail CDP verification, causing the switch to treat the phone as untrusted.'
          ],
          resolution: [
            'Confirm via `show cdp neighbors` vs `show lldp neighbors detail`.',
            'Use an explicit MQC class matching the Voice VLAN (`match vlan 110`) or trusted VoIP media/SIP subnet ACL + rate policer, or `trust cos` strictly constrained to Voice VLAN frames.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `trust cos` fail silently on routed uplinks and untagged native VLANs while `trust dscp` survives end-to-end?',
          a: '`802.1p CoS` lives strictly inside the 4-byte `802.1Q` Ethernet VLAN tag. Untagged native VLAN frames, pure L3 routed interfaces (`no switchport`), and L3 MPLS/IPsec tunnels strip Layer 2 headers completely—destroying `CoS`. `DSCP` resides inside the Layer 3 IP header (`ToS` byte), surviving every L2/L3 boundary intact across switches, routers, and WAN overlays.',
          difficulty: 'Senior'
        },
        {
          q: 'How does Catalyst 9000 IOS-XE handle incoming DSCP/CoS markings on an interface with ZERO `service-policy` attached compared to legacy Catalyst switches running `mls qos`?',
          a: 'Legacy Catalyst 3750/6500 switches with global `mls qos` enabled untrusted every port by default, zeroing out incoming `DSCP` and `CoS` until explicitly configured. Catalyst 9000 IOS-XE eliminates `mls qos` and **preserves (`trusts`) incoming DSCP by default** on all ports—meaning an administrator must actively attach an ingress `service-policy` to enforce an untrusted boundary on access ports.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks if you apply `trust device cisco-phone` on a switchport serving a non-Cisco SIP phone that only speaks LLDP-MED?',
          a: '`trust device cisco-phone` validates device identity via Cisco CDP TLVs (`Phone` capability bit). Non-Cisco phones speaking only LLDP-MED fail CDP validation, so the switch treats them as untrusted endpoints and scrubs their `DSCP 46 (EF)` voice traffic down to `0`—or you must classify explicitly by Voice VLAN/subnet ACL + policer.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can mapping multiple enterprise DSCP values (`CS4 32`, `AF41 34`, `AF42 36`) via `DSCP >> 3` into `CoS 4` cause unintended queuing issues when traversing an intermediate L2-only switch?',
          a: 'Because `802.1p CoS` provides only 8 values (`0–7`), collapsing `AF41` (`34`), `AF42` (`36`), and `AF43` (`38`) all into `CoS 4` erases the drop-precedence distinction (`low/med/high`) on a pure L2-CoS queuing boundary—though if the downstream router trusts `DSCP` rather than remarking from `CoS`, the original `DSCP` bits inside the IP header survive intact.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Implement MQC Trust Boundaries & `table-map` Enforcement on Catalyst 9000',
        objectives: [
          'Enforce untrusted scrubbing on PC ports vs conditional CDP trust on IP Phone ports.',
          'Validate `DSCP`-to-`CoS` `table-map` translation across an 802.1Q trunk.'
        ],
        steps: [
          'Apply `PM_UNTRUSTED_ACCESS` (`set dscp default`) to a PC port and send marked `DSCP 46` test packets; confirm remarked `DSCP 0` exiting the trunk.',
          'Apply `PM_PHONE_TRUST` (`trust device cisco-phone`) on a voice+data port and inspect `show policy-map interface` with CDP active vs unplugged.',
          'Apply `PM_TRUST_DSCP` on an AP port and confirm `DSCP 46` and `34` pass through unmodified.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring QoS',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/configuring_qos.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring Auto-QoS',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/configuring_auto_qos.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 7. rt-qos-mqc-llq-cbwfq-wred
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-qos-mqc-llq-cbwfq-wred',
      title: 'MQC 3-Tier Policy (`class-map`, `policy-map`, `service-policy`), LLQ Strict Priority Policing & WRED/ECN Avoidance',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect predictable IOS-XE Modular QoS CLI (MQC) egress policies—pairing bounded LLQ strict priority (`priority level 1/2`), CBWFQ `bandwidth remaining percent`, and WRED/WTD + ECN rules while keeping WRED strictly off voice queues.',
      tags: [
        'IOS-XE 17.15',
        'MQC',
        'LLQ',
        'CBWFQ',
        'WRED',
        'WTD',
        'ECN',
        'QoS'
      ],
      overview:
        'Modular QoS CLI (MQC) standardizes traffic classification (`class-map`), scheduling/policing actions (`policy-map`), and interface attachment (`service-policy`) across Catalyst switches and Catalyst 8000 WAN routers. Yet production outages occur regularly when engineers deploy unbounded `priority` queues without an admission policer, mix incompatible `bandwidth percent` and `bandwidth remaining percent` units, or attach WRED (`random-detect`) to UDP voice/video queues. Senior engineers must pair strict priority policing with weighted queue guarantees and distinguish Catalyst 9000 hardware Weighted Tail Drop (WTD) from Catalyst 8000 QFP WRED/ECN.',
      keyConcepts: [
        {
          term: 'MQC 3-Tier Structure (`class-map` -> `policy-map` -> `service-policy`)',
          detail:
            '`class-map match-any/match-all` matches DSCP, CoS, ACLs, or NBAR2 protocols (Cat8K/QFP only). `policy-map` assigns per-class actions (`priority`, `bandwidth`, `police`, `shape`, `random-detect`) evaluated top-down until first match, leaving unmatched traffic to `class-default`. `service-policy input/output` binds the policy onto physical interfaces, port-channels, or L3 subinterfaces.'
        },
        {
          term: 'LLQ Strict Priority & Mandatory Admission Policing (`level 1` / `level 2`)',
          detail:
            'Low Latency Queuing (`priority`) services voice (`EF 46`, `level 1`) ahead of all other queues during congestion. Always configure an explicit ceiling (`priority level 1 percent 15` or `priority` + `police cir ...`) so malformed bursts cannot starve OSPF/BGP/BFD (`CS6`) or CBWFQ data queues. Catalyst 9000 `2P6Q3T` supports two strict priority levels (`level 1` Voice + `level 2` Interactive Video/Control).'
        },
        {
          term: 'CBWFQ Scheduling (`bandwidth remaining percent` vs `bandwidth percent`)',
          detail:
            'After LLQ consumes its policed budget, remaining link bandwidth is divided among non-priority queues (`AF41/CS4`, `AF31/CS3`, `AF21`, `class-default`) via Deficit Round Robin / SRR weights. Using `bandwidth remaining percent` cleanly allocates proportions of whatever capacity remains after subtracting priority ceilings, and IOS-XE forbids mixing `bandwidth percent` with `bandwidth remaining percent` inside the same `policy-map`.'
        },
        {
          term: 'WRED (`random-detect dscp-based`) & ECN Avoidance on Voice/UDP',
          detail:
            'Weighted Random Early Detection (WRED) probabilistically drops or ECN-marks (`random-detect ecn`) packets before queue tail-drop occurs, triggering TCP congestion window backoff (`AIMD`) to avoid global TCP synchronization. **NEVER enable WRED on `EF` Voice or real-time UDP queues**: UDP lacks congestion backoff, so early random drops only create audible voice dropouts without reducing rate.'
        },
        {
          term: 'Catalyst 9000 Hardware WTD (`3T`) vs Catalyst 8000 QFP WRED',
          detail:
            'On Catalyst 9200/9300/9500 UADP switches, hardware egress queues implement **Weighted Tail Drop (WTD)** across 3 configurable drop thresholds (`queue-buffers ratio` / `queue-limit dscp ... percent`) rather than probabilistic software WRED. True probabilistic `random-detect dscp-based` + RFC 3168 `ECN` applies predominantly on Catalyst 8000 / ASR 1000 QFP WAN routers and Silicon One platforms.'
        }
      ],
      architectureDetails: [
        'Preconditions: Standardize 4-class, 6-class, or 8-class enterprise QoS profiles consistently end-to-end (Voice `EF`, Real-time Video `AF41/CS4`, Call Signaling + Critical Ops `AF31/CS3` + `CS6`, Transactional Data `AF21`, Best-Effort `DF`, Scavenger `CS1`), and verify whether target interface hardware uses UADP WTD (`queue-limit`) or QFP `random-detect`.',
        'Platform Limits: Catalyst 9200/9300 UADP enforces strict total priority + CBWFQ sum `<= 100%` per policy; Catalyst 9000 access switches do NOT support NBAR2 deep packet classification (`match protocol ms-teams`) inside hardware queues—mark at endpoints/WLC/Cat8K instead. On Catalyst 9300/9500, `service-policy output` runs in hardware ASICs only when supported actions (`priority level`, `bandwidth remaining percent`, `queue-limit dscp`, `shape average` on port) stay within UADP capabilities.',
        'Operational Risk Warning: Configuring `priority` without a percentage/rate cap—or oversizing `priority` to `70%` on a congested WAN link—allows video/voice floods to starve OSPF/BGP/BFD keepalives (`CS6`), triggering false routing neighbor flaps during peak congestion! Conversely, placing `CS6` network control into `class-default` exposes routing protocols to tail drops.',
        'Deterministic Rollback: Capture `show policy-map interface <if>` and `show platform hardware fed switch active qos queue stats interface <if>` before policy modifications. Detach faulty policies cleanly with `no service-policy output <name>` on affected interfaces without deleting shared `class-map` definitions while live policies depend on them.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500 6-Class Hardware Egress MQC (`2P6Q3T` + WTD Thresholds)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9300)',
          code: `! === 1. Enterprise 6-Class Class-Maps ===
class-map match-any CM_VOICE_EF
 match dscp ef
class-map match-any CM_VIDEO_AF41
 match dscp af41 cs4
class-map match-any CM_CTRL_SIGNAL
 match dscp cs6 cs3 af31
class-map match-any CM_TRANS_AF21
 match dscp af21 af22 af23
class-map match-any CM_SCAVENGER_CS1
 match dscp cs1
!
! === 2. Catalyst 9000 Egress Policy (Strict Level 1/2 + WTD 3T) ===
policy-map PM_CAMPUS_EGRESS_6Q
 class CM_VOICE_EF
  priority level 1 percent 10
 class CM_VIDEO_AF41
  priority level 2 percent 20
 class CM_CTRL_SIGNAL
  bandwidth remaining percent 10
 class CM_TRANS_AF21
  bandwidth remaining percent 35
  queue-limit dscp af21 percent 100
  queue-limit dscp af22 percent 80
  queue-limit dscp af23 percent 60
 class CM_SCAVENGER_CS1
  bandwidth remaining percent 5
 class class-default
  bandwidth remaining percent 50
  queue-buffers ratio 25
!
interface TenGigabitEthernet1/0/1
 service-policy output PM_CAMPUS_EGRESS_6Q`
        },
        {
          title: 'Catalyst 8000 QFP WAN Child Policy (`WRED` + `ECN`) & Queue Counter Output',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / ASR 1000)',
          code: `! === Catalyst 8000 WAN Child Policy with WRED+ECN (Never on EF/Video!) ===
policy-map PM_WAN_CHILD_6Q
 class CM_VOICE_EF
  priority level 1 percent 15
 class CM_VIDEO_AF41
  bandwidth remaining percent 25
 class CM_CTRL_SIGNAL
  bandwidth remaining percent 10
 class CM_TRANS_AF21
  bandwidth remaining percent 35
  random-detect dscp-based
  random-detect ecn
 class CM_SCAVENGER_CS1
  bandwidth remaining percent 5
 class class-default
  bandwidth remaining percent 25
  random-detect dscp-based
!
show policy-map interface TenGigabitEthernet1/0/1 output
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500# show policy-map interface TenGigabitEthernet1/0/1 output
!  TenGigabitEthernet1/0/1
!   Service-policy output: PM_CAMPUS_EGRESS_6Q
!     queue stats for all priority classes:
!       Queueing
!       priority level 1
!       (total drops) 0
!       (bytes output) 142098840
!     Class-map: CM_VOICE_EF (match-any)
!       Match: dscp ef (46)
!       Priority: 10% (1000000 kbps), burst bytes 312500
!       Priority Level: 1
!     Class-map: CM_TRANS_AF21 (match-any)
!       Match: dscp af21 (18) af22 (20) af23 (22)
!       Bandwidth remaining 35%
!       Queue-limit dscp af21 100%, af22 80%, af23 60%`
        }
      ],
      expected:
        'Simulated evidence: `show policy-map interface TenGigabitEthernet1/0/1 output` confirms `CM_VOICE_EF` active in `priority level 1` (`10%`, `0` drops), `CM_VIDEO_AF41` bounded in `priority level 2`, and `CM_TRANS_AF21` enforcing WTD drop precedence (`af21 100%` -> `af22 80%` -> `af23 60%`) while `CM_CTRL_SIGNAL` protects `CS6` control packets.',
      comparisonTable: {
        title: 'LLQ vs CBWFQ vs WTD vs WRED/ECN Engineering Reference',
        headers: ['Mechanism', 'Traffic Target', 'Drop / Scheduling Behavior', 'Critical Pitfall'],
        rows: [
          ['LLQ (`priority level 1`)', 'Voice (`EF 46`)', 'Strict priority with implicit/explicit policer cap', 'Omitted cap lets rogue bursts starve routing protocols'],
          ['LLQ (`priority level 2`)', 'Interactive Video (`AF41/CS4`)', 'Serviced after `level 1` before CBWFQ queues', 'Oversizing `level 2` starves `CBWFQ` during video peaks'],
          ['CBWFQ (`bandwidth remaining`)', 'Control (`CS6`), Data (`AF21`), Default', 'Guaranteed minimum share of non-LLQ bandwidth', 'Mixing `bandwidth %` and `remaining %` fails CLI commit'],
          ['WTD (`queue-limit dscp`)', 'Catalyst 9000 ASIC data queues', '3 deterministic thresholds (`100%/80%/60%`)', 'Defaults drop all AFx traffic equally if unconfigured'],
          ['WRED + ECN (`random-detect`)', 'Catalyst 8000 QFP TCP queues', 'Probabilistic early drop/ECN before tail full', 'NEVER enable on UDP Voice/Video queues']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Router refuses `service-policy output` attachment with `%QOS-6-POLICY_INST_FAILED: service policy configuration failed` on Catalyst 9300',
          causes: [
            'The `policy-map` combined `bandwidth percent` and `bandwidth remaining percent`, exceeded `100%` total priority+bandwidth allocation, or included unsupported Catalyst 8000 features (`random-detect ecn` or NBAR `match protocol`) in a Catalyst 9300 hardware policy.'
          ],
          resolution: [
            'Standardize strictly on `bandwidth remaining percent` summing `<= 100%` across non-priority classes (with `priority level 1/2` sum kept `<= 35%`).',
            'Replace `random-detect` with UADP hardware `queue-limit dscp ... percent` WTD thresholds on Catalyst 9000.'
          ]
        },
        {
          symptom:
            'During bulk SMB/HTTPS transfers on a Catalyst 8300 WAN edge, OSPF and BFD adjacencies (`CS6`) flap intermittently even though `EF` voice has 0 drops',
          causes: [
            '`CS6` network-control traffic was not explicitly matched in `CM_CTRL_SIGNAL` with dedicated `bandwidth remaining percent`, falling into `class-default` where bulk TCP tail-dropped BFD/OSPF hellos.',
            'Or `CM_VIDEO_AF41` was placed in unbounded/oversized `priority` consuming 100% of link capacity during congestion.'
          ],
          resolution: [
            'Create an explicit `CM_CTRL_SIGNAL` class matching `dscp cs6` (and `cs3`/`af31`) with `bandwidth remaining percent 10` minimum.',
            'Keep total strict priority (`level 1 + level 2`) strictly `<= 35%–40%` of WAN CIR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can enabling `random-detect dscp-based` (WRED) on a voice or real-time video queue actively degrade call quality even before the queue reaches 50% occupancy?',
          a: 'WRED relies on TCP’s congestion-control loop (`AIMD`): dropping 1 TCP segment causes the sender to halve its congestion window (`cwnd`), relieving queue pressure smoothly. Voice (`RTP/UDP`) and live video have zero congestion backoff—they keep emitting packets at a constant CBR/VBR bitrate. Applying WRED to an `EF` queue simply injects random artificial packet loss (`clicks`/`robotic audio`) before the buffer is even full.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does IOS-XE enforce `bandwidth remaining percent` across non-priority classes instead of allowing an engineer to mix `bandwidth percent` and `bandwidth remaining percent` in one `policy-map`?',
          a: '`bandwidth percent` calculates shares against the **total interface bandwidth**, whereas `bandwidth remaining percent` calculates shares against **residual capacity left after subtracting strict priority LLQ ceilings**. Mixing both reference bases inside a single scheduler causes ambiguous over/under-allocation math when interfaces shape or link speeds change, so MQC strictly mandates one uniform unit.',
          difficulty: 'Senior'
        },
        {
          q: 'How does Catalyst 9000 `2P6Q3T` egress hardware handle `AF21`, `AF22`, and `AF23` differently from a Catalyst 8000 QFP router running `random-detect dscp-based`?',
          a: 'Catalyst 9000 UADP ASICs execute deterministic **Weighted Tail Drop (WTD)** using 3 programmable hardware thresholds (`3T`) per queue: as buffer fill crosses `60%`, `AF23` drops unconditionally; at `80%`, `AF22` drops; only `AF21` survives up to `100%`. Catalyst 8000 QFP routers run true **WRED + ECN**, computing probabilistic drop/ECN-mark curves over moving average queue depth.',
          difficulty: 'Principal'
        },
        {
          q: 'When configuring `priority level 1 percent 15` on an IOS-XE router vs `priority level 1` on a Catalyst 9300 switch, what protects the remaining queues from starvation during a rogue `EF` traffic flood?',
          a: 'On IOS-XE routers, `priority level 1 percent 15` activates an **implicit conditional policer** that activates ONLY when the interface experiences congestion—allowing `EF` bursts above `15%` when the link is idle, but capping `EF` at `15%` during congestion so CBWFQ/control queues keep `85%`. On Catalyst 9000 hardware switches, `priority level 1 percent 15` enforces an **unconditional hardware policer** (`15%` cap at all times unless `priority` omits rate, which risks starvation).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Build & Validate a 6-Class MQC Egress Policy with Bounded LLQ and WTD',
        objectives: [
          'Configure `priority level 1/2` alongside `bandwidth remaining percent` and `queue-limit dscp` WTD thresholds.',
          'Verify priority drop protection vs `class-default` tail-drop under simulated oversubscription.'
        ],
        steps: [
          'Create `CM_VOICE_EF`, `CM_VIDEO_AF41`, `CM_CTRL_SIGNAL`, `CM_TRANS_AF21`, and `PM_CAMPUS_EGRESS_6Q`.',
          'Attach `service-policy output PM_CAMPUS_EGRESS_6Q` and inspect `show policy-map interface` to confirm computed kbps weights.',
          'Verify `bandwidth remaining percent` sums to `100%` across non-priority classes and check WTD threshold percentages.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring Weighted Random Early Detection (WRED)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/configuring_weighted_random_early_detection.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Troubleshooting QoS',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/troubleshooting_qos.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 8. rt-qos-cat9k-uadp-vs-cat8k-hqos
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-qos-cat9k-uadp-vs-cat8k-hqos',
      title: 'Catalyst 9000 2P6Q3T Egress Hardware Queuing vs Catalyst 8000 QFP Hierarchical QoS (HQoS) Shaping',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master the architectural divide between UADP ASIC `2P6Q3T` shared-buffer egress queuing (plus Silicon One `VoQ`) on Catalyst 9000 switches and QFP Hierarchical QoS (`HQoS`) sub-rate shaping on Catalyst 8000 / ASR 1000 WAN routers.',
      tags: [
        'IOS-XE 17.15',
        'UADP',
        '2P6Q3T',
        'HQoS',
        'QFP',
        'Catalyst 8300',
        'Catalyst 9500',
        'Sub-Rate Shaping'
      ],
      overview:
        'Attempting to copy a Catalyst 9300 campus QoS configuration directly onto a Catalyst 8300 WAN router—or vice versa—breaks voice and interactive SaaS SLAs immediately. Catalyst 9200/9300/9500 UADP ASICs rely on line-rate `2P6Q3T` hardware egress queuing tuned for microsecond-scale campus burst absorption across `1G/10G/25G/100G` physical ports, with limited subinterface or hierarchical shaping flexibility. Conversely, Catalyst 8000 (`C8200/C8300/C8500`) and ASR 1000 Quantum Flow Processors (QFP) execute deep **Hierarchical QoS (HQoS)**: a parent shaper matches the carrier’s sub-rate CIR (e.g., `200 Mbps` over a `1 Gbps` SFP) or per-tunnel SD-WAN/DMVPN peer, creating controlled artificial backpressure so the child `LLQ/CBWFQ` policy enforces voice priority BEFORE packets hit the carrier’s blind ingress policer.',
      keyConcepts: [
        {
          term: 'Catalyst 9000 UADP `2P6Q3T` Hardware Architecture & Buffer Pools',
          detail:
            'UADP 2.0/3.0 ports expose 8 hardware egress queues (`2` Strict Priority `P1/P2` + `6` weighted `SRR/DRR` queues) with `3` Weighted Tail-Drop (`3T`) thresholds per queue (`2P6Q3T`). Packets reside in shared ASIC egress buffer pools (`16–36 MB` UADP vs `8 GB HBM` VoQ on Silicon One `C9500X`), and `qos queue-softmax-multiplier` scales elastic buffer borrowing under transient bursts.'
        },
        {
          term: 'Catalyst 9000 L3 Subinterface & Port-Shaping Constraints',
          detail:
            'Unlike WAN routers, standard UADP Catalyst 9000 switches cannot apply independent per-VLAN/per-subinterface HQoS queuing schedules (`service-policy output` with queueing on subinterfaces is restricted or unsupported except on select `C9500` subinterface modes in newer IOS-XE releases); campus QoS schedules strictly at the **physical port / port-channel** level.'
        },
        {
          term: 'Catalyst 8000 QFP 2-Level & 3-Level Hierarchical QoS (`HQoS`)',
          detail:
            'Catalyst 8000 QFP microcode runs massive multi-tier scheduling trees (thousands of software-managed virtual queues in QFP packet memory): Level 1 shapes the physical trunk or total carrier handoff (`shape average 200000000`), Level 2 shapes per-subinterface/per-VRF/per-tunnel (`NHRP/DMVPN` or `SD-WAN` site CIR), and Level 3 schedules child `LLQ` (`EF`) + `CBWFQ` (`AF41/AF21/DF`).'
        },
        {
          term: 'Why Sub-Rate Metro-E Circuits Fail Without Parent Shaping',
          detail:
            'When a `200 Mbps` Metro-E WAN circuit hands off over a `1 Gbps` physical fiber SFP, the router’s physical TX ring never fills below `1 Gbps`. Without a `shape average 200000000` (ideally `190–194 Mbps` to account for carrier VLAN/L2 overhead!) parent policy, the router blasts bursts at `1 Gbps`, bypasses child LLQ scheduling completely, and lets the ISP policer randomly drop `EF` voice packets!'
        },
        {
          term: 'Catalyst 9500X (`Silicon One Q200`) vs `UADP 3.0` Queuing Shift',
          detail:
            'Catalyst 9500X switches (`C9500X-28C8D`) replace UADP shared egress buffers with Silicon One Q200 **Virtual Output Queuing (VoQ)** backed by `80 MB` on-chip SRAM + `8 GB` HBM (`configuring_qos_c9500x.html`). VoQ prevents Head-of-Line Blocking across egress ports during severe `100G -> 25G` speed-mismatch congestion without needing aggressive `softmax` hacks.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before deploying a WAN edge router or sub-rate L3 Metro-E switch handoff, obtain the exact carrier `CIR` (Committed Information Rate), carrier encapsulation overhead (`QinQ`/`MPLS`/`IPsec`), and burst tolerance (`Bc`/`Be`), and validate whether the edge platform runs UADP (Cat9K) or QFP (Cat8K/ASR1K).',
        'Platform Limits: Catalyst 9200 (`UADP 2.0 Mini`) supports reduced queue count (`1P3Q3T` / `2P6Q3T` per SKU) and minimal `~6 MB` buffers—never place a Catalyst 9200 directly in front of a sub-rate carrier policer expecting QFP HQoS shaping! Catalyst 8300/8500 QFP scales tens of thousands of simultaneous HQoS queues, though parent shaping below `~1 Mbps` or extreme IPsec+HQoS fan-out requires QFP CPU/throughput verification (`show platform hardware qfp active feature qos`).',
        'Operational Risk Warning: Setting parent `shape average` equal to `100%` of the ISP’s stated CIR (e.g., `200,000,000 bps` on a `200M` circuit) without subtracting `5%` for Ethernet preamble/FCS/QinQ tags or IPsec overhead causes packets to arrive slightly above the ISP’s token bucket, triggering silent ISP policer drops on `EF` voice despite clean router `show policy-map` output!',
        'Deterministic Rollback: Export `show policy-map interface` and `show platform hardware qfp active feature qos config` (Cat8K) or `show platform hardware fed switch active qos` (Cat9K). Revert HQoS/shaping changes cleanly by restoring the prior `service-policy` attachment or removing the parent `shape` wrapper.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 8300 QFP 2-Level HQoS Shaping for 200M CIR on 1G Fiber Handoff',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / ASR 1000)',
          code: `! === 1. Child Policy: Enforces LLQ + CBWFQ When Parent Shaper Signals Backpressure ===
policy-map PM_WAN_200M_CHILD
 class CM_VOICE_EF
  priority level 1 percent 15
 class CM_VIDEO_AF41
  bandwidth remaining percent 25
 class CM_CTRL_SIGNAL
  bandwidth remaining percent 10
 class CM_TRANS_AF21
  bandwidth remaining percent 35
  random-detect dscp-based
 class class-default
  bandwidth remaining percent 30
  random-detect dscp-based
!
! === 2. Parent Shaper Policy: 192 Mbps (~96% of 200M CIR) with Tight 4ms Bc ===
! Bc = 192,000,000 bps * 0.004s = 768,000 bits -> low voice serialization/queue delay
policy-map PM_WAN_200M_PARENT
 class class-default
  shape average 192000000 768000 0
   service-policy PM_WAN_200M_CHILD
!
interface GigabitEthernet0/0/0
 description 1G Physical Handoff to 200M Carrier Metro-E
 ip address 198.51.100.2 255.255.255.252
 service-policy output PM_WAN_200M_PARENT`
        },
        {
          title: 'Catalyst 9500 UADP `2P6Q3T` Hardware Queue Audit vs Cat8K QFP HQoS Verify',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === Catalyst 9500 Hardware Queue Allocation & Buffer Softmax ===
! policy-map PM_C9500_PORT_2P6Q3T
!  class CM_VOICE_EF
!   priority level 1 percent 10
!  class class-default
!   bandwidth remaining percent 90
!   queue-buffers ratio 40
!
show platform hardware fed switch active qos queue stats interface TenGigabitEthernet1/0/1
show platform hardware qfp active feature qos interface GigabitEthernet0/0/0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! WAN-C8300# show policy-map interface GigabitEthernet0/0/0 output
!  GigabitEthernet0/0/0
!   Service-policy output: PM_WAN_200M_PARENT
!     Class-map: class-default (match-any)
!       Traffic Shaping
!            Target/Average   Byte   Sustain   Excess    Interval  Increment
!              Rate           Limit  bits/int  bits/int  (ms)      (bytes)
!            192000000/192000000 96000 768000  0         4         96000
!       Service-policy : PM_WAN_200M_CHILD
!         queue stats for all priority classes:
!           priority level 1
!           (total drops) 0
!         Class-map: CM_VOICE_EF (match-any)
!           Priority: 15% (28800 kbps), burst bytes 72000
!         Class-map: class-default (match-any)
!           Bandwidth remaining 30%
!           (total drops) 1842`
        }
      ],
      expected:
        'Simulated evidence: `show policy-map interface GigabitEthernet0/0/0 output` proves QFP parent shaping active at `192000000 bps` with a `4 ms` interval (`768000 bits` `Bc`), successfully throttling `class-default` (`1842` controlled drops) inside the router while keeping `CM_VOICE_EF` (`priority level 1`) at `0` drops.',
      comparisonTable: {
        title: 'Catalyst 9000 UADP vs Catalyst 9500X Q200 vs Catalyst 8000 QFP QoS',
        headers: ['Architectural Dimension', 'Catalyst 9300/9500 (UADP 2.0/3.0)', 'Catalyst 9500X (Silicon One Q200)', 'Catalyst 8300/8500 (QFP)'],
        rows: [
          ['Queuing Model', 'Egress `2P6Q3T` shared buffer (`WTD`)', 'Ingress `VoQ` (`80 MB` SRAM + `8 GB` HBM)', 'Hierarchical `HQoS` (`LLQ/CBWFQ/WRED`)'],
          ['Sub-Rate WAN Parent Shaping', 'Port-level only (limited L3 subif)', 'Limited hardware shaping', 'Native 2/3-level HQoS (per-CIR/VRF/tunnel)'],
          ['Egress Congestion Drop', 'Deterministic WTD (`3T` thresholds)', 'VoQ tail-drop / ECN / WTD', 'Probabilistic WRED + RFC 3168 ECN'],
          ['NBAR2 (`match protocol`)', 'Unsupported in forwarding QoS', 'Unsupported in forwarding QoS', 'Full QFP DPI NBAR2 matching supported'],
          ['Primary Role', 'Campus access / aggregation / core', 'High-scale bursty `100G/400G` campus core', 'Sub-rate WAN edge, IPsec/SD-WAN & SP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A branch on a `200 Mbps` Metro-E WAN link shows ZERO drops on its Catalyst 8300 router (`show policy-map interface`), yet Microsoft Teams calls stutter whenever a user starts a OneDrive upload',
          causes: [
            'The engineer applied `PM_WAN_200M_CHILD` directly onto the `1 Gbps` physical interface (`service-policy output PM_WAN_200M_CHILD`) without wrapping it inside a parent shaper (`shape average 192000000`).',
            'Because `GigabitEthernet0/0/0` runs at `1000 Mbps`, the router never experiences local TX ring backpressure, ignores child `LLQ`, and hits the carrier’s `200M` policer.'
          ],
          resolution: [
            'Wrap the child policy inside `PM_WAN_200M_PARENT` with `shape average` set to `94%–96%` of carrier CIR (`192000000`) and `Bc = 4ms`.',
            'Verify parent `Sustain bits/int` matches `4ms` (`Interval (ms): 4`) and observe controlled `class-default` queue drops absorbing bursts safely.'
          ]
        },
        {
          symptom:
            'Moving a `100G -> 25G` distribution link from Catalyst 9500 (`UADP 3.0`) onto a Catalyst 9300 (`UADP 2.0`) increases `show platform hardware fed ... qos` egress buffer drops during backups',
          causes: [
            'UADP 2.0 (`C9300`) carries `~16 MB` shared buffer per ASIC versus `36 MB` on UADP 3.0 (`C9500`) and `8 GB HBM` on Silicon One (`C9500X`), exhausting default `queue-buffers` depth on steep `10G/25G -> 1G` speed transitions.'
          ],
          resolution: [
            'Tune `queue-buffers ratio` toward bulk/transactional queues (`class-default` / `AF21`) and increase `qos queue-softmax-multiplier` conservatively (`200–400`) on affected ports.',
            'Eliminate steep speed-mismatch fan-ins by migrating `1G` server/aggregation uplinks to `10G/25G` or deploying `C9500X` Q200.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does applying a flat `LLQ + CBWFQ` policy directly onto a `1 Gbps` Catalyst 8300 WAN port connected to a `200 Mbps` Metro-E carrier circuit accomplish practically nothing during congestion?',
          a: 'A flat `CBWFQ/LLQ` scheduler only activates when the physical interface’s TX ring experiences backpressure at its negotiated line rate (`1 Gbps`). Because the ISP drops traffic above `200 Mbps` downstream at its own ingress policer, the Catalyst 8300 at `200 Mbps` thinks its `1 Gbps` port is `80%` idle, transmits packets FIFO immediately without invoking LLQ, and lets the ISP drop voice and data indiscriminately. A parent `shape average` at `~192 Mbps` is mandatory to create artificial backpressure inside the router.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should you set the parent `shape average` target to `~94%–96%` of the ISP’s contractual CIR (e.g., `192 Mbps` for a `200 Mbps` circuit) rather than `200,000,000 bps`?',
          a: 'IOS-XE Ethernet shapers measure L3+L2 Ethernet frame bytes (`14B` header + IP payload), whereas ISP Metro-E policers measure full Layer 1 wire framing including `8B` preamble/SFD, `12B` inter-frame gap, `4B` FCS, and any carrier QinQ/MPLS tags. On small 64–200 byte VoIP packets, that `~24+` byte framing gap pushes `200 Mbps` router shaping over the carrier’s `200 Mbps` policer ceiling—causing silent carrier policer drops on `EF` traffic.',
          difficulty: 'Principal'
        },
        {
          q: 'What makes Silicon One Q200 (`C9500X`) Virtual Output Queuing (`VoQ`) architecturally different from UADP 3.0 (`C9500`) egress `2P6Q3T` queuing during speed-mismatch congestion?',
          a: 'UADP 3.0 buffers frames at the **egress** ASIC buffer (`36 MB` shared), meaning one severely congested `10G` egress port can deplete shared pool headroom or cause backpressure. Silicon One Q200 buffers congested frames on the **ingress** pipeline inside dedicated per-egress-port `VoQ`s backed by `80 MB` SRAM + `8 GB` HBM—preventing Head-of-Line Blocking against healthy egress ports and absorbing massive `100G -> 10G` microbursts without drops.',
          difficulty: 'Senior'
        },
        {
          q: 'When configuring multi-site SD-WAN / DMVPN hub routers on Catalyst 8000, how does 3-level HQoS prevent one `1 Gbps` branch hub from overrunning a remote `50 Mbps` spoke?',
          a: 'A 3-level HQoS policy shapes the physical hub WAN port at Level 1 (e.g., `1 Gbps` or `500 Mbps` circuit ceiling), shapes each dynamic DMVPN/SD-WAN spoke tunnel peer individually at Level 2 (`nhrp map group` / per-tunnel `shape average 48000000`), and schedules child `LLQ/CBWFQ` at Level 3 per spoke—guaranteeing voice priority toward every branch without a single spoke saturating the hub.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Engineer Sub-Rate QFP HQoS Shaping & Audit `2P6Q3T` Hardware Queue Counters',
        objectives: [
          'Wrap an enterprise child policy inside a `4ms`-interval parent shaper matching `95%` of sub-rate carrier CIR.',
          'Validate priority vs `class-default` queue counters on QFP and UADP hardware CLI.'
        ],
        steps: [
          'Configure `PM_WAN_200M_CHILD` and nest it inside `PM_WAN_200M_PARENT` (`shape average 192000000 768000 0`).',
          'Inspect `show policy-map interface` to confirm `Interval (ms) = 4` (`Tc = Bc / CIR = 768k / 192M = 0.004s`).',
          'On a Catalyst 9300/9500, verify hardware `2P6Q3T` queue assignments via `show platform hardware fed switch active qos queue stats interface ...`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring QoS on Catalyst 9500X',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/configuring_qos_c9500x.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring Layer 3 Subinterface Queuing',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/configuring_layer3_subinterface_queuing.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 9. rt-qos-voip-teams-microbursts
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-qos-voip-teams-microbursts',
      title: 'Sizing QoS for Teams/SIP Voice & Video, Token Bucket `Bc/Be` Math, Speed-Mismatch Drops & Microburst Audits',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Calculate exact VoIP/Microsoft Teams bandwidth budgets, size shaper `Bc = Tc * CIR` to hold voice serialization jitter under 10 ms, and isolate sub-millisecond microburst drops hidden behind low 5-minute SNMP averages.',
      tags: [
        'IOS-XE 17.15',
        'VoIP QoS',
        'Microsoft Teams',
        'Token Bucket',
        'Bc/Be',
        'Microbursts',
        'Speed Mismatch'
      ],
      overview:
        'Even perfectly structured MQC policies drop real-time audio or stall TCP downloads when engineers guess token-bucket parameters (`Bc`/`Be`), ignore Layer 2/IPsec header inflation on G.711/Opus voice streams, or misdiagnose speed-mismatch microbursts (`10G -> 1G` or `100G -> 25G`). Because SNMP interface counters poll every 5 minutes (averaging away 100-microsecond queue overflows), a link running at `22%` average utilization can simultaneously bleed thousands of `output drops`. Principal architects compute exact codec budgets, keep shaper `Tc` intervals at `4–10 ms` for real-time media, and separate true buffer microbursts from physical Layer 1 errors in under 60 seconds.',
      keyConcepts: [
        {
          term: 'Voice & Microsoft Teams Media Sizing (Codec + Overhead Math)',
          detail:
            'A `G.711` (`64 kbps` payload) call at `20 ms` packetization (`50 pps`) grows to `87.2 kbps` over Ethernet (`14B Eth + 20B IP + 8B UDP + 12B RTP + 4B FCS + 160B payload = 218B * 8 * 50`), and `~110–130 kbps` inside IPsec/SD-WAN tunnels! Microsoft Teams classifies Audio as `EF (DSCP 46)` (~30–100 kbps), Video as `AF41 (DSCP 34)` (`1.5–4 Mbps`), and App Sharing as `AF21 (DSCP 18)`.'
        },
        {
          term: 'Shaper Token Bucket Math (`Tc = Bc / CIR`, Zero `Be` for Voice)',
          detail:
            'In traffic shaping (`shape average CIR Bc Be`), the router releases up to `Bc` bits per time interval `Tc = Bc / CIR`. IOS-XE defaults `Tc` dynamically (~4–32 ms depending on CIR), which can exceed `10 ms` on slower WAN links (`<= 10 Mbps`). Explicitly setting `Bc = 0.004 * CIR` (with `Be = 0`) pins `Tc = 4 ms`, preventing large non-voice burst queues from adding jitter to voice packets waiting in the shaper.'
        },
        {
          term: 'Policer Token Bucket (`Bc` / `Be`) & Burst Tolerance',
          detail:
            'Unlike shapers (which buffer excess packets), policers (`police cir <bps> bc <bytes>`) drop or remark excess bursts immediately. Never size a policer `Bc` smaller than `2x` MTU or expected millisecond burst size (typical guideline: `Bc = CIR_bytes_per_sec * 0.25s` to `0.5s` for bursty TCP; tighter `10–25ms` burst for CBR voice policing), or legitimate TCP bursts suffer massive premature drops at `30%` utilization.'
        },
        {
          term: 'Speed-Mismatch Fan-In & Microburst Physics',
          detail:
            'When four `10 Gbps` servers or one `100 Gbps` spine burst toward a single `1 Gbps` printer/endpoint port or `10 Gbps` NAS uplink, ingress traffic arrives `4x–100x` faster than the egress port drains—filling a `1–2 MB` per-port buffer in `< 200 microseconds`! The 5-minute `show interfaces` load indicator reads `15%`, yet `output drops` ticks continuously.'
        },
        {
          term: 'Microburst Audit Telemetry (`FED` Drop Counters & gNMI Sub-Second)',
          detail:
            'Prove microburst drops cleanly on Catalyst 9000 via `show interfaces <if> | include output drops|rate` + `show platform hardware fed switch active qos queue stats interface <if>` (inspecting `Enqueued` vs `Dropped` frames per hardware queue `0–7`) paired with `show interfaces counters errors` (`0` CRC/FCS proves clean optics/cabling vs pure egress queue exhaustion).'
        }
      ],
      architectureDetails: [
        'Preconditions: Inventory peak concurrent Teams/SIP voice calls and HD video streams per branch (`N_calls * 100 kbps` + `N_video * 2.5 Mbps` + `20%` signaling/IPsec margin), identify every `100G->25G` or `10G->1G` speed transition in the topology, and confirm `0` Layer 1 CRC errors before adjusting QoS buffers.',
        'Platform Limits: Do NOT shrink `Tc` below `4 ms` (`Bc` too small relative to 1500B MTU = `12,000 bits` fails token replenishment math on sub-3 Mbps links—on a `1.544M` T1, `10 ms` `Bc = 15,440 bits` barely clears one `1500B` frame!). On Catalyst 9200/9300, setting `qos queue-softmax-multiplier 1200` blindly steals shared ASIC buffer pool globally and can starve control/other ports during simultaneous multi-port bursts.',
        'Operational Risk Warning: Policing TCP `AF21` or `class-default` with a tiny default `Bc` (`8000` bytes) on high-speed links chops bursty window transmissions cleanly in half, triggering chronic TCP retransmits and user complaints of "slow file shares on an empty 1G pipe."',
        'Deterministic Rollback: Document pre-change `show policy-map` `Bc`/`Be` values and `qos queue-softmax-multiplier` baselines. Revert buffer or shaper edits via `no qos queue-softmax-multiplier` or restoring exact prior `shape average` parameters.'
      ],
      cliConfigs: [
        {
          title: 'Teams/VoIP Shaper Sizing (`Tc = 4ms` on 50M WAN) & Catalyst 9K Buffer Tuning',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / Catalyst 9300)',
          code: `! === 1. Branch 50 Mbps WAN Edge: Teams Audio (30 Calls = 3M) + Video (10M) ===
! Target CIR = 48,000,000 bps (96% of 50M). For Tc = 4ms: Bc = 48,000,000 * 0.004 = 192,000 bits
policy-map PM_TEAMS_50M_CHILD
 class CM_VOICE_EF
  priority level 1 percent 10
 class CM_VIDEO_AF41
  bandwidth remaining percent 30
 class CM_CTRL_SIGNAL
  bandwidth remaining percent 10
 class CM_TRANS_AF21
  bandwidth remaining percent 35
 class class-default
  bandwidth remaining percent 25
!
policy-map PM_TEAMS_50M_PARENT
 class class-default
  shape average 48000000 192000 0
   service-policy PM_TEAMS_50M_CHILD
!
! === 2. Catalyst 9300 Speed-Mismatch Buffer Elastic Scaling ===
! Expand shared buffer borrowing carefully ONLY on congested speed-mismatch ports
policy-map PM_C9300_MICROBURST_PORT
 class CM_VOICE_EF
  priority level 1 percent 10
 class class-default
  bandwidth remaining percent 90
  queue-buffers ratio 50
!
! interface TenGigabitEthernet1/0/1
!  qos queue-softmax-multiplier 400
!  service-policy output PM_C9300_MICROBURST_PORT`
        },
        {
          title: 'Microburst vs Layer 1 Diagnostics (`FED` Queue Stats & Error Separation)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `show interfaces TenGigabitEthernet1/0/1 | include drops|rate|CRC|errors
show platform hardware fed switch active qos queue stats interface TenGigabitEthernet1/0/1
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Access-9300# show interfaces TenGigabitEthernet1/0/1 | include drops|rate|CRC|errors
!   Queueing strategy: fifo
!   5 minute input rate 412000000 bits/sec, 54200 packets/sec
!   5 minute output rate 1840000000 bits/sec, 198400 packets/sec
!   0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
!   0 output errors, Total output drops: 84210
!
! Access-9300# show platform hardware fed switch active qos queue stats interface TenGigabitEthernet1/0/1
! DATA Port: 1  Queues Enqueued(bytes)       Dropped(bytes)
! Queue 0 (P1): 492018200                    0
! Queue 1 (P2): 1890421000                   0
! Queue 2:      98401200                     0
! Queue 6 (DF): 194028192000                 118492100   <-- Microburst tail-drops ONLY in DF queue!`
        }
      ],
      expected:
        'Simulated evidence: `show interfaces` reveals `5 minute output rate 1.84 Gbps` (`18.4%` of `10G`) with `0 CRC` and `84210` output drops, while `show platform hardware fed ... qos queue stats` isolates 100% of dropped bytes strictly inside `Queue 6 (DF)` while `Queue 0 (P1)` Voice sustains `0` dropped bytes.',
      comparisonTable: {
        title: 'Voice/Video Sizing, Token Bucket & Microburst Diagnostic Guide',
        headers: ['Scenario / Parameter', 'Engineering Formula / Rule', 'Example Value (50M WAN)', 'Failure Mode if Violated'],
        rows: [
          ['G.711 Call over Ethernet', '`218 bytes * 8 * 50 pps = 87.2 kbps`', '30 calls = `2.62 Mbps` (+IPsec = `3.9M`)', 'Sizing only `64 kbps` under-provisions LLQ by 36%'],
          ['Teams HD Video + Sharing', '`1.5–4 Mbps` video + `0.5 Mbps` share', '`AF41` `25–30%` + `AF21` `35%`', 'Starving `AF41` degrades screen-share & camera resolution'],
          ['Low-Jitter Shaper `Bc`', '`Bc = CIR * 0.004` (`Tc = 4 ms`), `Be = 0`', '`48M * 0.004 = 192,000 bits`', '`Tc > 25 ms` stalls voice behind jumbo TCP bursts'],
          ['Microburst Audit', 'Compare `CRC` vs `FED Queue Drops`', '`0 CRC` + `Queue 6` drops', 'Replacing clean fiber optics wastes maintenance window']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A `10 Mbps` WAN circuit shows clean `5-minute load 40%`, yet TCP backups stall and voice stutters every time a large frame sequence hits the shaper',
          causes: [
            'The engineer configured `shape average 9500000` with an overly large manual `Bc` (e.g., `Bc = 950000` bits -> `Tc = 100 ms`) and non-zero `Be`, allowing 100ms bursts to serialize onto the narrow WAN link before LLQ can interleave voice.',
            'Or a 1500-byte TCP packet (`~1.2 ms` serialization at 10M) lacks link fragmentation/proper `4–10 ms` `Tc` pacing.'
          ],
          resolution: [
            'Recalculate `Bc` for `Tc = 10 ms` (or `4 ms` where `Bc >= 12000 bits` holds at least 1 full MTU frame): at `9.5M`, set `shape average 9500000 95000 0` (`Tc = 10 ms`).',
            'Ensure `CM_VOICE_EF` sits in `priority level 1` with `0` drops in `show policy-map interface`.'
          ]
        },
        {
          symptom:
            'Storage iSCSI/SMB servers on `10G` switchports transferring to `1G` branch servers report severe TCP throughput drops despite `1G` port utilization showing `< 20%` in SNMP',
          causes: [
            'Classic `10:1` speed-mismatch microburst: `10G` servers emit `10x` line-rate bursts that overflow the `1G` port’s egress `2P6Q3T` `Queue 6 (DF)` buffer within 150 microseconds, invisible to 5-minute SNMP averages.'
          ],
          resolution: [
            'Confirm via `show platform hardware fed switch active qos queue stats` showing `Dropped(bytes)` incrementing in `Queue 6` while `CRC = 0`.',
            'Enable `qos queue-softmax-multiplier 400` and allocate higher `queue-buffers ratio` to `AF21`/`DF` temporarily, while scheduling upgrade of the `1G` receiver uplink to `10G` (or enabling TCP pacing / ECN).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a Catalyst 9300 `10G` uplink sitting at `18%` average utilization in SolarWinds/SNMP drop tens of thousands of packets per hour—and what single CLI command proves it in 10 seconds?',
          a: 'SNMP polls interface octet counters every 300 seconds, completely smoothing out 100-microsecond `100G -> 10G` or `4x 10G -> 10G` speed-mismatch microbursts that fill `~2 MB` per-port ASIC buffers instantly. Running `show platform hardware fed switch active qos queue stats interface <if>` immediately displays per-queue hardware `Dropped(bytes)` alongside `0` input/output CRC errors in `show interfaces`.',
          difficulty: 'Principal'
        },
        {
          q: 'When configuring `shape average 50000000 Bc Be` for a Microsoft Teams branch link, why do you compute `Bc = 200000` (`Tc = 4 ms`) with `Be = 0` instead of picking a large burst size?',
          a: 'In a token-bucket shaper, `Tc = Bc / CIR` defines the maximum time window a large burst of lower-priority traffic can monopolize transmission tokens. If `Bc` yields `Tc = 50–100 ms`, voice packets suffer bursty `50–100 ms` queuing/jitter spikes. Keeping `Tc = 4 ms` (`Bc = 50M * 0.004 = 200,000 bits`) and `Be = 0` bounds jitter tightly below `10 ms` while still clearing full `1500B` (`12,000 bit`) MTUs easily.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does sizing `EF` Voice LLQ using `64 kbps * N_calls` under-provision a G.711 call by over 35% on Ethernet and over 50% over SD-WAN IPsec?',
          a: '`64 kbps` measures raw G.711 PCM payload alone. At `20 ms` (`50 pps`), each `160-byte` voice payload adds `12B RTP + 8B UDP + 20B IP + 18B Eth/FCS` = `218 bytes` (`87.2 kbps` on LAN). Adding `802.1Q` (`4B`), CAPWAP, or IPsec ESP/UDP-NAT-T headers inflates per-call bandwidth to `~110–130 kbps`—so 50 concurrent calls need `~5.5–6.5 Mbps`, not `3.2 Mbps`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can blindly cranking `qos queue-softmax-multiplier` up to `1200` on every Catalyst 9300 port worsen overall switch stability?',
          a: 'Catalyst 9300 ASICs allocate packet memory from a finite shared buffer pool (`~16 MB` on UADP 2.0). Raising `softmax-multiplier` to `1200` allows one bursty port to consume excessive shared ASIC buffers during congestion, starving buffer headroom from sibling ports on the same ASIC core and causing collateral drops on unrelated healthy links.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Calculate Token Bucket `Bc` & Audit Per-Queue `FED` Microburst Counters',
        objectives: [
          'Calculate concurrent G.711/Teams call LLQ budget and `Tc = 4 ms` shaper `Bc` values.',
          'Distinguish hardware `Queue 6` egress microburst drops from Layer 1 CRC faults via `FED` CLI.'
        ],
        steps: [
          'Size `PM_TEAMS_50M_PARENT` for 30 G.711 IPsec calls (`4.0 Mbps` LLQ `10%`) + `48 Mbps` CIR (`Bc = 192,000 bits`, `Be = 0`).',
          'Audit `show interfaces` (`CRC` = 0, `Total output drops` > 0) alongside `show platform hardware fed switch active qos queue stats`.',
          'Apply conservative `qos queue-softmax-multiplier 400` and `queue-buffers ratio` adjustments and re-measure drop rates.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Troubleshooting QoS',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/troubleshooting_qos.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: QoS Configuration Guide Overview',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 10. rt-ipv6-addressing-ndp-dad-slaac
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-ipv6-addressing-ndp-dad-slaac',
      title: 'Enterprise IPv6 Addressing (ULA vs GUA), Link-Local Routing, NDP/DAD/SLAAC, `M/O/A` Flags & Stateful DHCPv6',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design resilient dual-stack enterprise IPv6 subnets—selecting GUA vs ULA (`RFC 6724` gotchas), RFC 6164 `/127` P2P links, deterministic Link-Local routing gateways, and SLAAC vs DHCPv6 `M/O/A` flag parity across Android/Windows/macOS.',
      tags: [
        'IOS-XE 17.15',
        'IPv6',
        'NDP',
        'SLAAC',
        'DHCPv6',
        'RFC 8200',
        'RFC 6164',
        'DAD'
      ],
      overview:
        'Deploying IPv6 with an IPv4 mindset produces broken dual-stack failover, stranded Android Wi-Fi endpoints, and routing tables tied to ISP provider prefixes. Enterprise architects treat IPv6 cleanly across three layers: Global Unicast Addresses (`GUA`, `/48` site allocation carved into `/64` LANs—NEVER `/65–/126` on SLAAC VLANs, while using RFC 6164 `/127` on P2P links), Unique Local Addresses (`ULA fc00::/7`, bearing critical RFC 6724 precedence risks against IPv4), and immutable Link-Local addresses (`fe80::/10`) for IGP/FHRP next-hops. On client VLANs, exact control of Router Advertisement (`RA`) `M`, `O`, and `A` flags alongside `RDNSS` (`RFC 8106`) prevents silent outages across heterogeneous endpoint OS stacks.',
      keyConcepts: [
        {
          term: 'GUA (`2000::/3`) vs ULA (`fd00::/8`) & RFC 6724 Precedence Trap',
          detail:
            'Always assign `/64` subnets on multi-access host VLANs (required for SLAAC, EUI-64, and Catalyst FHS scaling) and allocate a contiguous `/48` per campus (`256` x `/56` or `65,536` x `/64`!). Be wary of ULA (`fd00::/8` RFC 4193): **RFC 6724 prioritizes IPv4 (`::ffff:0:0/96`) OVER ULA (`fc00::/7`)** in the default policy table—meaning dual-stack clients given ULA silently fall back to IPv4 for internal apps unless GUA/PI addressing is used!'
        },
        {
          term: 'RFC 6164 `/127` Point-to-Point Links & NDP Cache Exhaustion Defense',
          detail:
            'Assigning a `/64` onto a router-to-router P2P link exposes `2^64` unallocated neighbor addresses; a port scanner sweeping the `/64` triggers continuous NDP `NS` punts to CPU, exhausting the Neighbor Cache (`CVE-2010-4670` class). **RFC 6164** mandates `/127` (or `/126`) on P2P router links (with `ipv6 nd ra suppress all`), eliminating subnet-router anycast ambiguity and neighbor-cache exhaustion.'
        },
        {
          term: 'Deterministic Link-Local (`fe80::`) Next-Hops & FHRP Gateways',
          detail:
            'Unlike IPv4, IPv6 routers ALWAYS exchange routing adjacencies (`OSPFv3`, `EIGRPv6`, `RIPng`) and deliver default gateways in RAs using Link-Local addresses (`fe80::1`, `fe80::2` manually assigned cleanly per device). Because `fe80::` is link-scoped, ISP prefix renumbering on the GUA `/64` never disrupts routing tables or gateway ARP/NDP state.'
        },
        {
          term: 'NDP (`RS/RA/NS/NA`) & Duplicate Address Detection (`DAD`) Mechanics',
          detail:
            'NDP replaces ARP and ICMP Router Discovery using ICMPv6 Types `133 (RS)`, `134 (RA)`, `135 (NS)`, and `136 (NA)` plus Solicited-Node Multicast (`ff02::1:ffxx:xxxx`—avoiding L2 broadcast!). Before activating any IPv6 address (`Tentative`), a host sends an `NS` from `::` (unspecified) to its own Solicited-Node Multicast address (`DAD`). If an `NA` returns, the interface enters `DUPLICATE` and refuses IPv6 until fixed.'
        },
        {
          term: 'RA `M/O/A` Flags, `RDNSS` (`RFC 8106`) & Android DHCPv6 Reality',
          detail:
            'Hosts NEVER learn their default gateway from DHCPv6—they MUST receive an ICMPv6 Router Advertisement (`RA`). Inside the RA: `A=1` (Prefix `autoconfig`) enables SLAAC addressing; `O=1` (`other-config-flag`) tells hosts to query Stateless DHCPv6 for DNS/search domain; `M=1` (`managed-config-flag`) requests Stateful DHCPv6 IPv6 addresses. Crucially, **Android deliberately rejects Stateful DHCPv6 (`M=1, A=0`)**—so enterprise corporate Wi-Fi must enable SLAAC (`A=1`) + `RDNSS` (`ipv6 nd ra dns server`) alongside optional `O=1`/`M=1` if dual-client tracking is required.'
        }
      ],
      architectureDetails: [
        'Preconditions: Enable `ipv6 unicast-routing` globally on IOS-XE (required before routers generate ICMPv6 RAs or route IPv6 packets!), establish a documented `/48`-per-site IPAM plan (`RFC 6177`), and configure deterministic `ipv6 address fe80::... link-local` addresses on infrastructure SVIs/uplinks.',
        'Platform Limits: Catalyst 9200/9300/9500 require `sdm prefer` templates allocating IPv6 FIB/ACL TCAM (e.g., default dual-stack SDM templates on 9300/9500 support IPv6 natively, whereas legacy switches needed `sdm prefer dual-ipv4-and-ipv6`). Note also that every `/64` IPv6 prefix takes `2x` TCAM entries compared to IPv4 `/32` ACL/QoS rules on older UADP blocks.',
        'Operational Risk Warning: Disabling `A` (`no-autoconfig`) with `M=1` on employee/guest Wi-Fi VLANs cuts off 100% of Android smartphones from IPv6! Conversely, leaving `ipv6 nd ra suppress` off on point-to-point router links or omitting `/127` on WAN P2Ps exposes router CPUs to NDP Neighbor Cache DoS scans.',
        'Deterministic Rollback: Save pre-change `show ipv6 interface` and `show ipv6 neighbors`. Remove faulty RA flags or DHCPv6 relay settings immediately via `no ipv6 nd managed-config-flag` / `no ipv6 nd prefix ... no-autoconfig`—note existing hosts retain SLAAC addresses until `Preferred/Valid` lifetimes expire unless the RA explicitly withdraws the prefix with `0` lifetime (`0 0`).'
      ],
      cliConfigs: [
        {
          title: 'Enterprise Dual-Stack SVI (SLAAC + RDNSS + Stateless DHCPv6) & `/127` P2P',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9300)',
          code: `! === 1. Enable IPv6 Routing Globally ===
ipv6 unicast-routing
!
! === 2. Point-to-Point Core Link: RFC 6164 /127 + Suppress RAs ===
interface TenGigabitEthernet1/0/1
 description Core P2P Link (RFC 6164 /127 prevents NDP DoS)
 no switchport
 ipv6 address fe80::1 link-local
 ipv6 address 2001:db8:100:1::0/127
 ipv6 nd ra suppress all
!
! === 3. Client Campus VLAN: SLAAC (A=1) + O=1 + RDNSS (Android + Windows Safe) ===
interface Vlan120
 description Corporate Dual-Stack Users (SLAAC + Stateless DHCPv6 + RDNSS)
 ip address 10.120.0.2 255.255.255.0
 ipv6 address fe80::10:120:0:2 link-local
 ipv6 address 2001:db8:100:120::2/64
 ! Advertise /64 prefix with A=1 (on-link + autoconfig default) and RDNSS
 ipv6 nd prefix 2001:db8:100:120::/64 86400 14400
 ipv6 nd other-config-flag
 ipv6 nd ra dns server 2001:db8:100:53::10 3600
 ipv6 dhcp relay destination 2001:db8:100:53::20
 ! For pure Stateful-Only server VLANs (NOT Wi-Fi): set no-autoconfig + managed-config-flag
 ! ipv6 nd prefix 2001:db8:100:200::/64 86400 14400 no-autoconfig
 ! ipv6 nd managed-config-flag`
        },
        {
          title: 'Verify IPv6 Interface Flags, NDP Cache & Solicited-Node Membership',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9300)',
          code: `show ipv6 interface Vlan120
show ipv6 neighbors Vlan120
show ipv6 dhcp interface Vlan120
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Dist-Core1# show ipv6 interface Vlan120
! Vlan120 is up, line protocol is up
!   IPv6 is enabled, link-local address is FE80::10:120:0:2
!   Global unicast address(es):
!     2001:DB8:100:120::2, subnet is 2001:DB8:100:120::/64
!   Joined group address(es):
!     FF02::1
!     FF02::2
!     FF02::1:FF00:2
!   ND DAD is enabled, number of DAD attempts: 1
!   ND reachable time is 30000 milliseconds (using 30000)
!   ND advertised reachable time is 0 (unspecified)
!   ND advertised retransmit interval is 0 (unspecified)
!   ND router advertisements are sent every 200 seconds
!   ND router advertisements live for 1800 seconds
!   ND advertised default router preference is Medium
!   Hosts use stateless autoconfig for addresses.
!   Hosts use DHCP to obtain other configuration.`
        }
      ],
      expected:
        'Simulated evidence: `show ipv6 interface Vlan120` confirms `ipv6 unicast-routing` active with deterministic `FE80::10:120:0:2` link-local, `ND DAD is enabled`, `FF02::1:FF00:2` solicited-node membership, and `Hosts use stateless autoconfig for addresses` + `Hosts use DHCP to obtain other configuration` (`A=1, O=1, M=0`) plus RDNSS delivery.',
      comparisonTable: {
        title: 'IPv6 Addressing & Host Onboarding Mechanisms',
        headers: ['Mechanism / Flag', 'RA Flags (`A/M/O`)', 'Default Gateway Learned From', 'Enterprise Compatibility & Caveat'],
        rows: [
          ['Pure SLAAC + RDNSS (RFC 8106)', '`A=1, M=0, O=0`', 'ICMPv6 RA (`fe80::...`)', 'Universal (Windows, macOS, Linux, iOS, Android); privacy IPs'],
          ['SLAAC + Stateless DHCPv6', '`A=1, M=0, O=1`', 'ICMPv6 RA (`fe80::...`)', 'Recommended corporate campus standard (+ RDNSS for Android)'],
          ['Stateful DHCPv6 Only', '`A=0, M=1, O=1`', 'ICMPv6 RA (`fe80::...`) — NOT DHCPv6!', 'Server VLANs only; **Android ignores DHCPv6 completely**'],
          ['ULA (`fd00::/8`) Dual-Stack', 'Internal private IPv6', 'ICMPv6 RA (`fe80::...`)', 'RFC 6724 prefers IPv4 over ULA unless policy edited!'],
          ['RFC 6164 `/127` P2P Link', 'N/A (`ra suppress all`)', 'IGP / Static Link-Local', 'Mandatory on router P2P links to prevent NDP cache DoS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Windows laptops obtain a valid `/128` IPv6 address from Infoblox/ISC DHCPv6 on `Vlan200`, yet `ping6` to remote corporate servers fails with `Transmit failed / No route to destination`',
          causes: [
            'DHCPv6 does NOT deliver a default gateway option (`Router Option`)! Someone ran `ipv6 nd ra suppress all` on `Vlan200` thinking DHCPv6 replaces Router Advertisements completely.',
            'Or `ipv6 unicast-routing` was never enabled globally, so the router never emits RAs (`ff02::1`).'
          ],
          resolution: [
            'Verify with `show ipv6 interface Vlan200` (must NOT say `ND router advertisements are suppressed`).',
            'Ensure `ipv6 unicast-routing` is configured globally and remove `ipv6 nd ra suppress all` on host SVIs (use `no-autoconfig` on the prefix if stateful-only is desired, keeping RAs active!).'
          ]
        },
        {
          symptom:
            'An SVI interface shows `[TEN]` or `[DUP]` (`Duplicate`) next to its IPv6 address in `show ipv6 interface`, refusing all IPv6 traffic after cutover',
          causes: [
            'DAD (`Duplicate Address Detection`) received a Neighbor Advertisement (`NA`) from another device using the same Link-Local (`fe80::1`) or Global IPv6 address—often triggered by an L2 loop reflecting the switch’s own `NS` back, or two routers accidentally given identical `fe80::1` link-locals on the same VLAN!'
          ],
          resolution: [
            'Inspect `show ipv6 interface <if>` and `show logging | include DAD|DUP` to verify the conflicting MAC address.',
            'Ensure every router on a shared VLAN uses a unique Link-Local (`fe80::10:120:0:2` vs `:3`, reserving `fe80::1` solely for HSRP/VRRP VIPs!) and resolve any L2 spanning-tree loop before clearing/re-bouncing `ipv6`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does assigning ULA (`fd00::/8`) to dual-stack corporate workstations often result in 99% of internal connections silently falling back to IPv4?',
          a: 'RFC 6724 Default Address Selection assigns native IPv6 GUA precedence `40`, IPv4-mapped (`::ffff:0:0/96`) precedence `35`, and ULA (`fc00::/7`) precedence **`3`**! When a host resolves an internal hostname returning both an `A` record and a `fd00::` `AAAA` record, Happy Eyeballs / OS `getaddrinfo()` deterministically picks IPv4 over ULA unless administrators push custom prefix-policy tables to every OS.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must enterprise campus architects NEVER configure `ipv6 nd ra suppress all` on a server VLAN using Stateful DHCPv6 (`M=1, A=0`)?',
          a: 'DHCPv6 has zero mechanism to advertise a default router or prefix length! Even in pure Stateful DHCPv6 (`M=1, A=0`), endpoints rely 100% on periodic ICMPv6 Router Advertisements (`RA`) to learn their default gateway (`fe80::...`) and subnet mask/on-link status. Suppressing RAs leaves hosts with a `/128` DHCPv6 IP and zero default route—instead, leave RAs running with `no-autoconfig` (`A=0`) and `managed-config-flag` (`M=1`).',
          difficulty: 'Senior'
        },
        {
          q: 'What security vulnerability arises when configuring `/64` subnets on point-to-point router links instead of RFC 6164 `/127`, and how do you harden the P2P interface?',
          a: 'A `/64` point-to-point link contains `18 quintillion` valid on-link destinations. If an external scanner probes arbitrary IPs inside that `/64`, the router sees connected on-link destinations, creates `INCOMPLETE` NDP entries, punts `NS` lookups to CPU, and can exhaust the hardware Neighbor Cache—starving legitimate adjacencies. Configure RFC 6164 `/127` + `ipv6 nd ra suppress all` on all P2P router links.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks immediately if two HSRP/VRRP distribution switches on `Vlan120` both hardcode `ipv6 address fe80::1 link-local` as their interface address?',
          a: 'Every IPv6 interface runs Duplicate Address Detection (DAD) on boot for both Link-Local and Global addresses. If both switches share physical `fe80::1`, the second switch detects a conflict (`DUP`), disables IPv6 on `Vlan120` entirely, and breaks OSPFv3/EIGRPv6/FHRP! Assign distinct physical link-locals (`fe80::2` and `fe80::3`) and reserve `fe80::1` exclusively for the FHRP virtual IP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure SLAAC + RDNSS + `/127` P2P & Trigger Deterministic DAD Inspection',
        objectives: [
          'Deploy RFC 6164 `/127` P2P addressing with RA suppression alongside `A=1, O=1` + `RDNSS` client SVIs.',
          'Validate DAD state, Solicited-Node Multicast group joins, and NDP cache resolution.'
        ],
        steps: [
          'Enable `ipv6 unicast-routing` and configure `Ten1/0/1` as `2001:db8:100:1::0/127` with `ipv6 nd ra suppress all`.',
          'Configure `Vlan120` with `fe80::10:120:0:2`, `2001:db8:100:120::2/64`, `ipv6 nd other-config-flag`, and `ipv6 nd ra dns server`.',
          'Inspect `show ipv6 interface Vlan120` and `show ipv6 neighbors` to verify flags, solicited-node joins (`FF02::1:FF...`), and DAD status.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IPv6 Configuration Guide (Catalyst 8000): Implementing IPv6 Addressing and Basic Connectivity',
          url: 'https://www.cisco.com/c/en/us/td/docs/ios/ipv6/configuration/guide/xe-17/ipv6-xe-17-book-cat8000/m_ip6-addrg-bsc-con.html'
        },
        {
          label: 'RFC 6164: Using 127-Bit IPv6 Prefixes on Inter-Router Links',
          url: 'https://www.rfc-editor.org/info/rfc6164/'
        },
        {
          label: 'RFC 8200: Internet Protocol, Version 6 (IPv6) Specification',
          url: 'https://www.rfc-editor.org/info/rfc8200/'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 11. rt-ipv6-bgp-ospfv3-eigrpv6
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-ipv6-bgp-ospfv3-eigrpv6',
      title: 'Dual-Stack Campus Routing with MP-BGP IPv6 Unicast, OSPFv3 & EIGRPv6 Named Mode',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Deploy clean dual-stack IPv4+IPv6 campus and WAN routing on IOS-XE—isolating MP-BGP AFs (`no bgp default ipv4-unicast`), running OSPFv3 RFC 5340/5838 with Link-Local next-hops and IPSec/AT auth, and configuring EIGRPv6 Named Mode.',
      tags: [
        'IOS-XE 17.15',
        'MP-BGP',
        'OSPFv3',
        'EIGRPv6',
        'RFC 5340',
        'Dual-Stack',
        'Named Mode'
      ],
      overview:
        'Dual-stacking an enterprise network requires understanding subtle protocol shifts between IPv4 and IPv6 control planes. In MP-BGP, IOS-XE enables `ipv4 unicast` automatically for every defined neighbor unless `no bgp default ipv4-unicast` is configured—polluting pure IPv6 peerings or causing recursive next-hop errors if engineers mix IPv4 transport with IPv6 NLRI carelessly. In the IGP layer, OSPFv3 (`RFC 5340` / `RFC 5838`) decouples topology LSAs (`Type 1/2`) from prefix information (`Type 8 Link` + `Type 9 Intra-Area-Prefix`) and drops MD5 in favor of IPsec/Authentication Trailer, while EIGRPv6 Named Mode consolidates IPv4 and IPv6 under unified `router eigrp <NAME>` hierarchical policies with 64-bit Wide Metrics.',
      keyConcepts: [
        {
          term: 'MP-BGP `no bgp default ipv4-unicast` & Separate Transport Sessions',
          detail:
            'Always configure `no bgp default ipv4-unicast` inside `router bgp <ASN>` so an IPv6 neighbor (`neighbor 2001:db8::2 remote-as ...`) does NOT automatically try to negotiate `IPv4 Unicast` AF! Best practice runs **separate** IPv4 BGP sessions over IPv4 peers and IPv6 BGP sessions over IPv6 peers (`address-family ipv6` -> `neighbor ... activate`), ensuring clean `NEXT_HOP` resolution and fate-isolation—and always attach explicit `prefix-list` / `route-map` filters per AF.'
        },
        {
          term: 'OSPFv3 LSA Evolution (`Type 8` & `Type 9`) & Mandatory 32-Bit Router-ID',
          detail:
            'Unlike OSPFv2, OSPFv3 (`RFC 5340`) runs over IPv6 Link-Local (`fe80::`) packets (`FF02::5` / `FF02::6`) and removes IP prefixes from Router/Network LSAs (`Type 1/2`), moving them into **Type 8 Link LSA** (link-local + interface prefixes) and **Type 9 Intra-Area-Prefix LSA**—so adding a new `/64` triggers only a Partial Route Calculation (`PRC`)! Note OSPFv3 STILL requires a 32-bit `router-id` (`x.x.x.x`)—on IPv6-only routers with zero IPv4 interfaces, OSPFv3 fails to start until `router-id` is manually set.'
        },
        {
          term: 'OSPFv3 Multi-AF (`RFC 5838`) & Authentication Trailer (`RFC 7166`)',
          detail:
            'IOS-XE supports classic `ipv6 router ospf <pid>` (IPv6-only) AND unified `router ospfv3 <pid>` (`RFC 5838`) supporting both `address-family ipv4 unicast` and `address-family ipv6 unicast` (requiring `fe80::` link-local even for IPv4 AF!). Because OSPFv3 dropped plaintext/MD5 auth fields from its header, IOS-XE secures neighbors via `ipv6 ospf authentication key-chain` (RFC 7166 Authentication Trailer) or IPsec AH/ESP.'
        },
        {
          term: 'EIGRPv6 Named Mode Hierarchy & Wide Metrics',
          detail:
            'Classic `ipv6 router eigrp <ASN>` lacked modern SHA-256 HMAC authentication and Wide Metrics. **EIGRPv6 Named Mode** (`router eigrp CORP_NET` -> `address-family ipv6 unicast autonomous-system 100`) unifies `af-interface default` (`passive-interface`, `authentication mode hmac-sha-256`), `topology base`, and 64-bit Wide Metrics (`10G/25G/100G` differentiation) under one structured stanza.'
        },
        {
          term: 'IPv6 Dual-Stack Route-Map & BGP `NEXT_HOP` Pitfalls',
          detail:
            'If an engineer advertises IPv6 prefixes over an IPv4 iBGP/eBGP peering (anti-pattern except in 6PE), BGP encodes `::ffff:<IPv4>` as the IPv6 next-hop—requiring an explicit inbound/outbound `route-map` (`set ipv6 next-hop <IPv6>`) or forwarding breaks completely! Also remember `maximum-prefix` and `soft-reconfiguration` / Route-Refresh apply separately inside `address-family ipv6`.'
        }
      ],
      architectureDetails: [
        'Preconditions: Configure `ipv6 unicast-routing` globally, assign explicit 32-bit `router-id` values on OSPFv3, EIGRPv6, and BGP, enable IPv6 link-local addressing (`fe80::`) on every transit link, and configure `no bgp default ipv4-unicast` before adding IPv6 BGP neighbors.',
        'Platform Limits: Catalyst 9200 (`UADP 2.0 Mini`) supports reduced IPv6 route table scale (~`8K–16K` routes depending on SDM template vs `32K+` IPv4), whereas Catalyst 9500 (`UADP 3.0`) / `C9500X` (`Q200`) / Catalyst 8300 scale hundreds of thousands of IPv6 prefixes. Remember an IPv6 route occupies `2x` FIB entries relative to IPv4 on UADP (`128-bit` vs `32-bit`).',
        'Operational Risk Warning: Activating an IPv6 BGP neighbor in `router bgp` without explicit inbound/outbound `ipv6 prefix-list` filters—especially after forgetting `no bgp default ipv4-unicast`—can leak full global tables onto campus switches or drop IPv4 sessions on flap resets. Likewise, omitting `passive-interface default` in OSPFv3/EIGRPv6 lets rogue client devices form IGP adjacencies via link-local multicast.',
        'Deterministic Rollback: Export `show bgp ipv6 unicast summary`, `show ospfv3 neighbor`, and `show eigrp address-family ipv6 neighbors`. Roll back faulty peer or AF additions cleanly using `no neighbor <ipv6>` inside `address-family ipv6` or `shutdown` on the OSPFv3/EIGRPv6 instance.'
      ],
      cliConfigs: [
        {
          title: 'MP-BGP Dual-Stack (`no bgp default ipv4-unicast`), OSPFv3 Auth-Trailer & EIGRPv6 Named Mode',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. MP-BGP Separate IPv4 & IPv6 Sessions + Prefix Filtering ===
router bgp 65100
 bgp router-id 10.255.0.1
 bgp log-neighbor-changes
 no bgp default ipv4-unicast
 neighbor 198.51.100.1 remote-as 65200
 neighbor 2001:db8:1::1 remote-as 65200
 !
 address-family ipv4
  neighbor 198.51.100.1 activate
  neighbor 198.51.100.1 prefix-list PL_V4_OUT out
  maximum-paths 2
 exit-address-family
 !
 address-family ipv6
  network 2001:db8:100::/48
  neighbor 2001:db8:1::1 activate
  neighbor 2001:db8:1::1 prefix-list PL_V6_IN in
  neighbor 2001:db8:1::1 prefix-list PL_V6_OUT out
  neighbor 2001:db8:1::1 maximum-prefix 50000 80
  maximum-paths 2
 exit-address-family
!
! === 2. OSPFv3 RFC 5838 Multi-AF with Passive Default & Auth Trailer ===
router ospfv3 10
 router-id 10.255.0.1
 passive-interface default
 no passive-interface TenGigabitEthernet1/0/1
 address-family ipv6 unicast
  auto-cost reference-bandwidth 100000
  bfd all-interfaces
 exit-address-family
!
interface TenGigabitEthernet1/0/1
 ospfv3 10 ipv6 area 0
 ospfv3 authentication key-chain KC_OSPFV3_SHA
!
! === 3. EIGRPv6 Named Mode Option ===
router eigrp CORP_DUAL
 address-family ipv6 unicast autonomous-system 100
  eigrp router-id 10.255.0.1
  af-interface default
   passive-interface
  exit-af-interface
  af-interface TenGigabitEthernet1/0/2
   no passive-interface
   authentication mode hmac-sha-256 EIGRP_KEY_256
  exit-af-interface
 exit-address-family`
        },
        {
          title: 'Dual-Stack MP-BGP, OSPFv3 & EIGRPv6 Verification Commands',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `show bgp ipv6 unicast summary
show ospfv3 neighbor
show ospfv3 database link
show eigrp address-family ipv6 neighbors
show ipv6 route summary
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500# show bgp ipv6 unicast summary
! BGP router identifier 10.255.0.1, local AS number 65100
! Neighbor        V           AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd
! 2001:DB8:1::1   4        65200    1482    1479       48    0    0 3d11h           24
!
! Core-9500# show ospfv3 neighbor
! OSPFv3 10 address-family ipv6 (router-id 10.255.0.1)
! Neighbor ID     Pri   State           Dead Time   Interface ID    Interface
! 10.255.0.2        0   FULL/  -        00:00:38    14              TenGigabitEthernet1/0/1`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv6 unicast summary` verifies `2001:DB8:1::1` established with `24` accepted IPv6 prefixes (`no bgp default ipv4-unicast` preventing AF bleed), and `show ospfv3 neighbor` verifies `FULL/ -` over Link-Local `TenGigabitEthernet1/0/1` with Authentication Trailer and BFD active.',
      comparisonTable: {
        title: 'IPv6 Routing Protocol Architecture Comparison (IOS-XE)',
        headers: ['Feature', 'MP-BGP IPv6 Unicast', 'OSPFv3 (`RFC 5340/5838`)', 'EIGRPv6 Named Mode'],
        rows: [
          ['Transport / Multicast', 'TCP/179 over IPv6 peer IP', 'Link-Local (`FF02::5` / `FF02::6`)', 'Link-Local (`FF02::A`)'],
          ['Router-ID Requirement', '32-bit IPv4 format mandatory', '32-bit IPv4 format mandatory', '32-bit IPv4 format mandatory'],
          ['Authentication Method', 'TCP MD5 (`password`) / AO', 'RFC 7166 Auth Trailer / IPsec', 'HMAC-SHA-256 (`af-interface`)'],
          ['Topology vs Prefix Split', 'NLRI + `MP_REACH_NLRI` attr', 'Type 1/2 (Topo) vs Type 8/9 (Prefix)', 'DUAL Topology + Wide Metrics'],
          ['Key Deployment Pitfall', 'Omitting `no bgp default ipv4-unicast`', 'Missing `fe80::` or passive default', 'Mixing Classic vs Named syntax on peers']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'BGP peer `2001:db8:1::1` is `Established` in `show bgp ipv6 unicast summary` and receiving prefixes, yet zero IPv6 routes install into `show ipv6 route` (`r` or inaccessible next-hop)',
          causes: [
            'The engineer peered IPv6 Unicast AF over an **IPv4** BGP neighbor without rewriting `ipv6 next-hop`, leaving BGP routes stamped with unroutable IPv4-mapped `::FFFF:198.51.100.1` next-hops.',
            'Or iBGP received an eBGP IPv6 prefix whose external peering link is absent from OSPFv3 (`next-hop-self` omitted under `address-family ipv6`).'
          ],
          resolution: [
            'Inspect `show bgp ipv6 unicast <prefix>` to check the `Next Hop` field.',
            'Use native IPv6 peering (`2001:db8:1::1`) for IPv6 AF and enable `neighbor <ibgp-peer> next-hop-self` strictly inside `address-family ipv6` (never only at top-level IPv4!).'
          ]
        },
        {
          symptom:
            'OSPFv3 fails to form adjacency on a newly migrated IPv6-only router with `%OSPFv3-4-NORTRID: Could not pick a router-id`',
          causes: [
            'Because the router has zero active IPv4 interfaces or loopbacks (`no ip address`), IOS-XE cannot auto-derive a 32-bit router ID for OSPFv3 or EIGRPv6.'
          ],
          resolution: [
            'Explicitly configure `router-id 10.255.0.1` inside `router ospfv3 10` (and `eigrp router-id 10.255.0.1` inside Named Mode EIGRPv6).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must `no bgp default ipv4-unicast` be present in every dual-stack IOS-XE `router bgp` configuration before adding IPv6 BGP neighbors?',
          a: 'Without `no bgp default ipv4-unicast`, IOS-XE automatically activates `address-family ipv4 unicast` for every `neighbor` statement—even an IPv6 neighbor like `2001:db8:1::1`! That forces BGP to negotiate IPv4 Unicast over an IPv6 TCP session, exchanging malformed `0.0.0.0` or unusable IPv4 next-hops unless cleaned up manually inside `address-family ipv4`.',
          difficulty: 'Senior'
        },
        {
          q: 'How does OSPFv3 Type 8 (Link LSA) and Type 9 (Intra-Area-Prefix LSA) separation improve CPU stability in a large dual-stack campus compared to OSPFv2?',
          a: 'In OSPFv2, every interface IP/subnet sits directly inside Type 1 Router LSAs, so adding or bouncing one edge `/24` forces every router in the area to rerun full Dijkstra SPF. OSPFv3 removes IPv6 prefix data from Type 1/2 topology LSAs into Type 8 (link-local scope) and Type 9 (area scope) LSAs—so adding/flapping leaf `/64` subnets only runs cheap Partial Route Calculation (`PRC`) leaves without touching the SPF tree.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an enterprise architect configure separate IPv4 and IPv6 BGP peering sessions instead of carrying IPv6 NLRI inside an IPv4 MP-BGP peering session (or vice versa)?',
          a: 'Separate sessions enforce clean fate separation and native `NEXT_HOP` resolution: each protocol’s session runs over its own transport (`IPv4` for `IPv4`, `IPv6` for `IPv6`), avoids `::FFFF:<ipv4>` mapped next-hop failures, isolates control-plane policy errors to one address family, and guarantees a pure IPv6 link outage triggers immediate teardown only on the IPv6 BGP session.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens to OSPFv3 adjacencies when you migrate authentication from legacy IPsec (`ipv6 ospf authentication ipsec`) to RFC 7166 Authentication Trailer (`ospfv3 authentication key-chain`) across two core routers?',
          a: 'Authentication method changes are **not hitless**: IOS-XE drops incoming OSPFv3 Hellos whose authentication format mismatches (`IPsec ESP/AH` vs `AT` cryptographic digest in the OSPFv3 packet trailer). To minimize disruption, coordinate maintenance or apply `AT` sequentially across redundant equal-cost core paths rather than both links simultaneously.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Dual-Stack MP-BGP, OSPFv3 RFC 5838 & EIGRPv6 Named Mode',
        objectives: [
          'Verify isolated IPv4/IPv6 MP-BGP sessions using `no bgp default ipv4-unicast`.',
          'Validate OSPFv3 Type 8/9 LSAs and `PRC` behavior plus EIGRPv6 HMAC-SHA-256 neighbor bring-up.'
        ],
        steps: [
          'Configure `router bgp 65100` with `no bgp default ipv4-unicast` and separate IPv4 (`198.51.100.1`) and IPv6 (`2001:db8:1::1`) neighbors.',
          'Bring up `router ospfv3 10` with `router-id`, `passive-interface default`, and `ospfv3 authentication key-chain`.',
          'Add a new IPv6 `/64` loopback and confirm `show ospfv3 database intra-prefix` updates without incrementing full SPF counters.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring IPv6 Unicast Routing',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ipv6_unicast_routing.html'
        },
        {
          label: 'RFC 5340: OSPF for IPv6',
          url: 'https://www.rfc-editor.org/info/rfc5340/'
        },
        {
          label: 'Cisco IOS-XE IP Routing Guide: OSPFv3 Address Family Support (RFC 5838)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-afsupport-v3.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 12. rt-ipv6-nat64-6pe-6vpe
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-ipv6-nat64-6pe-6vpe',
      title: 'IPv6 Transition Engineering: Stateless/Stateful NAT64+DNS64, 6PE & 6VPE Over IPv4 MPLS Backbones',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Bridge IPv6-only pods and legacy IPv4 islands cleanly—engineering Stateful NAT64 (`64:ff9b::/96`) + DNS64 vs 464XLAT alongside MPLS 6PE (`RFC 4798`) and 6VPE (`RFC 4659`) over untouched IPv4 MPLS P cores.',
      tags: [
        'IOS-XE 17.15',
        'NAT64',
        'DNS64',
        '6PE',
        '6VPE',
        'MPLS',
        '464XLAT',
        'IPv6 Transition'
      ],
      overview:
        'Enterprises rarely switch an entire global network to pure IPv6 in one weekend. Two distinct architectural boundaries dominate multi-year IPv6 transitions: connecting **IPv6-only clients** to legacy IPv4-only applications via **NAT64 + DNS64** (`RFC 6146/6147`, augmented by `464XLAT` for IPv4-literal apps), and carrying **IPv6 global or VRF tenant traffic** across an existing IPv4 MPLS backbone via **6PE** (`RFC 4798`) and **6VPE** (`RFC 4659`) without upgrading core P routers to IPv6. Understanding exact label stacks, `Explicit-Null (Label 2)` semantics, and NAT64/DNSSEC breakage patterns prevents catastrophic deployment traps.',
      keyConcepts: [
        {
          term: 'Stateful NAT64 (`64:ff9b::/96`) + DNS64 Synthesis Mechanics',
          detail:
            'When an IPv6-only host queries `legacy.corp.com` and receives no `AAAA` record, the **DNS64** resolver queries the `A` record (e.g., `192.0.2.50`) and synthesizes a fake `AAAA` using the Well-Known Prefix `64:ff9b::/96` (`64:ff9b::c000:0232`). Packets routed to `64:ff9b::/96` hit the **Stateful NAT64** translator (e.g., Catalyst 8300/ASR1K), which maps the embedded low 32 bits to IPv4 destination `192.0.2.50` and translates the IPv6 source into a pooled IPv4 PAT address.'
        },
        {
          term: 'Stateless NAT64 vs 464XLAT (`CLAT` + `PLAT`) for IPv4 Literals',
          detail:
            'Stateless NAT64 maps IPv4/IPv6 addresses algorithmically `1:1` (requiring embedded IPv4 inside every host’s IPv6 address—no address conservation). Stateful NAT64 conserves IPv4 addresses via N:1 overload, but **breaks IPv4-literal applications** (`http://192.0.2.50` bypassing DNS64) and DNSSEC-validating stub resolvers! Adding `464XLAT` (`CLAT` on client translating `IPv4 -> IPv6 64:ff9b::` locally, `PLAT` Stateful NAT64 in network) restores IPv4-literal compatibility.'
        },
        {
          term: '6PE (`RFC 4798`): Global IPv6 Over IPv4 MPLS Core',
          detail:
            '6PE enables dual-stack PE routers to exchange global IPv6 prefixes over an untouched **IPv4-only MPLS P core** (running LDP/SR-MPLS). Edge PEs peer via `IPv4` MP-BGP carrying `address-family ipv6` + `neighbor <pe> send-label` (`AFI 2 / SAFI 4`), encoding the BGP next-hop as an IPv4-mapped IPv6 address (`::ffff:10.255.0.2`). Forwarding imposes a 2-label stack: outer LDP transport label to `PE2` + inner BGP IPv6 label (or `IPv6 Explicit-Null Label 2`).'
        },
        {
          term: '6VPE (`RFC 4659`): Per-VRF IPv6 L3VPN Over IPv4 MPLS',
          detail:
            '6VPE extends MPLS L3VPN (`VRF`) multi-tenancy to IPv6 without touching core P routers. PEs peer via `address-family vpnv6` (`RD` + `RT` extended communities) over the same IPv4 BGP Route Reflector mesh used for `vpnv4`, imposing outer LDP transport label + inner per-VRF/per-prefix VPNv6 label. Note that core P routers only swap the outer IPv4 LDP label and never inspect inner IPv6 headers!'
        },
        {
          term: '6PE/6VPE MPLS MTU & `Explicit-Null` (`Label 2`) Nuances',
          detail:
            'Because 6PE/6VPE stacks 2+ MPLS labels (`8+ bytes`) on top of an already larger `40-byte` IPv6 header (total `>= 1508–1524B` with VLAN/TE), core P/PE interfaces MUST support MPLS MTU `>= 1530` (or `9000` jumbo) or IPv6 PMTUD blackholes instantly—since IPv6 forbids mid-path router fragmentation! Furthermore, PHP (`Penultimate Hop Popping`) at the final P router MUST NOT strip a 6PE packet down to raw unlabeled IPv6 if the egress PE expects a labeled packet—hence `send-label` with BGP-allocated label or `IPv6 Explicit-Null (Label 2)` keeps MPLS framing intact to egress PE.'
        }
      ],
      architectureDetails: [
        'Preconditions: For NAT64, route `64:ff9b::/96` (or custom `/96` NSP) cleanly toward the NAT64 translator (`Cat8K/ASR1K` QFP; verify platform limits!) and disable `64:ff9b::/96` inside RFC 1918/private leakage filters unless local-scope NSP is used. For 6PE/6VPE, verify end-to-end IPv4 LDP LSPs between PE Loopback `/32`s (`show mpls forwarding-table`) and core MPLS MTU `>= 1530` bytes.',
        'Platform Limits: Stateful NAT64 on IOS-XE QFP (`Catalyst 8300 / ASR 1000`) scales millions of sessions in QFP, whereas **Catalyst 9200/9300 switches lack general Stateful NAT64 data-plane support** and **Catalyst 9500 MPLS 6PE/6VPE** requires Network Advantage licensing + exact UADP/Q200 SDM/MPLS profile validation (`show mpls label range`). Never assume a Catalyst 9300 closet switch can perform NAT64 or 6VPE!',
        'Operational Risk Warning: Enabling DNS64 globally without `RFC 8781 (PREF64)` or DNSSEC exclusions breaks applications running local DNSSEC stub validation (because DNS64 modifies the unsigned `AAAA` synthesis!). Similarly, deploying 6PE across an MPLS core where one transit `P` router has default `mpls mtu 1500` silently drops 1500-byte IPv6 traffic (8-byte label overhead exceeds 1500) unless PMTUD ICMPv6 `Packet-Too-Big` flows unimpeded.',
        'Deterministic Rollback: Keep `show nat64 translations` / `show bgp vpnv6 unicast all summary` baselines. Withdraw `64:ff9b::/96` from DNS64/routing to fall back dual-stack clients immediately to IPv4, or deactivate `address-family vpnv6` / `send-label` inside BGP PE templates if MPLS IPv6 migration triggers label/MTU regressions.'
      ],
      cliConfigs: [
        {
          title: 'Stateful NAT64 (`64:ff9b::/96`) on Catalyst 8300 QFP Router',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / ASR 1000)',
          code: `! === 1. Enable NAT64 on IPv6-Facing & IPv4-Facing Interfaces ===
interface GigabitEthernet0/0/0
 description IPv6-Only Campus Side
 ipv6 address 2001:db8:200::1/64
 nat64 enable
!
interface GigabitEthernet0/0/1
 description Legacy IPv4 Core Side
 ip address 198.51.100.2 255.255.255.252
 nat64 enable
!
! === 2. Well-Known Prefix 64:ff9b::/96 + Stateful NAT64 Pool ===
nat64 prefix stateful 64:ff9b::/96
ipv6 access-list ACL_NAT64_V6_CLIENTS
 permit ipv6 2001:db8:200::/56 any
!
nat64 v4 pool POOL_NAT64_V4 198.51.100.16 198.51.100.30
nat64 v6v4 list ACL_NAT64_V6_CLIENTS pool POOL_NAT64_V4 overload
! Optional: tune BIB/TCP session limits to protect QFP memory
nat64 translation max-entries 500000`
        },
        {
          title: '6PE (`send-label`) & 6VPE (`vpnv6`) PE Configuration + Simulated MPLS Output',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. 6PE & 6VPE Over Untouched IPv4 MPLS Core ===
vrf definition CORP_PROD
 rd 65100:10
 address-family ipv6
  route-target export 65100:10
  route-target import 65100:10
 exit-address-family
!
router bgp 65100
 no bgp default ipv4-unicast
 neighbor 10.255.0.2 remote-as 65100
 neighbor 10.255.0.2 update-source Loopback0
 !
 ! --- 6PE (Global IPv6 over IPv4 BGP Peer + send-label) ---
 address-family ipv6
  network 2001:db8:100::/48
  neighbor 10.255.0.2 activate
  neighbor 10.255.0.2 send-label
 exit-address-family
 !
 ! --- 6VPE (Multi-Tenant VRF IPv6 over IPv4 MPLS Core) ---
 address-family vpnv6
  neighbor 10.255.0.2 activate
  neighbor 10.255.0.2 send-community extended
 exit-address-family
 !
 address-family ipv6 vrf CORP_PROD
  redistribute connected
 exit-address-family
!
! === Simulated IOS-XE CLI Output (offline model) ===
! PE1# show bgp ipv6 unicast 2001:db8:200::/48
! BGP routing table entry for 2001:db8:200::/48, version 14
! Paths: (1 available, best #1, table default)
!   Refresh Epoch 1
!   Local
!     ::FFFF:10.255.0.2 (metric 20) from 10.255.0.2 (10.255.0.2)
!       Origin IGP, localpref 100, valid, internal, best
!       mpls labels in/out nolabel/27
!
! PE1# show mpls forwarding-table 10.255.0.2
! Local      Outgoing   Prefix           Bytes Label   Outgoing   Next Hop
! Label      Label      or Tunnel Id     Switched      interface
! 24         19         10.255.0.2/32    8420912       Te1/0/1    10.255.1.2`
        }
      ],
      expected:
        'Simulated evidence: `show bgp ipv6 unicast 2001:db8:200::/48` confirms 6PE path resolution via IPv4-mapped `::FFFF:10.255.0.2` carrying BGP label `27`, which resolves recursively onto outer LDP label `19` (`show mpls forwarding-table 10.255.0.2`) across an IPv4-only MPLS P core.',
      comparisonTable: {
        title: 'IPv6 Transition Architectures Comparison',
        headers: ['Technology', 'Problem Solved', 'Core Network Requirement', 'Key Limitation / Risk'],
        rows: [
          ['Stateful NAT64 + DNS64', 'IPv6-only clients -> IPv4 servers', 'Routed `64:ff9b::/96` + QFP (`Cat8K`)', 'Breaks IPv4 literals & validating DNSSEC stubs'],
          ['464XLAT (`CLAT + PLAT`)', 'Adds IPv4-literal app support to NAT64', 'Client `CLAT` + network `NAT64`', 'Requires OS CLAT (built into Android/iOS/Win11)'],
          ['Stateless NAT64', 'Deterministic 1:1 high-scale mapping', 'Prefix-embedded IPv4-in-IPv6 scheme', 'No IPv4 address conservation (1:1 consumption)'],
          ['6PE (`RFC 4798`)', 'Global IPv6 over IPv4 MPLS core', 'IPv4 LDP/SR + `send-label` on PEs', 'Requires MPLS MTU >= 1530 + IPv4-mapped NH'],
          ['6VPE (`RFC 4659`)', 'VRF-isolated IPv6 VPNs over IPv4 MPLS', 'IPv4 LDP/SR + `vpnv6` on PEs', 'Requires Network Advantage & PE VRF label scale']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '6PE and 6VPE BGP sessions are `Established` and exchanging routes with `::FFFF:10.255.0.2`, yet IPv6 `ping` above `1450` bytes fails silently across the MPLS core',
          causes: [
            'One core `P` router interface carries default `mpls mtu 1500` (or `ip mtu 1500`), dropping `1500B` IPv6 payloads plus 8 bytes of outer LDP + inner 6PE/6VPE MPLS labels (`1508B`).',
            'Or `::FFFF:10.255.0.2` fails recursive resolution because the `PE` loopback `/32` was summarized in OSPF (`LDP` breaks when `/32` FECs get summarized!).'
          ],
          resolution: [
            'Verify end-to-end labeled path MTU with `ping mpls ipv4 10.255.0.2/32 size 1520` and set physical/MPLS MTU `>= 1530` (ideally `9000`) on all core P/PE trunks.',
            'Confirm exact `/32` host routes for all PE Loopbacks (`show mpls ldp bindings` + `show mpls forwarding-table`).'
          ]
        },
        {
          symptom:
            'IPv6-only clients behind Stateful NAT64 reach `https://portal.corp.example` cleanly via DNS64, yet a hardcoded client-server monitor connecting to `192.0.2.50:8443` fails immediately',
          causes: [
            'Hardcoded IPv4 literal strings bypass DNS64 synthesis completely—the IPv6-only host has no local IPv4 stack to send packets to `192.0.2.50`.'
          ],
          resolution: [
            'Migrate the application to FQDN resolution (`DNS64` synthesizes `64:ff9b::c000:0232`), OR enable **CLAT** (`464XLAT` via RFC 8781 `PREF64` RA option) on client endpoints so the client translates `192.0.2.50` -> `64:ff9b::c000:0232` locally.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does 6PE forward IPv6 packets across an MPLS backbone whose P routers run strictly IPv4 + LDP with zero IPv6 interfaces or routing?',
          a: 'On edge PEs, `neighbor <remote-pe> send-label` exchanges IPv6 prefixes (`AFI 2 / SAFI 4`) over an IPv4 MP-BGP session, encoding the IPv4 PE loopback as `::FFFF:<PE-IPv4>` alongside an MPLS inner label (`Label 2` Explicit-Null or dynamic BGP label). Ingress PE pushes `[Outer LDP Label to Egress PE] + [Inner 6PE Label]` and sends an MPLS-encapsulated frame—P routers swap only the outer LDP label without ever parsing the IPv6 header.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can summarizing PE Loopback `/32` routes inside an OSPF area border break both 6PE and 6VPE traffic forwarding even while IPv6 BGP prefixes remain `Valid/Best`?',
          a: 'LDP binds transport labels to exact `/32` host FECs (`10.255.0.2/32`). If an ABR summarizes `10.255.0.0/24` instead of advertising exact `/32` loopbacks, LDP fails to establish an end-to-end LSP to `10.255.0.2/32`, falling back to `untagged` IPv4 forwarding on the P core—where P routers have zero IPv6 routes and drop the inner 6PE/6VPE packet immediately.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain why a single Stateful NAT64 + DNS64 translator breaks BOTH hardcoded IPv4 literals AND DNSSEC-validating clients, and what standards solve each.',
          a: 'IPv4 literals (`192.0.2.50`) never trigger DNS queries, bypassing DNS64 completely—solved by **464XLAT** (`CLAT` on endpoint + Stateful NAT64 `PLAT`). Validating DNSSEC stub resolvers reject DNS64-synthesized `AAAA` records (`64:ff9b::...`) because the DNS64 server alters the answer without holding the domain’s RRSIG private key—solved by pushing the NAT64 prefix directly to clients via **RFC 8781 (`PREF64` RA option)** / **RFC 7050 (`ipv4only.arpa`)** so the host synthesizes `64:ff9b::` locally after verifying DNSSEC.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare 6PE vs 6VPE operationally: when does an architect choose 6VPE even for a single corporate enterprise network?',
          a: 'Choose 6PE when carrying a single global IPv6 routing table across an existing IPv4 MPLS core (`internet/global` table). Choose **6VPE** (`address-family vpnv6`) whenever the enterprise isolates IPv6 traffic across multiple VRFs (`Corp`, `OT`, `Guest`, `DMZ`) with separate `RD`/`RT` policies—keeping all tenants strictly isolated end-to-end using the exact same `vpnv4` operational model.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Stateful NAT64 & Verify 2-Label MPLS 6PE/6VPE Forwarding Stack',
        objectives: [
          'Validate `64:ff9b::/96` stateful translation on IOS-XE QFP.',
          'Trace inner 6PE/6VPE BGP labels resolved recursively over outer IPv4 LDP transport labels.'
        ],
        steps: [
          'Configure `nat64 prefix stateful 64:ff9b::/96` and `nat64 v6v4 list ... pool ... overload` on a simulated Cat8K gateway; verify `show nat64 translations`.',
          'Configure `neighbor 10.255.0.2 send-label` (`address-family ipv6`) and `address-family vpnv6` between two MPLS PEs.',
          'Run `show bgp ipv6 unicast` and `show mpls forwarding-table` to confirm the 2-label transport+service stack.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring IPv6 Provider Edge over MPLS (6PE)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/configuring_ipv6___provider_edge_over_mpls__6pe_.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring IPv6 VPN Provider Edge over MPLS (6VPE)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/configuring_ipv6_vpn___provider_edge_over_mpls__6vpe_.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring Stateful NAT64',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_stateful_network_address_translation64.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 13. rt-ipv6-pmtud-ra-guard-tshoot
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-ipv6-pmtud-ra-guard-tshoot',
      title: 'IPv6 Production Triage: ICMPv6 Packet-Too-Big Filtering, RA-Guard Spoofing & NDP Neighbor Cache Exhaustion',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Resolve high-severity IPv6 production failures—remediating ICMPv6 Type 2 PTB blackholes across tunnels/WANs, hardening Catalyst 9000 First-Hop Security against extension-header RA-Guard bypass, and capping NDP Neighbor Cache exhaustion.',
      tags: [
        'IOS-XE 17.15',
        'IPv6 Troubleshooting',
        'PMTUD',
        'ICMPv6 PTB',
        'RA-Guard',
        'FHS',
        'NDP Exhaustion'
      ],
      overview:
        'Because IPv6 eliminates mid-path router fragmentation (RFC 8200) and moves address resolution into ICMPv6 Neighbor Discovery (NDP), three distinct operational incidents break dual-stack networks immediately after rollout: perimeter ACLs dropping ICMPv6 `Type 2 (Packet-Too-Big)` creating silent Path MTU Discovery (PMTUD) blackholes over GRE/IPsec/PPPoE tunnels, rogue or misconfigured hosts hijacking VLAN traffic with forged Router Advertisements (`RA`), and external `/64` port scans exhausting switch NDP Neighbor Caches. Hardening IPv6 requires precision ICMPv6 ACLs, Catalyst 9000 First-Hop Security (`FHS`) RA-Guard policies, and per-interface NDP cache thresholds.',
      keyConcepts: [
        {
          term: 'ICMPv6 Type 2 (`Packet-Too-Big`) PMTUD Blackholes',
          detail:
            'In IPv4, routers fragment oversized packets unless `DF=1`. In IPv6, transit routers **never fragment** (`RFC 8200`); they drop packets exceeding egress MTU and return `ICMPv6 Type 2 Code 0 (PTB)`. If a firewall blocks all ICMPv6 blindly, TCP 3-way handshakes (`SYN`/`ACK`) and small DNS/ICMP pings succeed, while TLS `ServerHello` or large HTTPS/API transfers hang forever! Permit ICMPv6 Types `1, 2, 3, 4` across all transit ACLs and apply `ipv6 tcp adjust-mss 1360` on tunnels.'
        },
        {
          term: 'Rogue RA Spoofing & Extension Header Evasion (`RA-Guard`)',
          detail:
            'Any unauthenticated endpoint emitting an unsolicited ICMPv6 `RA` (`Type 134`) can become the default gateway for an entire VLAN (`Man-in-the-Middle` or blackhole). Simple stateless ACLs blocking ICMPv6 `134` fail when attackers chain IPv6 Extension Headers (`Hop-by-Hop` + `Fragment Header`) to hide the `ICMPv6` header past ASIC parsing depth. Catalyst 9000 `FHS` (`ipv6 nd raguard policy`) inspects full header chains and drops rogue/fragmented RAs on `device-role host` ports.'
        },
        {
          term: 'NDP Neighbor Cache Exhaustion & Scanning DoS Mitigation',
          detail:
            'Scanning arbitrary addresses inside a `/64` subnet forces the last-hop router to allocate `INCOMPLETE` NDP cache entries and punt `NS` probes to the CPU. Defend SVIs using Catalyst 9000 **NDP Cache Management** (`ipv6 nd cache interface-limit`, `ipv6 nd cache expire`), CoPP rate-limiting (`system-cpp-police-l3mcast` / `arp-nd`), `ipv6 source-guard` (`FHS`), and RFC 6164 `/127` on P2P links.'
        },
        {
          term: 'IPv6 First-Hop Security (`FHS`) Binding Table Architecture',
          detail:
            'Catalyst 9000 FHS pairs `RA-Guard` (`ipv6 nd raguard`), `DHCPv6 Guard` (`ipv6 dhcp guard`), `NDP Inspection` (`ipv6 nd inspection`), and `IPv6 Source Guard` (`ipv6 source-guard`) backed by a unified `device-tracking` IPv6 binding table—mirroring IPv4 DHCP Snooping + DAI + IPSG without blind legacy static ACL failures.'
        },
        {
          term: 'PMTUD Verification via `DF`-Equivalent IPv6 Ping (`sweep` / `size`)',
          detail:
            'In IOS-XE IPv6 `ping`, fragmentation by intermediate routers is already forbidden (`RFC 8200`), though the *source* stack will fragment locally unless you specify no-fragment behavior or verify exact payload boundary (`ping ipv6 <dst> size 1450` vs `1500`). Correlating `1400B` success against `1500B` timeout with zero `ICMPv6 Type 2` counters proves PMTUD filtering.'
        }
      ],
      architectureDetails: [
        'Preconditions: Permit mandatory transit ICMPv6 error/PMTUD messages (`Type 1 Destination Unreachable`, `Type 2 Packet-Too-Big`, `Type 3 Time Exceeded`, `Type 4 Parameter Problem`) and link-local NDP (`133–136`) in all router/firewall ACLs, enable `ipv6 device-tracking` policies cleanly on Catalyst 9000 access VLANs, and classify trunks vs user ports before enabling `ipv6 nd raguard`.',
        'Platform Limits: Catalyst 9200/9300 FHS binding tables scale up to `~2,000–4,000` IPv6 entries depending on SKU/SDM—remember each dual-stack device can register multiple dynamic privacy IPv6 addresses (`RFC 8981`) per MAC, requiring `device-tracking` `limit address-count` per port (`e.g., max 4–8 IPv6 per MAC`) to avoid binding-table exhaustion.',
        'Operational Risk Warning: Attaching a host-role `RA-Guard` policy (`device-role host`) onto an uplink trunk connecting to distribution switches or an enterprise router immediately drops legitimate RAs VLAN-wide, stripping IPv6 gateways from every workstation on that access switch! Always explicitly apply `device-role router` (or omit host policy) on verified router/uplink trunks.',
        'Deterministic Rollback: Save pre-change ACLs and `show ipv6 nd raguard policy` configs. Remove misapplied `RA-Guard` from uplinks immediately via `no ipv6 nd raguard attach-policy ...` on the trunk, and disable over-strict `ipv6 nd cache interface-limit` if legitimate high-density VDI/server VLANs exceed the cap.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 FHS `RA-Guard` Policies, NDP Cache Limits & Safe ICMPv6 Transit ACL',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. First-Hop Security RA-Guard Policies ===
ipv6 nd raguard policy RAGUARD_HOST
 device-role host
!
ipv6 nd raguard policy RAGUARD_ROUTER_UPLINK
 device-role router
!
interface range GigabitEthernet1/0/1 - 48
 description Access Endpoints (Drop Rogue & Extension-Header RAs)
 ipv6 nd raguard attach-policy RAGUARD_HOST
!
interface Port-channel1
 description Uplink to Core Distribution Routers
 ipv6 nd raguard attach-policy RAGUARD_ROUTER_UPLINK
!
! === 2. NDP Cache Hardening on Core SVI ===
interface Vlan120
 ipv6 nd cache interface-limit 1024
 ipv6 nd cache expire 300
!
! === 3. Transit Perimeter ACL Allowing ICMPv6 PMTUD (Type 2) ===
ipv6 access-list ACL_WAN_EDGE_IN
 permit icmp any any packet-too-big
 permit icmp any any time-exceeded
 permit icmp any any unreachable
 permit icmp any any parameter-problem
 permit icmp any any echo-request
 permit icmp any any echo-reply
! Link-local NDP permitted only from FE80::/10
 permit icmp fe80::/10 any nd-na
 permit icmp fe80::/10 any nd-ns
 permit icmp fe80::/10 any router-advertisement
 permit icmp fe80::/10 any router-solicitation`
        },
        {
          title: 'PMTUD MSS Clamping on Tunnels & FHS/NDP Triage Diagnostics',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / Catalyst 8300)',
          code: `! === Tunnel Interface IPv6 MSS Clamping ===
! interface Tunnel100
!  ipv6 tcp adjust-mss 1360
!
show ipv6 nd raguard policy RAGUARD_HOST
show device-tracking database
show ipv6 neighbors statistics
show ipv6 traffic | include Too Big|Drops|Neighbor
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Access-SW1# show ipv6 nd raguard policy RAGUARD_HOST
! Policy RAGUARD_HOST configuration:
!   device-role host
!   Target: Gi1/0/14
!   Counters:
!     Packets Received:   148
!     Packets Forwarded:  0
!     Packets Dropped:    148  (Rogue RA / Fragment-Header drop on Gi1/0/14)
!
! Core-9500# show ipv6 traffic | include Too Big|Neighbor
!   ICMPv6 statistics:
!     Rcvd: 0 Redirects, 0 Unreachable, 412 Packet Too Big
!     Sent: 0 Redirects, 18 Unreachable, 1294 Packet Too Big`
        }
      ],
      expected:
        'Simulated evidence: `show ipv6 nd raguard policy RAGUARD_HOST` proves `148` rogue/fragmented RAs blocked cleanly on access port `Gi1/0/14` while `Port-channel1` passes legitimate router RAs via `device-role router`, and `show ipv6 traffic` confirms active `Packet Too Big` counters (`412` received / `1294` sent) without ACL suppression.',
      comparisonTable: {
        title: 'IPv6 Production Triage & Hardening Matrix',
        headers: ['Failure / Attack Vector', 'Symptom Signature', 'Why Legacy IPv4 Habit Fails', 'IOS-XE Remediation'],
        rows: [
          ['ICMPv6 `PTB` Blocked', 'SSH/TLS handshake opens, large HTTPS stalls', 'IPv4 fragments mid-path; IPv6 never does', 'Permit `packet-too-big` + `ipv6 tcp adjust-mss`'],
          ['Rogue RA / ICS Spoofing', 'Clients route IPv6 via unknown `fe80::`', 'Stateless L2 ACL bypassed by IPv6 ext headers', '`ipv6 nd raguard` (`host` vs `router`)'],
          ['NDP `/64` Port Scan DoS', 'CPU punt spikes + legitimate hosts lose NDP', 'IPv4 subnets are `/24` (`254` hosts), not `2^64`', '`ipv6 nd cache interface-limit` + `/127` P2Ps'],
          ['Privacy IP Binding Exhaustion', 'New hosts fail IPv6 FHS on busy Wi-Fi VLAN', 'IPv4 uses 1 IP/MAC; IPv6 spawns temp RFC 8981 IPs', 'Bound `device-tracking` max-addrs per port']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After hardening the WAN perimeter with a strict firewall/ACL, IPv6 `ping` and SSH logins work cleanly, yet Git clones, HTTPS downloads, and SAML assertions hang indefinitely over IPsec/GRE',
          causes: [
            'The perimeter ACL blocked `ICMPv6 Type 2 (Packet-Too-Big)`, preventing Path MTU Discovery from dropping sender segment sizes from `1500` down to tunnel MTU `1420`.'
          ],
          resolution: [
            'Inspect `show ipv6 traffic | include Too Big` and packet captures on the WAN edge.',
            'Add explicit `permit icmp any any packet-too-big` (plus Types 1, 3, 4) on all WAN/DMZ ACLs and configure `ipv6 tcp adjust-mss 1360` on GRE/IPsec tunnel interfaces.'
          ]
        },
        {
          symptom:
            'Moments after enabling `ipv6 nd raguard` across all interfaces in an IDF closet, dual-stack laptops lose their IPv6 default routes and fall back exclusively to IPv4',
          causes: [
            'The `RAGUARD_HOST` (`device-role host`) policy was accidentally attached to the distribution uplink (`Port-channel1`) as well as access ports—dropping every legitimate core Router Advertisement entering the switch!'
          ],
          resolution: [
            'Inspect `show ipv6 nd raguard policy` and `show running-config interface Port-channel1`.',
            'Replace `RAGUARD_HOST` on all switch-to-router/core trunks with `RAGUARD_ROUTER_UPLINK` (`device-role router`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can blocking ICMPv6 unconditionally at an enterprise perimeter firewall allow TCP 3-way handshakes (`SYN`/`SYN-ACK`/`ACK`) and small DNS pings to succeed while silently hanging every HTTPS file download?',
          a: 'IPv6 forbids transit routers from fragmenting packets (`RFC 8200`). Small TCP control packets (`60 bytes`) traverse `1420-byte` WAN/VPN links effortlessly, completing the handshake. The instant the web server sends a `1500-byte` TLS `Certificate` or HTTP segment, the tunnel router drops it and sends `ICMPv6 Type 2 (Packet-Too-Big)` back—if the firewall drops `Type 2`, the server retransmits `1500-byte` frames endlessly until TCP times out.',
          difficulty: 'Senior'
        },
        {
          q: 'How does an attacker defeat a naive Catalyst port ACL blocking `ICMPv6 Type 134`, and why does IOS-XE `ipv6 nd raguard` stop the attack?',
          a: 'By inserting chained IPv6 Extension Headers (`Hop-by-Hop` + `Routing` or `Fragment Header`) before the `ICMPv6` header, an attacker pushes `Type 134` deeper into the frame than simple stateless L4 port-offset ACLs parse—or splits the RA across two tiny fragments (`RFC 6980` prohibited fragmented RAs). Catalyst 9000 `FHS` `RA-Guard` walks the full extension-header chain in hardware/punted inspection and drops both rogue RAs and malformed fragmented ND messages on `device-role host` ports.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain why an attacker scanning unallocated addresses in a `/64` user VLAN creates a much larger NDP CPU/cache exhaustion threat than scanning an IPv4 `/24` VLAN.',
          a: 'An IPv4 `/24` holds at most `254` host addresses, bounding ARP table growth. An IPv6 `/64` contains `18.4 quintillion` valid on-link addresses; scanning just `50,000` unused IPs in 2 seconds triggers `50,000` CPU `NS` resolutions and `INCOMPLETE` NDP cache allocations on the gateway switch—evicting legitimate gateway/host entries or saturating CoPP unless `ipv6 nd cache interface-limit` and CoPP NDP policers cap unknown lookups.',
          difficulty: 'Principal'
        },
        {
          q: 'When sizing `ipv6 device-tracking` binding limits per access port on a corporate campus switch, why does setting `limit address-count 1` break Windows and macOS workstations while working fine for IPv4?',
          a: 'By design, a single dual-stack workstation acquires multiple simultaneous IPv6 addresses on one NIC: its `fe80::` link-local, a stable SLAAC/DHCPv6 GUA, plus rotating RFC 8981 **Temporary Privacy Addresses** (`2–7` concurrent `/128` bindings across 24-hour lifetimes!). Setting a per-port/MAC limit of `1` blocks privacy extensions and breaks outbound IPv6—size `limit address-count` to at least `6–10` per single workstation port.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce FHS `RA-Guard`, NDP Cache Caps & Diagnose Simulated ICMPv6 PTB Filtering',
        objectives: [
          'Verify `RA-Guard` drops rogue/fragmented RAs on host ports while passing router RAs on `device-role router` trunks.',
          'Validate PMTUD `ICMPv6 Type 2` transit permitting vs blackhole recovery.'
        ],
        steps: [
          'Configure `RAGUARD_HOST` (`device-role host`) on access ports and `RAGUARD_ROUTER_UPLINK` (`device-role router`) on `Po1`.',
          'Apply `ipv6 nd cache interface-limit 1024` on `Vlan120` and inspect `show ipv6 nd raguard policy`.',
          'Simulate a `1400B` tunnel bottleneck with `ACL_WAN_EDGE_IN` blocking vs permitting `packet-too-big` and observe `show ipv6 traffic` counters.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Enhanced IPv6 Neighbor Discovery Cache Management',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/enhanced_ipv6_neighbor_discovery_cache_management.html'
        },
        {
          label: 'RFC 8200: Internet Protocol, Version 6 (IPv6) Specification',
          url: 'https://www.rfc-editor.org/info/rfc8200/'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 14. rt-fhrp-hsrp-vrrp-glbp
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-fhrp-hsrp-vrrp-glbp',
      title: 'FHRP Engineering: HSRPv2, VRRPv3 & GLBP Object Tracking, Preempt Delay & Sub-Second BFD Coupling',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer predictable default-gateway failover on enterprise SVIs and WAN edge routers—comparing HSRPv2, VRRPv3 (IPv4/IPv6), and GLBP alongside boolean Object Tracking, `preempt delay minimum`, and BFD coupling.',
      tags: [
        'IOS-XE 17.15',
        'FHRP',
        'HSRPv2',
        'VRRPv3',
        'GLBP',
        'Object Tracking',
        'BFD'
      ],
      overview:
        'First Hop Redundancy Protocols (FHRP) shield Layer 2 access VLANs from single-gateway outages, yet careless defaults create multi-second blackholes, split-brain active pairs, or persistent asymmetric routing. Choosing between Cisco `HSRPv2` (UDP `1985`, `224.0.0.102`), multi-vendor `VRRPv3` (RFC 5798, IP proto `112`, unified IPv4+IPv6), and legacy `GLBP` (`AVG`/`AVF` load-balancing—unsupported on modern Catalyst StackWise Virtual / EVPN SVIs!) requires knowing exact platform rules. Just as critical: pairing uplink `track` objects with `preempt delay minimum` prevents a rebooting primary gateway from seizing the Virtual IP before OSPF/BGP finishes populating the FIB, while `standby bfd` slashes failover from 10 seconds down to sub-second detection.',
      keyConcepts: [
        {
          term: 'HSRPv2 vs VRRPv3 vs GLBP Protocol Mechanics & Virtual MACs',
          detail:
            '`HSRPv2` (`standby version 2`) expands groups to `0–4095`, separates IPv4 (`224.0.0.102`) and IPv6 (`FF02::66`), and uses vMAC `0000.0c9f.fxxx` (`IPv4`) / `0005.73a0.0xxx` (`IPv6`). `VRRPv3` (`fhrp version vrrp v3`) uses standard IP proto `112` (`224.0.0.18` / `FF02::12`), unified IPv4+IPv6 support, and vMAC `0000.5e00.01xx`/`02xx` (and VRRP permits using a router’s real interface IP as VIP at priority `255`). `GLBP` elects one AVG distributing up to 4 AVF vMACs (`0007.b400.xxyy`) in ARP replies.'
        },
        {
          term: 'Boolean Object Tracking (`track ... list boolean and/or`)',
          detail:
            'Tracking a single physical uplink (`track 1 interface Te1/0/1 line-protocol`) fails whenever a switch has dual uplinks (dropping on just 1 uplink loss!) or when an upstream ISP suffers a soft brownout while physical carrier stays `up/up`. Combine dual uplinks with `track 10 list boolean or` (stays UP as long as EITHER uplink is up!) or pair `ip route ... reachability` + `ip sla` probes before decrementing HSRP/VRRP priority.'
        },
        {
          term: '`preempt delay minimum 60–180` (Preventing Reboot Blackholes)',
          detail:
            'By default, HSRP disables `preempt`, whereas VRRP enables `preempt` immediately! Enabling `preempt` without `delay minimum` causes a crashing primary gateway to reclaim the VIP **3 seconds** after its SVI boots—often `20–45 seconds` BEFORE OSPF/BGP finishes adjacency sync and FIB programming—blackholing the entire VLAN! Always set `preempt delay minimum 60` (or `120–180` for full-table BGP).'
        },
        {
          term: 'Sub-Second FHRP BFD Coupling (`standby bfd`) vs Aggressive Hellos',
          detail:
            'Tuning HSRP hellos down to `msec 200` / hold `msec 600` generates heavy CPU control-plane interrupts across dozens of VLANs and causes false flips during supervisor CPU spikes. Instead, keep sane HSRP timers (`1s / 3s` or `3s / 10s`) and couple `standby bfd` (single shared BFD session per peer link!) so a hardware-offloaded `150ms` BFD failure triggers immediate HSRP/VRRP standby promotion across all coupled SVIs.'
        },
        {
          term: 'STP Root Alignment & Catalyst 9000 SVL/Anycast Replacement',
          detail:
            'In classic L2 distribution pairs, ALWAYS anchor STP Root Bridge and HSRP/VRRP Active on the exact same switch so uplink frames never cross the L2 inter-switch trunk unnecessarily. Note that on **Catalyst 9500/9600 StackWise Virtual (`SVL`)** or **EVPN VXLAN**, you eliminate FHRP completely in favor of a single SVL Active SVI or Distributed Anycast Gateway!'
        }
      ],
      architectureDetails: [
        'Preconditions: Verify identical FHRP version (`standby version 2` or `fhrp version vrrp v3`) and group numbers on both gateways, anchor STP Root onto the HSRP/VRRP Active switch (`spanning-tree vlan <x> root primary`), and confirm `bfd` is enabled on the shared L2/L3 transit link before enabling `standby bfd`.',
        'Platform Limits: Catalyst 9200/9300/9500 support HSRPv2 and VRRPv3 natively; **GLBP is unsupported on Catalyst 9000 L2/SVI switches** (router/WAN IOS-XE platform feature like Cat8K/ASR1K) and incompatible with many firewall HA/port-security topologies due to multiple AVF vMACs per VLAN. Also watch HSRPv1 group `0–255` limits vs HSRPv2 `0–4095` VLAN-ID alignment.',
        'Operational Risk Warning: Using `preempt` with `delay minimum 0` on a BGP WAN edge router causes catastrophic traffic loss on every router reload while BGP downloads 900K prefixes or converges iBGP. Also, mismatching HSRP/VRRP timers (`3s` vs `1s`) or forgetting `standby mac-refresh` / `vrrp` multicast permits in VACLs creates dual-active `split-brain` VIPs!',
        'Deterministic Rollback: Export `show standby brief` / `show vrrp brief` and `show track`. Revert broken tracking/BFD rules cleanly via `no standby <grp> track <id>` or `no standby bfd`—leaving the surviving gateway active until control-plane stability is confirmed.'
      ],
      cliConfigs: [
        {
          title: 'HSRPv2 Dual-Stack with Boolean Track, Preempt Delay & BFD Coupling',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9300)',
          code: `! === 1. Boolean Track: Only Decrement Priority If BOTH Core Uplinks Fail ===
track 1 interface TenGigabitEthernet1/0/1 line-protocol
track 2 interface TenGigabitEthernet1/0/2 line-protocol
track 10 list boolean or
 object 1
 object 2
!
! === 2. BFD Template & Interface Binding for FHRP Coupling ===
bfd-template single-hop BFD_FHRP_150MS
 interval min-tx 150 min-rx 150 multiplier 3
!
interface Vlan120
 description Corporate Access SVI (HSRPv2 + BFD + Boolean Track)
 ip address 10.120.0.2 255.255.255.0
 ipv6 address fe80::10:120:0:2 link-local
 ipv6 address 2001:db8:100:120::2/64
 bfd template BFD_FHRP_150MS
 !
 standby version 2
 standby bfd
 ! IPv4 Group 120
 standby 120 ip 10.120.0.1
 standby 120 priority 110
 standby 120 preempt delay minimum 90
 standby 120 track 10 decrement 25
 standby 120 authentication md5 key-string HSRP_AUTH_KEY
 ! IPv6 Group 120 (Link-Local VIP + Global VIP optional)
 standby 120 ipv6 autoconfig`
        },
        {
          title: 'VRRPv3 Multi-Vendor Option & FHRP/Track/BFD Verification Output',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === Multi-Vendor Alternative: VRRPv3 Unified IPv4 + IPv6 ===
! fhrp version vrrp v3
! interface GigabitEthernet0/0/1.120
!  encapsulation dot1Q 120
!  vrrp 120 address-family ipv4
!   address 10.120.0.1 primary
!   priority 110
!   preempt delay minimum 90
!   track 10 decrement 25
!  vrrp 120 address-family ipv6
!   address fe80::1 primary
!   priority 110
!   preempt delay minimum 90
!
show standby brief
show track 10
show bfd neighbors client hsrp
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Dist-Core1# show standby brief
!                     P indicates configured to preempt.
!                     |
! Interface   Grp  Pri P State   Active          Standby         Virtual IP
! Vl120       120  110 P Active  local           10.120.0.3      10.120.0.1
! Vl120       120  110 P Active  local           FE80::10:120:0:3 FE80::5:73FF:FEA0:78
!
! Dist-Core1# show track 10
! Track 10
!   List boolean or
!   Boolean OR is Up
!     1 change, last change 14d02h
!     object 1 Up
!     object 2 Up`
        }
      ],
      expected:
        'Simulated evidence: `show standby brief` verifies `Vl120` Group `120` (`HSRPv2` IPv4 + IPv6) Active locally at `priority 110` with `P` (`preempt delay minimum 90`) and peer `10.120.0.3` Standby, while `show track 10` confirms `List boolean or` `Up` across both core uplinks.',
      comparisonTable: {
        title: 'HSRPv2 vs VRRPv3 vs GLBP Architectural Comparison',
        headers: ['Feature', 'HSRPv2', 'VRRPv3 (`RFC 5798`)', 'GLBP'],
        rows: [
          ['Vendor Support', 'Cisco proprietary', 'Open IEEE/IETF multi-vendor standard', 'Cisco proprietary (WAN/Router legacy)'],
          ['Transport & Multicast', 'UDP `1985` (`224.0.0.102`/`FF02::66`)', 'IP Proto `112` (`224.0.0.18`/`FF02::12`)', 'UDP `3222` (`224.0.0.102`)'],
          ['Group ID Range', '`0–4095` (matches 802.1Q VLANs)', '`1–255` (per address-family)', '`0–1023`'],
          ['Default Preemption', 'Disabled (must enable + `delay`)', 'Enabled by default (must add `delay`!)', 'Disabled on AVG; enabled on AVF'],
          ['Active/Active Gateway Load-Share', 'Requires multi-group odd/even VLAN split', 'Requires multi-group odd/even VLAN split', 'Single group AVG+4x AVFs (not on Cat9K SVIs)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After replacing/reloading the primary distribution switch `Dist-Core1`, VLAN 120 endpoints lose connectivity to WAN/DC apps for `45 seconds` immediately when `Dist-Core1` finishes booting',
          causes: [
            '`standby 120 preempt` (or VRRP default preempt) had zero `delay minimum` configured, so `Dist-Core1` reclaimed HSRP Active the millisecond `Vlan120` came up—45 seconds before OSPF/BGP finished converging upstream routes!'
          ],
          resolution: [
            'Add `standby 120 preempt delay minimum 90` (or `vrrp ... preempt delay minimum 90`) on all FHRP groups, sized strictly longer than full IGP+BGP FIB convergence time.'
          ]
        },
        {
          symptom:
            'Both `Dist-Core1` and `Dist-Core2` show `State: Active` simultaneously on `Vlan120`, causing random MAC flapping and choppy calls',
          causes: [
            'A trunk VLAN allowed-list mismatch (`switchport trunk allowed vlan` missing `120`), STP blocking, or a security VACL/port-ACL dropped `224.0.0.102` (`UDP 1985`) / `224.0.0.18` (`proto 112`) FHRP Hellos between the peers.',
            'Or HSRPv1 (`224.0.0.2`) was configured on one peer while HSRPv2 (`224.0.0.102`) ran on the other.'
          ],
          resolution: [
            'Verify VLAN 120 continuity across the inter-switch port-channel (`show interfaces trunk`) and ensure matching `standby version 2` + authentication keys on both peers.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does enabling `vrrp` preemption (default) or `standby preempt` without `delay minimum` create a 30–60 second outage whenever a primary core router recovers from a reboot?',
          a: 'Interfaces (`Vlan120`) come up immediately during boot before routing daemons (`OSPF`/`BGP`) establish neighbor adjacencies and program the CEF FIB. Without `preempt delay minimum`, the recovering primary router instantaneously steals the Virtual IP back from the healthy standby router and then blackholes every packet until IGP/BGP completes convergence. Adding `preempt delay minimum 90` holds the router in Standby until routing is 100% ready.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should an engineer track `track 10 list boolean or` over two core uplinks (`Te1/0/1`, `Te1/0/2`) instead of decrementing HSRP priority by `25` directly on `Te1/0/1` alone?',
          a: 'If `Dist-Core1` has two `10G` uplinks to the core and `Te1/0/1` fails, `Dist-Core1` STILL has full healthy routing via `Te1/0/2`! Decrementing priority on a single-uplink failure forces an unnecessary HSRP failover onto `Dist-Core2`—disrupting voice/ARP or flipping away from the STP Root Bridge unnecessarily. `list boolean or` triggers decrement ONLY when **both** uplinks fail simultaneously.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare coupling HSRP with `standby bfd` versus tuning HSRP hello/hold timers directly to `msec 250 / msec 750` across 80 SVIs on a Catalyst 9500.',
          a: 'Aggressive `250 ms` HSRP timers on 80 SVIs generate `320` multicast hellos/sec processed in software CPU (`CoPP`), spiking CPU load and causing false split-brain flaps during busy reloads or SNMP polls. `standby bfd` runs a single lightweight hardware-offloaded BFD session per peer adjacency across the L2/L3 interconnect—triggering deterministic `150 ms` failover across all 80 coupled SVIs simultaneously with negligible CPU overhead.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is GLBP largely avoided in modern Catalyst 9000 campus cores and EVPN fabrics despite offering single-group active/active load balancing?',
          a: 'Catalyst 9000 L2/SVI switching platforms omit GLBP in favor of `HSRPv2`/`VRRPv3`, StackWise Virtual (`SVL`), or EVPN Distributed Anycast Gateway. Moreover, GLBP’s ARP-based round-robin assignment of multiple AVF virtual MACs confuses NAC/port-security tracking, violates firewall reverse-path assumptions when return traffic hits a different gateway, and fails to load-balance when downstream clients statically cache one ARP or route via L3.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure HSRPv2 with Boolean Object Tracking, Preempt Delay & BFD',
        objectives: [
          'Verify `track list boolean or` prevents premature failover on single-uplink loss.',
          'Validate `preempt delay minimum` hold-down and `standby bfd` sub-second trigger.'
        ],
        steps: [
          'Configure `HSRPv2` Group `120` with `priority 110`, `preempt delay minimum 90`, `track 10 decrement 25`, and `standby bfd`.',
          'Shut down `Te1/0/1` alone and confirm `show track 10` remains `Up` and HSRP stays Active locally.',
          'Shut down `Te1/0/2` as well (`track 10` -> `Down`) and verify immediate priority drop (`110 -> 85`) and clean Standby failover.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring HSRP',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring___hsrp.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: VRRPv3 Protocol Support & Object Tracking',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/vrrpv3_protocol___support.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring Enhanced Object Tracking',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_enhanced___object_tracking.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 15. rt-bfd-async-echo-multihop
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-bfd-async-echo-multihop',
      title: 'BFD Deep Dive: Async vs Echo Mode, `min_rx`/`multiplier` Math, Multihop eBGP BFD & Dampening Flaps',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer deterministic sub-second link and peer failure detection with Bidirectional Forwarding Detection (RFC 5880)—distinguishing Async vs Echo mode, `min_rx` timer negotiation, Multihop eBGP BFD, and BFD flap dampening.',
      tags: [
        'IOS-XE 17.15',
        'BFD',
        'RFC 5880',
        'BFD Echo',
        'Multihop BFD',
        'BFD Dampening',
        'eBGP'
      ],
      overview:
        'When two enterprise routers connect across an ISP Metro-E L2 switch, DWDM transponder, or media converter, a fiber cut miles away leaves the local SFP `up/up`—forcing BGP (180s hold) or OSPF (40s dead) to blackhole traffic for tens of seconds. Bidirectional Forwarding Detection (`BFD`, RFC 5880) decouples rapid sub-second liveness detection from heavy routing protocol timers. Yet engineers regularly deploy BFD blindly without knowing why IOS-XE single-hop BFD prefers Echo mode (`UDP 3785`) over Asynchronous control packets (`UDP 3784`), why Multihop eBGP BFD cannot use Echo mode, or how a loose optical splice without BFD dampening triggers catastrophic IGP/BGP CPU churn.',
      keyConcepts: [
        {
          term: 'BFD Asynchronous Mode (`UDP 3784`) & Remote vs Local `Detect Mult` Math (`RFC 5880 Sec 6.8.4`)',
          detail:
            'Under **RFC 5880 Section 6.8.4**, endpoint A transmits at `max(A.desired_min_tx, B.required_min_rx)` and detects peer B failure after **`B.DetectMult * max(A.required_min_rx, B.desired_min_tx)`** (using **peer B’s** `Detect Mult`, NOT A’s local multiplier!). Symmetrically, B detects A failure after `A.DetectMult * max(B.required_min_rx, A.desired_min_tx)`. For example, if `A` sets `tx=100, rx=300, mult=3` and `B` sets `tx=200, rx=50, mult=5`, `A` detects `B` in `5 * max(300, 200) = 1500 ms` while `B` detects `A` in `3 * max(50, 100) = 300 ms`. Crucial boundary: BFD only measures failure detection latency—end-to-end outage also includes routing-protocol signaling, RIB recalculation, CEF/FIB reprogram, and application retries (`BFD != zero packet loss`), and `Async` control timers apply differently when `Echo` (`UDP 3785`) offloads fast liveness.'
        },
        {
          term: 'BFD Echo Mode (`UDP 3785`) Hardware Forwarding Loopback',
          detail:
            'Enabled by default on IOS-XE single-hop interfaces (`bfd echo`), **Echo Mode** transmits BFD Echo packets addressed to *itself* (`src=local, dst=local`) over the peer’s interface MAC! The neighbor forwards the Echo packet straight back through its **ASIC/QFP data plane** without punting to its control-plane CPU—allowing Async Control packets (`UDP 3784`) to drop to `1000 ms` slow mode while hardware Echo probes run at `50 ms x 3`, cutting CPU load dramatically.'
        },
        {
          term: 'When Echo Mode Breaks (`no bfd echo` Requirements)',
          detail:
            'Because Echo packets loop `src=local -> dst=local` back through the peer’s ingress interface, **Echo mode MUST be disabled** (`no bfd echo`) when: (1) strict **uRPF** (`ip verify unicast source reachable-via rx`) drops packets arriving with `src=neighbor_self`, (2) `ip redirects` are blocked or trigger ICMP redirect storms, (3) traversing GRE/IPsec/MPLS/WAN tunnels, or (4) running **Multihop BFD** (`UDP 4784`).'
        },
        {
          term: 'Multihop eBGP BFD (`RFC 5883`, `UDP 4784`)',
          detail:
            'When an eBGP session peers between `Loopback0` addresses across an intermediate firewall/ISP (`ebgp-multihop 2`), standard single-hop BFD fails (`TTL=255` GTSM check!). Configure `bfd-template multi-hop` with `bfd map <dst-prefix> <src-prefix> <template>` and `neighbor <ip> fall-over bfd multi-hop`—note Multihop BFD ALWAYS runs purely in Asynchronous mode (`UDP 4784`), so keep timers slightly more conservative (`150–300 ms x 3`) across multi-hop WAN paths.'
        },
        {
          term: 'BFD Dampening (`dampening half-life`) & C-Bit / ISSU Caveat',
          detail:
            'A dirty optic flapping every 200 ms makes BFD tear down OSPF/BGP/FHRP dozens of times per minute, pegging CPU. Configuring `dampening half-life <sec> reuse <thresh> max-suppress <sec> suppress <thresh>` inside `bfd-template` holds a chronically flapping BFD session down exponentially until the physical layer stabilizes. Also verify BFD **`C-bit` (`Control Plane Independent`)** behavior when pairing BFD with BGP/OSPF Graceful Restart or ISSU!'
        }
      ],
      architectureDetails: [
        'Preconditions: Permit `UDP 3784` (single-hop Control), `UDP 3785` (Echo), and `UDP 4784` (multihop Control) in any interface/CoPP ACLs between BFD peers (`src port 49152–65535 -> dst 3784/3785/4784`), confirm clean fiber optics (`DOM` within spec), and verify whether strict `uRPF` or third-party vendor peers reject Echo mode (`no bfd echo`).',
        'Platform Limits: Catalyst 9500/9300 UADP hardware-offloads BFD sessions cleanly (`50 ms x 3` supported on dedicated P2P routed links), whereas virtual routers (C8000V/CSR) or heavy software-punted tunnels cannot reliably sustain `50 ms` without false drops—size virtual/WAN IPsec BFD to `300 ms x 3 = 900 ms` or `500 ms x 3 = 1500 ms`. Always verify max BFD session count (`~256–1000` depending on Catalyst SKU/license).',
        'Operational Risk Warning: Enabling `50 ms x 3` BFD over a congested WAN circuit WITHOUT `CS6` QoS protection (`CM_CTRL_SIGNAL` guaranteed bandwidth) or over a shared switch fabric carrying CPU microbursts produces catastrophic false-positive routing outages under heavy traffic! Never enable `neighbor ... fall-over bfd` on a BGP peer without also verifying Graceful Restart / NSF `C-bit` compatibility during ISSU.',
        'Deterministic Rollback: Keep `show bfd neighbors details` and `show bfd drops` snapshots. If aggressive BFD timers trigger false peer flaps during congestion or maintenance, immediately increase `interval min-tx / min-rx` inside the `bfd-template` (e.g., `50 -> 300`) or selectively remove `fall-over bfd` / `bfd all-interfaces` without tearing down healthy physical links.'
      ],
      cliConfigs: [
        {
          title: 'Single-Hop BFD w/ Dampening + Multihop eBGP BFD (`UDP 4784`)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. Single-Hop BFD Template with Flap Dampening ===
bfd-template single-hop BFD_CORE_150MS
 interval min-tx 50 min-rx 50 multiplier 3
 dampening half-life 30 reuse 750 suppress 2000 max-suppress 120
!
interface TenGigabitEthernet1/0/1
 description Core P2P Link (uRPF disabled -> Echo Mode OK)
 no switchport
 ip address 10.255.1.1 255.255.255.252
 bfd template BFD_CORE_150MS
!
! === 2. Multihop BFD Template for Loopback eBGP Over WAN ===
bfd-template multi-hop BFD_WAN_MH_900MS
 interval min-tx 300 min-rx 300 multiplier 3
!
bfd map ipv4 198.51.100.2/32 10.255.0.1/32 BFD_WAN_MH_900MS
!
router ospf 10
 bfd all-interfaces
!
router bgp 65100
 neighbor 198.51.100.2 remote-as 65200
 neighbor 198.51.100.2 ebgp-multihop 3
 neighbor 198.51.100.2 update-source Loopback0
 neighbor 198.51.100.2 fall-over bfd multi-hop`
        },
        {
          title: 'BFD Session State, Echo vs Async Mode & Negotiated Timers Audit',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `show bfd neighbors details
show bfd drops
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500# show bfd neighbors details
! IPv4 Sessions
! NeighAddr                              LD/RD         RH/RS     State     Int
! 10.255.1.2                              1/2          Up        Up        Te1/0/1
! Session state is UP and using echo function with 50 ms interval.
! Session Host: Hardware
! OurAddr: 10.255.1.1
! Local Diag: 0, Demand mode: 0, Poll bit: 0
! MinTxInt: 1000000, MinRxInt: 1000000, Multiplier: 3
! Received MinRxInt: 1000000, Received Multiplier: 3
! Holddown (hits): 0(0), Hello (hits): 1000(48201)
! Rx Count: 48201, Rx Interval (ms) min/max/avg: 800/1004/998
! Tx Count: 48202, Tx Interval (ms) min/max/avg: 800/1002/999
! Registered protocols: OSPF CEF
!
! 198.51.100.2                            3/5          Up        Up        MH
! Session state is UP and not using echo function.
! Local Diag: 0, Demand mode: 0, Poll bit: 0
! MinTxInt: 300000, MinRxInt: 300000, Multiplier: 3
! Registered protocols: BGP`
        }
      ],
      expected:
        'Simulated evidence: `show bfd neighbors details` verifies `10.255.1.2` running `Session Host: Hardware` with `echo function with 50 ms interval` (Control `MinTxInt: 1000000` us = `1000 ms` slow mode!), while Multihop `198.51.100.2` (`MH`) runs pure Async `300 ms x 3 = 900 ms` without Echo mode for BGP.',
      comparisonTable: {
        title: 'BFD Modes & Deployment Rules Comparison',
        headers: ['BFD Attribute', 'Single-Hop Async (`no bfd echo`)', 'Single-Hop Echo (IOS-XE Default)', 'Multihop BFD (`RFC 5883`)'],
        rows: [
          ['UDP Port(s)', '`UDP 3784`', '`UDP 3784` (`1s`) + `UDP 3785` (`50ms`)', '`UDP 4784`'],
          ['Peer CPU Load at `50ms`', 'Higher (control packets hit peer CPU)', 'Minimal (Echo loops in peer ASIC)', 'Moderate (Async only; keep `>= 150–300ms`)'],
          ['Compatibility w/ Strict uRPF', 'Compatible', '**Fails** (`src=self` dropped by uRPF!)', 'Compatible (Async only)'],
          ['Works Over GRE / IPsec / WAN?', 'Yes (`no bfd echo` recommended)', 'No (use Async on tunnels)', 'Yes (`bfd map` + `fall-over bfd multi-hop`)'],
          ['Detects Forwarding Plane Hang?', 'Control plane only', 'Tests peer ASIC forwarding path!', 'End-to-end routed path']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Single-hop BFD session (`10.255.1.2`) establishes `Up`, yet immediately drops every `150 ms` or falls back to slow detection right after enabling `ip verify unicast source reachable-via rx` (strict uRPF) or an edge ACL',
          causes: [
            'In IOS-XE Echo Mode (`default`), `10.255.1.1` sends `UDP 3785` Echo packets with `Source IP = 10.255.1.1` and `Destination IP = 10.255.1.1` toward the peer MAC; strict `uRPF` on the peer sees `10.255.1.1` arriving from the wrong interface/self-IP and drops every Echo packet!'
          ],
          resolution: [
            'Disable Echo mode explicitly on uRPF-protected or tunnel interfaces via `no bfd echo` on both ends, forcing pure Asynchronous BFD (`UDP 3784`) cleanly.'
          ]
        },
        {
          symptom:
            'BGP neighbor `198.51.100.2` shows `Established`, yet `show bfd neighbors` shows zero BFD session for `198.51.100.2` despite `neighbor 198.51.100.2 fall-over bfd` configured',
          causes: [
            'Because `198.51.100.2` is a Loopback/multihop eBGP peer (`ebgp-multihop`), IOS-XE requires BOTH `fall-over bfd multi-hop` AND an explicit `bfd map ipv4 <dst/32> <src/32> <mh-template>` binding—regular single-hop `fall-over bfd` ignores multihop sessions!'
          ],
          resolution: [
            'Define `bfd-template multi-hop`, bind `bfd map ipv4 <peer-lo/32> <local-lo/32> <template>`, and update BGP to `neighbor 198.51.100.2 fall-over bfd multi-hop`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `show bfd neighbors details` on an IOS-XE interface configured with `interval min-tx 50 min-rx 50 multiplier 3` display `MinTxInt: 1000000` (1000 ms) while still detecting failures in `150 ms`?',
          a: 'When **BFD Echo mode** is active (the default on IOS-XE single-hop Ethernet interfaces), IOS-XE automatically backs off Asynchronous Control packets (`UDP 3784`) to `1000 ms` (`1000000 us`) to save CPU and runs the `50 ms` fast liveness stream inside `UDP 3785` **Echo packets** (`echo function with 50 ms interval`), which loop cleanly through the neighbor’s hardware forwarding plane.',
          difficulty: 'Principal'
        },
        {
          q: 'How does enabling strict `uRPF` (`ip verify unicast source reachable-via rx`) or blocking ICMP Redirects on an adjacent peer break IOS-XE BFD Echo mode—and how do you fix it?',
          a: 'BFD Echo packets leave Router A with `Source IP = Router A` and `Destination IP = Router A` addressed to Router B’s Layer 2 MAC so Router B routes them right back. If Router B enables strict `uRPF`, or runs a platform security check rejecting self-addressed packets, Router B drops every Echo frame, causing BFD to flap down every `150 ms`. Configuring `no bfd echo` switches BFD purely to Async `UDP 3784`, fixing uRPF compatibility immediately.',
          difficulty: 'Principal'
        },
        {
          q: 'If Router A sets `min-tx 50 min-rx 50 multiplier 3` and Router B sets `min-tx 200 min-rx 200 multiplier 5` (Async mode), what is the exact failure detection time on Router A vs Router B—and how does fully asymmetric timing work?',
          a: 'By **RFC 5880 Section 6.8.4**, each endpoint declares its peer Down using the **remote peer’s `Detect Mult`** (advertised inside inbound BFD Control packets): `Detection_A = B.DetectMult * max(A.required_min_rx, B.desired_min_tx)` and `Detection_B = A.DetectMult * max(B.required_min_rx, A.desired_min_tx)`. Thus Router A detects Router B failure in **`5 * max(50, 200) = 1000 ms`**, while Router B detects Router A failure in **`3 * max(200, 50) = 600 ms`**. With asymmetric TX/RX (`A: tx=100, rx=300, mult=3`; `B: tx=200, rx=50, mult=5`), `A` detects `B` in `5 * 300 = 1500 ms` while `B` detects `A` in `3 * 100 = 300 ms`. Detection time is ONLY liveness detection; total traffic recovery additionally spans protocol reaction, RIB recalculation, FIB/CEF reprogram, and application timers.',
          difficulty: 'Senior'
        },
        {
          q: 'When should you enable BFD `dampening`, and what operational danger does omitting it create on a degraded optical span?',
          a: 'An intermittent dirty SFP or failing dark-fiber splice can bounce up and down every 300–500 ms—staying below physical `carrier-delay` debounce while continuously tripping and recovering `150 ms` BFD. Without `bfd dampening`, every BFD up/down transition triggers OSPF SPF, BGP best-path, and MPLS LDP reconvergence storms. Dampening suppresses BFD recovery exponentially after repeated flaps until the physical link stays clean.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare Hardware Single-Hop Echo BFD vs Multihop Async BFD & Dampening',
        objectives: [
          'Observe `MinTxInt: 1000000` + `50 ms` Echo interval behavior vs `no bfd echo` pure Async.',
          'Validate `bfd map` + `fall-over bfd multi-hop` for Loopback-peered eBGP.'
        ],
        steps: [
          'Configure `BFD_CORE_150MS` with dampening on `Te1/0/1` and inspect `show bfd neighbors details` (`echo function` active).',
          'Add `no bfd echo` temporarily and re-inspect `MinTxInt` dropping to `50000 us` (`50 ms` Async mode).',
          'Establish Loopback eBGP over a 2-hop path with `bfd map ipv4` + `fall-over bfd multi-hop` and confirm `MH` session `Up`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring Bidirectional Forwarding Detection (BFD)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html'
        },
        {
          label: 'RFC 5880: Bidirectional Forwarding Detection (BFD)',
          url: 'https://www.rfc-editor.org/info/rfc5880/'
        },
        {
          label: 'Cisco IOS-XE IP Routing Guide: BFD Dampening',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irb-bfd-damp.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 16. rt-ha-nsf-sso-vs-nsr-gr
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-ha-nsf-sso-vs-nsr-gr',
      title: 'Supervisor Redundancy & Routing HA: NSF+SSO vs True Non-Stop Routing (`NSR`) vs Graceful Restart Trade-Offs',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Differentiate SSO, NSF+Graceful Restart (`RFC 4724/3623`), and True Non-Stop Routing (`NSR`) on dual-supervisor Catalyst 9400/9600, SVL 9500, and dual-RP ASR1K—exposing real packet-loss realities, BFD C-bit conflicts, and helper traps.',
      tags: [
        'IOS-XE 17.15',
        'SSO',
        'NSF',
        'NSR',
        'Graceful Restart',
        'Supervisor Redundancy',
        'BGP',
        'OSPF'
      ],
      overview:
        'High-availability datasheets frequently claim "hitless supervisor switchover," misleading architects into expecting zero-loss failover under any failure condition. In production IOS-XE cores (`C9400/C9600` Dual-SUP, `C9500` StackWise Virtual, `ASR1K` Dual-RP), Layer 2 and chassis state depend on **SSO (`Stateful Switchover`)**, while Layer 3 routing survival splits into two radically different architectures: **NSF + Graceful Restart (GR)**, where the restarting switch asks neighboring routers ("Helpers") to freeze route deletion for `120–180 seconds` while forwarding over stale FIB entries, versus **True Non-Stop Routing (`NSR`)**, where the Active supervisor continuously mirrors TCP, BGP, and OSPF protocol state to the Standby supervisor so peers never notice a switchover at all.',
      keyConcepts: [
        {
          term: 'SSO (`Stateful Switchover`) Scope & L3 Limitation',
          detail:
            'SSO keeps the Standby supervisor booted with synced startup/running configs, L2 MAC tables, Port-Channel/LACP state, and hardware CEF FIB entries—allowing L2 forwarding to survive an Active RP/SUP crash in `< 1 second`. **Critically, SSO alone resets every BGP/OSPF adjacency**, causing neighbors to withdraw routes unless paired with NSF or NSR!'
        },
        {
          term: 'NSF + Graceful Restart (`RFC 4724` BGP / `RFC 3623` OSPF) Mechanics',
          detail:
            'When an Active SUP fails under **NSF+SSO**, the newly promoted SUP preserves existing CEF hardware FIB routes (stale-forwarding) while sending Graceful Restart / OSPF Grace-LSA messages asking peer routers (**NSF Helpers**) NOT to tear down adjacencies or withdraw prefixes during the `~120–180s` control-plane resync window. **Honest truth**: NSF does NOT protect against mid-switchover topology changes (new paths cannot converge while frozen!) and fails completely if a neighbor disables Helper mode.'
        },
        {
          term: 'True Non-Stop Routing (`NSR`): Helper-Free State Replication',
          detail:
            'Unlike NSF/GR, **NSR** (`nsr` in OSPF/BGP) mirrors live protocol state—including active TCP sequence/ACK numbers, BGP Adj-RIB-In/Out, and OSPF LSDB/adjacency state—from Active SUP to Standby SUP in real time. During a switchover, the Standby SUP assumes the exact TCP sockets and OSPF hello sequence seamlessly; **external BGP/OSPF peers do not require GR/Helper support and experience zero adjacency reset**.'
        },
        {
          term: 'The BFD + NSF/Graceful Restart `C-bit` Conflict',
          detail:
            'When an Active supervisor crashes and enters SSO switchover, its control-plane CPU pauses for `~0.5–3 seconds` before the Standby SUP takes over routing protocols. If BFD is active WITHOUT `Control-Plane Independent (C-bit)` signaling—or if Echo packets pause during linecard/SUP reset—BFD declares the peer Dead in `150 ms`, tearing down BGP/OSPF **immediately** and aborting Graceful Restart before the `120s` helper timer even starts!'
        },
        {
          term: 'Platform Truth: CPU/Memory Cost & Hitless Limits',
          detail:
            'NSR consumes noticeably higher Active/Standby RP CPU and memory because every BGP update/TCP ACK and OSPF LSA must be checkpointed synchronously across the backplane/SVL link. Moreover, **NO** mechanism (`SSO`, `NSF`, or `NSR`) provides lossless forwarding across an unplanned hard power-loss or backplane fault on standalone chassis—expect `50 ms to ~2 seconds` of transit disruption during switchover, whereas planned `ISSU` narrows that gap.'
        }
      ],
      architectureDetails: [
        'Preconditions: Verify `redundancy mode sso` is `STANDBY HOT` (`show redundancy`) across matched supervisor/SVL pairs before configuring NSF or NSR. Confirm whether peer routers (especially multi-vendor WAN ISPs or legacy firewalls!) support Graceful Restart Helper mode before relying on NSF, or deploy NSR where supported so peers need zero configuration.',
        'Platform Limits: IOS-XE **OSPF NSR** (`nsr` under `router ospf`) and **BGP NSR** (`bgp graceful-restart` vs `neighbor <ip> ha-mode sso`) vary strictly by platform and protocol (`C9400/C9600/C9500-SVL/ASR1K` support OSPF NSR & BGP NSR/SSO; note Catalyst 9200/single-SUP units support neither SSO nor NSR, and Catalyst 9300 StackWise supports NSF/SSO across stack members). Never configure both `NSR` and `Graceful Restart` simultaneously on the same neighbor session unless vendor docs explicitly support fallback semantics (IOS-XE explicitly warns against mixing `ha-mode sso` NSR and GR on the same neighbor in some modes!).',
        'Operational Risk Warning: Enabling `router ospf` `nsf cisco` / `ietf` in a topology where an external firewall (`Helper` disabled!) peers via OSPF causes the firewall to immediately drop the OSPF adjacency on SUP switchover while the Catalyst switch holds stale routes—creating asymmetric blackholes! Likewise, coupling `50ms` BFD onto an NSF/GR BGP session without verifying BFD `C-bit` hardware persistence destroys GR completely.',
        'Deterministic Rollback: Export `show redundancy`, `show ip ospf nsf`, and `show ip bgp neighbors | include Graceful|NSR|SSO`. Disable NSR/NSF cleanly (`no nsr` / `no nsf`) only during a scheduled maintenance window—note disabling `ha-mode sso` or `nsr` resets the active BGP/OSPF adjacency on some IOS-XE releases!'
      ],
      cliConfigs: [
        {
          title: 'OSPF NSR vs NSF+SSO & BGP NSR (`ha-mode sso`) vs Graceful Restart',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 SVL / Catalyst 9600 Dual-SUP)',
          code: `! === 1. Chassis SSO Redundancy Baseline ===
redundancy
 mode sso
!
! === 2. Option A: True Non-Stop Routing (Zero Peer Dependency) ===
router ospf 10
 nsr
!
router bgp 65100
 ! BGP NSR (replicates TCP & BGP state to Standby SUP/SVL)
 neighbor 10.255.0.2 remote-as 65100
 neighbor 10.255.0.2 update-source Loopback0
 neighbor 10.255.0.2 ha-mode sso
!
! === 3. Option B: NSF + Graceful Restart (Helper-Dependent Alternative) ===
! router ospf 10
!  nsf ietf
!  nsf ietf helper strict-lsa-checking
! router bgp 65100
!  bgp graceful-restart restart-time 120
!  bgp graceful-restart stalepath-time 360`
        },
        {
          title: 'Redundancy SSO Hot Status, OSPF NSR & BGP HA Verification',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 SVL / Catalyst 9600)',
          code: `show redundancy states
show ip ospf 10 | include Non-Stop|NSF
show ip bgp summary
show ip bgp neighbors 10.255.0.2 | include Stateful|Graceful|BFD
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-C9600# show redundancy states
!        my state = 13 -ACTIVE
!      peer state = 8  -STANDBY HOT
!            Mode = Duplex
!            Unit = Primary
!       Unit ID = 1
!  Redundancy Mode (Operational) = sso
!  Redundancy Mode (Configured)  = sso
!
! Core-C9600# show ip ospf 10 | include Non-Stop|NSF
!   Non-Stop Routing (NSR) Enabled
!
! Core-C9600# show ip bgp neighbors 10.255.0.2 | include Stateful|Graceful
!   Stateful switchover support enabled`
        }
      ],
      expected:
        'Simulated evidence: `show redundancy states` confirms `my state = 13 -ACTIVE` and `peer state = 8 -STANDBY HOT` in `sso` mode, while `show ip ospf 10` verifies `Non-Stop Routing (NSR) Enabled` and `show ip bgp neighbors` confirms `Stateful switchover support enabled` (`ha-mode sso`).',
      comparisonTable: {
        title: 'SSO vs NSF+Graceful Restart vs True Non-Stop Routing (`NSR`)',
        headers: ['HA Capability', 'SSO Alone', 'NSF + Graceful Restart (GR)', 'True Non-Stop Routing (`NSR`)'],
        rows: [
          ['L2 MAC / LACP Survival', 'Yes (`< 1s`)', 'Yes (via SSO)', 'Yes (via SSO)'],
          ['Routing Adjacency During Switchover', 'Resets completely', 'Preserved logically via Helper freeze', 'Uninterrupted (`TCP/LSA` mirrored)'],
          ['Requires Peer Neighbor Support?', 'N/A', '**Yes** (Peer must run NSF/GR Helper)', '**No** (100% transparent to peer)'],
          ['RP CPU & Memory Overhead', 'Low', 'Low–Moderate', 'Higher (active TCP/RIB checkpointing)'],
          ['Mid-Switchover Topology Changes', 'Reconverges after reset', 'Stale FIB frozen until GR completes', 'Continues converging natively'],
          ['BFD `C-bit` / Timer Sensitivity', 'BFD drops immediately', 'Aborts GR if BFD tears down peer!', 'Needs hardware BFD persistence across SSO']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'During a planned supervisor switchover (`redundancy force-switchover`) on a C9600 core running OSPF/BGP NSF+GR, all WAN eBGP sessions tear down in 150 ms instead of gracefully restarting',
          causes: [
            'Aggressive `50 ms x 3` BFD was attached to the BGP/OSPF sessions, and during the brief SSO control-plane handoff (`~500 ms`), BFD Echo/Control paused long enough (`> 150 ms`) to declare the peer Dead—overriding Graceful Restart immediately!'
          ],
          resolution: [
            'Verify whether platform hardware BFD supports SSO persistence (`C-bit` independent of RP) on the exact linecard/SUP generation, OR tune BFD hold-times (`> 1500 ms`) / use `NSF` + `LFA` without tight BFD where peers rely on GR rather than NSR.'
          ]
        },
        {
          symptom:
            '`show redundancy states` shows `peer state = DISABLED` or `COLD` instead of `STANDBY HOT`, and `ha-mode sso` / `nsr` fails to prevent routing outage on switchover',
          causes: [
            'Standby supervisor/SVL member runs a mismatched IOS-XE software image, license tier, or SDM template, forcing SSO fallback to `RPR` (`Route Processor Redundancy`) cold mode.'
          ],
          resolution: [
            'Check `show redundancy` and `show version` across both SUPs/chassis to pinpoint image/license mismatch.',
            'Align identical Install-mode `packages.conf` and Advantage licensing on both supervisors and reload the standby SUP cleanly until `STANDBY HOT` returns.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can enabling BGP `Graceful Restart` (`NSF`) alongside strict `50 ms x 3` BFD cause a complete BGP routing teardown during a supervisor switchover?',
          a: 'BGP Graceful Restart instructs peer routers to freeze routes for `120 seconds` *only* if the BGP TCP connection drops gracefully or times out via BGP Hold Timer. If BFD detects a `150 ms` pause during SSO supervisor handoff (when BFD isn’t fully hardware-isolated with the `C-bit` preserved across RP switchover), BFD notifies BGP immediately of a link-down event—causing BGP and the peer to purge all routes immediately instead of entering Graceful Restart!',
          difficulty: 'Principal'
        },
        {
          q: 'What is the fundamental architectural difference between NSF+Graceful Restart and True Non-Stop Routing (`NSR`) when peering with an external ISP or multi-vendor firewall?',
          a: 'NSF+Graceful Restart **requires cooperation from every neighboring router** (`Helper` mode) to keep stale FIB entries intact while the restarting router recovers its control plane—if an ISP firewall disables GR Helper, NSF fails. **NSR** mirrors live TCP sequence numbers, BGP state, and OSPF LSAs continuously to the Standby SUP so the peer never sees a TCP reset or LSA lapse, working even with dumb peers that lack GR Helper support.',
          difficulty: 'Principal'
        },
        {
          q: 'If a Catalyst 9600 core runs `STANDBY HOT` SSO + `OSPF NSF` and a fiber link elsewhere in the campus snaps during the 15-second supervisor switchover window, what happens to traffic traversing that core?',
          a: 'Under NSF+GR, the restarting router forwards exclusively using frozen pre-switchover CEF FIB entries (`stale paths`) until OSPF finishes rebuilding its LSDB and SPF (`strict-lsa-checking` even aborts GR immediately if an LSA changes!). Thus, NSF cannot route around simultaneous external link failures cleanly until control-plane recovery completes—never promise `"zero packet loss"` across NSF switchovers.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `show redundancy states` showing `RPR` instead of `STANDBY HOT` nullify both `NSF` and `NSR` protections immediately?',
          a: 'In `RPR` (Route Processor Redundancy) mode—often caused by mismatched IOS-XE versions or license levels on the secondary supervisor—the Standby SUP does not pre-synchronize linecards, CEF tables, or control-plane TCP/LSA state. On failure, the Standby SUP must cold-initialize linecards and re-establish every protocol from scratch, incurring a 1–3 minute outage.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audit SSO `STANDBY HOT`, OSPF NSR vs NSF Helper & BGP `ha-mode sso`',
        objectives: [
          'Verify `STANDBY HOT` SSO readiness and NSR vs NSF configuration states.',
          'Contrast peer behavior during simulated switchover with NSR (`0` peer resets) vs NSF (`Helper` dependency).'
        ],
        steps: [
          'Run `show redundancy states` on a dual-SUP / SVL pair to confirm `STANDBY HOT` operational `sso`.',
          'Enable `nsr` on `router ospf 10` and `neighbor ... ha-mode sso` on BGP; inspect `show ip ospf` and `show ip bgp neighbors`.',
          'Document exact fallback rollback steps (`no nsr` / `nsf ietf`) and verify BFD timer interactions before scheduling a maintenance switchover.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring NSF with SSO',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_nsf_with_sso.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring OSPF Nonstop Routing (NSR)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf_nsr.html'
        },
        {
          label: 'Cisco IOS-XE IP Routing Guide: BGP Nonstop Routing with Stateful Switchover',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-nsr-sso-0.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // 17. rt-routing-subsecond-convergence
  // ===========================================================================
  addTopic(
    cisco,
    routingCat,
    mcastQosIpv6HaSub,
    {
      id: 'rt-routing-subsecond-convergence',
      title: 'Engineering Sub-300ms Campus & WAN Convergence: BFD + LFA/TI-LFA + BGP PIC + FHRP Hold Timers End-to-End',
      level: 'Principal',
      studyTime: '4h',
      reviewDate: '2026-12-18',
      designBrief:
        'Assemble an end-to-end sub-300ms convergence budget across access, core, and WAN—chaining L1/BFD detection, IGP IP-FRR (`LFA`/`TI-LFA` RFC 8402), `BGP PIC Core/Edge` pointer flattening, and FHRP/STP/LACP timing without false-flap storms.',
      tags: [
        'IOS-XE 17.15',
        'Sub-Second Convergence',
        'LFA',
        'TI-LFA',
        'BGP PIC',
        'BFD',
        'RFC 8402',
        'IP FRR'
      ],
      overview:
        'Achieving sub-300ms failover for real-time trading, hospital telemetry, and VoIP requires tuning every link in the forwarding chain—not just shortening a single OSPF hello timer. Classic reactive routing (`Detect -> Flood LSA -> Run Dijkstra SPF -> Walk 200,000 BGP prefixes -> Update FIB`) takes seconds even with BFD. Modern sub-300ms architectures replace reactive recalculation with **precomputed FIB protection**: sub-150ms L1/`BFD` detection fires **IP FRR / LFA / TI-LFA** (`< 50 ms` local IGP backup switchover) and **BGP PIC Core & Edge** (`O(1)` indirect next-hop pointer swap for `100K+` routes in `< 100 ms`), aligned cleanly with FHRP and L2 access timers. Crucially, architects must remain brutally honest: `150 ms` detection at `10 Gbps` still drops transient frames—true `"zero packet loss"` never exists on standard reactive IP links.',
      keyConcepts: [
        {
          term: '4-Stage Convergence Budget (`Detect + Trigger + Precompute + Switch`)',
          detail:
            'Total outage = `T_detect` (`L1 carrier-delay msec 0` or `BFD 50ms x 3 = 150ms`) + `T_trigger` (`notification to FIB/IGP`) + `T_recompute` (`0 ms` when precomputed via LFA/TI-LFA/PIC!) + `T_program` (`< 20–50 ms` hardware FIB pointer flip). Notice reactive SPF + full BGP RIB walk blows past `1,500–5,000 ms`, whereas precomputed FIB pointers stay inside `150–250 ms`.'
        },
        {
          term: 'IGP Fast Reroute: Per-Prefix `LFA`, `Remote-LFA` & `TI-LFA` (`RFC 8402`)',
          detail:
            'Standard IP **LFA** (`fast-reroute per-prefix enable`) pre-installs a Loop-Free Alternate backup next-hop in CEF (`show ip cef <prefix>`) ONLY if a neighbor won’t loop traffic back (`Condition: Metric(N,D) < Metric(N,S) + Metric(S,D)`). Square/ring topologies fail standard LFA, requiring **Remote-LFA** (`RLFA` MPLS/LDP PQ-node tunnel) or **TI-LFA** (`Topology-Independent LFA` using Segment Routing SID stacks) for `100%` post-convergence loop-free topology coverage in `< 50 ms`!'
        },
        {
          term: 'BGP PIC Core & BGP PIC Edge (`O(1)` FIB Pointer Flattening)',
          detail:
            'Without BGP PIC, losing a remote PE (`Next-Hop`) or primary eBGP border peer forces IOS-XE to walk all `100,000–900,000` prefixes sequentially in FIB (`O(N)` = multi-second blackhole!). **BGP PIC Core** (`bgp recursion host`) decouples BGP prefixes from physical interfaces via an indirection table—when an IGP next-hop flips, **1 pointer update** redirects all `900,000` BGP routes in `< 50–100 ms`. **BGP PIC Edge** (`bgp additional-paths` + `maximum-paths` / backup path) pre-installs an alternate eBGP exit PE in CEF.'
        },
        {
          term: 'OSPF SPF/LSA Throttling & `carrier-delay msec 0` Tuning',
          detail:
            'Precomputed FRR handles primary path switchover in `< 50 ms`; still, background IGP SPF should converge cleanly via `timers throttle spf 10 100 5000`, `timers throttle lsa all 10 100 5000`, and `timers lsa arrival 50` (not `1000 ms` Cisco defaults!). On direct point-to-point dark fiber, pair `carrier-delay msec 0` (down) + `carrier-delay 2` (up debounce) so optical drops trigger immediate local FRR without software BFD waiting.'
        },
        {
          term: 'End-to-End L2/FHRP Alignment (`LACP` / `RSTP` / `HSRP BFD`)',
          detail:
            'Fast core BGP/IGP routing accomplishes nothing if an access VLAN spends 10 seconds waiting for HSRP Dead timers or 30 seconds waiting on STP! Pair `HSRP/VRRP` with `standby bfd`, run `RSTP` (`802.1w`) with `spanning-tree portfast` on edges, and understand `LACP rate fast` (`3s` vs `30s` slow—weigh carefully against ISSU/CPU bumps!).'
        }
      ],
      architectureDetails: [
        'Preconditions: Design symmetric dual-homed L3 topologies (`ECMP` + triangle/ring backup paths verified via LFA/TI-LFA tiebreakers), enable `ip cef` + BGP PIC recursion + IGP FRR across all core/distribution nodes, and verify BFD hardware offload + `CS6` QoS protection before tightening timers.',
        'Platform Limits: Catalyst 9200 (`UADP 2.0 Mini`) omits full MPLS/SR `TI-LFA` and large-scale `BGP PIC`—deploy L3 campus sub-second FRR (`OSPF LFA` + `BFD`) cleanly on Catalyst 9300/9500/9600 and WAN `BGP PIC` / `TI-LFA` on Catalyst 8300/ASR 1000/IOS-XR. Note also that `BGP PIC Edge` consumes ~2x BGP path memory when storing backup paths behind Route Reflectors (`Add-Path`).',
        'Operational Risk Warning: Setting `carrier-delay msec 0` on BOTH up and down transitions (`up 0`) or setting OSPF SPF initial hold to `0` on flapping optical circuits causes continuous SPF/RIB storms during dirty-fiber brownouts! Always keep an upward debounce (`carrier-delay up 2–5` seconds) + `BFD dampening` + exponential SPF throttling (`10 100 5000`). And never claim `"zero packet loss"`—every physical/BFD failure loses at least `T_detect` milliseconds of in-flight frames.',
        'Deterministic Rollback: Save pre-change `show ip cef <prefix> internal` (to inspect repair paths), `show ip ospf fast-reroute`, and `show bgp ipv4 unicast` baselines. Revert aggressive timer/FRR changes immediately via `no fast-reroute per-prefix` or restoring default `timers throttle spf` if unexpected CPU spikes occur.'
      ],
      cliConfigs: [
        {
          title: 'End-to-End Sub-300ms IOS-XE Core Profile: Carrier-Delay + BFD + OSPF LFA + BGP PIC',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `! === 1. Immediate L1 Down Detection + Upward Optical Debounce + BFD ===
bfd-template single-hop BFD_SUBSECOND
 interval min-tx 50 min-rx 50 multiplier 3
 dampening half-life 30 reuse 750 suppress 2000 max-suppress 120
!
interface TenGigabitEthernet1/0/1
 description Core Ring Link 1
 no switchport
 ip address 10.255.1.1 255.255.255.252
 carrier-delay msec 0
 carrier-delay up 2
 bfd template BFD_SUBSECOND
!
! === 2. OSPF Sub-Second SPF Throttling + Per-Prefix IP FRR (LFA) ===
router ospf 10
 router-id 10.255.0.1
 auto-cost reference-bandwidth 100000
 bfd all-interfaces
 timers throttle spf 10 100 5000
 timers throttle lsa all 10 100 5000
 timers lsa arrival 50
 fast-reroute per-prefix enable prefix-priority high
 fast-reroute per-prefix tie-break srlg required index 10
!
! === 3. BGP PIC Core & Edge (O(1) Repair Pointer + Add-Path Backup) ===
router bgp 65100
 bgp recursion host
 bgp additional-paths select backup
 bgp additional-paths install
 address-family ipv4
  bgp additional-paths receive
  bgp additional-paths send
  maximum-paths ibgp 4
 exit-address-family`
        },
        {
          title: 'Verify Precomputed LFA Repair Path & BGP PIC CEF Backup Pointers',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
          code: `show ip ospf fast-reroute
show ip route repair-paths 10.255.0.4
show ip cef 10.255.0.4 internal
show ip cef 203.0.113.0/24 detail
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Core-9500# show ip route repair-paths 10.255.0.4
! Routing entry for 10.255.0.4/32
!   Known via "ospf 10", distance 110, metric 2, type intra area
!   Routing Descriptor Blocks:
!   * 10.255.1.2, from 10.255.0.4, via TenGigabitEthernet1/0/1
!       Route metric is 2, traffic share count is 1
!       Repair Path: 10.255.2.2, via TenGigabitEthernet1/0/2
!   [RPR]10.255.2.2, from 10.255.0.4, via TenGigabitEthernet1/0/2
!       Route metric is 3, traffic share count is 1
!
! Core-9500# show ip cef 203.0.113.0/24 detail
! 203.0.113.0/24, epoch 0, flags [rib defined all labels]
!   recursive via 10.255.0.4
!     attached to TenGigabitEthernet1/0/1, repair via 10.255.0.5 (BGP PIC backup)`
        }
      ],
      expected:
        'Simulated evidence: `show ip route repair-paths 10.255.0.4` confirms primary path via `TenGigabitEthernet1/0/1` paired with precomputed LFA `[RPR]10.255.2.2` via `TenGigabitEthernet1/0/2`, and `show ip cef 203.0.113.0/24 detail` proves `BGP PIC` pre-installed recursive repair via `10.255.0.5`—delivering `< 200 ms` total switchover on BFD/L1 triggers.',
      comparisonTable: {
        title: 'End-to-End Convergence Stack & Budget Breakdown',
        headers: ['Convergence Layer', 'Default Slow Timing', 'Sub-300ms Engineered Mechanism', 'Realistic Disruption Window'],
        rows: [
          ['Physical L1 Link Cut', '`carrier-delay` default (~10–2000ms)', '`carrier-delay msec 0` (down) + `up 2s`', '`~1–5 ms` local detection'],
          ['L2/DWDM Soft Link Failure', 'IGP Dead (`40s`) / BGP Hold (`180s`)', 'Hardware BFD (`50ms x 3`) + dampening', '`~150 ms` remote detection'],
          ['IGP Core Failover', 'Wait LSA + SPF (`1–5s`)', 'OSPF/IS-IS `IP-FRR LFA` / `TI-LFA`', '`< 50 ms` FIB repair flip'],
          ['BGP WAN/Core Scale (`100K+`)', 'Linear RIB/FIB walk (`5–30s`)', '`BGP PIC Core` + `PIC Edge` + `Add-Path`', '`< 100 ms` `O(1)` pointer flip'],
          ['Access Gateway (`SVI`)', 'HSRP `3s / 10s` timers (`10s`)', 'HSRP + `standby bfd` (`150ms`)', '`~150–250 ms` VIP takeover']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'OSPF `fast-reroute per-prefix enable` is configured cleanly, yet `show ip route repair-paths` shows zero `[RPR]` backup path for critical remote core Loopbacks in a square 4-router ring',
          causes: [
            'In a symmetric 4-router square ring (`A-B`, `A-C`, `B-D`, `C-D` equal cost), `C`’s shortest path back to `D` might pass through `A`—violating the standard IP LFA loop-free inequality (`Metric(C,D) < Metric(C,A) + Metric(A,D)` if `C-D` cost exceeds `C-A + A-D`)!',
            'Or `fast-reroute per-prefix tie-break srlg required` rejected the only available LFA because both links shared the same `SRLG` tag.'
          ],
          resolution: [
            'Verify per-prefix LFA coverage via `show ip ospf fast-reroute` (`Coverage %`).',
            'Deploy **Remote-LFA** (`fast-reroute per-prefix remote-lfa tunnel mpls-ldp`) or **TI-LFA** (Segment Routing) on square/ring topologies where local LFA cannot achieve 100% loop-free repair coverage.'
          ]
        },
        {
          symptom:
            'After enabling `BGP PIC Edge` across dual WAN border routers behind an iBGP Route Reflector (`RR`), failing `Border-1` still incurs `4–8 seconds` of packet loss for `Border-2` customers',
          causes: [
            'Without **BGP Add-Path** (`RFC 7911`) enabled on the Route Reflector, the RR only reflects its single best path (`Border-1`) to internal routers—leaving internal routers completely blind to `Border-2`’s backup path so `PIC Edge` has zero backup candidate to pre-install!'
          ],
          resolution: [
            'Enable `bgp additional-paths select backup` / `send` / `receive` on both the RR and PE/border routers (or `bgp advertise-best-external` on `Border-2`) so every router stores both primary and backup BGP paths in CEF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can enabling `fast-reroute per-prefix enable` (standard IP LFA) achieve `100%` repair coverage in a triangle topology yet drop to `0%` repair coverage for certain destinations in a 4-node square ring?',
          a: 'Standard IP LFA (`RFC 5286`) requires an alternate neighbor `N` whose shortest path to destination `D` does NOT loop back through the failing source router `S` (`Dist(N,D) < Dist(N,S) + Dist(S,D)`). In asymmetric-cost 4-node rings, the neighbor on the opposite side of the square can route back through `S` as its shortest path, failing the LFA inequality. Remote-LFA (tunneling to a `PQ-node`) or Segment Routing **TI-LFA** (`RFC 8402`) guarantees `100%` repair coverage across any arbitrary topology.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain mathematically how `BGP PIC Core` (`bgp recursion host`) achieves `< 100 ms` convergence for `900,000` Internet/WAN prefixes when a single core IGP link fails.',
          a: 'Without PIC, `900,000` CEF entries point individually down a flattened chain to `TenGigabitEthernet1/0/1`—so a link failure requires `O(N)` CPU walks updating `900,000` hardware adjacency slots (`5–20 seconds`). `BGP PIC Core` inserts a single shared indirect Next-Hop object (`Path-List -> BGP Next-Hop Loopback -> IGP Adjacency`): on failure, updating that **one** `O(1)` indirect pointer flips all `900,000` prefixes in hardware within milliseconds.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must an engineer NEVER claim `"zero packet loss"` for a production `BFD + LFA + BGP PIC` design, even when convergence completes in `180 ms`?',
          a: 'At `10 Gbps` wire rate (`~1.48M–812K pps` or `1.25 GB/s`), `180 ms` of BFD failure detection (`3 x 50 ms` + hardware switchover) discards up to `~225 MB` of in-flight data (`~150,000` packets) before the repair path activates! Honest engineering quotes bounded detection + repair timing (`~150–250 ms` recovery) rather than impossible `"zero packet loss"` promises (unless active-active path duplication/PRP/HSR is used).',
          difficulty: 'Principal'
        },
        {
          q: 'Why should `carrier-delay msec 0` on a dark-fiber P2P trunk ALWAYS be paired with a positive upward debounce (`carrier-delay up 2`)?',
          a: '`carrier-delay msec 0` accelerates **link-down** detection so LFA/FRR protects traffic immediately on an optical cut. Setting upward delay to `0` as well causes a bouncing loose fiber patch or dirty optic to oscillate link-up/down hundreds of times per second—defeating FRR and triggering continuous IGP/LDP/BGP reconvergence storms. A `2–5 second` upward hold stabilizes flapping links cleanly.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate End-to-End Sub-300ms Failure Budget (`BFD + LFA + BGP PIC`)',
        objectives: [
          'Verify precomputed OSPF LFA `[RPR]` repair paths and BGP PIC indirect repair pointers in CEF.',
          'Measure simulated convergence gap across BFD + FRR failover vs reactive timers.'
        ],
        steps: [
          'Configure `BFD_SUBSECOND` (`50ms x 3`), `carrier-delay msec 0` + `up 2`, OSPF `fast-reroute per-prefix enable`, and BGP `bgp recursion host` + `additional-paths install`.',
          'Inspect `show ip route repair-paths` and `show ip cef <prefix> detail` to confirm active repair next-hops BEFORE injecting any fault.',
          'Simulate primary link down (`shut` or transport blackhole) and verify traffic shifts cleanly onto `[RPR]` / PIC backup path.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15: Configuring OSPF Loop-Free Alternate IP Fast Reroute',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospfv2_loop_free_alternate_ip_fast_reroute.html'
        },
        {
          label: 'Cisco IOS-XE IP Routing Guide: BGP Multipath & PIC',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html'
        },
        {
          label: 'RFC 8402: Segment Routing Architecture',
          url: 'https://www.rfc-editor.org/info/rfc8402/'
        }
      ]
    },
    3
  );
})();
