/**
 * Batch 5C.3 Cisco Enterprise Wireless & RF Engineering 4-Stage Branching Troubleshooting Scenarios (Part 1: Scenarios 156–173)
 * Covers 18 end-to-end Wi-Fi, CAPWAP, 802.1X/ISE, non-Wi-Fi L3/L4 traps, RF/airtime, and industrial roaming incidents:
 *   156. wifi-sim-ap-no-discover-opt43     — AP cannot discover WLC (malformed Option 43 hex)
 *   157. wifi-sim-ap-join-cert-expiry      — AP discovers WLC but fails DTLS join (NTP skew / expired MIC)
 *   158. wifi-sim-ap-bootloop-image-mismatch — AP boot loop after WLC upgrade (incompatible image / flash full)
 *   159. wifi-sim-capwap-mtu-frag-blackhole — CAPWAP control joins, data drops large frames (MTU/DF blackhole)
 *   160. wifi-sim-ssid-missing-policy-tag  — AP online, SSID missing (default-policy-tag trap)
 *   161. wifi-sim-assoc-reject-rates-pmf   — Association failure (PMF mismatch / disabled legacy rates)
 *   162. wifi-sim-eaptls-cert-eku-fail     — 802.1X EAP-TLS fails (missing Client Auth EKU 1.3.6.1.5.5.7.3.2)
 *   163. wifi-sim-radius-timeout-shared-secret — RADIUS timeout (wrong shared secret / ACL blocking UDP 1812)
 *   164. wifi-sim-ise-authz-wrong-vlan     — ISE Access-Accept yet wrong VLAN (AAA override missing on Policy Profile)
 *   165. wifi-sim-dhcp-exhaustion-post-assoc — Associated + authenticated OK, no IP (DHCP scope exhausted — NOT Wi-Fi)
 *   166. wifi-sim-dns-fail-connected-no-inet — Valid IP, "Connected, no internet" (DNS ACL drop — NOT Wi-Fi)
 *   167. wifi-sim-slow-wifi-strong-rssi-util — Strong -48 dBm RSSI, 3 Mbps throughput (88% channel util + 1 Mbps basic rate)
 *   168. wifi-sim-high-retries-hidden-node — High retry rate in aisle (hidden-node collisions & asymmetric power)
 *   169. wifi-sim-sticky-client-tx-power   — Sticky client won't roam at -81 dBm (AP Tx 20 dBm vs handheld 11 dBm)
 *   170. wifi-sim-voip-teams-roam-drop     — Voice call drops every 30m walk (missing 802.11r / full EAP-TLS reauth latency)
 *   171. wifi-sim-warehouse-scanner-drop   — Barcode scanners freeze entering aisle 7 (metal rack reflection + power-save)
 *   172. wifi-sim-agv-roam-gap-safety      — AGV triggers e-stop on handoff (roaming gap > 300ms + DFS channel move)
 *   173. wifi-sim-dfs-radar-storm-rrm      — Entire floor drops every afternoon (DFS radar NOP + RRM DCA churn)
 *
 * Strictly synthetic RFC 5737 / lab documentation IPv4 ranges; 100% offline-compatible.
 * All CLI outputs and packet/trace snippets are simulated (Device tested: 0).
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

  const batch5c3Part1 = [
    // 156. AP cannot discover WLC — malformed Option 43 hex
    makeScenario({
      id: 'wifi-sim-ap-no-discover-opt43',
      title: 'New Catalyst 9130AX APs Pull Valid DHCP IP Yet Never Discover Catalyst 9800 WLC',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 IOS-XE 17.12.x / CAPWAP Discovery / DHCP Option 43',
      stage1: {
        ticketSummary:
          'Twelve newly mounted Catalyst 9130AX APs in Building 4 (`VLAN 210`, `10.240.210.0/24`) received DHCP addresses and ping their default gateway, yet zero join attempts appear on the Catalyst 9800-40 HA pair (`WMI 10.240.10.20`).',
        reportedTopology:
          '`AP (VLAN 210, 10.240.210.101..112)` -> `C9300-ACC04` -> `CORE-01 (DHCP relay/server)` -> routed transit -> `C9800-40-WLC (WMI 10.240.10.20, Backup 10.240.10.21)`.',
        initialConstraints:
          'Do not convert APs to static controller IPs as a permanent workaround; fix automated DHCP discovery without impacting existing Building 1–3 scopes.'
      },
      stage2Probes: [
        {
          id: 'wifi156-probe-ap-capwap-log',
          label: 'Console into one AP (`AP-B4-01`) and check `show capwap client config` plus `debug capwap client events`',
          command:
            'show capwap client config\nshow capwap client rcb\ndebug capwap client events',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AP-B4-01# show capwap client config\n' +
            'AP IP Address: 10.240.210.101  Mask: 255.255.255.0  GW: 10.240.210.1\n' +
            'DHCP Server:   10.240.1.50\n' +
            'DHCP Opt 43:   10.240.10.32, 10.240.10.33\n' +
            '*Dec 19 08:11:04.210: %CAPWAP-3-EVENTLOG: Sending Discovery Request to 10.240.10.32 (UDP 5246)\n' +
            '*Dec 19 08:11:09.212: %CAPWAP-3-EVENTLOG: Sending Discovery Request to 10.240.10.33 (UDP 5246)\n' +
            '*Dec 19 08:11:19.220: %CAPWAP-3-EVENTLOG: Discovery Request sent to 255.255.255.255 - no response',
          analysis:
            'High-signal isolation (+3 min MTTR): The AP parsed DHCP Option 43 and is actively sending CAPWAP discovery requests to `10.240.10.32` and `10.240.10.33`—neither of which is the actual WLC (`10.240.10.20` / `.21`).'
        },
        {
          id: 'wifi156-probe-dhcp-option43',
          label: 'Inspect DHCP pool `VLAN210-AP-MGMT` Option 43 hex encoding on `CORE-01`',
          command:
            'show running-config | section ip dhcp pool VLAN210-AP-MGMT\nshow ip dhcp binding 10.240.210.101',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CORE-01# show running-config | section ip dhcp pool VLAN210-AP-MGMT\n' +
            'ip dhcp pool VLAN210-AP-MGMT\n' +
            ' network 10.240.210.0 255.255.255.0\n' +
            ' default-router 10.240.210.1\n' +
            ' option 43 hex f108.0af0.0a20.0af0.0a21\n' +
            ' option 60 ascii "Cisco AP c9130"\n' +
            '! Hex check: 0x0a=10, 0xf0=240, 0x0a=10, 0x20=32 (NOT 20!), 0x21=33 (NOT 21!)',
          analysis:
            'High-signal confirmation (+2 min MTTR): The engineer encoded decimal `.20` and `.21` literally as hex `0x20` (`32`) and `0x21` (`33`). Correct hex for `10.240.10.20` and `10.240.10.21` is `0af00a14` and `0af00a15`.'
        },
        {
          id: 'wifi156-probe-wlc-radio',
          label: 'Check RF Profile channel width and 5 GHz radio status on `C9800-40-WLC`',
          command: 'show ap summary\nshow wireless profile rf summary',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show ap summary\n' +
            'Number of APs: 48 (Building 1-3 all Registered; 0 entries for Building 4 MACs)\n' +
            'RF profiles active; unrelated to unjoined APs.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Unjoined APs never touch RF profiles. Always confirm CAPWAP discovery target IP and L3 UDP `5246` reachability first.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi156-hyp-1',
          label: 'DHCP pool `VLAN210-AP-MGMT` contains malformed Option 43 hex (`f108.0af0.0a20.0af0.0a21`), causing APs to send CAPWAP Discovery Requests to nonexistent IPs `10.240.10.32` / `.33` instead of WLC `10.240.10.20` / `.21`.',
          isCorrect: true,
          feedback:
            'Confirmed by both AP event logs and DHCP pool config: `0x20` decodes to decimal `32` and `0x21` to `33`. Fixing Option 43 to `f108.0af0.0a14.0af0.0a15` targets the real WLCs.'
        },
        {
          id: 'wifi156-hyp-2',
          label: 'Firewall ACL drops UDP `5246` between `VLAN 210` and `10.240.10.20`.',
          isCorrect: false,
          feedback:
            'Disproved: The AP never even sent a unicast Discovery Request to `10.240.10.20`; it sent to `.32` and `.33` parsed from Option 43.'
        },
        {
          id: 'wifi156-hyp-3',
          label: 'Catalyst 9130AX APs cannot join Catalyst 9800-40 running IOS-XE `17.12.x` without manual license activation.',
          isCorrect: false,
          feedback:
            'Disproved: 9130AX is natively supported on IOS-XE `17.12.x`, and zero Discovery packets ever reached the WLC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi156-act-safe',
            label: 'Back up the `VLAN210-AP-MGMT` pool stanza, replace Option 43 with validated TLV hex `f108.0af0.0a14.0af0.0a15` (type `f1`, length `08` for 2 IPv4s, `10.240.10.20` + `10.240.10.21`), bounce AP PoE ports or renew DHCP leases in a pilot batch, and verify CAPWAP join.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: resolves Option 43 encoding centrally so every current and replacement AP discovers the HA WLC pair automatically.'
          },
          {
            id: 'wifi156-act-static-cli',
            label: 'SSH/console into all 12 APs and hardcode `capwap ap primary-base WLC1 10.240.10.20`.',
            isSafe: false,
            feedback:
              'Violates operational constraints: leaves broken DHCP Option 43 for future RMA swaps and creates manual config drift.'
          },
          {
            id: 'wifi156-act-ip-helper',
            label: 'Configure `ip forward-protocol udp 5246` and broadcast helper addresses across every campus core SVI.',
            isSafe: false,
            feedback:
              'Poor architecture & blast radius: unnecessarily forwards broadcast CAPWAP discovery across unrelated L3 segments instead of fixing Option 43.'
          }
        ],
        preconditions: [
          'Verify exact WLC Wireless Management Interface (WMI) IP (`10.240.10.20`) and standby/secondary IP (`10.240.10.21`) from `show wireless interface summary`.',
          'Convert decimal octets to 2-digit lowercase hex programmatically (e.g., `10.240.10.20` -> `0a.f0.0a.14`) and double-check TLV length byte (`04` per IPv4 address).'
        ],
        riskWarning:
          'Editing the wrong DHCP pool or supplying an odd TLV length byte (`f104` with 8 bytes) can prevent healthy Building 1–3 APs from rediscovering the WLC after lease renewal or reboot.',
        fixCommands:
          '! Cisco IOS-XE DHCP server (CORE-01) — verify pool name first\n' +
          'configure terminal\n' +
          ' ip dhcp pool VLAN210-AP-MGMT\n' +
          '  no option 43\n' +
          '  option 43 hex f108.0af0.0a14.0af0.0a15\n' +
          'end\n' +
          '! Renew DHCP lease on pilot AP switchport (PoE cycle) and confirm join:\n' +
          '! (C9300-ACC04) interface Gi1/0/1 -> shutdown / wait 5s / no shutdown',
        rollbackCommands:
          'configure terminal\n' +
          ' ip dhcp pool VLAN210-AP-MGMT\n' +
          '  no option 43\n' +
          '  option 43 hex f108.0af0.0a20.0af0.0a21\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'AP-B4-01# show capwap client config | include Opt 43|Controller\n' +
          'DHCP Opt 43:   10.240.10.20, 10.240.10.21\n' +
          'C9800-40-WLC# show ap summary | include AP-B4\n' +
          'AP-B4-01   3   C9130AXI-E  aa11.bb22.cc01  default-location  Registered  10.240.210.101',
        preventionSummary:
          'Generate DHCP Option 43 TLV strings strictly via automation/CI unit tests that decode hex back to expected IPv4 strings before deployment, and consider DNS `CISCO-CAPWAP-CONTROLLER.<domain>` as a secondary discovery method.'
      }
    }),

    // 157. AP discovers WLC but fails DTLS join — NTP clock skew / expired MIC
    makeScenario({
      id: 'wifi-sim-ap-join-cert-expiry',
      title: 'Warehouse APs Discover WLC Yet Loop at DTLS Handshake Failure After Power Outage',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9800 IOS-XE 17.12.x / CAPWAP DTLS / MIC & NTP',
      stage1: {
        ticketSummary:
          'Following a UPS maintenance event in Logistics Annex (`Site-L02`), 18 older Catalyst 2802I/3802I APs fail to rejoin `C9800-40-WLC` (`10.240.10.20`). Newer C9120AX APs in the same VLAN rejoined cleanly.',
        reportedTopology:
          '`Annex APs (VLAN 220, 10.240.220.0/24)` -> `L02-ACC02` -> WAN -> `C9800-40-WLC (10.240.10.20)` & `NTP 10.240.1.250`.',
        initialConstraints:
          'Do not disable DTLS encryption on CAPWAP control traffic; determine why the X.509 handshake fails specifically after the power outage.'
      },
      stage2Probes: [
        {
          id: 'wifi157-probe-wlc-join-stats',
          label: 'Check `show wireless stats ap join summary` and `show ap join stats detail <mac>` on `C9800-40-WLC`',
          command:
            'show wireless stats ap join summary\nshow wireless stats ap join detail mac-address aa11.2233.4401\nshow logging | include DTLS|CERT|EXPIRED',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show wireless stats ap join detail mac-address aa11.2233.4401\n' +
            'Discovery Phase:  Completed (10.240.10.20)\n' +
            'DTLS Phase:       Failed — Reason: Peer certificate not yet valid / expired (Alert 45: certificate_expired)\n' +
            'AP MIC Validity:  NotBefore 2016-04-12  NotAfter 2026-04-12  (Issuer: Cisco Manufacturing CA)',
          analysis:
            'High-signal isolation (+3 min MTTR): Discovery succeeds, then DTLS rejects the AP certificate with `certificate_expired`. Two checks are now mandatory: actual WLC/AP clock (`NTP`) AND MIC expiration date.'
        },
        {
          id: 'wifi157-probe-clock-ntp',
          label: 'Verify `show clock`, `show ntp status`, and `show crypto pki certificates` on both WLC and failing AP',
          command:
            'show clock\nshow ntp status\nshow wireless management trustpoint\nshow crypto pki certificates CISCO_IDEVID_SUDI',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show clock\n' +
            '09:14:22.401 UTC Sat Dec 19 2026\n' +
            'C9800-40-WLC# show ntp status\n' +
            'Clock is synchronized, stratum 3, reference is 10.240.1.250\n' +
            'AP-L02-04# show clock\n' +
            '*00:08:11.012 UTC Thu Jan 01 1970  (no RTC battery; awaiting WLC DTLS time sync)\n' +
            'AP-L02-04# show crypto pki certificates CISCO_IDEVID_SUDI\n' +
            'Validity Date: start 2016-04-12  end 2026-04-12 (EXPIRED 8 months ago!)',
          analysis:
            'High-signal root cause (+2 min MTTR): WLC clock is accurate (`2026-12-19`). The Annex 2802I APs have **no hardware RTC** and rebooted after the UPS event with a **genuinely expired 10-year MIC** (`2026-04-12`). Previously, they stayed joined in RAM only because they had never rebooted since April 2026! (On IOS-XE, WLC also validates `cert-expiry-ignore` policy and LSC options.)'
        },
        {
          id: 'wifi157-probe-ping-mtu',
          label: 'Run extended ping with 1400-byte payload from `L02-ACC02` to `10.240.10.20`',
          command: 'ping 10.240.10.20 size 1400 repeat 10',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Success rate is 100 percent (10/10), round-trip min/avg/max = 4/5/6 ms.',
          analysis:
            'Low-signal probe (+6 min MTTR): Transport reachability is healthy and newer C9120AX APs joined on the exact same subnet. DTLS certificate logs point directly to X.509 validity.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi157-hyp-1',
          label: 'The legacy 2802I/3802I APs hold expired 10-year MIC certificates (`NotAfter 2026-04-12`); after the UPS reboot cleared their active DTLS sessions, `C9800-40-WLC` (synced via NTP to `2026-12-19`) rejected their DTLS handshake with `certificate_expired`.',
          isCorrect: true,
          feedback:
            'Confirmed by WLC DTLS alert 45, NTP sync status, and `show crypto pki certificates` showing `end 2026-04-12`—while newer C9120AX APs with valid MICs rejoined immediately.'
        },
        {
          id: 'wifi157-hyp-2',
          label: 'DHCP Option 43 broke in `VLAN 220` during the UPS failover.',
          isCorrect: false,
          feedback:
            'Disproved: `show wireless stats ap join detail` proves Discovery completed and newer APs in `VLAN 220` rejoined cleanly.'
        },
        {
          id: 'wifi157-hyp-3',
          label: 'WLC NTP server drifted backward to `2010`, causing certificate `not_yet_valid` errors.',
          isCorrect: false,
          feedback:
            'Disproved: `show ntp status` confirms WLC is synchronized to stratum 3 at `2026-12-19`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi157-act-safe',
            label: 'For emergency temporary recovery, apply a scoped, time-bounded change enabling `ap auth-list` / `wireless management trustpoint` `cert-expiry-ignore mic` (per Cisco IOS-XE MIC expiry bulletin) only after CAB approval, immediately verify join, then migrate affected APs to PKI Locally Significant Certificates (LSC) or schedule hardware refresh.',
            isSafe: true,
            feedback:
              'Correct controlled remediation: follows Cisco official mitigation for expired MICs while keeping DTLS encryption active and planning permanent LSC/hardware replacement.'
          },
          {
            id: 'wifi157-act-wlc-clock',
            label: 'Manually set the Catalyst 9800 WLC clock back to `2025-01-01` and disable NTP permanently.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: breaks RADIUS/ISE TLS, syslog audit integrity, Catalyst Center telemetry, and SAML/HTTPS admin certificates.'
          },
          {
            id: 'wifi157-act-disable-dtls',
            label: 'Disable DTLS on the CAPWAP control plane across the entire WLC.',
            isSafe: false,
            feedback:
              'Violates security policy (and IOS-XE does not allow unencrypted CAPWAP control plane for AP authentication). Never bypass control-plane DTLS.'
          }
        ],
        preconditions: [
          'Confirm exact Cisco Field Notice / IOS-XE release behavior for `ap cert-expiry-ignore mic` on Catalyst 9800 (`17.12.x`). Note: `cert-expiry-ignore` only suppresses expiry checks—it does not weaken DTLS cipher negotiation.',
          'Document CAB exception ticket, affected AP models, and expiration deadline for retiring `cert-expiry-ignore` once LSCs or replacement APs are installed.'
        ],
        riskWarning:
          'Do NOT change WLC system clock backward to work around expired AP MICs—doing so triggers outages across ISE EAP/TLS, Smart Licensing, and SNMPv3/HTTPS management. Also note that `cert-expiry-ignore mic` increases risk from compromised retired AP hardware if MAC authorization lists are absent.',
        fixCommands:
          '! Step 1: CAB-approved temporary emergency bypass (keeps DTLS active)\n' +
          'configure terminal\n' +
          ' wireless config global\n' +
          '  ap cert-expiry-ignore mic enable\n' +
          'end\n' +
          '! Alternative permanent PKI step (before disabling bypass): enroll APs in Enterprise CA LSC\n' +
          '! (After LSC enrollment, verify: show ap lsc status)',
        rollbackCommands:
          'configure terminal\n' +
          ' wireless config global\n' +
          '  no ap cert-expiry-ignore mic enable\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-40-WLC# show ap summary | include AP-L02\n' +
          'AP-L02-04   2   AIR-AP2802I-E   aa11.2233.4401   Site-L02   Registered   10.240.220.14\n' +
          'C9800-40-WLC# show wireless stats ap join summary | include Joined\n' +
          'Total Joined APs: 18/18 in Site-L02 (DTLS Encrypted: Yes)',
        preventionSummary:
          'Track AP MIC `NotAfter` dates in CMDB/Catalyst Center inventory alerts at 180/90/30 days before expiry, enforce valid NTP everywhere, and deploy Locally Significant Certificates (LSC) or hardware refresh ahead of MIC expiration.'
      }
    }),

    // 158. AP boot loop after WLC upgrade — incompatible image / flash full
    makeScenario({
      id: 'wifi-sim-ap-bootloop-image-mismatch',
      title: 'C9120AX APs Enter Download/Reboot Loop After WLC Upgrade to IOS-XE 17.12.4',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9800 IOS-XE 17.12.4 / AP Image Predownload & Flash',
      stage1: {
        ticketSummary:
          'During a Saturday maintenance window, `C9800-40-WLC` upgraded from `17.6.5` to `17.12.4`. Building 2 APs (`C9120AXI-E`) repeatedly join for ~90 seconds, fail image download, disconnect, and reboot. Building 1 C9130AX APs are fine.',
        reportedTopology:
          '`C9800-40-WLC (17.12.4, WMI 10.240.10.20)` -> `WAN 50 Mbps` -> `B2-ACC01 (12x C9120AXI-E, 10.240.230.0/24)`.',
        initialConstraints:
          'Do not downgrade the entire WLC before diagnosing why only Building 2 C9120AX APs fail to swap images.'
      },
      stage2Probes: [
        {
          id: 'wifi158-probe-ap-flash',
          label: 'Inspect `show ap image`, `show flash:` and console boot log on a looping AP (`AP-B2-03`)',
          command:
            'show ap image\nshow flash:\nshow version | include Image|Flash',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AP-B2-03# show flash:\n' +
            'Total flash: 249 MB   Used: 238 MB   Free: 11 MB\n' +
            '  112 MB  ap1g7-k9w8-tar.17.6.5.tar\n' +
            '  114 MB  ap1g7-k9w8-tar.17.3.8.tar  (orphaned old backup image!)\n' +
            '*Dec 19 02:14:19: %CAPWAP-3-EVENTLOG: Image download failed — Not enough free space in flash (need 128 MB, avail 11 MB)\n' +
            '*Dec 19 02:14:21: %CAPWAP-3-EVENTLOG: Reloading AP to retry CAPWAP download',
          analysis:
            'High-signal isolation (+3 min MTTR): The AP carries two prior images totaling ~226 MB plus logs, leaving only 11 MB free—insufficient to unpack the ~128 MB `ap1g7` `17.12.4` image during CAPWAP download!'
        },
        {
          id: 'wifi158-probe-wlc-predownload',
          label: 'Check WLC `show ap image summary` and `show wireless stats ap join detail` for AP-B2-03',
          command:
            'show ap image summary\nshow wireless stats ap join detail mac-address bb22.cc33.dd03\nshow running-config | include ap upgrade staggered',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show ap image summary\n' +
            'AP-B2-03   Primary: 17.6.5.202   Backup: 17.3.8.11   Predownload: FAILED (Insufficient Memory/Flash)\n' +
            'Note: 12 APs simultaneously retrying CAPWAP image transfer over WAN link (saturating download timers).',
          analysis:
            'High-signal confirmation (+2 min MTTR): WLC records `Predownload: FAILED (Insufficient Memory/Flash)` and simultaneous retries compound WAN congestion.'
        },
        {
          id: 'wifi158-probe-cdp-power',
          label: 'Verify PoE wattage budget on `B2-ACC01` via `show power inline`',
          command: 'show power inline',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'B2-ACC01# show power inline\n' +
            'Available: 740W  Used: 298W  Remaining: 442W (all Gi1/0/1-12 drawing 21.4W Class 4 PoE+).',
          analysis:
            'Low-signal probe (+6 min MTTR): Ample PoE+ headroom exists; the reboot is triggered explicitly by failed CAPWAP image download rather than brownout power cycling.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi158-hyp-1',
          label: 'Building 2 `C9120AXI-E` APs retained orphaned secondary images in flash (only ~11 MB free), preventing the `17.12.4` `ap1g7` image from downloading and causing repeated CAPWAP download/reload loops.',
          isCorrect: true,
          feedback:
            'Confirmed by both AP `show flash:` (`11 MB free`, needs `~128 MB`) and WLC `show ap image summary` (`Predownload: FAILED (Insufficient Memory/Flash)`).'
        },
        {
          id: 'wifi158-hyp-2',
          label: 'Cisco removed support for `C9120AXI-E` entirely in IOS-XE `17.12.4`.',
          isCorrect: false,
          feedback:
            'Disproved: `C9120AXI-E` is supported on `17.12.4`; the failure is local flash exhaustion during `ap1g7` download.'
        },
        {
          id: 'wifi158-hyp-3',
          label: 'Building 2 access switch `B2-ACC01` ran out of PoE budget after the upgrade.',
          isCorrect: false,
          feedback:
            'Disproved: `show power inline` shows 442 W remaining across `B2-ACC01`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi158-act-safe',
            label: 'Use staggered AP upgrade (`ap upgrade staggered`) to limit concurrent WAN transfers, clean obsolete backup images (`ap name <ap> clear image` / `test capwap` or AP `delete /force` of `17.3.8`), verify free flash headroom, and execute controlled predownload + swap for a 1-AP pilot before the remaining 11.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: reclaims flash safely, avoids WAN retry storms, and validates the `17.12.4` boot on one pilot AP first.'
          },
          {
            id: 'wifi158-act-format-flash',
            label: 'Run `format flash:` on all 12 APs simultaneously over the WAN.',
            isSafe: false,
            feedback:
              'High bricking risk: formatting flash removes the working `17.6.5` recovery image and risks stranding APs in ROMMON if WAN drops.'
          },
          {
            id: 'wifi158-act-poe-bounce',
            label: 'Cycle PoE on all 12 ports simultaneously every 2 minutes until they join.',
            isSafe: false,
            feedback:
              'Worsens outage: interrupts any active flash write and never clears the orphaned `17.3.8` file consuming 114 MB.'
          }
        ],
        preconditions: [
          'Check WLC compatibility matrix confirming `C9120AXI-E` support on `17.12.4` and verify `ap1g7` file integrity inside WLC `bootflash:`.',
          'Check free space on at least one pilot AP before wiping ONLY the non-running backup image.'
        ],
        riskWarning:
          'Never delete the currently active running image (`Primary`) or execute `format flash:` remotely—only delete obsolete unused `Backup` image directories/files or use IOS-XE `ap image` cleanup workflows.',
        fixCommands:
          '! On C9800-40-WLC: enable staggered upgrade (throttle concurrent WAN downloads)\n' +
          'ap upgrade staggered one-shot 10-percent\n' +
          '! On pilot AP-B2-03 (or via Catalyst Center / WLC SSH):\n' +
          'delete /recursive /force flash:/ap1g7-k9w8-tar.17.3.8.tar\n' +
          '! Trigger single-AP predownload and monitor completion\n' +
          'ap name AP-B2-03 image predownload\n' +
          'show ap image summary | include AP-B2-03',
        rollbackCommands:
          '! If a pilot AP hits defects on 17.12.4 (before clearing 17.6.5), swap back:\n' +
          'ap name AP-B2-03 image swap\n' +
          '! Only abort staggered wave if >1 pilot fails:\n' +
          'ap upgrade staggered abort',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'AP-B2-03# show flash: | include Free\n' +
          'Total flash: 249 MB   Used: 118 MB   Free: 131 MB\n' +
          'C9800-40-WLC# show ap image summary | include AP-B2-03\n' +
          'AP-B2-03   Primary: 17.12.4.12   Backup: 17.6.5.202   Predownload: Complete',
        preventionSummary:
          'Run a pre-upgrade readiness script verifying `free_flash` and `ap image predownload` completion across every AP model group 48 hours before any WLC maintenance window, and always use staggered/rolling AP upgrades on WAN sites.'
      }
    }),

    // 159. CAPWAP control joins, data drops large frames — MTU/DF blackhole
    makeScenario({
      id: 'wifi-sim-capwap-mtu-frag-blackhole',
      title: 'Remote Branch APs Join WLC Normally Yet Users Time Out Loading TLS Pages & Large Files',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 IOS-XE 17.12.x / CAPWAP Data Tunnel MTU & PMTUD',
      stage1: {
        ticketSummary:
          'After a carrier MPLS/IPsec CPE swap at Branch `FR-S04`, APs remain `Registered` on `C9800-40-WLC` (central-switching Policy Profile), and users pass DNS, ping (`64B`), and SSH auth—yet HTTPS websites hang during TLS Certificate handshake and SMB file copies stall at 0%.',
        reportedTopology:
          '`Client (MTU 1500)` -> `AP-FR04` -> `CAPWAP Data Tunnel (UDP 5247)` -> `IPsec WAN CPE (MTU 1400)` -> `C9800-40-WLC (WMI 10.240.10.20)`.',
        initialConstraints:
          'Do not switch Branch `FR-S04` to FlexConnect local switching without approving security/firewall zoning changes; fix the existing CAPWAP path cleanly.'
      },
      stage2Probes: [
        {
          id: 'wifi159-probe-df-ping',
          label: 'Run DF-bit ICMP sweep from AP-FR04 (or access switch SVI) toward `10.240.10.20` at sizes 1300–1500 B',
          command:
            'ping 10.240.10.20 size 1300 df-bit repeat 5\nping 10.240.10.20 size 1400 df-bit repeat 5\nping 10.240.10.20 size 1500 df-bit repeat 5',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ping 10.240.10.20 size 1300 df-bit -> !!!!! (100%)\n' +
            'ping 10.240.10.20 size 1400 df-bit -> ..... (0%, no ICMP Frag Needed returned!)\n' +
            'ping 10.240.10.20 size 1500 df-bit -> ..... (0%)\n' +
            'Binary search max unfragmented IP packet = 1372 bytes (1344B payload + 28B ICMP/IP).',
          analysis:
            'High-signal isolation (+3 min MTTR): The swapped carrier IPsec CPE caps path MTU near `1372 B` AND suppresses ICMPv4 Type 3 Code 4 (`Fragmentation Needed`), creating a classic PMTUD blackhole inside CAPWAP Data UDP `5247`!'
        },
        {
          id: 'wifi159-probe-ap-mtu',
          label: 'Check AP CAPWAP path MTU and WLC AP Join Profile `capwap path-mtu` setting',
          command:
            'show wireless profile ap join detailed FR-S04-JOIN | include MTU|DTLS|UDP\nshow capwap client config | include MTU',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show wireless profile ap join detailed FR-S04-JOIN\n' +
            'CAPWAP Path MTU Discovery: Enabled (configured max: 1485 bytes)\n' +
            'CAPWAP Data DTLS Encryption: Disabled\n' +
            'AP-FR04# show capwap client config | include MTU\n' +
            'Discovered Path MTU: 1485 bytes (stale/blackholed — ICMP Type 3 Code 4 blocked!)',
          analysis:
            'High-signal confirmation (+2 min MTTR): Because ICMP Type 3 Code 4 is filtered by the new CPE firewall policy, CAPWAP PMTUD stays stuck believing `1485 B` succeeds. Outer IP+UDP+CAPWAP (~36–44 B overhead, higher with DTLS) exceeds `1372 B` and silently drops.'
        },
        {
          id: 'wifi159-probe-rf-noise',
          label: 'Check 5 GHz SNR and co-channel interference at `FR-S04`',
          command: 'show ap dot11 5ghz summary',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Average SNR: 31 dB (site baseline nominal); Channel Util: 18%.',
          analysis:
            'Low-signal probe (+5 min MTTR): Clean RF cannot explain deterministic drops strictly correlated with packet size (`> 1372 B`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi159-hyp-1',
          label: 'The new IPsec CPE limits WAN path MTU (~1372 B) and blocks ICMP Type 3 Code 4 (`Fragmentation Needed`), causing CAPWAP PMTUD to keep a 1485 B MTU and silently blackhole large data frames (TLS certs, SMB) while small keepalives pass.',
          isCorrect: true,
          feedback:
            'Confirmed by DF-bit sweep (1300 B passes, 1400 B drops silently) and CAPWAP Path MTU stuck at `1485 B`.'
        },
        {
          id: 'wifi159-hyp-2',
          label: 'ISE is blocking HTTPS traffic with a dACL after initial authentication.',
          isCorrect: false,
          feedback:
            'Disproved: DNS, ping, and SSH pass cleanly, and the DF-bit test fails at Layer 3 directly toward the WLC WMI without any client traffic involved.'
        },
        {
          id: 'wifi159-hyp-3',
          label: 'AP radio power dropped during the CPE swap, causing packet loss on 5 GHz.',
          isCorrect: false,
          feedback:
            'Disproved: RF stats show low utilization (18%) and strong SNR (31 dB), and drops correlate strictly with frame size.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi159-act-safe',
            label: 'Unblock ICMPv4 Type 3 Code 4 (`Fragmentation Needed`) / ICMPv6 Type 2 along the WAN CPE path, explicitly tune the `FR-S04-JOIN` AP Join Profile `capwap` MTU below the verified WAN ceiling (e.g., 1300–1320 B with margin for DTLS/outer headers), apply TCP MSS clamping on the routed client interface (~1260 B), and retest large TLS/SMB transfers.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: fixes both PMTUD signaling and CAPWAP outer-frame sizing without sacrificing central-switching security architecture.'
          },
          {
            id: 'wifi159-act-ignore-mtu',
            label: 'Set client laptop NIC MTUs manually to 1000 bytes via PowerShell.',
            isSafe: false,
            feedback:
              'Unmaintainable workaround: breaks BYOD, mobile devices, and printers while leaving the broken WAN PMTUD blackhole untouched.'
          },
          {
            id: 'wifi159-act-allow-all-icmp',
            label: 'Replace the entire branch firewall policy with `permit ip any any`.',
            isSafe: false,
            feedback:
              'Severe security violation: only specific ICMP PMTUD types (`unreachable` / `packet-too-big`) are needed—not disabling all security controls.'
          }
        ],
        preconditions: [
          'Verify exact outer path MTU with DF-bit binary search across BOTH primary and backup WAN circuits (e.g., broadband IPsec may be smaller than MPLS).',
          'Remember that enabling CAPWAP Data DTLS adds extra header/IV/MAC overhead beyond plain UDP+CAPWAP (~29–64 B depending on cipher).'
        ],
        riskWarning:
          'Changing `capwap` tunnel MTU settings or `udp-port` parameters inside an AP Join Profile may briefly reset/re-establish CAPWAP sessions for APs using that profile; schedule a brief branch window or test on a single-AP clone profile first.',
        fixCommands:
          '! 1. On Branch WAN Firewall / CPE ACL: permit ICMP Fragmentation Needed\n' +
          'ip access-list extended WAN_IN_ACL\n' +
          ' permit icmp any any packet-too-big\n' +
          '! 2. On C9800-40-WLC: tune AP Join Profile for safe outer MTU (below 1372B)\n' +
          'configure terminal\n' +
          ' ap profile FR-S04-JOIN\n' +
          '  capwap path-mtu 1300\n' +
          '! 3. On Branch / DC L3 router facing wireless subnet: clamp TCP MSS\n' +
          'interface Tunnel10\n' +
          ' ip tcp adjust-mss 1220\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' ap profile FR-S04-JOIN\n' +
          '  no capwap path-mtu\n' +
          'interface Tunnel10\n' +
          ' no ip tcp adjust-mss\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'AP-FR04# show capwap client config | include MTU\n' +
          'Discovered Path MTU: 1300 bytes\n' +
          'Client laptop: curl -I https://intranet.corp.example -> HTTP/1.1 200 OK (TLS 1.3 handshake 118 ms)\n' +
          'SMB 250 MB test copy: Completed at expected branch WAN rate with 0 TCP retransmissions spikes.',
        preventionSummary:
          'Bake automated DF-bit MTU checks (1300/1400/1472/1500 B) and ICMPv4/v6 PMTUD verification into every carrier CPE swap checklist, and prefer FlexConnect local switching for remote sites with tight IPsec MTUs where architecture permits.'
      }
    }),

    // 160. AP online, SSID missing — default-policy-tag trap
    makeScenario({
      id: 'wifi-sim-ssid-missing-policy-tag',
      title: 'Replacement AP Registers Cleanly on C9800 Yet Broadcasts Zero Corporate SSIDs',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 IOS-XE 17.12.x / Tag Model (Policy, Site, RF)',
      stage1: {
        ticketSummary:
          'A field tech swapped a damaged AP in Executive Conference Room 3B (`AP-HQ-3B-RMA`). The replacement AP shows `Registered` in green on `C9800-40-WLC`, yet executives report Wi-Fi disappeared inside Room 3B while adjacent Room 3A works normally.',
        reportedTopology:
          '`AP-HQ-3B-RMA (MAC cc33.dd44.ee55)` -> `C9800-40-WLC (10.240.10.20)` -> Tags expected: `CORP-POLICY-TAG`, `HQ-FL3-SITE-TAG`, `HQ-RF-TAG`.',
        initialConstraints:
          'Do NOT add `CORP-WLAN` to `default-policy-tag`, as doing so would broadcast corporate SSIDs onto uncommissioned staging/warehouse APs.'
      },
      stage2Probes: [
        {
          id: 'wifi160-probe-ap-tag-summary',
          label: 'Check assigned Policy/Site/RF tags and active WLANs on `AP-HQ-3B-RMA` vs neighbor `AP-HQ-3A`',
          command:
            'show ap tag summary | include AP-HQ-3\nshow ap name AP-HQ-3B-RMA wlan summary\nshow ap name AP-HQ-3A wlan summary',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show ap tag summary | include AP-HQ-3\n' +
            'AP-HQ-3A        HQ-FL3-POLICY-TAG    HQ-FL3-SITE-TAG    HQ-RF-TAG    Static\n' +
            'AP-HQ-3B-RMA    default-policy-tag   default-site-tag   default-rf-tag   Default\n\n' +
            'C9800-40-WLC# show ap name AP-HQ-3B-RMA wlan summary\n' +
            'Number of WLANs broadcasting: 0\n' +
            'C9800-40-WLC# show ap name AP-HQ-3A wlan summary\n' +
            'WLAN 1: CORP-WIFI (Enabled)   WLAN 2: GUEST-WIFI (Enabled)',
          analysis:
            'High-signal isolation (+2 min MTTR): The RMA AP joined with a brand-new Base Radio MAC (`cc33.dd44.ee55`) not mapped in `ap <mac>` static tag table, so C9800 fell back to `default-policy-tag` (intentionally empty), broadcasting zero SSIDs!'
        },
        {
          id: 'wifi160-probe-dot11-admin',
          label: 'Verify radio operational state and `Policy Tag -> WLAN` mapping on `C9800-40-WLC`',
          command:
            'show ap name AP-HQ-3B-RMA config dot11 5ghz | include Admin|Oper|Channel\nshow wireless tag policy detailed default-policy-tag',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '5 GHz Radio: Admin State Enabled, Oper State UP, Channel 36\n' +
            'default-policy-tag: WLAN-Policy Maps = 0 (empty by security design).',
          analysis:
            'High-signal confirmation (+2 min MTTR): Radios are physically UP—only the missing tag mapping prevents WLAN BSSIDs from spawning.'
        },
        {
          id: 'wifi160-probe-switchport',
          label: 'Check access switchport VLAN and trunk errors on `HQ-ACC03`',
          command: 'show interface Gi2/0/14 status\nshow interface Gi2/0/14 counters errors',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Gi2/0/14 connected  210  full  1000  (0 CRC/input errors; same AP mgmt VLAN as Room 3A).',
          analysis:
            'Low-signal probe (+5 min MTTR): Switchport is healthy and AP is already `Registered` on the WLC. Layer 1/2 cabling cannot explain an empty `default-policy-tag`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi160-hyp-1',
          label: 'The RMA AP joined with an unmapped Base Radio MAC (`cc33.dd44.ee55`), causing C9800 to place it into the empty `default-policy-tag` instead of `HQ-FL3-POLICY-TAG`, so zero WLANs are broadcast.',
          isCorrect: true,
          feedback:
            'Confirmed by `show ap tag summary`: `AP-HQ-3A` carries `HQ-FL3-POLICY-TAG` while `AP-HQ-3B-RMA` sits in `default-policy-tag` with 0 WLANs.'
        },
        {
          id: 'wifi160-hyp-2',
          label: 'The AP 5 GHz radio failed hardware POST and disabled itself.',
          isCorrect: false,
          feedback:
            'Disproved: `show ap name AP-HQ-3B-RMA config dot11 5ghz` confirms Admin Enabled / Oper UP.'
        },
        {
          id: 'wifi160-hyp-3',
          label: '`CORP-WIFI` WLAN is globally disabled across `C9800-40-WLC`.',
          isCorrect: false,
          feedback:
            'Disproved: adjacent `AP-HQ-3A` actively broadcasts `CORP-WIFI` and `GUEST-WIFI`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi160-act-safe',
            label: 'Map the RMA AP Base Radio MAC (`cc33.dd44.ee55`) explicitly to `HQ-FL3-POLICY-TAG`, `HQ-FL3-SITE-TAG`, and `HQ-RF-TAG` (and clean up the retired dead MAC entry), noting that changing the Policy/Site Tag causes a brief CAPWAP rejoin for that single AP.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores Room 3B WLANs while keeping `default-policy-tag` safely empty for future rogue/staging APs.'
          },
          {
            id: 'wifi160-act-pollute-default',
            label: 'Add `CORP-WIFI` and `GUEST-WIFI` directly into `default-policy-tag`.',
            isSafe: false,
            feedback:
              'Violates constraint & security hygiene: exposes corporate SSIDs on every newly plugged-in, untagged, or staging AP across the enterprise.'
          },
          {
            id: 'wifi160-act-reboot-wlc',
            label: 'Reload `C9800-40-WLC` so it re-learns the replacement AP name.',
            isSafe: false,
            feedback:
              'Severe unnecessary outage: tag bindings use the Base Radio MAC (not hostname), so rebooting the WLC drops the entire campus without fixing anything.'
          }
        ],
        preconditions: [
          'Verify the RMA AP Base Radio MAC (not Ethernet MAC!) via `show ap summary` before entering `ap <mac>` config.',
          'Confirm adjacent AP (`AP-HQ-3A`) tag trio so Room 3B matches Floor 3 policy, site (central/flex), and RF profile.'
        ],
        riskWarning:
          'Applying a new `policy-tag` or `site-tag` forces a single-AP CAPWAP disconnect/rejoin (~20–45 seconds). Ensure it is targeted strictly to the replacement MAC (`cc33.dd44.ee55`).',
        fixCommands:
          'configure terminal\n' +
          ' ap cc33.dd44.ee55\n' +
          '  policy-tag HQ-FL3-POLICY-TAG\n' +
          '  site-tag HQ-FL3-SITE-TAG\n' +
          '  rf-tag HQ-RF-TAG\n' +
          ' ! Remove orphaned retired AP MAC if confirmed decommissioned:\n' +
          ' no ap 1122.3344.5566\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no ap cc33.dd44.ee55\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-40-WLC# show ap tag summary | include AP-HQ-3B-RMA\n' +
          'AP-HQ-3B-RMA    HQ-FL3-POLICY-TAG    HQ-FL3-SITE-TAG    HQ-RF-TAG    Static\n' +
          'C9800-40-WLC# show ap name AP-HQ-3B-RMA wlan summary\n' +
          'WLAN 1: CORP-WIFI (Enabled)   WLAN 2: GUEST-WIFI (Enabled)',
        preventionSummary:
          'Embed Catalyst 9800 AP Tag assignment (Policy/Site/RF) into the RMA swap runbook and automate staging verification via API/Catalyst Center checking that zero production APs remain in `default-policy-tag`.'
      }
    }),

    // 161. Association failure — PMF mismatch / disabled legacy rates
    makeScenario({
      id: 'wifi-sim-assoc-reject-rates-pmf',
      title: 'Legacy Zebra Scanners & IoT Printers Fail Association Right After Wi-Fi 6E Security Hardening',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 IOS-XE 17.12.x / 802.11w PMF & WPA3/Data Rates',
      stage1: {
        ticketSummary:
          'Immediately after security engineers hardened `OPS-IOT` WLAN by enabling mandatory PMF (`802.11w required`) and disabling 802.11b/g/a `6/9/12 Mbps` legacy rates, laptops still connect, yet 35 older Zebra MC9300/thermal printers (`802.11n/ac` WPA2-only) immediately drop and show "Unable to join network".',
        reportedTopology:
          '`Legacy Printers/Scanners (802.11n WPA2-AES, no PMF)` -> `C9130AX APs` -> `C9800-40-WLC (WLAN: OPS-IOT)`.',
        initialConstraints:
          'Do not revert corporate employee WLAN (`CORP-WIFI`) from WPA3/PMF; isolate and remediate `OPS-IOT` cleanly without exposing unencrypted traffic.'
      },
      stage2Probes: [
        {
          id: 'wifi161-probe-ra-trace',
          label: 'Run Conditional Debug / Radioactive Trace on one failing printer MAC (`00aa.11bb.22cc`)',
          command:
            'debug wireless mac 00aa.11bb.22cc internal\nshow logging process ios internal to-file bootflash:ra_00aa.txt\nmore bootflash:ra_00aa.txt | include Assoc|PMF|RSN|rate|reason',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '[client-orch-sm] (00aa.11bb.22cc) Received 802.11 Association Request (WLAN: OPS-IOT)\n' +
            '[sanet-shim-m] RSN IE capabilities: MFPC=0, MFPR=0 (Client does NOT support 802.11w PMF)\n' +
            '[apf_80211] AP WLAN policy requires PMF=Required (MFPR=1) — Rejecting Association!\n' +
            '[dot11] Tx Association Response: Status Code 30 (Assoc Rejected Temp) / Code 37 (Invalid RSN Cap / PMF mismatch)\n' +
            '[dot11] Note: Supported basic rates in Probe Req included 6, 12, 24 Mbps (mandatory 24 Mbps missing from 11n-legacy profile).',
          analysis:
            'High-signal isolation (+3 min MTTR): The Radioactive Trace proves the failure happens BEFORE 802.1X/PSK at **802.11 Association**. Client RSN IE advertises `MFPC=0, MFPR=0` while `OPS-IOT` enforces `PMF Required (MFPR=1)`. Additionally, mandatory `24 Mbps` basic rate checks should be verified per device datasheet.'
        },
        {
          id: 'wifi161-probe-wlan-config',
          label: 'Compare `show wlan name OPS-IOT` and 5 GHz/2.4 GHz RF Profile basic rates',
          command:
            'show wlan name OPS-IOT | include PMF|WPA|AKM|Security\nshow wireless profile rf detailed OPS-RF-5G | include rate|Mandatory|Supported',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'OPS-IOT: WPA2 + WPA3 Transition? NO -> Security: WPA2(AES) + PMF: Required\n' +
            'RF Profile OPS-RF-5G: Mandatory Rates = 24 Mbps (6, 9, 12, 18 Mbps = Disabled!)',
          analysis:
            'High-signal confirmation (+2 min MTTR): `PMF Required` unconditionally rejects non-PMF clients, and disabling `12 Mbps` mandatory rate can further break older low-rate probe/ACK compatibility depending on client radio firmware.'
        },
        {
          id: 'wifi161-probe-ise-live',
          label: 'Search Cisco ISE Live Logs for MAC `00aa.11bb.22cc`',
          command: 'ISE GUI -> Operations > RADIUS > Live Logs (filter: 00-AA-11-BB-22-CC)',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 matching records in the past 60 minutes.',
          analysis:
            'Low-signal probe (+6 min MTTR): Because 802.11 Association was rejected directly by the AP/WLC, RADIUS/ISE is never even contacted! Always check RA Trace when ISE Live Logs are empty.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi161-hyp-1',
          label: 'The hardening change set `PMF = Required` (and disabled 6/9/12 Mbps rates) on `OPS-IOT`, causing WPA2-only printers/scanners advertising `MFPC=0, MFPR=0` to be rejected at 802.11 Association before authentication even starts.',
          isCorrect: true,
          feedback:
            'Confirmed by Radioactive Trace: client lacks PMF capability (`MFPC=0`), triggering Association rejection prior to any ISE/RADIUS exchange.'
        },
        {
          id: 'wifi161-hyp-2',
          label: 'ISE deleted the endpoint identity group containing the printer MAC addresses.',
          isCorrect: false,
          feedback:
            'Disproved: ISE Live Logs show zero requests because clients never cleared the 802.11 Association stage.'
        },
        {
          id: 'wifi161-hyp-3',
          label: 'DHCP server ran out of IP addresses in the printer VLAN.',
          isCorrect: false,
          feedback:
            'Disproved: clients cannot associate to the BSS, so they never send a DHCP Discover.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi161-act-safe',
            label: 'Keep `CORP-WIFI` on WPA3/PMF Required. On `OPS-IOT` (segmented IoT VLAN/ACL), set `security pmf optional` (allowing PMF-capable devices to negotiate 802.11w while permitting legacy devices), restore `12 Mbps` mandatory / `18, 24+` supported rates if required by printer datasheets (keeping `1, 2, 5.5` off on 2.4 GHz), and validate one pilot printer.',
            isSafe: true,
            feedback:
              'Correct balanced design: protects corporate users with WPA3/PMF while maintaining legacy IoT operation inside a segmented VLAN until firmware/hardware refresh.'
          },
          {
            id: 'wifi161-act-open-ssid',
            label: 'Remove WPA2 encryption completely and switch `OPS-IOT` to Open authentication.',
            isSafe: false,
            feedback:
              'Severe security risk: transmits unencrypted operational payloads and opens trivial spoofing exposure.'
          },
          {
            id: 'wifi161-act-reenable-1mbps',
            label: 'Re-enable `1, 2, 5.5 Mbps` as mandatory rates across all 2.4 GHz APs globally.',
            isSafe: false,
            feedback:
              'Degrades airtime efficiency globally by forcing management frames down to 1 Mbps; the primary blocker here is `PMF=Required` and checking `12 Mbps` compatibility.'
          }
        ],
        preconditions: [
          'Verify specific legacy client datasheets for 802.11w PMF support (WPA2 vs WPA3) and minimum required data rates (note: thresholds vary by chipset and firmware).',
          'Confirm `OPS-IOT` VLAN is strictly firewalled from user/server subnets (least-privilege segmentation) when relaxing PMF from Required to Optional.'
        ],
        riskWarning:
          'Modifying `wlan` security parameters (`pmf` / `wpa3`) briefly tears down active sessions for all clients currently associated to `OPS-IOT`. Remember to keep `CORP-WIFI` untouched.',
        fixCommands:
          'configure terminal\n' +
          ' wlan OPS-IOT 12 OPS-IOT\n' +
          '  no security pmf mandatory\n' +
          '  security pmf optional\n' +
          '! (Only if legacy datasheet needs 12 Mbps basic on 5 GHz RF profile)\n' +
          ' ap dot11 5ghz rf-profile OPS-RF-5G\n' +
          '  rate RATE_12M mandatory\n' +
          '  rate RATE_24M supported\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' wlan OPS-IOT 12 OPS-IOT\n' +
          '  security pmf mandatory\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-40-WLC# show wireless client mac-address 00aa.11bb.22cc detail | include State|PMF|Rate\n' +
          'Client State: Associated / Run\n' +
          'PMF: Disabled (WLAN Optional)   Protocol: 802.11ac   Data Rate: 12 Mbps+ negotiated\n' +
          'All 35/35 Zebra scanners & printers back online on OPS-IOT.',
        preventionSummary:
          'Maintain a dedicated compatibility matrix of IoT/OT client supplicants (PMF, WPA3, 802.11r, minimum rates) and test security hardening changes in a staging SSID before production rollouts.'
      }
    }),

    // 162. 802.1X EAP-TLS fails — missing Client Auth EKU 1.3.6.1.5.5.7.3.2
    makeScenario({
      id: 'wifi-sim-eaptls-cert-eku-fail',
      title: 'Refreshed Corporate Laptop Certificates Fail 802.1X EAP-TLS Across All Buildings',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9800 / Cisco ISE 3.3 / 802.1X EAP-TLS & X.509 EKU',
      stage1: {
        ticketSummary:
          'After PKI admins rolled out a new Intune/SCEP certificate template (`CORP-DEVICE-2026`), newly enrolled Windows 11 laptops fail to connect to `CORP-WIFI` (EAP-TLS) with "Can\'t connect to this network". Older laptops carrying `CORP-DEVICE-2023` certs still authenticate normally.',
        reportedTopology:
          '`Win11 Client (New SCEP Cert)` -> `C9130AX AP` -> `C9800-40-WLC (10.240.10.20)` -> `ISE 3.3 PSN (10.240.1.21)`.',
        initialConstraints:
          'Do NOT bypass certificate EKU validation or fall back to PEAP-MSCHAPv2 username/password authentication on `CORP-WIFI`.'
      },
      stage2Probes: [
        {
          id: 'wifi162-probe-ise-failure-reason',
          label: 'Inspect Cisco ISE 3.3 Live Logs failure code and EAP-TLS handshake detail for a failing laptop',
          command:
            'ISE GUI -> Operations > RADIUS > Live Logs -> Failure Details (user: host/LPT-4092.corp.example)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Status: FAILED  |  Authentication Method: EAP-TLS  |  Protocol: RADIUS (UDP 1812)\n' +
            'Failure Reason: 12519 EAP-TLS failed SSL/TLS handshake because client certificate lacks Client Authentication EKU\n' +
            'Certificate Issuer: CN=CORP-ISSUING-CA02 (Trusted in ISE Trusted Certificates store: YES)\n' +
            'Subject: CN=LPT-4092.corp.example  |  SAN DNS: LPT-4092.corp.example',
          analysis:
            'High-signal isolation (+3 min MTTR): The Issuing CA is trusted and CRL/OCSP is reachable, yet ISE explicitly rejects the leaf certificate under reason `12519`: missing the **Client Authentication** Enhanced Key Usage (EKU) OID `1.3.6.1.5.5.7.3.2`.'
        },
        {
          id: 'wifi162-probe-cert-eku',
          label: 'Dump the new certificate extensions on `LPT-4092` using `certutil` / `openssl x509` and compare against working `CORP-DEVICE-2023`',
          command:
            'certutil -store My\nopenssl x509 -in lpt4092.cer -noout -text | grep -A 5 "Extended Key Usage"',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '=== Failing: CORP-DEVICE-2026 ===\n' +
            'X509v3 Extended Key Usage:\n' +
            '    TLS Web Server Authentication (1.3.6.1.5.5.7.3.1)\n' +
            '    (MISSING 1.3.6.1.5.5.7.3.2 Client Authentication!)\n' +
            '=== Working: CORP-DEVICE-2023 ===\n' +
            'X509v3 Extended Key Usage:\n' +
            '    TLS Web Client Authentication (1.3.6.1.5.5.7.3.2)',
          analysis:
            'High-signal confirmation (+2 min MTTR): The PKI admin accidentally duplicated a Web Server template and left only `Server Authentication (1.3.6.1.5.5.7.3.1)` instead of `Client Authentication (1.3.6.1.5.5.7.3.2)`!'
        },
        {
          id: 'wifi162-probe-wlc-radius',
          label: 'Check RADIUS server reachability stats on `C9800-40-WLC`',
          command: 'show aaa servers',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Server 10.240.1.21:1812  State: UP  Authen requests: 14,820  Timeouts: 0.',
          analysis:
            'Low-signal probe (+6 min MTTR): RADIUS connectivity is already confirmed healthy by older laptops authenticating cleanly; the defect lives inside the new X.509 certificate template.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi162-hyp-1',
          label: 'The newly deployed `CORP-DEVICE-2026` PKI template omitted the Client Authentication EKU (`1.3.6.1.5.5.7.3.2`), containing only Server Authentication (`1.3.6.1.5.5.7.3.1`), causing ISE 3.3 to reject EAP-TLS handshakes (`12519`).',
          isCorrect: true,
          feedback:
            'Confirmed by both ISE Live Log (`12519`) and `openssl x509` inspection showing only `1.3.6.1.5.5.7.3.1` on the failing leaf cert.'
        },
        {
          id: 'wifi162-hyp-2',
          label: 'ISE 3.3 does not trust the Root/Issuing CA `CORP-ISSUING-CA02`.',
          isCorrect: false,
          feedback:
            'Disproved: ISE explicitly reports `Trusted in ISE Trusted Certificates store: YES`—it parsed the cert chain and rejected the missing EKU.'
        },
        {
          id: 'wifi162-hyp-3',
          label: 'C9800-40-WLC dropped UDP `1812` packets due to a RADIUS ACL mismatch.',
          isCorrect: false,
          feedback:
            'Disproved: older laptops authenticate successfully and `show aaa servers` shows 0 timeouts.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi162-act-safe',
            label: 'Update the `CORP-DEVICE-2026` ADCS/Intune SCEP template to include **Client Authentication EKU (`1.3.6.1.5.5.7.3.2`)**, bump the template version/re-issue policy to a pilot cohort of 5 laptops, verify EAP-TLS Access-Accept in ISE Live Logs, then deploy org-wide and revoke malformed certs.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: fixes RFC 5280 certificate hygiene at the PKI source without weakening ISE TLS enforcement.'
          },
          {
            id: 'wifi162-act-disable-eku-check',
            label: 'Disable Client Auth EKU checking in ISE EAP-TLS Allowed Protocols globally.',
            isSafe: false,
            feedback:
              'Violates security policy & constraints: allows misused Web Server or signing certificates to authenticate endpoints onto the corporate network.'
          },
          {
            id: 'wifi162-act-peap-fallback',
            label: 'Switch `CORP-WIFI` to PEAP-MSCHAPv2 password auth.',
            isSafe: false,
            feedback:
              'Downgrades authentication posture significantly and violates enterprise zero-password Wi-Fi standards.'
          }
        ],
        preconditions: [
          'Verify whether other endpoints (macOS, iOS, Linux) also rely on `CORP-DEVICE-2026` and confirm SAN fields (`DNS` / `UPN`) match ISE Identity/Certificate Authentication Profile.',
          'Check Intune/SCEP profile refresh interval and whether pilot devices can re-enroll over Ethernet/dock or VPN.'
        ],
        riskWarning:
          'Do not revoke all `CORP-DEVICE-2026` certs until corrected replacements are issued if any non-Wi-Fi service (e.g., internal web proxies) currently reads them; stage revocation after re-enrollment.',
        fixCommands:
          '! 1. On Windows ADCS / Intune SCEP profile: edit CORP-DEVICE-2026 template\n' +
          '!    Extensions -> Application Policies -> Add: Client Authentication (1.3.6.1.5.5.7.3.2)\n' +
          '! 2. On pilot Win11 laptop, force re-enrollment & verify EKU:\n' +
          'certutil -pulse\n' +
          'certutil -dump <new_cert.cer> | findstr "1.3.6.1.5.5.7.3.2"\n' +
          '! 3. Expected: 1.3.6.1.5.5.7.3.2 Client Authentication present',
        rollbackCommands:
          '! Roll back Intune SCEP assignment group to previous working CORP-DEVICE-2023 template if pilot fails:\n' +
          '! (Pause CORP-DEVICE-2026 enrollment rule; do not alter ISE EAP-TLS rules)',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Live Logs: Status = PASSED | User = host/LPT-4092.corp.example | EAP-TLS | Profile = Corp-Employee-Full\n' +
          'C9800-40-WLC# show wireless client mac-address 4455.6677.8899 detail | include Policy|VLAN|State\n' +
          'State: Run   Policy Profile: CORP-POLICY   VLAN: 110   Auth Method: 802.1X (EAP-TLS)',
        preventionSummary:
          'Add automated CI/PKI pre-flight checks inspecting issuer, expiry, SAN, and required EKU OID (`1.3.6.1.5.5.7.3.2`) on a test certificate before promoting any SCEP/NDES/ADCS template to production.'
      }
    }),

    // 163. RADIUS timeout — wrong secret / ACL blocking UDP 1812
    makeScenario({
      id: 'wifi-sim-radius-timeout-shared-secret',
      title: 'All 802.1X Clients Hang on "Checking Network Requirements" at Newly Built Site S08',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9800 / Cisco ISE 3.3 / RADIUS UDP 1812 & Shared Secret',
      stage1: {
        ticketSummary:
          'Site `S08` (`C9800-L-S08`, WMI `10.241.8.20`) went live this morning. Every 802.1X client associates to `CORP-WIFI` and stalls for 30 seconds before failing. The regional ISE PSN (`10.240.1.21`) is healthy for Sites `S01–S07`.',
        reportedTopology:
          '`C9800-L-S08 (Source Loopback0 / WMI 10.241.8.20)` -> `Site S08 WAN FW` -> `DC Firewall` -> `ISE 3.3 PSN (10.240.1.21:1812/1813)`.',
        initialConstraints:
          'Do not open `permit any any` on firewalls or reuse generic lab secrets like `cisco123`.'
      },
      stage2Probes: [
        {
          id: 'wifi163-probe-wlc-aaa-stats',
          label: 'Check `show aaa servers` and packet counters on `C9800-L-S08`',
          command:
            'show aaa servers\nshow running-config | section radius server\nshow running-config | include radius source-interface',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-L-S08# show aaa servers\n' +
            'RADIUS: id 1, priority 1, host 10.240.1.21, auth-port 1812, acct-port 1813\n' +
            '  State: current UP, duration 01:12:40 (marked ALIVE? NO — oscillating DEAD!)\n' +
            '  Authen: request 340, timeouts 340, fail 0, success 0\n' +
            '  Source IP configured: Loopback0 (10.241.8.20)',
          analysis:
            'High-signal isolation (+3 min MTTR): 340 out of 340 RADIUS requests timed out with ZERO replies received (`fail 0`, `success 0`). Note that a bad shared secret on `Access-Request` typically causes ISE to **silently drop** packets OR log `Invalid Shared Secret` (`5400`)—we MUST check ISE logs + firewall next!'
        },
        {
          id: 'wifi163-probe-ise-and-fw',
          label: 'Check ISE `Live Logs` / `Network Device` entry for `10.241.8.20` AND inspect Site S08 FW UDP `1812` hits',
          command:
            'ISE GUI -> Operations > Reports > Diagnostics > Failed Attempts\nFirewall CLI: show access-list WAN_OUT | include 1812|10.240.1.21',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Firewall WAN_OUT:\n' +
            '  deny udp 10.241.8.20/32 host 10.240.1.21 eq 1812 (hitcnt=182)  <-- BLOCKED!\n' +
            '  permit udp 10.241.8.20/32 host 10.240.1.21 eq 1813 (hitcnt=0)\n' +
            'ISE Operations Log (after secondary test packet from allowed jump):\n' +
            '  Note: Network Device record for 10.241.8.20 ALSO shows Shared Secret last modified before S08 key rotation (MISMATCH risk!).',
          analysis:
            'High-signal dual root-cause catch (+2 min MTTR): Site `S08` firewall blocks **UDP `1812`** (only `1813` was pasted in the ticket rule), AND the `S08` WLC entry in ISE NAD store lacks the rotated RADIUS shared secret (meaning fixing the FW alone would immediately hit ISE `5400 Invalid Shared Secret` / silent drop!).'
        },
        {
          id: 'wifi163-probe-rf-util',
          label: 'Measure 5 GHz channel utilization and AP client count on Site `S08`',
          command: 'show ap dot11 5ghz summary',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Channel Util: 11%, Client count: 14 associating/retrying.',
          analysis:
            'Low-signal probe (+5 min MTTR): Air interface is clean and clients associate immediately; the timeout is purely WLC-to-ISE RADIUS transport + secret.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi163-hyp-1',
          label: 'The Site `S08` WAN firewall denies `UDP 1812` from `10.241.8.20` to ISE PSN `10.240.1.21` (causing 100% timeouts), compounded by an unsynchronized RADIUS shared secret in the ISE Network Device (`NAD`) entry.',
          isCorrect: true,
          feedback:
            'Confirmed by `show aaa servers` (340/340 timeouts), FW ACL hitcnt=182 on `deny udp ... eq 1812`, and NAD shared-secret mismatch audit.'
        },
        {
          id: 'wifi163-hyp-2',
          label: 'ISE PSN `10.240.1.21` is completely offline across the entire enterprise.',
          isCorrect: false,
          feedback:
            'Disproved: Sites `S01–S07` authenticate cleanly against `10.240.1.21`.'
        },
        {
          id: 'wifi163-hyp-3',
          label: 'Clients in `S08` are using expired EAP-TLS certificates.',
          isCorrect: false,
          feedback:
            'Disproved: zero RADIUS packets even cleared the firewall to reach ISE.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi163-act-safe',
            label: 'Permit stateful `UDP 1812`, `UDP 1813`, and CoA (`UDP 1700` / `3799` bidirectional as used by ISE) strictly between `10.241.8.20/32` and the ISE PSN VIPs, rotate the RADIUS shared secret consistently on BOTH `C9800-L-S08` and ISE NAD record (via vault/PAM), and validate with `test aaa group radius` before declaring fixed.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: resolves both the L4 firewall block and shared-secret mismatch cleanly using least-privilege host rules.'
          },
          {
            id: 'wifi163-act-open-udp',
            label: 'Permit `udp any any` on the Site `S08` WAN firewall to unblock RADIUS quickly.',
            isSafe: false,
            feedback:
              'Violates firewall policy and still fails because the shared secret remains mismatched in ISE.'
          },
          {
            id: 'wifi163-act-fail-open',
            label: 'Enable `aaa authentication` open fallback (`local` / `if-authenticated`) globally so users bypass ISE.',
            isSafe: false,
            feedback:
              'Bypasses 802.1X NAC entirely without remediating the firewall or secret mismatch.'
          }
        ],
        preconditions: [
          'Confirm exact WLC RADIUS source IP (`ip radius source-interface`) matches the IP registered in ISE `Administration > Network Resources > Network Devices`.',
          'Retrieve approved high-entropy synthetic/vaulted secret separately for `S08` (never transmit plaintext in chat/tickets).'
        ],
        riskWarning:
          'Avoid using `test aaa` with real admin accounts; use a dedicated synthetic canary user or monitor ISE Live Logs on a pilot laptop.',
        fixCommands:
          '! 1. Firewall rule update (least privilege)\n' +
          'ip access-list extended WAN_OUT\n' +
          ' permit udp host 10.241.8.20 host 10.240.1.21 eq 1812\n' +
          ' permit udp host 10.241.8.20 host 10.240.1.21 eq 1813\n' +
          '! (Also permit ISE -> WLC CoA UDP 1700 on inbound ACL if CoA is enabled)\n' +
          '! 2. On C9800-L-S08: update secret matching ISE NAD entry\n' +
          'configure terminal\n' +
          ' radius server ISE-PSN1\n' +
          '  key 0 <VAULT_MANAGED_SECRET>\n' +
          'end\n' +
          '! 3. Verify server state & test auth\n' +
          'show aaa servers',
        rollbackCommands:
          '! Remove temporary ACL lines if change breaks unrelated rule order; restore previous vault secret revision on both WLC and ISE simultaneously.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-L-S08# show aaa servers | include host|Authen|State\n' +
          'host 10.240.1.21, auth-port 1812, acct-port 1813  State: current UP\n' +
          'Authen: request 362, timeouts 340 (+0 new), success 22\n' +
          'ISE Live Logs: PASSED (Site S08 pilot laptop -> CORP-POLICY VLAN 110).',
        preventionSummary:
          'Use automated site-commissioning playbooks that validate `UDP 1812/1813/1700` firewall paths, source-interface alignment, and shared-secret hashes (RadSec / TCP 2083 eliminates UDP plaintext secret issues long-term!).'
      }
    }),

    // 164. ISE Access-Accept yet wrong VLAN — AAA override missing on Flex/Policy
    makeScenario({
      id: 'wifi-sim-ise-authz-wrong-vlan',
      title: 'ISE Returns Access-Accept with VLAN 120 Yet Wireless Clients Land in Default VLAN 110',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 IOS-XE 17.12.x / ISE Dynamic VLAN & AAA Override',
      stage1: {
        ticketSummary:
          'Engineering contractors at Branch `B03` (`FlexConnect` Policy Profile `B03-FLEX-POL`) authenticate via 802.1X successfully. Cisco ISE logs show `Access-Accept` returning `Tunnel-Private-Group-Id = 120` (`CONTRACTOR`), yet clients consistently pull IPs from `VLAN 110` (`CORP-EMP`).',
        reportedTopology:
          '`Contractor Laptop` -> `AP-B03 (FlexConnect Local Switching)` -> `B03-ACC01 (VLAN 110,120 trunked)` -> `C9800-40-WLC` -> `ISE 3.3 PSN`.',
        initialConstraints:
          'Do not create a second contractor SSID unless required; enforce dynamic VLAN assignment cleanly via the existing `B03-FLEX-POL` policy.'
      },
      stage2Probes: [
        {
          id: 'wifi164-probe-ise-avpairs',
          label: 'Check exact RADIUS `Access-Accept` attributes in Cisco ISE Live Logs',
          command:
            'ISE GUI -> Operations > RADIUS > Live Logs -> Auth Details (Returned Attributes)',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Result: Access-Accept\n' +
            'Authorization Profile: AUTHZ-CONTRACTOR-V120\n' +
            'Returned Attributes:\n' +
            '  Tunnel-Type (64)             = VLAN (13)\n' +
            '  Tunnel-Medium-Type (65)      = IEEE-802 (6)\n' +
            '  Tunnel-Private-Group-Id (81) = "120"  (string matches VLAN ID 120)',
          analysis:
            'High-signal isolation (+2 min MTTR): ISE returns the complete RFC 2868/3580 dynamic VLAN trio (`Tunnel-Type=13`, `Tunnel-Medium-Type=6`, `Tunnel-Private-Group-Id="120"`). Therefore the problem is on the **WLC Policy Profile / Flex Profile / local switch VLAN** side—NOT ISE policy matching.'
        },
        {
          id: 'wifi164-probe-wlc-policy-flex',
          label: 'Inspect `B03-FLEX-POL` (`aaa-override`), `B03-FLEX-PROFILE` VLAN mapping, and client detail on WLC',
          command:
            'show wireless profile policy detailed B03-FLEX-POL | include AAA|VLAN|NAC|Central\nshow wireless profile flex detailed B03-FLEX-PROFILE | include VLAN|120\nshow wireless client mac-address 7788.99aa.bbcc detail | include Policy|VLAN|AAA',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show wireless profile policy detailed B03-FLEX-POL\n' +
            '  Central Switching: DISABLED (FlexConnect Local Switching)\n' +
            '  VLAN: 110\n' +
            '  AAA Override: DISABLED  <-- MISSING!\n' +
            '  NAC State: Enabled\n' +
            'C9800-40-WLC# show wireless profile flex detailed B03-FLEX-PROFILE\n' +
            '  Configured VLANs: 110 (Native), 120 (Present!)\n' +
            'Client Detail: Assigned VLAN: 110 (Source: Policy Profile Default; AAA Override ignored).',
          analysis:
            'High-signal root cause (+3 min MTTR): `B03-FLEX-POL` has **`AAA Override: DISABLED`**, causing the WLC to silently ignore ISE `Tunnel-Private-Group-Id = 120` and drop every client into the static Policy Profile VLAN `110`!'
        },
        {
          id: 'wifi164-probe-dhcp-scope',
          label: 'Check DHCP pool free leases on `VLAN 120`',
          command: 'show ip dhcp pool VLAN120-CONTRACTOR',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Total addresses: 253, Leased: 4 (249 free).',
          analysis:
            'Low-signal probe (+5 min MTTR): Plenty of free leases exist in `VLAN 120`; clients are never being placed into `VLAN 120` in the first place.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi164-hyp-1',
          label: '`B03-FLEX-POL` has `AAA Override` disabled, so `C9800-40-WLC` ignores ISE `Access-Accept` dynamic VLAN attributes (`120`) and places authenticated contractors into static default `VLAN 110`.',
          isCorrect: true,
          feedback:
            'Confirmed by ISE Live Logs (all 3 RFC 3580 attributes present) and `show wireless profile policy detailed B03-FLEX-POL` (`AAA Override: DISABLED`).'
        },
        {
          id: 'wifi164-hyp-2',
          label: 'ISE is sending `Tunnel-Private-Group-Id` as the wrong integer format instead of string `"120"`.',
          isCorrect: false,
          feedback:
            'Disproved: ISE Live Log displays standard RFC 2868/3580 attributes including `Tunnel-Type=13`, `Tunnel-Medium-Type=6`, and `"120"`.'
        },
        {
          id: 'wifi164-hyp-3',
          label: 'Access switch `B03-ACC01` pruned `VLAN 120` from the AP trunk port.',
          isCorrect: false,
          feedback:
            'Disproved: if `VLAN 120` were simply pruned after AAA Override applied, clients would show `VLAN 120` on WLC and fail DHCP—instead, WLC itself assigns `VLAN 110`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi164-act-safe',
            label: 'Confirm `VLAN 120` is allowed on `B03-ACC01` AP trunks and inside `B03-FLEX-PROFILE`, enable `aaa-override` on `B03-FLEX-POL` (brief client reauth), issue CoA/disconnect for one pilot contractor laptop, and verify both WLC client detail and DHCP IP belong to `VLAN 120`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: honors ISE dynamic authorization cleanly without SSID sprawl.'
          },
          {
            id: 'wifi164-act-change-default',
            label: 'Change the default static VLAN of `B03-FLEX-POL` from `110` to `120`.',
            isSafe: false,
            feedback:
              'Causes broader outage: moves ALL regular employees into the restricted Contractor VLAN `120`!'
          },
          {
            id: 'wifi164-act-disable-nac',
            label: 'Disable `NAC State` on `B03-FLEX-POL` to stop attribute parsing conflicts.',
            isSafe: false,
            feedback:
              'Breaks ISE CoA, Posture, and profiling integration while leaving `AAA Override` disabled.'
          }
        ],
        preconditions: [
          'Verify `VLAN 120` exists on `B03-FLEX-PROFILE`, L2 switches, trunk `allowed vlan` list, SVI gateway, and DHCP relay (`ip helper-address`) before flipping `aaa-override` on.',
          'Note: modifying `aaa-override` inside an active Policy Profile requires disabling the Policy Profile or may briefly reset sessions—check change window impact.'
        ],
        riskWarning:
          'On Cisco Catalyst 9800, flipping `aaa-override` inside `wireless profile policy` requires brief `shutdown` / `no shutdown` of the Policy Profile (disconnecting attached Branch `B03` clients for ~15–30 seconds). Schedule accordingly.',
        fixCommands:
          '! First verify trunk on B03-ACC01 allows VLAN 120!\n' +
          'show interface trunk | include Gi1/0/\n' +
          '! On C9800-40-WLC (brief maintenance window for B03-FLEX-POL):\n' +
          'configure terminal\n' +
          ' wireless profile policy B03-FLEX-POL\n' +
          '  shutdown\n' +
          '  aaa-override\n' +
          '  no shutdown\n' +
          'end\n' +
          '! Test by reauthenticating pilot contractor client',
        rollbackCommands:
          'configure terminal\n' +
          ' wireless profile policy B03-FLEX-POL\n' +
          '  shutdown\n' +
          '  no aaa-override\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-40-WLC# show wireless client mac-address 7788.99aa.bbcc detail | include VLAN|AAA\n' +
          'VLAN: 120 (Source: AAA Override)\n' +
          'Client IP: 10.241.120.42  Gateway: 10.241.120.1  Policy: AUTHZ-CONTRACTOR-V120',
        preventionSummary:
          'Automate Policy Profile drift auditing checking `aaa-override == Enabled` on every WLAN/Policy Profile integrated with ISE dynamic VLAN/dACL/SGT authorization, and verify FlexConnect VLAN mappings alongside switchport trunks.'
      }
    }),

    // 165. Associated + authenticated OK, no IP — DHCP scope exhausted! (NOT Wi-Fi root cause)
    makeScenario({
      id: 'wifi-sim-dhcp-exhaustion-post-assoc',
      title: 'All-Hands Event Attendees Connect to Guest Wi-Fi Yet Receive 169.254.x.x APIPA (Not Wi-Fi Root Cause)',
      severity: 'P2 - High',
      vendorDomain: 'DHCP / Layer 3 Addressing Post-Association (Non-Wi-Fi Root Cause)',
      stage1: {
        ticketSummary:
          'During an all-hands town hall in Auditorium A, 120 guests report "Connected without Internet" and laptops show `169.254.x.x` (APIPA) addresses. Helpdesk escalated the ticket as "Wi-Fi is broken in Auditorium A".',
        reportedTopology:
          '`Guest Devices` -> `6x C9130AX APs (Auditorium A)` -> `C9800-40-WLC` -> `Guest VLAN 300 (10.242.30.0/24, 8-day lease!)` -> `DHCP Server 10.240.1.50`.',
        initialConstraints:
          'Do not reboot Auditorium APs or widen guest RF power; isolate the exact failing protocol phase first (802.11 vs 802.1X/PSK vs DHCP vs L3).'
      },
      stage2Probes: [
        {
          id: 'wifi165-probe-wlc-client-state',
          label: 'Inspect WLC client state and policy manager state (`DHCP_REQD`) for Auditorium A guests',
          command:
            'show wireless client summary | include DHCP_REQD|IP Learn\nshow wireless client mac-address 88aa.bbcc.1122 detail | include State|VLAN|IPv4|RSSI|SNR',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show wireless client summary | count DHCP_REQD\n' +
            'Count: 118 clients stuck in Policy Manager State: IP Learn (DHCP_REQD)\n' +
            'Detail (88aa.bbcc.1122): Assoc=OK  Auth=OK (WebAuth/Open)  RSSI=-54 dBm  SNR=34 dB  VLAN=300  IPv4=0.0.0.0',
          analysis:
            'High-signal isolation (+2 min MTTR): RF signal is strong (`-54 dBm` / `34 dB` SNR, site baseline nominal) and both 802.11 Association and Authentication succeeded cleanly. Every affected client is stalled strictly at **DHCP IP Learn (`IP_LEARN` / `DHCP_REQD`)**.'
        },
        {
          id: 'wifi165-probe-dhcp-pool',
          label: 'Query DHCP server pool utilization, lease duration, and `DHCPNAK`/exhaustion alerts for `VLAN 300`',
          command:
            'show ip dhcp pool VLAN300-GUEST\nGet-DhcpServerv4ScopeStatistics -ScopeId 10.242.30.0\nshow logging | include DHCPD|NO_FREE_LEASES',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Scope: 10.242.30.0/24 (VLAN300-GUEST)   Usable: 244   In Use: 244 (100.0%!)   Free: 0\n' +
            'Configured Lease Duration: 8 DAYS (default server template never shortened for Guest!)\n' +
            'Event Log: DHCP server logged 412x "No free addresses available in scope 10.242.30.0" since 09:05 UTC.\n' +
            'Note: 138 of the 244 leases belong to MACs seen 3–6 days ago (MAC randomization + 8-day lease!).',
          analysis:
            'High-signal root cause (+3 min MTTR): **NOT a Wi-Fi RF/AP fault!** The Guest DHCP `/24` scope is **100% exhausted** because an 8-day lease timer holds stale leases from prior visitors and mobile OS randomized MACs.'
        },
        {
          id: 'wifi165-probe-rrm-dca',
          label: 'Force an RRM DCA channel recalculation across Auditorium A APs',
          command: 'wireless config global; ap dot11 5ghz rrm channel dca restart',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Channels shuffled across 6 APs; clients briefly disconnected, rejoined, and all 118 stayed stuck in IP Learn (`0.0.0.0`).',
          analysis:
            'Unhelpful & disruptive probe (+8 min MTTR): RRM tuning cannot create IPv4 addresses inside a 100%-full `/24` DHCP pool and unnecessarily drops already-working guests.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi165-hyp-1',
          label: 'Root cause is **non-Wi-Fi Layer 3 DHCP scope exhaustion**: `VLAN300-GUEST` (`/24`) hit 100% utilization (0 free leases) because an 8-day lease duration retained stale addresses from randomized mobile MACs, leaving 118 authenticated guests with `169.254.x.x`.',
          isCorrect: true,
          feedback:
            'Confirmed by WLC (`IP Learn` / `DHCP_REQD`, strong RF) and DHCP server (`244/244` used, `8-day` lease, `No free addresses` log).'
        },
        {
          id: 'wifi165-hyp-2',
          label: 'Auditorium AP radios are overloaded by co-channel interference preventing 802.11 Association.',
          isCorrect: false,
          feedback:
            'Disproved: clients completed 802.11 Association and Authentication with `-54 dBm` RSSI / `34 dB` SNR.'
        },
        {
          id: 'wifi165-hyp-3',
          label: 'CAPWAP tunnels between Auditorium A and `C9800-40-WLC` are down.',
          isCorrect: false,
          feedback:
            'Disproved: WLC tracks all 118 clients cleanly in `IP Learn` state.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi165-act-safe',
            label: 'Clear ONLY confirmed stale/inactive leases older than 4 hours (not active town-hall clients), shorten the Guest lease duration to `1–2 hours` (appropriate for transient guests with MAC randomization), and schedule a planned expansion of `VLAN 300` from `/24` to `/22` (or `/21`) to accommodate future peak events.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: frees addresses immediately without kicking active presenters and prevents repeat exhaustion.'
          },
          {
            id: 'wifi165-act-reboot-aps',
            label: 'Reboot all 6 Auditorium A APs to "clear Wi-Fi client memory".',
            isSafe: false,
            feedback:
              'Does nothing for DHCP leases and drops active working attendees during the live town hall.'
          },
          {
            id: 'wifi165-act-clear-all-leases',
            label: 'Run `clear ip dhcp binding *` globally across all corporate and guest scopes.',
            isSafe: false,
            feedback:
              'Severe blast radius: risks IP conflicts across active wired/corporate subnets! Scope changes strictly to `VLAN300-GUEST`.'
          }
        ],
        preconditions: [
          'Verify whether `VLAN 300` uses a secondary subnet or can expand cleanly to `/22` without overlapping adjacent allocations (`10.242.31.0/24`–`33.0/24`).',
          'Check active DHCP failover pair synchronization before altering scope lease timers or reclaiming expired entries.'
        ],
        riskWarning:
          'Never delete active in-use leases belonging to currently connected devices, or duplicate IP conflicts will immediately occur. Reclaim only stale leases with zero ARP/client presence first.',
        fixCommands:
          '! 1. Immediate relief: shorten Guest lease duration to 2 hours\n' +
          'configure terminal\n' +
          ' ip dhcp pool VLAN300-GUEST\n' +
          '  lease 0 2 0\n' +
          'end\n' +
          '! (Windows DHCP equivalent: Set-DhcpServerv4Scope -ScopeId 10.242.30.0 -LeaseDuration 02:00:00)\n' +
          '! 2. Reclaim ONLY stale inactive bindings older than current event window\n' +
          '! (Or add approved secondary /23 pool / migrate VLAN 300 to /22 in maintenance window)\n' +
          'show ip dhcp pool VLAN300-GUEST',
        rollbackCommands:
          'configure terminal\n' +
          ' ip dhcp pool VLAN300-GUEST\n' +
          '  lease 8 0 0\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Scope 10.242.30.0/24: Usable 244 | In Use: 131 (53.7%) | Free: 113 | Lease: 02:00:00\n' +
          'C9800-40-WLC# show wireless client summary | count DHCP_REQD -> 0\n' +
          'Auditorium A attendees pulling valid 10.242.30.x leases and reaching Internet cleanly.',
        preventionSummary:
          'Alert at 75% and 90% DHCP scope utilization, use short lease times (`1–4 hr`) on Guest/BYOD scopes to counter OS MAC randomization, and size public/event SSID subnets for peak concurrency.'
      }
    }),

    // 166. Valid IP, "Connected, no internet" — DNS ACL drop! (NOT Wi-Fi root cause)
    makeScenario({
      id: 'wifi-sim-dns-fail-connected-no-inet',
      title: 'Floor 5 Users Have Full Wi-Fi Bars & Valid IP Yet Show "Connected, No Internet" (Not Wi-Fi Root Cause)',
      severity: 'P1 - Critical',
      vendorDomain: 'DNS / Firewall ACL / L4 Path (Non-Wi-Fi Root Cause)',
      stage1: {
        ticketSummary:
          'Immediately after a nightly firewall hardening push, every user on Floor 5 (`VLAN 115`, `10.240.115.0/24`) shows full Wi-Fi bars, valid IPv4 address, and Windows yellow warning `"No internet access"`. Floors 1–4 are unaffected.',
        reportedTopology:
          '`Floor 5 Clients (VLAN 115)` -> `C9130AX APs` -> `C9800-40-WLC` -> `CORE-01 (SVI 115 + ACL_FL5_OUT)` -> `Internal DNS 10.240.1.53 (UDP/TCP 53)`.',
        initialConstraints:
          'Do not revert the entire firewall hardening release or move Floor 5 onto the Guest VLAN; isolate exactly what Floor 5 traffic fails.'
      },
      stage2Probes: [
        {
          id: 'wifi166-probe-ip-vs-dns',
          label: 'From a Floor 5 laptop, compare ping to Gateway + raw IP (`198.51.100.10`) vs `nslookup intranet.corp.example`',
          command:
            'ping 10.240.115.1\nping 198.51.100.10\nnslookup intranet.corp.example 10.240.1.53\ncurl -v http://198.51.100.10',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ping 10.240.115.1     -> Reply time=2ms (0% loss)\n' +
            'ping 198.51.100.10    -> Reply time=14ms (0% loss)\n' +
            'curl http://198.51.100.10 -> HTTP/1.1 200 OK\n' +
            'nslookup intranet.corp.example 10.240.1.53 -> DNS request timed out (2s, 2s, 2s)!\n' +
            'Note: Windows NCSI probe uses DNS lookup (`www.msftconnecttest.com`), so DNS failure triggers "No internet"!',
          analysis:
            'High-signal isolation (+2 min MTTR): **NOT a Wi-Fi problem!** ICMP and direct-IP HTTP work across the wireless link cleanly with 2 ms RTT to the gateway. Strictly **DNS resolution** fails, which triggers OS captive-portal / "No internet" warnings.'
        },
        {
          id: 'wifi166-probe-acl-hits',
          label: 'Inspect `CORE-01` SVI `VLAN 115` outbound ACL (`ACL_FL5_OUT`) for drops on UDP/TCP `53`',
          command:
            'show ip interface Vlan115 | include access list\nshow ip access-lists ACL_FL5_OUT',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Vlan115 Inbound access list is ACL_FL5_IN\n' +
            'ACL_FL5_IN:\n' +
            '  10 permit tcp 10.240.115.0 0.0.0.255 any eq 443 (hitcnt=942)\n' +
            '  20 permit icmp 10.240.115.0 0.0.0.255 any (hitcnt=318)\n' +
            '  30 permit udp 10.240.115.0 0.0.0.255 host 10.240.1.53 eq 123 (hitcnt=44)  <-- TYPO! 123 (NTP) instead of 53 (DNS)!\n' +
            '  99 deny ip any any log (hitcnt=6,482)  <-- dropping UDP/TCP 53!',
          analysis:
            'High-signal root cause (+2 min MTTR): Nightly ACL hardening typed port `123` (NTP) instead of port `53` (DNS) toward `10.240.1.53`, hitting explicit deny `99` (6,482 hits) for every Floor 5 DNS query!'
        },
        {
          id: 'wifi166-probe-ap-power',
          label: 'Run `show ap dot11 5ghz summary` and inspect Floor 5 Tx power levels',
          command: 'show ap dot11 5ghz summary | include FL5',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FL5 APs: Channel Util 14%–19%, SNR 30+ dB, 0 crashed radios.',
          analysis:
            'Low-signal probe (+5 min MTTR): Classic trap when chasing "Connected, no internet" tickets—always test Gateway IP -> External IP -> DNS name in 10 seconds before touching wireless!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi166-hyp-1',
          label: 'Root cause is **non-Wi-Fi L3/L4 ACL misconfiguration**: `ACL_FL5_IN` permitted port `123` instead of `53` (UDP/TCP) toward DNS `10.240.1.53`, dropping all DNS queries (hitcnt=6,482) while Wi-Fi, DHCP, ICMP, and direct-IP HTTP succeed.',
          isCorrect: true,
          feedback:
            'Confirmed by direct-IP success (`ping`/`curl` OK), `nslookup` timeout, and `ACL_FL5_IN` line 30 typo (`eq 123` vs `eq 53`).'
        },
        {
          id: 'wifi166-hyp-2',
          label: 'Floor 5 APs lost WAN CAPWAP control plane to `C9800-40-WLC`.',
          isCorrect: false,
          feedback:
            'Disproved: ICMP to `198.51.100.10` and direct-IP HTTP `200 OK` traverse Floor 5 APs and WLC cleanly.'
        },
        {
          id: 'wifi166-hyp-3',
          label: 'DHCP handed out an invalid default gateway to Floor 5 clients.',
          isCorrect: false,
          feedback:
            'Disproved: `ping 10.240.115.1` succeeds at 2 ms and external routing to `198.51.100.10` works.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi166-act-safe',
            label: 'Insert explicit `permit udp` and `permit tcp` port `53` entries strictly to authorized internal DNS resolver(s) (`10.240.1.53`, plus secondary if present) inside `ACL_FL5_IN`, keeping the rest of the hardening release intact, then verify `nslookup` and clear Windows NCSI/browser checks.',
            isSafe: true,
            feedback:
              'Correct minimal deterministic fix: restores DNS (including >512B/DNSSEC TCP fallback) without weakening the hardening ACL.'
          },
          {
            id: 'wifi166-act-remove-acl',
            label: 'Remove `ip access-group ACL_FL5_IN in` from `Vlan115` completely.',
            isSafe: false,
            feedback:
              'Violates constraints & security hardening: exposes unrestricted east-west lateral access from Floor 5.'
          },
          {
            id: 'wifi166-act-public-dns',
            label: 'Tell Floor 5 users to hardcode public DNS `198.51.100.53` on their laptops.',
            isSafe: false,
            feedback:
              'Fails anyway because `ACL_FL5_IN` drops outbound UDP/TCP `53` to `any`, and breaks internal AD/intranet split-DNS!'
          }
        ],
        preconditions: [
          'Verify both primary and secondary internal DNS resolver IPs configured in `VLAN 115` DHCP Option 6.',
          'Confirm both `udp` AND `tcp` port `53` are allowed (required for DNSSEC, large SRV/AD records, and truncated replies).'
        ],
        riskWarning:
          'Insert specific ACE sequence numbers above `99 deny ip any any log` (`31`, `32`) rather than replacing the whole ACL to avoid transient packet drops.',
        fixCommands:
          'configure terminal\n' +
          ' ip access-list extended ACL_FL5_IN\n' +
          '  31 permit udp 10.240.115.0 0.0.0.255 host 10.240.1.53 eq domain\n' +
          '  32 permit tcp 10.240.115.0 0.0.0.255 host 10.240.1.53 eq domain\n' +
          '  ! (Repeat for secondary DNS resolver if configured)\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' ip access-list extended ACL_FL5_IN\n' +
          '  no 31\n' +
          '  no 32\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'nslookup intranet.corp.example 10.240.1.53 -> Address: 10.240.1.100 (12 ms)\n' +
          'ACL_FL5_IN sequence 31 hitcnt incrementing (0 new drops on sequence 99 for port 53)\n' +
          'Floor 5 Windows clients clear "No internet access" warning within 30–60s.',
        preventionSummary:
          'Run automated synthetic checks (DHCP -> Gateway Ping -> Direct IP -> DNS Lookup -> HTTPS) immediately after every ACL/firewall push before closing the change window.'
      }
    }),

    // 167. Strong -48 dBm RSSI, 3 Mbps throughput — 88% channel util + 1 Mbps basic rate
    makeScenario({
      id: 'wifi-sim-slow-wifi-strong-rssi-util',
      title: 'Users Show Full Bars (-48 dBm RSSI) Yet Achieve Only 3 Mbps Throughput on 2.4 GHz',
      severity: 'P2 - High',
      vendorDomain: 'RF Airtime Engineering / Channel Utilization & Legacy Basic Rates',
      stage1: {
        ticketSummary:
          'Marketing teams in an open-plan office (`Floor 2`) complain that Zoom screen sharing freezes and downloads crawl at `2–3 Mbps`, even though laptops display full Wi-Fi bars (`-48 dBm` RSSI).',
        reportedTopology:
          '`85 Laptops + Phones` -> `10x C9130AX APs (Floor 2)` -> `C9800-40-WLC` -> `10 Gbps Uplink` (clean WAN/LAN).',
        initialConstraints:
          'Do not increase AP Tx power (signal is already `-48 dBm`); fix airtime efficiency and confirm whether any legacy `802.11b`-only hardware actually exists.'
      },
      stage2Probes: [
        {
          id: 'wifi167-probe-client-band-util',
          label: 'Inspect affected clients\' band (`2.4` vs `5 GHz`), negotiated PHY rate, and AP channel utilization',
          command:
            'show wireless client summary | include 802.11b/g/n\nshow ap dot11 24ghz summary\nshow ap dot11 24ghz load-info',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show ap dot11 24ghz summary\n' +
            'AP-FL2-01  Ch: 1 (20MHz)  TxPwr: 14 dBm  Clients: 19  Channel Util: 88% (Rx: 64%, Tx: 24%)!\n' +
            'AP-FL2-02  Ch: 6 (20MHz)  TxPwr: 14 dBm  Clients: 16  Channel Util: 84%\n' +
            'AP-FL2-03  Ch: 1 (20MHz)  TxPwr: 14 dBm  Clients: 17  Channel Util: 86%  <-- Co-channel contention!\n' +
            '! 62 of 85 modern dual-band laptops landed on 2.4 GHz (band select disabled; 5 GHz only 22% util!).',
          analysis:
            'High-signal isolation (+3 min MTTR): Full signal bars (`-48 dBm`) only measure received signal strength—they ignore **airtime contention**! Channel utilization at `88%` on 2.4 GHz (driven by 62 laptops crowding only 3 non-overlapping channels `1/6/11` while 5 GHz sits at `22%`) collapses throughput to single-digit Mbps.'
        },
        {
          id: 'wifi167-probe-rates-beacon-overhead',
          label: 'Check 2.4 GHz RF profile basic/mandatory rates and Beacon/SSID count overhead',
          command:
            'show wireless profile rf detailed FL2-RF-24G | include rate|Mandatory\nshow ap dot11 24ghz wlan summary',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FL2-RF-24G: Mandatory Rates = 1, 2, 5.5, 11 Mbps (legacy 802.11b STILL enabled!)\n' +
            'Active SSIDs broadcasting on 2.4 GHz = 6 SSIDs across 10 APs!\n' +
            '! Airtime note: 6 SSIDs x 10 beacons/sec x ~2.5ms at 1 Mbps = ~15–20% airtime per AP BEFORE user data,\n' +
            '! multiplied by neighboring co-channel APs heard on Channel 1/6/11!',
          analysis:
            'High-signal root cause (+2 min MTTR): Combining `1 Mbps` basic rate + `6 SSIDs` + `10` active 2.4 GHz radios with zero Band Select / client steering burns huge airtime on management frames alone (exact overhead varies by beacon size/environment). Note: RSSI/util numbers here are site-observed metrics—not universal thresholds.'
        },
        {
          id: 'wifi167-probe-wan-speedtest',
          label: 'Run wired `iperf3` test from Floor 2 switchport to DC server',
          command: 'iperf3 -c 10.240.1.100 -t 10',
          signal: 'low',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Sender: 942 Mbps / Receiver: 940 Mbps (0 retransmits).',
          analysis:
            'Low-signal probe (+4 min MTTR): Confirms wired/WAN isn\'t the bottleneck, but doesn\'t identify why wireless delivers only 3 Mbps—always inspect band distribution, channel utilization, and basic rates first.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi167-hyp-1',
          label: 'Despite strong `-48 dBm` RSSI, **2.4 GHz airtime saturation (`88%` channel util)** caused by 62 laptops crowding Channels `1/6/11`, `6` broadcasting SSIDs, and mandatory `1/2/5.5/11 Mbps` management frame rates starves data throughput to ~3 Mbps while 5 GHz sits mostly idle (`22%`).',
          isCorrect: true,
          feedback:
            'Confirmed by `show ap dot11 24ghz summary` (`88%` util on Ch 1, `62` laptops on 2.4 GHz) and RF profile (`1,2,5.5,11 Mbps` mandatory, `6` SSIDs).'
        },
        {
          id: 'wifi167-hyp-2',
          label: 'AP Tx power is too low (`-48 dBm`), causing weak signal modulation.',
          isCorrect: false,
          feedback:
            'Disproved: `-48 dBm` is an extremely strong signal (increasing Tx power would worsen co-channel contention!).'
        },
        {
          id: 'wifi167-hyp-3',
          label: 'Floor 2 uplink WAN circuit is throttled to 3 Mbps.',
          isCorrect: false,
          feedback:
            'Disproved: wired `iperf3` measured `940 Mbps`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi167-act-safe',
            label: 'Confirm zero legacy `802.11b`-only IoT endpoints remain; prune unnecessary SSIDs off 2.4 GHz (keep only required SSIDs, ideally <=3 per band), disable `1/2/5.5/11` rates and set `12 Mbps` mandatory on 2.4 GHz (pilot first), enable **5 GHz/6 GHz preferred Band Select / radio steering** and FRA (disable redundant 2.4 GHz co-channel radios where dual-5GHz or dense coverage exists), and measure utilization improvement.',
            isSafe: true,
            feedback:
              'Correct RF engineering fix: dramatically cuts beacon/management airtime overhead, shifts dual-band clients onto cleaner 5 GHz channels, and reduces co-channel contention.'
          },
          {
            id: 'wifi167-act-40mhz-24',
            label: 'Widen 2.4 GHz channel width from `20 MHz` to `40 MHz` to double throughput.',
            isSafe: false,
            feedback:
              'Severe RF blunder: `40 MHz` consumes nearly the entire 2.4 GHz band in one channel, exploding adjacent/co-channel interference!'
          },
          {
            id: 'wifi167-act-max-tx-power',
            label: 'Force all 2.4 GHz AP radios to maximum Tx power (`power local 1`).',
            isSafe: false,
            feedback:
              'Worsens co-channel interference (CCI) and makes laptops stick even harder to 2.4 GHz because 2.4 GHz propagates farther than 5 GHz!'
          }
        ],
        preconditions: [
          'Verify no active legacy `802.11b`-only barcode scanners, infusion pumps, or older sensors require `1/2/5.5/11 Mbps` before disabling those rates.',
          'Validate impact of pruning SSIDs per band and adjust FRA (`Flexible Radio Assignment`) cautiously in dense offices.'
        ],
        riskWarning:
          'Disabling `1–11 Mbps` rates shrinks the effective cell edge slightly and immediately disconnects any true `802.11b`-only clients. Test on one Floor 2 zone or during off-hours first.',
        fixCommands:
          '! On C9800-40-WLC: optimize 2.4 GHz RF profile FL2-RF-24G (after confirming no 11b devices)\n' +
          'configure terminal\n' +
          ' ap dot11 24ghz rf-profile FL2-RF-24G\n' +
          '  rate RATE_1M disable\n' +
          '  rate RATE_2M disable\n' +
          '  rate RATE_5_5M disable\n' +
          '  rate RATE_11M disable\n' +
          '  rate RATE_6M disable\n' +
          '  rate RATE_9M disable\n' +
          '  rate RATE_12M mandatory\n' +
          '! Enable Band Select on dual-band WLAN (advisory steering, client decides)\n' +
          ' wlan CORP-WIFI 1 CORP-WIFI\n' +
          '  band-select\n' +
          'end\n' +
          '! Remove non-essential 2.4 GHz SSIDs via Policy Tag / Radio Policy (5 GHz-only where appropriate)',
        rollbackCommands:
          'configure terminal\n' +
          ' ap dot11 24ghz rf-profile FL2-RF-24G\n' +
          '  rate RATE_1M mandatory\n' +
          '  rate RATE_11M mandatory\n' +
          '  rate RATE_12M supported\n' +
          ' wlan CORP-WIFI 1 CORP-WIFI\n' +
          '  no band-select\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9800-40-WLC# show ap dot11 24ghz summary | include FL2-AP-01\n' +
          'AP-FL2-01  Ch: 1 (20MHz)  Clients: 4   Channel Util: 26% (down from 88%!)\n' +
          '5 GHz Band: 77/85 laptops connected  Channel Util: 31%  Avg Speedtest: 180–260 Mbps (environment-dependent).',
        preventionSummary:
          'Track **Channel Utilization** and **Band Distribution** alongside RSSI in Wireless Assurance dashboards, keep SSIDs lean (<=3 per band ideally), avoid `802.11b` rates unless mandated by audited hardware, and keep 2.4 GHz strictly at `20 MHz`.'
      }
    }),

    // 168. High retry rate in aisle — hidden-node collisions & asymmetric power
    makeScenario({
      id: 'wifi-sim-high-retries-hidden-node',
      title: 'Severe Packet Loss & 48% Retry Rate Only When Two Warehouse Aisles Transmit Simultaneously',
      severity: 'P2 - High',
      vendorDomain: 'RF Engineering / Hidden-Node Collisions / RTS-CTS & Power Symmetry',
      stage1: {
        ticketSummary:
          'During peak picking shifts in Logistics Building `L04`, WMS tablet sessions stall when operators work at opposite ends of Aisle 4 (`AP-L04-A4` mounted overhead at center). Early morning single-user tests work flawlessly.',
        reportedTopology:
          '`Tablet West (11 dBm Tx)` <--metal racks block direct peer view--> `AP-L04-A4 (Center ceiling, 20 dBm Tx)` <--metal racks--> `Tablet East (11 dBm Tx)`.',
        initialConstraints:
          'Do not relocate structural steel racks or replace all APs immediately; confirm collision mechanism via retry/counter metrics and apply targeted mitigation.'
      },
      stage2Probes: [
        {
          id: 'wifi168-probe-retry-stats',
          label: 'Inspect `show ap name AP-L04-A4 dot11 5ghz stats` comparing RTS/CTS, retries, and single-user vs peak hours',
          command:
            'show ap name AP-L04-A4 dot11 5ghz stats | include Retry|FCS|RTS|CTS|Failed\nshow wireless client summary | include AP-L04-A4',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AP-L04-A4 (Peak shift, 6 active tablets split across North/South steel bays):\n' +
            '  Tx Retry Ratio:      46%–49% (vs 6% single-user baseline!)\n' +
            '  Rx FCS/CRC Errors:   38% (heavy overlapping collisions at AP receiver!)\n' +
            '  RTS Threshold:       2347 bytes (RTS/CTS DISABLED for typical WMS frames!)\n' +
            '  Rx SNR per client:   West = 24 dB, East = 23 dB (both hear AP clearly!).',
          analysis:
            'High-signal isolation (+3 min MTTR): Both ends hear `AP-L04-A4` cleanly (23–24 dB SNR), and retries explode **only during concurrent transmit** (`46%–49%` retries + `38%` FCS errors). Steel racks attenuate peer-to-peer signals so West and East tablets **cannot hear each other\'s carrier sense (CSMA/CA)**—classic **Hidden Node** collision!'
        },
        {
          id: 'wifi168-probe-pcap-air',
          label: 'Capture over-the-air frame sample (simulated iCAP / monitor mode) near `AP-L04-A4`',
          command: 'ap name AP-L04-A4 capture ... (Wireshark filter: wlan.fc.retry == 1)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Frame summary (500-frame peak sample, Aisle 4):\n' +
            '  Uplink TCP ACKs & WMS updates from West & East overlap in airtime -> missing 802.11 ACKs\n' +
            '  Zero RTS/CTS control frames observed (default threshold 2347 B > 400–1400 B WMS payloads)\n' +
            '  Note: AP transmits at 20 dBm while tablets transmit at ~11 dBm (9 dB asymmetry worsens peer range).',
          analysis:
            'High-signal confirmation (+3 min MTTR): Over-the-air capture confirms simultaneous uncoordinated uplinks with zero RTS/CTS reservation frames and asymmetric AP/tablet Tx power.'
        },
        {
          id: 'wifi168-probe-dns-latency',
          label: 'Check DNS server latency from `L04` WMS server subnet',
          command: 'nslookup wms.corp.example 10.240.1.53',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Response time: 4 ms (nominal).',
          analysis:
            'Low-signal probe (+5 min MTTR): DNS cannot explain 49% L2 802.11 retries and 38% FCS errors appearing only when multiple tablets transmit simultaneously.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi168-hyp-1',
          label: 'Steel racks block peer-to-peer hearing between West and East tablets while both hear the center AP clearly, producing **Hidden-Node collisions** (46%–49% retries & 38% FCS errors) exacerbated by disabled RTS/CTS (`2347 B`) and asymmetric Tx power.',
          isCorrect: true,
          feedback:
            'Confirmed by peak-vs-idle retry jump (6% -> 49%), high FCS errors (38%), strong individual AP SNRs (23–24 dB), and zero RTS/CTS frames.'
        },
        {
          id: 'wifi168-hyp-2',
          label: 'AP Ethernet switchport duplex mismatch is corrupting frames.',
          isCorrect: false,
          feedback:
            'Disproved: early morning single-user tests show 6% retries and clean traffic; duplex errors don\'t cause 802.11 FCS bursts correlated with multi-tablet airtime.'
        },
        {
          id: 'wifi168-hyp-3',
          label: 'WMS tablets are too far from `AP-L04-A4` and dropping below `-88 dBm` RSSI.',
          isCorrect: false,
          feedback:
            'Disproved: both West and East tablets measure 23–24 dB SNR directly at `AP-L04-A4`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi168-act-safe',
            label: 'Tune **RTS Threshold** downward in the warehouse RF profile (e.g., `256–512 B` for testing—trade-off: slight control overhead vs collision elimination), rebalance AP Tx power closer to tablet capability (e.g., `12–14 dBm` paired with directional aisle antennas if budget allows next phase), and validate retry drop during peak picking shift.',
            isSafe: true,
            feedback:
              'Correct RF remediation: enables virtual carrier sensing (NAV via AP-broadcast CTS) so hidden peers defer transmission even when steel racks block direct carrier sense.'
          },
          {
            id: 'wifi168-act-boost-power',
            label: 'Increase `AP-L04-A4` Tx power from `20 dBm` to `27 dBm` maximum.',
            isSafe: false,
            feedback:
              'Worsens problem: does NOT make West tablets hear East tablets through steel racks—only enlarges the collision domain!'
          },
          {
            id: 'wifi168-act-disable-ack',
            label: 'Disable 802.11 retries on the WLAN to eliminate retry counters.',
            isSafe: false,
            feedback:
              'Masking metrics breaks TCP/WMS completely by converting recoverable L2 retransmissions into silent packet drops.'
          }
        ],
        preconditions: [
          'Confirm exact WMS payload sizes (to pick an effective RTS threshold without forcing RTS/CTS on tiny 64-byte keepalives if overhead matters).',
          'Note that RTS/CTS threshold tuning is an RF trade-off—benchmark peak shift throughput and latency before applying warehouse-wide; remember thresholds vary by environment and vendor chipset.'
        ],
        riskWarning:
          'Remember that setting RTS threshold on the **AP** protects AP-to-client downlink frames; true uplink hidden-node mitigation also benefits from client-side RTS threshold policy (MDM) or **AP-placed directional antennas** serving each aisle without oversized overlapping domes!',
        fixCommands:
          '! On C9800-40-WLC: targeted warehouse aisle RF profile adjustment\n' +
          'configure terminal\n' +
          ' ap dot11 5ghz rf-profile L04-AISLE-RF\n' +
          '  rts-threshold 512\n' +
          '  tx-power-control-thresh-v1 -70\n' +
          '  ! Cap max power closer to tablet Tx range (verify coverage holes via survey!)\n' +
          '  power-level max 14\n' +
          'end\n' +
          '! Complement with MDM policy setting RTS Threshold = 512 on WMS tablets if supported.',
        rollbackCommands:
          'configure terminal\n' +
          ' ap dot11 5ghz rf-profile L04-AISLE-RF\n' +
          '  rts-threshold 2347\n' +
          '  no power-level max 14\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'AP-L04-A4 (Peak shift, 6 active tablets across North/South bays):\n' +
          '  Tx Retry Ratio:    14% (down from 49%!)\n' +
          '  Rx FCS/CRC Errors: 7%  (down from 38%!)\n' +
          '  RTS/CTS exchanges active; WMS session stalls eliminated.',
        preventionSummary:
          'Design high-rack warehouses with predictive Ekahau/directional patch antennas mounted per aisle/end-cap (symmetric power + cell containment), and audit both AP and client RTS/CTS settings during peak-load acceptance testing.'
      }
    }),

    // 169. Sticky client won't roam at -81 dBm — AP Tx at 20 dBm vs handheld 11 dBm
    makeScenario({
      id: 'wifi-sim-sticky-client-tx-power',
      title: 'Handheld Scanners Cling to Distant AP at -81 dBm While Standing Directly Under a Closer AP',
      severity: 'P2 - High',
      vendorDomain: 'RF Design / Asymmetric Tx Power & Sticky Client Roaming',
      stage1: {
        ticketSummary:
          'Operators walk from Dock 1 to Dock 6 holding handheld scanners (`11 dBm` max Tx power). Scanners stay glued to `AP-DOCK1` at `-81 dBm` uplink with sluggish responses even when standing 4 meters beneath `AP-DOCK6` (`-49 dBm` signal!).',
        reportedTopology:
          '`Handheld Scanner (11 dBm Tx)` -> `AP-DOCK1..6 (5 GHz Tx Power manually locked at 20 dBm / 100 mW)` -> `C9800-40-WLC`.',
        initialConstraints:
          'Do not rely solely on aggressive WLC client-deauth "kick" features that interrupt WMS TCP streams; fix the underlying RF cell symmetry first.'
      },
      stage2Probes: [
        {
          id: 'wifi169-probe-asymmetry',
          label: 'Compare AP downlink Tx power (`show ap dot11 5ghz summary`) vs scanner uplink RSSI/Tx power on `AP-DOCK1`',
          command:
            'show ap dot11 5ghz summary | include DOCK\nshow wireless client mac-address 99aa.bbcc.0011 detail | include AP Name|RSSI|SNR|Data Rate',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-40-WLC# show ap dot11 5ghz summary | include DOCK\n' +
            'AP-DOCK1   Ch 36   TxPwr: 1 (20 dBm / 100 mW — static lock!)\n' +
            'AP-DOCK6   Ch 149  TxPwr: 1 (20 dBm / 100 mW — static lock!)\n' +
            'Client Detail (99aa.bbcc.0011 standing beneath AP-DOCK6):\n' +
            '  Associated AP:  AP-DOCK1\n' +
            '  AP-measured Uplink RSSI: -81 dBm (SNR 11 dB -> dropping to 6 Mbps!)\n' +
            '  Scanner-heard Downlink RSSI (reported via 802.11k / UI): -68 dBm (above scanner -72 dBm roam trigger!)',
          analysis:
            'High-signal isolation (+3 min MTTR): Classic **9 dB Asymmetric Link Budget**! `AP-DOCK1` blasts beacons at `20 dBm`, so the scanner hears `AP-DOCK1` at `-68 dBm`—comfortably ABOVE its typical roam-trigger threshold—and **never realizes its weak `11 dBm` uplink reaches `AP-DOCK1` at `-81 dBm`**! (Remember: exact roam trigger values vary significantly by client vendor/OS.)'
        },
        {
          id: 'wifi169-probe-txpower-config',
          label: 'Check whether RRM TPC is disabled and inspect `802.11k`/`802.11v` settings on `OPS-WIFI`',
          command:
            'show ap dot11 5ghz txpower\nshow wlan name OPS-WIFI | include 802.11k|802.11v|Neighbor|BSS',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RRM TPC Mode: OFF (Global static override power level 1 = 20 dBm)\n' +
            'WLAN OPS-WIFI: 802.11k Neighbor List = DISABLED, 802.11v BSS Transition = DISABLED.',
          analysis:
            'High-signal confirmation (+2 min MTTR): Both static max-power APs AND missing `802.11k`/`802.11v` neighbor-list/BSS-transition assistance force the handheld into slow sticky roaming.'
        },
        {
          id: 'wifi169-probe-radius-timer',
          label: 'Check ISE Session Timeout and Accounting Interim Update interval',
          command: 'show wlan name OPS-WIFI | include Session|Timeout',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Session Timeout: 28800 sec (8 hours).',
          analysis:
            'Low-signal probe (+5 min MTTR): Session timeout does not trigger physical AP roaming decisions; the client itself chooses when to roam based on downlink RSSI/SNR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi169-hyp-1',
          label: 'Static `20 dBm` AP Tx power vs `11 dBm` handheld scanners creates a ~9 dB asymmetric link: scanners hear distant `AP-DOCK1` strongly enough (`-68 dBm`) to stay below their roam trigger while their weak return uplink arrives at `-81 dBm`. Missing `802.11k/v` amplifies stickiness.',
          isCorrect: true,
          feedback:
            'Confirmed by asymmetric readings (`-68 dBm` DL vs `-81 dBm` UL), locked Tx power `20 dBm`, and disabled `802.11k/v`.'
        },
        {
          id: 'wifi169-hyp-2',
          label: '`AP-DOCK6` radio hardware is dead and broadcasting no signal.',
          isCorrect: false,
          feedback:
            'Disproved: `show ap dot11 5ghz summary` shows `AP-DOCK6` online at Ch 149 with `-49 dBm` measured nearby.'
        },
        {
          id: 'wifi169-hyp-3',
          label: 'DHCP lease expired as the operator walked across Dock 3.',
          isCorrect: false,
          feedback:
            'Disproved: the client never dissociated or changed APs—it remained stuck on `AP-DOCK1`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi169-act-safe',
            label: 'Re-enable RRM TPC (or tune Dock RF Profile max/min Tx power to match handheld `11–14 dBm` link symmetry—validating zero dead zones via walk test), enable `802.11k` Neighbor List and `802.11v` BSS Transition Management (in advisory mode, respecting client support), and review scanner MDM roam-trigger parameters.',
            isSafe: true,
            feedback:
              'Correct RF design fix: brings downlink cell size into balance with handheld uplink power so clients naturally trigger roaming near the midpoint between APs.'
          },
          {
            id: 'wifi169-act-rx-sop-extreme',
            label: 'Keep AP Tx power at `20 dBm` and enable aggressive `Optimized Roaming` deauth kick thresholds across all Dock APs.',
            isSafe: false,
            feedback:
              'Disruptive band-aid: forcibly kicking sticky clients without symmetric Tx power causes ping-pong disconnects and aborted WMS transactions.'
          },
          {
            id: 'wifi169-act-turn-off-dock1',
            label: 'Shut down `AP-DOCK1` permanently so clients connect to `AP-DOCK6`.',
            isSafe: false,
            feedback:
              'Creates a massive coverage hole across Dock 1–2.'
          }
        ],
        preconditions: [
          'Verify post-reduction coverage across ALL docks (including inside trailers/steel corners) with a live predictive + validation walk survey using the actual scanner model.',
          'Confirm handheld scanner OS supports `802.11k`/`802.11v` gracefully before enabling (some very old firmware may ignore or misbehave with BTM frames).'
        ],
        riskWarning:
          'Lowering AP Tx power too aggressively without verifying cell overlap can introduce dead zones or missed roams between docks. Always validate with the **least capable, most important (LCMI)** client device.',
        fixCommands:
          'configure terminal\n' +
          ' ap dot11 5ghz rf-profile DOCK-5G-RF\n' +
          '  ! Match AP Tx power range closer to handheld 11–14 dBm link budget\n' +
          '  tx-power-control-thresh-v1 -67\n' +
          '  power-level max 14\n' +
          '  power-level min 8\n' +
          ' wlan OPS-WIFI 12 OPS-WIFI\n' +
          '  assisted-roaming neighbor-list\n' +
          '  bss-transition\n' +
          'end\n' +
          '! (Remember: 802.11k/v assist clients; actual roam decision remains client-side!)',
        rollbackCommands:
          'configure terminal\n' +
          ' ap dot11 5ghz rf-profile DOCK-5G-RF\n' +
          '  no power-level max 14\n' +
          '  no power-level min 8\n' +
          ' wlan OPS-WIFI 12 OPS-WIFI\n' +
          '  no assisted-roaming neighbor-list\n' +
          '  no bss-transition\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Walk test Dock 1 -> Dock 6 with handheld scanner:\n' +
          '  AP-DOCK1 Tx: 12 dBm   AP-DOCK6 Tx: 12 dBm (symmetric with ~11 dBm client)\n' +
          '  Scanner roams cleanly from AP-DOCK1 to AP-DOCK3 to AP-DOCK6 near cell midpoint\n' +
          '  Observed handoff UL RSSI stays above -70 dBm (site baseline; varies by hardware).',
        preventionSummary:
          'Design every enterprise wireless network around the **least capable, most important (LCMI)** client Tx power and antenna gain—never deploy APs locked at maximum 20–23 dBm Tx power expecting tiny mobile devices to roam smoothly.'
      }
    }),

    // 170. Voice call drops every 30m walk — missing 802.11r / full EAP-TLS reauth latency
    makeScenario({
      id: 'wifi-sim-voip-teams-roam-drop',
      title: 'Microsoft Teams & VoIP Calls Mute for 1.5s or Drop Every ~30 Meters While Walking HQ Corridor',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9800 / 802.11r Fast Transition / Voice Roaming & QoS',
      stage1: {
        ticketSummary:
          'Employees walking down the 150 m HQ Glass Corridor on Microsoft Teams or Wi-Fi VoIP calls experience predictable audio cutouts and dropped calls roughly every 30 meters (AP spacing), even though static desk calls are crystal clear.',
        reportedTopology:
          '`iPhone / Win11 Laptop (Teams)` -> `5x C9130AX APs (HQ Corridor, non-DFS Ch 36/40/44/48/149)` -> `C9800-40-WLC` -> `ISE 3.3 PSN (WAN RTT 22 ms)`.',
        initialConstraints:
          'Keep 802.1X EAP-TLS security on `CORP-WIFI`; do not drop back to PSK or Open.'
      },
      stage2Probes: [
        {
          id: 'wifi170-probe-roam-trace',
          label: 'Check Radioactive Trace / Client 360 roaming transition duration for a walking call test',
          command:
            'debug wireless mac aabb.ccdd.ee11 internal\n! Filter roam event: Reassoc Req -> 802.1X EAP-TLS -> 4-Way Handshake complete',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '10:12:04.100  Client aabb.ccdd.ee11 leaves AP-CORR-02 -> Reassoc Req to AP-CORR-03\n' +
            '10:12:04.118  Full 802.1X EAP-TLS initiated! (No PMK cache hit / No FT IE!)\n' +
            '10:12:04.812  10+ RADIUS round-trips across 22 ms WAN to ISE 3.3 PSN\n' +
            '10:12:05.018  4-Way Handshake complete -> Total Roam Gap = 918 ms!\n' +
            '! Note: Voice/Teams tolerances vary by codec/jitter buffer, but ~150 ms+ often causes noticeable chop and >500 ms+ risks call drops.',
          analysis:
            'High-signal isolation (+3 min MTTR): **Every AP transition triggers a full ~918 ms EAP-TLS reauthentication over the WAN!** There is no `802.11r` Fast Transition (FT) and no OKC/PMK cache hit—classic cause of periodic mid-walk voice cutouts.'
        },
        {
          id: 'wifi170-probe-wlan-ft',
          label: 'Inspect `CORP-WIFI` WLAN fast-roaming (`802.11r` FT, `OKC`, `802.11k/v`) and QoS profile settings',
          command:
            'show wlan name CORP-WIFI | include FT|Fast|802.11r|OKC|AKM|QoS|Platinum',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'WLAN CORP-WIFI:\n' +
            '  AKM: 802.1X (SHA256) ONLY  |  FT (802.11r): DISABLED\n' +
            '  OKC (Opportunistic Key Caching): DISABLED\n' +
            '  802.11k/v: DISABLED\n' +
            '  Client QoS Policy: Silver (Best Effort) instead of Platinum/Voice-aware mapping (check MS Teams DSCP/AVC).',
          analysis:
            'High-signal root cause (+2 min MTTR): Both `802.11r` (FT) and `OKC` are disabled, forcing full EAP-TLS on every single AP hop. Additionally, `Platinum`/DSCP voice classification is missing during corridor congestion.'
        },
        {
          id: 'wifi170-probe-isp-loss',
          label: 'Check HQ internet WAN link packet loss and jitter counters',
          command: 'show interface TenGigabitEthernet1/0/1 | include drops|errors|rate',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 drops, 0 errors, utilization 19% (explains why stationary desk calls are perfect!).',
          analysis:
            'Low-signal probe (+5 min MTTR): Stationary calls already prove the WAN/Teams backend is healthy; periodic drops every 30 m point squarely at AP-to-AP roaming handoff latency.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi170-hyp-1',
          label: 'With both `802.11r` Fast Transition and `OKC` disabled on `CORP-WIFI`, every corridor AP handoff executes a **full 802.1X EAP-TLS handshake (~918 ms over WAN to ISE)**, causing predictable voice dropouts every ~30 meters.',
          isCorrect: true,
          feedback:
            'Confirmed by RA Trace (`918 ms` full EAP-TLS reauth on roam) and `show wlan name CORP-WIFI` (`FT: DISABLED`, `OKC: DISABLED`).'
        },
        {
          id: 'wifi170-hyp-2',
          label: 'DFS radar hits are clearing corridor AP channels every 30 meters.',
          isCorrect: false,
          feedback:
            'Disproved: corridor APs operate on non-DFS channels (`36/40/44/48/149`), and the dropout tracks the caller\'s physical movement across AP boundaries.'
        },
        {
          id: 'wifi170-hyp-3',
          label: 'Microsoft Teams servers are throttling HQ WAN bandwidth.',
          isCorrect: false,
          feedback:
            'Disproved: stationary desk calls are crystal clear and WAN utilization is 19% with 0 drops.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi170-act-safe',
            label: 'Enable **802.11r Adaptive FT** (`adaptive` works gracefully with iOS/macOS/modern Windows while falling back safely for legacy non-FT devices) OR `FT` + `OKC` alongside `802.11k` Neighbor List and `802.11v` BSS Transition on a pilot/windowed change, verify `DSCP/WMM` QoS (`AC_VO` / Teams DSCP `46` preservation), and validate handoff latency drops well under ~50–100 ms.',
            isSafe: true,
            feedback:
              'Correct enterprise voice fix: keeps full 802.1X EAP-TLS initial security while shrinking subsequent AP transitions from ~918 ms to fast-transition exchanges.'
          },
          {
            id: 'wifi170-act-psk',
            label: 'Replace 802.1X EAP-TLS on `CORP-WIFI` with a static WPA2-PSK shared password.',
            isSafe: false,
            feedback:
              'Violates security constraint: eliminates per-device certificate authentication across the entire enterprise.'
          },
          {
            id: 'wifi170-act-reduce-aps',
            label: 'Disable 3 of the 5 corridor APs so callers roam less often.',
            isSafe: false,
            feedback:
              'Destroys cell capacity and SNR near corridor ends, causing even worse packet loss and dead zones.'
          }
        ],
        preconditions: [
          'Verify client OS/driver compatibility before enabling pure `FT Over-the-Air` vs `Adaptive FT` (legacy non-FT Intel drivers or old IoT devices can choke on mandatory FT AKMs; test on a pilot SSID first!).',
          'Note that `802.11r Over-the-DS` can add complexity across certain WLC/roaming clients—Cisco generally validates `Over-the-Air` FT (`ft over-the-ds` disabled) for smoother voice reliability.'
        ],
        riskWarning:
          'Modifying `security ft` on a live production WLAN resets active client associations briefly. Always test `Adaptive FT` against actual HQ laptop/phone fleets (Windows, macOS, iOS, Android) before deploying globally.',
        fixCommands:
          'configure terminal\n' +
          ' wlan CORP-WIFI 1 CORP-WIFI\n' +
          '  shutdown\n' +
          '  security ft adaptive\n' +
          '  no security ft over-the-ds\n' +
          '  security ft reassociation-timeout 20\n' +
          '  okc\n' +
          '  assisted-roaming neighbor-list\n' +
          '  bss-transition\n' +
          '  no shutdown\n' +
          'end\n' +
          '! Also verify Policy Profile QoS / AVC trusts Teams EF (DSCP 46) into WMM AC_VO.',
        rollbackCommands:
          'configure terminal\n' +
          ' wlan CORP-WIFI 1 CORP-WIFI\n' +
          '  shutdown\n' +
          '  no security ft adaptive\n' +
          '  no okc\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Walking Teams call test (150 m HQ Corridor, 4 AP hops):\n' +
          '  AP-CORR-02 -> AP-CORR-03: FT Over-the-Air Reassoc = 38 ms (down from 918 ms!)\n' +
          '  ISE Live Logs: 0 full EAP-TLS reauths during corridor walk\n' +
          '  Observed jitter/MOS: Smooth audio, 0 dropped calls (varies by endpoint/load).',
        preventionSummary:
          'Standardize `802.11r` (FT/Adaptive) + `802.11k/v` + `OKC` + end-to-end QoS trust (`DSCP 46 -> WMM AC_VO`) on every voice/collaboration WLAN design template, validated with automated roaming walk tests.'
      }
    }),

    // 171. Barcode scanners freeze entering aisle 7 — metal rack reflection + power-save
    makeScenario({
      id: 'wifi-sim-warehouse-scanner-drop',
      title: 'Barcode Scanners Freeze for 5–10 Seconds Right When Entering Cold-Storage Aisle 7',
      severity: 'P2 - High',
      vendorDomain: 'Industrial RF / Multipath Reflection / U-APSD & Power-Save Bugs',
      stage1: {
        ticketSummary:
          'In Distribution Center `DC-02`, handheld RF scanners (`Honeywell/Zebra`) work in open staging bays, yet freeze repeatedly for 5–10 seconds with "Session Timed Out" right when operators turn into narrow steel-racked Aisle 7 (storing foil-wrapped pallet goods).',
        reportedTopology:
          '`Scanners` -> `Overhead Omni APs (12m ceiling height above Aisle 7)` -> `C9800-40-WLC (WLAN: WMS-SCAN, U-APSD Enabled)`.',
        initialConstraints:
          'Do not turn off warehouse WMS firewall timeouts; fix RF propagation geometry and verify scanner sleep/power-save behavior.'
      },
      stage2Probes: [
        {
          id: 'wifi171-probe-aisle7-rf',
          label: 'Check live RSSI/SNR, MCS rate oscillation, and retries from a scanner entering Aisle 7',
          command:
            'show wireless client mac-address 2233.4455.6677 detail | include AP Name|RSSI|SNR|Rate|Power Save|U-APSD\nshow ap name AP-AISLE7 dot11 5ghz stats | include Retry|FCS',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Client entering Aisle 7 (under 12m-high omnidirectional ceiling AP):\n' +
            '  RSSI swings wildly: -62 dBm -> -84 dBm -> -69 dBm within 3 meters (multipath cancellation/nulls!)\n' +
            '  MCS flaps rapidly: MCS 7 -> MCS 1 -> MCS 0 (retries jump to 42%)\n' +
            '  Power Save Mode: ON  |  U-APSD / Legacy PSP: ACTIVE (TIM/PS-Poll drops noted during fade!)',
          analysis:
            'High-signal isolation (+3 min MTTR): Two compounding industrial issues! First, the **12 m ceiling omnidirectional AP** creates severe **RF shadowing and foil-rack multipath fading** down inside Aisle 7 (deep nulls where RSSI collapses 20 dB in steps). Second, **scanner aggressive Power-Save (`U-APSD` / CAM-off)** sleeps between scans and drops AP-buffered WMS TCP packets/DTIM beacons during brief fades.'
        },
        {
          id: 'wifi171-probe-packet-trace',
          label: 'Inspect RA Trace / packet capture of the 5–10s WMS freeze in Aisle 7',
          command:
            'debug wireless mac 2233.4455.6677 internal\n! Wireshark check: wlan.fc.pwrmgt == 1 && tcp.analysis.retransmission',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Scanner sets Power Mgmt bit = 1 (`Sleep`) during idle scan pause -> enters rack multipath null ->\n' +
            'Misses 3 consecutive DTIM beacons / AP buffered downlink frame retransmits ->\n' +
            'AP flushes aged-out buffered WMS response after max queue timeout -> Scanner triggers 5–10s TCP/WMS retry freeze!',
          analysis:
            'High-signal confirmation (+3 min MTTR): The freeze is caused by **buffered frame drops under multipath fades + aggressive power-save (`U-APSD`/PSP)**, not authentication or DHCP.'
        },
        {
          id: 'wifi171-probe-wlc-cpu',
          label: 'Check Catalyst 9800 WLC CPU and memory utilization',
          command: 'show processes cpu sorted | head 10\nshow memory statistics',
          signal: 'low',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'WLC CPU 9%, Memory free 64%.',
          analysis:
            'Low-signal probe (+4 min MTTR): WLC resources are completely idle, and staging bays outside Aisle 7 never freeze.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi171-hyp-1',
          label: 'High-mounted omnidirectional antennas above foil-wrapped steel racks create severe **multipath fades and shadows** inside Aisle 7; combined with **aggressive scanner Power-Save / `U-APSD`**, missed beacons and AP buffer flushes cause 5–10 second WMS freezes.',
          isCorrect: true,
          feedback:
            'Confirmed by ±20 dB RSSI swings down Aisle 7, 42% retries, and packet capture showing `pwrmgt=1` sleep dropping buffered WMS frames.'
        },
        {
          id: 'wifi171-hyp-2',
          label: 'Aisle 7 scanners lose their ISE 802.1X certificate every time they turn the corner.',
          isCorrect: false,
          feedback:
            'Disproved: scanners remain associated and authenticated; freezes trace directly to L2 multipath loss and power-save buffering.'
        },
        {
          id: 'wifi171-hyp-3',
          label: 'Catalyst 9800 WLC ran out of CPU and dropped Aisle 7 sessions.',
          isCorrect: false,
          feedback:
            'Disproved: WLC CPU is 9% with 64% free memory.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi171-act-safe',
            label: 'Replace the overhead omni coverage on Aisle 7 with an **end-of-aisle directional patch antenna** aimed straight down the rack canyon (with outdoor/cold-rated enclosure specs), and test tuning scanner Power-Save from aggressive `U-APSD`/Max-PS to **CAM (Constantly Awake) or Fast-PSP** (evaluating battery life impact) + disable `U-APSD` on `WMS-SCAN` if firmware bugs persist.',
            isSafe: true,
            feedback:
              'Correct industrial RF fix: establishes clean line-of-sight propagation straight down the aisle and removes power-save frame drops during brief RF dips.'
          },
          {
            id: 'wifi171-act-disable-tcp-wms',
            label: 'Set the WMS application timeout to 60 seconds so operators wait longer before seeing an error.',
            isSafe: false,
            feedback:
              'Makes productivity worse: scanners still freeze while TCP waits for lost buffered frames.'
          },
          {
            id: 'wifi171-act-widen-80mhz',
            label: 'Change Aisle 7 AP channel width from `20 MHz` to `80 MHz`.',
            isSafe: false,
            feedback:
              'Worsens SNR by ~6 dB (noise floor rises 4x) and amplifies frequency-selective multipath fading across narrow rack canyons!'
          }
        ],
        preconditions: [
          'Verify cold-storage temperature/condensation ratings (e.g., IP66/NEMA 4X enclosure, external rated antenna cabling) before mounting hardware in Aisle 7.',
          'Validate battery life impact before moving fleet scanners from Power-Save to CAM (test 5 units for one full shift).'
        ],
        riskWarning:
          'Never widen industrial aisle channels to `80 MHz`; keep warehouse RF at `20 MHz` for higher SNR, better link margin, and more non-overlapping channels. Disabling `U-APSD` on a shared WLAN also affects VoIP battery life—keep scanners on dedicated `WMS-SCAN` WLAN.',
        fixCommands:
          '! 1. On C9800-40-WLC: disable U-APSD on dedicated scanner WLAN (test on pilot first)\n' +
          'configure terminal\n' +
          ' wlan WMS-SCAN 15 WMS-SCAN\n' +
          '  no wmm u-apsd\n' +
          '! 2. Keep industrial RF profile at 20 MHz channel width (high SNR margin)\n' +
          ' ap dot11 5ghz rf-profile DC02-AISLE-RF\n' +
          '  channel-width 20\n' +
          'end\n' +
          '! 3. Physical RF remediation: mount directional patch antenna (e.g., ~30–60 deg beamwidth)\n' +
          '!    aimed directly down Aisle 7 corridor (verify clear LOS and fork-lift collision clearance!)\n' +
          '! 4. Scanner MDM: switch pilot group from Max-PS to Fast-PSP / CAM.',
        rollbackCommands:
          'configure terminal\n' +
          ' wlan WMS-SCAN 15 WMS-SCAN\n' +
          '  wmm u-apsd\n' +
          'end\n' +
          '! Revert scanner MDM profile if battery shift life drops below target.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Walk test entering Aisle 7 (with directional patch + Fast-PSP/U-APSD off):\n' +
          '  RSSI stays steady: -52 dBm to -63 dBm down entire aisle (multipath swing cut to ~11 dB)\n' +
          '  Retry ratio: 8% (down from 42%)   MCS stable (no MCS 0 drops)\n' +
          '  0 WMS session freezes across 40 consecutive barcode scans.',
        preventionSummary:
          'Never deploy generic overhead omni domes over high metal/foil warehouse racking—design rack aisles with directional patch antennas and **20 MHz** channels, and verify client power-save (`U-APSD`/PSP) stability during real on-site pallet-full walk tests.'
      }
    }),

    // 172. AGV triggers e-stop on handoff — roaming gap > 300ms + DFS channel move
    makeScenario({
      id: 'wifi-sim-agv-roam-gap-safety',
      title: 'Automated Guided Vehicles (AGVs) Trigger Safety E-Stops During Factory Handoffs',
      severity: 'P1 - Critical',
      vendorDomain: 'Industrial OT Wi-Fi / AGV Deterministic Roaming & DFS Avoidance',
      stage1: {
        ticketSummary:
          'Three Autonomous Guided Vehicles (AGVs) on Line 3 trigger hard emergency stops (`E-STOP: PLC heartbeat lost > 250 ms`) twice per hour right at the handoff boundary between `AP-LINE3-02` and `AP-LINE3-03`.',
        reportedTopology:
          '`AGV Safety PLC Client (Profinet/UDP heartbeat every 50 ms)` -> `AP-LINE3-02 (Ch 100 DFS) / AP-LINE3-03 (Ch 104 DFS)` -> `C9800-40-WLC (WLAN: OT-AGV, WPA2-PSK/AES)`.',
        initialConstraints:
          'NEVER increase the safety PLC emergency-stop watchdog timer (`250 ms`) to hide network drops! Fix wireless determinism cleanly.'
      },
      stage2Probes: [
        {
          id: 'wifi172-probe-agv-roam-log',
          label: 'Inspect WLC `ap dot11 5ghz` radar/channel-change logs AND AGV client roam duration traces',
          command:
            'show logging | include RADAR|DFS|CSA|Channel change|LINE3\nshow wireless client mac-address 3344.5566.7788 detail | include AP Name|Channel|Roam|PMF',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '14:08:11.002  %RRM-6-DFS_RADAR_DETECT: Radar detected on AP-LINE3-02 Channel 100 -> CSA move to Ch 116!\n' +
            '14:08:11.015  AGV-03 forced into off-channel scan across 16 DFS channels (passive wait 100ms/ch!)\n' +
            '14:08:11.425  AGV-03 reassociates to AP-LINE3-03 -> Total Handoff Gap = 410 ms (> 250 ms E-stop limit!)\n' +
            '! Even on normal roams without radar: client scans DFS channels passively (no active Probe Req!), causing 310–380 ms gaps!',
          analysis:
            'High-signal root cause (+3 min MTTR): **DFS Channels (`100`, `104`, etc.) break deterministic AGV roaming in TWO ways**: (1) **Passive scanning** (FCC/ETSI prohibit active Probe Requests on DFS channels until a beacon is heard, stretching roam discovery past `300 ms`), and (2) sudden **DFS Channel Switch Announcements (CSA)** during radar events! (Note: exact heartbeat limits like `250 ms` are safety-system-specific—never generalize or weaken them.)'
        },
        {
          id: 'wifi172-probe-rf-channels',
          label: 'Verify allowed channel list inside `OT-AGV-RF` profile and check for dedicated non-DFS UNII-1 / UNII-3 plan',
          command:
            'show wireless profile rf detailed OT-AGV-RF | include Channel|DCA|DFS\nshow ap dot11 5ghz summary | include LINE3',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'OT-AGV-RF DCA Channel List: 36,40,44,48,52,56,60,64,100,104,108,112,116,120,124,128,132,136,140,149,153,157,161,165\n' +
            'Line 3 APs are ALL placed on DFS channels (100, 104, 116) alongside 16 enabled scan channels on AGVs.',
          analysis:
            'High-signal confirmation (+2 min MTTR): Unconstrained DFS channels force passive scanning and periodic radar-evacuation churn right on a safety-critical AGV path!'
        },
        {
          id: 'wifi172-probe-plc-switch',
          label: 'Check wired PLC rack switch interface counters for CRC errors',
          command: 'show interface Gi1/0/48 counters errors',
          signal: 'low',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 CRC, 0 drops, 0 pauses.',
          analysis:
            'Low-signal probe (+4 min MTTR): Wired PLC uplink is clean; E-stops correlate strictly to wireless AGV AP handoffs and DFS radar events.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi172-hyp-1',
          label: 'Placing AGV Line 3 APs on **DFS channels (`100/104/116`)** exposes AGVs to both **passive-only DFS scanning delays (`310–380 ms`)** and **DFS radar Channel Switch Announcements (`410 ms` gap)**—exceeding the AGV\'s `250 ms` safety heartbeat watchdog.',
          isCorrect: true,
          feedback:
            'Confirmed by WLC radar/CSA logs (`410 ms` gap) and passive DFS scan timings (`310–380 ms`) exceeding the `250 ms` E-stop timer.'
        },
        {
          id: 'wifi172-hyp-2',
          label: 'The AGV safety PLC watchdog timer (`250 ms`) is defective and should be increased to 2 seconds.',
          isCorrect: false,
          feedback:
            'Unsafe & disproved: changing a functional safety timer to mask wireless roaming drops violates industrial safety design and constraints.'
        },
        {
          id: 'wifi172-hyp-3',
          label: 'Wired PLC switchport errors caused the Line 3 E-stops.',
          isCorrect: false,
          feedback:
            'Disproved: `Gi1/0/48` counters show zero CRC/drops.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi172-act-safe',
            label: 'Move Line 3 AGV APs strictly to **non-DFS 20 MHz channels** (e.g., UNII-1 `36/40/44/48` and region-permitted UNII-3 `149/153/157/161`), configure matching static/constrained **AGV client scan lists** (only those active non-DFS channels for rapid active probing), enable `802.11k` Neighbor List / `802.11r` (if supported by AGV client chipset), and verify worst-case roam gap stays safely below the safety PLC threshold during live multi-AGV tests (plus evaluate dual-radio/5G private fallback if safety SIL demands!).',
            isSafe: true,
            feedback:
              'Correct industrial OT remediation: removes both radar-induced CSA drops and passive DFS scan delays while keeping safety PLC watchdogs untouched.'
          },
          {
            id: 'wifi172-act-raise-watchdog',
            label: 'Increase the AGV Safety PLC E-stop timeout from `250 ms` to `2,000 ms`.',
            isSafe: false,
            feedback:
              'Severe physical safety violation: a runaway/uncontrolled AGV could travel meters without heartbeat supervision! Never modify safety timers to paper over RF flaws.'
          },
          {
            id: 'wifi172-act-disable-radar',
            label: 'Disable DFS radar detection circuitry inside the AP regulatory settings.',
            isSafe: false,
            feedback:
              'Illegal regulatory violation (FCC/ETSI) and not configurable via legitimate enterprise firmware.'
          }
        ],
        preconditions: [
          'Verify exact **regulatory-domain permitted non-DFS channels** for the country (e.g., ETSI/EU restricts `UNII-3` differently from FCC/US—verify before choosing `149–161`!).',
          'Coordinate live Line 3 AGV test with Industrial Safety / OT engineering; note that Wi-Fi is non-deterministic shared spectrum, so **SIL/safety-rated control loops should treat Wi-Fi outages as expected fail-safe events**.'
        ],
        riskWarning:
          'Channel reassignment causes a brief AP client move/reconnect on Line 3. Execute strictly during a scheduled production line stop with AGVs parked safely.',
        fixCommands:
          '! On C9800-40-WLC: restrict OT-AGV-RF to legal non-DFS 20 MHz channels ONLY\n' +
          '! (Example assumes FCC / region permitting UNII-1 + UNII-3; adjust for ETSI/EU!)\n' +
          'configure terminal\n' +
          ' ap dot11 5ghz rf-profile OT-AGV-RF\n' +
          '  dca chan-width 20\n' +
          '  no dca channel 52 56 60 64 100 104 108 112 116 120 124 128 132 136 140\n' +
          '  dca channel 36 40 44 48 149 153 157 161\n' +
          '! On AP-LINE3-02/03: consider static channel plan (no RRM DCA churn) during line ops\n' +
          '! ap name AP-LINE3-02 dot11 5ghz channel 36\n' +
          '! ap name AP-LINE3-03 dot11 5ghz channel 44\n' +
          'end\n' +
          '! On AGV Wi-Fi module: restrict active scan list to [36,40,44,48,149,153,157,161] only.',
        rollbackCommands:
          '! Restore previous RRM DCA dynamic mode on OT-AGV-RF during parked window if needed.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Line 3 AGV live test (12 full-loop traverses, 3 AGVs):\n' +
          '  AP-LINE3-02 (Ch 36) -> AP-LINE3-03 (Ch 44) active-scan roam gap: 44–78 ms (all << 250 ms)\n' +
          '  DFS Radar Events: 0   Safety E-stops during test: 0\n' +
          '  (Note: Wi-Fi latency still monitored continuously; fail-safe E-stop remains armed.)',
        preventionSummary:
          'Always separate mission-critical AGV/OT roaming onto dedicated **non-DFS 20 MHz channels** with constrained client scan lists, static or tightly pinned DCA freeze windows, and dedicated SSID/RF validation—never mix DFS channels into strict sub-200ms industrial handoff paths.'
      }
    }),

    // 173. Entire floor drops every afternoon — DFS radar NOP + RRM DCA churn
    makeScenario({
      id: 'wifi-sim-dfs-radar-storm-rrm',
      title: 'Entire 4th Floor Drops Wi-Fi for 45–90 Seconds Every Afternoon Near Regional Airport Approach',
      severity: 'P1 - Critical',
      vendorDomain: 'RF Spectrum / DFS Radar NOP / RRM DCA Churn & Event Logging',
      stage1: {
        ticketSummary:
          'Employees on Floor 4 (East Wing overlooking a regional airport 3 km away) suffer sudden simultaneous Wi-Fi drops and Teams freezes nearly every weekday between `14:00` and `16:30`. Morning operation is spotless.',
        reportedTopology:
          '`18x C9130AX APs (Floor 4, East Wing glass facade)` -> `C9800-40-WLC (RRM DCA interval: 10 min, DFS channels enabled, 40 MHz width!)`.',
        initialConstraints:
          'Comply 100% with FCC/ETSI DFS regulations (zero illegal radar bypasses); stabilize Floor 4 without causing co-channel meltdown.'
      },
      stage2Probes: [
        {
          id: 'wifi173-probe-dfs-logs',
          label: 'Inspect WLC syslog / RRM DCA history between `14:00` and `16:30` for radar hits and NOP timers',
          command:
            'show logging | include RADAR|DFS|NOP|CSA|CHANNEL_CHANGE\nshow ap dot11 5ghz rrm history | include 14:|15:|16:',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '14:18:02  %RRM-6-DFS_RADAR_DETECT: AP-FL4-E01..E09 detected radar on 5600 MHz (Ch 120, 40MHz bonded 116+120)!\n' +
            '14:18:02  APs enter 30-min Non-Occupancy Period (NOP) on Ch 116/120 -> emergency Channel Switch!\n' +
            '14:18:03  RRM DCA cascade triggers across 14 of 18 APs (40 MHz wide! Only 1–2 non-DFS 40 MHz pairs exist!)\n' +
            '14:18:04  APs jump onto Ch 100/104/124/128 -> 2nd wave radar detection at 14:22:19 -> cascading storm!\n' +
            '14:18:05  Clients drop/reconnect for 45–90 seconds across entire East Wing.',
          analysis:
            'High-signal isolation (+3 min MTTR): Afternoon flight-bank weather/approach radar triggers simultaneous **DFS hits** across the East Wing glass facade! Because RRM is configured at **`40 MHz` width** and **10-minute aggressive DCA**, evacuating one radar channel (`116+120`) forces APs onto adjacent DFS channels or causes a cascade storm across 14/18 APs—plus each hit locks those channels into a mandatory **30-minute Non-Occupancy Period (NOP)**.'
        },
        {
          id: 'wifi173-probe-dca-config',
          label: 'Inspect `FL4-RF-5G` DCA channel width, interval, sensitivity, and `6 GHz` client offload readiness',
          command:
            'show wireless profile rf detailed FL4-RF-5G | include DCA|Width|Sensitivity|Interval|Channel\nshow ap dot11 6ghz summary | include FL4',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'FL4-RF-5G: Channel Width = 40 MHz  |  DCA Interval = 10 min (HIGH sensitivity!)\n' +
            'Enabled DFS: ALL (52–64, 100–144 including Terminal Doppler Weather Radar TDWR 120–128!)\n' +
            'Non-DFS channels available at 20 MHz: 8 channels (UNII-1 + UNII-3, region permits UNII-3)\n' +
            'Note: 40 MHz cuts available non-DFS channels in half (only 4 pairs -> impossible to avoid overlap on 18 APs without DFS).',
          analysis:
            'High-signal root cause (+2 min MTTR): `TDWR` channels (`120–128`) near an airport + **`40 MHz` width** + **aggressive `10-min` DCA interval** turn a single afternoon radar sweep into a cascading floor-wide outage!'
        },
        {
          id: 'wifi173-probe-poe-temp',
          label: 'Check switch thermal/PoE alarms on Floor 4 IDF closet',
          command: 'show environment all | include Temp|Alarm\nshow power inline',
          signal: 'low',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All IDF temps nominal (29°C), PoE budget 52% remaining.',
          analysis:
            'Low-signal probe (+4 min MTTR): Afternoon thermal spikes are a tempting guess, yet WLC DFS logs prove timestamp-exact radar NOP events.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'wifi173-hyp-1',
          label: 'Afternoon airport/weather radar triggers **DFS detections & 30-min NOP** on East Wing glass-facade APs (especially TDWR `120–128`); combined with **`40 MHz` bonded channels** and aggressive **10-min high-sensitivity RRM DCA**, this causes cascading floor-wide channel evacuations and 45–90s drops.',
          isCorrect: true,
          feedback:
            'Confirmed by timestamped `%RRM-6-DFS_RADAR_DETECT` logs (`14:18:02`, `14:22:19`), mandatory 30-min NOP lockouts, and `40 MHz` / `10-min` DCA churn settings.'
        },
        {
          id: 'wifi173-hyp-2',
          label: 'Floor 4 switches are overheating every afternoon causing AP PoE reboots.',
          isCorrect: false,
          feedback:
            'Disproved: `show environment all` reports 29°C nominal and AP uptime stays continuous (no CAPWAP rejoins—only DFS channel moves).'
        },
        {
          id: 'wifi173-hyp-3',
          label: 'A rogue employee microwave oven in the breakroom interferes with 5 GHz DFS.',
          isCorrect: false,
          feedback:
            'Disproved: residential/breakroom microwaves emit in the 2.4 GHz ISM band (~2.45 GHz), not 5.6 GHz DFS TDWR channels.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'wifi173-act-safe',
            label: 'Switch `FL4-RF-5G` from `40 MHz` to **`20 MHz`** (doubling non-overlapping channel pool), **exclude high-risk TDWR/airport DFS channels (`120–128` or all radar-prone DFS channels depending on non-DFS reuse budget)**, calm **RRM DCA** to `1 hour` / `Medium` (or anchor off-peak freeze window outside business hours), enable **Flexible/6 GHz offload** where APs/clients support Wi-Fi 6E, and monitor DFS hits over 7 days.',
            isSafe: true,
            feedback:
              'Correct RF & RRM engineering fix: complies 100% with DFS regulations, eliminates TDWR radar churn, cuts DCA cascade risk dramatically, and preserves dense office capacity via 20 MHz channels.'
          },
          {
            id: 'wifi173-act-disable-dfs-hw',
            label: 'Attempt to flash non-matching country codes onto APs to bypass DFS checks.',
            isSafe: false,
            feedback:
              'Illegal regulatory violation creating aviation/weather radar interference hazards and licensing breaches!'
          },
          {
            id: 'wifi173-act-dca-1min',
            label: 'Lower RRM DCA interval from `10 min` to `1 min` so APs react faster.',
            isSafe: false,
            feedback:
              'Catastrophic churn amplifier: causes perpetual client drops and RRM thrashing across all 18 APs!'
          }
        ],
        preconditions: [
          'Verify exact country-domain allowed non-DFS channels (e.g., FCC/US `36–48`, `149–165` vs ETSI/EU `36–48` + limited SRD) and confirm `Avoid Foreign AP` / radar-event history via CleanAir/spectrum analysis before pruning channels.',
          'Remember: removing DFS channels leaves fewer channels; pair with **`20 MHz`** width and lower AP Tx power to keep CCI controlled!'
        ],
        riskWarning:
          'Never blindly lock all 18 APs on only 4 channels (`36/40/44/48`) at high Tx power—if ETSI rules limit non-DFS channels, carefully retain cleaner non-TDWR UNII-2 channels (like `52–64`) and tune `20 MHz` + low Tx power rather than creating massive CCI.',
        fixCommands:
          '! On C9800-40-WLC: stabilize FL4-RF-5G (100% DFS-compliant!)\n' +
          'configure terminal\n' +
          ' ap dot11 5ghz rf-profile FL4-RF-5G\n' +
          '  dca chan-width 20\n' +
          '  ! Remove TDWR / radar-prone DFS channels (retain region-legal non-DFS + clean channels)\n' +
          '  no dca channel 116 120 124 128 132\n' +
          '  ! Calm DCA interval & sensitivity to stop daytime churn cascades\n' +
          '  dca interval 60\n' +
          '  dca sensitivity medium\n' +
          ' ! Optional: keep global anchor time off-hours (e.g., 03:00 local) for planned DCA\n' +
          'end\n' +
          '! Review 7-day trend: show ap dot11 5ghz rrm history & radar event counts',
        rollbackCommands:
          'configure terminal\n' +
          ' ap dot11 5ghz rf-profile FL4-RF-5G\n' +
          '  dca chan-width 40\n' +
          '  dca channel 116 120 124 128 132\n' +
          '  dca interval 10\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          '7-day post-change Floor 4 telemetry (14:00–16:30 weekdays):\n' +
          '  DFS Radar Events: 0 (TDWR channels excluded; 100% regulatory compliant)\n' +
          '  RRM DCA Channel Changes during business hours: 0 (down from 14–22/afternoon)\n' +
          '  East Wing client drops: 0; steady 20 MHz throughput across all 18 APs.',
        preventionSummary:
          'Audit CleanAir/DFS radar history within the first 14 days at every new site (especially near airports, ports, military bases, or hospitals), default dense offices to **`20 MHz`** 5 GHz (leveraging 6 GHz for wider channels), and anchor RRM DCA intervals to calm/off-peak schedules.'
      }
    })
  ];

  scenarios.push(...batch5c3Part1);
})();
