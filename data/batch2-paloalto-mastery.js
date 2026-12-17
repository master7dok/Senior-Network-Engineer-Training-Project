// Batch 2 Deep Palo Alto Networks Enterprise Engineering Progression (PAN-OS 11.1 / 11.2 / 12.1)
// Adds 15 substantial non-duplicative PAN-OS enterprise lessons across existing palo-alto categories
// and defines window.PAN_ADVANCED_EXERCISES (Advanced Missions 31-45) without mutating window.PAN_PATH.
(() => {
  'use strict';

  const pan = (window.LEARNING_HUB && window.LEARNING_HUB.vendors || []).find(v => v.id === 'palo-alto');
  if (!pan) return;

  const ensureSubcategory = (catId, subDef) => {
    const cat = pan.categories.find(c => c.id === catId);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catId, subDef, topic) => {
    const sub = ensureSubcategory(catId, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
    }
  };

  const SUB_FLOW_IDENTITY = {
    id: 'pan-packet-flow-identity',
    name: 'SP3 Internals, Zone Defense, App-ID & Identity Engineering',
    summary: 'Deep dataplane session lifecycle, Zone/DoS/Packet Buffer protection layers, App-ID dependency resolution & overrides, and resilient User-ID / Cloud Identity Engine design.'
  };

  const SUB_DECRYPT_PKI_GP = {
    id: 'pan-decryption-pki-gp',
    name: 'TLS Decryption, PKI Revocation & GlobalProtect SAML Engineering',
    summary: 'SSL Forward Proxy vs Inbound Inspection mechanics, Sub-CA hierarchy, CRL/OCSP timeout traps, and Entra SAML / Split-Tunnel / HIP architecture.'
  };

  const SUB_ROUTING_NAT_DEEP = {
    id: 'pan-routing-nat-deep',
    name: 'Multi-VR Route Leaks, PBF Symmetry & DIPP Oversubscription',
    summary: 'Multiple Virtual Routers, inter-VR next-vr leaks, PBF symmetric return vs ECMP, and DIP/DIPP port allocation & exhaustion telemetry.'
  };

  const SUB_HA_PANORAMA_OPS = {
    id: 'pan-ha-panorama-recovery',
    name: 'Active/Active HA, Panorama Stacks & Config RBAC Governance',
    summary: 'Active/Active session owner vs setup over HA3, split-brain recovery, Template Stack priority, Device Group hierarchy, partial commits & RBAC.'
  };

  const SUB_OPS_RUNBOOKS = {
    id: 'pan-ops-lifecycle-runbooks',
    name: 'Dataplane Telemetry, RMA/MRT Recovery & Branch Lifecycle Capstone',
    summary: 'Log pipeline ring buffers to Panorama/Syslog, DP CPU/buffer triage, RMA/Maintenance Mode recovery, HA upgrades & green-field branch lifecycle.'
  };

  // ---------------------------------------------------------------------------
  // 1. pan-sp3-session-lifecycle
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    SUB_FLOW_IDENTITY,
    {
      id: 'pan-sp3-session-lifecycle',
      title: 'SP3 Internals: Ingress Parsing, Slowpath vs Fastpath, App-ID/CTD & Hardware Offload',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Trace PAN-OS SP3 packet processing from L2 ingress parsing and Slowpath session installation through Fastpath Content-ID inspection and FPGA hardware offload eligibility.',
      tags: ['SP3', 'Slowpath', 'Fastpath', 'Session Lifecycle', 'App-ID', 'Content-ID', 'Hardware Offload', 'PAN-OS 11.2'],
      overview: 'Unlike Cisco ASA/FTD (Snort process handoffs) or multi-proxy appliances that copy packets sequentially between separate user-space daemons, Palo Alto Networks Single-Pass Parallel Processing (SP3) reads packet payloads once into shared dataplane memory while parallel engines evaluate App-ID, User-ID, and Content-ID (CTD) signatures simultaneously. Mastering exact transitions between Ingress Parsing, Slowpath session setup, Fastpath App-ID reclassification, and FPGA/ASIC hardware offload is essential when diagnosing microsecond latency, unexpected mid-stream drops, or dataplane CPU saturation.',
      keyConcepts: [
        {
          term: 'Ingress Parsing & L2–L4 Sanity Gates',
          detail: 'Before session lookup, the dataplane NIC driver and ingress parser validate Ethernet FCS/VLAN tags, IP header length/checksums, TCP flags (`tcp-reject-non-syn`), Zone Protection Profiles, and DoS/Packet Buffer thresholds. Invalid frames drop immediately with global counters (`flow_rcv_dot1q_tag_err`, `flow_tcp_non_syn_drop`) without touching the session table.'
        },
        {
          term: 'Slowpath Session Setup (`INIT` -> `ACTIVE`)',
          detail: 'Packet 1 (SYN or first UDP datagram) misses the session hash table and enters Slowpath: route/PBF lookup -> NAT policy lookup -> post-DNAT second route lookup -> Security Policy lookup (against Pre-NAT IP and Post-NAT Zone) -> session allocation (`INIT` then `ACTIVE` in both c2s and s2c flow entries).'
        },
        {
          term: 'Fastpath & Stream-Based Content-ID (CTD)',
          detail: 'Subsequent packets match the 6-tuple session entry directly (`Fastpath`), bypassing rulebases. When an Allow policy attaches Security Profiles or SSL Decryption, TCP segments pass through the TCP proxy/reassembly ring into the Content-ID (CTD) Uniform Signature Engine for IPS, AV, Anti-Spyware, URL, and WildFire scanning.'
        },
        {
          term: 'App-ID Mid-Stream Classification & Shift',
          detail: 'During TCP handshake, the session initializes as `undecided` / `incomplete`. As L7 bytes arrive, decoders classify base protocols (`web-browsing`, `ssl`) and shift to granular sub-apps (`ms-teams`, `github-base`). Each shift triggers Security Policy re-evaluation; if the new App-ID or port violates `application-default`, PAN-OS tears down the flow immediately.'
        },
        {
          term: 'Hardware / FPGA Session Offload (`flow_offload`)',
          detail: 'On mid/high-end PA-Series hardware (PA-3400/5400/7000), once App-ID stabilizes (final app identified) and no ongoing L7 Content-ID, SSL decryption, or QoS shaping requires DP CPU inspection, PAN-OS marks the session `offload: yes`, shifting packet forwarding directly to the Tiger/ASIC/FPGA fabric.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: An enterprise perimeter firewall (PA-3420/PA-5420 HA pair) processes 18 Gbps of mixed corporate SaaS (`ssl` decrypted), un-decrypted bulk database replication (`oracle`/`postgresql` between TRUST and DC-CORE), and voice/RTP media. Engineers must guarantee sub-millisecond forwarding for bulk replication via hardware offload while keeping L7 Content-ID active on internet-bound flows.',
        'GUI & CLI Inspection Surfaces: View global session parameters and TCP settings under `Device > Setup > Session > Session Settings` and `Device > Setup > Content-ID`. Inspect live session offload flags, exact App-ID transition state, and hardware offload eligibility via `show session info` and `show session id <ID>` (look for `offload: yes` vs `no`, `c2s/s2c` NAT tuples, and `ctd_state`).',
        'Key Parameter Meanings & Common Mistake: Enabling `Disable Hardware Offload` globally (or attaching heavy File Blocking / Vulnerability / Decryption profiles to high-rate internal database backup rules) prevents `flow_offload`, forcing 10+ Gbps elephant flows onto single DP CPU cores. Similarly, setting `tcp-reject-non-syn = no` globally to mask upstream asymmetric routing silently breaks App-ID decoders and NAT state.',
        'Preconditions & Operational Risk Warning: Always save a named XML snapshot (`save config to pre-session-tune.xml`) before adjusting `Device > Setup > Session` timers, `tcp-reject-non-syn`, or disabling/enabling hardware offload. Toggling session offload or TCP proxy settings mid-day can force existing active high-rate sessions out of FPGA hardware back into DP CPU, triggering an immediate DP CPU spike.',
        'Deterministic Rollback Procedure: (1) If disabling offload or modifying session/TCP parameters spikes DP CPU (`show running resource-monitor second last 30` > 80%), immediately revert the `set deviceconfig setting session ...` or profile change (`load config from pre-session-tune.xml` and `commit`); (2) Clear only newly affected un-offloaded test sessions if stale flags persist (`clear session id <ID>`); (3) Confirm `show session info` offload counters resume incrementing.'
      ],
      cliConfigs: [
        {
          title: 'Inspecting SP3 Session Settings, Offload Eligibility & TCP Reassembly Controls',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Device > Setup > Session | Configure CLI)',
          code: `configure
# Verify hardware offload remains enabled globally (default on supported PA hardware)
# GUI: Device > Setup > Session > Session Settings
set deviceconfig setting session offload yes
set deviceconfig setting session tcp-reject-non-syn yes
set deviceconfig setting session packet-buffer-protection-enable yes

# Configure deterministic session rematch on policy/HIP updates
set deviceconfig setting session rematch yes

# Verify candidate diff before committing
exit
configure
show config diff
commit validate
commit`
        },
        {
          title: 'Deep Session Lifecycle, Hardware Offload & SP3 Pipeline Counter Verification',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Inspect global session capacity, CPS, and hardware offload counts
show session info

# 2. Inspect a specific active flow for c2s/s2c state, App-ID, CTD, and offload flag
show session all filter source 10.10.20.15 destination 172.16.40.80
show session id 104829

# 3. Correlate Slowpath vs Fastpath vs CTD vs Offload counters in real time
show counter global filter delta yes category flow
show counter global filter delta yes category ctd
show counter global filter delta yes aspect offload

# 4. Inspect per-core DP CPU vs hardware offload health
show running resource-monitor second last 30`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show session info` displays active sessions (e.g., `14,820 / 1,048,576`), `Hardware offload: Enabled`, and active offloaded flow count (`6,410`). `show session id 104829` outputs matching `c2s` and `s2c` 6-tuples, `Application: ssl`, `rule: ALLOW-CORP-SAAS`, `session synced to HA peer: True`, and `offload: yes` (or `offload: no` when Content-ID / SSL decryption remains active on the stream).',
      comparisonTable: {
        title: 'PAN-OS SP3 Pipeline Stages: Cisco ASA/FTD Mental Mapping',
        headers: ['SP3 Stage', 'Primary Mechanism', 'Cisco ASA / FTD Equivalent', 'Key PAN-OS Failure Counter'],
        rows: [
          ['Ingress & Zone/DoS Check', 'L2–L4 sanity, Zone Protection, PBP check', 'Interface ACL + Threat Detection', 'flow_tcp_non_syn_drop, flow_dos_drop'],
          ['Slowpath Setup', 'Route/PBF -> NAT -> Post-NAT Route -> Security Policy', 'ASP Slowpath + Snort Verdict', 'flow_policy_deny, flow_nat_no_nat_ip'],
          ['Fastpath + App-ID', 'Session hash lookup + stream L7 decoder shift', 'Fastpath + Snort AppID', 'flow_appid_shift_deny, flow_fwd_l3_noarp'],
          ['Content-ID (CTD) & Decrypt', 'Single-pass TCP proxy + Uniform Signature Engine', 'Separate Snort IPS/AMP engine', 'ctd_err_bypass, proxy_cert_validation_fail'],
          ['Hardware Offload', 'FPGA/ASIC bypass after final App-ID (no L7 CTD)', 'ASA/FTD Flow Offload (FXOS/NPU)', 'flow_fpga_offload_err (falls back to DP CPU)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Latency spikes and single-core DP CPU hits 95%+ during nightly 10 Gbps database replication despite PA-5410 hardware offload capability.',
          causes: [
            'The Security Policy matching database replication attaches a Security Profile Group (`Vulnerability` / `File Blocking`) or SSL Decryption rule, forcing every packet onto DP CPU instead of FPGA offload.',
            'Hardware session offload was globally disabled (`set deviceconfig setting session offload no`) during an earlier packet capture.'
          ],
          resolution: [
            'Inspect `show session id <ID>` on the elephant flow and verify `offload: no` plus the reason/flags; check `show session info` to verify global offload is enabled.',
            'Move internal encrypted DB replication between verified DC VLANs onto a dedicated least-privilege policy without redundant L7 File Blocking/AV (or validate whether IPS-only profile is required) so FPGA offload engages after App-ID locks.'
          ]
        },
        {
          symptom: 'Session initializes cleanly during TCP 3-way handshake, then drops immediately after 2–3 packets with `session-end-reason: policy-deny`.',
          causes: [
            'Slowpath allowed TCP SYN optimistically under an App-ID rule (`ms-teams`), then App-ID reclassified the flow mid-stream to a disallowed app or non-default port under `application-default`.',
            '`rematch` triggered on a dynamic policy/HIP update while the session was active.'
          ],
          resolution: [
            'Inspect `Monitor > Logs > Traffic` for the exact `Application` at session end and `Action` = `reset-both`/`deny`.',
            'Verify whether the shifted sub-app (`ssl`, `stun`, or `web-browsing`) or custom port needs explicit policy authorization.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain how PAN-OS Session Setup (Slowpath) transitions through `INIT` -> `ACTIVE` on Fastpath and when a flow is eligible for Hardware/FPGA Offload vs forced back onto Dataplane CPU.',
          a: 'Packet 1 (e.g., TCP SYN) misses the session hash table and enters Slowpath, where PAN-OS executes PBF/VR route lookup, NAT evaluation, second route lookup (if DNAT occurred), and Security Policy evaluation, installing bidirectional c2s/s2c flow entries (`INIT` -> `ACTIVE`). Subsequent packets take Fastpath directly via the session table. On hardware platforms with FPGA offload, once App-ID reaches a final steady state and no continuous L7 inspection (Content-ID profiles, SSL Decryption, Captive Portal, QoS, or packet capture) is required, PAN-OS programs the flow into hardware offload. If a mid-stream signature shift, packet-diag filter, or decryption trigger occurs, the session reverts to DP CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'During App-ID identification inside a single TCP stream, what happens internally to memory buffers, Content-ID (CTD), and hardware offload when `web-browsing` transitions mid-session into `box-net-base` or `ms-teams`?',
          a: 'PAN-OS initially buffers/inspects early L7 payload chunks in dataplane memory while holding the session on DP CPU (preventing premature offload). When the decoder identifies `box-net-base` or `ms-teams`, App-ID updates the session metadata and triggers an inline Security Policy re-evaluation. If the matched rule permits the shifted App-ID, CTD updates active threat/file profiles for the new app and continues scanning; if no rule permits the new app or its port violates `application-default`, PAN-OS immediately tears down the session and logs `policy-deny`.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prove with CLI telemetry whether packet latency is caused by excessive slowpath session creation (CPS), disabled session offload, or Content-ID proxy reassembly on DP CPU?',
          a: 'Combine four non-intrusive CLI checks: (1) `show session info` compares active CPS against platform limits and shows `Hardware offload` active count vs total sessions; (2) `show running resource-monitor second last 30` identifies per-core DP CPU spikes or `packet buffer` / `packet descriptor` exhaustion; (3) `show counter global filter delta yes category flow` and `category ctd` pinpoint slowpath allocation spikes vs CTD proxy/reassembly drops; and (4) `show session id <ID>` on a suspect flow directly confirms whether `offload` is `no` and which CTD/proxy flags keep it on DP CPU.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Trace Slowpath, Fastpath App-ID Shift & Offload Eligibility',
        objectives: [
          'Observe `INIT` -> `ACTIVE` session installation, c2s/s2c tuples, and App-ID shift behavior in `show session id`.',
          'Correlate `show counter global filter delta yes category flow` and `category ctd` during controlled traffic bursts.'
        ],
        steps: [
          'Verify baseline `show session info` and `show running resource-monitor second last 30` in a lab VM-Series or PA hardware firewall.',
          'Establish an HTTPS flow matching `ALLOW-CORP-WEB` (`application: ssl`, `service: application-default`) and inspect `show session all filter destination <server>` followed by `show session id <ID>`.',
          'Observe `offload` status with a Security Profile Group attached vs a clean L4/App-ID allow rule on hardware (note: VM-Series has no FPGA offload and always shows `offload: no`).',
          'Run `show counter global filter delta yes` twice across a 10-second test burst and record `flow_*` and `ctd_*` deltas.'
        ]
      },
      references: [
        {
          label: 'Palo Alto Networks KB: Packet Flow Sequence in PAN-OS',
          url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClVHCA0'
        },
        {
          label: 'PAN-OS App-ID Overview & Classification Architecture',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/app-id/app-id-overview'
        },
        {
          label: 'PAN-OS CLI Quick Start & Session Inspection Reference',
          url: 'https://docs.paloaltonetworks.com/ngfw/pan-os-cli-quick-start/get-started-with-the-cli'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 2. pan-route-lookup-pbf-vr
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    SUB_ROUTING_NAT_DEEP,
    {
      id: 'pan-route-lookup-pbf-vr',
      title: 'Multi-VR Route Leaks (`next-vr`), Policy-Based Forwarding & Enforce Symmetric Return',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Architect multi-tenant Virtual Routers with deterministic inter-VR `next-vr` leaks, Policy-Based Forwarding override safety, Enforce Symmetric Return vs ECMP, and PAN-OS 11+ ARE Logical Routers.',
      tags: ['Virtual Router', 'Logical Router', 'next-vr', 'PBF', 'Enforce Symmetric Return', 'ECMP', 'ARE', 'PAN-OS 11.2'],
      overview: 'Cisco and Aruba engineers accustomed to VRFs (`ip vrf`) and PBR (`route-map`) often hit unexpected drops in PAN-OS when segmenting routing domains across multiple Virtual Routers (VRs) or steering traffic with Policy-Based Forwarding (PBF). In PAN-OS, PBF executes BEFORE the VR FIB lookup, inter-VR `next-vr` static leaks are strictly unidirectional unless mirrored on BOTH VRs, and PBF `Enforce Symmetric Return` handles L2 MAC pinning differently than Virtual Router `ECMP Symmetric Return`. PAN-OS 11.1/11.2 also introduces the FRR-backed Advanced Routing Engine (ARE) Logical Routers for enterprise BGP/OSPF parity.',
      keyConcepts: [
        {
          term: 'Multiple Virtual Routers & Inter-VR `next-vr` Leaks',
          detail: 'Each VR maintains an isolated RIB/FIB (analogous to Cisco VRF-Lite). Routing between `VR-CORP` and `VR-DMZ` requires static routes using `nexthop next-vr <VR-NAME>` (or BGP/OSPF leaking in ARE Logical Routers). Note: `next-vr` leaks are strictly one-way—you MUST configure matching return routes in the target VR pointing back to the source VR.'
        },
        {
          term: 'Policy-Based Forwarding (PBF) Evaluation Precedence',
          detail: 'During Slowpath session setup, PAN-OS evaluates PBF rules top-down BEFORE the Virtual Router FIB lookup. Unlike FIB routing (destination-only), PBF matches Source Zone/Interface, Source/Dest IP, User-ID, Service, or App-ID and forces an egress interface and next-hop IP—even jumping into a different VR.'
        },
        {
          term: 'PBF `Enforce Symmetric Return` vs VR `ECMP Symmetric Return`',
          detail: 'PBF `Enforce Symmetric Return` guarantees return packets from the destination exit back toward the exact ingress MAC/next-hop recorded on packet 1 (critical for multi-ISP inbound DNAT or dual-WAN routers without NAT). VR `ECMP Symmetric Return` applies only when multiple equal-cost FIB routes exist inside one VR.'
        },
        {
          term: 'PBF Path Monitoring & Failover Trap',
          detail: 'A PBF rule without `Monitor` keeps forwarding into a blackhole even if the remote ISP gateway beyond an intermediate L2 switch fails. Attaching a Monitor Profile (`ping` target + `Wait-Recover` or `Fail-Over`) disables the PBF rule on probe loss so traffic falls back cleanly to the VR routing table.'
        },
        {
          term: 'Advanced Routing Engine (ARE) Logical Routers (PAN-OS 11.x)',
          detail: 'Optional global mode (`Device > Setup > Management > General Settings > Advanced Routing`) replacing legacy VR daemons with FRR-based Logical Routers supporting BGP Route-Maps, prefix-lists, VR-to-VR dynamic redistribution, and scalable BFD without `next-vr` static sprawl.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: An enterprise runs `VR-CORP` (corporate LAN `10.10.0.0/16` + MPLS `ethernet1/1`) and `VR-INET` (shared dual-ISP perimeter `ethernet1/2` ISP-A `203.0.113.1` + `ethernet1/3` ISP-B `198.51.100.1`). Corporate guest Wi-Fi (`10.99.0.0/16` on `VR-CORP`) must steer exclusively out ISP-B via PBF with `Monitor` failover, while DMZ shared services in `VR-INET` (`172.16.20.0/24`) must reach `VR-CORP` via bidirectional `next-vr` leaks and Security Policies.',
        'GUI Navigation Paths: Configure VRs and inter-VR `next-vr` static routes under `Network > Virtual Routers > <VR> > Static Routes`. Configure PBF rules under `Policies > Policy Based Forwarding` (`Source` tab, `Destination/Application/Service` tab, `Forwarding` tab with `Egress Interface`, `Next Hop`, `Enforce Symmetric Return`, and `Monitor`).',
        'Key Parameter Trap — PBF with App-ID + Negate Rules: Because PBF executes on Packet 1 (TCP SYN) BEFORE L7 App-ID is known, matching an App-ID like `youtube` in a PBF rule relies on optimistic port-based matching on SYN or delays steering until session updates—causing mid-flow egress switches that break stateful NAT! Prefer Source IP/Zone/User-ID or Destination IP in PBF rather than granular L7 sub-apps.',
        'Preconditions & Operational Risk Warning: (1) Save `pre-vr-pbf.xml` before editing VR leaks or enabling Advanced Routing Engine (switching to ARE requires a device reboot and rewrites VR schema into Logical Routers!). (2) Never create circular `next-vr` default routes (`VR-A -> next-vr VR-B` and `VR-B -> next-vr VR-A` for `0.0.0.0/0`); circular `next-vr` lookups trigger dataplane TTL/loop drops (`flow_fwd_l3_ttl_zero` / `flow_route_loop`). (3) Verify Security Policies explicitly permit the cross-VR zone pair—a valid `next-vr` leak alone never bypasses zone policies.',
        'Deterministic Rollback Procedure: (1) If PBF disrupts traffic, disable ONLY the newly added PBF rule (`set rulebase pbf rules <RULE> disabled yes`) and `commit`—traffic instantly falls back to VR FIB routing; (2) If an inter-VR `next-vr` leak causes a loop or asymmetric blackhole, delete the conflicting static route or run `load config from pre-vr-pbf.xml` + `commit`; (3) Confirm restoration using `test routing fib-lookup` and `test pbf-policy-match`.'
      ],
      cliConfigs: [
        {
          title: 'Bidirectional Inter-VR `next-vr` Leak + PBF with Path Monitor & Symmetric Return',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Network > Virtual Routers & Policies > Policy Based Forwarding)',
          code: `configure
# 1. Bidirectional Inter-VR static routes (VR-CORP <-> VR-INET)
set network virtual-router VR-CORP routing-table ip static-route TO-DMZ-SHARED destination 172.16.20.0/24 nexthop next-vr VR-INET
set network virtual-router VR-INET routing-table ip static-route TO-CORP-LAN destination 10.10.0.0/16 nexthop next-vr VR-CORP

# 2. PBF Monitor Profile (checks ISP-B gateway every 3s, 5 failures -> disable PBF rule)
set network profiles monitor-profile MON-ISP-B interval 3 threshold 5 action fail-over

# 3. PBF Rule: Steer Guest Subnet out ISP-B (ethernet1/3) with Enforce Symmetric Return
set address OBJ-GUEST-NET ip-netmask 10.99.0.0/16
set rulebase pbf rules PBF-GUEST-ISP-B from zone GUEST
set rulebase pbf rules PBF-GUEST-ISP-B source OBJ-GUEST-NET
set rulebase pbf rules PBF-GUEST-ISP-B destination any
set rulebase pbf rules PBF-GUEST-ISP-B action forward egress-interface ethernet1/3
set rulebase pbf rules PBF-GUEST-ISP-B action forward nexthop ip-address 198.51.100.1
set rulebase pbf rules PBF-GUEST-ISP-B action forward symmetric-return enable yes
set rulebase pbf rules PBF-GUEST-ISP-B action forward monitor ip-address 198.51.100.1 profile MON-ISP-B

commit validate
commit`
        },
        {
          title: 'Routing, Inter-VR Leak, PBF Match & Symmetry Verification CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Test PBF rule matching BEFORE live traffic
test pbf-policy-match from GUEST source 10.99.10.25 destination 8.8.8.8 protocol 6 destination-port 443

# 2. Verify FIB lookup in both Virtual Routers (confirming no circular next-vr loop)
test routing fib-lookup virtual-router VR-CORP ip 172.16.20.50
test routing fib-lookup virtual-router VR-INET ip 10.10.5.20

# 3. Check PBF rule hit/monitor state & VR routes
show pbf rule all
show routing fib virtual-router VR-CORP
show routing fib virtual-router VR-INET`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `test pbf-policy-match` matches `PBF-GUEST-ISP-B` returning egress `ethernet1/3` and next-hop `198.51.100.1` with `Symmetric Return: enabled`. `show pbf rule all` confirms `Monitor Status: Up` for `198.51.100.1`. `test routing fib-lookup virtual-router VR-CORP ip 172.16.20.50` resolves via `next-vr VR-INET`, and the mirrored `VR-INET` lookup for `10.10.5.20` resolves back via `next-vr VR-CORP` without loops.',
      comparisonTable: {
        title: 'PAN-OS Forwarding Overrides & Multi-VR Routing Mechanisms',
        headers: ['Mechanism', 'Packet Flow Stage', 'Bidirectional Symmetry Handling', 'Primary Trap'],
        rows: [
          ['Virtual Router FIB', 'After PBF miss (Slowpath step 2)', 'Single VR destination lookup; ECMP Symmetric Return optional', 'Requires manual `next-vr` leaks for cross-VR communication'],
          ['Inter-VR `next-vr` Leak', 'Inside VR FIB lookup', 'Must exist in BOTH source and target VRs', 'Circular `0.0.0.0/0` leaks cause route loop / TTL zero drops'],
          ['PBF (`Policy Based Forwarding`)', 'BEFORE VR FIB lookup', '`Enforce Symmetric Return` pins reply to ingress MAC', 'Using App-ID in PBF breaks mid-session when port != final app; missing `Negate` hijacks internal traffic'],
          ['ARE Logical Routers (11.x)', 'Replaces legacy VR daemon (FRR)', 'Supports dynamic VR/BGP leaking & route-maps', 'Enabling ARE globally requires firewall reboot and schema conversion']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Guest subnet `10.99.0.0/16` reaches internet via ISP-B (`PBF-GUEST-ISP-B`), but internal guests suddenly lose access to internal DNS (`10.10.1.53`) in `VR-CORP`.',
          causes: [
            'The PBF rule matched `destination: any` before the VR FIB lookup, hijacking internal `10.10.1.53` DNS traffic out `ethernet1/3` (ISP-B) instead of `VR-CORP`!',
            'No `No-PBF` exclusion rule or negated RFC 1918 destination existed above `PBF-GUEST-ISP-B`.'
          ],
          resolution: [
            'Create a top-priority PBF rule (`action: no-pbf`) for `destination: RFC1918` (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) so internal destinations skip PBF and use `VR-CORP` FIB lookup cleanly.',
            'Re-verify with `test pbf-policy-match from GUEST source 10.99.10.25 destination 10.10.1.53 protocol 17 destination-port 53`.'
          ]
        },
        {
          symptom: 'Corporate hosts in `VR-CORP` send SYNs to DMZ `172.16.20.50` (`VR-INET`), DMZ server receives SYN and sends SYN-ACK, yet TCP handshake never completes.',
          causes: [
            '`VR-CORP` has `172.16.20.0/24 -> next-vr VR-INET`, but `VR-INET` lacks the return static route `10.10.0.0/16 -> next-vr VR-CORP`, sending SYN-ACK out `VR-INET` default route `0.0.0.0/0` to the ISP!',
            'Security Policy omitted `from CORP to DMZ` or NAT translated the leaked subnet unexpectedly.'
          ],
          resolution: [
            'Run `test routing fib-lookup virtual-router VR-INET ip 10.10.5.20` to verify return path points to `next-vr VR-CORP`, not ISP `ethernet1/2`.',
            'Add the missing symmetric return `next-vr` route in `VR-INET` and verify both `No-NAT` and Security Policy zone match.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can an inter-VR `next-vr` route leak pass traffic in one direction while dropping return packets, and what must be configured on BOTH Virtual Routers and Security Policies for clean symmetry?',
          a: 'In PAN-OS, a `next-vr` static route only tells the source VR how to reach a prefix residing in the target VR; it creates zero automatic return knowledge. If `VR-INET` owns `0.0.0.0/0` to an ISP and lacks a return route for `10.10.0.0/16 -> next-vr VR-CORP`, reply packets route out to the internet instead of back to `VR-CORP`. You must configure symmetric `next-vr` routes on BOTH VRs (avoiding circular default routes), ensure Security Policies permit the exact Source Zone -> Destination Zone crossing, and exclude leaked prefixes from catch-all outbound NAT.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare PBF `Enforce Symmetric Return` with Virtual Router `ECMP Symmetric Return`: at which stage of the packet flow does each execute, and what happens when a PBF rule includes `App-ID` matching on packet 1 (SYN)?',
          a: 'PBF runs BEFORE VR FIB lookup during Slowpath; `Enforce Symmetric Return` caches the ingress source MAC/interface for inbound flows and overrides outbound return lookups back to that exact next-hop (used for multi-ISP inbound VIPs without SNAT). VR `ECMP Symmetric Return` operates during FIB lookup across equal-cost routes within one VR. Including L7 App-IDs inside a PBF rule is risky because packet 1 (SYN) lacks L7 payload—PAN-OS either fails to match until mid-stream or shifts egress paths mid-TCP session, breaking stateful NAT and remote peers.',
          difficulty: 'Principal'
        },
        {
          q: 'In a PAN-OS 11.x environment migrating from legacy Virtual Routers to the Advanced Routing Engine (ARE Logical Routers), what operational differences apply to route redistribution, BGP route-maps, and static route path monitoring?',
          a: 'Enabling Advanced Routing Engine switches PAN-OS from legacy proprietary VR daemons to FRR-backed Logical Routers (`Network > Routing > Logical Routers`). It provides true industry-standard BGP Route-Maps, prefix-lists, graceful restart, and native dynamic inter-LR route leaking without clunky static `next-vr` hacks. However, switching the global ARE toggle requires a firewall reboot and re-maps template/VR XML schemas—meaning Panorama Template Stacks must be explicitly converted or isolated per hardware fleet.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build Inter-VR `next-vr` Leaks & No-PBF Guardrails',
        objectives: [
          'Configure bidirectional `next-vr` static routes between two Virtual Routers (`VR-CORP` and `VR-INET`) without creating route loops.',
          'Deploy a PBF rule with a top-priority `No-PBF` RFC 1918 exclusion and Path Monitoring failover.'
        ],
        steps: [
          'Create `VR-CORP` and `VR-INET` in an isolated lab firewall, save `baseline-vr.xml`, and bind test zones/loopbacks.',
          'Add unidirectional `next-vr` only in `VR-CORP`, run `test routing fib-lookup` in `VR-INET` to observe the broken return path (`0.0.0.0/0`), then add the mirrored `next-vr` route in `VR-INET`.',
          'Add `NO-PBF-RFC1918` (`action: no-pbf`) above `PBF-GUEST-ISP-B` and validate both internal DNS (`10.10.1.53`) and internet (`8.8.8.8`) via `test pbf-policy-match`.',
          'Load `baseline-vr.xml` and commit to verify clean rollback.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Policy-Based Forwarding (PBF) Administration Guide',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/policy/policy-based-forwarding'
        },
        {
          label: 'PAN-OS Configure Virtual Routers Documentation',
          url: 'https://docs.paloaltonetworks.com/ngfw/networking/configure-virtual-routers'
        },
        {
          label: 'PAN-OS Advanced Routing Engine: Configure a Logical Router',
          url: 'https://docs.paloaltonetworks.com/ngfw/networking/advanced-routing/configure-a-logical-router'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 3. pan-zone-dos-zoneprotection
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    SUB_FLOW_IDENTITY,
    {
      id: 'pan-zone-dos-zoneprotection',
      title: 'Security Zone Architecture, Zone Protection vs DoS Profiles (SYN-Cookies/RED) & Packet Buffer Protection',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Layer PAN-OS perimeter resilience using Zone Protection Profiles, Classified vs Aggregate DoS Protection rules (SYN Cookies vs RED), and dataplane Packet Buffer Protection without breaking asymmetric or legitimate burst traffic.',
      tags: ['Zone Protection', 'DoS Protection', 'SYN Cookies', 'RED', 'Packet Buffer Protection', 'Reconnaissance', 'PAN-OS 11.2'],
      overview: 'Enterprise perimeter firewalls routinely drop legitimate user traffic during volumetric scans or SYN floods because engineers confuse three distinct defense layers in PAN-OS: **Zone Protection Profiles** (applied to the ingress Security Zone as a broad aggregate shield), **DoS Protection Profiles & Policies** (granular `Classified` per-IP or `Aggregate` rulebase controls), and **Packet Buffer Protection (PBP)** (dataplane memory self-preservation). Knowing when to apply `SYN Cookies` vs `RED` (Random Early Drop) and avoiding overly aggressive `Packet Based Attack Protection` flags prevents self-inflicted outages.',
      keyConcepts: [
        {
          term: 'Zone Protection Profiles (ZPP — Aggregate Zone Boundary)',
          detail: 'Bound directly to a Security Zone (`Network > Zones`). Enforces ingress Flood Protection (SYN, ICMP, UDP, Other-IP), Reconnaissance Protection (port/host scans), and Packet Based Attack Protection (IP spoofing, strict IP options, TCP SYN with data, strip TCP options). Applies across ALL traffic entering that zone in aggregate.'
        },
        {
          term: 'DoS Protection Profiles (`Aggregate` vs `Classified`)',
          detail: 'Evaluated via `Policies > DoS Protection` with granular Source/Dest IP, Zone, and Service selectors. `Aggregate` shares one CPS/flood counter across the entire rule (risk: one attacker starves all users); `Classified` tracks CPS and max concurrent sessions PER individual source or destination IP (essential for protecting multi-tenant VIPs and shared user egress).'
        },
        {
          term: 'SYN Cookies vs Random Early Drop (RED)',
          detail: 'Both mitigate TCP SYN floods once the `Activate` threshold triggers. `RED` randomly drops excess incoming SYNs between `Activate` and `Maximum` thresholds (simple, preserves TCP options, stateless). `SYN Cookies` proxies the TCP handshake on behalf of the server using an encoded ISN cryptographic cookie—keeping legitimate clients connecting even at 100% flood while dropping spoofed bots (tradeoff: disables TCP Window Scaling/SACK during activation).'
        },
        {
          term: 'Packet Buffer Protection (PBP)',
          detail: 'Global/Zone dataplane defense triggered when DP packet buffer utilization crosses `Alert` (e.g., 50%), `Activate` (e.g., 80%), and `Block` (e.g., 90%) thresholds. Automatically throttles or blocks the top offending ingress session/IP holding packet buffers to stop one flooded zone from starving mission-critical voice/ERP zones.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: An internet perimeter PA-3420 exposes 12 public DMZ HTTPS VIPs (`UNTRUST -> DMZ`) alongside corporate outbound egress (`TRUST -> UNTRUST`). Security Engineering must block SYN floods targeting a single DMZ VIP without impacting the remaining 11 VIPs or breaking internal WAN accelerators/TLS Fast Open.',
        'GUI Navigation Paths: Configure Zone Protection Profiles under `Network > Network Profiles > Zone Protection` and bind under `Network > Zones > <Zone>`. Configure DoS Protection Profiles under `Objects > Security Profiles > DoS Protection` and bind under `Policies > DoS Protection`. Tune global Packet Buffer Protection under `Device > Setup > Session > Packet Buffer Protection`.',
        'Key Parameter Trap — Aggressive TCP Drop Flags: Enabling `Strip TCP Options` (`Timestamps`, `MSS`, `Window Scaling`, `SACK`) or `Drop TCP SYN with Data` in a Zone Protection Profile silently breaks high-BDP WAN file transfers, RFC 7413 TCP Fast Open (QUIC/TLS 1.3 helpers), and SD-WAN/load-balancer health probes. Always leave `Strict IP/TCP Option` drops disabled or test in `Alert` mode first.',
        'Preconditions & Operational Risk Warning: Never copy arbitrary aggressive CPS thresholds (`SYN Activate: 1000 CPS`) onto production `UNTRUST` or `TRUST` zones without measuring 14 days of peak baseline CPS (`show zone-protection zone <ZONE>` and `show session info`). Setting ZPP/DoS thresholds below legitimate morning VPN/VDI login bursts causes false-positive `flow_dos_pf_syngate_drop` blackouts.',
        'Deterministic Rollback Procedure: (1) If a Zone Protection or DoS policy falsely drops legitimate traffic during an incident, first disable ONLY the offending sub-feature (`set network profiles zone-protection-profile <ZPP> tcp-syn-with-data no` or disable the `Policies > DoS Protection` rule) rather than removing `Spoofing`/`Land Attack` protections globally; (2) Commit and confirm `show counter global filter delta yes category dos` drops return to zero; (3) Full fallback: `load config from pre-zpp.xml` + `commit`.'
      ],
      cliConfigs: [
        {
          title: 'Zone Protection Profile (SYN Cookies + Safe Scan) & Classified DoS Policy',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Network > Network Profiles > Zone Protection & Policies > DoS Protection)',
          code: `configure
# 1. Zone Protection Profile for UNTRUST (calibrated baseline thresholds)
set network profiles zone-protection-profile ZPP-UNTRUST flood tcp-syn enable yes
set network profiles zone-protection-profile ZPP-UNTRUST flood tcp-syn syn-cookies alarm-rate 5000 activate-rate 10000 maximal-rate 40000
set network profiles zone-protection-profile ZPP-UNTRUST scan 8001 action alert interval 2 threshold 100
set network profiles zone-protection-profile ZPP-UNTRUST discard-ip-spoof yes
set network profiles zone-protection-profile ZPP-UNTRUST discard-malformed-option yes
set zone UNTRUST network zone-protection-profile ZPP-UNTRUST

# 2. Classified DoS Protection Profile (tracks per-destination IP for DMZ VIP isolation)
set profiles dos-protection DOS-DMZ-VIP-CLASSIFIED type classified
set profiles dos-protection DOS-DMZ-VIP-CLASSIFIED flood tcp-syn enable yes
set profiles dos-protection DOS-DMZ-VIP-CLASSIFIED flood tcp-syn red alarm-rate 2000 activate-rate 4000 maximal-rate 10000 block duration 60

# 3. Apply Classified DoS Policy (per destination-ip-only tracking)
set rulebase dos rules DOS-PROTECT-DMZ-VIPS from UNTRUST to DMZ source any destination any service any
set rulebase dos rules DOS-PROTECT-DMZ-VIPS action protect profile DOS-DMZ-VIP-CLASSIFIED
set rulebase dos rules DOS-PROTECT-DMZ-VIPS protection classified-criteria address destination-ip-only

commit validate
commit`
        },
        {
          title: 'Zone Protection, DoS Policy Hit & Packet Buffer Protection Telemetry',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Inspect Zone Protection profile statistics and active drops per zone
show zone-protection zone UNTRUST

# 2. Inspect DoS Protection rule counters & blocked source/dest tables
show dos-protection rule all
show dos-protection statistics

# 3. Inspect Packet Buffer Protection status and top buffer-holding sessions
show running packet-buffer-protection

# 4. Monitor active DoS / Zone Protection drop deltas
show counter global filter delta yes category dos
show counter global filter delta yes severity drop`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show zone-protection zone UNTRUST` displays baseline CPS below `activate-rate 10000` with zero SYN-Cookie activations during normal operation. Under a simulated flood targeting one DMZ VIP, `show dos-protection statistics` confirms `DOS-PROTECT-DMZ-VIPS` activates `RED` ONLY on the attacked destination IP while the other 11 DMZ VIPs remain unaffected (`0 drops`).',
      comparisonTable: {
        title: 'PAN-OS Perimeter Flood & Resource Defense Layers',
        headers: ['Defense Layer', 'Attachment Point', 'Granularity', 'Ideal Use Case'],
        rows: [
          ['Zone Protection Profile', 'Ingress Security Zone', 'Aggregate per Zone', 'IP spoofing drops, scan detection, broad zone-wide SYN Cookies ceiling'],
          ['DoS Policy (Aggregate)', 'Policies > DoS Protection', 'All traffic matching rule', 'Global ceiling for a specific guest/untrusted segment'],
          ['DoS Policy (Classified)', 'Policies > DoS Protection', 'Per Source IP / Dest IP / Pair', 'Protecting individual DMZ VIPs or isolating single abusive client IPs'],
          ['Packet Buffer Protection', 'Global / Zone DP Buffer', 'DP packet buffer occupancy %', 'Preventing one microburst/flood zone from starving DP buffers of other zones']
        ]
      },
      troubleshooting: [
        {
          symptom: 'All 12 DMZ public services experience connection timeouts during a SYN flood directed at only ONE non-critical VIP.',
          causes: [
            'The DoS Protection policy used an `Aggregate` DoS profile instead of `Classified` (`destination-ip-only`), so the single flooded VIP exhausted the shared CPS/SYN threshold for all 12 VIPs.',
            'Packet Buffer Protection was disabled globally, allowing the flood to consume 100% of dataplane packet buffers.'
          ],
          resolution: [
            'Switch the DMZ DoS profile to `type classified` with `classified-criteria address destination-ip-only` so each VIP maintains independent counters.',
            'Verify Packet Buffer Protection is enabled (`show running packet-buffer-protection`) so offending flows get latency-throttled/blocked early.'
          ]
        },
        {
          symptom: 'High-throughput SFTP / WAN backup connections across the firewall drop 90% in throughput right after deploying a new Zone Protection Profile.',
          causes: [
            'Zone Protection `Strip TCP Options` (`tcp-timestamp` / `window-scale`) or `tcp-syn-with-data` was enabled, forcing TCP back to 64 KB unscaled windows or dropping TCP Fast Open frames.',
            'SYN Cookies triggered prematurely due to low `activate-rate` threshold, stripping TCP Window Scaling during activation.'
          ],
          resolution: [
            'Inspect `show zone-protection zone <ZONE>` and `show counter global filter delta yes category flow` for `flow_zpp_*` or `flow_tcp_option_strip`.',
            'Disable `strip-tcp-options` and raise `syn-cookies activate-rate` above observed peak legitimate CPS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain the exact evaluation precedence and enforcement granularity difference between a Zone Protection Profile, a DoS Protection Profile (`Aggregate` vs `Classified`), and Packet Buffer Protection (PBP) during a SYN flood.',
          a: 'Zone Protection runs first at ingress on the Security Zone as an aggregate gate across all traffic entering that zone (dropping malformed/spoofed frames and activating zone-wide flood defense). DoS Protection Policies evaluate next with explicit 5-tuple rule matching: `Aggregate` profiles enforce one shared threshold across the entire rule, whereas `Classified` profiles track CPS and max concurrent sessions per individual source or destination IP. Packet Buffer Protection monitors DP packet buffer memory occupancy in real time and throttles/blocks top buffer-consuming sessions when hardware/DP buffers approach saturation.',
          difficulty: 'Principal'
        },
        {
          q: 'When should you choose `SYN Cookies` vs `RED (Random Early Drop)` inside a Zone Protection Profile, and why can enabling strict TCP anomaly drops break legitimate WAN optimizers or TLS Fast Open?',
          a: '`SYN Cookies` is preferred for externally exposed TCP servers where attackers spoof source IPs—PAN-OS validates the client three-way handshake via cryptographic sequence cookies before allocating server/session state (though it disables TCP Window Scaling during activation). `RED` randomly drops excess SYNs above `activate-rate` without proxying handshakes, preserving TCP options and working well for generic high-CPS edge transit. Enabling aggressive Zone Protection drops like `strip-tcp-options` or `tcp-syn-with-data` strips Window Scaling/SACK or drops RFC 7413 TCP Fast Open SYN payloads used by modern browsers and WAN optimizers.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens to legitimate new sessions from unaffected branch offices if you deploy an `Aggregate` DoS Protection Profile instead of a `Classified` DoS Protection Profile on an untrusted perimeter?',
          a: 'Because an `Aggregate` DoS profile sums all connection rates and flood packets into a single counter bucket for the entire matching rule, one compromised branch office or single flooded VIP quickly crosses the `activate-rate` / `maximal-rate` ceiling. Once triggered, the firewall applies RED/drops or session limits across ALL traffic matching that rule—causing collateral outage for completely healthy branch offices and unaffected VIPs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Calibrate Zone Protection & Classified DoS Policy Protection',
        objectives: [
          'Configure a Zone Protection Profile with calibrated SYN Cookie thresholds and safe anomaly flags.',
          'Prove per-IP isolation using a `Classified` (`destination-ip-only`) DoS Protection Policy.'
        ],
        steps: [
          'Measure baseline CPS on the lab `UNTRUST` zone (`show zone-protection zone UNTRUST` and `show session info`) and save `baseline-zpp.xml`.',
          'Configure `ZPP-UNTRUST` without stripping TCP options and bind it to the `UNTRUST` zone.',
          'Configure `DOS-DMZ-VIP-CLASSIFIED` (`type classified`, `destination-ip-only`) and test with `show dos-protection rule all`.',
          'Confirm clean rollback by loading `baseline-zpp.xml` and committing.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Zone Protection Profiles Configuration Guide',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/zone-protection-and-dos-protection/zone-defense/zone-protection-profiles'
        },
        {
          label: 'PAN-OS DoS Protection Profiles & Policy Rules Guide',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/zone-protection-and-dos-protection/zone-defense/dos-protection-profiles-and-policy-rules/dos-protection-profiles'
        },
        {
          label: 'PAN-OS Packet Buffer Protection Documentation',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/zone-protection-and-dos-protection/zone-defense/packet-buffer-protection'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 4. pan-appid-dependencies-override
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    SUB_FLOW_IDENTITY,
    {
      id: 'pan-appid-dependencies-override',
      title: 'App-ID Dependency Engine (`ssl`/`web-browsing`), App Shift Lifecycle & Safe vs Dangerous Application Override',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Resolve Explicit vs Implicit App-ID dependencies cleanly, troubleshoot mid-stream Application Shift teardowns, and govern narrow Application Override rules without destroying L7 Content-ID.',
      tags: ['App-ID', 'Application Dependencies', 'Application Override', 'Policy Optimizer', 'application-default', 'PAN-OS 11.2'],
      overview: 'Transitioning an enterprise firewall from legacy port-based ACLs (ASA/FortiGate) to PAN-OS App-ID fails most often due to two mechanics: missing **Explicit App-ID Dependencies** (`Depends On` applications like `ssl` or `web-browsing` that must appear in the rule alongside the target SaaS app) and misusing **Application Override** rules. Understanding `Depends On` vs `Implicitly Uses`, the L7 **Application Shift** state machine, and the exact security inspection stripped by Application Override prevents outages and blind security gaps.',
      keyConcepts: [
        {
          term: 'Explicit (`Depends On`) vs Implicit (`Implicitly Uses`) App-ID Dependencies',
          detail: 'Every App-ID definition in `Objects > Applications` declares two dependency lists. `Depends On` (Explicit) lists base protocols required BEFORE the sub-app can be identified (e.g., `github-base` depends on `ssl` and `web-browsing`)—you MUST add explicit dependencies to your Security Policy or commit throws warnings and drops initial packets! `Implicitly Uses` (Implicit) lists embedded protocols automatically allowed once the parent app matches.'
        },
        {
          term: 'Application Shift Lifecycle (`unknown`/`incomplete` -> Base -> Child)',
          detail: 'PAN-OS starts with TCP handshake (`incomplete`), identifies base framing (`ssl`/`web-browsing`), and shifts to specific App-IDs (`ms-teams`, `salesforce-base`). Each shift triggers a fresh Security Policy evaluation. If the Allow rule omits `ssl` (`Depends On`), the initial TLS ClientHello fails policy before `salesforce-base` can ever be identified!'
        },
        {
          term: 'Custom Applications vs Application Override Rules',
          detail: 'A **Custom Application** (`Objects > Applications`) supplies a lightweight Layer 7 pattern/port signature so PAN-OS still runs Content-ID (IPS/AV/WildFire) and SSL decryption. An **Application Override** (`Policies > Application Override`) matches strictly L3/L4 (Zone/IP/Port/Protocol) and forces a single App-ID label—**completely bypassing App-ID AND ALL Content-ID threat inspection**!'
        },
        {
          term: 'Safe vs Dangerous Application Override Patterns',
          detail: 'Dangerous: broad Application Override for `TCP/443` or `0.0.0.0/0` to fix a broken SaaS app (turns the NGFW into a dumb L4 filter and blinds IPS/AV/URL/Decryption). Safe: strictly scoped to verified internal custom binary protocols (e.g., proprietary SCADA/mainframe IPC between exact `/32` server IPs on exact non-standard TCP ports) where App-ID heuristics false-trigger `unknown-tcp` timeouts or break latency.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: Following migration from legacy FortiGate (noting Palo Alto Expedition reached EOL Jan 2025), an engineering team is converting `TRUST -> UNTRUST` and `TRUST -> DC-ERP` port-based rules into strict App-ID rules via Policy Optimizer (`Policies > Security` -> Rule Usage / App Viewer). Meanwhile, a proprietary legacy financial mainframe protocol on `TCP/9450` between `10.10.50.10` and `172.16.80.20` intermittently drops due to custom keepalive bytes tripping L7 decoders.',
        'GUI Navigation Paths: Inspect App-ID dependencies under `Objects > Applications > <App Name>` (`Depends On` / `Implicitly Uses`). Review missing dependencies during staging via `Commit > Validate` or the `App Dependency` tab in Security Policy editor. Configure narrow Application Override rules under `Policies > Application Override` and pair them with a Custom App object (`Objects > Applications`) so Security Policies still enforce `application-default` for that port.',
        'Key Parameter Trap — `Commit` Dependency Warnings Ignored: When you add `ms-office365` or `zoom` to an Allow rule and ignore the yellow commit warning `"Application zoom depends on web-browsing, ssl"`, the Security Policy works only when another higher rule happens to allow `ssl`, then breaks mysteriously for subnets lacking that upper rule.',
        'Preconditions & Operational Risk Warning: (1) Always export `pre-appid-hardening.xml` and audit 14–30 days of `Apps Seen` in Policy Optimizer before replacing `any` with App-ID lists; (2) Never create an Application Override matching broad ports (`TCP/80`, `TCP/443`, `TCP/445`) or `destination: any`—every session hitting an Application Override rule receives **zero** Vulnerability Protection, Antivirus, Anti-Spyware, or SSL Decryption!',
        'Deterministic Rollback Procedure: (1) If converting a rule to strict App-ID drops production traffic (`session-end-reason: policy-deny` or `incomplete`), revert that single Security rule `application` back to the pre-hardening port/service object (or add the missing `Depends On` App-IDs shown in Traffic Logs) and `commit`; (2) If an Application Override rule was mis-scoped, immediately disable the single `Policies > Application Override` rule, `commit`, and clear impacted active sessions (`clear session all filter application <CUSTOM-APP>`) so L7 App-ID/Content-ID resumes.'
      ],
      cliConfigs: [
        {
          title: 'Resolving App-ID Explicit Dependencies & Narrow Scoped Application Override',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Objects > Applications & Policies > Application Override)',
          code: `configure
# 1. Security Policy WITH explicit App-ID dependencies (ssl + web-browsing + target SaaS)
set rulebase security rules ALLOW-SAAS-DEV from TRUST to UNTRUST
set rulebase security rules ALLOW-SAAS-DEV source OBJ-DEV-SUBNET destination any
set rulebase security rules ALLOW-SAAS-DEV application [ ssl web-browsing github-base ]
set rulebase security rules ALLOW-SAAS-DEV service application-default
set rulebase security rules ALLOW-SAAS-DEV profile-setting group SPG-CORP-STRICT
set rulebase security rules ALLOW-SAAS-DEV action allow log-end yes

# 2. Custom App + Narrow Application Override ONLY for proprietary mainframe TCP/9450
set application APP-MAINFRAME-9450 category business-systems subcategory enterprise-resource-planning technology client-server
set application APP-MAINFRAME-9450 default port tcp/9450

set address OBJ-FIN-CLIENT ip-netmask 10.10.50.10/32
set address OBJ-FIN-HOST ip-netmask 172.16.80.20/32
set rulebase application-override rules AO-MAINFRAME-9450 from TRUST to DC-ERP
set rulebase application-override rules AO-MAINFRAME-9450 source OBJ-FIN-CLIENT destination OBJ-FIN-HOST
set rulebase application-override rules AO-MAINFRAME-9450 protocol tcp port 9450 application APP-MAINFRAME-9450

# Corresponding Security Policy matching the overridden App-ID cleanly
set rulebase security rules ALLOW-MAINFRAME-9450 from TRUST to DC-ERP
set rulebase security rules ALLOW-MAINFRAME-9450 source OBJ-FIN-CLIENT destination OBJ-FIN-HOST
set rulebase security rules ALLOW-MAINFRAME-9450 application APP-MAINFRAME-9450 service application-default action allow log-end yes

commit validate
commit`
        },
        {
          title: 'App-ID Dependency, Application Override & Policy Optimizer Verification CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Inspect application details and dependencies via operational CLI
show application name github-base

# 2. Verify Application Override hits vs active Security rules
show running application-override-policy
show session all filter application APP-MAINFRAME-9450

# 3. Verify Policy Match with explicit application vs unknown
test security-policy-match from TRUST to UNTRUST source 10.10.20.15 destination 140.82.121.4 destination-port 443 protocol 6 application github-base

# 4. Inspect Traffic Logs for mid-stream App-ID policy-deny shifts
show log traffic direction equal backward query "(action eq deny) and (session_end_reason eq policy-deny)"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show application name github-base` lists `depends on: ssl, web-browsing`. `test security-policy-match` matches `ALLOW-SAAS-DEV` with `github-base`. `show running application-override-policy` shows `AO-MAINFRAME-9450` strictly scoped to two `/32` hosts on `tcp/9450`, and `show session all filter application APP-MAINFRAME-9450` confirms stateful L4 forwarding without `unknown-tcp` drops.',
      comparisonTable: {
        title: 'Custom App-ID Handling Options in PAN-OS',
        headers: ['Approach', 'L7 App-ID Engine', 'Content-ID (IPS/AV/WF)', 'SSL Decryption', 'Recommended Scope'],
        rows: [
          ['Native App-ID + Dependencies', 'Active (full decoder)', 'Active', 'Active', '99% of standard internet & enterprise applications'],
          ['Custom Application Signature', 'Active (custom pattern)', 'Active', 'Active', 'Proprietary internal HTTP/TCP protocols needing Threat inspection'],
          ['Scoped Application Override', 'Bypassed (L4 label only)', 'DISABLED (zero IPS/AV)', 'DISABLED', 'Strict /32-to-/32 custom binary/SCADA flows sensitive to L7 proxy buffering'],
          ['Broad Port-Based Override', 'Bypassed globally', 'DISABLED across port', 'DISABLED', 'NEVER recommended; creates uninspected L4 tunnel']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rule `ALLOW-GITHUB` (`application: github-base`) allows access for some users on subnet A, yet blocks all `github-base` traffic on subnet B.',
          causes: [
            '`github-base` has explicit dependencies on `ssl` and `web-browsing`, which were omitted from `ALLOW-GITHUB`.',
            'Subnet A accidentally matched a different rule allowing `ssl`/`web-browsing` during the TLS handshake before shifting to `github-base`, whereas Subnet B lacked any rule permitting `ssl`.'
          ],
          resolution: [
            'Check `Objects > Applications > github-base` (`Depends On`) or click `App Dependency` in the Security Policy rule.',
            'Add `ssl` and `web-browsing` alongside `github-base` in `ALLOW-GITHUB` and commit.'
          ]
        },
        {
          symptom: 'Vulnerability Protection fails to trigger on an exploited server port despite `SPG-CORP-STRICT` being attached to the Security Policy.',
          causes: [
            'An upper `Policies > Application Override` rule matched that IP/port tuple first, bypassing L7 App-ID and disabling all Content-ID inspection.',
            'Encrypted TLS traffic on that port lacked SSL Inbound Inspection or Forward Proxy decryption.'
          ],
          resolution: [
            'Check `show running application-override-policy` and `show session id <ID>` (look for `app-override` flags).',
            'Remove the overly broad Application Override rule (replace with a Custom Application signature if L7 naming is needed) and clear the session so Content-ID resumes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Contrast Explicit Dependencies (`Depends On`) vs Implicit Dependencies (`Implicitly Uses`) in the App-ID database, and explain why permitting `gmail-base` without `ssl` and `web-browsing` causes intermittent connection stalls.',
          a: '`Depends On` lists foundational base protocols that PAN-OS identifies FIRST on initial payload bytes (such as `ssl` and `web-browsing` for `gmail-base`); those base apps MUST be explicitly permitted in the Security Policy or the session drops during handshake/early data before `gmail-base` is ever decoded. `Implicitly Uses` lists nested helper protocols automatically allowed once the parent App-ID is triggered, requiring no separate rule entry.',
          difficulty: 'Principal'
        },
        {
          q: 'During an Application Shift (e.g., `ssl` -> `ms-office365` -> `sharepoint-online`), how does PAN-OS re-evaluate Security Policy, and why can `Rematch Sessions` behavior differ between newly added allow rules and restrictive deny rules?',
          a: 'Every time App-ID shifts to a more specific application, PAN-OS re-evaluates the Security Policy top-down for that flow. If the shifted app matches a rule permitting it, the flow continues seamlessly; if it no longer matches the initial allow rule (or hits a deny rule), PAN-OS immediately terminates the session. When `Rematch Sessions` (`Device > Setup > Session`) is enabled, committing a newly added **restrictive/deny** rule immediately clears or re-evaluates existing matching flows, whereas a newly widened allow rule applies to new connections or dynamic policy refreshes.',
          difficulty: 'Principal'
        },
        {
          q: 'Under what narrow operational conditions is an Application Override rule justified, what security inspection capabilities are permanently lost for overridden sessions, and how do you constrain its blast radius?',
          a: 'Application Override is justified only for verified proprietary binary/mainframe/OT protocols where L7 App-ID decoding adds unacceptable proxy latency or drops custom framing (`unknown-tcp`), and a Custom App signature cannot cleanly parse it. Every session matching Application Override **permanently loses App-ID, Content-ID (Antivirus, Vulnerability/IPS, Anti-Spyware, File Blocking, WildFire), and SSL Decryption**—effectively reverting to stateful L4 inspection. Constrain blast radius by restricting Source/Dest to exact `/32` endpoints, exact Zone pairs, and exact non-standard TCP/UDP port numbers.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: App-ID Dependency Resolution & Application Override Blast-Radius Audit',
        objectives: [
          'Demonstrate commit dependency validation when omitting `ssl`/`web-browsing` on a SaaS App-ID rule.',
          'Configure a strictly scoped Custom App + Application Override and verify Content-ID bypass warning.'
        ],
        steps: [
          'Create a test rule allowing `github-base` WITHOUT `ssl`/`web-browsing` and run `commit validate` to observe dependency warnings.',
          'Inspect `show application name github-base` in CLI to verify explicit vs implicit dependencies, then add `ssl` and `web-browsing`.',
          'Stage `AO-MAINFRAME-9450` scoped to `/32` hosts on `tcp/9450`, verify `show running application-override-policy`, and document why `tcp/443` must never be placed in an override.',
          'Revert the lab edits cleanly and verify zero candidate diff.'
        ]
      },
      references: [
        {
          label: 'PAN-OS App-ID Overview & Dependencies Concepts',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/app-id/app-id-overview'
        },
        {
          label: 'PAN-OS Application Override Policy Administration',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/policy/application-override-policy'
        },
        {
          label: 'PAN-OS Security Policy Rule Optimization (Policy Optimizer)',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/app-id/security-policy-rule-optimization'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 5. pan-userid-cloud-identity
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    SUB_FLOW_IDENTITY,
    {
      id: 'pan-userid-cloud-identity',
      title: 'User-ID Architecture (WinRM/Syslog/XML-API), Cloud Identity Engine (CIE), Dynamic User Groups & Stale IP Drift',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Engineer multi-source User-ID pipelines (WinRM, NAC Syslog, GlobalProtect, Cloud Identity Engine), automate Dynamic User Group quarantine via XML/REST tagging without commits, and prevent stale DHCP IP-to-user drift.',
      tags: ['User-ID', 'Cloud Identity Engine', 'WinRM', 'Syslog', 'Dynamic User Groups', 'XML API', 'DHCP Drift', 'PAN-OS 11.2'],
      overview: 'User-based Security Policies fail silently in large enterprises when IP-to-User mappings lag behind rapid Wi-Fi/DHCP roaming or when multi-domain Active Directory and Entra ID groups rely on brittle legacy WMI/DCOM polling. Modern PAN-OS 11.1/11.2 architectures combine **WinRM over HTTPS**, **NAC/ISE/ClearPass Syslog parsing**, **GlobalProtect**, and **Cloud Identity Engine (CIE)** with **User-ID Redistribution** and **Dynamic User Groups (DUGs)**—enabling commitless automated response while neutralizing stale IP-to-user identity drift.',
      keyConcepts: [
        {
          term: 'User-ID Mapping Collection Channels',
          detail: 'PAN-OS ingests IP-to-User bindings from: (1) GlobalProtect / Captive Portal authentication (highest fidelity); (2) Agentless/Windows User-ID Agent polling Domain Controllers via WinRM over HTTPS (replacing legacy DCOM/WMI); (3) Real-time Syslog receivers (Cisco ISE, Aruba ClearPass, DHCP); and (4) XML/REST API pushes from SOAR/IAM platforms.'
        },
        {
          term: 'Cloud Identity Engine (CIE)',
          detail: 'Cloud service unifying directory sync (Entra ID, Okta, Ping, on-prem AD via Cloud Identity Agent) and Cloud Authentication Service (CAS) across NGFWs, Panorama, and Prisma Access. Eliminates per-firewall LDAP bind sprawl and supports cloud-native group attributes (`user@domain.com` vs `DOMAIN\\user`).'
        },
        {
          term: 'Dynamic User Groups (DUGs) & Commitless Tagging',
          detail: 'DUGs match user tags (`quarantined`, `privileged-temp`) rather than static AD groups. When Cortex XSOAR, SIEM, or PAN-OS Log Forwarding auto-tagging registers a tag via XML API (`/api/?type=user-id`), DUG membership updates in the dataplane in seconds **without executing a configuration commit**.'
        },
        {
          term: 'Stale IP-to-User Drift & Multi-User Host Traps',
          detail: 'If User A disconnects from Wi-Fi and DHCP immediately leases that IP to User B before a new login event reaches the firewall, PAN-OS still attributes User B traffic to User A until `User Identification Timeout` expires! Conversely, Citrix/RDS servers map multiple simultaneous users to one IP unless the **Terminal Services Agent** allocates unique port ranges per user.'
        },
        {
          term: 'User-ID Redistribution (Hub-and-Spoke Scale)',
          detail: 'Instead of every branch firewall polling central Domain Controllers directly, a dedicated Data Center User-ID Collector (or Panorama Data Collector / NGFW hub) pushes aggregated IP-to-User mappings to downstream firewalls over encrypted TCP/5007.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: A 5,000-user hybrid enterprise runs on-prem AD + Microsoft Entra ID (cloud users), Aruba ClearPass NAC on campus Wi-Fi, and 20 branch PAN-OS firewalls. The network security team needs deterministic user attribution across branch firewalls without allowing every branch to query Domain Controllers directly, plus instant commitless quarantine of compromised user accounts.',
        'GUI Navigation Paths: Configure WinRM Server Monitoring, Syslog Parse Profiles, and User-ID Redistribution under `Device > User Identification > User Mapping`. Configure Cloud Identity Engine under `Device > User Identification > Cloud Identity Engine` (or `Panorama > Cloud Identity Engine`). Define Dynamic User Groups under `Objects > Dynamic User Groups` and reference them inside `Policies > Security`.',
        'Key Parameter Trap — `WMI Probing` & `Include/Exclude Networks`: Enabling `Enable Probing` (`WMI/NetBIOS client probing`) causes the firewall to actively probe client TCP/135/445—tripping EDR sensors and failing on macOS/Linux/mobile subnets. Always disable client probing and explicitly populate `User-ID Include/Exclude Networks` (excluding server VLANs, jump-hosts, and NAT pools so service accounts never overwrite human identities).',
        'Preconditions & Operational Risk Warning: (1) Before switching Group Mapping from on-prem LDAP to Cloud Identity Engine (CIE), verify identical username normalization (`userPrincipalName` vs `sAMAccountName`); mismatched formats cause user-based Security Policies to miss completely! (2) Never omit `User Identification Timeout` (recommended 45–60 min for dynamic Wi-Fi/DHCP) or leave it at `Never` (default 45 min, but often misconfigured to 1440+ min), as long timeouts magnify stale DHCP drift.',
        'Deterministic Rollback Procedure: (1) If CIE group mapping or a new Syslog filter breaks user attribution, switch the affected rule or Group Mapping profile back to the verified on-prem LDAP/WinRM profile (`load config from pre-userid-cie.xml` + `commit`); (2) To undo an accidental Dynamic User Group quarantine tag immediately without a commit, clear the tag via CLI/API (`debug user-id clear dynamic-user-group ...` or XML API `<unregister-user>`).'
      ],
      cliConfigs: [
        {
          title: 'Dynamic User Group Quarantine Policy & Include/Exclude Network Guardrails',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Device > User Identification & Objects > Dynamic User Groups)',
          code: `configure
# 1. Scope User-ID strictly to client VLANs (never server/DMZ VLANs)
set vsys vsys1 user-id-collector setting include-exclude-network CLIENT-WLAN-10 network 10.10.0.0/16 discovery enable yes
set vsys vsys1 user-id-collector setting include-exclude-network DMZ-SERVERS-172 network 172.16.20.0/24 discovery enable no

# 2. Tune User-ID mapping timeout (45 min) & disable noisy WMI client probing
set vsys vsys1 user-id-collector setting user-identification-timeout 45
set vsys vsys1 user-id-collector setting wmi-probing enable no

# 3. Create Dynamic User Group (DUG) matching SOC quarantine tag
set vsys vsys1 dynamic-user-group DUG-SOC-QUARANTINE filter "'quarantine-critical'"

# 4. Top-priority Security Policy blocking quarantined users immediately
set rulebase security rules DENY-SOC-QUARANTINE from TRUST to any
set rulebase security rules DENY-SOC-QUARANTINE source any source-user DUG-SOC-QUARANTINE
set rulebase security rules DENY-SOC-QUARANTINE destination any application any service any
set rulebase security rules DENY-SOC-QUARANTINE action drop log-end yes

commit validate
commit`
        },
        {
          title: 'User-ID Mappings, Group Resolution, CIE & DUG Verification CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Inspect IP-to-user mapping source (WinRM, Syslog, GP, CIE, XML-API) & TTL
show user ip-user-mapping all
show user ip-user-mapping ip 10.10.35.88

# 2. Check User-ID agent / redistribution / Cloud Identity Engine connectivity
show user user-id-agent state all
show user server-monitor state all
show user cloud-identity-engine status

# 3. Inspect Dynamic User Group active members & dynamic tags
show user dynamic-user-group all
show user group-mapping state all
show user group name "cn=netops-admins,ou=groups,dc=corp,dc=local"

# 4. Manually verify commitless tag assignment / removal in lab
debug user-id log-ip-user-mapping yes`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show user ip-user-mapping ip 10.10.35.88` reports `User: corp\\m.kowalski`, `Type: SYSLOG` (or `GP`), and `Timeout: 2680s`. `show user cloud-identity-engine status` shows `Connected` to the CIE regional tenant. When a test quarantine tag is registered via XML API, `show user dynamic-user-group all` immediately lists `corp\\m.kowalski` under `DUG-SOC-QUARANTINE` with zero commit required.',
      comparisonTable: {
        title: 'PAN-OS User-ID Collection & Identity Methods',
        headers: ['Source Method', 'Transport / Auth', 'Multi-User RDS Support', 'Cloud / Entra ID Parity', 'Primary Caveat'],
        rows: [
          ['WinRM DC Polling', 'HTTPS (5986) / Kerberos', 'No (use TS Agent)', 'On-prem AD only', 'Requires Security Log access on every DC; misses non-domain Wi-Fi'],
          ['NAC Syslog (ISE/ClearPass)', 'TLS/UDP Syslog', 'No', 'Works via 802.1X RADIUS identity', 'Needs regex Parse Profile; misses devices bypassing NAC'],
          ['GlobalProtect Agent', 'TLS VPN / Portal', 'No (single OS session)', 'Yes (SAML/Entra ID)', 'Covers VPN/always-on endpoints only'],
          ['Cloud Identity Engine (CIE)', 'Cloud TLS + Agent', 'Via mapped sources', 'Native (Entra ID, Okta, Ping)', 'Requires exact username normalization parity with IP-mapping source'],
          ['Terminal Services Agent', 'TCP/5009 port-range map', 'Yes (allocates port ranges)', 'AD/domain sessions', 'Must reserve port blocks carefully on high-density Citrix farms']
        ]
      },
      troubleshooting: [
        {
          symptom: 'User-based Security Policies suddenly drop or misclassify users after migrating Group Mapping from LDAP to Cloud Identity Engine (CIE).',
          causes: [
            'IP-to-User mappings report `corp\\jdoe` (NetBIOS\\sAMAccountName) while CIE Group Mapping resolves `jdoe@corp.com` (UPN), preventing dataplane user-to-group string correlation.',
            'CIE regional sync or firewall CIE client certificate expired.'
          ],
          resolution: [
            'Run `show user ip-user-mapping ip <client-ip>` and `show user group name <cie-group>` side by side to compare exact username string format.',
            'Align CIE attribute transformation / primary username attribute (`sAMAccountName` vs `UPN`) or enable domain-name normalization so IP mapping and CIE group lists match verbatim.'
          ]
        },
        {
          symptom: 'Firewall Traffic Logs attribute guest or printer traffic to an executive user who left the building two hours earlier.',
          causes: [
            'Stale IP-to-User mapping: DHCP reassigned `10.10.35.88` to a new device without sending a logout event, and `User Identification Timeout` was set too high (e.g., 1440 min).',
            'WMI client probing or a background DC logon from a shared server overwrote the mapping.'
          ],
          resolution: [
            'Lower `User Identification Timeout` to 45–60 minutes on dynamic DHCP/Wi-Fi subnets and ingest RADIUS Accounting Stop / ClearPass / ISE syslog disconnect events.',
            'Exclude DHCP infrastructure, jump hosts, and server VLANs in `User-ID Include/Exclude Networks`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Compare WinRM/WMI DC Security Log polling, Syslog User-ID listeners, XML API, and Cloud Identity Engine (CIE) in terms of latency, scalability, Entra ID support, and failure modes.',
          a: 'WinRM over HTTPS polls on-prem Windows DC Security Logs cleanly without legacy DCOM firewall issues, but scales poorly across dozens of branch firewalls and has zero visibility into cloud-only Entra ID devices. NAC Syslog (ISE/ClearPass) delivers sub-second 802.1X IP-to-user updates including logout/accounting events, provided regex Parse Profiles stay accurate. XML API allows programmatic SOAR/custom identity pushes at high speed. Cloud Identity Engine (CIE) centralizes Entra ID, Okta, and on-prem AD group synchronization across NGFWs and Prisma Access without per-firewall LDAP binds, though username format alignment (`UPN` vs `DOMAIN\\user`) must be verified.',
          difficulty: 'Senior'
        },
        {
          q: 'How do Dynamic User Groups (DUGs) differ from static LDAP/CIE Security Group mappings, and how do you automate temporary quarantine without triggering a Panorama/NGFW configuration commit?',
          a: 'Static LDAP/CIE groups depend on directory polling schedules and require policy edits/commits when moving users between policy tiers. Dynamic User Groups filter membership dynamically using boolean expressions over user **tags** (e.g., `quarantine-critical`). External SOAR/SIEM tools or built-in PAN-OS Log Forwarding auto-tagging register/unregister user tags via the XML/REST User-ID API, updating Security Policy enforcement in the dataplane within seconds without executing a slow candidate-to-running configuration commit.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Stale IP-to-User Drift occur in high-turnover DHCP Wi-Fi or VDI pools, and how do `User Identification Timeout`, `WMI Probing` risks, and `User-ID Redistribution` hub/spoke topologies mitigate it?',
          a: 'Stale IP drift occurs when DHCP re-leases an IP address to a new host before the previous user mapping expires or emits a logout event. Mitigate it by keeping `User Identification Timeout` tight (45–60 min), ingesting NAC/DHCP release syslog events, and disabling `WMI Probing` (which triggers EDR alerts and fails on non-Windows hosts). Deploying a centralized User-ID Redistribution hub prevents conflicting DC polls across branch firewalls and enforces a single authoritative mapping cache across the estate.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Dynamic User Groups, Include/Exclude Guardrails & Commitless Tagging',
        objectives: [
          'Enforce `User-ID Include/Exclude Networks` and verify `WMI Probing` disabled.',
          'Configure a `DUG-SOC-QUARANTINE` rule and validate dynamic user state via operational CLI.'
        ],
        steps: [
          'Save `baseline-userid.xml` on the lab firewall.',
          'Configure `include-exclude-network` permitting client subnets and excluding DMZ/server subnets, and set `user-identification-timeout 45`.',
          'Create `DUG-SOC-QUARANTINE` matching tag `quarantine-critical` and attach it to a top-priority drop rule.',
          'Verify `show user dynamic-user-group all`, `show user ip-user-mapping all`, and `show user cloud-identity-engine status`, then revert cleanly to `baseline-userid.xml`.'
        ]
      },
      references: [
        {
          label: 'PAN-OS User-ID Architecture & Mapping Administration',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/user-id'
        },
        {
          label: 'Palo Alto Networks Cloud Identity Engine (CIE) Overview',
          url: 'https://docs.paloaltonetworks.com/identity/cloud-identity-engine/cloud-identity-engine-overview'
        },
        {
          label: 'PAN-OS Dynamic User Groups Concepts & Configuration',
          url: 'https://docs.paloaltonetworks.com/ngfw/help/10-1/objects/objects-dynamic-user-groups'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 6. pan-ssl-decryption-pki
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    SUB_DECRYPT_PKI_GP,
    {
      id: 'pan-ssl-decryption-pki',
      title: 'SSL Forward Proxy vs Inbound Inspection: ECDSA/RSA, HTTP/2 Coalescing & Exclusion Matrix',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Engineer TLS 1.3 and HTTP/2 decryption architectures comparing Forward Proxy (ECDSA/RSA re-signing) against SSL Inbound Inspection key-exchange constraints and surgical No-Decrypt exclusion matrices.',
      tags: ['SSL Decryption', 'Forward Proxy', 'Inbound Inspection', 'TLS 1.3', 'ECDSA', 'HTTP/2', 'Certificate Pinning', 'PAN-OS 11.2'],
      overview: 'Decrypting HTTPS is mandatory for App-ID, Threat Prevention, DLP, and WildFire visibility—yet careless decryption rollouts break modern TLS 1.3/HTTP/2 applications, trigger mTLS failures, or silently downgrade security. Beyond basic Forward Trust/Untrust concepts, senior PAN-OS engineers must master ECDSA vs RSA certificate re-signing performance, why SSL Inbound Inspection cannot passively inspect Perfect Forward Secrecy (ECDHE/TLS 1.3) without supported proxy termination or ADC offload, HTTP/2 connection coalescing across virtual hosts, and a disciplined No-Decrypt Exclusion Matrix.',
      keyConcepts: [
        {
          term: 'SSL Forward Proxy Key Exchange & ECDSA Performance',
          detail: 'In SSL Forward Proxy, the NGFW acts as an active TLS MitM terminating two independent TLS handshakes (client <-> firewall using Forward Trust Sub-CA; firewall <-> origin server). Using an **ECDSA (P-256)** Forward Trust Sub-CA rather than RSA-2048/4096 cuts DP certificate signing latency and CPU overhead dramatically at high TLS CPS.'
        },
        {
          term: 'SSL Inbound Inspection & ECDHE / TLS 1.3 Constraints',
          detail: 'SSL Inbound Inspection imports the DMZ server’s private key onto the firewall. Historically, passive key-based inspection worked only with static RSA key exchange (`TLS_RSA_*`); with ephemeral Diffie-Hellman (**ECDHE / TLS 1.3**), the private key never encrypts session keys! PAN-OS handles ECDHE/TLS 1.3 Inbound Inspection via hardware/DP proxy termination on supported platforms OR requires an inline ADC/reverse-proxy (F5/NGINX) decrypting ahead of the firewall when strict server-side forward secrecy is non-negotiable.'
        },
        {
          term: 'HTTP/2 (`ALPN h2`) Connection Coalescing Trap',
          detail: 'When a server certificate carries a wildcard/SAN (`*.microsoft.com`), HTTP/2 clients reuse a single decrypted TLS 1.3 TCP socket for multiple domains (`outlook.office.com` + `telemetry.microsoft.com`). If a `No-Decrypt` rule matches only one SNI, PAN-OS either disables HTTP/2 ALPN or requires URL-category matching to prevent policy bypass inside a coalesced stream.'
        },
        {
          term: 'TLS 1.3 Downgrade Trap (`Strip ALPN` / `No-Decrypt` Fallback)',
          detail: 'Never strip TLS 1.3 down to TLS 1.2 globally or force `block-unsupported-cipher` blindly without logging first—modern SaaS endpoints increasingly mandate TLS 1.3 + X25519/P-256 and reject downgraded handshakes.'
        },
        {
          term: 'Enterprise Decryption Exclusion Matrix',
          detail: 'Stack Decryption Policies strictly top-down: (1) Legal/Privacy `No-Decrypt` (`financial-services`, `health-and-medicine`, `government`); (2) Predefined Palo Alto SSL Decryption Exclusion EDL + verified pinned apps (`*.windowsupdate.com`, banking/EDR/mTLS domains); (3) Pilot/Corporate `Decrypt` (`SSL Forward Proxy`); (4) Inbound DMZ `SSL Inbound Inspection` (or explicit `No-Decrypt` if offloaded at ADC).'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: An enterprise enforces outbound SSL Forward Proxy across `TRUST -> UNTRUST` for 4,000 corporate users using TLS 1.3 and HTTP/2, while protecting an internal DMZ web portal (`203.0.113.50 -> 172.16.20.50`) where security compliance mandates TLS 1.3 / ECDHE ciphers.',
        'GUI Navigation Paths: Configure Decryption Profiles (`SSL Forward Proxy`, `SSL Inbound Inspection`, `SSL Protocol Settings` min/max TLS 1.2–1.3, `No-Decrypt` failure tracking) under `Objects > Decryption > Decryption Profile`. Build ordered Decryption Policies under `Policies > Decryption`. Inspect Palo Alto built-in exclusions under `Device > Certificate Management > SSL Decryption Exclusion`.',
        'Key Parameter Trap — `Block Sessions with Unsupported Ciphers / Client Auth`: In `Decryption Profile > SSL Forward Proxy`, enabling `Block sessions with client authentication` (mTLS) kills SaaS/partner portals requesting client smartcards or API mTLS certificates unless those FQDNs sit in an upper `No-Decrypt` rule! Inspect `Monitor > Logs > Decryption` (`client-auth-req` / `cert-validation-failure`) before enabling strict blocking.',
        'Preconditions & Operational Risk Warning: (1) Save `pre-decrypt-matrix.xml` and confirm the Enterprise `FWD-TRUST-SUBCA` (preferably ECDSA P-256 or RSA-2048 signed by internal PKI) is deployed to Windows, macOS, Linux, and developer toolstores (`NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, Firefox `enterprise_roots`) BEFORE enabling Forward Proxy on pilot users; (2) Never enable Forward Proxy directly on `source: any` across servers/IoT subnets without a staged pilot group—unmanaged IoT appliances lack internal CA trust and will immediately fail TLS.',
        'Deterministic Rollback Procedure: (1) If a critical SaaS or mTLS application breaks during rollout, add ONLY its verified SNI/Custom URL Category to the top `NO-DECRYPT-VERIFIED-PINNED` rule rather than disabling decryption globally; (2) If global DP CPU or widespread handshake failures occur (`show running resource-monitor` DP CPU > 85%), disable ONLY the newly widened `DECRYPT-CORP-OUTBOUND` rule (`set rulebase decryption rules DECRYPT-CORP-OUTBOUND disabled yes`), `commit`, and inspect `Monitor > Logs > Decryption`.'
      ],
      cliConfigs: [
        {
          title: 'Ordered Decryption Policy, TLS 1.3 Profile & Exclusion Matrix',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Objects > Decryption & Policies > Decryption)',
          code: `configure
# 1. Decryption Profile enforcing TLS 1.2 - TLS 1.3 & strict upstream cert validation
set profiles decryption DEC-CORP-TLS13 ssl-protocol-settings min-version tls1-2 max-version tls1-3
set profiles decryption DEC-CORP-TLS13 ssl-protocol-settings enc-algo-aes-256-gcm yes
set profiles decryption DEC-CORP-TLS13 ssl-protocol-settings enc-algo-aes-128-gcm yes
set profiles decryption DEC-CORP-TLS13 ssl-forward-proxy block-expired-certificate yes
set profiles decryption DEC-CORP-TLS13 ssl-forward-proxy block-untrusted-issuer yes
set profiles decryption DEC-CORP-TLS13 ssl-forward-proxy block-unknown-cert yes
set profiles decryption DEC-CORP-TLS13 ssl-forward-proxy restrict-cert-exts yes

# 2. Custom URL Category for verified pinned / mTLS endpoints (surgical exclusions)
set profiles custom-url-category URL-PINNED-EXCLUSIONS type "URL List" list [ "*.windowsupdate.com/" "*.corp-mtls-partner.example/" ]

# 3. Top-Down Decryption Rules: Compliance -> Pinned/mTLS -> Forward Proxy Decrypt
set rulebase decryption rules NO-DECRYPT-REGULATED from TRUST to UNTRUST category [ financial-services health-and-medicine ] action no-decrypt
set rulebase decryption rules NO-DECRYPT-PINNED from TRUST to UNTRUST category [ URL-PINNED-EXCLUSIONS ] action no-decrypt
set rulebase decryption rules DECRYPT-CORP-PILOT from TRUST to UNTRUST source GRP-DECRYPT-PILOT category any action decrypt type ssl-forward-proxy profile DEC-CORP-TLS13

commit validate
commit`
        },
        {
          title: 'TLS Decryption Memory, Exclude-Cache, Cipher & Failure Telemetry CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Inspect SSL decryption settings, HSM/hardware offload & dynamic exclude cache
show system setting ssl-decrypt setting
show system setting ssl-decrypt exclude-cache
show system setting ssl-decrypt certificate-cache

# 2. Inspect DP decryption memory & proxy module counters
debug dataplane show ssl-decrypt memory
show counter global filter delta yes category proxy

# 3. Query Decryption Logs (available PAN-OS 10.0+) for exact TLS failure reasons
show log decryption direction equal backward
show log decryption direction equal backward query "(err_index neq 0)"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show system setting ssl-decrypt setting` reports `Forward Proxy Ready: yes` with valid `FWD-TRUST-SUBCA` and `FWD-UNTRUST-CA` certificates loaded. `show log decryption direction equal backward` logs TLS 1.3 Forward Proxy sessions (`decrypted: yes`) for corporate pilot hosts while `*.windowsupdate.com/` hits `NO-DECRYPT-PINNED` (`decrypted: no`). Failed mTLS endpoints surface clearly in `exclude-cache` or decryption logs with `client-auth-req`.',
      comparisonTable: {
        title: 'Enterprise SSL/TLS Decryption Mode & Exclusion Matrix',
        headers: ['Traffic Class', 'Decryption Mode', 'Key / Trust Model', 'Recommended Policy Action'],
        rows: [
          ['General Corporate Web/SaaS', 'SSL Forward Proxy', 'Enterprise ECDSA Sub-CA (`Forward Trust`)', 'Decrypt (`TLS 1.2–1.3`, block invalid upstream certs)'],
          ['Banking / Healthcare / Gov', 'None (Privacy Compliance)', 'No certificate substitution', 'Top-priority `No-Decrypt` by URL Category'],
          ['Pinned Native Apps / mTLS', 'None (App/Protocol Constraint)', 'Verified SNI/FQDN Custom URL list', 'Surgical `No-Decrypt` + Decryption Log verification'],
          ['DMZ Public Servers (VIPs)', 'SSL Inbound Inspection (or ADC)', 'Server Leaf Cert + Private Key on NGFW', 'Decrypt on supported NGFW ciphers or terminate at ADC + L7 inspect']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Corporate macOS/Windows users access banking and browser HTTPS fine, yet `git`, `python pip`, or Node.js CLI developers fail with `CERTIFICATE_VERIFY_FAILED`.',
          causes: [
            'Developer CLI runtimes bundle their own Mozilla CA trust store (`certifi`, OpenSSL, Node built-in CAs) and ignore the Windows/macOS OS trust store containing `FWD-TRUST-SUBCA`.',
            'Developer package registries (`pypi.org`, `github.com`) are decrypted by `DECRYPT-CORP-PILOT`.'
          ],
          resolution: [
            'Distribute the Enterprise Root CA PEM bundle to developer endpoints via MDM/GPO environment variables (`SSL_CERT_FILE`, `REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS`, `git config http.sslCAInfo`).',
            'Keep `github.com` / `pypi.org` decrypted rather than broadly adding developer tools to `No-Decrypt` so WildFire/AV still scans downloaded packages.'
          ]
        },
        {
          symptom: 'A newly published DMZ server enforcing TLS 1.3 ECDHE fails to decrypt under `SSL Inbound Inspection` or resets client handshakes.',
          causes: [
            'Inbound Inspection key import alone cannot passively decrypt ephemeral ECDHE/TLS 1.3 handshakes unless the firewall acts as an inline proxy with supported hardware/ciphers or negotiates supported suites.',
            'Server leaf certificate chain imported onto the firewall omitted an intermediate CA or mismatched the active server key pair.'
          ],
          resolution: [
            'Verify the complete certificate chain (`Leaf + Intermediate`) on `Device > Certificate Management > Certificates` and inspect `show log decryption`.',
            'Use supported PAN-OS 11.x Inbound Inspection cipher settings or terminate TLS 1.3 ECDHE on a DMZ ADC/load balancer (`F5`/`NGINX`) feeding decrypted/re-encrypted inspectable traffic across the firewall zone.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Compare TLS 1.2 RSA vs ECDHE/ECDSA cipher negotiation under SSL Forward Proxy vs SSL Inbound Inspection—why does SSL Inbound Inspection fail when an internal web server forces TLS 1.3 or ECDHE without proxy/offload support?',
          a: 'In **SSL Forward Proxy**, the NGFW actively terminates two separate TLS sessions, so it fully supports TLS 1.3 and ECDHE with both client and origin server—and signing re-issued leaf certs with an **ECDSA** Sub-CA dramatically reduces DP CPU signing overhead compared to RSA. In **SSL Inbound Inspection**, if the NGFW attempts passive key-based inspection using only the server’s imported private key, Perfect Forward Secrecy (ECDHE and all of TLS 1.3) generates ephemeral per-session Diffie-Hellman keys that the static RSA private key cannot decrypt unless the firewall actively proxies/terminates the TLS session or an inline ADC/reverse-proxy terminates TLS ahead of the firewall.',
          difficulty: 'Principal'
        },
        {
          q: 'How does HTTP/2 multiplexing (`ALPN h2`) interact with PAN-OS SSL Forward Proxy and URL Filtering when multiple virtual hostnames share a single coalesced TLS connection?',
          a: 'HTTP/2 allows browsers to coalesce requests for multiple subdomains covered by the same SAN/wildcard certificate onto a single long-lived TCP/TLS socket. When SSL Forward Proxy decrypts that socket, PAN-OS inspects HTTP/2 `:authority` headers inside the stream so URL Filtering and App-ID evaluate each virtual host stream individually; however, you cannot selectively `No-Decrypt` a secondary virtual host mid-stream once the TLS socket was already decrypted on initial SNI without breaking coalescing (using distinct Decryption rules or disabling HTTP/2 coalescing via separate FQDNs/profiles avoids misrouting).',
          difficulty: 'Principal'
        },
        {
          q: 'Build a defensible Enterprise Decryption Exclusion Matrix balancing privacy/compliance regulations (`financial-services`, `health-and-medicine`), certificate pinning, and Zero Trust threat visibility.',
          a: 'Place legal/compliance `No-Decrypt` categories (`financial-services`, `health-and-medicine`, `government`) at the very top of `Policies > Decryption`, followed by Palo Alto’s predefined SSL Decryption Exclusion EDL and a tightly audited Custom URL Category containing only verified pinned/mTLS domains (confirmed via `Monitor > Logs > Decryption` `exclude-cache`, never whole subnets). Everything below enters SSL Forward Proxy with TLS 1.2–1.3 enforced, expired/untrusted upstream certificates blocked, and URL/Threat/WildFire inspection active—preserving privacy while closing >85% of encrypted malware blind spots.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build Ordered TLS 1.3 Decryption Matrix & Diagnose Exclusion Telemetry',
        objectives: [
          'Configure a TLS 1.2–1.3 Decryption Profile and ordered `No-Decrypt` -> `Decrypt` policy stack.',
          'Use `show system setting ssl-decrypt exclude-cache` and `show log decryption` to isolate failing SNIs without disabling decryption globally.'
        ],
        steps: [
          'Save `baseline-decrypt.xml` in an isolated lab firewall with `FWD-TRUST-SUBCA` (ECDSA or RSA) and self-signed `FWD-UNTRUST-CA`.',
          'Configure `DEC-CORP-TLS13` and ordered Decryption policies (`NO-DECRYPT-REGULATED` -> `NO-DECRYPT-PINNED` -> `DECRYPT-CORP-PILOT`).',
          'Run `show system setting ssl-decrypt setting`, `debug dataplane show ssl-decrypt memory`, and `show counter global filter delta yes category proxy`.',
          'Revert cleanly to `baseline-decrypt.xml` and verify empty `show config diff`.'
        ]
      },
      references: [
        {
          label: 'PAN-OS SSL/TLS Decryption Overview & Best Practices',
          url: 'https://docs.paloaltonetworks.com/network-security/decryption/administration/decryption-overview'
        },
        {
          label: 'PAN-OS SSL Forward Proxy Concepts & PKI Architecture',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/decryption/decryption-concepts/ssl-forward-proxy'
        },
        {
          label: 'PAN-OS SSL Inbound Inspection Concepts',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/decryption/decryption-concepts/ssl-inbound-inspection'
        },
        {
          label: 'IETF RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3',
          url: 'https://www.rfc-editor.org/rfc/rfc8446'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 7. pan-cert-management-ocsp-crl
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    SUB_DECRYPT_PKI_GP,
    {
      id: 'pan-cert-management-ocsp-crl',
      title: 'Certificate Lifecycle: Sub-CA Hierarchy, Panorama Distribution, CRL/OCSP Timeouts & Bypass Traps',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Architect safe Enterprise Sub-CA hierarchies on NGFWs, automate Panorama-to-NGFW certificate distribution, and prevent hard outage traps from strict CRL/OCSP timeouts and MGT Service Route leaks.',
      tags: ['PKI', 'Sub-CA', 'OCSP', 'CRL', 'Certificate Profile', 'Panorama', 'Service Route', 'PAN-OS 11.2'],
      overview: 'Certificate outages in Palo Alto estates rarely come from expired server certificates alone—they happen because CRL Distribution Points or OCSP Responders become unreachable through the Management interface, because `Block session if status unknown` was enabled on a flaky responder, or because engineers rotate a GlobalProtect/Panorama certificate without dual-profile staging. Mastering PKI Sub-CA trust boundaries, Panorama certificate deployment, and CRL/OCSP timeout mechanics prevents catastrophic VPN and TLS blackouts.',
      keyConcepts: [
        {
          term: 'Internal Sub-CA Hierarchy (Root -> Issuing CA -> Firewall Sub-CA)',
          detail: 'Never import your Enterprise Offline Root CA private key onto perimeter firewalls. Issue an intermediate Subordinate CA (`FWD-TRUST-SUBCA`, `Basic Constraints: CA=TRUE`, pathlen=0) from your internal Enterprise PKI (ADCS/Vault/EJBCa) for SSL Forward Proxy, while issuing distinct Leaf Certificates for GlobalProtect Portal/Gateway, Web UI, and IPsec IKEv2.'
        },
        {
          term: 'Panorama-to-NGFW Certificate Distribution',
          detail: 'Panorama pushes CA trust chains via Template Stacks (`Device > Certificate Management > Certificates`) or deploys firewall-specific device certificates via SCEP/EST/Panorama Certificate Management (`Panorama > Managed Devices > Device Certificates`), ensuring Master Key parity when distributing private keys.'
        },
        {
          term: 'Certificate Profile: CRL vs OCSP Verification Mechanics',
          detail: 'A `Certificate Profile` (`Device > Certificate Management > Certificate Profile`) specifies trusted CAs plus revocation checking via **OCSP** (real-time HTTP/TCP/80 status query per certificate) or **CRL** (periodic download of signed revocation lists). PAN-OS caches OCSP/CRL responses locally to reduce round-trip latency.'
        },
        {
          term: 'CRL/OCSP Timeout & Fail-Open vs Fail-Closed Traps',
          detail: 'By default, `Block session if certificate status cannot be determined` (strict/fail-closed) is unchecked (or checked selectively for high-assurance VPNs). If checked (`block-unknown-cert yes`), ANY reachability drop to the OCSP responder or CRL HTTP URL immediately locks out ALL GlobalProtect VPN users or breaks outbound TLS decryption!'
        },
        {
          term: 'Service Route Trap for OCSP / CRL / SCEP',
          detail: 'OCSP/CRL lookups originate from the Management Plane (`MGT` interface by default). If internal PKI CRL/OCSP servers are reachable only across an internal dataplane `TRUST` interface or IPsec tunnel, failing to configure a **Service Route** (`Device > Setup > Services > Service Route Configuration > CRL Status / OCSP`) causes silent revocation lookup timeouts!'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: A dual-site enterprise runs GlobalProtect machine-certificate auth + SSL Forward Proxy across 12 NGFWs managed by Panorama. Internal ADCS hosts OCSP (`http://ocsp.corp.internal/ocsp`) and CRL (`http://pki.corp.internal/crl/issuing.crl`) inside the `CORP-PKI` zone reachable ONLY via `ethernet1/1` (`TRUST`), while `MGT` sits in an isolated out-of-band management VLAN with no route to `CORP-PKI`.',
        'GUI Navigation Paths: Manage CAs, CSRs, OCSP Responders, and Certificate Profiles under `Device > Certificate Management` (or `Panorama > Templates > Device > Certificate Management`). Configure Service Routes for `CRL Status` and `OCSP` under `Device > Setup > Services > Service Route Configuration > Customize`.',
        'Key Parameter Trap — `Block Session on Timeout` + `OCSP Timeout (default 5s)`: Enabling `Block sessions if certificate status is unknown` without dual redundant OCSP responders AND explicit Service Routes turns a single PKI server reboot or MGT routing gap into a company-wide GlobalProtect and HTTPS outage. Conversely, leaving OCSP/CRL disabled completely allows stolen/revoked laptop certificates to keep authenticating until natural expiration!',
        'Preconditions & Operational Risk Warning: (1) Always verify `show system info` clock/NTP (`show ntp`) and test HTTP reachability to the OCSP/CRL URL from the exact source interface (`ping source <IP> ...` / `request certificate ocsp-status` or `show certificate`) BEFORE enabling `block-unknown-cert` or switching GlobalProtect to a new Certificate Profile; (2) Never overwrite an active GlobalProtect Portal/Gateway/IPsec leaf certificate in-place with an untested cert—stage a new cert name and reference it cleanly.',
        'Deterministic Rollback Procedure: (1) If enabling strict OCSP/CRL checking blocks valid GlobalProtect or SSL Proxy connections, immediately uncheck `Block session if status cannot be determined` (`set shared certificate-profile <PROFILE> block-unknown-cert no`) and `commit` while keeping CRL/OCSP logging active to diagnose the responder failure; (2) If a rotated leaf cert breaks GP/TLS, swap the `SSL/TLS Service Profile` back to the retained previous valid certificate and `commit`.'
      ],
      cliConfigs: [
        {
          title: 'OCSP Responder, Safe Certificate Profile & CRL/OCSP Service Route',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Device > Certificate Management & Device > Setup > Services)',
          code: `configure
# 1. Define OCSP Responder Profile (uses internal PKI URL)
set shared ocsp-responder OCSP-CORP-PKI host-name ocsp.corp.internal
set shared ocsp-responder OCSP-CORP-PKI nonce-extension yes

# 2. Certificate Profile binding Issuing CA + OCSP + CRL fallback
# NOTE: block-unknown-cert set to 'no' until dual OCSP + Service Route verified
set shared certificate-profile CERTPROF-GP-MACHINE CA CORP-ISSUING-CA ocsp-verify yes
set shared certificate-profile CERTPROF-GP-MACHINE CA CORP-ISSUING-CA crl-receive-timeout 5
set shared certificate-profile CERTPROF-GP-MACHINE CA CORP-ISSUING-CA ocsp-receive-timeout 5
set shared certificate-profile CERTPROF-GP-MACHINE use-crl yes
set shared certificate-profile CERTPROF-GP-MACHINE use-ocsp yes
set shared certificate-profile CERTPROF-GP-MACHINE block-expired-cert yes
set shared certificate-profile CERTPROF-GP-MACHINE block-unknown-cert no

# 3. Redirect OCSP & CRL lookups off isolated MGT onto dataplane TRUST interface
set deviceconfig system route service crl-status source address 10.10.1.2 interface ethernet1/1
set deviceconfig system route service ocsp source address 10.10.1.2 interface ethernet1/1

commit validate
commit`
        },
        {
          title: 'Certificate Chain, OCSP/CRL Cache, Service Route & System Log Verification CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Inspect installed CA/Leaf certs, expiration dates & key algorithms
show certificate
show ssl-tls-service-profile

# 2. Inspect active OCSP / CRL cache and revocation check status
debug ssl-vpn show ocsp-cache
show system setting service-route
show ntp

# 3. Inspect system/auth logs for OCSP timeout or cert chain failures
show log system subtype equal cert direction equal backward
less mp-log authd.log`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show certificate` lists `CORP-ROOT-CA` (`CA: yes`), `CORP-ISSUING-CA` (`CA: yes`), and `FWD-TRUST-SUBCA` (`valid`, ECDSA/RSA key intact) without expired dates. `show system setting service-route` confirms `crl-status` and `ocsp` source from `ethernet1/1` (`10.10.1.2`). `show log system subtype equal cert direction equal backward` shows clean OCSP responses (`GOOD`) without timeout resets.',
      comparisonTable: {
        title: 'PAN-OS Certificate Revocation & Trust Comparison',
        headers: ['Mechanism', 'Latency & Network Behavior', 'Offline Resilience', 'Primary Operational Risk'],
        rows: [
          ['OCSP (`use-ocsp yes`)', 'Real-time HTTP check per uncached serial', 'Short cache TTL only', 'Outage if OCSP URL unreachable and `block-unknown-cert` = yes'],
          ['CRL (`use-crl yes`)', 'Bulk list download (hours/days validity)', 'Survives temporary PKI blip until `Next Update` expires', 'Large enterprise CRLs (10+ MB) slow initial download over MGT'],
          ['OCSP + CRL Fallback', 'OCSP primary; falls back to CRL if OCSP unreachable', 'High (dual revocation source)', 'Both fail if `Service Route` points out isolated MGT VLAN'],
          ['Self-Signed Leaf / No Revocation', 'Zero external lookup', '100% local', 'Compromised laptop or firewall cert cannot be revoked before expiry']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GlobalProtect machine-certificate users fail login immediately after enabling `use-ocsp yes` + `block-unknown-cert yes`, while `authd.log` shows `OCSP response timeout`.',
          causes: [
            'Firewall sends OCSP HTTP requests out the `MGT` port by default, which cannot route to the internal ADCS OCSP responder located on `TRUST`.',
            'DNS resolution on MGT failed to resolve `ocsp.corp.internal`, or firewall NTP clock skew violated OCSP `thisUpdate/nextUpdate` validity.'
          ],
          resolution: [
            'Configure custom `Service Routes` for `ocsp` and `crl-status` pointing to the dataplane interface (`ethernet1/1`) that reaches internal PKI, and verify `ping source 10.10.1.2 host ocsp.corp.internal`.',
            'Temporarily set `block-unknown-cert no` until dual OCSP responders + Service Routes pass testing, and verify `show ntp` synchronization.'
          ]
        },
        {
          symptom: 'Browser clients show `NET::ERR_CERT_AUTHORITY_INVALID` after Panorama pushes a new `FWD-TRUST-SUBCA` to branch firewalls.',
          causes: [
            'Panorama Template exported/pushed only the leaf/sub-CA without the parent intermediate/root chain, or endpoints only trust the old Issuing CA.',
            'Master Key mismatch between Panorama and the target firewall corrupted the pushed private key (`cannot decrypt private key`).'
          ],
          resolution: [
            'Verify `show certificate` on the branch firewall for complete chain status (`Issuer` -> `Root`) and verify `show log system` for Master Key decryption warnings.',
            'Deploy the full issuing CA chain via MDM/GPO to endpoints first and ensure Master Key parity before pushing encrypted certs from Panorama.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must an enterprise NGFW deploy an Intermediate Subordinate CA issued by internal PKI rather than self-signing on the firewall or importing the Root CA private key onto perimeter NGFWs?',
          a: 'Self-signing a Forward Trust CA on each firewall forces IT to push and manage dozens of independent CA certs on endpoints and breaks seamless failover across sites. Importing the Enterprise Root CA private key onto perimeter NGFWs violates PKI security boundaries—a single compromised firewall would allow an attacker to mint trusted certs for the entire domain. Issuing a dedicated Subordinate CA (`CA=TRUE, pathlen=0`) keeps the Root CA offline, leverages existing endpoint Root trust, and allows rapid revocation of one compromised firewall Sub-CA without rebuilding enterprise PKI.',
          difficulty: 'Senior'
        },
        {
          q: 'How does PAN-OS handle OCSP vs CRL revocation verification timeouts, and why can an unreachable internal OCSP responder behind an isolated MGT interface break GlobalProtect or SSL Forward Proxy during an outage?',
          a: 'PAN-OS defaults OCSP/CRL queries to originate from the **Management (`MGT`)** interface (`Service Route`). If internal PKI servers sit inside a dataplane `TRUST` zone unreachable from out-of-band `MGT`, every OCSP/CRL check times out (default 5s). If `Block session if status unknown` (`block-unknown-cert`) is enabled in the Certificate Profile, PAN-OS fails closed—blocking every GlobalProtect client or TLS Forward Proxy connection immediately. Redirecting `ocsp` and `crl-status` Service Routes to the dataplane interface (and keeping CRL fallback + redundant OCSP) eliminates that outage trap.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare Panorama certificate deployment workflows and explain what happens to active GlobalProtect or IPsec sessions when rotating a Gateway leaf certificate without dual-profile staging.',
          a: 'Panorama can push shared CA trust lists via Template Stacks (`Certificate Management`) or provision per-firewall certs via SCEP/EST/Panorama Device Certificates (requiring Master Key alignment if private keys are pushed). Replacing or deleting an active Gateway `SSL/TLS Service Profile` certificate in place causes immediate TLS handshake mismatches for reconnecting clients and breaks SAML/portal trust if IdP/endpoint caches hold the old cert. Staging the new cert under a fresh `SSL/TLS Service Profile` (or keeping dual-CA trust in `Certificate Profile` during client cert rotation) enables zero-downtime cutover and instant rollback.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Sub-CA Chain, OCSP/CRL Profile & Service Route Verification',
        objectives: [
          'Verify OCSP/CRL Service Route mapping away from an isolated MGT interface.',
          'Validate safe fail-open vs strict revocation flags in a `Certificate Profile`.'
        ],
        steps: [
          'Save `baseline-pki.xml` on a lab PAN-OS firewall.',
          'Inspect `show certificate` and `show ntp` to establish baseline chain and clock accuracy.',
          'Configure `OCSP-CORP-PKI`, `CERTPROF-GP-MACHINE` (`use-ocsp yes`, `use-crl yes`, `block-unknown-cert no`), and custom `Service Route` entries for `ocsp` and `crl-status`.',
          'Run `show system setting service-route` and `show log system subtype equal cert`, then revert cleanly to `baseline-pki.xml`.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Certificate Management Administration',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/certificate-management'
        },
        {
          label: 'PAN-OS Configure OCSP Certificate Revocation Checking',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/certificate-management/certificate-revocation/online-certificate-status-protocol-ocsp'
        },
        {
          label: 'Palo Alto Networks KB: Controlling GlobalProtect VPN Access with OCSP',
          url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClIzCAK'
        },
        {
          label: 'IETF RFC 6960: X.509 Internet Public Key Infrastructure Online Certificate Status Protocol (OCSP)',
          url: 'https://www.rfc-editor.org/rfc/rfc6960'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 8. pan-globalprotect-saml-split
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    SUB_DECRYPT_PKI_GP,
    {
      id: 'pan-globalprotect-saml-split',
      title: 'GlobalProtect Portal vs Gateway Auth, Entra SAML/SSO, Split-Tunnel + DNS Suffix Split & HIP Architecture',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Design scalable GlobalProtect remote access with Entra ID SAML 2.0 SSO + Portal-to-Gateway cookie continuity, deterministic Include/Exclude Split-Tunneling, DNS suffix split resolution, and HIP posture gating.',
      tags: ['GlobalProtect', 'Portal', 'Gateway', 'Entra ID', 'SAML 2.0', 'Split-Tunnel', 'Split-DNS', 'HIP', 'PAN-OS 11.2'],
      overview: 'GlobalProtect (GP) scales across tens of thousands of hybrid workers only when Portal config delivery, Gateway tunnel enforcement, Entra ID SAML 2.0 authentication cookies, Split-Tunneling, Split-DNS, and HIP posture checks align cleanly. Common senior engineering failures include double SAML MFA prompts between Portal and Gateway, DNS-based video split-exclusions defeated by browser DNS-over-HTTPS (DoH), internal `corp.local` resolution leaks on Windows 11/macOS, and incorrect `Internal Host Detection` causing remote endpoints to miss internal resources.',
      keyConcepts: [
        {
          term: 'GlobalProtect Portal vs Gateway Architecture',
          detail: 'The **Portal** (`Network > GlobalProtect > Portals`) authenticates the user/device, checks client software upgrades, and delivers the XML Agent Configuration (Gateway list, On-Demand vs Always-On mode, Internal Host Detection IP/FQDN, and Certificate trust). The **Gateway** (`Network > GlobalProtect > Gateways`) terminates the IPSec (UDP/4501) or SSL fallback (TCP/443) data tunnel, assigns virtual tunnel IPs (`tunnel.x`), pushes Split-Tunnel/Split-DNS, and ingests HIP reports.'
        },
        {
          term: 'Entra ID SAML 2.0 SSO + Auth Override Cookie',
          detail: 'SAML 2.0 redirects the GP client embedded browser (or default OS browser) to Entra ID for MFA/Conditional Access. To stop users from completing SAML twice (Portal + Gateway), enable `Generate Cookie for Authentication Override` on Portal and `Accept Cookie for Authentication Override` on Gateways using the **exact same Cookie Encryption Certificate** and matching `User Attribute` format (`UPN`).'
        },
        {
          term: 'Split-Tunneling: Include/Exclude Routes vs Apps vs Domains',
          detail: '`Include Access Routes` send corporate CIDRs into the tunnel; `Exclude Access Routes` bypass IPs directly via local ISP. `Exclude Domains` (`*.zoom.us`) and `Exclude Applications` (process path on Windows/macOS) dynamically carve out high-bandwidth SaaS/UCaaS media—WARNING: domain-based split tunneling relies on intercepting standard OS UDP/53 DNS responses and **fails silently if browser DNS-over-HTTPS (DoH) is active**!'
        },
        {
          term: 'DNS Suffix Split-DNS & Network Services Tab',
          detail: 'Under `Gateway > Agent > Network Services`, configure internal DNS servers and `DNS Suffixes` (`corp.local`, `internal.example.com`). Paired with `Split-Tunnel Domain/DNS` modes, corporate domains query internal DNS over the tunnel while public domains resolve via local ISP DNS—preventing corporate DNS poisoning/NXDOMAIN errors and stopping remote public lookups from hairpining HQ.'
        },
        {
          term: 'Internal Host Detection & HIP Posture Enforcement',
          detail: 'When a laptop enters an internal campus LAN, the GP Agent performs a reverse DNS PTR query for the configured `Internal Host Detection` IPv4 address (`10.10.1.5 -> internal-check.corp.local`). Matching that FQDN switches the client seamlessly to an **Internal Gateway** (for User-ID + HIP collection without double-tunneling traffic!). HIP Objects (`Objects > GlobalProtect > HIP Objects`) evaluate EDR/BitLocker/OS patch status dynamically in Security Policies.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: An enterprise with 8,000 hybrid workers runs dual regional PA-3430 Gateways (`gw-eu.corp.com`, `gw-us.corp.com`) + central Portal (`vpn.corp.com`), authenticating via Microsoft Entra ID SAML 2.0. Users require split-tunneling excluding Zoom/Teams media (`*.zoom.us` + Microsoft 365 Optimize IP prefixes) and Split-DNS for `*.corp.internal`, while Security Policies block ERP (`172.16.30.0/24`) unless GlobalProtect HIP confirms `BitLocker = Encrypted` and `CrowdStrike = Running`.',
        'GUI Navigation Paths: Configure Entra SAML Server Profile under `Device > Server Profiles > SAML Identity Provider` and bind inside `Device > Authentication Profile`. Configure Portal Auth Override Cookie, Internal Host Detection, and HIP collection under `Network > GlobalProtect > Portals > Agent`. Configure Tunnel IP pools, Split-Tunnel Include/Exclude, Split-DNS suffixes, and Auth Override acceptance under `Network > GlobalProtect > Gateways > Agent > Client Settings`.',
        'Key Parameter Trap — `DoH` & `UDP/4501 ESP Blocked` Fallback: (1) If Chrome/Edge uses DNS-over-HTTPS (DoH), the GP agent cannot inspect plaintext DNS replies to populate `Exclude Domain` host routes—push GPO/MDM disabling browser DoH for managed endpoints or use explicit `Exclude Access Routes` (CIDRs) + `Exclude Applications`! (2) Ensure `UNTRUST` Security Policy and upstream ISP ACLs allow `UDP/4501` (IPsec ESP) as well as `TCP/443`; dropping UDP/4501 silently degrades all GP users into slower TCP-over-TCP SSL tunnel fallback (`tcp-meltdown`).',
        'Preconditions & Operational Risk Warning: (1) Verify NTP sync (`show ntp`) and SAML IdP signing certificate expiration BEFORE pushing Portal/Gateway SAML profiles; (2) Never activate a `Deny` Security Policy referencing a new HIP Profile without first enabling HIP collection on Portal AND running 7 days of `HIP Match` log observation (`Monitor > Logs > HIP Match`)—macOS vs Windows EDR process names frequently differ and can accidentally lock out an entire OS fleet!',
        'Deterministic Rollback Procedure: (1) If an Entra SAML or Split-Tunnel/HIP push breaks remote logins, keep an out-of-band/emergency local or RADIUS fallback Authentication Profile saved and swap the Gateway/Portal `Authentication Profile` back (or load `pre-gp-saml.xml`) and `commit`; (2) If a newly enforced HIP Profile blocks healthy endpoints, switch the ERP policy back to `HIP Profile: any` (or move the HIP block rule to `alert`/disabled), `commit`, and inspect `show user hip-report-info`.'
      ],
      cliConfigs: [
        {
          title: 'GlobalProtect Gateway Split-Tunnel, Split-DNS, Auth Cookie & HIP Policy',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Network > GlobalProtect > Portals / Gateways)',
          code: `configure
# 1. Dedicated Gateway Tunnel Interface & Zone
set network interface tunnel units tunnel.20 ip 172.30.0.1/24
set zone GP-REMOTE network layer3 tunnel.20
set network virtual-router VR-CORP interface tunnel.20

# 2. GlobalProtect Gateway Client Config: IP Pool, Split-Include, Split-Exclude & Split-DNS
set vsys vsys1 global-protect global-protect-gateway GP-GW-EU client-auth GP-AUTH-SAML auth-profile AUTH-ENTRA-SAML
set vsys vsys1 global-protect global-protect-gateway GP-GW-EU remote-user-tunnel-configs GP-CFG-CORP ip-pool [ 172.30.10.0/23 ]
set vsys vsys1 global-protect global-protect-gateway GP-GW-EU remote-user-tunnel-configs GP-CFG-CORP split-tunneling access-routes [ 10.0.0.0/8 172.16.0.0/12 ]
set vsys vsys1 global-protect global-protect-gateway GP-GW-EU remote-user-tunnel-configs GP-CFG-CORP split-tunneling exclude-access-routes [ 192.0.2.0/24 ]
set vsys vsys1 global-protect global-protect-gateway GP-GW-EU remote-user-tunnel-configs GP-CFG-CORP split-tunneling exclude-domains list [ "*.zoom.us" "*.webex.com" ]
set vsys vsys1 global-protect global-protect-gateway GP-GW-EU remote-user-tunnel-configs GP-CFG-CORP dns-server [ 10.10.1.53 10.10.2.53 ]
set vsys vsys1 global-protect global-protect-gateway GP-GW-EU remote-user-tunnel-configs GP-CFG-CORP dns-suffix [ corp.internal ]

# 3. Authentication Override Cookie acceptance on Gateway (matches Portal Cookie Cert!)
set vsys vsys1 global-protect global-protect-gateway GP-GW-EU client-auth GP-AUTH-SAML accept-cookie-auth-override lifetime-in-hours 12 cookie-encrypt-decrypt-cert CERT-GP-COOKIE

# 4. HIP Profile enforcing Disk Encryption + EDR inside Security Policy
set vsys vsys1 profiles hip-profiles HIP-COMPLIANT-ENDPOINT match "'HIP-DISK-ENCRYPTED' and 'HIP-EDR-ACTIVE'"
set rulebase security rules ALLOW-GP-ERP from GP-REMOTE to DC-ERP source 172.30.10.0/23 source-user any hip-profiles HIP-COMPLIANT-ENDPOINT destination OBJ-ERP-SERVERS application ssl service application-default action allow log-end yes

commit validate
commit`
        },
        {
          title: 'GlobalProtect Active Users, Tunnel Mode (IPsec/SSL), HIP & SAML Diagnostics CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Inspect connected users, tunnel protocol (IPsec vs SSL fallback), and virtual IPs
show global-protect-gateway current-user
show global-protect-gateway statistics

# 2. Verify GP User-ID mapping & submitted endpoint HIP report XML attributes
show user ip-user-mapping all type GP
show user hip-report-info

# 3. Verify SAML / Authentication daemon & NTP clock parity
show ntp
less mp-log authd.log
less mp-log gpsvc.log`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show global-protect-gateway current-user` lists connected remote workers with `Tunnel: IPSec` (UDP/4501 active, not SSL fallback), virtual IP in `172.30.10.0/23`, and `Auth: SAML` / cookie session active. `show user hip-report-info` reports matching `Disk Encryption` and `Anti-Malware/EDR` attributes satisfying `HIP-COMPLIANT-ENDPOINT`, permitting `ALLOW-GP-ERP`.',
      comparisonTable: {
        title: 'GlobalProtect Split-Tunneling & DNS Steering Options',
        headers: ['Control Option', 'Traffic Matched', 'Endpoint Mechanism', 'Critical Failure Mode'],
        rows: [
          ['Include Access Routes', 'Corporate CIDRs (`10.0.0.0/8`)', 'Injects OS routes into `tunnel` adapter', 'Missing subnet leaves internal app traffic going to home ISP'],
          ['Exclude Access Routes', 'Public UCaaS CIDRs (M365/Zoom IP)', 'Injects more-specific `/x` routes to local GW', 'Requires IP list maintenance via API/EDL'],
          ['Exclude Domains (`*.zoom.us`)', 'Dynamic FQDNs', 'GP driver inspects OS DNS UDP/53 responses', 'Breaks silently if browser DoH (DNS-over-HTTPS) is enabled'],
          ['Exclude Applications', 'Local binary path (`zoom.exe`)', 'OS WFP / Network Extension socket bypass', 'App update changing binary path breaks exact path match'],
          ['DNS Suffix Split-DNS', '`corp.internal` queries', 'OS NRPT (Win) / Resolver (macOS) steers DNS', 'Internal host lookup fails if client ISP blocks or overrides suffix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GlobalProtect connects via SAML and routes corporate subnets (`10.0.0.0/8`), yet Zoom traffic still hairpins over the VPN despite `*.zoom.us` being listed under `Exclude Domains`.',
          causes: [
            'Endpoint Chrome/Edge browser has DNS-over-HTTPS (DoH) enabled, bypassing plaintext UDP/53 DNS so the GlobalProtect driver never sees the A-record responses for `*.zoom.us`.',
            'Client OS/Gateway uses full-tunnel (`0.0.0.0/0`) without `Split-Tunnel` domain-exclusion driver enabled in Portal App config.'
          ],
          resolution: [
            'Disable DoH on managed corporate devices via MDM/GPO (`DnsOverHttpsMode = off`) OR switch UCaaS exclusions to published Zoom/M365 IP CIDRs (`Exclude Access Routes`) + `Exclude Applications`.',
            'Verify effective client routes locally via `route print` / `netstat -rn` and GP troubleshooting logs (`PanGPS.log`).'
          ]
        },
        {
          symptom: 'Remote laptops enter the corporate office LAN and connect to `Internal Gateway` or hang trying to reach `10.10.x.x` resources.',
          causes: [
            'Portal `Internal Host Detection` IPv4 reverse PTR record (`in-addr.arpa`) either resolves externally (wrong!) or fails to resolve on the corporate internal DNS server (`NXDOMAIN`).',
            'Internal DNS lacks a valid `PTR` record matching the exact FQDN configured in Portal `Internal Host Detection`.'
          ],
          resolution: [
            'Verify on a campus endpoint that `nslookup <Internal-Host-Detection-IP>` returns the exact configured hostname (and returns `NXDOMAIN`/timeout from home internet).',
            'Check `Network > GlobalProtect > Portals > Agent > Internal` configuration and confirm Internal Gateway reachability.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Trace the complete GlobalProtect Portal -> Entra ID SAML 2.0 -> Gateway authentication sequence including Authentication Override Cookie cryptography and what breaks if `User Attribute` formatting differs between Portal and Gateway.',
          a: 'First, the GP client hits the Portal (`TCP/443`), receives a SAML AuthnRequest, and authenticates the user at Entra ID (completing MFA/Conditional Access). Entra ID posts a signed SAML Assertion back to the Portal ACS URL. The Portal verifies the IdP signature, issues an encrypted **Authentication Override Cookie** signed/encrypted with the shared `Cookie Encryption Certificate`, and returns the Gateway list. The client then presents that cookie to the Gateway (`TCP/443`), which decrypts it using the identical certificate and authenticates without a second SAML prompt. If the Portal `User Attribute` (e.g., `UPN`) differs from the Gateway `Authentication Profile` / User-ID format (e.g., `sAMAccountName`), cookie verification or downstream User-ID Security Policies fail silently.',
          difficulty: 'Principal'
        },
        {
          q: 'Contrast Include Routes, Exclude Routes, Exclude Applications, and Exclude Domains in GlobalProtect Split-Tunneling—why do domain-based split exclusions (`*.zoom.us`) fail when DNS-over-HTTPS (DoH) is active in browsers?',
          a: 'Include and Exclude Access Routes inject static L3 CIDR routes into the endpoint OS routing table when the tunnel comes up. Exclude Applications intercepts socket creation by local executable path via OS kernel filters (WFP/NetworkExtension). Exclude Domains intercepts DNS responses on the endpoint to dynamically install `/32` host exclusion routes for resolved FQDNs. When Chrome, Edge, or Firefox enables DNS-over-HTTPS (DoH), DNS queries wrap inside encrypted TCP/443 HTTPS directly to an external DoH resolver—blinding the GP agent so dynamic `/32` bypass routes are never injected.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you design DNS Suffix Split-DNS and Internal Host Detection so corporate laptops transition from External to Internal Gateway mode on campus without blackholing internal `corp.local` FQDNs?',
          a: 'Under `Gateway > Agent > Network Services`, assign internal DNS servers alongside `DNS Suffixes` (`corp.internal`), configuring Windows NRPT / macOS split resolvers so internal FQDNs traverse the tunnel while public queries use local ISP DNS (or proxy through internal DNS intentionally). For campus transitions, configure Portal `Internal Host Detection` with an internal-only IP whose **reverse DNS PTR record** resolves ONLY on campus internal DNS to the exact configured hostname. On campus, the GP agent detects the PTR match, disconnects the External VPN tunnel, and registers directly with an Internal Gateway (collecting User-ID/HIP cleanly without hairpining campus LAN traffic).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate GlobalProtect Split-DNS, Cookie Override & HIP Policy Gating',
        objectives: [
          'Configure a GlobalProtect Gateway config with Split-Include, Split-Exclude domains, DNS Suffixes, and Authentication Override Cookie settings.',
          'Simulate HIP Profile enforcement in Security Policy and verify GP telemetry via CLI.'
        ],
        steps: [
          'Save `baseline-gp.xml` on the lab PAN-OS firewall.',
          'Configure `tunnel.20` (`GP-REMOTE`), `GP-GW-EU` IP pool (`172.30.10.0/23`), Split-Tunnel `access-routes` (`10.0.0.0/8`), `exclude-domains` (`*.zoom.us`), and `dns-suffix` (`corp.internal`).',
          'Configure `accept-cookie-auth-override` referencing the identical shared cookie certificate used by the Portal, and attach `HIP-COMPLIANT-ENDPOINT` to `ALLOW-GP-ERP`.',
          'Verify configuration via `commit validate`, inspect operational CLI outputs (`show global-protect-gateway current-user`, `show user hip-report-info`), and roll back cleanly to `baseline-gp.xml`.'
        ]
      },
      references: [
        {
          label: 'Palo Alto Networks GlobalProtect Administrator Documentation',
          url: 'https://docs.paloaltonetworks.com/globalprotect'
        },
        {
          label: 'GlobalProtect Split-Tunnel Traffic on Gateways Guide',
          url: 'https://docs.paloaltonetworks.com/globalprotect/10-1/globalprotect-admin/globalprotect-gateways/split-tunnel-traffic-on-globalprotect-gateways'
        },
        {
          label: 'PAN-OS Configure SAML Authentication Guide',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/authentication/configure-saml-authentication'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 9. pan-nat-dip-dipp-oversubscription
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    SUB_ROUTING_NAT_DEEP,
    {
      id: 'pan-nat-dip-dipp-oversubscription',
      title: 'Source NAT Deep Dive: DIP vs DIPP Ratios, Oversubscription (1x–8x), Persistent DIPP & Exhaustion Telemetry',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Calculate exact DIPP ephemeral port capacity across egress pools, tune 1x–8x oversubscription ratios safely, deploy Persistent DIPP without symmetric breakage, and prove NAT exhaustion via dataplane telemetry.',
      tags: ['Source NAT', 'DIP', 'DIPP', 'Oversubscription', 'Persistent DIPP', 'Port Exhaustion', 'NAT Pool', 'PAN-OS 11.2'],
      overview: 'High-density corporate internet gateways, VDI farms, and proxy egress tiers regularly suffer mysterious intermittent TCP connection failures when thousands of internal hosts share a single public IP under Dynamic IP and Port (DIPP) NAT. Senior engineers must understand exact port allocation limits per 5-tuple, how PAN-OS DIPP **Oversubscription** (`1x`, `2x`, `4x`, `8x`) reuses source ports safely across distinct destination servers, when **Persistent DIPP** (`Host-IP` vs `Host-IP-Port`) breaks or saves stateful banking/VoIP apps, and how to prove Source NAT exhaustion with `show running ippool` and global counters.',
      keyConcepts: [
        {
          term: 'Dynamic IP (DIP) vs Dynamic IP and Port (DIPP)',
          detail: '**DIP** allocates one public IP per internal client IP (1:1 dynamic lease from a pool without PAT); once all IPs in the pool are assigned, new hosts fail unless a `DIPP Fallback` address is configured! **DIPP** translates both IP and source port (`~64,512` usable ephemeral ports `1024–65535` per public IP across platforms, minus reserved/platform-allocated blocks).'
        },
        {
          term: 'DIPP Oversubscription (`1x`, `2x`, `4x`, `8x`) Mathematics',
          detail: 'Because TCP/UDP uniqueness requires a unique 5-tuple `(SrcIP, SrcPort, DstIP, DstPort, Proto)`, a translated `(NAT-IP:Port)` can be reused simultaneously as long as `(DstIP:DstPort)` differs! Setting DIPP oversubscription (`Device > Setup > Session > Session Settings > DIPP Oversubscription`) to `2x`, `4x`, or `8x` allows PAN-OS to reuse each translated source port up to 2, 4, or 8 times toward **different destination IP/port targets**—multiplying capacity from ~64k to ~512k concurrent flows per public IP (when destinations vary).'
        },
        {
          term: 'The Single-SaaS-VIP Bottleneck Trap',
          detail: 'Oversubscription (`8x`) CANNOT bypass the 5-tuple law when thousands of users hit the **exact same destination IP and port** (e.g., an external SaaS VIP `198.51.100.80:443` or corporate web proxy)! Two flows to the exact same `(DstIP:443)` cannot share `(NAT-IP:Port)`—capping concurrency at ~64k flows per public NAT IP regardless of oversubscription setting. Scaling past 64k connections to one VIP requires adding multiple IPs (`/29` or `/28` pool) to the DIPP NAT rule.'
        },
        {
          term: 'Persistent DIPP (`Host-IP` vs `Host-IP-Port`)',
          detail: 'Enabled under `Objects > Address` / NAT `Source Address Translation > Dynamic IP and Port > Address Type: Translated Address` -> `Persistent` (or configured per platform/NAT pool). Ensures all sessions from internal host `10.10.5.20` map to the **same egress public IP** (`Host-IP`) or consistent **Symmetric/Port** mapping (`Host-IP-Port`) across a multi-IP NAT pool—vital for banking/SSO sites validating consistent client source IP across parallel HTTPS sockets.'
        },
        {
          term: 'Symmetric NAT vs Endpoint-Independent Mapping (Port Preservation)',
          detail: 'PAN-OS DIPP defaults to symmetric-style dynamic port allocation; WebRTC/STUN/VoIP peers sensitive to changing source ports benefit from **Static 1:1** or **DIP (`Dynamic IP` 1:1)** rather than randomized PAT.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: A 6,000-seat VDI campus behind an active/passive PA-5410 pair routes outbound SaaS traffic (`TRUST -> UNTRUST`) through a single ISP `/29` public block (`203.0.113.16/29`: usable `.17` gateway, `.18` firewall interface, `.19–.22` NAT pool). Peak load hits 110,000 concurrent HTTPS sessions—mostly distributed across CDN/SaaS, plus 45,000 connections concentrated against a single external SASE/proxy VIP (`198.51.100.90:443`).',
        'GUI Navigation Paths: Configure NAT pool sizes and `Dynamic IP and Port` (`Translated Address` `/29` range) vs `Dynamic IP` with `Fallback` under `Policies > NAT > <Rule> > Translated Packet`. Tune global `DIPP Oversubscription` ratio (`1x`, `2x`, `4x`, `8x`) under `Device > Setup > Session > Session Settings > NAT Oversubscription`.',
        'Key Parameter Trap — Using `Interface Address` Instead of Dedicated NAT Pool + Wrong Oversubscription: Using `interface-address ethernet1/2` pins ALL outbound VDI NAT to one single IP (`.18`, max ~64k connections to any single destination IP!) even if four spare public IPs (`.19–.22`) sit unused in the `/29` block. Worse, setting `8x` oversubscription on low-memory platforms increases NAT table lookup overhead without helping single-VIP congestion!',
        'Preconditions & Operational Risk Warning: (1) Save `pre-nat-dipp.xml` and audit current NAT pool consumption (`show running ippool` and `show counter global filter category nat`) BEFORE changing `DIPP Oversubscription` or editing active NAT pools; (2) Changing global `DIPP Oversubscription` (`1x` -> `4x`) affects NEW NAT allocations and reduces available per-IP pool blocks differently across multi-DP hardware (`PA-5400/7000` allocates NAT blocks per dataplane slot/core!). Never overlap a NAT pool IP with the physical interface IP unless intentionally using interface PAT.',
        'Deterministic Rollback Procedure: (1) If adding a `/29` NAT pool IP causes upstream partner allow-lists or stateful SaaS apps to reject shifting source IPs, temporarily restrict that partner destination via an upper static/single-IP SNAT rule (or enable `Persistent` / single-address fallback) and `commit`; (2) If `DIPP Oversubscription` change destabilizes DP memory/NAT allocation, revert `set deviceconfig setting session nat-oversubscription-rate` (or `load config from pre-nat-dipp.xml`) and `commit`.'
      ],
      cliConfigs: [
        {
          title: 'Multi-IP DIPP NAT Pool, Dynamic IP Fallback & Persistent / Oversubscription Tuning',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Policies > NAT & Device > Setup > Session)',
          code: `configure
# 1. Tune global DIPP Oversubscription to 4x for high-density distributed SaaS egress
set deviceconfig setting session nat-oversubscription-rate 4x

# 2. Define dedicated /29 NAT Pool Range (separate from ethernet1/2 .18 IP)
set address-group GRP-NAT-POOL-EXT static [ OBJ-NAT-POOL-19-22 ]
set address OBJ-NAT-POOL-19-22 ip-range 203.0.113.19-203.0.113.22
set address OBJ-NAT-FALLBACK-18 ip-netmask 203.0.113.18/32

# 3. Scoped partner rule pinning static/persistent single IP for IP-sensitive SaaS
set rulebase nat rules SNAT-PARTNER-PERSIST from TRUST to UNTRUST
set rulebase nat rules SNAT-PARTNER-PERSIST source OBJ-VDI-NET destination OBJ-PARTNER-VIP
set rulebase nat rules SNAT-PARTNER-PERSIST source-translation dynamic-ip-and-port translated-address [ OBJ-NAT-FALLBACK-18 ]

# 4. Catch-all Outbound DIPP Pool (4 IPs -> ~258k flows even to single VIP, ~1M+ distributed)
set rulebase nat rules SNAT-CORP-OUTBOUND from TRUST to UNTRUST
set rulebase nat rules SNAT-CORP-OUTBOUND source OBJ-VDI-NET destination any
set rulebase nat rules SNAT-CORP-OUTBOUND source-translation dynamic-ip-and-port translated-address [ OBJ-NAT-POOL-19-22 ]

# 5. Example Dynamic IP (1:1 pool) WITH DIPP Fallback (for legacy VoIP/non-PAT tier)
set rulebase nat rules SNAT-VOIP-DIP from VOICE to UNTRUST
set rulebase nat rules SNAT-VOIP-DIP source OBJ-VOIP-HOSTS destination any
set rulebase nat rules SNAT-VOIP-DIP source-translation dynamic-ip translated-address [ OBJ-NAT-POOL-19-22 ]
set rulebase nat rules SNAT-VOIP-DIP source-translation dynamic-ip fallback translated-address [ OBJ-NAT-FALLBACK-18 ]

commit validate
commit`
        },
        {
          title: 'NAT Pool Utilization, Oversubscription & Exhaustion Telemetry CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Check live NAT IP/port allocation tables & free/used counts per NAT rule
show running ippool
show running nat-policy

# 2. Check active NAT exhaustion & translation failure counters (run twice for delta)
show counter global filter delta yes category nat
show counter global filter delta yes severity drop

# 3. Inspect current global DIPP oversubscription setting & session table load
show session info
show session all filter nat-rule SNAT-CORP-OUTBOUND`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show session info` confirms `NAT Oversubscription: 4x`. `show running ippool` displays `SNAT-CORP-OUTBOUND` actively allocating ephemeral ports across `203.0.113.19-203.0.113.22` with healthy free port headroom (`>80% available`) and zero `nat_tr_failed` / `flow_nat_dipp_alloc_fail` counter increments in `show counter global filter delta yes category nat`.',
      comparisonTable: {
        title: 'PAN-OS Source NAT Pool Types & Exhaustion Limits',
        headers: ['Source NAT Type', 'Capacity per Public IP', 'Persistence Across Sockets', 'Failure Symptom on Exhaustion'],
        rows: [
          ['DIP (`Dynamic IP`, 1:1)', '1 internal host IP per public IP', 'Yes (1:1 IP per host)', 'Total failure for extra hosts unless `Fallback DIPP` configured'],
          ['DIPP (`1x`, Single IP)', '~64k concurrent flows total', 'Single IP always', '`flow_nat_dipp_alloc_fail` once ~64k flows hit'],
          ['DIPP (`4x`/`8x`, Multi-IP Pool)', '~256k–512k per IP (varied Dst); ~64k per IP (same Dst:Port)', 'NO (unless Persistent DIPP / pinned rule)', 'Port exhaustion against single SaaS VIP if pool too small; breaking session-affinity banking apps'],
          ['Static 1:1 SNAT', '1 dedicated host', '100% deterministic', 'N/A (dedicated 1:1 mapping)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Users behind a single public DIPP IP report random web timeouts during morning login storms while `show session info` shows total firewall session count at only 12% of chassis max.',
          causes: [
            'Source NAT port exhaustion on the single egress IP (`203.0.113.18`): >60,000 sessions targeting the same SASE/proxy/SaaS destination IP:443 exhausted all ephemeral ports on that one IP despite low total chassis utilization.',
            'DIPP oversubscription was left at `1x`, or multiple DPs carved static port blocks leaving one DP core/slot out of NAT ports.'
          ],
          resolution: [
            'Run `show running ippool` and `show counter global filter delta yes category nat` to confirm `nat_tr_failed` / `dip_alloc_failed` increments.',
            'Expand the translated NAT pool (`203.0.113.19-203.0.113.22`) across multiple public IPs (and raise oversubscription to `2x`/`4x` for general distributed traffic).'
          ]
        },
        {
          symptom: 'An external banking or SAML partner portal drops users mid-login with `IP mismatch / Invalid session token` immediately after expanding the outbound NAT pool from 1 IP to a `/29` pool.',
          causes: [
            'Without Persistent DIPP (`Host-IP` affinity) or a dedicated single-IP SNAT rule, a user’s initial authentication socket used `203.0.113.19` while the subsequent API/browser socket translated to `203.0.113.21`.',
            'Remote application security policy rejects multi-IP session cookies.'
          ],
          resolution: [
            'Enable `Persistent` (`Host-IP`) on the DIPP NAT rule or create a dedicated single-IP SNAT rule (`SNAT-PARTNER-PERSIST`) above the pool rule for IP-sensitive partner destinations.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Calculate available ephemeral source port capacity across a single egress IP vs a `/29` NAT pool under `1x`, `2x`, `4x`, and `8x` DIPP oversubscription, and explain why 5-tuple destination uniqueness limits port reuse when thousands of clients hit the same SaaS VIP.',
          a: 'A single public IP offers roughly `64,512` ephemeral ports (`~64k` usable). At `1x`, that supports ~64k concurrent flows total. At `2x`/`4x`/`8x` oversubscription, PAN-OS can reuse a source port toward *distinct* `(DstIP:DstPort)` destinations—scaling distributed traffic capacity up to ~128k, ~256k, or ~512k flows per IP (and multiplying across 4 usable pool IPs in a `/29` to >1M distributed flows). However, TCP/UDP 5-tuple uniqueness forbids two concurrent flows from sharing the exact same `(NAT-IP, NAT-Port, DstIP, DstPort, Proto)`. Therefore, when thousands of clients connect to ONE identical SaaS VIP (`198.51.100.90:443`), oversubscription provides **zero** extra ports—hard-capping concurrency at ~64k per NAT IP unless you add more public IPs to the pool.',
          difficulty: 'Principal'
        },
        {
          q: 'Contrast Dynamic IP (`DIP`) with optional DIPP fallback vs Dynamic IP and Port (`DIPP`) vs Persistent DIPP—which applications break under non-persistent multi-IP DIPP?',
          a: 'Dynamic IP (`DIP`) assigns a whole public IP 1:1 from a pool without port translation (keeping source ports intact for VoIP/SIP/FTP/IPsec), and `Fallback DIPP` prevents outages when the pool runs out of 1:1 IPs by failing over to PAT on a designated IP. Standard multi-IP `DIPP` sprays consecutive TCP sockets from the same internal client across different pool IPs—breaking strict banking portals, SAML/SSO apps, and CDN session-binding checks that enforce consistent client source IP across parallel connections. `Persistent DIPP` (`Host-IP`) hashes each internal host consistently onto the same translated egress IP across its sessions.',
          difficulty: 'Senior'
        },
        {
          q: 'Using PAN-OS CLI (`show running ippool`, `show counter global`, `show session info`), how do you distinguish true Source NAT port exhaustion from upstream ISP rate-limiting or Security Policy drops?',
          a: 'Run `show running ippool` to check live allocated vs free DIP/DIPP entries per NAT rule—exhausted rules report `0 free` or allocation failures. Pair this with `show counter global filter delta yes category nat` and `severity drop`: true NAT exhaustion increments `flow_nat_dipp_alloc_fail` / `nat_tr_failed` / `flow_nat_no_nat_ip` directly on Slowpath. By contrast, Security Policy denies increment `flow_policy_deny` (with Traffic Log `policy-deny`), while upstream ISP rate-limiting shows clean session setup (`ACTIVE`) with TCP retransmissions and zero NAT allocation failure counters.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Model Multi-IP DIPP Pools, Oversubscription & NAT Exhaustion Telemetry',
        objectives: [
          'Configure a dedicated `/29` DIPP pool separate from the interface IP, a persistent partner SNAT exception, and a DIP-with-DIPP-fallback rule.',
          'Inspect `show running ippool` and `show counter global filter delta yes category nat`.'
        ],
        steps: [
          'Save `baseline-natpool.xml` in an isolated lab firewall.',
          'Configure `nat-oversubscription-rate 4x`, `SNAT-PARTNER-PERSIST` above `SNAT-CORP-OUTBOUND`, and `SNAT-VOIP-DIP` with fallback.',
          'Run `commit validate` and verify NAT pool telemetry via `show running ippool` and `show session info`.',
          'Roll back cleanly to `baseline-natpool.xml` and verify empty `show config diff`.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Source NAT Configuration & DIPP Oversubscription Guide',
          url: 'https://docs.paloaltonetworks.com/ngfw/networking/nat/source-nat'
        },
        {
          label: 'PAN-OS NAT Policy Rules Reference',
          url: 'https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules'
        },
        {
          label: 'PAN-OS Destination NAT & Proxy ARP Reference',
          url: 'https://docs.paloaltonetworks.com/ngfw/networking/nat/destination-nat'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 10. pan-ha-active-active-splitbrain
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    SUB_HA_PANORAMA_OPS,
    {
      id: 'pan-ha-active-active-splitbrain',
      title: 'Active/Active HA Architecture: Session Owner vs Setup, Virtual MACs/Floating IPs, HA3 Path & Split-Brain Recovery',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Architect Active/Active HA cleanly with Device-ID 0/1 segregated NAT pools, Virtual Address vs Floating IP + ECMP modes, HA3 MAC-in-MAC packet forwarding, and safe Split-Brain recovery runbooks.',
      tags: ['Active/Active HA', 'Session Owner', 'Session Setup', 'HA3', 'Floating IP', 'Virtual MAC', 'Split-Brain', 'PAN-OS 11.2'],
      overview: 'Active/Passive HA handles 95%+ of Palo Alto Networks deployments cleanly, yet edge data centers running active/active L3 ECMP across dual core routers or asymmetrical ISP edges occasionally deploy **Active/Active HA**. Misunderstanding Active/Active **Session Owner** vs **Session Setup**, forgetting to split DIPP NAT pools per `Device-ID` (`0` vs `1`), or failing to isolate HA1 + HA1-Backup + HA2 Keepalive leads to severe asymmetric drops, duplicate-IP outages, and chaotic Split-Brain loops.',
      keyConcepts: [
        {
          term: 'Session Owner vs Session Setup Election',
          detail: 'In Active/Active HA, **Session Setup** decides which firewall runs Slowpath (NAT/Security Policy lookup) on packet 1 (`First Packet` or `IP Modulo` / `IP Hash`), while **Session Owner** (`Primary Device` or `First Packet`) decides which firewall owns the session’s L7 App-ID/Content-ID/stateful TCP processing (`Device-ID 0` Active-Primary or `Device-ID 1` Active-Secondary).'
        },
        {
          term: 'Virtual Address (ARP Load-Sharing) vs Floating IP + L3 ECMP',
          detail: '**Virtual Address (ARP Load-Sharing)** shares one Gateway IP across both firewalls using `Device-ID 0` / `Device-ID 1` Virtual MACs (`00:1b:17:00:xx:yy`) distributed by upstream switch/firewall ARP load-sharing (`IP Modulo` / `IP Hash`). **Floating IP** assigns independent physical IPs to each unit for BGP/OSPF L3 ECMP while floating VIPs (`00:1b:17:...`) migrate automatically on unit failure.'
        },
        {
          term: 'HA1 / HA2 / HA3 Packet Flow Architecture',
          detail: 'HA1 (TCP/28769/28260) handles control/config sync and election (`Active-Primary` vs `Active-Secondary`); HA2 (EtherType `0x7261` or IP/UDP) syncs sessions, ARP, and IPsec SAs; **HA3** (EtherType `0x7262`, MAC-in-MAC encapsulation) forwards asymmetric packets arriving on the non-owner firewall directly to the Session Owner firewall at Layer 2 for L7/stateful processing.'
        },
        {
          term: 'Segregated NAT Pools by `Device-ID` (`0` vs `1`)',
          detail: 'CRITICAL A/A RULE: Both peers MUST NEVER share identical DIPP Source NAT pool IPs! Assign `NAT-POOL-DEV0` (`203.0.113.20`) bound to `HA Device Binding: 0` and `NAT-POOL-DEV1` (`203.0.113.21`) bound to `HA Device Binding: 1` (or Floating IP bound to Device 0/1) so both boxes never allocate duplicate `(SrcIP:SrcPort)` tuples simultaneously.'
        },
        {
          term: 'Split-Brain Detection & Recovery Discipline',
          detail: 'Split-Brain occurs when HA1 and HA1-Backup both break while dataplane ports remain UP—causing `Active-Primary` and `Active-Secondary` to simultaneously claim Device-0 Virtual MACs/Floating IPs. `HA2 Keepalive` (`action: split-datapath` or `log-only`) and independent out-of-band HA1-Backup (MGT) prevent dual-active collisions.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: Dual data-center perimeter PA-5420 units (`FW-AA-0` Device-ID `0` and `FW-AA-1` Device-ID `1`) sit below dual eBGP core switches using L3 ECMP (`max-path 2`) where asymmetric internet return flows frequently enter `FW-AA-1` for sessions initiated via `FW-AA-0`. HA1 (`10.255.1.1/30` <-> `.2`) runs direct crossover, HA1-Backup runs via isolated OOB MGT switch (`10.250.1.10` <-> `.11`), HA2 runs on `ethernet1/7`, and HA3 runs on dedicated 25G `ethernet1/8` (`Layer 2`).',
        'GUI Navigation Paths: Configure `Active-Active`, `Device ID` (`0`/`1`), `Session Owner`, `Session Setup`, `Virtual Address`, and `Floating IP` bindings under `Device > High Availability > General` and `Device > High Availability > Active/Active Config`. Bind `Device-ID 0/1` to distinct DIPP NAT pools under `Policies > NAT > Translated Packet` -> `Device Binding`.',
        'Key Parameter Trap — Capacity Sizing & L2 Loop over HA3: (1) Active/Active does NOT double survivable firewall capacity—each unit must remain below **40–45% DP CPU** during normal operation so one surviving unit carries 100% load upon failure; (2) HA3 (`0x7262`) MUST be a direct point-to-point L2 link (or dedicated unrouted VLAN without STP blocking/Mac-flap confusion) between the pair—never span HA3 across routed L3 hops or shared access switches without verifying EtherType `0x7262` forwarding.',
        'Preconditions & Operational Risk Warning: (1) Save `pre-ha-aa.xml` on both peers and verify identical PAN-OS version, Threat/App-ID content version, and license parity before enabling HA; (2) Never configure `Preemptive: yes` in production Active/Active or Active/Passive pairs—an unstable optical transceiver will oscillate ownership and HA3 packet forwarding endlessly.',
        'Deterministic Split-Brain Recovery Runbook: If both firewalls ever report `Active-Primary` / `active` (`show high-availability state` shows dual ownership): (1) Connect via out-of-band MGT/serial console—NEVER run recovery over in-band dataplane SSH; (2) Suspend the secondary peer (`request high-availability state suspend`) immediately to stop upstream CAM-table MAC flapping; (3) Repair HA1 + HA1-Backup physical/switch links and confirm `show high-availability control-link statistics` is healthy BEFORE running `request high-availability state functional` on the suspended peer; (4) Verify config/session sync (`show high-availability state-synchronization`) before restoring normal traffic.'
      ],
      cliConfigs: [
        {
          title: 'Active/Active HA Setup: Session Owner/Setup, HA1/HA2/HA3 & Segregated Device-ID NAT',
          platform: 'PAN-OS 11.1 / 11.2 (Unit 0 Config — GUI: Device > High Availability)',
          code: `configure
# 1. Enable Active/Active HA with Device-ID 0 & Virtual Address/Floating IP Session Ownership
set deviceconfig high-availability enabled yes
set deviceconfig high-availability group group-id 20
set deviceconfig high-availability group mode active-active device-id 0
set deviceconfig high-availability group mode active-active session-owner selection primary-device
set deviceconfig high-availability group mode active-active session-setup selection first-packet
set deviceconfig high-availability group peer-ip 10.255.1.2
set deviceconfig high-availability group election-option device-priority 100 preemptive no

# 2. Dedicated HA1, Out-of-Band HA1-Backup, HA2 (Session Sync) & HA3 (Packet Forwarding)
set deviceconfig high-availability interface ha1 port ethernet1/5 ip-address 10.255.1.1 netmask 255.255.255.252
set deviceconfig high-availability interface ha1-backup port management ip-address 10.250.1.10 netmask 255.255.255.0
set deviceconfig high-availability interface ha2 port ethernet1/7
set deviceconfig high-availability interface ha3 port ethernet1/8
set deviceconfig high-availability group state-synchronization ha2-keep-alive enabled yes action split-datapath

# 3. Segregated NAT Rules bound to Device-ID 0 vs Device-ID 1 (prevents port collisions!)
set rulebase nat rules SNAT-OUT-DEV0 from TRUST to UNTRUST active-active-device-binding 0
set rulebase nat rules SNAT-OUT-DEV0 source 10.10.0.0/16 destination any source-translation dynamic-ip-and-port translated-address 203.0.113.20
set rulebase nat rules SNAT-OUT-DEV1 from TRUST to UNTRUST active-active-device-binding 1
set rulebase nat rules SNAT-OUT-DEV1 source 10.10.0.0/16 destination any source-translation dynamic-ip-and-port translated-address 203.0.113.21

commit validate
commit`
        },
        {
          title: 'Active/Active HA State, Session Owner/Setup, HA3 Forwarding & Split-Brain Triage CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Inspect A/A states (active-primary vs active-secondary), Device-ID & sync health
show high-availability all
show high-availability state
show high-availability state-synchronization

# 2. Inspect HA1, HA2 & HA3 statistics and link/path monitoring
show high-availability control-link statistics
show high-availability data-link statistics
show high-availability link-monitoring all
show high-availability path-monitoring all

# 3. Verify HA3 forwarded packet counters and Session Owner on specific flows
show counter global filter delta yes category ha
show session id 50122

# 4. Controlled Split-Brain isolation on Secondary peer (Operational mode)
# request high-availability state suspend
# request high-availability state functional`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show high-availability state` reports `local-info: active-primary (device-id 0)` and `peer-info: active-secondary (device-id 1)`, `Configuration Sync: synchronized`, and `HA3 Link: Up`. `show session id 50122` displays `ha-session-owner: 0` even when return packets entered `device-id 1` and traversed `HA3` (`ha_ha3_fwd` increments cleanly in `show counter global filter delta yes category ha`).',
      comparisonTable: {
        title: 'Active/Active HA Design Parameters & Tradeoffs',
        headers: ['A/A Design Choice', 'How Traffic Flows', 'Pros', 'Critical Operational Caveat'],
        rows: [
          ['`Primary-Device` Session Owner', 'Device 0 owns sessions; Device 1 forwards via HA3 if needed', 'Predictable single owner for L7/CTD', 'Adds HA3 bandwidth overhead if Device 1 receives most traffic'],
          ['`First-Packet` Session Owner', 'Unit receiving packet 1 becomes Session Owner', 'Minimizes HA3 hops on symmetric flows', 'Requires split NAT pools (`Device-ID 0` vs `1`) to avoid PAT conflict'],
          ['Virtual Address (ARP Load-Share)', 'Shared VIP; upstream ARP receives Device 0/1 Virtual MACs', 'Works with L2 switches without BGP/ECMP', 'Requires L2 ARP hash symmetry or HA3 forwarding'],
          ['Floating IP + L3 ECMP', 'Physical BGP IPs + Floating VIPs migrate on failover', 'Clean L3 ECMP with upstream core routers', 'Each peer needs unique BGP router-ID, peering IP & NAT binding']
        ]
      },
      troubleshooting: [
        {
          symptom: 'In Active/Active HA, asymmetric TCP flows returning through `FW-AA-1` drop silently or spike latency, while `show counter global` shows `ha_ha3_send_err` or `flow_tcp_non_syn_drop`.',
          causes: [
            'HA3 physical link (`ethernet1/8`) is down, MTU-mismatched (MAC-in-MAC adds ~18+ bytes overhead!), or crossing an L2 switch dropping EtherType `0x7262`.',
            'HA2 session sync failed (`state-synchronization: off`), so `FW-AA-1` did not recognize the session owner on `FW-AA-0`.'
          ],
          resolution: [
            'Verify direct fiber/DAC or jumbo MTU (e.g., >=1530 bytes on intermediate switch trunk) for HA3, and check `show high-availability data-link statistics`.',
            'Verify `show high-availability state-synchronization` reports `Enabled` and `Synchronized`.'
          ]
        },
        {
          symptom: 'Remote external servers randomly reset outbound user connections in Active/Active HA (`duplicate TCP sequence / port collision`).',
          causes: [
            'Both `FW-AA-0` and `FW-AA-1` shared the exact same DIPP NAT rule without `active-active-device-binding 0` vs `1`—causing both firewalls to translate different users onto the exact same public IP and ephemeral port simultaneously!'
          ],
          resolution: [
            'Create explicit NAT rules bound separately to `Device-ID 0` (`203.0.113.20`) and `Device-ID 1` (`203.0.113.21`) or assign distinct Floating IPs per Device-ID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'In Active/Active HA, trace what happens when Session Owner (`Device-ID 0`) differs from Session Setup (`Device-ID 1`)—which unit runs NAT, App-ID, and Content-ID, and how does HA3 (EtherType `0x7262`) handle asymmetric return packets?',
          a: 'When `Session Setup` runs on `Device-ID 1`, `Device-ID 1` performs initial Slowpath route/NAT/Security Policy lookup on packet 1, allocates the session under `Device-ID 0` as `Session Owner`, and syncs setup over HA2. All ongoing L7 App-ID, SSL decryption, Content-ID inspection, and stateful TCP sequence tracking occur strictly on the **Session Owner** (`Device-ID 0`). Whenever asymmetric packets for that flow arrive at `Device-ID 1`, `Device-ID 1` checks its synced session table, sees `Owner = 0`, encapsulates the frame in MAC-in-MAC (`HA3`, EtherType `0x7262`), and forwards it across the HA3 link to `Device-ID 0` for inspection and egress.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare Virtual Address (ARP Load-Sharing) vs Floating IP + L3 ECMP in Active/Active HA, including why NAT IP pools must be split across `Device-ID 0` and `Device-ID 1`.',
          a: 'Virtual Address shares a single logical gateway IP across both units while responding to ARP with `Device 0` or `Device 1` Virtual MACs based on `IP Modulo` or `IP Hash` (ideal for L2 access/core segments). Floating IP + L3 ECMP gives each firewall independent physical/loopback BGP peering IPs while dynamically migrating Floating VIPs to the surviving peer on failure (ideal for routed L3 data center cores). In BOTH designs, if `Device 0` and `Device 1` share a single unsegregated DIPP NAT IP without `Device-ID` binding, both independent dataplanes can allocate the exact same `(NAT-IP:Port)` to different sessions toward the same server—causing immediate TCP collisions. Binding separate NAT IPs (`Device-ID 0` vs `1`) guarantees disjoint port spaces.',
          difficulty: 'Principal'
        },
        {
          q: 'During a Split-Brain incident (`both peers active`), why is repairing HA1, HA1-Backup, and HA2 Keepalive BEFORE un-suspending the secondary peer critical to avoiding a second CAM-table flap?',
          a: 'If an engineer immediately un-suspends or reboots one unit while both HA1 and HA1-Backup remain physically severed, the returning firewall boots isolated from its peer, sees zero HA1 heartbeats, promotes itself straight back to `Active`—triggering a second Simultaneous Virtual MAC/Floating IP conflict and upstream switch CAM-table oscillation. You must suspend one peer via OOB MGT/console, restore and verify `show high-availability control-link statistics` on BOTH HA1 and HA1-Backup, and ONLY THEN transition the suspended peer back to `functional`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Active/Active Device-ID NAT Binding & Split-Brain Recovery Drill',
        objectives: [
          'Configure A/A HA parameters (`Device-ID 0`, `HA3`, `split-datapath` keepalive, and Device-ID segregated NAT pools).',
          'Rehearse OOB Split-Brain suspension, HA1 validation, and safe restoration.'
        ],
        steps: [
          'Save `baseline-ha.xml` on both lab VM-Series/hardware units.',
          'Configure `mode active-active`, `ha1`, `ha1-backup`, `ha2`, `ha3`, and `SNAT-OUT-DEV0` / `SNAT-OUT-DEV1` with explicit `active-active-device-binding`.',
          'Inspect `show high-availability all`, `show high-availability state-synchronization`, and `show counter global filter delta yes category ha`.',
          'Simulate controlled suspension (`request high-availability state suspend`) on the secondary unit, verify single-unit ownership, verify HA1 stats, restore `functional`, and revert cleanly to `baseline-ha.xml`.'
        ]
      },
      references: [
        {
          label: 'PAN-OS High Availability Architecture Reference',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/high-availability'
        },
        {
          label: 'PAN-OS Configure Active/Active HA Guide',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/high-availability/set-up-activeactive-ha'
        },
        {
          label: 'PAN-OS Configure Active/Passive HA Guide',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/high-availability/set-up-activepassive-ha'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 11. pan-panorama-templates-stacks
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    SUB_HA_PANORAMA_OPS,
    {
      id: 'pan-panorama-templates-stacks',
      title: 'Panorama Scale Architecture: Template Stack Priority, Device Group Pre/Post Shadowing & Push Conflicts',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Structure enterprise Panorama estates with conflict-free Template Stack layering, Device Group Pre/Post-Rule inheritance, object override discipline, and deterministic push failure recovery.',
      tags: ['Panorama', 'Template Stack', 'Device Group', 'Pre-Rules', 'Post-Rules', 'Variables', 'Push Conflict', 'PAN-OS 11.2'],
      overview: 'Panorama manages hundreds or thousands of NGFWs by splitting configuration into **Templates / Template Stacks** (`Network` + `Device` tabs) and **Device Groups** (`Policies` + `Objects` tabs). When fleets scale across regions, outages happen when engineers misunderstand Template Stack top-down override priority, accidentally click `Force Template Values`, let parent `Pre-Rules` shadow child exceptions, or collide object names (`Disable Override` vs `Allow Override`) across Device Group levels.',
      keyConcepts: [
        {
          term: 'Template Stack Top-Down Priority & Variables',
          detail: 'A Template Stack layers multiple Templates in an ordered list (e.g., 1. `TPL-SITE-SPECIFIC`, 2. `TPL-REGION-EU`, 3. `TPL-CORP-BASE`). When two Templates configure the same scalar parameter (e.g., primary NTP server or MGT password profile), the **highest** Template in the stack list wins! Non-overlapping list items (like separate interfaces or zones) merge together. Template Variables (`$eth1_2_ip`, `$bgp_asn`) parameterize unique per-firewall values inside shared Templates.'
        },
        {
          term: 'Local Firewall Override (Green/Orange Gear Icons) vs `Force Template Values`',
          detail: 'Locally edited settings on an NGFW override Panorama Template values (marked by an orange/green split gear icon). Clicking **Force Template Values** during `Commit and Push` deletes ALL local firewall Network/Device overrides on that unit—wiping any emergency local static route, interface IP, or Service Route!'
        },
        {
          term: 'Device Group Hierarchy (`Shared -> Parent -> Child`)',
          detail: 'Security, NAT, Decryption, and DoS policies evaluate strictly in order: `Shared Pre-Rules` -> `Parent DG Pre-Rules` -> `Child DG Pre-Rules` -> `Local Firewall Rules` -> `Child DG Post-Rules` -> `Parent DG Post-Rules` -> `Shared Post-Rules` -> `Default Rules` (`intrazone`/`interzone`).'
        },
        {
          term: 'Pre-Rule vs Post-Rule Shadowing & Object Collisions',
          detail: 'A broad `Pre-Rule` in `Shared` or `Parent DG` (e.g., `Allow any` or `Deny category` matching broadly) **shadows** every `Child DG` `Pre-Rule` and `Local` rule below it! Similarly, if an Address Object `SVR-APP` is defined in `Shared` with `Disable Override` unchecked, a `Child DG` overriding `SVR-APP` breaks central intent unless `Disable Override` is strictly enforced on global security objects.'
        },
        {
          term: 'Commit to Panorama vs Push to Devices (`Commit and Push`)',
          detail: '`Commit to Panorama` validates and commits changes ONLY inside Panorama’s local candidate DB. `Push to Devices` (or combined `Commit and Push`) merges Device Group + Template Stack XML with each target firewall’s local config and triggers per-firewall dataplane validation.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: A global enterprise manages 40 PA-Series firewalls from an Active/Passive Panorama HA pair (`M-600`). Hierarchy spans `Shared` -> `DG-EMEA` / `DG-AMER` -> `DG-PLANT-MUNICH` / `DG-HQ-WARSAW`, paired with Template Stack `STACK-PLANT-MUNICH` (`1. TPL-MODEL-PA1410`, `2. TPL-EMEA-NET`, `3. TPL-GLOBAL-BASE`).',
        'GUI Navigation Paths: Build Templates and Template Stacks under `Panorama > Templates` (use `Stack` preview tab `View Effective Configuration` before pushing!). Build Device Group hierarchy under `Panorama > Device Groups` and assign Pre/Post rules under `Policies > Security > Pre Rules / Post Rules` with the exact DG context selected in the upper-left dropdown. Execute pushes under `Commit > Commit and Push > Edit Selections` (`Device Groups`, `Templates`, `Include Device and Network Templates`).',
        'Key Parameter Trap — `Share Unused Address and Service Objects` & `Push Scope`: Pushing a huge `Shared` object database to small branch PA-440s can exceed object capacity unless `Device Services` / `Share Unused Address and Service Objects with Devices` is turned OFF (`Panorama > Setup > Management > Panorama Settings`) so firewalls receive only objects referenced by their assigned Device Group rules.',
        'Preconditions & Operational Risk Warning: (1) Always verify `Panorama > Managed Devices > Summary` shows `Connected: Yes`, matching Apps & Threats content versions, and clean `Config Sync: In Sync` BEFORE pushing changes; (2) NEVER check `Force Template Values` during a fleet push unless you have audited every local override across all selected firewalls—one click can drop local MGT routes or out-of-band Service Routes across 40 sites simultaneously! Always push pilot/canary firewalls first (`Edit Selections -> Pilot DG/Device`) rather than all managed devices at once.',
        'Deterministic Rollback Procedure: (1) On Panorama, if a bad `Commit and Push` breaks a regional site, open `Panorama > Config Audit` or `Device > Setup > Operations > Load named configuration snapshot` / `Manage Configuration` -> revert Panorama to the previous Commit ID (`Revert to Version`), run `Commit to Panorama`, and push ONLY to the affected Device Group/Template Stack; (2) If Panorama itself loses connectivity to an isolated firewall during a bad push, log into the firewall directly via OOB MGT, run `load config from <last-good>` or disable the pushed local override, and commit locally while re-establishing Panorama control.'
      ],
      cliConfigs: [
        {
          title: 'Panorama Template Stack Layering, Variables & Pre/Post Device Group Rules',
          platform: 'Panorama 11.1 / 11.2 (Configure Mode — GUI: Panorama > Templates / Device Groups)',
          code: `configure
# 1. Layer Templates inside a Stack (Top position wins on overlapping scalar params)
set template-stack STACK-PLANT-MUNICH templates [ TPL-MODEL-PA1410 TPL-EMEA-NET TPL-GLOBAL-BASE ]
set template-stack STACK-PLANT-MUNICH variable $wan_ip type ip-netmask 198.51.100.14/30
set template-stack STACK-PLANT-MUNICH devices 001801009999

# 2. Enforce Shared Global Block in Pre-Rules (top of stack) & Catch-all Deny Log in Post-Rules
set shared pre-rulebase security rules BLOCK-EDL-SANCTIONED from any to any source EDL-MALICIOUS-IP destination any application any service any action drop log-end yes
set device-group DG-PLANT-MUNICH parent-dg DG-EMEA
set device-group DG-PLANT-MUNICH pre-rulebase security rules ALLOW-PLANT-SCADA from OT-LAN to SCADA-DMZ source OBJ-PLC-NET destination OBJ-SCADA-HIST application [ modbus opc-ua ] service application-default action allow log-end yes
set shared post-rulebase security rules LOG-INTERZONE-FALLBACK from any to any source any destination any application any service any action deny log-end yes

# 3. Disable object override on critical shared objects to prevent child spoofing
set shared address OBJ-GLOBAL-DNS ip-netmask 10.10.1.53/32 disable-override yes

commit`
        },
        {
          title: 'Firewall-Side Verification of Merged Panorama Policy, Stack Origins & Push Jobs',
          platform: 'PAN-OS Firewall Operational CLI (11.1 / 11.2)',
          code: `# 1. Verify Panorama connection, certificate & sync status on NGFW
show panorama-status
request panorama-connectivity-check

# 2. Inspect pushed Pre/Post rules vs merged effective running policy
show config pushed-shared-policy
show config pushed-template
show config merged

# 3. Verify exact push job progress and failure lines on Panorama or Firewall
show jobs all
show jobs id <JOB_ID>`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show panorama-status` on the managed branch firewall reports `Connected: yes` and `HA state: synchronized`. `show config pushed-template` shows `$wan_ip` resolved to `198.51.100.14/30` with `TPL-MODEL-PA1410` taking precedence over `TPL-GLOBAL-BASE` on overlapping scalar fields. `show config merged` displays `BLOCK-EDL-SANCTIONED` (`Shared Pre-Rule`) evaluated above `ALLOW-PLANT-SCADA` (`Child Pre-Rule`) and `LOG-INTERZONE-FALLBACK` (`Shared Post-Rule`).',
      comparisonTable: {
        title: 'Panorama Configuration Containers & Precedence Rules',
        headers: ['Panorama Construct', 'Scope Controlled', 'Evaluation / Override Winner', 'Common Production Pitfall'],
        rows: [
          ['Template Stack', 'Network + Device config (VR, Zones, NTP, Syslog)', 'Local FW Override > Top Template > Lower Template', '`Force Template Values` silently wipes emergency local overrides'],
          ['Template Variables (`$var`)', 'Per-device IP/ASN/interface differences', 'Device-specific value > Stack default > Template default', 'Missing variable binding on 1 unit aborts entire multi-device push'],
          ['Device Group Pre-Rules', 'Top-priority security/NAT/decrypt policies', 'Shared -> Parent DG -> Child DG -> Local', 'Broad Parent Pre-Rule shadows Child DG exceptions below it'],
          ['Device Group Post-Rules', 'Baseline fallback / global logging rules', 'Evaluated AFTER Local FW Rules (Child -> Parent -> Shared)', 'Placing critical security blocks in Post-Rules lets Local Allows bypass them']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Panorama `Commit and Push` succeeds on 37 firewalls, yet fails on 3 branch firewalls with `Validation Error: interface ethernet1/2 in zone UNTRUST does not exist in template`.',
          causes: [
            'The 3 branch firewalls are older PA-820/PA-440 models or have local interface overrides (`ethernet1/4` vs `ethernet1/2`), or a Template Variable (`$wan_iface`) was left undefined at the Device level.',
            'Target firewalls run a different PAN-OS software or Apps & Threats version lacking an App-ID referenced by `Shared` Pre-Rules.'
          ],
          resolution: [
            'Run `show jobs id <JOB_ID>` on Panorama to read the exact failing device serial and schema error line.',
            'Assign missing variables in `Panorama > Templates > Template Stack > Variables` (or isolate hardware-specific ports into a dedicated `TPL-MODEL-*` template placed at Position 1 of the Stack) and re-push ONLY to the 3 failed firewalls.'
          ]
        },
        {
          symptom: 'An administrator adds an allow exception rule inside `DG-PLANT-MUNICH` Pre-Rules, commits and pushes cleanly, yet Traffic Logs show traffic still blocked by `Shared`.',
          causes: [
            'A broader Deny/Drop rule exists inside `Shared Pre-Rules` or `DG-EMEA Pre-Rules`, which always evaluate BEFORE `DG-PLANT-MUNICH Pre-Rules`!',
            'Alternatively, the rule was placed in `Post-Rules` instead of `Pre-Rules`, sitting below a broader local/parent deny.'
          ],
          resolution: [
            'Inspect `show config merged` on the target firewall or Panorama `Policy > Security > Preview Rules` (selecting `DG-PLANT-MUNICH`) to view the exact flattened top-down order.',
            'Move global block rules that permit child exceptions selectively (`Shared` exceptions) or narrow the parent Pre-Rule scope.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Inside a Panorama Template Stack, if `Template-Regional` (position 2) and `Template-Base` (position 3) both define an NTP server and a Virtual Router static route, which value wins—and how does a local firewall override interact with Template Stack pushes?',
          a: 'In a Template Stack, **higher priority equals smaller position number (top of the list)**: `Template-Regional` (position 2) overrides `Template-Base` (position 3) for scalar conflicts like the primary NTP server, while distinct static routes in the same Virtual Router merge unless their route names collide (in which case position 2 wins). However, any setting overridden locally on the firewall (`green/orange gear`) always beats the entire Template Stack during normal pushes—UNLESS an admin checks `Force Template Values`, which permanently erases all local overrides on that unit.',
          difficulty: 'Principal'
        },
        {
          q: 'Trace the full Device Group evaluation stack across `Shared`, `Parent DG`, and `Child DG` (`Pre-Rules` vs `Local Rules` vs `Post-Rules`) and explain why object override settings (`Disable Override`) prevent policy drift.',
          a: 'Firewalls evaluate merged policies strictly top-down: `Shared Pre-Rules` -> `Parent DG Pre-Rules` -> `Child DG Pre-Rules` -> `Local Firewall Rules` -> `Child DG Post-Rules` -> `Parent DG Post-Rules` -> `Shared Post-Rules` -> `Default Rules`. Because `Shared Pre-Rules` sit at the very top, a broad `Shared` rule shadows every child exception below it. If an object in `Shared` omits `Disable Override`, a child DG admin could redefine an approved address object (`CORP-SIEM` or `TRUSTED-PARTNER`) locally, silently changing what a global Pre-Rule permits or blocks.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you resolve a Panorama `Commit and Push` conflict where 90% of a regional firewall fleet succeeds while three sites fail validation without leaving policy state permanently split?',
          a: 'First, check `show jobs id <JOB_ID>` on Panorama to isolate the exact schema/variable/content-version mismatch on the 3 failed firewalls (never blindly click `Force Template Values` across the fleet!). Second, verify Apps & Threats dynamic content parity on those 3 units (`Panorama > Device Deployment > Dynamic Updates`), populate any missing `$variables` or hardware-specific interface template mappings, and execute a targeted `Push Scope` push ONLY to those 3 devices (`Edit Selections -> Devices`) until `Panorama > Managed Devices` confirms 100% `In Sync` across the fleet.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Panorama Template Stack Priority & Merged Rule Order',
        objectives: [
          'Verify top-template scalar precedence inside a 3-layer Template Stack and observe `show config merged` ordering across `Pre-Rules`, `Local`, and `Post-Rules`.',
          'Practice targeted single-device push scoping without `Force Template Values`.'
        ],
        steps: [
          'Inspect an offline/lab Panorama Template Stack (`View Effective Configuration` or XML structure) placing `TPL-MODEL` above `TPL-REGION` above `TPL-BASE` with overlapping NTP IPs.',
          'Define a `$wan_ip` variable per simulated device serial and verify validation succeeds.',
          'Run `show config pushed-shared-policy`, `show config pushed-template`, and `show config merged` on a lab NGFW to trace rule order.',
          'Document the exact rollback path via `Panorama > Config Audit` + targeted Device Group revert.'
        ]
      },
      references: [
        {
          label: 'Panorama Device Groups Administration Guide',
          url: 'https://docs.paloaltonetworks.com/panorama/getting-started/panorama-overview/centrally-manage-firewall-configuration-and-updates-with-panorama/device-groups'
        },
        {
          label: 'Panorama Templates and Template Stacks Guide',
          url: 'https://docs.paloaltonetworks.com/panorama/getting-started/panorama-overview/centrally-manage-firewall-configuration-and-updates-with-panorama/templates-and-template-stacks'
        },
        {
          label: 'Panorama Overview & Centralized Management Architecture',
          url: 'https://docs.paloaltonetworks.com/panorama/getting-started/panorama-overview'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 12. pan-config-mgmt-commits-rbac
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    SUB_HA_PANORAMA_OPS,
    {
      id: 'pan-config-mgmt-commits-rbac',
      title: 'Config Lifecycle & Governance: Candidate/Running XML, Named Snapshots, Partial Commits & RBAC Access Domains',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Control multi-admin firewall changes cleanly using Candidate/Running XML diffs, named snapshots, selective `commit-partial` ownership, Config/Commit Locks, and least-privilege RBAC Access Domains.',
      tags: ['Config Management', 'Partial Commit', 'Named Snapshot', 'RBAC', 'Access Domain', 'Dynamic Roles', 'Config Lock', 'PAN-OS 11.2'],
      overview: 'On enterprise firewalls touched by NetOps, SecOps, SOC, and automation pipelines simultaneously, a plain `commit` pushes ALL uncommitted edits in the Candidate Configuration—accidentally activating half-finished rules drafted by another engineer! Senior PAN-OS governance relies on **Candidate vs Running XML diffs**, **Named Snapshots**, **Partial Commits (`commit partial`)**, **Config/Commit Locks**, and **RBAC Admin Role Profiles + Access Domains + Dynamic Roles** mapped from RADIUS/TACACS+/SAML.',
      keyConcepts: [
        {
          term: 'Candidate vs Running XML, Named Snapshots & `load config partial`',
          detail: 'GUI/CLI changes edit the volatile `Candidate Config` in RAM until `commit` validates and writes `running-config.xml` to flash/dataplane. `save config to <file>.xml` creates persistent named snapshots without modifying active state; `load config partial` extracts/merges exact XML XPath subtrees (e.g., copying only `/config/devices/entry/vsys/entry/rulebase/nat`) rather than overwriting the entire firewall.'
        },
        {
          term: 'Partial Commits (`commit-all` / `commit partial`)',
          detail: 'When multiple engineers or CI/CD scripts stage changes concurrently, `commit` activates everyone’s edits! Running `commit partial admin <username>` (or excluding `device-and-network` / `shared-object`) commits ONLY your own or specific scope changes—preventing premature activation of a teammate’s unfinished candidate rule.'
        },
        {
          term: 'Config Locks vs Commit Locks',
          detail: 'Before a high-risk maintenance change, take a **Config Lock** (`request config-lock add`, blocks other admins from editing Candidate Config) and/or **Commit Lock** (`request commit-lock add`, allows teammates to draft changes while blocking any commit until your window closes).'
        },
        {
          term: 'RBAC: Admin Role Profiles + Access Domains + Dynamic Roles',
          detail: '**Admin Role Profiles** (`Device > Admin Roles`) grant granular read/write/read-only permissions across Web UI, XML/REST API, and CLI (`Operational` vs `Configure`). **Access Domains** (`Panorama > Access Domains`) constrain *which* Device Groups and Templates an admin can view/edit. **Dynamic Roles** map external RADIUS/TACACS+/SAML group VSAs (`PaloAlto-Admin-Role`, `PaloAlto-Admin-Access-Domain`) directly so zero local admin accounts are needed.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: An enterprise runs 30 NGFWs managed by Panorama where Tier-1 SOC analysts need read-only Traffic/Threat Log + `Dynamic User Group` quarantine API access (zero policy edit/commit rights), Network Engineers need read/write on `Network` / `VR` templates only, and Senior SecOps leads own Security Policy commits inside specific regional Access Domains.',
        'GUI Navigation Paths: Inspect uncommitted candidate changes and revert individual admins’ edits via `Commit > Preview Changes` or `Device > Setup > Operations > Revert / Load named configuration snapshot`. Configure RBAC roles under `Device > Admin Roles` (`Panorama > Admin Roles`) and scope multi-tenant boundaries under `Panorama > Access Domains`. Manage active locks via the padlock icon in the top-right Web UI header (`Locks`).',
        'Key Parameter Trap — `load config partial` XPath & `commit force`: Using `load config partial` with an imprecise `from-xpath` / `to-xpath` or `mode replace` can overwrite an entire `rulebase` instead of one rule—always test with `show config diff` before committing! Likewise, avoid `commit force` except under TAC direction, as it bypasses critical validation checks.',
        'Preconditions & Operational Risk Warning: (1) Always check `show admins` and `show config locks` + `show config diff` BEFORE executing any `commit` on a shared production firewall—never commit blind over another admin’s pending edits; (2) Never map external SAML/TACACS+ groups to `Superuser` across all Access Domains without MFA and dedicated local break-glass superuser accounts kept vaulted for IdP outages.',
        'Deterministic Rollback Procedure: (1) Before committing, if `show config diff` shows unexpected edits by another team or wrong XPath merge, run `revert config` (or revert only specific candidate paths) without touching Running Config; (2) Post-commit, execute `load config from <pre-change-snapshot>.xml` (or `Panorama > Config Audit` -> `Revert to Version`) -> `show config diff` -> `commit` to restore exact prior Running state within 60 seconds.'
      ],
      cliConfigs: [
        {
          title: 'Multi-Admin Locks, Named Snapshots, Partial Commit & XPath Diff Workflow',
          platform: 'PAN-OS 11.1 / 11.2 (Operational & Configure CLI)',
          code: `# 1. Pre-change audit: verify logged-in admins, locks & uncommitted candidate diffs
show admins
show config locks
show config diff

# 2. Save persistent golden snapshot before staging changes
save config to pre-chg8821-baseline.xml

# 3. Acquire Config Lock & Commit Lock during maintenance window
request config-lock add comment "CHG-8821 NAT policy update"
request commit-lock add comment "CHG-8821 freeze other commits"

# 4. Stage edit in configure mode & commit ONLY this admin's changes (Partial Commit)
configure
set rulebase security rules ALLOW-AUDIT-TOOL from TRUST to DMZ source 10.10.99.10 destination 172.16.20.99 application ssl service application-default action allow log-end yes
commit validate
commit partial admin netops-lead description "CHG-8821 scoped partial commit"
exit

# 5. Release locks cleanly after verification
request commit-lock remove
request config-lock remove`
        },
        {
          title: 'Least-Privilege RBAC Role Profile (Tier-1 SOC / NetOps) & Rollback Verification',
          platform: 'PAN-OS / Panorama Configure & Operational CLI',
          code: `configure
# 1. Create granular Admin Role Profile (SOC Analyst: Logs + User-ID API only, no Policy commit)
set mgt-config admin-role ROLE-SOC-L1 role device webui logs-and-reports threat enable
set mgt-config admin-role ROLE-SOC-L1 role device webui logs-and-reports traffic enable
set mgt-config admin-role ROLE-SOC-L1 role device webui policies disable
set mgt-config admin-role ROLE-SOC-L1 role device webui network disable
set mgt-config admin-role ROLE-SOC-L1 role device rest-api user-id enable
commit validate
commit
exit

# 2. Audit configuration commit history & verify rollback diff
show config audit
show jobs type Commit`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show config locks` lists active `Config Lock` and `Commit Lock` owned by `netops-lead`. `commit partial admin netops-lead` completes cleanly while leaving another admin’s uncommitted draft edits unactivated in Candidate Config (`show config diff` shows only the remaining un-committed draft). `ROLE-SOC-L1` grants `Monitor > Logs` and REST User-ID tagging while disabling `Policies` and `Network` writes.',
      comparisonTable: {
        title: 'PAN-OS Configuration & Commit Governance Tools',
        headers: ['Tool / Command', 'Scope Affected', 'Impact on Other Admins', 'Best Operational Use'],
        rows: [
          ['`save config to <name>.xml`', 'Writes Running/Candidate to local XML file', 'Zero impact', 'Mandatory pre-change rollback snapshot before every edit'],
          ['`commit validate`', 'Schema & policy check only (does not activate)', 'Zero impact', 'Pre-flight syntax, App-ID dependency & object integrity verification'],
          ['`commit partial admin <user>`', 'Commits ONLY specified admin’s candidate edits', 'Preserves teammates’ unfinished candidate edits safely', 'Busy shared Panorama / NGFW with parallel change windows'],
          ['`Config Lock` / `Commit Lock`', 'Blocks candidate edits or commits by others', 'Prevents race conditions until released', 'High-risk maintenance windows (NAT/routing/HA edits)'],
          ['`Admin Role` + `Access Domain`', 'Feature tabs + specific DG/Template scope', 'Enforces least-privilege separation of duties', 'Separating NetOps, SecOps, SOC, and Automation API identities']
        ]
      },
      troubleshooting: [
        {
          symptom: 'An engineer attempts to commit a minor description edit and receives `Commit failed: another admin has a pending invalid rule` (or accidentally pushes half-written rules from an automation test).',
          causes: [
            'A standard `commit` attempted to validate and commit the ENTIRE shared Candidate Configuration instead of only the current administrator’s changes.',
            'No Config Lock was taken and a colleague left incomplete objects staged in Candidate Config.'
          ],
          resolution: [
            'Run `show config diff` and `show admins` to identify which administrator staged the conflicting changes.',
            'Use `commit partial admin <your-username>` (`Commit > Commit Type > Partial Commit` -> `Changes Made By: <admin>`) so only your validated edits commit while leaving the colleague’s draft untouched.'
          ]
        },
        {
          symptom: 'External SAML/TACACS+ administrators authenticate cleanly to Panorama, yet gain zero visible Device Groups or get downgraded to read-only access.',
          causes: [
            'IdP/TACACS+ returned a role/VSA attribute string (`PaloAlto-Admin-Role`) that does not match the exact case-sensitive `Admin Role Profile` or `Access Domain` name configured on Panorama.',
            'Administrator profile lacks `Dynamic Roles` fallback or `Authentication Sequence` misordered.'
          ],
          resolution: [
            'Inspect `less mp-log authd.log` during login to see the exact VSA/SAML role and Access Domain strings parsed by Panorama.',
            'Align the exact `Admin Role Profile` and `Access Domain` names across IdP/TACACS+ and Panorama (`Panorama > Access Domains` / `Admin Roles`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain the exact differences between Candidate Config, Running Config, Named Snapshots (`save config to`), `show config diff`, and `load config partial` XPath merges.',
          a: 'Candidate Config holds uncommitted RAM edits; Running Config (`running-config.xml`) is the active validated policy/network state compiled into the dataplane. Named Snapshots (`save config to <file>.xml`) export immutable XML checkpoints on local flash for instant rollback (`load config from`), whereas `show config diff` compares Candidate vs Running XML line-by-line before commit. `load config partial` injects or replaces a specific XML XPath subtree (such as one Device Group or NAT rulebase) from a saved snapshot without overwriting unrelated interface or HA configs—requiring exact XPath validation via `show config diff` afterward.',
          difficulty: 'Senior'
        },
        {
          q: 'How do Partial Commits (`commit partial admin <user>` / `device-and-network-excluded`) and Config/Commit Locks prevent multi-admin race conditions on busy shared firewalls?',
          a: 'By default, `commit` merges ALL administrators’ pending edits in Candidate Config. Taking a **Config Lock** stops others from modifying Candidate Config during your change, while a **Commit Lock** lets teammates stage drafts safely without committing prematurely. When parallel edits already exist in Candidate Config, **Partial Commit** (`commit partial admin <user>` or excluding `shared-object` / `device-and-network`) compiles and pushes ONLY your scoped changes—eliminating accidental activation of half-baked rules staged by another operator or script.',
          difficulty: 'Principal'
        },
        {
          q: 'Architect least-privilege RBAC on Panorama using Admin Role Profiles, Access Domains, and Dynamic Roles for Tier-1 SOC analysts vs Network vs Firewall Engineering teams.',
          a: 'Define three distinct **Admin Role Profiles**: `ROLE-SOC-L1` (Monitor/Logs read + XML/REST User-ID tagging only; Policy/Network disabled), `ROLE-NETOPS` (Network/VR/Interface/Ha tabs read-write; Security Policies read-only), and `ROLE-SECOPS-REGION` (Policies/Objects/Commit within scope). Pair them with **Access Domains** (`DOMAIN-EMEA`, `DOMAIN-AMER`) restricting each team strictly to its regional Device Groups and Template Stacks. Map external SAML/TACACS+ group attributes via **Dynamic Roles** (`PaloAlto-Admin-Role` + `PaloAlto-Admin-Access-Domain` VSAs) for central onboarding/offboarding while keeping a vaulted break-glass local Superuser account for IdP outages.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Multi-Admin Partial Commit, Locks & Snapshot Rollback',
        objectives: [
          'Demonstrate Candidate vs Running XML diff inspection, `Config Lock` / `Commit Lock`, and `commit partial admin`.',
          'Build a scoped RBAC `Admin Role Profile` and verify deterministic snapshot rollback.'
        ],
        steps: [
          'Save `pre-rbac-lab.xml` and verify `show config diff` is empty.',
          'Acquire `request config-lock add` and `request commit-lock add`, stage `ROLE-SOC-L1` and a test rule, and run `commit validate`.',
          'Inspect `show config locks` and `show config audit`, release locks cleanly, then execute `load config from pre-rbac-lab.xml` + `show config diff` + `commit` to prove zero residual drift.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Save and Export Firewall Configurations Guide',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/firewall-administration/manage-configuration-backups/save-and-export-firewall-configurations'
        },
        {
          label: 'PAN-OS Revert Firewall Configuration Changes & Snapshots',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/firewall-administration/manage-configuration-backups/revert-firewall-configuration-changes'
        },
        {
          label: 'Panorama Configure an Admin Role Profile & Access Domains',
          url: 'https://docs.paloaltonetworks.com/panorama/administration/configure-administrative-access-to-panorama/configure-an-admin-role-profile'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 13. pan-logging-dataplane-cpu
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-troubleshooting-interview',
    SUB_OPS_RUNBOOKS,
    {
      id: 'pan-logging-dataplane-cpu',
      title: 'Telemetry Pipeline: DP Log Ring Buffer -> `logd`/`logrcvr` -> Panorama/Syslog, DP CPU & Buffer Triage',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Diagnose logging drops across the Dataplane-to-Management bus (`logd`/`logrcvr` queues), eliminate `Log at Session Start` storms, and correlate per-core DP CPU vs Packet Buffer saturation.',
      tags: ['Logging Pipeline', 'logrcvr', 'logd', 'Ring Buffer', 'DP CPU', 'Packet Buffers', 'Syslog', 'Panorama', 'PAN-OS 11.2'],
      overview: 'During high-rate DDoS events or noisy audit sweeps, engineers frequently see missing Traffic/Threat logs even though packets are passing—or conversely, watch Management Plane `logrcvr` CPU hit 100% and delay commits while Dataplane utilization looks moderate. Understanding how PAN-OS streams logs from the **Dataplane Log Ring Buffer** across the internal DP-to-MP bus into Management Plane **`logrcvr` / `logd`**, and onward to local disk, **Panorama Log Collectors**, and external **Syslog**, lets principal engineers pinpoint drops without disabling telemetry or destabilizing production.',
      keyConcepts: [
        {
          term: 'Dataplane Log Ring Buffer -> DP-to-MP Bus -> `logrcvr` -> `logd`',
          detail: 'Dataplane processors generate compact binary log records into fixed-size **DP Log Ring Buffers** and stream them over the internal PCIe/bus to the Management Plane **`logrcvr`** daemon (which enriches/forwards to Panorama/Syslog and writes via **`logd`** to local SSD/RAID log partitions).'
        },
        {
          term: 'Backpressure & Queue Drop Order Under Saturation',
          detail: 'If Panorama Log Collectors or SIEM Syslog receivers stall (`TCP Syslog backpressure` or `Panorama log queue full`), `logrcvr` memory queues fill up, forcing the DP Log Ring Buffer to wrap/overwrite oldest entries (`dp_log_ring_full` / `logrcvr` drop counters)—dropping telemetry rather than halting dataplane packet forwarding!'
        },
        {
          term: '`Log at Session Start` vs `Log at Session End` Anti-Pattern',
          detail: 'Enabling `Log at Session Start` on high-CPS rules doubles log generation rate (emitting BOTH start and end records) and saturates DP-to-MP ring buffers during port scans/microbursts. Reserve `Log at Session Start` ONLY for long-lived tunnel/admin audit rules, and keep `Log at Session End` standard.'
        },
        {
          term: 'Dataplane CPU vs Packet Buffer vs Management Plane Triage',
          detail: 'Separate **DP CPU** (`flow_lookup`, `ctd`, `ssl-decrypt` per-core utilization), **DP Packet Buffers/Descriptors** (payload memory vs metadata pointers), and **MP CPU/Disk I/O** (`logrcvr`, `mgmtsrvr`, `show system resources`). `show running resource-monitor minute` smooths out 2-second microbursts—always inspect `second last 60`!'
        },
        {
          term: 'Log Forwarding Profiles & Dedicated Log Collector Resilience',
          detail: 'Attach standardized `Log Forwarding Profiles` (`Objects > Log Forwarding`) forwarding Traffic/Threat/URL/Decryption logs over encrypted TLS/TCP (`Panorama` + dual `Syslog` targets) with `Log Suppression` enabled on noisy Threat/DoS floods so repeated hits consolidate without drowning SIEM ingestion.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: A perimeter PA-5420 HA pair sustains 25,000 CPS during morning authentication surges, streaming Traffic/Threat/URL/Decryption logs to a two-node Panorama M-600 Log Collector group (`10.250.10.20–21`) over `MGT` (or dedicated `Log Collector` Service Route) plus a QRadar/Splunk SIEM via TLS Syslog (`TCP/6514`).',
        'GUI Navigation Paths: Configure Log Forwarding Profiles under `Objects > Log Forwarding`, Syslog Server Profiles under `Device > Server Profiles > Syslog`, and Log Storage Quotas / Panorama Log Collector settings under `Device > Setup > Management > Logging and Reporting Settings`. Inspect live DP/MP health under `Dashboard > System Resources` or via CLI.',
        'Key Parameter Trap — `TCP Syslog Blocking` & `Default Rule Logging`: (1) Legacy TCP Syslog without redundant targets or sufficient `logrcvr` queue sizing stalls external forwarding queues during SIEM maintenance windows (`show log-collector` / `debug log-receiver statistics` shows dropped external queue entries); (2) Checking `Log at Session Start` on `interzone-default` or a 50k CPS DNS rule immediately floods `logrcvr` during any external UDP/53 scan—always use `Log at Session End` ONLY on default deny rules!',
        'Preconditions & Operational Risk Warning: (1) Save `pre-log-tune.xml` before altering `Logging and Reporting Settings` quotas or disabling/modifying `Log Forwarding Profiles`; (2) Never run unfiltered `debug dataplane packet-diag` or enable `Packet Capture` (`single-packet` / `extended-capture`) across broad Threat/Security rules during an active DP CPU or `logrcvr` saturation event—writing PCAPs into DP-to-MP queues compounds ring-buffer exhaustion!',
        'Deterministic Rollback Procedure: (1) If enabling `Log at Session Start` or verbose `URL/DNS` logging spikes `logrcvr` MP CPU (`show system resources`) or triggers DP ring drops, immediately switch the modified rules back to `Log at Session End`, disable any active `packet-diag` capture (`debug dataplane packet-diag clear all`), and `commit`; (2) For external SIEM stalls impacting Panorama buffering, temporarily detach ONLY the stalled Syslog target from the Log Forwarding Profile (`load config from pre-log-tune.xml` + `commit`) while retaining Panorama logging.'
      ],
      cliConfigs: [
        {
          title: 'Standardized Log Forwarding Profile, Syslog TLS & Safe Rule Logging Hygiene',
          platform: 'PAN-OS 11.1 / 11.2 (GUI: Objects > Log Forwarding & Device > Server Profiles > Syslog)',
          code: `configure
# 1. Define redundant TLS Syslog Server Profile (prevent single SIEM receiver stall)
set shared log-settings syslog SYSLOG-SIEM-CORP server SIEM-01 transport TLS port 6514 format IETF server 10.250.20.50 facility LOG_USER
set shared log-settings syslog SYSLOG-SIEM-CORP server SIEM-02 transport TLS port 6514 format IETF server 10.250.20.51 facility LOG_USER

# 2. Standardized Log Forwarding Profile (Traffic End, Threat, Decryption, WildFire -> Panorama + SIEM)
set shared log-settings profiles LFP-CORP-STANDARD match-list FWD-TRAFFIC log-type traffic filter "All Logs" send-to-panorama yes send-syslog [ SYSLOG-SIEM-CORP ]
set shared log-settings profiles LFP-CORP-STANDARD match-list FWD-THREAT log-type threat filter "All Logs" send-to-panorama yes send-syslog [ SYSLOG-SIEM-CORP ]
set shared log-settings profiles LFP-CORP-STANDARD match-list FWD-DECRYPT log-type decryption filter "All Logs" send-to-panorama yes send-syslog [ SYSLOG-SIEM-CORP ]

# 3. Enforce Log at Session End ONLY on default deny & allow rules (never Log at Session Start on high-CPS rules!)
set rulebase default-security-rules rules interzone-default log-start no log-end yes log-setting LFP-CORP-STANDARD
set rulebase security rules ALLOW-CORP-OUTBOUND log-start no log-end yes log-setting LFP-CORP-STANDARD

commit validate
commit`
        },
        {
          title: 'Log Ring Buffer, `logrcvr` Queue, DP CPU & Packet Buffer Triage CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Check DP -> MP log receiver statistics, queue depths, and dropped log counters
debug log-receiver statistics
debug log-receiver queue-stats show
show logging-status

# 2. Check Management Plane CPU/memory (logrcvr, mgmtsrvr) & disk log partition space
show system resources follow
show system disk-space

# 3. Check 1-second Dataplane per-core CPU, Packet Buffers & Packet Descriptors
show running resource-monitor second last 60
show running packet-buffer-protection

# 4. Isolate active DP logging & drop counters (run twice for delta)
show counter global filter delta yes category log
show counter global filter delta yes severity drop`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `debug log-receiver statistics` shows steady `Log incoming rate` equal to `Log written rate` + `Panorama/Syslog forward rate` with `0` dropped logs across `Traffic`/`Threat` queues. `show logging-status` reports `Panorama Log Connection: Connected` with current timestamps. `show running resource-monitor second last 60` confirms balanced per-core DP CPU (`<45%`), `packet buffer <30%`, and `packet descriptor <25%`.',
      comparisonTable: {
        title: 'PAN-OS Telemetry & Dataplane Exhaustion Failure Signatures',
        headers: ['Exhausted Stage', 'Primary CLI Symptom', 'Traffic / Security Impact', 'Immediate Safe Remediation'],
        rows: [
          ['DP Log Ring / `logrcvr`', '`debug log-receiver statistics` drops; `log_*` delta drops', 'Traffic passes normally; Traffic/Threat logs missing', 'Remove `Log at Session Start`; disable debug pcaps; fix slow Syslog/Panorama target'],
          ['MP CPU (`logrcvr` / `mgmtsrvr`)', '`show system resources` MP >90%; slow UI/commits', 'Dataplane keeps forwarding; Panorama/UI/commits stall', 'Enable log suppression; pause bulky scheduled reports/API exports'],
          ['DP CPU (Single Core)', '`resource-monitor second` 1 core at 99%, others 20%', 'Micro-latency / drops on one elephant flow', 'Check `show session id` offload status; bypass redundant CTD/decrypt on bulk internal DB'],
          ['Packet Buffers / Descriptors', '`packet buffer` or `descriptor` >85%; `pkt_alloc_err`', 'Packet drops across congested egress or flood zone', 'Verify Packet Buffer Protection + Classified DoS / Zone Protection']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Panorama Traffic Logs show 10-minute telemetry gaps during peak hours, yet user sessions pass cleanly and `show system resources` shows DP CPU at 25%.',
          causes: [
            '`Log at Session Start` was accidentally enabled on high-volume DNS/Web rules or `interzone-default`, flooding the DP Log Ring Buffer and `logrcvr` internal queue.',
            'Panorama Log Collector connection (TCP/3978) or external Syslog server stalled, backing up `logrcvr` forwarding buffers.'
          ],
          resolution: [
            'Run `debug log-receiver statistics` and `show logging-status` to check `Discarded` / `Queue full` counters and verify Panorama connectivity.',
            'Disable `Log at Session Start` across high-CPS rules (keeping `Log at Session End` only) and verify dedicated `Log Collector` Service Route reachability.'
          ]
        },
        {
          symptom: 'Management Plane Web UI times out and commits queue behind `logrcvr` consuming 95% CPU on `show system resources`.',
          causes: [
            'Unfiltered threat `packet-capture` (`extended-capture` or `single-packet`) triggered continuously on a noisy IPS signature or port scan.',
            'Log partition (`show system disk-space`) hit 100% or high-rate non-suppressed logs flooded `logd`/`logrcvr`.'
          ],
          resolution: [
            'Inspect `show running resource-monitor`, `show system disk-space`, and `debug dataplane packet-diag show setting`.',
            'Disable any active `packet-diag` capture (`debug dataplane packet-diag clear all`), turn off continuous Threat PCAP capture, and confirm `logrcvr` CPU stabilizes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Trace a traffic or threat log record from the Dataplane Log Ring Buffer across the internal DP-to-MP bus to Management Plane `logrcvr`/`logd` and out to Panorama/Syslog—where are logs dropped first during a DDoS or Log Collector outage?',
          a: 'Dataplane cores write binary log messages into fixed-size DP Log Ring Buffers and transfer them across the internal bus to Management Plane `logrcvr`. `logrcvr` parses and distributes records simultaneously to local storage (`logd` -> SSD) and external forwarding queues (Panorama Log Collector TCP/3978 and Syslog). During a Log Collector outage, `logrcvr` buffers fill in RAM until external queue limits trip (`logrcvr` drop counters), preserving local logging up to local disk quota; during an extreme DDoS log flood, the DP Log Ring Buffer wraps first—intentionally dropping excess log telemetry so packet forwarding never halts.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does enabling `Log at Session Start` on high-CPS rules or `All-Sessions` packet captures saturate the DP-to-MP logging queue and spike Management Plane `logrcvr` CPU even when dataplane forwarding is healthy?',
          a: '`Log at Session Start` forces the dataplane to generate TWO log messages for every single flow (start + end) instead of one—doubling bus transfers, `logrcvr` parsing, disk IOPS, and Panorama/Syslog writes during 20k+ CPS bursts (while capturing incomplete `undecided` App-IDs on packet 1!). Attaching Threat/Data `packet-capture` to noisy rules adds raw frame copies across the DP-to-MP bus, choking `logrcvr` and delaying Management Plane commits while DP forwarding keeps running.',
          difficulty: 'Senior'
        },
        {
          q: 'Walk through a non-disruptive triage workflow correlating `show running resource-monitor second last 60`, `debug log-receiver statistics`, and `show counter global filter delta yes` when Packet Buffers exceed 85% while `logrcvr` falls behind.',
          a: 'Execute purely read-only telemetry without turning on unfiltered `packet-diag`: (1) `show running resource-monitor second last 60` separates per-core DP CPU vs `packet buffer` / `packet descriptor` peaks; (2) `show running packet-buffer-protection` exposes the exact ingress zone/source IP triggering buffer saturation; (3) `show counter global filter delta yes severity drop` + `category log` separates active packet drops (`pkt_alloc_err`, `flow_dos_*`) from DP log ring overflows; and (4) `debug log-receiver statistics` + `show system resources` proves whether `logrcvr` is backing up on Panorama/Syslog forwarding or noisy `Log at Session Start` rules.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Telemetry Bus Audit (`logrcvr`), Log Suppression & 1-Second Resource Triage',
        objectives: [
          'Inspect `debug log-receiver statistics`, `show logging-status`, and `show system disk-space` cleanly.',
          'Enforce `Log at Session End` hygiene and redundant TLS Syslog targets in a `Log Forwarding Profile`.'
        ],
        steps: [
          'Save `baseline-log.xml` in a lab PAN-OS firewall.',
          'Inspect baseline `debug log-receiver statistics`, `show running resource-monitor second last 30`, and `show counter global filter delta yes category log`.',
          'Configure `LFP-CORP-STANDARD` with redundant Syslog servers and enforce `log-start no log-end yes` across `interzone-default` and test rules.',
          'Verify `commit validate`, check `show logging-status`, and roll back cleanly to `baseline-log.xml`.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Configure Log Forwarding Guide',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/monitoring/configure-log-forwarding'
        },
        {
          label: 'PAN-OS Monitoring & Logging Administration Overview',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/monitoring'
        },
        {
          label: 'PAN-OS Packet Buffer Protection Reference',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/zone-protection-and-dos-protection/zone-defense/packet-buffer-protection'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 14. pan-operational-recovery-rma
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-troubleshooting-interview',
    SUB_OPS_RUNBOOKS,
    {
      id: 'pan-operational-recovery-rma',
      title: 'Operational Recovery Runbook: RMA Replacement, Auto-Commit Failures, Maintenance Mode (MRT) & HA Upgrades',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Execute zero-panic PAN-OS recovery workflows: RMA serial/license/Master-Key parity, Auto-Commit failure recovery via Maintenance Recovery Mode (MRT), and Passive-first HA software upgrades.',
      tags: ['RMA', 'Maintenance Mode', 'MRT', 'Auto-Commit Failure', 'HA Upgrade', 'Master Key', 'Rollback', 'PAN-OS 11.2'],
      overview: 'When a physical firewall suffers a dead SSD/flash, fails `autocommit` mid-boot after a corrupted upgrade, or requires a live PAN-OS 11.1 -> 11.2 HA pair upgrade under a strict change window, calm execution separates 10-minute recoveries from multi-hour Sev-1 outages. Senior PAN-OS engineers must master the exact **RMA replacement sequence** (CSP registration, `request license fetch`, Master Key parity, software/dynamic content parity, `Device State` vs Panorama re-association), **Maintenance Recovery Tool (MRT)** console rescue, and **Passive-first HA upgrade sequencing**.',
      keyConcepts: [
        {
          term: 'RMA Hardware Replacement Parity Checklist',
          detail: 'Before cabling an RMA unit into a live HA pair or Panorama estate: (1) Register RMA serial & transfer licenses in Palo Alto Customer Support Portal (CSP); (2) Connect temporary MGT IP -> run `request license fetch`; (3) Upgrade/downgrade PAN-OS base/patch image AND Apps & Threats / Antivirus / WildFire content to **match the surviving peer exactly**; (4) Align Master Key (`request system master-key-set`) BEFORE importing `Device State` or Panorama Template/DG.'
        },
        {
          term: 'Auto-Commit Failures (`autocommit failed`)',
          detail: 'Every PAN-OS reboot runs an automatic boot commit (`autocommit`) loading `running-config.xml` into the management/dataplane daemons. Corrupted XML, missing dynamic content references after a downgraded PAN-OS image, or failed flash storage causes `autocommit` failure—leaving the unit unreachable via dataplane and locking out normal policy pushes until repaired.'
        },
        {
          term: 'Boot-Into-Maintenance Mode (`MRT` — Maintenance Recovery Tool)',
          detail: 'Interrupting boot via serial console (`9600 8N1` — type `maint` at the boot prompt) or issuing `debug system maintenance-mode` boots the firewall into the **Maintenance Recovery Tool (MRT)**. From MRT you can mount disk partitions, export `running-config.xml` / tech-support files via SCP/TFTP, roll back to a clean PAN-OS image partition (`Sysroot0`/`Sysroot1`), or execute `Factory Reset` before re-importing clean config.'
        },
        {
          term: 'Zero-Downtime HA Pair Upgrade Sequencing (11.1 -> 11.2)',
          detail: 'Strict order: (1) Upgrade **Panorama** FIRST (`Panorama >= Firewall PAN-OS`); (2) Verify HA healthy + export `Device State` & `running-config.xml` from Active; (3) Update Apps & Threats + Antivirus dynamic content on BOTH units (check Release Notes minimum content version!); (4) Suspend or upgrade **Passive** unit FIRST -> download & install base image (`11.2.0`) + target maintenance release (`11.2.x`) -> reboot Passive -> wait for `HA State: passive` + `Config Sync: synchronized`; (5) Manually failover (`request high-availability state suspend` on Active); (6) Validate traffic on new Active -> upgrade former Active unit.'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: An active/passive PA-3420 HA pair (`FW-01` Active, `FW-02` Passive) managed by Panorama requires two critical procedures: (A) emergency RMA replacement of a failed `FW-02` chassis without disrupting `FW-01` production traffic, and (B) a scheduled PAN-OS 11.1 -> 11.2 upgrade with an explicit abort gate.',
        'GUI Navigation Paths: Manage dynamic updates and software downloads under `Device > Dynamic Updates` and `Device > Software` (or `Panorama > Device Deployment > Software / Dynamic Updates`). Export `Device State` under `Device > Setup > Operations > Export device state`. Trigger HA failovers under `Device > High Availability > Operational Commands > Suspend local device`.',
        'Key Parameter Trap — Base Image Requirement & HA Content Mismatch: (1) Upgrading from `11.1.4` to `11.2.4` requires downloading BOTH the `11.2.0` **base image** AND `11.2.4` **maintenance image** (only `11.2.4` needs to be installed/rebooted once `11.2.0` is downloaded!); (2) During an HA upgrade across minor/major versions, session sync (`HA2`) temporarily pauses or stays incompatible while peers run mismatched PAN-OS versions—which is why verifying clean Passive boot AND validating application probes immediately upon suspending Active is mandatory.',
        'Preconditions & Operational Risk Warning: (1) Never connect an RMA unit’s HA1/HA2/Dataplane ports directly into a live HA pair before verifying PAN-OS version, dynamic content version, and `Passive` / `group-id` config—plugging a factory-default or wrong-version RMA unit into live HA ports causes immediate `Non-functional` HA errors or config overwrite if device priority is accidentally lower! (2) Always verify serial console access (`9600 8N1`) before initiating a PAN-OS reboot or entering MRT.',
        'Deterministic Rollback Procedure: (1) If the newly upgraded Passive peer fails `autocommit` or health checks during Step 4, keep Active untouched (100% traffic remains healthy!), reboot Passive into **MRT (`maint`)** via console, select the previous `Sysroot` PAN-OS partition (`11.1.x`) or restore `Device State` snapshot, and re-sync; (2) If failover onto the newly upgraded `FW-02` reveals post-upgrade App-ID/TLS/BGP regressions during Step 5, IMMEDIATELY run `request high-availability state suspend` on `FW-02` to fail back to untouched `FW-01` (`11.1.x`) within seconds, then downgrade `FW-02` cleanly offline.'
      ],
      cliConfigs: [
        {
          title: 'RMA Pre-Staging: License Fetch, Master Key Parity & Software/Content Staging',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2 RMA Bench Unit)',
          code: `# 1. Configure temporary MGT network on replacement RMA unit & fetch CSP licenses
configure
set deviceconfig system ip-address 10.250.1.99 netmask 255.255.255.0 default-gateway 10.250.1.1
set deviceconfig system dns-setting servers primary 10.250.1.53
commit
exit
request license fetch

# 2. Align dynamic Apps & Threats content and target PAN-OS software to match surviving peer
request content upgrade check
request content upgrade download latest
request content upgrade install version latest

request system software check
request system software download version 11.2.0
request system software download version 11.2.4
request system software install version 11.2.4

# 3. Align Master Key BEFORE importing Device State / Panorama encrypted secrets
request system master-key-set new-master-key <PEER-MATCHING-KEY>
show system info`
        },
        {
          title: 'HA Upgrade Verification, Auto-Commit Audit & Controlled Failover / Rollback',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. Pre-upgrade backup & health baseline on Active unit
save config to pre-upgrade-11-2.xml
show high-availability all
show jobs all

# 2. Monitor boot / autocommit status after reboot (check for autocommit failure)
show system state filter sys.s1.*
show jobs type AutoCom
less mp-log mgmtsrvr.log

# 3. Once Passive upgrades cleanly and syncs, suspend Active for deterministic failover
# (Run on current Active FW-01 after Passive FW-02 confirms 'passive' + 'synchronized'):
request high-availability state suspend

# 4. If upgraded FW-02 exhibits regression, immediately suspend FW-02 to revert to FW-01:
# request high-availability state suspend`
        }
      ],
      expected: 'Simulated evidence (offline lab model): On the RMA unit, `request license fetch` activates identical Threat/GP/Support entitlements, `show system info` confirms matching `sw-version: 11.2.4` and `app-version`, and `show jobs type AutoCom` returns `FIN / OK`. During the HA upgrade, `FW-02` transitions `initializing -> passive` with `HA1/HA2 Up`, and suspending `FW-01` transfers Active forwarding cleanly to `FW-02` within sub-second GARP convergence.',
      comparisonTable: {
        title: 'PAN-OS Recovery & Lifecycle Intervention Matrix',
        headers: ['Scenario', 'Primary Tool / Mode', 'Data Preserved', 'Critical Gotcha'],
        rows: [
          ['RMA HA Peer Replacement', 'CSP License Fetch + `Device State` / Panorama', 'Local certs, keys, Panorama binding (via Device State)', 'Never plug HA/dataplane cables before OS, content & Master Key match peer'],
          ['`autocommit` Boot Failure', 'Serial Console + `MRT` (`maint`) or `load config from`', 'Saved snapshots & exported XML on flash', 'Downgrading PAN-OS without reverting incompatible newer schema fails autocommit'],
          ['Locked Out / Corrupted Flash', 'Maintenance Recovery Tool (`MRT`)', 'Exportable via SCP/TFTP before factory reset', 'Requires physical/OOB serial console (`9600 8N1`) to enter `maint` at boot'],
          ['HA Pair OS Upgrade', 'Panorama First -> Passive -> Verify -> Failover -> Active', 'All configs & active sessions (except brief version-skew pause)', 'Must download `x.y.0` base image before installing `x.y.z` maintenance release']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Replacement RMA firewall joins Panorama/HA, commits succeed, yet every IPsec VPN tunnel and RADIUS server fails authentication.',
          causes: [
            'Replacement RMA unit booted with a factory-default **Master Key** different from the original unit or Panorama, corrupting imported encrypted secrets (`PSK`, `RADIUS secret`, `SAML private key`).',
            'RMA licenses were not fetched from CSP (`request license fetch`), disabling IPsec/GP or Threat features.'
          ],
          resolution: [
            'Verify `request license info` confirms all matching subscriptions.',
            'Align the Master Key (`request system master-key-set`) matching the surviving peer/Panorama (or re-import `Device State` exported with matching Master Key / re-push secrets from Panorama).'
          ]
        },
        {
          symptom: 'After rebooting from an attempted downgrade or interrupted upgrade, the firewall console prints `Auto-commit failed` and dataplane ports remain down.',
          causes: [
            'The active `running-config.xml` uses newer PAN-OS XML schema/App-ID attributes rejected by the older booted PAN-OS version.',
            'Corrupted filesystem or aborted image installation.'
          ],
          resolution: [
            'Log in via MGT/Console and inspect `show jobs type AutoCom` and `less mp-log mgmtsrvr.log` to find the exact failing XML line.',
            'Either boot into **MRT (`maint`)** to switch back to the matching `Sysroot` partition (`PANOS`), or load the pre-upgrade snapshot saved for that exact OS version (`load config from pre-upgrade.xml` + `commit`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through an RMA Hardware Replacement for a failed HA peer from CSP license transfer and Master Key alignment through `Device State` / Panorama template import and HA synchronization verification.',
          a: 'Keep the failed unit isolated; never connect HA/dataplane cables first. (1) Register the replacement serial and transfer licenses in Palo Alto CSP; (2) Boot the RMA unit on a bench MGT port and run `request license fetch`; (3) Install matching dynamic updates (Apps & Threats/AV) and the exact same PAN-OS version as the surviving peer; (4) Set the identical **Master Key** (`request system master-key-set`) so encrypted keys/PSKs survive import; (5) Import `Device State` (or bind to Panorama Template Stack/DG with matching local HA/MGT IP and lower/higher priority); (6) Verify `autocommit` clean and local HA config valid BEFORE cabling HA1/HA1-Backup/HA2/dataplane ports and running `show high-availability state-synchronization`.',
          difficulty: 'Principal'
        },
        {
          q: 'What causes an Auto-Commit Failure during PAN-OS boot, and how do you use Maintenance Recovery Mode (MRT) via serial console to recover without losing configuration?',
          a: 'An Auto-Commit failure occurs when `running-config.xml` fails schema validation at boot—commonly caused by downgrading PAN-OS without rolling back newer schema features, missing App-ID definitions from an older dynamic content package, or corrupted flash storage. Using serial console (`9600 8N1`), interrupt boot by typing `maint` (or `debug system maintenance-mode` if CLI still responds) to enter **MRT**. Inside MRT, mount the config/log partition to export `running-config.xml` and tech-support bundles off-box via SCP/TFTP, switch the boot partition back to the known-good `Sysroot` image (`Set Operational Mode` / `Boot image`), or factory-reset and immediately re-import the salvaged pre-change XML snapshot.',
          difficulty: 'Principal'
        },
        {
          q: 'Sequence a zero-outage PAN-OS 11.1 -> 11.2 HA Pair Upgrade including content-pack prerequisites, Passive-first suspend/upgrade/verify checkpoints, and exact abort criteria for failback.',
          a: 'First, upgrade **Panorama** so Panorama >= firewall version. Second, export `Device State` + `running-config.xml` from Active, install the required minimum Apps & Threats content version on BOTH units, and download the `11.2.0` base image plus target `11.2.x` maintenance release. Third, upgrade **Passive (`FW-02`) FIRST**, wait for full reboot, `AutoCom` `FIN/OK`, and `HA State: passive` + `HA1/HA2 Up`. Fourth, suspend Active (`FW-01`) to test live production traffic on `FW-02` (`11.2.x`). Abort gate: if BGP peers, IPsec SAs, SSL decryption, or critical ERP probes fail within T+10 minutes, immediately run `request high-availability state suspend` on `FW-02` to snap back to untouched `FW-01` (`11.1.x`) before upgrading `FW-01`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: RMA Pre-Flight, Auto-Commit Check & Passive-First Upgrade Timeline',
        objectives: [
          'Verify `Device State` export, Master Key parity steps, and `x.y.0` base-image staging commands.',
          'Rehearse `show jobs type AutoCom` and Passive-first HA abort/suspend rollback gates.'
        ],
        steps: [
          'On a lab firewall/HA pair, export `Device State` and save `pre-upgrade-baseline.xml`.',
          'Run `show system info`, `request license info`, `request content upgrade check`, and `show jobs type AutoCom` to verify upgrade readiness.',
          'Document the exact step-by-step console recovery sequence for entering `MRT` (`maint`) and recovering a clean snapshot.',
          'Rehearse controlled failover (`request high-availability state suspend`) and immediate failback validation.'
        ]
      },
      references: [
        {
          label: 'Panorama RMA Replacement: Restore Firewall Configuration After Replacement',
          url: 'https://docs.paloaltonetworks.com/panorama/administration/troubleshooting/replace-an-rma-firewall/restore-the-firewall-configuration-after-replacement'
        },
        {
          label: 'PAN-OS Access the Maintenance Recovery Tool (MRT)',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/certifications/access-the-maintenance-recovery-tool-mrt'
        },
        {
          label: 'PAN-OS 11.1 Upgrade & HA Sequencing Guide',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-upgrade'
        },
        {
          label: 'Palo Alto KB: Retrieve Firewall Configuration in Maintenance Mode',
          url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000CluPCAS'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 15. pan-branch-ngfw-lifecycle-project
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-troubleshooting-interview',
    SUB_OPS_RUNBOOKS,
    {
      id: 'pan-branch-ngfw-lifecycle-project',
      title: 'End-to-End Branch/Plant NGFW Lifecycle Capstone: Green-Field Provisioning, Cutover & App-ID Hardening',
      level: 'Principal',
      studyTime: '4h',
      reviewDate: '2026-12-17',
      designBrief: 'Deliver a complete green-field or legacy-conversion branch/plant PA-1410/PA-440 HA deployment from ZTP/Panorama Template Variables and dual-ISP BGP+BFD cutover to Policy Optimizer App-ID hardening and 15-minute rollback gates.',
      tags: ['Capstone', 'Branch NGFW', 'Plant OT', 'ZTP', 'Panorama', 'Policy Optimizer', 'Expedition EOL', 'Cutover Runbook', 'PAN-OS 11.2'],
      overview: 'This capstone integrates all 14 preceding modules into a repeatable **Branch & Manufacturing Plant NGFW Lifecycle Runbook**—taking a real-world enterprise site from green-field staging (or post-Expedition EOL migration off legacy FortiGate/Cisco ASA, noting Palo Alto Expedition reached End of Life in January 2025) through Panorama Template Stack variables, dual-ISP eBGP/IPsec + Zone Protection, User-ID/TLS Decryption rollout, staged L2/L3 cutover with a **15-minute deterministic rollback gate**, and 30-day Policy Optimizer App-ID hardening.',
      keyConcepts: [
        {
          term: 'Phase 1 — Green-Field Staging & ZTP / Panorama Template Variables',
          detail: 'Assign site hardware (`PA-1410` A/P HA pair) to a regional Panorama Template Stack (`TPL-MODEL-PA1410` -> `TPL-PLANT-OT` -> `TPL-CORP-BASE`) parameterized with `$mgt_ip`, `$wan_isp1_ip`, `$wan_isp2_ip`, `$lan_gw`, and `$bgp_asn`. Validate CSP licensing, Master Key, Apps & Threats parity, and OOB Service Routes BEFORE shipping or cabling.'
        },
        {
          term: 'Phase 2 — Zone Segmentation (Corp + Guest + OT/SCADA Purdue Conduits)',
          detail: 'Isolate `CORP-LAN`, `GUEST-WIFI`, `OT-PLC` (Industrial Level 1–2), `SCADA-DMZ` (Level 3), `VPN-S2S`, and `UNTRUST` into distinct Security Zones bound to calibrated Zone Protection Profiles (`ZPP-UNTRUST`, `ZPP-OT-STRICT` preventing broadcast/scan storms toward sensitive PLCs) and explicit `interzone-default` deny + log.'
        },
        {
          term: 'Phase 3 — Post-Expedition EOL Legacy Conversion & Phased Cutover',
          detail: 'Because Palo Alto Expedition reached EOL in January 2025, legacy branch ASA/FortiGate rules are normalized via Python/REST XML pipelines (pruning zero-hit rules and ordering `No-NAT` -> `DNAT` -> `DIPP`), cut over initially as clean port-based rules with attached Security Profile Groups, and never converted to strict App-ID on cutover night.'
        },
        {
          term: 'Phase 4 — T+15 Minute Acceptance & Deterministic Cutover Rollback',
          detail: 'Stage the new PAN-OS HA pair alongside the legacy branch router/firewall with switch-side port-channels shut down. Cutover enables PAN-OS switch ports and flushes core ARP/MAC tables. If P1 acceptance probes (HA sync, dual-ISP BGP/BFD, IPsec tunnels to HQ, DNS/User-ID, ERP/SCADA PLC heartbeats) fail by T+15 min, execute instant switch-port flip back to legacy.'
        },
        {
          term: 'Phase 5 — Days 1–30 Post-Cutover App-ID & Decryption Hardening',
          detail: 'Week 1–2: Observe `Monitor > Logs > Traffic` and Policy Optimizer `Apps Seen` (capturing monthly/batch OT & ERP sub-apps). Week 3: Convert verified rules to App-ID + `application-default` (resolving explicit `ssl`/`web-browsing` dependencies) and roll out SSL Forward Proxy (`CORP-LAN` only—keep `OT-PLC` un-decrypted unless vendor-certified!).'
        }
      ],
      architectureDetails: [
        'Business Requirement & Logical Topology: A 400-user manufacturing plant runs corporate ERP laptops (`CORP-LAN 10.40.10.0/24`), contractor/guest Wi-Fi (`GUEST 10.40.99.0/24` steered to ISP-B via PBF with RFC 1918 `No-PBF`), and an isolated industrial cell (`OT-PLC 10.40.200.0/24` talking OPC-UA/Modbus exclusively to `SCADA-DMZ 172.20.40.0/24`). Dual ISPs (`ISP-A` fiber + `ISP-B` LTE/broadband) terminate Route-Based IKEv2 IPsec (`tunnel.11`, `tunnel.12`) to HQ Data Center with eBGP + BFD and ECMP Symmetric Return.',
        'GUI Navigation Summary Across Lifecycle: `Panorama > Templates` (Stack Variables & Zones/VRs/HA/Service Routes) -> `Panorama > Device Groups` (Pre-Rules for Global EDL Block + Child DG Plant OT/Corp Rules + Post-Rules fallback) -> `Policies > Policy Based Forwarding` (Guest ISP-B steering) -> `Policies > NAT` (No-NAT VPN -> Scoped DIPP) -> `Policies > Security` (`Apps Seen` Policy Optimizer App-ID conversion).',
        'Key Parameter Trap — OT/ICS Decryption & Aggressive Zone Protection: NEVER apply SSL Forward Proxy decryption, heavy TCP Proxy/Reassembly, or `SYN Cookies` aggressively onto `OT-PLC` industrial zones without explicit PLC/SCADA vendor validation—PLCs with tight millisecond watchdog timers (`PROFINET`/`EtherNet-IP`/`Modbus TCP`) can trip safety stoppages if buffered by TLS MitM or strict TCP option stripping.',
        'Preconditions & Operational Risk Warning: (1) Before T-0 cutover window, confirm: Panorama `Connected: yes`, `Config Sync: In Sync`, HA1/HA1-Backup/HA2 healthy (`show high-availability all`), identical Apps & Threats version, local `save config to pre-cutover-golden.xml` + `Device State` exported, and legacy switch port-channels labeled and administratively `shutdown` (NOT unplugged); (2) Never combine hardware cutover + App-ID port-to-L7 lockdown + SSL decryption activation inside the same 2-hour cutover window.',
        'Deterministic 15-Minute Rollback Runbook: At T+15 min if ANY Go/No-Go gate fails (`HA sync broken`, `BGP/IPsec to HQ down`, `PLC-to-SCADA heartbeat lost`, or `ERP/User-ID failure` unresolved): (1) Freeze all firewall config edits; (2) On plant core switches `SW-CORE-01/02`, run `shutdown` on the port-channels connected to `PA-1410-A/B`; (3) Run `no shutdown` on the legacy firewall/router port-channels; (4) Clear core ARP & MAC tables (`clear ip arp`, `clear mac address-table`) and verify legacy BGP/IPsec/PLC restoration within 3–5 minutes; (5) Perform post-mortem offline using preserved PAN-OS Traffic/System logs.'
      ],
      cliConfigs: [
        {
          title: 'Plant/Branch Pre-Cutover Config Baseline: Zones, PBF No-PBF, VPN No-NAT & Hardened OT Policy',
          platform: 'PAN-OS 11.1 / 11.2 (Configure Mode — Pre-Cutover Validation)',
          code: `configure
# 1. Zone isolation & strict logging defaults
set zone CORP-LAN network layer3 ethernet1/3.10
set zone GUEST network layer3 ethernet1/3.99
set zone OT-PLC network layer3 ethernet1/4.200
set zone SCADA-DMZ network layer3 ethernet1/5
set rulebase default-security-rules rules intrazone-default action allow log-end yes
set rulebase default-security-rules rules interzone-default action deny log-end yes

# 2. PBF Guardrail: Keep internal RFC1918 off Guest ISP-B steering
set rulebase pbf rules NO-PBF-INTERNAL from zone GUEST source any destination [ 10.0.0.0/8 172.16.0.0/12 192.168.0.0/16 ] action no-pbf
set rulebase pbf rules PBF-GUEST-ISPB from zone GUEST source 10.40.99.0/24 destination any action forward egress-interface ethernet1/2 nexthop ip-address 198.51.100.1 symmetric-return enable yes

# 3. NAT Precedence: Explicit No-NAT for HQ IPsec VPN ABOVE outbound DIPP
set rulebase nat rules NO-NAT-HQ-VPN from [ CORP-LAN SCADA-DMZ ] to VPN-S2S source any destination 10.0.0.0/8 source-translation none
set rulebase nat rules SNAT-PLANT-OUT from [ CORP-LAN GUEST ] to UNTRUST source any destination any source-translation dynamic-ip-and-port interface-address interface ethernet1/1

# 4. Hardened OT Conduit Policy (Explicit App-ID + application-default, NO SSL decrypt on OT!)
set rulebase security rules ALLOW-OT-SCADA from OT-PLC to SCADA-DMZ source 10.40.200.0/24 destination 172.20.40.0/24 application [ modbus opc-ua ] service application-default profile-setting group SPG-OT-ALERT-OR-IPS action allow log-end yes
set rulebase decryption rules NO-DECRYPT-OT-PLC from OT-PLC to any category any action no-decrypt

commit validate
commit`
        },
        {
          title: 'Cutover Acceptance Gates (T+0 to T+15) & Post-Cutover App-ID Audit CLI',
          platform: 'PAN-OS Operational CLI (11.1 / 11.2)',
          code: `# 1. T+0 to T+10 Live Cutover Acceptance Checks
show panorama-status
show high-availability state
show routing protocol bgp peer
show routing bfd summary
show vpn ike-sa
show vpn ipsec-sa

# 2. Verify PBF, NAT, and Security Policy hits without dropping flows
test pbf-policy-match from GUEST source 10.40.99.25 destination 10.40.10.50 protocol 17 destination-port 53
test nat-policy-match from CORP-LAN to VPN-S2S source 10.40.10.25 destination 10.10.50.10 protocol 6 destination-port 443
show session info
show running resource-monitor second last 30

# 3. Week 1-4 Policy Optimizer / App-ID shift inspection
show log traffic direction equal backward query "(rule eq ALLOW-CORP-PORT-TEMP)"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Pre-cutover `commit validate` passes with zero errors; `show panorama-status` confirms `Connected` and `In Sync`; `show high-availability state` reports `active` / `passive` synchronized. During T+10 acceptance, `show routing protocol bgp peer` reports HQ VPN peers `Established` with BFD `Up`, `test pbf-policy-match` matches `NO-PBF-INTERNAL` for internal DNS, `test nat-policy-match` confirms `No-NAT` over VPN, and `ALLOW-OT-SCADA` forwards `modbus`/`opc-ua` without decryption buffering.',
      comparisonTable: {
        title: 'Branch/Plant NGFW Lifecycle Execution Gates',
        headers: ['Lifecycle Phase', 'Primary Objective', 'Mandatory Verification Gate', 'Failure / Rollback Action'],
        rows: [
          ['Phase 1: Staging', 'ZTP / Panorama Template Stack + Variables + Content Parity', '`commit validate`, `show panorama-status`, `show ha all`', 'Fix variable/content mismatch offline; never ship unvalidated unit'],
          ['Phase 2–3: Cutover (T+0..15)', 'Switch port flip + BGP/IPsec + Port-based Security Rules', 'HA sync, BGP/BFD Up, IPsec SAs Up, PLC & ERP probes pass', 'T+15 Go/No-Go: shut PAN switch ports, restore legacy ports, clear ARP'],
          ['Phase 4: Weeks 1–2', 'Baseline Traffic, Decryption, HIP & Threat logs', 'Verify `Apps Seen` in Policy Optimizer + `Decryption` logs', 'Keep legacy port rules active while logging missing sub-apps'],
          ['Phase 5: Weeks 3–4', 'Policy Optimizer App-ID lockdown & Corp SSL Proxy', 'Zero unexpected `policy-deny` shifts across batch jobs', 'Revert single converted rule back to explicit port if hidden batch fails']
        ]
      },
      troubleshooting: [
        {
          symptom: 'At T+8 during branch cutover, HQ IPsec tunnels (`tunnel.11`/`tunnel.12`) come UP (`show vpn ipsec-sa`), yet plant ERP workstations cannot reach HQ servers while plant internet browsing works.',
          causes: [
            'Catch-all outbound DIPP NAT rule matched `CORP-LAN -> VPN-S2S` because `NO-NAT-HQ-VPN` was missing or ordered BELOW `SNAT-PLANT-OUT` (or BGP advertisements lacked return route for `10.40.10.0/24`).',
            'Security Policy lacked `CORP-LAN -> VPN-S2S` allow rule.'
          ],
          resolution: [
            'Run `test nat-policy-match from CORP-LAN to VPN-S2S source 10.40.10.25 destination 10.10.50.10 protocol 6 destination-port 443` and `show routing protocol bgp rib-out`.',
            'If fix cannot be verified cleanly before T+15, immediately trigger the deterministic switch-port rollback to restore plant connectivity first and fix the NAT ordering offline.'
          ]
        },
        {
          symptom: 'Three weeks post-cutover, converting `ALLOW-CORP-PORT-TEMP` to App-ID via Policy Optimizer breaks a nightly plant warehouse scanner upload.',
          causes: [
            'Scanner traffic runs a proprietary framing protocol on TCP/8443 (`unknown-tcp`) or depends on `ssl`/`web-browsing` omitted during conversion.',
            'Policy Optimizer 7-day filter missed monthly/infrequent batch protocols.'
          ],
          resolution: [
            'Inspect `show log traffic direction equal backward query "(action eq deny)"` for the scanner source IP to see exact App-ID (`unknown-tcp`) or port.',
            'Either create a scoped Custom Application signature / narrow exception rule for the warehouse scanner IP (`TCP/8443`) or revert that single rule back to explicit service while preserving App-ID hardening across all other rules.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Design a standardized Green-Field Branch/Plant NGFW Provisioning Blueprint covering Panorama Template Variables, out-of-band Service Routes, HA/ISP failover, and OT/Corporate zone segmentation.',
          a: 'Deploy a 3-layer Panorama Template Stack (`TPL-MODEL-HW` -> `TPL-PLANT-ZONE-VR` -> `TPL-CORP-BASE`) using `$variables` for MGT IP, ISP IPs, LAN gateways, and BGP ASNs so zero manual per-site template cloning is needed. Isolate `CORP-LAN`, `GUEST`, `OT-PLC`, `SCADA-DMZ`, `VPN-S2S`, and `UNTRUST` zones with Zone Protection Profiles, keep `OT-PLC` explicitly in `No-Decrypt`, steer `GUEST` out secondary ISP via PBF with `No-PBF` for RFC 1918, and build dual Route-Based IKEv2 `tunnel.x` links to HQ with eBGP + BFD and VR `ECMP Symmetric Return`—pointing Panorama/WildFire/Syslog Service Routes cleanly.',
          difficulty: 'Principal'
        },
        {
          q: 'When converting a legacy branch ASA or FortiGate rulebase into a PAN-OS lifecycle runbook after Expedition EOL (Jan 2025), how do you orchestrate the transition from port-based cutover rules to Policy Optimizer App-ID hardening without breaking month-end ERP/OT batches?',
          a: 'Since Palo Alto Expedition reached EOL in Jan 2025, parse and deduplicate legacy ASA/FortiGate rules using Python/REST XML pipelines (or Strata Cloud Manager migration utilities), prune 90-day zero-hit rules, normalize NAT precedence (`No-NAT` -> `DNAT` -> `DIPP`), and cut over cleanly using port/service-based rules attached to Security Profile Groups. Wait a full 30-day business/month-end cycle collecting `Apps Seen` in Panorama/PAN-OS Policy Optimizer before incrementally converting verified rules to strict App-ID + `application-default` (explicitly checking `Depends On` apps like `ssl`/`web-browsing`).',
          difficulty: 'Principal'
        },
        {
          q: 'Define the exact Go/No-Go Cutover Acceptance Gates and 15-Minute Rollback Trigger Criteria separating L1/L2 optic issues, BGP/IPsec convergence, NAT/App-ID drops, and User-ID failures during a live branch cutover.',
          a: 'Stage legacy hardware powered on behind administratively `shutdown` switch port-channels. At T+0, flip ports and clear core ARP/MAC. Mandatory gates by T+10: (1) `show high-availability state` Active/Passive synchronized; (2) `show routing protocol bgp peer` + `show routing bfd summary` Established; (3) `show vpn ipsec-sa` UP with HQ `No-NAT` confirmed; (4) Synthetic PLC-to-SCADA heartbeat, ERP login, DNS, and User-ID mapping verified. If ANY Tier-1 gate fails and cannot be definitively diagnosed (`test nat-policy-match` / `show counter global`) and fixed by T+15, immediately shut down the PAN-OS switch ports, `no shutdown` legacy ports, clear core ARP/MAC, and restore plant production within 3–5 minutes.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Capstone Lab: Full Plant NGFW Pre-Cutover Checklist, PBF/No-NAT Matrix & 15-Minute Rollback Drill',
        objectives: [
          'Assemble an integrated PAN-OS plant config combining OT/Corp zone isolation, PBF `No-PBF`, VPN `No-NAT`, and `No-Decrypt` OT exclusions.',
          'Validate all T+10 acceptance gates via `test` and `show` CLI commands and rehearse deterministic snapshot/port rollback.'
        ],
        steps: [
          'Save `pre-capstone-golden.xml` on an isolated lab firewall.',
          'Stage Zones (`CORP-LAN`, `GUEST`, `OT-PLC`, `SCADA-DMZ`), `NO-PBF-INTERNAL` + `PBF-GUEST-ISPB`, `NO-NAT-HQ-VPN` above `SNAT-PLANT-OUT`, and `ALLOW-OT-SCADA` + `NO-DECRYPT-OT-PLC`.',
          'Run `commit validate`, execute `test pbf-policy-match`, `test nat-policy-match`, and `test security-policy-match` across all 3 planes (Corp->HQ VPN, Guest->Internet/DNS, OT->SCADA).',
          'Document the exact core-switch port-channel `shutdown`/`no shutdown` rollback script and restore `pre-capstone-golden.xml` cleanly.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Security Policy Rule Optimization (Policy Optimizer)',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/app-id/security-policy-rule-optimization'
        },
        {
          label: 'PAN-OS Networking, Interfaces & Virtual Router Architecture',
          url: 'https://docs.paloaltonetworks.com/ngfw/networking/networking'
        },
        {
          label: 'PAN-OS Security Profile Groups Configuration Guide',
          url: 'https://docs.paloaltonetworks.com/network-security/security-policy/administration/security-profiles/security-profile-groups'
        }
      ]
    }
  );

  // ===========================================================================
  // PAN-OS 30-Day Path Extension · Advanced Missions 31-45
  // Note: Does NOT mutate window.PAN_PATH (keeps PAN_PATH.length === 30 intact).
  // ===========================================================================
  window.PAN_ADVANCED_EXERCISES = [
    {
      id: 'pan-adv-31',
      title: 'Mission 31: Trace SP3 Slowpath-to-Offload Transition Under Elephant Load',
      targetTopicId: 'pan-sp3-session-lifecycle',
      prerequisiteDays: 'Days 1, 8, 14',
      businessScenario: 'A PA-3420 perimeter pair hits single-core DP CPU spikes during nightly 8 Gbps DB replication across `TRUST -> DC-CORE` while internet HTTPS inspection lags.',
      topology: 'Client/DB Primary (10.10.20.15) -> [eth1/1 TRUST] PA-3420 [eth1/3 DC-CORE] -> DB Standby (172.16.40.80)',
      guiAndCliSteps: [
        'Inspect global offload & session behavior in GUI (`Device > Setup > Session > Session Settings`) and verify `offload yes`.',
        'Identify whether the DB replication Security Policy attaches a heavy File Blocking / Vulnerability / Decryption profile forcing packets off FPGA onto DP CPU.',
        'Stage a dedicated policy for verified internal DB replication (`oracle`/`postgresql`, `application-default`) allowing FPGA offload after App-ID locks, while preserving full `SPG-CORP-STRICT` on internet rules.'
      ],
      verificationCmds: [
        'show session info',
        'show session all filter destination 172.16.40.80',
        'show session id <ID>',
        'show running resource-monitor second last 30',
        'show counter global filter delta yes aspect offload'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show session id <ID>` for DB replication transitions from `offload: no` (during L7 Content-ID) to `offload: yes`, dropping single-core DP CPU from ~95% down to <25% while internet CTD inspection stays intact.',
      rollbackGate: 'If DB replication verification or visibility requirement fails after removing deep L7 File Blocking, revert ONLY the single DB replication rule `profile-setting` back to the pre-change profile (`load config from pre-session-tune.xml` + `commit`).'
    },
    {
      id: 'pan-adv-32',
      title: 'Mission 32: Fix Broken Inter-VR `next-vr` Return & Guest PBF Hijack',
      targetTopicId: 'pan-route-lookup-pbf-vr',
      prerequisiteDays: 'Days 2, 11, 18',
      businessScenario: 'Guest Wi-Fi (`10.99.0.0/16`) steered to ISP-B via PBF loses internal DNS (`10.10.1.53`), and `VR-CORP -> VR-INET` DMZ sessions time out at TCP SYN-ACK.',
      topology: 'GUEST (VR-CORP) -> PBF eth1/3 ISP-B (198.51.100.1) | VR-CORP <-> next-vr <-> VR-INET (DMZ 172.16.20.50)',
      guiAndCliSteps: [
        'In `Network > Virtual Routers > VR-INET > Static Routes`, add the missing symmetric return route `10.10.0.0/16 -> next-vr VR-CORP`.',
        'In `Policies > Policy Based Forwarding`, insert top-priority `NO-PBF-INTERNAL` (`action: No PBF`) matching RFC 1918 destinations ahead of `PBF-GUEST-ISP-B`.',
        'Attach a `Monitor Profile` (`198.51.100.1`, `fail-over`) and `Enforce Symmetric Return` onto `PBF-GUEST-ISP-B`.'
      ],
      verificationCmds: [
        'test pbf-policy-match from GUEST source 10.99.10.25 destination 10.10.1.53 protocol 17 destination-port 53',
        'test routing fib-lookup virtual-router VR-INET ip 10.10.5.20',
        'show pbf rule all'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `test pbf-policy-match` for `10.10.1.53` hits `NO-PBF-INTERNAL` (resolving locally inside `VR-CORP`), while `8.8.8.8` matches `PBF-GUEST-ISPB` with `Monitor: Up`. `test routing fib-lookup` in `VR-INET` resolves `10.10.5.20` back to `next-vr VR-CORP`.',
      rollbackGate: 'If PBF disrupts guest internet egress, set `PBF-GUEST-ISP-B` `disabled yes` and `commit` so traffic drops back instantaneously to standard VR FIB routing.'
    },
    {
      id: 'pan-adv-33',
      title: 'Mission 33: Isolate Single-VIP SYN Flood Without Starving Sibling DMZ VIPs',
      targetTopicId: 'pan-zone-dos-zoneprotection',
      prerequisiteDays: 'Days 2, 13, 29',
      businessScenario: 'A 35,000 CPS SYN flood targeting one marketing VIP (`203.0.113.55`) triggers an Aggregate DoS threshold and drops connections to 11 critical ERP/API VIPs.',
      topology: 'UNTRUST Internet -> [eth1/2 UNTRUST + ZPP] NGFW [eth1/3 DMZ] -> 12 Public VIPs',
      guiAndCliSteps: [
        'Inspect `Network > Network Profiles > Zone Protection` (`ZPP-UNTRUST`) and ensure `strip-tcp-options` / `tcp-syn-with-data` are unchecked so WAN/TLS Fast Open stays healthy.',
        'Replace the Aggregate DoS profile under `Objects > Security Profiles > DoS Protection` with a `Classified` profile (`DOS-DMZ-VIP-CLASSIFIED`) keyed on `Destination IP Only`.',
        'Verify `Device > Setup > Session > Packet Buffer Protection` is enabled globally with calibrated `Alert/Activate/Block` percentages.'
      ],
      verificationCmds: [
        'show zone-protection zone UNTRUST',
        'show dos-protection rule all',
        'show dos-protection statistics',
        'show running packet-buffer-protection',
        'show counter global filter delta yes category dos'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): Under simulated SYN flood toward `203.0.113.55`, `show dos-protection statistics` activates `RED` throttling solely against `203.0.113.55` while sibling DMZ VIPs record zero `dos_drop` hits.',
      rollbackGate: 'If legitimate traffic drops on any DMZ VIP, raise `activate-rate` thresholds or disable ONLY the newly added `Policies > DoS Protection` rule rather than disabling Zone Protection spoofing checks.'
    },
    {
      id: 'pan-adv-34',
      title: 'Mission 34: Resolve App-ID Explicit Dependencies & Replace Unsafe Broad Application Override',
      targetTopicId: 'pan-appid-dependencies-override',
      prerequisiteDays: 'Days 2, 17, 22',
      businessScenario: 'A migrated Security rule permitting `github-base` (`application-default`) stalls for isolated subnets, while a legacy `TCP/443` Application Override blinds IPS/Threat Prevention.',
      topology: 'TRUST Dev VLAN (10.10.20.0/24) -> NGFW -> UNTRUST GitHub + DC-ERP TCP/9450 Mainframe',
      guiAndCliSteps: [
        'Check `Objects > Applications > github-base` (`Depends On`) and add explicit dependencies `ssl` and `web-browsing` to `ALLOW-SAAS-DEV`.',
        'Remove the dangerous broad `TCP/443` entry in `Policies > Application Override` so L7 App-ID and Content-ID resume on HTTPS.',
        'Create a Custom Application (`APP-MAINFRAME-9450`) and restrict `Policies > Application Override` strictly to `/32` client <-> `/32` mainframe on `tcp/9450`.'
      ],
      verificationCmds: [
        'show application name github-base',
        'show running application-override-policy',
        'test security-policy-match from TRUST to UNTRUST source 10.10.20.15 destination 140.82.121.4 destination-port 443 protocol 6 application github-base'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `commit validate` returns zero App-ID dependency warnings; `show running application-override-policy` lists only `/32 -> /32 tcp/9450`, and `show session id` confirms HTTPS flows re-engage Content-ID scanning.',
      rollbackGate: 'If removing the legacy `TCP/443` Application Override exposes a broken custom binary endpoint, selectively restore ONLY that specific `/32` endpoint tuple into a Custom Application signature or narrow override while keeping broad `0.0.0.0/0:443` disabled.'
    },
    {
      id: 'pan-adv-35',
      title: 'Mission 35: Eliminate Stale DHCP User-ID Drift & Enforce Commitless DUG Quarantine',
      targetTopicId: 'pan-userid-cloud-identity',
      prerequisiteDays: 'Days 2, 9, 25',
      businessScenario: 'Campus Wi-Fi DHCP turnover causes stale IP-to-user attribution in Traffic Logs, and SOC requires <10s account quarantine without slow NGFW commits.',
      topology: 'Wi-Fi DHCP (10.10.35.0/24) + ClearPass Syslog + CIE Entra ID -> NGFW -> DUG-SOC-QUARANTINE',
      guiAndCliSteps: [
        'Under `Device > User Identification > User Mapping`, set `User Identification Timeout` to `45` minutes, disable `WMI Client Probing`, and exclude server/DMZ/NAT pools under `Include/Exclude Networks`.',
        'Align Cloud Identity Engine (CIE) group normalization format (`UPN` vs `DOMAIN\\user`) with ClearPass NAC syslog Parse Profile.',
        'Create `Objects > Dynamic User Groups > DUG-SOC-QUARANTINE` matching tag `quarantine-critical` and place a top-priority drop rule referencing it.'
      ],
      verificationCmds: [
        'show user ip-user-mapping all',
        'show user cloud-identity-engine status',
        'show user dynamic-user-group all',
        'show user group-mapping state all'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show user ip-user-mapping` reflects clean `SYSLOG`/`GP` entries expiring within 45 min with zero server-VLAN pollution, and registering tag `quarantine-critical` populates `DUG-SOC-QUARANTINE` in seconds with zero commit.',
      rollbackGate: 'If CIE format alignment breaks group matches, switch affected rules back to verified on-prem LDAP group mapping (`load config from pre-userid-cie.xml`) and unregister accidental DUG tags via REST/XML API.'
    },
    {
      id: 'pan-adv-36',
      title: 'Mission 36: Deploy TLS 1.3 / HTTP/2 SSL Forward Proxy & Surgical Exclusion Matrix',
      targetTopicId: 'pan-ssl-decryption-pki',
      prerequisiteDays: 'Days 10, 26, 29',
      businessScenario: 'Security requires TLS 1.3 Forward Proxy inspection across corporate laptops without breaking financial/medical privacy, mTLS partner portals, or developer `git`/`pip` CLIs.',
      topology: 'CORP Pilot -> [FWD-TRUST-SUBCA ECDSA / FWD-UNTRUST-CA] NGFW -> UNTRUST TLS 1.3 / HTTP/2',
      guiAndCliSteps: [
        'Configure `Objects > Decryption > Decryption Profile` (`DEC-CORP-TLS13`) enabling TLS 1.2–1.3 AES-GCM and blocking expired/untrusted upstream certs.',
        'Stack `Policies > Decryption` top-down: `NO-DECRYPT-REGULATED` (`financial-services`, `health-and-medicine`) -> `NO-DECRYPT-PINNED` (Custom URL Category) -> `DECRYPT-CORP-PILOT`.',
        'Verify MDM CA trust injection for developer CLI stores (`SSL_CERT_FILE`, `NODE_EXTRA_CA_CERTS`) instead of blindly exempting `github.com`/`pypi.org`.'
      ],
      verificationCmds: [
        'show system setting ssl-decrypt setting',
        'show system setting ssl-decrypt exclude-cache',
        'debug dataplane show ssl-decrypt memory',
        'show log decryption direction equal backward'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show log decryption` records `decrypted: yes` TLS 1.3 streams for pilot users, `NO-DECRYPT-REGULATED` bypasses banking/health cleanly, and failing mTLS endpoints isolate cleanly by SNI.',
      rollbackGate: 'If widespread TLS resets or >85% DP CPU occur during pilot, disable ONLY `DECRYPT-CORP-PILOT` (`disabled yes`), commit, and diagnose specific `err_index` codes in Decryption Logs.'
    },
    {
      id: 'pan-adv-37',
      title: 'Mission 37: Fix OCSP/CRL MGT Service Route Blackout & Stage Safe Gateway Cert Rotation',
      targetTopicId: 'pan-cert-management-ocsp-crl',
      prerequisiteDays: 'Days 10, 26, 30',
      businessScenario: 'Enabling `use-ocsp yes` + `block-unknown-cert yes` on GlobalProtect locks out remote users because OCSP queries exit isolated `MGT` instead of `TRUST`.',
      topology: 'OOB MGT (10.250.1.10, no PKI route) | eth1/1 TRUST (10.10.1.2) -> Internal ADCS OCSP/CRL (10.10.5.50)',
      guiAndCliSteps: [
        'Configure `Device > Setup > Services > Service Route Configuration > Customize` routing `OCSP` and `CRL Status` through `ethernet1/1` (`10.10.1.2`).',
        'Configure `Device > Certificate Management > Certificate Profile` with dual `OCSP + CRL` fallback and verify `use-ocsp yes`, keeping `block-unknown-cert no` until dual OCSP HA tests pass.',
        'Stage a new rotating Gateway leaf certificate under a parallel `SSL/TLS Service Profile` rather than overwriting the active production cert in place.'
      ],
      verificationCmds: [
        'show certificate',
        'show system setting service-route',
        'show ntp',
        'show log system subtype equal cert direction equal backward'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show system setting service-route` routes `ocsp` and `crl-status` via `10.10.1.2`; `show log system` confirms `GOOD` OCSP verification without 5s timeouts.',
      rollbackGate: 'If strict OCSP blocks valid clients during PKI maintenance, immediately set `block-unknown-cert no` (retaining CRL/OCSP logging) and swap `SSL/TLS Service Profile` back to the archived cert.'
    },
    {
      id: 'pan-adv-38',
      title: 'Mission 38: Eliminate GlobalProtect Double-SAML Prompts, DoH Split Leaks & Campus PTR Loops',
      targetTopicId: 'pan-globalprotect-saml-split',
      prerequisiteDays: 'Days 4, 24, 25',
      businessScenario: 'Remote workers get double Entra ID MFA prompts across Portal/Gateway, Zoom bypasses split-domains due to Chrome DoH, and campus users stay stuck on External Gateway.',
      topology: 'GP Client -> Entra ID SAML 2.0 -> Portal (vpn.corp.com) -> Gateway (gw-eu.corp.com, tunnel.20) + Internal DNS PTR',
      guiAndCliSteps: [
        'Enable `Authentication Override` (`Generate` on Portal, `Accept` on Gateway) using the exact same `Cookie Encryption Certificate` and matching `UPN` attribute format.',
        'Configure `Gateway > Agent > Client Settings`: Split-Include `10.0.0.0/8`, Split-Exclude Zoom CIDRs/Apps (pair with MDM DoH disable for domain split), and `DNS Suffix: corp.internal`.',
        'Verify `Internal Host Detection` IPv4 reverse PTR resolves ONLY on internal campus DNS to the exact configured Internal Gateway hostname.'
      ],
      verificationCmds: [
        'show global-protect-gateway current-user',
        'show global-protect-gateway statistics',
        'show user hip-report-info',
        'less mp-log authd.log'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): Users complete Entra SAML once at Portal, present cookie seamlessly to Gateway (`Tunnel: IPSec`), resolve `corp.internal` internally, and auto-switch to Internal Gateway on campus.',
      rollbackGate: 'Keep a vaulted local/RADIUS emergency Auth Profile ready; if Entra SAML or HIP enforcement blocks login, revert Gateway/Portal `Authentication Profile` or set ERP HIP profile back to `any`.'
    },
    {
      id: 'pan-adv-39',
      title: 'Mission 39: Resolve VDI DIPP Port Exhaustion & Partner IP Affinity Breaks',
      targetTopicId: 'pan-nat-dip-dipp-oversubscription',
      prerequisiteDays: 'Days 3, 12, 23',
      businessScenario: '6,000 VDI desktops sharing one egress interface IP hit ~64k connections to an external proxy VIP (`198.51.100.90:443`), while expanding to `/29` pool breaks a banking SAML portal.',
      topology: 'VDI (10.50.0.0/16) -> NGFW [eth1/2 .18 | Pool .19-.22] -> Single Proxy VIP (.90:443) + Banking Partner',
      guiAndCliSteps: [
        'Replace single-IP `interface-address` SNAT with dedicated `/29` pool (`203.0.113.19–.22`) scaling single-VIP capacity from ~64k to ~258k concurrent flows.',
        'Tune `Device > Setup > Session > Session Settings > NAT Oversubscription` to `4x` for general distributed internet SaaS concurrency.',
        'Insert an upper scoped rule (`SNAT-PARTNER-PERSIST`) or `Persistent DIPP` pinning IP-sensitive banking/SAML destinations to a consistent single egress IP.'
      ],
      verificationCmds: [
        'show running ippool',
        'show session info',
        'show counter global filter delta yes category nat',
        'show running nat-policy'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show running ippool` demonstrates distributed port allocation across `.19–.22` with >75% free capacity, zero `flow_nat_dipp_alloc_fail` deltas, and consistent source IP toward banking partner.',
      rollbackGate: 'If `4x` oversubscription or pool rotation breaks partner allow-lists, pin affected partner destination IPs above the pool rule or revert `nat-oversubscription-rate` via `pre-nat-dipp.xml`.'
    },
    {
      id: 'pan-adv-40',
      title: 'Mission 40: Engineer Active/Active Device-ID NAT & Rehearse Split-Brain OOB Recovery',
      targetTopicId: 'pan-ha-active-active-splitbrain',
      prerequisiteDays: 'Days 5, 13, 21',
      businessScenario: 'Dual ECMP perimeter firewalls in Active/Active HA exhibit random outbound TCP resets from shared NAT pools and risk CAM-table oscillation during HA1 failure.',
      topology: 'FW-AA-0 (Dev-0) <-- HA1/HA2/HA3 (0x7262) --> FW-AA-1 (Dev-1) + OOB MGT HA1-Backup',
      guiAndCliSteps: [
        'Under `Device > High Availability`, configure `Active-Active`, `Device-ID 0` / `1`, `Session Owner: primary-device`, `Session Setup: first-packet`, `HA1-Backup` on OOB MGT, `HA2 Keepalive: split-datapath`, and L2 `HA3`.',
        'Bind `active-active-device-binding 0` (`203.0.113.20`) and `1` (`203.0.113.21`) onto separate NAT rules so both dataplanes never collide on source ports.',
        'Rehearse OOB Split-Brain recovery: suspend secondary peer via MGT, repair HA1 + HA1-Backup links, verify control-link stats, then restore `functional`.'
      ],
      verificationCmds: [
        'show high-availability all',
        'show high-availability control-link statistics',
        'show high-availability data-link statistics',
        'show counter global filter delta yes category ha'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show high-availability all` shows `active-primary` / `active-secondary` with `HA3` Up, disjoint Device-ID NAT pools eliminating port resets, and clean HA1 failover via HA1-Backup without Split-Brain.',
      rollbackGate: 'If asymmetric HA3 throughput or L2 loop threatens production stability, suspend `Device-ID 1` via MGT (`request high-availability state suspend`) to isolate traffic cleanly onto `Device-ID 0`.'
    },
    {
      id: 'pan-adv-41',
      title: 'Mission 41: Resolve Panorama Template Stack Collision & Fleet Partial Push Failure',
      targetTopicId: 'pan-panorama-templates-stacks',
      prerequisiteDays: 'Days 6, 19, 27',
      businessScenario: 'A Panorama `Commit and Push` fails on 3 branch PA-440s due to missing `$variables` and local interface overrides while a `Shared Pre-Rule` shadows a plant SCADA exception.',
      topology: 'Panorama M-600 -> Shared -> DG-EMEA -> DG-PLANT-MUNICH | Stack: TPL-MODEL > TPL-REGION > TPL-BASE',
      guiAndCliSteps: [
        'Audit `Panorama > Templates > Stack > View Effective Configuration` ensuring `TPL-MODEL-PA440` sits at Position 1 above `TPL-REGION` and `TPL-BASE`, and populate missing `$wan_iface` variables.',
        'Verify `Force Template Values` remains UNCHECKED so critical local emergency MGT/Service Route overrides survive.',
        'Move plant-specific exceptions cleanly above conflicting blocks or scope `Shared Pre-Rules` with `Disable Override` on shared security objects, then push ONLY to the 3 failed devices.'
      ],
      verificationCmds: [
        'show panorama-status',
        'show config pushed-shared-policy',
        'show config pushed-template',
        'show config merged',
        'show jobs id <JOB_ID>'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): Targeted push completes 100% (`In Sync`) across all 40 sites without wiping local overrides, and `show config merged` places plant SCADA allow cleanly ahead of fallback blocks.',
      rollbackGate: 'If any regional push degrades site reachability, revert ONLY the impacted Device Group/Template Stack commit ID via `Panorama > Config Audit` and push strictly to the affected group.'
    },
    {
      id: 'pan-adv-42',
      title: 'Mission 42: Execute Multi-Admin Partial Commit, Locks & SOC RBAC Access Domains',
      targetTopicId: 'pan-config-mgmt-commits-rbac',
      prerequisiteDays: 'Days 1, 15, 28',
      businessScenario: 'Two teams stage concurrent Candidate Config changes on Panorama while Tier-1 SOC needs read-only logs + DUG tagging API without Security Policy commit rights.',
      topology: 'Panorama -> Config/Commit Locks -> Partial Commit (netops-lead) + Access Domain RBAC (SOC-L1)',
      guiAndCliSteps: [
        'Inspect `show admins`, `show config locks`, and `show config diff` before touching Candidate Config, then save `pre-chg-baseline.xml`.',
        'Acquire `Config Lock` and `Commit Lock`, stage an emergency rule, and run `commit partial admin <user>` so teammate drafts remain unactivated.',
        'Create `ROLE-SOC-L1` (`Device > Admin Roles`) permitting Logs + User-ID REST API only while restricting `Policies`/`Network`, scoped to regional `Access Domains`.'
      ],
      verificationCmds: [
        'show admins',
        'show config locks',
        'show config diff',
        'show config audit',
        'show jobs type Commit'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `commit partial admin netops-lead` commits ONLY scoped edits while preserving pending teammate drafts cleanly; `ROLE-SOC-L1` enforces least-privilege API/log scope.',
      rollbackGate: 'Before commit: `revert config`. Post-commit: `load config from pre-chg-baseline.xml`, inspect `show config diff`, and execute `commit`.'
    },
    {
      id: 'pan-adv-43',
      title: 'Mission 43: Triage DP Log Ring Overflow & `logrcvr` MP CPU Saturation Safely',
      targetTopicId: 'pan-logging-dataplane-cpu',
      prerequisiteDays: 'Days 7, 14, 21',
      businessScenario: 'Traffic passes through a busy PA-5420, yet Panorama reports 10-minute log gaps, `logrcvr` consumes 95% MP CPU, and `packet buffer` spikes hit 85%.',
      topology: 'DP Log Ring Buffer -> Internal Bus -> MP logrcvr/logd -> Panorama Log Collector + Redundant TLS Syslog',
      guiAndCliSteps: [
        'Audit Security rules (`Policies > Security` & `interzone-default`) and strip accidental `Log at Session Start` flags and continuous Threat PCAP captures.',
        'Configure redundant TLS Syslog targets in `Objects > Log Forwarding` (`LFP-CORP-STANDARD`) and enable Threat/DoS log suppression.',
        'Correlate 1-second `resource-monitor` DP cores/buffers against `debug log-receiver statistics` and `show counter global filter delta yes` without enabling unfiltered `packet-diag`.'
      ],
      verificationCmds: [
        'debug log-receiver statistics',
        'show logging-status',
        'show system resources follow',
        'show running resource-monitor second last 60',
        'show counter global filter delta yes category log'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): Removing `Log at Session Start` cuts `logrcvr` CPU from 95% to <25%, `debug log-receiver statistics` drops reach zero, and Panorama/Syslog streams resume at parity.',
      rollbackGate: 'If external SIEM Syslog stall still backs up `logrcvr`, detach ONLY the failing Syslog profile from `LFP-CORP-STANDARD` while preserving Panorama Log Collector delivery.'
    },
    {
      id: 'pan-adv-44',
      title: 'Mission 44: Rehearse RMA Peer Recovery, MRT Auto-Commit Rescue & Passive-First 11.2 Upgrade',
      targetTopicId: 'pan-operational-recovery-rma',
      prerequisiteDays: 'Days 5, 15, 27',
      businessScenario: 'Replace a failed HA unit under RMA and execute a scheduled PAN-OS 11.1 -> 11.2 HA pair upgrade with strict Passive-first abort criteria.',
      topology: 'Panorama (11.2) -> PA-3420 Active (FW-01, 11.1) <-- HA1/HA2 --> PA-3420 RMA/Passive (FW-02)',
      guiAndCliSteps: [
        'Bench-stage RMA unit off-network: CSP license fetch (`request license fetch`), dynamic content + exact PAN-OS match, Master Key alignment (`request system master-key-set`), and `Device State` / Panorama import.',
        'Verify `show jobs type AutoCom` `FIN/OK` (or practice console `MRT` `maint` recovery drill) BEFORE attaching HA1/HA2/dataplane links.',
        'Upgrade Panorama first -> Dynamic Content on both peers -> `11.2.0` base + `11.2.x` maintenance on Passive `FW-02` -> verify HA sync -> `suspend` `FW-01` -> validate probes -> upgrade `FW-01`.'
      ],
      verificationCmds: [
        'show system info',
        'request license info',
        'show jobs type AutoCom',
        'show high-availability all',
        'request high-availability state suspend'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): RMA unit joins HA cleanly with intact IPsec PSKs/certs; Passive `FW-02` boots `11.2.x`, syncs config, takes Active seamlessly upon `FW-01` suspension, and passes all probes.',
      rollbackGate: 'If newly upgraded `FW-02` fails ANY critical probe within T+10 minutes after failover, immediately issue `request high-availability state suspend` on `FW-02` to snap back to untouched `11.1` `FW-01`.'
    },
    {
      id: 'pan-adv-45',
      title: 'Mission 45: Execute Full Plant/Branch NGFW Cutover & Post-Expedition EOL App-ID Hardening',
      targetTopicId: 'pan-branch-ngfw-lifecycle-project',
      prerequisiteDays: 'Days 1–30 (All Capstone)',
      businessScenario: 'Cut over a 400-user manufacturing plant from legacy FortiGate/ASA (post-Expedition EOL Jan 2025) to Panorama-managed PA-1410 A/P HA with dual-ISP IPsec/BGP+BFD and isolated OT/SCADA zones.',
      topology: 'CORP + GUEST (PBF ISP-B) + OT-PLC (No-Decrypt) -> PA-1410 HA -> Dual-ISP IKEv2 BGP+BFD -> HQ DC',
      guiAndCliSteps: [
        'Pre-stage Panorama Stack variables (`$mgt`, `$wan`, `$asn`), zones, `NO-PBF-INTERNAL`, `NO-NAT-HQ-VPN` above `SNAT-PLANT-OUT`, `NO-DECRYPT-OT-PLC`, and initial port-based rules (`pre-cutover-golden.xml` saved).',
        'At T+0, flip core switch port-channels from legacy firewall (`shutdown`) to PA-1410 HA (`no shutdown`) and flush ARP/MAC caches.',
        'Validate T+10 Go/No-Go checks (HA, BGP+BFD, IPsec, PLC-to-SCADA, ERP/User-ID); post-cutover Days 1–30 run Policy Optimizer `Apps Seen` to lock down App-ID + `application-default`.'
      ],
      verificationCmds: [
        'show panorama-status',
        'show high-availability state',
        'show routing protocol bgp peer',
        'show routing bfd summary',
        'show vpn ipsec-sa',
        'test nat-policy-match from CORP-LAN to VPN-S2S source 10.40.10.25 destination 10.10.50.10 protocol 6 destination-port 443'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): All T+10 gates turn green (HA active/passive synced, BGP/BFD Established, HQ IPsec UP, `No-NAT` over VPN, OT SCADA `modbus`/`opc-ua` un-decrypted and passing), followed by zero-outage Policy Optimizer hardening.',
      rollbackGate: 'T+15 Strict Abort Gate: On ANY unresolved P1 check failure, `shutdown` PAN-OS core switch port-channels, `no shutdown` legacy firewall ports, clear core ARP/MAC, and verify legacy restoration within 5 minutes.'
    }
  ];
})();
