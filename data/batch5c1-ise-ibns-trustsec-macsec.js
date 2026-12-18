/**
 * Batch 5C.1 Enterprise Identity, Cisco ISE 3.3/3.4, IBNS 2.0, TrustSec SGT/SGACL & 802.1AE MACsec Curriculum:
 * - Subcategory 5 (iosxe-ibns2-rollout-enforcement): 11 topics covering IBNS 2.0 C3PL architecture vs legacy IBNS 1.0,
 *   host modes (single-host/multi-auth/multi-domain/multi-host), phased Monitor/Low-Impact/Closed rollout,
 *   Critical Auth & Auth-Fail/Guest VLANs, Voice VLAN CDP/LLDP-MED admission, reauth/inactivity/Session-Timeout timers,
 *   LinkSec/MACsec EAP fallback, silent hosts/printers/cameras resilience, conditional switch debug triage,
 *   VRF/Mgmt-vrf RADIUS/CoA source-interface routing, and branch WAN/RadSec/Meraki NAC survivability.
 * - Subcategory 6 (trustsec-sgt-macsec-l2): 9 topics covering TrustSec SGT allocation lifecycle,
 *   inline CMD (0x8909) hardware/MTU engineering, SXPv4/v5 speaker/listener scale & domains,
 *   SGACL policy matrix design & C9K TCAM tuning, NGFW pxGrid/SXP & SD-Access border interop,
 *   brownfield TrustSec readiness audits, switch-to-switch 802.1AE MKA MACsec, host-facing EAP-MKA,
 *   and Catalyst 9200 vs 9300 vs 9500/9600 MACsec/SGACL hardware capabilities & WAN circuit limits.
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

  const iseCat = {
    id: 'identity-ise',
    name: 'Identity & Access Control (Cisco ISE 3.3 / 3.4)',
    icon: '🔐',
    summary:
      'Zero Trust Network Access with Cisco ISE 3.3/3.4: IBNS 2.0 (C3PL) on IOS-XE, EAP-TLS & TEAP EAP-Chaining, Profiling, dACLs, TrustSec SGTs, CoA, TACACS+, and ClearPass comparison.'
  };

  const ibnsSub = {
    id: 'iosxe-ibns2-rollout-enforcement',
    name: 'IBNS 2.0 C3PL, Phased Modes, Voice/Silent Hosts & Switch Triage',
    summary:
      'Production IOS-XE 17.15 IBNS 2.0 engineering: legacy IBNS 1.0 to C3PL migration, host-mode internals, Monitor/Low-Impact/Closed rollout gates, Critical Auth & Guest VLANs, CDP/LLDP-MED Voice admission, timer scaling, LinkSec fallback, silent IoT resilience, conditional debug triage, VRF/Mgmt-vrf RADIUS/CoA source routing, and branch RadSec/Meraki survivability.'
  };

  const trustsecMacsecSub = {
    id: 'trustsec-sgt-macsec-l2',
    name: 'Cisco TrustSec SGT/SXP/SGACL & 802.1AE MACsec',
    summary:
      'End-to-end TrustSec segmentation and Layer 2 encryption: SGT allocation precedence, inline CMD (0x8909) hardware/MTU math, SXPv4/v5 scale & loop prevention, SGACL matrix & C9K TCAM optimization, NGFW/pxGrid/border SGT handoff, readiness audits, switch-to-switch MKA, host EAP-MKA, and Catalyst 9200/9300/9500/9600 MACsec/SGACL hardware limits.'
  };

  // ===========================================================================
  // SUBCATEGORY 5: IBNS 2.0 C3PL, PHASED MODES, VOICE/SILENT HOSTS & TRIAGE
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. ibns2-c3pl-architecture-vs-legacy
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-c3pl-architecture-vs-legacy',
      title: 'IBNS 2.0 C3PL Architecture vs Legacy IBNS 1.0 Migration & Templates',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect clean brownfield migrations from sequential IBNS 1.0 (`authentication order dot1x mab`) to event-driven IBNS 2.0 C3PL (`policy-map type control subscriber`) and reusable interface templates on Catalyst 9000 IOS-XE 17.15 without locking out ports during one-way conversion.',
      tags: ['IOS-XE 17.15', 'IBNS 2.0', 'C3PL', 'IBNS 1.0', 'Interface Templates', '802.1X', 'MAB'],
      overview:
        'Legacy Identity-Based Networking Services (IBNS 1.0) executes authentication sequentially via interface-level `authentication order` and `authentication priority` commands—forcing every headless printer or IP camera to wait up to 60–90 seconds for 802.1X EAPOL timeouts before attempting MAB, and scattering 15–25 repetitive CLI lines across hundreds of switchports. IBNS 2.0 replaces that rigid state machine with Cisco Common Classification Policy Language (C3PL), an event-driven QoS-style model (`class-map type control subscriber` + `policy-map type control subscriber` + `service-template` + `template <name>`) capable of launching `dot1x` and `mab` simultaneously (`do-all`), reacting deterministically to `authentication-failure`, `aaa-available`, and `agent-found` events, and binding centrally via `source-template`. Mastering the migration mechanics—including why `authentication convert-to new-style` is a switch-wide one-way conversion—is essential for zero-outage enterprise rollouts.',
      keyConcepts: [
        {
          term: 'Sequential IBNS 1.0 vs Event-Driven IBNS 2.0 (`do-until-failure` vs `do-all`)',
          detail:
            'IBNS 1.0 runs one method at a time (`dot1x` then `mab`), stalling silent or non-802.1X endpoints behind `tx-period * max-reauth-req` delays. IBNS 2.0 `event session-started match-all` supports `do-all` (`10 authenticate using dot1x` + `20 authenticate using mab`) so MAB finishes in <1 second while 802.1X keeps listening for EAPOL.'
        },
        {
          term: 'C3PL Building Blocks (`class-map`, `policy-map`, `service-template`, `template`)',
          detail:
            '`class-map type control subscriber` matches failure/method conditions (`match method dot1x`, `match result-type method mab authoritative`, `match aaa-authz-fail`); `policy-map type control subscriber` defines ordered actions per event; `service-template` bundles local Critical/Guest VLANs or ACLs; and `template <name>` applies port settings cleanly with `source-template`.'
        },
        {
          term: 'Priority & Method Precedence (`10 class ...` vs `priority` / `replace`)',
          detail:
            'When `do-all` starts both `dot1x` and `mab` concurrently, MAB frequently succeeds first before the Windows/macOS supplicant finishes EAP-TLS/TEAP. Assigning `priority 10` to `dot1x` and `priority 20` to `mab` inside `authenticate using <method> priority <n>` lets 802.1X cleanly replace the lower-priority MAB authorization mid-session.'
        },
        {
          term: 'Switch-Wide `new-style` Mode & `authentication convert-to new-style`',
          detail:
            'IOS-XE 17.x CANNOT run IBNS 1.0 and IBNS 2.0 simultaneously on different ports of the same switch. Executing `authentication display new-style` (or `authentication convert-to new-style`) converts all legacy port commands switch-wide into C3PL auto-generated maps—an irreversible running-config transformation unless reverted via pre-change config backup (`configure replace`).'
        },
        {
          term: 'Port Consolidation via `template` & `source-template`',
          detail:
            'Instead of copying 20 lines onto 48 access ports, binding `source-template CORP_ACCESS_TPL` reduces port config to 2–3 lines, cuts NVRAM/startup parsing time on stack boot, and lets engineers roll out timer or Critical Auth changes across an entire switch stack by editing one `template` block.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: IBNS 2.0 decouples *what happened* (`event session-started`, `event agent-found`, `event authentication-failure`, `event aaa-available`, `event inactivity-timeout`) from *which condition matched* (`class-map type control subscriber`) and *what action executes* (`authenticate`, `authorize`, `activate service-template`, `clear-session`, `pause reauthentication`). Interviewers look for understanding why `do-all` with `dot1x priority 10` and `mab priority 20` eliminates printer delays without blocking higher-assurance 802.1X upgrades when `agent-found` triggers.',
        'Preconditions: Audit existing Catalyst 9200/9300 closets for legacy IBNS 1.0 syntax (`show running-config | include authentication order|dot1x`), verify IOS-XE 17.12/17.15 Install mode parity across stack members, back up `flash:pre-ibns2.cfg`, and stage the hand-crafted C3PL `policy-map` and `template` rather than relying solely on messy auto-converted policy names.',
        'Platform Limits: Catalyst 9200/9300/9500 share identical C3PL parser semantics in IOS-XE 17.15, though per-switch `access-session` scale differs (C9200 typically ~1,000–2,000 active sessions vs C9300 ~4,000–32,000 depending on SDM/DRAM). Excessively fragmented `template` variations (>50 unique interface templates per switch) complicate audits and increase boot initialization overhead.',
        'Operational Risk Warning: Running `authentication convert-to new-style` on a live production switch automatically rewrites every active access interface and can introduce unintended `authentication-failure` transitions if legacy `event fail` actions were inconsistent. Never run mixed IBNS 1.0 and 2.0 commands—IOS-XE rejects IBNS 2.0 `service-policy type control subscriber` attachment until `authentication display new-style` is active.',
        'Deterministic Rollback: Before activating `new-style` or attaching `service-policy type control subscriber`, save `copy running-config flash:pre-ibns2.cfg`. If conversion breaks endpoints, execute `configure replace flash:pre-ibns2.cfg force` immediately (do not attempt manual line-by-line `no` removal of auto-generated `class-map` blocks) and verify restored legacy sessions via `show authentication sessions`.'
      ],
      cliConfigs: [
        {
          title: 'Hand-Crafted IBNS 2.0 C3PL Policy-Map & Reusable Interface Template',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9300)',
          code: `! === 1. Switch-Wide IBNS 2.0 New-Style Mode ===
authentication display new-style
!
! === 2. Subscriber Class-Maps for Event Evaluation ===
class-map type control subscriber match-all DOT1X_FAILED
 match method dot1x
 match result-type method dot1x authoritative
!
class-map type control subscriber match-all DOT1X_NO_RESP
 match method dot1x
 match result-type method dot1x agent-not-found
!
class-map type control subscriber match-all MAB_FAILED
 match method mab
 match result-type method mab authoritative
!
class-map type control subscriber match-any AAA_DOWN_ALL
 match result-type method dot1x aaa-timeout
 match result-type method mab aaa-timeout
!
! === 3. Event-Driven C3PL Control Policy (Concurrent 802.1X + MAB) ===
policy-map type control subscriber IBNS2_CORP_POLICY
 event session-started match-all
  10 class always do-until-failure
   10 authenticate using dot1x priority 10
   20 authenticate using mab priority 20
 event agent-found match-all
  10 class always do-until-failure
   10 terminate mab
   20 authenticate using dot1x priority 10
 event authentication-failure match-first
  10 class AAA_DOWN_ALL do-until-failure
   10 activate service-template CRITICAL_DATA
   20 authorize
   30 pause reauthentication
  20 class DOT1X_FAILED do-until-failure
   10 terminate dot1x
   20 authenticate using mab priority 20
!
! === 4. Reusable Interface Template Bound to Ports ===
template TPL_IBNS2_CORP_PORT
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 120
 access-session host-mode multi-domain
 access-session port-control auto
 mab
 dot1x pae authenticator
 service-policy type control subscriber IBNS2_CORP_POLICY
!
interface range GigabitEthernet1/0/1 - 24
 source-template TPL_IBNS2_CORP_PORT`
        },
        {
          title: 'IBNS 2.0 C3PL Template Binding & Session Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show authentication display
show template interface binding all
show policy-map type control subscriber IBNS2_CORP_POLICY
show access-session interface GigabitEthernet1/0/5 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show authentication display
! Current configuration mode is new-style
!
! C9300-IDF1# show template interface binding all
! Interface            Source                 Template
! -------------------- ---------------------- -------------------------
! Gi1/0/5              User                   TPL_IBNS2_CORP_PORT
!
! C9300-IDF1# show access-session interface GigabitEthernet1/0/5 details
! Interface:  GigabitEthernet1/0/5
! IIF-ID:     0x1A420003
! MAC Address:  0050.568a.1104
! IPv4 Address: 10.10.20.45
! User-Name:  host/eng-laptop01.corp.example
! Status:     Authorized
! Domain:     DATA
! Oper host mode: multi-domain
! Method status list:
!   Method           State
!   dot1x            Authc Success
!   mab              Stopped`
        }
      ],
      expected:
        'Simulated evidence: `show authentication display` confirms `new-style` active, `show template interface binding all` maps `Gi1/0/5` to `TPL_IBNS2_CORP_PORT`, and `show access-session interface GigabitEthernet1/0/5 details` proves `dot1x` (`Authc Success`) superseded `mab` (`Stopped`) via priority 10 over priority 20.',
      comparisonTable: {
        title: 'IBNS 1.0 (Legacy) vs IBNS 2.0 (C3PL) Architectural Comparison',
        headers: ['Capability', 'IBNS 1.0 (Legacy)', 'IBNS 2.0 (C3PL)', 'Operational Impact'],
        rows: [
          ['Method Execution', 'Sequential (`order dot1x mab`)', 'Concurrent (`do-all`) or ordered (`do-until-failure`)', 'Eliminates 30–60s printer/camera EAPOL timeout lag'],
          ['Event Granularity', 'Limited (`event fail`, `event server dead`)', 'Full C3PL events (`agent-found`, `aaa-available`, `inactivity-timeout`)', 'Deterministic transition when ISE recovers or supplicant boots late'],
          ['Port Configuration', '15–25 per-interface CLI lines', 'Centralized `template` + `source-template`', 'Single-point policy edits across 48-port stacks'],
          ['Coexistence', 'Cannot mix with IBNS 2.0 per switch', 'Requires `authentication display new-style`', 'One-way switch conversion; requires config snapshot rollback']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IOS-XE rejects `service-policy type control subscriber` with `% Invalid input` or refuses mixing IBNS 1.0 and 2.0 ports',
          causes: [
            'The switch is still running in `legacy` authentication display mode, where C3PL subscriber policies cannot attach to interfaces.',
            'An older copy-pasted interface config left legacy `authentication order` lines conflicting with `source-template`.'
          ],
          resolution: [
            'Verify current mode via `show authentication display`; capture `copy running-config flash:pre-ibns2.cfg` before switching.',
            'Apply `authentication display new-style` (or `authentication convert-to new-style` in a scheduled window) and replace legacy port commands with `source-template`.'
          ]
        },
        {
          symptom: 'A corporate laptop boots faster on MAB than EAP-TLS and stays stuck with restrictive MAB dACL permissions',
          causes: [
            'The C3PL policy omitted `event agent-found` (`terminate mab` + `authenticate using dot1x priority 10`) or assigned identical priorities to `dot1x` and `mab`.',
            'MAB policy used `do-until-failure` without allowing higher-priority `dot1x` replacement.'
          ],
          resolution: [
            'Inspect `show policy-map type control subscriber` to verify `dot1x priority 10` vs `mab priority 20` and confirm `event agent-found` triggers `terminate mab`.',
            'Verify on `show access-session interface <if> details` that `dot1x` transitions to `Authc Success` once EAPOL starts.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a Catalyst 9300 NOT run IBNS 1.0 on GigabitEthernet1/0/1 and IBNS 2.0 C3PL on GigabitEthernet1/0/2 simultaneously during a phased migration?',
          a: 'IOS-XE maintains a single switch-wide session manager parser mode (`legacy` vs `new-style`). Enabling `authentication display new-style` or running `authentication convert-to new-style` flips the global authentication state engine and CLI schema across the entire switch/stack; therefore, pilot migrations must be isolated per access switch rather than per port.',
          difficulty: 'Senior'
        },
        {
          q: 'When running `do-all` in C3PL (`10 authenticate using dot1x priority 10` and `20 authenticate using mab priority 20`), what happens if MAB succeeds in 400 ms while the Windows supplicant takes 4 seconds to send EAPOL-Start?',
          a: 'MAB authorizes the session initially at priority 20, permitting pre-boot or baseline access. Four seconds later, the switch receives `EAPOL-Start` (`event agent-found`), or `dot1x` completes EAP-TLS at priority 10—and because priority 10 outranks priority 20 (`10 < 20`), IBNS 2.0 seamlessly terminates/replaces the MAB session with the full 802.1X authorization profile without dropping link.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do Principal architects prefer deploying a clean hand-authored C3PL `policy-map` + `template` over simply running `authentication convert-to new-style` on brownfield switches?',
          a: '`authentication convert-to new-style` mechanically translates legacy syntax into verbose machine-generated `class-map`/`policy-map` names (`DOT1X_MAB_POLICY_AUTO_1`) while preserving legacy sequential wait behavior unless manually refactored. Authoring a standardized C3PL `policy-map` and `source-template` yields deterministic event handling, concurrent `do-all` execution, and uniform auditing across all closets.',
          difficulty: 'Senior'
        },
        {
          q: 'In `policy-map type control subscriber`, what is the behavioral difference between `match-first` and `match-all` action evaluation inside an `event` block?',
          a: '`match-all` evaluates every `class` block inside the event whose condition matches (allowing multiple independent actions to fire), whereas `match-first` stops immediately after the first matching `class` executes—making `match-first` mandatory under `event authentication-failure` so an `AAA_DOWN` Critical Auth match does not fall through to a `DOT1X_FAILED` MAB or Guest VLAN action.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Convert Sequential IBNS 1.0 to Concurrent IBNS 2.0 C3PL Template',
        objectives: [
          'Take a pre-change backup (`flash:pre-ibns2.cfg`) and verify `authentication display new-style`.',
          'Deploy a C3PL `policy-map` with `dot1x priority 10` + `mab priority 20` and `event agent-found` preemption via `source-template`.'
        ],
        steps: [
          'Save `copy running-config flash:pre-ibns2.cfg` on a lab Catalyst 9300 and inspect `show authentication display`.',
          'Configure `DOT1X_FAILED` and `AAA_DOWN_ALL` `class-map type control subscriber` objects and attach `IBNS2_CORP_POLICY` inside `template TPL_IBNS2_CORP_PORT`.',
          'Connect a silent MAB test endpoint and confirm authorization occurs in <2 seconds without waiting for a 30-second EAPOL timeout.',
          'Trigger an EAPOL supplicant on the same port and confirm `show access-session` transitions `mab` to `Stopped` and `dot1x` to `Authc Success`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring Authentication (IBNS 2.0 C3PL)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_authentication.html'
        },
        {
          label: 'Cisco ISE 3.3 Admin Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 2. ibns2-host-modes-single-multi-auth
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-host-modes-single-multi-auth',
      title: 'IBNS 2.0 Host Modes: Single-Host, Multi-Auth, Multi-Domain & Multi-Host Internals',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Select and harden IOS-XE `access-session host-mode` and `authentication violation` actions across single-user ports, VoIP desk chains, docking stations, and virtualized workstations—preventing Multi-Host piggybacking bypasses and docking-station err-disable outages.',
      tags: ['IOS-XE 17.15', 'IBNS 2.0', 'Host Modes', 'multi-domain', 'multi-auth', 'violation replace'],
      overview:
        'Choosing the wrong `access-session host-mode` on a Catalyst access port either breaks legitimate enterprise hardware (USB-C docking stations changing MAC addresses mid-day, IP phones daisy-chained to laptops, or thin hypervisors) or silently creates a gaping security bypass where an unauthorized hub rides free behind a single authenticated printer. IOS-XE enforces four distinct host modes—`single-host`, `multi-host`, `multi-domain`, and `multi-auth`—each maintaining separate Data and Voice session slots in the Session Manager and programming hardware MAC-to-VLAN/dACL bindings differently in UADP ASICs. Pairing the right host mode with `authentication violation replace` vs `restrict` prevents unnecessary port shutdown tickets while maintaining strict per-MAC accountability.',
      keyConcepts: [
        {
          term: '`single-host` Mode (Strict 1 MAC Data-Only)',
          detail:
            'Permits strictly one authenticated MAC address in the DATA domain and zero VOICE domain sessions. Ideal for dedicated wall-mounted cameras, badge readers, or conference-room AV controllers with no downstream daisy-chain. Any second MAC immediately triggers the configured `authentication violation` action.'
        },
        {
          term: '`multi-host` Mode (Security Anti-Pattern for General Access)',
          detail:
            'Authenticates ONLY the first MAC address to open the entire switchport; every subsequent MAC address plugged into an unmanaged mini-switch or hub passes traffic with zero 802.1X/MAB challenge! Acceptable only for dumb legacy test benches behind an authenticated upstream bridge—never for corporate offices.'
        },
        {
          term: '`multi-domain` Mode (1 Voice MAC + 1 Data MAC)',
          detail:
            'Allows strictly ONE MAC in the VOICE domain (`switchport voice vlan` + ISE `device-traffic-class=voice`) and ONE MAC in the DATA domain (`switchport access vlan`), each with independent `dACL` and `SGT` policies. A second PC plugged into an unmanaged switch triggers a violation even while the phone stays uninterrupted.'
        },
        {
          term: '`multi-auth` Mode (1 Voice MAC + N Authenticated Data MACs)',
          detail:
            'Requires every single Data MAC (and optional Voice MAC) to authenticate independently against ISE with its own session record, `dACL`, and `SGT` (subject to one shared Data VLAN per port unless per-session VLAN constraints match!). Essential for KVM/hypervisor hosts, USB-C docks exposing dual NICs, or legitimate multi-device lab benches.'
        },
        {
          term: '`authentication violation` Actions (`shutdown` vs `restrict` vs `protect` vs `replace`)',
          detail:
            '`shutdown` err-disables the physical port (killing an innocent IP phone too!); `restrict` drops unauthorized MAC frames and logs/traps without killing the authorized session; `protect` drops silently without SNMP/syslog visibility; `replace` tears down the old Data session and admits the new MAC—solving USB-C dock/hot-desk swaps!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Inside IOS-XE Session Manager, `host-mode` defines the maximum concurrent sessions per domain (`DATA` vs `VOICE`) and how UADP/hardware port-security MAC entries bind to dynamic `EPM` ACLs. On `multi-domain`, the switch creates two logical domain slots (`DATA` max 1, `VOICE` max 1); on `multi-auth`, `DATA` expands dynamically up to the per-port MAC limit (e.g., 8–100+ MACs) while keeping per-MAC `dACL` enforcement, provided all authenticated Data MACs resolve to the SAME Data VLAN.',
        'Preconditions: Inventory endpoint topologies per closet before assigning host modes: verify whether desks use USB-C docks with MAC pass-through disabled, confirm whether dual-MAC VoIP phones connect directly to PCs, and confirm whether all Data endpoints on a `multi-auth` port are authorized into the same VLAN.',
        'Platform Limits: On Catalyst 9200/9300 UADP ASICs, every `multi-auth` MAC sharing a single switchport installs its own hardware MAC filter + `dACL` TCAM ACEs; running high MAC counts on `multi-auth` across 48 ports can exhaust Security ACL TCAM (`show platform hardware fed switch active fwd-asic resource tcam utilization`). Additionally, `multi-auth` cannot place two concurrent Data MACs on the *same* switchport into *two different* Data VLANs—any conflicting dynamic VLAN assignment rejects the second MAC.',
        'Operational Risk Warning: Using `authentication violation shutdown` on `multi-domain` desk ports means a user plugging an unauthorized laptop or cheap hub behind their desk phone err-disables the entire physical port, dropping active emergency VoIP calling! Worse, configuring `multi-host` as a "quick fix" for docking stations silently disables NAC for every device behind that port.',
        'Deterministic Rollback: If `multi-domain` + `violation shutdown` triggers mass helpdesk tickets on hot-desking floors, switch the port `template` to `access-session host-mode multi-domain` with `authentication violation replace` (or `multi-auth` + `violation restrict` for multi-NIC engineering benches) and clear existing err-disabled ports via `errdisable recovery cause security-violation`.'
      ],
      cliConfigs: [
        {
          title: 'Multi-Domain Hot-Desk (`violation replace`) vs Multi-Auth Engineering Port',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9300)',
          code: `! === 1. Standard Desk Port: IP Phone + Hot-Desk Laptop (MAC Swap Safe) ===
template TPL_DESK_MULTIDOMAIN
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 120
 access-session host-mode multi-domain
 access-session port-control auto
 ! 'replace' clears stale laptop MAC on dock swap without dropping the IP phone
 authentication violation replace
 mab
 dot1x pae authenticator
 service-policy type control subscriber IBNS2_CORP_POLICY
!
! === 2. Engineering Bench / Multi-VM Port: Individual Per-MAC Auth ===
template TPL_ENG_MULTIAUTH
 switchport mode access
 switchport access vlan 20
 access-session host-mode multi-auth
 access-session port-control auto
 ! 'restrict' drops rogue extra MACs & logs without err-disabling authorized sessions
 authentication violation restrict
 mab
 dot1x pae authenticator
 service-policy type control subscriber IBNS2_CORP_POLICY`
        },
        {
          title: 'Verifying Multi-Domain / Multi-Auth Slots & Violation Counters',
          platform: 'Cisco IOS-XE 17.15',
          code: `show access-session interface GigabitEthernet1/0/12 details
show authentication sessions interface GigabitEthernet1/0/12 details
show logging | include AUTHMGR|SESSION_MGR|SECURITY_VIOLATION
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF2# show access-session interface GigabitEthernet1/0/12 details
! Interface:  GigabitEthernet1/0/12
! IIF-ID:     0x18B1000C
! MAC Address:  a44c.c810.2201
! IPv4 Address: 10.120.10.33
! User-Name:  a4-4c-c8-10-22-01
! Status:     Authorized
! Domain:     VOICE
! Oper host mode: multi-domain
!   Cisco-AVPair: device-traffic-class=voice
!
! ----------------------------------------
! Interface:  GigabitEthernet1/0/12
! IIF-ID:     0x18B1000C
! MAC Address:  70ea.1a99.4410
! IPv4 Address: 10.10.20.88
! User-Name:  corp\\jdoe
! Status:     Authorized
! Domain:     DATA
! Oper host mode: multi-domain
!   ACS ACL:    xACSACLx-IP-CORP_USER_ACCESS-65f1a204`
        }
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/12 details` shows two independent sessions coexisting under `Oper host mode: multi-domain`—one in `Domain: VOICE` (`device-traffic-class=voice`) and one in `Domain: DATA` with an independent `ACS ACL` (`xACSACLx-IP-CORP_USER_ACCESS-65f1a204`).',
      comparisonTable: {
        title: 'IBNS 2.0 Host Modes & Violation Policy Comparison',
        headers: ['Host Mode', 'Max Data MACs', 'Max Voice MACs', 'Primary Use Case & Hidden Risk'],
        rows: [
          ['`single-host`', '1', '0', 'Fixed IoT/cameras; fails if an IP phone or 2nd NIC appears'],
          ['`multi-host`', 'Unlimited (1st auths all)', '0 (unless voice VLAN)', 'High security risk: unauthenticated endpoints ride free behind 1st MAC'],
          ['`multi-domain`', '1', '1', 'Standard IP phone + PC desk; pair with `violation replace` for USB-C dock swaps'],
          ['`multi-auth`', 'N (all must auth)', '1', 'Docks/hypervisors/test benches; all Data MACs on port MUST share one Data VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'User unplugs Laptop A from a USB-C dock and plugs in Laptop B; Laptop B fails to get network access while switch logs `%AUTHMGR-5-SECURITY_VIOLATION`',
          causes: [
            'Port is configured with `multi-domain` and default `authentication violation shutdown` or `restrict` while Laptop A’s session has not aged out yet.',
            'USB-C dock exposes its own Ethernet MAC briefly before BIOS/OS MAC pass-through activates, exhausting the 1-MAC Data slot.'
          ],
          resolution: [
            'Check `show access-session interface <if> details` to see if the old Data MAC or dock MAC still occupies the Data slot.',
            'Configure `authentication violation replace` on `multi-domain` hot-desk ports (or `multi-auth` if dock + laptop simultaneously send distinct MACs).'
          ]
        },
        {
          symptom: 'A second authorized VM/device on a `multi-auth` port gets rejected with `%EPM-3-POLICY_CONFLICT` or VLAN mismatch failure',
          causes: [
            'ISE returned a different `Tunnel-Private-Group-ID` (e.g., VLAN 30) for the second Data MAC while the first Data MAC already locked the port Data domain to VLAN 20.',
            'IOS-XE cannot assign two different untagged Data VLANs simultaneously on a single access port.'
          ],
          resolution: [
            'Verify ISE authorization profiles returned for both MACs on `show access-session interface <if> details`.',
            'Keep all Data MACs on a `multi-auth` port in the same Data VLAN and differentiate access strictly via per-MAC `dACL` or `SGT`, or separate devices across ports.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Cisco consider `access-session host-mode multi-host` an enterprise security vulnerability on general user access ports?',
          a: 'In `multi-host` mode, once the very first MAC address authenticates successfully, the switch marks the entire port open and forwards frames from every subsequent MAC address plugged into a rogue hub or unmanaged switch without triggering RADIUS authentication, profiling, or per-endpoint dACLs.',
          difficulty: 'Senior'
        },
        {
          q: 'A dual-NIC dock + laptop exposes two MAC addresses simultaneously (`dock-MAC` during PXE/pre-boot and `pass-through-MAC` after Windows boots). Why does `multi-domain` + `violation replace` still struggle compared to `multi-auth`?',
          a: 'If the dock keeps transmitting LLDP/keepalives with `dock-MAC` even after `pass-through-MAC` comes up, `violation replace` causes continuous session ping-pong between the two MACs on every frame! `multi-auth` authenticates both MACs independently without tearing either session down, provided ISE places both in the same Data VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can two Data MACs on the same `multi-auth` switchport NOT receive two different dynamic Data VLANs from Cisco ISE?',
          a: 'An untagged IEEE 802.1X access port maps its native Data ingress/egress forwarding table to a single Data VLAN (`switchport access vlan`). While IOS-XE applies per-MAC `dACL` and `SGT` filters independently in hardware for each `multi-auth` session, VLAN assignment applies at the port/domain boundary—so conflicting dynamic VLANs fail policy enforcement.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare `authentication violation restrict`, `protect`, and `shutdown` when an unauthorized second MAC appears on a `multi-domain` VoIP desk port.',
          a: '`shutdown` err-disables the whole physical interface, immediately disconnecting an active desk phone call; `protect` silently drops the unauthorized MAC without generating syslog or SNMP traps (blinding SOC/NetOps); `restrict` drops only the unauthorized MAC frames while leaving the authorized phone/PC intact and emitting syslog/SNMP violation alerts.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Multi-Domain Domain Separation & Violation Replace vs Multi-Auth',
        objectives: [
          'Verify independent VOICE and DATA session enforcement under `multi-domain`.',
          'Contrast `violation restrict` vs `violation replace` during rapid laptop MAC replacement.'
        ],
        steps: [
          'Apply `TPL_DESK_MULTIDOMAIN` (`multi-domain` + `violation replace`) to `Gi1/0/12` and authenticate a simulated phone MAC (Voice) and Laptop 1 (Data).',
          'Swap Laptop 1 for Laptop 2 without unplugging the phone; inspect `show access-session interface Gi1/0/12 details` to verify the phone stayed `Authorized` while Laptop 2 cleanly replaced Laptop 1.',
          'Switch the port to `multi-auth` with `violation restrict` and observe two concurrent Data MACs authorized simultaneously with distinct `dACL` policies.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring Authorization',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_authorization.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 3. ibns2-deployment-monitor-lowimpact-closed
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-deployment-monitor-lowimpact-closed',
      title: 'Phased NAC Rollout: Monitor Mode, Low-Impact Pre-Auth ACLs & Closed Mode Cutover',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute a zero-outage enterprise NAC transition across brownfield Catalyst switches using Monitor Mode telemetry, Low-Impact Mode pre-auth ACLs (DHCP/DNS/PXE/GPO without lateral movement), and quantitative Closed Mode cutover gates.',
      tags: ['IOS-XE 17.15', 'ISE 3.4', 'Monitor Mode', 'Low-Impact Mode', 'Closed Mode', 'Pre-Auth ACL'],
      overview:
        'Flipping a 5,000-port enterprise campus straight into `access-session closed` on Day 1 virtually guarantees a catastrophic outage: unprofiled badge readers, misconfigured Windows GPO supplicants, and legacy BIOS PXE boots drop silently before anyone knows they exist. Cisco’s three-phase IBNS 2.0 methodology—**Monitor Mode** -> **Low-Impact Mode** -> **Closed Mode**—lets architects harvest 100% live endpoint visibility first, then introduce pre-auth ACL hygiene (`ip access-group ACL_PREAUTH in` + `access-session closed`) so essential boot protocols (DHCP, DNS, ARP/NDP, TFTP/PXE, AD GPO) survive pre-authentication while lateral SMB/RDP is blocked, and finally tighten to strict Closed Mode once metrics hit readiness thresholds.',
      keyConcepts: [
        {
          term: 'Monitor Mode (Zero-Enforcement Telemetry Phase)',
          detail:
            'Omits `access-session closed` (or leaves open access) while running `dot1x` + `mab` concurrently via C3PL. Even if authentication fails, the port remains open (`Open Access`), while ISE Live Logs and `show access-session` record every MAC, supplicant capability, and policy hit without ever breaking user traffic.'
        },
        {
          term: 'Low-Impact Mode (`access-session closed` + `ip access-group ACL_PREAUTH in`)',
          detail:
            'Transitions the port to `access-session closed` BUT attaches a static interface ingress ACL (`ACL_PREAUTH`) allowing strictly DHCP (`UDP 67/68`), DNS (`UDP/TCP 53`), PXE/TFTP, and AD/GPO/SCCM before auth. Once ISE authorizes the endpoint, the returned `dACL` dynamically overrides/merges over `ACL_PREAUTH` to grant full role access!'
        },
        {
          term: 'Pre-Auth ACL + ISE dACL Replacement Mechanics (Critical Pitfall!)',
          detail:
            'In Low-Impact Mode, ISE MUST return a `dACL` (even `PERMIT_ALL` during staging) on `Access-Accept`; otherwise, if ISE only returns `PermitAccess` with NO `dACL`, the static `ip access-group ACL_PREAUTH in` remains active on the port and permanently traps the authenticated PC inside DHCP/DNS-only access!'
        },
        {
          term: 'Closed Mode (Zero-Trust Pre-Auth Drop)',
          detail:
            'Configures `access-session closed` WITHOUT any permissive `ip access-group` on the interface. Before ISE returns `Access-Accept`, the switch hardware drops all IP/ARP/DHCP/broadcast frames except `EAPOL`, `CDP`, `LLDP`, and `STP`—eliminating spoofed pre-auth lateral traffic or rogue DHCP starvation completely.'
        },
        {
          term: 'Quantitative Cutover Gates (Monitor -> Low-Impact -> Closed)',
          detail:
            'Never promote a closet on calendar dates alone. Gate criteria: `>= 99.5%` active ports cleanly matched in ISE Live Logs, `0` unknown critical servers/printers/badge panels, verified `ip helper-address` / GPO 802.1X deployment on domain PCs, and tested Critical Auth rollback.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Understanding how UADP ACL evaluation combines interface static ACLs with EPM dynamic `dACL`s is the linchpin of Low-Impact Mode. When `access-session closed` is enabled alongside `ip access-group ACL_PREAUTH in`, `EPM` installs `ACL_PREAUTH` while unauthorized, and on `Access-Accept` with `ACS:CiscoSecure-Defined-ACL`, IOS-XE compiles a per-session hardware ACL that supersedes the interface pre-auth ACL for that authenticated source MAC/IP. Without an explicit ISE `dACL`, the static `ACL_PREAUTH` continues blocking user traffic after successful authentication.',
        'Preconditions: Before entering Low-Impact Mode, collect at least 14–30 days of Monitor Mode telemetry across shift/weekend cycles, explicitly verify PXE imaging servers, VoIP boot TFTP/HTTPS provisioning servers, and Windows Machine Authentication (`EAP-TLS`/`TEAP`) GPO rollout.',
        'Platform Limits: Low-Impact Mode creates an extra static interface ACL plus per-session `dACL` bindings in UADP Security ACL TCAM. On densely populated Catalyst 9200 switches (`~1.5K–3K` Security ACL ACE limit) or Catalyst 9300 (`~5K–18K` depending on `sdm prefer`), keeping `ACL_PREAUTH` concise (`<= 10` ACEs) prevents TCAM exhaustion before Closed Mode removes `ACL_PREAUTH`.',
        'Operational Risk Warning: Enabling `access-session closed` on a switchport *before* verifying whether `PXE` imaging or non-802.1X thin clients rely on pre-auth DHCP breaks unattended OS re-imaging permanently in Closed Mode (because DHCP stops until MAB completes—and if BIOS PXE triggers DHCP before link stabilization or MAB completes slowly, PXE times out). Keep imaging bench ports on Low-Impact Mode or dedicated MAB.',
        'Deterministic Rollback: Keep three pre-staged templates (`TPL_MONITOR`, `TPL_LOW_IMPACT`, `TPL_CLOSED`) in config; if Closed or Low-Impact Mode breaks an unexpected closet, swap `source-template TPL_MONITOR` on the affected interface range (or temporarily `no access-session closed` in the active template) to restore immediate connectivity while keeping ISE authentication logs running.'
      ],
      cliConfigs: [
        {
          title: 'Staged Monitor, Low-Impact (`ACL_PREAUTH`) & Closed Mode Templates',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Pre-Auth ACL for Low-Impact Mode (DHCP/DNS/PXE/AD Only) ===
ip access-list extended ACL_PREAUTH_LOW_IMPACT
 permit udp any eq bootpc any eq bootps
 permit udp any any eq domain
 permit tcp any any eq domain
 permit udp any host 10.10.5.20 eq tftp
 permit tcp any 10.10.5.0 0.0.0.255 eq 445
 deny   ip any any log
!
! === 2. Phase 1: Monitor Mode Template (Open Traffic + Full Telemetry) ===
template TPL_PHASE1_MONITOR
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 120
 ! Omitting 'access-session closed' leaves port open while logging 802.1X/MAB
 access-session host-mode multi-domain
 access-session port-control auto
 mab
 dot1x pae authenticator
 service-policy type control subscriber IBNS2_CORP_POLICY
!
! === 3. Phase 2: Low-Impact Template (Closed + Pre-Auth ACL) ===
template TPL_PHASE2_LOW_IMPACT
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 120
 access-session host-mode multi-domain
 access-session closed
 access-session port-control auto
 ip access-group ACL_PREAUTH_LOW_IMPACT in
 mab
 dot1x pae authenticator
 service-policy type control subscriber IBNS2_CORP_POLICY
!
! === 4. Phase 3: Closed Mode Template (Strict EAPOL-Only Until Auth) ===
template TPL_PHASE3_CLOSED
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 120
 access-session host-mode multi-domain
 access-session closed
 access-session port-control auto
 mab
 dot1x pae authenticator
 service-policy type control subscriber IBNS2_CORP_POLICY`
        },
        {
          title: 'Auditing Open vs Closed Port States, EPM dACL Merge & TCAM Impact',
          platform: 'Cisco IOS-XE 17.15',
          code: `show access-session interface GigabitEthernet1/0/10 details
show ip access-lists interface GigabitEthernet1/0/10
show platform software fed switch active acl interface GigabitEthernet1/0/10
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show access-session interface GigabitEthernet1/0/10 details
! Interface:  GigabitEthernet1/0/10
! MAC Address:  3c22.fb12.8801
! Status:     Authorized
! Domain:     DATA
! Oper host mode: multi-domain
! Current policy: IBNS2_CORP_POLICY
! Server Policies:
!   ACS ACL: xACSACLx-IP-PERMIT_CORP_DEFAULT-66a109c1
!
! C9300-IDF1# show ip access-lists interface GigabitEthernet1/0/10
! Interface: GigabitEthernet1/0/10
!   EPM Per-User Policy (overrides interface ACL_PREAUTH_LOW_IMPACT for 10.10.10.42):
!     permit ip host 10.10.10.42 any (412 matches)`
        }
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/10 details` verifies `xACSACLx-IP-PERMIT_CORP_DEFAULT-66a109c1` downloaded from ISE, and `show ip access-lists interface GigabitEthernet1/0/10` confirms the per-user EPM dACL overrode `ACL_PREAUTH_LOW_IMPACT` for authenticated host `10.10.10.42`.',
      comparisonTable: {
        title: 'IBNS 2.0 Rollout Modes: Security vs Operational Blast Radius',
        headers: ['Phase / Mode', 'IOS-XE Port State', 'Pre-Auth Traffic Allowed', 'Primary Pitfall'],
        rows: [
          ['Phase 1: Monitor Mode', 'No `access-session closed`', '100% open even on Auth Fail', 'Zero enforcement; attackers can bypass if left permanently'],
          ['Phase 2: Low-Impact Mode', '`access-session closed` + `ip access-group`', 'DHCP, DNS, PXE, AD only per `ACL_PREAUTH`', 'ISE MUST return a `dACL` on Permit, or PC remains trapped in `ACL_PREAUTH`'],
          ['Phase 3: Closed Mode', '`access-session closed` only', 'EAPOL, CDP, LLDP, STP only', 'Unprofiled IoT or slow-MAB PXE boots fail until authenticated']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After migrating to Low-Impact Mode, laptops authenticate cleanly (`Status: Authorized` in ISE Live Logs) yet users still cannot reach internal web apps or internet',
          causes: [
            'The ISE Authorization Profile returned `PermitAccess` without a downloadable ACL (`dACL`), leaving the switch’s static `ACL_PREAUTH_LOW_IMPACT` actively dropping non-DHCP/DNS traffic.',
            'Alternatively, ISE returned a `dACL` name containing syntax rejected by IOS-XE (`%EPM-3-DACL_ERR`).'
          ],
          resolution: [
            'Inspect `show access-session interface <if> details` to verify an `ACS ACL` entry appears under `Server Policies`.',
            'Ensure every ISE Authorization Profile used in Low-Impact Mode explicitly pushes a `dACL` (e.g., `PERMIT_CORP_USERS` or `PERMIT_ANY_MONITOR`) so EPM overrides `ACL_PREAUTH`.'
          ]
        },
        {
          symptom: 'Ports in Monitor Mode fail to log MAC addresses for quiet printers in ISE Live Logs',
          causes: [
            'The port uses `authentication event` without concurrent `mab` in `event session-started`, or the printer sent zero packets after link-up.',
            'Switch RADIUS accounting or `device-tracking` was omitted, suppressing MAC visibility.'
          ],
          resolution: [
            'Verify `show policy-map type control subscriber` runs `10 authenticate using dot1x priority 10` + `20 authenticate using mab priority 20` concurrently.',
            'Enable `device-tracking` and confirm `mab` triggers upon ARP/DHCP/link probe.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do endpoints authenticated cleanly (`Status: Authorized`) suddenly lose all application traffic except DHCP and DNS when an architect turns on Low-Impact Mode?',
          a: 'In Low-Impact Mode, the port carries a static `ip access-group ACL_PREAUTH in` restricting traffic to DHCP/DNS. If the ISE Authorization Profile only specifies `Access-Accept` (`PermitAccess`) without pushing an explicit `dACL` (`CiscoSecure-Defined-ACL`), IOS-XE EPM leaves the restrictive static interface ACL active—trapping authorized users inside pre-auth rules.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you justify leaving imaging bench ports on Low-Impact Mode even after the rest of the enterprise transitions to strict Closed Mode?',
          a: 'Unattended PXE network boots occur inside NIC firmware (`UNDI`) without an 802.1X supplicant and often timeout DHCP Discover packets in <4 seconds if link initialization and MAB RADIUS exchange overlap. A tightly scoped Low-Impact `ACL_PREAUTH` permitting DHCP + TFTP/PXE server IPs lets PXE start reliably while blocking lateral traffic.',
          difficulty: 'Principal'
        },
        {
          q: 'What concrete telemetry gates must pass before promoting a campus building from Monitor Mode to Low-Impact or Closed Mode?',
          a: 'Require >= 99.5% of active MAC addresses classified cleanly in ISE (zero unknown business-critical infrastructure like badge panels, HVAC, or printers), verified GPO 802.1X certificate auto-enrollment across all domain workstations, validated `ACL_PREAUTH` rule hits, and a rehearsed Critical Auth failover test.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must `ACL_PREAUTH_LOW_IMPACT` be kept strictly minimal (`<= 10` ACEs) on Catalyst 9200 and 9300 stacks before rolling out Low-Impact Mode?',
          a: 'Each access port attaches `ACL_PREAUTH` into UADP Security ACL TCAM alongside per-session dynamic `dACL` entries. Using broad `object-group` port ranges or bloated server whitelists inside `ACL_PREAUTH` across 48–384 ports rapidly exhausts shared UADP Security ACL TCAM slices, causing new authentications to fail with `TCAM full` EPM errors.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Execute Monitor -> Low-Impact -> Closed Mode Transition with Pre-Auth ACL Override',
        objectives: [
          'Demonstrate Low-Impact Mode trapping an unauthenticated or dACL-less session inside `ACL_PREAUTH`.',
          'Confirm an ISE `dACL` overrides `ACL_PREAUTH` cleanly, then promote to Closed Mode.'
        ],
        steps: [
          'Apply `TPL_PHASE1_MONITOR` to `Gi1/0/10` and verify an unauthorized endpoint retains connectivity while `show access-session` logs authentication state.',
          'Swap to `TPL_PHASE2_LOW_IMPACT` with `ACL_PREAUTH_LOW_IMPACT` and confirm unauthenticated ping to `10.99.99.99` fails while DHCP (`UDP 67/68`) succeeds.',
          'Verify that once ISE returns `ACS ACL: xACSACLx-IP-PERMIT_CORP_DEFAULT`, full traffic passes via `show ip access-lists interface Gi1/0/10`.',
          'Promote to `TPL_PHASE3_CLOSED` (`no ip access-group ACL_PREAUTH_LOW_IMPACT in`) and confirm zero non-EAPOL traffic passes prior to authentication.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco ISE 3.3 Admin Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring Authorization',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_authorization.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 4. ibns2-critical-auth-vlan-unauth-guest
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-critical-auth-vlan-unauth-guest',
      title: 'Critical Auth (AAA-Down), Auth-Fail VLAN, Guest VLAN & Re-Initialize Recovery',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer branch survivability and controlled quarantine during ISE/WAN outages using IBNS 2.0 Critical Auth `service-template` pairs (Data + Voice), local ACL scoping, Auth-Fail vs Guest VLAN boundaries, and storm-free `event aaa-available` re-initialization.',
      tags: ['IOS-XE 17.15', 'IBNS 2.0', 'Critical Auth', 'AAA-Down', 'Guest VLAN', 'Auth-Fail VLAN', 'Service-Template'],
      overview:
        'A Closed-Mode campus without rock-solid Critical Auth and failure fallback is one WAN flap away from a site-wide work stoppage. In IBNS 2.0, `event authentication-failure` distinguishes **AAA Server Unreachable** (`aaa-timeout` / `aaa-server-dead` -> activate Critical Data and Critical Voice `service-template`s) from **Authoritative Reject** (`authoritative` -> Auth-Fail / Restricted VLAN) and **No Supplicant** (`agent-not-found` -> Guest VLAN, if permitted). Equally crucial is what happens when ISE comes back online: triggering `clear-session` across 400 Critical-Auth ports simultaneously causes a massive RADIUS DDoS storm against recovering PSNs unless recovery is bounded with `reinitialize` / dead-time pacing and `critical authentication recovery` discipline.',
      keyConcepts: [
        {
          term: 'Critical Auth via `service-template` (Data + Voice Separation)',
          detail:
            'Legacy `authentication event server dead action authorize vlan X` cannot easily enforce local security filters or separate Voice vs Data domains cleanly. IBNS 2.0 defines `service-template CRITICAL_DATA` (`vlan 10` + optional local `access-group`) and `service-template CRITICAL_VOICE` (`vlan 120` + `voice`), invoked via `activate service-template` inside `AAA_DOWN` class-maps.'
        },
        {
          term: 'Critical Auth `aaa-timeout` + `pause reauthentication`',
          detail:
            'Once `CRITICAL_DATA` activates during an ISE outage, adding `30 pause reauthentication` inside the `AAA_DOWN` action block prevents the switch from repeatedly hammering dead PSNs or kicking working Critical-Auth users out of their fallback VLAN every reauth interval until `event aaa-available` fires.'
        },
        {
          term: 'Auth-Fail VLAN (`authoritative` Reject) vs Guest VLAN (`agent-not-found`)',
          detail:
            'Auth-Fail (`Restricted`) VLAN catches endpoints that *presented* bad credentials/expired certs (`DOT1X_FAILED` + `MAB_FAILED`). Guest VLAN catches legacy endpoints lacking an 802.1X supplicant (`DOT1X_NO_RESP` when MAB is absent or skipped). Modern zero-trust campuses increasingly avoid automatic Guest VLANs in favor of ISE CWA/MAB quarantine.'
        },
        {
          term: 'Local `access-group` Inside Critical Auth `service-template`',
          detail:
            'Without an ACL inside `CRITICAL_DATA`, any rogue device plugged in during a WAN outage gets unrestricted access to Data VLAN 10! Attaching a switch-local extended ACL (`access-group ACL_CRITICAL_RESTRICTED`) inside `service-template CRITICAL_DATA` grants essential DHCP/DNS/ERP/Internet while blocking server/OT/management subnets.'
        },
        {
          term: '`event aaa-available` Recovery (`clear-session` vs `reinitialize` Staggering)',
          detail:
            'When `aaa server` reachability recovers (detected via `deadtime` expiry + `automated-tester` probe), `event aaa-available` clears or reinitializes `IN_CRITICAL_AUTH` sessions (`match activated-service-template CRITICAL_DATA`). Always pair recovery with `authentication critical recovery delay <ms>` (`1000–2000` ms) so 200+ endpoints don’t flood ISE on the exact same millisecond.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Notice the subtle difference in `policy-map type control subscriber`: during normal operation, `dot1x` and `mab` run via `do-all` or `do-until-failure`. When all PSNs in the `aaa group server radius` enter `DEAD` state (`radius-server deadtime` + `dead-criteria`), IOS-XE sets `aaa-timeout` on pending sessions, matching `AAA_DOWN_ALL`. In `multi-domain` voice+data ports, you MUST match `class AAA_DOWN_VOICE` (using `match port-type` or checking `VOICE` / `DATA` via separate `service-template` `voice` attribute or invoking both `CRITICAL_VOICE` and `CRITICAL_DATA` cleanly) so IP phones land on VLAN 120 rather than Data VLAN 10.',
        'Preconditions: Configure `radius-server dead-criteria time 5 tries 3`, `radius-server deadtime 15`, and `automated-tester probe-on` with a synthetic dummy user so IOS-XE detects dead PSNs in ~15 seconds and detects PSN recovery proactively (without needing a real user to fail first!). Ensure `CRITICAL_DATA` and `CRITICAL_VOICE` VLANs exist locally in `vlan.dat`.',
        'Platform Limits: Catalyst 9200/9300/9500 require `ip access-list extended` referenced by `service-template` to already exist in switch config—if the ACL name has a typo, `activate service-template` fails silently and drops the port! Also, `critical recovery delay` is bounded (`100` to `10000` ms) and serializes session clears across ports on the switch stack.',
        'Operational Risk Warning: Never leave `radius-server dead-criteria` unset or `automated-tester` unconfigured on Closed Mode switches—if IOS-XE has no automated probe, `event aaa-available` may never fire cleanly after an outage, or worse, every port waits 30+ seconds per RADIUS retransmit before marking the PSN dead.',
        'Deterministic Rollback: If a faulty `CRITICAL_DATA` ACL blocks legitimate branch traffic during an actual ISE outage, remove the `access-group` line inside `service-template CRITICAL_DATA` (`no access-group ACL_CRITICAL_RESTRICTED`) or temporarily issue `no access-session closed` on the port template while WAN/ISE connectivity is restored.'
      ],
      cliConfigs: [
        {
          title: 'IBNS 2.0 Critical Auth Service-Templates (Data ACL + Voice) & Recovery Pacing',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. RADIUS Dead Detection & Recovery Probe ===
radius-server dead-criteria time 5 tries 3
radius-server deadtime 10
authentication critical recovery delay 1500
!
! === 2. Critical Auth Restricted ACL & Service-Templates ===
ip access-list extended ACL_CRITICAL_DATA
 permit udp any eq bootpc any eq bootps
 permit udp any any eq domain
 permit ip any 10.50.0.0 0.0.255.255
 deny   ip any 10.255.0.0 0.0.255.255
 permit ip any any
!
service-template CRITICAL_DATA
 vlan 10
 access-group ACL_CRITICAL_DATA
!
service-template CRITICAL_VOICE
 vlan 120
 voice
!
service-template AUTH_FAIL_QUARANTINE
 vlan 990
!
! === 3. C3PL Critical Auth & AAA-Available Policy Actions ===
class-map type control subscriber match-any AAA_DOWN
 match result-type method dot1x aaa-timeout
 match result-type method mab aaa-timeout
!
class-map type control subscriber match-any IN_CRITICAL_AUTH
 match activated-service-template CRITICAL_DATA
 match activated-service-template CRITICAL_VOICE
!
class-map type control subscriber match-all BOTH_AUTH_FAILED
 match method mab
 match result-type method mab authoritative
!
policy-map type control subscriber IBNS2_SURVIVAL_POLICY
 event session-started match-all
  10 class always do-until-failure
   10 authenticate using dot1x priority 10
   20 authenticate using mab priority 20
 event authentication-failure match-first
  10 class AAA_DOWN do-until-failure
   10 activate service-template CRITICAL_VOICE
   20 activate service-template CRITICAL_DATA
   30 authorize
   40 pause reauthentication
  20 class BOTH_AUTH_FAILED do-until-failure
   10 activate service-template AUTH_FAIL_QUARANTINE
   20 authorize
 event aaa-available match-all
  10 class IN_CRITICAL_AUTH do-until-failure
   10 clear-session`
        },
        {
          title: 'Verifying Critical Auth Activation, Dead-Time Probes & Recovery State',
          platform: 'Cisco IOS-XE 17.15',
          code: `show aaa servers
show service-template CRITICAL_DATA
show access-session interface GigabitEthernet1/0/6 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BR01# show aaa servers
! RADIUS: id 1, priority 1, host 10.255.10.11, auth-port 1812, acct-port 1813
!   State: current DEAD, duration 142s, previous duration 0s
!   Dead: total time 142s, count 1
!
! C9300-BR01# show access-session interface GigabitEthernet1/0/6 details
! Interface:  GigabitEthernet1/0/6
! MAC Address:  58bf.eab1.0902
! Status:     Authorized
! Domain:     DATA
! Oper host mode: multi-domain
! Local Policies:
!   Service Template: CRITICAL_DATA (priority 254)
!     Vlan Group:  Vlan: 10
!     ACS ACL:     ACL_CRITICAL_DATA`
        }
      ],
      expected:
        'Simulated evidence: `show aaa servers` confirms PSN `10.255.10.11` transitioned to `State: current DEAD`, and `show access-session interface GigabitEthernet1/0/6 details` verifies `Service Template: CRITICAL_DATA` placed the endpoint onto `Vlan: 10` with local `ACL_CRITICAL_DATA` enforcement rather than dropping the port.',
      comparisonTable: {
        title: 'IBNS 2.0 Fallback Mechanisms: Critical Auth vs Auth-Fail vs Guest VLAN',
        headers: ['Fallback Mechanism', 'Trigger Condition', 'Typical Target Access', 'Zero-Trust Design Guidance'],
        rows: [
          ['Critical Auth (`CRITICAL_DATA` / `VOICE`)', '`aaa-timeout` (all PSNs `DEAD`)', 'Local survivability VLAN + restricted `access-group`', 'Mandatory for Closed Mode branches; always pair with `pause reauthentication` & recovery delay'],
          ['Auth-Fail VLAN', 'Authoritative RADIUS Reject (`dot1x` & `mab` failed)', 'Isolated quarantine/remediation VLAN', 'Use only if explicit remediation portal is needed; otherwise keep closed'],
          ['Guest VLAN', 'No EAPOL response (`agent-not-found`) & MAB disabled/absent', 'Internet-only DMZ VLAN', 'Deprecated in modern MAB+CWA designs; prefer MAB -> ISE CWA portal']
        ]
      },
      troubleshooting: [
        {
          symptom: 'All ISE PSNs go unreachable, yet Closed Mode ports stay `Unauthorized` instead of activating `CRITICAL_DATA`',
          causes: [
            'IOS-XE `radius-server dead-criteria` was omitted or the RADIUS group lacks `automated-tester`, so IOS-XE keeps marking requests as `authentication-failure` rather than `aaa-timeout` for too long.',
            'An earlier `match-first` class (like `DOT1X_FAILED`) matched before `AAA_DOWN` inside `event authentication-failure`.'
          ],
          resolution: [
            'Run `show aaa servers` to verify servers enter `DEAD` state within ~15 seconds (`dead-criteria time 5 tries 3`).',
            'Ensure `10 class AAA_DOWN` sits FIRST inside `event authentication-failure match-first`, ahead of `DOT1X_FAILED` or `BOTH_AUTH_FAILED`.'
          ]
        },
        {
          symptom: 'When WAN/ISE recovers, endpoints stay trapped in `CRITICAL_DATA` forever—or all 300 endpoints disconnect simultaneously and spike switch CPU',
          causes: [
            '`event aaa-available` (`clear-session` for `IN_CRITICAL_AUTH`) or `automated-tester probe-on` was missing, so the switch never re-tested PSN recovery.',
            '`authentication critical recovery delay` was omitted, causing hundreds of ports to clear sessions simultaneously.'
          ],
          resolution: [
            'Verify `automated-tester probe-on` is configured per `radius server` so IOS-XE triggers `aaa-available` as soon as `deadtime` expires.',
            'Configure `authentication critical recovery delay 1500` to stagger `clear-session` across ports.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why should `service-template CRITICAL_DATA` attach a switch-local `access-group` ACL instead of simply dropping endpoints unfiltered into corporate VLAN 10 during an ISE outage?',
          a: 'Without a local `access-group` ACL inside `CRITICAL_DATA`, an attacker who unplugs a printer or patches into an open wall jack during a branch WAN/ISE outage automatically inherits full unfiltered corporate Data VLAN access. A local `ACL_CRITICAL_DATA` preserves basic DHCP/DNS/internet/branch work while blocking management, server, and OT subnets.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is `30 pause reauthentication` crucial inside the `AAA_DOWN` action block of an IBNS 2.0 `policy-map`?',
          a: 'Without `pause reauthentication`, the switch’s default reauthentication timer continues firing while ISE is unreachable, needlessly re-evaluating dead servers and tearing down or cycling active Critical Auth sessions. Pausing reauthentication freezes the Critical Auth session stably until `event aaa-available` explicitly clears and re-authenticates it.',
          difficulty: 'Senior'
        },
        {
          q: 'In an `event authentication-failure match-first` block, what happens if `class DOT1X_FAILED` is accidentally numbered `10` and `class AAA_DOWN` is numbered `20`?',
          a: 'Depending on the exact `match` attributes, if `DOT1X_FAILED` triggers first on a timeout/fail before `AAA_DOWN` evaluates, `match-first` stops immediately at priority 10 and sends the device into MAB/Auth-Fail quarantine instead of Critical Auth. `AAA_DOWN` must ALWAYS be the lowest-numbered (highest-priority) class under `event authentication-failure`.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `authentication critical recovery delay 1500` protect Cisco ISE PSNs when a branch WAN circuit flaps back up?',
          a: 'When `event aaa-available` triggers `clear-session` across 48–384 ports on a branch stack simultaneously, all endpoints immediately fire EAP-TLS/TEAP packets back to the recovering PSN at once. `authentication critical recovery delay 1500` inserts a 1.5-second interval between per-port session clears, smoothing RADIUS CPS spikes across the branch and ISE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse ISE Blackout -> Critical Auth Fallback -> Staggered AAA Recovery',
        objectives: [
          'Verify `radius-server dead-criteria` transitions a blocked PSN to `DEAD` and triggers `CRITICAL_DATA` + `CRITICAL_VOICE`.',
          'Confirm `event aaa-available` clears Critical Auth sessions cleanly once PSN connectivity returns.'
        ],
        steps: [
          'Configure `IBNS2_SURVIVAL_POLICY`, `CRITICAL_DATA` (with `ACL_CRITICAL_DATA`), `CRITICAL_VOICE`, and `authentication critical recovery delay 1500`.',
          'Authenticate a test workstation normally via ISE, then block UDP `1812/1813` toward the PSN to simulate WAN/ISE failure.',
          'Trigger a port bounce or new session on `Gi1/0/6`, verify `show aaa servers` shows `DEAD`, and verify `show access-session` activates `CRITICAL_DATA`.',
          'Restore UDP `1812/1813`, observe `automated-tester` mark the PSN `ALIVE`, and verify `event aaa-available` restores normal ISE `ACS ACL` authorization.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring RADIUS (Dead-Criteria & Automated-Tester)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring AAA Authorization and Authentication Cache',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_aaa_authorization_and_authentication_cache.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring VLAN RADIUS Attributes',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_vlan_radius_attributes.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 5. ibns2-voice-vlan-cdp-lldp-med-phones
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-voice-vlan-cdp-lldp-med-phones',
      title: 'Voice VLAN Admission: CDP vs LLDP-MED, Dual-Domain Auth & PC-Behind-Phone Isolation',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design deterministic dual-domain admission for Cisco and multi-vendor IP phones (Yealink/Poly/Avaya/Teams) using CDP + LLDP-MED network-policy discovery, ISE `device-traffic-class=voice`, QoS/PoE protections, and rogue CDP/LLDP Voice VLAN spoofing defenses.',
      tags: ['IOS-XE 17.15', 'Voice VLAN', 'CDP', 'LLDP-MED', 'multi-domain', 'ISE 3.4', 'device-traffic-class=voice'],
      overview:
        'Daisy-chaining a corporate workstation behind a desk IP phone puts two completely separate security zones onto one physical Gigabit switchport: an untagged PC in Data VLAN `10` and a tagged 802.1Q IP phone in Voice VLAN `120`. Getting this admission pipeline right requires coordinating three independent protocols simultaneously: **L2 Discovery** (Cisco phones read `CDP` Voice VLAN TLVs whereas Poly/Yealink/Teams phones require `LLDP-MED` Network Policy TLVs), **IBNS 2.0 Domain Binding** (ISE MUST return `Cisco-AVPair = "device-traffic-class=voice"` so the switch places the phone into the `VOICE` domain rather than rejecting the daisy-chained PC as a 2nd Data MAC!), and **Security Hardening** (preventing a rogue laptop from spoofing CDP/LLDP packets to jump straight into Voice VLAN `120` without authorization).',
      keyConcepts: [
        {
          term: 'CDP vs LLDP-MED Network-Policy Discovery',
          detail:
            'Enabling `switchport voice vlan 120` on Catalyst 9000 advertises the Voice VLAN via CDP by default (`cdp run`). Third-party SIP/Teams phones ignore CDP and require global `lldp run` plus `LLDP-MED` Network Policy TLVs (enabled automatically when `lldp run` + `switchport voice vlan` are active, or refined with `network-policy profile`).'
        },
        {
          term: 'Mandatory `device-traffic-class=voice` RADIUS Attribute',
          detail:
            'Under `multi-domain`, Catalyst switches do NOT infer Voice domain membership from VLAN ID alone! ISE MUST return `Cisco-AVPair = "device-traffic-class=voice"` (checked via the "Voice Domain Permission" box in ISE Authorization Profile). Without it, IOS-XE places the phone into the `DATA` domain and violates/blocks the attached laptop!'
        },
        {
          term: 'Authentication Order on Phone+PC Ports (EAP-TLS Phones vs MAB Phones)',
          detail:
            'Cisco 88xx/98xx phones carrying MIC/LSC certificates authenticate via 802.1X (`EAP-TLS`), while legacy/third-party phones authenticate via `MAB`. Running concurrent `do-all` (`dot1x` + `mab`) prevents 60-second boot stalls when non-802.1X phones skip EAPOL.'
        },
        {
          term: 'Pre-Auth CDP/LLDP Exception vs Rogue Voice VLAN Spoofing',
          detail:
            'Even in Closed Mode (`access-session closed`), IOS-XE permits `CDP` and `LLDP` control frames before authentication so phones discover Voice VLAN `120` and start tagging frames (`802.1Q`). However, the switch drops *data/SIP/RTP* traffic on VLAN `120` until ISE explicitly returns `device-traffic-class=voice`—defeating naive CDP/LLDP Voice VLAN hopping!'
        },
        {
          term: 'Dynamic Voice VLAN Override (`Tunnel-Private-Group-ID` vs `switchport voice vlan`)',
          detail:
            'Normally `device-traffic-class=voice` authorizes the phone onto the port’s configured `switchport voice vlan 120`. If ISE also pushes `Tunnel-Private-Group-ID` + `Tunnel-Medium-Type=6` + `Tunnel-Type=13`, IOS-XE dynamically overrides the Voice VLAN on newer IOS-XE builds, though keeping static `switchport voice vlan 120` per closet remains simpler and more reliable with LLDP-MED.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: On a `multi-domain` access port, the switch creates an internal 802.1P/Q trunk toward the IP phone (`switchport voice vlan 120` signals VLAN 120 tagged while Data stays untagged). Until ISE authorizes the phone MAC with `Cisco-AVPair = "device-traffic-class=voice"`, IOS-XE blocks all tagged IP traffic on VLAN 120—and if ISE authorizes the phone *without* `device-traffic-class=voice`, IOS-XE binds that MAC to the `DATA` domain slot, causing the attached laptop to trigger a `multi-domain` security violation as soon as it boots.',
        'Preconditions: Enable both `cdp run` and `lldp run` globally (verify third-party phone firmware supports LLDP-MED Voice Policy TLVs), configure `switchport voice vlan <id>` on user templates, and verify ISE Authorization Profiles for ALL IP phones include `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`).',
        'Platform Limits: Catalyst 9200/9300 UADP handles Voice + Data `dACL` and `DSCP` trust (`auto qos voip cisco-phone` or `trust device cisco-phone`) in hardware. Beware that `trust device cisco-phone` relies on CDP—third-party LLDP-MED phones require manual `service-policy` DSCP/CoS ingress policies or `lldp` med-trust equivalents rather than assuming CDP-only trust will preserve EF (`DSCP 46`).',
        'Operational Risk Warning: Applying an overly broad `dACL` or forgetting `permit udp any any eq bootps` / TFTP/HTTPS call-manager rules on the Voice `dACL` strands newly booting IP phones before they download CTL/ITL certificates or SIP configs. Also, never use `authentication violation shutdown` on phone ports, or a plugged-in rogue laptop behind the PC jack will cut off emergency `911/112` calling.',
        'Deterministic Rollback: If a third-party phone batch fails admission after enabling Closed Mode, verify `lldp run` and `show lldp neighbors detail` first; if the ISE Authorization Profile omitted `device-traffic-class=voice`, toggle "Voice Domain Permission" in ISE and send a session-level `CoA Reauth` (never Port Bounce during business hours!) or temporarily assign `TPL_PHASE1_MONITOR` to affected voice closets.'
      ],
      cliConfigs: [
        {
          title: 'Multi-Vendor Voice + Data IBNS 2.0 Template (CDP + LLDP-MED + QoS Safe)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Enable Both CDP & LLDP-MED Globally ===
cdp run
lldp run
!
! Optional explicit LLDP-MED Network Policy for Third-Party Phones
network-policy profile 10
 voice vlan 120 cos 5
 voice vlan 120 dscp 46
!
! === 2. Dual-Domain Voice + PC Port Template ===
template TPL_VOIP_DESK_PORT
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 120
 network-policy 10
 access-session host-mode multi-domain
 access-session port-control auto
 ! Protect phone call continuity when rogue PC MAC hits Data slot
 authentication violation restrict
 spanning-tree portfast
 mab
 dot1x pae authenticator
 service-policy type control subscriber IBNS2_CORP_POLICY
!
interface range GigabitEthernet1/0/1 - 48
 source-template TPL_VOIP_DESK_PORT`
        },
        {
          title: 'Correlating CDP/LLDP-MED Discovery with Voice Domain Session Binding',
          platform: 'Cisco IOS-XE 17.15',
          code: `show cdp neighbors GigabitEthernet1/0/5 detail
show lldp neighbors GigabitEthernet1/0/5 detail
show access-session interface GigabitEthernet1/0/5 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show lldp neighbors GigabitEthernet1/0/5 detail
! Local Intf: Gi1/0/5
! Chassis id: 10.120.10.44
! System Name: Poly-VVX450-1044
! System Capabilities: B,T (Bridge, Telephone)
! MED Information:
!   Device Class: Endpoint Class III (IP Phone)
!   Network Policy: Voice, VLAN: 120, Tagged, Layer-2 Priority: 5, DSCP: 46
!
! C9300-IDF1# show access-session interface GigabitEthernet1/0/5 details
! Interface:  GigabitEthernet1/0/5
! MAC Address:  6416.7f22.9001
! Status:     Authorized
! Domain:     VOICE
! Oper host mode: multi-domain
! Server Policies:
!   ACS ACL: xACSACLx-IP-VOICE_PHONES-66b023a1
!   Cisco-AVPair: device-traffic-class=voice`
        }
      ],
      expected:
        'Simulated evidence: `show lldp neighbors GigabitEthernet1/0/5 detail` confirms a third-party `Poly-VVX450` learned `Voice, VLAN: 120, Tagged, DSCP: 46` via LLDP-MED, while `show access-session interface GigabitEthernet1/0/5 details` proves ISE placed MAC `6416.7f22.9001` into `Domain: VOICE` via `device-traffic-class=voice`.',
      comparisonTable: {
        title: 'IP Phone Admission: Cisco Phone vs Third-Party SIP/Teams Phone',
        headers: ['Requirement', 'Cisco 88xx / 98xx Phone', 'Third-Party Phone (Poly/Yealink/Teams)', 'Failure Symptom if Missed'],
        rows: [
          ['Voice VLAN Discovery', 'CDP (`cdp run`) + LLDP-MED', 'LLDP-MED (`lldp run` + `network-policy`)', 'Phone boots into untagged Data VLAN `10` instead of Voice VLAN `120`'],
          ['ISE Voice Attribute', '`device-traffic-class=voice`', '`device-traffic-class=voice`', 'Phone steals the `DATA` domain slot; attached laptop triggers `SECURITY_VIOLATION`'],
          ['Auth Method', '802.1X (MIC/LSC EAP-TLS) or MAB', 'Usually MAB (or EAP-TLS if provisioned)', '60s boot delay if sequential IBNS 1.0 waits on EAPOL timeout'],
          ['QoS Markings', '`trust device cisco-phone` works via CDP', 'Explicit `network-policy` + MQC QoS policy needed', 'RTP voice packets stripped to `DSCP 0` best effort']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IP phone registers on VLAN 120, yet the laptop plugged into the phone’s PC port gets blocked with `%AUTHMGR-5-SECURITY_VIOLATION`',
          causes: [
            'ISE matched the phone successfully via MAB/802.1X, but the Authorization Profile lacked the `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`) attribute.',
            'Because `device-traffic-class=voice` was absent, IOS-XE placed the phone into `Domain: DATA`, exhausting the 1-MAC Data limit of `multi-domain`.'
          ],
          resolution: [
            'Check `show access-session interface <if> details` and confirm whether the phone shows `Domain: DATA` instead of `Domain: VOICE`.',
            'Enable `Voice Domain Permission` in the ISE IP-Phone Authorization Profile and trigger a CoA Reauth on affected phone sessions.'
          ]
        },
        {
          symptom: 'Third-party IP phones receive PoE power yet stay stuck on untagged Data VLAN 10 instead of tagged Voice VLAN 120',
          causes: [
            '`lldp run` is disabled globally on the switch, or `network-policy` was omitted on a switch/IOS-XE version requiring explicit MED policy association.',
            'Phone LLDP-MED option is disabled in provisioning templates.'
          ],
          resolution: [
            'Verify `show lldp` globally and run `show lldp neighbors <if> detail` to confirm MED capabilities and Network Policy transmission.',
            'Enable `lldp run` and bind `network-policy <id>` (`voice vlan 120`) inside the access port template.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a Catalyst 9300 in `multi-domain` mode reject a legitimate PC plugged behind an already-authorized IP phone even when the IP phone is using VLAN 120?',
          a: 'IOS-XE `multi-domain` assigns a session to the `VOICE` domain ONLY when ISE explicitly returns `Cisco-AVPair = "device-traffic-class=voice"` in the RADIUS `Access-Accept`. If the ISE Authorization Profile omits that attribute, IOS-XE defaults the phone into the `DATA` domain slot—leaving zero `DATA` slots available for the PC behind the phone.',
          difficulty: 'Senior'
        },
        {
          q: 'In Closed Mode (`access-session closed`), how can an IP phone discover Voice VLAN 120 via CDP or LLDP-MED before it has authenticated with ISE?',
          a: 'IOS-XE specifically exempts link-local control-plane L2 frames (`EAPOL`, `CDP`, `LLDP`, `STP`) from the Closed Mode data-plane block. The switch sends CDP and LLDP-MED Voice VLAN TLVs immediately upon link-up so the phone learns VLAN 120 and tags its MAB/802.1X packets onto VLAN 120, while all non-auth IP/RTP traffic remains blocked until ISE authorizes `device-traffic-class=voice`.',
          difficulty: 'Senior'
        },
        {
          q: 'Can an attacker plug a Linux laptop into a Closed Mode `multi-domain` port, send spoofed CDP/LLDP packets claiming to be a Cisco IP phone, and hijack Voice VLAN 120?',
          a: 'No. Sending spoofed CDP/LLDP packets only tricks `show cdp neighbors` or enables CDP QoS trust if configured; it does NOT authorize the MAC in the `VOICE` domain. Unless the attacker also satisfies ISE authentication (EAP-TLS certificate or profiled MAB identity matching `device-traffic-class=voice`), the switch drops all data-plane frames on VLAN 120.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an enterprise migrating from Cisco phones to Yealink/Poly/Teams desk phones audit `auto qos voip cisco-phone` alongside `lldp run`?',
          a: '`auto qos voip cisco-phone` uses `trust device cisco-phone`, which relies exclusively on **CDP** neighbor detection to keep DSCP `46` (`EF`) trusted! Non-Cisco phones advertise via **LLDP-MED** rather than CDP, so the switch resets incoming RTP voice markings to `DSCP 0` unless an explicit `network-policy` or `auto qos voip trust` / MQC ingress policy is deployed.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Provision Dual-Domain Voice + Data Admission with LLDP-MED & `device-traffic-class=voice`',
        objectives: [
          'Configure `lldp run`, `network-policy`, and `TPL_VOIP_DESK_PORT` (`multi-domain`).',
          'Prove the failure mode when `device-traffic-class=voice` is missing from ISE Authorization Profile, then remediate.'
        ],
        steps: [
          'Apply `TPL_VOIP_DESK_PORT` to `Gi1/0/5` and confirm `show lldp neighbors Gi1/0/5 detail` advertises Voice VLAN 120.',
          'Temporarily omit `device-traffic-class=voice` on the ISE Phone Authorization Profile; observe the phone enter `Domain: DATA` and block the attached laptop.',
          'Enable Voice Domain Permission (`device-traffic-class=voice`) in ISE, bounce or CoA-Reauth the phone session, and verify `Domain: VOICE` + `Domain: DATA` coexist cleanly.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring VLAN RADIUS Attributes',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_vlan_radius_attributes.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco ISE 3.3 Admin Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 6. ibns2-reauth-inactivity-session-timers
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-reauth-inactivity-session-timers',
      title: 'Reauthentication, Inactivity Timers, RADIUS Session-Timeout & CoA Timer Drift',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Tune IBNS 2.0 `Session-Timeout` (`Attr 27`), `Termination-Action` (`Attr 29`), `inactivity-timer probe`, EAPOL `tx-period`/`max-reauth-req`, and `mac-move` safeguards so 50,000+ endpoints sustain rapid fallback and zero synchronized PSN reauth storms.',
      tags: ['IOS-XE 17.15', 'IBNS 2.0', 'Session-Timeout', 'Inactivity Timer', 'Termination-Action', 'EAPOL Timers', 'Scale'],
      overview:
        'Default IOS-XE and RADIUS authentication timers work decently in a 10-port lab and collapse catastrophically at 50,000 enterprise endpoints. Leaving `dot1x timeout tx-period` at 30 seconds stalls non-802.1X printers for 60+ seconds; misaligning RADIUS Attribute `27 (Session-Timeout)` with `29 (Termination-Action = RADIUS-Request)` accidentally drops live sessions on expiry instead of silently refreshing them; omitting `inactivity-timer probe` either ages out quiet medical/OT devices prematurely or leaves ghost sessions wedged after a hub unplugs; and synchronizing short reauth timers across closets creates deterministic RADIUS TPS spikes against Cisco ISE PSNs.',
      keyConcepts: [
        {
          term: 'EAPOL `tx-period`, `supp-timeout` & `max-reauth-req` Tuning',
          detail:
            'Defaults (`tx-period 30`, `max-reauth-req 2`) wait `30 + 30 + 30 = 90s` before declaring no supplicant! Tuning `dot1x timeout tx-period 7` and `dot1x max-reauth-req 1` (plus `supp-timeout 10`) caps total EAPOL silence detection under `14–15s` while giving slow NICs ample time to reply.'
        },
        {
          term: 'RADIUS `Session-Timeout` (`Attr 27`) vs `Termination-Action` (`Attr 29`)',
          detail:
            '`Session-Timeout` sets how long an authorized session lives (`e.g. 28800–86400s` for corporate PCs, `1800–3600s` for Guest CWA). `Termination-Action = RADIUS-Request (1)` tells the switch to seamlessly reauthenticate (`reauthentication server`) on expiry; `Default (0)` tears down the session outright!'
        },
        {
          term: '`inactivity-timer <sec> probe` vs Ghost Sessions',
          detail:
            'When an endpoint sits behind a VoIP phone or dumb hub, link state never drops when the PC is unplugged! Configuring `inactivity-timer 3600 probe` sends an ARP/NS probe before expiring idle sessions—keeping quiet IoT endpoints alive while purging truly unplugged devices.'
        },
        {
          term: 'PSN Scale Math & Avoiding Synchronized Reauth Storms',
          detail:
            'With 40,000 endpoints on a `1-hour` (`3600s`) reauth timer, ISE must absorb `11.1+` extra full EAP-TLS handshakes/sec *continuously*, and synchronized power-on events trigger massive bursts. Modern ISE 3.4 + CoA designs use `8–24h` (`28800–86400s`) reauth paired with CoA for immediate revocation.'
        },
        {
          term: '`access-session mac-move deny` vs Rapid Port Relocation',
          detail:
            'By default (`mac-move`), IOS-XE clears an old session on `Gi1/0/2` when the MAC moves to `Gi1/0/9` (essential for users walking between desks). Setting `access-session mac-move deny` freezes the MAC on the first port—useful only on static fixed ports where MAC spoofing is suspected.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In IBNS 2.0 C3PL, reauthentication is driven either locally by a `service-template` (`reauthentication server` / `inactivity-timer`) or dynamically via RADIUS `Session-Timeout` (`Attr 27`) + `Termination-Action` (`Attr 29`) when `event session-started` triggers `authenticate` with server-driven reauth (`authentication timer reauthenticate server`). Notice how `Termination-Action = RADIUS-Request` allows hitless reauthentication (data forwarding continues uninterrupted during the EAP-TLS renewal), whereas `Termination-Action = Default` drops traffic first.',
        'Preconditions: Calculate peak RADIUS authentications per second (`total_endpoints / session_timeout + morning_logon_burst`), verify ISE PSN appliance TPS limits (`Cisco ISE Performance & Scalability Guide`), and ensure `device-tracking` / ARP probing is active before enabling `inactivity-timer <sec> probe`.',
        'Platform Limits: Catalyst 9200/9300 `inactivity-timer` with `probe` relies on ARP/IPv4 or IPv6 ND reachability probes (`ip device tracking` / `device-tracking`). Endpoints that drop ARP probes (strict host firewalls or sleep modes without WoL) or have no IP (pure L2 protocols like PROFINET) will STILL age out on `inactivity-timer` if `probe` fails—never enable `inactivity-timer` on silent L2-only industrial ports!',
        'Operational Risk Warning: Returning `Session-Timeout = 300` without `Termination-Action = RADIUS-Request` in an ISE Authorization Profile disconnects live VoIP calls and VPN/ERP sessions every 5 minutes! Conversely, setting `tx-period 1` + `max-reauth-req 1` drops slow BIOS/PXE or congested WAN EAP-TLS supplicants prematurely during RSA/TLS handshake stalls.',
        'Deterministic Rollback: If aggressive `Session-Timeout` or `inactivity-timer` triggers unexpected disconnects, raise the ISE Authorization Profile `Session-Timeout` to `43200` (`12h`) with `Termination-Action = RADIUS-Request`, remove `inactivity-timer` from the affected C3PL `policy-map` / `template`, and restore `dot1x timeout tx-period 10`.'
      ],
      cliConfigs: [
        {
          title: 'Production-Tuned IBNS 2.0 Reauth, Inactivity Probe & EAPOL Timer Profile',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. C3PL Policy Applying Server-Driven Reauth & Inactivity Probe ===
policy-map type control subscriber IBNS2_TIMERS_POLICY
 event session-started match-all
  10 class always do-until-failure
   10 authenticate using dot1x priority 10
   20 authenticate using mab priority 20
 event session-restarted match-all
  10 class always do-until-failure
   10 authenticate using dot1x priority 10
   20 authenticate using mab priority 20
 event inactivity-timeout match-all
  10 class always do-until-failure
   10 clear-session
!
! === 2. Interface Template with Tuned EAPOL & Inactivity Timers ===
template TPL_TUNED_TIMERS_PORT
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 120
 access-session host-mode multi-domain
 access-session port-control auto
 access-session closed
 ! Fast EAPOL timeout without starving slow supplicants (7s x 2 = ~14s)
 dot1x pae authenticator
 dot1x timeout tx-period 7
 dot1x timeout supp-timeout 10
 dot1x max-reauth-req 1
 ! Purge unplugged PCs behind phones after 1h silence only if ARP probe fails
 authentication timer inactivity 3600 probe
 authentication timer reauthenticate server
 mab
 service-policy type control subscriber IBNS2_TIMERS_POLICY`
        },
        {
          title: 'Inspecting Remaining Session-Timeout, Termination-Action & Idle Probe State',
          platform: 'Cisco IOS-XE 17.15',
          code: `show access-session interface GigabitEthernet1/0/8 details
show dot1x interface GigabitEthernet1/0/8 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF3# show access-session interface GigabitEthernet1/0/8 details
! Interface:  GigabitEthernet1/0/8
! MAC Address:  482a.e319.7704
! IPv4 Address: 10.10.20.119
! Status:     Authorized
! Domain:     DATA
! Oper host mode: multi-domain
! Session timeout: 28800s (server), Remaining: 26410s
! Timeout action:  Reauthenticate
! Idle timeout:    3600s (local), Remaining: 3580s (probe enabled)
!
! C9300-IDF3# show dot1x interface GigabitEthernet1/0/8 details
! Dot1x Info for GigabitEthernet1/0/8
! -----------------------------------
! PAE                       = AUTHENTICATOR
! QuietPeriod               = 60
! ServerTimeout             = 0
! SuppTimeout               = 10
! ReAuthMax                 = 1
! TxPeriod                  = 7`
        }
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/8 details` confirms server-pushed `Session timeout: 28800s` with `Timeout action: Reauthenticate` (`Termination-Action = RADIUS-Request`), paired with `Idle timeout: 3600s (probe enabled)` and tuned `TxPeriod = 7` / `ReAuthMax = 1`.',
      comparisonTable: {
        title: 'IBNS 2.0 Timer Architecture: Mechanisms, Scope & Scale Impact',
        headers: ['Timer / Attribute', 'Source of Truth', 'Action on Expiry', 'Scale / Outage Risk'],
        rows: [
          ['`Session-Timeout` (`Attr 27`)', 'ISE AuthZ Profile (or local fallback)', 'Controlled by `Termination-Action` (`Attr 29`)', 'Too short (`<1800s`) multiplies PSN EAP-TLS load; missing `Attr 29=1` drops traffic'],
          ['`inactivity-timer <sec> probe`', 'IOS-XE Port / Template', 'ARP/ND probe; if no reply, `clear-session`', 'Fixes ghost sessions behind phones/hubs; breaks silent L2 devices that ignore ARP'],
          ['`tx-period` & `max-reauth-req`', 'IOS-XE Port / Template', 'Retries `EAP-Request/Identity` before fail', 'Defaults (`30s`, `2`) cause `60–90s` delay if sequential; `7s`/`1` caps wait under `15s`'],
          ['`quiet-period`', 'IOS-XE Port / Template', 'Hold-down after failed auth before retry', 'Default `60s` stalls rapid retry after user fixes cert/cable; `10–30s` speeds UX']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Users experience brief network drops every 4 hours exactly (`14400s`) instead of seamless background reauthentication',
          causes: [
            'ISE Authorization Profile sets `Session-Timeout = 14400` (`Attr 27`) WITHOUT setting `Termination-Action = RADIUS-Request` (`Attr 29 = 1`), leaving IOS-XE on `Timeout action: Disconnect` (`Default = 0`).',
            'Alternatively, `authentication timer reauthenticate` is missing in the interface template.'
          ],
          resolution: [
            'Check `show access-session interface <if> details` and verify whether `Timeout action:` displays `Disconnect` instead of `Reauthenticate`.',
            'In ISE Policy -> Results -> Authorization Profile, enable `Reauthenticate` (`Termination-Action = RADIUS-Request`) alongside `Session-Timeout` and push CoA/reauth.'
          ]
        },
        {
          symptom: 'A medical telemetry monitor sitting behind an IP phone stays disconnected after 1 hour even though its Ethernet link never went down',
          causes: [
            'Port has `authentication timer inactivity 3600` WITHOUT `probe` (or the device blocks ICMP/ARP probes while in sleep/RX-only mode).',
            'Switch lacked `device-tracking`, causing `inactivity-timer` probing to fail to resolve the target IP.'
          ],
          resolution: [
            'Verify `show device-tracking database` contains the endpoint IP and confirm `probe` behavior.',
            'Add `probe` (`inactivity 3600 probe`) if ARP works, or exempt passive RX-only endpoints from `inactivity-timer` entirely.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What exact difference in `show access-session details` occurs when ISE sends `RADIUS Attribute 27 (Session-Timeout = 28800)` WITHOUT `Attribute 29 (Termination-Action = RADIUS-Request)`?',
          a: 'IOS-XE displays `Timeout action: Disconnect` instead of `Timeout action: Reauthenticate`. When the 28,800-second counter reaches zero, the switch forcefully tears down the active session (`clear-session`), drops data traffic, and forces the endpoint through a brand-new cold EAP/DHCP cycle rather than silently renewing the authorization in the background.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `authentication timer inactivity 3600 probe` outperform plain `authentication timer inactivity 3600` on desk ports with IP phones?',
          a: 'On a phone+PC port, unplugging the PC from the phone’s PC jack keeps the physical switchport link `UP`—so without an inactivity timer, the PC’s Data session lingers indefinitely. Plain `inactivity 3600` would disconnect a quiet idle workstation that transmits zero packets for an hour, whereas adding `probe` sends an ARP/ND check first so live quiet hosts stay authenticated while genuinely unplugged PCs clear cleanly.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should an enterprise with 60,000 wired endpoints and two ISE PSNs set `Session-Timeout` to `12–24 hours` (`43200–86400s`) instead of `1 hour` (`3600s`)?',
          a: 'A 1-hour reauth timer adds `~16.7` full EAP-TLS authentications/sec continuously (`60,000 / 3600`), consuming PSN TLS/AD/CRL capacity and risking synchronized reauth storms after power blips. Using `12–24h` reauth keeps baseline TPS negligible while relying on real-time **CoA** (via pxGrid/EDR/MDM/profiling triggers) to revoke compromised endpoints within seconds.',
          difficulty: 'Principal'
        },
        {
          q: 'How does reducing `dot1x timeout tx-period 30` + `max-reauth-req 2` down to `tx-period 7` + `max-reauth-req 1` affect both 802.1X laptops and non-802.1X printers?',
          a: 'Under `tx-period 7` and `max-reauth-req 1`, the switch transmits the initial `EAP-Request/Identity` at `t=0` and one retry at `t=7s`, declaring `agent-not-found` by `t=14s` instead of waiting 90 seconds—dramatically accelerating Guest/Auth-Fail transitions and preventing slow-booting OS supplicants from stalling forever while keeping enough window for normal Windows/macOS NICs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Tune EAPOL Timers, Server Session-Timeout & Inactivity Probes',
        objectives: [
          'Verify `Timeout action: Reauthenticate` vs `Disconnect` using `Session-Timeout` and `Termination-Action`.',
          'Measure EAPOL `agent-not-found` timing with `tx-period 7` / `max-reauth-req 1`.'
        ],
        steps: [
          'Configure `TPL_TUNED_TIMERS_PORT` on `Gi1/0/8` and inspect `show dot1x interface Gi1/0/8 details`.',
          'Push `Session-Timeout = 120` + `Termination-Action = RADIUS-Request` from ISE and verify traffic continues seamlessly across the 2-minute renewal boundary.',
          'Observe `inactivity 3600 probe` behavior by confirming ARP probe refreshes the idle timer for an active host and clears the session when the host disconnects behind an intermediate hub.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'RFC 2865: Remote Authentication Dial In User Service (RADIUS)',
          url: 'https://www.rfc-editor.org/info/rfc2865'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 7. ibns2-linksec-macsec-eap-fallback
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-linksec-macsec-eap-fallback',
      title: 'IBNS 2.0 LinkSec / MACsec Negotiation, EAP Fallback & Supplicant Timeouts',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Coordinate IBNS 2.0 `access-session` authentication with `linksec policy` (`must-secure` vs `should-secure`), diagnosing MKA-to-unencrypted fallback, Windows/NAM supplicant timeouts, and multi-domain phone+MACsec PC interactions.',
      tags: ['IOS-XE 17.15', 'IBNS 2.0', 'LinkSec', 'MACsec', 'MKA', 'EAP-TLS', 'Fallback'],
      overview:
        'Enabling host-facing 802.1AE encryption inside an IBNS 2.0 campus binds Layer 2 `802.1X` authentication directly to **LinkSec / MKA (MACsec Key Agreement)**: only after `EAP-TLS` or `TEAP` succeeds does ISE authorize `linksec-policy` and pass key material (`MSK`) for MKA negotiation. However, brownfield campuses contain mixed endpoints—some running AnyConnect Network Access Manager (NAM) or Windows native MKA supplicants, others running standard non-MKA 802.1X, and headless devices falling back to MAB. Choosing between `linksec policy must-secure` vs `should-secure` and handling `authentication-failure` or MKA timeout fallback inside C3PL determines whether an un-upgraded laptop seamlessly falls back to unencrypted `should-secure` access or gets locked out indefinitely.',
      keyConcepts: [
        {
          term: 'IBNS 2.0 `linksec policy` (`must-secure` vs `should-secure` vs `must-not-secure`)',
          detail:
            '`must-secure` drops ALL non-MACsec traffic and rejects endpoints that fail MKA after 802.1X succeeds! `should-secure` attempts MKA for ~10–15 seconds post-EAP-TLS and falls back to cleartext forwarding if the endpoint lacks an MKA supplicant. `must-not-secure` explicitly blocks MKA (required for legacy or non-MACsec devices).'
        },
        {
          term: 'ISE `LinkSec Policy` Authorization Override (`Cisco-AVPair`)',
          detail:
            'Even if a switchport configures `linksec policy should-secure`, Cisco ISE can dynamically return `Cisco-AVPair = "linksec-policy=must-secure"` (or `must-not-secure`) per Authorization Profile—enforcing `must-secure` strictly on Finance/Exec EAP-TLS laptops while allowing `must-not-secure` on VoIP phones and printers on the exact same closet!'
        },
        {
          term: 'MKA Timeout & Supplicant Interoperability Traps',
          detail:
            'Windows built-in Wired AutoConfig (`dot3svc`) does NOT natively initiate MKA on all NIC drivers unless third-party MKA (e.g., Cisco Secure Client NAM) or modern OS MKA drivers are active. Under `must-secure`, the port logs `Authc Success` for EAP-TLS yet stays `Unauthorized` (`MKA timeout`)—confusing engineers who only read ISE Live Logs!'
        },
        {
          term: 'VoIP Phone + MACsec PC Conflict (`multi-domain` Topology)',
          detail:
            'An IP phone sits inline as a 2-port L2 bridge between the Catalyst 9300 and the PC. Because standard IP phones do NOT proxy or terminate MKA hop-by-hop (and MACsec Ethernet frames change EtherType to `0x88E5`!), host-facing MACsec behind an IP phone breaks unless the phone runs MACsec pass-through or PCs plug directly into switchports.'
        },
        {
          term: 'PXE / Linux / MAB Fallback Interaction with `linksec`',
          detail:
            'Devices authenticating via MAB have NO EAP `MSK` master session key, so EAP-MKA cannot run on MAB sessions. Ensure `policy-map type control subscriber` transitions MAB-authenticated ports to `must-not-secure` (via ISE AuthZ or port `should-secure`), never `must-secure` globally!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In IBNS 2.0, `dot1x` authentication and `MKA` execute in two tightly coupled stages: Stage 1 completes `EAP-TLS`/`TEAP`, producing a `64-byte` Master Session Key (`MSK`) on both supplicant and ISE (`MS-MPPE-Recv-Key` / `EAP-Key-Name` sent to the switch via RADIUS `Access-Accept`). Stage 2 invokes the switch MKA agent using that derived `CAK`/`CKN`—subject to `access-session` `linksec policy`. Under `should-secure`, if MKA receives zero `MKPDU`s from the client after the MKA wait window, IOS-XE authorizes the port unencrypted; under `must-secure`, failure to bring up an MKA `Secured` session forces authorization failure.',
        'Preconditions: Confirm hardware port capability (`C9200` vs `C9300` vs `C9300X`—many `C9200L` / older 1G ports do NOT support host-facing MACsec on all ports, and Network Advantage licensing is mandatory!), verify endpoint NIC/supplicant MKA support (Cisco Secure Client NAM), and confirm there are NO inline VoIP phones or unmanaged hubs between the switchport and MACsec host.',
        'Platform Limits: Catalyst 9300 (`UADP 2.0`) supports `128-bit` GCM-AES host-facing MACsec (with `C9300X` `UADP 2.0sec` supporting `256-bit` GCM-AES-XPN across access ports); Catalyst 9200L has restricted or absent host-facing MACsec depending on SKU/IOS-XE release. Enabling `must-secure` on an unsupported SKU or port group throws hardware allocation errors in `FED`.',
        'Operational Risk Warning: Setting `linksec policy must-secure` in a global access `template` BEFORE verifying 100% endpoint MKA readiness AND isolating IP phones/printers immediately blackholes every endpoint on the floor—even though ISE Live Logs show green `Authentication Passed`!',
        'Deterministic Rollback: Transition affected ports from `must-secure` to `should-secure` (or `must-not-secure` in ISE Authorization Profile / `service-template`), issue `clear access-session interface <if>` or `CoA Reauth`, and confirm `show access-session` transitions from `Authz Failed` / `MKA wait` to `Authorized`.'
      ],
      cliConfigs: [
        {
          title: 'IBNS 2.0 Phased LinkSec (`should-secure` Port + ISE Dynamic Enforcement)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9300X)',
          code: `! === 1. MKA Policy for Host-Facing EAP-MKA (AES-128/256 Fallback Safe) ===
mka policy HOST_EAP_MKA_POL
 key-server priority 10
 macsec-cipher-suite gcm-aes-128
!
! === 2. Access Template Using 'should-secure' During NAM Rollout ===
template TPL_ACCESS_LINKSEC_PHASED
 switchport mode access
 switchport access vlan 10
 access-session host-mode multi-auth
 access-session closed
 access-session port-control auto
 ! 'should-secure' encrypts MKA-capable laptops & permits unencrypted non-MKA fallback
 linksec policy should-secure
 mka policy HOST_EAP_MKA_POL
 mab
 dot1x pae authenticator
 dot1x timeout tx-period 7
 dot1x max-reauth-req 1
 service-policy type control subscriber IBNS2_CORP_POLICY`
        },
        {
          title: 'Correlating LinkSec / MKA Timeout vs EAP-TLS Success on Switch',
          platform: 'Cisco IOS-XE 17.15',
          code: `show access-session interface GigabitEthernet1/0/15 details
show mka sessions interface GigabitEthernet1/0/15 detail
show macsec interface GigabitEthernet1/0/15
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300X-IDF1# show access-session interface GigabitEthernet1/0/15 details
! Interface:  GigabitEthernet1/0/15
! MAC Address:  98fa.9b21.1140
! User-Name:  host/fin-laptop04.corp.example
! Status:     Authorized
! Domain:     DATA
! Oper host mode: multi-auth
! Method status list:
!   Method           State
!   dot1x            Authc Success
!   Linksec Policy:  should-secure (Oper: Unsecured - MKA Peer Not Found)
!
! C9300X-IDF1# show macsec interface GigabitEthernet1/0/15
! MACsec is disabled on interface GigabitEthernet1/0/15 (MKA Fallback)`
        }
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/15 details` proves `dot1x Authc Success` completed cleanly while `Linksec Policy: should-secure (Oper: Unsecured - MKA Peer Not Found)` gracefully fell back to unencrypted access rather than blackholing an endpoint lacking an MKA supplicant.',
      comparisonTable: {
        title: 'IBNS 2.0 `linksec policy` Modes & Fallback Behavior',
        headers: ['LinkSec Policy', 'MKA Present on Host', 'No MKA Supplicant / Timeout', 'MAB Endpoint Behavior'],
        rows: [
          ['`must-secure`', 'Encrypted 802.1AE port `Authorized`', 'Port stays `Unauthorized` (total drop!)', 'Blocked unless ISE overrides with `must-not-secure`'],
          ['`should-secure`', 'Encrypted 802.1AE port `Authorized`', 'Falls back after ~10–15s to cleartext `Authorized`', 'Authorized cleartext cleanly after MAB'],
          ['`must-not-secure`', 'MKA skipped; cleartext `Authorized`', 'Cleartext `Authorized` immediately (zero MKA delay)', 'Authorized cleartext immediately']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ISE RADIUS Live Logs show green `Access-Accept` (EAP-TLS passed), yet the workstation has zero IP/DHCP connectivity on a `must-secure` port',
          causes: [
            'The workstation lacks an active MKA-capable supplicant (e.g., running native Windows `dot3svc` without MKA support instead of Cisco Secure Client NAM), causing Stage 2 MKA negotiation to timeout under `must-secure`.',
            'An inline IP phone sits between the switch and PC, dropping `0x88E5` MACsec or `01:80:C2:00:00:03` EAPOL/MKA frames.'
          ],
          resolution: [
            'Run `show access-session interface <if> details` and `show mka sessions` to see `Authc Success` paired with MKA `Wait` / `Failed`.',
            'Change policy to `should-secure` (or `must-not-secure` for phone-chained desks) or deploy Cisco Secure Client NAM on direct switch-attached workstations.'
          ]
        },
        {
          symptom: 'MKA works on direct ports yet adds a 12-second delay to every MAB printer boot on a `should-secure` port',
          causes: [
            'Port or ISE policy attempted LinkSec evaluation unnecessarily before clearing MKA capability.',
            'Sequential `tx-period` wait preceded MAB fallback.'
          ],
          resolution: [
            'Return `Cisco-AVPair = "linksec-policy=must-not-secure"` explicitly inside ISE Authorization Profiles for MAB/Printer/IoT policies.',
            'Ensure `IBNS2_CORP_POLICY` runs `dot1x` + `mab` concurrently (`do-all`) with `tx-period 7`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can ISE RADIUS Live Logs show `Access-Accept` for an EAP-TLS laptop while the user still gets zero network access on a `linksec policy must-secure` port?',
          a: 'ISE only validates Stage 1 (`802.1X EAP-TLS`) and returns `Access-Accept` plus the derived `EAP-Key-Name` / `MS-MPPE-Recv-Key` (`MSK`). Stage 2 (`MKA` key agreement over L2) happens directly between the Catalyst switch and the laptop supplicant afterwards—so if the laptop lacks MKA support, `must-secure` blocks traffic at the switchport even though ISE succeeded.',
          difficulty: 'Principal'
        },
        {
          q: 'How does returning `Cisco-AVPair = "linksec-policy=must-not-secure"` from Cisco ISE prevent MKA timeouts on brownfield ports?',
          a: 'The RADIUS attribute from ISE dynamically overrides the switchport’s configured `linksec policy` for that specific session. Returning `must-not-secure` for printers, cameras, and phone-chained ports skips MKA negotiation completely while allowing `must-secure` or `should-secure` to remain enforced on direct MKA-capable laptops.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does host-facing EAP-MKA almost always fail when an IP phone is daisy-chained between a Catalyst 9300 and a corporate laptop?',
          a: 'Standard desk IP phones operate as an internal 2-port switch that commonly drops link-local `01:80:C2:00:00:03` EAPOL/MKA frames destined for the PC—and even if passed, MACsec encrypts the L2 payload with EtherType `0x88E5` and expects point-to-point L2 adjacency unless the phone explicitly supports MACsec pass-through or dedicated switch-to-host termination.',
          difficulty: 'Principal'
        },
        {
          q: 'When rolling out host-facing MACsec, why should an architect deploy `linksec policy should-secure` on the switchport first before enforcing `must-secure` via ISE Authorization Profiles?',
          a: '`should-secure` allows MKA-capable endpoints (`Secure Client NAM`) to establish encrypted 802.1AE sessions immediately while un-upgraded endpoints seamlessly fall back to cleartext after MKA wait expiry. Once `show macsec summary` proves 100% adoption per department, ISE can selectively push `must-secure` per AD security group without risking a floor-wide blackout.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Observe `should-secure` MKA Fallback vs `must-secure` Blocking on IOS-XE',
        objectives: [
          'Verify Stage 1 `dot1x` success vs Stage 2 `MKA` fallback using `show access-session` and `show macsec`.',
          'Demonstrate ISE `linksec-policy` override behavior.'
        ],
        steps: [
          'Configure `TPL_ACCESS_LINKSEC_PHASED` (`linksec policy should-secure`) on `Gi1/0/15`.',
          'Connect a standard non-MKA EAP-TLS client; verify `show access-session` hits `Authc Success` and falls back to `Oper: Unsecured` within ~15 seconds.',
          'Temporarily apply `linksec policy must-secure` to `Gi1/0/15` and observe traffic remain blocked despite green ISE Live Logs, then restore `should-secure`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — eEdge Integration with MACsec',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/eEdge_integration_with_MACsec.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring MACsec Encryption',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/macsec_encryption.html'
        },
        {
          label: 'RFC 3748: Extensible Authentication Protocol (EAP)',
          url: 'https://www.rfc-editor.org/info/rfc3748'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 8. ibns2-voip-printers-cameras-silent-hosts
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-voip-printers-cameras-silent-hosts',
      title: 'Silent Hosts, Headless Printers, IP Cameras & Legacy IoT Onboarding Resilience',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Solve switch-side silent-host deadlocks on Catalyst 9000 IOS-XE—handling static-IP printers, Wake-on-LAN PCs, and passive sensors that transmit zero initial frames via `device-tracking` (`data-glean`), `mab` trigger mechanics, and hardened IoT MAB port boundaries.',
      tags: ['IOS-XE 17.15', 'Silent Hosts', 'MAB', 'IoT', 'Device-Tracking', 'Wake-on-LAN', 'Pre-Auth ACL'],
      overview:
        'Standard MAB (`MAC Authentication Bypass`) only triggers when the switch actually *receives an Ethernet frame* from the connected endpoint—meaning any "silent host" (a standby failover printer, a static-IP BMS controller waiting for SNMP/Modbus polling, a Wake-on-LAN workstation asleep on link-up, or an industrial badge reader listening passively) never starts MAB and remains invisible and unreachable forever in Closed Mode! Solving silent-host onboarding on Catalyst 9200/9300 requires understanding IOS-XE `device-tracking` (`data-glean` / ARP triggers), `ip helper-address` / Wake-on-LAN pre-auth rules, `authentication open` trade-offs for passive receivers, and hard MAC-spoofing containment on IoT ports.',
      keyConcepts: [
        {
          term: 'Why Classic MAB Misses Silent Hosts on Link-Up',
          detail:
            'Unlike 802.1X where the switch initiates `EAP-Request/Identity` on link-up, MAB is completely passive: it waits for at least one ingress frame (`ARP`, `DHCP`, `LLDP`, `GARP`) to learn the source MAC before sending `Access-Request` to ISE. A quiet static-IP printer that stays silent on boot stays dead indefinitely!'
        },
        {
          term: '`device-tracking` (`data-glean`, ARP/DHCP Snooping) & Silent-Host Detection',
          detail:
            'Catalyst 9000 `device-tracking policy` (`tracking enable`, `data-glean log-only` or `recovery dhcp/arp`) populates the IP-to-MAC binding table needed by `dACL`s (`ip device tracking` replacement). For pure silent hosts behind an unauthenticated Closed port, remember `data-glean` only sees ingress packets—unsolicited *outbound* server polls still drop until the host replies or sends GARP!'
        },
        {
          term: 'Wake-on-LAN (WoL) & Unidirectional Pre-Auth Traffic Traps',
          detail:
            'Magic packets (`UDP 7/9` directed broadcast or L2 `0x0842`) sent from SCCM/management servers toward sleeping PCs fail in Closed Mode because a sleeping NIC transmits zero EAPOL/MAB frames (`Unauthorized` port blocks switch egress too unless `authentication open` or specific port profiles apply!).'
        },
        {
          term: 'Hardening Headless Printer / Camera MAB Ports (`single-host` + `dACL` + `DAI`)',
          detail:
            'Because MAB relies solely on an easily spoofed MAC address, NEVER authorize a printer or IP camera with wide subnet access! Enforce `host-mode single-host`, `violation restrict`, a surgical `dACL` allowing strictly printer/NVR server IPs/ports (`TCP 9100`, `RTSP 554`), and `ip dhcp snooping` + `DAI`.'
        },
        {
          term: '`mab request format attribute 32 vlan` & CoA Profiling Sync',
          detail:
            'Ensure `mab` includes accurate VLAN/NAS attributes and `radius-server vsa send authentication` so ISE correlates the port’s CDP/LLDP/DHCP/SNMP context accurately; if a headless device initially gets a restricted profiling VLAN/dACL before DHCP completes, ISE sends `CoA Reauth` once profiled.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In Closed Mode (`access-session closed`), IOS-XE blocks BOTH ingress and egress data frames on an `Unauthorized` port (`EAPOL`, `CDP`, `LLDP`, `STP` excepted). Consequently, a server trying to poll a completely silent static-IP device on a Closed Mode port gets zero ARP reply—even if an engineer adds a static ARP entry—because egress unicast/ARP frames toward the silent host are dropped at the switchport before the host can ever emit a single MAB-triggering reply! Resolving genuinely zero-chatter silent hosts requires either configuring the endpoint to emit periodic GARP/DHCP/NTP/syslog, running `Low-Impact Mode` / `authentication open` with static ACLs on that isolated IoT VLAN, or using hardware MAC bypass where mandated by OT safety.',
        'Preconditions: Before moving IoT/printer/BMS closets to Closed Mode, capture 7 days of Monitor Mode traffic to flag zero-traffic static-IP endpoints (`0` frames after link-up), enable `device-tracking` globally/per-VLAN (`device-tracking policy DT_CORP_ACCESS`), and confirm `ip helper-address` / DHCP snooping trust on core uplinks.',
        'Platform Limits: Catalyst 9200/9300 `device-tracking` (`SISF` database) defaults to relatively low per-port MAC/IP tracking entries (`~4–16`); on ports hosting virtualized appliances or multi-MAC IP cameras with video-analytics coprocessors, tune `limit address-count` carefully so legitimate secondary IPs do not get dropped by `SISF` before `dACL` installation.',
        'Operational Risk Warning: Disabling `access-session closed` (`Monitor Mode`) permanently on wall-mounted public lobby camera or printer ports so silent devices can be polled leaves those jacks completely open to rogue laptop plug-in bypasses (`MAC` spoofing + sniffing). Prefer configuring periodic outbound keepalives (`NTP`/`SNMP trap`/`DHCP`) on the camera/printer so MAB triggers immediately at link-up inside Closed Mode.',
        'Deterministic Rollback: If a silent medical/industrial controller stops responding after a Closed Mode cutover, apply `TPL_IOT_LOW_IMPACT` (with a tight `ACL_IOT_PREAUTH` permitting only the controller’s management polling subnet) or temporarily swap the single port to `TPL_PHASE1_MONITOR` while scheduling a firmware/NTP/DHCP-enable change on the endpoint.'
      ],
      cliConfigs: [
        {
          title: 'Hardened IoT / Printer / Camera Template & Device-Tracking Policy',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. SISF Device-Tracking Policy for Accurate dACL IP Binding ===
device-tracking policy DT_ACCESS_IOT
 tracking enable
 limit address-count 4
 security-level glean
!
vlan configuration 40
 device-tracking attach-policy DT_ACCESS_IOT
!
! === 2. Hardened Single-Host MAB Template for Printers & IP Cameras ===
template TPL_IOT_CAMERA_PRINTER
 switchport mode access
 switchport access vlan 40
 access-session host-mode single-host
 access-session closed
 access-session port-control auto
 ! 'restrict' prevents err-disable on transient glitches while blocking rogue MACs
 authentication violation restrict
 spanning-tree portfast
 mab
 dot1x pae authenticator
 dot1x timeout tx-period 5
 dot1x max-reauth-req 1
 service-policy type control subscriber IBNS2_CORP_POLICY
!
! === 3. Apply Only to Verified Headless IoT Ports (Never Wide Subnet Access) ===
interface range GigabitEthernet1/0/25 - 32
 source-template TPL_IOT_CAMERA_PRINTER`
        },
        {
          title: 'Verifying Device-Tracking Bindings, MAB State & IoT dACL Enforcement',
          platform: 'Cisco IOS-XE 17.15',
          code: `show device-tracking database interface GigabitEthernet1/0/26
show access-session interface GigabitEthernet1/0/26 details
show ip access-lists interface GigabitEthernet1/0/26
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF4# show device-tracking database interface GigabitEthernet1/0/26
! Binding Table has 1 entries, 1 dynamic (limit 4)
!   Network Layer Address    Link Layer Address  Interface   Vlan  State      Time left
!   10.40.10.22              001b.c508.3310      Gi1/0/26    40    REACHABLE  241 s
!
! C9300-IDF4# show access-session interface GigabitEthernet1/0/26 details
! Interface:  GigabitEthernet1/0/26
! MAC Address:  001b.c508.3310
! IPv4 Address: 10.40.10.22
! Status:     Authorized
! Domain:     DATA
! Oper host mode: single-host
! Method status list:
!   Method           State
!   dot1x            Stopped
!   mab              Authc Success
! Server Policies:
!   ACS ACL: xACSACLx-IP-DACL_AXIS_CAMERAS-66c114b0`
        }
      ],
      expected:
        'Simulated evidence: `show device-tracking database interface GigabitEthernet1/0/26` confirms `10.40.10.22` (`001b.c508.3310`) is `REACHABLE`, enabling `show access-session` to bind `xACSACLx-IP-DACL_AXIS_CAMERAS-66c114b0` cleanly under `host-mode single-host` and `mab Authc Success`.',
      comparisonTable: {
        title: 'Silent Host & IoT Onboarding Strategies in IBNS 2.0',
        headers: ['Endpoint Class', 'Link-Up Traffic Profile', 'Recommended IBNS 2.0 Pattern', 'Spoofing / Security Mitigation'],
        rows: [
          ['IP Cameras / Printers (DHCP)', 'Emits DHCP Discover + ARP immediately on boot', 'Closed Mode + `single-host` + concurrent `dot1x`/`mab`', 'Surgical `dACL` (NVR/Print Server only) + `DAI`/DHCP Snooping + ISE Profiling'],
          ['Static-IP Silent Host (Zero Tx)', 'Transmits ZERO frames until polled externally', 'Enable NTP/GARP/Syslog on host, OR isolated Low-Impact ACL port', 'Never place in wide Corp VLAN; isolate on dedicated IoT VLAN + ACL'],
          ['Sleeping Wake-on-LAN Workstation', 'NIC asleep in S3/S5; ignores EAPOL & silent', 'Out-of-band/scheduled WoL via BIOS periodic wake or dedicated ACL', 'Keep `multi-domain` + `closed` on active desks; verify NIC `WoL` stays on low-power link'],
          ['802.1X-Capable Medical/Badge', 'Supports EAP-TLS w/ device cert', 'Closed Mode + `dot1x` (`EAP-TLS`) + `single-host`', 'Strongest posture: eliminates MAB spoofing entirely']
        ]
      },
      troubleshooting: [
        {
          symptom: 'A static-IP warehouse label printer sits connected (`link up/up`), yet `show access-session` shows zero session entry and print jobs time out',
          causes: [
            'The printer boots with a static IP and sends zero GARP, DHCP, or LLDP frames until spoken to, so MAB never sees a source MAC in Closed Mode.',
            'Port is `access-session closed`, dropping incoming print server ARPs before they ever reach the printer.'
          ],
          resolution: [
            'Verify with `show access-session interface <if>` (empty session) and `show mac address-table interface <if>` (empty MAC!).',
            'Enable DHCP reservation or periodic NTP/SNMP polling outbound *from* the printer so it emits a frame on boot, or migrate the dedicated jack to an isolated Low-Impact IoT template.'
          ]
        },
        {
          symptom: 'An IP camera completes MAB (`Status: Authorized`), yet `dACL` traffic fails intermittently because the switch shows `IPv4 Address: Unknown`',
          causes: [
            '`device-tracking` (`SISF`) is disabled or hit `limit address-count`, preventing IOS-XE from binding the camera’s IP address to the dynamic `dACL` ACEs.',
            'Camera sends traffic via a static IP without triggering ARP/DHCP snooping updates.'
          ],
          resolution: [
            'Run `show device-tracking database interface <if>` to verify `IPv4 Address` learned and `REACHABLE`.',
            'Attach `device-tracking policy DT_ACCESS_IOT` to the VLAN and confirm `data-glean` / `arp` tracking populates the binding.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a completely silent static-IP device connected to an `access-session closed` Catalyst 9300 port fail to authenticate even when the server actively pings or polls it?',
          a: 'In Closed Mode, the switch blocks BOTH ingress and egress data/ARP traffic on an `Unauthorized` port (`EAPOL`, `CDP`, `LLDP`, `STP` excepted). Because the server’s ARP request is dropped at switch egress before reaching the silent device, the device never transmits a reply frame—so MAB never observes a source MAC to initiate RADIUS authentication.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `show access-session` sometimes show `Status: Authorized` for a MAB device while `dACL` traffic still drops until `device-tracking` learns its IP?',
          a: 'An ISE `dACL` compiles per-user hardware ACL entries anchored to the endpoint’s IPv4/IPv6 source address (`permit tcp host 10.40.10.22 ...`). If `device-tracking` (`SISF`) is disabled or hasn’t observed an ARP/DHCP packet to populate `IPv4 Address`, IOS-XE cannot instantiate the host-specific `dACL` permit ACEs in UADP TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you harden a MAB-authorized IP camera port so an attacker cannot simply unplug the camera, spoof its MAC on a laptop, and access corporate servers?',
          a: 'Pair four layered controls: (1) `host-mode single-host` + `violation restrict`, (2) a restrictive `dACL` allowing *only* `RTSP/HTTPS` to the NVR IP (blocking corporate/AD/DNS lateral access), (3) `ISE Profiling` + `Anomaly Detection` triggering CoA Quarantine if OUI/DHCP/HTTP/TTL fingerprints change to Windows/macOS, and (4) `CDP/LLDP` + physical security alerts on link flap.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is converting static-IP printers to DHCP Reservations (`MAB + DHCP Option` fingerprinting) far more resilient in IBNS 2.0 than leaving static IPs configured locally?',
          a: 'DHCP immediately generates `DHCP Discover` frames on link-up (waking MAB in <500ms), feeds DHCP Option `12/55/60` attributes straight into Cisco ISE Profiling via `ip helper-address`, updates IOS-XE `device-tracking` and `DHCP Snooping` tables deterministically, and prevents silent-host deadlocks.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce & Remediate a Silent-Host Deadlock and Verify SISF `device-tracking`',
        objectives: [
          'Observe why a static-IP host with zero TX frames fails MAB in Closed Mode.',
          'Verify `device-tracking` binding population and surgical `dACL` enforcement under `single-host`.'
        ],
        steps: [
          'Attach `TPL_IOT_CAMERA_PRINTER` (`access-session closed` + `single-host`) to `Gi1/0/26` and connect a static-IP host configured to suppress startup ARP/DHCP.',
          'Confirm `show access-session interface Gi1/0/26` shows zero sessions even while pinging the host from the SVI.',
          'Trigger a single GARP/DHCP packet from the endpoint, verify MAB succeeds in <2s, and confirm `show device-tracking database interface Gi1/0/26` reaches `REACHABLE`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco ISE 3.4 Admin Guide — Asset Visibility & Endpoint Profiling',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 9. ibns2-switch-triage-debug-rad-eap
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-switch-triage-debug-rad-eap',
      title: 'Live Switch NAC Triage: show access-session, debug dot1x/mab/radius & Conditional Debugs',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute CPU-safe forensic NAC troubleshooting on busy Catalyst 9000 switches using conditional debug filters (`debug platform condition interface` / MAC), `show access-session event-log`, and EPM/dACL error decoding.',
      tags: ['IOS-XE 17.15', 'Troubleshooting', 'Conditional Debug', 'EPM', 'RADIUS', 'EAP', 'dACL Error'],
      overview:
        'During an enterprise NAC outage, running unfiltered `debug radius` or `debug dot1x all` on a loaded 8-member Catalyst 9300 stack or Catalyst 9500 core prints thousands of lines per second to console/VTY—driving CPU into the red and disconnecting SSH management sessions. Senior Principal engineers isolate failing endpoints safely using **IOS-XE Conditional Debugging** (`debug platform condition interface <if> both` or `debug condition mac <mac>` paired with `debug access-session`, `debug dot1x`, `debug mab`, `debug epm`, and `debug radius authentication`), then correlate switch-side `EPM` (Policy Manager) download/installation state against Cisco ISE RADIUS Live Logs to pinpoint whether failure occurred at L2 EAPOL, RADIUS transport, ISE policy, or switch TCAM/dACL parsing.',
      keyConcepts: [
        {
          term: 'Production-Safe Conditional Debugs (`debug platform condition` / `debug condition mac`)',
          detail:
            'Always scope verbose debugs BEFORE enabling them: `debug platform condition interface Gi1/0/20 both` (plus `debug platform condition start`) or `debug condition mac <aaaa.bbbb.cccc>` filters output strictly to the single troubled port/endpoint—keeping 380+ healthy ports completely unimpacted.'
        },
        {
          term: '4-Stage Switch-Side NAC Fault Isolation Chain',
          detail:
            'Isolate chronologically: (1) **L2/Method Trigger** (`dot1x`/`mab` packet received?), (2) **RADIUS Transport** (`Access-Request` sent + `Access-Challenge`/`Accept` received?), (3) **ISE Policy Result** (`dACL` / `SGT` / `VLAN` returned?), and (4) **Switch EPM Enforcement** (`%EPM` + `FED` programmed ACL/VLAN into UADP?).'
        },
        {
          term: 'Decoding EPM (Enterprise Policy Manager) Failures (`Authc Success` vs `Authz Failed`)',
          detail:
            'If ISE logs `Authentication Passed` yet `show access-session` reads `Status: Unauthorized` / `Authz Failed`, the switch rejected ISE’s returned attributes! Top causes: non-existent dynamic VLAN in `vlan.dat`, invalid `dACL` syntax (`permit ip any any` missing or wrong ACE keyword), or TCAM exhaustion.'
        },
        {
          term: '`show access-session event-log` & `show radius statistics`',
          detail:
            '`show access-session event-log mac <mac>` provides an always-on in-memory flight recorder of recent state transitions without turning on debugs at all; `show radius statistics` reveals `Retransmits`, `Malformed Responses`, and `Bad Authenticators` (shared-secret mismatch!).'
        },
        {
          term: 'Mandatory Debug Hygiene (`undebug all` + `no debug platform condition`)',
          detail:
            'Never log debugs directly to slow serial console (`no logging console` during SSH capture; use `logging buffered` + `terminal monitor`). Always terminate with `debug platform condition stop`, `clear platform condition all`, and `undebug all` before exiting.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In IOS-XE 17.x, authentication state spans four cooperating subsystems: `SMD` / `Session Manager` (`show access-session`), method state machines (`dot1x` / `mab`), `AAA/RADIUS` client, and `EPM` (Enterprise Policy Manager), which translates ISE `ACS ACL`, `VLAN`, and `SGT` attributes into `FED`/UADP hardware entries. A switch-side failure after `Access-Accept` almost always surfaces inside `EPM` (`debug epm all`) or `FED` (`show platform software fed switch active acl ...`), never inside `dot1x` itself.',
        'Preconditions: Before enabling any `debug` on a production Catalyst 9300/9500, verify CPU baseline (`show processes cpu platform sorted`), capture non-intrusive `show access-session interface <if> details`, `show access-session event-log`, and `show radius statistics` first, and verify `logging buffered 1000000` is configured.',
        'Platform Limits: Unfiltered `debug all` or `debug radius` on a 384-port stack during morning login bursts can saturate the Active switch CPU (`iosd`/`smd`), stalling STP/OSPF hellos or RADIUS keepalives. Always anchor conditional debugs to ONE interface or ONE MAC address and cap capture windows to <60 seconds.',
        'Operational Risk Warning: Never leave `terminal monitor` and verbose `debug` active across an unattended SSH session or run `debug` directly on a serial `9600 bps` console port (`logging console debugging` causes severe CPU blocking as `iosd` waits for serial UART transmission).',
        'Deterministic Rollback: Immediately execute `undebug all`, `debug platform condition stop`, and `clear platform condition all`, then verify `show debug` returns completely empty output so zero background debug hooks linger.'
      ],
      cliConfigs: [
        {
          title: 'CPU-Safe Conditional Debug Workflow & Always-On Event-Log Triage',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Zero-Risk Baseline Before Any Debug ===
show access-session interface GigabitEthernet1/0/20 details
show access-session event-log mac 0050.568a.2211
show radius statistics
!
! === 2. Scoped Conditional Debug (Single Port / Single MAC Only) ===
debug platform condition interface GigabitEthernet1/0/20 both
debug platform condition start
!
debug access-session event
debug dot1x events
debug mab events
debug epm events
debug radius authentication
!
! === 3. Mandatory Cleanup Immediately After Capture ===
! undebug all
! debug platform condition stop
! clear platform condition all
! show debug`
        },
        {
          title: 'Simulated Switch Forensic Trace Isolating a Malformed ISE dACL Failure',
          platform: 'Cisco IOS-XE 17.15',
          code: `show access-session interface GigabitEthernet1/0/20 details
show logging | include Gi1/0/20|EPM|RADIUS
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show access-session interface GigabitEthernet1/0/20 details
! Interface:  GigabitEthernet1/0/20
! MAC Address:  0050.568a.2211
! Status:     Unauthorized
! Domain:     DATA
! Oper host mode: multi-domain
! Method status list:
!   Method           State
!   dot1x            Authc Success
!   mab              Stopped
! Server Policies:
!   ACS ACL: xACSACLx-IP-BAD_DACL_SYNTAX-66d2011a (Download Failed)
!
! *Dec 18 14:12:03.412: %DOT1X-5-SUCCESS: Authentication successful for client (0050.568a.2211)
! *Dec 18 14:12:03.448: %EPM-3-POLICY_ERR: Failed to parse dACL xACSACLx-IP-BAD_DACL_SYNTAX-66d2011a: invalid token 'src-any'
! *Dec 18 14:12:03.451: %AUTHMGR-5-FAIL: Authorization failed on Gi1/0/20 (0050.568a.2211)`
        }
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/20 details` correlates `%DOT1X-5-SUCCESS` with `Status: Unauthorized` and `ACS ACL: ... (Download Failed)`, while `%EPM-3-POLICY_ERR` pinpoints the exact malformed dACL token (`invalid token src-any`) returned by ISE.',
      comparisonTable: {
        title: 'Switch-Side NAC Failure Signatures & Root-Cause Matrix',
        headers: ['Observed Switch Symptom', 'ISE Live Log Equivalent', 'Failing Subsystem', 'Immediate Action'],
        rows: [
          ['`dot1x Authc Success` + `Status: Unauthorized`', 'Green `Authentication Passed`', 'Switch `EPM` / `dACL` / missing VLAN', 'Check `%EPM` logs, `show vlan brief`, dACL syntax, and TCAM free space'],
          ['`Bad Authenticators` rising in `show radius statistics`', 'RADIUS `Invalid Shared Secret` drop', 'RADIUS shared secret mismatch', 'Align `key` under `radius server` with ISE NAD device config'],
          ['`Access-Challenge` sent, zero client reply', 'Timeout / Incomplete EAP session', 'Supplicant / cert trust / MTU / TLS', 'Check endpoint cert chain, `Framed-MTU`, or EAP-TLS server cert EKU'],
          ['Zero method transitions in `event-log`', 'Zero entries in ISE Live Logs', 'L2 physical / `EAPOL` blocked / silent host', 'Verify `dot1x pae authenticator`, port up/up, and endpoint packet TX']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ISE Live Logs show 100% green `Authentication Passed` with `Permit_Corp_Profile`, yet users get zero connectivity (`Status: Unauthorized`) on Catalyst 9300',
          causes: [
            'ISE Authorization Profile pushed a VLAN ID (`Tunnel-Private-Group-ID`) that does not exist in local `vlan.dat` on that switch stack.',
            'ISE `dACL` contained invalid IOS-XE ACL syntax (e.g., `src any` instead of `permit ip any ...`) or exceeded switch TCAM.'
          ],
          resolution: [
            'Run `show access-session interface <if> details` and inspect `Server Policies` + `show logging | include EPM|AUTHMGR`.',
            'Ensure every dynamic VLAN exists in `vlan.dat` across all switches and validate `dACL` syntax cleanly using ISE’s "Check Syntax" button before pushing.'
          ]
        },
        {
          symptom: 'RADIUS requests increment in `show radius statistics` alongside rising `Bad Authenticators` and `Invalid Packets`',
          causes: [
            'Mismatched RADIUS shared secret between IOS-XE `radius server` and the ISE Network Device entry (or wrong NAD IP matched an adjacent wildcard/subnet NAD entry in ISE!).',
            'Packet corruption or load balancer rewriting source IPs without matching shared secrets.'
          ],
          resolution: [
            'Check `show aaa servers` and verify ISE Live Logs / `ise-psc.log` for shared-secret validation errors.',
            'Align the exact `key` on both switch and ISE NAD definition, paying close attention to overlapping ISE NAD IP masks.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can ISE RADIUS Live Logs show green `Authentication Passed` while `show access-session` on the Catalyst 9300 simultaneously shows `Status: Unauthorized`?',
          a: 'ISE logs reflect only what ISE evaluated and returned (`Access-Accept`). After receiving `Access-Accept`, the Catalyst switch’s Enterprise Policy Manager (`EPM`) must still download any `dACL` (via `ACCESS-REQUEST` for `ACS:CiscoSecure-Defined-ACL`), verify that any dynamic VLAN exists locally in `vlan.dat`, and program UADP TCAM—any syntax error, missing VLAN, or TCAM full condition causes switch-side `Authorization Failed`.',
          difficulty: 'Principal'
        },
        {
          q: 'What does a rising `Bad Authenticators` counter in `show radius statistics` prove immediately during a NAC outage?',
          a: 'The switch IS reaching ISE over UDP/1812 and receiving RADIUS responses, AND the cryptographic `Response Authenticator` hash check failed—proving a **RADIUS shared-secret mismatch** (or a switch hitting the wrong overlapping subnet NAD entry in ISE) rather than a firewall drop or PKI failure.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must you ALWAYS configure `debug platform condition interface <if> both` (or `debug condition mac`) before running `debug dot1x`/`debug radius` on a production Catalyst 9300 stack?',
          a: 'Unfiltered `debug` on a 384-port stack fires thousands of log messages per second across all ports into `iosd`, risking control-plane CPU starvation, SSH session lockouts, and STP/OSPF hello drops. Scoping via `debug platform condition` filters debug emission exclusively to the single test interface or MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'When troubleshooting a stuck `EAP-TLS` handshake where the switch receives `Access-Challenge` from ISE yet never advances to `Access-Accept`, how do you isolate Switch vs Supplicant vs Network MTU?',
          a: 'Compare `show radius statistics` + conditional `debug radius authentication` against Windows Event Viewer / endpoint supplicant logs. If ISE sends a large `Access-Challenge` carrying its server certificate chain and the switch/client never exchanges the next fragment, an intermediate path MTU/GRE limit without `Framed-MTU 1300` (or client distrust of the ISE EAP Root CA) stopped the TLS handshake.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Run Scoped Conditional Debugs & Isolate an EPM Authorization Failure',
        objectives: [
          'Capture `dot1x`/`epm`/`radius` traces safely on a single port using `debug platform condition`.',
          'Reproduce and diagnose a missing-VLAN or malformed-dACL `Authz Failed` fault, then clean up all debugs cleanly.'
        ],
        steps: [
          'Enable `debug platform condition interface Gi1/0/20 both` and `debug access-session event` / `debug epm events` / `debug radius authentication`.',
          'Temporarily point an ISE Authorization Profile to a non-existent VLAN (e.g., VLAN 888) and authenticate a test host on `Gi1/0/20`.',
          'Inspect `show access-session interface Gi1/0/20 details` and buffered syslog (`%AUTHMGR-5-FAIL`) confirming `dot1x Authc Success` yet `Status: Unauthorized`.',
          'Create VLAN 888 (or restore valid VLAN), run `undebug all` + `debug platform condition stop` + `clear platform condition all`, and verify `show debug` is empty.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring RADIUS',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 10. ibns2-vrf-mgmt-source-interface-radius
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-vrf-mgmt-source-interface-radius',
      title: 'VRF-Aware RADIUS, Mgmt-vrf vs Global Routing, Source-Interface & CoA Reachability',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate asymmetric VRF routing and RADIUS/CoA source-interface mismatches on Catalyst 9000 switches—binding `aaa group server radius`, `ip radius source-interface`, `Mgmt-vrf` (`Gi0/0`) vs in-band `Loopback0`, and `dynamic-author` UDP/3799 listeners cleanly.',
      tags: ['IOS-XE 17.15', 'Mgmt-vrf', 'VRF-Aware RADIUS', 'CoA', 'Source-Interface', 'NAS-IP-Address'],
      overview:
        'One of the highest-frequency production outages during Catalyst 9200/9300/9500 commissioning happens when an engineer leaves `ip radius source-interface` unset or mixes `Mgmt-vrf` (`GigabitEthernet0/0` out-of-band) with global routing table `Loopback0`/`SVI` interfaces. By default, IOS-XE stamps `NAS-IP-Address` (`Attr 4`) with whichever egress interface routes toward the PSN—so an ECMP/OSPF path shift changes the switch’s RADIUS source IP mid-day, causing ISE to drop requests as an unknown NAD! Worse, sending RADIUS over in-band `Loopback0` while ISE attempts CoA (`UDP/3799`) toward `Mgmt-vrf` (`Gi0/0`) fails silently unless `aaa group server radius`, `ip vrf forwarding`, and `aaa server radius dynamic-author` are strictly VRF-aligned.',
      keyConcepts: [
        {
          term: 'Deterministic `ip radius source-interface` & `NAS-IP-Address` Stability',
          detail:
            'Always pin `ip radius source-interface <Loopback0 | Gi0/0>` inside the `aaa group server radius <GRP>` (or globally if single-VRF). Without it, ECMP failover across two core uplinks alters the egress interface IP and `NAS-IP-Address`, breaking ISE NAD lookup and RADIUS shared secrets!'
        },
        {
          term: 'VRF-Aware AAA (`ip vrf forwarding Mgmt-vrf` inside `aaa group server radius`)',
          detail:
            'IOS-XE binds RADIUS packets to a specific VRF inside `aaa group server radius ISE_GROUP` via `ip vrf forwarding Mgmt-vrf` + `ip radius source-interface GigabitEthernet0/0` (or `vrf forwarding <VRF_NAME>` in newer syntax), overriding global routing table lookups.'
        },
        {
          term: 'CoA (`UDP/3799`) VRF Symmetry & `aaa server radius dynamic-author`',
          detail:
            'CoA is *ISE-initiated* (`ISE PSN -> Switch UDP/3799`) toward the switch’s `NAS-IP-Address` (`source-interface`). If RADIUS originates from `Loopback0` (`global`) yet `dynamic-author` lacks VRF matching or expects `Gi0/0` (`Mgmt-vrf`), CoA silently fails (`CoA Timeout` in ISE)!'
        },
        {
          term: 'Out-of-Band `Mgmt-vrf` (`Gi0/0`) vs In-Band `Loopback0` Trade-Offs',
          detail:
            '`Mgmt-vrf` (`Gi0/0`) on Catalyst 9300/9500 is a 1G RJ45 OOB CPU port NOT designed for heavy transit or unthrottled dot1x traffic—and if a closet loses its separate OOB cable while data uplinks stay up, authentication breaks! Most enterprise campuses authenticate over resilient dual-homed **in-band `Loopback0`** (`global` or `MGMT` VRF) rather than `Gi0/0` OOB.'
        },
        {
          term: 'StackActive Switchover & `Gi0/0` OOB Caveat',
          detail:
            'In a StackWise stack, ONLY the Active switch’s `Gi0/0` (`Mgmt-vrf`) interface is active on the network at any moment (or requires shared OOB wiring across every member); an in-band `Loopback0` routed via redundant 25G StackWise uplinks survives any single member or uplink failure seamlessly.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace both packet directions! Outbound (`Switch -> ISE`): `aaa group server radius` selects VRF + `ip radius source-interface`, populating IP source AND RADIUS `NAS-IP-Address` (`Attribute 4`). Inbound (`ISE -> Switch CoA UDP/3799`): ISE reads `NAS-IP-Address` from the original `Access-Request` / `Accounting-Start` packet and sends `CoA-Request` back to that exact IP—where IOS-XE `aaa server radius dynamic-author` accepts the packet ONLY if the `client <PSN-IP> [vrf <VRF>] server-key ...` entry matches BOTH the PSN’s actual egress IP AND the VRF where the packet arrived.',
        'Preconditions: Decide explicitly per site whether RADIUS/TACACS+ rides an in-band routed `Loopback0` (recommended for StackWise resiliency) or `Mgmt-vrf` (`Gi0/0` connected across resilient OOB infrastructure), verify static/IGP routing inside that exact VRF (`show ip route vrf <VRF>`), and register the exact pinned source IP as the ISE Network Device IP.',
        'Platform Limits: Catalyst 9200/9300 `GigabitEthernet0/0` (`Mgmt-vrf`) sits directly off the switch management CPU (`1G` max, zero hardware QoS buffering like data ports) and drops traffic during switchover if the new Active member’s `Gi0/0` is unplugged. Additionally, IOS-XE `aaa server radius dynamic-author` requires enumerating every individual PSN IP (or `vrf` keyword per client) even when `radius server` points to a VIP.',
        'Operational Risk Warning: Changing `ip radius source-interface` or moving RADIUS from `global` into `Mgmt-vrf` on a live Closed Mode switch *before* updating the ISE Network Device list and routing immediately drops 100% of new authentications and triggers Critical Auth across the closet.',
        'Deterministic Rollback: Test VRF-pinned RADIUS connectivity first using non-disruptive `test aaa group ISE_GROUP <test-user> <pass> new-code` from CLI! Keep the prior `aaa group` / `source-interface` config backed up in `flash:pre-vrf-aaa.cfg` and revert via `configure replace` if `test aaa` fails.'
      ],
      cliConfigs: [
        {
          title: 'VRF-Aware RADIUS Group, Source-Interface Pinning & VRF CoA Client Config',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === Option A (Recommended): In-Band Resilient Loopback0 in VRF CORP_MGMT ===
interface Loopback0
 vrf forwarding CORP_MGMT
 ip address 10.255.1.25 255.255.255.255
!
radius server ISE-PSN-01
 address ipv4 10.255.10.11 auth-port 1812 acct-port 1813
 automate-tester username ise-probe idle-time 5
 key 0 <SHARED_SECRET>
!
radius server ISE-PSN-02
 address ipv4 10.255.10.12 auth-port 1812 acct-port 1813
 automate-tester username ise-probe idle-time 5
 key 0 <SHARED_SECRET>
!
aaa group server radius ISE_RADIUS_GRP
 server name ISE-PSN-01
 server name ISE-PSN-02
 ip vrf forwarding CORP_MGMT
 ip radius source-interface Loopback0
!
! === CoA Listener Must Match Both VRF & Individual PSN IPs ===
aaa server radius dynamic-author
 client 10.255.10.11 vrf CORP_MGMT server-key 0 <SHARED_SECRET>
 client 10.255.10.12 vrf CORP_MGMT server-key 0 <SHARED_SECRET>
!
radius-server vsa send authentication
radius-server vsa send accounting`
        },
        {
          title: 'Verifying VRF Routing, Source-Interface & CoA Reachability (`test aaa`)',
          platform: 'Cisco IOS-XE 17.15',
          code: `show aaa servers
show ip route vrf CORP_MGMT 10.255.10.11
show run | section dynamic-author
test aaa group ISE_RADIUS_GRP lab-probe-user <PASSWORD> new-code
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show aaa servers
! RADIUS: id 1, priority 1, host 10.255.10.11, auth-port 1812, acct-port 1813
!   State: current UP, duration 18420s
!   Source interface: Loopback0 (10.255.1.25), VRF: CORP_MGMT
!
! C9300-IDF1# show ip route vrf CORP_MGMT 10.255.10.11
! Routing Table: CORP_MGMT
! Routing entry for 10.255.10.0/24
!   Known via "ospf 1", distance 110, metric 3, type intra area
!   * 10.254.1.1, from 10.255.0.1, via TwentyFiveGigE1/0/1`
        }
      ],
      expected:
        'Simulated evidence: `show aaa servers` verifies `ISE-PSN-01 (10.255.10.11)` is `UP` sourced from `Loopback0 (10.255.1.25)` inside `VRF: CORP_MGMT`, matching both `ip route vrf CORP_MGMT` and the `vrf CORP_MGMT` entries under `aaa server radius dynamic-author`.',
      comparisonTable: {
        title: 'RADIUS & CoA Transport Placement: In-Band Loopback0 vs `Mgmt-vrf` (`Gi0/0`)',
        headers: ['Design Choice', 'Resiliency & Failover', 'CoA & VRF Requirement', 'Operational Caveat'],
        rows: [
          ['In-Band `Loopback0` (Global or Mgmt VRF)', 'Survives single uplink & StackWise Active switchover via ECMP/MEC', 'Pin `ip radius source-interface Loopback0` + matching VRF in `dynamic-author`', 'Requires routed uplink up; best practice for campus Catalyst 9000'],
          ['Out-of-Band `Mgmt-vrf` (`Gi0/0`)', 'Depends on separate OOB switch; fails if only Switch 1 `Gi0/0` wired', 'Requires `ip vrf forwarding Mgmt-vrf` in `aaa group` + `dynamic-author vrf Mgmt-vrf`', 'Single 1G CPU interface; easily creates asymmetrical CoA if OOB lacks route to PSN'],
          ['Unpinned Egress Interface (Default)', 'Breaks on ECMP/reroute whenever physical egress IP changes', 'ISE rejects unknown `NAS-IP-Address` (`Attr 4`)', 'Strictly avoid in production']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Initial 802.1X/MAB succeeds cleanly, yet every ISE CoA (`Port Bounce` / `Reauth` after CWA guest login or posture) times out (`CoA Failed` in ISE)',
          causes: [
            '`aaa server radius dynamic-author` is missing `vrf <VRF_NAME>` on `client <PSN-IP>`, causing the switch to ignore UDP/3799 packets arriving inside the management VRF.',
            'RADIUS `Access-Request` exited from `Loopback0` (`10.255.1.25`), while `dynamic-author` only matched `global` or a firewall blocks `UDP/3799` from PSN to `Loopback0`.'
          ],
          resolution: [
            'Check `show run | section dynamic-author` and confirm each PSN IP explicitly includes `vrf <VRF_NAME>` matching `aaa group server radius`.',
            'Verify firewall/ACL rules permit bidirectional `UDP/3799` between every PSN node and the switch `ip radius source-interface` IP.'
          ]
        },
        {
          symptom: 'ISE Live Logs stop receiving requests from a Catalyst 9300 stack immediately after a core uplink fails over or a StackWise Active switch fails over',
          causes: [
            '`ip radius source-interface` was never configured, so uplink failover shifted the egress IP to a transit `/31` unknown to ISE.',
            'RADIUS was bound to `Mgmt-vrf` (`Gi0/0`), and Switch 2 (new Active) had an unplugged `Gi0/0` OOB cable.'
          ],
          resolution: [
            'Pin `ip radius source-interface Loopback0` inside `aaa group server radius` and register `Loopback0` as the sole ISE NAD IP.',
            'Migrate RADIUS/CoA off `Gi0/0` `Mgmt-vrf` onto redundant in-band `Loopback0` (or wire `Gi0/0` on every stack member if OOB is mandated).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does omitting `ip radius source-interface Loopback0` cause random 802.1X outages on dual-uplink Catalyst 9300 switches even when both uplinks reach ISE?',
          a: 'Without an explicit `source-interface`, IOS-XE uses the IP address of whichever physical L3 uplink/SVI routes the packet toward ISE (`NAS-IP-Address`). When OSPF/ECMP shifts traffic from Uplink A to Uplink B, the source IP changes—causing Cisco ISE to drop packets as an unrecognized Network Access Device or reject the shared secret.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `aaa server radius dynamic-author` fail silently when RADIUS operates inside a non-default VRF (`CORP_MGMT` or `Mgmt-vrf`)?',
          a: 'Adding `ip vrf forwarding <VRF>` inside `aaa group server radius` ONLY places outbound RADIUS authentication/accounting (`UDP 1812/1813`) into that VRF. Inbound CoA (`UDP 3799`) listeners under `aaa server radius dynamic-author` default to the `global` routing table unless each `client <psn-ip> vrf <VRF>` statement explicitly declares the VRF.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do most campus architects run RADIUS/TACACS+ over an in-band `Loopback0` (inside a dedicated management VRF) instead of the dedicated `Gi0/0` `Mgmt-vrf` OOB port on Catalyst 9300 stacks?',
          a: 'On a StackWise stack, only the currently Active member’s `Gi0/0` interface participates in `Mgmt-vrf`—so an Active-to-Standby failover breaks OOB unless every stack member is separately cabled to an OOB switch. An in-band `Loopback0` rides dual-homed 25G data uplinks with seamless L3 ECMP and StackWise resiliency.',
          difficulty: 'Principal'
        },
        {
          q: 'How can you safely test VRF-aware RADIUS reachability and shared-secret alignment on a live switch before shifting production ports onto the new `aaa group`?',
          a: 'Execute `test aaa group <GROUP_NAME> <test-username> <password> new-code` directly from privileged EXEC. IOS-XE sends a synthetic `Access-Request` sourced from the exact VRF and `ip radius source-interface` bound to that `aaa group`, letting you confirm ISE Live Log visibility and secret alignment with zero user impact.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Pin VRF-Aware RADIUS Source-Interface & Validate VRF CoA Alignment',
        objectives: [
          'Bind `aaa group server radius` to `Loopback0` inside `VRF CORP_MGMT` and validate via `test aaa`.',
          'Reproduce and fix a `dynamic-author` VRF mismatch blocking CoA.'
        ],
        steps: [
          'Configure `Loopback0` inside `vrf CORP_MGMT`, attach `ip vrf forwarding CORP_MGMT` + `ip radius source-interface Loopback0` to `ISE_RADIUS_GRP`, and register `Loopback0` in ISE.',
          'Run `test aaa group ISE_RADIUS_GRP` and verify `show aaa servers` shows `UP` and `Source interface: Loopback0`.',
          'Trigger an ISE CoA Reauth without `vrf CORP_MGMT` under `dynamic-author`, observe the CoA timeout, then add `vrf CORP_MGMT` to `client` and confirm immediate CoA-ACK.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring RADIUS',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Change of Authorization Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/change_of_authorization_support.html'
        },
        {
          label: 'RFC 5176: Dynamic Authorization Extensions to RADIUS (CoA)',
          url: 'https://www.rfc-editor.org/info/rfc5176'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 11. ibns2-meraki-cloud-or-branch-wan-nac
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    ibnsSub,
    {
      id: 'ibns2-meraki-cloud-or-branch-wan-nac',
      title: 'Branch & Remote WAN NAC: Local-Breakout Survivability, RadSec Over WAN & Edge Caching',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect reliable 802.1X/MAB across remote WAN/SD-WAN branches and Meraki MS switches—deploying RadSec (`TCP/2083`, RFC 6614) to eliminate UDP EAP-TLS fragmentation, tuning `Framed-MTU` over WAN tunnels, and contrasting Catalyst IOS-XE C3PL against Meraki cloud NAC limits.',
      tags: ['IOS-XE 17.15', 'RadSec', 'RFC 6614', 'Branch NAC', 'Meraki MS', 'Framed-MTU', 'SD-WAN'],
      overview:
        'Deploying 802.1X over a 50-to-500-branch WAN introduces three failure modes rare in HQ LANs: (1) **UDP RADIUS fragmentation** when large EAP-TLS/TEAP certificate chains (`~1,800–3,200B`) hit IPsec/SD-WAN path MTUs (`~1,360–1,400B`), causing silent fragment drops; (2) **untrusted WAN/Internet transport** where classic UDP/1812 RADIUS leaks user attributes and relies on weak MD5 shared secrets; and (3) **WAN brownouts or Meraki cloud switch policy limits** where remote switches lack local ISE PSNs and Meraki MS switches lack full IOS-XE C3PL customizability. **RadSec (RADIUS over TLS TCP/2083, RFC 6614)** paired with `Framed-MTU` clamping, Critical Auth survivability, and local branch PSN sizing solves these WAN NAC traps.',
      keyConcepts: [
        {
          term: 'RadSec (RADIUS over TLS `TCP/2083`, RFC 6614) Over WAN/Internet',
          detail:
            'Replaces cleartext UDP/1812–1813 + MD5 secrets with a persistent mutual-TLS (`mTLS`) TCP/2083 tunnel between the Catalyst switch and Cisco ISE PSN. TCP handles segmentation/retransmission cleanly across constrained WAN links (zero IP UDP fragmentation!) and encrypts the entire RADIUS payload end-to-end—including CoA over the same TLS session in RFC 6614 implementations!'
        },
        {
          term: 'EAP-TLS Fragmentation & `Framed-MTU 1300` Over SD-WAN/IPsec',
          detail:
            'Classic UDP RADIUS cannot rely on TCP MSS clamping! If an ISE PSN sends a 1,500B UDP `Access-Challenge` carrying a 3-tier CA chain across a `1,380B` SD-WAN IPsec tunnel, intermediate firewalls frequently drop IP fragments—hanging EAP-TLS permanently. Setting `Framed-MTU 1300` (or using RadSec TCP/2083) forces smaller EAP/TCP segments that survive WAN tunnels.'
        },
        {
          term: 'Centralized HQ PSNs vs Local Branch Survivability (`Critical Auth` + Local PSN)',
          detail:
            'If branch WAN RTT `< 100–150 ms` with dual circuits, centralized HQ/Regional PSNs + IOS-XE Critical Auth (`CRITICAL_DATA` / `CRITICAL_VOICE`) avoid maintaining VM infrastructure at every small office. High-availability sites (hospitals, factories) require a local on-prem PSN VM so 802.1X/dACLs/Profiling survive complete WAN isolation.'
        },
        {
          term: 'Catalyst IOS-XE C3PL vs Meraki MS Cloud-Managed NAC Limits',
          detail:
            'Catalyst 9200/9300 IOS-XE provides arbitrary C3PL event logic, custom `CRITICAL_DATA` local ACLs inside `service-template`s, and full `SGT`/`dACL` scale. Meraki MS switches support clean GUI-driven 802.1X/MAB, RadSec, Guest/Critical Auth VLANs, and `multi-domain`/`multi-auth`, but lack full custom C3PL state scripting and granular local Critical Auth `access-group` ACLs.'
        },
        {
          term: 'RadSec PKI Dependency (`crypto pki trustpoint` & Expiry Guard)',
          detail:
            'Because RadSec uses mutual TLS, every Catalyst switch needs a valid client certificate (e.g., SCEP/EST/SUDI) trusted by ISE (`Trusted Certificates`), and both switch and ISE clocks must stay NTP-synced. An expired switch or ISE RadSec cert drops ALL branch authentications instantly!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: On classic UDP RADIUS (`1812`), every `Access-Request`/`Challenge` maps 1:1 to a UDP datagram—if `IP packet > WAN MTU` (common over GRE/IPsec/SD-WAN), IP-layer fragmentation occurs, and stateful firewalls or UDP NAT timers routinely drop non-initial fragments (`offset > 0`). Switching to **RadSec (`TCP/2083`)** moves segmentation to the TCP layer (honoring `ip tcp adjust-mss 1300` on WAN routers) and authenticates the switch via X.509 mTLS (allowing standard `radsec` placeholder shared secret while encrypting credentials, EAP payloads, and attributes inside TLS 1.2/1.3).',
        'Preconditions: Before enabling RadSec on remote Catalyst branches, deploy an enterprise PKI trustpoint (`EST`/`SCEP`) or validate SUDI trust on ISE, confirm `TCP/2083` is allowed in WAN/firewall rules from branch `Loopback0` to every ISE PSN, verify NTP synchronization (`show ntp status`), and keep `CRITICAL_DATA`/`CRITICAL_VOICE` local fallback tested.',
        'Platform Limits: Catalyst 9200/9300/9500 in IOS-XE 17.15 support RadSec (`radius server ... tls`), though each switch holds persistent TCP/TLS sockets toward configured PSNs—verify ISE PSN concurrent RadSec connection limits (`Cisco ISE Scalability Guide`) when terminating thousands of branch switches directly onto a single PSN pair. For Meraki MS deployments, remember Meraki `Access Policies` do not support arbitrary C3PL `event` scripting or TrustSec inline CMD tagging across non-Cisco uplinks.',
        'Operational Risk Warning: Enabling RadSec across 200 remote branches using short-lived certificates without automated `EST`/`SCEP` renewal (or without monitoring switch cert expiration) creates a ticking time-bomb where every branch drops into Critical Auth on the exact same certificate expiration timestamp.',
        'Deterministic Rollback: Keep classic UDP/1812 fallback `radius server` entries or a separate UDP `aaa group` staged in config (or behind an out-of-band console/SD-WAN template). If RadSec mTLS fails after certificate rotation, switch the `aaa group server radius` back to the UDP PSN servers and clamp `radius-server attribute 12` / ISE `Framed-MTU` to `1300`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE 17.15 Branch RadSec (`TCP/2083`) + WAN Fragmentation Guard',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9300 Branch)',
          code: `! === 1. PKI Trustpoint & NTP Prerequisite for Mutual TLS ===
ntp server 10.255.10.5 prefer
crypto pki trustpoint ISE_RADSEC_CA
 enrollment mode ra
 enrollment url http://pki.corp.example:80/certsrv/mscep/mscep.dll
 subject-name cn=c9300-br01.corp.example
 revocation-check none
 rsakeypair RADSEC_KEY 2048
!
! === 2. RadSec (RADIUS over TLS TCP/2083) Server & Group ===
radius server ISE-PSN-RADSEC-01
 address ipv4 10.255.10.11
 tls port 2083
 tls connectiontimeout 5
 tls retries 3
 tls trustpoint client ISE_RADSEC_CA
 tls trustpoint server ISE_RADSEC_CA
!
aaa group server radius ISE_RADSEC_GRP
 server name ISE-PSN-RADSEC-01
 ip radius source-interface Loopback0
!
! === 3. Clamp Framed-MTU If Fallback UDP RADIUS Traverses SD-WAN/IPsec ===
! (Configured in ISE NAD / Allowed Protocols & IOS-XE WAN MSS 1300)`
        },
        {
          title: 'Verifying RadSec TLS Socket State, PKI Trust & WAN Survivability',
          platform: 'Cisco IOS-XE 17.15',
          code: `show aaa servers
show crypto pki certificates ISE_RADSEC_CA
show tcp brief | include 2083
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BR01# show aaa servers
! RADIUS: id 1, priority 1, host 10.255.10.11, tls-port 2083
!   State: current UP, duration 41200s
!   TLS Connection: Established (TLSv1.3 / ECDHE-RSA-AES256-GCM-SHA384)
!   Source interface: Loopback0 (10.255.44.10)
!
! C9300-BR01# show tcp brief | include 2083
! TCB       Local Address               Foreign Address             (state)
! 7F881A20  10.255.44.10.51422          10.255.10.11.2083           ESTAB`
        }
      ],
      expected:
        'Simulated evidence: `show aaa servers` confirms `host 10.255.10.11, tls-port 2083` is `UP` over `TLSv1.3`, and `show tcp brief | include 2083` proves a persistent `ESTAB` TCP/2083 RadSec session sourced from branch `Loopback0 (10.255.44.10)` eliminating UDP fragmentation over WAN tunnels.',
      comparisonTable: {
        title: 'Branch WAN NAC Options: Catalyst IOS-XE RadSec vs UDP RADIUS vs Meraki MS',
        headers: ['Architecture Attribute', 'Catalyst 9200/9300 (RadSec TLS/2083)', 'Catalyst 9200/9300 (UDP/1812)', 'Meraki MS Cloud NAC'],
        rows: [
          ['Transport Security', 'mTLS encrypted TCP/2083 (no MD5 weakness)', 'Cleartext UDP payload + MD5 authenticator', 'RadSec (TLS/2083) or UDP/1812'],
          ['WAN MTU / Fragmentation', 'Handled automatically by TCP MSS', 'Vulnerable to IP fragmentation >1360B; set `Framed-MTU 1300`', 'TCP RadSec avoids UDP fragmentation'],
          ['Policy & Critical Auth', 'Full C3PL + local `service-template` ACLs', 'Full C3PL + local `service-template` ACLs', 'Fixed GUI Critical/Guest VLANs (no custom C3PL/local ACLs)'],
          ['Failure Plane', 'Depends on PKI cert validity + NTP', 'Depends on firewall fragment rules & shared secret', 'Depends on Meraki Cloud reachability for config changes']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAB succeeds across the SD-WAN branch tunnel, yet EAP-TLS laptop logins hang at `Access-Challenge` on UDP/1812',
          causes: [
            'ISE sent a multi-certificate EAP-TLS `Access-Challenge` exceeding the SD-WAN IPsec tunnel MTU (`~1,380B`), causing UDP/IP fragments to drop on the firewall or WAN.',
            'Alternatively, ISE `Framed-MTU` attribute was left at default `1496`–`1500` instead of `<= 1300`.'
          ],
          resolution: [
            'Migrate the branch switch to **RadSec (`TCP/2083`)** so TLS fragments cleanly inside TCP segments bounded by `ip tcp adjust-mss 1300`.',
            'If staying on UDP/1812, lower ISE Network Device / EAP-TLS `Framed-MTU` / `TLS Fragment Size` to `1100–1250` bytes and test a fresh login.'
          ]
        },
        {
          symptom: 'RadSec socket (`TCP/2083`) stays `DOWN` (`TLS handshake failed`) across all switches in a newly staged branch',
          causes: [
            'Switch clock is un-synchronized (NTP unreachable, year `1970`/`2015`), causing mutual-TLS certificate validity failure against ISE.',
            'Switch `crypto pki trustpoint` lacks the ISE RadSec server issuing CA, or firewall blocks `TCP/2083`.'
          ],
          resolution: [
            'Verify `show clock` and `show ntp associations` first; fix NTP reachability.',
            'Run `show crypto pki certificates` to verify valid CA chain + client cert dates and confirm `TCP/2083` connectivity.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does EAP-TLS frequently pass MAB cleanly at a remote SD-WAN branch while hanging forever mid-handshake over classic UDP/1812 RADIUS?',
          a: 'MAB packets are tiny (`< 250 bytes`) and never fragment. EAP-TLS transmits X.509 certificate chains inside `Access-Challenge` packets (`1,450–3,000+ bytes`), which hit IP-level fragmentation over IPsec/GRE SD-WAN tunnels (`~1,380B` MTU)—and stateful WAN firewalls or NAT gateways often drop UDP fragments, stalling the handshake permanently unless `Framed-MTU` is lowered or **RadSec (`TCP/2083`)** is used.',
          difficulty: 'Principal'
        },
        {
          q: 'How does RadSec (RFC 6614) improve both security and reliability over classic UDP RADIUS when authenticating across untrusted WAN or Internet paths?',
          a: 'RadSec encapsulates RADIUS inside a mutual-TLS (`mTLS`) TCP port `2083` connection. That eliminates legacy cleartext RADIUS attributes and weak MD5 shared-secret vulnerabilities, authenticates switches via X.509 certificates, and delegates packet segmentation to TCP MSS instead of fragile IP UDP fragmentation.',
          difficulty: 'Senior'
        },
        {
          q: 'When deciding whether a remote branch needs a local on-prem Cisco ISE PSN VM versus relying on HQ PSNs + Critical Auth, what operational criteria dictate the answer?',
          a: 'Consider three factors: (1) **Offline Admission Risk** (hospitals, manufacturing plants, or 24/7 hubs that cannot degrade new shifts to restricted Critical Auth during multi-hour WAN cuts need a local PSN); (2) **WAN Latency/Stability** (`> 150 ms` RTT or high-loss LTE/satellite hurts multi-round EAP-TLS); and (3) **Local VM/UPS Support** (if the site has zero hypervisor/rack resiliency, centralized PSNs + Catalyst Critical Auth is simpler and more reliable).',
          difficulty: 'Principal'
        },
        {
          q: 'What critical C3PL survivability capability do Catalyst 9200/9300 IOS-XE switches provide during a WAN outage that Meraki MS cloud-managed switches cannot replicate identically?',
          a: 'Catalyst IOS-XE IBNS 2.0 supports custom `service-template` pairs attaching granular **switch-local `access-group` extended ACLs** alongside separate `CRITICAL_DATA` and `CRITICAL_VOICE` VLANs and `pause reauthentication` recovery pacing (`authentication critical recovery delay`). Meraki MS supports simple Critical Auth Data/Voice VLAN placement without arbitrary C3PL state scripting or switch-local ACL filtering inside Critical Auth.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Provision Branch RadSec (`TCP/2083`) & Verify TCP MSS Segmentation Resilience',
        objectives: [
          'Configure `crypto pki trustpoint`, `radius server ... tls port 2083`, and verify `ESTAB` TLS socket state.',
          'Contrast UDP/1812 fragmentation behavior vs RadSec over constrained MTU paths.'
        ],
        steps: [
          'Synchronize NTP on a lab Catalyst 9300 and enroll/import the lab CA trustpoint `ISE_RADSEC_CA`.',
          'Configure `ISE-PSN-RADSEC-01` with `tls port 2083`, assign it to `ISE_RADSEC_GRP`, and verify `show aaa servers` reports `TLS Connection: Established`.',
          'Inspect `show tcp brief | include 2083` during a simulated EAP-TLS chain exchange and confirm zero IP fragmentation occurs even across a 1360-byte routed WAN uplink.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring RadSec (RADIUS over TLS)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radsec.html'
        },
        {
          label: 'RFC 6614: Transport Layer Security (TLS) Encryption for RADIUS',
          url: 'https://www.rfc-editor.org/info/rfc6614'
        },
        {
          label: 'Cisco ISE 3.4 Admin Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        }
      ]
    },
    2.5
  );

  // ===========================================================================
  // SUBCATEGORY 6: CISCO TRUSTSEC SGT/SXP/SGACL & 802.1AE MACSEC
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 12. trustsec-sgt-lifecycle-authz-allocation
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'trustsec-sgt-lifecycle-authz-allocation',
      title: 'TrustSec SGT Lifecycle: Allocation, Dynamic Authorization, Port-Static & VLAN Mapping',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master the complete 16-bit Scalable Group Tag (`SGT 0–65535`) assignment hierarchy across Cisco ISE and IOS-XE—resolving precedence tie-breaks among Dynamic 802.1X/MAB, Port-Static `cts manual`, IP-to-SGT, Subnet-to-SGT, and VLAN-to-SGT classifications.',
      tags: ['IOS-XE 17.15', 'ISE 3.4', 'TrustSec', 'SGT', 'IP-SGT', 'Dynamic AuthZ', 'Precedence'],
      overview:
        'Every Cisco TrustSec enforcement decision hinges on knowing *both* the Source SGT and the Destination SGT accurately at enforcement time. While laptops and printers obtain dynamic SGTs from Cisco ISE (`cisco-av-pair=cts:security-group-tag=<hex>-<gen>`) via 802.1X/MAB, servers, routers, DNS/DHCP infrastructure, and legacy subnets require deterministic local or static classification (`cts manual`, IP host `sgt-map`, L3 subnet `sgt-map`, VLAN `sgt-map`, or SXP). When multiple classification mechanisms overlap on the same IP or VRF—for instance, a VLAN-wide default tag plus a dynamic ISE MAB tag—IOS-XE applies a strict hardware tie-breaker hierarchy (`Dynamic > Static > SXP > Subnet > VLAN`) alongside ISE generation numbers (`environment-data`) to keep bindings consistent.',
      keyConcepts: [
        {
          term: '16-Bit SGT Allocation & Reserved Values (`0`, `2`, `65535`)',
          detail:
            'SGTs span `0–65535` (16 bits). `SGT 0` (`Unknown`) marks untagged/unclassified traffic; `SGT 2` (`TrustSec_Devices`) identifies switches/routers themselves during infrastructure TrustSec links; `SGT 65535` is reserved/invalid; enterprise custom SGTs typically start at `16+` (`Employees`, `Printers`, `PCI_Servers`, `OT_PLCs`).'
        },
        {
          term: 'Dynamic SGT Assignment (`cisco-av-pair=cts:security-group-tag=<hex>-<gen>`)',
          detail:
            'During 802.1X/MAB/CWA, ISE encodes the SGT in hexadecimal plus a Policy Generation ID (e.g., `0010-00` = `SGT 16`, gen `0`). If an administrator edits SGT names or SGACLs in ISE, ISE bumps the generation tag and triggers a CoA/Environment-Data refresh (`cts refresh environment-data`).'
        },
        {
          term: 'Static Port (`cts manual`) vs IP/Subnet/VLAN (`cts role-based sgt-map`)',
          detail:
            'Static Port (`cts manual` -> `policy static sgt 20 trusted`) stamps every frame arriving on an un-802.1X server/router trunk with SGT 20. Alternatively, `cts role-based sgt-map <ip|prefix|vlan-list> sgt <id>` classifies switches without per-port authentication—essential for SVI gateways, Domain Controllers, and legacy hubs.'
        },
        {
          term: 'IOS-XE Classification Precedence Hierarchy',
          detail:
            'When overlapping rules target the same IP in a VRF, IOS-XE ranks sources from highest to lowest specificity/trust: (1) **Dynamic** (`802.1X`/`MAB`/CWA session), (2) **Configured Static IP** (`sgt-map <ip/32>`), (3) **SXP** (`learned via TCP/64999`), (4) **IP-ARP / Internal**, (5) **Subnet** (`sgt-map <prefix>`), (6) **VLAN** (`sgt-map vlan-list`), and (7) **Static Port**.'
        },
        {
          term: 'PAC (`Protected Access Credential`) & `cts environment-data` Lifecycle',
          detail:
            'Before trusting ISE SGACLs or SGT tables, the Catalyst switch authenticates to ISE via `cts credentials id <name> password <pw>` to obtain a RADIUS **PAC** (`show cts pacs`) and downloads the global SGT-name mapping + Environment Data TTL (`default 86400s`), surviving ISE disconnects until TTL expiry.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace how IOS-XE populates `show cts role-based sgt-map all`: Dynamic `dot1x`/`mab` creates an exact `/32` `INTERNAL` / `DYNAMIC` binding once `device-tracking` (`SISF`) learns the client’s IP; static `cts role-based sgt-map 10.50.0.0/24 sgt 30` installs a subnet-prefix mapping (`LPM` inside the TrustSec IP-SGT table); and `vlan-list` maps fallback traffic in that VLAN. Because **Dynamic** beats **VLAN** and **Subnet**, you can safely assign a catch-all low-privilege VLAN SGT (`sgt-map vlan-list 10 sgt 15`) while letting EAP-TLS users dynamically upgrade to `SGT 16 (Employees)` or `SGT 18 (Admins)`!',
        'Preconditions: Configure `aaa authorization network CTS_AUTHZ group ISE_RADIUS_GRP`, bind `cts authorization list CTS_AUTHZ`, provision `cts credentials id <switch-name> password ...` matching ISE’s TrustSec AAA Credentials, and verify `show cts pacs` shows an active PAC before expecting dynamic SGACL/SGT downloads.',
        'Platform Limits: Catalyst 9200 (`UADP 2.0 Mini`) supports significantly smaller local IP-to-SGT hardware tables (`~1K–4K` entries depending on release/SDM) than Catalyst 9300 (`~8K–32K`) or Catalyst 9500/9600 (`~64K–128K+`). Overflowing hardware IP-SGT tables causes `SGT` classification drops back to `Unknown (0)`.',
        'Operational Risk Warning: Assigning `SGT 2 (TrustSec_Devices)` or `SGT 16 (Corp)` via a broad `cts role-based sgt-map 0.0.0.0/0` or overly wide `/16` subnet overrides `SGT 0 (Unknown)` globally—silently granting rogue/unclassified devices valid corporate SGT status and bypassing `Unknown` containment.',
        'Deterministic Rollback: To revert a misclassified static IP/subnet/VLAN SGT immediately, issue `no cts role-based sgt-map <prefix|vlan-list> sgt <id>` (effect is immediate in UADP tables) or run `cts refresh environment-data` after correcting the ISE SGT Policy and CoA-refreshing affected dynamic sessions.'
      ],
      cliConfigs: [
        {
          title: 'TrustSec PAC Provisioning & Multi-Source SGT Allocation on IOS-XE',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. TrustSec AAA & PAC Credentials ===
aaa authorization network CTS_AUTHZ group ISE_RADIUS_GRP
cts authorization list CTS_AUTHZ
cts credentials id C9300-IDF1 password 0 <CTS_DEVICE_PASSWORD>
!
! === 2. Infrastructure & Subnet/VLAN Static SGT Mappings ===
! Core Infrastructure Servers (AD/DNS/ISE) -> SGT 5
cts role-based sgt-map 10.255.10.0/24 sgt 5
! Legacy Unauthenticated Printer VLAN 45 Catch-All -> SGT 45
cts role-based sgt-map vlan-list 45 sgt 45
! Dedicated Core Switch L3 Interface Default -> SGT 2 (TrustSec_Devices)
interface TwentyFiveGigE1/0/1
 cts manual
  policy static sgt 2 trusted
!
! === 3. Refresh Environment Data Manually After ISE SGT Edits ===
! exec: cts refresh pac
! exec: cts refresh environment-data`
        },
        {
          title: 'Inspecting PAC Status, Environment-Data & IP-to-SGT Precedence Table',
          platform: 'Cisco IOS-XE 17.15',
          code: `show cts pacs
show cts environment-data
show cts role-based sgt-map all
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show cts pacs
!   AID: 1A4C89E0F211004B9012AA7800112233
!   PAC-Info:
!     PAC-type = Cisco Type, AID-Name = ISE-PAN-01
!     Refresh timer is set for 12 weeks, 0 days
!     PAC is valid
!
! C9300-IDF1# show cts role-based sgt-map all
! IP Address              SGT     Source
! ============================================
! 10.10.20.45/32          16      INTERNAL (802.1X Dynamic)
! 10.255.10.0/24          5       CLI (Subnet Map)
! 10.45.0.12/32           45      VLAN (VLAN 45 Catch-All)`
        }
      ],
      expected:
        'Simulated evidence: `show cts pacs` verifies a valid TrustSec PAC from `ISE-PAN-01`, while `show cts role-based sgt-map all` displays deterministic source provenance distinguishing `INTERNAL (802.1X Dynamic)` (`/32` SGT `16`), `CLI (Subnet Map)` (`SGT 5`), and `VLAN` catch-all (`SGT 45`).',
      comparisonTable: {
        title: 'TrustSec SGT Classification Methods & Precedence Rank',
        headers: ['SGT Source', 'Precedence Rank', 'IOS-XE / ISE Mechanism', 'Ideal Enterprise Workload'],
        rows: [
          ['Dynamic `802.1X` / `MAB` / `CWA`', '1 (Highest)', 'ISE `Access-Accept` `cts:security-group-tag` + `device-tracking`', 'Corporate laptops, IP phones, printers, guests'],
          ['Static Host (`sgt-map <ip>/32`)', '2', 'CLI `cts role-based sgt-map <host> sgt <n>`', 'Specific single servers, Domain Controllers, VIPs'],
          ['SXP Learned (`TCP/64999`)', '3', 'Exported from ISE / switch / WLC SXP Speaker', 'Remote subnets/endpoints across non-CMD transit'],
          ['Static Subnet (`sgt-map <prefix>`)', '4', 'CLI `cts role-based sgt-map <net>/<mask> sgt <n>`', 'Data center server blocks or legacy non-802.1X segments'],
          ['VLAN-to-SGT (`vlan-list`)', '5', 'CLI `cts role-based sgt-map vlan-list <v> sgt <n>`', 'Migration catch-all for unauthenticated ports in a VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dynamic 802.1X user receives `SGT 16` in ISE Live Logs, yet `show cts role-based sgt-map all` shows NO `/32` entry (or traffic hits `SGT 0` Unknown)',
          causes: [
            '`device-tracking` (`SISF`) failed to learn the endpoint’s IP address, so IOS-XE knows the session MAC/SGT in `show access-session` yet cannot create an IP-to-SGT binding in `sgt-map`.',
            'Switch PAC expired or `cts authorization list` failed to download Environment Data from ISE.'
          ],
          resolution: [
            'Inspect `show access-session interface <if> details` (confirm SGT returned by ISE) and `show device-tracking database` (confirm IP learned).',
            'Check `show cts pacs` and `show cts environment-data`; run `cts refresh pac` / `cts refresh environment-data` if PAC status is invalid.'
          ]
        },
        {
          symptom: 'A printer in VLAN 45 stays tagged with catch-all `SGT 45` instead of upgrading to `SGT 48` (Special_Medical_Printer) returned via MAB',
          causes: [
            'ISE Authorization Profile omitted the SGT assignment on the MAB policy, leaving the lower-precedence `vlan-list 45` catch-all active.',
            'Or `cts role-based sgt-map <printer-ip>/32 sgt 45` static host mapping exists in switch CLI, overriding or racing with dynamic state.'
          ],
          resolution: [
            'Verify `show cts role-based sgt-map <printer-ip>` `Source` column (`INTERNAL` vs `CLI` vs `VLAN`).',
            'Ensure the ISE MAB profile explicitly includes `Security Group = Special_Medical_Printer (48)` and delete any conflicting `/32` CLI static override.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If a Catalyst 9300 has `cts role-based sgt-map vlan-list 10 sgt 15` configured globally AND an EAP-TLS user on VLAN 10 receives `SGT 16` from Cisco ISE, which SGT applies and why?',
          a: '`SGT 16` applies. IOS-XE enforces a strict classification precedence order where **Dynamic** (`802.1X`/`MAB` `INTERNAL` `/32` binding) outranks static **Subnet**, **VLAN**, and **Port** bindings—allowing architects to safely assign a fallback catch-all SGT per VLAN during migration without breaking higher-assurance 802.1X roles.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can `show access-session` display `SGT: 16-00` cleanly after EAP-TLS while `show cts role-based sgt-map all` still lacks an IP-to-SGT entry for that laptop?',
          a: 'ISE delivers the SGT tied to the 802.1X session (by port/MAC) inside `Access-Accept`. To populate the L3 `IP -> SGT` table (`sgt-map`) used by SXP and egress SGACLs, the switch relies on `device-tracking` (`SISF`) observing an ARP or DHCP packet to bind the endpoint’s IPv4/IPv6 address to that MAC/session.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks operationally if `cts credentials id` fails PAC provisioning (`show cts pacs` empty) on a Catalyst 9300 switch?',
          a: 'Without a valid Protected Access Credential (`PAC`), the switch cannot authenticate Environment Data or SGACL policy downloads from Cisco ISE—leaving `show cts environment-data` blank, preventing SGT-to-name resolution, and halting dynamic SGACL updates even while regular 802.1X VLAN/dACL authentication still works.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does ISE attach a `-00` / `-01` generation suffix inside `cisco-av-pair=cts:security-group-tag=0010-00`?',
          a: 'The suffix after the hyphen is the TrustSec policy **Generation ID** (`GenID`). Whenever SGACL matrix cells or SGT definitions change in ISE, the Generation ID increments—allowing TrustSec switches comparing incoming/cached `GenID` tags to detect stale local policy caches and trigger targeted `cts refresh policy sgt` updates.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate TrustSec PAC Provisioning & SGT Precedence Tie-Breaking',
        objectives: [
          'Provision `cts credentials` and verify active PAC and Environment Data downloads.',
          'Observe Dynamic `802.1X` overriding `vlan-list` catch-all mapping in `show cts role-based sgt-map all`.'
        ],
        steps: [
          'Configure `cts authorization list`, `cts credentials id`, and `cts role-based sgt-map vlan-list 10 sgt 15`; verify `show cts pacs` shows `PAC is valid`.',
          'Connect a non-802.1X host on VLAN 10 without ISE SGT and confirm `show cts role-based sgt-map all` assigns `SGT 15` (`VLAN`).',
          'Authenticate an EAP-TLS host on VLAN 10 returning `SGT 16` from ISE and confirm `show cts role-based sgt-map all` promotes that IP to `SGT 16` (`INTERNAL`).'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9000 TrustSec Configuration Guide — Security Group ACL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        },
        {
          label: 'Cisco ISE 3.3 Admin Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 13. trustsec-inline-cmd-hardware-mtu
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'trustsec-inline-cmd-hardware-mtu',
      title: 'TrustSec Inline CMD (0x8909) Tagging: Frame Format, Hardware ASICs & MTU Engineering',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer line-rate Ethernet Cisco MetaData (`CMD` EtherType `0x8909`) propagation across Catalyst trunks and routed links—calculating exact 8-byte header MTU overhead, `propagate sgt` security boundaries, and Catalyst 9200/9300/9500 hardware compatibility.',
      tags: ['IOS-XE 17.15', 'TrustSec', 'CMD 0x8909', 'Inline Tagging', 'MTU', 'propagate sgt', 'UADP'],
      overview:
        'Carrying Scalable Group Tags inside the Layer 2 frame itself via **Cisco MetaData (`CMD`, EtherType `0x8909`)** eliminates IP-to-SGT table bloat across core and aggregation switches and delivers zero-latency, line-rate SGT transport. However, `CMD` physically alters the Ethernet wire format by inserting an **8-byte shim** immediately after the Source MAC (before any `802.1Q` `0x8100` VLAN tag!), expanding max standard frames from `1518/1522` bytes to `1526/1530` bytes. If a single intermediate legacy switch, carrier Metro-E circuit, or firewall does not understand `0x8909`, frames drop silently as Giants or Unrecognized EtherTypes—and enabling `propagate sgt` toward an untrusted port lets an attacker inject forged `0x8909` Admin SGTs directly!',
      keyConcepts: [
        {
          term: 'Wire-Level `CMD` (`0x8909`) 8-Byte Header Anatomy',
          detail:
            'Inserted after Source MAC: `2B EtherType (0x8909)` + `1B Version (0x01)` + `1B Length (0x01)` + `2B Option Type (0x0001 = SGT)` + `2B 16-bit SGT Value`. Followed immediately by original `802.1Q (0x8100)` or `IPv4 (0x0800)` EtherType. Adds **+8 bytes** (or +12 bytes with 802.1Q) to L2 frame length!'
        },
        {
          term: '`cts manual` vs `cts dot1x` (SAP/MACsec + CMD Links)',
          detail:
            '`cts manual` -> `policy static sgt <n> trusted` enables cleartext `CMD` propagation immediately on trunk/L3 links (requiring `trusted` keyword so the switch trusts incoming CMD SGTs!). `cts dot1x` uses NEAT/SAP (Security Association Protocol) over EAPoL/MKA to mutually authenticate switches AND encrypt+CMD-tag the trunk.'
        },
        {
          term: 'MTU Expansion Trap (`1500B` Carrier Metro-E vs `system mtu 9100`)',
          detail:
            'A standard `1500B` IP packet + `14B` Ethernet + `4B` 802.1Q + `8B` CMD equals **`1526` bytes**. Non-jumbo Metro-E circuits (`1518/1522B` limit) or strict server NICs drop CMD-tagged frames (`Rx Giants`)! Always configure `system mtu 9100` (or minimum `1530+`) campus-wide and disable CMD before exiting onto untrusted L2 carriers.'
        },
        {
          term: '`propagate sgt` Security Boundary (`no propagate sgt` on Edge/Firewall Links)',
          detail:
            'IOS-XE enables `propagate sgt` by default on `cts manual` / `cts dot1x` links. NEVER turn on `cts manual trusted` on a port facing a user workstation, hypervisor, or unmanaged vendor appliance—an attacker could craft raw `0x8909` frames claiming `SGT 2` or `SGT 100 (Admin)`!'
        },
        {
          term: 'Hardware Support Across Catalyst 9200 / 9300 / 9500 / 9600',
          detail:
            '`C9300`/`C9300X` (`UADP 2.0/2.0sec`) and `C9500`/`C9600` (`UADP 3.0` / `Silicon One Q200`) process inline CMD `0x8909` in silicon at 10G/25G/100G/400G line rate. On **Catalyst 9200** (`UADP 2.0 Mini` + Network Advantage), check exact SKU/IOS-XE matrix—many **C9200L** deployments rely on SXP or limited inline features rather than full campus TrustSec parity!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: On an inline TrustSec link, egress UADP hardware checks if the neighbor interface has `cts manual` or `cts dot1x` active (`propagate sgt`); if yes, hardware pushes the 8-byte `0x8909` CMD shim carrying the packet’s classified Source SGT onto the wire. At the receiving switch, ingress UADP parses `0x8909` ONLY if the port is marked `trusted` (otherwise the incoming CMD SGT is stripped/overwritten by the local `policy static sgt`!). Notice that CMD works identically on L2 `switchport mode trunk` uplinks AND L3 `no switchport` routed links!',
        'Preconditions: Verify EVERY L2/L3 hop across the inline path supports `CMD 0x8909` in hardware (Catalyst 9300/9500/9600 with Network Advantage; confirm C9200/C9200L capabilities per datasheet), configure jumbo `system mtu 9100` (reload required on Catalyst 9300/9500 when raising `system mtu`), and verify peer interface alignment before enabling `cts manual`.',
        'Platform Limits: Raising `system mtu` on Catalyst 9000 switches requires a scheduled switch reload to take effect in UADP! Also note that EtherChannels (`Port-channel`) carrying CMD require configuring `cts manual` consistently on the `Port-channel` interface (propagating uniformly to active LACP members); mismatched `cts` settings across physical bundle members cause silent SGT loss.',
        'Operational Risk Warning: Enabling `cts manual` on ONE end of a link while the far end runs an older switch or firewall without `0x8909` support causes **100% immediate data-plane frame drops** (`Unrecognized EtherType / Giant`) on that uplink—severing SSH management and user traffic instantly!',
        'Deterministic Rollback: If inline CMD breaks connectivity across an incompatible L2 hop or firewall, immediately remove `cts manual` (or add `no propagate sgt` temporarily on the `cts manual` link) to restore standard `0x0800`/`0x8100` Ethernet frames, then bridge SGTs out-of-band over `SXP (TCP/64999)`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 Inline CMD (`0x8909`) Trunk + Port-Channel Config',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Ensure Jumbo MTU Headroom for +8 Byte CMD Shim ===
system mtu 9100
! (Requires reload on Cat9K if changed from 1500)
!
! === 2. Inline CMD Propagation on L2 Trunk / L3 Routed Uplink ===
interface Port-channel10
 description UPLINK-TO-C9500-CORE-CTS
 switchport mode trunk
 switchport trunk allowed vlan 10,20,40,120
 cts manual
  policy static sgt 2 trusted
!
! === 3. Edge Server / Router Port Where Incoming CMD Must NOT Be Trusted ===
interface TenGigabitEthernet1/0/3
 description LEGACY-NON-CTS-ROUTER
 no switchport
 ip address 10.254.10.1 255.255.255.254
 cts manual
  policy static sgt 50
  no propagate sgt`
        },
        {
          title: 'Verifying Inline CMD Interface State, Propagation & Giant/Error Counters',
          platform: 'Cisco IOS-XE 17.15',
          code: `show cts interface Port-channel10
show cts interface summary
show system mtu
show interfaces Port-channel10 counters errors
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show cts interface Port-channel10
! Interface Port-channel10:
!   CTS is enabled, mode: MANUAL
!   IFC state: OPEN
!   Authentication Status: NOT APPLICABLE
!     Peer identity: "unknown"
!     Peer's advertised capability list:
!   Authorization Status: NOT APPLICABLE
!   SAP Status: NOT APPLICABLE
!   Propagate SGT: Enabled
!   Cache Info:
!     Expiration           : N/A
!     Cache applied to link : NONE
!   CTS Manual Policy:
!     Static SGT: 2 (Trusted)
!
! C9300-IDF1# show interfaces Port-channel10 counters errors
! Port        Align-Err     FCS-Err    Xmit-Err     Rcv-Err  UnderSize     Giants
! Po10                0           0           0           0          0          0`
        }
      ],
      expected:
        'Simulated evidence: `show cts interface Port-channel10` verifies `CTS is enabled, mode: MANUAL`, `IFC state: OPEN`, `Propagate SGT: Enabled`, and `Static SGT: 2 (Trusted)` with zero `Giants` or `FCS-Err` drops under `system mtu 9100`.',
      comparisonTable: {
        title: 'TrustSec `CMD` Link Modes & Compatibility Matrix',
        headers: ['Link Mode', 'Encryption on Wire', '8B CMD (`0x8909`) Added?', 'Required Peer Support'],
        rows: [
          ['`cts manual` + `propagate sgt` (Default)', 'None (Cleartext + CMD)', 'Yes (+8 bytes)', 'Peer MUST support `0x8909` (`cts manual`) or frames drop!'],
          ['`cts manual` + `no propagate sgt`', 'None (Cleartext)', 'No (Local ingress tagging only)', 'Safe toward firewalls, WAN routers, and servers'],
          ['`cts dot1x` (SAP / EAPoL-MKA)', 'Yes (802.1AE MACsec)', 'Yes (encrypted inside MACsec + SecTAG)', 'Requires peer `cts dot1x` / SAP + Network Advantage'],
          ['No `cts` on interface', 'None', 'No', 'Use `SXP` (`TCP/64999`) to carry IP-SGT across hop']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Immediately after adding `cts manual` to an uplink traversing an intermediate L2 Metro-E / third-party switch, BGP/OSPF drops and SSH freezes',
          causes: [
            'The intermediate carrier/legacy switch does not support EtherType `0x8909` (or enforces strict `1518/1522B` MTU without +8B CMD headroom) and drops all CMD-tagged packets.',
            'Only one side configured `cts manual` while the peer runs standard Ethernet without CMD parsing.'
          ],
          resolution: [
            'Revert immediately via `no cts manual` (or add `no propagate sgt`) on the uplink to restore native `0x0800`/`0x8100` frames.',
            'Verify intermediate switches/carriers support `0x8909` and `>= 1530B` MTU—otherwise keep `no propagate sgt` and bridge SGTs via `SXP`.'
          ]
        },
        {
          symptom: 'Small pings (`64B`) succeed across a `cts manual` link, yet large HTTPS/SMB (`1460B` MSS) transfers stall silently',
          causes: [
            'An intermediate trunk or firewall interface has `1500B` L3 / `1518B` L2 MTU ceiling, dropping `1526B` (`1500 + 14 + 4 + 8`) CMD-tagged full-size frames.',
            'Switch `system mtu` was not raised prior to deploying inline CMD.'
          ],
          resolution: [
            'Run `show interfaces <if> counters errors` to check for climbing `Giants` and test `ping <peer> df-bit size 1500`.',
            'Configure `system mtu 9100` across campus switches (schedule reload) or clamp TCP MSS (`ip tcp adjust-mss 1452`) if an immutable `1500B` WAN boundary sits inline.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does enabling `cts manual` inline tagging on an uplink expand a standard 1500-byte IP packet by 8 bytes on the wire, and where in the Ethernet frame do those 8 bytes sit?',
          a: 'Cisco MetaData (`CMD`) inserts an **8-byte shim** (`EtherType 0x8909`, Version, Length, Option Type `0x0001`, and 16-bit SGT) immediately *after* the 6-byte Source MAC and *before* the `802.1Q (0x8100)` or `IPv4 (0x0800)` EtherType. That turns a `1518B` untagged frame into `1526B` (`1530B` with 802.1Q)—requiring jumbo MTU headroom (`system mtu 9100`) and hardware `0x8909` awareness at every L2 hop.',
          difficulty: 'Principal'
        },
        {
          q: 'What catastrophic security vulnerability arises if an engineer enables `cts manual` -> `policy static sgt 10 trusted` on an access switchport connected to a user workstation or server?',
          a: 'The `trusted` keyword instructs the switch ASIC to accept whatever `0x8909` SGT header arrives on the wire from that neighbor! A malicious workstation or compromised server could inject crafted Ethernet frames bearing `EtherType 0x8909` stamped with `SGT 2` or `IT_Admin SGT`, completely bypassing 802.1X/ISE identity classification.',
          difficulty: 'Principal'
        },
        {
          q: 'If a non-CTS switch sits in the middle of a campus building between two `cts manual` Catalyst 9300 switches, what happens to packets—and how do you fix the architecture?',
          a: 'The non-CTS intermediate switch either drops frames with unknown EtherType `0x8909` (`Giants`/`Drops`) or strips/corrupts the tag. Fix by replacing the non-CTS hop, disabling inline propagation across that hop (`no cts manual` / `no propagate sgt`), and running **SXP (`TCP/64999`)** between the Catalyst switches to propagate IP-to-SGT mappings over standard IP.',
          difficulty: 'Senior'
        },
        {
          q: 'On a `cts manual` link without `trusted` (`policy static sgt 50` only), what SGT does an incoming `0x8909`-tagged packet receive on ingress?',
          a: 'Because `trusted` is omitted, the switch ignores/overwrites any incoming `0x8909` CMD SGT value received on that interface and deterministically stamps the packet with `SGT 50` (`Static SGT`). This protects downstream TrustSec zones at untrusted partner or legacy boundaries.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Inline CMD (`0x8909`) Propagation, Trusted Flag & MTU Check',
        objectives: [
          'Configure `cts manual` (`policy static sgt 2 trusted`) on an inter-switch link and verify `Propagate SGT: Enabled`.',
          'Demonstrate `no propagate sgt` behavior and check `Giants` / `system mtu` headroom.'
        ],
        steps: [
          'Verify `show system mtu` >= 1530 (recommended `9100`) on two lab Catalyst 9300/9500 switches.',
          'Configure `cts manual` with `policy static sgt 2 trusted` on the connecting trunk/routed link and confirm `show cts interface` displays `IFC state: OPEN` and `Propagate SGT: Enabled`.',
          'Send DF-bit `1500B` pings (`ping <peer> df-bit size 1500`) across the CMD link and confirm zero drops or `Giants` increments.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9000 TrustSec Configuration Guide — Security Group ACL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        },
        {
          label: 'Cisco ISE 3.3 Admin Guide — Cisco Identity Services Engine Administrator Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 14. trustsec-sxp-v4-v5-speaker-listener
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'trustsec-sxp-v4-v5-speaker-listener',
      title: 'SXP v4 & v5 Architecture: Speaker/Listener Topologies, Loop Prevention & Scale',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design resilient SGT Exchange Protocol (`SXPv4`/`v5` over `TCP/64999`) reflector hierarchies—preventing SXP routing loops via Node-ID path vectors, isolating overlapping tenant VRFs via SXPv5 Domains, and protecting switch TCAM via `cts sxp filtering`.',
      tags: ['IOS-XE 17.15', 'ISE 3.4', 'TrustSec', 'SXP v4', 'SXP v5', 'SXP Domains', 'TCP 64999'],
      overview:
        'Whenever TrustSec packets must cross non-CMD WAN circuits, legacy L2/L3 switches, WLCs, or firewalls, **SXP (`SGT Exchange Protocol`, TCP/64999)** propagates IP-to-SGT bindings out-of-band in the control plane. Yet poorly designed full-mesh SXP topologies rapidly collapse in production: forwarding hundreds of thousands of campus `/32` bindings to every branch access switch blows out Catalyst 9200/9300 hardware IP-SGT tables, un-sequenced SXP loops churn bindings endlessly, and multi-tenant VRF networks collide on identical RFC 1918 IPs unless **SXPv5 SXP Domains** isolate tables cleanly. Engineering Hub-and-Spoke **ISE SXP Reflectors**, `SXPv4` loop prevention + subnet expansion, `SXPv5` domains, and **SXP Export/Import Filtering** turns SXP from a fragile point-to-point hack into a scalable enterprise fabric.',
      keyConcepts: [
        {
          term: 'SXPv1–v3 vs SXPv4 (Loop Prevention, Keepalives, Subnet Binding)',
          detail:
            'Legacy `SXPv1/v2` lacked loop detection and subnet expansion (`SXP` had to expand a `/24` into 254 `/32` bindings!). `SXPv4` carries a BGP-style `Node-ID` **Peer-Sequence path vector** (dropping bindings containing the local `cts sxp node-id`!), supports bidirectional Speaker/Listener connections on one TCP/64999 socket, keepalive hold timers, and compact subnet prefix bindings.'
        },
        {
          term: 'SXPv5 SXP Domains (VRF-Isolated IP-SGT Tables)',
          detail:
            'In multi-VRF / M&A environments where `VRF_CORP` and `VRF_PARTNER` both use `10.10.10.50`, global SXP mixes both tenants and breaks SGACLs! `SXPv5` introduces **SXP Domains** (`cts sxp domain <name>`), tagging bindings with Domain IDs so each VRF maintains a separate isolated IP-to-SGT table over one SXP fabric.'
        },
        {
          term: 'Hub-and-Spoke SXP Reflector Architecture (Cisco ISE as Central SXP Hub)',
          detail:
            'Avoid N-squared SXP meshes between 500 switches! Configure access/distribution switches as SXP Speakers (`mode local speaker`) pointing to redundant **ISE SXP Nodes** (`Speaker+Listener` Reflectors), or dedicated Catalyst 9500 distribution reflectors—minimizing TCP/64999 session counts and centralizing policy filtering.'
        },
        {
          term: 'SXP Filtering (`cts sxp filtering` / Export-Import Prefix Filters)',
          detail:
            'Never flood 80,000 global campus `/32` SGTs down to a 24-port branch Catalyst 9200! Use SXP Filtering (per-peer or per-SGT/subnet prefix lists on ISE SXP or IOS-XE) so branches only import **Destination Server/DC subnets** needed for local egress SGACLs, keeping branch IP-SGT tables tiny (`< 500` entries).'
        },
        {
          term: 'Connection Reconciliation & `Delete-Hold-Down` Timer Stability',
          detail:
            'When a `TCP/64999` SXP socket flaps transiently, IOS-XE starts a `reconciliation-period` / `delete-hold-down` timer (`default 120s`) rather than wiping 10,000 bindings immediately—preventing SGACL policy blackholes during brief control-plane or WAN micro-glitches.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In `SXPv4/v5`, every connection between peers negotiates version (`v5` falling back cleanly to `v4`) and establishes Speaker/Listener directions (`both` bidirectional, `speaker`, or `listener`). Remember: SXP ONLY sends bindings from a **Speaker** to a **Listener**. On an SXP Reflector (like ISE SXP service or a C9500 core), configuring `mode local both` receives bindings from Campus A, appends its own `Node-ID` to the `Peer-Sequence`, and reflects filtered bindings toward Campus B or an NGFW—dropping any reflected update whose `Peer-Sequence` already contains its own `Node-ID`!',
        'Preconditions: Assign globally unique `cts sxp node-id` values (defaulting to SXP `default source-ip` `Loopback0`), ensure `TCP/64999` passes cleanly between `default source-ip` loopbacks across firewalls, verify matching `password default` / per-peer MD5/TCP secrets, and enable `SXPv5` domains before peering across multi-VRF cores.',
        'Platform Limits: Catalyst 9200 (`UADP 2.0 Mini`) supports much smaller SXP binding capacities (`~1K–4K` total IP-SGT bindings) than Catalyst 9300 (`~8K–32K`) and Catalyst 9500/9600 (`~64K–128K+`), and Cisco ISE standalone SXP service scales up to tens of thousands of bindings per SXP PSN node (`Cisco ISE Scalability Guide`). Exceeding platform limits drops new SXP bindings (`%CTS-4-SXP_DB_FULL`).',
        'Operational Risk Warning: Connecting every campus switch to an unfiltered `mode local both` SXP Reflector without `cts sxp filtering` blasts the entire enterprise `/32` endpoint table onto every branch access switch, exhausting small Catalyst 9200/9300 hardware tables and causing SGACLs to treat legitimate servers as `SGT 0 (Unknown)`.',
        'Deterministic Rollback: To isolate a runaway SXP loop or table-overflow event immediately, disable the specific SXP peer (`no cts sxp connection peer <ip> ...`), clear poisoned SXP bindings (`clear cts sxp filter` / restart peer), or apply an export/import filter limiting SXP strictly to server/DC prefixes while verifying `show cts role-based sgt-map all`.'
      ],
      cliConfigs: [
        {
          title: 'SXPv4/v5 Domain-Aware Reflector, Export Filtering & Timer Hardening',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Core / Distribution)',
          code: `! === 1. Global SXPv4/v5 Enablement & Reconciliation Timers ===
cts sxp enable
cts sxp default source-ip 10.255.0.11
cts sxp connection default password 0 <SXP_STRONG_PASSWORD>
cts sxp retry period 120
cts sxp reconciliation period 120
cts sxp node-id 10.255.0.11
!
! === 2. Isolate Overlapping Tenant VRFs Using SXPv5 SXP Domains ===
cts sxp domain CORP_DOMAIN
 vrf CORP_VRF
 exit
!
! === 3. SXP Peering to ISE SXP Reflector (Bidirectional) & Branch Filter ===
cts sxp connection peer 10.255.10.21 password default mode local both hold-time 120 180 domain CORP_DOMAIN
!
! Export Filter Toward Small Branch Switch (Only DC Servers, No 50k Campus PCs)
ip prefix-list PL_DC_SERVERS_ONLY seq 10 permit 10.100.0.0/16 le 32
cts sxp connection peer 10.255.44.10 password default mode local speaker hold-time 120 180`
        },
        {
          title: 'Verifying SXPv4/v5 Peer State, Peer-Sequence Loop Guard & SGT Bindings',
          platform: 'Cisco IOS-XE 17.15',
          code: `show cts sxp connections brief
show cts sxp connections detail
show cts sxp sgt-map domain CORP_DOMAIN
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9500-CORE-01# show cts sxp connections brief
! SXP                  : Enabled
! Highest Version      : 5
! Default Password     : Set
! Default Source IP    : 10.255.0.11
! Peer_IP          Source_IP        Conn_Status       Duration
! --------------------------------------------------------------
! 10.255.10.21     10.255.0.11      On (Both)         6d14h
! 10.255.44.10     10.255.0.11      On (Speaker)      6d14h
!
! C9500-CORE-01# show cts sxp sgt-map domain CORP_DOMAIN
! IP-SGT Mappings in domain CORP_DOMAIN (Total: 428)
! IPv4/Prefix             SGT     Peer-Sequence
! 10.100.20.0/24          30      10.255.10.21
! 10.10.20.45/32          16      10.255.10.21, 10.255.1.25`
        }
      ],
      expected:
        'Simulated evidence: `show cts sxp connections brief` confirms `Highest Version: 5` with `10.255.10.21` (`On (Both)` ISE Reflector) and `10.255.44.10` (`On (Speaker)` branch), while `show cts sxp sgt-map domain CORP_DOMAIN` preserves clean `Peer-Sequence` loop tracking inside `CORP_DOMAIN`.',
      comparisonTable: {
        title: 'SXP Protocol Evolution: SXPv1–v3 vs SXPv4 vs SXPv5',
        headers: ['Feature', 'SXPv1 / v2 / v3', 'SXPv4', 'SXPv5'],
        rows: [
          ['Connection Direction', 'Unidirectional per TCP session', 'Bidirectional (`both`) over single TCP/64999', 'Bidirectional (`both`) + Domain multiplexing'],
          ['Loop Prevention', 'None (manual topology discipline)', 'Node-ID `Peer-Sequence` path vector', 'Node-ID `Peer-Sequence` path vector'],
          ['Subnet-to-SGT Support', 'Expanded `/24` into 254 `/32` entries (bloated!)', 'Compact subnet prefix exchange (v3/v4)', 'Compact subnet prefix exchange'],
          ['Multi-VRF Overlap', 'Collides in single global SXP table', 'Collides unless separate VRF workarounds', 'Native **SXP Domains** isolating overlapping VRFs']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SXP connection oscillates between `PendingOn` and `Off` with `%CTS-3-SXP_CONN_RESET` across a campus firewall',
          causes: [
            'Firewall permits `TCP/64999` only in one direction, or `cts sxp default source-ip` mismatches the peer IP configured on the remote SXP neighbor.',
            'SXP `password` mismatch or NAT translating TCP/64999 source IPs.'
          ],
          resolution: [
            'Run `show cts sxp connections detail` to inspect `Peer_IP`, `Source_IP`, and exact disconnect reason.',
            'Confirm bidirectional `TCP/64999` (non-NAT) between both explicit `cts sxp default source-ip` Loopback IPs and verify identical passwords.'
          ]
        },
        {
          symptom: 'Branch Catalyst 9200 stops learning new SXP server bindings (`%CTS-4-SXP_DB_FULL` or missing DC IPs in `sgt-map`)',
          causes: [
            'Unfiltered `mode local both` SXP Reflector flooded 30,000+ user workstation `/32` bindings onto the small branch switch, overflowing its IP-SGT capacity.',
            'An older `SXPv2` peer expanded large `/20` subnets into individual `/32` host bindings.'
          ],
          resolution: [
            'Inspect `show cts sxp sgt-map` binding counts and upgrade any `v2` peers to `v4`/`v5`.',
            'Implement **SXP Filters** (`ISE SXP Filter` or IOS-XE filtering) so branch switches receive strictly DC/Server SGT bindings (`< 1,000` entries) rather than every campus workstation.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does `SXPv4` prevent infinite IP-to-SGT binding loops inside redundant dual-core SXP topologies where legacy `SXPv1/v2` could melt down?',
          a: 'Every `SXPv4` binding update carries a BGP-like `Peer-Sequence` list of SXP `Node-ID`s traversed so far. When a switch receives an SXP update whose `Peer-Sequence` already contains its own `cts sxp node-id`, it immediately drops that update—eliminating SXP control-plane loops automatically.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact enterprise multi-tenancy bug does `SXPv5` solve that `SXPv4` cannot handle natively?',
          a: '`SXPv4` places all learned IP-to-SGT bindings into one shared global SXP table, so if `VRF_CORP` and `VRF_PARTNER` both assign `10.10.10.50`, their SGTs overwrite each other! `SXPv5` introduces **SXP Domains** (`cts sxp domain <name>`), tagging updates with a Domain ID mapped per VRF so overlapping IPs coexist cleanly across one SXP infrastructure.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must a 500-switch enterprise NEVER configure unfiltered full-mesh `SXP` flooding every campus `/32` workstation IP down to branch Catalyst 9200 access switches?',
          a: 'First, 500 full-mesh TCP/64999 sessions create an unmanageable operational topology (`N*(N-1)/2`); second, flooding 50,000+ `/32` bindings overflows Catalyst 9200 hardware IP-SGT tables (`~1K–4K`), causing critical server mappings to drop silently! Use Hub-and-Spoke ISE/C9500 SXP Reflectors with **SXP Filters** exporting only Destination Server/Infrastructure prefixes to branches.',
          difficulty: 'Senior'
        },
        {
          q: 'What role does `cts sxp reconciliation period 120` (Delete-Hold-Down) play during a brief SXP TCP/64999 control-plane flap?',
          a: 'Instead of purging all learned SXP IP-SGT bindings the millisecond a TCP/64999 socket resets (which would turn known servers into `SGT 0 Unknown` and drop traffic via SGACLs!), IOS-XE freezes the existing SXP entries for the `reconciliation period` (`120s`) while attempting TCP reconnect—replacing only changed bindings once SXP re-syncs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build an SXPv5 Domain-Isolated Hub-and-Spoke Reflector & Verify Loop Guard',
        objectives: [
          'Configure `SXPv5` `cts sxp domain` peering between a Catalyst core and ISE SXP node.',
          'Observe `Peer-Sequence` loop prevention and `Delete-Hold-Down` behavior across a simulated flap.'
        ],
        steps: [
          'Enable `cts sxp enable`, set `cts sxp node-id`, define `cts sxp domain CORP_DOMAIN` bound to `vrf CORP_VRF`, and peer `mode local both` with ISE.',
          'Verify `show cts sxp connections brief` confirms `Highest Version: 5` and `On (Both)`.',
          'Check `show cts sxp sgt-map domain CORP_DOMAIN` to verify `Peer-Sequence` tags, then test a brief loopback ACL drop on `TCP/64999` and verify bindings persist cleanly inside the `120s` reconciliation window.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9000 TrustSec Configuration Guide — Security Group ACL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 15. trustsec-sgacl-policy-matrix-tcam
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'trustsec-sgacl-policy-matrix-tcam',
      title: 'TrustSec SGACL Policy Matrix Design, Cell Semantics & Catalyst 9000 TCAM Tuning',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect scalable ISE TrustSec 2D matrices (`Source SGT x Destination SGT`)—understanding destination-driven SGACL downloads, L2 intra-VLAN `vlan-list` enforcement vs L3 SVIs, and preventing Security ACL TCAM exhaustion across Catalyst 9200/9300/9500 ASICs.',
      tags: ['IOS-XE 17.15', 'ISE 3.4', 'TrustSec', 'SGACL', 'TCAM', 'UADP', 'DefCon Matrix'],
      overview:
        'While an ISE TrustSec Policy Matrix looks like a clean 2D spreadsheet (`Source SGT` rows by `Destination SGT` columns), under the hood Catalyst switches enforce it via hardware **Security Group ACLs (`SGACLs`)** programmed directly into UADP / Silicon One Security ACL TCAM slices. Because switches only download SGACLs for **Destination SGTs that actually exist locally** on that switch (or on egress), understanding how ISE compiles matrix cells (`Permit IP`, `Deny IP`, custom L3/L4 `SGACL`s, `Default Catch-All`, and emergency `DefCon` multi-matrices), why `cts role-based enforcement vlan-list` is mandatory for L2 intra-VLAN east-west blocking, and how shared UADP TCAM slices exhaust under large matrices separates resilient Zero-Trust deployments from outage-prone designs.',
      keyConcepts: [
        {
          term: 'Destination-Driven SGACL Policy Download (Pull-On-Demand)',
          detail:
            'A Catalyst 9300 access switch does NOT download every cell in a 50x50 ISE matrix! When an endpoint assigned `Destination SGT 30` connects locally (or via local SVI/SXP), the switch queries ISE via RADIUS for *only* the SGACL policy column targeting `Dst SGT 30` (`show cts role-based permissions to 30`).'
        },
        {
          term: 'L3 Routed Enforcement vs L2 Intra-VLAN (`vlan-list`) Enforcement',
          detail:
            '`cts role-based enforcement` globally enables SGACLs on L3 routed interfaces/SVIs only! Traffic between two hosts in the *same* VLAN (`10.10.10.20 -> 10.10.10.25`) bypasses L3 SVIs and will NOT hit SGACLs unless `cts role-based enforcement vlan-list <vlans>` is explicitly configured!'
        },
        {
          term: 'Shared Security ACL TCAM (`dACLs` + `VACLs` + `RACLs` + `SGACLs`)',
          detail:
            'On Catalyst 9200/9300 UADP ASICs, `SGACL` entries compete in the *exact same* Security ACL TCAM region as `dACLs`, interface `RACLs`, and `VACLs`! Furthermore, L4 `range`/`neq` operators and redundant matrix cells multiply TCAM VMR (`Value-Mask-Result`) consumption exponentially.'
        },
        {
          term: 'Matrix Precedence, `Default` Rule (`ANY -> ANY`) & `DefCon` Emergency Matrices',
          detail:
            'If a specific `(Src SGT, Dst SGT)` cell is unconfigured, IOS-XE evaluates the matrix `Default` rule (`Permit IP` during brownfield staging, `Deny IP` in strict zero-trust). ISE 3.x **Multi-Matrix (`DefCon`)** lets SecOps activate a pre-staged containment matrix globally via one click during active ransomware outbreaks!'
        },
        {
          term: '`cts role-based monitor` Mode & Hardware Hit Counters',
          detail:
            'Enabling `cts role-based monitor` (or Monitor Mode per matrix cell in ISE) evaluates SGACL rules in hardware and increments `show cts role-based counters` (`Monitor` column) + syslog audit records *without dropping packets*—essential before flipping `Deny IP` live.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace an egress packet on Catalyst 9300/9500: Ingress assigns `Src SGT` (via 802.1X/MAB/CMD/`sgt-map`), carries it across the switch/fabric to the egress switch/port, where egress lookup determines `Dst SGT` from the local `sgt-map` table and keys the hardware TCAM lookup on `(Src SGT, Dst SGT, L3/L4 header)`. Notice why SGTs save massive TCAM compared to IP ACLs: adding 5,000 new employee laptops (`Src SGT 16`) adds **ZERO** new SGACL TCAM lines (`16 -> 30` remains a single policy rule!), whereas IP ACLs/dACLs grow linearly with every IP subnet or user.',
        'Preconditions: Verify `cts role-based permissions` downloads cleanly from ISE (`PAC` active), verify which VLANs require L2 intra-VLAN micro-segmentation (`cts role-based enforcement vlan-list`), and check baseline `show platform hardware fed switch active fwd-asic resource tcam utilization` before introducing dense multi-line L4 SGACLs.',
        'Platform Limits: **Catalyst 9200** (`UADP 2.0 Mini`) typically caps Security ACL TCAM around `~1.5K–3K` VMR entries (`~1K` IPv4 ingress/egress combined depending on `sdm prefer`); **Catalyst 9300** (`UADP 2.0`) provides `~5K–18K` Security ACL TCAM entries (`sdm prefer` `access`/`nat`/`custom` tuned); **Catalyst 9500X / 9600X** (`Silicon One Q200`) moves massive lookup scale into HBM/large TCAM banks (`64K–128K+` scale). Never deploy a 40x40 matrix with 20-line L4 SGACLs on Catalyst 9200 switches!',
        'Operational Risk Warning: Changing the ISE TrustSec Matrix `Default` rule from `Permit IP` to `Deny IP` before verifying every infrastructure `(Src, Dst)` pair (`SGT 2`, DNS, DHCP, NTP, ISE, AD, Backup) causes immediate enterprise-wide blackouts across every enforcing switch.',
        'Deterministic Rollback: Remove `cts role-based enforcement vlan-list <vlan>` or disable global `cts role-based enforcement` (or switch ISE cell back to `Permit IP` + `cts refresh policy`) to immediately restore cleartext/unfiltered forwarding while preserving SGT tagging.'
      ],
      cliConfigs: [
        {
          title: 'Staged SGACL Enforcement (Monitor -> Enforce + L2 VLAN List + TCAM Check)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Global & Intra-VLAN L2 SGACL Enforcement ===
cts role-based enforcement
cts role-based enforcement vlan-list 10,20,40
!
! === 2. Optional Switch-Level Monitor Mode Before Hard Drop ===
! (Note: On IOS-XE, per-cell Monitor Mode in ISE or global 'cts role-based monitor')
! cts role-based monitor all
!
! === 3. Targeted Refresh & Hardware TCAM Baseline ===
! exec: cts refresh policy
show platform hardware fed switch active fwd-asic resource tcam utilization`
        },
        {
          title: 'Verifying Downloaded SGACLs, Hardware Counters & TCAM Slice Free Space',
          platform: 'Cisco IOS-XE 17.15',
          code: `show cts role-based permissions
show cts role-based counters
show platform hardware fed switch active fwd-asic resource tcam utilization
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show cts role-based permissions
! IPv4 Role-based permissions from group 16:Employees to group 30:PCI_Servers:
!   SGACL_ALLOW_HTTPS_ONLY-01
!     permit tcp dst eq 443
!     deny ip log
! IPv4 Role-based permissions default:
!   Permit IP-00
!
! C9300-IDF1# show cts role-based counters
! From   To     SW-Denied   HW-Denied   SW-Permitted   HW-Permitted
! 16     30     0           14          0              8942
! *      *      0           0           0              210400
!
! C9300-IDF1# show platform hardware fed switch active fwd-asic resource tcam utilization
! Table                              Max Values     Used Values
! Security ACL Ipv4 Ingress          5120           412
! Security ACL Ipv4 Egress           5120           688`
        }
      ],
      expected:
        'Simulated evidence: `show cts role-based permissions` confirms `SGACL_ALLOW_HTTPS_ONLY-01` (`permit tcp dst eq 443`, `deny ip log`) downloaded for `16 -> 30`, `show cts role-based counters` verifies hardware `HW-Denied: 14` / `HW-Permitted: 8942`, and `tcam utilization` proves healthy egress Security ACL headroom (`688 / 5120`).',
      comparisonTable: {
        title: 'SGACL vs dACL Scaling & Catalyst 9000 TCAM Footprint',
        headers: ['Metric', 'Traditional ISE `dACL` (Ingress)', 'TrustSec `SGACL` (Egress)', 'Catalyst 9200 vs 9300 vs 9500X'],
        rows: [
          ['TCAM Growth Dimension', 'Per-endpoint session * ACE count', 'Per unique local `(Src, Dst SGT)` pair * ACE count', 'C9200 (~1.5K–3K) fills fast; C9300 (~5K–18K); C9500X (Q200 HBM/massive)'],
          ['Intra-VLAN Isolation', 'Blocks east-west L2 only if host uses L3 or VACL/PVLAN', 'Blocks L2 east-west in hardware via `vlan-list`', 'UADP enforces `vlan-list` at line rate'],
          ['Change Agility', 'Requires CoA across thousands of sessions', 'Single ISE Matrix edit -> `GenID` + `cts refresh policy`', 'Zero session drops during matrix edits']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two laptops in VLAN 40 (`SGT 40` IoT -> `SGT 40` IoT, or `SGT 16` -> `SGT 40`) continue pinging freely despite a `Deny IP` SGACL cell in ISE',
          causes: [
            '`cts role-based enforcement vlan-list 40` was never configured on the switch, so intra-VLAN L2 bridged frames bypass SGACL checks.',
            'Or the destination device is still classified as `SGT 0` (`Unknown`) while the `Default` matrix rule is `Permit IP`.'
          ],
          resolution: [
            'Run `show cts role-based permissions` and `show running-config | include role-based enforcement` to confirm `vlan-list 40` is active.',
            'Verify both endpoints resolve to expected SGTs in `show cts role-based sgt-map all` rather than `0` (`Unknown`).'
          ]
        },
        {
          symptom: 'Catalyst 9300 logs `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` or `%FED_PM-3-TCAM_FULL` after expanding the ISE SGACL matrix',
          causes: [
            'Security ACL Egress TCAM (`5120` max on standard SDM) filled up due to combining hundreds of `dACLs` + verbose L4 `range` SGACLs across many `(Src, Dst)` cells.',
            'Every `port range` or `neq` rule inside an SGACL expands into multiple TCAM VMR hardware masks.'
          ],
          resolution: [
            'Inspect `show platform hardware fed switch active fwd-asic resource tcam utilization` immediately.',
            'Consolidate SGT roles (keep `15–30` clean enterprise SGTs instead of `200`!), eliminate `range` operators inside SGACLs, and offload broad user-to-internet policies from SGACL to perimeter NGFWs.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a Catalyst 9300 access switch download only a tiny fraction of a 40x40 ISE TrustSec SGACL matrix rather than all 1,600 cells?',
          a: 'TrustSec SGACL downloads are **destination-driven and pull-on-demand**. An access switch only asks ISE for policies where the **Destination SGT** corresponds to endpoints/subnets locally connected to (or reachable behind) that specific switch—eliminating irrelevant server-to-server rules from edge closets and preserving TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can `cts role-based enforcement` block traffic cleanly across two different VLANs (`VLAN 10 -> VLAN 30`) while completely failing to block unauthorized flows between two devices on the SAME VLAN (`VLAN 40`)?',
          a: 'Global `cts role-based enforcement` enables SGACL evaluation strictly on **Layer 3 routed** forwarding paths (SVIs/routed ports). Same-VLAN Layer 2 switched frames never traverse an L3 SVI, so IOS-XE skips SGACL evaluation unless you explicitly configure `cts role-based enforcement vlan-list <vlan-ids>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do Security ACL TCAM limits differ sharply between Catalyst 9200, Catalyst 9300, and Catalyst 9500X (`Q200`) when deploying large SGACL matrices?',
          a: 'Catalyst 9200 (`UADP 2.0 Mini`) allocates much smaller hardware Security ACL TCAM (`~1.5K–3K` VMR entries shared across dACLs, RACLs, VACLs, and SGACLs), whereas Catalyst 9300 (`UADP 2.0/2.0sec`) scales to `~5K–18K` depending on `sdm prefer`, and Catalyst 9500X (`Silicon One Q200`) leverages high-capacity on-chip/HBM-backed policy tables (`64K+`). Large multi-tenant matrices must NEVER be pushed unfiltered onto C9200 closets.',
          difficulty: 'Principal'
        },
        {
          q: 'How does ISE’s **Multi-Matrix (`DefCon`)** feature accelerate incident response during an active campus ransomware outbreak?',
          a: 'Instead of manually editing dozens of SGACL cells under stress during an incident, architects pre-build a `DefCon` emergency matrix in ISE (e.g., blocking SMB `445`, RDP `3389`, and WinRM between workstations and servers while preserving core management). Activating the `DefCon` matrix increments policy generation and pushes emergency hardware containment across switches in seconds.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Intra-VLAN + L3 SGACLs & Measure Catalyst 9300 TCAM Utilization',
        objectives: [
          'Observe intra-VLAN traffic bypassing global `cts role-based enforcement` until `vlan-list` is added.',
          'Capture `show cts role-based counters` and `tcam utilization` before and after SGACL enforcement.'
        ],
        steps: [
          'Assign `SGT 16` and `SGT 30` to two test ports on VLAN 40 with `cts role-based enforcement` enabled globally (WITHOUT `vlan-list 40`) and an ISE `16 -> 30` `SGACL_ALLOW_HTTPS_ONLY` rule.',
          'Confirm ICMP still succeeds within VLAN 40; then add `cts role-based enforcement vlan-list 40` and verify `HW-Denied` counters increment on ICMP while TCP/443 passes (`HW-Permitted`).',
          'Record `show platform hardware fed switch active fwd-asic resource tcam utilization` before and after `cts refresh policy`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9000 TrustSec Configuration Guide — Security Group ACL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 16. trustsec-ngfw-sda-interoperability
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'trustsec-ngfw-sda-interoperability',
      title: 'TrustSec Cross-Domain Interop: Palo Alto/FTD NGFW Integration, pxGrid & SD-Access Boundary',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Preserve SGT identity across heterogeneous enforcement silos—integrating Cisco ISE pxGrid and SXP Listeners into Palo Alto NGFW / Cisco FTD security rules and bridging inline CMD vs border VXLAN SGT handoffs cleanly.',
      tags: ['IOS-XE 17.15', 'ISE 3.4', 'TrustSec', 'pxGrid', 'SXP', 'Palo Alto NGFW', 'Cisco FTD', 'Interop'],
      overview:
        'Campus switches alone cannot inspect encrypted TLS payloads, enforce stateful App-ID / IPS threat signatures, or apply L7 firewall rules between campus users and data center tiers. Bridging TrustSec SGTs across **Cisco Firepower/FTD** and **Palo Alto PAN-OS NGFWs**—as well as handing off SGTs at campus-to-core or fabric-to-classic Catalyst borders—keeps policy intent identity-based (`Employees -> ERP_DB`) end-to-end instead of breaking back into brittle IP subnet rules at the firewall boundary. Choosing cleanly between **ISE pxGrid 2.0 (`WebSocket/STOMP`)**, **SXP (`TCP/64999`)**, and **Inline CMD (`0x8909`)** determines scalability, failure modes, and VRF isolation across mixed-vendor security borders.',
      keyConcepts: [
        {
          term: 'Cisco FTD / FMC Integration (pxGrid vs SXP vs Inline CMD)',
          detail:
            'Cisco Firepower Management Center (`FMC`) subscribes to ISE **pxGrid 2.0** (`TCP/8910`) or receives **SXP (`TCP/64999`)** mappings directly on FTD data/management planes (plus selective Inline `0x8909` CMD parsing on supported FTD interfaces), allowing Access Control Policies to match `Security Group Tag (SGT)` objects alongside App-ID/Snort IPS.'
        },
        {
          term: 'Palo Alto PAN-OS Integration (ISE pxGrid Plugin / Panorama DAG + SXP)',
          detail:
            'Palo Alto NGFWs do NOT parse raw Cisco `0x8909` CMD Ethernet headers inline—`no propagate sgt` MUST be set on Catalyst trunks facing PAN-OS! Instead, Panorama / PAN-OS consumes IP-to-SGT mappings via **ISE pxGrid** (pushing SGT tags into Dynamic Address Groups / `DAG`s) or an **SXP-to-DAG bridge** so PAN-OS rules enforce SGT groups with full App-ID.'
        },
        {
          term: 'Stateless Switch SGACL vs Stateful NGFW L7 Enforcement Boundary',
          detail:
            'Catalyst 9300/9500 SGACLs are **stateless L3/L4 TCAM filters** (no TCP state tracking, no App-ID, no TLS decryption/IPS). Keep switches enforcing coarse macro-isolation (`IoT -> Corp Deny`, `User -> Server Port`) while letting NGFWs consume SGTs via pxGrid/SXP for stateful deep inspection across VRF/DC boundaries!'
        },
        {
          term: 'Campus-to-Classic / Border SGT Handoff (Inline CMD <-> VXLAN/SXP)',
          detail:
            'At a campus border switch (e.g., Catalyst 9500/9600 connecting an inline-CMD/SXP campus core to a non-CMD DC core or firewall transit), the border translates incoming CMD or fabric SGTs into **SXP updates** exported toward DC switches/NGFWs—and stamps static/SXP SGTs onto return traffic entering the campus.'
        },
        {
          term: 'SNAT / Proxy Trap Breaking Downstream SGT Attribution',
          detail:
            'If an inline load balancer or firewall performs **Source NAT (`SNAT`)** before traffic enters an SXP-only TrustSec switch, the original client IP vanishes behind the SNAT pool IP—collapsing all user SGT attribution into the load balancer’s single SGT unless Inline CMD or XFF/pxGrid awareness sits *upstream* of SNAT!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace a campus laptop (`SGT 16`, `10.10.20.45`) crossing a Catalyst 9500 Core (`CMD`) -> Palo Alto PA-3400 NGFW -> Data Center Server (`SGT 30`, `10.100.20.10`): Because PAN-OS cannot understand Ethernet `0x8909` CMD, the C9500 trunk facing the firewall MUST run `no propagate sgt` (or zero `cts manual`), preventing frame drops. Meanwhile, **ISE pxGrid** (or an SXP listener feeding Panorama DAG) distributes `10.10.20.45 -> SGT_16_Employees` and `10.100.20.10 -> SGT_30_ERP` to the firewall so PAN-OS enforces stateful App-ID `ssl` + IPS between `DAG_SGT_16` and `DAG_SGT_30` without tracking static user IPs.',
        'Preconditions: Before linking NGFWs to ISE pxGrid, ensure ISE pxGrid Persona (`pxGrid Services` enabled on 2 redundant PSN/pxGrid nodes) uses trusted enterprise CA certificates (`pxGrid` + `System` certs valid), approve the NGFW/FMC client inside ISE pxGrid Services, and verify `TCP/8910` (pxGrid) or `TCP/64999` (SXP) reachability.',
        'Platform Limits: `pxGrid` scales far better than direct point-to-point SXP for NGFW Dynamic Address Groups (`100K+` sessions via ISE pub-sub WebSockets without chewing switch SXP tables), whereas `PAN-OS` hardware models enforce strict max `Dynamic Address Group (DAG)` registered-IP caps per firewall SKU (`e.g. 5K–50K+` IPs—check `show object registered-ip` limits!). Also, FTD inline `0x8909` CMD support applies only to specific interface modes/subinterfaces—verify FTD release matrix before turning on `cts manual` toward FTD!',
        'Operational Risk Warning: Accidentally leaving `cts manual` with `propagate sgt` enabled on a Catalyst 9500 port wired to a Palo Alto NGFW (or F5 BIG-IP ADC) injects `0x8909` Ethernet shims that the firewall drops as malformed L2 frames—causing immediate 100% north-south outage for that VRF/transit VLAN!',
        'Deterministic Rollback: If a pxGrid sync stall drops DAG/SGT mappings on an NGFW (causing SGT-based firewall rules to stop matching!), maintain a temporary parallel subnet-based shadow rule or fall back to static subnet `sgt-map` bindings while restarting the pxGrid subscriber / SXP session cleanly.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500 Border SXP Export to NGFW & Safe Non-CMD Firewall Transit',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border)',
          code: `! === 1. Firewall Transit Link: Disable Inline 0x8909 Propagation! ===
interface TenGigabitEthernet1/0/24
 description TO-PALO-ALTO-NGFW-TRANSIT
 no switchport
 ip address 10.254.99.1 255.255.255.254
 ! Tag return traffic from firewall subnet if needed, NEVER send 0x8909 to PAN-OS
 cts manual
  policy static sgt 50
  no propagate sgt
!
! === 2. Export Campus IP-SGT Bindings via SXP (or Use ISE pxGrid Direct) ===
cts sxp enable
cts sxp default source-ip 10.255.0.11
! Export filtered campus bindings toward Cisco FTD / SXP Consumer
cts sxp connection peer 10.255.10.60 password default mode local speaker hold-time 120 180`
        },
        {
          title: 'Verifying Border SGT Handoff, Non-Propagation & SXP Export State',
          platform: 'Cisco IOS-XE 17.15',
          code: `show cts interface TenGigabitEthernet1/0/24
show cts sxp connections brief
show cts role-based sgt-map vrf CORP_VRF
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9500-BORDER# show cts interface TenGigabitEthernet1/0/24
! Interface TenGigabitEthernet1/0/24:
!   CTS is enabled, mode: MANUAL
!   Propagate SGT: Disabled
!   CTS Manual Policy:
!     Static SGT: 50 (Untrusted)
!
! C9500-BORDER# show cts role-based sgt-map vrf CORP_VRF
! IP Address              SGT     Source
! 10.10.20.45/32          16      SXP (Learned from C9300-IDF1)
! 10.100.20.10/32         30      CLI (DC Subnet Map)`
        }
      ],
      expected:
        'Simulated evidence: `show cts interface TenGigabitEthernet1/0/24` verifies `Propagate SGT: Disabled` (`no propagate sgt`) protecting the Palo Alto NGFW transit from `0x8909` drops, while `show cts role-based sgt-map vrf CORP_VRF` maintains clean `SGT 16` and `SGT 30` bindings exported out-of-band via SXP/pxGrid.',
      comparisonTable: {
        title: 'Cross-Domain TrustSec Integration: ISE pxGrid vs SXP vs Inline CMD',
        headers: ['Integration Mechanism', 'Supported Targets', 'Payload / Protocol', 'Architectural Boundary'],
        rows: [
          ['Cisco ISE **pxGrid 2.0**', 'Palo Alto Panorama/PAN-OS, Cisco FMC/FTD, SIEM/SOAR', 'TLS WebSocket/STOMP (`TCP/8910`) pub-sub', 'Best scale for NGFW DAGs & rich user/posture metadata; zero switch SXP load'],
          ['TrustSec **SXP (`TCP/64999`)**', 'Cisco FTD, Catalyst/IOS-XE borders, C9800 WLC', 'TCP/64999 IP-SGT control plane', 'Bridges IP-SGT across non-CMD L3 hops; watch peer binding table caps'],
          ['Inline **CMD (`0x8909`)**', 'Catalyst 9K switches, selective FTD interfaces', '8-byte L2 Ethernet header', 'Line-rate campus fabric only; NEVER send to Palo Alto/F5/legacy L2 hops']
        ]
      },
      troubleshooting: [
        {
          symptom: 'North-south campus traffic to the Data Center drops 100% the instant TrustSec `cts manual` is enabled on the Catalyst 9500 firewall transit trunk',
          causes: [
            'Catalyst 9500 is transmitting Ethernet `0x8909` CMD shims toward a Palo Alto / Check Point / FortiGate NGFW that discards unknown EtherTypes.',
            '`no propagate sgt` was omitted on the firewall-facing `cts manual` interface.'
          ],
          resolution: [
            'Immediately verify `show cts interface <fw-if>` and add `no propagate sgt` (or remove `cts manual` on that transit link).',
            'Deliver user IP-to-SGT mappings to the NGFW out-of-band via **ISE pxGrid** or SXP instead of inline L2 headers.'
          ]
        },
        {
          symptom: 'An NGFW rule matching `SGT_16_Employees` stops matching newly logged-on wireless/wired users while existing users still work',
          causes: [
            'ISE pxGrid client certificate expired or pxGrid secondary persona failed over without Panorama/FMC re-subscribing to the active pxGrid node.',
            'Registered-IP / DAG limit on the firewall SKU was reached, or a downstream SNAT appliance hid the client IP.'
          ],
          resolution: [
            'Inspect ISE `Administration -> pxGrid Services` client status (Online/Approved) and test pxGrid subscriber certificate validity.',
            'Confirm NGFW Dynamic Address Group registered-IP utilization and verify no SNAT appliance sits between endpoints and the NGFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must you configure `no propagate sgt` on a Catalyst 9500 `cts manual` uplink connecting to a Palo Alto NGFW—and how does Palo Alto still enforce policies using Cisco SGTs?',
          a: 'Palo Alto PAN-OS does not decode Ethernet `0x8909` Cisco MetaData (`CMD`) headers inline and will drop CMD-tagged frames at ingress. Setting `no propagate sgt` keeps standard Ethernet `0x0800`/`0x8100` frames on the wire, while Palo Alto Panorama/PAN-OS subscribes to **Cisco ISE pxGrid 2.0** (or SXP integration) to dynamically populate SGT-mapped Dynamic Address Groups (`DAG`s) in PAN-OS security policies.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do Enterprise Architects pair Catalyst 9000 switch **SGACLs** with **NGFW SGT-aware rules** rather than relying solely on switch SGACLs for all East-West segmentation?',
          a: 'Catalyst 9000 SGACLs are **stateless L3/L4 TCAM filters**—they cannot inspect application payloads (`App-ID`), decrypt TLS, run IPS signatures, or track stateful TCP flags (`established` workarounds aside). Switches enforce line-rate macro-isolation (`IoT -> Corp Deny`), while NGFWs consume SGTs via pxGrid/SXP to enforce stateful L7 threat inspection across high-value DC zones.',
          difficulty: 'Senior'
        },
        {
          q: 'How does inserting an F5 Load Balancer or NAT gateway using **Source NAT (`SNAT AutoMap`)** between campus users and a TrustSec-enforcing Data Center break SXP-based SGT security?',
          a: 'SXP maps **IP address -> SGT**. When F5 SNAT overwrites 50 different user IPs (`SGT 16`, `SGT 22`, `SGT 99`) with a single shared F5 SNAT pool IP (`10.100.5.5`), every downstream switch/firewall inspecting `10.100.5.5` resolves only ONE SGT (or `Unknown 0`), destroying per-user identity differentiation!',
          difficulty: 'Principal'
        },
        {
          q: 'Compare **Cisco ISE pxGrid 2.0** vs direct **SXP (`TCP/64999`)** when feeding IP-to-SGT identity into external security platforms.',
          a: '`SXP` only transports raw `(IP/Prefix, SGT, VRF Domain)` tuples over TCP/64999—ideal for Cisco switches and WLCs. `pxGrid 2.0` (`TLS/8910` WebSocket/STOMP) delivers SGTs *alongside* rich endpoint context (username, AD group, profiling OS, MDM compliance, posture, MAC) and decouples third-party NGFWs/SIEMs from switch-level SXP tables.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Non-CMD NGFW Transit Boundary & Verify SXP/pxGrid SGT Mapping',
        objectives: [
          'Verify `no propagate sgt` suppresses `0x8909` frames on a Catalyst border transit interface.',
          'Validate VRF-scoped IP-SGT mappings ready for SXP/pxGrid consumption.'
        ],
        steps: [
          'Configure `TenGigabitEthernet1/0/24` on a lab Catalyst 9500 with `cts manual` -> `policy static sgt 50` and `no propagate sgt`.',
          'Confirm `show cts interface TenGigabitEthernet1/0/24` outputs `Propagate SGT: Disabled` and validate normal L3 ping/HTTP transit across a simulated non-CTS router/firewall.',
          'Run `show cts role-based sgt-map vrf CORP_VRF` and verify campus dynamic SGTs appear cleanly for export via `cts sxp connection` or ISE pxGrid.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Admin Guide — Cisco pxGrid',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_pxgrid.html'
        },
        {
          label: 'Cisco Catalyst 9000 TrustSec Configuration Guide — Security Group ACL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 17. trustsec-deployment-readiness-audit
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'trustsec-deployment-readiness-audit',
      title: 'TrustSec Brownfield Readiness Audit: Monitor Mode, Unknown-SGT Elimination & Rollback',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute a zero-outage brownfield TrustSec rollout—eliminating `SGT 0 (Unknown)` infrastructure blind spots (AD/DNS/DHCP/NTP/Backup), validating hardware SGACL counters in Monitor Mode, and enforcing staged cell cutover gates.',
      tags: ['IOS-XE 17.15', 'ISE 3.4', 'TrustSec', 'Readiness Audit', 'Monitor Mode', 'Unknown SGT 0', 'SGACL'],
      overview:
        'The #1 cause of TrustSec rollback horror stories is activating SGACL `Deny` cells or flipping the Matrix `Default` rule before eliminating **`SGT 0 (Unknown)`** across core infrastructure and return paths. If an SVI gateway, NTP server, DHCP relay, monitoring poller, or remote WAN branch lacks an SGT classification on the enforcing switch, its packets carry `SGT 0`—and the moment `0 -> Corp` or `Corp -> 0` switches from `Permit` to `Deny`, production applications evaporate silently! A disciplined **TrustSec Readiness Audit** isolates every `SGT 0` flow in hardware (`cts role-based monitor` + `show cts role-based counters`), statically classifies infrastructure tiers first, stages high-confidence IoT/Guest denies while keeping `Default Catch-All = Permit`, and enforces deterministic cutover gates.',
      keyConcepts: [
        {
          term: '`SGT 0 (Unknown)` Elimination Audit (Infrastructure First)',
          detail:
            'Every unmapped subnet, router loopback, DNS/DHCP server, AD Domain Controller, SolarWinds/telemetry poller, and backup target evaluates as `SGT 0`. Before touching SGACL enforcement, map 100% of infrastructure IP blocks via `sgt-map`, `cts manual`, or SXP until `from 0` / `to 0` hardware counters stop recording legitimate infrastructure traffic!'
        },
        {
          term: 'Staged `Monitor Mode` Cell Evaluation (`cts role-based monitor` & ISE Cell Toggle)',
          detail:
            'ISE allows enabling **Monitor Mode** per matrix cell (or `cts role-based monitor` on switches), compiling the exact SGACL rules in hardware (`HW-Permitted` / `Monitor` hits + syslog `%CTS-6-RBACL_AUDIT`) while forwarding every packet normally—exposing missing application ports (`RPC`, `WMI`, `SMB`, `NFS`) before blocking them.'
        },
        {
          term: 'Asymmetric Return-Path `SGT 0` Trap',
          detail:
            'Even if `Corp_User (SGT 16) -> App_Server (SGT 30)` permits TCP `443`, return `SYN-ACK` packets from `App_Server` require `(Src 30 -> Dst 16)` permitted! If an asymmetric core/WAN hop strips `0x8909` or drops an SXP binding, return traffic arrives as `SGT 0 -> SGT 16` and fails silently.'
        },
        {
          term: 'Quantitative Cutover Sequence (High-Confidence Denies First)',
          detail:
            'Never lock down `Default (ANY -> ANY) = Deny IP` on Day 1. Phase 1 enforces explicit blocks on high-risk cells (`Guest -> Corp/OT = Deny`, `IoT_Cameras -> Corp_Users = Deny`) with `Default = Permit`; Phase 2 tightens `Corp -> PCI/OT` via Monitor -> Enforce; Phase 3 restricts `SGT 0` only after 30 days of zero legitimate `SGT 0` hits.'
        },
        {
          term: 'Multi-Switch Policy Sync Verification (`GenID` & `cts refresh policy`)',
          detail:
            'Before closing a change window, verify every enforcing Catalyst switch shares the exact same SGACL generation (`show cts role-based permissions` + `show cts environment-data`), ensuring no switch enforces stale rules from an expired PAC cache.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In TrustSec hardware, **Monitor Mode** (`cts role-based monitor` or ISE per-cell Monitor toggle) solves the hardest problem in brownfield segmentation: proving *what will break* at line rate without software CPU punts or Packet Capture blind spots. When `HW-Denied` counters stay `0` (or Monitor counters match only known unauthorized port scans) across two full business-month-end cycles, the architect has empirical hardware proof to flip that specific matrix cell from `Monitor` to `Enforce`.',
        'Preconditions: Document all shared-service subnets (AD/DNS/DHCP/ISE/SIEM/Backup/Patching), confirm 100% `PAC` and `sgt-map` health across every enforcing switch, and capture baseline `show cts role-based counters` prior to enabling Monitor Mode on target cells.',
        'Platform Limits: Beware enabling `log` on high-volume `deny ip log` SGACL entries on Catalyst 9200/9300 during an active port scan or worm event—logging SGACL hits punts matched packets/notifications to CPU (`FED -> IOSd`), which can elevate CPU load (`system-cpp-police-acl-log`)! Rate-limit `logging` or keep `log` strictly on targeted pilot cells.',
        'Operational Risk Warning: Flipping `Unknown (SGT 0)` -> `Corp` to `Deny IP` while even ONE remote VPN concentrator pool, SD-WAN branch SVI, or DHCP helper address remains unmapped silently blocks remote workers and DHCP renewals campus-wide.',
        'Deterministic Rollback: Keep a single-click "Emergency Rollback" matrix cell/script ready: change the newly enforced cell back to `Permit IP` (or `Monitor`) in ISE and run `cts refresh policy` (or remove `cts role-based enforcement` / `vlan-list` directly on affected switches for sub-second restoration).'
      ],
      cliConfigs: [
        {
          title: 'Brownfield Unknown-SGT Elimination & Staged Monitor-to-Enforce Baseline',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Explicitly Classify Infrastructure Before Any Enforcement ===
! AD / DNS / DHCP / NTP / ISE Core -> SGT 5 (Shared_Infra)
cts role-based sgt-map 10.255.10.0/24 sgt 5
! Remote VPN / SD-WAN Pools -> SGT 18 (Remote_Corp)
cts role-based sgt-map 10.240.0.0/16 sgt 18
!
! === 2. Enable Hardware SGACL Monitoring First (Zero Traffic Drop) ===
cts role-based enforcement
cts role-based enforcement vlan-list 10,20,40
! Enable Monitor Mode globally while staging new matrix cells
cts role-based monitor all
!
! === 3. Clear Baseline Counters Before 14-Day Soak ===
! exec: clear cts role-based counters`
        },
        {
          title: 'Auditing Monitor Counters & Hunting `SGT 0 (Unknown)` Infrastructure Hits',
          platform: 'Cisco IOS-XE 17.15',
          code: `show cts role-based counters default
show cts role-based counters from 0 to 16
show cts role-based counters from 40 to 16
show cts role-based sgt-map 0.0.0.0
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-IDF1# show cts role-based counters
! From   To     SW-Denied   HW-Denied   SW-Permitted   HW-Permitted   SW-Monitor   HW-Monitor
! 0      16     0           0           0              1240           0            0
! 40     16     0           0           0              0              0            842
! 16     30     0           0           0              54120          0            0
!
! Note: '40 -> 16 HW-Monitor: 842' reveals IoT VLAN 40 talking to Corp Laptops before Deny cutover!
!       '0 -> 16 HW-Permitted: 1240' requires checking which unmapped source still has SGT 0!`
        }
      ],
      expected:
        'Simulated evidence: `show cts role-based counters` shows `40 -> 16 HW-Monitor: 842` catching unexpected IoT-to-Corp traffic harmlessly in Monitor Mode, while `0 -> 16 HW-Permitted: 1240` flags remaining `SGT 0 (Unknown)` traffic that must be classified before tightening the `Default` matrix rule.',
      comparisonTable: {
        title: 'TrustSec Rollout Gates: Phase 1–3 Maturity Checkpoints',
        headers: ['Rollout Stage', 'Matrix State', 'Cutover Gate Criteria', 'Failure Safeguard'],
        rows: [
          ['Stage 1: Tagging & Infra Audit', 'All cells `Permit IP`; `Default = Permit`', '100% AD/DNS/DHCP/VPN/Monitoring mapped; `0 -> *` audited', 'Zero packet drops possible'],
          ['Stage 2: Monitor-Only Cells', 'Target cells (`IoT->Corp`, `User->PCI`) in **Monitor**', '14-day soak shows `HW-Monitor` hits match ONLY unauthorized scans', 'Packets still pass 100% while hardware counters log hits'],
          ['Stage 3: Selective Enforce', 'High-risk cells `Deny`/`SGACL`; `Default = Permit`', 'Zero helpdesk tickets after 48h soak per building', 'Flip single cell to `Permit`/`Monitor` + `cts refresh policy`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Flipping `0 (Unknown) -> 16 (Employees)` from Permit to Deny breaks remote branch RDP and SNMP monitoring immediately',
          causes: [
            'Remote branch management/monitoring pollers or SD-WAN subnets were missing from SXP/subnet `sgt-map` on the enforcing switch, causing packets to arrive with `SGT 0`.',
            'Intermediate WAN/core link stripped `0x8909` CMD without SXP bridging.'
          ],
          resolution: [
            'Immediately revert `0 -> 16` cell back to `Permit` (or `Monitor`) and run `cts refresh policy`.',
            'Capture source IPs hitting `0 -> 16` via temporary `deny ip log` in Monitor Mode or NetFlow/EPC, map those legitimate subnets to `SGT 5 (Shared_Infra)` / `SGT 18`, and verify `0 -> 16` hits reach zero.'
          ]
        },
        {
          symptom: 'Switch CPU spikes in `IOSd` / `FED` right after deploying `deny ip log` inside a busy TrustSec SGACL cell',
          causes: [
            'Adding the `log` keyword forces hardware ASICs to punt copies/notifications of denied packets (`e.g. noisy broadcast/multicast discovery or active scanner`) to CPU.',
            'Default CoPP ACL-log policer saturated.'
          ],
          resolution: [
            'Remove `log` from broad high-volume `deny ip` catch-all lines in the ISE SGACL definition and rely on hardware `show cts role-based counters` (`HW-Denied`) for telemetry.',
            'Run `cts refresh policy` and confirm `show processes cpu platform sorted` normalizes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must a TrustSec readiness audit eliminate `SGT 0 (Unknown)` on infrastructure subnets (AD, DNS, DHCP, NTP, VPN pools) BEFORE turning on SGACL enforcement?',
          a: 'Any source or destination IP missing a dynamic, static, or SXP SGT binding defaults to `SGT 0 (Unknown)`. If an engineer locks down `0 -> Corp` or changes the Matrix `Default` rule to `Deny` while a DNS server, DHCP relay, or VPN subnet still evaluates as `SGT 0`, TrustSec drops critical control-plane and user return traffic immediately.',
          difficulty: 'Senior'
        },
        {
          q: 'How does TrustSec **Monitor Mode** (`HW-Monitor` counters) eliminate guesswork when introducing strict L4 `SGACL`s on a brownfield campus?',
          a: 'Monitor Mode downloads and evaluates the exact L3/L4 SGACL inside UADP hardware and increments `HW-Monitor` hit counters without actually dropping packets. Comparing `HW-Monitor` hits over 14–30 days exposes undocumented legacy application ports or forgotten `SGT 0` hosts safely before switching enforcement live.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can adding the `log` keyword to `deny ip log` inside an ISE SGACL degrade Catalyst 9300 control-plane stability during noisy traffic events?',
          a: 'Standard `deny ip` drops packets silently at line rate inside UADP hardware. Adding `log` instructs hardware to punt packet headers/logging notifications across the CPU queue (`FED -> IOSd`) to generate `%CTS` syslog messages—so an aggressive scanner or chatty mDNS broadcast storm can spike switch CPU unless `log` is avoided on high-rate cells.',
          difficulty: 'Principal'
        },
        {
          q: 'A single-click `Corp -> PCI` rule permits TCP `443`, yet return traffic from `PCI_Server` breaks after crossing a non-CMD WAN link. Explain the asymmetric SGT failure.',
          a: 'SGACLs evaluate BOTH directions independently at the enforcing switch: outbound requires `(Src=Corp, Dst=PCI, TCP 443)` and return traffic requires `(Src=PCI, Dst=Corp)`. If the non-CMD WAN link strips `0x8909` CMD without an SXP binding on the campus switch for `PCI_Server`, return frames arrive classified as `SGT 0 -> Corp` and fail the matrix.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Execute an SGT 0 Unknown Audit & Monitor-to-Enforce SGACL Cutover',
        objectives: [
          'Verify `cts role-based monitor all` increments `HW-Monitor` without dropping packets.',
          'Hunt and eliminate an `SGT 0` infrastructure flow, then transition cleanly to enforcement.'
        ],
        steps: [
          'Enable `cts role-based enforcement` + `cts role-based monitor all` on a lab Catalyst 9300 and clear `cts role-based counters`.',
          'Send test traffic from an unmapped test server (`SGT 0`) and an IoT host (`SGT 40`) toward `SGT 16`, confirming `HW-Monitor` increments while pings still succeed.',
          'Map the test server IP via `cts role-based sgt-map <ip> sgt 5`, confirm `0 -> 16` hits cease, remove `monitor`, and verify `40 -> 16` now increments `HW-Denied` cleanly.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9000 TrustSec Configuration Guide — Security Group ACL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        },
        {
          label: 'Cisco ISE 3.3 Admin Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 18. macsec-8021ae-mka-switch-to-switch
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'macsec-8021ae-mka-switch-to-switch',
      title: '802.1AE MACsec & MKA (802.1X-2010): Switch-to-Switch PSK, Key Rotation & Replay Protection',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Deploy wire-speed 802.1AE Layer 2 encryption on Catalyst 9000 uplinks—engineering MKA PSK `key chain` hitless key rotation, Key Server election, `GCM-AES-XPN-256` 64-bit packet numbering on 10G/25G/100G links, and replay window tuning.',
      tags: ['IOS-XE 17.15', 'MACsec', '802.1AE', 'MKA', 'XPN-256', 'Key Rotation', 'Replay Protection'],
      overview:
        'IEEE **802.1AE MACsec** encrypts and integrity-protects Ethernet frames directly inside switch PHY/ASIC silicon at full 10G/25G/100G/400G line rate with sub-microsecond latency—making it ideal for campus uplinks, dark-fiber building interconnects, and Data Center Interconnects (`DCI`) where IPsec CPU overhead or tunnel fragmentation is unacceptable. Companion protocol **MKA (MACsec Key Agreement, IEEE 802.1X-2010)** exchanges keys over EtherType `0x888E` using Pre-Shared Keys (`CAK`/`CKN` inside an IOS-XE `key chain macsec`), elects a Key Server, rotates Secure Association Keys (`SAK`s) automatically before packet numbers wrap, and enforces `replay-protection`—yet misconfiguring non-XPN 32-bit ciphers on 100G links or omitting dual-key lifetime overlaps triggers silent 34-second key-roll drops or link outages.',
      keyConcepts: [
        {
          term: 'CAK / CKN Hierarchy vs SAK (Data-Plane Encryption Keys)',
          detail:
            'Administrators configure a `key chain` containing a 16-byte (`128-bit`) or 32-byte (`256-bit`) Connectivity Association Key (`CAK`) and hex Connectivity Association Key Name (`CKN`). MKA never encrypts user data with the CAK! Instead, MKA derives ephemeral **SAK**s (Secure Association Keys) via AES-CMAC and pushes them to PHY/ASIC hardware.'
        },
        {
          term: 'Key Server Election (`key-server priority`) & `AN` (0–3) Hitless Rollover',
          detail:
            'Both switch peers run MKA (`MKPDU` every 2s). The peer with the **lowest** `key-server priority` (`0–255`, default `16`; tie-break by lowest SCI/MAC) becomes Key Server, generates the active `SAK` (`Association Number AN 0–3`), and rotates to the next `AN` cleanly before Packet Number (`PN`) exhaustion without dropping a single packet.'
        },
        {
          term: '32-Bit `PN` Rollover Trap vs **XPN (Extended Packet Numbering, 64-Bit)**',
          detail:
            'Standard 32-bit `GCM-AES-128/256` wraps `2^32` frames (~4.29B packets) in **~34 seconds** at 100G wire speed (`~148.8 Mpps`), forcing non-stop frantic SAK rotations! Enabling **`GCM-AES-XPN-256`** (`802.1AEbw`) uses 64-bit packet numbers (`2^64` frames), taking thousands of years to wrap while keeping `SAK` rotation calm (`sak-rekey interval`).'
        },
        {
          term: 'Dual-Key `key chain macsec` Hitless PSK Rotation',
          detail:
            'NEVER overwrite the single `key 01` in-place on a live switch-to-switch MACsec link—doing so drops MKA immediately while you walk to the remote switch! Instead, add `key 02` (`send-lifetime` overlapping `key 01`’s `accept-lifetime`), configure `key 02` on both peers while `key 01` stays active, and let MKA transition to `key 02` hitlessly!'
        },
        {
          term: '`replay-protection window-size` & `confidentiality-offset`',
          detail:
            '`replay-protection window-size 0` enforces strict in-order arrival (fine on single dark fiber); out-of-order paths (carrier DWDM/LAG/provider) require `window-size 64–1000+` to prevent false replay drops! `confidentiality-offset` (`0`, `30`, `50`) leaves the first `N` bytes post-SecTAG unencrypted if intermediate telemetry/load-balancers inspect IP headers while still integrity-protecting the entire frame via ICV.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: On an 802.1AE-encrypted frame, hardware inserts a **16-byte `SecTAG`** (`EtherType 0x88E5`, TCI/AN flags, Short Length, 32-bit PN, optional 8B SCI) right after Source MAC and appends a **16-byte `ICV`** (Integrity Check Value AES-GCM tag) at the end of the payload—adding **32 bytes** of wire overhead (`1518 + 32 = 1550B` untagged, `1554B` 802.1Q). Because `0x88E5` hides inner `0x0800`/TCP/UDP headers (when `confidentiality-offset 0`), passive wiretaps and intermediate routers see zero payload data, while MKA keeps `MKPDU`s exchanging every 2 seconds (6-second hold timeout) to maintain liveness.',
        'Preconditions: Confirm Network Advantage licensing on both Catalyst peers, verify hardware MACsec capability on the exact physical ports (`show macsec post` / `show platform hardware ...`), align **exact hex `CKN`** length (even hex digits, matching on both switches!) and **32-byte (`64 hex char`) `CAK`** for AES-256 (`16B / 32 hex char` for AES-128), and confirm jumbo MTU headroom (`>= 1554B`, recommend `system mtu 9100`).',
        'Platform Limits: `C9200` supports `128-bit` MACsec on uplinks/ports (check SKU; `C9200L` often lacks 256-bit XPN); `C9300` (`UADP 2.0`) supports `128-bit` on 1G ports and `256-bit XPN` on specific uplink modules/SKUs, whereas `C9300X` (`UADP 2.0sec`) and `C9500`/`C9600` (`UADP 3.0` / `Silicon One Q200`) deliver full **`GCM-AES-XPN-256`** line-rate across high-speed 25G/100G/400G uplinks.',
        'Operational Risk Warning: Configuring `macsec` without `must-secure` vs `should-secure` (`mka policy`) considerations—or applying a mismatched `CKN`/`CAK` on an active core trunk—drops the link immediately when `macsec network-link` / `must-secure` is active, locking out remote switch access!',
        'Deterministic Rollback: When rotating PSKs via overlapping `key chain macsec` lifetimes (`key 01` + `key 02`), if `key 02` fails validation on Peer B, extending `key 01` `send-lifetime`/`accept-lifetime` or removing `key 02` cleanly reverts MKA without breaking traffic. If a new MACsec activation locks out an uplink, `configure replace` via out-of-band console or a timed `reload in 5` safety net restores cleartext forwarding.'
      ],
      cliConfigs: [
        {
          title: 'Switch-to-Switch 802.1AE MACsec `XPN-256` with Dual-Key Hitless Rotation',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300X / 9500)',
          code: `! === 1. Key Chain with Overlapping Lifetimes for Hitless PSK Rotation ===
key chain MACSEC_UPLINK_KC macsec
 key 0100000000000000000000000000000000000000000000000000000000000001
  cryptographic-algorithm aes-256-cmac
  key-string 0 00112233445566778899AABBCCDDEEFF00112233445566778899AABBCCDDEEFF
  lifetime local 00:00:00 Jan 1 2026 23:59:59 Dec 31 2026
 ! Pre-stage Key 02 with overlapping active window before retiring Key 01
 key 0100000000000000000000000000000000000000000000000000000000000002
  cryptographic-algorithm aes-256-cmac
  key-string 0 FFEEDDCCBBAA99887766554433221100FFEEDDCCBBAA99887766554433221100
  lifetime local 00:00:00 Dec 1 2026 23:59:59 Dec 31 2027
!
! === 2. MKA Policy: XPN-256 + Replay Window + Key Server Priority ===
mka policy MKA_CORE_XPN256
 key-server priority 10
 macsec-cipher-suite gcm-aes-xpn-256
 confidentiality-offset 0
 sak-rekey interval 86400
 replay-protection window-size 64
!
! === 3. Apply to 25G/100G Switch-to-Switch Trunk ===
interface TwentyFiveGigE1/0/1
 description CORE-UPLINK-MACSEC
 switchport mode trunk
 macsec network-link
 mka policy MKA_CORE_XPN256
 mka pre-shared-key key-chain MACSEC_UPLINK_KC`
        },
        {
          title: 'Verifying MKA Key Server, Active SAK Cipher Suite & MACsec Hardware Counters',
          platform: 'Cisco IOS-XE 17.15',
          code: `show mka sessions interface TwentyFiveGigE1/0/1 detail
show macsec interface TwentyFiveGigE1/0/1
show macsec post
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9500-CORE-01# show mka sessions interface TwentyFiveGigE1/0/1 detail
! MKA Detailed Status for MKA Session
! ===================================
! Status: SECURED - Secured MKA Session with MACsec
! Local Tx-SCI             : 70ea.1a11.0001/0003
! Interface MAC Address    : 70ea.1a11.0001
! MKA Port Identifier      : 3
! Key Server               : YES (Priority 10)
! CKN                      : 0100000000000000000000000000000000000000000000000000000000000002
! MKA Cipher Suite         : AES-256-CMAC
! Configured MACsec Cipher : GCM-AES-XPN-256
! SAK Status               : Rx & Tx
! SAK Cipher Suite         : GCM-AES-XPN-256
! Confidentiality Offset   : 0
! Latest SAK AN            : 1
!
! C9500-CORE-01# show macsec interface TwentyFiveGigE1/0/1
! MACsec is enabled
!   Replay protect : enabled (window size: 64)
!   Access control : must secure
!   Transmit SA:
!     Next PN: 184920144
!   Receive SA:
!     Lowest Acceptable PN: 184920080`
        }
      ],
      expected:
        'Simulated evidence: `show mka sessions interface TwentyFiveGigE1/0/1 detail` verifies `Status: SECURED`, `Key Server: YES`, active `CKN ...0002` rotated seamlessly, and `SAK Cipher Suite: GCM-AES-XPN-256` active in Rx & Tx hardware with `replay-protection` window `64`.',
      comparisonTable: {
        title: 'MACsec Cipher Suites & Key Agreement Modes on Catalyst 9000',
        headers: ['Cipher / Feature', 'Key Length & PN Width', 'Max Practical Link Speed', 'Operational Caveat'],
        rows: [
          ['`GCM-AES-128`', '128-bit key / 32-bit PN', '1G / 10G links', 'Wraps PN in ~5.7 min at 10G, ~34s at 100G'],
          ['`GCM-AES-256`', '256-bit key / 32-bit PN', '1G / 10G links', 'Lacks XPN; excessive SAK churn on 25G/40G/100G'],
          ['`GCM-AES-XPN-256`', '256-bit key / 64-bit XPN', '25G / 100G / 400G line rate', 'Mandatory for high-speed links; verify C9200L/C9300 port SKU support'],
          ['`confidentiality-offset 0` vs `30/50`', '0B vs 30/50B cleartext post-SecTAG', 'Any MACsec link', '`0` encrypts L3/L4 headers completely; `30/50` exposes headers for ECMP/NetFlow']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MKA session stays stuck in `PENDING` / `INIT` (`MACsec disabled` or link blocked under `must-secure`) after configuring pre-shared keys on both Catalyst switches',
          causes: [
            'Even-hex-length `CKN` or `key-string` length mismatch (`GCM-AES-256` requires a 64-hex-character `256-bit` CAK paired with `aes-256-cmac`; `128-bit` uses 32 hex chars).',
            'Switch system clock (`show clock`) sits outside the `lifetime local` window configured on the `key chain macsec`!'
          ],
          resolution: [
            'Inspect `show mka sessions` and `show key chain <name>` on both peers to verify active key status (`valid now`) and identical hex `CKN` strings.',
            'Verify NTP synchronization (`show ntp status`) so both switches agree the key lifetime is currently active.'
          ]
        },
        {
          symptom: 'A 100G MACsec link across a DWDM/carrier dark-fiber span runs clean at low load, then drops packets under multi-flow load with rising `InPktsLate` counters',
          causes: [
            '`replay-protection window-size` is left at strict `0` while optical/QoS/LAG path skew delivers frames slightly out-of-order.',
            'Or non-XPN cipher wrapped 32-bit PN faster than MKA could rotate SAKs.'
          ],
          resolution: [
            'Check `show macsec interface <if>` for incrementing `InPktsLate` / `InPktsNotValid` counters.',
            'Increase `replay-protection window-size 64` (or `256` across multi-path DWDM) and enforce `macsec-cipher-suite gcm-aes-xpn-256`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must 25G, 100G, and 400G Catalyst 9300X/9500 uplinks ALWAYS use `GCM-AES-XPN-256` instead of standard `GCM-AES-256`?',
          a: 'Standard `GCM-AES-256` uses a 32-bit Packet Number (`PN`), wrapping `4.29 billion` packets in ~34 seconds on a full 100G link (~8.5 seconds at 400G) and forcing frantic continuous SAK rotations that risk drop windows. `GCM-AES-XPN-256` expands PN to 64 bits (`XPN`), preventing PN exhaustion for millennia.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you rotate a pre-shared MACsec `CAK`/`CKN` across 100 production distribution trunks without tearing down active MKA sessions?',
          a: 'Use overlapping `lifetime local` windows inside `key chain ... macsec` when clocks and peer configs match: add `Key 02` with an active lifetime overlapping `Key 01` across both peers first (while `Key 01` stays live), verify both peers accept `Key 02` via `show key chain`, allow MKA to roll onto `Key 02` (`send-lifetime` precedence) for a hitless transition when SAK election succeeds, and only then retire `Key 01`. Remember that NTP clock skew beyond the overlap window, asymmetric `CKN` mismatch, or delayed automation pushes will tear down MKA (`must-secure` drops frames) until keys converge.',
          difficulty: 'Senior'
        },
        {
          q: 'What security vs visibility trade-off does setting `confidentiality-offset 30` (or `50`) instead of `0` make on an 802.1AE MACsec link?',
          a: '`confidentiality-offset 0` encrypts everything immediately after the 16-byte SecTAG—hiding IP and TCP/UDP headers completely from wiretaps. Setting `offset 30` or `50` leaves the inner IP/L4 headers unencrypted in cleartext (so intermediate network taps or ECMP routers can inspect L3/L4) while still protecting the entire frame against tampering via the 16-byte AES-GCM `ICV`.',
          difficulty: 'Principal'
        },
        {
          q: 'In `show macsec interface`, when do you raise `replay-protection window-size` from `0` to `64` or `256`?',
          a: 'On a direct point-to-point single-fiber cable, frames arrive strictly in order (`window-size 0`). When MACsec traverses multi-lane carrier transport, DWDM optical protection paths, or queued QoS priorities where packets can re-order slightly in flight, `window-size 0` falsely rejects valid frames as `InPktsLate` replays—raising the window to `64–256` tolerates bounded jitter without losing replay security.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Establish Switch-to-Switch `XPN-256` MACsec & Execute Hitless Dual-Key PSK Rotation',
        objectives: [
          'Bring up an `MKA SECURED` `GCM-AES-XPN-256` trunk between two Catalyst 9000 switches.',
          'Rotate from `Key 01` to `Key 02` using overlapping lifetimes without breaking the live `MKA SECURED` session.'
        ],
        steps: [
          'Configure `MACSEC_UPLINK_KC` (`Key 01` only initially) + `MKA_CORE_XPN256` on both sides of a 10G/25G test link and verify `show mka sessions` shows `Status: SECURED`.',
          'Start a continuous ping (`ping <peer> repeat 1000`), add `Key 02` with an overlapping active lifetime on Peer B then Peer A, and observe `show mka sessions detail` transition `CKN` to `...0002` with `0` dropped pings.',
          'Verify `show macsec interface` shows incrementing `Next PN` and `Replay protect: enabled (window size: 64)`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring MACsec Encryption',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/macsec_encryption.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15 — Configuring MACsec Encryption',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sec/b_1715_sec_9500_cg/macsec_encryption.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 19. macsec-host-facing-eap-mka-ise
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'macsec-host-facing-eap-mka-ise',
      title: 'Host-Facing MACsec (EAP-MKA): ISE Dynamic CAK Derivation, Fallback & Supplicant Interop',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Deploy zero-PSK host-facing 802.1AE MACsec using Cisco ISE EAP-MKA dynamic key derivation (`EAP-TLS`/`TEAP` -> `MSK` -> `CAK`/`CKN`), managing Cisco Secure Client NAM / OS supplicants, key-server role alignment, and VoIP/fallback boundaries.',
      tags: ['IOS-XE 17.15', 'ISE 3.4', 'EAP-MKA', 'Host MACsec', 'eEdge', 'NAM', 'Key Derivation'],
      overview:
        'Managing static pre-shared MACsec keys across 10,000 corporate laptops is operationally impossible. **Host-Facing MACsec (`EAP-MKA` / Cisco `eEdge`)** eliminates static PSKs entirely by deriving a unique, per-session **CAK** and **CKN** directly from the **802.1X Master Session Key (`MSK`)** produced during `EAP-TLS` or `TEAP` authentication with Cisco ISE! ISE passes the derived key material (`MS-MPPE-Recv-Key` + `EAP-Key-Name`) inside the RADIUS `Access-Accept` alongside `Cisco-AVPair = "linksec-policy=..."`, letting the Catalyst switch (always acting as MKA **Key Server**) spin up an encrypted 802.1AE `SAK` automatically for that individual workstation. Mastering switch-to-host EAP-MKA prevents key-server inversion failures, supplicant driver incompatibilities, and `multi-auth` multi-host MACsec conflicts.',
      keyConcepts: [
        {
          term: 'Dynamic `MSK`-to-`CAK`/`CKN` Derivation (`RFC 5216` / `802.1X-2010`)',
          detail:
            'After `EAP-TLS` or `TEAP` succeeds, both the endpoint supplicant and ISE hold identical 64-byte `MSK` key material. ISE forwards the switch half (`MS-MPPE-Recv-Key`) + `EAP-Key-Name` inside `Access-Accept`; both switch and supplicant derive identical `CAK` (`16/32B`) and `CKN` (`EAP Session ID`) locally without static PSKs!'
        },
        {
          term: 'Mandatory Key-Server Role (`Switch = Key Server` via `key-server priority 0`)',
          detail:
            'In host-facing EAP-MKA, the **Catalyst access switch MUST win Key Server election** (`key-server priority 0` in `mka default-policy`)! Endpoint supplicants like Cisco Secure Client NAM expect the switch to distribute the `SAK`—if a rogue/misconfigured supplicant sets priority `0` and wins Key Server, corporate laptops could receive attacker-chosen keys or fail MKA!'
        },
        {
          term: 'ISE `LinkSec Policy` RADIUS Attributes & Cipher Negotiation',
          detail:
            'Under ISE Authorization Profile -> Common Tasks -> **LinkSec** (or Advanced Attributes), ISE sends `Cisco-AVPair = "linksec-policy=must-secure"` (or `should-secure` / `must-not-secure`) and `macsec-cipher-suite` (`GCM-AES-128` vs `GCM-AES-256`). Note: Both switch `mka policy` and endpoint NIC must support the chosen suite!'
        },
        {
          term: 'Supplicant Compatibility (Cisco Secure Client NAM vs Native Windows/macOS)',
          detail:
            'Native Windows `dot3svc` and macOS `eapolclient` often lack out-of-the-box universal MKA support across heterogeneous laptop NICs; enterprise deployments typically deploy **Cisco Secure Client NAM (Network Access Manager)** or validated vendor MKA drivers alongside `EAP-TLS` / `TEAP`.'
        },
        {
          term: 'Multi-Host / `multi-auth` & Unmanaged Hub Prohibition on Host MACsec',
          detail:
            'An 802.1AE host-facing port terminates the encrypted point-to-point MACsec channel between the switchport PHY and the single authenticated host NIC! You CANNOT place two laptops behind a dumb mini-switch using separate EAP-MKA sessions on one port—and remember inline VoIP phones break direct host MKA.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Walk the complete `EAP-MKA` packet timeline: (1) Laptop completes `EAP-TLS`/`TEAP` against ISE PSN (`dot1x`). (2) ISE returns `Access-Accept` carrying `Tunnel-Private-Group-ID` / `dACL` / `SGT`, `Cisco-AVPair = "linksec-policy=must-secure"`, and encrypted `MS-MPPE-Recv-Key` + `EAP-Key-Name`. (3) Catalyst switch derives `CAK`/`CKN` and immediately sends `MKPDU` (`EtherType 0x888E`) toward the laptop with `Key Server Priority = 0`. (4) Laptop’s NAM supplicant derives the matching `CAK`/`CKN`, validates the `MKPDU`, receives the switch-generated `SAK`, and installs `802.1AE` encryption in NIC hardware—all within ~200–500 ms post-EAP-TLS.',
        'Preconditions: Enable Network Advantage licensing on Catalyst 9300/9300X switches, confirm hardware host-facing MACsec capability per port SKU (avoid `C9200L` for broad host-facing MACsec!), verify ISE Allowed Protocols permits `EAP-TLS`/`TEAP` (never MAB or legacy clear EAP-MD5), and stage `mka default-policy` with `key-server priority 0` before enabling `linksec`.',
        'Platform Limits: Catalyst 9300 `UADP 2.0` supports `GCM-AES-128` (and `256` on specific `C9300X` `UADP 2.0sec` / `9300` uplinks) for host-facing `eEdge` MACsec; `C9300X` expands full `256-bit` encryption across all downlink mGig/copper ports. Verify `maximum` concurrent MKA host sessions per switch ASIC (`show mka summary`) before enabling across 48-port `multi-auth` VDI setups.',
        'Operational Risk Warning: Returning `linksec-policy=must-secure` from ISE for a Windows/macOS laptop whose NIC driver or native supplicant lacks MKA support causes silent connectivity failure *even though ISE shows green EAP-TLS authentication*—because the switch drops all cleartext frames waiting for an `MKPDU` that never arrives.',
        'Deterministic Rollback: Toggle the ISE Authorization Profile’s LinkSec setting from `must-secure` back to `should-secure` or `must-not-secure` and issue `CoA Reauth` on affected endpoints (`or clear access-session interface <if>`), restoring unencrypted 802.1X connectivity immediately while preserving EAP-TLS security.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Host-Facing EAP-MKA (`eEdge`) Global Policy & Template',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9300X)',
          code: `! === 1. Host-Facing MKA Default Policy (Switch MUST Win Key Server = 0) ===
mka default-policy
 key-server priority 0
 macsec-cipher-suite gcm-aes-128
 replay-protection window-size 0
!
! === 2. IBNS 2.0 Port Template for EAP-MKA Direct-Attached Workstations ===
template TPL_HOST_EAP_MKA
 switchport mode access
 switchport access vlan 10
 access-session host-mode single-host
 access-session closed
 access-session port-control auto
 ! 'should-secure' permits ISE to dynamically upgrade VIPs to 'must-secure' via AuthZ
 linksec policy should-secure
 mab
 dot1x pae authenticator
 service-policy type control subscriber IBNS2_CORP_POLICY
!
interface range GigabitEthernet1/0/1 - 12
 source-template TPL_HOST_EAP_MKA`
        },
        {
          title: 'Verifying Dynamic ISE `EAP-Key-Name` MKA Session & Cipher Binding',
          platform: 'Cisco IOS-XE 17.15',
          code: `show mka sessions interface GigabitEthernet1/0/11 detail
show macsec interface GigabitEthernet1/0/11
show access-session interface GigabitEthernet1/0/11 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300X-IDF1# show mka sessions interface GigabitEthernet1/0/11 detail
! Status: SECURED - Secured MKA Session with MACsec
! Local Tx-SCI             : 001e.bd10.440b/0001
! Key Server               : YES (Priority 0)
! MKA Mode                 : EAP (802.1X MSK Derived)
! CKN                      : 4E414D2D4541502D544C532D30303139
! SAK Cipher Suite         : GCM-AES-128
! Latest SAK AN            : 0
!
! C9300X-IDF1# show access-session interface GigabitEthernet1/0/11 details
! Interface:  GigabitEthernet1/0/11
! MAC Address:  8c85.9041.2208
! Status:     Authorized
! Method:     dot1x (Authc Success - EAP-TLS)
! Server Policies:
!   Cisco-AVPair: linksec-policy=must-secure
!   ACS ACL:      xACSACLx-IP-CORP_EXEC-66e1102a`
        }
      ],
      expected:
        'Simulated evidence: `show mka sessions interface GigabitEthernet1/0/11 detail` confirms `MKA Mode: EAP (802.1X MSK Derived)`, `Key Server: YES (Priority 0)`, and `Status: SECURED`, driven dynamically by ISE returning `Cisco-AVPair: linksec-policy=must-secure` alongside EAP-TLS.',
      comparisonTable: {
        title: 'Switch-to-Switch PSK MACsec vs Host-Facing EAP-MKA (ISE)',
        headers: ['Attribute', 'Switch-to-Switch MACsec (Static PSK)', 'Host-Facing EAP-MKA (`eEdge`)'],
        rows: [
          ['CAK/CKN Source', 'Static `key chain ... macsec` on both peers', 'Dynamically derived per session from ISE `EAP-TLS`/`TEAP` `MSK`'],
          ['Key Server Election', 'Lowest `key-server priority` (`e.g. 10 vs 20`)', 'Switch MUST enforce `key-server priority 0` in `mka default-policy`'],
          ['Supported Auth Methods', 'None (MKA PSK only) or `cts dot1x`', '`802.1X` (`EAP-TLS`/`TEAP`) ONLY — zero MAB support!'],
          ['Inline Device Tolerance', 'Needs L2 transparency if carrier path', 'Breaks behind inline VoIP phones or unmanaged hubs']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EAP-TLS passes on `Gi1/0/11` with `linksec-policy=must-secure`, yet `show mka sessions` shows `Key Server: NO` and `SAK` stays `None` (traffic blocked)',
          causes: [
            'The endpoint supplicant was configured with `key-server priority 0` while the switch left default `priority 16` (or higher priority), causing the endpoint to win Key Server and fail Cisco `eEdge` role expectations.',
            'Alternatively, ISE radius secret mismatch scrambled `MS-MPPE-Recv-Key` decryption!'
          ],
          resolution: [
            'Explicitly configure `key-server priority 0` inside `mka default-policy` on the Catalyst switch so the switch always wins Key Server over endpoints.',
            'Verify RADIUS shared secret alignment (`MS-MPPE-Recv-Key` uses RADIUS secret encryption!).'
          ]
        },
        {
          symptom: 'Host-facing MACsec fails only when `GCM-AES-256` is configured on a Catalyst 9300 `1G` copper port (`%MKA-3-UNSUPPORTED_CIPHER`)',
          causes: [
            'Older `C9300` `1G` copper ports (`UADP 2.0`) support `GCM-AES-128` hardware ciphers rather than `GCM-AES-256` on all downlink ports (whereas `C9300X` `UADP 2.0sec` supports `256-bit` across downlinks).',
            'Or the endpoint NIC driver only supports `GCM-AES-128`.'
          ],
          resolution: [
            'Verify platform cipher capabilities (`show macsec post` / datasheet) and configure `macsec-cipher-suite gcm-aes-128` in `mka default-policy` for mixed `C9300` + client NIC compatibility.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Host-Facing MACsec (`EAP-MKA`) encrypt thousands of laptops without manually rotating pre-shared `CAK` keys on every switchport?',
          a: 'During `EAP-TLS` or `TEAP`, the endpoint supplicant and Cisco ISE mutually derive a unique 64-byte Master Session Key (`MSK`). ISE securely passes the switch’s portion (`MS-MPPE-Recv-Key` + `EAP-Key-Name`) inside RADIUS `Access-Accept`—allowing both the Catalyst switch and the laptop supplicant to deterministically derive an identical per-session `CAK`/`CKN` for MKA.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is configuring `key-server priority 0` under `mka default-policy` a non-negotiable security control on host-facing MACsec switchports?',
          a: 'In MKA, the peer with the lowest numerical priority wins **Key Server** and generates the data-plane `SAK`. On access ports, the Catalyst switch MUST be Key Server (`priority 0`) so an untrusted or buggy endpoint supplicant can never seize Key Server control, choose weak/predictable SAKs, or break `eEdge` state expectations.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does a RADIUS shared-secret mismatch or an intermediate RADIUS proxy that strips Microsoft MPPE attributes (`MS-MPPE-Recv-Key`) break `EAP-MKA` even if `EAP-TLS` succeeds?',
          a: '`MS-MPPE-Recv-Key` carries the encrypted `MSK` seed from ISE to the switch inside `Access-Accept` (`encrypted using the RADIUS shared secret`). If an intermediate proxy strips `MS-MPPE-Recv-Key` or fails to forward `EAP-Key-Name`, the switch never receives the `CAK` key material and MKA cannot establish.',
          difficulty: 'Principal'
        },
        {
          q: 'Can you run `EAP-MKA` host-facing MACsec for an endpoint authenticated via `MAB`?',
          a: 'No. `MAB` sends only the device MAC address as username/password inside a single RADIUS `Access-Request` with zero EAP negotiation and zero Master Session Key (`MSK`) generation. Without an `MSK`, dynamic `CAK`/`CKN` derivation is impossible—so MAB endpoints must always receive `linksec-policy=must-not-secure` (or `should-secure` cleartext fallback).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Dynamic ISE `EAP-MKA` Key Derivation & Key-Server Priority 0',
        objectives: [
          'Configure `mka default-policy` (`key-server priority 0`, `gcm-aes-128`) and `TPL_HOST_EAP_MKA`.',
          'Verify `MKA Mode: EAP` and dynamic `linksec-policy=must-secure` enforcement in `show mka sessions`.'
        ],
        steps: [
          'Apply `mka default-policy` (`key-server priority 0`) and `TPL_HOST_EAP_MKA` (`should-secure`) to `Gi1/0/11`.',
          'Configure an ISE Authorization Profile returning `linksec-policy=must-secure` for EAP-TLS workstations running Cisco Secure Client NAM.',
          'Connect the workstation, inspect `show mka sessions interface Gi1/0/11 detail` confirming `MKA Mode: EAP` and `Status: SECURED`, then connect a MAB printer and verify clean cleartext fallback via `must-not-secure`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — eEdge Integration with MACsec',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/eEdge_integration_with_MACsec.html'
        },
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15 — eEdge Integration with MACsec',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sec/b_1715_sec_9500_cg/eEdge_integration_with_MACsec.html'
        },
        {
          label: 'RFC 5216: The EAP-TLS Authentication Protocol',
          url: 'https://www.rfc-editor.org/info/rfc5216'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 20. macsec-hardware-capability-wan-circuits
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    trustsecMacsecSub,
    {
      id: 'macsec-hardware-capability-wan-circuits',
      title: 'Catalyst 9200 vs 9300 vs 9500/9600 MACsec/SGACL Hardware Matrix & WAN Circuit Limits',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent expensive hardware BoM mistakes and WAN dark-fiber/Metro-E outages by contrasting Catalyst 9200, 9300/9300X, and 9500/9600 MACsec & SGACL silicon capabilities alongside carrier L2VPN MKA `01:80:C2:00:00:03` DMAC drops, `dot1q-in-clear`, and 32-byte SecTAG MTU math.',
      tags: ['IOS-XE 17.15', 'Catalyst 9200', 'Catalyst 9300', 'Catalyst 9500', 'Catalyst 9600', 'WAN MACsec', 'dot1q-in-clear'],
      overview:
        'Not all Catalyst 9000 switches share equal TrustSec SGACL TCAM or 802.1AE MACsec silicon—and turning on MACsec across a carrier Metro-E / VPLS / QinQ WAN circuit works fundamentally differently from direct dark fiber! On the hardware side, **Catalyst 9200/9200L** (`UADP 2.0 Mini`) has tight Security ACL TCAM (`~1.5K–3K` entries) and restricted 128-bit MACsec compared to **Catalyst 9300/9300X** (`UADP 2.0/2.0sec`, scaling to `256-bit XPN` + `5K–18K` TCAM) and **Catalyst 9500/9600** (`UADP 3.0` / `Silicon One Q200` with 100G/400G line-rate XPN-256 and WAN `dot1q-in-clear`). Across carrier L2 circuits, standard MKA uses reserved IEEE 802.1X PAE multicast DMAC `01:80:C2:00:00:03` (which Metro-E providers silently drop as L2CP!) and shifts `0x8100` VLAN tags *inside* the encrypted payload unless `macsec dot1q-in-clear 1` and alternate EAPoL DMACs are configured.',
      keyConcepts: [
        {
          term: 'Catalyst 9200 / 9200L vs 9300 / 9300X vs 9500 / 9600 Capability Split',
          detail:
            '**C9200** (`UADP 2.0 Mini`, Network Advantage): `128-bit` MACsec (check `C9200L` / `C9200CX` SKU exceptions—many C9200L lack `256-bit XPN` and large SGACL scale; `~1.5K–3K` Security ACL TCAM). **C9300** (`UADP 2.0`): `128-bit` downlinks + `256-bit` uplinks (`C9300X` `UADP 2.0sec` adds full `256-bit XPN` across mGig/uplinks + `5K–18K` TCAM). **C9500/C9600** (`UADP 3.0` / `Q200`): `100G/400G` `XPN-256`, WAN `dot1q-in-clear`, massive HBM/TCAM SGACL capacity.'
        },
        {
          term: 'Carrier Metro-E / VPLS `01:80:C2:00:00:03` L2CP Drop Trap',
          detail:
            'IEEE 802.1X MKA transmits `MKPDU` frames to link-local multicast MAC `01:80:C2:00:00:03`. Standard IEEE 802.1D/Q bridges and carrier Metro-E UNI switches **MUST drop** `01:80:C2:00:00:00–0F` by default unless configured for L2CP tunneling—or unless IOS-XE configures a custom non-reserved MKA EAPoL destination MAC (e.g., `macsec-eapol-ethertype` / alternate group MAC) supported across the carrier!'
        },
        {
          term: '`macsec dot1q-in-clear 1` for Carrier QinQ / Subinterface VLAN Routing',
          detail:
            'By default, MACsec encrypts the inner `802.1Q (0x8100)` VLAN tag inside the SecTAG (`EtherType 0x88E5`). When traversing a carrier L2VPN/QinQ/E-NNI circuit that switches or polices on your outer S-VLAN/C-VLAN tag, the carrier drops `0x88E5`! Configuring `macsec dot1q-in-clear 1` places ONE cleartext `802.1Q` header *before* `SecTAG` so carrier switches forward VLANs normally while encrypting L3 payloads!'
        },
        {
          term: '32-Byte SecTAG + ICV Overhead & WAN L3 IP MTU Sizing',
          detail:
            'Adding `16B SecTAG` + `16B ICV` (+ `4B` if `dot1q-in-clear`) adds **32–36 bytes** to every frame. If a carrier Metro-E UNI caps L2 MTU strictly at `1518/1522B`, standard `1500B` IP packets (`1550–1554B` on wire!) drop silently—requiring either carrier jumbo MTU (`>= 1600B`) OR clamping interface `ip mtu 1464` / `ip tcp adjust-mss 1424` on routed Catalyst 9500 WAN borders!'
        },
        {
          term: 'Licensing Gate: Network Advantage Required Across All Cat9K SKUs',
          detail:
            'Both full **Cisco TrustSec (`SGT`/`SGACL`/`SXP`)** and **802.1AE MACsec / MKA** require **Network Advantage** (plus Cisco DNA/Catalyst Advantage subscription where applicable) across Catalyst 9200, 9300, 9400, 9500, and 9600! Network Essentials SKUs fail silently or lack CLI support.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects never assume "Catalyst 9000 supports MACsec and TrustSec uniformly." You must validate four dimensions per BoM SKU: (1) **License** (`Network Advantage`), (2) **PHY/ASIC Cipher** (`128-bit` vs `256-bit XPN`—`C9200` vs `C9300` vs `C9300X`/`C9500`/`C9600X`), (3) **Security ACL TCAM** (`C9200` `~1.5K–3K` cannot absorb dense campus SGACL + dACL matrices), and (4) **WAN Carrier Framing** (`01:80:C2:00:00:03` L2CP drop + `dot1q-in-clear 1` + `32B` SecTAG MTU).',
        'Preconditions: Before ordering optics/circuits for WAN MACsec between two Catalyst 9500/9600 borders, confirm in writing with the carrier whether the L2 circuit passes `01:80:C2:00:00:03` L2CP frames untouched, passes `EtherType 0x88E5` + `802.1Q` (`dot1q-in-clear 1` if VLAN-multiplexed), and permits `>= 1560B` (ideally `9000B`) L2 Ethernet frames.',
        'Platform Limits: `macsec dot1q-in-clear 1` and custom MKA EAPoL destination MAC/EtherType overrides (`eapol destination-address` inside `mka policy`) are supported specifically on WAN-capable `Catalyst 9500`/`9600`/`8000` platforms rather than basic `C9200L` access switches; likewise, `C9500X` / `C9600X-SUP-2` (`Silicon One Q200`) adds `400G` line-rate `GCM-AES-XPN-256` alongside massive HBM/TCAM SGACL tables.',
        'Operational Risk Warning: Enabling `macsec` across a `1500B` carrier Metro-E circuit without raising carrier L2 MTU or lowering `ip mtu` creates an insidious partial-outage: small ICMP pings (`64B`) and MKA keepalives (`< 200B`) stay green `UP/UP`, while full `1500B` TCP/HTTPS/database flows drop silently due to `1550B` SecTAG giants!',
        'Deterministic Rollback: Keep an alternate non-MACsec routed backup VLAN or IPsec failover path pre-validated; if carrier L2CP filtering breaks MKA or `1550B` frames drop, remove `macsec network-link` (or fall back to `ip mtu 1460` + `tcp adjust-mss 1420` if MTU was the sole constraint) and verify full `ping df-bit` sizing before re-enabling.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500/9600 Carrier WAN MACsec (`dot1q-in-clear 1`, Custom DMAC, MTU Guard)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9600 WAN Border)',
          code: `! === 1. WAN MKA Policy (XPN-256 + Custom EAPoL DMAC for Carrier Bypass + Replay) ===
mka policy WAN_CARRIER_MACSEC
 key-server priority 10
 macsec-cipher-suite gcm-aes-xpn-256
 ! Alternate non-reserved multicast MAC if carrier drops 01:80:C2:00:00:03
 eapol destination-address 0180.c200.000e
 replay-protection window-size 256
!
! === 2. Routed Subinterface Over Carrier QinQ / Metro-E With Clear Tag ===
interface TwentyFiveGigE1/0/2
 description CARRIER-L2VPN-WAN-MACSEC
 no switchport
 mtu 1600
 ! Leave outer 802.1Q tag in cleartext for carrier E-LAN/QinQ switching
 macsec dot1q-in-clear 1
 macsec network-link
 mka policy WAN_CARRIER_MACSEC
 mka pre-shared-key key-chain MACSEC_WAN_KC
!
interface TwentyFiveGigE1/0/2.200
 encapsulation dot1Q 200
 ip address 10.254.200.1 255.255.255.254
 ! Reserve 36B for SecTAG + ICV + Clear 802.1Q if carrier caps L2 at 1536B
 ip mtu 1464
 ip tcp adjust-mss 1424`
        },
        {
          title: 'Auditing Platform MACsec Capability, TCAM Limits & Carrier WAN Path MTU',
          platform: 'Cisco IOS-XE 17.15',
          code: `show macsec summary
show mka policy WAN_CARRIER_MACSEC
show platform hardware fed switch active fwd-asic resource tcam utilization
ping 10.254.200.2 df-bit size 1464
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9500-WAN-01# show macsec summary
! Interface                 Transmit SC     Receive SC      Cipher Suite
! ------------------------- --------------- --------------- ----------------
! TwentyFiveGigE1/0/2       1               1               GCM-AES-XPN-256
!
! C9500-WAN-01# show mka policy WAN_CARRIER_MACSEC
! Policy Name         : WAN_CARRIER_MACSEC
! Key Server Priority : 10
! Replay Window Size  : 256
! Confidentiality Off : 0
! EAPoL Dest MAC      : 0180.c200.000e
! Cipher Suites       : GCM-AES-XPN-256`
        }
      ],
      expected:
        'Simulated evidence: `show macsec summary` confirms `TwentyFiveGigE1/0/2` running `GCM-AES-XPN-256` across the carrier WAN, `show mka policy WAN_CARRIER_MACSEC` validates `EAPoL Dest MAC: 0180.c200.000e` and `Replay Window Size: 256`, and `df-bit size 1464` verifies clean path MTU.',
      comparisonTable: {
        title: 'Catalyst 9200 vs 9300/9300X vs 9500/9600 MACsec & SGACL Hardware Matrix',
        headers: ['Platform Family (Network Advantage)', 'ASIC Silicon', 'MACsec Cipher & Speed Ceiling', 'Security ACL / SGACL TCAM & WAN Features'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'UADP 2.0 Mini', '`128-bit` MACsec on select SKUs (`C9200L` often lacks `256-bit XPN` & full port scale)', '`~1.5K–3K` VMR TCAM — keep SGACLs minimal; no WAN `dot1q-in-clear`'],
          ['**Catalyst 9300 / 9300X**', 'UADP 2.0 / 2.0sec', '`C9300`: `128-bit` access + `256-bit` uplinks; `C9300X`: `256-bit XPN` all ports + `100G`', '`~5K–18K` Security ACL TCAM (`sdm prefer`); campus access/host `eEdge` workhorse'],
          ['**Catalyst 9500 / 9500X**', 'UADP 3.0 / Silicon One Q200', '`256-bit XPN` line-rate `40G/100G` (`9500X Q200` up to `400G`)', 'High-scale SGACL/SXP core (`64K+` on Q200); WAN `dot1q-in-clear` & custom DMAC'],
          ['**Catalyst 9600 / 9600X**', 'UADP 3.0 (`SUP-1`) / Q200 (`SUP-2`)', '`256-bit XPN` line-rate `100G/400G` per line card/SUP', 'Chassis core scale; massive SXP/SGACL + WAN MACsec carrier interop']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MACsec works back-to-back in the lab between two Catalyst 9500s, yet MKA refuses to form (`Status: INIT`) once patched onto the carrier Metro-E circuit',
          causes: [
            'The carrier Metro-E switch drops default MKA `01:80:C2:00:00:03` frames as blocked L2CP protocol BPDUs.',
            'Or `dot1q-in-clear 1` was omitted on a VLAN-tagged carrier handoff, causing the provider switch to drop `0x88E5`-encapsulated tags.'
          ],
          resolution: [
            'Configure an alternate non-reserved MKA DMAC (`eapol destination-address 0180.c200.000e` or `0100.0ccd.cdd0` per carrier agreement) on both ends.',
            'Enable `macsec dot1q-in-clear 1` when traversing carrier-tagged VLAN subinterfaces and verify `show mka sessions` reaches `SECURED`.'
          ]
        },
        {
          symptom: 'After deploying Catalyst 9200L switches into an existing TrustSec/SGACL campus, ports fail `dACL`/`SGACL` installation while identical configs work on Catalyst 9300 closets',
          causes: [
            'Catalyst 9200L UADP 2.0 Mini Security ACL TCAM (`~1.5K`–`3K` entries) filled up under combined `dACLs` + multi-line SGACLs, OR the `C9200L` ran Network Essentials instead of Network Advantage.',
            'Incompatible `C9200L` SKU lacked required hardware feature parity.'
          ],
          resolution: [
            'Run `show version | include License` and `show platform hardware fed switch active fwd-asic resource tcam utilization` on the C9200L.',
            'Keep C9200/9200L closets out of large East-West SGACL enforcement (push coarse `dACLs` or enforce SGACLs upstream on C9300/C9500) and verify Network Advantage licensing before BoM sign-off.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must a Principal Architect stop procurement from substituting Catalyst `9200L` switches into a closet designed for dense TrustSec SGACLs and host-facing `256-bit XPN` MACsec?',
          a: 'Catalyst `9200L` uses `UADP 2.0 Mini` with sharply reduced Security ACL TCAM (`~1.5K–3K` VMR entries shared across dACLs and SGACLs), restricted `128-bit` / uplink-limited MACsec rather than universal `256-bit XPN` across access/mGig ports like `C9300X` (`UADP 2.0sec`), and requires `Network Advantage` licensing. Substituting `C9200L` breaks TCAM budgets and cipher requirements.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do carrier Metro-E / VPLS circuits commonly kill `802.1AE` MKA negotiation (`Status: INIT`), and what two IOS-XE features solve it on Catalyst 9500/9600 WAN borders?',
          a: 'Two carrier blocks happen: (1) Metro-E providers drop default MKA multicast DMAC `01:80:C2:00:00:03` as blocked L2CP traffic—fixed via custom `eapol destination-address` (`e.g. 0180.c200.000e`) in `mka policy`; and (2) carriers needing to inspect/switch on your `802.1Q` VLAN tag drop frames where MACsec encrypts the `802.1Q` header—fixed via `macsec dot1q-in-clear 1`.',
          difficulty: 'Principal'
        },
        {
          q: 'How many bytes of overhead does `802.1AE MACsec` add on the wire (with and without `dot1q-in-clear`), and what happens on a strict `1518/1522B` carrier circuit if you skip `ip mtu` tuning?',
          a: 'MACsec adds a **16-byte `SecTAG`** + **16-byte `ICV`** (`= 32 bytes`, or `36 bytes` with `dot1q-in-clear 1`). On a strict `1518/1522B` L2 circuit, `MKA` and small pings (`64B`) pass while `1500B` IP packets expand to `1550–1554B` on wire and drop silently—requiring either carrier jumbo MTU (`>= 1600B`) or clamping `ip mtu 1464` + `ip tcp adjust-mss 1424`.',
          difficulty: 'Senior'
        },
        {
          q: 'Contrast `C9300` (`UADP 2.0`), `C9300X` (`UADP 2.0sec`), and `C9500X`/`C9600X` (`Silicon One Q200`) for high-throughput TrustSec + MACsec aggregation.',
          a: '`C9300` (`UADP 2.0`) provides `128-bit` access MACsec and `~5K–18K` Security ACL TCAM; `C9300X` (`UADP 2.0sec`) upgrades to hardware `256-bit XPN` MACsec across mGig access and `100G` uplinks; `C9500X`/`C9600X` (`Silicon One Q200`) delivers `400G` line-rate `XPN-256` encryption, carrier WAN `dot1q-in-clear`, and massively larger HBM/TCAM policy capacity for core SGACL enforcement.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audit Catalyst Hardware Capabilities & Configure WAN `dot1q-in-clear` MACsec',
        objectives: [
          'Verify Security ACL TCAM and MACsec cipher hardware capabilities across platform tiers.',
          'Configure `macsec dot1q-in-clear 1`, alternate EAPoL DMAC, and `ip mtu 1464` on a routed subinterface.'
        ],
        steps: [
          'Inspect `show platform hardware fed switch active fwd-asic resource tcam utilization` and `show macsec summary` to record baseline TCAM and cipher support.',
          'Configure `WAN_CARRIER_MACSEC` with `eapol destination-address 0180.c200.000e` and `macsec dot1q-in-clear 1` on a subinterface trunk.',
          'Test `ping <remote-ip> df-bit size 1464` vs `1500` over a simulated `1522B`-capped L2 switch hop to prove the 32–36 byte SecTAG+ICV MTU boundary.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 IOS-XE 17.15 — Configuring MACsec Encryption',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sec/b_1715_sec_9500_cg/macsec_encryption.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring MACsec Encryption',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/macsec_encryption.html'
        },
        {
          label: 'Cisco Catalyst 9000 TrustSec Configuration Guide — Security Group ACL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        }
      ]
    },
    3
  );
})();
