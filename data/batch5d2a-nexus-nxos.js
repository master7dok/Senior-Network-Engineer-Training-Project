/**
 * Batch 5D.2A Cisco Nexus & Data Center Networking Masterclass — Module C (12 Topics):
 * - Subcategory: nexus-nxos-admin (IDs nx5d2a-nxos-*)
 *
 * Governance notes:
 * - All CLI outputs, REST JSON/XML snippets, and operational fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero real secrets, zero credentials, zero TLS verification bypasses.
 * - Covers Day-1 deployment, OOB reachability, backups, safe changes, local recovery access, and change auditing.
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find((v) => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'nexus-dc-masterclass',
    name: 'Cisco Nexus & Data Center Networking Masterclass',
    icon: '🏢',
    summary: 'Senior/Principal-level Cisco Nexus 9000 and NX-OS data center architecture: modular OS internals, Day-1 OOB management, AAA/RBAC hardening, atomic checkpoints/rollback, telemetry, NX-API programmability, vPC, and EVPN VXLAN fabric operations.'
  };

  const SUB_NXOS = {
    id: 'nexus-nxos-admin',
    name: 'Cisco NX-OS Administration, Security & Programmability Foundations',
    summary: 'NX-OS modular Linux/SysMgr/VSH architecture, IOS/IOS-XE differences, feature activation and licensing, mgmt0 VRF OOB isolation, AAA (TACACS+ RFC 8907/9887 & RADIUS), RBAC roles, configuration checkpoints, session rollback and console recovery, NTP/DNS/Syslog, SNMPv3 vs gNMI streaming telemetry, NX-API JSON/XML, and system health diagnostics.'
  };

  const REFS = {
    nxos104SysMgmt: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/system_management/configuration/guide/b-cisco-nexus-9000-series-nx-os-system-management-configuration-guide-104x.html',
    nxos103SysMgmt: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/103x/system_management/configuration/guide/b-cisco-nexus-9000-series-nx-os-system-management-configuration-guide-103x.html',
    n9kGuidesList: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    rfc8907: 'https://www.rfc-editor.org/rfc/rfc8907',
    rfc2865: 'https://www.rfc-editor.org/rfc/rfc2865',
    rfc5424: 'https://www.rfc-editor.org/rfc/rfc5424',
    rfc5905: 'https://www.rfc-editor.org/rfc/rfc5905'
  };

  // =========================================================================
  // SUBCATEGORY: nexus-nxos-admin (12 topics)
  // =========================================================================

  // 1. NX-OS CLI & Modular Process Architecture Fundamentals
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-cli-arch-fundamentals',
    title: 'NX-OS CLI & Modular Process Architecture Fundamentals',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Deconstruct Cisco NX-OS Linux kernel foundations, SysMgr process supervision, Virtual Shell (VSH) parsing, and hardware abstraction across Nexus 9000 platforms for Day-1 verification and fault isolation.',
    tags: ['NX-OS', 'Nexus 9000', 'SysMgr', 'VSH', 'Linux Kernel', 'Architecture'],
    overview: 'Unlike monolithic IOS images where control-plane tasks share a single memory space, **Cisco NX-OS** runs atop a customized **Linux kernel** with strict POSIX process isolation. Every control-plane service—such as BGP, OSPF, LACP, or vPC—executes as an independent user-space process supervised by the **System Manager (SysMgr)**. Operators interact through the **Virtual Shell (VSH)**, which translates CLI input into structured inter-process messages (MTS) to individual daemons while preserving hardware forwarding tables inside the ASIC during isolated control-plane restarts.',
    keyConcepts: [
      { term: 'Linux Kernel + Independent User-Space Daemons', detail: 'Each protocol runs in its own protected virtual address space. A memory fault or crash in an isolated daemon such as `lldp` or `cdp` does not automatically panic the Linux kernel or take down unrelated routing processes like `bgp`.' },
      { term: 'System Manager (SysMgr) & Persistent Storage Service (PSS)', detail: '`sysmgr` spawns, monitors, and restarts failed services using heartbeat probes. Critical runtime state is checkpointed to **PSS** (Persistent Storage Service) in RAM/tmpfs so a restarted process can rehydrate state cleanly without flapping active forwarding adjacencies.' },
      { term: 'Virtual Shell (VSH) & Message Transaction Service (MTS)', detail: '`vsh` is the primary NX-OS CLI front-end—distinct from the underlying `bash` shell (`run bash`). VSH parses commands, checks RBAC authorization, and dispatches configuration or operational queries over **MTS** queues to target services.' }
    ],
    architectureDetails: [
      { term: 'Day-1 Hardware & Software Baseline', title: 'Day-1 Hardware & Software Baseline', detail: 'Before deploying fabric or Layer 2/3 configurations, operators validate image integrity, EPLD/BIOS firmware, line-card ASIC presence, and chassis serial inventory via `show version` and `show module`. On fixed Nexus 9300 TOR switches, module 1 represents the integrated supervisor and forwarding ASIC; on modular 9500 chassis, supervisors and fabric modules appear as discrete slots.' },
      { term: 'Control-Plane Process Restart vs Hardware Forwarding', title: 'Control-Plane Process Restart vs Hardware Forwarding', detail: 'Because RIB/FIB programming resides in hardware ASIC tables (Cloud Scale / Tah or Merchant+ silicon) decoupled from user-space daemons, SysMgr can execute a stateful process restart on select services while keeping data-plane forwarding active until graceful-restart timers expire.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Enabling `feature bash-shell` exposes underlying Linux root utilities. Unauthorized changes inside Linux namespaces, `/isan`, or `/bootflash` can corrupt SysMgr sockets, exhaust tmpfs (`df -h`), or bypass NX-OS RBAC accounting. Restrict `run bash` exclusively to `network-admin` break-glass diagnostics and audit every session.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a non-critical daemon enters repeated restarts or an unapproved `bash` state change occurs, capture `show processes` and `show system internal sysmgr service name <proc>` first, disable `no feature bash-shell`, and restore clean configuration state from a pre-change checkpoint or schedule a controlled graceful reload using a validated golden startup-config.' }
    ],
    cliConfigs: [
      {
        title: 'Day-1 NX-OS Version, Module & SysMgr Baseline Check (Simulated evidence)',
        label: 'Day-1 NX-OS Version, Module & SysMgr Baseline Check (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show version
show module
show system internal sysmgr state
show processes | include PID|bgp|ospf|vpc|sysmgr`
      },
      {
        title: 'VSH vs Controlled Diagnostics & Boot Image Verification (Simulated evidence)',
        label: 'VSH vs Controlled Diagnostics & Boot Image Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show boot
dir bootflash: | include nxos64|nxos
show cores
show system uptime`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show version` reports NX-OS 10.4(x) 64-bit image (`nxos64-cs`), `show module` displays `ok` / `active *` status for the N9K-C93180YC-FX3 platform, `show boot` confirms the active bootflash variable, and `show cores` is empty—confirming no daemon crashes during Day-1 bring-up.',
    comparisonTable: {
      title: 'Monolithic IOS vs Cisco NX-OS Modular Process Architecture',
      headers: ['Dimension', 'Classic Cisco IOS', 'Cisco NX-OS (Nexus 9000)'],
      rows: [
        ['Kernel & Memory Model', 'Single shared memory space; cooperative/run-to-completion scheduler', 'Linux kernel with preemptive scheduling and isolated user-space processes'],
        ['Crash Blast Radius', 'Severe subsystem fault commonly reloads entire router', 'SysMgr isolates and restarts individual daemon; PSS assists state recovery'],
        ['CLI Shell', 'Integrated IOS exec parser', 'Virtual Shell (VSH) over MTS IPC; optional `bash-shell` for Linux access'],
        ['Forwarding vs Control', 'Tightly coupled in software/CEF on legacy platforms', 'User-space control daemons program decoupled ASIC hardware tables'],
        ['Service Activation', 'Most protocols compiled in and active on demand', 'Modular `feature <name>` spawning daemons only when enabled']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A routing or L2 control daemon stops updating peers while transit traffic initially keeps flowing, followed by SysMgr restart messages in syslog',
        causes: [
          'Transient memory leak or MTS queue stall caused SysMgr heartbeat timeout and triggered a process core dump.',
          'Bootflash or `/var/sysmgr` tmpfs exhaustion prevented PSS state checkpoint writes.'
        ],
        resolution: [
          'Run `show cores`, `show processes log`, and `show system internal mts buffers summary` to pinpoint the faulting daemon and queue buildup.',
          'Check `show system resources` and `dir bootflash:` to clear stale core files or packet captures before engaging Cisco TAC with `show tech-support`.'
        ]
      },
      {
        symptom: 'CLI sessions hang briefly on `show` commands or return `Service not responding` over VSH',
        causes: [
          'Target feature daemon is blocked waiting on an IPC response over MTS.',
          'Excessive control-plane polling (e.g., aggressive SNMP walks or unthrottled scripts) saturating VSH/SysMgr CPU.'
        ],
        resolution: [
          'Inspect `show processes cpu sort` and `show system internal sysmgr service all | include state` to identify hung services.',
          'Throttle external polling or migrate to model-driven streaming telemetry; verify CoPP policies protect control-plane queues.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: NX-OS Process & Boot Image Day-1 Audit',
      objectives: ['Verify hardware/software readiness on a Nexus 9300 switch prior to production handoff', 'Inspect SysMgr service boundaries and MTS buffer health'],
      steps: [
        'Run `show version`, `show module`, and `show boot` to confirm the exact NX-OS 10.4(x) image file and boot variable match the golden standard.',
        'Execute `show cores` and `show processes | count` to establish a clean process baseline without core files.',
        'Record the output of `show system resources` and `dir bootflash:` into your Day-1 handover checklist before enabling routing or fabric features.'
      ]
    },
    interviewQA: [
      { q: 'How does NX-OS isolate a protocol crash differently from classic monolithic Cisco IOS?', a: 'B1-B2: NX-OS runs each protocol as a separate Linux process so one crash does not take down the whole switch. Senior Detail: In NX-OS, SysMgr supervises independent user-space daemons running over a Linux kernel, and PSS stores runtime checkpoints. If a non-fatal service faults, SysMgr restarts only that process while hardware ASIC forwarding continues uninterrupted during graceful-restart timers.', difficulty: 'Senior' },
      { q: 'What are VSH and MTS in Cisco NX-OS?', a: 'B1-B2: VSH is the NX-OS command-line shell, and MTS is the internal messaging bus between processes. Senior Detail: When an engineer enters commands in VSH, VSH validates syntax and RBAC roles, then exchanges structured messages over the Message Transaction Service (MTS) with target daemons such as `bgp` or `ethpm`. Stalled MTS queues (`show system internal mts buffers summary`) are a classic signature of control-plane congestion.', difficulty: 'Senior' },
      { q: 'Why should `feature bash-shell` remain disabled during steady-state Nexus 9000 production?', a: 'B1-B2: Leaving Linux bash enabled increases attack surface and risks accidental changes outside NX-OS safeguards. Senior Detail: `run bash` exposes standard Linux filesystem and process tools that bypass VSH syntax validation and granular NX-OS command accounting. Unrestricted root or sudo misuse can fill tmpfs or break SysMgr sockets; enable it strictly under change control or break-glass diagnostics.', difficulty: 'Principal' },
      { q: 'What Day-1 checks confirm a Nexus 9300 is healthy before configuring production VLANs and routing?', a: 'B1-B2: Verify the NX-OS version, module status, boot variable, free bootflash space, and zero core dumps. Senior Detail: Validate `show version`, `show module` (`ok`), `show boot` (matching `boot nxos`), `show cores` (empty), `show environment` (power/fans/temp), and `show system resources` so hardware or image corruption is caught before live traffic onboarding.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });

  // 2. NX-OS vs IOS & IOS-XE Side-by-Side
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-vs-ios-iosxe',
    title: 'NX-OS vs IOS & IOS-XE Side-by-Side: Avoiding Catalyst Engineer Pitfalls',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate high-risk Catalyst-to-Nexus translation errors covering `copy run start`, default `switchport` behavior, `no` command semantics, `vrf context`, and dedicated OOB `mgmt0` syntax.',
    tags: ['NX-OS', 'IOS-XE', 'Catalyst', 'CLI', 'Migration', 'Day-1'],
    overview: 'Experienced Catalyst IOS/IOS-XE engineers frequently cause avoidable Day-1 outages on Nexus switches because familiar commands either behave differently or do not exist. On **NX-OS**, `write memory` is absent by default, Ethernet ports on many Nexus 9000 platforms default to **Layer 3 (`no switchport`)** or **admin down**, `no` clears or defaults parameters strictly per hierarchy, VRFs use **`vrf context`**, and OOB management resides in a dedicated **`vrf management`** attached to **`interface mgmt0`**.',
    keyConcepts: [
      { term: 'Configuration Saving (`copy running-config startup-config` vs `wr`)', detail: 'NX-OS does not ship a built-in `write memory` command (though engineers sometimes create a CLI alias—never rely on aliases during automated scripts or console recovery). Always execute `copy running-config startup-config` and verify persistence.' },
      { term: 'Default Interface Mode (`switchport` vs `no switchport`) & `no` Semantics', detail: 'Unlike Catalyst access switches where ports default to L2 `switchport`, Nexus 9000 interfaces often boot in L3 routed mode (`system default switchport` toggles this globally) and `shutdown` by default. Furthermore, `no <feature>` removes the entire feature configuration block—not just pauses it!' },
      { term: '`vrf context` & Dedicated `mgmt0` Separation', detail: 'IOS/IOS-XE uses `vrf definition <name>` and `ip vrf forwarding <name>`. NX-OS defines VRFs with `vrf context <name>` and attaches interfaces with `vrf member <name>` before configuring `ip address` (changing VRF membership wipes interface IP addresses).' }
    ],
    architectureDetails: [
      { term: 'Interface Naming, Port-Channel & `switchport` Gotchas', title: 'Interface Naming, Port-Channel & `switchport` Gotchas', detail: 'NX-OS names 10G/25G/100G ports uniformly as `Ethernet1/1` (`e1/1`) rather than `GigabitEthernet` or `TenGigabitEthernet`. Applying `vrf member` after `ip address` deletes the IP address on NX-OS—always apply `no switchport` and `vrf member` first, then configure IPv4/IPv6 addressing.' },
      { term: 'Hidden Configuration & `show running-config all`', title: 'Hidden Configuration & `show running-config all`', detail: 'NX-OS suppresses many default settings in `show running-config`, including `system default switchport` or CoPP policies depending on profile. Using `show running-config all` and `show running-config <feature>` prevents false assumptions about interface defaults or timer inheritance.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Running `no feature vpc`, `no feature bgp`, or `no feature ospf` on NX-OS immediately terminates the daemon and purges every associated stanza from `running-config`—including port-channel vPC bindings and BGP neighbor sessions. Never execute `no feature` as a quick "restart" step; use `restart <process>` or `shutdown` under an approved change window instead.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying `system default switchport`, VRF memberships, or removing any `feature`, capture a named checkpoint (`checkpoint pre-catalyst-cutover`). If interface IP bindings or feature stanzas disappear unexpectedly, execute `rollback running-config checkpoint pre-catalyst-cutover` rather than manually retyping erased lines.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS L3 Routed Port & VRF Binding Sequence vs IOS-XE (Simulated evidence)',
        label: 'NX-OS L3 Routed Port & VRF Binding Sequence vs IOS-XE (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  vrf context CORP-PROD
    ip route 10.200.0.0/16 10.10.1.1
  interface Ethernet1/49
    description UPLINK-TO-SPINE-01
    no switchport
    vrf member CORP-PROD
    ip address 10.10.1.2/30
    no shutdown
end
copy running-config startup-config`
      },
      {
        title: 'NX-OS Defaults, `show running-config all` & L2 Switchport Verification (Simulated evidence)',
        label: 'NX-OS Defaults, `show running-config all` & L2 Switchport Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show running-config all | include "system default switchport"
show interface Ethernet1/1 switchport
show vrf CORP-PROD interface
show running-config interface Ethernet1/49`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Ethernet1/49` shows `no switchport`, active membership in `CORP-PROD`, and `10.10.1.2/30` intact because `vrf member` preceded `ip address`. `copy running-config startup-config` completes with `[########################################] 100%`.',
    comparisonTable: {
      title: 'Cisco IOS / IOS-XE vs Cisco NX-OS Operational Syntax Matrix',
      headers: ['Task / Concept', 'Cisco IOS / IOS-XE (Catalyst)', 'Cisco NX-OS (Nexus 9000)'],
      rows: [
        ['Save Config', '`write memory` or `copy run start`', '`copy running-config startup-config` (no native `wr`)'],
        ['VRF Definition', '`vrf definition PROD`', '`vrf context PROD`'],
        ['Assign Interface to VRF', '`vrf forwarding PROD`', '`vrf member PROD` (must precede `ip address`)'],
        ['Default Port Mode', 'L2 `switchport` on Catalyst switches', 'Often L3 (`no switchport`) unless `system default switchport` set'],
        ['Enable Protocol', 'Always available (`router bgp`)', 'Must activate module first (`feature bgp`)'],
        ['Disable Protocol Risk', '`no router bgp` deletes BGP block', '`no feature bgp` kills daemon & deletes all BGP config globally'],
        ['OOB Management', '`GigabitEthernet0/0` in `Mgmt-vrf`', '`interface mgmt0` permanently in `vrf context management`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Interface IPv4 address silently disappears immediately after assigning `vrf member`',
        causes: [
          'Engineer configured `ip address` before `vrf member <name>`, mirroring an IOS-XE muscle-memory habit without realizing NX-OS strips L3 addresses on VRF transition.',
          'Automation script applied `ip address` and `vrf member` out of order.'
        ],
        resolution: [
          'Re-apply `vrf member <name>` first and then `ip address <addr>/<mask>` in sequence.',
          'Audit templates so `no switchport` -> `vrf member` -> `ip address` -> `no shutdown` is enforced deterministically.'
        ]
      },
      {
        symptom: 'Switch loses entire BGP/vPC configuration after engineer runs `no feature vpc` or `no feature bgp` to "reset" a stuck peer',
        causes: [
          'Mistaking `no feature` for a harmless soft reset instead of a complete daemon teardown and config purge.',
          'No pre-change checkpoint saved prior to troubleshooting.'
        ],
        resolution: [
          'Recover immediately using `rollback running-config checkpoint <name>` if a checkpoint exists, or compare `startup-config` against `running-config` via `show diff rollback-patch startup-config running-config`.',
          'Standardize `clear bgp ... soft` or `shutdown` at neighbor/domain level instead of `no feature`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Safe IOS-XE to NX-OS Configuration Translation Drill',
      objectives: ['Convert a Catalyst IOS-XE VRF uplink and trunk access port into valid NX-OS syntax', 'Verify configuration persistence without relying on `wr` aliases'],
      steps: [
        'Create `checkpoint pre-drill` before editing any interface.',
        'Configure `vrf context LAB-VRF` and bind `Ethernet1/49` using the strict order `no switchport`, `vrf member LAB-VRF`, `ip address 198.51.100.2/30`, `no shutdown`.',
        'Verify `show running-config interface Ethernet1/49`, save with `copy running-config startup-config`, and verify zero unsaved diff against startup.'
      ]
    },
    interviewQA: [
      { q: 'Why does changing `vrf member` on an existing NX-OS L3 interface cause an immediate connectivity drop?', a: 'B1-B2: Assigning an interface to a VRF automatically removes its IP address on NX-OS. Senior Detail: Just like IOS-XE `vrf forwarding`, NX-OS separates routing tables by VRF context and clears the existing `ip address` / `ipv6 address` when `vrf member` changes. Always sequence `no switchport`, `vrf member <vrf>`, and `ip address` together in one atomic change or session.', difficulty: 'Senior' },
      { q: 'What is the operational danger of executing `no feature bgp` or `no feature vpc` during live troubleshooting?', a: 'B1-B2: It deletes all configuration for that protocol across the entire switch, not just turns it off temporarily. Senior Detail: `no feature <name>` instructs SysMgr to terminate the daemon and purge every dependent stanza from `running-config`, including neighbors, route-maps, or vPC port-channel bindings. Always use `shutdown` on the neighbor/protocol instance or `clear` commands instead.', difficulty: 'Senior' },
      { q: 'How do you check whether a Nexus 9000 defaults ports to Layer 2 or Layer 3 out of the box?', a: 'B1-B2: Check `show running-config all` for `system default switchport`. Senior Detail: NX-OS hides default global settings in standard `show running-config`. Inspecting `show running-config all | include switchport` reveals whether `system default switchport` and `system default switchport shutdown` are active before connecting access or uplink cables.', difficulty: 'Senior' },
      { q: 'Why should production runbooks forbid relying on a `cli alias name wr copy running-config startup-config`?', a: 'B1-B2: Custom aliases do not exist on freshly wiped switches, console recovery images, or unconfigured peers. Senior Detail: Relying on `wr` aliases creates brittle automation and muscle-memory failures during RMA replacements or loader/console recovery. Enforcing native `copy running-config startup-config` guarantees identical behavior across every Nexus switch and release.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 NX-OS 10.3(x) System Management Configuration Guide', url: REFS.nxos103SysMgmt }
    ]
  });

  // 3. Feature Activation, Dependencies & Licensing Behavior
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-feature-activation',
    title: 'Feature Activation, Dependencies & Licensing Behavior',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Control NX-OS modular daemon footprint via `feature` and `feature-set` activation, understand cross-feature dependencies (`lacp`, `vpc`, `bgp`, `nxapi`), and manage Smart Licensing compliance states.',
    tags: ['NX-OS', 'feature', 'vPC', 'LACP', 'BGP', 'Smart Licensing'],
    overview: 'NX-OS enforces a **pay-as-you-activate** process model: protocols and services do not spawn user-space daemons or expose CLI syntax until explicitly activated via `feature <name>` or `install feature-set <name>`. Understanding **feature prerequisites** (such as `feature lacp` for LACP port-channels, `feature interface-vlan` for SVIs, and `feature nv overlay` for VXLAN) alongside **Honor-based / Smart Licensing** entitlements prevents Day-1 deployment stalls and unexpected audit non-compliance.',
    keyConcepts: [
      { term: '`show feature` & Modular Daemon Spawning', detail: 'Running `show feature` displays every available feature, its instance number, and `enabled`/`disabled` state. Enabling `feature ospf`, `feature bgp`, or `feature nxapi` dynamically starts the corresponding SysMgr process and unlocks its configuration hierarchy.' },
      { term: 'Cross-Feature Dependencies & `feature-set`', detail: 'Many Nexus capabilities require stacked prerequisites: SVI routing needs `feature interface-vlan`; active-active vPC port-channels normally require `feature vpc` plus `feature lacp`; EVPN VXLAN fabrics require `feature bgp`, `feature nv overlay`, and `nv overlay evpn`.' },
      { term: 'Cisco Smart Licensing Using Policy (SLP) & Honor Mode', detail: 'Modern NX-OS 10.x switches validate Advantage/Essentials/Premier feature entitlements via **Smart Licensing Using Policy (SLP)** or legacy Smart Licensing. Many features operate under honor/enforcement warnings depending on tier, while telemetry and compliance reports track usage (`show license usage`).' }
    ],
    architectureDetails: [
      { term: 'Minimal Attack Surface & Memory Footprint', title: 'Minimal Attack Surface & Memory Footprint', detail: 'Keeping unused features disabled (`telnetServer`, `http-server`, `rip`, `eigrp`, `bash-shell`) saves control-plane RAM, reduces MTS IPC traffic, and shrinks the switch security attack surface during vulnerability scans.' },
      { term: 'Licensing Tiers Across Nexus 9000 Deployments', title: 'Licensing Tiers Across Nexus 9000 Deployments', detail: 'Base L2 switching, LACP, and static routing sit in lower tiers; full OSPF/BGP/PIM/VXLAN EVPN require Data Center Networking Essentials or Advantage tiers (`show license usage`). Always confirm entitlement availability in Cisco Smart Software Manager (CSSM) before enabling Advantage features in production.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Deactivating a feature (`no feature <name>`) does not merely stop the process—it permanently strips all dependent configuration from `running-config` and tears down active forwarding adjacencies (e.g., `no feature interface-vlan` drops every SVI). Also, certain hardware/TCAM carving changes (`hardware access-list tcam region`) require a switch reload to take effect.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-feature-change` and `show feature > bootflash:pre-feature.txt` before enabling or disabling any feature. If enabling a feature triggers unexpected memory pressure or license warning alerts, disable the newly added feature only if no production dependencies rely on it, or roll back cleanly to `pre-feature-change`.' }
    ],
    cliConfigs: [
      {
        title: 'Day-1 Standard Nexus 9000 Feature Activation Profile (Simulated evidence)',
        label: 'Day-1 Standard Nexus 9000 Feature Activation Profile (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature interface-vlan
  feature lacp
  feature vpc
  feature ospf
  feature bgp
  feature lldp
  feature nxapi
  no feature telnet
end
copy running-config startup-config`
      },
      {
        title: 'Feature State & Smart Licensing Compliance Verification (Simulated evidence)',
        label: 'Feature State & Smart Licensing Compliance Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show feature | include enabled
show feature-set
show license usage
show license status`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show feature | include enabled` lists `bgp`, `interface-vlan`, `lacp`, `lldp`, `nxapi`, `ospf`, and `vpc` as `enabled`, while `telnet` stays `disabled`. `show license status` confirms SLP policy reporting status without expired evaluation blocks.',
    comparisonTable: {
      title: 'Common NX-OS Features, Purpose & Operational Dependencies',
      headers: ['Feature Command', 'Daemon / Role', 'Key Prerequisite / Caution'],
      rows: [
        ['`feature interface-vlan`', 'Creates L3 SVI (`interface VlanX`)', 'Required before any SVI gateway IP can exist'],
        ['`feature lacp`', 'Enables IEEE 802.3ad LACP', 'Required for `channel-group X mode active`'],
        ['`feature vpc`', 'Enables Virtual PortChannel domain', 'Requires `mgmt0` or L3 keepalive + peer-link'],
        ['`feature bgp`', 'Spawns BGP routing daemon', 'Often paired with `nv overlay evpn` in fabrics'],
        ['`feature nxapi`', 'Exposes REST/JSON-RPC API over HTTPS', 'Bind TLS cert & restrict via ACL/mgmt VRF'],
        ['`feature telnet`', 'Cleartext legacy management', 'Must remain disabled in hardened production']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CLI rejects `interface Vlan100` or `channel-group 10 mode active` with `Invalid command` during Day-1 staging',
        causes: [
          '`feature interface-vlan` or `feature lacp` has not been activated yet.',
          'Configuration template attempted to apply interface stanzas before global `feature` lines.'
        ],
        resolution: [
          'Run `show feature | include vlan|lacp` to verify activation state.',
          'Enable `feature interface-vlan` and `feature lacp` at the top of Day-1 golden templates before interface blocks.'
        ]
      },
      {
        symptom: 'Syslog reports Smart Licensing authorization/reporting warnings after enabling `feature bgp` or `feature nv overlay`',
        causes: [
          'Switch cannot reach CSSM/CSLU via `vrf management` or lacks an offline RUM (Resource Utilization Measurement) reporting workflow.',
          'Installed entitlement tier does not cover Data Center Advantage features.'
        ],
        resolution: [
          'Verify `show license status` and `ping <cslu-ip> vrf management` for transport connectivity.',
          'Upload offline RUM usage reports to CSSM or procure the matching Advantage license tier before production sign-off.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Feature Dependency & Hardening Baseline',
      objectives: ['Activate required Day-1 features in dependency order', 'Verify unused insecure features (`telnet`) are disabled and license usage is audited'],
      steps: [
        'Run `show feature` and document which daemons are enabled out of the box.',
        'Enable `feature interface-vlan`, `feature lacp`, `feature lldp`, and `feature vpc`, then confirm `feature telnet` is disabled.',
        'Inspect `show license usage` and verify every active feature maps to an approved license entitlement.'
      ]
    },
    interviewQA: [
      { q: 'Why does NX-OS reject valid commands like `interface Vlan10` or `router bgp` on a fresh switch?', a: 'B1-B2: Those features are not turned on yet with the `feature` command. Senior Detail: NX-OS keeps unused protocol daemons unloaded until explicitly enabled via `feature interface-vlan` or `feature bgp`. Until SysMgr starts the daemon, VSH does not register its CLI parse nodes.', difficulty: 'Senior' },
      { q: 'What happens to a Nexus switch when you run `no feature interface-vlan` during troubleshooting?', a: 'B1-B2: Every SVI interface and its IP/HSRP configuration is immediately erased. Senior Detail: Disabling a feature terminates its SysMgr service and removes all dependent configuration from `running-config`. Always use `shutdown` on individual SVIs or capture a checkpoint before touching global `feature` statements.', difficulty: 'Senior' },
      { q: 'How does Smart Licensing Using Policy (SLP) behave on NX-OS 10.4(x) in air-gapped data centers?', a: 'B1-B2: Switches track feature usage locally and report offline rather than immediately blocking traffic. Senior Detail: Under SLP, Nexus 9000 switches do not require persistent real-time Internet reachability to CSSM; operators can use an on-prem CSLU or export Resource Utilization Measurement (RUM) reports periodically to maintain license compliance in air-gapped environments.', difficulty: 'Principal' },
      { q: 'Which features should be verified as disabled during a Day-1 security baseline audit on Nexus 9000?', a: 'B1-B2: Legacy cleartext or unnecessary shells like `telnet`, unauthenticated HTTP, and `bash-shell`. Senior Detail: `show feature | include enabled` should exclude `telnet`, unencrypted `nxapi` HTTP listeners, and unused routing protocols (`rip`, `eigrp`), leaving `bash-shell` disabled outside approved diagnostic windows.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });

  // 4. Management Interfaces (mgmt0) & Management VRF
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-mgmt0-vrf-oob',
    title: 'Management Interfaces (mgmt0) & Management VRF: Day-1 OOB Isolation',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect out-of-band (OOB) management isolation using `interface mgmt0` and `vrf context management`, preventing control/data-plane routing leaks and ensuring Day-1 SSH/AAA/NTP reachability.',
    tags: ['NX-OS', 'mgmt0', 'vrf management', 'OOB', 'Day-1', 'Routing'],
    overview: 'Every Cisco Nexus 9000 switch includes a dedicated out-of-band Ethernet port (**`interface mgmt0`**) permanently bound to **`vrf context management`**. Unlike in-band SVIs or `Loopback` interfaces in the `default` VRF, `mgmt0` connects directly to the supervisor CPU management NIC and cannot switch or route transit production traffic. Proper Day-1 configuration of `mgmt0` and `vrf context management` static routing guarantees deterministic OOB access for SSH, AAA, Syslog, NTP, and vPC Peer-Keepalive isolation.',
    keyConcepts: [
      { term: 'Hard Plane Isolation (`mgmt0` Cannot Transit Data)', detail: 'Packets received on `mgmt0` terminate strictly at the supervisor control plane; the Nexus ASIC will never forward production tenant traffic between `mgmt0` and front-panel `Ethernet1/x` ports.' },
      { term: 'Explicit `use-vrf management` Requirement', detail: 'Management services such as SSH/SCP, TACACS+, RADIUS, Syslog, NTP, SNMP, and `ping` default to the `default` VRF unless explicitly pointed to `vrf management`. Missing `use-vrf management` is a leading cause of Day-1 management failures.' },
      { term: 'OOB Gateway Independence & vPC Peer-Keepalive', detail: '`vrf context management` maintains its own `ip route 0.0.0.0/0 <oob-gw>` table completely separate from data-plane BGP/OSPF tables—allowing safe OOB access and vPC Peer-Keepalive monitoring even during total fabric routing failures.' }
    ],
    architectureDetails: [
      { term: 'Day-1 Bring-Up & POAP / ZTP Reachability', title: 'Day-1 Bring-Up & POAP / ZTP Reachability', detail: 'During Day-1 staging or PowerOn Auto Provisioning (POAP), engineers connect `mgmt0` to a dedicated management leaf switch on an RFC 1918 OOB VLAN (`192.0.2.x` or `10.250.x.x` in documentation). Always configure `speed`/`duplex` negotiation explicitly if connecting to legacy 100M/1G OOB switches, and verify link state (`show interface mgmt0`) before remote cutover.' },
      { term: 'In-Band Backup Access Design', title: 'In-Band Backup Access Design', detail: 'If the physical OOB network fails, engineers still need deterministic fallback access. Configure an isolated in-band management `Loopback` (e.g., in `default` or dedicated `INBAND-MGMT` VRF) protected by control-plane ACLs (`access-class`), while keeping OOB `mgmt0` as the primary path.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never bridge `mgmt0` into a production data VLAN or assign an IP overlapping `default` VRF subnets without strict firewalling. Additionally, do not rely on `mgmt0` for high-throughput file transfers or large telemetry streams if `mgmt0` shares a constrained 1G OOB switch upstream.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Never change `mgmt0` IP, subnet mask, or `vrf context management` default route over an active `mgmt0` SSH session without either a local serial console connected or an alternate in-band SSH path verified. Save `checkpoint pre-mgmt-change` and test new reachability from a second terminal before saving to `startup-config`.' }
    ],
    cliConfigs: [
      {
        title: 'Day-1 `mgmt0` & `vrf context management` OOB Configuration (Simulated evidence)',
        label: 'Day-1 `mgmt0` & `vrf context management` OOB Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  interface mgmt0
    description OOB-MGMT-SWITCH-PORT-01
    vrf member management
    ip address 192.0.2.11/24
    no shutdown
  vrf context management
    ip route 0.0.0.0/0 192.0.2.1
end
copy running-config startup-config`
      },
      {
        title: 'OOB Reachability & Management VRF Routing Verification (Simulated evidence)',
        label: 'OOB Reachability & Management VRF Routing Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface mgmt0
show ip route vrf management
ping 192.0.2.100 vrf management source 192.0.2.11
show sockets connection | include 22`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface mgmt0` shows `mgmt0 is up`, `Internet Address is 192.0.2.11/24`, `show ip route vrf management` displays `0.0.0.0/0` via `192.0.2.1`, and `ping 192.0.2.100 vrf management` returns 5/5 replies (0% packet loss in OOB test).',
    troubleshooting: [
      {
        symptom: 'Switch is reachable via `mgmt0` from local OOB subnet (`192.0.2.0/24`) but unreachable from jump hosts in other subnets',
        causes: [
          'Default route `ip route 0.0.0.0/0 <gw>` was accidentally entered in global config (`default` VRF) instead of inside `vrf context management`.',
          'Upstream OOB management router lacks return route or blocks SSH TCP/22.'
        ],
        resolution: [
          'Check `show ip route vrf management`—if `0.0.0.0/0` is missing, configure it under `vrf context management`.',
          'Remove any erroneous `0.0.0.0/0` from `default` VRF if it interferes with data-plane routing.'
        ]
      },
      {
        symptom: '`ping 192.0.2.100` fails from CLI even though `mgmt0` is up and SSH from jump host works',
        causes: [
          'Engineer omitted `vrf management` on the `ping` or `copy scp:` command, causing NX-OS to source from `default` VRF.',
          'Source interface or VRF selection in SCP/TFTP omitted `vrf management`.'
        ],
        resolution: [
          'Always specify `vrf management` in operational commands: `ping 192.0.2.100 vrf management` and `copy scp://... bootflash: vrf management`.',
          'Configure `ip domain-lookup` and management daemons explicitly with `use-vrf management`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Day-1 OOB Management Bring-Up & Isolation Check',
      objectives: ['Configure `mgmt0` and `vrf context management` static routing cleanly', 'Prove routing isolation between `default` VRF and `management` VRF'],
      steps: [
        'Assign `192.0.2.11/24` to `interface mgmt0` under `vrf member management` and configure `ip route 0.0.0.0/0 192.0.2.1` inside `vrf context management`.',
        'Run `show ip route` (default VRF) vs `show ip route vrf management` to confirm zero route leakage between OOB and data plane.',
        'Verify OOB reachability using `ping 192.0.2.1 vrf management` and test `copy running-config scp://... vrf management` backup syntax.'
      ]
    },
    interviewQA: [
      { q: 'Can `mgmt0` on a Nexus 9000 ever forward traffic from a front-panel Ethernet port?', a: 'B1-B2: No, `mgmt0` is strictly for control-plane management and cannot switch or route user traffic. Senior Detail: `mgmt0` connects directly to the supervisor CPU management interface and is permanently isolated in `vrf context management`. It never participates in hardware ASIC transit forwarding between front-panel ports.', difficulty: 'Senior' },
      { q: 'What is the most common reason an engineer cannot reach an NTP or TACACS+ server over `mgmt0` after configuring the IP?', a: 'B1-B2: They forgot to place the default route inside `vrf context management` or forgot `use-vrf management` on the service. Senior Detail: In NX-OS, global `ip route` entries apply to the `default` VRF, and administrative clients default to `default` VRF unless explicitly configured with `use-vrf management` (or `vrf management`).', difficulty: 'Senior' },
      { q: 'Why is `mgmt0` commonly paired with vPC Peer-Keepalive, and when should you avoid it?', a: 'B1-B2: `mgmt0` gives an independent out-of-band link for keepalives, unless the OOB switch is a single point of failure. Senior Detail: Using `mgmt0` via `vrf management` isolates vPC Peer-Keepalive from the Peer-Link and data plane. However, if both switches connect through an unstable shared OOB hub or distant routed hop, a dedicated point-to-point L3 keepalive link in a separate VRF reduces false split-brain risk.', difficulty: 'Principal' },
      { q: 'How do you safely modify the IP address of `mgmt0` on a remote production Nexus switch?', a: 'B1-B2: Always have console or secondary in-band SSH access ready before changing `mgmt0`. Senior Detail: Changing `mgmt0` over an active SSH session terminates the session mid-change. Verify serial console server access (or an ACL-protected in-band loopback SSH session), create a checkpoint, apply the new IP/route atomically, and verify before running `copy running-config startup-config`.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });


  // 5. AAA, TACACS+ & RADIUS Administration on NX-OS
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-aaa-tacacs-radius',
    title: 'AAA, TACACS+ & RADIUS Administration on NX-OS (RFC 8907 & RFC 9887)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Deploy centralized AAA authentication, authorization, and command accounting on NX-OS using TACACS+ and RADIUS in `vrf management`, mitigating legacy RFC 8907 MD5 XOR obfuscation risks with RFC 9887 TLS 1.3 or strict OOB isolation and local fallback.',
    tags: ['NX-OS', 'AAA', 'TACACS+', 'RADIUS', 'RFC 8907', 'RFC 9887', 'Security'],
    overview: 'Centralized **Authentication, Authorization, and Accounting (AAA)** on Cisco NX-OS enforces per-user identity, role mapping, and full CLI audit trails across Nexus data centers. While **TACACS+ (`RFC 8907`)** provides separate authentication/authorization/accounting and per-command authorization unavailable in **RADIUS (`RFC 2865`)**, engineers must account for a critical protocol limitation: classic **RFC 8907** transmits a **12-byte cleartext header** and protects the packet body only via **MD5 XOR pseudo-random pad obfuscation**, not modern authenticated encryption—making **`RFC 9887` (TACACS+ over TLS 1.3)** or strict isolated OOB transport mandatory in high-security designs.',
    keyConcepts: [
      { term: 'RFC 8907 Security Caveat vs RFC 9887 TLS 1.3', detail: 'Classic TACACS+ (`RFC 8907`, TCP/49) leaves the 12-byte header unencrypted (exposing session IDs, flags, and packet lengths) and obscures the body by XORing an MD5 hash stream derived from session ID, shared secret, version, and sequence number. Weak/reused shared keys allow offline cracking or known-plaintext recovery; **`RFC 9887`** addresses this by wrapping TACACS+ in **TLS 1.3** (TCP/300) with mutual certificate verification.' },
      { term: 'TACACS+ vs RADIUS (`RFC 2865`) Functional Split', detail: 'RADIUS (`RFC 2865`, UDP/1812-1813) combines authentication and authorization into a single Access-Accept response and only hashes the User-Password attribute (unless wrapped in RadSec/TLS), making per-command CLI authorization impractical. TACACS+ separates A-A-A so every `configure terminal` command can be individually authorized and logged.' },
      { term: 'Local Fallback & Console Break-Glass Survival', detail: 'NX-OS AAA method lists (`aaa authentication login default group TACACS_GRP local`) fall back to the local user database **only when all remote servers are unreachable/timed out**—never on an explicit `REJECT` for a bad password. Console login (`console`) must preserve a tested break-glass local admin path so an ISE/TACACS+ outage never locks out physical/serial recovery.' }
    ],
    architectureDetails: [
      { term: 'Command Accounting & Role Mapping (`cisco-av-pair`)', title: 'Command Accounting & Role Mapping (`cisco-av-pair`)', detail: 'Configure `aaa accounting default group TACACS_GRP` so every configuration and exec command is logged with username, timestamp, VTY/IP source, and command string. Map users to NX-OS roles via TACACS+ attribute `shell:roles="network-admin"` or `shell:roles="network-operator"` returned from Cisco ISE.' },
      { term: 'Management VRF & Source Interface Binding', title: 'Management VRF & Source Interface Binding', detail: 'Bind the TACACS+ server group to `use-vrf management` and `source-interface mgmt0` so AAA packets never leak across data-plane VRFs or shift source IPs dynamically. Keep shared keys high-entropy, rotated via vault automation, and never embedded in Git.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Classic `RFC 8907` TACACS+ over untrusted or shared WAN/campus paths is vulnerable to traffic analysis (12-byte cleartext header) and MD5 XOR key-weakness attacks; deploy **`RFC 9887` TLS 1.3** wherever supported by both switch software and AAA server (or encapsulate inside an isolated OOB management network / IPsec tunnel). Also, misordering `aaa authentication login default` without `local` fallback—or failing to verify local `admin` credentials—causes immediate lockout if TACACS+ goes unreachable.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always keep a verified `network-admin` SSH session open AND serial console access ready before activating AAA changes. Create `checkpoint pre-aaa-cutover` prior to applying `aaa authentication`/`aaa authorization`, validate login + command authorization from a second SSH window, and issue `rollback running-config checkpoint pre-aaa-cutover` from the held session if new logins fail.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS TACACS+ AAA Configuration in `vrf management` with Local Fallback (Simulated evidence)',
        label: 'NX-OS TACACS+ AAA Configuration in `vrf management` with Local Fallback (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature tacacs+
  tacacs-server directed-request
  tacacs-server host 192.0.2.50 key 0 <REPLACE_WITH_VAULT_TACACS_SECRET>
  tacacs-server host 192.0.2.51 key 0 <REPLACE_WITH_VAULT_TACACS_SECRET>
  aaa group server tacacs+ TACACS_OOB_GRP
    server 192.0.2.50
    server 192.0.2.51
    use-vrf management
    source-interface mgmt0
    deadtime 5
  aaa authentication login default group TACACS_OOB_GRP local
  aaa authentication login console local
  aaa authorization commands default group TACACS_OOB_GRP local
  aaa accounting default group TACACS_OOB_GRP
end
copy running-config startup-config`
      },
      {
        title: 'AAA Server Reachability, Role & Accounting Audit (Simulated evidence)',
        label: 'AAA Server Reachability, Role & Accounting Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show tacacs-server
show aaa groups
show aaa authentication
show accounting log | last 20
test aaa group TACACS_OOB_GRP netops_audit <REPLACE_WITH_TEST_TOKEN>`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show tacacs-server` lists `192.0.2.50` and `192.0.2.51` active on port 49, `show aaa groups` confirms `use-vrf management` and `source-interface mgmt0`, and `show accounting log` records every executed command alongside username and timestamp.',
    comparisonTable: {
      title: 'TACACS+ (RFC 8907 / RFC 9887) vs RADIUS (RFC 2865) on NX-OS',
      headers: ['Attribute', 'Classic TACACS+ (RFC 8907)', 'TACACS+ over TLS (RFC 9887)', 'RADIUS (RFC 2865)'],
      rows: [
        ['Transport Protocol', 'TCP port 49', 'TCP port 300 (TLS 1.3)', 'UDP ports 1812 / 1813 (or RadSec TCP/2083)'],
        ['Packet Confidentiality', '12-byte cleartext header + MD5 XOR body obfuscation (legacy risk)', 'Full TLS 1.3 authenticated encryption + X.509 auth', 'Only User-Password attribute obfuscated (unless RadSec TLS)'],
        ['A-A-A Separation', 'Independent Auth, Authz, Accounting', 'Independent Auth, Authz, Accounting', 'Combined Auth + Authz in Access-Accept'],
        ['Per-Command CLI Authz', 'Native per-command granularity', 'Native per-command granularity', 'Limited (primarily login role assignment)'],
        ['Primary NX-OS Use Case', 'Legacy isolated OOB CLI management', 'Modern zero-trust encrypted CLI AAA', 'Dot1x / MAB or basic login fallback']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Authorized engineers are denied login immediately even though `local` fallback is configured, while TACACS+ server is reachable',
        causes: [
          'TACACS+ server returned an explicit `FAIL/REJECT` due to mismatched AD group, expired password, or wrong shared secret—which does NOT trigger `local` fallback.',
          'Shared secret mismatch causes TACACS+ body de-obfuscation failure and authentication rejection.'
        ],
        resolution: [
          'Inspect ISE/TACACS+ Live Logs and run `show tacacs-server` to verify server status and shared key alignment.',
          'Confirm `aaa authentication login console local` remains functional on physical/console server for break-glass recovery without relying on remote fallback.'
        ]
      },
      {
        symptom: 'TACACS+ login succeeds, but user lands in `network-operator` read-only mode instead of `network-admin`',
        causes: [
          'TACACS+ authorization profile omitted `shell:roles="network-admin"` custom attribute.',
          '`aaa authorization commands default` or `role` name mismatch between ISE policy and NX-OS local RBAC.'
        ],
        resolution: [
          'Verify `show user-account` and `show privilege` (or `show role`) inside the active session.',
          'Return `shell:roles="network-admin"` (or exact custom role name) in the TACACS+ shell profile and verify via `test aaa group`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Hardened AAA Cutover with Console Recovery Verification',
      objectives: ['Configure TACACS+ authentication, command authorization, and accounting bound to `vrf management`', 'Verify deterministic local fallback when the remote AAA server is unreachable'],
      steps: [
        'Create `checkpoint pre-aaa` and verify a local break-glass account exists with `role network-admin`.',
        'Apply `feature tacacs+`, server group `TACACS_OOB_GRP` with `use-vrf management`, and `aaa authentication login console local`.',
        'Verify `show accounting log` captures every CLI change, then simulate OOB AAA reachability loss (ACL block in lab) to confirm `local` fallback activates after deadtime.'
      ]
    },
    interviewQA: [
      { q: 'What cryptographic weakness exists in RFC 8907 TACACS+, and how does RFC 9887 solve it?', a: 'B1-B2: Classic TACACS+ leaves a 12-byte header unencrypted and uses outdated MD5 XOR obfuscation, whereas RFC 9887 wraps TACACS+ in TLS 1.3. Senior Detail: Per RFC 8907, the 12-byte TACACS+ header is sent in cleartext and the payload is merely XORed with an MD5 pseudo-random pad using a static shared secret—vulnerable to passive metadata analysis and weak-secret attacks. RFC 9887 mandates TLS 1.3 (TCP/300) with X.509 certificates for modern confidentiality and integrity.', difficulty: 'Principal' },
      { q: 'Why does `local` fallback NOT protect you if a TACACS+ server rejects a user with an invalid key or policy mismatch?', a: 'B1-B2: NX-OS only uses `local` when the TACACS+ server fails to respond, not when it actively says No. Senior Detail: In AAA method lists (`group TACACS_OOB_GRP local`), `local` triggers solely on server `ERROR`/timeout (unreachable). If the server replies `FAIL`, authentication terminates immediately. This is why `aaa authentication login console local` and a held admin session are mandatory during AAA changes.', difficulty: 'Senior' },
      { q: 'Why do enterprises prefer TACACS+ over RADIUS for Nexus switch CLI administration?', a: 'B1-B2: TACACS+ controls and logs individual CLI commands, while RADIUS mainly handles initial login. Senior Detail: RADIUS (`RFC 2865`) bundles authentication and authorization into one Access-Accept packet, making granular per-command authorization cumbersome. TACACS+ separates authentication, authorization, and accounting so NOC engineers can be restricted to `show` and specific `interface` commands while every CLI execution is audited.', difficulty: 'Senior' },
      { q: 'What happens if you omit `use-vrf management` inside `aaa group server tacacs+` on a Nexus 9000?', a: 'B1-B2: The switch tries to reach the TACACS+ server through the default data-plane VRF instead of `mgmt0`. Senior Detail: Because `mgmt0` resides in `vrf context management`, omitting `use-vrf management` causes AAA packets to route out `default` VRF—resulting in silent timeouts, dead server marking, and unexpected fallback to local accounts.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'RFC 8907 — The Terminal Access Controller Access-Control System Plus (TACACS+) Protocol', url: REFS.rfc8907 },
      { label: 'RFC 2865 — Remote Authentication Dial In User Service (RADIUS)', url: REFS.rfc2865 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt }
    ]
  });

  // 6. Role-Based Access Control (RBAC)
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-rbac-roles',
    title: 'Role-Based Access Control (RBAC): Custom Roles & Least-Privilege Auditing',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Replace flat privilege-15 access with NX-OS Role-Based Access Control (`role name`, `network-admin`, `network-operator`, `vdc-operator`), enforcing command/feature/interface rules and least-privilege audits.',
    tags: ['NX-OS', 'RBAC', 'Security', 'Least Privilege', 'network-admin', 'Audit'],
    overview: 'Unlike classic IOS privilege levels (`0–15`) that lack granular scope boundaries, **Cisco NX-OS RBAC** evaluates user permissions through **named roles** built from ordered permit/deny rules over commands, features, and interface/VLAN scopes. Properly engineered custom roles prevent Tier-1 operators or automation service accounts from inadvertently altering BGP, vPC, or AAA configurations while still granting full diagnostic or scoped port-provisioning access.',
    keyConcepts: [
      { term: 'Built-In Roles (`network-admin`, `network-operator`, `vdc-admin`, `vdc-operator`)', detail: '`network-admin` has unrestricted read/write control across the entire switch (including `bash-shell` if enabled). `network-operator` provides global read-only `show` access. `vdc-admin`/`vdc-operator` restrict management scope on VDC-capable platforms (such as Nexus 7000).' },
      { term: 'Custom `role name` Rules & Ordering', detail: 'Custom roles evaluate numbered `rule <seq> {permit | deny} {read | read-write} {command | feature <name>}` statements sequentially. Rules can further narrow permissions using `interface` or `vlan` policies (`interface policy deny`, `permit interface Ethernet1/1-24`).' },
      { term: 'Least-Privilege Service Accounts for Automation', detail: 'Ansible, Terraform, or telemetry collectors using NX-API or SSH should never authenticate as `network-admin` when read-only (`network-operator`) or narrow port-provisioning roles suffice—limiting blast radius if an automation token leaks.' }
    ],
    architectureDetails: [
      { term: 'Union of Multiple Roles & Deny Precedence', title: 'Union of Multiple Roles & Deny Precedence', detail: 'A local user or TACACS+ session (`shell:roles="roleA roleB"`) receives the **union** of permitted operations across all assigned roles—meaning if Role A permits a command and Role B omits it, the user is permitted. Explicit `deny` rules inside a single role match by lowest sequence number first.' },
      { term: 'Interface & VLAN Scope Policies', title: 'Interface & VLAN Scope Policies', detail: 'NX-OS RBAC lets server-ops or rack-and-stack teams configure edge access ports (`Ethernet1/1-32`) and tenant VLANs (`100-199`) while denying access to spine uplinks (`Ethernet1/49-54`) and vPC Peer-Links.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assign a broad read-write role alongside a narrow role thinking the narrow role restricts it—NX-OS combines assigned roles **additively** (union). Also, misconfigured `role` definitions for automation accounts without `feature` scope testing can silently fail Ansible/NX-API commits mid-playbook.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Test every new custom role with a dedicated non-production test account (`show role name <role>`) before pushing it to TACACS+/ISE profiles. Keep `checkpoint pre-rbac-update` before modifying local accounts or role rules so any accidental admin-role lockout or automation break can be reverted via rollback instantaneously.' }
    ],
    cliConfigs: [
      {
        title: 'Custom Scoped Access-Port Provisioner Role & Read-Only Telemetry Account (Simulated evidence)',
        label: 'Custom Scoped Access-Port Provisioner Role & Read-Only Telemetry Account (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  role name TOR-ACCESS-PROVISIONER
    description Scoped edge port provisioning only; uplinks denied
    rule 10 permit read
    rule 20 permit read-write feature interface
    rule 30 deny read-write command *feature*
    rule 40 deny read-write command *vpc*
    interface policy deny
      permit interface Ethernet1/1-40
  username svc_telemetry password 0 <REPLACE_WITH_VAULT_PASSWORD> role network-operator
  username ops_dc_tech password 0 <REPLACE_WITH_VAULT_PASSWORD> role TOR-ACCESS-PROVISIONER
end
copy running-config startup-config`
      },
      {
        title: 'RBAC Role Matrix & User Privilege Audit Commands (Simulated evidence)',
        label: 'RBAC Role Matrix & User Privilege Audit Commands (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show role
show role name TOR-ACCESS-PROVISIONER
show user-account
show privilege`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show role name TOR-ACCESS-PROVISIONER` displays ordered rules permitting read-write only on `Ethernet1/1-40` while blocking global `feature` and `vpc` commands; `show user-account` confirms `svc_telemetry` holds strictly `network-operator`.',
    comparisonTable: {
      title: 'NX-OS Built-In & Custom RBAC Roles Comparison',
      headers: ['Role Name', 'Write Scope', 'Typical Consumer', 'Audit Risk / Control'],
      rows: [
        ['`network-admin`', 'Full switch config + `bash-shell` (if enabled)', 'Senior NetEng / Break-glass local admin', 'Restrict to senior staff + break-glass vault'],
        ['`network-operator`', 'Read-only (`show` commands across features)', 'NOC Tier-1, Telemetry/Read-only API pollers', 'Cannot modify state; verify no secret leaks in `show run`'],
        ['`vdc-admin` / `vdc-operator`', 'Scoped to single VDC (chassis platforms)', 'Multi-tenant VDC admin/viewer (N7K)', 'Not applicable on single-VDC N9K platforms'],
        ['Custom `role name`', 'Granular rules + interface/VLAN allowlists', 'Automation bots, DC rack technicians', 'Remember multi-role assignment is additive (union)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Custom RBAC user receives `Permission denied for the role` when modifying an allowed edge port description',
        causes: [
          'Role permitted `interface` feature without `interface policy` covering the specific port range or lacked `permit read-write command configure terminal*`.',
          'Missing `permit read` rule prevented VSH from querying prerequisite state.'
        ],
        resolution: [
          'Inspect `show role name <role>` and verify rule sequence order (`rule 10` through `rule 40`) plus `interface policy` ranges.',
          'Add explicit `permit read-write feature interface` and test interactively as that user before closing the ticket.'
        ]
      },
      {
        symptom: 'A user assigned both `network-operator` and `network-admin` via TACACS+ still has full write rights despite `network-operator` being listed first',
        causes: [
          'Engineer assumed the first or most restrictive role wins, whereas NX-OS grants the union of all assigned roles.'
        ],
        resolution: [
          'Audit ISE/TACACS+ authorization policies so each AD group returns strictly one intended role in `shell:roles`.',
          'Verify effective session roles with `show role` / `show user-account` while logged in as the test user.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Least-Privilege RBAC Design & Audit',
      objectives: ['Build a scoped custom role for DC technicians that protects spine uplinks (`Ethernet1/49-54`)', 'Verify additive role union behavior and audit local accounts'],
      steps: [
        'Create role `TOR-ACCESS-PROVISIONER` allowing read access globally and read-write access strictly on `Ethernet1/1-40`.',
        'Log in as `ops_dc_tech` and verify `description` changes succeed on `Ethernet1/10` but fail on `Ethernet1/49` and `router bgp`.',
        'Run `show user-account` and remove any unused default or legacy local accounts while retaining one verified vault-managed break-glass `network-admin`.'
      ]
    },
    interviewQA: [
      { q: 'How does NX-OS evaluate permissions if a user is assigned two different RBAC roles simultaneously?', a: 'B1-B2: The user gets the combined permissions of both roles—the broader role wins. Senior Detail: NX-OS calculates effective authorization as the union of all roles assigned to the session (`shell:roles`). Assigning `network-operator` alongside `network-admin` still grants full `network-admin` rights; only rules within a single custom role use sequence-ordered `deny`/`permit` precedence.', difficulty: 'Senior' },
      { q: 'What is the difference between `network-operator` and `network-admin` regarding sensitive configuration visibility?', a: 'B1-B2: `network-operator` can run `show` commands but cannot change the switch configuration. Senior Detail: While `network-operator` blocks configuration writes, it can still view operational state and non-masked `show running-config` sections unless restricted by custom `deny` rules or type-6/AES password encryption (`service password-encryption` / master key). Always audit what `network-operator` automation accounts can read.', difficulty: 'Principal' },
      { q: 'How do you restrict a DC technician to configuring access ports without touching spine uplinks or vPC Peer-Links?', a: 'B1-B2: Create a custom `role name` with an `interface policy` allowing only edge ports. Senior Detail: Define a custom role permitting `read-write feature interface`, explicitly denying `feature`/`vpc` commands, and enforcing `interface policy deny` with `permit interface Ethernet1/1-40` so uplinks (`1/49-54`) remain protected.', difficulty: 'Senior' },
      { q: 'Why is NX-OS RBAC superior to classic IOS privilege levels 0–15 for automation accounts?', a: 'B1-B2: IOS privilege levels are flat hierarchies, whereas NX-OS RBAC scopes exact commands, features, and ports. Senior Detail: In IOS, privilege level 15 gives total control and lower levels require tedious per-command `privilege exec level` overrides with poor interface scoping. NX-OS RBAC natively separates feature trees, read/write modes, and interface/VLAN policies—ideal for least-privilege CI/CD service accounts.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });

  // 7. Configuration Persistence, Checkpoints & show diff rollback-patch
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-config-checkpoints',
    title: 'Configuration Persistence, Checkpoints & Change Auditing (`show diff`)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master NX-OS configuration persistence (`running-config`, `startup-config`, bootflash backups), named `checkpoint` snapshots, and pre/post-change auditing via `show diff rollback-patch`.',
    tags: ['NX-OS', 'Checkpoint', 'show diff', 'Backup', 'Change Audit', 'Persistence'],
    overview: 'Safe data center operations require knowing **exactly** what changed between two points in time and retaining recoverable configuration backups off-box. Cisco NX-OS provides native **configuration checkpoints** (`checkpoint <name>`) and a syntactic diff engine (**`show diff rollback-patch`**) that computes the minimal ordered CLI delta between `startup-config`, `running-config`, and up to 10 user/system checkpoints—turning configuration persistence and peer review into deterministic engineering controls.',
    keyConcepts: [
      { term: '`checkpoint` Snapshots (User vs System)', detail: 'NX-OS stores up to 10 user-created checkpoints in persistent storage alongside automatic system checkpoints created before rollback or certain feature removals. A checkpoint captures the complete feature-ordered switch state at an instant in time.' },
      { term: '`show diff rollback-patch` Change Auditing', detail: 'Unlike line-by-line text `diff`, `show diff rollback-patch checkpoint <A> running-config` (or `startup-config running-config`) generates the **exact ordered NX-OS CLI patch**—including `interface` submodes and dependency ordering—needed to transform state B back to state A or inspect unsaved drift.' },
      { term: 'Off-Box Backup Persistence via `vrf management`', detail: 'Local checkpoints survive `running-config` edits, but hardware failure requires off-box backups. Regularly export `copy running-config scp://... vrf management` (or `bootflash:` pre-change snapshots) to version-controlled Git/backup servers.' }
    ],
    architectureDetails: [
      { term: 'Pre-Change & Post-Change Audit Workflow', title: 'Pre-Change & Post-Change Audit Workflow', detail: 'Every production change window follows four steps: (1) verify `show diff rollback-patch startup-config running-config` is empty (no hidden unsaved drift), (2) create `checkpoint CHG1234-PRE`, (3) apply change and audit `show diff rollback-patch checkpoint CHG1234-PRE running-config` for peer sign-off, and (4) run `copy running-config startup-config` plus off-box SCP backup.' },
      { term: 'Checkpoint Limits & Naming Hygiene', title: 'Checkpoint Limits & Naming Hygiene', detail: 'Because NX-OS caps user checkpoints (typically 10), stale checkpoints must be pruned (`no checkpoint <old>`) or important milestones exported to `bootflash:backups/` (`checkpoint <name> file bootflash:...`) so critical Day-1 baselines are never overwritten.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never execute `copy running-config startup-config` blindly at the start of a change window without first checking `show diff rollback-patch startup-config running-config`—otherwise you silently commit someone else’s unapproved, half-finished `running-config` edits into `startup-config`. Also note that checkpoints do not back up external files on `bootflash:` such as custom Python scripts or TLS private keys.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Export both a named internal checkpoint (`checkpoint CHG-PRE`) and a bootflash ASCII snapshot (`copy running-config bootflash:pre-chg.cfg`). If a checkpoint slot is accidentally purged or exceeds the 10-checkpoint limit, `bootflash:pre-chg.cfg` preserves an independent fallback record for manual or `configure replace` recovery.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Change Drift Check, Checkpoint Creation & Off-Box SCP Backup (Simulated evidence)',
        label: 'Pre-Change Drift Check, Checkpoint Creation & Off-Box SCP Backup (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show diff rollback-patch startup-config running-config
checkpoint CHG4821-PRE description "Baseline before Leaf11 BGP policy update"
show checkpoint summary
copy running-config bootflash:CHG4821-pre.cfg
copy running-config scp://backup_svc@192.0.2.80/nexus/leaf11-pre.cfg vrf management`
      },
      {
        title: 'Post-Change Audit & Persistence Commit (Simulated evidence)',
        label: 'Post-Change Audit & Persistence Commit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show diff rollback-patch checkpoint CHG4821-PRE running-config
show accounting log | last 15
copy running-config startup-config
show diff rollback-patch startup-config running-config`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-change `show diff rollback-patch startup-config running-config` returns zero unexpected lines; `show checkpoint summary` lists `CHG4821-PRE`; post-change diff displays strictly the intended BGP route-map lines; and final `startup-config` vs `running-config` diff is empty.',
    comparisonTable: {
      title: 'NX-OS Configuration Snapshot & Diff Mechanisms',
      headers: ['Mechanism', 'Storage Location', 'Retention / Limit', 'Primary Purpose'],
      rows: [
        ['`running-config`', 'Volatile RAM', 'Lost on reload unless saved', 'Active live switch configuration'],
        ['`startup-config`', 'NVRAM / Bootflash persistent store', 'Survives reboot', 'Boot-time golden configuration'],
        ['`checkpoint <name>`', 'System internal checkpoint DB', 'Up to 10 user checkpoints', 'Fast atomic rollback & `show diff` baseline'],
        ['`checkpoint file bootflash:...`', 'Bootflash filesystem', 'Limited only by disk space', 'Long-term local file snapshot beyond 10-slot cap'],
        ['Off-box SCP / Git Backup', 'External backup server via `vrf management`', 'Indefinite (versioned)', 'Disaster recovery & RMA switch replacement']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Attempt to create `checkpoint CHG4822-PRE` fails because maximum checkpoint limit (10) is reached',
        causes: [
          'Accumulated ad-hoc checkpoints from previous change windows were never cleaned up.',
          'Automated scripts created new checkpoints on every run without pruning.'
        ],
        resolution: [
          'Run `show checkpoint summary` to review timestamps and descriptions.',
          'Delete obsolete checkpoints (`no checkpoint <old-name>`) or archive them to bootflash before creating `CHG4822-PRE`.'
        ]
      },
      {
        symptom: '`show diff rollback-patch startup-config running-config` reveals unexpected un-saved changes right before a scheduled maintenance window',
        causes: [
          'A prior engineer edited `running-config` manually and forgot `copy running-config startup-config`—or abandoned a partial change.',
          'Transient automation run aborted before commit.'
        ],
        resolution: [
          'Inspect `show accounting log` to identify who made the unsaved edits and whether they are intentional production state.',
          'Escalate/confirm with the change owner before either saving or reverting—never overwrite blind.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pre/Post-Change Audit with `checkpoint` & `show diff`',
      objectives: ['Detect unsaved configuration drift before making edits', 'Generate a peer-reviewable rollback patch diff and off-box backup'],
      steps: [
        'Run `show diff rollback-patch startup-config running-config` to confirm a clean baseline.',
        'Create `checkpoint LAB-PRE`, modify a test VLAN name or interface description, and inspect `show diff rollback-patch checkpoint LAB-PRE running-config`.',
        'Verify how `show diff rollback-patch running-config checkpoint LAB-PRE` reverses the direction to show exact revert commands.'
      ]
    },
    interviewQA: [
      { q: 'Why should an engineer ALWAYS run `show diff rollback-patch startup-config running-config` before starting a Nexus change?', a: 'B1-B2: It shows any unsaved edits sitting in `running-config` before you touch the switch. Senior Detail: If a previous engineer forgot to save valid production changes—or left broken half-configured stanzas unsaved—running `copy run start` blindly either permanently commits broken config or masks the true baseline. Checking the diff first exposes unsaved drift immediately.', difficulty: 'Senior' },
      { q: 'How does `show diff rollback-patch` differ from a standard Unix text `diff`?', a: 'B1-B2: It produces valid hierarchical NX-OS CLI commands in the exact execution order needed, not raw text lines. Senior Detail: Standard text diffs ignore CLI submode context (`vrf context`, `interface`) and dependency ordering (e.g., creating a route-map before referencing it). `show diff rollback-patch` parses the configuration tree and outputs an executable rollback or forward patch.', difficulty: 'Senior' },
      { q: 'What is the maximum user checkpoint limit on Nexus 9000, and how do you preserve long-term baselines?', a: 'B1-B2: NX-OS limits internal user checkpoints to 10, so export long-term snapshots to `bootflash:` or an external SCP server. Senior Detail: `show checkpoint summary` tracks up to 10 named user checkpoints; hitting the cap blocks new checkpoints. Export milestone baselines via `checkpoint <name> file bootflash:<file>` and `copy running-config scp://... vrf management` into Git/RANCID/Oxidized.', difficulty: 'Senior' },
      { q: 'What critical items are NOT captured inside an NX-OS `checkpoint` or `startup-config`?', a: 'B1-B2: External files on `bootflash:` such as Python scripts, TLS private keys/certs, or EPLD firmware images. Senior Detail: Checkpoints record NX-OS configuration state, not arbitrary filesystem artifacts in `bootflash:` or `volatile:`. During RMA or disaster recovery, teams must back up trustpoint keys, custom telemetry/POAP scripts, and NX-OS image binaries separately.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });

  // 8. Configuration Rollback, Session Manager & Local Console Recovery
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-rollback-recovery',
    title: 'Configuration Rollback, Session Manager & Local Console Recovery',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute atomic rollback via `rollback running-config checkpoint`, stage multi-line changes safely with Configuration Session Manager (`configure session`), and perform deterministic local console / loader recovery.',
    tags: ['NX-OS', 'Rollback', 'Session Manager', 'Console Recovery', 'Atomic Commit', 'Disaster Recovery'],
    overview: 'Applying high-risk routing, ACL, or `mgmt0` changes line-by-line in global `configure terminal` exposes the switch to partial-apply outages if SSH drops mid-change. **Cisco NX-OS** provides two defensive safeguards: **Configuration Session Manager (`configure session`)** for staged verification and atomic `commit`, and **`rollback running-config checkpoint`** (`atomic` vs `best-effort` vs `stop-at-first-failure`) for deterministic backout—paired with physical serial console and **`loader>`** recovery workflows when remote access is lost.',
    keyConcepts: [
      { term: 'Atomic Rollback (`rollback running-config checkpoint <name> atomic`)', detail: 'NX-OS supports three rollback modes: **`atomic`** (verifies the entire rollback patch and aborts cleanly if any single step fails, preventing half-rolled-back states), `best-effort` (skips failing lines and applies the rest), and `stop-at-first-failure`. Always prefer `atomic` first.' },
      { term: 'Configuration Session Manager (`configure session <name>`)', detail: 'Unlike immediate `configure terminal`, `configure session` buffers configuration edits inside a private staging session (`verify` checks syntax and hardware resource/ACL availability, `show configuration session <name>` previews changes, and `commit` applies them atomically). Note: `configure session` supports select features (ACLs, QoS, interfaces)—check feature compatibility.' },
      { term: 'Local Console & `loader>` Break-Glass Recovery', detail: 'When OOB `mgmt0` and in-band SSH are both unreachable, recovery relies on the **RJ-45 / USB serial console** (9600 8N1) connected to an out-of-band terminal server. If a corrupted `startup-config` or missing boot variable drops the switch to `loader>`, engineers boot a verified `nxos64` image (`boot nxos64-cs...`) or reset lost admin credentials safely during physical maintenance.' }
    ],
    architectureDetails: [
      { term: 'System Rollback Checkpoint & Execution Logs', title: 'System Rollback Checkpoint & Execution Logs', detail: 'Every time you invoke `rollback running-config`, NX-OS automatically saves a `system-rollback-checkpoint` before applying the rollback—allowing you to undo even an accidental rollback if needed. Inspect `show rollback log exec` and `show rollback log verify` to audit every command executed during rollback.' },
      { term: 'Change Window Safety Guardrails (Reload-In / Console Hold)', title: 'Change Window Safety Guardrails (Reload-In / Console Hold)', detail: 'Unlike IOS `reload in 10`, NX-OS lacks a native built-in `reload in` command without EEM/scheduler (`feature scheduler`). Therefore, high-risk management/AAA/routing changes rely on (1) verified serial console server reachability, (2) `checkpoint` + `rollback`, and/or (3) an approved EEM/Python dead-man timer script tested in staging.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Running `rollback running-config checkpoint <name> atomic` across changes that toggle major TCAM-carving settings or remove/re-add `feature` blocks may fail verification if hardware resources are transiently busy—in which case blind `best-effort` rollback can leave interfaces shut or VRFs half-bound. Always inspect `show rollback log verify` before falling back from `atomic` to `best-effort`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Stage risky ACL or interface edits inside `configure session` with `verify` first; keep an active serial console session open (`console` local auth verified); execute `rollback running-config checkpoint <PRE> atomic` upon any anomaly; and if all management planes lock up without saving `running-config`, power-cycle physically/PDU to reboot cleanly into the untouched `startup-config`.' }
    ],
    cliConfigs: [
      {
        title: 'Staged ACL Change via Configuration Session Manager & Verify (Simulated evidence)',
        label: 'Staged ACL Change via Configuration Session Manager & Verify (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure session ACL-MGMT-UPDATE
  ip access-list OOB-SSH-ALLOW
    10 permit tcp 192.0.2.0/24 any eq 22
    20 deny ip any any log
  show configuration session ACL-MGMT-UPDATE
  verify
  commit
end`
      },
      {
        title: 'Atomic Checkpoint Rollback & Rollback Audit Verification (Simulated evidence)',
        label: 'Atomic Checkpoint Rollback & Rollback Audit Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
rollback running-config checkpoint CHG4821-PRE atomic
show rollback log verify
show rollback log exec
show checkpoint summary | include system-rollback`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `verify` inside `configure session ACL-MGMT-UPDATE` returns `Verification successful` before `commit` modifies live traffic; `rollback running-config checkpoint CHG4821-PRE atomic` logs `Rollback completed successfully` in `show rollback log exec`.',
    troubleshooting: [
      {
        symptom: '`rollback running-config checkpoint <name> atomic` aborts with verification error without reverting configuration',
        causes: [
          'A target feature or hardware resource state changed incompatibly (e.g., TCAM region mismatch or locked port-channel state) between checkpoint creation and rollback.',
          'Another admin still holds an uncommitted `configure session` lock on the same feature.'
        ],
        resolution: [
          'Check `show rollback log verify` and `show configuration session summary` for resource locks or exact failing line.',
          'Clear stale unused sessions (`no configure session <stale>`) or remediate the blocking line manually before retrying `atomic` rollback.'
        ]
      },
      {
        symptom: 'Switch drops to `loader>` prompt after reload or upgrade and fails to boot NX-OS automatically',
        causes: [
          'Administrator updated image on `bootflash:` without updating `boot nxos bootflash:<new-image>` and saving `startup-config`.',
          'Corrupted or missing boot image file on `bootflash:`.'
        ],
        resolution: [
          'Connect via serial console (9600 8N1), list images at `loader>` with `dir`, and boot a known-good image via `boot nxos64-cs.10.4.x.bin`.',
          'Once in NX-OS, validate MD5/SHA256 checksum, set `boot nxos bootflash:<image>`, and save `copy running-config startup-config`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Session Manager Staging & Atomic Rollback Drill',
      objectives: ['Stage and verify an ACL update inside `configure session` before committing', 'Perform an atomic rollback and verify the audit trail'],
      steps: [
        'Create `checkpoint PRE-ROLLBACK-LAB` and confirm `show configuration session summary` is clear.',
        'Open `configure session LAB-ACL`, add an access-list, run `show configuration session LAB-ACL` and `verify`, then `commit`.',
        'Execute `rollback running-config checkpoint PRE-ROLLBACK-LAB atomic` and inspect `show rollback log exec` to verify clean restoration.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between `atomic` and `best-effort` rollback modes in Cisco NX-OS?', a: 'B1-B2: `atomic` succeeds completely or aborts cleanly without partial changes, while `best-effort` skips errors and applies what it can. Senior Detail: `rollback running-config checkpoint <name> atomic` pre-validates every generated patch command against current system state; if any line fails verification, NX-OS aborts and leaves the switch undisturbed rather than creating an unpredictable half-reverted config.', difficulty: 'Senior' },
      { q: 'When would you use `configure session` instead of `configure terminal`, and what is its limitation?', a: 'B1-B2: Use `configure session` to stage, verify, and atomically commit changes like ACLs or QoS, but not every NX-OS feature supports it. Senior Detail: Configuration Session Manager prevents partial ACL application mid-typing by verifying hardware TCAM capacity before `commit`. However, certain global/protocol commands outside session-supported features still require `configure terminal`, so validate feature compatibility in lab first.', difficulty: 'Principal' },
      { q: 'If an engineer locks out all SSH and `mgmt0` access in `running-config` without saving `startup-config`, what options recover the switch?', a: 'B1-B2: Connect via the physical serial console or reboot the switch cleanly so it loads the untouched `startup-config`. Senior Detail: First attempt serial console recovery using `aaa authentication login console local` and run `rollback running-config checkpoint <PRE>`. If console access is also unavailable, a controlled PDU power cycle boots the switch back to the unaltered `startup-config`—which is why never saving unverified `mgmt0`/AAA edits is a mandatory discipline.', difficulty: 'Senior' },
      { q: 'How does NX-OS protect you if you accidentally roll back to the wrong checkpoint?', a: 'B1-B2: NX-OS automatically captures a `system-rollback-checkpoint` right before running any rollback. Senior Detail: Before executing `rollback running-config`, SysMgr/checkpoint engine snapshots the pre-rollback `running-config` into a system-managed checkpoint visible in `show checkpoint summary`, enabling immediate reversal of the rollback itself.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });


  // 9. NTP, DNS, Syslog & Administrative Services in vrf management
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-ntp-dns-syslog',
    title: 'NTP, DNS, Syslog & Administrative Services in vrf management',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Standardize NTP (RFC 5905), DNS resolution, and structured Syslog (RFC 5424) inside `vrf management` for accurate fabric event correlation, X.509 certificate validation, and centralized SIEM auditing.',
    tags: ['NX-OS', 'NTP', 'DNS', 'Syslog', 'vrf management', 'RFC 5424', 'RFC 5905'],
    overview: 'Accurate distributed telemetry and forensic incident timelines depend on synchronized clocks and reliable log shipping across every Nexus spine and leaf. On **Cisco NX-OS**, **NTP (`RFC 5905`)**, **DNS (`ip name-server`)**, and **Syslog (`RFC 5424`)** must be explicitly bound to **`use-vrf management`** and **`mgmt0`** source interfaces so OOB administrative telemetry never competes with tenant traffic or silently fails in the `default` VRF.',
    keyConcepts: [
      { term: 'NTP (`RFC 5905`) Clock Discipline & Certificate Trust', detail: 'Authenticated NTP (`ntp server <ip> use-vrf management`, `ntp source-interface mgmt0`) keeps timestamps synchronized within milliseconds across leaf/spine pairs—essential for correlating BGP/BFD flaps, TLS/X.509 validity checks, and `accounting log` forensic timelines.' },
      { term: 'Syslog (`RFC 5424`) Severity, Milliseconds & SIEM Forwarding', detail: 'Configuring `logging timestamp milliseconds` and `logging server <ip> 6 use-vrf management` (severity `informational` or `notifications`) plus `logging source-interface mgmt0` ensures syslog records retain sub-second event ordering and consistent switch origin IP at the SIEM.' },
      { term: 'DNS Resolution Scoped to Management VRF', detail: 'NX-OS separates DNS client lookups by VRF (`vrf context management` -> `ip domain-name ...`, `ip name-server <ip> use-vrf management`). Avoid blocking CLI responsiveness by disabling unintended broadcast lookups (`no ip domain-lookup` in `default` VRF if unrouted).' }
    ],
    architectureDetails: [
      { term: 'Dual Stratum-1/2 NTP Redundancy & Authentication', title: 'Dual Stratum-1/2 NTP Redundancy & Authentication', detail: 'Always configure at least **three** independent NTP sources (or two internal Stratum-2 servers backed by diverse Stratum-1 clocks) using symmetric authentication keys (`ntp authentication-key`) where supported so a single drifting or spoofed clock cannot skew fabric-wide timestamps.' },
      { term: 'Syslog Buffer Sizing & Rate-Limiting Guardrails', title: 'Syslog Buffer Sizing & Rate-Limiting Guardrails', detail: 'Set `logging logfile messages 5 size 4194304` and `logging monitor` / `logging console` carefully: leaving `logging console 7` (debugging) enabled on serial consoles can freeze CPU scheduling during link-flap storms, whereas `logging level` tuning preserves critical `0–4` alerts without overwhelming control-plane CPU.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never send `logging console 7` (debug) or unthrottled interface flap debugs to a 9600-baud serial console during a fabric outage; slow serial UART backpressure can stall VSH and control-plane responsiveness. Also verify NTP server reachability before enabling strict TLS certificate validation (`RFC 5905`), because an unsynchronized hardware clock (e.g., year 1970/2000) causes valid X.509 certificates to fail validation.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep `checkpoint pre-admin-services` before modifying NTP keys, syslog destinations, or DNS settings. If a noisy syslog severity floods your SIEM or blocks console output, immediately issue `no logging console` (or raise threshold to `logging console 3`) and roll back to `pre-admin-services` cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Day-1 NTP, DNS & Syslog Configuration in `vrf management` (Simulated evidence)',
        label: 'Day-1 NTP, DNS & Syslog Configuration in `vrf management` (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  clock timezone UTC 0 0
  ntp server 192.0.2.60 prefer use-vrf management
  ntp server 192.0.2.61 use-vrf management
  ntp source-interface mgmt0
  vrf context management
    ip domain-name dc.example.internal
    ip name-server 192.0.2.53 192.0.2.54
  logging server 192.0.2.70 6 use-vrf management facility local7
  logging source-interface mgmt0
  logging timestamp milliseconds
  logging console 3
  logging monitor 5
end
copy running-config startup-config`
      },
      {
        title: 'NTP Synchronization, Logging & DNS Verification (Simulated evidence)',
        label: 'NTP Synchronization, Logging & DNS Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show clock
show ntp peer-status
show ntp status
show logging status
show logging last 20`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ntp peer-status` marks `192.0.2.60` with `*` (synchronized peer) and low offset/jitter, `show logging status` confirms `192.0.2.70` active in `vrf management` with `mgmt0` source, and `show logging last 20` displays millisecond-precision UTC timestamps.',
    comparisonTable: {
      title: 'NX-OS Administrative Services: VRF Default vs Management Binding',
      headers: ['Service', 'RFC / Standard', 'Management VRF Binding Syntax', 'Operational Impact if Unbound'],
      rows: [
        ['NTP', 'RFC 5905', '`ntp server <ip> use-vrf management`', 'Clock drifts; TLS certs & log correlation fail'],
        ['Syslog', 'RFC 5424', '`logging server <ip> <sev> use-vrf management`', 'SIEM receives zero OOB logs during fabric events'],
        ['DNS Client', 'RFC 1035', '`vrf context management` -> `ip name-server`', 'Hostnames fail to resolve over `mgmt0`'],
        ['SNMP Traps', 'RFC 3414 / 3416', '`snmp-server host <ip> ... use-vrf management`', 'NMS traps drop silently in `default` VRF']
      ]
    },
    troubleshooting: [
      {
        symptom: '`show ntp peer-status` displays `reach 0` or stays stuck on `.INIT.` after configuring NTP servers',
        causes: [
          'Missing `use-vrf management` on `ntp server` statement.',
          'Firewall between `mgmt0` and NTP server blocks UDP port 123 or asymmetric return path drops replies.'
        ],
        resolution: [
          'Verify `show running-config | include ntp` includes `use-vrf management` and `ntp source-interface mgmt0`.',
          'Test basic OOB reachability (`ping 192.0.2.60 vrf management`) and verify UDP/123 rule on OOB firewall.'
        ]
      },
      {
        symptom: 'SIEM shows switch logs arriving with erratic timestamps or missing millisecond ordering across a vPC pair',
        causes: [
          'Local timezone differs across switches instead of standardized UTC (`clock timezone UTC 0 0`).',
          '`logging timestamp milliseconds` is disabled, collapsing multiple sub-second port-channel flaps into identical second stamps.'
        ],
        resolution: [
          'Standardize `clock timezone UTC 0 0` and `logging timestamp milliseconds` across all Nexus switches.',
          'Verify `show ntp status` confirms synchronized stratum on both vPC peers.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Standardized OOB NTP & RFC 5424 Syslog Alignment',
      objectives: ['Bind NTP, DNS, and Syslog deterministically to `vrf management` and `mgmt0`', 'Validate UTC millisecond timestamps and console severity protection'],
      steps: [
        'Configure `clock timezone UTC 0 0`, dual `ntp server ... use-vrf management`, and `ntp source-interface mgmt0`.',
        'Configure `logging server 192.0.2.70 6 use-vrf management`, `logging timestamp milliseconds`, and cap `logging console 3`.',
        'Run `show ntp peer-status` and `show logging status` to confirm active sync and zero `default`-VRF leakage.'
      ]
    },
    interviewQA: [
      { q: 'Why should data center switches always use `clock timezone UTC 0 0` and `logging timestamp milliseconds`?', a: 'B1-B2: UTC avoids daylight-saving confusion across sites, and milliseconds let you see the exact order of rapid network events. Senior Detail: During a vPC or BGP outage, dozens of link-down, LACP, and BFD events fire within a single second. Millisecond UTC timestamps allow accurate cross-device correlation in SIEM tools without timezone or DST offset errors.', difficulty: 'Senior' },
      { q: 'How can an unsynchronized NTP clock break NX-API or gNMI TLS operations?', a: 'B1-B2: If the switch clock is wrong, valid security certificates look expired or not yet valid. Senior Detail: X.509 certificate validation (`notBefore` / `notAfter`) relies on accurate system time. A switch booting with a stale hardware clock rejects valid CA/server certificates or causes clients to reject the switch certificate until NTP (`RFC 5905`) synchronizes.', difficulty: 'Senior' },
      { q: 'What happens if `logging console 7` is left enabled on a Nexus 9000 during an intense control-plane event?', a: 'B1-B2: Flooding debug messages to the slow serial port can lag the switch CLI and CPU. Senior Detail: Serial UART consoles run at 9600 bps; streaming high-rate informational/debug syslog (`level 6/7`) synchronously blocks console output buffers and increases supervisor CPU load. Production baselines cap `logging console` at severity `3` (`errors`) or `4` (`warnings`) while shipping `level 6` asynchronously over `mgmt0` to SIEM.', difficulty: 'Principal' },
      { q: 'Why must `use-vrf management` be specified independently on NTP and Syslog even after configuring `vrf context management`?', a: 'B1-B2: NX-OS management clients default to the `default` VRF unless you explicitly tell each service to use `management`. Senior Detail: `vrf context management` creates the routing table for `mgmt0`, but individual daemons (`ntpd`, `syslogd`, `tacacs`) instantiate sockets in `default` VRF unless bound with `use-vrf management` and `source-interface mgmt0`.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'RFC 5424 — The Syslog Protocol', url: REFS.rfc5424 },
      { label: 'RFC 5905 — Network Time Protocol Version 4 (NTPv4)', url: REFS.rfc5905 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt }
    ]
  });

  // 10. SNMPv3 & Streaming Telemetry Foundations
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-snmp-telemetry',
    title: 'SNMPv3 & Model-Driven Streaming Telemetry (gRPC / gNMI) Foundations',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast legacy SNMP polling overhead against hardened SNMPv3 (`authPriv`) and push-based gRPC/gNMI model-driven streaming telemetry (`feature telemetry`) on Nexus 9000 switches.',
    tags: ['NX-OS', 'SNMPv3', 'Streaming Telemetry', 'gRPC', 'gNMI', 'Observability'],
    overview: 'Legacy **SNMPv1/v2c** polling wastes supervisor CPU walking large MIB trees every 5 minutes, creates blind spots for sub-second microbursts, and leaks cleartext community strings. On **Cisco NX-OS 10.4(x)**, enterprises harden legacy NMS integrations with **SNMPv3 `authPriv` (SHA-2/AES-128)** strictly over `vrf management`, while adopting **Model-Driven Streaming Telemetry (`feature telemetry` / gRPC / gNMI)** to push structured YANG/OpenConfig counters at sub-second to 10-second cadence with far lower control-plane overhead.',
    keyConcepts: [
      { term: 'SNMPv3 `authPriv` vs Cleartext SNMPv1/v2c', detail: 'Never deploy SNMPv1/v2c community strings in production. SNMPv3 (`priv` = authentication + encryption) enforces USM user credentials with SHA authentication and AES-128 privacy, paired with read-only views and management-subnet ACLs.' },
      { term: 'SNMP Polling Overhead vs Push Streaming Telemetry', detail: 'Repeated `snmpbulkwalk` queries across thousands of VLANs, ARP entries, and interface counters trigger heavy VSH/MTS/SNMPD CPU spikes and coarse 5-minute averages. **Model-driven telemetry** pushes binary Protobuf/GPB or JSON metrics over persistent gRPC/HTTP2 streams directly from NX-OS internal data stores.' },
      { term: 'gNMI & YANG Sensor Paths (`Cisco-NX-OS-device` & OpenConfig)', detail: 'NX-OS supports both dial-out (`telemetry` destination-group) and dial-in **gNMI** (`feature grpc` / `feature telemetry`) subscriptions targeting native Cisco YANG paths (`System/intf-items`) or vendor-neutral OpenConfig models (`openconfig-interfaces`).' }
    ],
    architectureDetails: [
      { term: 'SNMPv3 Trap & Poll Hardening in `vrf management`', title: 'SNMPv3 Trap & Poll Hardening in `vrf management`', detail: 'Always bind SNMPv3 trap hosts with `use-vrf management`, restrict SNMP polling access via `snmp-server user <uname> network-operator auth sha <auth> priv aes-128 <priv> use-ipv4acl MGMT-SNMP-ACL`, and avoid write-access RW strings unless explicitly required by legacy provisioning.' },
      { term: 'Telemetry Cadence, Microbursts & Collector Sizing', title: 'Telemetry Cadence, Microbursts & Collector Sizing', detail: 'Streaming telemetry lets data center teams sample ASIC buffer drops, QoS queue depths, and interface counters every `5000–10000 ms` (or event-driven `on-change` for BGP/interface state). Size collector pipelines (Telegraf/Influx/Prometheus) and `mgmt0` bandwidth before enabling sub-5-second intervals across hundreds of leaves.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Sub-second streaming intervals (`sample-interval 1000`) over large wildcard YANG sensor paths (such as full RIB/MAC tables) can saturate `mgmt0` 1G uplinks or spike `telemetry` daemon CPU. Start with targeted interface, CPU, and BGP neighbor sensor paths at `10000 ms` (`10 s`) or event-driven `on-change` subscriptions, and never deploy unauthenticated/unencrypted gRPC endpoints on shared networks.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Save `checkpoint pre-telemetry` before activating `feature telemetry` or modifying SNMPv3 USM keys. If telemetry subscriptions spike supervisor CPU (`show processes cpu sort | include telemetry|snmpd`), pause the subscription (`no subscription <id>`) or roll back cleanly via `rollback running-config checkpoint pre-telemetry`.' }
    ],
    cliConfigs: [
      {
        title: 'Hardened SNMPv3 `authPriv` & Management ACL Configuration (Simulated evidence)',
        label: 'Hardened SNMPv3 `authPriv` & Management ACL Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ip access-list MGMT-SNMP-ACL
    10 permit ip 192.0.2.75/32 any
    20 deny ip any any log
  snmp-server user nms_ro_v3 network-operator auth sha <REPLACE_WITH_VAULT_AUTH> priv aes-128 <REPLACE_WITH_VAULT_PRIV> localizedkey use-ipv4acl MGMT-SNMP-ACL
  snmp-server host 192.0.2.75 informs version 3 priv nms_ro_v3 use-vrf management
  snmp-server source-interface informs mgmt0
  snmp-server enable traps link
end
copy running-config startup-config`
      },
      {
        title: 'Model-Driven Streaming Telemetry (gRPC Dial-Out) Baseline (Simulated evidence)',
        label: 'Model-Driven Streaming Telemetry (gRPC Dial-Out) Baseline (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature telemetry
  telemetry
    destination-profile
      use-vrf management
      source-interface mgmt0
    destination-group 100
      ip address 192.0.2.76 port 57500 protocol gRPC encoding GPB
    sensor-group 100
      data-source NX-API
      path sys/intf/phys-[eth1/49]/dbgIfIn sample-interval 10000
    subscription 100
      dst-grp 100
      snsr-grp 100 sample-interval 10000
end
show telemetry transport
show snmp user`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show snmp user` displays `nms_ro_v3` using `sha` + `aes-128` restricted by `MGMT-SNMP-ACL`; `show telemetry transport` shows session `100` `Connected` over `vrf management` streaming GPB over gRPC to `192.0.2.76:57500`.',
    comparisonTable: {
      title: 'SNMPv3 Polling vs Model-Driven Streaming Telemetry (gRPC / gNMI)',
      headers: ['Dimension', 'SNMPv3 (Poll + Trap)', 'Streaming Telemetry (gRPC / gNMI)'],
      rows: [
        ['Collection Model', 'Pull-based synchronous polling (1–5 min)', 'Push-based dial-out or dial-in streaming (1–10 s / on-change)'],
        ['Data Encoding', 'ASN.1 / BER OIDs', 'YANG-modeled Protobuf (GPB) or JSON'],
        ['Control-Plane CPU Cost', 'High during bulk MIB walks', 'Low steady-state serialization from internal DBs'],
        ['Microburst Visibility', 'Poor (averaged over 5-min windows)', 'High (sub-10s + event-driven buffer drop triggers)'],
        ['Security Posture', 'USM SHA/AES-128 + ACL (`authPriv`)', 'TLS/mTLS encrypted HTTP/2 transport + RBAC']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NMS SNMPv3 queries time out despite matching username and `mgmt0` reachability',
        causes: [
          '`MGMT-SNMP-ACL` lacks the NMS collector IP or SNMP engineID changed after chassis replacement.',
          'Auth/priv algorithm mismatch (e.g., NMS configured for MD5/DES while switch enforces SHA/AES-128).'
        ],
        resolution: [
          'Verify `show snmp user`, `show snmp engineID`, and `show ip access-lists MGMT-SNMP-ACL` hit counters.',
          'Align NMS profile strictly to SHA + AES-128 (`authPriv`) and verify `use-vrf management` for traps/informs.'
        ]
      },
      {
        symptom: '`show telemetry transport` reports `Disconnected` or `Connecting` to gRPC collector',
        causes: [
          'Telemetry `destination-profile` omitted `use-vrf management`, sending gRPC TCP SYN out `default` VRF.',
          'TLS cipher/certificate mismatch or firewall blocking TCP/57500.'
        ],
        resolution: [
          'Verify `use-vrf management` and `source-interface mgmt0` under `telemetry` -> `destination-profile`.',
          'Check `show telemetry control stats` and verify TCP/57500 reachability from `mgmt0`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: SNMPv3 Hardening & gRPC Telemetry Subscription Verification',
      objectives: ['Replace cleartext SNMPv2c with ACL-scoped SNMPv3 `authPriv`', 'Build a 10-second gRPC streaming telemetry subscription bound to `vrf management`'],
      steps: [
        'Remove any legacy `snmp-server community` strings and configure `nms_ro_v3` with SHA/AES-128 plus `MGMT-SNMP-ACL`.',
        'Enable `feature telemetry`, set `destination-profile use-vrf management`, and subscribe to interface input statistics at `sample-interval 10000`.',
        'Inspect `show telemetry transport` and `show processes cpu sort | include snmpd|telemetry` to compare CPU impact.'
      ]
    },
    interviewQA: [
      { q: 'Why does streaming telemetry outperform SNMP polling for detecting data center microbursts and control-plane CPU load?', a: 'B1-B2: Telemetry pushes structured data every few seconds instead of polling slow MIB tables every 5 minutes. Senior Detail: SNMP polling triggers repeated ASN.1/BER OID walks across VSH/SNMPD that spike supervisor CPU while missing sub-minute buffer drops. Streaming telemetry uses YANG models over gRPC/HTTP2 to push GPB/JSON metrics at 5–10s cadence or event-driven `on-change`, capturing queue drops with lower steady-state CPU.', difficulty: 'Senior' },
      { q: 'What security risks remain if an operator leaves SNMPv2c enabled alongside SNMPv3?', a: 'B1-B2: SNMPv2c sends cleartext passwords (communities) and bypasses SNMPv3 encryption. Senior Detail: Leaving any `snmp-server community` active allows passive sniffing of community strings and bypasses USM `authPriv` protections. Production hardening mandates removing all v1/v2c communities and binding SNMPv3 users to explicit `use-ipv4acl` restrictions.', difficulty: 'Senior' },
      { q: 'What is the difference between `on-change` and periodic `sample-interval` subscriptions in gNMI/NX-OS telemetry?', a: 'B1-B2: `on-change` sends updates only when state changes, while `sample-interval` pushes counters on a fixed timer. Senior Detail: Use `on-change` for discrete state events like BGP neighbor transitions, vPC peer state, or interface up/down so alerts arrive within milliseconds without steady traffic. Use `sample-interval` (e.g., `10000 ms`) for monotonically increasing traffic/CRC/buffer counters.', difficulty: 'Principal' },
      { q: 'Why must `telemetry` `destination-profile` explicitly configure `use-vrf management`?', a: 'B1-B2: Without it, telemetry tries to dial the collector through the production `default` VRF instead of OOB `mgmt0`. Senior Detail: Like NTP and Syslog, NX-OS telemetry transport defaults to `default` VRF. Binding `use-vrf management` and `source-interface mgmt0` ensures telemetry streams traverse the dedicated OOB network.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });

  // 11. NX-API & Structured JSON/XML Operational Output
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-nxapi-structured',
    title: 'NX-API & Structured JSON/XML Output: Safe Programmability & TLS Discipline',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Enable structured programmability with `| json` / `| xml` CLI pipes and NX-API HTTPS REST/JSON-RPC while enforcing strict TLS certificate verification, disabling the interactive Sandbox in production, and protecting `mgmt0`.',
    tags: ['NX-OS', 'NX-API', 'JSON', 'XML', 'Programmability', 'TLS', 'Automation'],
    overview: '**Cisco NX-API** modernizes Nexus 9000 automation by exposing standard CLI operational and configuration commands over **HTTPS (`JSON-RPC` / `XML`)**—returning deterministic structured schemas identical to on-box `| json` and `| xml` CLI output pipes. Safe enterprise adoption requires disabling cleartext HTTP, keeping the **NX-API Sandbox disabled in production**, binding a PKI-signed TLS certificate, and enforcing strict **CA certificate verification** in every Python/Ansible client.',
    keyConcepts: [
      { term: 'On-Box Structured Output (`| json`, `| json pretty`, `| xml`)', detail: 'Even before calling REST APIs, engineers can inspect exact structured keys directly at the CLI using `show interface status | json pretty` or `show bgp vrf all summary | xml`—eliminating fragile regex screen-scraping across NX-OS releases.' },
      { term: 'NX-API HTTPS Transport & JSON-RPC (`cli_show` vs `cli_conf`)', detail: 'Enabling `feature nxapi` starts an NGINX-backed HTTPS listener (`/ins` endpoint). Clients post `cli_show` (idempotent read queries), `cli_show_ascii`, or `cli_conf` payloads authenticated via NX-OS RBAC credentials or session cookies.' },
      { term: 'Sandbox Caveat & Strict TLS Verification', detail: 'NX-API includes a built-in web **Sandbox** developer UI (`nxapi sandbox`). Always keep **`no nxapi sandbox`** in production to reduce web attack surface, disable cleartext HTTP (`no nxapi http`), install a trusted CA-signed certificate (`nxapi certificate`), and **always verify TLS certificates** (`verify="/etc/pki/tls/certs/nxos-ca.pem"`) in automation code—never disable certificate verification.' }
    ],
    architectureDetails: [
      { term: 'RBAC-Scoped Automation Credentials & Idempotency', title: 'RBAC-Scoped Automation Credentials & Idempotency', detail: 'Pair NX-API read-only collectors with `network-operator` accounts and configuration automation with custom RBAC roles. Use `cli_show` JSON responses to compute desired state diffs before sending `cli_conf` changes, and create a `checkpoint` via NX-API prior to bulk modifications.' },
      { term: 'Rate-Limiting & Worker Protection', title: 'Rate-Limiting & Worker Protection', detail: 'NX-API translates JSON-RPC payloads through VSH/MTS; firing hundreds of concurrent unthrottled `cli_show` requests per second can exhaust VSH sessions or spike CPU. Pool connections cleanly, batch commands inside a single JSON-RPC array where appropriate, and restrict HTTPS port 443 (`nxapi https port 443`) to authorized jump hosts.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Leaving `nxapi http` enabled exposes RBAC credentials in cleartext over the management wire, and leaving `nxapi sandbox` active exposes an unnecessary web UI endpoint. Likewise, disabling TLS hostname/CA verification in Python `requests` or Ansible playbooks defeats HTTPS authentication and invites Man-in-the-Middle credential interception on management segments.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Create `checkpoint pre-nxapi-change` before modifying NX-API certificates, ciphers, or automated configs. If a TLS certificate change breaks automation connectivity, switch `no feature nxapi` only if NX-API itself is compromised, or restore the prior trustpoint/certificate cleanly via SSH/console rollback (`rollback running-config checkpoint pre-nxapi-change`).' }
    ],
    cliConfigs: [
      {
        title: 'Hardened NX-API HTTPS Configuration (Sandbox Disabled, No HTTP) (Simulated evidence)',
        label: 'Hardened NX-API HTTPS Configuration (Sandbox Disabled, No HTTP) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature nxapi
  no nxapi http
  nxapi https port 443
  no nxapi sandbox
  nxapi ssl ciphers strong
  nxapi certificate httpscrt bootflash:nxapi-leaf11.crt
  nxapi certificate httpskey bootflash:nxapi-leaf11.key
  nxapi certificate enable
end
copy running-config startup-config`
      },
      {
        title: 'Structured CLI Output & Verified TLS Python Client Pattern (Simulated evidence)',
        label: 'Structured CLI Output & Verified TLS Python Client Pattern (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nxapi
show version | json pretty
show interface mgmt0 | xml

! # Python automation pattern (verified CA bundle; never bypass TLS verification):
! # resp = requests.post("https://192.0.2.11/ins", json=payload,
! #     auth=(os.environ["NXAPI_USER"], os.environ["NXAPI_PASS"]),
! #     verify="/etc/pki/ca-trust/source/anchors/corp-oob-ca.pem", timeout=10)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nxapi` confirms `HTTPS` enabled on port `443`, `HTTP` disabled, `Sandbox` disabled, and `SSL strong ciphers` active; `show version | json pretty` emits machine-parseable JSON keys (`sys_ver_str`, `chassis_id`), and Python automation verifies the switch certificate against `corp-oob-ca.pem`.',
    comparisonTable: {
      title: 'NX-OS Data Extraction Methods: Screen-Scraping vs Structured Pipes vs NX-API',
      headers: ['Method', 'Transport', 'Output Format', 'Production Readiness'],
      rows: [
        ['SSH Screen-Scraping (Regex)', 'SSH TCP/22', 'Unstructured ASCII text', 'Fragile across NX-OS upgrades'],
        ['On-Box `| json` / `| xml`', 'SSH / Console', 'Structured JSON or XML', 'Great for ad-hoc checks & local scripts'],
        ['NX-API (`cli_show` / `cli_conf`)', 'HTTPS TCP/443 (TLS)', 'JSON-RPC / XML over REST', 'High; requires hardened TLS + RBAC + no Sandbox'],
        ['gNMI / Streaming Telemetry', 'gRPC HTTP/2 (TLS)', 'YANG Protobuf / JSON', 'Best for continuous high-scale telemetry']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Python NX-API client throws `SSLError: certificate verify failed` against `https://192.0.2.11/ins`',
        causes: [
          'Switch is still using its default self-signed certificate not trusted by the automation runner.',
          'Certificate SAN (Subject Alternative Name) omits the management IP/FQDN used by the client.'
        ],
        resolution: [
          'Do NOT bypass TLS checks; instead install a corporate-CA-signed certificate including the switch FQDN/IP SAN via `nxapi certificate`.',
          'Pass the corporate root/intermediate CA PEM path explicitly to `verify="..."` and ensure NTP clock sync.'
        ]
      },
      {
        symptom: 'NX-API returns HTTP `401 Unauthorized` or `400 Bad Request` on `cli_conf` calls',
        causes: [
          'Automation service account holds `network-operator` (read-only) instead of a write-permitted RBAC role.',
          'Payload used `cli_show` for configuration commands instead of `cli_conf`.'
        ],
        resolution: [
          'Check `show user-account` / `show role` for the NX-API account and test the exact command manually via VSH.',
          'Switch read queries to `cli_show` and configuration changes to `cli_conf` with explicit error checking on `ins_api.outputs`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Hardened NX-API & JSON Schema Inspection',
      objectives: ['Inspect JSON and XML structured output natively from NX-OS CLI', 'Harden NX-API by disabling HTTP and Sandbox while enforcing CA-verified HTTPS'],
      steps: [
        'Run `show interface status | json pretty` and `show module | xml` to map exact field names.',
        'Configure `feature nxapi`, `no nxapi http`, `no nxapi sandbox`, and verify status with `show nxapi`.',
        'Design a read-only `requests.post` query (`cli_show`) specifying a local CA bundle path in `verify=` and confirm `show accounting log` records the NX-API query.'
      ]
    },
    interviewQA: [
      { q: 'Why must `no nxapi sandbox` and `no nxapi http` be enforced on production Nexus switches?', a: 'B1-B2: HTTP leaks passwords in cleartext and the Sandbox adds an unnecessary web UI attack surface. Senior Detail: Enabling `nxapi http` exposes Basic-auth/session credentials over the network, while `nxapi sandbox` serves an interactive web developer console on the switch control plane. Production baselines restrict NX-API strictly to TLS HTTPS (`no nxapi http`, `no nxapi sandbox`) with strong ciphers.', difficulty: 'Senior' },
      { q: 'Why should network automation engineers refuse to disable TLS certificate verification even in internal OOB networks?', a: 'B1-B2: Disabling certificate checks lets an attacker intercept switch admin passwords via a fake HTTPS server. Senior Detail: Without CA and hostname verification, any rogue device on the OOB segment can perform an on-path MitM attack and harvest `network-admin` or automation credentials. Always provision internal CA certificates with proper SANs and pass the CA bundle path to `verify=`.', difficulty: 'Principal' },
      { q: 'How does `| json` / `| xml` on the NX-OS CLI accelerate writing reliable NX-API or Ansible automation?', a: 'B1-B2: It shows you the exact structured keys NX-API will return without needing to parse raw text. Senior Detail: NX-OS uses the same backend XML/JSON schema generators for CLI pipes (`show ... | json`) and NX-API `cli_show` calls, letting engineers prototype exact dictionary paths (`TABLE_interface.ROW_interface`) directly on the CLI before deploying playbooks.', difficulty: 'Senior' },
      { q: 'What happens if an NX-API `cli_conf` batch fails on the third command out of five?', a: 'B1-B2: Commands 1 and 2 may already be applied unless you check errors and roll back. Senior Detail: Standard `cli_conf` executes sequentially rather than transactionally unless paired with `rollback` or `configure session`. Always capture a `checkpoint` before automated changes, inspect every status code in `ins_api.outputs`, and trigger automated checkpoint rollback on any non-200 command result.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });

  // 12. NX-OS Process, Software & System Health Diagnostics
  addTopic(cisco, CAT, SUB_NXOS, {
    id: 'nx5d2a-nxos-process-system-health',
    title: 'NX-OS Process, Software & System Health Diagnostics',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build a systematic Nexus 9000 hardware, CPU, memory, environment, and interface error triage methodology using `show system resources`, `show processes cpu`, `show inventory`, `show environment`, `show interface status`, and `show interface counters errors`.',
    tags: ['NX-OS', 'Diagnostics', 'CPU', 'Environment', 'Hardware', 'Interface Errors', 'Triage'],
    overview: 'Effective Nexus 9000 incident triage separates **supervisor control-plane exhaustion** from **physical optic/PSU/thermal degradation** and **ASIC data-plane packet drops** within minutes. Mastering six foundational diagnostic views—**`show system resources`**, **`show processes cpu`**, **`show inventory`**, **`show environment`**, **`show interface status`**, and **`show interface counters errors`**—gives engineers clear pre/post-change health validation and rapid root-cause isolation.',
    keyConcepts: [
      { term: 'Supervisor CPU & Memory Health (`show system resources`, `show processes cpu`)', detail: 'Distinguishes user-space daemon spikes (`bgp`, `snmpd`, `netstack`), kernel/interrupt load (`%sy` / `%hi`), and memory depletion (`MemFree` / `Buffers` / `Cached`). Always verify `load avg` and top CPU consumers (`show processes cpu sort`).' },
      { term: 'Physical Chassis, Optics & Power/Thermal Health (`show inventory`, `show environment`)', detail: '`show inventory` validates chassis, fan trays, PSUs, and transceiver PIDs/serials (`QSFP-100G-SR4`), while `show environment` verifies redundant PSU feeds (`Ok`), fan speeds, and ASIC/inlet temperature sensors against minor/major thresholds.' },
      { term: 'Port Link & Layer-1 Error Triage (`show interface status`, `show interface counters errors`)', detail: '`show interface status` gives immediate operational state (`connected`, `notconnect`, `sfpAbsent`, `err-disabled`), while `show interface counters errors` exposes CRC/FCS (`CRC`), `InDiscards`, `Stomped-CRC`, and `Runt`/`Giant` anomalies isolating failing optics or cabling.' }
    ],
    architectureDetails: [
      { term: 'Data-Plane ASIC Drops vs Control-Plane CPU Drops', title: 'Data-Plane ASIC Drops vs Control-Plane CPU Drops', detail: 'High `netstack` CPU indicates punted control/exception packets hitting the supervisor CPU (verified via `show policy-map interface control-plane` CoPP drops), whereas incrementing `CRC`/`FCS` or `OutDiscards` on `Ethernet1/x` points to physical Layer-1 transceiver faults or egress queue congestion in the ASIC.' },
      { term: 'Pre/Post-Change Health Verification Gate', title: 'Pre/Post-Change Health Verification Gate', detail: 'Run these six health commands before and after every ISSU/upgrade, optic replacement, or routing change. Compare baseline `InDiscards`/`CRC` counters and `show environment` status so pre-existing cabling faults are never misattributed to a software change.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Clearing counters (`clear counters all`) wipes cumulative interface error baselines used by peer engineers and NOC monitoring during active incidents; record or snapshot `show interface counters errors` before resetting counters. Also treat rising `temp` major-threshold alarms or single-PSU `Fail` alerts as urgent physical risks—dual thermal/power events trigger hardware auto-shutdown to protect the ASIC.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a software or CoPP policy change correlates with rising `processes cpu` or unexpected `CoPP` drops, capture `show tech-support` / `show processes cpu history` first for evidence, then execute `rollback running-config checkpoint <PRE> atomic` (or shut down the suspect noisy port/peer cleanly) rather than rebooting blind and erasing volatile forensic state.' }
    ],
    cliConfigs: [
      {
        title: 'Supervisor CPU, Memory, Inventory & Environment Health Sweep (Simulated evidence)',
        label: 'Supervisor CPU, Memory, Inventory & Environment Health Sweep (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show system resources
show processes cpu sort | head lines 15
show processes cpu history
show inventory
show environment power
show environment temperature`
      },
      {
        title: 'Interface Link, DOM Optical Levels & Error Counter Diagnostics (Simulated evidence)',
        label: 'Interface Link, DOM Optical Levels & Error Counter Diagnostics (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface status
show interface counters errors
show interface Ethernet1/49 transceiver details
show policy-map interface control-plane | include class-map|violated`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system resources` shows healthy free RAM and low 1/5/15-min load averages, `show environment` confirms `Ok` across PSUs/fans/sensors within normal temperature thresholds, `show interface status` lists uplinks `connected`, and `show interface counters errors` shows zero incrementing `CRC` or `Stomped-CRC` errors.',
    troubleshooting: [
      {
        symptom: 'High supervisor CPU (>80%) accompanied by slow CLI/SSH and BGP hold-timer flaps',
        causes: [
          'Unthrottled punted traffic (ARP/ND/ICMP/unknown multicast) overwhelming CPU before CoPP rate-limiting.',
          'Aggressive SNMP bulk walks or looping control-plane daemon.'
        ],
        resolution: [
          'Inspect `show processes cpu sort` (`netstack` vs `snmpd` vs `bgp`) and `show policy-map interface control-plane` `violated` counters.',
          'Identify the offending ingress interface/source via CoPP class matches or `ethanalyzer local interface inband`, and apply edge storm-control/ACL remediation.'
        ]
      },
      {
        symptom: 'Applications experience intermittent TCP retransmissions despite `Ethernet1/49` showing `connected` in `show interface status`',
        causes: [
          'Degraded optical transceiver or dirty fiber patch causing silent `CRC` / `Stomped-CRC` frame drops.',
          'Microburst tail-drops incrementing `OutDiscards` on egress port buffers.'
        ],
        resolution: [
          'Run `show interface counters errors` and `show interface Ethernet1/49 transceiver details` to check Rx/Tx optical power (dBm) against warning/alarm thresholds.',
          'Clean/reseat or swap the SFP28/QSFP28 optic and fiber patch during a change window; inspect QoS queuing if `OutDiscards` dominate without `CRC`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pre/Post-Change Nexus 9000 System Health Runbook',
      objectives: ['Execute a complete 6-command Nexus health baseline before and after maintenance', 'Differentiate Layer-1 CRC faults from CoPP CPU punt pressure'],
      steps: [
        'Run `show system resources`, `show processes cpu sort`, `show inventory`, and `show environment` and record baseline values.',
        'Capture `show interface status` and `show interface counters errors` (noting non-zero `CRC` or `InDiscards` ports prior to clearing counters).',
        'Inspect `show policy-map interface control-plane` to verify zero critical `violated` drops on BGP/OSPF/LACP CoPP classes.'
      ]
    },
    interviewQA: [
      { q: 'How do you distinguish a Layer-1 fiber/optic problem from egress buffer congestion using `show interface counters errors`?', a: 'B1-B2: Incrementing `CRC` errors mean damaged physical frames from bad fiber/optics, while `OutDiscards` mean clean packets were dropped due to queue congestion. Senior Detail: Physical-layer degradation (dirty fiber, failing SFP/QSFP laser) increments `CRC`/`FCS` and `InErrors` (plus out-of-spec DOM Rx power in `show interface transceiver details`). Egress microbursts or speed mismatches increment `OutDiscards` with zero `CRC` errors.', difficulty: 'Senior' },
      { q: 'What does `Stomped-CRC` mean on a Nexus 9000 interface error counter?', a: 'B1-B2: A packet arrived already corrupted on another port and was marked so downstream switches discard it cleanly. Senior Detail: In cut-through switching, if an ingress ASIC detects a bad FCS after already beginning egress serialization, it deliberately "stomps" (inverts/corrupts) the egress FCS so downstream devices drop the frame and count `Stomped-CRC`, helping trace the true ingress fault hop.', difficulty: 'Principal' },
      { q: 'Why should you check `show policy-map interface control-plane` when `show processes cpu sort` shows high `netstack` CPU?', a: 'B1-B2: It shows which type of punted traffic is hitting the switch CPU and whether CoPP is dropping it. Senior Detail: `netstack` handles IP traffic punted from the ASIC to the supervisor. Inspecting CoPP `confirmed` vs `violated` counters reveals whether ARP storms, TTL-expired traceroutes, or glean traffic are overloading CPU queues—and whether critical BGP/LACP control traffic is also getting policed.', difficulty: 'Senior' },
      { q: 'Why must you record `show interface counters errors` before ever running `clear counters` during an incident?', a: 'B1-B2: Clearing counters erases historical fault evidence that shows which port was actually dropping packets. Senior Detail: Pre-existing or intermittent CRC counters prove whether a fault existed prior to a change window or correlates with a specific optic/cable. Always capture the baseline output before clearing counters to measure fresh error rates.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.nxos104SysMgmt },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides List', url: REFS.n9kGuidesList }
    ]
  });

})();
