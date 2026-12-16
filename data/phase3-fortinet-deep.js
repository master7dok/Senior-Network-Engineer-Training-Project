// Phase 3 Deep Fortinet Topics (2 Principal Engineering Modules)
// Appends into existing window.LEARNING_HUB.vendors.find(v => v.id === 'fortinet').
(() => {
  const forti = (window.LEARNING_HUB && window.LEARNING_HUB.vendors || []).find(v => v.id === 'fortinet');
  if (!forti) return;

  const ensureSub = (catId, subId, subName, subSummary) => {
    const cat = forti.categories.find(c => c.id === catId);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subId);
    if (!sub) {
      sub = { id: subId, name: subName, summary: subSummary, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  // 1. FortiOS 7.4/7.6 ADVPN 2.0 on Loopback & BGP-per-Overlay Design, NP7 offload & licensing caveats
  const advpnSub = ensureSub(
    'fortinet-sdwan-vpn',
    'sdwan-advpn-2',
    'SD-WAN & ADVPN 2.0 Architecture',
    'SD-WAN zones, BGP-per-overlay, ADVPN 2.0 edge-initiated shortcuts, and loopback-anchored overlays.'
  );
  if (advpnSub && !advpnSub.topics.some(t => t.id === 'forti-advpn2-loopback')) {
    advpnSub.topics.push({
      id: 'forti-advpn2-loopback',
      title: 'FortiOS 7.4/7.6 ADVPN 2.0 on Loopback & BGP-per-Overlay Design, NP7 Offload & Licensing Caveats',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-16',
      tags: ['FortiOS 7.6', 'ADVPN 2.0', 'Loopback', 'BGP-per-Overlay', 'NP7', 'SD-WAN', 'Shortcut'],
      overview: 'FortiOS 7.4.2+ and 7.6 introduce ADVPN 2.0, shifting shortcut negotiation from hub-driven IKEv2 Shortcut-Offer/Query signaling to spoke-driven path-management probes (`edge-discovery` & `auto-discovery-sender` / `receiver` with `advpn-version 2`). Pairing ADVPN 2.0 with Loopback-anchored overlays vs BGP-per-Overlay simplifies multi-ISP hub redundancy, but introduces critical NP7 IPsec offload caveats, loopback-to-WAN NAT/policy rules, and FortiGuard/SD-WAN licensing considerations.',
      keyConcepts: [
        {
          term: 'ADVPN 1.0 vs ADVPN 2.0 (Edge Discovery)',
          detail: 'In ADVPN 1.0, spokes rely on the Hub to trigger shortcut offers and lack independent multi-overlay quality visibility between spokes. In ADVPN 2.0 (`set advpn-version 2`), spokes build dynamic shortcuts and run SD-WAN SLA health-checks directly across shortcut paths to steer traffic per-app.'
        },
        {
          term: 'Loopback Overlay vs BGP-per-Overlay',
          detail: 'In BGP-per-Overlay, each WAN underlay (ISP1, ISP2) terminates a separate IPsec tunnel with its own `/30` or unnumbered BGP peering and SD-WAN member. In Loopback design, IPsec tunnels terminate on a Hub Loopback interface (or spoke loopback) enabling single BGP peering over loopback with `net-device disable` + `exchange-ip-addrv4`, reducing BGP session count at scale.'
        },
        {
          term: 'NP7 Offload & Loopback IPsec Caveat',
          detail: 'When terminating IPsec on a Loopback interface or using `net-device disable` with SD-WAN, verify hardware-specific NP7 SPU behavior: loopback-sourced/terminated traffic may incur an internal hairpin or require `set npu-offload enable` + `allow-traffic-redirect` checks; software-switch or mismatched MTU/PMTUD breaks NP7 fastpath.'
        },
        {
          term: 'Licensing & Feature Entitlement Caveats',
          detail: 'Basic IPsec/BGP/SD-WAN/ADVPN 2.0 are included in base FortiOS without extra per-tunnel fees, but **SD-WAN Cloud Orchestrator / FortiManager SD-WAN Overlay**, **Application Steering (ISDB/AppDB)**, and **FortiGuard IPS/UTM** on spoke-to-spoke shortcuts require active FortiGuard/FMG entitlements.'
        }
      ],
      architectureDetails: [
        'BGP-per-Overlay remains the most deterministic model for strict SD-WAN SLA steering: `H1-ISP1` and `H1-ISP2` each carry an independent eBGP/iBGP session with `route-map` / `community` tags (`65000:1` for ISP1, `65000:2` for ISP2), allowing SD-WAN `sla` rules to steer spoke-to-spoke shortcuts cleanly.',
        'ADVPN 2.0 on Loopback (`set advpn-version 2` in `config vpn ipsec phase1-interface`): requires `set net-device disable` on Hub dialup phase1, `set mode-cfg enable` or `exchange-ip-addrv4`, and `set add-route disable` (since BGP/IBGP with `route-reflector-client` distributes spoke prefixes).',
        'MTU & Fragmentation rule for NP7 + ADVPN 2.0: set `set tcp-mss 1360` (or `1350`) on firewall policies facing the overlay and `set honor-df enable` / `ipsec-over-nat` awareness so PMTUD blackholes do not stall spoke-to-spoke shortcuts.'
      ],
      cliConfigs: [
        {
          title: 'FortiOS 7.4/7.6 Hub Dialup Phase1 & BGP-per-Overlay for ADVPN 2.0',
          platform: 'FortiOS CLI (7.4.4+ / 7.6)',
          code: `config vpn ipsec phase1-interface
  edit "H1-ISP1"
    set type dynamic
    set interface "wan1"
    set ike-version 2
    set peertype any
    set net-device disable
    set proposal aes256gcm-prfsha256
    set auto-discovery-sender enable
    set advpn-version 2
    set exchange-ip-addrv4 10.255.1.1
    set psksecret <PSK>
  next
end

config router bgp
  set as 65100
  set router-id 10.255.1.1
  config neighbor-group
    edit "SPOKES-ISP1"
      set remote-as 65100
      set route-reflector-client enable
      set next-hop-self enable
    next
  end
  config neighbor-range
    edit 1
      set prefix 10.255.1.0 255.255.255.0
      set neighbor-group "SPOKES-ISP1"
    next
  end
end`
        },
        {
          title: 'Verify ADVPN 2.0 Shortcut State, BGP Overlay & NP7 Offload',
          platform: 'FortiOS Diagnostic CLI',
          code: `# Verify ADVPN 2.0 dynamic shortcut tunnels & parent phase1
get vpn ipsec tunnel summary
diagnose vpn ike gateway list name H1-ISP1

# Verify BGP overlay routes & next-hop resolution to spoke tunnel IP
get router info bgp summary
get router info routing-table 10.20.0.0/16

# Verify NP7 hardware offload on shortcut traffic
diagnose sys session filter dst 10.20.5.10
diagnose sys session list`
        }
      ],
      expected: 'Simulated verification: `get vpn ipsec tunnel summary` shows both the parent Hub tunnel and dynamic `H1-ISP1_0` spoke-to-spoke shortcut `UP`, `get router info bgp summary` shows `Established`, and `diagnose sys session list` shows `ofld-orig` / `ofld-reply` on NP7.',
      troubleshooting: [
        {
          symptom: 'ADVPN 2.0 shortcut forms between Spoke A and Spoke B, but traffic still hairpins through the Hub.',
          causes: [
            'BGP `next-hop-self` is enabled on the Hub route-reflector for spoke-to-spoke routes (overwriting the originating spoke’s tunnel IP with the Hub’s IP) — note: `next-hop-self` should NOT overwrite iBGP-learned spoke routes on a Route Reflector (`next-hop-unchanged` / default iBGP RR behavior is required for shortcuts).',
            'SD-WAN service rule prioritizes the Hub overlay member or lacks `tie-break fib-best-match` / shortcut interface in the SD-WAN zone.',
            'Spoke firewall policy blocks spoke-to-spoke overlay zone traffic.'
          ],
          resolution: [
            'Check `get router info bgp network <spoke-prefix>` on Spoke A: the BGP next-hop MUST be Spoke B’s overlay IP, not the Hub.',
            'Verify `diagnose sys sdwan service` and confirm both parent and shortcut dynamic tunnels inherit the SD-WAN zone policy.'
          ]
        },
        {
          symptom: 'Large HTTPS/SMB transfers stall immediately after ADVPN 2.0 shortcut activation on NP7 hardware.',
          causes: [
            'Path MTU differs between the Hub underlay and direct spoke-to-spoke ISP path, and ICMP Fragmentation Needed is dropped before reaching endpoints.',
            'Asymmetric NAT-T / UDP 4500 pinhole timeout on an intermediate ISP CGNAT.'
          ],
          resolution: [
            'Apply `set tcp-mss-sender 1350` and `set tcp-mss-receiver 1350` on the overlay firewall policy, and test with `execute ping-options df-bit yes` + `data-size` sweep.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What problem does ADVPN 2.0 solve compared to ADVPN 1.0 in multi-ISP SD-WAN deployments?',
          a: 'In ADVPN 1.0, shortcut creation is Hub-driven and spokes cannot independently measure or steer across multiple direct spoke-to-spoke shortcut overlays using SD-WAN SLAs. ADVPN 2.0 (`advpn-version 2`) adds spoke-initiated edge discovery and direct SD-WAN health-check probing over shortcuts, enabling per-application brownout steering between spokes.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `next-hop-self` on a Hub BGP Route Reflector break ADVPN shortcut routing?',
          a: 'For ADVPN shortcuts to trigger, Spoke A must see Spoke B’s overlay IP as the BGP next-hop so traffic initially routes toward the Hub via the overlay and triggers shortcut negotiation to Spoke B. If the Hub RR rewrites the next-hop to itself, spokes never learn each other’s overlay next-hop.',
          difficulty: 'Principal'
        },
        {
          q: 'What licensing and NP7 offload caveats apply when deploying ADVPN 2.0 at scale?',
          a: 'Core IPsec, BGP, and ADVPN 2.0 require no per-tunnel license, but FortiGuard ISDB/AppDB steering and IPS/AV inspection on shortcuts require active FortiGuard entitlements. On NP7 hardware, loopback-anchored tunnels and improper MTU/MSS can cause CPU hairpins or PMTUD stalls unless `npu-offload` and `tcp-mss` clamping are verified.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build & Verify an ADVPN 2.0 BGP-per-Overlay Shortcut',
        objectives: [
          'Configure Hub dialup IPsec with `advpn-version 2` and iBGP Route Reflector preserving spoke next-hops.',
          'Trigger a spoke-to-spoke shortcut and verify NP7/session state and BGP next-hop.'
        ],
        steps: [
          'Deploy 1 Hub and 2 Spokes in an isolated lab with two WAN overlays (`ISP1`, `ISP2`).',
          'Verify iBGP neighbor establishment and confirm Spoke A learns Spoke B’s LAN prefix with Spoke B’s overlay IP as next-hop.',
          'Generate traffic from Spoke A to Spoke B and inspect `get vpn ipsec tunnel summary` to confirm the dynamic shortcut comes UP and latency drops.'
        ]
      },
      references: [
        { label: 'FortiOS 7.6 Administration Guide: ADVPN 2.0', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/519904/advpn-2-0' },
        { label: 'FortiOS 7.4 SD-WAN & ADVPN BGP-per-Overlay Architecture', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/sd-wan-architecture-for-enterprise/181301/introduction' }
      ]
    });
  }

  // 2. FortiGate OT / IEC 62443 / NIS2 Zero-Trust Segmentation, Virtual Patching & Audit
  const otSub = ensureSub(
    'fortios-architecture-security',
    'ot-iec62443-segmentation',
    'OT / IEC 62443 & NIS2 Security',
    'Industrial OT segmentation, Purdue Zones & Conduits, Virtual Patching IPS, and NIS2 audit readiness on FortiGate.'
  );
  if (otSub && !otSub.topics.some(t => t.id === 'forti-ot-iec62443-nis2')) {
    otSub.topics.push({
      id: 'forti-ot-iec62443-nis2',
      title: 'FortiGate OT / IEC 62443 / NIS2 Zero-Trust Segmentation, Virtual Patching & Audit',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-16',
      tags: ['FortiGate OT', 'IEC 62443', 'NIS2', 'Purdue Model', 'Virtual Patching', 'Modbus', 'OPC-UA', 'Virtual Wire'],
      overview: 'Industrial OT environments (SCADA, PLCs, HMIs) rarely tolerate rebooting legacy controllers for OS patching, yet EU NIS2 and IEC 62443-3-3 mandate strict Zone & Conduit segmentation, protocol-aware deep inspection, and immutable audit trails. FortiGate OT Security Service (with Industrial Signatures for Modbus, DNP3, S7comm, OPC-UA, EtherNet/IP) enables zero-downtime Virtual Wire Pair (VWP) insertion, read-only vs write-command IPS enforcement, and virtual patching.',
      keyConcepts: [
        {
          term: 'IEC 62443 Zones & Conduits (Purdue Levels 0–3.5)',
          detail: 'Map Purdue Level 3.5 (IT/OT DMZ), Level 3 (Site Operations/Historian), and Level 1–2 (Cell/Area PLCs & HMIs) into isolated FortiGate VDOMs or Security Zones, permitting only explicitly whitelisted Conduits (e.g., Historian pull via OPC-UA, never direct IT-to-PLC).'
        },
        {
          term: 'Virtual Wire Pair (Transparent L2 Insertion)',
          detail: 'To segment an existing flat plant network without re-IPing PLCs or changing default gateways, deploy FortiGate in Virtual Wire Pair (VWP) mode inline between cell switches and plant core—enforcing full IPS/OT protocol inspection at L2 with zero L3 routing changes.'
        },
        {
          term: 'Virtual Patching via OT IPS Signatures',
          detail: 'When a PLC/HMI has a known CVE (e.g., Siemens S7comm or Rockwell EtherNet/IP vulnerability) that cannot be patched until the annual plant shutdown, apply FortiGuard OT Security IPS signatures in `ips-sensor` to block exploit payloads in transit.'
        },
        {
          term: 'NIS2 Article 21 Compliance & Audit Evidence',
          detail: 'NIS2 mandates supply-chain/remote-access MFA, network segmentation, vulnerability handling, and 24h/72h incident reporting. FortiAnalyzer + FortiGate OT logs provide immutable protocol-level audit trails, asset discovery, and policy-hit verification.'
        }
      ],
      architectureDetails: [
        'Safe OT deployment pattern: Always start new OT IPS/Application Control policies in **Monitor-only** (`set action monitor` / `log-only`) for 14–30 days to baseline legitimate PLC polling intervals, engineering workstation (EWS) uploads, and Modbus/S7 function codes before switching to `block` on unauthorized write commands.',
        'Function-code granularity: FortiGate OT Application Control distinguishes **Read** (`Modbus Read Holding Registers`) from **Write/Control** (`Modbus Write Single Coil`, `S7comm CPU Stop`). Permit HMI-to-PLC reads while blocking writes from any source except the authorized Engineering Workstation.',
        'IT/OT DMZ (Purdue Level 3.5) rule: Terminate all vendor remote maintenance (ZTNA / MFA jump host) in Level 3.5 DMZ—never allow direct VPN/RDP from corporate IT or internet straight into Level 1/2 PLC subnets.'
      ],
      cliConfigs: [
        {
          title: 'Virtual Wire Pair & OT IPS Virtual Patching Policy',
          platform: 'FortiOS 7.4/7.6 (OT Security Entitlement Required)',
          code: `# 1. Create Virtual Wire Pair for zero-reIP inline cell segmentation
config system virtual-wire-pair
  edit "VWP-CELL-A"
    set member "port3" "port4"
  next
end

# 2. Configure OT Virtual Patching IPS Sensor (monitor first, then block)
config ips sensor
  edit "OT-PLC-VIRTUAL-PATCH"
    set scan-botnet-connections block
    config entries
      edit 1
        set rule 51234 51235
        set status enable
        set action block
        set log enable
      next
      edit 2
        set severity critical high
        set protocol "Modbus" "S7comm" "OPC-UA"
        set action monitor
      next
    end
  next
end

# 3. Apply VWP Policy with OT IPS & Application Control
config firewall policy
  edit 201
    set name "CELL-A-HMI-TO-PLC"
    set srcintf "port3"
    set dstintf "port4"
    set srcaddr "HMI_SUBNET"
    set dstaddr "PLC_CELL_A"
    set action accept
    set schedule "always"
    set service "MODBUS" "S7COMM"
    set utm-status enable
    set ips-sensor "OT-PLC-VIRTUAL-PATCH"
    set logtraffic all
  next
end`
        },
        {
          title: 'Verify OT Asset Discovery, IPS Hits & NIS2 Audit Logs',
          platform: 'FortiOS Diagnostic CLI',
          code: `# Check OT Industrial signature database version & entitlement
diagnose autoupdate versions | grep -A 5 "Industrial"

# Inspect detected OT devices / MAC-to-protocol inventory
diagnose user device list

# Check IPS engine stats & blocked OT virtual-patch events
diagnose ips stats
execute log filter category utm-ips
execute log display`
        }
      ],
      expected: 'Simulated verification: `diagnose autoupdate versions` shows an active Industrial Security DB, `execute log display` records allowed `Modbus` read events from the HMI and blocked unauthorized write/exploit attempts without interrupting cyclic PLC traffic.',
      troubleshooting: [
        {
          symptom: 'PLC cyclic communication (PROFINET / EtherNet/IP) experiences jitter or timeout after inserting FortiGate inline.',
          causes: [
            'Real-time cyclic Layer 2 protocols (e.g., PROFINET RT/IRT) with sub-10ms deadlines were routed through CPU-based deep inspection instead of hardware-bypassed or separated from supervisory Level 2/3 traffic.',
            'IPS sensor was enabled in blocking mode without baselining bursty HMI polling.'
          ],
          resolution: [
            'Keep deterministic Level 0/1 I/O rings (PROFINET/MRP/PRP) on dedicated industrial switches below the FortiGate; place the FortiGate Conduit at the Cell/Area boundary (Level 2 <-> Level 3).',
            'Use `set action monitor` during baseline and verify `diagnose sys session list` for NPU/flow behavior.'
          ]
        },
        {
          symptom: 'OT IPS signatures do not match or update on an air-gapped plant FortiGate.',
          causes: [
            'The plant FortiGate has no path to FortiGuard and lacks an air-gapped FortiManager / offline `.pkg` Industrial DB update.'
          ],
          resolution: [
            'Configure a local FortiManager in the Level 3.5 DMZ as a closed-network FortiGuard Distribution Server (FDS) or upload signed offline Industrial Signature packages via FortiGate CLI/GUI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you segment a brownfield OT plant with hardcoded PLC IPs without taking a routing outage?',
          a: 'Deploy FortiGate in Virtual Wire Pair (VWP) mode inline between the cell switch and plant distribution. VWP operates transparently at Layer 2 without requiring IP renumbering or gateway changes, while still applying full stateful policy, OT Application Control, and IPS Virtual Patching.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is "Monitor Mode" mandatory before enabling blocking OT IPS or Application Control policies?',
          a: 'Legacy PLCs and SCADA HMIs often use non-standard or vendor-customized Modbus/S7/OPC-UA sequences. Switching straight to `block` can halt physical plant processes. Running in `monitor` mode for a full production cycle baselines legitimate function codes before enforcing `block` on unauthorized writes.',
          difficulty: 'Senior'
        },
        {
          q: 'How does FortiGate OT architecture support EU NIS2 Article 21 and IEC 62443 requirements?',
          a: 'It enforces IEC 62443 Zones and Conduits with Level 3.5 IT/OT DMZ isolation, provides Virtual Patching for unpatchable legacy PLCs, enforces MFA/ZTNA for vendor remote access, and streams protocol-level logs to FortiAnalyzer for NIS2 incident reporting and audit evidence.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Virtual Wire Pair OT Segmentation & Modbus Write Blocking',
        objectives: [
          'Insert a FortiGate Virtual Wire Pair between a simulated HMI and PLC.',
          'Baseline Modbus traffic in Monitor mode, then block unauthorized write function codes.'
        ],
        steps: [
          'Configure `VWP-CELL-A` bridging `port3` and `port4` in an isolated lab.',
          'Send simulated Modbus Read Holding Registers (FC 03) and Write Single Register (FC 06) traffic through the VWP with `ips-sensor` in `monitor` mode.',
          'Switch the unauthorized write rule to `block`, repeat both commands, and verify FC 03 succeeds while FC 06 is logged and dropped.'
        ]
      },
      references: [
        { label: 'FortiOS Operational Technology (OT) Security Service', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/new-features/838871/operational-technology-security-service-7-4-1' },
        { label: 'Fortinet OT Security Reference Architecture (IEC 62443)', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/954635/virtual-wire-pair' }
      ]
    });
  }

  if (Array.isArray(window.FT_PATHS) && Array.isArray(window.FT_PATHS[2]) && window.FT_PATHS[2].length) {
    window.FT_PATHS[2][window.FT_PATHS[2].length - 1] += ' forti-advpn2-loopback forti-ot-iec62443-nis2';
  }
  if (Array.isArray(window.FT_INTERVIEWS)) {
    const advpnRow = window.FT_INTERVIEWS.find(r => /ADVPN|SD-WAN/i.test(r[0]));
    if (advpnRow && !advpnRow[1].includes('forti-advpn2-loopback')) advpnRow[1] += ' forti-advpn2-loopback';
    const otRow = window.FT_INTERVIEWS.find(r => /OT|Plant|Industrial/i.test(r[0])) || window.FT_INTERVIEWS[window.FT_INTERVIEWS.length - 1];
    if (otRow && !otRow[1].includes('forti-ot-iec62443-nis2')) otRow[1] += ' forti-ot-iec62443-nis2';
  }
})();
