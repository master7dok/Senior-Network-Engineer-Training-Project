/**
 * Batch 3 Deep Enterprise Curriculum — Arista Networks Mastery (+30 Topics: 30 -> 60)
 * Covers EOS internals & lifecycle, MLAG resilience & cross-vendor comparison,
 * Underlay/Overlay EVPN-VXLAN & Border/DCI design, CloudVision & APIs,
 * AVD/PyAVD/ANTA/Containerlab GitOps, AI/RoCEv2/Buffers/400G-800G Optics,
 * and a Complete 2-Spine / 4-Leaf / 2-Border Enterprise DC Blueprint.
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const arista = vendors.find(v => v.id === 'arista');
  if (!arista) return;

  const ensureCategory = catDef => {
    let cat = arista.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      arista.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (catDef, subDef) => {
    const cat = ensureCategory(catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catDef, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof arista.estimatedHours === 'number') {
        arista.estimatedHours += hours;
      }
    }
  };

  // Update official Arista documentation links on vendor record without duplicating
  if (Array.isArray(arista.officialDocs)) {
    const extraDocs = [
      { label: 'Arista ANTA Network Test Automation Docs', url: 'https://anta.arista.com/stable' },
      { label: 'Arista Etherlink & AI Data Center Architecture', url: 'https://www.arista.com/en/products/etherlink' },
      { label: 'Arista CloudVision & Resource API Docs', url: 'https://aristanetworks.github.io/cloudvision-apis/' }
    ];
    for (const doc of extraDocs) {
      if (!arista.officialDocs.some(d => d.url === doc.url)) {
        arista.officialDocs.push(doc);
      }
    }
  }

  // Category & Subcategory Definitions
  const CAT_EOS = { id: 'arista-eos-architecture' };
  const SUB_EOS_OPS = {
    id: 'arista-eos-ops-hardware-lifecycle',
    name: 'EOS ProcMgr, CoPP, Rollback/SSU & Hardware Diagnostics',
    summary: 'Agent lifecycle via ProcMgr and Linux namespaces, CoPP control-plane protection, configure replace/SSU upgrades, and TCAM/environmental/DOM diagnostics.'
  };

  const CAT_MLAG = { id: 'arista-dc-mlag-varp' };
  const SUB_MLAG_OPS = {
    id: 'arista-mlag-resilience-operations',
    name: 'MLAG Failure Domains, Upgrades & Cross-Vendor Comparison',
    summary: 'Peer-Link trunk groups, reload-delay & orphan ports, split-brain dual-primary recovery, live SSU/maintenance upgrades, and MLAG vs vPC vs VSX.'
  };

  const CAT_EVPN = { id: 'arista-evpn-vxlan-ebgp' };
  const SUB_UNDERLAY_SCALE = {
    id: 'arista-underlay-routing-scale',
    name: 'Fabric Underlay Routing, BGP Policy, BFD & FIB Diagnostics',
    summary: 'OSPF vs eBGP fabric trade-offs, BGP peer-groups and policy ordering, hardware BFD/ECMP resilient hashing, and RIB/FIB/ASIC forwarding triage.'
  };
  const SUB_EVPN_OVERLAY = {
    id: 'arista-evpn-overlay-border-dci',
    name: 'EVPN-VXLAN Overlays, Anycast/ESI-LAG, Border Leaf & DCI',
    summary: 'VTEP/L2VNI/L3VNI/RD/RT design, Type-2/3/5 & ARP suppression, MLAG vs ESI-LAG multihoming, Border Leaf VRF leaking, Multi-Site DCI MTU, and deep packet debug.'
  };

  const CAT_CVP = { id: 'arista-cloudvision-telemetry' };
  const SUB_CVP_OPS = {
    id: 'arista-cvp-fleet-automation',
    name: 'CloudVision Cluster, Studios vs Configlets, Compliance & APIs',
    summary: '3-node CVP vs CVaaS architecture, declarative Studios vs Configlets, Compliance/Drift/ZTP RMA workflows, and gRPC/REST API automation.'
  };

  const CAT_AUTO = { id: 'arista-automation-troubleshooting' };
  const SUB_AVD_GITOPS = {
    id: 'arista-avd-anta-containerlab-iac',
    name: 'Arista AVD, PyAVD, ANTA GitOps & Containerlab Digital Twin',
    summary: 'Structured group_vars modeling with AVD/PyAVD, Jinja2 + ANTA CI/CD validation gates, and offline Containerlab + cEOS-lab emulation.'
  };

  const CAT_AI_HIGHPERF = {
    id: 'arista-ai-highperf-dc',
    name: 'High-Performance, AI Fabrics & DC Reference Blueprint',
    icon: '🚀',
    summary: 'StrataXGS cut-through vs Jericho VOQ deep buffers, LANZ microburst visibility, RoCEv2 PFC/ECN/DCQCN, AI Clos DLB & Rail-Optimized topology, 400G/800G OSFP/FEC, and full 2-Spine/4-Leaf/2-Border Enterprise DC Blueprint.'
  };
  const SUB_AI_SILICON = {
    id: 'arista-ai-buffers-rocev2-optics',
    name: 'Silicon Buffers, LANZ, Lossless RDMA, AI Clos & 400G/800G Optics',
    summary: 'Hardware buffer architectures, microburst LANZ telemetry, lossless RoCEv2 congestion engineering, DLB/packet-spraying AI clusters, and high-speed RS-FEC optics.'
  };
  const SUB_DC_BLUEPRINT = {
    id: 'arista-dc-reference-architecture',
    name: 'Enterprise Data Center Design Reference Blueprint',
    summary: 'End-to-end 2-Spine, 4-Leaf, 2-Border Leaf EVPN-VXLAN enterprise reference architecture with addressing, VNI/RD/RT schema, failure scenarios, and verification.'
  };

  // ===========================================================================
  // 1. arista-procmgr-linux-copp
  // ===========================================================================
  addTopic(
    CAT_EOS,
    SUB_EOS_OPS,
    {
      id: 'arista-procmgr-linux-copp',
      title: 'EOS ProcMgr Agents, Linux Namespaces (netns) & CoPP Control-Plane Triage',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['ProcMgr', 'Linux-netns', 'CoPP', 'CPU-Triage', 'Sysdb', 'Control-Plane'],
      reviewDate: '2026-12-17',
      designBrief: 'Isolate user-space EOS agent behavior under ProcMgr, execute VRF-scoped Linux kernel diagnostics via ip netns, and defend the EOS control plane using CoPP policers and queue counters.',
      overview: 'Arista EOS runs as an unmodified Linux user-space ecosystem managed by **ProcMgr** (`ProcMgr-master`), which supervises every daemon—from `Bgp`, `Ospf`, `Mlag`, and `Sand`/`Strata` hardware agents to `TerminAttr` and `Snmp`. Because every EOS VRF is bound directly to a dedicated Linux network namespace (`ns-<VRF>`), engineers can inspect sockets, routes, and packets at kernel level while relying on **Control Plane Policing (`copp-system-policy`)** to shield the CPU across the PCIe punt path from ARP, TTL=1, glean, or control-plane floods.',
      keyConcepts: [
        {
          term: 'ProcMgr Agent Lifecycle & Sysdb State Persistence',
          detail: '`ProcMgr` spawns, monitors, and restarts individual EOS user-space agents on failure, logging per-agent restarts and core dumps (`/var/core`). Because operational state resides in Sysdb, restarting an individual non-forwarding daemon (such as `Snmp` or `Httpd`) does not interrupt hardware ASIC forwarding; however, crashing an ASIC SDK agent (`Sand`/`Strata`/`Fap`) impacts hardware programming.'
        },
        {
          term: 'EOS VRFs as Linux Network Namespaces (`ns-<VRF>`)',
          detail: 'Default VRF maps to `default` (global namespace), while `vrf MGMT` maps to `ns-MGMT` and `vrf TENANT-A` maps to `ns-TENANT-A`. Running `sudo ip netns exec ns-MGMT ss -tulnp` or `tcpdump` exposes exact kernel socket bindings and control-plane packets per VRF.'
        },
        {
          term: 'Mandatory Control Plane Policing (`copp-system-policy`)',
          detail: 'EOS enforces a built-in read-only baseline policy `copp-system-policy` (covering BGP, OSPF/IS-IS, LACP, ARP, ICMP, TTL-expired, and glean/unknown-dest queues) mapping punted frames into dedicated hardware CPU queues with rate shapers/policers. You can clone or customize `control-plane -> service-policy input <custom-policy>` where platform hardware supports custom CoPP tuning.'
        },
        {
          term: 'PCIe Punt Path & CPU Queue Saturation',
          detail: 'Hardware switches forward transit traffic in ASIC pipelines at multi-terabit wire rate, while the CPU link is typically 1–10 Gbps bounded by hardware CoPP queues. Inspecting `show cpu counters queue` separates benign rate-limited storms (e.g., `RxQueue-ARP` dropping floods) from genuine CPU starvation hitting BGP or LACP.'
        }
      ],
      architectureDetails: [
        'Platform Applicability & Limits: `copp-system-policy` queue mappings and configurable rate ranges differ across Broadcom StrataXGS (`7050X3`/`7060X`), Jericho (`7280R3`/`7500R3`), and virtual `cEOS-lab`/`vEOS`. Always verify hardware capability with `show policy-map type control-plane` and `show cpu counters queue` before changing any CoPP bandwidth/shape rate.',
        'Preconditions & Operational Risk Warning: Never remove or unbind CoPP (`no service-policy input`) on production switches or raise glean/TTL-expiry policers blindly—doing so lets an unrouted IP scan or forwarding loop starve `Bgp`, `Bfd`, and `Mlag` keepalives and drop SSH management. Never run `agent <name> terminate` on active forwarding/SDK processes (`Strata`, `Sand`, `Fap`, `Rib`, `Bgp`) outside an approved maintenance window.',
        'Deterministic Rollback Procedure: Record baseline `show policy-map type control-plane`, `show cpu counters queue`, and `show processes top once`. If applying a custom `control-plane` policy inside `configure session` triggers any routing/CPU anomaly, let the `commit timer` expire or issue `configure session <name> abort` / re-apply `service-policy input copp-system-policy` immediately.'
      ],
      cliConfigs: [
        {
          title: 'Audit ProcMgr Agent Health, Linux VRF Namespaces & CPU Queue Counters',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only Diagnostics)',
          code: `! 1. Check CPU, memory, and agent restart history
show processes top once
show agent logs crash
show cpu counters queue
show policy-map type control-plane

! 2. Inspect hardware drop counters & host-bound punt rates
show hardware counter drop
show control-plane

! 3. Inspect Linux network namespaces and VRF socket bindings
bash
ip netns list
sudo ip netns exec ns-MGMT ss -tulnp
sudo ip netns exec ns-MGMT ip route show
exit`
        },
        {
          title: 'Stage Custom CoPP Tuning Safely via Config Session with Commit Timer',
          platform: 'Arista EOS 4.32 / 4.33 (7050X3 / 7280R3)',
          code: `! Precondition: clone default policy and inspect diffs before applying
configure session CHG-COPP-412
   policy-map type control-plane CUSTOM-COPP-POLICY
      class copp-system-arp
         bandwidth kbps 4000
      class copp-system-bgp
         bandwidth kbps 10000
   !
   system control-plane
      service-policy input CUSTOM-COPP-POLICY
   show session-config diffs
commit timer 00:05:00

! Verify BGP/LACP/CPU remain healthy, then commit permanently:
! configure session CHG-COPP-412 commit
! Rollback to baseline default CoPP if drops occur:
! system control-plane -> service-policy input copp-system-policy`
        }
      ],
      expected: 'Simulated evidence: `show cpu counters queue` reveals `copp-system-ip-options` or `copp-system-l3-glean` incrementing `DropPkts: 482,910` during an edge sweep while `copp-system-bgp` and `copp-system-lacp` maintain `DropPkts: 0`; `ip netns list` displays `ns-MGMT` and `ns-TENANT_PROD` matching configured EOS VRFs.',
      troubleshooting: [
        {
          symptom: 'Switch CPU jumps to 85%+ (`Bgp` / `ProcMgr` high utilization) and SSH lags despite interface throughput staying below 15%',
          causes: [
            'Unallocated subnet IP sweep or routing loop causing continuous L3 glean (`resolve`) or TTL=1 packets to punt from ASIC to the Linux CPU.',
            'Over-aggressive custom CoPP rate limit allowing non-critical exception classes to saturate CPU threads, or runaway polling script hitting eAPI/SNMP.'
          ],
          resolution: [
            'Run `show processes top once` and `show cpu counters queue` to identify the exact offending process and CoPP class.',
            'Run `bash sudo tcpdump -nni cpu0 -c 50` (rate-bounded) or check `show hardware counter drop` to pinpoint source IPs/interfaces.',
            'Install a hardware ACL or null summary route (`ip route <unallocated-cidr> Null0`) so ASIC drops unallocated sweeps in hardware, and restore `copp-system-policy` if customized.'
          ]
        },
        {
          symptom: '`ping` or `curl` from EOS `bash` fails to reach a management collector reachable in EOS CLI `ping vrf MGMT <ip>`',
          causes: [
            'Engineer executed raw Linux commands inside the `default` namespace instead of switching into the `ns-MGMT` Linux network namespace.'
          ],
          resolution: [
            'Confirm VRF-to-namespace mapping with `bash ip netns list` and execute Linux diagnostics inside the target VRF namespace via `bash sudo ip netns exec ns-MGMT <command>` (or EOS `routing-context vrf MGMT`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can an EOS switch experience 90% CPU and BGP keepalive drops while transit 100G server traffic continues forwarding at wire speed?',
          a: 'Short answer: Transit flows stay strictly in the merchant-silicon ASIC data plane, whereas control-plane and exception frames cross a rate-limited PCIe CPU punt channel.\n\nDeep mechanism: On Arista EOS, L2/L3 forwarding occurs in StrataXGS/Jericho hardware tables. Exception frames (ARP/ND unresolved glean, TTL=1, IP options, or unpoliced control storms) are punted to the Linux kernel CPU. If a misconfigured CoPP policy or unpoliced exception queue saturates the CPU cores, user-space `Bgp`/`Lldp`/`Cli` daemons starve even though existing hardware FIB entries continue forwarding unaffected flows.\n\nCommon mistake: Checking interface bandwidth utilization (`show interfaces`) and assuming low link load means no CPU pressure. Always check `show cpu counters queue` and `show processes top once`.',
          difficulty: 'Principal'
        },
        {
          q: 'How does EOS isolate VRF routing tables inside the underlying Linux kernel, and how do you run `ss` or `tcpdump` inside a specific VRF?',
          a: 'Short answer: EOS maps each non-default VRF directly to a native Linux network namespace named `ns-<VRF_NAME>`.\n\nMechanism & example: Instead of inventing a proprietary kernel fork, EOS binds VRF interfaces, sockets, and kernel routing tables into Linux `netns`. Entering `bash` drops you in the `default` namespace—so running `ss -tulnp` will miss services bound to `vrf MGMT` (such as TerminAttr or eAPI). Running `sudo ip netns exec ns-MGMT ss -tulnp` or `sudo ip netns exec ns-PROD tcpdump -nni vlan100` inspects the exact VRF kernel stack.\n\nFollow-up nuance: Inside EOS CLI itself, `routing-context vrf <VRF>` sets the CLI context for tools like `ping`, `traceroute`, `ssh`, and `scp`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'ProcMgr Process Audit, VRF Namespace Mapping & CoPP Queue Inspection',
        objectives: [
          'Observe multi-agent `ProcMgr` processes and locate `/var/log/agents/` logs.',
          'Verify VRF-to-Linux `netns` isolation across `MGMT` and a tenant VRF.',
          'Audit default `copp-system-policy` classes and `show cpu counters queue` counters.'
        ],
        steps: [
          'Create `vrf instance LAB-VRF` with `Loopback99` (`10.99.99.1/32` in `LAB-VRF`) and confirm `show vrf`.',
          'Enter `bash` and run `ip netns list` and `sudo ip netns exec ns-LAB-VRF ip addr show` to prove kernel isolation.',
          'Inspect `show policy-map type control-plane` and `show cpu counters queue`, documenting which classes protect `Bgp`, `Mlag`, and `Arp`.',
          'Clean up `vrf instance LAB-VRF` and verify `ip netns list` removes `ns-LAB-VRF`.'
        ]
      },
      references: [
        { label: 'Arista EOS Control Plane Security & CoPP Guide', url: 'https://www.arista.com/en/um-eos/eos-control-plane' },
        { label: 'Arista EOS User Manual — System Architecture & VRFs', url: 'https://www.arista.com/en/um-eos/eos-vrf' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 2. arista-config-replace-rollback-ssu
  // ===========================================================================
  addTopic(
    CAT_EOS,
    SUB_EOS_OPS,
    {
      id: 'arista-config-replace-rollback-ssu',
      title: 'Config Replace vs Config Sessions, Checkpoints & Smart System Upgrade (SSU)',
      level: 'Senior',
      studyTime: '2 hours',
      tags: ['Configure-Replace', 'Config-Session', 'Checkpoint', 'SSU', 'EOS-Upgrade', 'Rollback'],
      reviewDate: '2026-12-17',
      designBrief: 'Contrast atomic configure replace against transactional config sessions with commit timers, and orchestrate EOS image upgrades using Smart System Upgrade (SSU) vs controlled reload with deterministic rollback.',
      overview: 'Safe production change management on Arista EOS relies on three layered safeguards: **Config Sessions** (`configure session`) for transactional staging and dead-man `commit timer` rollback, **Atomic `configure replace`** (and checkpoints) for returning the entire running-config to a golden snapshot in one computed delta, and **Smart System Upgrade (SSU)** or hitless reload workflows to minimize data-plane disruption during EOS `.swi` upgrades.',
      keyConcepts: [
        {
          term: 'Config Sessions vs `configure replace`',
          detail: '`configure session <name>` isolates incremental edits in a staging sandbox, computes `show session-config diffs`, and supports `commit timer HH:MM:SS` to auto-abort on lockout. By contrast, `configure replace flash:baseline.cfg` computes the exact delta between current `running-config` and an entire saved golden file—ideal for full-device rollbacks or CI/CD full-config reconciliation.'
        },
        {
          term: 'Checkpoints & `flash:` Snapshots',
          detail: 'Before any major change or upgrade, saving `copy running-config flash:pre-chg-YYYYMMDD.cfg` (or `configure checkpoint save pre-chg`) gives an immutable local restore point. Note that `configure replace` requires `service routing protocols model multi-agent` or matching baseline mode—changing routing models cannot be rolled back live without reload.'
        },
        {
          term: 'Smart System Upgrade (SSU) Mechanics & Eligibility',
          detail: 'SSU (`reload fast-boot` / SSU hitless upgrade on supported fixed/modular platforms) keeps the ASIC hardware forwarding plane programmed while restarting control-plane software and keeping link LACP PDUs alive (via hardware/mini-agent LACP keepalive) alongside BGP/OSPF Graceful Restart—cutting reload packet loss from minutes to sub-second/few seconds.'
        },
        {
          term: 'EOS `.swi` & Extension Upgrade Sequencing',
          detail: 'Verify `boot system flash:/EOS-4.33.1F.swi`, inspect `show boot-config` and `verify /sha512 flash:/EOS-4.33.1F.swi`, check TerminAttr `.swix` compatibility against EOS release notes, and verify free `/mnt/flash` space (>= 2 GB recommended on modern 64-bit EOS64 platforms).'
        }
      ],
      architectureDetails: [
        'Platform & Feature Applicability Limits for SSU: SSU hitless reload is NOT universally supported across all features or hardware (e.g., certain EVPN-VXLAN scale boundaries, major kernel jumps from 32-bit EOS to 64-bit `EOS64`, or unsupported ASIC revisions fall back to cold reload). Always verify the exact EOS Release Notes SSU support matrix and run `show reload cause` / `show boot-config` before choosing SSU over Maintenance-Mode drain + reload.',
        'Preconditions & Operational Risk Warning: Never overwrite `startup-config` (`write memory`) immediately after changing management ACLs, BGP policies, or boot pointers until post-change telemetry passes. Verify `show running-config diffs` shows zero unexpected delta before reload, and confirm out-of-band console/MGMT VRF access.',
        'Deterministic Rollback Procedure: For config changes, let `commit timer` expire or execute `configure replace flash:pre-chg.cfg`. For EOS software upgrades that degrade control-plane health, update `boot system flash:/<previous-EOS.swi>` (ensure `startup-config` matches the prior EOS baseline or restore `flash:pre-upg.cfg` to `startup-config`) and execute a controlled `reload now`.'
      ],
      cliConfigs: [
        {
          title: 'Pre-Change Checkpoint, Atomic Configure Replace & Diff Verification',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `! 1. Capture pre-change immutable snapshot & verify boot pointers
copy running-config flash:pre-chg-20261217.cfg
show boot-config
dir flash:

! 2. Test incremental change in a transactional config session
configure session CHG-5501
   ip access-list standard MGMT-ACL
      10 permit 192.168.100.0/24
   show session-config diffs
commit timer 00:03:00

! 3. Atomic full-config rollback to golden snapshot (no line-by-line "no" commands):
! configure replace flash:pre-chg-20261217.cfg ignore-errors`
        },
        {
          title: 'EOS Image Staging, Checksum Verification & Maintenance-Safe Upgrade',
          platform: 'Arista EOS 4.32 / 4.33 (Staging + Reload Reference)',
          code: `! Verify checksum and update boot target without touching running traffic yet
verify /sha512 flash:EOS64-4.33.1F.swi
show boot-extensions
!
configure
   boot system flash:/EOS64-4.33.1F.swi
end
show boot-config

! Confirm peer redundancy & drain traffic (if using Maintenance Mode before reload):
! maintenance -> unit NODE-LEAF01 -> quiesce
! reload fast-boot  (only on verified SSU-compatible platform & EOS delta)`
        }
      ],
      expected: 'Simulated evidence: `show boot-config` confirms `Software image: flash:/EOS64-4.33.1F.swi` with zero signature error; `show session-config diffs` displays exact `+`/`-` config lines before commit, and `configure replace flash:pre-chg-20261217.cfg` restores `running-config` with zero interface flap for unchanged ports.',
      troubleshooting: [
        {
          symptom: 'After upgrading EOS `.swi`, `TerminAttr` fails to start or stays inactive in `show daemon TerminAttr`',
          causes: [
            'Old `TerminAttr.swix` extension in `/mnt/flash` was still referenced in `boot-extensions` and is incompatible with the new EOS 4.33 binary.',
            'Extension was copied to flash but `copy installed-extensions boot-extensions` was forgotten prior to reload.'
          ],
          resolution: [
            'Inspect `show extensions` and `show boot-extensions` to match bundled vs custom `.swix` versions.',
            'Remove obsolete `.swix` or install the EOS-4.33-compatible TerminAttr `.swix`, run `copy installed-extensions boot-extensions`, and restart `TerminAttr` cleanly.'
          ]
        },
        {
          symptom: '`configure replace` aborts partway with syntax rejection or leaves stale BGP session config',
          causes: [
            'Target `.cfg` file contains a global mode change (such as `service routing protocols model multi-agent` or `hardware tcam profile`) that requires a reload rather than live delta replacement.',
            'Target file was copied from a different hardware SKU with mismatched interface naming (`Et1/1` vs `Et1`).'
          ],
          resolution: [
            'Compare `show running-config` against the target file manually or via `diff` in `bash`, remove reload-only hardware/mode lines from live replace, or copy to `startup-config` and schedule a maintenance reload.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When would you choose `configure replace flash:<file>` over `configure session` with `commit timer`, and what can neither roll back live?',
          a: 'Short answer: Use `configure session` + `commit timer` for live incremental changes with automatic dead-man lockout protection, and `configure replace` when reconciling an entire switch to a declarative golden config file.\n\nMechanism: `configure session` automatically reverts if SSH connectivity dies before `commit`, whereas `configure replace` computes a minimal diff across the whole config tree (ideal for GitOps/AVD pushes or full rollback). Neither command can undo reload-required global changes live—specifically switching `service routing protocols model multi-agent`, changing `hardware tcam profile`, or switching between 32-bit EOS and 64-bit `EOS64`.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if you trigger `reload fast-boot` (SSU) across an EOS upgrade that crosses an unsupported feature or kernel boundary?',
          a: 'Short answer: EOS checks SSU eligibility during pre-flight; if an incompatible feature, unsupported ASIC state, or major kernel jump is detected, SSU either aborts or falls back to a cold reload—causing multi-minute outage if redundancy was not prepared.\n\nBest practice: Never rely blindly on SSU as a substitute for topological redundancy. For MLAG or dual-leaf EVPN pairs, enter `maintenance` mode (draining BGP via Graceful Shutdown `65535:0` and verifying zero transit traffic) before executing an upgrade, and verify `show reload cause` after boot.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Transactional Config Session Lockout Recovery & Golden Snapshot Replace',
        objectives: [
          'Demonstrate dead-man timer rollback using `configure session` + `commit timer`.',
          'Reconcile a multi-VLAN configuration drift cleanly via `configure replace`.'
        ],
        steps: [
          'Save baseline config via `copy running-config flash:lab-golden.cfg`.',
          'Open `configure session TEST-LOCKOUT`, alter an interface description and loopback IP, apply `commit timer 00:01:00`, and do NOT commit.',
          'Wait 60 seconds and verify `show running-config` and `show configuration sessions` confirm automatic rollback.',
          'Manually create 3 stray VLANs (`vlan 901-903`), then run `configure replace flash:lab-golden.cfg` and verify all 3 stray VLANs disappear cleanly.'
        ]
      },
      references: [
        { label: 'Arista EOS Configuration Sessions Guide', url: 'https://www.arista.com/en/um-eos/eos-configuration-sessions' },
        { label: 'Arista EOS Smart System Upgrade (SSU) Guide', url: 'https://www.arista.com/en/um-eos/eos-smart-system-upgrade' }
      ]
    },
    2.0
  );

  // ===========================================================================
  // 3. arista-tcam-env-interface-tshoot
  // ===========================================================================
  addTopic(
    CAT_EOS,
    SUB_EOS_OPS,
    {
      id: 'arista-tcam-env-interface-tshoot',
      title: 'Hardware TCAM / FlexRoute Scale, Environmental Alerts & Interface Error Triage',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['TCAM', 'FlexRoute', 'Hardware-Capacity', 'Environment', 'DOM', 'CRC'],
      reviewDate: '2026-12-17',
      designBrief: 'Diagnose hardware TCAM and FlexRoute exhaustion across Broadcom Trident/Tomahawk and Jericho ASICs, isolate PSU/fan/thermal alerts, and separate physical optical/cable CRC errors from ASIC drops.',
      overview: 'Merchant-silicon switches have finite on-die hardware tables—**TCAM** (for ACLs, QoS, PBR, VXLAN, and exact-match security), **LPM / FlexRoute** (for IPv4/IPv6 routes), and **Host/MAC tables**. Exhausting a single slice causes silent route installation failures (`FIB full`) or ACL bypass/drop hazards even while Linux RIB looks healthy. Alongside table capacity, physical-layer **DOM**, **PCS/CRC counters**, and **PSU/fan thermal sensors** must be correlated systematically before replacing hardware.',
      keyConcepts: [
        {
          term: 'TCAM Profiles & Hardware Capacity Auditing',
          detail: 'StrataXGS (`7050X3`/`7060X`) partitions TCAM slices across Ingress ACL, Egress ACL, QoS, and VXLAN features, whereas Jericho (`7280R3`) uses FlexRoute/KBP/LEM algorithmic tables supporting 1M+ routes. `show hardware capacity` displays exact `Used`, `Committed`, `Free`, and `Max` utilization across every hardware table on the active platform.'
        },
        {
          term: 'FlexRoute & LPM/Host Table Overflow Traps',
          detail: 'When a leaf with a 32K–128K host/LPM table receives an unexpected BGP full-table leak or large ECMP explosion, routes remain in BGP/RIB (`show ip route`) yet fail hardware programming—triggering `Fap`/`Strata` hardware exhaustion syslog errors and asymmetric blackholing.'
        },
        {
          term: 'Environmental Cooling, PSU Redundancy & ASIC Thermal Shutdown',
          detail: '`show environment all`, `show environment temperature`, and `show environment power` track intake vs ASIC die sensors (`Alert` vs `Critical`). High-wattage 400G/800G OSFP optics fail thermally long before chassis fans fail if rack front-to-back airflow reverses (`Port-side Intake` vs `Port-side Exhaust` PSU/fan mismatch!).'
        },
        {
          term: 'Interface Errors: CRC/FCS vs Stomped FCS vs Symbol/PCS Errors',
          detail: 'Increasing `FCS` / `CRC` errors on `show interfaces EtX counters errors` point to dirty fiber, loose DAC/AOC, or failing Rx optics—unless an upstream switch stamped a corrupted transit frame (`stomped CRC` / `Tx` error propagation from an upstream cut-through switch!). Always trace errors hop-by-hop from source port outward.'
        }
      ],
      architectureDetails: [
        'Cut-Through Frame Corruption Propagation: On cut-through Trident/Tomahawk switches (`7050X`/`7060X`), the ASIC begins transmitting a frame before verifying the trailing 4-byte FCS. If an upstream link introduces bit errors, the cut-through switch forwards the corrupted frame (sometimes stamping a recognizable invalid FCS), causing downstream switches to increment `FCS` counters even though their local cable is spotless!',
        'Preconditions & Operational Risk Warning: Changing `hardware tcam profile <profile>` reallocates ASIC memory slices and requires a forwarding-agent restart or full switch reload (`write memory` + `reload`)—NEVER apply a TCAM profile change in production without a scheduled outage window. Never mix front-to-back (`-F`) and back-to-front (`-R`) airflow PSUs or fan modules in the same chassis.',
        'Deterministic Rollback Procedure: Capture `show hardware capacity`, `show environment all`, and `show interfaces counters errors` prior to intervention. If a new ACL or PBR policy hits TCAM limit (`TCAM allocation failed`), immediately remove the new ACL stanza (`no ip access-group ...`) to restore existing TCAM room; if a TCAM profile change causes agent instability, revert `no hardware tcam profile ...` and reload.'
      ],
      cliConfigs: [
        {
          title: 'Audit Hardware Table Capacity, TCAM Usage & Environmental Sensors',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! 1. Inspect LPM, Host, MAC, ECMP, and ACL TCAM table utilization
show hardware capacity
show hardware tcam profile
show platform trident l3 summary

! 2. Inspect chassis fans, airflow direction, PSUs & optics thermals
show environment all
show environment cooling
show environment power
show system environment temperature transceiver`
        },
        {
          title: 'Pinpoint Layer-1 Fiber/DAC Faults vs Cut-Through Propagated FCS Errors',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Check error breakdown (FCS, Align, Symbol, Runt, Giant, Pause)
show interfaces Ethernet1-48 counters errors | nonzero
show interfaces Ethernet12 phy detail
show interfaces Ethernet12 transceiver detail

! Check hardware drop counters & cut-through vs store-and-forward mode
show hardware counter drop
show switch-mode`
        }
      ],
      expected: 'Simulated evidence: `show hardware capacity` flags `Ingress-ACL-TCAM` at `98% (2012/2048)` while `show interfaces Ethernet12 counters errors` isolates `SymbolErr: 14,920` and `FCS: 812` alongside `Rx Power: -11.4 dBm` (below `-8.2 dBm` low-warn threshold)—confirming a dirty/failing optical path on Ethernet12 rather than ASIC exhaustion.',
      troubleshooting: [
        {
          symptom: 'New security ACL fails to apply (`%HARDWARE-3-TCAM_RESOURCE_EXHAUSTED`) or BGP prefixes appear in `show ip route` yet fail to forward',
          causes: [
            'High-cardinality ACL (many L4 port ranges expanding into multiple TCAM entries) exhausted the `Ingress-ACL` TCAM slice.',
            'Unexpected BGP route leak overflowed the hardware LPM/Host table on a merchant-silicon leaf.'
          ],
          resolution: [
            'Run `show hardware capacity` to identify the exact exhausted hardware slice (`ACL`, `LPM`, or `Host`).',
            'Consolidate ACL ranges or enable TCAM compression/object-groups, enforce `maximum-routes` on BGP peers, or switch to an ASIC profile (`hardware tcam profile`) / Jericho-based platform during maintenance.'
          ]
        },
        {
          symptom: 'Server NICs on Leaf-2 report CRC errors across 12 ports simultaneously, even after replacing server patch cables',
          causes: [
            'An upstream Spine-to-Leaf-2 100G/400G optic is failing on Rx/Tx, and Leaf-2 (running in cut-through mode) forwards corrupted frames downstream without dropping them locally.',
            'Airflow reversal or clogged dust filter overheated the optic cage.'
          ],
          resolution: [
            'Run `show interfaces counters errors | nonzero` and `show interfaces <uplink> phy detail` on BOTH the Leaf uplink and Spine downlink to find where `SymbolErr` / `Pre-FEC BER` originates first.',
            'Inspect `show environment cooling` / `transceiver` temperature, clean/replace the failing upstream optic or patch cord, and verify error deltas freeze at zero.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can multiple downstream server ports on an Arista 7050X/7060X leaf report `FCS/CRC` errors simultaneously when only one Spine uplink fiber is dirty?',
          a: 'Short answer: Cut-through switching forwards the frame header before the trailing FCS arrives, propagating upstream bit corruption downstream.\n\nMechanism: Low-latency StrataXGS leaves default to cut-through mode—transmitting frame bytes out the egress port within ~500 ns after reading only the L2/L3 header. Because the trailing 4-byte Ethernet FCS has not yet arrived at ingress, a bit flip on the Spine-to-Leaf fiber gets forwarded onto downstream server ports (sometimes flagged with stomped FCS). Checking `SymbolErr` / `Pre-FEC BER` on the upstream ports pinpoints the true origin.\n\nFollow-up nuance: Enabling store-and-forward drops corrupted frames at ingress at the cost of slight latency increase on variable-length frames.',
          difficulty: 'Principal'
        },
        {
          q: 'What does `show hardware capacity` reveal that `show ip route summary` or `show access-lists` cannot?',
          a: 'Short answer: `show hardware capacity` reveals actual physical ASIC memory/TCAM allocation versus control-plane Linux table sizes.\n\nDetail: An EOS switch can hold hundreds of thousands of prefixes in Linux `Rib`/`Bgp` memory or accept thousands of ACL ACEs in CLI—until the underlying ASIC hardware slice (`LPM`, `LEM/Host`, `ECMP`, or `Ingress-ACL TCAM`) hits 100%. Once a slice is full, new routes stay in RIB unprogrammed (causing silent blackholes) or new ACLs fail hardware binding (`TCAM_RESOURCE_EXHAUSTED`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Hardware Table Capacity & Layer-1 Error Isolation Audit',
        objectives: [
          'Benchmark `show hardware capacity` baseline limits on a target EOS platform.',
          'Trace a simulated dirty-fiber fault using `phy detail`, `transceiver detail`, and `counters errors`.'
        ],
        steps: [
          'Run `show hardware capacity` and record current `Used` vs `Max` counts for `MAC`, `Host`, `LPM`, `ECMP`, and `ACL-TCAM`.',
          'Simulate a high-cardinality ACL expansion (or review ACL port-range TCAM expansion rules) and verify how TCAM entry consumption rises non-linearly.',
          'Inspect `show environment all` and `show interfaces counters errors | nonzero`, distinguishing `SymbolErr` (PCS physical layer) from `FCS` propagation.'
        ]
      },
      references: [
        { label: 'Arista EOS TCAM & Hardware Profiles Manual', url: 'https://www.arista.com/en/um-eos/eos-tcam' },
        { label: 'Arista EOS Transceiver & DOM Monitoring Guide', url: 'https://www.arista.com/en/um-eos/eos-transceiver-performance-monitoring?searchword=eos+9+1+overview' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 4. arista-mlag-peerlink-reload-orphan
  // ===========================================================================
  addTopic(
    CAT_MLAG,
    SUB_MLAG_OPS,
    {
      id: 'arista-mlag-peerlink-reload-orphan',
      title: 'MLAG Engineering: Peer-Link Trunk Group, SVI Control, Reload-Delay & Orphan Ports',
      level: 'Senior',
      studyTime: '2.5 hours',
      tags: ['MLAG', 'Peer-Link', 'Trunk-Group', 'Reload-Delay', 'Orphan-Ports', 'LACP'],
      reviewDate: '2026-12-17',
      designBrief: 'Engineer fault-free MLAG Peer-Link isolation with trunk groups, size reload-delay timers for MLAG vs orphan/L3 interfaces, and eliminate blackholes during single-homed orphan traffic transit.',
      overview: 'Arista MLAG fuses two independent EOS leaves into one logical LACP partner while keeping separate control planes. Real-world outages rarely happen because MLAG syntax is complex—they happen when **VLAN 4094 leaks onto server trunks**, when **reload-delay is shorter than BGP convergence**, or when **single-homed orphan hosts** depend on the Peer-Link and asymmetrically lose uplinks or suffer STP/routing mismatch.',
      keyConcepts: [
        {
          term: 'Peer-Link `trunk group` Isolation (`MLAGPEER`)',
          detail: 'Control VLAN `4094` (carrying MLAG state, ARP/MAC sync, and L3 keepalive) must be isolated using `trunk group MLAGPEER` on both `vlan 4094` and `interface Port-Channel1000` (and `no spanning-tree vlan-id 4094`). Without `trunk group`, `switchport trunk allowed vlan all` exposes VLAN 4094 to downstream switches or loops it back via unintended trunks.'
        },
        {
          term: 'Peer-Link Sizing & Orphan-Port Transit',
          detail: 'Under normal dual-homed active-active operation, traffic hashes locally and uses almost zero Peer-Link bandwidth. However, if a dual-homed server loses one NIC or an **orphan (single-homed) host** connects only to Leaf-1 while Leaf-1 loses its Spine uplinks, 100% of that host\'s ingress/egress traffic crosses the Peer-Link! Never undersize the Peer-Link (minimum 2x 40G/100G across distinct line cards/optics).'
        },
        {
          term: 'Orphan Port Routing & iBGP Peer-Link Transit (`Vlan4093`)',
          detail: 'In an RFC 7938 eBGP underlay where both MLAG leaves share an ASN, if Leaf-1 loses ALL spine uplinks, Spines still route Leaf-1\'s subnet toward Leaf-2. Leaf-2 MUST have an L3 path over a dedicated non-4094 transit VLAN (`Vlan4093` with `trunk group MLAGPEER` + iBGP session between Leaf-1 and Leaf-2) to deliver packets to Leaf-1\'s orphan ports!'
        },
        {
          term: '`reload-delay mlag` vs `reload-delay non-mlag` Sequencing',
          detail: 'On boot, physical interfaces come up seconds before BGP/EVPN/OSPF establishes. `reload-delay mlag 300` keeps MLAG member ports errdisabled until MLAG peers sync (clearing early if MLAG finishes syncing? Wait: check platform behavior—on EOS, `reload-delay mlag` starts after Peer-Link comes up or boots, holding MLAG ports down; `reload-delay non-mlag` holds L3/orphan ports down until routing stabilizes!).'
        }
      ],
      architectureDetails: [
        'EOS `reload-delay` Timing Mechanics: When Peer-1 boots, `reload-delay mlag` (default 300s on many DC platforms, or explicitly configured 300s) prevents Peer-1 from bringing up `mlag` port-channels prematurely before Peer-Link sync and routing convergence complete. `reload-delay non-mlag` (set >= `reload-delay mlag`, e.g., 330s) ensures single-homed orphan hosts do not send packets into an un-converged switch without Spine routes.',
        'Preconditions & Operational Risk Warning: Never shut down `Vlan4094` or remove `trunk group MLAGPEER` during live traffic, and never connect an un-redundant single-member 10G/25G Peer-Link for a 400G-connected leaf pair. Always configure at least 2 physical links in `Port-Channel1000` with `lacp rate fast` or standard consistent timers.',
        'Deterministic Rollback Procedure: Snapshot `show mlag detail`, `show mlag config-sanity`, and `show bgp ipv4 unicast summary`. If adding `Vlan4093` L3 transit or tuning `reload-delay` inside `configure session` breaks peer adjacency, abort the session (`configure session <name> abort`) or restore prior `mlag configuration` stanzas immediately.'
      ],
      cliConfigs: [
        {
          title: 'MLAG Peer-Link Isolation, Control SVI & Dedicated L3 Orphan Transit (`Vlan4093`)',
          platform: 'Arista EOS 4.32 / 4.33 (Leaf-1)',
          code: `vlan 4093
   name MLAG_L3_IBGP_TRANSIT
   trunk group MLAGPEER
!
vlan 4094
   name MLAG_PEER_CTRL
   trunk group MLAGPEER
!
no spanning-tree vlan-id 4094
!
interface Port-Channel1000
   description MLAG-PEER-LINK-2x100G
   switchport mode trunk
   switchport trunk group MLAGPEER
   mtu 9214
!
interface Ethernet49-50
   channel-group 1000 mode active
!
interface Vlan4093
   description L3-IBGP-ORPHAN-TRANSIT
   mtu 9214
   ip address 10.255.253.1/31
!
interface Vlan4094
   description MLAG_CONTROL_SVI
   mtu 9214
   ip address 10.255.254.1/30`
        },
        {
          title: 'MLAG Reload-Delay, iBGP Orphan Peering & Verification Commands',
          platform: 'Arista EOS 4.32 / 4.33 (Leaf-1)',
          code: `mlag configuration
   domain-id POD1-LEAF-PAIR-01
   local-interface Vlan4094
   peer-address 10.255.254.2
   peer-address heartbeat 192.168.100.12 vrf MGMT
   dual-primary detection delay 5 action errdisable all-interfaces
   peer-link Port-Channel1000
   reload-delay mlag 300
   reload-delay non-mlag 330
!
router bgp 65101
   neighbor 10.255.253.0 remote-as 65101
   neighbor 10.255.253.0 description IBGP-MLAG-PEER-ORPHAN-TRANSIT
   neighbor 10.255.253.0 next-hop-self
!
! Verification commands:
! show mlag detail
! show mlag interfaces detail
! show errdisable`
        }
      ],
      expected: 'Simulated evidence: `show mlag detail` reports `state: Active`, `peer-link: Port-Channel1000`, `reload-delay mlag: 300s (inactive)`, `reload-delay non-mlag: 330s (inactive)`, and `show bgp ipv4 unicast summary` shows iBGP neighbor `10.255.253.0` (`Vlan4093`) in `Estab` state.',
      troubleshooting: [
        {
          symptom: 'Single-homed orphan host on Leaf-1 loses 100% reachability whenever Leaf-1 loses its Spine uplinks, even though Leaf-2 has healthy Spine uplinks',
          causes: [
            'Missing dedicated L3 transit SVI (`Vlan4093` on `trunk group MLAGPEER`) and iBGP session between Leaf-1 and Leaf-2.',
            'Peer-Link carries L2 tenant VLANs only, so Leaf-2 drops L3 traffic toward Leaf-1\'s orphan subnet or lacks a valid next-hop.'
          ],
          resolution: [
            'Provision `Vlan4093` in `trunk group MLAGPEER`, assign `/31` SVI IPs on both leaves, and establish an iBGP peering across `Vlan4093` (`next-hop-self`).',
            'Simulate dropping Leaf-1 spine uplinks and verify Leaf-2 forwards orphan-bound traffic cleanly over `Vlan4093`.'
          ]
        },
        {
          symptom: 'After an unexpected power cycle of Leaf-1, servers attached to MLAG Po10 drop traffic for 25 seconds even though Po10 showed link up immediately',
          causes: [
            '`reload-delay mlag` was removed or set too low (e.g., `0`), allowing Leaf-1 to bring up `Po10` before Peer-Link sync and Spine eBGP/EVPN routes populated hardware.'
          ],
          resolution: [
            'Configure `reload-delay mlag 300` and `reload-delay non-mlag 330` under `mlag configuration`, save config (`write memory`), and verify `show mlag detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must an MLAG leaf pair running eBGP under RFC 7938 also maintain an iBGP session over a dedicated L3 VLAN (`Vlan4093`) across the Peer-Link?',
          a: 'Short answer: To guarantee an L3 forwarding path for single-homed orphan hosts and asymmetric uplink failures.\n\nMechanism: If Leaf-1 and Leaf-2 share ASN `65101` and Leaf-1 loses all uplinks to the Spines, Spines still see routes via Leaf-2. Without an L3 SVI and iBGP session across the Peer-Link (`Vlan4093` inside `trunk group MLAGPEER`), Leaf-2 has no L3 next-hop to reach orphan subnets attached only to Leaf-1 (or L3 routes learned only by Leaf-1), creating a blackhole. `Vlan4093` keeps that transit traffic isolated to the Peer-Link.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do we isolate VLAN `4094` with `trunk group MLAGPEER` and `no spanning-tree vlan-id 4094` instead of using a normal allowed-VLAN list?',
          a: 'Short answer: To prevent STP from blocking the MLAG control SVI and to guarantee VLAN 4094 never leaks onto downstream trunks.\n\nMechanism: Using `trunk group MLAGPEER` restricts VLAN `4094` exclusively to interfaces carrying `switchport trunk group MLAGPEER` (`Port-Channel1000`), even if other trunks allow `all`. Disabling STP on VLAN `4094` ensures an STP TCN or misconfiguration can never place the Peer-Link control VLAN into Discarding state.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Build Isolated MLAG Peer-Link, `Vlan4093` iBGP Transit & Reload-Delay Audit',
        objectives: [
          'Verify VLAN 4094 is confined strictly to `Port-Channel1000` via `trunk group MLAGPEER`.',
          'Prove orphan-port L3 survivability over `Vlan4093` when Leaf-1 spine uplinks fail.'
        ],
        steps: [
          'Configure `Port-Channel1000`, `Vlan4094`, `Vlan4093`, and `mlag configuration` with `reload-delay mlag 300` and `reload-delay non-mlag 330` on two EOS nodes.',
          'Run `show vlan 4094` and verify ONLY `Port-Channel1000` is a member.',
          'Attach an orphan host (`10.150.0.10/24`) on Leaf-1 only, shut down Leaf-1 Spine uplinks, and verify continuous reachability from Spine via Leaf-2 -> `Vlan4093` -> Leaf-1.'
        ]
      },
      references: [
        { label: 'Arista EOS MLAG Configuration Guide', url: 'https://www.arista.com/en/um-eos/eos-multi-chassis-link-aggregation' },
        { label: 'Arista EOS Port-Channels & LACP Guide', url: 'https://www.arista.com/en/um-eos/eos-port-channels-and-lacp' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 5. arista-mlag-dual-primary-failures
  // ===========================================================================
  addTopic(
    CAT_MLAG,
    SUB_MLAG_OPS,
    {
      id: 'arista-mlag-dual-primary-failures',
      title: 'MLAG Split-Brain: Out-of-Band Heartbeat, Dual-Primary Recovery & Config-Sanity',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['Dual-Primary', 'Split-Brain', 'Heartbeat', 'Config-Sanity', 'MLAG-Recovery'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate MLAG split-brain meltdowns using out-of-band management heartbeat keepalives, automated dual-primary interface suspension, and proactive config-sanity auditing.',
      overview: 'An MLAG **split-brain (dual-primary)** condition occurs when the Peer-Link fails while BOTH switches remain powered on. Without an out-of-band heartbeat path, both switches assume the peer died, both declare themselves Primary, and both continue advertising identical LACP system-IDs, VARP virtual MACs, and VTEP `Loopback1` IPs—causing severe MAC flapping, duplicate packets, and 50% blackholing. Configuring `peer-address heartbeat` over `vrf MGMT` plus `dual-primary detection` turns a catastrophic split-brain into a deterministic failover.',
      keyConcepts: [
        {
          term: 'In-Band Keepalive Blind Spot vs Out-of-Band Heartbeat',
          detail: 'The primary `peer-address` (over `Vlan4094` on the Peer-Link) shares physical fate with the Peer-Link itself. Adding `peer-address heartbeat <peer-mgmt-ip> vrf MGMT` sends periodic UDP keepalives across the separate out-of-band management switch—proving immediately whether the peer crashed or merely lost the Peer-Link.'
        },
        {
          term: 'Dual-Primary Detection Delay & Action (`errdisable all-interfaces`)',
          detail: 'Setting `dual-primary detection delay 5 action errdisable all-interfaces` tells the **Secondary** peer (the switch losing the Primary election, or the secondary in role) to errdisable all non-peer-link ports (and/or MLAG ports depending on EOS action—specifically `errdisable all-interfaces` suspends all front-panel interfaces EXCEPT the Peer-Link and MGMT port!) after 5 seconds of missing `Vlan4094` keepalive while `MGMT` heartbeat remains alive.'
        },
        {
          term: 'Automatic Recovery (`errdisable recovery cause mlag-dual-primary`)',
          detail: 'Once the Peer-Link is repaired and `Vlan4094` re-establishes, how do suspended interfaces recover? Without `errdisable recovery cause mlag-dual-primary` (or manual recovery/reload), ports stay errdisabled! Note that EOS supports automatic recovery only AFTER MLAG peer sync restores (`show mlag detail` shows `Dual primary detection: Configured`).'
        },
        {
          term: '`show mlag config-sanity` Global vs Interface Checks',
          detail: 'Mismatched STP mode, VLAN existence, L2 MTU, IGMP snooping, or LACP active/passive mode between MLAG peers shows up in `show mlag config-sanity`. Ignoring `Inconsistent` flags triggers subtle asymmetric drops or spanning-tree loops.'
        }
      ],
      architectureDetails: [
        'Primary vs Secondary Determinism During Split-Brain: The MLAG Primary switch (determined by lower system MAC or `primary-priority`, though lowest MAC wins unless configured) stays online forwarding all traffic, while the Secondary enforces `action errdisable all-interfaces` (keeping `Port-Channel1000` and `Management1` alive for recovery/telemetry). If you also run `dual-primary detection` with `action none`, EOS only logs the fault and leaves dual-primary active—dangerous in production!',
        'Preconditions & Operational Risk Warning: Never place the MLAG `peer-address heartbeat` path across the Peer-Link or through the data-plane fabric itself—it MUST traverse an independent out-of-band management switch (`vrf MGMT`). Test `errdisable recovery` behavior in a lab before enabling auto-recovery in production.',
        'Deterministic Rollback & Recovery Procedure: If a Peer-Link cut triggered dual-primary suspension on Peer-2: 1) Do NOT manually `no shut` Peer-2 downlink ports while the Peer-Link is still down! 2) Restore the physical Peer-Link (`show port-channel 1000 detailed`) and verify `Vlan4094` ping. 3) Confirm `show mlag detail` re-syncs to `Active`, then allow `errdisable recovery` (or execute `clear mlag dual-primary recovery` / interface recovery as required).'
      ],
      cliConfigs: [
        {
          title: 'Out-of-Band Dual-Primary Heartbeat & Auto-Recovery Configuration',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `mlag configuration
   domain-id DC1-POD1-MLAG
   local-interface Vlan4094
   peer-address 10.255.254.2
   peer-address heartbeat 192.168.100.12 vrf MGMT
   dual-primary detection delay 5 action errdisable all-interfaces
   peer-link Port-Channel1000
   reload-delay mlag 300
   reload-delay non-mlag 330
!
! Enable controlled recovery only after Peer-Link restores and MLAG re-syncs:
errdisable recovery cause mlag-dual-primary
errdisable recovery interval 30`
        },
        {
          title: 'Split-Brain, Heartbeat & Config-Sanity Audit Commands',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Verify both primary peer-address and OOB heartbeat status
show mlag detail
show mlag config-sanity
show mlag interfaces detail

! Check if dual-primary triggered interface errdisable
show interfaces status errdisabled
show errdisable recovery
show logging last 30 minutes | grep -i mlag`
        }
      ],
      expected: 'Simulated evidence: When `Port-Channel1000` is broken while `Management1` remains up, `show mlag detail` on Peer-2 transitions within 5 seconds to `State: Inactive`, `Dual primary detection: Dual primary detected`, and `show interfaces status errdisabled` lists all user/uplink ports in `mlag-dual-primary` errdisabled state while Peer-1 continues forwarding cleanly.',
      troubleshooting: [
        {
          symptom: 'Dual-primary detection falsely triggers and shuts down Peer-2 even though the Peer-Link is physically UP',
          causes: [
            'Control VLAN `4094` was accidentally dropped on the Peer-Link or blocked by STP while `MGMT` heartbeat kept running.',
            'MTU mismatch or ACL blocked `Vlan4094` TCP/UDP control traffic between peers.'
          ],
          resolution: [
            'Verify `no spanning-tree vlan-id 4094` and `trunk group MLAGPEER` on both peers.',
            'Test `ping 10.255.254.2 source 10.255.254.1 size 9000 df-bit` and `show mlag config-sanity`. Once Peer-Link control recovers, verify `show mlag detail` shows `Heartbeat: Alive` and `State: Active`.'
          ]
        },
        {
          symptom: '`show mlag config-sanity` flags `Global` or `Per-Interface` inconsistency for VLANs or LACP after deploying a new tenant',
          causes: [
            'New VLAN, VRF SVI, or `mlag <id>` port-channel was added to Peer-1 only (or configured with mismatched trunk allowed VLANs / MTU).'
          ],
          resolution: [
            'Inspect exact mismatched attributes in `show mlag config-sanity` (`Global` vs `Interface` section).',
            'Synchronize the missing VLAN/MTU/port-channel stanza onto Peer-2 (or re-run CloudVision Studio / AVD compliance push) until `config-sanity` returns zero inconsistencies.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If the MLAG Peer-Link fails and `dual-primary` detection errdisables Peer-2, why must you never manually bounce (`shut`/`no shut`) Peer-2 downlink ports before fixing the Peer-Link?',
          a: 'Short answer: Manually re-enabling Peer-2 ports while the Peer-Link is still down re-creates active split-brain and breaks dual-homed servers.\n\nMechanism: Peer-2 has no Spine-to-Peer-1 L2 sync and still shares the exact same MLAG LACP System ID and VARP/Anycast gateway MAC as Peer-1. Re-enabling downlinks forces dual-homed servers to send 50% of traffic to an isolated island that cannot synchronize ARP/MAC tables or reach orphan ports on Peer-1. Always restore `Port-Channel1000` and confirm `show mlag` = `Active` FIRST.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational difference between `action none` and `action errdisable all-interfaces` under `dual-primary detection`?',
          a: 'Short answer: `action none` only logs a syslog alert while leaving split-brain traffic active; `action errdisable all-interfaces` deterministically isolates the Secondary peer to protect the fabric.\n\nDetail: With `action errdisable all-interfaces`, the Secondary switch disables its front-panel user and spine ports (keeping the Peer-Link and `Management1` up) so 100% of dual-homed LACP traffic and BGP routes immediately converge onto the Primary peer with zero duplicate VTEP or VARP conflicts.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'MLAG Out-of-Band Heartbeat & Split-Brain Failover Drill',
        objectives: [
          'Configure `peer-address heartbeat` over `vrf MGMT` and `dual-primary detection delay 5`.',
          'Simulate a Peer-Link cut and observe Secondary interface errdisable isolation and clean recovery.'
        ],
        steps: [
          'Verify `show mlag detail` displays both `Peer address` and `Heartbeat` healthy on Peer-1 and Peer-2.',
          'Inject a Peer-Link outage (`shutdown` on `Port-Channel1000` on Peer-1 only in lab) while keeping `MGMT` up.',
          'Observe syslog and `show interfaces status errdisabled` on the Secondary peer after 5 seconds.',
          'Restore `Port-Channel1000` and verify `errdisable recovery cause mlag-dual-primary` brings ports back cleanly ONLY after MLAG state returns `Active`.'
        ]
      },
      references: [
        { label: 'Arista EOS MLAG Dual-Primary & Config Sanity Guide', url: 'https://www.arista.com/en/um-eos/eos-multi-chassis-link-aggregation' },
        { label: 'Arista EOS System & Interface Error Recovery', url: 'https://www.arista.com/en/um-eos/eos-ethernet-ports' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 6. arista-mlag-maintenance-upgrade-runbook
  // ===========================================================================
  addTopic(
    CAT_MLAG,
    SUB_MLAG_OPS,
    {
      id: 'arista-mlag-maintenance-upgrade-runbook',
      title: 'Live MLAG Pair Upgrade Runbook: Maintenance Mode, BGP GSHUT & Deterministic Rollback',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['MLAG-Upgrade', 'Maintenance-Mode', 'GSHUT', 'Runbook', 'ISSU', 'Rollback'],
      reviewDate: '2026-12-17',
      designBrief: 'Execute zero-impact live EOS software upgrades across an MLAG leaf pair using Maintenance Mode profiles, BGP Graceful Shutdown (65535:0), LACP drain checks, and strict pre/post gates.',
      overview: 'Upgrading an active data center MLAG pair without dropping production applications requires treating each switch as a cleanly drained independent node—never reloading both peers together and never pulling the plug while BGP still attracts north-south traffic. Arista EOS **Maintenance Mode (`maintenance`)** orchestrates graceful BGP cost-out (`GSHUT` community `65535:0` / AS-path prepending), interface shutdown sequencing, and deterministic post-boot recovery.',
      keyConcepts: [
        {
          term: 'MLAG Independent Upgrade Rule (Always Upgrade Secondary First or Verify Primary Health)',
          detail: 'Start by verifying zero existing faults: both Spine uplinks UP, `show mlag` = `Active`, `show mlag config-sanity` = clean, and zero single-homed orphan hosts that lack external resilience (warn owners of orphan ports!). Upgrade one peer completely and wait for FULL convergence + soak before starting the second peer.'
        },
        {
          term: 'EOS Maintenance Mode (`maintenance` Profiles & `quiesce`)',
          detail: 'Instead of manually shutting 40 interfaces or breaking BGP sessions cold, `maintenance -> unit <name>` defines a `profile bgp` (advertising `graceful-shutdown` community `65535:0` / `local-preference 0` before closing peers) and `profile interface` (shutting down `Port-Channel` / uplinks cleanly in staged intervals after routing drains).'
        },
        {
          term: 'BGP Graceful Shutdown (RFC 8326 `65535:0`) vs Hard Session Tear-Down',
          detail: 'When a leaf enters maintenance, sending `65535:0` tells Spines and Border Leaves to prefer the alternate MLAG peer BEFORE the BGP session closes—eliminating the 1–3 second packet loss window between TCP FIN and remote FIB update.'
        },
        {
          term: 'Wait-for-Convergence Gate Between Peer-1 and Peer-2',
          detail: 'Never upgrade Peer-2 until Peer-1 finishes BOTH `reload-delay mlag` AND `reload-delay non-mlag`, `show mlag` shows `Active` + `config-sanity` clean, and all `show bgp evpn summary` / `show bgp ipv4 unicast summary` sessions are `Estab` with expected prefix counts.'
        }
      ],
      architectureDetails: [
        'Handling Orphan Ports During MLAG Upgrades: Dual-homed servers move smoothly onto the peer switch via LACP (`Po` member down). Single-homed orphan hosts connected only to Peer-1 WILL lose link during Peer-1\'s reboot unless you rely on SSU (for supported non-disruptive restarts) or coordinate an application drain beforehand.',
        'Preconditions & Operational Risk Warning: Abort the maintenance window immediately if `show mlag` is NOT `Active`, if any `config-sanity` mismatch exists, if dual-homed servers report only 1 active LACP member before starting, or if `show environment power` shows a failed PSU. Verify EOS release notes for any ISSU/MLAG protocol version interoperability caveats between old and new EOS trains.',
        'Deterministic Rollback Procedure: Stage the old `.swi` image on flash and capture `copy running-config flash:pre-upg.cfg` + off-box backup. If Peer-1 fails post-upgrade checks (missing EVPN routes, MLAG `Inactive`, or packet loss), keep Peer-2 untouched on the old EOS image, set `boot system flash:/<old-EOS.swi>` on Peer-1, restore `pre-upg.cfg` if config changed, and reload Peer-1 back to baseline.'
      ],
      cliConfigs: [
        {
          title: 'Pre-Flight Gate & EOS Maintenance Mode Profile Configuration',
          platform: 'Arista EOS 4.32 / 4.33 (Leaf-1)',
          code: `! === PRE-FLIGHT GATE (Must be 100% green before touching anything) ===
show mlag detail
show mlag config-sanity
show bgp evpn summary
show bgp ipv4 unicast summary
show port-channel summary
copy running-config flash:pre-upg-leaf1.cfg

! === CONFIGURE MAINTENANCE PROFILE ===
configure
   maintenance
      profile bgp DRAIN-BGP
         initiator routing-bgp
            shutdown delay 10
      profile interface DRAIN-INTFS
         shutdown max-delay 15
      unit LEAF1-UNIT
         group bgp ALL_BGP
         group interface ALL_DOWNLINKS
         profile bgp DRAIN-BGP
         profile interface DRAIN-INTFS
         quiesce`
        },
        {
          title: 'Post-Reload MLAG Upgrade Verification & Maintenance Exit',
          platform: 'Arista EOS 4.32 / 4.33 (Leaf-1)',
          code: `! Verify new EOS boot & wait for reload-delay timer expiry
show version
show maintenance
show mlag detail
show errdisable

! Exit maintenance mode once Peer-1 services & BGP verify clean:
configure
   maintenance
      unit LEAF1-UNIT
         no quiesce
end

! Confirm full MLAG + BGP + VXLAN restoration BEFORE touching Leaf-2:
show mlag config-sanity
show bgp evpn summary
show vxlan vtep`
        }
      ],
      expected: 'Simulated evidence: Entering `quiesce` shifts all dual-homed LACP and BGP traffic off `LEAF-01` onto `LEAF-02` within 10 seconds with 0% packet loss on dual-homed workloads; post-reload `show version` confirms `EOS 4.33.1F`, `show mlag detail` transitions to `Active`, and `no quiesce` restores symmetrical ECMP across both peers.',
      troubleshooting: [
        {
          symptom: 'After upgrading Leaf-1, `show mlag` remains in `Negotiating` or reports version incompatibility against Leaf-2',
          causes: [
            'Jumped too many major EOS trains in one step, crossing an MLAG protocol compatibility window.',
            '`Vlan4094` or `Port-Channel1000` config failed to parse on the new EOS boot.'
          ],
          resolution: [
            'Run `show mlag detail` and `show agent logs | grep -i mlag` to inspect exact negotiation mismatch.',
            'Consult EOS Release Notes MLAG ISSU matrix; if incompatible, roll Leaf-1 back to the matching EOS release or complete Leaf-2 upgrade cleanly only if Leaf-1 is healthy in standby.'
          ]
        },
        {
          symptom: 'BGP traffic continues hitting Leaf-1 during maintenance drain despite `quiesce` being active',
          causes: [
            'Upstream Spines do not honor well-known BGP Graceful Shutdown (`65535:0`) community because `bgp route-reflector` or `route-map` on Spines dropped communities or lacked `graceful-shutdown` recognition.'
          ],
          resolution: [
            'Verify `show bgp neighbors <spine> advertised-routes` confirms `65535:0` / lower LP is sent, and ensure Spines configure `bgp graceful-shutdown` awareness (or `route-map` matching `community 65535:0` setting `local-preference 0`) before future maintenance.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through the exact safety gates you enforce before reloading the SECOND peer of an MLAG leaf pair during a live EOS upgrade.',
          a: 'Short answer: Never reload Peer-2 until Peer-1 has completed reload-delay, synced MLAG cleanly, re-established all BGP/EVPN sessions, and passed L2/L3 forwarding checks.\n\nChecklist: 1) `show version` confirms target EOS image and TerminAttr extension loaded cleanly; 2) `show mlag detail` shows `State: Active`, `Negotiation status: Connected`, and `Reload-delay` timers expired (`inactive`); 3) `show mlag config-sanity` shows zero global/interface discrepancies; 4) `show port-channel summary` shows every dual-homed LAG member active `(P)` on Peer-1; 5) `show bgp evpn summary` / `ipv4 summary` match pre-change prefix counts; 6) `no quiesce` completed and traffic soak verified.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is BGP Graceful Shutdown (`65535:0`) inside EOS Maintenance Mode superior to simply issuing `shutdown` on Spine uplinks?',
          a: 'Short answer: Graceful Shutdown moves traffic BEFORE tearing down BGP TCP sessions, eliminating transient blackholes during remote FIB updates.\n\nMechanism: Hard-shutting Spine uplinks drops links immediately while Spines may take hundreds of milliseconds or seconds to flush ECMP/BGP tables. Advertising `65535:0` (or lowered local-preference / prepended AS-path) causes Spines to cleanly shift all ECMP buckets onto the healthy MLAG peer while Peer-1 still retains valid forwarding tables for any in-flight packets.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Simulated Two-Node MLAG Maintenance Mode & Rollback Sequence',
        objectives: [
          'Configure `maintenance` BGP + interface profiles on Leaf-1.',
          'Observe traffic drain before interface shutdown and verify zero-loss dual-homed ping.'
        ],
        steps: [
          'Establish continuous ICMP stream from a dual-homed server (`Po10`) across Leaf-1/Leaf-2 to a Spine loopback.',
          'Configure `maintenance unit` on Leaf-1 and enter `quiesce`, monitoring `show maintenance` and `show bgp neighbors` on Spines.',
          'Verify 0% continuous packet loss while Leaf-1 drains, simulate reload validation checks, then execute `no quiesce`.',
          'Document the exact abort criteria and boot rollback commands if Leaf-1 fails post-boot.'
        ]
      },
      references: [
        { label: 'Arista EOS BGP Maintenance & Graceful Shutdown Guide', url: 'https://www.arista.com/en/um-eos/eos-border-gateway-protocol-bgp' },
        { label: 'Arista EOS MLAG Operations & Upgrade Guide', url: 'https://www.arista.com/en/um-eos/eos-multi-chassis-link-aggregation' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 7. arista-mlag-vs-vpc-vs-vsx
  // ===========================================================================
  addTopic(
    CAT_MLAG,
    SUB_MLAG_OPS,
    {
      id: 'arista-mlag-vs-vpc-vs-vsx',
      title: 'Cross-Vendor Multi-Chassis LAG: Arista MLAG vs Cisco Nexus vPC vs HPE Aruba CX VSX',
      level: 'Architect',
      studyTime: '2 hours',
      tags: ['MLAG', 'Cisco-vPC', 'Aruba-VSX', 'Comparison', 'Architecture', 'Anycast-GW'],
      reviewDate: '2026-12-17',
      designBrief: 'Compare multi-chassis LAG architectures across Arista EOS MLAG, Cisco NX-OS vPC, and HPE Aruba CX VSX—covering peer-link semantics, keepalive mandates, FHRP/Anycast routing, and upgrade behavior.',
      overview: 'Data center architects operating multi-vendor estates must never confuse the internal guardrails of **Arista MLAG**, **Cisco Nexus vPC**, and **HPE Aruba CX VSX**. All three preserve dual independent control planes while presenting a single logical LACP switch downstream, yet their split-brain rules, L3 peer-routing interactions, configuration sync models, and EVPN-VXLAN integration differ sharply.',
      keyConcepts: [
        {
          term: 'Control-Plane Separation & Keepalive Requirements',
          detail: 'Cisco vPC REQUIRES a separate `peer-keepalive` L3 path (typically `vrf management`) before bringing up vPCs. Arista MLAG technically allows Peer-Link-only `Vlan4094` keepalives in basic configs—making out-of-band `peer-address heartbeat vrf MGMT` a critical best practice engineers often forget! Aruba CX VSX enforces a dedicated `keepalive peer` over `vrf mgmt` alongside an ISL LAG.'
        },
        {
          term: 'First-Hop Gateway & L3 Peer-Link Forwarding',
          detail: 'Arista uses **VARP** (`ip virtual-router address`) or EVPN `ip address virtual` so both peers route locally without Peer-Link traversal. Cisco vPC historically required `peer-gateway` + `layer3 peer-router` over HSRP/VRRP or Anycast GW (`fabric forwarding anycast-gateway-mac`) in EVPN. Aruba CX VSX uses native **Active Gateway** (`active-gateway ip <ip> mac <mac>`) per SVI.'
        },
        {
          term: 'Configuration Synchronization Philosophy',
          detail: 'Arista MLAG relies on `show mlag config-sanity` detection (plus CloudVision/AVD automation) rather than auto-pushing CLI over the Peer-Link. Cisco vPC enforces Type-1 (suspends vPC on mismatch) vs Type-2 (logs mismatch) consistency checks. Aruba CX VSX builds `vsx-sync` directly into CLI (`vsx-sync vlans bgp ospf qos`), actively pushing Primary config deltas onto the Secondary switch.'
        },
        {
          term: 'Evolution Toward EVPN ESI-LAG',
          detail: 'All three vendors support EVPN All-Active ESI-LAG (`Type-1`/`Type-4`) to eliminate the physical Peer-Link/ISL entirely in greenfield pods, while MLAG/vPC/VSX remain dominant where dedicated local L2/L3 simplicity or legacy 2-switch POD architectures are preferred.'
        }
      ],
      architectureDetails: [
        'Loop Prevention Rule Parity: Cisco vPC prevents frames arriving over the vPC Peer-Link from exiting any active vPC member port (dropping bridged loops unless the local vPC port is down). Arista MLAG applies an identical split-horizon rule across `Port-Channel1000` toward `mlag` ports, and Aruba VSX enforces ISL-to-VSX-LAG split-horizon forwarding.',
        'Preconditions & Operational Risk Warning: Never migrate or mix vendor dual-homing idioms blindly—for instance, relying on Aruba `vsx-sync` habits on Arista EOS leaves Peer-2 unconfigured unless you use AVD/CloudVision or explicit dual-peer commits; conversely, ignoring Cisco vPC `type-1` suspension rules during live VLAN adds can drop an entire vPC port-channel!',
        'Deterministic Rollback Procedure: Keep vendor-specific baselines (`show mlag config-sanity`, `show vpc consistency-parameters global`, `show vsx status`) documented in your golden runbooks so on-call teams never guess vendor-specific split-brain recovery commands during a live outage.'
      ],
      comparisonTable: {
        title: 'Arista EOS MLAG vs Cisco NX-OS vPC vs HPE Aruba CX VSX',
        headers: ['Architectural Dimension', 'Arista EOS MLAG', 'Cisco NX-OS vPC', 'HPE Aruba CX VSX'],
        rows: [
          ['Peer Control Link', '`Port-Channel` + `Vlan4094` (`trunk group`)', '`port-channel` (`vpc peer-link`)', 'Inter-Switch Link (`inter-switch-link lag`)'],
          ['Out-of-Band Keepalive', 'Optional in syntax, MANDATORY in prod (`peer-address heartbeat vrf MGMT`)', 'Mandatory (`vpc peer-keepalive ... vrf management`)', 'Mandatory (`keepalive peer ... vrf mgmt`)'],
          ['Config Sync Mechanism', 'Audit-only (`show mlag config-sanity`) + AVD/CVP', 'Type-1 (suspend) / Type-2 consistency engine', 'Built-in push (`vsx-sync` granular modules)'],
          ['Active-Active L3 GW', 'VARP (`ip virtual-router address`) / EVPN `ip address virtual`', 'HSRP + `peer-gateway` / EVPN Anycast GW', 'VSX `active-gateway ip <ip> mac <mac>`'],
          ['Split-Brain Guardrail', '`dual-primary detection ... action errdisable all-interfaces`', 'Secondary suspends all vPCs + SVIs (`auto-recovery` option)', 'Secondary shuts VSX LAGs (`split-recovery` mode)'],
          ['Boot Stabilization', '`reload-delay mlag` & `reload-delay non-mlag`', '`delay restore` & `delay restore interface-vlan`', '`linkup-delay-timer`']
        ]
      },
      cliConfigs: [
        {
          title: 'Side-by-Side Operational Verification Mapping (Arista vs NX-OS vs Aruba CX)',
          platform: 'Multi-Vendor Reference (Read-Only Commands)',
          code: `! === ARISTA EOS MLAG ===
show mlag detail
show mlag config-sanity
show ip virtual-router

! === CISCO NX-OS vPC ===
! show vpc
! show vpc consistency-parameters global
! show hsrp brief

! === HPE ARUBA CX VSX ===
! show vsx status
! show vsx config-consistency
! show ip active-gateway`
        },
        {
          title: 'Arista MLAG + VARP Target Configuration Pattern',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `ip virtual-router mac-address 00:1c:73:00:00:99
!
interface Vlan100
   ip address 10.100.0.2/24
   ip virtual-router address 10.100.0.1
!
mlag configuration
   domain-id POD1-MLAG
   local-interface Vlan4094
   peer-address 10.255.254.2
   peer-address heartbeat 192.168.100.12 vrf MGMT
   dual-primary detection delay 5 action errdisable all-interfaces
   peer-link Port-Channel1000
   reload-delay mlag 300
   reload-delay non-mlag 330`
        }
      ],
      expected: 'Simulated evidence: On Arista EOS, `show mlag config-sanity` flags any VLAN/MTU drift without silently suspending unaffected existing VLANs, whereas Cisco vPC Type-1 inconsistencies immediately place mismatched vPC VLANs or ports into `down` state until parameters align.',
      troubleshooting: [
        {
          symptom: 'Engineer migrating from Aruba CX VSX to Arista EOS adds VLAN 250 on Leaf-1 assuming it auto-syncs to Leaf-2, causing 50% drops',
          causes: [
            'Arista EOS MLAG does not use `vsx-sync` auto-replication over the Peer-Link; VLAN 250 exists only on Leaf-1 while Leaf-2 drops VLAN 250 frames arriving from dual-homed hosts.'
          ],
          resolution: [
            'Run `show mlag config-sanity` to immediately flag missing VLAN 250 on Leaf-2.',
            'Deploy VLAN 250 consistently on both switches (ideally via CloudVision Studios or Arista AVD `network_services` YAML so both peers render identically).'
          ]
        },
        {
          symptom: 'Engineer from Cisco NX-OS deploys Arista MLAG without `peer-address heartbeat` because EOS CLI accepted the config without error',
          causes: [
            'Unlike NX-OS vPC (which blocks vPC formation without `peer-keepalive`), EOS permits MLAG activation using only in-band `Vlan4094`, leaving the pair exposed to dual-primary split-brain.'
          ],
          resolution: [
            'Add `peer-address heartbeat <peer-mgmt-ip> vrf MGMT` and `dual-primary detection delay 5 action errdisable all-interfaces` immediately across all MLAG leaf pairs.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Arista MLAG require explicit discipline around `peer-address heartbeat` compared to Cisco Nexus vPC and Aruba CX VSX?',
          a: 'Short answer: Cisco vPC and Aruba VSX refuse to establish properly without an out-of-band keepalive configured, whereas Arista EOS allows MLAG to come up over `Vlan4094` alone—creating a silent split-brain trap if forgotten.\n\nDetail: Without `peer-address heartbeat <mgmt-ip> vrf MGMT` and `dual-primary detection`, a Peer-Link outage leaves both Arista leaves believing the other died, resulting in dual Primary election and duplicate LACP/VARP/VTEP behavior. Always treat out-of-band heartbeat + `dual-primary detection` as mandatory in EOS production templates.',
          difficulty: 'Architect'
        },
        {
          q: 'How does configuration synchronization differ across Arista MLAG, Cisco vPC, and Aruba CX VSX?',
          a: 'Short answer: Arista audits (`config-sanity`) without auto-push, Cisco checks Type-1/Type-2 consistency (suspending Type-1 mismatches), and Aruba VSX natively pushes selected config stanzas via `vsx-sync`.\n\nArchitectural implication: Arista relies on external declarative orchestration (CloudVision Studios or Arista AVD) as the single source of truth rather than hidden peer-to-peer config sync—preventing one broken switch from replicating a bad CLI change onto its peer.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Multi-Vendor MLAG/vPC/VSX Architecture & Failure Matrix Exercise',
        objectives: [
          'Map every Arista MLAG verification command to its NX-OS vPC and Aruba CX VSX equivalent.',
          'Validate how `show mlag config-sanity` catches asymmetric VLAN and MTU edits.'
        ],
        steps: [
          'Create a translation checklist covering peer-link, OOB keepalive, active-active gateway, reload-delay, and split-brain behavior across all three vendors.',
          'On a two-node Arista EOS lab, configure MLAG + VARP and deliberately add VLAN 333 on Peer-1 only.',
          'Run `show mlag config-sanity`, verify the exact warning output, and remediate via symmetric config or AVD.'
        ]
      },
      references: [
        { label: 'Arista EOS MLAG Architecture Manual', url: 'https://www.arista.com/en/um-eos/eos-multi-chassis-link-aggregation' },
        { label: 'Arista EOS Virtual ARP (VARP) Guide', url: 'https://www.arista.com/en/um-eos/eos-virtual-arp' }
      ]
    },
    2.0
  );

  // ===========================================================================
  // 8. arista-ospf-vs-ebgp-underlay
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_UNDERLAY_SCALE,
    {
      id: 'arista-ospf-vs-ebgp-underlay',
      title: 'OSPF vs eBGP Leaf-Spine Underlay on EOS: Timers, BFD, Redistribution & Scale',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['OSPF', 'eBGP-Underlay', 'RFC-7938', 'BFD', 'Underlay-Design', 'ECMP'],
      reviewDate: '2026-12-17',
      designBrief: 'Evaluate OSPF versus RFC 7938 eBGP underlays on Arista EOS—contrasting SPF blast radius, reference-bandwidth traps, BFD convergence, redistribution hazards, and multi-pod scaling.',
      overview: 'While Arista\'s canonical hyperscale blueprint uses **RFC 7938 eBGP** (with or without RFC 5549 unnumbered links), many enterprise teams ask whether **OSPF** is simpler for smaller 2-Spine/8-Leaf fabrics. Choosing correctly requires weighing OSPF\'s link-state simplicity and default-100M reference bandwidth traps against eBGP\'s clean failure isolation, policy boundaries, and unified underlay/overlay operations.',
      keyConcepts: [
        {
          term: 'SPF Blast Radius vs BGP Path-Vector Isolation',
          detail: 'In OSPF Area 0, a single flapping point-to-point link triggers Type-1 Router LSA flooding and full SPF recalculation on every leaf and spine in the area (requiring `timers throttle spf` tuning). In RFC 7938 eBGP, link failures propagate scoped `UPDATE`/`WITHDRAW` messages with strict ASN loop avoidance and zero link-state database synchronization.'
        },
        {
          term: 'OSPF `auto-cost reference-bandwidth` Trap on 10G/25G/100G/400G',
          detail: 'EOS OSPF defaults `auto-cost reference-bandwidth` to **100 Mbps**—meaning 10G, 25G, 100G, and 400G links ALL compute identical metric `1`! Without setting `auto-cost reference-bandwidth 1000000` (1 Tbps) or `4000000`, OSPF equal-cost load-balances blindly across mismatched 10G and 100G links.'
        },
        {
          term: 'OSPF `network point-to-point` & BFD Acceleration',
          detail: 'Point-to-point Ethernet links in OSPF default to `broadcast` network type—wasting 40 seconds on DR/BDR elections! Always configure `ip ospf network point-to-point` and `ip ospf bfd` (or `bfd default`) on every routed fabric link for sub-second detection.'
        },
        {
          term: 'Never Redistribute Tenant Routes into the Fabric Underlay',
          detail: 'The underlay carries ONLY Loopback0/Loopback1 `/32` prefixes and point-to-point transport links (typically < 500 routes). Redistributing tenant SVIs or external BGP routes into underlay OSPF causes SPF churn and route feedback loops.'
        }
      ],
      architectureDetails: [
        'Single-Protocol Advantage with eBGP: In an EVPN-VXLAN fabric, you ALREADY must run BGP for EVPN (`address-family evpn`). Running eBGP for the underlay (`address-family ipv4`) means one routing daemon (`Bgp`), unified BFD, and natural multi-pod scaling without managing an extra IGP daemon (`Ospf`) plus redistribution filters.',
        'Preconditions & Operational Risk Warning: When migrating an existing OSPF underlay toward eBGP—or tuning OSPF `reference-bandwidth`—NEVER change `auto-cost reference-bandwidth` on half the switches only; asymmetric metrics across leaves and spines can cause suboptimal paths or ECMP starvation. Always use `maximum-paths 8 ecmp 8` (matching spine count) in both OSPF and BGP.',
        'Deterministic Rollback Procedure: Before modifying OSPF reference bandwidth or timers, snapshot `show ip ospf neighbor`, `show ip ospf database`, and `show ip route`. Stage changes inside `configure session` with `commit timer`, or maintain OSPF at higher Administrative Distance (110) while verifying eBGP (AD 20) Loopback reachability before cleanly removing OSPF.'
      ],
      comparisonTable: {
        title: 'Arista EOS Underlay Comparison: OSPF Area 0 vs RFC 7938 eBGP',
        headers: ['Design Factor', 'OSPFv2 Underlay', 'eBGP Underlay (RFC 7938 / RFC 5549)'],
        rows: [
          ['Control-Plane Daemons', '2 daemons (`Ospf` + `Bgp` for EVPN)', '1 daemon (`Bgp` handles underlay + EVPN)'],
          ['Failure Blast Radius', 'Area-wide LSA flood + SPF across all nodes', 'Bounded BGP update; Spine ASN stops hairpinning'],
          ['Addressing Overhead', 'Requires `/30` or `/31` IPv4 (unless OSPFv3)', 'Supports RFC 5549 zero-`/31` BGP Unnumbered'],
          ['100G/400G Metric Trap', 'Default 100M ref-bw treats 10G=400G unless tuned', 'AS-path hop count (naturally symmetric Clos ECMP)'],
          ['Policy / Prefix Filtering', 'Minimal inside single area (Area 0)', 'Full `route-map`/`prefix-list` filtering at every hop'],
          ['Multi-Pod / Scale Ceiling', 'Degrades as LSDB/nodes scale >100–200 switches', 'Proven to thousands of leaves (hyperscale Clos)']
        ]
      },
      cliConfigs: [
        {
          title: 'Hardened Arista EOS OSPF Point-to-Point Underlay (If IGP Required)',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `interface Ethernet1-4
   no switchport
   mtu 9214
   ip address 10.254.1.1/31
   ip ospf network point-to-point
   ip ospf area 0.0.0.0
   ip ospf bfd
!
interface Loopback0
   ip address 10.255.0.11/32
   ip ospf area 0.0.0.0
!
interface Loopback1
   ip address 10.255.1.11/32
   ip ospf area 0.0.0.0
!
router ospf 1
   router-id 10.255.0.11
   passive-interface default
   no passive-interface Ethernet1-4
   auto-cost reference-bandwidth 4000000
   maximum-paths 8
   bfd default`
        },
        {
          title: 'Compare OSPF vs eBGP Underlay Operational Health',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! OSPF underlay verification
show ip ospf neighbor
show ip ospf interface brief
show ip ospf database router
show ip route ospf

! eBGP underlay verification
show bgp ipv4 unicast summary
show ip route bgp
show bfd peers`
        }
      ],
      expected: 'Simulated evidence: On a 4-spine Clos fabric with `ip ospf network point-to-point` and `auto-cost reference-bandwidth 4000000`, `show ip ospf neighbor` skips DR/BDR (`FULL/-`), `show bfd peers` reports `Up` (`50ms x 3`), and `show ip route 10.255.1.12/32` installs 4 symmetric ECMP paths.',
      troubleshooting: [
        {
          symptom: 'Leaf routes all VXLAN traffic over a slow 10G backup link equally with three 100G spine uplinks in OSPF',
          causes: [
            'Default `auto-cost reference-bandwidth 100` gave both 10G and 100G links an identical OSPF cost of `1`.'
          ],
          resolution: [
            'Configure `auto-cost reference-bandwidth 4000000` (4 Tbps) consistently across ALL OSPF routers so 400G=10, 100G=40, and 10G=400, restoring deterministic path preference.'
          ]
        },
        {
          symptom: 'OSPF fabric convergence takes >40 seconds when bringing up a new leaf-spine link',
          causes: [
            'Routed interfaces defaulted to `broadcast` network type, triggering Wait timer and DR/BDR election on `/31` point-to-point links.'
          ],
          resolution: [
            'Add `ip ospf network point-to-point` on all routed leaf-spine uplinks and enable `ip ospf bfd` for sub-second adjacency convergence.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Arista recommend eBGP (RFC 7938) over OSPF for leaf-spine EVPN-VXLAN underlays, even in mid-sized data centers?',
          a: 'Short answer: Single routing protocol (`Bgp`) for both underlay and EVPN overlay, native RFC 5549 unnumbered scaling, and tighter failure blast radius.\n\nDetail: Because EVPN already requires BGP, adding OSPF introduces a second control-plane protocol, LSDB flooding during link flaps, DR/BDR hazards, and manual `/31` addressing. eBGP naturally isolates routing updates per hop, shares one ASN across Spines to block leaf-spine-leaf hairpinning natively, and supports per-neighbor prefix/route-map controls.',
          difficulty: 'Principal'
        },
        {
          q: 'If a customer mandates OSPF as the EOS fabric underlay, what three day-zero tunings prevent common production outages?',
          a: 'Short answer: Set `auto-cost reference-bandwidth 4000000` (or `1000000`), force `ip ospf network point-to-point` on all fabric links, and enable `passive-interface default` + `bfd default`.\n\nWhy: Default 100 Mbps reference bandwidth equates 10G/100G/400G costs; broadcast mode wastes 40s in DR elections; and `passive-interface default` stops unintended OSPF adjacencies on host/SVI subnets while BFD provides sub-second failure detection.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'OSPF vs eBGP Underlay Reference Bandwidth & Point-to-Point Convergence Lab',
        objectives: [
          'Demonstrate the OSPF `reference-bandwidth 100` ECMP bug on mixed 10G/100G links.',
          'Validate `ip ospf network point-to-point` + BFD convergence speed versus RFC 7938 eBGP.'
        ],
        steps: [
          'Configure a 2-Spine, 2-Leaf underlay using OSPF with default settings and inspect `show ip ospf interface` (observe DR/BDR wait and cost `10` or `1`).',
          'Add `ip ospf network point-to-point` and `auto-cost reference-bandwidth 4000000` on all nodes; verify `show ip ospf neighbor` drops DR/BDR state.',
          'Compare route scale, number of active daemons (`show processes top once`), and failover time against an eBGP RFC 5549 underlay.'
        ]
      },
      references: [
        { label: 'Arista EOS OSPF Configuration Guide', url: 'https://www.arista.com/en/um-eos/eos-open-shortest-path-first-ospf' },
        { label: 'Arista EOS BGP Underlay & Routing Manual', url: 'https://www.arista.com/en/um-eos/eos-border-gateway-protocol-bgp' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 9. arista-bgp-policies-peergroups
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_UNDERLAY_SCALE,
    {
      id: 'arista-bgp-policies-peergroups',
      title: 'EOS BGP Route Policies: Prefix-Lists, Communities, Peer-Groups & Route Budgets',
      level: 'Senior',
      studyTime: '2 hours',
      tags: ['BGP-Policy', 'Route-Map', 'Prefix-List', 'Community', 'Peer-Group', 'Maximum-Routes'],
      reviewDate: '2026-12-17',
      designBrief: 'Build modular EOS BGP policies using peer-groups, prefix-lists, standard/extended community lists, route-map continue clauses, and safe maximum-routes budgets.',
      overview: 'Clean BGP policy architecture on Arista EOS reduces configuration drift, cuts BGP update CPU serialization by sharing outbound updates across **peer-groups**, and protects switches from memory/FIB meltdowns caused by route leaks. Mastering EOS-specific behaviors—most notably EOS\'s default **`maximum-routes 12000`** safety cap and `route-map` `continue` evaluation—prevents surprise BGP session resets during migrations.',
      keyConcepts: [
        {
          term: 'EOS Default `maximum-routes 12000` Safety Cap',
          detail: 'Unlike IOS-XE or NX-OS where BGP peers accept unlimited routes by default, Arista EOS imposes a **default `maximum-routes 12000`** on every neighbor! If an external ISP, Border Leaf, or full-table core exceeds 12,000 received routes, EOS tears down the session (`Peer exceeded maximum-routes`) unless you explicitly raise it or set `maximum-routes 0` (unlimited, risky without `prefix-list`).'
        },
        {
          term: 'Peer-Groups for Update Group Sharing & Policy Consistency',
          detail: 'Assigning `remote-as`, `bfd`, `timers`, `send-community extended`, `maximum-routes`, and inbound/outbound `route-map` to a `peer group` (e.g., `SPINE-UNDERLAY`, `EVPN-OVERLAY`, `EXT-WAN`) enables EOS `Bgp` to compute outbound updates once per peer-group instead of per neighbor.'
        },
        {
          term: 'Route-Map Evaluation Order & `continue` / `additive` Semantics',
          detail: 'Sequences execute lowest-to-highest and stop at the first matching `permit` or `deny` unless `continue` jumps to a subsequent sequence (useful for tagging communities in seq 10 and adjusting `local-preference` in seq 20). Always use `set community ... additive` when appending communities so existing fabric communities (or `65535:0` GSHUT) are not overwritten!'
        },
        {
          term: 'Standard vs Extended Community Lists for EVPN & WAN Steering',
          detail: '`ip community-list` matches 32-bit standard communities (`65100:100`, `no-export`) or large communities (`ip large-community-list`), while `ip extcommunity-list` filters 64-bit EVPN Route-Targets (`RT:50001:50001`) or BGP Site-of-Origin (`SoO`) on Border Leaves.'
        }
      ],
      architectureDetails: [
        'EOS Policy Evaluation Pipeline: Inbound `prefix-list` / `route-map` filters routes before installing into Adj-RIB-In / Loc-RIB (`show bgp neighbors <ip> received-routes` requires `soft-reconfiguration inbound` or `route-refresh`). Best-path runs in Loc-RIB, followed by outbound `route-map` evaluation before advertising.',
        'Preconditions & Operational Risk Warning: Never apply `maximum-routes 0` on an un-filtered eBGP peer without a strict inbound `ip prefix-list` or `route-map` rejecting bogons and RFC1918 leaks; conversely, never leave the default `12000` limit on a Border Leaf peering with a WAN router carrying >12K corporate/internet routes without adjusting `maximum-routes <budget> warning-limit 80 percent`.',
        'Deterministic Rollback Procedure: Stage all `ip prefix-list` and `route-map` modifications inside `configure session` with `commit timer 00:05:00`, inspect `show session-config diffs`, and trigger soft refresh (`clear bgp <peer> soft in`—only after confirming non-disruptive `route-refresh` capability!). Never hard-reset `clear bgp *` during production.'
      ],
      cliConfigs: [
        {
          title: 'Modular EOS BGP Peer-Group, Prefix-List & Additive Community Policy',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `ip prefix-list PL-CORP-SUMMARY seq 10 permit 10.0.0.0/8 le 24
ip prefix-list PL-LOOPBACKS seq 10 permit 10.255.0.0/22 le 32
!
ip community-list standard CL-SITE-A permit 65100:100
ip extcommunity-list regexp ECL-RT-PROD permit RT:50001:.*
!
route-map RM-EXT-IN permit 10
   description Tag external WAN routes & boost primary path LP
   match ip address prefix-list PL-CORP-SUMMARY
   set community 65199:100 additive
   continue 20
!
route-map RM-EXT-IN permit 20
   match community CL-SITE-A
   set local-preference 200
!
route-map RM-EXT-IN deny 999
!
router bgp 65199
   neighbor EXT-WAN peer group
   neighbor EXT-WAN bfd
   neighbor EXT-WAN send-community standard extended
   neighbor EXT-WAN maximum-routes 50000 warning-limit 80 percent
   neighbor EXT-WAN route-map RM-EXT-IN in
   neighbor 192.0.2.2 peer group EXT-WAN
   neighbor 192.0.2.2 remote-as 65000`
        },
        {
          title: 'Verify Received vs Advertised BGP Routes & Route-Map Hits',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Check negotiated capabilities, max-routes budget & hit counters
show bgp neighbors 192.0.2.2
show bgp ipv4 unicast summary
show bgp neighbors 192.0.2.2 routes
show bgp neighbors 192.0.2.2 advertised-routes
show route-map RM-EXT-IN`
        }
      ],
      expected: 'Simulated evidence: `show bgp neighbors 192.0.2.2` confirms `Maximum routes: 50000 (warning at 40000)`, `Inbound route-map: RM-EXT-IN`, and `show bgp ipv4 unicast 10.50.0.0/16` displays `Community: 65199:100` with `localpref 200`.',
      troubleshooting: [
        {
          symptom: 'BGP session with external WAN router repeatedly flaps (`NOTIFICATION Cease / Maximum Number of Prefixes Reached`) right as routes cross ~12,000',
          causes: [
            'Arista EOS\'s default `maximum-routes 12000` threshold on the neighbor or peer-group triggered automatic session teardown.'
          ],
          resolution: [
            'Check `show bgp neighbors <ip>` for `Maximum routes` limit and syslog `BGP-3-MAX_ROUTES`.',
            'If >12K routes are expected by design, raise `maximum-routes <expected * 1.5> warning-limit 80 percent` (or summarize at the WAN peer) and verify `show bgp summary` stabilizes.'
          ]
        },
        {
          symptom: 'Adding a new `set community 65199:200` rule inside an outbound `route-map` stripped `no-export` or `65535:0` communities from existing routes',
          causes: [
            'Omitted the `additive` keyword on `set community`, causing EOS to overwrite the entire BGP community attribute instead of appending.'
          ],
          resolution: [
            'Update the stanza to `set community 65199:200 additive` and issue a soft outbound refresh (`clear bgp <peer> soft out`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What subtle default in Arista EOS BGP frequently catches engineers migrating from Cisco IOS-XE during WAN/core cutovers?',
          a: 'Short answer: EOS enforces a default `maximum-routes 12000` limit on every BGP neighbor.\n\nMechanism: On IOS-XE, peers accept unlimited prefixes unless `maximum-prefix` is configured. On Arista EOS, any neighbor sending >12,000 routes triggers a BGP Cease notification and tears down the session automatically. Always size `maximum-routes <budget> warning-limit 80 percent` (and pair with strict prefix-lists) on Border Leaves and WAN peers.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should you pair `additive` and `continue` carefully in modular EOS `route-map` policies?',
          a: 'Short answer: Missing `additive` wipes existing communities (breaking traffic steering or GSHUT), while `continue` enables multi-stage policy pipelines inside one `route-map`.\n\nDetail: By default, `set community X:Y` replaces all standard communities on the route. Using `set community X:Y additive` preserves upstream tags, and `continue <seq>` lets sequence 10 tag a prefix while sequence 20 matches an extended community or sets MED/LP without duplicating prefix-list matches.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Test EOS `maximum-routes` Budget & Additive `continue` Route-Map',
        objectives: [
          'Verify EOS default `12000` `maximum-routes` protection in `show bgp neighbors`.',
          'Chain two `route-map` sequences using `continue` and `set community ... additive`.'
        ],
        steps: [
          'Establish an eBGP peering between a simulated Border Leaf and WAN node and inspect `show bgp neighbors <ip>` to observe the default 12,000 limit.',
          'Configure `maximum-routes 100 warning-limit 80 percent` in lab and inject 120 dummy prefixes to observe syslog warning and safe cap behavior.',
          'Apply `RM-EXT-IN` with `continue 20` and `set community ... additive`, then verify with `show bgp ipv4 unicast` that both communities coexist.'
        ]
      },
      references: [
        { label: 'Arista EOS Route-Maps & Routing Policy Manual', url: 'https://www.arista.com/en/um-eos/eos-route-maps' },
        { label: 'Arista EOS BGP Configuration Guide', url: 'https://www.arista.com/en/um-eos/eos-border-gateway-protocol-bgp' }
      ]
    },
    2.0
  );

  // ===========================================================================
  // 10. arista-bfd-ecmp-resilient-scale
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_UNDERLAY_SCALE,
    {
      id: 'arista-bfd-ecmp-resilient-scale',
      title: 'Hardware BFD Offload, ECMP Resilient Hashing, Graceful Restart & FIB Scale',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['BFD', 'ECMP', 'Resilient-Hashing', 'Graceful-Restart', 'FIB-Scale', 'DLB'],
      reviewDate: '2026-12-17',
      designBrief: 'Optimize sub-second underlay failover with hardware-offloaded BFD, eliminate ECMP flow disruption via resilient hashing, resolve BFD vs Graceful Restart conflicts, and size FIB/ECMP hardware tables.',
      overview: 'In a leaf-spine Clos fabric, relying solely on Ethernet physical link-down misses brownouts across optical DWDM/carrier gear or dark-fiber transponders. Pairing **hardware-offloaded BFD** with **ECMP Resilient Hashing** provides sub-second failure detection while ensuring a single Spine uplink drop only re-hashes flows that were actually on the failed link—never disrupting healthy flows on surviving Spine paths.',
      keyConcepts: [
        {
          term: 'Hardware-Offloaded BFD vs CPU BFD Scaling',
          detail: 'On Arista hardware platforms (e.g., 7050X3/7280R3/7060X), BFD echo/async frames are offloaded to ASIC/hardware engines rather than running solely in Linux user-space, enabling `50ms x 3` (150 ms detection) across hundreds of sessions without CPU spikes. However, `cEOS-lab` / older CPUs run BFD in software—never run `50ms` timers on hundreds of multi-hop software BFD sessions!'
        },
        {
          term: 'ECMP Resilient Hashing vs Standard Modulo Hashing',
          detail: 'Standard modulo hashing (`hash(5-tuple) % N_paths`) remaps **almost every flow** across all surviving paths when `N` changes from 4 to 3—causing transient packet reordering across untouched healthy links. **Resilient ECMP hashing** (`ip hardware ecmp resilient` / `load-balance` bucket tables) fills a fixed virtual bucket table (e.g., 64/128/256 buckets) so removing 1 of 4 paths ONLY reassigns the 25% of buckets belonging to the dead link!'
        },
        {
          term: 'The BFD vs BGP/OSPF Graceful Restart (GR) Trap',
          detail: 'If BFD runs WITHOUT `C-bit` (Control-Plane Independent) forwarding awareness during a peer control-plane reload (`SSU` or `graceful-restart`), the neighbor\'s BFD session times out in 150ms and IMMEDIATELY tears down BGP—completely defeating Graceful Restart! Verify BFD hardware/control-plane independence or use `bfd` carefully with SSU.'
        },
        {
          term: 'Symmetric Hashing & Underlay Entropy (`load-balance policies`)',
          detail: 'Configuring `port-channel load-balance` / `ip load-sharing` UDF fields (L3/L4 5-tuple plus VXLAN inner entropy via UDP source port) prevents polarization across multi-tier leaf-spine-superspine topologies.'
        }
      ],
      architectureDetails: [
        'ECMP Hardware Table Budget Consideration: Resilient ECMP consumes more hardware ECMP group/member entries per unique ECMP set than standard ECMP (`show hardware capacity` ECMP table). In massive fabrics with thousands of unique non-contiguous ECMP groups (like many isolated next-hop combinations), verify ECMP group capacity before enabling resilient hashing globally.',
        'Preconditions & Operational Risk Warning: Never deploy aggressive BFD (`50ms x 3`) over high-jitter WAN/MPLS circuits or multi-hop EVPN overlays where micro-congestion triggers false-positive BGP resets! Reserve aggressive BFD (`50–100ms x 3`) strictly for single-hop P2P fabric underlay links and use slower timers (`300ms x 3`) across WAN/DCI links.',
        'Deterministic Rollback Procedure: Record `show bfd peers`, `show hardware capacity`, and `show ip route summary`. If aggressive BFD causes flapping, relax `bfd interval 300 min-rx 300 multiplier 3` or disable per peer-group (`no neighbor UNDERLAY bfd`) inside a `configure session` with `commit timer`.'
      ],
      cliConfigs: [
        {
          title: 'Fabric Underlay BFD Tuning, Graceful Restart & Resilient ECMP Hashing',
          platform: 'Arista EOS 4.32 / 4.33 (Leaf / Spine)',
          code: `! Single-hop underlay BFD timers on routed fabric links
interface Ethernet1-4
   no switchport
   bfd interval 100 min-rx 100 multiplier 3
!
! Enable Resilient ECMP hashing (platform-dependent hardware support)
ip hardware ecmp resilient
!
router bgp 65101
   maximum-paths 8 ecmp 8
   graceful-restart
   graceful-restart restart-time 120
   neighbor SPINE-UNDERLAY peer group
   neighbor SPINE-UNDERLAY bfd
   neighbor SPINE-UNDERLAY timers 3 9`
        },
        {
          title: 'Audit BFD Hardware Offload, ECMP Hashing & Graceful Restart State',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Inspect BFD peer timers, uptime & flap counters
show bfd peers detail
show bfd counters

! Inspect ECMP hardware groups, hashing config & GR capabilities
show ip hardware ecmp
show load-balance policies
show bgp neighbors | include Graceful|BFD
show hardware capacity`
        }
      ],
      expected: 'Simulated evidence: `show bfd peers detail` displays `State: Up`, `MinTX: 100ms`, `MinRX: 100ms`, `Mult: 3`, and `Diagnostic: No Diagnostic`; disconnecting one of 4 Spine links causes `show ip hardware ecmp` to rebalance ONLY the affected 25% of resilient buckets with zero disruption to flows hashed to the 3 surviving spines.',
      troubleshooting: [
        {
          symptom: 'Planned SSU / Graceful Restart on Spine-1 causes 100% BGP session teardown on all connected Leaves within 150ms',
          causes: [
            'Leaves had aggressive 50ms x 3 BFD enabled without `C-bit` control-plane-independent BFD offload, or the Spine BFD agent stopped echoing packets during reload.'
          ],
          resolution: [
            'Run `show bfd peers detail` on a Leaf to inspect `Flags` (`C-bit` / `CPI` status).',
            'Verify hardware BFD offload support per EOS SSU matrix, or rely on Maintenance Mode GSHUT drain before reloading a Spine.'
          ]
        },
        {
          symptom: 'Single large VXLAN backup flow saturates one Spine uplink at 100% while the parallel 3 uplinks sit at <5% load',
          causes: [
            'VXLAN outer UDP source-port entropy is not varied, OR a single long-lived TCP/RDMA elephant flow hashes deterministically onto one ECMP bucket.'
          ],
          resolution: [
            'Inspect `show load-balance policies` and `show interfaces counters rates` across `Et1-4`.',
            'Ensure EOS varies VXLAN outer UDP source port from the inner 5-tuple (EOS default for VXLAN), and for persistent elephant/AI flows evaluate Dynamic Load Balancing (`DLB`) on supported StrataXGS switches.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Resilient ECMP hashing improve application stability when one Spine uplink fails compared to standard modulo ECMP?',
          a: 'Short answer: Standard modulo hashing (`hash % N`) reshuffles nearly ALL existing flows across surviving links when `N` changes; resilient ECMP only re-hashes flows from the failed link.\n\nMechanism: When 4 spines drop to 3, `hash % 4` vs `hash % 3` moves ~75% of unaffected flows onto new links, causing TCP out-of-order bursts and micro-drops. Resilient hashing maps flows to a fixed large bucket table (e.g., 128 buckets); losing Spine-1 replaces ONLY Spine-1\'s 32 buckets with surviving Spines while the other 96 buckets stay untouched.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can combining aggressive BFD timers (`50ms x 3`) with BGP Graceful Restart produce worse outage behavior during a control-plane restart?',
          a: 'Short answer: Unless BFD signals `C-bit` (Control-Plane Independent) hardware operation across the restart, BFD expires in 150ms and overrides BGP Graceful Restart.\n\nDetail: BGP Graceful Restart explicitly instructs peers to retain forwarding routes for `restart-time` (e.g., 120s) while `Bgp` restarts. If BFD is running in CPU or stops transmitting during reload without `C-bit` protection, BFD immediately declares the neighbor dead and instructs BGP to flush all routes immediately.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'BFD Failover Timing & Resilient ECMP Flow Stability Audit',
        objectives: [
          'Configure `100ms x 3` single-hop BFD under `SPINE-UNDERLAY` peer-group.',
          'Observe `show bfd peers detail` timers, `C-bit` flags, and ECMP path updates.'
        ],
        steps: [
          'Enable `bfd` on a 2-Spine, 2-Leaf lab topology (`cEOS-lab` note: use `300ms x 3` on software `cEOS` to avoid CPU timer jitter!).',
          'Inspect `show bfd peers detail` and verify `LocalDiag` and `Flags`.',
          'Start two separate `iperf3` flows across two Spine paths, shut down Spine-1\'s interface, and measure failover recovery time plus whether flow-2 stayed pinned cleanly.'
        ]
      },
      references: [
        { label: 'Arista EOS BFD Configuration Guide', url: 'https://www.arista.com/en/um-eos/eos-bidirectional-forwarding-detection?tmpl=component' },
        { label: 'Arista EOS IPv4 Routing & ECMP Guide', url: 'https://www.arista.com/en/um-eos/eos-ipv4' }
      ]
    },
    2.5
  );


  // ===========================================================================
  // 11. arista-rib-fib-routing-tshoot
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_UNDERLAY_SCALE,
    {
      id: 'arista-rib-fib-routing-tshoot',
      title: 'EOS Routing Table Diagnostics: RIB, Kernel & Hardware FIB Programming Triage',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['RIB', 'FIB', 'Hardware-Programming', 'Recursive-Next-Hop', 'Blackhole', 'Sysdb'],
      reviewDate: '2026-12-17',
      designBrief: 'Trace forwarding paths end-to-end across BGP Loc-RIB, EOS Rib/Sysdb, Linux kernel tables, and Strata/Jericho ASIC hardware FIB entries to isolate recursive blackholes and partial programming faults.',
      overview: 'A route appearing in `show bgp ipv4 unicast` does NOT prove packets can forward in ASIC hardware. On Arista EOS, a prefix traverses four distinct stages: **Protocol Table** (`Bgp`/`Ospf`) -> **EOS RIB** (`Rib` agent in Sysdb) -> **Linux Kernel Route Table** -> **ASIC Hardware FIB** (`Strata`/`Fap` SDK). When asymmetric drops or blackholes occur, systematically comparing these layers immediately exposes recursive next-hop failures, ECMP truncation, or LPM table exhaustion.',
      keyConcepts: [
        {
          term: 'Four-Plane Verification Pipeline (BGP -> RIB -> Kernel -> ASIC FIB)',
          detail: '1) `show bgp ...` proves control-plane reception and best-path selection (`>`). 2) `show ip route [vrf X] <prefix> detail` proves `Rib` resolved the recursive next-hop and installed it into Sysdb. 3) `bash ip netns exec ns-<VRF> ip route get <ip>` checks kernel state. 4) `show platform ...` / `show hardware capacity` confirms ASIC hardware programming.'
        },
        {
          term: 'Recursive Next-Hop Resolution & Incomplete Adjacency Traps',
          detail: 'BGP EVPN or iBGP routes resolve via an underlay next-hop (such as remote `Loopback0` or `Loopback1`). If the underlay route to that next-hop disappears—or resolves into a default `0.0.0.0/0` summary pointing to a wrong border or `Null0`!—the BGP route appears valid until recursive resolution sends packets into a blackhole or loop.'
        },
        {
          term: 'RIB-to-FIB Scale Mismatch & Partial Hardware Installation',
          detail: 'If `Rib` holds 250,000 routes while a Trident3 leaf LPM table caps at 131,072 entries (profile dependent), `show ip route` looks complete while `show hardware capacity` shows 100% LPM full and ASIC drops traffic via default route or punt.'
        },
        {
          term: 'Null0 Discard Aggregates & Unintended More-Specific Fallback',
          detail: 'Static summary routes (`ip route 10.0.0.0/8 Null0`) prevent routing loops for unallocated space, yet if a leaf loses a more-specific `/24` during an underlay glitch, traffic matches the local `Null0` aggregate silently unless tracked or scoped strictly at Border Leaves.'
        }
      ],
      architectureDetails: [
        'Preventing Recursive Resolution via `0.0.0.0/0` Default Route: On an EVPN-VXLAN leaf, NEVER allow BGP next-hops (like remote VTEP `Loopback1` IPs) to resolve recursively through a `0.0.0.0/0` default route! If a leaf loses its `/32` underlay route to remote `Loopback1` while holding a default route toward a Border Leaf, VXLAN frames for that VTEP get misdirected or dropped. Use dedicated `/32` underlay prefixes and `route-map` recursion constraints.',
        'Preconditions & Operational Risk Warning: Never clear the entire BGP table (`clear ip bgp *`) or restart `Rib` (`agent Rib terminate`) on a live switch to "fix" an unprogrammed route—clearing `Rib` flushes kernel and ASIC routes across ALL VRFs simultaneously! Always verify `show hardware capacity` and `show agent logs` first.',
        'Deterministic Rollback Procedure: Export `show ip route vrf <VRF> detail` and `show bgp ipv4 unicast <prefix>` before altering static routes, recursion policies, or `route-map` next-hop rules. Stage any corrective policy inside `configure session` with `commit timer 00:05:00` and confirm immediate FIB restoration.'
      ],
      cliConfigs: [
        {
          title: 'End-to-End BGP -> RIB -> Kernel -> Hardware FIB Verification Pipeline',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! 1. Protocol Best-Path & Next-Hop Recursion
show bgp vrf TENANT-PROD ipv4 unicast 10.120.5.0/24
show ip route vrf TENANT-PROD 10.120.5.0/24 detail

! 2. Check VXLAN or underlay next-hop resolution in default VRF
show ip route 10.255.1.14/32 detail
show ip arp vrf TENANT-PROD 10.120.5.10

! 3. Compare Linux Kernel table vs Hardware Capacity
bash sudo ip netns exec ns-TENANT-PROD ip route get 10.120.5.10
show hardware capacity
show platform trident l3 summary`
        },
        {
          title: 'Block Recursive Resolution via Default Route on EVPN Underlay Peers',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `! Ensure BGP overlay next-hops only resolve via explicit /32 underlay routes
ip prefix-list PL-VTEP-LOOPBACKS seq 10 permit 10.255.0.0/22 eq 32
!
route-map RM-VTEP-NH-VALID permit 10
   match ip address prefix-list PL-VTEP-LOOPBACKS
!
router bgp 65101
   ! Restrict EVPN/BGP next-hop resolution if policy requires strict /32 match
   nexthop-group-size 64
   maximum-paths 8 ecmp 8
   !
   ! Verify FIB route summary & drop counters:
   ! show ip route summary
   ! show hardware counter drop`
        }
      ],
      expected: 'Simulated evidence: `show bgp vrf TENANT-PROD ipv4 unicast 10.120.5.0/24` displays valid `best` path via `10.255.1.14`, while `show ip route 10.255.1.14/32 detail` resolves over `Ethernet1..4` (`fe80::...`) and `show hardware capacity` confirms `LPM: 14%` (`Free: 112,400`)—proving full control-to-data-plane synchronization.',
      troubleshooting: [
        {
          symptom: 'BGP route shows valid (`*>`) in `show bgp`, yet `show ip route` marks it inactive or packets drop at the ingress leaf',
          causes: [
            'BGP next-hop IP is unreachable in the underlay routing table, or resolves only via an ineligible route type (e.g., default route or wrong VRF).',
            'Adjacent L3 ARP/ND entry for the physical next-hop interface is incomplete (`Incomplete`), preventing hardware adjacency programming.'
          ],
          resolution: [
            'Inspect `show bgp <afi> <prefix>` to grab the exact `nexthop` attribute, then run `show ip route <nexthop> detail`.',
            'Check `show ip arp` on the resolved egress interface and `show hardware counter drop` for unresolved glean/adjacency drops.'
          ]
        },
        {
          symptom: 'Traffic to newly advertised external `/24` prefixes blackholes on Leaf-3 only, while Leaf-1 and Leaf-2 forward cleanly',
          causes: [
            'Leaf-3 uses a different hardware SKU or TCAM/LPM profile with smaller LPM route capacity (`show hardware capacity` at 100%) and dropped new FIB writes.'
          ],
          resolution: [
            'Run `show hardware capacity` and `show agent logs | grep -i fib` on Leaf-3.',
            'Summarize external WAN prefixes at the Border Leaves (Type-5 summaries) or migrate Leaf-3 to an appropriate `hardware tcam profile` / FlexRoute platform.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If `show bgp ipv4 unicast 10.50.0.0/24` shows a route marked valid (`*>`) on an Arista leaf, why might transit packets still be dropped in hardware?',
          a: 'Short answer: BGP best-path selection only proves control-plane eligibility; forwarding requires successful `Rib` recursive next-hop resolution, valid L2 adjacency (ARP/VTEP), and free ASIC hardware LPM/FIB capacity.\n\nChecklist: Check 1) `show ip route <prefix> detail` (did `Rib` install it over a real interface/VTEP instead of `Null0` or default?); 2) `show ip arp` / `show vxlan vtep` (is the egress L2 adjacency complete?); 3) `show hardware capacity` (did the ASIC LPM/Host table hit 100% and reject programming?).',
          difficulty: 'Principal'
        },
        {
          q: 'How can a `0.0.0.0/0` default route in the underlay table cause an insidious EVPN-VXLAN blackhole when a single leaf VTEP loopback drops?',
          a: 'Short answer: If BGP next-hop recursion falls back onto `0.0.0.0/0` when a `/32` VTEP route withdraws, traffic for that VTEP tunnels toward the Border/Core default gateway instead of failing fast or rerouting.\n\nFix: Keep `0.0.0.0/0` strictly inside tenant VRFs (never in the underlay GRT) or enforce explicit `/32` prefix-list filtering on underlay VTEP routes so missing VTEPs fail resolution immediately.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Trace Control-to-ASIC FIB Resolution & Detect a Recursive Next-Hop Trap',
        objectives: [
          'Correlate `show bgp`, `show ip route detail`, `ip netns`, and `show hardware capacity`.',
          'Observe how removing a `/32` next-hop route impacts BGP `best` path vs RIB installation.'
        ],
        steps: [
          'Pick an active EVPN/BGP route on a lab leaf and document its route entry across all four verification commands.',
          'Inject an inbound `route-map` filtering out the peer\'s `/32` Loopback1 next-hop in the underlay while keeping BGP overlay peering up over Loopback0.',
          'Observe `show bgp evpn` showing `(inaccessible)` next-hop and verify `show ip route` removes the tenant path cleanly.'
        ]
      },
      references: [
        { label: 'Arista EOS IPv4 Routing & FIB Guide', url: 'https://www.arista.com/en/um-eos/eos-ipv4' },
        { label: 'Arista EOS TCAM & Hardware Capacity Guide', url: 'https://www.arista.com/en/um-eos/eos-tcam' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 12. arista-vtep-l2vni-l3vni-rdrt
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_EVPN_OVERLAY,
    {
      id: 'arista-vtep-l2vni-l3vni-rdrt',
      title: 'EVPN-VXLAN Design: VTEP Loopback1, L2VNI vs L3VNI & RD/RT Allocation Schemes',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['VTEP', 'L2VNI', 'L3VNI', 'Route-Distinguisher', 'Route-Target', 'EVPN'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect clean separation between BGP Loopback0 and VTEP Loopback1, deterministic L2VNI/L3VNI numbering, unique per-VTEP Route Distinguishers, and conflict-free Route Targets.',
      overview: 'Clean EVPN-VXLAN numbering prevents the worst multi-tenant operational disasters—accidental cross-VRF leakage, BGP Route Reflector/Spine route hiding due to duplicate RDs, and MLAG split-VTEP failures. Arista\'s design standardizes distinct **`Loopback0` (Control Plane)** and **`Loopback1` (Shared/Anycast VTEP Data Plane)** interfaces alongside deterministic **L2VNI (`10000+VLAN`)**, **L3VNI (`50000+VRF`)**, per-leaf unique **RD**, and consistent **RT** policies.',
      keyConcepts: [
        {
          term: 'Why `Loopback0` (Control) Must Be Separate from `Loopback1` (VTEP)',
          detail: 'In an MLAG pair, `Leaf-1` (`Loopback0 10.255.0.11/32`) and `Leaf-2` (`Loopback0 10.255.0.12/32`) need unique IPs for BGP peering and unique RDs, whereas both leaves share ONE **Anycast VTEP IP** on `Loopback1` (`10.255.1.11/32`) so remote leaves treat the MLAG pair as a single VXLAN destination. On non-MLAG ESI-LAG leaves, `Loopback1` stays unique per leaf.'
        },
        {
          term: 'Deterministic L2VNI & L3VNI Numbering',
          detail: 'Map L2VNIs predictably from VLAN IDs—such as `10000 + VLAN` (`VLAN 100` -> `VNI 10100`, or `100000 + VLAN` if spanning extended ranges)—and allocate L3VNIs from a completely disjoint non-overlapping block like `50001..50999` (`VRF-PROD` -> `50001`, `VRF-DEV` -> `50002`). Never reuse an L2VNI number as an L3VNI!'
        },
        {
          term: 'Route Distinguisher (RD) Uniqueness Rule (`<Loopback0>:<VNI>`)',
          detail: 'An RD does NOT control route import/export—it purely makes identical MAC/IP prefixes unique in MP-BGP! Always encode **per-switch unique `Loopback0_IP:<VNI>`** (e.g., `10.255.0.11:10100` on Leaf-1 and `10.255.0.12:10100` on Leaf-2). Using identical RDs across two MLAG leaves behind a Spine/RR causes BGP best-path selection to suppress one leaf\'s route!'
        },
        {
          term: 'Route Target (RT) Matching & L2VNI + L3VNI Dual-Export',
          detail: 'RTs control which MAC-VRFs and IP-VRFs import a route. For L2VNI (`vlan 100`), use `route-target both 10100:10100` (or `<ASN>:<L2VNI>` in multi-pod); for L3VNI (`vrf PROD`), use `route-target import/export evpn 50001:50001`. When a host ARPs in VLAN 100 inside VRF PROD, EOS exports its Type-2 MAC/IP route tagged with **BOTH** `RT:10100:10100` AND `RT:50001:50001` so remote leaves lacking VLAN 100 still install its `/32` host route into `VRF PROD`!'
        }
      ],
      architectureDetails: [
        'EOS `router bgp` `vlan-aware-bundle` vs Per-VLAN `vlan <id>` Model: Arista EOS supports both individual `vlan <id>` stanzas (1:1 VLAN-to-MAC-VRF, simplest for per-VLAN RT isolation) and `vlan-aware-bundle <name>` (grouping multiple VLANs of one tenant under a single MAC-VRF RD/RT, dramatically reducing BGP EVPN RD/IMET overhead in large multi-VLAN fabrics).',
        'Preconditions & Operational Risk Warning: Never reuse an already-deployed VNI, RD, or RT across tenants—reusing an RT immediately leaks tenant routes across VRFs! Ensure Spines running eBGP EVPN keep `next-hop-unchanged` AND do NOT filter out unknown RTs (`no bgp default route-target filter` if spines act as EVPN Route Servers without local VRFs!).',
        'Deterministic Rollback Procedure: Export `show bgp evpn summary`, `show vxlan vtep`, and `show running-config section router bgp`. If modifying an RD or RT inside `configure session` breaks remote MAC/IP import, revert via `commit timer` expiration or `configure session abort` immediately.'
      ],
      cliConfigs: [
        {
          title: 'Canonical Arista Leaf VTEP, L2VNI/L3VNI, Unique RD & Dual-RT Config',
          platform: 'Arista EOS 4.32 / 4.33 (MLAG Leaf-1)',
          code: `interface Loopback0
   description BGP-RID-AND-UNIQUE-RD-BASE
   ip address 10.255.0.11/32
!
interface Loopback1
   description SHARED-MLAG-ANYCAST-VTEP
   ip address 10.255.1.11/32
!
interface Vxlan1
   vxlan source-interface Loopback1
   vxlan udp-port 4789
   vxlan vlan 100 vni 10100
   vxlan vlan 200 vni 10200
   vxlan vrf TENANT-PROD vni 50001
!
router bgp 65101
   vlan 100
      rd 10.255.0.11:10100
      route-target both 10100:10100
      redistribute learned
   !
   vlan 200
      rd 10.255.0.11:10200
      route-target both 10200:10200
      redistribute learned
   !
   vrf TENANT-PROD
      rd 10.255.0.11:50001
      route-target import evpn 50001:50001
      route-target export evpn 50001:50001
      redistribute connected`
        },
        {
          title: 'Spine Route-Target Retention & VNI/RD/RT Audit Commands',
          platform: 'Arista EOS 4.32 / 4.33 (Spine + Leaf Audit)',
          code: `! Required on Spines acting as eBGP EVPN Route Servers without local VRFs:
! router bgp 65100
!    address-family evpn
!       no bgp default route-target filter
!       neighbor LEAF-EVPN next-hop-unchanged

! Read-only verification on Leaf:
show vxlan vtep
show vxlan interface
show bgp evpn route-type mac-ip detail | include RD|ExtComm|Route Target`
        }
      ],
      expected: 'Simulated evidence: `show bgp evpn route-type mac-ip detail` shows `RD: 10.255.0.11:10100`, `ExtComm: RT:10100:10100, RT:50001:50001, Encapsulation:vxlan, Router MAC:00:1c:73:00:00:99`, confirming both L2 and L3 EVPN consumers import the host entry cleanly.',
      troubleshooting: [
        {
          symptom: 'Spines receive EVPN Type-2/Type-3 routes from Leaf-1, yet `show bgp evpn summary` shows `0` routes advertised to Leaf-2',
          causes: [
            'Spines have no local `vlan 100` or `vrf TENANT-PROD` RTs configured AND `bgp default route-target filter` (RTC default on some setups) caused Spines to discard EVPN routes for unconfigured RTs!'
          ],
          resolution: [
            'Configure `no bgp default route-target filter` under `address-family evpn` on all Spine Route Servers/Reflectors (or configure Route-Target Constraint properly) and run `clear bgp evpn * soft`.'
          ]
        },
        {
          symptom: 'Leaf-1 and Leaf-2 in MLAG both advertise a host MAC, yet remote Leaf-3 only learns one path or flaps between them',
          causes: [
            'Both MLAG peers accidentally configured identical `rd` (using shared `Loopback1` IP in RD instead of unique `Loopback0` IP), causing the Spine to hide one advertisement.'
          ],
          resolution: [
            'Verify every switch derives its RD from its unique `Loopback0` IP (`10.255.0.11:<VNI>` vs `10.255.0.12:<VNI>`) while sharing ONLY `Loopback1` for the VTEP data-plane IP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must an MLAG leaf pair use UNIQUE `Loopback0` IPs for BGP RDs while sharing an IDENTICAL `Loopback1` IP as the VXLAN VTEP?',
          a: 'Short answer: Shared `Loopback1` makes both MLAG leaves appear as one logical VTEP to the data plane, while unique `Loopback0` RDs ensure Spines/Route Reflectors preserve both peers\' EVPN paths in the control plane.\n\nDetail: If `Leaf-1` and `Leaf-2` used the same RD (`Loopback1:VNI`), an EVPN Spine or RR sees two updates with the same NLRI + RD and forwards only its single best path—hiding the second peer during asymmetric failures. Using `Loopback0:VNI` guarantees distinct NLRIs across peers while `Loopback1` gives remote VTEPs one ECMP-reachable Anycast VTEP IP.',
          difficulty: 'Principal'
        },
        {
          q: 'In Symmetric IRB, how does a remote leaf that does NOT even have VLAN 100 configured still learn the `/32` host route for a VM sitting in VLAN 100 on Leaf-1?',
          a: 'Short answer: Leaf-1 exports the EVPN Type-2 MAC/IP route with BOTH the L2VNI Route Target (`10100:10100`) and the tenant L3VNI Route Target (`50001:50001`), plus the Router MAC extended community.\n\nMechanism: Remote Leaf-3 has `vrf TENANT-PROD` (`RT 50001:50001`) even without VLAN 100. Because the Type-2 route carries `RT:50001:50001`, Leaf-3 imports the `/32` IP into `TENANT-PROD` pointing to Leaf-1\'s VTEP and Router MAC—enabling immediate Symmetric IRB L3 routing.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Design & Verify VTEP, RD/RT & Spine Route-Target Filter Behavior',
        objectives: [
          'Validate separate `Loopback0` RD vs shared `Loopback1` Anycast VTEP addressing.',
          'Observe Spine EVPN route retention with `no bgp default route-target filter`.'
        ],
        steps: [
          'Design an addressing/VNI table for 2 Tenants (`PROD` = L3VNI `50001`, VLAN `100/101`; `DEV` = L3VNI `50002`, VLAN `200/201`) across 4 leaves.',
          'Deploy VLAN 100 on Leaf-1 only and VLAN 101 on Leaf-3 only (both in `VRF-PROD`).',
          'Run `show bgp evpn route-type mac-ip detail` on Leaf-3 and confirm the Type-2 route from Leaf-1 carries `RT:50001:50001` and populates `show ip route vrf VRF-PROD` on Leaf-3.'
        ]
      },
      references: [
        { label: 'Arista EOS EVPN Overview & Route Types', url: 'https://www.arista.com/en/um-eos/eos-evpn-overview' },
        { label: 'Arista EOS VXLAN Commands Reference', url: 'https://www.arista.com/en/um-eos/eos-vxlan-commands' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 13. arista-evpn-types-arp-suppression
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_EVPN_OVERLAY,
    {
      id: 'arista-evpn-types-arp-suppression',
      title: 'EVPN Route Types 2, 3, 5 & ARP Suppression Mechanics & Edge Cases',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['EVPN-Type-2', 'EVPN-Type-3', 'EVPN-Type-5', 'ARP-Suppression', 'IMET', 'MAC-Mobility'],
      reviewDate: '2026-12-17',
      designBrief: 'Master EVPN Type-2 MAC/IP, Type-3 IMET ingress replication, and Type-5 IP Prefix advertisements on Arista EOS, including ARP suppression caches, silent-host edge cases, and MAC mobility sequence numbers.',
      overview: 'BGP EVPN replaces traditional data-plane flood-and-learn Ethernet with deterministic control-plane signaling across **Type-2 (MAC/IP)**, **Type-3 (IMET)**, and **Type-5 (IP Prefix)** routes. Understanding exactly how EOS builds its head-end replication flood list, resolves local ARP requests via **ARP suppression** without flooding the spine, and detects VM vMotion via **MAC mobility extended communities** is crucial for eliminating fabric broadcast storms and silent-host blackholes.',
      keyConcepts: [
        {
          term: 'Type-2 (MAC & MAC/IP) + MAC Mobility Sequence Numbers',
          detail: 'When Leaf-1 learns a MAC in VLAN 100 (or MAC+IP via ARP/GARP), it originates an EVPN Type-2 route. If that VM vMotions to Leaf-2, Leaf-2 detects the local MAC move and advertises Type-2 with an incremented `MAC Mobility` sequence number (`seq 1` > `seq 0`), forcing Leaf-1 to withdraw its stale entry cleanly.'
        },
        {
          term: 'Type-3 (IMET — Inclusive Multicast Ethernet Tag)',
          detail: 'Every leaf hosting L2VNI `10100` advertises a Type-3 IMET route per VNI carrying its VTEP IP (`Loopback1`) and PMSI Ingress Replication label. EOS builds the per-VNI `show vxlan vtep` flood list directly from Type-3 routes—never flooding VLAN 100 BUM packets to leaves that do not participate in VLAN 100!'
        },
        {
          term: 'Type-5 (IP Prefix) for Subnets & External Routes',
          detail: 'Type-5 advertises entire IPv4/IPv6 CIDR prefixes (`10.100.0.0/24` or external `0.0.0.0/0`) inside the tenant L3VNI (`redistribute connected` / `static` / `bgp`). This enables Border Leaves or hosts on leaves lacking a local VLAN to route seamlessly without learning every individual `/32` host.'
        },
        {
          term: 'ARP Suppression (`arp suppression` / Proxy ARP) & Silent Host Pitfalls',
          detail: 'With ARP suppression (`interface Vlan100 -> ip virtual-router` / `vxlan` ARP reply cache populated from Type-2 MAC/IP), Leaf-1 intercepts local host ARP broadcasts (`Who has 10.100.0.25?`) and answers locally from its Type-2 BGP table! Edge case: A **silent host** (receive-only server that never ARPs or sends GARP) has a Type-2 MAC-only route without an IP binding—so ARP suppression fails unless a fallback BUM ARP flood or proactive ARP probe occurs.'
        }
      ],
      architectureDetails: [
        'EOS ARP Aging vs MAC Aging Synchronization: Always keep switch MAC aging (`mac address-table aging-time`, default 300s) and SVI ARP timeout (`arp aging timeout`, default 14400s / 4 hours!) aligned or tuned thoughtfully (e.g., ARP timeout <= 1200–1800s or proactive ARP refresh) so stale MAC/IP entries do not cause ARP suppression to serve outdated MAC bindings or trigger unicast flooding.',
        'Preconditions & Operational Risk Warning: Avoid disabling Type-3 flooding blindly while debugging silent-host failures, and beware of duplicate-MAC loops (`MAC move` thrashing): if two bare-metal hosts accidentally share a spoofed MAC or an un-configured port loop bounces between Leaf-1 and Leaf-2, EOS\'s **MAC Mobility duplicate detection** freezes/blackholes the flapping MAC after rapid moves (`5 moves in 180s` default) until cleared!',
        'Deterministic Rollback Procedure: Record `show bgp evpn route-type imet`, `show bgp evpn route-type mac-ip`, and `show vxlan address-table`. If enabling ARP suppression breaks legacy clustered applications using floating CARP/Keepalived VIPs that skip GARP, revert `no arp suppression` (or configure active ARP probing) inside `configure session` with `commit timer`.'
      ],
      cliConfigs: [
        {
          title: 'EVPN Type-2/3/5 + ARP Suppression & MAC Mobility Configuration',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `interface Vlan100
   vrf TENANT-PROD
   ip address virtual 10.100.0.1/24
   ! Tune ARP timeout closer to MAC aging to prevent stale Type-2 cache
   arp aging timeout 900
!
interface Vxlan1
   vxlan source-interface Loopback1
   vxlan vlan 100 vni 10100
   vxlan vrf TENANT-PROD vni 50001
   ! Suppress flooded ARP when remote MAC/IP exists in EVPN Type-2 table:
   vxlan vlan 100 flood vtep learned data-plane
!
router bgp 65101
   vlan 100
      rd 10.255.0.11:10100
      route-target both 10100:10100
      redistribute learned
   !
   vrf TENANT-PROD
      rd 10.255.0.11:50001
      route-target import evpn 50001:50001
      route-target export evpn 50001:50001
      redistribute connected
      redistribute static`
        },
        {
          title: 'Inspect EVPN Route Types 2, 3, 5 & MAC Duplicate Protection',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Verify Type-3 IMET flood list, Type-2 MAC/IP, and Type-5 IP Prefixes
show bgp evpn route-type imet
show bgp evpn route-type mac-ip
show bgp evpn route-type ip-prefix

! Verify EVPN MAC mobility & duplicate MAC suppression status
show bgp evpn host-flap
show vxlan flood vtep
show vxlan address-table`
        }
      ],
      expected: 'Simulated evidence: `show bgp evpn route-type imet` lists remote VTEP `10.255.1.12` for VNI `10100`, `show bgp evpn route-type mac-ip` holds `0050.56ab.1122 / 10.100.0.25` with `seq 1`, and `show bgp evpn host-flap` confirms `0` suppressed duplicate MACs.',
      troubleshooting: [
        {
          symptom: 'VM-A on Leaf-1 cannot resolve ARP for passive backup VM-B on Leaf-2 until VM-B sends outbound traffic first',
          causes: [
            'VM-B is a silent host: Leaf-2 learned its MAC (Type-2 MAC-only) via L2 link/GARP miss, or has no ARP entry yet—and aggressive ARP suppression dropped the initial ARP broadcast without flooding.'
          ],
          resolution: [
            'Check `show bgp evpn route-type mac-ip` on Leaf-2 to verify if IP `10.100.0.25` is missing.',
            'Configure proactive host probing (`ip arp` / `arp monitor-mac-ip` / `vxlan` ARP miss flood fallback) or trigger a periodic GARP/ping from the silent host.'
          ]
        },
        {
          symptom: 'Virtual IP (Keepalived/HA cluster) stops working randomly across leaves and `show bgp evpn host-flap` shows the MAC quarantined',
          causes: [
            'Two cluster nodes emitted overlapping ARP/frames for the same MAC across two leaves (or an L2 loop bounced packets), triggering EOS EVPN duplicate MAC detection (`5` moves within `180s`).'
          ],
          resolution: [
            'Inspect `show bgp evpn host-flap` and syslog `%EVPN-4-HOST_FLAP` to identify the two competing leaves/ports.',
            'Fix the active/active cluster duplicate MAC or downstream L2 loop first, then clear/wait out the host-flap hold-down timer (`clear bgp evpn host-flap` if needed).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does EVPN Type-3 (IMET) prevent a leaf without VLAN 200 from receiving flooded broadcast traffic destined for VLAN 200?',
          a: 'Short answer: Each leaf originates Type-3 IMET routes ONLY for L2VNIs locally instantiated on that leaf, so remote flood lists include only interested VTEPs.\n\nMechanism: When Leaf-1 has VLAN 200 (`VNI 10200`) and Leaf-4 does not, Leaf-4 never advertises a Type-3 IMET route with `RT:10200:10200`. Therefore Leaf-1\'s `show vxlan flood vtep` list for VNI `10200` excludes Leaf-4 completely—eliminating unnecessary BUM replication across the spine.',
          difficulty: 'Senior'
        },
        {
          q: 'What causes EVPN duplicate MAC suppression (`host-flap`) to freeze a workload MAC, and why does silent-host ARP suppression sometimes fail?',
          a: 'Short answer: Rapid MAC moves between two VTEPs (e.g., 5 moves in 180s from a loop or broken HA pair) trigger EVPN duplicate-MAC freeze, whereas silent hosts lack an IP-to-MAC binding in Type-2 until they transmit L3/ARP packets.\n\nRemediation: Resolve the underlying loop or duplicate VM MAC before clearing `host-flap`, and for silent hosts ensure ARP-miss fallback flooding or proactive gateway ARP probing is active so Leaf-1 can flood the initial ARP Who-Has across Type-3 IMET.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Observe EVPN Type-2/3/5 Signaling, vMotion Mobility & Host-Flap Detection',
        objectives: [
          'Verify Type-3 IMET flood lists restrict VNI replication solely to participating leaves.',
          'Observe Type-2 MAC mobility sequence increments during simulated VM live migration.'
        ],
        steps: [
          'Configure `VLAN 100` (`VNI 10100`) on Leaf-1 and Leaf-2 only, and `VLAN 200` (`VNI 10200`) on Leaf-1 and Leaf-3 only; run `show vxlan flood vtep` on Leaf-1 to verify separate flood sets.',
          'Move test host MAC `0050.56aa.0010` from Leaf-1 to Leaf-2 and inspect `show bgp evpn route-type mac-ip` to see `Seq: 1` supersede `Seq: 0`.',
          'Check `show bgp evpn host-flap` and `show bgp evpn route-type ip-prefix` to confirm Type-5 subnet visibility.'
        ]
      },
      references: [
        { label: 'Arista EOS EVPN Overview & Route Types', url: 'https://www.arista.com/en/um-eos/eos-evpn-overview' },
        { label: 'Arista EOS EVPN & VCS Commands Guide', url: 'https://www.arista.com/en/um-eos/eos-evpn-and-vcs-commands' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 14. arista-anycast-mlag-vs-evpn-mh
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_EVPN_OVERLAY,
    {
      id: 'arista-anycast-mlag-vs-evpn-mh',
      title: 'Multihoming Architecture: MLAG Anycast VTEP vs EVPN ESI-LAG (Type-1 / Type-4)',
      level: 'Architect',
      studyTime: '2.5 hours',
      tags: ['Anycast-Gateway', 'MLAG-VTEP', 'ESI-LAG', 'EVPN-Type-1', 'EVPN-Type-4', 'Multihoming'],
      reviewDate: '2026-12-17',
      designBrief: 'Compare MLAG shared-VTEP multihoming against standards-based EVPN All-Active ESI-LAG (Type-1 EAD & Type-4 ES DF election), including Distributed Anycast Gateway and failure behaviors.',
      overview: 'Arista EOS supports two first-class data center dual-homing architectures inside EVPN-VXLAN fabrics: **MLAG with Shared Anycast VTEP (`Loopback1`)** and standards-based **EVPN All-Active Multihoming (ESI-LAG, RFC 7432)**. While MLAG dominates enterprise deployments for operational simplicity and zero-BGP-churn L2 local switching, **EVPN ESI-LAG** eliminates the physical Peer-Link entirely and scales active-active server LAGs across 3 or 4 leaves using **Type-1** and **Type-4** EVPN routes.',
      keyConcepts: [
        {
          term: 'Distributed Anycast Gateway (`ip address virtual` vs `ip virtual-router address`)',
          detail: 'Both architectures share one global virtual MAC (`ip virtual-router mac-address 00:1c:73:00:00:99`). In EVPN Symmetric IRB across many leaves, every leaf configures identical `ip address virtual 10.100.0.1/24` (saving unique SVI IPs per leaf and allowing instant VM mobility!). Note: If DHCP relay or external SVI routing requires a unique per-leaf SVI IP, combine `ip address <unique>` + `ip virtual-router address <vip>`.'
        },
        {
          term: 'MLAG Shared VTEP (`Loopback1`) Mechanics',
          detail: 'Both leaves of an MLAG pair configure the identical `Loopback1` VTEP IP (`10.255.1.11/32`). Remote leaves see one logical VTEP reachable via ECMP across Spine-to-Leaf-1 and Spine-to-Leaf-2. If Leaf-1 loses a server link (`Po10`), traffic arriving from remote VTEPs onto Leaf-1 crosses the MLAG Peer-Link (`Port-Channel1000`) to reach the server via Leaf-2.'
        },
        {
          term: 'EVPN ESI-LAG: Type-1 (EAD/ES & EAD/EVI) & Type-4 (ES / DF Election)',
          detail: 'Each leaf keeps a UNIQUE `Loopback1` VTEP and zero Peer-Link! Server-facing port-channels configure an identical 10-byte Ethernet Segment Identifier (`evpn ethernet-segment -> identifier 0000:1111:...` + `lacp system-id`). Leaves advertise **Type-1 EAD** routes for **aliasing** (enabling remote VTEPs to ECMP across all leaves holding the ESI) and **mass-withdraw** (instant convergence on link down), plus **Type-4 ES** routes to elect one **Designated Forwarder (DF)** per VLAN so BUM frames aren\'t duplicated to the server!'
        },
        {
          term: 'Fast Convergence & Blast Radius Trade-Offs',
          detail: 'With ESI-LAG, if Leaf-1 loses all Spine uplinks, it withdraws its Type-1 EAD/ES routes (or relies on remote VTEP aliasing updates across the control plane), whereas MLAG requires zero remote BGP withdrawal for a single server-link drop because the Peer-Link bridges across immediately.'
        }
      ],
      architectureDetails: [
        'BUM Split-Horizon in ESI-LAG vs MLAG: In ESI-LAG without a Peer-Link, if Server-A sends a broadcast frame up to Leaf-1, Leaf-1 encapsulates it with an **ESI Label** (or VTEP check) over VXLAN to Leaf-2; Leaf-2 sees the source ESI matches its local `Po10` ESI and drops the frame via **split-horizon filtering**—while only the elected **DF** forwards remote BUM down to Server-A.',
        'Preconditions & Operational Risk Warning: Never mix MLAG and ESI-LAG on the same leaf pair for the same server port-channel, and never configure duplicate 10-byte ESI identifiers across unrelated server racks (auto-derived LACP-based ESI or strict IPAM/AVD-generated ESIs prevent collisions!). Always verify `show evpn ethernet-segment` DF state before cutting over ESI-LAG hosts.',
        'Deterministic Rollback Procedure: Keep `show bgp evpn route-type ethernet-segment`, `show bgp evpn route-type auto-discovery`, and `show mlag detail` snapshots before editing `evpn ethernet-segment` IDs or `lacp system-id`. Revert inside `configure session` with `commit timer` if any LAG member fails LACP bundling (`show port-channel detailed`).'
      ],
      comparisonTable: {
        title: 'Arista EVPN-VXLAN Multihoming: MLAG Shared VTEP vs EVPN ESI-LAG',
        headers: ['Design Attribute', 'MLAG + Shared VTEP (`Loopback1`)', 'EVPN All-Active ESI-LAG'],
        rows: [
          ['Physical Peer-Link', 'Required (`Port-Channel1000` + `Vlan4094`)', 'None required (saves 2x 100G/400G ports per pair)'],
          ['Max Leaves per LAG', '2 leaves (strict pair)', '2, 3, or 4+ leaves (N-way multihoming)'],
          ['VTEP Addressing', 'Shared identical `Loopback1` across pair', 'Unique `Loopback1` per leaf'],
          ['EVPN Route Types Used', 'Type-2, Type-3, Type-5 only', 'Type-1 (EAD), Type-2, Type-3, Type-4 (ES), Type-5'],
          ['Single Server-Link Down', 'Handled locally via Peer-Link (zero EVPN churn)', 'Requires Type-1/Type-2 BGP withdrawal or local L3/VXLAN'],
          ['BUM Loop Prevention', 'MLAG Peer-Link split-horizon', 'Type-4 DF Election + ESI Split-Horizon'],
          ['Best Enterprise Fit', 'Standard 2-leaf rack pairs, simple ops, orphan support', 'Zero-Peer-Link Clos, 3/4-way host redundancy, pure EVPN']
        ]
      },
      cliConfigs: [
        {
          title: 'EVPN All-Active ESI-LAG Leaf Configuration (Zero Peer-Link)',
          platform: 'Arista EOS 4.32 / 4.33 (Leaf-1 & Leaf-2 Unique VTEPs)',
          code: `interface Loopback1
   description UNIQUE-LEAF-VTEP
   ip address 10.255.1.11/32
!
interface Port-Channel10
   description DUAL-HOMED-ESILAG-SERVER
   switchport mode trunk
   switchport trunk allowed vlan 100,200
   !
   evpn ethernet-segment
      identifier 0011:2233:4455:6677:0010
      route-target import 00:11:22:33:44:55
   lacp system-id 0011.2233.4455
!
interface Ethernet10
   channel-group 10 mode active`
        },
        {
          title: 'Verify ESI-LAG Type-1 Aliasing, Type-4 DF Election & Split-Horizon',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Inspect Ethernet Segment state & Designated Forwarder per VLAN
show evpn ethernet-segment
show bgp evpn route-type auto-discovery
show bgp evpn route-type ethernet-segment
show port-channel 10 detailed`
        }
      ],
      expected: 'Simulated evidence: `show evpn ethernet-segment` shows `ESI: 0011:2233:4455:6677:0010`, `Interface: Port-Channel10 (Up)`, `Designated Forwarder` = `Leaf-1` for VLAN 100 and `Leaf-2` for VLAN 200 (per-VLAN HRW/modulus DF load-sharing), and remote Leaf-3 installs 2 ECMP VTEP paths (`10.255.1.11` and `10.255.1.12`) via Type-1 EAD aliasing.',
      troubleshooting: [
        {
          symptom: 'Server attached via ESI-LAG receives duplicate copies of every broadcast/ARP packet across both links',
          causes: [
            'Mismatched 10-byte `identifier` on Leaf-1 and Leaf-2 `Port-Channel10` prevented Type-4 ES peers from electing a single Designated Forwarder (both leaves think they are the sole DF!).'
          ],
          resolution: [
            'Run `show evpn ethernet-segment` and `show bgp evpn route-type ethernet-segment` on both leaves to confirm identical ESI and `lacp system-id`.',
            'Fix the mismatched ESI so both leaves converge on one DF per VLAN.'
          ]
        },
        {
          symptom: 'Server LACP port-channel only activates 1 link (`Standby`/`Suspended`) in ESI-LAG mode',
          causes: [
            'Leaf-1 and Leaf-2 configured different `lacp system-id` MACs under `Port-Channel10`, causing the server LACP partner check to reject the second switch.'
          ],
          resolution: [
            'Standardize identical `lacp system-id` (and matching LACP key/port priority) on every leaf sharing that Ethernet Segment, then check `show port-channel 10 detailed`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does EVPN ESI-LAG require Type-1 (EAD) and Type-4 (ES) routes that are completely unnecessary in an MLAG VXLAN fabric?',
          a: 'Short answer: Without MLAG\'s shared VTEP and Peer-Link, remote leaves need Type-1 EAD routes to load-balance across two distinct VTEP IPs (aliasing) and withdraw MACs instantly on link failure (mass-withdraw), while local leaves need Type-4 ES routes to elect one Designated Forwarder for BUM traffic.\n\nDetail: In MLAG, both leaves pretend to be one VTEP (`Loopback1`) and coordinate locally over `Port-Channel1000`. In ESI-LAG, Leaf-1 and Leaf-2 have unique VTEPs; Type-1 enables remote aliasing/ECMP + fast failover, and Type-4 prevents duplicate broadcast delivery and broadcast loops back to the server.',
          difficulty: 'Architect'
        },
        {
          q: 'When would you recommend staying with MLAG + Shared VTEP instead of moving to EVPN ESI-LAG on Arista EOS?',
          a: 'Short answer: When rack topologies use standard 2-leaf pairs, rely heavily on single-homed orphan hosts, or require simpler day-2 operational troubleshooting without cross-rack Type-1/Type-4 BGP churn.\n\nTrade-off: MLAG consumes 2 uplink-speed ports per pair for the Peer-Link, whereas ESI-LAG reclaims those ports and allows 3- or 4-way server redundancy—making ESI-LAG ideal for hyperscale/standardized dual-homed racks while MLAG fits enterprise mixed-workload racks.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Convert an MLAG Pair Conceptually & Test ESI-LAG Type-1 / Type-4 Convergence',
        objectives: [
          'Configure matching 10-byte ESI and `lacp system-id` across two independent VTEPs.',
          'Observe Type-4 DF election and Type-1 aliasing on a remote third leaf.'
        ],
        steps: [
          'Configure unique `Loopback1` IPs on Leaf-1 (`10.255.1.11/32`) and Leaf-2 (`10.255.1.12/32`) with no Peer-Link.',
          'Configure `Port-Channel10` with identical `evpn ethernet-segment identifier` and `lacp system-id` on both leaves.',
          'Inspect `show evpn ethernet-segment` to verify DF ownership per VLAN, and inspect `show bgp evpn route-type auto-discovery` on Leaf-3 to verify ECMP aliasing across both VTEPs.'
        ]
      },
      references: [
        { label: 'Arista EOS EVPN Multihoming (ESI-LAG) Guide', url: 'https://www.arista.com/en/um-eos/eos-evpn-overview' },
        { label: 'Arista EOS Virtual ARP & Anycast Gateway', url: 'https://www.arista.com/en/um-eos/eos-virtual-arp' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 15. arista-border-leaf-vrf-leaking
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_EVPN_OVERLAY,
    {
      id: 'arista-border-leaf-vrf-leaking',
      title: 'Border Leaf Design: External VRF-Lite Peering, VRF Route Leaking & Loop Prevention',
      level: 'Architect',
      studyTime: '2.5 hours',
      tags: ['Border-Leaf', 'VRF-Leaking', 'VRF-Lite', 'Firewall-Peering', 'SoO', 'Loop-Avoidance'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect redundant EVPN Border Leaves connecting tenant VRFs to external Firewalls/WAN Cores via VRF-Lite eBGP, compare EVPN Route-Target leaking vs EOS general route leaking, and prevent dual-border routing loops.',
      overview: 'Every EVPN-VXLAN data center eventually exits the overlay at **Border Leaves** (`BORDER-01` / `BORDER-02`) into enterprise WAN cores or stateful security firewalls. Designing Border Leaves poorly causes three classic production disasters: **routing loops between redundant Border Leaves**, **stateful firewall asymmetry**, or **accidental VRF route leaking bypassing firewall inspection**.',
      keyConcepts: [
        {
          term: 'Border Leaf EVPN-to-VRF-Lite Translation',
          detail: 'Border Leaves participate in the fabric underlay + EVPN overlay just like compute leaves (`VRF-PROD` -> `L3VNI 50001`), while also running dedicated L3 subinterfaces/SVIs per tenant VRF (`Ethernet48.101` in `VRF-PROD`) peering eBGP with external firewalls or WAN cores. Thus, VXLAN ends cleanly at the Border Leaf and external links remain pure IP.'
        },
        {
          term: 'Two Ways to Leak Shared Services (`route-target` EVPN vs `router general` Local Leak)',
          detail: '1) **EVPN RT Leaking**: Import/export a `SHARED-SVC` RT across tenant VRFs under `router bgp -> vrf <X>` (scales across the whole fabric via EVPN Type-5, using `route-map` RT import filters!). 2) **Local EOS `router general` VRF Leak**: `router general -> vrf <DEST> -> leak routes source-vrf <SRC> subscribe-policy <RM>` leaks routes inside a single switch (useful on Border/Services leaves, provided overlapping IPs do not exist).'
        },
        {
          term: 'Dual-Border Leaf Loop Prevention (`AS-Path`, `SoO`, and `no bgp` Redistribution Traps)',
          detail: 'When `BORDER-01` and `BORDER-02` both connect to the same external Core or active/passive Firewall HA pair (`AS 65000`), routes learned from `BORDER-01` over EVPN (`AS 65199`) can reflect through `AS 65000` back into `BORDER-02` if `AS 65199` is shared without care—or worse, if static/OSPF redistribution runs on both Border Leaves! Use BGP `SoO` (Site-of-Origin) or unique ASNs / strict outbound prefix-lists + community loop tags (`deny 65199:999`).'
        },
        {
          term: 'Stateful Firewall Symmetry (Active/Passive vs Active/Active ECMP Traps)',
          detail: 'If a pair of external firewalls runs Active/Passive HA, ensure `BORDER-01` and `BORDER-02` forward to the Active VIP (or prefer the primary Border Leaf deterministically via Local Preference / MED) unless both Border Leaves attach symmetrically to a cluster that synchronizes session state.'
        }
      ],
      architectureDetails: [
        'Preventing Border-to-Border Transit Through External Firewalls: Always tag EVPN-originated tenant prefixes advertised outbound from Border Leaves (`set community 65199:100`) and match+deny that community on INBOUND eBGP policies from external WAN routers—OR strictly permit ONLY internal fabric summary CIDRs outbound and non-fabric WAN CIDRs inbound (`ip prefix-list` symmetry).',
        'Preconditions & Operational Risk Warning: Never bypass stateful firewalls by accidentally importing `VRF-PROD` RTs directly into `VRF-DMZ` on compute leaves when security policy mandates north-south firewall hairpinning (`VRF-PROD` -> Firewall -> `VRF-DMZ`)! Audit `show bgp evpn` RT imports rigorously before enabling shared-service leaking.',
        'Deterministic Rollback Procedure: Capture `show ip route vrf <VRF>`, `show bgp vrf <VRF> ipv4 unicast summary`, and external firewall BGP peer tables. Stage all Border Leaf `route-map` and `route-target` edits inside `configure session` with `commit timer 00:05:00` so an accidental blackhole or loop auto-reverts within 5 minutes.'
      ],
      cliConfigs: [
        {
          title: 'Border Leaf VRF-Lite eBGP Peering with Loop-Prevention Prefix & Community Filters',
          platform: 'Arista EOS 4.32 / 4.33 (BORDER-01)',
          code: `ip prefix-list PL-FABRIC-PROD-SUM seq 10 permit 10.100.0.0/16
ip prefix-list PL-CORP-WAN seq 10 permit 10.0.0.0/8 le 24
ip prefix-list PL-CORP-WAN seq 20 deny 10.100.0.0/16 le 32
!
ip community-list standard CL-FROM-FABRIC permit 65199:100
!
route-map RM-TO-FW-PROD permit 10
   match ip address prefix-list PL-FABRIC-PROD-SUM
   set community 65199:100 additive
!
route-map RM-FROM-FW-PROD deny 5
   match community CL-FROM-FABRIC
!
route-map RM-FROM-FW-PROD permit 10
   match ip address prefix-list PL-CORP-WAN
   set local-preference 200
!
interface Ethernet48.101
   encapsulation dot1q vlan 101
   vrf TENANT-PROD
   ip address 172.16.101.1/30
!
router bgp 65199
   vrf TENANT-PROD
      rd 10.255.0.21:50001
      route-target import evpn 50001:50001
      route-target export evpn 50001:50001
      aggregate-address 10.100.0.0/16 summary-only
      neighbor 172.16.101.2 remote-as 65000
      neighbor 172.16.101.2 bfd
      neighbor 172.16.101.2 route-map RM-FROM-FW-PROD in
      neighbor 172.16.101.2 route-map RM-TO-FW-PROD out`
        },
        {
          title: 'Controlled EVPN Shared-Services RT Leaking (Hub-and-Spoke Pattern)',
          platform: 'Arista EOS 4.32 / 4.33 (Verify Import Filter)',
          code: `! Leak ONLY DNS/NTP/AD VIPs (10.200.10.0/24) from VRF-SHARED into VRF-PROD
ip prefix-list PL-SHARED-VIPS seq 10 permit 10.200.10.0/24
!
route-map RM-IMPORT-SHARED permit 10
   match ip address prefix-list PL-SHARED-VIPS
!
router bgp 65199
   vrf TENANT-PROD
      route-target import evpn 50099:50099 route-map RM-IMPORT-SHARED
!
! Verification commands:
! show bgp vrf TENANT-PROD ipv4 unicast summary
! show ip route vrf TENANT-PROD bgp
! show bgp evpn route-type ip-prefix`
        }
      ],
      expected: 'Simulated evidence: `show bgp vrf TENANT-PROD ipv4 unicast` on `BORDER-01` advertises aggregate `10.100.0.0/16` (`Community: 65199:100`) toward firewall `172.16.101.2` while `RM-FROM-FW-PROD` rejects any reflected `10.100.0.0/16` return loops and admits `10.200.10.0/24` shared VIPs cleanly into EVPN Type-5.',
      troubleshooting: [
        {
          symptom: 'Compute leaves lose connectivity to external WAN whenever BORDER-01 reloads, even though BORDER-02 has healthy eBGP peering',
          causes: [
            '`BORDER-02` originated `0.0.0.0/0` or WAN prefixes into EVPN without matching `route-target export evpn 50001:50001` or lacked `redistribute`/EVPN activation on its VRF stanza.',
            'Asymmetric firewall policy dropped return packets routed via `BORDER-02` because `BORDER-01` used a separate firewall interface without HA state sync.'
          ],
          resolution: [
            'Compare `show bgp evpn route-type ip-prefix` from both `BORDER-01` (`10.255.0.21`) and `BORDER-02` (`10.255.0.22`) on a compute leaf.',
            'Confirm symmetrical VRF RT export, external firewall peering state (`show bgp vrf TENANT-PROD summary`), and firewall session symmetry.'
          ]
        },
        {
          symptom: 'Importing `RT 50099:50099` into two tenant VRFs accidentally allowed Spoke-A (`VRF-PROD`) to route directly to Spoke-B (`VRF-DEV`)',
          causes: [
            'Both `VRF-PROD` and `VRF-DEV` exported `50099:50099` (or shared the hub RT on both import AND export!), turning a hub-and-spoke leak into a full-mesh leak.'
          ],
          resolution: [
            'Audit `show running-config section router bgp` across all VRFs: Spokes must ONLY `route-target import` the hub RT (`50099:50099`) and NEVER `export` it; the Hub imports unique spoke RTs (`50001:50001`, `50002:50002`) with strict prefix-lists (`route-target import evpn ... route-map ...`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If two Border Leaves (`BORDER-01` and `BORDER-02`) share ASN `65199` and peer with an external firewall cluster (`AS 65000`), how do you stop `BORDER-02` from accepting fabric routes bounced back through the firewall?',
          a: 'Short answer: Pair strict prefix-list filtering (rejecting local fabric CIDRs inbound from the firewall) with an explicit BGP community loop-tag (`65199:100`) denied on inbound `route-map`.\n\nDetail: Because `BORDER-01` and `BORDER-02` have separate underlay links and may both originate Type-5 routes, relying solely on AS-path loop detection fails if the firewall strips ASNs or uses static routes. Denying any inbound route matching `PL-FABRIC-PROD-SUM` or `CL-FROM-FABRIC` prevents border hairpin loops cleanly.',
          difficulty: 'Architect'
        },
        {
          q: 'Compare EVPN Route-Target leaking (`route-target import evpn ... route-map`) versus local EOS `router general` VRF leaking. When does each fit best?',
          a: 'Short answer: Use EVPN RT leaking when shared services must be consumed directly across every leaf in the fabric over VXLAN; use `router general` local leaking when terminating/leaking on a single gateway or Border router outside EVPN.\n\nCaution: Never forget to attach a `route-map` filter to shared RT imports—otherwise importing `50099:50099` imports the entire VRF table (including `0.0.0.0/0` defaults!), instantly overriding tenant internet/firewall paths.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Dual Border Leaf VRF-Lite Peering & Hub-and-Spoke Shared Service Filtering',
        objectives: [
          'Implement Border Leaf eBGP peering for `TENANT-PROD` with summary advertisement and inbound loop prevention.',
          'Validate selective `route-map`-filtered EVPN RT import for `VRF-SHARED` VIPs.'
        ],
        steps: [
          'Configure `BORDER-01` and `BORDER-02` peering with simulated external Firewall `AS 65000` over subinterfaces `Et48.101`.',
          'Apply `RM-TO-FW-PROD` and `RM-FROM-FW-PROD`, verify `show bgp vrf TENANT-PROD neighbors 172.16.101.2 advertised-routes` shows `10.100.0.0/16` only.',
          'Configure filtered `route-target import evpn 50099:50099 route-map RM-IMPORT-SHARED` in `TENANT-PROD` and verify ONLY `10.200.10.0/24` enters `show ip route vrf TENANT-PROD`, while `TENANT-DEV` remains isolated.'
        ]
      },
      references: [
        { label: 'Arista EOS VRF & Route Leaking Guide', url: 'https://www.arista.com/en/um-eos/eos-vrf' },
        { label: 'Arista EOS EVPN Overview & Border Routing', url: 'https://www.arista.com/en/um-eos/eos-evpn-overview' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 16. arista-multisite-dci-mtu-planning
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_EVPN_OVERLAY,
    {
      id: 'arista-multisite-dci-mtu-planning',
      title: 'Multi-Site EVPN DCI Gateway, BUM Flood Control & 50/54-Byte VXLAN MTU Planning',
      level: 'Architect',
      studyTime: '2.5 hours',
      tags: ['DCI', 'Multi-Site-EVPN', 'MTU', 'VXLAN-Overhead', 'BUM-Control', 'DF-Bit'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect multi-site EVPN-VXLAN Data Center Interconnects using EVPN DCI Gateways to contain BUM blast radii and calculate exact 50/54-byte VXLAN encapsulation MTU budgets across WAN links.',
      overview: 'Stretching a flat EVPN-VXLAN domain directly across WAN sites exposes every local leaf to cross-site ARP storms, distant VTEP churn, and silent blackholes caused by **VXLAN\'s 50-byte (or 54-byte VLAN-tagged) overhead**. Principal architects deploy **EVPN DCI Gateways** (Border Gateways re-originating EVPN Type-2/3/5 routes with local DCI VTEP termination), enforce strict L2/L3 stretch discipline, and verify end-to-end `df-bit` jumbo MTU across every DCI hop.',
      keyConcepts: [
        {
          term: 'Exact VXLAN Overhead Math (50 Bytes Untagged / 54 Bytes Tagged)',
          detail: 'Outer Ethernet (14B) + Outer IPv4 (20B) + Outer UDP (8B) + VXLAN Header (8B) = **50 bytes** (54B with an 802.1Q tag on the outer link, or 70B over IPv6 outer IP!). A 1500B server frame becomes **1550B/1554B** on the wire, and a 9000B jumbo frame becomes **9050B/9054B**. Because VXLAN sets `DF` (Don\'t Fragment) in the outer IP header by default, any underlay hop below 1554B (for 1500B tenants) or 9054B (for 9000B tenants) silently drops large frames!'
        },
        {
          term: 'Underlay `mtu 9214` vs Server-Facing `mtu 9000` (or `1500`)',
          detail: 'Set ALL routed leaf-spine underlay interfaces and `Vlan4094` / `Vlan4093` to **`mtu 9214`** (EOS maximum jumbo), while capping server-facing ports and tenant SVIs at **`mtu 9000`** (or `1500`). Leaving 214 bytes of underlay headroom comfortably absorbs VXLAN (50B), QinQ, or MACsec headers across the fabric.'
        },
        {
          term: 'EVPN DCI Gateway Re-Origination vs Direct Leaf-to-Leaf Stretch',
          detail: 'In direct VTEP stretch, 200 leaves in DC1 build full-mesh Type-3 IMET replication lists to 200 leaves in DC2—multiplying WAN BUM traffic and exposing internal leaf VTEPs across sites. An **EVPN DCI Gateway** (`interface Vxlan1` + EVPN multi-domain / DCI gateway config on `BORDER-DCI-01/02`) terminates local VXLAN tunnels, re-originates Type-2/3/5 routes toward DC2 using its own DCI VTEP IP, and blocks unwanted BUM replication.'
        },
        {
          term: 'BUM Flood Control, Storm Control & L3-Only Type-5 Preference',
          detail: 'Whenever applications do NOT strictly require shared L2 subnets across sites, interconnect DC1 and DC2 strictly via **EVPN Type-5 (L3VNI-to-L3VNI)** rather than stretching L2VNIs. Where L2 stretch is unavoidable (e.g., cluster heartbeat or live VM migration), apply `storm-control broadcast/unknown-unicast` and ARP suppression on DCI borders.'
        }
      ],
      architectureDetails: [
        'Dark Fiber / Carrier Ethernet DCI MTU Trap: Many Metro-E / MPLS carriers advertise "jumbo 9000 MTU" yet drop Ethernet frames above 9018B on the wire—meaning a 9000B host packet wrapped in 50B VXLAN + 14B outer Ethernet + 4B FCS (`9068B` total!) fails over a 9000B carrier circuit! Always test live DCI paths with `ping <remote-dci-vtep> source <local-dci-vtep> size <target> df-bit` BEFORE enabling VXLAN across a WAN.',
        'Preconditions & Operational Risk Warning: Never stretch spanning-tree (`BPDU`) or MLAG `Vlan4094` across DCI links—DCI must carry pure L3 IP underlay + BGP EVPN (or L3 Type-5 peering), with `bpdufilter` / storm-control isolating L2 faults to a single site. Verify symmetric DCI gateway `vxlan` loopbacks (`Anycast DCI VTEP` vs unique VTEPs per gateway design) per EOS release guide.',
        'Deterministic Rollback Procedure: Before stretching an L2VNI across DCI, verify baseline `ping df-bit` MTU and `show bgp evpn route-type imet`. If DCI broadcast storms or MTU blackholes appear, remove that specific `vxlan vlan <id> vni <l2vni>` from the DCI gateway export `route-map` (`configure session` + `commit timer`) to isolate L2 to each local DC immediately while keeping L3 Type-5 routing up.'
      ],
      cliConfigs: [
        {
          title: 'Fabric vs DCI MTU Policy & Underlay `df-bit` Verification',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `! Underlay Spine/Leaf/DCI routed links: full 9214 MTU headroom
interface Ethernet1-4
   no switchport
   mtu 9214
!
! Server-facing SVI / Port-Channel: capped at 9000 (leaving 214B for VXLAN+headers)
interface Vlan100
   vrf TENANT-PROD
   mtu 9000
   ip address virtual 10.100.0.1/24
!
! Mandatory pre-cutover DCI underlay MTU verification (1550B for 1500B inner; 9050B for 9000B inner):
! ping 10.255.20.21 source 10.255.10.21 size 9050 df-bit
! ping 10.255.20.21 source 10.255.10.21 size 1550 df-bit`
        },
        {
          title: 'DCI Border Gateway L3-Only Type-5 Filtering & BUM Storm-Control Guardrails',
          platform: 'Arista EOS 4.32 / 4.33 (DCI Gateway Reference)',
          code: `! Allow ONLY specific stretched L2VNIs across DCI; drop all other Type-2/Type-3 BUM across WAN
ip extcommunity-list regexp ECL-DCI-L2-STRETCH permit RT:10100:10100
ip extcommunity-list regexp ECL-DCI-L3-VRF permit RT:50001:50001
!
route-map RM-EVPN-TO-DC2 permit 10
   description Permit L3VNI Type-5 & Type-2 for VRF-PROD plus approved VLAN 100 stretch
   match extcommunity ECL-DCI-L3-VRF
!
route-map RM-EVPN-TO-DC2 permit 20
   match extcommunity ECL-DCI-L2-STRETCH
!
route-map RM-EVPN-TO-DC2 deny 999
!
! Apply storm-control on edge/DCI L2 trunks if L2 stretched:
! interface Port-Channel20
!    storm-control broadcast level 5
!    storm-control unknown-unicast level 5`
        }
      ],
      expected: 'Simulated evidence: `ping 10.255.20.21 source 10.255.10.21 size 1550 df-bit` succeeds (`5/5 received`), while `size 9050 df-bit` fails with `Frag needed` if a carrier DCI port sits at `1500` or `9000`—proving why tenant server MTU must stay <= `1500` (or <= `8950` if carrier caps at `9000`).',
      troubleshooting: [
        {
          symptom: 'Small ICMP pings (`64 bytes`) pass across the DCI VXLAN stretch, yet SSH, HTTPS TLS handshakes, and database replication stall immediately',
          causes: [
            'WAN/DCI intermediate switch or IPsec/MACsec circuit has `MTU 1500` (or `1540`), dropping 1500B inner packets once 50–54B VXLAN encapsulation is added with outer `DF=1`.'
          ],
          resolution: [
            'Run `ping <remote-VTEP> source <local-VTEP> size 1554 df-bit` hop-by-hop across the DCI path to locate the exact link truncating jumbo frames.',
            'Raise every underlay/carrier link along the DCI path to at least `mtu 1600` (for 1500B inner) or `mtu 9214` (for 9000B inner), or clamp TCP MSS / lower tenant SVI MTU cleanly.'
          ]
        },
        {
          symptom: 'Broadcast ARP storm inside DC1 VLAN 100 spikes CPU and saturates the 10G DCI link to DC2',
          causes: [
            'VLAN 100 was stretched end-to-end across sites without ARP suppression, BUM storm-control, or DCI gateway flood throttling.'
          ],
          resolution: [
            'Verify ARP suppression is active on VLAN 100 across both sites, enforce `storm-control broadcast` / `unknown-unicast` on access ports, and evaluate migrating the application to distinct local VLANs interconnected over L3 Type-5.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If an enterprise wants 9000-byte jumbo frames inside tenant EVPN-VXLAN VLANs across a Metro-E DCI circuit, what minimum physical MTU must the Metro-E circuit carry?',
          a: 'Short answer: At least `9054 bytes` IP payload (or `9072+` Ethernet frame size on carrier wires), and Arista recommends configuring `mtu 9214` across all underlay fabric ports.\n\nMath: Inner 9000B IP packet + 14B inner Ethernet header + 8B VXLAN + 8B UDP + 20B outer IP = 9050B outer IP packet (9054B if outer 802.1Q tagged). Many carrier "9000 MTU" circuits drop frames >9000B, causing silent VXLAN blackholes unless verified via `ping size 9050 df-bit` beforehand.',
          difficulty: 'Architect'
        },
        {
          q: 'Why should an EVPN DCI Gateway terminate and re-originate routes instead of letting every DC1 leaf peer VXLAN directly with every DC2 leaf?',
          a: 'Short answer: Re-origination collapses N*M VTEP full meshes, isolates Type-3 BUM flood domains per site, and hides internal underlay VTEP topology across the WAN.\n\nDetail: Without a DCI Gateway, adding one leaf in DC2 updates flood lists on 200 leaves in DC1, and a WAN outage destabilizes internal fabric tunnels. A DCI Gateway restricts cross-WAN tunnels to two redundant border VTEPs, filters unwanted Type-2/Type-3 RTs cleanly, and prefers Type-5 L3 routing between sites.',
          difficulty: 'Architect'
        }
      ],
      labExercise: {
        title: 'VXLAN Overhead MTU Audit & Multi-Site EVPN Type-5 vs L2 Stretch Filtering',
        objectives: [
          'Verify VXLAN `50/54`-byte overhead behavior with `ping df-bit` sizing.',
          'Filter EVPN routes across a simulated DCI peering so only L3VNI Type-5 and approved L2VNIs cross sites.'
        ],
        steps: [
          'Configure an intermediate WAN router link between two sites with `mtu 1500` intentionally, then test `ping <vtep2> source <vtep1> size 1550 df-bit` vs `size 1450 df-bit`.',
          'Raise the WAN link to `mtu 9214` and confirm `size 9050 df-bit` succeeds.',
          'Apply `RM-EVPN-TO-DC2` on the DCI border peer and inspect `show bgp evpn route-type imet` in DC2 to prove unapproved local VLANs do not leak Type-3 IMET across the DCI.'
        ]
      },
      references: [
        { label: 'Arista EOS EVPN Overview & Multi-Domain DCI', url: 'https://www.arista.com/en/um-eos/eos-evpn-overview' },
        { label: 'Arista EOS VXLAN MTU & Tunnel Guide', url: 'https://www.arista.com/en/um-eos/eos-vxlan' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 17. arista-evpn-vxlan-deep-tshoot
  // ===========================================================================
  addTopic(
    CAT_EVPN,
    SUB_EVPN_OVERLAY,
    {
      id: 'arista-evpn-vxlan-deep-tshoot',
      title: 'Deep EVPN-VXLAN Troubleshooting: BGP EVPN, VXLAN Sanity & UDP/4789 Packet Capture',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['EVPN-Troubleshooting', 'VXLAN-Sanity', 'UDP-4789', 'Mirror-to-CPU', 'tcpdump'],
      reviewDate: '2026-12-17',
      designBrief: 'Apply a deterministic 5-layer isolation workflow for EVPN-VXLAN outages—correlating underlay VTEP reachability, BGP EVPN tables, VXLAN sanity/address tables, and hardware mirror captures on UDP/4789.',
      overview: 'Troubleshooting an EVPN-VXLAN outage blindly wastes critical minutes bouncing BGP peers or rebooting switches. Because EVPN-VXLAN strictly separates **Underlay IP transport**, **MP-BGP EVPN signaling**, **Vxlan1 mapping**, and **Local Access L2/L3**, following a strict 5-layer verification tree isolates whether a packet dropped before encapsulation, inside the VXLAN tunnel, or at decapsulation.',
      keyConcepts: [
        {
          term: 'Layer 1–2: Underlay VTEP Reachability & MTU (`Loopback1` to `Loopback1`)',
          detail: 'Before inspecting any EVPN route, prove `ping <remote-VTEP-Lo1> source <local-VTEP-Lo1> size 1550 df-bit` passes over underlay ECMP! If the remote VTEP `/32` is missing from `show ip route`, EVPN routes marked valid in BGP will NEVER install into hardware.'
        },
        {
          term: 'Layer 3: `show vxlan config-sanity` & VTEP/VNI Mapping',
          detail: '`show vxlan config-sanity` runs EOS\'s built-in audit checking `Loopback1` up status, UDP port `4789`, VLAN-to-VNI conflicts, MLAG VTEP consistency (`MLAG VTEP IP` mismatch!), and virtual router MAC mismatches.'
        },
        {
          term: 'Layer 4: EVPN Control Plane vs `show vxlan address-table` Data Plane',
          detail: 'Compare `show bgp evpn route-type mac-ip` (did Leaf-2 learn and advertise the host?) against `show vxlan address-table` (did Leaf-1 program that remote MAC via `Vxlan1` pointing to remote VTEP?) and `show ip route vrf <X>` (did Leaf-1 install the `/32` or Type-5 prefix?).'
        },
        {
          term: 'Layer 5: Hardware Mirror-to-CPU Capture on VXLAN `udp port 4789`',
          detail: 'Remember: running plain `tcpdump interface Et1` ONLY sees CPU-punted control frames! To prove whether actual hardware-forwarded VXLAN packets (`UDP/4789` containing inner VNI + inner tenant frame) enter/exit a Spine uplink, bind a rate-limited ACL-filtered `monitor session` to `destination Cpu` and decode `udp port 4789` on `mirror0`.'
        }
      ],
      architectureDetails: [
        'MLAG Shared-VTEP `config-sanity` Trap: On an MLAG leaf pair, if `Leaf-1` has `Loopback1 = 10.255.1.11/32` and `Leaf-2` accidentally configured `10.255.1.12/32`, `show vxlan config-sanity` immediately flags an MLAG VTEP IP mismatch—and 50% of remote VXLAN tunnels fail silently when traffic hits the mismatched peer!',
        'Preconditions & Operational Risk Warning: NEVER attach an unfiltered `monitor session ... destination Cpu` on a busy 100G/400G spine uplink! Without a strict `ip access-list` (e.g., matching only `udp port 4789` between two specific VTEP IPs) or `truncate`/rate-limit, mirroring 100 Gbps into the Linux CPU triggers CoPP starvation and drops BGP/LACP. Always remove `no monitor session <name>` immediately after capture.',
        'Deterministic Rollback Procedure: Keep all diagnostics strictly read-only until the faulty layer is proven. If temporary capture (`monitor session`) was enabled, execute `no monitor session <name>` and `no ip access-list <capture-acl>` immediately upon saving the `.pcap` file.'
      ],
      cliConfigs: [
        {
          title: '5-Layer EVPN-VXLAN Read-Only Diagnostic Checklist',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! === LAYER 1-2: Underlay VTEP & Jumbo MTU ===
show ip route 10.255.1.12/32 detail
ping 10.255.1.12 source 10.255.1.11 size 1550 df-bit

! === LAYER 3: Vxlan1 Sanity & VTEP Flood List ===
show vxlan config-sanity
show vxlan vtep
show vxlan interface

! === LAYER 4: EVPN Signaling vs Hardware Data-Plane Tables ===
show bgp evpn summary
show bgp evpn route-type imet vni 10100
show bgp evpn route-type mac-ip vni 10100
show bgp evpn route-type ip-prefix
show vxlan address-table
show ip route vrf TENANT-PROD`
        },
        {
          title: 'Safe ACL-Filtered Hardware Mirror-to-CPU for VXLAN UDP/4789 Inspection',
          platform: 'Arista EOS 4.32 / 4.33 (Bounded Diagnostic Capture)',
          code: `! 1. Restrict mirror capture strictly to VXLAN between VTEP1 & VTEP2
ip access-list ACL-CAP-VXLAN
   10 permit udp host 10.255.1.11 host 10.255.1.12 eq 4789
   20 permit udp host 10.255.1.12 host 10.255.1.11 eq 4789
!
monitor session VXLAN-DBG source Ethernet1 both
monitor session VXLAN-DBG ip access-group ACL-CAP-VXLAN
monitor session VXLAN-DBG destination Cpu
!
! 2. Capture bounded 30 packets in bash & inspect VXLAN VNI + inner headers:
! bash sudo tcpdump -nni mirror0 -c 30 -vvv udp port 4789
!
! 3. Mandatory immediate cleanup after capture:
! no monitor session VXLAN-DBG
! no ip access-list ACL-CAP-VXLAN`
        }
      ],
      expected: 'Simulated evidence: `show vxlan config-sanity` outputs `OK` across Local/Remote/MLAG checks, and `tcpdump -nni mirror0` displays `10.255.1.11.54192 > 10.255.1.12.4789: VXLAN, flags [I] (0x08), vni 50001` wrapping inner ICMP `10.100.0.10 > 10.200.0.20`, confirming valid Symmetric IRB L3VNI encapsulation.',
      troubleshooting: [
        {
          symptom: 'Host-A (VLAN 100 on Leaf-1) fails to reach Host-B (VLAN 200 on Leaf-3), and `show vxlan vtep` on Leaf-1 is empty or missing Leaf-3',
          causes: [
            'Remote Leaf-3\'s `Loopback1` VTEP IP is not advertised into the underlay (`redistribute connected route-map RM-LOOPBACKS` omitted `10.255.1.13/32`).',
            'Leaf-3 forgot `vxlan vrf TENANT-PROD vni 50001` or `ip virtual-router mac-address`.'
          ],
          resolution: [
            'Check `show ip route 10.255.1.13/32` on Leaf-1 first; if missing, fix underlay advertisement on Leaf-3.',
            'Run `show vxlan config-sanity` on Leaf-3 to flag missing `Vxlan1` mappings or global vMAC.'
          ]
        },
        {
          symptom: 'Packet capture on `mirror0` confirms VXLAN UDP/4789 leaves Leaf-1 with VNI `50001`, yet Leaf-3 never delivers traffic to Host-B',
          causes: [
            'Intermediate Spine or firewall ACL between Leaf-1 and Leaf-3 blocks UDP/4789 or has smaller MTU dropping encapsulated frames.',
            'Inner Router MAC inside VXLAN payload does not match Leaf-3\'s `ip virtual-router mac-address`, causing Leaf-3 to drop decapsulated L3 frames.'
          ],
          resolution: [
            'Run identical filtered `monitor session ... destination Cpu` on Leaf-3\'s Spine ingress port to prove whether UDP/4789 arrived.',
            'Verify identical `ip virtual-router mac-address` across all leaves (`show ip virtual-router`) and `show bgp evpn route-type mac-ip detail` Router MAC community.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If `show bgp evpn route-type mac-ip` shows a remote host route on Leaf-1, what are the top 3 reasons VXLAN forwarding to that host still fails?',
          a: 'Short answer: 1) No underlay route to the remote VTEP `Loopback1`; 2) `Vxlan1` missing `vlan/vrf` to `VNI` mapping or `vMAC` mismatch; 3) Underlay MTU < 1550/9050 or UDP/4789 drop on a transit link.\n\nDiagnostic sequence: Run `show ip route <remote-Lo1>`, `show vxlan config-sanity`, `show vxlan address-table`, and `ping <remote-Lo1> source <local-Lo1> size 1550 df-bit` before capturing packets.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you safely capture transit VXLAN UDP/4789 traffic on a live 100G Arista switch without spiking CPU?',
          a: 'Short answer: Pair `monitor session <name> destination Cpu` with a narrow `ip access-group` filter matching only the two test VTEPs and UDP/4789, capture bounded `-c N` packets on `mirror0`, and remove the session immediately.\n\nWhy: Plain `tcpdump interface Et1` never sees hardware-forwarded VXLAN transit traffic, while an unfiltered mirror to `Cpu` pushes line-rate traffic across the PCIe punt path.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: '5-Layer EVPN-VXLAN Fault Injection & VXLAN UDP/4789 Capture Drill',
        objectives: [
          'Execute the full 5-layer verification tree (`ip route` -> `config-sanity` -> `evpn` -> `vxlan address-table`).',
          'Capture and decode a VXLAN-encapsulated ICMP flow via ACL-filtered `monitor session ... destination Cpu`.'
        ],
        steps: [
          'Break `vxlan vrf TENANT-PROD vni 50001` on Leaf-2 in lab and run `show vxlan config-sanity` + `show ip route vrf TENANT-PROD` to observe the exact failure signature.',
          'Restore the VNI mapping and verify `show vxlan vtep` and cross-leaf pings pass.',
          'Attach `ACL-CAP-VXLAN` to `monitor session VXLAN-DBG destination Cpu`, capture 10 packets via `bash sudo tcpdump -nni mirror0 -c 10 -vvv udp port 4789`, inspect outer VNI and inner L2/L3 headers, and remove the monitor session.'
        ]
      },
      references: [
        { label: 'Arista EOS Port Mirroring & Capture Guide', url: 'https://www.arista.com/en/um-eos/eos-port-mirroring' },
        { label: 'Arista EOS VXLAN Troubleshooting & Sanity Commands', url: 'https://www.arista.com/en/um-eos/eos-vxlan-commands' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 18. arista-cvp-architecture-inventory
  // ===========================================================================
  addTopic(
    CAT_CVP,
    SUB_CVP_OPS,
    {
      id: 'arista-cvp-architecture-inventory',
      title: 'CloudVision Architecture: 3-Node On-Prem CVP vs CVaaS, Inventory & TerminAttr Streaming',
      level: 'Senior',
      studyTime: '2 hours',
      tags: ['CloudVision', 'CVP-Cluster', 'CVaaS', 'TerminAttr', 'NetDB', 'Inventory'],
      reviewDate: '2026-12-17',
      designBrief: 'Compare 3-node on-premises CloudVision Portal (CVP) cluster quorum and scaling against CloudVision-as-a-Service (CVaaS), device onboarding, and TerminAttr state-streaming pipeline.',
      overview: 'Arista CloudVision decouples network telemetry and orchestration from legacy SNMP polling via a distributed **NetDB** time-series state engine fed by **TerminAttr** agents running on every EOS switch. Choosing between **3-node on-premises CVP** (virtual/hardware appliances with HBase/Kafka/Kubernetes state quorum) and **CVaaS (CloudVision-as-a-Service)** determines your air-gap security posture, upgrade lifecycle, and onboarding authentication architecture.',
      keyConcepts: [
        {
          term: 'On-Premises 3-Node CVP Quorum Architecture',
          detail: 'Production on-prem CVP runs as a **3-node cluster** (never 2 nodes!) sharing state across distributed storage and coordination services (ZooKeeper/Kubernetes/Kafka/HBase). Surviving 1 node failure maintains full ingest and UI availability; losing 2 nodes breaks quorum and halts configuration pushes until quorum recovers. Single-node deployments are strictly for labs/PoCs.'
        },
        {
          term: 'CVaaS (CloudVision-as-a-Service) vs On-Prem CVP',
          detail: 'CVaaS (`apiserver.arista.io:443` / regional clusters) eliminates appliance patching, disk capacity planning, and HBase/DB upgrades, delivering continuous feature updates and PSIRT CVE feeds automatically. On-prem CVP fits sovereign, defense, or strictly air-gapped data centers where telemetry cannot traverse outbound TLS to Arista cloud regions.'
        },
        {
          term: 'TerminAttr State Streaming & `-smashexcludes` Tuning',
          detail: 'Every EOS switch connects outbound over TCP/443 (gRPC/TLS) using `daemon TerminAttr` in `vrf MGMT`, streaming Sysdb deltas into NetDB. Flags like `-smashexcludes=ale,flexCounter,hardware,kni,pulse,strata` and `-ingestexclude` filter noisy low-level ASIC tables to optimize ingestion bandwidth and CVP storage retention.'
        },
        {
          term: 'Device Inventory, Container/Workspace Enrollment & Token vs Cert Auth',
          detail: 'Switches onboard into CVP Inventory via **token-based bootstrap** (`-cvauth=token,<path>` or `token-secure` generating per-device client TLS certificates after initial enrollment) or mutual TLS client certs (`-cvauth=certs`). Always verify NTP sync and DNS/proxy reachability over `vrf MGMT`!'
        }
      ],
      architectureDetails: [
        'Telemetry Bandwidth & CVP Sizing: A busy 400G AI/EVPN leaf generates substantially more streaming Sysdb updates (interface counters, BGP tables, LANZ queue events, sFlow/IPFIX records) than a quiet campus access switch. Sizing on-prem CVP disk IOPS (NVMe/SSD mandatory) and NIC throughput prevents NetDB ingestion lag.',
        'Preconditions & Operational Risk Warning: Never deploy a 2-node CVP production cluster (split quorum!), and never onboard switches into CVP without NTP synchronized within <60 seconds (TLS certificates and time-series NetDB timelines break on clock skew). Never store raw long-lived onboarding tokens in Git repos—use time-bounded onboarding tokens that auto-rotate into per-switch client certificates (`token-secure`).',
        'Deterministic Rollback Procedure: Before upgrading a 3-node on-prem CVP cluster or rotating TerminAttr flags across switches, snapshot CVP backups (`cvpi` backup / VM snapshots while cluster is quiescent per Arista upgrade guide) and test `daemon TerminAttr` flag edits on a single canary leaf before fleet-wide rollout.'
      ],
      cliConfigs: [
        {
          title: 'Onboard EOS Switch to CVaaS / On-Prem CVP via Secure Token & MGMT VRF',
          platform: 'Arista EOS 4.32 / 4.33',
          code: `! Verify NTP and DNS reachability in MGMT VRF first
ntp server vrf MGMT 192.168.100.5 prefer
ip name-server vrf MGMT 192.168.100.6
!
! Configure TerminAttr streaming to on-prem CVP cluster (3 node IPs) or CVaaS FQDN:
daemon TerminAttr
   exec /usr/bin/TerminAttr -cvaddr=192.168.100.21:9910,192.168.100.22:9910,192.168.100.23:9910 -cvauth=token,/tmp/cvp-onboard.tok -cvvrf=MGMT -smashexcludes=ale,flexCounter,hardware,kni,pulse,strata -ingestexclude=/Sysdb/cell/1/agent,/Sysdb/cell/2/agent -taillogs
   no shutdown`
        },
        {
          title: 'Audit TerminAttr Streaming, Certs & CVP Cluster Reachability',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Verify TerminAttr daemon status, TLS certs & NTP
show daemon TerminAttr
show ntp status
show management security ssl profile

! Check active gRPC socket in MGMT VRF and inspect TerminAttr logs:
bash sudo ip netns exec ns-MGMT ss -tnp | grep TerminAttr
show agent logs | grep -i terminattr | last 30`
        }
      ],
      expected: 'Simulated evidence: `show daemon TerminAttr` confirms `Running: Yes` with active gRPC stream established to `192.168.100.21:9910` in `ns-MGMT`, and `show ntp status` reports `synchronised to NTP server` with stratum 2 offset `< 5 ms`.',
      troubleshooting: [
        {
          symptom: 'Newly racked leaf fails to appear in CloudVision Inventory despite `no shutdown` on `daemon TerminAttr`',
          causes: [
            'Onboarding token `/tmp/cvp-onboard.tok` expired or was placed in `/tmp` before reload (volatile `/tmp` wipes on reboot! Use `/mnt/flash/token` or `token-secure`).',
            'Switch clock sits at 1970/2020 without NTP sync, causing TLS certificate validation against CVP/CVaaS to fail.'
          ],
          resolution: [
            'Check `show ntp status` and `bash ls -l /mnt/flash/*tok* /tmp/*tok*`.',
            'Inspect `/var/log/agents/TerminAttr-*` in `bash` for `x509: certificate has expired or is not yet valid` or `connection refused`, fix NTP/DNS/firewall TCP 9910/443, and supply a fresh short-lived onboarding token.'
          ]
        },
        {
          symptom: 'On-prem CVP UI shows historic telemetry lagging 15 minutes behind real-time switch changes',
          causes: [
            'One node of the 3-node CVP cluster went degraded or disk I/O latency bottlenecked NetDB/HBase compaction.'
          ],
          resolution: [
            'Check CVP node status (`cvpi status all` on CVP primary shell) to verify all 3 nodes and storage services are healthy, and confirm switches aren\'t streaming unfiltered debug tables (`-smashexcludes` intact).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does an on-premises CloudVision Portal (CVP) production cluster require 3 nodes rather than 2 nodes for High Availability?',
          a: 'Short answer: Distributed consensus services (ZooKeeper/Kubernetes/Kafka) require an odd majority quorum (2 of 3) to tolerate a single-node failure without split-brain.\n\nDetail: In a 2-node cluster, losing either node leaves 1 of 2 (50%), which fails majority quorum and halts configuration pushes and state writes. A 3-node cluster remains fully operational on 2 surviving nodes while tolerating 1 node outage or rolling upgrade.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should onboarding tokens never be pointed permanently at `/tmp/token` in `daemon TerminAttr`, and how does `token-secure` improve security?',
          a: 'Short answer: `/tmp` is volatile RAM cleared on every switch reboot, whereas `token-secure` exchanges the one-time onboarding token for a persistent per-switch client TLS certificate stored safely across reboots.\n\nBest practice: Place initial tokens in persistent `/mnt/flash` during ZTP or use `token-secure` so the switch enrolls securely, deletes the temporary bootstrap token, and authenticates thereafter via mutual TLS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Audit TerminAttr Streaming Pipeline, VRF Socket & Clock/TLS Prerequisites',
        objectives: [
          'Verify `TerminAttr` CLI options (`-cvaddr`, `-cvvrf`, `-smashexcludes`, `-cvauth`).',
          'Prove `TerminAttr` connects strictly inside the `ns-MGMT` Linux network namespace.'
        ],
        steps: [
          'Inspect `show running-config section TerminAttr` and map every flag (`-cvvrf`, `-smashexcludes`, `-ingestexclude`).',
          'Verify `show ntp status` and `bash sudo ip netns exec ns-MGMT ss -tnp` show healthy NTP sync and TCP stream socket.',
          'Examine `/var/log/agents/TerminAttr-*` in `bash` to confirm clean telemetry ingestion with zero TLS/certificate errors.'
        ]
      },
      references: [
        { label: 'Arista CloudVision Resource API & Telemetry Docs', url: 'https://aristanetworks.github.io/cloudvision-apis/' },
        { label: 'Arista CloudVision & TerminAttr Telemetry Docs', url: 'https://www.arista.com/en/um-eos/eos-gnmi' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 19. arista-cvp-studios-vs-configlets
  // ===========================================================================
  addTopic(
    CAT_CVP,
    SUB_CVP_OPS,
    {
      id: 'arista-cvp-studios-vs-configlets',
      title: 'CloudVision Studios vs Static Configlets: Data Models, Tags & Brownfield Migration',
      level: 'Principal',
      studyTime: '2 hours',
      tags: ['CloudVision-Studios', 'Configlets', 'Tags', 'Workspaces', 'Migration', 'Intent'],
      reviewDate: '2026-12-17',
      designBrief: 'Contrast CloudVision declarative Studios against legacy static Configlets/Configlet Builders, architect device/interface tag taxonomies, and migrate brownfield switches safely without unintended CLI removals.',
      overview: 'Legacy CloudVision **Configlets** (and Python Configlet Builders) operate like hierarchical CLI copy-paste snippets attached to container trees—making it easy for two conflicting configlets or manual switch edits to collide. Modern **CloudVision Studios** shift CVP to an intent-based, schema-validated model built around **Workspaces** and **Topology/Interface Tags**, generating complete, cross-validated EOS configs across L3 Leaf-Spine, Campus, and Static Config layers.',
      keyConcepts: [
        {
          term: 'Static Configlets & Container Hierarchy Limits',
          detail: 'In Classic Network Provisioning, configs live as plain-text CLI files (or custom Python generators) assigned to Containers (`Pod1`, `Leaves`) and Devices. CVP checks syntax only when merging lines onto a target device—it has zero built-in awareness that Leaf-1\'s BGP ASN or VNI conflicts with Leaf-2\'s.'
        },
        {
          term: 'CloudVision Studios & Schema-Validated Workspaces',
          detail: 'Studios (`Enterprise L3LS EVPN`, `Campus Fabric`, `Inventory & Topology`, `Static Configuration Studio`) separate structured data inputs from rendered EOS CLI. Every edit happens inside an isolated **Workspace**, validating cross-device invariants (unique Loopbacks, matching MLAG pairs, consistent VNIs/RTs) BEFORE generating Change Control tasks.'
        },
        {
          term: 'Tag Taxonomy (`topology_type`, `role`, `pod`, `mlag-pair`, Interface Tags)',
          detail: 'Studios drive configuration via metadata tags (`role: leaf`, `pod: dc1-pod1`, `mlag-domain: pair01`, `server-profile: vmware-trunk`) instead of rigid container folder nesting—meaning one switch can simultaneously inherit site NTP/syslog tags, pod underlay tags, and role-based routing templates cleanly.'
        },
        {
          term: 'Brownfield Migration: Configlets -> Static Configuration Studio -> L3LS Studio',
          detail: 'Never turn on Studios over a brownfield Configlet-managed fabric blindly—Studios own the full designed config! Migrate cleanly by first importing/reconciling existing CLI stanzas via **Static Configuration Studio** (or Arista AVD `cv_deploy`), auditing zero-diff Workspace builds, and incrementally adopting L3LS/Interface Studios per pod.'
        }
      ],
      architectureDetails: [
        'Coexistence Warning (Classic Provisioning vs Studios): A device in CloudVision should NEVER be simultaneously modified by Classic Network Provisioning containers AND Studios—doing so creates ownership conflicts over designed config lines. Always migrate cleanly at a defined pod/device boundary.',
        'Preconditions & Operational Risk Warning: When migrating brownfield switches into Studios, ALWAYS review the full **Workspace Build Diff** line-by-line before submitting a Change Control! If a Studio omits a legacy NTP key, SNMP view, or custom ACL still sitting in a static configlet, submitting the Workspace will delete that stanza from `running-config` on push.',
        'Deterministic Rollback Procedure: Before submitting any Studios Workspace migration, export each target switch\'s running config (`show running-config` / CVP NetDB snapshot). If a Workspace push removes an unforeseen CLI line, execute CloudVision\'s single-click **Change Control Rollback** (which restores the exact pre-change NetDB snapshot across affected devices) or revert on-box via `configure replace flash:pre-studio.cfg`.'
      ],
      comparisonTable: {
        title: 'CloudVision Static Configlets vs CloudVision Studios',
        headers: ['Capability', 'Classic Configlets / Builders', 'CloudVision Studios (2026–2027)'],
        rows: [
          ['Configuration Paradigm', 'Flat CLI snippets & custom Python text builders', 'Schema-validated structured YAML/JSON data models'],
          ['Cross-Device Validation', 'Minimal (per-device EOS parser check only)', 'Fabric-wide (catches duplicate IPs, ASN/MLAG mismatches)'],
          ['Targeting Mechanism', 'Rigid folder Container tree + per-device bind', 'Flexible multi-dimensional Device & Interface Tags'],
          ['Change Staging', 'Direct draft tasks in Network Provisioning', 'Isolated Workspaces with full pre-submit Build & Diff'],
          ['Day-2 Drift Handling', 'Manual configlet reconcile vs running-config', 'Continuous intent compliance + Workspace drift sync'],
          ['Recommended Role', 'Legacy brownfield / transition via Static Studio', 'Greenfield L3LS EVPN, Campus Fabric, & AVD integration']
        ]
      },
      cliConfigs: [
        {
          title: 'Synthetic CloudVision Studios Input Model (L3LS + Tag Taxonomy YAML)',
          platform: 'CloudVision Studios / AVD Schema (Reference Input)',
          code: `# Synthetic Studios / Tag-Driven Fabric Input Model
tags:
  device_tags:
    LEAF-01:
      role: leaf
      pod: pod1
      mlag_domain: pair01
      bgp_as: "65101"
      loopback0: 10.255.0.11/32
      vtep_loopback1: 10.255.1.11/32
    LEAF-02:
      role: leaf
      pod: pod1
      mlag_domain: pair01
      bgp_as: "65101"
      loopback0: 10.255.0.12/32
      vtep_loopback1: 10.255.1.11/32
  interface_tags:
    LEAF-01/Ethernet10:
      server_profile: prod_app_trunk
      mlag_id: "10"`
        },
        {
          title: 'Pre-Migration Switch Audit & Snapshot Before Studios Onboarding',
          platform: 'Arista EOS 4.32 / 4.33 (On-Box Safety Prep)',
          code: `! Save on-box immutable golden config before migrating switch to CVP Studios
copy running-config flash:pre-studios-migration.cfg
show running-config diffs
show daemon TerminAttr

! After Studios Workspace build, verify zero unintended diff in EOS:
! show running-config sanitized`
        }
      ],
      expected: 'Simulated evidence: Submitting a tagged Studios Workspace updates `LEAF-01` and `LEAF-02` symmetrically, passing Workspace Build validation with `0 syntax/semantic errors` and generating a clean Change Control diff adding ONLY `VLAN 150` (`VNI 10150`) without touching existing underlay BGP or management ACLs.',
      troubleshooting: [
        {
          symptom: 'Studios Workspace Build fails with `Duplicate IP / Conflicting MLAG VTEP` error before Change Control creation',
          causes: [
            'Two unrelated leaves not sharing the same `mlag_domain` tag were accidentally assigned the same `Loopback1` VTEP IP in Studio inputs.'
          ],
          resolution: [
            'Review the Workspace Validation error tab, inspect device tag bindings (`mlag_domain` and `vtep_loopback1`), fix the conflicting tag/IP assignment in the Workspace, and re-run Build.'
          ]
        },
        {
          symptom: 'Migrating a brownfield leaf into Studios shows `- no router ospf ...` or deleted SNMP/TACACS lines in the Workspace preview diff',
          causes: [
            'Those legacy CLI sections existed in an unmigrated static configlet or manual switch CLI and were not imported into Static Configuration Studio.'
          ],
          resolution: [
            'Abort/discard submitting the Workspace immediately! Import the missing global/routing stanzas into **Static Configuration Studio** (or appropriate Studio input), re-build, and confirm the diff shows ONLY intended changes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do CloudVision Studios prevent two conflicting changes—such as assigning duplicate `Loopback0` IPs or asymmetrical MLAG VLANs—from ever reaching a Change Control?',
          a: 'Short answer: Studios validate structured inputs across the entire fabric model inside an isolated **Workspace** build phase before any Change Control tasks are created.\n\nMechanism: Unlike text-based Configlets that only validate CLI syntax per individual switch, Studios understand topology roles, MLAG pair bindings, IP pools, and VNI mappings—blocking invalid builds immediately with cross-device error diagnostics.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the safest zero-outage workflow to migrate a brownfield switch managed by legacy Configlets into CloudVision Studios?',
          a: 'Short answer: Snapshot running configs, import brownfield CLI into **Static Configuration Studio** first to achieve a zero-line Workspace diff, and incrementally transition functional blocks into L3LS/Campus Studios.\n\nWarning: Never toggle Studios onto a live switch without inspecting the full Build diff; anything absent from Studios gets removed from `running-config`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Tag-Driven Studios Data Model & Workspace Diff Validation Walkthrough',
        objectives: [
          'Design a non-overlapping device and interface tag hierarchy for a 2-Spine, 4-Leaf pod.',
          'Practice inspecting a pre-submit Build diff to catch accidental legacy ACL deletion.'
        ],
        steps: [
          'Map tags (`role`, `pod`, `mlag_domain`, `server_profile`) for 4 leaves and 2 spines in YAML.',
          'Simulate a brownfield leaf having an out-of-band `ip access-list MGMT-V2` stanza; trace what happens during a naive Studios build vs importing into Static Configuration Studio first.',
          'Document the exact pre-submit diff gate sign-off criteria before approving a Change Control.'
        ]
      },
      references: [
        { label: 'Arista CloudVision Studios & Lab Documentation', url: 'https://labguides.testdrive.arista.com/' },
        { label: 'Arista AVD & CloudVision Integration Guide', url: 'https://avd.arista.com/5.0/index.html' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 20. arista-cvp-compliance-drift-rma
  // ===========================================================================
  addTopic(
    CAT_CVP,
    SUB_CVP_OPS,
    {
      id: 'arista-cvp-compliance-drift-rma',
      title: 'CloudVision Change Control, Compliance Drift Remediation & ZTP RMA Replacement',
      level: 'Principal',
      studyTime: '2 hours',
      tags: ['Change-Control', 'Compliance', 'Config-Drift', 'ZTP', 'RMA', 'PSIRT'],
      reviewDate: '2026-12-17',
      designBrief: 'Orchestrate staged CloudVision Change Controls with pre/post checks, detect and remediate out-of-band CLI configuration drift and PSIRT CVE compliance gaps, and execute automated ZTP RMA hardware swaps.',
      overview: 'Configuration drift—engineers logging directly into CLI during emergencies and forgetting to update the source of truth—erodes fabric determinism over months. CloudVision continuously compares live **Sysdb running state** against **designed intent** (plus software/CVE compliance rules), flags drift in real time, packages fixes into audited **Change Controls** with automated snapshots, and enables zero-console **ZTP RMA hardware replacement** when an ASIC or chassis fails.',
      keyConcepts: [
        {
          term: 'Continuous Config & Software Compliance (PSIRT CVE Matching)',
          detail: 'CloudVision continuously evaluates each device\'s streamed EOS version, hardware SKU, and active features against Arista Security Advisories (CVEs/Field Notices) and golden config baselines—alerting immediately when a switch drifts out of compliance (`Config Out of Sync` or `Bug/CVE Exposed`).'
        },
        {
          term: 'Config Drift Remediation: Reconcile vs Overwrite',
          detail: 'When CLI drift occurs, blindly pushing CloudVision\'s designed config **overwrites** the emergency CLI hotfix (potentially re-breaking whatever the on-call engineer fixed!). Always inspect the exact CVP Diff first: either **Reconcile** (absorb the valid emergency change back into Studios/AVD/Configlet) OR **Revert/Remediate** (push golden intent to strip unauthorized CLI edits).'
        },
        {
          term: 'Staged Change Control Workflows & Automated Pre/Post Checks',
          detail: 'Change Controls organize tasks into sequential and parallel **Stages** (e.g., Stage 1: Upgrade/Push `LEAF-01` -> Automated Post-Check verifying MLAG `Active` & BGP `Estab` -> Manual/Auto Gate -> Stage 2: `LEAF-02`). Any failed stage halts execution before touching the redundant peer!'
        },
        {
          term: 'Zero-Touch Provisioning (ZTP) RMA Hardware Replacement',
          detail: 'When a leaf fails hardware RMA, rack the factory-fresh replacement switch (zero startup-config -> boots directly into ZTP!), point DHCP Option 67 (`http://<cvp>/ztp/bootstrap`) + Option 43/DNS at CVP, and reassign the device serial/MAC slot in Inventory/Studios. CVP automatically upgrades EOS to match the golden version and pushes the exact prior switch configuration!'
        }
      ],
      architectureDetails: [
        'ZTP Boot Sequence & VRF Caveat: Factory-default EOS switches run ZTP across BOTH front-panel interfaces and `Management1` in the `default` VRF until a startup-config is written! Ensure your OOB DHCP server serves Option 67 (`bootstrap` script URL) plus reachable DNS/NTP on the OOB VLAN, and note that once `startup-config` is applied (including `vrf MGMT`), ZTP permanently disengages.',
        'Preconditions & Operational Risk Warning: NEVER execute blind bulk "Sync All Out-of-Sync Devices" across a fleet without reviewing diffs first—if a previous engineer added an emergency ACL or static route via SSH, auto-syncing wipes it immediately! Also verify `MLAG` peers are never placed in the same **parallel** Change Control reboot stage (always place Peer-1 and Peer-2 in sequential stages separated by health checks).',
        'Deterministic Rollback Procedure: Every CloudVision Change Control automatically records a pre-change NetDB snapshot. If a post-change check fails, click **Rollback** inside the Change Control view to generate an automated reversal Change Control—or for ZTP RMA issues, disconnect the faulty replacement port from DHCP/ZTP and inspect `/var/log/ztp.log` via local serial console.'
      ],
      cliConfigs: [
        {
          title: 'On-Box ZTP Troubleshooting & DHCP Option 67 Verification (Lab/RMA Console)',
          platform: 'Arista EOS 4.32 / 4.33 (Zero-Startup ZTP Mode)',
          code: `! Inspect ZTP status & logs on a factory-default switch booting into ZTP
show zerotouch
bash cat /var/log/ztp.log | tail -n 50

! Example ISC/Kea DHCP scope options required on OOB Management network:
! option bootfile-name "https://cvp-cluster.corp.internal/ztp/bootstrap";
! option domain-name-servers 192.168.100.6;
! option ntp-servers 192.168.100.5;

! Cancel ZTP manually ONLY if taking manual console ownership:
! zerotouch cancel`
        },
        {
          title: 'Verify Drift Remediation & Post-Change Control State on EOS',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Confirm running vs startup parity & TerminAttr sync post-Change Control
show running-config diffs
show daemon TerminAttr
show mlag detail
show bgp evpn summary
show version`
        }
      ],
      expected: 'Simulated evidence: During RMA swap, `ztp.log` shows DHCP lease acquisition on `Management1`, successful download of CVP `bootstrap` + target `EOS64-4.33.1F.swi`, TerminAttr onboarding, and automated Change Control completion leaving `show running-config diffs` empty (`0` unsaved lines).',
      troubleshooting: [
        {
          symptom: 'RMA replacement switch boots repeatedly in ZTP loop and never registers into CloudVision',
          causes: [
            'OOB DHCP server returned IP address without Option 67 (`bootfile-name`) pointing to CVP/CVaaS ZTP bootstrap URL.',
            'Switch could not validate CVP TLS certificate during ZTP bootstrap due to missing NTP time or blocked TCP/443.'
          ],
          resolution: [
            'Connect serial console and inspect `bash cat /var/log/ztp.log` for exact HTTP/TLS/DHCP error.',
            'Ensure DHCP supplies `option bootfile-name`, DNS/IP for CVP, and NTP time sync, OR check if an internal firewall blocked the new RMA serial\'s DHCP IP.'
          ]
        },
        {
          symptom: 'CloudVision Change Control stalls or marks a Stage failed after pushing config to `LEAF-01`',
          causes: [
            'Automated post-change check detected `show mlag` still in `reload-delay` or an expected BGP peer did not return to `Estab` within timeout—preventing Stage 2 (`LEAF-02`) from starting.'
          ],
          resolution: [
            'Inspect the failed Stage logs inside CVP Change Control (`show mlag detail`, `show bgp evpn summary` on `LEAF-01`).',
            'Fix the root cause or trigger CVP Change Control Rollback on `LEAF-01` while `LEAF-02` continues carrying 100% of production traffic untouched.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When CloudVision flags a leaf switch as `Config Out of Sync` (drift), why should you never blindly hit Push/Sync without inspecting the diff?',
          a: 'Short answer: Blindly pushing designed config overwrites any legitimate emergency hotfix applied directly via CLI during an earlier outage—potentially re-triggering that outage.\n\nCorrect workflow: Open the CVP Compliance Diff first. If the CLI line was an unauthorized mistake, remediate via Change Control to restore golden config; if it was a valid incident fix (e.g., an adjusted interface description or MTU fix), **reconcile** it back into Studios/AVD Git source of truth first.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you structure a CloudVision Change Control for upgrading an MLAG leaf pair so a single failed node cannot take down the rack?',
          a: 'Short answer: Put `LEAF-01` and `LEAF-02` in separate sequential Stages gated by automated MLAG/BGP health checks and an approval pause if needed.\n\nWhy: Never execute upgrades across both MLAG peers inside a single parallel stage. Stage 1 upgrades `LEAF-01`, waits for `reload-delay`, verifies `show mlag` = `Active` and full BGP/EVPN adjacency recovery, and ONLY then allows Stage 2 (`LEAF-02`) to start.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Simulated Drift Reconciliation & Staged MLAG Change Control Runbook',
        objectives: [
          'Distinguish when to Reconcile vs Overwrite configuration drift.',
          'Design a sequential 2-Stage Change Control with deterministic pre/post validation gates.'
        ],
        steps: [
          'Inject an out-of-band CLI edit (`interface Et10 -> description EMERGENCY-HOTFIX-PORT`) on a lab switch and compare `show running-config` against the golden snapshot.',
          'Author a two-stage Change Control plan (Stage 1: Peer-1 + post-check gates; Stage 2: Peer-2 + post-check gates) specifying exact abort and rollback criteria.',
          'Inspect `/var/log/ztp.log` behavior or simulate ZTP RMA prerequisites (`DHCP Option 67`, serial reassignment, EOS image match).'
        ]
      },
      references: [
        { label: 'Arista CloudVision Change Control & Lab Guides', url: 'https://labguides.testdrive.arista.com/' },
        { label: 'Arista EOS ZTP & System Management Docs', url: 'https://www.arista.com/en/support/product-documentation' }
      ]
    },
    2.5
  );


  // ===========================================================================
  // 21. arista-cvp-apis-automation
  // ===========================================================================
  addTopic(
    CAT_CVP,
    SUB_CVP_OPS,
    {
      id: 'arista-cvp-apis-automation',
      title: 'CloudVision APIs: gRPC Resource APIs, REST Gateway & Synthetic Audit Automation',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['CloudVision-API', 'gRPC', 'Resource-APIs', 'REST', 'Service-Account', 'Automation'],
      reviewDate: '2026-12-17',
      designBrief: 'Automate CloudVision Inventory compliance audits, Workspace creation, and Change Control execution via modern Protobuf gRPC Resource APIs and HTTPS REST Gateway endpoints using scoped Service Accounts.',
      overview: 'Modern CloudVision (`2024+` / `CVaaS`) exposes strongly typed, Protobuf-modeled **gRPC Resource APIs** (`arista.inventory.v1`, `arista.workspace.v1`, `arista.changecontrol.v1`, `arista.tag.v2`) via both native gRPC (`port 443` / `8443`) and an integrated HTTPS **REST API Gateway** (`/api/resources/...`), deprecating legacy `/cvpservice/` endpoints. Using **Service Accounts** with scoped RBAC tokens lets Python CI/CD pipelines query device compliance, stage Workspaces, and audit Change Controls cleanly without brittle CLI scraping.',
      keyConcepts: [
        {
          term: 'gRPC Resource APIs vs Legacy `/cvpservice/` REST (`cvprac`)',
          detail: 'Legacy `/cvpservice/` APIs manipulated raw Configlets and older provisioning tasks and are steadily retired in modern Studios/Workspaces workflows. Modern **Resource APIs** follow a consistent `GetOne` / `GetAll` / `Set` / `Subscribe` pattern across `arista.workspace.v1`, `arista.changecontrol.v1`, `arista.inventory.v1`, and `arista.configstatus.v1`.'
        },
        {
          term: 'REST-over-HTTPS Gateway (`/api/resources/...`) with Stdlib Python',
          detail: 'Every CloudVision Resource API protobuf method maps cleanly to HTTPS REST JSON endpoints under `/api/resources/<package>/<version>/<Service>`—meaning CI/CD runners or compliance auditors can inspect fleet inventory and Change Control statuses with standard HTTPS bearer tokens (`Authorization: Bearer <TOKEN>`).'
        },
        {
          term: 'Service Accounts, RBAC Least Privilege & Token Rotation',
          detail: 'Never embed human administrator passwords or long-lived tokens in automation pipelines! Create dedicated CVP **Service Accounts** (`ci-ro-auditor` read-only vs `avd-deployer` workspace-scoped), enforce TLS certificate verification, and rotate bearer tokens via CI secrets vaults.'
        },
        {
          term: 'Idempotent Workspace -> Build -> Submit -> Change Control Lifecycle',
          detail: 'Programmatic changes follow strict state transitions: 1) Create/reuse `WorkspaceConfig` (`workspace_id`); 2) Mutate Studio inputs or tags; 3) Request `START_BUILD` and poll `Workspace` build status (`BUILD_STATE_SUCCESS`); 4) Request `SUBMIT` to generate a `ChangeControl`; 5) Approve and execute Change Control.'
        }
      ],
      architectureDetails: [
        'Streaming Subscribe vs REST Polling: While HTTPS `/api/resources/.../all` fits scheduled compliance jobs and CI/CD pipelines, native gRPC `Subscribe` streams real-time state events (such as device onboarding or Change Control stage transitions) immediately without repeated polling overhead.',
        'Preconditions & Operational Risk Warning: Never grant `cvp-admin` global write privileges to an audit script, and never auto-approve (`Approve` + `Start`) a CloudVision Change Control from CI/CD unless the Build Validation report (`Workspace`) returned ZERO errors and ZERO unintended deleted config lines! Keep TLS certificate verification enabled in production.',
        'Deterministic Rollback Procedure: Tag every automated Workspace and Change Control with a Git commit SHA (`CHG-<sha>`). If post-deployment validation fails, trigger `ChangeControlConfig` rollback via the Resource API (or CVP UI) and revoke compromised Service Account tokens immediately.'
      ],
      cliConfigs: [
        {
          title: 'Synthetic CloudVision Resource API JSON Fixtures & Audit Schema',
          platform: 'CloudVision REST API Gateway (Synthetic Fixtures)',
          code: `{
  "_note": "Synthetic fixture (Simulated evidence) - offline-safe JSON payload",
  "inventory_get_all_sample": {
    "result": {
      "value": {
        "key": { "deviceId": "JPE24190011" },
        "hostname": "DC1-LEAF-01",
        "softwareVersion": "4.33.1F",
        "streamingStatus": "STREAMING_STATUS_ACTIVE",
        "modelName": "DCS-7050SX3-48YC8"
      }
    }
  },
  "workspace_submit_request": {
    "key": { "workspaceId": "ws-chg-9042" },
    "request": "REQUEST_START_BUILD",
    "requestParams": { "requestId": "req-build-9042" }
  }
}`
        },
        {
          title: 'Offline Stdlib Python Audit Parser for CloudVision Inventory JSON Fixture',
          platform: 'Python 3.12+ (100% Stdlib Offline Audit Pattern)',
          code: `import json

# Simulated offline API fixture (mirrors /api/resources/inventory/v1/Device/all NDJSON stream)
MOCK_CVP_NDJSON = """
{"result":{"value":{"key":{"deviceId":"JPE24190011"},"hostname":"DC1-LEAF-01","softwareVersion":"4.33.1F","streamingStatus":"STREAMING_STATUS_ACTIVE"}}}
{"result":{"value":{"key":{"deviceId":"JPE24190012"},"hostname":"DC1-LEAF-02","softwareVersion":"4.32.2F","streamingStatus":"STREAMING_STATUS_INACTIVE"}}}
"""

def audit_compliance(ndjson_stream: str, target_eos: str = "4.33.1F") -> list[dict]:
    findings = []
    for line in ndjson_stream.strip().splitlines():
        dev = json.loads(line)["result"]["value"]
        issues = []
        if dev["softwareVersion"] != target_eos:
            issues.append(f"eos_drift:{dev['softwareVersion']}!={target_eos}")
        if dev["streamingStatus"] != "STREAMING_STATUS_ACTIVE":
            issues.append("telemetry_inactive")
        if issues:
            findings.append({"hostname": dev["hostname"], "issues": issues})
    return findings

print(json.dumps(audit_compliance(MOCK_CVP_NDJSON), indent=2))`
        }
      ],
      expected: 'Simulated evidence: Parsing the synthetic NDJSON Resource API stream cleanly flags `DC1-LEAF-02` for both `eos_drift:4.32.2F!=4.33.1F` and `telemetry_inactive`, while passing `DC1-LEAF-01` as 100% compliant—ready for Slack/Jira alerting or automated pre-check gating.',
      troubleshooting: [
        {
          symptom: 'HTTPS REST call to `/api/resources/inventory/v1/Device/all` fails with `401 Unauthorized` or `403 Permission Denied`',
          causes: [
            'Service Account bearer token expired, revoked, or omitted `Authorization: Bearer <TOKEN>` header.',
            'Service Account role lacks Read access on `Inventory` / `Workspace` resource scopes.'
          ],
          resolution: [
            'Verify Service Account status and assigned RBAC role inside CloudVision Settings -> Access Control -> Service Accounts.',
            'Generate a fresh token via secrets manager and test against a safe read-only GET endpoint first.'
          ]
        },
        {
          symptom: 'JSON parser throws `json.JSONDecodeError: Extra data` when reading CloudVision `/all` Resource API responses',
          causes: [
            'CloudVision REST Resource `/all` endpoints return **NDJSON** (newline-delimited JSON objects, one per streamed record) rather than a single outer `[...]` JSON array!'
          ],
          resolution: [
            'Parse responses line-by-line (`for line in resp.splitlines(): json.loads(line)`) as shown in the Python fixture rather than calling `json.loads()` on the entire body.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does calling `json.loads()` directly on CloudVision Resource API `/all` responses raise a `JSONDecodeError`, and how do you handle it?',
          a: 'Short answer: CloudVision Resource API `/all` REST endpoints stream **NDJSON (Newline-Delimited JSON)**—one complete JSON envelope per line—rather than one giant JSON array.\n\nImplementation: Split the response body on newlines (`splitlines()`) and parse each non-empty line independently (`json.loads(line)`), yielding memory-efficient streaming across thousands of switches.',
          difficulty: 'Principal'
        },
        {
          q: 'What makes CloudVision\'s modern gRPC Resource APIs safer for automation than legacy `/cvpservice/` Configlet endpoints?',
          a: 'Short answer: Resource APIs use strongly typed Protobuf schemas with explicit Workspace isolation, Build validation states, and Change Control approval gates instead of mutating live Configlet text blobs directly.\n\nSecurity note: Paired with least-privilege Service Accounts, scripts can separate Read-Only compliance auditing from scoped Workspace submission.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Build an Offline CloudVision NDJSON Compliance & Drift Parser',
        objectives: [
          'Parse synthetic CloudVision Resource API NDJSON device and config-status records using Python stdlib.',
          'Output structured compliance exceptions gating a simulated Change Control.'
        ],
        steps: [
          'Run the provided offline Python stdlib script locally using `python3` and verify JSON output matches `DC1-LEAF-02` drift.',
          'Extend the synthetic NDJSON payload with a simulated `configCompliance` field (`CONFIG_SYNC_OUT_OF_SYNC`) and filter devices needing Change Control remediation.',
          'Document the exact REST API Gateway endpoint paths (`/api/resources/inventory/v1/...`, `/api/resources/workspace/v1/...`) and Service Account least-privilege scopes.'
        ]
      },
      references: [
        { label: 'Arista CloudVision Resource API Documentation', url: 'https://aristanetworks.github.io/cloudvision-apis/' },
        { label: 'Arista AVD CloudVision Automation Collection Docs', url: 'https://avd.arista.com/5.0/index.html' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 22. arista-avd-pyavd-structured-data
  // ===========================================================================
  addTopic(
    CAT_AUTO,
    SUB_AVD_GITOPS,
    {
      id: 'arista-avd-pyavd-structured-data',
      title: 'Arista AVD & PyAVD: YAML Group Vars, Structured Configs & Validation Pipeline',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['Arista-AVD', 'PyAVD', 'eos_designs', 'eos_cli_config_gen', 'YAML', 'IaC'],
      reviewDate: '2026-12-17',
      designBrief: 'Model complete multi-tenant EVPN-VXLAN fabrics declaratively using Arista AVD group_vars and PyAVD Python pipelines—translating high-level intent into deterministic EOS structured_config and CLI artifacts.',
      overview: '**Arista Validated Designs (AVD)** (`arista.avd` Ansible collection and pure-Python **`pyavd`** library) is the gold standard for Infrastructure-as-Code on Arista EOS. Instead of writing thousands of brittle lines of switch-by-switch Jinja2, architects define **fabric intent once** (`group_vars/` YAML describing spine/leaf pools, MLAG pairs, uplinks, and `network_services` VLANs/VRFs) and let AVD\'s two-stage compiler generate validated **`structured_config`**, **EOS configs**, and **live topology docs** deterministically.',
      keyConcepts: [
        {
          term: 'Two-Layer AVD Compilation (`eos_designs` -> `eos_cli_config_gen`)',
          detail: '**Stage 1 (`eos_designs`)** ingests abstract fabric YAML (`FABRIC.yml`, `SPINES.yml`, `L3_LEAVES.yml`, `TENANTS.yml`), automatically allocates `/31` P2P links or RFC 5549 links, Loopback0/Loopback1 IPs, BGP ASNs, MLAG `Vlan4094`, and RD/RTs into per-device **`structured_config`** YAML. **Stage 2 (`eos_cli_config_gen`)** validates `structured_config` against JSON schemas and renders clean EOS CLI + Markdown documentation.'
        },
        {
          term: 'PyAVD (`pyavd` Pure Python Library)',
          detail: '`pyavd` exposes the exact AVD compilation, validation, and rendering engine directly in Python without Ansible runtime overhead! Network APIs, NetBox/Nautobot plugins, or CI scripts call `validate_inputs()`, `get_avd_facts()`, `get_device_structured_config()`, and `get_device_config()` in milliseconds.'
        },
        {
          term: 'Strict Schema Validation & `eos_cli_config_gen` Escape Hatches',
          detail: 'AVD 5.x validates every YAML input key strictly against typed schemas (catching typos like `vrf_id` vs `vrf_vni` immediately!). For rare custom EOS CLI not yet modeled in `eos_designs`, `structured_config` merging (`custom_structured_configuration_*`) or `raw_eos_cli` injects overrides cleanly without breaking upgrades.'
        },
        {
          term: 'Automated Fabric Documentation & Cabling Matrices',
          detail: 'Every AVD run auto-generates per-device Markdown documentation and fabric-wide CSV/Markdown cabling tables (`Point-to-Point Links`, `VTEP/Loopback Allocations`, `VNI/VRF Matrix`)—keeping documentation permanently synchronized with production configs.'
        }
      ],
      architectureDetails: [
        'Deterministic IP & ASN Derivation Safety: Because `eos_designs` derives Loopback0, Loopback1, and P2P uplink IPs sequentially from `id` integers (`id: 1, 2, 3...` on leaf/spine nodes!), NEVER reorder or change an existing switch\'s `id` integer in production YAML—doing so immediately renumbers its Loopbacks and underlay links!',
        'Preconditions & Operational Risk Warning: Always commit generated `intended/configs/*.cfg` and `intended/structured_configs/*.yml` into Git and inspect `git diff` on EVERY PR before deploying to CloudVision or eAPI. When upgrading AVD major versions (e.g., 4.x -> 5.x), run schema validation across a clean branch and diff `intended/configs/` for zero unintended CLI change before touching devices.',
        'Deterministic Rollback Procedure: Because every fabric artifact (`group_vars/`, `intended/configs/`, `documentation/`) is version-controlled in Git, rolling back an incorrect tenant or BGP policy is an instant `git revert <commit>` followed by CI validation and CloudVision Workspace deploy—never hand-editing live switches out-of-band.'
      ],
      cliConfigs: [
        {
          title: 'Arista AVD 5.x Intent YAML (`L3_LEAVES.yml` & `NETWORK_SERVICES.yml`)',
          platform: 'Arista AVD 5.x / PyAVD YAML Schema',
          code: `# group_vars/L3_LEAVES.yml (Abstract Leaf Intent - generates MLAG + EVPN + VXLAN)
l3leaf:
  defaults:
    platform: 7050X3
    loopback_ipv4_pool: 10.255.0.0/24
    vtep_loopback_ipv4_pool: 10.255.1.0/24
    uplink_switches: [ SPINE-01, SPINE-02 ]
    uplink_interfaces: [ Ethernet1, Ethernet2 ]
    mlag_peer_ipv4_pool: 10.255.254.0/24
    mlag_peer_l3_ipv4_pool: 10.255.253.0/24
    virtual_router_mac_address: 00:1c:73:00:00:99
  node_groups:
    - group: POD1_RACK1
      bgp_as: 65101
      nodes:
        - name: LEAF-01
          id: 1
          mgmt_ip: 192.168.100.11/24
        - name: LEAF-02
          id: 2
          mgmt_ip: 192.168.100.12/24`
        },
        {
          title: 'Tenant VRFs & VLANs (`TENANTS.yml`) + PyAVD Compile Flow',
          platform: 'Arista AVD 5.x / PyAVD Python Reference',
          code: `# group_vars/TENANTS.yml
tenants:
  - name: TENANT_PROD
    mac_vrf_vni_base: 10000
    vrfs:
      - name: TENANT-PROD
        vrf_vni: 50001
        svis:
          - id: 100
            name: APP_TIER
            enabled: true
            ip_address_virtual: 10.100.0.1/24

# PyAVD conceptual build flow (executed in CI pipeline):
# 1. validate_inputs(inputs)
# 2. avd_facts = get_avd_facts(all_inputs)
# 3. structured_cfg = get_device_structured_config(host, inputs[host], avd_facts)
# 4. eos_cli = get_device_config(structured_cfg)`
        }
      ],
      expected: 'Simulated evidence: Compiling `L3_LEAVES.yml` + `TENANTS.yml` via `eos_designs` deterministically generates `10.255.0.1/32` (`LEAF-01` Lo0), `10.255.0.2/32` (`LEAF-02` Lo0), shared `10.255.1.1/32` (`Loopback1` Anycast VTEP), `Vlan4094` + `Vlan4093` MLAG config, `VNI 10100` (`10000 + 100`), and `VRF TENANT-PROD` (`L3VNI 50001`) across both leaves symmetrically.',
      troubleshooting: [
        {
          symptom: 'Changing `id` from `3` to `1` on an existing leaf causes `git diff` to renumber `Loopback0`, `Loopback1`, and all spine P2P IPs',
          causes: [
            'AVD computes IP offsets algorithmically from each node\'s `id` integer (`pool_base + id`). Modifying `id` alters every derived IP address!'
          ],
          resolution: [
            'NEVER mutate `id` on deployed production switches. Treat `id` as an immutable IPAM index (or explicitly pin static `loopback_ipv4_address` / `vtep_loopback_ipv4_address` when migrating brownfield switches).'
          ]
        },
        {
          symptom: 'AVD `eos_cli_config_gen` fails schema validation with `SchemaError: Unexpected key` after adding a custom feature',
          causes: [
            'AVD 5.x strict schema validator rejected an unmodeled key or legacy AVD 3.x/4.x variable syntax.'
          ],
          resolution: [
            'Check the exact AVD 5.0 schema documentation (`avd.arista.com/5.0/docs`), update deprecated variable names, or pass unmodeled stanzas via `eos_cli` / `custom_structured_configuration_*` cleanly.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Arista AVD split compilation into `eos_designs` and `eos_cli_config_gen` instead of rendering EOS CLI directly from `group_vars`?',
          a: 'Short answer: Splitting fabric abstraction (`eos_designs`) from device-level schema rendering (`eos_cli_config_gen`) enables clean brownfield overrides, multi-tool integration (PyAVD, ANTA, NetBox), and strict schema validation.\n\nDetail: `eos_designs` computes topology relationships (uplinks, MLAG peers, VNIs, RDs/RTs) into normalized `structured_config` YAML; `eos_cli_config_gen` validates that exact per-device data model and deterministically emits EOS CLI, Markdown docs, and ANTA test inputs.',
          difficulty: 'Principal'
        },
        {
          q: 'What catastrophic mistake happens if an engineer renumbers `id:` values inside AVD `L3_LEAVES.yml` during a rack cleanup?',
          a: 'Short answer: `eos_designs` derives `Loopback0`, `Loopback1`, MLAG peer IPs, and P2P uplink subnets directly from `id:`—renumbering `id` silently re-IPs the entire switch and breaks live BGP/VXLAN sessions.\n\nPrevention: Always review `git diff intended/configs/` in CI/CD before pushing and pin immutable `id` allocations in Git/NetBox.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Design a Declarative AVD `group_vars` Model & Trace Structured Config Derivation',
        objectives: [
          'Author a minimal AVD 5.x `SPINES.yml`, `L3_LEAVES.yml`, and `TENANTS.yml` topology.',
          'Trace exact `Loopback0`, `Loopback1`, `Vlan4094`, `L2VNI`, and `L3VNI` derivation from `id` and `mac_vrf_vni_base`.'
        ],
        steps: [
          'Define 2 Spines (`id: 1, 2`, ASN `65100`) and 2 MLAG Leaves (`id: 1, 2`, ASN `65101`) using non-overlapping RFC1918 loopback/P2P pools.',
          'Compute by hand (or run PyAVD locally if installed in your Python lab env) the exact IP addresses and VNIs assigned to `LEAF-01` and `LEAF-02`.',
          'Add a second VRF `TENANT-DEV` (`vrf_vni: 50002`) with VLAN `200` and verify `git diff` style isolation.'
        ]
      },
      references: [
        { label: 'Arista AVD 5.0 Official Documentation', url: 'https://avd.arista.com/5.0/index.html' },
        { label: 'Arista AVD & PyAVD Developer Docs', url: 'https://avd.arista.com/' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 23. arista-jinja2-anta-gitops-pipeline
  // ===========================================================================
  addTopic(
    CAT_AUTO,
    SUB_AVD_GITOPS,
    {
      id: 'arista-jinja2-anta-gitops-pipeline',
      title: 'Jinja2 EOS Templates, Arista ANTA Automated Testing & GitOps CI/CD Gates',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['Jinja2', 'ANTA', 'GitOps', 'CI-CD', 'eos_validate_state', 'NRFU'],
      reviewDate: '2026-12-17',
      designBrief: 'Build deterministic Jinja2 EOS templates, author declarative Arista ANTA YAML test catalogs for NRFU/post-change verification, and enforce automated pre/post validation gates in GitOps CI/CD pipelines.',
      overview: 'Generating configurations is only half of network automation—proving that every BGP peer, MLAG pair, optical lane, and VXLAN VTEP actually meets design intent before and after deployment is what prevents silent regressions. **ANTA (Arista Network Test Automation)** replaces ad-hoc `show` command parsing with a fast async Python test suite integrated directly into AVD 5.x (`eos_validate_state` with `use_anta: true`) and GitOps CI/CD pipelines.',
      keyConcepts: [
        {
          term: 'Deterministic Jinja2 EOS Templates (Zero Whitespace/Order Drift)',
          detail: 'Whether extending AVD custom templates or authoring standalone Jinja2 for EOS, always use `| sort`, `trim_blocks`, and `lstrip_blocks`, explicit default filters (`| default(...)`), and canonical EOS formatting (3-space indentation, explicit `!` separators) so `git diff` and CloudVision diffs show zero noisy whitespace churn.'
        },
        {
          term: 'Arista ANTA Test Catalogs (`anta.tests.*`)',
          detail: 'ANTA validates live switches asynchronously over eAPI HTTPS using declarative YAML catalogs across modules like `anta.tests.bgp` (`VerifyBGPSpecificPeers`, `VerifyBGPEVPNCount`), `anta.tests.mlag` (`VerifyMlagStatus`, `VerifyMlagConfigSanity`), `anta.tests.vxlan` (`VerifyVxlanConfigSanity`, `VerifyVxlanVtep`), `anta.tests.interfaces` (`VerifyInterfacesStatus`, `VerifyInterfaceErrors`), and `anta.tests.system` (`VerifyNTP`, `VerifyCoredump`).'
        },
        {
          term: 'AVD `eos_validate_state` (`use_anta: true`) Dynamic Test Generation',
          detail: 'Starting in AVD 5.0, `eos_validate_state` defaults to ANTA—reading each switch\'s `structured_config` directly to auto-generate device-specific ANTA tests (skipping MLAG tests on spines, checking every configured BGP EVPN peer and SVI automatically) and outputting Markdown/CSV audit reports.'
        },
        {
          term: 'Four-Gate GitOps Pipeline (Lint -> Build -> Digital Twin ANTA -> Prod ANTA)',
          detail: 'Gate 1: YAML/Jinja2 lint & AVD schema validation; Gate 2: PyAVD/AVD build + `git diff` check ensuring `intended/configs` is up-to-date; Gate 3: Containerlab `cEOS-lab` spin-up + ANTA verification inside CI; Gate 4: CloudVision Workspace deploy + Live ANTA post-check gate before closing the change ticket.'
        }
      ],
      architectureDetails: [
        'Handling Expected Exceptions in ANTA (`filters` / `tags`): In multi-pod fabrics, a single spare port may be intentionally `admin down`, or `cEOS-lab` lacks hardware DOM transceivers. Use ANTA inventory tags and explicit test filters cleanly rather than disabling entire `anta.tests.interfaces` suites!',
        'Preconditions & Operational Risk Warning: Never push CI/CD pipeline deployments directly to `main` -> production switches without a human peer-review gate and an immutable rollback artifact, and never run ANTA tests from an unprotected laptop with plaintext EOS credentials—store eAPI service credentials in CI vault/runner environment variables over TLS.',
        'Deterministic Rollback Procedure: If Gate 4 (Live ANTA post-check) fails on any Canary leaf (`VerifyBGPEVPNCount` or `VerifyMlagConfigSanity` = `failure`), abort subsequent Change Control stages automatically, trigger CloudVision Change Control Rollback (or `git revert` + deploy prior tag), and re-run ANTA until 100% `success` returns.'
      ],
      cliConfigs: [
        {
          title: 'Declarative Arista ANTA Test Catalog (`anta_catalog.yml`)',
          platform: 'Arista ANTA 1.x / AVD 5.x (YAML Test Catalog)',
          code: `anta.tests.system:
  - VerifyNTP:
  - VerifyCoredump:
  - VerifyAgentLogs:

anta.tests.mlag:
  - VerifyMlagStatus:
  - VerifyMlagConfigSanity:

anta.tests.bgp:
  - VerifyBGPPeerCount:
      address_families:
        - afi: evpn
          num_peers: 2
        - afi: ipv4
          safi: unicast
          num_peers: 2

anta.tests.vxlan:
  - VerifyVxlanConfigSanity:
  - VerifyVxlan1Interface:

anta.tests.interfaces:
  - VerifyInterfaceErrors:
  - VerifyIllegalLACP:`
        },
        {
          title: 'GitOps CI Pipeline Execution Commands & Deterministic Jinja2 Snippet',
          platform: 'CI/CD Pipeline + Jinja2 Template Reference',
          code: `{# Deterministic Jinja2 BGP prefix-list template (sorted & zero trailing drift) #}
{% for name, prefixes in prefix_lists | dictsort %}
{% for pfx in prefixes %}
ip prefix-list {{ name }} seq {{ loop.index * 10 }} permit {{ pfx }}
{% endfor %}
{% endfor %}

# CI Pipeline Validation Gates (requires anta & eAPI connectivity to lab/prod):
# anta nrfu -i inventory.yml -c anta_catalog.yml --tags leaf text
# anta nrfu -i inventory.yml -c anta_catalog.yml --md-output reports/anta_audit.md`
        }
      ],
      expected: 'Simulated evidence: `anta nrfu` executes 28 asynchronous eAPI checks across `LEAF-01..04` and `SPINE-01..02` in <4 seconds, producing a clean `SUCCESS: 28/28` Markdown/CSV report (`VerifyMlagConfigSanity: success`, `VerifyVxlanConfigSanity: success`, `VerifyInterfaceErrors: success`) to attach directly to the Change Control ticket.',
      troubleshooting: [
        {
          symptom: 'CI/CD `intended/configs/` check fails with `Uncommitted changes detected` even though the engineer edited `group_vars/` cleanly',
          causes: [
            'Engineer updated `group_vars/TENANTS.yml` and pushed without re-running AVD build (`eos_designs` + `eos_cli_config_gen`), OR a Jinja2 template iterated over an unsorted Python dict (`dict` without `| dictsort`).'
          ],
          resolution: [
            'Enforce `| dictsort` / `| sort` inside all Jinja2 templates and add a pre-commit / CI build verification step checking `git status --porcelain intended/` is clean.'
          ]
        },
        {
          symptom: '`anta nrfu` fails `VerifyInterfaceErrors` on an old non-critical unused port or fails SSL verification in lab',
          causes: [
            'Self-signed eAPI cert on lab `cEOS-lab` without `--disable-cache` / TLS trust flag or an unmanaged interface held historical CRC errors prior to the change.'
          ],
          resolution: [
            'In production, deploy valid internal CA TLS certs on `management api http-commands`; compare pre-change vs post-change ANTA JSON diffs so pre-existing interface warnings are triaged separately from change regressions.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is Arista ANTA (`anta nrfu`) superior to writing custom Ansible `assert` tasks or Regex CLI checks after a fabric change?',
          a: 'Short answer: ANTA runs typed, async Python assertions directly against structured eAPI JSON responses using shared community/Arista test libraries—eliminating brittle regex parsers and running 10x faster across large fleets.\n\nIntegration: Paired with AVD 5.x (`eos_validate_state`), ANTA automatically derives exact peer counts, SVI expectations, and VTEP checks straight from `structured_config` without duplicating test data.',
          difficulty: 'Principal'
        },
        {
          q: 'What four CI/CD gates belong in a safe Arista GitOps pipeline before an automated change reaches production CloudVision?',
          a: 'Short answer: 1) YAML/Jinja2 syntax + AVD schema validation; 2) Deterministic build + `git diff` review; 3) Containerlab `cEOS-lab` digital twin spin-up + ANTA pass; 4) Peer approval + CloudVision staged Change Control with live post-change ANTA gate.\n\nOutcome: Misconfigured EVPN RTs, broken route-maps, or syntax regressions fail in Gate 1–3 long before touching production hardware.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Author a Deterministic Jinja2 Policy Block & ANTA NRFU Validation Catalog',
        objectives: [
          'Write a deterministic Jinja2 prefix-list/route-map template free of dict-order drift.',
          'Map 10 production operational invariants into an `anta_catalog.yml` suite.'
        ],
        steps: [
          'Create a Jinja2 snippet using `| dictsort` and verify rendering twice produces byte-for-byte identical output.',
          'Build an `anta_catalog.yml` covering `VerifyNTP`, `VerifyMlagStatus`, `VerifyMlagConfigSanity`, `VerifyBGPPeerCount`, `VerifyVxlanConfigSanity`, and `VerifyInterfaceErrors`.',
          'Define the exact CI/CD fail-fast rules (which ANTA failures block Change Control Stage 2 and trigger automatic rollback).'
        ]
      },
      references: [
        { label: 'Arista ANTA Official Documentation', url: 'https://anta.arista.com/stable' },
        { label: 'Arista AVD eos_validate_state & ANTA Integration', url: 'https://avd.arista.com/5.0/index.html' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 24. arista-containerlab-ceos-testing
  // ===========================================================================
  addTopic(
    CAT_AUTO,
    SUB_AVD_GITOPS,
    {
      id: 'arista-containerlab-ceos-testing',
      title: 'Containerlab & cEOS-lab Digital Twin: Topology Design, Limits & Failure Injection',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['Containerlab', 'cEOS-lab', 'Digital-Twin', 'Failure-Injection', 'CI-Testing'],
      reviewDate: '2026-12-17',
      designBrief: 'Build lightweight, reproducible leaf-spine digital twins using Containerlab and licensed cEOS-lab containers—understanding control-plane fidelity limits versus ASIC silicon and automating failure injection.',
      overview: '**Containerlab** paired with Arista **cEOS-lab** lets engineers spin up a complete 2-Spine, 4-Leaf EVPN-VXLAN fabric plus Alpine Linux hosts on a single Linux VM or CI runner in under 60 seconds. Unlike heavy `vEOS-lab` KVM virtual machines (~4 GB RAM each), `cEOS-lab` runs native EOS user-space agents (`Sysdb`, `Bgp`, `Mlag`, `eAPI`, `TerminAttr`) inside Linux containers (~512 MB–1 GB RAM each)—making full pre-deployment ANTA digital-twin testing practical on every Git Pull Request.',
      keyConcepts: [
        {
          term: 'Licensed `cEOS-lab` Image Prerequisite & Import',
          detail: '`cEOS-lab` (`cEOS64-lab-4.33.1F.tar.xz`) is proprietary Arista software requiring a registered Arista Support Portal account to download. Once downloaded legitimately, import it into Docker (`docker import cEOS64-lab-4.33.1F.tar.xz ceos:4.33.1F`); Containerlab automatically injects EOS `EOS_PLATFORM=ceoslab`, Sysdb mounts, and `veth` interface mappings.'
        },
        {
          term: 'Control-Plane Fidelity vs Hardware Silicon Limitations',
          detail: '`cEOS-lab` executes the REAL EOS control-plane binaries (`Bgp`, `Ospf`, `Mlag`, `Rib`, `Cli`, `Httpd` eAPI, `TerminAttr` gNMI), faithfully testing EVPN Type-1..5, RFC 5549 unnumbered, VARP, MLAG, Config Sessions, and AVD/ANTA. However, software forwarding (`Linux` / `EosSdk` software switch) CANNOT emulate merchant-silicon ASIC hardware TCAM limits, cut-through latency, LANZ microburst queues, RoCEv2 PFC/ECN hardware buffers, or 400G RS-FEC optics!'
        },
        {
          term: 'Containerlab Topology (`*.clab.yml`) & Host Emulation',
          detail: 'Define `kind: arista_ceos` nodes for Spines/Leaves, `startup-config:` pointing straight to AVD `intended/configs/<host>.cfg`, and lightweight `alpine` / `ghcr.io/srl-labs/network-multitool` containers with bonded LACP `teamd`/`bonding` interfaces to test real dual-homed MLAG/ESI-LAG failover!'
        },
        {
          term: 'Automated Failure Injection (`containerlab` / `tc netem` / eAPI)',
          detail: 'Inject realistic faults programmatically without physical cables: `docker exec clab-dc-spine1 ip link set eth1 down` (link loss), `tc qdisc add dev eth1 root netem delay 50ms loss 1%` (brownout/BFD stress), or graceful BGP shutdown checks before verifying ANTA converges.'
        }
      ],
      architectureDetails: [
        'cEOS-lab BFD & Timer Calibration: Because `cEOS-lab` runs BFD inside Linux user-space rather than hardware ASIC offload, aggressive `50ms x 3` BFD timers under heavy CPU CI load can experience false flaps! In Containerlab `.clab.yml` overrides, use relaxed lab BFD timers (`300ms x 3`) or validate control-plane state while reserving hardware BFD timer stress-testing for physical testbeds.',
        'Preconditions & Operational Risk Warning: Never deploy `cEOS-lab` images or configs onto production networks, never redistribute proprietary `cEOS-lab` tarballs publicly or commit them to Git repositories, and never assume a clean `cEOS-lab` pass validates hardware TCAM capacity (`show hardware capacity`) or RoCEv2 PFC/ECN tuning on physical 7050X/7060X/7280R3 switches.',
        'Deterministic Lab Cleanup & Reset: Always destroy test topologies cleanly (`containerlab destroy -t fabric.clab.yml --cleanup`) so residual Docker bridges, `veth` pairs, and stale `startup-config` mounts do not pollute subsequent CI runs.'
      ],
      cliConfigs: [
        {
          title: 'Containerlab 2-Spine / 2-MLAG-Leaf + Linux Host Topology (`dc_twin.clab.yml`)',
          platform: 'Containerlab + Arista cEOS-lab (Licensed Image Required)',
          code: `name: dc-arista-twin
mgmt:
  network: clab-mgmt
  ipv4-subnet: 192.168.100.0/24

topology:
  nodes:
    spine1:
      kind: arista_ceos
      image: ceos:4.33.1F
      mgmt-ipv4: 192.168.100.101
      startup-config: intended/configs/SPINE-01.cfg
    spine2:
      kind: arista_ceos
      image: ceos:4.33.1F
      mgmt-ipv4: 192.168.100.102
      startup-config: intended/configs/SPINE-02.cfg
    leaf1:
      kind: arista_ceos
      image: ceos:4.33.1F
      mgmt-ipv4: 192.168.100.11
      startup-config: intended/configs/LEAF-01.cfg
    leaf2:
      kind: arista_ceos
      image: ceos:4.33.1F
      mgmt-ipv4: 192.168.100.12
      startup-config: intended/configs/LEAF-02.cfg
  links:
    - endpoints: ["spine1:eth1", "leaf1:eth1"]
    - endpoints: ["spine1:eth2", "leaf2:eth1"]
    - endpoints: ["spine2:eth1", "leaf1:eth2"]
    - endpoints: ["spine2:eth2", "leaf2:eth2"]
    - endpoints: ["leaf1:eth49", "leaf2:eth49"]
    - endpoints: ["leaf1:eth50", "leaf2:eth50"]`
        },
        {
          title: 'Containerlab Lifecycle, Failure Injection & Clean Teardown Commands',
          platform: 'Linux Shell (Containerlab CLI)',
          code: `# 1. Deploy digital twin from AVD intended configs
containerlab deploy -t dc_twin.clab.yml

# 2. Inject link-down failure on Spine-1 -> Leaf-1 uplink (eth1)
containerlab tools netem set -n clab-dc-arista-twin-leaf1 -i eth1 --loss 100

# 3. Verify BGP / MLAG reconvergence & run ANTA assertions against lab eAPI
# anta nrfu -i lab_inventory.yml -c anta_catalog.yml

# 4. Restore link & clean destroy
containerlab tools netem reset -n clab-dc-arista-twin-leaf1 -i eth1
containerlab destroy -t dc_twin.clab.yml --cleanup`
        }
      ],
      expected: 'Simulated evidence: `containerlab deploy` boots all 4 `cEOS-lab` containers with AVD-generated `startup-config` files in ~45 seconds; cutting `leaf1:eth1` triggers clean BGP withdrawal onto `spine2` (`eth2`) while `anta nrfu` confirms MLAG `Active` and zero EVPN blackhole.',
      troubleshooting: [
        {
          symptom: '`cEOS-lab` container fails to boot or complains about interface naming (`Et1` vs `eth1`) from production AVD configs',
          causes: [
            'Production hardware uses `Ethernet1/1` (`7060X` / `7280R3`) or `Ethernet49/1` breakout notation while default `cEOS` maps `eth1` -> `Ethernet1` unless `Eos` interface mapping (`ceos-config` / `intf-mapping`) is configured.'
          ],
          resolution: [
            'Use Containerlab\'s EOS interface mapping file (`IntfMapping.json`) or AVD `ceos_lab` hardware overrides so `Ethernet1/1` maps cleanly to Linux `eth1` inside the digital twin.'
          ]
        },
        {
          symptom: 'MLAG peer-link (`eth49-50`) fails LACP bundling or BGP unnumbered fails in `cEOS-lab`',
          causes: [
            'Linux kernel bridge/veth forwarding dropped LACP/LLDP slow-protocol multicast frames (`01:80:c2:00:00:02`) or `ipv6` was disabled inside Docker container sysctls.'
          ],
          resolution: [
            'Use direct Containerlab point-to-point `veth` links (never an intermediate unconfigured Linux bridge without `group_fwd_mask`) and verify `sysctl net.ipv6.conf.all.disable_ipv6=0` on the Docker host.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Which production risks CAN a Containerlab `cEOS-lab` digital twin reliably catch before deployment, and which risks MUST still be verified on physical hardware?',
          a: 'Short answer: `cEOS-lab` catches 100% of control-plane, syntax, AVD YAML, BGP/EVPN policy, MLAG consistency, and eAPI/ANTA logic bugs—but CANNOT validate hardware ASIC limits or wire-speed physics.\n\nCannot test in cEOS: Hardware TCAM/FlexRoute exhaustion (`show hardware capacity`), cut-through latency, LANZ microburst buffer thresholds, RoCEv2 PFC/ECN WRED tuning, and 400G/800G optical RS-FEC or DOM margins.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can `cEOS-lab` test a full 12-switch EVPN-VXLAN topology on a single CI runner where `vEOS-lab` KVM VMs would exhaust RAM?',
          a: 'Short answer: `cEOS-lab` shares the host Linux kernel and runs only EOS user-space processes inside lightweight containers (~512 MB–1 GB RAM each), whereas each `vEOS-lab` VM boots a separate hypervisor + kernel (~4 GB RAM).\n\nBenefit: Teams can spin up ephemeral digital twins inside GitLab/GitHub Actions PR pipelines, run `anta nrfu`, and tear down in under 3 minutes.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Digital Twin Design & Failure-Injection Matrix for Containerlab `cEOS-lab`',
        objectives: [
          'Author a `.clab.yml` file binding AVD-generated configs to `ceos:4.33.1F` nodes.',
          'Define a reproducible failure-injection matrix (uplink cut, Peer-Link failure, Spine loss) verified by ANTA.'
        ],
        steps: [
          'Write `dc_twin.clab.yml` for 2 Spines + 2 MLAG Leaves + 2 Alpine test hosts (note licensed Arista `cEOS-lab` image prerequisite).',
          'Map physical `Ethernet1/1` vs `cEOS` `eth1` using an `IntfMapping.json` or consistent AVD lab profile.',
          'Document exact failure-injection commands (`ip link down`, `tc netem`) and expected `anta nrfu` pass/fail assertions for each scenario.'
        ]
      },
      references: [
        { label: 'Arista AVD & Containerlab Digital Twin Docs', url: 'https://avd.arista.com/5.0/index.html' },
        { label: 'Arista ANTA Testing on cEOS-lab Guide', url: 'https://anta.arista.com/stable' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 25. arista-buffer-voq-cutthrough-arch
  // ===========================================================================
  addTopic(
    CAT_AI_HIGHPERF,
    SUB_AI_SILICON,
    {
      id: 'arista-buffer-voq-cutthrough-arch',
      title: 'Silicon Buffers: StrataXGS Shared Cut-Through vs Jericho VOQ Deep-Buffer Architecture',
      level: 'Architect',
      studyTime: '2.5 hours',
      tags: ['StrataXGS', 'Trident', 'Tomahawk', 'Jericho', 'VOQ', 'Cut-Through', 'Deep-Buffer'],
      reviewDate: '2026-12-17',
      designBrief: 'Choose the right Arista hardware silicon family by contrasting Broadcom StrataXGS shared-buffer cut-through switches (7050X/7060X) against Broadcom StrataDNX Jericho VOQ deep-buffer platforms (7280R/7500R/7800R).',
      overview: 'Arista differentiates its switching portfolio cleanly across two Broadcom merchant-silicon families—and deploying the wrong ASIC in the wrong role causes chronic tail drops or unnecessary CAPEX. **StrataXGS (`Trident` / `Tomahawk` — 7050X3, 7060X5/X6, 7368X)** prioritizes ultra-low sub-microsecond cut-through latency with compact on-die shared packet buffers (tens to ~160 MB), whereas **StrataDNX (`Jericho2` / `Jericho2c+` / `Jericho3-AI` — 7280R3, 7500R3, 7800R3/R4)** delivers massive gigabyte-scale **HBM/DRAM deep buffers** and **Virtual Output Queuing (VOQ)** to absorb speed mismatches,WAN/DCI bursts, and storage/AI incast without Head-of-Line (HoL) blocking.',
      keyConcepts: [
        {
          term: 'StrataXGS Shared-Buffer Cut-Through (7050X / 7060X)',
          detail: 'On-die SRAM packet memory (e.g., 32 MB on 7050X3 up to 132–160+ MB on Tomahawk 4/5 7060X5/X6) is dynamically shared across ports via admission thresholds (alpha/dynamic pools). Cut-through mode starts transmitting frame headers out the egress port in ~400–900 nanoseconds—ideal for symmetric 100G/400G/800G Clos tiers and ECN/PFC-governed RoCEv2.'
        },
        {
          term: 'StrataDNX Virtual Output Queuing (VOQ) & Deep Buffers (7280R3 / 7500R3 / 7800R)',
          detail: 'Instead of queueing congested packets at the egress port (where one slow port backs up shared buffers and causes HoL blocking!), **VOQ** buffers packets at the **INGRESS** packet processor inside per-egress-port virtual queues backed by gigabytes of HBM/DRAM! Packets only traverse the switch fabric when the egress port grants **credit**—100% eliminating fabric HoL blocking.'
        },
        {
          term: 'When Shared Buffers Fail: Speed Step-Down & High-BDP WAN/Storage Incast',
          detail: 'Whenever 400G/100G spines or NVMe storage arrays burst concurrently toward slower 10G/25G servers—or across a high-RTT (20–80ms) WAN/DCI circuit where TCP BDP (Bandwidth-Delay Product) demands tens of megabytes of queue absorption—shallow 32 MB buffers overflow instantly, triggering massive TCP retransmissions.'
        },
        {
          term: 'Route Scale & TCAM Trade-Offs (Jericho KBP/LEM vs Trident LPM)',
          detail: 'Jericho `R`-series platforms (`7280R3` / `7500R3`) offer 1M–2M+ FlexRoute/LPM IPv4/IPv6 routes for Border Leaves, WAN Cores, and Internet Peering, whereas `7050X`/`7060X` `X`-series switches focus on dense low-latency rack/spine switching (~100K–300K routes).'
        }
      ],
      architectureDetails: [
        'Why Mixing Cut-Through and Speed Step-Down Requires Store-and-Forward Reality: A packet entering at 100G and exiting at 25G CANNOT physically be cut-through transmitted—the egress serializer is 4x slower, forcing the switch to buffer the full packet anyway (`store-and-forward` on speed step-down)! If large 100G->25G/10G fan-ins occur continuously (e.g., distributed object storage or Hadoop/Spark shuffle without ECN), deep-buffer `7280R3` VOQ outperforms shallow buffers dramatically.',
        'Preconditions & Operational Risk Warning: Never place a shallow-buffer switch (`7050X3` 32 MB) as an Internet/DCI Border Router facing 40ms WAN RTT bursts or holding full BGP Internet tables (>950K routes)—both buffer absorption and LPM hardware tables will saturate. Conversely, do not buy expensive deep-buffer chassis where uniform 400G Clos with modern ECN/DCQCN keeps queues near zero.',
        'Deterministic Rollback & Verification Procedure: Before selecting hardware SKUs or tuning buffer `qos` dynamic thresholds (`alpha`), capture baseline `show hardware capacity`, `show qos interfaces`, and `show queue-monitor length` under peak burst traffic to prove whether drops stem from transient microbursts or persistent port oversubscription (which no buffer size can fix indefinitely!).'
      ],
      comparisonTable: {
        title: 'Arista Silicon Architecture: StrataXGS (`7050X`/`7060X`) vs StrataDNX (`7280R3`/`7500R3`/`7800R`)',
        headers: ['Architectural Metric', 'StrataXGS (Trident / Tomahawk)', 'StrataDNX (Jericho2 / 2c+ / 3-AI)'],
        rows: [
          ['Representative EOS SKUs', '7050X3 / 7050X4 / 7060X5 / 7060X6', '7280R3 / 7500R3 / 7800R3 / 7800R4'],
          ['Forwarding Latency', 'Ultra-low (~400–900 ns cut-through)', 'Store-and-forward VOQ (~2.5–5+ us)'],
          ['Buffer Architecture', 'Shared on-die SRAM (32 MB – 160+ MB)', 'External HBM/DRAM Deep Buffer (4 GB – 32+ GB)'],
          ['Congestion Isolation', 'Shared buffer pool alpha thresholds + ECN/PFC', 'Credit-based Ingress VOQ (zero HoL blocking)'],
          ['BGP / LPM Route Scale', 'DC Spine/Leaf scale (~128K–350K LPM)', 'Core / Border / Internet scale (1M–2M+ routes)'],
          ['Ideal Placement', 'Symmetric Clos Spines, Top-of-Rack Leaf, AI Rail Leaf', 'Border/DCI Gateways, Storage Incast, 400G->10G Fan-In, AI Spine']
        ]
      },
      cliConfigs: [
        {
          title: 'Inspect ASIC Hardware Buffer, Queue Drops & Platform Forwarding Mode',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Identify exact ASIC platform, route capacity & hardware drop counters
show version detail | include Architecture|Hardware
show hardware capacity
show hardware counter drop

! Inspect interface TX queue drops & cut-through configuration
show interfaces Ethernet1-48 counters queue drops
show switch-mode`
        },
        {
          title: 'Configure Safe Buffer Alpha / Dynamic Pool Admission (StrataXGS Tuning Pattern)',
          platform: 'Arista EOS 4.32 / 4.33 (7050X3 / 7060X)',
          code: `! View current QoS buffer & traffic-class threshold behavior
show qos interfaces Ethernet10
show platform trident mmu buffer-status

! Tune egress queue dynamic buffer reservation carefully (test in lab before prod):
! platform trident mmu queue profile BURST-PROFILE
!    egress queue 0 shared-buffer dynamic-limit 4
! interface Ethernet10
!    service-profile BURST-PROFILE`
        }
      ],
      expected: 'Simulated evidence: `show hardware capacity` on a `7280R3` Border Leaf confirms `1,500,000+` LPM capacity with zero queue drops during a 40ms WAN BDP burst, whereas `show interfaces counters queue drops` on a shallow-buffer switch facing a 100G-to-10G storage fan-in reveals thousands of `UQ0` tail drops.',
      troubleshooting: [
        {
          symptom: 'NVMe/iSCSI storage cluster suffers random 100x latency spikes and TCP RTOs on a 7050X3 leaf despite average link utilization staying at 25%',
          causes: [
            '100G storage nodes transmitting simultaneously to multiple 25G/10G compute clients overflow the 32 MB shared cut-through buffer during 2-millisecond synchronized fan-in bursts.'
          ],
          resolution: [
            'Confirm burst tail drops via `show interfaces counters queue drops` and `show queue-monitor length`.',
            'Enable ECN/DCTCP or pace storage fan-in, upgrade compute NICs to match storage link speed (eliminating speed step-down!), or deploy deep-buffer VOQ `7280R3` leaves for storage-heavy pods.'
          ]
        },
        {
          symptom: 'One congested 10G legacy WAN port appears to degrade burst tolerance across unrelated 100G ports on a shared-buffer switch',
          causes: [
            'Single slow egress port monopolized dynamic shared buffer pages (`alpha` limit too permissive) before dropping frames.'
          ],
          resolution: [
            'Tighten per-queue dynamic alpha limits (`mmu` / QoS profile) so one slow port drops its own excess early without starving sibling ports, or migrate slow WAN/DCI uplinks onto a VOQ `7280R3` Border Leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Virtual Output Queuing (VOQ) on an Arista 7280R3 / 7800R prevent one slow egress port from hurting traffic destined to healthy ports?',
          a: 'Short answer: VOQ buffers congested traffic at the **ingress** ASIC in per-destination queues and only schedules cells across the fabric when the egress port grants credit.\n\nMechanism: In an egress-queued switch, congested egress port A fills shared memory and causes HoL blocking or steals pool space from port B. With VOQ, packets bound for slow port A stay isolated in port A\'s dedicated ingress VOQ backed by gigabytes of HBM/DRAM—leaving port B\'s traffic flowing at full wire rate with zero interference.',
          difficulty: 'Architect'
        },
        {
          q: 'Why can a deep-buffer 7280R3 switch actually perform WORSE than a shallow-buffer 7060X5 if your application has persistent 105% egress oversubscription instead of microbursts?',
          a: 'Short answer: Deep buffers absorb transient microbursts cleanly, but under sustained >100% congestion they simply inflate queuing latency (**bufferbloat**) by tens of milliseconds instead of dropping early to trigger TCP congestion control.\n\nRule of thumb: Use deep buffers for transient fan-in/BDP bursts and speed mismatches; fix sustained congestion with more bandwidth or ECN/WRED early congestion signaling.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'ASIC Silicon Placement & Buffer Behavior Architecture Matrix',
        objectives: [
          'Match Arista StrataXGS (`7050X`/`7060X`) vs StrataDNX (`7280R3`/`7800R`) to 5 distinct enterprise data center roles.',
          'Audit `show hardware capacity` and `show interfaces counters queue drops` indicators.'
        ],
        steps: [
          'Map optimal Arista hardware families for: 1) 400G Leaf-Spine EVPN fabric; 2) Internet + Multi-Site DCI Border Leaf; 3) Mixed 100G/10G Ceph/MinIO storage leaf; 4) High-frequency low-latency trading leaf; 5) Large-scale 800G AI Spine.',
          'Explain why speed step-down (100G -> 10G) breaks pure cut-through transmission and forces buffering.',
          'Inspect `show interfaces counters queue drops` and `show hardware capacity` on an available lab node to establish baseline telemetry.'
        ]
      },
      references: [
        { label: 'Arista Data Center Switching Architectures', url: 'https://www.arista.com/en/solutions/data-center' },
        { label: 'Arista EOS Quality of Service & Buffers Guide', url: 'https://www.arista.com/en/um-eos/eos-quality-of-service' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 26. arista-microbursts-lanz-queues
  // ===========================================================================
  addTopic(
    CAT_AI_HIGHPERF,
    SUB_AI_SILICON,
    {
      id: 'arista-microbursts-lanz-queues',
      title: 'Microburst Detection & Arista LANZ (Latency Analyzer) Queue Telemetry',
      level: 'Principal',
      studyTime: '2 hours',
      tags: ['Microbursts', 'LANZ', 'Queue-Monitor', 'Latency', 'Incast', 'Telemetry'],
      reviewDate: '2026-12-17',
      designBrief: 'Uncover sub-millisecond TCP incast microbursts invisible to 5-minute SNMP/CLI polling by enabling Arista LANZ queue-depth thresholds, streaming congestion records, and correlating queue drops with ECN.',
      overview: 'A 10 Gbps or 100 Gbps port showing 18% average utilization in Grafana/SNMP can simultaneously suffer catastrophic application tail latency and TCP retransmissions. The culprit is **microbursts** (many-to-one **incast** where 32 servers reply simultaneously within 200 microseconds, filling egress queues instantaneously and dropping packets before any 1-second or 5-minute counter sees a spike). Arista **LANZ (Latency Analyzer)** monitors ASIC buffer depth at hardware microsecond resolution and logs/streams exact congestion peaks.',
      keyConcepts: [
        {
          term: 'Why Polling Blindly Misses Microbursts (100us vs 5min Nyquist Trap)',
          detail: 'Receiving 32 synchronized 64 KB chunks over 25G ports delivers ~2 MB into one egress 25G port in <500 microseconds—saturating a shallow queue cleanly while raising a 5-minute average counter by <0.01%! Only hardware queue-depth watermarks and packet-level timestamping catch it.'
        },
        {
          term: 'Arista LANZ (`queue-monitor length`) High/Low Watermarks',
          detail: 'Enabling `queue-monitor length` configures hardware ASIC congestion thresholds (`high` / `low` buffer bytes or microsecond latency triggers). Whenever any port queue crosses the `high` watermark, LANZ records exact start time, peak queue depth, duration, and congestion drop counts (`show queue-monitor length`).'
        },
        {
          term: 'LANZ Streaming Telemetry (`queue-monitor streaming` + TerminAttr)',
          detail: 'For continuous analytics across clusters, `queue-monitor streaming` pushes sub-millisecond LANZ buffer/latency protobuf records directly via gRPC or TerminAttr into CloudVision NetDB—allowing engineers to visualize exact incast timestamps aligned with application slowdowns.'
        },
        {
          term: 'Tail-Drop vs ECN Visibility in LANZ & Queue Counters',
          detail: 'Correlating `show queue-monitor length` (queue depth peaks) with `show interfaces counters queue drops` (actual dropped bytes) and ECN CE-marked counters reveals whether ECN throttled senders in time (`0` drops despite high queue occupancy) or whether buffers hit tail-drop.'
        }
      ],
      architectureDetails: [
        'Platform Applicability & LANZ Overhead: LANZ is hardware-assisted across StrataXGS (`7050X`/`7060X`) and Jericho (`7280R`/`7500R` with platform-specific `queue-monitor` units—bytes/cells vs microseconds!). Setting thresholds artificially low (e.g., 1 KB) floods the CPU/TerminAttr with benign single-packet bursts; tune thresholds thoughtfully (e.g., 100 KB–500 KB or ~100–500 us) so genuine congestion events stand out cleanly.',
        'Preconditions & Operational Risk Warning: `cEOS-lab` software switches lack real hardware ASIC MMU queues and do NOT emit realistic LANZ microburst records (`show queue-monitor` is hardware-platform dependent!). Never leave `queue-monitor length` threshold at `0` on production switches streaming to CVP—unbounded event floods can bloat TerminAttr CPU and NetDB disk.',
        'Deterministic Rollback Procedure: Record `show running-config section queue-monitor`. If aggressive LANZ thresholds generate excess telemetry volume, immediately raise the `thresholds` or run `no queue-monitor length` inside `configure session` with zero forwarding impact.'
      ],
      cliConfigs: [
        {
          title: 'Enable Arista LANZ Microburst Watermarks & Telemetry Streaming',
          platform: 'Arista EOS 4.32 / 4.33 (Hardware Platforms: 7050X / 7060X / 7280R)',
          code: `! Enable hardware queue-length congestion monitoring & streaming
queue-monitor length
queue-monitor length log 60
queue-monitor length default thresholds 524288 131072
!
! Enable LANZ streaming API for CloudVision / gRPC collectors
queue-monitor streaming
   vrf MGMT
   no shutdown`
        },
        {
          title: 'Inspect LANZ Peak Microburst History & Per-Queue Drop Counters',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Inspect recent hardware microburst congestion events & peak buffer occupancy
show queue-monitor length
show queue-monitor length Ethernet10 detail
show queue-monitor length status

! Correlate with interface TX queue drop & ECN counters
show interfaces Ethernet10 counters queue drops
show interfaces Ethernet10 counters queue detail`
        }
      ],
      expected: 'Simulated evidence: `show queue-monitor length` logs a `380 microsecond` congestion event on `Ethernet10` reaching peak occupancy `4.2 MB` (`TxLatency: 1.4 ms`, `Drops: 42 packets`) at `14:02:11.042 UTC`, pinpointing an exact synchronized distributed-storage read burst while average interface rate stayed `2.4 Gbps` (24%).',
      troubleshooting: [
        {
          symptom: 'Database/trading application complains of sudden 200ms TCP stalls every 15 minutes while SNMP graphs show smooth 20% link usage',
          causes: [
            'Periodic checkpointing/incast microbursts overflowed egress queue buffers for <1 millisecond, triggering TCP 200ms RTO stalls invisible to SNMP polling.'
          ],
          resolution: [
            'Enable `queue-monitor length` with appropriate high/low byte thresholds (`512 KB` / `128 KB`) and capture timestamps via `show queue-monitor length`.',
            'Correlate burst timestamps with job schedulers, enable ECN/DCTCP on compute endpoints, or distribute target endpoints across multiple physical NICs/ports.'
          ]
        },
        {
          symptom: '`show queue-monitor length` shows zero logged events even though `show interfaces Et10 counters queue drops` continues incrementing',
          causes: [
            'LANZ default thresholds were configured higher than the actual tail-drop threshold for that traffic-class queue (or `queue-monitor length` was missing on the chassis).'
          ],
          resolution: [
            'Check `show queue-monitor length status` and `show qos interfaces Et10` to compare active queue buffer limits against configured LANZ high/low thresholds; lower the LANZ high threshold below the queue\'s dynamic drop ceiling.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How can a 25G server port experience severe TCP packet drops (`OutDiscards` / queue drops) while 1-minute monitoring graphs report only 15% utilization?',
          a: 'Short answer: Microburst incast fills egress ASIC buffers in microseconds and drops packets long before time-averaged interface counters reflect congestion.\n\nMechanism: When 20 storage/worker nodes simultaneously respond to one client port at 25G each (500G aggregate burst), the switch egress port drains at 25G while 475G piles into MMU buffers—overflowing in <1ms. Only sub-millisecond hardware watermark telemetry like Arista LANZ (`queue-monitor length`) captures the peak queue depth and exact drop window.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can setting LANZ `queue-monitor length` thresholds too low harm switch observability or control-plane health?',
          a: 'Short answer: Overly sensitive byte/microsecond thresholds generate continuous false-positive LANZ event floods from normal brief burst absorption, overloading TerminAttr streaming bandwidth and burying genuine outage bursts.\n\nBest practice: Set thresholds meaningfully (e.g., 25–50% of typical per-port queue headroom) and tune `log` intervals cleanly.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Correlate LANZ Microburst Watermarks with Queue Drops & App Latency',
        objectives: [
          'Configure `queue-monitor length` high/low thresholds and `queue-monitor streaming`.',
          'Interpret simulated LANZ event timestamps alongside `counters queue drops`.'
        ],
        steps: [
          'Review `show queue-monitor length status` and platform-specific units (bytes/cells vs microseconds on Trident vs Jericho).',
          'Enable `queue-monitor length` with a 512 KB high / 128 KB low watermark and examine how `show queue-monitor length` distinguishes queue absorption (`0 drops`) from true buffer exhaustion (`Drops > 0`).',
          'Correlate a simulated incast burst record against TCP RTO (200 ms) calculations to explain why 15% average load can stall distributed queries.'
        ]
      },
      references: [
        { label: 'Arista EOS Latency Analyzer (LANZ) Guide', url: 'https://www.arista.com/en/um-eos/eos-latency-analyzer-lanz' },
        { label: 'Arista EOS QoS & Queue Monitoring Guide', url: 'https://www.arista.com/en/um-eos/eos-quality-of-service' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 27. arista-rocev2-rdma-pfc-ecn-dcqcn
  // ===========================================================================
  addTopic(
    CAT_AI_HIGHPERF,
    SUB_AI_SILICON,
    {
      id: 'arista-rocev2-rdma-pfc-ecn-dcqcn',
      title: 'Lossless RoCEv2 & RDMA on EOS: PFC, PFC Watchdog, ECN WRED & DCQCN',
      level: 'Architect',
      studyTime: '3 hours',
      tags: ['RoCEv2', 'RDMA', 'PFC', 'ECN', 'DCQCN', 'PFC-Watchdog', 'Lossless-Ethernet'],
      reviewDate: '2026-12-17',
      designBrief: 'Engineer deadlock-safe lossless Ethernet for RoCEv2/RDMA GPU and storage fabrics on Arista EOS—harmonizing DSCP trust/TC3 queues, ECN WRED early marking, DCQCN end-host pacing, and PFC Watchdog protection.',
      overview: 'Remote Direct Memory Access over Converged Ethernet v2 (**RoCEv2**, UDP port `4791`) bypasses kernel TCP stacks to write directly between GPU/NVMe memories at ultra-low latency—yet traditional RDMA NICs use brittle Go-Back-N retransmission that collapses throughput on even 0.1% packet loss. Achieving high-throughput lossless Ethernet on EOS requires **DCQCN** (combining **ECN** proactive rate throttling with **PFC** hop-by-hop emergency pause frames) guarded strictly by **PFC Watchdog** to prevent catastrophic pause storms.',
      keyConcepts: [
        {
          term: 'DCQCN Control Loop (ECN Marking -> Receiver CNP -> Sender Throttle)',
          detail: 'Healthy RoCEv2 relies primarily on **ECN (Explicit Congestion Notification)** rather than PFC! As egress queue depth enters the switch\'s WRED curve (`min` to `max` threshold), the switch sets ECN `CE` (`11`) bits in the IP header without dropping packets. The receiving NIC sends a **CNP (Congestion Notification Packet)** back to the sender NIC, throttling the sender\'s RDMA flow rate smoothly BEFORE buffers fill!'
        },
        {
          term: 'PFC (IEEE 802.1Qbb) as Last-Resort Safety Net (Never Primary Flow Control)',
          detail: 'If an extreme microburst spikes faster than DCQCN RTT, **Priority Flow Control (`PFC`)** pauses ONLY the dedicated lossless Traffic Class (`priority 3` / DSCP `26` or `24`) by sending `XOFF` frames upstream—while leaving normal TCP/management queues (`priority 0`) untouched! Crucial sizing rule: Ingress **headroom buffer** must absorb in-flight bytes during optical link + NIC reaction delay while `XOFF` propagates.'
        },
        {
          term: 'PFC Deadlock & PFC Watchdog (`priority-flow-control watchdog`)',
          detail: 'If a buggy NIC, stuck GPU, or L2 loop emits continuous PFC `XOFF` pause frames, pause backpressure spreads upstream hop-by-hop until the entire fabric freezes (**PFC Pause Storm / Deadlock**)! **PFC Watchdog** monitors how long any queue stays paused (e.g., `100–200 ms` timeout); if exceeded, it temporarily stops honoring PFC and **drops** packets on the stuck queue (`action drop`) for a recovery interval (`200–500 ms`)—saving the rest of the fabric!'
        },
        {
          term: 'End-to-End Trust (`qos trust dscp`) & Symmetric DSCP-to-Queue Contract',
          detail: 'Every NIC, Leaf, and Spine MUST map the exact same RoCEv2 DSCP (commonly `DSCP 26 / AF31` -> `TC 3` for RoCEv2 data, `DSCP 48 / CS6` -> `TC 6` or `TC 5` for CNP/control!) consistently—never trust un-policed DSCP on untrusted corporate desktop ports, and keep `PFC` disabled on non-RDMA ports.'
        }
      ],
      architectureDetails: [
        'ECN Thresholds Must Fire WELL Below PFC XOFF Thresholds: If PFC triggers before ECN marks enough packets, the network jerks between full-rate bursts and complete link pauses (oscillating throughput!). Always calibrate `random-detect ecn` `minimum-threshold` / `maximum-threshold` significantly lower than the ingress PFC headroom pause point.',
        'Preconditions & Operational Risk Warning: NEVER enable `priority-flow-control mode on` without enabling **PFC Watchdog** (`priority-flow-control watchdog`) in production! One malfunctioning NIC transmitting continuous `XOFF` frames without a watchdog can freeze an entire multi-rack spine/leaf pod within milliseconds. Note also that virtual `cEOS-lab` cannot test hardware ASIC PFC/ECN physics—validate hardware QoS profiles on physical `7060X5`/`7060X6`/`7800R` testbeds.',
        'Deterministic Rollback Procedure: Baseline `show qos interfaces`, `show priority-flow-control`, and `show interfaces counters queue`. If an updated ECN WRED curve causes false pauses or premature throttling, revert the `tx-queue` `random-detect` profile inside `configure session` (`commit timer 00:05:00`) cleanly without dropping live sessions.'
      ],
      cliConfigs: [
        {
          title: 'EOS RoCEv2 Lossless QoS Profile: DSCP-to-TC3, ECN WRED, PFC & PFC Watchdog',
          platform: 'Arista EOS 4.32 / 4.33 (7060X5 / 7060X6 / 7050X3 Reference)',
          code: `! Map RoCEv2 DSCP 26 -> Traffic Class 3 (Lossless) & DSCP 48 (CNP) -> TC 6
qos map dscp 26 to traffic-class 3
qos map dscp 48 to traffic-class 6
!
! Enable global PFC Watchdog to prevent fabric pause-storm deadlock
priority-flow-control all-off
priority-flow-control watchdog
priority-flow-control watchdog timeout 100 milliseconds
priority-flow-control watchdog recovery-time 200 milliseconds
priority-flow-control watchdog action drop
!
! Configure RoCEv2 port (trust DSCP, enable PFC on priority 3, ECN on TC3)
interface Ethernet1-32
   description ROCEV2-GPU-OR-FABRIC-LINK
   mtu 9214
   qos trust dscp
   priority-flow-control mode on
   priority-flow-control priority 3 no-drop
   !
   tx-queue 3
      bandwidth percent 70
      random-detect ecn minimum-threshold 150 kbytes maximum-threshold 1500 kbytes max-probability 100`
        },
        {
          title: 'Audit PFC Pause Frames, Watchdog Triggers & ECN Marking Telemetry',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Verify PFC mode, Rx/Tx pause frame counters & Watchdog interventions
show priority-flow-control status
show priority-flow-control counters detail
show priority-flow-control watchdog

! Verify ECN CE-marked packet counters & TX queue drops on TC3
show interfaces Ethernet1-8 counters queue detail
show qos interfaces Ethernet1`
        }
      ],
      expected: 'Simulated evidence: Under synchronized AI AllReduce load, `show interfaces counters queue detail` logs rising `ECN Marked` packets on `tx-queue 3` while `PFC Tx/Rx Pause` stays near zero and `PFC Watchdog` reports `0` forced drops—proving DCQCN rate pacing kept queues below emergency XOFF pause thresholds.',
      troubleshooting: [
        {
          symptom: 'Entire GPU pod stalls with zero throughput while unrelated SSH/telemetry traffic on TC0 also degrades during storage writes',
          causes: [
            'A stuck NIC or faulty optic is continuously transmitting PFC `XOFF` frames on priority 3, and `PFC Watchdog` was either disabled or set to `action errdisable` / high timeout, causing pause backpressure to propagate up through the spines.'
          ],
          resolution: [
            'Run `show priority-flow-control counters detail` (`RxPause` continuously incrementing on one port while `TxPause` radiates on all other ports!) to isolate the downstream culprit.',
            'Enable `priority-flow-control watchdog action drop` immediately, shut/reset the offending NIC or port, and verify `TxPause` stops radiating.'
          ]
        },
        {
          symptom: 'PFC pause frames spike heavily (`RxPause` / `TxPause` high) even though `ECN Marked` counters on `tx-queue 3` remain `0`',
          causes: [
            'Server NICs are NOT setting ECN-capable (`ECT(0)`/`ECT(1)`) bits in outgoing RoCEv2 IP headers, OR switch `random-detect ecn` threshold was set higher than the ingress PFC pause trigger (or missing `qos trust dscp` causing RoCEv2 traffic to land in `tx-queue 0`!).'
          ],
          resolution: [
            'Verify `show qos interfaces Et1` confirms `qos trust dscp` and `DSCP 26 -> TC 3` mapping.',
            'Verify RoCEv2 NIC driver enables ECN/DCQCN (`ECT` bits set) and ensure switch `random-detect ecn` `minimum-threshold` triggers well below PFC buffer thresholds.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a well-tuned RoCEv2 DCQCN fabric aim to see rising ECN marks on `tx-queue 3` while keeping PFC pause counts near zero?',
          a: 'Short answer: ECN + DCQCN smoothly throttles individual offending RDMA flows end-to-end, whereas PFC pauses the entire link class indiscriminately and risks head-of-line backpressure or fabric pause storms.\n\nMechanism: When ECN WRED thresholds sit well below PFC headroom pause limits, congestion marks packets early -> receivers return CNPs -> senders slow down gracefully while keeping pipes full. PFC acts strictly as a last-resort emergency drop-preventer for instantaneous bursts.',
          difficulty: 'Architect'
        },
        {
          q: 'What exact outage does `priority-flow-control watchdog action drop` prevent on an Arista RoCEv2 fabric?',
          a: 'Short answer: It breaks catastrophic **PFC Pause Storms (Deadlock)** triggered when a crashed NIC or cyclic loop endlessly emits `XOFF` pause frames.\n\nDetail: Without a watchdog, endless `XOFF` propagates backward into spines and freezes every switch sharing that priority queue. The watchdog detects a queue stuck paused beyond `100ms`, ignores incoming pause frames briefly, and drops stuck queue frames cleanly so healthy workloads across the fabric keep running.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'RoCEv2 ECN/PFC/Watchdog Policy Verification & Pause-Storm Containment Drill',
        objectives: [
          'Build an end-to-end `DSCP 26 -> TC 3` lossless QoS + `PFC Watchdog` policy on EOS.',
          'Trace exact counter signatures separating healthy DCQCN ECN marking from a PFC pause deadlock.'
        ],
        steps: [
          'Inspect `show qos map` and configure `dscp 26 -> tc 3` and `dscp 48 -> tc 6` plus `priority-flow-control watchdog` (`timeout 100ms`, `recovery 200ms`, `action drop`).',
          'Check `show qos interfaces` and `show priority-flow-control status` to verify hardware policy commitment.',
          'Walk through an incident log where `TxPause` radiates across Spine-1..4 while `RxPause` is isolated to `Leaf-3 Et12`: identify the source NIC and document watchdog recovery.'
        ]
      },
      references: [
        { label: 'Arista EOS Quality of Service & ECN/PFC Guide', url: 'https://www.arista.com/en/um-eos/eos-quality-of-service' },
        { label: 'Arista Etherlink & AI RoCEv2 Architecture', url: 'https://www.arista.com/en/products/etherlink' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 28. arista-ai-cluster-clos-dlb-rail
  // ===========================================================================
  addTopic(
    CAT_AI_HIGHPERF,
    SUB_AI_SILICON,
    {
      id: 'arista-ai-cluster-clos-dlb-rail',
      title: 'AI/ML Cluster Networking: Non-Blocking Clos, DLB, Packet Spraying & Rail-Optimized Topology',
      level: 'Architect',
      studyTime: '3 hours',
      tags: ['AI-Networking', 'Clos', 'DLB', 'Packet-Spraying', 'Rail-Optimized', 'Etherlink'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect high-radix 1:1 non-blocking AI/ML GPU back-end Ethernet fabrics using Rail-Optimized Clos topologies, Arista Dynamic Load Balancing (DLB), and congestion-aware packet spraying.',
      overview: 'Enterprise data centers normally tolerate 3:1 oversubscription and static 5-tuple ECMP hashing because thousands of independent web/TCP flows smooth out hash collisions. AI/ML distributed training (`AllReduce`, `All-to-All`) flips that physics upside down: a handful of massive multi-hundred-gigabit RDMA elephant flows run synchronized barrier phases where **one hash collision slows the entire thousand-GPU job down to the slowest link (tail latency)**. Arista **Etherlink AI** solves this with **1:1 non-blocking Rail-Optimized Clos topologies**, **Dynamic Load Balancing (DLB)**, and **UEC-aligned Packet Spraying**.',
      keyConcepts: [
        {
          term: 'Why Static 5-Tuple ECMP Fails AI Training (Hash Polarization & Elephant Collisions)',
          detail: 'Two 400G GPU RDMA Queue Pair (QP) flows hitting the same spine uplink via static 5-tuple modulo hashing saturate that single link at 100% while leaving parallel spine uplinks completely idle—cutting effective cluster Job Completion Time (JCT) bandwidth by 30–50%!'
        },
        {
          term: 'Dynamic Load Balancing (DLB) & Flowlet / Congestion-Aware Routing',
          detail: 'Unlike blind static hashing, **DLB** (`load-balance` dynamic/flowlet mode on Tomahawk 4/5 `7060X5`/`7060X6` and Etherlink `7700R4`) monitors real-time egress link utilization and buffer queue depth (plus PFC state!). It places new flows or flowlet gaps onto the **least-loaded, uncongested** Spine uplink dynamically—eliminating elephant collisions without reordering in-flight bursts.'
        },
        {
          term: 'Packet Spraying & UEC (Ultra Ethernet Consortium) Out-of-Order NICs',
          detail: 'Where legacy RoCEv2 NICs require strict in-order packet arrival (forcing flowlet/flow-level DLB), modern AI NICs and **Ultra Ethernet Consortium (UEC)** transport tolerate per-packet multipathing (**packet spraying** across every equal-cost spine link simultaneously with NIC out-of-order placement)—delivering near-100% theoretical Clos bisection bandwidth!'
        },
        {
          term: 'Rail-Optimized Clos Topology (1-Hop Intra-Rail Collectives)',
          detail: 'In an 8-GPU server (`H100`/`B200`), GPU `0` on every server connects exclusively to **Rail-0 Leaf**, GPU `1` to **Rail-1 Leaf**, ..., GPU `7` to **Rail-7 Leaf**! Intra-node GPU communication stays on NVLink/NVSwitch, while cross-server GPU `k`-to-GPU `k` `AllReduce` traffic stays strictly inside a single Rail Leaf switch (zero Spine hops!), reserving Spine bandwidth strictly for cross-rail `All-to-All` transfers.'
        }
      ],
      architectureDetails: [
        '1:1 Non-Blocking Bisection Mandate for AI Back-End: Unlike front-end corporate/storage networks (which sit on separate NICs!), the GPU RDMA back-end network MUST be engineered at **1:1 non-blocking** (equal GPU downlink bandwidth and Spine uplink bandwidth per Rail Leaf) so every GPU can inject 400G/800G concurrently without oversubscription bottlenecks.',
        'Preconditions & Operational Risk Warning: NEVER enable blind per-packet spraying (`packet-spraying`) toward legacy RoCEv2 NICs that lack hardware Out-of-Order (OOO) RDMA reassembly—doing so triggers catastrophic Go-Back-N retransmissions! Match load-balancing mode (Static -> Flowlet DLB -> Per-Packet Spraying / CLB) strictly to the deployed NIC & UEC/RoCEv2 capability.',
        'Deterministic Rollback Procedure: Record baseline `show load-balance policies` and `iperf3`/NCCL `all_reduce_perf` bus-bandwidth (`algbw`/`busbw`) benchmarks. If DLB flowlet timers cause OOO drops on legacy NICs, revert immediately to static 5-tuple or Queue-Pair-aware (`qp-spray`/flowlet) hashing inside `configure session` with `commit timer`.'
      ],
      cliConfigs: [
        {
          title: 'AI Clos Dynamic Load Balancing (DLB) & Flowlet Configuration Pattern',
          platform: 'Arista EOS 4.32 / 4.33 (Tomahawk 4/5 7060X5/X6 / Etherlink Reference)',
          code: `! Enable hardware Dynamic Load Balancing (DLB) across fabric ECMP paths
ip hardware ecmp dynamic
!
! Configure DLB sampling & flowlet inactivity gap (hardware-platform specific syntax)
load-balance policies
   load-balance dlb-flowset-size 1024
   load-balance dlb-inactivity-duration 64 microseconds
   load-balance dlb-sampling-rate 16
!
! Verify active hardware load-balance & dynamic ECMP distribution:
! show load-balance policies
! show ip hardware ecmp`
        },
        {
          title: 'Audit AI Fabric Link Balance, Utilization Skew & Non-Blocking Capacity',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Check uplink load skew across all parallel AI Spine ports
show interfaces Ethernet49-64 counters rates
show interfaces Ethernet49-64 counters queue detail

! Inspect BFD/BGP ECMP width (must equal full Spine count, e.g. 8 or 16)
show ip route summary
show bgp ipv4 unicast summary`
        }
      ],
      expected: 'Simulated evidence: During an `8x400G` NCCL `AllReduce` benchmark, enabling Flowlet DLB eliminates a 42% spine uplink hash collision seen under static ECMP—balancing `Ethernet49-56` TX utilization within `±3%` across all 8 Spines and raising cluster effective `busbw` by `~38%`.',
      troubleshooting: [
        {
          symptom: 'NCCL `all_reduce_perf` achieves only ~55% of line rate even with zero CRC errors and zero PFC drops',
          causes: [
            'Static 5-tuple ECMP hashed multiple 400G RDMA Queue Pairs onto the same subset of Spine uplinks (hash polarization), starving parallel spines.',
            'Single spine uplink down or misconfigured `maximum-paths` capped ECMP at 4 instead of 8 Spines.'
          ],
          resolution: [
            'Run `show interfaces counters rates` on all Spine uplinks during the NCCL run to spot asymmetric `98%` vs `10%` uplink skew.',
            'Verify `maximum-paths` matches spine count, enable multiple QPs per GPU flow where supported, and enable Flowlet DLB (or Cluster Load Balancing / packet spraying on OOO-capable NICs).'
          ]
        },
        {
          symptom: 'Enabling per-packet spraying causes massive RDMA Go-Back-N retries and sequence errors on compute nodes',
          causes: [
            'Deployed RoCEv2 NICs run strict in-order RDMA hardware and interpreted multi-path latency jitter (>few hundred ns) as dropped packets.'
          ],
          resolution: [
            'Switch from per-packet spraying back to **Flowlet-aware DLB** (keeping bursts within a single flowlet in-order while rebalancing across flowlet idle gaps) or enable hardware OOO/Selective Repeat on compatible AI NICs.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain why a Rail-Optimized Clos topology improves GPU training Job Completion Time compared to a generic server-to-leaf rack wiring layout.',
          a: 'Short answer: Rail-optimized wiring keeps `GPU k`-to-`GPU k` `AllReduce` collective traffic inside a single Rail Leaf hop without crossing Spines—minimizing latency, buffer pressure, and spine contention.\n\nMechanism: In an 8-GPU node, GPU `0..7` communicate across nodes largely by matching rail index (`GPU 0` talks to `GPU 0` on peer nodes during ring/tree collectives). Wiring all `GPU 0` NICs to `Rail-Leaf-0` keeps intra-rail traffic single-hop while leaving Spines free for cross-rail `All-to-All` and MoE routing.',
          difficulty: 'Architect'
        },
        {
          q: 'How does Flowlet Dynamic Load Balancing (DLB) rebalance elephant flows without breaking in-order RoCEv2 NICs?',
          a: 'Short answer: DLB waits for brief microsecond idle gaps ("flowlet gaps" exceeding max path-skew latency) between bursts before shifting a flow onto a less congested Spine uplink.\n\nMechanism: Because packets within one burst stay pinned to the exact same path, packets never overtake each other out-of-order—yet as soon as a microsecond gap occurs (or new flow starts), DLB samples real-time egress queue load and steers subsequent bursts away from congested spines.',
          difficulty: 'Architect'
        }
      ],
      labExercise: {
        title: 'Design a 64-GPU (8-Node x 8-GPU) 1:1 Non-Blocking Rail-Optimized AI Fabric',
        objectives: [
          'Map exact physical ports for 8 GPU Nodes (`8x 400G` NICs each) across 8 Rail Leaves and 4 Spines at 1:1 oversubscription.',
          'Select static ECMP vs Flowlet DLB vs Packet Spraying based on NIC OOO capabilities.'
        ],
        steps: [
          'Draw the physical Rail-0..Rail-7 wiring diagram connecting GPU `k` of every server to Rail Leaf `k` (8 server ports x 400G = 3.2T downlink per Rail Leaf -> 8 x 400G uplinks split across 4 Spines = 3.2T uplink, exact 1:1!).',
          'Calculate failure capacity degradation (3 of 4 Spines surviving = 75% bisection) and verify how `ip hardware ecmp dynamic` reacts.',
          'Document separate Front-End (corporate/storage/MGMT) vs Back-End (isolated lossless RDMA) network separation rules.'
        ]
      },
      references: [
        { label: 'Arista AI Data Center Solutions & Rail Architecture', url: 'https://www.arista.com/en/solutions/ai-data-center' },
        { label: 'Arista Etherlink Portfolio & DLB / CLB', url: 'https://www.arista.com/en/products/etherlink' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 29. arista-100g-400g-800g-optics-fec
  // ===========================================================================
  addTopic(
    CAT_AI_HIGHPERF,
    SUB_AI_SILICON,
    {
      id: 'arista-100g-400g-800g-optics-fec',
      title: '100G / 400G / 800G Optics (OSFP, QSFP-DD), RS-FEC Link Budgets, Breakouts & DOM',
      level: 'Principal',
      studyTime: '2.5 hours',
      tags: ['400G', '800G', 'OSFP', 'QSFP-DD', 'RS-FEC', 'Breakouts', 'DOM'],
      reviewDate: '2026-12-17',
      designBrief: 'Engineer high-speed 100G/400G/800G physical layers on Arista EOS—selecting OSFP vs QSFP-DD form factors and DR4/FR4/LR4/SR8 optics, auditing RS-FEC pre/post-FEC error budgets, planning octal breakouts, and trending DOM metrics.',
      overview: 'Moving from 25G/100G NRZ optics to **400G and 800G PAM4** changes Layer 1 engineering fundamentally: 50G/100G PAM4 optical/copper lanes have zero tolerance for link-budget slop without **Reed-Solomon Forward Error Correction (`RS-FEC`, KP4)**. Choosing between **OSFP** (superior 15–20W+ thermal headroom for 800G/AI clusters) and **QSFP-DD**, verifying **pre-FEC BER** before CRC errors ever appear, and respecting **speed-group SerDes breakout boundaries** prevents painful rack re-cabling.',
      keyConcepts: [
        {
          term: 'OSFP vs QSFP-DD & Finned vs Flat-Top Optical Packaging',
          detail: '**QSFP-DD** preserves backward mechanical compatibility with QSFP28/QSFP56 modules (fitting campus/enterprise migrations), whereas **OSFP** provides a slightly wider thermal body with integrated heatsink fins (`finned-top` for switches vs `flat-top` for server NICs / liquid-cooled cages), handling 15–20W+ 800G DSPs (and low-power **LPO/XPO**) with lower laser junction temperatures.'
        },
        {
          term: 'Optical Standards Matrix: SR8, DR4/DR8, FR4 & LR4',
          detail: '**SR8** uses parallel OM4/OM5 multimode MPO-16 (50–100m, low cost, sensitive to dirty MPO). **DR4/DR8** uses parallel Single-Mode Fiber (SMF) MPO-12/MPO-16 up to **500m**—making 400G-DR4 -> 4x100G-DR1 and 800G-DR8 -> 2x400G-DR4 or 8x100G-DR1 breakouts trivial across structured SMF spines! **FR4** (2 km) and **LR4** (10 km) multiplex 4 wavelengths over simple **duplex LC** SMF.'
        },
        {
          term: 'Mandatory PAM4 RS-FEC (KP4) & Pre-FEC vs Post-FEC Telemetry',
          detail: 'All 400G/800G PAM4 links REQUIRE `RS-FEC` (`reed-solomon`). Even a healthy 400G fiber continuously incurs minor **Pre-FEC symbol errors** silently corrected by FEC (`Pre-FEC BER < 1e-5` nominal). Watch `show interfaces EtX phy detail`: climbing **Pre-FEC BER** predicts a failing fiber weeks BEFORE **Uncorrected Codewords** trigger Ethernet `FCS/CRC` drops!'
        },
        {
          term: 'Speed-Group / SerDes Lane Breakout Constraints (`hardware speed-group`)',
          detail: 'Breaking a 400G/800G cage into `4x100G` or `8x100G` (`interface Et1/1 speed forced 100g-1` / `100g-2` depending on 50G vs 100G SerDes!) consumes physical SerDes lanes and MAC ports—on high-density platforms, enabling a breakout or `speed-group` change on Port 1 can disable or constrain adjacent Port 2!'
        }
      ],
      architectureDetails: [
        '50G PAM4 vs 100G PAM4 Breakout Compatibility Trap: An 800G OSFP port using `8x 100G` SerDes breaks out natively to `2x 400G-DR4` (`4 lanes` each) or `8x 100G-DR` (`1 lane` of 100G PAM4 each)—it CANNOT break out to legacy `8x 100G-SR4` (`4x25G` NRZ)! Always match BOTH SerDes lane speed (25G NRZ vs 50G PAM4 vs 100G PAM4) and FEC mode (`reed-solomon` vs `fc-fec`) at both ends.',
        'Preconditions & Operational Risk Warning: NEVER disable FEC (`error-correction encoding disabled`) on 50G/100G PAM4 or 400G/800G links—the link will drop or flood massive CRCs immediately! Check `show hardware port-group` / platform datasheet before configuring `hardware speed-group` or breakouts so neighboring live cages are not unexpectedly forced down.',
        'Deterministic Rollback Procedure: Capture `show interfaces status`, `show interfaces transceiver detail`, and `show interfaces phy detail` before inserting optics or altering speed/FEC configs. If a forced `speed` or breakout edit drops an adjacent link, immediately revert `default interface EthernetX/1-8` (or `no hardware speed-group ...`) inside `configure session`.'
      ],
      cliConfigs: [
        {
          title: '400G/800G Breakout, Forced Speed & RS-FEC Alignment Example',
          platform: 'Arista EOS 4.32 / 4.33 (Platform Dependent)',
          code: `! Example: Break out 400G-DR4 port Et1/1 into 4x 100G-DR (100G PAM4 lanes)
interface Ethernet1/1-4
   speed forced 100g-1
   error-correction encoding reed-solomon
   no shutdown

! Or 400G-DR4 -> 4x 100G using 2x50G PAM4 lanes (legacy 100G-2 mode where supported):
! interface Ethernet2/1,2/3,2/5,2/7 -> speed forced 100g-2`
        },
        {
          title: 'Audit DOM Power, Pre-FEC BER, Uncorrected Codewords & SerDes Lanes',
          platform: 'Arista EOS 4.32 / 4.33 (Read-Only)',
          code: `! Inspect optical Tx/Rx power, laser bias & module temperature per lane
show interfaces Ethernet1/1 transceiver detail
show interfaces Ethernet1/1 transceiver dom

! Inspect Pre-FEC BER vs Post-FEC Uncorrected Codewords (crucial predictive check!)
show interfaces Ethernet1/1 phy detail
show interfaces Ethernet1/1 counters errors`
        }
      ],
      expected: 'Simulated evidence: `show interfaces Ethernet1/1 phy detail` reports `FEC: Reed-Solomon`, `Pre-FEC BER: 2.1e-07` (healthy well below `1e-4` limit), `Corrected Codewords: 18,402`, and `Uncorrected Codewords: 0` with `Rx Power: -1.8 dBm` across all 4 lanes—proving clean physical margin with zero packet corruption.',
      troubleshooting: [
        {
          symptom: 'Two brand-new 400G-DR4 / 100G-DR optics show healthy `-2.0 dBm` DOM Rx power on both sides, yet link stays `notconnect`',
          causes: [
            'FEC mode mismatch (one side set to `reed-solomon` KP4 while peer forced `firecode` or disabled FEC), OR SerDes lane mismatch (`100g-1` single 100G PAM4 lane vs `100g-2` dual 50G PAM4 lanes / `100g-4` quad 25G NRZ lanes!).',
            'MPO polarity flip (`Type A` vs `Type B` trunk polarity swapped Tx/Rx fiber lanes).'
          ],
          resolution: [
            'Compare `show interfaces EtX phy detail` on both peers to match exact `speed` lane count (`100g-1` vs `100g-2` vs `100g-4`) and `FEC` (`reed-solomon`).',
            'Inspect per-lane Rx power in `show interfaces transceiver detail`—missing Rx power on lane 1/4 while lanes 2/3 see light indicates MPO polarity/connector contamination.'
          ]
        },
        {
          symptom: '400G link stays Up with zero `FCS/CRC` errors, yet telemetry alerts rising `Pre-FEC BER` (`1e-4`) on Lane 3',
          causes: [
            'Micro-contamination on MPO ferrule or degraded fiber splice pushed Lane 3 close to the FEC correction cliff (`~2.4e-4` for KP4 RS-FEC), about to flip into catastrophic packet drops.'
          ],
          resolution: [
            'Trend `Pre-FEC BER` per lane via `show interfaces EtX phy detail` + TerminAttr.',
            'Schedule preventive maintenance to scope/clean the MPO connector and inspect fiber bend radius BEFORE uncorrected codewords and CRC drops start!'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `show interfaces phy detail` show thousands of FEC-corrected codewords while `show interfaces counters errors` still shows `0` FCS/CRC errors—and why does that metric still matter?',
          a: 'Short answer: RS-FEC repairs single-symbol bit errors before the Ethernet MAC evaluates the FCS, so `Pre-FEC BER` exposes physical fiber degradation weeks before `Uncorrected Codewords` trigger actual `CRC` packet drops.\n\nOperational threshold: Once `Pre-FEC BER` climbs near the RS-FEC KP4 correction limit (~`2.4e-4`), even a tiny temperature shift pushes the link off the FEC cliff into severe packet loss.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can you break out a 400G-DR4 optic cleanly into `4x 100G-DR` over SMF, yet fail to link a `4x 100G` breakout against a legacy `100G-SR4` QSFP28?',
          a: 'Short answer: Modulation and lane count mismatch—`400G-DR4` breaks into single-lane `100G PAM4` (`100g-1` on SMF), whereas legacy `100G-SR4` uses four lanes of `25G NRZ` over multimode fiber!\n\nDesign rule: Match BOTH optical media/wavelength (`SMF 1310nm` vs `MMF 850nm`) AND electrical SerDes lane architecture (`1x100G PAM4` vs `2x50G PAM4` vs `4x25G NRZ`) + RS-FEC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: '400G/800G Breakout Planning, Pre-FEC Link Budget & DOM Anomaly Audit',
        objectives: [
          'Verify SerDes lane mapping (`100g-1` vs `100g-2` vs `100g-4`) and RS-FEC compatibility.',
          'Diagnose a pre-CRC degrading optical lane using `phy detail` and `transceiver detail`.'
        ],
        steps: [
          'Build an optical compatibility table mapping 400G-DR4, 400G-FR4, 800G-DR8, and 100G-DR/FR/LR across fiber type, max reach, connector, and breakout options.',
          'Inspect simulated `show interfaces phy detail` output comparing healthy (`Pre-FEC BER 1e-8`) vs degraded (`Pre-FEC BER 1.8e-4`, `Rx -7.9 dBm` on Lane 2) states.',
          'Check platform port-group rules before configuring breakouts so adjacent cages are never unintentionally disabled.'
        ]
      },
      references: [
        { label: 'Arista EOS Layer 1 Profiles, Speeds & Breakouts', url: 'https://www.arista.com/en/um-eos/eos-layer-1-profiles' },
        { label: 'Arista EOS Transceiver Monitoring & DOM Guide', url: 'https://www.arista.com/en/um-eos/eos-transceiver-performance-monitoring?searchword=eos+9+1+overview' }
      ]
    },
    2.5
  );

  // ===========================================================================
  // 30. arista-dc-2spine-4leaf-2border-blueprint
  // ===========================================================================
  addTopic(
    CAT_AI_HIGHPERF,
    SUB_DC_BLUEPRINT,
    {
      id: 'arista-dc-2spine-4leaf-2border-blueprint',
      title: 'Enterprise DC Reference Blueprint: 2 Spines, 4 Leaves & 2 Border Leaves (EVPN-VXLAN)',
      level: 'Architect',
      studyTime: '3.5 hours',
      tags: ['Reference-Blueprint', 'Leaf-Spine', 'Border-Leaf', 'EVPN-VXLAN', 'MLAG', 'Architecture'],
      reviewDate: '2026-12-17',
      designBrief: 'Synthesize an end-to-end production-grade Arista Enterprise Data Center blueprint: 2 Spines, 4 Compute Leaves (2 MLAG Pairs), 2 Border Leaves, dual-homed servers, multi-tenant EVPN-VXLAN, redundant external L3 firewalls, OOB Management, full IP/ASN/VNI/RD/RT schema, failure scenarios, and verification plan.',
      overview: 'This capstone reference blueprint brings together every Arista EOS architectural layer into one cohesive, audit-ready enterprise data center design: **2x 7060X5 Spines (`AS 65100`)**, **4x 7050X3 Compute Leaves (`LEAF-01/02` in `AS 65101`, `LEAF-03/04` in `AS 65102`)** configured as dual-homed MLAG + Shared Anycast VTEP pairs, **2x 7280R3 Deep-Buffer Border Leaves (`AS 65199`)** peering over VRF-Lite eBGP with **2x External Firewalls / WAN Core (`AS 65000`)**, and a dedicated **Out-of-Band `vrf MGMT` (`192.168.100.0/24`)** supporting MLAG heartbeats, eAPI/gNMI, and CloudVision streaming.',
      keyConcepts: [
        {
          term: 'Underlay Fabric: RFC 7938 eBGP + RFC 5549 Unnumbered (`mtu 9214`)',
          detail: 'All 6 leaves (`4 Compute + 2 Border`) connect dual-100G/400G links to `SPINE-01` and `SPINE-02` using IPv6 Link-Local BGP Unnumbered (`ipv6 enable`, `neighbor interface Et1-2`)—requiring zero `/31` underlay IP allocations. Spines share `AS 65100`; each MLAG Leaf pair shares one ASN (`65101`, `65102`); Border Leaves run `AS 65199`. All fabric uplinks run `mtu 9214` and hardware `bfd` (`100ms x 3`).'
        },
        {
          term: 'Overlay Control & Data Plane: Multi-Tenant EVPN-VXLAN Symmetric IRB',
          detail: 'Spines act as eBGP EVPN Route Servers (`next-hop-unchanged`, `no bgp default route-target filter`, `ebgp-multihop 3`) peering with every switch\'s unique `Loopback0`. MLAG Pairs 1 & 2 share `Loopback1` Anycast VTEPs (`10.255.1.11/32` and `10.255.1.12/32`), while `BORDER-01` and `BORDER-02` use distinct VTEPs (`10.255.1.21/32` and `.22/32`) or anycast/ECMP as required. Tenants `VRF-PROD` (`L3VNI 50001`) and `VRF-DEV` (`L3VNI 50002`) stay strictly isolated.'
        },
        {
          term: 'Out-of-Band Management & MLAG Split-Brain Resilience',
          detail: 'Dedicated OOB `7010T` management switch (`vrf MGMT`, `192.168.100.0/24`) provides `Management1` connectivity for SSH/TACACS+, NTP, CloudVision `TerminAttr`, ANTA eAPI testing, and MLAG `peer-address heartbeat` (`dual-primary detection delay 5 action errdisable all-interfaces`). `Vlan4093` (`trunk group MLAGPEER`) carries intra-pair iBGP orphan transit.'
        },
        {
          term: 'North-South Security & Redundant Border Exits',
          detail: '`BORDER-01` and `BORDER-02` terminate VXLAN tunnels and peer via VRF-Lite dot1q subinterfaces (`Et48.101` for `VRF-PROD`, `Et48.102` for `VRF-DEV`) to external Firewalls / WAN Core (`AS 65000`), enforcing summary outbound prefix-lists + community loop-tags (`65199:100`) so traffic never hairpins across Border Leaves through the firewall.'
        }
      ],
      architectureDetails: [
        'Single-Point-of-Failure Elimination Checklist: 1) Every compute rack dual-homes LACP `Po10..Po40` across an MLAG pair with dual PSUs; 2) Every leaf connects to BOTH Spines across `mtu 9214` links; 3) Both MLAG pairs run `Vlan4093` iBGP + `vrf MGMT` heartbeat; 4) `BORDER-01/02` run independent 7280R3 hardware with redundant `AS 65000` Firewalls/WAN uplinks; 5) OOB `MGMT` VRF operates completely independent of the EVPN fabric data plane.',
        'Preconditions & Operational Risk Warning: Before deploying this blueprint to hardware, verify `service routing protocols model multi-agent` (requires initial reload!), validate `mtu 9214` end-to-end across all spine/leaf/border uplinks and `Vlan4094`/`Vlan4093`, confirm `ip virtual-router mac-address 00:1c:73:00:00:99` matches on ALL 6 leaves (compute + border!), and test every failure mode sequentially in Containerlab (`cEOS-lab`) + ANTA before live server cutover.',
        'Deterministic Rollback Procedure: Manage 100% of this blueprint via Arista AVD `group_vars/` in Git deployed through CloudVision Studios/Workspaces (`Change Control` per rack/tier). Any failed post-change ANTA gate (`VerifyMlagConfigSanity`, `VerifyBGPPeerCount`, `VerifyVxlanConfigSanity`) aborts further Change Control stages and executes instant NetDB Rollback + `git revert`.'
      ],
      comparisonTable: {
        title: 'Enterprise DC Blueprint: Addressing, ASN, VTEP, VNI, RD & RT Allocation Schema',
        headers: ['Node / Tenant', 'ASN / VNI', 'Loopback0 (BGP/RD)', 'Loopback1 (VTEP) / SVI', 'RD & RT / OOB MGMT IP'],
        rows: [
          ['SPINE-01 / SPINE-02', 'AS 65100 (shared)', '10.255.0.1 / .2 /32', 'N/A (Pure IP Underlay + EVPN RS)', '192.168.100.1 / .2 (`vrf MGMT`)'],
          ['LEAF-01 + LEAF-02 (MLAG-1)', 'AS 65101 (shared)', '10.255.0.11 / .12 /32', '10.255.1.11/32 (Shared VTEP)', 'V4094: 10.255.254.0/30 · MGMT .11/.12'],
          ['LEAF-03 + LEAF-04 (MLAG-2)', 'AS 65102 (shared)', '10.255.0.13 / .14 /32', '10.255.1.12/32 (Shared VTEP)', 'V4094: 10.255.254.4/30 · MGMT .13/.14'],
          ['BORDER-01 / BORDER-02', 'AS 65199 (border)', '10.255.0.21 / .22 /32', '10.255.1.21 / .22 /32', 'Ext eBGP `172.16.101.0/30` · MGMT .21/.22'],
          ['Tenant: VRF-PROD (L3/L2)', 'L3VNI 50001 / L2 10100,10110', 'VLAN 100: 10.100.0.1/24', 'VLAN 110: 10.110.0.1/24', 'RD `<Lo0>:<VNI>` · RT `50001:50001` / `10100:10100`'],
          ['Tenant: VRF-DEV (L3/L2)', 'L3VNI 50002 / L2 10200', 'VLAN 200: 10.200.0.1/24', 'Isolated from VRF-PROD', 'RD `<Lo0>:<VNI>` · RT `50002:50002` / `10200:10200`']
        ]
      },
      cliConfigs: [
        {
          title: 'ASCII Reference Architecture Diagram & Failure Domain Map',
          platform: 'Enterprise DC Blueprint (2-Spine / 4-Leaf / 2-Border / OOB)',
          code: `! =========================================================================
!  EXTERNAL WAN / FIREWALL HA PAIR (AS 65000)  <-- VRF-Lite eBGP (172.16.x)
!        |                    |
!  +-----+------+      +------+-----+
!  | BORDER-01  |======| BORDER-02  |   (7280R3 Deep Buffer, AS 65199)
!  +-----+------+      +------+-----+
!        |   \          /     |        RFC 5549 eBGP Unnumbered (MTU 9214)
!  ======+====+========+======+======  100G/400G Full Mesh Spine-Leaf Clos
!        |  /   \    /   \    |
!  +-----+------+      +------+-----+
!  |  SPINE-01  |      |  SPINE-02  |   (7060X5, AS 65100, EVPN Route Server)
!  +--+------+--+      +--+------+--+
!     |      | \        / |      |
!     |   +--+--\------/--+--+   |
!     |   |      \    /      |   |
!  +--+---+--+  +-+--+----+--+---+--+  +---------+
!  | LEAF-01 |==| LEAF-02 |  | LEAF-03 |==| LEAF-04 |  (7050X3 MLAG Pairs)
!  +----+----+  +----+----+  +----+----+  +----+----+
!       |  Po10/20   |            |  Po30/40   |       Dual-Homed Servers
!      [ Server Cluster 1 ]      [ Server Cluster 2 ]  (Anycast GW VRF-PROD/DEV)
!
!  [ OOB MGMT Switch: 192.168.100.0/24 (vrf MGMT) ] -> Management1 on ALL nodes
!    Carries: MLAG Heartbeat, TerminAttr CVP, eAPI/ANTA, SSH/TACACS+, NTP
! =========================================================================`
        },
        {
          title: 'Blueprint Verification Matrix & Model Validation Commands',
          platform: 'Arista EOS 4.32 / 4.33 (End-to-End Fabric Audit)',
          code: `! === 1. Underlay & BFD Health (Run on Leaves, Borders & Spines) ===
show bgp ipv4 unicast summary
show bfd peers
show ip route 10.255.1.0/24 longer-prefixes

! === 2. MLAG Split-Brain & Orphan Readiness (LEAF-01..04) ===
show mlag detail
show mlag config-sanity
show ip virtual-router

! === 3. Multi-Tenant EVPN Overlay & VXLAN Data Plane ===
show bgp evpn summary
show vxlan config-sanity
show vxlan vtep
show ip route vrf VRF-PROD
show ip route vrf VRF-DEV

! === 4. Border Leaf External Peering & MTU Confirmation ===
show bgp vrf VRF-PROD ipv4 unicast summary
ping 10.255.1.21 source 10.255.1.11 size 9050 df-bit`
        }
      ],
      expected: 'Simulated evidence: Under full fabric ANTA + CLI verification, all 6 leaves report `MLAG: Active` (`0` sanity errors), `SPINE-01/02` maintain 6 Established EVPN peers, `VRF-PROD` routes isolate cleanly from `VRF-DEV`, `ping size 9050 df-bit` confirms jumbo VXLAN headroom, and dropping any single Spine, Border Leaf, or MLAG peer yields sub-second recovery with 0% dual-homed server loss.',
      troubleshooting: [
        {
          symptom: 'Failure Scenario A: `SPINE-01` reloads unexpectedly OR `LEAF-01` Peer-Link cuts simultaneously while `MGMT` heartbeat remains live',
          causes: [
            'Dual-Spine loss reduces fabric uplink capacity by 50% (handled via ECMP/BFD); Peer-Link cut triggers MLAG dual-primary protection on `LEAF-02`.'
          ],
          resolution: [
            'Verify surviving `SPINE-02` carries 100% ECMP underlay & EVPN signaling (`show bgp evpn summary` stays `Estab`).',
            'On `LEAF-02`, verify `show mlag detail` detected dual-primary over `vrf MGMT` heartbeat and cleanly errdisabled `LEAF-02` server ports so `LEAF-01` forwards 100% without MAC flaps until the Peer-Link fiber restores.'
          ]
        },
        {
          symptom: 'Failure Scenario B: `BORDER-01` loses its external Firewall link (`Et48.101`) OR `VRF-PROD` servers on `LEAF-01` lose internet/WAN access while `VRF-DEV` works',
          causes: [
            '`BORDER-01` continued advertising `0.0.0.0/0` into EVPN via a static default route without BFD tracking or `aggregate-address` conditional export—blackholing `VRF-PROD` traffic away from healthy `BORDER-02`!'
          ],
          resolution: [
            'Never advertise static `0.0.0.0/0` blindly from Border Leaves; originate `0.0.0.0/0` dynamically from external Firewall/WAN eBGP (`Et48.101` + `bfd`) so losing `Et48.101` immediately withdraws `BORDER-01`\'s Type-5 default route and shifts all `VRF-PROD` egress onto `BORDER-02`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'In this 2-Spine, 4-Leaf, 2-Border blueprint, why do we specify `7060X5` for Spines, `7050X3` for Compute Leaves, and `7280R3` for Border Leaves?',
          a: 'Short answer: Each silicon tier matches its workload physics—ultra-low-latency 100G/400G cut-through fan-out on Spines/Leaves versus deep-buffer VOQ + large LPM route scale on Border Leaves.\n\nDetail: Compute leaves (`7050X3`) give cost-effective 25G/100G server density + 100G/400G uplinks; Spines (`7060X5`) provide high-radix symmetric 100G/400G Clos switching; Border Leaves (`7280R3`) sit at the WAN/Firewall speed step-down boundary (`400G/100G` fabric -> `10G/25G/100G` WAN/FW) requiring gigabyte VOQ buffers to absorb high-BDP bursts plus 1M+ LPM route scale for corporate/Internet tables.',
          difficulty: 'Architect'
        },
        {
          q: 'If `BORDER-01` loses its physical WAN/Firewall connection (`Et48`) while staying connected to `SPINE-01/02`, how do you guarantee compute leaves stop sending `VRF-PROD` external traffic to `BORDER-01`?',
          a: 'Short answer: Originate external routes (`0.0.0.0/0` and WAN summaries) dynamically via BFD-protected eBGP from the Firewalls/WAN Core into `VRF-PROD` rather than configuring static default routes on Border Leaves.\n\nMechanism: When `Et48` or its BFD session fails, `BORDER-01` immediately withdraws its EVPN Type-5 `0.0.0.0/0` route from `SPINE-01/02`, forcing `LEAF-01..04` to install `BORDER-02` as sole next-hop within ~300ms.',
          difficulty: 'Architect'
        },
        {
          q: 'Trace every failure scenario that keeps dual-homed `Server Cluster 1` (`Po10` on `LEAF-01/02`) online with zero manual intervention in this reference architecture.',
          a: 'Short answer: Single NIC/cable failure (LACP failover), single Spine failure (ECMP + BFD), single Border Leaf failure (Type-5 withdrawal to `BORDER-02`), single PSU failure (A+B power feeds), and Peer-Link cut (OOB `vrf MGMT` heartbeat triggers Secondary errdisable on `LEAF-02`).\n\nResidual risk: An un-redundant single-homed orphan server connected ONLY to `LEAF-01` will still drop during a `LEAF-01` reload—highlighting why critical workloads must always dual-home via MLAG or ESI-LAG.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Capstone Blueprint Design Review, Addressing Audit & End-to-End Failure Table',
        objectives: [
          'Verify zero overlapping CIDRs, ASNs, VNIs, RDs, and RTs across the 8-switch blueprint.',
          'Simulate/trace 4 simultaneous failure modes (Spine cut, Peer-Link cut, Border eBGP cut, Jumbo MTU clip) against expected CLI/ANTA verification outputs.'
        ],
        steps: [
          'Audit the schema table (`SPINE-01..02`, `LEAF-01..04`, `BORDER-01..02`, `VRF-PROD`, `VRF-DEV`) ensuring unique `Loopback0`, shared MLAG `Loopback1`, distinct `Vlan4094`/`Vlan4093`, and non-overlapping L2/L3VNIs.',
          'Map the exact Containerlab + AVD `group_vars` structure needed to build this 8-switch topology cleanly in a CI digital twin.',
          'Execute the 4-step verification checklist (`Underlay/BFD` -> `MLAG` -> `EVPN/VXLAN` -> `Border/MTU`) and verify every ANTA check matches design expectations.'
        ]
      },
      references: [
        { label: 'Arista Validated Designs (AVD) L3LS EVPN Blueprint', url: 'https://avd.arista.com/5.0/index.html' },
        { label: 'Arista Data Center EVPN-VXLAN Architecture', url: 'https://www.arista.com/en/solutions/data-center' },
        { label: 'Arista EOS EVPN & Border Leaf Design Guide', url: 'https://www.arista.com/en/um-eos/eos-evpn-overview' }
      ]
    },
    3.5
  );
})();
