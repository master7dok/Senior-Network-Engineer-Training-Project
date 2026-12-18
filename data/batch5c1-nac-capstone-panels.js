// Batch 5C.1 Enterprise NAC, Cisco ISE 3.4, 802.1X & TrustSec Capstone Assignments & Expert Interview Panels:
// +5 Enterprise NAC & Identity Architecture Assignments (#15-19: arch-nac-*)
// +6 Timed Senior/Principal Cisco NAC Mock Interview Panels (#52-57: cisco-nac-*)
// 100% offline file:// compatible; synthetic RFC 1918/5737/3849/6598 addressing & fictional domains only; zero fetch() or ES module imports.
(() => {
  'use strict';

  window.ARCHITECTURE_ASSIGNMENTS = window.ARCHITECTURE_ASSIGNMENTS || [];
  window.INTERVIEW_PANELS = window.INTERVIEW_PANELS || [];

  window.ARCHITECTURE_ASSIGNMENTS.push(
    {
      id: 'arch-nac-greenfield-50site-eaptls-teap',
      title: 'Greenfield 50-Site Enterprise 802.1X, EAP-TLS, TEAP & ISE 3.4 Distributed PAN/MnT/PSN Design',
      roleFocus: 'Principal Enterprise Identity & NAC Architect · Cisco ISE 3.4 & Catalyst 9000 IOS-XE 17.15',
      businessDrivers:
        'Replace legacy shared pre-shared keys (PSKs), brittle PEAP-MSCHAPv2 SSO deployments failing under Windows 11 Credential Guard, and unmanaged flat access VLANs across 50 global offices (~35,000 endpoints) with a greenfield Cisco ISE 3.4 distributed architecture. Enforce passwordless EAP-TLS and TEAP (RFC 9930 / ISE RFC 7170 + RFC 9427 baseline) machine+user chaining backed by Two-Tier Enterprise PKI (AD CS + Intune SCEP / Jamf), IBNS 2.0 C3PL switch templates, and staged zero-lockout onboarding.',
      requirements: [
        'Distributed ISE 3.4 Persona Placement & Latency Guardrails: Deploy dedicated Primary/Secondary `PAN` (`DC-EU` & `DC-US`) paired with a 3rd independent **Health-Check Witness** node (`MnT` or dedicated witness VM in a separate fault domain) before enabling PAN Auto-Failover; deploy active/active `MnT` logging collectors and regional `PSN` pairs (`EMEA`, `AMER`, `APAC`) keeping NAD-to-PSN RADIUS RTT `<50 ms` locally and PAN-to-PSN replication RTT strictly `<300 ms` across WAN.',
        'Credential Guard Mitigation via EAP-TLS & TEAP Chaining (`RFC 9930` / historical `RFC 7170`): Eliminate `PEAP-MSCHAPv2` (whose cached SSO NTLMv1/MSCHAPv2 credentials are blocked under Windows Credential Guard, never weakening `LsaCfgFlags`) in favor of `EAP-TLS` (TLS 1.2/1.3 per `RFC 9190` where client supplicants support it) and **`TEAP`** performing machine+user **EAP Chaining** inside one TLS tunnel (`Domain Computer + Domain User` vs `Corp Laptop + Contractor` vs `BYOD`), noting ISE 3.4/Windows 11 currently align with `RFC 7170` + `RFC 9427` TLS 1.3.',
        'Two-Tier PKI (`AD CS` + `Intune SCEP` / `Jamf`) & Strong Mapping (`KB5014754`): Enroll machine and user X.509 certificates from redundant Online Sub-CAs chained to an air-gapped Offline Root CA. Inject **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** into SCEP/AD CS templates for hybrid/AD strong certificate mapping (`KB5014754`), route cloud-only **Entra-ID** laptops via **Intune MDM API + Certificate SAN** rather than AD `SamAccountName` lookup, and keep ISE `EAP Authentication` certs `<=397 days` with full Sub-CA chains and MDM-pinned server names (`ise-psn*.corp.example`) for Apple iOS/macOS compliance.',
        'OCSP/CRL Survivability & Non-Brittle Revocation: Publish CRL Distribution Points (`CDP`) over plain un-proxied `http://pki.corp.example/pki/*.crl` reachable directly from every PSN subnet, and configure ISE `Certificate Authentication Profile` with CRL caching/graceful fallback (avoiding unbacked hard-fail OCSP rejection that would block 100% of campus 802.1X logins during a minor PKI maintenance window).',
        'IBNS 2.0 `C3PL` Switch Standard & Zero-Lockout Phasing: Standardize Catalyst 9200/9300/9500 (`IOS-XE 17.15`) ports on concurrent `dot1x (priority 10)` + `mab (priority 20)` inside `event session-started`, native `aaa group server radius` with `ip radius source-interface Loopback0` and `automate-tester`, plus a mandatory `Monitor Mode -> Low-Impact (PREAUTH_ACL) -> Closed Mode` rollout with `AAA_DOWN` Critical Auth and `<30 min` template rollback.'
      ],
      constraints: [
        'ISE 3.4 Persona Separation & Scale: Never co-locate `PAN`, `MnT`, and heavy `PSN` workloads on the same small VM at 50-site / 35,000-endpoint scale; exceeding persona RAM/IOPS or WAN `>300 ms` latency stalls PAN-to-PSN replication and Live Log queries.',
        'Supplicant Validation Discipline: Never disable `"Validate Server Certificate"` in Windows GPO / Intune / Jamf profiles as a shortcut; always pin BOTH the Enterprise Root CA and explicit `ise-psn*.corp.example` SANs to defeat Evil-Twin rogue APs.',
        'Zero-Lockout Preconditions: Do NOT enforce `access-session closed` on Day 1 or skip `KB5014754` SID SAN verification—every closet must demonstrate `>99%` Monitor/Low-Impact classification accuracy before entering Closed Mode.'
      ],
      deliverables: [
        'Global ISE 3.4 Distributed Deployment HLD (`PAN` + `Witness`, `MnT`, Regional `PSNs`, WAN latency budget, and `pxGrid` context integration).',
        'Enterprise `EAP-TLS` / `TEAP` & PKI Certificate Profile Specification (`AD CS`, `Intune SCEP`, `KB5014754` SID URI, Apple `<=397d` EAP leaf rules, and HTTP `CDP`/OCSP resilience).',
        'Standardized Catalyst 9000 `IBNS 2.0 (C3PL)` Configuration Blueprint covering `Monitor`, `Low-Impact (PREAUTH_ACL)`, `Closed`, `Multi-Domain` Phone+PC, and `AAA_DOWN` Critical Auth.',
        'Canary Site Onboarding & Failure-Domain Acceptance Runbook (`# (Simulated evidence)` proofs for TEAP chaining, Entra-only auth, OCSP outage resilience, and `<30 min` rollback).'
      ],
      gradingRubric: [
        {
          criterion: 'ISE 3.4 Distributed Persona & WAN Latency Design',
          weight: '25%',
          expectation: 'Separates `PAN`, `MnT`, and regional `PSN` personas cleanly, mandates a 3rd Health-Check Witness before PAN Auto-Failover, and enforces `<300 ms` WAN replication and `<50 ms` local RADIUS RTT.'
        },
        {
          criterion: 'TEAP Chaining, PKI (`KB5014754`) & Apple/OCSP Resilience',
          weight: '30%',
          expectation: 'Replaces `PEAP-MSCHAPv2` cleanly for Credential Guard, embeds `KB5014754` ObjectSID URIs, handles Entra-only via MDM API, enforces `<=397d` Apple-compliant EAP server certs + pinned SANs, and prevents OCSP single-point outages.'
        },
        {
          criterion: 'IBNS 2.0 C3PL & Zero-Lockout Phasing Accuracy',
          weight: '25%',
          expectation: 'Uses concurrent `dot1x` + `mab` in `event session-started`, native `automate-tester`/`deadtime`, `PREAUTH_ACL` Low-Impact staging, `Multi-Domain` Phone+PC rules, and `aaa-available` Critical-Auth recovery.'
        },
        {
          criterion: 'Rollback Safety & Simulated Acceptance Evidence',
          weight: '20%',
          expectation: 'Defines explicit stop gates, `<30 min` rollback (`open` Monitor override / `configure replace`), synthetic addressing, and reproducible `# (Simulated evidence)` tests.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy a 10-node ISE 3.4 cluster (`2x PAN` Primary/Secondary in `DC-EU`/`DC-US` + `2x MnT` + `1x Witness` in Cloud/Colocation + `6x Regional PSNs` across EMEA/AMER/APAC). Endpoints receive machine + user certificates from `AD CS` / `Intune SCEP` (`KB5014754` SID SANs, plain HTTP `CDP`) and authenticate via `TEAP` EAP-Chaining (`Machine EAP-TLS` + `User EAP-TLS`, replacing `PEAP-MSCHAPv2` broken by Credential Guard). Cloud-only Entra laptops authorize via ISE Intune MDM API attribute checks. Catalyst 9200/9300/9500 closets run standardized `IBNS 2.0 C3PL` concurrent `dot1x`+`mab` through staged `Monitor -> Low-Impact -> Closed` waves with `AAA_DOWN` Critical Auth (`VLAN 900`) and `<30 min` rollback.',
        addressingMatrix: [
          'ISE 3.4 Admin & Auth Nodes: DC-EU PAN-1 10.200.50.11, MnT-1 10.200.50.12 | DC-US PAN-2 10.201.50.11, MnT-2 10.201.50.12 | Witness-3 10.202.50.15 (PAN Auto-Failover Quorum)',
          'Regional PSNs (<50 ms local RTT): EMEA PSN-1/2 10.200.50.21-22 | AMER PSN-3/4 10.201.50.21-22 | APAC PSN-5/6 10.203.50.21-22',
          'PKI & Enrollment (corp.example): Offline Root CA (Air-Gapped) | Issuing Sub-CA 1/2 | CDP HTTP http://pki.corp.example/pki/subca.crl | Intune SCEP NDES 10.200.60.30',
          'NAD RADIUS Source & Critical Auth: Switch Lo0 10.250.<Site>.0/24 -> Local PSN Pair (UDP 1812/1813, CoA UDP 1700) | Critical Data VLAN 900 + Voice VLAN 110',
          'EAP Server Cert SAN Standard: DNS:ise-psn01.corp.example..ise-psn06.corp.example (Validity <=397d, serverAuth EKU, Sub-CA Chain Bound)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== GREENFIELD 50-SITE ISE 3.4 & TEAP/EAP-TLS ARCHITECTURE ===\n' +
          '  [Offline Root CA] ---> [AD CS Sub-CA + Intune SCEP] ---> (http://pki.corp.example CRL)\n' +
          '                                  |\n' +
          '  [DC-EU: PAN-1 + MnT-1] ===(<120ms)===[Witness-3 (Colo)]===(<120ms)===[DC-US: PAN-2 + MnT-2]\n' +
          '           | Config Sync                                                     |\n' +
          '  [EMEA PSNs .21-.22]           [AMER PSNs .21-.22]                 [APAC PSNs .21-.22]\n' +
          '           | RADIUS UDP 1812/1813 + CoA UDP 1700 (<25ms RTT)\n' +
          '  [50 Sites: C9300/C9200 IBNS 2.0 C3PL Concurrent dot1x+mab -> TEAP Chaining / MAB]\n\n' +
          '=== ACCEPTANCE & ZERO-LOCKOUT VALIDATION (SIMULATED EVIDENCE) ===\n' +
          '1. TEAP Chaining & Credential Guard Proof: Windows 11 laptop (`Credential Guard ON`) authenticates via `TEAP`; ISE Live Logs show `Machine Authentication Passed (EAP-TLS, KB5014754 SID verified)` + `User Authentication Passed (EAP-TLS)` -> Policy `Corp-Full-SGT-10`, whereas a personal cert on a domain laptop hits `TEAP-Partial-Chain-Quarantine`.\n' +
          '2. Cloud-Only Entra & Apple macOS Check: Entra-joined laptop (`no AD object`) passes `EAP-TLS` + Intune MDM `Compliant=true` lookup cleanly; iOS/macOS supplicant validates `<=397d` `ise-psn01.corp.example` SAN + pinned Root CA with zero trust warnings.\n' +
          '3. OCSP Responder Outage Resilience: Blocking OCSP port `80/443` while cached HTTP CRL (`pki.corp.example`) remains valid retains `100%` new `EAP-TLS` auth success via graceful CRL fallback.\n' +
          '4. Concurrent MAB Speed & `<30 min` Rollback: Plugging an IP phone + PC (`Multi-Domain`) authorizes Voice `VLAN 110` (`MAB <1s`) + PC `TEAP`; toggling `Low-Impact` back to `Monitor` via ISE top-level Policy Set override or `configure replace flash:pre-nac.cfg force` restores open access in `<15 min`.'
      }
    },
    {
      id: 'arch-nac-brownfield-2000sw-phased-rollout',
      title: 'Brownfield 2,000-Switch Estate: Monitor -> Low-Impact -> Closed Mode Cutover Waves, Port Audits & <30 min Rollback',
      roleFocus: 'Principal Campus NAC Rollout & Operations Architect · Catalyst 9200/9300/9500 & ISE 3.4',
      businessDrivers:
        'Transform a brownfield 50-site estate (~2,000 Catalyst 9200/9300/9500 and legacy 3850 access switches running mixed IBNS 1.0, static port-security, and unauthenticated ports) into a deterministic ISE 3.4 Closed Mode posture without triggering mass user lockouts, IP phone call drops, or manufacturing office interruptions. Enforce automated port audits, safe CoA behavior, and rehearsed `<30 min` rollback gates per deployment wave.',
      requirements: [
        'Automated Brownfield Port & Config Pre-Audit: Run read-only Python/Catalyst Center discovery across all 2,000 switches before touching any port—flagging legacy `IBNS 1.0` (`authentication order dot1x mab`), conflicting static `switchport port-security` on planned 802.1X ports, legacy global `ip device tracking` (causing Windows duplicate-IP false positives; replace with modern SISF `device-tracking policy` `security-level glean`), missing `ip dhcp snooping`, NTP drift `>5s`, and missing individual PSN IPs under `aaa server radius dynamic-author`.',
        'Wave 1 — `Monitor Mode` (`authentication open`, Zero Blocking): Convert eligible closets to `IBNS 2.0 C3PL` concurrent `dot1x`+`mab` WITHOUT `access-session closed` (paired with an `ISE Monitor Allow-All` Authorization rule and `device-sensor accounting` for `CDP`/`LLDP`/`DHCP` TLVs). Run a 14-day soak per site to build an endpoint inventory and identify silent devices, unmanaged desk mini-switches (`multi-auth` traps), and legacy supplicant gaps.',
        'Wave 2 — `Low-Impact Mode` (`PREAUTH_ACL` + Dynamic `dACL` Staging): Keep `authentication open` while attaching a switch-resident **`PREAUTH_ACL`** (permitting `DHCP`, `DNS`, `AD/KDC`, HTTP `CDP/OCSP`, and `ISE PSN/CWA` while restricting corporate ERP/DC subnets until ISE returns an `Access-Accept` `dACL` or `SGT`). Resolve remaining `Unknown` MAB endpoints until `<0.5%` ports remain unclassified across a 7-day soak.',
        'Wave 3 — `Closed Mode` (`access-session closed`) Risk-Ring Cutover: Transition closets to `access-session closed` strictly in staggered rings (`Ring 0 IT Pilot` -> `Ring 1 Corp Branches` -> `Ring 2 HQ & R&D` -> `Ring 3 Plant Admin/Warehouse`), verifying `Multi-Domain` (`1x Voice + 1x Data`) and `AAA_DOWN` Critical-Auth recovery on every switch stack before moving to the next ring.',
        'CoA Safety (`Reauth` vs `Port-Bounce`) & `<30 min` Deterministic Rollback: Standardize a unified wired access VLAN + `dACL`/`SGT` model so ISE sends non-disruptive **`CoA-Reauthenticate`** instead of **`CoA-Port-Bounce`** on `Phone + PC` daisy-chained ports (preventing a phone re-profile from killing the attached PC session). Maintain pre-cutover flash config checkpoints (`archive`) and a top-priority ISE emergency `Monitor-Bypass` rule enabling `<30 min` fleet-wave recovery.'
      ],
      constraints: [
        'Multi-Domain vs Multi-Auth Reality: `authentication host-mode multi-domain` permits ONLY `1` Voice MAC + `1` Data MAC per physical port; daisy-chained desk hubs, docking stations with dual MACs, or mini-switches will trigger auth failures unless explicitly audited and moved to `multi-auth` or remediated.',
        'Legacy `port-security` & `IBNS 1.0` Conflict: Leaving `switchport port-security` enabled alongside IBNS 2.0 `802.1X` causes MAC violation err-disables or auth race conditions on Catalyst 9000; clean conversion to `IBNS 2.0` (`authentication convert-to new-style` / golden C3PL template) is mandatory.',
        'Hard Stop & Soak Discipline: Never promote a site from `Low-Impact` to `Closed Mode` if `Unknown MAB` exceeds `0.5%`, if `show aaa servers` reports any `DEAD` PSN, or inside the last 60 minutes of a maintenance window.'
      ],
      deliverables: [
        '2,000-Switch Pre-Audit Checklist & Legacy-to-IBNS 2.0 (`C3PL` + SISF `device-tracking`) Remediation Matrix.',
        'Three-Phase Cutover Blueprint (`Monitor` -> `Low-Impact PREAUTH_ACL` -> `Closed` + `Multi-Domain`/`Multi-Auth` exceptions) with quantitative Ring 0–3 exit gates.',
        'ISE CoA Governance Standard (`Reauth` vs `Port-Bounce` matrix protecting `Phone + PC` ports and `UDP 1700` firewall/PSN trust rules).',
        'Wave Acceptance & `<30 min` Rollback Playbook (`# (Simulated evidence)` proofs for concurrent `MAB` timing, `PREAUTH_ACL` transition, `Phone+PC` CoA isolation, and emergency revert).'
      ],
      gradingRubric: [
        {
          criterion: 'Brownfield Pre-Audit & IBNS 1.0 -> 2.0 Hygiene',
          weight: '25%',
          expectation: 'Catches `IBNS 1.0`, `port-security` conflicts, legacy `ip device tracking` duplicate-IP traps, missing `dynamic-author` PSN IPs, and NTP/DHCP snooping gaps prior to cutover.'
        },
        {
          criterion: 'Monitor -> Low-Impact -> Closed Wave Rigor',
          weight: '30%',
          expectation: 'Separates `Monitor` (`open`), `Low-Impact` (`open` + scoped `PREAUTH_ACL`), and `Closed` (`access-session closed`) with quantitative soak windows, `<0.5%` unknown thresholds, and `Multi-Domain` vs `Multi-Auth` scoping.'
        },
        {
          criterion: 'CoA Safety & Single-VLAN vs Bounce Engineering',
          weight: '25%',
          expectation: 'Prevents `CoA-Port-Bounce` collateral outages on `Phone + PC` ports via `dACL`/`SGT` + `CoA-Reauth`, while verifying `device-sensor` RADIUS TLVs and `UDP 1700` CoA paths.'
        },
        {
          criterion: 'Rollback Budget (<30 min) & Simulated Validation',
          weight: '20%',
          expectation: 'Establishes clear Stop Gates, dual-layer rollback (ISE emergency policy override + Catalyst `configure replace`), and repeatable `# (Simulated evidence)` validation tests.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Execute the 2,000-switch NAC transformation across four reversible stages: (1) Automated read-only discovery replaces legacy `IBNS 1.0`, removes conflicting `port-security` on 802.1X ports, deploys `device-tracking policy security-level glean`, and verifies every PSN IP in `dynamic-author`. (2) Wave 1 (`Monitor Mode`) deploys `IBNS 2.0 C3PL` without `access-session closed` + `device-sensor` accounting for 14 days. (3) Wave 2 (`Low-Impact Mode`) activates `PREAUTH_ACL` allowing bootstrap services (`DHCP/DNS/AD/CDP/ISE`) before `Access-Accept` dACLs/SGTs apply, using `CoA-Reauth` on unified VLANs to protect `Phone + PC` daisy-chains. (4) Wave 3 (`Closed Mode`) enables `access-session closed` per Ring 0–3 once unknown devices sit `<0.5%`, backed by `<30 min` `configure replace` / ISE Monitor-Override rollback.',
        addressingMatrix: [
          'Rollout Scope: 50 Sites | ~2,000 Switches (C9200/C9300/C9500) | ~48,000 Access Ports | Ring 0 IT Pilot (2 Sites) -> Ring 1 Corp (20 Sites) -> Ring 2 HQ/R&D (16 Sites) -> Ring 3 Plant Offices (12 Sites)',
          'Pre-Auth Low-Impact ACL (PREAUTH_ACL): Permit DHCP (67/68), DNS (53 -> 10.200.10.53), AD/KDC (10.200.20.0/24), HTTP CRL (10.200.60.10:80), ISE PSNs (10.200.50.0/24); Deny All Corp/DC Before Auth',
          'Host-Mode Allocation: Standard Desk Phone+PC -> multi-domain (1 Voice + 1 Data) | Verified Multi-VM/Dock -> multi-auth | Headless Printer/Camera -> single-host MAB',
          'CoA Policy: Wired Phone+PC & Unified Data VLAN -> CoA-Reauthenticate (0s link drop) | Dedicated IoT Staging-to-Prod VLAN Shift -> CoA-Port-Bounce ONLY | UDP 1700 All PSN IPs Trusted',
          'Rollback Budget (<30 min): Layer A ISE Top-Rule "Emergency-Monitor-Allow" + CoA-Reauth (<5 min) | Layer B Catalyst `configure replace flash:pre-nac-wave.cfg force` (<15 min)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== 2,000-SWITCH PHASED NAC CUTOVER PIPELINE ===\n' +
          '  [Pre-Audit Script] ---> [Wave 1: Monitor (open)] ---> [Wave 2: Low-Impact (PREAUTH_ACL)] ---> [Wave 3: Closed]\n' +
          '    - Strip IBNS 1.0        - 14d Passive Profiling     - Bootstraps DHCP/DNS/AD/ISE         - access-session closed\n' +
          '    - Fix IPDT -> SISF      - Fix <0.5% Unknowns        - Apply Post-Auth dACL/SGT           - AAA_DOWN Critical Auth\n' +
          '    - Audit dynamic-author  - Flag mini-switches        - Validate Phone+PC CoA-Reauth       - <30m Rollback Ready\n\n' +
          '=== ACCEPTANCE & ROLLBACK VERIFICATION (SIMULATED EVIDENCE) ===\n' +
          '1. Pre-Audit Gate Verification: Automated Python checker audits `2,000` configs -> flags `142` legacy `IBNS 1.0` ports, `38` `port-security` conflicts, and `19` missing `PSN-2` `dynamic-author` entries prior to Wave 1.\n' +
          '2. Low-Impact `PREAUTH_ACL` & Concurrent Auth Proof: Before 802.1X completes on `Gi1/0/14`, `show access-session interface Gi1/0/14 details` permits DHCP/DNS/ISE via `PREAUTH_ACL` while blocking `10.200.100.0/24` DC ERP; upon `TEAP` `Access-Accept`, `xACSACLx-IP-CORP` replaces `PREAUTH_ACL` (`MAB` printers authorize in `<1 s`).\n' +
          '3. Phone + PC CoA Non-Disruption Test: Triggering a phone profile update sends `CoA-Reauthenticate` (`show aaa dynamic-author statistics` `CoA-ACK +1`); physical link stays `up/up` and attached laptop maintains uninterrupted TCP ERP session.\n' +
          '4. `<30 min` Rollback Execution: Simulating `2%` unexpected supplicant failures in Ring 1 triggers Hard Stop Gate -> activating ISE top-level `Emergency-Monitor-Allow` + `configure replace flash:pre-nac-wave.cfg force` restores full baseline access in `12 min`.'
      }
    },
    {
      id: 'arch-nac-ot-manufacturing-trustsec',
      title: 'Industrial OT Manufacturing NAC & TrustSec Microsegmentation (Purdue L1–L3, Non-802.1X PLCs, Passive Profiling & SXP/SGACL Limits)',
      roleFocus: 'Principal Industrial OT Security & Cisco TrustSec Architect · Catalyst IE3x00, C9200/C9300/C9500 & ISE 3.4',
      businessDrivers:
        'Secure 12 high-availability automotive/discrete manufacturing plants hosting thousands of non-802.1X PLCs, drives, CNC controllers, vision cameras, and HMIs across Purdue Levels 1–3 (`Catalyst IE3300/IE3400` DIN-rail cell switches, `C9200`/`C9300` plant closets, and `C9500` distribution cores) under Cisco ISE 3.4 and TrustSec. Achieve fine-grained East-West cell-to-cell and Level 3 SCADA/Historian isolation while preserving deterministic real-time industrial control (`PROFINET`/`EtherNet/IP`) and preventing TCAM exhaustion or CoA-induced line stoppages.',
      requirements: [
        'OT Safety Rules (Zero Active Scanning & Zero Unplanned Port Bounce): Prohibit active vulnerability probes (`Nmap`/`Nessus`/SNMP-write sweeps) inside Level 1/2 PLC zones and prohibit global `CoA-Port-Bounce` on active cell ports—where a 1–2s physical link flap trips PLC `CIP`/`PROFINET` watchdogs and halts manufacturing lines.',
        'Passive OT Profiling via Catalyst `Device Sensor` + `pxGrid 2.0` (`Cyber Vision`/`Claroty`/`Nozomi`): Stream `CDP`, `LLDP`, and `DHCP` TLVs via Catalyst `device-sensor accounting` combined with passive SPAN/TAP industrial DPI telemetry ingested into ISE 3.4 over `pxGrid 2.0`. Require multi-attribute Certainty Factors (`OUI + Switch/Port Location + OT Asset Vendor/Firmware`) paired with `host-mode single-host` MAB, `port-security`/ISE Endpoint Group binding, static `arp access-list` (`DAI`) + `IPSG`, and SISF `device-tracking` (`glean`) to neutralize MAC cloning.',
        'TrustSec SGT Grouping & Intra-VLAN `SGACL` Enforcement: Assign functional cell SGTs (`SGT 100 PLC-Cell-A`, `SGT 101 PLC-Cell-B`, `SGT 110 HMI-Operators`, `SGT 120 SCADA-Historian`, `SGT 130 OT-Admin`) rather than per-device SGTs to bound the TrustSec matrix. Enforce `cts role-based monitor` prior to `cts role-based enforcement` and explicitly configure `cts role-based enforcement vlan-list <ot_vlans>` on `C9300`/`C9500` so intra-VLAN lateral PLC-to-PLC attacks cannot bypass SGACLs.',
        'Platform & TCAM Boundaries (`IE3x00` / `C9200` vs `C9300` / `C9500` + `SXP` / `IDMZ NGFW`): Respect Catalyst hardware limits—`C9200` (`UADP Mini`) has constrained Security ACL/SGACL TCAM and lacks full inline TrustSec capabilities compared to `C9300`/`C9500`, while `IE3300`/`IE3400` and legacy fieldbus switches often cannot carry inline `0x8909` CMD. Bridge SGT mappings across non-CMD hops via **`SXP v4/v5` (`TCP/64999`)** speakers/listeners to distribution `C9300`/`C9500` switches AND propagate `SGT`/identity via `pxGrid`/`SXP` to Level 3.5 IDMZ `FTD`/`PAN-OS` firewalls.',
        'Plant Survivability Under WAN Blackout: Place a redundant **Local OT `PSN`** inside Level 3 Plant Operations, extend `CTS Environment Data` cache TTL (`>= 72–168 hours`), and configure `AAA_DOWN` fail-safe local cell authorization so WAN severance or HQ PAN failure never interrupts local Level 1–3 production or existing SGACL TCAM enforcement.'
      ],
      constraints: [
        'Catalyst 9200/IE Hardware & TCAM Limits: Never deploy a 50x50 SGACL matrix (`2,500+` ACE expansions) onto `C9200` switches or un-summarized SXP binding tables (`show platform hardware fed switch active fwd-asic resource tcam utilization`); keep granular L7 industrial protocol (`Modbus`/`OPC-UA`/`CIP`) inspection on Level 3.5 IDMZ NGFWs while keeping switch SGACLs concise.',
        'CMD (`0x8909`) Transit Rule: Inline TrustSec CMD adds an 8-byte header that non-CTS switches or carrier Ethernet links drop—never enable `cts manual` inline tagging across unverified intermediate L2 switches.',
        'Pre-Enforcement Safety Gate: Mandatory 30-day `cts role-based monitor` + passive `Monitor Mode` soak with Plant Controls Engineering sign-off before enforcing `Deny` SGACLs or `Closed Mode` on any live production cell.'
      ],
      deliverables: [
        'Purdue Level 1–3.5 OT NAC & TrustSec Segmentation HLD mapping `IE3300/3400`, `C9200/C9300/C9500`, Local Level 3 `PSN`, and `IDMZ NGFW` inspection boundaries.',
        'Passive Profiling & MAB Anti-Spoofing Specification (`device-sensor` + `pxGrid 2.0` `Cyber Vision`/`Claroty` Certainty Factors + static `DAI`/`IPSG` PLC whitelist).',
        'TrustSec SGT Matrix, `SXP (TCP/64999)` Topology & Catalyst `UADP` SGACL TCAM Capacity Budget (`vlan-list` + `CTS` TTL survivability).',
        'OT Safe-Commissioning & Non-Disruptive Validation Checklist (`# (Simulated evidence)` proofs for intra-VLAN SGACL drop, SXP firewall propagation, zero CoA bounce, and `<30 min` rollback).'
      ],
      gradingRubric: [
        {
          criterion: 'Industrial Safety & Passive Profiling Architecture',
          weight: '30%',
          expectation: 'Prohibits active scanning and `CoA-Port-Bounce` on live PLCs, pairs `device-sensor` with `pxGrid` OT visibility (`Cyber Vision`/`Claroty`), and hardens MAB with `single-host`/static MAC + `DAI`/`IPSG`.'
        },
        {
          criterion: 'TrustSec SGT/SGACL Design & Platform TCAM Realism',
          weight: '30%',
          expectation: 'Enforces `cts role-based enforcement vlan-list` for intra-VLAN isolation, bridges non-CMD `IE`/`C9200` hops with `SXP TCP/64999` + `pxGrid` NGFW, and avoids `C9200`/`C9300` TCAM overflow via functional SGT grouping.'
        },
        {
          criterion: 'Local Plant Survivability & WAN Partition Tolerance',
          weight: '20%',
          expectation: 'Places a local Level 3 OT `PSN`, tunes long `CTS Environment Data` TTLs, and proves existing TCAM SGACLs + local cell `Critical Auth` survive WAN cuts.'
        },
        {
          criterion: 'Commissioning Gates, Rollback & Simulated Evidence',
          weight: '20%',
          expectation: 'Stages `cts role-based monitor` -> enforcement, provides `<30 min` SGACL/policy rollback (`Permit IP` refresh / `no cts role-based enforcement`), and supplies `# (Simulated evidence)` proofs.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Segregate 12 plants along Purdue Levels 1–3.5: rugged `IE3300/3400` cell switches and `C9200`/`C9300` closets passively feed `device-sensor` TLVs plus `Cyber Vision`/`Claroty` `pxGrid 2.0` telemetry to a redundant **Local Level 3 OT `PSN`** (surviving HQ WAN partitions indefinitely), enforcing locked `single-host` MAB + static `DAI`/`IPSG` with `CoA-Port-Bounce` disabled. Functional TrustSec tags (`SGT 100-130`) propagate via inline `CMD` on capable `C9300`/`C9500` uplinks and via **`SXP v4/v5 (TCP/64999)`** from non-CMD cell switches and to the Level 3.5 `IDMZ NGFW`. `C9300`/`C9500` switches enable `cts role-based enforcement vlan-list` after 30-day `monitor` soak, keeping SGACL TCAM usage `<40%` and preserving `72h+` cached environment data.',
        addressingMatrix: [
          'Purdue OT Subnets (Per Plant N=1..12): L1/L2 Cell-A PLCs 10.60.<N>.0/24 (VLAN 300) | Cell-B Robotics 10.60.<N>.128/25 (VLAN 301) | L3 SCADA/Historian 10.61.<N>.0/24 | L3 Local OT PSN 10.61.<N>.21 | L3.5 IDMZ NGFW 10.62.<N>.0/24',
          'TrustSec SGT Allocation: SGT 100 PLC-Cell-A | SGT 101 PLC-Cell-B | SGT 110 HMI-Line | SGT 120 SCADA-Historian-L3 | SGT 130 OT-Maint-Jump | SGT 0 Unknown (Drop to OT)',
          'SXP & Inline Transport: C9300 <-> C9500 Trunks Inline CMD (0x8909) | IE3300/C9200 Non-CMD -> C9500 SXP Speaker (TCP/64999) | C9500 -> IDMZ NGFW SXP + pxGrid 2.0',
          'Platform TCAM & Cache Budget: C9300/C9500 Security/SGACL TCAM <40% Utilized | CTS Environment Data TTL 7 Days (604,800s) | CoA Type: No CoA / Reauth Only (Zero Port-Bounce)',
          'OT Static DAI/IPSG Guard: `arp access-list PLC_CELL_A` + `ip arp inspection filter ... static` + `switchport port-security maximum 1` on non-802.1X PLC ports'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== OT MANUFACTURING NAC & TRUSTSEC SGT/SXP TOPOLOGY ===\n' +
          '  [Cell-A PLC 10.60.1.15 (MAB+DAI+SGT 100)]      [Cell-B CNC 10.60.1.140 (MAB+SGT 101)]\n' +
          '             | (Zero CoA-Bounce, Passive Sensor)              |\n' +
          '  [IE3400 / C9200 (Non-CMD)]---(SXP TCP/64999)--->[C9300/C9500 Core (Inline CMD + SGACL vlan-list 300)]\n' +
          '                                                              |                   |\n' +
          '                                               [Local L3 OT PSN .21]     [L3.5 IDMZ NGFW (pxGrid/SXP)]\n\n' +
          '=== OT SAFETY & TRUSTSEC VERIFICATION (SIMULATED EVIDENCE) ===\n' +
          '1. Intra-VLAN Lateral Isolation Check: Spoofing a laptop onto `VLAN 300` (`Unknown SGT 0` or `Cell-B SGT 101`) attempting TCP/44818 (`EtherNet/IP`) to `Cell-A PLC` (`SGT 100`) increments `show cts role-based counters` `Deny` counter on `C9300` (`cts role-based enforcement vlan-list 300` active), while `SGT 110 HMI -> SGT 100 PLC` passes cleanly.\n' +
          '2. SXP & TCAM Budget Audit: `show cts sxp connections brief` confirms `On` (`TCP/64999`) to `IDMZ NGFW` and `IE3400`; `show platform hardware fed switch active fwd-asic resource tcam utilization` reports `Security ACL/SGACL TCAM` at `32%` (`0` overflow punts).\n' +
          '3. Zero CoA Bounce & Passive Safety: Reclassifying a test PLC via `pxGrid` `Cyber Vision` feed updates ISE profile via `No CoA / Reauth` with `0 ms` carrier loss (`show interfaces Gi1/0/5` `last link flap` unchanged).\n' +
          '4. WAN Cut Survivability & `<30 min` Rollback: Isolating HQ WAN retains local L3 `PSN` auth + `7-day` `CTS` cache enforcement with `0` PLC drops; `no cts role-based enforcement vlan-list 300` / ISE `Permit IP` matrix refresh reverts blocking within `5 min`.'
      }
    },
    {
      id: 'arch-nac-ha-psn-vip-coa-blackout',
      title: 'High-Availability Multi-Region ISE 3.4 Failover: F5 VIP SNAT vs Native Switch RADIUS, CoA Routing (UDP 3799 vs 1700) & WAN Critical-Auth',
      roleFocus: 'Principal NAC Availability & ADC Integration Architect · Cisco ISE 3.4, F5 BIG-IP & Catalyst 9000/9800',
      businessDrivers:
        'Eliminate chronic intermittent `EAP-TLS` session drops (`5440 Endpoint abandoned EAP session`), silent `CoA` quarantine failures behind load balancers, split-brain PAN drift, and 45-second per-port stalls during ISE node failures or branch WAN outages across a multi-region enterprise running wired Catalyst 9000 closets and Catalyst 9800 WLCs.',
      requirements: [
        'ADR: Native Catalyst Multi-Server RADIUS vs F5 BIG-IP L4 VIP: Mandate native Catalyst `aaa group server radius` (`load-balance method least-outstanding batch-size 25` + `automate-tester` + `deadtime 5`) directly to regional PSN IPs for all wired `C9200`/`C9300`/`C9500` switches—removing external ADC SPOF and CoA asymmetry. Restrict F5 BIG-IP RADIUS VIPs strictly to concentrated `C9800` WLC / VPN headends requiring VIP abstraction.',
        'F5 BIG-IP RADIUS Persistence & SNAT Trap Elimination: On WLC/VPN traffic traversing F5 BIG-IP, prohibit pure Round-Robin and pure Source-IP persistence (which pins an entire `C9800` WLC to one PSN!). Configure **`Calling-Station-Id` + `Framed-IP`/`State` iRule/RADIUS persistence (`>=120 s` timeout)** so multi-round `EAP-TLS`/`TEAP` frames stay pinned to one PSN per endpoint while distributing clients evenly. Disable `SNAT AutoMap` via L3 routed direct-return (or preserve `NAS-IP-Address` + matching F5/NAD definitions) so ISE logs real switch/WLC IPs rather than F5 Self-IPs.',
        'Deterministic CoA Routing & Port Alignment (`UDP 1700` vs `UDP 3799`): Standardize and audit CoA UDP port alignment—Catalyst IOS-XE `aaa server radius dynamic-author` defaults to **`UDP 1700`**, whereas `RFC 5176` / `C9800` / multi-vendor platforms frequently expect **`UDP 3799`**. Configure matching CoA port in ISE `Network Devices -> Advanced Settings`, permit BOTH `1700` and `3799` only where explicitly mapped across stateful firewalls, and list **EVERY physical PSN IP** under `dynamic-author` on switches/WLCs (or terminate outbound CoA via F5 VIP-preserving iRule) because PSNs originate CoA asynchronously from their physical IP, NOT the VIP.',
        'ISE PAN Split-Brain Guardrails: Enforce **3-node Quorum** (`Primary PAN` + `Secondary PAN` + independent `Health-Check Witness` node) before enabling PAN Automatic Failover (`MnT` remains active/active); document why 2-node auto-failover causes policy database divergence on WAN partition.',
        'Fast Dead-PSN Detection & WAN Blackout Critical-Auth (`Voice` + `Data` Recovery): Configure `radius-server dead-criteria time 5 tries 3`, `deadtime 5`, and `automate-tester username ise-probe probe-on` on NADs so dead PSNs transition offline proactively in `~15s`. In IBNS 2.0 `AAA_DOWN`, assign `CRITICAL_DATA_TMPL` (`VLAN 900` + scoped `ACL_CRITICAL_AUTH`), preserve IP phone `Voice VLAN` via `authentication event server dead action authorize voice`, and enforce **`event aaa-available` -> `clear-session`** so recovered WAN/PSNs automatically restore full 802.1X/SGT access.'
      ],
      constraints: [
        'EAP Multi-Packet Stickiness Law: Any L4 load balancer splitting successive `Access-Challenge` / `Access-Request` frames of a single `EAP-TLS` handshake across two PSNs causes immediate TLS context mismatch and client failure.',
        'Stateful Firewall & Asymmetric CoA Rule: If F5 SNATs incoming RADIUS UDP/1812 (`WLC -> F5 -> PSN`) while PSN sends CoA (`PSN -> WLC`) directly bypassing F5, the WLC/firewall drops CoA unless direct PSN-to-WLC routing and `dynamic-author` PSN trust are explicitly configured.',
        'Critical-Auth Security & Recovery Balance: Never use `permit ip any any` in `ACL_CRITICAL_AUTH` on high-security ports, and never omit `aaa-available clear-session`—or branches stay permanently trapped in Critical VLAN long after WAN restores.'
      ],
      deliverables: [
        'Multi-Region ISE 3.4 HA & Failover ADR comparing Wired Native `least-outstanding` vs WLC F5 BIG-IP `Calling-Station-Id` VIP.',
        'F5 BIG-IP RADIUS Persistence, No-SNAT Routing & `CoA` (`UDP 1700` vs `3799`) Firewall/NAD Trust Specification.',
        'Catalyst 9000 `dead-criteria` / `automate-tester` & IBNS 2.0 `AAA_DOWN` + `Voice` + `aaa-available` Survivability Profile.',
        'HA Chaos & Partition Acceptance Runbook (`# (Simulated evidence)` proofs for PSN crash, F5 pool member drain, PAN Witness split-brain guard, CoA port/IP match, and WAN Critical-Auth recovery).'
      ],
      gradingRubric: [
        {
          criterion: 'Native NAD Server-Group vs F5 VIP & SNAT Mastery',
          weight: '30%',
          expectation: 'Chooses native `least-outstanding` for wired switches, fixes WLC Source-IP collapse using `Calling-Station-Id` persistence (`>=120s`), and solves F5 SNAT / `NAS-IP` masking.'
        },
        {
          criterion: 'CoA Routing & UDP 3799 vs 1700 Alignment',
          weight: '25%',
          expectation: 'Trusts every physical PSN IP in `dynamic-author`, reconciles Catalyst `UDP 1700` vs `RFC 5176 UDP 3799` across NADs/ISE/firewalls, and eliminates asymmetric CoA NAT drops.'
        },
        {
          criterion: 'PAN Quorum & WAN Blackout Critical-Auth Engineering',
          weight: '25%',
          expectation: 'Requires 3rd Witness node for PAN Auto-Failover, tunes `dead-criteria`/`automate-tester` (`~15s` failover), preserves Voice VLAN during `AAA_DOWN`, and mandates `aaa-available clear-session`.'
        },
        {
          criterion: 'Operational Safety & Simulated Evidence',
          weight: '20%',
          expectation: 'Defines scoped `ACL_CRITICAL_AUTH`, `<30 min` VIP/AAA config rollback (`configure replace` / F5 pool revert), and verifiable `# (Simulated evidence)` fault proofs.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Decouple wired Catalyst switches onto native `aaa group server radius` (`load-balance method least-outstanding batch-size 25`, `deadtime 5`, `automate-tester`) targeting regional PSN IPs directly, while fronting `C9800` WLCs via F5 BIG-IP (`No SNAT` routed L3 VIP with `Calling-Station-Id` persistence `180s`). Standardize CoA port parity (`UDP 1700` on Catalyst 9K wired NADs, `UDP 3799` on `C9800` per RFC 5176) and list EVERY physical PSN IP under `dynamic-author`. Primary/Secondary PAN failover relies on an isolated 3rd Health-Check Witness node (`DC-COLO`), while branch switches use `dead-criteria time 5 tries 3` + `CRITICAL_DATA_TMPL` (`VLAN 900` + `Voice` preservation + `aaa-available clear-session`).',
        addressingMatrix: [
          'ISE Quorum & Regional PSNs: DC-EU PAN-1 10.200.50.11 | DC-US PAN-2 10.201.50.11 | Colo Witness-3 10.202.50.15 | EMEA PSNs .21-.22 | AMER PSNs .21-.22',
          'WLC F5 RADIUS VIP (No SNAT / Calling-Station-Id 180s): VIP 10.200.55.10:1812/1813 -> Pool PSN-EU-1 (.21) + PSN-EU-2 (.22) | WLC Source 10.200.40.10',
          'CoA Trust & Ports: Catalyst 9K Wired `dynamic-author` UDP 1700 trusting .21, .22, .21(US), .22(US) | C9800 WLC RFC 5176 UDP 3799 trusting all physical PSNs',
          'NAD Dead Detection: `radius-server dead-criteria time 5 tries 3` | `deadtime 5` | `automate-tester username ise-probe probe-on` (~15s mark-dead)',
          'Branch Critical-Auth: VLAN 900 (CRITICAL_DATA_TMPL + ACL_CRITICAL_AUTH) | Voice VLAN 110 Preserved | `event aaa-available clear-session`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== MULTI-REGION ISE HA, F5 VIP & CRITICAL-AUTH TOPOLOGY ===\n' +
          '  [C9300 Wired Closets]--(Native least-outstanding, CoA UDP 1700)----+---> [PSN-EU-1 .21]  [PAN-1 .11]\n' +
          '                                                                     |                     |\n' +
          '  [C9800 WLC Cluster]----(F5 VIP .55.10, Calling-Station-Id, NoSNAT)-+---> [PSN-EU-2 .22]  [Witness-3 .15]\n' +
          '                         <--(CoA UDP 3799 Direct from Physical PSN IP)--+                   |\n' +
          '  [Branch WAN Blackout] -> deadtime 5 + CRITICAL_DATA_TMPL (VLAN 900 + Voice 110)          [PAN-2 .11]\n\n' +
          '=== HA FAILURE & COA ACCEPTANCE CHECKLIST (SIMULATED EVIDENCE) ===\n' +
          '1. F5 Calling-Station-Id & CoA Parity Test: `200` wireless clients behind single `C9800` WLC distribute ~50/50 across `PSN-1` and `PSN-2` (`0` `5440 EAP abandoned` errors); triggering ANC quarantine delivers CoA `UDP 3799` from `.22` directly to WLC with `CoA-ACK` (`0` SNAT drops).\n' +
          '2. Wired PSN Crash & `automate-tester` Speed: Blocking `UDP 1812` to `PSN-1` marks `PSN-1` `DEAD` in `show aaa servers` within `15s` and shifts fresh/reauth sessions cleanly to `PSN-2` (`0` 45s per-port hangs).\n' +
          '3. WAN Blackout Critical-Auth & Recovery: Severing branch WAN to both PSNs transitions new laptops into `CRITICAL_DATA_TMPL` (`VLAN 900` + `ACL_CRITICAL_AUTH`) while existing `Voice VLAN 110` IP phones stay online; restoring WAN triggers `aaa-available` `clear-session`, restoring `SGT 10` within `60s`.\n' +
          '4. WAN Partition PAN Split-Brain Guard & Rollback: Isolating `DC-EU` WAN link keeps `Witness-3` reachable from `PAN-1` -> `PAN-2` stays `Secondary` (`0` split-brain DB divergence); `<15 min` F5/NAD rollback via `configure replace flash:pre-ha-nac.cfg force`.'
      }
    },
    {
      id: 'arch-nac-multivendor-clearpass-ise-migration',
      title: 'Multivendor NAC Transformation: Catalyst+ISE <-> Aruba CX+ClearPass Migration, dACL/SGT -> DUR & pxGrid Firewall Integration',
      roleFocus: 'Principal Multivendor NAC & Segmentation Architect · Cisco ISE 3.4, Aruba ClearPass 6.12, AOS-CX 10.13 & Catalyst 9000',
      businessDrivers:
        'Unify security posture across an M&A estate combining Cisco `Catalyst 9300/9500 + ISE 3.4` headquarters with acquired `HPE Aruba AOS-CX 6300/8360 + ClearPass 6.12` sites, executing a controlled multi-wave migration toward a standardized multivendor NAC architecture without breaking existing 25,000 endpoint `EAP-TLS` certificates, triggering `DUR`/`dACL` outages, or blinding `PAN-OS` / `Firepower` perimeter firewalls.',
      requirements: [
        'Decoupled Control-Plane vs Hardware Migration Strategy: Strictly prohibit replacing BOTH the NAC platform (`ISE <-> ClearPass`) AND access switches (`Catalyst <-> AOS-CX`) on the same cutover night. Execute **Wave A (NAC Control-Plane Standardization)** on existing hardware first, followed by **Wave B (Access Switch Refresh)** only after a 14-day steady-state soak.',
        'X.509 `EAP-TLS` Certificate & Trust Continuity: Avoid re-enrolling 25,000 endpoint certificates by importing the identical Enterprise Root + Issuing Sub-CA Trust List into BOTH ISE and ClearPass, and issuing new RADIUS server certificates from the shared Enterprise Sub-CA whose `SAN` matches MDM-pinned names (`nac-radius*.corp.example` / `ise-psn*.corp.example`).',
        'Policy Translation (`dACL`/`SGT` <-> ClearPass `DUR` & `UBT`): Map Cisco `dACLs` (`ip:inacl` pushed inline in `Access-Accept`) cleanly to ClearPass **Downloadable User Roles (`DUR`)** on `AOS-CX`—explicitly configuring `AOS-CX` HTTPS (`TCP/443`) reachability AND ClearPass HTTPS web-certificate trust (`crypto pki ta-profile`) so `AOS-CX` can pull the `DUR` payload after RADIUS `Access-Accept`! Document that Cisco TrustSec `0x8909` CMD SGTs do NOT interoperate natively over the wire with Aruba `UBT` (`GRE/PAPI`), requiring L3 boundary handoff.',
        'Cross-Vendor CoA, Device Admin (`TACACS+`) & Switch Precedence: Align CoA ports (`UDP 1700` Catalyst default vs `UDP 3799` ClearPass/AOS-CX RFC 5176 default), enable `RADIUS Accounting` everywhere (mandatory for ClearPass CoA session tracking), reconcile `AOS-CX` `aaa authentication port-access auth-precedence` vs `IBNS 2.0 C3PL` concurrent ordering, and translate `ISE TACACS+ Command Sets` to ClearPass TACACS+ Enforcement Profiles.',
        'Firewall Context Continuity (`pxGrid 2.0` / `SXP` / ClearPass `User-ID` & `FSSO`): Prevent mixed-policy identity blind spots on `Palo Alto PAN-OS` and `Cisco Firepower (FTD)` during migration by running dual identity feeds (`ISE pxGrid 2.0` + `ClearPass Syslog/REST User-ID` or AD/GlobalProtect mapping) into shared firewall Security Zones before retiring legacy NAC feeders.'
      ],
      constraints: [
        'ClearPass `DUR` HTTPS Dependency Trap: Unlike Cisco `dACLs` carried directly inside RADIUS UDP `1812`, `AOS-CX` fetches ClearPass `DURs` asynchronously over **`HTTPS TCP/443`**—blocking `443` or omitting the ClearPass HTTPS Root/Sub-CA `ta-profile` on `AOS-CX` fails role enforcement 100% even when RADIUS authentication succeeds.',
        'No Direct Wire SGT <-> Aruba Role Mapping: Attempting to forward Cisco TrustSec `0x8909` CMD frames directly into `AOS-CX` trunks drops or strips tags; enforce cross-vendor microsegmentation strictly at routed NGFW boundaries fed via `pxGrid`/`SXP`/`User-ID` until switches unify.',
        'Publisher/PAN Split-Brain Risk: Never enable automatic ClearPass Standby Publisher promotion or ISE PAN Auto-Failover over a two-node WAN link without strict quorum/fencing.'
      ],
      deliverables: [
        'Executive Trade-Off ADR (`Cisco ISE 3.4` vs `Aruba ClearPass 6.12`) covering multi-vendor NAD parity (`DUR` vs `dACL`/`SGT`), TACACS+ licensing, `pxGrid`/`Extension` ecosystem, and TCO.',
        'Decoupled Migration Wave Plan (`Wave 0 PKI/Cert Parity` -> `Wave 1 Pilot NAC Cutover` -> `Wave 2 Campus Switch Cutover` -> `Wave 3 Firewall Feed Cutover`).',
        'Cross-Vendor Attribute & Protocol Mapping Matrix (`IBNS 2.0` <-> `AOS-CX Port-Access`, `dACL/SGT` <-> `DUR/UBT`, `UDP 1700` <-> `3799`, `pxGrid` <-> `PAN-OS User-ID`).',
        'Coexistence Validation & `<30 min` Rollback Playbook (`# (Simulated evidence)` proofs for zero-re-enrollment `EAP-TLS`, `DUR TCP/443` download, `CoA` parity, and firewall `User-ID` continuity).'
      ],
      gradingRubric: [
        {
          criterion: 'Decoupled Migration Sequencing & Executive ADR',
          weight: '25%',
          expectation: 'Separates NAC control-plane cutover from switch hardware refresh across independent waves and objectively weighs `ISE` (`TrustSec`/`SD-Access`) vs `ClearPass` (multi-vendor `DUR`/built-in `TACACS+`).'
        },
        {
          criterion: 'dACL/SGT <-> ClearPass DUR/UBT & PKI Continuity',
          weight: '30%',
          expectation: 'Solves `DUR` `HTTPS TCP/443` + `ta-profile` dependency, avoids `0x8909` CMD vs `UBT` wire incompatibility, and preserves existing 25,000 `EAP-TLS` client certs cleanly.'
        },
        {
          criterion: 'CoA, Auth-Precedence & Firewall Context Integration',
          weight: '25%',
          expectation: 'Reconciles `UDP 1700` vs `3799`, mandates `RADIUS Accounting`, maps `C3PL` vs `AOS-CX auth-precedence`, and preserves `PAN-OS`/`FTD` identity feeds (`pxGrid`/`User-ID`) without mixed-policy drops.'
        },
        {
          criterion: 'Rollback Discipline & Simulated Validation',
          weight: '20%',
          expectation: 'Maintains dual-staged NAC NAD entries for `<15 min` switch server-group revert, defines negative isolation tests, and includes verifiable `# (Simulated evidence)` checks.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Execute a zero-re-enrollment multivendor migration by sharing the Enterprise Root/Issuing Sub-CA across `Cisco ISE 3.4` (`DC-EU`) and `Aruba ClearPass 6.12` (`Publisher/Subscribers`) and issuing NAC RADIUS EAP certs matching MDM-pinned SANs (`nac-radius.corp.example`). Decouple NAC cutover (Wave 1: re-pointing existing NADs to target NAC via `Monitor -> Low-Impact -> Enforced`) from switch hardware swaps (Wave 2: `Catalyst -> AOS-CX`). Configure `AOS-CX` `crypto pki ta-profile` + `TCP/443` reachability to ClearPass for `DUR` downloads, enable `RADIUS Accounting` + `UDP 3799` CoA, and run parallel `ISE pxGrid` + `ClearPass User-ID` feeds into `PAN-OS` NGFWs so cross-site policies stay intact with `<15 min` server-group rollback.',
        addressingMatrix: [
          'Coexisting NAC Clusters: Cisco ISE 3.4 PSNs 10.200.50.21-22 (CoA 1700/3799) | Aruba ClearPass 6.12 Pub/Sub 10.204.50.11-12 (CoA 3799 + DUR HTTPS TCP/443)',
          'Shared PKI Trust (Zero Client Re-Enroll): Enterprise Sub-CA Imported to Both ISE & CPPM | RADIUS EAP Cert SAN: DNS:nac-radius01..04.corp.example (<=397d)',
          'DUR & Firewall Context Feeds: AOS-CX -> ClearPass HTTPS 443 (`ta-profile CPPM_WEB`) | ISE pxGrid 2.0 + CPPM Syslog/API -> PAN-OS HA (10.251.10.4-5)',
          'Policy Translation Map: ISE `Corp-SGT-10 / dACL` <-> CPPM `DUR_CORP_ROLE` | ISE `IoT-MAB-dACL` <-> CPPM `DUR_IOT_RESTRICTED` or `UBT_IOT_GW`',
          'Rollback Anchor: Both ISE & ClearPass Keep All NAD Secrets Synchronized During Migration -> Revert `aaa group` / `radius-server host` in `<15 min`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== MULTIVENDOR ISE <-> CLEARPASS MIGRATION & SEGMENTATION TOPOLOGY ===\n' +
          '  [Shared Enterprise AD CS / Intune PKI (Zero Endpoint Re-Enroll)]\n' +
          '                 | (Trust List + SAN Parity)\n' +
          '  [Cisco ISE 3.4 (PSNs .21-.22)] <====(Coexistence)====> [Aruba ClearPass 6.12 (Pub/Sub .11-.12)]\n' +
          '         | Catalyst 9300 (dACL/SGT)                             | AOS-CX 6300 (DUR HTTPS 443 + CoA 3799)\n' +
          '         +-------> [pxGrid 2.0 / SXP] --------> [PAN-OS NGFW] <------ [CPPM User-ID Context] <-------+\n\n' +
          '=== COEXISTENCE & MIGRATION ACCEPTANCE (SIMULATED EVIDENCE) ===\n' +
          '1. Zero-Re-Enrollment `EAP-TLS` Cutover: Swinging test closet `AOS-CX-04` RADIUS group from `ISE` to `ClearPass` authenticates existing Intune `EAP-TLS` laptops on first connect (`Access Tracker: Accept`) with zero user prompt or cert re-issuance.\n' +
          '2. ClearPass `DUR` HTTPS & CoA Parity Proof: `show port-access clients` on `AOS-CX` shows `DUR_CORP_ROLE (Downloaded)` via `TCP/443` (`CPPM_WEB` `ta-profile` verified); sending `CoA-Reauth` over `UDP 3799` updates role after `RADIUS Accounting-Start` establishes session ID.\n' +
          '3. Mixed-Boundary NGFW `User-ID` Continuity: Traffic from `Catalyst SGT 10` user (`pxGrid`) and `AOS-CX DUR_CORP_ROLE` user (`CPPM User-ID`) both resolve to `corp-users` on `PAN-OS` (`show user ip-user-mapping all`) while `Guest` remains blocked from `OT` (`negative control PASS`).\n' +
          '4. `<15 min` Rollback Drill: Pointing `AOS-CX-04` `aaa group server radius` back to pre-staged `ISE` entry restores prior `dACL` authorization cleanly in `8 min` (`configure replace` / checkpoint rollback).'
      }
    }
  );

  window.INTERVIEW_PANELS.push(
    {
      id: 'cisco-nac-eap-teap-pki-panel',
      title: 'Principal · EAP-TLS SAN/EKU, Credential Guard PEAP Failure -> TEAP Chaining & OCSP/CRL Timeout',
      brief:
        'Following a Windows 11 security baseline and PKI rotation, laptops fail corporate `PEAP-MSCHAPv2` Wi-Fi immediately, freshly SCEP-enrolled laptops pass TLS yet fail Active Directory mapping after `KB5014754`, Apple macOS/iOS devices silently drop `EAP-TLS` against the renewed ISE PSN cert while Windows works, and a minor OCSP responder maintenance blocks 100% of campus logins. Give a 1-minute Principal triage and architecture fix.',
      answer:
        'Isolate all four PKI/EAP layers cleanly: (1) Windows 11 Credential Guard blocks cached/SSO NTLMv1 and MSCHAPv2 credentials in VBS/LSA, breaking seamless `PEAP-MSCHAPv2` SSO (and disabling Credential Guard violates OS hardening)—migrate to **`EAP-TLS`** or **`TEAP`** (`RFC 9930`, obsoleting historical `RFC 7170`; check vendor release notes while ISE 3.4/Windows 11 track `RFC 7170` + `RFC 9427` TLS 1.3) with **`EAP-TLS` inner chaining** (`Machine Cert + User Cert`); (2) `KB5014754` Strong Certificate Mapping requires embedding **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** inside AD CS / Intune SCEP SANs (and routing Entra cloud-only non-AD devices through ISE Intune MDM API + Certificate SAN rather than AD `SamAccountName`); (3) Apple strictly rejects `EAP Authentication` server certs `>397/398` days old, missing `serverAuth` EKU, missing `DNS:` SAN matching FQDN, or missing the Intermediate Sub-CA chain—always pin BOTH Root CA and explicit `ise-psn*.corp.example` SANs in MDM; and (4) never leave ISE `Certificate Authentication Profile` in unbacked `Hard-Fail OCSP`—deploy redundant plain-HTTP `CDP` (`http://pki.corp.example/...` without proxy interception) and CRL caching fallback so OCSP blips never lock out the enterprise.',
      topics: [
        'ibns2-c3pl-eap-teap',
        'ise-cert-identity',
        'svc-pki-eap-tls-adcs-intune-nac',
        'svc-pki-crl-ocsp-stapling-deprecation'
      ]
    },
    {
      id: 'cisco-nac-ibns2-rollout-triage-panel',
      title: 'Senior · IBNS 2.0 C3PL Concurrent 802.1X/MAB, Multi-Domain Phone+PC & Monitor -> Low-Impact -> Closed',
      brief:
        'During an IBNS 2.0 rollout on `Catalyst 9300` (`IOS-XE 17.15`), badge readers and printers stall 90 seconds on link-up, plugging a laptop behind a Cisco IP phone knocks the laptop offline or fails port auth, and management asks to jump directly from unmanaged ports straight to `Closed Mode` on Monday morning. Triage and present the safe rollout sequence.',
      answer:
        'Fix the IBNS 2.0 policy logic and stage the cutover safely: (1) sequential 802.1X-then-MAB waits through `3x 30s` EAPOL `tx-period` timers—configure concurrent `10 authenticate using dot1x priority 10` and `20 authenticate using mab priority 20` inside `event session-started` so MAB authorizes headless IoT in `<1 s` while 802.1X still listens; (2) on desk ports serving `1x IP Phone + 1x PC`, enforce `authentication host-mode multi-domain` (use `multi-auth` only for multi-MAC docks/hubs) AND forbid `CoA-Port-Bounce` on those ports because bouncing the physical link drops both Voice and Data sessions simultaneously—rely on single-VLAN `dACL`/`SGT` + `CoA-Reauth`; (3) reject skipping directly to `Closed Mode`: phase every closet through **`Monitor Mode`** (`authentication open` + permissive rule) -> **`Low-Impact Mode`** (`open` + `PREAUTH_ACL` allowing DHCP/DNS/AD/CDP/ISE before `dACL`) -> **`Closed Mode`** (`access-session closed`) only after `<0.5%` unknown endpoints and verified `AAA_DOWN` Critical Auth.',
      topics: [
        'ibns2-c3pl-eap-teap',
        'ise-profiling-dacls-sgt-coa',
        'ise-cwa-path',
        'c9k-sec-fhs-dai-ipsg-ot'
      ]
    },
    {
      id: 'cisco-nac-profiling-dacl-coa-panel',
      title: 'Senior · MAB Spoofing Risks, Randomized MAC (LAA), dACL TCAM Scale & CoA UDP 3799/1700 + SNAT Breakage',
      brief:
        'An attacker unplugs a hallway IP camera and clones its MAC on a laptop to bypass MAB, modern BYOD smartphones re-appear as `Unknown` daily (`Randomized MAC`), `Catalyst 9200/9300` closets log Security ACL TCAM overflow after verbose per-user `dACLs`, and ISE CoA actions time out across an F5 VIP / firewall boundary. Resolve all four.',
      answer:
        'Address all four controls systematically: (1) defeat MAB spoofing by replacing OUI-only profiling (`CF=10`) with multi-probe `Device Sensor` (`CDP`/`LLDP`/`DHCP Option 55/60`), locking ports via `single-host` + `port-security`/ISE Endpoint Group lock, tightening the camera `dACL`/`SGT` strictly to NVR IP/RTSP ports, and enabling `DAI` + `IPSG`; (2) `LAA` Randomized MACs (second hex nibble `2/6/A/E`) intentionally break MAC-caching/MAB—steer BYOD endpoints onto `802.1X EAP-TLS`/`PEAP` or `CWA` onboarding tied to user/device identity rather than MAC persistence; (3) verbose unique `dACLs` (`xACSACLx`) bloat `UADP` Security ACL TCAM (`show platform hardware fed switch active fwd-asic resource tcam utilization`)—consolidate onto pre-staged **Named Switch ACLs** or **TrustSec SGT/SGACLs**; and (4) fix CoA drops by aligning **`UDP 1700` (Catalyst default) vs `UDP 3799` (RFC 5176 / C9800 / ClearPass)** across NADs, ISE profiles, and firewalls, trusting EVERY physical PSN IP under `aaa server radius dynamic-author` (not just the F5 VIP!), and removing `SNAT` that hides real switch/WLC IPs.',
      topics: [
        'cisco-ise-coa-mab-iot-profiling',
        'ise-profiling-dacls-sgt-coa',
        'c9k-fwd-cam-tcam-sdm',
        'cisco-ise-psn-pki-failover'
      ]
    },
    {
      id: 'cisco-nac-trustsec-macsec-panel',
      title: 'Principal · 802.1AE MACsec MKA Keys & MTU vs TrustSec Inline CMD, SXP TCP/64999 & C9200/C9300 SGACL TCAM',
      brief:
        'Activating `802.1AE MACsec` + `TrustSec Inline CMD` across campus fiber trunks breaks OSPF and large HTTPS flows, intra-VLAN hosts in `SGT 10` reach `SGT 20` despite an explicit SGACL Deny rule, `SXP` connections drop across a firewall boundary, and `C9200`/`C9300` closets hit SGACL TCAM limits. Explain every fault and cure.',
      answer:
        'Separate wire encapsulation, egress enforcement, SXP transport, and ASIC TCAM: (1) `802.1AE MACsec` (`MKA` CKN/CAK negotiation, `GCM-AES-128/256`, `~32B` SecTAG+ICV) plus `TrustSec CMD` (`8B` EtherType `0x8909`) adds `~40B` per frame—raise intermediate L2/Metro-E physical MTU (`>=1548–1600B` or jumbo `9000B`), verify `MKA` key-chain/SCI match, and remember intermediate non-CTS switches strip `0x8909` CMD (and MACsec is strictly hop-by-hop); (2) SGACLs enforce at egress ONLY on L3 interfaces unless **`cts role-based enforcement vlan-list <vlans>`** is enabled for L2 intra-VLAN traffic (also confirm `cts role-based monitor` is turned off after soak!); (3) `SXP` uses **`TCP/64999`**—permit bidirectional `64999`, align SXP passwords/versions (`SXPv4`/`v5`), and use Speaker/Listener hierarchies at aggregation rather than full meshes; and (4) keep SGACL matrix cells grouped by functional role rather than per-application SGTs (`show platform hardware fed switch active fwd-asic resource tcam utilization`), honoring `Catalyst 9200` tighter Security ACL/CTS boundaries vs `C9300`/`C9500`.',
      topics: [
        'cisco-trustsec-sxp-sgacl',
        'l2-security-dai-macsec',
        'c9k-fwd-cam-tcam-sdm',
        'sda-lisp-vxlan-architecture'
      ]
    },
    {
      id: 'cisco-nac-ha-wan-critical-auth-panel',
      title: 'Principal · ISE PAN/MnT/PSN WAN Partition, Critical-Auth Survivable VLAN & Voice Preservation',
      brief:
        'A WAN fiber cut isolates 12 branch offices from the main DC: Secondary PAN promotes automatically and diverges from Primary PAN, switches stall 45 seconds per port before failing over to PSN-2, newly plugged laptops lock out while IP phones lose Voice VLAN, and hours after WAN recovery, branches remain stuck in the Critical VLAN forever. Solve all five.',
      answer:
        'Enforce all five HA and survivability controls: (1) NEVER enable ISE PAN Automatic Failover with only two nodes—deploy a 3rd independent **Health-Check Witness** node in a separate fault domain (regional PSNs keep authenticating locally even when PAN is isolated); (2) prevent 45s per-port stalls via `radius-server dead-criteria time 5 tries 3`, `deadtime 5`, and `automate-tester username ise-probe probe-on` inside `aaa group server radius` (`load-balance method least-outstanding`), marking dead PSNs offline once in `~15s`; (3) inside IBNS 2.0 `AAA_DOWN` (`match result-type aaa-timeout`), invoke `CRITICAL_DATA_TMPL` (`VLAN 900` + scoped `ACL_CRITICAL_AUTH` rather than unrestricted `permit ip any any`) AND preserve IP phones via `authentication event server dead action authorize voice` / critical voice policy; and (4) add **`event aaa-available` -> `clear-session`** (or `reinitialize`) so restored WAN/PSNs automatically pull endpoints out of Critical VLAN back to full 802.1X/dACL/SGT enforcement.',
      topics: [
        'cisco-ise-psn-pki-failover',
        'ise-psn-timeline',
        'ibns2-c3pl-eap-teap',
        'svc-e2e-flow-campus-ise-infoblox-f5-checkpoint'
      ]
    },
    {
      id: 'cisco-nac-ot-clearpass-arch-panel',
      title: 'Architect · 50-Site Industrial OT NAC Safety, ClearPass DUR Migration & Executive Trade-Offs',
      brief:
        'Defend your 50-site roadmap to the CISO and VP of Operations: (1) why `Closed Mode 802.1X`, `CoA-Port-Bounce`, and active Nessus/Nmap profiling are banned inside Level 1/2 PLC zones, (2) how plants survive 72-hour WAN cuts, (3) what breaks when translating `Catalyst+ISE dACLs/SGTs` to `Aruba AOS-CX+ClearPass DUR`, and (4) how to execute the migration without mass re-enrollment or outages.',
      answer:
        'Deliver an executive-ready architectural defense: (1) OT PLCs (`PROFINET`/`EtherNet/IP`) lack 802.1X supplicants, crash under active port scans, and trip safety watchdogs on a 1–2s `CoA-Port-Bounce`—protect Level 1/2 via passive `Device Sensor` + `Cyber Vision`/`Claroty`/`Nozomi` `pxGrid` profiling, `single-host` MAB + `port-security`/static `DAI`/`IPSG`, and scoped Level 3.5 IDMZ NGFW conduits; (2) place local Level 3 OT `PSNs`/Subscribers + local DHCP/DNS + `7-day` `CTS` caches + fail-safe `Critical Auth` inside plants so WAN cuts never touch production; (3) migrating `dACL/SGT` to `AOS-CX + ClearPass DUR` requires **`HTTPS TCP/443`** reachability + trusted ClearPass web CA (`crypto pki ta-profile`) on `AOS-CX`, mandatory `RADIUS Accounting` for `UDP 3799` CoA (`vs UDP 1700` Catalyst default), and NGFW `pxGrid`/`User-ID` boundary translation because Cisco `0x8909` CMD does NOT interoperate natively with Aruba `UBT`; and (4) decouple NAC migration (`Wave A`) from physical switch swaps (`Wave B`) while importing the shared Enterprise PKI Sub-CA into both NACs so endpoints never re-enroll certificates.',
      topics: [
        'ot-purdue-iec62443-conduits',
        'c9k-sec-ot-industrial-switching',
        'cisco-ise-vs-aruba-clearpass',
        'aruba-cisco-migration-playbook'
      ]
    }
  );
})();
