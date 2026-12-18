// Batch 5B: +25 Offline 4-Stage Enterprise Routing & Protocol Troubleshooting Simulator Scenarios (Scenarios 71-95, Total 95).
// Simulated evidence only; preserves 100% offline file:// compatibility.
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);

  const PREVENTION_SUMMARIES = {
    'rt-sim-ospf-exstart-mtu-eompls':
      'Validate end-to-end L2 pseudowire / carrier MTU with `ping <peer> size <mtu> df-bit` before enabling OSPF, standardize matching interface `mtu` / `ip mtu` on both peers, and never leave `ip ospf mtu-ignore` permanently in production templates.',
    'rt-sim-ospf-type5-fa-unreachable':
      'Verify every ASBR Type-5/7 Forwarding Address (`FA`) subnet is reachable via an OSPF Intra-Area or Inter-Area route (`show ip ospf rib`), avoid `not-advertise` filters on ASBR transit subnets, or enable `passive-interface` / `translate type7 suppress-fa` intentionally.',
    'rt-sim-ospf-area0-partition-abr':
      'Deploy at least two physically diverse `Area 0` paths between every ABR pair so single fiber cuts never partition the backbone, and treat OSPF `virtual-link` strictly as temporary emergency recovery rather than permanent design.',
    'rt-sim-ospf-nssa-translator-drop':
      'Do not place isolated `Loopback0` interfaces into `Area 0` on ABRs lacking redundant physical `Area 0` links (which preserves the `B-bit` and hijacks NSSA translation), and verify `show ip ospf` `NSSA Translator State` during failover drills.',
    'rt-sim-bgp-ibgp-nexthop-self':
      'Apply `neighbor <peer-group> next-hop-self` on all ASBR/edge routers toward internal iBGP peers/Route Reflectors, never deploy `next-hop-self all` on out-of-path RRs, and audit `show bgp` entries lacking `>` (`inaccessible`).',
    'rt-sim-bgp-rr-cluster-hotpotato':
      'Deploy regional Route Reflectors per geographic POP or enable BGP `additional-paths` (`send`/`receive` + `select all`) so edge routers receive local exit candidates instead of inheriting a remote RR’s IGP metric.',
    'rt-sim-bgp-med-diff-as-asymmetry':
      'Enable BOTH `bgp always-compare-med` and `bgp deterministic-med` uniformly across every BGP speaker inside the AS (or govern dual-ISP exit deterministically via inbound `local-preference`) so cross-AS MED skips cannot cause stateful firewall asymmetry.',
    'rt-sim-bgp-gr-bfd-software-blackhole':
      'Verify `C-bit` (`Control-Plane Independent`) hardware BFD offload in `show bfd neighbors details` before pairing `fall-over bfd` with BGP Graceful Restart (`NSF/SSO`), and test controlled RP switchovers in maintenance windows.',
    'rt-sim-bgp-dual-isp-cond-default':
      'Remove `always` from OSPF `default-information originate` and eliminate untracked AD-1 static defaults (`0.0.0.0/0`); gate WAN default injection behind multi-target IP SLA boolean tracks plus BGP default presence.',
    'rt-sim-bgp-rib-failure-ad-trap':
      'Audit `show ip bgp rib-failure` after migrations, remove temporary AD-1 static routes that shadow BGP prefixes, and keep `bgp suppress-inactive` active so un-installed routes are never advertised to peers.',
    'rt-sim-bgp-rpki-invalid-drop':
      'Coordinate RPKI ROA `maxLength` audits with critical partners before enforcing `deny rpki invalid`, monitor ROA expiry/state telemetry, and govern emergency overrides solely via scoped time-bound prefix exceptions.',
    'rt-sim-eigrp-sia-remote-spoke':
      'Configure `eigrp stub connected summary` on every leaf/spoke WAN router (never `timers active-time disabled` on core hubs) and summarize hub/campus prefixes at distribution boundaries to bound DUAL Query scope.',
    'rt-sim-eigrp-variance-fc-fail':
      'Verify the DUAL Feasibility Condition (`RD < FD`) in `show eigrp address-family ipv4 topology all-links` before relying on `variance`, tuning link `delay` systematically rather than guessing bandwidth multipliers.',
    'rt-sim-isis-overload-mtu-padding':
      'Standardize L2/L3 MTU and `clns mtu` across IS-IS trunks prior to activation so Hello padding succeeds naturally, and replace static `set-overload-bit` with `set-overload-bit on-startup wait-for-bgp`.',
    'rt-sim-redist-eigrp-ospf-tag-loop':
      'Enforce deterministic bidirectional `route-map` tag filtering (`set tag` + `deny` matching foreign protocol tags) and explicit seed/AD governance on every multi-ASBR mutual redistribution boundary.',
    'rt-sim-mpls-pe-ce-downbit-drop':
      'Configure `capability vrf-lite` strictly on non-PE VRF-Lite CE routers (never on actual MPLS PEs) and deploy OSPF `sham-link` across PE loopbacks whenever sites share an OSPF backdoor link.',
    'rt-sim-vrf-lite-leak-rt-mismatch':
      'Originate leaked subnets explicitly into `router bgp -> address-family ipv4 vrf` alongside bidirectional `route-target import`/`export` and scoped `export map` prefix-lists.',
    'rt-sim-mcast-pim-rpf-asymmetric':
      'Keep unicast IGP paths aligned with PIM-enabled interfaces or deploy explicit `ip mroute` static RPF overrides toward multicast source interfaces, auditing `(S,G)` RPF checks during commissioning.',
    'rt-sim-mcast-anycast-msdp-mesh':
      'Bind MSDP sessions and `ip msdp originator-id` strictly to unique per-router `Loopback0` addresses while dedicating the shared Anycast IP (`Loopback100`) exclusively to PIM RP signaling.',
    'rt-sim-qos-c9300-2p6q3t-voice-drops':
      'Attach explicit MQC ingress trust/classification policies on every access/AP trunk port and pair `priority level 1` on Catalyst 9300 `2P6Q3T` `10G->1G` uplinks with deterministic `police` rate caps.',
    'rt-sim-ipv6-pmtud-icmpv6-drop':
      'Always permit `ICMPv6 Type 2 Packet-Too-Big` (`permit icmp any any packet-too-big`), ND, and `time-exceeded` in edge IPv6 ACLs/firewalls, paired with `ipv6 tcp adjust-mss` on GRE/IPsec tunnels.',
    'rt-sim-ipv6-raguard-blocks-core':
      'Explicitly assign `device-role router` RA Guard policies to trusted router uplinks (`Po1`) before applying `device-role host` RA Guard policies across campus access ports.',
    'rt-sim-bfd-asymmetric-copp-flap':
      'Size BFD timers (`150–300ms x 3`) realistically on software-punted SVI/multihop interfaces where hardware offload is unavailable, and monitor `system-cpp-police-bfd` drop counters alongside BGP churn.',
    'rt-sim-hsrp-preempt-delay-blackhole':
      'Always configure `standby <grp> preempt delay minimum <sec> reload <sec>` exceeding full IGP + BGP convergence time together with northbound uplink `track` objects on core FHRP pairs.',
    'rt-sim-sdwan-cedge-omp-bgp-loop':
      'Configure unique site `overlay-as` and consistent `route-map` tag guards on dual-cEdge Catalyst SD-WAN sites running service-side `OMP <-> BGP` mutual redistribution.'
  };

  const makeScenario = s => ({
    ...s,
    stage4Remediation: {
      ...s.stage4Remediation,
      preventionSummary:
        s.stage4Remediation.preventionSummary ||
        PREVENTION_SUMMARIES[s.id] ||
        s.stage4Remediation.riskWarning
    }
  });

  const extraBatch5b = [
    // 71. OSPF stuck EXSTART/EXCHANGE over EoMPLS L2 circuit
    makeScenario({
      id: 'rt-sim-ospf-exstart-mtu-eompls',
      title: 'OSPF Stuck in EXSTART/EXCHANGE over Carrier EoMPLS Pseudowire MTU Mismatch',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF / EoMPLS',
      stage1: {
        ticketSummary:
          'Following a WAN cutover onto a new carrier 10G EoMPLS L2 pseudowire between `CORE-EAST` (C9500) and `PE-WEST` (Cat8300), the OSPF adjacency repeatedly cycles `EXSTART -> EXCHANGE -> DOWN` and never reaches `FULL`, isolating the western branch hub.',
        reportedTopology:
          '`CORE-EAST` (`C9500-48Y4C`, `Te1/0/24`, `10.10.20.2/30`) <-> Carrier EoMPLS L2 Circuit <-> `PE-WEST` (`C8300-1N1S-4T2X`, `Te0/0/1`, `10.10.20.1/30`) in OSPF `Area 0` (`network point-to-point`).',
        initialConstraints:
          'Restore stable OSPF `FULL` adjacency without creating a silent jumbo-packet blackhole across the carrier EoMPLS circuit.'
      },
      stage2Probes: [
        {
          id: 'rt71-probe-ospf-mtu',
          label: 'Inspect OSPF neighbor state, DBD retransmissions, and OSPF interface MTU on both routers',
          command:
            'show ip ospf neighbor\nshow ip ospf interface TenGigabitEthernet1/0/24 | include MTU|State|Retrans\nshow logging | include OSPF-5-ADJCHG|RETRANS',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-EAST# show ip ospf neighbor\n' +
            'Neighbor ID     Pri   State           Dead Time   Address         Interface\n' +
            '10.255.0.21       0   EXSTART/  -     00:00:34    10.10.20.1      TenGigabitEthernet1/0/24\n\n' +
            'CORE-EAST# show ip ospf interface TenGigabitEthernet1/0/24 | include MTU|State\n' +
            '  State POINT_TO_POINT, MTU 9000, Cost 1\n' +
            '! On PE-WEST: TenGigabitEthernet0/0/1 -> State POINT_TO_POINT, MTU 1500\n' +
            '08:14:22 UTC: %OSPF-5-ADJCHG: Process 1, Nbr 10.255.0.21 on Te1/0/24 from EXCHANGE to DOWN, Neighbor Down: Too many DBD retransmissions',
          analysis:
            'High-signal hit: `CORE-EAST` advertises `MTU 9000` in its OSPF Database Description (DBD) packets while `PE-WEST` advertises `MTU 1500`. Per RFC 2328, `PE-WEST` rejects DBD packets carrying a larger MTU (`> 1500`), stalling the adjacency in `EXSTART`/`EXCHANGE` until max retransmissions tear it down.'
        },
        {
          id: 'rt71-probe-df-ping',
          label: 'Probe true carrier EoMPLS path MTU using DF-bit ICMP pings (`1500` vs `1501` bytes)',
          command:
            'show interfaces TenGigabitEthernet1/0/24 | include MTU\nping 10.10.20.1 size 1500 df-bit\nping 10.10.20.1 size 1501 df-bit',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-EAST# show interfaces TenGigabitEthernet1/0/24 | include MTU\n' +
            '  MTU 9000 bytes, BW 10000000 Kbit/sec, DLY 10 usec\n' +
            'CORE-EAST# ping 10.10.20.1 size 1500 df-bit\n' +
            'Success rate is 100 percent (5/5), round-trip min/avg/max = 8/9/11 ms\n' +
            'CORE-EAST# ping 10.10.20.1 size 1501 df-bit\n' +
            'Success rate is 0 percent (0/5)  # Carrier EoMPLS PW drops Ethernet payloads > 1500B IP (1518B frame)!',
          analysis:
            'High-signal confirmation: Proves the carrier EoMPLS pseudowire enforces a strict `1500B` IP MTU (`1518B` Ethernet frame ceiling). Applying `ip ospf mtu-ignore` on `PE-WEST` would hide the symptom during DBD exchange while leaving >1500B data packets and full-size LSUs silently blackholed!'
        },
        {
          id: 'rt71-probe-hello-timers',
          label: 'Compare OSPF Hello/Dead timers and area authentication on `Te1/0/24`',
          command: 'show ip ospf interface TenGigabitEthernet1/0/24 | include Timer|Auth',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5 | Cryptographic authentication: None (matches peer).',
          analysis:
            'Unhelpful probe (+6 min MTTR): Hello/Dead/Auth mismatches prevent reaching `2-WAY`/`EXSTART` entirely; reaching `EXSTART`/`EXCHANGE` already proved timers and auth match.'
        },
        {
          id: 'rt71-probe-bgp-table',
          label: 'Inspect BGP table and MPLS LDP neighbor status on `CORE-EAST`',
          command: 'show ip bgp summary\nshow mpls ldp neighbor',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-EAST# show mpls ldp neighbor -> No LDP neighbors (carrier owns the EoMPLS cloud, not enterprise CE).',
          analysis:
            'Unhelpful probe (+7 min MTTR): Enterprise routers only see an L2 Ethernet handoff over the carrier pseudowire; LDP runs inside the carrier core.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt71-hyp-1',
          label: 'An interface MTU mismatch (`9000` on `CORE-EAST` vs `1500` on `PE-WEST`) over a `1500B`-capped carrier EoMPLS pseudowire causes `PE-WEST` to reject `CORE-EAST` OSPF DBD packets in `EXSTART`/`EXCHANGE`.',
          isCorrect: true,
          feedback:
            'Confirmed by `show ip ospf interface` (`MTU 9000` vs `1500`) and `ping ... df-bit` (`1500` passes, `1501` fails 100%). Both ends and the EoMPLS path cannot pass `9000B` frames.'
        },
        {
          id: 'rt71-hyp-2',
          label: 'Carrier EoMPLS drops OSPF Hello multicast `224.0.0.5`, causing Dead timer drops.',
          isCorrect: false,
          feedback:
            'Disproved: Neighbors entered `EXSTART`/`EXCHANGE` cleanly, proving bidirectional multicast Hello and unicast DBD transport up to `1500B` work.'
        },
        {
          id: 'rt71-hyp-3',
          label: 'Duplicate OSPF Router-ID between `CORE-EAST` and `PE-WEST` resets the adjacency.',
          isCorrect: false,
          feedback:
            'Disproved: `CORE-EAST` (`10.255.0.1`) sees distinct `Neighbor ID 10.255.0.21`, and logs explicitly report `Too many DBD retransmissions`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt71-act-safe',
            label: 'Align `CORE-EAST` `TenGigabitEthernet1/0/24` L3/interface MTU to `1500` (`mtu 1500` / `ip mtu 1500`) matching `PE-WEST` and the verified `1500B` EoMPLS path ceiling, verify `FULL` state without `mtu-ignore`, and schedule jumbo EoMPLS upgrade with the carrier later if 9000B is required.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: resolves the DBD MTU mismatch cleanly, keeps control-plane MTU honest with true EoMPLS data-plane forwarding (`1500B`), and prevents silent jumbo blackholes.'
          },
          {
            id: 'rt71-act-mtu-ignore',
            label: 'Keep `mtu 9000` on `CORE-EAST` and permanently configure `ip ospf mtu-ignore` on both routers.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: forces `FULL` while leaving `CORE-EAST` sending `>1500B` packets and full-size LSUs that the `1500B` EoMPLS PW silently drops—creating a partial routing/data blackhole.'
          },
          {
            id: 'rt71-act-raise-pe',
            label: 'Raise `PE-WEST` `TenGigabitEthernet0/0/1` to `mtu 9000` without verifying carrier EoMPLS PW capacity.',
            isSafe: false,
            feedback:
              'Breaks data plane: `ping 10.10.20.1 size 1501 df-bit` already failed `100%`; raising `PE-WEST` to `9000` would let OSPF reach `FULL` while dropping every `>1500B` LSU/TCP frame inside the carrier.'
          }
        ],
        preconditions: [
          'Confirm via `ping ... size 1500 df-bit` and `size 1501 df-bit` the maximum unfragmented IP payload carried across the EoMPLS pseudowire.',
          'Check whether any other L3 protocols (`BGP`, `BFD`, `PIM`) or subinterfaces share `TenGigabitEthernet1/0/24` before changing physical `mtu` vs `ip mtu`.'
        ],
        riskWarning:
          'Never treat `ip ospf mtu-ignore` as a permanent fix! Suppressing DBD MTU verification masks mismatched data-plane MTUs, causing large OSPF LSU updates and jumbo TCP flows to drop silently over EoMPLS circuits.',
        fixCommands:
          '! On CORE-EAST (align interface/IP MTU to verified 1500B EoMPLS PW):\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/0/24\n' +
          '  mtu 1500\n' +
          '  ip mtu 1500\n' +
          '  no ip ospf mtu-ignore\n' +
          'end\n' +
          '! Ensure PE-WEST also has no lingering mtu-ignore:\n' +
          '! interface TenGigabitEthernet0/0/1 -> ip mtu 1500 / no ip ospf mtu-ignore\n' +
          'show ip ospf neighbor TenGigabitEthernet1/0/24\n' +
          'ping 10.10.20.1 size 1500 df-bit',
        rollbackCommands:
          '! Only if carrier raises EoMPLS PW L2 MTU >= 9022 across both NNIs (verified via df-bit 9000 ping):\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/0/24\n' +
          '  mtu 9000\n' +
          '  ip mtu 9000\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CORE-EAST# show ip ospf neighbor TenGigabitEthernet1/0/24\n' +
          'Neighbor ID     Pri   State           Dead Time   Address         Interface\n' +
          '10.255.0.21       0   FULL/  -        00:00:38    10.10.20.1      TenGigabitEthernet1/0/24\n' +
          'CORE-EAST# show ip ospf interface TenGigabitEthernet1/0/24 | include MTU|State\n' +
          '  State POINT_TO_POINT, MTU 1500, Cost 1'
      }
    }),

    // 72. OSPF Type-5 External LSA unreachable Forwarding Address (FA)
    makeScenario({
      id: 'rt-sim-ospf-type5-fa-unreachable',
      title: 'OSPF Type-5 External LSA in LSDB Missing from RIB Due to Unreachable Forwarding Address',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF LSDB / ABR',
      stage1: {
        ticketSummary:
          'Users in `Area 0` lost access to DMZ partner subnet `172.24.80.0/24` right after a security hardening change on `ABR-1` meant to hide the ASBR DMZ transit segment. `CORE-R1` still shows `172.24.80.0/24` inside its OSPF Type-5 database, yet the route is completely missing from `show ip route`.',
        reportedTopology:
          '`CORE-R1` (`Area 0`) <-> `ABR-1` (`RID 10.255.0.1`, `Area 0`/`Area 20`) <-> `ASBR-DMZ` (`RID 10.255.0.5`, `Area 20`) connected on DMZ broadcast segment `192.168.55.0/24` (`Gi0/0/2` running OSPF `Area 20`) to Firewall `192.168.55.2` (next-hop for `172.24.80.0/24`).',
        initialConstraints:
          'Restore `172.24.80.0/24` reachability in `Area 0` cleanly without redistributing `172.24.80.0/24` as a static route on `CORE-R1`.'
      },
      stage2Probes: [
        {
          id: 'rt72-probe-lsdb-rib',
          label: 'Inspect Type-5 External LSA Forwarding Address and OSPF RIB calculation on `CORE-R1`',
          command:
            'show ip ospf database external 172.24.80.0\nshow ip ospf rib 172.24.80.0\nshow ip route 172.24.80.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-R1# show ip ospf database external 172.24.80.0\n' +
            '  LS Type: AS External Link\n' +
            '  Link State ID: 172.24.80.0 (External Network Number)\n' +
            '  Advertising Router: 10.255.0.5 (ASBR-DMZ)\n' +
            '  Forward Address: 192.168.55.2\n' +
            '  Metric: 20 (Type 2)\n\n' +
            'CORE-R1# show ip route 192.168.55.2\n' +
            '% Subnet not in table\n' +
            'CORE-R1# show ip route 172.24.80.0\n' +
            '% Network not in table  (Ignored in SPF: Forwarding Address 192.168.55.2 unreachable!)',
          analysis:
            'High-signal hit: Because `ASBR-DMZ` runs OSPF on `192.168.55.0/24` (`Gi0/0/2`, non-passive broadcast network), RFC 2328 sets `Forward Address: 192.168.55.2` in the Type-5 LSA. OSPF ONLY installs a Type-5 route when its non-zero `FA` is reachable via an OSPF **Intra-Area (`O`) or Inter-Area (`O IA`)** route—yet `192.168.55.0/24` is missing from `CORE-R1`’s RIB!'
        },
        {
          id: 'rt72-probe-abr-filter',
          label: 'Inspect `ABR-1` OSPF Area 20 range/filter configuration suppressing `192.168.55.0/24`',
          command: 'show running-config | section router ospf\nshow ip ospf border-routers',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ABR-1# show running-config | section router ospf\n' +
            'router ospf 1\n' +
            ' area 20 range 192.168.55.0 255.255.255.0 not-advertise\n' +
            '! Added during hardening change — blocked Type-3 Summary LSA for FA 192.168.55.0/24 into Area 0!',
          analysis:
            'High-signal confirmation: `area 20 range 192.168.55.0 255.255.255.0 not-advertise` on `ABR-1` suppressed the Inter-Area Type-3 LSA for `192.168.55.0/24` into `Area 0`, immediately invalidating `FA 192.168.55.2` on every `Area 0` router.'
        },
        {
          id: 'rt72-probe-asbr-redist',
          label: 'Inspect `ASBR-DMZ` redistribution route-map and seed metric',
          command: 'show route-map RM-STATIC-TO-OSPF\nshow ip route 172.24.80.0',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ASBR-DMZ# show ip route 172.24.80.0 -> S 172.24.80.0/24 [1/0] via 192.168.55.2\n' +
            'Type-5 LSA is properly originated into Area 20 and flooded into Area 0.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Redistribution on `ASBR-DMZ` already succeeded (`show ip ospf database external` on `CORE-R1` already showed the LSA!).'
        },
        {
          id: 'rt72-probe-bgp-acl',
          label: 'Check interface ACL counters on `CORE-R1` and Firewall `192.168.55.2`',
          command: 'show ip access-lists',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No ACL drops; packets never leave CORE-R1 because 172.24.80.0/24 is absent from the routing table.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Missing RIB entry explains the outage before any data-plane ACL is even evaluated.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt72-hyp-1',
          label: '`ABR-1` filtered `192.168.55.0/24` with `area 20 range ... not-advertise`, making the Type-5 LSA’s non-zero Forwarding Address (`192.168.55.2`) unreachable via OSPF Intra/Inter-Area in `Area 0` so `CORE-R1` refuses to install `172.24.80.0/24` into its RIB.',
          isCorrect: true,
          feedback:
            'Verified by LSDB + `ABR-1` config: non-zero `FA 192.168.55.2` requires an OSPF `O`/`O IA` path in `Area 0`; suppressing `192.168.55.0/24` on `ABR-1` broke every downstream Type-5 calculation.'
        },
        {
          id: 'rt72-hyp-2',
          label: 'Type-5 External LSAs cannot propagate out of normal `Area 20` into `Area 0`.',
          isCorrect: false,
          feedback:
            'Disproved: Type-5 LSAs flood domain-wide across all non-stub areas, and `CORE-R1` already holds the LSA in its LSDB.'
        },
        {
          id: 'rt72-hyp-3',
          label: '`CORE-R1` ignored `172.24.80.0/24` because `Metric Type 2` defaults to higher AD than `Area 0`.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF External AD is `110` regardless of `E1`/`E2`, and `CORE-R1` has no competing route—the Type-5 LSA fails SPF solely due to unreachable `FA`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt72-act-safe',
            label: 'Remove `area 20 range 192.168.55.0 255.255.255.0 not-advertise` on `ABR-1` so `192.168.55.0/24` propagates as an `O IA` route into `Area 0` (making `FA 192.168.55.2` reachable), OR set `passive-interface GigabitEthernet0/0/2` on `ASBR-DMZ` if no OSPF neighbors live on `192.168.55.0/24` so `FA` becomes `0.0.0.0`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: removing `not-advertise` restores valid `O IA` reachability to `FA 192.168.55.2` immediately with zero change to `ASBR-DMZ` adjacencies (and if DMZ hosts no OSPF neighbors, making `Gi0/0/2` passive cleanly sets `FA = 0.0.0.0`).'
          },
          {
            id: 'rt72-act-static-fa',
            label: 'Add `ip route 192.168.55.2 255.255.255.255 <ABR-1>` static host route on `CORE-R1` and redistribute it as Type-5 External.',
            isSafe: false,
            feedback:
              'Fails RFC 2328 rules: OSPF explicitly ignores static or Type-5 External routes when resolving a Type-5 Forwarding Address—the `FA` MUST be learned via an OSPF Intra-Area or Inter-Area route!'
          },
          {
            id: 'rt72-act-nssa',
            label: 'Convert `Area 20` into `area 20 stub` on `ABR-1` while leaving `ASBR-DMZ` active.',
            isSafe: false,
            feedback:
              'Causes total Area 20 failure: standard Stub areas forbid ASBRs (`Type-5`/`Type-7`) and drop existing adjacencies on stub-flag mismatch.'
          }
        ],
        preconditions: [
          'Verify whether `192.168.55.0/24` hosts other OSPF adjacencies on `ASBR-DMZ` before choosing `no area 20 range ... not-advertise` vs `passive-interface`.',
          'Confirm no `distribute-list` on `CORE-R1` or other ABRs also blocks `192.168.55.0/24`.'
        ],
        riskWarning:
          'Never filter OSPF transit/DMZ subnets with `area range ... not-advertise` or `distribute-list` without checking whether an ASBR uses those next-hops as Type-5/7 Forwarding Addresses (`FA`). Even a `0.0.0.0/0` default route does NOT satisfy OSPF FA resolution!',
        fixCommands:
          '! On ABR-1 (allow Type-3 summary for FA subnet 192.168.55.0/24 into Area 0):\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  no area 20 range 192.168.55.0 255.255.255.0 not-advertise\n' +
          'end\n' +
          '! Verify on CORE-R1:\n' +
          'show ip route 192.168.55.0\n' +
          'show ip route 172.24.80.0',
        rollbackCommands:
          '! If security policy mandates hiding 192.168.55.0/24 from Area 0, instead keep not-advertise\n' +
          '! and set Gi0/0/2 passive on ASBR-DMZ (ONLY if no OSPF peers exist on Gi0/0/2) so FA becomes 0.0.0.0:\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  passive-interface GigabitEthernet0/0/2\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CORE-R1# show ip route 192.168.55.0\n' +
          'O IA  192.168.55.0/24 [110/2] via 10.0.0.2, 00:00:12, TenGigabitEthernet1/0/1\n' +
          'CORE-R1# show ip route 172.24.80.0\n' +
          'O E2  172.24.80.0/24 [110/20] via 10.0.0.2, 00:00:12, TenGigabitEthernet1/0/1'
      }
    }),

    // 73. Discontiguous OSPF Area 0 partition across ABRs
    makeScenario({
      id: 'rt-sim-ospf-area0-partition-abr',
      title: 'Discontiguous OSPF Area 0 Partition Stranding ABR Inter-Area Summaries',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF Area 0 / ABR',
      stage1: {
        ticketSummary:
          'After an excavator severed the dark-fiber trunk (`Hu1/0/49`) between core switches `CORE-A` and `CORE-B`, `Area 10` distribution links between the two sites remain `FULL`. Yet servers in `CORE-A`’s `Area 0` (`10.10.0.0/16`) lost all connectivity to `CORE-B`’s `Area 0` WAN subnet (`10.20.0.0/16`).',
        reportedTopology:
          '`CORE-A` (`RID 10.255.0.1`) and `CORE-B` (`RID 10.255.0.2`) share `Area 0` (`Hu1/0/49` severed) and act as dual ABRs into standard `Area 10` (`R-DIST1`, `R-DIST2`) carrying regional campus rings.',
        initialConstraints:
          'Bridge `Area 0` across the surviving `Area 10` path without causing OSPF loops or disrupting `Area 10` endpoints during fiber repair.'
      },
      stage2Probes: [
        {
          id: 'rt73-probe-abr-lsdb',
          label: 'Check `Area 0` neighbors, `Area 10` Type-3 LSAs, and `CORE-A` RIB for `10.20.0.0/16`',
          command:
            'show ip ospf neighbor\nshow ip ospf database summary 10.20.0.0\nshow ip route 10.20.0.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-A# show ip ospf neighbor\n' +
            '! Hu1/0/49 (Area 0 to CORE-B) Down — Area 0 contains only local CORE-A interfaces!\n' +
            '! Te1/0/10 (Area 10 to R-DIST1) FULL\n\n' +
            'CORE-A# show ip ospf database summary 10.20.0.0\n' +
            '  Summary Net Link States (Area 10)\n' +
            '  Link ID: 10.20.0.0 | Adv Router: 10.255.0.2 (CORE-B) | Age: 145\n\n' +
            'CORE-A# show ip route 10.20.0.0\n' +
            '% Network not in table  (ABR CORE-A ignores Area 10 Type-3 Summary LSA per RFC 2328!)',
          analysis:
            'High-signal hit: Cutting `Hu1/0/49` partitioned `Area 0` into two disconnected islands! Because `CORE-A` still has local active `Area 0` interfaces (`Lo0` / DC SVIs), it remains an ABR (`B-bit` set)—and RFC 2328 strictly forbids an ABR from installing Type-3 Summary LSAs received via non-backbone `Area 10` into its RIB!'
        },
        {
          id: 'rt73-probe-area10-type',
          label: 'Verify `Area 10` area type, transit capability, and authentication on `CORE-A` & `CORE-B`',
          command: 'show ip ospf | include Area|Stub|NSSA|Authentication|Transit',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Area BACKBONE(0): Number of interfaces in this area is 4 (CORE-A DC island)\n' +
            'Area 10: Number of interfaces in this area is 2, Normal area (No Stub/NSSA), Auth: None\n' +
            'CORE-B RID 10.255.0.2 reachable via Area 10 (R-DIST1 <-> R-DIST2).',
          analysis:
            'High-signal confirmation: Confirms `Area 10` is a normal (non-stub, non-NSSA) area capable of carrying an emergency OSPF `virtual-link` between `10.255.0.1` and `10.255.0.2`.'
        },
        {
          id: 'rt73-probe-bgp-timers',
          label: 'Inspect OSPF SPF throttle timers and LSA pacing on `CORE-A`',
          command: 'show ip ospf | include Initial|pacing',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Initial SPF schedule delay 50 msecs | SPF executed normally in < 2 ms.',
          analysis:
            'Unhelpful probe (+6 min MTTR): SPF executed cleanly; missing `10.20.0.0/16` is due to ABR Type-3 non-backbone loop prevention, not slow SPF.'
        },
        {
          id: 'rt73-probe-cef-drops',
          label: 'Check CEF hardware adjacency drops on `CORE-A`',
          command: 'show cef drops\nshow ip cef 10.20.0.0',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-A# show ip cef 10.20.0.0 -> 0.0.0.0/0 (no route in RIB -> CEF follows default/drop).',
          analysis:
            'Unhelpful probe (+7 min MTTR): CEF mirrors the missing RIB entry caused by the partitioned `Area 0`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt73-hyp-1',
          label: 'Severing `Hu1/0/49` partitioned `Area 0` across `CORE-A` and `CORE-B`; as active ABRs, both routers still see each other’s Type-3 Summary LSAs in `Area 10` yet discard them due to OSPF’s non-backbone Type-3 loop-prevention rule.',
          isCorrect: true,
          feedback:
            'Verified by `show ip ospf database summary` + `show ip route`: `CORE-A` receives `10.20.0.0/16` from `CORE-B` inside `Area 10` LSDB yet cannot install it while acting as an `Area 0` ABR.'
        },
        {
          id: 'rt73-hyp-2',
          label: '`R-DIST1` inside `Area 10` filtered Type-3 LSAs because `Area 10` is a Totally Stubby area.',
          isCorrect: false,
          feedback:
            'Disproved: `CORE-A` already has `CORE-B`’s Type-3 LSA `10.20.0.0` in its `Area 10` LSDB, and `show ip ospf` confirms `Area 10` is a Normal area.'
        },
        {
          id: 'rt73-hyp-3',
          label: 'OSPF Router-IDs on `CORE-A` and `CORE-B` cannot communicate without identical OSPF Process IDs.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF Process IDs are locally significant only and do not block LSA acceptance or adjacency formation.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt73-act-safe',
            label: 'Configure an emergency OSPF `area 10 virtual-link` between `CORE-A` (`10.255.0.1`) and `CORE-B` (`10.255.0.2`) to heal the `Area 0` partition over `Area 10` immediately, then restore/provision diverse physical `Area 0` links before removing the virtual-link.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `area 10 virtual-link` dynamically creates an `Area 0` tunnel between `CORE-A` and `CORE-B` across normal `Area 10`, restoring contiguous `Area 0` LSA flooding until fiber repair completes.'
          },
          {
            id: 'rt73-act-redist',
            label: 'Spin up a second OSPF process (`router ospf 2`) on `CORE-A` and `CORE-B` and mutually redistribute `OSPF 1 <-> OSPF 2`.',
            isSafe: false,
            feedback:
              'Creates severe multi-point redistribution loops and changes Intra/Inter-Area routes into `E2` externals across the core.'
          },
          {
            id: 'rt73-act-move-area10',
            label: 'Convert all `CORE-A` server SVIs from `Area 0` into `Area 10` mid-day.',
            isSafe: false,
            feedback:
              'Mass outage risk: changing OSPF area IDs drops every `Area 0` adjacency on `CORE-A` and still leaves `CORE-A`’s `Area 0` loopback or downstream peers stranded.'
          }
        ],
        preconditions: [
          'Verify `Area 10` is a Normal area (neither `stub` nor `nssa` supports virtual-links) and verify Area 0 authentication parameters.',
          'Confirm both `CORE-A` (`10.255.0.1`) and `CORE-B` (`10.255.0.2`) Router-IDs are stable before adding the virtual-link.'
        ],
        riskWarning:
          'An OSPF `virtual-link` routes traffic along the transit `Area 10` path—never leave one permanently in production (`Area 10` switches may carry core-to-core transit bandwidth until `Hu1/0/49` fiber is repaired)! Remove the virtual-link only after a physical `Area 0` adjacency is `FULL`.',
        fixCommands:
          '! On CORE-A:\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  area 10 virtual-link 10.255.0.2\n' +
          'end\n' +
          '! On CORE-B:\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  area 10 virtual-link 10.255.0.1\n' +
          'end\n' +
          'show ip ospf virtual-links\n' +
          'show ip route 10.20.0.0',
        rollbackCommands:
          '! Once physical Area 0 dark fiber Hu1/0/49 is spliced and verified FULL (or if virtual-link triggers transit congestion):\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  no area 10 virtual-link 10.255.0.2  ! (and no area 10 virtual-link 10.255.0.1 on CORE-B)\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CORE-A# show ip ospf virtual-links\n' +
          'Virtual Link OSPF_VL0 to router 10.255.0.2 is up (Interface Area 0, Transit Area 10)\n' +
          '  Adjacency State FULL (Hello suppressed)\n' +
          'CORE-A# show ip route 10.20.0.0\n' +
          'O     10.20.0.0/16 [110/21] via 10.100.1.2, 00:00:09, TenGigabitEthernet1/0/10'
      }
    }),

    // 74. OSPF NSSA Type-7-to-Type-5 translation failure
    makeScenario({
      id: 'rt-sim-ospf-nssa-translator-drop',
      title: 'OSPF NSSA Type-7-to-Type-5 Translation Blackhole via Orphan Area 0 ABR',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF NSSA / RFC 3101',
      stage1: {
        ticketSummary:
          'Following an `Area 0` uplink failure on `ABR-2`, external prefixes redistributed inside `Area 50` NSSA (`172.30.40.0/24`) vanished completely from `CORE-R1` (`Area 0`)—even though healthy `ABR-1` still maintains active `Area 0` and `Area 50` adjacencies.',
        reportedTopology:
          '`Area 50` (`area 50 nssa`) connects `ASBR-LAB` to two ABRs: `ABR-1` (`RID 10.255.0.10`, `Area 0` + `Area 50` healthy) and `ABR-2` (`RID 10.255.0.20`, `Loopback0` placed in `Area 0`, physical `Area 0` uplink `Te1/0/1` Down).',
        initialConstraints:
          'Restore Type-5 propagation of `172.30.40.0/24` into `Area 0` immediately without bouncing `ASBR-LAB` or `ABR-1`’s active interfaces.'
      },
      stage2Probes: [
        {
          id: 'rt74-probe-nssa-state',
          label: 'Check `NSSA Translator State` and `Area 0` neighbors on both `ABR-1` and `ABR-2`',
          command:
            'show ip ospf | include Area|NSSA|Border\nshow ip ospf neighbor\nshow ip ospf database nssa-external 172.30.40.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ABR-1# show ip ospf | include Area 50|NSSA\n' +
            ' Area 50 -> It is a NSSA area | NSSA Translator State: Disabled (Candidate)\n' +
            '! ABR-1 Area 0 neighbor CORE-R1 is FULL!\n\n' +
            'ABR-2# show ip ospf | include Area 50|NSSA|Border\n' +
            ' It is an area border router (Loopback0 active in Area 0!)\n' +
            ' Area 50 -> NSSA Translator State: Elected (RID 10.255.0.20 > 10.255.0.10)\n' +
            'ABR-2# show ip ospf neighbor -> Zero neighbors in Area 0 (Te1/0/1 Down)!',
          analysis:
            'High-signal hit: Because `ABR-2` keeps `Loopback0` active in `Area 0`, it STILL sets the `B` (ABR) bit inside `Area 50`! Because `10.255.0.20 > 10.255.0.10`, `ABR-2` wins RFC 3101 NSSA translator election (`Elected`) and forces healthy `ABR-1` into `Disabled`. `ABR-2` translates Type-7 to Type-5 locally, yet has ZERO `Area 0` neighbors to flood them!'
        },
        {
          id: 'rt74-probe-lsdb-pbit',
          label: 'Verify P-bit (`Propagate`) flag on `ASBR-LAB` Type-7 LSA and check `Area 0` external LSDB',
          command: 'show ip ospf database nssa-external 172.30.40.0\nshow ip ospf database external 172.30.40.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ABR-1# show ip ospf database nssa-external 172.30.40.0\n' +
            '  Options: (No TOS-capability, Type 7/5 translation, DC)  # P-bit SET!\n' +
            'CORE-R1# show ip ospf database external 172.30.40.0 -> LSA NOT PRESENT in Area 0.',
          analysis:
            'High-signal confirmation: `ASBR-LAB` correctly sets the `P-bit` (`Type 7/5 translation`), confirming the failure happens solely because orphan `ABR-2` hijacked the NSSA Translator role.'
        },
        {
          id: 'rt74-probe-asbr-redist',
          label: 'Check `ASBR-LAB` redistribution seed metric and `no-redistribution` flag',
          command: 'show running-config | section router ospf',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ASBR-LAB has valid `area 50 nssa` and Type-7 LSA exists in Area 50 LSDB on both ABRs.',
          analysis:
            'Unhelpful probe (+6 min MTTR): The Type-7 LSA is already present with `P-bit` set inside `Area 50`.'
        },
        {
          id: 'rt74-probe-mtu-check',
          label: 'Check `ABR-1` interface MTU and CRC errors on `Area 0` link',
          command: 'show interfaces TenGigabitEthernet1/0/1 counters errors',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ABR-1 Te1/0/1 -> 0 CRC, 0 drops, Area 0 adjacency to CORE-R1 stable.',
          analysis:
            'Unhelpful probe (+7 min MTTR): `ABR-1`’s `Area 0` link is healthy; `ABR-1` isn’t transmitting Type-5 LSAs only because its translator role is `Disabled`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt74-hyp-1',
          label: '`ABR-2` retains `Loopback0` in `Area 0` despite losing all physical `Area 0` links—so it stays an ABR (`B-bit` set), out-elects `ABR-1` (`10.255.0.20 > 10.255.0.10`) as the sole NSSA Type-7-to-Type-5 translator, and isolates translated Type-5 LSAs from `Area 0`.',
          isCorrect: true,
          feedback:
            'Verified by `show ip ospf`: `ABR-2` (`Elected`) has zero `Area 0` neighbors while `ABR-1` (`Disabled`) holds the only working `Area 0` uplink.'
        },
        {
          id: 'rt74-hyp-2',
          label: 'OSPF NSSA areas never translate Type-7 LSAs into Type-5 when two ABRs exist.',
          isCorrect: false,
          feedback:
            'Disproved: Dual-ABR NSSA designs deterministically elect the highest-RID ABR as sole translator per RFC 3101.'
        },
        {
          id: 'rt74-hyp-3',
          label: '`ASBR-LAB` needs `area 50 nssa translate type7 suppress-fa` before `ABR-1` can translate.',
          isCorrect: false,
          feedback:
            'Disproved: `suppress-fa` runs on the translating ABR to zero out Forwarding Addresses, not on the ASBR, and does not fix translator election.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt74-act-safe',
            label: 'Force healthy `ABR-1` into active translation immediately via `area 50 nssa translate type7 always` (restoring Type-5 LSAs into `Area 0`), then either repair `ABR-2`’s physical `Area 0` link or remove the orphan `Loopback0` `Area 0` membership so an isolated router cannot claim ABR status.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `translate type7 always` forces `ABR-1` to immediately translate and flood `172.30.40.0/24` into `Area 0`, while fixing `ABR-2`’s orphan `Area 0` state prevents future Area 0 blackholing.'
          },
          {
            id: 'rt74-act-clear-ospf',
            label: 'Execute `clear ip ospf process` on both `ABR-1` and `ABR-2` simultaneously.',
            isSafe: false,
            feedback:
              'Causes a full site outage and solves nothing: `ABR-2` still comes back with `Loopback0` in `Area 0` and higher RID (`10.255.0.20`), re-winning translator election!'
          },
          {
            id: 'rt74-act-no-summary',
            label: 'Add `area 50 nssa no-summary` on `ABR-1` only.',
            isSafe: false,
            feedback:
              'Addresses Type-3/4 suppression into `Area 50` (Totally NSSA) and does NOT force `ABR-1` to translate `Type-7` outbound to `Area 0`.'
          }
        ],
        preconditions: [
          'Confirm `ABR-1` has an active `FULL` neighbor inside `Area 0` (`show ip ospf neighbor`) before forcing translation.',
          'Remember that `translate type7 always` causes `ABR-1` to stay active translator alongside `ABR-2` if `ABR-2` recovers—return to election (`no ... always`) only after physical `Area 0` redundancy is restored on `ABR-2`.'
        ],
        riskWarning:
          'Never place an isolated `Loopback0` into `Area 0` on an ABR that has only a single physical `Area 0` link! If that physical link drops, the `Loopback0` keeps the router masquerading as an ABR (`B-bit` set)—breaking both NSSA translation AND inter-area transit.',
        fixCommands:
          '! 1. Immediate restoration on healthy ABR-1:\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  area 50 nssa translate type7 always\n' +
          'end\n' +
          '! 2. Long-term fix on ABR-2 (remove orphan Lo0 from Area 0 or establish redundant Area 0 link):\n' +
          'configure terminal\n' +
          ' interface Loopback0\n' +
          '  no ip ospf 1 area 0\n' +
          '  ip ospf 1 area 50\n' +
          'end\n' +
          'show ip ospf | include NSSA Translator',
        rollbackCommands:
          '! Once ABR-2 physical Area 0 redundancy is restored and verified FULL, restore automatic election:\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  area 50 nssa\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ABR-1# show ip ospf | include Area 50|NSSA Translator\n' +
          ' Area 50 -> NSSA Translator State: Enabled (Configured Always)\n' +
          'CORE-R1# show ip route 172.30.40.0\n' +
          'O E2  172.30.40.0/24 [110/20] via 10.0.0.10, 00:00:07, TenGigabitEthernet1/0/1'
      }
    }),

    // 75. iBGP prefix accepted in BGP table (inaccessible next-hop) lacking next-hop-self
    makeScenario({
      id: 'rt-sim-bgp-ibgp-nexthop-self',
      title: 'iBGP Prefix Stuck Inaccessible Across Out-of-Path Route Reflector Lacking next-hop-self',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / Route Reflector',
      stage1: {
        ticketSummary:
          'New partner subnet `198.51.100.0/24` learned via eBGP on `ASBR-1` appears inside `show bgp ipv4 unicast` on `CORE-PE-2`, yet is completely absent from `CORE-PE-2`’s IP routing table (`show ip route`), breaking campus access to the partner.',
        reportedTopology:
          '`ISP-X` (`203.0.113.2/30`) --eBGP--> `ASBR-1` (`10.255.0.1`, `AS 65100`) --iBGP--> out-of-path `RR-1` (`10.255.0.100`) --iBGP--> `CORE-PE-2` (`10.255.0.2`). OSPF runs internally across loopbacks (`10.255.0.0/24`), excluding external DMZ `/30` `203.0.113.0/30`.',
        initialConstraints:
          'Install `198.51.100.0/24` into `CORE-PE-2`’s RIB without routing transit packets through the out-of-path control-plane Route Reflector `RR-1`.'
      },
      stage2Probes: [
        {
          id: 'rt75-probe-bgp-detail',
          label: 'Inspect `198.51.100.0/24` BGP path entry and next-hop resolution on `CORE-PE-2`',
          command:
            'show bgp ipv4 unicast 198.51.100.0/24\nshow ip route 203.0.113.2\nshow ip route 198.51.100.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-PE-2# show bgp ipv4 unicast 198.51.100.0/24\n' +
            'BGP routing table entry for 198.51.100.0/24, version 0\n' +
            'Paths: (1 available, no best path)  # NO ">" best-path marker!\n' +
            '  64580\n' +
            '    203.0.113.2 (inaccessible) from 10.255.0.100 (10.255.0.100)\n' +
            '      Origin IGP, localpref 100, valid, internal\n\n' +
            'CORE-PE-2# show ip route 203.0.113.2\n' +
            '% Subnet not in table',
          analysis:
            'High-signal hit: `ASBR-1` preserved the eBGP next-hop `203.0.113.2` when sending the prefix to `RR-1`, and `RR-1` reflected it unchanged to `CORE-PE-2`. Because `203.0.113.0/30` is absent from OSPF, `CORE-PE-2` flags the next-hop `(inaccessible)`, refuses best-path selection (`no best path`), and never installs the route in the RIB.'
        },
        {
          id: 'rt75-probe-asbr-rr-cfg',
          label: 'Inspect `next-hop-self` configuration on `ASBR-1` and `RR-1`',
          command: 'show running-config | section router bgp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ASBR-1# show running-config | section router bgp\n' +
            ' neighbor 10.255.0.100 remote-as 65100\n' +
            ' neighbor 10.255.0.100 update-source Loopback0\n' +
            ' ! Missing `next-hop-self` under address-family ipv4!\n' +
            'RR-1# show running-config | section router bgp\n' +
            ' neighbor 10.255.0.2 route-reflector-client\n' +
            ' neighbor 10.255.0.2 next-hop-self  ! Does NOT alter reflected iBGP routes on IOS-XE!',
          analysis:
            'High-signal confirmation: An engineer previously tried putting `next-hop-self` on `RR-1`, which on IOS-XE ONLY rewrites eBGP-learned routes—not reflected iBGP routes! Furthermore, `next-hop-self all` on out-of-path `RR-1` would hair-pin data traffic through the RR control plane.'
        },
        {
          id: 'rt75-probe-rib-failure',
          label: 'Check `show ip bgp rib-failure` on `CORE-PE-2`',
          command: 'show ip bgp rib-failure',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '(empty) — route never reached best-path selection to even attempt RIB installation.',
          analysis:
            'Unhelpful probe (+6 min MTTR): `rib-failure` only tracks routes that WON BGP best-path (`>`) yet lost to lower AD in the RIB; here `(inaccessible)` failed before best-path selection.'
        },
        {
          id: 'rt75-probe-ebgp-multihop',
          label: 'Verify `ebgp-multihop` and BGP session state between `ASBR-1` and `ISP-X`',
          command: 'show bgp ipv4 unicast neighbors 203.0.113.2 | include BGP state|External',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BGP state = Established | Received 198.51.100.0/24 cleanly on ASBR-1.',
          analysis:
            'Unhelpful probe (+7 min MTTR): The eBGP session on `ASBR-1` is completely healthy.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt75-hyp-1',
          label: '`ASBR-1` lacks `next-hop-self` toward `RR-1` and `203.0.113.0/30` is absent from OSPF; `RR-1`’s plain `next-hop-self` does not rewrite reflected iBGP paths, leaving `203.0.113.2` `(inaccessible)` on `CORE-PE-2`.',
          isCorrect: true,
          feedback:
            'Verified by `show bgp ipv4 unicast 198.51.100.0/24` and `ASBR-1`/`RR-1` configs: edge routers must apply `next-hop-self` when advertising eBGP-learned prefixes into iBGP.'
        },
        {
          id: 'rt75-hyp-2',
          label: '`RR-1` dropped the route because its `CLUSTER_ID` matched `ASBR-1`.',
          isCorrect: false,
          feedback:
            'Disproved: `CORE-PE-2` received the route cleanly from `10.255.0.100`; it sits in the BGP table marked `(inaccessible)`.'
        },
        {
          id: 'rt75-hyp-3',
          label: 'BGP Administrative Distance `200` for iBGP prevented `198.51.100.0/24` from entering the RIB.',
          isCorrect: false,
          feedback:
            'Disproved: There is no competing lower-AD route (`show ip route` is empty); iBGP `AD 200` installs whenever a valid best path exists.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt75-act-safe',
            label: 'Configure `neighbor 10.255.0.100 next-hop-self` on `ASBR-1` (rewriting `NEXT_HOP` to `ASBR-1`’s OSPF-reachable `Loopback0 10.255.0.1`), remove redundant `next-hop-self` from out-of-path `RR-1`, and issue `clear ip bgp 10.255.0.100 soft out` on `ASBR-1`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `CORE-PE-2` resolves `10.255.0.1` via OSPF, promotes `>` best path, installs `198.51.100.0/24`, and forwards data directly to `ASBR-1` without hair-pinning through `RR-1`.'
          },
          {
            id: 'rt75-act-rr-all',
            label: 'Configure `neighbor 10.255.0.2 next-hop-self all` on out-of-path `RR-1`.',
            isSafe: false,
            feedback:
              'Architectural hazard: `next-hop-self all` on an out-of-path Route Reflector drags all transit data traffic onto the control-plane RR chassis!'
          },
          {
            id: 'rt75-act-redist-bgp',
            label: 'Redistribute full eBGP routes from `ASBR-1` into OSPF `Area 0`.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: injecting eBGP tables into OSPF overwhelms IGP LSDB/SPF stability and destroys BGP policy visibility.'
          }
        ],
        preconditions: [
          'Verify `ASBR-1` `Loopback0` (`10.255.0.1/32`) is advertised inside OSPF `Area 0` and reachable from `CORE-PE-2`.',
          'Confirm `ASBR-1` peers with `RR-1` using `update-source Loopback0` before applying `next-hop-self`.'
        ],
        riskWarning:
          'Never apply `next-hop-self all` on an out-of-path BGP Route Reflector! Only edge ASBRs (or inline RRs explicitly positioned in the forwarding path) should rewrite BGP next-hops.',
        fixCommands:
          '! On ASBR-1:\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 unicast\n' +
          '   neighbor 10.255.0.100 next-hop-self\n' +
          'end\n' +
          'clear ip bgp 10.255.0.100 soft out\n\n' +
          '! On out-of-path RR-1 (clean up ineffective/misleading command):\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 unicast\n' +
          '   no neighbor 10.255.0.2 next-hop-self\n' +
          'end',
        rollbackCommands:
          '! On ASBR-1 (if next-hop-self policy must be reverted to passive-interface IGP):\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 unicast\n' +
          '   no neighbor 10.255.0.100 next-hop-self\n' +
          'end\n' +
          'clear ip bgp 10.255.0.100 soft out',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CORE-PE-2# show bgp ipv4 unicast 198.51.100.0/24\n' +
          'Paths: (1 available, best #1, table default)\n' +
          '  64580\n' +
          '    10.255.0.1 (metric 12) from 10.255.0.100 (10.255.0.1)\n' +
          '      Origin IGP, localpref 100, valid, internal, best\n' +
          'CORE-PE-2# show ip route 198.51.100.0\n' +
          'B     198.51.100.0/24 [200/0] via 10.255.0.1, 00:00:08'
      }
    }),

    // 76. BGP Route Reflector single-best-path reflection / IGP metric tromboning
    makeScenario({
      id: 'rt-sim-bgp-rr-cluster-hotpotato',
      title: 'BGP Route Reflector IGP Perspective Hides Local Exit Causing Transatlantic Tromboning',
      severity: 'P2 - High',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP RR / ADD-PATH',
      stage1: {
        ticketSummary:
          'London users (`LON-PE2`) accessing dual-homed SaaS/DC prefix `10.180.0.0/16` are traversing the congested `90 ms` transatlantic WAN to `NYC-PE1` instead of exiting locally via `LON-PE1` (`1 ms`), despite identical Local Preference and AS_PATH lengths.',
        reportedTopology:
          'Single `AS 65100`: London (`LON-PE1` `10.255.1.1`, `LON-PE2` `10.255.1.2`, OSPF cost `10` apart) and New York (`NYC-PE1` `10.255.2.1`) peer as iBGP clients of a centralized Route Reflector `RR-NYC` (`10.255.2.100`, `Cluster ID 10.255.2.100`) hosted in New York (OSPF cost `10` from `NYC-PE1`, `1200` from `LON-PE1`).',
        initialConstraints:
          'Restore local hot-potato routing (`LON -> LON-PE1`, `NYC -> NYC-PE1`) without breaking `LON <-> NYC` automatic failover.'
      },
      stage2Probes: [
        {
          id: 'rt76-probe-rr-paths',
          label: 'Compare BGP candidate paths on `RR-NYC` vs reflected paths received by `LON-PE2`',
          command:
            'show bgp ipv4 unicast 10.180.0.0/16\nshow ip ospf route 10.255.1.1\nshow ip ospf route 10.255.2.1',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RR-NYC# show bgp ipv4 unicast 10.180.0.0/16\n' +
            'Paths: (2 available, best #1, table default)\n' +
            '  *>i  10.255.2.1 (metric 10)  from 10.255.2.1  Originator: 10.255.2.1  ! RR-NYC selects NYC-PE1!\n' +
            '  * i  10.255.1.1 (metric 1200) from 10.255.1.1  Originator: 10.255.1.1\n\n' +
            'LON-PE2# show bgp ipv4 unicast 10.180.0.0/16\n' +
            'Paths: (1 available, best #1, table default)  ! LON-PE1 path hidden completely!\n' +
            '  *>i  10.255.2.1 (metric 1210) from 10.255.2.100 (10.255.2.1)\n' +
            '      Originator: 10.255.2.1, Cluster list: 10.255.2.100',
          analysis:
            'High-signal hit: Standard BGP Route Reflectors run best-path selection from the **RR’s own IGP perspective** and advertise ONLY that single winner! Because `RR-NYC` sits in New York (`metric 10` to `NYC-PE1` vs `1200` to `LON-PE1`), `RR-NYC` picks `NYC-PE1` and hides `LON-PE1` from `LON-PE2`, forcing London traffic across the Atlantic.'
        },
        {
          id: 'rt76-probe-cluster-addpath',
          label: 'Inspect `CLUSTER_LIST`, `Cluster ID`, and BGP `additional-paths` capability on `RR-NYC` & `LON-PE2`',
          command: 'show bgp ipv4 unicast neighbors 10.255.1.2 | include Cluster|Additional|Capability',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RR-NYC# show bgp ipv4 unicast neighbors 10.255.1.2 | include Cluster|Additional\n' +
            '  Additional paths capability NOT negotiated (Disabled)\n' +
            '  Cluster ID: 10.255.2.100 (No CLUSTER_LIST loop drops; only 1 best path advertised per NLRI)',
          analysis:
            'High-signal confirmation: Confirms zero `CLUSTER_LIST` loops—the blind spot exists strictly because neither a London-local RR nor BGP `ADD-PATH` (`RFC 7911`) is enabled to expose multiple exit paths.'
        },
        {
          id: 'rt76-probe-med-lp',
          label: 'Verify `LOCAL_PREF` and `MED` on `LON-PE1` and `NYC-PE1`',
          command: 'show bgp ipv4 unicast 10.180.0.0/16 | include localpref|metric',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Both paths carry identical localpref 100, MED 0, AS_PATH 64590.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Equal attributes tie all the way down to Step 8 (lowest IGP metric to BGP next-hop), where centralized `RR-NYC` breaks the tie asymmetrically.'
        },
        {
          id: 'rt76-probe-mtu-wan',
          label: 'Check transatlantic WAN link packet drops and QoS counters',
          command: 'show policy-map interface HundredGigE0/0/0',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Transatlantic WAN queues show rising utilization solely because London flows are hair-pinning unnecessarily.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Congestion is a symptom of BGP RR tromboning, not a physical WAN defect.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt76-hyp-1',
          label: 'Centralized `RR-NYC` evaluates BGP Step 8 (`IGP metric to NEXT_HOP`) from New York (`10` to `NYC-PE1` vs `1200` to `LON-PE1`) and reflects only the single `NYC-PE1` winner (`Cluster 10.255.2.100`), hiding `LON-PE1` from `LON-PE2`.',
          isCorrect: true,
          feedback:
            'Verified by `show bgp` on `RR-NYC` vs `LON-PE2`: `LON-PE2` receives only `NYC-PE1` despite sitting `metric 10` from `LON-PE1`.'
        },
        {
          id: 'rt76-hyp-2',
          label: '`LON-PE2` dropped `LON-PE1`’s route because `ORIGINATOR_ID` matched `Cluster ID`.',
          isCorrect: false,
          feedback:
            'Disproved: `LON-PE1` (`10.255.1.1`) never got reflected by `RR-NYC` at all—`Cluster list` loop prevention did not drop it.'
        },
        {
          id: 'rt76-hyp-3',
          label: '`LON-PE1` failed to set `next-hop-self` toward `RR-NYC`.',
          isCorrect: false,
          feedback:
            'Disproved: `RR-NYC` clearly holds `LON-PE1`’s path with valid `NEXT_HOP 10.255.1.1 (metric 1200)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt76-act-safe',
            label: 'Enable BGP `additional-paths send receive` + `bgp additional-paths select all` (or `best 2`) on `RR-NYC` and `ADD-PATH` `receive` on `LON-PE2`/`NYC-PE2` (or deploy a regional London RR in the London POP with diverse Cluster ID) so `LON-PE2` sees both exits and chooses local `LON-PE1` via IGP cost `10`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: advertising both `LON-PE1` and `NYC-PE1` paths via `ADD-PATH` (or regional RRs) restores true local hot-potato routing while preserving instant failover if `LON-PE1` goes down.'
          },
          {
            id: 'rt76-act-bump-lp',
            label: 'Set `LOCAL_PREF 200` on `LON-PE1` globally.',
            isSafe: false,
            feedback:
              'Reverses the tromboning! `LOCAL_PREF 200` forces `NYC` users across the Atlantic to London instead.'
          },
          {
            id: 'rt76-act-static-lon',
            label: 'Configure `ip route 10.180.0.0 255.255.0.0 10.255.1.1` static route on `LON-PE2`.',
            isSafe: false,
            feedback:
              'Breaks automatic failover: if `LON-PE1` loses its upstream eBGP session while `Lo0` stays up, `LON-PE2` blackholes `10.180.0.0/16` forever.'
          }
        ],
        preconditions: [
          'Confirm all target edge PEs (`LON-PE2`, `NYC-PE2`) support RFC 7911 `ADD-PATH`; note that negotiating `additional-paths` capability resets BGP sessions unless `graceful-restart` / dynamic capability or maintenance window is used.',
          'Check BGP RIB memory headroom before enabling `select all` if carrying full DFZ tables (`select best 2` bounds memory growth cleanly).'
        ],
        riskWarning:
          'Negotiating new BGP `additional-paths` capabilities tears down and re-establishes iBGP sessions! Schedule the session refresh inside a change window or deploy a regional London RR alongside existing peers before retiring old peerings.',
        fixCommands:
          '! On RR-NYC (advertise diverse paths via ADD-PATH):\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 unicast\n' +
          '   bgp additional-paths select best 2\n' +
          '   neighbor 10.255.1.2 additional-paths send receive\n' +
          '   neighbor 10.255.1.2 advertise additional-paths best 2\n' +
          'end\n\n' +
          '! On LON-PE2:\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 unicast\n' +
          '   bgp additional-paths receive\n' +
          '   neighbor 10.255.2.100 additional-paths receive\n' +
          'end',
        rollbackCommands:
          '! Revert ADD-PATH negotiation on RR-NYC and LON-PE2 if legacy peer rejects capability:\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 unicast\n' +
          '   no neighbor 10.255.1.2 advertise additional-paths best 2\n' +
          '   no neighbor 10.255.1.2 additional-paths send receive\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'LON-PE2# show bgp ipv4 unicast 10.180.0.0/16\n' +
          'Paths: (2 available, best #2, table default)\n' +
          '  * i  10.255.2.1 (metric 1210) from 10.255.2.100 (10.255.2.1)\n' +
          '  *>i  10.255.1.1 (metric 10)   from 10.255.2.100 (10.255.1.1)  ! Hot-potato local London exit!'
      }
    }),

    // 77. Dual-ISP asymmetric traffic due to cross-AS MED skipped
    makeScenario({
      id: 'rt-sim-bgp-med-diff-as-asymmetry',
      title: 'Dual-ISP Asymmetric Routing from Cross-AS MED Skipped Without always-compare-med',
      severity: 'P2 - High',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP MED / Dual-ISP',
      stage1: {
        ticketSummary:
          'Users accessing partner prefix `198.18.40.0/24` drop TCP sessions behind stateful perimeter firewalls. Inbound traffic arrives from `ISP-B` (`AS 3356`), whereas `EDGE-R1` routes outbound flows over `ISP-A` (`AS 174`) even though `ISP-B` advertises a much lower `MED 20` vs `ISP-A`’s `MED 500`.',
        reportedTopology:
          'Enterprise `AS 65100` (`EDGE-R1` -> `ISP-A AS 174`, `EDGE-R2` -> `ISP-B AS 3356`, linked via iBGP `10.255.0.1 <-> 10.255.0.2`). Partner `AS 64500` sends `198.18.40.0/24` with `MED 500` via `ISP-A` and `MED 20` via `ISP-B`.',
        initialConstraints:
          'Align outbound BGP path selection across `EDGE-R1` and `EDGE-R2` symmetrically without risking an iBGP routing loop.'
      },
      stage2Probes: [
        {
          id: 'rt77-probe-bgp-med',
          label: 'Inspect BGP best-path comparison and MED values for `198.18.40.0/24` on `EDGE-R1` & `EDGE-R2`',
          command:
            'show bgp ipv4 unicast 198.18.40.0/24\nshow running-config | section router bgp | include med|local-preference',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'EDGE-R1# show bgp ipv4 unicast 198.18.40.0/24\n' +
            'Paths: (2 available, best #1, table default)\n' +
            '  174 64500\n' +
            '    203.0.113.1 from 203.0.113.1 (203.0.113.1)\n' +
            '      Origin IGP, metric 500, localpref 100, valid, external, best  ! Won via eBGP tiebreak!\n' +
            '  3356 64500\n' +
            '    10.255.0.2 (metric 10) from 10.255.0.2 (10.255.0.2)\n' +
            '      Origin IGP, metric 20, localpref 100, valid, internal',
          analysis:
            'High-signal hit: By RFC 4271 default, BGP compares `MED` ONLY between paths whose first AS in `AS_PATH` is identical! Because path 1 begins with `174` and path 2 begins with `3356`, `EDGE-R1` and `EDGE-R2` skip Step 6 (`MED 500` vs `20`) and fall to Step 7 (`eBGP beats iBGP`)—sending `EDGE-R1` traffic out `ISP-A` (`MED 500`) while `EDGE-R2` sends out `ISP-B` (`MED 20`)!'
        },
        {
          id: 'rt77-probe-firewall-drops',
          label: 'Inspect stateful firewall session logs and `MED` settings across all iBGP peers',
          command: 'show ip bgp | include Total\nshow running-config | include bgp always-compare-med|deterministic-med',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Firewall behind EDGE-R1 logs: TCP_NON_SYN_DROP for 198.18.40.0/24 (SYN leaves EDGE-R1/ISP-A, SYN-ACK returns via ISP-B/EDGE-R2).\n' +
            'Both EDGE-R1 and EDGE-R2 lack `bgp always-compare-med` and `bgp deterministic-med`.',
          analysis:
            'High-signal confirmation: Confirms missing `always-compare-med` + `deterministic-med` causes `EDGE-R1` to prefer its own eBGP `ISP-A` path despite `MED 500`.'
        },
        {
          id: 'rt77-probe-aspath-prepend',
          label: 'Verify whether `ISP-A` prepended `AS_PATH` on `198.18.40.0/24`',
          command: 'show bgp ipv4 unicast 198.18.40.0/24 | include 174|3356',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Both AS_PATHs have length 2 (`174 64500` and `3356 64500`).',
          analysis:
            'Unhelpful probe (+6 min MTTR): Equal `AS_PATH` length simply proves evaluation passed to `MED` and skipped it across distinct ASNs.'
        },
        {
          id: 'rt77-probe-rpki-check',
          label: 'Check RPKI validation state for `198.18.40.0/24`',
          command: 'show bgp ipv4 unicast rpki servers',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Prefix valid via both ISPs; RPKI is not dropping the route.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Both paths are valid and present in the BGP table.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt77-hyp-1',
          label: 'Because `ISP-A (AS 174)` and `ISP-B (AS 3356)` have different leftmost ASNs, BGP skips `MED` comparison (`500` vs `20`) unless `bgp always-compare-med` (paired with `bgp deterministic-med`) is enabled on all AS `65100` speakers—causing `EDGE-R1` to prefer its local eBGP `ISP-A` path asymmetrically.',
          isCorrect: true,
          feedback:
            'Verified by `show bgp`: `174 64500` (`MED 500`, `external`) wins over `3356 64500` (`MED 20`, `internal`) strictly because cross-AS MED comparison is off by default.'
        },
        {
          id: 'rt77-hyp-2',
          label: '`EDGE-R1` ignored `MED 20` because `ISP-B` stripped `MED` on eBGP exit.',
          isCorrect: false,
          feedback:
            'Disproved: `EDGE-R1` clearly displays `metric 20` inside the `3356 64500` path received from `EDGE-R2`.'
        },
        {
          id: 'rt77-hyp-3',
          label: 'iBGP `AD 200` on `EDGE-R1` always overrides eBGP `AD 20` before `MED` is checked.',
          isCorrect: false,
          feedback:
            'Disproved: BGP compares attributes (`LP -> AS_PATH -> Origin -> MED -> eBGP>iBGP`) BEFORE RIB Administrative Distance.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt77-act-safe',
            label: 'Deploy BOTH `bgp always-compare-med` and `bgp deterministic-med` identically across ALL BGP routers in `AS 65100` (`EDGE-R1`, `EDGE-R2`, and any RRs)—or explicitly normalize `local-preference` via inbound `route-map` per ISP if cross-ISP MEDs shouldn’t be trusted.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `always-compare-med` + `deterministic-med` uniformly deployed across every speaker ensures `EDGE-R1` and `EDGE-R2` both agree on `MED 20` (`ISP-B`) without order-dependent iBGP oscillation.'
          },
          {
            id: 'rt77-act-one-router',
            label: 'Enable `bgp always-compare-med` on `EDGE-R1` only (leaving `EDGE-R2` untouched) to keep change scope small.',
            isSafe: false,
            feedback:
              'Routing-loop hazard: inconsistent `always-compare-med` or missing `deterministic-med` across speakers in the same AS can cause `EDGE-R1` and `EDGE-R2` to choose conflicting best paths and loop transit packets!'
          },
          {
            id: 'rt77-act-maxpaths',
            label: 'Enable `maximum-paths eibgp 2` on `EDGE-R1` to send packets over both ISPs simultaneously.',
            isSafe: false,
            feedback:
              'Worsens firewall asymmetry: ECMP across `ISP-A` and `ISP-B` splits stateful TCP flows across independent perimeter firewalls.'
          }
        ],
        preconditions: [
          'Inventory every BGP router in `AS 65100` so `bgp always-compare-med` and `bgp deterministic-med` are pushed atomically across the entire AS.',
          'Confirm via ISP policy that external `ISP-A`/`ISP-B` MED values aren’t untrusted random IGP metrics (otherwise use explicit inbound `local-preference` per prefix/ISP instead).'
        ],
        riskWarning:
          'Never enable `bgp always-compare-med` on only a subset of routers in your AS, and always pair it with `bgp deterministic-med`! Without `deterministic-med`, BGP path evaluation depends on peer establishment order and can induce persistent MED oscillation/loops.',
        fixCommands:
          '! Apply IDENTICALLY on EDGE-R1, EDGE-R2, and all internal BGP speakers in AS 65100:\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  bgp deterministic-med\n' +
          '  bgp always-compare-med\n' +
          'end\n' +
          'clear ip bgp * soft in\n' +
          'show bgp ipv4 unicast 198.18.40.0/24',
        rollbackCommands:
          '! Revert atomically across all AS 65100 speakers if ISP-A/ISP-B MED metrics cause unintended global shifts:\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  no bgp always-compare-med\n' +
          '  no bgp deterministic-med\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'EDGE-R1# show bgp ipv4 unicast 198.18.40.0/24\n' +
          'Paths: (2 available, best #2, table default)\n' +
          '  174 64500\n' +
          '    203.0.113.1 from 203.0.113.1 (203.0.113.1)\n' +
          '      Origin IGP, metric 500, localpref 100, valid, external\n' +
          '  3356 64500\n' +
          '    10.255.0.2 (metric 10) from 10.255.0.2 (10.255.0.2)\n' +
          '      Origin IGP, metric 20, localpref 100, valid, internal, best'
      }
    }),

    // 78. Supervisor SSO switchover breaks BGP GR due to software BFD lacking C-bit
    makeScenario({
      id: 'rt-sim-bgp-gr-bfd-software-blackhole',
      title: 'Supervisor SSO Switchover Triggers BGP GR Blackhole via Non-C-Bit Software BFD',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP GR / BFD SSO',
      stage1: {
        ticketSummary:
          'During a planned `redundancy force-switchover` on dual-RP `EDGE-CORE` (with `bgp graceful-restart` enabled), peer `CORE-PEER` immediately dropped all BGP routes for `38 seconds` instead of retaining stale forwarding entries during the `12-second` RP switchover.',
        reportedTopology:
          '`EDGE-CORE` (`ASR1006-X` Dual-RP SSO, `10.1.0.1`) <--10G P2P (`Te0/0/0`)--> `CORE-PEER` (`10.1.0.2`). Both peers run `bgp graceful-restart` AND `neighbor ... fall-over bfd` (`50ms x 3`).',
        initialConstraints:
          'Maintain sub-second link failure detection safely where supported, OR restore true hitless BGP Graceful Restart (`NSF/SSO`) across RP switchovers without a `38s` route purge.'
      },
      stage2Probes: [
        {
          id: 'rt78-probe-bfd-cbit',
          label: 'Inspect `BFD C-bit` (`Control-Plane Independent`), timers, and switchover logs on `CORE-PEER`',
          command:
            'show bfd neighbors details\nshow logging | include BFDFSM|BGP-5-ADJCHANGE|GRACEFUL',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-PEER# show bfd neighbors details\n' +
            'NeighAddr       LD/RD    RH/RS     State     Int\n' +
            '10.1.0.1        109/204  Up        Up        Te0/0/0\n' +
            'MinTxInt: 50000, MinRxInt: 50000, Multiplier: 3\n' +
            'Rx Count: 184420, Control-Plane Independent (C-bit): 0  ! Software/RP-dependent BFD!\n\n' +
            '02:04:11.155 UTC: %BFDFSM-6-BFD_SESS_DOWN: BFD session to 10.1.0.1 down (Control Detection Time Expired)\n' +
            '02:04:11.156 UTC: %BGP-5-ADJCHANGE: neighbor 10.1.0.1 Down BFD adjacency down (Stale routes purged immediately!)',
          analysis:
            'High-signal hit: `EDGE-CORE`’s BFD session ran with **`C-bit = 0`** (dependent on active RP software during switchover). At `150ms` into the SSO switchover, BFD timed out and pushed an immediate `BFD_SESS_DOWN` trigger into `fall-over bfd`, forcing `CORE-PEER` to tear down BGP and **purge stale routes immediately** instead of honoring the `120s` BGP Graceful Restart stale path timer!'
        },
        {
          id: 'rt78-probe-bgp-gr',
          label: 'Verify BGP Graceful Restart negotiation and NSF state on `EDGE-CORE` & `CORE-PEER`',
          command: 'show ip bgp neighbors 10.1.0.1 | include Graceful|Restart|NSF',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-PEER# show ip bgp neighbors 10.1.0.1 | include Graceful|Restart\n' +
            '  Graceful Restart Capability: advertised and received\n' +
            '  Remote Restart timer is 120 seconds, Stale-path timer is 360 seconds\n' +
            '  ! GR was negotiated, yet BFD tear-down overrode stale retention!',
          analysis:
            'High-signal confirmation: BGP GR was negotiated cleanly (`120s` / `360s`), proving non-C-bit `fall-over bfd` explicitly preempted Graceful Restart during RP switchover.'
        },
        {
          id: 'rt78-probe-sso-sync',
          label: 'Inspect RP SSO redundancy state and IOS-XE version parity on `EDGE-CORE`',
          command: 'show redundancy states\nshow platform',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'my state = 13 -ACTIVE | peer state = 8 -STANDBY HOT | Mode = sso (Fully synced prior to test).',
          analysis:
            'Unhelpful probe (+6 min MTTR): Chassis SSO sync was healthy; the outage happened because software BFD (`C-bit=0`) died across the brief RP switchover pause.'
        },
        {
          id: 'rt78-probe-ospf-lsa',
          label: 'Check OSPF NSF/GR status on `EDGE-CORE`',
          command: 'show ip ospf nsf',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'OSPF NSF enabled and converged normally; BGP routes carried the user traffic.',
          analysis:
            'Unhelpful probe (+7 min MTTR): OSPF wasn’t carrying the purged external/BGP routes.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt78-hyp-1',
          label: 'BFD ran without Control-Plane Independent `C-bit=1` (`50ms x 3`), so during RP SSO switchover BFD expired in `150ms` and `fall-over bfd` forced `CORE-PEER` to immediately flush all BGP routes rather than keeping `Stale` GR entries.',
          isCorrect: true,
          feedback:
            'Verified by `show bfd neighbors details` (`C-bit: 0`) and syslog (`Down BFD adjacency down` at `+155ms` defeating negotiated BGP GR).'
        },
        {
          id: 'rt78-hyp-2',
          label: 'BGP Graceful Restart was never negotiated between `EDGE-CORE` and `CORE-PEER`.',
          isCorrect: false,
          feedback:
            'Disproved: `show ip bgp neighbors` confirms `Graceful Restart Capability: advertised and received` (`120s` restart timer).'
        },
        {
          id: 'rt78-hyp-3',
          label: '`Te0/0/0` carrier debounce dropped physical L1 link for 12 seconds during RP switchover.',
          isCorrect: false,
          feedback:
            'Disproved: `Te0/0/0` stayed `up/up`; only `BFDFSM` software keepalive packets stalled for `>150ms` during RP failover.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt78-act-safe',
            label: 'Remove `fall-over bfd` (or switch to `fall-over bfd cbit` / platform-verified hardware BFD offload `bfd-template` with `C-bit=1` if supported by hardware linecards) on the SSO-protected BGP peer so `CORE-PEER` relies cleanly on BGP Graceful Restart (`NSF/SSO`) + link carrier (`carrier-delay`) without software BFD tearing down stale routes during RP failover.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: aligns failure detection with `C-bit` hardware capability so SSO RP switchover preserves `Stale` FIB entries seamlessly while direct link cuts still trigger fast BGP next-hop/carrier failover.'
          },
          {
            id: 'rt78-act-holdtime',
            label: 'Keep `fall-over bfd` active and raise BGP `timers bgp 180 540` instead.',
            isSafe: false,
            feedback:
              'Completely ineffective: `fall-over bfd` triggers instant BGP teardown on BFD failure regardless of how high BGP Keepalive/Hold timers are set!'
          },
          {
            id: 'rt78-act-disable-gr',
            label: 'Disable `bgp graceful-restart` and convert `ASR1006-X` from `SSO` to `RPR` mode.',
            isSafe: false,
            feedback:
              'Severely degrades availability: forces multi-minute cold control-plane restarts on every supervisor failure or ISSU.'
          }
        ],
        preconditions: [
          'Verify whether hardware-offloaded BFD (`C-bit: 1`) exists on the exact SIP/SPA or platform release via `show bfd neighbors details` before assuming BFD survives RP failover.',
          'Schedule a follow-up `redundancy force-switchover` test inside a maintenance window to confirm zero stale-route purge.'
        ],
        riskWarning:
          'Never pair `fall-over bfd` with BGP Graceful Restart (`SSO`/`NSF`) unless `show bfd neighbors details` explicitly proves `Control-Plane Independent (C-bit): 1` across RP switchovers! Non-C-bit software BFD converts every `2–12s` SSO switchover into a full route-purge outage.',
        fixCommands:
          '! On EDGE-CORE and CORE-PEER (remove non-C-bit software BFD trigger where GR/SSO must hold stale FIB):\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 unicast\n' +
          '   no neighbor 10.1.0.2 fall-over bfd  ! (no neighbor 10.1.0.1 fall-over bfd on CORE-PEER)\n' +
          '   bgp graceful-restart\n' +
          'end\n' +
          '! Ensure physical link carrier-delay msec 0 on direct P2P Te0/0/0 handles L1 fiber cuts sub-second:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet0/0/0\n' +
          '  carrier-delay msec 0\n' +
          'end',
        rollbackCommands:
          '! Re-enable ONLY if hardware C-bit BFD offload is verified in maintenance:\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 unicast\n' +
          '   neighbor 10.1.0.2 fall-over bfd\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          '! Post-maintenance SSO test\n' +
          'CORE-PEER# show ip bgp neighbors 10.1.0.1 | include Graceful|Stale\n' +
          '  Graceful Restart Capability: advertised and received\n' +
          '  During RP switchover: BGP stale routes retained in FIB -> 0 premature route-purge logs'
      }
    })
  ];


  const extraBatch5bPart2 = [
    // 79. Primary ISP transit outage behind local-pref & static default blackholing
    makeScenario({
      id: 'rt-sim-bgp-dual-isp-cond-default',
      title: 'Primary ISP Upstream Transit Outage Blackholed by Untracked Static Default & OSPF Always',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / Conditional Default',
      stage1: {
        ticketSummary:
          'Primary `ISP-A` suffered an upstream backbone outage beyond its CPE handoff (`Gi0/0/0` stayed `up/up` and eBGP stayed `Established`), yet campus traffic failed to shift to healthy `ISP-B` (`EDGE-ISP2`)—continuing to blackhole outbound internet traffic into `EDGE-ISP1`.',
        reportedTopology:
          '`EDGE-ISP1` (`C8300`, `Gi0/0/0` -> `ISP-A 198.51.100.2/30`, primary `LOCAL_PREF 200`) and `EDGE-ISP2` (`ISP-B`, backup `LOCAL_PREF 100`) inject default routes into core OSPF `Area 0` toward `CORE-SW` (`EDGE-ISP1` metric `10`, `EDGE-ISP2` metric `100`).',
        initialConstraints:
          'Ensure upstream `ISP-A` transit outages deterministically withdraw the OSPF default from `EDGE-ISP1` without dropping `ISP-A` prematurely on single-ICMP probe jitter.'
      },
      stage2Probes: [
        {
          id: 'rt79-probe-rib-ospf',
          label: 'Inspect `0.0.0.0/0` in BGP, RIB, and OSPF `default-information originate` config on `EDGE-ISP1`',
          command:
            'show ip route 0.0.0.0\nshow bgp ipv4 unicast 0.0.0.0/0\nshow running-config | section router ospf | include default-information\nshow running-config | include ip route 0.0.0.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'EDGE-ISP1# show bgp ipv4 unicast 0.0.0.0/0\n' +
            'Paths: (1 available, best #1) -> 10.255.0.2 (EDGE-ISP2 iBGP, LP 100)  ! ISP-A WITHDREW BGP 0.0.0.0/0!\n' +
            'EDGE-ISP1# show ip route 0.0.0.0\n' +
            'S*    0.0.0.0/0 [1/0] via 198.51.100.2  ! Untracked AD-1 static default wins over iBGP!\n' +
            'EDGE-ISP1# show running-config | section router ospf | include default-information\n' +
            ' default-information originate always metric 10  ! Forces OSPF E2 0.0.0.0/0 even when ISP-A transit dies!',
          analysis:
            'High-signal hit: Two compounding errors locked traffic onto dead `ISP-A`: (1) an untracked `ip route 0.0.0.0/0 198.51.100.2` (`AD 1`) overrides `EDGE-ISP2`’s iBGP default (`AD 200`) even though `ISP-A` already withdrew its BGP default; and (2) `default-information originate always` unconditionally floods `O*E2 0.0.0.0/0` metric `10` into `CORE-SW` forever!'
        },
        {
          id: 'rt79-probe-sla-track',
          label: 'Verify IP SLA probes, object tracking, and upstream reachability across `ISP-A` (`Gi0/0/0`)',
          command:
            'show track\nping 1.1.1.1 source GigabitEthernet0/0/0 repeat 5\nping 9.9.9.9 source GigabitEthernet0/0/0 repeat 5',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'EDGE-ISP1# show track\n' +
            '(No tracking objects configured)\n' +
            'EDGE-ISP1# ping 1.1.1.1 source Gi0/0/0 -> 0/5 (0%)\n' +
            'EDGE-ISP1# ping 9.9.9.9 source Gi0/0/0 -> 0/5 (0%)  ! ISP-A CPE replies locally, upstream transit dead!',
          analysis:
            'High-signal confirmation: Zero IP SLA tracking exists (`show track` empty), while dual external targets (`1.1.1.1` and `9.9.9.9`) fail 100% over `ISP-A` despite `Gi0/0/0` being physically `up/up`.'
        },
        {
          id: 'rt79-probe-bgp-timers',
          label: 'Check eBGP Keepalive/Hold timers and BFD state toward `ISP-A` CPE',
          command: 'show ip bgp neighbors 198.51.100.2 | include BGP state|Hold|keepalive',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BGP state = Established | Peer 198.51.100.2 reachable directly over Gi0/0/0.',
          analysis:
            'Unhelpful probe (+6 min MTTR): The CPE peer itself is up and already withdrew `0.0.0.0/0`; the blackhole is purely local static + OSPF `always`.'
        },
        {
          id: 'rt79-probe-nat-xlate',
          label: 'Inspect NAT translation pool counters on `EDGE-ISP1`',
          command: 'show ip nat statistics',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'NAT sessions building as new flows fail outbound via dead 198.51.100.2 next-hop.',
          analysis:
            'Unhelpful probe (+7 min MTTR): NAT pool exhaustion isn’t causing packet drops; the egress path past `198.51.100.2` has zero transit.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt79-hyp-1',
          label: 'An untracked AD-1 static default (`198.51.100.2`) shadows `EDGE-ISP2`’s iBGP `0.0.0.0/0` (`AD 200`), and OSPF `default-information originate always` lacks a conditional `route-map` / multi-target IP SLA track—keeping `CORE-SW` routing into dead `ISP-A`.',
          isCorrect: true,
          feedback:
            'Verified by `show bgp` (`ISP-A` withdrew `0.0.0.0/0`), `show ip route` (untracked `S*`), and `show track` (empty).'
        },
        {
          id: 'rt79-hyp-2',
          label: '`EDGE-ISP2` set `LOCAL_PREF 100` instead of `150`, preventing OSPF from learning `EDGE-ISP2`’s default.',
          isCorrect: false,
          feedback:
            'Disproved: `EDGE-ISP2`’s BGP default IS present inside `EDGE-ISP1`’s BGP table (`LP 100`), yet OSPF on `CORE-SW` never switches because `EDGE-ISP1` still blasts `O*E2 0.0.0.0/0` metric `10` unconditionally.'
        },
        {
          id: 'rt79-hyp-3',
          label: 'OSPF cannot carry two external `0.0.0.0/0` Type-5 LSAs simultaneously from dual edge routers.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF routinely carries Type-5 default LSAs from both `EDGE-ISP1` (metric `10`) and `EDGE-ISP2` (metric `100`), failing over cleanly once `EDGE-ISP1` withdraws its LSA.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt79-act-safe',
            label: 'Delete the untracked AD-1 static default (`no ip route 0.0.0.0 0.0.0.0 198.51.100.2`) so eBGP drives `0.0.0.0/0` (or track any backup static via `track 10`), replace OSPF `always` with `default-information originate metric 10 route-map RM-ISPA-UP`, and gate both BGP/static default health behind dual external IP SLA probes (`track 10` boolean `OR` of `1.1.1.1` & `9.9.9.9` pinned to `ISP-A`).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: removes the untracked static shadow, ties OSPF default advertisement strictly to verified `ISP-A` BGP/transit reachability (`boolean or` avoids false failover on single-target outage), and lets `EDGE-ISP2` take over cleanly.'
          },
          {
            id: 'rt79-act-shut-gi',
            label: 'Leave `default-information originate always` untouched and manually `shutdown` `Gi0/0/0` whenever `ISP-A` breaks.',
            isSafe: false,
            feedback:
              'Manual reactive hack: even with `Gi0/0/0` shut down, `default-information originate always` STILL advertises `O*E2 0.0.0.0/0` metric `10` into OSPF until `always` is removed!'
          },
          {
            id: 'rt79-act-single-ping',
            label: 'Track only the directly connected `198.51.100.2` CPE gateway IP with ICMP echo.',
            isSafe: false,
            feedback:
              'Fails completely on upstream transit blackholes: `198.51.100.2` stayed reachable throughout the outage while upstream internet transit died.'
          }
        ],
        preconditions: [
          'Pin IP SLA probe destination `/32` routes (`1.1.1.1/32`, `9.9.9.9/32`) or `vrf`/`interface` routing explicitly over `ISP-A` (`198.51.100.2`) ONLY if those specific probe IPs aren’t production DNS resolvers (use dedicated synthetic monitor targets like `208.67.222.222` / `4.2.2.2` so normal user traffic fails over cleanly to `ISP-B`!).',
          'Confirm `EDGE-ISP2` announces `O*E2 0.0.0.0/0` metric `100` into OSPF conditionally (without `always`).'
        ],
        riskWarning:
          'Never combine `default-information originate always` with an untracked `AD 1` static default on a dual-ISP edge router! Furthermore, never pin production DNS servers (`1.1.1.1`/`8.8.8.8`) as static `/32` SLA probes without checking—use dedicated synthetic targets or `track list boolean or` so a dead ISP doesn’t hijack production DNS.',
        fixCommands:
          '! 1. Remove untracked AD-1 static default & dedicate two synthetic probe targets over ISP-A:\n' +
          'configure terminal\n' +
          ' no ip route 0.0.0.0 0.0.0.0 198.51.100.2\n' +
          ' ip route 208.67.222.222 255.255.255.255 198.51.100.2 name SLA_PROBE_A\n' +
          ' ip route 4.2.2.2 255.255.255.255 198.51.100.2 name SLA_PROBE_B\n' +
          ' ip sla 1\n' +
          '  icmp-echo 208.67.222.222 source-interface GigabitEthernet0/0/0\n' +
          '  frequency 5\n' +
          ' ip sla schedule 1 life forever start-time now\n' +
          ' ip sla 2\n' +
          '  icmp-echo 4.2.2.2 source-interface GigabitEthernet0/0/0\n' +
          '  frequency 5\n' +
          ' ip sla schedule 2 life forever start-time now\n' +
          ' track 1 ip sla 1 reachability\n' +
          '  delay down 15 up 30\n' +
          ' track 2 ip sla 2 reachability\n' +
          '  delay down 15 up 30\n' +
          ' track 10 list boolean or\n' +
          '  object 1\n' +
          '  object 2\n' +
          '! 2. Conditional OSPF default origination tied to BGP default + track 10:\n' +
          ' ip prefix-list PL-DEFAULT seq 5 permit 0.0.0.0/0\n' +
          ' ip route 192.0.2.254 255.255.255.255 Null0 track 10\n' +
          ' ip prefix-list PL-SLA-ANCHOR seq 5 permit 192.0.2.254/32\n' +
          ' route-map RM-ISPA-COND-DEFAULT permit 10\n' +
          '  match ip address prefix-list PL-SLA-ANCHOR\n' +
          ' router ospf 1\n' +
          '  no default-information originate always\n' +
          '  default-information originate metric 10 route-map RM-ISPA-COND-DEFAULT\n' +
          'end',
        rollbackCommands:
          '! Emergency rollback if IP SLA targets are blocked by ISP-A ICMP policing:\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  no default-information originate metric 10 route-map RM-ISPA-COND-DEFAULT\n' +
          '  default-information originate metric 10\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'EDGE-ISP1# show track 10\n' +
          'Track 10 -> List boolean or -> State is Down (ISP-A probes 0/5)\n' +
          'CORE-SW# show ip route 0.0.0.0\n' +
          'O*E2  0.0.0.0/0 [110/100] via 10.0.0.2, 00:00:05  ! Cleanly shifted to EDGE-ISP2 (ISP-B)!'
      }
    }),

    // 80. Lower-AD static route induces BGP RIB-Failure (r>) blocking outbound advertisement
    makeScenario({
      id: 'rt-sim-bgp-rib-failure-ad-trap',
      title: 'Stale AD-1 Static Route Induces BGP RIB-Failure (r>) Blocking Outbound Advertisement',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP RIB-Failure / AD',
      stage1: {
        ticketSummary:
          'Cloud and partner BGP peers stopped receiving enterprise subnet `10.220.0.0/16` from `EDGE-BGP-1`, and local traffic arriving at `EDGE-BGP-1` bound for `10.220.0.0/16` drops inside a retired firewall segment.',
        reportedTopology:
          '`EDGE-BGP-1` (`ASR1001-X`, `AS 65100`) learns `10.220.0.0/16` from `DC-CORE` via iBGP (`AD 200`) and advertises it to AWS Direct Connect & `ISP-A` via eBGP. `bgp suppress-inactive` is enabled globally per security policy.',
        initialConstraints:
          'Restore clean RIB installation and outbound eBGP advertisement of `10.220.0.0/16` WITHOUT disabling `bgp suppress-inactive` protection.'
      },
      stage2Probes: [
        {
          id: 'rt80-probe-rib-failure',
          label: 'Run `show ip bgp rib-failure` and inspect BGP + RIB entries for `10.220.0.0/16`',
          command:
            'show ip bgp rib-failure\nshow ip bgp 10.220.0.0/16\nshow ip route 10.220.0.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'EDGE-BGP-1# show ip bgp rib-failure\n' +
            'Network            Next Hop            RIB-failure   RIB-NH Matches\n' +
            '10.220.0.0/16      10.255.0.50         Higher admin distance              No\n\n' +
            'EDGE-BGP-1# show ip bgp 10.220.0.0/16\n' +
            '  r>i 10.220.0.0/16  10.255.0.50  0  100  0 i  ! Flag "r" = RIB-Failure!\n' +
            'EDGE-BGP-1# show ip route 10.220.0.0\n' +
            'S     10.220.0.0/16 [1/0] via 10.1.1.2  ! Stale migration static route (AD 1 < iBGP AD 200)!',
          analysis:
            'High-signal hit: A stale `AD 1` static route (`via 10.1.1.2`) outranks iBGP (`AD 200`), forcing `10.220.0.0/16` into BGP `RIB-Failure` (`r>`). Because `bgp suppress-inactive` is enabled, IOS-XE automatically withholds advertising any `r>` route that isn’t actively installed in the RIB!'
        },
        {
          id: 'rt80-probe-adv-routes',
          label: 'Verify `bgp suppress-inactive` config and advertised routes toward eBGP peer `203.0.113.2`',
          command:
            'show running-config | section router bgp | include suppress\nshow ip bgp neighbors 203.0.113.2 advertised-routes | include 10.220.0.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'EDGE-BGP-1# show running-config | section router bgp | include suppress\n' +
            '  bgp suppress-inactive\n' +
            'EDGE-BGP-1# show ip bgp neighbors 203.0.113.2 advertised-routes | include 10.220.0.0\n' +
            '(empty — prefix suppressed from outbound eBGP updates due to RIB-Failure!)',
          analysis:
            'High-signal confirmation: `bgp suppress-inactive` accurately blocked `EDGE-BGP-1` from advertising a route that isn’t in its forwarding RIB (`RIB-NH Matches: No` toward stale `10.1.1.2`).'
        },
        {
          id: 'rt80-probe-route-map-out',
          label: 'Inspect outbound eBGP `prefix-list` and `route-map` toward `203.0.113.2`',
          command: 'show route-map RM-EBGP-OUT\nshow ip prefix-list PL-CORP-OUT',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'PL-CORP-OUT seq 10 permit 10.220.0.0/16 (policy already permits prefix).',
          analysis:
            'Unhelpful probe (+6 min MTTR): Outbound policy permits `10.220.0.0/16`, yet `bgp suppress-inactive` stops BGP from ever passing the `r>` route to the policy engine.'
        },
        {
          id: 'rt80-probe-arp-10112',
          label: 'Check ARP entry for `10.1.1.2` on `EDGE-BGP-1`',
          command: 'show ip arp 10.1.1.2',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Incomplete / old migration interface; 10.1.1.2 firewall was decommissioned.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Confirms `10.1.1.2` is dead, reinforcing that the static route itself must be removed.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt80-hyp-1',
          label: 'A stale `AD 1` static route (`via 10.1.1.2`) outranks iBGP (`AD 200`) for `10.220.0.0/16`, causing BGP `RIB-Failure` (`r>`)—and `bgp suppress-inactive` blocks outbound eBGP advertisement until the static route is removed or raised above `AD 200`.',
          isCorrect: true,
          feedback:
            'Verified by `show ip bgp rib-failure` (`Higher admin distance`), `r>` state, and empty `advertised-routes` under `bgp suppress-inactive`.'
        },
        {
          id: 'rt80-hyp-2',
          label: 'BGP `Next-Hop 10.255.0.50` is unreachable in OSPF, preventing best-path election.',
          isCorrect: false,
          feedback:
            'Disproved: `10.220.0.0/16` IS marked best (`>` in `r>i`), proving `10.255.0.50` is reachable; it only failed RIB installation due to `AD 1 < AD 200`.'
        },
        {
          id: 'rt80-hyp-3',
          label: 'eBGP `AS_PATH` loop prevention rejected `10.220.0.0/16` inbound from `DC-CORE`.',
          isCorrect: false,
          feedback:
            'Disproved: `EDGE-BGP-1` holds the iBGP path from `DC-CORE` cleanly in its BGP table.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt80-act-safe',
            label: 'Remove the stale `AD 1` static route (`no ip route 10.220.0.0 255.255.0.0 10.1.1.2`) so iBGP (`AD 200` via `10.255.0.50`) cleanly installs into the RIB, clearing the `r` RIB-Failure flag and immediately allowing outbound eBGP advertisement while preserving `bgp suppress-inactive` protection.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: fixes both the data-plane blackhole (`10.1.1.2`) and the control-plane suppression simultaneously while retaining `bgp suppress-inactive` best practice.'
          },
          {
            id: 'rt80-act-no-suppress',
            label: 'Configure `no bgp suppress-inactive` under `router bgp 65100` and leave the stale static route in place.',
            isSafe: false,
            feedback:
              'Creates an asymmetric blackhole! Advertising `10.220.0.0/16` to AWS/ISPs while `EDGE-BGP-1`’s own RIB still points `10.220.0.0/16` at dead `10.1.1.2` draws inbound traffic directly into a blackhole!'
          },
          {
            id: 'rt80-act-distance-bgp',
            label: 'Change global `distance bgp 1 1 1` so iBGP beats static AD `1`.',
            isSafe: false,
            feedback:
              'Catastrophic routing hazard: setting BGP AD to `1` overrides all OSPF/connected/static infrastructure routes across the entire router (`recursive loop` risk).'
          }
        ],
        preconditions: [
          'Verify `10.255.0.50` (`DC-CORE` next-hop) is actively forwarding `10.220.0.0/16` via `traceroute 10.220.0.1` or `show ip cef 10.255.0.50` before removing the static route.',
          'Check `show ip bgp rib-failure` for any other migration static entries shadowing BGP.'
        ],
        riskWarning:
          'Never disable `bgp suppress-inactive` just to bypass a `RIB-Failure` warning! `r>` warns you that the router’s own RIB/FIB forwards to a completely different (often stale or blackholed) next-hop than BGP intends to advertise.',
        fixCommands:
          '! On EDGE-BGP-1 (remove stale migration static while keeping bgp suppress-inactive):\n' +
          'configure terminal\n' +
          ' no ip route 10.220.0.0 255.255.0.0 10.1.1.2\n' +
          'end\n' +
          'show ip bgp rib-failure\n' +
          'show ip bgp 10.220.0.0/16\n' +
          'show ip bgp neighbors 203.0.113.2 advertised-routes | include 10.220.0.0',
        rollbackCommands:
          '! Only if DC-CORE next-hop 10.255.0.50 fails validation and a verified alternate gateway IP (e.g. 10.1.1.254) is needed as floating backup:\n' +
          'configure terminal\n' +
          ' ip route 10.220.0.0 255.255.0.0 10.1.1.254 220\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'EDGE-BGP-1# show ip bgp rib-failure\n' +
          '(empty — zero RIB failures)\n' +
          'EDGE-BGP-1# show ip bgp 10.220.0.0/16\n' +
          '  *>i 10.220.0.0/16  10.255.0.50  0  100  0 i\n' +
          'EDGE-BGP-1# show ip bgp neighbors 203.0.113.2 advertised-routes | include 10.220.0.0\n' +
          '*>i 10.220.0.0/16    10.255.0.50            0    100      0 i'
      }
    }),

    // 81. RPKI ROV Invalid drop due to partner mis-issued ROA /23 maxLength
    makeScenario({
      id: 'rt-sim-bgp-rpki-invalid-drop',
      title: 'Legitimate Partner /24 Prefixes Dropped by RPKI ROV Invalid Due to ROA maxLength /23',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / RPKI ROV',
      stage1: {
        ticketSummary:
          'Immediately after enabling RPKI Route Origin Validation (`deny rpki invalid`) on internet border `BORDER-1`, EDI traffic to trusted partner `AS 64590` (`198.51.100.0/24` and `198.51.101.0/24`) stopped completely, and both `/24`s vanished from `show ip bgp`.',
        reportedTopology:
          '`BORDER-1` (`C8500-12X`, `AS 65100`) peers eBGP with `ISP-A` (with `soft-reconfiguration inbound` enabled) and connects via `RPKI-RTR` TCP/3323 to local validator `Routinator` (`10.255.99.10`). Partner `AS 64590` advertises `198.51.100.0/24` and `198.51.101.0/24`.',
        initialConstraints:
          'Restore partner connectivity quickly while preserving global RPKI `invalid` hijack protection across the rest of the BGP table.'
      },
      stage2Probes: [
        {
          id: 'rt81-probe-rpki-table',
          label: 'Inspect RPKI ROA table, validation state, and received-only routes for `198.51.100.0/24`',
          command:
            'show bgp ipv4 unicast rpki table | include 198.51.100|64590\nshow bgp ipv4 unicast neighbors 203.0.113.1 received-routes | include 198.51.100\nshow bgp ipv4 unicast 198.51.100.0/24',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BORDER-1# show bgp ipv4 unicast rpki table | include 198.51.100\n' +
            '198.51.100.0/23-23    64590    10.255.99.10/3323  ! MaxLength is /23, NOT /24!\n\n' +
            'BORDER-1# show bgp ipv4 unicast neighbors 203.0.113.1 received-routes | include 198.51.100\n' +
            '*   198.51.100.0/24   203.0.113.1   0   174 64590 i  ! Received pre-policy, RPKI State: Invalid!\n' +
            '*   198.51.101.0/24   203.0.113.1   0   174 64590 i  ! Denied by RM-ISP-IN seq 10 (match rpki invalid)!',
          analysis:
            'High-signal hit: Partner `AS 64590` published an RPKI ROA for `198.51.100.0/23` with `maxLength /23` instead of `/24`. Under RFC 6811, more-specific `/24` announcements covered by a `/23-23` ROA evaluate as **`RPKI Invalid`** (length violation), causing inbound `route-map RM-ISP-IN` to silently drop them!'
        },
        {
          id: 'rt81-probe-rpki-policy',
          label: 'Inspect `BORDER-1` RPKI RTR server status and inbound `route-map RM-ISP-IN`',
          command:
            'show bgp ipv4 unicast rpki servers\nshow route-map RM-ISP-IN',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BORDER-1# show bgp ipv4 unicast rpki servers\n' +
            '10.255.99.10:3323  Session UP, 492,110 IPv4 ROAs loaded\n' +
            'route-map RM-ISP-IN, deny, sequence 10 -> Match clauses: rpki invalid\n' +
            'route-map RM-ISP-IN, permit, sequence 20 -> Match clauses: rpki valid / not-found',
          analysis:
            'High-signal confirmation: The local RPKI validator (`Routinator`) is healthy (`492,110` ROAs); the drop is 100% caused by partner `AS 64590`’s misconfigured ROA `maxLength /23`.'
        },
        {
          id: 'rt81-probe-aspath-acl',
          label: 'Check eBGP AS-path filter and Bogon prefix-list on `BORDER-1`',
          command: 'show ip as-path-access-list\nshow ip prefix-list PL-BOGON',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '198.51.100.0/24 is not matched by bogon filters; prefixes sit cleanly in pre-policy received-routes.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Pre-policy `received-routes` already proves ISP-A sent the prefixes and RPKI ROV `seq 10` dropped them.'
        },
        {
          id: 'rt81-probe-isp-bfd',
          label: 'Check eBGP neighbor uptime and flap history with `ISP-A`',
          command: 'show ip bgp summary',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '203.0.113.1 Established 42d18h, ~950,000 prefixes active.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Only RPKI-invalid partner `/24`s dropped right after deploying `RM-ISP-IN`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt81-hyp-1',
          label: 'Partner `AS 64590` issued an RPKI ROA for `198.51.100.0/23` with `maxLength /23` instead of `/24`, causing IOS-XE RPKI ROV to classify their legitimate `/24` announcements as `Invalid` and drop them in `RM-ISP-IN seq 10`.',
          isCorrect: true,
          feedback:
            'Verified by `show bgp ipv4 unicast rpki table` (`198.51.100.0/23-23`) and `received-routes` showing both `/24`s dropped at `RM-ISP-IN seq 10`.'
        },
        {
          id: 'rt81-hyp-2',
          label: '`Routinator` lost TCP/3323 connectivity and defaulted to `Invalid` for all routes.',
          isCorrect: false,
          feedback:
            'Disproved: `10.255.99.10:3323` is `UP` (`492,110` ROAs), and an unreachable RTR server leaves prefixes `NotFound` (`Unverified`)—never `Invalid`.'
        },
        {
          id: 'rt81-hyp-3',
          label: 'BGP `soft-reconfiguration inbound` strips valid RPKI origins on eBGP peers.',
          isCorrect: false,
          feedback:
            'Disproved: `soft-reconfiguration inbound` simply stores pre-policy paths so we can audit `received-routes`; RPKI ROV runs during inbound `route-map` evaluation.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt81-act-safe',
            label: 'Notify partner `AS 64590` NOC immediately to update their RIR ROA to `maxLength /24` (takes ~15–30 min globally), and if CAB/Security approves emergency restoration during propagation, insert a strictly scoped temporary `permit` clause (`seq 5`) matching ONLY `198.51.100.0/24` + `198.51.101.0/24` from origin `AS 64590$` ahead of `deny rpki invalid` (`seq 10`), removing `seq 5` once `RPKI Valid` is confirmed.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores critical partner EDI immediately with strict `(prefix + origin AS)` blast-radius isolation while preserving RPKI `invalid` protection for the rest of the internet until partner fixes their ROA.'
          },
          {
            id: 'rt81-act-disable-rpki',
            label: 'Delete `seq 10 deny match rpki invalid` from `RM-ISP-IN` globally so all RPKI-invalid routes are accepted.',
            isSafe: false,
            feedback:
              'Unacceptable security regression: opens the entire enterprise border to BGP origin hijacks and fat-fingered route leaks.'
          },
          {
            id: 'rt81-act-static-roa',
            label: 'Configure an unverified permanent static `ip route 198.51.100.0 255.255.255.0 203.0.113.1` bypassing BGP.',
            isSafe: false,
            feedback:
              'Bypasses BGP failover/withdrawal: if `ISP-A` loses reachability to `AS 64590`, `BORDER-1` permanently blackholes partner traffic instead of failing over to `ISP-B`.'
          }
        ],
        preconditions: [
          'Verify out-of-band with partner `AS 64590` NOC that `198.51.100.0/24` and `198.51.101.0/24` are legitimately originated by `AS 64590` and match the `/23` ROA ASN before adding any temporary bypass.',
          'Create a tracking ticket with SLA expiry to remove `seq 5` as soon as `show bgp ipv4 unicast rpki table` displays `/23-24` or `/24-24`.'
        ],
        riskWarning:
          'Never globally disable RPKI `deny invalid` over a single mis-issued partner ROA, and never add a temporary bypass without pinning BOTH the exact prefixes (`ip prefix-list`) AND exact origin ASN (`as-path access-list _64590$`)—otherwise an unrelated hijack could slip past `seq 5`!',
        fixCommands:
          '! Temporary CAB-approved exception on BORDER-1 while AS 64590 updates RIR ROA maxLength to /24:\n' +
          'configure terminal\n' +
          ' ip prefix-list PL-TEMP-PARTNER-RPKI seq 5 permit 198.51.100.0/24\n' +
          ' ip prefix-list PL-TEMP-PARTNER-RPKI seq 10 permit 198.51.101.0/24\n' +
          ' ip as-path access-list 90 permit _64590$\n' +
          ' route-map RM-ISP-IN permit 5\n' +
          '  match ip address prefix-list PL-TEMP-PARTNER-RPKI\n' +
          '  match as-path 90\n' +
          'end\n' +
          'clear ip bgp 203.0.113.1 soft in\n' +
          'show bgp ipv4 unicast 198.51.100.0/24',
        rollbackCommands:
          '! Mandatory cleanup once partner ROA /24 propagates (or if CAB revokes temporary exception):\n' +
          'configure terminal\n' +
          ' no route-map RM-ISP-IN permit 5\n' +
          ' no ip prefix-list PL-TEMP-PARTNER-RPKI\n' +
          ' no ip as-path access-list 90\n' +
          'end\n' +
          'clear ip bgp 203.0.113.1 soft in',
        verificationOutput:
          '# (Simulated evidence)\n' +
          '! After partner ROA fix & cleanup\n' +
          'BORDER-1# show bgp ipv4 unicast rpki table | include 198.51.100\n' +
          '198.51.100.0/23-24    64590    10.255.99.10/3323\n' +
          'BORDER-1# show bgp ipv4 unicast 198.51.100.0/24 | include RPKI|best\n' +
          '  174 64590 -> RPKI validation state: valid | best #1'
      }
    }),

    // 82. EIGRP Stuck-in-Active (SIA) cascading neighbor resets across non-stub spokes
    makeScenario({
      id: 'rt-sim-eigrp-sia-remote-spoke',
      title: 'EIGRP Stuck-in-Active (SIA) Neighbor Resets Across Non-Stub Remote Plant Spokes',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 EIGRP Named Mode / SIA',
      stage1: {
        ticketSummary:
          'Every time a cellular/VSAT link to remote plant `SPOKE-09` experiences brownout (`35%` packet loss), `WAN-HUB` drops not only `SPOKE-09` after ~3 minutes with `DUAL-5-NBRCHANGE: Peer stuck in active`, but repeatedly recomputes routes and stalls convergence across all 25 manufacturing sites.',
        reportedTopology:
          '`WAN-HUB` (`C8300`, EIGRP Named Mode `CORP-WAN AS 100`) connects to 25 remote manufacturing plants (`SPOKE-01..25`) over MPLS/DMVPN tunnels; none of the remote spokes are configured as `eigrp stub`, and `WAN-HUB` advertises full specific campus/DC prefixes without summarization.',
        initialConstraints:
          'Eliminate SIA cascading resets cleanly without suppressing genuine link-loss detection at the WAN hub.'
      },
      stage2Probes: [
        {
          id: 'rt82-probe-eigrp-active',
          label: 'Inspect EIGRP `Active` topology entries, SIA logs, and `stub` status of spoke peers on `WAN-HUB`',
          command:
            'show eigrp address-family ipv4 topology active\nshow eigrp address-family ipv4 neighbors detail | include Peer|Stub\nshow logging | include SIA|NBRCHANGE',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'WAN-HUB# show eigrp address-family ipv4 topology active\n' +
            'P 10.88.42.0/24, 0 successors, FD is Inaccessible, Q, 1 replies, active 00:01:38\n' +
            '    Remaining replies: via 10.200.0.9, r, Tunnel100 (SPOKE-09)\n\n' +
            'WAN-HUB# show eigrp address-family ipv4 neighbors detail | include Stub\n' +
            '! 0 of 25 spoke peers advertise Stub flag — HUB floods QUERY to ALL 25 plants!\n' +
            '14:22:18 UTC: %DUAL-3-SIA: Route 10.88.42.0/24 stuck-in-active state in IP-EIGRP(0) 100. Cleaning up\n' +
            '14:22:18 UTC: %DUAL-5-NBRCHANGE: EIGRP-IPv4 100: Neighbor 10.200.0.9 (Tunnel100) is down: stuck in active',
          analysis:
            'High-signal hit: Because none of the 25 spokes run `eigrp stub` and `WAN-HUB` doesn’t summarize core subnets, every route flap forces `WAN-HUB` to send `QUERY` messages to all 25 spokes! When lossy `SPOKE-09` drops the `Reply` and `SIA-Reply` at `90s`, `WAN-HUB` declares SIA at `180s` and tears down the entire EIGRP adjacency—resetting every prefix learned from `SPOKE-09`!'
        },
        {
          id: 'rt82-probe-spoke-config',
          label: 'Inspect EIGRP Named Mode config and summary configuration on `WAN-HUB` and `SPOKE-09`',
          command: 'show running-config | section router eigrp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'SPOKE-09# show running-config | section router eigrp\n' +
            'router eigrp CORP-WAN\n' +
            ' address-family ipv4 unicast autonomous-system 100\n' +
            '  ! Missing `eigrp stub connected summary`!\n' +
            'WAN-HUB Tunnel100 -> Missing `summary-address` boundary filtering!',
          analysis:
            'High-signal confirmation: Spokes lack `eigrp stub connected summary` and `WAN-HUB` lacks `summary-address`, making Query domain size equal the entire global WAN.'
        },
        {
          id: 'rt82-probe-kvalues',
          label: 'Verify EIGRP metric K-values and AS number parity across spokes',
          command: 'show eigrp protocols | include K-value|Metric',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'K1=1, K2=0, K3=1, K4=0, K5=0, K6=0 (Matches across all 25 spokes; neighbors stay Up cleanly between flaps).',
          analysis:
            'Unhelpful probe (+6 min MTTR): K-value mismatch prevents neighbor formation altogether; SIA resets only happen after adjacencies are already `Up`.'
        },
        {
          id: 'rt82-probe-cpu-hub',
          label: 'Check `WAN-HUB` CPU utilization during `SIA` events',
          command: 'show processes cpu sorted 5sec | head -n 10',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CPU 12% (not CPU-starved; waiting purely on missing SIA-Reply over lossy Tunnel100).',
          analysis:
            'Unhelpful probe (+7 min MTTR): The hub isn’t CPU-bound; it’s waiting for an unanswered `QUERY`/`SIA-Query` across a non-stub lossy spoke.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt82-hyp-1',
          label: 'Remote plants omit `eigrp stub` (and `WAN-HUB` lacks `summary-address`), causing `WAN-HUB` to flood DUAL `QUERY` packets to all 25 spokes; lossy `SPOKE-09` drops replies past the `90s`/`180s` SIA boundary and triggers cascading neighbor resets.',
          isCorrect: true,
          feedback:
            'Verified by `show eigrp ... topology active` (`Remaining replies: via 10.200.0.9`) and `neighbors detail` showing zero `Stub` peers.'
        },
        {
          id: 'rt82-hyp-2',
          label: 'EIGRP Named Mode `wide-metrics` is incompatible with `SIA-Query` / `SIA-Reply` packets.',
          isCorrect: false,
          feedback:
            'Disproved: IOS-XE Named Mode fully supports `SIA-Query`/`SIA-Reply`; `SPOKE-09` failed to answer because it shouldn’t have been queried as a transit router in the first place!'
        },
        {
          id: 'rt82-hyp-3',
          label: 'Duplicate EIGRP Router-IDs on `SPOKE-09` and `WAN-HUB` caused SIA resets.',
          isCorrect: false,
          feedback:
            'Disproved: Duplicate Router-IDs do not trigger `DUAL-3-SIA` or stop normal adjacency formation in EIGRP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt82-act-safe',
            label: 'Configure `eigrp stub connected summary` on all 25 leaf/spoke routers (preventing `WAN-HUB` from ever querying spokes) AND add `summary-address` on `WAN-HUB` `af-interface Tunnel100` (limiting Query scope to local boundaries) after verifying no spoke provides transit between two core paths.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `eigrp stub connected summary` immediately stops `WAN-HUB` from sending `QUERY` / `SIA-Query` to spokes, permanently eliminating spoke-induced SIA neighbor resets.'
          },
          {
            id: 'rt82-act-disable-active',
            label: 'Configure `timers active-time disabled` on `WAN-HUB` so EIGRP never drops SIA peers.',
            isSafe: false,
            feedback:
              'Catastrophic blackhole risk: disabling the active timer lets `WAN-HUB` hold routes stuck in `Active` forever (`Inaccessible`) instead of recovering if an actual upstream router hangs!'
          },
          {
            id: 'rt82-act-stub-hub',
            label: 'Configure `eigrp stub` on `WAN-HUB` instead of the spokes.',
            isSafe: false,
            feedback:
              'Breaks inter-site routing: making the hub a stub stops `WAN-HUB` from advertising spoke-to-spoke and core routes to the remote plants!'
          }
        ],
        preconditions: [
          'Verify whether any spoke acts as a dual-homed transit router between two sites (if a spoke must advertise connected/summarized + leaked routes from a local L3 switch, check `eigrp stub connected summary` vs `redistributed` / `static` before applying `eigrp stub` so no plant subnets are suppressed!).',
          'Note that toggling `eigrp stub` briefly bounces the spoke’s EIGRP neighbor adjacency—roll out spoke-by-spoke or inside a brief maintenance window.'
        ],
        riskWarning:
          'Never configure `eigrp stub` without checking what routes the spoke originates (`connected`, `summary`, `static`, `redistributed`, or `receive-only`)—adding plain `eigrp stub` on a spoke that redistributes static OT routes drops those routes! And NEVER put `eigrp stub` on a transit hub.',
        fixCommands:
          '! 1. On each spoke router (SPOKE-01..25 — include static/redistributed if spoke originates them):\n' +
          'configure terminal\n' +
          ' router eigrp CORP-WAN\n' +
          '  address-family ipv4 unicast autonomous-system 100\n' +
          '   eigrp stub connected summary\n' +
          'end\n\n' +
          '! 2. On WAN-HUB (bound Query domain via hub summarization on tunnel interface):\n' +
          'configure terminal\n' +
          ' router eigrp CORP-WAN\n' +
          '  address-family ipv4 unicast autonomous-system 100\n' +
          '   af-interface Tunnel100\n' +
          '    summary-address 10.88.0.0 255.255.0.0\n' +
          'end',
        rollbackCommands:
          '! If a spoke had downstream L3 subnet routing suppressed by stub defaults, revert on that spoke:\n' +
          'configure terminal\n' +
          ' router eigrp CORP-WAN\n' +
          '  address-family ipv4 unicast autonomous-system 100\n' +
          '   no eigrp stub connected summary\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'WAN-HUB# show eigrp address-family ipv4 neighbors detail | include 10.200.0.9|Stub\n' +
          'IP-EIGRP(0) neighbors for AS(100): 10.200.0.9 (Tunnel100)\n' +
          '  Stub Peer Advertising (CONNECTED SUMMARY ) Routes\n' +
          '  Suppressing queries  ! Zero QUERY/SIA traffic ever sent to SPOKE-09!'
      }
    }),

    // 83. EIGRP variance 2 fails unequal-cost load balancing due to DUAL Feasibility Condition
    makeScenario({
      id: 'rt-sim-eigrp-variance-fc-fail',
      title: 'EIGRP variance 2 Fails Unequal-Cost Load Balancing Due to DUAL Feasibility Condition Violation',
      severity: 'P2 - High',
      vendorDomain: 'Cisco IOS-XE 17.12 EIGRP DUAL / Variance',
      stage1: {
        ticketSummary:
          'Branch `BRANCH-R1` has `variance 2` and `maximum-paths 4` configured in EIGRP Named Mode to share `10.90.0.0/16` across a `1G` MPLS tunnel (`Tu100`) and a `500M` IPsec tunnel (`Tu200`). Even though `Tu200`’s total metric is well within `2x` of `Tu100`, `show ip route 10.90.0.0` installs ONLY `Tu100`.',
        reportedTopology:
          '`BRANCH-R1` (`C8300`, EIGRP Named Mode `AS 100`) peers over `Tu100` (primary MPLS -> `HUB-1`) and `Tu200` (backup IPsec -> `HUB-2`) toward datacenter `10.90.0.0/16`.',
        initialConstraints:
          'Enable unequal-cost load balancing safely across `Tu100` and `Tu200` without risking a DUAL routing loop or breaking `Tu200` QoS bandwidth policies.'
      },
      stage2Probes: [
        {
          id: 'rt83-probe-topology-all',
          label: 'Inspect `all-links` EIGRP topology table (`FD` vs `RD`) and RIB for `10.90.0.0/16`',
          command:
            'show eigrp address-family ipv4 topology 10.90.0.0/16\nshow eigrp address-family ipv4 topology all-links | section 10.90.0.0\nshow ip route 10.90.0.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BRANCH-R1# show eigrp address-family ipv4 topology 10.90.0.0/16\n' +
            'P 10.90.0.0/16, 1 successors, FD is 1280000\n' +
            '    via 10.10.1.1 (1280000/256000), Tunnel100   ! Successor (FD = 1,280,000)\n\n' +
            'BRANCH-R1# show eigrp address-family ipv4 topology all-links | section 10.90.0.0\n' +
            'P 10.90.0.0/16, 1 successors, FD is 1280000\n' +
            '    via 10.10.1.1 (1280000/256000), Tunnel100\n' +
            '    via 10.20.1.1 (1920000/1350000), Tunnel200  ! FD=1,920,000 <= 2*FD, YET RD=1,350,000 >= 1,280,000!',
          analysis:
            'High-signal hit: `Tu200`’s total metric (`1,920,000`) IS within `variance 2` (`<= 2,560,000`), YET `HUB-2` reports `RD = 1,350,000`, which is `>=` the Successor’s `FD (1,280,000)`! Because `Tu200` violates DUAL’s loop-free **Feasibility Condition (`RD < FD`)**, it is NOT a Feasible Successor and `variance` refuses to install it!'
        },
        {
          id: 'rt83-probe-int-delay',
          label: 'Inspect EIGRP `variance`, `maximum-paths`, and `delay` settings on `HUB-2` / `Tu200`',
          command:
            'show running-config | section router eigrp\nshow interfaces Tunnel100 | include BW|DLY\nshow interfaces Tunnel200 | include BW|DLY',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BRANCH-R1# show running-config | section router eigrp -> variance 2 | maximum-paths 4\n' +
            'HUB-2 upstream link to DC (`Te0/0/2`) has elevated `delay 5000` (50 ms) left from a migration, inflating HUB-2 RD to 1,350,000!',
          analysis:
            'High-signal confirmation: Inflated `delay 5000` behind `HUB-2` pushed `HUB-2`’s advertised `RD` (`1,350,000`) above `BRANCH-R1`’s `FD` (`1,280,000`), disqualifying `Tu200` as a Feasible Successor.'
        },
        {
          id: 'rt83-probe-cef-share',
          label: 'Inspect CEF load-sharing traffic-share counters on `BRANCH-R1`',
          command: 'show ip cef 10.90.0.0 detail',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '10.90.0.0/16 -> single nexthop 10.10.1.1 Tunnel100 (CEF only programs paths installed in RIB).',
          analysis:
            'Unhelpful probe (+6 min MTTR): CEF simply reflects the single RIB path because EIGRP didn’t promote `Tu200`.'
        },
        {
          id: 'rt83-probe-ipsec-sa',
          label: 'Check IPsec Phase 2 SA and BFD status on `Tunnel200`',
          command: 'show crypto ipsec sa | include pkts|Tunnel200',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Tunnel200 IPsec SA active; EIGRP hello packets flowing normally.',
          analysis:
            'Unhelpful probe (+7 min MTTR): `Tu200` data/control plane is up—the path only fails DUAL’s `RD < FD` math.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt83-hyp-1',
          label: 'Although `Tu200`’s total metric (`1,920,000`) is within `variance 2` (`<= 2,560,000`), its `Reported Distance` (`RD 1,350,000`) is `>=` the Successor’s `FD` (`1,280,000`), violating DUAL’s Feasibility Condition (`RD < FD`) so `Tu200` cannot become a Feasible Successor.',
          isCorrect: true,
          feedback:
            'Verified by `show eigrp ... topology all-links`: `Tu200` appears only in `all-links` (`1920000/1350000`) and fails `1350000 < 1280000`.'
        },
        {
          id: 'rt83-hyp-2',
          label: 'EIGRP `variance` only balances paths whose metric is strictly lower than `1.5x` FD (`variance 2` is invalid in Named Mode).',
          isCorrect: false,
          feedback:
            'Disproved: `variance 2` works identically in Named Mode (`FD_cand <= 2 * FD_best`) whenever the candidate first passes `RD < FD`.'
        },
        {
          id: 'rt83-hyp-3',
          label: '`maximum-paths 4` prevents unequal-cost load balancing.',
          isCorrect: false,
          feedback:
            'Disproved: `maximum-paths` must be `>= 2` alongside `variance` to install multiple paths into the RIB.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt83-act-safe',
            label: 'Remove the stale inflated `delay 5000` on `HUB-2`’s DC uplink (or adjust `HUB-2` upstream/path `delay` cleanly so `HUB-2`’s `RD` drops strictly below `1,280,000`, e.g. `RD = 400,000`, while `Tu200` `FD` remains `<= 2 * 1,280,000`), then verify `Tu200` appears as a Feasible Successor and installs into `show ip route 10.90.0.0`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: fixing the inflated upstream `delay` drops `RD` strictly below `1,280,000`, restoring DUAL loop-freedom (`RD < FD`) so `variance 2` safely installs `Tu200` with proportional `traffic-share`.'
          },
          {
            id: 'rt83-act-raise-variance',
            label: 'Raise `variance 2` to `variance 10` on `BRANCH-R1` without touching `delay`.',
            isSafe: false,
            feedback:
              'Completely ineffective: `variance 10` (or `128`) STILL NEVER installs a route that fails the Feasibility Condition (`RD < FD`)!'
          },
          {
            id: 'rt83-act-bw-hack',
            label: 'Set `bandwidth 10000000` (10G) on the `500M` `Tunnel200` interface to artificially shrink `FD`.',
            isSafe: false,
            feedback:
              'Breaks QoS and fails FC: altering `bandwidth` distorts `percent`-based QoS shapers/CBWFQ AND does not lower `HUB-2`’s `Reported Distance` (`RD`), which is determined upstream of `Tu200`!'
          }
        ],
        preconditions: [
          'Verify `HUB-2` `Te0/0/2` `delay` change doesn’t alter unintended primary routing at other branches sharing `HUB-2` (use `show eigrp ... topology` before/after).',
          'Confirm `traffic-share balanced` (default) is active under EIGRP `topology base` so `Tu100`/`Tu200` share traffic proportionally to metric.'
        ],
        riskWarning:
          'Never guess `variance` multipliers without inspecting `all-links` for `RD < FD`! Raising `variance` cannot bypass DUAL’s Feasibility Condition—and tweaking `bandwidth` on live WAN tunnels breaks MQC QoS bandwidth percentages.',
        fixCommands:
          '! On HUB-2 (restore accurate DC link delay so HUB-2 RD < BRANCH-R1 FD 1,280,000):\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet0/0/2\n' +
          '  no delay 5000\n' +
          'end\n' +
          '! Verify on BRANCH-R1:\n' +
          'show eigrp address-family ipv4 topology 10.90.0.0/16\n' +
          'show ip route 10.90.0.0',
        rollbackCommands:
          '! Restore previous delay on HUB-2 if unequal-cost sharing saturates backup IPsec tunnel:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet0/0/2\n' +
          '  delay 5000\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'BRANCH-R1# show eigrp address-family ipv4 topology 10.90.0.0/16\n' +
          'P 10.90.0.0/16, 1 successors, FD is 1280000\n' +
          '    via 10.10.1.1 (1280000/256000), Tunnel100\n' +
          '    via 10.20.1.1 (1600000/400000), Tunnel200  ! RD 400k < FD 1.28M (Feasible Successor!)\n' +
          'BRANCH-R1# show ip route 10.90.0.0\n' +
          'D     10.90.0.0/16 [90/1280000] via 10.10.1.1, 00:00:11, Tunnel100\n' +
          '                   [90/1600000] via 10.20.1.1, 00:00:11, Tunnel200'
      }
    }),

    // 84. IS-IS adjacency drops on 1500B trunk (MTU padding) + rebooted router traps transit via static set-overload-bit
    makeScenario({
      id: 'rt-sim-isis-overload-mtu-padding',
      title: 'IS-IS Adjacency Stalled by IIH Hello MTU Padding & Core Transit Stranded by Static Overload Bit',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 IS-IS / MTU & Overload',
      stage1: {
        ticketSummary:
          'After core maintenance, two critical IS-IS faults surfaced: (1) the new `CORE-1 <-> CORE-2` Level-2 trunk hangs permanently in `INIT` state, and (2) `CORE-3` came back online after a reload, yet IS-IS routes all transit around `CORE-3` via slow backup paths and strands downstream single-homed routers behind `CORE-3`.',
        reportedTopology:
          '`CORE-1` (`Te0/0/1`, `mtu 1500`) <--1500B Carrier L2 Trunk--> `CORE-2` (`Te0/0/1`, `mtu 9000` / `clns mtu 8997`), plus `CORE-3` (`ASR1002-HX`) running IS-IS Level-2 across the core ring.',
        initialConstraints:
          'Bring `CORE-1 <-> CORE-2` to `UP` with honest L2/CLNS MTU parity and restore `CORE-3` transit forwarding without stripping graceful startup protection on future reboots.'
      },
      stage2Probes: [
        {
          id: 'rt84-probe-isis-adj',
          label: 'Inspect IS-IS adjacency state, `clns mtu`, and IIH debug/interface MTU on `CORE-1` & `CORE-2`',
          command:
            'show isis neighbors\nshow clns interface TenGigabitEthernet0/0/1 | include MTU|CLNS\nshow interfaces TenGigabitEthernet0/0/1 | include MTU',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-1# show isis neighbors\n' +
            'System Id  Type Interface   IP Address      State Holdtime Circuit Id\n' +
            'CORE-2     L2   Te0/0/1     10.0.12.2       INIT  26       00  ! Stuck in INIT!\n\n' +
            'CORE-1# show clns interface Te0/0/1 | include MTU\n' +
            '  CLNS MTU: 1497 (IP MTU 1500)\n' +
            'CORE-2# show clns interface Te0/0/1 | include MTU\n' +
            '  CLNS MTU: 8997 (IP MTU 9000)  ! Padded 8997B IIH Hellos dropped by 1500B carrier trunk!',
          analysis:
            'High-signal hit #1: By default IS-IS pads Level-2 IIH Hello frames up to full interface `CLNS MTU` (`8997B` on `CORE-2`, `1497B` on `CORE-1`). The `1500B` carrier L2 trunk silently drops `CORE-2`’s `8997B` padded Hellos, leaving `CORE-1 <-> CORE-2` stuck in `INIT`!'
        },
        {
          id: 'rt84-probe-isis-olbit',
          label: 'Inspect `CORE-3` LSP flags (`OL` Overload bit) and `router isis` startup configuration',
          command:
            'show isis database CORE-3.00-00 detail\nshow running-config | section router isis | include overload',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-1# show isis database CORE-3.00-00 detail | include Att|Overload\n' +
            '  LSPID: CORE-3.00-00  Att/P/OL: 0/0/1  ! OL=1 (Overload Bit Permanently Set!)\n\n' +
            'CORE-3# show running-config | section router isis | include overload\n' +
            '  set-overload-bit  ! Unconditional permanent OL bit (no on-startup clause)!',
          analysis:
            'High-signal hit #2: Someone configured static unconditional `set-overload-bit` on `CORE-3` before rebooting (instead of `on-startup wait-for-bgp`), permanently setting `OL=1` in `CORE-3`’s LSP so SPF refuses to route any transit traffic through `CORE-3`!'
        },
        {
          id: 'rt84-probe-isis-net',
          label: 'Verify IS-IS NET System-ID uniqueness and `is-type` Level-2 compatibility',
          command: 'show clns protocol | include System|Level|Area',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Area 49.0001 matches across CORE-1, CORE-2, CORE-3; unique System-IDs, all Level-2-only.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Area IDs and levels match (`INIT` already proved `CORE-1` received `CORE-2`’s non-padded or initial frame? Actually `CORE-2` saw `CORE-1`’s 1497B Hello while `CORE-1` never saw `CORE-2`’s 8997B padded Hello!).'
        },
        {
          id: 'rt84-probe-bgp-core3',
          label: 'Check BGP neighbor session counts on `CORE-3`',
          command: 'show ip bgp summary',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BGP peers Established cleanly; BGP traffic simply routes around CORE-3 due to IS-IS OL=1.',
          analysis:
            'Unhelpful probe (+7 min MTTR): BGP is healthy; IS-IS `OL=1` is forcing SPF around `CORE-3`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt84-hyp-1',
          label: '`CORE-2` pads IS-IS IIH Hellos to `8997B` (`mtu 9000`) which drops across the `1500B` trunk leaving `CORE-1 <-> CORE-2` stuck in `INIT`, while `CORE-3` advertises a permanent `OL=1` bit due to static `set-overload-bit` lacking `on-startup`.',
          isCorrect: true,
          feedback:
            'Verified by `show clns interface` (`8997` vs `1497` MTU mismatch) and `show isis database CORE-3.00-00 detail` (`Att/P/OL: 0/0/1` + static `set-overload-bit`).'
        },
        {
          id: 'rt84-hyp-2',
          label: '`CORE-1` and `CORE-2` have mismatched IS-IS Area Addresses (`49.0001` vs `49.0002`), dropping Level-2 adjacencies.',
          isCorrect: false,
          feedback:
            'Disproved: Level-2 IS-IS adjacencies do NOT require matching Area IDs, and `show clns protocol` confirms `49.0001` matches everywhere.'
        },
        {
          id: 'rt84-hyp-3',
          label: '`CORE-3` ran out of TCAM memory and automatically triggered IS-IS `OL=1` overload protection.',
          isCorrect: false,
          feedback:
            'Disproved: `show running-config` on `CORE-3` explicitly contains static `set-overload-bit`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt84-act-safe',
            label: 'Align `CORE-2` `TenGigabitEthernet0/0/1` `mtu 1500` (`clns mtu 1497`) to match `CORE-1` and the `1500B` carrier trunk so Hello padding passes natively (`no isis hello-padding` only if temporary sub-1500 QinQ diagnostics require it while L2 MTU is corrected), AND replace static `set-overload-bit` on `CORE-3` with `set-overload-bit on-startup wait-for-bgp` (clearing `OL=1` immediately).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores honest `1500B`/`1497B` IS-IS adjacency cleanly without hiding jumbo mismatches, clears `CORE-3`’s permanent `OL=1` immediately, and preserves BGP-aware overload protection on future reloads.'
          },
          {
            id: 'rt84-act-no-pad-only',
            label: 'Keep `mtu 9000` on `CORE-2`, add `no isis hello-padding` permanently, and leave `set-overload-bit` active on `CORE-3`.',
            isSafe: false,
            feedback:
              'Leaves both issues broken: `no isis hello-padding` lets `CORE-2` bring up IS-IS while dropping `>1500B` LSPs/data packets across the `1500B` trunk, and `CORE-3` stays bypassed forever!'
          },
          {
            id: 'rt84-act-rm-ol-completely',
            label: 'Disable `set-overload-bit` completely with zero `on-startup` rule and raise `CORE-1` to `mtu 9000` over the `1500B` trunk.',
            isSafe: false,
            feedback:
              'Causes dual outages: `1500B` trunk still drops `9000B` padded Hellos from BOTH ends, and removing `on-startup` causes BGP blackholes during future `CORE-3` reboots.'
          }
        ],
        preconditions: [
          'Confirm via `ping ... size 1500 df-bit` / `1501` that `CORE-1 <-> CORE-2` L2 path carries `1500B` IP (`1497B` CLNS) cleanly before setting `mtu 1500`.',
          'Confirm `CORE-3` BGP peers are already `Established` and converged (`show ip bgp summary`) before removing static `set-overload-bit`.'
        ],
        riskWarning:
          'Never use `no isis hello-padding` as a permanent substitute for matching L2/CLNS MTU—IS-IS pads Hellos specifically to catch MTU blackholes before large LSPs fail! Likewise, always pair `set-overload-bit` with `on-startup <sec|wait-for-bgp>` so maintenance drain flags cannot linger after reload.',
        fixCommands:
          '! 1. On CORE-2 (align Te0/0/1 MTU with 1500B carrier trunk & CORE-1):\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet0/0/1\n' +
          '  mtu 1500\n' +
          '  clns mtu 1497\n' +
          'end\n\n' +
          '! 2. On CORE-3 (replace permanent overload bit with BGP-synced on-startup):\n' +
          'configure terminal\n' +
          ' router isis CORE\n' +
          '  no set-overload-bit\n' +
          '  set-overload-bit on-startup wait-for-bgp\n' +
          'end',
        rollbackCommands:
          '! If CORE-3 BGP experiences instability requiring temporary traffic drain away from CORE-3:\n' +
          'configure terminal\n' +
          ' router isis CORE\n' +
          '  set-overload-bit\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CORE-1# show isis neighbors\n' +
          'System Id  Type Interface   IP Address      State Holdtime Circuit Id\n' +
          'CORE-2     L2   Te0/0/1     10.0.12.2       UP    28       00\n' +
          'CORE-1# show isis database CORE-3.00-00 detail | include Att\n' +
          '  LSPID: CORE-3.00-00  Att/P/OL: 0/0/0  ! OL cleared, transit restored!'
      }
    }),

    // 85. Two-way mutual EIGRP (170) <-> OSPF (110) redistribution loop across dual ASBRs
    makeScenario({
      id: 'rt-sim-redist-eigrp-ospf-tag-loop',
      title: 'Two-Way EIGRP (170) <-> OSPF (110) Mutual Redistribution Routing Loop Across Dual ASBRs',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 Mutual Redistribution',
      stage1: {
        ticketSummary:
          'After enabling backup redistribution on a second border switch (`ASBR-2`) between `OSPF 1` and `EIGRP 100`, traffic bound for legacy branch subnet `10.77.0.0/16` (`D EX 170` in EIGRP) fails with `TTL expired in transit` while traceroutes bounce endlessly between `ASBR-1` and `ASBR-2`.',
        reportedTopology:
          '`ASBR-1` and `ASBR-2` (`C9500-48Y4C`) both sit between `OSPF Area 0` (`CORE`) and `EIGRP 100` (`BRANCH-GW` injecting external `10.77.0.0/16` via `D EX`, AD `170`). Both ASBRs mutually redistribute `OSPF <-> EIGRP` with NO `route-map` tags.',
        initialConstraints:
          'Eliminate the `ASBR-1 <-> ASBR-2` routing loop permanently while maintaining active-active/redundant failover across BOTH ASBRs.'
      },
      stage2Probes: [
        {
          id: 'rt85-probe-rib-ad',
          label: 'Compare `show ip route 10.77.0.0`, `EIGRP topology`, and `OSPF Type-5 LSA` on `ASBR-1` & `ASBR-2`',
          command:
            'show ip route 10.77.0.0\nshow ip ospf database external 10.77.0.0\ntraceroute 10.77.0.1',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ASBR-1# show ip route 10.77.0.0\n' +
            'O E2  10.77.0.0/16 [110/20] via 10.0.0.2 (ASBR-2), Te1/0/1  ! AD 110 OSPF beat AD 170 EIGRP EX!\n' +
            'ASBR-2# show ip route 10.77.0.0\n' +
            'O E2  10.77.0.0/16 [110/20] via 10.0.0.1 (ASBR-1), Te1/0/1  ! Feedback loop!\n' +
            'CORE# traceroute 10.77.0.1\n' +
            ' 1 10.0.0.1 (ASBR-1) -> 2 10.0.0.2 (ASBR-2) -> 3 10.0.0.1 (ASBR-1) * * * TTL expired!',
          analysis:
            'High-signal hit: Classic AD-inversion feedback loop! `10.77.0.0/16` enters `EIGRP 100` as `D EX` (`AD 170`). `ASBR-1` redistributed it into `OSPF` as `O E2` (`AD 110`). Because **`OSPF AD 110 < EIGRP External AD 170`**, `ASBR-2` preferred the `OSPF` copy via `ASBR-1` over the real `EIGRP` path—and fed it BACK into `EIGRP`, eventually looping `ASBR-1 <-> ASBR-2`!'
        },
        {
          id: 'rt85-probe-redist-cfg',
          label: 'Inspect `redistribute` clauses and `route-map` tags on `ASBR-1` and `ASBR-2`',
          command: 'show running-config | section router ospf|router eigrp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ASBR-1 & ASBR-2:\n' +
            'router ospf 1 -> redistribute eigrp 100 subnets  ! Zero route-map / tag!\n' +
            'router eigrp 100 -> redistribute ospf 1 metric 100000 10 255 1 1500  ! Zero route-map / tag!',
          analysis:
            'High-signal confirmation: Untapped mutual redistribution across dual ASBRs guarantees AD-inversion loops for every `EIGRP External (170)` prefix.'
        },
        {
          id: 'rt85-probe-stp-loop',
          label: 'Check Spanning Tree topology changes on VLANs between `ASBR-1` and `ASBR-2`',
          command: 'show spanning-tree summary',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'STP stable, 0 TCNs in last 6 hours; L3 traceroute explicitly loops between L3 router IPs.',
          analysis:
            'Unhelpful probe (+6 min MTTR): The TTL expiration (`traceroute`) proves an L3 routing loop, not an L2 STP storm.'
        },
        {
          id: 'rt85-probe-eigrp-sia',
          label: 'Check EIGRP SIA counters on `ASBR-1`',
          command: 'show ip eigrp topology active',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No SIA routes; routes are actively flapping/looping between RIB tables.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Routes remain active while bouncing back and forth across `OSPF <-> EIGRP`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt85-hyp-1',
          label: 'Because `OSPF External AD 110 < EIGRP External AD 170` and neither ASBR applies `route-map` tag filtering, redistributed `EIGRP EX` prefixes (`10.77.0.0/16`) get learned via OSPF on the peer ASBR, override native `EIGRP EX` in the RIB, and re-inject back into EIGRP in a persistent `ASBR-1 <-> ASBR-2` loop.',
          isCorrect: true,
          feedback:
            'Verified by `show ip route` (`O E2 [110/20]` pointing across peer ASBR), `traceroute` bouncing `ASBR-1 <-> ASBR-2`, and untagged `redistribute` commands.'
        },
        {
          id: 'rt85-hyp-2',
          label: '`ASBR-2` used `OSPF E1` instead of `E2`, forcing higher metric preference than `ASBR-1`.',
          isCorrect: false,
          feedback:
            'Disproved: `show ip route` explicitly displays `O E2 [110/20]`, and `AD` (`110` vs `170`) decides before metric is even compared.'
        },
        {
          id: 'rt85-hyp-3',
          label: 'EIGRP’s `split-horizon` failed between `ASBR-1` and `ASBR-2`.',
          isCorrect: false,
          feedback:
            'Disproved: Split-horizon operates within one EIGRP domain per interface; it cannot prevent a separate OSPF process from feeding an AD-110 route back into EIGRP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt85-act-safe',
            label: 'Deploy symmetric `route-map` tag filters on BOTH `ASBR-1` and `ASBR-2`: tag routes entering OSPF from EIGRP (`set tag 170`, `deny tag 110`) and tag routes entering EIGRP from OSPF (`set tag 110`, `deny tag 170`), AND set `distance ospf external 171` (or `distance eigrp 90 105`) if `D EX` routes must always prefer the native EIGRP domain over redistributed OSPF.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: bidirectional tag guards immediately block feedback re-injection across both ASBRs, while raising OSPF external AD (or lowering EIGRP external AD below 110) guarantees `ASBR-1`/`ASBR-2` always prefer native EIGRP over cross-ASBR OSPF paths.'
          },
          {
            id: 'rt85-act-rm-asbr2',
            label: 'Delete all redistribution from `ASBR-2` permanently so only `ASBR-1` redistributes.',
            isSafe: false,
            feedback:
              'Eliminates redundancy: if `ASBR-1` fails or reloads, OSPF and EIGRP domains lose all mutual connectivity.'
          },
          {
            id: 'rt85-act-acl-static',
            label: 'Add `ip route 10.77.0.0 255.255.0.0 Null0` on `ASBR-2` to break the loop.',
            isSafe: false,
            feedback:
              'Creates a blackhole for `10.77.0.0/16` via `ASBR-2` and fails to stop loops on every other redistributed `D EX` prefix!'
          }
        ],
        preconditions: [
          'Apply the `route-map` definitions BEFORE attaching them to `redistribute` commands on both `ASBR-1` and `ASBR-2`.',
          'Check whether any downstream OSPF/EIGRP routes already use tags `110` or `170` to avoid tag collisions.'
        ],
        riskWarning:
          'Bidirectional tag filtering alone stops **re-redistribution**, yet on `D EX` routes (`AD 170`), `ASBR-2` can STILL prefer `ASBR-1`’s `O E2 (AD 110)` path over direct `EIGRP (AD 170)` (suboptimal routing across OSPF) unless you ALSO adjust `distance` (`distance ospf external 171` or `distance eigrp 90 105`) consistently on both ASBRs!',
        fixCommands:
          '! Apply IDENTICALLY on both ASBR-1 and ASBR-2:\n' +
          'configure terminal\n' +
          ' route-map RM-EIGRP-TO-OSPF deny 10\n' +
          '  match tag 110\n' +
          ' route-map RM-EIGRP-TO-OSPF permit 20\n' +
          '  set tag 170\n' +
          '!\n' +
          ' route-map RM-OSPF-TO-EIGRP deny 10\n' +
          '  match tag 170\n' +
          ' route-map RM-OSPF-TO-EIGRP permit 20\n' +
          '  set tag 110\n' +
          '!\n' +
          ' router ospf 1\n' +
          '  redistribute eigrp 100 subnets route-map RM-EIGRP-TO-OSPF\n' +
          '  distance ospf external 171\n' +
          ' router eigrp 100\n' +
          '  redistribute ospf 1 metric 100000 10 255 1 1500 route-map RM-OSPF-TO-EIGRP\n' +
          'end',
        rollbackCommands:
          '! Revert distance tuning if external OSPF paths to separate WAN ASBRs require default AD 110:\n' +
          'configure terminal\n' +
          ' router ospf 1\n' +
          '  no distance ospf external 171\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ASBR-1# show ip route 10.77.0.0\n' +
          'D EX  10.77.0.0/16 [170/307200] via 10.77.254.2, 00:00:08, TenGigabitEthernet1/0/5\n' +
          'ASBR-1# show ip ospf database external 10.77.0.0 | include Tag\n' +
          '  External Route Tag: 170\n' +
          'CORE# traceroute 10.77.0.1 -> reaches 10.77.0.1 in 2 hops (0 loops!)'
      }
    }),

    // 86. MPLS L3VPN PE-CE OSPF drops routes due to Down-Bit (DN) / domain-tag
    makeScenario({
      id: 'rt-sim-mpls-pe-ce-downbit-drop',
      title: 'MPLS L3VPN PE-CE OSPF Drops Valid Inter-Site Routes Due to Down-Bit (DN) Loop Guard',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 MPLS PE-CE OSPF',
      stage1: {
        ticketSummary:
          'At dual-homed `SITE-B`, VRF-Lite campus core switch `CE-SW2` receives remote `SITE-A` subnet `10.30.0.0/16` in its OSPF `VRF CORP` LSDB from `CE-SW1`, yet refuses to install `10.30.0.0/16` into `show ip route vrf CORP`—blackholing inter-site traffic via `CE-SW2`.',
        reportedTopology:
          '`SITE-A` (`10.30.0.0/16`) <--MP-BGP VPNv4--> `PE-1` (`ASR1002-HX`) --OSPF VRF CORP--> `CE-SW1` (`C9500` VRF-Lite) --Intra-site OSPF Area 0--> `CE-SW2` (`C9500` VRF-Lite, also connected to `PE-2`).',
        initialConstraints:
          'Allow `CE-SW2` to install `10.30.0.0/16` cleanly without disabling MPLS PE-to-PE loop prevention on provider routers `PE-1` and `PE-2`.'
      },
      stage2Probes: [
        {
          id: 'rt86-probe-dnbit',
          label: 'Inspect OSPF VRF `CORP` summary LSA `Options` (`DN` bit) and OSPF RIB on `CE-SW2`',
          command:
            'show ip ospf vrf CORP database summary 10.30.0.0\nshow ip route vrf CORP 10.30.0.0\nshow running-config | section router ospf',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CE-SW2# show ip ospf vrf CORP database summary 10.30.0.0\n' +
            '  LS Type: Summary Links(Network)\n' +
            '  Link State ID: 10.30.0.0 | Adv Router: 10.255.10.1 (PE-1)\n' +
            '  Options: (No TOS-capability, DC, Downward)  ! DN-bit (Downward) SET by PE-1!\n\n' +
            'CE-SW2# show ip route vrf CORP 10.30.0.0\n' +
            '% Subnet not in table  (Ignored: CE-SW2 lacks "capability vrf-lite" in VRF OSPF!)',
          analysis:
            'High-signal hit: When `PE-1` injects MP-BGP VPNv4 routes into PE-CE OSPF, RFC 4577 sets the **Downward (`DN`) bit** on Type-3 Summary LSAs (and `domain-tag` on Type-5/7) to prevent MPLS PE-to-PE loops. Because `CE-SW2` is configured with `router ospf 10 vrf CORP` WITHOUT **`capability vrf-lite`**, `CE-SW2` falsely believes IT is an MPLS PE and silently drops every LSA carrying `DN=1`!'
        },
        {
          id: 'rt86-probe-vrf-ospf',
          label: 'Check OSPF `VRF` process attributes (`Capability`, `Domain-ID`, `Sham-Link`) on `PE-1` and `CE-SW2`',
          command: 'show ip ospf 10 | include VRF|Domain|Capability|Sham',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'PE-1# show ip ospf 10 | include VRF|Domain\n' +
            '  Connected to MPLS VPN Superbackbone, VRF CORP, Domain ID type 0x0005 value 0.0.0.10\n' +
            'CE-SW2# show ip ospf 10 | include VRF|Capability\n' +
            '  VRF CORP (Process assumes MPLS Superbackbone PE role — capability vrf-lite NOT configured!)',
          analysis:
            'High-signal confirmation: `CE-SW2` isn’t connected to an MPLS VPN Superbackbone at all, yet without `capability vrf-lite` it executes PE-side `DN-bit` and `domain-tag` rejection!'
        },
        {
          id: 'rt86-probe-bgp-vpnv4',
          label: 'Verify MP-BGP VPNv4 route import on `PE-1` and `PE-2`',
          command: 'show bgp vpnv4 unicast vrf CORP 10.30.0.0/16',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'PE-1 & PE-2 both hold valid VPNv4 route 10.30.0.0/16 from SITE-A PE.',
          analysis:
            'Unhelpful probe (+6 min MTTR): MP-BGP delivery to `PE-1`/`PE-2` already succeeded—`PE-1` even translated it into OSPF Type-3 LSA inside `CE-SW2`’s LSDB.'
        },
        {
          id: 'rt86-probe-ldp-labels',
          label: 'Check MPLS LDP forwarding table on `PE-1`',
          command: 'show mpls forwarding-table 10.30.0.0',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'MPLS LSP labels intact across P/PE core.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Data plane across MPLS core is healthy; the route simply fails OSPF-to-RIB calculation on `CE-SW2`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt86-hyp-1',
          label: '`CE-SW2` runs `router ospf 10 vrf CORP` without `capability vrf-lite`, causing this non-PE campus switch to treat `PE-1`’s `DN-bit=1` Type-3 LSA (`10.30.0.0/16`) as a PE-to-PE MPLS loop and drop it from the VRF RIB.',
          isCorrect: true,
          feedback:
            'Verified by `show ip ospf vrf CORP database summary` (`Options: ... Downward`) and `show ip ospf 10` missing `capability vrf-lite` on `CE-SW2`.'
        },
        {
          id: 'rt86-hyp-2',
          label: '`PE-1` and `PE-2` have mismatched OSPF `Domain-ID` values, converting `10.30.0.0/16` into `Type-5` without a Forwarding Address.',
          isCorrect: false,
          feedback:
            'Disproved: `CE-SW2` explicitly shows `10.30.0.0` as a `Summary Links (Type-3)` LSA with `Downward` bit set.'
        },
        {
          id: 'rt86-hyp-3',
          label: 'OSPF Area 0 cannot run inside a VRF unless `bgp redist-internal` is configured on `PE-1`.',
          isCorrect: false,
          feedback:
            'Disproved: Area 0 runs natively inside `vrf CORP` on IOS-XE; the drop occurs strictly from missing `capability vrf-lite` on `CE-SW2`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt86-act-safe',
            label: 'Configure `capability vrf-lite` under `router ospf 10 vrf CORP` on non-PE VRF-Lite CE devices (`CE-SW1` and `CE-SW2`) so they ignore `DN-bit`/`domain-tag` checks while `PE-1` and `PE-2` keep MPLS loop prevention intact—and add an OSPF `sham-link` between `PE-1`/`PE-2` loopbacks if intra-site backdoor links prefer backdoor over MPLS.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `capability vrf-lite` tells `CE-SW1`/`CE-SW2` they are VRF-Lite CEs rather than MPLS PEs, immediately installing `10.30.0.0/16` while preserving PE-side `DN-bit` loop safety.'
          },
          {
            id: 'rt86-act-vrf-lite-on-pe',
            label: 'Configure `capability vrf-lite` on provider MPLS routers `PE-1` and `PE-2` instead.',
            isSafe: false,
            feedback:
              'Catastrophic MPLS routing loop risk: disabling `DN-bit`/`domain-tag` checks on real MPLS PEs lets `PE-2` re-inject `PE-1`’s VPNv4 routes back into MP-BGP across dual-homed sites!'
          },
          {
            id: 'rt86-act-rm-vrf',
            label: 'Move `CE-SW2` out of `VRF CORP` into the global routing table.',
            isSafe: false,
            feedback:
              'Breaks multi-tenant VRF isolation and drops `PE-2` VRF peering immediately.'
          }
        ],
        preconditions: [
          'Verify `CE-SW1` and `CE-SW2` are pure VRF-Lite CEs with ZERO MPLS MP-BGP VPNv4 sessions before adding `capability vrf-lite`.',
          'Note that adding `capability vrf-lite` resets the OSPF VRF process (`clear ip ospf` / neighbor bounce briefly) on `CE-SW2`—schedule or verify redundant `CE-SW1` forwarding during the ~5s adjacency bounce.'
        ],
        riskWarning:
          'NEVER configure `capability vrf-lite` on an actual MPLS L3VPN PE router running MP-BGP VPNv4! It belongs exclusively on non-MPLS VRF-Lite CE devices sitting downstream of MPLS PEs.',
        fixCommands:
          '! On VRF-Lite CE switches ONLY (CE-SW1 & CE-SW2 — NEVER on MPLS PE-1/PE-2):\n' +
          'configure terminal\n' +
          ' router ospf 10 vrf CORP\n' +
          '  capability vrf-lite\n' +
          'end\n' +
          '! Verify on CE-SW2:\n' +
          'show ip route vrf CORP 10.30.0.0',
        rollbackCommands:
          '! Revert ONLY if CE-SW2 is ever upgraded to participate directly in MP-BGP MPLS VPNv4:\n' +
          'configure terminal\n' +
          ' router ospf 10 vrf CORP\n' +
          '  no capability vrf-lite\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CE-SW2# show ip route vrf CORP 10.30.0.0\n' +
          'Routing Table: CORP\n' +
          'O IA  10.30.0.0/16 [110/21] via 10.255.10.2, 00:00:06, TenGigabitEthernet1/0/2'
      }
    }),

    // 87. VRF-Lite shared-services route leaking fails due to missing export/import RT & BGP origination
    makeScenario({
      id: 'rt-sim-vrf-lite-leak-rt-mismatch',
      title: 'VRF-Lite Shared-Services Route Leaking Fails Silently from Missing BGP Origination & Asymmetric RT',
      severity: 'P2 - High',
      vendorDomain: 'Cisco IOS-XE 17.12 VRF-Lite / MP-BGP Leak',
      stage1: {
        ticketSummary:
          'Workstations in `VRF FINANCE` (`10.10.20.0/24`) cannot reach central DNS/AD servers in `VRF SHARED-DNS` (`10.99.50.0/24`) hosted on `C9500-BORDER`, even though an engineer added `route-target import 65100:99` under `vrf definition FINANCE`.',
        reportedTopology:
          '`C9500-BORDER` (`C9500-48Y4C`) locally terminates `VRF FINANCE` (`RD 65100:10`, SVI `Vl10 10.10.20.1/24`), `VRF HR` (`RD 65100:30`), and `VRF SHARED-DNS` (`RD 65100:99`, SVI `Vl99 10.99.50.1/24`) with no external MPLS peers.',
        initialConstraints:
          'Leak ONLY `10.99.50.0/24` <-> `10.10.20.0/24` symmetrically between `FINANCE` and `SHARED-DNS` while keeping `FINANCE <-> HR` strictly isolated.'
      },
      stage2Probes: [
        {
          id: 'rt87-probe-vrf-bgp',
          label: 'Inspect `show vrf detail`, `router bgp` VRF address-families, and VRF RIBs on `C9500-BORDER`',
          command:
            'show vrf detail FINANCE\nshow vrf detail SHARED-DNS\nshow running-config | section router bgp\nshow ip route vrf FINANCE 10.99.50.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-BORDER# show vrf detail SHARED-DNS | include RD|Export|Import\n' +
            '  VRF SHARED-DNS; default RD 65100:99; Export VPN route-target: RT:65100:99\n' +
            '  Import VPN route-target: (NONE!)  ! Missing import of FINANCE RT 65100:10!\n\n' +
            'C9500-BORDER# show running-config | section router bgp\n' +
            'router bgp 65100\n' +
            ' bgp log-neighbor-changes\n' +
            ' ! Missing `address-family ipv4 vrf SHARED-DNS` and `address-family ipv4 vrf FINANCE` completely!\n\n' +
            'C9500-BORDER# show ip route vrf FINANCE 10.99.50.0 -> % Subnet not in table',
          analysis:
            'High-signal hit: Local VRF-Lite route leaking via `route-target` (`RD`/`RT`) CANNOT function without a local `router bgp` instance originating and importing VRF routes across `address-family ipv4 vrf`! Additionally, `SHARED-DNS` had zero `route-target import`, so even after adding BGP, return traffic to `10.10.20.0/24` would fail!'
        },
        {
          id: 'rt87-probe-vpnv4-table',
          label: 'Verify BGP VRF route population and `export map` isolation against `VRF HR`',
          command:
            'show bgp vpnv4 unicast all\nshow vrf detail HR | include Export|Import',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-BORDER# show bgp vpnv4 unicast all -> (empty — BGP process lacks VRF AFs)\n' +
            'C9500-BORDER# show vrf detail HR -> RD 65100:30, RT 65100:30 (if SHARED-DNS uses raw RT 65100:99 without export map, care needed not to leak HR!).',
          analysis:
            'High-signal confirmation: Zero prefixes reside in local BGP VPNv4/VRF tables, confirming why `route-target import 65100:99` imported nothing.'
        },
        {
          id: 'rt87-probe-svi-up',
          label: 'Check SVI interface states (`Vlan10`, `Vlan99`) and ARP entries',
          command: 'show ip interface brief | include Vlan10|Vlan99',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Vlan10 10.10.20.1 YES up up | Vlan99 10.99.50.1 YES up up.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Both local SVIs are up inside their respective VRFs; packets simply have no inter-VRF route.'
        },
        {
          id: 'rt87-probe-acl-vrf',
          label: 'Inspect VLAN ACLs and QoS policies on `Vlan10` and `Vlan99`',
          command: 'show ip access-lists',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No blocking ACLs on Vlan10 or Vlan99.',
          analysis:
            'Unhelpful probe (+7 min MTTR): No ACL can drop traffic before an inter-VRF route exists in the RIB.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt87-hyp-1',
          label: 'VRF-Lite `route-target` leaking requires local `router bgp 65100` (`address-family ipv4 vrf`) to originate `10.99.50.0/24` and `10.10.20.0/24` into local MP-BGP tables, AND `VRF SHARED-DNS` missed bidirectional `route-target import` + scoped `export map` for return routing.',
          isCorrect: true,
          feedback:
            'Verified by `show running-config | section router bgp` (missing VRF AFs) and `show vrf detail SHARED-DNS` (zero `import` RT).'
        },
        {
          id: 'rt87-hyp-2',
          label: 'Catalyst 9500 requires MPLS LDP enabled globally before local VRF leaking works.',
          isCorrect: false,
          feedback:
            'Disproved: Local inter-VRF route leaking on the same router (`C9500-BORDER`) needs ONLY local `router bgp` `address-family ipv4 vrf` + `RD`/`RT`—zero MPLS/LDP required!'
        },
        {
          id: 'rt87-hyp-3',
          label: '`FINANCE` and `SHARED-DNS` must share an identical Route Distinguisher (`65100:10`) to leak routes.',
          isCorrect: false,
          feedback:
            'Disproved: VRFs MUST have unique `RD`s (`65100:10` vs `65100:99`) and leak selectively via `route-target` import/export!'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt87-act-safe',
            label: 'Configure local `router bgp 65100` with `address-family ipv4 vrf FINANCE` and `address-family ipv4 vrf SHARED-DNS` (`redistribute connected` scoped by `route-map` or explicit `network`), add bidirectional `route-target import` + prefix-scoped `export map` (`10.99.50.0/24` <-> `10.10.20.0/24`) on both VRFs so `FINANCE` never transit-leaks into `HR`, and verify symmetric VRF RIB entries.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: activates local MP-BGP VRF-to-VRF route exchange, enforces strict prefix-level `export map` security boundaries against `VRF HR`, and guarantees bidirectional return reachability.'
          },
          {
            id: 'rt87-act-static-global',
            label: 'Add `ip route vrf FINANCE 10.99.50.0 255.255.255.0 10.99.50.1 global` pointing through the global routing table.',
            isSafe: false,
            feedback:
              'Broken design: `global` leaks into the default global table (not into `VRF SHARED-DNS`), so traffic fails unless `SHARED-DNS` routes are polluted into global.'
          },
          {
            id: 'rt87-act-import-all',
            label: 'Configure `route-target import 65100:10` and `65100:30` unfiltered with no `export map` and `redistribute connected` raw.',
            isSafe: false,
            feedback:
              'Violates isolation constraints: leaks internal point-to-point/management prefixes and risks transitive `FINANCE <-> HR` exposure via `SHARED-DNS`.'
          }
        ],
        preconditions: [
          'Confirm `bgp router-id` is pinned deterministically on `C9500-BORDER` before enabling `router bgp 65100`.',
          'Audit `VRF HR` `route-target` values so `SHARED-DNS` never inadvertently re-exports `FINANCE` routes carrying a shared RT into `HR`.'
        ],
        riskWarning:
          'Always filter VRF-Lite route leaking with an explicit `export map` (or `import map`) matching approved shared-service prefixes! Unrestricted `redistribute connected` + matching RTs can accidentally bridge two supposedly isolated VRFs (`FINANCE` and `HR`) through the shared hub VRF.',
        fixCommands:
          '! 1. Define strict export maps so ONLY approved subnets leak:\n' +
          'configure terminal\n' +
          ' ip prefix-list PL-DNS-ONLY seq 5 permit 10.99.50.0/24\n' +
          ' ip prefix-list PL-FIN-ONLY seq 5 permit 10.10.20.0/24\n' +
          ' route-map RM-EXP-DNS permit 10\n' +
          '  match ip address prefix-list PL-DNS-ONLY\n' +
          '  set extcommunity rt 65100:9901\n' +
          ' route-map RM-EXP-FIN permit 10\n' +
          '  match ip address prefix-list PL-FIN-ONLY\n' +
          '  set extcommunity rt 65100:1099\n' +
          '! 2. Bind symmetric import/export RTs:\n' +
          ' vrf definition FINANCE\n' +
          '  address-family ipv4\n' +
          '   export map RM-EXP-FIN\n' +
          '   no route-target import 65100:99\n' +
          '   route-target import 65100:9901\n' +
          ' vrf definition SHARED-DNS\n' +
          '  address-family ipv4\n' +
          '   export map RM-EXP-DNS\n' +
          '   route-target import 65100:1099\n' +
          '! 3. Originate VRF prefixes locally into BGP (zero external peers needed):\n' +
          ' router bgp 65100\n' +
          '  bgp router-id 10.255.0.1\n' +
          '  address-family ipv4 vrf FINANCE\n' +
          '   network 10.10.20.0 mask 255.255.255.0\n' +
          '  address-family ipv4 vrf SHARED-DNS\n' +
          '   network 10.99.50.0 mask 255.255.255.0\n' +
          'end',
        rollbackCommands:
          '! Revert VRF leaking cleanly if needed:\n' +
          'configure terminal\n' +
          ' vrf definition FINANCE\n' +
          '  address-family ipv4\n' +
          '   no route-target import 65100:9901\n' +
          '   no export map RM-EXP-FIN\n' +
          ' vrf definition SHARED-DNS\n' +
          '  address-family ipv4\n' +
          '   no route-target import 65100:1099\n' +
          '   no export map RM-EXP-DNS\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-BORDER# show ip route vrf FINANCE 10.99.50.0\n' +
          'B     10.99.50.0/24 is directly connected, 00:00:07, Vlan99 (SHARED-DNS)\n' +
          'C9500-BORDER# show ip route vrf SHARED-DNS 10.10.20.0\n' +
          'B     10.10.20.0/24 is directly connected, 00:00:07, Vlan10 (FINANCE)\n' +
          'C9500-BORDER# show ip route vrf HR 10.10.20.0 -> % Subnet not in table (Isolated!)'
      }
    })
  ];


  const extraBatch5bPart3 = [
    // 88. Multicast SCADA telemetry stalls (PIM RPF failure over asymmetric unicast)
    makeScenario({
      id: 'rt-sim-mcast-pim-rpf-asymmetric',
      title: 'Multicast SCADA Telemetry Stalls at Core ((*,G) Present, (S,G) Missing) from PIM RPF Failure',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 PIM-SM / Multicast RPF',
      stage1: {
        ticketSummary:
          'Real-time OT SCADA telemetry multicast group `239.40.10.10` from source `10.40.10.25` fails to reach operator workstations in `Vlan50`. `C9500-CORE` shows `(*, 239.40.10.10)` with receivers joined, yet `(10.40.10.25, 239.40.10.10)` is completely missing from `show ip mroute`.',
        reportedTopology:
          '`SCADA-PLC` (`10.40.10.25`) sends multicast via OT Firewall `Gi1/0/10` (`10.40.0.2`, PIM-SM enabled) to `C9500-CORE`. `C9500-CORE` also holds a backup out-of-band link `Tunnel10` (`10.250.0.2`, **PIM disabled**) advertising `10.40.10.0/24` with a lower OSPF metric.',
        initialConstraints:
          'Restore `(10.40.10.25, 239.40.10.10)` forwarding cleanly over `Gi1/0/10` without enabling multicast across `Tunnel10` or breaking unicast management reachability.'
      },
      stage2Probes: [
        {
          id: 'rt88-probe-rpf-mroute',
          label: 'Run `show ip rpf 10.40.10.25`, `show ip mroute 239.40.10.10`, and `show ip pim traffic` on `C9500-CORE`',
          command:
            'show ip rpf 10.40.10.25\nshow ip mroute 239.40.10.10\nshow ip pim interface | include Tunnel10|Gi1/0/10\nshow ip pim traffic | include RPF',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-CORE# show ip rpf 10.40.10.25\n' +
            'RPF information for ? (10.40.10.25)\n' +
            '  RPF interface: Tunnel10  ! Points to Tunnel10 (PIM NOT enabled!)\n' +
            '  RPF neighbor: ? (0.0.0.0)\n' +
            '  RPF route/mask: 10.40.10.0/24\n' +
            '  RPF type: unicast (ospf 1)\n\n' +
            'C9500-CORE# show ip mroute 239.40.10.10\n' +
            '(*, 239.40.10.10), 01:12:04/stopped, RP 10.255.0.1, flags: SJC\n' +
            '  Outgoing interface list: Vlan50, Forward/Sparse\n' +
            '! ZERO (10.40.10.25, 239.40.10.10) entry — packets arriving on Gi1/0/10 fail RPF!',
          analysis:
            'High-signal hit: Unicast OSPF prefers `Tunnel10` (`10.250.0.2`) for `10.40.10.0/24`, so PIM RPF expects `10.40.10.25` multicast packets to arrive on `Tunnel10` (which doesn’t even run PIM!). Consequently, real SCADA packets arriving on `Gi1/0/10` fail the RPF check and get dropped in hardware!'
        },
        {
          id: 'rt88-probe-pim-nbr',
          label: 'Verify PIM neighbor state on `Gi1/0/10` (`10.40.0.2`) and `RP` reachability',
          command: 'show ip pim neighbor\nshow ip pim rp mapping 239.40.10.10',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Gi1/0/10  Neighbor 10.40.0.2  Uptime 42d  Ver v2  DR-Priority 1\n' +
            'Group 239.40.10.10 -> RP 10.255.0.1 (local C9500-CORE).',
          analysis:
            'High-signal confirmation: PIM adjacency over `Gi1/0/10` and RP mapping are both healthy—only the RPF interface lookup for source `10.40.10.25` fails (`Tunnel10` vs `Gi1/0/10`).'
        },
        {
          id: 'rt88-probe-igmp-vlan50',
          label: 'Inspect IGMP snooping and `show ip igmp groups` on `Vlan50`',
          command: 'show ip igmp groups 239.40.10.10',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Vlan50  239.40.10.10  Joined cleanly by operator hosts (reflected in (*,G) OIL).',
          analysis:
            'Unhelpful probe (+6 min MTTR): Receiver IGMP joins already succeeded (`(*,G)` has `Vlan50` in its OIL).'
        },
        {
          id: 'rt88-probe-ttl-scada',
          label: 'Check SCADA multicast packet TTL threshold on `Gi1/0/10`',
          command: 'show ip pim interface Gi1/0/10 detail | include TTL',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Multicast TTL threshold: 0 (not blocking packets; drops occur on RPF check).',
          analysis:
            'Unhelpful probe (+7 min MTTR): TTL threshold is 0; RPF mismatch on `Tunnel10` drops every packet first.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt88-hyp-1',
          label: 'Unicast OSPF routing points `10.40.10.0/24` to non-PIM `Tunnel10`, whereas the actual multicast telemetry stream enters via `Gi1/0/10` (`10.40.0.2`)—causing PIM RPF validation to fail and preventing `(10.40.10.25, 239.40.10.10)` creation.',
          isCorrect: true,
          feedback:
            'Verified by `show ip rpf 10.40.10.25` (`RPF interface: Tunnel10`, `RPF neighbor: 0.0.0.0`) while `(*,G)` exists cleanly.'
        },
        {
          id: 'rt88-hyp-2',
          label: 'PIM Sparse-Mode requires MSDP before local `(*,G)` can create `(S,G)`.',
          isCorrect: false,
          feedback:
            'Disproved: `C9500-CORE` is the sole RP (`10.255.0.1`), and intra-domain PIM-SM builds `(S,G)` immediately once RPF passes.'
        },
        {
          id: 'rt88-hyp-3',
          label: 'IGMPv2 snooping dropped `239.40.10.10` joins in `Vlan50`.',
          isCorrect: false,
          feedback:
            'Disproved: `(*, 239.40.10.10)` explicitly shows `Vlan50` in the Outgoing Interface List (`OIL`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt88-act-safe',
            label: 'Configure an explicit static multicast RPF route (`ip mroute 10.40.10.0 255.255.255.0 10.40.0.2`) on `C9500-CORE` directing PIM RPF lookups for the SCADA source over `Gi1/0/10` (`10.40.0.2`) without disturbing unicast management routing (or align OSPF cost symmetrically so `Gi1/0/10` carries both unicast and multicast).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `ip mroute` overrides multicast RPF selection cleanly toward PIM-enabled `10.40.0.2` (`Gi1/0/10`), immediately letting `(10.40.10.25, 239.40.10.10)` pass RPF and stream to `Vlan50`.'
          },
          {
            id: 'rt88-act-pim-tunnel',
            label: 'Enable `ip pim sparse-mode` on out-of-band `Tunnel10` instead.',
            isSafe: false,
            feedback:
              'Fails completely: the SCADA source isn’t even routed/multicasting across `Tunnel10` (`Gi1/0/10` carries the stream), and enabling PIM on OOB tunnels violates OT segmentation!'
          },
          {
            id: 'rt88-act-dense',
            label: 'Switch `Gi1/0/10` and `Vlan50` from `ip pim sparse-mode` to `ip pim dense-mode`.',
            isSafe: false,
            feedback:
              'Dense-mode STILL performs identical RPF validation—so `(S,G)` still drops while flooding unwanted dense multicast everywhere else!'
          }
        ],
        preconditions: [
          'Confirm `10.40.0.2` is an active PIM neighbor (`show ip pim neighbor`) on `Gi1/0/10` before pinning `ip mroute`.',
          'Check whether `10.40.0.2` fails over to a redundant OT firewall interface (if so, align OSPF cost across primary/backup PIM-enabled links rather than a single static `ip mroute` next-hop!).'
        ],
        riskWarning:
          'Static `ip mroute` overrides multicast RPF independently of unicast routing—if `10.40.0.2` goes down while a backup PIM path exists, a single static `ip mroute` won’t fail over dynamically unless paired with a higher-AD backup `ip mroute` or fixed symmetric IGP costs!',
        fixCommands:
          '! On C9500-CORE (override multicast RPF to PIM-enabled OT interface Gi1/0/10):\n' +
          'configure terminal\n' +
          ' ip mroute 10.40.10.0 255.255.255.0 10.40.0.2\n' +
          'end\n' +
          'show ip rpf 10.40.10.25\n' +
          'show ip mroute 239.40.10.10',
        rollbackCommands:
          '! Remove static mroute if OT unicast OSPF costs are adjusted directly:\n' +
          'configure terminal\n' +
          ' no ip mroute 10.40.10.0 255.255.255.0 10.40.0.2\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-CORE# show ip rpf 10.40.10.25\n' +
          '  RPF interface: TenGigabitEthernet1/0/10 | RPF neighbor: 10.40.0.2 | RPF type: static mroute\n' +
          'C9500-CORE# show ip mroute 239.40.10.10\n' +
          '(10.40.10.25, 239.40.10.10), 00:00:14/00:02:46, flags: FT\n' +
          '  Incoming interface: TenGigabitEthernet1/0/10, RPF nbr 10.40.0.2\n' +
          '  Outgoing interface list: Vlan50, Forward/Sparse'
      }
    }),

    // 89. Anycast-RP MSDP session sourced from shared Anycast IP instead of unique Loopback
    makeScenario({
      id: 'rt-sim-mcast-anycast-msdp-mesh',
      title: 'Anycast-RP MSDP SA Synchronization Fails When Peered Using Shared Anycast Loopback',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 Anycast-RP / MSDP',
      stage1: {
        ticketSummary:
          'IPTV multicast streams sourced near `CORE-1` (`(10.60.10.50, 239.60.1.1)`) appear normally in `CORE-1`’s `mroute` table, yet receivers homed to redundant core `CORE-2` receive zero traffic even though both cores share Anycast-RP `10.255.255.1`.',
        reportedTopology:
          '`CORE-1` (`Lo0 10.255.0.1/32`) and `CORE-2` (`Lo0 10.255.0.2/32`) both advertise `Loopback100 10.255.255.1/32` into OSPF as Anycast-RP (`ip pim rp-address 10.255.255.1`). MSDP was configured between `CORE-1` and `CORE-2`.',
        initialConstraints:
          'Keep shared Anycast-RP `10.255.255.1` unchanged across all campus switches while restoring active `(S,G)` MSDP SA discovery between `CORE-1` and `CORE-2`.'
      },
      stage2Probes: [
        {
          id: 'rt89-probe-msdp-peer',
          label: 'Inspect `show ip msdp summary`, `sa-cache`, and MSDP config on `CORE-1` & `CORE-2`',
          command:
            'show ip msdp summary\nshow ip msdp sa-cache\nshow running-config | include msdp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-1# show ip msdp summary\n' +
            'Peer Address     AS    State    Uptime/  Reset SA    Peer Name\n' +
            '10.255.255.1     ?     Listen   00:00:00 0     0     ?  ! Stuck in Listen/Connect!\n\n' +
            'CORE-1# show running-config | include msdp\n' +
            'ip msdp peer 10.255.255.1 connect-source Loopback100  ! Self-peering on shared Anycast IP!\n' +
            '! Identical mistake on CORE-2: ip msdp peer 10.255.255.1 connect-source Loopback100\n' +
            'CORE-2# show ip msdp sa-cache -> (empty)',
          analysis:
            'High-signal hit: Both `CORE-1` and `CORE-2` configured `ip msdp peer 10.255.255.1 connect-source Loopback100` using the **shared Anycast-RP IP `10.255.255.1`**! A router connects to its OWN local `Loopback100` (`10.255.255.1`) instead of the remote core, AND even if packets reached the peer, MSDP `SA` messages fail RPF checks when `originator-id` equals local `10.255.255.1`!'
        },
        {
          id: 'rt89-probe-mroute-cores',
          label: 'Compare `show ip mroute 239.60.1.1` on `CORE-1` vs `CORE-2`',
          command: 'show ip mroute 239.60.1.1',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-1# show ip mroute 239.60.1.1 -> (10.60.10.50, 239.60.1.1), Register accepted from 10.60.10.50\n' +
            'CORE-2# show ip mroute 239.60.1.1 -> (*, 239.60.1.1) only; zero (S,G) because MSDP SA never arrived!',
          analysis:
            'High-signal confirmation: Source `10.60.10.50` registered cleanly at closest RP `CORE-1`, while receivers joined closest RP `CORE-2`—confirming missing MSDP Source-Active (`SA`) exchange between `CORE-1` and `CORE-2`.'
        },
        {
          id: 'rt89-probe-pim-rp',
          label: 'Verify `ip pim rp-address 10.255.255.1` and OSPF reachability to `10.255.255.1`',
          command: 'show ip pim rp mapping\nshow ip route 10.255.255.1',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All switches resolve RP 10.255.255.1 cleanly via closest OSPF Anycast path.',
          analysis:
            'Unhelpful probe (+6 min MTTR): PIM Anycast-RP reachability is working exactly as designed—that’s why sources hit `CORE-1` and receivers hit `CORE-2`, requiring MSDP across unique Loopbacks.'
        },
        {
          id: 'rt89-probe-acl-639',
          label: 'Check interface ACLs for TCP port `639` on core trunks',
          command: 'show ip access-lists | include 639',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No ACL blocks TCP/639; MSDP TCP SYN packets never leave Loopback100 because destination IP 10.255.255.1 is local!',
          analysis:
            'Unhelpful probe (+7 min MTTR): Local IP self-collision stops MSDP before any packet hits the wire.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt89-hyp-1',
          label: 'MSDP peers were pointed at the shared Anycast-RP address `10.255.255.1` (`Loopback100`) instead of each core’s unique `Loopback0` (`10.255.0.1` <-> `10.255.0.2`), causing self-peering (`Listen`) and blocking MSDP `SA` synchronization between `CORE-1` and `CORE-2`.',
          isCorrect: true,
          feedback:
            'Verified by `show ip msdp summary` (`10.255.255.1 Listen`) and `CORE-1`/`CORE-2` split `(S,G)` vs `(*,G)` tables.'
        },
        {
          id: 'rt89-hyp-2',
          label: 'IOS-XE prohibits advertising `10.255.255.1/32` into OSPF from two routers simultaneously.',
          isCorrect: false,
          feedback:
            'Disproved: Dual-core OSPF `/32` injection is literally the foundation of RFC 3446 Anycast-RP.'
        },
        {
          id: 'rt89-hyp-3',
          label: 'PIM-SM Anycast-RP requires Auto-RP (`224.0.1.39`) instead of static `rp-address`.',
          isCorrect: false,
          feedback:
            'Disproved: Static `ip pim rp-address 10.255.255.1` works reliably; only MSDP peering requires unique per-router Loopback IPs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt89-act-safe',
            label: 'Remove the broken `10.255.255.1` MSDP peerings and configure MSDP cleanly between unique per-router `Loopback0` addresses (`CORE-1` peers with `10.255.0.2 connect-source Loopback0`, `CORE-2` peers with `10.255.0.1 connect-source Loopback0`) with `ip msdp originator-id Loopback0` on both cores, leaving `Loopback100` (`10.255.255.1`) strictly for PIM RP.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: unique `Loopback0` endpoints allow MSDP TCP/639 establishment immediately (`Up`), `originator-id Loopback0` satisfies MSDP SA RPF checks, and `CORE-2` learns `(10.60.10.50, 239.60.1.1)` cleanly.'
          },
          {
            id: 'rt89-act-shut-lo100',
            label: 'Shut down `Loopback100` (`10.255.255.1`) on `CORE-2` permanently.',
            isSafe: false,
            feedback:
              'Destroys Anycast-RP redundancy: leaves `CORE-1` as a single point of failure for all campus multicast RP traffic.'
          },
          {
            id: 'rt89-act-pim-anycast-v6',
            label: 'Enable `ip msdp redistribute` or add `Loopback100` to `ip msdp default-peer`.',
            isSafe: false,
            feedback:
              'Still broken: connecting `10.255.255.1` to `10.255.255.1` routes locally to self (`Loopback100`) on TCP/639.'
          }
        ],
        preconditions: [
          'Verify `Loopback0` (`10.255.0.1/32` and `10.255.0.2/32`) are reachable bidirectionally via OSPF/IGP and run `ip pim sparse-mode` (required for MSDP SA RPF checks!).',
          'Confirm no `TCP/639` ACL blocks `10.255.0.1 <-> 10.255.0.2` across core trunks.'
        ],
        riskWarning:
          'Never reuse the shared Anycast-RP IP (`Loopback100`) for MSDP `peer`, `connect-source`, or `originator-id`! Additionally, ensure `Loopback0` has `ip pim sparse-mode` enabled so MSDP SA originator RPF checks succeed.',
        fixCommands:
          '! On CORE-1 (Lo0 = 10.255.0.1, Lo100 = 10.255.255.1):\n' +
          'configure terminal\n' +
          ' no ip msdp peer 10.255.255.1 connect-source Loopback100\n' +
          ' ip msdp peer 10.255.0.2 connect-source Loopback0\n' +
          ' ip msdp originator-id Loopback0\n' +
          'end\n\n' +
          '! On CORE-2 (Lo0 = 10.255.0.2, Lo100 = 10.255.255.1):\n' +
          'configure terminal\n' +
          ' no ip msdp peer 10.255.255.1 connect-source Loopback100\n' +
          ' ip msdp peer 10.255.0.1 connect-source Loopback0\n' +
          ' ip msdp originator-id Loopback0\n' +
          'end',
        rollbackCommands:
          '! To halt MSDP SA exchange during troubleshooting while leaving Loopback100 PIM RP operational:\n' +
          'configure terminal\n' +
          ' ip msdp shutdown 10.255.0.2  ! (on CORE-1; shutdown 10.255.0.1 on CORE-2)\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CORE-2# show ip msdp summary\n' +
          'Peer Address     AS    State    Uptime/  Reset SA\n' +
          '10.255.0.1       65100 Up       00:00:18 0     1\n' +
          'CORE-2# show ip msdp sa-cache | include 239.60.1.1\n' +
          '(10.60.10.50, 239.60.1.1), RP 10.255.0.1, uptime 00:00:15\n' +
          'CORE-2# show ip mroute 239.60.1.1 -> (10.60.10.50, 239.60.1.1) S,G forwarding!'
      }
    }),

    // 90. Voice/SIP jitter & tail drops on C9300 2P6Q3T 10G->1G uplink
    makeScenario({
      id: 'rt-sim-qos-c9300-2p6q3t-voice-drops',
      title: 'C9300 2P6Q3T 10G->1G Uplink Voice Jitter & Tail Drops from Missing Ingress Trust & Unpoliced LLQ',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 QoS 2P6Q3T',
      stage1: {
        ticketSummary:
          'IP phones and Teams clients connected to closet switch `C9300-IDF1` experience severe voice clipping (`MOS 2.1`) whenever local lab servers burst SMB backups over `Te1/0/1` (`10G`) toward the `1G` uplink `Gi1/1/1`.',
        reportedTopology:
          '`C9300-IDF1` (`C9300-48P`, UADP 2.0 `2P6Q3T` egress queuing): `Gi1/0/1-40` (IP phones + PCs), `Te1/0/1` (`10G` backup server), and `Gi1/1/1` (`1G` uplink to `CORE` running egress `2P6Q3T` QoS policy).',
        initialConstraints:
          'Protect `EF` (`DSCP 46`) RTP and `CS3` (`DSCP 24`) SIP signaling during `10G->1G` microbursts without allowing rogue `EF`-marked bursts to starve `BE` or control traffic.'
      },
      stage2Probes: [
        {
          id: 'rt90-probe-policy-int',
          label: 'Inspect `show policy-map interface Gi1/1/1` and ingress QoS configuration on access ports',
          command:
            'show policy-map interface GigabitEthernet1/1/1\nshow running-config interface GigabitEthernet1/0/10\nshow policy-map EGRESS-2P6Q3T',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-IDF1# show policy-map interface GigabitEthernet1/1/1\n' +
            '  Class-map: VOICE-EF (match dscp ef) -> 0 packets, 0 bytes  ! ZERO voice hitting priority queue!\n' +
            '  Class-map: SIG-CS3 (match dscp cs3) -> 0 packets, 0 bytes\n' +
            '  Class-map: class-default (BE) -> 184,920,100 bytes | Output drop bytes: 14,820,400  ! Voice dropped in BE!\n\n' +
            'C9300-IDF1# show running-config interface GigabitEthernet1/0/10\n' +
            ' switchport voice vlan 120  ! Missing `service-policy input` -> IOS-XE C9300 defaults to untrusted (DSCP=0) or drops into BE!\n' +
            'C9300-IDF1# show policy-map EGRESS-2P6Q3T\n' +
            ' class VOICE-EF -> priority level 1  ! ALSO lacks `police rate` cap on priority level 1!',
          analysis:
            'High-signal hit: Two compounding UADP `2P6Q3T` QoS faults: (1) access/phone ports lack an ingress MQC classification/trust policy (`service-policy input`), so `EF`/`CS3` packets land in `class-default` (`BE`) and get tail-dropped behind `10G->1G` SMB bursts; and (2) `VOICE-EF` uses unpoliced `priority level 1`, risking complete starvation of `SIG-CS3` and data queues if bursty traffic enters `EF` once trusted!'
        },
        {
          id: 'rt90-probe-fed-drops',
          label: 'Inspect UADP hardware per-queue egress drops on `Gi1/1/1` (`2P6Q3T`)',
          command: 'show platform hardware fed switch active qos queue stats interface GigabitEthernet1/1/1',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Gi1/1/1 Q0 (Priority1): Enqueue 0 | Drop 0\n' +
            'Gi1/1/1 Q5 (Default BE): Enqueue 94,210,400 bytes | Enqueue-TH2 Drop: 14,820,400 bytes!',
          analysis:
            'High-signal confirmation: Hardware FED stats prove `Q0` (`priority level 1`) sits completely idle (`0`) while all voice + backup traffic collides inside `Q5` (`Default BE`) during `10G->1G` speed step-down.'
        },
        {
          id: 'rt90-probe-duplex-gi',
          label: 'Check speed/duplex and physical L1 FCS/CRC errors on `Gi1/1/1`',
          command: 'show interfaces GigabitEthernet1/1/1 | include duplex|CRC|output drops',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Full-duplex, 1000Mb/s, 0 CRC, 0 input errors; output drops match BE queue tail drops.',
          analysis:
            'Unhelpful probe (+6 min MTTR): L1 transceiver is healthy; output drops occur strictly inside UADP queuing during `10G->1G` congestion.'
        },
        {
          id: 'rt90-probe-cdp-phone',
          label: 'Check CDP/LLDP neighbor detection for IP phones on `Gi1/0/10`',
          command: 'show cdp neighbors GigabitEthernet1/0/10 detail',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Cisco IP Phone 8845 detected on Voice VLAN 120 cleanly.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Phones are on VLAN 120, yet Catalyst 9300 requires explicit MQC `service-policy input` rather than legacy `mls qos trust` (which doesn’t exist on IOS-XE Catalyst 9000!).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt90-hyp-1',
          label: 'Access ports on `C9300-IDF1` lack MQC `service-policy input` trust/marking (`mls qos` doesn’t apply on Catalyst 9000), sending all `EF`/`CS3` voice flows into `Q5 class-default` where `10G->1G` SMB bursts tail-drop them—while `EGRESS-2P6Q3T` also omits a `police` cap on `priority level 1`.',
          isCorrect: true,
          feedback:
            'Verified by `show policy-map interface Gi1/1/1` (`VOICE-EF: 0`, `class-default: 14.8 MB drops`) and UADP FED queue counters.'
        },
        {
          id: 'rt90-hyp-2',
          label: 'Catalyst 9300 `2P6Q3T` hardware supports only 2 queues total and cannot separate `EF` from `BE`.',
          isCorrect: false,
          feedback:
            'Disproved: `2P6Q3T` provides 2 Priority queues + 6 Non-Priority queues (8 total) with 3 WTD thresholds per queue.'
        },
        {
          id: 'rt90-hyp-3',
          label: 'IP phones on `Voice VLAN 120` automatically mark and bypass `class-default` without an ingress policy.',
          isCorrect: false,
          feedback:
            'Disproved: On IOS-XE Catalyst 9300 MQC, untrusted/unpoliced ingress markings or mismatched `table-map` / `qos-group` classification fail to enter `VOICE-EF` unless matched explicitly by ingress/egress MQC policies (`qos-group` or DSCP preservation).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt90-act-safe',
            label: 'Attach an explicit MQC `service-policy input` on access/server ports (`Gi1/0/1-40` trusting `EF`/`CS3` on authenticated voice/SIP and remarking untrusted PC/server `Te1/0/1` bursts down to `DSCP 0`!), pair `priority level 1` in `EGRESS-2P6Q3T` on `Gi1/1/1` with `police rate percent 15` so `EF` never starves `CS3`/control, and tune `queue-buffers ratio` for `10G->1G` bursts.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: protects `EF` and `CS3` end-to-end into hardware queues `Q0`/`Q2`, stops untrusted endpoints from spoofing `EF`, caps LLQ with `police rate percent 15` to prevent starvation, and absorbs `10G->1G` microbursts safely.'
          },
          {
            id: 'rt90-act-unpoliced-llq',
            label: 'Trust all ingress ports blindly (`set dscp dscp table`) and leave `priority level 1` completely unpoliced.',
            isSafe: false,
            feedback:
              'Starvation hazard: any misconfigured backup server or rogue PC sending `EF` packets consumes 100% of the `1G` uplink via unpoliced `priority level 1`, starving OSPF/STP/SIP/data!'
          },
          {
            id: 'rt90-act-legacy-mls',
            label: 'Push legacy Catalyst 3750 `mls qos trust dscp` templates onto `C9300-IDF1`.',
            isSafe: false,
            feedback:
              'Unsupported syntax: Catalyst 9000 IOS-XE uses MQC (`class-map`/`policy-map`) exclusively and rejects `mls qos` commands.'
          }
        ],
        preconditions: [
          'Verify total expected concurrent RTP voice calls fits comfortably inside `police rate percent 15` (`150 Mbps` on `1G` uplink—over 1,500 G.711 calls).',
          'Apply `service-policy input` to `Te1/0/1` server port remarking SMB/backup traffic to `DSCP 0` (`BE`) so servers cannot hijack `EF`.'
        ],
        riskWarning:
          'Never configure `priority level 1` on Catalyst 9000 `2P6Q3T` without a `police` rate ceiling! Unpoliced strict priority queues can starve `priority level 2` (`CS3`/control), OSPF Hellos, and all `BE` traffic during bursts or spoofing.',
        fixCommands:
          '! 1. Define ingress trust / classification & server remarking:\n' +
          'configure terminal\n' +
          ' class-map match-any CM-EF\n' +
          '  match dscp ef\n' +
          ' class-map match-any CM-CS3\n' +
          '  match dscp cs3\n' +
          ' policy-map PM-ACCESS-IN\n' +
          '  class CM-EF\n' +
          '   set dscp ef\n' +
          '  class CM-CS3\n' +
          '   set dscp cs3\n' +
          '  class class-default\n' +
          '   set dscp default\n' +
          ' policy-map PM-SERVER-REMARK-BE\n' +
          '  class class-default\n' +
          '   set dscp default\n' +
          '! 2. Bound priority level 1 with policer & allocate 2P6Q3T egress buffers on 1G uplink:\n' +
          ' policy-map EGRESS-2P6Q3T\n' +
          '  class CM-EF\n' +
          '   priority level 1\n' +
          '   police rate percent 15\n' +
          '  class CM-CS3\n' +
          '   bandwidth remaining percent 10\n' +
          '   queue-buffers ratio 15\n' +
          '  class class-default\n' +
          '   bandwidth remaining percent 75\n' +
          '   queue-buffers ratio 70\n' +
          ' interface range GigabitEthernet1/0/1 - 40\n' +
          '  service-policy input PM-ACCESS-IN\n' +
          ' interface TenGigabitEthernet1/0/1\n' +
          '  service-policy input PM-SERVER-REMARK-BE\n' +
          ' interface GigabitEthernet1/1/1\n' +
          '  no service-policy output EGRESS-2P6Q3T\n' +
          '  service-policy output EGRESS-2P6Q3T\n' +
          'end',
        rollbackCommands:
          '! Revert ingress/egress QoS policies if classification drops legitimate custom DSCP classes:\n' +
          'configure terminal\n' +
          ' interface range GigabitEthernet1/0/1 - 40\n' +
          '  no service-policy input PM-ACCESS-IN\n' +
          ' interface TenGigabitEthernet1/0/1\n' +
          '  no service-policy input PM-SERVER-REMARK-BE\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-IDF1# show policy-map interface GigabitEthernet1/1/1\n' +
          '  Class-map: CM-EF -> 48,120 packets matched, 0 drops (Policer conform 100%)\n' +
          '  Class-map: CM-CS3 -> 1,920 packets matched, 0 drops\n' +
          '  Class-map: class-default -> tail drops confined strictly to SMB backup bursts'
      }
    }),

    // 91. IPv6 TLS/HTTPS stalls after SYN/ACK over GRE/IPsec due to ICMPv6 Type 2 PTB blocked
    makeScenario({
      id: 'rt-sim-ipv6-pmtud-icmpv6-drop',
      title: 'IPv6 HTTPS/TLS Stalls After SYN/ACK Over GRE/IPsec WAN Due to ICMPv6 Type 2 PTB Drop',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 IPv6 PMTUD / GRE-IPsec',
      stage1: {
        ticketSummary:
          'Dual-stack branch clients connecting over IPv6 to intranet HTTPS servers complete the TCP 3-way handshake (`SYN`, `SYN-ACK`, `ACK`), yet every TLS session hangs indefinitely at `ServerHello` / certificate transfer—while IPv4 HTTPS works cleanly.',
        reportedTopology:
          '`BRANCH-CLIENT` (`2001:db8:10::50`, `MTU 1500`) -> `C8300-WAN` (`Tunnel10` IPv6-over-GRE/IPsec `ipv6 mtu 1400`) -> `Gi0/0/1` (WAN perimeter ACL `ACL-WAN-V6-IN`) -> `HQ-APP` (`2001:db8:99::443`, `MTU 1500`).',
        initialConstraints:
          'Restore clean IPv6 TLS/HTTPS sessions without disabling perimeter IPv6 ACL security or shrinking physical LAN MTUs across all endpoints.'
      },
      stage2Probes: [
        {
          id: 'rt91-probe-ipv6-acl-mtu',
          label: 'Inspect `Tunnel10` IPv6 MTU, `ICMPv6` error counters, and `ACL-WAN-V6-IN` on `C8300-WAN`',
          command:
            'show ipv6 interface Tunnel10 | include MTU\nshow ipv6 access-lists ACL-WAN-V6-IN\nshow ipv6 traffic | include Too big|ICMP',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C8300-WAN# show ipv6 interface Tunnel10 | include MTU\n' +
            '  MTU is 1400 bytes\n' +
            'C8300-WAN# show ipv6 traffic | include Too big\n' +
            '  ICMPv6 sent: Packet Too Big: 1,482 | Received: 0\n\n' +
            'C8300-WAN# show ipv6 access-lists ACL-WAN-V6-IN\n' +
            '  permit tcp any any established (4120 matches)\n' +
            '  permit icmp any any echo-reply (120 matches)\n' +
            '  deny ipv6 any any log (2,910 matches — DROPPING ICMPv6 Type 2 Packet-Too-Big from HQ/core!)',
          analysis:
            'High-signal hit: Unlike IPv4, **IPv6 routers NEVER fragment transit packets**! When `HQ-APP` sends `1500B` TLS `ServerHello` frames back toward `Tunnel10` (`MTU 1400`), the tunnel headend drops them and sends `ICMPv6 Type 2 Packet-Too-Big (MTU 1400)`—yet `ACL-WAN-V6-IN` (`deny ipv6 any any`) blocks `ICMPv6 Type 2` (`packet-too-big`) inbound, breaking IPv6 Path MTU Discovery completely!'
        },
        {
          id: 'rt91-probe-ping-v6-size',
          label: 'Test IPv6 path MTU across `Tunnel10` with `1352B` vs `1452B` ICMPv6 echo payloads',
          command:
            'ping ipv6 2001:db8:99::443 size 1352\nping ipv6 2001:db8:99::443 size 1452',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ping ipv6 2001:db8:99::443 size 1352 -> 5/5 (100% — fits 1400B IPv6 tunnel MTU)\n' +
            'ping ipv6 2001:db8:99::443 size 1452 -> 0/5 (0% — drops silently; ICMPv6 PTB blocked by ACL!)',
          analysis:
            'High-signal confirmation: Small IPv6 packets (`SYN`/`ACK`/`1352B`) cross `Tunnel10` cleanly, whereas `1452B`+ frames vanish silently because `ICMPv6 Type 2` never reaches the sender.'
        },
        {
          id: 'rt91-probe-ospfv3',
          label: 'Inspect OSPFv3 neighbor state across `Tunnel10`',
          command: 'show ospfv3 neighbor',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'OSPFv3 FULL over Tunnel10; routing reachability is intact (TCP SYN/ACK already succeeded!).',
          analysis:
            'Unhelpful probe (+6 min MTTR): TCP 3-way handshake already proved bidirectional IPv6 routing works.'
        },
        {
          id: 'rt91-probe-tls-cipher',
          label: 'Check TLS certificate expiration on `HQ-APP`',
          command: 'show crypto pki certificates',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Certificate valid; IPv4 HTTPS against the exact same server/cert succeeds 100%.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Identical server works over IPv4 because IPv4 fragments or receives `ICMP Type 3 Code 4` cleanly.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt91-hyp-1',
          label: 'IPv6 routers prohibit in-flight fragmentation, and `ACL-WAN-V6-IN` drops `ICMPv6 Type 2 Packet-Too-Big` (`PTB`) needed for `1400B` `Tunnel10` PMTUD—so TCP `SYN`/`ACK` succeed yet `1500B` TLS certificate frames drop endlessly.',
          isCorrect: true,
          feedback:
            'Verified by `show ipv6 access-lists` (`deny ipv6 any any` dropping ICMPv6 PTB), `Tunnel10 MTU 1400`, and `ping ipv6 size 1352` vs `1452`.'
        },
        {
          id: 'rt91-hyp-2',
          label: 'IPv6 `Tunnel10` needs `ip mtu 1400` without `ipv6 mtu` because GRE headers only carry IPv4.',
          isCorrect: false,
          feedback:
            'Disproved: `show ipv6 interface Tunnel10` already reports `MTU is 1400 bytes`, and IPv6 PMTUD requires `ICMPv6 Type 2` delivery back to endpoints.'
        },
        {
          id: 'rt91-hyp-3',
          label: 'Client SLAAC `RA` MTU option defaulted to `1280` on `BRANCH-CLIENT`, breaking TLS.',
          isCorrect: false,
          feedback:
            'Disproved: If `BRANCH-CLIENT` used `1280`, its TCP SYN `MSS` would be `1220` and packets wouldn’t exceed `1400B`—here `BRANCH-CLIENT` uses `1500B` (`MSS 1440`) and relies on PMTUD.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt91-act-safe',
            label: 'Explicitly permit `ICMPv6 Type 2 Packet-Too-Big` (`permit icmp any any packet-too-big`), Neighbor Discovery (`nd-na`, `nd-ns`), and `time-exceeded` in `ACL-WAN-V6-IN` (and all perimeter IPv6 ACLs/firewalls), AND configure `ipv6 tcp adjust-mss 1340` on `Tunnel10` (`1400 - 60B`) as defense-in-depth for any broken internet hosts.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores standards-compliant RFC 8201 IPv6 PMTUD immediately via `packet-too-big` while clamping TCP MSS across `Tunnel10` cleanly at `1340B` (`1400 - 40 - 20`).'
          },
          {
            id: 'rt91-act-permit-all-v6',
            label: 'Remove `ACL-WAN-V6-IN` (`no ipv6 traffic-filter`) completely on `Gi0/0/1`.',
            isSafe: false,
            feedback:
              'Severe security exposure: leaves the WAN edge router and internal IPv6 space completely unprotected.'
          },
          {
            id: 'rt91-act-v6-frag',
            label: 'Configure `ipv6 virtual-reassembly` on `Gi0/0/1` so `C8300-WAN` fragments `1500B` IPv6 transit packets inside `Tunnel10`.',
            isSafe: false,
            feedback:
              'Violates RFC 8200: IPv6 intermediate routers NEVER fragment forwarded transit IPv6 packets—only the originating source host fragments via PMTUD!'
          }
        ],
        preconditions: [
          'Verify whether `ACL-WAN-V6-IN` is also applied on `HQ-WAN` or intermediate firewalls (`PAN-OS` / `FTD`)—`ICMPv6 Type 2` MUST pass symmetrically end-to-end.',
          'Calculate `ipv6 tcp adjust-mss` carefully (`Tunnel MTU 1400 - 40B IPv6 header - 20B TCP header = 1340`).'
        ],
        riskWarning:
          'Never write an IPv6 edge ACL that permits only `echo-reply` and denies all other `ICMPv6`! Blocking `ICMPv6 Type 2 (packet-too-big)` or Neighbor Discovery (`Type 135/136`) completely breaks IPv6 connectivity and PMTUD.',
        fixCommands:
          '! 1. Permit essential ICMPv6 PMTUD & ND messages in ACL-WAN-V6-IN on C8300-WAN:\n' +
          'configure terminal\n' +
          ' ipv6 access-list ACL-WAN-V6-IN\n' +
          '  sequence 5 permit icmp any any packet-too-big\n' +
          '  sequence 6 permit icmp any any time-exceeded\n' +
          '  sequence 7 permit icmp any any nd-ns\n' +
          '  sequence 8 permit icmp any any nd-na\n' +
          '! 2. Add MSS clamping on Tunnel10 for defense-in-depth (1400 - 40 - 20 = 1340):\n' +
          ' interface Tunnel10\n' +
          '  ipv6 tcp adjust-mss 1340\n' +
          'end',
        rollbackCommands:
          '! Revert sequence numbers or MSS clamping if troubleshooting isolated path behavior:\n' +
          'configure terminal\n' +
          ' interface Tunnel10\n' +
          '  no ipv6 tcp adjust-mss 1340\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C8300-WAN# show ipv6 access-lists ACL-WAN-V6-IN | include packet-too-big\n' +
          '  sequence 5 permit icmp any any packet-too-big (42 matches)\n' +
          'BRANCH-CLIENT> curl -6 https://hq-app.corp.example -> HTTP/2 200 OK (TLS completes cleanly)'
      }
    }),

    // 92. IPv6 RA Guard drops authorized core router's RAs at C9300 access closets
    makeScenario({
      id: 'rt-sim-ipv6-raguard-blocks-core',
      title: 'C9300 IPv6 RA Guard Drops Authorized Core Router RAs Without Router-Role Uplink Policy',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IPv6 FHS',
      stage1: {
        ticketSummary:
          'Minutes after pushing `ipv6 nd raguard` across `C9300-ACC1` for First-Hop Security compliance, IPv6 workstations lost SLAAC default gateways (`fe80::1`) and new clients fail to obtain IPv6 addresses entirely.',
        reportedTopology:
          '`C9500-CORE` (`Vlan20`, authorized IPv6 gateway `fe80::1` sending RAs) <--`Po1` Trunk Uplink--> `C9300-ACC1` (`Gi1/0/1-48` edge access ports + `Po1` uplink).',
        initialConstraints:
          'Restore legitimate IPv6 SLAAC/RA delivery to edge endpoints immediately while keeping rogue Router Advertisement spoofing blocked on every access port.'
      },
      stage2Probes: [
        {
          id: 'rt92-probe-raguard',
          label: 'Inspect `ipv6 nd raguard` policies, interface bindings, and drop counters on `C9300-ACC1`',
          command:
            'show ipv6 nd raguard policy\nshow ipv6 nd raguard interface Port-channel1\nshow ipv6 nd raguard counters',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-ACC1# show ipv6 nd raguard interface Port-channel1\n' +
            'Port-channel1  Policy: (DEFAULT host-role!)  Feature: RA Guard  Mode: Host\n' +
            'C9300-ACC1# show ipv6 nd raguard counters\n' +
            'Port-channel1: Received RAs: 482 | Dropped RAs: 482 (100% dropped — Device-role is Host!)',
          analysis:
            'High-signal hit: Issuing bare `ipv6 nd raguard` (without an explicit `attach-policy <router-policy>`) defaults to **`device-role host`**, AND the template attached it to **`Port-channel1`** (the core router uplink!)—so `C9300-ACC1` dropped `100%` of legitimate `ICMPv6 Type 134` RAs coming from `C9500-CORE`!'
        },
        {
          id: 'rt92-probe-vlan-ra',
          label: 'Verify `C9500-CORE` is transmitting RAs on `Vlan20` and `Po1` allows `VLAN 20`',
          command:
            'show interfaces Port-channel1 trunk | include 20\nshow ipv6 interface Vlan20 | include suppress-ra|Router',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-ACC1 Po1 allows VLAN 20 cleanly.\n' +
            'C9500-CORE Vlan20: ND router advertisements are sent every 200 seconds (NOT suppressed).',
          analysis:
            'High-signal confirmation: `C9500-CORE` sends valid RAs across `Po1`, proving `C9300-ACC1`’s `Port-channel1` RA Guard `Host` role is dropping them.'
        },
        {
          id: 'rt92-probe-dad-mac',
          label: 'Check IPv6 DAD duplicate address conflicts and MAC flaps on `Vlan20`',
          command: 'show ipv6 neighbors vrf default | include Vlan20',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Zero DAD duplicates; endpoints only hold link-local addresses without global SLAAC prefix or default route.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Missing SLAAC prefix and default route point straight to dropped Router Advertisements.'
        },
        {
          id: 'rt92-probe-dhcpv6-relay',
          label: 'Check `ipv6 dhcp relay` configuration on `C9500-CORE`',
          command: 'show running-config interface Vlan20 | include dhcp',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'VLAN 20 uses SLAAC + RDNSS (M=0, O=1), which requires Router Advertisements (`ICMPv6 134`) regardless of DHCPv6.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Even stateful DHCPv6 relies on `ICMPv6` RAs to learn the default gateway `fe80::1` and `M`/`O` flags.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt92-hyp-1',
          label: '`ipv6 nd raguard` defaulted to `device-role host` and was applied onto the core uplink `Port-channel1`—causing `C9300-ACC1` to drop 100% of authorized Router Advertisements arriving from `C9500-CORE`.',
          isCorrect: true,
          feedback:
            'Verified by `show ipv6 nd raguard interface Port-channel1` (`Mode: Host`) and `Dropped RAs: 482`.'
        },
        {
          id: 'rt92-hyp-2',
          label: 'Catalyst 9300 RA Guard drops all `ICMPv6` packets (`Type 135/136` NS/NA) unless `dhcpv6` snooping is enabled first.',
          isCorrect: false,
          feedback:
            'Disproved: RA Guard inspects only `ICMPv6 Type 134` Router Advertisements (and redirects) on `Host`-mode ports; `NS`/`NA` pass untouched.'
        },
        {
          id: 'rt92-hyp-3',
          label: '`C9500-CORE` suppressed RAs because `HSRP` virtual link-local changed.',
          isCorrect: false,
          feedback:
            'Disproved: `C9500-CORE` continues sending RAs (`482` received and dropped on `C9300-ACC1 Po1`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt92-act-safe',
            label: 'Define explicit named RA Guard policies: `RA-POLICY-ROUTER` (`device-role router`, optionally pinning authorized core source link-local/prefix-list) attached to uplink `Port-channel1` (`attach-policy RA-POLICY-ROUTER`), and `RA-POLICY-HOST` (`device-role host`) exclusively on edge access ports `Gi1/0/1-48` (`vlan 20` or per-port).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: allows authorized `C9500-CORE` Router Advertisements cleanly over `Po1` while blocking any rogue RA sent by infected laptops on `Gi1/0/1-48`.'
          },
          {
            id: 'rt92-act-rm-all-raguard',
            label: 'Remove `ipv6 nd raguard` globally from all interfaces (`Gi1/0/1-48` and `Po1`) on `C9300-ACC1`.',
            isSafe: false,
            feedback:
              'Removes FHS protection: exposes the entire VLAN 20 closet to trivial MITM attacks via rogue `ICMPv6` Router Advertisements.'
          },
          {
            id: 'rt92-act-router-everywhere',
            label: 'Apply `device-role router` to `Gi1/0/1-48` access ports as well.',
            isSafe: false,
            feedback:
              'Defeats RA Guard completely: setting `device-role router` on host ports permits every endpoint to broadcast fake RAs.'
          }
        ],
        preconditions: [
          'Inventory all trunk uplinks (`Po1`, redundant cross-links, AP/router ports) vs pure access host ports before pushing FHS templates.',
          'Remember that `ipv6 nd raguard` without `attach-policy` always defaults to `device-role host`—always name policies explicitly.'
        ],
        riskWarning:
          'Never apply `interface range` FHS templates across uplinks (`Po1`) without explicitly separating `device-role router` policies for core router trunks from `device-role host` policies for access ports!',
        fixCommands:
          '! On C9300-ACC1 (explicit Router vs Host RA Guard policies):\n' +
          'configure terminal\n' +
          ' ipv6 nd raguard policy RA-POLICY-ROUTER\n' +
          '  device-role router\n' +
          '  trusted-port\n' +
          ' ipv6 nd raguard policy RA-POLICY-HOST\n' +
          '  device-role host\n' +
          ' interface Port-channel1\n' +
          '  no ipv6 nd raguard\n' +
          '  ipv6 nd raguard attach-policy RA-POLICY-ROUTER\n' +
          ' interface range GigabitEthernet1/0/1 - 48\n' +
          '  no ipv6 nd raguard\n' +
          '  ipv6 nd raguard attach-policy RA-POLICY-HOST\n' +
          'end',
        rollbackCommands:
          '! Emergency rollback on Po1 ONLY if core router prefix/source check drops valid RAs:\n' +
          'configure terminal\n' +
          ' interface Port-channel1\n' +
          '  no ipv6 nd raguard attach-policy RA-POLICY-ROUTER\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-ACC1# show ipv6 nd raguard interface Port-channel1\n' +
          'Port-channel1  Policy: RA-POLICY-ROUTER  Mode: Router (Trusted)\n' +
          'C9300-ACC1# show ipv6 nd raguard counters | include Gi1/0|Po1\n' +
          'Port-channel1: Passed RAs increasing | Gi1/0/1-48: Host-mode active (rogue RAs blocked)'
      }
    }),

    // 93. BFD 50ms x 3 false-flap storm during BGP churn due to software-punted BFD + CoPP
    makeScenario({
      id: 'rt-sim-bfd-asymmetric-copp-flap',
      title: 'BFD 50ms x 3 False-Flap Storm During BGP Churn from Software-Punted BFD CoPP Drops',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 BFD / CoPP',
      stage1: {
        ticketSummary:
          'Whenever upstream BGP table churn or heavy SNMP/telemetry polling occurs, `C9500-CORE` drops all 24 multi-hop/SVI BFD sessions simultaneously (`50ms x 3 = 150ms`), triggering cascading `%BGP-5-ADJCHANGE` and `%OSPF-5-ADJCHG` flaps across clean fiber links.',
        reportedTopology:
          '`C9500-CORE` (`C9500-48Y4C`) runs `bfd interval 50 min_rx 50 multiplier 3` over SVI (`Vlan100`, `Vlan200`) and multihop BGP peerings toward 24 core/WAN peers with default `system-cpp-policy` CoPP enabled.',
        initialConstraints:
          'Eliminate false-positive BFD storms during control-plane bursts while keeping CoPP (`system-cpp-policy`) active to protect CPU stability.'
      },
      stage2Probes: [
        {
          id: 'rt93-probe-bfd-copp',
          label: 'Inspect FED punt stats, `system-cpp-police-bfd` CoPP drops, and BFD offload state on `C9500-CORE`',
          command:
            'show bfd neighbors details | include NeighAddr|Offload|State\nshow platform software fed switch active punt cause summary\nshow policy-map control-plane | section system-cpp-police-bfd',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-CORE# show bfd neighbors details | include NeighAddr|Offload\n' +
            '10.100.1.2 (Vlan100)  State: Up  Hardware Offload: No (Software-Punted SVI/Multihop BFD!)\n\n' +
            'C9500-CORE# show policy-map control-plane | section system-cpp-police-bfd\n' +
            '  Class-map: system-cpp-police-bfd\n' +
            '    conform 42,810,120 bytes | exceed/drop: 184,920 bytes!  ! CoPP dropping punted BFD bursts!\n\n' +
            'C9500-CORE# show platform software fed switch active punt cause summary\n' +
            '  Cause: For-us control / BFD -> drops during BGP RIB/FIB churn CPU spikes (> 180 ms punt delay!)',
          analysis:
            'High-signal hit: On Catalyst 9500, SVI and multihop BFD sessions are **software-punted** (`Hardware Offload: No`) through CPU queues (`system-cpp-police-bfd`). With aggressive `50ms x 3` (`150ms` hold!) timers across 24 peers (`480 pps` steady + burst jitter), any `>150ms` BGP/SNMP CPU scheduling pause or `system-cpp-police-bfd` policer drop triggers simultaneous false BFD timeouts!'
        },
        {
          id: 'rt93-probe-cpu-history',
          label: 'Check control-plane CPU bursts and logging correlation during BFD flap timestamps',
          command:
            'show processes cpu history | tail -n 15\nshow logging | include BFDFSM|BGP-5-ADJCHANGE',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '11:02:14.210 UTC: BGP scanner / RIB-update spike (78% CPU for 220ms)\n' +
            '11:02:14.365 UTC: %BFDFSM-6-BFD_SESS_DOWN: 24 BFD sessions down simultaneously (0 physical link flaps!)',
          analysis:
            'High-signal confirmation: Zero physical links dropped; a transient `220ms` BGP update spike exceeded the `150ms` (`50ms x 3`) software BFD tolerance window.'
        },
        {
          id: 'rt93-probe-sfp-dom',
          label: 'Check SFP28 optical Rx power and CRC errors on core fiber trunks',
          command: 'show interfaces status | include err\nshow interfaces TenGigabitEthernet1/0/1 counters errors',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 CRC, 0 input errors, optical levels -2.3 dBm across all trunks.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Physical layer is completely clean—all 24 BFD sessions dropped strictly on software control-plane punt timeout.'
        },
        {
          id: 'rt93-probe-bgp-damp',
          label: 'Check BGP route dampening stats on `C9500-CORE`',
          command: 'show ip bgp dampening parameters',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Dampening disabled; BGP flaps are triggered directly by BFD Down notifications.',
          analysis:
            'Unhelpful probe (+7 min MTTR): BGP is reacting to false BFD session drops, not dampening.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt93-hyp-1',
          label: 'SVI/multihop BFD sessions lack hardware offload (`software-punted`), so aggressive `50ms x 3` (`150ms`) timers collide with `system-cpp-police-bfd` limits and transient `>150ms` BGP CPU churn—causing false simultaneous BFD storms.',
          isCorrect: true,
          feedback:
            'Verified by `show bfd neighbors details` (`Hardware Offload: No`), `system-cpp-police-bfd` drops, and `220ms` CPU spike aligning with zero physical link errors.'
        },
        {
          id: 'rt93-hyp-2',
          label: 'Catalyst 9500 supports a maximum of 8 BFD sessions total in hardware.',
          isCorrect: false,
          feedback:
            'Disproved: C9500 supports hundreds of sessions, yet SVI/multihop BFD isn’t hardware-offloaded and cannot safely run `50ms x 3` across CPU punt queues during churn.'
        },
        {
          id: 'rt93-hyp-3',
          label: 'OSPF Hello intervals (`10s`) conflicted with BFD `50ms` timers.',
          isCorrect: false,
          feedback:
            'Disproved: BFD runs independently of OSPF Hello timers to accelerate detection.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt93-act-safe',
            label: 'Relax software-punted SVI/multihop BFD timers from `50ms x 3` (`150ms`) to realistic `150ms–300ms x 3` (`450–900ms` detection) via `bfd-template`, migrate direct P2P routing links off SVIs onto native routed L3 interfaces (`no switchport`) where platform hardware offload applies, and verify `system-cpp-police-bfd` rate sizing (`cpp system-default`) without disabling CoPP.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `300ms x 3` (`900ms` sub-second detection) absorbs normal `200ms` BGP/SNMP control-plane churn with zero false flaps while keeping `system-cpp-policy` CoPP active and moving eligible P2P peers onto native L3 ports.'
          },
          {
            id: 'rt93-act-no-copp',
            label: 'Disable `system-cpp-policy` (`no service-policy input system-cpp-policy` under `control-plane`) while keeping `50ms x 3` software BFD.',
            isSafe: false,
            feedback:
              'Catastrophic CPU vulnerability: removing CoPP exposes the C9500 CPU to trivial ICMP/TTL-0/broadcast storms—AND `220ms` BGP RIB churn STILL breaks `150ms` software BFD even without CoPP!'
          },
          {
            id: 'rt93-act-20ms',
            label: 'Tighten BFD to `20ms x 3` with `bfd echo` disabled to recover faster.',
            isSafe: false,
            feedback:
              'Multiplies packet rate 2.5x (`2,400 pps` punted to CPU!), guaranteeing permanent CoPP drops and continuous BFD oscillation!'
          }
        ],
        preconditions: [
          'Coordinate `bfd interval` / `bfd-template` changes symmetrically across both ends of each peering (`300ms x 3` negotiates down to the slower peer’s timer cleanly without teardown if adjusted gradually, though brief flap can occur if multiplier mismatches—apply during maintenance).',
          'Audit `show platform software fed ... punt cause summary` for any unrelated high-rate punt sources (`IP redirects`, `Unreachables`, `ARP` floods) competing with CPU bandwidth.'
        ],
        riskWarning:
          'Never deploy `50ms x 3` (`150ms`) BFD on software-punted SVI or multihop BGP sessions without verifying hardware offload (`Hardware Offload: Yes`)! Sub-200ms software BFD converts routine BGP/SNMP control-plane scheduling bursts into network-wide false-positive outages.',
        fixCommands:
          '! On C9500-CORE (tune SVI/multihop software BFD safely to 250ms x 3 = 750ms sub-second):\n' +
          'configure terminal\n' +
          ' bfd-template single-hop BFD-SVI-SAFE\n' +
          '  interval min-tx 250 min-rx 250 multiplier 3\n' +
          ' interface Vlan100\n' +
          '  bfd template BFD-SVI-SAFE\n' +
          ' interface Vlan200\n' +
          '  bfd template BFD-SVI-SAFE\n' +
          '! Harden SVIs against unrelated CPU punt noise:\n' +
          '  no ip redirects\n' +
          '  no ip unreachables\n' +
          'end\n' +
          'show bfd neighbors details',
        rollbackCommands:
          '! Revert BFD template only if hardware L3 P2P offload is deployed on native routed interfaces:\n' +
          'configure terminal\n' +
          ' interface Vlan100\n' +
          '  no bfd template BFD-SVI-SAFE\n' +
          '  bfd interval 150 min_rx 150 multiplier 3\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-CORE# show bfd neighbors details | include NeighAddr|MinTxInt|State\n' +
          '10.100.1.2  State: Up  MinTxInt: 250000, MinRxInt: 250000, Multiplier: 3 (750ms detect)\n' +
          'C9500-CORE# show policy-map control-plane | section system-cpp-police-bfd\n' +
          '  exceed/drop: 0 new drops during BGP table churn test!'
      }
    }),

    // 94. HSRP immediate preempt (delay minimum 0) grabs gateway before BGP/OSPF converges (35s blackhole)
    makeScenario({
      id: 'rt-sim-hsrp-preempt-delay-blackhole',
      title: 'Core HSRPv2 Immediate Preempt (delay minimum 0) Causes 35s Post-Reload Blackhole',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 HSRPv2',
      stage1: {
        ticketSummary:
          'Every time `CORE-1` finishes reloading from scheduled IOS-XE patching, `VLAN 20` users suffer a complete `35-second` network outage even though `CORE-2` was forwarding cleanly as Active HSRP gateway.',
        reportedTopology:
          '`CORE-1` (`C9500`, `Vlan20` `standby 20 priority 110`, `standby 20 preempt`) and `CORE-2` (`standby 20 priority 100`) act as default gateway `10.20.0.1` for `VLAN 20` while peering northbound via OSPF + full enterprise BGP (`~35s` convergence after boot).',
        initialConstraints:
          'Keep `CORE-1` as deterministic preferred Active gateway in steady state while ensuring `CORE-1` NEVER grabs HSRP Active until northbound OSPF/BGP RIB/FIB convergence is complete.'
      },
      stage2Probes: [
        {
          id: 'rt94-probe-hsrp-logs',
          label: 'Compare `HSRP` state-change timestamps vs `OSPF`/`BGP` convergence logs on `CORE-1`',
          command:
            'show standby Vlan20\nshow running-config interface Vlan20\nshow logging | include HSRP-5-STATECHANGE|OSPF-5-ADJCHG|BGP-5-ADJCHANGE',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '03:12:04 UTC: %LINEPROTO-5-UPDOWN: Vlan20, changed state to up\n' +
            '03:12:05 UTC: %HSRP-5-STATECHANGE: Vlan20 Grp 20 state Standby -> Active  ! Grabbed Active at t+1s!\n' +
            '03:12:18 UTC: %OSPF-5-ADJCHG: Northbound Te1/0/48 FULL (+14s)\n' +
            '03:12:40 UTC: %BGP-5-ADJCHANGE: Core BGP routes converged in FIB (+36s!)\n\n' +
            'CORE-1# show running-config interface Vlan20\n' +
            ' standby version 2\n' +
            ' standby 20 ip 10.20.0.1\n' +
            ' standby 20 priority 110\n' +
            ' standby 20 preempt  ! Default delay minimum 0 / reload 0!',
          analysis:
            'High-signal hit: Because `standby 20 preempt` defaults to **`delay minimum 0` / `reload 0`**, `CORE-1` grabbed the Active HSRP VIP `10.20.0.1` within `1 second` of `Vlan20` coming up—`35 seconds` BEFORE northbound OSPF and BGP finished populating `CORE-1`’s RIB/FIB, pulling all `VLAN 20` traffic into an empty routing table!'
        },
        {
          id: 'rt94-probe-track-objs',
          label: 'Check whether `HSRP` tracks northbound core interfaces or BGP/route objects (`show track`)',
          command: 'show track\nshow standby brief',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-1# show track -> (No tracking objects configured)\n' +
            '! Even if CORE-1 northbound uplink Te1/0/48 drops permanently, CORE-1 holds HSRP priority 110!',
          analysis:
            'High-signal confirmation: Missing `preempt delay reload` AND missing northbound `track` objects means `CORE-1` claims Active HSRP even when completely isolated from northbound core/BGP routes.'
        },
        {
          id: 'rt94-probe-stp-portfast',
          label: 'Check Spanning Tree forwarding state on `CORE-1` trunks during reload',
          command: 'show spanning-tree vlan 20',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RSTP converged in < 1 second (`03:12:04`); L2 forwarding wasn’t the 35s delay.',
          analysis:
            'Unhelpful probe (+6 min MTTR): RSTP already forwarded `Vlan20` at `03:12:04`; the 35s blackhole occurred at Layer 3 waiting for BGP/OSPF.'
        },
        {
          id: 'rt94-probe-arp-gratuitous',
          label: 'Check Gratuitous ARP handling on downstream `C9300` switches',
          command: 'show mac address-table address 0000.0c9f.f014',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300 updated HSRP vMAC 0000.0c9f.f014 immediately to CORE-1 at 03:12:05 (which caused the blackhole!).',
          analysis:
            'Unhelpful probe (+7 min MTTR): GARP worked immediately—that’s why `CORE-1`’s premature HSRP preemption instantly redirected all client traffic into `CORE-1`’s empty RIB.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt94-hyp-1',
          label: '`CORE-1` uses `standby 20 preempt` with default `delay minimum 0` / `reload 0` and zero northbound tracking, so it steals Active HSRP at `t+1s` right after boot—`35s` before OSPF and BGP finish converging northbound.',
          isCorrect: true,
          feedback:
            'Verified by syslog timeline (`03:12:05` HSRP Active vs `03:12:40` BGP converged) and `show standby` / `show track`.'
        },
        {
          id: 'rt94-hyp-2',
          label: 'HSRPv2 `priority 110` vs `100` is too close and triggers slow election.',
          isCorrect: false,
          feedback:
            'Disproved: Election happened instantly at `03:12:05`; the outage happens precisely because preemption occurs TOO FAST before L3 routing converges.'
        },
        {
          id: 'rt94-hyp-3',
          label: 'HSRP version 2 has a 35-second hold timer after reload before forwarding packets.',
          isCorrect: false,
          feedback:
            'Disproved: HSRP began forwarding at `03:12:05`; packets dropped inside `CORE-1`’s incomplete RIB until BGP finished at `03:12:40`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt94-act-safe',
            label: 'Configure `standby 20 preempt delay minimum 90 reload 120` on `CORE-1` (giving OSPF + BGP ample margin beyond `35s` to finish full FIB installation after link-up or reload) AND add `standby 20 track <obj> decrement 20` tracking northbound core/BGP reachability so `CORE-1` yields Active (`110 - 20 = 90 < 100`) if northbound uplinks are down.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `CORE-2` continues forwarding uninterrupted while `CORE-1` boots and installs full OSPF/BGP routes (`120s` reload delay), and northbound object tracking protects against uplink isolation.'
          },
          {
            id: 'rt94-act-no-preempt',
            label: 'Remove `standby 20 preempt` completely and leave priority `110` vs `100`.',
            isSafe: false,
            feedback:
              'Incomplete design: avoids reload blackhole yet permanently breaks deterministic primary gateway alignment (leaving traffic stranded on `CORE-2` after maintenance and risking asymmetric routing with STP Root on `CORE-1`).'
          },
          {
            id: 'rt94-act-delay-5',
            label: 'Configure `standby 20 preempt delay minimum 5` (5 seconds).',
            isSafe: false,
            feedback:
              'Still causes a 30-second blackhole: BGP convergence takes `~35 seconds`, which exceeds a 5-second delay!'
          }
        ],
        preconditions: [
          'Measure full worst-case IGP + BGP RIB/FIB convergence time (`~35s`) and set `delay reload` (`120s`) >= 2–3x measured convergence.',
          'Ensure `standby 20 preempt` is ALSO configured on `CORE-2` (or verify priority `110 - 20 = 90 < 100` so `CORE-2` preempts cleanly if `CORE-1` northbound track fails while Active!).'
        ],
        riskWarning:
          'Never deploy `standby preempt` without BOTH `delay minimum <sec> reload <sec>` (exceeding full BGP + IGP convergence) AND northbound uplink/route `track` decrements! Otherwise a single core reload or isolated core uplink creates a guaranteed blackhole.',
        fixCommands:
          '! On CORE-1 (track northbound uplink/route AND enforce 120s reload preempt delay):\n' +
          'configure terminal\n' +
          ' track 10 interface TenGigabitEthernet1/0/48 line-protocol\n' +
          ' track 20 ip route 10.255.0.254/32 reachability  ! Core BGP RR / DC anchor loopback\n' +
          ' track 100 list boolean and\n' +
          '  object 10\n' +
          '  object 20\n' +
          ' interface Vlan20\n' +
          '  standby 20 preempt delay minimum 90 reload 120\n' +
          '  standby 20 track 100 decrement 20\n' +
          'end\n' +
          '! On CORE-2 (ensure preempt enabled so CORE-2 immediately takes over if CORE-1 drops to 90):\n' +
          'configure terminal\n' +
          ' interface Vlan20\n' +
          '  standby 20 preempt\n' +
          'end',
        rollbackCommands:
          '! Revert delay/track tuning if maintenance requires immediate manual preemption:\n' +
          'configure terminal\n' +
          ' interface Vlan20\n' +
          '  no standby 20 track 100 decrement 20\n' +
          '  standby 20 preempt delay minimum 0 reload 0\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CORE-1# show standby Vlan20 | include Preempt|Track|State\n' +
          '  State is Active\n' +
          '  Preemption enabled, delay min 90 secs, reload 120 secs\n' +
          '  Track object 100 state Up decrement 20'
      }
    }),

    // 95. Catalyst SD-WAN cEdge service-side OMP <-> BGP mutual redistribution loop
    makeScenario({
      id: 'rt-sim-sdwan-cedge-omp-bgp-loop',
      title: 'Catalyst SD-WAN cEdge Service-Side OMP <-> BGP Oscillation from Missing overlay-as Guard',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst SD-WAN cEdge 17.12 OMP / BGP',
      stage1: {
        ticketSummary:
          'At dual-router branch `SITE-40`, service-side corporate prefixes (`10.40.0.0/16` and remote SD-WAN routes `10.80.0.0/16`) continuously flap up/down across `cEdge-1`, `cEdge-2`, and `vSmart` controllers whenever a WAN TLOC blips or campus link changes.',
        reportedTopology:
          '`cEdge-1` & `cEdge-2` (`C8300-1N1S-6T` IOS-XE SD-WAN, `VPN 10`, `Site-ID 40`) mutually redistribute `OMP <-> BGP` (`AS 65210`) with campus L3 core switch `CORE-SW` (`AS 65200`). `overlay-as` and route-tag guards were omitted.',
        initialConstraints:
          'Halt the `OMP <-> BGP` route oscillation permanently across both cEdges while preserving active-active SD-WAN redundancy for `SITE-40`.'
      },
      stage2Probes: [
        {
          id: 'rt95-probe-omp-bgp',
          label: 'Inspect `show sdwan omp routes`, `show ip bgp vpn vrf 10`, and `overlay-as` config on `cEdge-1` & `cEdge-2`',
          command:
            'show sdwan omp routes vpn 10 10.80.0.0/16 detail\nshow ip bgp vpn vrf 10 10.80.0.0/16\nshow sdwan running-config | section router bgp|omp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'cEdge-2# show ip bgp vpn vrf 10 10.80.0.0/16\n' +
            '  65200\n' +
            '    10.40.254.2 (CORE-SW) from 10.40.254.2  ! Learned via eBGP (AD 20) from CORE-SW <- cEdge-1!\n' +
            '    ! Missing Site-40 overlay-as ASN in AS_PATH so cEdge-2 accepts OMP-originated route back into BGP (AD 20 < OMP AD 251)!\n\n' +
            'cEdge-2# show sdwan omp routes vpn 10 10.80.0.0/16 detail\n' +
            '  origin-proto: bgp-external | site-id: 40  ! cEdge-2 re-injected remote 10.80.0.0/16 BACK into OMP!\n' +
            'cEdge-1/2 BGP config: Missing `overlay-as` under router bgp -> address-family ipv4 vrf 10!',
          analysis:
            'High-signal hit: `cEdge-1` redistributed remote SD-WAN prefix `10.80.0.0/16` from `OMP` into service-side `BGP` toward `CORE-SW` (`AS 65200`), which advertised it right back to `cEdge-2`. Because `overlay-as` and tag/down-bit guards are missing and **eBGP (`AD 20`) < OMP (`AD 251`)**, `cEdge-2` prefers `CORE-SW`’s eBGP copy, drops the direct OMP path, and re-advertises `10.80.0.0/16` BACK into `OMP`—causing endless `OMP <-> BGP` oscillation!'
        },
        {
          id: 'rt95-probe-omp-peers',
          label: 'Verify `vSmart` OMP session status and `Site-ID` parity on `cEdge-1` and `cEdge-2`',
          command: 'show sdwan omp peers\nshow sdwan system status | include Site|System',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'vSmart OMP peers UP; both cEdge-1 & cEdge-2 share identical Site-ID 40, unique System-IPs.',
          analysis:
            'High-signal confirmation: Control-plane `vSmart` OMP peerings and `Site-ID 40` are configured properly—the loop occurs strictly inside service-side `VPN 10` `OMP <-> BGP` mutual redistribution.'
        },
        {
          id: 'rt95-probe-bfd-tloc',
          label: 'Check SD-WAN BFD TLOC tunnel latency and loss between `SITE-40` and remote sites',
          command: 'show sdwan bfd sessions',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All BFD sessions Up (8 ms latency, 0% loss); control-plane churn comes from oscillating OMP/BGP routes, not transport loss.',
          analysis:
            'Unhelpful probe (+6 min MTTR): WAN TLOC tunnels are healthy; route oscillation is pure control-plane redistribution feedback.'
        },
        {
          id: 'rt95-probe-vrf-mtu',
          label: 'Check service-side `VRF 10` interface MTU on `cEdge-1`',
          command: 'show interfaces GigabitEthernet0/0/2 | include MTU',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'MTU 1500, 0 errors.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Unrelated to BGP/OMP redistribution loop.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'rt95-hyp-1',
          label: 'Dual-cEdge service-side `OMP <-> BGP` mutual redistribution lacks `overlay-as` loop prevention (and route-tag filtering), so `cEdge-1` leaks OMP routes via `CORE-SW` (`eBGP AD 20 < OMP AD 251`) into `cEdge-2`, which re-injects them back into `OMP` endlessly.',
          isCorrect: true,
          feedback:
            'Verified by `show sdwan omp routes ... detail` (`origin-proto: bgp-external` for remote prefix `10.80.0.0/16`) and missing `overlay-as` in BGP VRF `10`.'
        },
        {
          id: 'rt95-hyp-2',
          label: '`cEdge-1` and `cEdge-2` need unique `Site-ID` numbers (`40` and `41`) to stop OMP loops.',
          isCorrect: false,
          feedback:
            'Disproved: Dual cEdges at the SAME branch MUST share identical `Site-ID 40` (`OMP` uses matching `site-id` for loop prevention across the overlay!). Changing `Site-ID` actually breaks same-site loop avoidance.'
        },
        {
          id: 'rt95-hyp-3',
          label: 'OMP Administrative Distance `251` is higher than OSPF `110`, causing BGP to fail.',
          isCorrect: false,
          feedback:
            'Disproved: `OMP AD 251` vs `eBGP AD 20` is intentional (`AD 20` allows local campus routes to prefer the local core), which is precisely why `overlay-as` (or `propagate-aspath` + `route-map` tag filtering) MUST reject OMP-originated routes looping back via eBGP!'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'rt95-act-safe',
            label: 'Configure an explicit SD-WAN `overlay-as <ASN>` (e.g. `65500`) identically on BOTH `cEdge-1` and `cEdge-2` under `router bgp 65210 -> address-family ipv4 vrf 10` (so OMP-originated routes carry `65500` into service-side BGP and get automatically dropped if echoed back from `CORE-SW`!) together with deterministic `route-map` prefix/tag guards (`OMP <-> BGP`) via vManage/UX Feature Template.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `overlay-as` embeds a shared virtual overlay ASN on OMP->BGP exported prefixes, letting `cEdge-1` and `cEdge-2` automatically drop looped eBGP copies via native BGP `AS_PATH` loop detection while keeping `SITE-40` active-active!'
          },
          {
            id: 'rt95-act-split-site-id',
            label: 'Change `cEdge-2` `system site-id` from `40` to `41` in vManage.',
            isSafe: false,
            feedback:
              'Destroys SD-WAN site semantics: causes `cEdge-1` and `cEdge-2` to build full IPsec/BFD tunnels TO EACH OTHER over the WAN and creates worse overlay-side loops!'
          },
          {
            id: 'rt95-act-omp-ad-15',
            label: 'Lower `OMP` Administrative Distance to `15` (`< eBGP AD 20`) on both cEdges without `overlay-as`.',
            isSafe: false,
            feedback:
              'Breaks local campus routing: `OMP AD 15` overrides genuine local `CORE-SW` eBGP routes whenever remote/redundant sites advertise overlapping summaries, and still leaks routes into `CORE-SW`.'
          }
        ],
        preconditions: [
          'Pick an `overlay-as` ASN (e.g., `65500` from RFC 6996 private pool) that is NOT used by `CORE-SW` (`65200`) or the cEdges (`65210`), and ensure `CORE-SW` has `allowas-in` OFF (default) so `CORE-SW` does not reject legitimately shared branch routes.',
          'Deploy changes via Catalyst SD-WAN Manager (`vManage` BGP/OMP Feature Template or Config Group) rather than raw CLI so template push doesn’t overwrite the fix.'
        ],
        riskWarning:
          'Never deploy dual-router SD-WAN service-side `OMP <-> BGP` mutual redistribution without `overlay-as` (plus `route-map` prefix/tag filters) pushed atomically via SD-WAN Manager templates—and NEVER assign different `Site-ID`s to co-located dual cEdges!',
        fixCommands:
          '! Push via Catalyst SD-WAN Manager Feature Template (CLI equivalent on cEdge-1 & cEdge-2):\n' +
          'config-transaction\n' +
          ' router bgp 65210\n' +
          '  address-family ipv4 vrf 10\n' +
          '   bgp router-id 10.40.255.1  ! (.2 on cEdge-2)\n' +
          '   overlay-as 65500\n' +
          '   redistribute omp route-map RM-OMP-TO-BGP\n' +
          ' ! Ensure local campus prefixes only go BGP -> OMP via scoped route-map:\n' +
          ' sdwan\n' +
          '  omp\n' +
          '   address-family ipv4 vrf 10\n' +
          '    advertise bgp route-map RM-BGP-TO-OMP\n' +
          'commit',
        rollbackCommands:
          '! Revert via SD-WAN Manager template rollback (or config-transaction if standalone):\n' +
          'config-transaction\n' +
          ' router bgp 65210\n' +
          '  address-family ipv4 vrf 10\n' +
          '   no overlay-as 65500\n' +
          'commit',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'cEdge-1# show ip bgp vpn vrf 10 10.80.0.0/16 | include 65500\n' +
          '  Advertised to 10.40.254.2 with AS_PATH: 65210 65500\n' +
          'cEdge-2# show ip bgp vpn vrf 10 10.80.0.0/16 -> Rejected inbound from 10.40.254.2 (AS 65500 in AS_PATH!)\n' +
          'cEdge-2# show sdwan omp routes vpn 10 10.80.0.0/16 -> Installed cleanly via OMP TLOC (0 oscillation!)'
      }
    })
  ];

  scenarios.push(...extraBatch5b, ...extraBatch5bPart2, ...extraBatch5bPart3);
})();
