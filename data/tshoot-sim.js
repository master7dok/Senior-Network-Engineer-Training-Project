// Offline 4-stage branching troubleshooting scenarios (Simulated evidence only).
window.TSHOOT_SIM_SCENARIOS = [
  {
    id: "panos-nat-zone-drop",
    title: "PAN-OS Pre/Post-NAT & Asymmetric Zone Drop",
    severity: "P1 - Critical",
    vendorDomain: "Palo Alto PAN-OS 11.1",
    stage1: {
      ticketSummary:
        "External partners can reach https://portal.corp.example.test (203.0.113.50:443) without errors. Corporate campus users behind the Trust zone (10.20.10.0/24) resolving the same public FQDN report connection timeouts (TCP SYN_SENT hang) since firewall cutover 20 minutes ago.",
      reportedTopology:
        "Client (10.20.10.25, Zone: Trust) -> PA-3220 Active/Passive HA -> Published Web App (192.168.50.20, Zone: DMZ; Public VIP: 203.0.113.50 on Untrust). DNS resolves portal.corp.example.test to 203.0.113.50 for all users.",
      initialConstraints:
        "Do not disrupt active external partner sessions on 203.0.113.50. No firewall HA failover or reboot is permitted during business hours."
    },
    stage2Probes: [
      {
        id: "pan-probe-policy-nat",
        label: "Run test nat-policy-match & test security-policy-match",
        command:
          "test nat-policy-match from Trust to Untrust source 10.20.10.25 destination 203.0.113.50 protocol 6 destination-port 443\ntest security-policy-match from Trust to DMZ source 10.20.10.25 destination 203.0.113.50 protocol 6 destination-port 443",
        signal: "high",
        mttrDeltaMin: 3,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "> test nat-policy-match from Trust to Untrust source 10.20.10.25 destination 203.0.113.50 protocol 6 destination-port 443\n" +
          "Rule: Hairpin-Portal-DNAT\n" +
          "Destination translation: 203.0.113.50 -> 192.168.50.20 (no source translation)\n\n" +
          "> test security-policy-match from Trust to DMZ source 10.20.10.25 destination 203.0.113.50 protocol 6 destination-port 443\n" +
          "Rule: interzone-default { action: deny; }\n\n" +
          "# Note: Rule 'Allow-Campus-To-Portal' was configured with destination 192.168.50.20 instead of pre-NAT 203.0.113.50.",
        analysis:
          "High-signal hit: PAN-OS evaluates Security Policy using the PRE-NAT IP address (203.0.113.50) and the POST-NAT destination zone (DMZ). Because the allow rule matched 192.168.50.20 instead of 203.0.113.50, internal hairpin connections hit interzone-default and drop."
      },
      {
        id: "pan-probe-session-counter",
        label: "Inspect global drop counters & reverse return path",
        command:
          "show counter global filter packet-filter yes delta yes\nshow routing route | match 10.20.10.0|192.168.50.0",
        signal: "high",
        mttrDeltaMin: 3,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "flow_policy_deny           418  drop    flow   session   Session setup: denied by policy\n" +
          "flow_fwd_zonechange        0    info    flow   forward   ...\n" +
          "# Route check from DMZ server perspective:\n" +
          "# DMZ 192.168.50.0/24 has direct L3 transit via core switch SVI 10.20.10.1 -> 10.20.10.25\n" +
          "# unless SNAT forces return packets back through the firewall Trust/DMZ VIP!",
        analysis:
          "High-signal hit: Confirms flow_policy_deny increments on every internal SYN, and highlights that even once Security Policy allows pre-NAT 203.0.113.50 -> DMZ, the DMZ server's return traffic to 10.20.10.25 would route via the core switch instead of the firewall unless hairpin DIPP source NAT or Split DNS is used."
      },
      {
        id: "pan-probe-ha-failover",
        label: "Force HA failover to passive firewall peer",
        command: "request high-availability state suspend",
        signal: "low",
        mttrDeltaMin: 12,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "Successfully changed HA state to suspended on fw-active-01.\n" +
          "Active peer fw-passive-02 took over. External partner sessions experienced 2s blip.\n" +
          "Campus users (10.20.10.25 -> 203.0.113.50) STILL time out at SYN_SENT.",
        analysis:
          "Unhelpful probe (+12 min MTTR): Failing over HA peers replicates the exact same NAT and Security Policy configuration to the peer, interrupts healthy external partner sessions, and wastes 12 minutes without inspecting policy evaluation order."
      },
      {
        id: "pan-probe-disable-threat",
        label: "Remove Threat/SSL Inspection profile on external rule",
        command: "show log threat | match 10.20.10.25",
        signal: "low",
        mttrDeltaMin: 7,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "(0 matches returned for source 10.20.10.25 in threat/URL logs)\n" +
          "Security profiles only execute AFTER a session is permitted by Security Policy.",
        analysis:
          "Unhelpful probe (+7 min MTTR): Content/Threat inspection runs after Security Policy permit and TCP 3-way handshake. Because the connection never leaves SYN_SENT, Threat logs are empty; chasing L7 profiles delays L3/L4 NAT/zone diagnosis."
      }
    ],
    stage3Hypotheses: [
      {
        id: "pan-hyp-1",
        label: "Security rule matches post-NAT IP (192.168.50.20) instead of pre-NAT VIP (203.0.113.50) in post-NAT zone DMZ, combined with missing hairpin SNAT / Split DNS for symmetric return.",
        isCorrect: true,
        feedback:
          "Verified by Stage 2 evidence: test security-policy-match hits interzone-default (flow_policy_deny) because PAN-OS requires pre-NAT destination IP (203.0.113.50) with post-NAT zone (DMZ), and return traffic from 192.168.50.20 to 10.20.10.25 must stay symmetric through the firewall (or use Split DNS)."
      },
      {
        id: "pan-hyp-2",
        label: "PA-3220 HA active/passive session sync link (HA2) dropped, causing asymmetric state loss.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 2 evidence: flow_policy_deny incremented on initial SYN before any session existed, and forcing HA failover left the symptom unchanged."
      },
      {
        id: "pan-hyp-3",
        label: "External Untrust interface ARP cache on the ISP router is stale for 203.0.113.50.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 1 & 2 evidence: external partners reach 203.0.113.50:443 without errors, proving Untrust reachability is healthy."
      }
    ],
    stage4Remediation: {
      actions: [
        {
          id: "pan-act-safe",
          label: "Update Security Policy to match pre-NAT VIP (203.0.113.50) -> zone DMZ AND add scoped DIPP source NAT on the Trust->Untrust hairpin rule (or implement Split DNS after validation).",
          isSafe: true,
          feedback:
            "Correct deterministic fix: aligns with PAN-OS packet-flow evaluation (pre-NAT IP + post-NAT zone) and guarantees symmetric return path back through the firewall without touching external partner traffic."
        },
        {
          id: "pan-act-any",
          label: "Create a temporary Trust-to-Any permit all rule without NAT changes.",
          isSafe: false,
          feedback:
            "Unsafe & ineffective: overly broad lateral access violates least privilege, and even if permitted, direct server replies from 192.168.50.20 to 10.20.10.25 without SNAT break TCP tuple symmetry."
        },
        {
          id: "pan-act-reboot",
          label: "Clear all active firewall sessions (`clear session all`) to reset NAT tables.",
          isSafe: false,
          feedback:
            "Disruptive & ineffective: terminates all healthy external partner sessions and cannot alter policy lookup order."
        }
      ],
      preconditions: [
        "Export named configuration snapshot (`save config to pre-hairpin-fix-20261217.xml`).",
        "Confirm whether internal application requires true client IP (X-Forwarded-For / Split DNS) or permits firewall DIPP hairpin SNAT.",
        "Verify external partner rule remains untouched in commit preview (`show config diff`)."
      ],
      riskWarning:
        "Never apply source NAT on the external Untrust-to-Untrust partner DNAT rule unless explicitly required; doing so obscures external partner source IPs and breaks IP allowlists.",
      fixCommands:
        "# Configuration template (lab-validated; verify interface/zone names before commit)\n" +
        "set rulebase security rules Allow-Campus-To-Portal from Trust to DMZ source 10.20.10.0/24 destination 203.0.113.50 application ssl service application-default action allow\n" +
        "set rulebase nat rules Hairpin-Portal-DNAT from Trust to Untrust destination 203.0.113.50 service service-https destination-translation translated-address 192.168.50.20\n" +
        "set rulebase nat rules Hairpin-Portal-DNAT source-translation dynamic-ip-and-port interface-address interface ethernet1/3\n" +
        "commit description \"CHG-4102: Fix internal hairpin pre-NAT security match and DIPP return symmetry\"",
      rollbackCommands:
        "# Deterministic rollback via saved named config or exact rule revert:\n" +
        "load config partial from pre-hairpin-fix-20261217.xml mode merge\n" +
        "# Or targeted revert:\n" +
        "delete rulebase nat rules Hairpin-Portal-DNAT source-translation\n" +
        "commit force",
      verificationOutput:
        "# (Simulated evidence)\n" +
        "> test security-policy-match from Trust to DMZ source 10.20.10.25 destination 203.0.113.50 protocol 6 destination-port 443\n" +
        "\"Allow-Campus-To-Portal\" { action allow; }\n\n" +
        "> show session all filter destination 192.168.50.20\n" +
        "ID 84912  ssl  ACTIVE  10.20.10.25:51422 -> 203.0.113.50:443  (xlat: 192.168.50.20:443, snat: 192.168.50.1:28411)  bytes: 48210",
      preventionSummary:
        "Add a pre-commit CI check validating that every PAN-OS DNAT VIP has a matching pre-NAT destination Security Policy test assertion (`test security-policy-match`) and standardize internal Split DNS for internal campus consumers."
    }
  },
  {
    id: "cisco-svl-lacp-dad",
    title: "Cisco Catalyst StackWise Virtual LACP Partner/DAD Degradation",
    severity: "P1 - Critical",
    vendorDomain: "Cisco Catalyst IOS-XE 17.12",
    stage1: {
      ticketSummary:
        "Following overnight optical patching on distribution pair C9500-SVL-01, downstream access stack C9300-ACC-04 reports 50% packet loss on user VLANs and recurring `%SW_MATM-4-MACFLAP_NOTIF` syslog alerts. Physical transceiver status shows all four 25G uplinks `connected`.",
      reportedTopology:
        "Distribution: Catalyst 9500 StackWise Virtual pair (Switch 1 + Switch 2 logical domain 10). Access: Catalyst 9300 stack (`Po1` spanning `Tw1/1/1`, `Tw1/1/2` to SVL-SW1 and `Tw2/1/1`, `Tw2/1/2` to SVL-SW2).",
      initialConstraints:
        "Do not reload the primary active distribution switch during production hours. Preserve remote SSH management reachability."
    },
    stage2Probes: [
      {
        id: "svl-probe-dad",
        label: "Verify SVL link & Dual-Active Detection (DAD) state",
        command:
          "show stackwise-virtual link\nshow stackwise-virtual dual-active-detection\nshow switch",
        signal: "high",
        mttrDeltaMin: 3,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "C9500-SVL-01# show stackwise-virtual link\n" +
          "Switch  SVL   Ports                 Link-Status   Protocol-Status\n" +
          "1       1     HundredGigE1/0/49     Down          Down\n" +
          "2       1     HundredGigE2/0/49     Down          Down\n\n" +
          "C9500-SVL-01# show stackwise-virtual dual-active-detection\n" +
          "DAD Link Status: Down (TenGigabitEthernet1/0/48 <-> TenGigabitEthernet2/0/48 mispatched)\n" +
          "Switch 2 Recovery Status: DUAL-ACTIVE DETECTED (both chassis operating as independent Active switches!)",
        analysis:
          "High-signal hit: Both the SVL link AND the fast-hello DAD link are Down, placing the pair into an undetected dual-active split-brain state where Switch 1 and Switch 2 behave as separate standalone LACP actors."
      },
      {
        id: "svl-probe-lacp",
        label: "Check downstream C9300 EtherChannel & LACP neighbor Partner IDs",
        command:
          "show etherchannel summary\nshow lacp neighbor",
        signal: "high",
        mttrDeltaMin: 2,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "C9300-ACC-04# show etherchannel summary\n" +
          "1   Po1(SU)   LACP   Tw1/1/1(P)  Tw1/1/2(P)  Tw2/1/1(s)  Tw2/1/2(s)\n\n" +
          "C9300-ACC-04# show lacp neighbor\n" +
          "Port       Partner-Sys-ID        Partner-Port  State\n" +
          "Tw1/1/1    32768,00a3.8e11.2200  0x11          P (Bundled)\n" +
          "Tw1/1/2    32768,00a3.8e11.2200  0x12          P (Bundled)\n" +
          "Tw2/1/1    32768,f4bd.9e44.1100  0x21          s (Suspended: Partner Sys-ID mismatch)\n" +
          "Tw2/1/2    32768,f4bd.9e44.1100  0x22          s (Suspended: Partner Sys-ID mismatch)",
        analysis:
          "High-signal hit: C9300 receives two conflicting LACP Partner System IDs (`00a3.8e11.2200` from SW1 vs `f4bd.9e44.1100` from split SW2). LACP suspends `(s)` SW2's member links, or brief standalone `(I)` transitions induce MAC flaps and traffic drops."
      },
      {
        id: "svl-probe-loadbalance",
        label: "Modify port-channel load-balance hash algorithm",
        command: "port-channel load-balance src-dst-mixed-ip-port",
        signal: "low",
        mttrDeltaMin: 6,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "Load-balance method updated globally.\n" +
          "show etherchannel summary: Tw2/1/1(s) and Tw2/1/2(s) remain suspended; packet loss continues.",
        analysis:
          "Unhelpful probe (+6 min MTTR): Changing EtherChannel hashing only affects bundled `(P)` links. Suspended `(s)` links cannot carry frames, and changing hash modes mid-outage adds irrelevant config churn."
      },
      {
        id: "svl-probe-clear-mac",
        label: "Clear MAC address table repeatedly on C9300",
        command: "clear mac address-table dynamic",
        signal: "low",
        mttrDeltaMin: 5,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "Dynamic MAC entries cleared. Within 4 seconds, %SW_MATM-4-MACFLAP_NOTIF resumes on VLAN 20.",
        analysis:
          "Unhelpful probe (+5 min MTTR): Clearing CAM entries temporarily hides symptoms while destroying forwarding forensics and triggering unknown-unicast flooding."
      }
    ],
    stage3Hypotheses: [
      {
        id: "svl-hyp-1",
        label: "SVL control link & DAD link failed simultaneously, causing split-brain dual-active C9500 peers with divergent LACP Partner System IDs.",
        isCorrect: true,
        feedback:
          "Verified by Stage 2 evidence: `show stackwise-virtual link` and `dual-active-detection` are both Down, producing two distinct LACP Partner System IDs (`00a3.8e11.2200` and `f4bd.9e44.1100`) on `Po1`."
      },
      {
        id: "svl-hyp-2",
        label: "Downstream C9300 access stack has `channel-group 1 mode on` instead of LACP active.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 2 evidence: `show etherchannel summary` explicitly reports `LACP` and `show lacp neighbor` displays LACP PDUs and suspended `(s)` partner mismatch states."
      },
      {
        id: "svl-hyp-3",
        label: "STP root bridge priority drift on access switch VLAN 20.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 2 evidence: `Tw2/1/1(s)` and `Tw2/1/2(s)` are suspended at the LACP control plane before STP even processes traffic on those ports."
      }
    ],
    stage4Remediation: {
      actions: [
        {
          id: "svl-act-safe",
          label: "Isolate the split SW2 uplinks/SVI safely to stop split-brain forwarding, restore physical SVL + DAD fiber patching first, verify DAD recovery, and execute controlled SW2 rejoin.",
          isSafe: true,
          feedback:
            "Correct deterministic fix: preventing active-active routing/MAC conflict protects SW1 traffic while physical SVL and DAD links are restored and validated prior to SW2 reboot/rejoin."
        },
        {
          id: "svl-act-force",
          label: "Change `Po1` to `mode on` (static EtherChannel) on both C9300 and C9500.",
          isSafe: false,
          feedback:
            "Dangerous anti-pattern: disabling LACP removes partner-ID protection and connects a single access Port-Channel across two split-brain switches, creating massive L2 loops and asymmetric routing blackholes."
        },
        {
          id: "svl-act-reload-sw1",
          label: "Reload active Switch 1 immediately without checking SW2 state.",
          isSafe: false,
          feedback:
            "Violates constraint and extends outage: drops all surviving SW1 traffic while SVL/DAD links remain physically disconnected."
        }
      ],
      preconditions: [
        "Verify console access to BOTH C9500 chassis (`SW1` and `SW2`) independently.",
        "Confirm which chassis currently holds valid upstream WAN/core BGP/OSPF adjacencies (`SW1`).",
        "Engage DC hands to verify optical Rx/Tx levels (`show interfaces HundredGigE1/0/49 transceiver`) and physical patch mapping for both SVL and DAD ports."
      ],
      riskWarning:
        "Restoring the SVL link while both switches are Active triggers automatic Dual-Active resolution (typically forcing the lower-priority/standby chassis into Recovery/Reload). Always bring the secondary chassis ports down gracefully or schedule a brief rejoin window rather than hot-plugging SVL into split-brain traffic.",
      fixCommands:
        "# Configuration & stabilization sequence (lab-validated; run under active incident control)\n" +
        "# 1. On isolated split SW2 (via OOB console), shut downstream access/uplink ports to stop split-brain MAC flaps:\n" +
        "interface range Tw2/0/1-24\n" +
        " shutdown\n" +
        "# 2. Restore physical SVL (Hu1/0/49<->Hu2/0/49) and DAD (Te1/0/48<->Te2/0/48) fiber patches.\n" +
        "# 3. Verify optical power and reload SW2 cleanly to rejoin SW1 as Standby SVL member:\n" +
        "redundancy reload peer\n" +
        "# 4. Once 'show switch' shows Switch 2 Ready/Standby, unshut access-facing Po1 members if needed.",
      rollbackCommands:
        "# If SVL rejoin fails due to faulty optic/fiber on Hu1/0/49, keep SW2 isolated from Po1 (ports shutdown)\n" +
        "# so SW1 carries 100% of traffic cleanly on Tw1/1/1-2 until hardware replacement:\n" +
        "interface range Tw1/0/1-24\n" +
        " no shutdown\n" +
        "# (Leave SW2 access ports shutdown until SVL link status == Up)",
      verificationOutput:
        "# (Simulated evidence)\n" +
        "C9500-SVL-01# show stackwise-virtual link\n" +
        "1  1  HundredGigE1/0/49  Up  Ready\n" +
        "2  1  HundredGigE2/0/49  Up  Ready\n" +
        "C9500-SVL-01# show stackwise-virtual dual-active-detection\n" +
        "DAD Link Status: Up (Fast-Hello)\n\n" +
        "C9300-ACC-04# show etherchannel summary\n" +
        "1  Po1(SU)  LACP  Tw1/1/1(P)  Tw1/1/2(P)  Tw2/1/1(P)  Tw2/1/2(P)",
      preventionSummary:
        "Enforce diverse-duct dual SVL links plus a dedicated separate DAD fast-hello link on every StackWise Virtual pair, monitor `CISCO-STACKWISE-MIB` / syslog DAD alerts in PRTG/SolarWinds, and require post-patching `show stackwise-virtual` sign-off before closing fiber work."
    }
  },
  {
    id: "aruba-clearpass-eaptls-coa",
    title: "HPE Aruba ClearPass EAP-TLS / RADIUS CoA Failure",
    severity: "P2 - High",
    vendorDomain: "HPE Aruba ClearPass 6.11 & AOS-CX",
    stage1: {
      ticketSummary:
        "Newly imaged corporate Windows 11 laptops authenticate on Aruba CX 6300M access switches, initially receive `Onboard-Quarantine` (VLAN 90), pass Intune/OnGuard posture compliance, yet remain stuck in VLAN 90 indefinitely unless users unplug Ethernet.",
      reportedTopology:
        "Endpoint -> Aruba CX 6300M (`pl-krk-acc-05`, Mgmt: 192.0.2.35) -> ClearPass Cluster (Publisher: 198.51.100.11, Subscriber/VIP: 198.51.100.12).",
      initialConstraints:
        "Do not bypass posture checks or place unverified laptops directly into the corporate production VLAN."
    },
    stage2Probes: [
      {
        id: "cppm-probe-tracker",
        label: "Inspect ClearPass Access Tracker & Enforcement CoA log",
        command:
          "ClearPass Policy Manager > Monitoring > Live Monitoring > Access Tracker (Session Details -> Output / Alerts)",
        signal: "high",
        mttrDeltaMin: 2,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "Auth Method: EAP-TLS | Status: ACCEPT | Initial Role: Onboard-Quarantine (VLAN 90)\n" +
          "Posture Update (14:04:12 UTC): Endpoint Posture = HEALTHY\n" +
          "Enforcement Action: [Aruba Terminate Session / Bounce-Port CoA] -> Target NAD: 192.0.2.35:3799\n" +
          "CoA Result: FAILED - Error 401/Timeout: No CoA ACK received from NAD 192.0.2.35 (Source IP used: 198.51.100.12); Acct-Session-Id missing.",
        analysis:
          "High-signal hit: EAP-TLS certificate auth and posture evaluation BOTH succeeded! The failure happens specifically when ClearPass sends RFC 5176 RADIUS CoA (UDP/3799) to bounce/re-evaluate the port—no CoA ACK returns and Acct-Session-Id is absent."
      },
      {
        id: "cppm-probe-cx-aaa",
        label: "Inspect Aruba CX RADIUS dynamic-authorization & accounting config",
        command:
          "show running-config radius\nshow aaa authentication port-access interface 1/1/12\nshow port-access clients interface 1/1/12 detail",
        signal: "high",
        mttrDeltaMin: 3,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "pl-krk-acc-05# show running-config radius\n" +
          "radius-server host 198.51.100.11 key ciphertext ...\n" +
          "radius-server host 198.51.100.12 key ciphertext ...\n" +
          "! Note: 'radius-dyn-authorization enable' and 'radius-server host ... dyn-authorization' are NOT configured!\n" +
          "! Note: 'aaa accounting port-access start-stop interim' is missing.\n\n" +
          "pl-krk-acc-05# show port-access clients interface 1/1/12 detail\n" +
          "Applied Role: Onboard-Quarantine (VLAN 90) | CoA RX Count: 0 | CoA Dropped (Unconfigured): 6",
        analysis:
          "High-signal hit: On Aruba AOS-CX, RADIUS Dynamic Authorization (CoA UDP/3799) is disabled by default unless `radius-dyn-authorization enable` (and per-server dyn-authorization/VRF match) plus RADIUS accounting (`Acct-Session-Id`) are enabled."
      },
      {
        id: "cppm-probe-reissue-cert",
        label: "Re-issue laptop machine certificate from AD CS",
        command: "certutil -pulse",
        signal: "low",
        mttrDeltaMin: 10,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "New machine certificate issued and validated.\n" +
          "Laptop still lands in Onboard-Quarantine (VLAN 90) and fails to transition after posture healthy.",
        analysis:
          "Unhelpful probe (+10 min MTTR): Initial EAP-TLS authentication already succeeded and assigned the quarantine role; regenerating certificates wastes 10 minutes without touching the missing CoA return channel."
      },
      {
        id: "cppm-probe-eap-timers",
        label: "Increase 802.1X supplicant EAP-Request timeout on switch",
        command: "aaa authentication port-access dot1x authenticator eap-timeout 60",
        signal: "low",
        mttrDeltaMin: 5,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "EAP timeout increased from 30s to 60s. Existing quarantined sessions still never receive VLAN reassignment.",
        analysis:
          "Unhelpful probe (+5 min MTTR): EAP timers govern initial 802.1X handshake timeouts, not mid-session ClearPass CoA reauthentication."
      }
    ],
    stage3Hypotheses: [
      {
        id: "cppm-hyp-1",
        label: "Aruba CX NAD lacks RADIUS Dynamic Authorization (CoA UDP/3799) and RADIUS port-access accounting, causing ClearPass CoA role transitions to drop silently.",
        isCorrect: true,
        feedback:
          "Verified by Stage 2 evidence: Access Tracker shows CoA timeout and missing Acct-Session-Id, while `show port-access clients` confirms `CoA Dropped (Unconfigured): 6`."
      },
      {
        id: "cppm-hyp-2",
        label: "Windows 11 supplicant rejected the ClearPass RADIUS server certificate SAN.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 2 evidence: Access Tracker explicitly logged `EAP-TLS Status: ACCEPT` and installed the initial `Onboard-Quarantine` role."
      },
      {
        id: "cppm-hyp-3",
        label: "DHCP scope exhaustion on the corporate production VLAN.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 1 & 2 evidence: unplugging and replugging the cable immediately lands the client in the production VLAN (because fresh auth queries the now-Healthy posture), proving DHCP works once the port transitions."
      }
    ],
    stage4Remediation: {
      actions: [
        {
          id: "cppm-act-safe",
          label: "Enable `radius-dyn-authorization enable`, configure matching CoA shared secrets/VRF for ClearPass nodes (198.51.100.11 & .12), enable `aaa accounting port-access`, and permit UDP/3799 in control-plane ACLs if present.",
          isSafe: true,
          feedback:
            "Correct deterministic fix: enables RFC 5176 CoA + Acct-Session-Id correlation on AOS-CX so ClearPass transitions healthy endpoints automatically without physical port bounces by users."
        },
        {
          id: "cppm-act-bypass",
          label: "Remove `Onboard-Quarantine` from ClearPass policy and assign Corporate-Data VLAN unconditionally on initial auth.",
          isSafe: false,
          feedback:
            "Security policy violation: admits non-compliant or compromised endpoints directly to corporate resources."
        },
        {
          id: "cppm-act-reauth",
          label: "Set switch `reauth-period 60` seconds globally on all 48 access switches.",
          isSafe: false,
          feedback:
            "High control-plane load & poor UX: hammers ClearPass with full EAP-TLS reauthentications every 60s across thousands of idle ports instead of event-driven CoA."
        }
      ],
      preconditions: [
        "Save AOS-CX configuration checkpoint (`checkpoint auto` / `copy running-config checkpoint pre-coa-fix`).",
        "Verify the exact ClearPass node IP(s) sending CoA (Publisher vs Subscriber vs VIP) and ensure matching shared secrets and mgmt/default VRF reachability on UDP/3799.",
        "Pilot on a single access switch (`pl-krk-acc-05`) before rolling across branch switches."
      ],
      riskWarning:
        "Ensure `radius-server host ...` VRF matches the source interface reaching ClearPass; a CoA arriving on the `mgmt` VRF when RADIUS is bound to `default` VRF is silently dropped by AOS-CX.",
      fixCommands:
        "# Configuration template (Aruba AOS-CX lab-validated; verify VRF and server IPs)\n" +
        "radius-dyn-authorization enable\n" +
        "radius-server host 198.51.100.11 key plaintext <VERIFIED_SECRET> dyn-authorization\n" +
        "radius-server host 198.51.100.12 key plaintext <VERIFIED_SECRET> dyn-authorization\n" +
        "aaa group server radius CLEARPASS-GRP\n" +
        "    server 198.51.100.11\n" +
        "    server 198.51.100.12\n" +
        "aaa accounting port-access start-stop interim group CLEARPASS-GRP\n" +
        "checkpoint post-configuration",
      rollbackCommands:
        "# Deterministic AOS-CX rollback via saved checkpoint:\n" +
        "checkpoint rollback pre-coa-fix",
      verificationOutput:
        "# (Simulated evidence)\n" +
        "pl-krk-acc-05# show port-access clients interface 1/1/12 detail\n" +
        "Applied Role: Corp-Workstation (VLAN 10) | Acct-Session-Id: 00001A4F\n" +
        "CoA RX Count: 1 | CoA ACK Sent: 1 | CoA Dropped: 0\n" +
        "ClearPass Access Tracker: CoA [Aruba Bounce-Port] -> Status: SUCCESS (24 ms)",
      preventionSummary:
        "Include `radius-dyn-authorization` and `aaa accounting port-access` checks in automated Python switch compliance templates and test full quarantine-to-healthy CoA lifecycle during every new site acceptance checklist."
    }
  },
  {
    id: "aws-tgw-cross-az-drop",
    title: "AWS Transit Gateway Cross-AZ Firewall Return Drop",
    severity: "P1 - Critical",
    vendorDomain: "AWS Transit Gateway & Inspection VPC",
    stage1: {
      ticketSummary:
        "On-premises branch clients (10.50.0.0/16 via Direct Connect Gateway -> TGW) reach workloads in `eu-central-1a` (10.120.10.0/24) cleanly, but ~50% of connections to Application Spoke VPC subnets in `eu-central-1b` (10.120.20.0/24) time out after TCP SYN-ACK.",
      reportedTopology:
        "On-Prem (10.50.0.0/16) -> DXGW -> AWS TGW (`tgw-0abc123`) -> Inspection VPC (`10.250.0.0/16` running stateful AWS Network Firewall / PAN-OS GWLB in AZ-a and AZ-b) -> Spoke VPC (`10.120.0.0/16`).",
      initialConstraints:
        "All East-West and Hybrid traffic MUST traverse the stateful Inspection VPC; bypassing inspection is strictly prohibited by security policy."
    },
    stage2Probes: [
      {
        id: "aws-probe-tgw-attach",
        label: "Describe TGW VPC attachment attributes for Inspection VPC",
        command:
          "aws ec2 describe-transit-gateway-vpc-attachments --transit-gateway-attachment-ids tgw-attach-insp01",
        signal: "high",
        mttrDeltaMin: 2,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "{\n" +
          "  \"TransitGatewayAttachmentId\": \"tgw-attach-insp01\",\n" +
          "  \"VpcId\": \"vpc-inspection-01\",\n" +
          "  \"State\": \"available\",\n" +
          "  \"Options\": {\n" +
          "    \"DnsSupport\": \"enable\",\n" +
          "    \"Ipv6Support\": \"disable\",\n" +
          "    \"ApplianceModeSupport\": \"disable\"\n" +
          "  }\n" +
          "}",
        analysis:
          "High-signal hit: `ApplianceModeSupport` is set to `disable` (the AWS default)! Without Appliance Mode enabled on the Inspection VPC attachment, TGW prefers AZ-local forwarding, routing forward SYN through Inspection AZ-a and return SYN-ACK through Inspection AZ-b."
      },
      {
        id: "aws-probe-flowlogs",
        label: "Compare Inspection VPC firewall flow & session logs across AZ-a and AZ-b",
        command:
          "aws logs filter-log-events --log-group-name /aws/inspection/firewall-flows --filter-pattern \"10.120.20.44\"",
        signal: "high",
        mttrDeltaMin: 3,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "[AZ-a Firewall ENI eni-0a111] 10.50.12.8:54012 -> 10.120.20.44:443  TCP_SYN       ACTION=ALLOW (state created in AZ-a)\n" +
          "[AZ-b Firewall ENI eni-0b222] 10.120.20.44:443 -> 10.50.12.8:54012  TCP_SYN_ACK   ACTION=DROP (out-of-state / no TCP session in AZ-b)",
        analysis:
          "High-signal hit: Proves asymmetric cross-AZ traffic! Forward packet entered TGW in AZ-a -> Inspection AZ-a -> Target in AZ-b. Return SYN-ACK left Target in AZ-b -> TGW AZ-b -> Inspection AZ-b, where the stateful firewall has zero state for the session and drops it."
      },
      {
        id: "aws-probe-sg-wideopen",
        label: "Open Security Group ingress/egress 0.0.0.0/0 on Spoke VPC",
        command: "aws ec2 authorize-security-group-ingress --group-id sg-spoke01 --protocol -1 --cidr 0.0.0.0/0",
        signal: "low",
        mttrDeltaMin: 8,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "Security group rule added. Connections to 10.120.20.44 in eu-central-1b continue to fail after SYN-ACK.",
        analysis:
          "Unhelpful probe (+8 min MTTR): The target instance in AZ-b actually transmitted `SYN-ACK` (proving the Spoke SG allowed `SYN` in and `SYN-ACK` out). Weakening SGs ignores the cross-AZ TGW path asymmetry and weakens security posture."
      },
      {
        id: "aws-probe-dx-bgp",
        label: "Reset Direct Connect BGP sessions on DXGW peer router",
        command: "clear ip bgp 64512 soft",
        signal: "low",
        mttrDeltaMin: 9,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "BGP routes refreshed; 10.50.0.0/16 and 10.120.0.0/16 prefixes remain identical.",
        analysis:
          "Unhelpful probe (+9 min MTTR): Notice `eu-central-1a` works cleanly over the exact same Direct Connect BGP prefixes, ruling out DXGW route advertisement faults."
      }
    ],
    stage3Hypotheses: [
      {
        id: "aws-hyp-1",
        label: "Inspection VPC TGW attachment lacks `ApplianceModeSupport: enable`, causing TGW AZ-local routing to hit different stateful firewall AZs on forward vs return paths.",
        isCorrect: true,
        feedback:
          "Verified by Stage 2 evidence: `ApplianceModeSupport` is `disable`, and flow logs show `SYN` hitting `eni-0a111` (AZ-a) while `SYN-ACK` hits `eni-0b222` (AZ-b) and drops out-of-state."
      },
      {
        id: "aws-hyp-2",
        label: "Missing return route for 10.50.0.0/16 in `eu-central-1b` private subnet route table.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 2 evidence: the AZ-b Inspection ENI `eni-0b222` received the `SYN-ACK` from `10.120.20.44`, proving the Spoke AZ-b route table already forwarded return traffic to TGW."
      },
      {
        id: "aws-hyp-3",
        label: "Stateless Network ACL (NACL) in `eu-central-1b` blocks ephemeral TCP return ports.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 2 evidence: `SYN-ACK` successfully exited the Spoke subnet and reached the Inspection VPC AZ-b firewall ENI before being dropped for missing TCP state."
      }
    ],
    stage4Remediation: {
      actions: [
        {
          id: "aws-act-safe",
          label: "Modify the Inspection VPC TGW attachment to enable Appliance Mode (`--options ApplianceModeSupport=enable`) so TGW keeps bidirectional flow hashing pinned to the same Inspection AZ.",
          isSafe: true,
          feedback:
            "Correct deterministic fix: AWS TGW Appliance Mode hashes 5-tuple flows consistently across AZs for both forward and return traffic without requiring bypass of stateful inspection."
        },
        {
          id: "aws-act-bypass",
          label: "Propagate Spoke VPC routes directly into the Hybrid TGW route table to bypass Inspection VPC.",
          isSafe: false,
          feedback:
            "Violates mandatory security constraint: removes stateful firewall inspection from all hybrid traffic."
        },
        {
          id: "aws-act-singleaz",
          label: "Delete the `eu-central-1b` TGW attachment subnet from the Inspection VPC.",
          isSafe: false,
          feedback:
            "Reduces availability: removes AZ-b resiliency and can drop traffic destined for AZ-b if AZ-a encounters degradation."
        }
      ],
      preconditions: [
        "Export current TGW attachment JSON and TGW route table state (`aws ec2 describe-transit-gateway-vpc-attachments`) as baseline.",
        "Confirm Terraform / IaC state lock so manual test or pipeline change does not drift or revert during next apply.",
        "Verify healthy stateful firewall ENIs exist in all active Inspection AZs before toggling Appliance Mode."
      ],
      riskWarning:
        "Enabling `ApplianceModeSupport` changes TGW flow selection hash behavior for cross-AZ inspection flows; existing asymmetric broken flows clear naturally, and established cross-AZ flows may experience a brief rehash if already traversing the attachment—apply via IaC during an approved change window.",
      fixCommands:
        "# AWS CLI / IaC template (lab-validated; update Terraform transit_gateway_vpc_attachment accordingly)\n" +
        "aws ec2 modify-transit-gateway-vpc-attachment \\\n" +
        "  --transit-gateway-attachment-id tgw-attach-insp01 \\\n" +
        "  --options ApplianceModeSupport=enable",
      rollbackCommands:
        "# Deterministic rollback if unexpected attachment behavior occurs:\n" +
        "aws ec2 modify-transit-gateway-vpc-attachment \\\n" +
        "  --transit-gateway-attachment-id tgw-attach-insp01 \\\n" +
        "  --options ApplianceModeSupport=disable",
      verificationOutput:
        "# (Simulated evidence)\n" +
        "> aws ec2 describe-transit-gateway-vpc-attachments --transit-gateway-attachment-ids tgw-attach-insp01 --query 'TransitGatewayVpcAttachments[0].Options'\n" +
        "{ \"DnsSupport\": \"enable\", \"ApplianceModeSupport\": \"enable\" }\n\n" +
        "# Flow check for 10.50.12.8 <-> 10.120.20.44:\n" +
        "[AZ-a Firewall ENI eni-0a111] SYN + SYN-ACK + DATA both traverse eni-0a111 -> ACTION=ALLOW (established)",
      preventionSummary:
        "Enforce `appliance_mode_support = \"enable\"` via OPA/Terraform Sentinel policy on every centralized stateful Inspection VPC TGW attachment, and include cross-AZ canary probes (`AZ-a` and `AZ-b` targets) in post-deployment synthetic checks."
    }
  },
  {
    id: "k8s-cilium-ebpf-mtu",
    title: "Kubernetes Cilium eBPF Identity Policy & VXLAN MTU Drop",
    severity: "P1 - Critical",
    vendorDomain: "Kubernetes 1.30 / Cilium 1.15 eBPF",
    stage1: {
      ticketSummary:
        "After rolling out `CiliumNetworkPolicy` and a canary deployment (`orders-api-v2`) across worker nodes in a VXLAN-tunneled cluster, `orders-api-v2` pods fail immediately with connection timeouts to `payments-svc:8443`, while existing `orders-api` pods succeed on `/healthz` yet stall on large `>1500B` gRPC batch payloads cross-node.",
      reportedTopology:
        "Node-1 (`eth0` MTU 1500): `orders-api` & `orders-api-v2` pods (`ns: prod-app`) -> Cilium VXLAN overlay (`cilium_vxlan`) -> Node-2 (`eth0` MTU 1500): `payments-svc` (`ns: prod-pay`, port 8443).",
      initialConstraints:
        "Do not replace `CiliumNetworkPolicy` with blanket `allow-all` rules or disable eBPF policy enforcement across production namespaces."
    },
    stage2Probes: [
      {
        id: "cilium-probe-monitor",
        label: "Run cilium-dbg monitor --type drop and inspect endpoint identities",
        command:
          "kubectl -n kube-system exec ds/cilium -- cilium-dbg monitor --type drop --related-to <ep-id>\nkubectl -n kube-system exec ds/cilium -- cilium-dbg identity get 48102",
        signal: "high",
        mttrDeltaMin: 3,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "xx drop (Policy denied) flow 0x9c12a801 to endpoint 0, identity 48102->19044: 10.244.1.18:49200 -> 10.244.2.40:8443 tcp SYN\n" +
          "# Identity 48102 labels:\n" +
          "  k8s:app=orders-api\n" +
          "  k8s:io.kubernetes.pod.namespace=prod-app\n" +
          "  k8s:track=canary   <-- (CiliumNetworkPolicy ingress rule requires label track=stable!)",
        analysis:
          "High-signal hit: Cilium assigns a distinct security identity (`48102`) based on the pod's full label set. Because `CiliumNetworkPolicy` on `payments-svc` matched `track: stable`, `orders-api-v2` (`track: canary`) is dropped right in eBPF with `Policy denied`."
      },
      {
        id: "cilium-probe-mtu",
        label: "Compare cilium_vxlan MTU vs underlay eth0 MTU & VXLAN outer capture",
        command:
          "ip -d link show dev eth0; ip -d link show dev cilium_vxlan\ntcpdump -ni eth0 'udp port 8472' -c 4",
        signal: "high",
        mttrDeltaMin: 3,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq\n" +
          "5: cilium_vxlan: <BROADCAST,MULTICAST,UP> mtu 1500 ...  (WARNING: overlay MTU == underlay MTU 1500!)\n\n" +
          "# tcpdump on eth0 during large gRPC call:\n" +
          "10.10.1.11.51820 > 10.10.1.12.8472: VXLAN, vni 0, inner IP length 1500 -> outer frame 1550B (DF=1) DROPPED by 1500B underlay NIC/switch!",
        analysis:
          "High-signal hit: VXLAN adds 50 bytes of encapsulation overhead (Outer Eth/IP/UDP/VXLAN). With `eth0` MTU at `1500`, `cilium_vxlan` / pod veth MTU must be `1450` (unless underlay supports jumbo frames >= 1550). Outer 1550B frames with DF=1 are silently blackholed, explaining why small `/healthz` passes while `>1450B` gRPC stalls!"
      },
      {
        id: "cilium-probe-restart",
        label: "Delete and recreate all Cilium DaemonSet pods",
        command: "kubectl -n kube-system delete pod -l k8s-app=cilium",
        signal: "low",
        mttrDeltaMin: 10,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "Cilium agents restarted across nodes; eBPF maps reloaded with exact same Policy and MTU=1500.\n" +
          "Both Policy denied drops and >1450B gRPC stalls persist.",
        analysis:
          "Unhelpful probe (+10 min MTTR): Restarting `cilium-agent` does not alter `CiliumNetworkPolicy` label selectors or Linux interface MTUs and risks brief datapath hiccups."
      },
      {
        id: "cilium-probe-coredns",
        label: "Check CoreDNS pod logs for payments-svc resolution errors",
        command: "kubectl -n kube-system logs deploy/coredns --tail=50",
        signal: "low",
        mttrDeltaMin: 5,
        simulatedEvidence:
          "# (Simulated evidence)\n" +
          "CoreDNS returns 10.96.44.12 for payments-svc.prod-pay.svc.cluster.local in 0.8 ms (NOERROR).",
        analysis:
          "Unhelpful probe (+5 min MTTR): DNS resolution already succeeded (`orders-api` connects on `/healthz`, and `orders-api-v2` sends TCP SYN straight to the resolved backend pod IP `10.244.2.40:8443`)."
      }
    ],
    stage3Hypotheses: [
      {
        id: "cilium-hyp-1",
        label: "Dual root cause: eBPF identity selector (`track: stable`) blocks `orders-api-v2` (`track: canary`), while `cilium_vxlan` MTU 1500 over a 1500-byte underlay causes 1550B VXLAN outer frames to blackhole.",
        isCorrect: true,
        feedback:
          "Verified by Stage 2 evidence: `cilium-dbg monitor` confirms `Policy denied` for identity `48102` (`track=canary`), and `ip -d link` + `tcpdump` prove 1550B VXLAN outer packets exceed the 1500B underlay MTU."
      },
      {
        id: "cilium-hyp-2",
        label: "kube-proxy iptables DNAT rules dropped port 8443 across nodes.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 2 evidence: packets already reached the backend pod IP `10.244.2.40:8443` and were explicitly evaluated by Cilium eBPF policy and VXLAN encapsulation."
      },
      {
        id: "cilium-hyp-3",
        label: "TLS certificate expiration on payments-svc gRPC endpoint.",
        isCorrect: false,
        feedback:
          "Disproved by Stage 2 evidence: `orders-api` `/healthz` succeeds over the same port and `orders-api-v2` is dropped at TCP `SYN` (`Policy denied`) before TLS even begins."
      }
    ],
    stage4Remediation: {
      actions: [
        {
          id: "cilium-act-safe",
          label: "Update `CiliumNetworkPolicy` `fromEndpoints` to authorize the approved canary selector (or scoped `app: orders-api` + version list) AND set Cilium `tunnel-mtu` / Helm `mtu: 1450` (or enable underlay jumbo MTU >= 1550 consistently).",
          isSafe: true,
          feedback:
            "Correct deterministic fix: preserves zero-trust identity-based eBPF enforcement while matching the 50-byte VXLAN encapsulation budget cleanly."
        },
        {
          id: "cilium-act-allowall",
          label: "Delete the `CiliumNetworkPolicy` in `prod-pay` so all cluster pods can access `payments-svc`.",
          isSafe: false,
          feedback:
            "Violates constraint: removes all L3/L4 segmentation around payment services and still leaves the 1500B VXLAN MTU blackhole unresolved."
        },
        {
          id: "cilium-act-native-no-route",
          label: "Flip `routing-mode: native` blindly without checking VPC/underlay pod-CIDR routing.",
          isSafe: false,
          feedback:
            "High outage risk: without BGP or cloud VPC native pod-CIDR routes programmed on the underlay, switching away from VXLAN instantly breaks all cross-node pod traffic."
        }
      ],
      preconditions: [
        "Export existing `CiliumNetworkPolicy` YAML and `cilium-config` ConfigMap (`kubectl -n kube-system get cm cilium-config -o yaml > cilium-config-bak.yaml`).",
        "Verify underlay switch/NIC MTU path end-to-end (`ping -M do -s 1472 <node2-ip>`) before choosing `1450` overlay MTU vs `1550+` underlay jumbo.",
        "Confirm canary deployment `orders-api-v2` is authorized in change ticket."
      ],
      riskWarning:
        "Changing Cilium MTU (`cilium-config`) requires controlled rolling restart of `cilium-agent` and newly scheduled workload pods (`kubectl rollout restart`) so pod veth interfaces inherit the corrected `1450` MTU.",
      fixCommands:
        "# Remediation template (lab-validated; apply via GitOps/Helm in production)\n" +
        "# 1. Scoped CiliumNetworkPolicy update allowing stable and canary identities on tcp/8443:\n" +
        "kubectl apply -f - <<'EOF'\n" +
        "apiVersion: cilium.io/v2\n" +
        "kind: CiliumNetworkPolicy\n" +
        "metadata:\n" +
        "  name: allow-orders-to-payments\n" +
        "  namespace: prod-pay\n" +
        "spec:\n" +
        "  endpointSelector:\n" +
        "    matchLabels:\n" +
        "      app: payments-svc\n" +
        "  ingress:\n" +
        "  - fromEndpoints:\n" +
        "    - matchLabels:\n" +
        "        io.kubernetes.pod.namespace: prod-app\n" +
        "        app: orders-api\n" +
        "      matchExpressions:\n" +
        "      - { key: track, operator: In, values: [stable, canary] }\n" +
        "    toPorts:\n" +
        "    - ports:\n" +
        "      - port: \"8443\"\n" +
        "        protocol: TCP\n" +
        "EOF\n" +
        "# 2. Align Cilium MTU to 1450 for 1500B underlay (Helm: --set mtu=1450) and roll affected pods.",
      rollbackCommands:
        "# Deterministic rollback to prior policy & Cilium ConfigMap backup:\n" +
        "kubectl apply -f allow-orders-to-payments-prev.yaml\n" +
        "kubectl apply -f cilium-config-bak.yaml\n" +
        "kubectl -n kube-system rollout restart ds/cilium",
      verificationOutput:
        "# (Simulated evidence)\n" +
        "> ip -d link show dev cilium_vxlan\n" +
        "5: cilium_vxlan: <BROADCAST,MULTICAST,UP> mtu 1450\n" +
        "> cilium-dbg monitor --type drop --related-to <ep-id>\n" +
        "(0 Policy denied drops; 0 MTU drops during 64KB gRPC batch payload test from orders-api-v2 -> payments-svc:8443)",
      preventionSummary:
        "Validate label selectors in CI with `cilium policy validate` + Hubble flow assertions on every canary rollout, and enforce automated pod-to-pod cross-node PMTUD/MTU probes (`1422B` ICMP payload / `1450B` IP) in cluster readiness checks."
    }
  }
];
