// Additional 15 offline 4-stage branching troubleshooting scenarios (Simulated evidence only).
// Appends onto window.TSHOOT_SIM_SCENARIOS initialized in data/tshoot-sim.js + data/batch2-tshoot-sim-extra.js (total 30 scenarios).
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);

  const extraScenarios = [
    {
      id: "juniper-vc-member-split-failure",
      title: "Juniper EX4400 Virtual Chassis Split-Brain & Stuck Backup Member",
      severity: "P1 - Critical",
      vendorDomain: "Juniper Junos OS 23.4 EX Virtual Chassis",
      stage1: {
        ticketSummary:
          "Following IDF closet fiber tray maintenance 15 minutes ago on a 3-member EX4400 Virtual Chassis (`IDF-07-SW`), floor access ports on member `fpc1` intermittently drop client traffic, the upstream core switch logs LACP flaps and duplicate MAC addresses for access VLAN 110, and SSH to management VIP `10.250.7.10` returns inconsistent chassis serial numbers across reconnects.",
        reportedTopology:
          "3-member preprovisioned Juniper EX4400 Virtual Chassis (`fpc0` Primary RE, `fpc1` Backup RE, `fpc2` Linecard) in a dedicated 100G VCP ring (`vcp-255/1/0` and `vcp-255/1/1`), dual-homed upstream via `ae0` (LACP spanning `xe-0/2/0` and `xe-1/2/0`) to core QFX5120.",
        initialConstraints:
          "Do not power-cycle `fpc0` or break active wired phones on `fpc0` and `fpc2` during business hours. Preserve LACP stability on `ae0` while eliminating split-brain forwarding."
      },
      stage2Probes: [
        {
          id: "jvc-probe-status",
          label: "Inspect Virtual Chassis status, roles & VCP ports via console on each member",
          command:
            "# On fpc0 console & fpc1 OOB console:\nshow virtual-chassis status\nshow virtual-chassis vc-port\nshow configuration virtual-chassis",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "--- Console fpc0 ---\n" +
            "Preprovisioned Virtual Chassis | Virtual Chassis ID: 4a12.88c0.0010\n" +
            "Mstr*  0 (FPC 0) Prsnt  Master*     vcp-255/1/0 (Down)  vcp-255/1/1 (Up -> fpc2)\n" +
            "       1 (FPC 1) NotPrsnt\n" +
            "       2 (FPC 2) Prsnt  Linecard    vcp-255/1/0 (Up -> fpc0)  vcp-255/1/1 (Down)\n\n" +
            "--- Console fpc1 (OOB) ---\n" +
            "Mstr*  1 (FPC 1) Prsnt  Master*     vcp-255/1/0 (Down)  vcp-255/1/1 (Down)\n" +
            "# Configuration present on both:\n" +
            "set virtual-chassis preprovisioned\n" +
            "set virtual-chassis no-split-detection   <-- LEFT OVER FROM ORIGINAL 2-MEMBER DEPLOYMENT!",
          analysis:
            "High-signal hit: Both `fpc1`'s VCP ring uplinks are `Down` (isolating `fpc1` from `fpc0+fpc2`), AND `no-split-detection`—left configured after expanding from 2 to 3 members—prevented `fpc1` from dropping to inactive `Linecard`. Instead, `fpc1` promoted itself to an independent `Master*` (split-brain!), running duplicate `ae0` LACP and IRB IPs."
        },
        {
          id: "jvc-probe-lacp-optics",
          label: "Check upstream LACP Partner System ID & VCP optical diagnostics",
          command:
            "show lacp interfaces ae0\nshow interfaces diagnostics optics | match \"Interface|Rx power\"\n# Upstream QFX5120:\nshow lacp interfaces ae17",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "QFX5120> show lacp interfaces ae17\n" +
            "  xe-0/0/17 -> Partner Sys ID: 4a12.88c0.0010 (fpc0)  Role: Collecting/Distributing\n" +
            "  xe-0/0/18 -> Partner Sys ID: 4a12.88c0.0010 (fpc1)  State: Detached/Flapping (split sequence mismatch)\n\n" +
            "IDF-07 (fpc1)> show virtual-chassis vc-port diagnostics optics\n" +
            "  vcp-255/1/0: Rx power -40.00 dBm (Loss of Signal - unplugged DAC/fiber)\n" +
            "  vcp-255/1/1: Rx power -38.40 dBm (Previous dirty splice to fpc2)",
          analysis:
            "High-signal hit: Confirms physical VCP isolation on `fpc1` (`vcp-255/1/1` was already down to `fpc2`, and today's maintenance unplugged `vcp-255/1/0` to `fpc0`), creating two independent Virtual Chassis instances sharing identical Virtual Chassis ID `4a12.88c0.0010` and flapping `ae17` on the core switch."
        },
        {
          id: "jvc-probe-clear-arp",
          label: "Clear MAC table and ARP cache on upstream QFX5120 core switch",
          command: "clear ethernet-switching table\nclear arp",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Cleared switching table and ARP on QFX5120.\n" +
            "Within 3 seconds, duplicate MACs for VLAN 110 and identical VC ID LACP PDUs re-trigger flapping.",
          analysis:
            "Unhelpful probe (+9 min MTTR): Both split Virtual Chassis halves (`fpc0+fpc2` and isolated `fpc1`) actively source frames with the same management/IRB MACs. Flushing upstream CAM tables only forces unknown-unicast flooding."
        },
        {
          id: "jvc-probe-mastership",
          label: "Run request virtual-chassis routing-engine master switch on fpc0",
          command: "request virtual-chassis routing-engine master switch",
          signal: "low",
          mttrDeltaMin: 12,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "error: Backup Routing Engine is not present; cannot switch mastership.",
          analysis:
            "Unhelpful probe (+12 min MTTR): `fpc1` (the Backup RE) is `NotPrsnt` across the broken VCP ring and `fpc2` is a `Linecard`. Issuing a graceful RE switchover fails and ignores the physical VCP disconnect + `no-split-detection` bug."
        }
      ],
      stage3Hypotheses: [
        {
          id: "jvc-hyp-1",
          label: "Dual VCP link loss isolated `fpc1` while leftover `no-split-detection` on a 3-member VC allowed `fpc1` to stay active as a second `Master*` (split-brain), causing duplicate LACP/MAC flapping.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `fpc1` shows both VCP links `Down` (`-40 dBm` Rx), `no-split-detection` is configured in `[edit virtual-chassis]`, and both `fpc0` and `fpc1` report `Master*` simultaneously."
        },
        {
          id: "jvc-hyp-2",
          label: "Junos OS software version mismatch prevented `fpc1` from syncing kernel state across an active VCP.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `show virtual-chassis vc-port` proves both VCP interfaces on `fpc1` are physically `Down` with Loss of Signal (`-40 dBm`)."
        },
        {
          id: "jvc-hyp-3",
          label: "Upstream QFX5120 `ae17` has passive LACP mode mismatch on VLAN 110.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `ae17` worked prior to tray maintenance and only began flapping because two isolated switches claim the same VC system ID."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "jvc-act-safe",
            label: "Disable `ae0` uplink (`xe-1/2/0`) on isolated `fpc1` first to stop split-brain flapping, repair/clean both VCP links (`vcp-255/1/0` and `vcp-255/1/1`), delete `no-split-detection` on `fpc0+fpc2`, rejoin `fpc1` cleanly (rebooting `fpc1` if stuck after split), then re-enable `xe-1/2/0`.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: immediately stops dual-active traffic disruption on `fpc0+fpc2`, restores full 3-member ring VCP redundancy, removes dangerous `no-split-detection` on a 3+ member VC, and cleanly merges `fpc1` back into `Backup`."
          },
          {
            id: "jvc-act-hotplug-only",
            label: "Hot-plug `vcp-255/1/0` immediately while leaving `no-split-detection` enabled and `xe-1/2/0` up.",
            isSafe: false,
            feedback:
              "High outage risk: merging two live `Master*` Virtual Chassis partitions while `no-split-detection` is active can trigger an unexpected mastership preemption or reboot `fpc0` (`fpc0+fpc2` users dropped)."
          },
          {
            id: "jvc-act-delete-preprov",
            label: "Delete `preprovisioned` mode and force `mastership-priority 255` on `fpc1` remotely.",
            isSafe: false,
            feedback:
              "Disruptive & wrong: removing `preprovisioned` serial bindings risks member-ID renumbering and promoting isolated `fpc1` over healthy `fpc0+fpc2`."
          }
        ],
        preconditions: [
          "Save rescue/rollback configuration on `fpc0` (`request system configuration rescue save`).",
          "Confirm OOB console/MGT access to `fpc1` before disabling `xe-1/2/0` so `fpc1` remains controllable while isolated.",
          "Inspect and clean fiber/DAC transceivers for both `vcp-255/1/0` (`fpc0 <-> fpc1`) and `vcp-255/1/1` (`fpc1 <-> fpc2`) to restore a true closed ring."
        ],
        riskWarning:
          "Never leave `no-split-detection` configured once a Juniper Virtual Chassis scales to 3 or more members. Rejoining a split-brain `Master*` member requires isolating its uplinks first and letting it boot/sync cleanly as `Backup` against the surviving quorum (`fpc0+fpc2`).",
        fixCommands:
          "# Step 1 (On isolated fpc1 console): Stop split-brain upstream traffic immediately\n" +
          "configure\n" +
          "set interfaces xe-1/2/0 disable\n" +
          "commit\n\n" +
          "# Step 2 (On healthy fpc0+fpc2): Remove legacy no-split-detection for 3-member quorum\n" +
          "configure\n" +
          "delete virtual-chassis no-split-detection\n" +
          "commit and-quit\n\n" +
          "# Step 3: Repair physical VCP links (fpc0<->fpc1 and fpc1<->fpc2).\n" +
          "# Delete interface disable on fpc1 and reboot isolated fpc1 so it rejoins cleanly as Backup:\n" +
          "# (On fpc1 console):\n" +
          "configure\n" +
          "delete interfaces xe-1/2/0 disable\n" +
          "commit\n" +
          "request system reboot member 1\n\n" +
          "# Step 4 (On fpc0 after fpc1 joins as Backup): Confirm ring & LACP:\n" +
          "show virtual-chassis status\n" +
          "show virtual-chassis vc-port",
        rollbackCommands:
          "# If newly patched VCP transceiver fails hardware checks, keep fpc1 disabled from ae0\n" +
          "# (or keep xe-1/2/0 disabled) so fpc0+fpc2 carry production traffic cleanly without split-brain:\n" +
          "configure\n" +
          "set interfaces xe-1/2/0 disable\n" +
          "commit",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> show virtual-chassis status\n" +
          "Preprovisioned Virtual Chassis | Virtual Chassis ID: 4a12.88c0.0010\n" +
          "Mstr*  0 (FPC 0) Prsnt  Master*     128  vcp-255/1/0 (Up), vcp-255/1/1 (Up)\n" +
          "       1 (FPC 1) Prsnt  Backup      128  vcp-255/1/0 (Up), vcp-255/1/1 (Up)\n" +
          "       2 (FPC 2) Prsnt  Linecard      0  vcp-255/1/0 (Up), vcp-255/1/1 (Up)\n\n" +
          "QFX5120> show lacp interfaces ae17\n" +
          "  xe-0/0/17 -> Collecting/Distributing (Up) | xe-0/0/18 -> Collecting/Distributing (Up)",
        preventionSummary:
          "Enforce a configuration compliance rule banning `no-split-detection` on any VC with >=3 members, maintain full ring VCP cabling on every stack, and alert via SNMP/Mist on `jnxVirtualChassisMemberRole` changes or single `VCP Down` alarms before a second link fails."
      }
    },
    {
      id: "junos-policy-rejects-valid-routes",
      title: "Junos Routing Policy Term Order & Final Reject Dropping Valid BGP Routes",
      severity: "P1 - Critical",
      vendorDomain: "Juniper Junos OS 23.4 MX/QFX BGP Routing",
      stage1: {
        ticketSummary:
          "After updating BGP import routing policy on edge router `MX204-EDGE-01` (`AS 65100`) to accept a new partner prefix `203.0.113.0/24` over an established eBGP session (`198.51.100.2`, `AS 65250`), internal core hosts cannot reach `203.0.113.0/24`. Existing partner prefix `192.0.2.0/24` from the exact same peer remains reachable.",
        reportedTopology:
          "Partner CE (`198.51.100.2`, `AS 65250`) ==[eBGP `IMPORT-PARTNER`]==> `MX204-EDGE-01` (`198.51.100.1`, `AS 65100`) ==[iBGP]==> Core Route Reflector (`10.255.0.1`).",
        initialConstraints:
          "Do not bounce or reset the active eBGP peer `198.51.100.2` (would drop existing `192.0.2.0/24` production flows). Keep `192.0.2.0/24` and default bogon/martian filtering intact."
      },
      stage2Probes: [
        {
          id: "jpol-probe-hidden-test",
          label: "Inspect received/hidden BGP routes and evaluate policy with test policy",
          command:
            "show route receive-protocol bgp 198.51.100.2 hidden extensive\ntest policy IMPORT-PARTNER 203.0.113.0/24",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> show route receive-protocol bgp 198.51.100.2 hidden extensive\n" +
            "inet.0: 412 destinations, 413 routes (411 active, 0 holddown, 1 hidden)\n" +
            "  203.0.113.0/24 (1 entry, 0 announced)\n" +
            "     Nexthop: 198.51.100.2\n" +
            "     AS path: 65250 I\n" +
            "     Hidden reason: Rejected by import policy\n\n" +
            "> test policy IMPORT-PARTNER 203.0.113.0/24\n" +
            "Policy IMPORT-PARTNER: 0 prefix accepted, 1 prefix rejected",
          analysis:
            "High-signal hit: `198.51.100.2` IS advertising `203.0.113.0/24` cleanly, and `MX204-EDGE-01` receives it (`keep all` / RIB-in), but `IMPORT-PARTNER` explicitly rejects it (`Hidden reason: Rejected by import policy`)."
        },
        {
          id: "jpol-probe-show-policy",
          label: "Inspect exact term order in policy-options policy-statement IMPORT-PARTNER",
          command:
            "show configuration policy-options policy-statement IMPORT-PARTNER | display set\nshow configuration protocols bgp group PARTNER-EBGP",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "protocols bgp group PARTNER-EBGP import [ SET-PARTNER-COMM IMPORT-PARTNER ];\n\n" +
            "policy-statement SET-PARTNER-COMM:\n" +
            "  term TAG { then { community add COMM-PARTNER; next policy; } }\n\n" +
            "policy-statement IMPORT-PARTNER:\n" +
            "  term ACCEPT-LEGACY { from { route-filter 192.0.2.0/24 exact; } then accept; }\n" +
            "  term REJECT-REST { then reject; }\n" +
            "  term ACCEPT-PARTNER-NEW { from { route-filter 203.0.113.0/24 exact; } then accept; }  <-- UNREACHABLE AFTER REJECT-REST!",
          analysis:
            "High-signal hit: In Junos `policy-statement`, terms execute sequentially top-to-bottom and `then reject` is a terminating action. Because `term ACCEPT-PARTNER-NEW` was appended at the bottom AFTER `term REJECT-REST { then reject; }`, `203.0.113.0/24` hits `REJECT-REST` and never reaches `ACCEPT-PARTNER-NEW`!"
        },
        {
          id: "jpol-probe-clear-bgp",
          label: "Execute hard clear bgp neighbor 198.51.100.2",
          command: "clear bgp neighbor 198.51.100.2",
          signal: "low",
          mttrDeltaMin: 11,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "BGP session 198.51.100.2 torn down and re-established after 8s.\n" +
            "192.0.2.0/24 experienced outage during reconvergence; 203.0.113.0/24 remains Hidden (Rejected by import policy).",
          analysis:
            "Unhelpful probe (+11 min MTTR): Violates the constraint against disrupting active `192.0.2.0/24` flows and leaves the misordered `policy-statement` unchanged."
        },
        {
          id: "jpol-probe-check-rpf",
          label: "Inspect uRPF and firewall filter counters on partner ingress interface",
          command: "show interfaces xe-0/0/0 extensive | match \"RPF|Errors\"\nshow firewall filter PROTECT-RE",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "uRPF: disabled on xe-0/0/0; PROTECT-RE permits TCP/179 from 198.51.100.2.\n" +
            "eBGP session uptime (prior to any reset) is steady with 0 TCP drops.",
          analysis:
            "Unhelpful probe (+8 min MTTR): Control-plane TCP/179 packets from `198.51.100.2` are already reaching `rpd`, proven by `192.0.2.0/24` working on the exact same BGP session."
        }
      ],
      stage3Hypotheses: [
        {
          id: "jpol-hyp-1",
          label: "Misordered term in `IMPORT-PARTNER`: `term ACCEPT-PARTNER-NEW` was appended after the terminating `term REJECT-REST { then reject; }`, dropping `203.0.113.0/24` before evaluation.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `show route receive-protocol bgp ... hidden` reports `Rejected by import policy`, `test policy` rejects `203.0.113.0/24`, and `show configuration policy-options` confirms `ACCEPT-PARTNER-NEW` sits below `REJECT-REST`."
        },
        {
          id: "jpol-hyp-2",
          label: "Partner CE `AS 65250` failed to advertise `203.0.113.0/24` over eBGP.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `show route receive-protocol bgp 198.51.100.2 hidden extensive` explicitly displays `203.0.113.0/24` in the local Adj-RIB-In."
        },
        {
          id: "jpol-hyp-3",
          label: "`SET-PARTNER-COMM` in the chained import policy lacked `then accept`, causing routes to drop at policy 1.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `SET-PARTNER-COMM` properly ends with `next policy` (allowing `192.0.2.0/24` to pass into `IMPORT-PARTNER`); using `then accept` there would instead bypass `IMPORT-PARTNER` filtering altogether!"
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "jpol-act-safe",
            label: "Reorder `term ACCEPT-PARTNER-NEW` ahead of `term REJECT-REST` (`insert ... before term REJECT-REST`), verify with `commit check` and `test policy`, then commit without clearing the BGP session.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: Junos automatically re-evaluates local import policies against Adj-RIB-In (`keep all`) upon commit—promoting `203.0.113.0/24` immediately with zero session bounce to `192.0.2.0/24`."
          },
          {
            id: "jpol-act-delete-reject",
            label: "Delete `term REJECT-REST` from `IMPORT-PARTNER` so all partner prefixes fall through to default BGP accept.",
            isSafe: false,
            feedback:
              "Dangerous security/routing leak: Junos BGP default action permits all routes if no explicit reject terminates the policy, exposing the core to full internet/bogon leaks from `AS 65250`."
          },
          {
            id: "jpol-act-accept-first",
            label: "Change `next policy` to `then accept` inside `SET-PARTNER-COMM` so routes are accepted immediately.",
            isSafe: false,
            feedback:
              "Dangerous policy bypass: `then accept` in `SET-PARTNER-COMM` terminates policy-chain evaluation before `IMPORT-PARTNER`, accepting every route advertised by `AS 65250` unfiltered."
          }
        ],
        preconditions: [
          "Verify candidate change stays strictly scoped with `show | compare` before committing.",
          "Confirm `203.0.113.0/24` matches the authorized LOA / IRR prefix registry for `AS 65250`.",
          "Confirm `keep all` (or soft-inbound) is active so commit re-evaluates Adj-RIB-In non-disruptively without `clear bgp`."
        ],
        riskWarning:
          "Never delete a trailing `term REJECT-REST { then reject; }` in an eBGP import/export policy; Junos BGP's default protocol action is `accept`, so removing explicit reject turns an allow-list into permit-any.",
        fixCommands:
          "# Junos OS CLI Remediation:\n" +
          "configure\n" +
          "insert policy-options policy-statement IMPORT-PARTNER term ACCEPT-PARTNER-NEW before term REJECT-REST\n" +
          "show | compare\n" +
          "commit check\n" +
          "commit and-quit\n\n" +
          "# Validate immediately (no BGP reset required):\n" +
          "test policy IMPORT-PARTNER 203.0.113.0/24",
        rollbackCommands:
          "# Deterministic rollback to prior committed configuration:\n" +
          "configure\n" +
          "rollback 1\n" +
          "commit comment \"Revert IMPORT-PARTNER term reorder\"",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> test policy IMPORT-PARTNER 203.0.113.0/24\n" +
          "Policy IMPORT-PARTNER: 1 prefix accepted, 0 prefix rejected\n\n" +
          "> show route 203.0.113.0/24 protocol bgp\n" +
          "203.0.113.0/24     *[BGP/170] 00:00:12, localpref 100\n" +
          "                      AS path: 65250 I, validation-state: unverified\n" +
          "                    > to 198.51.100.2 via xe-0/0/0.0",
        preventionSummary:
          "Enforce a naming convention (`term 9999-FINAL-REJECT`) plus pre-commit CI validation running `test policy` assertions for both positive prefixes and negative bogons before pushing Junos policy-statements."
      }
    },
    {
      id: "juniper-srx-zone-interface-mismatch",
      title: "Juniper SRX Packet Drop: Zone Assignment, Missing Proxy-ARP & Intra-Zone Policy",
      severity: "P1 - Critical",
      vendorDomain: "Juniper Junos OS 23.4 SRX Series",
      stage1: {
        ticketSummary:
          "After onboarding a new partner web server (`172.16.40.20`, published as external VIP `203.0.113.40:443`) onto newly created `reth1.40` of an SRX1500 HA cluster, external users fail to connect (ARP/TCP timeout) and monitoring probes from the existing DMZ jump host (`172.16.41.10` on `reth1.41`, same `DMZ` zone) also time out.",
        reportedTopology:
          "ISP Edge Router (`203.0.113.1/29`) -> SRX1500 HA (`reth0.0` Untrust `203.0.113.2/29`, VIP `203.0.113.40` DNAT -> `172.16.40.20`; `reth1.41` DMZ `172.16.41.1/24`; `reth1.40` new DMZ VLAN 40 `172.16.40.1/24`).",
        initialConstraints:
          "Do not failover the SRX chassis cluster or permit blanket `any-to-any` traffic inside the `DMZ` zone. Preserve all existing `reth1.41` partner services."
      },
      stage2Probes: [
        {
          id: "jsrx-probe-zones-proxyarp",
          label: "Audit security zones, interface bindings & Destination NAT Proxy-ARP",
          command:
            "show security zones\nshow security nat destination summary\nshow security nat proxy-arp\nshow interfaces terse reth1.40",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> show security zones\n" +
            "Security zone: TRUST  -> Interfaces: reth1.10, reth1.40   <-- MISASSIGNED TO TRUST!\n" +
            "Security zone: DMZ    -> Interfaces: reth1.41\n" +
            "Security zone: UNTRUST-> Interfaces: reth0.0\n\n" +
            "> show security nat destination summary\n" +
            "Rule: DNAT-WEB-40 | Match: 203.0.113.40/32:443 -> Pool: 172.16.40.20/32\n\n" +
            "> show security nat proxy-arp\n" +
            "Interface: reth0.0 -> (no entry for 203.0.113.40/32!)",
          analysis:
            "High-signal hit: Two exact provisioning errors revealed: (1) `reth1.40` was accidentally bound to security zone `TRUST` instead of `DMZ`, breaking both `from-zone UNTRUST to-zone DMZ` policy and DMZ routing expectations; (2) `proxy-arp` for VIP `203.0.113.40/32` was omitted on `reth0.0`, so the ISP router never learns an L2 MAC for `203.0.113.40`!"
        },
        {
          id: "jsrx-probe-flowd-trace",
          label: "Run scoped flowd packet trace (security flow traceoptions) for DMZ probe",
          command:
            "# Scoped packet-filter trace on 172.16.41.10 -> 172.16.40.20:\nshow log flow-trace | last 25\nshow security policies from-zone DMZ to-zone DMZ",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> show log flow-trace\n" +
            "flowd[1982]: flow_first_in_dst_nat: in <reth1.41>, out <reth1.40> (zone DMZ -> zone TRUST)\n" +
            "flowd[1982]: flow_first_policy_search: policy search from zone DMZ-> zone TRUST (0x0/0x0 -> 172.16.40.20:443)\n" +
            "flowd[1982]: packet dropped, policy deny: default-policy-logical-system-00\n\n" +
            "> show security policies from-zone DMZ to-zone DMZ\n" +
            "(empty — note: in Junos SRX, intra-zone DMZ-to-DMZ traffic also defaults to DENY without explicit policy!)",
          analysis:
            "High-signal hit: `flowd` trace confirms `172.16.41.10 -> 172.16.40.20` drops at `policy deny` because `reth1.40` landed in `TRUST` instead of `DMZ`, AND shows that even once moved to `DMZ`, Junos SRX blocks intra-zone `DMZ -> DMZ` flows unless an explicit `from-zone DMZ to-zone DMZ` security policy exists!"
        },
        {
          id: "jsrx-probe-failover-rg",
          label: "Initiate manual chassis cluster Redundancy Group 1 failover",
          command: "request chassis cluster failover redundancy-group 1 node 1",
          signal: "low",
          mttrDeltaMin: 12,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "RG1 failed over to node1; active sessions synced with brief blip.\n" +
            "External VIP 203.0.113.40 and DMZ probe 172.16.41.10 -> 172.16.40.20 still fail.",
          analysis:
            "Unhelpful probe (+12 min MTTR): SRX cluster nodes share synchronized configuration; failing over RG1 replicates the exact missing Proxy-ARP and wrong zone assignment onto `node1`."
        },
        {
          id: "jsrx-probe-disable-alg",
          label: "Disable Junos ALG (SIP/HTTP) and screen options on Untrust",
          command: "show security alg status\nshow security screen ids-option UNTRUST-SCREEN",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "No screen drops recorded for 203.0.113.40 (packets never arrive on reth0.0 due to missing ARP).",
          analysis:
            "Unhelpful probe (+9 min MTTR): Screen and ALG modules only inspect packets that reach the SRX ingress interface; missing Proxy-ARP on `reth0.0` prevents the ISP router from ever sending frames."
        }
      ],
      stage3Hypotheses: [
        {
          id: "jsrx-hyp-1",
          label: "Triple defect: `reth1.40` was placed in `TRUST` instead of `DMZ`, `proxy-arp` for `203.0.113.40/32` is missing on `reth0.0`, and intra-zone `DMZ -> DMZ` security policy is absent.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `show security zones` places `reth1.40` in `TRUST`, `show security nat proxy-arp` lacks `203.0.113.40/32`, and `flowd` + `show security policies` confirm policy deny on `DMZ -> DMZ`."
        },
        {
          id: "jsrx-hyp-2",
          label: "Destination NAT pool `172.16.40.20` requires Source NAT overload on `reth1.40` to function.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: the SRX is the default gateway (`172.16.40.1`) on `reth1.40`; external traffic never even reaches `reth0.0` because Proxy-ARP is absent."
        },
        {
          id: "jsrx-hyp-3",
          label: "SRX HA `reth1` child link lacp-passive configuration dropped VLAN 40 tagged frames.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `flowd` explicitly saw packets destined out `<reth1.40>` and dropped them in policy lookup (`policy deny`)."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "jsrx-act-safe",
            label: "Move `reth1.40` from `TRUST` to `DMZ`, add `proxy-arp` for `203.0.113.40/32` on `reth0.0`, and configure a strictly scoped `from-zone DMZ to-zone DMZ` policy permitting only monitoring (`172.16.41.10 -> 172.16.40.20` `junos-https`), then remove `flow-trace` debug.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: fixes L2 ARP response on Untrust, aligns `reth1.40` into `DMZ` for both external DNAT and internal checks, and honors least privilege inside `DMZ`."
          },
          {
            id: "jsrx-act-default-permit",
            label: "Set `security policies default-policy permit-all` globally so intra-zone and inter-zone drops cease.",
            isSafe: false,
            feedback:
              "Critical security violation: turns the SRX firewall into an open router permitting all zones (including `UNTRUST -> TRUST`) and still fails external reachability due to missing `proxy-arp`."
          },
          {
            id: "jsrx-act-static-arp-isp",
            label: "Leave `reth1.40` in `TRUST` and change the external rule to `from-zone UNTRUST to-zone TRUST permit any`.",
            isSafe: false,
            feedback:
              "Breaks DMZ zone isolation and leaves `proxy-arp` broken on `reth0.0`."
          }
        ],
        preconditions: [
          "Confirm `203.0.113.40/32` does not overlap with `reth0.0` interface IP (`203.0.113.2/29`) or another VIP before enabling `proxy-arp`.",
          "Inspect `show | compare` before commit to ensure existing `reth1.41` rules remain untouched.",
          "Confirm `security flow traceoptions` is deactivated after verification so disk/CPU overhead is cleared."
        ],
        riskWarning:
          "Never leave `security flow traceoptions` enabled permanently on a production SRX, and never fix intra-zone drops with `default-policy permit-all` or `from-zone DMZ to-zone DMZ permit any`.",
        fixCommands:
          "# Junos SRX CLI Remediation:\n" +
          "configure\n" +
          "delete security zones security-zone TRUST interfaces reth1.40\n" +
          "set security zones security-zone DMZ interfaces reth1.40 host-inbound-traffic system-services ping\n" +
          "set security nat proxy-arp interface reth0.0 address 203.0.113.40/32\n" +
          "set security policies from-zone DMZ to-zone DMZ policy ALLOW-JUMP-MON match source-address 172.16.41.10/32 destination-address 172.16.40.20/32 application junos-https\n" +
          "set security policies from-zone DMZ to-zone DMZ policy ALLOW-JUMP-MON then permit\n" +
          "delete security flow traceoptions\n" +
          "commit check\n" +
          "commit confirmed 5\n" +
          "# Validate connectivity, then confirm:\n" +
          "commit",
        rollbackCommands:
          "# Automatic rollback if 'commit' is not issued within 5 minutes, or explicit rollback:\n" +
          "configure\n" +
          "rollback 1\n" +
          "commit",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> show security nat proxy-arp\n" +
          "Interface: reth0.0\n" +
          "  203.0.113.40/32\n\n" +
          "> show security flow session destination-prefix 203.0.113.40\n" +
          "Session ID: 29411, Status: Normal, State: Valid\n" +
          "  In: 198.51.100.88/54120 --> 203.0.113.40/443;tcp, If: reth0.0\n" +
          "  Out: 172.16.40.20/443 --> 198.51.100.88/54120;tcp, If: reth1.40",
        preventionSummary:
          "Use automated Junos PyEZ / Ansible templates that pair every `security nat destination` VIP with a `proxy-arp` check, bind new DMZ interfaces explicitly to `DMZ`, and validate both inter-zone and intra-zone policy hits in lab CI."
      }
    },
    {
      id: "arista-mlag-peer-config-inconsistency",
      title: "Arista EOS MLAG Peer Config Inconsistency & Missing Peer-Link Trunk Group Blackhole",
      severity: "P1 - Critical",
      vendorDomain: "Arista EOS 4.31 MLAG",
      stage1: {
        ticketSummary:
          "After onboarding VLAN 240 (`Prod-K8s`) onto MLAG leaf pair `LEAF-01` and `LEAF-02`, newly provisioned dual-homed bare-metal nodes on `Port-Channel10` experience ~50% packet loss and sporadic ARP failures on VLAN 240, while VLAN 100 traffic on the exact same `Port-Channel10` passes cleanly. Single-homed management host on `LEAF-01` also drops connectivity to `Port-Channel10` whenever flows hash across `LEAF-02`.",
        reportedTopology:
          "Arista 7050SX3 MLAG Pair (`LEAF-01` + `LEAF-02`, Peer-Link `Port-Channel1000`, MLAG control `Vlan4094` `10.255.254.1/30 <-> .2/30`) -> Dual-homed server bond `Port-Channel10` (`Ethernet10` on `LEAF-01`, `Ethernet10` on `LEAF-02`).",
        initialConstraints:
          "Do not shut down `LEAF-01` or disrupt active VLAN 100 production workloads on `Port-Channel10`. Never leak `Vlan4094` onto server-facing ports."
      },
      stage2Probes: [
        {
          id: "amlag-probe-sanity",
          label: "Run show mlag, show mlag config-sanity & show mlag interfaces detail",
          command:
            "show mlag\nshow mlag config-sanity\nshow mlag interfaces mlag 10 detail",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "LEAF-01# show mlag\n" +
            "state               : Active (Peer-Link Up)\n" +
            "LEAF-01# show mlag config-sanity\n" +
            "Global configuration inconsistencies:\n" +
            "  vlan 240: Local (Present) vs Peer (MISSING)\n" +
            "MLAG interface configuration inconsistencies:\n" +
            "  mlag 10 (Port-Channel10): Trunk allowed VLANs Local (100,240) vs Peer (100)\n" +
            "  Port-Channel1000 (Peer-Link): Peer missing 'switchport trunk group MLAGPEER'!",
          analysis:
            "High-signal hit: `show mlag config-sanity` exposes exact dual-peer drift on `LEAF-02`: (1) `vlan 240` was never created or permitted on `LEAF-02` `Port-Channel10`, dropping 50% of server frames hashing to `LEAF-02`; (2) `LEAF-02` `Port-Channel1000` is missing `switchport trunk group MLAGPEER` (or pruned `240`/`4094`), corrupting Peer-Link transit!"
        },
        {
          id: "amlag-probe-trunk-peerlink",
          label: "Compare Peer-Link VLAN/trunk-group configuration on LEAF-01 vs LEAF-02",
          command:
            "# On LEAF-02:\nshow vlan 240,4094\nshow interfaces Port-Channel1000 trunk\nshow running-config interfaces Port-Channel1000 Port-Channel10",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "LEAF-02# show vlan 240,4094\n" +
            "VLAN 240 not found in current VLAN database\n" +
            "4094  MLAG_CTL  active  (trunk group MLAGPEER)\n\n" +
            "LEAF-02# show running-config interfaces Port-Channel1000\n" +
            "interface Port-Channel1000\n" +
            "   switchport mode trunk\n" +
            "   switchport trunk allowed vlan 100   <-- MISSING 'switchport trunk group MLAGPEER' & VLAN 240 PRUNED!",
          analysis:
            "High-signal hit: On `LEAF-02`, someone replaced `switchport trunk group MLAGPEER` on `Port-Channel1000` with `switchport trunk allowed vlan 100`. That blocks both `Vlan240` and `Vlan4094` across the Peer-Link, blackholing east-west transit and destabilizing MLAG control!"
        },
        {
          id: "amlag-probe-lacp-rate",
          label: "Change LACP rate from normal (30s) to fast (1s) on Port-Channel10",
          command: "interface Ethernet10\n lacp rate fast",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "LACP rate changed; VLAN 240 50% packet loss and single-homed peer transit drops persist identically.",
          analysis:
            "Unhelpful probe (+8 min MTTR): LACP timers detect physical/PDU link loss faster, but `Ethernet10` on `LEAF-02` is physically UP and bundled—it drops VLAN 240 strictly due to missing VLAN/trunk membership and Peer-Link pruning."
        },
        {
          id: "amlag-probe-stp-root",
          label: "Force STP priority 0 on LEAF-01 for VLAN 240",
          command: "spanning-tree vlan-id 240 priority 0",
          signal: "low",
          mttrDeltaMin: 10,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "STP priority updated on LEAF-01; LEAF-02 still has no VLAN 240 in its database and Port-Channel1000 drops VLAN 240.",
          analysis:
            "Unhelpful probe (+10 min MTTR): Tuning STP priority on `LEAF-01` cannot create missing VLAN 240 on `LEAF-02` or fix the Peer-Link trunk group configuration."
        }
      ],
      stage3Hypotheses: [
        {
          id: "amlag-hyp-1",
          label: "`LEAF-02` lacks `vlan 240` + `Port-Channel10` VLAN 240 trunk permission AND `Port-Channel1000` (Peer-Link) on `LEAF-02` pruned VLAN 240/4094 by replacing `switchport trunk group MLAGPEER` with `allowed vlan 100`.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `show mlag config-sanity` explicitly flags `vlan 240` missing on Peer, `Port-Channel10` trunk mismatch, and `Port-Channel1000` missing `trunk group MLAGPEER`."
        },
        {
          id: "amlag-hyp-2",
          label: "Server NIC bonding on `Port-Channel10` uses active-backup instead of 802.3ad LACP.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: VLAN 100 passes 100% cleanly across both `LEAF-01` and `LEAF-02` on the same `Port-Channel10` bundle."
        },
        {
          id: "amlag-hyp-3",
          label: "MLAG `reload-delay` timer expired prematurely on `LEAF-01`.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `LEAF-01` reports `Active` with zero switch reload event; the fault is isolated to Peer VLAN/trunk drift on `LEAF-02`."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "amlag-act-safe",
            label: "Create `vlan 240` on `LEAF-02`, add `240` to `Port-Channel10` (`switchport trunk allowed vlan add 240`), remove restrictive `allowed vlan 100` on Peer-Link `Port-Channel1000` and restore `switchport trunk group MLAGPEER` (`vlan 4094 trunk group MLAGPEER`), then verify `show mlag config-sanity` clears completely.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: aligns both MLAG peers identically, ensures `Vlan4094` stays isolated strictly to the Peer-Link via `MLAGPEER`, and passes all production VLANs across `Port-Channel1000`."
          },
          {
            id: "amlag-act-shut-leaf2",
            label: "Admin-shut `Port-Channel10` on `LEAF-02` permanently so 100% of traffic uses `LEAF-01`.",
            isSafe: false,
            feedback:
              "Degrades redundancy & fails constraint: eliminates dual-switch uplink protection on `Port-Channel10` and leaves Peer-Link `Vlan4094` broken."
          },
          {
            id: "amlag-act-allow4094-server",
            label: "Remove `trunk group MLAGPEER` from `vlan 4094` and allow `1-4094` on all server trunks including `Port-Channel10`.",
            isSafe: false,
            feedback:
              "Dangerous anti-pattern: leaks MLAG Peer-Link control traffic (`Vlan4094`) out server-facing trunks and exposes unapproved VLANs."
          }
        ],
        preconditions: [
          "Save running config snapshots (`copy running-config flash:pre-mlag-fix.cfg`) on both `LEAF-01` and `LEAF-02`.",
          "Verify `vlan 4094` on `LEAF-01` and `LEAF-02` both carry `trunk group MLAGPEER` and identical `no spanning-tree vlan-id 4094`.",
          "Use EOS `configure session` (`commit timer`) on `LEAF-02` so changes apply atomically."
        ],
        riskWarning:
          "Never apply `switchport trunk allowed vlan` restrictions on an Arista MLAG Peer-Link (`Port-Channel1000`) that omit production VLANs or `Vlan4094`; use `switchport trunk group MLAGPEER` so `Vlan4094` stays restricted to the Peer-Link while every non-grouped production VLAN traverses it safely.",
        fixCommands:
          "! Arista EOS CLI Remediation on LEAF-02 (via atomic configure session):\n" +
          "configure session MLAG_FIX\n" +
          "vlan 240\n" +
          "   name Prod-K8s\n" +
          "vlan 4094\n" +
          "   trunk group MLAGPEER\n" +
          "   no spanning-tree\n" +
          "interface Port-Channel1000\n" +
          "   no switchport trunk allowed vlan\n" +
          "   switchport mode trunk\n" +
          "   switchport trunk group MLAGPEER\n" +
          "interface Port-Channel10\n" +
          "   switchport trunk allowed vlan add 240\n" +
          "show session-config diffs\n" +
          "commit",
        rollbackCommands:
          "! Deterministic rollback on LEAF-02 if unexpected behavior occurs:\n" +
          "configure replace flash:pre-mlag-fix.cfg",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "LEAF-01# show mlag config-sanity\n" +
          "No global configuration inconsistencies found.\n" +
          "No MLAG interface configuration inconsistencies found.\n\n" +
          "LEAF-02# show mlag\n" +
          "state: Active | negotiation status: Connected | peer-link status: Up",
        preventionSummary:
          "Manage Arista MLAG pairs through Arista AVD / Ansible declarative templates enforcing identical VLANs across peers, and integrate `show mlag config-sanity` JSON eAPI checks into post-change CI gates."
      }
    },
    {
      id: "arista-evpn-rt-vni-mismatch",
      title: "Arista EOS EVPN Type-2/Type-5 Route-Target & L3VNI Mismatch Blackhole",
      severity: "P1 - Critical",
      vendorDomain: "Arista EOS 4.31 BGP EVPN-VXLAN",
      stage1: {
        ticketSummary:
          "After onboarding new leaf switch `LEAF-03` for tenant `VRF_FINANCE` (VLAN 320, `10.31.20.0/24`), workloads on `LEAF-03` cannot communicate with existing `VRF_FINANCE` servers on `LEAF-01` (`10.31.10.0/24`) or reach external WAN prefixes (`10.99.0.0/16`) via `BORDER-01`, despite BGP EVPN peerings showing `Established` across all spines.",
        reportedTopology:
          "Arista 7050X3 EVPN-VXLAN Symmetric IRB Fabric: `LEAF-01` (`Lo1 10.255.1.11`, VLAN 310), `LEAF-03` (`Lo1 10.255.1.13`, VLAN 320), `BORDER-01` (`Lo1 10.255.1.20`, external WAN `10.99.0.0/16`), Spine-RR (`AS 65001`). Standard `VRF_FINANCE` L3VNI is `50000` (`RT 65001:50000`).",
        initialConstraints:
          "Do not bounce Spine Route Reflector BGP EVPN sessions or disrupt healthy `LEAF-01 <-> BORDER-01` finance traffic."
      },
      stage2Probes: [
        {
          id: "aevpn-probe-bgp-rt",
          label: "Inspect BGP EVPN summary, Type-5/Type-2 routes & VRF Route-Targets on LEAF-03",
          command:
            "show bgp evpn summary\nshow ip route vrf VRF_FINANCE\nshow bgp evpn route-type ip-prefix 10.99.0.0/16 detail\nshow running-config section router bgp",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "LEAF-03# show bgp evpn summary\n" +
            "  10.255.0.1 (Spine-1)  Estab  PfxRcd: 142 (0 accepted into VRF_FINANCE!)\n\n" +
            "LEAF-03# show ip route vrf VRF_FINANCE\n" +
            "  C  10.31.20.0/24 is directly connected, Vlan320  (NO Type-2/Type-5 routes from LEAF-01 or BORDER-01!)\n\n" +
            "LEAF-03# show bgp evpn route-type ip-prefix 10.99.0.0/16 detail\n" +
            "  Extcommunity: Route Target:65001:50000, Encapsulation:VXLAN  (Not imported into VRF_FINANCE)\n\n" +
            "# LEAF-03 router bgp 65001 snippet:\n" +
            "  vrf VRF_FINANCE\n" +
            "     route-target import evpn 65001:50001\n" +
            "     route-target export evpn 65001:50001   <-- MISMATCHED RT (fabric uses 65001:50000)!",
          analysis:
            "High-signal hit: `LEAF-03` receives EVPN routes from Spine-1 (`PfxRcd: 142`), yet `VRF_FINANCE` rejects every Type-2 MAC-IP and Type-5 IP-Prefix because its `route-target import/export evpn` is `65001:50001` instead of the fabric standard `65001:50000`!"
        },
        {
          id: "aevpn-probe-vxlan-vni",
          label: "Check interface Vxlan1 L3VNI mapping & show vxlan config-sanity on LEAF-03",
          command:
            "show running-config interfaces Vxlan1\nshow vxlan vtep\nshow vxlan config-sanity",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "LEAF-03# show running-config interfaces Vxlan1\n" +
            "interface Vxlan1\n" +
            "   vxlan source-interface Loopback1\n" +
            "   vxlan vlan 320 vni 10320\n" +
            "   vxlan vrf VRF_FINANCE vni 50001   <-- MISMATCHED L3VNI (fabric uses 50000)!\n\n" +
            "LEAF-03# show vxlan vtep\n" +
            "  Remote VTEPs: (none for VRF_FINANCE; L3VNI 50001 matches no remote leaf)",
          analysis:
            "High-signal hit: Even if Route-Targets were corrected, `LEAF-03` maps `VRF_FINANCE` to L3VNI `50001` instead of `50000`. In Symmetric IRB, ingress and egress VTEPs must share the exact same L3VNI (`50000`) or encapsulated VXLAN packets drop on VNI lookup."
        },
        {
          id: "aevpn-probe-underlay-ping",
          label: "Ping remote VTEP Loopback1 IPs across the underlay",
          command: "ping 10.255.1.11 source Loopback1\nping 10.255.1.20 source Loopback1",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "5 packets transmitted, 5 received, 0% packet loss, rtt avg = 0.42 ms (both VTEPs reachable).",
          analysis:
            "Unhelpful probe (+9 min MTTR): Underlay VTEP reachability is healthy (`0% loss`); the blackhole is strictly an overlay EVPN Route-Target and VXLAN L3VNI control/data-plane mismatch."
        },
        {
          id: "aevpn-probe-clear-bgp-evpn",
          label: "Clear BGP EVPN neighbor sessions on LEAF-03",
          command: "clear bgp evpn *",
          signal: "low",
          mttrDeltaMin: 11,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "BGP EVPN sessions reset and returned to Established.\n" +
            "VRF_FINANCE routing table still contains zero remote Type-2/Type-5 routes.",
          analysis:
            "Unhelpful probe (+11 min MTTR): Re-establishing BGP sessions without fixing `route-target` `65001:50000` and `vxlan vrf VRF_FINANCE vni 50000` repeats the exact same import rejection."
        }
      ],
      stage3Hypotheses: [
        {
          id: "aevpn-hyp-1",
          label: "On `LEAF-03`, `VRF_FINANCE` uses mismatched EVPN Route-Targets (`65001:50001` vs `65001:50000`) and mismatched L3VNI (`50001` vs `50000`), preventing EVPN Type-2/Type-5 import and Symmetric IRB VXLAN decapsulation.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `show bgp evpn` shows remote routes tagged `RT 65001:50000` not imported while `LEAF-03` uses `65001:50001`, and `Vxlan1` maps `VRF_FINANCE` to `vni 50001` instead of `50000`."
        },
        {
          id: "aevpn-hyp-2",
          label: "Spine Route Reflector dropped EVPN extended communities (`send-community extended` missing).",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `show bgp evpn route-type ip-prefix 10.99.0.0/16 detail` explicitly displays `Extcommunity: Route Target:65001:50000` received on `LEAF-03`."
        },
        {
          id: "aevpn-hyp-3",
          label: "Anycast Virtual ARP (`ip virtual-router mac-address`) is missing on `LEAF-03`.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `LEAF-03` lacks remote Type-5 (`10.99.0.0/16`) and Type-2 routes in `show ip route vrf VRF_FINANCE`, which is purely an RT/L3VNI control-plane fault."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "aevpn-act-safe",
            label: "Update `LEAF-03` `router bgp 65001 -> vrf VRF_FINANCE` to `route-target import/export evpn 65001:50000` and update `interface Vxlan1` to `vxlan vrf VRF_FINANCE vni 50000`, removing the erroneous `50001` entries.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: aligns `LEAF-03` with fabric-wide `VRF_FINANCE` Route-Targets and Symmetric IRB L3VNI `50000`, importing all Type-2/Type-5 routes immediately without impacting `LEAF-01` or `BORDER-01`."
          },
          {
            id: "aevpn-act-change-leaf1",
            label: "Modify `LEAF-01` and `BORDER-01` L3VNI and Route-Targets to `50001` to match `LEAF-03`.",
            isSafe: false,
            feedback:
              "High outage risk: breaks all active production traffic across `LEAF-01` and `BORDER-01` instead of fixing the newly onboarded `LEAF-03`."
          },
          {
            id: "aevpn-act-import-any",
            label: "Configure `route-target import evpn *:*` on `VRF_FINANCE` without changing `Vxlan1` L3VNI.",
            isSafe: false,
            feedback:
              "Dangerous & broken: leaks routes from all other tenant VRFs into `VRF_FINANCE` and still fails data-plane decapsulation because `Vxlan1` uses L3VNI `50001`."
          }
        ],
        preconditions: [
          "Save running config backup on `LEAF-03` (`copy running-config flash:pre-evpn-rt-fix.cfg`).",
          "Confirm authoritative IPAM/fabric registry specifies `VRF_FINANCE`: L3VNI `50000`, RT `65001:50000`.",
          "Verify `router bgp` `retain route-target all` is enabled on Spine Route Reflectors (standard EVPN RR requirement) so routes refresh cleanly."
        ],
        riskWarning:
          "Changing `vxlan vrf <name> vni` briefly interrupts active flows on `LEAF-03` for `VRF_FINANCE` while VTEP hardware tables reprogram—since `LEAF-03` is newly onboarded and isolated, apply atomically inside `configure session`.",
        fixCommands:
          "! Arista EOS Remediation on LEAF-03:\n" +
          "configure session EVPN_VRF_FIX\n" +
          "interface Vxlan1\n" +
          "   no vxlan vrf VRF_FINANCE vni 50001\n" +
          "   vxlan vrf VRF_FINANCE vni 50000\n" +
          "router bgp 65001\n" +
          "   vrf VRF_FINANCE\n" +
          "      no route-target import evpn 65001:50001\n" +
          "      no route-target export evpn 65001:50001\n" +
          "      route-target import evpn 65001:50000\n" +
          "      route-target export evpn 65001:50000\n" +
          "show session-config diffs\n" +
          "commit",
        rollbackCommands:
          "! Deterministic rollback on LEAF-03:\n" +
          "configure replace flash:pre-evpn-rt-fix.cfg",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "LEAF-03# show ip route vrf VRF_FINANCE\n" +
          " B E  10.31.10.0/24 [200/0] via VTEP 10.255.1.11 VNI 50000 router-mac 00:1c:73:aa:01:11\n" +
          " B E  10.99.0.0/16  [200/0] via VTEP 10.255.1.20 VNI 50000 router-mac 00:1c:73:aa:01:20\n\n" +
          "LEAF-03# ping vrf VRF_FINANCE 10.31.10.50 source 10.31.20.1\n" +
          "5 packets transmitted, 5 received, 0% packet loss",
        preventionSummary:
          "Generate per-tenant VRF/VNI/RT manifests from a single NetBox/AVD source of truth and run automated `show bgp evpn` + `show vxlan config-sanity` post-provisioning assertions on every new leaf."
      }
    },
    {
      id: "arista-vxlan-mtu-blackhole",
      title: "Arista EOS VXLAN 50-Byte Encapsulation DF=1 Underlay MTU Blackhole",
      severity: "P1 - Critical",
      vendorDomain: "Arista EOS 4.31 VXLAN Underlay/Overlay",
      stage1: {
        ticketSummary:
          "After swapping a failed optics line-card/uplink on Spine-2 in an EVPN-VXLAN data center fabric, workloads on `LEAF-01` and `LEAF-02` communicate via SSH prompts and 56-byte ICMP pings normally, yet cross-leaf TLS 1.3 handshakes and SQL bulk transfers hang right after TCP `SYN-ACK`. Same-leaf VM-to-VM TLS succeeds immediately.",
        reportedTopology:
          "`VM-A` (`10.40.10.10`, `MTU 1500`) -> `LEAF-01` (`VTEP 10.255.1.11`) -> Spine-1 & Spine-2 (Underlay eBGP `Ethernet49/1`–`49/2`) -> `LEAF-02` (`VTEP 10.255.1.12`) -> `VM-B` (`10.40.20.20`, `MTU 1500`).",
        initialConstraints:
          "Do not force server hosts down to `MTU 1400` across hundreds of hypervisors if fabric underlay supports jumbo frames. Keep Spine-1 online while fixing Spine-2."
      },
      stage2Probes: [
        {
          id: "avxlan-probe-df-ping",
          label: "Run underlay DF=1 MTU sweep (1472 vs 1550 bytes) between VTEP Loopback1s",
          command:
            "ping 10.255.1.12 source Loopback1 size 1500 df-bit\nping 10.255.1.12 source Loopback1 size 1550 df-bit\nping 10.255.1.12 source Loopback1 size 9000 df-bit",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "LEAF-01# ping 10.255.1.12 source Loopback1 size 1500 df-bit -> 5/5 success (100%)\n" +
            "LEAF-01# ping 10.255.1.12 source Loopback1 size 1550 df-bit -> 2/5 success, 3/5 timed out (ECMP!)  <-- DROPPING ON ONE SPINE!\n" +
            "LEAF-01# ping 10.255.1.12 source Loopback1 size 9000 df-bit -> 2/5 success, 3/5 timed out",
          analysis:
            "High-signal hit: VXLAN adds 50 bytes (54B with 802.1Q) to a 1500B inner frame, producing 1550B outer IP packets (`DF=1` on EOS VTEP). `1500` succeeds 100%, whereas `1550 df-bit` drops on half the ECMP paths—pinpointing an underlay MTU `1500` bottleneck on one spine path!"
        },
        {
          id: "avxlan-probe-int-mtu",
          label: "Check underlay L3 interface MTU & drops on LEAF-01, Spine-1, and Spine-2",
          command:
            "# On Spine-2 & LEAF-02:\nshow interfaces Ethernet49/1 Ethernet49/2 | include line protocol|MTU|drops",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Spine-1# show interfaces Ethernet1/1 | include line protocol|MTU\n" +
            "  Ethernet1/1 is up, line protocol is up | IP MTU 9214 bytes\n\n" +
            "Spine-2# show interfaces Ethernet1/1 Ethernet1/2 | include line protocol|MTU\n" +
            "  Ethernet1/1 is up, line protocol is up | IP MTU 1500 bytes   <-- DEFAULT 1500 MTU ON REPLACED LINK!\n" +
            "  Ethernet1/2 is up, line protocol is up | IP MTU 1500 bytes",
          analysis:
            "High-signal hit: When Spine-2's interfaces were reprovisioned, `mtu 9214` was omitted, leaving IP MTU at default `1500` bytes! Every 1550B VXLAN-encapsulated packet (`DF=1`) hashed via Spine-2 is silently dropped."
        },
        {
          id: "avxlan-probe-evpn-mac",
          label: "Inspect BGP EVPN MAC/IP table and VXLAN address-table",
          command: "show bgp evpn route-type mac-ip\nshow vxlan address-table",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "VM-A and VM-B MAC/IP entries are properly learned and advertised via EVPN Type-2.\n" +
            "Small SSH/ICMP flows route cleanly over both Spine-1 and Spine-2.",
          analysis:
            "Unhelpful probe (+8 min MTTR): Control plane (`EVPN Type-2`) is completely healthy as shown by SSH and 56-byte pings working across nodes; checking MAC tables ignores the size-dependent data-plane MTU drop."
        },
        {
          id: "avxlan-probe-tcp-mss",
          label: "Check server firewalld/iptables and TLS cipher configs on VM-A",
          command: "# On VM-A:\nss -tin dst 10.40.20.20\niptables -S",
          signal: "low",
          mttrDeltaMin: 11,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "iptables permits all outbound HTTPS; socket stays in ESTAB with repeated tcp_retransmits on 1460B MSS segments.",
          analysis:
            "Unhelpful probe (+11 min MTTR): Same-leaf VM TLS already succeeded, eliminating host firewall or TLS config issues and pointing strictly to cross-leaf fabric encapsulation MTU."
        }
      ],
      stage3Hypotheses: [
        {
          id: "avxlan-hyp-1",
          label: "Spine-2 underlay L3 interfaces remain at default `MTU 1500`, silently blackholing `1550B` VXLAN-encapsulated (`50B` overhead, `DF=1`) cross-leaf packets on ECMP flows hashed through Spine-2.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `ping ... size 1550 df-bit` drops on half of ECMP paths and `show interfaces` on Spine-2 confirms `IP MTU 1500` instead of `9214`."
        },
        {
          id: "avxlan-hyp-2",
          label: "BGP ECMP `maximum-paths` is disabled on `LEAF-01`, causing asymmetric return paths.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: VXLAN is stateless UDP encapsulation over L3 underlay; asymmetry does not drop 1550B packets while passing 1500B packets."
        },
        {
          id: "avxlan-hyp-3",
          label: "VXLAN UDP port `4789` is blocked by an ACL on Spine-2.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: SSH and 56-byte ICMP flows work across the same VXLAN tunnel (`UDP 4789`); only packets exceeding 1500B outer size drop."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "avxlan-act-safe",
            label: "Gracefully drain/maintenance-mode Spine-2 BGP underlay (or update during window), configure `mtu 9214` across all Spine-2 fabric L3 ports (`Ethernet1/1-2`, etc.), verify `ping ... size 9000 df-bit` succeeds 100%, and restore Spine-2.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: aligns Spine-2 underlay MTU with Spine-1 (`9214`) cleanly so `1550B` VXLAN outer frames pass with zero fragmentation and zero VM guest MTU changes."
          },
          {
            id: "avxlan-act-clear-df",
            label: "Allow outer VXLAN IP fragmentation across the 1500B underlay links.",
            isSafe: false,
            feedback:
              "Severe performance anti-pattern: fragmenting/reassembling every 1550B VXLAN packet on leaf VTEP CPUs/ASICs cripples throughput and breaks ECMP hardware forwarding."
          },
          {
            id: "avxlan-act-vm-mtu-1400",
            label: "Keep Spine-2 at `MTU 1500` and manually lower every VM guest NIC across the data center to `MTU 1400`.",
            isSafe: false,
            feedback:
              "Violates constraint & operational debt: leaves heterogeneous underlay MTU across spines and requires touching hundreds of guest OSes."
          }
        ],
        preconditions: [
          "Save Spine-2 configuration (`copy running-config flash:pre-mtu-fix.cfg`).",
          "Confirm underlay routing protocol (if OSPF is used instead of eBGP, BOTH sides of each L3 link must match MTU or OSPF stalls in `EXSTART`; eBGP ignores interface MTU in adjacency formation).",
          "Gracefully shift traffic off Spine-2 using BGP `graceful-shutdown` / `maintenance` profile before toggling interface MTU."
        ],
        riskWarning:
          "Changing `mtu 9214` on an active interface briefly bounces or resets L3 MTU programming, and if OSPF is running in the underlay, mismatched MTUs across a link break OSPF adjacency (`EXSTART`). Drain Spine-2 first via BGP maintenance mode.",
        fixCommands:
          "! Arista EOS Remediation on Spine-2:\n" +
          "configure\n" +
          "router bgp 65000\n" +
          "   neighbor LEAF-UNDERLAY graceful-shutdown 60\n" +
          "interface Ethernet1/1-2\n" +
          "   mtu 9214\n" +
          "end\n" +
          "! Verify end-to-end underlay jumbo path from LEAF-01 -> LEAF-02:\n" +
          "ping 10.255.1.12 source Loopback1 size 9000 df-bit\n" +
          "! Restore Spine-2 out of graceful-shutdown:\n" +
          "configure\n" +
          "router bgp 65000\n" +
          "   no neighbor LEAF-UNDERLAY graceful-shutdown",
        rollbackCommands:
          "! Deterministic rollback on Spine-2:\n" +
          "configure replace flash:pre-mtu-fix.cfg",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "LEAF-01# ping 10.255.1.12 source Loopback1 size 1550 df-bit\n" +
          "5 packets transmitted, 5 received, 0% packet loss\n" +
          "LEAF-01# ping 10.255.1.12 source Loopback1 size 9000 df-bit\n" +
          "5 packets transmitted, 5 received, 0% packet loss",
        preventionSummary:
          "Enforce default `interface defaults ethernet mtu 9214` in EOS fabric templates and run automated VTEP-to-VTEP `df-bit` jumbo probes (`size 9000`) before returning any replaced spine switch or optic into ECMP service."
      }
    },
    {
      id: "extreme-spbm-isid-mapping-error",
      title: "Extreme Fabric Engine (VOSS) SPBM I-SID / C-VLAN / B-VLAN Mapping Blackhole",
      severity: "P1 - Critical",
      vendorDomain: "Extreme Fabric Engine (VOSS) 9.4 SPBM",
      stage1: {
        ticketSummary:
          "After onboarding new building switch `BEB-03` into the campus Extreme Fabric Engine SPBM network for L2VSN `Corp-CCTV`, cameras plugged into `BEB-03` VLAN 120 (`10.120.0.30/24`) fail to ARP for the central NVR (`10.120.0.10/24`) attached on `BEB-01` VLAN 120. IS-IS backbone adjacencies on `BEB-03` report `UP`, and Management VLAN 10 on `BEB-03` works normally.",
        reportedTopology:
          "SPBM Backbone (B-VLANs `4051` Primary / `4052` Secondary): `BEB-01` (`NVR`, `VLAN 120 -> I-SID 201200`), `BEB-02` (`VLAN 220 -> I-SID 201200`) <-> Core `BCB-01` <-> `BEB-03` (`CCTV Cameras`, `VLAN 120`).",
        initialConstraints:
          "Do not disrupt existing `BEB-01 <-> BEB-02` CCTV streams on `I-SID 201200` or Management `VLAN 10` (`I-SID 100010`) on `BEB-03`."
      },
      stage2Probes: [
        {
          id: "espbm-probe-isid-bvid",
          label: "Compare VLAN-to-I-SID bindings and SPBM B-VLAN configuration across BEB-01 and BEB-03",
          command:
            "# On BEB-01 & BEB-03:\nshow vlan i-sid\nshow isis spbm\nshow isis spbm b-vid",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "BEB-01# show vlan i-sid\n" +
            "  VLAN 120  -> I-SID 201200  (Even I-SID -> hashes to Secondary B-VID 4052)\n" +
            "BEB-03# show vlan i-sid\n" +
            "  VLAN 120  -> I-SID 201210  <-- TYPO IN I-SID (201210 != 201200)!\n\n" +
            "BEB-03# show isis spbm\n" +
            "  SPBM 1 | Primary B-VID: 4051 | Secondary B-VID: none!  <-- B-VID 4052 MISSING FROM BEB-03 SPBM & NNI!",
          analysis:
            "High-signal hit: Two exact SPBM fabric defects on `BEB-03`: (1) `VLAN 120` was bound to `I-SID 201210` instead of `201200` (so `BEB-03` never joins the `Corp-CCTV` L2VSN!); (2) `BEB-03` only configured Primary B-VLAN `4051`, missing Secondary B-VLAN `4052` (which carries even `I-SID 201200` across the fabric)!"
        },
        {
          id: "espbm-probe-fib",
          label: "Inspect SPBM multicast-fib and unicast-fib for I-SID 201200 & B-VLAN 4052",
          command:
            "show isis adjacencies\nshow isis spbm multicast-fib i-sid 201200\nshow isis spbm unicast-fib vlan 4052",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "BEB-03# show isis adjacencies -> UP to BCB-01 (Level 1, 10G NNI)\n" +
            "BCB-01# show isis spbm multicast-fib i-sid 201200\n" +
            "  I-SID 201200 (B-VID 4052): Branches -> BEB-01, BEB-02  (BEB-03 ABSENT!)\n\n" +
            "BEB-03# show isis spbm unicast-fib vlan 4052\n" +
            "  Error / Empty: B-VLAN 4052 does not exist in SPBM table on BEB-03!",
          analysis:
            "High-signal hit: Confirms why Management `VLAN 10` (`I-SID 100010` odd -> B-VLAN `4051`) worked over the healthy IS-IS NNI link while `I-SID 201200` (`B-VLAN 4052`) has zero multicast/unicast SPBM forwarding state toward `BEB-03`."
        },
        {
          id: "espbm-probe-stp-uni",
          label: "Check Spanning Tree / MSTP state on BEB-03 camera UNI ports",
          command: "show spanning-tree config\nshow vlan members 120",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "UNI port 1/5 is up, untagged member of VLAN 120; camera MAC is learned locally in VLAN 120 CAM table.",
          analysis:
            "Unhelpful probe (+8 min MTTR): In SPBM, customer UNI ports connect straight to local C-VLAN -> I-SID encapsulation; local VLAN 120 CAM learning works fine while the SPBM I-SID and B-VLAN 4052 backbone mapping is broken."
        },
        {
          id: "espbm-probe-clear-isis",
          label: "Bounce IS-IS NNI adjacency on BEB-03 uplink",
          command: "interface gigabitEthernet 1/49\n shutdown\n no shutdown",
          signal: "low",
          mttrDeltaMin: 12,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "NNI adjacency flapped, interrupting Management VLAN 10 temporarily; VLAN 120 cameras still fail ARP.",
          analysis:
            "Unhelpful probe (+12 min MTTR): IS-IS was already `UP` (proven by Management VLAN 10 working). Bouncing the NNI disrupts healthy traffic without creating B-VLAN `4052` or fixing `I-SID 201200`."
        }
      ],
      stage3Hypotheses: [
        {
          id: "espbm-hyp-1",
          label: "`BEB-03` bound `VLAN 120` to wrong `I-SID 201210` instead of `201200` AND omitted Secondary `B-VLAN 4052` from SPBM and NNI interfaces, isolating even-numbered `I-SID 201200`.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `show vlan i-sid` shows `201210` on `BEB-03` vs `201200` on `BEB-01`, and `show isis spbm` + `unicast-fib vlan 4052` prove `B-VLAN 4052` is missing on `BEB-03`."
        },
        {
          id: "espbm-hyp-2",
          label: "Local C-VLAN mismatch: `BEB-02` uses VLAN 220 while `BEB-01` and `BEB-03` use VLAN 120.",
          isCorrect: false,
          feedback:
            "Disproved by SPBM architecture & Stage 2: C-VLANs in SPBM are purely local edge attachments—`BEB-02` VLAN 220 works cleanly because it maps to the same `I-SID 201200`."
        },
        {
          id: "espbm-hyp-3",
          label: "Core `BCB-01` failed to learn camera customer MAC addresses in its CAM table.",
          isCorrect: false,
          feedback:
            "Disproved by SPBM architecture: Core BCB switches NEVER learn customer MACs (802.1ah MAC-in-MAC forwards strictly on outer `B-MAC` and `B-VLAN`!)."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "espbm-act-safe",
            label: "Create `B-VLAN 4052` (`spbm-bvlan`), bind `4052` into `isis spbm 1 b-vid 4051,4052 primary 4051` + NNI links, remove erroneous `i-sid 201210` from `VLAN 120`, and map `VLAN 120` to `i-sid 201200` on `BEB-03`.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: establishes the missing B-VLAN `4052` ECT forwarding tree on `BEB-03` and binds local `VLAN 120` to the true `Corp-CCTV` service `I-SID 201200` without disturbing `BEB-01` or `BEB-02`."
          },
          {
            id: "espbm-act-change-beb1",
            label: "Change `BEB-01` and `BEB-02` to `I-SID 201210` and force everything onto `B-VLAN 4051`.",
            isSafe: false,
            feedback:
              "High outage risk: interrupts active `BEB-01 <-> BEB-02` NVR streams and destroys odd/even ECT active-active load balancing across the SPBM core."
          },
          {
            id: "espbm-act-extend-cvlan",
            label: "Extend customer `VLAN 120` natively (disable SPBM on `1/49`) across the NNI trunk.",
            isSafe: false,
            feedback:
              "Breaks SPBM architecture: mixes STP/native VLAN tagging across SPBM NNI ports and cannot reach `BEB-02`'s local `VLAN 220`."
          }
        ],
        preconditions: [
          "Save running configuration on `BEB-03` (`save config file pre-spbm-fix.cfg`).",
          "Confirm `201210` is not used by any other tenant on `BEB-03` before unbinding it from `VLAN 120`.",
          "Verify core `BCB-01` NNI interface toward `BEB-03` already carries `B-VLAN 4051,4052` (`show vlan members 4052`)."
        ],
        riskWarning:
          "Ensure NNI interfaces (`1/49` etc.) do not drop IS-IS when adding `b-vid 4052`: configure `vlan create 4052 type spbm-bvlan`, assign `isis spbm 1 b-vid 4051,4052 primary 4051`, and verify both `4051` and `4052` appear in `show isis spbm`.",
        fixCommands:
          "# Extreme Fabric Engine (VOSS) CLI Remediation on BEB-03:\n" +
          "enable\n" +
          "configure terminal\n" +
          "vlan create 4052 type spbm-bvlan\n" +
          "router isis\n" +
          "  spbm 1 b-vid 4051,4052 primary 4051\n" +
          "exit\n" +
          "vlan i-sid 120 201200\n" +
          "save config",
        rollbackCommands:
          "# Deterministic rollback on BEB-03:\n" +
          "configure terminal\n" +
          "vlan i-sid 120 201210\n" +
          "router isis\n" +
          "  spbm 1 b-vid 4051 primary 4051\n" +
          "exit\n" +
          "no vlan 4052\n" +
          "save config",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "BEB-03# show isis spbm\n" +
          "  SPBM 1 | Primary B-VID: 4051 | Secondary B-VID: 4052\n\n" +
          "BEB-03# show vlan i-sid 120\n" +
          "  VLAN 120 -> I-SID 201200 (B-VID 4052)\n\n" +
          "BCB-01# show isis spbm multicast-fib i-sid 201200\n" +
          "  I-SID 201200 (B-VID 4052): Branches -> BEB-01, BEB-02, BEB-03",
        preventionSummary:
          "Standardize golden VOSS onboarding templates locking dual B-VLANs (`4051,4052`) on every SPBM node, and enforce a pre-production `show isis spbm multicast-fib i-sid` verification gate via ExtremeCloud IQ Site Engine."
      }
    },
    {
      id: "extreme-smlt-vist-connectivity-drop",
      title: "Extreme Fabric Engine SMLT / vIST Peer Down & Orphan LACP Blackhole",
      severity: "P1 - Critical",
      vendorDomain: "Extreme Fabric Engine (VOSS) 9.4 SMLT / vIST",
      stage1: {
        ticketSummary:
          "At Campus Core cluster `CORE-A` and `CORE-B` (Fabric Engine vIST/SMLT pair), dual-homed distribution switch `DIST-09` (`mlt 12` LACP) reports ~50% intermittent traffic drops to single-attached ERP server `10.50.12.90` plugged directly into `CORE-A`, alongside recurring LACP partner mismatch alerts on `DIST-09`.",
        reportedTopology:
          "`CORE-A` (`10.255.10.1`) & `CORE-B` (`10.255.10.2`) Fabric Engine VSP 7400 vIST/SMLT cluster (vIST `vlan 4000`, `i-sid 4000`) -> `DIST-09` (`LACP` `mlt 12` across `CORE-A 1/12` and `CORE-B 1/12`). Single-homed server `10.50.12.90` connects solely to `CORE-A 1/5`.",
        initialConstraints:
          "Do not shut down `CORE-A` (where single-homed server `10.50.12.90` resides) or reboot `DIST-09` during operations."
      },
      stage2Probes: [
        {
          id: "esmlt-probe-vist-smlt",
          label: "Inspect Virtual IST (vIST) peer state and SMLT MLT status on CORE-A & CORE-B",
          command:
            "# On CORE-A and CORE-B:\nshow virtual-ist\nshow virtual-ist stat\nshow smlt mlt",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "CORE-A# show virtual-ist\n" +
            "  Peer IP: 10.255.10.2 | VLAN: 4000 | I-SID: 4000 | Status: DOWN (Keepalive Timeout!)\n\n" +
            "CORE-A# show smlt mlt\n" +
            "  MLT 12: Admin Type: smlt | Current Type: smlt | SMLT ID: 12\n\n" +
            "CORE-B# show smlt mlt\n" +
            "  MLT 12: Admin Type: smlt | Current Type: norm (vIST down - peer uncoordinated!)",
          analysis:
            "High-signal hit: `vIST` between `CORE-A` and `CORE-B` is `DOWN`! Without `vIST` heartbeat/MAC sync, `CORE-B` reverted `MLT 12` to `norm` (non-SMLT) while keeping link `1/12` up with a conflicting standalone LACP System ID, and cannot forward packets across `I-SID 4000` to `CORE-A`'s orphan server `10.50.12.90`!"
        },
        {
          id: "esmlt-probe-vist-transport",
          label: "Trace vIST transport VLAN 4000 / I-SID 4000 & IP reachability between peers",
          command:
            "show vlan i-sid 4000\nshow ip interface vlan 4000\nping 10.255.10.2\nshow isis spbm multicast-fib i-sid 4000",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "CORE-A# ping 10.255.10.2 -> 100% packet loss!\n" +
            "CORE-B# show vlan i-sid 4000\n" +
            "  VLAN 4000 -> I-SID: none!  <-- ACCIDENTALLY REMOVED DURING VLAN CLEANUP!\n" +
            "# Note: CORE-A still has VLAN 4000 -> I-SID 4000, while CORE-B unmapped I-SID 4000!",
          analysis:
            "High-signal hit: Someone accidentally deleted `vlan i-sid 4000 4000` on `CORE-B` during VLAN cleanup! That severed the SPBM `vIST` L2VSN tunnel carrying `10.255.10.1 <-> 10.255.10.2` keepalives, MAC sync, and orphan traffic between `CORE-A` and `CORE-B`."
        },
        {
          id: "esmlt-probe-lacp-timers",
          label: "Toggle LACP timeout short/long on DIST-09 uplink",
          command: "# On DIST-09:\ninterface gigabitEthernet 1/1-1/2\n lacp timeout-time long",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "LACP timeout changed to long (90s); CORE-B still acts as an isolated peer and drops traffic to 10.50.12.90.",
          analysis:
            "Unhelpful probe (+9 min MTTR): Changing LACP timers on `DIST-09` does not restore `vIST` communication (`VLAN 4000 / I-SID 4000`) or reconcile `CORE-B` `MLT 12` SMLT state."
        },
        {
          id: "esmlt-probe-clear-arp-core",
          label: "Clear IP ARP and MAC table on CORE-A",
          command: "clear ip arp\nclear mac-address-table",
          signal: "low",
          mttrDeltaMin: 10,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "ARP/MAC entries refreshed locally on CORE-A; traffic entering CORE-B from DIST-09 still blackholes.",
          analysis:
            "Unhelpful probe (+10 min MTTR): `CORE-A` already knows `10.50.12.90` on `1/5`; the failure occurs because `CORE-B` lost `vIST` sync and `I-SID 4000` reachability to `CORE-A`."
        }
      ],
      stage3Hypotheses: [
        {
          id: "esmlt-hyp-1",
          label: "Deleting `vlan i-sid 4000 4000` on `CORE-B` severed the `vIST` SPBM tunnel (`10.255.10.1 <-> 10.255.10.2`), causing `vIST` to go `DOWN`, `MLT 12` to revert to uncoordinated `norm`, and orphan `10.50.12.90` frames on `CORE-B` to blackhole.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `show virtual-ist` shows `Status: DOWN`, `show smlt mlt` shows `CORE-B` dropped to `Current Type: norm`, and `show vlan i-sid 4000` confirms `I-SID 4000` was removed on `CORE-B`."
        },
        {
          id: "esmlt-hyp-2",
          label: "Single-homed server `10.50.12.90` suffered a NIC duplex mismatch on `CORE-A 1/5`.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: traffic hashing via `CORE-A` reaches `10.50.12.90` reliably; only `CORE-B`-bound paths drop."
        },
        {
          id: "esmlt-hyp-3",
          label: "IS-IS SPBM `B-VLAN 4051` failed between `CORE-A` and `CORE-B`.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `vIST` dropped specifically because `I-SID 4000` was unmapped from `VLAN 4000` on `CORE-B`, leaving `10.255.10.2` isolated."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "esmlt-act-safe",
            label: "Restore `vlan i-sid 4000 4000` on `CORE-B` (after momentarily admin-disabling `CORE-B` `MLT 12` port `1/12` if flapping so `CORE-A` handles traffic cleanly during resync), verify `show virtual-ist` `Status: UP` and `ping 10.255.10.1`, then confirm `show smlt mlt` `Current Type: smlt` on both peers before re-enabling `1/12`.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: keeps single-homed `10.50.12.90` on `CORE-A` uninterrupted, restores the SPBM `vIST` transport `I-SID 4000`, and cleanly brings `CORE-B` `MLT 12` back into coordinated SMLT operation."
          },
          {
            id: "esmlt-act-delete-vist",
            label: "Remove `virtual-ist` completely on both `CORE-A` and `CORE-B` and leave `MLT 12` running independently.",
            isSafe: false,
            feedback:
              "Severe outage: without `vIST`, `CORE-A` and `CORE-B` cannot share a virtual SMLT LACP System ID or sync MAC/ARP/IGMP state, breaking multi-chassis LAG."
          },
          {
            id: "esmlt-act-reboot-corea",
            label: "Reboot `CORE-A` to force `CORE-B` to become primary.",
            isSafe: false,
            feedback:
              "Violates constraint & drops `10.50.12.90`: server `10.50.12.90` is single-attached to `CORE-A`, so rebooting `CORE-A` creates a total server outage."
          }
        ],
        preconditions: [
          "Verify `CORE-A` `MLT 12` (`1/12`) is healthy and forwarding all `DIST-09` traffic before touching `CORE-B`.",
          "Confirm `vlan 4000` IP (`10.255.10.2/30`) and `virtual-ist peer-ip 10.255.10.1 vlan 4000` remain intact on `CORE-B`.",
          "Save configuration snapshot (`save config file pre-vist-fix.cfg`) on both peers."
        ],
        riskWarning:
          "Never delete or modify `VLAN 4000 / I-SID 4000` (the `vIST` transport service) on a live SMLT cluster; without `vIST`, single-attached orphan hosts on one peer become unreachable whenever traffic lands on the alternate peer.",
        fixCommands:
          "# Extreme Fabric Engine (VOSS) Remediation on CORE-B:\n" +
          "enable\n" +
          "configure terminal\n" +
          "# Briefly isolate CORE-B MLT 12 member during vIST resync so DIST-09 uses healthy CORE-A:\n" +
          "interface gigabitEthernet 1/12\n" +
          "  shutdown\n" +
          "exit\n" +
          "vlan i-sid 4000 4000\n" +
          "# Verify vIST comes UP and ping peer succeeds before re-enabling 1/12:\n" +
          "show virtual-ist\n" +
          "ping 10.255.10.1\n" +
          "interface gigabitEthernet 1/12\n" +
          "  no shutdown\n" +
          "exit\n" +
          "save config",
        rollbackCommands:
          "# Deterministic rollback if CORE-B exhibits SMLT instability (keep traffic pinned safely on CORE-A):\n" +
          "configure terminal\n" +
          "interface gigabitEthernet 1/12\n" +
          "  shutdown",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "CORE-B# show virtual-ist\n" +
          "  Peer IP: 10.255.10.1 | VLAN: 4000 | I-SID: 4000 | Status: UP\n\n" +
          "CORE-B# show smlt mlt\n" +
          "  MLT 12: Admin Type: smlt | Current Type: smlt | SMLT ID: 12\n\n" +
          "DIST-09# ping 10.50.12.90 -> 10/10 packets received (0% loss across both uplinks)",
        preventionSummary:
          "Protect dedicated `vIST` VLAN/I-SID infrastructure (`4000`) via RBAC/automation guardrails, alert immediately on `vIST Status Down` traps, and dual-home critical servers like `10.50.12.90` via SMLT instead of single-chassis attachments."
      }
    },
    {
      id: "k8s-service-no-usable-endpoints",
      title: "Kubernetes Service Connection Refused: Empty EndpointSlice (Selector, TargetPort & ReadinessProbe)",
      severity: "P1 - Critical",
      vendorDomain: "Kubernetes 1.30 Services & EndpointSlices",
      stage1: {
        ticketSummary:
          "Following a production rollout of `billing-api` v2.4 in namespace `prod-billing`, frontend pods calling `http://billing-svc.prod-billing.svc.cluster.local:8080/v1/charge` receive immediate `Connection refused` errors. A junior engineer reports `kubectl get pods` shows all 3 `billing-api` replicas in `Running` status with 0 restarts.",
        reportedTopology:
          "`frontend-web` (`ns: prod-web`) -> CoreDNS (`billing-svc.prod-billing.svc.cluster.local` -> ClusterIP `10.96.88.24:8080`) -> `billing-svc` Service -> `billing-api` Deployment (3 Pods in `ns: prod-billing`).",
        initialConstraints:
          "Do not delete `readinessProbe` checks from production pods (would route live traffic to uninitialized containers) or restart the CNI DaemonSet."
      },
      stage2Probes: [
        {
          id: "ksvc-probe-ep-pods",
          label: "Inspect Service EndpointSlices, Pod readiness (READY column) & labels",
          command:
            "kubectl -n prod-billing get svc,endpointslices,pods --show-labels",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "NAME                  TYPE        CLUSTER-IP     PORT(S)    SELECTOR\n" +
            "service/billing-svc   ClusterIP   10.96.88.24    8080/TCP   app=billing,track=v2\n\n" +
            "NAME                                      ADDRESSTYPE   PORTS    ENDPOINTS\n" +
            "endpointslices/billing-svc-7x92k          IPv4          <unset>  <none>   <-- EMPTY ENDPOINTSLICE!\n\n" +
            "NAME                          READY   STATUS    RESTARTS   LABELS\n" +
            "billing-api-6d9f4b7b8-4k2p9   0/1     Running   0          app=billing-api,release=v2\n" +
            "billing-api-6d9f4b7b8-8m1n3   0/1     Running   0          app=billing-api,release=v2\n" +
            "billing-api-6d9f4b7b8-9z5q1   0/1     Running   0          app=billing-api,release=v2",
          analysis:
            "High-signal hit: Two distinct faults revealed immediately! (1) `billing-svc` selector (`app=billing,track=v2`) matches ZERO pods (`app=billing-api,release=v2`), leaving `EndpointSlice` completely empty (`Connection refused` from kube-proxy/Cilium REJECT); (2) all 3 pods are `Running` yet `READY 0/1`!"
        },
        {
          id: "ksvc-probe-describe",
          label: "Describe Service ports and Pod Events (ReadinessProbe & containerPort)",
          command:
            "kubectl -n prod-billing describe svc billing-svc\nkubectl -n prod-billing describe pod billing-api-6d9f4b7b8-4k2p9 | tail -n 25",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Service billing-svc:\n" +
            "  Port: http  8080/TCP | TargetPort: 80/TCP   <-- TARGETPORT 80 MISMATCHES APP PORT 8080!\n\n" +
            "Pod billing-api-6d9f4b7b8-4k2p9:\n" +
            "  Port: 8080/TCP (http-api)\n" +
            "  Readiness: http-get http://:8081/readyz delay=5s period=5s  <-- PROBING PORT 8081 INSTEAD OF 8080/healthz!\n" +
            "  Events:\n" +
            "    Warning  Unhealthy  2m (x24)  kubelet  Readiness probe failed: Get \"http://10.244.3.18:8081/readyz\": dial tcp 10.244.3.18:8081: connect: connection refused",
          analysis:
            "High-signal hit: Even after fixing the label selector, `billing-svc` points `targetPort: 80` (wrong—app listens on `8080`), AND the Deployment's `readinessProbe` queries `:8081/readyz` instead of `:8080/healthz`, keeping every pod `Ready: False` (`0/1`) so EndpointSlice excludes them!"
        },
        {
          id: "ksvc-probe-coredns-logs",
          label: "Inspect CoreDNS logs for billing-svc resolution failures",
          command: "kubectl -n kube-system logs deploy/coredns --tail=40",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "CoreDNS resolves billing-svc.prod-billing.svc.cluster.local -> 10.96.88.24 cleanly (NOERROR).",
          analysis:
            "Unhelpful probe (+8 min MTTR): `Connection refused` means DNS succeeded and TCP SYN reached the node's Service datapath (`10.96.88.24:8080`), which actively rejected it due to 0 ready endpoints."
        },
        {
          id: "ksvc-probe-restart-deploy",
          label: "Execute kubectl rollout restart deployment/billing-api",
          command: "kubectl -n prod-billing rollout restart deployment/billing-api",
          signal: "low",
          mttrDeltaMin: 10,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "New ReplicaSet created; new pods still carry app=billing-api,release=v2 and fail readinessProbe on :8081/readyz (READY 0/1).",
          analysis:
            "Unhelpful probe (+10 min MTTR): Restarting pods recreates the exact same Pod template labels and broken `readinessProbe` while `Service` selector and `targetPort` remain misaligned."
        }
      ],
      stage3Hypotheses: [
        {
          id: "ksvc-hyp-1",
          label: "Empty `EndpointSlice` caused by three deployment mismatches: `Service` `spec.selector` (`app=billing,track=v2`) mismatches pod labels (`app=billing-api,release=v2`), `targetPort: 80` mismatches app port `8080`, and pods remain `READY 0/1` because `readinessProbe` probes `:8081/readyz`.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `get endpointslices` shows `<none>`, `get pods --show-labels` reveals label mismatch + `READY 0/1`, and `describe svc/pod` exposes `targetPort: 80` and failing `:8081/readyz` probe events."
        },
        {
          id: "ksvc-hyp-2",
          label: "`kube-proxy` or Cilium `kube-proxy-replacement` crashed on the worker nodes.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: Kubernetes control-plane `EndpointSlice` itself has `<none>` ready endpoints—no Service dataplane can forward traffic with zero endpoints."
        },
        {
          id: "ksvc-hyp-3",
          label: "A `NetworkPolicy` in `prod-billing` is blocking `frontend-web` on port 8080.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `EndpointSlice` is empty (`0` ready pods) and `readinessProbe` fails locally on kubelet (`connection refused` on `:8081`), independent of cross-namespace NetworkPolicy."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "ksvc-act-safe",
            label: "Update `Service/billing-svc` `spec.selector` (`app: billing-api`, `release: v2`) and `targetPort: 8080` (named `http-api`), AND fix `Deployment/billing-api` `readinessProbe` to `httpGet: path: /healthz port: 8080`, verifying `READY 1/1` and populated `EndpointSlice`.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: restores matching selectors, port mapping, and genuine health-gated readiness without exposing unready pods."
          },
          {
            id: "ksvc-act-delete-probe",
            label: "Delete `readinessProbe` from `Deployment/billing-api` and hardcode a manual `EndpointSlice` pointing to Pod IPs.",
            isSafe: false,
            feedback:
              "Violates constraint & fragile: removing `readinessProbe` causes Kubernetes to send live requests to booting containers, and manual EndpointSlices break on every pod reschedule (`targetPort: 80` still fails)."
          },
          {
            id: "ksvc-act-nodeport",
            label: "Change `billing-svc` type from `ClusterIP` to `NodePort`.",
            isSafe: false,
            feedback:
              "Ineffective: `NodePort` still depends on `EndpointSlice` selectors, `targetPort`, and `Ready` pods."
          }
        ],
        preconditions: [
          "Export current manifests (`kubectl -n prod-billing get svc billing-svc -o yaml > svc-bak.yaml` and `get deploy billing-api -o yaml > deploy-bak.yaml`).",
          "Confirm with application logs/Dockerfile (`kubectl -n prod-billing logs deploy/billing-api`) that the container truly binds `:8080` and serves `/healthz` returning HTTP 200.",
          "Apply via GitOps/Helm repository so ArgoCD/Flux does not overwrite manual patches."
        ],
        riskWarning:
          "Never remove `readinessProbe` or set `publishNotReadyAddresses: true` on production API Services to bypass a `0/1` pod state; always fix the probe endpoint/port so traffic never hits uninitialized pods during rollouts.",
        fixCommands:
          "# Kubernetes Remediation (apply via GitOps/Helm in production):\n" +
          "kubectl -n prod-billing patch svc billing-svc --type='merge' -p '\n" +
          "{\n" +
          "  \"spec\": {\n" +
          "    \"selector\": {\"app\": \"billing-api\", \"release\": \"v2\"},\n" +
          "    \"ports\": [{\"name\": \"http\", \"port\": 8080, \"targetPort\": 8080, \"protocol\": \"TCP\"}]\n" +
          "  }\n" +
          "}'\n\n" +
          "kubectl -n prod-billing patch deploy billing-api --type='json' -p='[\n" +
          "  {\"op\": \"replace\", \"path\": \"/spec/template/spec/containers/0/readinessProbe/httpGet/path\", \"value\": \"/healthz\"},\n" +
          "  {\"op\": \"replace\", \"path\": \"/spec/template/spec/containers/0/readinessProbe/httpGet/port\", \"value\": 8080}\n" +
          "]'\n" +
          "kubectl -n prod-billing rollout status deploy/billing-api",
        rollbackCommands:
          "# Deterministic rollback to prior Service & Deployment revision:\n" +
          "kubectl apply -f svc-bak.yaml\n" +
          "kubectl -n prod-billing rollout undo deploy/billing-api",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> kubectl -n prod-billing get pods,endpointslices -l kubernetes.io/service-name=billing-svc\n" +
          "NAME                                READY   STATUS    RESTARTS\n" +
          "pod/billing-api-7b4d2c6f9-x2j8p     1/1     Running   0\n" +
          "pod/billing-api-7b4d2c6f9-m9q4t     1/1     Running   0\n" +
          "pod/billing-api-7b4d2c6f9-w5r1n     1/1     Running   0\n\n" +
          "endpointslices/billing-svc-7x92k   IPv4   8080   10.244.1.14,10.244.2.31,10.244.3.22",
        preventionSummary:
          "Enforce Helm/Kustomize schema tests (kubeconform + Kyverno) asserting that `Service.spec.selector` matches `Deployment.spec.template.metadata.labels`, `targetPort` matches `containerPort`, and `readinessProbe` port matches a declared container port."
      }
    },
    {
      id: "k8s-coredns-loop-ndots-failure",
      title: "Kubernetes CoreDNS Loop CrashLoopBackOff & ndots:5 DNS Timeout / Conntrack Race",
      severity: "P1 - Critical",
      vendorDomain: "Kubernetes 1.30 CoreDNS & Linux DNS",
      stage1: {
        ticketSummary:
          "Following a rolling OS patch on worker nodes (`node-03`, `node-04`) plus a traffic spike on microservice `checkout-api` calling `payments.partner.example.test`, cluster DNS reliability collapsed: `kube-dns` replicas restarted repeatedly, surviving replicas emit sporadic `SERVFAIL`, and external HTTPS requests suffer 5-second stalls.",
        reportedTopology:
          "Application Pods (`ndots:5` default `/etc/resolv.conf` search domains) -> ClusterIP `10.96.0.10:53` -> CoreDNS Deployment (`kube-system`, `forward . /etc/resolv.conf`) -> Worker Node OS (`systemd-resolved` stub `127.0.0.53` in `/etc/resolv.conf`) -> Corporate DNS (`10.250.53.10`).",
        initialConstraints:
          "Do not delete the `loop` plugin from the CoreDNS Corefile (which creates infinite packet loops that crash node networking) or disable cluster internal `.svc.cluster.local` DNS resolution."
      },
      stage2Probes: [
        {
          id: "kcoredns-probe-logs",
          label: "Inspect CoreDNS pod status and previous container crash logs",
          command:
            "kubectl -n kube-system get pods -l k8s-app=kube-dns -o wide\nkubectl -n kube-system logs -l k8s-app=kube-dns --previous --tail=25",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "coredns-7c65d6cfc9-k4n2x   0/1   CrashLoopBackOff   9 (32s ago)   node-03\n" +
            "coredns-7c65d6cfc9-p9m1w   0/1   CrashLoopBackOff   8 (48s ago)   node-04\n" +
            "coredns-7c65d6cfc9-r2v8z   1/1   Running            0             node-01\n\n" +
            "Logs (previous coredns-7c65d6cfc9-k4n2x):\n" +
            "[INFO] plugin/ready: Still waiting on: \"kubernetes\"\n" +
            "[FATAL] plugin/loop: Loop (127.0.0.1:49812 -> :53) detected for zone \".\", see https://coredns.io/plugins/loop#troubleshooting. Halting.",
          analysis:
            "High-signal hit: CoreDNS pods scheduled on patched `node-03` and `node-04` immediately halt (`CrashLoopBackOff`) due to `plugin/loop: Loop (127.0.0.1 -> :53) detected`! Only the single replica on unpatched `node-01` survives—absorbing 100% of cluster DNS traffic."
        },
        {
          id: "kcoredns-probe-cm-ndots",
          label: "Inspect CoreDNS Corefile, node /etc/resolv.conf, pod ndots & conntrack stats",
          command:
            "kubectl -n kube-system get cm coredns -o yaml\nkubectl -n prod-app exec deploy/checkout-api -- cat /etc/resolv.conf\n# On node-01:\nconntrack -S | head -n 4",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Corefile:\n" +
            "  .:53 { errors; health; ready; kubernetes cluster.local ...; forward . /etc/resolv.conf; cache 30; loop; }\n" +
            "# On node-03 /etc/resolv.conf:\n" +
            "  nameserver 127.0.0.53   <-- systemd-resolved loopback stub forwarded back to CoreDNS itself inside pod netns!\n\n" +
            "# Inside checkout-api pod /etc/resolv.conf:\n" +
            "  search prod-app.svc.cluster.local svc.cluster.local cluster.local corp.internal\n" +
            "  options ndots:5\n" +
            "# Each external lookup for 'payments.partner.example.test' (3 dots < 5) triggers 8-10 sequential A+AAAA search queries!\n" +
            "conntrack -S (node-01): insert_failed=1842  drop=1842  <-- UDP source-port collision / 5s DNS timeout!",
          analysis:
            "High-signal hit: Dual failure confirmed! (1) CoreDNS's `forward . /etc/resolv.conf` reads node `127.0.0.53` on patched nodes (`127.0.0.x` inside the CoreDNS pod netns loops right back onto CoreDNS port 53!); (2) `ndots:5` multiplies every external 3-dot FQDN lookup by 8–10x queries (`A+AAAA` across 4 search suffixes), overloading the sole survivor pod and triggering 5s Linux `nf_conntrack` UDP `insert_failed` drops!"
        },
        {
          id: "kcoredns-probe-scale-up",
          label: "Scale CoreDNS deployment from 3 to 10 replicas immediately",
          command: "kubectl -n kube-system scale deploy/coredns --replicas=10",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Pods scheduled onto node-03 and node-04 all enter CrashLoopBackOff with plugin/loop detected.",
          analysis:
            "Unhelpful probe (+9 min MTTR): Scaling CoreDNS without fixing `forward . /etc/resolv.conf` spawns more crashing pods on patched nodes while leaving `ndots:5` query amplification intact."
        },
        {
          id: "kcoredns-probe-mtu-check",
          label: "Check worker node VXLAN/eth0 interface MTU values",
          command: "ip link show dev eth0",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "eth0 MTU 1500, zero TX/RX drops; DNS requests are tiny (<100 bytes).",
          analysis:
            "Unhelpful probe (+8 min MTTR): 5-second timeouts come from `conntrack` UDP race drops and 2/3 CoreDNS replicas crashing on `loop`, not from packet MTU fragmentation."
        }
      ],
      stage3Hypotheses: [
        {
          id: "kcoredns-hyp-1",
          label: "Patched worker nodes expose `127.0.0.53` in `/etc/resolv.conf` causing `forward . /etc/resolv.conf` to trigger CoreDNS `loop` `CrashLoopBackOff`, while `ndots:5` multiplies external DNS queries and provokes 5-second Linux `conntrack` UDP drops.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `CrashLoopBackOff` logs show `Loop (127.0.0.1 -> :53)`, patched node `/etc/resolv.conf` uses `127.0.0.53`, and `ndots:5` + `conntrack -S` confirm query amplification and `insert_failed=1842`."
        },
        {
          id: "kcoredns-hyp-2",
          label: "Corporate upstream DNS server `10.250.53.10` blocked all queries from Kubernetes nodes.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: CoreDNS pods on `node-03/04` never even send packets to `10.250.53.10`—they halt locally on `127.0.0.53` loop detection."
        },
        {
          id: "kcoredns-hyp-3",
          label: "CoreDNS `kubernetes` API watch RBAC permission expired, breaking `.svc.cluster.local`.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: internal lookups still succeed on `node-01`'s surviving pod, and crash logs explicitly point to `plugin/loop` on zone `.`."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "kcoredns-act-safe",
            label: "Point CoreDNS `forward .` explicitly to corporate upstream resolvers (`10.250.53.10 10.250.53.11`) (and configure kubelet `--resolv-conf=/run/systemd/resolve/resolv.conf`), roll `deploy/coredns`, and tune `checkout-api` `dnsConfig: ndots:2` + `single-request-reopen` (and deploy NodeLocal DNSCache).",
            isSafe: true,
            feedback:
              "Correct deterministic fix: eliminates loopback stub forwarding permanently, preserves the safety `loop` plugin, cuts external query volume by ~80%, and eliminates `A/AAAA` conntrack UDP races."
          },
          {
            id: "kcoredns-act-remove-loop",
            label: "Delete the `loop` plugin line from CoreDNS ConfigMap while keeping `forward . /etc/resolv.conf`.",
            isSafe: false,
            feedback:
              "Violates constraint & catastrophic: CoreDNS continues forwarding to `127.0.0.53` inside its pod netns in an infinite packet loop until node CPU/memory collapses."
          },
          {
            id: "kcoredns-act-hostnetwork",
            label: "Move `checkout-api` pods to `hostNetwork: true` and hardcode `/etc/hosts`.",
            isSafe: false,
            feedback:
              "Breaks pod network isolation, bypasses NetworkPolicies/Service routing, and creates unmanageable static host entries."
          }
        ],
        preconditions: [
          "Backup `cm/coredns` (`kubectl -n kube-system get cm coredns -o yaml > coredns-cm-bak.yaml`).",
          "Verify corporate upstream DNS servers (`10.250.53.10`, `10.250.53.11`) are reachable from all worker node subnets via UDP/TCP 53.",
          "Confirm whether pods rely on single-label internal hostnames before lowering `ndots` from `5` to `2` (short service names like `db` within the same namespace still need `svc.cluster.local` or `billing.prod-billing` with >=2 dots)."
        ],
        riskWarning:
          "Never remove `loop` from CoreDNS Corefile. Also note that setting `ndots: 2` on pods means single-label Service calls (`http://redis:6379`) still search `.svc.cluster.local`, whereas 2+ dot external FQDNs (`payments.partner.example.test`) skip search-domain storms and resolve directly.",
        fixCommands:
          "# Step 1: Patch CoreDNS Corefile to forward to explicit upstream DNS (preserving loop plugin!):\n" +
          "kubectl -n kube-system get cm coredns -o yaml | sed 's|forward . /etc/resolv.conf|forward . 10.250.53.10 10.250.53.11|' | kubectl apply -f -\n" +
          "kubectl -n kube-system rollout restart deploy/coredns\n\n" +
          "# Step 2: Update kubelet on nodes (systemd drop-in / kubelet config) for systemd-resolved:\n" +
          "# --resolv-conf=/run/systemd/resolve/resolv.conf\n\n" +
          "# Step 3: Tune checkout-api Deployment dnsConfig to slash ndots amplification & conntrack races:\n" +
          "kubectl -n prod-app patch deploy checkout-api --type='merge' -p '\n" +
          "{\n" +
          "  \"spec\": {\"template\": {\"spec\": {\"dnsConfig\": {\"options\": [\n" +
          "    {\"name\": \"ndots\", \"value\": \"2\"},\n" +
          "    {\"name\": \"single-request-reopen\"},\n" +
          "    {\"name\": \"attempts\", \"value\": \"3\"}\n" +
          "  ]}}}}\n" +
          "}'",
        rollbackCommands:
          "# Deterministic rollback to prior CoreDNS ConfigMap & Deployment revision:\n" +
          "kubectl apply -f coredns-cm-bak.yaml\n" +
          "kubectl -n kube-system rollout restart deploy/coredns\n" +
          "kubectl -n prod-app rollout undo deploy/checkout-api",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> kubectl -n kube-system get pods -l k8s-app=kube-dns\n" +
          "coredns-84b7f5d9c-k4n2x   1/1   Running   0\n" +
          "coredns-84b7f5d9c-p9m1w   1/1   Running   0\n" +
          "coredns-84b7f5d9c-r2v8z   1/1   Running   0\n\n" +
          "> kubectl -n prod-app exec deploy/checkout-api -- getent hosts payments.partner.example.test\n" +
          "198.51.100.75   payments.partner.example.test   (resolved in 1.1 ms, 0 conntrack drops)",
        preventionSummary:
          "Standardize NodeLocal DNSCache (TCP/local host-IP caching bypassing `nf_conntrack` UDP races), explicitly set upstream DNS IPs in CoreDNS Corefile via GitOps, and standardize `ndots: 2` or trailing-dot external FQDNs across high-QPS services."
      }
    },
    {
      id: "k8s-cilium-networkpolicy-ebpf-drop",
      title: "Kubernetes CiliumNetworkPolicy Implicit Default-Deny Egress & DNS Drop (Hubble)",
      severity: "P1 - Critical",
      vendorDomain: "Kubernetes 1.30 / Cilium 1.15 Hubble",
      stage1: {
        ticketSummary:
          "Immediately after security engineering deployed a new egress policy to restrict `reporting-worker` pods (`ns: prod-analytics`) to `data-warehouse.corp.example.test:443`, `reporting-worker` began failing all outbound HTTPS calls to `data-warehouse.corp.example.test` AND internal calls to `redis-cache.prod-analytics.svc.cluster.local:6379` with connection timeouts.",
        reportedTopology:
          "`reporting-worker` (`ns: prod-analytics`, `app=reporting-worker`) -> Cilium eBPF Datapath + DNS Proxy -> `kube-dns` (`ns: kube-system`) / `redis-cache` (`ns: prod-analytics`, `6379`) / External `data-warehouse.corp.example.test:443` (`198.51.100.60`).",
        initialConstraints:
          "Do not delete `CiliumNetworkPolicy` enforcement or permit unrestricted `0.0.0.0/0` internet egress from `prod-analytics`."
      },
      stage2Probes: [
        {
          id: "kcilcnp-probe-hubble",
          label: "Run hubble observe --verdict DROPPED for reporting-worker flows",
          command:
            "hubble observe --namespace prod-analytics --pod reporting-worker --verdict DROPPED --last 30\nhubble observe --namespace prod-analytics --protocol udp --port 53 --last 10",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "TIMESTAMP            SOURCE                             DESTINATION                         TYPE          VERDICT\n" +
            "2026-12-17T08:14:01Z prod-analytics/reporting-worker-7b -> kube-system/coredns-7c65d:53      to-endpoint   DROPPED (Policy denied)\n" +
            "2026-12-17T08:14:02Z prod-analytics/reporting-worker-7b -> prod-analytics/redis-cache:6379   to-endpoint   DROPPED (Policy denied)\n" +
            "# Zero TCP/443 packets ever leave reporting-worker because DNS resolution (UDP/53) is dropped in eBPF!",
          analysis:
            "High-signal hit: `hubble observe` proves that applying an `egress` `CiliumNetworkPolicy` switched `reporting-worker` into **implicit default-deny egress**—blocking BOTH `UDP/53` to CoreDNS (`kube-dns`) and internal `TCP/6379` to `redis-cache`!"
        },
        {
          id: "kcilcnp-probe-cnp-fqdn",
          label: "Inspect CiliumNetworkPolicy YAML and Cilium endpoint FQDN cache",
          command:
            "kubectl -n prod-analytics get cnp restrict-report-egress -o yaml\nkubectl -n kube-system exec ds/cilium -- cilium-dbg fqdn cache list",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "apiVersion: cilium.io/v2\n" +
            "kind: CiliumNetworkPolicy\n" +
            "metadata:\n" +
            "  name: restrict-report-egress\n" +
            "spec:\n" +
            "  endpointSelector:\n" +
            "    matchLabels: { app: reporting-worker }\n" +
            "  egress:\n" +
            "  - toFQDNs:\n" +
            "    - matchName: \"data-warehouse.corp.example.test\"\n" +
            "    toPorts: [{ ports: [{ port: \"443\", protocol: \"TCP\" }] }]\n" +
            "# MISSING: (1) UDP/TCP 53 to kube-dns WITH rules.dns (required for toFQDNs proxy!), (2) egress to redis-cache:6379!\n\n" +
            "> cilium-dbg fqdn cache list\n" +
            "Endpoint 2194: (0 FQDN mappings learned — DNS proxy never saw queries due to UDP/53 drop!)",
          analysis:
            "High-signal hit: In Cilium, `toFQDNs` dynamically learns destination IPs ONLY by intercepting DNS responses via an explicit `toEndpoints: kube-dns` + `toPorts: 53` + `rules.dns` egress rule! Without DNS egress permitted, `toFQDNs` stays empty and `redis-cache` is also implicitly denied."
        },
        {
          id: "kcilcnp-probe-coredns-health",
          label: "Restart CoreDNS pods and check kube-system service endpoints",
          command: "kubectl -n kube-system get ep kube-dns\nkubectl -n kube-system rollout restart deploy/coredns",
          signal: "low",
          mttrDeltaMin: 10,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "CoreDNS pods healthy; other namespaces resolve DNS normally.\n" +
            "reporting-worker still times out on every DNS and Redis request.",
          analysis:
            "Unhelpful probe (+10 min MTTR): CoreDNS itself is healthy; eBPF drops `UDP/53` at `reporting-worker`'s veth egress before packets ever reach CoreDNS."
        },
        {
          id: "kcilcnp-probe-ingress-cnp",
          label: "Inspect ingress NetworkPolicies in kube-system and prod-analytics",
          command: "kubectl -n kube-system get netpol,cnp",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "No restrictive ingress NetworkPolicy exists on kube-dns; pods in prod-web query kube-dns freely.",
          analysis:
            "Unhelpful probe (+8 min MTTR): The drop occurs on `reporting-worker`'s **egress** hook because `restrict-report-egress` defined an `egress:` block without permitting DNS or Redis."
        }
      ],
      stage3Hypotheses: [
        {
          id: "kcilcnp-hyp-1",
          label: "Attaching an `egress` `CiliumNetworkPolicy` activated implicit default-deny egress for `reporting-worker` while omitting required DNS (`53` + `rules.dns` to `kube-dns`, breaking `toFQDNs`) and internal `redis-cache:6379` rules.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `hubble observe` explicitly captures `DROPPED (Policy denied)` on `-> kube-dns:53` and `-> redis-cache:6379`, and `cilium-dbg fqdn cache list` shows zero learned entries."
        },
        {
          id: "kcilcnp-hyp-2",
          label: "Cilium eBPF host-routing disabled Pod-to-Service ClusterIP translation.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: Hubble shows packets already translated to backend Pod IPs (`coredns-7c65d:53`, `redis-cache:6379`) and explicitly dropped with `Policy denied`."
        },
        {
          id: "kcilcnp-hyp-3",
          label: "External corporate firewall blocked TLS 443 to `data-warehouse.corp.example.test`.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `reporting-worker` cannot even send `UDP/53` DNS packets inside the cluster, so zero packets to `198.51.100.60:443` were ever initiated."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "kcilcnp-act-safe",
            label: "Update `CiliumNetworkPolicy/restrict-report-egress` to add (1) explicit egress to `kube-system` `k8s-app=kube-dns` on `UDP/TCP 53` with `rules.dns: [{matchPattern: \"*\"}]` (activating Cilium DNS proxy for `toFQDNs`), and (2) explicit egress to `app=redis-cache` `TCP/6379` while keeping `toFQDNs` `TCP/443` strictly scoped.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: maintains strict zero-trust egress while allowing Cilium's L7 DNS proxy to inspect and populate `data-warehouse.corp.example.test` IPs and permitting `redis-cache:6379`."
          },
          {
            id: "kcilcnp-act-allow-world",
            label: "Add `toEntities: [world, cluster]` across all ports to `restrict-report-egress`.",
            isSafe: false,
            feedback:
              "Violates constraint: opens unrestricted `0.0.0.0/0` internet and full cluster lateral egress, defeating zero-trust policy."
          },
          {
            id: "kcilcnp-act-delete-cnp",
            label: "Delete `restrict-report-egress` permanently.",
            isSafe: false,
            feedback:
              "Violates constraint: removes all egress segmentation from `prod-analytics` instead of adding the missing DNS and Redis stanzas."
          }
        ],
        preconditions: [
          "Export backup of `cnp/restrict-report-egress` (`kubectl -n prod-analytics get cnp restrict-report-egress -o yaml > cnp-bak.yaml`).",
          "Confirm `enable-l7-proxy` / DNS proxy is active in `cm/cilium-config` (`kubectl -n kube-system get cm cilium-config -o yaml | grep proxy`).",
          "Validate YAML syntax with `cilium policy validate` (or `kubectl apply --dry-run=server`) before committing."
        ],
        riskWarning:
          "Adding an `egress:` stanza to any Kubernetes `NetworkPolicy` or `CiliumNetworkPolicy` immediately invokes implicit default-deny for all unlisted egress—including CoreDNS (`UDP/TCP 53`) and intra-namespace microservices. Always include explicit `kube-dns` + `rules.dns` when using `toFQDNs`.",
        fixCommands:
          "# Kubernetes / Cilium 1.15 Remediation (apply via GitOps):\n" +
          "kubectl apply -f - <<'EOF'\n" +
          "apiVersion: cilium.io/v2\n" +
          "kind: CiliumNetworkPolicy\n" +
          "metadata:\n" +
          "  name: restrict-report-egress\n" +
          "  namespace: prod-analytics\n" +
          "spec:\n" +
          "  endpointSelector:\n" +
          "    matchLabels:\n" +
          "      app: reporting-worker\n" +
          "  egress:\n" +
          "  - toEndpoints:\n" +
          "    - matchLabels:\n" +
          "        io.kubernetes.pod.namespace: kube-system\n" +
          "        k8s-app: kube-dns\n" +
          "    toPorts:\n" +
          "    - ports:\n" +
          "      - port: \"53\"\n" +
          "        protocol: ANY\n" +
          "      rules:\n" +
          "        dns:\n" +
          "        - matchPattern: \"*\"\n" +
          "  - toEndpoints:\n" +
          "    - matchLabels:\n" +
          "        app: redis-cache\n" +
          "    toPorts:\n" +
          "    - ports:\n" +
          "      - port: \"6379\"\n" +
          "        protocol: TCP\n" +
          "  - toFQDNs:\n" +
          "    - matchName: \"data-warehouse.corp.example.test\"\n" +
          "    toPorts:\n" +
          "    - ports:\n" +
          "      - port: \"443\"\n" +
          "        protocol: TCP\n" +
          "EOF",
        rollbackCommands:
          "# Deterministic rollback to previous policy YAML:\n" +
          "kubectl apply -f cnp-bak.yaml",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> hubble observe --namespace prod-analytics --pod reporting-worker --last 10\n" +
          "prod-analytics/reporting-worker-7b -> kube-system/coredns-7c65d:53      L3/L4/DNS  FORWARDED\n" +
          "prod-analytics/reporting-worker-7b -> prod-analytics/redis-cache:6379   to-endpoint FORWARDED\n" +
          "prod-analytics/reporting-worker-7b -> 198.51.100.60:443 (data-warehouse) to-stack   FORWARDED",
        preventionSummary:
          "Use reusable CiliumClusterwideNetworkPolicy / Kyverno templates that pair `toFQDNs` egress rules with standardized `kube-dns` `rules.dns` allowances, and test new policies in Hubble `PolicyAudit` mode before enforcing drop."
      }
    },
    {
      id: "k8s-calico-overlay-mtu-mismatch",
      title: "Kubernetes Calico IPIP/VXLAN Overlay MTU Mismatch Stalling Cross-Node TLS",
      severity: "P1 - Critical",
      vendorDomain: "Kubernetes 1.30 / Project Calico 3.27",
      stage1: {
        ticketSummary:
          "In a multi-AZ Kubernetes cluster running Calico overlay networking (`VXLAN` mode across AWS/cloud subnets with `eth0` MTU `1500`), pods on `node-az1` successfully `ping` and fetch `/healthz` from pods on `node-az2`, yet TLS 1.3 API handshakes (`ServerHello` + large cert chains) stall indefinitely across nodes. Same-node pod-to-pod TLS completes in under 5 ms.",
        reportedTopology:
          "`api-gw` Pod (`node-az1`, `eth0` MTU `1500`) ==[Calico `vxlan.calico` overlay UDP/4789]==> `auth-svc` Pod (`node-az2`, `eth0` MTU `1500`).",
        initialConstraints:
          "Cloud/VPC network interface MTU on worker nodes (`eth0`) is fixed at `1500` by the VPC subnet (cannot set `9000` jumbo frames). Do not disable overlay encapsulation if cross-subnet routing requires it."
      },
      stage2Probes: [
        {
          id: "kcalico-probe-mtu-config",
          label: "Inspect node eth0/vxlan.calico/pod MTU & Calico FelixConfiguration / Installation",
          command:
            "ip -d link show dev eth0; ip -d link show dev vxlan.calico\nkubectl -n prod-app exec deploy/api-gw -- ip link show eth0\nkubectl get felixconfiguration default -o yaml | grep -i mtu",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n" +
            "6: vxlan.calico: <BROADCAST,MULTICAST,UP> mtu 1500   <-- OVERLAY MTU EQUALS UNDERLAY 1500!\n" +
            "Pod api-gw eth0: mtu 1500\n" +
            "FelixConfiguration default:\n" +
            "  vxlanMTU: 1500   (Should be 1450 for 50-byte VXLAN encapsulation over 1500B eth0!)",
          analysis:
            "High-signal hit: Calico `vxlanMTU` and pod `veth` interfaces were forced to `1500` instead of `1450`! Because VXLAN adds 50 bytes (Outer Eth/IP/UDP/VXLAN), a 1500B inner TLS packet becomes a 1550B outer frame—exceeding `eth0` MTU `1500`!"
        },
        {
          id: "kcalico-probe-df-capture",
          label: "Run pod-to-pod DF=1 ICMP size test (1422 vs 1472) & outer tcpdump",
          command:
            "kubectl -n prod-app exec deploy/api-gw -- ping -c 3 -M do -s 1422 <auth-pod-ip>\nkubectl -n prod-app exec deploy/api-gw -- ping -c 3 -M do -s 1472 <auth-pod-ip>\ntcpdump -ni eth0 'udp port 4789 and greater 1500' -c 3",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "ping -M do -s 1422 (1450B inner IP): 3 transmitted, 3 received, 0% loss\n" +
            "ping -M do -s 1472 (1500B inner IP): 3 transmitted, 0 received, 100% packet loss!\n\n" +
            "tcpdump -ni eth0 'udp port 4789':\n" +
            "10.10.1.15.49102 > 10.10.2.22.4789: VXLAN, flags [I], vni 4096 -> length 1550 (DF=1) dropped by NIC/VPC!",
          analysis:
            "High-signal hit: Explains why small 56B pings and `/healthz` pass (`<1450B` inner IP), whereas full-MTU TLS `ServerHello` / certificate packets (`1500B` inner IP, `DF=1`) produce `1550B` VXLAN outer frames that silently drop on the `1500B` VPC `eth0`!"
        },
        {
          id: "kcalico-probe-tls-certs",
          label: "Inspect TLS certificates and cipher suites on auth-svc",
          command: "kubectl -n prod-app exec deploy/api-gw -- openssl s_client -connect auth-svc:443 -brief",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "openssl s_client stalls waiting for ServerHello on cross-node pod; succeeds immediately when both pods run on node-az1.",
          analysis:
            "Unhelpful probe (+9 min MTTR): Same-node pod communication already passed TLS; chasing TLS certs wastes 9 minutes on an L3/overlay MTU fault."
        },
        {
          id: "kcalico-probe-bgp-peers",
          label: "Check Calico BGP peer status via calicoctl node status",
          command: "calicoctl node status",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "BGP/VXLAN mesh Established across node-az1 and node-az2; zero route flaps.",
          analysis:
            "Unhelpful probe (+8 min MTTR): Calico control-plane reachability is healthy (`ping -s 1422` passes); the drop is purely oversized `1550B` VXLAN outer packets."
        }
      ],
      stage3Hypotheses: [
        {
          id: "kcalico-hyp-1",
          label: "Calico `vxlanMTU` and pod `veth` interfaces are set to `1500` over a `1500B` `eth0` underlay, causing `1550B` VXLAN-encapsulated cross-node TLS packets (`DF=1`) to drop silently.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `ip -d link` shows `vxlan.calico` and pod `eth0` at `mtu 1500` over `eth0 mtu 1500`, and `ping -M do -s 1472` drops 100% while `-s 1422` passes 100%."
        },
        {
          id: "kcalico-hyp-2",
          label: "Calico `NetworkPolicy` dropped fragmented TCP segments on port 443.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `DF=1` (`Don't Fragment`) prevents fragmentation, and same-node traffic passes all `NetworkPolicy` rules cleanly."
        },
        {
          id: "kcalico-hyp-3",
          label: "AWS/VPC security group blocked UDP port `4789` between AZ1 and AZ2.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `ping -M do -s 1422` traverses UDP `4789` cleanly between `node-az1` and `node-az2` with 0% loss."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "kcalico-act-safe",
            label: "Set Calico `FelixConfiguration` `vxlanMTU: 1450` (and `veth_mtu: 1450` / Tigera `Installation.calicoNetwork.mtu: 1450` if Operator-managed), perform controlled rolling restart of `calico-node` DaemonSet AND existing workload pods so every pod `veth` inherits `1450` MTU.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: reserves exact 50-byte VXLAN encapsulation headroom inside the fixed 1500B VPC underlay, restoring cross-node TLS handshakes cleanly."
          },
          {
            id: "kcalico-act-mtu-1480",
            label: "Set `vxlanMTU: 1480` (the IPIP value) without restarting workload pods.",
            isSafe: false,
            feedback:
              "Incorrect calculation & incomplete: VXLAN overhead is 50 bytes (needs `<= 1450`, NOT `1480` which only fits 20-byte IPIP!), AND existing running pods retain old `1500` veth MTU until restarted."
          },
          {
            id: "kcalico-act-disable-encap",
            label: "Disable `vxlan` encapsulation (`vxlanMode: Never`) without adding VPC/BGP pod-CIDR routing.",
            isSafe: false,
            feedback:
              "Violates constraint & breaks cluster: across distinct cloud subnets/AZs without VPC/ToR pod-CIDR routes, dropping VXLAN instantly breaks all cross-node pod traffic."
          }
        ],
        preconditions: [
          "Export Calico `FelixConfiguration` (`kubectl get felixconfiguration default -o yaml > felix-bak.yaml`) and `Installation` / `cm/calico-config`.",
          "Verify whether cluster uses Tigera Operator (`Installation` CR) or manifest (`cm/calico-config`) so the Operator doesn't revert direct `FelixConfiguration` edits.",
          "Plan rolling restart of workload Deployments (`kubectl rollout restart`) after `calico-node` updates, because existing pod `eth0` veth MTUs only update on container network setup."
        ],
        riskWarning:
          "Updating `FelixConfiguration` updates `vxlan.calico` and NEW pods, but **already-running pods retain their old `1500` `veth` MTU** until restarted. Schedule controlled `kubectl rollout restart` across affected workloads after `calico-node` converges.",
        fixCommands:
          "# Calico 3.27 Remediation (use Installation CR if Tigera Operator-managed, or FelixConfiguration/cm):\n" +
          "kubectl patch felixconfiguration default --type='merge' -p '{\"spec\":{\"vxlanMTU\":1450,\"ipipMTU\":1480}}'\n" +
          "# If using manifest calico-config ConfigMap:\n" +
          "# kubectl -n kube-system patch cm calico-config --type='merge' -p '{\"data\":{\"veth_mtu\":\"1450\"}}'\n" +
          "kubectl -n calico-system rollout restart ds/calico-node\n" +
          "kubectl -n calico-system rollout status ds/calico-node\n\n" +
          "# Roll workload pods so container eth0 interfaces inherit MTU 1450:\n" +
          "kubectl -n prod-app rollout restart deploy/api-gw deploy/auth-svc",
        rollbackCommands:
          "# Deterministic rollback to prior FelixConfiguration & restart calico-node:\n" +
          "kubectl apply -f felix-bak.yaml\n" +
          "kubectl -n calico-system rollout restart ds/calico-node",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> ip -d link show dev vxlan.calico\n" +
          "6: vxlan.calico: <BROADCAST,MULTICAST,UP> mtu 1450\n" +
          "> kubectl -n prod-app exec deploy/api-gw -- ip link show eth0\n" +
          "3: eth0@if19: <BROADCAST,MULTICAST,UP> mtu 1450\n" +
          "> kubectl -n prod-app exec deploy/api-gw -- openssl s_client -connect auth-svc:443 -brief\n" +
          "CONNECTION ESTABLISHED | Protocol version: TLSv1.3 | Cipher: TLS_AES_256_GCM_SHA384",
        preventionSummary:
          "Enforce `1450` VXLAN MTU (`1480` IPIP / `1420` WireGuard) in cluster bootstrap IaC over 1500B cloud VPCs, and run cross-AZ large-packet (`-s 1422` DF=1) and TLS synthetic checks in cluster validation."
      }
    },
    {
      id: "fortigate-fgcp-unexpected-failover",
      title: "FortiGate FGCP HA Unexpected Failover Flapping (Monitor Port, Override & Heartbeat)",
      severity: "P1 - Critical",
      vendorDomain: "Fortinet FortiOS 7.6 FGCP HA",
      stage1: {
        ticketSummary:
          "Corporate HQ FortiGate 600F Active-Passive HA cluster (`FGT-HQ-01` and `FGT-HQ-02`) suffered 6 unexpected HA role transitions in the last 20 minutes, resetting active SSL-VPN tunnels and VoIP calls. Network monitoring confirms both ISP links (`wan1`, `wan2`) and core trunk (`lan1`) remained 100% up.",
        reportedTopology:
          "`FGT-HQ-01` (Priority `200`) & `FGT-HQ-02` (Priority `100`) FGCP Active-Passive HA -> WAN (`wan1`), Core (`lan1`), Staging Lab (`port7`), Single HA Heartbeat (`port15` shared through management switch).",
        initialConstraints:
          "Do not power off `FGT-HQ-02` permanently or drop active `wan1`/`lan1` production sessions while stabilizing HA."
      },
      stage2Probes: [
        {
          id: "fgtha-probe-ha-history",
          label: "Inspect FGCP HA status, failover history & HA configuration",
          command:
            "get system ha status\ndiagnose sys ha history read\nshow system ha",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> get system ha status\n" +
            "HA Health Status: WARNING (Heartbeat packet loss detected on port15!)\n" +
            "Override: enable | FGT-HQ-01 priority: 200 | FGT-HQ-02 priority: 100\n" +
            "mondev: wan1(up) lan1(up) port7(up)\n\n" +
            "> diagnose sys ha history read\n" +
            "08:02:11  FGT-HQ-01 -> Secondary (monitored interface port7 link down)\n" +
            "08:02:15  FGT-HQ-01 -> Primary (port7 link up + override=enable preemption!)\n" +
            "08:05:40  FGT-HQ-01 -> Secondary (monitored interface port7 link down)\n" +
            "08:05:44  FGT-HQ-01 -> Primary (override=enable preemption!)\n" +
            "08:09:12  Missed HA heartbeat on port15 during burst failover sync",
          analysis:
            "High-signal hit: `diagnose sys ha history read` nails the exact chain reaction! Non-production staging port `port7` is in `set monitor`, bouncing every few minutes; because `set override enable` is set on priority-200 `FGT-HQ-01`, every bounce triggers a double-failover flap, compounded by single-link heartbeat loss on shared `port15`!"
        },
        {
          id: "fgtha-probe-intf-hb",
          label: "Verify port7 physical link events & HA heartbeat interface allocation",
          command:
            "get system interface physical | grep -A3 port7\nexecute log filter category event\nexecute log display | grep -E \"port7|HA\"",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "log: port7 link status changed to DOWN/UP (connected to rebooting test switch)\n" +
            "log: wan1, wan2, lan1: 0 link-down events in past 24 hours\n\n" +
            "# show system ha excerpt:\n" +
            "  set hbdev \"port15\" 50   <-- ONLY ONE HEARTBEAT INTERFACE (via shared switch, no dedicated back-to-back hb2)!\n" +
            "  set monitor \"wan1\" \"lan1\" \"port7\"\n" +
            "  set override enable",
          analysis:
            "High-signal hit: Confirms `port7` is merely a staging test port bouncing harmlessly, yet its inclusion in `set monitor` + `set override enable` + a single non-redundant heartbeat `port15` turned minor lab tests into repeated full-firewall HA failovers."
        },
        {
          id: "fgtha-probe-checksum",
          label: "Force configuration checksum recalculation and HA resync",
          command: "diagnose sys ha checksum recalculate\nexecute ha synchronize start",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "All VDOM checksums already match (in-sync); cluster fails over again 3 minutes later when port7 bounces.",
          analysis:
            "Unhelpful probe (+8 min MTTR): The HA cluster was already config-synchronized; recalculating checksums does not remove `port7` from `monitor` or disable `override` flapping."
        },
        {
          id: "fgtha-probe-npu-sessions",
          label: "Disable session-pickup to reduce HA sync overhead",
          command: "config system ha\n set session-pickup disable\nend",
          signal: "low",
          mttrDeltaMin: 12,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Disabling session-pickup fails to prevent port7 failovers and guarantees 100% TCP session drops on every future failover.",
          analysis:
            "Unhelpful probe (+12 min MTTR): Turning off `session-pickup` worsens outage impact during failover without addressing the `monitor port7` / `override` / `hbdev` root causes."
        }
      ],
      stage3Hypotheses: [
        {
          id: "fgtha-hyp-1",
          label: "Non-critical `port7` included in `set monitor` combined with `set override enable` caused repeated failover-and-preempt flapping on every `port7` bounce, exacerbated by a single shared `port15` heartbeat link.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `diagnose sys ha history read` directly records `port7 link down` failovers followed immediately by `override=enable` preemption back to `FGT-HQ-01`, plus `Missed HA heartbeat` on single `port15`."
        },
        {
          id: "fgtha-hyp-2",
          label: "Primary firewall `FGT-HQ-01` suffered a hardware memory panic forcing reboots.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `FGT-HQ-01` stayed powered on continuously (`0` reboots) and preempted back 4 seconds after each `port7` recovery."
        },
        {
          id: "fgtha-hyp-3",
          label: "ISP `wan1` transceiver intermittently dropped carrier.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: event logs prove `wan1` and `lan1` had zero link events over 24 hours; only `port7` flapped."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "fgtha-act-safe",
            label: "Remove non-critical `port7` from `set monitor` (keep only critical `wan1` and `lan1`), configure `set override disable` (preventing preemption storms), add a dedicated back-to-back second heartbeat interface (`set hbdev \"port15\" 50 \"port16\" 50`), and keep `session-pickup enable`.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: isolates HA failover triggers strictly to true production WAN/LAN loss, eliminates automatic failback storms via `override disable`, and provides dual-link heartbeat resilience."
          },
          {
            id: "fgtha-act-increase-hb",
            label: "Increase `hb-lost-threshold` to 60 and leave `port7` monitored with `override enable`.",
            isSafe: false,
            feedback:
              "Dangerous & ineffective: `monitor` link-down events trigger failover immediately regardless of `hb-lost-threshold`, while masking true heartbeat loss for 12+ seconds risks split-brain."
          },
          {
            id: "fgtha-act-clear-monitor",
            label: "Remove ALL interfaces (`wan1`, `lan1`, `port7`) from `set monitor` completely.",
            isSafe: false,
            feedback:
              "Unsafe availability gap: if primary `wan1` or `lan1` physically fails on `FGT-HQ-01`, the cluster would never fail over to healthy `FGT-HQ-02`."
          }
        ],
        preconditions: [
          "Save running backup (`execute backup config flash pre-ha-fix.cfg` / GUI: Admin > Configuration > Backup).",
          "Patch dedicated point-to-point DAC/fiber cable on `port16 <-> port16` between `FGT-HQ-01` and `FGT-HQ-02` (isolating HA heartbeat off shared switching if possible on `port15` as well).",
          "Confirm `FGT-HQ-01` and `FGT-HQ-02` show `in-sync` (`get system ha status`) before applying `config system ha` changes."
        ],
        riskWarning:
          "Always verify `set override disable` on FortiGate FGCP clusters unless strict deterministic primary preference is mandated after scheduled maintenance; `override enable` turns transient single-port bounces into double failovers.",
        fixCommands:
          "# FortiOS 7.6 CLI Remediation (synchronized across FGCP cluster):\n" +
          "config system ha\n" +
          "  set override disable\n" +
          "  set monitor \"wan1\" \"lan1\"\n" +
          "  set hbdev \"port15\" 50 \"port16\" 50\n" +
          "  set link-failed-signal enable\n" +
          "  set session-pickup enable\n" +
          "end",
        rollbackCommands:
          "# Deterministic rollback via flash config backup:\n" +
          "execute restore config flash pre-ha-fix.cfg",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> get system ha status\n" +
          "HA Health Status: OK | Model: FortiGate-600F | Mode: HA A-P\n" +
          "Configuration Status: in-sync\n" +
          "Heartbeat Status: port15(alive), port16(alive)\n" +
          "Monitor Status: wan1(up), lan1(up) | Override: disable\n" +
          "# Simulated port7 unplug test: 0 HA failovers triggered!",
        preventionSummary:
          "Mandate dedicated dual point-to-point HA heartbeat links (`ha1`/`ha2`), standardize `override disable` in FortiManager FGCP blueprints, and audit `set monitor` lists so only production uplinks can trigger cluster failovers."
      }
    },
    {
      id: "fortigate-sdwan-sla-degradation",
      title: "FortiGate SD-WAN Secondary WAN Brownout Oscillation (Tight Hysteresis & Wrong SLA Server)",
      severity: "P1 - Critical",
      vendorDomain: "Fortinet FortiOS 7.6 SD-WAN",
      stage1: {
        ticketSummary:
          "Branch `BR-WAW-01` FortiGate 100F runs Microsoft Teams voice and ERP over dual ISP links (`wan1` Primary Fiber, `wan2` Secondary Coax/LTE). Over the last hour, users experience audio dropouts and RDP session resets every 3–6 seconds, even though `wan1` link status is continuously up and carrier NOC reports `wan2` has a 6% upstream core packet-loss brownout.",
        reportedTopology:
          "Branch `BR-WAW-01` FortiGate 100F: `wan1` (Primary Fiber, typical RTT `39–43 ms` to HQ) + `wan2` (Secondary Coax, local ISP CPE `192.0.2.254`, upstream core experiencing `6%` loss) -> HQ Hub (`10.255.0.1`).",
        initialConstraints:
          "Do not permanently disable `wan2` (still needed as automatic backup if `wan1` suffers a full fiber cut). Preserve active `wan1` flows without clearing all firewall sessions."
      },
      stage2Probes: [
        {
          id: "fgtsla-probe-hc-timers",
          label: "Inspect SD-WAN health-check SLA thresholds, timers, probe target & flap logs",
          command:
            "diagnose sys sdwan health-check\nshow system sdwan\ndiagnose sys sdwan log",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> show system sdwan (Health-Check SLA_CORP):\n" +
            "  set server \"192.0.2.254\"   <-- LOCAL ISP CPE IP ON WAN2 (UNREACHABLE/WRONG FOR WAN1 & BLIND TO WAN2 CORE LOSS!)\n" +
            "  set interval 500 | set failtime 1 | set recoverytime 1   <-- 500ms HYSTERESIS!\n" +
            "  config sla -> set latency-threshold 40 | set packetloss-threshold 5\n\n" +
            "> diagnose sys sdwan health-check\n" +
            "  Seq(1 wan1): latency(41.8 ms -> flips 39/42ms!), packet-loss(0.0%), SLA(PASS/FAIL oscillating every 1-2s!)\n" +
            "  Seq(2 wan2): latency(2.1 ms to local CPE 192.0.2.254!), packet-loss(0.0% reported -> blind to 6% core loss!)",
          analysis:
            "High-signal hit: Uncovers three coupled SD-WAN misconfigurations causing constant flapping: (1) `latency-threshold 40` sits right on `wan1`'s normal `39–43 ms` baseline; (2) `interval 500 / failtime 1 / recoverytime 1` triggers instant 0.5-second switches back and forth; (3) `server 192.0.2.254` probes a local hop that hides `wan2`'s 6% upstream brownout!"
        },
        {
          id: "fgtsla-probe-service4",
          label: "Inspect active SD-WAN service4 member selection & SNAT/session flapping",
          command:
            "diagnose sys sdwan service4\ndiagnose sys session list | grep -E \"wan1|wan2\" | head -n 12",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> diagnose sys sdwan service4 (sampled 2s apart):\n" +
            "  T+0s: Service(1 Teams-ERP): mode=sla -> Selected member: wan2 (wan1 failed 40ms SLA!)\n" +
            "  T+2s: Service(1 Teams-ERP): mode=sla -> Selected member: wan1 (wan1 recovered at 39ms after 1 probe!)\n" +
            "# Every switch forces new UDP/TCP flows to re-SNAT via alternating public WAN IPs, killing Teams/RDP!",
          analysis:
            "High-signal hit: Proves `Teams-ERP` SD-WAN rule oscillates between `wan1` and `wan2` every 1–2 seconds—shifting traffic onto the 6%-loss `wan2` brownout and changing public SNAT IPs repeatedly."
        },
        {
          id: "fgtsla-probe-qos-shaping",
          label: "Configure traffic-shaping priority queues on wan1 and wan2",
          command: "show firewall shaping-policy\nget router info kernel | head -n 10",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "wan1 utilization is 18% (zero congestion); traffic shaping cannot stop SLA_CORP from failing wan1 at 41ms.",
          analysis:
            "Unhelpful probe (+9 min MTTR): `wan1` isn't congested (`18%` load, `0%` loss); the drops occur strictly from SD-WAN member oscillation triggered by the `40ms` threshold and `500ms` hysteresis."
        },
        {
          id: "fgtsla-probe-flush-sdwan",
          label: "Clear all firewall sessions to reset SD-WAN routing cache",
          command: "diagnose sys session clear",
          signal: "low",
          mttrDeltaMin: 11,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Active sessions dropped across branch; within 3 seconds SLA_CORP flaps again between wan1 and wan2.",
          analysis:
            "Unhelpful probe (+11 min MTTR): Clearing sessions amplifies user disruption while `SLA_CORP` immediately resumes oscillating every 1–2 seconds."
        }
      ],
      stage3Hypotheses: [
        {
          id: "fgtsla-hyp-1",
          label: "`SLA_CORP` oscillates continuously because `latency-threshold 40` sits on `wan1`'s normal baseline (`41ms`), `interval 500 / failtime 1 / recoverytime 1` lacks hysteresis, and probing local IP `192.0.2.254` hides `wan2`'s 6% upstream packet-loss brownout.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `diagnose sys sdwan health-check` shows `wan1` crossing `40ms` every second while `wan2` falsely passes `0% loss` against `192.0.2.254`, and `service4` flips members every 2s."
        },
        {
          id: "fgtsla-hyp-2",
          label: "`wan1` fiber link has an interface duplex mismatch causing 41ms queuing delay.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `wan1` has 0% packet loss and normal 39–43ms WAN RTT to HQ; the fault is an unrealistically tight `40ms` SLA threshold and missing hysteresis."
        },
        {
          id: "fgtsla-hyp-3",
          label: "BGP AS-path prepending on `wan2` forced asymmetric return routing.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: DIA links use local NAT/SNAT per interface (`wan1`/`wan2`), and `diagnose sys sdwan service4` explicitly confirms outbound SLA rule member flapping."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "fgtsla-act-safe",
            label: "Point `SLA_CORP` to HQ responder `10.255.0.1` over both members, raise thresholds realistically (`latency-threshold 120`, `packetloss-threshold 2`), enforce anti-flap hysteresis (`interval 1000`, `failtime 5`, `recoverytime 10`, `sla-fail-log-period 10`), and set `wan1` priority/cost preference (`tie-break fib-best-match` or `cost`) so `wan2` stays standby unless `wan1` truly fails.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: measures true end-to-end quality (`wan2` immediately flagged `SLA FAIL` on its 6% core brownout), pins healthy traffic cleanly on `wan1` with 10-second recovery damping, and preserves automatic failover if `wan1` fails."
          },
          {
            id: "fgtsla-act-disable-wan2",
            label: "Admin-down `wan2` permanently and delete the SD-WAN SLA health-check.",
            isSafe: false,
            feedback:
              "Violates constraint: removes backup WAN redundancy if `wan1` suffers a physical fiber cut."
          },
          {
            id: "fgtsla-act-lb-ecmp",
            label: "Change `Teams-ERP` SD-WAN rule mode from `sla` to round-robin `load-balance` across `wan1` and `wan2`.",
            isSafe: false,
            feedback:
              "Worsens outage: forces 50% of Teams audio and RDP traffic straight into `wan2`'s active 6% packet-loss brownout."
          }
        ],
        preconditions: [
          "Save FortiGate configuration backup (`execute backup config flash pre-sdwan-sla-fix.cfg`).",
          "Confirm HQ responder `10.255.0.1` replies to ICMP/TWAMP probes from both `wan1` and `wan2` tunnels/paths.",
          "Inspect `diagnose sys sdwan health-check` baseline RTT on `wan1` (~41 ms) and `wan2` before locking thresholds."
        ],
        riskWarning:
          "Never configure `failtime 1` or `recoverytime 1` with `500 ms` intervals on WAN links carrying stateful VoIP/RDP; always enforce >= 5s failtime and >= 10s recoverytime hysteresis, and verify `snat-route-change` behavior carefully.",
        fixCommands:
          "# FortiOS 7.6 CLI Remediation (BR-WAW-01):\n" +
          "config system sdwan\n" +
          "  config health-check\n" +
          "    edit \"SLA_CORP\"\n" +
          "      set server \"10.255.0.1\"\n" +
          "      set interval 1000\n" +
          "      set failtime 5\n" +
          "      set recoverytime 10\n" +
          "      set sla-fail-log-period 10\n" +
          "      set members 1 2\n" +
          "      config sla\n" +
          "        edit 1\n" +
          "          set link-cost-factor latency packet-loss\n" +
          "          set latency-threshold 120\n" +
          "          set packetloss-threshold 2\n" +
          "        next\n" +
          "      end\n" +
          "    next\n" +
          "  end\n" +
          "  config service\n" +
          "    edit 1\n" +
          "      set mode priority\n" +
          "      set priority-members 1 2\n" +
          "      set hold-down-time 20\n" +
          "    next\n" +
          "  end\n" +
          "end",
        rollbackCommands:
          "# Deterministic rollback via flash config backup:\n" +
          "execute restore config flash pre-sdwan-sla-fix.cfg",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> diagnose sys sdwan health-check\n" +
          "Health Check(SLA_CORP): server=10.255.0.1 | interval=1000 | failtime=5 | recoverytime=10\n" +
          "  Seq(1 wan1): latency(41.2 ms), packet-loss(0.000%), state(alive), SLA(PASS)\n" +
          "  Seq(2 wan2): latency(68.4 ms), packet-loss(6.200%), state(alive), SLA(FAIL - exceeds 2%)\n" +
          "> diagnose sys sdwan service4 -> Service(1 Teams-ERP) pinned steady on member: wan1 (0 transitions in 15m)",
        preventionSummary:
          "Enforce FortiManager SD-WAN SLA template standards requiring remote HQ/anycast probes (never 1-hop CPEs), latency thresholds >= 2.5x measured baseline, and minimum `failtime 5 / recoverytime 10 / hold-down-time 20` hysteresis."
      }
    },
    {
      id: "fortimanager-install-conflict-drift",
      title: "FortiManager Policy Package Install Failure: Local Drift, ADOM Conflict & Interface Mapping",
      severity: "P1 - Critical",
      vendorDomain: "Fortinet FortiManager 7.6 ADOM & Policy Packages",
      stage1: {
        ticketSummary:
          "After replacing a branch firewall at `PLANT-GDN` (upgraded from FortiGate 60F to FortiGate 100F, `FGT-GDN-01`), pushing the standard Policy Package `PKG-EU-BRANCH` from FortiManager 7.6 fails during installation with object collision and invalid interface errors, while Device Manager shows `FGT-GDN-01` in `Modified` config status.",
        reportedTopology:
          "FortiManager 7.6 (`ADOM: EU_PROD`, Policy Package `PKG-EU-BRANCH` managing 15 branches) -> `FGT-GDN-01` (new FortiGate 100F replacing 60F; `wan1` Fiber ISP1, `port12` SFP Fiber ISP2, `port1` Internal LAN `10.72.10.0/24`).",
        initialConstraints:
          "Do not break the 14 other branches sharing `PKG-EU-BRANCH` or overwrite an active emergency vendor firewall rule (`Policy ID 42`) created locally on `FGT-GDN-01` last night."
      },
      stage2Probes: [
        {
          id: "fmgdrift-probe-preview-diff",
          label: "Inspect Device Manager revision status, object conflict & Install Preview diff",
          command:
            "# FortiManager CLI / GUI (Device Manager > Revision History & Install Preview):\ndiagnose dvm device list | grep -A4 FGT-GDN-01\n# Compare Device DB vs Live Config + Install Preview output",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> diagnose dvm device list (FGT-GDN-01):\n" +
            "  Config Status: Modified (Out-of-Sync) | Policy Package Status: Unknown / Install Failed\n\n" +
            "Install Preview (PKG-EU-BRANCH -> FGT-GDN-01):\n" +
            "  - DELETE firewall policy 42 (\"Emergency-Vendor-Patch\")   <-- OUT-OF-BAND LOCAL EDIT DRIFT!\n" +
            "  ! ERROR: Address object 'SRV_ERP_APP' conflict: ADOM uses 10.10.10.25/32 (14 branches) vs Local 10.72.10.25/32!\n" +
            "  ! ERROR: Normalized interface 'CORP_WAN2' mapped to 'wan2' -> 'wan2' invalid/unplugged on 100F (port12 expected)!",
          analysis:
            "High-signal hit: Install Preview exposes all three blockers before touching production: (1) local emergency rule `ID 42` exists only on `FGT-GDN-01`, so blind install would delete it; (2) `SRV_ERP_APP` collides with the shared ADOM object `10.10.10.25/32`; (3) `CORP_WAN2` normalized interface still maps to old 60F `wan2` instead of 100F `port12`!"
        },
        {
          id: "fmgdrift-probe-fgt-local",
          label: "Verify live interfaces & active emergency Policy ID 42 directly on FGT-GDN-01",
          command:
            "# On FGT-GDN-01 CLI:\nshow system interface | grep -E \"edit|set ip|alias\"\nshow firewall policy 42\nshow firewall address SRV_ERP_APP",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "FGT-GDN-01# show system interface -> port1 (LAN 10.72.10.1/24), wan1 (ISP1), port12 (ISP2 SFP 198.51.100.34/30); wan2 is unused copper.\n" +
            "FGT-GDN-01# show firewall policy 42 -> 'Emergency-Vendor-Patch' (hits: 4,210 packets, active until 18:00)\n" +
            "FGT-GDN-01# show firewall address SRV_ERP_APP -> set subnet 10.72.10.25 255.255.255.255",
          analysis:
            "High-signal hit: Confirms `Policy ID 42` is actively passing vendor patch traffic (`4,210` hits), `SRV_ERP_APP` locally means `10.72.10.25/32` (different from the 14 other branches' `10.10.10.25/32`), and ISP2 is physically wired to `port12` on the 100F."
        },
        {
          id: "fmgdrift-probe-blind-import",
          label: "Run Import Policy wizard selecting 'Overwrite ADOM Object' for all conflicts",
          command: "# GUI: Policy & Objects > Import Policy (Conflict Resolution: Device Value)",
          signal: "low",
          mttrDeltaMin: 13,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "SIMULATED DRY-RUN WARNING: Choosing 'Device Value' overwrites shared ADOM 'SRV_ERP_APP' from 10.10.10.25/32 to 10.72.10.25/32 across ALL 14 other EU branches!",
          analysis:
            "Unhelpful & dangerous probe (+13 min MTTR): Overwriting the shared ADOM object with `FGT-GDN-01`'s local IP would silently redirect ERP policies across 14 healthy branches upon next install."
        },
        {
          id: "fmgdrift-probe-force-install",
          label: "Force reinstall Policy Package ignoring Modified device status",
          command: "# GUI: Install Wizard > Install Policy Package (Ignore Preview)",
          signal: "low",
          mttrDeltaMin: 10,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "SIMULATED ABORT: Blind install deletes local Emergency Policy ID 42 AND fails on invalid 'wan2' mapping.",
          analysis:
            "Unhelpful probe (+10 min MTTR): Forcing install without resolving drift, object collision, and interface mapping either breaks active vendor emergency access (`ID 42`) or aborts on `wan2`."
        }
      ],
      stage3Hypotheses: [
        {
          id: "fmgdrift-hyp-1",
          label: "Install failed due to three synchronized issues: out-of-band local `Policy ID 42` (`Modified` drift), `SRV_ERP_APP` ADOM name collision (`10.10.10.25` vs `10.72.10.25`), and stale `CORP_WAN2 -> wan2` normalized mapping after upgrading 60F to 100F (`port12`).",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `Install Preview` and `FGT-GDN-01` CLI directly confirm `Policy ID 42` drift, `SRV_ERP_APP` value collision, and `CORP_WAN2` needing `port12` on the 100F."
        },
        {
          id: "fmgdrift-hyp-2",
          label: "FortiManager ADOM version (7.6) is incompatible with FortiGate 100F firmware.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: FortiManager successfully reads Device DB revisions and generates a full Install Preview; errors are explicitly object conflict, drift, and interface map."
        },
        {
          id: "fmgdrift-hyp-3",
          label: "Workspace Lock by another administrator prevented Install Preview generation.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: Install Preview generated cleanly and pinpointed exact policy, address object, and interface errors."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "fmgdrift-act-safe",
            label: "1) Save ADOM Revision backup; 2) Retrieve `FGT-GDN-01` Device DB only (without overwriting shared ADOM objects); 3) Create scoped `GDN_SRV_ERP_APP` (`10.72.10.25/32`) or Per-Device Dynamic Mapping on `SRV_ERP_APP` (preserving `10.10.10.25/32` for the 14 other branches); 4) Reconcile `Policy ID 42` via `Install On: FGT-GDN-01` in `PKG-EU-BRANCH`; 5) Remap `CORP_WAN2 -> port12` for `FGT-GDN-01`, verify `Install Preview`, then install.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: protects all 14 sibling branches from shared-object pollution, preserves emergency `Policy ID 42`, maps `100F` `port12` cleanly, and brings `FGT-GDN-01` back to `Synchronized`."
          },
          {
            id: "fmgdrift-act-overwrite-adom",
            label: "Accept `FGT-GDN-01`'s `SRV_ERP_APP` (`10.72.10.25/32`) as the global ADOM value and push `PKG-EU-BRANCH` to all 15 branches.",
            isSafe: false,
            feedback:
              "Severe blast radius: breaks ERP access across 14 unrelated EU factories by overwriting the shared ADOM address object."
          },
          {
            id: "fmgdrift-act-bypass-fmg",
            label: "Delete `FGT-GDN-01` from FortiManager and manage all branch rules locally on the FortiGate forever.",
            isSafe: false,
            feedback:
              "Violates central governance & loses automated backups, compliance audits, and unified ADOM change control."
          }
        ],
        preconditions: [
          "Create an explicit ADOM Revision checkpoint (`System Settings / ADOM Revisions`) and backup `FGT-GDN-01` local config (`execute backup config flash pre-fmg-reconcile.cfg`).",
          "Confirm `Install On` target scoping on emergency rule `ID 42` applies strictly to `FGT-GDN-01` (with documented ticket expiry).",
          "Inspect `Install Preview` for BOTH `FGT-GDN-01` AND a sample sibling branch to prove 0 unintended changes on the other 14 branches."
        ],
        riskWarning:
          "Never select 'Device Value' globally when importing conflicting FortiGate objects into a shared FortiManager ADOM; use Per-Device Dynamic Mapping or a site-prefixed object (`GDN_SRV_ERP_APP`), and never run `Install` without reading every line of `Install Preview`.",
        fixCommands:
          "# Step 1 (FortiManager GUI/JSON API workflow):\n" +
          "# 1. ADOM Revisions -> Create Checkpoint 'pre-gdn-reconcile'\n" +
          "# 2. Device Manager -> FGT-GDN-01 -> Retrieve Config (syncs Device DB without mutating ADOM shared objects)\n" +
          "# 3. Policy & Objects -> Object Configurations -> Firewall -> Addresses:\n" +
          "#    Keep shared SRV_ERP_APP = 10.10.10.25/32; Enable Per-Device Mapping for FGT-GDN-01 -> 10.72.10.25/32 (or create GDN_SRV_ERP_APP)\n" +
          "# 4. Policy & Objects -> Normalized Interface -> CORP_WAN2 -> Per-Device Mapping: FGT-GDN-01 = port12\n" +
          "# 5. Policy Package PKG-EU-BRANCH -> Reconcile Policy ID 42 ('Emergency-Vendor-Patch') with 'Install On = FGT-GDN-01'\n" +
          "# 6. Install Wizard -> Select FGT-GDN-01 ONLY -> Install Preview -> Verify 0 deletions of ID 42 & port12 used -> Install!\n\n" +
          "# Verification on FGT-GDN-01 CLI:\n" +
          "get system central-management\n" +
          "show firewall address SRV_ERP_APP\n" +
          "show firewall policy 42",
        rollbackCommands:
          "# If Install causes unexpected branch issues:\n" +
          "# 1. Restore FGT-GDN-01 flash config backup immediately if needed:\n" +
          "execute restore config flash pre-fmg-reconcile.cfg\n" +
          "# 2. In FortiManager: ADOM Revisions -> Revert to 'pre-gdn-reconcile' checkpoint",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> diagnose dvm device list (FGT-GDN-01)\n" +
          "  Config Status: Synchronized | Policy Package Status: Installed (PKG-EU-BRANCH)\n\n" +
          "Install Preview check: 0 unintended deletions; Policy 42 preserved; SRV_ERP_APP -> 10.72.10.25/32; CORP_WAN2 -> port12\n" +
          "Sibling branch check (14 branches): SRV_ERP_APP remains 10.10.10.25/32 (0 pending changes)",
        preventionSummary:
          "Enable FortiManager Workspace / Workflow approval mode, ban out-of-band local edits without immediate Retrieve & Reconcile, use Per-Device Dynamic Mappings for branch-specific IPs/interfaces during hardware refreshes, and gate every install behind mandatory `Install Preview` diff review."
      }
    }
  ];

  for (const sc of extraScenarios) {
    if (!scenarios.some(existing => existing.id === sc.id)) {
      scenarios.push(sc);
    }
  }
})();
