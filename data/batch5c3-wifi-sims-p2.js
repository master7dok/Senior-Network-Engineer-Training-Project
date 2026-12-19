/**
 * Batch 5C.3 Cisco Enterprise Wireless & RF Engineering 4-Stage Branching Troubleshooting Scenarios
 * (Part 2: Scenarios 174–190, IDs prefixed `wifi-sim-`)
 *
 *   174. wifi-sim-rrm-tpc-oscillation        - Unexpected RRM power/channel churn destabilizing plant floor
 *   175. wifi-sim-asymmetric-return-path     - Asymmetric L3 return path bypassing stateful FW (NOT Wi-Fi root cause)
 *   176. wifi-sim-flex-wan-outage-local-auth - FlexConnect branch WAN outage breaks central auth, local switching OK
 *   177. wifi-sim-guest-anchor-eoudp-fail    - Guest CWA fails post-login — EoUDP 16666/16667 blocked to DMZ Anchor
 *   178. wifi-sim-mobility-tunnel-down-l3    - L3 roam drops sessions — mobility group name mismatch / NAT break
 *   179. wifi-sim-ha-sso-switchover-rmi      - C9800 HA SSO split/failover drops APs — RMI gateway unreachable
 *   180. wifi-sim-wifi6e-driver-wpa3-compat  - New laptops see 5 GHz only — missing 6 GHz RNR/WPA3/PMF driver support
 *   181. wifi-sim-switch-loop-stp-tcn-blame  - Users blame "Wi-Fi dead" — access-layer STP TCN loop (NOT Wi-Fi root cause)
 *   182. wifi-sim-fw-nat-pool-exhaust-blame  - "Wi-Fi disconnects randomly" — firewall NAT port exhaustion (NOT Wi-Fi root cause)
 *   183. wifi-sim-app-tls-mtu-drop-blame     - ERP times out only on Wi-Fi — IPsec tunnel MSS/PMTUD (NOT Wi-Fi root cause)
 *   184. wifi-sim-poe-derate-radio-disable   - AP drops 6 GHz radio & 4x4 -> 2x2 — switch LLDP PoE budget deficit
 *   185. wifi-sim-mcast-airtime-storm        - Conference room stalls — mDNS/SSDP multicast flooded at low basic rate
 *   186. wifi-sim-cold-storage-condensation  - Intermittent -20C AP drops — non-rated enclosure/condensation RF attenuation
 *   187. wifi-sim-nonwifi-vfd-interference   - Press line AP drops every cycle — industrial VFD/welding noise floor spike
 *   188. wifi-sim-cisco-aruba-coexist-cci    - Parallel pilot Cisco+Aruba APs cause 40% retry spike — overlapping channels
 *   189. wifi-sim-deauth-spoof-wips-alert    - Clients randomly kicked — spoofed deauth frames on non-PMF WPA2 SSID
 *   190. wifi-sim-predownload-wan-saturation - Predownload saturates 50 Mbps plant WAN — missing Flex Efficient Upgrade Primary AP
 *
 * Strictly synthetic RFC 5737 / lab documentation IPv4 ranges; 100% offline-compatible.
 * All CLI outputs and verification traces are Simulated evidence (Device tested: 0).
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

  const batch5c3Part2 = [
    // 174. Unexpected RRM power/channel churn destabilizing plant floor
    makeScenario({
      id: 'wifi-sim-rrm-tpc-oscillation',
      title: 'Aggressive RRM DCA/TPC Oscillation Destabilizes Plant-Floor AGV & Scanner Roaming',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 (IOS-XE 17.12.x) / RRM DCA & TPC Engineering',
      stage1: {
        ticketSummary:
          'Automated warehouse AGVs and barcode scanners in `DE-PLT01` drop sessions every 10–15 minutes with brief 4-second stalls. No AP reboots or switch uplink flaps are reported.',
        reportedTopology:
          '`DE-PLT01-C9800` (`10.241.10.10`) managing 38x `Catalyst 9120AXE` APs with external directional patch antennas across high-bay metal racking (RF Tag `PLANT-5G-RF`).',
        initialConstraints:
          'Keep active picking lines running; avoid floor-wide radio restarts or hard-locking channels without validating site RF assumptions and regulatory domain (`DE` / ETSI).'
      },
      stage2Probes: [
        {
          id: 'wifi174-probe-rrm',
          label: 'Inspect RF profile DCA interval, sensitivity, and TPC bounds on C9800',
          command:
            'show wireless profile rf detailed PLANT-5G-RF\nshow ap dot11 5ghz summary\nshow ap auto-rf dot11 5ghz | include AP Name|Channel Change|Power Level',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RF Profile: PLANT-5G-RF | Country: DE (ETSI)\n' +
            'DCA Interval: 10 min (override!) | DCA Sensitivity: High (low dB threshold)\n' +
            'DCA Channel Width: Best (up to 40 MHz inside dense metal aisles)\n' +
            'TPC v1 Threshold: -60 dBm (aggressive for high-bay AP spacing) | Min/Max Tx: -10 dBm / 30 dBm\n' +
            'Channel/Power Changes (last 60 min): 42 events across 19 APs\n' +
            'Note: Optimal TPC threshold and target RSSI/SNR depend on AP height, antenna gain, and rack attenuation—there is no universal dBm target.',
          analysis:
            'High-signal RF isolation (+2 min MTTR): A 10-minute DCA interval with `High` sensitivity and unconstrained TPC min/max creates a classic ping-pong feedback loop across reflective metal aisles.'
        },
        {
          id: 'wifi174-probe-logs',
          label: 'Correlate WLC RRM logs against AGV client roam & deauth timestamps',
          command:
            'show logging | include RRM|DCA|TPC\nshow wireless client mac-address 0200.5e00.1401 detail | include State|AP|Roam',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '10:12:04 UTC %RRM-5-CH_CHANGE: DE-PLT01-AP07 changed channel 36 -> 100 (DCA score delta)\n' +
            '10:12:06 UTC %RRM-5-PWR_CHANGE: DE-PLT01-AP08 tx power 11 dBm -> 20 dBm (neighbor shift)\n' +
            '10:12:08 UTC %RRM-5-CH_CHANGE: DE-PLT01-AP09 changed channel 100 -> 52 (DFS/noise trigger)\n' +
            'Client 0200.5e00.1401: 4-way handshake re-association spiked within 2 sec of each channel jump (no CAPWAP drop).',
          analysis:
            'High-signal corroboration (+2 min MTTR): Every AGV stall aligns directly with neighbor AP channel/power churn—especially abrupt jumps into DFS channels caused by momentary forklift multipath reflections.'
        },
        {
          id: 'wifi174-probe-restart',
          label: 'Trigger manual global RRM restart to "re-settle" the plant floor immediately',
          command: 'ap dot11 5ghz rrm channel restart',
          signal: 'low',
          mttrDeltaMin: 14,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Global RRM restart forced 31 of 38 APs to change channels simultaneously.\n' +
            '18 AGVs halted safely awaiting TCP reconnect; fault alarms increased 3x for 4 minutes!',
          analysis:
            'Disruptive anti-pattern (+14 min MTTR): Restarting RRM without fixing the overly aggressive `10 min` interval, `High` sensitivity, and wide TPC bounds causes an immediate floor-wide outage and repeats churn on the next cycle.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi174-hyp-1',
          label: 'Overly aggressive RRM settings (`10 min` DCA interval, `High` sensitivity, unconstrained TPC range, and `40 MHz` width in reflective racking) cause continuous neighbor power/channel oscillation that forces AGVs into disruptive re-associations.',
          isCorrect: true,
          feedback:
            'Confirmed: Timestamp correlation proves client stalls are induced by AP channel/TPC churn rather than hardware failure or wired loss.'
        },
        {
          id: 'wifi174-hyp-2',
          label: 'The plant floor switches are dropping spanning-tree BPDUs causing AP CAPWAP resets.',
          isCorrect: false,
          feedback:
            'Disproved: Zero CAPWAP disconnects or AP reboots appeared in the logs; sessions dropped strictly on RF channel/power transitions.'
        },
        {
          id: 'wifi174-hyp-3',
          label: 'The AGV Wi-Fi NICs ran out of DHCP lease capacity.',
          isCorrect: false,
          feedback:
            'Disproved: Clients stayed associated/re-roaming with existing IPv4 leases during the 4-second RRM transition stalls.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi174-act-safe',
            label: 'Stabilize `PLANT-5G-RF` with a longer DCA interval (e.g., `6`–`12` hours or maintenance-window anchor time), lower DCA sensitivity (`Low`/`Medium`), lock width to `20 MHz` for high-bay density, and constrain TPC min/max bounds to survey-calibrated ETSI-compliant levels for the site.',
            isSafe: true,
            feedback:
              'Correct Principal RF engineering: Eliminates churn while keeping dynamic RRM protection intact for true sustained interference events.'
          },
          {
            id: 'wifi174-act-maxpwr',
            label: 'Disable TPC entirely and lock all 38 APs to maximum regulatory EIRP on `40 MHz` channels.',
            isSafe: false,
            feedback:
              'Creates severe co-channel interference (CCI) and sticky-client behavior across metal aisles!'
          },
          {
            id: 'wifi174-act-reboot',
            label: 'Schedule a nightly reboot of the C9800 controller to clear RRM counters.',
            isSafe: false,
            feedback:
              'Causes unnecessary downtime and leaves the misconfigured aggressive RF profile unchanged.'
          }
        ],
        preconditions: [
          'Export current `PLANT-5G-RF` profile and AP channel/power baseline before applying changes.',
          'Validate ETSI/DE country-code power limits and check whether AGV NICs support DFS channels cleanly (non-DFS vs DFS policy depends on scanner vendor qualification).'
        ],
        riskWarning:
          'Changing DCA channel width or RF profile parameters during live production briefly disrupts clients attached to reconfiguring radios. Schedule active cutover during shift changeover.',
        fixCommands:
          '! Cisco IOS-XE 17.12.x (C9800) - Stabilize RF Profile (site-calibrated example bounds)\n' +
          'configure terminal\n' +
          ' ap dot11 5ghz rrm channel dca interval 12\n' +
          ' ap dot11 5ghz rrm channel dca sensitivity low\n' +
          ' wireless profile rf PLANT-5G-RF\n' +
          '  chan-width 20\n' +
          '  tx-power-min 11\n' +
          '  tx-power-max 17\n' +
          '  tx-power-control-thresh-v1 -67\n' +
          '  end\n' +
          '! Note: Adjust dBm min/max and thresh-v1 strictly from post-installation site survey (no universal value).',
        rollbackCommands:
          'configure terminal\n' +
          ' wireless profile rf PLANT-5G-RF\n' +
          '  no chan-width\n' +
          '  tx-power-min -10\n' +
          '  tx-power-max 30\n' +
          '  tx-power-control-thresh-v1 -60\n' +
          '  end\n' +
          ' ap dot11 5ghz rrm channel dca sensitivity high',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Over 24h post-change: Channel/Power changes dropped 42/hr -> 0 during production shifts.\n' +
          'AGV 4-way re-auth timeout alerts: 0 | Mean roam latency stable within warehouse application tolerance.',
        preventionSummary:
          'Enforce RF-profile drift monitoring in CI/automation (flag DCA interval < 6h or unconstrained TPC bounds) and bind channel/power baselines to post-deployment Ekahau/validation surveys.'
      }
    }),

    // 175. Asymmetric L3 return path bypassing stateful FW (NOT Wi-Fi root cause)
    makeScenario({
      id: 'wifi-sim-asymmetric-return-path',
      title: 'ERP HTTPS Stalls Only on Wi-Fi — Asymmetric L3 Return Path Bypasses Stateful Firewall (NOT Wi-Fi Root Cause)',
      severity: 'P2 - High',
      vendorDomain: 'Enterprise Routing & Stateful Firewall / Non-Wi-Fi Root Cause Isolation',
      stage1: {
        ticketSummary:
          'HQ staff on corporate Wi-Fi (`VLAN 220`, `10.242.20.0/24`) report internal ERP (`198.51.100.40:443`) hangs right after login, while wired desks (`VLAN 110`, `10.241.10.0/24`) work normally. Helpdesk escalated a P2 ticket blaming the C9800 controller.',
        reportedTopology:
          '`Wi-Fi Client (10.242.20.55)` -> `C9800` -> `HQ-CORE` -> `Stateful FW (198.51.100.1)` -> `DC Core (10.240.0.254)` -> `ERP (198.51.100.40)`.',
        initialConstraints:
          'Do NOT disrupt wireless clients globally; prove mathematically whether drops occur at RF/CAPWAP or downstream L3 routing/firewall state before proposing fixes.'
      },
      stage2Probes: [
        {
          id: 'wifi175-probe-wlc',
          label: 'Check client state, radio counters, and CAPWAP path on C9800',
          command:
            'show wireless client mac-address 0200.5e00.1502 detail\nshow wireless client mac-address 0200.5e00.1502 statistics',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Client State: Run | Policy: CORP-8021X | VLAN: 220 | IP: 10.242.20.55\n' +
            'Data Retries: 4% (normal office baseline) | Drops (Policy/ACL/Radio): 0\n' +
            'TX/RX Packets incrementing normally through CAPWAP into HQ-CORE SVI Vlan220.\n' +
            'Internal intranet DNS/portal in HQ (not crossing DC FW) loads instantaneously.',
          analysis:
            'High-signal isolation (+2 min MTTR): The wireless/CAPWAP layer is clean! Zero client drops, healthy retry ratio, and local HQ traffic succeeds—meaning the fault lies downstream of the WLC.'
        },
        {
          id: 'wifi175-probe-l3fw',
          label: 'Verify forward vs return routing for `10.242.20.0/24` and inspect stateful FW drops',
          command:
            'show ip route 10.242.20.0  ! (on DC Core 10.240.0.254)\nshow logging | include Deny.*TCP.*(ACK|RST).*10.242.20.55  ! (on Stateful FW)\nshow conn address 10.242.20.55  ! (on Stateful FW)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'DC Core `show ip route 10.242.20.0`: known via STATIC route -> next-hop `10.240.0.2` (direct backdoor link bypassing Stateful FW!)\n' +
            'Wired VLAN 110 (`10.241.10.0/24`): known via OSPF -> next-hop `198.51.100.1` (through Stateful FW, symmetric).\n' +
            'Stateful FW Log: `%FTD-6-106015: Deny TCP (no connection) from 10.242.20.55/54218 to 198.51.100.40/443 flags ACK`',
          analysis:
            'Root cause proven (+3 min MTTR): Classic **non-Wi-Fi asymmetric routing**! Wi-Fi forward traffic enters the stateful FW, `SYN-ACK` returns via a stale static route bypassing the FW, so the FW never completes the TCP handshake state and drops the client’s `ACK`.'
        },
        {
          id: 'wifi175-probe-wmm',
          label: 'Disable WMM and force lower 5 GHz basic rates on the corporate WLAN',
          command: 'configure terminal\n wlan CORP-8021X 1 CORP-8021X\n  no wmm',
          signal: 'low',
          mttrDeltaMin: 11,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ERP HTTPS still fails identically with `Deny TCP (no connection)` on FW.\n' +
            'Disabling WMM forced 802.11ax/ac clients down to legacy 54 Mbps max rates and broke Teams voice QoS!',
          analysis:
            'Harmful false lead (+11 min MTTR): Tuning Wi-Fi MAC/PHY settings cannot fix an asymmetric L3 static route bypassing a stateful DC firewall.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi175-hyp-1',
          label: 'NOT a Wi-Fi fault: A stale static route on the DC Core sends return traffic for Wi-Fi subnet `10.242.20.0/24` around the stateful firewall, causing `no connection` out-of-state TCP drops on `ACK`.',
          isCorrect: true,
          feedback:
            'Confirmed: Both DC Core route lookup and FW syslog prove L3 return-path asymmetry exclusively affecting VLAN 220.'
        },
        {
          id: 'wifi175-hyp-2',
          label: 'C9800 CAPWAP MTU silently dropped the ERP TLS Certificate packet.',
          isCorrect: false,
          feedback:
            'Disproved: The FW specifically logged `Deny TCP (no connection)` for the 3-way handshake `ACK`, not MTU drops.'
        },
        {
          id: 'wifi175-hyp-3',
          label: 'WLC AVC/DPI falsely classified ERP HTTPS as BitTorrent traffic.',
          isCorrect: false,
          feedback:
            'Disproved: Zero WLC policy/ACL drops occurred; packets exited CAPWAP cleanly toward `HQ-CORE`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi175-act-safe',
            label: 'Remove the stale direct static route for `10.242.20.0/24` on `DC Core` (after confirming dynamic OSPF/BGP learns the symmetric path via Stateful FW `198.51.100.1`), then verify bidirectional session state and ERP HTTPS login.',
            isSafe: true,
            feedback:
              'Correct surgical fix: Restores strict L3 symmetry through the stateful firewall without touching any wireless configuration or impacting wired VLAN 110.'
          },
          {
            id: 'wifi175-act-bypass',
            label: 'Configure an ACL on the Stateful FW allowing `no-connection` asymmetric TCP bypass globally.',
            isSafe: false,
            feedback:
              'Defeats stateful inspection security controls and masks ongoing routing drift across the enterprise!'
          },
          {
            id: 'wifi175-act-reip',
            label: 'Re-IP all HQ wireless users into wired `VLAN 110` immediately.',
            isSafe: false,
            feedback:
              'Violates wireless/wired segmentation, exhausts DHCP, and triggers an unapproved building-wide outage.'
          }
        ],
        preconditions: [
          'Confirm `show ip route 10.242.20.0` dynamic backup route via `198.51.100.1` exists in OSPF/BGP RIB/database before removing the static route.',
          'Capture baseline `show conn count` and secure Security/Routing CAB approval if deleting a DC core route.'
        ],
        riskWarning:
          'Removing a static route without verifying the replacement dynamic route via the firewall will briefly blackhole `10.242.20.0/24` traffic to the DC.',
        fixCommands:
          '! On DC Core (10.240.0.254) - IOS-XE 17.x\n' +
          'show ip ospf database | include 10.242.20\n' +
          'configure terminal\n' +
          ' no ip route 10.242.20.0 255.255.255.0 10.240.0.2\n' +
          ' end\n' +
          '! Verify symmetric route now points via Stateful FW 198.51.100.1',
        rollbackCommands:
          'configure terminal\n' +
          ' ip route 10.242.20.0 255.255.255.0 10.240.0.2 name TEMP-ROLLBACK\n' +
          ' end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'DC Core `show ip route 10.242.20.0`: via 198.51.100.1 (OSPF) [110/20].\n' +
          'Stateful FW `show conn address 10.242.20.55`: TCP flags `UIO` (bidirectional established). ERP HTTPS loads cleanly.',
        preventionSummary:
          'Audit static routes crossing firewall zones quarterly and run automated forward/reverse path symmetry assertions before deploying new wireless VLAN subnets.'
      }
    }),

    // 176. FlexConnect branch WAN outage breaks central auth, local switching OK
    makeScenario({
      id: 'wifi-sim-flex-wan-outage-local-auth',
      title: 'FlexConnect Warehouse WAN Outage Keeps Active Clients Alive but Breaks New 802.1X Logins',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9800 FlexConnect / Standalone Survivability',
      stage1: {
        ticketSummary:
          'Remote warehouse `PL-WH04` lost both MPLS/VPN paths to the HQ DC (where C9800 and ISE live). Already-connected barcode scanners keep scanning to the local WMS server (`10.244.40.20`), but freshly rebooted scanners cannot connect to the corporate `WH-8021X` SSID.',
        reportedTopology:
          '`PL-WH04` (24x `C9120AXI` FlexConnect APs, `PL-WH04-FLEX`) -> `Local Switch (VLAN 40 -> WMS 10.244.40.20)` -> `WAN Outage` -> `HQ C9800 (192.0.2.10) + ISE (192.0.2.50)`.',
        initialConstraints:
          'CRITICAL: Do NOT reboot the warehouse APs—preserving existing active local sessions keeps 60% of shipping lines operational while WAN is restored.'
      },
      stage2Probes: [
        {
          id: 'wifi176-probe-policy',
          label: 'Check cached Policy Profile and Flex Profile configuration (from HQ C9800 backup/config)',
          command:
            'show wireless tag policy detailed PL-WH04-POL\nshow wireless profile policy detailed WH-8021X-POL\nshow wireless profile flex detailed PL-WH04-FLEX',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Policy Profile `WH-8021X-POL`: Central Switching: DISABLED (Local Switching ON) | Central Authentication: ENABLED!\n' +
            'Flex Profile `PL-WH04-FLEX`: Local Auth: DISABLED | Fallback Radio/VLAN: None | Local RADIUS Server: Not configured.\n' +
            'Result: Existing sessions forward locally straight to 10.244.40.20; ANY new 802.1X EAP-TLS handshake requires HQ C9800/ISE over the dead WAN!',
          analysis:
            'High-signal design root cause (+2 min MTTR): The classic half-Flex design error—**Local Switching** was enabled without **Local Auth** (or local RADIUS survivability / secondary WAN failover), turning any WAN outage into an authentication blackout for new clients.'
        },
        {
          id: 'wifi176-probe-ap',
          label: 'Inspect AP standalone status via local SSH/console on `PL-WH04-AP02`',
          command: 'show capwap client rcb\nshow dot11 associations  ! (local AP read-only check)',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CAPWAP State: DISCOVERY (WLC 192.0.2.10 unreachable) -> FlexConnect Mode: STANDALONE.\n' +
            'Existing local associations: 11 scanners active forwarding on local VLAN 40.\n' +
            'New join attempts fail immediately with `Central Auth unavailable (no local auth configured)`.',
          analysis:
            'High-signal confirmation (+2 min MTTR): APs entered Standalone mode properly to keep already-authenticated local clients online, confirming zero AP hardware failure.'
        },
        {
          id: 'wifi176-probe-reboot',
          label: 'Power-cycle the warehouse PoE switches to force APs back into CAPWAP discovery',
          command: '! DO NOT RUN: power inline never / reload on PL-WH04 PoE switch',
          signal: 'low',
          mttrDeltaMin: 18,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Rebooting APs dropped all 11+ already-authenticated shipping scanners.\n' +
            'With WAN still down, APs cannot rejoin HQ C9800 or fetch keys -> 100% warehouse outage!',
          analysis:
            'Catastrophic mistake (+18 min MTTR): Rebooting FlexConnect APs during a WAN outage disconnects surviving local clients permanently until CAPWAP or Local Auth returns.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi176-hyp-1',
          label: 'APs run `Local Switching + Central Authentication` without FlexConnect Local Auth/local RADIUS survivability; active clients keep reaching local WMS, but new/reconnecting 802.1X clients fail during WAN outage.',
          isCorrect: true,
          feedback:
            'Confirmed: Policy profile misdesign left authentication centrally coupled to HQ C9800/ISE.'
        },
        {
          id: 'wifi176-hyp-2',
          label: 'Local warehouse DHCP server ran out of IP addresses when MPLS failed.',
          isCorrect: false,
          feedback:
            'Disproved: Clients fail during `802.1X` association/auth before DHCP even runs, and logs show `Central Auth unavailable`.'
        },
        {
          id: 'wifi176-hyp-3',
          label: 'FlexConnect Standalone mode disables all wireless radios by design during WAN loss.',
          isCorrect: false,
          feedback:
            'Disproved: Active clients remained connected and forwarded locally on VLAN 40.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi176-act-safe',
            label: 'Leave existing APs powered up; restore WAN via secondary cellular/ISP failover immediately. Once CAPWAP recovers, remediate permanently during a CAB window by enabling **FlexConnect Local Auth** (with a local site RADIUS/ISE PSN node + local EAP/PSK survivability design documented with security trade-offs) and disabling `Central Authentication`.',
            isSafe: true,
            feedback:
              'Correct resilience strategy: Protects live operations immediately during the outage and closes the architectural single point of failure permanently afterward.'
          },
          {
            id: 'wifi176-act-open',
            label: 'Push an open, unauthenticated SSID straight onto warehouse `VLAN 40` permanently.',
            isSafe: false,
            feedback:
              'Exposes WMS and plant OT VLAN 40 to unauthorized wireless access.'
          },
          {
            id: 'wifi176-act-central',
            label: 'Switch the site from `Local Switching` to `Central Switching` after WAN returns.',
            isSafe: false,
            feedback:
              'Makes future WAN outages EVEN worse—drops 100% of active local WMS sessions immediately during any WAN flap!'
          }
        ],
        preconditions: [
          'Confirm backup LTE/broadband tunnel reachability to `192.0.2.10` / `192.0.2.50` first without rebooting APs.',
          'Validate FlexConnect AP certificate/EAP-TLS or local PSN design requirements with Security Architecture before enabling Local Auth.'
        ],
        riskWarning:
          'Changing `central-auth` to `no central-auth` on a live Policy Profile triggers client re-association; always execute during an approved maintenance window.',
        fixCommands:
          '! Post-recovery permanent hardening on HQ C9800 (IOS-XE 17.12.x)\n' +
          'configure terminal\n' +
          ' wireless profile policy WH-8021X-POL\n' +
          '  shutdown\n' +
          '  no central switching\n' +
          '  no central authentication\n' +
          '  no central dhcp\n' +
          '  no shutdown\n' +
          ' wireless profile flex PL-WH04-FLEX\n' +
          '  local-auth radius-server-group LOCAL-PSN-GRP  ! Site-local RADIUS PSN / AP local-auth fallback\n' +
          '  end',
        rollbackCommands:
          'configure terminal\n' +
          ' wireless profile policy WH-8021X-POL\n' +
          '  shutdown\n' +
          '  central authentication\n' +
          '  no shutdown\n' +
          '  end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'WAN restored; simulated isolated WAN-cut lab test confirms new 802.1X client authenticates via site-local PSN/Local Auth in FlexConnect Standalone mode while reaching WMS 10.244.40.20.',
        preventionSummary:
          'Run semi-annual FlexConnect WAN-failover tabletop/chaos drills on every critical plant site ensuring Local Switching, Local Auth, and Local DHCP are aligned.'
      }
    }),

    // 177. Guest CWA fails post-login — EoUDP 16666/16667 blocked to DMZ Anchor
    makeScenario({
      id: 'wifi-sim-guest-anchor-eoudp-fail',
      title: 'Guest CWA Captive Portal Loops Post-Login — EoUDP Data Port 16667 Blocked to DMZ Anchor',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 Guest Anchor / EoUDP Mobility & Firewalling',
      stage1: {
        ticketSummary:
          'Visitors at `UK-HQ` join `CORP-GUEST`, receive an IP, load the ISE guest captive portal, accept terms, and see "Success"—then lose all Internet access and fall into a portal loop after CoA redirect.',
        reportedTopology:
          '`Foreign C9800 (10.240.10.10)` -> `DMZ Firewall` -> `DMZ Anchor C9800 (198.51.100.20)` -> `Guest Internet NAT` (New Mobility / EoUDP).',
        initialConstraints:
          'NEVER bypass the DMZ Anchor by dropping unauthenticated guests directly onto internal corporate VLANs.'
      },
      stage2Probes: [
        {
          id: 'wifi177-probe-mob',
          label: 'Inspect mobility tunnel control/data plane state on Foreign and Anchor C9800s',
          command:
            'show wireless mobility summary\nshow wireless client mac-address 0200.5e00.1704 detail | include Role|Anchor|Foreign|Policy',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Foreign C9800 `show wireless mobility summary`:\n' +
            'Peer 198.51.100.20 | Group: GUEST-DMZ | Status: **Control Path Up, Data Path Down**\n' +
            'Client 0200.5e00.1704: Mobility Role: Export Foreign | Anchor: 198.51.100.20\n' +
            'Note: Cisco C9800 New Mobility uses EoUDP: UDP 16666 (Control) and UDP 16667 (Data)!',
          analysis:
            'High-signal isolation (+2 min MTTR): The **Control Path (`UDP 16666`) is UP**, allowing initial association/handshake tracking, while the **Data Path (`UDP 16667`) is DOWN**, silently blackholing encapsulated guest payload frames!'
        },
        {
          id: 'wifi177-probe-fw',
          label: 'Check DMZ firewall hit counters and denies between `10.240.10.10` and `198.51.100.20`',
          command:
            'show access-list DMZ-WLC-IN | include 16666|16667\nshow logging | include 10.240.10.10.*198.51.100.20.*16667',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FW Rule `permit udp host 10.240.10.10 host 198.51.100.20 eq 16666` (hitcnt=14280)\n' +
            'FW Deny Log: `%FTD-4-106023: Deny udp src inside:10.240.10.10/16667 dst dmz:198.51.100.20/16667 by access-group "DMZ-WLC-IN"`\n' +
            '(Recent firewall cleanup removed UDP 16667 thinking only 16666 was needed!)',
          analysis:
            'Root cause proven (+2 min MTTR): A firewall policy cleanup dropped **UDP 16667** (EoUDP Mobility Data plane) while leaving **UDP 16666** open (and leaving local ACL redirect traffic temporarily reaching ISE).'
        },
        {
          id: 'wifi177-probe-deanchor',
          label: 'Remove the DMZ Anchor mapping so guest traffic switches locally onto the internal core',
          command: 'configure terminal\n wireless profile policy GUEST-POL\n  no export anchor',
          signal: 'low',
          mttrDeltaMin: 15,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Unauthenticated guest devices received direct L2/L3 path inside the corporate network zone!\n' +
            'SOC triggered an immediate P1 security containment incident!',
          analysis:
            'Severe security violation (+15 min MTTR): Removing the DMZ Anchor bypasses DMZ isolation and breaches guest-network segmentation policy.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi177-hyp-1',
          label: 'The DMZ firewall permits `UDP 16666` (Mobility Control = Up) but blocks `UDP 16667` (EoUDP Mobility Data = Down), blackholing anchored guest data packets post-login.',
          isCorrect: true,
          feedback:
            'Confirmed: Both C9800 mobility summary (`Data Path Down`) and DMZ FW deny logs match `UDP 16667` drops exactly.'
        },
        {
          id: 'wifi177-hyp-2',
          label: 'ISE certificate expired, preventing HTTPS redirect on the guest portal.',
          isCorrect: false,
          feedback:
            'Disproved: Guests loaded the portal and clicked Accept cleanly; failure hits only data-plane tunneling to the Anchor.'
        },
        {
          id: 'wifi177-hyp-3',
          label: 'Legacy AireOS IP Protocol 97 (EoIP) must be opened instead of UDP 16667 on C9800.',
          isCorrect: false,
          feedback:
            'Disproved: Cisco IOS-XE C9800 controllers exclusively use CAPWAP-based New Mobility over **UDP 16666/16667** (not legacy EoIP proto 97).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi177-act-safe',
            label: 'Permit bidirectional **UDP 16666 and UDP 16667** (without PAT port rewriting) between Foreign WMI (`10.240.10.10`) and DMZ Anchor WMI (`198.51.100.20`), confirm `Control and Data Path Up`, and verify full guest portal -> CoA -> Internet flow exits only via DMZ.',
            isSafe: true,
            feedback:
              'Correct fix: Restores EoUDP data-plane tunneling while keeping guest traffic strictly quarantined inside the DMZ Anchor.'
          },
          {
            id: 'wifi177-act-any',
            label: 'Permit `ip any any` between Internal Corporate zone and DMZ Anchor.',
            isSafe: false,
            feedback:
              'Overly permissive firewall rule exposing the corporate core to the DMZ.'
          },
          {
            id: 'wifi177-act-reload',
            label: 'Reload both the Foreign and Anchor C9800 controllers.',
            isSafe: false,
            feedback:
              'Causes unnecessary Wi-Fi outage without altering the firewall ACL dropping `UDP 16667`.'
          }
        ],
        preconditions: [
          'Verify exact Foreign and Anchor Wireless Management Interface (WMI) IP addresses (not Service Port IPs).',
          'Confirm no PAT translates source port `16666/16667` across the DMZ firewall.'
        ],
        riskWarning:
          'Ensure rule scope is tightly locked to host-to-host WMI IPs and exact UDP ports `16666/16667` only—never open broad subnet rules to DMZ.',
        fixCommands:
          '! On DMZ Firewall (FTD/ASA-style syntax - adjust for platform)\n' +
          'object-group service C9800-MOBILITY udp\n' +
          ' port-object eq 16666\n' +
          ' port-object eq 16667\n' +
          'access-list DMZ-WLC-IN extended permit udp host 10.240.10.10 host 198.51.100.20 object-group C9800-MOBILITY\n' +
          'access-list DMZ-WLC-OUT extended permit udp host 198.51.100.20 host 10.240.10.10 object-group C9800-MOBILITY',
        rollbackCommands:
          'no access-list DMZ-WLC-IN extended permit udp host 10.240.10.10 host 198.51.100.20 object-group C9800-MOBILITY\n' +
          'no access-list DMZ-WLC-OUT extended permit udp host 198.51.100.20 host 10.240.10.10 object-group C9800-MOBILITY',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Foreign C9800 `show wireless mobility summary`: Peer 198.51.100.20 | Status: **Up (Control and Data Path Up)**.\n' +
          'Test guest client completes CWA redirect, receives CoA, pings external DNS through DMZ NAT only, cannot reach RFC1918 corp.',
        preventionSummary:
          'Tag `UDP 16666/16667` FW rules with service-ownership metadata + synthetic canary monitoring on `show wireless mobility summary` Control/Data path state.'
      }
    }),

    // 178. L3 roam drops sessions — mobility group name mismatch / NAT break
    makeScenario({
      id: 'wifi-sim-mobility-tunnel-down-l3',
      title: 'Inter-Building L3 Roaming Drops VoIP Calls — Mobility Group Name Typo & NAT Peer Mismatch',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 L3 Mobility / Group Configuration & NAT',
      stage1: {
        ticketSummary:
          'Users walking from Building A (C9800-A) to Building B (C9800-B) keep their old IPv4 address for ~2 seconds, then VoIP/VDI sessions freeze and clients force a full re-DHCP. Intra-building roaming works flawlessly.',
        reportedTopology:
          '`C9800-A (10.241.10.10, MAC f4bd.9e00.a001)` <-> `NAT Edge (203.0.113.20)` <-> `C9800-B (10.242.10.10, MAC f4bd.9e00.b002)`.',
        initialConstraints:
          'Do NOT reparent Building B APs onto C9800-A (exceeds WAN RTT/HA limits); repair the mobility peer tunnel cleanly.'
      },
      stage2Probes: [
        {
          id: 'wifi178-probe-mobsum',
          label: 'Compare `show wireless mobility summary` on both C9800-A and C9800-B',
          command:
            'show wireless mobility summary\nshow wireless mobility peer all  ! (run on both C9800-A and C9800-B)',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-A Local Group: `EMEA-CAMPUS`\n' +
            '  Peer 10.242.10.10 | Configured Group: `EMEA_CAMPUS` (underscore typo!) | Public IP: N/A | Status: **Control and Data Path Down**\n' +
            'C9800-B Local Group: `EMEA-CAMPUS` | Seen incoming source IP: `203.0.113.20` (1:1 NAT active after recent edge cutover!)\n' +
            'Mismatch causes L3 Anchor/Foreign tunnel handoff failure on every inter-building roam.',
          analysis:
            'High-signal isolation (+2 min MTTR): Dual mobility peer defect—a case/punctuation typo (`EMEA_CAMPUS` vs `EMEA-CAMPUS`) PLUS missing `public-ip 203.0.113.20` entry after NAT edge cutover prevents the mobility tunnel from establishing.'
        },
        {
          id: 'wifi178-probe-logs',
          label: 'Check mobility error counters and client roam trace logs',
          command: 'show logging | include MOBILITY|PEER|GROUP\nshow wireless stats mobility',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '%MOBILITY-4-PEER_DOWN: Peer f4bd.9e00.b002 (10.242.10.10) Control Path Down (Group mismatch / Unknown source 203.0.113.20)\n' +
            'Mobility L3 Anchor Requests Failed: 314 | Same-controller L2 roams: 100% Success.',
          analysis:
            'High-signal corroboration (+2 min MTTR): Explains why stationary and intra-building clients never drop while every Building A <-> B walk breaks sessions.'
        },
        {
          id: 'wifi178-probe-reparent',
          label: 'Point all Building B APs directly at C9800-A to eliminate mobility peering',
          command: '! DO NOT RUN: ap primary-base C9800-A 10.241.10.10 across high-latency WAN',
          signal: 'low',
          mttrDeltaMin: 16,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Exceeds AP count license capacity on C9800-A and forces all Building B traffic over WAN; APs queued in Join storm!',
          analysis:
            'Architectural mistake (+16 min MTTR): Eliminating mobility peering instead of fixing the peer entry breaks capacity, licensing, and local failure-domain isolation.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi178-hyp-1',
          label: 'Mobility peer config typo (`EMEA_CAMPUS` vs `EMEA-CAMPUS`) combined with missing NAT `public-ip` mapping keeps `Control/Data Path Down`, breaking L3 Anchor/Foreign roaming across buildings.',
          isCorrect: true,
          feedback:
            'Confirmed: Both controllers disagree on peer group string and NAT-translated source IP.'
        },
        {
          id: 'wifi178-hyp-2',
          label: '802.11r Fast Transition (FT) is incompatible with L3 roaming on Catalyst 9800.',
          isCorrect: false,
          feedback:
            'Disproved: The mobility tunnel itself is `Down` even before client FT/PMK handoff can execute.'
        },
        {
          id: 'wifi178-hyp-3',
          label: 'DHCP snooping is blocking intra-building ARP requests.',
          isCorrect: false,
          feedback:
            'Disproved: Intra-building L2 roaming and stationary clients work 100% cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi178-act-safe',
            label: 'Delete the mistyped peer entry and re-add it with the exact case-sensitive group name (`EMEA-CAMPUS`), peer MAC, private IP, and `public-ip` (if 1:1 NAT cannot be bypassed), matching symmetrically on both controllers; verify `Control and Data Path Up` and run a live L3 walk test.',
            isSafe: true,
            feedback:
              'Correct fix: Brings up encrypted EoUDP mobility control and data planes cleanly with zero downtime to stationary clients.'
          },
          {
            id: 'wifi178-act-samevlan',
            label: 'Stretch Building A user VLAN across Building B WAN links via emergency L2 tunnel.',
            isSafe: false,
            feedback:
              'Extends broadcast failure domains across buildings and ignores the broken mobility peering.'
          },
          {
            id: 'wifi178-act-disable-mob',
            label: 'Disable mobility group peers and instruct users to turn Wi-Fi off/on between buildings.',
            isSafe: false,
            feedback:
              'Degrades enterprise roaming SLA and breaks active VoIP calls.'
          }
        ],
        preconditions: [
          'Record exact mobility MAC addresses (`show wireless mobility summary`) and WMI IPs on both C9800s.',
          'Confirm preferred design avoids NAT between campus WLCs whenever routing permits; only use `public-ip` with documented 1:1 static NAT + `UDP 16666/16667`.'
        ],
        riskWarning:
          'Editing a mobility group name globally resets active mobility tunnels briefly; update only the mistyped member entry first whenever Local Group already matches standard.',
        fixCommands:
          '! On C9800-A (IOS-XE 17.12.x) - fix mistyped peer & add NAT public-ip mapping\n' +
          'configure terminal\n' +
          ' no wireless mobility group member mac-address f4bd.9e00.b002\n' +
          ' wireless mobility group member mac-address f4bd.9e00.b002 ip 10.242.10.10 public-ip 203.0.113.20 group EMEA-CAMPUS\n' +
          ' end\n' +
          '! Ensure mirror entry exists on C9800-B (exact MAC/IP/public-ip/group `EMEA-CAMPUS`)',
        rollbackCommands:
          'configure terminal\n' +
          ' no wireless mobility group member mac-address f4bd.9e00.b002\n' +
          ' end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-A/B `show wireless mobility summary`: Peer status **Up (Control and Data Path Up)**.\n' +
          'Walk test A -> B: VoIP call stays connected with zero dropped RTP; client retains IPv4 via Anchor/Foreign roles.',
        preventionSummary:
          'Generate mobility peer configs via Infrastructure-as-Code templates (single source of truth for group names, MACs, and NAT mappings) and alert on `Peer Down` SNMP traps.'
      }
    }),

    // 179. C9800 HA SSO split/failover drops APs — RMI gateway unreachable
    makeScenario({
      id: 'wifi-sim-ha-sso-switchover-rmi',
      title: 'C9800 HA SSO Switchover Drops 180 APs — Missing Trunk VLAN Leaves New Active RMI Gateway Unreachable',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9800 High Availability SSO / RMI Gateway Monitoring',
      stage1: {
        ticketSummary:
          'During a planned Active C9800-40 reload, Standby (`Chassis 2`) promoted to Active, yet all 180 campus APs dropped off and entered a `Discovery/Join` loop. CLI access works only via serial console / Service Port.',
        reportedTopology:
          '`C9800-40 HA Pair` (`WMI/VIP: 10.240.200.10`, `RMI-1: 10.240.200.11`, `RMI-2: 10.240.200.12`, `VLAN 200`) -> `Direct RP Link` + `Distribution Switch Po1/Po2`.',
        initialConstraints:
          'NEVER pull or shut the direct Redundancy Port (`RP`) link while troubleshooting—doing so risks dual-active split-brain!'
      },
      stage2Probes: [
        {
          id: 'wifi179-probe-rmi',
          label: 'Inspect HA redundancy state, RMI gateway reachability, and switchover history',
          command:
            'show chassis rmi\nshow redundancy states\nshow redundancy switchover history',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Chassis 2 (Active): RMI-IP `10.240.200.12` | Gateway `10.240.200.1`: **UNREACHABLE!**\n' +
            'Chassis 1 (Booting/Standby): RMI-IP `10.240.200.11` | RP Communications: Up\n' +
            'Gateway Monitoring = Enabled (interval 8s) | Last Event: Active RMI gateway check failed (ARP + ICMP lost).',
          analysis:
            'High-signal isolation (+2 min MTTR): The HA SSO state machine succeeded over the direct RP link, **but the newly Active Chassis 2 cannot reach its default gateway on Wireless Management VLAN 200!**'
        },
        {
          id: 'wifi179-probe-trunk',
          label: 'Check upstream distribution switch trunk VLAN list facing Chassis 2 (`Po2`) vs Chassis 1 (`Po1`)',
          command:
            'show interfaces trunk | include Po1|Po2\nshow etherchannel summary\nshow running-config interface Port-channel2',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Port-channel1 (Chassis 1): Allowed VLANs `10,200,220` | Status: SU (Up)\n' +
            'Port-channel2 (Chassis 2): Allowed VLANs `10,220` (**VLAN 200 WMI/RMI pruned by recent trunk template push!**)\n' +
            'Service Port (VLAN 10) kept working, masking the missing VLAN 200 until Chassis 2 became Active!',
          analysis:
            'Root cause proven (+2 min MTTR): Asymmetric trunk configuration left `Chassis 2` blind on Wireless Management `VLAN 200`, breaking CAPWAP AP joins and RMI gateway tracking during failover.'
        },
        {
          id: 'wifi179-probe-rp',
          label: 'Disconnect/shut the HA RP link to "force Chassis 2 to reset itself"',
          command: '! DO NOT RUN: shutdown on RP link / unplug HA cable',
          signal: 'low',
          mttrDeltaMin: 20,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Severing RP while Chassis 1 came online risked dual-active WMI IP conflict (`10.240.200.10`), causing duplicate-IP ARP storms and dropping recovery visibility!',
          analysis:
            'Critical hazard (+20 min MTTR): Disconnecting the RP link during an RMI/trunk fault creates split-brain risk without restoring missing `VLAN 200` on `Port-channel2`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi179-hyp-1',
          label: 'Distribution switch `Port-channel2` facing Chassis 2 is missing `VLAN 200` (WMI/RMI), causing Active Chassis 2 to fail RMI gateway reachability and drop all AP CAPWAP tunnels.',
          isCorrect: true,
          feedback:
            'Confirmed: Exact VLAN parity mismatch between `Po1` (`10,200,220`) and `Po2` (`10,220`) matches `show chassis rmi` `UNREACHABLE`.'
        },
        {
          id: 'wifi179-hyp-2',
          label: 'IOS-XE SSO cannot preserve AP sessions during a controlled switchover.',
          isCorrect: false,
          feedback:
            'Disproved: C9800 HA SSO preserves AP sessions natively when both chassis share identical L2/VLAN/MTU uplink parity.'
        },
        {
          id: 'wifi179-hyp-3',
          label: 'The Service Port (`VLAN 10`) IP address conflicted with the default gateway.',
          isCorrect: false,
          feedback:
            'Disproved: Service Port CLI access worked continuously; only `VLAN 200` was missing on `Po2`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi179-act-safe',
            label: 'Add missing `VLAN 200` to `Port-channel2` (`switchport trunk allowed vlan add 200`, verifying matching native VLAN/MTU/LACP with `Po1`), confirm `show chassis rmi` shows both chassis `REACHABLE`, and verify APs rejoin cleanly before scheduling a validation switchover.',
            isSafe: true,
            feedback:
              'Correct surgical recovery: Restores uplink parity non-disruptively, brings Active RMI back online immediately, and allows all 180 APs to re-establish CAPWAP.'
          },
          {
            id: 'wifi179-act-disable-gw',
            label: 'Run `no management gateway-failover enable` permanently to ignore RMI errors.',
            isSafe: false,
            feedback:
              'Silences the alarm while leaving Chassis 2 totally unable to pass CAPWAP traffic!'
          },
          {
            id: 'wifi179-act-overwrite',
            label: 'Replace `switchport trunk allowed vlan add 200` with `switchport trunk allowed vlan 200` (forgetting `add` keyword).',
            isSafe: false,
            feedback:
              'Overwrites and prunes `VLAN 10` and `VLAN 220` from the trunk, causing a wider management/data outage!'
          }
        ],
        preconditions: [
          'Always use `add` keyword (`switchport trunk allowed vlan add 200`) on production trunks so existing VLANs are never overwritten.',
          'Capture running-config of both `Po1` and `Po2` to verify complete VLAN, MTU, and LACP parity.'
        ],
        riskWarning:
          'Never trigger a manual HA switchover while `show chassis rmi` reports either chassis gateway as `UNREACHABLE`.',
        fixCommands:
          '! On Distribution Switch (IOS-XE 17.x) - restore exact VLAN parity on Po2\n' +
          'configure terminal\n' +
          ' interface Port-channel2\n' +
          '  switchport trunk allowed vlan add 200\n' +
          '  end\n' +
          '! Verify on C9800 HA Pair:\n' +
          'show chassis rmi\n' +
          'show redundancy states\n' +
          'show ap summary | count Registered',
        rollbackCommands:
          '! Only if unexpected L2 loop appears (confirm alternative Active path first!)\n' +
          'configure terminal\n' +
          ' interface Port-channel2\n' +
          '  switchport trunk allowed vlan remove 200\n' +
          '  end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800 `show chassis rmi`: Chassis 1 (Standby Hot) = `REACHABLE` | Chassis 2 (Active) = `REACHABLE`.\n' +
          '180/180 APs rejoined `Registered` within 90 seconds; zero packet loss on SP/WMI.',
        preventionSummary:
          'Include automated HA uplink VLAN/MTU/LACP diff compliance checks and pre-switchover `show chassis rmi` gating in every quarterly DR failover runbook.'
      }
    }),

    // 180. New laptops see 5 GHz only — missing 6 GHz RNR/WPA3/PMF driver support
    makeScenario({
      id: 'wifi-sim-wifi6e-driver-wpa3-compat',
      title: 'New Wi-Fi 6E Laptops Associate Only on 5 GHz — Outdated OEM Driver & Missing WPA3/H2E/PMF Profile',
      severity: 'P3 - Medium',
      vendorDomain: 'Cisco Catalyst 9136 Wi-Fi 6E / Endpoint Driver & WPA3-SAE H2E',
      stage1: {
        ticketSummary:
          'After deploying `Catalyst 9136` Wi-Fi 6E APs, newly issued Windows 11 corporate laptops connect only on `5 GHz`, while test MacBooks and iPhones connect seamlessly on `6 GHz`. Desktop Support claims "the C9136 6 GHz radios are faulty."',
        reportedTopology:
          '`C9800-CL` (`IOS-XE 17.12.x`) + `C9136I` APs broadcasting `CORP-WIFI6E` (`WPA3-SAE` H2E / `802.1X+PMF` + `RNR` on 2.4/5 GHz, PSC channels `37, 53, 69`).',
        initialConstraints:
          'IEEE 802.11ax 6 GHz REQUIRES WPA3 + PMF; do NOT attempt to downgrade 6 GHz security to WPA2.'
      },
      stage2Probes: [
        {
          id: 'wifi180-probe-wlc',
          label: 'Verify 6 GHz radio operational state, PSC channels, RNR, and test client attachment',
          command:
            'show ap dot11 6ghz summary\nshow wlan name CORP-WIFI6E | include Security|WPA3|PMF|SAE|RNR\nshow wireless client summary | include 6GHz',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '6 GHz Radios: 12/12 UP/Enabled | Channels: 37, 53, 69 (PSC enabled) | Country: GB\n' +
            'WLAN CORP-WIFI6E: Security `WPA3` | PMF: `Required` | SAE H2E: `Enabled` | 6 GHz RNR advertisement in 5 GHz beacons: `ON`\n' +
            'Active 6 GHz Clients: 9 (macOS/iOS devices running cleanly in `Run` state).',
          analysis:
            'High-signal isolation (+2 min MTTR): The C9136 `6 GHz` radios, PSC discovery, RNR beacons, and WPA3/PMF policy are 100% healthy—proven by Mac/iOS clients actively passing traffic on `6 GHz`.'
        },
        {
          id: 'wifi180-probe-win',
          label: 'Inspect Windows 11 NIC driver version, radio capabilities, and WLAN GPO profile',
          command:
            'netsh wlan show drivers\nnetsh wlan show profiles name="CORP-WIFI6E" key=clear\nnetsh wlan show wlanreport',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'NIC Driver: OEM Bundle `22.40.x` (pre-6 GHz regulatory update; `6 GHz` radio type NOT listed under supported bands!)\n' +
            'WLAN GPO Profile: Authentication forced to `WPA2-Enterprise` (no `WPA3-Enterprise` / `SAE H2E` / `PMF Required` enabled!).\n' +
            'Note: Exact minimum driver version depends on NIC chipset vendor, OS build, and regulatory country code.',
          analysis:
            'Root cause proven (+2 min MTTR): Classic endpoint readiness gap—both the outdated OEM Wi-Fi 6E driver AND legacy `WPA2`-only GPO profile prevent the laptops from discovering/associating on `6 GHz`.'
        },
        {
          id: 'wifi180-probe-downgrade',
          label: 'Attempt to disable WPA3 and PMF on the 6 GHz WLAN so legacy profiles match',
          command: 'configure terminal\n wlan CORP-WIFI6E 10 CORP-WIFI6E\n  no security pmf',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '% Error: PMF Required and WPA3/OWE security are mandatory for 6 GHz band operation (IEEE 802.11ax / Wi-Fi Alliance compliance).\n' +
            'Command rejected; zero change to affected Windows laptops.',
          analysis:
            'Invalid workaround (+10 min MTTR): The 6 GHz specification strictly forbids WPA2/non-PMF operation; endpoints must be updated.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi180-hyp-1',
          label: 'The C9136 6 GHz infrastructure works properly; Windows 11 laptops lack an updated OEM 6 GHz-capable Wi-Fi driver and carry a legacy `WPA2`-only GPO profile incompatible with mandatory 6 GHz `WPA3/PMF`.',
          isCorrect: true,
          feedback:
            'Confirmed: Non-Windows clients already operate on 6 GHz while `netsh` proves the laptop driver/profile gap.'
        },
        {
          id: 'wifi180-hyp-2',
          label: 'Catalyst 9136 6 GHz radios dropped to disabled because of PoE++ power failure.',
          isCorrect: false,
          feedback:
            'Disproved: `show ap dot11 6ghz summary` confirms `12/12 UP/Enabled` with 9 active clients.'
        },
        {
          id: 'wifi180-hyp-3',
          label: 'Windows 11 never supports 6 GHz under any driver version.',
          isCorrect: false,
          feedback:
            'Disproved: Updated OEM drivers with proper regulatory domain + WPA3/PMF supplicant profiles support 6 GHz natively.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi180-act-safe',
            label: 'Pilot the vendor-validated Wi-Fi 6E OEM driver + updated Intune/GPO supplicant profile (`WPA3` + `PMF Required` + `H2E` where PSK/SAE is used) on 5 laptops first, confirm 6 GHz association and roaming between `5/6 GHz`, then stage fleet deployment while keeping `5 GHz` dual-band SSID fallback active.',
            isSafe: true,
            feedback:
              'Correct rollout: Maintains mandatory 6 GHz security compliance and minimizes fleet regression risk via canary pilot.'
          },
          {
            id: 'wifi180-act-disable-5g',
            label: 'Disable `5 GHz` radios across the entire building to force laptops onto `6 GHz`.',
            isSafe: false,
            feedback:
              'Disconnects every non-6E or unpatched laptop completely!'
          },
          {
            id: 'wifi180-act-rma',
            label: 'Open an RMA ticket to replace all 12 Catalyst 9136 APs.',
            isSafe: false,
            feedback:
              'Unnecessary hardware replacement; APs are functioning normally.'
          }
        ],
        preconditions: [
          'Verify regulatory country code parity (`GB`/`DE`/`US`) between WLC AP groups and Windows OEM driver regulatory tables.',
          'Validate corporate PKI/ISE RADIUS supports `WPA3-Enterprise` (`PMF Required`) or transition profile cleanly before mass GPO push.'
        ],
        riskWarning:
          'Never force `PMF Required` globally on legacy SSIDs that still host older IoT/scanner devices lacking 802.11w support—use a dedicated or validated transitional rollout strategy.',
        fixCommands:
          '! Verification on C9800 (IOS-XE 17.12.x) after pilot laptop updates\n' +
          'show wlan name CORP-WIFI6E\n' +
          'show wireless client summary | include 6GHz\n' +
          '! Endpoint check (Windows 11 Admin PowerShell):\n' +
          'netsh wlan show drivers | Select-String "Radio types|Driver|Version"\n' +
          'netsh wlan show interfaces | Select-String "Band|Channel|Authentication|Cipher"',
        rollbackCommands:
          '! Roll back pilot GPO/Intune profile assignment or revert OEM driver package via Intune if instability occurs;\n' +
          '! Dual-band 5 GHz SSID remains intact throughout pilot.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Pilot 5/5 Windows 11 laptops updated -> `Radio types supported: 802.11ax`, connected on `6 GHz` ch 37 (`WPA3-Enterprise / GCMP-256 / PMF`).\n' +
          'Zero impact to existing 5 GHz legacy clients.',
        preventionSummary:
          'Include Wi-Fi 6E driver baseline, regulatory domain validation, and WPA3/PMF profile verification inside every new laptop hardware acceptance checklist.'
      }
    }),

    // 181. Users blame "Wi-Fi dead" — access-layer STP TCN loop! (NOT Wi-Fi root cause)
    makeScenario({
      id: 'wifi-sim-switch-loop-stp-tcn-blame',
      title: 'Two Floors Claim "Wi-Fi Is Dead" — Unmanaged Desk-Switch STP TCN Loop (NOT Wi-Fi Root Cause)',
      severity: 'P1 - Critical',
      vendorDomain: 'Campus Access Switching / STP Loop Isolation (Non-Wi-Fi Root Cause)',
      stage1: {
        ticketSummary:
          'Floors 2 and 3 escalate a P1 outage: "Wi-Fi completely died — spinning wheel, no gateway, Teams calls cut off." NOC immediately blames the C9800 wireless controller.',
        reportedTopology:
          '`IDF-2A (C9300-48P Stack)` -> APs (`Gi1/0/1–10`) + User wall jacks (`Gi1/0/11–48`) -> `CORE`.',
        initialConstraints:
          'Do NOT reload the C9800 controller or reset building APs—first verify whether wired ports on the same IDF are affected.'
      },
      stage2Probes: [
        {
          id: 'wifi181-probe-scope',
          label: 'Compare affected APs and wired users across all floors on C9800',
          command:
            'show ap summary | include FL1|FL2|FL3\nshow wireless client summary',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Floor 1 APs (`IDF-1A`): 14/14 Registered, 0 flaps, clients healthy.\n' +
            'Floors 2 & 3 APs (`IDF-2A`): 11/16 flapping CAPWAP; simultaneous tickets arrived from **wired VoIP desk phones & PCs on `IDF-2A`**!',
          analysis:
            'High-signal scoping (+2 min MTTR): Fault is confined to a single access switch stack (`IDF-2A`) affecting **both wired and wireless**—eliminating the C9800 controller immediately!'
        },
        {
          id: 'wifi181-probe-stp',
          label: 'Inspect STP TCN counters, MAC table churn, and switch CPU on `IDF-2A`',
          command:
            'show spanning-tree vlan 210 detail | include Number of topology|from\nshow logging | include STP|BPDU|FLAP\nshow processes cpu sorted | head 10',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'VLAN 210: `Number of topology changes 4820 last change occurred 00:00:02 ago from GigabitEthernet1/0/22`!\n' +
            'Port `Gi1/0/22` (Conf Room B wall jack): `BPDU Guard: Disabled`, Storm Control: None.\n' +
            'Switch CPU: 91% (ARP/MAC table flushing continuously from a looped mini-switch!).',
          analysis:
            'Root cause proven (+2 min MTTR): **NOT a Wi-Fi fault!** An unmanaged mini-switch with a patch loop plugged into conference room jack `Gi1/0/22` is flooding STP TCNs and starving the switch stack CPU/forwarding plane.'
        },
        {
          id: 'wifi181-probe-wlc-reload',
          label: 'Reload the C9800 controller to "reset CAPWAP tunnels for Floors 2 & 3"',
          command: '! DO NOT RUN: reload on C9800',
          signal: 'low',
          mttrDeltaMin: 18,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Reloaded C9800 knocked out healthy Floor 1, 4, and 5 wireless for 8 minutes while the STP loop on `IDF-2A Gi1/0/22` continued crushing Floors 2 & 3!',
          analysis:
            'Severe blast-radius expansion (+18 min MTTR): Reloading an innocent WLC never stops an L2 loop on an access switch stack.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi181-hyp-1',
          label: 'NOT a Wi-Fi fault: An access-layer L2 loop on `IDF-2A Gi1/0/22` (missing BPDU Guard) generates thousands of STP TCNs, flushing MAC tables and saturating CPU for both wired and AP ports.',
          isCorrect: true,
          feedback:
            'Confirmed: `show spanning-tree detail` directly implicates `Gi1/0/22` while healthy floors prove C9800 is innocent.'
        },
        {
          id: 'wifi181-hyp-2',
          label: '5 GHz radar DFS events disconnected every AP on Floors 2 & 3 simultaneously.',
          isCorrect: false,
          feedback:
            'Disproved: DFS radar never breaks wired desk phones or triggers 4,820 STP TCNs on `Gi1/0/22`.'
        },
        {
          id: 'wifi181-hyp-3',
          label: 'DHCP server exhausted leases for the entire campus.',
          isCorrect: false,
          feedback:
            'Disproved: Floor 1 remained completely unaffected and MAC flapping tracks strictly to `Gi1/0/22`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi181-act-safe',
            label: 'Confirm `Gi1/0/22` is a conference-room user access port (not an uplink/AP), `shutdown` `Gi1/0/22` immediately, verify STP TCN count freezes and switch CPU drops, dispatch facilities to remove the looped unmanaged switch, then deploy **BPDU Guard + Storm Control** standardization across user access ports.',
            isSafe: true,
            feedback:
              'Correct surgical containment: Stops the L2 loop instantly in seconds with zero impact on healthy floors.'
          },
          {
            id: 'wifi181-act-stp-off',
            label: 'Disable Spanning Tree (`no spanning-tree vlan 210`) on `IDF-2A`.',
            isSafe: false,
            feedback:
              'Turns a throttled TCN storm into an unmitigated broadcast storm that crashes the entire core!'
          },
          {
            id: 'wifi181-act-ap-reset',
            label: 'Bounce PoE on all AP ports (`Gi1/0/1–10`) while leaving `Gi1/0/22` enabled.',
            isSafe: false,
            feedback:
              'Leaves the looped wall jack actively destroying switch forwarding!'
          }
        ],
        preconditions: [
          'Verify `Gi1/0/22` description / CDP / LLDP neighbor confirms it is NOT a distribution uplink or critical server.',
          'Check `show spanning-tree vlan 210` root bridge identity before re-enabling ports later.'
        ],
        riskWarning:
          'Never shut down a port identified as the active root port or EtherChannel uplink—double-check `show cdp neighbors` / `show interfaces status` first.',
        fixCommands:
          '! On IDF-2A (C9300 IOS-XE 17.x) - Immediate containment\n' +
          'show interfaces Gi1/0/22 status\n' +
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/22\n' +
          '  shutdown\n' +
          '  description DISABLED-LOOP-INCIDENT-CHECK-PHYSICALLY\n' +
          '  end\n' +
          '! Post-incident hardening template for user wall jacks (NOT switch uplinks!):\n' +
          'configure terminal\n' +
          ' spanning-tree portfast edge bpduguard default\n' +
          ' errdisable recovery cause bpduguard\n' +
          ' errdisable recovery interval 300',
        rollbackCommands:
          '! ONLY after physically removing the looped unmanaged switch from the wall jack:\n' +
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/22\n' +
          '  no shutdown\n' +
          '  end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'IDF-2A CPU: 91% -> 14% | STP TCN delta over 5 min: 0 | MAC table stabilized.\n' +
          'All 16/16 APs on Floors 2 & 3 returned `Registered`; wired VoIP and wireless clients recovered.',
        preventionSummary:
          'Enforce `BPDU Guard`, `Root Guard` on downlinks, `Storm Control`, and 802.1X/MAB single-host/multi-auth port policies via Catalyst Center access-port templates.'
      }
    }),

    // 182. "Wi-Fi disconnects randomly" — firewall NAT port exhaustion! (NOT Wi-Fi root cause)
    makeScenario({
      id: 'wifi-sim-fw-nat-pool-exhaust-blame',
      title: 'Peak-Hour "Wi-Fi Drops" Trace to Firewall PAT Port Exhaustion (NOT Wi-Fi Root Cause)',
      severity: 'P2 - High',
      vendorDomain: 'Perimeter Firewall NAT/PAT Engineering / Non-Wi-Fi Root Cause Isolation',
      stage1: {
        ticketSummary:
          'Every weekday 09:00–10:30, ~600 wireless HQ users report "Wi-Fi disconnects randomly — full signal bars, web pages hang, Slack drops, then works 30 seconds later." Helpdesk blames AP overload.',
        reportedTopology:
          '`Corporate Wi-Fi (VLAN 220, 10.242.20.0/22)` -> `HQ-CORE` -> `Perimeter FW (Single Egress PAT IP: 203.0.113.10)` -> `Internet/SaaS`.',
        initialConstraints:
          'Avoid risky RF power/channel tweaks during morning peak; verify whether internal corporate apps drop alongside Internet SaaS.'
      },
      stage2Probes: [
        {
          id: 'wifi182-probe-wlc',
          label: 'Inspect WLC client churn, airtime utilization, and internal vs SaaS symptoms',
          command:
            'show wireless client summary\nshow ap dot11 5ghz summary | include AP|Util|Clients\nshow wireless stats client delete',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Associated clients steady at 602 | Client deauth/delete spike: **0**!\n' +
            '5 GHz Channel Utilization: 18–31% across open office (clean airtime baseline).\n' +
            'Key clue: **Internal apps (`10.x.x.x` ERP/intranet/file shares) keep working flawlessly** during the hang!',
          analysis:
            'High-signal isolation (+2 min MTTR): Full RF bars, zero disassociations, healthy airtime, AND unaffected internal RFC1918 traffic strongly rule out Wi-Fi and point directly at Internet egress/proxy/NAT.'
        },
        {
          id: 'wifi182-probe-fw',
          label: 'Check perimeter firewall PAT translation count and port-exhaustion logs',
          command:
            'show xlate count\nshow nat pool detail\nshow logging | include 202010|NAT|port.*exhaust',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'PAT Address `203.0.113.10` (mapped to Corporate Wi-Fi VLAN 220): **64,512 / 64,512 TCP+UDP ports IN USE (100%)**!\n' +
            'Log: `%FTD-3-202010: PAT pool exhausted. Unable to create TCP connection from inside:10.242.20.x to outside:198.51.100.80/443`\n' +
            '(Wired VLAN uses a separate `/28` NAT pool and never exhausts!)',
          analysis:
            'Root cause proven (+2 min MTTR): **NOT a Wi-Fi fault!** Modern browsers opening parallel HTTP/2, QUIC (`UDP 443`), and SaaS telemetry tabs consume >100 ephemeral ports per user, saturating a single public IPv4 PAT address during morning login peak.'
        },
        {
          id: 'wifi182-probe-txpwr',
          label: 'Boost all AP 5 GHz TX power to maximum and shorten client idle timeout to 60s',
          command: '! DO NOT RUN: ap dot11 5ghz txpower max + idle-timeout 60',
          signal: 'low',
          mttrDeltaMin: 12,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Higher TX power degraded roaming/CCI; aggressive 60s idle timeout kicked quiet clients off the APs.\n' +
            'Firewall PAT table remained 100% saturated with `%FTD-3-202010`!',
          analysis:
            'Harmful deflection (+12 min MTTR): Adjusting wireless radio timers never adds a single ephemeral TCP/UDP port on the perimeter firewall.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi182-hyp-1',
          label: 'NOT a Wi-Fi fault: The Corporate Wi-Fi VLAN maps to a single egress PAT IPv4 address (`203.0.113.10`), exhausting ephemeral ports during morning SaaS peaks and dropping new outbound connections.',
          isCorrect: true,
          feedback:
            'Confirmed: Firewall `show xlate count` (100%) + `%FTD-3-202010` explain why Internet stalls while internal RFC1918 apps stay up.'
        },
        {
          id: 'wifi182-hyp-2',
          label: '5 GHz AP channel utilization hit 100% from 600 clients.',
          isCorrect: false,
          feedback:
            'Disproved: Measured airtime stayed at 18–31% with zero association drops.'
        },
        {
          id: 'wifi182-hyp-3',
          label: 'The DHCP server ran out of private addresses on `10.242.20.0/22`.',
          isCorrect: false,
          feedback:
            'Disproved: `/22` holds ~1,020 hosts (602 active), and clients already held valid leases while reaching internal apps.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi182-act-safe',
            label: 'Expand the Wi-Fi egress NAT/PAT pool using ISP-routed public IPv4 addresses (e.g., `/29` or `/28` block with confirmed return routing), review stale `UDP/TCP` timeout timers carefully, and add monitoring alerts at `70%` PAT utilization.',
            isSafe: true,
            feedback:
              'Correct scalable fix: Multiplies available ephemeral port headroom immediately with zero wireless disruption.'
          },
          {
            id: 'wifi182-act-kill-quic',
            label: 'Drop all outbound `TCP 443` traffic intermittently to force browsers to back off.',
            isSafe: false,
            feedback:
              'Self-inflicted Internet outage degrading user productivity.'
          },
          {
            id: 'wifi182-act-wifi-reboot',
            label: 'Perform rolling reboots of all floor APs at 09:30 AM daily.',
            isSafe: false,
            feedback:
              'Only kicks users off temporarily before they slam the exact same single PAT IP again!'
          }
        ],
        preconditions: [
          'Confirm ISP routes/advertises the additional public IPv4 pool block (`203.0.113.16/29` lab example) cleanly to the perimeter firewall.',
          'Validate SaaS/bank allowlists if external partners whitelist only `203.0.113.10` (retain pinned egress exception if required!).'
        ],
        riskWarning:
          'Modifying active NAT pool rules can briefly reset existing flows if configured carelessly—test partner IP-allowlist dependencies before broadening source NAT.',
        fixCommands:
          '! Perimeter Firewall (FTD/ASA-style syntax; verify ISP return routing first!)\n' +
          'object network WIFI-PAT-POOL\n' +
          ' range 203.0.113.10 203.0.113.15\n' +
          'nat (inside,outside) after-auto source dynamic WIFI-VLAN220 pat-pool WIFI-PAT-POOL flat round-robin\n' +
          '! Note: Check partner IP allowlists before shifting egress IP away from .10',
        rollbackCommands:
          'object network WIFI-PAT-POOL\n' +
          ' host 203.0.113.10\n' +
          '! Reverts NAT pool to single IP (during low traffic only if pool routing issue occurs)',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Next morning 09:30 peak: 64,512 -> ~17% utilization across 6-IP PAT pool (~387,000 ephemeral ports total).\n' +
          '`%FTD-3-202010` count: 0 | Zero SaaS/Slack stalls reported.',
        preventionSummary:
          'Size NAT/PAT pools explicitly for modern SaaS/HTTP3/QUIC port density (monitor peak xlate/port utilization weekly) and evaluate IPv6 dual-stack offload where ISP/apps support it.'
      }
    }),

    // 183. ERP times out only on Wi-Fi — IPsec tunnel MSS/PMTUD! (NOT Wi-Fi root cause)
    makeScenario({
      id: 'wifi-sim-app-tls-mtu-drop-blame',
      title: 'Branch ERP TLS Handshake Times Out — IPsec Tunnel MSS/PMTUD Blackhole (NOT Wi-Fi Root Cause)',
      severity: 'P2 - High',
      vendorDomain: 'WAN IPsec / TCP MSS & PMTUD Troubleshooting (Non-Wi-Fi Root Cause)',
      stage1: {
        ticketSummary:
          'Branch `ES-BR02` Wi-Fi users report internal cloud ERP (`198.51.100.40:443`) hangs on `TLS handshake` / `ERR_CONNECTION_RESET` right after entering credentials. Small `32-byte` ICMP pings succeed in `12 ms`! Helpdesk blames "Wi-Fi dropping large frames."',
        reportedTopology:
          '`ES-BR02 FlexConnect AP` -> `Branch VLAN 50` -> `Branch Router (Tunnel10 IPsec, MTU 1400)` -> `DC Hub` -> `ERP (198.51.100.40)`.',
        initialConstraints:
          'Verify wired parity on Branch VLAN 50 before modifying any AP or C9800 CAPWAP MTU settings.'
      },
      stage2Probes: [
        {
          id: 'wifi183-probe-parity',
          label: 'Check Wi-Fi radio health AND test the exact ERP HTTPS flow from a wired laptop in Branch VLAN 50',
          command:
            'show ap summary | include ES-BR02\n! Test from wired laptop in VLAN 50:\ncurl -sv https://198.51.100.40/ --connect-timeout 8',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ES-BR02 APs: Healthy (`Registered`, low retries, local switching ON).\n' +
            'Wired laptop on Branch VLAN 50: **Reproduces EXACT same TLS ClientHello/ServerHello hang!**\n' +
            '(No wired user usually tested ERP in that warehouse bay—only Wi-Fi scanners did!)',
          analysis:
            'High-signal isolation (+2 min MTTR): Reproducing the exact TLS hang on a **wired** port in `VLAN 50` immediately clears the Wi-Fi RF/AP layer!'
        },
        {
          id: 'wifi183-probe-mtu',
          label: 'Test DF-bit Path MTU across `Tunnel10` and check `adjust-mss` / ICMP Type 3 Code 4 ACLs',
          command:
            'ping 198.51.100.40 size 1472 df-bit\nping 198.51.100.40 size 1372 df-bit\nshow running-config interface Tunnel10',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '`size 1472 df-bit`: `.....` (0% — silently dropped!)\n' +
            '`size 1372 df-bit`: `!!!!!` (100% — effective Tunnel MTU ~1400 bytes!)\n' +
            '`interface Tunnel10`: `ip mtu 1400` set, **NO `ip tcp adjust-mss`**, and transit security ACL drops **ICMP Type 3 Code 4 (`packet-too-big`)**, creating a PMTUD blackhole for ~1500-byte TLS certificate frames!',
          analysis:
            'Root cause proven (+2 min MTTR): **NOT a Wi-Fi fault!** Large `DF=1` TLS certificate packets hit the `1400`-byte IPsec tunnel and vanish silently because neither `TCP MSS clamping` nor `ICMP Type 3 Code 4` feedback is allowed.'
        },
        {
          id: 'wifi183-probe-capwap',
          label: 'Change global C9800 CAPWAP AP join MTU downward to 1200 bytes',
          command: '! DO NOT RUN: ap profile default-ap-profile / capwap mtu 1200',
          signal: 'low',
          mttrDeltaMin: 11,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Triggered FlexConnect/CAPWAP re-tuning instability without affecting locally switched VLAN 50 or wired ERP TLS timeouts!',
          analysis:
            'Ineffective & risky (+11 min MTTR): Changing CAPWAP control MTU never fixes a downstream IPsec tunnel PMTUD blackhole on user data traffic.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi183-hyp-1',
          label: 'NOT a Wi-Fi fault: `Tunnel10` has a `1400`-byte IPsec MTU with no `ip tcp adjust-mss` clamping AND a transit ACL blocks `ICMP Type 3 Code 4`, silently dropping large `DF=1` TLS handshake packets.',
          isCorrect: true,
          feedback:
            'Confirmed: Wired parity + DF-bit ping test (`1472` fails, `1372` passes) pinpoint the IPsec PMTUD blackhole.'
        },
        {
          id: 'wifi183-hyp-2',
          label: 'Wireless 802.11ax MU-MIMO corrupts TLS certificate frames.',
          isCorrect: false,
          feedback:
            'Disproved: A wired laptop in the same VLAN 50 experienced the identical TLS timeout.'
        },
        {
          id: 'wifi183-hyp-3',
          label: 'ERP server DNS record points to an unreachable IPv6 address.',
          isCorrect: false,
          feedback:
            'Disproved: Small ICMP pings and initial TCP SYN succeeded to `198.51.100.40` directly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi183-act-safe',
            label: 'Configure **`ip tcp adjust-mss 1360`** (computed as effective tunnel MTU `1400` minus `40` IP/TCP header bytes; verify lower if double-encapsulated!) on `Tunnel10` AND permit **`ICMP Type 3 Code 4`** (`fragmentation-needed`, plus ICMPv6 `packet-too-big` if dual-stack) on transit ACLs.',
            isSafe: true,
            feedback:
              'Correct dual remediation: Fixes TCP handshake sizing cleanly for TLS and restores standards-based PMTUD for all protocols.'
          },
          {
            id: 'wifi183-act-icmp-all',
            label: 'Leave `adjust-mss` off and permit `ip any any` on the branch firewall.',
            isSafe: false,
            feedback:
              'Breaks least-privilege security posture unnecessarily while risking packet fragmentation overhead.'
          },
          {
            id: 'wifi183-act-tx',
            label: 'Swap the branch FlexConnect AP hardware model.',
            isSafe: false,
            feedback:
              'Wired clients still fail identically; AP hardware is innocent.'
          }
        ],
        preconditions: [
          'Measure actual worst-case path MTU across ISP + IPsec/NAT-T overhead before selecting exact `adjust-mss` value (1360 assumes 1400 MTU IPv4 w/o extra options).',
          'Coordinate matching MSS policy on DC Hub tunnel peer if asymmetric traffic is possible.'
        ],
        riskWarning:
          'Never lower `adjust-mss` globally on core interfaces unnecessarily; apply specifically to constrained tunnel boundaries.',
        fixCommands:
          '! On Branch Router ES-BR02 (IOS-XE 17.x)\n' +
          'configure terminal\n' +
          ' interface Tunnel10\n' +
          '  ip mtu 1400\n' +
          '  ip tcp adjust-mss 1360\n' +
          '  end\n' +
          '! Permit PMTUD ICMP Type 3 Code 4 on transit ACL (example name WAN-IN):\n' +
          'configure terminal\n' +
          ' ip access-list extended WAN-IN\n' +
          '  permit icmp any any packet-too-big\n' +
          '  end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Tunnel10\n' +
          '  no ip tcp adjust-mss\n' +
          '  end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ERP TLS handshake completes in 180 ms on both wired and Wi-Fi clients in VLAN 50.\n' +
          'Packet check confirms TCP SYN MSS option clamped to `1360` across `Tunnel10`; zero `ERR_CONNECTION_RESET`.',
        preventionSummary:
          'Standardize `ip mtu` + `ip tcp adjust-mss` calculation and explicit `ICMP packet-too-big` allowance inside every branch IPsec/SD-WAN provisioning template.'
      }
    }),

    // 184. AP drops 6 GHz radio & 4x4 -> 2x2 — switch LLDP PoE budget deficit
    makeScenario({
      id: 'wifi-sim-poe-derate-radio-disable',
      title: 'Catalyst 9136 APs Disable 6 GHz & Derate to 2x2 — Switch LLDP PoE Budget Deficit',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9136 / 802.3bt UPOE & LLDP Power Negotiation',
      stage1: {
        ticketSummary:
          'Newly deployed `Catalyst 9136I` APs in the auditorium join the C9800 cleanly, yet their `6 GHz` radios stay disabled (`Oper Down`) and `5 GHz` drops from `4x4` spatial streams to `2x2` (USB disabled).',
        reportedTopology:
          '`AUD-SW01 (Catalyst 9300-48P, single 715W PSU)` -> `Gi1/0/1–24` (mix of IP phones, cameras, and 8x `C9136I` APs).',
        initialConstraints:
          'NEVER blindly force `power inline static max` across an oversubscribed switch PSU—risk of shutting down powered ports or PSU overload!'
      },
      stage2Probes: [
        {
          id: 'wifi184-probe-ap',
          label: 'Inspect AP power level, MIMO state, and radio status on C9800',
          command:
            'show ap name AUD-AP03 config general | include Power|Mode|Radio\nshow ap dot11 6ghz summary | include AUD-AP',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AP `AUD-AP03` (C9136I): Power Injector/PoE Status: **LOW/MEDIUM POWER (802.3at 30W negotiated!)**\n' +
            'Note: Full C9136I radio profile (4x4 2.4 + 4x4 5 + 4x4 6 GHz + USB) requires `802.3bt / UPOE` (check exact SKU datasheet; typically ~45–51W+ at PD/PSE).\n' +
            '6 GHz radio status: `Disabled (Insufficient Power)` | 5 GHz: `Derated 2x2`.',
          analysis:
            'High-signal isolation (+2 min MTTR): The APs are intentionally derating radios to protect themselves because they are only receiving `802.3at` (or lower) instead of full `802.3bt/UPOE` negotiation!'
        },
        {
          id: 'wifi184-probe-sw',
          label: 'Check switch LLDP status, port PoE allocation, and total chassis PSU budget',
          command:
            'show power inline\nshow power inline Gi1/0/12 detail\nshow lldp neighbors Gi1/0/12 detail\nshow env power',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '`show power inline`: Switch Model `C9300-48P` (`PoE+ 802.3at` max per port = 30.0W, NO `802.3bt/UPOE` hardware!) | Power Available: `437W`, Remaining: `19W`!\n' +
            '`Gi1/0/12` (AUD-AP03): `Admin: auto | Oper: on | Power: 30.0W | LLDP: disabled globally`!\n' +
            '`show env power`: Slot 1A = 715W GOOD, Slot 1B = **Not Present**.',
          analysis:
            'Dual root cause proven (+2 min MTTR): Both missing **LLDP negotiation** AND an undersized **`PoE+` (802.3at) switch / single PSU budget** prevent `C9136I` APs from reaching full tri-band 4x4 power mode!'
        },
        {
          id: 'wifi184-probe-staticmax',
          label: 'Run `power inline static max` on all 48 switch ports to "unlock full wattage"',
          command: '! DO NOT RUN: interface range Gi1/0/1-48 / power inline static max',
          signal: 'low',
          mttrDeltaMin: 14,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch rejected/denied power on lower-priority ports once remaining 437W budget hit zero, dropping 6 IP phones and 2 security cameras!',
          analysis:
            'Operational outage (+14 min MTTR): Static max commands cannot invent wattage exceeding the switch hardware port class (`30W` max on `9300-48P`) or the single `715W` PSU budget!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi184-hyp-1',
          label: 'The `C9136I` APs derate `6 GHz` and `5 GHz` because `AUD-SW01` is only a `PoE+ (802.3at, 30W)` switch with a single PSU (`19W` left) and global LLDP disabled—unable to negotiate/supply `802.3bt/UPOE`.',
          isCorrect: true,
          feedback:
            'Confirmed: Both `show ap config general` and `show power inline` / `show env power` align on hardware power deficit.'
        },
        {
          id: 'wifi184-hyp-2',
          label: 'A country-code restriction bans 6 GHz channels inside auditoriums.',
          isCorrect: false,
          feedback:
            'Disproved: AP explicitly logs `Disabled (Insufficient Power)`, not regulatory restriction.'
        },
        {
          id: 'wifi184-hyp-3',
          label: 'The C9800 license expired for 6 GHz radios.',
          isCorrect: false,
          feedback:
            'Disproved: DNA Advantage/Essentials licenses are active; AP power negotiation capped the radio hardware.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi184-act-safe',
            label: 'Migrate the 8x `C9136I` APs onto an **`802.3bt / UPOE`-capable switch** (e.g., `C9300-48U` / `C9300X` with dual redundant PSUs sized for peak PoE draw + N+1 margin, or approved `802.3bt` midspan injectors), enable **`lldp run`**, and confirm APs negotiate full power mode (`6 GHz` UP, `4x4` restored).',
            isSafe: true,
            feedback:
              'Correct hardware-grounded fix: Delivers genuine `802.3bt` budget safely with N+1 PSU resilience.'
          },
          {
            id: 'wifi184-act-force-at',
            label: 'Manually override AP power profile on WLC claiming `Power Injector` is installed while still plugged into the 30W switch port.',
            isSafe: false,
            feedback:
              'Forces AP to draw beyond `802.3at` limit, tripping switch port overcurrent shutdown loops!'
          },
          {
            id: 'wifi184-act-swap-cat5',
            label: 'Replace Cat6A patch cords with shorter Cat6 cords on the same `PoE+` switch.',
            isSafe: false,
            feedback:
              'Does not add `802.3bt` hardware support or PSU wattage!'
          }
        ],
        preconditions: [
          'Check exact C9136I datasheet power table for target radio/USB mode (exact wattage varies by AP SKU and IOS-XE version).',
          'Calculate total switch PoE draw across ALL phones, cameras, and APs including PSU redundancy (`N+1` failure test!).'
        ],
        riskWarning:
          'Never tell an AP it is powered by a high-wattage injector when plugged into a `30W` PoE+ port—overcurrent protection will flap or damage the power delivery state.',
        fixCommands:
          '! On upgraded UPOE/802.3bt Switch (e.g., C9300-48U / dual 1100W PSUs)\n' +
          'configure terminal\n' +
          ' lldp run\n' +
          ' interface GigabitEthernet1/0/12\n' +
          '  power inline auto\n' +
          '  lldp transmit\n' +
          '  lldp receive\n' +
          '  end\n' +
          '! Verify:\n' +
          'show power inline Gi1/0/12 detail\n' +
          'show ap name AUD-AP03 config general | include Power',
        rollbackCommands:
          '! If moving AP back temporarily during hardware staging, accept documented 802.3at low-power profile\n' +
          '! (do NOT override injector mode).',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Gi1/0/12 `show power inline detail`: `802.3bt / UPOE` negotiated (~51W reserved, healthy PSU headroom).\n' +
          'C9800 `AUD-AP03`: Full tri-band operational — `2.4/5/6 GHz` UP (`4x4` restored).',
        preventionSummary:
          'Mandate a PoE/mGig bill-of-materials audit (switch port class + PSU N+1 budget + LLDP enabled) before shipping any Wi-Fi 6E/7 AP upgrades.'
      }
    }),

    // 185. Conference room stalls — mDNS/SSDP multicast flooded at low basic rate
    makeScenario({
      id: 'wifi-sim-mcast-airtime-storm',
      title: 'Conference Room Video Calls Stall at 78% Airtime — mDNS/SSDP Multicast Flooded at Low Mandatory Rate',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 Airtime Optimization / Multicast & Data Rates',
      stage1: {
        ticketSummary:
          'Executive Conference Room (`50` seats) suffers robotic Teams audio and severe jitter. Even with only 3 laptops streaming, `5 GHz` Channel Utilization stays pinned around `78%`.',
        reportedTopology:
          '`HQ-CONF-AP01/02` (C9130AXI) sharing a flat corporate **`VLAN 200` (`/21`, `~2,000` users across 4 floors)** with `mDNS` / `SSDP` multicast and `6 Mbps` mandatory basic rate.',
        initialConstraints:
          'Keep conference room AirPlay/Chromecast discovery functional via proper scoping—do not break presenter casting blindly!'
      },
      stage2Probes: [
        {
          id: 'wifi185-probe-airtime',
          label: 'Check 5 GHz channel utilization vs unicast throughput and multicast packet counters',
          command:
            'show ap dot11 5ghz summary | include CONF-AP\nshow wireless multicast\nshow ap name HQ-CONF-AP01 auto-rf dot11 5ghz',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'HQ-CONF-AP01: Ch Util **78%** (TX 61%, RX 12%) | Client count: 14 | Unicast payload throughput: only **4.2 Mbps**!\n' +
            'Multicast/Broadcast ingress from flat `/21` VLAN 200: **~620 pps** (mDNS `224.0.0.251`, SSDP `239.255.255.250`, NetBIOS/ARP broadcasts!).',
          analysis:
            'High-signal RF/airtime clue (+2 min MTTR): Massive channel utilization (`78%`) alongside tiny unicast throughput (`4.2 Mbps`) is the textbook signature of **low-rate multicast/broadcast airtime tax**.'
        },
        {
          id: 'wifi185-probe-rates',
          label: 'Inspect mandatory/supported 5 GHz data rates and mDNS/broadcast filtering policy',
          command:
            'show ap dot11 5ghz network | include Rate|Mandatory\nshow wireless profile mdns-service detailed\nshow wlan name CORP-8021X | include Multicast|Broadcast|mDNS',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '5 GHz Mandatory Rate: **`6 Mbps`** (lowest legacy OFDM rate!) -> Forces EVERY multicast/broadcast packet out at `6 Mbps` across every AP in the `/21`!\n' +
            'mDNS Gateway: **Disabled** | Broadcast/ARP Suppression: **Disabled** | Multicast-to-Unicast: Off.\n' +
            'Note: Minimum mandatory rate must match oldest supported client capability + cell-edge coverage design (no single universal value).',
          analysis:
            'Root cause proven (+2 min MTTR): Flat `/21` domain floods 620 pps of mDNS/SSDP onto Wi-Fi, multiplied severely by a `6 Mbps` mandatory basic rate consuming airtime before unicast video packets can contend!'
        },
        {
          id: 'wifi185-probe-80mhz',
          label: 'Widen 5 GHz channel width from `20 MHz` to `80 MHz` for more conference speed',
          command: 'configure terminal\n wireless profile rf CONF-5G\n  chan-width 80',
          signal: 'low',
          mttrDeltaMin: 12,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '80 MHz overlapped neighboring floor APs, jumping CCI retries from 11% to 38%.\n' +
            'All 620 pps of mDNS/SSDP still transmitted over the air at `6 Mbps` mandatory rate!',
          analysis:
            'Counterproductive (+12 min MTTR): Wider channels worsen interference in dense rooms and never speed up `6 Mbps` basic-rate multicast floods.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi185-hyp-1',
          label: 'An oversized flat `/21` VLAN floods ~620 pps of mDNS/SSDP/ARP broadcasts onto Wi-Fi, and the `6 Mbps` mandatory rate forces all of them across the air at the slowest speed—exhausting `78%` airtime.',
          isCorrect: true,
          feedback:
            'Confirmed: Low unicast throughput + 78% TX util + 620 pps multicast + `6 Mbps` mandatory rate prove the airtime tax.'
        },
        {
          id: 'wifi185-hyp-2',
          label: 'Conference room APs need PoE++ upgrades to handle 14 clients.',
          isCorrect: false,
          feedback:
            'Disproved: Radios are fully up and passing frames; airtime is stolen by low-rate broadcast/multicast traffic.'
        },
        {
          id: 'wifi185-hyp-3',
          label: 'The Teams cloud relay throttles bandwidth exclusively inside conference rooms.',
          isCorrect: false,
          feedback:
            'Disproved: Local RF channel utilization itself is pinned at 78% TX before packets even leave the AP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi185-act-safe',
            label: 'Enable **mDNS Service Routing / Gateway** (policy-scoped per room/location for AirPlay/Chromecast), suppress unnecessary broadcast/multicast (`drop` / `ARP-proxy` / filter SSDP across wireless), segment oversized `/21` into smaller floor/zone VLANs, and raise minimum mandatory data rate (e.g., disable `6/9` only after confirming zero legacy client dependency and validating coverage overlap!).',
            isSafe: true,
            feedback:
              'Correct airtime engineering: Slashes broadcast overhead dramatically while preserving scoped casting discovery.'
          },
          {
            id: 'wifi185-act-drop-all',
            label: 'Drop all multicast including IPv6 ND/RA and presenter casting globally without mDNS Gateway.',
            isSafe: false,
            feedback:
              'Breaks IPv6 addressing/SLAAC and completely disables executive conference room casting!'
          },
          {
            id: 'wifi185-act-more-aps',
            label: 'Add 4 more APs inside the exact same conference room on the same `/21` VLAN.',
            isSafe: false,
            feedback:
              'Adds 4x more beacon overhead and repeats the exact same flat `/21` multicast flood!'
          }
        ],
        preconditions: [
          'Audit oldest wireless client/IoT capability before removing `6`/`9` Mbps rates, and validate AP cell-edge coverage.',
          'Document exact AirPlay/Chromecast/printer mDNS service lists needed per room location group before dropping L2 multicast.'
        ],
        riskWarning:
          'Changing mandatory data rates during business hours briefly forces clients to re-associate; verify IPv6 Neighbor Discovery (`RA/NS/NA`) exemptions before blocking multicast.',
        fixCommands:
          '! Cisco IOS-XE 17.12.x (C9800) - Airtime protection (validate client fleet first!)\n' +
          'configure terminal\n' +
          ' ap dot11 5ghz rate RATE_6M disable\n' +
          ' ap dot11 5ghz rate RATE_9M disable\n' +
          ' ap dot11 5ghz rate RATE_12M mandatory\n' +
          ' ! Enable scoped mDNS Gateway on Policy Profile (preserving AirPlay/Chromecast by Location):\n' +
          ' wireless profile policy CORP-8021X-POL\n' +
          '  mdns-sd gateway\n' +
          '  mdns-sd service-policy CONF-CAST-POLICY\n' +
          '  end\n' +
          '! Pair with smaller floor VLANs (e.g., /24 instead of /21) and switch storm/mcast filtering.',
        rollbackCommands:
          'configure terminal\n' +
          ' ap dot11 5ghz rate RATE_6M mandatory\n' +
          ' ap dot11 5ghz rate RATE_9M supported\n' +
          ' ap dot11 5ghz rate RATE_12M supported\n' +
          ' end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'HQ-CONF-AP01 `Ch Util`: **78% -> 19%** | Multicast on air dropped 620 pps -> <15 pps (scoped AirPlay/Chromecast still visible per room!).\n' +
          'Executive Teams video calls run jitter-free.',
        preventionSummary:
          'Cap wireless VLAN subnet sizes (typically `/24`–`/23` per building/floor policy), deploy location-scoped mDNS Gateway by default, and review basic rates against client fleet annually.'
      }
    }),

    // 186. Intermittent -20C AP drops — non-rated enclosure/condensation RF attenuation
    makeScenario({
      id: 'wifi-sim-cold-storage-condensation',
      title: 'Cold-Storage (-20°C) APs Lose 12 dB After Door Cycles — Non-Rated Enclosure Condensation & Thermal Fault',
      severity: 'P2 - High',
      vendorDomain: 'Industrial Cold-Storage RF Engineering / Environmental & Enclosure Design',
      stage1: {
        ticketSummary:
          'Automated `-20°C` cold-storage freezer scanners lose Wi-Fi connectivity intermittently during morning loading shifts right after forklift airlock doors open repeatedly. APs never show hardware crashes in WLC uptime.',
        reportedTopology:
          '`FRZ-AP01–04` (standard **indoor** `C9120AXI` APs mounted inside non-heated, unsealed plastic NEMA-1 junction boxes on ceiling trusses inside `-20°C` bay).',
        initialConstraints:
          'Do NOT crank TX power blindly to fight liquid/frost attenuation; inspect environmental ratings, thermal limits, and vapor sealing.'
      },
      stage2Probes: [
        {
          id: 'wifi186-probe-wlc',
          label: 'Check AP uptime, reset reasons, and SNR/retry trend correlated with loading dock shifts',
          command:
            'show ap name FRZ-AP01 uptime\nshow ap name FRZ-AP01 reset-reason\nshow wireless client summary | include FRZ',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FRZ-AP01 Uptime: `48 days 06:14` (ZERO reboots!) | Reset Reason: `None`\n' +
            'Shift Correlation: Between 06:00–09:00 (frequent airlock door openings), client SNR plunged **~12 dB** and packet retries jumped 8% -> 46%.\n' +
            'Note: Exact RF attenuation depends on water/ice thickness, frequency band, and enclosure material.',
          analysis:
            'High-signal pattern (+2 min MTTR): AP stays powered and online, yet RF link budget collapses specifically during warm humid air ingress cycles!'
        },
        {
          id: 'wifi186-probe-env',
          label: 'Verify AP hardware datasheet temperature rating and physical enclosure inspection report',
          command: '! Physical inspection & SKU datasheet check:\nshow ap name FRZ-AP01 inventory',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Model: `C9120AXI-E` (Indoor rating: `0°C to 50°C`, non-condensing! **Operating at `-20°C` is 20°C below spec!**)\n' +
            'Physical walkdown: Visible frost & condensation beads inside the unsealed junction box and around Ethernet/antenna interfaces whenever warm dock air hits `-20°C` plastic!\n' +
            'Water film strongly attenuates `2.4/5 GHz` RF and accelerates corrosion.',
          analysis:
            'Root cause proven (+2 min MTTR): Out-of-spec indoor AP inside an unsealed/unheated enclosure suffers repeated dew-point condensation/icing on the radome and connectors—destroying RF propagation and voiding reliability/warranty.'
        },
        {
          id: 'wifi186-probe-pwr',
          label: 'Maximize TX power and tape a standard trash bag over the junction box inside the freezer',
          command: '! DO NOT RUN: ap name FRZ-AP01 dot11 5ghz txpower 1 + makeshift plastic wrap',
          signal: 'low',
          mttrDeltaMin: 12,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Trapped warm humid air inside the plastic bag condensed even worse into thick ice inside the radome!\n' +
            'Increased TX power could not overcome frost attenuation and left scanners timing out.',
          analysis:
            'Worsens failure (+12 min MTTR): Unengineered plastic wraps trap moisture inside cold enclosures, accelerating freezing and electrical short risk.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi186-hyp-1',
          label: 'Standard indoor APs (`0°C` minimum spec) mounted in unsealed non-heated enclosures inside a `-20°C` freezer accumulate condensation/frost during airlock door cycles, heavily attenuating RF and risking corrosion/failure.',
          isCorrect: true,
          feedback:
            'Confirmed: Steady uptime + door-cycle SNR drops + indoor `0°C` SKU rating + visible enclosure condensation align completely.'
        },
        {
          id: 'wifi186-hyp-2',
          label: 'Cold air below `-10°C` natively disables 5 GHz OFDM radio modulation in physics.',
          isCorrect: false,
          feedback:
            'Disproved: Cold dry air does not block RF; **condensation/liquid water/frost** and out-of-spec electronics/condensate cause attenuation and failure.'
        },
        {
          id: 'wifi186-hyp-3',
          label: 'Forklifts emit Bluetooth interference identical to Wi-Fi disconnects every morning.',
          isCorrect: false,
          feedback:
            'Disproved: Physical inspection revealed actual condensation/frost inside non-rated `0°C`-rated enclosures.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi186-act-safe',
            label: 'Replace out-of-spec units using EITHER (a) **cold-rated IP67/industrial APs** verified for `-30°C` to `-40°C` continuous operation with vapor-sealed connectors/antennas, OR (b) **relocate indoor APs outside the freezer** in climate-controlled space routing sealed low-loss RF coax (`LMR-400`/equiv) through insulated vapor-tight bulkheads to cold-rated internal antennas with drip loops.',
            isSafe: true,
            feedback:
              'Correct industrial RF design: Keeps active electronics within datasheet limits and eliminates dew-point moisture film on RF paths.'
          },
          {
            id: 'wifi186-act-rrm',
            label: 'Lower DCA interval to `10 min` so APs keep changing channels away from frost.',
            isSafe: false,
            feedback:
              'Frost attenuates all 5 GHz channels equally; fast DCA just adds roaming churn!'
          },
          {
            id: 'wifi186-act-poe',
            label: 'Disable PoE on the freezer APs overnight and rely on adjacent dock APs outside the steel walls.',
            isSafe: false,
            feedback:
              'Insulated steel freezer walls create extreme RF shadowing; scanners lose coverage deep in aisles.'
          }
        ],
        preconditions: [
          'Verify exact operating temperature and humidity rating from Cisco industrial/outdoor AP datasheets (and external antenna/coax ratings).',
          'Coordinate cold-work safety permit, vapor-barrier penetration sealing, and desiccant/heated-enclosure specs with Facilities Engineering.'
        ],
        riskWarning:
          'Moisture ingress can cause permanent electrical corrosion on PoE ports and void hardware warranty—never install `0°C` indoor APs in sub-zero environments.',
        fixCommands:
          '! Post-remediation monitoring checks on C9800 (IOS-XE 17.12.x)\n' +
          'show ap name FRZ-EXT-AP01 inventory\n' +
          'show ap name FRZ-EXT-AP01 dot11 5ghz summary\n' +
          '! Log baseline vs door-open loading-shift SNR/retries across 7 days\n' +
          'show wireless client summary | include FRZ',
        rollbackCommands:
          '! Keep temporary spare cold-rated enclosure/coax kit available; revert mounting only if bulkhead thermal leak is detected by Facilities.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Cold-rated vapor-sealed deployment complete (`-30°C` to `-40°C` rated SKU / externalized bulkhead coax).\n' +
          'Across 7 days of morning airlock door cycles: SNR variance `<2 dB`, zero condensation, scanner retries `<6%`.',
        preventionSummary:
          'Mandate Environmental Spec Sign-off (`Temp / IP Rating / Vapor Sealing / Dew-Point`) in every warehouse/outdoor Wi-Fi BoM prior to procurement.'
      }
    }),

    // 187. Press line AP drops every cycle — industrial VFD/welding noise floor spike
    makeScenario({
      id: 'wifi-sim-nonwifi-vfd-interference',
      title: 'Stamping Press Line Scanners Drop Every 90s — Industrial VFD Broadband Noise Spike',
      severity: 'P2 - High',
      vendorDomain: 'Industrial RF Spectrum Analysis / Non-802.11 Interference (CleanAir)',
      stage1: {
        ticketSummary:
          'Barcode scanners next to Stamping Press #4 drop off Wi-Fi for 5 seconds every ~90 seconds in exact lockstep with the hydraulic/motor ramp-up cycle. Zero rogue Wi-Fi SSIDs appear nearby.',
        reportedTopology:
          '`PL-PRESS-AP02` (C9120AXE) mounted directly above the unshielded `Press #4` Variable Frequency Drive (`VFD`) cabinet on the factory floor.',
        initialConstraints:
          'Adding extra APs on the same jammed band will not cure broadband EMI; correlate RF spectrum spikes directly against press cycles.'
      },
      stage2Probes: [
        {
          id: 'wifi187-probe-cleanair',
          label: 'Check CleanAir / Non-802.11 duty cycle and noise floor spikes on `PL-PRESS-AP02`',
          command:
            'show ap dot11 24ghz cleanair device summary\nshow ap dot11 5ghz cleanair device summary\nshow ap name PL-PRESS-AP02 auto-rf dot11 5ghz',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Non-802.11 Duty Cycle: Spikes from **3% baseline -> 78%!** (`Continuous Transmitter` / `Broadband Noise` across multiple channels)\n' +
            'Noise Floor (illustrative relative reading): `-92 dBm` baseline jumping transiently to **`-68 dBm`** every ~90s!\n' +
            'Associated clients: only 2 scanners (not traffic overload!).',
          analysis:
            'High-signal spectrum isolation (+2 min MTTR): High `Non-802.11 Duty Cycle` + broadband noise floor jumps indicate severe **external electromagnetic interference (EMI)**—not Wi-Fi congestion.'
        },
        {
          id: 'wifi187-probe-corr',
          label: 'Correlate PLC/Press #4 motor ramp-up logs and walk down AP mounting & cable shielding',
          command: '! Physical/PLC correlation:\nshow logging | include NOISE|INTERF|EDRRM',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'PLC timestamps for `Press #4 VFD Ramp-Up` match AP noise spikes to within `<1 second`!\n' +
            'Walkdown: Unshielded Ethernet cable & AP bracket sit `<0.5 m` above an ungrounded VFD inverter cabinet with worn shielding braid.',
          analysis:
            'Root cause proven (+2 min MTTR): Periodic harmonic EMI from the unshielded/poorly grounded VFD motor drive desensitizes the AP/scanner receivers every 90-second press cycle.'
        },
        {
          id: 'wifi187-probe-addap',
          label: 'Install a second Wi-Fi AP right beside the first AP on the same column above Press #4',
          command: '! DO NOT RUN: deploy duplicate AP inside exact same EMI zone',
          signal: 'low',
          mttrDeltaMin: 15,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Both APs got deafened simultaneously every 90 seconds by the exact same broadband VFD spike.\n' +
            'Only added extra Co-Channel Interference between press cycles!',
          analysis:
            'Wasted capex & worse RF (+15 min MTTR): Placing another AP inside the same unshielded EMI zone cannot eliminate receiver desensitization.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi187-hyp-1',
          label: 'Periodic broadband EMI from the poorly shielded/grounded `Press #4` VFD inverter spikes noise floor and duty cycle (`78%`) every 90 seconds, deafening the nearby AP and scanners.',
          isCorrect: true,
          feedback:
            'Confirmed: CleanAir broadband noise + PLC ramp-up timestamp alignment + physical proximity to the unshielded VFD match conclusively.'
        },
        {
          id: 'wifi187-hyp-2',
          label: 'Event-Driven RRM alone permanently eliminates wideband EMI jamming across all channels.',
          isCorrect: false,
          feedback:
            'Disproved: Broadband EMI spanning multiple channels affects all channels until physical shielding/separation reduces the source.'
        },
        {
          id: 'wifi187-hyp-3',
          label: 'A neighboring rogue Wi-Fi AP is launching targeted deauth attacks every 90s.',
          isCorrect: false,
          feedback:
            'Disproved: Spectrum shows non-802.11 broadband energy, zero rogue AP BSSIDs or deauth signatures.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi187-act-safe',
            label: 'Fix at the **physical/EMI source first** with Electrical/Facilities (shield & ground VFD cabinet/motor cables, fit EMI ferrites, maintain cable separation from shielded Cat6A runs); relocate the AP or aim directional patch antennas away from the inverter cabinet; migrate critical scanners to the cleanest validated spectrum band/channel (e.g., cleaner `5 GHz UNII-3` or `6 GHz` if fleet-supported, obeying regulatory limits).',
            isSafe: true,
            feedback:
              'Correct industrial engineering: Addresses root EMI source physically rather than chasing ghosts with Wi-Fi software toggles.'
          },
          {
            id: 'wifi187-act-maxpwr',
            label: 'Disable CleanAir alarms and run AP at max power right on top of the VFD.',
            isSafe: false,
            feedback:
              'Doesn’t stop VFD EMI from overwhelming the AP’s *receiver* front-end (scanners still transmit at much lower power!).'
          },
          {
            id: 'wifi187-act-open-ssid',
            label: 'Switch Press #4 scanners to an unencrypted open SSID to skip 4-way handshake.',
            isSafe: false,
            feedback:
              'Compromises plant OT security without curing the broadband RF noise spikes.'
          }
        ],
        preconditions: [
          'Capture handheld spectrum analyzer sweep (e.g., Sidekick/Spectrum Expert) across 2.4/5/6 GHz during an active Press #4 cycle before relocating APs.',
          'Coordinate Lockout/Tagout (LOTO) electrical safety rules with Facilities before servicing VFD shielding or bonding.'
        ],
        riskWarning:
          'Never open live industrial VFD high-voltage cabinets without licensed Electrical Engineering personnel and LOTO compliance.',
        fixCommands:
          '! Post-physical-mitigation verification on C9800 (IOS-XE 17.12.x)\n' +
          'show ap dot11 5ghz cleanair device summary\n' +
          'show ap name PL-PRESS-AP02 auto-rf dot11 5ghz\n' +
          '! Optional: isolate press AP to cleaner validated non-overlapping channel set (site/regulatory dependent)\n' +
          'configure terminal\n' +
          ' wireless profile rf PLANT-CLEAN-5G\n' +
          '  chan-width 20\n' +
          '  end',
        rollbackCommands:
          '! Restore previous RF profile assignment on PL-PRESS-AP02 if adjacent-aisle coverage gaps appear:\n' +
          'configure terminal\n' +
          ' ap PL-PRESS-AP02 rf-tag PLANT-5G-RF\n' +
          ' end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'After VFD grounding/ferrites + AP relocation (`4m` offset with directional patch) + cleaner UNII-3 channel:\n' +
          'Press #4 ramp-up duty cycle: **78% -> 5%** | Noise floor flat | Zero scanner disconnects over 100 press cycles.',
        preventionSummary:
          'Include spectrum-sweep EMI assessments near heavy drives/welders/microwaves during industrial pre-deployment surveys and maintain cable separation standards.'
      }
    }),

    // 188. Parallel pilot Cisco+Aruba APs cause 40% retry spike — overlapping channels
    makeScenario({
      id: 'wifi-sim-cisco-aruba-coexist-cci',
      title: 'Parallel Cisco + Aruba Pilot Causes 42% Retry Spike — Uncoordinated RRM/AirMatch CCI & Same-SSID Roam Churn',
      severity: 'P2 - High',
      vendorDomain: 'Multi-Vendor Migration Coexistence / Cisco RRM vs Aruba AirMatch',
      stage1: {
        ticketSummary:
          'During a phased warehouse migration, legacy Aruba APs and new Cisco `C9130` APs are both powered on side-by-side broadcasting the same production SSID. Client `Tx Retries` jumped from `6%` to `42%` and VoIP sounds robotic.',
        reportedTopology:
          '`Bay 1–4`: 16x legacy Aruba APs (`AirMatch`, `40/80 MHz`) physically interleaved with 16x new Cisco `C9130` APs (`RRM`, `40/80 MHz`), identical SSID `WH-CORP`.',
        initialConstraints:
          'Never escalate into an RF power arms race between two uncoordinated vendor controllers.'
      },
      stage2Probes: [
        {
          id: 'wifi188-probe-rf',
          label: 'Compare active 5 GHz channel plans, widths, and foreign-AP RSSI on Cisco C9800',
          command:
            'show ap dot11 5ghz summary\nshow ap auto-rf dot11 5ghz | include Channel|Foreign AP|Noise',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Cisco APs: Ch `36 (80 MHz)`, `52 (80 MHz)` at `17–20 dBm` | Aruba APs (seen as Foreign APs!): **Exact same Ch `36 (80 MHz)` & `52 (80 MHz)` at `18–21 dBm`!**\n' +
            'Beacon/Probe overhead doubled; `Tx Retries`: **42%**!\n' +
            'Cisco RRM and Aruba AirMatch do NOT coordinate—both treat each other as competing interference!',
          analysis:
            'High-signal isolation (+2 min MTTR): Dual-vendor `80 MHz` overlap consumes practically the entire available non-DFS/DFS band simultaneously, creating catastrophic Co-Channel Interference (CCI) and duplicate beacons.'
        },
        {
          id: 'wifi188-probe-roam',
          label: 'Inspect client roam logs and 802.11r/PMK failures across `WH-CORP`',
          command:
            'show logging | include ROAM|PMK|8021X\nshow wireless client mac-address 0200.5e00.1881 detail | include Roam|Retry',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Clients roam back and forth between Cisco and Aruba BSSIDs advertising identical `WH-CORP`.\n' +
            'Cross-vendor PMK/FT-over-DS context cannot be shared -> EVERY roam triggers a full `802.1X` re-authentication, dropping VoIP RTP!',
          analysis:
            'High-signal corroboration (+2 min MTTR): Sharing the identical SSID name across uncoordinated vendors compounds RF CCI with full `802.1X` re-auth roam failures.'
        },
        {
          id: 'wifi188-probe-armsrace',
          label: 'Raise Cisco TX power to maximum EIRP to "drown out the legacy Aruba APs"',
          command: '! DO NOT RUN: ap dot11 5ghz txpower max',
          signal: 'low',
          mttrDeltaMin: 12,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Aruba `AirMatch` detected stronger Cisco co-channel energy and raised its own power in response -> Retry spike climbed **42% -> 57%**!',
          analysis:
            'Classic RF arms race (+12 min MTTR): Two independent RRM algorithms escalating power against each other destroys airtime for both vendors.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi188-hyp-1',
          label: 'Side-by-side full-power Cisco (`RRM`) and Aruba (`AirMatch`) APs on overlapping `80 MHz` channels create severe CCI (`42%` retries) while sharing identical SSID `WH-CORP` breaks FT/PMK roaming.',
          isCorrect: true,
          feedback:
            'Confirmed: Foreign AP channel collision + uncoordinated `80 MHz` plans + cross-vendor full re-auth logs prove the coexistence error.'
        },
        {
          id: 'wifi188-hyp-2',
          label: 'Aruba and Cisco APs automatically exchange RRM neighbor metrics over LLDP.',
          isCorrect: false,
          feedback:
            'Disproved: Vendor RRM protocols (`Cisco RRM` vs `Aruba AirMatch`) are proprietary and never coordinate natively.'
        },
        {
          id: 'wifi188-hyp-3',
          label: 'Ethernet switch uplink bandwidth dropped to 10 Mbps half-duplex.',
          isCorrect: false,
          feedback:
            'Disproved: Retries are purely 802.11 MAC-layer collisions and cross-vendor roam failures on the shared air.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi188-act-safe',
            label: 'Transition immediately to **hard physical cutover bays** (disable legacy Aruba radios/SSIDs in migrated bays) — OR for strictly temporary pilot validation, drop BOTH vendors to **`20 MHz`**, manually partition **disjoint non-overlapping channel lists**, reduce TX power safely, and broadcast a **unique pilot SSID** (`WH-PILOT-CISCO`) so clients never attempt cross-vendor roaming!',
            isSafe: true,
            feedback:
              'Correct migration architecture: Eliminates both uncoordinated CCI and cross-vendor FT/PMK roam drops cleanly.'
          },
          {
            id: 'wifi188-act-disable-aruba-unplanned',
            label: 'Unplug all Aruba APs across unmigrated bays before Cisco APs are powered or surveyed there.',
            isSafe: false,
            feedback:
              'Creates complete coverage dead zones in unmigrated bays.'
          },
          {
            id: 'wifi188-act-open-ft',
            label: 'Keep identical `WH-CORP` on both `80 MHz` fabrics and just turn off `802.11r` globally.',
            isSafe: false,
            feedback:
              'Does nothing to reduce the `42%` overlapping `80 MHz` CCI retry storm!'
          }
        ],
        preconditions: [
          'Verify exact regulatory country-code channel list (`FCC` vs `ETSI`) before partitioning disjoint `20 MHz` channel sets between Cisco and Aruba.',
          'Schedule physical bay-by-bay cutover window with WMS supervisors.'
        ],
        riskWarning:
          'Never run full-density overlapping parallel migrations using identical SSIDs across two controllers in production VoIP/warehouse environments.',
        fixCommands:
          '! Cisco C9800 (IOS-XE 17.12.x) - Temporary pilot isolation (20 MHz + disjoint DCA channels)\n' +
          'configure terminal\n' +
          ' wireless profile rf PILOT-ISO-5G\n' +
          '  chan-width 20\n' +
          '  dca chan-width 20\n' +
          '  end\n' +
          '! Partition channel list (example ONLY — adapt to site regulatory domain & Aruba AirMatch exclusions!):\n' +
          ' ap dot11 5ghz rrm channel dca remove 36\n' +
          ' ap dot11 5ghz rrm channel dca remove 40\n' +
          ' ap dot11 5ghz rrm channel dca remove 44\n' +
          ' ap dot11 5ghz rrm channel dca remove 48\n' +
          '! Use separate pilot SSID `WH-PILOT-CISCO` until bay-by-bay cutover disables Aruba APs.',
        rollbackCommands:
          'configure terminal\n' +
          ' ap dot11 5ghz rrm channel dca add 36\n' +
          ' ap dot11 5ghz rrm channel dca add 40\n' +
          ' ap dot11 5ghz rrm channel dca add 44\n' +
          ' ap dot11 5ghz rrm channel dca add 48\n' +
          ' end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Disjoint `20 MHz` pilot + unique `WH-PILOT-CISCO` active: `Tx Retries` dropped **42% -> 7%**.\n' +
          'Zero cross-vendor FT/PMK roam stalls; VoIP audio crystal clear.',
        preventionSummary:
          'Use hard zone-by-zone cutovers in all vendor-swap migrations; prohibit identical overlapping production SSIDs across uncoordinated RRM engines.'
      }
    }),

    // 189. Clients randomly kicked — spoofed deauth frames on non-PMF WPA2 SSID
    makeScenario({
      id: 'wifi-sim-deauth-spoof-wips-alert',
      title: 'Lobby Clients Kicked Every 30s — Spoofed Deauth Flood Hits Non-PMF WPA2 SSID (WPA3 Unaffected)',
      severity: 'P2 - High',
      vendorDomain: 'Wireless Security / 802.11w PMF & Cisco aWIPS Deauth Forensics',
      stage1: {
        ticketSummary:
          'Users in the Auditorium Lobby report getting kicked off the legacy **`CORP-PSK-LEGACY`** SSID every ~30 seconds. Notably, users in the exact same lobby on **`CORP-WIFI6E` (`WPA3`)** never disconnect.',
        reportedTopology:
          '`Lobby C9136 APs` broadcasting `CORP-PSK-LEGACY` (`WPA2-PSK`, `PMF Disabled`) and `CORP-WIFI6E` (`WPA3`, `PMF Required`). Adjacent building shares public lobby atrium.',
        initialConstraints:
          'NEVER launch illegal/unauthorized active rogue containment transmissions into neighboring tenant airspace!'
      },
      stage2Probes: [
        {
          id: 'wifi189-probe-wips',
          label: 'Inspect WLC aWIPS / rogue / MFP alerts for spoofed management frames',
          command:
            'show wireless wps rogue ap summary\nshow logging | include DEAUTH|DISASSOC|WIPS|MFP|SPOOF',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '`%AWIPS-4-DEAUTH_FLOOD`: Hundreds of **spoofed `Deauthentication` frames (Reason Code 7)** forged with Lobby AP BSSID targeting broadcast `ff:ff:ff:ff:ff:ff` and client MACs every ~30s!\n' +
            'Pattern matches either malicious deauth-jammer tool OR a misconfigured neighboring tenant AP running unauthorized auto-containment!',
          analysis:
            'High-signal security isolation (+2 min MTTR): Classic spoofed Layer-2 management frame attack (or misconfigured neighbor rogue-containment!) targeting unprotected 802.11 frames.'
        },
        {
          id: 'wifi189-probe-sec',
          label: 'Compare `PMF (802.11w)` settings on `CORP-PSK-LEGACY` vs `CORP-WIFI6E`',
          command:
            'show wlan name CORP-PSK-LEGACY | include Security|PMF|WPA\nshow wlan name CORP-WIFI6E | include Security|PMF|WPA',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '`CORP-PSK-LEGACY`: `WPA2-PSK` | **PMF (`802.11w`): Disabled** -> Clients obey forged unauthenticated deauth frames immediately!\n' +
            '`CORP-WIFI6E`: `WPA3` | **PMF (`802.11w`): Required** -> Clients cryptographically verify and silently DROP forged deauth frames!',
          analysis:
            'Root cause proven (+2 min MTTR): Lack of **Protected Management Frames (`802.11w`)** on the legacy SSID leaves clients defenseless against spoofed deauth frames, which explains why `WPA3` users stayed immune.'
        },
        {
          id: 'wifi189-probe-psk',
          label: 'Rotate the `WPA2-PSK` passphrase and reboot the Lobby APs',
          command: '! DO NOT RUN: change PSK / reload APs',
          signal: 'low',
          mttrDeltaMin: 12,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'After rotating PSK and rebooting APs, forged unauthenticated deauth frames immediately kicked reconnecting clients off every 30s again!',
          analysis:
            'Ineffective (+12 min MTTR): Spoofed deauth frames do NOT require knowing the PSK—rotating the passphrase cannot block unauthenticated management frames.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi189-hyp-1',
          label: 'Forged unauthenticated `Deauthentication` frames knock clients off `CORP-PSK-LEGACY` because `802.11w PMF` is disabled, whereas `CORP-WIFI6E` (`WPA3 + PMF Required`) drops the forged frames harmlessly.',
          isCorrect: true,
          feedback:
            'Confirmed: Both aWIPS flood logs and the sharp contrast between non-PMF WPA2 and PMF-protected WPA3 prove spoofed management frames.'
        },
        {
          id: 'wifi189-hyp-2',
          label: 'Lobby switches are experiencing a BPDU STP loop affecting only `CORP-PSK-LEGACY`.',
          isCorrect: false,
          feedback:
            'Disproved: Same APs carry `CORP-WIFI6E` cleanly with zero disconnects.'
        },
        {
          id: 'wifi189-hyp-3',
          label: 'The DHCP scope for `CORP-PSK-LEGACY` drops leases every 30 seconds.',
          isCorrect: false,
          feedback:
            'Disproved: Logs clearly record spoofed 802.11 `Deauth` floods with `Reason Code 7`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi189-act-safe',
            label: 'Migrate capable endpoints onto **`WPA3` / `802.1X + PMF Required`**, move `CORP-PSK-LEGACY` to **`PMF Optional`** (transitional) while auditing older IoT devices for retirement, AND coordinate with Security/Facilities (`Cisco Spaces/aWIPS triangulation` + handheld directional foxhunt) to locate and stop the rogue deauth emitter or neighboring tenant containment—without firing illegal counter-deauth frames.',
            isSafe: true,
            feedback:
              'Correct defensive & legal response: Hardens endpoints cryptographically with `802.11w` and pursues proper physical/regulatory source resolution.'
          },
          {
            id: 'wifi189-act-counter',
            label: 'Enable aggressive active `Rogue Containment` aimed at neighboring tenant APs.',
            isSafe: false,
            feedback:
              'Illegal/regulatory violation in many jurisdictions and escalates RF disruption against innocent tenants!'
          },
          {
            id: 'wifi189-act-open',
            label: 'Disable encryption completely so clients reconnect faster after each deauth.',
            isSafe: false,
            feedback:
              'Exposes all lobby user traffic in plaintext without stopping deauth frames!'
          }
        ],
        preconditions: [
          'Inventory legacy IoT/scanner devices on `CORP-PSK-LEGACY` before enforcing `PMF Required` (some very old clients fail with `PMF Optional` or `Required`).',
          'Engage Corporate Security & Legal if unauthorized external jamming/containment crosses property boundaries.'
        ],
        riskWarning:
          'Never trigger automated active deauth containment outside strictly verified, legally owned rogue airspace.',
        fixCommands:
          '! Cisco IOS-XE 17.12.x (C9800) - Enable transitional PMF first, then Required post-audit\n' +
          'configure terminal\n' +
          ' wlan CORP-PSK-LEGACY 4 CORP-PSK-LEGACY\n' +
          '  shutdown\n' +
          '  security pmf optional\n' +
          '  no shutdown\n' +
          '  end\n' +
          '! Target end-state on modern SSIDs: `security pmf mandatory` + WPA3/802.1X.',
        rollbackCommands:
          '! Only temporarily for an isolated legacy IoT exception if connectivity breaks:\n' +
          'configure terminal\n' +
          ' wlan CORP-PSK-LEGACY 4 CORP-PSK-LEGACY\n' +
          '  shutdown\n' +
          '  no security pmf\n' +
          '  no shutdown\n' +
          '  end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'PMF-capable clients ignore spoofed deauth frames (`0` disconnects during repeat test).\n' +
          'Physical Security/Facilities confirmed & disabled misconfigured neighboring tenant auto-containment policy.',
        preventionSummary:
          'Deprecate non-PMF `WPA2-PSK` SSIDs across corporate sites, enforce `802.11w PMF + WPA3` standards, and alert continuously on aWIPS `DEAUTH_FLOOD` events.'
      }
    }),

    // 190. Predownload saturates 50 Mbps plant WAN — missing Flex Efficient Upgrade Primary AP
    makeScenario({
      id: 'wifi-sim-predownload-wan-saturation',
      title: 'AP Image Predownload Saturates 50 Mbps Plant WAN — Missing FlexConnect Efficient Upgrade',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9800 FlexConnect / Efficient Image Upgrade & WAN QoS',
      stage1: {
        ticketSummary:
          'An unscheduled daytime/shift-change AP image predownload kicked off across 65 FlexConnect APs at remote plant `PL-PLT02` (`50 Mbps` MPLS WAN). Within 3 minutes, WMS ERP latency jumped `18 ms -> 420 ms` and plant VoIP calls dropped (`100%` WAN saturation).',
        reportedTopology:
          '`HQ C9800` -> `50 Mbps MPLS WAN (no bulk CAPWAP QoS cap)` -> `PL-PLT02` (`65x` FlexConnect APs, only **2 models**: `C9120AXI` & `C9136I`).',
        initialConstraints:
          'NEVER trigger `ap image swap` / `reload` mid-shift! Stop active saturation cleanly while leaving running AP images untouched.'
      },
      stage2Probes: [
        {
          id: 'wifi190-probe-img',
          label: 'Inspect AP image predownload status and Flex Profile `predownload` (Efficient Upgrade) setting',
          command:
            'show ap image\nshow wireless profile flex detailed PL-PLT02-FLEX | include Predownload|Efficient\nshow wireless tag site detailed PL-PLT02-SITE',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Active Image Downloads: **65/65 APs pulling `~140 MB` directly over the 50 Mbps WAN simultaneously (`~9.1 GB` total!)**\n' +
            'Flex Profile `PL-PLT02-FLEX`: `predownload` (Efficient Image Upgrade peer-to-peer distribution): **DISABLED**!\n' +
            'AP Hardware Models at `PL-PLT02`: only **2 models** (`C9120AXI`, `C9136I`) -> Efficient Upgrade only needed `2 x ~140 MB (~280 MB)` over WAN!',
          analysis:
            'High-signal root cause (+2 min MTTR): Without FlexConnect **Efficient Upgrade (`predownload` enabled on the Flex Profile)**, every single AP hammered the 50 Mbps WAN individually instead of electing 1 Primary AP per model to replicate over local Gigabit LAN!'
        },
        {
          id: 'wifi190-probe-qos',
          label: 'Check WAN egress router QoS counters and verify site latency spike',
          command:
            'show policy-map interface Gi0/0/0  ! (on HQ WAN Hub router)\nshow ap summary | count PL-PLT02',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'WAN Utilization: `50.0 / 50.0 Mbps (100%)` | Voice `EF` queue drops climbing rapidly!\n' +
            'All CAPWAP image-download bulk traffic is unmarked/default queue (`CS0`), starving ERP & VoIP with zero Scavenger/bulk policing cap.',
          analysis:
            'High-signal corroboration (+2 min MTTR): Unbounded bulk CAPWAP transfer on a `50 Mbps` circuit without `predownload` peer replication or QoS bulk shaping caused immediate plant-wide VoIP/ERP starvation.'
        },
        {
          id: 'wifi190-probe-swap',
          label: 'Run `ap image swap` and `reload` APs to "flush the stuck download queue faster"',
          command: '! DO NOT RUN: ap image swap / reload all PL-PLT02 APs',
          signal: 'low',
          mttrDeltaMin: 22,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Reloaded all 65 plant APs mid-shift! Partially downloaded APs stalled recovering across the saturated WAN, halting plant operations for 20+ minutes!',
          analysis:
            'Catastrophic mistake (+22 min MTTR): Swapping/reloading mid-download turns a WAN bandwidth saturation incident into a total plant wireless blackout.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi190-hyp-1',
          label: 'FlexConnect Efficient Upgrade (`predownload` under Flex Profile) is disabled, causing all 65 APs across only 2 models to download images simultaneously across the `50 Mbps` WAN with zero QoS cap.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ap image` (65 simultaneous WAN pulls), disabled Flex `predownload`, and saturated default WAN queue explain the latency spike completely.'
        },
        {
          id: 'wifi190-hyp-2',
          label: 'Running `ap image predownload abort` immediately reboots every Access Point.',
          isCorrect: false,
          feedback:
            'Disproved: `ap image predownload abort` safely cancels active transfers without altering active running images or rebooting APs.'
        },
        {
          id: 'wifi190-hyp-3',
          label: 'Every AP model needs its own dedicated 1 Gbps MPLS circuit to predownload safely.',
          isCorrect: false,
          feedback:
            'Disproved: Efficient Image Upgrade reduces WAN transfer volume from `65x` to **`2x`** (~280 MB total), easily handled by `50 Mbps` off-shift with QoS!'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi190-act-safe',
            label: 'Immediately run **`ap image predownload abort`** on C9800 (stops transfers with zero AP reboots!), verify WAN latency returns to `18 ms`. Then permanently enable **`predownload`** (Efficient Image Upgrade) inside `PL-PLT02-FLEX`, apply WAN bulk/scavenger QoS shaping, and re-schedule predownload strictly outside peak shift hours (staggered per site).',
            isSafe: true,
            feedback:
              'Correct emergency stop + architectural fix: Restores WMS/VoIP in seconds without dropping a single AP, and cuts future WAN transfer load by ~97%!'
          },
          {
            id: 'wifi190-act-wait',
            label: 'Wait 45 minutes through peak shift until all 9.1 GB finish transferring.',
            isSafe: false,
            feedback:
              'Leaves plant ERP timeouts and dropped VoIP trunks hammering operations for nearly an hour.'
          },
          {
            id: 'wifi190-act-shutdown-wan',
            label: 'Shut down the plant MPLS interface temporarily to stop the APs.',
            isSafe: false,
            feedback:
              'Severs ALL ERP, VoIP, and management traffic for the entire factory!'
          }
        ],
        preconditions: [
          'Verify remote APs are bound to an explicit non-default Site Tag (`PL-PLT02-SITE`, `no local-site`) pointing to `PL-PLT02-FLEX` (Efficient Upgrade requires proper Flex/Site Tag structure).',
          'Confirm local plant L2 switch allows intra-VLAN peer TFTP/replication between APs of the same model.'
        ],
        riskWarning:
          'Never schedule bulk AP image predownloads across constrained WAN links during peak production shifts—always verify `predownload` is active and staggered.',
        fixCommands:
          '! Step 1 — Immediate safe halt on C9800 (IOS-XE 17.12.x; does NOT reboot APs!)\n' +
          'ap image predownload abort\n' +
          '! Optional cleanup: clear ap predownload stats\n' +
          '\n' +
          '! Step 2 — Permanent fix: Enable Efficient Image Upgrade under Flex Profile\n' +
          'configure terminal\n' +
          ' wireless profile flex PL-PLT02-FLEX\n' +
          '  predownload\n' +
          '  end\n' +
          ' wireless tag site PL-PLT02-SITE\n' +
          '  no local-site\n' +
          '  flex-profile PL-PLT02-FLEX\n' +
          '  end',
        rollbackCommands:
          'ap image predownload abort\n' +
          '! Revert Flex Profile toggle only if local peer-to-peer election fails in staging:\n' +
          'configure terminal\n' +
          ' wireless profile flex PL-PLT02-FLEX\n' +
          '  no predownload\n' +
          '  end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Post-abort: WAN utilization dropped 100% -> 24% | ERP latency 420 ms -> 18 ms | VoIP jitter cleared (0 APs rebooted!).\n' +
          'Off-shift test with `predownload` enabled: Only 2 Primary APs pulled over WAN (~280 MB total), then replicated to 63 peers over local Gigabit LAN.',
        preventionSummary:
          'Enforce automated pre-upgrade checks validating Flex `predownload` enabled, WAN QoS shaping active, staggered site waves, and off-shift CAB windows.'
      }
    })
  ];

  scenarios.push(...batch5c3Part2);
})();
