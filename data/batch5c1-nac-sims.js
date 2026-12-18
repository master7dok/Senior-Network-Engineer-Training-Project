// Batch 5C.1: +30 Offline 4-Stage Cisco ISE, NAC, 802.1X, TrustSec & MACsec Troubleshooting Simulator Scenarios (Scenarios 96-125, Total 125).
// Simulated evidence only; preserves 100% offline file:// compatibility.
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);

  const PREVENTION_SUMMARIES = {
    'nac-sim-aaa-missing':
      'Include `aaa new-model`, `dot1x system-auth-control`, `aaa authentication dot1x default`, and `aaa authorization network default` in every Catalyst 9000 baseline template, and gate onboarding with automated `show dot1x all` + `show authentication sessions` CI assertions.',
    'nac-sim-shared-secret':
      'Manage RADIUS/CoA shared secrets via secrets-vault automation (Vault/Ansible) pushed identically to both ISE Network Devices and IOS-XE `radius server` + `dynamic-author` stanzas, and monitor `Bad Authenticators` / ISE `11011` alerts.',
    'nac-sim-src-intf-vrf':
      'Standardize RADIUS management sourcing (`ip radius source-interface Loopback0` in global routing or explicit `ip vrf forwarding Mgmt-vrf` inside `aaa group server radius`) and validate source reachability with `test aaa` before enabling closed 802.1X.',
    'nac-sim-nad-ip-mismatch':
      'Route campus switch management/RADIUS traffic to ISE without source NAT (or terminate across RadSec/IPsec with unique per-NAD identity) so packet source IP, `NAS-IP-Address`, and CoA return reachability stay 1:1 aligned.',
    'nac-sim-ntp-drift':
      'Enforce redundant authenticated NTP (`ntp server`) identically across ISE PAN/PSNs, AD Domain Controllers, and Catalyst NADs, monitoring clock offset (`< 1s` warning, `< 60s` critical) long before Kerberos `300s` skew thresholds break AD/TLS.',
    'nac-sim-eap-cert-expired':
      'Monitor ISE EAP Authentication certificates at `90/60/30` days before expiry, renew with full SAN + Server Auth EKU from your stable Enterprise Root/Sub-CA chain, and verify Intune/Jamf/GPO root/server-name pinning before swapping the active EAP cert.',
    'nac-sim-ad-join-broken':
      'Allow AD Domain Controller RPC/Kerberos/LDAP/Netlogon ports cleanly from every PSN, monitor ISE `AD Runtime Diagnostics` machine-account secure channel health daily, and automate pre-expiry machine password checks.',
    'nac-sim-peap-cred-guard':
      'Retire PEAP-MSCHAPv2 across Windows 11 Credential Guard fleets in favor of certificate-based **EAP-TLS** or **TEAP (RFC 9930 / historical RFC 7170)** with machine + user certificates deployed via Intune SCEP/EST or AD CS auto-enrollment (never weaken `LsaCfgFlags=0`).',
    'nac-sim-eaptls-san-eku':
      'Standardize AD CS / Intune SCEP templates with explicit `Client Authentication (1.3.6.1.5.5.7.3.2)` EKU, exact AD-matched SAN `UPN`/`dNSName`, and ISE Certificate Authentication Profile `Subject Alternative Name` mapping.',
    'nac-sim-crl-ocsp-outage':
      'Deploy load-balanced highly available `http://` CDP/OCSP responders with monitored `NextUpdate` horizons, enable ISE CRL cache auto-retry, and verify standby CDP fallback URLs during PKI drills.',
    'nac-sim-policy-set-miss':
      'Organize Catalyst switches consistently inside ISE Network Device Groups (`Location` / `Device Type`) during commissioning, keep Policy Set entry conditions deterministic (`NAD Group` + `Wired_802.1X`), and test canary ports in `Monitor Mode` before cutover.',
    'nac-sim-rule-shadowing':
      'Order ISE Authorization Rules strictly from most-specific (`Identity Group` / `Certificate` / `OT-PLC Profile`) to broadest (`MAB-Fallback`), never placing catch-all allow rules above narrow asset isolation policies.',
    'nac-sim-dacl-syntax-miss':
      'Validate every ISE Downloadable ACL via the ISE GUI `Check Syntax` parser (and uppercase protocol/ACE rules without hostmask typos) in a canary Monitor Mode port before pushing to production authorization profiles.',
    'nac-sim-dyn-vlan-missing':
      'Synchronize campus VLAN databases and trunk `switchport trunk allowed vlan` lists via Ansible/Catalyst Center before assigning dynamic `Tunnel-Private-Group-ID` VLAN names/IDs in ISE Authorization Profiles.',
    'nac-sim-mab-no-probe':
      'Enable `ip helper-address <ISE-PSN-IP>` on client SVIs, `device-sensor accounting` + `radius-server vsa send accounting` on Catalyst access switches, and verify ISE Profiling + CoA triggers during printer/camera onboarding.',
    'nac-sim-cwa-acl-loop':
      'Start every CWA `Redirect ACL` with explicit `deny` rules for DHCP (`67/68`), DNS (`53`), and ISE Portal VIP (`8443`/`8444`)—remembering `deny` means DO NOT REDIRECT—followed by `permit tcp any any eq www 443`.',
    'nac-sim-coa-snat-fail':
      'Preserve original NAD source IPs through RADIUS load balancers (DSR/nPath or inline gateway routing with zero SNAT) AND list every individual ISE PSN IP under `aaa server radius dynamic-author` (`port 3799`).',
    'nac-sim-psn-closed-blackout':
      'Never deploy IBNS 2.0 `access-session closed` without `event server-unreachable` (`Critical Auth` Data/Voice `service-template`s) AND `event server-alive reinitialize` alongside aggressive `dead-criteria` + `automate-tester`.',
    'nac-sim-macsec-mka-mtu':
      'Manage switch-to-switch MKA `key-chain` CKN/CAK keys via deterministic templates (`key-id` hex length + matching cipher suite) and ensure physical/transport path MTU >= `1532B` (`mtu 9100` campus uplinks) for 32-byte SecTAG+ICV overhead.',
    'nac-sim-host-macsec-hub':
      'Enforce `1:1` direct port-to-endpoint cabling for `802.1AE` host-facing MACsec (`must-secure`), audit closets for unauthorized desk switches via CDP/LLDP/multi-MAC counters, and deploy managed MACsec switches where port expansion is unavoidable.',
    'nac-sim-cts-cmd-strip':
      'Enable `cts manual -> propagate sgt` uniformly on every campus trunk and inter-switch link along the TrustSec path (never leaving legacy non-CTS L2 switches inline where CMD `0x8909` frames are stripped).',
    'nac-sim-sxp-speaker-fail':
      'Standardize matching `SXP version` (`v4`), shared `SXP password`, deterministic source IPs, and firewall `TCP/64999` permits between ISE PSNs and Core/Firewall SXP listeners, verifying `On` state in `show cts sxp connections`.',
    'nac-sim-sgacl-tcam-full':
      'Audit hardware `RBACL`/`Security ACL` TCAM ceilings on UADP 2.0 Mini (`C9200L`) switches before deploying large TrustSec matrices, and scope ISE policy downloads strictly to locally active SGTs.',
    'nac-sim-radsec-tls-fail':
      'Enroll Catalyst switches onto the same Enterprise PKI CA trusted by ISE RadSec (`TCP/2083`), verify `Server Auth` + `Client Auth` EKUs and matching SAN hostnames, and validate RadSec state before retiring UDP `1812/1813`.',
    'nac-sim-phone-multi-domain':
      'Standardize `authentication host-mode multi-domain` alongside `switchport voice vlan` and `switchport access vlan` on every IP-Phone + PC access port, reserving `single-host` strictly for isolated single-device ports.',
    'nac-sim-silent-ot-plc':
      'Configure IBNS 2.0 `mab` priority ahead of `dot1x` (or tight `dot1x` `tx-period 5` / `max-req 1`) plus `control-direction in` (`Wake-on-LAN`/ARP probe) and `inactivity-timer` governance for silent OT/PLC devices.',
    'nac-sim-random-mac-laa':
      'Authenticate managed endpoints via `802.1X` EAP-TLS (decoupling identity from MAC), enable ISE Randomized MAC (`LAA` bit) detection rules, and steer unmanaged LAA devices cleanly to Guest/BYOD onboarding without polluting static MAB tables.',
    'nac-sim-pan-sync-stale':
      'Monitor ISE Deployment Replication status (`TCP 12001`/`1521`/`8905`) and `/opt` disk utilization continuously, and execute controlled `Manual Sync` from Primary PAN whenever a remote PSN lags behind.',
    'nac-sim-byod-hsts-portal':
      'Serve ISE BYOD/Guest captive portals (`TCP/8443`) using a publicly trusted TLS certificate matching the portal FQDN, leverage `RFC 8910` DHCP Option `114` / HTTP triggers cleanly, and avoid HSTS-pinned HTTPS domains as initial captive probes.',
    'nac-sim-posture-coa-bounce':
      'Use **CoA Reauthenticate** (not `Port Bounce`) for post-posture authorization transitions on multi-domain VoIP or VDI ports so compliant endpoints upgrade cleanly without tearing down active calls or looping NIC state.'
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

  const batch5c1Part1 = [
    // 96. Switch AAA dot1x system-auth-control / aaa authorization network missing
    makeScenario({
      id: 'nac-sim-aaa-missing',
      title: 'Catalyst 9300 802.1X Stuck in Authc/Authz Fail: Missing Global `dot1x system-auth-control` & `aaa authorization network`',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4',
      stage1: {
        ticketSummary:
          'A newly staged IDF switch (`C9300-BLDG4-SW01`) was cut over overnight with IBNS 2.0 `access-session` port configs. This morning, zero laptops on `Gi1/0/1–48` can authenticate—some ports show no EAPoL exchange at all, while test MAB printers receive `Access-Accept` from ISE yet still drop traffic (`Authz Failed`).',
        reportedTopology:
          'Windows 11 Laptops + Printers -> `C9300-BLDG4-SW01` (`10.20.4.21`) -> Core `C9500` -> `ISE-PSN-01` (`10.50.10.11`).',
        initialConstraints:
          'Do not convert access ports to open `switchport access vlan` without AAA authentication. Preserve all existing interface IBNS 2.0 `service-policy type control subscriber` templates.'
      },
      stage2Probes: [
        {
          id: 'nac96-probe-dot1x-aaa',
          label: 'Inspect global `dot1x system-auth-control`, `aaa authorization network`, and port session state',
          command:
            'show dot1x all\nshow running-config | include aaa|dot1x system-auth-control\nshow authentication sessions interface GigabitEthernet1/0/12 details',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-BLDG4-SW01# show dot1x all\n' +
            'Sysauthcontrol              Disabled   <-- GLOBAL 802.1X DISABLED!\n' +
            'Dot1x Protocol Version            3\n\n' +
            'C9300-BLDG4-SW01# show running-config | include aaa|dot1x system-auth-control\n' +
            'aaa new-model\n' +
            'aaa authentication dot1x default group ISE-RAD-GRP\n' +
            '! MISSING: dot1x system-auth-control\n' +
            '! MISSING: aaa authorization network default group ISE-RAD-GRP\n\n' +
            'C9300-BLDG4-SW01# show authentication sessions interface Gi1/0/12 details\n' +
            '            Interface:  GigabitEthernet1/0/12\n' +
            '          MAC Address:  0050.5688.1a22 (MAB Printer)\n' +
            '               Status:  Unauthorized\n' +
            '      Method status:  mab (Authc Success -> Authz Failed: No AAA network authorization list!)',
          analysis:
            'High-signal hit: Two critical global prerequisites were omitted from the day-0 switch template: `dot1x system-auth-control` is `Disabled` (silently suppressing EAPoL processing on every port), AND `aaa authorization network default group ISE-RAD-GRP` is missing (causing MAB `Access-Accept` attributes from ISE to fail local IOS-XE network authorization!).'
        },
        {
          id: 'nac96-probe-ise-livelogs',
          label: 'Correlate Cisco ISE RADIUS Live Logs for switch `10.20.4.21`',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs (Filter: NAS-IP-Address == 10.20.4.21)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '10:02:11 UTC | 00:50:56:88:1a:22 | MAB       | Passed | AuthZ: Permit_Printers (dACL + VLAN 130) | NAD: 10.20.4.21\n' +
            '10:02:15 UTC | (0 EAPoL / 802.1X packets ever received from any Gi1/0/x laptop on 10.20.4.21)',
          analysis:
            'High-signal confirmation: ISE receives zero 802.1X requests (because `Sysauthcontrol` is `Disabled`) while actively sending `Access-Accept` for MAB printers—proving RADIUS transport/secrets work and the break is local IOS-XE global `dot1x` & `aaa authorization network` configuration.'
        },
        {
          id: 'nac96-probe-wired-autoconfig',
          label: 'Check Windows 11 `dot3svc` Wired AutoConfig service on a single laptop',
          command: '# Windows PowerShell (Endpoint):\nGet-Service dot3svc | Format-Table Name, Status, StartType',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Name     Status   StartType\n' +
            '----     ------   ---------\n' +
            'dot3svc  Running  Automatic\n' +
            '# Endpoint is transmitting EAPOL-Start frames; switch drops them quietly because Sysauthcontrol is Disabled.',
          analysis:
            'Unhelpful probe (+7 min MTTR): All 48 ports across the new switch failed simultaneously, pointing to switch-wide global AAA/802.1X configuration rather than individual laptop supplicant services.'
        },
        {
          id: 'nac96-probe-shut-noshut',
          label: 'Bounce `Gi1/0/12` with `shutdown` / `no shutdown`',
          command: 'interface GigabitEthernet1/0/12\n shutdown\n no shutdown',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Port bounced; MAB re-runs, ISE returns Access-Accept, switch immediately logs Authz Failed again.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Bouncing the interface restarts the same broken IBNS 2.0 session flow while `aaa authorization network default` remains unconfigured.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac96-hyp-1',
          label: 'Global `dot1x system-auth-control` and `aaa authorization network default group ISE-RAD-GRP` are missing from `C9300-BLDG4-SW01`, blocking all EAPoL 802.1X sessions and failing post-Accept MAB authorization.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `show dot1x all` shows `Sysauthcontrol Disabled`, `show run` lacks both global lines, and ISE Live Logs show `Passed` for MAB while the switch rejects authorization locally.'
        },
        {
          id: 'nac96-hyp-2',
          label: 'RADIUS shared secret mismatch between `C9300-BLDG4-SW01` and `ISE-PSN-01` drops all packets.',
          isCorrect: false,
          feedback:
            'Disproved: ISE Live Logs clearly show MAB `Access-Accept` exchanges passing authentication cleanly from `10.20.4.21`.'
        },
        {
          id: 'nac96-hyp-3',
          label: 'Windows 11 Group Policy disabled `dot3svc` and corrupted machine certificates overnight.',
          isCorrect: false,
          feedback:
            'Disproved: `dot3svc` is `Running` and ISE never received any EAPoL packets from the switch because global `Sysauthcontrol` was disabled.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac96-act-safe',
            label: 'Configure global `dot1x system-auth-control`, `aaa authorization network default group ISE-RAD-GRP`, and `aaa accounting dot1x default start-stop group ISE-RAD-GRP` on `C9300-BLDG4-SW01`, then trigger `clear authentication sessions` so endpoints authenticate and authorize cleanly.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: enables global 802.1X EAPoL processing and binds IOS-XE network authorization to the ISE RADIUS server group without bypassing NAC.'
          },
          {
            id: 'nac96-act-open-vlan',
            label: 'Remove IBNS 2.0 `service-policy type control subscriber` from `Gi1/0/1-48` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: strips all 802.1X/MAB access control and leaves building 4 completely unauthenticated.'
          },
          {
            id: 'nac96-act-local-authz',
            label: 'Set `aaa authorization network default local` instead of `group ISE-RAD-GRP`.',
            isSafe: false,
            feedback:
              'Breaks ISE authorization: `local` ignores RADIUS `Access-Accept` attributes (dACLs, dynamic VLANs, SGTs) returned by ISE.'
          }
        ],
        preconditions: [
          'Verify `aaa group server radius ISE-RAD-GRP` already points to reachable `ISE-PSN-01`/`02` servers with valid secrets.',
          'Take a running configuration snapshot (`archive config`) before modifying global AAA lists; ensure an active console/OOB session remains open during AAA edits.'
        ],
        riskWarning:
          'Never edit global `aaa authentication login` or `aaa authorization exec` lines blindly alongside `aaa authorization network`—always keep an established VTY/console session open until verified.',
        fixCommands:
          'configure terminal\n' +
          ' dot1x system-auth-control\n' +
          ' aaa authentication dot1x default group ISE-RAD-GRP\n' +
          ' aaa authorization network default group ISE-RAD-GRP\n' +
          ' aaa accounting dot1x default start-stop group ISE-RAD-GRP\n' +
          'end\n' +
          'clear authentication sessions\n' +
          'show dot1x all\n' +
          'show authentication sessions',
        rollbackCommands:
          'configure terminal\n' +
          ' no dot1x system-auth-control\n' +
          ' no aaa authorization network default group ISE-RAD-GRP\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-BLDG4-SW01# show dot1x all | include Sysauthcontrol\n' +
          'Sysauthcontrol              Enabled\n' +
          'C9300-BLDG4-SW01# show authentication sessions\n' +
          'Interface   MAC Address     Method  Domain  Status  Session ID\n' +
          'Gi1/0/12    0050.5688.1a22  mab     DATA    Auth    0A14041500000021004B1100\n' +
          'Gi1/0/14    a4bb.6d12.9901  dot1x   DATA    Auth    0A14041500000022004B12F0'
      }
    }),

    // 97. Wrong RADIUS shared secret mismatch NAD vs ISE
    makeScenario({
      id: 'nac-sim-shared-secret',
      title: 'RADIUS Shared Secret Mismatch Between Catalyst 9300 NAD & Cisco ISE PSN',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE 17.12 RADIUS / ISE 3.4',
      stage1: {
        ticketSummary:
          'Right after a credential rotation change window on `C9300-FL2-SW03` (`10.20.2.13`), every wired 802.1X and MAB user fails to get network access. The switch marks both `ISE-PSN-01` and `ISE-PSN-02` as `DEAD` within 15 seconds of boot/reauth.',
        reportedTopology:
          'Wired Endpoints -> `C9300-FL2-SW03` (`Loopback0 10.20.2.13`) -> `ISE-PSN-01` (`10.50.10.11`) & `ISE-PSN-02` (`10.50.10.12`).',
        initialConstraints:
          'Do not revert ports to unauthenticated access or delete `ISE-PSN-01`/`02` from the ISE Network Devices group used by 40 other healthy switches.'
      },
      stage2Probes: [
        {
          id: 'nac97-probe-ise-logs',
          label: 'Inspect Cisco ISE Live Logs and `RADIUS Dropped Packets` failure reasons for `10.20.2.13`',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs & Operations > Reports > Diagnostics > RADIUS Authentication Troubleshooting',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log (ISE-PSN-01):\n' +
            '  Event: 11011 RADIUS packet contains invalid Message-Authenticator\n' +
            '  Detail: 5405 RADIUS request dropped due to invalid shared secret from NAD 10.20.2.13 (C9300-FL2-SW03)\n' +
            '  Note: Other switches (10.20.2.11, 10.20.2.12) continue authenticating cleanly against ISE-PSN-01.',
          analysis:
            'High-signal hit: ISE error `11011` / `5405` specifically indicates the HMAC-MD5 `Message-Authenticator` (`Attr 80`) inside incoming `Access-Request` frames from `10.20.2.13` failed verification against the RADIUS shared secret stored in ISE Network Device `C9300-FL2-SW03`.'
        },
        {
          id: 'nac97-probe-switch-stats',
          label: 'Check `show radius statistics`, `show aaa servers`, and `test aaa` on `C9300-FL2-SW03`',
          command:
            'show aaa servers\nshow radius statistics\ntest aaa group ISE-RAD-GRP probe-user <LAB_TEST_PW> new-code',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-FL2-SW03# show aaa servers\n' +
            'RADIUS: id 1, host 10.50.10.11, State: DEAD (Quarantined) | Timeout count: 42\n' +
            'RADIUS: id 2, host 10.50.10.12, State: DEAD (Quarantined) | Timeout count: 41\n\n' +
            'C9300-FL2-SW03# show radius statistics\n' +
            'Access-Requests: 166 | Retransmits: 124 | Malformed/Bad Authenticators: 0 | Timeouts: 166\n' +
            '! Because ISE silently drops invalid Message-Authenticator packets (RFC 2865/3579), switch times out and marks PSNs DEAD!',
          analysis:
            'High-signal hit: Confirms why the switch marks both PSNs `DEAD`—per RFC 3579, ISE silently drops RADIUS packets failing `Message-Authenticator` verification instead of sending `Access-Reject`, causing switch retransmit timeouts until `dead-criteria` trips.'
        },
        {
          id: 'nac97-probe-icmp-ping',
          label: 'Ping `ISE-PSN-01` (`10.50.10.11`) from `Loopback0` on `C9300-FL2-SW03`',
          command: 'ping 10.50.10.11 source Loopback0 repeat 5',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms',
          analysis:
            'Unhelpful probe (+6 min MTTR): L3 reachability from `Loopback0` is clean; silent drops occur inside ISE RADIUS validation (`UDP 1812`) due to mismatched shared secret.'
        },
        {
          id: 'nac97-probe-eap-tls-cert',
          label: 'Inspect workstation EAP-TLS client certificate chain in Windows `certlm.msc`',
          command: '# Windows PowerShell:\nGet-ChildItem Cert:\\LocalMachine\\My | Select-Object Subject, NotAfter',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CN=ws-fl2-09.corp.example | NotAfter: 2027-08-15 (Valid)',
          analysis:
            'Unhelpful probe (+8 min MTTR): Even non-EAP MAB printers fail immediately, and ISE never starts an EAP session because the outer RADIUS `Access-Request` is dropped before EAP inspection.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac97-hyp-1',
          label: 'The RADIUS shared secret on `C9300-FL2-SW03` (`radius server` & `dynamic-author`) does not match the ISE Network Device `10.20.2.13` secret, causing ISE to drop requests (`11011`) and the switch to quarantine both PSNs as `DEAD`.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: ISE logs `11011 invalid Message-Authenticator` / `5405 invalid shared secret` exclusively for `10.20.2.13`, and switch `Access-Requests` time out silently.'
        },
        {
          id: 'nac97-hyp-2',
          label: 'A campus firewall between Floor 2 and DC blocks `UDP 1812` from `10.20.2.13`.',
          isCorrect: false,
          feedback:
            'Disproved: ISE actually received the `UDP 1812` packets from `10.20.2.13` and explicitly logged `11011` / `5405` shared secret failures.'
        },
        {
          id: 'nac97-hyp-3',
          label: 'Both `ISE-PSN-01` and `ISE-PSN-02` RADIUS services crashed simultaneously.',
          isCorrect: false,
          feedback:
            'Disproved: neighboring switches (`10.20.2.11`, `10.20.2.12`) are authenticating cleanly against the exact same PSNs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac97-act-safe',
            label: 'Synchronize the approved rotated RADIUS shared secret identically in ISE (`Administration > Network Resources > Network Devices > C9300-FL2-SW03`) AND on `C9300-FL2-SW03` (`radius server` + `aaa server radius dynamic-author`), avoiding special shell characters (`?`/` `) that CLI parsers misinterpret, then verify with `test aaa`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: aligns HMAC-MD5 `Message-Authenticator` calculation across both auth (`1812`) and CoA (`3799`/`1700`) channels immediately.'
          },
          {
            id: 'nac97-act-disable-msg-auth',
            label: 'Disable `Message-Authenticator` checking globally in ISE RADIUS settings.',
            isSafe: false,
            feedback:
              'Dangerous & ineffective: violates RFC 3579 / BlastRADIUS security protections and still fails `User-Password` / `MPPE` attribute decryption with a mismatched secret.'
          },
          {
            id: 'nac97-act-wildcard-nad',
            label: 'Create an `0.0.0.0/0` wildcard ISE Network Device entry with a fallback blank secret.',
            isSafe: false,
            feedback:
              'Severe security risk: never deploy wildcard `0.0.0.0/0` NAD objects in production, and the specific `10.20.2.13` NAD entry still takes precedence over a broader subnet.'
          }
        ],
        preconditions: [
          'Retrieve the exact target secret from the enterprise vault; check for IOS-XE CLI parser hazards (leading/trailing spaces or unescaped `?`).',
          'Remember to update BOTH `radius server <name>` `key` AND `aaa server radius dynamic-author -> client ... server-key` so CoA doesn’t silently break next.'
        ],
        riskWarning:
          'Typing `?` directly into IOS-XE CLI triggers contextual help unless escaped with `Ctrl+V` (or avoided in vault password policy); mismatched `key` vs `dynamic-author` leaves auth working while CoA fails silently.',
        fixCommands:
          '! On C9300-FL2-SW03 (apply synchronized vault secret):\n' +
          'configure terminal\n' +
          ' radius server ISE-PSN-01\n' +
          '  key 0 <SYNCED_VAULT_SECRET>\n' +
          ' radius server ISE-PSN-02\n' +
          '  key 0 <SYNCED_VAULT_SECRET>\n' +
          ' aaa server radius dynamic-author\n' +
          '  client 10.50.10.11 server-key 0 <SYNCED_VAULT_SECRET>\n' +
          '  client 10.50.10.12 server-key 0 <SYNCED_VAULT_SECRET>\n' +
          'end\n' +
          'clear aaa servers\n' +
          'test aaa group ISE-RAD-GRP probe-user <LAB_TEST_PW> new-code',
        rollbackCommands:
          '! Revert to prior pre-change secret on C9300-FL2-SW03 if ISE NAD entry uses prior secret:\n' +
          'configure terminal\n' +
          ' radius server ISE-PSN-01\n' +
          '  key 0 <PRIOR_VAULT_SECRET>\n' +
          ' radius server ISE-PSN-02\n' +
          '  key 0 <PRIOR_VAULT_SECRET>\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-FL2-SW03# show aaa servers | include host|State\n' +
          'RADIUS: id 1, host 10.50.10.11, State: ALIVE\n' +
          'RADIUS: id 2, host 10.50.10.12, State: ALIVE\n' +
          'C9300-FL2-SW03# test aaa group ISE-RAD-GRP probe-user <LAB_TEST_PW> new-code\n' +
          'User successfully authenticated'
      }
    }),

    // 98. Wrong ip radius source-interface / Mgmt-VRF routing mismatch
    makeScenario({
      id: 'nac-sim-src-intf-vrf',
      title: 'RADIUS Sourcing & `Mgmt-vrf` Routing Mismatch Prevents Catalyst Switch from Reaching ISE',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 VRF / RADIUS',
      stage1: {
        ticketSummary:
          'A remote site `C9300-BR7-SW01` reaches `ISE-PSN-01` (`10.50.10.11`) cleanly when pinging from `VRF Mgmt-vrf` (`Gi0/0`), yet all 802.1X/MAB sessions fail and `ISE-PSN-01` appears `DEAD` immediately.',
        reportedTopology:
          'Switch OOB `Gi0/0` (`10.77.0.15/24` in `vrf forwarding Mgmt-vrf`) -> OOB WAN Gateway `10.77.0.1` -> `ISE-PSN-01` (`10.50.10.11`); Campus data SVIs (`10.77.10.1` in global table) have no route to `10.50.10.11`.',
        initialConstraints:
          'Keep RADIUS traffic inside `Mgmt-vrf` (out-of-band management network); do not leak `10.50.10.0/24` into the unauthenticated branch user global routing table.'
      },
      stage2Probes: [
        {
          id: 'nac98-probe-aaa-vrf',
          label: 'Inspect `aaa group server radius`, `ip radius source-interface`, and VRF routing tables',
          command:
            'show running-config | section aaa group server radius|ip radius source-interface\nshow ip route 10.50.10.11\nshow ip route vrf Mgmt-vrf 10.50.10.11',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-BR7-SW01# show running-config | section aaa group server radius|ip radius\n' +
            'aaa group server radius ISE-RAD-GRP\n' +
            ' server name ISE-PSN-01\n' +
            ' ! MISSING: ip vrf forwarding Mgmt-vrf\n' +
            ' ! MISSING: ip radius source-interface GigabitEthernet0/0 (or inside server group!)\n' +
            'ip radius source-interface Loopback0   <-- Loopback0 is in GLOBAL table (no route to 10.50.10.11)!\n\n' +
            'C9300-BR7-SW01# show ip route 10.50.10.11\n' +
            '% Subnet not in table\n' +
            'C9300-BR7-SW01# show ip route vrf Mgmt-vrf 10.50.10.11\n' +
            'Routing entry for 10.50.10.0/24 via 10.77.0.1, GigabitEthernet0/0',
          analysis:
            'High-signal hit: `aaa group server radius ISE-RAD-GRP` defaults to the **global** routing table and global `ip radius source-interface Loopback0`, where `10.50.10.11` is unreachable! Meanwhile, the actual reachable route exists inside `vrf Mgmt-vrf` via `GigabitEthernet0/0` (`10.77.0.15`).'
        },
        {
          id: 'nac98-probe-debug-radius',
          label: 'Run `debug radius` + `test aaa` while verifying ISE Live Logs for `10.77.0.15`',
          command:
            'test aaa group ISE-RAD-GRP probe-user <LAB_TEST_PW> new-code\n# ISE Live Logs filter: 10.77.0.15 OR 10.77.10.1',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-BR7-SW01# test aaa group ISE-RAD-GRP probe-user <LAB_TEST_PW> new-code\n' +
            '%RADIUS-3-ALLDEADSERVER: No active radius servers found in group ISE-RAD-GRP (Global VRF lookup failed).\n' +
            'ISE Live Logs: 0 packets ever arrived from 10.77.0.15 or Loopback0.',
          analysis:
            'High-signal confirmation: Confirms zero RADIUS packets even leave the switch because global VRF route lookup for `10.50.10.11` fails before encapsulation.'
        },
        {
          id: 'nac98-probe-port-policy',
          label: 'Inspect `policy-map type control subscriber` on `Gi1/0/5`',
          command: 'show policy-map type control subscriber ISE_DOT1X_MAB',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Policy Map ISE_DOT1X_MAB matches standard IBNS 2.0 template identical to working sites.',
          analysis:
            'Unhelpful probe (+6 min MTTR): IBNS 2.0 policy execution already hands off to AAA (`ISE-RAD-GRP`), which fails immediately due to VRF/source-interface mismatch.'
        },
        {
          id: 'nac98-probe-ise-cert',
          label: 'Inspect ISE EAP TLS certificate expiration on `ISE-PSN-01`',
          command: '# ISE GUI: Administration > System > Certificates > System Certificates',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE-PSN-01 EAP certificate valid through 2027-11-30.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Zero RADIUS packets are reaching `ISE-PSN-01` from `C9300-BR7-SW01`; certificates play no role when IP routing in the wrong VRF drops `UDP 1812` locally.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac98-hyp-1',
          label: '`aaa group server radius ISE-RAD-GRP` lacks `ip vrf forwarding Mgmt-vrf` and `ip radius source-interface GigabitEthernet0/0` (it uses global `Loopback0`), so RADIUS packets fail route lookup instead of exiting `Mgmt-vrf`.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `10.50.10.11` is reachable strictly in `vrf Mgmt-vrf`, while `ISE-RAD-GRP` runs in global VRF.'
        },
        {
          id: 'nac98-hyp-2',
          label: 'ISE Network Device `C9300-BR7-SW01` has a wrong RADIUS shared secret.',
          isCorrect: false,
          feedback:
            'Disproved: ISE Live Logs show zero packets ever reaching `ISE-PSN-01` because the switch fails global VRF route lookup locally.'
        },
        {
          id: 'nac98-hyp-3',
          label: 'The branch WAN ISP blocks `UDP 1812` inside `Mgmt-vrf`.',
          isCorrect: false,
          feedback:
            'Disproved: the switch never even sent packets into `Mgmt-vrf`; `ISE-RAD-GRP` was bound to the global table.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac98-act-safe',
            label: 'Add `ip vrf forwarding Mgmt-vrf` and `ip radius source-interface GigabitEthernet0/0` inside `aaa group server radius ISE-RAD-GRP` (plus `vrf Mgmt-vrf` on `dynamic-author` if CoA traverses `Mgmt-vrf`), and register `10.77.0.15` (`Gi0/0`) as the NAD IP in ISE.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: keeps `ISE-RAD-GRP` traffic strictly inside `Mgmt-vrf` sourced deterministically from `Gi0/0` (`10.77.0.15`) without touching the global user routing table.'
          },
          {
            id: 'nac98-act-leak-global',
            label: 'Leak `10.50.10.0/24` and default routes into the global unauthenticated campus VRF.',
            isSafe: false,
            feedback:
              'Violates constraint: exposes OOB ISE management subnet directly to unauthenticated edge access VLANs.'
          },
          {
            id: 'nac98-act-remove-src',
            label: 'Delete `ip radius source-interface Loopback0` without adding `ip vrf forwarding Mgmt-vrf`.',
            isSafe: false,
            feedback:
              'Ineffective: `ISE-RAD-GRP` still looks up `10.50.10.11` in the global routing table and fails.'
          }
        ],
        preconditions: [
          'Verify `Gi0/0` (`10.77.0.15`) is registered as the NAD IP in Cisco ISE `Network Devices`.',
          'Confirm `Mgmt-vrf` static route `ip route vrf Mgmt-vrf 10.50.10.0 255.255.255.0 10.77.0.1` is persistent and `Gi0/0` link stays Up.'
        ],
        riskWarning:
          'IOS-XE `Mgmt-vrf` (`Gi0/0`) is single-homed without LACP redundancy on a standalone switch; for StackWise switches verify `Gi0/0` active-member behavior or prefer a dedicated in-band routed `MGMT` VRF over redundant uplinks.',
        fixCommands:
          'configure terminal\n' +
          ' aaa group server radius ISE-RAD-GRP\n' +
          '  ip vrf forwarding Mgmt-vrf\n' +
          '  ip radius source-interface GigabitEthernet0/0\n' +
          ' aaa server radius dynamic-author\n' +
          '  vrf Mgmt-vrf\n' +
          '  client 10.50.10.11 server-key 0 <SYNCED_VAULT_SECRET>\n' +
          '  port 3799\n' +
          'end\n' +
          'clear aaa servers\n' +
          'test aaa group ISE-RAD-GRP probe-user <LAB_TEST_PW> new-code',
        rollbackCommands:
          'configure terminal\n' +
          ' aaa group server radius ISE-RAD-GRP\n' +
          '  no ip vrf forwarding Mgmt-vrf\n' +
          '  no ip radius source-interface GigabitEthernet0/0\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-BR7-SW01# show aaa servers | include host|State\n' +
          'RADIUS: id 1, host 10.50.10.11, State: ALIVE (vrf: Mgmt-vrf, src: 10.77.0.15)\n' +
          'C9300-BR7-SW01# test aaa group ISE-RAD-GRP probe-user <LAB_TEST_PW> new-code\n' +
          'User successfully authenticated'
      }
    }),

    // 99. NAD IP mismatch behind asymmetric NAT/firewall
    makeScenario({
      id: 'nac-sim-nad-ip-mismatch',
      title: 'NAD IP Mismatch Behind Asymmetric Firewall NAT Drops All Branch 802.1X Requests',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9200 IOS-XE 17.12 / Firewall NAT / ISE 3.4',
      stage1: {
        ticketSummary:
          'After migrating regional clinic `CLINIC-09` onto an internet VPN firewall (`10.90.0.1`), `C9200-CL09-SW01` (`10.90.9.5`) can reach `ISE-PSN-01`, yet all 802.1X/MAB attempts fail immediately in ISE while CoA never reaches the switch.',
        reportedTopology:
          '`C9200-CL09-SW01` (`Loopback0 10.90.9.5`) -> Clinic Edge Firewall (NAT Pool `172.31.250.9`) -> DC IPsec Hub -> `ISE-PSN-01` (`10.50.10.11`). ISE NAD list registers `10.90.9.5`.',
        initialConstraints:
          'Do not convert `C9200-CL09-SW01` to unauthenticated open access or open `0.0.0.0/0` wildcard NADs in ISE.'
      },
      stage2Probes: [
        {
          id: 'nac99-probe-ise-nad-error',
          label: 'Inspect Cisco ISE Live Logs and `RADIUS Dropped Packets` for `10.90.9.5` vs `172.31.250.9`',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs & Operations > Reports > Diagnostics > RADIUS Errors',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log (ISE-PSN-01):\n' +
            '  Failure Reason: 11007 Could not locate Network Device or AAA Client\n' +
            '  Source IP (L3 Packet): 172.31.250.9   <-- Firewall NATed the RADIUS UDP 1812 packet!\n' +
            '  NAS-IP-Address (Attr 4): 10.90.9.5   <-- Inner RADIUS payload still says 10.90.9.5!\n' +
            '  ISE NAD Lookup: ISE matches Network Devices by outer L3 source IP (172.31.250.9), NOT Attribute 4!',
          analysis:
            'High-signal hit: Cisco ISE matches incoming RADIUS requests to a `Network Device` strictly using the **L3 IP source address** (`172.31.250.9`), NOT `NAS-IP-Address` (`10.90.9.5`). Because the clinic firewall applied Hide/Source NAT to the IPsec tunnel, ISE rejects every request with `11007 Could not locate Network Device`—and even if `172.31.250.9` were added, outbound CoA to `172.31.250.9` cannot reach the switch behind Hide NAT!'
        },
        {
          id: 'nac99-probe-fw-nat',
          label: 'Verify NAT translation table on Clinic Edge Firewall for `10.90.9.5 -> 10.50.10.11`',
          command:
            '# Clinic Firewall CLI:\nshow session all filter destination 10.50.10.11 destination-port 1812',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Session id 88412: src 10.90.9.5:1645 -> nat-src 172.31.250.9:49102 | dst 10.50.10.11:1812 | NAT Rule: Outbound-VPN-SNAT',
          analysis:
            'High-signal confirmation: The firewall `Outbound-VPN-SNAT` rule translates `10.90.9.5` into `172.31.250.9` before entering the DC IPsec tunnel.'
        },
        {
          id: 'nac99-probe-switch-key',
          label: 'Verify RADIUS shared secret on `C9200-CL09-SW01`',
          command: 'show running-config | section radius server',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'radius server ISE-PSN-01 address ipv4 10.50.10.11 key 7 ... (matches vault)',
          analysis:
            'Unhelpful probe (+6 min MTTR): ISE never even reaches shared-secret validation (`11011`) because it drops the packet first at `11007` (unknown NAD IP `172.31.250.9`).'
        },
        {
          id: 'nac99-probe-ad-health',
          label: 'Check Active Directory join status on `ISE-PSN-01`',
          command: '# ISE GUI: Administration > Identity Management > Active Directory > Test User',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AD domain controller connection healthy.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Other clinics authenticate normally; AD is never queried when NAD lookup fails (`11007`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac99-hyp-1',
          label: 'Clinic Edge Firewall source-NATs `10.90.9.5` to `172.31.250.9` across the VPN tunnel, causing ISE to drop requests with `11007 Could not locate Network Device` and breaking bidirectional CoA routing.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: ISE logs `11007` for packet source `172.31.250.9` while inner `NAS-IP-Address` is `10.90.9.5`, and firewall session table shows `Outbound-VPN-SNAT`.'
        },
        {
          id: 'nac99-hyp-2',
          label: 'Cisco ISE parses `NAS-IP-Address` (`Attr 4`) first and rejects RFC 1918 addresses over VPN.',
          isCorrect: false,
          feedback:
            'Disproved: ISE matches NAD objects strictly by outer IP packet source address, and RFC 1918 NAD IPs are standard across enterprise VPNs.'
        },
        {
          id: 'nac99-hyp-3',
          label: 'UDP fragmentation on IPsec tunnel drops `Access-Request` packets.',
          isCorrect: false,
          feedback:
            'Disproved: initial `Access-Request` packets are small (<300B) and clearly arrived at `ISE-PSN-01` triggering `11007`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac99-act-safe',
            label: 'Add a `No-NAT` (NAT exemption) rule on the Clinic Edge Firewall for branch management `10.90.9.0/24 <-> 10.50.10.0/24` across the IPsec tunnel (keeping `10.90.9.5` end-to-end routable for both `UDP 1812/1813` and inbound CoA `UDP 3799`), and verify `10.90.9.5` matches the ISE NAD.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: preserves end-to-end `10.90.9.5` NAD identity in ISE, enables inbound CoA `UDP 3799`, and avoids shared-pool NAT collisions.'
          },
          {
            id: 'nac99-act-add-nat-ip',
            label: 'Keep Hide NAT (`172.31.250.9`) and simply register `172.31.250.9` as the NAD IP in ISE.',
            isSafe: false,
            feedback:
              'Breaks CoA & multi-switch identity: hides multiple branch switches behind one NAT IP and blocks ISE-initiated CoA `UDP 3799` back to `10.90.9.5`.'
          },
          {
            id: 'nac99-act-set-nas-ip',
            label: 'Change `ip radius source-interface` on the switch without fixing firewall NAT.',
            isSafe: false,
            feedback:
              'Ineffective: `Outbound-VPN-SNAT` on the firewall still rewrites whatever source IP exits toward `10.50.10.11`.'
          }
        ],
        preconditions: [
          'Confirm DC IPsec VPN Phase 2 proxy-IDs / routing include `10.90.9.0/24 <-> 10.50.10.0/24` without overlapping subnets.',
          'Verify firewall Security Policy permits `10.90.9.5 -> 10.50.10.11/12` (`UDP 1812-1813`) and inbound `10.50.10.11/12 -> 10.90.9.5` (`UDP 3799`).'
        ],
        riskWarning:
          'Modifying NAT exemption rules on a live firewall only affects new sessions unless existing UDP state entries (`10.90.9.5 -> 10.50.10.11`) are cleared after commit.',
        fixCommands:
          '! Clinic Edge Firewall (NAT Exemption + Security Policy conceptual CLI):\n' +
          'set nat-policy rule NO-NAT-CLINIC-MGMT from Trust to Untrust source 10.90.9.0/24 destination 10.50.10.0/24 source-translation none\n' +
          'set security-policy allow-radius-coa source [10.90.10.0/24 10.90.9.5] destination 10.50.10.11-12 service [udp-1812 udp-1813 udp-3799] action allow\n' +
          'commit\n' +
          'clear session all filter destination 10.50.10.11\n' +
          '! On C9200-CL09-SW01:\n' +
          'clear aaa servers\n' +
          'test aaa group ISE-RAD-GRP probe-user <LAB_TEST_PW> new-code',
        rollbackCommands:
          'delete nat-policy rule NO-NAT-CLINIC-MGMT\ncommit',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Firewall session: src 10.90.9.5:1645 -> dst 10.50.10.11:1812 (No NAT)\n' +
          'ISE Live Log: Passed | NAD: C9200-CL09-SW01 (10.90.9.5) | Access-Accept + CoA UDP/3799 ACK OK'
      }
    }),

    // 100. NTP time drift between ISE PAN/PSN, AD & Catalyst breaking Kerberos/TLS
    makeScenario({
      id: 'nac-sim-ntp-drift',
      title: 'NTP Time Drift Between ISE PSN, Active Directory & Catalyst Breaks Kerberos/AD Auth and EAP-TLS',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 / Active Directory / NTP',
      stage1: {
        ticketSummary:
          'Following a power outage in Campus Hall B, `ISE-PSN-03` (`10.50.20.11`) rebooted and came back online. All AD-backed machine/user 802.1X authentications via `ISE-PSN-03` suddenly fail, and freshly renewed `EAP-TLS` certificates fail TLS validity checks even though `ISE-PSN-01` authenticates the exact same users cleanly.',
        reportedTopology:
          'Campus Hall B Switches -> `ISE-PSN-03` (`10.50.20.11`) -> `AD-DC-02` (`10.50.20.20`) & Campus NTP (`10.50.0.10`).',
        initialConstraints:
          'Do not relax Active Directory domain Kerberos `MaxClockSkew` beyond security policy (>5 min) or bypass certificate validity enforcement.'
      },
      stage2Probes: [
        {
          id: 'nac100-probe-ntp-clock',
          label: 'Compare NTP sync status and system clock across `ISE-PSN-03`, `AD-DC-02`, and `ISE-PSN-01`',
          command:
            '# ISE-PSN-03 CLI:\nshow clock\nshow ntp\n# On AD-DC-02:\nw32tm /query /status',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE-PSN-03/admin# show clock\n' +
            'Fri Dec 18 09:41:12 UTC 2026   <-- Actual UTC time is 10:12:40 UTC (31m 28s BEHIND!)\n' +
            'ISE-PSN-03/admin# show ntp\n' +
            'NTP Server 1: 10.50.0.10  status: UNSYNC (RootDispersion too high / Stratum 16; authentication key mismatch)\n\n' +
            'AD-DC-02> w32tm /query /status -> Local Time: 10:12:40 UTC (Synced to PDC 10.50.0.10)',
          analysis:
            'High-signal hit: `ISE-PSN-03` drifted **31 minutes behind** UTC (`> 300s` Kerberos max skew!) because its hardware RTC drifted and NTP sync to `10.50.0.10` is `UNSYNC`. That breaks BOTH Kerberos (`KRB_AP_ERR_SKEW`) to `AD-DC-02` AND rejects fresh certs issued at `10:05 UTC` as "not yet valid" (`NotBefore`)!'
        },
        {
          id: 'nac100-probe-ise-ad-diag',
          label: 'Inspect ISE Live Logs & AD Diagnostic failure codes on `ISE-PSN-03`',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs & Administration > Identity Management > Active Directory > Diagnostics',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE-PSN-03 Live Log:\n' +
            '  24417 Could not join/authenticate to Active Directory due to clock skew (KRB_AP_ERR_SKEW)\n' +
            '  12514 EAP-TLS failed: Certificate NotBefore (10:05 UTC) is in the future relative to local clock (09:41 UTC)!',
          analysis:
            'High-signal confirmation: Both `24417` (`KRB_AP_ERR_SKEW`) and future `NotBefore` rejections directly stem from the 31-minute NTP skew on `ISE-PSN-03`.'
        },
        {
          id: 'nac100-probe-rejoin-ad',
          label: 'Attempt to leave and rejoin Active Directory from `ISE-PSN-03` GUI',
          command: '# ISE GUI: Administration > Active Directory > Leave & Join Domain',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Domain Join Error: KRB_AP_ERR_SKEW — Clock skew too great while contacting AD-DC-02.',
          analysis:
            'Unhelpful probe (+9 min MTTR): Kerberos domain join itself requires synchronized time (`< 5 min`); attempting AD rejoin before fixing NTP fails immediately.'
        },
        {
          id: 'nac100-probe-nad-secret',
          label: 'Check RADIUS shared secrets on Hall B Catalyst switches',
          command: 'show radius statistics',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RADIUS stats show 0 Bad Authenticators; ISE receives EAP frames and replies Access-Reject.',
          analysis:
            'Unhelpful probe (+6 min MTTR): RADIUS packets reach ISE cleanly (`11011` is 0); ISE sends `Access-Reject` after AD/TLS validation fails.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac100-hyp-1',
          label: '`ISE-PSN-03` NTP failed (`UNSYNC`), leaving its system clock 31 minutes behind UTC and breaking both AD Kerberos (`KRB_AP_ERR_SKEW`, `<300s` tolerance) and fresh X.509 `NotBefore` certificate checks.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `show ntp` reports `UNSYNC`, clock is 31m28s behind `AD-DC-02`, and ISE logs `24417 KRB_AP_ERR_SKEW` plus future `NotBefore` rejections.'
        },
        {
          id: 'nac100-hyp-2',
          label: 'The enterprise Issuing Sub-CA signed workstation certificates with the wrong Root CA.',
          isCorrect: false,
          feedback:
            'Disproved: `ISE-PSN-01` validates the exact same workstation certificates cleanly.'
        },
        {
          id: 'nac100-hyp-3',
          label: 'Firewall blocked `TCP 389` LDAP between `ISE-PSN-03` and `AD-DC-02`.',
          isCorrect: false,
          feedback:
            'Disproved: `AD-DC-02` actually replied with Kerberos `KRB_AP_ERR_SKEW` error, proving L3/port connectivity.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac100-act-safe',
            label: 'Fix NTP reachability/key alignment on `ISE-PSN-03` (adding redundant Stratum-1/2 `ntp server` targets), force initial step/sync via `clock set` / `application stop ise` + NTP resync during a quick node drain, confirm `show ntp` `SYNC`, and verify AD Runtime + EAP-TLS pass.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: ISE warns that jumping clock >5 minutes while ISE services run can corrupt MnT timestamps/timers; draining & stopping ISE services around a 31-minute clock step before restarting preserves node DB integrity.'
          },
          {
            id: 'nac100-act-kdc-skew',
            label: 'Increase Active Directory Group Policy Kerberos max clock tolerance from 5 minutes to 60 minutes.',
            isSafe: false,
            feedback:
              'Unsafe & incomplete: opens domain-wide Kerberos replay risk AND still fails X.509 `NotBefore` certificate validity checks on `ISE-PSN-03`.'
          },
          {
            id: 'nac100-act-live-clock-jump',
            label: 'Jump the clock forward 31 minutes on a live busy PSN without stopping ISE services or draining traffic.',
            isSafe: false,
            feedback:
              'High risk: Cisco ISE warns against abrupt large clock steps while ISE Java/DB processes (`ise` application) are running—it can cause internal session cache/MNT correlation errors or PAN sync failures.'
          }
        ],
        preconditions: [
          'Redirect Hall B switches temporarily to healthy `ISE-PSN-01`/`02` (`shut`/drain `ISE-PSN-03` in LB or NAD priority) before stepping `ISE-PSN-03` clock by 31 minutes.',
          'Confirm `UDP 123` reachability and matching NTP authentication key IDs with `10.50.0.10` and secondary NTP `10.50.0.11`.'
        ],
        riskWarning:
          'Stepping the OS clock by >5 minutes on a live running ISE node can destabilize MnT logs, RADIUS accounting session timers, and PAN-PSN replication—always run `application stop ise`, step/sync NTP, then `application start ise`.',
        fixCommands:
          '! On ISE-PSN-03 CLI (after draining Hall B RADIUS traffic to PSN-01/02):\n' +
          'application stop ise\n' +
          'configure terminal\n' +
          ' ntp server 10.50.0.10 key 1\n' +
          ' ntp server 10.50.0.11 key 1\n' +
          ' ntp authentication-key 1 md5 plain <LAB_NTP_KEY>\n' +
          ' ntp authenticate\n' +
          'end\n' +
          '! Sync clock cleanly once NTP reaches SYNC (or clock set UTC prior to start):\n' +
          'show ntp\n' +
          'application start ise\n' +
          'show application status ise',
        rollbackCommands:
          '! Re-point NTP server entry to healthy local stratum-2 reference if primary fails:\n' +
          'configure terminal\n' +
          ' no ntp authenticate\n' +
          ' ntp server 10.50.0.11\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE-PSN-03/admin# show ntp\n' +
          'NTP Server 1: 10.50.0.10  status: SYNC  offset: +0.004 sec\n' +
          'ISE-PSN-03 Live Log: Passed EAP-TLS + AD Group Lookup (0 KRB_AP_ERR_SKEW)'
      }
    }),

    // 101. Expired or untrusted ISE EAP server certificate
    makeScenario({
      id: 'nac-sim-eap-cert-expired',
      title: 'Expired Cisco ISE EAP Server Certificate Rejects All Corporate Wired & Wireless 802.1X Clients',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 PKI / EAP-TLS & PEAP',
      stage1: {
        ticketSummary:
          'At 00:01 UTC today, every Windows 11 laptop and macOS endpoint across campus simultaneously dropped off both wired `802.1X` (`Gi1/0/x`) and corporate Wi-Fi (`Corp-EAP`). MAB printers remain online, while Intune/GPO-managed laptops refuse to trust the ISE RADIUS server.',
        reportedTopology:
          'Intune Windows 11 & macOS Clients (pinning Enterprise Root CA + `ise-psn*.corp.example`) -> Catalyst 9300 / C9800 WLC -> `ISE-PSN-01` & `ISE-PSN-02`.',
        initialConstraints:
          'Do not instruct users or push MDM changes to uncheck "Verify the server’s identity by validating the certificate" (`Disable Server Cert Validation`).'
      },
      stage2Probes: [
        {
          id: 'nac101-probe-ise-cert',
          label: 'Inspect ISE System Certificates bound to `EAP Authentication` and Live Logs error codes',
          command:
            '# ISE GUI: Administration > System > Certificates > System Certificates (Used By: EAP Authentication)\n# Operations > RADIUS > Live Logs',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE System Certificates (ISE-PSN-01 & ISE-PSN-02):\n' +
            '  CN=ise-psn01.corp.example | Used By: EAP Authentication | Valid To: Dec 17 23:59:59 2026 UTC  <-- EXPIRED!\n\n' +
            'ISE Live Log (every 802.1X client):\n' +
            '  12514 EAP-TLS failed SSL/TLS handshake because the client rejected the ISE local-certificate\n' +
            '  Alert Received from Supplicant: TLS Alert Level=Fatal, Description=Certificate Expired (45)',
          analysis:
            'High-signal hit: The certificate assigned to `EAP Authentication` on the ISE PSNs expired at `23:59:59 UTC` last night! Clients strictly enforcing server certificate validation reject the TLS ServerHello certificate with `TLS Alert: Certificate Expired (45)` (`12514`).'
        },
        {
          id: 'nac101-probe-supplicant-event',
          label: 'Check Windows Wired AutoConfig / macOS EAPOL logs to verify client rejection details',
          command:
            '# Windows PowerShell:\nGet-WinEvent -LogName "Microsoft-Windows-Wired-AutoConfig/Operational" -MaxEvents 5 | Format-List TimeCreated, Id, Message',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Event ID 15514: 802.1X authentication failed.\n' +
            'Reason: The RADIUS server certificate (CN=ise-psn01.corp.example) has expired (CERT_E_EXPIRED 0x800B0101).',
          analysis:
            'High-signal confirmation: Confirms the endpoint supplicant itself terminated the TLS handshake immediately upon seeing an expired ISE server certificate (`CERT_E_EXPIRED`).'
        },
        {
          id: 'nac101-probe-client-certs',
          label: 'Audit client machine certificate expiration in Windows `Cert:\\LocalMachine\\My`',
          command: '# Windows PowerShell:\nGet-ChildItem Cert:\\LocalMachine\\My | Select-Object Subject, NotAfter',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Client cert CN=laptop-441.corp.example valid until 2027-09-10.',
          analysis:
            'Unhelpful probe (+6 min MTTR): All endpoints failing simultaneously at `00:01 UTC` points to a single shared infrastructure server certificate, not thousands of individually staggered client certificates.'
        },
        {
          id: 'nac101-probe-c9300-aaa',
          label: 'Run `show aaa servers` and `show dot1x all` on a Catalyst 9300 switch',
          command: 'show aaa servers\nshow dot1x all',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All ISE PSNs show ALIVE; MAB printers authenticate normally; Sysauthcontrol Enabled.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Switch-to-ISE RADIUS transport is fully operational (MAB works); the break happens inside the inner EAP-TLS server certificate presentation.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac101-hyp-1',
          label: 'The ISE `EAP Authentication` server certificate expired at `23:59 UTC`, causing compliant 802.1X supplicants to abort the TLS handshake with `TLS Alert: Certificate Expired (45)` (`12514`).',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: ISE System Certificates shows `Valid To: Dec 17 23:59:59 2026 UTC`, ISE Live Logs record `12514` (`Certificate Expired 45`), and Windows logs `CERT_E_EXPIRED`.'
        },
        {
          id: 'nac101-hyp-2',
          label: 'An expired Active Directory Issuing Sub-CA CRL caused ISE to reject client certificates.',
          isCorrect: false,
          feedback:
            'Disproved: the client rejected ISE’s certificate (`client rejected the ISE local-certificate`), before ISE even verified the client certificate.'
        },
        {
          id: 'nac101-hyp-3',
          label: 'C9300 switches updated IOS-XE overnight and dropped EAPoL frames.',
          isCorrect: false,
          feedback:
            'Disproved: both wired Catalyst 9300 AND wireless C9800 clients fail identically at TLS server cert inspection.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac101-act-safe',
            label: 'Generate CSRs (or enroll via SCEP/EST/AD CS `Web Server` template with `Server Authentication 1.3.6.1.5.5.7.3.1` EKU and matching SAN DNS names `ise-psn01.corp.example` / wildcard) from the trusted Enterprise Sub-CA, import the signed certs onto each PSN, verify Intermediate/Root chain in ISE `Trusted Certificates`, and bind the new cert to `EAP Authentication` (note: binding does NOT restart ISE services if only EAP role changes vs Admin cert).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores a valid Enterprise CA-signed EAP certificate matching MDM server-name pinning without weakening endpoint TLS security.'
          },
          {
            id: 'nac101-act-selfsigned',
            label: 'Generate a quick 5-year ISE self-signed certificate and bind it to `EAP Authentication`.',
            isSafe: false,
            feedback:
              'Fails enterprise endpoints: Intune/GPO-managed clients only trust the pinned Enterprise Root CA and will immediately reject a self-signed ISE cert with `Unknown CA (48)`.'
          },
          {
            id: 'nac101-act-disable-verify',
            label: 'Push an emergency Intune/GPO script disabling RADIUS server certificate validation on all endpoints.',
            isSafe: false,
            feedback:
              'Violates constraint & creates rogue-AP credential/MITM exposure: disabling server validation leaves endpoints vulnerable to evil-twin impersonation.'
          }
        ],
        preconditions: [
          'Verify the Enterprise Root and Issuing Sub-CA certificates are already imported and enabled for `Trust for authentication within ISE` / `Trust for client authentication` under `Trusted Certificates`.',
          'Confirm exact SAN `dNSName` entries expected by Windows/macOS Intune Wi-Fi & Wired profiles (e.g., `ise-psn01.corp.example`, `ise-psn02.corp.example`).'
        ],
        riskWarning:
          'When replacing a certificate used for `Admin` or `Portal`, ISE application services restart briefly (~3–5 min); keep `EAP Authentication` role separate or stagger PSN cert swaps node-by-node so standby PSNs serve traffic during binding.',
        fixCommands:
          '# Step 1: ISE GUI -> Administration > System > Certificates > Certificate Management > Certificate Signing Requests\n' +
          '# Generate CSR per PSN (SAN: DNS=ise-psn01.corp.example; Key=RSA 2048/ECDSA; EKU=Server Authentication)\n' +
          '# Step 2: Sign CSR with Enterprise Issuing Sub-CA -> Import CA Chain into Trusted Certificates\n' +
          '# Step 3: Bind Signed Certificate on ISE-PSN-01, then ISE-PSN-02 -> Usage: [x] EAP Authentication\n' +
          '# Step 4: Test live supplicant reauth on pilot port:\n' +
          'clear authentication sessions interface GigabitEthernet1/0/14',
        rollbackCommands:
          '# If a newly imported cert lacks expected SANs, re-bind the backup valid Sub-CA signed EAP cert under System Certificates while issuing corrected CSR.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Live Log: Passed EAP-TLS | Server Cert CN=ise-psn01.corp.example (Valid to Dec 2028) | AuthZ: Corp_Laptop_Access\n' +
          'C9300# show authentication sessions interface Gi1/0/14\n' +
          'Gi1/0/14  a4bb.6d12.9901  dot1x  DATA  Auth  0A14041500000099'
      }
    }),

    // 102. Broken AD machine account join / RPC channel failure on PSN
    makeScenario({
      id: 'nac-sim-ad-join-broken',
      title: 'Broken Active Directory Machine Account Join / Netlogon RPC Channel Failure on ISE PSN',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 / Active Directory RPC',
      stage1: {
        ticketSummary:
          'After an Active Directory security cleanup removed stale computer objects and a DC firewall rule was tightened, `ISE-PSN-02` fails all EAP-TLS and TEAP AD-group authorization lookups for corporate users, routing laptops into `DenyAccess`, while `ISE-PSN-01` and local ISE internal-user authentications still work.',
        reportedTopology:
          'Campus Switches -> `ISE-PSN-02` (`10.50.10.12`, AD Join Point `CORP_AD`) -> `AD-DC-01` (`10.50.5.10`) / `AD-DC-02` (`10.50.5.11`).',
        initialConstraints:
          'Do not bypass AD security group authorization checks in ISE or grant static allow-all access to unverified machines.'
      },
      stage2Probes: [
        {
          id: 'nac102-probe-ad-diag',
          label: 'Run ISE Active Directory Runtime Diagnostics & inspect `ISE Live Logs` on `ISE-PSN-02`',
          command:
            '# ISE GUI: Administration > Identity Management > External Identity Sources > Active Directory > CORP_AD > Node Status / Diagnostics\n# Operations > RADIUS > Live Logs',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE-PSN-02 AD Join Status: Disconnected / Broken Secure Channel\n' +
            'ISE AD Diagnostic Tests:\n' +
            '  [FAIL] Machine Account Authentication (STATUS_TRUSTED_RELATIONSHIP_FAILURE / Object Not Found)\n' +
            '  [FAIL] Netlogon / LSARPC DCE-RPC Port 49152-65535 (RPC_S_SERVER_UNAVAILABLE)\n\n' +
            'ISE-PSN-02 Live Log:\n' +
            '  24405 Active Directory lookup failed — Failed to fetch AD groups for host/ws-991.corp.example',
          analysis:
            'High-signal hit: Two linked breaks hit `ISE-PSN-02`: its AD computer account (`ISE-PSN-02$`) was deleted or desynchronized during the AD cleanup (`STATUS_TRUSTED_RELATIONSHIP_FAILURE`), AND the hardened DC firewall blocked dynamic `DCE-RPC` ephemeral ports (`TCP 49152–65535` + `TCP 135`) needed by `lsarpc`/`netlogon`!'
        },
        {
          id: 'nac102-probe-fw-rpc',
          label: 'Inspect DC firewall drops and AD computer object `ISE-PSN-02$`',
          command:
            '# On DC Firewall / AD PowerShell:\nGet-ADComputer -Identity "ISE-PSN-02" -ErrorAction SilentlyContinue\n# Firewall traffic log: src 10.50.10.12 -> dst 10.50.5.10',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Get-ADComputer "ISE-PSN-02": <null / deleted in OU=ServiceAccounts>\n' +
            'Firewall Log: DROP TCP 10.50.10.12 -> 10.50.5.10:49155 (RPC dynamic port; only TCP 389/88 were allowed!)',
          analysis:
            'High-signal confirmation: Confirming both `ISE-PSN-02$` deletion in AD and firewall drops on `TCP 49155` explains why `ISE-PSN-02` cannot rejoin or query AD groups.'
        },
        {
          id: 'nac102-probe-crl-check',
          label: 'Verify CRL/OCSP server connectivity from `ISE-PSN-02`',
          command: '# ISE CLI:\ncurl -I http://pki.corp.example/crl/corp-subca.crl',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'HTTP/1.1 200 OK',
          analysis:
            'Unhelpful probe (+6 min MTTR): Certificate validation passes (`Authentication` succeeds), yet `Authorization` fails right at AD group retrieval (`24405`).'
        },
        {
          id: 'nac102-probe-switch-coa',
          label: 'Inspect `show radius statistics` on access switches',
          command: 'show radius statistics',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch receives Access-Reject / DenyAccess cleanly from ISE-PSN-02.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Confirms RADIUS transport works; troubleshooting switch AAA wastes time when ISE explicitly logged `24405` AD lookup failure.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac102-hyp-1',
          label: '`ISE-PSN-02` lost its AD machine account (`ISE-PSN-02$`) during cleanup AND the DC firewall blocks DCE-RPC (`TCP 135` + `49152–65535`), preventing AD join repair and AD group lookups (`24405`).',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `Get-ADComputer` shows `ISE-PSN-02$` deleted, firewall drops `10.50.10.12 -> 10.50.5.10:49155`, and ISE logs `24405`.'
        },
        {
          id: 'nac102-hyp-2',
          label: 'NTP time drift between `ISE-PSN-02` and `AD-DC-01` expired Kerberos tickets.',
          isCorrect: false,
          feedback:
            'Disproved: ISE Diagnostics explicitly reported `Object Not Found` / `RPC_S_SERVER_UNAVAILABLE` rather than `KRB_AP_ERR_SKEW`.'
        },
        {
          id: 'nac102-hyp-3',
          label: 'ISE PAN replication deleted `CORP_AD` identity groups across the cluster.',
          isCorrect: false,
          feedback:
            'Disproved: `ISE-PSN-01` continues querying the exact same `CORP_AD` identity groups cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac102-act-safe',
            label: 'Permit required AD integration ports (`DNS 53`, `Kerberos 88`, `RPC 135`, `LDAP/LDAPS 389/636`, `SMB 445`, `GC 3268/3269`, and `DCE-RPC 49152–65535` or firewall RPC application-ALG) from `ISE-PSN-02` to `AD-DC-01/02`, then perform a clean **Leave / Rejoin** for `ISE-PSN-02` in ISE `Active Directory > CORP_AD` using delegated domain-join credentials, and verify AD Diagnostics + `ISE-PSN-02$` protection.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores both required AD RPC connectivity and a valid `ISE-PSN-02$` computer account without degrading DC security posture.'
          },
          {
            id: 'nac102-act-disable-ad-check',
            label: 'Remove `AD External Groups` from the ISE Authorization Policy and grant access solely on cert presence.',
            isSafe: false,
            feedback:
              'Violates security constraint: disables real-time AD disablement/group-membership checks (`Workstations` vs `Contractors` vs disabled accounts).'
          },
          {
            id: 'nac102-act-ldap-only',
            label: 'Switch `CORP_AD` from AD Join to unauthenticated anonymous LDAP port 389.',
            isSafe: false,
            feedback:
              'Insecure & incomplete: Active Directory blocks anonymous queries by default, breaks machine/Kerberos/PEAP auth, and sends directory traffic in cleartext.'
          }
        ],
        preconditions: [
          'Confirm a delegated Domain Join service account (`svc-ise-join`) with rights strictly in `OU=ISE_Computers,DC=corp,DC=example`.',
          'Apply `Protect object from accidental deletion` on `ISE-PSN-*` computer accounts in AD.'
        ],
        riskWarning:
          'Never delete or overwrite `ISE-PSN-01$` while rejoining `ISE-PSN-02$`—perform `Leave`/`Join` strictly on the broken node `ISE-PSN-02` in ISE GUI.',
        fixCommands:
          '# Step 1: Firewall Rule (ISE-PSN-02 10.50.10.12 -> AD-DC-01/02 10.50.5.10-11):\n' +
          '# Allow UDP/TCP 53, 88, 123, 135, 389, 445, 636, 3268, 3269, TCP 49152-65535 (or MS-RPC app-id)\n' +
          '# Step 2: ISE GUI -> Administration > Identity Management > Active Directory > CORP_AD\n' +
          '# Select ONLY ISE-PSN-02 -> Leave (force local cleanup) -> Join (OU=ISE_Computers,DC=corp,DC=example)\n' +
          '# Step 3: Run Test User + Diagnostics on ISE-PSN-02 -> verify all Green.',
        rollbackCommands:
          '# Keep ISE-PSN-02 drained from NAD priority groups (using healthy ISE-PSN-01) if DC firewall change requires rollback.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE-PSN-02 AD Status: Operational | Secure Channel: Verified | RPC/Kerberos/LDAP: PASS\n' +
          'ISE-PSN-02 Live Log: Passed EAP-TLS + AD Group "Corp_Workstations" -> AuthZ Permit'
      }
    }),

    // 103. PEAP-MSCHAPv2 blocked by Windows Credential Guard -> TEAP remediation
    makeScenario({
      id: 'nac-sim-peap-cred-guard',
      title: 'Windows 11 Credential Guard Breaks PEAP-MSCHAPv2 SSO & Machine-Cached 802.1X After OS Refresh',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 / Windows 11 Credential Guard / TEAP (RFC 9930)',
      stage1: {
        ticketSummary:
          'Following a security baseline rollout enabling Windows 11 Enterprise `Virtualization-Based Security` + `Credential Guard` across 600 finance laptops, patched laptops fail seamless/cached wired and wireless `802.1X` (`PEAP-MSCHAPv2`) SSO and machine profiles (forcing interactive prompts or lockouts), while unpatched Windows 10 laptops still connect seamlessly.',
        reportedTopology:
          'Windows 11 24H2 Laptops -> Catalyst 9300 / C9800 -> `ISE-PSN-01` (Allowed Protocols: `PEAP-MSCHAPv2` only). Intune/AD CS PKI is already deployed in the tenant.',
        initialConstraints:
          'Security Policy strictly forbids disabling Windows Credential Guard (`LsaCfgFlags=0`) or downgrading network auth to MAB.'
      },
      stage2Probes: [
        {
          id: 'nac103-probe-win-event',
          label: 'Inspect Windows Credential Guard state and `Wired-AutoConfig` / `EapHost` failure logs',
          command:
            '# Windows PowerShell (Affected Win11 laptop):\n(Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\\Microsoft\\Windows\\DeviceGuard).SecurityServicesRunning\nGet-WinEvent -LogName "Microsoft-Windows-EapHost/Operational" -MaxEvents 5 | Format-List Id, Message',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'SecurityServicesRunning: {1, 2}   <-- 1=Credential Guard ACTIVE!\n' +
            'EapHost Event ID 2002:\n' +
            '  EAP method PEAP (MS-CHAPv2) failed SSO: Windows Defender Credential Guard blocks cached/SSO NTLMv1 and MSCHAPv2 credentials.\n' +
            '  User receives manual prompt (cannot save creds) or migrate to certificate-based EAP-TLS / TEAP.',
          analysis:
            'High-signal hit: By design, Windows Credential Guard isolates LSA secrets inside VBS and **blocks SSO / saved NTLMv1 and MSCHAPv2 credentials**! Unattended machine/user SSO `PEAP-MSCHAPv2` profiles fail or pop unsavable manual prompts (do NOT recommend disabling Credential Guard as a general fix).'
        },
        {
          id: 'nac103-probe-ise-live',
          label: 'Inspect ISE Live Logs and Allowed Protocols for failing Windows 11 laptops',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs & Policy > Policy Elements > Results > Authentication > Allowed Protocols',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log:\n' +
            '  Selected Allowed Protocol: Default_PEAP_Only (Allow PEAP + EAP-MSCHAPv2; EAP-TLS & TEAP DISABLED!)\n' +
            '  12508 EAP-PEAP failed — Supplicant aborted unattended inner EAP-MSCHAPv2 SSO after Phase 1 TLS tunnel setup.',
          analysis:
            'High-signal confirmation: ISE `Default_PEAP_Only` Allowed Protocols profile explicitly disables `EAP-TLS` and `TEAP` (`RFC 9930` / `RFC 7170`), forcing Windows 11 clients into `PEAP-MSCHAPv2` where Credential Guard blocks SSO credential use.'
        },
        {
          id: 'nac103-probe-ad-pwd',
          label: 'Test affected user account password directly via `ADUC` / `test aaa`',
          command: 'test aaa group ISE-RAD-GRP j.kowalski <LAB_TEST_PW> new-code',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'User account j.kowalski valid and unlocked in AD.',
          analysis:
            'Unhelpful probe (+6 min MTTR): The user’s password works; Credential Guard prevents Windows from supplying cached/SSO NTLM credentials inside PEAP-MSCHAPv2.'
        },
        {
          id: 'nac103-probe-switch-dot1x',
          label: 'Inspect `show dot1x interface Gi1/0/8 details` on Catalyst 9300',
          command: 'show dot1x interface GigabitEthernet1/0/8 details',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Dot1x Authenticator state: AUTHENTICATING -> held at EAP-Failure from ISE.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Switch passes EAPoL frames cleanly; the abort occurs between Windows `EapHost` and ISE inside the PEAP Phase 2 tunnel.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac103-hyp-1',
          label: 'Windows 11 Credential Guard blocks cached/SSO `PEAP-MSCHAPv2` credentials by design (`Event 2002`), and ISE `Allowed Protocols` has `TEAP`/`EAP-TLS` disabled.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `SecurityServicesRunning` shows Credential Guard (`1`), `EapHost` blocks SSO MSCHAPv2, and ISE `Allowed Protocols` only permits `PEAP-MSCHAPv2`.'
        },
        {
          id: 'nac103-hyp-2',
          label: 'Windows 11 24H2 deprecated TLS 1.2 so ISE TLS 1.3 handshake fails.',
          isCorrect: false,
          feedback:
            'Disproved: ISE Live Log `12508` confirms PEAP Phase 1 TLS tunnel succeeded and aborted inside inner `EAP-MSCHAPv2`.'
        },
        {
          id: 'nac103-hyp-3',
          label: 'Switch `Gi1/0/x` dropped jumbo EAPoL packets.',
          isCorrect: false,
          feedback:
            'Disproved: Windows 10 clients on the exact same ports authenticate normally and `EapHost` explicitly flagged Credential Guard.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac103-act-safe',
            label: 'Migrate 802.1X to **TEAP (`RFC 9930` / ISE `RFC 7170` + `RFC 9427`) with EAP-TLS inner chaining** (Machine Cert + User Cert) or pure **EAP-TLS**: enable `Allow TEAP` (inner `EAP-TLS`, `EAP-Chaining`) and `Allow EAP-TLS` in ISE `Allowed Protocols`, build Certificate Authentication Profile rules in ISE, and push the TEAP/EAP-TLS Wired & Wi-Fi Intune/GPO profile to Windows 11 endpoints.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: TEAP (`EAP-TLS` inner method for machine + user chaining) restores zero-touch SSO under Windows Credential Guard, preserves user+machine posture differentiation, and eliminates MSCHAPv2 NTLM exposure.'
          },
          {
            id: 'nac103-act-disable-cg',
            label: 'Disable Windows Credential Guard via GPO (`LsaCfgFlags=0`) across finance laptops.',
            isSafe: false,
            feedback:
              'Violates constraint & weakens endpoint security: re-exposes LSA domain credentials to pass-the-hash/Mimikatz attacks.'
          },
          {
            id: 'nac103-act-mab-laptops',
            label: 'Add all 600 Windows 11 laptop MAC addresses to a static MAB bypass group.',
            isSafe: false,
            feedback:
              'Violates constraint: downgrades authenticated user/machine 802.1X to trivially spoofable MAC addresses.'
          }
        ],
        preconditions: [
          'Verify Intune SCEP/AD CS auto-enrollment already issued valid Machine and User certificates (`Client Authentication 1.3.6.1.5.5.7.3.2`) to Finance Windows 11 endpoints.',
          'Validate Windows 11 native TEAP supplicant support (`Win11 22H2+` native TEAP or Cisco AnyConnect NAM) in a pilot OU before pushing globally.'
        ],
        riskWarning:
          'When enabling TEAP with `EAP-Chaining`, verify ISE Authorization Conditions explicitly check `Network Access:EapChainingResult == User and Machine succeeded`—otherwise a single failed inner method could unexpectedly hit fallback rules.',
        fixCommands:
          '# Step 1: ISE GUI -> Policy > Policy Elements > Results > Authentication > Allowed Protocols -> Corp_8021X_Modern\n' +
          '#   [x] Allow EAP-TLS   [x] Allow TEAP (Inner: [x] Allow EAP-TLS, [x] Enable EAP-Chaining)\n' +
          '#   (Keep PEAP-MSCHAPv2 temporarily ONLY for legacy migration cohort -> schedule retirement)\n' +
          '# Step 2: ISE Policy Set -> Authentication Policy -> If Wired_802.1X -> Use Corp_8021X_Modern (Identity Source Sequence: Cert_Auth_AD)\n' +
          '# Step 3: ISE Authorization Policy -> Rule: TEAP_User_And_Machine_Succeeded -> Permit Corp_Finance_VLAN\n' +
          '# Step 4: Intune/GPO Wired & Wi-Fi Profile -> Method: Microsoft: EAP-TEAP (Phase 2: Smart Card or other certificate)',
        rollbackCommands:
          '# Keep pilot AD security group scoped on the new TEAP Intune profile; unassign pilot group if a specific endpoint driver lacks TEAP (fall back to pure EAP-TLS Machine Cert).',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Live Log: Passed | Protocol: TEAP (EAP-TLS Machine + EAP-TLS User) | EapChainingResult: User and Machine succeeded\n' +
          'C9300# show authentication sessions interface Gi1/0/8 details -> Method: dot1x (TEAP) | Status: Auth'
      }
    }),

    // 104. EAP-TLS rejected: wrong SAN UPN / missing Client Auth EKU (1.3.6.1.5.5.7.3.2)
    makeScenario({
      id: 'nac-sim-eaptls-san-eku',
      title: 'EAP-TLS Rejected by ISE: Wrong SAN UPN Mapping & Missing Client Authentication EKU (`1.3.6.1.5.5.7.3.2`)',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 / X.509 PKI / EAP-TLS',
      stage1: {
        ticketSummary:
          'A newly rolled-out Intune SCEP certificate template (`Corp-Laptop-2026`) deployed to 150 engineering MacBooks and Windows laptops. Every laptop using the new template fails `EAP-TLS` against ISE, whereas laptops holding the older PKI template still connect without errors.',
        reportedTopology:
          'Intune SCEP Laptops -> `C9300` / `C9800` -> `ISE-PSN-01` (`Cert_Auth_Profile` mapped to `CORP_AD`).',
        initialConstraints:
          'Do not disable ISE `Extended Key Usage` enforcement or switch laptops back to PEAP-MSCHAPv2.'
      },
      stage2Probes: [
        {
          id: 'nac104-probe-ise-cert-err',
          label: 'Inspect ISE Live Log failure detail for failing Intune SCEP EAP-TLS endpoints',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs (Detailed View) & Administration > Identity Management > External Identity Sources > Certificate Authentication Profile',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log (Detail):\n' +
            '  12518 EAP-TLS failed SSL/TLS handshake — Peer certificate lacks required Client Authentication EKU (1.3.6.1.5.5.7.3.2)\n' +
            '  22057 Subject not found in Identity Store CORP_AD -> Binary comparison / Lookup field SAN=Subject Alternative Name (empty or UUID instead of UPN/dNSName!)',
          analysis:
            'High-signal hit: Two PKI template defects broke the new Intune SCEP certificates: (1) missing `Client Authentication (1.3.6.1.5.5.7.3.2)` EKU so ISE/OpenSSL rejects the peer cert during TLS client-auth, and (2) `SAN` lacks the AD `userPrincipalName` / `dNSName` expected by ISE `Certificate Authentication Profile`!'
        },
        {
          id: 'nac104-probe-openssl-cert',
          label: 'Dump X.509 Extensions (`EKU` and `SAN`) of an exported failing SCEP client certificate',
          command:
            '# Diagnostic workstation / OpenSSL:\nopenssl x509 -in laptop-new-scep.cer -inform DER -noout -text | grep -A 6 -E "Extended Key Usage|Subject Alternative Name"',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'X509v3 Extended Key Usage:\n' +
            '    Code Signing (1.3.6.1.5.5.7.3.3)   <-- WRONG EKU! Missing 1.3.6.1.5.5.7.3.2 (TLS Web Client Authentication)!\n' +
            'X509v3 Subject Alternative Name:\n' +
            '    URI:IntuneDeviceId://918a4401-...  <-- Missing User Principal Name (UPN) or DNS=host.corp.example for AD lookup!',
          analysis:
            'High-signal confirmation: Comparing raw X.509 extensions proves the SCEP profile accidentally minted `Code Signing` EKU and an Intune UUID URI in SAN instead of `Client Authentication (1.3.6.1.5.5.7.3.2)` and AD-resolvable `UPN` / `DNS`.'
        },
        {
          id: 'nac104-probe-ise-eap-cert',
          label: 'Verify ISE server EAP certificate expiration date',
          command: '# ISE GUI: Administration > System > Certificates > System Certificates',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE EAP Server certificate valid until 2027-11-30; laptops with older cert template succeed.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Older certificates connect cleanly against the same ISE EAP server certificate, isolating the defect to the new client SCEP template.'
        },
        {
          id: 'nac104-probe-c9300-mab',
          label: 'Test MAB fallback on `Gi1/0/15` for an engineering laptop',
          command: 'show authentication sessions interface GigabitEthernet1/0/15 details',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'dot1x failed -> fell back or stopped at Unauthorized.',
          analysis:
            'Unhelpful probe (+7 min MTTR): MAB does not diagnose X.509 client certificate EKU/SAN fields.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac104-hyp-1',
          label: 'The new Intune SCEP template omits `Client Authentication (1.3.6.1.5.5.7.3.2)` EKU and emits an unmapped Intune Device URI in SAN instead of AD-matched `UPN`/`dNSName`, causing ISE to reject EAP-TLS (`12518` / `22057`).',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `openssl x509` shows `Code Signing` EKU and `URI:IntuneDeviceId`, matching ISE `12518` and `22057`.'
        },
        {
          id: 'nac104-hyp-2',
          label: 'ISE `Trusted Certificates` lacks the Enterprise Root CA.',
          isCorrect: false,
          feedback:
            'Disproved: laptops carrying the older cert from the same Root CA authenticate cleanly.'
        },
        {
          id: 'nac104-hyp-3',
          label: 'Catalyst 9300 stripped the TLS ClientCertificate message.',
          isCorrect: false,
          feedback:
            'Disproved: ISE explicitly parsed the certificate extensions and logged `12518`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac104-act-safe',
            label: 'Update the Intune SCEP template and AD CS issuing template to include `Client Authentication (1.3.6.1.5.5.7.3.2)` EKU plus SAN `User Principal Name ({{UserPrincipalName}})` / `DNS={{FullyQualifiedDomainName}}` matching ISE `Certificate Authentication Profile` (`Identity Store: CORP_AD`, `Match Client Cert Against AD: Binary/SAN`), re-issue certs cleanly, and test.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: satisfies RFC 5216 / ISE TLS client EKU checks and restores deterministic AD binary/SAN certificate mapping.'
          },
          {
            id: 'nac104-act-skip-binary',
            label: 'Change ISE `Certificate Authentication Profile` to `Never` verify against AD and trust `Code Signing` certs.',
            isSafe: false,
            feedback:
              'Violates constraint & weakens NAC: ISE still requires TLS `Client Auth` EKU in OpenSSL, and skipping AD binary/lookup validation allows revoked/disabled AD accounts to connect until cert expiry.'
          },
          {
            id: 'nac104-act-revert-peap',
            label: 'Switch engineering laptops back to `PEAP-MSCHAPv2` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: reintroduces password/NTLM risk and blocks SSO/cached credentials on Windows Credential Guard hosts.'
          }
        ],
        preconditions: [
          'Verify AD CS SCEP/NDES template permissions and `SAN` attributes (`userPrincipalName` for users, `dNSName` for domain-joined machines) before re-deploying the Intune profile.',
          'For cloud-only Entra ID machines lacking AD computer objects, configure ISE `REST ID Store` / `Entra ID` or Intune MDM NAC API rather than `Binary Comparison` against on-prem AD.'
        ],
        riskWarning:
          'Do not revoke the broken SCEP certs prematurely if an existing backup cert is still bound on endpoints—roll out the corrected Intune SCEP profile first so devices enroll a valid cert before superseding the broken template.',
        fixCommands:
          '# 1. Intune SCEP Profile -> Extended Key Usage: Client Authentication (1.3.6.1.5.5.7.3.2)\n' +
          '# 2. Intune SCEP Profile -> Subject Alternative Name:\n' +
          '#    User Cert: User principal name (UPN) = {{UserPrincipalName}}\n' +
          '#    Device Cert (AD-joined): DNS = {{FullyQualifiedDomainName}}\n' +
          '# 3. ISE GUI -> Administration > Identity Management > External Identity Sources > Certificate Authentication Profile:\n' +
          '#    Principal Name X.509 Attribute: Subject Alternative Name\n' +
          '#    Binary Certificate Comparison with AD: Enabled (Identity Store: CORP_AD)\n' +
          '# 4. Verify re-issued cert via OpenSSL:\n' +
          'openssl x509 -in laptop-fixed.cer -noout -text | grep -A 3 "Extended Key Usage"',
        rollbackCommands:
          '# Scope the updated SCEP profile to a 5-device pilot group before removing old fallback SCEP assignments.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'X509v3 Extended Key Usage: TLS Web Client Authentication (1.3.6.1.5.5.7.3.2)\n' +
          'X509v3 Subject Alternative Name: othername:UPN:a.nowak@corp.example\n' +
          'ISE Live Log: Passed EAP-TLS | 22037 Authentication Passed | Binary AD Lookup Match'
      }
    }),

    // 105. Unreachable CRL / OCSP responder stalls all EAP-TLS handshakes
    makeScenario({
      id: 'nac-sim-crl-ocsp-outage',
      title: 'Unreachable CRL / OCSP Responder Stalls & Rejects All EAP-TLS Handshakes Across ISE Cluster',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 / PKI CRL & OCSP',
      stage1: {
        ticketSummary:
          'Following a DMZ web server migration that accidentally decommissioned `http://pki.corp.example`, every `EAP-TLS` login across all 4 ISE PSNs hangs for 15–20 seconds and fails (`Authentication Failed`), causing an authentication storm from thousands of reconnecting laptops.',
        reportedTopology:
          'Corporate Laptops -> Catalyst 9300/C9800 -> `ISE-PSN-01..04` -> `http://pki.corp.example/ocsp` & `http://pki.corp.example/crl/corp-subca.crl` (now unreachable).',
        initialConstraints:
          'Do not permanently disable certificate revocation checking (`CRL`/`OCSP`) across production `EAP-TLS` trusts.'
      },
      stage2Probes: [
        {
          id: 'nac105-probe-ise-crl-logs',
          label: 'Inspect ISE Live Logs (`12516`) and `Trusted Certificates` OCSP/CRL download status',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs & Administration > System > Certificates > Trusted Certificates (Issuing Sub-CA)',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log:\n' +
            '  12516 EAP-TLS failed SSL/TLS handshake — Certificate verification failed: CRL/OCSP responder unreachable or timed out (Status Unknown)\n' +
            '  Latency: EAP-TLS Auth Duration = 15,240 ms (timeout waiting on OCSP/CRL HTTP fetch!)\n\n' +
            'ISE Trusted Certificates (Corp-Issuing-SubCA):\n' +
            '  [x] Validate Certificate Extensions\n' +
            '  [x] Download CRL Automatically -> Last Download: FAILED (Connection timed out to http://pki.corp.example/crl/corp-subca.crl)\n' +
            '  [x] Reject if CRL is expired / OCSP unavailable (Hard-fail enabled!)',
          analysis:
            'High-signal hit: Because `http://pki.corp.example` is down and ISE enforces **hard-fail OCSP/CRL verification** (`Reject if CRL/OCSP unreachable`) while the cached CRL expired, every EAP-TLS handshake blocks ~15s attempting HTTP revocation lookups and fails (`12516`), triggering massive retry storms.'
        },
        {
          id: 'nac105-probe-curl-pki',
          label: 'Test HTTP reachability of CDP and OCSP URLs directly from ISE PSN CLI',
          command:
            '# ISE PSN CLI:\ncurl -v --connect-timeout 5 http://pki.corp.example/crl/corp-subca.crl\ncurl -v --connect-timeout 5 http://pki.corp.example/ocsp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Resolving pki.corp.example -> 10.50.80.25\n' +
            'Connecting to 10.50.80.25:80... Connection timed out (host down / VIP decommissioned).',
          analysis:
            'High-signal confirmation: Confirms `10.50.80.25:80` (`pki.corp.example`) is completely unreachable from the ISE PSN, explaining both the 15s TLS timeouts and hard-fail rejections.'
        },
        {
          id: 'nac105-probe-ad-diag',
          label: 'Run Active Directory Join Diagnostics on `ISE-PSN-01`',
          command: '# ISE GUI: Administration > Active Directory > Diagnostics',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AD diagnostics: All Green.',
          analysis:
            'Unhelpful probe (+6 min MTTR): AD is healthy; the TLS handshake stalls inside X.509 revocation validation (`12516`) before AD authorization even begins.'
        },
        {
          id: 'nac105-probe-radius-timers',
          label: 'Raise Catalyst 9300 `radius-server timeout` from 5s to 30s',
          command: 'radius server ISE-PSN-01\n timeout 30',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch waits longer per timeout; ISE still rejects every EAP-TLS client after OCSP/CRL fail.',
          analysis:
            'Unhelpful probe (+8 min MTTR): Raising switch RADIUS timeouts masks nothing and worsens queue backlog while `pki.corp.example` remains offline.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac105-hyp-1',
          label: '`http://pki.corp.example` (`10.50.80.25:80`) is unreachable and cached CRLs expired under hard-fail ISE OCSP/CRL settings, stalling every EAP-TLS handshake ~15s and rejecting clients (`12516`).',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `curl` times out to `10.50.80.25:80` and ISE Live Logs record `12516` (`15,240 ms` OCSP/CRL timeout).'
        },
        {
          id: 'nac105-hyp-2',
          label: 'Someone revoked the Enterprise Issuing Sub-CA certificate deliberately.',
          isCorrect: false,
          feedback:
            'Disproved: ISE never received an OCSP `Revoked` response—the connection timed out completely (`Status Unknown`).'
        },
        {
          id: 'nac105-hyp-3',
          label: 'ISE PAN replication froze across PSNs.',
          isCorrect: false,
          feedback:
            'Disproved: all 4 PSNs uniformly hit `http://pki.corp.example` timeouts.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac105-act-safe',
            label: 'Restore the `http://pki.corp.example` (`10.50.80.25:80`) CDP/OCSP VIP immediately (or point DNS/VIP to healthy redundant IIS/Nginx CDP mirrors serving the valid signed `.crl` and OCSP responder), trigger manual `Download CRL` on ISE `Trusted Certificates` for `Corp-Issuing-SubCA`, and verify `<200ms` EAP-TLS logins resume—then review safe CRL-cached fallback vs OCSP order (`Try CRL first / OCSP fallback` with local CRL cache).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores authoritative PKI revocation checking with zero security degradation and clears the ISE TLS stall storm.'
          },
          {
            id: 'nac105-act-disable-revocation',
            label: 'Uncheck CRL and OCSP revocation checking permanently on `Corp-Issuing-SubCA` in ISE.',
            isSafe: false,
            feedback:
              'Violates constraint: permanently disables detection of stolen/revoked laptop or user certificates.'
          },
          {
            id: 'nac105-act-https-cdp',
            label: 'Migrate CDP/AIA URLs in existing certs from `http://` to `https://pki.corp.example` without re-issuing certs.',
            isSafe: false,
            feedback:
              'Breaks RFC 5280 & impossible dynamically: embedded CDP/OCSP URLs inside already-issued X.509 certs cannot change without re-issuing, and `https://` CDP introduces circular TLS revocation loops.'
          }
        ],
        preconditions: [
          'Verify the CRL file served by the restored VIP is signed by the Issuing Sub-CA and has a valid `NextUpdate` timestamp in the future (`openssl crl -in corp-subca.crl -inform DER -noout -text`).',
          'Ensure ISE PSNs do not require an outbound HTTP proxy unless configured under ISE Proxy Settings.'
        ],
        riskWarning:
          'During an active EAP-TLS retry storm, stagger interface/AP recovery or temporarily enable `Ignore CRL/OCSP unavailable` ONLY as a time-bounded emergency break-glass step with change approval while restoring `pki.corp.example`, then re-enable enforcement immediately.',
        fixCommands:
          '# Step 1: Restore VIP 10.50.80.25:80 (Nginx/IIS CDP & OCSP Responder)\n' +
          '# Step 2: Verify from ISE PSN CLI:\n' +
          'curl -sI http://pki.corp.example/crl/corp-subca.crl\n' +
          '# Step 3: ISE GUI -> Administration > System > Certificates > Trusted Certificates > Corp-Issuing-SubCA\n' +
          '#   Click "Download CRL" -> Verify Status: CRL Downloaded Successfully\n' +
          '#   Recommended resiliency: Prefer locally cached auto-downloaded CRL + OCSP fallback with realistic timeout (3-5s)',
        rollbackCommands:
          '# If restored VIP serves a corrupted/stale CRL, point pki.corp.example VIP exclusively to the verified Issuing Sub-CA IIS/CDP origin.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE-PSN-01# curl -sI http://pki.corp.example/crl/corp-subca.crl -> HTTP/1.1 200 OK\n' +
          'ISE Live Log: Passed EAP-TLS | Auth Latency: 64 ms | CRL Status: Valid (NextUpdate +6d)'
      }
    })
  ];

  const batch5c1Part2 = [
    // 106. Wrong Policy Set entry condition traps switches into default fallback set
    makeScenario({
      id: 'nac-sim-policy-set-miss',
      title: 'Wrong ISE Policy Set Entry Condition Traps New Building Switches into Default Fallback Set',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 Policy Sets / Network Device Groups',
      stage1: {
        ticketSummary:
          'Ten newly deployed Catalyst 9300 switches in Building 8 (`C9300-B8-SW01..10`) are dropping every corporate EAP-TLS laptop and MAB printer onto `DenyAccess` (`Default` Policy Set), even though Building 8 uses the exact same switch IBNS 2.0 config and client certificates as Building 7.',
        reportedTopology:
          'Building 8 Endpoints -> `C9300-B8-SW01` (`10.20.8.11`, NDG `All Locations#Campus#Building8`, Device Type `All Device Types#Catalyst9300-Access`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Do not modify the bottom `Default` Policy Set from `DenyAccess` to `PermitAccess` (that would break fail-safe NAC denial globally).'
      },
      stage2Probes: [
        {
          id: 'nac106-probe-ise-livelogs',
          label: 'Inspect ISE RADIUS Live Logs (`Policy Set` & `Authorization Rule` matched) for Building 8',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs (Click Detail magnifying glass for 10.20.8.11)',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log (NAD 10.20.8.11):\n' +
            '  Authentication Status: Passed (EAP-TLS)\n' +
            '  Policy Set Matched: Default   <-- EXPECTED: Campus_Wired_8021X!\n' +
            '  Authorization Policy Matched: Default >> Default (Result: DenyAccess)\n' +
            '  NAD Network Device Group: Location=All Locations#Campus#Building8, Device Type=All Device Types#Catalyst9300-Access',
          analysis:
            'High-signal hit: Authentication actually **passed** EAP-TLS, yet the session fell past `Campus_Wired_8021X` all the way into the bottom **`Default`** Policy Set (`DenyAccess`)!'
        },
        {
          id: 'nac106-probe-policyset-cond',
          label: 'Inspect `Campus_Wired_8021X` Policy Set Entry Condition vs Building 8 NAD attributes',
          command:
            '# ISE GUI: Policy > Policy Sets > Campus_Wired_8021X (Top-level Condition) & Administration > Network Devices > C9300-B8-SW01',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Policy Set "Campus_Wired_8021X" Condition:\n' +
            '  DEVICE:Device Type EQUALS "All Device Types#Switch#Catalyst9K"   <-- Building 8 was placed in "Catalyst9300-Access"!\n' +
            '  AND Wired_802.1X OR Wired_MAB\n\n' +
            'Building 7 NADs (working): Device Type = "All Device Types#Switch#Catalyst9K"\n' +
            'Building 8 NADs (broken): Device Type = "All Device Types#Catalyst9300-Access" (missed parent hierarchy!)',
          analysis:
            'High-signal confirmation: ISE `EQUALS` on a Network Device Group (`All Device Types#Switch#Catalyst9K`) matches exact or child NDG paths under `#Switch#Catalyst9K`. Building 8 switches were commissioned under a sibling NDG `All Device Types#Catalyst9300-Access` outside `#Switch#Catalyst9K`, so `Campus_Wired_8021X` skipped them completely!'
        },
        {
          id: 'nac106-probe-c9300-dot1x',
          label: 'Check `show authentication sessions` and `policy-map` on `C9300-B8-SW01`',
          command: 'show authentication sessions interface Gi1/0/5 details',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Status: Unauthorized (Authc Success, received Access-Reject / DenyAccess dACL from ISE).',
          analysis:
            'Unhelpful probe (+6 min MTTR): The switch IBNS 2.0 config cleanly forwarded EAP-TLS to ISE; the decision mismatch happened inside ISE Policy Set selection.'
        },
        {
          id: 'nac106-probe-ad-groups',
          label: 'Verify AD user/computer group membership for Building 8 endpoints',
          command: '# Windows / AD:\nGet-ADPrincipalGroupMembership ws-b8-01$',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ws-b8-01$ belongs to Corp_Workstations (identical to Building 7).',
          analysis:
            'Unhelpful probe (+7 min MTTR): `Campus_Wired_8021X` Authorization Rules checking AD groups never even ran because the session missed the Policy Set entry condition entirely.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac106-hyp-1',
          label: 'Building 8 switches were added to sibling NDG `All Device Types#Catalyst9300-Access` instead of `All Device Types#Switch#Catalyst9K`, causing them to miss `Campus_Wired_8021X` and fall into `Default` (`DenyAccess`).',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: Live Logs show `Policy Set Matched: Default`, and Building 8 NAD `Device Type` sits outside `#Switch#Catalyst9K`.'
        },
        {
          id: 'nac106-hyp-2',
          label: 'Building 8 workstations lack valid Client Auth certificates.',
          isCorrect: false,
          feedback:
            'Disproved: Live Logs show `Authentication Status: Passed (EAP-TLS)` before hitting `Default >> Default`.'
        },
        {
          id: 'nac106-hyp-3',
          label: 'ISE PAN-to-PSN replication failed for Building 8.',
          isCorrect: false,
          feedback:
            'Disproved: ISE PSN evaluated the newly added Building 8 NAD entry (`10.20.8.11`)—the wrong NDG value itself is stored on the NAD.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac106-act-safe',
            label: 'Move Building 8 NADs (`C9300-B8-SW01..10`) into the canonical `All Device Types#Switch#Catalyst9K` Network Device Group (and align Policy Set conditions with explicit NDG hierarchy / `Wired_802.1X` OR `Wired_MAB`), then reinitialize active Building 8 sessions via CoA/clear.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: aligns Building 8 NADs with the existing enterprise NDG taxonomy so `Campus_Wired_8021X` evaluates cleanly without weakening the `Default` fail-safe policy set.'
          },
          {
            id: 'nac106-act-permit-default',
            label: 'Change the bottom `Default` Policy Set Authorization rule from `DenyAccess` to `PermitAccess`.',
            isSafe: false,
            feedback:
              'Violates constraint & destroys NAC security: turns the global catch-all deny policy into open allow for any unmatched/rogue device or misclassified NAS.'
          },
          {
            id: 'nac106-act-remove-ps-cond',
            label: 'Remove all `DEVICE:Device Type` conditions from `Campus_Wired_8021X` so Wireless WLCs and VPN gateways also hit wired policies.',
            isSafe: false,
            feedback:
              'Causes cross-domain policy collisions: WLC wireless and VPN RADIUS traffic can be misrouted into wired switch dACL/VLAN authorization rules.'
          }
        ],
        preconditions: [
          'Verify whether `Catalyst9300-Access` was a mistakenly created top-level NDG (retire/delete unused typo NDG after migrating Building 8 switches so future admins don’t pick it again).',
          'Test on one Building 8 switch (`C9300-B8-SW01`) first and inspect Live Logs before bulk-updating all 10 switches via ISE REST API / CSV import.'
        ],
        riskWarning:
          'Never delete an NDG while any NAD still references it, and avoid overlapping `Top-of-Stack` Policy Sets with `ANY` conditions that could hijack Wireless/TACACS+ flows.',
        fixCommands:
          '# Step 1: ISE GUI -> Administration > Network Resources > Network Devices\n' +
          '#   Bulk Edit C9300-B8-SW01..10 -> Device Type: All Device Types#Switch#Catalyst9K\n' +
          '#   (Or via ISE ERS REST API PUT /ers/config/networkdevice/{id})\n' +
          '# Step 2: Re-evaluate stalled endpoints on Building 8 switches:\n' +
          'clear authentication sessions\n' +
          '# Step 3: Retest ISE Live Logs -> confirm Policy Set = Campus_Wired_8021X',
        rollbackCommands:
          '# Re-assign C9300-B8-SW01 back to previous NDG or scope a dedicated Building 8 canary Policy Set above Default if custom staged policies are needed.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Live Log (10.20.8.11): Policy Set = Campus_Wired_8021X | AuthZ Rule = Corp_Laptop_EAPTLS | Result = Permit_Corp_dACL\n' +
          'C9300-B8-SW01# show authentication sessions interface Gi1/0/5 -> Status: Auth'
      }
    }),

    // 107. Authorization rule shadowing: broad MAB allow shadows narrow OT PLC rule
    makeScenario({
      id: 'nac-sim-rule-shadowing',
      title: 'ISE Authorization Rule Shadowing: Broad MAB Allow Rule Intercepts Industrial OT PLCs Above Narrow OT Rule',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ISE 3.4 Authorization Policy / OT NAC',
      stage1: {
        ticketSummary:
          'During an OT microsegmentation audit in Plant 3, security engineers discovered Siemens S7 PLCs (`10.33.40.0/24`) are receiving broad `Corp_IoT_General_dACL` (`Permit IP Any`) and `SGT 30 (IoT_Devices)` instead of the strict `OT_PLC_Modbus_S7_Only` dACL and `SGT 80 (OT_Controllers)`.',
        reportedTopology:
          'Siemens S7 PLCs -> `IE-3300-PLANT3` -> `ISE-PSN-01` (`Policy Set: Plant_OT_Wired`). Both MAB and Profiling are active.',
        initialConstraints:
          'Do not break connectivity for existing non-PLC building cameras/scanners that rely on `MAB-Default-IoT` while fixing PLC segmentation.'
      },
      stage2Probes: [
        {
          id: 'nac107-probe-ise-authz-hit',
          label: 'Inspect ISE Live Logs (`Matched Authorization Rule` & Profiling Group) and Policy Set rule order',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs (Filter: Siemens PLC MAC) & Policy > Policy Sets > Plant_OT_Wired > Authorization Policy',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log (MAC 28:63:36:11:4a:08 - Siemens S7-1500):\n' +
            '  Endpoint Profile: Siemens-PLC (Confirmed!) | Identity Group: Endpoint_Group_OT_PLCs\n' +
            '  Matched Authorization Rule: Rule #2 "Broad_Wired_MAB_Permit" (Condition: Wired_MAB AND Profiled_Any)\n' +
            '  Authorization Result: Corp_IoT_General_dACL + SGT 30\n\n' +
            'Authorization Policy Order (Top-Down First Match!):\n' +
            '  Rule #1: Corp_8021X_TLS\n' +
            '  Rule #2: Broad_Wired_MAB_Permit   (IF Wired_MAB) -> Corp_IoT_General_dACL  <-- SHADOWS RULE #5!\n' +
            '  Rule #5: OT_PLC_Strict_Isolation  (IF Wired_MAB AND EndPoints:LogicalProfile == OT_PLCs) -> OT_PLC_Modbus_S7_Only',
          analysis:
            'High-signal hit: Cisco ISE Authorization Policy evaluates **top-down, first-match** (unless configured as `Multiple Matched Rules`). Because `Rule #2 Broad_Wired_MAB_Permit` sits ABOVE `Rule #5 OT_PLC_Strict_Isolation` and matches every `Wired_MAB` session, Siemens PLCs match Rule #2 and never reach Rule #5!'
        },
        {
          id: 'nac107-probe-endpoint-attrs',
          label: 'Verify Context Visibility Endpoint attributes for `28:63:36:11:4a:08`',
          command:
            '# ISE GUI: Context Visibility > Endpoints > 28:63:36:11:4a:08 (Attributes & Matched Policy)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'MAC: 28:63:36:11:4a:08 | OUI: Siemens AG | LogicalProfile: OT_PLCs | EndpointIdentityGroup: Endpoint_Group_OT_PLCs | StaticGroupAssignment: True',
          analysis:
            'High-signal confirmation: The endpoint already holds the exact `OT_PLCs` profile and static identity group required by Rule #5—proving rule ordering (shadowing), not profiling failure, caused the wrong dACL/SGT.'
        },
        {
          id: 'nac107-probe-ie3300-dacl',
          label: 'Inspect `show access-lists` and `show cts role-based sgt-map` on `IE-3300-PLANT3`',
          command:
            'show authentication sessions interface Gi1/1 details\nshow access-lists',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Gi1/1 applied ACS ACL = Corp_IoT_General_dACL, SGT = 30 (exactly what ISE returned).',
          analysis:
            'Unhelpful probe (+6 min MTTR): Switch faithfully enforces whatever Authorization Profile ISE returned; the rule shadowing is inside ISE Authorization Policy.'
        },
        {
          id: 'nac107-probe-mab-profiler',
          label: 'Enable HTTP and SNMP profiling probes on Plant 3 switch',
          command: 'show ip dhcp snooping binding',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'PLC already profiled cleanly as Siemens-PLC / OT_PLCs.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Endpoint profiling already classified the PLC accurately before Rule #2 shadowed Rule #5.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac107-hyp-1',
          label: 'Top-down first-match rule shadowing: `Rule #2 Broad_Wired_MAB_Permit` (`IF Wired_MAB`) intercepts PLCs above `Rule #5 OT_PLC_Strict_Isolation`, returning `Corp_IoT_General_dACL` instead of `OT_PLC_Modbus_S7_Only`.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: Context Visibility proves `LogicalProfile == OT_PLCs` is assigned, while Live Logs show `Rule #2` intercepted the MAB request.'
        },
        {
          id: 'nac107-hyp-2',
          label: 'Siemens S7 PLCs failed ISE profiling and were still in `Unknown`.',
          isCorrect: false,
          feedback:
            'Disproved: Live Logs and Context Visibility both show `Endpoint Profile: Siemens-PLC` and `LogicalProfile: OT_PLCs`.'
        },
        {
          id: 'nac107-hyp-3',
          label: 'IE-3300 switches lack TrustSec SGT support so they fell back to SGT 30.',
          isCorrect: false,
          feedback:
            'Disproved: ISE explicitly sent `SGT 30` and `Corp_IoT_General_dACL` from `Rule #2`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac107-act-safe',
            label: 'Reorder `OT_PLC_Strict_Isolation` ABOVE `Broad_Wired_MAB_Permit` (following strict **Most-Specific -> Broadest** rule order), narrow `Broad_Wired_MAB_Permit` with explicit exclusions/endpoint-groups (`EndPoints:LogicalProfile NOT_EQUALS OT_PLCs`), verify `OT_PLC_Modbus_S7_Only` permits required SCADA/Historian flows, and trigger CoA Reauth on PLC ports during an OT maintenance check.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: resolves rule shadowing permanently while preserving existing general MAB access for cameras and scanners.'
          },
          {
            id: 'nac107-act-delete-broad',
            label: 'Delete `Broad_Wired_MAB_Permit` immediately without auditing Plant 3 IoT endpoints.',
            isSafe: false,
            feedback:
              'Violates constraint & causes outage: knocks all non-PLC Plant 3 cameras and barcode scanners offline onto `DenyAccess`.'
          },
          {
            id: 'nac107-act-multi-match',
            label: 'Switch ISE Authorization Policy evaluation mode from `First Match` to `Multiple Matched Rules` blindly.',
            isSafe: false,
            feedback:
              'Creates unpredictable dACL/VLAN conflicts: combining `Corp_IoT_General_dACL` (`Permit IP Any`) with `OT_PLC_Modbus_S7_Only` can either fail syntax compilation or silently retain `Permit IP Any`!'
          }
        ],
        preconditions: [
          'Validate the `OT_PLC_Modbus_S7_Only` dACL explicitly allows required plant SCADA (`TCP 102` S7comm, `TCP 502` Modbus, NTP, Engineering Station) before moving the rule above `Broad_Wired_MAB_Permit`.',
          'Coordinate CoA reauth on live manufacturing PLC ports with OT Operations (use `CoA Reauth`, NEVER `Port Bounce`, on industrial control loops).'
        ],
        riskWarning:
          'Never edit live OT PLC authorization rules without verifying the exact `OT_PLC_Modbus_S7_Only` dACL hit counts/ports in Monitor Mode—an overly strict dACL will drop live PLC-to-HMI telemetry immediately upon CoA.',
        fixCommands:
          '# ISE GUI -> Policy > Policy Sets > Plant_OT_Wired > Authorization Policy:\n' +
          '# 1. Move "OT_PLC_Strict_Isolation" from Rank #5 -> Rank #2 (ABOVE Broad_Wired_MAB_Permit)\n' +
          '# 2. Set Broad_Wired_MAB_Permit -> Rank #4 (only for non-OT-PLC profiled IoT groups)\n' +
          '# 3. Save Policy Set -> Trigger CoA Reauthenticate (NOT Port Bounce) for Endpoint_Group_OT_PLCs\n' +
          '# 4. Verify on IE-3300-PLANT3:\n' +
          'show authentication sessions interface Gi1/1 details',
        rollbackCommands:
          '# Move OT_PLC_Strict_Isolation back below Broad_Wired_MAB_Permit and trigger CoA Reauth if an undocumented SCADA port is blocked by OT_PLC_Modbus_S7_Only.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Live Log (28:63:36:11:4a:08): Matched AuthZ Rule = OT_PLC_Strict_Isolation (Rank #2) | Result = OT_PLC_Modbus_S7_Only + SGT 80\n' +
          'IE-3300-PLANT3# show authentication sessions interface Gi1/1 details -> Status: Auth | ACS ACL: xACSACLx-IP-OT_PLC_Modbus_S7_Only-649b10 | SGT: 80'
      }
    }),

    // 108. Missing or malformed Downloadable ACL (dACL) name/syntax causes Authc fail/drop
    makeScenario({
      id: 'nac-sim-dacl-syntax-miss',
      title: 'Malformed Downloadable ACL (`dACL`) Syntax in ISE Causes Catalyst 9300 Authorization Failure & Port Drop',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 dACL',
      stage1: {
        ticketSummary:
          'After an engineer edited the `Contractor_Wired_dACL` inside Cisco ISE to block internal HR servers, every contractor laptop authenticating via `EAP-TLS` suddenly loses all network access (`Status: Unauthorized`) right after ISE logs `Authentication Passed`.',
        reportedTopology:
          'Contractor Laptops -> `C9300-FL1-SW02` (`10.20.1.12`) -> `ISE-PSN-01` (`Authorization Profile: Contractor_AuthZ` -> `dACL: Contractor_Wired_dACL`).',
        initialConstraints:
          'Do not convert contractor access ports to `Permit IP Any` without HR server blocking, and preserve existing corporate employee `EAP-TLS` rules.'
      },
      stage2Probes: [
        {
          id: 'nac108-probe-c9300-epm',
          label: 'Inspect `show authentication sessions` details and switch syslog `%EPM` / `%AUTHMGR` errors',
          command:
            'show authentication sessions interface GigabitEthernet1/0/22 details\nshow logging | include EPM|ACL|POLICY_DOWNLOAD|AUTHMGR',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-FL1-SW02# show authentication sessions interface Gi1/0/22 details\n' +
            '            Interface:  GigabitEthernet1/0/22\n' +
            '               Status:  Unauthorized\n' +
            '   Current Policy Map:  ISE_DOT1X_MAB\n' +
            '      Server Policies:  ACS ACL: xACSACLx-IP-Contractor_Wired_dACL-67f2a101\n' +
            '         Method status:  dot1x (Authc Success -> Authz Failed: Downloadable ACL parse/download failure!)\n\n' +
            'C9300-FL1-SW02# show logging | include EPM|ACL\n' +
            '%EPM-4-POLICY_DOWNLOAD_FAILED: ACS ACL xACSACLx-IP-Contractor_Wired_dACL-67f2a101 line 2 syntax error: invalid wildcard mask / direction!',
          analysis:
            'High-signal hit: ISE sent `Access-Accept` containing `ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-Contractor_Wired_dACL-67f2a101`, and the switch downloaded it via RADIUS—but IOS-XE EPM (`Embedded Policy Manager`) rejected line 2 for invalid IOS-XE ACL syntax (`%EPM-4-POLICY_DOWNLOAD_FAILED`), causing `Authz Failed` and dropping the port!'
        },
        {
          id: 'nac108-probe-ise-dacl',
          label: 'Inspect `Contractor_Wired_dACL` contents and `Check Syntax` in ISE + switch downloaded ACL cache',
          command:
            '# ISE GUI: Policy > Policy Elements > Results > Authorization > Downloadable ACLs > Contractor_Wired_dACL\n# On C9300:\nshow ip access-lists xACSACLx-IP-Contractor_Wired_dACL-67f2a101',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Contractor_Wired_dACL Content:\n' +
            '  deny ip any 10.60.20.0 255.255.255.0   <-- INVALID! IOS-XE dACL requires WILDCARD mask (0.0.0.255), NOT subnet mask, AND source MUST be "any"!\n' +
            '  deny tcp 10.20.0.0 0.0.255.255 host 10.60.20.10 eq 443  <-- INVALID! IOS-XE dACL source MUST ALWAYS be "any" (never explicit source IP/subnet)!\n' +
            '  permit ip any any\n\n' +
            'ISE GUI Check Syntax Button: [NOT CLICKED BEFORE SAVE — IOS-XE EPM rejects subnet masks & non-"any" sources!]',
          analysis:
            'High-signal confirmation: Two classic Cisco IOS-XE **dACL** rules were violated in the edit: (1) IOS-XE ACLs require **wildcard masks** (`0.0.0.255`), not `255.255.255.0`, and (2) dACLs apply per-host dynamically at the switch port so **source MUST be `any`** (`deny ip any 10.60.20.0 0.0.0.255`), never an explicit source subnet!'
        },
        {
          id: 'nac108-probe-ise-livelogs',
          label: 'Inspect ISE Live Logs for contractor laptops',
          command: '# ISE GUI: Operations > RADIUS > Live Logs',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log: Passed | AuthZ Profile: Contractor_AuthZ | Result: Access-Accept (dACL sent).',
          analysis:
            'Unhelpful probe (+6 min MTTR): ISE Live Logs look "Green" (`Access-Accept`) because ISE sends the dACL name and only the NAD switch detects the IOS-XE EPM ACL syntax error during download/compilation.'
        },
        {
          id: 'nac108-probe-radius-coa',
          label: 'Verify `aaa server radius dynamic-author` on `C9300-FL1-SW02`',
          command: 'show running-config | section dynamic-author',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'dynamic-author clients configured correctly.',
          analysis:
            'Unhelpful probe (+7 min MTTR): This outage occurs at initial authentication authorization (`%EPM-4-POLICY_DOWNLOAD_FAILED`), not during CoA.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac108-hyp-1',
          label: '`Contractor_Wired_dACL` contains invalid IOS-XE dACL syntax (subnet mask `255.255.255.0` instead of wildcard `0.0.0.255` and explicit source subnet instead of `any`), causing `%EPM-4-POLICY_DOWNLOAD_FAILED` on the Catalyst 9300.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: switch syslog reports `%EPM-4-POLICY_DOWNLOAD_FAILED` and ISE dACL inspection shows `255.255.255.0` plus non-`any` source.'
        },
        {
          id: 'nac108-hyp-2',
          label: '`ip device tracking` is disabled on `C9300-FL1-SW02`, preventing any dACL from working.',
          isCorrect: false,
          feedback:
            'Disproved: corporate employee dACLs work on the exact same switch, and syslog specifically flagged syntax failure on line 2 of `Contractor_Wired_dACL`.'
        },
        {
          id: 'nac108-hyp-3',
          label: 'Switch UADP ACL TCAM is 100% exhausted.',
          isCorrect: false,
          feedback:
            'Disproved: syslog explicitly states `syntax error: invalid wildcard mask / direction`, not TCAM allocation failure.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac108-act-safe',
            label: 'Rewrite `Contractor_Wired_dACL` using valid IOS-XE dACL syntax (mandatory `any` source, wildcard masks `0.0.0.255`, valid port keywords), run **Check Syntax** in ISE GUI before saving, ensure `ip device tracking` / `device-tracking` is enabled on the switch so dACLs bind cleanly, and trigger `clear authentication sessions` on affected contractor ports.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: passes both ISE syntax checking and Catalyst 9300 EPM compilation while enforcing the exact HR server isolation policy.'
          },
          {
            id: 'nac108-act-permit-any',
            label: 'Replace `Contractor_Wired_dACL` with `permit ip any any` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: grants contractors full unrestricted access to internal HR servers.'
          },
          {
            id: 'nac108-act-local-acl',
            label: 'Switch contractor Authorization Profile to a non-existent local switch ACL name (`Filter-Id`) without configuring it on all switches.',
            isSafe: false,
            feedback:
              'Causes identical or worse failure: `Filter-Id` requires pre-provisioning the exact named ACL manually on every switch in the fleet; missing local ACLs also fail authorization.'
          }
        ],
        preconditions: [
          'Always test modified dACLs with ISE GUI `Check Syntax` AND a single Monitor Mode / canary port (`show access-lists`) before production rollout.',
          'Ensure `device-tracking attach-policy IPDT_POLICY` (IOS-XE 17.x) is active on access ports/VLANs so dynamic per-user ACE source substitution (`any` -> host IP) binds reliably.'
        ],
        riskWarning:
          'ISE Live Logs report `Passed / Access-Accept` even when a dACL fails EPM parsing on the switch—always check `show authentication sessions interface ... details` and switch `%EPM` logs after editing any dACL.',
        fixCommands:
          '! ISE GUI -> Policy > Policy Elements > Results > Authorization > Downloadable ACLs > Contractor_Wired_dACL:\n' +
          'deny ip any 10.60.20.0 0.0.0.255\n' +
          'permit udp any any eq domain\n' +
          'permit udp any eq bootpc any eq bootps\n' +
          'permit ip any any\n' +
          '! Click "Check Syntax" -> Save\n' +
          '! On C9300-FL1-SW02 (clear failed auth sessions):\n' +
          'clear authentication sessions interface GigabitEthernet1/0/22\n' +
          'show authentication sessions interface GigabitEthernet1/0/22 details',
        rollbackCommands:
          '! Restore previous known-good Contractor_Wired_dACL revision in ISE GUI and re-run Check Syntax -> Save.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-FL1-SW02# show authentication sessions interface Gi1/0/22 details\n' +
          '  Status: Auth | ACS ACL: xACSACLx-IP-Contractor_Wired_dACL-67f2b409\n' +
          'C9300-FL1-SW02# show ip access-lists xACSACLx-IP-Contractor_Wired_dACL-67f2b409\n' +
          '  10 deny ip any 10.60.20.0 0.0.0.255\n' +
          '  20 permit udp any any eq domain\n' +
          '  30 permit udp any eq bootpc any eq bootps\n' +
          '  40 permit ip any any'
      }
    }),

    // 109. Access-Accept dynamic VLAN missing locally on Catalyst trunk/VLAN DB
    makeScenario({
      id: 'nac-sim-dyn-vlan-missing',
      title: 'ISE Access-Accept Dynamic VLAN Missing in Local Catalyst VLAN DB & Uplink Trunk Strands Authenticated Endpoints',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Dynamic VLAN',
      stage1: {
        ticketSummary:
          'A new Engineering Lab VLAN (`VLAN 140 - Lab_Test`) was created on the core distribution `C9500-DIST` and configured as a dynamic VLAN assignment in ISE Authorization Profile `Eng_Lab_AuthZ`. Laptops on access switch `C9300-LAB-SW01` receive `Access-Accept` cleanly in ISE Live Logs, yet fail DHCP (`169.254.x.x`) and show `Authz Failed` or zero L2 connectivity.',
        reportedTopology:
          'Lab Laptops -> `C9300-LAB-SW01` (`Gi1/0/10`) -> Trunk `Po1` -> `C9500-DIST` (`SVI Vlan140: 10.20.140.1/24`, DHCP Relay).',
        initialConstraints:
          'Do not statically hardcode `switchport access vlan 140` on all ports (ports must dynamically assign Corp VLAN 110 vs Lab VLAN 140 per user identity).'
      },
      stage2Probes: [
        {
          id: 'nac109-probe-vlan-trunk',
          label: 'Inspect `show vlan brief`, `show interfaces Po1 trunk`, and port session details on `C9300-LAB-SW01`',
          command:
            'show vlan id 140\nshow interfaces Port-channel1 trunk\nshow authentication sessions interface GigabitEthernet1/0/10 details',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-LAB-SW01# show vlan id 140\n' +
            'VLAN id 140 not found in current VLAN database   <-- VLAN 140 DOES NOT EXIST ON ACCESS SWITCH!\n\n' +
            'C9300-LAB-SW01# show interfaces Port-channel1 trunk\n' +
            'Port        Vlans allowed on trunk\n' +
            'Po1         10,110,120,130,999   <-- VLAN 140 ALSO MISSING FROM UPLINK TRUNK ALLOWED LIST!\n\n' +
            'C9300-LAB-SW01# show authentication sessions interface Gi1/0/10 details\n' +
            '  Status: Unauthorized (Authc Success -> Authz Failed: Dynamic VLAN 140 does not exist locally!)',
          analysis:
            'High-signal hit: RADIUS `Tunnel-Private-Group-ID = 140` only **instructs** the switch which existing local VLAN to place the port into—IOS-XE does NOT dynamically create VLANs from RADIUS! Because `vlan 140` was missing from `C9300-LAB-SW01` (and pruned from trunk `Po1`), authorization failed!'
        },
        {
          id: 'nac109-probe-ise-result',
          label: 'Verify RADIUS `Tunnel-*` attributes returned by ISE `Eng_Lab_AuthZ` profile',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs (Result Attributes for Eng_Lab_AuthZ)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log (Access-Accept Attributes):\n' +
            '  Tunnel-Type = VLAN (13)\n' +
            '  Tunnel-Medium-Type = 802 (6)\n' +
            '  Tunnel-Private-Group-ID = "140"',
          analysis:
            'High-signal confirmation: ISE returns standard RFC 2868/3580 VLAN attributes cleanly (`Tunnel-Private-Group-ID = "140"`). Notice that even if `vlan 140` is created on `C9300-LAB-SW01`, DHCP would STILL fail unless `140` is also permitted on `Po1` trunk to `C9500-DIST`!'
        },
        {
          id: 'nac109-probe-dhcp-helper',
          label: 'Check `ip helper-address` on `C9500-DIST` `interface Vlan140`',
          command: '# On C9500-DIST:\nshow running-config interface Vlan140',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'interface Vlan140 -> ip address 10.20.140.1 255.255.255.0 | ip helper-address 10.50.20.50 (Configured).',
          analysis:
            'Unhelpful probe (+6 min MTTR): The access switch port couldn’t even enter VLAN 140 (`VLAN id 140 not found locally`) to send a DHCP Discover.'
        },
        {
          id: 'nac109-probe-dacl',
          label: 'Audit ISE Downloadable ACLs on `Eng_Lab_AuthZ`',
          command: '# ISE GUI: Policy > Results > Authorization Profiles > Eng_Lab_AuthZ',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No custom dACL attached (uses native VLAN 140 isolation).',
          analysis:
            'Unhelpful probe (+7 min MTTR): There is no dACL error; the failure is missing local VLAN 140 & trunk pruning on `C9300-LAB-SW01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac109-hyp-1',
          label: '`VLAN 140` was omitted from `C9300-LAB-SW01`’s local VLAN database and uplink trunk `Po1` `allowed vlan` list, so IOS-XE rejects ISE’s `Tunnel-Private-Group-ID = 140` dynamic VLAN assignment.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `show vlan id 140` reports not found, `Po1` excludes 140, and ISE already sends valid RFC 3580 attributes (`13 / 6 / "140"`).'
        },
        {
          id: 'nac109-hyp-2',
          label: 'ISE must send VLAN Name (`Lab_Test`) instead of numeric ID `140` for Catalyst 9300.',
          isCorrect: false,
          feedback:
            'Disproved: IOS-XE accepts numeric VLAN IDs (`140`) natively (and actually rejects VLAN names if there is any case/space typo vs local `vlan` database).'
        },
        {
          id: 'nac109-hyp-3',
          label: 'Windows 11 supplicant blocks dynamic VLAN switching via 802.1X.',
          isCorrect: false,
          feedback:
            'Disproved: dynamic VLAN assignment is completely transparent to the access-port supplicant (switch port stays untagged access).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac109-act-safe',
            label: 'Create `vlan 140` (`name Lab_Test`) in the VLAN database on `C9300-LAB-SW01` (and via Ansible/VTP-off standard template across all Lab access switches), add `140` to `Po1` `switchport trunk allowed vlan add 140` on both `C9300-LAB-SW01` and `C9500-DIST`, and clear stalled auth sessions.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: satisfies IOS-XE local VLAN database prerequisites and restores end-to-end L2 trunk transit to `C9500-DIST` SVI/DHCP without static port pinning.'
          },
          {
            id: 'nac109-act-static-vlan',
            label: 'Hardcode `switchport access vlan 140` and remove 802.1X on `Gi1/0/1-48`.',
            isSafe: false,
            feedback:
              'Violates constraint: disables 802.1X identity-based VLAN switching for corporate vs lab users.'
          },
          {
            id: 'nac109-act-vtp-client',
            label: 'Enable legacy VTP Client/Server mode on production Catalyst switches without auditing VTP revision numbers.',
            isSafe: false,
            feedback:
              'Extreme outage hazard: introducing an unverified VTP Server with a higher configuration revision number can wipe campus VLAN databases instantly.'
          }
        ],
        preconditions: [
          'Verify `vlan 140` exists and is `active` on `C9500-DIST` and permitted on BOTH sides of `Port-channel1` (`switchport trunk allowed vlan add 140`, NEVER overwriting existing allowed VLANs!).',
          'Confirm Rapid-PVST+ root bridge and DHCP snooping (`ip dhcp snooping vlan 110,120,130,140`) include VLAN 140.'
        ],
        riskWarning:
          'Always use `switchport trunk allowed vlan add 140`—omitting the keyword `add` replaces the entire trunk allowed list and immediately disconnects every existing campus VLAN on `Po1`!',
        fixCommands:
          '! On C9300-LAB-SW01 (and verify matching trunk allowed VLAN on C9500-DIST Po1x):\n' +
          'configure terminal\n' +
          ' vlan 140\n' +
          '  name Lab_Test\n' +
          ' exit\n' +
          ' ip dhcp snooping vlan 140\n' +
          ' interface Port-channel1\n' +
          '  switchport trunk allowed vlan add 140\n' +
          'end\n' +
          'clear authentication sessions interface GigabitEthernet1/0/10',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Port-channel1\n' +
          '  switchport trunk allowed vlan remove 140\n' +
          ' no vlan 140\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-LAB-SW01# show vlan id 140 | include 140\n' +
          '140  Lab_Test                         active    Gi1/0/10\n' +
          'C9300-LAB-SW01# show authentication sessions interface Gi1/0/10 details\n' +
          '  Status: Auth | Vlan Group: Vlan: 140 | IP Address: 10.20.140.25 (DHCP OK)'
      }
    }),

    // 110. MAB enabled without ip helper-address / profiling probe -> stuck in quarantine
    makeScenario({
      id: 'nac-sim-mab-no-probe',
      title: 'MAB Printers & Cameras Stuck in Quarantine Because Missing `ip helper-address` & `device-sensor` Starve ISE Profiling',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Profiling',
      stage1: {
        ticketSummary:
          'Twenty newly plugged-in Zebra label printers and Axis IP cameras on Floor 5 (`VLAN 150` Staging/Quarantine) pass initial MAB authentication (`Access-Accept`), receive an IP via DHCP, yet remain stuck forever in `Quarantine_Unknown_IoT` instead of automatically profiling and CoA-upgrading into `Printers` / `Cameras`.',
        reportedTopology:
          'Printers/Cameras -> `C9300-FL5-SW01` (`10.20.5.11`) -> Core SVI `Vlan150` (`10.20.150.1/24` on `C9500-CORE`, `ip helper-address 10.50.20.50` DHCP only) -> `ISE-PSN-01` (`10.50.10.11`).',
        initialConstraints:
          'Do not statically whitelist unknown MAC addresses in an unfiltered bypass group; preserve automatic ISE Profiling + CoA validation.'
      },
      stage2Probes: [
        {
          id: 'nac110-probe-ise-context',
          label: 'Inspect Context Visibility Endpoint attributes & Profiler probe logs on `ISE-PSN-01`',
          command:
            '# ISE GUI: Context Visibility > Endpoints > [Printer MAC] > Attributes & Administration > System > Deployment > ISE-PSN-01 Profiling Probes',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Context Visibility (00:07:4d:aa:11:22 - Zebra Printer):\n' +
            '  Endpoint Policy: Unknown   <-- Only OUI Vendor="Zebra" (10 pts, threshold=20)! Zero DHCP/CDP/LLDP/HTTP attributes!\n' +
            '  RADIUS Accounting Attributes Received: Calling-Station-ID ONLY (0 Cisco-AVPair device-sensor TLVs!)\n' +
            '  DHCP Profiler Probe Hits (Last 24h from VLAN 150): 0 packets!',
          analysis:
            'High-signal hit: ISE Profiler received ZERO `DHCP` discover/request copies (because `C9500-CORE` `Vlan150` only has `ip helper-address 10.50.20.50` pointing to DHCP, missing a second `ip helper-address 10.50.10.11` to `ISE-PSN-01`!) AND zero `CDP`/`LLDP`/`DHCP` `device-sensor` RADIUS accounting TLVs from `C9300-FL5-SW01`!'
        },
        {
          id: 'nac110-probe-switch-sensor',
          label: 'Inspect `device-sensor` config, `radius-server vsa send accounting`, and `Vlan150` `ip helper-address`',
          command:
            '# On C9300-FL5-SW01:\nshow running-config | include device-sensor|vsa send|accounting\n# On C9500-CORE:\nshow running-config interface Vlan150',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-FL5-SW01# show running-config | include device-sensor|vsa send|accounting\n' +
            'aaa accounting dot1x default start-stop group ISE-RAD-GRP\n' +
            '! MISSING: radius-server vsa send accounting\n' +
            '! MISSING: device-sensor accounting & device-sensor filter-list dhcp/lldp/cdp!\n\n' +
            'C9500-CORE# show running-config interface Vlan150\n' +
            ' ip address 10.20.150.1 255.255.255.0\n' +
            ' ip helper-address 10.50.20.50   <-- MISSING: ip helper-address 10.50.10.11 (ISE PSN DHCP Probe)!',
          analysis:
            'High-signal confirmation: Without `ip helper-address <ISE-PSN>` on `Vlan150` (and/or IOS-XE `device-sensor` + `radius-server vsa send accounting`), ISE never learns `dhcp-class-identifier` (`Option 60`: `"Zebra"`), `dhcp-parameter-request-list` (`Option 55`), or LLDP `system-description`, leaving profiling stuck at `Unknown`!'
        },
        {
          id: 'nac110-probe-coa-port',
          label: 'Verify `aaa server radius dynamic-author` client list on `C9300-FL5-SW01`',
          command: 'show running-config | section dynamic-author',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'dynamic-author includes 10.50.10.11 & 10.50.10.12 (0 CoA packets ever sent by ISE because profile stayed Unknown).',
          analysis:
            'Unhelpful probe (+6 min MTTR): ISE never triggered a CoA because the endpoint never crossed the certainty factor threshold to leave `Unknown`.'
        },
        {
          id: 'nac110-probe-dot1x-timers',
          label: 'Lower `dot1x timeout tx-period` on Floor 5 access ports',
          command: 'show authentication sessions interface Gi1/0/30 details',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Method: mab | Status: Auth (Authorized into Quarantine_Unknown_IoT).',
          analysis:
            'Unhelpful probe (+7 min MTTR): Initial MAB fallback already completed quickly; the missing step is profiling telemetry reaching ISE.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac110-hyp-1',
          label: 'Core `Vlan150` lacks `ip helper-address <ISE-PSN>` (starving ISE’s DHCP Profiler probe) and `C9300-FL5-SW01` lacks `device-sensor accounting` + `radius-server vsa send accounting`, leaving devices stuck in `Unknown` quarantine.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: ISE Profiler logs 0 DHCP probe hits and 0 `device-sensor` VSAs, matching missing helper/device-sensor lines.'
        },
        {
          id: 'nac110-hyp-2',
          label: 'Zebra printers must use 802.1X PEAP instead of MAB to be profiled.',
          isCorrect: false,
          feedback:
            'Disproved: label printers and IP cameras rely on MAB + ISE Profiling (`DHCP`/`LLDP`/`CDP`/`HTTP`).'
        },
        {
          id: 'nac110-hyp-3',
          label: 'ISE PSN CoA engine cannot send CoA over VLAN 150.',
          isCorrect: false,
          feedback:
            'Disproved: CoA travels to the switch management IP (`10.20.5.11`), not client VLAN 150, and ISE never generated a CoA because profile remained `Unknown`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac110-act-safe',
            label: 'Add `ip helper-address 10.50.10.11` (and `.12` / ISE PSN VIP) on `C9500-CORE` `Vlan150` (and target IoT SVIs) with ISE DHCP probe enabled (and/or enable IOS-XE `device-sensor accounting` + `radius-server vsa send accounting` + `access-session mac-move deny` / DHCP/LLDP filter lists on `C9300-FL5-SW01`), ensure ISE Profiling CoA is enabled (`Reauth`), and test printer renewal.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: feeds rich DHCP Option 55/60/12 + LLDP TLVs into ISE Profiling, raising certainty above threshold and triggering automatic CoA reauth from quarantine to `Printers`/`Cameras`.'
          },
          {
            id: 'nac110-act-static-all',
            label: 'Disable ISE Profiling and manually place every printer/camera MAC into an unverified `Permit_All_MAB` group.',
            isSafe: false,
            feedback:
              'Violates constraint: allows anyone spoofing a registered printer MAC to bypass IoT segmentation without ongoing profile anomaly checks.'
          },
          {
            id: 'nac110-act-snmp-only',
            label: 'Enable public SNMPv2c `read-write` polling without DHCP helper or `device-sensor`.',
            isSafe: false,
            feedback:
              'Insecure & incomplete: `SNMP` alone misses DHCP Option 55/60 OS fingerprints and exposes switch ports via weak SNMPv2c community strings.'
          }
        ],
        preconditions: [
          'Verify `Administration > System > Settings > Profiling` has `CoA Type` set to `Reauth` (avoiding disruptive Port Bounce) and the DHCP / RADIUS probes are enabled on ISE PSNs.',
          'Confirm `ip forward-protocol udp bootps` is enabled on `C9500-CORE` (default when `ip helper-address` is configured) and firewall permits `UDP 67` copies to `10.50.10.11/12`.'
        ],
        riskWarning:
          'When deploying `ip helper-address <ISE-PSN>` on high-churn SVIs, configure ISE Profiler `DHCP` + `RADIUS` probes rather than flooding ISE with legacy `NetFlow` or broadcast traffic; ensure `device-sensor` sends strictly needed DHCP/CDP/LLDP TLVs.',
        fixCommands:
          '! On C9500-CORE (forward DHCP copies to ISE PSN Profiler):\n' +
          'configure terminal\n' +
          ' interface Vlan150\n' +
          '  ip helper-address 10.50.10.11\n' +
          '  ip helper-address 10.50.10.12\n' +
          'end\n' +
          '! On C9300-FL5-SW01 (enable Device Sensor RADIUS accounting TLVs):\n' +
          'configure terminal\n' +
          ' radius-server vsa send accounting\n' +
          ' radius-server vsa send authentication\n' +
          ' device-sensor filter-list dhcp list DHCP_LIST\n' +
          '  option name host-name\n' +
          '  option name vendor-class-identifier\n' +
          '  option name parameter-request-list\n' +
          ' device-sensor filter-list lldp list LLDP_LIST\n' +
          '  tlv name system-name\n' +
          '  tlv name system-description\n' +
          ' device-sensor accounting\n' +
          ' device-sensor notify all-changes\n' +
          'end\n' +
          'clear authentication sessions interface GigabitEthernet1/0/30',
        rollbackCommands:
          'configure terminal\n' +
          ' no device-sensor accounting\n' +
          ' no device-sensor notify all-changes\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Context Visibility (00:07:4d:aa:11:22): Profile = Zebra-Printer (Certainty: 60) | AuthZ CoA = Reauth Triggered\n' +
          'C9300-FL5-SW01# show authentication sessions interface Gi1/0/30 details -> AuthZ: Permit_Label_Printers | VLAN 155'
      }
    }),

    // 111. CWA Redirect ACL blocks DNS/DHCP/ISE VIP port 8443 trapping browser
    makeScenario({
      id: 'nac-sim-cwa-acl-loop',
      title: 'Guest CWA Redirect ACL Traps Browsers by Redirecting DNS, DHCP & ISE Portal TCP/8443',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Guest CWA',
      stage1: {
        ticketSummary:
          'Visitor laptops plugging into Guest Conference Room ports (`C9300-CONF-SW01`) pass MAB and receive an IP address, yet Chrome/Safari/Edge time out immediately on `ERR_CONNECTION_TIMED_OUT` / `DNS_PROBE_FINISHED` and never render the Cisco ISE Guest Captive Portal.',
        reportedTopology:
          'Guest Laptop -> `C9300-CONF-SW01` (`ACL-CWA-REDIRECT` + `url-redirect https://guest.corp.example:8443/...`) -> Core `C9500` (`DNS 10.50.0.53`, `DHCP 10.50.20.50`) -> `ISE-PSN-01` (`10.50.10.11`, Portal `TCP 8443`).',
        initialConstraints:
          'Guests must not gain unrestricted Internet or corporate intranet access prior to accepting the Acceptable Use Policy (AUP) on the ISE CWA portal.'
      },
      stage2Probes: [
        {
          id: 'nac111-probe-c9300-acl',
          label: 'Inspect `ACL-CWA-REDIRECT` and live guest session redirect attributes on `C9300-CONF-SW01`',
          command:
            'show authentication sessions interface GigabitEthernet1/0/18 details\nshow ip access-lists ACL-CWA-REDIRECT',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-CONF-SW01# show authentication sessions interface Gi1/0/18 details\n' +
            '  Status: Auth | URL Redirect ACL: ACL-CWA-REDIRECT\n' +
            '  URL Redirect: https://guest.corp.example:8443/portal/gateway?sessionId=0A140211...\n\n' +
            'C9300-CONF-SW01# show ip access-lists ACL-CWA-REDIRECT\n' +
            'Extended IP access list ACL-CWA-REDIRECT\n' +
            '  10 permit ip any any (1482 matches)   <-- TRAPS EVERYTHING! DNS (53), DHCP, AND ISE 8443 ARE BEING REDIRECTED!',
          analysis:
            'High-signal hit: In Cisco IOS-XE **WebAuth / CWA Redirect ACLs**, **`permit` = REDIRECT TO PORTAL**, and **`deny` = DO NOT REDIRECT (ALLOW THROUGH WITHOUT HIJACK)**! Because `ACL-CWA-REDIRECT` starts with `10 permit ip any any`, even packets to `guest.corp.example:8443` and DNS `UDP 53` get HTTP-hijacked by the switch!'
        },
        {
          id: 'nac111-probe-dacl-guest',
          label: 'Inspect the companion Guest pre-auth dACL (`Guest_Redirect_dACL`) returned alongside `ACL-CWA-REDIRECT`',
          command:
            '# ISE GUI: Policy > Policy Elements > Results > Authorization > Downloadable ACLs > Guest_Redirect_dACL',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Guest_Redirect_dACL:\n' +
            '  permit udp any eq bootpc any eq bootps\n' +
            '  permit udp any any eq domain\n' +
            '  permit tcp any host 10.50.10.11 eq 8443\n' +
            '  permit tcp any any eq www\n' +
            '  permit tcp any any eq 443\n' +
            '  deny ip any any',
          analysis:
            'High-signal confirmation: The `Guest_Redirect_dACL` itself correctly allows DHCP, DNS, `10.50.10.11:8443`, and HTTP/HTTPS (`80`/`443`) for initial trigger interception. The sole defect is `ACL-CWA-REDIRECT` on the switch lacking `deny` exemptions before `permit tcp ... eq www/443`!'
        },
        {
          id: 'nac111-probe-ise-cert',
          label: 'Check ISE Portal Certificate on `TCP 8443`',
          command: '# Diagnostic client:\nopenssl s_client -connect 10.50.10.11:8443 -servername guest.corp.example',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Valid DigiCert-signed certificate for guest.corp.example; TLS handshake clean from corporate network.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Guest browsers cannot even resolve DNS (`UDP 53`) or complete a TCP handshake to `10.50.10.11:8443` because `ACL-CWA-REDIRECT` intercepts port 53 and port 8443.'
        },
        {
          id: 'nac111-probe-coa-port',
          label: 'Verify `aaa server radius dynamic-author` on `C9300-CONF-SW01`',
          command: 'show radius statistics | include CoA',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 CoA requests sent (guests never reach the portal to click Accept AUP).',
          analysis:
            'Unhelpful probe (+7 min MTTR): CoA only fires AFTER the guest submits the portal AUP form.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac111-hyp-1',
          label: '`ACL-CWA-REDIRECT` uses `10 permit ip any any`, which in IOS-XE CWA semantics tells the switch to hijack DNS (`53`), DHCP, and ISE Portal (`8443`) packets instead of exempting them (`deny`) before redirecting `80`/`443`.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `ACL-CWA-REDIRECT` shows `10 permit ip any any (1482 matches)` while `Guest_Redirect_dACL` already scopes pre-auth traffic.'
        },
        {
          id: 'nac111-hyp-2',
          label: '`Guest_Redirect_dACL` is missing `permit tcp any any eq www`.',
          isCorrect: false,
          feedback:
            'Disproved: Stage 2 shows `Guest_Redirect_dACL` includes `www` (`80`), `443`, `53`, `67/68`, and `8443`.'
        },
        {
          id: 'nac111-hyp-3',
          label: 'ISE Guest Portal service is crashed on `ISE-PSN-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `openssl s_client` directly to `10.50.10.11:8443` succeeded cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac111-act-safe',
            label: 'Update `ACL-CWA-REDIRECT` on `C9300-CONF-SW01` (and template) to **`deny` (do NOT redirect)** DHCP (`UDP 67/68`), DNS (`UDP/TCP 53`), ICMP, and ISE PSN VIP/node `TCP 8443`/`8444`/`8905` first, followed by `permit tcp any any eq www` and `permit tcp any any eq 443` (or `ip http server` / `ip http secure-server` active on switch for HTTP interception), keeping `Guest_Redirect_dACL` enforced.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: exempts DHCP, DNS, and `guest.corp.example:8443` from switch HTTP interception while continuing to trap unauthenticated guest web requests cleanly onto the ISE portal.'
          },
          {
            id: 'nac111-act-remove-redirect',
            label: 'Remove `URL Redirect ACL` from ISE `Guest_CWA_AuthZ` profile and switch `Guest_Redirect_dACL` to `permit ip any any`.',
            isSafe: false,
            feedback:
              'Violates constraint: grants instant unauthenticated internet/corporate access without AUP portal sign-in.'
          },
          {
            id: 'nac111-act-deny-all-acl',
            label: 'Change `ACL-CWA-REDIRECT` line 10 from `permit ip any any` to `deny ip any any`.',
            isSafe: false,
            feedback:
              'Breaks redirection completely: `deny` in a Redirect ACL means "never redirect anything", so browsers simply hit `Guest_Redirect_dACL` drops with zero portal redirection.'
          }
        ],
        preconditions: [
          'Verify `ip http server` (and `ip http secure-server` if redirecting HTTPS probes, plus `ip http active-session-modules none` if hardening switch management) on `C9300-CONF-SW01`—IOS-XE requires HTTP server enabled internally to serve the 302 redirect response.',
          'Confirm `Guest_Redirect_dACL` includes all ISE PSN IPs (`10.50.10.11`, `10.50.10.12`) on `TCP 8443` so PSN failover keeps CWA portals reachable.'
        ],
        riskWarning:
          'Remember the golden rule of Cisco Redirect ACLs: `deny` = BYPASS redirect (let packet go directly, such as DNS & ISE `:8443`), `permit` = INTERCEPT & redirect to portal! Never mix up Redirect ACL semantics with Security dACL semantics.',
        fixCommands:
          'configure terminal\n' +
          ' ip access-list extended ACL-CWA-REDIRECT\n' +
          '  no 10\n' +
          '  10 deny udp any any eq domain\n' +
          '  20 deny tcp any any eq domain\n' +
          '  30 deny udp any eq bootpc any eq bootps\n' +
          '  40 deny tcp any host 10.50.10.11 eq 8443\n' +
          '  50 deny tcp any host 10.50.10.12 eq 8443\n' +
          '  60 permit tcp any any eq www\n' +
          '  70 permit tcp any any eq 443\n' +
          ' exit\n' +
          ' ip http server\n' +
          ' ip http secure-server\n' +
          'end\n' +
          'clear authentication sessions interface GigabitEthernet1/0/18',
        rollbackCommands:
          'configure terminal\n' +
          ' ip access-list extended ACL-CWA-REDIRECT\n' +
          '  10 deny ip any any\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-CONF-SW01# show ip access-lists ACL-CWA-REDIRECT\n' +
          '  10 deny udp any any eq domain (44 matches)\n' +
          '  40 deny tcp any host 10.50.10.11 eq 8443 (118 matches)\n' +
          '  60 permit tcp any any eq www (12 matches) -> HTTP 302 redirect to https://guest.corp.example:8443 OK!'
      }
    }),

    // 112. ISE PSN behind load-balancer VIP SNAT breaks inbound CoA (UDP 3799) routing
    makeScenario({
      id: 'nac-sim-coa-snat-fail',
      title: 'Load-Balancer VIP SNAT in Front of ISE PSNs Breaks Inbound RFC 5176 CoA (`UDP 3799`) & NAD Identity',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 / F5 LTM RADIUS LB / Catalyst 9300 CoA',
      stage1: {
        ticketSummary:
          'After routing regional switches through a new F5 LTM RADIUS Load Balancer VIP (`10.50.100.10:1812`) using `SNAT Automap` (`10.50.100.25`) toward `ISE-PSN-01`/`02`, initial 802.1X & Guest MAB work—yet every **CoA (`UDP 3799`)** (Guest AUP login, Posture upgrade, Quarantine) times out (`CoA Timeout`), leaving guests trapped on the captive portal forever.',
        reportedTopology:
          '`C9300-REG-SW01` (`10.20.14.10`) -> F5 LTM VIP (`10.50.100.10`, SNAT `10.50.100.25`) -> `ISE-PSN-01` (`10.50.10.11`) & `ISE-PSN-02` (`10.50.10.12`). Switch `dynamic-author` lists VIP `10.50.100.10` `port 3799`.',
        initialConstraints:
          'Preserve centralized RADIUS load balancing across `ISE-PSN-01` & `ISE-PSN-02` without abandoning CoA `UDP 3799` transitions.'
      },
      stage2Probes: [
        {
          id: 'nac112-probe-coa-debug',
          label: 'Trace CoA `UDP 3799` source/destination IPs on ISE Live Logs, F5, and `C9300-REG-SW01`',
          command:
            '# On C9300-REG-SW01:\ndebug radius dynamic-author\nshow running-config | section dynamic-author\n# On ISE Live Logs: Filter CoA Events',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log (ISE-PSN-01):\n' +
            '  Auth Event: NAD L3 Source = 10.50.100.25 (F5 SNAT!) | NAS-IP-Address = 10.20.14.10\n' +
            '  CoA Event: Sending CoA-Request from 10.50.10.11:3799 -> Destination 10.50.100.25:3799 (F5 SNAT IP!!)\n' +
            '  Result: CoA Timeout — F5 LTM has NO listener / reverse NAT mapping on UDP 3799 for 10.50.100.25!\n\n' +
            'C9300-REG-SW01# show running-config | section dynamic-author\n' +
            'aaa server radius dynamic-author\n' +
            ' client 10.50.100.10 server-key 7 ...   <-- ONLY VIP listed (even if PSN sent direct to 10.20.14.10, 10.50.10.11 is untrusted!)\n' +
            ' port 3799',
          analysis:
            'High-signal hit: Dual LB-SNAT failure! Because F5 VIP enabled **SNAT Automap (`10.50.100.25`)**, ISE sees the NAD’s IP as `10.50.100.25` (or sends CoA `UDP 3799` back to `10.50.100.25` instead of `10.20.14.10`, where F5 drops unsolicited inbound UDP 3799!). Furthermore, even if ISE targets `NAS-IP-Address` (`10.20.14.10`), the CoA packet originates directly from real PSN IP `10.50.10.11`/`12`, which `C9300-REG-SW01` drops because `dynamic-author` only trusts VIP `10.50.100.10`!'
        },
        {
          id: 'nac112-probe-f5-vs',
          label: 'Inspect F5 LTM Virtual Server RADIUS persistence & SNAT profile (`tmsh`)',
          command:
            '# F5 LTM tmsh:\ntmsh list ltm virtual VS_ISE_RADIUS_1812\ntmsh show sys connection cs-server-addr 10.50.100.10',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ltm virtual VS_ISE_RADIUS_1812 {\n' +
            '  destination 10.50.100.10:1812\n' +
            '  source-address-translation { type automap }   <-- SNAT MASKED REAL NAD IP 10.20.14.10!\n' +
            '  persist { source_addr ... }\n' +
            '}',
          analysis:
            'High-signal confirmation: F5 `source-address-translation { type automap }` hides every switch behind `10.50.100.25`, breaking both per-switch NAD policies/location groups in ISE AND CoA `UDP 3799` routing.'
        },
        {
          id: 'nac112-probe-ise-guest',
          label: 'Check Guest Portal flow settings on `ISE-PSN-01`',
          command: '# ISE GUI: Work Centers > Guest Access > Portals',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Guest portal logs "AUP Accepted -> Triggering CoA", then CoA fails.',
          analysis:
            'Unhelpful probe (+6 min MTTR): The Guest portal completes normally; the break is strictly at RADIUS CoA `UDP 3799` delivery through the SNAT VIP.'
        },
        {
          id: 'nac112-probe-radius-key',
          label: 'Test `test aaa group radius` against `10.50.100.10`',
          command: 'test aaa group ISE-VIP-GRP probe-user <LAB_TEST_PW> new-code',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'User successfully authenticated via VIP 10.50.100.10.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Outbound `UDP 1812` auth to the VIP already works; inbound CoA `UDP 3799` is the failing path.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac112-hyp-1',
          label: 'F5 VIP `SNAT Automap` (`10.50.100.25`) masks `10.20.14.10` so ISE targets `10.50.100.25` for CoA `UDP 3799` (dropped by F5), and `C9300-REG-SW01` `dynamic-author` lacks the real PSN IPs `10.50.10.11`/`12`.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: F5 `tmsh` shows `type automap`, ISE sends CoA `10.50.10.11 -> 10.50.100.25:3799`, and `dynamic-author` only trusts VIP `10.50.100.10`.'
        },
        {
          id: 'nac112-hyp-2',
          label: 'Catalyst 9300 cannot accept CoA on `UDP 3799` and only supports `UDP 1700`.',
          isCorrect: false,
          feedback:
            'Disproved: `aaa server radius dynamic-author` explicitly supports `port 3799` (RFC 5176), and the packet never even reached `10.20.14.10` because ISE aimed at `10.50.100.25`.'
        },
        {
          id: 'nac112-hyp-3',
          label: 'F5 persistence sent EAP packets to different PSNs mid-handshake.',
          isCorrect: false,
          feedback:
            'Disproved: initial 802.1X/MAB completed successfully; only inbound CoA fails.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac112-act-safe',
            label: 'Disable SNAT on the F5 RADIUS VIP (`source-address-translation { type none }` using inline default-gateway / nPath DSR routing so ISE sees real NAD IP `10.20.14.10`), configure F5 `RADIUS` / `Calling-Station-Id` persistence + `server-group` / iRule or native **ISE Load Balancing** (`radius server` per PSN if direct L3 works), AND register **both real PSN IPs** (`10.50.10.11` & `10.50.10.12`) in `aaa server radius dynamic-author` (`port 3799`) on every Catalyst NAD (plus firewall `UDP 3799` permit).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: aligns with Cisco ISE + F5 Load Balancing Validated Design—zero SNAT preserves real NAD location/IP identity and lets PSNs deliver CoA (`UDP 3799`) directly to `10.20.14.10`.'
          },
          {
            id: 'nac112-act-keep-snat-add-vip',
            label: 'Keep `SNAT Automap` enabled on F5 and simply add `10.50.100.25` as a single global NAD in ISE.',
            isSafe: false,
            feedback:
              'Still breaks CoA & destroys NAC visibility: F5 still cannot route unsolicited PSN-initiated `UDP 3799` CoA through an inbound Automap SNAT back to the right branch switch, and collapses all switches into one NAD.'
          },
          {
            id: 'nac112-act-disable-coa',
            label: 'Disable CoA in ISE and shorten `reauthentication-timer` to 30 seconds across all access ports.',
            isSafe: false,
            feedback:
              'Causes massive auth storms & poor UX: forces 30s re-auth floods across thousands of endpoints and breaks instant Guest CWA / Posture transitions.'
          }
        ],
        preconditions: [
          'Confirm ISE PSNs (`10.50.10.11/12`) route return traffic for `10.20.14.10` back through the F5 inline self-IP (for No-SNAT UDP `1812` responses) OR deploy F5 Direct Server Return (`DSR`) / direct L3 PSN `radius-server load-balance` without SNAT.',
          'Register the matching CoA `UDP 3799` port (`CoA Port: 3799` in ISE Network Device -> RADIUS Authentication Settings -> CoA) identically with `port 3799` on Catalyst `dynamic-author`.'
        ],
        riskWarning:
          'Disabling SNAT on an F5 VIP in a one-arm topology without setting ISE’s default gateway (or policy-based route) to F5 creates asymmetric UDP `1812` return drops—verify `F5 inline` or `nPath DSR` topology before changing `type automap` to `none`!',
        fixCommands:
          '! Step 1 (F5 LTM No-SNAT with inline/DSR routing & RADIUS persistence):\n' +
          'tmsh modify ltm virtual VS_ISE_RADIUS_1812 source-address-translation { type none }\n' +
          '! (Remove F5 SNAT NAD 10.50.100.25 from ISE; ensure C9300-REG-SW01 10.20.14.10 is registered with CoA port 3799)\n\n' +
          '! Step 2 (On C9300-REG-SW01 — trust all real ISE PSN IPs on CoA port 3799!):\n' +
          'configure terminal\n' +
          ' aaa server radius dynamic-author\n' +
          '  client 10.50.10.11 server-key 0 <SYNCED_VAULT_SECRET>\n' +
          '  client 10.50.10.12 server-key 0 <SYNCED_VAULT_SECRET>\n' +
          '  port 3799\n' +
          'end',
        rollbackCommands:
          'tmsh modify ltm virtual VS_ISE_RADIUS_1812 source-address-translation { type automap }',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Live Log (Auth): NAD = C9300-REG-SW01 (10.20.14.10) | Result = Redirect CWA\n' +
          'ISE Live Log (CoA):  10.50.10.11 -> 10.20.14.10:3799 (CoA-ACK Received in 4 ms!)'
      }
    }),

    // 113. PSN unreachable across WAN with closed port vs critical-auth missing
    makeScenario({
      id: 'nac-sim-psn-closed-blackout',
      title: 'WAN Outage Turns Closed-Mode Catalyst Ports Into Total Site Blackout Due to Missing IBNS 2.0 Critical Auth',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IBNS 2.0 / Survivability',
      stage1: {
        ticketSummary:
          'A fiber cut severed the primary MPLS WAN circuit at Warehouse Branch `WH-12`. Local warehouse servers, VoIP phones, and Zebra docks on `C9300-WH12-SW01` sit right in the building—yet every user/phone that reauthenticates or plugs in during the WAN cut gets completely locked out (`Unauthorized`), halting shipping operations.',
        reportedTopology:
          'PCs + Cisco IP Phones + Printers -> `C9300-WH12-SW01` (IBNS 2.0 `access-session` `closed` mode) -> WAN MPLS (DOWN) -> DC `ISE-PSN-01`/`02` (`DEAD`). Local DHCP/Warehouse WMS (`10.88.5.0/24`) is healthy inside `WH-12`.',
        initialConstraints:
          'Keep `access-session` `closed` mode enforced when ISE PSNs ARE reachable, and ensure ports automatically re-authenticate back to full ISE policy once the WAN link recovers.'
      },
      stage2Probes: [
        {
          id: 'nac113-probe-c3pl-policy',
          label: 'Inspect `policy-map type control subscriber`, `aaa servers`, and `service-template` on `C9300-WH12-SW01`',
          command:
            'show aaa servers\nshow running-config | section policy-map type control subscriber|service-template|radius-server dead-criteria',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-WH12-SW01# show aaa servers\n' +
            'RADIUS: id 1, host 10.50.10.11, State: DEAD | id 2, host 10.50.10.12, State: DEAD\n\n' +
            'C9300-WH12-SW01# show running-config | section policy-map type control subscriber\n' +
            'policy-map type control subscriber ISE_CLOSED_POLICY\n' +
            ' event authentication-failure match-first\n' +
            '  10 class AAA_SVR_DOWN_UNAUTHD_HOST do-until-failure\n' +
            '   10 terminate dot1x\n' +
            '   20 terminate mab\n' +
            '   ! MISSING: activate service-template CRITICAL_DATA_ACCESS & CRITICAL_VOICE_ACCESS & authorize!!\n' +
            '  ! MISSING: event aaa-available match-all -> clear-session / reauthenticate!\n' +
            '! MISSING: radius-server dead-criteria time 5 tries 3 & automate-tester username probe-ise probe-on!',
          analysis:
            'High-signal hit: The IBNS 2.0 `policy-map` detects `AAA_SVR_DOWN_UNAUTHD_HOST`, terminates `dot1x`/`mab`, and **has NO `activate service-template CRITICAL_*` + `authorize` actions** (nor `event aaa-available` recovery, nor `dead-criteria` + `automate-tester`)! As a result, closed ports drop straight into `Unauthorized` blackout whenever the WAN drops!'
        },
        {
          id: 'nac113-probe-session-state',
          label: 'Inspect failed access port session details and interface `access-session` flags',
          command:
            'show authentication sessions interface GigabitEthernet1/0/8 details\nshow running-config interface GigabitEthernet1/0/8',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'interface GigabitEthernet1/0/8\n' +
            ' switchport access vlan 88\n' +
            ' switchport voice vlan 188\n' +
            ' access-session closed\n' +
            ' service-policy type control subscriber ISE_CLOSED_POLICY\n\n' +
            'Status: Unauthorized (No Critical Auth service-template applied; 60s stalled awaiting dead PSN before failing)',
          analysis:
            'High-signal confirmation: Confirms `access-session closed` blocks unauthenticated frames until an explicit `authorize` + `service-template` (including `voice` for IP Phones!) executes inside the `AAA_SVR_DOWN` class.'
        },
        {
          id: 'nac113-probe-local-dhcp',
          label: 'Verify local Warehouse WMS server & DHCP scope on `C9300-WH12-SW01`',
          command: 'ping 10.88.5.10',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Local Warehouse WMS (10.88.5.10) replies in <1 ms from switch SVI.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Local WMS and DHCP are completely healthy; traffic fails at the `Unauthorized` switch access port.'
        },
        {
          id: 'nac113-probe-ise-local',
          label: 'Check whether a local ISE PSN VM exists at `WH-12`',
          command: 'show ip route 10.50.10.11',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No route (WAN MPLS down); branch relies on central DC PSNs.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Confirming WAN outage only underscores why Catalyst IBNS 2.0 `Critical Auth` survivability is mandatory for WAN-attached branches.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac113-hyp-1',
          label: '`ISE_CLOSED_POLICY` lacks `activate service-template` + `authorize` under `AAA_SVR_DOWN_UNAUTHD_HOST` (for both Data and Voice domains), `event aaa-available` re-auth recovery, and `dead-criteria`/`automate-tester`, leaving closed ports blackholed during WAN loss.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `show running-config` shows `AAA_SVR_DOWN_UNAUTHD_HOST` terminating dot1x/mab with zero `service-template` or `authorize` actions.'
        },
        {
          id: 'nac113-hyp-2',
          label: 'Catalyst 9300 switches cannot survive RADIUS outages unless converted globally to `Monitor Mode` (`no access-session closed`).',
          isCorrect: false,
          feedback:
            'Disproved: IOS-XE IBNS 2.0 `Critical Auth` (`service-template CRITICAL_DATA` + `CRITICAL_VOICE` + `authorize` + `event aaa-available`) keeps `closed` mode active while gracefully admitting traffic only when all RADIUS servers are `DEAD`.'
        },
        {
          id: 'nac113-hyp-3',
          label: 'Local DHCP snooping dropped packets during the WAN cut.',
          isCorrect: false,
          feedback:
            'Disproved: ports are stuck in `Unauthorized` (`802.1X` state), blocking all L2 traffic prior to DHCP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac113-act-safe',
            label: 'Configure IBNS 2.0 survivability on `C9300-WH12-SW01`: define `service-template CRITICAL_DATA_ACCESS` (`vlan 88` / scoped local ACL) and `service-template CRITICAL_VOICE_ACCESS` (`voice`), add `radius-server dead-criteria time 5 tries 3` + `automate-tester` + `deadtime 5`, activate Critical Auth (`authorize`) under `AAA_SVR_DOWN_UNAUTHD_HOST` + `AAA_SVR_DOWN_AUTHD_HOST`, AND add `event aaa-available match-all` -> `clear-session` so ports automatically re-authenticate once WAN/ISE returns.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores branch survivability immediately during the WAN cut while maintaining strict `closed` mode when PSNs recover.'
          },
          {
            id: 'nac113-act-remove-closed',
            label: 'Permanently delete `access-session closed` and `service-policy` from all warehouse switch ports.',
            isSafe: false,
            feedback:
              'Violates constraint: permanently disables NAC access control even after WAN recovery.'
          },
          {
            id: 'nac113-act-critical-no-aaa-avail',
            label: 'Deploy `Critical Auth` `authorize` WITHOUT `event aaa-available` or `automate-tester`.',
            isSafe: false,
            feedback:
              'Breaks post-recovery enforcement: endpoints admitted into Critical Auth remain stuck unauthenticated indefinitely after WAN recovery instead of returning to full ISE policies.'
          }
        ],
        preconditions: [
          'Verify `CRITICAL_DATA_ACCESS` assigns a valid local `vlan` (or local `access-group` ACL restricting access to local WMS/Internet instead of unrestricted bypass) and `CRITICAL_VOICE_ACCESS` specifies `voice`.',
          'Confirm `test-user` / `probe-ise` username used by `automate-tester` is cleanly ignored/expected in ISE MnT or matches a harmless probe rule so MnT alarms don’t spike.'
        ],
        riskWarning:
          'Without `deadtime` + `automate-tester probe-on`, a Catalyst switch NEVER realizes a `DEAD` PSN came back online until a user triggers traffic, so `event aaa-available` would never fire automatically!',
        fixCommands:
          'configure terminal\n' +
          ' radius-server dead-criteria time 5 tries 3\n' +
          ' radius-server deadtime 5\n' +
          ' radius server ISE-PSN-01\n' +
          '  automate-tester username ise-health-probe probe-on\n' +
          ' radius server ISE-PSN-02\n' +
          '  automate-tester username ise-health-probe probe-on\n' +
          ' service-template CRITICAL_DATA_ACCESS\n' +
          '  vlan 88\n' +
          ' service-template CRITICAL_VOICE_ACCESS\n' +
          '  voice vlan\n' +
          ' class-map type control subscriber match-all AAA_SVR_DOWN_UNAUTHD_HOST\n' +
          '  match result-type aaa-timeout\n' +
          '  match authorization-status unauthorized\n' +
          ' policy-map type control subscriber ISE_CLOSED_POLICY\n' +
          '  event authentication-failure match-first\n' +
          '   10 class AAA_SVR_DOWN_UNAUTHD_HOST do-until-failure\n' +
          '    10 activate service-template CRITICAL_DATA_ACCESS\n' +
          '    20 activate service-template CRITICAL_VOICE_ACCESS\n' +
          '    30 authorize\n' +
          '    40 pause reauthentication\n' +
          '  event aaa-available match-all\n' +
          '   10 class IN_CRITICAL_AUTH do-until-failure\n' +
          '    10 clear-session\n' +
          'end\n' +
          'clear authentication sessions',
        rollbackCommands:
          'configure terminal\n' +
          ' policy-map type control subscriber ISE_CLOSED_POLICY\n' +
          '  no event aaa-available\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-WH12-SW01# show authentication sessions interface Gi1/0/8 details\n' +
          '  Status: Auth (Critical Auth) | Service Template: CRITICAL_DATA_ACCESS (Vlan 88) & CRITICAL_VOICE_ACCESS\n' +
          '! Upon WAN recovery -> automate-tester detects ALIVE -> event aaa-available fires -> clear-session -> normal 802.1X Auth restored!'
      }
    }),

    // 114. Switch-to-Switch 802.1AE MACsec MKA CKN/CAK key mismatch + jumbo MTU drop
    makeScenario({
      id: 'nac-sim-macsec-mka-mtu',
      title: 'Switch-to-Switch 802.1AE MACsec MKA CKN/CAK Key Mismatch & 32-Byte SecTAG Jumbo MTU Blackhole',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 / 9500 IOS-XE 17.12 MACsec (802.1AE)',
      stage1: {
        ticketSummary:
          'After enabling `802.1AE` switch-to-switch MACsec (`must-secure`) on a 10G dark-fiber/EoMPLS campus interconnect (`C9500-CORE` `Te1/0/10` <-> `C9300-BLDG6` `Te1/1/1`), the link never establishes `Secured` MKA state (`Init`), isolating Building 6. Later, after aligning keys in an initial lab test, small pings passed while 1500B data packets and OSPF LSUs dropped silently.',
        reportedTopology:
          '`C9500-CORE` (`Te1/0/10`, `mtu 1500`) <-> Carrier L2 Metro Circuit (max frame `1518B` untagged / `1522B` 802.1Q, or `9216B` if jumbo provisioned) <-> `C9300-BLDG6` (`Te1/1/1`, `mtu 1500`), MKA PSK (`key-chain MACSEC_KC`).',
        initialConstraints:
          'Keep `must-secure` MACsec encryption (`GCM-AES-256` or `GCM-AES-128`) enforced on the inter-building link; do not revert to unencrypted cleartext transit.'
      },
      stage2Probes: [
        {
          id: 'nac114-probe-mka-session',
          label: 'Inspect `show mka sessions`, `show key chain`, and `show macsec interface` on both switches',
          command:
            'show mka sessions interface TenGigabitEthernet1/0/10 detail\nshow macsec interface TenGigabitEthernet1/0/10\nshow key chain MACSEC_KC',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-CORE# show mka sessions interface Te1/0/10 detail\n' +
            '  Status: INIT (0 Secured) | MKA Policy: MACSEC_POL (Must-Secure)\n' +
            '  CKN: 11223344556677889900AABBCCDDEEFF   (32 hex chars on C9500-CORE)\n' +
            '  ! On C9300-BLDG6 Te1/1/1 -> CKN: 11223344556677889900AABBCCDDEE00 (MISMATCH!) + cryptographic-algorithm mismatch (aes-256-cmac vs aes-128-cmac!)\n\n' +
            'C9500-CORE# show macsec interface Te1/0/10\n' +
            '  MACsec is enabled | Cipher: GCM-AES-256 | Traffic Status: DROPPING ALL DATA (Must-Secure waiting on MKA)',
          analysis:
            'High-signal hit: First fault isolated—`CKN` (`key <id>`) and `cryptographic-algorithm` (`aes-256-cmac` vs `aes-128-cmac`) inside `key chain MACSEC_KC` do not match identically on both ends, leaving MKA stuck in `INIT` while `must-secure` blocks 100% of traffic!'
        },
        {
          id: 'nac114-probe-mtu-overhead',
          label: 'Check interface/path MTU overhead for 802.1AE SecTAG+ICV (`32B`) vs carrier L2 circuit ceiling',
          command:
            'show interfaces TenGigabitEthernet1/0/10 | include MTU\nshow mka policy MACSEC_POL',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Te1/0/10 Hardware MTU: 1500 bytes (Carrier L2 metro circuit drops Ethernet frames > 1522 bytes!)\n' +
            '802.1AE MACsec Overhead: 16B SecTAG + 16B ICV = +32 bytes per Ethernet frame!\n' +
            'Result: A normal 1500B IP packet (1518B Eth) becomes 1550B encrypted on wire -> DROPPED by 1522B carrier L2 NNI unless link/path MTU is >= 1532B (or IP MTU lowered to 1468)!',
          analysis:
            'High-signal hit: Explains the second failure! MACsec adds **32 bytes** (`16B SecTAG` + `16B ICV`) to every Ethernet frame (`1518B + 32B = 1550B`). Over a standard `1522B` Metro-E L2 circuit, `1500B` IP packets get silently dropped unless either the L2 path supports `>= 1554B` (jumbo `9100B`) OR switch L3 `ip mtu` is clamped (`1468B`)!'
        },
        {
          id: 'nac114-probe-dot1x-switch',
          label: 'Check `show dot1x all` on `C9500-CORE`',
          command: 'show dot1x all',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch-to-switch MKA uses pre-shared key-chain PSK, not host 802.1X EAPoL.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Trunk switch-to-switch MACsec uses MKA PSK (`key-chain`), independent of port-based `dot1x`.'
        },
        {
          id: 'nac114-probe-stp-port',
          label: 'Inspect Spanning Tree `show spanning-tree interface Te1/0/10`',
          command: 'show spanning-tree interface TenGigabitEthernet1/0/10',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Port state drops BPDUs because MACsec must-secure drops all non-MKA frames while MKA is INIT.',
          analysis:
            'Unhelpful probe (+7 min MTTR): STP BPDUs cannot pass until MKA reaches `Secured` state.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac114-hyp-1',
          label: 'Dual fault: mismatched `key-chain` CKN/CAK/`aes-256-cmac` parameters hold MKA in `INIT` (blocking traffic under `must-secure`), AND `32B` MACsec SecTAG+ICV overhead makes 1500B IP packets (`1550B` wire frames) exceed the `1522B` L2 circuit limit.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `show mka sessions` shows mismatched `CKN`/cipher stuck in `INIT`, and `32B` MACsec encapsulation puts 1500B IP packets at `1550B` wire size.'
        },
        {
          id: 'nac114-hyp-2',
          label: 'Catalyst 9300 UADP ASIC lacks hardware MACsec support on `Te1/1/1`.',
          isCorrect: false,
          feedback:
            'Disproved: Catalyst 9300 natively supports hardware 256-bit line-rate MACsec on uplinks (`show macsec interface` confirms MACsec enabled).'
        },
        {
          id: 'nac114-hyp-3',
          label: 'Carrier L2 metro switches intercept MKA `01:80:c2:00:00:03` frames.',
          isCorrect: false,
          feedback:
            'Wait—check: if carrier dropped EAPOL frames `C9500-CORE` would see 0 peers, whereas here both ends exchanged MKA CKNs and failed due to CKN/cipher mismatch (and if carrier drops `01:80:c2:00:00:03`, `macsec-eapol-ethertype` or carrier L2CP transparency is also checked—here CKN mismatch is directly observed).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac114-act-safe',
            label: 'Standardize identical `key chain MACSEC_KC` (`macsec` mode, matching even-length hex `CKN` `key`, identical `CAK` `key-string`, and `cryptographic-algorithm aes-256-cmac`) plus matching `mka policy MACSEC_POL` (`security-policy must-secure`, `macsec-cipher-suite gcm-aes-256`) on BOTH `C9500-CORE` and `C9300-BLDG6`, AND raise carrier L2 NNI MTU to `>= 1600B`/`9100B` (or clamp L3 `ip mtu 1468` + `ip tcp adjust-mss 1428` temporarily if carrier L2 ceiling is strictly 1522B).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: brings MKA to `Secured` (`GCM-AES-256`) immediately and prevents silent 32-byte SecTAG+ICV fragmentation/blackholes.'
          },
          {
            id: 'nac114-act-should-secure',
            label: 'Change `mka policy` to `should-secure` and delete the key-chain so traffic flows unencrypted.',
            isSafe: false,
            feedback:
              'Violates constraint: falls back to cleartext unencrypted transit across the external metro fiber circuit.'
          },
          {
            id: 'nac114-act-raise-sw-only',
            label: 'Only fix the CKN mismatch and set switch `system mtu 9198` without verifying the carrier L2 metro MTU or clamping IP MTU.',
            isSafe: false,
            feedback:
              'Causes hidden jumbo blackhole: MKA enters `Secured`, small pings pass, yet every `>1468B` IP packet (`1550B` with SecTAG+ICV) silently drops inside the `1522B` carrier switch.'
          }
        ],
        preconditions: [
          'Verify `key <CKN>` is an even number of hex digits (typically 32 or 64 hex characters) and `key-string` CAK is 64 hex chars for `aes-256-cmac` (or 32 hex chars for `aes-128-cmac`).',
          'Also check whether the carrier EoMPLS/Metro-E circuit forwards link-local `EAPOL` (`01:80:c2:00:00:03`) or requires `eapol destination-address` / L2CP transparency (Cisco IOS-XE `mka pre-shared-key` over EoMPLS can tune `eapol` destination MAC if needed).'
        ],
        riskWarning:
          'Never edit an active production MACsec `key-chain` with a single-key swap without overlapping key lifetimes (`send-lifetime`/`accept-lifetime`), or the live trunk drops instantaneously until both sides match.',
        fixCommands:
          '! Apply identically on C9500-CORE Te1/0/10 & C9300-BLDG6 Te1/1/1:\n' +
          'configure terminal\n' +
          ' key chain MACSEC_KC macsec\n' +
          '  key 11223344556677889900AABBCCDDEEFF\n' +
          '   cryptographic-algorithm aes-256-cmac\n' +
          '   key-string <64_HEX_LAB_CAK_PATTERN>\n' +
          ' mka policy MACSEC_POL\n' +
          '  macsec-cipher-suite gcm-aes-256\n' +
          '  security-policy must-secure\n' +
          ' interface TenGigabitEthernet1/0/10\n' +
          '  mka policy MACSEC_POL\n' +
          '  mka pre-shared-key key-chain MACSEC_KC\n' +
          '  macsec network-link\n' +
          '  ! If carrier circuit enforces 1522B limit until jumbo upgrade, clamp L3 SVI/routed IP MTU:\n' +
          '  ip mtu 1468\n' +
          '  ip tcp adjust-mss 1428\n' +
          'end\n' +
          'show mka sessions interface TenGigabitEthernet1/0/10',
        rollbackCommands:
          '! Revert to prior synchronized key revision (with overlapping lifetime) if key rotation fails.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-CORE# show mka sessions interface Te1/0/10\n' +
          '  Local-TxSCI: a0e0.af11.2200/0010 | Status: SECURED | Cipher: GCM-AES-256 | Peers: 1 (Secured)\n' +
          'C9500-CORE# ping 10.10.6.2 size 1468 df-bit -> Success rate is 100 percent (5/5)'
      }
    }),

    // 115. Host-facing MACsec fails across intermediate unencrypted dumb switch
    makeScenario({
      id: 'nac-sim-host-macsec-hub',
      title: 'Host-Facing 802.1AE MACsec Fails Behind Unauthorized Unmanaged Desk Mini-Switch',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / AnyConnect Host MACsec',
      stage1: {
        ticketSummary:
          'Executive Finance ports on `C9300-EXEC-SW01` enforce host-facing `802.1AE` MACsec (`EAP-TLS` + `MKA` via AnyConnect NAM, `must-secure`). Three traders plugged their laptops and desk printer into a single cubicle wall jack via an unmanaged 5-port desktop mini-switch—all three devices dropped offline instantly (`MKA Timeout`), even though plugging one laptop directly into the wall jack works cleanly.',
        reportedTopology:
          'Trader Laptops + Printer -> Unmanaged 5-Port Desktop Switch -> Wall Jack `Gi1/0/19` (`C9300-EXEC-SW01`, `macsec` + `mka policy HOST_MUST_SEC`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Keep `must-secure` host MACsec active on Executive Finance ports; do not allow unencrypted devices onto the Finance trading VLAN.'
      },
      stage2Probes: [
        {
          id: 'nac115-probe-mka-macs',
          label: 'Inspect `show mka sessions`, `show mac address-table`, and `show authentication sessions` on `Gi1/0/19`',
          command:
            'show authentication sessions interface GigabitEthernet1/0/19 details\nshow mka sessions interface GigabitEthernet1/0/19\nshow mac address-table interface GigabitEthernet1/0/19',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-EXEC-SW01# show mac address-table interface Gi1/0/19\n' +
            '  Vlan 110: 3aa1.22b0.0011 (Trader-1), 3aa1.22b0.0022 (Trader-2), 0050.5688.7711 (Printer)  <-- 3 MACs on single port!\n\n' +
            'C9300-EXEC-SW01# show mka sessions interface Gi1/0/19\n' +
            '  Status: NO MKA SESSION (0 EAPOL-MKA frames received from Gi1/0/19!)\n' +
            'C9300-EXEC-SW01# show authentication sessions interface Gi1/0/19 details\n' +
            '  Status: Unauthorized (EAPoL frames dropped by intermediate IEEE 802.1D unmanaged switch!)',
          analysis:
            'High-signal hit: By IEEE 802.1D standard, bridges/unmanaged switches **consume and drop link-local `01:80:c2:00:00:03` (`EAPOL` / `MKA` MKPDU) frames** without forwarding them! Even if `EAPOL` were bridged, `802.1AE` MACsec is strictly **hop-by-hop** (point-to-point L2 between one endpoint and one MACsec switch port) and cannot encrypt multi-host traffic behind an unmanaged switch!'
        },
        {
          id: 'nac115-probe-anyconnect-nam',
          label: 'Check AnyConnect Network Access Manager (NAM) MKA logs on Trader-1 laptop',
          command:
            '# Windows Trader-1 NAM Diagnostic:\nGet-WinEvent -LogName "Cisco AnyConnect Network Access Manager" -MaxEvents 5',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'NAM Log: EAPOL-Start sent -> No response from switch (Link Up at 1Gbps to intermediate unmanaged switch, peer MKA capability absent).',
          analysis:
            'High-signal confirmation: The laptop sees physical link Up from the desktop mini-switch, sends `EAPOL-Start` (`01:80:c2:00:00:03`), and the dumb mini-switch discards it silently.'
        },
        {
          id: 'nac115-probe-ise-cert',
          label: 'Inspect `ISE-PSN-01` Live Logs for Trader-1 MAC `3aa1.22b0.0011`',
          command: '# ISE GUI: Operations > RADIUS > Live Logs',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 RADIUS requests received from Gi1/0/19 since the desktop mini-switch was plugged in.',
          analysis:
            'Unhelpful probe (+6 min MTTR): ISE cannot authenticate an endpoint whose EAPoL frames never survive the unmanaged desk switch.'
        },
        {
          id: 'nac115-probe-cable-tdr',
          label: 'Run `test cable-diagnostics tdr interface Gi1/0/19`',
          command: 'test cable-diagnostics tdr interface GigabitEthernet1/0/19',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Physical Cat6A pairs A/B/C/D normal at 1000BASE-T.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Layer 1 cabling is healthy; the culprit is the unmanaged L2 mini-switch consuming EAPOL/MKA frames.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac115-hyp-1',
          label: 'The unauthorized unmanaged 5-port desktop mini-switch consumes link-local `01:80:c2:00:00:03` EAPOL/MKA frames per IEEE 802.1D and violates point-to-point hop-by-hop `802.1AE` host MACsec.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: 3 MAC addresses appear on `Gi1/0/19`, `show mka sessions` shows 0 MKA sessions, and NAM receives zero EAPOL responses.'
        },
        {
          id: 'nac115-hyp-2',
          label: 'ISE `Allowed Protocols` disabled MKA key generation (`MSK` export).',
          isCorrect: false,
          feedback:
            'Disproved: plugging one trader laptop directly into the wall jack works cleanly, and 0 RADIUS requests even reached ISE behind the mini-switch.'
        },
        {
          id: 'nac115-hyp-3',
          label: 'Catalyst 9300 `Gi1/0/19` ran out of MACsec hardware SA slots.',
          isCorrect: false,
          feedback:
            'Disproved: `show mka sessions` shows zero MKA frames ever reached `Gi1/0/19`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac115-act-safe',
            label: 'Remove the unauthorized unmanaged desktop mini-switch immediately and connect each Trader laptop directly to dedicated `Gi1/0/x` wall jacks (or install a managed Catalyst `C9200CX` compact MACsec-capable switch with encrypted uplink MACsec + per-port host 802.1X/MACsec if only one wall drop exists), plus enforce `single-host` / `port-security` on `must-secure` MACsec ports to detect rogue hubs.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores point-to-point `802.1AE` EAPOL/MKA adjacency between each Finance laptop and a managed MACsec switch port without breaking encryption.'
          },
          {
            id: 'nac115-act-mab-hub',
            label: 'Disable host MACsec (`no macsec`) and add all three MACs to MAB on `Gi1/0/19`.',
            isSafe: false,
            feedback:
              'Violates constraint: exposes Finance trading traffic unencrypted on the wire and leaves an unmanaged rogue hub hidden on the desk.'
          },
          {
            id: 'nac115-act-should-sec',
            label: 'Change `mka policy` on `Gi1/0/19` to `should-secure` with `multi-auth` hoping MKA passes through the dumb switch.',
            isSafe: false,
            feedback:
              'Insecure & still fails encryption: dumb switch drops `01:80:c2:00:00:03`, forcing `should-secure` to drop silently down to unencrypted cleartext.'
          }
        ],
        preconditions: [
          'Verify additional patched wall jacks in the Executive trading desk terminate cleanly back to `C9300-EXEC-SW01` (or stage a managed `C9200CX` compact switch with MACsec license).',
          'For desk printers incapable of 802.1AE MKA, patch the printer onto a dedicated isolated IoT/Printer switch port rather than sharing a Finance `must-secure` workstation drop.'
        ],
        riskWarning:
          'Never deploy `should-secure` on compliance-mandated Finance ports—an attacker or accidental unmanaged hub silently degrades encryption to cleartext without tripping an outage alert.',
        fixCommands:
          '! Step 1: Physically remove the unmanaged 5-port desktop mini-switch; patch laptops 1:1 to C9300-EXEC-SW01 ports.\n' +
          '! Step 2: Enforce single-host MACsec protection on Finance ports to prevent future rogue desk hubs:\n' +
          'configure terminal\n' +
          ' interface range GigabitEthernet1/0/19-24\n' +
          '  authentication host-mode single-host\n' +
          '  mka policy HOST_MUST_SEC\n' +
          '  macsec\n' +
          'end\n' +
          'show mka sessions interface GigabitEthernet1/0/19',
        rollbackCommands:
          '! If a legacy Cisco IP Phone + PC must share one port temporarily, move the port to multi-domain on an approved non-host-MACsec Voice+Data profile rather than leaving an unmanaged hub.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-EXEC-SW01# show mka sessions interface Gi1/0/19\n' +
          '  Status: SECURED | Cipher: GCM-AES-128 | Peer: Trader-1 (3aa1.22b0.0011) | Single-Host OK'
      }
    })
  ];

  const batch5c1Part3 = [
    // 116. TrustSec SGT missing because inline CMD header stripped across non-CTS trunk
    makeScenario({
      id: 'nac-sim-cts-cmd-strip',
      title: 'TrustSec SGT Drops to Unknown (`0`) Across Core Distribution Trunk Missing `cts manual -> propagate sgt`',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco TrustSec IOS-XE 17.12 / Inline SGT Tagging',
      stage1: {
        ticketSummary:
          'Users on `C9300-ACC-11` (`10.20.11.11`) authenticate cleanly via EAP-TLS and receive `SGT 10 (Employees)` locally on the access switch. Yet when traffic reaches `C9500-CORE` (`10.10.0.1`) or the Data Center SGACL enforcement point, packets arrive with **`SGT 0 (Unknown)`**, getting blocked from internal finance databases (`SGT 40`).',
        reportedTopology:
          'Employee Laptop (`SGT 10`) -> `C9300-ACC-11` (`Te1/1/1`) -> `C9300-DIST-01` (`Te1/0/1` ingress, `Po10` egress) -> `C9500-CORE` -> DC SGACL Enforcement.',
        initialConstraints:
          'Keep TrustSec SGACL (`SGT 10 -> SGT 40`) enforcement active on `C9500-CORE`; do not bypass `SGT 0 -> SGT 40` deny rules.'
      },
      stage2Probes: [
        {
          id: 'nac116-probe-cts-int',
          label: 'Inspect `show cts interface` and inline SGT propagation along every trunk hop (`ACC -> DIST -> CORE`)',
          command:
            '# On C9300-ACC-11, C9300-DIST-01, and C9500-CORE:\nshow cts interface TenGigabitEthernet1/1/1\nshow cts interface Port-channel10\nshow cts role-based sgt-map all',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-ACC-11# show cts interface Te1/1/1\n' +
            '  CTS Status: ENABLED (Manual) | Propagate SGT: ENABLED | Policy: 0-0 (inline CMD 0x8909 tagged)\n\n' +
            'C9300-DIST-01# show cts interface Te1/0/1\n' +
            '  CTS Status: DISABLED   <-- NO "cts manual / propagate sgt" on Distribution ingress & Po10 egress!\n\n' +
            'C9500-CORE# show cts role-based sgt-map all | include 10.20.11\n' +
            '  (0 mappings learned) | SGT Counter for Unknown (0) -> SGT 40 (Finance): 1,840 DROPS!',
          analysis:
            'High-signal hit: Inline TrustSec inserts the 6-byte **Cisco MetaData (`CMD`, EtherType `0x8909`)** L2 header carrying the source `SGT`. Because `C9300-DIST-01` trunk interfaces (`Te1/0/1` and `Po10`) lack `cts manual -> propagate sgt`, `C9300-DIST-01` drops/ignores the CMD tag on ingress and forwards plain untagged 802.1Q frames onto `Po10`, stripping `SGT 10` down to `0 (Unknown)`!'
        },
        {
          id: 'nac116-probe-sgacl-counters',
          label: 'Inspect `show cts role-based counters` on `C9500-CORE`',
          command: 'show cts role-based counters',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Source SGT   Dest SGT   SW-Denied   HW-Denied   SW-Permitted   HW-Permitted\n' +
            '0 (Unknown)  40         0           1840        0              0\n' +
            '10           40         0           0           0              0   <-- Zero SGT 10 packets ever arrive!',
          analysis:
            'High-signal confirmation: Zero `SGT 10 -> SGT 40` packets hit `C9500-CORE`; every packet from Building 11 hits `0 (Unknown) -> 40` and drops in hardware SGACL.'
        },
        {
          id: 'nac116-probe-ise-sgt',
          label: 'Check ISE Live Logs & TrustSec Matrix (`SGT 10 -> SGT 40`)',
          command: '# ISE GUI: Operations > RADIUS > Live Logs & Work Centers > TrustSec > TrustSec Policy',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE returns Cisco-AVPair = "cts:security-group-tag=000a-00" (SGT 10) cleanly; Matrix permits SGT 10 -> SGT 40.',
          analysis:
            'Unhelpful probe (+6 min MTTR): ISE already assigned `SGT 10` correctly to `C9300-ACC-11` and pushed the right `10 -> 40` SGACL; the tag vanished on the L2 trunk hops.'
        },
        {
          id: 'nac116-probe-dacl',
          label: 'Check access port dACL on `C9300-ACC-11`',
          command: 'show authentication sessions interface Gi1/0/5 details',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Gi1/0/5 Status: Auth | SGT: 10-Employees.',
          analysis:
            'Unhelpful probe (+7 min MTTR): `C9300-ACC-11` already tags ingress frames locally with `SGT 10`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac116-hyp-1',
          label: 'Intermediate switch `C9300-DIST-01` lacks `cts manual -> propagate sgt` on its access-facing (`Te1/0/1`) and core-facing (`Po10`) trunks, stripping the inline CMD (`0x8909`) SGT header so packets reach `C9500-CORE` as `SGT 0`.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `C9300-DIST-01` `show cts interface` shows `CTS Status: DISABLED` while `C9500-CORE` logs `1840 HW-Denied` for `SGT 0 -> SGT 40`.'
        },
        {
          id: 'nac116-hyp-2',
          label: '`C9500-CORE` failed to download the `10 -> 40` SGACL from ISE.',
          isCorrect: false,
          feedback:
            'Disproved: `show cts role-based counters` shows `0` packets ever arrived with `SGT 10`; all arrived as `SGT 0`.'
        },
        {
          id: 'nac116-hyp-3',
          label: 'ISE did not send `SGT 10` in the RADIUS `Access-Accept`.',
          isCorrect: false,
          feedback:
            'Disproved: `C9300-ACC-11` `show authentication sessions` confirms `SGT: 10-Employees` and `Te1/1/1` sends CMD `0x8909` frames.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac116-act-safe',
            label: 'Configure `cts manual -> propagate sgt` on BOTH ends of every L2/L3 TrustSec trunk hop (`C9300-ACC-11 Te1/1/1` <-> `C9300-DIST-01 Te1/0/1` AND `C9300-DIST-01 Po10` <-> `C9500-CORE Po10`, verifying link MTU accommodates the 6-byte CMD header `>= 1506B` / jumbo `9100B`), and if any non-CTS L2 switch sits in another path, deploy **SXP (`TCP/64999`)** as fallback.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: preserves end-to-end hardware inline CMD (`0x8909`) SGT propagation from access port to core SGACL enforcement point.'
          },
          {
            id: 'nac116-act-permit-sgt0',
            label: 'Add an SGACL permitting `SGT 0 (Unknown) -> SGT 40 (Finance)` on `C9500-CORE`.',
            isSafe: false,
            feedback:
              'Violates constraint & breaks zero-trust: lets untagged/unauthenticated hosts reach Finance servers.'
          },
          {
            id: 'nac116-act-remove-sgacl',
            label: 'Disable `cts role-based enforcement` globally on `C9500-CORE`.',
            isSafe: false,
            feedback:
              'Violates constraint: disables all TrustSec SGT microsegmentation across the core.'
          }
        ],
        preconditions: [
          'Verify every switch along the trunk supports TrustSec inline CMD (`0x8909`) in hardware (`C9200`/`C9300`/`C9500`/`C9600` Network Advantage / DNA Advantage license).',
          'Apply `cts manual` on BOTH sides of a link simultaneously—if only one side transmits `0x8909` CMD headers to a non-CTS peer, the non-CTS peer drops those EtherType `0x8909` frames!'
        ],
        riskWarning:
          'Enabling `cts manual -> propagate sgt` on only ONE side of a trunk causes the non-CTS peer to discard `0x8909` CMD frames outright! Always pair `cts manual -> propagate sgt` symmetrically on both link ends during a coordinated change.',
        fixCommands:
          '! Apply symmetrically on C9300-DIST-01 (Te1/0/1 & Po10) and verify matching cts manual on C9500-CORE Po10:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/0/1\n' +
          '  cts manual\n' +
          '   no propagate sgt\n' +
          '   propagate sgt\n' +
          ' interface Port-channel10\n' +
          '  cts manual\n' +
          '   propagate sgt\n' +
          'end\n' +
          'show cts interface TenGigabitEthernet1/0/1\n' +
          'show cts role-based counters',
        rollbackCommands:
          '! Remove cts manual symmetrically on BOTH ends of a trunk if a legacy switch cannot parse 0x8909 frames:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/0/1\n' +
          '  no cts manual\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-DIST-01# show cts interface Te1/0/1 -> CTS Status: ENABLED (Manual) | Propagate SGT: ENABLED\n' +
          'C9500-CORE# show cts role-based counters -> Source SGT 10 -> Dest SGT 40: HW-Permitted: 412 | SGT 0 drops stopped!'
      }
    }),

    // 117. SXP speaker/listener TCP 64999 version/password mismatch leaves empty SGT bindings
    makeScenario({
      id: 'nac-sim-sxp-speaker-fail',
      title: 'TrustSec SXP (`TCP/64999`) Speaker-Listener Version & Password Mismatch Leaves Firewall With Empty IP-SGT Table',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 / TrustSec SXP / Catalyst 9500 & NGFW',
      stage1: {
        ticketSummary:
          'Because a legacy metro L2 ring between Campus B and Data Center cannot carry inline `0x8909` CMD SGT headers, the team deployed **SXP (`TCP/64999`)** from `ISE-PSN-01` (`10.50.10.11`) to `DC-CORE-C9500` (`10.10.0.1`) and Firepower NGFW. Yet `DC-CORE-C9500` shows zero learned IP-to-SGT mappings, breaking SGT-based firewall & SGACL rules for Campus B.',
        reportedTopology:
          'Campus B (`C9300` -> `ISE-PSN-01` `10.50.10.11` SXP Speaker) -> DC Firewall (`10.50.10.1` -> `10.10.0.1`) -> `DC-CORE-C9500` (`10.10.0.1` SXP Listener).',
        initialConstraints:
          'Do not replace SXP with static manual `/32` IP-to-SGT bindings for dynamic DHCP user endpoints, and keep SXP MD5 password authentication enabled.'
      },
      stage2Probes: [
        {
          id: 'nac117-probe-sxp-conn',
          label: 'Inspect `show cts sxp connections` and `show cts sxp sgt-map` on `DC-CORE-C9500` + ISE SXP peers',
          command:
            '# On DC-CORE-C9500:\nshow cts sxp connections\nshow cts sxp\nshow cts sxp sgt-map\n# ISE GUI: Work Centers > TrustSec > SXP > SXP Devices',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'DC-CORE-C9500# show cts sxp\n' +
            '  SXP: Enabled | Highest Version Supported: 4 | Default Password: <Configured>\n' +
            'DC-CORE-C9500# show cts sxp connections\n' +
            '  Peer IP: 10.50.10.11 | Source IP: 10.10.0.1 | Mode: Listener | State: PendingOn (TCP Retry) | Version: --\n\n' +
            'ISE SXP Peer (10.10.0.1):\n' +
            '  Version: SXP v4 | Mode: Speaker | Password: Default Password (mismatch with C9500 key!) | State: PendingOn\n' +
            '  Note: Also check TCP/64999 firewall counters between 10.50.10.11 and 10.10.0.1!',
          analysis:
            'High-signal hit: The SXP connection between `ISE-PSN-01` (`10.50.10.11`) and `DC-CORE-C9500` (`10.10.0.1`) is stuck in **`PendingOn`** (`show cts sxp sgt-map` empty!). Common causes are TCP `64999` firewall drop, `TCP-AO`/MD5 `default password` mismatch, or SXP `version` mismatch (`v4` vs `v1` listener).'
        },
        {
          id: 'nac117-probe-sxp-debug',
          label: 'Check SXP debug/counters and firewall logs for `TCP 64999` (`10.50.10.11 <-> 10.10.0.1`)',
          command:
            '# On DC-CORE-C9500:\ndebug cts sxp event\nshow tcp brief | include 64999\n# On DC Firewall:\nshow log traffic dst-port 64999',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'DC-CORE-C9500# show tcp brief | include 64999 -> (SYN_SENT / RST on TCP MD5 signature mismatch!)\n' +
            'DC-CORE-C9500 debug cts sxp event:\n' +
            '  %CTS-4-SXP_CONN_ERR: SXP peer 10.50.10.11 TCP MD5 authentication mismatch / SXP Version negotiation failed (Firewall also logged initial deny before exception, or TCP MD5 dropped SYN)!',
          analysis:
            'High-signal confirmation: TCP `64999` SYN/ACK fails **TCP MD5 option** verification due to a mismatched SXP password (`cts sxp default password` vs ISE SXP peer password) AND/OR SXP version lock, keeping the socket stuck in `PendingOn` with zero IP-SGT bindings!'
        },
        {
          id: 'nac117-probe-ise-inline',
          label: 'Verify inline CMD `cts manual` on Campus B access ports',
          command: 'show cts interface Gi1/0/4',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Campus B cannot run inline CMD across the legacy L2 metro ring (that is why SXP was chosen).',
          analysis:
            'Unhelpful probe (+6 min MTTR): Inline CMD is irrelevant across the non-CTS metro ring; SXP `TCP 64999` is the intended transport.'
        },
        {
          id: 'nac117-probe-sgacl-policy',
          label: 'Refresh TrustSec SGACL policy downloads (`cts refresh policy`) on `DC-CORE-C9500`',
          command: 'cts refresh policy',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'SGACL matrix refreshed cleanly via PAC/RADIUS, yet IP-to-SGT map remains empty.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Policy matrix download uses RADIUS PAC (`UDP 1812`), whereas IP-to-SGT bindings arrive over SXP (`TCP 64999`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac117-hyp-1',
          label: 'The SXP (`TCP/64999`) Speaker-Listener session between `ISE-PSN-01` and `DC-CORE-C9500` is stuck in `PendingOn` due to SXP MD5 password mismatch (`TCP MD5` failure) and/or version mismatch (`v4`), leaving `sgt-map` empty.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `show cts sxp connections` shows `PendingOn`, `debug cts sxp` flags TCP MD5/version mismatch, and `sgt-map` has 0 dynamic entries.'
        },
        {
          id: 'nac117-hyp-2',
          label: 'ISE does not learn IP addresses for 802.1X endpoints unless SXP runs on access switches too.',
          isCorrect: false,
          feedback:
            'Disproved: ISE learns endpoint IP-to-SGT bindings via RADIUS Accounting (`Framed-IP-Address` from access switches) and acts as a central SXP Speaker directly to `DC-CORE-C9500`.'
        },
        {
          id: 'nac117-hyp-3',
          label: 'SXP uses `UDP 3799` CoA rather than `TCP 64999`.',
          isCorrect: false,
          feedback:
            'Disproved: RFC/Cisco SXP always uses `TCP 64999`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac117-act-safe',
            label: 'Synchronize the exact **SXP Password** (using explicit `password default` or per-peer key identically in ISE `SXP Devices` and IOS-XE `cts sxp connection peer 10.50.10.11 password default ...`), align SXP `version 4` (with `cts sxp default source-ip 10.10.0.1`), ensure `TCP/64999` is permitted bidirectionally on any transit firewall without altering TCP MD5 options (note: disable firewall TCP sequence randomization / MD5 strip if inspecting port `64999`!), and verify `State: On` with populated `sgt-map`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: establishes authenticated SXP v4 (`TCP 64999`) synchronization cleanly and populates dynamic IP-to-SGT bindings on `DC-CORE-C9500`.'
          },
          {
            id: 'nac117-act-no-pwd',
            label: 'Remove SXP password authentication (`password none`) permanently across all SXP peers.',
            isSafe: false,
            feedback:
              'Violates constraint & weakens security: allows spoofed `TCP 64999` peers to inject forged SGT mappings (`SGT 40`) into the core switch.'
          },
          {
            id: 'nac117-act-static-sgt',
            label: 'Hardcode static `cts role-based sgt-map` entries for Campus B user subnets.',
            isSafe: false,
            feedback:
              'Violates constraint & breaks granular NAC: forces entire shared DHCP subnets into one SGT instead of differentiating Employee vs Contractor vs Guest per user.'
          }
        ],
        preconditions: [
          'Verify `ip device tracking` and RADIUS `Accounting Start/Interim` (`Framed-IP-Address`) are active on Campus B switches so ISE actually possesses IP-to-SGT mappings to advertise via SXP.',
          'Remember: many stateful firewalls (ASA/FTD/PAN-OS) drop TCP packets containing **TCP MD5 Signature Option (Kind 19)** or randomize ISNs, breaking SXP MD5 authentication unless TCP sequence randomization is disabled / MD5 option allowed on `TCP 64999`!'
        ],
        riskWarning:
          'Watch out for firewalls stripping TCP Option 19 (MD5) or randomizing TCP sequence numbers on `TCP 64999`—even with matching passwords, TCP MD5 SXP will never enter `On` state through a sequence-randomizing firewall!',
        fixCommands:
          '! On DC-CORE-C9500 (align SXP v4, source-ip, and matching default password):\n' +
          'configure terminal\n' +
          ' cts sxp enable\n' +
          ' cts sxp default source-ip 10.10.0.1\n' +
          ' cts sxp default password 0 <SYNCED_SXP_PASSWORD>\n' +
          ' cts sxp connection peer 10.50.10.11 password default mode local listener\n' +
          'end\n' +
          '! Ensure ISE Work Centers > TrustSec > SXP > SXP Devices matches: Peer 10.10.0.1, Speaker, SXP v4, Password Default\n' +
          'show cts sxp connections\n' +
          'show cts sxp sgt-map',
        rollbackCommands:
          'configure terminal\n' +
          ' no cts sxp connection peer 10.50.10.11 password default mode local listener\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'DC-CORE-C9500# show cts sxp connections\n' +
          '  Peer IP: 10.50.10.11 | Source IP: 10.10.0.1 | Conn status: On | Version: 4 | Mode: Listener\n' +
          'DC-CORE-C9500# show cts sxp sgt-map | count\n' +
          '  Number of IP-SGT mappings: 418 (Campus B SGT 10/20/30 active!)'
      }
    }),

    // 118. Catalyst 9200/9300 SGACL hardware TCAM exhaustion causing fail-closed/drops
    makeScenario({
      id: 'nac-sim-sgacl-tcam-full',
      title: 'Catalyst 9200L/9300 Hardware SGACL / RBACL TCAM Exhaustion Causes Fail-Closed Drops & High CPU',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9200L / 9300 IOS-XE 17.12 / TrustSec Hardware TCAM',
      stage1: {
        ticketSummary:
          'After an architect expanded the enterprise TrustSec Matrix in Cisco ISE from 12 SGTs to 65 SGTs with granular multi-port SGACLs (`~15 ACEs` per cell) and enabled `cts role-based enforcement` across all IDF closets, `C9200L-IDF4` switches began randomly dropping newly authenticated sessions and spiking CPU (`FED` punt storms), whereas `C9300X` switches appear fine.',
        reportedTopology:
          '`C9200L-48P` (UADP 2.0 Mini ASIC) & `C9300X` -> `C9500-CORE` -> `ISE-PSN-01` (TrustSec Matrix pushing full 65x65 policy cells globally).',
        initialConstraints:
          'Maintain required TrustSec SGACL segmentation on the IDF closets without turning off all access security or exceeding UADP 2.0 Mini hardware ceilings.'
      },
      stage2Probes: [
        {
          id: 'nac118-probe-fed-tcam',
          label: 'Inspect `show platform hardware fed switch active fwd-asic resource tcam utilization` & `%CTS` / `%ACL` syslogs',
          command:
            'show platform hardware fed switch active fwd-asic resource tcam utilization\nshow cts role-based permissions\nshow logging | include TCAM|RBACL|CTS|FED',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9200L-IDF4# show platform hardware fed switch active fwd-asic resource tcam utilization\n' +
            'Table                                    Max     Used    %Used\n' +
            'Security ACL Ipv4 / RBACL (UADP 2.0 Mini) 1536    1536    100.0%   <-- 100% EXHAUSTED!\n\n' +
            'C9200L-IDF4# show logging | include TCAM|RBACL\n' +
            '%FMFP-3-OBJ_DWNLD_TO_DP_FAILED: switch 1 R0/0: fman_fp_image: CTS RBACL TCAM programming failed (No hardware entries left)\n' +
            'Result: Newly enforced SGT cells fail programming in hardware -> fail-closed drops / CPU punt overload!',
          analysis:
            'High-signal hit: Catalyst `9200L` (UADP 2.0 Mini) has a much smaller Security/RBACL TCAM (`~1.5K–2K` shared entries) than `C9300` (`5K`) or `C9300X` (`18K`)! Downloading an uncompressed 65x65 TrustSec Matrix with multi-ACE SGACLs blew through 100% of UADP 2.0 Mini’s hardware TCAM (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`)!'
        },
        {
          id: 'nac118-probe-sgt-downloaded',
          label: 'Count active local SGTs vs downloaded TrustSec Matrix cells on `C9200L-IDF4`',
          command:
            'show cts role-based sgt-map all | count\nshow cts role-based permissions | count',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Active local SGTs present on C9200L-IDF4: 4 (SGT 10, 20, 30, 99)\n' +
            'Downloaded TrustSec Matrix Policies: 1,920 ACEs across 65 SGTs (downloaded unnecessarily via Policy Download / SGACL push)!',
          analysis:
            'High-signal confirmation: `C9200L-IDF4` only hosts 4 local SGTs (`10, 20, 30, 99`), yet downloaded **1,920 ACEs** for 65 SGTs (`Data Center`, `Cloud`, `Partner` SGTs that don’t even reside on this IDF closet!), exhausting its hardware TCAM.'
        },
        {
          id: 'nac118-probe-ise-livelogs',
          label: 'Inspect ISE RADIUS Live Logs for `C9200L-IDF4`',
          command: '# ISE GUI: Operations > RADIUS > Live Logs',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Authentication Passed; RADIUS Access-Accept returned SGT cleanly.',
          analysis:
            'Unhelpful probe (+6 min MTTR): ISE reports authentication success; the failure is UADP 2.0 Mini hardware TCAM exhaustion on the `C9200L` switch.'
        },
        {
          id: 'nac118-probe-sxp',
          label: 'Verify `show cts sxp connections` on `C9200L-IDF4`',
          command: 'show cts sxp connections',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'SXP connections Up (adding MORE SXP entries actually consumes even more L3/SGT table entries!).',
          analysis:
            'Unhelpful probe (+7 min MTTR): SXP connectivity isn’t down—excessive SGACL matrix ACEs overflowing Security ACL TCAM is the root cause.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac118-hyp-1',
          label: 'Pushing a global 65x65 multi-ACE TrustSec Matrix to `C9200L-IDF4` exhausted UADP 2.0 Mini’s small Security/RBACL TCAM (`100%`), triggering `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` and fail-closed drops.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `tcam utilization` shows `1536/1536 (100.0%)` and `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` coincides with 1,920 downloaded matrix ACEs.'
        },
        {
          id: 'nac118-hyp-2',
          label: 'Catalyst 9200L IOS-XE 17.12 has a memory leak in the `authd` RADIUS daemon.',
          isCorrect: false,
          feedback:
            'Disproved: `fman_fp_image` explicitly failed hardware TCAM programming (`No hardware entries left`), not RAM/RADIUS process memory.'
        },
        {
          id: 'nac118-hyp-3',
          label: 'Inline CMD (`0x8909`) MTU dropped traffic on uplinks.',
          isCorrect: false,
          feedback:
            'Disproved: `C9300X` switches on the same campus work cleanly while `C9200L` explicitly hit TCAM `100.0%`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac118-act-safe',
            label: 'Optimize TrustSec hardware footprint immediately: (1) enable **ISE TrustSec Policy Matrix Scoping / Defender Policy** (or `TrustSec > Settings > TrustSec Work Center > Matrices` scoped per NAD/SGT group so `C9200L` switches only pull policies for destination SGTs actually enforced locally, and pull Source-SGT policies on-demand via **`cts role-based enforcement` only on destination-hosting switches/core/L3 boundaries** instead of enforcing full `N x N` egress everywhere!), (2) consolidate redundant port ACEs in SGACLs, and (3) move heavy campus enforcement off `C9200L` onto `C9300X`/`C9500-CORE`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: cuts `C9200L-IDF4` RBACL TCAM consumption by >80% (remember: ISE pushes SGACLs on-demand per *destination SGT* present on a switch—scoping local enforcement & summarizing SGACLs restores hardware forwarding!).'
          },
          {
            id: 'nac118-act-disable-cts',
            label: 'Disable TrustSec and dACLs globally across all switches permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: removes all campus endpoint microsegmentation.'
          },
          {
            id: 'nac118-act-reload-c9200',
            label: 'Reboot `C9200L-IDF4` switches nightly without changing SGACL/Matrix size.',
            isSafe: false,
            feedback:
              'Ineffective: upon reboot, the switch immediately re-downloads the exact same 1,920 ACEs from ISE and exhausts TCAM `100%` again.'
          }
        ],
        preconditions: [
          'Inspect `show platform hardware fed switch active fwd-asic resource tcam utilization` across all `C9200L` and `C9300` models (`SDM` template vs `Access` vs `Core`) to verify exact TCAM ceilings before pushing new matrices.',
          'Understand Cisco TrustSec enforcement behavior: an egress switch only downloads matrix columns for **Destination SGTs** locally present in its `sgt-map` (plus `cts manual` / SXP learned entries!)—if SXP speaker floods 65 Data Center destination SGTs down to an IDF `C9200L`, the `C9200L` downloads SGACLs for ALL 65 destination SGTs! Restrict SXP toward `C9200L` or enforce DC SGACLs at the DC Core/Firewalls!'
        ],
        riskWarning:
          'Never push global Data Center SXP bindings down to small-TCAM `C9200L` access switches with `cts role-based enforcement` enabled—the `C9200L` will pull every DC destination SGT’s SGACL matrix cell into hardware TCAM and hit `100%` exhaustion!',
        fixCommands:
          '! Step 1: Stop pushing unnecessary DC SXP bindings to C9200L IDF switches (enforce DC dest SGACLs at C9500-CORE / NGFW!)\n' +
          '! Step 2: On C9200L-IDF4, scope TrustSec enforcement & clear stale SXP/cache:\n' +
          'configure terminal\n' +
          ' ! Remove unnecessary global SXP listener from C9200L if enforcement happens at Core/NGFW, keep inline SGT tagging!\n' +
          ' no cts sxp connection peer 10.50.10.11\n' +
          'end\n' +
          'cts refresh policy\n' +
          'show platform hardware fed switch active fwd-asic resource tcam utilization',
        rollbackCommands:
          '! Re-attach scoped SXP filter (with ISE SXP Filter allowing only local campus peer-to-peer SGTs) if local east-west enforcement is required on C9200L.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9200L-IDF4# show platform hardware fed switch active fwd-asic resource tcam utilization\n' +
          'Security ACL Ipv4 / RBACL: Max 1536 | Used 214 | 13.9% Used (0 %FMFP-3-OBJ_DWNLD_TO_DP_FAILED!)'
      }
    }),

    // 119. RadSec (TCP/2083) TLS handshake fails due to mismatched SAN/trustpoint
    makeScenario({
      id: 'nac-sim-radsec-tls-fail',
      title: 'RadSec (`TCP/2083`) TLS Handshake Fails Between Catalyst 9300 & ISE Due to Trustpoint Chain & SAN Mismatch',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / RadSec (RFC 6614) / ISE 3.4',
      stage1: {
        ticketSummary:
          'Security mandated migrating branch WAN RADIUS (`UDP 1812`) to encrypted **RadSec (`TCP 2083`)** between `C9300-WAN-SW01` (`10.20.30.11`) and `ISE-PSN-01` (`10.50.10.11`). Once switched over, `show aaa servers` shows the RadSec server stuck in `DEAD` / `TLS Handshake Failed`, breaking all branch 802.1X sessions.',
        reportedTopology:
          '`C9300-WAN-SW01` (`TP_RADSEC` trustpoint enrolled via SCEP) --(WAN `TCP/2083`)--> `ISE-PSN-01` (`10.50.10.11`, RadSec Cert bound to `ise-psn01.corp.example`).',
        initialConstraints:
          'Do not revert branch WAN traffic to unencrypted cleartext UDP RADIUS (`1812`), and keep mutual TLS (`mTLS`) verification strict on `TCP 2083`.'
      },
      stage2Probes: [
        {
          id: 'nac119-probe-radsec-debug',
          label: 'Inspect `show aaa servers`, `show crypto pki certificates`, and `debug radius radsec` / TLS alerts',
          command:
            'show aaa servers\nshow crypto pki certificates TP_RADSEC\nshow logging | include RADSEC|PKI|TLS',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-WAN-SW01# show aaa servers\n' +
            'RADSEC: id 1, host 10.50.10.11, auth-port 2083, State: DEAD (TLS Handshake Failure)\n\n' +
            'C9300-WAN-SW01# show logging | include RADSEC|PKI|TLS\n' +
            '%RADSEC-3-TLS_HANDSHAKE_FAIL: Peer 10.50.10.11:2083 — %PKI-3-CERTIFICATE_INVALID_EXPIRY or Subject Name / Trustpoint CA mismatch!\n' +
            '%PKI-4-NO_CRL_CHECK or %PKI-3-CHAIN_VALIDATION_FAILED: Issuer "CN=Corp-New-SubCA-2026" missing in trustpoint TP_RADSEC! (AND ISE RadSec cert lacks Client+Server EKU / Switch TP_RADSEC lacks revocation-check none or valid CDP!)',
          analysis:
            'High-signal hit: RadSec (`RFC 6614`) requires **bidirectional mTLS**! Here `C9300-WAN-SW01`’s `TP_RADSEC` trustpoint lacks the new Issuing Sub-CA (`Corp-New-SubCA-2026`) in its CA chain (and/or `revocation-check crl` stalls when CDP isn’t reachable before auth!), failing TLS verification of `ISE-PSN-01`’s `2083` certificate!'
        },
        {
          id: 'nac119-probe-ise-radsec-cert',
          label: 'Inspect ISE `System Certificates` RadSec cert (`Server+Client EKU`, `SAN`) and `RadSec Live Logs`',
          command:
            '# ISE GUI: Administration > System > Certificates > System Certificates (Used By: RADIUS DTLS / RadSec) & Trusted Certificates\n# ISE CLI: openssl s_client check from probe host',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE-PSN-01 RadSec Certificate:\n' +
            '  Issuer: CN=Corp-New-SubCA-2026\n' +
            '  SAN: DNS=ise-psn01.corp.example (NO IP=10.50.10.11 in SAN, yet switch config uses "address ipv4 10.50.10.11" with server SAN check or missing trustpoint CA!)\n' +
            '  EKU: Server Authentication (1.3.6.1.5.5.7.3.1) ONLY — Missing Client Authentication (1.3.6.1.5.5.7.3.2) for CoA/outbound RadSec!\n' +
            '  ISE Trusted Certificates: Missing Switch Device Sub-CA / Root CA for mutual client cert auth!',
          analysis:
            'High-signal confirmation: Exposes the exact RadSec mTLS chain gaps: (1) Switch `TP_RADSEC` didn’t trust `Corp-New-SubCA-2026` (plus hostname/IP match mismatch if `match certificate` was applied), and (2) ISE’s RadSec certificate lacked `Client Authentication` EKU alongside `Server Authentication` EKU while ISE’s `Trusted Certificates` missed the switch’s CA (`Trust for client authentication`)!'
        },
        {
          id: 'nac119-probe-tcp2083',
          label: 'Test raw TCP reachability to `10.50.10.11` port `2083`',
          command: 'telnet 10.50.10.11 2083 /source-interface Loopback0',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Trying 10.50.10.11, 2083 ... Open (TCP 3-way handshake succeeds, then closes on TLS alert).',
          analysis:
            'Unhelpful probe (+6 min MTTR): TCP `2083` is open through the WAN/firewall; the failure is explicitly inside the TLS certificate validation layer.'
        },
        {
          id: 'nac119-probe-shared-secret',
          label: 'Compare RADIUS shared secrets between switch and ISE',
          command: 'show running-config | section radius server',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RFC 6614 RadSec uses a fixed placeholder shared secret "radsec" per RFC 6614; encryption/auth rely on mTLS certs.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Per RFC 6614, RadSec standardizes `"radsec"` as the dummy shared key—authentication uses mTLS X.509 certificates, not secret hashing.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac119-hyp-1',
          label: 'RadSec (`TCP/2083`) mTLS fails because switch trustpoint `TP_RADSEC` lacks `Corp-New-SubCA-2026` in its CA trust chain, ISE’s RadSec cert lacks dual `Server + Client Auth` EKU & SAN alignment, and ISE missed the switch’s issuing CA for mTLS.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `%PKI-3-CHAIN_VALIDATION_FAILED` on `C9300-WAN-SW01` matches missing `Corp-New-SubCA-2026` and incomplete EKU/Trusted Certificates on ISE.'
        },
        {
          id: 'nac119-hyp-2',
          label: 'IOS-XE 17.12 does not support RadSec CoA over `TCP/2083`.',
          isCorrect: false,
          feedback:
            'Disproved: IOS-XE Catalyst 9300 supports RadSec (`TCP 2083`) including CoA over the persistent TLS tunnel once mTLS completes.'
        },
        {
          id: 'nac119-hyp-3',
          label: 'WAN firewall blocked `TCP 2083`.',
          isCorrect: false,
          feedback:
            'Disproved: `telnet 10.50.10.11 2083` connected (`Open`) cleanly before TLS handshake aborted.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac119-act-safe',
            label: 'Complete bidirectional PKI alignment for RadSec (`TCP/2083`): import Enterprise Root + `Corp-New-SubCA-2026` cleanly into switch trustpoints (`crypto pki authenticate`), issue ISE’s RadSec cert with **BOTH** `Server Authentication` (`1.3.6.1.5.5.7.3.1`) and `Client Authentication` (`1.3.6.1.5.5.7.3.2`) EKUs + matching FQDN/SAN (`ise-psn01.corp.example`), import the switch CA into ISE `Trusted Certificates` (`Trust for client authentication` + `RadSec`), enable `RadSec` inside the ISE NAD entry (`C9300-WAN-SW01`), and bind `trustpoint client TP_RADSEC` + `trustpoint server TP_RADSEC_CA` under `radius server` `tls`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: satisfies RFC 6614 mutual TLS validation on both switch and ISE PSN cleanly, keeping branch WAN RADIUS fully encrypted inside `TCP 2083`.'
          },
          {
            id: 'nac119-act-udp-cleartext',
            label: 'Revert branch WAN switches permanently to unencrypted UDP RADIUS `1812`.',
            isSafe: false,
            feedback:
              'Violates constraint: exposes RADIUS attributes and MAB/CoA signaling over WAN without TLS encryption.'
          },
          {
            id: 'nac119-act-selfsigned-radsec',
            label: 'Disable certificate trust validation (`tls` without `trustpoint` / self-signed untrusted certs).',
            isSafe: false,
            feedback:
              'Defeats mTLS security & fails ISE checks: ISE RadSec strictly enforces client certificate verification against `Trusted Certificates`.'
          }
        ],
        preconditions: [
          'Verify synchronized NTP clocks (`< 5s` offset) on both `C9300-WAN-SW01` and `ISE-PSN-01` so mTLS certificate `NotBefore`/`NotAfter` checks never trip.',
          'Configure `revocation-check crl none` (or `ocsp crl none` ONLY if CDP/OCSP sits behind the 802.1X switch itself, avoiding circular chicken-and-egg lockouts; otherwise ensure CDP is reachable over switch management).'
        ],
        riskWarning:
          'Ensure `NAD > RADIUS Authentication Settings > Enable RadSec` is checked on the switch’s Network Device entry in ISE AND `tls idle-timeout` / `tls connection-timeout` timers match across Catalyst and ISE.',
        fixCommands:
          '! On C9300-WAN-SW01 (enroll/trust Enterprise Sub-CA & bind RadSec TLS server):\n' +
          'configure terminal\n' +
          ' crypto pki trustpoint TP_RADSEC\n' +
          '  enrollment url http://pki.corp.example/certsrv/mscep/mscep.dll\n' +
          '  revocation-check crl none\n' +
          '  source interface Loopback0\n' +
          ' radius server ISE-PSN01-RADSEC\n' +
          '  address ipv4 10.50.10.11 auth-port 2083 acct-port 2083\n' +
          '  tls\n' +
          '   port 2083\n' +
          '   trustpoint client TP_RADSEC\n' +
          '   trustpoint server TP_RADSEC\n' +
          '   match certificate SAN-MAP\n' +
          'end\n' +
          'show aaa servers',
        rollbackCommands:
          '! Re-bind previous working trustpoint or fail back to IPSec-protected UDP 1812 during approved emergency remediation window.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-WAN-SW01# show aaa servers\n' +
          'RADSEC: id 1, host 10.50.10.11, auth-port 2083, acct-port 2083, State: ALIVE (TLS Connected, Cipher: TLS_AES_256_GCM_SHA384)'
      }
    }),

    // 120. IP Phone + PC daisy-chain breaks in single-host vs multi-domain Voice VLAN
    makeScenario({
      id: 'nac-sim-phone-multi-domain',
      title: 'Cisco IP Phone + PC Daisy-Chain Fails Security Violation Because Port Uses `single-host` Instead of `multi-domain`',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IBNS 2.0 / Voice VLAN',
      stage1: {
        ticketSummary:
          'After deploying a new port template onto `C9300-FL3-SW02`, every cubicle where a Windows 11 laptop connects through the PC port on the back of a Cisco 8851 IP Phone fails—either the PC gets blocked with `Security Violation` or both the phone and laptop cycle endlessly. Standalone ports with only a laptop work fine.',
        reportedTopology:
          'Windows 11 PC (`EAP-TLS`, Data `VLAN 110`) -> Cisco 8851 IP Phone (`CDP/LLDP` + `MAB`/`802.1X`, Voice `VLAN 210`) -> `C9300-FL3-SW02` `Gi1/0/1–40` -> `ISE-PSN-01`.',
        initialConstraints:
          'Keep both Voice VLAN (`210`) and Data VLAN (`110`) authenticated separately by ISE—do not allow arbitrary unmanaged multi-PC switches (`multi-auth` unlimited) behind cubicle phones.'
      },
      stage2Probes: [
        {
          id: 'nac120-probe-port-mode',
          label: 'Inspect `show authentication sessions interface Gi1/0/14 details` and `show running-config interface Gi1/0/14`',
          command:
            'show running-config interface GigabitEthernet1/0/14\nshow authentication sessions interface GigabitEthernet1/0/14 details\nshow logging | include SESSION_MGR|AUTHMGR|VIOLATION',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-FL3-SW02# show running-config interface Gi1/0/14\n' +
            'interface GigabitEthernet1/0/14\n' +
            ' switchport access vlan 110\n' +
            ' switchport mode access\n' +
            ' switchport voice vlan 210\n' +
            ' authentication host-mode single-host   <-- ONLY PERMITS 1 MAC TOTAL ACROSS BOTH DOMAINS!\n' +
            ' access-session closed\n\n' +
            'C9300-FL3-SW02# show logging | include VIOLATION\n' +
            '%AUTHMGR-5-SECURITY_VIOLATION: Security violation on the interface GigabitEthernet1/0/14, new MAC address (a4bb.6d12.9901) is seen. Adding trap/dropping session!',
          analysis:
            'High-signal hit: `authentication host-mode single-host` allows strictly **ONE MAC address total** on the physical port! Once the Cisco 8851 IP Phone authenticates (`Domain: VOICE`, VLAN 210), the moment the daisy-chained Windows 11 laptop transmits its first frame (`a4bb.6d12.9901`), IOS-XE treats the second MAC as a `SECURITY_VIOLATION`!'
        },
        {
          id: 'nac120-probe-cdp-lldp',
          label: 'Check `show cdp neighbors interface Gi1/0/14` and ISE Live Logs for Phone vs PC',
          command:
            'show cdp neighbors GigabitEthernet1/0/14 detail\n# ISE Live Logs filter: port Gi1/0/14',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CDP Neighbor: SEP001122334455 (Cisco IP Phone 8851) | Capabilities: Host Phone Two-port MAC Relay\n' +
            'ISE Live Log: Phone 00:11:22:33:44:55 Passed MAB -> AuthZ: Cisco-IP-Phone (Cisco-AVPair: device-traffic-class=voice)!\n' +
            'Laptop a4:bb:6d:12:99:01: Never even reaches ISE because switch drops it locally on Security Violation!',
          analysis:
            'High-signal confirmation: ISE already returned `device-traffic-class=voice` for the IP phone, proving `VOICE` domain auth succeeded—the switch dropped the PC solely because `single-host` prohibits a second MAC in the `DATA` domain!'
        },
        {
          id: 'nac120-probe-ise-voice-profile',
          label: 'Inspect `Cisco-IP-Phone` Authorization Profile attributes in ISE',
          command: '# ISE GUI: Policy > Results > Authorization Profiles > Cisco-IP-Phone',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Voice Domain Permission = Enabled (`device-traffic-class=voice`).',
          analysis:
            'Unhelpful probe (+6 min MTTR): ISE already sent the exact `device-traffic-class=voice` attribute needed for IOS-XE Voice domain separation.'
        },
        {
          id: 'nac120-probe-laptop-nic',
          label: 'Check Windows 11 laptop NIC 802.1X EAP-TLS settings',
          command: '# PowerShell: Get-NetAdapter',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Laptop authenticates cleanly whenever plugged directly into the wall port without the phone.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Direct-to-wall success proves the laptop NIC and cert work; the daisy-chain failure is strictly `single-host` vs `multi-domain` on the switch port.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac120-hyp-1',
          label: 'Switch ports use `authentication host-mode single-host`, which triggers `%AUTHMGR-5-SECURITY_VIOLATION` the moment a daisy-chained PC appears behind an already-authenticated IP Phone (`multi-domain` is required for 1 Voice + 1 Data MAC).',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `show run` shows `authentication host-mode single-host`, and syslog logs `%AUTHMGR-5-SECURITY_VIOLATION` for the PC MAC behind the Cisco 8851.'
        },
        {
          id: 'nac120-hyp-2',
          label: 'CDP is disabled so the Cisco 8851 never learned `VLAN 210`.',
          isCorrect: false,
          feedback:
            'Disproved: `show cdp neighbors` sees `SEP001122334455` and the phone already authenticated into the Voice domain.'
        },
        {
          id: 'nac120-hyp-3',
          label: 'ISE does not support separate Voice and Data authentications on the same switch interface.',
          isCorrect: false,
          feedback:
            'Disproved: Cisco IBNS 2.0 `multi-domain` specifically authenticates 1 MAC in `VOICE` (`device-traffic-class=voice`) and 1 MAC in `DATA` independently on the same physical port.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac120-act-safe',
            label: 'Change `authentication host-mode single-host` to **`authentication host-mode multi-domain`** (and verify `switchport voice vlan 210`, `cdp enable` / `lldp transmit/receive`, and `access-session host-mode multi-domain`) on IP-Phone + PC cubicle ports, confirming ISE returns `Voice Domain Permission` (`device-traffic-class=voice`) for IP phones and standard `DATA` dACL/VLAN for laptops.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: admits strictly 1 authenticated MAC in the `VOICE` domain (VLAN 210) and 1 authenticated MAC in the `DATA` domain (VLAN 110) while still blocking unauthorized multi-PC hubs behind phones!'
          },
          {
            id: 'nac120-act-multi-host',
            label: 'Switch all ports to `authentication host-mode multi-host` so the phone’s authentication opens the port for the PC.',
            isSafe: false,
            feedback:
              'Severe security risk & violates constraint: `multi-host` authenticates only the FIRST MAC (the MAB phone!) and blindly allows ANY unauthenticated rogue device behind the phone with zero 802.1X!'
          },
          {
            id: 'nac120-act-multi-auth-unbounded',
            label: 'Switch to `multi-auth` with `no violation` instead of `multi-domain`.',
            isSafe: false,
            feedback:
              'Violates constraint: `multi-auth` permits unbounded MACs on the Data VLAN (opening the door to rogue desktop switches) unless tightly bounded, whereas `multi-domain` cleanly enforces `1 Voice + 1 Data`.'
          }
        ],
        preconditions: [
          'Verify ISE `Cisco-IP-Phone` Authorization Profile includes `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`); without it, IOS-XE places the phone into the `DATA` domain and still blocks the PC in `multi-domain`!',
          'Verify `switchport voice vlan 210` and `cdp enable` (plus `lldp run` for non-Cisco SIP phones) are active on the port.'
        ],
        riskWarning:
          'Never confuse **`multi-host`** (only first MAC authenticated, all subsequent MACs piggyback unauthenticated—huge NAC bypass!) with **`multi-domain`** (1 Voice MAC + 1 Data MAC, BOTH independently authenticated!).',
        fixCommands:
          'configure terminal\n' +
          ' interface range GigabitEthernet1/0/1-40\n' +
          '  switchport access vlan 110\n' +
          '  switchport voice vlan 210\n' +
          '  authentication host-mode multi-domain\n' +
          '  authentication violation restrict\n' +
          '  cdp enable\n' +
          'end\n' +
          'clear authentication sessions interface GigabitEthernet1/0/14',
        rollbackCommands:
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/14\n' +
          '  authentication host-mode single-host\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-FL3-SW02# show authentication sessions interface Gi1/0/14\n' +
          'Interface   MAC Address     Method  Domain  Status  Session ID\n' +
          'Gi1/0/14    0011.2233.4455  mab     VOICE   Auth    0A14021000000101\n' +
          'Gi1/0/14    a4bb.6d12.9901  dot1x   DATA    Auth    0A14021000000102'
      }
    }),

    // 121. Silent industrial PLC/BMS fails EAPoL timeout into Dead/Locked state
    makeScenario({
      id: 'nac-sim-silent-ot-plc',
      title: 'Silent Industrial BMS / PLC Fails 90s EAPoL Timeout & Never Wakes on Closed IBNS 2.0 Port',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst IE-3300 / C9300 IOS-XE 17.12 / OT MAB',
      stage1: {
        ticketSummary:
          'Building Management System (BMS) BACnet controllers and silent industrial PLCs plugged into `C9300-MECH-SW01` sit completely silent after power-on—they neither speak `EAPoL` nor transmit gratuitous ARP/DHCP frames until polled by the BMS server. Ports stay stuck in `Unauthorized` (`dot1x` failed / `mab` never triggers cleanly or times out after 90s) even though their MACs are registered in ISE.',
        reportedTopology:
          'Silent BMS/PLC (`00:0e:8c:44:10:02`, static IP `10.44.10.22`) -> `C9300-MECH-SW01` `Gi1/0/33` (`closed` IBNS 2.0 policy: `dot1x` first `tx-period 30` x `3`, then `mab`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Keep `access-session closed` enforced on `Gi1/0/33` and preserve dynamic ISE dACL/SGT authorization for registered BMS MACs.'
      },
      stage2Probes: [
        {
          id: 'nac121-probe-session-silent',
          label: 'Inspect `show authentication sessions interface Gi1/0/33 details`, `policy-map`, and `mac address-table`',
          command:
            'show authentication sessions interface GigabitEthernet1/0/33 details\nshow policy-map type control subscriber OT_BMS_POLICY\nshow mac address-table interface GigabitEthernet1/0/33',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-MECH-SW01# show mac address-table interface Gi1/0/33\n' +
            '  (0 dynamic MAC entries learned — silent host never transmitted any packet after link-up!)\n\n' +
            'C9300-MECH-SW01# show authentication sessions interface Gi1/0/33 details\n' +
            '  MAC Address: Unknown | Status: Unauthorized\n' +
            '  Method status: dot1x (Timeout after 90s: tx-period 30 x 3) -> mab (Running / Failed: waiting on L2 source frame from silent PLC!)\n' +
            '  Note: Port drops inbound BMS polling packets because control-direction is BOTH (not IN)!',
          analysis:
            'High-signal hit: Classic **Silent Host + Closed Port Deadlock**! (1) Default `dot1x` (`tx-period 30 x max-reauth-req 2/3`) wastes 60–90s sending unanswered EAP-Request/Identity frames, (2) MAB requires at least **one ingress Ethernet frame** from the PLC to learn its MAC—but the PLC stays silent until polled by the BMS server, AND (3) default `authentication control-direction both` blocks the BMS server’s outbound ARP/TCP poll from reaching the PLC, so neither ever speaks!'
        },
        {
          id: 'nac121-probe-ise-mab',
          label: 'Check ISE Live Logs & `Endpoint_Group_BMS` for `00:0e:8c:44:10:02`',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs & Context Visibility > Endpoints > 00:0e:8c:44:10:02',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Endpoint DB: 00:0e:8c:44:10:02 exists in Endpoint_Group_BMS (Valid!)\n' +
            'ISE Live Logs: 0 MAB RADIUS Access-Requests ever received from C9300-MECH-SW01 for 00:0e:8c:44:10:02!',
          analysis:
            'High-signal confirmation: ISE never even received a MAB request because `C9300-MECH-SW01` never learned the silent PLC’s MAC on `Gi1/0/33`, while `control-direction both` blocked the BMS server from polling it.'
        },
        {
          id: 'nac121-probe-cable-link',
          label: 'Verify physical link speed/duplex and PoE status on `Gi1/0/33`',
          command: 'show interfaces GigabitEthernet1/0/33 status',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Gi1/0/33 connected 100full.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Physical link is `connected`; the deadlock is at L2 silent-host MAC discovery under `access-session closed`.'
        },
        {
          id: 'nac121-probe-dhcp-snooping',
          label: 'Inspect `show ip dhcp snooping binding` for `10.44.10.22`',
          command: 'show ip dhcp snooping binding',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No DHCP binding (industrial PLC uses static IP 10.44.10.22).',
          analysis:
            'Unhelpful probe (+7 min MTTR): Static-IP PLCs don’t use DHCP, which is precisely why they emit zero DHCP Discover packets at boot.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac121-hyp-1',
          label: 'The silent PLC emits zero initial frames (no EAPoL, no DHCP) until polled, while `control-direction both` blocks BMS polling from reaching the PLC and 90s `dot1x` timers stall MAB MAC learning indefinitely.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `mac address-table` has 0 entries on `Gi1/0/33`, ISE sees 0 MAB attempts, and `control-direction both` blocks outbound BMS Wake/ARP polling.'
        },
        {
          id: 'nac121-hyp-2',
          label: 'ISE deleted `00:0e:8c:44:10:02` due to endpoint purge policy.',
          isCorrect: false,
          feedback:
            'Disproved: Context Visibility confirms `00:0e:8c:44:10:02` is in `Endpoint_Group_BMS`; the switch simply never sent a MAB request.'
        },
        {
          id: 'nac121-hyp-3',
          label: 'Catalyst 9300 requires `EAP-TLS` on all static-IP industrial controllers.',
          isCorrect: false,
          feedback:
            'Disproved: legacy BMS/PLCs lack 802.1X supplicants and authenticate via MAB + profiling/dACL.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac121-act-safe',
            label: 'Configure an OT/Silent-Host IBNS 2.0 profile on BMS/PLC ports: set **`authentication control-direction in`** (allowing unidirectional server->PLC ARP/ICMP/BACnet wake-up polling so the PLC replies with 1 frame to trigger MAB immediately while still blocking unauthenticated PLC ingress!), run **`mab` priority ahead of `dot1x`** (or tighten `dot1x timeout tx-period 5` + `dot1x max-reauth-req 1` so fallback takes 5s instead of 90s), and extend `inactivity-timer` (`authentication timer inactivity <sec>`) or enable ARP probes (`ip device tracking`) so quiet PLCs stay authorized.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: `control-direction in` lets the BMS server wake the silent PLC safely without opening ingress traffic from unauthenticated ports, triggering instant MAB against ISE.'
          },
          {
            id: 'nac121-act-disable-nac',
            label: 'Remove `access-session closed` and `service-policy` from `Gi1/0/33` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: opens the mechanical-room switch port to any rogue laptop plugged in.'
          },
          {
            id: 'nac121-act-static-mac',
            label: 'Configure a static CAM `mac address-table static` entry without MAB.',
            isSafe: false,
            feedback:
              'Ineffective & insecure: static CAM entries do not bypass `access-session closed` unauthorized port state and skip ISE dACL/SGT authorization.'
          }
        ],
        preconditions: [
          'Verify the port runs `authentication control-direction in` (note: in IOS-XE 17.x, check platform syntax `access-session control-direction in` / `authentication control-direction in` and pair with `mab` priority in C3PL policy).',
          'Ensure core/BMS polling subnet can send ARP/BACnet packets toward `10.44.10.22` (once `control-direction in` permits unidirectional egress out `Gi1/0/33`, the PLC replies -> MAB learns MAC -> ISE authorizes full `BMS_dACL`!).'
        ],
        riskWarning:
          'Never deploy `control-direction in` on external-facing guest ports without strict port-security/MAB closed policies, and remember to keep `reauthentication` timers gentle (`>3600s`) or `restart` timers clean on OT controllers so active Modbus/BACnet loops never stutter.',
        fixCommands:
          'configure terminal\n' +
          ' policy-map type control subscriber OT_SILENT_MAB_FIRST\n' +
          '  event session-started match-all\n' +
          '   10 class always do-until-failure\n' +
          '    10 authenticate using mab priority 10\n' +
          '    20 authenticate using dot1x retries 1 retry-time 5 priority 20\n' +
          ' interface GigabitEthernet1/0/33\n' +
          '  access-session control-direction in\n' +
          '  dot1x timeout tx-period 5\n' +
          '  dot1x max-reauth-req 1\n' +
          '  mab\n' +
          '  access-session closed\n' +
          '  service-policy type control subscriber OT_SILENT_MAB_FIRST\n' +
          'end\n' +
          '! Trigger BMS server ping/ARP poll to 10.44.10.22 -> PLC replies -> MAB authorizes cleanly!',
        rollbackCommands:
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/33\n' +
          '  no access-session control-direction in\n' +
          '  service-policy type control subscriber OT_BMS_POLICY\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-MECH-SW01# show authentication sessions interface Gi1/0/33 details\n' +
          '  MAC Address: 000e.8c44.1002 | Method: mab | Status: Auth | AuthZ: BMS_BACnet_dACL (Control-Direction: In)'
      }
    }),

    // 122. Apple/Android randomized MAC (LAA bit) invalidates static MAB & triggers profiling loop
    makeScenario({
      id: 'nac-sim-random-mac-laa',
      title: 'Apple/Android Randomized MAC (`LAA` Bit `0x02`) Breaks Static MAB Allowlists & Floods ISE Endpoint DB',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ISE 3.4 / Catalyst 9800 Wireless / MAC Randomization (LAA)',
      stage1: {
        ticketSummary:
          'Hospital staff iPads and BYOD Android tablets registered in a static MAB list (`Clinical_Tablets`) on SSID `Med-Device-MAB` suddenly fail authorization every time they reconnect or roam between buildings—and Cisco ISE Context Visibility now shows 18,000+ stale `Unknown` MAC records consuming endpoint capacity.',
        reportedTopology:
          'iPadOS 18 / Android 15 Tablets -> `C9800-WLC` (SSID `Med-Device-MAB` using MAB) -> `ISE-PSN-01` (`Endpoint Identity Group: Clinical_Tablets`).',
        initialConstraints:
          'Do not open `Med-Device-MAB` to unauthenticated access without device/user identity; keep clinical network segmentation intact.'
      },
      stage2Probes: [
        {
          id: 'nac122-probe-ise-mac-laa',
          label: 'Inspect ISE Live Logs (`Calling-Station-ID`, `Randomized MAC`) & Context Visibility endpoint growth',
          command:
            '# ISE GUI: Operations > RADIUS > Live Logs & Context Visibility > Endpoints (Filter: OUI == Unknown / Randomized MAC)',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Live Log (Clinical Tablet reconnect):\n' +
            '  Calling-Station-ID: 7A:91:44:2E:11:08   <-- 2nd hex char "A" (binary 1010 -> bit 1 = 1 -> Locally Administered Address LAA!)\n' +
            '  Matched Profile: Unknown | ISE Randomized MAC Flag: True (LAA bit set!)\n' +
            '  Registered Static MAC in Clinical_Tablets: 34:AB:37:90:12:44 (Apple Factory Burned-in OUI — no longer sent by iPadOS!)\n' +
            '  Context Visibility Endpoint DB: 18,450 stale randomized MAC entries accumulated over 14 days!',
          analysis:
            'High-signal hit: iOS/iPadOS/Android/Windows "Private Wi-Fi Address" rotates MAC addresses with the **IEEE 802 Locally Administered Address (`LAA`) bit (`0x02`)** set (second hex nibble is `2, 6, A, E`—here `7A:...`)! Every time a tablet reconnects or switches SSID, its MAC changes away from the static `Clinical_Tablets` MAB entry, failing authorization AND bloating ISE’s Endpoint DB!'
        },
        {
          id: 'nac122-probe-c9800-client',
          label: 'Inspect `show wireless client summary` and `Random MAC` telemetry on `C9800-WLC`',
          command:
            '# On C9800-WLC:\nshow wireless client mac-address 7a91.442e.1108 detail\nshow wireless stats client detail | include Random|MAB',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9800-WLC# show wireless client mac-address 7a91.442e.1108 detail\n' +
            '  Client MAC: 7a91.442e.1108 (Locally Administered / Randomized MAC)\n' +
            '  Policy Profile: Med-Device-MAB -> Auth Failed (MAB Reject from ISE)',
          analysis:
            'High-signal confirmation: Confirms the tablet connects with an LAA randomized MAC (`7a91...`) that mismatches its factory burned-in MAC registered in ISE.'
        },
        {
          id: 'nac122-probe-rf-roam',
          label: 'Check 5 GHz RF coverage and `802.11r` roaming counters on `C9800-WLC`',
          command: 'show wlan name Med-Device-MAB',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RF RSSI -58 dBm, SNR 32 dB; association clean before ISE MAB Reject.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Wi-Fi RF association succeeds cleanly; RADIUS MAB fails because the LAA MAC isn’t in the static allowlist.'
        },
        {
          id: 'nac122-probe-ise-ad',
          label: 'Verify Active Directory lookup health on `ISE-PSN-01`',
          command: '# ISE GUI: Administration > Active Directory > Diagnostics',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AD connection healthy (note: MAB doesn’t even query AD user groups).',
          analysis:
            'Unhelpful probe (+7 min MTTR): Static MAB checks ISE Endpoint Identity Groups, not Active Directory user auth.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac122-hyp-1',
          label: 'Mobile OS MAC Randomization (`LAA` bit `x2/x6/xA/xE` in first octet) replaces factory MACs on `Med-Device-MAB`, invalidating static MAB allowlists and flooding ISE Context Visibility with stale LAA MAC entries.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `Calling-Station-ID` `7A:91:...` carries the LAA bit (`A`), ISE flags `Randomized MAC: True`, and Context Visibility accumulated 18,450 stale MACs.'
        },
        {
          id: 'nac122-hyp-2',
          label: 'Catalyst 9800 rewrites client MAC addresses during CAPWAP encapsulation.',
          isCorrect: false,
          feedback:
            'Disproved: C9800 preserves client MACs transparently; the OS client itself generates the `LAA` MAC.'
        },
        {
          id: 'nac122-hyp-3',
          label: 'Cisco ISE Endpoint Licensing blocked all MAB authentications.',
          isCorrect: false,
          feedback:
            'Disproved: valid factory-MAC medical sensors still pass MAB; only LAA-randomized tablets fail.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac122-act-safe',
            label: 'Migrate MDM-managed clinical iPads/tablets away from fragile MAB onto **WPA2/WPA3-Enterprise `802.1X` (`EAP-TLS`)** with MDM-enforced Wi-Fi profiles (Jamf/Intune pushes client certificate + sets `DisableMACAddressRandomization=true` ONLY for the corporate `Med-Device-TLS` SSID if correlation is needed, while identity relies cryptographically on the X.509 cert!), AND configure ISE **Randomized MAC (`Endpoint:IsRandomizedMAC == True`)** policy rules + aggressive purge policy (`7 days` for Unknown/LAA endpoints) to route any remaining LAA devices cleanly to BYOD/Guest onboarding instead of polluting static MAB groups.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: decouples managed tablet trust from spoofable/rotating MAC addresses via EAP-TLS certificates while governing LAA traffic and Endpoint DB bloat.'
          },
          {
            id: 'nac122-act-allow-laa-mab',
            label: 'Create an ISE Authorization Rule allowing ALL `Randomized MAC == True` devices directly into `Clinical_Tablets` VLAN.',
            isSafe: false,
            feedback:
              'Critical security breach: lets any random visitor smartphone with Private Wi-Fi Address enabled straight onto the protected clinical network.'
          },
          {
            id: 'nac122-act-manual-readd',
            label: 'Keep static MAB and ask clinicians to call Helpdesk to re-register new randomized MACs every 2 weeks.',
            isSafe: false,
            feedback:
              'Operationally unsustainable & still leaks stale DB entries: iOS/Android rotate private MACs per SSID and across OS resets/updates.'
          }
        ],
        preconditions: [
          'Verify MDM (`Jamf` / `Intune`) manages the clinical iPads/Android tablets and can push SCEP `EAP-TLS` certificates + SSID profiles.',
          'Check `Administration > Identity Management > Settings > Endpoint Purge` in ISE to ensure an automated purge policy cleans `Unknown` / `Randomized MAC` endpoints safely.'
        ],
        riskWarning:
          'Never rely on static MAB for modern smartphones/tablets—every major OS enables LAA MAC randomization by default; use `802.1X EAP-TLS` for managed mobile fleets and ISE `Randomized MAC` conditions + short purge TTLs for Guest/BYOD.',
        fixCommands:
          '# Step 1: MDM (Intune/Jamf) -> Push Med-Device-TLS WPA3/WPA2-Enterprise EAP-TLS profile + SCEP Client Cert\n' +
          '#         (Optional on corporate managed SSID only: DisableMACAddressRandomization = true)\n' +
          '# Step 2: ISE GUI -> Policy > Policy Sets > Clinical_Wireless:\n' +
          '#   Rule 1: EAP-TLS + Cert SAN/AD/MDM -> Permit Clinical_Tablets\n' +
          '#   Rule 2: MAB + EndPoints:IsRandomizedMAC == TRUE -> Redirect to BYOD/Onboarding Notice (never Clinical VLAN!)\n' +
          '# Step 3: ISE GUI -> Administration > Identity Management > Settings > Endpoint Purge:\n' +
          '#   Add Purge Rule: ElapsedDays > 7 AND EndpointGroup == Unknown (or IsRandomizedMAC == TRUE) -> Purge Daily',
        rollbackCommands:
          '# Keep Med-Device-MAB running strictly for legacy non-EAP sensors while waves of managed iPads migrate onto Med-Device-TLS.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Live Log: Passed EAP-TLS | Device: iPad-Clinic-09 (Cert CN=ipad-09.corp.example) | AuthZ: Permit_Clinical_Tablets\n' +
          'ISE Endpoint Purge Report: Purged 18,450 stale LAA entries -> Endpoint DB healthy'
      }
    }),

    // 123. Incomplete PAN-to-PSN replication leaving stale policy on remote site PSN
    makeScenario({
      id: 'nac-sim-pan-sync-stale',
      title: 'Broken ISE PAN-to-PSN Replication Leaves Remote Site PSN Enforcing Stale Yesterday Policies',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 Distributed Deployment / Replication',
      stage1: {
        ticketSummary:
          'An engineer added 25 new contractor endpoints and updated an Authorization Rule on the Primary PAN (`ISE-PAN-01`) 3 hours ago. HQ users authenticating via `ISE-PSN-01` receive the updated policy cleanly, yet Tokyo branch users authenticating via local `ISE-PSN-TYO` (`10.80.10.11`) are still hitting yesterday’s deleted rule and denying the new endpoints.',
        reportedTopology:
          'Primary PAN (`ISE-PAN-01`, `10.50.10.5`) --(WAN IPsec)--> Tokyo Remote PSN (`ISE-PSN-TYO`, `10.80.10.11`).',
        initialConstraints:
          'Do not point Tokyo switches permanently across the high-latency trans-Pacific WAN to `ISE-PSN-01` or prematurely promote a Secondary PAN without investigating replication.'
      },
      stage2Probes: [
        {
          id: 'nac123-probe-deployment-sync',
          label: 'Check ISE `System > Deployment` replication status and `show logging application` / disk space on `ISE-PSN-TYO`',
          command:
            '# ISE GUI: Administration > System > Deployment (Check Sync Status column)\n# On ISE-PSN-TYO CLI:\nshow disks\nshow application status ise',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE GUI Deployment Status:\n' +
            '  ISE-PSN-01 (HQ):  Node Status: Connected | Sync Status: Sync Completed\n' +
            '  ISE-PSN-TYO (Tokyo): Node Status: Sync Failed / Out of Sync (Last Sync: 26 hours ago!)\n\n' +
            'ISE-PSN-TYO/admin# show disks\n' +
            '  /opt : 99% used (0 MB available!)   <-- /opt DISK FULL ON ISE-PSN-TYO + Replication logs confirm ORA/DB write stall & WAN TCP 12001/1521 drops!',
          analysis:
            'High-signal hit: `ISE-PSN-TYO` has been **`Out of Sync` for 26 hours** because its `/opt` partition hit **`99%` / `0 MB free`** (plus any blocked replication port `TCP 12001`/`1521` breaks DB sync)! When `/opt` fills up or replication fails, the remote PSN continues serving its **stale local cached Oracle/config DB** from yesterday while rejecting new PAN policy updates!'
        },
        {
          id: 'nac123-probe-wan-ports',
          label: 'Verify PAN-to-PSN replication port reachability (`TCP 12001`, `1521`, `8905`, `443`) & `ise-messaging` logs',
          command:
            '# On ISE-PAN-01 CLI:\nshow logging application ise-psc.log | include replication|10.80.10.11\ntest tcp 10.80.10.11 12001',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ise-psc.log: Replication push to ISE-PSN-TYO (10.80.10.11) failed: Target DB tablespace / /opt disk full (also verify TCP 12001 JGroups / 1521 Oracle Data Guard / 443 REST sync open!).',
          analysis:
            'High-signal confirmation: Confirms `ISE-PAN-01` failed to commit config replication packets into `ISE-PSN-TYO` due to the `/opt` disk exhaustion on the Tokyo node.'
        },
        {
          id: 'nac123-probe-tokyo-switch',
          label: 'Inspect `show aaa servers` on Tokyo `C9300-TYO-SW01`',
          command: 'show aaa servers',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE-PSN-TYO (10.80.10.11) is ALIVE and answering RADIUS rapidly using stale local DB.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Tokyo switches talk to `ISE-PSN-TYO` cleanly—which makes the problem deceptive until you inspect ISE Deployment Sync status.'
        },
        {
          id: 'nac123-probe-ad-tyo',
          label: 'Check Active Directory DC replication in Tokyo',
          command: '# Windows DC:\nrepadmin /replsummary',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AD replication 0 errors across all sites.',
          analysis:
            'Unhelpful probe (+7 min MTTR): AD is synchronized; the missing policy edits and newly created ISE internal/endpoint entries sit inside ISE’s own PAN-to-PSN replication queue.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac123-hyp-1',
          label: '`ISE-PSN-TYO` is `Out of Sync` with `ISE-PAN-01` (`99%` `/opt` disk exhaustion preventing DB replication writes), leaving Tokyo PSN serving yesterday’s cached authorization policy.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: Deployment UI shows `Out of Sync (26h)`, `show disks` confirms `/opt 99%` full, and `ise-psc.log` logs replication write failures.'
        },
        {
          id: 'nac123-hyp-2',
          label: 'Catalyst switches in Tokyo cached yesterday’s ISE Authorization Policy locally.',
          isCorrect: false,
          feedback:
            'Disproved: Catalyst switches do not cache ISE policy rules; `ISE-PSN-TYO` itself returned the stale `Access-Accept` / `DenyAccess` decisions.'
        },
        {
          id: 'nac123-hyp-3',
          label: 'ISE PAN policy edits require rebooting every PSN to take effect.',
          isCorrect: false,
          feedback:
            'Disproved: HQ `ISE-PSN-01` applied the updates dynamically within seconds via healthy PAN-to-PSN replication.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac123-act-safe',
            label: 'Free `/opt` disk space safely on `ISE-PSN-TYO` (delete stale local core dumps, old support bundles, and excess logs via Cisco ISE `application configure ise` / `delete` CLI—NEVER arbitrary OS root deletions), verify PAN<->PSN replication ports (`TCP 12001, 1521, 8905, 443`) are open, execute **Manual Sync (`Sync`)** strictly on `ISE-PSN-TYO` from `ISE-PAN-01` GUI (`Administration > System > Deployment`), and wait until `Sync Completed` before retesting Tokyo endpoints.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: clears the `/opt` disk block safely, restores full Primary PAN -> Tokyo PSN database parity, and returns Tokyo to up-to-date local policy enforcement.'
          },
          {
            id: 'nac123-act-promote-secondary',
            label: 'Force-promote Secondary PAN to Primary PAN immediately.',
            isSafe: false,
            feedback:
              'Risky & ineffective: causes unnecessary PAN failover/split-brain risk and still cannot write into `ISE-PSN-TYO`’s full `/opt` disk.'
          },
          {
            id: 'nac123-act-deregister-blind',
            label: 'Deregister and delete `ISE-PSN-TYO` from the cluster right away during business hours.',
            isSafe: false,
            feedback:
              'Violates constraint & drops local Tokyo auth: deregistering restarts ISE services and forces Tokyo switches onto high-latency WAN PSNs (or outages).'
          }
        ],
        preconditions: [
          'Take a fresh Configuration & Operational Backup on `ISE-PAN-01` before running `Manual Sync` or clearing logs.',
          'Check `dir disk:/` on `ISE-PSN-TYO` (`support-bundles`, `corefiles`, `backup`, `log` archives) to confirm why `/opt` hit `99%` (e.g., forgotten debug/tcpdump capture or unpurged support bundle).'
        ],
        riskWarning:
          'Never trigger `Manual Sync` across dozens of PSNs simultaneously during peak morning logins (`Manual Sync` causes a full DB snapshot push and temporary ISE service reload on the target PSN—sync only the single out-of-sync node `ISE-PSN-TYO`!).',
        fixCommands:
          '! Step 1: On ISE-PSN-TYO CLI — inspect and safely clean stale bundles/logs consuming /opt:\n' +
          'dir disk:/\n' +
          '! Remove old forgotten tcpdump/support-bundles via authorized ISE CLI:\n' +
          'delete disk:/ise-support-bundle-old.tar.gz\n' +
          'application configure ise   ! Option [1] Reset/Clean stale logs if needed safely\n' +
          'show disks   ! Verify /opt < 75%\n\n' +
          '! Step 2: On ISE-PAN-01 GUI -> Administration > System > Deployment:\n' +
          '!   Select ISE-PSN-TYO -> Click "Sync" (Targeted single-node Manual Sync)\n' +
          '! Step 3: Verify Deployment UI = "Sync Completed" -> re-test Tokyo port.',
        rollbackCommands:
          '! Temporarily shift Tokyo NAD priority to Secondary DC PSN across WAN ONLY if ISE-PSN-TYO disk expansion/VM rebuild is needed.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE-PSN-TYO/admin# show disks -> /opt : 48% used (112 GB free)\n' +
          'ISE Deployment Status (ISE-PSN-TYO): Connected | Sync Status: Sync Completed\n' +
          'ISE-PSN-TYO Live Log: Matched NEW AuthZ Rule (Contractor_Updated_2026) -> Passed!'
      }
    }),

    // 124. BYOD dual-SSID vs single-SSID captive portal HSTS certificate block
    makeScenario({
      id: 'nac-sim-byod-hsts-portal',
      title: 'BYOD Captive Portal Blocked by Browser HSTS Certificate Error (`NET::ERR_CERT_AUTHORITY_INVALID`)',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ISE 3.4 BYOD / Captive Portal / TLS HSTS',
      stage1: {
        ticketSummary:
          'New employee personal iPhones and laptops joining the `BYOD-Onboard` SSID (Single-SSID BYOD flow) fail captive portal redirection—Chrome, Edge, and Safari show a hard **`NET::ERR_CERT_AUTHORITY_INVALID`** HSTS error with **no "Proceed anyway" button**, preventing users from ever reaching the ISE BYOD NSP/certificate provisioning wizard.',
        reportedTopology:
          'Personal iOS/Android/Windows BYOD -> `C9800-WLC` (`BYOD-Onboard` SSID -> CWA Redirect to `https://byod.corp.example:8443/portal/...`) -> `ISE-PSN-01` (`Portal` cert issued by Internal Private Enterprise Sub-CA).',
        initialConstraints:
          'Unmanaged personal BYOD devices MUST NOT require manually importing an internal Enterprise Root CA before they can even open the onboarding portal.'
      },
      stage2Probes: [
        {
          id: 'nac124-probe-portal-cert',
          label: 'Inspect ISE `Portal` Certificate chain (`TCP 8443`) and Captive Portal redirect URL',
          command:
            '# Diagnostic client / OpenSSL:\nopenssl s_client -connect byod.corp.example:8443 -servername byod.corp.example -showcerts\n# ISE GUI: Administration > System > Certificates > System Certificates (Used By: Portal)',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Portal Certificate (byod.corp.example:8443):\n' +
            '  Issuer: CN=Corp-Internal-Issuing-SubCA (Private Enterprise PKI!)\n' +
            '  Subject / SAN: DNS=byod.corp.example\n' +
            'Browser Console on Unmanaged BYOD Laptop:\n' +
            '  1) User typed https://mail.corp.example (HSTS preloaded/cached!) -> WLC redirected HTTPS or Portal hit https://byod.corp.example:8443\n' +
            '  2) *.corp.example has HSTS (`Strict-Transport-Security: max-age=31536000; includeSubDomains`)!\n' +
            '  3) Because unmanaged BYOD device does NOT trust Corp-Internal-Issuing-SubCA yet AND corp.example enforces HSTS, browser HARD-BLOCKS with zero bypass!',
          analysis:
            'High-signal hit: Classic BYOD Chicken-and-Egg **PKI + HSTS Trap**! Unmanaged personal devices don’t trust your internal Enterprise Sub-CA yet (that’s the whole reason they are hitting the BYOD portal to download it!). Serving the `Portal` on `byod.corp.example:8443` signed by an internal private CA—especially under an `includeSubDomains` HSTS parent domain—causes browsers to hard-block `NET::ERR_CERT_AUTHORITY_INVALID` with zero click-through!'
        },
        {
          id: 'nac124-probe-cwa-redirect',
          label: 'Inspect `ACL-BYOD-REDIRECT` and `RFC 8910` DHCP Option `114` / HTTP interception behavior on `C9800-WLC`',
          command:
            '# On C9800-WLC:\nshow ip access-lists ACL-BYOD-REDIRECT\nshow wlan name BYOD-Onboard | include Captive|Web',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ACL-BYOD-REDIRECT allows DNS/DHCP/8443 and redirects TCP 80 (plus HTTPS interception enabled!), while DHCP Option 114 (RFC 8910 Captive Portal API) is NOT configured.',
          analysis:
            'High-signal confirmation: Intercepting HSTS-protected HTTPS sites directly on the WLC AND presenting an untrusted internal-CA Portal cert on `:8443` guarantees browser HSTS lockouts (`ERR_CERT_AUTHORITY_INVALID`).'
        },
        {
          id: 'nac124-probe-ise-scep',
          label: 'Check ISE SCEP / Internal CA profile inside `Work Centers > BYOD`',
          command: '# ISE GUI: Work Centers > BYOD > Portals & Components > CA Certificates',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Internal BYOD CA is active and healthy (never reached because browser blocks port 8443 before portal loads).',
          analysis:
            'Unhelpful probe (+6 min MTTR): The BYOD SCEP engine only runs AFTER the user logs into the `:8443` web portal.'
        },
        {
          id: 'nac124-probe-radius-auth',
          label: 'Inspect ISE RADIUS Live Logs for BYOD initial MAB association',
          command: '# ISE GUI: Operations > RADIUS > Live Logs',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Initial association Passed; CWA URL Redirect pushed cleanly to C9800.',
          analysis:
            'Unhelpful probe (+7 min MTTR): RADIUS redirect signaling works; the block occurs in the browser’s TLS/HSTS check on `:8443`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac124-hyp-1',
          label: 'ISE’s `:8443` `Portal` certificate is signed by an internal private CA (untrusted by unmanaged BYOD devices) under an HSTS-enforced domain (`corp.example`) + HTTPS interception, triggering unbypassable `NET::ERR_CERT_AUTHORITY_INVALID`.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `openssl s_client` shows `Issuer: Corp-Internal-Issuing-SubCA` while `*.corp.example` enforces HSTS `includeSubDomains`.'
        },
        {
          id: 'nac124-hyp-2',
          label: 'Port `8443` is blocked by `ACL-BYOD-REDIRECT`.',
          isCorrect: false,
          feedback:
            'Disproved: the browser actually connected to `byod.corp.example:8443`, received the TLS ServerHello certificate, and aborted specifically on untrusted CA under HSTS.'
        },
        {
          id: 'nac124-hyp-3',
          label: 'Single-SSID BYOD is unsupported on Cisco Catalyst 9800.',
          isCorrect: false,
          feedback:
            'Disproved: C9800 + ISE supports Single-SSID (CoA reauth after EAP-TLS cert install) as well as Dual-SSID (`BYOD-Onboard` -> `Corp-Secure`), provided the initial Portal cert is publicly trusted!'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac124-act-safe',
            label: 'Bind a **Publicly Trusted TLS Certificate** (from DigiCert/GlobalSign/ACME Let’s Encrypt matching FQDN `byod.corp.example`, separate from internal `EAP Authentication` cert!) onto ISE’s **`Portal`** certificate role across all PSNs, disable HTTPS interception (`no ip http secure-server` redirect trap on HSTS sites—rely on native OS CNA HTTP captive detection + **`RFC 8910` DHCP Option `114`** `https://byod.corp.example:8443/...`), and keep Dual-SSID (`Onboard` -> `Corp-TLS`) or Single-SSID CoA clean.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: every unmanaged BYOD OS trusts the public WebPKI CA natively out of the box, completely eliminating HSTS/Untrusted-CA deadlocks while provisioning internal EAP-TLS certs safely.'
          },
          {
            id: 'nac124-act-http-portal',
            label: 'Downgrade the ISE BYOD & Guest portal from HTTPS `8443` to unencrypted HTTP `80`.',
            isSafe: false,
            feedback:
              'Severe security risk: sends employee AD/SSO login credentials in cleartext over the open/BYOD wireless SSID.'
          },
          {
            id: 'nac124-act-manual-ca-email',
            label: 'Email the private Root CA `.cer` to personal phones and instruct users to manually disable HSTS.',
            isSafe: false,
            feedback:
              'Violates constraint & poor UX: users cannot access corporate email before onboarding, and browsers intentionally forbid disabling HSTS on preloaded/pinned zones.'
          }
        ],
        preconditions: [
          'Keep ISE certificate roles separated cleanly: **`EAP Authentication`** uses your internal Enterprise Sub-CA (pinned by Intune/GPO), while **`Portal`** (`Guest`/`BYOD`/`Sponsor` HTTPS `:8443`) uses a **Publicly Trusted CA** (SAN matching `byod.corp.example` / `ise-psn*.corp.example`)!',
          'Verify DNS resolves `byod.corp.example` cleanly inside the pre-auth BYOD VLAN (`ACL-BYOD-REDIRECT` `deny` exemptions for DNS + `:8443`).'
        ],
        riskWarning:
          'Never reuse the ISE internal-CA `Admin` certificate for `Portal` on Guest/BYOD SSIDs, and note that changing the `Portal` certificate binding in ISE briefly restarts the Portal/Application web tier (~3–5 min per PSN)—roll PSNs sequentially!',
        fixCommands:
          '# Step 1: Generate CSR on ISE PSN(s) for Portal FQDN (byod.corp.example) -> Sign via Public CA (DigiCert/Sectigo/ACME)\n' +
          '# Step 2: Import Public CA Root + Intermediate into ISE Trusted Certificates\n' +
          '# Step 3: Bind Public Signed Cert on each PSN -> Usage: [x] Portal (keep EAP Authentication on Internal Sub-CA!)\n' +
          '# Step 4: Configure DHCP Option 114 (RFC 8910 Captive Portal API) on BYOD VLAN DHCP Scope:\n' +
          '!   Option 114 URI = https://byod.corp.example:8443/portal/PortalSetup.action?portal=...\n' +
          '# Step 5: On C9800 -> Disable HTTPS redirect interception (use HTTP CNA + Option 114)',
        rollbackCommands:
          '# Keep an unencrypted Guest landing page notice only in emergency break-glass? No—keep previous valid Portal cert binding backup while verifying public CA chain.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'openssl s_client -connect byod.corp.example:8443 -> Verify return code: 0 (ok) | Public CA Chain Trusted\n' +
          'iOS/Android/Windows BYOD Captive Assistant: Opens https://byod.corp.example:8443 cleanly -> NSP installs EAP-TLS cert -> CoA Reauth Passed!'
      }
    }),

    // 125. Posture compliance stays stuck Pending because CoA port-bounce drops VoIP call/session
    makeScenario({
      id: 'nac-sim-posture-coa-bounce',
      title: 'ISE Posture Stays Stuck `Pending` & Drops Active VoIP Calls Due to CoA `Port Bounce` on Multi-Domain Ports',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ISE 3.4 Posture / AnyConnect / Catalyst 9300 CoA',
      stage1: {
        ticketSummary:
          'Users with Windows 11 laptops plugged behind Cisco 8851 IP Phones (`multi-domain`) report two disruptions every morning: (1) right as the AnyConnect ISE Posture Agent finishes compliance checks, their active Cisco IP Phone call drops completely for 12 seconds, and (2) laptops repeatedly stay stuck in `Posture = Pending` / `Unknown` re-looping Discovery.',
        reportedTopology:
          'Windows 11 Laptop (AnyConnect ISE Posture) -> Cisco 8851 IP Phone (`multi-domain`) -> `C9300-FL2-SW01` (`Gi1/0/1–48`) -> `ISE-PSN-01` (Global Posture `CoA Type: Port Bounce`).',
        initialConstraints:
          'Preserve mandatory endpoint Posture compliance checking (blocking non-compliant hosts onto `Remediation_dACL`) while stopping VoIP call drops and posture Pending loops.'
      },
      stage2Probes: [
        {
          id: 'nac125-probe-ise-coa-type',
          label: 'Inspect ISE Posture CoA Settings, Live Logs (`Port Bounce`), and Catalyst syslog link flaps',
          command:
            '# ISE GUI: Administration > System > Settings > Posture > General Settings (CoA Type) & Operations > RADIUS > Live Logs\n# On C9300-FL2-SW01:\nshow logging | include LINK-3-UPDOWN|LINEPROTO|COA|bounce',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE Settings > Posture > CoA Type: Port Bounce (Cisco-AVPair = "subscriber:command=bounce-host-port")  <-- BOUNCES PHYSICAL PORT!\n\n' +
            'ISE Live Log Timeline (Gi1/0/11):\n' +
            '  09:14:02 | Laptop Passed EAP-TLS -> Posture=Unknown -> Posture_Redirect_AuthZ (URL Redirect)\n' +
            '  09:14:15 | AnyConnect Posture Report: Compliant! -> ISE sends CoA "bounce-host-port" to Gi1/0/11!\n' +
            '  09:14:16 | C9300-FL2-SW01: %LINK-3-UPDOWN: Interface Gi1/0/11 changed state to down/up (PHYSICAL LINK BOUNCE!)\n' +
            '  09:14:16 | Cisco 8851 IP Phone loses physical carrier + PoE/CDP -> DROPS ACTIVE VOIP CALL! Laptop NIC flaps -> AnyConnect restarts Posture Discovery -> Stuck Pending!',
          analysis:
            'High-signal hit: ISE’s global Posture setting is **`Port Bounce`** (`bounce-host-port`), which executes an actual physical `shut/no shut` pulse on `Gi1/0/11`! On a `multi-domain` Voice+Data port, bouncing `Gi1/0/11` **tears down the Cisco IP Phone**, dropping live VoIP calls AND resetting the laptop’s NIC/DHCP/AnyConnect state so AnyConnect restarts Posture Discovery (`Pending` loop)!'
        },
        {
          id: 'nac125-probe-posture-agent',
          label: 'Check whether Posture authorization changes VLAN vs dACL only on `C9300-FL2-SW01`',
          command:
            '# ISE GUI: Policy > Policy Sets > Posture_AuthZ_Profiles (Compare Pending vs Compliant)\nshow authentication sessions interface GigabitEthernet1/0/11 details',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Pending Profile:   VLAN 110 (unchanged!) + Posture_Redirect_dACL + CWA Redirect\n' +
            'Compliant Profile: VLAN 110 (unchanged!) + Corp_Permit_dACL\n' +
            '! Because VLAN 110 stays identical (dACL swap only!), physical Port Bounce is 100% unnecessary—CoA Reauthenticate upgrades the dACL instantaneously with ZERO link flap!',
          analysis:
            'High-signal confirmation: Both `Pending` and `Compliant` profiles sit in **the exact same VLAN (`110`)** and only swap the `dACL`! Using `Port Bounce` instead of **`CoA Reauthenticate`** is completely unnecessary and destructive to daisy-chained VoIP sessions.'
        },
        {
          id: 'nac125-probe-phone-cdp',
          label: 'Check `show cdp neighbors` and PoE budget on `Gi1/0/11`',
          command: 'show power inline GigabitEthernet1/0/11',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Gi1/0/11 PoE 15.4W normal; phone only dropped at the exact timestamp of ISE CoA bounce-host-port.',
          analysis:
            'Unhelpful probe (+6 min MTTR): PoE hardware is healthy; the 12s outage comes purely from the physical `bounce-host-port` CoA.'
        },
        {
          id: 'nac125-probe-posture-rules',
          label: 'Audit AnyConnect Posture AV/BitLocker compliance conditions in ISE',
          command: '# ISE GUI: Policy > Posture',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Laptop already evaluates "Compliant" in 13 seconds before Port Bounce resets the NIC.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Posture conditions already evaluate `Compliant`; the `CoA Port Bounce` action itself resets the link and breaks VoIP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nac125-hyp-1',
          label: 'ISE Posture uses `CoA Port Bounce` (`bounce-host-port`) instead of `CoA Reauthenticate`, physically flapping `Gi1/0/11` even though VLAN `110` doesn’t change—dropping the daisy-chained IP Phone call and resetting AnyConnect into a `Pending` discovery loop.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: ISE logs `subscriber:command=bounce-host-port` simultaneously with `%LINK-3-UPDOWN` on `Gi1/0/11`, while Pending and Compliant profiles share VLAN 110.'
        },
        {
          id: 'nac125-hyp-2',
          label: 'Catalyst 9300 `multi-domain` automatically shuts down the Voice VLAN whenever a Data dACL updates.',
          isCorrect: false,
          feedback:
            'Disproved: `CoA Reauthenticate` updates strictly the `DATA` session (`a4bb.6d12.9901`) via RADIUS session ID with zero physical link bounce and zero interruption to the `VOICE` session.'
        },
        {
          id: 'nac125-hyp-3',
          label: 'AnyConnect Posture cannot detect compliance behind an IP Phone.',
          isCorrect: false,
          feedback:
            'Disproved: ISE Live Logs clearly show AnyConnect successfully reporting `Compliant` right before `Port Bounce` kicked in.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nac125-act-safe',
            label: 'Switch ISE Posture (and Profiling) global CoA action from `Port Bounce` to **`Reauth`** (`CoA Reauthenticate` — `subscriber:command=reauthenticate`, scoped by individual Data Session ID), keep `Pending` and `Compliant` on the same Data VLAN (`110`) with dACL/SGT transition (`Posture_Redirect_dACL` -> `Corp_Permit_dACL`), and verify VoIP calls stay uninterrupted while `show authentication sessions` upgrades `DATA` cleanly without link flap.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: upgrades the laptop’s `DATA` session dACL/SGT instantaneously via session-scoped `CoA Reauthenticate` while keeping physical Ethernet link and IP Phone RTP audio 100% untouched!'
          },
          {
            id: 'nac125-act-disable-coa-posture',
            label: 'Set ISE Posture `CoA Type` to `No CoA` so the switch never re-authorizes after AnyConnect reports Compliant.',
            isSafe: false,
            feedback:
              'Breaks Posture upgrades: laptops pass compliance checks yet stay trapped forever in `Posture_Redirect_dACL` until the next 8-hour reauth timer.'
          },
          {
            id: 'nac125-act-disable-posture',
            label: 'Disable Posture compliance enforcement across wired ports.',
            isSafe: false,
            feedback:
              'Violates constraint: removes endpoint AV/EDR/disk-encryption verification from corporate campus ports.'
          }
        ],
        preconditions: [
          'Verify Pending (`Unknown` Posture) and Compliant Authorization Profiles assign the **exact same Data VLAN (`110`)** and differ solely via `dACL`/`SGT`—`CoA Reauthenticate` seamlessly updates dACLs without needing a DHCP renew (`Port Bounce` is only needed if switching VLANs for non-802.1X-capable endpoints lacking re-DHCP triggers!).',
          'Confirm `aaa server radius dynamic-author` on `C9300-FL2-SW01` trusts all ISE PSNs so `CoA Reauthenticate` ACKs in milliseconds.'
        ],
        riskWarning:
          'Never configure `CoA Port Bounce` globally on campuses running daisy-chained Cisco IP Phones (`multi-domain`), virtual machines, or industrial/VDI endpoints—Reserve `Port Bounce` exclusively for isolated single-device VLAN transitions where OS clients refuse DHCP refresh.',
        fixCommands:
          '! Step 1: ISE GUI -> Administration > System > Settings > Posture > General Settings:\n' +
          '!   Default CoA Type: Change from "Port Bounce" -> "Reauth"\n' +
          '! Step 2: Check Administration > System > Settings > Profiling -> CoA Type: "Reauth" (avoid "Port Bounce")\n' +
          '! Step 3: Ensure Posture_Pending_AuthZ & Posture_Compliant_AuthZ both use VLAN 110 (dACL + SGT swap only)\n' +
          '! Step 4: Verify on C9300-FL2-SW01 during live posture check (0 %LINK-3-UPDOWN flaps!):\n' +
          'show authentication sessions interface GigabitEthernet1/0/11 details',
        rollbackCommands:
          '! Switch Posture CoA Type back to Reauth/No CoA? Never revert to Port Bounce on live VoIP multi-domain ports—use a dedicated non-VoIP VLAN-swap CoA profile only if strictly required.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'ISE Live Log: CoA Reauth sent -> 10.20.2.11 ACK OK (0 Port Bounce!)\n' +
          'C9300-FL2-SW01# show authentication sessions interface Gi1/0/11\n' +
          '  0011.2233.4455  mab    VOICE  Auth  (Uptime uninterrupted — active VoIP call preserved!)\n' +
          '  a4bb.6d12.9901  dot1x  DATA   Auth  (Posture: Compliant -> Corp_Permit_dACL applied!)'
      }
    })
  ];

  scenarios.push(...batch5c1Part1, ...batch5c1Part2, ...batch5c1Part3);
})();
