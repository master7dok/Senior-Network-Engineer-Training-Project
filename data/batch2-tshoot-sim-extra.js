// Additional 10 offline 4-stage branching troubleshooting scenarios (Simulated evidence only).
// Appends onto window.TSHOOT_SIM_SCENARIOS initialized in data/tshoot-sim.js (total 15 scenarios).
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);

  const extraScenarios = [
    {
      id: "panos-ha-splitbrain-failover",
      title: "Palo Alto Active/Passive HA Split-Brain & HA2 Session-Sync Drop",
      severity: "P1 - Critical",
      vendorDomain: "Palo Alto PAN-OS 11.1 HA",
      stage1: {
        ticketSummary:
          "Following a data-center rack relocation of passive firewall DC-FW-02 15 minutes ago, campus and server VLANs report 15-to-25-second TCP freezes, recurring core switch MAC/ARP move alerts for gateway VIP 10.10.0.1, and abrupt TCP resets whenever flows shift paths.",
        reportedTopology:
          "Core Switch Pair (C9500-SVL, VLAN 10 Gateway VIP: 10.10.0.1, VMAC 00:1b:17:00:01:10) <-> PA-5410 Active/Passive HA Pair (DC-FW-01 primary, DC-FW-02 passive; HA1 eth1/21, HA2 eth1/22, Out-of-Band MGT: 10.250.1.11 & .12).",
        initialConstraints:
          "Do not power off DC-FW-01 or reload the core switches during trading hours. Preserve healthy active sessions on DC-FW-01 while restoring deterministic single-active HA and session synchronization."
      },
      stage2Probes: [
        {
          id: "panha-probe-ha-all",
          label: "Inspect HA cluster state, HA1/HA2 links & peer telemetry on both nodes",
          command:
            "# On DC-FW-01 & DC-FW-02 (via OOB MGT SSH):\nshow high-availability all\nshow high-availability state-synchronization",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "--- DC-FW-01 (10.250.1.11) ---\n" +
            "Group 1: Mode Active-Passive | Local State: active | Peer State: unknown (HA1 heartbeat lost)\n" +
            "HA1-A (ethernet1/21): down   | HA1-Backup: not configured\n" +
            "HA2   (ethernet1/22): down   | State Synchronization: Disabled (HA2 keepalive failed)\n\n" +
            "--- DC-FW-02 (10.250.1.12) ---\n" +
            "Group 1: Mode Active-Passive | Local State: active (Promoted on HA1 loss; Link-Monitoring UP!)\n" +
            "HA1-A (ethernet1/21): down   | HA2 (ethernet1/22): down",
          analysis:
            "High-signal hit: Both DC-FW-01 and DC-FW-02 are simultaneously in `active` state (Active/Active split-brain!). Because HA1 lost link and no HA1-Backup was configured on MGT, DC-FW-02 assumed the primary had died while its own data interfaces stayed up. Simultaneously, HA2 is down so zero session state is synchronized."
        },
        {
          id: "panha-probe-mac-counters",
          label: "Verify HA drop counters & core switch VMAC flapping / HA interface LLDP",
          command:
            "show counter global filter category ha delta yes\nshow lldp neighbors interface ethernet1/21\n# Core C9500-SVL:\nshow mac address-table address 001b.1700.0110",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> show counter global filter category ha delta yes\n" +
            "ha_msg_send_fail          184   drop   ha    control   HA1 control message send failed\n" +
            "ha_sess_sync_drop         9420  drop   ha    sync      HA2 session sync packet dropped\n\n" +
            "> show lldp neighbors interface ethernet1/21\n" +
            "Local Port: ethernet1/21 (HA1) -> Remote Neighbor: DC-FW-02 ethernet1/22 (HA2)  <-- CROSS-PATCHED!\n\n" +
            "C9500-SVL# show mac address-table address 001b.1700.0110\n" +
            "%SW_MATM-4-MACFLAP_NOTIF: Host 001b.1700.0110 in vlan 10 flapping between Po11 (FW-01) and Po12 (FW-02)",
          analysis:
            "High-signal hit: Proves physical cross-patching (`eth1/21 HA1 <-> eth1/22 HA2`) during the rack move brought down both HA1 and HA2, triggering dual-active split-brain where both firewalls advertise VMAC `00:1b:17:00:01:10` on `Po11` and `Po12` and drop all HA2 session sync frames."
        },
        {
          id: "panha-probe-clear-arp",
          label: "Clear ARP and MAC tables on the core C9500-SVL switch",
          command: "clear arp-cache\nclear mac address-table dynamic vlan 10",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "ARP and MAC tables cleared. Within 2 seconds, %SW_MATM-4-MACFLAP_NOTIF resumes between Po11 and Po12.",
          analysis:
            "Unhelpful probe (+8 min MTTR): Both split-brain firewalls continue sourcing Gratuitous ARPs and data frames with identical VMAC `00:1b:17:00:01:10`. Clearing core CAM/ARP tables triggers unknown-unicast flooding without touching the HA control plane."
        },
        {
          id: "panha-probe-commit-sync",
          label: "Push configuration synchronization from DC-FW-01 via commit force",
          command: "request high-availability sync-to-remote running-config\ncommit force",
          signal: "low",
          mttrDeltaMin: 11,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Failed to sync configuration to peer: HA1 control channel not established.\n" +
            "Commit succeeded locally on DC-FW-01 only; split-brain and MAC flapping remain unresolved.",
          analysis:
            "Unhelpful probe (+11 min MTTR): Configuration sync depends on an established HA1 TCP/control connection. Attempting config sync while HA1 is physically down wastes 11 minutes and increases config divergence risk."
        }
      ],
      stage3Hypotheses: [
        {
          id: "panha-hyp-1",
          label: "Cross-patched HA1/HA2 links without an HA1-Backup channel caused Active/Active split-brain VMAC flapping and halted HA2 session synchronization.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `show high-availability all` shows both peers `active`, LLDP confirms `eth1/21 <-> eth1/22` cross-patching, `ha_sess_sync_drop` is climbing, and `001b.1700.0110` flaps between `Po11` and `Po12`."
        },
        {
          id: "panha-hyp-2",
          label: "Core C9500-SVL LACP port-channel Po12 suffered a transceiver optical failure on VLAN 10.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `Po12` is actively transmitting VMAC `00:1b:17:00:01:10` frames from split-brain `DC-FW-02`, causing the MAC flap."
        },
        {
          id: "panha-hyp-3",
          label: "PAN-OS session timeout values (`tcp-timeout`) were lowered during commit, killing idle connections.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: immediate 15-25s freezes correlate directly with core VMAC flapping between two active firewalls lacking session state sync (`ha_sess_sync_drop`)."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "panha-act-safe",
            label: "Suspend DC-FW-02 immediately via OOB MGT to stop VMAC flapping, correct physical HA1/HA2 patching, configure HA1-Backup on MGT/aux + HA2 keepalive, verify HA sync Up, then re-enable DC-FW-02 as passive.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: isolating DC-FW-02 restores single-active forwarding on DC-FW-01 immediately, eliminates VMAC flapping, and ensures HA1/HA1-Backup/HA2 health before restoring redundancy."
          },
          {
            id: "panha-act-preempt-zero",
            label: "Enable aggressive HA preemption with hold-time 0 on both DC-FW-01 and DC-FW-02 without recabling.",
            isSafe: false,
            feedback:
              "Dangerous anti-pattern: preemption requires a working HA1 link; with HA1 down, both chassis still believe they are isolated active peers while HA2 session sync remains broken."
          },
          {
            id: "panha-act-shut-fw01",
            label: "Shut down DC-FW-01 data-plane ports so DC-FW-02 carries all production traffic.",
            isSafe: false,
            feedback:
              "Violates constraint & drops sessions: terminates all active sessions on DC-FW-01 (because HA2 session sync was down) and leaves DC-FW-02 running with zero HA redundancy."
          }
        ],
        preconditions: [
          "Verify independent OOB MGT SSH/GUI access to both `DC-FW-01` (10.250.1.11) and `DC-FW-02` (10.250.1.12).",
          "Save running config snapshots (`save config to pre-ha-recovery.xml`) on both firewalls.",
          "Coordinate with Data Center remote hands to trace and label `eth1/21` (HA1) and `eth1/22` (HA2) point-to-point fiber/DAC cables."
        ],
        riskWarning:
          "Never hot-plug HA1 while both firewalls are Active without first suspending the secondary peer (`request high-availability state suspend`); uncoordinated HA1 recovery can trigger an abrupt election flip and drop un-synced sessions on DC-FW-01.",
        fixCommands:
          "# Step 1 (Immediate stabilization via OOB MGT on DC-FW-02): GUI Device > High Availability > Operational Commands\n" +
          "request high-availability state suspend\n\n" +
          "# Step 2: Re-patch physical HA1 (eth1/21 <-> eth1/21) and HA2 (eth1/22 <-> eth1/22).\n" +
          "# Step 3 (Both nodes): Configure HA1-Backup on MGT/aux and enforce HA2 keepalive (GUI: Device > High Availability > HA Communications):\n" +
          "set deviceconfig high-availability interface ha1-backup port management\n" +
          "set deviceconfig high-availability interface ha2-backup ip-address 169.254.254.1 netmask 255.255.255.252\n" +
          "set deviceconfig high-availability group 1 state-synchronization enabled yes\n" +
          "set deviceconfig high-availability group 1 state-synchronization ha2-keep-alive enabled yes action split-datapath\n" +
          "commit\n\n" +
          "# Step 4 (On DC-FW-02 after HA1 & HA2 show Up): Re-enable functional state as passive:\n" +
          "request high-availability state functional",
        rollbackCommands:
          "# If corrected HA cabling exhibits physical transceiver errors on eth1/21-22, keep DC-FW-02 suspended\n" +
          "# so DC-FW-01 forwards 100% of traffic cleanly with zero split-brain until SFP/cable swap:\n" +
          "request high-availability state suspend",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> show high-availability all\n" +
          "Local State: active (DC-FW-01) | Peer State: passive (DC-FW-02)\n" +
          "HA1-A: up (ethernet1/21) | HA1-Backup: up (management)\n" +
          "HA2:   up (ethernet1/22) | State Synchronization: up (Complete)\n" +
          "Running Configuration Sync: synchronized\n\n" +
          "C9500-SVL# show mac address-table address 001b.1700.0110\n" +
          "10    001b.1700.0110    DYNAMIC     Po11   (0 MAC flaps in last 10m)",
        preventionSummary:
          "Mandate dedicated HA1-Backup on every HA pair (out-of-band MGT or separate dedicated switch path), enable HA2 keepalives, standardize color-coded HA cable jackets, and alert via SNMP/Panorama on `HA Peer Unknown` or `HA2 Sync Down`."
      }
    },
    {
      id: "ipsec-ikev2-proxyid-mtu",
      title: "PAN-OS <-> Cisco ASA IKEv2 IPsec Proxy-ID Mismatch & MSS/PMTUD Blackhole",
      severity: "P1 - Critical",
      vendorDomain: "Palo Alto PAN-OS 11.1 & Cisco ASA 9.18",
      stage1: {
        ticketSummary:
          "After migrating a partner VPN from IKEv1 to IKEv2 between HQ PA-3260 and Partner Cisco ASA, small ICMP pings (56 bytes) from Corp VLAN 10 (10.30.10.0/24) to Partner ERP (172.24.10.50) succeed, but HTTPS/API calls from 10.30.10.0/24 hang after TLS ClientHello, and Finance VLAN 20 (10.30.20.0/24) cannot reach 172.24.10.50 at all.",
        reportedTopology:
          "HQ subnets (10.30.10.0/24 & 10.30.20.0/24) -> PA-3260 (tunnel.12, External 198.51.100.10) ==[IKEv2 IPsec over ISP]==> Partner Cisco ASA (Outside 203.0.113.20, Policy Crypto-Map) -> Partner ERP (172.24.10.0/24).",
        initialConstraints:
          "Do not revert to legacy IKEv1 3DES/SHA1. Do not disrupt other active IPsec tunnels sharing PA-3260 interface ethernet1/1."
      },
      stage2Probes: [
        {
          id: "vpn-probe-sa-proxyid",
          label: "Inspect PAN-OS & ASA IKEv2 / IPsec SA states and Traffic Selectors (Proxy-IDs)",
          command:
            "show vpn ike-sa gateway gw-partner-asa\nshow vpn ipsec-sa tunnel tun-partner-asa\nshow vpn flow name tun-partner-asa\n# Partner ASA check:\nshow crypto ikev2 sa detail\nshow crypto ipsec sa peer 198.51.100.10",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> show vpn ike-sa gateway gw-partner-asa\n" +
            "IKEv2 SA: 198.51.100.10 <-> 203.0.113.20  State: Established\n\n" +
            "> show vpn ipsec-sa tunnel tun-partner-asa\n" +
            "Configured Proxy-ID: 0.0.0.0/0 <-> 0.0.0.0/0 (wildcard route-based default)\n" +
            "Active Child SA:     10.30.10.0/24 <-> 172.24.10.0/24 (ASA narrowed TS on Phase 2!)\n" +
            "# System log on PA-3260 & ASA during 10.30.20.15 -> 172.24.10.50:\n" +
            "IKEv2 Child SA failed: Received TS_UNACCEPTABLE for 10.30.20.0/24 <-> 172.24.10.0/24 (ASA crypto-map requires explicit matching Proxy-IDs)",
          analysis:
            "High-signal hit: PAN-OS was configured with route-based wildcard Proxy-ID (`0.0.0.0/0`), whereas the partner Cisco ASA uses a policy-based crypto-map that narrowed the first Child SA to `10.30.10.0/24` and rejects `10.30.20.0/24` with `TS_UNACCEPTABLE` because PAN-OS lacks matching per-subnet Proxy-ID entries."
        },
        {
          id: "vpn-probe-mtu-mss",
          label: "Test DF-bit Path MTU across tunnel.12 & inspect tunnel MTU / TCP MSS settings",
          command:
            "show interface tunnel.12\nping source 10.30.10.1 host 172.24.10.50 df yes size 1400\nshow counter global filter packet-filter yes delta yes",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> show interface tunnel.12\n" +
            "Interface MTU: 1500  | Zone: VPN-Partner | TCP MSS adjust: disabled\n\n" +
            "> ping source 10.30.10.1 host 172.24.10.50 df yes size 1400\n" +
            "5 packets transmitted, 0 received, 100% packet loss (size 1280 succeeds)\n\n" +
            "> show counter global filter packet-filter yes delta yes\n" +
            "flow_fpga_esp_encap_mtu_exceeded   64  drop  flow  tunnel  Inner + ESP/NAT-T exceeds 1500B; ISP drops ICMP Frag Needed (PMTUD blackhole)",
          analysis:
            "High-signal hit: `tunnel.12` still uses default MTU `1500` with no TCP MSS clamping! Adding IKEv2 AES-GCM/UDP-4500 NAT-T ESP overhead (~62-76 bytes) to 1460B MSS TLS ClientHello frames pushes outer ESP packets past 1500B, and transit PMTUD ICMP drops blackhole HTTPS while 56-byte pings pass."
        },
        {
          id: "vpn-probe-psk-rekey",
          label: "Rotate IKEv2 pre-shared key and clear the IKE gateway SA",
          command: "clear vpn ike-sa gateway gw-partner-asa",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "IKEv2 SA torn down and re-established with identical status.\n" +
            "10.30.10.0/24 HTTPS still stalls after ClientHello; 10.30.20.0/24 still receives TS_UNACCEPTABLE.",
          analysis:
            "Unhelpful probe (+9 min MTTR): Phase 1 IKEv2 authentication was already healthy; clearing the gateway drops active pings unnecessarily without fixing Phase 2 Proxy-IDs or MTU/MSS."
        },
        {
          id: "vpn-probe-nat-exempt",
          label: "Check Security Policy app-id overrides for ssl/web-browsing",
          command: "test security-policy-match from Trust to VPN-Partner source 10.30.10.25 destination 172.24.10.50 protocol 6 destination-port 443",
          signal: "low",
          mttrDeltaMin: 7,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Rule: Allow-Partner-ERP { action: allow; }\n" +
            "Traffic log shows session aged-out at tcp-fin/incomplete after ClientHello bytes sent.",
          analysis:
            "Unhelpful probe (+7 min MTTR): Security Policy already permits TCP/443; the drop occurs inside IPsec encapsulation MTU blackholing and Phase 2 Traffic Selector rejection."
        }
      ],
      stage3Hypotheses: [
        {
          id: "vpn-hyp-1",
          label: "Wildcard PAN-OS Proxy-ID (`0.0.0.0/0`) triggers ASA `TS_UNACCEPTABLE` for `10.30.20.0/24`, while `tunnel.12` MTU 1500 without TCP MSS clamping (`1350-1360`) blackholes TLS ClientHello packets.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `TS_UNACCEPTABLE` blocks `10.30.20.0/24` Child SA negotiation, and `df yes size 1400` 100% loss + `tunnel.12` MTU 1500 confirms an ESP MTU / PMTUD blackhole for `10.30.10.0/24`."
        },
        {
          id: "vpn-hyp-2",
          label: "Partner ISP firewall blocks UDP/4500 NAT-Traversal packets between HQ and Partner.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: IKEv2 SA is Established and small 56-byte / 1280-byte packets traverse the Child SA for `10.30.10.0/24` cleanly."
        },
        {
          id: "vpn-hyp-3",
          label: "Asymmetric routing on HQ core switch sends `10.30.20.0/24` out the default Internet route instead of `tunnel.12`.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `10.30.20.15` traffic explicitly reached PA-3260 and triggered IKEv2 Child SA negotiation (`TS_UNACCEPTABLE`)."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "vpn-act-safe",
            label: "Configure explicit matching PAN-OS Proxy-ID pairs (`10.30.10.0/24 <-> 172.24.10.0/24` and `10.30.20.0/24 <-> 172.24.10.0/24`) matching the ASA crypto-map ACL, AND lower `tunnel.12` MTU to `1400` with TCP MSS adjustment (`1350`).",
            isSafe: true,
            feedback:
              "Correct deterministic fix: aligns Phase 2 Traffic Selectors with the policy-based ASA peer (until both sides migrate to VTI) and keeps TCP segment size safely below ESP+NAT-T encapsulation limits."
          },
          {
            id: "vpn-act-revert-ikev1",
            label: "Revert the entire partner tunnel back to IKEv1 3DES/SHA1 to bypass strict IKEv2 Traffic Selectors.",
            isSafe: false,
            feedback:
              "Security & constraint violation: reintroduces deprecated IKEv1/3DES cryptography and still fails to fix `tunnel.12` MTU 1500 fragmentation."
          },
          {
            id: "vpn-act-ignore-df-global",
            label: "Disable DF-bit handling globally on PA-3260 external interface without adding Proxy-IDs.",
            isSafe: false,
            feedback:
              "Incomplete & risky: leaves `10.30.20.0/24` broken (`TS_UNACCEPTABLE`) and pushes fragmented outer IP packets across ISP transit for every unrelated tunnel."
          }
        ],
        preconditions: [
          "Confirm exact crypto-map ACL subnets configured on Partner Cisco ASA (`10.30.10.0/24`, `10.30.20.0/24` <-> `172.24.10.0/24`).",
          "Export named PAN-OS config snapshot (`save config to pre-vpn-proxyid-mtu.xml`).",
          "Verify whether `adjust-tcp-mss` is scoped solely to the `VPN-Partner` zone/interfaces so unrelated LAN traffic is unaffected."
        ],
        riskWarning:
          "Adding Proxy-IDs to an active PAN-OS IPsec tunnel causes a brief Phase 2 Child SA renegotiation (~1-2 seconds) on `tun-partner-asa`; apply during coordinated window with partner NOC.",
        fixCommands:
          "# PAN-OS configuration template (GUI: Network > IPsec Tunnels > tun-partner-asa > Proxy IDs & Network > Interfaces > Tunnel):\n" +
          "set network tunnel ipsec tun-partner-asa auto-key proxy-id proxy-corp10 local 10.30.10.0/24 remote 172.24.10.0/24 protocol any\n" +
          "set network tunnel ipsec tun-partner-asa auto-key proxy-id proxy-corp20 local 10.30.20.0/24 remote 172.24.10.0/24 protocol any\n" +
          "set network interface tunnel units tunnel.12 mtu 1400\n" +
          "set network profiles zone-protection-profile ZPP-VPN-Partner tcp-mss-adjustment enable yes max-segment-size 1350\n" +
          "# On Partner Cisco ASA (verify match):\n" +
          "# sysopt connection tcpmss 1350\n" +
          "commit description \"CHG-5120: Align IKEv2 Proxy-IDs with ASA crypto-map and clamp tunnel.12 MTU/MSS\"",
        rollbackCommands:
          "# Deterministic rollback to saved config snapshot:\n" +
          "load config partial from pre-vpn-proxyid-mtu.xml mode merge\n" +
          "commit force",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> show vpn ipsec-sa tunnel tun-partner-asa\n" +
          "Active Child SA #1: 10.30.10.0/24 <-> 172.24.10.0/24  State: Active (encap/decap incrementing)\n" +
          "Active Child SA #2: 10.30.20.0/24 <-> 172.24.10.0/24  State: Active (encap/decap incrementing)\n\n" +
          "> ping source 10.30.10.1 host 172.24.10.50 df yes size 1372\n" +
          "5 packets transmitted, 5 received, 0% packet loss\n" +
          "# HTTPS TLS ClientHello + ServerHello complete in 42 ms from both VLAN 10 and VLAN 20.",
        preventionSummary:
          "Standardize route-based VTI (`Virtual Tunnel Interface`) whenever peering with Cisco ASA 9.7+/FTD, standardize `MTU 1400 + TCP MSS 1350` on all IPsec tunnel templates, and include a large-payload DF ping + multi-subnet check in VPN acceptance testing."
      }
    },
    {
      id: "aruba-wireless-roaming-80211r",
      title: "Aruba AOS-10 Client Sticky Roaming & 802.11r FT Key Derivation Timeout",
      severity: "P2 - High",
      vendorDomain: "HPE Aruba AOS-10 / Aruba Central",
      stage1: {
        ticketSummary:
          "Logistics operators carrying Zebra Android barcode scanners on the `WH-Corp` 802.1X WPA2-Enterprise SSID experience 6-to-8-second WMS terminal freezes whenever moving between warehouse aisles. Scanners remain pinned to distant AP-WH-01 at -85 dBm before dropping and performing a full reconnect.",
        reportedTopology:
          "Zebra Scanners (5 GHz 802.11ax/ac) -> Aruba AP-635 Cluster (AOS-10.6 managed via Aruba Central, Bridge/Mixed Tunnel Mode) -> Aruba CX 6300M -> ClearPass 6.11 RADIUS Cluster (Central DC).",
        initialConstraints:
          "Do not downgrade `WH-Corp` to an Open or static PSK SSID. Maintain continuous barcode scanner connectivity across shift operations."
      },
      stage2Probes: [
        {
          id: "wlan-probe-auth-trace",
          label: "Inspect AOS-10 AP auth-trace-buf & roaming debug events for affected scanner MAC",
          command:
            "# On AP-WH-01 / AP-WH-02 (Aruba Central Troubleshooting / CLI):\nshow ap debug auth-trace-buf mac 00:17:23:aa:bb:10\nshow ap debug client-table | include 00:17:23:aa:bb:10",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "10:14:02.118  station-up       00:17:23:aa:bb:10  AP-WH-01  RSSI: -85 dBm  Retries: 38%\n" +
            "10:14:06.405  ft-over-ds-req   00:17:23:aa:bb:10  -> AP-WH-02 (R0KH/R1KH key derivation)\n" +
            "10:14:08.412  ft-auth-timeout  00:17:23:aa:bb:10  R0KH->R1KH PMK-R1 exchange failed (ICMP/UDP key-holder unreachable or FT-over-DS rejected by supplicant)\n" +
            "10:14:08.450  eap-tls-full     00:17:23:aa:bb:10  Fallback to full 802.1X EAP-TLS over WAN -> ClearPass (5,420 ms)",
          analysis:
            "High-signal hit: Scanners wait until `-85 dBm` before roaming, then attempt `802.11r FT-over-DS`, which times out during `R0KH/R1KH` key exchange (blocked inter-AP UDP key distribution or Zebra FT-over-DS driver bug), forcing a slow 5.4-second fallback to full WAN EAP-TLS!"
        },
        {
          id: "wlan-probe-rf-wlan-profile",
          label: "Check SSID 802.11r/k/v flags, basic rates & AP ARM transmit power",
          command:
            "show wlan ssid-profile WH-Corp\nshow ap arm rf-summary\nshow rf dot11a-radio-profile Warehouse-5G",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "SSID Profile: WH-Corp | Auth: WPA2-Enterprise | 802.11r: Enabled (FT-over-DS) | 802.11k: Disabled | 802.11v: Disabled | OKC: Disabled\n" +
            "5 GHz Radio Profile (Warehouse-5G):\n" +
            "  Basic Rates: 6, 12, 24 Mbps (6 Mbps basic allows far-edge sticky clients)\n" +
            "  Tx Power Min/Max: 21 dBm / 24 dBm (APs blasting max power, 90% cell overlap!)\n" +
            "  ClientMatch: Disabled",
          analysis:
            "High-signal hit: Both `Tx Power` (`21-24 dBm` max) and `6 Mbps` basic rate create oversized overlapping cells so scanners cling to AP-WH-01 down to `-85 dBm`. With `802.11k/v` and `OKC` disabled and broken `FT-over-DS`, every roam triggers a multi-second disconnect."
        },
        {
          id: "wlan-probe-dhcp-lease",
          label: "Shorten DHCP lease duration on VLAN 45 from 8 hours to 10 minutes",
          command: "# On DHCP Server:\nSet lease duration VLAN 45 = 600s",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "DHCP lease reduced to 10 minutes. Scanner roaming freezes remain 6-8 seconds at every aisle crossing.",
          analysis:
            "Unhelpful probe (+8 min MTTR): Clients roaming between APs on the same SSID/VLAN keep the same IP address; shortening DHCP leases adds broadcast renewal churn without addressing RF cell size or 802.11r key derivation."
        },
        {
          id: "wlan-probe-reboot-aps",
          label: "Reboot all AP-635 units in the warehouse cluster simultaneously",
          command: "apboot all",
          signal: "low",
          mttrDeltaMin: 12,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "All warehouse APs rebooted for 4 minutes (disrupting scanners).\n" +
            "Once online, APs restore identical 24 dBm Tx power and failing FT-over-DS config.",
          analysis:
            "Unhelpful probe (+12 min MTTR): Mass AP reboots break active warehouse picking workflows and do not modify persisted Central RF or 802.11r profile parameters."
        }
      ],
      stage3Hypotheses: [
        {
          id: "wlan-hyp-1",
          label: "Excessive AP Tx power (21-24 dBm) and 6 Mbps basic rate cause sticky -85 dBm roaming, while failing 802.11r FT-over-DS R0KH/R1KH exchange (with 802.11k/v/OKC disabled) forces 5.4s full WAN EAP-TLS fallbacks.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `auth-trace-buf` shows `RSSI -85 dBm`, `ft-auth-timeout`, and `5,420 ms` full EAP-TLS fallback, while `rf-summary` confirms 21-24 dBm max Tx power and disabled 802.11k/v/OKC."
        },
        {
          id: "wlan-hyp-2",
          label: "ClearPass RADIUS server CPU saturation dropped initial 802.1X packets.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: ClearPass processed the full EAP-TLS fallback cleanly; the failure occurred during `ft-over-ds-req` R0KH/R1KH exchange prior to fallback."
        },
        {
          id: "wlan-hyp-3",
          label: "Aruba CX switch uplink PoE+ budget dropped 5 GHz radios intermittently.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: APs stayed continuously online broadcasting at 24 dBm with no radio reset events."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "wlan-act-safe",
            label: "Right-size 5 GHz ARM Tx power (`9-15 dBm` / `12-17 dBm`), raise minimum basic rate to `12/24 Mbps`, enable `802.11k` + `802.11v` + `OKC` + `ClientMatch`, and switch `802.11r` to `FT-over-Air` (or verify AP-to-AP L2/L3 R0KH/R1KH reachability) in a pilot warehouse zone.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: right-sized cells encourage timely client roaming around `-67/-70 dBm`, 802.11k/v gives scanners neighbor reports, and FT-over-Air + OKC eliminates multi-second key derivation timeouts."
          },
          {
            id: "wlan-act-deauth-kick",
            label: "Configure aggressive low-SNR client deauthentication at `-72 dBm` without fixing FT or Tx power.",
            isSafe: false,
            feedback:
              "Disruptive anti-pattern: abruptly kicking clients with deauth frames while cells still blast 24 dBm causes ping-pong disconnects and broken WMS TCP sessions."
          },
          {
            id: "wlan-act-open-ssid",
            label: "Disable WPA2-Enterprise 802.1X and move Zebra scanners to an Open MAC-filtering SSID.",
            isSafe: false,
            feedback:
              "Violates security constraint: eliminates over-the-air encryption and strong mutual certificate authentication."
          }
        ],
        preconditions: [
          "Export current Aruba Central `WH-Corp` WLAN and RF profile configuration backup.",
          "Verify Zebra scanner OS/Wi-Fi supplicant firmware support matrix for `802.11r FT-over-Air`, `802.11k`, `802.11v`, and `OKC`.",
          "Verify inter-AP management VLAN ACLs permit AOS-10 mobility/key-sync traffic between APs/Gateways if FT remains enabled."
        ],
        riskWarning:
          "Toggling `802.11r` mode (`FT-over-DS` -> `FT-over-Air` or disabled with `OKC`) briefly re-initializes the SSID BSSID on pilot APs (~2-3s deauth); always roll out to a pilot warehouse aisle during shift handover before fleet-wide deployment.",
        fixCommands:
          "# Aruba Central UI Path: Device Groups > Warehouse-Group > Wireless > SSIDs (WH-Corp) & RF > Radio Profiles\n" +
          "# Reference CLI / AOS template equivalent:\n" +
          "wlan ssid-profile WH-Corp\n" +
          "   dot11r\n" +
          "   no dot11r-ft-over-ds\n" +
          "   dot11k\n" +
          "   dot11v\n" +
          "   okc\n" +
          "   a-tx-rates 12 18 24 36 48 54\n" +
          "   a-basic-rates 12 24\n" +
          "rf arm-profile Warehouse-5G\n" +
          "   min-tx-power 9\n" +
          "   max-tx-power 15\n" +
          "rf dot11a-radio-profile Warehouse-5G\n" +
          "   client-match",
        rollbackCommands:
          "# Restore pilot group settings in Aruba Central (or revert CLI template):\n" +
          "wlan ssid-profile WH-Corp\n" +
          "   dot11r-ft-over-ds\n" +
          "   no dot11k\n" +
          "   no dot11v\n" +
          "rf arm-profile Warehouse-5G\n" +
          "   min-tx-power 21\n" +
          "   max-tx-power 24",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> show ap debug auth-trace-buf mac 00:17:23:aa:bb:10\n" +
          "11:05:12.010  roam-trigger     AP-WH-01 RSSI: -68 dBm (802.11v BTM candidate AP-WH-02 @ -56 dBm)\n" +
          "11:05:12.038  ft-over-air-ok   AP-WH-02 PMK-R1 derived -> Roam complete in 28 ms (0 WMS session drops)",
        preventionSummary:
          "Perform post-deployment active walk-through Ekahau roaming validation (verifying `-67 dBm` primary/secondary overlap and `<50 ms` FT/OKC transitions) and standardize mandatory `802.11k/v` + bounded ARM power templates in Aruba Central."
      }
    },
    {
      id: "cisco-ise-eaptls-coa-failover",
      title: "Cisco ISE PSN Failover & RADIUS CoA Port Bounce Failure During EAP-TLS Renewal",
      severity: "P1 - Critical",
      vendorDomain: "Cisco ISE 3.3 & Catalyst IOS-XE 17.12",
      stage1: {
        ticketSummary:
          "During scheduled OS patching of primary Policy Service Node ISE-PSN-01, wired endpoints across Catalyst 9300 access switches fail over to ISE-PSN-02. New workstations authenticate initially into `Quarantine-AuthZ`, pass compliance, yet stay trapped in quarantine indefinitely; additionally, several IP phones experienced 30-second stalls when ISE-PSN-01 rebooted.",
        reportedTopology:
          "Endpoints -> Catalyst 9300 Access Switches (Loopback0 Mgmt: 10.20.4.15) -> Cisco ISE 3.3 Cluster (ISE-PSN-01: 10.1.50.11 [Down for patch], ISE-PSN-02: 10.1.50.12 [Active]).",
        initialConstraints:
          "Do not disable 802.1X/MAB enforcement or set switches to permanent open access. Keep ISE-PSN-01 offline until security patching finishes."
      },
      stage2Probes: [
        {
          id: "ise-probe-switch-aaa",
          label: "Inspect Catalyst 9300 RADIUS dynamic-author, dead-criteria & server status",
          command:
            "show aaa servers\nshow running-config | section radius|aaa group server\nshow authentication sessions interface Gi1/0/14 details",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "C9300-FL3# show aaa servers\n" +
            "RADIUS: id 1, priority 1, host 10.1.50.11, auth-port 1812, acct-port 1813, State: DEAD\n" +
            "RADIUS: id 2, priority 2, host 10.1.50.12, auth-port 1812, acct-port 1813, State: ALIVE\n\n" +
            "C9300-FL3# show running-config | section radius\n" +
            "aaa server radius dynamic-author\n" +
            " client 10.1.50.11 server-key 7 ...   <-- (ISE-PSN-02 10.1.50.12 is MISSING!)\n" +
            " port 1700\n" +
            "! Missing: radius-server dead-criteria time 5 tries 3 & automate-tester probe-on!",
          analysis:
            "High-signal hit: While `10.1.50.12` (`ISE-PSN-02`) is configured for auth/acct, it was NEVER added to `aaa server radius dynamic-author`! Additionally, missing `dead-criteria` + `automate-tester` caused switches to stall 30s per auth attempt on dead `ISE-PSN-01` before failing over."
        },
        {
          id: "ise-probe-coa-debug",
          label: "Inspect ISE Live Logs on PSN-02 & switch CoA debug counters",
          command:
            "# ISE GUI: Operations > RADIUS > Live Logs (filtered by NAD 10.20.4.15)\n# On C9300-FL3:\ndebug radius dynamic-author\nshow radius statistics",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "ISE-PSN-02 Live Log: CoA [Port Bounce / Reauth] -> NAD 10.20.4.15:1700 -> Result: CoA Timeout (No ACK)\n\n" +
            "C9300-FL3 debug output:\n" +
            "%RADIUS-4-COA_INVALID_CLIENT: Received CoA-Request from unauthorized client 10.1.50.12 on UDP/1700 — DROPPED\n" +
            "show radius statistics: CoA Dropped (Unknown Client): 48 | Auth Failover Wait Delays: 30s",
          analysis:
            "High-signal hit: Confirms Catalyst 9300 drops every CoA packet arriving from `10.1.50.12` (`ISE-PSN-02`) with `COA_INVALID_CLIENT`, stranding compliant endpoints in `Quarantine-AuthZ`."
        },
        {
          id: "ise-probe-ad-join",
          label: "Verify Active Directory machine-account join on ISE-PSN-02",
          command: "# ISE GUI: Administration > Identity Management > External Identity Sources > Active Directory",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "ISE-PSN-02 AD Join Status: Operational (Domain Controller reachable, <3 ms).\n" +
            "Initial EAP-TLS authentication already succeeds on ISE-PSN-02.",
          analysis:
            "Unhelpful probe (+9 min MTTR): Initial EAP-TLS already succeeded via ISE-PSN-02 and placed clients into `Quarantine-AuthZ`; AD connectivity has zero impact on NAD UDP/1700 CoA client lists."
        },
        {
          id: "ise-probe-test-aaa",
          label: "Run test aaa group radius static authentication test",
          command: "test aaa group radius ISE-GRP svc-test <pw> new-code",
          signal: "low",
          mttrDeltaMin: 7,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "User successfully authenticated via ISE-PSN-02 (10.1.50.12).",
          analysis:
            "Unhelpful probe (+7 min MTTR): `test aaa` only tests outbound UDP/1812 requests from switch to PSN; it never tests inbound UDP/1700 CoA from `10.1.50.12` back to the switch."
        }
      ],
      stage3Hypotheses: [
        {
          id: "ise-hyp-1",
          label: "Catalyst 9300 `aaa server radius dynamic-author` omits `ISE-PSN-02` (10.1.50.12) causing CoA packets to drop, while missing `dead-criteria`/`automate-tester` delayed failover from dead `ISE-PSN-01`.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `COA_INVALID_CLIENT` logs prove `10.1.50.12` is missing from `dynamic-author`, and `show running-config` confirms absent `dead-criteria` and `automate-tester`."
        },
        {
          id: "ise-hyp-2",
          label: "ISE Primary Administration Node (PAN) failed to replicate endpoint posture policies to `ISE-PSN-02`.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `ISE-PSN-02` Live Logs explicitly evaluated posture compliance and transmitted CoA requests to `10.20.4.15:1700`."
        },
        {
          id: "ise-hyp-3",
          label: "Downloadable ACL (dACL) syntax error on `Corp-Full-Access` prevented switch parsing.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: the switch rejected the CoA packet at UDP/1700 client authentication (`COA_INVALID_CLIENT`) before any new authorization profile/dACL was even pushed."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "ise-act-safe",
            label: "Add all secondary PSNs (`10.1.50.12`, etc.) with matching shared secrets under `aaa server radius dynamic-author`, enable `radius-server dead-criteria time 5 tries 3` + `automate-tester`, and verify `ip radius source-interface Loopback0` matches ISE NAD definitions.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: authorizes `ISE-PSN-02` to issue RFC 3576/5176 CoA on UDP/1700 immediately and drops dead-PSN detection time from ~30s to sub-10s."
          },
          {
            id: "ise-act-open-auth",
            label: "Apply `authentication open` globally across all switch access ports during ISE patching.",
            isSafe: false,
            feedback:
              "Violates security constraint: allows unauthenticated rogue devices onto production VLANs whenever any 802.1X failure occurs."
          },
          {
            id: "ise-act-short-reauth",
            label: "Set `authentication timer reauthenticate 60` seconds globally instead of fixing CoA.",
            isSafe: false,
            feedback:
              "Scalability hazard: floods the surviving `ISE-PSN-02` with full EAP-TLS handshakes every 60 seconds across thousands of ports."
          }
        ],
        preconditions: [
          "Archive switch configuration (`archive config` / `copy running-config flash:pre-ise-coa-bak.cfg`).",
          "Confirm exact CoA port (`1700` Cisco default vs `3799` RFC 5176) configured under ISE `Administration > Network Resources > Network Devices`.",
          "Verify `Loopback0` IP `10.20.4.15` matches the NAD IP registered in Cisco ISE and passes control-plane ACLs."
        ],
        riskWarning:
          "Ensure the `automate-tester` dummy probe user either matches an explicit silent-drop / dedicated ISE health-check policy rule so Live Logs are not flooded with spurious `Authentication Failed` alarms.",
        fixCommands:
          "! Catalyst IOS-XE 17.12 Configuration Template (pilot on 1 switch before Catalyst Center / Ansible rollout):\n" +
          "aaa server radius dynamic-author\n" +
          " client 10.1.50.11 server-key 0 <VERIFIED_SECRET>\n" +
          " client 10.1.50.12 server-key 0 <VERIFIED_SECRET>\n" +
          " port 1700\n" +
          "!\n" +
          "radius server ISE-PSN-01\n" +
          " automate-tester username ise-health-probe probe-on\n" +
          "radius server ISE-PSN-02\n" +
          " automate-tester username ise-health-probe probe-on\n" +
          "radius-server dead-criteria time 5 tries 3\n" +
          "radius-server deadtime 5\n" +
          "ip radius source-interface Loopback0",
        rollbackCommands:
          "! Deterministic rollback via flash config replace:\n" +
          "configure replace flash:pre-ise-coa-bak.cfg force",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "C9300-FL3# show radius statistics\n" +
          "CoA Requests Received: 14 | CoA ACK Sent: 14 | CoA Dropped (Unknown Client): 0\n" +
          "ISE-PSN-02 Live Log: CoA [Reauth] -> NAD 10.20.4.15:1700 -> Status: CoA Succeeded (19 ms)\n" +
          "C9300-FL3# show authentication sessions interface Gi1/0/14 details\n" +
          "Status: Authz Success | Domain: DATA | AuthZ Profile: Corp-Full-Access",
        preventionSummary:
          "Enforce IaC compliance checks verifying every switch lists 100% of ISE PSNs in both `aaa group server radius` and `aaa server radius dynamic-author`, and mandate a pre-patch failover canary test before every PSN maintenance."
      }
    },
    {
      id: "bgp-aspath-localpref-leak",
      title: "Enterprise Dual-Homed BGP Local-Preference / AS-Path Route Leak Outage",
      severity: "P1 - Critical",
      vendorDomain: "Cisco IOS-XE / BGP Enterprise WAN",
      stage1: {
        ticketSummary:
          "Minutes after a scheduled BGP policy change on Border Router BR-02, outbound enterprise traffic shifted off the 10G ISP-Primary circuit (BR-01) and saturated the 1G ISP-Backup circuit (BR-02) with 35% packet loss. Simultaneously, ISP-Backup NOC called warning of high inbound transit traffic from AS 65100.",
        reportedTopology:
          "Enterprise AS 65010 (PI Prefix: 198.51.100.0/24) -> BR-01 (10G eBGP -> ISP-Primary AS 65100) & BR-02 (1G eBGP -> ISP-Backup AS 65200, Peer IP: 203.0.113.2); BR-01 <-> BR-02 iBGP full mesh.",
        initialConstraints:
          "Do not permanently decommission ISP-Backup redundancy. Avoid tearing down internal iBGP sessions or causing unnecessary route flaps on BR-01."
      },
      stage2Probes: [
        {
          id: "bgp-probe-route-map",
          label: "Inspect BR-02 BGP received/advertised routes & inbound/outbound route-maps",
          command:
            "show ip bgp 0.0.0.0/0\nshow ip bgp neighbors 203.0.113.2 advertised-routes\nshow route-map ISP-BACKUP-IN\nshow route-map ISP-BACKUP-OUT",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "BR-02# show ip bgp neighbors 203.0.113.2 advertised-routes\n" +
            "*> 198.51.100.0/24    0.0.0.0            0    32768 i\n" +
            "*>i 0.0.0.0/0          10.255.0.1         0      150 0 65100 i   <-- LEAKED AS 65100 ROUTES!\n" +
            "*>i 203.0.114.0/24     10.255.0.1         0      150 0 65100 3356 i\n\n" +
            "BR-02# show route-map ISP-BACKUP-IN\n" +
            "route-map ISP-BACKUP-IN, permit, sequence 10\n" +
            "  Set clauses: local-preference 250   <-- (Higher than BR-01's local-preference 150!)\n\n" +
            "BR-02# show route-map ISP-BACKUP-OUT\n" +
            "route-map ISP-BACKUP-OUT, permit, sequence 10\n" +
            "  Match clauses: (NONE - missing prefix-list OWN-PI & missing as-path ^$ filter!)",
          analysis:
            "High-signal hit: Two severe route-policy defects on `BR-02`: (1) `ISP-BACKUP-IN` sets `local-preference 250` (beating `BR-01`'s `150`), pulling 100% of outbound traffic onto the 1G backup link; and (2) `ISP-BACKUP-OUT` has no match filter, leaking `ISP-Primary` (`AS 65100`) routes to `ISP-Backup` (`AS 65200`), turning AS 65010 into an unintended transit provider!"
        },
        {
          id: "bgp-probe-bestpath",
          label: "Verify BGP best-path selection across BR-01 & iBGP core",
          command: "BR-01# show ip bgp 8.8.8.0/24\nBR-01# show ip bgp summary",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "BR-01# show ip bgp 8.8.8.0/24\n" +
            "  65100 15169, (received & used: NO - not best)\n" +
            "    192.0.2.1 from 192.0.2.1, LocalPref 150, valid, external\n" +
            "  65200 15169, (best path via iBGP from BR-02!)\n" +
            "    10.255.0.2 from 10.255.0.2, LocalPref 250, valid, internal",
          analysis:
            "High-signal hit: Proves `BR-01`'s 10G eBGP session to `ISP-Primary` is 100% healthy, yet `BR-01` itself prefers `BR-02` via iBGP strictly because `LocalPref 250 > 150`."
        },
        {
          id: "bgp-probe-ospf-metric",
          label: "Increase OSPF cost on core-to-BR-02 transit link",
          command: "interface TenGigabitEthernet0/0/1\n ip ospf cost 5000",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "OSPF cost increased to 5000. show ip bgp 8.8.8.0/24 still selects BR-02 (LocalPref 250 > 150).",
          analysis:
            "Unhelpful probe (+8 min MTTR): BGP evaluates `Local-Preference` (Step 2) long before IGP metric to BGP next-hop (Step 8). Changing OSPF metrics cannot overcome `LocalPref 250`."
        },
        {
          id: "bgp-probe-qos-shape",
          label: "Apply aggressive QoS outbound policer on BR-02 1G WAN interface",
          command: "interface GigabitEthernet0/0/0\n service-policy output SHAPE-1G",
          signal: "low",
          mttrDeltaMin: 10,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Outbound policy attached. Packets still route exclusively via BR-02 and transit leak to AS 65200 continues.",
          analysis:
            "Unhelpful probe (+10 min MTTR): Shaping a saturated 1G link neither shifts traffic back to the 10G primary circuit nor stops AS 65010 from advertising ISP-Primary routes to ISP-Backup."
        }
      ],
      stage3Hypotheses: [
        {
          id: "bgp-hyp-1",
          label: "BR-02 `ISP-BACKUP-IN` sets `local-preference 250` (overriding BR-01's `150`), while an empty `ISP-BACKUP-OUT` filter leaks `AS 65100` prefixes to `AS 65200` causing unintended transit.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `show ip bgp neighbors advertised-routes` shows `65100` prefixes exported to `203.0.113.2`, and `show ip bgp 8.8.8.0/24` on BR-01 confirms `LocalPref 250` beats `150`."
        },
        {
          id: "bgp-hyp-2",
          label: "ISP-Primary physical 10G link on BR-01 flapped and withdrew all BGP prefixes.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `BR-01# show ip bgp 8.8.8.0/24` confirms the `65100` external path is valid and present with `LocalPref 150`."
        },
        {
          id: "bgp-hyp-3",
          label: "BGP Next-Hop-Self is missing on BR-01 iBGP peering.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `BR-01` explicitly shows next-hop reachability (`10.255.0.2`), and traffic flows actively over `BR-02`."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "bgp-act-safe",
            label: "Attach strict outbound `prefix-list OWN-PI-PREFIX` + `as-path access-list` (`^$`) to `ISP-BACKUP-OUT`, set `ISP-BACKUP-IN` `local-preference 80` (with optional outbound AS-Path prepending), and trigger `clear ip bgp 203.0.113.2 soft`.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: stops the transit route leak immediately via soft policy refresh (Route Refresh), shifts egress cleanly back to 10G BR-01 (`LocalPref 150 > 80`), and preserves 1G backup readiness."
          },
          {
            id: "bgp-act-hard-clear-all",
            label: "Run `clear ip bgp *` across both BR-01 and BR-02 before modifying route-maps.",
            isSafe: false,
            feedback:
              "Outage multiplier: tears down every healthy eBGP and iBGP session globally without fixing the broken policy, so routes re-converge straight back into the exact same leak."
          },
          {
            id: "bgp-act-remove-peer",
            label: "Delete the `neighbor 203.0.113.2` BGP configuration permanently.",
            isSafe: false,
            feedback:
              "Violates resilience constraint: eliminates dual-homed WAN failover when simple policy repair keeps backup operational."
          }
        ],
        preconditions: [
          "Save running configuration on `BR-02` (`copy running-config flash:pre-bgp-fix.cfg`).",
          "Confirm exact enterprise PI prefix (`198.51.100.0/24`) and verify `ISP-Primary` on `BR-01` is stable before shifting traffic.",
          "Enable `neighbor 203.0.113.2 soft-reconfiguration inbound` / verify Route Refresh capability (`show ip bgp neighbors 203.0.113.2`)."
        ],
        riskWarning:
          "Never run hard `clear ip bgp` without `soft` in production unless Route Refresh is unsupported; always deploy the corrected `prefix-list` and `as-path` filter BEFORE running `clear ip bgp 203.0.113.2 soft out/in`.",
        fixCommands:
          "! Cisco IOS-XE BR-02 BGP Route-Leak & Local-Pref Remediation:\n" +
          "ip prefix-list OWN-PI-PREFIX seq 10 permit 198.51.100.0/24\n" +
          "ip as-path access-list 10 permit ^$\n" +
          "!\n" +
          "route-map ISP-BACKUP-IN permit 10\n" +
          " set local-preference 80\n" +
          "!\n" +
          "route-map ISP-BACKUP-OUT permit 10\n" +
          " match ip address prefix-list OWN-PI-PREFIX\n" +
          " match as-path 10\n" +
          " set as-path prepend 65010 65010\n" +
          "!\n" +
          "end\n" +
          "clear ip bgp 203.0.113.2 soft",
        rollbackCommands:
          "! Deterministic rollback (or keep ISP-Backup shut until policy verified):\n" +
          "configure replace flash:pre-bgp-fix.cfg force\n" +
          "! Or if emergency isolation required while auditing:\n" +
          "router bgp 65010\n" +
          " neighbor 203.0.113.2 shutdown",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "BR-02# show ip bgp neighbors 203.0.113.2 advertised-routes\n" +
          "*> 198.51.100.0/24   0.0.0.0   0   32768 65010 65010 i  (Total prefixes: 1 — zero transit leak)\n\n" +
          "BR-01# show ip bgp 8.8.8.0/24\n" +
          "*> 65100 15169, LocalPref 150, valid, external (Best path via 10G ISP-Primary)\n" +
          "   65200 15169, LocalPref 80,  valid, internal (Backup via BR-02)",
        preventionSummary:
          "Enforce `maximum-prefix` limits and strict `^$` AS-Path + owned `prefix-list` export filters on all eBGP templates, deploy RPKI ROAs, and gate border router policy commits with Batfish/CI BGP policy simulation."
      }
    },
    {
      id: "ospf-area-mtu-stub-adj",
      title: "Multi-Area OSPF ExStart MTU & Stub Flag Adjacency Stuck State",
      severity: "P2 - High",
      vendorDomain: "Cisco IOS-XE / Multi-Area OSPF",
      stage1: {
        ticketSummary:
          "During a branch and DMZ onboarding window on core ABR CORE-SW-01, two new OSPF peerings failed to converge: Branch router RTR-BRANCH-02 (Area 20) stalls continuously without installing routes, while DMZ firewall FW-DMZ-03 (Area 30) shows zero neighbor progression despite Layer 3 ping working cleanly.",
        reportedTopology:
          "CORE-SW-01 (ABR: Area 0 Backbone, Area 20 on Ten1/0/5 -> RTR-BRANCH-02 10.200.1.2/30; Area 30 Stub on Ten1/0/6 -> FW-DMZ-03 10.200.2.2/30).",
        initialConstraints:
          "Do not alter Area 0 backbone jumbo MTU settings. Maintain Area 30 Stub isolation so external Type-5 LSAs are never flooded into the DMZ firewall."
      },
      stage2Probes: [
        {
          id: "ospf-probe-adj-debug",
          label: "Inspect OSPF neighbor states and debug adjacency / hello errors on CORE-SW-01",
          command:
            "show ip ospf neighbor\ndebug ip ospf adj\ndebug ip ospf hello",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "CORE-SW-01# show ip ospf neighbor\n" +
            "Neighbor ID     Pri   State           Dead Time   Address         Interface\n" +
            "10.255.20.2       0   EXSTART/  -     00:00:34    10.200.1.2      TenGigabitEthernet1/0/5\n" +
            "! (10.200.2.2 FW-DMZ-03 does NOT appear in neighbor table)\n\n" +
            "# Debug output:\n" +
            "%OSPF-5-ADJCHG: Nbr 10.255.20.2 on Ten1/0/5: DBD MTU mismatch — Rcvd MTU 1500, Local MTU 9216 (stuck in EXSTART)\n" +
            "%OSPF-4-ERRRCV: Received invalid packet from 10.200.2.2 (Ten1/0/6): Mismatched hello options (E-bit=1 received, local Area 30 Stub E-bit=0)",
          analysis:
            "High-signal hit: Pinpoints both distinct OSPF stalls immediately: `RTR-BRANCH-02` hangs in `EXSTART` due to an OSPF DBD MTU mismatch (`9216` vs `1500`), while `FW-DMZ-03` is silently ignored during Hello processing due to an `E-bit` Stub flag mismatch (`Area 30 Stub` on ABR vs Normal Area on FW-DMZ-03)."
        },
        {
          id: "ospf-probe-intf-area",
          label: "Compare interface IP MTUs and OSPF area definitions across both links",
          command:
            "show ip ospf interface TenGigabitEthernet1/0/5\nshow ip ospf interface TenGigabitEthernet1/0/6\nshow running-config | section router ospf",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Ten1/0/5 -> Area 20 (Normal), IP MTU 9216 (RTR-BRANCH-02 Gig0/0/1 is IP MTU 1500)\n" +
            "Ten1/0/6 -> Area 30 (Stub), IP MTU 1500 (FW-DMZ-03 configured 'area 0.0.0.30' normal without 'stub' keyword)",
          analysis:
            "High-signal hit: Confirms `Ten1/0/5` has mismatched `9216` vs `1500` IP MTU, and `FW-DMZ-03` omitted `area 30 stub` (`stub` flag mismatch)."
        },
        {
          id: "ospf-probe-rid-reset",
          label: "Change OSPF Router-ID on RTR-BRANCH-02 and clear OSPF process",
          command: "router ospf 1\n router-id 10.255.99.2\nclear ip ospf process",
          signal: "low",
          mttrDeltaMin: 7,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "OSPF process restarted. Adjacency still enters EXSTART and resets due to DBD MTU 9216 vs 1500.",
          analysis:
            "Unhelpful probe (+7 min MTTR): Router IDs (`10.255.20.2` vs `10.255.0.1`) were already distinct; restarting OSPF processes disrupts active peers without aligning MTU or Stub flags."
        },
        {
          id: "ospf-probe-timers",
          label: "Modify OSPF Hello and Dead timers on Ten1/0/6",
          command: "interface TenGigabitEthernet1/0/6\n ip ospf hello-interval 10\n ip ospf dead-interval 40",
          signal: "low",
          mttrDeltaMin: 6,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Hello/Dead timers were already 10/40 on both sides. Hello E-bit mismatch persists.",
          analysis:
            "Unhelpful probe (+6 min MTTR): Even with matching Hello/Dead intervals, RFC 2328 strictly requires matching Area ID, Authentication, Subnet Mask, and Option bits (`E-bit` Stub / `N-bit` NSSA) before advancing to `INIT`."
        }
      ],
      stage3Hypotheses: [
        {
          id: "ospf-hyp-1",
          label: "Ten1/0/5 hangs in `EXSTART` because CORE-SW-01 IP MTU 9216 mismatches RTR-BRANCH-02 MTU 1500, while Ten1/0/6 drops FW-DMZ-03 Hellos due to an Area 30 Stub (`E-bit`) configuration mismatch.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `debug ip ospf adj/hello` directly reports `DBD MTU mismatch (1500 vs 9216)` and `Mismatched hello options (E-bit=1 vs Stub E-bit=0)`."
        },
        {
          id: "ospf-hyp-2",
          label: "Access-list on Ten1/0/6 blocks IP Protocol 89 (OSPF) multicast 224.0.0.5.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: CORE-SW-01 explicitly logged receiving the OSPF Hello packet from `10.200.2.2` before rejecting its `E-bit` option field."
        },
        {
          id: "ospf-hyp-3",
          label: "OSPF network-type mismatch (`broadcast` vs `point-to-point`) prevented DR/BDR election on Ten1/0/5.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `Ten1/0/5` already progressed past `2WAY` into `EXSTART`, where DBD `Interface MTU` checks take place."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "ospf-act-safe",
            label: "Align `ip mtu 1500` on `CORE-SW-01 Ten1/0/5` (or upgrade end-to-end Branch WAN L3 path to matching MTU) AND configure `area 30 stub` on `FW-DMZ-03` so the Hello `E-bit` matches `CORE-SW-01`.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: resolves both physical/L3 MTU consistency (preventing masked jumbo-packet blackholes) and Stub isolation compliance on Area 30."
          },
          {
            id: "ospf-act-mtuignore-nostub",
            label: "Apply `ip ospf mtu-ignore` on `Ten1/0/5` and remove `area 30 stub` from `CORE-SW-01`.",
            isSafe: false,
            feedback:
              "Violates constraint & masks L3 risk: removing `stub` leaks external Type-5 LSAs into the DMZ firewall, and `mtu-ignore` hides mismatched dataplane MTUs that later break large LSA updates or app traffic."
          },
          {
            id: "ospf-act-all-area0",
            label: "Move both `Ten1/0/5` and `Ten1/0/6` into Area 0.",
            isSafe: false,
            feedback:
              "Breaks architecture & constraint: eliminates multi-area summarization/stub isolation and still fails in `EXSTART` on `Ten1/0/5` due to the 9216 vs 1500 MTU mismatch."
          }
        ],
        preconditions: [
          "Save running configurations on `CORE-SW-01`, `RTR-BRANCH-02`, and `FW-DMZ-03`.",
          "Verify whether `Ten1/0/5` (`RTR-BRANCH-02`) requires 1500B standard MTU across the branch WAN circuit before adjusting `ip mtu`.",
          "Confirm whether `Area 30` is standard `stub` or `stub no-summary` (Totally Stubby) on `CORE-SW-01` (`FW-DMZ-03` only needs `area 30 stub` without `no-summary`)."
        ],
        riskWarning:
          "Always disable `debug ip ospf adj` and `debug ip ospf hello` (`undebug all`) immediately after verifying convergence; leaving OSPF packet debugs active in production consumes switch CPU.",
        fixCommands:
          "! On CORE-SW-01 (align Branch link L3 MTU without touching Area 0 uplinks):\n" +
          "interface TenGigabitEthernet1/0/5\n" +
          " ip mtu 1500\n" +
          "!\n" +
          "! On FW-DMZ-03 (PAN-OS / IOS-XE / FortiGate OSPF Area 30 Stub alignment):\n" +
          "# IOS-XE syntax example:\n" +
          "router ospf 1\n" +
          " area 30 stub\n" +
          "# PAN-OS syntax example:\n" +
          "set network virtual-router VR-DMZ protocol ospf area 0.0.0.30 type stub",
        rollbackCommands:
          "! Revert Ten1/0/5 IP MTU & FW-DMZ-03 Area 30 setting if unexpected routing impact:\n" +
          "interface TenGigabitEthernet1/0/5\n" +
          " no ip mtu\n" +
          "# Remove stub on FW-DMZ-03 if required during re-design",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "CORE-SW-01# show ip ospf neighbor\n" +
          "Neighbor ID     Pri   State           Dead Time   Address         Interface\n" +
          "10.255.20.2       1   FULL/DR         00:00:38    10.200.1.2      TenGigabitEthernet1/0/5\n" +
          "10.255.30.3       1   FULL/BDR        00:00:36    10.200.2.2      TenGigabitEthernet1/0/6\n" +
          "CORE-SW-01# show ip ospf database external  # (Area 30 contains 0 Type-5 external LSAs)",
        preventionSummary:
          "Enforce matching L3 MTU standards per link role (`1500` WAN vs `9000/9216` DC) in interface provisioning templates, validate OSPF area flags (`Stub`/`NSSA`) in pre-deployment change checklists, and avoid `mtu-ignore` except as documented temporary triage."
      }
    },
    {
      id: "azure-expressroute-asym-udr",
      title: "Azure ExpressRoute FastPath vs Forced-Tunnel 0.0.0.0/0 NVA Asymmetric Drop",
      severity: "P1 - Critical",
      vendorDomain: "Microsoft Azure ExpressRoute & Hub NVA",
      stage1: {
        ticketSummary:
          "After onboarding a new SAP Spoke VNet (`10.82.10.0/24`) onto an ExpressRoute UltraPerformance Gateway (`ErGW-Ultra`, FastPath enabled) behind a Hub Azure Firewall NVA (`10.80.1.4`), SAP-to-Spoke traffic works cleanly, but 100% of SAP-to-On-Premises ERP (`10.10.5.20:3200`) flows time out after TCP SYN.",
        reportedTopology:
          "On-Premises ERP (10.10.0.0/16) <-> ExpressRoute Circuit <-> Hub GatewaySubnet (`ErGW-Ultra` + FastPath) -> Hub NVA (`10.80.1.4`) <-> VNet Peering <-> Spoke-SAP (`10.82.10.0/24`).",
        initialConstraints:
          "All hybrid traffic between Azure Spokes and On-Premises MUST be statefully inspected by the Hub NVA (`10.80.1.4`). Bypassing firewall inspection is prohibited."
      },
      stage2Probes: [
        {
          id: "az-probe-effective-routes",
          label: "Inspect Effective Route Table on SAP VM NIC & GatewaySubnet UDRs",
          command:
            "az network nic show-effective-route-table -g rg-sap -n sap-app01-nic\naz network vnet subnet show -g rg-hub -n GatewaySubnet --vnet-name hub-vnet --query routeTable",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "--- Effective Routes on sap-app01-nic (10.82.10.15) ---\n" +
            "Source                 Prefix           NextHopType             NextHopIP\n" +
            "User (rt-spoke-sap)    0.0.0.0/0        VirtualAppliance        10.80.1.4\n" +
            "VirtualNetworkGateway  10.10.0.0/16     VirtualNetworkGateway   <ErGW>   <-- BGP /16 BEATS UDR /0 via LPM!\n" +
            "VirtualNetworkGateway  BGP Route Propagation: ENABLED on rt-spoke-sap!\n\n" +
            "--- GatewaySubnet Route Table (rt-gw-subnet) ---\n" +
            "User                   10.82.0.0/16     VirtualAppliance        10.80.1.4\n" +
            "# Note: ErGW-Ultra also has ExpressRoute FastPath enabled on connection!",
          analysis:
            "High-signal hit: Because `BGP Route Propagation` is enabled on `rt-spoke-sap`, ExpressRoute's `/16` BGP prefix (`10.10.0.0/16`) beats the spoke's `0.0.0.0/0 -> NVA` UDR via Longest Prefix Match! SAP outbound `SYN` skips the NVA straight onto `ErGW`, while return `SYN-ACK` hits `GatewaySubnet` UDR and enters NVA `10.80.1.4` out-of-state (and FastPath itself bypasses GatewaySubnet UDRs on certain topologies!)."
        },
        {
          id: "az-probe-nva-flow",
          label: "Inspect Hub NVA firewall logs & Azure Network Watcher Next-Hop",
          command:
            "az network watcher test-ip-flow --direction Outbound -g rg-sap --vm sap-app01 --local 10.82.10.15:52100 --remote 10.10.5.20:3200\n# Hub NVA Firewall Logs filtered for 10.10.5.20:",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "[Hub NVA 10.80.1.4 Log]:\n" +
            "0 SYN entries seen for 10.82.10.15 -> 10.10.5.20:3200\n" +
            "14:22:01 DROP (Out-of-state / Asymmetric TCP SYN-ACK): 10.10.5.20:3200 -> 10.82.10.15:52100 received from GatewaySubnet!",
          analysis:
            "High-signal hit: Confirms NVA never saw the forward `SYN` (because `/16` BGP propagation routed it straight to `ErGW`), and dropped the return `SYN-ACK` arriving via `GatewaySubnet` UDR."
        },
        {
          id: "az-probe-nsg-check",
          label: "Verify Spoke NSG rules on Spoke-SAP-Subnet",
          command: "az network nsg show -g rg-sap -n nsg-sap-subnet",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "NSG permits outbound 10.82.10.0/24 -> 10.10.0.0/16 TCP/3200 and inbound 10.10.0.0/16 -> 10.82.10.0/24.",
          analysis:
            "Unhelpful probe (+8 min MTTR): NSGs already allow the session; the packet never failed an NSG check—it bypassed the Hub NVA outbound and was dropped out-of-state by the NVA on return."
        },
        {
          id: "az-probe-reset-er-bgp",
          label: "Reset ExpressRoute BGP private peering connection",
          command: "az network express-route update -g rg-hub -n er-circuit-01",
          signal: "low",
          mttrDeltaMin: 13,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "ExpressRoute peering bounced; all hybrid traffic across other spokes interrupted for 90s.\n" +
            "Once BGP reconverged, 10.10.0.0/16 still overrides 0.0.0.0/0 on sap-app01-nic.",
          analysis:
            "Unhelpful probe (+13 min MTTR): Re-establishing ExpressRoute BGP restores the exact same `/16` route propagation into `rt-spoke-sap` while impacting healthy spokes."
        }
      ],
      stage3Hypotheses: [
        {
          id: "az-hyp-1",
          label: "Enabled BGP Route Propagation on `rt-spoke-sap` lets ExpressRoute `/16` routes beat `0.0.0.0/0 -> NVA` via LPM (bypassing NVA outbound), while `GatewaySubnet` UDR forces return traffic into NVA out-of-state (compounded by FastPath UDR limits).",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `Effective Routes` shows `10.10.0.0/16 -> VirtualNetworkGateway` beating `0.0.0.0/0 -> 10.80.1.4`, and NVA logs show zero `SYN` but dropped `SYN-ACK` from `GatewaySubnet`."
        },
        {
          id: "az-hyp-2",
          label: "On-premises firewall dropped `10.82.10.0/24` before traffic could leave ExpressRoute.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `10.10.5.20:3200` sent `SYN-ACK` all the way back through ExpressRoute into `GatewaySubnet` and the Hub NVA."
        },
        {
          id: "az-hyp-3",
          label: "Hub-to-Spoke VNet peering lacks `UseRemoteGateways` enabled.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `sap-app01-nic` explicitly shows `VirtualNetworkGateway` BGP routes propagated via VNet peering."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "az-act-safe",
            label: "Disable BGP Route Propagation (`--disable-bgp-route-propagation true`) on `rt-spoke-sap` (plus explicit `10.10.0.0/16 -> VirtualAppliance 10.80.1.4` UDR if needed), keep `10.82.0.0/16 -> 10.80.1.4` on `GatewaySubnet`, and disable FastPath on the inspected ER connection (or use Azure vWAN Secured Hub Routing Intent).",
            isSafe: true,
            feedback:
              "Correct deterministic fix: forces both forward and return hybrid packets symmetrically through the Hub NVA `10.80.1.4` while honoring ExpressRoute FastPath inspection boundaries."
          },
          {
            id: "az-act-remove-gw-udr",
            label: "Delete the `10.82.0.0/16 -> 10.80.1.4` UDR from `GatewaySubnet`.",
            isSafe: false,
            feedback:
              "Violates mandatory security constraint: removes Hub NVA firewall inspection on all hybrid traffic between ExpressRoute and `Spoke-SAP`."
          },
          {
            id: "az-act-snat-nva",
            label: "Enable Source NAT on Hub NVA for hybrid traffic without fixing `rt-spoke-sap` BGP propagation.",
            isSafe: false,
            feedback:
              "Ineffective: forward `SYN` from `sap-app01` still bypasses the NVA completely via `/16` BGP propagation, so the NVA still never creates session state."
          }
        ],
        preconditions: [
          "Export current Route Table JSON for both `rt-spoke-sap` and `rt-gw-subnet` (`az network route-table show`).",
          "Confirm Hub NVA (`10.80.1.4`) firewall policy permits `10.82.10.0/24 <-> 10.10.0.0/16` TCP/3200.",
          "Check Terraform state so manual CLI triage updates are codified cleanly without drift."
        ],
        riskWarning:
          "Disabling BGP Route Propagation on a shared Spoke Route Table removes ALL learned BGP routes (`VirtualNetworkGateway`) on associated subnets simultaneously; verify `0.0.0.0/0` or explicit on-prem prefixes (`10.10.0.0/16`) point to `10.80.1.4` BEFORE toggling `disable-bgp-route-propagation true`.",
        fixCommands:
          "# Azure CLI / Terraform equivalent (verify rt-spoke-sap already carries 0.0.0.0/0 -> 10.80.1.4):\n" +
          "az network route-table route create -g rg-sap --route-table-name rt-spoke-sap \\\n" +
          "  -n to-onprem-via-nva --address-prefix 10.10.0.0/16 \\\n" +
          "  --next-hop-type VirtualAppliance --next-hop-ip-address 10.80.1.4\n\n" +
          "az network route-table update -g rg-sap -n rt-spoke-sap --disable-bgp-route-propagation true\n\n" +
          "# Disable FastPath on the ER connection where Hub NVA UDR inspection is mandatory:\n" +
          "az network vpn-connection update -g rg-hub -n conn-er-hub --express-route-gateway-bypass false",
        rollbackCommands:
          "# Deterministic rollback:\n" +
          "az network route-table update -g rg-sap -n rt-spoke-sap --disable-bgp-route-propagation false\n" +
          "az network route-table route delete -g rg-sap --route-table-name rt-spoke-sap -n to-onprem-via-nva",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> az network nic show-effective-route-table -g rg-sap -n sap-app01-nic\n" +
          "User  10.10.0.0/16   VirtualAppliance  10.80.1.4  (BGP /16 overridden/suppressed)\n" +
          "User  0.0.0.0/0      VirtualAppliance  10.80.1.4\n" +
          "[Hub NVA 10.80.1.4 Log]: SYN + SYN-ACK + DATA 10.82.10.15 <-> 10.10.5.20:3200 ACTION=ALLOW (Symmetric)",
        preventionSummary:
          "Enforce `disable_bgp_route_propagation = true` in Terraform/Bicep Spoke Route Table modules via Azure Policy, test `show-effective-route-table` in CI acceptance gates, and evaluate Azure Virtual WAN Routing Intent for multi-hub deployments."
      }
    },
    {
      id: "enterprise-split-dns-forwarder",
      title: "Active Directory / Infoblox Split-DNS Conditional Forwarder & DNSSEC Loop",
      severity: "P2 - High",
      vendorDomain: "Infoblox NIOS 9.0 & Active Directory DNS",
      stage1: {
        ticketSummary:
          "Following a DNS hardening rollout enabling DNSSEC validation on corporate Infoblox NIOS recursive resolvers (10.1.10.53), internal employees receive `SERVFAIL` reaching partner portal `portal.partner-logistics.example`, AND internal apps resolving `erp.corp.example.test` randomly receive the external DMZ VIP (203.0.113.80) instead of internal IP 10.20.80.15.",
        reportedTopology:
          "Campus Endpoints -> Infoblox NIOS Internal View (10.1.10.53, DNSSEC Validation ON) -> Conditional Forwarders: `corp.example.test` -> AD DCs (10.1.10.10, 10.1.10.11, fallback 8.8.8.8); `partner-logistics.example` -> Private Partner VPN DNS (172.30.5.53).",
        initialConstraints:
          "Do not disable DNSSEC validation globally for public Internet recursion. Do not publish RFC 1918 internal records (`10.20.80.15`) onto public authoritative DNS."
      },
      stage2Probes: [
        {
          id: "dns-probe-dnssec-cd",
          label: "Query partner FQDN with +dnssec vs +cd (Checking Disabled) on Infoblox",
          command:
            "dig @10.1.10.53 portal.partner-logistics.example +dnssec\ndig @10.1.10.53 portal.partner-logistics.example +cd\ndig @172.30.5.53 portal.partner-logistics.example +dnssec",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> dig @10.1.10.53 portal.partner-logistics.example +dnssec\n" +
            ";; status: SERVFAIL, EDE: 9 (DNSKEY Missing) / 6 (DNSSEC Bogus)\n\n" +
            "> dig @10.1.10.53 portal.partner-logistics.example +cd\n" +
            ";; status: NOERROR  |  portal.partner-logistics.example. 300 IN A 172.30.50.25 (unsigned!)\n" +
            "# Note: Public parent zone .example publishes a DS record for partner-logistics.example,\n" +
            "# but the partner's private split-horizon DNS 172.30.5.53 serves unsigned internal records!",
          analysis:
            "High-signal hit: `+cd` succeeds instantly (`172.30.50.25`) while validation returns `SERVFAIL` (`EDE 9/6`)! Because `partner-logistics.example` has a public `DS` delegation record yet serves unsigned internal answers over the private forwarder `172.30.5.53`, Infoblox rejects the unsigned internal split-DNS reply as DNSSEC-bogus."
        },
        {
          id: "dns-probe-corp-leak",
          label: "Inspect Infoblox forwarder fallback order & query logs for erp.corp.example.test",
          command:
            "dig @10.1.10.53 erp.corp.example.test +trace\n# Infoblox NIOS CLI / Grid Logs (syslog named):\nshow forwarders zone corp.example.test",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Zone Forwarder 'corp.example.test' (Internal View):\n" +
            "  Forwarders: [10.1.10.10, 10.1.10.11, 8.8.8.8]  Forward-Only: NO (Fallback to recursion allowed!)\n\n" +
            "# Named syslog excerpt:\n" +
            "13:04:11 query[A] erp.corp.example.test -> forwarder 10.1.10.10 timeout (patching) -> fell back to 8.8.8.8!\n" +
            "13:04:11 reply erp.corp.example.test is 203.0.113.80 (Public DMZ VIP cached for 300s!)",
          analysis:
            "High-signal hit: Including public resolver `8.8.8.8` (and allowing recursive fallback) inside the `corp.example.test` internal forwarder list leaked internal lookups to public DNS whenever an AD DC timed out—poisoning the Infoblox internal cache with the public DMZ VIP `203.0.113.80`."
        },
        {
          id: "dns-probe-flush-clients",
          label: "Flush Windows endpoint DNS caches via script across campus",
          command: "ipconfig /flushdns",
          signal: "low",
          mttrDeltaMin: 7,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Client DNS cache flushed. Queries immediately hit Infoblox 10.1.10.53 and still receive SERVFAIL / cached 203.0.113.80.",
          analysis:
            "Unhelpful probe (+7 min MTTR): The root fault sits inside Infoblox NIOS's DNSSEC validation of the private partner forwarder and the corrupted recursive fallback cache—not endpoint stub caches."
        },
        {
          id: "dns-probe-disable-edns",
          label: "Disable EDNS0 / UDP payload size > 512B on campus firewall",
          command: "set deviceconfig setting dns edns0 disable",
          signal: "low",
          mttrDeltaMin: 10,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "EDNS0 truncated DNSSEC signatures across external zones, causing additional SERVFAIL errors on valid public domains.",
          analysis:
            "Unhelpful probe (+10 min MTTR): DNSSEC requires EDNS0 (`UDP 1232B` + TCP/53 fallback). Stripping EDNS0 breaks healthy public DNSSEC domains without fixing either split-view issue."
        }
      ],
      stage3Hypotheses: [
        {
          id: "dns-hyp-1",
          label: "Infoblox DNSSEC validation flags unsigned private split-horizon responses from `partner-logistics.example` as bogus (`SERVFAIL`), while `8.8.8.8` / recursive fallback in the `corp.example.test` forwarder leaks internal queries to public DNS.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `+cd` resolves `172.30.50.25` proving DNSSEC validation failed on the unsigned internal partner zone, and syslog confirms `8.8.8.8` fallback returned `203.0.113.80`."
        },
        {
          id: "dns-hyp-2",
          label: "IPsec VPN to Partner DNS `172.30.5.53` is completely down.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `dig @10.1.10.53 ... +cd` and `dig @172.30.5.53` both returned `172.30.50.25` cleanly over the tunnel."
        },
        {
          id: "dns-hyp-3",
          label: "Active Directory `corp.example.test` zone serial number rolled backward, deleting internal A-records.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `10.1.10.10`/`10.1.10.11` still hold `10.20.80.15`; `203.0.113.80` entered cache strictly via `8.8.8.8` fallback."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "dns-act-safe",
            label: "Remove `8.8.8.8` and enable `Forward-Only` (`forward only;`) for `corp.example.test` pointing strictly to internal AD DCs (or secondary authoritative zone on Infoblox), AND add a scoped DNSSEC Negative Trust Anchor (NTA) for `partner-logistics.example` (until partner signs its internal view).",
            isSafe: true,
            feedback:
              "Correct deterministic fix: keeps global Internet DNSSEC validation enabled while exempting the known unsigned private split-DNS partner domain and completely eliminating public DNS split-view leaks."
          },
          {
            id: "dns-act-disable-dnssec",
            label: "Disable DNSSEC validation globally across the entire Infoblox Grid (`dnssec-validation no`).",
            isSafe: false,
            feedback:
              "Violates security constraint: removes cryptographic DNSSEC protection for all external Internet recursion."
          },
          {
            id: "dns-act-hosts-gpo",
            label: "Push static `/etc/hosts` and Windows `hosts` file overrides via GPO for both domains.",
            isSafe: false,
            feedback:
              "Unscalable operational anti-pattern: bypasses DNS TTLs, fails for non-domain mobile/Linux clients, and breaks cleanly during DR VIP changes."
          }
        ],
        preconditions: [
          "Export Infoblox Grid backup (`Grid > Grid Manager > Backup`) before modifying DNS Views and Trust Anchors.",
          "Verify both AD DCs (`10.1.10.10`, `10.1.10.11` + regional backup DC) are reachable on UDP/TCP 53 from Infoblox.",
          "Confirm with partner security team that `172.30.5.53` intentionally serves unsigned split-DNS over the private VPN."
        ],
        riskWarning:
          "Switching a conditional forwarder to `Forward-Only` removes external fallback completely; ensure at least two redundant internal AD DC IPs (across failure domains) are configured and monitored before removing `8.8.8.8`.",
        fixCommands:
          "# Infoblox NIOS Grid GUI Path:\n" +
          "# 1. Data Management > DNS > Zones > Forward Mapping Zones > corp.example.test > Edit > Forwarders:\n" +
          "#    Remove 8.8.8.8; retain only [10.1.10.10, 10.1.10.11, 10.2.10.10]; check 'Use forwarders only'\n" +
          "# 2. Grid > Grid Properties > DNSSEC > Negative Trust Anchors:\n" +
          "#    Add NTA: partner-logistics.example (Comment: Split-DNS private VPN unsigned zone)\n" +
          "# 3. Flush poisoned cache entry on Infoblox NIOS:\n" +
          "#    Data Management > DNS > Members > Clear DNS Cache (or CLI: set dns cache flush domain corp.example.test)\n\n" +
          "# Equivalent BIND/Infoblox named.conf logic:\n" +
          "zone \"corp.example.test\" { type forward; forward only; forwarders { 10.1.10.10; 10.1.10.11; }; };\n" +
          "dnssec-must-be-secure \"partner-logistics.example\" no;",
        rollbackCommands:
          "# Deterministic rollback via Infoblox Grid GUI / CLI:\n" +
          "# Remove NTA for partner-logistics.example and restore prior forwarder configuration from Grid Backup.",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> dig @10.1.10.53 portal.partner-logistics.example +dnssec\n" +
          ";; status: NOERROR  |  ANSWER: 172.30.50.25 (NTA honored)\n\n" +
          "> dig @10.1.10.53 erp.corp.example.test\n" +
          ";; status: NOERROR  |  ANSWER: 10.20.80.15 (Zero public VIP leakage)",
        preventionSummary:
          "Never mix public recursive resolvers inside internal conditional forwarder lists (`forward only` mandatory), audit DNSSEC Negative Trust Anchors every time a split-horizon partner domain is onboarded, and deploy synthetic DNS Canary queries checking internal vs DMZ VIP answers."
      }
    },
    {
      id: "f5-ltm-snat-exhaustion-health",
      title: "F5 BIG-IP LTM SNAT Automap Port Exhaustion & Half-Open HTTP Monitor Flapping",
      severity: "P1 - Critical",
      vendorDomain: "F5 BIG-IP LTM 17.1",
      stage1: {
        ticketSummary:
          "During a peak 70,000-connection checkout event on Virtual Server vs_checkout_443 (203.0.113.99:443), users receive intermittent TCP resets and HTTP 503 errors. Additionally, all four healthy backend pool members (10.60.20.11-14:8443) flap Down/Up every 45 seconds in LTM.",
        reportedTopology:
          "Internet Clients -> F5 BIG-IP Active/Standby Pair (`vs_checkout_443` using SNAT Automap, Self-IP `10.60.20.2` on VLAN-Backend) -> Pool `pool_checkout_8443` (`10.60.20.11-14:8443`, Default GW: Core Switch `10.60.20.1`).",
        initialConstraints:
          "Do not remove F5 TLS termination or expose 10.60.20.11-14 directly. Backend default gateways cannot be moved onto F5 Self-IPs during the active sale."
      },
      stage2Probes: [
        {
          id: "f5-probe-snat-ltm-log",
          label: "Inspect /var/log/ltm & SNAT translation port usage on BIG-IP",
          command:
            "tmsh show ltm snat-translation\ntail -n 40 /var/log/ltm\ntmsh show ltm virtual vs_checkout_443",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> tail -n 40 /var/log/ltm\n" +
            "err tmm0[12401]: 01010201:3: Inet port exhaustion on 10.60.20.2 to 10.60.20.11:8443 (proto 6)\n" +
            "notice mcpd[7120]: 01070638:5: Pool /Common/pool_checkout_8443 member 10.60.20.12:8443 monitor status down.\n\n" +
            "> tmsh show ltm snat-translation 10.60.20.2\n" +
            "Current Connections: 63,480  | Egress Self-IP: 10.60.20.2 (SNAT Automap = 1 IP!)",
          analysis:
            "High-signal hit: `SNAT Automap` translates all 70k sessions onto ONE Self-IP (`10.60.20.2`), hitting the ~64k TCP ephemeral port limit per backend IP:port tuple (`01010201:3: Inet port exhaustion`)! Every time a pool member flaps, the remaining 3 nodes immediately overflow."
        },
        {
          id: "f5-probe-monitor-tcpdump",
          label: "Examine HTTP health monitor send string, timers & backend capture",
          command:
            "tmsh list ltm monitor http mon_checkout_deep\ntcpdump -ni VLAN-Backend 'host 10.60.20.12 and port 8443' -c 20",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> tmsh list ltm monitor http mon_checkout_deep\n" +
            "ltm monitor http mon_checkout_deep {\n" +
            "  interval 5\n" +
            "  timeout 16\n" +
            "  send \"GET /checkout/db-health\\r\\n\"   <-- (HTTP/1.0 no Host/Connection:close; hits slow heavy DB query!)\n" +
            "  recv \"OK\"\n" +
            "}\n" +
            "# tcpdump capture:\n" +
            "10.60.20.2 -> 10.60.20.12:8443: GET /checkout/db-health (DB latency = 6.2s under load; monitor sends RST at 16s and marks node DOWN!)",
          analysis:
            "High-signal hit: Aggressive `5s/16s` monitor hits an expensive DB health route without `Connection: close` / HTTP/1.1 Host headers, timing out under load and flapping healthy nodes—which further accelerates SNAT port exhaustion on surviving members."
        },
        {
          id: "f5-probe-failover-standby",
          label: "Fail over BIG-IP Active unit to Standby peer",
          command: "tmsh run sys failover standby",
          signal: "low",
          mttrDeltaMin: 10,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "Failover completed. Standby peer took over 10.60.20.2 floating Self-IP.\n" +
            "01010201:3 Inet port exhaustion and 5/16 monitor flaps immediately resume on the new Active unit.",
          analysis:
            "Unhelpful probe (+10 min MTTR): Floating Self-IP `10.60.20.2` moves identically to the peer unit, preserving the exact same single-IP SNAT Automap ceiling and aggressive monitor."
        },
        {
          id: "f5-probe-clientssl",
          label: "Disable TLS 1.3 on vs_checkout_443 clientssl profile",
          command: "tmsh modify ltm profile client-ssl prof_checkout options { no-tlsv1.3 }",
          signal: "low",
          mttrDeltaMin: 8,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "TLS 1.3 disabled. Backend SNAT port exhaustion and monitor timeouts remain unchanged.",
          analysis:
            "Unhelpful probe (+8 min MTTR): Client-side TLS cipher negotiation does not alter server-side SNAT translation IP count or backend `/checkout/db-health` response time."
        }
      ],
      stage3Hypotheses: [
        {
          id: "f5-hyp-1",
          label: "Single-IP `SNAT Automap` (10.60.20.2) exhausted ~64k ephemeral ports per backend tuple, while the aggressive `5s/16s` heavy `/checkout/db-health` monitor flaps busy pool members.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `/var/log/ltm` explicitly logs `Inet port exhaustion on 10.60.20.2` (`63,480` connections) and `tcpdump` confirms `mon_checkout_deep` timing out against slow DB queries."
        },
        {
          id: "f5-hyp-2",
          label: "Hardware SYN-flood protection triggered on external VLAN-Untrust dropping new customers.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: traffic reached LTM TMM and attempted backend SNAT allocation (`01010201:3`) where ephemeral ports exhausted."
        },
        {
          id: "f5-hyp-3",
          label: "Duplicate Floating Self-IP ARP conflict on VLAN-Backend.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `mon_checkout_deep` explicitly exchanges HTTP probes with `10.60.20.12:8443` and hits application DB latency, not L2 ARP loss."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "f5-act-safe",
            label: "Replace `SNAT Automap` on `vs_checkout_443` with a 6-address **SNAT Pool** (scaling ephemeral ports 6x across backend tuples) AND update monitor to lightweight `/healthz` with `HTTP/1.1`, `Connection: Close`, `interval 10 / timeout 31` (`3x+1`), and `slow-ramp-time`.",
            isSafe: true,
            feedback:
              "Correct deterministic fix: expands per-backend SNAT capacity to ~380,000+ ports while preserving backend default gateway `.1`, and stops monitor flapping under heavy load."
          },
          {
            id: "f5-act-snat-none",
            label: "Set `source-address-translation { type none }` on `vs_checkout_443` immediately.",
            isSafe: false,
            feedback:
              "Breaks return routing & violates constraint: backend servers route via Core Switch `10.60.20.1`, causing 100% asymmetric drops."
          },
          {
            id: "f5-act-icmp-only",
            label: "Replace HTTP monitor with `gateway_icmp` ping-only monitor and keep `SNAT Automap`.",
            isSafe: false,
            feedback:
              "Incomplete & dangerous: ping stays Up even when Tomcat crashes, and leaves single-IP `SNAT Automap` port exhaustion unresolved."
          }
        ],
        preconditions: [
          "Save BIG-IP UCS backup (`tmsh save sys ucs /var/local/ucs/pre-snat-fix.ucs`).",
          "Reserve 6 free contiguous/dedicated IPs in VLAN-Backend (`10.60.20.21-10.60.20.26`) confirmed unused via ARP/IPAM.",
          "Confirm backend firewall/app allowlists permit `10.60.20.21-26` (or `10.60.20.0/24`)."
        ],
        riskWarning:
          "Changing `source-address-translation` from `automap` to a `snatpool` applies to NEW connections immediately without dropping existing established `10.60.20.2` flows; ensure backend `X-Forwarded-For` HTTP profile insertion remains enabled for client IP logging.",
        fixCommands:
          "# F5 BIG-IP TMSH Remediation (GUI: Local Traffic > Address Translation > SNAT Pool List & Monitors):\n" +
          "tmsh create ltm snatpool snat_pool_checkout members add { 10.60.20.21 10.60.20.22 10.60.20.23 10.60.20.24 10.60.20.25 10.60.20.26 }\n" +
          "tmsh modify ltm virtual vs_checkout_443 source-address-translation { type snat pool snat_pool_checkout }\n\n" +
          "tmsh create ltm monitor https mon_checkout_light interval 10 timeout 31 \\\n" +
          "  send \"GET /healthz HTTP/1.1\\r\\nHost: checkout.corp.local\\r\\nConnection: Close\\r\\n\\r\\n\" recv \"200 OK\"\n" +
          "tmsh modify ltm pool pool_checkout_8443 monitor mon_checkout_light slow-ramp-time 30\n" +
          "tmsh save sys config",
        rollbackCommands:
          "# Deterministic rollback to prior Automap & monitor (or full UCS restore):\n" +
          "tmsh modify ltm virtual vs_checkout_443 source-address-translation { type automap }\n" +
          "tmsh modify ltm pool pool_checkout_8443 monitor mon_checkout_deep\n" +
          "tmsh save sys config",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> tmsh show ltm snat-translation | grep -E '10.60.20.2[1-6]|Current'\n" +
          "10.60.20.21..26: ~11,600 concurrent connections each (70k total distributed; 0 port exhaustion errors)\n" +
          "> tail -n 20 /var/log/ltm\n" +
          "(0 Inet port exhaustion logs; all 4 pool members Up steadily for 30m)",
        preventionSummary:
          "Calculate SNAT pool size (`peak_concurrent_per_backend / 40000` headroom) before every high-scale VIP launch, enforce HTTP/1.1 `Connection: Close` + `3x+1` timeout standards on monitors, and alert on BIG-IP `Inet port exhaustion` syslog ID `01010201`."
      }
    },
    {
      id: "fortigate-sdwan-sla-brownout",
      title: "FortiGate SD-WAN Performance SLA Brownout & Industrial Multicast PIM-SM Drop",
      severity: "P1 - Critical",
      vendorDomain: "Fortinet FortiOS 7.6 SD-WAN & OT",
      stage1: {
        ticketSummary:
          "Plant PL-BIE reports severe ERP lag over FortiGate 200F SD-WAN even though MPLS carrier status shows `14%` packet loss across Europe—FortiGate keeps all ERP sessions pinned to `wan1` (MPLS) instead of switching to healthy `wan2` (DIA IPsec). Simultaneously, SCADA multicast telemetry (`239.10.20.30`) between `port5` (OT-Sensors) and `port6` (Control-Room) drops completely after 120 seconds.",
        reportedTopology:
          "Plant PL-BIE FortiGate 200F (`wan1` MPLS via local CE `192.0.2.1` + `wan2` DIA IPsec `HQ-IPsec2` -> HQ Loopback `10.255.0.1`; `port5` OT-Sensors `10.61.5.0/24` -> `port6` Control-Room `10.61.6.0/24`).",
        initialConstraints:
          "Do not merge `port5` (OT-Sensors) and `port6` (Control-Room) into a flat Layer 2 switch/VLAN. Do not permit unrestricted `any-to-any` multicast across zones."
      },
      stage2Probes: [
        {
          id: "fgt-probe-sdwan-health",
          label: "Inspect SD-WAN health-check SLA measurements, targets & service4 rules",
          command:
            "diagnose sys sdwan health-check\ndiagnose sys sdwan service4\nshow system sdwan",
          signal: "high",
          mttrDeltaMin: 2,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> diagnose sys sdwan health-check\n" +
            "Health Check(SLA_HQ_ERP): server=192.0.2.1 (Local MPLS CE 1-hop away!)\n" +
            "  Seq(1 wan1): state(alive), packet-loss(0.000%), latency(1.8 ms)  <-- BLIND TO CORE MPLS 14% LOSS!\n" +
            "  Seq(2 HQ-IPsec2): state(dead) - cannot reach 192.0.2.1 over DIA IPsec!\n\n" +
            "> diagnose sys sdwan service4\n" +
            "Service(1 ERP-Rule): mode=sla, target=SLA_HQ_ERP -> Selected member: wan1 (healthy per local CE probe!)",
          analysis:
            "High-signal hit: `SLA_HQ_ERP` probes `192.0.2.1` (the adjacent MPLS CE router 1 hop away) rather than remote HQ responder `10.255.0.1`! Consequently `wan1` falsely registers `0% loss` during a 14% deep MPLS brownout, while `HQ-IPsec2` fails to reach `192.0.2.1`."
        },
        {
          id: "fgt-probe-pim-mcast",
          label: "Inspect PIM-SM neighbor / RP state & FortiGate multicast firewall policy",
          command:
            "get router info multicast pim sparse-mode neighbour\nget router info multicast pim sparse-mode rp-mapping\nshow router multicast\nshow firewall multicast-policy",
          signal: "high",
          mttrDeltaMin: 3,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "> show router multicast\n" +
            "config router multicast\n" +
            "    set multicast-routing disable   <-- MULTICAST ROUTING DISABLED!\n" +
            "end\n\n" +
            "> show firewall multicast-policy\n" +
            "(empty — implicit drop for inter-zone 239.10.20.30 across port5 -> port6!)\n" +
            "# Note: Previous flat switch bridged L2 multicast; moving to L3 routed FortiGate zones dropped 239.10.20.30 once old ARP/IGMP cache expired.",
          analysis:
            "High-signal hit: After segmenting `port5` and `port6` onto routed FortiGate zones, `multicast-routing` (`PIM-SM` + RP) and `firewall multicast-policy` were never configured, causing all `239.10.20.30` inter-zone SCADA streams to drop."
        },
        {
          id: "fgt-probe-clear-sessions",
          label: "Flush all active firewall sessions globally on FortiGate",
          command: "diagnose sys session clear",
          signal: "low",
          mttrDeltaMin: 9,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "All plant ERP and SCADA sessions dropped and recreated.\n" +
            "New ERP sessions immediately re-select wan1 because SLA_HQ_ERP still shows 0% loss to 192.0.2.1.",
          analysis:
            "Unhelpful probe (+9 min MTTR): Flushing sessions interrupts active plant operations while SD-WAN immediately sends every new session right back down `wan1`."
        },
        {
          id: "fgt-probe-disable-npu",
          label: "Disable NPU hardware offload on SD-WAN firewall policy",
          command: "config firewall policy\n edit 10\n  set auto-asic-offload disable\n next\nend",
          signal: "low",
          mttrDeltaMin: 11,
          simulatedEvidence:
            "# (Simulated evidence)\n" +
            "NPU offload disabled; FortiGate CPU climbed from 8% to 44%.\n" +
            "14% MPLS brownout on wan1 and inter-zone 239.10.20.30 multicast drop persist.",
          analysis:
            "Unhelpful probe (+11 min MTTR): Disabling ASIC offload merely degrades FortiGate throughput without correcting the SD-WAN probe target or enabling PIM-SM multicast routing."
        }
      ],
      stage3Hypotheses: [
        {
          id: "fgt-hyp-1",
          label: "SD-WAN SLA probes the local CE gateway (192.0.2.1) instead of remote HQ responder (10.255.0.1), blinding it to MPLS core loss, while inter-zone SCADA multicast drops due to disabled `multicast-routing` (PIM-SM) and absent `multicast-policy`.",
          isCorrect: true,
          feedback:
            "Verified by Stage 2 evidence: `diagnose sys sdwan health-check` proves `server=192.0.2.1` shows `0% loss` on `wan1`, and `show router multicast` + `multicast-policy` confirm multicast routing/policy are absent."
        },
        {
          id: "fgt-hyp-2",
          label: "DIA IPsec tunnel `HQ-IPsec2` failed Phase 1 IKEv2 negotiation with HQ.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `HQ-IPsec2` was marked `dead` ONLY because `SLA_HQ_ERP` sent probes for local MPLS gateway `192.0.2.1` over the DIA overlay."
        },
        {
          id: "fgt-hyp-3",
          label: "IGMP snooping bug on `port5` OT sensor switch flooded `239.10.20.30` into a broadcast storm.",
          isCorrect: false,
          feedback:
            "Disproved by Stage 2 evidence: `port5` and `port6` are L3 routed interfaces separated by FortiGate, where `set multicast-routing disable` blocks inter-zone multicast forwarding."
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: "fgt-act-safe",
            label: "Point `SLA_HQ_ERP` health-check to remote HQ loopback `10.255.0.1` across both overlays with strict SLA thresholds (`packet-loss 2`, `latency 100`) and hysteresis, AND enable `PIM-SM` multicast routing + scoped `multicast-policy` strictly for `239.10.20.30/32` (`port5 -> port6`).",
            isSafe: true,
            feedback:
              "Correct deterministic fix: measures genuine end-to-end path quality to HQ (triggering clean failover to `HQ-IPsec2`), while keeping `port5`/`port6` L3-isolated under explicit Purdue multicast control."
          },
          {
            id: "fgt-act-bridge-ot",
            label: "Bridge `port5` and `port6` into a software switch interface (`set type switch`) to let L2 multicast pass freely.",
            isSafe: false,
            feedback:
              "Violates Purdue/IEC 62443 security constraint: collapses L3 segmentation between OT sensors and control room workstations."
          },
          {
            id: "fgt-act-allowall-mcast",
            label: "Shut down `wan1` permanently and permit `224.0.0.0/4` across all interfaces in `multicast-policy`.",
            isSafe: false,
            feedback:
              "Unsafe & overly permissive: permanently abandons MPLS capacity after ISP recovery and exposes every zone (including WAN) to unrestricted multicast flooding."
          }
        ],
        preconditions: [
          "Save FortiGate configuration backup (`execute backup config flash pre-sdwan-mcast.cfg` / GUI: Admin > Configuration > Backup).",
          "Confirm HQ FortiGate loopback `10.255.0.1` permits ICMP/TWAMP probes from both `wan1` and `HQ-IPsec2` overlays.",
          "Confirm exact SCADA multicast group `239.10.20.30/32`, source subnet `10.61.5.0/24`, and destination `10.61.6.0/24`."
        ],
        riskWarning:
          "Ensure `set tie-break fib-best-match` or `sla-fail-log-period` + `hold-down` timers (`interval 1000`, `failtime 5`, `recoverytime 10`) are configured so transient jitter does not cause rapid SD-WAN oscillation across `wan1` and `wan2`.",
        fixCommands:
          "# FortiOS 7.6 CLI Remediation (GUI: Network > SD-WAN > Performance SLAs & Policy & Objects > Multicast Policy):\n" +
          "config system sdwan\n" +
          "  config health-check\n" +
          "    edit \"SLA_HQ_ERP\"\n" +
          "      set server \"10.255.0.1\"\n" +
          "      set interval 1000\n" +
          "      set failtime 5\n" +
          "      set recoverytime 10\n" +
          "      set members 1 2\n" +
          "      config sla\n" +
          "        edit 1\n" +
          "          set link-cost-factor latency packet-loss\n" +
          "          set latency-threshold 100\n" +
          "          set packetloss-threshold 2\n" +
          "        next\n" +
          "      end\n" +
          "    next\n" +
          "  end\n" +
          "end\n\n" +
          "config router multicast\n" +
          "  set multicast-routing enable\n" +
          "  config interface\n" +
          "    edit \"port5\"\n" +
          "      set pim-mode sparse-mode\n" +
          "    next\n" +
          "    edit \"port6\"\n" +
          "      set pim-mode sparse-mode\n" +
          "    next\n" +
          "  end\n" +
          "  config pim-sm-global\n" +
          "    config rp-address\n" +
          "      edit 1\n" +
          "        set ip-address 10.61.6.1\n" +
          "      next\n" +
          "    end\n" +
          "  end\n" +
          "end\n\n" +
          "config firewall multicast-policy\n" +
          "  edit 10\n" +
          "    set name \"OT-SCADA-Multicast\"\n" +
          "    set srcintf \"port5\"\n" +
          "    set dstintf \"port6\"\n" +
          "    set srcaddr \"10.61.5.0/24\"\n" +
          "    set dstaddr \"239.10.20.30/32\"\n" +
          "    set action accept\n" +
          "  next\n" +
          "end",
        rollbackCommands:
          "# Deterministic rollback via saved flash backup or CLI undo:\n" +
          "execute restore config flash pre-sdwan-mcast.cfg",
        verificationOutput:
          "# (Simulated evidence)\n" +
          "> diagnose sys sdwan health-check\n" +
          "Health Check(SLA_HQ_ERP): server=10.255.0.1\n" +
          "  Seq(1 wan1):      packet-loss(14.000%), state(alive), SLA(FAIL - exceeds 2%)\n" +
          "  Seq(2 HQ-IPsec2): packet-loss(0.000%), latency(18.4 ms), state(alive), SLA(PASS)\n" +
          "> diagnose sys sdwan service4 -> Service(1 ERP-Rule) active member: HQ-IPsec2\n" +
          "> diagnose sys mcast-session list -> group 239.10.20.30 port5 -> port6 forwarding steadily",
        preventionSummary:
          "Ban single-hop CE gateway IP targets in FortiManager SD-WAN SLA templates (enforce remote loopback responders across every overlay), and include multicast PIM-SM + `multicast-policy` regression checks whenever upgrading flat OT VLANs to routed L3 Purdue boundaries."
      }
    }
  ];

  for (const sc of extraScenarios) {
    if (!scenarios.some(existing => existing.id === sc.id)) {
      scenarios.push(sc);
    }
  }
})();
