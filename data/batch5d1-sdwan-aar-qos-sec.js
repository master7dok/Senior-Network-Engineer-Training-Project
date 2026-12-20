/**
 * Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Module 1 (25 Topics):
 * - Subcategory 1: sdwan-aar-qos-appqoe (13 topics, IDs sdwan5d1-aar-*, sdwan5d1-qos-*, sdwan5d1-appqoe-*)
 * - Subcategory 2: sdwan-security-dia-sse (12 topics, IDs sdwan5d1-sec-*)
 *
 * Governance notes:
 * - All CLI outputs, packet traces, API JSON, and fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Complements (does not duplicate) existing cisco-sdwan-appqoe-zbfw / sdwan-bfd-aar-policies topics.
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
    id: 'sdwan-expert-masterclass',
    name: 'Cisco Catalyst SD-WAN Expert Masterclass',
    icon: '🌐',
    summary: 'Senior/Principal Cisco Catalyst SD-WAN engineering: AAR SLA math, brownout handling, NBAR2/SD-AVC classification, QoS/LLQ/Adaptive QoS, AppQoE DRE/FEC/packet duplication, DIA, ZBFW, UTD, TLS inspection, SIG/SSE/SASE, OT segmentation, pairwise IPsec keys, hardening, and incident triage.'
  };

  const SUB_AAR_QOS = {
    id: 'sdwan-aar-qos-appqoe',
    name: 'Application-Aware Routing (AAR), QoS & AppQoE Engineering',
    summary: 'Production SLA class design, BFD poll/multiplier math, brownout vs blackout hysteresis, preferred-color fallback, NBAR2 first-packet delay, 4/6/8-queue LLQ/CBWFQ, adaptive/per-tunnel QoS, DSCP outer copy, WAN capacity math, and AppQoE TCP/DRE/FEC tuning.'
  };

  const SUB_SEC = {
    id: 'sdwan-security-dia-sse',
    name: 'SD-WAN Security, DIA, ZBFW, UTD & SIG/SSE/SASE Architecture',
    summary: 'Direct Internet Access (DIA), exit models, Zone-Based Firewall (ZBFW), UTD Snort IPS/URLF/AMP, TLS decryption risks, SIG/SSE tunnels, SASE convergence, Purdue OT segmentation, pairwise IPsec keys, control-plane hardening, CoPP/uRPF/DDoS, and drop troubleshooting.'
  };

  const REFS = {
    sdwanPolicies: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe.html',
    sdwanQos: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/qos/ios-xe-17/qos-book-xe.html',
    sdwanAppqoe: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/appqoe/ios-xe-17/appqoe-book-xe.html',
    sdwanSec: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe.html',
    sdwanSys: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/system-interface/ios-xe-17/systems-interfaces-book-xe.html',
    sdwanCvd: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html',
    sdwanSase: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-sase-design-guide.html',
    sdwanTroubleshoot: 'https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/215602-troubleshoot-application-aware-routing.html',
    rfc2474: 'https://www.rfc-editor.org/rfc/rfc2474',
    rfc2983: 'https://www.rfc-editor.org/rfc/rfc2983',
    rfc3704: 'https://www.rfc-editor.org/rfc/rfc3704',
    rfc4594: 'https://www.rfc-editor.org/rfc/rfc4594',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880',
    rfc5881: 'https://www.rfc-editor.org/rfc/rfc5881',
    rfc6040: 'https://www.rfc-editor.org/rfc/rfc6040',
    rfc7296: 'https://www.rfc-editor.org/rfc/rfc7296',
    rfc8446: 'https://www.rfc-editor.org/rfc/rfc8446',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737'
  };

  // =========================================================================
  // 1. AAR SLA Class Design
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-aar-sla-class-design',
    title: 'AAR SLA Class Design: Latency, Loss & Jitter Thresholds for Voice, ERP & Video',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Define realistic, non-flapping Application-Aware Routing (AAR) SLA classes for real-time voice, interactive video, transactional ERP, and bulk replication across heterogeneous MPLS, DIA, and LTE/5G transports.',
    tags: ['SD-WAN', 'AAR', 'SLA Class', 'Latency', 'Jitter', 'Packet Loss', 'BFD'],
    overview: 'An **AAR SLA class** defines the maximum acceptable **packet loss (%)**, **one-way or RTT latency (ms)**, and **jitter (ms)** measured continuously by BFD probes over every IPsec/GRE tunnel between SD-WAN edges. Overly aggressive thresholds cause constant tunnel flapping and session resets during minor ISP microbursts; overly loose thresholds leave users suffering robotic VoIP audio or ERP timeouts on degraded circuits.',
    keyConcepts: [
      { term: 'Application-Specific Threshold Alignment', detail: 'Real-time voice (G.711/G.729/Opus) typically requires `loss <= 1%`, `latency <= 150 ms` (RTT, or ~75 ms one-way budget), and `jitter <= 30 ms`. Interactive video allows slightly higher jitter/loss tolerance (~200 ms RTT, 1–2% loss, 50 ms jitter), whereas TCP-based ERP (SAP/Oracle) prioritizes packet loss (`<= 1–2%`) and predictable latency (`<= 250–300 ms`).' },
      { term: 'Transport Baseline Awareness', detail: 'SLA classes must be realistic for the **physical geography** and **transport type**. Applying a `latency 50 ms` SLA to a transatlantic branch on MPLS/Internet guarantees permanent SLA violation and fallback behavior. Group sites into regional SLA tiers (intra-region vs inter-continental vs satellite/LTE).' },
      { term: 'App Probe Class & DSCP Alignment', detail: 'By default, BFD AAR probes run in DSCP `48` (CS6) or control queue. If an ISP treats CS6 differently from user EF/AF traffic, probe results lie about actual application experience. Use `app-probe-class` to map SLA measurements to the matching forwarding class/DSCP where supported.' }
    ],
    architectureDetails: [
      { term: 'AND vs OR SLA Evaluation Logic', title: 'AND vs OR SLA Evaluation Logic', detail: 'Within a single SLA class, **all configured metrics must pass** (logical AND) for a tunnel to remain in-SLA; breaching *any* single metric (loss, latency, or jitter) marks the tunnel out-of-SLA for that policy sequence. Avoid stuffing unnecessary metrics (like tight jitter) into bulk-data SLA classes where throughput matters more than delay variation.' },
      { term: 'Limit Total SLA Classes & BFD Color Coupling', title: 'Limit Total SLA Classes & BFD Color Coupling', detail: 'Catalyst SD-WAN evaluates SLA classes against the same BFD session stream per tunnel color pair, up to platform policy scale limits. Consolidate applications into 4–6 reusable business classes (`SLA_VOICE_RT`, `SLA_VIDEO`, `SLA_ERP_CRITICAL`, `SLA_BULK_DEFAULT`) rather than creating one bespoke SLA per SaaS app.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Before pushing strict AAR SLA classes via centralized data policy, confirm baseline BFD RTT/loss/jitter statistics over 7–14 days (`show sdwan app-route stats`). Pushing `loss 1` on congested single-carrier broadband sites with no healthy secondary transport increases failover churn and can shift all voice/ERP flows simultaneously onto low-bandwidth LTE.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain the prior working centralized policy revision in Catalyst SD-WAN Manager. If SLA violations trigger excessive path movement, relax thresholds incrementally (e.g., `latency 150 -> 200` or remove jitter constraint) or deactivate the AAR policy attachment to revert to ECMP/best-route forwarding without resetting BFD/OMP sessions.' }
    ],
    cliConfigs: [
      {
        title: 'vSmart / Manager Centralized AAR SLA Class Definition (Simulated evidence)',
        label: 'vSmart / Manager Centralized AAR SLA Class Definition (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Controller (IOS-XE / vSmart Policy) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 sla-class SLA_VOICE_RT
  loss 1
  latency 150
  jitter 30
 !
 sla-class SLA_VIDEO_CONF
  loss 2
  latency 200
  jitter 50
 !
 sla-class SLA_ERP_CRIT
  loss 1
  latency 250
 !
 app-route-policy AAR_ENTERPRISE_MAIN
  vpn-list VPN_CORP
   sequence 10
    match
     app-list APP_VOICE_AUDIO
    action
     sla-class SLA_VOICE_RT preferred-color mpls biz-internet
     backup-sla-preferred-color mpls
   sequence 20
    match
     app-list APP_ERP_SAP
    action
     sla-class SLA_ERP_CRIT preferred-color biz-internet mpls
     backup-sla-preferred-color biz-internet`
      },
      {
        title: 'cEdge AAR SLA Compliance Verification (Simulated evidence)',
        label: 'cEdge AAR SLA Compliance Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan policy from-vsmart | section sla-class
show sdwan app-route stats remote-system-ip 10.255.0.10
show sdwan app-route sla-class
! Inspect live Loss / Latency / Jitter against SLA_VOICE_RT:
! mpls -> 10.255.0.10: loss 0%, latency 32 ms, jitter 4 ms [IN-SLA]
! biz-internet -> 10.255.0.10: loss 3%, latency 168 ms, jitter 21 ms [OUT-OF-SLA]`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan app-route sla-class` lists `SLA_VOICE_RT`, `SLA_VIDEO_CONF`, and `SLA_ERP_CRIT` with exact thresholds, and `show sdwan app-route stats` confirms `mpls` satisfies `SLA_VOICE_RT` while degraded `biz-internet` is excluded from real-time voice selection.',
    troubleshooting: [
      {
        symptom: 'Voice traffic frequently shifts off primary broadband during normal business hours even though MOS complaints are low',
        causes: ['Jitter threshold set too tight (e.g., `10 ms`) for asynchronous consumer/DIA broadband circuits experiencing harmless microbursts.', 'BFD probe DSCP mismatch causes ISP policing to drop probe packets before user EF packets.'],
        resolution: ['Analyze 24-hour p95 jitter via `show sdwan app-route stats` and widen `jitter` to `30–40 ms` for non-MPLS circuits.', 'Align `app-probe-class` DSCP markings with ISP QoS queue contracts and confirm control/probe policing limits with the carrier.']
      },
      {
        symptom: 'ERP sessions freeze during ISP brownout even though AAR SLA class is attached to the VPN',
        causes: ['SLA class checks only `latency`, while the brownout injects `5%` packet loss with flat latency.', 'Policy sequence order matches a broader prefix/app rule above the ERP sequence.'],
        resolution: ['Add explicit `loss 1` or `loss 2` to `SLA_ERP_CRIT` so TCP retransmission brownouts trigger failover.', 'Run `show sdwan policy from-vsmart` and confirm the ERP sequence sits above generic catch-all rules and matches both directions symmetrically.']
      }
    ],
    interviewQA: [
      { q: 'Why does applying the same latency SLA globally break AAR on inter-continental branches?', a: 'B1-B2: Because speed-of-light distance makes far-away sites naturally slower than local sites, so they always fail a tight threshold. Senior Detail: RTT between Europe and APAC or Americas routinely exceeds 150–220 ms even on clean MPLS. A single global `latency 100 ms` SLA marks all tunnels permanently out-of-SLA, collapsing preferred-color logic into fallback-to-best-path or triggering constant churn when borderline links oscillate around the threshold.', difficulty: 'Senior' },
      { q: 'How does Catalyst SD-WAN evaluate multiple metrics (loss, latency, jitter) inside one SLA class?', a: 'B1-B2: Every configured metric must pass at the same time; failing just one marks the tunnel bad. Senior Detail: SLA evaluation uses logical AND semantics across loss, latency, and jitter against rolling BFD window averages. That is why omitting jitter on TCP bulk classes prevents pointless failovers during minor delay variance that TCP handles cleanly.', difficulty: 'Senior' },
      { q: 'What is the hidden risk of measuring AAR probes in CS6 when user voice travels in EF?', a: 'B1-B2: If the ISP treats control packets differently from voice packets, probe stats will not match real call quality. Senior Detail: Some MPLS providers police or deprioritize CS6/DSCP 48 differently from EF (DSCP 46). Using `app-probe-class` (where platform/color supports it) ensures synthetic BFD/app-route probes traverse the same carrier queue and policing treatment as actual business flows.', difficulty: 'Principal' },
      { q: 'Why should enterprises cap AAR SLA classes to 4–6 reusable profiles instead of one per SaaS app?', a: 'B1-B2: Fewer SLA classes are easier to operate, monitor, and scale on router hardware. Senior Detail: Every app shares similar transport physics (real-time audio, interactive video, transactional TCP, bulk). Grouping into 4–6 tiered profiles prevents policy bloat, avoids unnecessary policy-table fragmentation on cEdge, and makes SLA breach dashboards actionable during incidents.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Designing Regional AAR SLA Tiers for a Hybrid WAN',
      objectives: ['Build SLA classes for Voice, Video, ERP, and Bulk using synthetic RTT/loss baselines', 'Validate AND evaluation logic under simulated brownout conditions'],
      steps: [
        'Record synthetic 24-hour baseline metrics (RTT, loss, jitter) for MPLS (`192.0.2.1`), DIA (`198.51.100.1`), and LTE (`203.0.113.1`).',
        'Author three SLA classes (`SLA_VOICE_RT`, `SLA_ERP_CRIT`, `SLA_BULK`) and map them to `preferred-color` sequences.',
        'Simulate 3% packet loss on DIA and document which traffic classes switch to MPLS while bulk remains on DIA.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'RFC 4594 — Configuration Guidelines for DiffServ Service Classes', url: REFS.rfc4594 }
    ]
  });

  // =========================================================================
  // 2. AAR Measurement Math: poll-interval, multiplier, Rolling Windows & Hysteresis
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-aar-probe-math-timers',
    title: 'AAR Measurement Math: poll-interval, multiplier, Rolling Windows & Hysteresis',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Calculate exact AAR brownout detection latency using BFD `hello-interval`, `app-route poll-interval`, and `app-route multiplier` so failover reaction speed balances cleanly against dampening and control-plane stability.',
    tags: ['SD-WAN', 'AAR', 'BFD', 'poll-interval', 'multiplier', 'Hysteresis', 'Math'],
    overview: 'AAR does **not** switch tunnels on the very first dropped BFD packet. Instead, cEdge calculates rolling average loss, latency, and jitter over a **poll window** (`poll-interval`, default `600,000 ms` = 10 minutes) and compares the result across a **multiplier** (`app-route multiplier`, default `6`, yielding **60 minutes** default worst-case reaction!). Principal architects tune these timers mathematically to achieve 30–120 second brownout detection without triggering oscillation.',
    keyConcepts: [
      { term: 'Default Timer Surprise (10 min × 6 = 60 min)', detail: 'Out of the box, Catalyst SD-WAN sets `poll-interval 600000` ms (10 min) and `multiplier 6`, meaning a soft brownout can take **up to 60 minutes** to move traffic off a degraded tunnel! Hard blackouts still fail over rapidly via BFD `hello-interval × multiplier` (default `1 s × 7 = 7 s`).' },
      { term: 'BFD Probe Resolution vs AAR Aggregation', detail: 'BFD `hello-interval` (e.g., `1000 ms`) determines how many probe samples exist per poll bucket. With `hello-interval 1000` and `poll-interval 10000` (10 s), each bucket holds only 10 probes—so **1 lost packet = 10% loss**, instantly breaching a `1%` SLA! Higher sample counts smooth false positives.' },
      { term: 'Asymmetric Hysteresis (Recovery Delay)', detail: 'A tunnel does not instantly reclaim traffic the moment it looks healthy for one second. It must stay **in-SLA** across the full rolling window (`multiplier × poll-interval`), acting as built-in damping/hysteresis against flapping circuits.' }
    ],
    architectureDetails: [
      { term: 'Sample-Size Formula for Loss Precision', title: 'Sample-Size Formula for Loss Precision', detail: 'Minimum granularity of measured loss in one bucket is `1 / (poll-interval / hello-interval)`. To measure `1%` loss accurately within a single bucket, you need at least **100 BFD packets** per bucket (e.g., `hello-interval 200 ms`, `poll-interval 20000 ms` = 100 packets; or `hello-interval 1000 ms`, `poll-interval 100000 ms`). Shorter buckets create quantized loss spikes (0%, 10%, 20%).' },
      { term: 'Practical Production Timer Profiles', title: 'Practical Production Timer Profiles', detail: 'A widely deployed enterprise sweet spot is `hello-interval 1000 ms`, `poll-interval 10000–30000 ms`, `multiplier 3–6` (detection in **30 s to 3 min**), paired with BFD failure `multiplier 5–7` (blackout detection in **5–7 s**). Only ultra-low-latency DC/voice hubs with strong CPUs should drop BFD hello below `500 ms` across hundreds of tunnels.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Lowering `hello-interval` from `1000 ms` to `100 ms` multiplies BFD packet-per-second (PPS) load **10×** on every hub router and control queue. On large hub-and-spoke fabrics (500–2,000 tunnels per hub), aggressive BFD timers can saturate hub CPU/punt queues and trigger **false blackout flaps across the entire WAN**.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always pilot shortened `poll-interval`/`multiplier` values on a single region or feature-template group first. Monitor `show sdwan bfd sessions` and hub CPU utilization for 48 hours; revert `app-route poll-interval` and `bfd color` timers to defaults via the SD-WAN Manager device template if punt drops or false flaps appear.' }
    ],
    cliConfigs: [
      {
        title: 'BFD & AAR Poll/Multiplier Tuning on cEdge (Simulated evidence)',
        label: 'BFD & AAR Poll/Multiplier Tuning on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 bfd
  color mpls
   hello-interval 1000
   multiplier 5
  color biz-internet
   hello-interval 1000
   multiplier 7
  app-route poll-interval 30000
  app-route multiplier 4
! Math check:
! - Hard blackout (MPLS): 1000 ms * 5 = 5 s
! - Hard blackout (DIA):  1000 ms * 7 = 7 s
! - Soft brownout (AAR):  30 s * 4 = 120 s rolling window
! - Samples per bucket:   30 s / 1 s = 30 packets (3.3% per single drop)`
      },
      {
        title: 'Verifying Rolling Window Buckets & BFD Counters (Simulated evidence)',
        label: 'Verifying Rolling Window Buckets & BFD Counters (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd summary
show sdwan bfd sessions | include mpls|biz-internet
show sdwan app-route stats summary
show sdwan app-route stats local-color biz-internet remote-system-ip 10.255.0.10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan bfd summary` displays active poll interval `30000 ms` and multiplier `4`, while `show sdwan app-route stats` populates rolling average buckets updated every 30 seconds with zero false BFD session resets.',
    troubleshooting: [
      {
        symptom: 'AAR takes nearly an hour to move traffic off a circuit with constant 8% packet loss',
        causes: ['Default `app-route poll-interval 600000` (10 min) and `multiplier 6` remain unconfigured on the cEdge.', 'Loss briefly dipped below threshold inside one poll window, delaying cumulative SLA breach.'],
        resolution: ['Tune `app-route poll-interval` to `30000`–`60000 ms` and `multiplier` to `3`–`4` via SD-WAN Manager BFD template.', 'Verify active values on the edge with `show sdwan bfd summary`.']
      },
      {
        symptom: 'Tunnels flap repeatedly between in-SLA and out-of-SLA during harmless 1-packet drops',
        causes: ['`poll-interval` is too short relative to `hello-interval`, causing quantized loss spikes (e.g., 1 drop in 10 probes = 10% loss).', '`multiplier` set to `1` eliminates rolling-window smoothing.'],
        resolution: ['Increase `poll-interval` or lower `hello-interval` (within hub PPS capacity) so each bucket collects at least 30–100 samples.', 'Set `app-route multiplier` to at least `3–4` to provide rolling-window damping.']
      }
    ],
    interviewQA: [
      { q: 'What is the default Catalyst SD-WAN AAR brownout detection time if you never modify BFD timers?', a: 'B1-B2: About 60 minutes, because the default poll window is 10 minutes repeated 6 times. Senior Detail: Default `app-route poll-interval` is `600000 ms` (10 minutes) and `app-route multiplier` is `6`, yielding a 60-minute worst-case rolling window before soft SLA degradation triggers path steering—dramatically slower than the 7-second default BFD blackout timer.', difficulty: 'Senior' },
      { q: 'Why does dropping `poll-interval` to 10 seconds with a 1-second BFD hello break a 1% loss SLA?', a: 'B1-B2: Because with only 10 test packets in each window, even one dropped packet looks like 10% loss. Senior Detail: Loss resolution per bucket equals `1 / (poll-interval / hello-interval)`. At 10 packets per bucket, the router can only report 0%, 10%, 20%, etc., causing massive false-positive SLA breaches for any `loss 1` or `loss 2` policy.', difficulty: 'Principal' },
      { q: 'How does reducing BFD `hello-interval` impact hub routers in a large enterprise WAN?', a: 'B1-B2: It sends many more control packets per second to the hub, which can overload its CPU. Senior Detail: BFD probes scale linearly with `tunnels × (1 / hello-interval)`. On a hub terminating 1,000 IPsec tunnels, changing hello from `1000 ms` to `200 ms` jumps ingress BFD rate from 1,000 PPS to 5,000 PPS (plus TX)—risking punt-queue exhaustion and cascading false tunnel downs.', difficulty: 'Principal' },
      { q: 'How does the `multiplier` act as built-in hysteresis during circuit recovery?', a: 'B1-B2: A bad tunnel must stay healthy across several consecutive checks before traffic returns to it. Senior Detail: Once a tunnel moves out-of-SLA, it is not restored to preferred status until all `multiplier` rolling poll intervals satisfy the SLA class again, preventing immediate ping-pong oscillation on flapping ISP links.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: AAR Timer Calculation & Loss Quantization Worksheet',
      objectives: ['Compute blackout vs brownout reaction times for three branch profiles', 'Verify sample-size precision to prevent false 1% loss breaches'],
      steps: [
        'Calculate samples per bucket, minimum measurable loss %, and total detection window for `(hello=1000, poll=10000, mult=3)`, `(hello=1000, poll=30000, mult=4)`, and `(hello=500, poll=30000, mult=6)`.',
        'Calculate total BFD PPS received at a dual-transport regional hub terminating 400 spoke sites for each profile.',
        'Select the optimal profile for a 400-site enterprise and document the rollback threshold for hub punt-queue drops.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN System & Interfaces Guide (BFD / App-Route)', url: REFS.sdwanSys },
      { label: 'RFC 5880 — Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 },
      { label: 'RFC 5881 — BFD for IPv4 and IPv6', url: REFS.rfc5881 }
    ]
  });

  // =========================================================================
  // 3. Brownout vs Blackout Detection
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-aar-brownout-vs-blackout',
    title: 'Brownout vs Blackout Detection: Avoiding Oscillation & Sub-Second Path Flipping',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Separate hard blackout failover (BFD down / OMP withdraw) from soft brownout steering (AAR SLA breach), and design dampening/color strategies that stop path flipping on flapping ISP links.',
    tags: ['SD-WAN', 'Brownout', 'Blackout', 'Oscillation', 'Hysteresis', 'BFD'],
    overview: 'A **blackout** means the tunnel cannot carry packets at all (fiber cut, BGP drop, upstream power loss); BFD marks the session **DOWN** in seconds and OMP/FIB withdraws the tunnel. A **brownout** means the tunnel stays **UP** while suffering elevated loss, latency, or jitter—invisible to classic routing protocols unless AAR steps in. Misdesigning either mechanism causes **oscillation**, where moving traffic off a congested link immediately heals that link and pulls traffic right back onto it.',
    keyConcepts: [
      { term: 'Hard Blackout Path (BFD State)', detail: 'Triggered when `bfd_multiplier` consecutive hello packets miss. Tunnel state drops to `down`, all traffic—regardless of AAR policy—stops using that tunnel immediately. Recovery waits for BFD three-way handshake (`init -> up`) plus optional carrier hold-down.' },
      { term: 'Soft Brownout Path (AAR SLA State)', detail: 'Tunnel BFD state remains `up`, but rolling average loss/latency/jitter breaches an SLA class. Only applications matched by that AAR sequence migrate to another in-SLA color or backup preferred color; bulk traffic may deliberately stay behind.' },
      { term: 'Self-Inflicted Congestion Oscillation', detail: 'When a DIA circuit congests, packet loss rises -> AAR moves all traffic to MPLS -> DIA drops to 0% load -> loss returns to 0% -> after the rolling window expires, AAR moves all traffic *back* to DIA -> instant re-congestion! Solve this with **QoS shaping**, **separate SLA timers**, and **bandwidth capacity planning**.' }
    ],
    architectureDetails: [
      { term: 'Link-Load Induced Brownout vs ISP Core Fault', title: 'Link-Load Induced Brownout vs ISP Core Fault', detail: 'AAR treats ISP packet loss identically whether caused by a bad carrier peering link or your own router overflowing the ISP policer. Always pair AAR with accurate **egress shaping** (`shape average` slightly below CIR) so LLQ protects voice and BFD probes from local upload saturation.' },
      { term: 'Asymmetric Steering & Stateful Firewall Risk', title: 'Asymmetric Steering & Stateful Firewall Risk', detail: 'AAR evaluates tunnel health independently in each direction (`local -> remote`). If one side fails SLA first, outbound packets take MPLS while return packets remain on DIA—breaking stateful inspection devices (if any sit off-fabric) and causing split-RTT anomalies. Prefer **per-tunnel QoS + consistent timers** across hub and spoke pairs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Sub-second BFD failover (`hello 100 ms, mult 3`) on broadband/LTE links amplifies momentary radio fades into full tunnel drops and OMP/flow churn. Reserve sub-second timers strictly for dedicated private Ethernet/MPLS interconnects, never shared wireless or consumer DIA.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a flapping link creates continuous oscillation during an outage, immediately **isolate the degraded color** cleanly (increase BFD dampening/hold-timer or admin-shut the tunnel interface during carrier ticket triage) rather than repeatedly editing global AAR SLA policies.' }
    ],
    cliConfigs: [
      {
        title: 'Detecting Blackout Drops vs Soft Brownout Flaps (Simulated evidence)',
        label: 'Detecting Blackout Drops vs Soft Brownout Flaps (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd history | include 10.255.0.10
show sdwan app-route stats remote-system-ip 10.255.0.10
show logging | include BFD-5-STATE_CHANGE|SLA
! Interpretation:
! - BFD state Down/Up = HARD BLACKOUT (check interface/ISP/NAT/IPsec)
! - BFD state Up + SLA Not Met = SOFT BROWNOUT (check loss/latency/congestion)`
      },
      {
        title: 'Adding Interface Hold-Queue / Dampening & Color Separation (Simulated evidence)',
        label: 'Adding Interface Hold-Queue / Dampening & Color Separation (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 bfd
  color mpls
   hello-interval 1000
   multiplier 5
  color lte
   hello-interval 3000
   multiplier 5
  app-route poll-interval 60000
  app-route multiplier 4
! LTE tolerates longer fades (15 s) while MPLS detects cuts in 5 s`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan bfd history` differentiates true `Down` events (blackouts) from continuous `Up` tunnels reporting high loss/jitter (brownouts), and LTE color uses relaxed 15-second BFD detection to suppress cellular micro-fade flapping.',
    troubleshooting: [
      {
        symptom: 'AAR traffic flips back and forth between DIA and MPLS every 2–4 minutes like a metronome',
        causes: ['Local branch upload saturation pushes DIA over CIR, causing loss; shifting traffic to MPLS clears DIA congestion, making it look healthy again.', 'Egress QoS shaper missing or set higher than ISP CIR.'],
        resolution: ['Apply egress shaping at 90–95% of purchased DIA CIR with priority queuing for voice and CS6/BFD probes.', 'Widen `app-route multiplier` so the rolling recovery window exceeds transient burst cycles, and validate link utilization graphs.']
      },
      {
        symptom: 'LTE backup tunnel disconnects repeatedly even when cellular signal bars look acceptable',
        causes: ['Aggressive MPLS-style BFD timers (`hello 500 ms`) copied blindly onto high-jitter LTE/5G transport.', 'Carrier CGNAT session timeout or RF handoff exceeds short BFD dead interval.'],
        resolution: ['Configure a dedicated `color lte` BFD profile with `hello-interval 3000` and `multiplier 5` (15 s dead timer).', 'Confirm IPsec DPD/NAT-T keepalive timers do not conflict with carrier CGNAT idle eviction.']
      }
    ],
    interviewQA: [
      { q: 'Explain the operational difference between a WAN blackout and a WAN brownout in Catalyst SD-WAN.', a: 'B1-B2: A blackout means the link is completely dead, while a brownout means the link is still up but performing badly. Senior Detail: Blackouts tear down the BFD session (`bfd_hello × bfd_mult`), removing the tunnel globally from OMP/FIB forwarding. Brownouts leave BFD `UP` and rely on AAR rolling SLA evaluation (`poll-interval × multiplier`) to selectively steer affected application classes off the degraded color.', difficulty: 'Senior' },
      { q: 'What causes self-inflicted AAR oscillation when switching from a congested broadband link?', a: 'B1-B2: Moving traffic off the overloaded link makes it look empty and healthy again, so traffic snaps right back onto it. Senior Detail: Because AAR cannot distinguishISP-side loss from self-induced upload buffer drops, emptying the link instantly drops loss to 0%. Once the rolling window refills with clean samples, AAR moves all flows back and immediately recreates the brownout. Accurate egress QoS shaping + bandwidth upgrades break the feedback loop.', difficulty: 'Principal' },
      { q: 'Why must LTE/5G and MPLS use different BFD timers in the same SD-WAN router?', a: 'B1-B2: Cellular links naturally have higher delay swings and brief pauses, so tight timers trigger false disconnects. Senior Detail: MPLS/Ethernet typically sustains `1000 ms × 5` (5 s) cleanly. Applying sub-second timers to LTE/5G causes RF handoffs and scheduling jitter to look like fiber cuts, triggering unnecessary tunnel flaps and voice drops.', difficulty: 'Senior' },
      { q: 'Can AAR steering create asymmetric paths between a branch and hub?', a: 'B1-B2: Yes, one side can decide to switch tunnels before the other side does. Senior Detail: Each cEdge evaluates AAR policy independently on egress packets based on its local rolling SLA view. Transient asymmetry during a brownout is normal for pure overlay IP forwarding, but any inline stateful firewall between hub/spoke colors must be placed on a symmetric choke point or avoided.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Distinguishing Blackout vs Brownout & Tuning Hysteresis',
      objectives: ['Inject simulated packet loss vs total drop and compare BFD/AAR state outputs', 'Demonstrate why egress shaping prevents self-induced AAR oscillation'],
      steps: [
        'Compare `show sdwan bfd history` signatures for a hard link drop (5 s BFD down) versus a 4% loss brownout (BFD stays UP, SLA violated).',
        'Design separate BFD timer profiles for `mpls`, `biz-internet`, and `lte` on a dual-hub branch template.',
        'Document a 3-step runbook for stabilizing a flapping ISP color without altering global SLA classes.'
      ]
    },
    references: [
      { label: 'Cisco Support — Troubleshoot Application-Aware Routing', url: REFS.sdwanTroubleshoot },
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide', url: REFS.sdwanPolicies },
      { label: 'RFC 5880 — Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 }
    ]
  });

  // =========================================================================
  // 4. Preferred Color, Backup Preferred Color, strict vs fallback-to-best-path
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-aar-preferred-fallback',
    title: 'Preferred Color, Backup Preferred Color, strict vs fallback-to-best-path',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master Catalyst SD-WAN AAR action tie-breakers—`preferred-color`, `backup-sla-preferred-color`, `strict`, and default fallback—to control exact failover behavior when zero tunnels meet SLA.',
    tags: ['SD-WAN', 'AAR', 'preferred-color', 'backup-sla-preferred-color', 'strict', 'Fallback'],
    overview: 'Matching an SLA class is only half of an AAR policy; the **action block** dictates *which* in-SLA tunnel wins and what happens when **every** tunnel violates the SLA. Misunderstanding `preferred-color` versus `backup-sla-preferred-color` versus `strict` is the #1 reason critical ERP traffic accidentally **drops silently** during dual-ISP brownouts.',
    keyConcepts: [
      { term: 'Preferred Color (In-SLA Preference)', detail: 'When multiple tunnels satisfy the SLA class, traffic is pinned to the `preferred-color` list. If multiple listed colors are simultaneously in-SLA, traffic is **ECMP load-balanced** across them rather than ordered strictly left-to-right (unless separated into ordered colors or distinct policy mechanics).' },
      { term: 'Backup SLA Preferred Color (Out-of-SLA Rescue)', detail: 'If **no** tunnel satisfies the SLA class, `backup-sla-preferred-color` directs traffic to a designated color even though it is out-of-SLA (for example, keeping voice on `mpls` rather than randomly spraying onto congested `biz-internet` or expensive metered LTE).' },
      { term: 'Strict Mode (`strict`) Drop Risk', detail: 'Adding `strict` instructs cEdge to **DROP** packets when no tunnel meets the SLA class (instead of falling back to any alive tunnel). Use `strict` *only* for explicit compliance/non-critical traffic that must never traverse a fallback color (e.g., high-volume replication forbidden on metered LTE).' }
    ],
    architectureDetails: [
      { term: 'Decision Tree Order of Evaluation', title: 'Decision Tree Order of Evaluation', detail: 'Step 1: Evaluate all alive tunnels against the SLA class. Step 2: If ≥1 tunnel meets SLA and matches `preferred-color`, load-balance across those. Step 3: If ≥1 tunnel meets SLA on *non-preferred* colors, use those in-SLA tunnels. Step 4: If **zero** tunnels meet SLA: if `strict` is set -> **DROP**; else if `backup-sla-preferred-color` is alive -> use it; else fallback to any live tunnel (best-path / ECMP).' },
      { term: 'Protecting Metered LTE from Accidental Bulk Fallback', title: 'Protecting Metered LTE from Accidental Bulk Fallback', detail: 'For heavy backups or video streaming, pair `preferred-color biz-internet mpls` with `backup-sla-preferred-color biz-internet` and `strict` only if dropping bulk replication is explicitly approved during dual-link brownouts—preventing a $20,000 LTE overage invoice overnight.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never attach `strict` to voice, authentication (RADIUS/ISE/AD), DNS, or management subnets. During a regional carrier brownout where both MPLS and DIA briefly exceed `150 ms`, `strict` turns a degraded-but-usable connection into a **100% hard outage**.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before committing any `strict` action, stage the policy in a lab or non-critical pilot site and simulate dual-color SLA failure. If unexpected blackholing occurs in production, remove `strict` from the policy sequence and push the updated centralized policy immediately via vSmart.' }
    ],
    cliConfigs: [
      {
        title: 'AAR Action Combinations: Preferred, Backup & Strict (Simulated evidence)',
        label: 'AAR Action Combinations: Preferred, Backup & Strict (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Controller (vSmart Policy) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 app-route-policy AAR_FAILOVER_MATRIX
  vpn-list VPN_CORP
   sequence 10
    match
     app-list APP_VOICE
    action
     sla-class SLA_VOICE preferred-color mpls
     backup-sla-preferred-color mpls
   ! If both MPLS & DIA fail SLA: keep voice on MPLS (do NOT drop)
   sequence 20
    match
     app-list APP_BULK_BACKUP
    action
     sla-class SLA_BULK preferred-color biz-internet
     backup-sla-preferred-color biz-internet
     strict
   ! If DIA fails SLA and backup fails: DROP instead of saturating MPLS/LTE
   sequence 30
    match
     app-list APP_ERP
    action
     sla-class SLA_ERP preferred-color mpls biz-internet
     backup-sla-preferred-color mpls
   ! Best-path fallback enabled implicitly when strict is omitted`
      },
      {
        title: 'Verifying Preferred/Strict Action Resolution on cEdge (Simulated evidence)',
        label: 'Verifying Preferred/Strict Action Resolution on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan policy from-vsmart | section app-route-policy
show sdwan app-route stats remote-system-ip 10.255.0.10
show policy-firewall drop-stats
! Simulate policy hit check:
show sdwan policy access-list-counters`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan policy from-vsmart` reflects exact `preferred-color`, `backup-sla-preferred-color`, and `strict` directives per sequence, confirming voice never drops under dual brownout while bulk backup respects `strict` guardrails.',
    troubleshooting: [
      {
        symptom: 'Critical branch application stops completely when both MPLS and DIA show minor latency spikes above SLA',
        causes: ['Policy sequence includes `strict`, causing cEdge to drop packets whenever zero tunnels meet the SLA class.', 'BFD tunnels remain UP, so ops teams miss that AAR policy is actively discarding traffic.'],
        resolution: ['Inspect `show sdwan policy from-vsmart` for `strict` under the affected VPN/sequence.', 'Remove `strict` and configure `backup-sla-preferred-color mpls` (or rely on default fallback-to-best-path).']
      },
      {
        symptom: 'Traffic load-balances equally across MPLS and DIA even though `preferred-color mpls biz-internet` was written',
        causes: ['Both colors are simultaneously in-SLA, and Catalyst SD-WAN treats multiple colors listed inside a single `preferred-color` statement as an equal-cost preferred group.', 'Operator assumed left-to-right strict ordering.'],
        resolution: ['List only `preferred-color mpls` if MPLS must carry 100% of traffic while healthy; DIA will automatically be used when MPLS violates SLA.', 'Use `backup-sla-preferred-color` or separate TLOC preference for strict active/standby routing.']
      }
    ],
    interviewQA: [
      { q: 'If both `mpls` and `biz-internet` meet the SLA, how does `preferred-color mpls biz-internet` behave?', a: 'B1-B2: It shares traffic across both links instead of treating the first one as active and the second as standby. Senior Detail: Colors listed inside a single `preferred-color` line form an equal-cost preferred set for ECMP load balancing when multiple colors are in-SLA. To enforce strict active/standby preference, specify only `preferred-color mpls`; `biz-internet` is automatically chosen when `mpls` falls out-of-SLA.', difficulty: 'Senior' },
      { q: 'What happens when ALL tunnels violate the SLA class and `strict` is configured?', a: 'B1-B2: The router drops the matching packets instead of sending them over a degraded tunnel. Senior Detail: `strict` suppresses default fallback-to-best-path and even `backup-sla-preferred-color` fallback when zero tunnels satisfy the SLA thresholds. It is appropriate only for non-critical bulk transfers (e.g., backups over metered LTE), never for voice or control-plane traffic.', difficulty: 'Senior' },
      { q: 'When would you intentionally configure `backup-sla-preferred-color` without `strict`?', a: 'B1-B2: When you want traffic to pick a specific least-bad link during a double outage instead of jumping onto an expensive or unstable link. Senior Detail: For example, if both MPLS and DIA fail SLA during a regional ISP issue, `backup-sla-preferred-color mpls` pins voice onto predictable private MPLS instead of randomly hashing across degraded public Internet or metered LTE.', difficulty: 'Principal' },
      { q: 'Why does a `strict` outage often confuse NOC engineers during initial triage?', a: 'B1-B2: Because interfaces, BGP, OMP, and BFD tunnels all still show UP and green. Senior Detail: Because a soft brownout does not tear down BFD, monitoring dashboards report healthy tunnel status while AAR silently drops matched flows in the forwarding plane. Checking `show sdwan policy from-vsmart` + `show sdwan app-route stats` exposes the mismatch immediately.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: AAR Failover Truth Table Across 3 Transports',
      objectives: ['Map packet forwarding decisions across all permutations of SLA pass/fail states', 'Validate zero unintended drops for critical VPNs'],
      steps: [
        'Create a truth table with 3 transports (`mpls`, `biz-internet`, `lte`) showing `IN-SLA`, `OUT-OF-SLA`, and `DOWN` states.',
        'Trace outcomes for `preferred-color mpls`, `backup-sla-preferred-color mpls` (no strict), versus `strict`.',
        'Verify where voice, ERP, and bulk replication land during a dual MPLS+DIA brownout.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (AAR Actions)', url: REFS.sdwanPolicies },
      { label: 'Cisco Support — Troubleshoot Application-Aware Routing', url: REFS.sdwanTroubleshoot }
    ]
  });

  // =========================================================================
  // 5. Application Classification: NBAR2/SD-AVC First-Packet Delay & Dynamic Cloud Apps
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-aar-nbar-dpi-first-pkt',
    title: 'Application Classification: NBAR2/SD-AVC First-Packet Delay & Dynamic Cloud Apps',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Understand how NBAR2 Deep Packet Inspection (DPI), SD-AVC, and first-packet caching classify encrypted cloud/SaaS applications—and solve the first-packet steering race condition that breaks stateful flows.',
    tags: ['SD-WAN', 'NBAR2', 'SD-AVC', 'DPI', 'First-Packet', 'TLS', 'SNI', 'SaaS'],
    overview: 'AAR and DIA policies often match **application names** (`office365`, `webex`, `sap`, `zoom`) instead of static IP prefixes. Because **NBAR2 DPI** cannot read Layer 7 identity from a bare TCP `SYN` packet, the first 3–6 packets of a brand-new flow traverse the **default route** before classification completes—a classic source of silent policy misses, asymmetric DIA exits, and broken SaaS lookups.',
    keyConcepts: [
      { term: 'First-Packet Delay (TCP SYN Race)', detail: 'A TCP handshake completes before the HTTP Host / TLS ClientHello SNI header arrives. Until NBAR2 classifies packet 4–6, the router forwards packets using **fallback/default routing**. Once classified, subsequent packets in that flow match the app policy—**which can shift an active TCP flow mid-stream** if NAT/exit changes!' },
      { term: 'Flow Cache & SD-AVC First-Packet Classification', detail: 'After identifying a server IP/port/SNI once, NBAR2 caches the mapping inside the **AppQoS/SD-AVC DNS/IP cache** so *future* sessions to that destination IP classify on **Packet 1 (SYN)**—eliminating mid-stream exit flipping for subsequent users.' },
      { term: 'Encrypted Traffic (TLS 1.3 / ECH / QUIC)', detail: 'Modern SaaS apps increasingly use **TLS 1.3**, **QUIC (UDP/443)**, and shared CDN IPs (Cloudflare, Akamai, AWS). When SNI is hidden (future ECH) or Protocol Pack is outdated, NBAR2 falls back to generic `ssl`/`unknown`, breaking granular AAR/DIA policies unless Protocol Packs and Microsoft/Cloud SaaS feeds are updated regularly.' }
    ],
    architectureDetails: [
      { term: 'Dynamic Cloud App Lists vs Static Prefixes', title: 'Dynamic Cloud App Lists vs Static Prefixes', detail: 'Use **Cloud onRamp / SaaS prefix lists** or **Microsoft 365 dynamic IP feeds** alongside NBAR2 for deterministic Packet-1 routing on high-volume SaaS (M365, Webex, Zoom). Combining IP prefix matching with DPI ensures even Packet 1 of a cold flow takes the correct DIA or hub exit.' },
      { term: 'Protocol Pack Lifecycle Management', title: 'Protocol Pack Lifecycle Management', detail: 'SaaS providers add domains and change TLS fingerprints monthly. Outdated **NBAR2 Protocol Packs** on cEdge misclassify Teams/Webex media streams as generic `ssl` or `udp`, silently dumping voice/video into the default scavenger/best-effort queue and bypassing AAR SLA protection.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling full NBAR2/SD-AVC DPI inspection on high-throughput hubs increases cEdge dataplane CPU and memory usage. Before rolling out app-based policies globally, confirm Protocol Pack version consistency across branches (`show sdwan app-fwd dpi summary`) and verify hardware memory headroom on smaller branch ISR/C8200 models.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a new Protocol Pack triggers misclassification or elevated dataplane CPU, roll back to the previous validated Protocol Pack version via SD-WAN Manager Maintenance -> Software Upgrade/Protocol Pack, or temporarily match critical ERP/voice flows by **DSCP + destination prefix** while auditing DPI signatures.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting NBAR2 DPI Flows & Protocol Pack Version (Simulated evidence)',
        label: 'Inspecting NBAR2 DPI Flows & Protocol Pack Version (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip nbar version
show ip nbar protocol-discovery stats byte-count top-n 10
show sdwan app-fwd dpi flows | include office365|webex|sap
show ip nbar resource-usage
! Verify dynamic classification and first-packet cache hits`
      },
      {
        title: 'Hybrid Prefix + App-List Matching Strategy (Simulated evidence)',
        label: 'Hybrid Prefix + App-List Matching Strategy (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Controller (vSmart Policy) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 lists
  prefix-list PFX_ERP_DC
   ip-prefix 10.200.10.0/24
  app-list APP_M365_SUITE
   app office365
   app ms-teams
 !
 app-route-policy AAR_HYBRID_MATCH
  vpn-list VPN_CORP
   sequence 10
    match
     destination-data-prefix-list PFX_ERP_DC
    action
     sla-class SLA_ERP preferred-color mpls
   sequence 20
    match
     app-list APP_M365_SUITE
    action
     sla-class SLA_VIDEO preferred-color biz-internet mpls`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip nbar version` displays a current Protocol Pack release, `show sdwan app-fwd dpi flows` shows active SaaS flows classified accurately (`office365`, `webex`), and ERP traffic matches deterministically on Packet 1 via `PFX_ERP_DC`.',
    troubleshooting: [
      {
        symptom: 'First user session to a cloud app fails or stalls via DIA, while retry attempts 5 seconds later succeed',
        causes: ['Cold DNS/NBAR cache: TCP `SYN` exited via centralized DC while TLS ClientHello matched DIA after DPI completed, causing asymmetric NAT breakage.', 'No static SaaS prefix list paired with the NBAR app-list.'],
        resolution: ['Enable DNS snooping / SD-AVC first-packet cache and add official dynamic SaaS prefix lists (e.g., M365 feed) to steer Packet 1.', 'Verify matching behavior with `show sdwan app-fwd dpi flows`.']
      },
      {
        symptom: 'Microsoft Teams or Webex media shows up as generic `ssl` or `unknown` and loses voice SLA protection',
        causes: ['Outdated NBAR2 Protocol Pack lacks updated SaaS TLS/QUIC signatures.', 'Traffic uses encrypted DNS/DoH or new UDP ports not yet tracked.'],
        resolution: ['Upgrade the NBAR2 Protocol Pack across all cEdges through SD-WAN Manager.', 'Supplement DPI with explicit **DSCP EF / AF41** classification and destination UDP media prefix matching.']
      }
    ],
    interviewQA: [
      { q: 'Why can DPI-based DIA routing break the very first TCP session to a brand-new SaaS IP?', a: 'B1-B2: Because the router does not know which app it is until a few packets in, so the start of the connection can go down the wrong path. Senior Detail: TCP `SYN` carries no HTTP Host or TLS SNI header. If Packet 1 exits through the DC hub and Packet 4 (post-NBAR classification) tries to switch out local DIA NAT, the remote server drops the session due to mismatched source IP. First-packet cache (DNS snooping/SD-AVC) and SaaS prefix lists solve this.', difficulty: 'Principal' },
      { q: 'How does SD-AVC/NBAR caching fix first-packet delay for subsequent users?', a: 'B1-B2: Once the router recognizes a server IP, it remembers it so future connections match immediately. Senior Detail: After classifying a destination IP/port tuple or DNS response, cEdge stores the mapping in its first-packet cache. Subsequent flows to that IP match the policy on the initial TCP `SYN` without waiting for TLS ClientHello inspection.', difficulty: 'Senior' },
      { q: 'Why are Protocol Pack updates operationally critical in Catalyst SD-WAN?', a: 'B1-B2: Cloud apps change constantly, and old router signatures stop recognizing them. Senior Detail: Outdated NBAR2 Protocol Packs misclassify Teams, Zoom, or Webex streams into generic `ssl`/`udp`, silently bypassing AAR SLA protection, QoS LLQ/AF41 marking, and local DIA breakout policies.', difficulty: 'Senior' },
      { q: 'What impact does TLS 1.3 or QUIC have on NBAR2 application identification?', a: 'B1-B2: More encryption hides packet details, making it harder for routers to guess the app name. Senior Detail: TLS 1.3 encrypts certificates and future ECH hides SNI; QUIC moves HTTP/3 onto encrypted UDP/443. Engineers must combine NBAR2 Protocol Packs with DSCP trust, official SaaS IP/URL feeds, and cloud-edge steering rather than relying on DPI alone.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Auditing First-Packet Delay & Hybrid Prefix/DPI Steering',
      objectives: ['Compare cold-cache vs warm-cache classification on cEdge', 'Combine dynamic IP prefixes with NBAR2 app-lists for zero-race routing'],
      steps: [
        'Trace a simulated TCP `SYN` -> `SYN-ACK` -> `ACK` -> `ClientHello (SNI)` sequence and identify when NBAR2 triggers.',
        'Design a hybrid AAR/DIA policy matching static/dynamic prefixes first for voice/ERP/M365 and NBAR2 for long-tail SaaS apps.',
        'Create a quarterly Protocol Pack maintenance checklist covering staging, CPU audit, and rollback.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Guide (Application-Aware Routing & DPI)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN AppQoE Configuration Guide', url: REFS.sdwanAppqoe }
    ]
  });

  // =========================================================================
  // 6. Troubleshooting AAR: Traffic Taking Wrong Tunnel Despite SLA Breach
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-aar-tshoot-wrong-path',
    title: 'Troubleshooting AAR: Traffic Taking Wrong Tunnel Despite SLA Breach',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute a deterministic 6-step diagnostic workflow on Catalyst SD-WAN cEdge to isolate why business traffic remains on a degraded tunnel despite an active AAR SLA breach.',
    tags: ['SD-WAN', 'AAR', 'Troubleshooting', 'simulate-flows', 'cflowd', 'Policy'],
    overview: 'When users report poor voice or ERP performance on a degraded circuit, operators often assume AAR is "broken." In reality, 90% of AAR incidents trace back to **policy attachment gaps**, **incorrect VPN/site-list scope**, **DPI misclassification**, **missing alternative in-SLA tunnels**, or **slow rolling poll timers**. Using a structured CLI workflow isolates the exact root cause in under 5 minutes.',
    keyConcepts: [
      { term: 'Control vs Data Plane Policy Scope Check', detail: 'AAR policies must match the **exact site-id** (`site-list`) and **service VPN** (`vpn-list`) on the ingress/source router. A missing site ID or mismatched direction (`from-service` vs `from-tunnel`) leaves the policy completely unapplied on that branch.' },
      { term: 'Sequence Order & First-Match-Wins', detail: 'Just like ACLs, centralized AAR policy sequences evaluate top-to-bottom (`seq 10`, `20`, `30`) and stop at the **first matching rule**. A broad prefix or `default-action` placed above an application sequence silently shadows the SLA rule.' },
      { term: 'Verify Actual Forwarding Path (`simulate-flows`)', detail: 'Never guess which tunnel carries a flow from routing tables alone. Use `show sdwan policy access-list-counters`, `show sdwan app-route stats`, and **Cisco SD-WAN Manager Simulate Flows** (or `traceroute` / packet-trace) to prove the selected tunnel color and SLA state.' }
    ],
    architectureDetails: [
      { term: '6-Step Deterministic AAR Triage Flow', title: '6-Step Deterministic AAR Triage Flow', detail: '(1) Confirm policy pushed from vSmart (`show sdwan policy from-vsmart`). (2) Confirm `site-list` & `vpn-list` cover the branch. (3) Confirm BFD tunnels are UP and check rolling stats (`show sdwan app-route stats`). (4) Check DPI/NBAR match or prefix match (`show sdwan app-fwd dpi flows`). (5) Check `preferred-color`, `backup-sla-preferred-color`, and whether *any* other tunnel is actually in-SLA. (6) Verify poll-interval/multiplier has elapsed.' },
      { term: 'Packet-Level Validation with FIA Trace', title: 'Packet-Level Validation with FIA Trace', detail: 'On IOS-XE cEdge, **Packet-Trace (EPC / FIA)** reveals exact Feature Invocation Array steps—confirming whether a flow hit `SDWAN_APP_ROUTE`, matched a specific sequence number, or exited via a DIA NAT rule instead of an overlay IPsec tunnel.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Running unconstrained `debug sdwan` or wide-open `monitor capture` on a saturated production hub router can push CPU to 100% and worsen the outage. Always apply tight source/destination IP + port filters and explicit packet limits when capturing live traffic.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'After testing a corrective AAR sequence or temporary tunnel preference override in an active incident, remove all temporary packet captures (`no monitor capture`), restore policy revision history if unintended traffic shifts occur, and document root cause (policy gap vs carrier SLA fault).' }
    ],
    cliConfigs: [
      {
        title: '5-Minute AAR Wrong-Path CLI Checklist (Simulated evidence)',
        label: '5-Minute AAR Wrong-Path CLI Checklist (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Did vSmart push the AAR policy to this cEdge?
show sdwan policy from-vsmart
! Step 2: What are live BFD/AAR stats to the target hub?
show sdwan app-route stats remote-system-ip 10.255.0.10
! Step 3: What are the configured SLA classes and poll timers?
show sdwan app-route sla-class
show sdwan bfd summary | include poll|multiplier
! Step 4: Is the application classified correctly by NBAR2?
show sdwan app-fwd dpi flows | include 10.20.10.25
! Step 5: Check policy counters / simulate flow via Manager UI
show sdwan policy service-path vpn 10 interface GigabitEthernet2 source-ip 10.20.10.25 dest-ip 10.200.10.50 protocol 6 dest-port 3200`
      },
      {
        title: 'IOS-XE Conditional Packet-Trace for Single Flow (Simulated evidence)',
        label: 'IOS-XE Conditional Packet-Trace for Single Flow (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
debug platform condition ipv4 10.20.10.25/32 both
debug platform packet-trace packet 16 fia-trace
debug platform packet-trace enable
debug platform condition start
! Reproduce 2-3 packets, then STOP immediately:
debug platform condition stop
show platform packet-trace summary
! Always clean up:
no debug platform condition ipv4 10.20.10.25/32 both`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan policy service-path` outputs the exact remote TLOC/color selected for `10.20.10.25 -> 10.200.10.50:3200`, and `show platform packet-trace summary` confirms `SDWAN_APP_ROUTE` evaluated cleanly with zero silent drops.',
    troubleshooting: [
      {
        symptom: 'AAR policy looks healthy in SD-WAN Manager, yet `show sdwan policy from-vsmart` on the branch shows NO app-route policy',
        causes: ['Branch `site-id` is missing from the centralized policy `apply-policy site-list`.', 'Control connection to vSmart is stale/down or policy was saved but never **Activated**.'],
        resolution: ['Verify policy activation state in Manager -> Configuration -> Policies.', 'Add the branch `site-id` to the target `site-list`, reactivate, and confirm appearance in `show sdwan policy from-vsmart`.']
      },
      {
        symptom: 'AAR stats show `biz-internet` out-of-SLA, yet `show sdwan policy service-path` still picks `biz-internet`',
        causes: ['Alternate tunnel (`mpls`) is *also* out-of-SLA or DOWN, triggering `backup-sla-preferred-color biz-internet` fallback.', 'Source flow hits a higher-priority sequence or data policy that forces `set local-tloc color biz-internet`.'],
        resolution: ['Check **every** remote TLOC SLA status in `show sdwan app-route stats`—not just the bad tunnel.', 'Audit centralized **data policy** rules (which override/interact with AAR path selection) and sequence ordering.']
      }
    ],
    interviewQA: [
      { q: 'What is the very first command you run on a cEdge when traffic ignores an AAR policy?', a: 'B1-B2: Check whether the router actually received the policy from vSmart. Senior Detail: Run `show sdwan policy from-vsmart` first to confirm activation, `site-list`, and `vpn-list` scope. Many outages trace back to an unactivated draft policy or missing `site-id` rather than a routing bug.', difficulty: 'Senior' },
      { q: 'If MPLS fails an SLA class, why might AAR still keep traffic on MPLS?', a: 'B1-B2: Either the backup link is also failing SLA, or the router is still waiting for the timer window to finish. Senior Detail: Three common reasons: (1) all other tunnels are simultaneously out-of-SLA or down and `backup-sla-preferred-color mpls` pins traffic back, (2) rolling `poll-interval × multiplier` has not yet expired, or (3) a centralized data policy/sequence above the AAR rule matched first.', difficulty: 'Senior' },
      { q: 'How do you prove which exact TLOC a specific TCP flow will take without guessing?', a: 'B1-B2: Use the SD-WAN simulator or `service-path` command to test the exact source, destination, and port. Senior Detail: Run `show sdwan policy service-path` (or Manager Simulate Flows) with VPN, ingress interface, src/dst IP, protocol, and ports; correlate with `show sdwan app-route stats` and filtered IOS-XE `packet-trace` FIA output for authoritative data-plane proof.', difficulty: 'Principal' },
      { q: 'What is the operational danger of running unfiltered `debug` or captures during an AAR outage?', a: 'B1-B2: It can overload the router CPU and make the outage much worse. Senior Detail: Unfiltered packet captures or broad debugs punt forwarding-plane traffic to the control CPU. Always constrain traces using `debug platform condition ipv4 <host>/32` and a tiny packet count (16–64), stop immediately after sampling, and clear conditions right after.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Root-Cause Triage of Three Broken AAR Scenarios',
      objectives: ['Isolate policy-scope, sequence-shadowing, and dual-brownout fallback issues using CLI checks'],
      steps: [
        'Scenario A: `show sdwan policy from-vsmart` is empty on branch `site-id 1042` — trace fix in Manager.',
        'Scenario B: `seq 10` matches `0.0.0.0/0` above `seq 20` matching `APP_VOICE` — predict and verify result.',
        'Scenario C: Both `mpls` and `biz-internet` exceed latency SLA with `backup-sla-preferred-color mpls` — document expected behavior.'
      ]
    },
    references: [
      { label: 'Cisco Support — Troubleshoot Application-Aware Routing', url: REFS.sdwanTroubleshoot },
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide', url: REFS.sdwanPolicies }
    ]
  });

  // =========================================================================
  // 7. Catalyst SD-WAN QoS Architecture on C8K
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-qos-architecture-c8k',
    title: 'Catalyst SD-WAN QoS Architecture: Ingress Classification, Queuing & Egress Shaping',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect end-to-end QoS on Cisco Catalyst 8000 (cEdge) platforms covering ingress classification/marking, localized forwarding-class mapping, hierarchical parent shaping, and egress LLQ/CBWFQ scheduling.',
    tags: ['SD-WAN', 'QoS', 'Catalyst 8000', 'HQoS', 'Shaping', 'Forwarding Class'],
    overview: 'On Cisco Catalyst SD-WAN **cEdge (IOS-XE / C8000)**, QoS operates in two decoupled stages: (1) **Centralized Data Policy** classifies traffic by app/prefix/DSCP and maps it into an abstract **forwarding-class** (`voice`, `critical`, `default`, `bulk`), optionally rewriting DSCP; and (2) **Localized QoS Policy** on each transport WAN interface binds those forwarding classes to physical **queues, bandwidth %, LLQ priority, RED/WRED, and parent egress shapers**.',
    keyConcepts: [
      { term: 'Two-Stage QoS Separation', detail: 'Separating **classification** (centralized policy, uniform globally) from **scheduling** (localized WAN interface template, tailored per link speed) allows one global business classification policy to drive 10 Mbps LTE branches, 200 Mbps DIA sites, and 10 Gbps DC hubs cleanly.' },
      { term: 'Hierarchical QoS (HQoS Parent Shaper)', detail: 'Carrier Ethernet and broadband handoffs deliver 1G/10G physical clocks over lower contracted CIRs (e.g., 100 Mbps). A **parent shaper** (`bandwidth`/`shaping-rate` set to 90–95% of CIR) forces congestion onto the **cEdge router buffers** instead of the ISP blind policer—where your child LLQ/CBWFQ policy actually works!' },
      { term: 'Forwarding Class -> Queue Binding (`qos-map`)', detail: 'Each forwarding class maps to a hardware queue (`queue 0`–`queue 7`). **Queue 0** is implicitly reserved for **control-plane / BFD / OMP traffic** (`CS6`/DSCP 48) on Catalyst SD-WAN—never overwrite or starve it.' }
    ],
    architectureDetails: [
      { term: 'Packet Order of Operations (Egress WAN)', title: 'Packet Order of Operations (Egress WAN)', detail: 'Ingress LAN packet -> Centralized Data Policy (classify -> `forwarding-class` + DSCP remark) -> Overlay IPsec Encap (inner DSCP copied to outer IP header) -> Egress Transport Interface **HQoS parent shaper -> child LLQ/CBWFQ queues -> wire**. Shaping on the *physical/sub-interface* sees all encrypted tunnels uniformly.' },
      { term: 'Accounting for IPsec/NAT-T Encapsulation Overhead', title: 'Accounting for IPsec/NAT-T Encapsulation Overhead', detail: 'IPsec ESP + outer IP + optional NAT-T UDP adds ~56–73 bytes per packet (more on small G.711/G.729 VoIP packets!). Shaper values set at `100%` of carrier CIR silently exceed CIR once outer headers are counted, triggering ISP tail-drop policing. Always reserve **5–10% headroom** (or configure `adjust-bytes` overhead compensation where supported).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Applying a mis-sized `shaping-rate` (e.g., typing `10000` kbps instead of `100000` kbps = 10× throttle) immediately starves the branch link and drops BFD sessions if Queue 0 control headroom is crushed. Always validate units (`kbps` vs `bps`) inside SD-WAN Manager localized policy templates before push.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Detaching the localized `qos-map` and `shaping-rate` from the transport WAN VPN0 interface template restores default best-effort FIFO/FQ scheduling immediately without tearing down IPsec/OMP tunnels. Keep a pre-change template backup in SD-WAN Manager.' }
    ],
    cliConfigs: [
      {
        title: 'Localized QoS Map & HQoS Shaper on cEdge (Simulated evidence)',
        label: 'Localized QoS Map & HQoS Shaper on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
class-map match-any QOS_VOICE_EF
 match qos-group 1
class-map match-any QOS_ERP_AF31
 match qos-group 2
class-map match-any QOS_SCAVENGER_CS1
 match qos-group 3
!
policy-map PM_WAN_CHILD_QOS
 class QOS_VOICE_EF
  priority percent 20
 class QOS_ERP_AF31
  bandwidth remaining percent 40
  random-detect dscp-based
 class QOS_SCAVENGER_CS1
  bandwidth remaining percent 5
 class class-default
  bandwidth remaining percent 35
!
policy-map PM_WAN_PARENT_100M
 class class-default
  shape average 95000000
   service-policy PM_WAN_CHILD_QOS`
      },
      {
        title: 'Verifying Queue Drops, Shaper Rate & Buffer Counters (Simulated evidence)',
        label: 'Verifying Queue Drops, Shaper Rate & Buffer Counters (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show policy-map interface GigabitEthernet0/0/0 | include Class-map|offered|drop|shape
show sdwan policy from-vsmart | section forwarding-class
show platform hardware qfp active feature qos interface GigabitEthernet0/0/0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show policy-map interface` confirms `shape average 95000000` active on the 100 Mbps WAN link, `QOS_VOICE_EF` matches with `0` drops under load, and `QOS_SCAVENGER_CS1` absorbs congestion drops first.',
    troubleshooting: [
      {
        symptom: 'Voice sounds choppy during big file uploads despite QoS policy applied on the cEdge WAN interface',
        causes: ['Parent `shape average` is missing or set equal to/above the carrier CIR, so congestion happens inside the **ISP policer** instead of cEdge.', 'Centralized data policy fails to assign voice packets to the `voice` forwarding class / `qos-group`.'],
        resolution: ['Set parent `shape average` to 90–95% of true carrier upload CIR to pull the queue point onto the cEdge.', 'Check `show policy-map interface` packet counters in `QOS_VOICE_EF`; if zero packets match, fix the centralized `forwarding-class` classification rule.']
      },
      {
        symptom: 'BFD/OMP control flaps appear only when the branch hits 100% upload utilization',
        causes: ['Control/Queue 0 traffic (`CS6`/DSCP 48) is not protected inside the QoS schedule or shares `class-default`.', 'Over-subscribed `priority percent` starves non-priority queues during bursts.'],
        resolution: ['Verify Catalyst SD-WAN reserves Queue 0 (`qos-group 0` / CS6) with guaranteed bandwidth and never competes against bulk uploads.', 'Cap LLQ `priority` allocations safely (typically ≤25–35% total of shaped rate).']
      }
    ],
    interviewQA: [
      { q: 'Why does QoS fail completely on a 1 Gbps Ethernet port capped at a 100 Mbps ISP CIR if you skip parent shaping?', a: 'B1-B2: Because the router thinks it has 1 Gbps free, so it never queues packets—it just blasts them into the ISP where they get dropped randomly. Senior Detail: Child LLQ/CBWFQ scheduling only activates **during congestion**. Without an HQoS parent shaper at 90–95% of CIR, the bottleneck stays inside the ISP policer, which ignores your internal queue policy and drops VoIP and ERP alongside bulk backups.', difficulty: 'Senior' },
      { q: 'Why does Catalyst SD-WAN split QoS into centralized `forwarding-class` and localized `qos-map`?', a: 'B1-B2: So you define *which apps are important* once globally, and handle *link speeds* locally on each router. Senior Detail: A single centralized data policy classifies ERP/voice/bulk into abstract forwarding classes identically across 1,000 sites. Localized interface policies then tailor shaping rates and queue percentages to each site’s physical circuit bandwidth without duplicating app rules.', difficulty: 'Senior' },
      { q: 'Why must parent shaping include 5–10% headroom below contracted CIR on SD-WAN links?', a: 'B1-B2: Because IPsec encryption headers make packets bigger on the wire than the original user data. Senior Detail: IPsec ESP + outer IP + optional NAT-T UDP adds ~56–73 bytes per packet (representing >30% overhead on small G.729 VoIP frames). Shaping at 90–95% of CIR keeps outer wire-rate traffic safely beneath the carrier policer.', difficulty: 'Principal' },
      { q: 'What is special about `queue 0` in Catalyst SD-WAN QoS architecture?', a: 'B1-B2: It is reserved for router control traffic like BFD and routing updates so they never get starved. Senior Detail: Control-plane traffic (DTLS/TLS to vSmart/vManage/vBond, OMP, BFD) uses Queue 0 (`CS6`). Overwriting or starving Queue 0 causes control-plane timeouts and false WAN blackouts during normal data bursts.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Building a Two-Stage HQoS Profile for a 100 Mbps DIA Branch',
      objectives: ['Map centralized forwarding classes to localized IOS-XE `qos-group` queues', 'Validate parent shaping math including IPsec overhead'],
      steps: [
        'Define 4 forwarding classes (`CONTROL`, `VOICE`, `ERP`, `SCAVENGER`) in centralized policy.',
        'Compute exact `shape average` rate for a 100 Mbps CIR link leaving 7% headroom for IPsec/NAT-T overhead.',
        'Verify expected `show policy-map interface` counters under a simulated bulk upload + live voice stream.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN QoS Configuration Guide (IOS-XE 17)', url: REFS.sdwanQos },
      { label: 'Cisco Catalyst SD-WAN Design Guide (QoS Section)', url: REFS.sdwanCvd }
    ]
  });

  // =========================================================================
  // 8. Enterprise 4/6/8-Queue Model: LLQ, CBWFQ & Scavenger
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-qos-llq-cbwfq-design',
    title: 'Enterprise 4/6/8-Queue Model: LLQ for Voice, CBWFQ for ERP/SCADA & Scavenger',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Select and size an RFC 4594-aligned 4-queue, 6-queue, or 8-queue enterprise WAN QoS model with strict-priority LLQ for voice/control, CBWFQ guarantees for ERP/SCADA, and aggressive drop priority for Scavenger.',
    tags: ['SD-WAN', 'QoS', 'LLQ', 'CBWFQ', 'RFC 4594', 'SCADA', 'Scavenger'],
    overview: 'Not every enterprise needs 8 queues—and mis-sized 8-queue designs often starve critical ERP or misclassify apps in practice. Following **RFC 4594** and Cisco CVD guidance, choose **4-queue** for simple branches, **6-queue** for standard corporate sites with video/bulk, or **8-queue** for converged campuses/plants running **SCADA/OT control, Voice, Video, Signaling, Transactional ERP, Best-Effort, and Scavenger**.',
    keyConcepts: [
      { term: '4-Queue Baseline Model (Simple Branch)', detail: 'Includes: (1) **Control/Real-Time Voice** (`CS6`/`EF`, LLQ), (2) **Mission-Critical Data** (`AF31`/`AF21`, CBWFQ), (3) **Default/Best-Effort** (`DF`, CBWFQ), (4) **Scavenger/Bulk** (`CS1`, minimal %). Easy to operate, low misclassification risk.' },
      { term: '8-Queue Enterprise / OT Converged Model', detail: 'Separates **Network Control** (`CS6`), **VoIP** (`EF`, LLQ), **Interactive Video** (`AF41`), **Call Signaling** (`CS3`), **Transactional ERP / OT SCADA** (`AF31`/`AF21`), **Bulk Data** (`AF11`), **Best-Effort** (`DF`), and **Scavenger** (`CS1`). Matches hardware 8-queue schedulers on C8000/Cat9000.' },
      { term: 'LLQ Built-in Policer Rule', detail: 'In IOS-XE, `priority percent` (LLQ) acts as a **strict policer during congestion**—if voice bursts past its allocation while the link is full, excess packets are **dropped**, NOT borrowed from other queues. Size LLQ cleanly using actual concurrent call count + codec math.' }
    ],
    architectureDetails: [
      { term: 'Carrier MPLS Queue Collapse Alignment', title: 'Carrier MPLS Queue Collapse Alignment', detail: 'If your MPLS carrier only sells a **3- or 4-CoS** contract (e.g., Real-Time, Business, Default), running an 8-queue model locally still helps at the branch egress—just map multiple internal AF queues predictably onto the carrier’s paid CoS buckets so no traffic accidentally drops into default.' },
      { term: 'OT / SCADA Low-Latency Guarantee', title: 'OT / SCADA Low-Latency Guarantee', detail: 'Manufacturing PLCs and SCADA polling (Modbus TCP, EtherNet/IP, IEC-104) are tiny packets requiring **deterministic loss-free delivery**, not high bandwidth. Give OT control a dedicated **AF31/CS3 CBWFQ queue** (e.g., 10–15% guaranteed) separate from office bulk/ERP file transfers.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never put **interactive video** (`AF41`) in the **same strict-priority LLQ queue as voice (`EF`)** on low-speed branches (<20 Mbps). Video I-frame bursts instantly consume the LLQ token bucket and clip concurrent VoIP audio packets.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When migrating from 4-queue to 8-queue models, keep centralized `forwarding-class` names backward compatible and transition localized interface templates site-wave by site-wave. Revert to the 4-queue `qos-map` template if queue starvation or unexpected drops appear.' }
    ],
    cliConfigs: [
      {
        title: 'Enterprise 8-Queue RFC 4594 Allocation Table (Simulated evidence)',
        label: 'Enterprise 8-Queue RFC 4594 Allocation Table (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Recommended 8-Queue WAN Budget (Sum = 100% of shaped bandwidth)
! Q0: Network Control (CS6)       -> bandwidth remaining percent 5  (SD-WAN reserved)
! Q1: Voice (EF - LLQ)            -> priority percent 15
! Q2: Interactive Video (AF41)    -> bandwidth remaining percent 20 (WRED enabled)
! Q3: Call Signaling (CS3)        -> bandwidth remaining percent 5
! Q4: Transactional ERP/OT (AF31) -> bandwidth remaining percent 25 (WRED enabled)
! Q5: Bulk Data (AF11)            -> bandwidth remaining percent 10
! Q6: Default / Best-Effort (DF)  -> bandwidth remaining percent 15
! Q7: Scavenger (CS1)             -> bandwidth remaining percent 5`
      },
      {
        title: 'Scavenger / Bulk Protection & WRED Config (Simulated evidence)',
        label: 'Scavenger / Bulk Protection & WRED Config (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy-map PM_ENT_8Q_CHILD
 class CM_VOICE_EF
  priority percent 15
 class CM_VIDEO_AF41
  bandwidth remaining percent 20
  random-detect dscp-based
 class CM_ERP_OT_AF31
  bandwidth remaining percent 25
  random-detect dscp-based
 class CM_SCAVENGER_CS1
  bandwidth remaining percent 5
 class class-default
  bandwidth remaining percent 35`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Total priority + CBWFQ allocations stay cleanly within 100% of parent shaper rate, `random-detect dscp-based` mitigates TCP global synchronization on AF classes, and Scavenger (`CS1`) is capped at 5% during congestion.',
    troubleshooting: [
      {
        symptom: 'Audio drops intermittently on a 10 Mbps branch during Webex/Teams screen sharing',
        causes: ['Interactive Video (`AF41`) was mistakenly placed inside the same LLQ priority queue as Voice (`EF`).', 'Large video keyframe bursts hit the LLQ policer and discard voice packets.'],
        resolution: ['Move `AF41` video to a dedicated **CBWFQ queue** (`bandwidth remaining percent 20` with WRED) instead of strict LLQ.', 'Reserve LLQ strictly for small, constant-bitrate Voice (`EF`) packets.']
      },
      {
        symptom: 'Windows Updates / software patches degrade ERP response times during business hours',
        causes: ['Patch traffic enters `class-default` (`DF`) and shares bandwidth evenly with untagged ERP flows.', 'No Scavenger (`CS1`) classification rule exists in the centralized data policy.'],
        resolution: ['Classify OS updates, cloud backups, and streaming media into `SCAVENGER` (`CS1`, `5%` CBWFQ).', 'Verify ERP flows match `AF31` (`25%` guaranteed) via `show policy-map interface`.']
      }
    ],
    interviewQA: [
      { q: 'Why should interactive video (`AF41`) NOT share the strict-priority LLQ queue with voice (`EF`) on small WAN links?', a: 'B1-B2: Because big video bursts fill up the priority lane and knock out small voice packets. Senior Detail: LLQ enforces an implicit policer during congestion. Video keyframes generate multi-packet bursts that exhaust the LLQ token bucket on <20 Mbps links, causing immediate drops to concurrent `EF` voice frames. Keeping video in its own CBWFQ queue isolates audio quality.', difficulty: 'Senior' },
      { q: 'What is the purpose of a `Scavenger` (`CS1`) queue if it still gets 5% bandwidth?', a: 'B1-B2: It keeps huge non-urgent downloads (like OS updates or backups) from slowing down real work, while still letting them finish when the link is quiet. Senior Detail: A 5% guaranteed minimum prevents total TCP starvation during sustained congestion, yet caps noisy bulk traffic so business-critical ERP, video, and voice stay fast. When the link is idle, Scavenger freely bursts up to 100%.', difficulty: 'Senior' },
      { q: 'When is a 4-queue WAN model actually better than an 8-queue model?', a: 'B1-B2: When the ISP only supports 3–4 classes or the team wants simpler operations with fewer classification mistakes. Senior Detail: Every extra queue adds policy mapping, DSCP trust, and troubleshooting overhead. Standard retail/remote branches without OT/SCADA or strict video separation perform identically with a clean 4-queue model (Control/Voice, Critical Data, Default, Scavenger).', difficulty: 'Principal' },
      { q: 'Why do OT/SCADA control flows get a dedicated CBWFQ queue instead of sharing Best-Effort?', a: 'B1-B2: Because tiny plant control commands need reliable delivery even when office traffic floods the link. Senior Detail: PLC heartbeats and Modbus/IEC-104 polling consume tiny kbps but trigger costly production line stops if dropped or delayed behind office file transfers. Isolating OT into `AF31`/`CS3` guarantees deterministic delivery.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Mapping an 8-Queue Enterprise Policy to a 4-CoS MPLS Carrier',
      objectives: ['Design RFC 4594 queue percentages summing to 100%', 'Define clean carrier CoS collapsing rules without dropping ERP into Default'],
      steps: [
        'Write an 8-queue bandwidth allocation table for a manufacturing branch with Voice, Video, ERP, SCADA, Default, and Scavenger.',
        'Map all 8 internal queues cleanly onto a 4-CoS MPLS contract (`RT`, `Business-High`, `Business-Low`, `Default`).',
        'Calculate maximum LLQ bytes-per-second allowed on a 20 Mbps link with `priority percent 15`.'
      ]
    },
    references: [
      { label: 'RFC 4594 — Configuration Guidelines for DiffServ Service Classes', url: REFS.rfc4594 },
      { label: 'Cisco Catalyst SD-WAN QoS Configuration Guide', url: REFS.sdwanQos }
    ]
  });

  // =========================================================================
  // 9. Adaptive QoS & Per-Tunnel QoS
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-qos-adaptive-tunnel-qos',
    title: 'Adaptive QoS & Per-Tunnel QoS: Protecting Bandwidth During ISP Congestion',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Deploy Per-Tunnel QoS on high-speed SD-WAN hubs to prevent large spokes from starving small spokes, and evaluate Adaptive QoS for variable-bandwidth DIA, LTE/5G, and satellite links.',
    tags: ['SD-WAN', 'Adaptive QoS', 'Per-Tunnel QoS', 'Hub-and-Spoke', 'LTE', 'DIA'],
    overview: 'Standard interface QoS protects a **branch uploading to the WAN**, but fails on **regional hubs downloading to 200 branches** of wildly different speeds (1 Gbps HQ vs 10 Mbps LTE retail!). **Per-Tunnel QoS** instantiates individual HQoS shapers *per spoke tunnel* on the hub, while **Adaptive QoS** dynamically scales down the egress shaper when BFD/probe loss proves a shared DIA or cellular link’s real available capacity has dropped below nominal CIR.',
    keyConcepts: [
      { term: 'Hub-to-Spoke Speed Mismatch Problem', detail: 'A hub with a 10 Gbps port sending traffic to a 20 Mbps spoke blasts bursts at 10 Gbps unless shaped per tunnel. Without **Per-Tunnel QoS**, the hub overruns the spoke’s ISP download policer—dropping voice packets *before* they even reach the branch router.' },
      { term: 'Per-Tunnel QoS (DMVPN/SD-WAN NHRP/IPsec Scaling)', detail: 'Each spoke advertises its contracted **downstream bandwidth** (`bandwidth-downstream`) to the hub. The hub creates a dynamic parent shaper per spoke tunnel (bounded by platform QFP HQoS scale limits) so slow branches never get drowned by bursty hub transfers.' },
      { term: 'Adaptive QoS (Dynamic Shaper Throttling)', detail: 'Broadband cable, LTE/5G, and satellite links offer *variable* throughput. **Adaptive QoS** monitors BFD/data loss/latency and automatically steps the egress shaper rate **down** (toward a configured `min` floor) during ISP congestion—keeping LLQ voice alive—then gradually steps back **up** when clean.' }
    ],
    architectureDetails: [
      { term: 'Preventing Oversized Per-Tunnel QoS Scale Exhaustion', title: 'Preventing Oversized Per-Tunnel QoS Scale Exhaustion', detail: 'Every per-tunnel QoS instance consumes **hardware HQoS schedulers/queues** on the hub Catalyst 8500/8300 QFP. Validate exact platform per-tunnel scale (e.g., hundreds vs thousands of tunnels) before enabling globally—large hubs may group sites into tiered regional hubs to stay within QFP queue budgets.' },
      { term: 'Adaptive QoS Floor/Ceiling Tuning', title: 'Adaptive QoS Floor/Ceiling Tuning', detail: 'Configure realistic `range-min` (e.g., 30% of nominal speed) and `range-max` (nominal CIR) on Adaptive QoS interfaces. Setting `range-min` too low (e.g., 1 Mbps) lets transient ISP spikes crush throughput for all corporate users; setting `range-max` too high delays congestion detection.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **not** combine static manual parent shapers and uncoordinated Adaptive QoS loops on the same shared broadband transport where multiple branches share one physical uplink—competing control loops can chase the same loss event. Validate platform software support matrix before enabling Adaptive QoS on IOS-XE 17.x.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If hub CPU or QFP queue allocation spikes after enabling Per-Tunnel QoS, remove `per-tunnel-qos` from the hub transport interface template to immediately collapse back to a single interface-level HQoS policy while preserving all tunnels.' }
    ],
    cliConfigs: [
      {
        title: 'Spoke Downstream Bandwidth & Hub Per-Tunnel QoS (Simulated evidence)',
        label: 'Spoke Downstream Bandwidth & Hub Per-Tunnel QoS (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300/8500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On Spoke WAN interface (advertises downstream cap to Hub):
interface GigabitEthernet0/0/1
 bandwidth downstream 20000
! On Hub WAN interface (enables dynamic per-tunnel shapers):
interface TenGigabitEthernet0/0/0
 sdwan tunnel-interface
  bandwidth-downstream 1000000
! Verify active per-tunnel QoS instances & QFP queue usage:
show sdwan tunnel statistics
show policy-map interface Tunnel100001 | include shape|drop`
      },
      {
        title: 'Adaptive QoS Verification on Variable DIA / LTE Link (Simulated evidence)',
        label: 'Adaptive QoS Verification on Variable DIA / LTE Link (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8200) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan qos adaptive summary
show sdwan app-route stats local-color biz-internet
! Example simulated output:
! Interface Gi0/0/0: Nominal 100 Mbps | Current Adapted Rate: 62 Mbps | Floor: 30 Mbps
! Reason: Sustained loss > 2% detected; stepping down to protect EF Voice`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Hub `show policy-map interface` confirms per-spoke shaping matching `20000 kbps`, and branch `show sdwan qos adaptive summary` reflects dynamic rate adaptation (`62 Mbps`) during simulated ISP congestion.',
    troubleshooting: [
      {
        symptom: 'Spoke branch experiences heavy inbound VoIP drops whenever DC pushes file transfers, even though branch upload is idle',
        causes: ['No Per-Tunnel QoS configured on the hub; hub bursts at 10G into a 20 Mbps spoke ISP downstream policer.', 'Spoke `bandwidth downstream` attribute is missing or inaccurate.'],
        resolution: ['Enable **Per-Tunnel QoS** on the hub WAN interface and configure exact `bandwidth downstream` on spoke tunnel templates.', 'Verify spoke-specific shaper rate on the hub via `show policy-map interface`.']
      },
      {
        symptom: 'Adaptive QoS keeps a branch pinned at its minimum floor rate long after ISP congestion clears',
        causes: ['Step-up recovery interval is conservative or unrelated remote-site loss feeds the same detection loop.', 'Floor/ceiling thresholds misaligned with typical LTE/DIA baseline loss.'],
        resolution: ['Inspect `show sdwan qos adaptive summary` and check remote-peer loss stats to confirm whether congestion is local or remote.', 'Tune Adaptive QoS loss thresholds and floor/ceiling values for the specific transport tier.']
      }
    ],
    interviewQA: [
      { q: 'Why does standard branch QoS fail to protect *inbound* VoIP calls during a big DC file download?', a: 'B1-B2: Because the branch router cannot reorder packets after the ISP already dropped them on the way in. Senior Detail: Once congestion happens at the ISP peering/aggregation router feeding the branch downstream pipe, the branch cEdge receives already-dropped VoIP frames. **Per-Tunnel QoS** on the *sending* hub shapes each spoke tunnel before packets ever enter the ISP.', difficulty: 'Senior' },
      { q: 'How does Adaptive QoS solve variable-bandwidth links like LTE/5G or shared cable broadband?', a: 'B1-B2: It automatically slows down the router’s sending limit when the internet gets crowded so voice calls still get through. Senior Detail: Static shapers require a fixed known CIR. Adaptive QoS dynamically lowers the egress shaper rate toward a configured floor when loss/latency signals congestion—moving the queue point back onto cEdge so LLQ stays effective—then slowly steps back up as conditions improve.', difficulty: 'Principal' },
      { q: 'What hardware constraint limits Per-Tunnel QoS at massive hub scale?', a: 'B1-B2: Hubs only have a fixed number of hardware queue slots for separate tunnel shapers. Senior Detail: Each dynamic per-tunnel HQoS policy allocates QFP scheduler/queue resources on Catalyst 8300/8500 platforms. Exceeding hardware queue limits blocks new tunnel policies or degrades throughput, requiring hub sharding/regionalization.', difficulty: 'Principal' },
      { q: 'What is the risk of setting the Adaptive QoS minimum floor too low?', a: 'B1-B2: A short internet hiccup can accidentally choke the whole branch down to a tiny crawl. Senior Detail: Setting `range-min` to e.g. 5% of nominal speed allows transient microbursts or remote-peer drops to throttle all business traffic harshly. Always size `range-min` to at least support peak voice + core ERP concurrency (typically 25–40%).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Hub Per-Tunnel QoS & Adaptive Floor Sizing',
      objectives: ['Calculate per-spoke downstream shaper budgets on a dual-hub DC', 'Define Adaptive QoS floor/ceiling parameters for shared cable broadband'],
      steps: [
        'Model a 1 Gbps hub feeding 50 spokes: 30 × 20 Mbps, 15 × 50 Mbps, and 5 × 100 Mbps. Identify oversubscription ratio.',
        'Specify exact `bandwidth downstream` values and confirm QFP scale headroom for the hub platform.',
        'Set `range-min` and `range-max` for a 100/20 Mbps variable cable branch hosting 10 concurrent G.711 voice calls.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN QoS Configuration Guide (Per-Tunnel & Adaptive QoS)', url: REFS.sdwanQos },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd }
    ]
  });

  // =========================================================================
  // 10. DSCP Marking & Inner-to-Outer Header Copy
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-qos-dscp-outer-copy',
    title: 'DSCP Marking & Inner-to-Outer Header Copy: Preserving QoS Across MPLS & IPsec',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Configure RFC 2983 DiffServ tunneling behavior (`to-outer` DSCP copy, rewrite, and bleaching rules) across MPLS and Internet IPsec overlays so underlay providers honor application priority without leaking unauthorized markings.',
    tags: ['SD-WAN', 'DSCP', 'RFC 2983', 'IPsec', 'MPLS', 'Outer Header', 'QoS'],
    overview: 'When Catalyst SD-WAN encapsulates a user packet inside an **IPsec/GRE tunnel**, the physical WAN ISP only reads the **outer IP header DSCP**—it is completely blind to the encrypted inner packet! By default, cEdge copies the inner DSCP to the outer header (**uniform mode**), preserving `EF`/`AF31` across private MPLS—whereas public Internet providers often **bleach (reset to `0`/DF)** outer DSCP anyway.',
    keyConcepts: [
      { term: 'Inner-to-Outer DSCP Copy (RFC 2983 Uniform vs Pipe)', detail: '**Uniform mode** copies the inner IP header DSCP directly onto the outer IPsec header at encap (preserving end-to-end markings across cooperative MPLS). **Pipe mode** stamps a fixed/remapped outer DSCP (e.g., mapping `AF31` + `AF21` -> carrier `AF21` queue) while keeping the inner corporate DSCP untouched.' },
      { term: 'MPLS Carrier Remarking & Trust Boundaries', detail: 'Most MPLS carriers police strictly per CoS contract (e.g., if `EF` exceeds contracted RT %, the carrier **drops** or remarks to `DF`). Always remark/sanitize untrusted LAN markings at the branch edge before copying to outer headers.' },
      { term: 'ECN Preservation (RFC 6040)', detail: 'Separate from the 6-bit DSCP field, the 2-bit **ECN** field handles explicit congestion notification. Modern IOS-XE tunnels preserve/copy ECN bits per RFC 6040 without breaking DiffServ classification.' }
    ],
    architectureDetails: [
      { term: 'Private MPLS vs Public DIA Outer DSCP Behavior', title: 'Private MPLS vs Public DIA Outer DSCP Behavior', detail: 'On **private MPLS**, outer DSCP (`EF`, `AF41`, `AF31`, `CS6`) actively selects carrier core queues and protects voice end-to-end. On **public Internet (DIA)**, transit ISPs ignore or **zero out (`DSCP 0`)** outer headers at peering borders—so your **branch egress HQoS + hub Per-Tunnel QoS** carry the real QoS burden, while inner DSCP remains intact inside IPsec for campus/DC handover.' },
      { term: 'Preventing Unauthorized Endpoint EF Spoofing', title: 'Preventing Unauthorized Endpoint EF Spoofing', detail: 'Never blindly trust ingress DSCP from user PCs or unmanaged IoT ports. A rogue app or torrent client marking packets `EF` (`46`) will steal LLQ voice bandwidth across the entire WAN! Enforce **campus access-edge trust boundaries** and re-mark traffic centrally via SD-WAN data policy.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing outer DSCP rewrite (`dscp` action in data policy or `qos-rewrite`) on an MPLS link without checking the carrier CoS contract can accidentally move business traffic into a **strictly policed or unsupported carrier class**, causing sudden drops across all branches.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Verify inner/outer DSCP values with a quick conditional `packet-trace` or SPAN capture before and after modifying rewrite rules. Roll back the centralized data policy `set dscp` action if MPLS carrier drop counters spike.' }
    ],
    cliConfigs: [
      {
        title: 'Centralized Data Policy: DSCP Rewrite & Forwarding-Class (Simulated evidence)',
        label: 'Centralized Data Policy: DSCP Rewrite & Forwarding-Class (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Controller (vSmart Policy) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 data-policy DP_QOS_DSCP_MARKING
  vpn-list VPN_CORP
   sequence 10
    match
     app-list APP_VOICE
    action accept
     set
      forwarding-class VOICE
      dscp 46
   sequence 20
    match
     app-list APP_ERP
    action accept
     set
      forwarding-class CRITICAL
      dscp 26
   sequence 30
    match
     app-list APP_BULK
    action accept
     set
      forwarding-class SCAVENGER
      dscp 8
   default-action accept`
      },
      {
        title: 'Verifying Inner vs Outer DSCP on IPsec Encapsulation (Simulated evidence)',
        label: 'Verifying Inner vs Outer DSCP on IPsec Encapsulation (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan policy from-vsmart | section data-policy
show platform hardware qfp active feature ipsec datapath drops
! Confirm outer DSCP copy using conditional packet capture on WAN interface:
monitor capture CAP_OUTER interface GigabitEthernet0/0/0 out match ipv4 any any
monitor capture CAP_OUTER limit packets 16
monitor capture CAP_OUTER start
! Check DSCP field on ESP outer IPv4 header: expect 0xB8 (DSCP 46 / EF) for voice`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Outer IPv4 headers of ESP-encrypted voice packets carry `DSCP 46 (EF / TOS 0xB8)` across the MPLS transport while bulk packets carry `DSCP 8 (CS1)`, matching the carrier CoS contract.',
    troubleshooting: [
      {
        symptom: 'MPLS carrier reports 0% traffic in the Real-Time (EF) queue despite corporate VoIP running heavily',
        causes: ['Outer DSCP rewrite/copy disabled (`dscp` bleached to `0`), or centralized data policy never matched voice flows.', 'Voice arrives at the branch untagged (`DSCP 0`) and is not remarked by SD-WAN policy.'],
        resolution: ['Verify centralized policy matches voice via `show sdwan policy from-vsmart` and applies `set dscp 46`.', 'Capture 16 outbound ESP packets on the MPLS interface to confirm outer TOS byte equals `0xB8` (`EF`).']
      },
      {
        symptom: 'Carrier MPLS drops legitimate ERP traffic after enabling inner-to-outer DSCP copy',
        causes: ['Endpoints send `AF41`/`EF`-tagged traffic that exceeds the carrier’s narrow Real-Time policer cap.', 'Untrusted LAN ports allowed rogue marking into outer carrier headers.'],
        resolution: ['Enforce DSCP policing/sanitization at the LAN access edge or SD-WAN ingress data policy.', 'Remap ERP/business apps to match the exact carrier-contracted AF queue (`AF21`/`AF31`).']
      }
    ],
    interviewQA: [
      { q: 'Why does an MPLS provider still need outer DSCP copied on IPsec-encrypted SD-WAN packets?', a: 'B1-B2: Because the ISP cannot read inside the encrypted tunnel, so it only looks at the outer packet header to prioritize voice. Senior Detail: IPsec ESP encrypts the original inner IP header and payload. Copying inner DSCP to the outer header (RFC 2983 uniform mode) lets MPLS core P/PE routers place voice (`EF`) and ERP (`AF31`) into contracted carrier queues end-to-end.', difficulty: 'Senior' },
      { q: 'What typically happens to outer DSCP markings when SD-WAN tunnels traverse the public Internet?', a: 'B1-B2: Most internet ISPs erase them back to zero. Senior Detail: Public Internet peering borders do not honor enterprise DiffServ SLAs and commonly bleach outer TOS/DSCP bits to `0` (`DF`). However, the **inner** DSCP stays completely intact inside IPsec—preserving QoS at your own branch egress, hub Per-Tunnel QoS, and destination DC campus.', difficulty: 'Senior' },
      { q: 'What happens if you trust user PC DSCP markings directly onto the WAN?', a: 'B1-B2: Any noisy app can pretend to be voice and steal priority bandwidth from real phone calls. Senior Detail: Rogue clients or misconfigured software can stamp `EF (46)` on bulk transfers, overflowing the LLQ policer and dropping legitimate VoIP across branches. Always enforce a strict trust boundary at the access switch and remark cleanly via SD-WAN policy.', difficulty: 'Principal' },
      { q: 'Explain RFC 2983 Uniform vs Pipe mode in an SD-WAN overlay.', a: 'B1-B2: Uniform copies the inner priority to the outside; Pipe stamps a chosen outer label while leaving the inside untouched. Senior Detail: Uniform preserves end-to-end DSCP seamlessly when carrier and enterprise classes align. Pipe mode decouples them—ideal when collapsing 8 internal corporate queues down to 3–4 carrier MPLS CoS classes without erasing original corporate markings at the far end.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Tracing Inner & Outer DSCP Across MPLS vs DIA Tunnels',
      objectives: ['Verify TOS byte hex conversions (`EF = 46 -> 0xB8`, `AF31 = 26 -> 0x68`, `CS1 = 8 -> 0x20`)', 'Design trust-boundary remarking rules preventing EF spoofing'],
      steps: [
        'Write a centralized data policy classifying Voice (`46`), Video (`34`), ERP (`26`), and Scavenger (`8`).',
        'Calculate expected outer IPv4 TOS byte hex values for each DSCP class (DSCP shifted left by 2 bits, assuming ECN=0).',
        'Document how each marking behaves inside private MPLS versus bleached public Internet.'
      ]
    },
    references: [
      { label: 'RFC 2474 — Definition of the Differentiated Services Field', url: REFS.rfc2474 },
      { label: 'RFC 2983 — Differentiated Services and Tunnels', url: REFS.rfc2983 },
      { label: 'RFC 6040 — Tunnelling of Explicit Congestion Notification', url: REFS.rfc6040 }
    ]
  });

  // =========================================================================
  // 11. WAN Capacity Planning: Burst Absorption, Codec Overhead & Hub Ratios
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-qos-calc-oversubscription',
    title: 'WAN Capacity Planning: Burst Absorption, Codec Overhead & Hub Aggregation Ratios',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Perform exact WAN bandwidth math covering G.711/G.729/Opus IPsec packetization overhead, LLQ budget sizing, microburst absorption, and regional hub oversubscription ratios.',
    tags: ['SD-WAN', 'Capacity Planning', 'Codec Math', 'Oversubscription', 'IPsec Overhead', 'Hub'],
    overview: 'QoS never **creates** bandwidth—it only decides *who waits or drops first* when a link saturates. Principal architects calculate **exact wire-rate packet budgets** including Ethernet/L2, IPsec ESP, NAT-T, and codec headers before signing ISP contracts, preventing chronic voice drops and hub uplink meltdowns on Day 1.',
    keyConcepts: [
      { term: 'Voice Codec Wire-Rate Overhead (G.711 vs G.729)', detail: 'At 20 ms ptime (**50 PPS**): **G.711** (64 kbps payload) expands to **~87.2 kbps** on standard Ethernet, and **~110–116 kbps** inside SD-WAN **IPsec + NAT-T**! **G.729** (8 kbps payload) expands to **~50–56 kbps** inside IPsec—nearly **7× overhead** on the wire.' },
      { term: 'Hub Aggregation Oversubscription Ratio', detail: 'Adding 100 spokes × 50 Mbps = 5,000 Mbps of *nominal* spoke speed, but typical enterprise concurrency rarely peaks simultaneously. Common hub sizing targets **3:1 to 5:1 oversubscription** for office branches, **1:1 to 2:1** for DC/backup aggregation, always validated against real p95 peak metrics.' },
      { term: 'Microburst Absorption & Serialization Delay', detail: 'On legacy low-speed links (<5 Mbps), a single 1,500-byte MTU frame consumes significant transmission time (serialization delay: `12,000 bits / 1,000,000 bps = 12 ms` on 1 Mbps!), impacting voice jitter even when average utilization looks below 50%.' }
    ],
    architectureDetails: [
      { term: 'Safe LLQ Cap Rule (<= 33% of Shaper)', title: 'Safe LLQ Cap Rule (<= 33% of Shaper)', detail: 'Cisco best practice caps total strict-priority **LLQ (`EF`)** at **≤33%** of the shaped link rate so voice cannot starve TCP ACKs, routing, or ERP sessions during emergencies. Example: 20 concurrent G.711 IPsec calls = `20 × 116 kbps ≈ 2.32 Mbps` -> minimum link required ≈ `2.32 / 0.33 ≈ 7 Mbps` usable upload.' },
      { term: 'IPsec ESP + NAT-T Byte Budget Formula', title: 'IPsec ESP + NAT-T Byte Budget Formula', detail: 'Typical SD-WAN overhead per packet: Outer IPv4 (`20 B`) + NAT-T UDP (`8 B`) + ESP Header (`8 B`) + IV (`8–16 B`) + Padding/Trailer (`~2–15 B`) + ICV/Auth (`16 B`) ≈ **62–73 bytes** on top of the inner IP+UDP+RTP packet! High-PPS traffic (VoIP, Citrix, RDP) pays a steep percentage penalty.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Sizing hub circuits purely on **average 24-hour utilization** hides 9:00 AM login storms, backup windows, and failover events when a single surviving hub absorbs **2× normal load** (N+1 failure). Always model **N-1 hub failure capacity** before finalizing hub carrier orders.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain burstable carrier Ethernet CIR tiers or dual DIA offload paths so sudden capacity spikes (e.g., OS image rollouts or regional hub failover) can be relieved by steering non-critical bulk traffic locally via DIA or QoS Scavenger caps while carrier upgrades execute.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting Peak Throughput, Drops & PPS Load on Hub (Simulated evidence)',
        label: 'Inspecting Peak Throughput, Drops & PPS Load on Hub (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interfaces TenGigabitEthernet0/0/0 | include rate|drop|CRC
show sdwan tunnel statistics | include TX|RX|drop
show platform hardware qfp active datapath utilization summary
! Capacity planning check:
! Verify peak PPS and N-1 failure headroom remain < 70% CPU/QFP and < 80% CIR`
      },
      {
        title: 'Quick G.711 IPsec Call-Capacity Worksheet (Simulated evidence)',
        label: 'Quick G.711 IPsec Call-Capacity Worksheet (Simulated evidence)',
        platform: 'Architecture Calculation Reference — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! G.711 (20 ms = 50 PPS):
!   Payload: 160 B + RTP(12) + UDP(8) + IP(20) = 200 B inner IP
!   + IPsec ESP + NAT-T + Outer IP (~70 B)    = 270 B on IP WAN
!   + L2 Ethernet w/ VLAN (18 B + 4 B)        = 292 B * 8 * 50 PPS = 116.8 kbps/call
! Example: 30 concurrent calls = 30 * 116.8 kbps = 3.504 Mbps LLQ
! At 33% max LLQ rule: minimum shaped upload = 3.504 / 0.33 = 10.62 Mbps`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Hub utilization snapshots record p95 bits/sec, PPS, and QFP headroom; the G.711 worksheet shows exact `116.8 kbps/call` wire cost inside SD-WAN IPsec+NAT-T.',
    troubleshooting: [
      {
        symptom: 'Voice degrades during a hub failover event even though average daily utilization on the surviving hub is only 45%',
        causes: ['Surviving hub absorbed 100% of spokes (2× load = 90%+ peak utilization) during N-1 failure.', 'High-PPS IPsec overhead exceeded hub QFP crypto throughput rating before raw interface Mbps maxed out.'],
        resolution: ['Design dual-hub pairs so **each hub handles 100% peak load at ≤75% CIR and ≤70% crypto/QFP rating**.', 'Offload SaaS/Internet via local DIA to shrink unnecessary hub hairpin bandwidth.']
      },
      {
        symptom: 'Small branch link hits 100% utilization with only half the expected number of concurrent VoIP calls',
        causes: ['Capacity planner used raw codec payload (`64 kbps` G.711 or `8 kbps` G.729) without IP/UDP/RTP/ESP/NAT-T overhead.', 'Packetization interval changed from `20 ms` to `10 ms`, doubling PPS and header tax.'],
        resolution: ['Recalculate using `~116 kbps` (G.711) or `~56 kbps` (G.729) per IPsec call at `20 ms` ptime.', 'Upgrade branch CIR or enforce CAC (Call Admission Control) + lower-rate codec only if required.']
      }
    ],
    interviewQA: [
      { q: 'Why does a 64 kbps G.711 phone call consume ~116 kbps inside an SD-WAN IPsec tunnel?', a: 'B1-B2: Because every tiny voice packet gets wrapped in multiple routing, voice, and encryption headers. Senior Detail: At 20 ms ptime (50 PPS), 160 bytes of voice payload gain RTP/UDP/IP (40 B) + IPsec ESP/NAT-T/outer IP (~70 B) + L2 Ethernet (~22 B) ≈ 292 bytes × 8 × 50 = **116.8 kbps** per call direction.', difficulty: 'Senior' },
      { q: 'What is Cisco’s rule of thumb for maximum LLQ priority bandwidth on a WAN circuit?', a: 'B1-B2: Keep priority voice bandwidth at or below one-third (33%) of the link speed. Senior Detail: Capping LLQ at ≤33% prevents voice traffic spikes from starving TCP ACKs, routing protocols, and critical ERP transactions during congestion. Going above 33% requires explicit architectural sign-off and Call Admission Control.', difficulty: 'Senior' },
      { q: 'Why must regional SD-WAN hubs be sized for N-1 failure instead of average utilization?', a: 'B1-B2: Because if one hub goes offline, the other hub immediately has to carry everyone’s traffic at once. Senior Detail: Dual hubs running at 45% each hit 90%+ instantly on single-hub loss—and IPsec crypto PPS or QFP limits can trip *before* the physical port hits 100%. Size each hub for ≤75% peak load under N-1 failure.', difficulty: 'Principal' },
      { q: 'Why do high-PPS flows hurt SD-WAN routers harder than bulk 1500-byte file transfers at the same Mbps?', a: 'B1-B2: Because handling lots of tiny packets takes far more router CPU and crypto work than a few big ones. Senior Detail: IPsec encapsulation, policy lookup, NBAR2, and NAT-T cost scales primarily **per packet (PPS)**, not per byte. Always check both Mbps *and* PPS/IMIX crypto ratings in Catalyst 8000 datasheets.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Complete Bandwidth & Hub Sizing Model for 120 Branches',
      objectives: ['Compute G.711 vs G.729 IPsec wire rates', 'Calculate N-1 surviving hub Mbps and PPS requirements'],
      steps: [
        'Calculate required branch upload CIR for 15 concurrent G.711 IPsec calls honoring the 33% LLQ rule + ERP/burst headroom.',
        'Compute aggregate hub bandwidth for 120 branches (mean 25 Mbps each) using a 4:1 oversubscription ratio.',
        'Validate N-1 failure headroom if one of two regional hubs loses power during 9:00 AM peak.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (Scaling & Performance)', url: REFS.sdwanCvd },
      { label: 'Cisco Catalyst SD-WAN QoS Configuration Guide', url: REFS.sdwanQos }
    ]
  });

  // =========================================================================
  // 12. AppQoE Deep Dive: TCP Opt, DRE, LZ, FEC & Packet Duplication
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-appqoe-tcp-dre-fec',
    title: 'AppQoE Deep Dive: TCP Optimization, DRE, LZ Compression, FEC & Packet Duplication',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Select and tune Cisco Catalyst SD-WAN AppQoE features—TCP Optimization, DRE, LZ Compression, Forward Error Correction (FEC), and Packet Duplication—matching each mechanism to the right traffic type and memory budget.',
    tags: ['SD-WAN', 'AppQoE', 'TCP Optimization', 'DRE', 'LZ', 'FEC', 'Packet Duplication'],
    overview: 'AAR steers traffic onto the *best* path, but what if **no** path is clean? **AppQoE** improves application throughput directly over imperfect WAN links: **TCP Optimization** accelerates high-RTT bulk transfers via local proxy ACKs/BBR/window scaling, **DRE + LZ** deduplicate and compress redundant unencrypted payloads, **FEC** recovers random packet loss via parity packets, and **Packet Duplication** sends live clones across two transports for ultra-critical low-bitrate flows.',
    keyConcepts: [
      { term: 'TCP Optimization (Local Proxy ACK + BBR)', detail: 'Splits an end-to-end TCP connection into 3 segments (`client <-> branch cEdge <-> hub cEdge <-> server`). By sending immediate local ACKs and tuning large receive windows / BBR congestion control, throughput climbs dramatically on high-latency WAN links (e.g., 80–250 ms RTT).' },
      { term: 'DRE & LZ Compression (Unencrypted Only)', detail: '**Data Redundancy Elimination (DRE)** caches byte chunks on local disk/SSD/RAM and replaces repeats with tiny pointers; **LZ** performs inline lossless compression. **Major caveat:** TLS 1.2/1.3 and encrypted traffic have high entropy—DRE/LZ yield **~0% gain** on encrypted payloads without SSL decryption!' },
      { term: 'FEC (Parity) vs Packet Duplication (100% Overhead)', detail: '**FEC Adaptive / Always** sends 1 extra parity packet per N data packets (e.g., 20–25% overhead) to rebuild single lost packets without retransmission. **Packet Duplication** clones **every** packet simultaneously onto two distinct colors (**+100% bandwidth overhead**)—reserved strictly for tiny mission-critical voice/SCADA flows.' }
    ],
    architectureDetails: [
      { term: 'Platform RAM / SSD / Service-Node Requirements', title: 'Platform RAM / SSD / Service-Node Requirements', detail: 'TCP Opt, DRE, and SSL Proxy require significant **DRAM and SSD storage** on Catalyst 8300/8200 (or an external AppQoE service node at large hubs). Basic **FEC** and **Packet Duplication** run directly inside the IOS-XE dataplane with far lower memory cost.' },
      { term: 'Choosing FEC Adaptive vs Always vs Duplication', title: 'Choosing FEC Adaptive vs Always vs Duplication', detail: 'Use **FEC Adaptive** for general voice/video on variable DIA links (triggers parity only when loss exceeds threshold, typically 1–2%, saving bandwidth when clean). Use **FEC Always** only on chronically lossy satellite/LTE links. Reserve **Packet Duplication** strictly for **low-bitrate, zero-tolerance flows** (executive voice, financial ticker, OT SCADA control) across **two independent transports**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling **Packet Duplication** on bulk file transfers or HD video **doubles** WAN bandwidth consumption instantly and can trigger self-inflicted congestion across both circuits simultaneously. Never apply duplication to `class-default` or unverified broad prefix lists!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Because AppQoE policies are activated via centralized data policy sequences, disable `loss-correction` or `tcp-optimization` in the targeted sequence and push via vSmart to revert instantly to standard IPsec forwarding without dropping BGP/OMP sessions.' }
    ],
    cliConfigs: [
      {
        title: 'Centralized Policy: FEC Adaptive & Packet Duplication (Simulated evidence)',
        label: 'Centralized Policy: FEC Adaptive & Packet Duplication (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Controller (vSmart Policy) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 data-policy DP_APPQOE_LOSS_RECOVERY
  vpn-list VPN_CORP
   sequence 10
    match
     app-list APP_OT_SCADA
    action accept
     loss-protection packet-duplication
   sequence 20
    match
     app-list APP_VOICE_VIDEO
    action accept
     loss-protection fec-adaptive
   default-action accept`
      },
      {
        title: 'AppQoE TCP Opt, DRE & FEC Status Verification (Simulated evidence)',
        label: 'AppQoE TCP Opt, DRE & FEC Status Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan appqoe summary
show sdwan appqoe tcpopt status
show sdwan appqoe dre status
show sdwan policy access-list-counters
! Check FEC / Duplication recovery stats:
show sdwan tunnel statistics | include fec|dup`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan appqoe summary` confirms TCP Opt/DRE healthy on equipped platforms, `loss-protection packet-duplication` matches only low-bitrate OT/SCADA flows, and `fec-adaptive` activates dynamically during simulated packet loss.',
    troubleshooting: [
      {
        symptom: 'DRE/LZ compression ratios stay near 0–5% despite large corporate file transfers',
        causes: ['Traffic is encrypted end-to-end (HTTPS/TLS 1.3, SMB3 encryption, SSH) creating pseudo-random ciphertext that cannot compress.', 'No SSL proxy decryption enabled on the AppQoE pipeline.'],
        resolution: ['Verify protocol mix via `show sdwan appqoe dre status` and NBAR top-talkers.', 'Focus on **TCP Optimization** (which accelerates encrypted flows too!) rather than expecting DRE savings on TLS traffic.']
      },
      {
        symptom: 'Enabling Packet Duplication caused both MPLS and DIA links to congest simultaneously',
        causes: ['Broad `match` rule accidentally duplicated bulk TCP/video flows instead of tiny voice/SCADA packets.', 'Total duplicated Mbps exceeded secondary link CIR.'],
        resolution: ['Narrow `loss-protection packet-duplication` strictly to low-bitrate `APP_OT_SCADA` or executive VoIP subnets.', 'Move general voice/video to `fec-adaptive` (far lower overhead).']
      }
    ],
    interviewQA: [
      { q: 'Why do DRE and LZ compression deliver almost zero savings on modern TLS 1.3 traffic?', a: 'B1-B2: Because encryption scrambles data into random-looking bytes that cannot be shrunk or matched. Senior Detail: Deduplication (DRE) and LZ compression require repeating plaintext patterns. Encrypted TLS/SSH/SMB3 traffic has near-maximum entropy, producing ~0% compression unless TLS proxy decryption runs first. **TCP Optimization**, however, still works on encrypted TLS because it only optimizes L4 transport headers/ACKs.', difficulty: 'Senior' },
      { q: 'Compare FEC Adaptive vs Packet Duplication in terms of bandwidth overhead and best use case.', a: 'B1-B2: FEC adds small repair packets only when needed; duplication sends a full copy of every packet over two links at once. Senior Detail: **FEC Adaptive** adds ~20–25% parity overhead only during active loss to rebuild occasional drops—great for general voice/video. **Packet Duplication** doubles bandwidth (+100% overhead) across two distinct transports—reserved strictly for ultra-critical, low-bitrate flows like OT SCADA or exec voice.', difficulty: 'Senior' },
      { q: 'How does TCP Optimization speed up file transfers on a 180 ms WAN link?', a: 'B1-B2: The local router answers TCP receipts quickly and manages big sliding windows so transfers do not stall waiting for far-away ACKs. Senior Detail: TCP throughput is limited by window size / RTT (bandwidth-delay product) and slow-start loss backoff. By proxying TCP locally at both edges and running optimized congestion control across the tunnel, AppQoE keeps the pipe filled even across high-latency links.', difficulty: 'Principal' },
      { q: 'Why can enabling Packet Duplication on HD video cause an outage?', a: 'B1-B2: Because doubling a huge video stream can instantly fill up both WAN circuits. Senior Detail: Packet Duplication sends 2× wire packets across distinct colors. Applying it to high-bitrate video or bulk transfers wastes scarce backup CIR (especially LTE) and can induce self-inflicted brownouts across both links simultaneously.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Selecting the Right AppQoE Feature Matrix per Traffic Class',
      objectives: ['Match TCP Opt, DRE/LZ, FEC Adaptive, and Packet Duplication accurately to 5 enterprise workloads', 'Compute worst-case bandwidth overhead'],
      steps: [
        'Classify: (a) PLC/Modbus control, (b) Webex/Teams HD video, (c) encrypted HTTPS SaaS, (d) unencrypted SMB archive, (e) corporate VoIP.',
        'Assign the optimal AppQoE mechanism (or none) to each workload and justify the RAM/bandwidth tradeoff.',
        'Calculate total Mbps overhead for 20 G.711 calls under FEC (25% parity) vs Packet Duplication (100% clone).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN AppQoE Configuration Guide', url: REFS.sdwanAppqoe },
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (FEC / Duplication)', url: REFS.sdwanPolicies }
    ]
  });

  // =========================================================================
  // 13. Mitigating Packet Loss Over LTE/5G & Satellite Links
  // =========================================================================
  addTopic(cisco, CAT, SUB_AAR_QOS, {
    id: 'sdwan5d1-appqoe-lossy-satellite-lte',
    title: 'Mitigating Packet Loss Over LTE/5G & Satellite Links: FEC Tuning & Memory Limits',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Tune SD-WAN AppQoE, MTU/MSS, BFD timers, and FEC parity ratios specifically for high-latency geostationary (GEO) satellite, LEO (Starlink-class), and lossy cellular LTE/5G branch sites while respecting branch memory limits.',
    tags: ['SD-WAN', 'LTE', '5G', 'Satellite', 'GEO', 'LEO', 'FEC', 'MTU', 'TCP MSS'],
    overview: 'Rural plants, vessels, oil rigs, and pop-up retail sites rely on **LTE/5G** and **satellite (GEO ~600 ms RTT, LEO ~30–60 ms RTT)**. Default enterprise SD-WAN settings fail miserably here: aggressive BFD kills tunnels during harmless fades, unoptimized TCP collapses to <1 Mbps over 600 ms GEO delay, and oversized MTUs fragment inside cellular CGNAT.',
    keyConcepts: [
      { term: 'GEO vs LEO Satellite Physics', detail: '**GEO satellite** links have **550–700 ms RTT**—making TCP Opt essential and voice SLA `<= 150 ms` impossible. **LEO satellite** links drop RTT to **25–60 ms** but exhibit periodic **handover jitter bursts** every ~15 seconds, requiring smoothed BFD/AAR polling.' },
      { term: 'MTU / TCP MSS Clamping for Cellular & IPsec', detail: 'Many LTE/5G carriers lower physical underlay MTU to **1420–1460 bytes**. Adding SD-WAN IPsec + NAT-T overhead leaves safe inner payload MTU near **1350–1380 bytes**—set `ip tcp adjust-mss 1320` (or lower per tested path MTU) to stop silent fragmentation drops.' },
      { term: 'Branch Memory & Metered Data Caps', detail: 'Compact branch routers (e.g., C1111/C8200L/IR1800) have limited DRAM for DRE caches and FEC reorder buffers. Combined with metered cellular bills, always **exclude non-essential bulk traffic** and cap FEC parity bursts to prevent surprise overages.' }
    ],
    architectureDetails: [
      { term: 'FEC Block Size & Delay Tradeoff', title: 'FEC Block Size & Delay Tradeoff', detail: 'Smaller FEC blocks (`4 data : 1 parity` = **25% overhead**) recover bursts faster with lower reorder buffer delay for real-time voice, while larger blocks (`10 data : 1 parity` = **10% overhead**) conserve metered cellular bytes at the cost of weaker burst recovery.' },
      { term: 'BFD Color Tuning for Wireless & Satellite', title: 'BFD Color Tuning for Wireless & Satellite', detail: 'Use dedicated SD-WAN colors (`lte`, `5g`, `private1` for sat) with relaxed BFD timers: e.g., **LTE/5G** `hello 3000 ms, mult 5` (15 s dead); **GEO Satellite** `hello 5000 ms, mult 6` (30 s dead). Never apply `mpls` timers globally.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'On metered LTE/5G SIM plans, enabling **FEC Always** or **Packet Duplication** burns **25–100% extra billable cellular data** 24/7 even when the link is clean! Always default to `fec-adaptive` on metered circuits and enforce strict `restrict` / AAR policies keeping backups off cellular.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain a dedicated `TEMPLATE_CELLULAR_SAT` device template group so experimental FEC/MSS/BFD tweaks affect only pilot remote sites. Keep `ip tcp adjust-mss` conservative (`1320`–`1360`) and revert `fec-always` to `fec-adaptive` immediately if monthly carrier data alerts fire.' }
    ],
    cliConfigs: [
      {
        title: 'Hardened LTE / Satellite Interface MTU, MSS & BFD (Simulated evidence)',
        label: 'Hardened LTE / Satellite Interface MTU, MSS & BFD (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8200 / IR1800) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface Cellular0/2/0
 ip mtu 1420
 ip tcp adjust-mss 1320
!
sdwan
 bfd
  color lte
   hello-interval 3000
   multiplier 5
  color private1
   ! GEO Satellite transport
   hello-interval 5000
   multiplier 6
  app-route poll-interval 60000
  app-route multiplier 4`
      },
      {
        title: 'Monitoring Cellular Signal, Drops & FEC Usage (Simulated evidence)',
        label: 'Monitoring Cellular Signal, Drops & FEC Usage (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (IR1800) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show cellular 0/2/0 radio
show sdwan bfd sessions | include lte|private1
show sdwan tunnel statistics | include fec|loss|rx|tx
show processes memory sorted | head 10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Cellular0/2/0` clamps TCP MSS to `1320` preventing PMTU blackholes, BFD survives brief RF fades (`15 s` dead timer), and `fec-adaptive` protects voice only during real packet loss without wasting metered cellular quota.',
    troubleshooting: [
      {
        symptom: 'Small pings and SSH work over LTE SD-WAN, but HTTPS pages and ERP forms hang indefinitely',
        causes: ['Classic **MTU / PMTUD blackhole**: cellular carrier drops DF packets larger than `1420` bytes and ICMP Fragmentation Needed is blocked.', 'Missing `ip tcp adjust-mss` clamping inside the IPsec tunnel interface.'],
        resolution: ['Test exact path MTU with `ping <peer> size 1400 df-bit` stepping down until clean.', 'Apply `ip mtu 1420` (or measured value) and `ip tcp adjust-mss 1320` on the transport/tunnel interface.']
      },
      {
        symptom: 'Remote site hits 100% of its monthly 50 GB LTE data cap in 8 days after enabling AppQoE',
        causes: ['`fec-always` or `packet-duplication` enabled on metered LTE, adding continuous 25–100% overhead.', 'Unrestricted cloud updates/backups failed over onto LTE during a primary DIA outage.'],
        resolution: ['Switch metered LTE traffic from `fec-always` to `fec-adaptive` and disable duplication for non-SCADA flows.', 'Block bulk/OS-update classes from traversing `color lte` using AAR `strict` or data policy drop rules.']
      }
    ],
    interviewQA: [
      { q: 'Why do HTTPS pages hang on an LTE SD-WAN branch even when pings work fine?', a: 'B1-B2: Because big web packets get silently dropped when they exceed the smaller cellular size limit after encryption is added. Senior Detail: Many LTE/5G carriers lower underlay MTU to ~1420–1460 bytes. Adding IPsec+NAT-T pushes full 1500-byte TCP segments over the limit; when ICMP Type 3 Code 4 (Frag Needed) is blocked, PMTUD fails silently. Setting `ip tcp adjust-mss 1320` fixes it cleanly.', difficulty: 'Senior' },
      { q: 'How do GEO and LEO satellite links differ for SD-WAN AAR and TCP design?', a: 'B1-B2: Old high-orbit satellites are very slow (600 ms+ delay), while low-orbit satellites are fast but briefly blip when switching satellites. Senior Detail: GEO satellite links require **TCP Optimization** to overcome the massive bandwidth-delay product and relaxed 30-second BFD dead timers. LEO links (25–60 ms RTT) work well with standard apps but need smoothed AAR polling to absorb brief beam/satellite handovers without false path flips.', difficulty: 'Principal' },
      { q: 'Why should you avoid `fec-always` on metered cellular SIM plans?', a: 'B1-B2: Because it sends extra repair packets all day long even when the link is fine, burning your paid data cap. Senior Detail: `fec-always` adds continuous 20–25%+ overhead on every matched flow 24/7. On metered LTE/5G branches, `fec-adaptive` activates parity *only* when real loss crosses the trigger threshold, protecting voice while saving cellular spend.', difficulty: 'Senior' },
      { q: 'Why do compact branch routers need extra care with AppQoE features?', a: 'B1-B2: Small routers have less memory, so big caches and reorder buffers can run them out of RAM. Senior Detail: Features like DRE disk/RAM deduplication, SSL proxy, and large FEC reorder buffers consume significant memory and CPU. Always verify platform DRAM/SSD prerequisites in Cisco datasheets before pushing AppQoE policies to C1111/IR1800/C8200L tiers.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Sizing MTU/MSS, BFD & Data-Cap Guardrails for an LTE/Satellite Site',
      objectives: ['Calculate safe inner TCP MSS over a 1420-byte cellular MTU + IPsec NAT-T', 'Estimate monthly metered data overhead of FEC Always vs Adaptive'],
      steps: [
        'Subtract Outer IP (20 B) + NAT-T UDP (8 B) + IPsec ESP (~36–44 B) + Inner IP/TCP (40 B) from 1420 B to derive safe `adjust-mss`.',
        'Calculate extra GB/month consumed by `fec-always` (25%) on a branch transferring 40 GB/month over LTE.',
        'Draft an AAR/data policy protecting a 25 GB/month LTE plan from Windows Updates and bulk replication.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN AppQoE Configuration Guide (FEC)', url: REFS.sdwanAppqoe },
      { label: 'Cisco Catalyst SD-WAN System & Interfaces Guide (MTU / BFD)', url: REFS.sdwanSys }
    ]
  });

  // =========================================================================
  // 14. Direct Internet Access (DIA): NAT Overload, Split Tunneling & DNS
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-dia-architecture',
    title: 'Direct Internet Access (DIA): NAT Overload, Split Tunneling & DNS Considerations',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect Direct Internet Access (DIA) on Catalyst SD-WAN cEdge covering VPN0 NAT Overload (PAT), selective split tunneling via data policy vs service-VPN `0.0.0.0/0` NAT route, and geo-optimal DNS resolution.',
    tags: ['SD-WAN', 'DIA', 'NAT Overload', 'Split Tunneling', 'DNS', 'VPN 0', 'SaaS'],
    overview: 'Backhauling Microsoft 365, Zoom, and YouTube traffic from 200 global branches to a central Data Center wastes expensive MPLS bandwidth and adds 80–200 ms of latency. **Direct Internet Access (DIA)** breaks Internet-bound flows straight out of the branch **VPN 0** transport interface using **NAT Overload (PAT)**—but requires careful split tunneling, return-route symmetry, **local DNS**, and inline security controls.',
    keyConcepts: [
      { term: 'NAT Route (`0.0.0.0/0` -> `nat`) vs Centralized Data Policy DIA', detail: 'A **service-VPN NAT route** (`ip route 0.0.0.0 0.0.0.0 nat`) sends *all* non-corporate Internet traffic out local DIA (full local breakout, common with Guest/IoT or SIG). A **Centralized Data Policy (`nat use-vpn 0`)** enables **selective split tunneling**—sending only trusted SaaS/web apps (M365, Webex) out DIA while backhauling everything else to DC/hub.' },
      { term: 'Why Local DNS Breaks or Fixes SaaS Latency', detail: 'CDNs (Microsoft, Akamai, Cloudflare) return the **closest server IP based on the DNS resolver’s source IP**! If a Warsaw branch resolves `outlook.office365.com` via a Chicago DC DNS server, DNS hands back a US server—destroying the whole latency benefit of local Warsaw DIA. Use **split DNS** or **local Umbrella/ISP DNS** for DIA domains.' },
      { term: 'NAT Port Block Allocation & Concurrency', detail: 'A single public IPv4 address provides **~64,000 ephemeral ports** shared across TCP/UDP. Heavy SaaS/browser concurrency (e.g., 500+ users behind one branch IP running Teams/M365) can approach PAT exhaustion unless NAT timeouts are tuned or a small public IP pool is configured.' }
    ],
    architectureDetails: [
      { term: 'Fallback to Centralized DC When DIA Fails', title: 'Fallback to Centralized DC When DIA Fails', detail: 'Configure **`fallback`** in the centralized DIA data policy (`nat use-vpn 0` with `fallback`) or a higher-AD backup default route learned via OMP from the DC hub. When the branch DIA circuit drops, SaaS traffic automatically hairpins back through MPLS to the central hub instead of blackholing!' },
      { term: 'Protecting RFC 1918 Private Prefixes from NAT Leak', title: 'Protecting RFC 1918 Private Prefixes from NAT Leak', detail: 'Always ensure corporate RFC 1918 prefixes (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) match **more-specific OMP routes** (or sit above the DIA data-policy sequence) so internal traffic **never** leaks onto public VPN 0 NAT if a branch temporarily loses a spoke-to-hub prefix.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never expose a corporate service VPN directly to the Internet via DIA **without** Zone-Based Firewall (`ZBFW`), SIG/SSE tunneling, or UTD inspection. Raw `nat` overload alone is **not** a full enterprise security boundary against outbound C2, malware downloads, or DNS tunneling.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If selective DIA causes SaaS authentication failures (e.g., IP-allowlisted corporate portals expecting the DC egress IP!), quickly exempt the destination prefix/domain in a higher centralized policy sequence—forcing it back over the DC hub IP—without touching physical VPN 0 NAT.' }
    ],
    cliConfigs: [
      {
        title: 'cEdge VPN 0 DIA NAT Interface & Service-VPN Fallback Route (Simulated evidence)',
        label: 'cEdge VPN 0 DIA NAT Interface & Service-VPN Fallback Route (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface GigabitEthernet0/0/0
 description WAN-DIA-ISP-1 (RFC 5737)
 ip address 198.51.100.2 255.255.255.252
 ip nat outside
!
ip nat inside source list NAT_DIA_ACL interface GigabitEthernet0/0/0 overload
ip nat route vrf 10 0.0.0.0 0.0.0.0 global
! Optional centralized selective DIA policy excerpt (vSmart):
! sequence 10: match app-list APP_M365 -> action accept { nat use-vpn 0; fallback }`
      },
      {
        title: 'DIA NAT Translations, Drops & Split-Tunnel Verification (Simulated evidence)',
        label: 'DIA NAT Translations, Drops & Split-Tunnel Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip nat statistics
show ip nat translations | count
show ip route vrf 10 0.0.0.0
show sdwan policy from-vsmart | section nat`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip nat statistics` shows active dynamic overload translations on `GigabitEthernet0/0/0`, `show ip route vrf 10 0.0.0.0` points to `global`/NAT, and SaaS traffic exits locally with automatic DC fallback if DIA drops.',
    troubleshooting: [
      {
        symptom: 'Local DIA is enabled for M365, yet users still hit distant US Microsoft servers with 180 ms RTT',
        causes: ['Branch endpoints send DNS queries over MPLS to a central DC DNS server, which receives geographically distant CDN answers.', 'DNS resolver IP is not localized via split DNS or Umbrella/ISP forwarding.'],
        resolution: ['Configure **split DNS** forwarding public SaaS domains to local ISP/Umbrella resolvers while keeping internal AD domains (`*.corp.local`) on corporate DC DNS.', 'Verify resolved IP geolocation from a branch workstation with `nslookup outlook.office365.com`.']
      },
      {
        symptom: 'Partner SaaS portal blocks branch users with "403 Forbidden / Unauthorized IP" after enabling DIA',
        causes: ['Partner portal enforces an IP allowlist containing only the **central DC NAT IP**, rejecting the branch’s local ISP public IP.', 'Selective DIA rule matched broader HTTPS/web traffic than intended.'],
        resolution: ['Add a higher-priority sequence in centralized data policy routing that partner IP/domain via the **DC hub** (no `nat use-vpn 0`).', 'Audit all IP-allowlisted corporate apps before migrating branches to full DIA.']
      }
    ],
    interviewQA: [
      { q: 'Why does local DNS matter so much when deploying Direct Internet Access (DIA)?', a: 'B1-B2: Because cloud apps send you to the nearest data center based on where your DNS lookup came from. Senior Detail: Global CDNs (Microsoft 365, Akamai, Cloudflare) steer clients via GeoDNS. If a European branch sends DNS queries back to a US corporate DC, it gets US SaaS IPs—negating local DIA latency gains and adding cross-ocean RTT.', difficulty: 'Senior' },
      { q: 'Compare `ip nat route vrf 10 0.0.0.0 0.0.0.0 global` versus centralized data policy `nat use-vpn 0`.', a: 'B1-B2: The NAT route sends *all* internet traffic out locally; data policy lets you pick *specific apps* to break out locally. Senior Detail: Service-VPN NAT routes are ideal for Guest/IoT VPNs or full SIG-backed branches. Centralized data policy `nat use-vpn 0` enables **selective split tunneling** (e.g., M365/Webex direct while unknown web traffic backhauls to DC firewalls) with dynamic fallback control.', difficulty: 'Senior' },
      { q: 'What breaks immediately if you forget to audit IP-allowlisted apps before turning on DIA?', a: 'B1-B2: Apps that only trust your HQ public IP will suddenly lock out branch users. Senior Detail: Legacy banking portals, B2B SaaS tenants, and partner APIs frequently restrict access to known DC egress IPs. Migrating to DIA shifts egress to dozens of dynamic ISP IPs unless those destinations are explicitly exempted to backhaul via DC/SIG static egress IPs.', difficulty: 'Principal' },
      { q: 'Why is NAT Overload alone NOT considered sufficient branch security for DIA?', a: 'B1-B2: NAT only hides internal IP addresses—it does not inspect traffic for viruses, malicious sites, or hacking attempts. Senior Detail: NAT blocks unsolicited inbound connections but permits **any outbound flow** on port 80/443/53 without threat inspection. Production corporate DIA must pair with stateful **ZBFW**, **UTD IPS/URLF**, or a cloud **SIG/SSE** stack (Cisco Secure Access / Umbrella / Zscaler).', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Designing Selective DIA Split Tunneling with Safe Fallback',
      objectives: ['Separate corporate RFC 1918, allowlisted B2B apps, and local M365 DIA cleanly', 'Validate DNS resolution localization'],
      steps: [
        'Write a 4-sequence centralized policy handling (1) RFC 1918 overlay, (2) IP-allowlisted partner DC hairpin, (3) M365/Webex local DIA + fallback, (4) default DC exit.',
        'Specify split-DNS rules separating `*.corp.local` (DC DNS) from `*.office.com` (local DNS/SSE).',
        'Document NAT pool/timeout sizing for a 400-user branch behind a single public IPv4 address.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (DIA & NAT)', url: REFS.sdwanSec },
      { label: 'Cisco Catalyst SD-WAN Design Guide (Direct Internet Access)', url: REFS.sdwanCvd }
    ]
  });

  // =========================================================================
  // 15. Centralized DC Exit vs Local DIA vs Regional Hub Breakout
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-central-vs-dia-exit',
    title: 'Centralized DC Exit vs Local DIA vs Regional Hub Breakout: Security & Latency Trade-Offs',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Compare the three dominant SD-WAN Internet breakout topologies—Centralized DC Hairpin, Regional Hub Aggregation, and Local Branch DIA/SIG—across cost, latency, static egress IP compliance, and security inspection depth.',
    tags: ['SD-WAN', 'Breakout', 'DIA', 'Regional Hub', 'Centralized Exit', 'Architecture'],
    overview: 'Choosing *where* branch traffic hits the Internet is one of the highest-impact architectural decisions in any SD-WAN program. **Centralized DC Exit** maximizes inspection consistency at the cost of MPLS spend and trombone latency; **Local DIA** minimizes latency and WAN cost but pushes security to the edge or cloud SIG; **Regional Hub Breakout** strikes a middle ground for high-security regions.',
    keyConcepts: [
      { term: 'Centralized DC Exit (Classic Hairpin)', detail: 'All branches send `0.0.0.0/0` across SD-WAN to one/two central Data Center firewall stacks. Pros: single firewall policy, static egress IP, full TLS decryption hardware. Cons: massive WAN bandwidth waste, single-point congestion, poor SaaS latency for distant branches.' },
      { term: 'Regional Hub Breakout (Tiered Aggregation)', detail: 'Branches connect to a nearby **Regional Hub / Colocation POP** (e.g., Frankfurt, Virginia, Singapore) hosting high-end NGFWs and peering directly with cloud providers. Cuts trombone RTT while centralizing security hardware and static regional egress IPs.' },
      { term: 'Local DIA + Cloud SIG/SSE (Modern Target State)', detail: 'Trusted SaaS breaks out straight from branch VPN 0, while general/risky Internet tunnels straight to a nearby **Cloud SIG/SSE POP** (Cisco Secure Access, Umbrella, Zscaler). Delivers lowest latency, infinite cloud TLS inspection scale, and minimal branch router CPU load.' }
    ],
    architectureDetails: [
      { term: 'Hybrid Tiered Breakout Strategy', title: 'Hybrid Tiered Breakout Strategy', detail: 'Most global enterprises blend **all three**: (1) **Local DIA** for trusted Microsoft 365 / Webex / Zoom / OS CDN updates, (2) **Cloud SIG/SSE** for general user web/TLS inspection, and (3) **Central DC / Regional Hub** strictly for regulated partner APIs requiring static corporate egress IPs or legacy inline DLP.' },
      { term: 'Cost & Hardware Refresh Impact', title: 'Cost & Hardware Refresh Impact', detail: 'Centralized DC exit forces multi-million-dollar upgrades to DC NGFWs and core WAN pipes solely to inspect YouTube and Windows Updates. Local DIA + SIG shifts OpEx cleanly to cloud-elastic POPs and lets branch routers run smaller, lower-cost C8200/C8300 SKUs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never shut down centralized DC Internet exits abruptly before migrating **static-IP allowlists, proxy PAC dependencies, and compliance logging (SIEM)** to the new Regional/SIG breakout. Losing SOC visibility during cutover creates severe audit findings.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Use **site-list waves** in centralized data policies to migrate 5% -> 20% -> 100% of branches to DIA/SIG while keeping the centralized DC `0.0.0.0/0` OMP route alive as both backup and instant rollback target.' }
    ],
    cliConfigs: [
      {
        title: 'Comparing OMP Default Route Injection for Hybrid Exit (Simulated evidence)',
        label: 'Comparing OMP Default Route Injection for Hybrid Exit (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify centralized DC default route remains learned in OMP as fallback:
show sdwan omp routes 0.0.0.0/0 detail
! Expected: Primary exit via Regional Hub (tloc pref 200), Backup via DC (tloc pref 100)
show sdwan service-sig summary
show ip route vrf 10 0.0.0.0`
      },
      {
        title: 'Multi-Tier Breakout Policy Structure (Simulated evidence)',
        label: 'Multi-Tier Breakout Policy Structure (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Controller (vSmart Policy) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 data-policy DP_HYBRID_EXIT_MODEL
  vpn-list VPN_CORP
   sequence 10
    match
     destination-data-prefix-list PFX_STATIC_IP_PARTNERS
    action accept
     set
      vpn 10
      tloc-list TL_CENTRAL_DC
   sequence 20
    match
     app-list APP_TRUSTED_SAAS
    action accept
     nat use-vpn 0
     fallback
   default-action accept`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp routes 0.0.0.0/0 detail` shows tiered `tloc pref` failover between Regional Hub and Central DC, while `APP_TRUSTED_SAAS` exits locally via VPN 0 NAT and partner allowlist traffic hairpins cleanly to DC.',
    comparisonTable: {
      title: 'SD-WAN Internet Breakout Architecture Comparison',
      headers: ['Criteria', 'Centralized DC Exit', 'Regional Hub Breakout', 'Local DIA + Cloud SIG/SSE'],
      rows: [
        ['SaaS User Latency', 'High (trombone RTT)', 'Low-Medium', 'Lowest (direct / nearest POP)'],
        ['MPLS / WAN Backhaul Cost', 'Very High', 'Medium', 'Lowest'],
        ['TLS Inspection Scale', 'DC Firewall hardware', 'Colo NGFW hardware', 'Elastic Cloud POPs'],
        ['Static Egress IP', 'Yes (1–2 DC IPs)', 'Yes (Regional IPs)', 'Optional (Dedicated SIG IP)'],
        ['Branch Router CPU Load', 'Low', 'Low', 'Low (if offloaded to SIG)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'EU users migrated to US-centralized exit complain of terrible Teams/M365 video quality',
        causes: ['Tromboning encrypted SaaS media across transatlantic MPLS adds 120–160 ms RTT and doubles WAN utilization.', 'No local DIA or regional hub breakout deployed for EU sites.'],
        resolution: ['Implement **local DIA** for trusted M365/Teams media (following Microsoft connectivity principles) or steer to a regional EU hub/SIG POP.', 'Validate latency improvement with branch path traces.']
      },
      {
        symptom: 'SOC team loses full outbound URL/proxy logs after a branch switches from DC Exit to bare Local DIA',
        causes: ['Traffic bypassed central DC proxies without onboarding the branch to UTD or Cloud SIG/SSE logging.', 'No SIEM forwarding configured from branch cEdge / SIG tenant.'],
        resolution: ['Route general non-SaaS Internet through **SIG/SSE** (or enable branch UTD/ZBFW) with automated cloud log export to SIEM.', 'Pause remaining DIA rollout waves until telemetry parity is confirmed.']
      }
    ],
    interviewQA: [
      { q: 'Why do global enterprises avoid pure Centralized DC Exit for Microsoft 365 and Zoom?', a: 'B1-B2: Sending cloud calls all the way back to a single headquarters makes them slow and wastes expensive WAN bandwidth. Senior Detail: Tromboning real-time SaaS adds 80–200 ms of unnecessary RTT, forces costly DC firewall TLS inspection refreshes, and consumes dual-direction MPLS/Internet capacity solely to reach cloud servers that sit meters away from the local ISP.', difficulty: 'Senior' },
      { q: 'When is Regional Hub Breakout still preferred over pure Local DIA?', a: 'B1-B2: When strict security rules or partner firewalls require traffic to exit from a few known regional offices with big security appliances. Senior Detail: Highly regulated finance/government/industrial networks needing dedicated inline DLP, custom NGFW stacks, or strict regional data residency often place Regional Hubs in colocation POPs near major cloud exchanges.', difficulty: 'Principal' },
      { q: 'How do you preserve a static egress IP if you move branches to Local DIA + Cloud SIG/SSE?', a: 'B1-B2: Keep special partner traffic going to HQ, or pay for a dedicated static IP inside your cloud security service. Senior Detail: Either exempt allowlisted partner prefixes via centralized data policy to hairpin through DC/Regional Hubs, or terminate dedicated static egress IPs inside Cisco Secure Access / Zscaler / Umbrella SIG tenants.', difficulty: 'Principal' },
      { q: 'What is the safest way to roll out a new Internet breakout model across 500 branches?', a: 'B1-B2: Move a small test group of sites first while keeping the old HQ path ready as a backup. Senior Detail: Scope changes by `site-list` waves (5% -> 20% -> 100%) using centralized policy, maintain the DC `0.0.0.0/0` OMP route with lower preference for instant fallback, and verify SIEM/SOC log parity before closing each wave.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Architecture Decision Record (ADR) — Breakout Selection for 3 Regions',
      objectives: ['Design a hybrid breakout matrix covering EMEA, Americas, and APAC branches', 'Quantify WAN savings from offloading 60% SaaS traffic locally'],
      steps: [
        'Calculate MPLS bandwidth reclaimed when a 50 Mbps branch offloads 30 Mbps of M365/Webex/CDN via local DIA.',
        'Map 4 traffic categories (M365, General Web, B2B Static-IP Partner, Internal ERP) to the optimal exit model.',
        'Document SOC logging parity checks required before approving Wave 1.'
      ]
    },
    references: [
      { label: 'Cisco SD-WAN SASE Architecture Design Guide (CVD)', url: REFS.sdwanSase },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd }
    ]
  });

  // =========================================================================
  // 16. Zone-Based Firewall (ZBFW) on cEdge
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-zbfw-vpn-zones',
    title: 'Zone-Based Firewall (ZBFW) on cEdge: Intra-VPN, Inter-VPN & DIA Inspection Design',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design stateful IOS-XE Zone-Based Firewall (ZBFW) policies on Catalyst SD-WAN cEdge protecting DIA egress, VPN-to-VPN isolation, and zone-pair traffic flows without breaking return sessions or control-plane traffic.',
    tags: ['SD-WAN', 'ZBFW', 'Stateful Firewall', 'Zone-Pair', 'VPN', 'DIA', 'cEdge'],
    overview: 'Whenever a cEdge enables **DIA** or routes traffic between **distinct service VPNs** (Corp, Guest, IoT, OT), IOS-XE **Zone-Based Firewall (ZBFW)** enforces stateful L3/L4 inspection directly inside the QFP forwarding plane. Understanding **zone-pair directionality**, **implicit deny**, and **the `self` zone** prevents accidental branch lockouts and silent control-plane outages.',
    keyConcepts: [
      { term: 'Zone Membership & Implicit Deny Rule', detail: 'In ZBFW, **every service VPN maps to a Security Zone** (e.g., `VPN 10 -> ZONE_CORP`, `VPN 20 -> ZONE_GUEST`, `VPN 0 -> ZONE_WAN_DIA`). By default, **two zones in different groups cannot pass traffic at all** unless an explicit **zone-pair** with `inspect` or `pass` policy exists. Interfaces *inside the same zone* communicate freely unless explicitly restricted.' },
      { term: 'Stateful `inspect` vs Stateless `pass`', detail: '**`inspect`** creates dynamic stateful session entries so return packets (e.g., TCP `SYN-ACK` from the Internet) are automatically allowed back into the branch without writing reverse ACLs. **`pass`** is unidirectional/stateless—requiring a matching reverse policy for return traffic.' },
      { term: 'The `self` Zone Special Behavior', detail: 'Traffic terminating **on the router itself** (SSH, SNMP, BFD, OMP, DTLS/TLS control connections, BGP) enters/exits the router’s **`self` zone**—it is **exempt** from normal `source -> destination` zone-pairs unless a policy explicitly targets `self`. Never block `self` accidentally!' }
    ],
    architectureDetails: [
      { term: 'DIA Protection Model (`ZONE_CORP -> ZONE_WAN`)', title: 'DIA Protection Model (`ZONE_CORP -> ZONE_WAN`)', detail: 'Create a unidirectional zone-pair `ZONE_CORP -> ZONE_WAN` with **`inspect`** for approved protocols (TCP/UDP/ICMP/DNS/HTTPS). Do **NOT** create a `ZONE_WAN -> ZONE_CORP` inspect/pass pair unless publishing an explicit static NAT DMZ server—ensuring all unsolicited inbound Internet scans drop cleanly.' },
      { term: 'Strict Inter-VPN Isolation (`CORP` vs `GUEST` vs `OT`)', title: 'Strict Inter-VPN Isolation (`CORP` vs `GUEST` vs `OT`)', detail: 'Assign each VRF/VPN to its own distinct zone. `ZONE_GUEST` gets **only** `ZONE_GUEST -> ZONE_WAN` (DIA Internet), **zero** zone-pairs to `ZONE_CORP` or `ZONE_OT`. This guarantees Guest Wi-Fi cannot pivot laterally into corporate/plant networks even if leaked routes exist.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Attaching a ZBFW policy to a **live VPN/interface** immediately drops any existing flow lacking an explicit zone-pair—and asymmetric routing across two ZBFW routers drops returning TCP `ACK` packets because the receiving router lacks the stateful session table! Audit all flows (NetFlow/cflowd) before activating `ZBFW` in production.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Stage ZBFW initially with **broad logging `inspect` rules** on a pilot branch, review hit/drop counters (`show policy-firewall stats zone-pair`), and tighten incrementally. If a critical app breaks, removing the localized Security Policy attachment from the device template restores non-firewalled routing immediately.' }
    ],
    cliConfigs: [
      {
        title: 'ZBFW Zone-Pair & Stateful Inspect Config on cEdge (Simulated evidence)',
        label: 'ZBFW Zone-Pair & Stateful Inspect Config on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
zone security ZONE_CORP_VPN10
zone security ZONE_GUEST_VPN20
zone security ZONE_WAN_VPN0
!
class-map type inspect match-any CM_DIA_PERMIT
 match protocol tcp
 match protocol udp
 match protocol icmp
!
policy-map type inspect PM_CORP_TO_WAN
 class type inspect CM_DIA_PERMIT
  inspect
 class class-default
  drop log
!
zone-pair security ZP_CORP_TO_WAN source ZONE_CORP_VPN10 destination ZONE_WAN_VPN0
 service-policy type inspect PM_CORP_TO_WAN`
      },
      {
        title: 'Verifying ZBFW Sessions, Drops & Zone-Pair Hits (Simulated evidence)',
        label: 'Verifying ZBFW Sessions, Drops & Zone-Pair Hits (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show policy-firewall stats zone-pair
show policy-firewall sessions platform all | include 10.20.10.
show policy-firewall drop-stats
show zone security`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show policy-firewall stats zone-pair` increments `inspect` packets on `ZP_CORP_TO_WAN`, `show policy-firewall sessions` displays stateful return entries, and unsolicited inbound Internet packets drop cleanly with zero zone-pair match.',
    troubleshooting: [
      {
        symptom: 'Outbound HTTPS works from branch PCs to Internet, but returns break intermittently on dual-DIA routers',
        causes: ['**Asymmetric routing** sends TCP `SYN` out Router-A (`ZP_CORP_TO_WAN` creates session on A) while return `SYN-ACK` enters Router-B (no stateful session -> dropped).', 'Missing `nat` / route symmetry per egress router.'],
        resolution: ['Ensure **each DIA NAT router owns its own public IP** so return traffic always comes back to the router that originated the flow.', 'Inspect `show policy-firewall drop-stats` for `Invalid TCP state / no session` counters.']
      },
      {
        symptom: 'After enabling ZBFW, corporate users in VPN 10 can reach Internet but suddenly lose access to DC servers in VPN 10',
        causes: ['VPN 10 interface and tunnel/overlay VPN 0 zone-pair were misaligned, causing overlay flows to be evaluated as `ZONE_CORP -> ZONE_WAN` without matching permitted protocols or intra-zone rules.', 'Overly narrow `CM_DIA_PERMIT` excluded non-TCP/UDP protocols (e.g., GRE/IPsec).'],
        resolution: ['Verify zone assignments with `show zone security` and confirm **overlay vs DIA** zone-pair separation in SD-WAN Manager Security Policy.', 'Audit `show policy-firewall drop-stats` and `logging | include FWP2`.']
      }
    ],
    interviewQA: [
      { q: 'What is the fundamental difference between `inspect` and `pass` inside IOS-XE ZBFW?', a: 'B1-B2: `inspect` remembers the connection so reply packets come back automatically; `pass` is one-way only. Senior Detail: `inspect` creates a dynamic stateful session entry in the QFP firewall table (tracking TCP flags/seq/timeouts) and permits matching return flows automatically. `pass` performs stateless one-way forwarding and requires an explicit mirror reverse zone-pair.', difficulty: 'Senior' },
      { q: 'Why does the ZBFW `self` zone exist and why is it risky to modify carelessly?', a: 'B1-B2: It represents traffic talking directly to the router itself, like management and routing sessions. Senior Detail: Control-plane protocols (DTLS/TLS to vSmart/vManage/vBond, BFD, OMP, BGP, SSH, SNMP) terminate in the `self` zone. Placing restrictive drop rules on `self` without permitting control ports immediately isolates the router from Catalyst SD-WAN management.', difficulty: 'Senior' },
      { q: 'Why does asymmetric routing break ZBFW even if both routers share identical firewall policies?', a: 'B1-B2: Because the second router never saw the original outgoing packet, so it thinks the reply is an attacker and drops it. Senior Detail: ZBFW session state is local to each cEdge unless explicitly synchronized (not typical on standalone branch edges). If TCP `SYN` leaves Router-A and `SYN-ACK` returns via Router-B, Router-B drops the flow as an invalid out-of-state TCP packet.', difficulty: 'Principal' },
      { q: 'How does assigning each service VPN its own ZBFW zone protect against accidental route leaks?', a: 'B1-B2: Even if a routing mistake connects Guest and Corporate networks, the firewall still blocks them by default. Senior Detail: ZBFW enforces **default-deny between distinct zones**. Isolating Guest (`VPN 20`), IoT (`VPN 30`), OT (`VPN 40`), and Corp (`VPN 10`) into separate zones ensures defense-in-depth—no inter-VPN packet crosses without an explicit audited zone-pair.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Designing a 4-Zone Branch ZBFW Policy Matrix',
      objectives: ['Map Corp, Guest, OT, and WAN DIA zones cleanly', 'Verify zero unintended lateral paths via zone-pair truth table'],
      steps: [
        'Draw a 4×4 matrix (`CORP`, `GUEST`, `OT`, `WAN_DIA`) marking each cell `ALLOW (inspect)`, `DENY`, or `N/A (intra-zone)`.',
        'Write IOS-XE ZBFW class-maps and `service-policy` stanzas for `CORP -> WAN_DIA` and `GUEST -> WAN_DIA`.',
        'List the exact 3 `show policy-firewall` commands used during post-cutover verification.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (ZBFW)', url: REFS.sdwanSec },
      { label: 'Cisco Catalyst SD-WAN Design Guide (Embedded Security)', url: REFS.sdwanCvd }
    ]
  });

  // =========================================================================
  // 17. Unified Threat Defense (UTD): Snort IPS, URLF, AMP & Resource Overhead
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-utd-ips-urlf',
    title: 'Unified Threat Defense (UTD): Snort IPS, URL Filtering, AMP & cEdge CPU/RAM Overhead',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Size, deploy, and operate containerized Unified Threat Defense (UTD) on Catalyst 8000 cEdge—balancing Snort IPS/IDS, URL Filtering, and AMP/Threat Grid inspection against DRAM, SSD, and throughput budgets.',
    tags: ['SD-WAN', 'UTD', 'Snort', 'IPS', 'URL Filtering', 'AMP', 'IOx', 'RAM'],
    overview: 'To secure DIA directly *inside* a branch router without buying a separate firewall appliance, Catalyst SD-WAN runs **Unified Threat Defense (UTD)** inside an **IOS-XE IOx container** powered by the **Snort IPS engine**, **URL Filtering (URLF)**, and **Advanced Malware Protection (AMP)**. While convenient for lean branches, UTD carries strict **DRAM/SSD hardware prerequisites** and reduces max router throughput significantly compared to pure IPsec forwarding.',
    keyConcepts: [
      { term: 'Service-Chained IOx Container Architecture', detail: 'Matched DIA packets leave the IOS-XE QFP dataplane, traverse an internal **VirtualPortGroup / BDI service chain** into the **UTD Snort Linux container**, undergo IPS/URLF/AMP inspection, and return to QFP to exit WAN NAT. Fail-open vs fail-close controls behavior if the container restarts.' },
      { term: 'Minimum Hardware Prerequisites (DRAM / Storage)', detail: 'UTD **cannot** run safely on tiny 4 GB branches with full signature sets. Typical production baselines require **>= 8 GB DRAM** (16 GB+ recommended for heavy TLS/IPS + AppQoE) and **bootflash/SSD storage** for Snort signature databases and logs. Always verify the exact C8200/C8300 UTD SKU matrix!' },
      { term: 'Snort Signature Profiles (Connectivity / Balanced / Security)', detail: '**`connectivity`** enables fewer high-confidence rules for max throughput; **`balanced`** suits most enterprise DIA; **`security`** turns on deep inspection at higher CPU/latency cost. Always start new branches in **IDS (detect)** mode before switching to **IPS (protection/drop)**.' }
    ],
    architectureDetails: [
      { term: 'UTD vs Cloud SIG/SSE Tradeoff Decision', title: 'UTD vs Cloud SIG/SSE Tradeoff Decision', detail: 'Small-to-medium sites (<250–500 Mbps DIA) with adequate C8300 DRAM can run **on-box UTD** cleanly for single-box simplicity. High-bandwidth branches (>1 Gbps DIA) or heavy **TLS decryption + CASB + DLP** demands should offload inspection to **Cloud SIG/SSE** instead of overloading router CPUs.' },
      { term: 'Fail-Open vs Fail-Close Policy Design', title: 'Fail-Open vs Fail-Close Policy Design', detail: 'If the UTD Snort container crashes or updates signatures, **`fail-open`** keeps branch Internet working uninspected (prioritizing uptime for retail/stores), whereas **`fail-close`** blocks all matched DIA traffic (prioritizing strict compliance for finance/regulated sites).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling **Snort IPS (`protection`) + TLS Proxy + URLF + AMP** simultaneously on an undersized branch router (e.g., C8200L / 4–8 GB DRAM) drives control CPU/memory over 90%, stalls signature updates, and cuts DIA throughput by **50–70%**. Always benchmark a pilot router before fleet rollout.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep signature updates staged in a maintenance ring. If false-positive IPS drops hit a business app, either switch UTD temporarily from **`protection` (IPS)** to **`detection` (IDS)** or exempt the specific Snort signature ID (`SID`) via SD-WAN Manager Security Policy.' }
    ],
    cliConfigs: [
      {
        title: 'Checking UTD IOx Container Health, Engine & Memory (Simulated evidence)',
        label: 'Checking UTD IOx Container Health, Engine & Memory (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show utd engine standard status
show utd engine standard statistics
show app-hosting list
show platform software status control-processor brief
! Expected: UTD Container RUNNING, Engine GREEN, Signatures Up-to-Date`
      },
      {
        title: 'Inspecting UTD Threat Drops, Signature Updates & Fail Mode (Simulated evidence)',
        label: 'Inspecting UTD Threat Drops, Signature Updates & Fail Mode (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show utd engine standard threat-inspection signature update status
show utd engine standard config | include fail|profile|mode
show sdwan security-app-info
! Review top alerts before moving from IDS (detection) to IPS (protection)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show utd engine standard status` reports `GREEN` with active Snort signature package, `show app-hosting list` shows the UTD container `RUNNING`, and control-plane memory retains >30% free headroom.',
    troubleshooting: [
      {
        symptom: 'UTD container stuck in `STOPPED` or `DOWN` after pushing security template to a branch router',
        causes: ['Insufficient **DRAM** or **bootflash/disk space** on the branch router model to extract the IOx UTD image.', 'IOx service disabled or mismatched IOS-XE vs UTD package version.'],
        resolution: ['Verify hardware requirements against `show memory statistics` and `dir bootflash:`.', 'Ensure the matching UTD container image is uploaded/hosted via SD-WAN Manager Software Repository and `iox` is enabled.']
      },
      {
        symptom: 'Legitimate SaaS web portal breaks immediately after switching UTD IPS from `detection` to `protection`',
        causes: ['False-positive Snort signature triggered on a modern web framework or API payload.', 'Missing local SID exception/allowlist entry.'],
        resolution: ['Check UTD threat events in SD-WAN Manager Security Monitor to capture the exact **SID (Signature ID)**.', 'Suppress/whitelist the verified false-positive SID or revert policy temporarily to `detection` while validating with SOC.']
      }
    ],
    interviewQA: [
      { q: 'How does Unified Threat Defense (UTD) run inside a Catalyst 8000 router without replacing IOS-XE forwarding?', a: 'B1-B2: It runs as a built-in Linux container inside the router, and only selected internet traffic gets sent through it for scanning. Senior Detail: UTD executes Snort IPS, URLF, and AMP inside an **IOx container** service-chained from the IOS-XE QFP dataplane via internal virtual interfaces. Non-inspected overlay/LAN packets bypass the container completely at line rate.', difficulty: 'Principal' },
      { q: 'Why should new UTD deployments always start in IDS (`detection`) mode before IPS (`protection`)?', a: 'B1-B2: So you can see what would get blocked without accidentally breaking real business apps on day one. Senior Detail: Snort signatures can produce false positives on custom ERP/SaaS traffic. Running `detection` mode for 1–2 weeks exposes noisy SIDs so engineers can tune exceptions safely before turning on inline packet drops.', difficulty: 'Senior' },
      { q: 'What is the difference between UTD `fail-open` and `fail-close`?', a: 'B1-B2: `fail-open` lets traffic keep flowing if the security engine crashes; `fail-close` blocks everything until security recovers. Senior Detail: Retail/hospitality sites prioritize availability (`fail-open`), whereas high-security financial/compliance sites forbid uninspected egress (`fail-close`). Always align this choice explicitly with business risk owners.', difficulty: 'Senior' },
      { q: 'When should an architect choose Cloud SIG/SSE instead of on-box UTD on cEdge?', a: 'B1-B2: When branch internet speeds are high or you need heavy SSL decryption, CASB, and DLP without buying bigger routers. Senior Detail: On-box UTD consumes substantial DRAM/CPU and cuts max throughput under TLS inspection. High-speed offices (>500 Mbps–1 Gbps DIA) and enterprises needing unified cloud DLP/SWG scale more predictably with Cisco Secure Access/Umbrella/Zscaler SIG.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: UTD Readiness Audit & IDS-to-IPS Cutover Plan',
      objectives: ['Validate router DRAM, storage, and IOx prerequisites', 'Draft a safe 14-day IDS-to-IPS tuning runbook'],
      steps: [
        'Compare a branch SKU with `8 GB DRAM` vs `16 GB DRAM` running IPsec + UTD IPS + URLF + AppQoE.',
        'Specify `fail-open` vs `fail-close` recommendations for a retail store versus a bank branch.',
        'Outline the exact CLI checks confirming UTD container health after an IOS-XE upgrade.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (UTD)', url: REFS.sdwanSec },
      { label: 'Cisco Catalyst SD-WAN Design Guide (Embedded Threat Defense)', url: REFS.sdwanCvd }
    ]
  });

  // =========================================================================
  // 18. TLS/SSL Decryption on Branch Routers
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-tls-ssl-decryption',
    title: 'TLS/SSL Decryption on Branch Routers: Cert Pinning, Performance & Compliance Risks',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Assess TLS/SSL Proxy inspection on Catalyst SD-WAN cEdge—handling enterprise root CA trust, certificate pinning bypass lists, privacy/GDPR exemptions, TLS 1.3 impact, and CPU/RAM sizing penalties.',
    tags: ['SD-WAN', 'TLS Decryption', 'SSL Proxy', 'Cert Pinning', 'GDPR', 'TLS 1.3', 'Security'],
    overview: 'Over **85–95% of enterprise Internet traffic is encrypted with HTTPS/TLS 1.3**. Without decryption, Snort IPS, AMP, and URL path filtering are blind to payloads inside TLS tunnels. Yet enabling **SSL Proxy / TLS Decryption** on branch routers introduces massive operational friction: **broken cert-pinned apps**, **root CA deployment**, **severe throughput drops**, and **GDPR/privacy compliance liabilities**.',
    keyConcepts: [
      { term: 'Man-in-the-Middle Re-Signing Trust Chain', detail: 'The router terminates the client’s TLS session, inspects plaintext via UTD, and opens a second TLS session to the real server—dynamically **re-signing the server cert using your Enterprise Sub-CA**. Every endpoint (laptop, mobile, IoT) must trust that root CA, or users hit scary red browser warnings!' },
      { term: 'Certificate Pinning Breakage', detail: 'Native clients (Microsoft 365 thick clients, Apple iOS services, banking apps, Slack/Zoom desktop updaters) **hard-code expected certificate fingerprints** and refuse re-signed proxy certs. You *must* maintain a **Do-Not-Decrypt (`undecryptable` / bypass) allowlist** for pinned SaaS and OS update domains.' },
      { term: 'Compliance & Privacy Exemptions (GDPR / HIPAA)', detail: 'Decrypting **healthcare, banking, personal HR, or legal** traffic violates privacy regulations (especially **GDPR** in the EU, works-council agreements, and HIPAA in the US). Always apply URL-category **Never-Decrypt** bypass rules for `Finance`, `Health`, `Government`, and `Personal` categories.' }
    ],
    architectureDetails: [
      { term: 'Branch SSL Proxy vs Cloud SIG TLS Inspection', title: 'Branch SSL Proxy vs Cloud SIG TLS Inspection', detail: 'On-box TLS decryption on cEdge requires **RSA/ECDSA crypto acceleration**, large DRAM, and constant maintenance of pinned bypass lists on every router. Offloading TLS decryption to **Cloud SIG/SSE (Cisco Secure Access / Zscaler)** centralizes CA management, scales horizontally, and keeps curated SaaS bypass lists automatically updated.' },
      { term: 'Failure Modes & Expired CA Outage Blast Radius', title: 'Failure Modes & Expired CA Outage Blast Radius', detail: 'If the branch router’s **Enterprise Sub-CA certificate expires** or loses clock sync (NTP drift!), **100% of decrypted HTTPS browsing breaks simultaneously** across the site. Automate CA expiration monitoring at 90/60/30 days and enforce redundant NTP.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy TLS decryption without **written Legal/HR/DPO sign-off** (especially in EU jurisdictions), verified **Enterprise CA trust** pushed via MDM/GPO to 100% of managed endpoints, and explicit **unmanaged Guest/BYOD exclusion** (Guest devices do not trust your corporate CA!).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep a single **global bypass toggle** in your SSL Proxy policy template (`action no-decrypt`). If an OS update or SaaS cert change triggers widespread pinning failures, add the failing SNI/domain to the `no-decrypt` list or revert the policy to metadata/SNI-only mode immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Checking SSL Proxy / TLS Decryption Status on cEdge (Simulated evidence)',
        label: 'Checking SSL Proxy / TLS Decryption Status on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sslproxy status
show sslproxy statistics | include Decrypted|Bypassed|Drop|Pinned
show crypto pki certificates | include Certificate|End Date
! Verify Sub-CA expiry date and confirm zero clock drift:
show ntp status`
      },
      {
        title: 'Recommended Bypass Category & Pinned-App Policy Excerpt (Simulated evidence)',
        label: 'Recommended Bypass Category & Pinned-App Policy Excerpt (Simulated evidence)',
        platform: 'Security Policy Architecture Reference — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Mandatory TLS Do-Not-Decrypt (Bypass) Groups:
! 1. Legal/Privacy: Health & Medicine, Financial Services, Government
! 2. Cert-Pinned SaaS: Microsoft 365 core, Apple Push/Updates, Webex/Zoom media
! 3. Unmanaged: Guest Wi-Fi VPN 20 & BYOD subnets (no Corp Root CA installed)
! Action: NO-DECRYPT (allow SNI/URL category inspection only)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sslproxy statistics` confirms general web flows decrypted cleanly while `Health`, `Finance`, and cert-pinned `Microsoft 365` domains increment `Bypassed` counters with zero TLS handshake errors.',
    troubleshooting: [
      {
        symptom: 'Windows/macOS desktop apps (Teams, OneDrive, Apple App Store) fail to connect after enabling TLS decryption',
        causes: ['Application enforces **certificate pinning** and rejects the branch router’s re-signed Enterprise CA certificate.', 'Missing SNI/domain in the `no-decrypt` bypass list.'],
        resolution: ['Inspect `show sslproxy statistics` and SD-WAN Manager SSL Proxy logs for TLS alert/reject events.', 'Add the failing domain/SNI category to the **`no-decrypt` bypass policy** (Microsoft/Apple publish official bypass lists).']
      },
      {
        symptom: 'Every browser on a branch shows "NET::ERR_CERT_AUTHORITY_INVALID" or "CERT_DATE_INVALID"',
        causes: ['Enterprise Sub-CA root certificate was not deployed to client trust stores (GPO/MDM) or expired.', 'Router NTP clock drifted outside certificate validity window.'],
        resolution: ['Confirm client devices trust the exact Root CA and verify router `show crypto pki certificates` + `show ntp status`.', 'Immediately set SSL Proxy to `no-decrypt` / bypass for impacted VLANs until CA trust or expiry is fixed.']
      }
    ],
    interviewQA: [
      { q: 'Why does enabling TLS decryption immediately break apps like OneDrive, Banking portals, or Apple updates?', a: 'B1-B2: Because those apps check for the exact original security certificate and reject the router’s replacement copy. Senior Detail: **Certificate pinning** hard-codes expected public keys/fingerprints inside the client binary to defeat MITM attacks. Since TLS inspection works as an authorized enterprise MITM proxy, pinned apps *must* be placed on a `no-decrypt` bypass list.', difficulty: 'Senior' },
      { q: 'Why must Guest Wi-Fi and BYOD subnets always be excluded from TLS decryption?', a: 'B1-B2: Because visitor phones and personal laptops do not trust your company’s private certificate, so every website shows an error. Senior Detail: TLS re-signing requires your Enterprise Root CA installed in the OS/browser trust store. Unmanaged Guest/BYOD devices lack this CA and additionally carry heightened privacy/legal risk if intercepted.', difficulty: 'Senior' },
      { q: 'What legal/compliance rule stops you from decrypting *all* corporate HTTPS URL categories in Europe?', a: 'B1-B2: Privacy laws like GDPR forbid companies from secretly reading employees’ personal banking or medical traffic. Senior Detail: Decrypting `Finance`, `Health`, `Government`, or `Personal` categories exposes sensitive PII/PHI protected under GDPR, works-council agreements, and HIPAA. Always enforce written Legal/DPO approval and category-based `no-decrypt` bypass lists.', difficulty: 'Principal' },
      { q: 'Why do most large enterprises prefer Cloud SIG/SSE over branch-router SSL Proxy for TLS decryption?', a: 'B1-B2: Because cloud security scales effortlessly and automatically handles tricky app bypass lists without slowing down routers. Senior Detail: On-box TLS decryption burns router CPU/DRAM, creates CA lifecycle overhead across hundreds of sites, and cuts throughput dramatically. Cloud SIG/SSE POPs centralize decryption, PKI, and curated SaaS bypass feeds.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Drafting a TLS Decryption Readiness & Bypass Matrix',
      objectives: ['Separate decryptable web risk from privacy-exempt and cert-pinned workloads', 'Document CA expiry & NTP monitoring controls'],
      steps: [
        'Classify 8 URL/app categories (`Social`, `Newly Seen`, `Malware`, `Health`, `Finance`, `M365`, `Apple Updates`, `Guest Wi-Fi`) into `DECRYPT` vs `NO-DECRYPT`.',
        'Identify the 3 mandatory organizational approvals required before turning on TLS decryption in an EU branch.',
        'Specify exact alert thresholds for Sub-CA expiration and NTP drift.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (SSL Proxy)', url: REFS.sdwanSec },
      { label: 'RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3', url: REFS.rfc8446 }
    ]
  });

  // =========================================================================
  // 19. Secure Internet Gateway (SIG) & SSE Integration
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-sig-sse-integration',
    title: 'Secure Internet Gateway (SIG) & SSE: Cisco Secure Access, Umbrella & Zscaler Tunnels',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Integrate Catalyst SD-WAN branches directly with cloud-delivered Secure Internet Gateway (SIG) / SSE providers—Cisco Secure Access, Umbrella, and Zscaler—using redundant IPsec/GRE tunnels, health tracking, and fail-safe routing.',
    tags: ['SD-WAN', 'SIG', 'SSE', 'Cisco Secure Access', 'Umbrella', 'Zscaler', 'IPsec', 'GRE'],
    overview: 'Instead of maintaining heavy firewalls on every branch router, **SIG/SSE integration** builds automated **primary + secondary IPsec/GRE tunnels** directly from each branch VPN 0 straight to the nearest **cloud security POP** (Cisco Secure Access, Umbrella, or Zscaler). The cloud enforces SWG, DNS security, CASB, FWaaS, and DLP globally—while the router stays lean and fast.',
    keyConcepts: [
      { term: 'Automated Primary + Secondary POP Tunnels', detail: 'SD-WAN Manager orchestrates **active/standby (or ECMP) IPsec/GRE tunnels** to two geographically diverse cloud POPs (`ipsec` preferred over unencrypted `gre` for modern Zero-Trust security and NAT-T traversal across branch NAT).' },
      { term: 'Tunnel Keepalives & High-Availability Tracking', detail: 'Enable **DPD / ICMP / HTTP tracker probes** on each SIG tunnel interface. If the primary cloud POP becomes unreachable, the cEdge automatically swings default/SIG traffic to the **secondary POP** (or optional local DIA fallback if approved).' },
      { term: 'MSS Clamping Over Double Encapsulation / SIG IPsec', detail: 'SIG IPsec adds **ESP + outer IP (+ NAT-T)** overhead just like overlay SD-WAN tunnels! Always configure **`ip tcp adjust-mss 1360`** (or lower on LTE) and correct `ip mtu 1400` on SIG tunnel interfaces to prevent silent HTTPS fragmentation stalls.' }
    ],
    architectureDetails: [
      { term: 'Direct-to-SIG vs Split Trusted SaaS', title: 'Direct-to-SIG vs Split Trusted SaaS', detail: 'Sending *trusted high-bandwidth video* (Zoom/Webex media, Windows Updates) through a cloud SIG tunnel wastes POP throughput and can add slight latency. Many enterprises send **general web/HTTP/risky apps through SIG** while optionally bypassing approved direct-trusted media UDP streams straight out local DIA.' },
      { term: 'IPsec vs GRE Tradeoff for Zscaler / Umbrella', title: 'IPsec vs GRE Tradeoff for Zscaler / Umbrella', detail: '**GRE** offers slightly lower header overhead and simpler throughput scaling, *but* lacks encryption and requires a **static public branch IP** (fails behind CGNAT/dynamic cable!). **IPsec (IKEv2)** works cleanly behind dynamic IPs/NAT-T and encrypts traffic end-to-end to the cloud POP—making IPsec the standard default.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify **cloud provider tunnel bandwidth caps** (many Umbrella/Zscaler IPsec tunnels cap single-tunnel throughput at e.g. **250 Mbps–1 Gbps** per tunnel!). Large HQ/campus sites (>1 Gbps Internet) must spread traffic across **multiple parallel SIG tunnels** or dedicated Regional Hub POPs to avoid silent throttling.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep a fallback DC/hub `0.0.0.0/0` OMP route (lower preference) active during SIG migration. If cloud POP routing or authentication breaks, shutting or detaching the `service sig` feature template shifts branch egress cleanly back to centralized DC exit inside one change step.' }
    ],
    cliConfigs: [
      {
        title: 'Verifying SIG IPsec Tunnels, Tracker Health & Active POP (Simulated evidence)',
        label: 'Verifying SIG IPsec Tunnels, Tracker Health & Active POP (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan sig summary
show ip interface brief | include Tunnel1000
show crypto ikev2 sa | include 198.51.100|203.0.113
show endpoint-tracker
! Expected: Primary SIG Tunnel (ipsec) UP/ACTIVE, Secondary STANDBY`
      },
      {
        title: 'SIG Tunnel MTU, TCP MSS & Service Route Check (Simulated evidence)',
        label: 'SIG Tunnel MTU, TCP MSS & Service Route Check (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface Tunnel100001
 description SIG-PRIMARY-CLOUD-POP (RFC 5737)
 ip mtu 1400
 ip tcp adjust-mss 1360
 tunnel protection ipsec profile SIG_IKEV2_PROFILE
! Confirm service VPN 10 routes Internet traffic into SIG service:
show ip route vrf 10 0.0.0.0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan sig summary` displays Primary and Secondary cloud POP IPsec tunnels `UP`, `show endpoint-tracker` confirms active reachability, and `ip tcp adjust-mss 1360` prevents PMTU blackholes.',
    troubleshooting: [
      {
        symptom: 'SIG IPsec tunnel stays DOWN (`IKEV2_NO_SA`) after provisioning a new branch with dynamic ISP IP',
        causes: ['IKEv2 **FQDN/identity mismatch** (PSK or tunnel ID configured in cEdge does not match the Cisco Secure Access/Zscaler tenant).', 'ISP firewall blocks outbound UDP `500`/`4500`.'],
        resolution: ['Verify exact IKEv2 local/remote ID string and PSK match between SD-WAN Manager and the cloud SSE portal.', 'Test UDP `4500` reachability and inspect `show crypto ikev2 sa detail` / `show crypto ikev2 stats`.']
      },
      {
        symptom: 'Large campus suddenly caps at ~250 Mbps download after migrating from DIA to a single SIG IPsec tunnel',
        causes: ['Cloud SSE provider enforces a **per-tunnel throughput cap** (e.g., 250–500 Mbps per single IPsec SA).', 'Missing multi-tunnel ECMP load-sharing for high-speed campuses.'],
        resolution: ['Confirm per-tunnel rate limits with the SIG vendor (Umbrella/Secure Access/Zscaler).', 'Provision multiple parallel active SIG IPsec tunnels or steer heavy media/CDN out direct DIA where approved.']
      }
    ],
    interviewQA: [
      { q: 'Why do most SD-WAN branches choose IPsec instead of GRE when connecting to SIG/SSE providers?', a: 'B1-B2: Because IPsec encrypts the connection and works cleanly even when a branch does not have a fixed public IP address. Senior Detail: GRE requires a static, non-NATed public source IP on each branch and leaves payloads unencrypted across the public Internet. **IKEv2 IPsec with NAT-T** works behind dynamic cable/LTE CGNAT while encrypting all branch-to-POP traffic.', difficulty: 'Senior' },
      { q: 'What silent limitation often surprises architects when moving a 1 Gbps HQ site onto SIG IPsec?', a: 'B1-B2: Cloud security services often limit how fast a *single* tunnel can run, slowing down big offices. Senior Detail: Many SSE vendors cap a single IPsec tunnel at **250 Mbps–1 Gbps** per SA. Large headquarters sites need multiple parallel active tunnels (load-balanced) or selective bypass for approved high-bandwidth video/CDN.', difficulty: 'Principal' },
      { q: 'Why is `ip tcp adjust-mss 1360` mandatory on SIG tunnel interfaces?', a: 'B1-B2: Because wrapping web traffic in an extra security tunnel makes packets too big for normal internet links. Senior Detail: IPsec ESP + outer IP + NAT-T headers reduce effective MTU to ~1400–1420 bytes (even lower on LTE/PPPoE). Without TCP MSS clamping, large HTTPS TLS handshakes or downloads silently drop when ICMP Frag Needed is blocked.', difficulty: 'Senior' },
      { q: 'How do you protect branch Internet uptime if the primary cloud SIG POP experiences an outage?', a: 'B1-B2: Always build two tunnels to two different cloud locations, and keep a backup route ready. Senior Detail: Configure active/standby **Primary + Secondary POP tunnels** tracked by `endpoint-tracker`/DPD health probes, plus an approved fallback policy (either centralized DC hairpin or temporary local DIA) if both cloud POPs fail simultaneously.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Designing Dual-POP SIG/SSE Integration for Two Branch Tiers',
      objectives: ['Select IPsec vs GRE for dynamic DIA vs static HQ circuits', 'Address per-tunnel throughput caps and MTU/MSS math'],
      steps: [
        'Specify Primary/Secondary POP regions, tunnel protocol (IPsec/GRE), and `ip tcp adjust-mss` for (a) 100 Mbps dynamic cable branch and (b) 1.5 Gbps static-IP HQ.',
        'Define `endpoint-tracker` thresholds and failover behavior during a simulated Primary POP outage.',
        'Document exact rollback steps to shift traffic back to centralized DC exit.'
      ]
    },
    references: [
      { label: 'Cisco SD-WAN SASE Architecture Design Guide (CVD)', url: REFS.sdwanSase },
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (SIG)', url: REFS.sdwanSec }
    ]
  });

  // =========================================================================
  // 20. Enterprise SASE Architecture
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-sase-architecture',
    title: 'Enterprise SASE Architecture: Combining SD-WAN Edge with Cloud-Delivered Security',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Unify Cisco Catalyst SD-WAN networking with SSE cloud security (SWG, CASB, ZTNA, FWaaS, DLP, DNS Security) into a cohesive SASE architecture serving branches, remote workers, and multi-cloud workloads.',
    tags: ['SD-WAN', 'SASE', 'SSE', 'ZTNA', 'SWG', 'CASB', 'DLP', 'Zero Trust'],
    overview: '**Secure Access Service Edge (SASE)** converges **WAN connectivity (SD-WAN)** and **cloud-delivered security services (SSE: SWG, CASB, ZTNA, FWaaS, DLP, DNS Security)** into a single identity-driven architecture. Instead of treating branch offices, work-from-home laptops, and cloud VPCs as disconnected networks with inconsistent firewall rules, SASE applies **one unified policy plane** closest to every user.',
    keyConcepts: [
      { term: 'SD-WAN + SSE = SASE Convergence', detail: 'SD-WAN delivers optimal transport steering, AAR, QoS, and encrypted site-to-site/cloud fabrics. SSE delivers elastic **SWG (web proxy/TLS)**, **DNS Security**, **CASB (SaaS shadow IT)**, **DLP (data leak prevention)**, **FWaaS**, and **ZTNA (brokered app access replacing legacy VPN)**.' },
      { term: 'Consistent Policy for Branch & Roaming Users', detail: 'A laptop inside the Warsaw branch (via SD-WAN -> SIG POP) and the same laptop at a home coffee shop (via Zero-Trust client -> nearest POP) receive **identical identity-based security policy, TLS inspection, and DLP rules**—eliminating security blind spots.' },
      { term: 'ZTNA vs Legacy Full-Tunnel Remote VPN', detail: 'Traditional VPN drops remote users onto a broad corporate subnet (large lateral-movement risk). **ZTNA** brokers **per-application, identity-and-posture-verified access** through the SSE cloud—never exposing internal networks directly to remote endpoints.' }
    ],
    architectureDetails: [
      { term: 'Multi-Vendor vs Single-Vendor SASE Reality', title: 'Multi-Vendor vs Single-Vendor SASE Reality', detail: 'Large enterprises frequently run **single-vendor SASE** (Catalyst SD-WAN + Cisco Secure Access) for simplified support/licensing, OR **dual-vendor SASE** (Catalyst SD-WAN + Zscaler/Palo Alto/Netskope SSE) for best-of-breed security separation. Architect automated API-synced tunnel provisioning, shared SAML/IdP identity, and unified SIEM telemetry regardless of vendor count.' },
      { term: 'End-to-End Observability (DEM / ThousandEyes)', title: 'End-to-End Observability (DEM / ThousandEyes)', detail: 'In SASE, blaming "the network" vs "the cloud POP" vs "the SaaS app" stalls incident resolution without **Digital Experience Monitoring (DEM)** (e.g., ThousandEyes agents embedded inside cEdge + user endpoints) pinpointing hop-by-hop latency across LAN -> ISP -> SSE POP -> SaaS.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'SASE is **not** a single checkbox product swap—it requires **identity readiness (Azure AD/Entra ID/Okta SAML/SCIM)**, **endpoint posture tooling**, **PKI/CA planning**, and **decommissioning legacy DC proxy/PAC dependencies** across phased waves.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Never retire legacy DC firewalls or remote-access VPN concentrators until SASE pilot waves achieve 100% app compatibility, ZTNA posture enforcement, and SOC SIEM parity. Keep centralized SD-WAN DC exit routes online as rapid fallback.' }
    ],
    cliConfigs: [
      {
        title: 'Verifying Embedded ThousandEyes / DEM & SIG Integration (Simulated evidence)',
        label: 'Verifying Embedded ThousandEyes / DEM & SIG Integration (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan sig summary
show app-hosting list
! Verify ThousandEyes / DEM agent container alongside SIG tunnel:
! te_agent RUNNING -> measures hop-by-hop LAN -> ISP -> SSE POP -> SaaS RTT
show sdwan policy from-vsmart | include sig|nat`
      },
      {
        title: 'Identity-Aware SASE Flow Trace Checklist (Simulated evidence)',
        label: 'Identity-Aware SASE Flow Trace Checklist (Simulated evidence)',
        platform: 'SASE Operations Runbook — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify all 4 SASE planes during incident triage:
! 1. Access/SD-WAN: show sdwan bfd summary / show sdwan sig summary
! 2. Identity: Confirm SAML/SCIM user & device posture in IdP/SSE console
! 3. Policy: Confirm SWG / CASB / ZTNA / DLP rule match + TLS bypass list
! 4. Telemetry: Confirm ThousandEyes hop loss & SIEM log ingestion active`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Both SIG tunnels and embedded DEM/ThousandEyes agent report healthy status, providing unified visibility from branch LAN through the SSE POP to SaaS applications.',
    troubleshooting: [
      {
        symptom: 'A user accesses SaaS seamlessly at home via SSE client, yet hits "Access Denied" inside the branch office',
        causes: ['Branch **SIG tunnel** passes source IP without expected **SAML/SCIM identity or IP-to-user mapping**, triggering a stricter default rule.', 'Different policy group assigned to branch egress IP vs roaming client.'],
        resolution: ['Validate identity injection (SAML surrogate, IPsec tunnel identity, or roaming client coexistence rules) inside the SSE console.', 'Confirm branch IP pools and roaming users map to identical AD/Entra ID policy groups.']
      },
      {
        symptom: 'Intermittent slow SaaS performance reported across branches using SASE with no WAN circuit errors',
        causes: ['Suboptimal **geo-DNS steering** mapped the branch to a distant SSE cloud POP or distant SaaS datacenter.', 'Cloud POP maintenance or upstream ISP peering congestion.'],
        resolution: ['Use **DEM/ThousandEyes** path visualization to isolate which hop (Branch ISP vs SSE POP vs SaaS CDN) adds RTT/loss.', 'Pin/re-target the SIG tunnel to a closer healthy SSE POP.']
      }
    ],
    interviewQA: [
      { q: 'Explain SASE in plain architectural terms: how do SD-WAN and SSE fit together?', a: 'B1-B2: SD-WAN handles the smartest, fastest road to the cloud; SSE handles all the security checks at the cloud front door. Senior Detail: **SD-WAN** optimizes multi-transport connectivity (AAR, QoS, IPsec, cloud onRamp). **SSE** supplies cloud-native security services (SWG, CASB, ZTNA, FWaaS, DLP, DNS Security). Together they apply consistent Zero-Trust policy to branches, remote workers, and cloud apps.', difficulty: 'Senior' },
      { q: 'Why is ZTNA considered safer than a traditional remote-access corporate VPN?', a: 'B1-B2: Classic VPN puts you inside the whole office network; ZTNA only opens the exact app you are allowed to use. Senior Detail: Legacy full-tunnel VPN extends L3 network reachability (increasing lateral movement blast radius). **ZTNA** verifies user identity + device posture continuously and brokers **per-application L7 access** via the SSE cloud with zero inbound ports exposed.', difficulty: 'Senior' },
      { q: 'What is the biggest visibility gap in SASE without Digital Experience Monitoring (DEM)?', a: 'B1-B2: You cannot easily tell whether slowness comes from your office internet, the security cloud, or the app itself. Senior Detail: Because SASE adds a cloud SSE inspection hop between branch and SaaS, traditional router interface counters look clean during upstream peering or POP issues. Embedded **DEM (ThousandEyes)** provides hop-by-hop latency/loss proof across all three domains.', difficulty: 'Principal' },
      { q: 'Compare single-vendor SASE vs dual-vendor SASE (best-of-breed) for a global enterprise.', a: 'B1-B2: One vendor is simpler to manage and buy; two vendors let you pick the strongest tool in each area. Senior Detail: Single-vendor (Catalyst SD-WAN + Cisco Secure Access) streamlines orchestration, licensing, and TAC accountability. Dual-vendor (Catalyst SD-WAN + Zscaler/Netskope) adds operational handoffs during outages but preserves organizational separation between networking and security teams.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Mapping a Legacy MPLS + DC Proxy Estate to Target SASE Architecture',
      objectives: ['Align SD-WAN, IdP, SSE services, ZTNA, and DEM into a phased 3-wave transformation'],
      steps: [
        'Inventory legacy components: MPLS routers, DC proxies, VPN concentrators, static ACLs, and SaaS traffic.',
        'Map each component to its SASE equivalent (`SIG/SWG`, `ZTNA`, `CASB/DLP`, `DNS Security`, `Local DIA`).',
        'Define Wave 1 exit criteria covering identity sync, SIEM logging, DEM baselines, and rollback readiness.'
      ]
    },
    references: [
      { label: 'Cisco SD-WAN SASE Architecture Design Guide (CVD)', url: REFS.sdwanSase },
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide', url: REFS.sdwanSec }
    ]
  });

  // =========================================================================
  // 21. Industrial / Manufacturing SD-WAN Security: Purdue Zones & OT VPN
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-ot-plant-segmentation',
    title: 'Industrial/Manufacturing SD-WAN Security: Purdue Zones, OT VPN & Fail-Safe DIA Rules',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect Catalyst SD-WAN for factories and industrial plants aligning Service VPNs with Purdue Model zones (Levels 0–3.5 DMZ), enforcing strict IT/OT ZBFW isolation, zero direct OT DIA, and fail-safe production uptime.',
    tags: ['SD-WAN', 'OT Security', 'Purdue Model', 'Manufacturing', 'Industrial', 'IT/OT', 'ZBFW'],
    overview: 'Connecting factories over SD-WAN exposes legacy **PLCs, HMIs, historians, and SCADA controllers**—devices that often run unpatched Windows/RTOS firmware and cannot tolerate reboot delays or ransomware. Aligning SD-WAN **Service VPNs + ZBFW + Topology Policies** with the **Purdue Model (ISA-95 / IEC 62443)** guarantees strict IT/OT segmentation, **zero direct OT-to-Internet exposure**, and predictable plant uptime.',
    keyConcepts: [
      { term: 'Purdue Model -> SD-WAN VPN Mapping', detail: 'Separate factory traffic cleanly into distinct overlay VRFs: **`VPN 10` (IT/Corporate Office)**, **`VPN 20` (Guest/Contractors)**, **`VPN 35` (Industrial DMZ / Jump Hosts / Patch Mirrors)**, and **`VPN 40` (OT Plant Floor — L1/L2/L3 SCADA/PLCs)**. Zero direct route leaking between `VPN 10` and `VPN 40`!' },
      { term: 'No Direct DIA for OT VPN (`VPN 40`)', detail: 'Plant-floor OT devices must **NEVER** receive a `0.0.0.0/0` NAT/DIA route. All vendor remote maintenance, firmware updates, and telemetry traverse **Industrial DMZ (`VPN 35`)** jump hosts with MFA, recording, and strict firewall inspection.' },
      { term: 'Deterministic Topology & Spoke-to-Spoke Isolation', detail: 'Use centralized **OMP Control Policy** so factory `VPN 40` spokes communicate **only** with authorized central OT Data Center hubs/historians (hub-and-spoke topology)—preventing ransomware at Plant A from spreading directly east-west to Plant B.' }
    ],
    architectureDetails: [
      { term: 'IT/OT ZBFW Policy & Industrial Protocol Hygiene', title: 'IT/OT ZBFW Policy & Industrial Protocol Hygiene', detail: 'Between `ZONE_OT` and `ZONE_IDMZ`, permit **only explicit host-to-host, port-specific flows** (e.g., OPC-UA `4840`, historian sync, SFTP). Never use broad `permit ip any any` zone-pairs between IT and OT, and block SMB (`445`), RDP (`3389`), and raw internet outbound from OT entirely.' },
      { term: 'Protecting OT Production During Security Updates', title: 'Protecting OT Production During Security Updates', detail: 'On manufacturing cEdges (C8300/IR1800), schedule IOS-XE upgrades, Snort signature pushes, and policy flips **strictly inside scheduled plant shutdown windows**. Never deploy aggressive `strict` AAR drops or unverified `fail-close` UTD engines inline with live PLC heartbeats.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Running active IT vulnerability scanners or aggressive NBAR/DPI probes against fragile legacy OT PLCs across a newly bridged VPN can **crash industrial controllers and halt production lines**! Validate all cross-VPN policies with plant OT engineers before cutover.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain an **offline emergency kill-switch / isolated local survivability mode**: if a central IT incident or ransomware outbreak occurs, unplugging/disabling the central `VPN 40` WAN export or switching plant-local firewalls to deny-all lets **local L0–L2 manufacturing lines keep running islanded** safely.' }
    ],
    cliConfigs: [
      {
        title: 'OMP Control Policy: Strict OT Hub-and-Spoke Isolation (Simulated evidence)',
        label: 'OMP Control Policy: Strict OT Hub-and-Spoke Isolation (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Controller (vSmart Policy) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 control-policy CP_OT_HUB_ONLY
  sequence 10
   match route
    vpn-list VPN_OT_40
    site-list SL_PLANTS
   action reject
  sequence 20
   match route
    vpn-list VPN_OT_40
    site-list SL_OT_DC_HUBS
   action accept
  default-action accept
! Applied outbound to SL_PLANTS: plants learn ONLY OT DC Hub routes, NEVER peer plants!`
      },
      {
        title: 'Verifying Zero Default DIA Route & Strict OT VPN Table (Simulated evidence)',
        label: 'Verifying Zero Default DIA Route & Strict OT VPN Table (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300 / IR1800) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf 40
! Expected: NO 0.0.0.0/0 NAT/DIA route; ONLY local plant + OT DC Hub (10.40.0.0/16)
show ip route vrf 40 0.0.0.0
! Expected: % Network not in table
show sdwan policy from-vsmart | section control-policy`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf 40 0.0.0.0` confirms zero Internet default route inside the OT VPN, and `CP_OT_HUB_ONLY` blocks direct Plant-A to Plant-B route exchange to contain lateral ransomware spread.',
    troubleshooting: [
      {
        symptom: 'Ransomware containment audit flags that Plant A PLC subnet can ping Plant B PLC subnet directly',
        causes: ['Default SD-WAN **full-mesh topology** distributes `VPN 40` spoke routes directly between all factories.', 'Missing centralized `control-policy` restricting `VPN 40` to hub-and-spoke.'],
        resolution: ['Apply `CP_OT_HUB_ONLY` outbound toward `SL_PLANTS` so factories only reach central `SL_OT_DC_HUBS`.', 'Verify with `show ip route vrf 40` that peer-plant prefixes disappear from spoke FIBs.']
      },
      {
        symptom: 'Plant maintenance contractor requests temporary direct Internet access inside `VPN 40` to patch an HMI',
        causes: ['Lack of hardened **Industrial DMZ (`VPN 35`)** patch-staging server or vendor jump-host workflow.', 'Operational shortcut bypassing IEC 62443 / Purdue segmentation.'],
        resolution: ['**Deny direct DIA on `VPN 40`.** Route vendor access through MFA-enforced `VPN 35` IDMZ jump host + scanned offline patch repository.', 'Document exception risk formally if ever requested during emergency downtime.']
      }
    ],
    interviewQA: [
      { q: 'Why must OT plant networks (`VPN 40`) NEVER receive a direct DIA Internet route in SD-WAN?', a: 'B1-B2: Because old factory machines cannot be patched easily and must never be exposed directly to internet hackers or ransomware. Senior Detail: PLCs/HMIs run legacy OS/firmware lacking modern EDR. All external telemetry, vendor support, and patches must transit an audited **Industrial DMZ (`VPN 35`)** jump host with MFA, session recording, and strict protocol allowlisting—never direct `VPN 0` NAT.', difficulty: 'Senior' },
      { q: 'How does an OMP control policy stop ransomware from jumping directly from Plant A to Plant B?', a: 'B1-B2: It stops plants from talking directly to each other and forces everything through the guarded central data center. Senior Detail: SD-WAN builds full-mesh spoke-to-spoke routing by default. Applying a **hub-and-spoke OMP control policy** for `VPN 40` rejects peer-plant routes, containing any single-site outbreak inside one factory while keeping DC historian inspection in the path.', difficulty: 'Principal' },
      { q: 'What is the purpose of mapping Purdue Level 3.5 (Industrial DMZ) to its own SD-WAN VPN (`VPN 35`)?', a: 'B1-B2: It acts like a security airlock between office computers and factory floor machines. Senior Detail: Keeping `VPN 35` separate from both Corporate IT (`VPN 10`) and OT (`VPN 40`) breaks direct L3 trust. Data flows terminate on hardened IDMZ brokers (historian mirrors, jump boxes, patch servers) inspected by strict ZBFW rules.', difficulty: 'Senior' },
      { q: 'Why must a manufacturing SD-WAN design support "islanded survivability"?', a: 'B1-B2: So the factory floor can keep making products even if the central corporate internet or WAN goes down. Senior Detail: Production lines rely on local L0–L2 PLCs and local controllers. Disabling WAN links during a corporate IT cyber incident (kill-switch) must **never** halt local plant safety/control loops.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Purdue-Aligned Manufacturing SD-WAN Blueprint',
      objectives: ['Map 4 Service VPNs (`IT`, `Guest`, `IDMZ`, `OT`) cleanly', 'Author hub-and-spoke OMP isolation and ZBFW rules'],
      steps: [
        'Draw a 2-plant manufacturing topology showing `VPN 10`, `VPN 20`, `VPN 35 (IDMZ)`, and `VPN 40 (OT)` with central DC hubs.',
        'Confirm `VPN 40` has zero `0.0.0.0/0` route and zero direct spoke-to-spoke OMP routes.',
        'Document the emergency cyber kill-switch procedure isolating Plant A without halting local PLC production.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (Segmentation)', url: REFS.sdwanSec },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd }
    ]
  });

  // =========================================================================
  // 22. Pairwise IPsec Keys & Strict Tunnel Authorization
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-pairwise-ipsec-keys',
    title: 'Pairwise IPsec Keys & Strict Tunnel Authorization: Hardening Shared WANs',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Replace legacy shared symmetric IPsec keys with per-pair (pairwise) ephemeral IPsec keys, elliptic-curve integrity (`AES-256-GCM`), and strict tunnel-color `restrict` policies to eliminate lateral compromise blast radius.',
    tags: ['SD-WAN', 'IPsec', 'Pairwise Keys', 'AES-256-GCM', 'Strict Color', 'Cryptography'],
    overview: 'In classic Catalyst SD-WAN defaults, an edge router advertises **one shared symmetric IPsec key** to vSmart for **all** remote peers in the same overlay. If *one* compromised branch router reveals its local key, an attacker sniffing transit packets could decrypt traffic from *every* peer talking to that hub! **Pairwise IPsec keys** derive unique cryptographic keys **per tunnel pair** (`ECDH`), dramatically shrinking blast radius.',
    keyConcepts: [
      { term: 'Legacy Shared Key vs Pairwise Keys (ECDH)', detail: 'With **legacy shared keys**, Hub-A uses one key to encrypt traffic sent to it by Spokes 1..500. With **Pairwise IPsec Keys** (`pairwise-keying`), every tunnel pair (`Hub-A <-> Spoke-1`, `Hub-A <-> Spoke-2`) exchanges **unique Diffie-Hellman derived keys**—compromising one spoke exposes *only* that single spoke’s session!' },
      { term: 'AES-256-GCM & Rekey Interval Hardening', detail: 'Standardize on **AEAD `aes-gcm-256`** (combined confidentiality + integrity in hardware crypto engines) rather than legacy `AES-CBC + SHA1`. Configure aggressive yet non-disruptive IPsec rekey timers (default `86400 s` = 24 hrs; **4–12 hrs** in high-security regulated sectors).' },
      { term: 'Strict Color Restriction (`restrict`)', detail: 'By default, SD-WAN attempts to build cross-color tunnels (e.g., `mpls -> biz-internet`) if reachable. Adding **`restrict`** under `tunnel-interface` forces tunnels **exclusively between matching colors** (`mpls <-> mpls`, `biz-internet <-> biz-internet`)—hardening WAN boundaries against unintended exposure.' }
    ],
    architectureDetails: [
      { term: 'CPU / Control-Plane Overhead of Pairwise Rekeying', title: 'CPU / Control-Plane Overhead of Pairwise Rekeying', detail: 'Pairwise keying creates unique key exchanges over the OMP/DTLS control plane for every active tunnel pair. On **huge full-mesh fabrics (1,000+ spokes)**, this increases vSmart/hub key-exchange memory and initial convergence time. Hub-and-spoke topologies scale pairwise keying effortlessly.' },
      { term: 'Disabling Unauthorized Control Services on WAN Colors', title: 'Disabling Unauthorized Control Services on WAN Colors', detail: 'On every `tunnel-interface`, explicitly disable unnecessary services (`no allow-service sshd`, `no allow-service snmp`, `no allow-service netconf`, `allow-service bgp/bfd/omp` only as needed). Never expose router CLI management directly on public DIA `VPN 0` interfaces!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling `pairwise-keying` mixes poorly during staggered migrations if older vEdge/IOS-XE firmware versions **lack pairwise support**—causing affected spokes to silently drop IPsec SAs with hubs. Confirm 100% fleet software parity before turning on pairwise keying globally.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Roll out `pairwise-keying` in a dedicated pilot site/hub group first. Verify `show sdwan ipsec pairwise-keys` and zero tunnel drops; disable the toggle in the security template to revert cleanly to standard AES-256-GCM symmetric keys if legacy platform interoperability issues arise.' }
    ],
    cliConfigs: [
      {
        title: 'Enabling Pairwise IPsec Keys & Strict Tunnel Hardening (Simulated evidence)',
        label: 'Enabling Pairwise IPsec Keys & Strict Tunnel Hardening (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 security
  ipsec
   rekey 14400
   cipher-suite aes-gcm-256
   pairwise-keying
   !
 interface GigabitEthernet0/0/0
  tunnel-interface
   color biz-internet restrict
   allow-service dhcp
   allow-service dns
   allow-service icmp
   no allow-service sshd
   no allow-service snmp
   no allow-service netconf`
      },
      {
        title: 'Verifying Pairwise IPsec SAs & Cipher Suite (Simulated evidence)',
        label: 'Verifying Pairwise IPsec SAs & Cipher Suite (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan ipsec local-sa
show sdwan ipsec outbound-connections | include 10.255.0.|aes-gcm
show sdwan ipsec pairwise-keys
! Confirm zero legacy CBC/SHA1 suites and active per-peer unique keys`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan ipsec outbound-connections` confirms `aes-gcm-256` active with `14400 s` rekey, `show sdwan ipsec pairwise-keys` lists unique per-peer key IDs, and `color biz-internet restrict` blocks cross-color leakage.',
    troubleshooting: [
      {
        symptom: 'Spoke IPsec tunnels drop immediately after enabling `pairwise-keying` on the DC Hub',
        causes: ['Legacy spoke router software version does not support pairwise keying negotiation.', 'Intermediate firewall drops DTLS/OMP control packets carrying expanded key attributes.'],
        resolution: ['Audit exact IOS-XE SD-WAN versions across all spokes (`show version`) against Cisco pairwise-key compatibility matrix.', 'Upgrade unsupported spokes or disable `pairwise-keying` on the hub temporarily until fleet parity is met.']
      },
      {
        symptom: 'Branch loses backup path connectivity after adding `restrict` to `color mpls` and `color biz-internet`',
        causes: ['A remote site only had `biz-internet` while the hub had a temporary outage on `biz-internet`, expecting cross-color fallback over `mpls`.', 'ISP had unintended MPLS/Internet peering relied upon previously.'],
        resolution: ['Verify every critical site shares matching **both colors** to redundant hubs before applying `restrict`.', 'Remove `restrict` only where explicit cross-color transport bridging is intentionally approved.']
      }
    ],
    interviewQA: [
      { q: 'What security weakness of classic SD-WAN IPsec keys does Pairwise Keying eliminate?', a: 'B1-B2: Classic keys share the same secret across many peers; Pairwise Keying gives every pair of routers its own private key. Senior Detail: With legacy shared keys, compromising a single edge router exposes the shared key advertised for hub-facing traffic. **Pairwise Keying** derives unique ECDH keys per tunnel pair (`A <-> B`), confining any potential compromise to one single tunnel.', difficulty: 'Principal' },
      { q: 'Why is `aes-gcm-256` preferred over legacy `aes-cbc-256 + sha1` on modern Catalyst 8000 routers?', a: 'B1-B2: It is both stronger and faster because modern chips handle encryption and integrity check in one step. Senior Detail: **AES-GCM** is an Authenticated Encryption with Associated Data (AEAD) cipher eliminating separate HMAC overhead and legacy CBC/SHA1 weaknesses while exploiting hardware crypto acceleration on C8000 QFP.', difficulty: 'Senior' },
      { q: 'What does the `restrict` keyword accomplish on an SD-WAN `color`?', a: 'B1-B2: It stops a router from trying to build tunnels between mismatched networks like private MPLS and public Internet. Senior Detail: By default, edges attempt full-mesh tunnels across any reachable color pair. Adding `color <name> restrict` forces strictly same-color tunnels (e.g., `mpls <-> mpls`), preventing unintended routing exposure across transport boundaries.', difficulty: 'Senior' },
      { q: 'Which management services must be disabled under `allow-service` on public Internet (`VPN 0`) interfaces?', a: 'B1-B2: Turn off SSH, SNMP, HTTP, and NETCONF on the public internet side so hackers cannot scan or log in directly. Senior Detail: Manage cEdges exclusively via **in-band management VPN (VPN 512 / OOB)** or authenticated SD-WAN Manager control tunnels. Set `no allow-service sshd`, `snmp`, `netconf`, and `https` on untrusted `VPN 0` colors.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Hardening a Dual-Color Shared WAN Transport Template',
      objectives: ['Configure `aes-gcm-256`, `rekey 14400`, `pairwise-keying`, and `restrict`', 'Audit `allow-service` exposure on VPN 0'],
      steps: [
        'Write a hardened `sdwan security ipsec` + `tunnel-interface` block for both `mpls` and `biz-internet` colors.',
        'Verify which exact services remain permitted (`dhcp`, `dns`, `icmp` optional) and which are explicitly denied.',
        'Calculate tunnel count scaling impact of pairwise keying on a 200-spoke hub-and-spoke vs full-mesh fabric.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (IPsec & Pairwise Keys)', url: REFS.sdwanSec },
      { label: 'RFC 7296 — Internet Key Exchange Protocol Version 2 (IKEv2)', url: REFS.rfc7296 }
    ]
  });

  // =========================================================================
  // 23. Control Plane Hardening: RBAC, TACACS+/RADIUS, SNMPv3, SSH Keys
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-control-hardening',
    title: 'Control Plane Hardening: RBAC, TACACS+/RADIUS, SNMPv3, SSH Keys & Zero-Trust Access',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Harden the Cisco Catalyst SD-WAN control and management planes (Manager/vManage, vSmart, vBond, cEdge) using least-privilege RBAC, centralized TACACS+/RADIUS, SNMPv3 AuthPriv, SSH key-based auth, and certificate rotation.',
    tags: ['SD-WAN', 'Hardening', 'RBAC', 'TACACS+', 'SNMPv3', 'SSH', 'Zero Trust', 'PKI'],
    overview: 'Compromising **Catalyst SD-WAN Manager (vManage)** or **vSmart** gives an attacker total power over *every single branch router globally*—a far worse blast radius than losing one switch! Hardening the control/management plane enforces **Zero-Trust least-privilege access**, **centralized AAA accountability**, **encrypted telemetry (SNMPv3 AuthPriv)**, and **automated PKI certificate lifecycle management**.',
    keyConcepts: [
      { term: 'Least-Privilege RBAC in SD-WAN Manager', detail: 'Never give all engineers `netadmin` rights! Separate **Read-Only / NOC Viewer** (`basic` + monitoring), **Policy/Operations Operator** (custom resource group scoped to assigned site-lists), and **Break-Glass Security Admin** (MFA-protected, audited via SIEM).' },
      { term: 'Centralized TACACS+/RADIUS + Local Break-Glass', detail: 'Authenticate all Manager UI, API, and cEdge CLI logins against **Cisco ISE / TACACS+** with **per-command authorization and accounting**. Retain one strong encrypted local break-glass account strictly for AAA outages (credentials vaulted, never shared in scripts).' },
      { term: 'SNMPv3 AuthPriv & SSHv2 Key-Based Only', detail: 'Eliminate plaintext **SNMPv1/v2c** community strings and password-only SSH. Mandate **SNMPv3 `priv` (SHA-256 + AES-128/256)** and **SSHv2 RSA-4096 / ECDSA public keys** bound strictly to Management `VPN 512` / trusted jump hosts.' }
    ],
    architectureDetails: [
      { term: 'API Service Account Hygiene & Zero-Secret Repos', title: 'API Service Account Hygiene & Zero-Secret Repos', detail: 'CI/CD pipelines and Ansible/Python scripts querying SD-WAN Manager REST APIs must use **dedicated least-privilege API user accounts** (e.g., read-only for audits, scoped write for templates), short-lived tokens/sessions, TLS verification **always enabled**, and secrets injected from Vault/CyberArk.' },
      { term: 'Controller Certificate & Software Trust', title: 'Controller Certificate & Software Trust', detail: 'All DTLS/TLS control tunnels between cEdge, vBond, vSmart, and Manager rely on X.509 certificates signed by your trusted **Enterprise Root CA / Cisco Automated CA**. Track **Root CA + controller cert expiration** aggressively (90/60/30-day SIEM alerts) to prevent a fleet-wide control-plane outage.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'When cutting over cEdge authentication to `TACACS+`, **always keep a live secondary SSH session open** until you verify fresh login + `enable` + command authorization succeeds from a *new* terminal! Mistyped AAA `method-list` order instantly locks engineers out of remote branches.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Because `aaa authentication` configures `group tacacs+ local`, unreachable ISE servers fall back cleanly to the vaulted local break-glass user automatically. If misconfigured RBAC blocks Manager access, revert via the vaulted local `admin` account in the console.' }
    ],
    cliConfigs: [
      {
        title: 'Hardened AAA, TACACS+, SNMPv3 & SSHv2 Template (Simulated evidence)',
        label: 'Hardened AAA, TACACS+, SNMPv3 & SSHv2 Template (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
aaa new-model
aaa authentication login default group TACACS_ISE local
aaa authorization commands 15 default group TACACS_ISE local
aaa accounting commands 15 default start-stop group TACACS_ISE
!
ip ssh version 2
ip ssh authentication-retries 3
ip ssh time-out 60
! SNMPv3 AuthPriv ONLY (Zero v1/v2c):
snmp-server group GRP_SEC_MON v3 priv read V_ALL access ACL_NMS_ONLY
no snmp-server community public
no snmp-server community private
! Note: Passwords/keys intentionally omitted — inject via Vault/Template variables`
      },
      {
        title: 'Verifying Control Cert Expiry, AAA & Active Services (Simulated evidence)',
        label: 'Verifying Control Cert Expiry, AAA & Active Services (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan certificate installed | include Subject|Not After|Serial
show sdwan control connections
show snmp user
show ip ssh
! Confirm zero HTTP/Telnet listeners active on VTY/WAN:
show control-plane host open-ports`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan certificate installed` shows valid future expiry dates, `show ip ssh` enforces SSHv2 only, `show control-plane host open-ports` shows zero Telnet/HTTP/SNMPv2c listeners, and AAA authenticates against `TACACS_ISE` with local fallback.',
    troubleshooting: [
      {
        symptom: 'All branch CLI logins hang for 15–30 seconds before accepting the local break-glass password',
        causes: ['Primary/secondary **TACACS+ servers unreachable** over Management VPN/overlay, causing timeout wait before fallback to `local`.', 'Source interface missing or blocked by ZBFW `self` zone / ACL.'],
        resolution: ['Verify reachability to ISE IP via `ping vrf 512 <ise-ip>` (or corp VRF) and check `show tacacs`.', 'Confirm correct source-interface binding and reduce unreachable timeout cleanly (`timeout 5`).']
      },
      {
        symptom: 'NMS stops polling a branch router after removing SNMPv2c and migrating to SNMPv3 AuthPriv',
        causes: ['NMS engine missing matching **SHA-256 / AES-128** auth/priv algorithms or blocked by `ACL_NMS_ONLY`.', 'Missing `snmp-server` source IP or VRF binding.'],
        resolution: ['Verify exact SNMPv3 username, auth/priv cipher match, and NMS source IP in `ACL_NMS_ONLY`.', 'Check `show snmp group` and `show snmp stats` for decryption/auth errors.']
      }
    ],
    interviewQA: [
      { q: 'Why is securing SD-WAN Manager (vManage) even more critical than hardening one individual branch router?', a: 'B1-B2: Because whoever controls Manager can instantly push bad changes or shut down every branch in the whole company. Senior Detail: SD-WAN Manager holds global orchestration authority over templates, centralized policies, and certificate trust. Compromise enables fleet-wide outage or traffic hijacking—mandating MFA, least-privilege RBAC, SIEM audit forwarding, and isolated management plane.', difficulty: 'Senior' },
      { q: 'Why do we keep a local break-glass account even when TACACS+/ISE is deployed globally?', a: 'B1-B2: So engineers can still log in to fix the router if the central login server or network link goes down. Senior Detail: Using `group tacacs+ local` ensures centralized per-command accounting normally while preserving emergency recovery during ISE outages—provided the break-glass secret is strong, unique, vaulted, and audited whenever used.', difficulty: 'Senior' },
      { q: 'Why must SNMPv1/v2c be completely replaced by SNMPv3 AuthPriv?', a: 'B1-B2: Older SNMP sends passwords and network details in plain readable text over the wire. Senior Detail: SNMPv1/v2c community strings travel unencrypted (trivially sniffed/spoofed). **SNMPv3 AuthPriv** adds cryptographic message authentication (SHA-256) and payload encryption (AES-128/256), plus strict ACL restriction to authorized NMS IPs.', difficulty: 'Senior' },
      { q: 'What happens across an entire SD-WAN fabric if the controller Root CA certificate expires unnoticed?', a: 'B1-B2: All routers lose trust in the controllers and stop accepting routing or policy updates. Senior Detail: Every DTLS/TLS control tunnel between cEdge, vBond, vSmart, and Manager validates X.509 cert expiry. Expiration causes control-plane breakdown (while data-plane traffic may survive temporarily until graceful restart expires). Automate 90/60/30-day PKI expiry monitoring.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: SD-WAN Control-Plane Hardening & RBAC Matrix',
      objectives: ['Design 3 least-privilege Manager RBAC roles', 'Audit exposed ports and SNMPv3/AAA compliance checklist'],
      steps: [
        'Define exact permissions for `NOC_READ_ONLY`, `WAN_OPS_REGIONAL`, and `SEC_ADMIN_BREAKGLASS` inside SD-WAN Manager.',
        'Draft a 10-point hardening checklist covering SSHv2, SNMPv3 AuthPriv, TACACS+, API accounts, NTP, Syslog TLS, and PKI expiry alerts.',
        'Document the safe live-session cutover procedure when enabling TACACS+ on a remote branch.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN System & Interfaces Guide (AAA / SNMPv3)', url: REFS.sdwanSys },
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (Hardening)', url: REFS.sdwanSec }
    ]
  });

  // =========================================================================
  // 24. WAN Edge Protection: CoPP, ACLs, uRPF & DDoS Mitigation
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-ddos-copp-wan',
    title: 'WAN Edge Protection: CoPP, ACLs, uRPF & DDoS Mitigation on Public Internet Colors',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Protect Internet-facing Catalyst SD-WAN cEdge transport interfaces (`VPN 0`) against volumetric scans, spoofing, amplification floods, and control-CPU starvation using implicit/explicit ACLs, Control Plane Policing (CoPP), and uRPF.',
    tags: ['SD-WAN', 'CoPP', 'uRPF', 'DDoS', 'ACL', 'VPN 0', 'Hardening', 'RFC 3704'],
    overview: 'Every DIA-enabled SD-WAN router sits **directly on the hostile public Internet**, absorbing constant botnet scans, UDP amplification probes, SSH brute-force sweeps, and potential DDoS floods. Without **strict `VPN 0` ingress ACLs**, **Control Plane Policing (CoPP)**, and **uRPF (RFC 3704)**, a single flood saturates the router’s control CPU—knocking down **BFD/OMP/DTLS control tunnels** even when link bandwidth still has spare capacity.',
    keyConcepts: [
      { term: 'Control Plane Policing (CoPP)', detail: 'Rates-limits traffic punted from the QFP hardware forwarding plane to the **IOS-XE Route Processor CPU** (IKE/IPsec negotiations, BGP, ICMP, BFD, SSH, unknown control). Essential to keep legitimate **BFD/OMP/DTLS alive** during SYN/ICMP/UDP floods!' },
      { term: 'Implicit vs Explicit `VPN 0` Ingress ACLs', detail: 'SD-WAN builds an implicit ACL blocking unauthorized services on `tunnel-interface`. Layer an **explicit WAN ingress ACL** permitting **only** required flows: IPsec (`UDP 500/4500`, `ESP 50`), DTLS/TLS control (`12346/23456` range as used), carrier BGP (if applicable), and rate-limited ICMP—**explicitly dropping bogons/RFC 1918 spoofs**!' },
      { term: 'uRPF (Strict vs Loose Mode, RFC 3704)', detail: '**`strict` uRPF** drops ingress packets if the source IP does not route back out the *exact same interface* (great on single-homed branches!). **`loose` uRPF** checks only that *some* route exists in the FIB (safer on asymmetric dual-ISP/BGP multihomed hubs).' }
    ],
    architectureDetails: [
      { term: 'Volumetric DDoS Reality vs On-Box Mitigation', title: 'Volumetric DDoS Reality vs On-Box Mitigation', detail: 'On-box ACLs, CoPP, and uRPF stop **CPU-exhaustion & low-volume floods**. If an attacker blasts **50 Gbps** at a **500 Mbps** branch circuit, the pipe fills *upstream inside the ISP* before packets even reach cEdge! Pair edge hardening with **upstream ISP DDoS scrubbing** or **BGP RTBH (Remotely Triggered Black Hole)** on critical HQ circuits.' },
      { term: 'Anti-Spoofing Bogon Filtering', title: 'Anti-Spoofing Bogon Filtering', detail: 'Drop ingress packets arriving on public DIA `VPN 0` claiming source IPs inside **RFC 1918 (`10/8`, `172.16/12`, `192.168/16`), loopback (`127/8`), link-local (`169.254/16`), multicast (`224/4`)**, or your own branch public subnet.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling **`ip verify unicast source reachable-via rx` (strict uRPF)** on a **dual-ISP multihomed hub** or asymmetric cloud transit link will immediately drop legitimate return traffic! Always verify routing symmetry first—use **`any` (loose mode)** on asymmetric peers.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always test new `VPN 0` ingress ACLs with `log` counters before removing a fallback permit, and keep **OOB/MPLS secondary access** healthy during push. Remove `ip verify unicast` or detach the ingress ACL via SD-WAN Manager if legitimate control tunnels drop.' }
    ],
    cliConfigs: [
      {
        title: 'WAN Edge Anti-Spoofing ACL & uRPF on Public DIA (Simulated evidence)',
        label: 'WAN Edge Anti-Spoofing ACL & uRPF on Public DIA (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
ip access-list extended ACL_VPN0_DIA_IN
 remark Drop spoofed RFC 1918 / bogon sources on public DIA
 deny   ip 10.0.0.0 0.255.255.255 any log
 deny   ip 172.16.0.0 0.15.255.255 any log
 deny   ip 192.168.0.0 0.0.255.255 any log
 deny   ip 127.0.0.0 0.255.255.255 any log
 remark Permit IPsec/NAT-T & ESP for SD-WAN/SIG overlays
 permit udp any any eq isakmp
 permit udp any any eq non500-isakmp
 permit esp any any
 remark Permit established/return DIA NAT flows (handled by ZBFW/NAT)
 permit ip any any
!
interface GigabitEthernet0/0/0
 ip access-group ACL_VPN0_DIA_IN in
 ip verify unicast source reachable-via rx`
      },
      {
        title: 'Checking CoPP Drop Counters & CPU Protection (Simulated evidence)',
        label: 'Checking CoPP Drop Counters & CPU Protection (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show policy-map control-plane | include Class-map|conformed|exceeded|drop
show ip interface GigabitEthernet0/0/0 | include verify
show processes cpu sorted | include CPU|IOSD|QFP
! Expected: Control-plane BFD/OMP/DTLS class has 0 drops; flood noise policed`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip interface` confirms uRPF active (`rx` strict mode on single-homed DIA), `ACL_VPN0_DIA_IN` drops spoofed RFC 1918 bogons, and `show policy-map control-plane` confirms zero drops on protected BFD/OMP queues.',
    troubleshooting: [
      {
        symptom: 'Legitimate SD-WAN hub tunnel drops intermittently right after enabling strict uRPF on both hub Internet interfaces',
        causes: ['Asymmetric ISP routing delivers remote spoke outer IPsec packet on `ISP-2` while the hub’s best route to that spoke IP points out `ISP-1`.', 'Strict uRPF (`rx`) drops the packet as "spoofed".'],
        resolution: ['Switch hub multihomed interfaces from strict (`rx`) to **loose uRPF (`any`)**, or fix routing symmetry with per-ISP PBR/BGP.', 'Verify dropped counter delta via `show ip interface | include drop`.']
      },
      {
        symptom: 'cEdge CPU spikes to 95% and BFD tunnels flap during a public IP scan/flood even though link speed is only 20% used',
        causes: ['Flood packets (ICMP/UDP/SSH probes) are **punted to the control CPU** because CoPP policing is absent or too permissive.', 'Missing `no allow-service` restrictions on public DIA `tunnel-interface`.'],
        resolution: ['Apply/tighten **CoPP (`control-plane`)** rate limits for non-essential punt traffic while prioritizing `DTLS/TLS/BFD/OMP`.', 'Disable all unnecessary `allow-service` protocols on `VPN 0` and engage ISP upstream scrubbing if volumetric.']
      }
    ],
    interviewQA: [
      { q: 'Why does CoPP save a branch router from going offline during a flood even when the WAN link is not full?', a: 'B1-B2: Because CoPP caps junk packets aimed at the router’s brain so routing and tunnel checks still get through. Senior Detail: Low-PPS floods targeting router management, unknown IKE, or malformed headers get **punted from QFP to the Route Processor CPU**. Without **CoPP**, CPU hits 100% and drops **BFD/OMP/DTLS**, tearing down the entire SD-WAN overlay.', difficulty: 'Principal' },
      { q: 'When must you choose loose uRPF (`any`) instead of strict uRPF (`rx`)?', a: 'B1-B2: Whenever traffic might arrive on one internet link even though replies leave on another. Senior Detail: **Strict uRPF (`rx`)** verifies the source IP routes back out the exact receiving interface—perfect for single-homed stub branches. **Loose uRPF (`any`)** checks only that *any* valid route exists in the RIB/FIB, avoiding accidental drops on asymmetric dual-ISP hubs.', difficulty: 'Senior' },
      { q: 'Why can’t a branch router stop a 50 Gbps volumetric DDoS attack by itself?', a: 'B1-B2: Because the ISP wire leading into your building fills up completely before your router even sees the packets. Senior Detail: On-box ACLs, uRPF, and CoPP only discard traffic *after* it arrives on the local interface. Volumetric attacks exceeding local CIR must be mitigated **upstream** via ISP scrubbing centers or BGP Flowspec/RTBH.', difficulty: 'Senior' },
      { q: 'Why do we drop RFC 1918 source addresses on a public Internet DIA ingress ACL?', a: 'B1-B2: Because private home/office addresses should never appear coming from the real public internet. Senior Detail: Private RFC 1918 (`10/8`, `172.16/12`, `192.168/16`) and loopback/link-local addresses are unroutable on the public Internet. Dropping them at ingress eliminates a classic IP-spoofing vector immediately.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Public DIA Edge Protection Audit',
      objectives: ['Design bogon ACL, strict/loose uRPF, and CoPP protection tiers', 'Distinguish on-box CPU protection from upstream DDoS scrubbing'],
      steps: [
        'Choose `strict` vs `loose` uRPF for (a) single-ISP retail DIA branch and (b) dual-ISP multihomed DC hub.',
        'Draft CoPP classes separating `CRITICAL (BFD/OMP/DTLS)` from `RATE-LIMITED (ICMP/SSH/Unknown)`.',
        'Document ISP escalation criteria for triggering upstream RTBH/scrubbing during a volumetric flood.'
      ]
    },
    references: [
      { label: 'RFC 3704 — Ingress Filtering for Multihomed Networks (uRPF)', url: REFS.rfc3704 },
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide', url: REFS.sdwanSec }
    ]
  });

  // =========================================================================
  // 25. Troubleshooting ZBFW Drops, DIA NAT Exhaustion & SIG Tunnel Flaps
  // =========================================================================
  addTopic(cisco, CAT, SUB_SEC, {
    id: 'sdwan5d1-sec-tshoot-zbfw-nat-drop',
    title: 'Troubleshooting ZBFW Drops, DIA NAT Exhaustion & SIG Tunnel Flap Incidents',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute a rapid, structured diagnostic playbook for the three highest-severity SD-WAN security incidents: silent ZBFW packet drops, VPN 0 DIA NAT port exhaustion, and flapping SIG/SSE IPsec tunnels.',
    tags: ['SD-WAN', 'Troubleshooting', 'ZBFW', 'NAT Exhaustion', 'SIG Flap', 'Incident Response'],
    overview: 'Production SD-WAN security outages rarely scream their exact cause. Users simply report *"the Internet is broken for half the floor"* or *"apps stall randomly every 2 minutes."* Mastering the exact CLI correlation across **`show policy-firewall drop-stats`**, **`show ip nat statistics`**, **`show sdwan sig summary`**, and **IOS-XE `packet-trace`** isolates ZBFW drops, PAT exhaustion, and SIG flaps in minutes.',
    keyConcepts: [
      { term: 'Signature 1: ZBFW Silent Drop (`drop-stats`)', detail: 'Symptoms: selective apps/ports fail cleanly while pings or unrelated flows pass; routing table and BFD look 100% green. Proof: rising counters inside **`show policy-firewall drop-stats`** (`no zone-pair`, `invalid TCP state`, `class-default drop`) and `FWP2` syslog events.' },
      { term: 'Signature 2: DIA NAT / PAT Exhaustion', detail: 'Symptoms: new HTTPS/DNS connections fail intermittently during peak hours while existing sessions stay alive! Proof: **`show ip nat statistics`** shows high active translations (`~50k–64k` per single public IPv4) or rising **`misses` / `allocation failures`**, often triggered by aggressive UDP/DNS leaks or long idle TCP timeouts.' },
      { term: 'Signature 3: SIG/SSE IPsec Tunnel Flap', detail: 'Symptoms: periodic 10–30 second Internet freezes across the entire branch followed by sudden recovery. Proof: **`show sdwan sig summary`**, **`show endpoint-tracker`**, and **`show crypto ikev2 sa`** reveal DPD timeouts, rekey mismatches, ISP NAT-T port eviction, or POP failover loops.' }
    ],
    architectureDetails: [
      { term: 'Triage Decision Order (Stop Guessing)', title: 'Triage Decision Order (Stop Guessing)', detail: 'Run in strict order: **(1) Underlay/VPN 0 health** (`show sdwan bfd summary`, ISP ping), **(2) SIG Tunnel state** (`show sdwan sig summary`, `endpoint-tracker`), **(3) NAT pool health** (`show ip nat statistics` misses/drops), **(4) ZBFW drops** (`show policy-firewall drop-stats`), **(5) Single-flow FIA `packet-trace`** showing the exact drop reason string!' },
      { term: 'Preventing NAT Exhaustion Permanently', title: 'Preventing NAT Exhaustion Permanently', detail: 'On large branches (>250–500 users), never rely on one public IPv4 with default **24-hour TCP NAT timeout**! Tune timeouts responsibly (`tcp 3600`, `udp 120`, `dns 30`) and expand to a small **public IP NAT pool (`/29` or `/28`)** when user concurrency climbs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never execute **`clear ip nat translation *`** or **`clear crypto ikev2 sa`** blindly on a live peak-hour headquarters router without change approval—it instantaneously drops every active user session across the building! Target single suspect hosts or wait for maintenance windows.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture baseline drop counters (`show policy-firewall drop-stats`, `show ip nat statistics`) **before** any remediation tweak. Verify counter stops incrementing *post-fix*, clear temporary conditional `packet-trace` filters, and log root cause cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Unified 3-Incident Security Triage CLI Block (Simulated evidence)',
        label: 'Unified 3-Incident Security Triage CLI Block (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === 1. ZBFW Drops ===
show policy-firewall drop-stats
show policy-firewall stats zone-pair
! === 2. DIA NAT / PAT Exhaustion ===
show ip nat statistics | include Total|hits|misses|expired|pool
show ip nat translations | count
! Watch for misses > 0 or single IP approaching ~55k-64k ports
! === 3. SIG / SSE Tunnel Flaps ===
show sdwan sig summary
show endpoint-tracker
show crypto ikev2 sa | include Status|UP-ACTIVE|DOWN
show logging | include IKEV2|FWP2|NAT|TRACKER`
      },
      {
        title: 'Single-Flow FIA Drop Reason Proof (Simulated evidence)',
        label: 'Single-Flow FIA Drop Reason Proof (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
debug platform condition ipv4 10.20.10.44/32 both
debug platform packet-trace packet 16 fia-trace
debug platform packet-trace enable
debug platform condition start
! Reproduce failed connection once, then stop & inspect drop reason:
debug platform condition stop
show platform packet-trace packet 0 decode | include DROP|ZBFW|NAT|IPSEC
! Clean up immediately:
no debug platform condition ipv4 10.20.10.44/32 both`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Unified CLI checks immediately pinpoint the exact failing plane—either a rising `ZBFW` drop counter, non-zero `NAT misses` near port exhaustion, or a flapping `SIG` tracker/IKEv2 SA—confirmed deterministically by FIA `packet-trace`.',
    troubleshooting: [
      {
        symptom: 'At 10:00 AM daily, new web connections fail across a 450-user branch while existing Teams calls stay connected',
        causes: ['**Single-IP PAT port exhaustion**: ~60k+ ephemeral ports tied up by heavy browser tabs, SaaS polling, and long idle TCP NAT timeouts.', '`show ip nat statistics` reveals rising `misses` / allocation failures.'],
        resolution: ['Tune NAT idle timers (`ip nat translation tcp-timeout 3600`, `udp-timeout 120`, `dns-timeout 30`) carefully.', 'Request a `/29` or `/28` public IP pool from the ISP and convert overload to a multi-IP NAT pool.']
      },
      {
        symptom: 'SIG tunnel flaps between UP and DOWN every few minutes with `endpoint-tracker` timeouts',
        causes: ['Transient ISP packet loss/jitter hits aggressive tracker probe timeouts, triggering unnecessary POP failover.', 'IKEv2 lifetime/DPD mismatch with the cloud SSE POP or NAT-T UDP timeout on upstream modem.'],
        resolution: ['Inspect `show endpoint-tracker` and `show logging | include IKEV2|TRACKER` to distinguish probe loss vs crypto DPD failure.', 'Align IKEv2 DPD/rekey timers with SSE vendor guidance and tune tracker `multiplier` / `interval` slightly to absorb minor ISP jitter.']
      }
    ],
    interviewQA: [
      { q: 'What single symptom immediately screams DIA NAT/PAT port exhaustion instead of a dead ISP link?', a: 'B1-B2: Existing phone calls and open pages keep working fine, while *brand-new* connections fail randomly during busy hours. Senior Detail: Already-allocated NAT translations continue forwarding until timeout, whereas new flows fail port allocation—showing up as rising `misses` inside `show ip nat statistics` when a single public IPv4 nears ~64k concurrent TCP/UDP ports.', difficulty: 'Principal' },
      { q: 'How do you prove with 100% certainty whether a packet was dropped by ZBFW, NAT, ACL, or routing?', a: 'B1-B2: Capture a single test connection inside the router’s packet tracer and read the exact drop reason. Senior Detail: Run a tightly filtered IOS-XE **`debug platform packet-trace` with `fia-trace`** for the exact source `/32`. The Feature Invocation Array output prints the exact feature name and drop reason (`DROP: ZBFW`, `NAT`, `ACL`, `IPSEC`) instead of relying on guesswork.', difficulty: 'Senior' },
      { q: 'Why should you NEVER run `clear ip nat translation *` blindly during a peak-hour incident?', a: 'B1-B2: Because it immediately kicks every single user in the office off the internet at once. Senior Detail: Clearing the entire NAT table tears down all live TCP, SaaS, voice, and VPN flows simultaneously—creating a huge reconnect storm that can actually worsen CPU/PAT exhaustion. Target specific stale hosts or adjust timeouts/pool size safely.', difficulty: 'Senior' },
      { q: 'How do you distinguish an IKEv2 crypto mismatch from an `endpoint-tracker` ISP jitter flap on a SIG tunnel?', a: 'B1-B2: A crypto mismatch stops the tunnel from ever staying up; a jitter flap causes it to switch back and forth briefly during network hiccups. Senior Detail: Correlate `show crypto ikev2 sa` / `stats` (look for auth/proposal/DPD errors) against `show endpoint-tracker` (look for probe timeout/RTT spikes). Crypto mismatches usually fail permanently with `NO_SA`, while jitter flaps oscillate `UP -> DOWN -> UP` cleanly.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Rapid Triage Playbook for Three Simulated Branch Outages',
      objectives: ['Differentiate ZBFW, NAT exhaustion, and SIG flap evidence cleanly', 'Formulate safe non-disruptive remediation steps'],
      steps: [
        'Case 1: `show policy-firewall drop-stats` increments `no zone-pair` during inter-VPN print jobs — specify fix.',
        'Case 2: `show ip nat statistics` shows `63,400` active translations and `1,250` misses at 10 AM — specify timer + pool fix.',
        'Case 3: `show endpoint-tracker` toggles Primary SIG POP DOWN/UP every 3 minutes while `ping` shows 2% loss — specify fix.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide (ZBFW / NAT / SIG)', url: REFS.sdwanSec },
      { label: 'Cisco Support — Troubleshoot Application-Aware Routing & Data Plane', url: REFS.sdwanTroubleshoot }
    ]
  });

})();
