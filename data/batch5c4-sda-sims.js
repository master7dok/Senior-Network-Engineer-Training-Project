/**
 * Batch 5C.4 Cisco SD-Access 4-Stage Branching Troubleshooting Scenarios (Scenarios 191–218)
 * Covers 28 end-to-end IS-IS underlay, LAN Automation, VXLAN-GPO/MTU/QoS/MACsec,
 * LISP Pub/Sub, TrustSec/pxGrid/SXP/TCAM, Border/Fusion/Transit, Fabric Wireless,
 * Industrial IE-3400 Extended Node, brownfield coexistence, and non-fabric trap incidents:
 *   191. sda-sim-isis-underlay-mtu-mismatch   — IS-IS underlay adjacency stuck in INIT (MTU mismatch on P2P link)
 *   192. sda-sim-isis-duplicate-net-loopback  — IS-IS duplicate NET / Loopback0 IP conflict
 *   193. sda-sim-lan-auto-pnp-dhcp-stuck      — LAN Automation PnP discovery stuck (missing DHCP pool / seed conflict)
 *   194. sda-sim-underlay-mtu-1500-vxlan-df   — Underlay MTU 1500 causing VXLAN-GPO DF-bit blackhole for TLS/HTTPS
 *   195. sda-sim-lisp-pubsub-session-down     — LISP Pub/Sub session down between Edge and Control Plane
 *   196. sda-sim-missing-eid-silent-host-sisf — Missing /32 EID registration (silent host / DHCP snooping gap)
 *   197. sda-sim-host-mobility-stale-mapcache — Host mobility stale map-cache after fast laptop roam across Edge switches
 *   198. sda-sim-anycast-gw-mac-mismatch      — Anycast Gateway MAC mismatch / duplicate SVI breaking L3 forwarding
 *   199. sda-sim-lisp-negative-mapreply-action — LISP negative map-reply mis-action (Drop vs Natively-Forward)
 *   200. sda-sim-cp-node-overload-churn       — Control Plane node overload / high CPU from churn
 *   201. sda-sim-vxlan-gpo-asic-drop          — VXLAN-GPO encapsulation drop on incompatible line card / ASIC
 *   202. sda-sim-bum-arp-flood-pim-ssm-broken — BUM / ARP flooding blackhole (underlay multicast PIM/SSM broken)
 *   203. sda-sim-qos-dscp-lost-vxlan-outer    — QoS DSCP remarking lost across VXLAN outer header
 *   204. sda-sim-macsec-vxlan-mtu-overflow    — MACsec + VXLAN MTU overflow on WAN/campus uplink
 *   205. sda-sim-ise-pxgrid-sync-outage       — ISE pxGrid sync outage blocking new TrustSec matrix download
 *   206. sda-sim-sgacl-deny-unknown-sgt-erp   — SGACL deny silently blocking legitimate ERP traffic (unknown SGT)
 *   207. sda-sim-sxp-speaker-listener-down    — SXP speaker/listener down between Edge and Fusion firewall
 *   208. sda-sim-tcam-exhaustion-sgacl-c9300  — TCAM exhaustion from oversized SGACL matrix on Catalyst 9300
 *   209. sda-sim-border-ebgp-stuck-idle       — Border handoff eBGP stuck in Idle (wrong AS/MD5/VRF)
 *   210. sda-sim-border-missing-default-route — Missing 0.0.0.0/0 default route from Internal/External Border
 *   211. sda-sim-shared-services-vrf-leak-loop — Shared Services VRF leak loop / missing DNS return route
 *   212. sda-sim-dual-border-asymmetric-fw-drop — Dual-Border asymmetric return path dropped by stateful Fusion Firewall
 *   213. sda-sim-sda-transit-cp-outage        — SD-Access Transit Control Plane outage breaking multi-site reachability
 *   214. sda-sim-fabric-wireless-rloc-mismatch — Fabric-enabled wireless client passes 802.1X yet zero data (CAPWAP OK, VXLAN RLOC mismatch)
 *   215. sda-sim-fabric-wireless-roam-delay   — Fabric wireless roaming drop (inter-Edge wireless mobility delay)
 *   216. sda-sim-ie3400-rep-ring-vlan-mismatch — Industrial IE-3400 Extended Node REP ring VLAN mismatch isolating PLC
 *   217. sda-sim-brownfield-coexist-proxy-arp — Brownfield L2-to-Fabric coexistence proxy-ARP / DHCP helper outage
 *   218. sda-sim-nonfabric-dns-acl-trap       — Non-fabric root cause trap (endpoint DNS/ACL outage blamed on SD-Access!)
 *
 * Strictly synthetic RFC 1918 / RFC 5737 documentation IPv4 ranges; 100% offline-compatible.
 * All CLI outputs, packet captures, and verification excerpts are simulated (Device tested: 0).
 */
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);

  const makeScenario = (cfg) => ({
    id: cfg.id,
    title: cfg.title,
    severity: cfg.severity,
    vendorDomain: cfg.vendorDomain,
    stage1: cfg.stage1,
    stage2Probes: cfg.stage2Probes,
    stage3Hypotheses: cfg.stage3Hypotheses,
    stage4Remediation: cfg.stage4Remediation
  });

  const batch5c4 = [
    // 191. IS-IS underlay adjacency stuck in INIT (MTU mismatch on P2P link)
    makeScenario({
      id: 'sda-sim-isis-underlay-mtu-mismatch',
      title: 'Fabric Edge Uplink Physically Up Yet IS-IS Underlay Adjacency Stays Stuck in INIT',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / IOS-XE 17.12.x / IS-IS Underlay & Jumbo MTU',
      stage1: {
        ticketSummary:
          'After replacing a failed SFP28 uplink on `FE-B2-03` (`TenGigabitEthernet1/1/1`), the link shows `up/up` yet `FE-B2-03` cannot reach Control Plane `CP-01` (`10.250.0.10`) over the underlay and zero endpoints on Floor 3 register in LISP.',
        reportedTopology:
          '`FE-B2-03 (Lo0 10.250.0.33, Te1/1/1)` <-> `10.250.10.12/30` <-> `INT-DIST-01 (Lo0 10.250.0.2, Te1/0/12)` -> `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Do not lower fabric underlay MTU to `1500` or enable `hello padding` disable as a permanent workaround; preserve VXLAN-GPO jumbo framing (`9100` bytes).'
      },
      stage2Probes: [
        {
          id: 'sda191-probe-isis-nbr',
          label: 'Inspect IS-IS adjacency state and hello padding failures on `FE-B2-03` and `INT-DIST-01`',
          command:
            'show isis neighbors detail\nshow clns interface TenGigabitEthernet1/1/1\nshow interface TenGigabitEthernet1/1/1 | include MTU',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B2-03# show isis neighbors detail\n' +
            'System Id       Type Interface     IP Address      State Holdtime Circuit Id\n' +
            'INT-DIST-01     L2   Te1/1/1       10.250.10.13    INIT  28       00\n' +
            'FE-B2-03# show interface TenGigabitEthernet1/1/1 | include MTU\n' +
            '  MTU 1500 bytes, BW 10000000 Kbit/sec, DLY 10 usec\n' +
            'INT-DIST-01# show interface TenGigabitEthernet1/0/12 | include MTU\n' +
            '  MTU 9100 bytes, BW 10000000 Kbit/sec, DLY 10 usec',
          analysis:
            'High-signal root isolation (+2 min MTTR): IS-IS pads L2 IIH hellos to interface MTU (`clns mtu`). `INT-DIST-01` sends 9100-byte padded hellos that `FE-B2-03` (`MTU 1500`) silently discards, locking adjacency in `INIT`.'
        },
        {
          id: 'sda191-probe-system-mtu',
          label: 'Check global `system mtu` and running config on `FE-B2-03` for manual override',
          command:
            'show system mtu\nshow running-config interface TenGigabitEthernet1/1/1',
          signal: 'medium',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B2-03# show system mtu\n' +
            'Global Ethernet MTU is 9100 bytes.\n' +
            'FE-B2-03# show running-config interface TenGigabitEthernet1/1/1\n' +
            'interface TenGigabitEthernet1/1/1\n' +
            ' no switchport\n' +
            ' ip address 10.250.10.14 255.255.255.252\n' +
            ' ip router isis\n' +
            ' mtu 1500\n' +
            ' clns mtu 1500\n' +
            ' isis network point-to-point',
          analysis:
            'Supporting confirmation (+3 min MTTR): Global system MTU is `9100`, but an explicit legacy interface-level `mtu 1500` and `clns mtu 1500` were pasted during SFP replacement.'
        },
        {
          id: 'sda191-probe-lisp-session',
          label: 'Dump `show lisp session` on `CP-01` before verifying underlay routing',
          command: 'show lisp session | include 10.250.0.33',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CP-01# show lisp session | include 10.250.0.33\n' +
            '10.250.0.33  Down  Never  00:00:00  0  (No route to host)',
          analysis:
            'Low-signal detour (+6 min MTTR): LISP cannot come up without underlay Loopback0 reachability. Always verify Layer 1/2 MTU and IS-IS adjacency state before inspecting overlay control planes.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda191-hyp-1',
          label: 'Interface-level `mtu 1500` / `clns mtu 1500` on `FE-B2-03` `Te1/1/1` mismatches `INT-DIST-01` (`9100`), causing padded IS-IS hellos to drop and holding adjacency in `INIT`.',
          isCorrect: true,
          feedback:
            'Exact match: `show isis neighbors` stuck in `INIT` with `MTU 1500` vs `MTU 9100` is classic IS-IS hello-padding mismatch on Catalyst 9300/9500 SD-Access P2P links.'
        },
        {
          id: 'sda191-hyp-2',
          label: 'IS-IS Level-1 vs Level-2 area mismatch caused by wrong `net` address on `INT-DIST-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `INT-DIST-01` already forms `L2` adjacencies with other Edge nodes, and the link MTU mismatch directly explains dropped IIH packets.'
        },
        {
          id: 'sda191-hyp-3',
          label: 'Catalyst Center pushed an invalid LISP authentication key to `FE-B2-03`.',
          isCorrect: false,
          feedback:
            'Disproved: The outage begins in the underlay (`IS-IS INIT`), long before LISP Pub/Sub authentication runs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda191-act-safe',
            label: 'Remove the stray `mtu 1500` and `clns mtu 1500` overrides on `FE-B2-03` `Te1/1/1` so it matches `9100` on `INT-DIST-01`, verify IS-IS transitions to `UP`, then confirm Loopback0 ping (`size 8972 df-bit`) and LISP Pub/Sub `Up`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores symmetric `9100`-byte underlay MTU required for both IS-IS padded hellos and VXLAN-GPO encapsulation.'
          },
          {
            id: 'sda191-act-no-pad',
            label: 'Apply `no isis hello padding` on both ends so IS-IS comes up while leaving `FE-B2-03` at `MTU 1500`.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: hides the MTU mismatch so IS-IS goes `UP`, only to silently blackhole VXLAN-GPO jumbo packets and TLS sessions across the data plane.'
          },
          {
            id: 'sda191-act-lower-core',
            label: 'Lower `INT-DIST-01` `Te1/0/12` MTU to `1500` to match `FE-B2-03`.',
            isSafe: false,
            feedback:
              'Violates constraint: introduces fragmentation/DF-bit blackholes for VXLAN-GPO overlay frames (1500-byte payload + 50–54 bytes encapsulation).'
          }
        ],
        preconditions: [
          'Confirm global `system mtu` is `9100` on both `FE-B2-03` and `INT-DIST-01`.',
          'Check optical transport/patch path supports at least `9100`–`9216` bytes end-to-end.'
        ],
        riskWarning:
          'Changing interface MTU on an active Catalyst 9300/9500 uplink can briefly bounce the IS-IS adjacency and reconverge ECMP traffic (~1–2 seconds with BFD).',
        fixCommands:
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  no mtu 1500\n' +
          '  no clns mtu 1500\n' +
          '  mtu 9100\n' +
          '  clns mtu 9100\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  mtu 1500\n' +
          '  clns mtu 1500\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B2-03# show isis neighbors\n' +
          'System Id       Type Interface     IP Address      State Holdtime Circuit Id\n' +
          'INT-DIST-01     L2   Te1/1/1       10.250.10.13    UP    27       00\n' +
          'FE-B2-03# ping 10.250.0.10 source Loopback0 size 8972 df-bit\n' +
          'Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms\n' +
          'FE-B2-03# show lisp session | include 10.250.0.10\n' +
          '10.250.0.10  Up  00:01:14  00:00:55  2',
        preventionSummary:
          'Enforce `mtu 9100` / `clns mtu 9100` via Catalyst Center underlay templates and pre-cutover compliance audits; never bypass IS-IS hello padding in SD-Access fabrics.'
      }
    }),

    // 192. IS-IS duplicate NET / Loopback0 IP conflict
    makeScenario({
      id: 'sda-sim-isis-duplicate-net-loopback',
      title: 'Intermittent Packet Loss and Flapping Routes Across Two New Fabric Edge Switches',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / IS-IS Underlay / NET System ID & RLOC Uniqueness',
      stage1: {
        ticketSummary:
          'After manually staging two Catalyst 9300 Edge switches (`FE-B4-01` and `FE-B4-02`) from a cloned config snippet, both drop every few seconds from `CP-01` and Building 4 clients experience random disconnects.',
        reportedTopology:
          '`FE-B4-01 (Lo0 10.250.0.41)` & `FE-B4-02 (Lo0 10.250.0.41)` -> `INT-DIST-02` -> `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Preserve Building 4 endpoint uptime on `FE-B4-01`; re-address only the mistakenly cloned switch `FE-B4-02` via approved IPAM pool.'
      },
      stage2Probes: [
        {
          id: 'sda192-probe-isis-log',
          label: 'Inspect syslog and IS-IS database on `INT-DIST-02` and both Edge switches',
          command:
            'show logging | include IS-IS|DUPLICATE|NET|SYSD\nshow running-config | section router isis\nshow ip interface brief | include Loopback0',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'INT-DIST-02# show logging | include IS-IS|DUPLICATE\n' +
            '*Dec 19 09:02:11.404: %CLNS-4-SYSID_CONFLICT: Duplicate system ID 0102.5000.0041 detected on Te1/0/21 and Te1/0/22\n' +
            'FE-B4-01# show running-config | section router isis\n' +
            ' net 49.0001.0102.5000.0041.00\n' +
            'FE-B4-02# show running-config | section router isis\n' +
            ' net 49.0001.0102.5000.0041.00\n' +
            'FE-B4-02# show ip interface brief | include Loopback0\n' +
            'Loopback0  10.250.0.41  YES manual  up  up',
          analysis:
            'High-signal isolation (+2 min MTTR): Both `FE-B4-01` and `FE-B4-02` share identical Loopback0 IP `10.250.0.41` AND identical IS-IS NET `49.0001.0102.5000.0041.00`, causing constant LSP purge/sequence-number wars and RLOC blackholing.'
        },
        {
          id: 'sda192-probe-lisp-rloc',
          label: 'Check LISP Map-Server RLOC registrations from `10.250.0.41` on `CP-01`',
          command: 'show lisp instance-id 4099 ipv4 server | include 10.250.0.41',
          signal: 'medium',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CP-01# show lisp instance-id 4099 ipv4 server | include 10.250.0.41\n' +
            '10.250.0.41  site-name=FE-B4  uptime=00:00:04  last-reset=00:00:03  (TCP RST / duplicate peer)',
          analysis:
            'Supporting evidence (+3 min MTTR): Both switches establish LISP Pub/Sub sessions sourced from the exact same RLOC (`10.250.0.41`), repeatedly resetting each other.'
        },
        {
          id: 'sda192-probe-poe',
          label: 'Inspect PoE budget and power supply health on `FE-B4-02`',
          command: 'show power inline\nshow env power',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B4-02# show env power\n' +
            'SW  PID                 Serial#     Status           Sys Pwr  PoE Pwr\n' +
            '1A  PWR-C1-1100WAC-P    FOC0000112  OK               Good     Good',
          analysis:
            'Unhelpful probe (+6 min MTTR): Hardware power is healthy; rapid control-plane resets from identical IP/NET are purely logical.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda192-hyp-1',
          label: 'Manual config cloning gave `FE-B4-02` the exact same Loopback0 IP (`10.250.0.41`) and IS-IS NET (`49.0001.0102.5000.0041.00`) as `FE-B4-01`, causing LSP conflicts and RLOC session collisions.',
          isCorrect: true,
          feedback:
            'Confirmed by `%CLNS-4-SYSID_CONFLICT` on `INT-DIST-02` and identical Loopback0/NET values on both Edge switches.'
        },
        {
          id: 'sda192-hyp-2',
          label: 'Duplicate MAC address on the uplink SFP transceivers caused CAM flapping.',
          isCorrect: false,
          feedback:
            'Disproved: Uplinks are routed L3 P2P interfaces (`no switchport`), and the syslog explicitly reports an IS-IS system ID collision.'
        },
        {
          id: 'sda192-hyp-3',
          label: 'IS-IS overload-bit was accidentally set on `INT-DIST-02`.',
          isCorrect: false,
          feedback:
            'Disproved: Overload-bit prevents transit routing through a node; it does not produce duplicate system ID warnings or flapping LISP sessions.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda192-act-safe',
            label: 'Allocate unique Loopback0 `10.250.0.42/32` and matching unique IS-IS NET `49.0001.0102.5000.0042.00` to `FE-B4-02`, clear IS-IS neighbors on `FE-B4-02`, then re-sync `FE-B4-02` in Catalyst Center inventory and verify both RLOCs register independently.',
            isSafe: true,
            feedback:
              'Correct fix: isolates the mistakenly cloned switch with a unique Loopback0 RLOC and IS-IS System ID while leaving `FE-B4-01` untouched.'
          },
          {
            id: 'sda192-act-shutdown-b401',
            label: 'Keep `FE-B4-01` shut down permanently and migrate its cables to `FE-B4-02`.',
            isSafe: false,
            feedback:
              'Violates operational constraint: causes unnecessary outage on healthy `FE-B4-01` instead of fixing the cloned identity on `FE-B4-02`.'
          },
          {
            id: 'sda192-act-change-area',
            label: 'Change only the IS-IS area prefix on `FE-B4-02` from `49.0001` to `49.0002` while keeping `10.250.0.41` and System ID `0102.5000.0041`.',
            isSafe: false,
            feedback:
              'Broken fix: L2 IS-IS still requires globally unique System IDs, and duplicate Loopback0 `10.250.0.41` still breaks LISP/VXLAN RLOC uniqueness.'
          }
        ],
        preconditions: [
          'Reserve `10.250.0.42/32` in IPAM and confirm zero ARP/routing hits across `10.250.0.0/24`.',
          'Schedule a brief console-backed maintenance window for `FE-B4-02` since changing Loopback0 drops its SSH/management session.'
        ],
        riskWarning:
          'Editing `router isis` NET on a live node restarts the IS-IS process and bounces all adjacencies on `FE-B4-02`. Always perform via console or out-of-band management.',
        fixCommands:
          '! On FE-B4-02 ONLY (via console / OOB):\n' +
          'configure terminal\n' +
          ' interface Loopback0\n' +
          '  ip address 10.250.0.42 255.255.255.255\n' +
          ' router isis\n' +
          '  no net 49.0001.0102.5000.0041.00\n' +
          '  net 49.0001.0102.5000.0042.00\n' +
          'end\n' +
          'clear isis *\n' +
          'write memory',
        rollbackCommands:
          '! Only if FE-B4-02 must be isolated pending re-onboarding:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'INT-DIST-02# show isis neighbors\n' +
          'System Id       Type Interface     IP Address      State Holdtime Circuit Id\n' +
          'FE-B4-01        L2   Te1/0/21      10.250.10.41    UP    29       00\n' +
          'FE-B4-02        L2   Te1/0/22      10.250.10.45    UP    28       00\n' +
          'CP-01# show lisp session | include 10.250.0.4\n' +
          '10.250.0.41  Up  00:08:12  00:00:52  2\n' +
          '10.250.0.42  Up  00:01:05  00:00:58  2',
        preventionSummary:
          'Always onboard new fabric nodes via LAN Automation or parameterized Jinja/Terraform templates tied to IPAM—never copy-paste running configs containing Loopback0 or IS-IS `net` stanzas.'
      }
    }),

    // 193. LAN Automation PnP discovery stuck (missing DHCP pool / seed conflict)
    makeScenario({
      id: 'sda-sim-lan-auto-pnp-dhcp-stuck',
      title: 'LAN Automation Session Hangs at "In Progress" with Zero New Switches Discovered',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center / LAN Automation / PnP & DHCP Pool',
      stage1: {
        ticketSummary:
          'During Building 5 expansion, two factory-reset Catalyst 9300 switches connected to Seed switch `SEED-CORE-01` (`Te1/0/10–11`) never appear in Catalyst Center (`10.250.1.10`) LAN Automation discovery log after 25 minutes.',
        reportedTopology:
          '`New C9300 (factory default)` -> `SEED-CORE-01 (Lo0 10.250.0.1)` -> `Catalyst Center (10.250.1.10)`. LAN Automation pool: `10.250.250.0/24`.',
        initialConstraints:
          'Do not manually configure IS-IS/Loopback0 on the new switches; resolve the automated PnP discovery failure cleanly without disturbing existing production VLANs on `SEED-CORE-01`.'
      },
      stage2Probes: [
        {
          id: 'sda193-probe-seed-dhcp',
          label: 'Inspect temporary LAN Automation DHCP pool, Option 43, and bindings on `SEED-CORE-01`',
          command:
            'show running-config | section ip dhcp pool\nshow ip dhcp binding\nshow ip route 10.250.250.0 255.255.255.0',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'SEED-CORE-01# show running-config | section ip dhcp pool\n' +
            'ip dhcp pool pnp_device_pool\n' +
            ' network 10.250.250.0 255.255.255.0\n' +
            ' default-router 10.250.250.1\n' +
            ' option 43 ascii "5A1D;B2;K4;I10.250.1.10;J80"\n' +
            'SEED-CORE-01# show ip dhcp binding\n' +
            'IP address       Client-ID/Hardware addr   Lease expiration   Type\n' +
            '! (0 active bindings)\n' +
            'SEED-CORE-01# show ip interface brief | include Vlan1\n' +
            'Vlan1   unassigned   YES unset   administratively down   down\n' +
            'SEED-CORE-01# show running-config interface Te1/0/10\n' +
            'interface TenGigabitEthernet1/0/10\n' +
            ' switchport access vlan 999\n' +
            ' switchport mode access\n' +
            ' shutdown',
          analysis:
            'High-signal isolation (+2 min MTTR): The seed ports `Te1/0/10–11` are in dead `VLAN 999` and `Vlan1` is down, AND notice Option 43 uses `J80` (HTTP) instead of HTTPS `J443` when Catalyst Center enforces TLS PnP (`5A1D;B2;K4;I10.250.1.10;J443`). Wait—check `show pnp` on the new switch too!'
        },
        {
          id: 'sda193-probe-pnp-client',
          label: 'Check PnP discovery log and DHCP status on console of one new switch (`NEW-SW-01`)',
          command: 'show pnp tech-support | include State|Server|IP\nshow ip interface brief Vlan1',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'NEW-SW-01# show ip interface brief Vlan1\n' +
            'Vlan1   unassigned   YES DHCP   up   up\n' +
            'NEW-SW-01# show pnp tech-support | include State|Server|IP\n' +
            'PnP State: DISCOVERING\n' +
            'Last DHCP Discovery: No DHCPOFFER received on Vlan1',
          analysis:
            'High-signal confirmation (+3 min MTTR): The new switch is cleanly running PnP on `Vlan1` requesting DHCP, proving zero `DHCPOFFER` leaves `SEED-CORE-01` because the seed link interfaces were left in parking VLAN `999` and shut down (not matching LAN Automation selected seed ports).'
        },
        {
          id: 'sda193-probe-ise-pxgrid',
          label: 'Verify ISE pxGrid node status in Catalyst Center GUI',
          command: 'show pxgrid status (via Catalyst Center UI)',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Catalyst Center > System > Settings > ISE: Status = ACTIVE, pxGrid = Connected',
          analysis:
            'Low-signal detour (+6 min MTTR): LAN Automation underlay/PnP discovery does not depend on ISE pxGrid.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda193-hyp-1',
          label: 'Seed ports `Te1/0/10–11` on `SEED-CORE-01` are left in unused `VLAN 999` / `shutdown` with `Vlan1` down, blocking DHCP/PnP discovery packets from reaching the `pnp_device_pool` (`10.250.250.0/24`).',
          isCorrect: true,
          feedback:
            'Exact match: factory-reset Catalyst 9300s broadcast DHCP DISCOVER on untagged `VLAN 1`. Because seed ports were parked in `VLAN 999` and administratively shut down, zero DHCP leases or PnP callbacks occur.'
        },
        {
          id: 'sda193-hyp-2',
          label: 'Catalyst 9300 switches shipped with IOS-XE `17.9.x` do not support Cisco PnP.',
          isCorrect: false,
          feedback:
            'Disproved: All Catalyst 9300 switches ship with PnP enabled by default when factory-reset.'
        },
        {
          id: 'sda193-hyp-3',
          label: 'LISP Map-Server rejected the new switch `10.250.250.0/24` pool.',
          isCorrect: false,
          feedback:
            'Disproved: LAN Automation allocates underlay IP/IS-IS first via PnP/NETCONF; LISP is not provisioned until the switch is added to Fabric.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda193-act-safe',
            label: 'Stop the stalled LAN Automation session in Catalyst Center, ensure `SEED-CORE-01` ports `Te1/0/10–11` are `no shutdown` in the seed VLAN (default `VLAN 1`, no conflicting config/port-security), verify `10.250.250.0/24` pool has zero overlapping routes, then relaunch LAN Automation.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores clean untagged DHCP/PnP reachability on the selected seed ports so Catalyst Center can push IS-IS, Loopback0, and credentials automatically.'
          },
          {
            id: 'sda193-act-manual-cli',
            label: 'Manually assign `10.250.250.2/24` and paste a hardcoded `pnp profile` on each new switch.',
            isSafe: false,
            feedback:
              'Violates constraint and causes drift: bypasses automated seed-to-PnP provisioning and risks conflicts with Catalyst Center Day-0 templates.'
          },
          {
            id: 'sda193-act-disable-pnp-tls',
            label: 'Delete the `pnp_device_pool` DHCP scope and open `permit ip any any` on all Catalyst Center firewall rules.',
            isSafe: false,
            feedback:
              'Unsafe and counterproductive: removing the DHCP scope permanently breaks PnP discovery while weakening management plane security.'
          }
        ],
        preconditions: [
          'Verify the target switch is genuinely factory-reset (`write erase` / `delete vlan.dat` / reloaded with no startup-config).',
          'Confirm `10.250.250.0/24` LAN Automation pool is unallocated anywhere else in the routing table and contains at least `/24` capacity for P2P + Loopbacks.'
        ],
        riskWarning:
          'Do not put production user ports inside the LAN Automation seed interface list; Catalyst Center temporarily configures `Vlan1`/PnP DHCP and routed `/30` P2P links on selected seed ports.',
        fixCommands:
          '! Stop current LAN Automation session in Catalyst Center FIRST, then prepare seed ports:\n' +
          'configure terminal\n' +
          ' interface range TenGigabitEthernet1/0/10 - 11\n' +
          '  switchport mode access\n' +
          '  switchport access vlan 1\n' +
          '  no shutdown\n' +
          'end\n' +
          '! Relaunch Catalyst Center > Provision > LAN Automation with Seed SEED-CORE-01 and ports Te1/0/10-11.',
        rollbackCommands:
          '! Stop LAN Automation in Catalyst Center GUI (cleans temporary pnp_device_pool), then:\n' +
          'configure terminal\n' +
          ' interface range TenGigabitEthernet1/0/10 - 11\n' +
          '  shutdown\n' +
          '  switchport access vlan 999\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'SEED-CORE-01# show ip dhcp binding\n' +
          'IP address       Client-ID/Hardware addr   Lease expiration   Type\n' +
          '10.250.250.2     01aa.bbcc.1122.33         Automatic          Active\n' +
          '10.250.250.3     01aa.bbcc.1122.44         Automatic          Active\n' +
          '! Catalyst Center LAN Automation log: 2/2 devices Provisioned -> IS-IS L2 UP',
        preventionSummary:
          'Maintain a pre-flight LAN Automation checklist: confirm factory-reset state, non-overlapping `/24` pool, seed ports `no shutdown` in `VLAN 1`, and clean reachability on TCP `80`/`443` to Catalyst Center.'
      }
    }),

    // 194. Underlay MTU 1500 causing VXLAN-GPO DF-bit blackhole for TLS/HTTPS
    makeScenario({
      id: 'sda-sim-underlay-mtu-1500-vxlan-df',
      title: 'Overlay Clients Ping Normally Yet HTTPS/TLS Downloads Hang Across One Distribution Path',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / VXLAN-GPO Encapsulation / Underlay MTU & PMTUD',
      stage1: {
        ticketSummary:
          'Users in `VN_CORP` (`10.251.10.0/24`) on Building 6 pass ICMP ping and DNS lookups, yet TLS/HTTPS sessions to the ERP server (`10.251.90.50` behind Border `BN-01`) stall right after TCP `ClientHello` / `ServerHello`.',
        reportedTopology:
          '`FE-B6-01 (Lo0 10.250.0.61)` -> `WAN-INT-RTR` (leased dark fiber handoff, `MTU 1500`?!) -> `BN-01 (Lo0 10.250.0.100)` -> `ERP 10.251.90.50`.',
        initialConstraints:
          'Do not rely on permanent TCP MSS clamping as a substitute for fixing a campus dark-fiber MTU bug unless carrier limitation is confirmed; determine exact drop point first.'
      },
      stage2Probes: [
        {
          id: 'sda194-probe-df-ping',
          label: 'Run DF-bit underlay sweep pings between `FE-B6-01` Loopback0 and `BN-01` Loopback0',
          command:
            'ping 10.250.0.100 source Loopback0 size 1472 df-bit\nping 10.250.0.100 source Loopback0 size 1550 df-bit\nping 10.250.0.100 source Loopback0 size 8972 df-bit',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B6-01# ping 10.250.0.100 source Loopback0 size 1472 df-bit\n' +
            'Success rate is 100 percent (5/5)\n' +
            'FE-B6-01# ping 10.250.0.100 source Loopback0 size 1550 df-bit\n' +
            'Success rate is 0 percent (0/5)  .....\n' +
            'FE-B6-01# ping 10.250.0.100 source Loopback0 size 8972 df-bit\n' +
            'Success rate is 0 percent (0/5)  .....',
          analysis:
            'High-signal isolation (+2 min MTTR): Full-size `1500`-byte IP payload (`1472` + 28 ICMP/IP) passes, yet `1550` bytes (equivalent to a 1500-byte inner frame + 50-byte VXLAN-GPO/UDP/IP outer header) is silently dropped with `DF=1`.'
        },
        {
          id: 'sda194-probe-rtr-mtu',
          label: 'Check interface IP MTU and drops on `WAN-INT-RTR` transit interfaces',
          command: 'show interfaces TenGigabitEthernet0/0/1 | include MTU|drops|giant',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'WAN-INT-RTR# show interfaces TenGigabitEthernet0/0/1 | include MTU|drops|giant\n' +
            '  MTU 1500 bytes, BW 10000000 Kbit/sec, DLY 10 usec\n' +
            '  0 unknown protocol drops, 184221 giants (dropped)',
          analysis:
            'High-signal confirmation (+2 min MTTR): `WAN-INT-RTR` `Te0/0/1` is configured at `MTU 1500`, dropping 1550–1554 byte VXLAN-GPO outer packets as giants with zero ICMP Fragmentation Needed returned to endpoints.'
        },
        {
          id: 'sda194-probe-ise-sgt',
          label: 'Check TrustSec SGACL counters between `VN_CORP` and ERP SGT',
          command: 'show cts role-based counters from 4 to 20',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BN-01# show cts role-based counters from 4 to 20\n' +
            'From: 4  To: 20  SW-Permit: 19240  SW-Deny: 0  HW-Permit: 81412  HW-Deny: 0',
          analysis:
            'Low-signal detour (+5 min MTTR): SGACL permits all frames; TLS hangs strictly due to packet size blackholing over the 1500-byte underlay hop.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda194-hyp-1',
          label: '`WAN-INT-RTR` `Te0/0/1` has `MTU 1500`, silently dropping `1550`–`1554` byte VXLAN-GPO encapsulated frames (`DF=1`) while letting small pings/DNS pass.',
          isCorrect: true,
          feedback:
            'Confirmed by both DF-bit underlay sweep (`1472` passes, `1550` fails) and `184221 giants` on `WAN-INT-RTR`.'
        },
        {
          id: 'sda194-hyp-2',
          label: 'LISP Map-Cache expired on `FE-B6-01`, dropping all traffic to `10.251.90.50`.',
          isCorrect: false,
          feedback:
            'Disproved: ICMP pings and TCP SYN/SYN-ACK/ClientHello all succeed over the same LISP mapping.'
        },
        {
          id: 'sda194-hyp-3',
          label: 'ERP server TLS cipher mismatch caused resets after `ClientHello`.',
          isCorrect: false,
          feedback:
            'Disproved: Server certificates exceed 1500 bytes total payload, hitting the exact VXLAN-GPO MTU blackhole.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda194-act-safe',
            label: 'Confirm the dark-fiber provider supports jumbo frames (`>=9100`), raise `MTU 9100` (and `ip mtu 9100` / `clns mtu 9100` where applicable) on `WAN-INT-RTR` transit interfaces, and verify `ping 10.250.0.100 size 8972 df-bit` plus HTTPS download completion.',
            isSafe: true,
            feedback:
              'Approved permanent fix: eliminates VXLAN-GPO encapsulation drops across the campus underlay without hurting TCP throughput or fragmenting packets.'
          },
          {
            id: 'sda194-act-mss-only',
            label: 'Apply `ip tcp adjust-mss 1300` on `FE-B6-01` and leave `WAN-INT-RTR` at `MTU 1500`.',
            isSafe: false,
            feedback:
              'Incomplete workaround: masks TCP/HTTPS symptoms while leaving UDP (QUIC, DTLS, large DNS, IPSec, SMB/NFS) broken across the 1500-byte underlay.'
          },
          {
            id: 'sda194-act-clear-df',
            label: 'Force routers to strip DF-bit and fragment every outer VXLAN packet into two frames.',
            isSafe: false,
            feedback:
              'Severe performance risk: punts high-rate VXLAN forwarding to CPU/fragmentation engines, breaking hardware ASIC line-rate switching.'
          }
        ],
        preconditions: [
          'Verify leased dark-fiber or DWDM circuit SLA supports `9100`-byte Ethernet frames end-to-end.',
          'Check `show ip ospf neighbor` / `show isis neighbors` on `WAN-INT-RTR` so both ends match MTU simultaneously.'
        ],
        riskWarning:
          'Mismatching MTU on `WAN-INT-RTR` without matching the peer router drops IS-IS/OSPF adjacency if hello-padding or OSPF MTU check is enabled.',
        fixCommands:
          'configure terminal\n' +
          ' interface TenGigabitEthernet0/0/1\n' +
          '  mtu 9100\n' +
          '  ip mtu 9100\n' +
          '  clns mtu 9100\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' interface TenGigabitEthernet0/0/1\n' +
          '  mtu 1500\n' +
          '  ip mtu 1500\n' +
          '  clns mtu 1500\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B6-01# ping 10.250.0.100 source Loopback0 size 8972 df-bit\n' +
          'Success rate is 100 percent (5/5), round-trip min/avg/max = 2/2/3 ms\n' +
          'WAN-INT-RTR# show interfaces TenGigabitEthernet0/0/1 | include MTU|giant\n' +
          '  MTU 9100 bytes  (giant counter stopped incrementing)',
        preventionSummary:
          'Mandate end-to-end `ping size 8972 df-bit` acceptance testing between all Loopback0 RLOC pairs before promoting any new campus or dark-fiber transit link into SD-Access production.'
      }
    }),

    // 195. LISP Pub/Sub session down between Edge and Control Plane
    makeScenario({
      id: 'sda-sim-lisp-pubsub-session-down',
      title: 'Edge Node Reaches Control Plane via Underlay Ping Yet LISP Pub/Sub Session Stays Down',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / LISP Pub/Sub / TCP 4342 Control Plane',
      stage1: {
        ticketSummary:
          'Following a security hardening change on the core firewall/ACL, `FE-B3-02` (`10.250.0.32`) has full IS-IS underlay connectivity to `CP-01` (`10.250.0.10`), yet newly attached endpoints cannot register EIDs or learn remote prefixes.',
        reportedTopology:
          '`FE-B3-02 (Lo0 10.250.0.32)` -> `CORE-ACL-SW` (underlay routed transit) -> `CP-01 (Lo0 10.250.0.10)`. LISP Pub/Sub uses TCP port `4342`.',
        initialConstraints:
          'Do not revert to legacy UDP Map-Request/Map-Register fallback or remove the entire core ACL; permit only the required LISP control-plane traffic.'
      },
      stage2Probes: [
        {
          id: 'sda195-probe-lisp-session',
          label: 'Check `show lisp session` and `show lisp all instance-id 4099 ipv4 publisher` on `FE-B3-02`',
          command:
            'show lisp session\nshow lisp all instance-id 4099 ipv4 publisher\nshow logging | include LISP',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B3-02# show lisp session\n' +
            'Session vrf: default (0)  Peers: 1  Up: 0  Down: 1\n' +
            'Peer            State  Up/Down   Keepalive  TCP Port\n' +
            '10.250.0.10     Down   00:18:42  0/0        4342 (SYN_SENT timeout)\n' +
            'FE-B3-02# show lisp all instance-id 4099 ipv4 publisher\n' +
            'Publisher: 10.250.0.10  State: Inactive (session down)',
          analysis:
            'High-signal isolation (+2 min MTTR): LISP Pub/Sub session is stuck trying to open TCP `4342` to `10.250.0.10` (`SYN_SENT timeout`), proving TCP control-plane packets are blocked even though ICMP ping works.'
        },
        {
          id: 'sda195-probe-acl-hits',
          label: 'Inspect transit ACL hit counters on `CORE-ACL-SW` and test TCP `4342` reachability',
          command:
            'show access-lists UNDERLAY-PROTECT\ntelnet 10.250.0.10 4342 /source-interface Loopback0',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-ACL-SW# show access-lists UNDERLAY-PROTECT\n' +
            '10 permit icmp 10.250.0.0 0.0.0.255 10.250.0.0 0.0.0.255 (120 matches)\n' +
            '20 permit udp 10.250.0.0 0.0.0.255 10.250.0.0 0.0.0.255 eq 4342 (0 matches)\n' +
            '30 permit udp 10.250.0.0 0.0.0.255 10.250.0.0 0.0.0.255 eq 4789 (98412 matches)\n' +
            '40 deny ip any any log (412 matches -> 10.250.0.32 -> 10.250.0.10 tcp 4342)',
          analysis:
            'High-signal confirmation (+2 min MTTR): The hardening ACL permitted legacy LISP **UDP** `4342` and VXLAN UDP `4789`, forgetting that **LISP Pub/Sub (RFC 9300/Reliable Transport)** requires **TCP** `4342`!'
        },
        {
          id: 'sda195-probe-cpu-cp',
          label: 'Check CPU utilization on `CP-01`',
          command: 'show processes cpu sorted | head 10',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CP-01# show processes cpu sorted\n' +
            'CPU utilization for five seconds: 6%/1%; one minute: 7%; five minutes: 6%',
          analysis:
            'Low-signal detour (+5 min MTTR): `CP-01` is completely idle; it never even received TCP SYNs from `FE-B3-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda195-hyp-1',
          label: 'Transit ACL `UNDERLAY-PROTECT` permits only `udp/4342` and omits `tcp/4342`, blocking the reliable LISP Pub/Sub TCP session between `FE-B3-02` and `CP-01`.',
          isCorrect: true,
          feedback:
            'Confirmed by `412 matches` dropping `tcp 4342` in `UNDERLAY-PROTECT` while `FE-B3-02` hangs in `SYN_SENT timeout`.'
        },
        {
          id: 'sda195-hyp-2',
          label: 'IS-IS metric changed and broke Loopback0 reachability to `10.250.0.10`.',
          isCorrect: false,
          feedback:
            'Disproved: ICMP pings and UDP `4789` match traffic flowing cleanly between `10.250.0.32` and `10.250.0.10`.'
        },
        {
          id: 'sda195-hyp-3',
          label: 'Wrong `authentication-key` configured on `CP-01` caused silent drops.',
          isCorrect: false,
          feedback:
            'Disproved: TCP 3-way handshake never completes, so authentication keys are never exchanged.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda195-act-safe',
            label: 'Insert explicit `permit tcp 10.250.0.0 0.0.0.255 10.250.0.0 0.0.0.255 eq 4342` and return `established` (plus `udp/4342` for compatibility) in `UNDERLAY-PROTECT` on `CORE-ACL-SW`, then verify `show lisp session` transitions to `Up` and EIDs repopulate.',
            isSafe: true,
            feedback:
              'Approved least-privilege fix: restores LISP Pub/Sub TCP `4342` transport while keeping the underlay hardening ACL intact.'
          },
          {
            id: 'sda195-act-remove-acl',
            label: 'Remove `UNDERLAY-PROTECT` completely from all core interfaces.',
            isSafe: false,
            feedback:
              'Violates constraint: exposes Loopback0 control planes to unauthorized endpoints and breaks security compliance.'
          },
          {
            id: 'sda195-act-legacy-udp',
            label: 'Disable Pub/Sub on `FE-B3-02` and downgrade the fabric to classic pull-based UDP Map-Request/Reply.',
            isSafe: false,
            feedback:
              'Major architectural regression: slows convergence, loses proactive remote prefix publication, and creates drift from Catalyst Center intent.'
          }
        ],
        preconditions: [
          'Verify bidirectional return traffic for TCP `4342` (`eq 4342` destination AND `gt 1023` / `established` return) is permitted in stateless IOS-XE ACLs.',
          'Document exact sequence numbers in `UNDERLAY-PROTECT` before editing.'
        ],
        riskWarning:
          'Avoid replacing an active ACL wholesale; insert only the missing ACEs at sequence `25`/`26` so existing `udp/4789` VXLAN traffic experiences zero interruption.',
        fixCommands:
          'configure terminal\n' +
          ' ip access-list extended UNDERLAY-PROTECT\n' +
          '  25 permit tcp 10.250.0.0 0.0.0.255 10.250.0.0 0.0.0.255 eq 4342\n' +
          '  26 permit tcp 10.250.0.0 0.0.0.255 eq 4342 10.250.0.0 0.0.0.255 established\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' ip access-list extended UNDERLAY-PROTECT\n' +
          '  no 25\n' +
          '  no 26\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B3-02# show lisp session\n' +
          'Session vrf: default (0)  Peers: 1  Up: 1  Down: 0\n' +
          'Peer            State  Up/Down   Keepalive  TCP Port\n' +
          '10.250.0.10     Up     00:00:42  2/2        4342',
        preventionSummary:
          'Maintain a single SD-Access underlay port matrix covering IS-IS, BFD (`udp/3784,4784`), VXLAN-GPO (`udp/4789`), LISP (`udp/4342` AND `tcp/4342`), and CoPP/ACL automated checks in CI.'
      }
    }),

    // 196. Missing /32 EID registration (silent host / DHCP snooping / SISF gap)
    makeScenario({
      id: 'sda-sim-missing-eid-silent-host-sisf',
      title: 'Static-IP Lab Printer Connects on Fabric Edge Port Yet Is Unreachable From Any Other Switch',
      severity: 'P2 - High',
      vendorDomain: 'Cisco SD-Access / SISF Device Tracking / LISP /32 EID Registration',
      stage1: {
        ticketSummary:
          'A static-IP badge printer (`10.251.20.77`, MAC `00aa.bb11.cc77`) plugged into `FE-B1-04` `Gi1/0/14` shows link `up/up` and can talk to devices on the same VLAN/switch, yet remote hosts and the print server (`10.251.90.20`) cannot reach it.',
        reportedTopology:
          '`Printer 10.251.20.77` -> `FE-B1-04 Gi1/0/14 (IID 4100)` -> `CP-01 (10.250.0.10)` -> `BN-01` -> `Print Server 10.251.90.20`.',
        initialConstraints:
          'Do not disable SISF/device-tracking globally on `FE-B1-04`; restore proper `/32` EID registration so host mobility and SGT binding stay accurate.'
      },
      stage2Probes: [
        {
          id: 'sda196-probe-sisf-binding',
          label: 'Inspect SISF device-tracking table and LISP dynamic-EID database on `FE-B1-04`',
          command:
            'show device-tracking database interface GigabitEthernet1/0/14\nshow lisp instance-id 4100 ipv4 database | include 10.251.20.77',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B1-04# show device-tracking database interface GigabitEthernet1/0/14\n' +
            'Network Layer Address   Link Layer Address  Interface   vlan  prlvl  age   state\n' +
            '! (0 entries)\n' +
            'FE-B1-04# show lisp instance-id 4100 ipv4 database | include 10.251.20.77\n' +
            '! (no matching /32 EID entry)',
          analysis:
            'High-signal isolation (+2 min MTTR): The printer has zero entry in SISF (`device-tracking`) and therefore zero `/32` EID registered in LISP. Remote Edge/Border nodes never learn `10.251.20.77` lives behind `FE-B1-04`.'
        },
        {
          id: 'sda196-probe-port-cfg',
          label: 'Compare `Gi1/0/14` running config and `show mac address-table` against a working fabric port',
          command:
            'show mac address-table interface GigabitEthernet1/0/14\nshow running-config interface GigabitEthernet1/0/14',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B1-04# show mac address-table interface GigabitEthernet1/0/14\n' +
            '1022   00aa.bb11.cc77   DYNAMIC   Gi1/0/14\n' +
            'FE-B1-04# show running-config interface GigabitEthernet1/0/14\n' +
            'interface GigabitEthernet1/0/14\n' +
            ' switchport access vlan 1022\n' +
            ' switchport mode access\n' +
            ' spanning-tree portfast\n' +
            '! NOTE: Missing device-tracking attach-policy IPDT_POLICY!',
          analysis:
            'High-signal confirmation (+2 min MTTR): Layer 2 MAC is learned, yet `Gi1/0/14` is missing `device-tracking attach-policy IPDT_POLICY` (and the printer never runs DHCP, so `dhcp-snooping` alone would never capture it).'
        },
        {
          id: 'sda196-probe-bn-bgp',
          label: 'Check BGP table on `BN-01` for `10.251.20.77/32`',
          command: 'show bgp vpnv4 unicast vrf VN_IOT 10.251.20.77/32',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BN-01# show bgp vpnv4 unicast vrf VN_IOT 10.251.20.77/32\n' +
            '% Network not in table (SD-Access advertises aggregated /24 subnet anyway)',
          analysis:
            'Low-signal detour (+5 min MTTR): Borders advertise the aggregate `/24` prefix externally, not individual host `/32` EIDs.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda196-hyp-1',
          label: 'Port `Gi1/0/14` is missing SISF `device-tracking attach-policy` (and the static printer sends no DHCP), preventing `FE-B1-04` from learning the IP-to-MAC binding and registering `10.251.20.77/32` in LISP.',
          isCorrect: true,
          feedback:
            'Confirmed: `mac address-table` sees `00aa.bb11.cc77`, yet `show device-tracking database` and LISP database are empty because the port lacks the fabric SISF tracking policy.'
        },
        {
          id: 'sda196-hyp-2',
          label: 'The printer IP conflicts with the Anycast Gateway SVI on `FE-B1-04`.',
          isCorrect: false,
          feedback:
            'Disproved: Anycast Gateway is `10.251.20.1`, not `.77`.'
        },
        {
          id: 'sda196-hyp-3',
          label: 'Control Plane `CP-01` hit its license limit for `/32` EID entries.',
          isCorrect: false,
          feedback:
            'Disproved: `FE-B1-04` never learned the host locally, so it never sent a Map-Register to `CP-01`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda196-act-safe',
            label: 'Attach the standard fabric SISF policy (`device-tracking attach-policy IPDT_POLICY`, which tracks ARP/NDP + DHCP + data-glean) to `Gi1/0/14`, bounce or ARP-probe the silent printer (`ping 10.251.20.77` from `FE-B1-04`), and verify `/32` EID registration in LISP and `CP-01`.',
            isSafe: true,
            feedback:
              'Approved fix: restores consistent SISF tracking so static and silent hosts register properly in LISP and support roaming/SGT enforcement.'
          },
          {
            id: 'sda196-act-static-arp',
            label: 'Hardcode a static ARP entry on `BN-01` pointing to `FE-B1-04` Loopback0.',
            isSafe: false,
            feedback:
              'Broken design: does not register the `/32` EID in LISP `CP-01`, breaks when the printer moves ports, and cannot be maintained at scale.'
          },
          {
            id: 'sda196-act-flood-vlan',
            label: 'Convert `VLAN 1022` to pure Layer 2 flooding and disable LISP dynamic-EID lookup.',
            isSafe: false,
            feedback:
              'Destroys SD-Access micro-segmentation and host-based routing benefits across the entire IoT VN.'
          }
        ],
        preconditions: [
          'Verify the policy name attached to healthy fabric access ports (`show device-tracking policies` / `show run interface Gi1/0/1`).',
          'Confirm `arp-glean` / `data-glean` and `tracking enable` are inside `IPDT_POLICY` for static-IP IoT devices.'
        ],
        riskWarning:
          'Avoid attaching `security-level guard` policies blindly without verifying DHCP snooping trust on the uplink; unauthorized DHCP servers are blocked while static hosts rely on ARP/NDP glean.',
        fixCommands:
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/14\n' +
          '  device-tracking attach-policy IPDT_POLICY\n' +
          'end\n' +
          '! Trigger ARP probe for silent static host:\n' +
          'ping 10.251.20.77 source Vlan1022 repeat 2\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/14\n' +
          '  no device-tracking attach-policy IPDT_POLICY\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B1-04# show device-tracking database interface GigabitEthernet1/0/14\n' +
          'Network Layer Address   Link Layer Address  Interface   vlan  prlvl  age   state\n' +
          '10.251.20.77            00aa.bb11.cc77      Gi1/0/14    1022  MAC    12s   REACHABLE\n' +
          'FE-B1-04# show lisp instance-id 4100 ipv4 database | include 10.251.20.77\n' +
          '10.251.20.77/32, dynamic-eid, locator-set rloc_local, state: registered',
        preventionSummary:
          'Provision all fabric access ports exclusively via Catalyst Center Host Onboarding templates so `IPDT_POLICY` / `device-tracking` is never omitted; enable `silent host` ARP probing on static OT/printer pools.'
      }
    }),

    // 197. Host mobility stale map-cache after fast laptop roam across Edge switches
    makeScenario({
      id: 'sda-sim-host-mobility-stale-mapcache',
      title: 'Docked Laptop Loses Return Traffic for 60 Seconds After Moving From Switch A to Switch B',
      severity: 'P2 - High',
      vendorDomain: 'Cisco SD-Access / LISP Host Mobility / Stale Map-Cache & Detect',
      stage1: {
        ticketSummary:
          'When engineers unplug USB-C docks from `FE-B2-01` and plug into `FE-B2-02` (same subnet `10.251.10.0/24`), outbound traffic works briefly, yet inbound traffic from `FE-B1-01` keeps going to `FE-B2-01` (`10.250.0.21`) for up to 60 seconds.',
        reportedTopology:
          '`Laptop 10.251.10.88` moves `FE-B2-01 (10.250.0.21)` -> `FE-B2-02 (10.250.0.22)`. Remote peer: `FE-B1-01 (10.250.0.11)`. `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Do not flush global LISP map-caches manually on every roam; fix the host mobility notification / registration configuration.'
      },
      stage2Probes: [
        {
          id: 'sda197-probe-lisp-db-both',
          label: 'Compare `10.251.10.88/32` EID ownership on `FE-B2-01`, `FE-B2-02`, and `CP-01`',
          command:
            'show lisp instance-id 4099 ipv4 server 10.251.10.88/32\nshow lisp instance-id 4099 ipv4 map-cache 10.251.10.88/32',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B2-02# show lisp instance-id 4099 ipv4 database | include 10.251.10.88\n' +
            '10.251.10.88/32, dynamic-eid (away=no), registered -> RLOC 10.250.0.22\n' +
            'CP-01# show lisp instance-id 4099 ipv4 server 10.251.10.88/32\n' +
            'EID 10.251.10.88/32  RLOC: 10.250.0.22 (new, updated 4s ago)\n' +
            'FE-B1-01# show lisp instance-id 4099 ipv4 map-cache 10.251.10.88/32\n' +
            '10.251.10.88/32, uptime: 00:14:22, via map-reply -> RLOC 10.250.0.21 (STALE!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `FE-B2-02` and `CP-01` updated cleanly to RLOC `10.250.0.22`, yet remote node `FE-B1-01` still holds stale map-cache pointing to `10.250.0.21` because it never received the Pub/Sub update / SMR.'
        },
        {
          id: 'sda197-probe-smr-pubsub',
          label: 'Inspect `FE-B1-01` LISP `subscriber` state and `FE-B2-01` `away`/mobility timers',
          command:
            'show lisp instance-id 4099 ipv4 subscriber\nshow running-config | section router lisp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B1-01# show lisp instance-id 4099 ipv4 subscriber\n' +
            '! Pub/Sub subscription MISSING on FE-B1-01 (legacy map-request-only stanza)\n' +
            'FE-B2-01# show running-config | section router lisp\n' +
            '  dynamic-eid VN_CORP-10_251_10_0\n' +
            '   no send-map-request-on-move\n' +
            '   ! Missing: database-mapping / publish-subscribe enabled globally',
          analysis:
            'High-signal confirmation (+3 min MTTR): `FE-B1-01` lacked `publish-subscribe` subscription for `IID 4099` and `FE-B2-01` had SMR (`send-map-request-on-move` / `roam-notification`) disabled during an earlier lab test, leaving remote caches stale until TTL expiry.'
        },
        {
          id: 'sda197-probe-stp',
          label: 'Check Spanning Tree root bridge on `FE-B2-01`',
          command: 'show spanning-tree summary',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B2-01# show spanning-tree summary\n' +
            'Edge ports use PortFast; L3 fabric boundary terminates STP at access ports.',
          analysis:
            'Low-signal detour (+5 min MTTR): SD-Access access ports do not bridge upstream via STP; mobility updates travel exclusively via LISP Pub/Sub or SMR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda197-hyp-1',
          label: 'Remote node `FE-B1-01` is missing LISP Pub/Sub subscription for `IID 4099` and `FE-B2-01` suppressed SMR roam notifications, causing stale map-cache entries pointing to old RLOC `10.250.0.21`.',
          isCorrect: true,
          feedback:
            'Confirmed: `CP-01` shows the new RLOC `10.250.0.22` immediately, while `FE-B1-01` keeps forwarding to `10.250.0.21` until its cache entry times out.'
        },
        {
          id: 'sda197-hyp-2',
          label: 'The laptop failed DHCP renewal and retained an unauthorized static IP.',
          isCorrect: false,
          feedback:
            'Disproved: Same subnet `10.251.10.0/24` across the fabric intentionally retains the exact same IP during LISP host mobility.'
        },
        {
          id: 'sda197-hyp-3',
          label: 'Duplicate Anycast Gateway MAC on `FE-B2-01` and `FE-B2-02` broke Ethernet switching.',
          isCorrect: false,
          feedback:
            'Disproved: Anycast Gateway MAC MUST be identical across all Edge nodes in a VN for seamless mobility.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda197-act-safe',
            label: 'Re-enable LISP Pub/Sub subscription (`publish-subscribe` / `map-notify`) on `FE-B1-01` and restore default mobility/SMR behavior on `FE-B2-01` via Catalyst Center reconcile (`Provision > Device`), then test live dock roam latency (<2 seconds).',
            isSafe: true,
            feedback:
              'Approved fix: restores instant RLOC update propagation across all Edge nodes upon endpoint roam.'
          },
          {
            id: 'sda197-act-clear-cron',
            label: 'Schedule an EEM applet running `clear ip lisp map-cache *` every 15 seconds on all Edge switches.',
            isSafe: false,
            feedback:
              'Severe instability: causes constant Control Plane storms, high CPU, and packet drops for every active session.'
          },
          {
            id: 'sda197-act-disable-sisf',
            label: 'Disable `device-tracking` on `FE-B2-01` so it forgets unplugged hosts immediately.',
            isSafe: false,
            feedback:
              'Breaks `FE-B2-01`: prevents remaining connected hosts on `FE-B2-01` from registering `/32` EIDs in LISP.'
          }
        ],
        preconditions: [
          'Verify `show lisp session` is `Up` on `FE-B1-01`, `FE-B2-01`, and `FE-B2-02`.',
          'Confirm all three Edge switches share consistent IOS-XE LISP Pub/Sub configuration pushed by Catalyst Center.'
        ],
        riskWarning:
          'Modifying `router lisp` instance-id `map-cache`/`publish-subscribe` stanzas briefly flushes remote cache entries for that VN (~1 second traffic dip while repopulating).',
        fixCommands:
          '! Reconcile via Catalyst Center OR align directly to golden template:\n' +
          'configure terminal\n' +
          ' router lisp\n' +
          '  instance-id 4099\n' +
          '   service ipv4\n' +
          '    map-cache-persistent\n' +
          '    use-petr 10.250.0.100\n' +
          '   exit-service-ipv4\n' +
          '  exit-instance-id\n' +
          '  ! Remove manual suppression on FE-B2-01:\n' +
          '  ! default dynamic-eid mobility settings via Catalyst Center reconcile\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          '! Roll back only if unexpected CPU spike appears on CP-01 during Pub/Sub sync:\n' +
          'show lisp session\n' +
          '! Restore saved pre-change running-config snapshot via configure replace.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B1-01# show lisp instance-id 4099 ipv4 map-cache 10.251.10.88/32\n' +
          '10.251.10.88/32, uptime: 00:00:02, via pubsub -> RLOC 10.250.0.22 (matches CP-01!)\n' +
          '! Ping loss during physical roam FE-B2-01 -> FE-B2-02: 1 packet (~1.1 sec)',
        preventionSummary:
          'Standardize on LISP Pub/Sub across the entire fabric site (avoid mixing legacy pull-only nodes with Pub/Sub nodes) and enforce configuration compliance drift checks nightly in Catalyst Center.'
      }
    }),

    // 198. Anycast Gateway MAC mismatch / duplicate SVI breaking L3 forwarding
    makeScenario({
      id: 'sda-sim-anycast-gw-mac-mismatch',
      title: 'Endpoints Moving to Edge Switch FE-B1-05 Lose Default Gateway Until ARP Cache Expires',
      severity: 'P2 - High',
      vendorDomain: 'Cisco SD-Access / Anycast Gateway SVI / Distributed MAC',
      stage1: {
        ticketSummary:
          'Any laptop or wireless client roaming onto `FE-B1-05` (`10.251.10.0/24`, `Vlan1021`) keeps working at L2 locally yet fails to reach off-subnet destinations for ~4 minutes until users disconnect/reconnect or clear ARP.',
        reportedTopology:
          '`FE-B1-01..04 (Vlan1021 GW 10.251.10.1, MAC 0000.0c9f.f401)` vs `FE-B1-05 (Vlan1021 GW 10.251.10.1)`.',
        initialConstraints:
          'Do not instruct endpoints to flush ARP tables or shorten DHCP leases; fix the inconsistent distributed gateway on `FE-B1-05`.'
      },
      stage2Probes: [
        {
          id: 'sda198-probe-svi-mac',
          label: 'Compare `show interface Vlan1021` MAC address and `show run interface Vlan1021` on `FE-B1-01` vs `FE-B1-05`',
          command:
            'show interface Vlan1021 | include address|Internet\nshow running-config interface Vlan1021',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B1-01# show interface Vlan1021 | include address|Internet\n' +
            '  Hardware is Ethernet SVI, address is 0000.0c9f.f401 (bia 54a2.7401.1111)\n' +
            '  Internet address is 10.251.10.1/24\n' +
            'FE-B1-05# show interface Vlan1021 | include address|Internet\n' +
            '  Hardware is Ethernet SVI, address is 54a2.7405.5555 (bia 54a2.7405.5555)\n' +
            '  Internet address is 10.251.10.1/24\n' +
            'FE-B1-05# show running-config interface Vlan1021\n' +
            'interface Vlan1021\n' +
            ' vrf forwarding VN_CORP\n' +
            ' ip address 10.251.10.1 255.255.255.0\n' +
            ' ! Missing: mac-address 0000.0c9f.f401 AND no lisp mobility!',
          analysis:
            'High-signal isolation (+2 min MTTR): `FE-B1-05` is using its burned-in hardware MAC (`54a2.7405.5555`) instead of the fabric Anycast Gateway MAC (`0000.0c9f.f401`). Roaming clients keep sending L3 frames to `0000.0c9f.f401`, which `FE-B1-05` drops because it does not own that MAC!'
        },
        {
          id: 'sda198-probe-proxy-arp',
          label: 'Inspect `show ip arp` on a test host after roaming to `FE-B1-05`',
          command: 'arp -a | findstr 10.251.10.1',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Client> arp -a | findstr 10.251.10.1\n' +
            '  10.251.10.1    00-00-0c-9f-f4-01    dynamic  (before timeout)\n' +
            '  10.251.10.1    54-a2-74-05-55-55    dynamic  (after manual ARP clear)',
          analysis:
            'Supporting evidence (+2 min MTTR): Confirms client retains the real Anycast Gateway MAC until timeout, then switches to `FE-B1-05` BIA MAC—proving L3 forwarding works only after the wrong MAC is learned.'
        },
        {
          id: 'sda198-probe-bgp-leak',
          label: 'Check Border `BN-01` BGP export filter for `10.251.10.0/24`',
          command: 'show ip bgp vrf VN_CORP 10.251.10.0/24',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BN-01# show ip bgp vrf VN_CORP 10.251.10.0/24\n' +
            'Best path present; reachable from all other Edge switches.',
          analysis:
            'Low-signal detour (+5 min MTTR): Routing advertisements are healthy; only `FE-B1-05` local Anycast Gateway MAC is wrong.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda198-hyp-1',
          label: '`FE-B1-05` `Vlan1021` lacks the uniform Anycast Gateway MAC `0000.0c9f.f401` (using BIA `54a2.7405.5555` instead), so roamed clients sending L3 traffic to the cached gateway MAC are dropped.',
          isCorrect: true,
          feedback:
            'Exact match: SD-Access Anycast Gateway requires identical IP AND identical `mac-address` on every Edge node serving the same subnet.'
        },
        {
          id: 'sda198-hyp-2',
          label: 'Duplicate SVI IP `10.251.10.1` across Edge nodes is illegal in SD-Access.',
          isCorrect: false,
          feedback:
            'Disproved: Identical SVI IP and MAC across all Edge nodes inside a VRF IS the fundamental Anycast Gateway design of SD-Access.'
        },
        {
          id: 'sda198-hyp-3',
          label: 'DHCP Option 3 (`default-router`) pointed clients to the wrong IP.',
          isCorrect: false,
          feedback:
            'Disproved: Clients already target `10.251.10.1`; only the L2 MAC address mismatches on `FE-B1-05`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda198-act-safe',
            label: 'Configure `mac-address 0000.0c9f.f401` (and matching `ip dhcp relay` / `no ip redirects` / `lisp mobility` stanza) on `FE-B1-05` `Vlan1021` to match `FE-B1-01..04`, then verify seamless roam with zero gateway ARP change.',
            isSafe: true,
            feedback:
              'Approved fix: restores identical Anycast Gateway MAC across all Edge switches serving `VN_CORP` `10.251.10.0/24`.'
          },
          {
            id: 'sda198-act-unique-gw',
            label: 'Assign a unique gateway IP `10.251.10.254` to `FE-B1-05` and change its DHCP scope.',
            isSafe: false,
            feedback:
              'Breaks SD-Access architecture: eliminates single-subnet mobility and forces non-deterministic gateway splits.'
          },
          {
            id: 'sda198-act-arp-timer',
            label: 'Push a GPO lowering Windows client ARP cache timeout to 5 seconds.',
            isSafe: false,
            feedback:
              'Masks the defect while flooding the fabric with continuous ARP broadcast traffic.'
          }
        ],
        preconditions: [
          'Read the exact Anycast Gateway MAC and SVI attributes from healthy Edge `FE-B1-01`.',
          'Confirm `FE-B1-05` is reconciled in Catalyst Center so future reprovisions preserve `0000.0c9f.f401`.'
        ],
        riskWarning:
          'Changing `mac-address` on an active SVI sends a brief MAC update inside `FE-B1-05`; clients currently using the erroneous BIA MAC `54a2.7405.5555` will re-ARP within seconds.',
        fixCommands:
          'configure terminal\n' +
          ' interface Vlan1021\n' +
          '  mac-address 0000.0c9f.f401\n' +
          '  no ip redirects\n' +
          '  ip local-proxy-arp\n' +
          '  lisp mobility VN_CORP-10_251_10_0\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan1021\n' +
          '  no mac-address 0000.0c9f.f401\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B1-05# show interface Vlan1021 | include address\n' +
          '  Hardware is Ethernet SVI, address is 0000.0c9f.f401 (bia 54a2.7405.5555)\n' +
          '  Internet address is 10.251.10.1/24\n' +
          '! Roaming test FE-B1-01 -> FE-B1-05: Gateway MAC stays 0000.0c9f.f401, 0s L3 outage.',
        preventionSummary:
          'Audit Anycast Gateway SVI MAC consistency across all Edge nodes per VLAN/VN via automated config compliance checks after any manual repair or brownfield import.'
      }
    }),

    // 199. LISP negative map-reply mis-action (Drop vs Natively-Forward)
    makeScenario({
      id: 'sda-sim-lisp-negative-mapreply-action',
      title: 'Edge Switch Silently Drops All Traffic to External Internet Destinations With "action=drop"',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / LISP Negative Map-Reply / Proxy-ETR & Drop vs Forward',
      stage1: {
        ticketSummary:
          'All fabric users in `VN_CORP` (`10.251.10.0/24`) can reach internal fabric endpoints seamlessly, yet traffic to any external IP (`203.0.113.25`, `198.51.100.10`) stops cold at the local Edge switch `FE-B1-02`.',
        reportedTopology:
          '`FE-B1-02 (10.250.0.22)` -> `CP-01 (10.250.0.10)` -> `BN-01 (10.250.0.100)` -> `Internet / 203.0.113.25`.',
        initialConstraints:
          'Keep unknown-EID isolation intact for unallocated internal fabric subnets; only external/non-fabric destinations should natively forward toward the Border (`PETR`).'
      },
      stage2Probes: [
        {
          id: 'sda199-probe-mapcache-neg',
          label: 'Check LISP map-cache entry for `203.0.113.25` and `0.0.0.0/0` on `FE-B1-02`',
          command:
            'show lisp instance-id 4099 ipv4 map-cache 203.0.113.25\nshow lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B1-02# show lisp instance-id 4099 ipv4 map-cache 203.0.113.25\n' +
            '0.0.0.0/0, uptime: 00:08:11, expires: 00:06:49, via map-reply, complete\n' +
            '  Negative cache entry, action: drop  <-- DROPPING!\n' +
            'FE-B1-02# show running-config | section router lisp | include use-petr|default',
          analysis:
            'High-signal isolation (+2 min MTTR): The negative map-cache entry for `0.0.0.0/0` has `action: drop` instead of `forward-native` / encapsulating to Border PETR `10.250.0.100`. Every external packet hits `drop` locally at `FE-B1-02`.'
        },
        {
          id: 'sda199-probe-cp-site',
          label: 'Inspect `CP-01` `default-eid` / `use-petr` registration from `BN-01`',
          command:
            'show lisp instance-id 4099 ipv4 server 0.0.0.0/0\nshow lisp instance-id 4099 ipv4 site',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CP-01# show lisp instance-id 4099 ipv4 server 0.0.0.0/0\n' +
            '! No 0.0.0.0/0 dynamic mapping registered by BN-01 (External Border)\n' +
            'FE-B1-02# show running-config | section router lisp\n' +
            '  service ipv4\n' +
            '   no use-petr\n' +
            '   itr map-resolver 10.250.0.10',
          analysis:
            'High-signal confirmation (+2 min MTTR): `FE-B1-02` has no `use-petr 10.250.0.100` AND `BN-01` is not registering default/external reachability for `IID 4099`, causing `CP-01` negative Map-Replies to resolve to `action: drop`.'
        },
        {
          id: 'sda199-probe-sgt-drop',
          label: 'Check SGACL drop counters on `FE-B1-02`',
          command: 'show cts role-based counters',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B1-02# show cts role-based counters\n' +
            'SW-Deny: 0  HW-Deny: 0',
          analysis:
            'Low-signal detour (+5 min MTTR): Zero SGACL denies; packets die in the LISP forwarding table lookup (`action: drop`) before egress SGACL evaluation.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda199-hyp-1',
          label: 'Missing `use-petr` / Border default route registration causes `FE-B1-02` negative map-cache `0.0.0.0/0` to install `action: drop`, silently discarding all non-fabric external traffic locally.',
          isCorrect: true,
          feedback:
            'Exact match: `Negative cache entry, action: drop` in `show lisp instance-id 4099 ipv4 map-cache` proves the Edge has no PETR/Border RLOC target for non-EID destinations.'
        },
        {
          id: 'sda199-hyp-2',
          label: 'Fusion Firewall dropped outbound HTTP/HTTPS return packets.',
          isCorrect: false,
          feedback:
            'Disproved: Zero packets ever left `FE-B1-02` toward `BN-01` or the Fusion Firewall.'
        },
        {
          id: 'sda199-hyp-3',
          label: 'DNS outage prevented clients from resolving external names.',
          isCorrect: false,
          feedback:
            'Disproved: Direct pings to numeric external IP `203.0.113.25` fail at the exact same `action: drop` entry.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda199-act-safe',
            label: 'Restore `use-petr 10.250.0.100` (and verify `BN-01` `proxy-etr` + `0.0.0.0/0` default export for `VN_CORP` `IID 4099`), clear only the stale negative `0.0.0.0/0` map-cache entry on `FE-B1-02`, and verify `forward-native` / `encap -> 10.250.0.100` behavior.',
            isSafe: true,
            feedback:
              'Approved fix: routes unknown non-fabric destinations through the Border node while keeping unallocated intra-fabric space isolated.'
          },
          {
            id: 'sda199-act-static-global',
            label: 'Add a global static route `ip route vrf VN_CORP 0.0.0.0 0.0.0.0 10.250.0.100 global` on `FE-B1-02`.',
            isSafe: false,
            feedback:
              'Broken in SD-Access: bypasses VXLAN-GPO encapsulation and leaks overlay VRF traffic directly onto the underlay routing table.'
          },
          {
            id: 'sda199-act-disable-lisp',
            label: 'Disable LISP completely on `FE-B1-02` and bridge `VN_CORP` directly to `BN-01`.',
            isSafe: false,
            feedback:
              'Destroys fabric overlay architecture and breaks macro/micro-segmentation across the campus.'
          }
        ],
        preconditions: [
          'Verify `BN-01` (`10.250.0.100`) actually owns a valid `0.0.0.0/0` route inside `vrf VN_CORP` and has `ipv4 proxy-etr` enabled.',
          'Confirm `use-petr` points to the Border Loopback0 reachable via IS-IS.'
        ],
        riskWarning:
          'Do not set `action: natively-forward` to an underlay router that has no VRF awareness for `VN_CORP`; always encapsulate external traffic via PETR (`BN-01`) so VRF and SGT context remain preserved.',
        fixCommands:
          '! On FE-B1-02:\n' +
          'configure terminal\n' +
          ' router lisp\n' +
          '  instance-id 4099\n' +
          '   service ipv4\n' +
          '    use-petr 10.250.0.100\n' +
          '   exit-service-ipv4\n' +
          '  exit-instance-id\n' +
          'end\n' +
          'clear lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' router lisp\n' +
          '  instance-id 4099\n' +
          '   service ipv4\n' +
          '    no use-petr 10.250.0.100\n' +
          '   exit-service-ipv4\n' +
          '  exit-instance-id\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B1-02# show lisp instance-id 4099 ipv4 map-cache 203.0.113.25\n' +
          '0.0.0.0/0, uptime: 00:00:14, via map-reply, complete\n' +
          '  Locator  Uptime    State   Pri/Wgt\n' +
          '  10.250.0.100  00:00:14  up  1/100 (forward via PETR)\n' +
          '! Ping 203.0.113.25 from VN_CORP host: 5/5 replies (2 ms)',
        preventionSummary:
          'Include negative map-reply action assertions (`never action: drop for 0.0.0.0/0 on active Internet-facing VNs`) in post-change verification scripts.'
      }
    }),

    // 200. Control Plane node overload / high CPU from churn
    makeScenario({
      id: 'sda-sim-cp-node-overload-churn',
      title: 'Control Plane Node CP-01 Spikes to 98% CPU With LISP Map-Register Storms Across Site',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Control Plane Scaling / LISP Churn & CPU Protection',
      stage1: {
        ticketSummary:
          'Fabric-wide endpoint onboarding slowed dramatically and new laptops wait 30+ seconds for connectivity. `CP-01` (`10.250.0.10`) shows `98%` CPU while secondary `CP-02` (`10.250.0.11`) sits at `12%`.',
        reportedTopology:
          '`85 Edge switches` -> `CP-01 (10.250.0.10, primary)` & `CP-02 (10.250.0.11, backup)`.',
        initialConstraints:
          'Do not reload `CP-01` blindly before identifying the source of churn, or the storm will simply crash `CP-02` as well.'
      },
      stage2Probes: [
        {
          id: 'sda200-probe-cp-cpu',
          label: 'Inspect `show processes cpu sorted` and LISP message rate statistics on `CP-01`',
          command:
            'show processes cpu sorted | exclude 0.00\nshow lisp platform statistics\nshow lisp instance-id 4099 ipv4 server summary',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CP-01# show processes cpu sorted | exclude 0.00\n' +
            'CPU utilization for five seconds: 98%/12%; one minute: 96%; five minutes: 95%\n' +
            'PID  Runtime(ms)  5Sec    1Min   Process\n' +
            '412  9812400      74.2%   72.8%  LISP Control\n' +
            'CP-01# show lisp platform statistics\n' +
            'Map-Registers rx/sec: 4820  (normal baseline: <80/sec!)\n' +
            'Top source RLOC: 10.250.0.47 (FE-B4-07) -> 4490 msg/sec',
          analysis:
            'High-signal isolation (+2 min MTTR): `LISP Control` consumes `74.2%` CPU driven almost entirely by one runaway Edge switch (`FE-B4-07`, `10.250.0.47`) firing `4,490` Map-Registers/second!'
        },
        {
          id: 'sda200-probe-fe47-flap',
          label: 'Inspect `FE-B4-07` event log and duplicate IP/MAC flapping alerts',
          command:
            'show logging | include MACFLAP|MOVED|LISP|DUP\nshow device-tracking counters drops',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B4-07# show logging | include MACFLAP|MOVED\n' +
            '*Dec 19 10:14:02.101: %SW_MATM-4-MACFLAP_NOTIF: Host 0050.56aa.1234 in vlan 1021 is flapping between port Gi1/0/5 and port Gi1/0/6\n' +
            '*Dec 19 10:14:02.118: %LISP-4-EID_FLAP: EID 10.251.10.205 rapidly moving between Gi1/0/5 and Gi1/0/6 (unmanaged mini-switch loop!)',
          analysis:
            'High-signal confirmation (+2 min MTTR): Someone plugged an unmanaged hub/mini-switch loop into `FE-B4-07` `Gi1/0/5` and `Gi1/0/6`, causing rapid MAC/EID flap events that flood `CP-01` with Map-Registers.'
        },
        {
          id: 'sda200-probe-ise-load',
          label: 'Check ISE PSN authentication latency dashboard',
          command: 'ISE Live Logs > Auth Latency',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE PSN-01 average latency: 18 ms (normal).',
          analysis:
            'Low-signal detour (+5 min MTTR): ISE authentication is healthy; the bottleneck is strictly `LISP Control` CPU saturation on `CP-01` from the flapping access ports.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda200-hyp-1',
          label: 'A Layer 2 loop / flapping host across `FE-B4-07` `Gi1/0/5–6` generated `4,490` Map-Registers/sec, saturating `LISP Control` CPU on primary Control Plane `CP-01`.',
          isCorrect: true,
          feedback:
            'Confirmed: isolating `FE-B4-07` directly accounts for >93% of the Map-Register storm hitting `CP-01`.'
        },
        {
          id: 'sda200-hyp-2',
          label: 'Catalyst 9500 Control Plane hardware aged out and requires immediate RMA replacement.',
          isCorrect: false,
          feedback:
            'Disproved: Hardware is healthy; CPU load is caused purely by an external signaling storm.'
        },
        {
          id: 'sda200-hyp-3',
          label: 'BGP Internet full-table leak filled `CP-01` RIB.',
          isCorrect: false,
          feedback:
            'Disproved: Top CPU process is `LISP Control`, not `BGP Router`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda200-act-safe',
            label: 'Quarantine/shut down the looping access ports (`Gi1/0/5–6`) on `FE-B4-07`, verify `CP-01` Map-Register rate drops below `100/sec` and CPU normalizes, then apply `storm-control` / `bpduguard` and LISP dampening/CoPP limits.',
            isSafe: true,
            feedback:
              'Approved surgical containment: stops the churn at the exact ingress edge without rebooting `CP-01` or impacting `CP-02`.'
          },
          {
            id: 'sda200-act-reload-cp',
            label: 'Immediately `reload` `CP-01` to clear its CPU queue.',
            isSafe: false,
            feedback:
              'Dangerous: pushes the exact same `4,490` msg/sec storm onto `CP-02`, converting a degraded site into a total dual-CP outage.'
          },
          {
            id: 'sda200-act-shut-uplink',
            label: 'Shut down all Edge switch uplinks on `CP-01` simultaneously.',
            isSafe: false,
            feedback:
              'Massive blast radius: impacts 84 healthy Edge switches instead of isolating two looping ports on `FE-B4-07`.'
          }
        ],
        preconditions: [
          'Verify `Gi1/0/5` and `Gi1/0/6` belong to end-user access VLAN (not critical OT/medical uplinks) before shutting down.',
          'Confirm `CP-02` remains healthy (`<20%` CPU) throughout containment.'
        ],
        riskWarning:
          'Never skip root-source isolation during a Control Plane CPU storm; restarting or failing over Control Plane nodes merely relocates the storm.',
        fixCommands:
          '! On FE-B4-07:\n' +
          'configure terminal\n' +
          ' interface range GigabitEthernet1/0/5 - 6\n' +
          '  shutdown\n' +
          '  description QUARANTINED-LOOP-MAPREG-STORM\n' +
          'end\n' +
          '! Enable BPDU guard & storm-control baseline after physical loop is removed:\n' +
          'configure terminal\n' +
          ' interface range GigabitEthernet1/0/5 - 6\n' +
          '  spanning-tree bpduguard enable\n' +
          '  storm-control broadcast level 1.00\n' +
          '  storm-control action trap\n' +
          'end',
        rollbackCommands:
          '! Only after physical loop cable is confirmed unplugged on site:\n' +
          'configure terminal\n' +
          ' interface range GigabitEthernet1/0/5 - 6\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CP-01# show lisp platform statistics | include Map-Registers\n' +
          'Map-Registers rx/sec: 34  (normal baseline restored)\n' +
          'CP-01# show processes cpu sorted | include five seconds|LISP Control\n' +
          'CPU utilization for five seconds: 11%/2%; one minute: 14%; five minutes: 18%\n' +
          '412  9812400      3.1%    5.4%   LISP Control',
        preventionSummary:
          'Enforce `spanning-tree bpduguard enable`, `storm-control`, and `max-mac` limits (`switchport port-security`) on all fabric access ports; monitor `Map-Registers rx/sec` per RLOC on `CP-01/02` in telemetry dashboards.'
      }
    }),

    // 201. VXLAN-GPO encapsulation drop on incompatible line card / ASIC
    makeScenario({
      id: 'sda-sim-vxlan-gpo-asic-drop',
      title: 'Clients on Chassis Slot 3 Line Card Drop All Cross-Switch Traffic While Slots 1–2 Work',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Catalyst 9400/9600 / UADP ASIC & VXLAN-GPO Support',
      stage1: {
        ticketSummary:
          'In Building 1 MDF (`FE-CORE-C9407`), endpoints plugged into line card slots `1` and `2` reach the whole campus normally, yet after installing a spare line card in slot `3` (`C9400-LC-48TX` vs non-SD-Access legacy SKU), zero packets from slot `3` ever reach remote Edge nodes.',
        reportedTopology:
          '`Clients` -> `FE-CORE-C9407 Slot 3` -> `SUP-1 (UADP 2.0)` -> `VXLAN-GPO udp/4789` -> `Remote Edge`.',
        initialConstraints:
          'Do not force software-switched VXLAN punting on production chassis; verify exact ASIC/SDM/hardware compatibility matrix first.'
      },
      stage2Probes: [
        {
          id: 'sda201-probe-hw-fed',
          label: 'Inspect hardware line card inventory, SDM template, and FED VXLAN drop counters',
          command:
            'show inventory | include Slot 3|C9400\nshow sdm prefer\nshow platform hardware fed switch active qos queue stats internal drop\nshow platform software fed switch active vxlan tunnel',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-CORE-C9407# show inventory | include Slot 3\n' +
            'NAME: "Linecard Slot 3", DESCR: "Catalyst 9400 Series 48-Port UPOE", PID: C9400-LC-48P  (WAIT: Check rev!)\n' +
            'FE-CORE-C9407# show platform hardware fed switch active fwd-asic drops exceptions\n' +
            'VXLAN_ENCAP_UNSUPPORTED / LISP_GPO_DROP: 492811 packets (Slot 3 ASIC instance 2)\n' +
            'FE-CORE-C9407# show sdm prefer\n' +
            'The current template is "default" (NOT "sd-access" / distribution-optimized!)',
          analysis:
            'High-signal isolation (+3 min MTTR): Two critical hardware-layer findings! First, `VXLAN_ENCAP_UNSUPPORTED / LISP_GPO_DROP` surges exclusively on Slot 3 (`492,811` drops) because an older non-VXLAN/unsupported card (or mis-provisioned SDM template missing `vxlan-gpo` carve-out after card insertion) cannot encapsulate GPO/SGT headers in hardware.'
        },
        {
          id: 'sda201-probe-compat-matrix',
          label: 'Check IOS-XE `17.12.x` platform log for line card boot warnings and Fabric role flags',
          command: 'show logging | include Slot 3|unsupported|VXLAN|SDM|LC',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-CORE-C9407# show logging | include Slot 3|unsupported|SDM\n' +
            '*Dec 19 07:45:12.011: %IOSXE-3-PLATFORM: Slot 3 C9400-LC-48P (legacy C9400-LC-48H absent) missing fabric VXLAN-GPO microcode for current SDM profile; SGT header insertion dropped in hardware.\n' +
            'NOTE: Also detected SDM template mismatch after RMA chassis swap (running "default" instead of "distribution").',
          analysis:
            'High-signal confirmation (+2 min MTTR): The platform explicitly logs that the slot 3 module / SDM template cannot perform hardware VXLAN-GPO encapsulation, explaining why Slots 1–2 work while Slot 3 silently drops cross-fabric flows.'
        },
        {
          id: 'sda201-probe-lisp-eid',
          label: 'Check if Slot 3 endpoints registered in `CP-01`',
          command: 'show lisp instance-id 4099 ipv4 server | include 10.251.10.15',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CP-01# show lisp instance-id 4099 ipv4 server | include 10.251.10.15\n' +
            '10.251.10.15/32 -> RLOC 10.250.0.15 (registered OK!)',
          analysis:
            'Low-signal detour (+5 min MTTR): Control plane registration is completely healthy! The failure is purely in the Slot 3 hardware data-plane VXLAN-GPO pipeline.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda201-hyp-1',
          label: 'Chassis `FE-CORE-C9407` is running the wrong hardware SDM template (`default`) alongside a mismatched/unsupported Slot 3 line card lacking VXLAN-GPO microcode, causing `VXLAN_ENCAP_UNSUPPORTED` ASIC drops.',
          isCorrect: true,
          feedback:
            'Confirmed by `VXLAN_ENCAP_UNSUPPORTED / LISP_GPO_DROP` counters exclusively on Slot 3 and the `%IOSXE-3-PLATFORM` boot log.'
        },
        {
          id: 'sda201-hyp-2',
          label: 'IS-IS underlay MTU is set to `1500` on `FE-CORE-C9407` uplinks.',
          isCorrect: false,
          feedback:
            'Disproved: Slots 1 and 2 traverse the exact same uplinks with zero packet loss.'
        },
        {
          id: 'sda201-hyp-3',
          label: 'ISE pushed a `Deny All` SGACL exclusively to Slot 3 users.',
          isCorrect: false,
          feedback:
            'Disproved: Drops happen inside the hardware `VXLAN_ENCAP_UNSUPPORTED` exception counter, not SGACL counters.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda201-act-safe',
            label: 'Schedule a maintenance window to replace the incompatible Slot 3 line card with a supported SD-Access line card SKU per the Catalyst Center compatibility matrix, apply the correct SD-Access SDM template (`sdm prefer distribution` / `network-advantage` license), reload chassis, and verify zero `VXLAN_ENCAP_UNSUPPORTED` drops.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores full line-rate ASIC VXLAN-GPO encapsulation across all slots.'
          },
          {
            id: 'sda201-act-punt-cpu',
            label: 'Force VXLAN encapsulation to punt to chassis CPU software path for Slot 3 ports.',
            isSafe: false,
            feedback:
              'Violates constraint and melts the chassis: software-switching gigabits of VXLAN-GPO traffic exhausts Supervisor CPU.'
          },
          {
            id: 'sda201-act-disable-sgt',
            label: 'Strip TrustSec SGT headers globally across the entire campus to simplify packets.',
            isSafe: false,
            feedback:
              'Severe security regression and fails to fix the underlying mismatched line card / SDM template.'
          }
        ],
        preconditions: [
          'Validate target line card PID, hardware revision, license level (`Network Advantage` + `DNA Advantage`), and Supervisor compatibility in the official Cisco SD-Access Hardware Support Matrix.',
          'Confirm maintenance window approval for chassis reload required by SDM template change.'
        ],
        riskWarning:
          'Changing `sdm prefer` requires a full chassis reload and momentarily drops all ports on Slots 1–3. Verify stack/chassis redundancy before executing.',
        fixCommands:
          '! Step 1: Verify compatible LC installed in Slot 3 and DNA Advantage license active\n' +
          'show license summary\n' +
          '! Step 2: Set proper SDM template in maintenance window & reload:\n' +
          'configure terminal\n' +
          ' sdm prefer distribution\n' +
          'end\n' +
          'write memory\n' +
          '! reload',
        rollbackCommands:
          'configure terminal\n' +
          ' sdm prefer default\n' +
          'end\n' +
          'write memory\n' +
          '! reload (only if required to revert template)',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-CORE-C9407# show sdm prefer\n' +
          'The current template is "distribution" (SD-Access VXLAN-GPO supported)\n' +
          'FE-CORE-C9407# show platform hardware fed switch active fwd-asic drops exceptions | include VXLAN\n' +
          'VXLAN_ENCAP_UNSUPPORTED: 0 packets (incrementing = 0)',
        preventionSummary:
          'Lock spare RMA hardware procurement strictly to the Cisco SD-Access Compatibility Matrix and verify `show sdm prefer` + `show license` during every chassis staging test.'
      }
    }),

    // 202. BUM / ARP flooding blackhole (underlay multicast PIM/SSM broken)
    makeScenario({
      id: 'sda-sim-bum-arp-flood-pim-ssm-broken',
      title: 'Layer 2 Flooding Enabled for Legacy Building Automation Yet Devices Cannot ARP Across Edge Switches',
      severity: 'P2 - High',
      vendorDomain: 'Cisco SD-Access / L2 Flooding / Underlay Multicast PIM-SSM',
      stage1: {
        ticketSummary:
          'An OT Building Management VLAN (`10.251.50.0/24`, `L2 Flooding` enabled in Catalyst Center) requires broadcast/multicast discovery between controllers on `FE-B7-01` and `FE-B7-02`. Same-switch devices discover each other; cross-switch ARP/mDNS fails 100%.',
        reportedTopology:
          '`FE-B7-01 (Lo0 10.250.0.71)` <-> `INT-DIST-03 (PIM-SSM Core)` <-> `FE-B7-02 (Lo0 10.250.0.72)`. Underlay multicast group: `232.0.10.1`.',
        initialConstraints:
          'Keep `L2 Flooding` enabled for the BMS subnet; fix the underlay multicast replication path instead of collapsing the OT network onto one switch.'
      },
      stage2Probes: [
        {
          id: 'sda202-probe-pim-nbr',
          label: 'Inspect PIM neighbors and `show ip mroute 232.0.10.1` across `FE-B7-01`, `INT-DIST-03`, and `FE-B7-02`',
          command:
            'show ip pim neighbor\nshow ip mroute 232.0.10.1\nshow running-config | include ip pim ssm|ip multicast-routing',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B7-01# show ip pim neighbor\n' +
            'Neighbor          Interface                Uptime/Expires    Ver   DR\n' +
            '10.250.10.70      TenGigabitEthernet1/1/1  01:12:04/00:01:28 v2    10.250.10.70\n' +
            'INT-DIST-03# show ip pim neighbor\n' +
            '10.250.10.71      TenGigabitEthernet1/0/1  01:12:04/00:01:28 v2    10.250.10.70\n' +
            '! MISSING neighbor on Te1/0/2 toward FE-B7-02!\n' +
            'FE-B7-02# show running-config interface TenGigabitEthernet1/1/1\n' +
            'interface TenGigabitEthernet1/1/1\n' +
            ' no switchport\n' +
            ' ip address 10.250.10.74 255.255.255.252\n' +
            ' ip router isis\n' +
            ' ! MISSING: ip pim sparse-mode!',
          analysis:
            'High-signal isolation (+2 min MTTR): `FE-B7-02` `Te1/1/1` is missing `ip pim sparse-mode`, so no PIM neighbor forms with `INT-DIST-03` and `(S,G)` SSM join trees for `232.0.10.1` never reach `FE-B7-02`—completely blackholing cross-switch BUM/ARP floods!'
        },
        {
          id: 'sda202-probe-mroute-count',
          label: 'Verify `232.0.10.1` forwarding flags and OIL list on `INT-DIST-03`',
          command: 'show ip mroute 232.0.10.1 count',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'INT-DIST-03# show ip mroute 232.0.10.1\n' +
            '(10.250.0.71, 232.0.10.1), 00:48:11/00:02:41, flags: sT\n' +
            '  Incoming interface: TenGigabitEthernet1/0/1, RPF nbr 10.250.10.71\n' +
            '  Outgoing interface list: Null  <-- ZERO downstream Edge receivers!',
          analysis:
            'Supporting confirmation (+2 min MTTR): `INT-DIST-03` receives flooded BUM packets from `FE-B7-01`, yet its outgoing interface list (`OIL`) is `Null` because `FE-B7-02` cannot send PIM-SSM Joins without `ip pim sparse-mode`.'
        },
        {
          id: 'sda202-probe-cp-lisp',
          label: 'Check `CP-01` LISP database for unicast `/32` EIDs in `10.251.50.0/24`',
          command: 'show lisp instance-id 4120 ipv4 server',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CP-01# show lisp instance-id 4120 ipv4 server\n' +
            'Both BMS controllers registered cleanly for unicast traffic.',
          analysis:
            'Low-signal detour (+5 min MTTR): Unicast LISP registrations succeed; only multicast-replicated BUM/ARP flooding is broken.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda202-hyp-1',
          label: '`FE-B7-02` uplink `Te1/1/1` lacks `ip pim sparse-mode`, preventing PIM adjacency and SSM `(S,G)` tree formation for BUM replication group `232.0.10.1` (`OIL: Null` on `INT-DIST-03`).',
          isCorrect: true,
          feedback:
            'Confirmed by missing PIM neighbor on `INT-DIST-03 Te1/0/2`, missing `ip pim sparse-mode` on `FE-B7-02`, and `Outgoing interface list: Null`.'
        },
        {
          id: 'sda202-hyp-2',
          label: 'No Rendezvous Point (RP) is configured for `232.0.10.1`.',
          isCorrect: false,
          feedback:
            'Disproved: `232.0.0.0/8` uses PIM Source-Specific Multicast (`SSM`), which builds `(S,G)` trees directly without an RP.'
        },
        {
          id: 'sda202-hyp-3',
          label: 'MTU `1500` on `FE-B7-02` dropped all 64-byte ARP packets.',
          isCorrect: false,
          feedback:
            'Disproved: ARP frames encapsulated in VXLAN are well under 1500 bytes, and the missing PIM neighbor directly breaks multicast transport.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda202-act-safe',
            label: 'Enable `ip multicast-routing` (if absent), `ip pim ssm default` globally, and `ip pim sparse-mode` on `FE-B7-02` `Te1/1/1` (plus verify `INT-DIST-03 Te1/0/2`), then confirm PIM neighbor `UP` and non-empty `OIL` for `232.0.10.1`.',
            isSafe: true,
            feedback:
              'Approved fix: restores underlay PIM-SSM native multicast replication required for SD-Access L2 Flooding.'
          },
          {
            id: 'sda202-act-rp-anycast',
            label: 'Configure an Anycast RP and MSDP mesh solely for group `232.0.10.1`.',
            isSafe: false,
            feedback:
              'Misunderstood protocol: `232.0.0.0/8` is SSM (`Source-Specific Multicast`), does not use RPs, and still fails completely without `ip pim sparse-mode` on the interface.'
          },
          {
            id: 'sda202-act-dense-mode',
            label: 'Switch all campus underlay links to `ip pim dense-mode`.',
            isSafe: false,
            feedback:
              'Flood-and-prune catastrophe: degrades campus underlay multicast efficiency and breaks Cisco SD-Access validated design.'
          }
        ],
        preconditions: [
          'Verify `ip multicast-routing` and `ip pim ssm default` exist on `FE-B7-01`, `FE-B7-02`, and `INT-DIST-03`.',
          'Confirm `INT-DIST-03 Te1/0/2` facing `FE-B7-02` already has `ip pim sparse-mode`.'
        ],
        riskWarning:
          'Ensure `ip pim sparse-mode` is enabled consistently across every transit link participating in the RPF path from `FE-B7-01` to `FE-B7-02`.',
        fixCommands:
          '! On FE-B7-02:\n' +
          'configure terminal\n' +
          ' ip multicast-routing\n' +
          ' ip pim ssm default\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  ip pim sparse-mode\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  no ip pim sparse-mode\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'INT-DIST-03# show ip pim neighbor | include 10.250.10.74\n' +
          '10.250.10.74      TenGigabitEthernet1/0/2  00:00:38/00:01:36 v2    10.250.10.74\n' +
          'INT-DIST-03# show ip mroute 232.0.10.1\n' +
          '(10.250.0.71, 232.0.10.1), flags: sT\n' +
          '  Incoming interface: TenGigabitEthernet1/0/1\n' +
          '  Outgoing interface list:\n' +
          '    TenGigabitEthernet1/0/2, Forward/Sparse, 00:00:35/00:02:55',
        preventionSummary:
          'Enable native PIM-SSM (`ip pim sparse-mode` + `ip pim ssm default`) via Catalyst Center underlay templates on every P2P fabric link where L2 Flooding or multicast is deployed, and check `OIL` during acceptance tests.'
      }
    }),

    // 203. QoS DSCP remarking lost across VXLAN outer header
    makeScenario({
      id: 'sda-sim-qos-dscp-lost-vxlan-outer',
      title: 'VoIP Audio Jitters During Backups Because DSCP EF Gets Bleached to Best-Effort on VXLAN Outer Header',
      severity: 'P2 - High',
      vendorDomain: 'Cisco SD-Access / QoS / Inner-to-Outer DSCP Copy & Queuing',
      stage1: {
        ticketSummary:
          'IP phones in `VN_VOICE` (`10.251.30.0/24`) mark RTP packets as `DSCP EF (46)`. During large nightly backups from Building 2, callers report choppy audio on calls traversing `INT-DIST-01` to `BN-01`.',
        reportedTopology:
          '`IP Phone (DSCP EF 46)` -> `FE-B2-02` (VXLAN encap) -> `INT-DIST-01` (congested uplink) -> `BN-01` -> `CUCM / PSTN GW`.',
        initialConstraints:
          'Do not separate voice onto a non-fabric bypass VLAN; preserve end-to-end DSCP `EF` priority queuing inside the SD-Access VXLAN-GPO underlay.'
      },
      stage2Probes: [
        {
          id: 'sda203-probe-qos-policy',
          label: 'Check QoS queuing stats and ingress/egress DSCP markings on `FE-B2-02` and `INT-DIST-01`',
          command:
            'show policy-map interface TenGigabitEthernet1/1/1\nshow running-config interface TenGigabitEthernet1/1/1 | include service-policy\nshow running-config | section class-map|policy-map',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'INT-DIST-01# show policy-map interface TenGigabitEthernet1/0/22\n' +
            '  Class-map: VOICE-PRIORITY (match dscp ef)\n' +
            '    0 packets, 0 bytes  <-- ZERO matches on congested uplink!\n' +
            '  Class-map: class-default (match-any)\n' +
            '    84211920 packets, 412008 drops  <-- ALL voice dumped in BE!\n' +
            'FE-B2-02# show running-config interface GigabitEthernet1/0/12\n' +
            'interface GigabitEthernet1/0/12\n' +
            ' service-policy input MARK-VOICE-RESET-BE  (sets dscp default!)',
          analysis:
            'High-signal isolation (+3 min MTTR): On `INT-DIST-01`, `VOICE-PRIORITY` (`match dscp ef`) matches `0` packets while `class-default` drops `412,008` packets. A legacy ingress policy `MARK-VOICE-RESET-BE` on `FE-B2-02` access port overwrites/bleaches DSCP to `0` (`default`) before VXLAN encapsulation copies inner DSCP to outer DSCP.'
        },
        {
          id: 'sda203-probe-trust-check',
          label: 'Verify outer VXLAN packet DSCP value captured via EPC on `FE-B2-02` uplink',
          command:
            'show monitor capture VXLAN-QOS buffer brief | include 4789',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '1  10.250.0.22 -> 10.250.0.100  UDP 4789  Outer-DSCP: CS0 (0)  Inner-RTP-DSCP: CS0 (0)',
          analysis:
            'High-signal confirmation (+2 min MTTR): Both inner AND outer DSCP are `0` (`CS0`). Because Catalyst 9300 copies inner DSCP to outer DSCP during VXLAN-GPO encapsulation, bleaching at access ingress destroys priority queuing across the entire underlay.'
        },
        {
          id: 'sda203-probe-mtu-check',
          label: 'Check interface MTU on `INT-DIST-01`',
          command: 'show interface TenGigabitEthernet1/0/22 | include MTU',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '  MTU 9100 bytes',
          analysis:
            'Low-signal detour (+5 min MTTR): MTU is healthy (`9100`); drops occur purely in the `class-default` Best-Effort tail-drop queue.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda203-hyp-1',
          label: 'A legacy ingress policy (`MARK-VOICE-RESET-BE`) on `FE-B2-02` resets inner DSCP `EF (46)` to `0` (`CS0`), so VXLAN-GPO copies `CS0` to the outer header and `INT-DIST-01` tail-drops voice in `class-default`.',
          isCorrect: true,
          feedback:
            'Confirmed by EPC capture (`Outer-DSCP: CS0`, `Inner-RTP-DSCP: CS0`) and `0` packets matching `VOICE-PRIORITY` on `INT-DIST-01`.'
        },
        {
          id: 'sda203-hyp-2',
          label: 'VXLAN-GPO protocol strips DSCP bits and cannot carry QoS markings.',
          isCorrect: false,
          feedback:
            'Disproved: IOS-XE SD-Access natively copies inner DSCP to outer IP header DSCP (RFC 7348 / Catalyst 9k pipeline) to preserve end-to-end queuing.'
        },
        {
          id: 'sda203-hyp-3',
          label: 'LISP Control Plane prioritized backup traffic ahead of VoIP.',
          isCorrect: false,
          feedback:
            'Disproved: LISP is control-plane only; data-plane queuing is handled by interface MQC policies on the underlay.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda203-act-safe',
            label: 'Replace `MARK-VOICE-RESET-BE` on `FE-B2-02` with the Catalyst Center Application Policy / AutoQoS voice-trust ingress policy preserving `DSCP EF (46)` for voice RTP (and `CS3` for signaling), then verify outer UDP `4789` carries `EF (46)` and matches `VOICE-PRIORITY` on `INT-DIST-01`.',
            isSafe: true,
            feedback:
              'Approved fix: restores end-to-end inner-to-outer DSCP fidelity so underlay priority queues protect voice during backup bursts.'
          },
          {
            id: 'sda203-act-prioritize-all-vxlan',
            label: 'Put all `UDP 4789` VXLAN traffic into the strict priority (`LLQ`) queue on `INT-DIST-01`.',
            isSafe: false,
            feedback:
              'Catastrophic QoS design: puts bulk backups, video, and voice in the exact same LLQ queue, starving routing protocols and offering zero protection to voice.'
          },
          {
            id: 'sda203-act-bypass-fabric',
            label: 'Remove `VN_VOICE` from SD-Access and build a parallel dedicated physical voice switch network.',
            isSafe: false,
            feedback:
              'Violates constraint and wastes capital: SD-Access natively supports enterprise QoS when ingress trust/marking policies are accurate.'
          }
        ],
        preconditions: [
          'Verify `FE-B2-02` ingress class-maps classify voice RTP (`dscp ef` / IP phone vendor OUI) without trusting arbitrary PC-spoofed `EF` markings.',
          'Confirm `INT-DIST-01` egress MQC policy prioritizes `DSCP EF` with a bounded police rate (`priority percent 15`).'
        ],
        riskWarning:
          'Never leave an unbounded strict priority queue without policing; otherwise misbehaving applications marked `EF` can starve IS-IS/BFD control traffic.',
        fixCommands:
          '! On FE-B2-02 (align to standard Catalyst Center QoS ingress policy):\n' +
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/12\n' +
          '  no service-policy input MARK-VOICE-RESET-BE\n' +
          '  service-policy input TRUST-VOICE-DSCP\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/12\n' +
          '  no service-policy input TRUST-VOICE-DSCP\n' +
          '  service-policy input MARK-VOICE-RESET-BE\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          '1  10.250.0.22 -> 10.250.0.100  UDP 4789  Outer-DSCP: EF (46)  Inner-RTP-DSCP: EF (46)\n' +
          'INT-DIST-01# show policy-map interface TenGigabitEthernet1/0/22\n' +
          '  Class-map: VOICE-PRIORITY (match dscp ef)\n' +
          '    18412 packets, 0 drops  (priority queue active!)',
        preventionSummary:
          'Deploy QoS policies strictly via Catalyst Center Application Policy / golden access templates and verify outer `UDP 4789` DSCP bits with EPC during voice acceptance testing.'
      }
    }),

    // 204. MACsec + VXLAN MTU overflow on WAN/campus uplink
    makeScenario({
      id: 'sda-sim-macsec-vxlan-mtu-overflow',
      title: 'Enabling 802.1AE MACsec on Campus Fiber Uplink Causes Large SMB/HTTPS Transfers to Freeze',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / 802.1AE MACsec + VXLAN-GPO / Combined MTU Budget',
      stage1: {
        ticketSummary:
          'Right after enabling `MACsec (GCM-AES-256)` on the inter-building fiber link between `FE-B5-01` and `INT-DIST-02` (`MTU 1550` carrier ceiling?), small pings and SSH stay up, yet SMB file copies and TLS transfers freeze mid-stream.',
        reportedTopology:
          '`FE-B5-01 (Te1/1/1, MACsec + VXLAN-GPO)` <-> `Carrier Wave (L2 MTU 1560)` <-> `INT-DIST-02 (Te1/0/5)`.',
        initialConstraints:
          'Do NOT disable MACsec encryption on this dark-fiber segment (regulatory compliance requirement); resolve the combined overhead MTU conflict safely.'
      },
      stage2Probes: [
        {
          id: 'sda204-probe-overhead-calc',
          label: 'Check MACsec session state, interface MTU, and DF-bit payload sweep across the MACsec link',
          command:
            'show macsec summary\nshow interface TenGigabitEthernet1/1/1 | include MTU|drop\nping 10.250.10.50 size 1500 df-bit\nping 10.250.10.50 size 1530 df-bit',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B5-01# show macsec summary\n' +
            'Interface   Transmit SC  Receive SC   Replay Window  Cipher\n' +
            'Te1/1/1     1            1            0              GCM-AES-256\n' +
            'FE-B5-01# show interface TenGigabitEthernet1/1/1 | include MTU\n' +
            '  MTU 9100 bytes\n' +
            'FE-B5-01# ping 10.250.10.50 size 1500 df-bit\n' +
            'Success rate is 100 percent (5/5)\n' +
            'FE-B5-01# ping 10.250.10.50 size 1530 df-bit\n' +
            'Success rate is 0 percent (0/5)  <-- Carrier L2 drops at >1560 bytes!\n' +
            '! Overhead math: 1500 inner + 54 VXLAN-GPO + 32 MACsec = 1586 bytes (+18 L2 = 1604)!',
          analysis:
            'High-signal isolation (+2 min MTTR): Both switches think MTU is `9100`, yet the carrier L2 Ethernet transport enforces `1560` bytes. Adding VXLAN-GPO (`50–54B`) **plus** MACsec (`32B` SecTAG/ICV) pushes a 1500-byte user packet to `~1586` L3 / `1604` L2 bytes—silently dropped by the carrier!'
        },
        {
          id: 'sda204-probe-mka',
          label: 'Verify MKA key agreement and replay errors on `FE-B5-01`',
          command: 'show mka sessions detail\nshow macsec statistics interface TenGigabitEthernet1/1/1',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B5-01# show mka sessions detail\n' +
            'Status: SECURED - Secured CA using MKA (0 replay errors, 0 decrypt errors)\n' +
            'FE-B5-01# show macsec statistics interface TenGigabitEthernet1/1/1 | include Dropped\n' +
            'OutPktsTooLong: 0   InPktsBadTag: 0  (carrier silently drops oversized frames mid-wire!)',
          analysis:
            'Supporting confirmation (+2 min MTTR): MACsec encryption itself is healthy with zero bad tags or decrypt errors; packets vanish strictly due to frame size exceeding the carrier L2 cap.'
        },
        {
          id: 'sda204-probe-sxp',
          label: 'Inspect SXP speaker status on `INT-DIST-02`',
          command: 'show cts sxp connections',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'SXP connections unaffected; unrelated to encrypted L2 WAN link MTU.',
          analysis:
            'Low-signal detour (+5 min MTTR): SXP carries IP-to-SGT metadata and has zero bearing on MACsec + VXLAN frame overhead.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda204-hyp-1',
          label: 'Combined VXLAN-GPO (`50–54B`) + 802.1AE MACsec (`32B`) overhead pushes 1500-byte inner frames to `~1586`–`1604` bytes on wire, exceeding the carrier Ethernet `1560`-byte ceiling while switches mistakenly assume `9100`.',
          isCorrect: true,
          feedback:
            'Confirmed by overhead math (`1500 + 54 + 32 + 18 = 1604 > 1560`), clean MKA session status, and DF-bit drop between `1500` and `1530` bytes.'
        },
        {
          id: 'sda204-hyp-2',
          label: 'MACsec replay-window dropped large SMB frames out of order.',
          isCorrect: false,
          feedback:
            'Disproved: `show mka sessions detail` reports `0` replay errors and `0` decrypt errors.'
        },
        {
          id: 'sda204-hyp-3',
          label: 'AES-256 cipher unsupported by `INT-DIST-02` ASIC.',
          isCorrect: false,
          feedback:
            'Disproved: MKA negotiated `GCM-AES-256` in `SECURED` state and passes small frames cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda204-act-safe',
            label: 'Keep MACsec enabled, raise the carrier L2 Ethernet service MTU to `>=9100` (minimum `1620` emergency ceiling, standard `9100`–`9216`), and if carrier upgrade requires lead time, temporarily clamp Edge/Border TCP MSS (`1360`) and lower link IP MTU explicitly (`1460`) only until carrier jumbo is active.',
            isSafe: true,
            feedback:
              'Approved compliance-preserving fix: keeps MACsec active while matching the combined VXLAN-GPO + MACsec + L2 overhead budget.'
          },
          {
            id: 'sda204-act-disable-macsec',
            label: 'Disable `macsec` on `Te1/1/1` permanently so packets shrink back under `1560` bytes.',
            isSafe: false,
            feedback:
              'Violates regulatory constraint: removes required link-layer encryption on inter-building fiber.'
          },
          {
            id: 'sda204-act-ignore-carrier',
            label: 'Raise switch interface MTU from `9100` to `9216` without contacting the carrier.',
            isSafe: false,
            feedback:
              'Useless change: the bottleneck is the carrier Ethernet service ceiling (`1560`), not the switch MTU setting.'
          }
        ],
        preconditions: [
          'Document exact carrier circuit ID and current L2 frame ceiling (`1560B`) before submitting jumbo-frame order.',
          'Confirm both `FE-B5-01` and `INT-DIST-02` support `9100`–`9216` bytes with `GCM-AES-256` enabled.'
        ],
        riskWarning:
          'When budgeting SD-Access + MACsec MTU, ALWAYS add L3 payload + VXLAN-GPO (`50B` IPv4 / `54B` + 802.1Q) + MACsec (`32B` SecTAG+ICV) + outer Ethernet (`14–18B`). Never assume `1500` or `1550` is enough.',
        fixCommands:
          '! Step 1: Order carrier jumbo upgrade to >=9100B (prefer 9216B).\n' +
          '! Step 2: Emergency bridge ONLY while awaiting carrier change (keeps MACsec ON):\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  ip mtu 1500\n' +
          '  ip tcp adjust-mss 1360\n' +
          'end\n' +
          '! Step 3: After carrier enables 9100B+, remove temporary caps and re-verify ping size 8900 df-bit.',
        rollbackCommands:
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  no ip tcp adjust-mss\n' +
          '  ip mtu 9100\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B5-01# ping 10.250.10.50 size 8900 df-bit\n' +
          'Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms\n' +
          'FE-B5-01# show macsec summary | include Te1/1/1\n' +
          'Te1/1/1     1            1            0              GCM-AES-256\n' +
          '! Large 5 GB SMB copy completes at full line rate with 0 stalls.',
        preventionSummary:
          'Add combined VXLAN-GPO + MACsec MTU budget validation (`ping size 8900 df-bit` WITH MACsec active) to every dark-fiber and metro-E carrier commissioning test plan.'
      }
    }),

    // 205. ISE pxGrid sync outage blocking new TrustSec matrix download
    makeScenario({
      id: 'sda-sim-ise-pxgrid-sync-outage',
      title: 'New TrustSec SGACL Policy Deployed in ISE Never Appears on Catalyst Center or Fabric Edge Nodes',
      severity: 'P2 - High',
      vendorDomain: 'Cisco SD-Access / ISE 3.x pxGrid / Catalyst Center Policy Sync',
      stage1: {
        ticketSummary:
          'Security updated the TrustSec matrix in Cisco ISE (`10.250.2.10`) adding a new contract denying `SGT 15 (Contractors)` to `SGT 20 (ERP_Servers)`. Two hours later, Catalyst Center (`10.250.1.10`) still displays the old matrix and `FE-B1-01` enforces stale rules.',
        reportedTopology:
          '`ISE PAN/pxGrid (10.250.2.10)` <-> `TCP 8910 pxGrid` <-> `Catalyst Center (10.250.1.10)` -> `FE-B1-01 (CTS env-data)`.',
        initialConstraints:
          'Do not disable TLS certificate verification on pxGrid or fall back to manual local SGACLs on switches; restore authenticated pxGrid sync.'
      },
      stage2Probes: [
        {
          id: 'sda205-probe-pxgrid-cert',
          label: 'Check ISE pxGrid client status and Catalyst Center ISE integration logs',
          command:
            'ISE GUI > Administration > pxGrid Services > Diagnostics\nCatalyst Center > System > Settings > Authentication and Policy Servers',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Catalyst Center ISE Status: ACTIVE (RADIUS OK) | pxGrid Status: DISCONNECTED\n' +
            'Error: TLS handshake failed on TCP 8910 to 10.250.2.10\n' +
            'Detail: PKIX path validation failed — ISE pxGrid server cert expired Dec 18 23:59:59 UTC',
          analysis:
            'High-signal isolation (+2 min MTTR): RADIUS/TACACS stays healthy, yet the **pxGrid certificate on ISE expired yesterday**, severing TCP `8910` mTLS sync so Catalyst Center never receives TrustSec SGACL/matrix updates!'
        },
        {
          id: 'sda205-probe-cts-env',
          label: 'Inspect TrustSec environment data version and last download on `FE-B1-01`',
          command:
            'show cts environment-data\nshow cts role-based permissions from 15 to 20',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B1-01# show cts environment-data\n' +
            'Last download: 2 days 04:11:02 ago  (Status: COMPLETE, stale!)\n' +
            'FE-B1-01# show cts role-based permissions from 15 to 20\n' +
            'RBACL IP Version: 0 (Permit IP - default stale matrix)',
          analysis:
            'Supporting confirmation (+2 min MTTR): `FE-B1-01` continues running the 2-day-old cached matrix cleanly—proving the outage is upstream in the ISE-to-Catalyst-Center pxGrid sync channel (or CoA push), not switch TCAM.'
        },
        {
          id: 'sda205-probe-lisp-map',
          label: 'Check LISP Map-Cache on `FE-B1-01` for `SGT 20` ERP server',
          command: 'show lisp instance-id 4099 ipv4 map-cache 10.251.90.50',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '10.251.90.50/32 -> RLOC 10.250.0.100 (forwarding normally)',
          analysis:
            'Low-signal detour (+5 min MTTR): LISP routing works fine; the new TrustSec rule simply never propagated out of ISE.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda205-hyp-1',
          label: 'ISE pxGrid server certificate expired, breaking mTLS (`TCP 8910`) between ISE and Catalyst Center and stalling TrustSec matrix synchronization to Edge nodes.',
          isCorrect: true,
          feedback:
            'Exact match: `PKIX path validation failed — cert expired` cleanly explains why RADIUS stayed `ACTIVE` while pxGrid dropped and `FE-B1-01` froze on a 2-day-old matrix.'
        },
        {
          id: 'sda205-hyp-2',
          label: '`FE-B1-01` lost its `cts credentials` PAC with ISE PSN.',
          isCorrect: false,
          feedback:
            'Disproved: The sync failure happens upstream between ISE pxGrid and Catalyst Center before switches ever receive the updated policy.'
        },
        {
          id: 'sda205-hyp-3',
          label: 'VXLAN-GPO cannot transport `SGT 15`.',
          isCorrect: false,
          feedback:
            'Disproved: VXLAN-GPO carries a 16-bit SGT field (0–65535); `SGT 15` is fully supported.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda205-act-safe',
            label: 'Renew and bind the enterprise-CA-signed ISE pxGrid certificate (keeping mTLS strict validation on), import the updated CA/root chain into Catalyst Center Trustpool if rotated, re-approve the pxGrid client on ISE, trigger TrustSec Policy Resync, and verify `FE-B1-01` downloads the new matrix version.',
            isSafe: true,
            feedback:
              'Approved fix: restores encrypted, mutually authenticated pxGrid synchronization without weakening PKI security.'
          },
          {
            id: 'sda205-act-manual-sgacl',
            label: 'SSH into all 85 Edge switches and manually type `cts role-based permissions from 15 to 20 deny` locally.',
            isSafe: false,
            feedback:
              'Violates constraint and causes severe drift: next time ISE syncs, manual switch entries get overwritten or diverge unpredictably.'
          },
          {
            id: 'sda205-act-selfsigned-disable',
            label: 'Disable certificate validation and trust-chain verification for pxGrid permanently.',
            isSafe: false,
            feedback:
              'Violates constraint and exposes TrustSec policy distribution to man-in-the-middle tampering.'
          }
        ],
        preconditions: [
          'Verify NTP synchronization across ISE PAN/pxGrid (`10.250.2.10`), Catalyst Center (`10.250.1.10`), and CA server.',
          'Confirm the renewed ISE certificate contains both `Server Auth` and `Client Auth` EKU and matching SANs (FQDN + IP).'
        ],
        riskWarning:
          'Replacing the active ISE pxGrid certificate briefly restarts the pxGrid service (~15–30 seconds), momentarily dropping active subscribers (Catalyst Center, FMC, Stealthwatch) before auto-reconnect.',
        fixCommands:
          '! 1. ISE GUI: System > Certificates > Renew pxGrid System Certificate (EKU: Server+Client Auth)\n' +
          '! 2. Catalyst Center: System > Settings > Trustpool (confirm CA chain present)\n' +
          '! 3. Catalyst Center: Policy > Group-Based Access Control > Re-Sync with ISE\n' +
          '! 4. Verify switch download (CLI):\n' +
          'cts refresh environment-data\n' +
          'show cts role-based permissions from 15 to 20',
        rollbackCommands:
          '! Restore previous certificate binding ONLY if new CA chain is missing on subscribers\n' +
          '! (Note: expired cert will still fail mTLS; fix CA chain rather than reverting to expired cert.)',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Catalyst Center ISE Status: ACTIVE | pxGrid Status: ACTIVE (Connected)\n' +
          'FE-B1-01# show cts role-based permissions from 15 to 20\n' +
          'RBACL IP Version: 0 (DENY-CONTRACTOR-TO-ERP -> loaded from ISE, refresh 00:00:18 ago)',
        preventionSummary:
          'Monitor certificate expiration (`<30` days warning) for ISE pxGrid/EAP, Catalyst Center, and WLCs via automated SIEM/Prometheus checks and automate renewal via ACME/SCEP.'
      }
    }),

    // 206. SGACL deny silently blocking legitimate ERP traffic (unknown SGT)
    makeScenario({
      id: 'sda-sim-sgacl-deny-unknown-sgt-erp',
      title: 'Branch Users Reach ERP Until TrustSec Enforcement Turns On, Then Fail With Unknown SGT (0)',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / TrustSec Egress SGACL / SGT 0 (Unknown) Trap',
      stage1: {
        ticketSummary:
          'Right after flipping the TrustSec matrix from Monitor to Enforce mode for `SGT 20 (ERP_Servers)`, campus fabric users (`SGT 4 Employees`) still reach ERP normally, yet users from a non-fabric legacy branch (`10.251.80.0/24`) are suddenly 100% blocked!',
        reportedTopology:
          '`Legacy Branch 10.251.80.0/24` -> `WAN Router` -> `BN-01` -> `FE-DC-01 (ERP 10.251.90.50, SGT 20)`.',
        initialConstraints:
          'Keep TrustSec Enforcement active for `SGT 20 (ERP_Servers)` and do not open `Permit IP` from `SGT 0 (Unknown)` globally.'
      },
      stage2Probes: [
        {
          id: 'sda206-probe-cts-counters',
          label: 'Check TrustSec RBACL counters and IP-to-SGT table on `FE-DC-01` (ERP switch)',
          command:
            'show cts role-based counters from 0 to 20\nshow cts role-based sgt-map all | include 10.251.80\nshow cts role-based permissions from 0 to 20',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-DC-01# show cts role-based counters from 0 to 20\n' +
            'From: 0 (Unknown)  To: 20 (ERP_Servers)  HW-Deny: 842910  SW-Deny: 0  <-- DROPPING!\n' +
            'FE-DC-01# show cts role-based sgt-map all | include 10.251.80\n' +
            '! (NO IP-to-SGT binding exists for 10.251.80.0/24!)\n' +
            'FE-DC-01# show cts role-based permissions from 0 to 20\n' +
            'RBACL IP: DENY_ALL_IP (deny ip)',
          analysis:
            'High-signal isolation (+2 min MTTR): Non-fabric branch traffic arrives at `FE-DC-01` with **`SGT 0 (Unknown)`** because no IP-to-SGT mapping (subnet-to-SGT static binding or SXP) exists for `10.251.80.0/24`, immediately hitting `DENY_ALL_IP` for `0 -> 20`!'
        },
        {
          id: 'sda206-probe-sgt-emp',
          label: 'Verify campus `SGT 4 (Employees)` counter to `SGT 20` for comparison',
          command: 'show cts role-based counters from 4 to 20',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-DC-01# show cts role-based counters from 4 to 20\n' +
            'From: 4  To: 20  HW-Permit: 1924112  HW-Deny: 0',
          analysis:
            'Supporting confirmation (+2 min MTTR): Campus fabric users carry `SGT 4` inline via VXLAN-GPO and match the explicit permit rule, proving the ERP contract itself is correct for tagged traffic.'
        },
        {
          id: 'sda206-probe-bgp-branch',
          label: 'Check BGP routing table on `BN-01` for `10.251.80.0/24`',
          command: 'show ip route vrf VN_CORP 10.251.80.0',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Routing entry for 10.251.80.0/24 via WAN Router (valid path present).',
          analysis:
            'Low-signal detour (+5 min MTTR): L3 routing is healthy; traffic reaches `FE-DC-01` and gets dropped strictly by egress SGACL `0 -> 20`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda206-hyp-1',
          label: 'Legacy branch subnet `10.251.80.0/24` lacks an IP-to-SGT classification mapping (subnet-to-SGT or SXP), arriving at `FE-DC-01` tagged `SGT 0 (Unknown)` and hitting the enforced `DENY_ALL_IP` SGACL to `SGT 20`.',
          isCorrect: true,
          feedback:
            'Exact match: `842,910` `HW-Deny` hits on `From: 0 (Unknown) To: 20 (ERP_Servers)` with zero `sgt-map` entries for `10.251.80.0/24`.'
        },
        {
          id: 'sda206-hyp-2',
          label: 'WAN router stripped VXLAN-GPO headers inside the campus fabric.',
          isCorrect: false,
          feedback:
            'Disproved: The legacy branch is non-fabric; it never encapsulated in VXLAN-GPO in the first place, so classification must happen via SXP or Border/ISE IP-to-SGT mapping.'
        },
        {
          id: 'sda206-hyp-3',
          label: 'ERP server NIC dropped TCP packets due to VLAN mismatch.',
          isCorrect: false,
          feedback:
            'Disproved: `FE-DC-01` hardware SGACL counters dropped all `842,910` packets before they ever exited toward the ERP server.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda206-act-safe',
            label: 'Add the authoritative subnet-to-SGT mapping (`10.251.80.0/24 -> SGT 4 Employees` or dedicated `SGT 8 Legacy_Branch`) in ISE IP-SGT Static Mappings / SXP propagation to `BN-01` and `FE-DC-01`, verify `SGT 4/8 -> 20` SGACL permits ERP, and confirm `0 -> 20` drops stop.',
            isSafe: true,
            feedback:
              'Approved Zero-Trust fix: classifies legacy branch traffic explicitly without weakening `SGT 0 (Unknown)` default-deny protection.'
          },
          {
            id: 'sda206-act-permit-sgt0',
            label: 'Change TrustSec cell `SGT 0 (Unknown) -> SGT 20 (ERP_Servers)` to `Permit IP` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint and breaks micro-segmentation: allows any unclassified or spoofed endpoint to bypass ERP authorization.'
          },
          {
            id: 'sda206-act-disable-cts',
            label: 'Run `no cts role-based enforcement` on `FE-DC-01` globally.',
            isSafe: false,
            feedback:
              'Violates constraint: disables TrustSec enforcement for every server connected to `FE-DC-01`.'
          }
        ],
        preconditions: [
          'Verify `10.251.80.0/24` does not overlap with guest/untrusted branch subnets before assigning `SGT 4` (prefer a dedicated `SGT 8 Legacy_Branch` if mixed).',
          'Confirm `FE-DC-01` and `BN-01` receive SXP/ISE mappings consistently (`show cts role-based sgt-map all`).'
        ],
        riskWarning:
          'Before flipping ANY TrustSec matrix cell from Monitor to Enforce in production, always run Monitor mode for 7–14 days and inspect `From: 0 (Unknown)` hits to uncover untagged legacy subnets.',
        fixCommands:
          '! Preferred: Push via ISE > Work Centers > TrustSec > Components > IP SGT Static Mapping + SXP\n' +
          '! Emergency CLI equivalent on BN-01 (only after change approval):\n' +
          'configure terminal\n' +
          ' cts role-based sgt-map vrf VN_CORP 10.251.80.0/24 sgt 8\n' +
          'end\n' +
          '! Confirm SGT 8 -> SGT 20 contract permits ERP TCP/443 in ISE matrix!',
        rollbackCommands:
          'configure terminal\n' +
          ' no cts role-based sgt-map vrf VN_CORP 10.251.80.0/24 sgt 8\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-DC-01# show cts role-based sgt-map all | include 10.251.80\n' +
          '10.251.80.0/24   VN_CORP   8   SXP/Static\n' +
          'FE-DC-01# show cts role-based counters from 8 to 20\n' +
          'From: 8  To: 20  HW-Permit: 12490  HW-Deny: 0  (0->20 deny stopped!)',
        preventionSummary:
          'Require a mandatory TrustSec Monitor-mode baseline reviewing `show cts role-based counters from 0` and full IPAM-to-SGT mapping of non-fabric branches before enabling SGACL enforcement.'
      }
    }),

    // 207. SXP speaker/listener down between Edge and Fusion firewall
    makeScenario({
      id: 'sda-sim-sxp-speaker-listener-down',
      title: 'Fusion Firewall Sees Zero Dynamic SGT Bindings After SXP Peer Change',
      severity: 'P2 - High',
      vendorDomain: 'Cisco SD-Access / TrustSec SXP (TCP 64999) / Border-to-Firewall Integration',
      stage1: {
        ticketSummary:
          'Campus Border `BN-01` (`10.250.0.100`) forwards user traffic cleanly to Fusion Firewall `FW-FUSION-01` (`10.250.5.10`), yet firewall rules matching dynamic SGT `Employees (4)` suddenly stop matching and fall into the generic untrusted rule.',
        reportedTopology:
          '`BN-01 (SXP Speaker 10.250.0.100)` <-> `TCP 64999` <-> `FW-FUSION-01 (SXP Listener 10.250.5.10)`.',
        initialConstraints:
          'Do not replace dynamic SGT-based firewall rules with broad `/16` IP rules; restore the authenticated SXP v4 speaker/listener channel.'
      },
      stage2Probes: [
        {
          id: 'sda207-probe-sxp-conn',
          label: 'Inspect `show cts sxp connections` and `show cts sxp summary` on `BN-01`',
          command:
            'show cts sxp summary\nshow cts sxp connections detail\nshow logging | include SXP',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BN-01# show cts sxp connections detail\n' +
            'Peer_IP        Source_IP      Conn_Status  Duration   Mode_Local/Peer  Version\n' +
            '10.250.5.10    10.250.0.100   Pending On   00:00:00   Speaker/Listener v4\n' +
            'BN-01# show logging | include SXP\n' +
            '*Dec 19 11:04:10.011: %CTS-3-SXP_CONN_ERROR: Peer 10.250.5.10 TCP 64999 connection reset / password mismatch (TCP-MD5 fail)',
          analysis:
            'High-signal isolation (+2 min MTTR): The SXP connection between `BN-01` and `FW-FUSION-01` is stuck in `Pending On` with `%CTS-3-SXP_CONN_ERROR: password mismatch (TCP-MD5 fail)` on TCP `64999`!'
        },
        {
          id: 'sda207-probe-fw-sxp',
          label: 'Verify SXP default password and peer mode configuration on `FW-FUSION-01`',
          command: 'show running-config cts sxp (or FW CLI equivalent)',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FW-FUSION-01# show cts sxp connections\n' +
            'Peer 10.250.0.100  State: Off  Local Mode: Listener  Password: <rotated-2026Q4>\n' +
            '! BN-01 still uses <old-2026Q3> default password!',
          analysis:
            'High-signal confirmation (+2 min MTTR): Quarterly password rotation updated `FW-FUSION-01` SXP MD5 secret without updating `BN-01`, instantly severing TCP `64999` and flushing learned IP-to-SGT bindings on the firewall.'
        },
        {
          id: 'sda207-probe-vxlan-sgt',
          label: 'Check VXLAN-GPO encapsulation inside the fabric on `FE-B1-01`',
          command: 'show lisp instance-id 4099 ipv4 database | head 10',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Intra-fabric SGT tagging over VXLAN-GPO is operating normally.',
          analysis:
            'Low-signal detour (+5 min MTTR): VXLAN-GPO works inside the fabric; only the out-of-band SXP control channel toward the non-CTS firewall broke.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda207-hyp-1',
          label: 'Mismatched SXP TCP-MD5 password after secret rotation on `FW-FUSION-01` dropped the `TCP 64999` speaker/listener connection, leaving the firewall with zero dynamic IP-to-SGT bindings.',
          isCorrect: true,
          feedback:
            'Confirmed by `Pending On` state, `%CTS-3-SXP_CONN_ERROR`, and mismatched secret version between `BN-01` and `FW-FUSION-01`.'
        },
        {
          id: 'sda207-hyp-2',
          label: 'Both devices were configured as `Speaker` instead of `Speaker`/`Listener`.',
          isCorrect: false,
          feedback:
            'Disproved: `show cts sxp connections detail` explicitly confirms `Speaker/Listener` mode.'
        },
        {
          id: 'sda207-hyp-3',
          label: 'SXP version 4 does not support IPv4 bindings.',
          isCorrect: false,
          feedback:
            'Disproved: SXP v4 supports IPv4, IPv6, and VRF/subnet bindings with keepalives.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda207-act-safe',
            label: 'Update `BN-01` SXP peer password (preferring per-peer secret via secret vault / Catalyst Center automation) to match `FW-FUSION-01`, verify connection reaches `On` (`v4`), and confirm IP-to-SGT binding count repopulates on the firewall.',
            isSafe: true,
            feedback:
              'Approved fix: restores encrypted/authenticated TCP `64999` SXP propagation with zero downgrade in firewall policy granularity.'
          },
          {
            id: 'sda207-act-no-pass',
            label: 'Remove SXP passwords (`password none`) on both `BN-01` and `FW-FUSION-01`.',
            isSafe: false,
            feedback:
              'Security regression: leaves TCP `64999` unauthenticated and vulnerable to spoofed IP-to-SGT injection.'
          },
          {
            id: 'sda207-act-broad-fw',
            label: 'Delete SGT conditions on `FW-FUSION-01` and allow `10.251.0.0/16` unrestricted access.',
            isSafe: false,
            feedback:
              'Violates constraint and destroys least-privilege firewall enforcement.'
          }
        ],
        preconditions: [
          'Retrieve the approved SXP secret from the password vault (never hardcode plaintext in git or chat).',
          'Confirm both peers allow TCP `64999` bidirectionally between `10.250.0.100` and `10.250.5.10`.'
        ],
        riskWarning:
          'Avoid relying on a single shared global `cts sxp default password` if rotating one peer at a time; use peer-specific passwords or synchronized automation to prevent outages.',
        fixCommands:
          '! On BN-01 (replace <VAULT_SXP_SECRET> from approved secret manager):\n' +
          'configure terminal\n' +
          ' cts sxp connection peer 10.250.5.10 source 10.250.0.100 password key-chain SXP_ROTATED_KC mode local speaker\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          '! Only if rolling back BOTH BN-01 and FW-FUSION-01 together in coordinated change:\n' +
          'configure terminal\n' +
          ' no cts sxp connection peer 10.250.5.10 source 10.250.0.100\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'BN-01# show cts sxp connections\n' +
          'Peer_IP        Source_IP      Conn_Status  Duration   Mode_Local/Peer  Version\n' +
          '10.250.5.10    10.250.0.100   On           00:00:54   Speaker/Listener v4\n' +
          '! FW-FUSION-01 dynamic SGT bindings received: 1,422 IP-to-SGT entries',
        preventionSummary:
          'Manage SXP peer credentials through coordinated IaC/Catalyst Center rotation workflows and alert immediately if any SXP connection leaves `On` state for >60 seconds.'
      }
    }),

    // 208. TCAM exhaustion from oversized SGACL matrix on Catalyst 9300
    makeScenario({
      id: 'sda-sim-tcam-exhaustion-sgacl-c9300',
      title: 'Catalyst 9300 Edge Switch Fails to Program New SGACLs and Logs Hardware TCAM Full Errors',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Catalyst 9300 UADP / SGACL & TCAM Resource Exhaustion',
      stage1: {
        ticketSummary:
          'After security expanded the TrustSec matrix with 900+ micro-segmented SGTs and granular L4 port-list ACEs, `FE-B3-04` (`C9300-48U`) began logging `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` and failing to enforce newly added SGACLs, punting or denying flows unpredictably.',
        reportedTopology:
          '`FE-B3-04 (C9300-48U)` receiving full TrustSec download (`900+ SGTs`, `4800+ SGACL ACEs`) from `ISE (10.250.2.10)`.',
        initialConstraints:
          'Do not globally disable TrustSec enforcement across the building; optimize SGACL/TCAM consumption safely and restore deterministic hardware enforcement.'
      },
      stage2Probes: [
        {
          id: 'sda208-probe-tcam-util',
          label: 'Inspect hardware TCAM utilization and FMFP/FED download errors on `FE-B3-04`',
          command:
            'show platform hardware fed switch active fwd-asic resource tcam utilization\nshow logging | include TCAM|OBJ_DWNLD|SGACL\nshow cts role-based permissions | count',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B3-04# show platform hardware fed switch active fwd-asic resource tcam utilization\n' +
            'Codes: EM - Exact Match, I - Input, O - Output\n' +
            'Table                              Max       Used      %Used\n' +
            'Security Access Control Output     2048      2048      100.0%  <-- FULL!\n' +
            'SGT/DGT Exact Match                4096      3910      95.4%\n' +
            'FE-B3-04# show logging | include TCAM|OBJ_DWNLD\n' +
            '*Dec 19 13:15:44.009: %FMFP-3-OBJ_DWNLD_TO_DP_FAILED: SGACL ACE push failed - Security ACL TCAM exhausted',
          analysis:
            'High-signal isolation (+2 min MTTR): The Catalyst 9300 **`Security Access Control Output` TCAM slice is 100.0% full (`2048/2048`)**! Because SGACLs expand per `(Source SGT, Dest SGT, ACE line)` matrix cell pushed onto every switch hosting those SGTs, hardware download fails.'
        },
        {
          id: 'sda208-probe-sgacl-cells',
          label: 'Count downloaded SGACL cells and check if ISE pushed unnecessary cells to `FE-B3-04`',
          command:
            'show cts role-based permissions\nshow cts role-based sgt-map summary',
          signal: 'medium',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B3-04# show cts role-based permissions | include IPv4\n' +
            'Total active RBACL entries: 4,812 (including 3,400 rules for Data Center & OT SGTs NEVER present on FE-B3-04!)\n' +
            'Note: "Download all SGACLs" / missing SGT-aware filtering enabled on ISE matrix push.',
          analysis:
            'Supporting confirmation (+3 min MTTR): `FE-B3-04` only hosts 4 access SGTs (`Employees`, `Phones`, `Printers`, `Guests`), yet it downloaded `4,812` RBACL lines spanning every Data Center and OT SGT pair!'
        },
        {
          id: 'sda208-probe-isis-mem',
          label: 'Check IS-IS memory pool utilization on `FE-B3-04`',
          command: 'show memory statistics | include Processor',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Processor Pool Free: 68% (healthy RAM; issue is ASIC TCAM, not CPU DRAM).',
          analysis:
            'Low-signal detour (+5 min MTTR): Control-plane DRAM is plentiful; the hard limit is the UADP ASIC `Security Access Control Output` TCAM table.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda208-hyp-1',
          label: 'Over-granular TrustSec matrix cells plus unfiltered SGACL downloads exhausted the Catalyst 9300 `Security Access Control Output` TCAM (`2048/2048`, `100%`), triggering `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`.',
          isCorrect: true,
          feedback:
            'Exact match: `100.0%` TCAM utilization on `Security Access Control Output` explains hardware download failure directly.'
        },
        {
          id: 'sda208-hyp-2',
          label: 'Control Plane `CP-01` stopped advertising `/32` routes to `FE-B3-04`.',
          isCorrect: false,
          feedback:
            'Disproved: Failure is strictly in the TrustSec ASIC TCAM table.'
        },
        {
          id: 'sda208-hyp-3',
          label: 'An IOS-XE RAM leak depleted system memory on `FE-B3-04`.',
          isCorrect: false,
          feedback:
            'Disproved: `Processor Pool` has `68%` free DRAM.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda208-act-safe',
            label: 'Prune redundant SGT pairs / consolidate identical L4 ACE lines into coarse role-based SGACLs in ISE, enable SGT-scoped policy download (only push SGACLs matching destination SGTs actually attached to `FE-B3-04`), verify `sdm prefer` optimizes ACL slice if needed, and confirm TCAM drops below `70%` with zero `OBJ_DWNLD` errors.',
            isSafe: true,
            feedback:
              'Approved architectural fix: scales TrustSec cleanly within Catalyst 9300 UADP hardware limits while maintaining full enforcement.'
          },
          {
            id: 'sda208-act-disable-cts',
            label: 'Run `no cts role-based enforcement` across all Building 3 switches permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: removes micro-segmentation enforcement instead of optimizing SGACL matrix hygiene.'
          },
          {
            id: 'sda208-act-reload-loop',
            label: 'Reboot `FE-B3-04` repeatedly hoping TCAM expands after boot.',
            isSafe: false,
            feedback:
              'Futile: the exact same oversized matrix immediately fills `2048/2048` entries upon re-sync.'
          }
        ],
        preconditions: [
          'Export current TrustSec matrix backup from ISE before consolidating SGACL ACEs.',
          'Document which destination SGTs actually reside on campus Edge switches vs Data Center / Firewall enforcement points.'
        ],
        riskWarning:
          'Never delete live `Deny` contracts blindly; keep complex application/L7/port-list rules on stateful firewalls (Fusion/DC NGFW) and reserve campus ASIC SGACLs for high-value, compact role-to-role contracts.',
        fixCommands:
          '! 1. ISE / Catalyst Center: Consolidate SGACLs (use coarse L4 ports, remove unused matrix cells,\n' +
          '!    push only SGTs locally present on access switches via TrustSec policy scoping).\n' +
          '! 2. Refresh environment data & permissions after cleanup:\n' +
          'cts refresh policy\n' +
          '! 3. Verify TCAM headroom on FE-B3-04:\n' +
          'show platform hardware fed switch active fwd-asic resource tcam utilization',
        rollbackCommands:
          '! Restore backed-up ISE TrustSec matrix ONLY if an application contract was accidentally omitted\n' +
          '! (Keep total Security ACL Output entries strictly <80% of 2048!).',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B3-04# show platform hardware fed switch active fwd-asic resource tcam utilization | include Security\n' +
          'Security Access Control Output     2048      612       29.9%  <-- Healthy headroom!\n' +
          '! Zero new %FMFP-3-OBJ_DWNLD_TO_DP_FAILED events after cts refresh policy.',
        preventionSummary:
          'Track `tcam utilization` (`alert at >75%`) across every Catalyst 9300/9400/9500 in telemetry, and enforce SGACL design budgets (`<=20` ACEs per SGACL, complex L7 rules offloaded to NGFW).'
      }
    }),

    // 209. Border handoff eBGP stuck in Idle (wrong AS/MD5/VRF)
    makeScenario({
      id: 'sda-sim-border-ebgp-stuck-idle',
      title: 'Border Node IP-Transit Handoff eBGP Neighbor Stuck in Idle/Active — Whole VN Loses External Access',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Border Handoff / VRF-Aware eBGP Peer',
      stage1: {
        ticketSummary:
          'Following deployment of a new Virtual Network `VN_GUEST` (`VRF VN_GUEST`), `BN-01` (`10.250.0.100`) cannot exchange routes with Fusion Router `FUS-RTR-01` (`198.51.100.1`), and guest clients cannot reach the Internet.',
        reportedTopology:
          '`BN-01 (VRF VN_GUEST, VLAN 3002, 198.51.100.2, AS 65100)` <-> `FUS-RTR-01 (VRF VN_GUEST, 198.51.100.1, AS 65200)`.',
        initialConstraints:
          'Do not collapse `VN_GUEST` into the global routing table; restore isolated VRF eBGP peering on the Layer 3 handoff subinterface.'
      },
      stage2Probes: [
        {
          id: 'sda209-probe-bgp-sum',
          label: 'Inspect `show bgp ipv4 unicast vrf VN_GUEST summary` and BGP neighbor logs on `BN-01`',
          command:
            'show bgp ipv4 unicast vrf VN_GUEST summary\nshow logging | include BGP|198.51.100.1\nshow running-config | section router bgp 65100',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BN-01# show bgp ipv4 unicast vrf VN_GUEST summary\n' +
            'Neighbor        V    AS MsgRcvd MsgSent TblVer  InQ OutQ Up/Down  State/PfxRcd\n' +
            '198.51.100.1    4 65201       0       0      1    0    0 never    Idle  <-- AS 65201!\n' +
            'BN-01# show logging | include BGP|198.51.100.1\n' +
            '*Dec 19 14:02:18.412: %BGP-3-NOTIFICATION: received from neighbor 198.51.100.1 2/2 (peer in wrong AS) 2 bytes FE6C',
          analysis:
            'High-signal isolation (+2 min MTTR): `BN-01` configured `remote-as 65201` (typo!) instead of `65200`, triggering BGP NOTIFICATION `2/2 (peer in wrong AS)` and locking the VRF `VN_GUEST` peer in `Idle`!'
        },
        {
          id: 'sda209-probe-ping-vrf',
          label: 'Confirm L3 transit VLAN `3002` IP reachability inside `vrf VN_GUEST`',
          command: 'ping vrf VN_GUEST 198.51.100.1 source 198.51.100.2',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/1 ms',
          analysis:
            'Supporting confirmation (+2 min MTTR): Physical port, dot1q tag `3002`, and VRF L3 addressing are completely healthy; only the BGP `remote-as` value mismatches.'
        },
        {
          id: 'sda209-probe-lisp-guest',
          label: 'Check LISP registrations for `VN_GUEST` clients on `CP-01`',
          command: 'show lisp instance-id 4105 ipv4 server summary',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '42 guest /32 EIDs registered cleanly on CP-01.',
          analysis:
            'Low-signal detour (+5 min MTTR): Overlay EID registration works fine; external reachability is blocked solely by the down eBGP handoff on `BN-01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda209-hyp-1',
          label: 'Typo in `BN-01` BGP VRF `VN_GUEST` neighbor stanza (`remote-as 65201` instead of `FUS-RTR-01` AS `65200`) caused `NOTIFICATION 2/2 (peer in wrong AS)`, keeping eBGP in `Idle`.',
          isCorrect: true,
          feedback:
            'Confirmed directly by `%BGP-3-NOTIFICATION: 2/2 (peer in wrong AS)` and `AS 65201` in `show bgp summary`.'
        },
        {
          id: 'sda209-hyp-2',
          label: 'Transit VLAN `3002` dot1q encapsulation mismatched between `BN-01` and `FUS-RTR-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `ping vrf VN_GUEST 198.51.100.1` succeeded 5/5 inside the VRF.'
        },
        {
          id: 'sda209-hyp-3',
          label: 'Catalyst Center pushed an invalid VXLAN VNI for `VN_GUEST`.',
          isCorrect: false,
          feedback:
            'Disproved: Guest endpoints registered cleanly in LISP `IID 4105`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda209-act-safe',
            label: 'Update `remote-as` from `65201` to `65200` under `address-family ipv4 vrf VN_GUEST` on `BN-01` (matching Catalyst Center automated handoff template), verify eBGP enters `Established`, and confirm `0.0.0.0/0` is learned and `VN_GUEST` aggregate is advertised.',
            isSafe: true,
            feedback:
              'Approved fix: restores isolated VRF eBGP peering with zero impact on `VN_CORP` or other Virtual Networks.'
          },
          {
            id: 'sda209-act-change-fusion',
            label: 'Change global BGP AS on `FUS-RTR-01` from `65200` to `65201`.',
            isSafe: false,
            feedback:
              'Catastrophic blast radius: breaks every other healthy VRF peering (`VN_CORP`, `VN_IOT`, `VN_VOICE`) terminating on `FUS-RTR-01`.'
          },
          {
            id: 'sda209-act-global-leak',
            label: 'Put `198.51.100.1` in the global routing table and remove VRF `VN_GUEST` isolation.',
            isSafe: false,
            feedback:
              'Violates constraint: collapses guest-to-corporate segmentation.'
          }
        ],
        preconditions: [
          'Confirm authoritative Fusion Router BGP ASN (`65200`) from design documentation and healthy neighbor `VN_CORP`.',
          'Update the AS value inside Catalyst Center Provisioning as well so future reprovisions do not overwrite the fix back to `65201`.'
        ],
        riskWarning:
          'Never edit the Fusion Router global BGP AS to match a single broken Border handoff; always fix the mismatched neighbor stanza.',
        fixCommands:
          '! On BN-01:\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 vrf VN_GUEST\n' +
          '   no neighbor 198.51.100.1 remote-as 65201\n' +
          '   neighbor 198.51.100.1 remote-as 65200\n' +
          '   neighbor 198.51.100.1 activate\n' +
          '  exit-address-family\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 vrf VN_GUEST\n' +
          '   no neighbor 198.51.100.1 remote-as 65200\n' +
          '  exit-address-family\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'BN-01# show bgp ipv4 unicast vrf VN_GUEST summary\n' +
          'Neighbor        V    AS MsgRcvd MsgSent TblVer  InQ OutQ Up/Down  State/PfxRcd\n' +
          '198.51.100.1    4 65200      12      14      4    0    0 00:00:41        1  (0.0.0.0/0 rx!)',
        preventionSummary:
          'Use Catalyst Center Automated Border Handoff for all new VNs and run automated post-deploy checks asserting every VRF neighbor shows `Established` with `PfxRcd >= 1`.'
      }
    }),

    // 210. Missing 0.0.0.0/0 default route from Internal/External Border
    makeScenario({
      id: 'sda-sim-border-missing-default-route',
      title: 'Border eBGP Session Is Up Yet External Traffic Fails Because Default Route Never Entered LISP',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Border Export / External 0.0.0.0/0 & Internal vs Anywhere Border',
      stage1: {
        ticketSummary:
          'After converting `BN-02` to an **Internal Border** (instead of **External / Anywhere Border**), `VN_CORP` eBGP to `FUS-RTR-01` stays `Established` receiving `0.0.0.0/0`, yet Edge switches cannot reach Internet IP `203.0.113.50` when `BN-01` goes into maintenance.',
        reportedTopology:
          '`FE-B1-01` -> `CP-01` -> `BN-02 (Internal Border, Lo0 10.250.0.101)` -> `FUS-RTR-01` -> `Internet 203.0.113.50`.',
        initialConstraints:
          'Keep `BN-01` in maintenance; make `BN-02` carry default external traffic cleanly without exporting internal unknown subnets blindly.'
      },
      stage2Probes: [
        {
          id: 'sda210-probe-bn2-role',
          label: 'Inspect `BN-02` VRF routing table, LISP `router lisp` config, and `CP-01` `0.0.0.0/0` registrations',
          command:
            'show ip route vrf VN_CORP 0.0.0.0\nshow lisp instance-id 4099 ipv4 server 0.0.0.0/0\nshow running-config | section router lisp | include proxy|default|etr',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BN-02# show ip route vrf VN_CORP 0.0.0.0\n' +
            'B*    0.0.0.0/0 [20/0] via 198.51.100.9, 02:14:11  (BGP route PRESENT!)\n' +
            'BN-02# show running-config | section router lisp\n' +
            '  ! Configured as INTERNAL Border: NO proxy-etr / NO default-route export!\n' +
            'CP-01# show lisp instance-id 4099 ipv4 server 0.0.0.0/0\n' +
            '! Registered RLOCs: NONE (BN-01 down for maintenance, BN-02 not exporting default!)',
          analysis:
            'High-signal isolation (+2 min MTTR): An **Internal Border** only imports known enterprise prefixes into LISP—it does **NOT** export `0.0.0.0/0` or act as the unknown-destination `Proxy-ETR`! With `BN-01` in maintenance, zero Borders register `0.0.0.0/0` in `CP-01`.'
        },
        {
          id: 'sda210-probe-fe-mapcache',
          label: 'Check `0.0.0.0/0` map-cache entry on `FE-B1-01`',
          command: 'show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0.0.0.0/0, via map-reply, complete\n' +
            '  Locator: 10.250.0.100 (DOWN / unreachable - BN-01 in maintenance)',
          analysis:
            'Supporting confirmation (+2 min MTTR): `FE-B1-01` has zero backup Border RLOC (`10.250.0.101`) registered for `0.0.0.0/0`.'
        },
        {
          id: 'sda210-probe-dns',
          label: 'Check DNS server health inside `VN_CORP`',
          command: 'nslookup www.example.com 192.0.2.53',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'DNS resolves internally via Shared Services `192.0.2.53`; only external routing fails.',
          analysis:
            'Low-signal detour (+5 min MTTR): DNS works internally; external forwarding fails solely because `BN-02` lacks External/Anywhere Border default-route export.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda210-hyp-1',
          label: '`BN-02` was provisioned as an **Internal Border**, which does not register `0.0.0.0/0` or export unknown destinations (`proxy-etr`), leaving zero active default Border once `BN-01` entered maintenance.',
          isCorrect: true,
          feedback:
            'Exact match: `BN-02` receives `0.0.0.0/0` via eBGP in `VN_CORP`, yet `CP-01` has zero `0.0.0.0/0` registrations from `10.250.0.101`.'
        },
        {
          id: 'sda210-hyp-2',
          label: 'ISP dropped default route advertisement toward `FUS-RTR-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `show ip route vrf VN_CORP 0.0.0.0` proves `BN-02` received `0.0.0.0/0` via eBGP over two hours ago.'
        },
        {
          id: 'sda210-hyp-3',
          label: 'VXLAN UDP `4789` is blocked between `FE-B1-01` and `BN-02`.',
          isCorrect: false,
          feedback:
            'Disproved: `FE-B1-01` never even learned `10.250.0.101` as a valid `0.0.0.0/0` RLOC from `CP-01`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda210-act-safe',
            label: 'Re-provision `BN-02` in Catalyst Center as an **External / Anywhere Border** (enabling `import-external-route` / `0.0.0.0/0` default export and `proxy-etr` for `VN_CORP`), verify `10.250.0.101` registers `0.0.0.0/0` on `CP-01`, and confirm Edge failover traffic succeeds.',
            isSafe: true,
            feedback:
              'Approved HA design: ensures both `BN-01` and `BN-02` act as redundant External/Anywhere Borders so single-Border maintenance never drops external traffic.'
          },
          {
            id: 'sda210-act-redist-full',
            label: 'Redistribute the entire Internet BGP table into IS-IS underlay on `BN-02`.',
            isSafe: false,
            feedback:
              'Catastrophic meltdown: crashes every Edge switch RIB/TCAM and violates SD-Access underlay/overlay separation.'
          },
          {
            id: 'sda210-act-skip-maint',
            label: 'Cancel `BN-01` maintenance permanently and leave `BN-02` incapable of default egress.',
            isSafe: false,
            feedback:
              'Violates HA resilience and leaves the campus vulnerable to any unplanned `BN-01` hardware failure.'
          }
        ],
        preconditions: [
          'Verify `BN-02` connects to a Fusion Router capable of forwarding both internal enterprise and Internet default traffic.',
          'Check symmetric return-path state on Fusion Firewall (`FW-FUSION-01`) before activating dual External Borders.'
        ],
        riskWarning:
          'Never deploy a single External Border in production; always pair two symmetric External/Anywhere Borders and test failover during commissioning.',
        fixCommands:
          '! Preferred: Catalyst Center > Provision > Fabric > BN-02 > Enable "External Border (Default Route)"\n' +
          '! Verification CLI after push:\n' +
          'show lisp instance-id 4099 ipv4 server 0.0.0.0/0\n' +
          'show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0',
        rollbackCommands:
          '! Revert BN-02 role in Catalyst Center ONLY after BN-01 is returned to service and healthy.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CP-01# show lisp instance-id 4099 ipv4 server 0.0.0.0/0\n' +
          '  RLOC: 10.250.0.101 (BN-02)  State: up  Priority: 1/100\n' +
          'FE-B1-01# ping 203.0.113.50 source Loopback100\n' +
          'Success rate is 100 percent (5/5)',
        preventionSummary:
          'Adopt dual **Anywhere (Internal + External) Borders** as standard enterprise topology and run quarterly failover drills shutting one Border handoff at a time.'
      }
    }),

    // 211. Shared Services VRF leak loop / missing DNS return route
    makeScenario({
      id: 'sda-sim-shared-services-vrf-leak-loop',
      title: 'VN_CORP Reaches Shared Services DNS Server Yet Return Packets Never Make It Back',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Shared Services VRF Leaking / Route-Target Import-Export',
      stage1: {
        ticketSummary:
          'After onboarding a new `VN_IOT` VRF (`10.251.20.0/24`), devices ping their Anycast Gateway fine, yet DNS lookups and NTP sync to Shared Services (`192.0.2.53` in `VRF INFRA_SHARED` on `FUS-RTR-01`) time out 100%. `VN_CORP` still works.',
        reportedTopology:
          '`FE-B1-04 (VN_IOT 10.251.20.0/24)` -> `BN-01` -> `FUS-RTR-01 (VRF leaking: INFRA_SHARED <-> VN_IOT)` -> `DNS 192.0.2.53`.',
        initialConstraints:
          'Do not move IoT endpoints into `VN_CORP` or merge `INFRA_SHARED` with `VN_IOT`; fix the asymmetric VRF route-target leaking cleanly.'
      },
      stage2Probes: [
        {
          id: 'sda211-probe-fus-vrf-rt',
          label: 'Inspect `VRF VN_IOT` and `VRF INFRA_SHARED` route tables and route-targets on `FUS-RTR-01`',
          command:
            'show ip route vrf VN_IOT 192.0.2.53\nshow ip route vrf INFRA_SHARED 10.251.20.0\nshow running-config vrf definition INFRA_SHARED',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FUS-RTR-01# show ip route vrf VN_IOT 192.0.2.53\n' +
            'B    192.0.2.53/32 [200/0] via 192.0.2.1 (INFRA_SHARED)  <-- Forward leak OK!\n' +
            'FUS-RTR-01# show ip route vrf INFRA_SHARED 10.251.20.0\n' +
            '% Subnet not in table  <-- MISSING RETURN ROUTE!\n' +
            'FUS-RTR-01# show running-config vrf definition INFRA_SHARED\n' +
            ' rd 65200:100\n' +
            ' route-target export 65200:100\n' +
            ' route-target import 65200:10   ! VN_CORP\n' +
            ' ! MISSING: route-target import 65200:20 (VN_IOT)!',
          analysis:
            'High-signal isolation (+2 min MTTR): Classic one-way VRF leak! `VN_IOT` imports `65200:100` (`INFRA_SHARED`) so DNS queries reach `192.0.2.53`, yet `INFRA_SHARED` forgot `route-target import 65200:20` (`VN_IOT`), dropping every DNS reply with no return route!'
        },
        {
          id: 'sda211-probe-bn-export',
          label: 'Confirm `BN-01` advertises `10.251.20.0/24` into `FUS-RTR-01` `VRF VN_IOT`',
          command: 'show ip bgp vrf VN_IOT neighbors 198.51.100.17 advertised-routes',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '*>  10.251.20.0/24  0.0.0.0  0  32768  i  (exported to FUS-RTR-01 OK)',
          analysis:
            'Supporting confirmation (+2 min MTTR): `BN-01` properly exports `10.251.20.0/24`; the asymmetric missing leak resides strictly on `FUS-RTR-01` `VRF INFRA_SHARED`.'
        },
        {
          id: 'sda211-probe-iot-sisf',
          label: 'Check SISF device-tracking table on `FE-B1-04`',
          command: 'show device-tracking database | include 10.251.20',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All IoT devices present in REACHABLE state.',
          analysis:
            'Low-signal detour (+5 min MTTR): Host tracking is healthy; the drop happens on the return path inside `FUS-RTR-01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda211-hyp-1',
          label: 'One-way VRF leaking on `FUS-RTR-01`: `VN_IOT` imports `INFRA_SHARED` (`65200:100`), yet `INFRA_SHARED` omits `route-target import 65200:20`, leaving zero return route to `10.251.20.0/24`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip route vrf INFRA_SHARED 10.251.20.0` returned `% Subnet not in table` while `VN_IOT` had a valid path to `192.0.2.53`.'
        },
        {
          id: 'sda211-hyp-2',
          label: 'Shared Services DNS server `192.0.2.53` exhausted its UDP socket limit.',
          isCorrect: false,
          feedback:
            'Disproved: `VN_CORP` resolves DNS cleanly against the exact same server.'
        },
        {
          id: 'sda211-hyp-3',
          label: 'Route loop between `BN-01` and `CP-01` exceeded TTL.',
          isCorrect: false,
          feedback:
            'Disproved: No loop exists; the return prefix is simply absent in `VRF INFRA_SHARED`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda211-act-safe',
            label: 'Add `route-target import 65200:20` (with an import map filtering strictly to valid `VN_IOT` subnets and NEVER leaking `0.0.0.0/0` between VNs) on `FUS-RTR-01` `VRF INFRA_SHARED`, verify bidirectional reachability to `192.0.2.53`, and confirm `VN_IOT` remains isolated from `VN_CORP`.',
            isSafe: true,
            feedback:
              'Approved least-privilege fix: completes bidirectional Shared Services leaking without introducing cross-VN exposure or default-route loops.'
          },
          {
            id: 'sda211-act-import-corp',
            label: 'Import `VN_CORP` (`65200:10`) into `VN_IOT` (`65200:20`) and vice versa so everything reaches everything.',
            isSafe: false,
            feedback:
              'Catastrophic security breach: completely eliminates macro-segmentation between IoT and Corporate VNs.'
          },
          {
            id: 'sda211-act-nat-all',
            label: 'Move all IoT sensors into `VN_CORP` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint and destroys IoT blast-radius containment.'
          }
        ],
        preconditions: [
          'Verify `route-target export 65200:20` is set on `VRF VN_IOT` on `FUS-RTR-01` and uses an explicit prefix-list blocking `0.0.0.0/0` leaks.',
          'Check `VN_IOT` <-> `VN_CORP` isolation remains denied after applying the import rule.'
        ],
        riskWarning:
          'Always attach prefix-filtered `import map` / `export map` policies to Shared Services VRF leaking so a stray `0.0.0.0/0` or overlapping subnet never leaks across tenants and creates a forwarding loop.',
        fixCommands:
          '! On FUS-RTR-01:\n' +
          'configure terminal\n' +
          ' ip prefix-list PL-VN-IOT-LEAK seq 10 permit 10.251.20.0/24\n' +
          ' ip prefix-list PL-VN-IOT-LEAK seq 20 deny 0.0.0.0/0 le 32\n' +
          ' vrf definition INFRA_SHARED\n' +
          '  address-family ipv4\n' +
          '   route-target import 65200:20\n' +
          '  exit-address-family\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' vrf definition INFRA_SHARED\n' +
          '  address-family ipv4\n' +
          '   no route-target import 65200:20\n' +
          '  exit-address-family\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FUS-RTR-01# show ip route vrf INFRA_SHARED 10.251.20.0\n' +
          'B    10.251.20.0/24 [200/0] via 198.51.100.18 (VN_IOT)\n' +
          '! DNS query from IoT host to 192.0.2.53: RESOLVED in 2 ms!',
        preventionSummary:
          'Automate Shared Services VRF leaks as paired bidirectional transactions with explicit prefix-list guards rejecting `0.0.0.0/0` and verify both forward AND return RIB entries on every new VN.'
      }
    }),

    // 212. Dual-Border asymmetric return path dropped by stateful Fusion Firewall
    makeScenario({
      id: 'sda-sim-dual-border-asymmetric-fw-drop',
      title: 'TCP Sessions Randomly Reset After Adding Second External Border Behind Stateful Fusion Firewalls',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Dual-Border ECMP / Stateful Fusion Firewall Asymmetry',
      stage1: {
        ticketSummary:
          'Right after bringing up redundant Border `BN-02` alongside `BN-01` behind an active/active pair of independent stateful Fusion Firewalls (`FW-A` and `FW-B` without state sync), ~50% of outbound TCP connections hang after `SYN` or reset mid-transfer.',
        reportedTopology:
          '`Edge` -> ECMP (`BN-01 -> FW-A` | `BN-02 -> FW-B`) -> `Core/DC (192.0.2.44)`.',
        initialConstraints:
          'Keep both Borders active for high availability and keep stateful firewall inspection enabled; eliminate asymmetric flow drops cleanly.'
      },
      stage2Probes: [
        {
          id: 'sda212-probe-fw-drops',
          label: 'Inspect session logs and TCP state drops on `FW-A` and `FW-B`',
          command:
            'FW-A> show log | include 10.251.10|SYN|asymmetric\nFW-B> show log | include 10.251.10|SYN|asymmetric',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FW-A> TCP SYN 10.251.10.42:51822 -> 192.0.2.44:443 (session created)\n' +
            'FW-B> DENY TCP SYN-ACK 192.0.2.44:443 -> 10.251.10.42:51822 (No matching session! First packet not SYN)\n' +
            '! 49.8% of flows exit via FW-A and return via FW-B!',
          analysis:
            'High-signal isolation (+2 min MTTR): Classic dual-Border ECMP asymmetry! Outbound `SYN` exits `BN-01 -> FW-A`, while return `SYN-ACK` picks equal-cost `FW-B -> BN-02`, which has zero session table entry and drops it (`First packet not SYN`)!'
        },
        {
          id: 'sda212-probe-bgp-med',
          label: 'Check BGP Local-Preference / AS-Path / MED on `BN-01`, `BN-02`, `FW-A`, and `FW-B`',
          command:
            'show ip bgp vrf VN_CORP 10.251.10.0/24\nshow ip bgp vrf VN_CORP 0.0.0.0/0',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'DC Core sees equal-cost paths to 10.251.10.0/24 via BOTH FW-A and FW-B.\n' +
            'LISP Edge nodes load-balance 50/50 across BN-01 (Pri 1/Wgt 100) and BN-02 (Pri 1/Wgt 100).',
          analysis:
            'Supporting confirmation (+2 min MTTR): Equal LISP Priority/Weight outbound AND equal BGP metrics inbound guarantee random 50/50 asymmetric crossing between two unsynchronized stateful firewalls.'
        },
        {
          id: 'sda212-probe-mtu',
          label: 'Test DF-bit MTU between `BN-01` and `BN-02`',
          command: 'ping 10.250.0.101 source Loopback0 size 8972 df-bit',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Success rate is 100 percent (5/5).',
          analysis:
            'Low-signal detour (+5 min MTTR): Underlay MTU is clean; drops happen purely inside `FW-A`/`FW-B` stateful TCP inspection.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda212-hyp-1',
          label: 'Active/active `BN-01 -> FW-A` and `BN-02 -> FW-B` run without firewall state synchronization, causing outbound `SYN` and return `SYN-ACK` to cross different firewalls and get dropped as out-of-state TCP packets.',
          isCorrect: true,
          feedback:
            'Exact match: `FW-A` saw `SYN`, `FW-B` dropped `SYN-ACK (No matching session!)`.'
        },
        {
          id: 'sda212-hyp-2',
          label: 'LISP Map-Server cannot register two Borders simultaneously.',
          isCorrect: false,
          feedback:
            'Disproved: Dual Borders are standard SD-Access HA; the bug is unsynchronized stateful firewall asymmetry behind them.'
        },
        {
          id: 'sda212-hyp-3',
          label: 'Duplicate Anycast Gateway IP caused TCP resets.',
          isCorrect: false,
          feedback:
            'Disproved: Anycast Gateway operates at the Edge access layer, unrelated to Fusion Firewall session state.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda212-act-safe',
            label: 'Eliminate asymmetry deterministically by deploying `FW-A`/`FW-B` in an HA Active/Standby cluster (with session sync) OR setting matching active/backup preference asymmetrically (`BN-01` LISP Priority `1` + preferred BGP AS-prepend/Local-Pref via `FW-A`, `BN-02` Priority `2` standby via `FW-B`), and verify 100% same-firewall bidirectional flow.',
            isSafe: true,
            feedback:
              'Approved HA fix: preserves instant dual-Border failover AND full stateful firewall inspection with zero asymmetric drops.'
          },
          {
            id: 'sda212-act-disable-state',
            label: 'Disable TCP stateful inspection on both `FW-A` and `FW-B`.',
            isSafe: false,
            feedback:
              'Violates constraint and eliminates stateful security enforcement at the campus perimeter.'
          },
          {
            id: 'sda212-act-unplug-bn2',
            label: 'Decommission `BN-02` permanently and return to a single-Border SPOF.',
            isSafe: false,
            feedback:
              'Violates HA constraint: sacrifices Border redundancy instead of fixing path symmetry.'
          }
        ],
        preconditions: [
          'Verify whether `FW-A`/`FW-B` hardware supports full active/active state clustering or active/standby VIP failover.',
          'Confirm BOTH outbound (LISP Priority) AND inbound (BGP AS-Path prepend / MED / Local-Pref) prefer the exact same Border/Firewall pair.'
        ],
        riskWarning:
          'Changing only inbound BGP preference without matching outbound LISP Priority simply flips asymmetry in the reverse direction; always align both directions together.',
        fixCommands:
          '! Option A (Preferred Active/Standby symmetry): Set LISP priority on BN-02 lower (higher number = standby)\n' +
          '! On BN-02 (under router lisp instance-id 4099 / ipv4):\n' +
          '!   database-mapping ... priority 2 weight 100  (vs BN-01 priority 1)\n' +
          '! On BN-02 BGP export to FW-B:\n' +
          'configure terminal\n' +
          ' route-map RM-STANDBY-PREPEND permit 10\n' +
          '  set as-path prepend 65100 65100\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 vrf VN_CORP\n' +
          '   neighbor 198.51.100.9 route-map RM-STANDBY-PREPEND out\n' +
          '  exit-address-family\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  address-family ipv4 vrf VN_CORP\n' +
          '   no neighbor 198.51.100.9 route-map RM-STANDBY-PREPEND out\n' +
          '  exit-address-family\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FW-A> TCP SYN + SYN-ACK + ACK matched on FW-A (100% symmetric)\n' +
          'FW-B> 0 out-of-state TCP drops (ready on warm standby if BN-01/FW-A fails)',
        preventionSummary:
          'Pair dual active/active SD-Access Borders strictly with stateless Fusion Routers OR synchronized HA firewall clusters; if firewalls are independent, enforce matching active/standby LISP Priority + BGP path preference.'
      }
    }),

    // 213. SD-Access Transit Control Plane outage breaking multi-site reachability
    makeScenario({
      id: 'sda-sim-sda-transit-cp-outage',
      title: 'Site A and Site B Fabric Users Keep Local Access Yet Lose All Cross-Site Reachability Simultaneously',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / SD-Access Transit / Transit Control Plane (TCP)',
      stage1: {
        ticketSummary:
          'Both HQ (`Site-A`, `10.251.10.0/24`) and Regional Campus (`Site-B`, `10.251.120.0/24`) are healthy internally, yet zero traffic passes between Site-A and Site-B after a data center power test. Both sites use **SD-Access Transit** with dedicated Transit Control Plane `TCP-01` (`10.250.255.10`).',
        reportedTopology:
          '`Site-A BN-A (10.250.0.100)` <-> `SD-Access Transit` (`TCP-01 10.250.255.10`) <-> `Site-B BN-B (10.250.1.100)`.',
        initialConstraints:
          'Preserve end-to-end SGT/VN preservation over SD-Access Transit; do not collapse sites into flat IP routing bypassing policy.'
      },
      stage2Probes: [
        {
          id: 'sda213-probe-tcp-session',
          label: 'Inspect Transit LISP Control Plane session on `BN-A`, `BN-B`, and `TCP-01`',
          command:
            'show lisp session | include 10.250.255.10\nshow lisp instance-id 4099 ipv4 map-cache 10.251.120.0/24\nping 10.250.255.10 source Loopback0',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BN-A# ping 10.250.255.10 source Loopback0\n' +
            'Success rate is 0 percent (0/5)\n' +
            'BN-A# show lisp session | include 10.250.255.10\n' +
            '10.250.255.10   Down   00:32:14   (unreachable - Transit Control Plane offline!)\n' +
            'BN-A# show lisp instance-id 4099 ipv4 map-cache 10.251.120.0/24\n' +
            '! No entry (cannot resolve Site-B Border RLOC 10.250.1.100)',
          analysis:
            'High-signal isolation (+2 min MTTR): Both Borders lost reachability and LISP sessions to `TCP-01` (`10.250.255.10`)—the **single Transit Control Plane** resolving cross-site Border RLOCs! Without `TCP-01` (or redundant `TCP-02`), Sites A and B cannot resolve each other.'
        },
        {
          id: 'sda213-probe-oob-tcp',
          label: 'Check power/boot state and WAN link of `TCP-01` via OOB console',
          command: 'show interface TenGigabitEthernet1/1/1\nshow version | include uptime',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'TCP-01# show version | include uptime\n' +
            'TCP-01 uptime is 34 minutes  (recovered from power test)\n' +
            'TCP-01# show interface TenGigabitEthernet1/1/1\n' +
            'TenGigabitEthernet1/1/1 is administratively down, line protocol is down (power-test lockout)',
          analysis:
            'High-signal confirmation (+2 min MTTR): `TCP-01` rebooted cleanly, yet its transit uplink `Te1/1/1` was left `administratively down` after the power test (and no secondary `TCP-02` exists!).'
        },
        {
          id: 'sda213-probe-local-sgt',
          label: 'Check local TrustSec SGACL counters inside Site-A',
          command: 'show cts role-based counters',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Zero SGACL drops inside Site-A; local traffic completely normal.',
          analysis:
            'Low-signal detour (+5 min MTTR): Site-internal policy works cleanly; the outage is purely the offline Transit Control Plane `TCP-01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda213-hyp-1',
          label: 'The single Transit Control Plane `TCP-01` (`10.250.255.10`) transit uplink stayed `administratively down` after the DC power test, dropping cross-site LISP sessions from `BN-A` and `BN-B` so neither site can resolve remote Border RLOCs.',
          isCorrect: true,
          feedback:
            'Confirmed: intra-site control planes remained up while `TCP-01` `Te1/1/1` was `administratively down`, cutting all inter-site resolution.'
        },
        {
          id: 'sda213-hyp-2',
          label: 'Site-A and Site-B share overlapping Edge Loopback0 subnets.',
          isCorrect: false,
          feedback:
            'Disproved: Site-A uses `10.250.0.x` and Site-B uses `10.250.1.x` cleanly.'
        },
        {
          id: 'sda213-hyp-3',
          label: 'ISE pxGrid revoked cross-site VXLAN-GPO licenses.',
          isCorrect: false,
          feedback:
            'Disproved: The failure is an offline transit interface on `TCP-01`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda213-act-safe',
            label: 'Bring `TCP-01` `Te1/1/1` back `no shutdown` after confirming optical link/config integrity, verify `BN-A` and `BN-B` re-establish LISP Transit sessions (`Up`), verify cross-site map-caches repopulate, and open a design ticket to deploy redundant `TCP-02` in a separate power domain.',
            isSafe: true,
            feedback:
              'Approved fix: restores SD-Access Transit resolution and end-to-end VN/SGT preservation while addressing the SPOF permanently.'
          },
          {
            id: 'sda213-act-ip-transit',
            label: 'Tear down SD-Access Transit and convert Site-A/Site-B to plain unencrypted IP routing without SGTs.',
            isSafe: false,
            feedback:
              'Violates constraint: sacrifices multi-site VN/SGT preservation instead of restoring one downed uplink.'
          },
          {
            id: 'sda213-act-static-all',
            label: 'Manually hardcode static cross-site LISP map-caches on every Edge switch in both sites.',
            isSafe: false,
            feedback:
              'Unscalable operational nightmare and breaks dynamic Border failover.'
          }
        ],
        preconditions: [
          'Verify `TCP-01` running-config matches golden transit config before bringing `Te1/1/1` up.',
          'Confirm power-test team released hold on the DC rack/circuit serving `TCP-01`.'
        ],
        riskWarning:
          'A single Transit Control Plane is a multi-site SPOF; always deploy a redundant pair (`TCP-01` + `TCP-02`) across separate power zones / racks.',
        fixCommands:
          '! On TCP-01 (via OOB console):\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  no shutdown\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'BN-A# show lisp session | include 10.250.255.10\n' +
          '10.250.255.10   Up   00:00:38   2/2   4342\n' +
          'BN-A# show lisp instance-id 4099 ipv4 map-cache 10.251.120.0/24\n' +
          '10.251.120.0/24 -> RLOC 10.250.1.100 (Site-B BN-B, up!)\n' +
          '! Cross-site ping 10.251.10.20 -> 10.251.120.20: 5/5 replies (14 ms)',
        preventionSummary:
          'Deploy dual geographically/power-diverse Transit Control Plane nodes (`TCP-01`/`TCP-02`) and alert immediately on any Border-to-TCP LISP session drop.'
      }
    }),

    // 214. Fabric-enabled wireless client passes 802.1X yet zero data (CAPWAP OK, VXLAN RLOC mismatch)
    makeScenario({
      id: 'sda-sim-fabric-wireless-rloc-mismatch',
      title: 'Fabric-Enabled Wireless Clients Pass 802.1X and Get IP Yet Have Zero Data Connectivity',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Fabric-Enabled Wireless / C9800 & Edge VXLAN RLOC',
      stage1: {
        ticketSummary:
          'After replacing Fabric Edge `FE-B2-08` (`Lo0` changed from `10.250.0.28` to `10.250.0.38`?!), Wi-Fi clients on APs plugged into `FE-B2-08` authenticate cleanly via 802.1X to ISE and associate to `CORP-SSID`, yet pass zero traffic to corporate servers.',
        reportedTopology:
          '`Wi-Fi Client` -> `C9130 AP` -> `FE-B2-08 (new Lo0 10.250.0.38)` <-> `C9800 WLC (Control Plane 10.250.0.50)`.',
        initialConstraints:
          'Do not revert `CORP-SSID` to central/FlexConnect non-fabric mode; keep Fabric-Enabled Wireless operational and fix the Edge-WLC RLOC sync.'
      },
      stage2Probes: [
        {
          id: 'sda214-probe-wlc-fabric',
          label: 'Check wireless client Fabric RLOC mapping on `C9800-WLC` and `FE-B2-08`',
          command:
            'show wireless client mac-address aa11.bb22.cc33 detail | include State|Vlan|RLOC|Fabric|SGT\nshow wireless fabric control-plane summary\nshow lisp instance-id 4099 ipv4 database | include aa11|10.251.10',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-WLC# show wireless client mac-address aa11.bb22.cc33 detail | include State|RLOC|SGT\n' +
            '  Client State: Run  |  SGT: 4  |  IP: 10.251.10.144\n' +
            '  Fabric AP Switch RLOC: 10.250.0.28  <-- OLD LOOPBACK0 IP!\n' +
            'FE-B2-08# show ip interface brief | include Loopback0\n' +
            'Loopback0  10.250.0.38  YES manual  up  up',
          analysis:
            'High-signal isolation (+2 min MTTR): The WLC is registering wireless client `10.251.10.144` in `CP-01` using the **stale old RLOC `10.250.0.28`**, while the replacement Edge switch `FE-B2-08` actually forwards VXLAN using **`10.250.0.38`**! Remote Edge nodes encapsulate return traffic into a blackhole (`10.250.0.28`)!'
        },
        {
          id: 'sda214-probe-ap-rloc',
          label: 'Verify AP switch IP / Fabric Edge binding in `C9800-WLC` AP summary',
          command: 'show ap name AP-B2-08 config general | include Fabric|RLOC|Switch',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AP-B2-08  Fabric Control Plane: 10.250.0.10  Registered Switch RLOC: 10.250.0.28 (STALE!)',
          analysis:
            'High-signal confirmation (+2 min MTTR): The AP itself still reports its stale cached Fabric Switch RLOC (`10.250.0.28`) learned prior to the `FE-B2-08` replacement.'
        },
        {
          id: 'sda214-probe-ise-auth',
          label: 'Check ISE Live Logs for client `aa11.bb22.cc33`',
          command: 'ISE > Operations > RADIUS > Live Logs',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Access-Accept returned cleanly with SGT 4 and VN_CORP.',
          analysis:
            'Low-signal detour (+5 min MTTR): 802.1X/ISE authentication succeeded completely; the break is strictly the mismatched VXLAN RLOC IP between `FE-B2-08` and `C9800-WLC`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda214-hyp-1',
          label: 'After replacing `FE-B2-08`, the C9800 WLC and AP still publish stale Edge RLOC `10.250.0.28` instead of the new `Loopback0` `10.250.0.38`, causing remote switches to blackhole return VXLAN traffic.',
          isCorrect: true,
          feedback:
            'Exact match: `show wireless client detail` confirms `Fabric AP Switch RLOC: 10.250.0.28` vs real `FE-B2-08 Loopback0 10.250.0.38`.'
        },
        {
          id: 'sda214-hyp-2',
          label: '802.1X EAP-TLS certificate expired on the client laptop.',
          isCorrect: false,
          feedback:
            'Disproved: Client state is `Run` and ISE returned `Access-Accept` with `SGT 4`.'
        },
        {
          id: 'sda214-hyp-3',
          label: 'CAPWAP control tunnel between `AP-B2-08` and `C9800-WLC` is down.',
          isCorrect: false,
          feedback:
            'Disproved: In Fabric-Enabled Wireless, CAPWAP carries only control while user data is VXLAN-encapsulated locally by the Fabric Edge; CAPWAP is up.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda214-act-safe',
            label: 'Update `FE-B2-08` AP port Fabric binding (re-provision AP port as `Access Point` via Catalyst Center Host Onboarding with correct `10.250.0.38` RLOC) and refresh/rejoin `AP-B2-08` CAPWAP so `C9800-WLC` learns `10.250.0.38`, then verify live client data path.',
            isSafe: true,
            feedback:
              'Approved fix: aligns AP/WLC Fabric RLOC registration with the real replacement Edge switch Loopback0 without disrupting Fabric-Enabled Wireless.'
          },
          {
            id: 'sda214-act-flexconnect',
            label: 'Switch `CORP-SSID` permanently to FlexConnect local switching.',
            isSafe: false,
            feedback:
              'Violates constraint: loses SD-Access wireless-wired unified policy and VXLAN-GPO SGT tagging.'
          },
          {
            id: 'sda214-act-static-arp-cp',
            label: 'Create a second duplicate `Loopback10` `10.250.0.28` manually without updating IS-IS/Catalyst Center.',
            isSafe: false,
            feedback:
              'Creates dangerous IPAM/RLOC drift and breaks Catalyst Center automation.'
          }
        ],
        preconditions: [
          'Verify `FE-B2-08` `Loopback0 10.250.0.38` is properly registered in Catalyst Center inventory and LISP `CP-01`.',
          'Confirm AP switchport is configured with the Fabric `Access Point` template (LISP-to-WLC AP announcement).'
        ],
        riskWarning:
          'Always reuse the original `Loopback0` during planned RMA swaps OR explicitly re-run Catalyst Center Host Onboarding + AP rejoin so WLC refreshes its Fabric Edge RLOC map immediately.',
        fixCommands:
          '! 1. Catalyst Center: Provision > FE-B2-08 > Host Onboarding > Verify AP port mapped to Fabric AP role\n' +
          '! 2. Refresh AP Fabric state on C9800-WLC (rejoin pilot AP):\n' +
          'ap name AP-B2-08 reset capwap\n' +
          '! 3. Verify updated RLOC:\n' +
          'show ap name AP-B2-08 config general | include RLOC',
        rollbackCommands:
          '! No rollback needed once RLOC matches FE-B2-08 Loopback0 10.250.0.38; verify prior AP config backup if unexpected error occurs.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-WLC# show wireless client mac-address aa11.bb22.cc33 detail | include RLOC|State\n' +
          '  Client State: Run  |  Fabric AP Switch RLOC: 10.250.0.38  (MATCHES FE-B2-08!)\n' +
          '! Ping 10.251.90.50 from Wi-Fi client: 5/5 replies (2 ms)',
        preventionSummary:
          'Use Catalyst Center RMA replacement workflows (which preserve `Loopback0`) and include automated RLOC match checks (`WLC Fabric AP RLOC == Edge Loopback0`) after any switch swap.'
      }
    }),

    // 215. Fabric wireless roaming drop (inter-Edge wireless mobility delay)
    makeScenario({
      id: 'sda-sim-fabric-wireless-roam-delay',
      title: 'Voice Calls Drop for 4–6 Seconds When Walking Between APs Connected to Different Fabric Edge Switches',
      severity: 'P2 - High',
      vendorDomain: 'Cisco SD-Access / Fabric Wireless Roaming / Fast Roam & LISP Mobility',
      stage1: {
        ticketSummary:
          'Walk-testing Teams/VoIP calls across Building 3: roaming between APs on the **same** Fabric Edge switch is seamless (`<40 ms`), yet crossing into an AP on a **different** Fabric Edge (`FE-B3-01 -> FE-B3-02`) causes 4–6 seconds of dead air and full 802.1X re-authentication.',
        reportedTopology:
          '`AP-B3-10 -> FE-B3-01 (10.250.0.31)` to `AP-B3-11 -> FE-B3-02 (10.250.0.32)` | `C9800-WLC (10.250.0.50)` | `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Keep 802.1X enterprise authentication on `CORP-VOICE` SSID (do not downgrade to open/PSK); eliminate the multi-second inter-Edge handoff stall.'
      },
      stage2Probes: [
        {
          id: 'sda215-probe-roam-trace',
          label: 'Capture client roam timing and WLAN `802.11r` / `LISP` handoff state on `C9800-WLC`',
          command:
            'show wlan name CORP-VOICE | include Fast|11r|PMK|OKC|Over\nshow wireless stats client detail | include Roam|Reauth|802.11r\nshow wireless client mac-address aa11.dd22.ee33 detail | include Fast|Policy',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-WLC# show wlan name CORP-VOICE | include Fast|11r|OKC\n' +
            '  Fast Transition (802.11r) : Disabled\n' +
            '  Adaptive 11r              : Disabled\n' +
            '  OKC                       : Disabled\n' +
            'FE-B3-02# show lisp instance-id 4102 ipv4 subscriber\n' +
            '  (Pub/Sub OK, LISP RLOC switchover completes in 85 ms!)',
          analysis:
            'High-signal isolation (+2 min MTTR): Fabric LISP handoff between `FE-B3-01` and `FE-B3-02` only takes `85 ms`, **not** 4–6 seconds! The stall happens because **`802.11r` (Fast Transition) and `OKC` are disabled** on `CORP-VOICE`, forcing full EAP-TLS round-trips to ISE + delayed PMK caching during every inter-AP roam!'
        },
        {
          id: 'sda215-probe-ise-latency',
          label: 'Check ISE PSN round-trip timing during roam window',
          command: 'ISE > Live Logs > Latency during roam timestamp',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Full EAP-TLS handshake triggered on every AP roam: 14 RADIUS frames, ~3.9 sec total with retries.',
          analysis:
            'Supporting confirmation (+2 min MTTR): Confirms clients are executing full EAP-TLS instead of fast PMK/FT transition.'
        },
        {
          id: 'sda215-probe-underlay-bfd',
          label: 'Verify IS-IS BFD state between `FE-B3-01` and `FE-B3-02`',
          command: 'show bfd neighbors',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All BFD neighbors Up; 0 flaps in 14 days.',
          analysis:
            'Low-signal detour (+5 min MTTR): Underlay routing is rock solid; roaming latency is purely caused by missing fast-roam (`802.11r` / `OKC`) on the WLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda215-hyp-1',
          label: 'WLAN `CORP-VOICE` has `802.11r` Fast Transition and `OKC` disabled, forcing full multi-second EAP-TLS re-authentication on every roam while Fabric LISP RLOC update itself completes in ~85 ms.',
          isCorrect: true,
          feedback:
            'Confirmed by `Fast Transition (802.11r): Disabled` and `14 RADIUS frames (~3.9s)` in ISE logs vs `85 ms` LISP switchover.'
        },
        {
          id: 'sda215-hyp-2',
          label: 'Fabric-Enabled Wireless fundamentally cannot roam across two different Edge switches.',
          isCorrect: false,
          feedback:
            'Disproved: Seamless inter-Edge LISP + VXLAN mobility is a core strength of Fabric-Enabled Wireless.'
        },
        {
          id: 'sda215-hyp-3',
          label: 'MTU `1500` on `FE-B3-02` dropped VXLAN-encapsulated voice packets.',
          isCorrect: false,
          feedback:
            'Disproved: Calls work cleanly once re-authentication finishes on `FE-B3-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda215-act-safe',
            label: 'Enable `Adaptive 802.11r` (`Over-the-DS` optional, start `Over-the-Air` + `OKC` for non-11r legacy clients) on `CORP-VOICE` WLAN in Catalyst Center / `C9800-WLC` during a brief window, verify fast FT roams (`<100 ms` total) across `FE-B3-01 -> FE-B3-02` with zero dead air.',
            isSafe: true,
            feedback:
              'Approved fix: preserves full 802.1X enterprise security while eliminating multi-second EAP-TLS re-authentication latency across Edge switches.'
          },
          {
            id: 'sda215-act-open-ssid',
            label: 'Remove 802.1X and convert `CORP-VOICE` to an open SSID with MAC filtering.',
            isSafe: false,
            feedback:
              'Violates constraint and destroys wireless security.'
          },
          {
            id: 'sda215-act-disable-fabric-wl',
            label: 'Re-cable all Building 3 APs into a single switch stack forever.',
            isSafe: false,
            feedback:
              'Unscalable workaround and does not stop full EAP-TLS reauth latency on roam.'
          }
        ],
        preconditions: [
          'Test client compatibility (iOS, Windows, Android, VoIP handsets) with `Adaptive 11r` vs strict `11r` before site-wide rollout.',
          'Schedule change window since toggling WLAN security `ft` briefly disables/re-enables the WLAN.'
        ],
        riskWarning:
          'Some very old Wi-Fi barcode scanners fail to associate to strict `802.11r`; use `Adaptive 11r` (which falls back gracefully to `OKC`/standard 802.1X) or isolate legacy scanners on their own SSID.',
        fixCommands:
          '! On C9800-WLC (via Catalyst Center wireless profile OR CLI in maintenance window):\n' +
          'configure terminal\n' +
          ' wlan CORP-VOICE 10 CORP-VOICE\n' +
          '  shutdown\n' +
          '  security ft adaptive\n' +
          '  security ft over-the-ds\n' +
          '  security wpa akm dot1x\n' +
          '  no shutdown\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' wlan CORP-VOICE 10 CORP-VOICE\n' +
          '  shutdown\n' +
          '  no security ft adaptive\n' +
          '  no security ft over-the-ds\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-WLC# show wlan name CORP-VOICE | include Fast|11r\n' +
          '  Fast Transition (802.11r) : Adaptive Enabled (Over-the-DS)\n' +
          '! Walk-test roam FE-B3-01 -> FE-B3-02: FT Reauth = 42 ms, LISP move = 85 ms, 0 dropped audio frames!',
        preventionSummary:
          'Standardize on `Adaptive 802.11r` + `802.11k/v` on all enterprise voice/roaming WLANs and validate inter-Edge roam times (`<150 ms`) with live walk-tests during building turn-up.'
      }
    }),

    // 216. Industrial IE-3400 Extended Node REP ring VLAN mismatch isolating PLC
    makeScenario({
      id: 'sda-sim-ie3400-rep-ring-vlan-mismatch',
      title: 'Factory Line PLC Connected to IE-3400 Extended Node Loses Connectivity After Ring Failover',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Industrial IE-3400 Extended Node / REP Ring & VLAN Pruning',
      stage1: {
        ticketSummary:
          'In Plant 1, four ruggedized `IE-3400` Extended Nodes form a **REP (Resilient Ethernet Protocol)** ring hanging off Fabric Edge `FE-PLANT-01`. When a forklift severed fiber between `IE-02` and `IE-03`, the ring converged yet **PLC-04** (`VLAN 1050`, `VN_OT`) on `IE-03` went completely offline!',
        reportedTopology:
          '`FE-PLANT-01` <-> `IE-01` <-> `IE-02` --(CUT)-- `IE-03 (PLC-04, VLAN 1050)` <-> `IE-04` <-> `FE-PLANT-01` (alternate port).',
        initialConstraints:
          'Keep OT production ring running without shutting down `IE-01`/`IE-02`; restore `VLAN 1050` reachability to `PLC-04` over the alternate REP path.'
      },
      stage2Probes: [
        {
          id: 'sda216-probe-rep-trunk',
          label: 'Inspect REP ring topology and allowed trunk VLANs on `IE-04` and `FE-PLANT-01` alternate port',
          command:
            'show rep topology\nshow interfaces trunk\nshow running-config interface GigabitEthernet1/0/2',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'IE-03# show rep topology\n' +
            'IE-01 (Pri) -> IE-02 [Failed] -- [Open] IE-03 -> IE-04 (Alt unblocked OK)\n' +
            'IE-04# show interfaces trunk\n' +
            'Port      Mode    Encapsulation  Status     Vlans allowed on trunk\n' +
            'Gi1/0/1   on      802.1q         trunking   1,1050,1051  (toward IE-03)\n' +
            'Gi1/0/2   on      802.1q         trunking   1,1051       <-- MISSING VLAN 1050! (toward FE-PLANT-01)',
          analysis:
            'High-signal isolation (+2 min MTTR): REP successfully converged and unblocked the alternate path through `IE-04`! However, `IE-04` uplink `Gi1/0/2` (facing `FE-PLANT-01`) **pruned out `VLAN 1050`**, silently blackholing `PLC-04` solely during failover!'
        },
        {
          id: 'sda216-probe-fe-plant',
          label: 'Confirm `VLAN 1050` is allowed on `FE-PLANT-01` alternate REP interface',
          command: 'show interfaces trunk | include 1050',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-PLANT-01# show interfaces trunk | include 1050\n' +
            'Gi1/0/23  on  802.1q  trunking  1,1050,1051  (toward IE-01)\n' +
            'Gi1/0/24  on  802.1q  trunking  1,1050,1051  (toward IE-04 — OK)',
          analysis:
            'Supporting confirmation (+2 min MTTR): `FE-PLANT-01` allows `VLAN 1050` on both legs; the lone pruning mismatch is `IE-04 Gi1/0/2`.'
        },
        {
          id: 'sda216-probe-lisp-ot',
          label: 'Check LISP map-cache for `VN_OT` on `CP-01`',
          command: 'show lisp instance-id 4150 ipv4 server summary',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All healthy PLCs on IE-01 and IE-02 remain registered and communicating.',
          analysis:
            'Low-signal detour (+5 min MTTR): SD-Access overlay is healthy; the defect is a classic Layer 2 trunk VLAN mismatch on the dormant REP alternate leg.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda216-hyp-1',
          label: '`IE-04` alternate REP trunk `Gi1/0/2` omitted `VLAN 1050` (`switchport trunk allowed vlan 1,1051`), so REP converged cleanly after the fiber cut yet isolated `PLC-04`.',
          isCorrect: true,
          feedback:
            'Exact match: dormant failover trunks hide VLAN pruning typos until a real ring break occurs.'
        },
        {
          id: 'sda216-hyp-2',
          label: 'IE-3400 Extended Nodes do not support SD-Access `VN_OT` VLANs.',
          isCorrect: false,
          feedback:
            'Disproved: `IE-01` and `IE-02` carried `VLAN 1050` cleanly prior to the fiber cut.'
        },
        {
          id: 'sda216-hyp-3',
          label: 'REP failed to unblock the alternate port on `IE-04`.',
          isCorrect: false,
          feedback:
            'Disproved: `show rep topology` explicitly confirms `IE-04` alternate port transitioned to unblocked forwarding.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda216-act-safe',
            label: 'Add `VLAN 1050` non-disruptively using `switchport trunk allowed vlan add 1050` on `IE-04 Gi1/0/2` (NEVER omit `add`!), verify `PLC-04` registers back in `FE-PLANT-01` SISF/LISP immediately, and audit all other ring trunks for exact parity.',
            isSafe: true,
            feedback:
              'Approved surgical OT fix: restores `PLC-04` instantaneously with zero interruption to `VLAN 1051` or other ring nodes.'
          },
          {
            id: 'sda216-act-replace-vlan',
            label: 'Type `switchport trunk allowed vlan 1050` (forgetting the keyword `add`!) on `IE-04 Gi1/0/2`.',
            isSafe: false,
            feedback:
              'Classic CCIE outage blunder: wipes `VLAN 1` (REP/mgmt) and `VLAN 1051`, collapsing the entire alternate ring leg!'
          },
          {
            id: 'sda216-act-shut-ie01',
            label: 'Reboot `FE-PLANT-01` to force REP recalculation.',
            isSafe: false,
            feedback:
              'Violates constraint: drops `IE-01`/`IE-02` production lines and does not add the missing VLAN to `IE-04`.'
          }
        ],
        preconditions: [
          'Double-check exact syntax includes `add` (`switchport trunk allowed vlan add 1050`).',
          'Confirm `VLAN 1050` exists in the local VLAN database on `IE-04` (`show vlan id 1050`).'
        ],
        riskWarning:
          'Always use `switchport trunk allowed vlan add <id>` on live industrial trunks—omitting `add` replaces the entire allowed list and isolates management/OT VLANs.',
        fixCommands:
          '! On IE-04:\n' +
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/2\n' +
          '  switchport trunk allowed vlan add 1050\n' +
          'end\n' +
          'write memory',
        rollbackCommands:
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/2\n' +
          '  switchport trunk allowed vlan remove 1050\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'IE-04# show interfaces trunk | include Gi1/0/2\n' +
          'Gi1/0/2   on  802.1q  trunking  1,1050,1051\n' +
          'FE-PLANT-01# show device-tracking database | include 1050\n' +
          '10.251.50.104   001b.1b00.0004   Gi1/0/24   1050   REACHABLE  (PLC-04 online!)',
        preventionSummary:
          'Run periodic automated trunk-VLAN parity audits across every REP ring segment and schedule controlled ring-cut failover tests during planned plant shutdowns.'
      }
    }),

    // 217. Brownfield L2-to-Fabric coexistence proxy-ARP / DHCP helper outage
    makeScenario({
      id: 'sda-sim-brownfield-coexist-proxy-arp',
      title: 'Migrated Fabric Users Cannot Ping Unmigrated Legacy Hosts Sharing the Same /24 Subnet',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco SD-Access / Brownfield L2 Migration / Layer 2 Border & Proxy-ARP',
      stage1: {
        ticketSummary:
          'During phased migration of `10.251.60.0/24` (`VLAN 60` legacy -> `VN_CORP` fabric), migrated endpoints on `FE-B8-01` pull DHCP fine and reach Internet, yet cannot communicate with unmigrated legacy printers/PCs still plugged into the old distribution switch `LEG-DIST-01`.',
        reportedTopology:
          '`Migrated Host 10.251.60.20 (FE-B8-01)` <-> `CP-01` <-> `L2-Border BN-MIG-01 (VLAN 60 trunk)` <-> `Legacy Host 10.251.60.200 (LEG-DIST-01)`.',
        initialConstraints:
          'Complete coexistence smoothly without forcing an unscheduled big-bang cutover of the remaining legacy devices on `LEG-DIST-01`.'
      },
      stage2Probes: [
        {
          id: 'sda217-probe-l2-border',
          label: 'Check Layer 2 Border handoff SVI, Proxy-ARP, and `10.251.60.200` registration on `BN-MIG-01`',
          command:
            'show running-config interface Vlan1060\nshow lisp instance-id 4099 ipv4 map-cache 10.251.60.200\nshow ip arp vrf VN_CORP 10.251.60.200',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BN-MIG-01# show lisp instance-id 4099 ipv4 map-cache 10.251.60.200\n' +
            '10.251.60.200/32 -> negative map-reply (NOT registered by L2 Border!)\n' +
            'BN-MIG-01# show running-config | section router lisp | include l2-border|proxy-arp|10.251.60\n' +
            '! MISSING Layer 2 Handoff on VLAN 60 / no ip local-proxy-arp / no lisp mobility!\n' +
            'FE-B8-01# show running-config interface Vlan1060\n' +
            'interface Vlan1060\n' +
            ' vrf forwarding VN_CORP\n' +
            ' ip address 10.251.60.1 255.255.255.0\n' +
            ' no ip local-proxy-arp  <-- DISABLED!',
          analysis:
            'High-signal isolation (+2 min MTTR): Two brownfield coexistence bugs! `FE-B8-01` lacks `ip local-proxy-arp` (preventing same-subnet ARP interception via the Anycast Gateway) AND `BN-MIG-01` lacks the **Layer 2 Border handoff** for `10.251.60.0/24` (preventing legacy ARP/EID bridging into LISP)!'
        },
        {
          id: 'sda217-probe-dhcp-relay',
          label: 'Verify DHCP relay (`ip helper-address`) on legacy vs fabric gateway',
          command: 'show running-config interface Vlan1060 | include helper',
          signal: 'medium',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FE-B8-01# show running-config interface Vlan1060 | include helper\n' +
            ' ip helper-address 192.0.2.67',
          analysis:
            'Supporting confirmation (+2 min MTTR): DHCP relay is working (migrated hosts pull valid IPs); only intra-subnet L2/L3 coexistence between fabric and legacy fails.'
        },
        {
          id: 'sda217-probe-sgt-matrix',
          label: 'Check TrustSec SGACL counters between `VN_CORP` hosts',
          command: 'show cts role-based counters',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Zero SGACL denials.',
          analysis:
            'Low-signal detour (+5 min MTTR): Policy permits intra-VN traffic; packets never resolve an ARP/LISP path to the unmigrated legacy hosts.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda217-hyp-1',
          label: 'Missing **Layer 2 Border handoff** on `BN-MIG-01` for `VLAN 60` combined with disabled `ip local-proxy-arp` on `FE-B8-01` stops migrated and legacy hosts in `10.251.60.0/24` from resolving each other across the boundary.',
          isCorrect: true,
          feedback:
            'Exact match: same-subnet brownfield migration requires Layer 2 Border handoff + Anycast Proxy-ARP (`ip local-proxy-arp` / L2 flooding) until all hosts migrate off `LEG-DIST-01`.'
        },
        {
          id: 'sda217-hyp-2',
          label: 'SD-Access cannot interoperate with any legacy switch sharing the same subnet.',
          isCorrect: false,
          feedback:
            'Disproved: Cisco SD-Access Layer 2 Border Handoff explicitly exists to enable phased subnet-by-subnet migrations.'
        },
        {
          id: 'sda217-hyp-3',
          label: 'DNS server stopped returning PTR records for `10.251.60.200`.',
          isCorrect: false,
          feedback:
            'Disproved: Direct IP pings fail at ARP/LISP resolution.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda217-act-safe',
            label: 'Provision the **Layer 2 Border handoff** for `VLAN 60` (`10.251.60.0/24`) between `BN-MIG-01` and `LEG-DIST-01` via Catalyst Center, enable `ip local-proxy-arp` (and `no ip redirects`) on `FE-B8-01` `Vlan1060`, and verify bidirectional ARP/ping between migrated and legacy hosts.',
            isSafe: true,
            feedback:
              'Approved brownfield coexistence fix: bridges legacy and fabric seamlessly during phased migration, ready to decommission once `LEG-DIST-01` is empty.'
          },
          {
            id: 'sda217-act-split-now',
            label: 'Re-IP all legacy devices on `LEG-DIST-01` into a brand-new subnet immediately during business hours.',
            isSafe: false,
            feedback:
              'Violates constraint: creates unnecessary production outage across unmigrated static-IP devices.'
          },
          {
            id: 'sda217-act-disable-anycast',
            label: 'Delete the Anycast Gateway `10.251.60.1` on `FE-B8-01`.',
            isSafe: false,
            feedback:
              'Breaks outbound routing for every migrated host on `FE-B8-01`.'
          }
        ],
        preconditions: [
          'Ensure legacy `LEG-DIST-01` does NOT advertise a duplicate active STP/VLAN loop back into a second Fabric Edge port (use a single active L2 handoff or STP root-guard).',
          'Confirm default gateway `10.251.60.1` ownership during migration (do NOT run two conflicting L3 gateways actively answering the same IP simultaneously).'
        ],
        riskWarning:
          'Never connect a brownfield L2 trunk to multiple Fabric Edge ports simultaneously without Layer 2 Border design controls—loops can trigger broadcast storms across the fabric.',
        fixCommands:
          '! On FE-B8-01:\n' +
          'configure terminal\n' +
          ' interface Vlan1060\n' +
          '  ip local-proxy-arp\n' +
          '  no ip redirects\n' +
          'end\n' +
          '! On BN-MIG-01: Provision Layer 2 Border Handoff for VLAN 60 in Catalyst Center\n' +
          '! (binds VLAN 60 <-> VXLAN/LISP IID 4099 for 10.251.60.0/24 coexistence).',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan1060\n' +
          '  no ip local-proxy-arp\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'FE-B8-01# ping 10.251.60.200 source Vlan1060\n' +
          'Success rate is 100 percent (5/5)\n' +
          '! Migrated client 10.251.60.20 <-> Legacy printer 10.251.60.200: BIDIRECTIONAL OK',
        preventionSummary:
          'Always stage and test a Layer 2 Border Handoff on a pilot VLAN before migrating production users, and schedule decommissioning of the L2 handoff immediately once the final legacy switch empties.'
      }
    }),

    // 218. Non-fabric root cause trap (endpoint DNS/ACL outage blamed on SD-Access!)
    makeScenario({
      id: 'sda-sim-nonfabric-dns-acl-trap',
      title: 'Help Desk Blames "Broken SD-Access Fabric" Yet Internal App URLs Fail Only by Hostname',
      severity: 'P2 - High',
      vendorDomain: 'Cross-Domain Triage / Non-Fabric Root Cause Trap / DNS & Endpoint ACL',
      stage1: {
        ticketSummary:
          'After a weekend Catalyst Center patch, Building 1 managers escalate a P1 "SD-Access fabric outage" because laptops cannot open `https://portal.corp.example` or `https://erp.corp.example`. Management demands an immediate full fabric rollback!',
        reportedTopology:
          '`Laptop (10.251.10.55, SGT 4)` -> `FE-B1-01` -> `BN-01` -> `FUS-RTR-01` -> `DNS (192.0.2.53)` & `ERP (10.251.90.50)`.',
        initialConstraints:
          'Verify whether the SD-Access fabric is actually broken BEFORE authorizing any high-risk fabric rollback!'
      },
      stage2Probes: [
        {
          id: 'sda218-probe-ip-vs-dns',
          label: 'Test direct IP connectivity (`https://10.251.90.50`) and `nslookup` from an affected laptop',
          command:
            'ping 10.251.90.50\ncurl -I https://10.251.90.50\nnslookup erp.corp.example 192.0.2.53',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Laptop> ping 10.251.90.50\n' +
            'Reply from 10.251.90.50: bytes=32 time=2ms TTL=62  (100% OK!)\n' +
            'Laptop> curl -I https://10.251.90.50\n' +
            'HTTP/2 200 OK  (App reachable by IP!)\n' +
            'Laptop> nslookup erp.corp.example 192.0.2.53\n' +
            'DNS request timed out.  timeout was 2 seconds.\n' +
            '*** Request to 192.0.2.53 timed out',
          analysis:
            'High-signal isolation (+2 min MTTR): The SD-Access fabric, LISP, VXLAN-GPO, TrustSec, and Border are **100% HEALTHY**—direct IP HTTP/2 to `10.251.90.50` succeeds in `2 ms`! Only **DNS (`UDP/53` to `192.0.2.53`)** is timing out!'
        },
        {
          id: 'sda218-probe-dns-acl',
          label: 'Check Shared Services firewall / ACL counters for `UDP 53` to `192.0.2.53`',
          command: 'FW-FUSION-01> show access-list | include 192.0.2.53|53\nshow log | include 192.0.2.53',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FW-FUSION-01> show log | include 192.0.2.53\n' +
            'DENY UDP 10.251.10.55:53411 -> 192.0.2.53:53 (ACL DC-INFRA-LOCKDOWN seq 105: dropped after DNS server migration!)\n' +
            'NOTE: Server team also moved DNS listener from 192.0.2.53 to 192.0.2.54 without updating DHCP Option 6!',
          analysis:
            'High-signal confirmation (+2 min MTTR): Unrelated to Catalyst Center or SD-Access! The Server team locked down `192.0.2.53` while migrating DNS to `192.0.2.54` without updating DHCP Option 6 or firewall ACL `DC-INFRA-LOCKDOWN`.'
        },
        {
          id: 'sda218-probe-rollback-plan',
          label: 'Prepare immediate Catalyst Center snapshot rollback across all 85 Edge switches',
          command: 'Catalyst Center > System > Backup & Restore (DO NOT RUN!)',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'STOPPED: Catalyst Center upgrade completed cleanly; all 85 Edge switches show Healthy / 100% Assurance score.',
          analysis:
            'Severe trap (+8 min MTTR): Rolling back SD-Access for an unrelated DNS/ACL outage would cause a real massive campus outage while leaving DNS completely broken!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'sda218-hyp-1',
          label: 'Non-fabric root cause: SD-Access LISP/VXLAN/TrustSec/Border forwarding is completely healthy (`HTTP 200` to `10.251.90.50` in `2 ms`); DNS queries to `192.0.2.53:53` are dropped by firewall ACL `DC-INFRA-LOCKDOWN` after an uncoordinated DNS server change.',
          isCorrect: true,
          feedback:
            'Exact principal-engineer diagnosis: proved fabric innocence in under 4 minutes and prevented a disastrous unnecessary rollback.'
        },
        {
          id: 'sda218-hyp-2',
          label: 'Weekend Catalyst Center patch corrupted LISP map-caches across Building 1.',
          isCorrect: false,
          feedback:
            'Disproved: `ping 10.251.90.50` and `curl -I https://10.251.90.50` both succeed over the exact same LISP/VXLAN path.'
        },
        {
          id: 'sda218-hyp-3',
          label: 'TrustSec SGACL dropped HTTPS TCP `443` traffic to ERP.',
          isCorrect: false,
          feedback:
            'Disproved: `HTTP/2 200 OK` returned over TCP `443` by IP address.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'sda218-act-safe',
            label: 'Halt any fabric rollback immediately, coordinate with Server/Firewall teams to permit `UDP/TCP 53` to the active DNS VIP (`192.0.2.53` / `192.0.2.54`) in `DC-INFRA-LOCKDOWN`, update DHCP Option 6 if the VIP permanently moved, and confirm `nslookup` + browser URLs recover instantly.',
            isSafe: true,
            feedback:
              'Approved principal-engineer response: fixes the real DNS/ACL outage cleanly in minutes and protects the healthy SD-Access fabric from a destructive rollback.'
          },
          {
            id: 'sda218-act-rollback-dnac',
            label: 'Execute a full Catalyst Center restore and reload all Edge switches because users blamed SD-Access.',
            isSafe: false,
            feedback:
              'Catastrophic mistake: causes a real site-wide outage and leaves the broken DNS ACL untouched.'
          },
          {
            id: 'sda218-act-hosts-file',
            label: 'Email a manual `C:\\Windows\\System32\\drivers\\etc\\hosts` file edit instruction to every employee.',
            isSafe: false,
            feedback:
              'Unscalable band-aid that breaks SaaS, AD Kerberos, and dynamic IP failover.'
          }
        ],
        preconditions: [
          'Confirm with the Server team whether `192.0.2.53` is being restored or `192.0.2.54` is the new authoritative DNS VIP.',
          'Validate both `UDP 53` and `TCP 53` (large DNSSEC/AD responses) are permitted in `DC-INFRA-LOCKDOWN`.'
        ],
        riskWarning:
          'Correlation does not equal causation: ALWAYS test IP-vs-DNS, L3-vs-L4, and fabric counters objectively before rolling back a major platform upgrade.',
        fixCommands:
          '! On FW-FUSION-01 (align ACL to confirmed DNS VIP):\n' +
          'configure terminal\n' +
          ' ip access-list extended DC-INFRA-LOCKDOWN\n' +
          '  104 permit udp 10.251.0.0 0.0.255.255 host 192.0.2.53 eq domain\n' +
          '  104 permit tcp 10.251.0.0 0.0.255.255 host 192.0.2.53 eq domain\n' +
          'end\n' +
          '! (Also verify DHCP Option 6 points to active HA pair 192.0.2.53, 192.0.2.54.)',
        rollbackCommands:
          '! Revert only the newly inserted ACE 104 if policy requires targeting 192.0.2.54 exclusively:\n' +
          'configure terminal\n' +
          ' ip access-list extended DC-INFRA-LOCKDOWN\n' +
          '  no 104\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Laptop> nslookup erp.corp.example 192.0.2.53\n' +
          'Name:    erp.corp.example\n' +
          'Address: 10.251.90.50  (resolved in 2 ms!)\n' +
          'Laptop> curl -I https://erp.corp.example\n' +
          'HTTP/2 200 OK',
        preventionSummary:
          'Keep a 60-second L1–L7 triage checklist (Ping IP -> Test TCP port -> Test DNS -> Check FW logs -> Check LISP/VXLAN/SGT) so non-fabric outages are never misattributed to SD-Access.'
      }
    })
  ];

  scenarios.push(...batch5c4);
})();
