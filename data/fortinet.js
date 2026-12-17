window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.vendors.push({
  id: 'fortinet',
  name: 'Fortinet',
  shortCode: 'FORTI',
  icon: '🟥',
  accentColor: '#ee3124',
  tagline: 'FortiOS 7.4/7.6 SPU NP7 Offloading, Flow/Proxy Inspection, SD-WAN ADVPN 2.0, FGCP HA & FortiManager',
  versionFocus: 'FortiOS 7.4 / 7.6 · NP7 SPU · ADVPN 2.0 · FortiManager 7.6 · FortiAnalyzer 7.6 (2026–2027)',
  estimatedHours: 36,
  officialDocs: [
    { label: 'FortiGate / FortiOS 7.6 Administration Guide', url: 'https://docs.fortinet.com/product/fortigate/7.6' },
    { label: 'FortiGate / FortiOS 7.4 Administration Guide', url: 'https://docs.fortinet.com/product/fortigate/7.4' },
    { label: 'FortiOS Hardware Acceleration (SPU / NP7 / CP9)', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/hardware-acceleration/448300/hardware-acceleration' },
    { label: 'FortiOS 7.6 SD-WAN & ADVPN 2.0 Architecture', url: 'https://docs.fortinet.com/product/fortigate/7.6' },
    { label: 'FortiManager 7.6 Documentation Library', url: 'https://docs.fortinet.com/product/fortimanager/7.6' },
    { label: 'FortiAnalyzer 7.6 Documentation Library', url: 'https://docs.fortinet.com/product/fortianalyzer/7.6' }
  ],
  categories: [
    {
      id: 'fortios-architecture-security',
      name: 'FortiOS 7.4/7.6 Architecture, SPU & Security Inspection',
      icon: '⚡',
      summary: 'SPU/NP7 hardware offloading (Fastpath vs NPU vs CPU), Flow-based vs Proxy-based inspection pipelines, Deep SSL Inspection, and ZTNA Access Proxy.',
      subcategories: [
        {
          id: 'spu-np7-packet-flow',
          name: 'SPU / NP7 Hardware Offloading & Packet Flow',
          summary: 'ASIC-accelerated Fastpath vs CPU Slowpath, NP7 session offloading, and troubleshooting offload bypasses.',
          topics: [
            {
              id: 'fortios-spu-np7-offload',
              title: 'FortiOS 7.4/7.6 Architecture & SPU/NP7 Hardware Offloading',
              level: 'Principal',
              studyTime: '3 hours',
              tags: ['FortiOS 7.6', 'SPU', 'NP7', 'CP9', 'Fastpath', 'Hardware Offload'],
              overview: 'Master Fortinet’s custom ASIC Security Processing Unit (SPU) architecture—how Network Processors (NP7/NP6XLite), Content Processors (CP9), and SoC4/SoC5 chips separate CPU slow-path session setup from wire-speed NPU Fastpath forwarding, IPsec encryption, and hardware traffic shaping.',
              keyConcepts: [
                { term: 'NP7 (Network Processor 7)', detail: 'Purpose-built Fortinet ASIC powering F-series and G-series FortiGates (up to 200+ Gbps per NP7), handling L2/L3/L4 session fastpath, VXLAN/GRE, IPsec AES-GCM offload, DoS/CAPWAP offload, and hardware traffic shaping.' },
                { term: 'CP9 (Content Processor 9)', detail: 'Co-processor accelerating cryptographic operations (TLS/SSL handshake, Deep SSL Inspection, IPS pattern matching, and Antivirus signature scanning) offloaded from the general-purpose CPU.' },
                { term: 'CPU Slow Path vs NPU Fast Path', detail: 'First packet (SYN) enters the CPU kernel for route lookup, policy match, NAT, and session creation. If eligible (`auto-asic-offload enable`), the session tuple is programmed into NP7; subsequent packets bypass the CPU entirely at sub-microsecond latency.' },
                { term: 'IPSengine vs WAD Daemon', detail: 'Flow-based inspection streams packets via shared-memory `ipsengine` (allowing partial NPU/CP9 acceleration); Proxy-based inspection terminates TCP in the `wad` user-space daemon (preventing NPU Fastpath offload).' },
                { term: 'ISFW / Hardware Switch Matrix', detail: 'Internal Switch Fabric (ISF) interconnects physical ports to NP7 processors; mismatched port-to-NP bindings or software switches force CPU hairpins.' }
              ],
              architectureDetails: [
                'Packet lifecycle on NP7 FortiGates: 1) Ingress PHY -> ISF -> NP7; 2) Existing session? If YES and offloaded -> NP7 executes NAT/TTL/IPsec/Shaping -> Egress PHY (0% CPU); 3) If NO (new session) -> NP7 punts first packet to CPU Kernel -> Ingress DoS/RPF Check -> Routing Lookup (SD-WAN/FIB) -> Firewall Policy Lookup -> Session Table Allocation -> If Flow/No-UTM, program NP7 offload (`npu` flag set).',
                'Common reasons sessions fall back to CPU (never NPU-offloaded): Proxy-based security profiles (`wad`), `set auto-asic-offload disable` on firewall policy or IPsec phase1, software switch / VLAN-over-software-switch interfaces, or active packet sniffing (`diagnose sniffer` disables/bypasses offload on matched traffic!).',
                'Watch out during troubleshooting: running `diagnose sniffer packet` or `diagnose debug flow` while NP7 offload is active may show ONLY the first few packets (SYN/SYN-ACK) because subsequent offloaded packets never hit the CPU—temporarily set `set auto-asic-offload disable` on a test policy if you must capture full L4 payloads via `diagnose sniffer`.'
              ],
              cliConfigs: [
                {
                  title: 'Inspect NP7 Offload Status & Disable Offload Selectively for Capture',
                  platform: 'FortiOS CLI (7.4 / 7.6)',
                  code: `# Verify hardware SPU/NP7 offload status on live sessions
diagnose sys session filter dst 10.20.30.40
diagnose sys session list
# Look for: npu_state=0x00000000 / hook=out ... ofld-orig / ofld-reply

# Check NP7 processor stats, drops & HPE (Host Protection Engine)
diagnose npu np7 list
diagnose npu np7 session-stats
diagnose npu np7 dce-all 0

# Disable ASIC offload on a specific policy ONLY during deep packet troubleshooting
config firewall policy
  edit 105
    set auto-asic-offload disable
  next
end`
                }
              ],
              comparisonTable: {
                title: 'FortiGate Processing Paths: NPU Fastpath vs Flow CPU/CP9 vs Proxy WAD',
                headers: ['Path', 'Engine', 'Inspection Capabilities', 'Throughput / Latency Impact'],
                rows: [
                  ['NPU Fastpath', 'NP7 / NP6XLite ASIC', 'Stateful L4, NAT, IPsec AES-GCM, VXLAN, DoS, Shaping', 'Line-rate multi-100G, <10µs latency, 0% main CPU'],
                  ['Flow-Based UTM', 'CPU `ipsengine` + CP9', 'Single-pass IPS, Flow AV, App Control, Web Filter, TLS inspect', 'High throughput; TCP stays intact unless buffered'],
                  ['Proxy-Based UTM', 'CPU `wad` daemon + CP9', 'Full TCP termination, ICAP, DLP, Deep HTTP/SMTP rewrites, ZTNA', 'Highest CPU/RAM usage; no NP7 fastpath offload']
                ]
              },
              troubleshooting: [
                {
                  symptom: '`diagnose sniffer packet` shows only TCP SYN and SYN-ACK, then goes silent even though traffic is flowing.',
                  causes: [
                    'NP7 ASIC offloaded the established session after the handshake, bypassing the Linux kernel where `sniffer` hooks reside.'
                  ],
                  resolution: [
                    'Check `diagnose sys session list` for `ofld-orig`/`ofld-reply` flags.',
                    'Temporarily set `set auto-asic-offload disable` on the specific policy (remember to re-enable afterward!) or use SPAN/mirroring.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does `diagnose sniffer packet` sometimes stop showing packets right after the TCP 3-way handshake on a FortiGate?',
                  a: 'The initial SYN and SYN-ACK are processed by the CPU kernel (Slow Path) so FortiOS can perform routing, policy lookup, and session creation. Once established—assuming no proxy inspection is configured—FortiOS programs the session into the NP7 SPU ASIC (`auto-asic-offload`). Subsequent packets flow purely through the NP7 hardware Fastpath and never touch the CPU kernel where `diagnose sniffer` operates.',
                  difficulty: 'Principal'
                },
                {
                  q: 'What is the architectural difference between NP7 and CP9 in Fortinet SPU hardware?',
                  a: 'NP7 (Network Processor) sits inline at the network fabric handling packet-level fastpath forwarding, NAT, VXLAN, DoS mitigation, traffic shaping, and IPsec bulk encryption. CP9 (Content Processor) acts as a cryptographic and pattern-matching co-processor off the main CPU bus, accelerating SSL/TLS handshakes, Deep SSL Inspection, and IPS/Antivirus signature matching.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Verify Slow Path vs NP7/CP9 Offload Behavior',
                objectives: ['Observe session `npu` flags in `diagnose sys session list` across Flow vs Proxy policies.'],
                steps: [
                  'Create two test policies: Policy A (No UTM / Flow) and Policy B (Proxy-based Web Filter).',
                  'Generate HTTP/HTTPS transfers through each and compare `diagnose sys session list` offload flags and CPU `get system performance status`.'
                ]
              },
              references: [
                { label: 'FortiOS Hardware Acceleration Guide (NP7/CP9)', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/hardware-acceleration/448300/hardware-acceleration' }
              ]
            },
            {
              id: 'fortios-policy-inspection-ztna',
              title: 'Firewall Policies, Flow vs Proxy Inspection, SSL & ZTNA',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['Firewall Policy', 'Flow vs Proxy', 'SSL Inspection', 'ZTNA', 'FortiClient EMS'],
              overview: 'Configure FortiOS 7.4/7.6 NGFW Security Policies, contrast Flow-Based vs Proxy-Based inspection modes (including 2GB RAM model constraints in 7.4/7.6), engineer Deep SSL Inspection vs Certificate Inspection, and implement Zero Trust Network Access (ZTNA) Access Proxy.',
              keyConcepts: [
                { term: 'Flow-Based vs Proxy-Based Inspection', detail: 'Flow-based (default) inspects streams inline via `ipsengine` for max speed and lower RAM; Proxy-based terminates connections in `wad` for full header/content rewriting, ICAP, and ZTNA HTTP/TCP proxying.' },
                { term: '7.4 / 7.6 2GB Model Proxy Restrictions', detail: 'FortiOS 7.4.4 restricted proxy features on affected models with 2 GB RAM or less. Check model and patch exceptions, including email proxy support in 7.6.5. SSL VPN has a separate release history.' },
                { term: 'Certificate Inspection vs Deep Inspection', detail: 'Certificate Inspection inspects only TLS ClientHello SNI and server certificate CN/SAN without decrypting payload; Deep Inspection acts as MitM Sub-CA to decrypt TLS 1.3/1.2 for full IPS/AV/DLP visibility.' },
                { term: 'ZTNA Access Proxy', detail: 'Replaces legacy broad VPN access with per-application HTTPS/TCP reverse proxying (`vip` type `access-proxy`), verifying client device certificates and FortiClient EMS ZTNA Posture Tags on every session.' }
              ],
              architectureDetails: [
                'In FortiOS policies, always enable **RPF (Reverse Path Forwarding)** awareness (`strict` vs `feasible`—default `feasible` via `src-check`) when designing multi-homed SD-WAN/BGP gateways so asymmetric ingress doesn’t silently drop packets before policy evaluation.',
                'When running Flow-based SSL Deep Inspection, FortiOS uses `ipsengine` to decrypt and re-encrypt TLS streams while preserving original TCP sequence numbers—if an app fails SSL Deep Inspection due to pinning or ALPN/HTTP2 quirks, add it to the SSL Inspection Exempt list (`ssl-exempt`) rather than turning off Deep Inspection globally.',
                'Fortinet ZTNA integrates natively with **FortiClient EMS**: EMS pushes continuous device telemetry (OS patch level, AV running, domain-joined, vulnerability score) as **ZTNA Security Tags** to FortiGate, which enforces tag + SAML identity on each `access-proxy` connection.'
              ],
              cliConfigs: [
                {
                  title: 'Configure Deep SSL Inspection Profile & ZTNA Access Proxy Policy',
                  platform: 'FortiOS CLI (7.4 / 7.6)',
                  code: `config firewall ssl-ssh-profile
  edit "CORP-DEEP-INSPECT"
    config https
      set ports 443
      set status deep-inspection
      set min-allowed-ssl-version tls-1.2
      set unsupported-ssl-cipher block
    end
    set caname "Corp_SubCA_Cert"
    set untrusted-caname "Fortinet_CA_Untrusted"
  next
end

config firewall policy
  edit 10
    set name "OUTBOUND-CORP-INSPECTED"
    set srcintf "LAN"
    set dstintf "virtual-wan-link"
    set srcaddr "CORP_SUBNET"
    set dstaddr "all"
    set action accept
    set schedule "always"
    set service "ALL"
    set inspection-mode flow
    set utm-status enable
    set ssl-ssh-profile "CORP-DEEP-INSPECT"
    set av-profile "default"
    set ips-sensor "high_security"
    set webfilter-profile "CORP-WF"
    set nat enable
  next
end`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'WAD daemon (`wad`) spikes to 99% CPU on a FortiGate running Proxy-based policies or ZTNA.',
                  causes: [
                    'Excessive concurrent Deep-Inspected HTTPS sessions or memory leak in `wad` worker processes.',
                    'Large streaming media/software-update downloads routed through Proxy inspection without SSL exemptions.'
                  ],
                  resolution: [
                    'Inspect `diagnose sys top 2 20` and `diagnose wad stats memory`.',
                    'Bypass high-bandwidth streaming/OS-update categories in `ssl-exempt` or switch non-proxy rules to Flow-based inspection.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'When must you choose Proxy-Based inspection over Flow-Based inspection in FortiOS?',
                  a: 'Use **Flow-Based** (the default) for 90% of enterprise firewalling because it streams via `ipsengine`, minimizes latency/RAM, and scales cleanly. Choose **Proxy-Based** only when you specifically need capabilities requiring full TCP termination: ZTNA Access Proxy, explicit web proxy, ICAP offloading, HTTP header/URL rewriting, or strict inline DLP/Email content disarming.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Deploy Deep SSL Inspection & Exempt Pinned Domains',
                objectives: ['Configure a Sub-CA Deep Inspection profile, test TLS 1.3 inspection, and exempt a custom category.'],
                steps: [
                  'Upload an internal Sub-CA cert (`Corp_SubCA_Cert`) and configure `CORP-DEEP-INSPECT` with `tls-1.2` minimum.',
                  'Apply to an outbound Flow policy and verify decrypted URL/IPS logs in FortiGate Log & Report.',
                  'Exempt `*.microsoftupdate.com` under `ssl-exempt` and confirm bypass via browser certificate issuer check.'
                ]
              },
              references: [
                { label: 'FortiOS 7.6.3 Deep SSL Inspection Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/administration-guide/122078/deep-inspection' },
                { label: 'FortiOS 7.6.4 Security Profiles Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/680955/security-profiles' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'fortinet-sdwan-vpn',
      name: 'SD-WAN, ADVPN 2.0 & IPsec / Remote Access',
      icon: '🔀',
      summary: 'Fortinet Secure SD-WAN (Performance SLA probes, SD-WAN rules), ADVPN 2.0 dynamic shortcut tunnels, and the critical FortiOS 7.6 shift from SSL-VPN to IPsec/ZTNA.',
      subcategories: [
        {
          id: 'sdwan-advpn-2',
          name: 'Secure SD-WAN & ADVPN 2.0',
          summary: 'Performance SLA health probes, Lowest Cost / Best Quality SD-WAN rules, and dynamic Spoke-to-Spoke shortcut tunnels.',
          topics: [
            {
              id: 'fortinet-sdwan-advpn2',
              title: 'Fortinet SD-WAN (SLA Probes, Rules) & ADVPN 2.0 Dynamic Shortcuts',
              level: 'Principal',
              studyTime: '3 hours',
              tags: ['SD-WAN', 'Performance SLA', 'ADVPN', 'ADVPN 2.0', 'BGP', 'Overlay'],
              overview: 'Architect enterprise-scale Fortinet Secure SD-WAN overlays combining SD-WAN Zones, active Performance SLA probes (latency, jitter, packet loss), intelligent SD-WAN steering rules, and **ADVPN 2.0** (FortiOS 7.4/7.6) for distributed, SLA-aware dynamic spoke-to-spoke shortcut tunnels.',
              keyConcepts: [
                { term: 'SD-WAN Zones & Members', detail: 'Logical zones (`underlay-wan`, `overlay-hub`) grouping physical WAN links and IPsec overlay tunnels so firewall policies reference the SD-WAN zone rather than individual interfaces.' },
                { term: 'Performance SLA Health Checks', detail: 'Active probes (ICMP, HTTP, DNS, TWAMP) measuring real-time Latency, Jitter, and Packet Loss across every SD-WAN member, feeding SLA pass/fail bitmasks into steering rules and BGP Route-Tags.' },
                { term: 'SD-WAN Rule Modes', detail: '1) **Lowest Cost (SLA)**: prefers cheapest/highest-priority member meeting SLA target; 2) **Best Quality**: dynamically picks lowest latency/jitter/loss member; 3) **Maximize Bandwidth (SLA)**: load-balances across all SLA-compliant members.' },
                { term: 'ADVPN 1.0 vs ADVPN 2.0 (FortiOS 7.4/7.6)', detail: 'ADVPN 1.0 relied on central Hub BGP route reflection and `auto-discovery-sender/receiver` ICMP/shortcut triggers. **ADVPN 2.0** adds distributed edge discovery and edge-to-edge SLA telemetry so spokes proactively select the best shortcut WAN transport without hub bottlenecks.' }
              ],
              architectureDetails: [
                'Always pair SD-WAN rules with **BGP on Loopback** or **Embedded SD-WAN SLA Route-Tagging**: when an ISP circuit fails SLA (`sla-fail-log-period`), FortiGate updates a BGP route-map community/MED (`route-tag`) so the Hub immediately stops routing return traffic down the degraded circuit.',
                'In ADVPN, initial spoke-to-spoke packets traverse the Hub; the Hub detects `auto-discovery-sender` traffic, sends an IKE Shortcut Offer back to Spoke A, and Spoke A negotiates a direct dynamic IPsec SA directly to Spoke B (`T_10.1.2.1_0`), updating FIB/BGP next-hop without dropping the TCP session.',
                'With NP7 hardware acceleration, both parent Hub tunnels and dynamically spawned ADVPN shortcut tunnels are offloaded to NP7 for line-rate AES-GCM encryption.'
              ],
              cliConfigs: [
                {
                  title: 'Configure SD-WAN Performance SLA, Rule & ADVPN Overlay Tunnel',
                  platform: 'FortiOS CLI (7.4 / 7.6)',
                  code: `config system sdwan
  set status enable
  config zone
    edit "OVERLAY-HUB"
    next
  end
  config members
    edit 1
      set interface "HUB1-ISP1"
      set zone "OVERLAY-HUB"
      set cost 10
    next
    edit 2
      set interface "HUB1-ISP2"
      set zone "OVERLAY-HUB"
      set cost 20
    next
  end
  config health-check
    edit "SLA-HUB-PROBE"
      set server "10.255.255.1"
      set protocol ping
      set interval 500
      set failtime 3
      set recoverytime 3
      set members 1 2
      config sla
        edit 1
          set latency-threshold 80
          set jitter-threshold 20
          set packetloss-threshold 2
        next
      end
    next
  end
  config service
    edit 1
      set name "VOICE-SLA-STEER"
      set mode sla
      set dst "CORP_VOICE"
      config sla
        edit "SLA-HUB-PROBE"
          set id 1
        next
      end
      set priority-members 1 2
    next
  end
end

# Verify SD-WAN SLA & ADVPN Shortcut Status
# diagnose sys sdwan health-check
# Before 7.4.4: diagnose sys sdwan service
# 7.4.4+ IPv4: diagnose sys sdwan service4
# diagnose vpn ike gateway list`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Spoke-to-Spoke traffic continues hair-pinning through the Hub instead of building a direct ADVPN shortcut tunnel.',
                  causes: [
                    '`auto-discovery-sender enable` missing on Hub IPsec phase1-interface, or `auto-discovery-receiver enable` missing on Spokes.',
                    'Spokes are behind strict Symmetric NAT (PAT) without STUN/NAT-T reachability for direct peer-to-peer UDP/4500.'
                  ],
                  resolution: [
                    'Run `diagnose vpn ike gateway list` and `diagnose debug application ike -1` to inspect `shortcut-offer` / `shortcut-query` exchange.',
                    'Confirm `net-device disable` on Hub dial-up phase1 and `exchange-interface-ip enable`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Fortinet ADVPN trigger a direct spoke-to-spoke tunnel without tearing down an active TCP flow, and what did ADVPN 2.0 improve in FortiOS 7.4/7.6?',
                  a: 'Initially, Spoke A sends packets to Spoke B via the Hub. Because the Hub has `auto-discovery-sender enable`, it recognizes traffic hair-pinning between two ADVPN spokes and sends an encrypted Shortcut Offer over the IKE channel back to Spoke A containing Spoke B’s public WAN IP. Spoke A and B negotiate a direct IPsec Child SA (`shortcut` tunnel) and update their dynamic routing/SD-WAN FIB so traffic seamlessly shifts off the Hub onto the direct tunnel. **ADVPN 2.0** (7.4/7.6) improves scale and resilience by adding distributed edge path discovery and continuous edge-to-edge SLA measurement across multiple WAN transports so spokes pick the highest-quality shortcut link independently of the Hub.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Build Dual-ISP SD-WAN + ADVPN Hub-and-Spoke',
                objectives: ['Verify automatic failover on simulated packet loss and confirm direct spoke shortcut creation.'],
                steps: [
                  'Configure Hub + 2 Spokes with dual ISP IPsec overlays and BGP route reflection.',
                  'Inject 5% packet loss on ISP1 using WANem/netem; verify `diagnose sys sdwan health-check` fails SLA #1 and shifts flows to ISP2 within 1.5s.',
                  'Ping from Spoke 1 LAN to Spoke 2 LAN and confirm the dynamic shortcut tunnel appears in `diagnose vpn tunnel list`.'
                ]
              },
              references: [
                { label: 'FortiOS 7.6 SD-WAN & ADVPN Documentation', url: 'https://docs.fortinet.com/product/fortigate/7.6' }
              ]
            }
          ]
        },
        {
          id: 'ipsec-and-76-sslvpn-shift',
          name: 'IPsec VPN & Remote Access (FortiOS 7.6 SSL-VPN Shift)',
          summary: 'Route-based IKEv2 Site-to-Site IPsec, Dial-up IPsec over TCP/443, and the mandatory migration away from SSL-VPN tunnel mode in FortiOS 7.6.3+.',
          topics: [
            {
              id: 'ipsec-remote-access-fortios76',
              title: 'IPsec Site-to-Site & Remote Access (FortiOS 7.6 SSL-VPN Deprecation)',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['IPsec', 'IKEv2', 'Dial-Up VPN', 'SSL-VPN Removal', 'FortiOS 7.6', 'ZTNA'],
              overview: 'Master Route-Based IKEv2 Site-to-Site IPsec VPNs and Remote Access Dial-Up IPsec—including the critical 2026–2027 industry shift in **FortiOS 7.6.3+** where Fortinet permanently removed SSL-VPN tunnel mode in favor of IPsec VPN (including TCP port 443 encapsulation) and ZTNA.',
              keyConcepts: [
                { term: 'FortiOS 7.6.0 (2GB Models) vs 7.6.3 SSL-VPN Removal', detail: 'In **FortiOS 7.6.0**, BOTH SSL-VPN tunnel mode and web mode were removed on FortiGate models with **2 GB RAM or less** (e.g., 40F/60F/61F variants). In **FortiOS 7.6.3**, Fortinet globally removed **SSL-VPN tunnel mode across all FortiGate models** regardless of memory (web mode was renamed **Agentless VPN** where hardware/RAM supports it). Existing SSL-VPN tunnel configs and policies are NOT migrated on upgrade.' },
                { term: 'IPsec over TCP/443 (FortiOS 7.6.3)', detail: 'In 7.6.3 use set transport tcp in Phase 1 and check set ike-tcp-port 443 under config system settings. Check for GUI listener conflicts and verify client support.' },
                { term: 'Route-Based IPsec (`vpn ipsec phase1-interface`)', detail: 'Creates a virtual tunnel interface (`wan1-to-hq`) routed via static routes, OSPF, BGP, or SD-WAN rules, supporting `0.0.0.0/0` Phase 2 selectors.' },
                { term: 'DPD (Dead Peer Detection)', detail: '`on-idle` or `on-demand` probes detect unresponsive peers quickly and tear down stale SAs so backup routes/SD-WAN take over.' }
              ],
              architectureDetails: [
                'Upgrade warning for 2026–2027 interviews: Upgrading a FortiGate running legacy SSL-VPN tunnel mode directly to FortiOS 7.6.3+ silently strips the SSL-VPN configuration and policies! Organizations MUST migrate remote users to **IKEv2 Dial-Up IPsec (UDP/4500 or TCP/443)**, **ZTNA Access Proxy**, or **FortiSASE** before upgrading.',
                'For multi-vendor Site-to-Site IPsec (FortiGate <-> Palo Alto / Cisco), always standardize on IKEv2, AES-256-GCM (or AES-256-CBC + SHA256), DH Group 19/14, disable `add-route` if running BGP over the tunnel, and assign `/30` or `/31` tunnel interface IPs (`config system interface`) for clean BGP/OSPF peering.'
              ],
              cliConfigs: [
                {
                  title: 'IKEv2 Route-Based Site-to-Site VPN & IPsec Dial-Up over TCP/443 (7.6 Standard)',
                  platform: 'FortiOS CLI (7.6)',
                  code: `# 1. Route-Based IKEv2 Site-to-Site VPN
config vpn ipsec phase1-interface
  edit "S2S-PAN-HQ"
    set interface "wan1"
    set ike-version 2
    set keylife 28800
    set peertype any
    set net-device disable
    set proposal aes256gcm-prfsha256
    set dhgrp 19
    set remote-gw 203.0.113.2
    set psksecret "<STRONG-PSK>"
    set dpd on-idle
  next
end

config vpn ipsec phase2-interface
  edit "S2S-PAN-HQ-P2"
    set phase1name "S2S-PAN-HQ"
    set proposal aes256gcm
    set dhgrp 19
    set keylifeseconds 3600
  next
end

# 2. Remote Access Dial-Up IPsec over TCP/443 (Replaces deprecated SSL-VPN)
config vpn ipsec phase1-interface
  edit "RA-IPSEC-TCP443"
    set type dynamic
    set interface "wan1"
    set ike-version 2
    set peertype any
    set proposal aes256-sha256
    set dhgrp 19
    set transport tcp
    set mode-cfg enable
    set ipv4-start-ip 10.212.10.10
    set ipv4-end-ip 10.212.10.250
    set ipv4-netmask 255.255.255.0
    set eap enable
    set eap-identity send-request
    set authusrgrp "CORP-VPN-USERS"
    set psksecret "<RA-PSK>"
  next
end`
                }
              ],
              comparisonTable: {
                title: 'Fortinet Remote Access Evolution (FortiOS 7.4 -> 7.6.3+)',
                headers: ['Method', 'Status in FortiOS 7.6.3+', 'Transport / Port', 'Recommended Use Case'],
                rows: [
                  ['SSL-VPN Tunnel Mode', 'REMOVED (Deprecated/Stripped)', 'TLS TCP/443', 'Legacy only (<7.6.3); migrate immediately'],
                  ['SSL-VPN Web Mode -> Agentless VPN', 'Renamed to Agentless VPN', 'HTTPS Reverse Proxy', 'Clientless browser access to internal HTTP/RDP/SSH'],
                  ['IKEv2 Dial-Up IPsec (UDP or TCP/443)', 'Primary VPN Replacement', 'UDP 500/4500 or TCP 443', 'Full-tunnel / split-tunnel FortiClient remote access with NP7 offload'],
                  ['ZTNA Access Proxy', 'Strategic Zero Trust Standard', 'HTTPS/TCP Access Proxy', 'Per-app identity + EMS posture verified access without network-level VPN']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Remote users lose VPN connectivity immediately after upgrading FortiGate to FortiOS 7.6.3.',
                  causes: [
                    'FortiOS 7.6.3 removed SSL-VPN tunnel mode; legacy `vpn ssl settings` and SSL-VPN policies are dropped on upgrade.'
                  ],
                  resolution: [
                    'Pre-migrate remote access profiles in FortiClient EMS to **IKEv2 Dial-Up IPsec** (using TCP/443 transport if strict hotel/airport traversal is needed) or **ZTNA Access Proxy** before upgrading firmware.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How has Fortinet changed Remote Access VPN architecture in FortiOS 7.6, and what is your migration strategy for an enterprise currently using SSL-VPN?',
                  a: 'Due to recurring SSL-VPN attack surface risks and hardware acceleration limitations, Fortinet removed SSL-VPN tunnel mode in FortiOS 7.6.3 (and earlier on 2GB models), renaming web mode to Agentless VPN and warning that existing tunnel-mode configs are NOT migrated on upgrade. My migration strategy: 1) Audit user groups and split/full tunnel routes; 2) Deploy **IKEv2 Dial-Up IPsec** (enabling `transport tcp` / TCP 443 fallback where UDP/4500 is blocked) for general remote access, benefiting from NP7/CP9 offload; 3) Transition high-value internal web/SSH/RDP apps to **ZTNA Access Proxy** paired with FortiClient EMS posture tags.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Migrate Remote Access from SSL-VPN to IKEv2 IPsec over TCP/443',
                objectives: ['Configure dynamic IKEv2 Phase 1/2 with EAP + Mode-Config and verify SA setup via CLI.'],
                steps: [
                  'Configure `RA-IPSEC-TCP443` with `ike-version 2`, `transport tcp`, `eap enable`, and `mode-cfg enable`.',
                  'Create firewall policy from `RA-IPSEC-TCP443` to `LAN` and validate connection using `diagnose vpn ike gateway list` and `diagnose vpn tunnel list`.'
                ]
              },
              references: [
                { label: 'FortiOS 7.6.3 SSL VPN Tunnel Mode Removed Release Notes', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/fortios-release-notes/173430/ssl-vpn-tunnel-mode-no-longer-supported' },
                { label: 'FortiOS 7.4.1 IPsec Diagnose Commands', url: 'https://docs.fortinet.com/document/fortigate/7.4.1/administration-guide/044240/ipsec-related-diagnose-commands' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'fortinet-ha-management-cli',
      name: 'FGCP HA, FortiManager & CLI Troubleshooting',
      icon: '🛠️',
      summary: 'FGCP High Availability (Active-Passive / Active-Active, Heartbeat, Session Pickup, Override, Split-Brain), FortiManager ADOMs & FortiAnalyzer, and senior CLI diagnostics.',
      subcategories: [
        {
          id: 'fgcp-ha-architecture',
          name: 'FGCP High Availability',
          summary: 'Cluster election order, session pickup, override pitfalls, and split-brain prevention.',
          topics: [
            {
              id: 'fortinet-fgcp-ha',
              title: 'FGCP High Availability: A/P, A/A, Election, Session Pickup & Split-Brain',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['FGCP', 'High Availability', 'Session Pickup', 'Override', 'Split-Brain', 'Virtual MAC'],
              overview: 'Design and operate FortiGate Clustering Protocol (FGCP) Active-Passive and Active-Active HA clusters—mastering primary election tie-breakers, `override` behavior, stateful `session-pickup`, dedicated heartbeat links, and split-brain mitigation.',
              keyConcepts: [
                { term: 'FGCP Primary Election Order', detail: 'Evaluated strictly in sequence (when `override` is disabled, age/uptime beats priority!): **1. Connected Monitored Ports -> 2. HA Uptime (if diff > 5 min and `override disable`) -> 3. Configured Priority (higher wins!) -> 4. Higher Serial Number**.' },
                { term: 'Priority Direction Gotcha', detail: 'Unlike VRRP/Cisco where lower or higher varies—on FortiGate, **HIGHER numerical priority wins** (e.g., `200` beats `128`).' },
                { term: '`override` (Disabled by Default)', detail: 'When `override disable` (default), HA Uptime sits BEFORE Priority so a rebooted primary does NOT preempt and trigger a second outage. With `override enable`, Priority beats Uptime.' },
                { term: 'Session Pickup (`session-pickup`)', detail: 'Synchronizes TCP (and optionally UDP/ICMP via `session-pickup-connectionless`) session tables and IPsec SAs across the HA heartbeat link for hitless failover.' },
                { term: 'Virtual MACs & Gratuitous ARP', detail: 'FGCP assigns shared Virtual MACs (`00:09:0f:09:xx:yy`) to cluster interfaces; upon failover, the new Primary blasts GARPs (`link-failed-signal` / ARP) so upstream switches relearn MAC ports instantly.' }
              ],
              architectureDetails: [
                'Always configure **at least two dedicated HA heartbeat interfaces** (`hbdev ha1 50 ha2 50`) using direct cross-cables or isolated VLANs—NEVER share heartbeat with heavy production traffic.',
                'Configure **separate Out-of-Band Management Interfaces** (`ha-mgmt-status enable`) so you can SSH/HTTPS directly into the Secondary unit for firmware staging or split-brain recovery without routing through the Primary.',
                'In **Active-Active** mode, the Primary handles all routing/ARP and load-balances **proxy/UTM-inspected** CPU-heavy sessions across Secondary units—note that pure firewall/NPU-offloaded sessions still terminate on the Primary! For 95% of enterprises, **Active-Passive** is cleaner and easier to troubleshoot.'
              ],
              cliConfigs: [
                {
                  title: 'Configure FGCP Active-Passive HA & Verify Cluster Sync',
                  platform: 'FortiOS CLI (7.4 / 7.6)',
                  code: `config system ha
  set group-id 10
  set group-name "DC-CORE-CLUSTER"
  set mode a-p
  set password "<HA-SECRET>"
  set hbdev "ha1" 50 "ha2" 50
  set session-pickup enable
  set session-pickup-connectionless enable
  set override disable
  set priority 200
  set monitor "port1" "port2"
  set ha-mgmt-status enable
  config ha-mgmt-interfaces
    edit 1
      set interface "mgmt"
      set gateway 10.250.1.1
    next
  end
end

# HA Diagnostics & Checksum Verification
get system ha status
diagnose sys ha checksum show
diagnose sys ha checksum recalculate
execute ha manage 1 <admin_user>   # Jump to Secondary CLI from Primary`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'HA cluster reports `Configuration out of sync` (`diagnose sys ha checksum show` differs).',
                  causes: [
                    'Certificate, FortiGuard signature database, or minor local object mismatch between nodes.',
                    'Heartbeat packet loss or MTU fragmentation on `hbdev`.'
                  ],
                  resolution: [
                    'Compare `diagnose sys ha checksum show` across Primary and Secondary (`execute ha manage 1`) to find the exact differing table.',
                    'Run `diagnose sys ha checksum recalculate` on both units, and if persistent, `execute ha synchronize start` on Secondary.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Walk through the exact FGCP Primary election order when `override` is disabled vs enabled, and which Priority number wins.',
                  a: 'On FortiGate, a **higher** priority number wins (e.g., 200 beats 100). With `override` **disabled** (the safe production default), the tie-breaker order is: 1) Most active **Monitored Interfaces**, 2) **HA Uptime** (if difference > 5 minutes), 3) **Device Priority**, 4) **Serial Number**. Because HA Uptime beats Priority, a repaired primary stays Secondary and does not cause a second failover storm. If `override` is **enabled**, Priority jumps ahead of HA Uptime so the higher-priority box always forces preemption.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Validate FGCP Election, Checksum Sync & `execute ha manage`',
                objectives: ['Build a 2-node A/P FGCP cluster, verify session-pickup, and test port-monitor failover.'],
                steps: [
                  'Configure FW-1 (`priority 200`) and FW-2 (`priority 100`) with `a-p`, `session-pickup enable`, `override disable`, and `monitor wan1 lan1`.',
                  'Verify `get system ha status` shows `in-sync` and identical checksums via `diagnose sys ha checksum show`.',
                  'Shut down `wan1` on FW-1, confirm FW-2 becomes Primary with active TCP sessions intact, then restore `wan1` and confirm FW-2 stays Primary because `override` is disabled.'
                ]
              },
              references: [
                { label: 'FortiOS 7.6.4 HA Primary Unit Selection Criteria', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/996846/ha-primary-unit-selection-criteria' },
                { label: 'FortiOS 7.4.10 Session Pickup Guide', url: 'https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/955521/session-pickup' }
              ]
            }
          ]
        },
        {
          id: 'fortimanager-fortianalyzer-cli',
          name: 'FortiManager, FortiAnalyzer & CLI Troubleshooting',
          summary: 'ADOMs, Policy Packages, Install Preview, FortiAnalyzer SOC logging, and complete CLI troubleshooting playbook.',
          topics: [
            {
              id: 'fortimanager-fortianalyzer',
              title: 'Centralized Management: FortiManager ADOMs & FortiAnalyzer',
              level: 'Senior',
              studyTime: '2 hours',
              tags: ['FortiManager', 'ADOM', 'Policy Package', 'FortiAnalyzer', 'OFTP'],
              overview: 'Scale multi-site FortiGate administration with **FortiManager** (Administrative Domains / ADOMs, Device Manager vs Policy & Objects, Policy Packages, Revision History, Install Preview) and centralized analytics/compliance with **FortiAnalyzer** (OFTP over TLS, ADOM log storage, Event Handlers).',
              keyConcepts: [
                { term: 'ADOMs (Administrative Domains)', detail: 'Isolate managed FortiGates by FortiOS major/minor version (e.g., 7.4 ADOM vs 7.6 ADOM), business unit, or customer tenant with dedicated Policy Packages and Object Databases.' },
                { term: 'Device Manager DB vs ADOM Policy DB', detail: 'Device Manager stores device-specific settings (interfaces, static routes, BGP, system DNS); Policy & Objects stores shared firewall policies, dynamic address/interface mappings, and security profiles.' },
                { term: 'Per-Device Mapping & Normalized Interfaces', detail: 'Allows one shared Policy Package (`CORP-BRANCH-PKG`) to install cleanly across 500 heterogeneous FortiGate models by mapping logical names (`LAN`, `WAN1`) to each device’s physical ports (`port1` vs `internal1`).' },
                { term: 'Install Preview & Policy Check', detail: 'Always run **Install Preview** before pushing to production to inspect exact CLI diff lines; FortiManager maintains full revision history for one-click rollback.' },
                { term: 'FortiAnalyzer (FAZ)', detail: 'Receives real-time compressed/encrypted logs over **OFTP (TCP/514)** from FortiGates, enabling historical Traffic/Security reports, SOC Incident correlation, and automated Stitch triggers.' }
              ],
              architectureDetails: [
                'FortiManager ADOM version MUST match or be compatible with the managed FortiGate’s FortiOS firmware—never upgrade FortiGates to a new major/minor release (e.g., 7.4 -> 7.6) before upgrading FortiManager first and migrating the ADOM.',
                'When an administrator makes an emergency local edit directly on a FortiGate (`Conflict` / `Modified` status in FortiManager), do NOT blindly push Policy Package—run **Retrieve Config** (or Import Policy) if you want to keep the emergency fix, otherwise FortiManager’s next install overwrites the FortiGate back to FMG’s database.',
                'Enable **Workspace Mode** (`Workflow` or `Normal` locking) in multi-admin FortiManager environments so two engineers cannot edit the same ADOM Policy Package simultaneously.'
              ],
              cliConfigs: [
                {
                  title: 'Verify FortiManager & FortiAnalyzer Connectivity on FortiGate',
                  platform: 'FortiOS CLI (7.4 / 7.6)',
                  code: `# Verify Central Management (FGFM TCP/541) & FortiAnalyzer (OFTP TCP/514)
get system central-management
diagnose fdsm central-mgmt-status
execute central-mgmt register-device <fmg-serial>

# FortiAnalyzer Log Queue & Connectivity Check
get log fortianalyzer setting
diagnose test application miglogd 4
execute log fortianalyzer test-connectivity`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'FortiManager push fails with `copy` or `install` error on a single FortiGate.',
                  causes: [
                    'FortiGate has a missing Per-Device Mapping for a newly added Normalized Interface or VIP.',
                    'FortiGate firmware version does not match the ADOM firmware version.'
                  ],
                  resolution: [
                    'Inspect the exact failing CLI command inside the FortiManager **Install Log** task details.',
                    'Verify `Policy & Objects > Normalized Interface` per-device mappings and run **Install Preview** before retrying.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'What happens in FortiManager if an engineer makes an emergency firewall rule change directly on a managed FortiGate CLI, and how do you handle it cleanly?',
                  a: 'FortiManager detects the configuration checksum change over FGFM (TCP/541) and flags the device status as `Modified` / `Out-of-Sync` (Auto-Update pulls the device-level change into Revision History, while Policy Package status shows out-of-sync). If you blindly run Install Wizard without reconciling, FortiManager will overwrite and delete the emergency change. The proper workflow is to review the diff in Revision History, **Import Policy** (or replicate the rule cleanly inside the ADOM Policy Package), run **Install Preview** to confirm zero unintended removals, and push.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: FortiManager Normalized Interfaces & Install Preview',
                objectives: ['Push one shared Policy Package to two different FortiGate models using Per-Device Mappings.'],
                steps: [
                  'Create a `7.6` ADOM, add two FortiGates, and define a Normalized Interface `CORP-LAN` mapped to `port2` on FW-A and `lan` on FW-B.',
                  'Add a security policy referencing `CORP-LAN`, run **Install Preview**, verify exact per-device CLI output, and execute install.'
                ]
              },
              references: [
                { label: 'FortiManager 7.6.6 Configuration Status & Revisions', url: 'https://docs.fortinet.com/document/fortimanager/7.6.6/administration-guide/804314/viewing-configuration-status' },
                { label: 'FortiAnalyzer 7.4.5 Authorizing Devices & Logs', url: 'https://docs.fortinet.com/document/fortianalyzer/7.4.5/administration-guide/885/authorizing-devices' }
              ]
            },
            {
              id: 'fortigate-cli-troubleshooting',
              title: 'FortiGate CLI Troubleshooting & Senior Interview Playbook',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['CLI', 'diagnose debug flow', 'diagnose sniffer', 'get system ha status', 'vpn ike', 'Interview'],
              overview: 'Master the indispensable FortiGate CLI diagnostic toolkit—`diagnose debug flow`, `diagnose sniffer packet`, `diagnose sys session list`, `get system ha status`, and `diagnose vpn ike gateway list`—for rapid root-cause isolation in production outages and live technical interviews.',
              keyConcepts: [
                { term: '`diagnose debug flow`', detail: 'Traces a packet’s exact internal decision path inside the FortiOS kernel: ingress interface, RPF check, route lookup, NAT, matched Policy ID (or implicit deny `policy-0`), and reason for drop.' },
                { term: '`diagnose sniffer packet`', detail: 'Built-in tcpdump-equivalent packet sniffer (`any` interface, BPF filter, verbosity `1–6`, count, timestamp `a`/`l`). Verbosity `4` shows interface names; verbosity `6` dumps full hex payload convertible to `.pcap`.' },
                { term: '`get system ha status`', detail: 'Reports cluster health, Primary/Secondary roles, sync status, heartbeat link utilization, and monitored port states.' },
                { term: '`diagnose vpn ike gateway list` & `tunnel list`', detail: 'Verifies Phase 1 IKE SA state, DPD counters, NAT-T encapsulation, Phase 2 selectors, and live encrypted/decrypted byte counters (`enc`/`dec`).' }
              ],
              architectureDetails: [
                'Always include a strict filter and `diagnose debug flow trace start <count>` (e.g., `20` packets, NEVER unbounded on a busy production firewall) and ALWAYS run `diagnose debug disable` + `diagnose debug reset` immediately after capturing.',
                'In `diagnose sniffer packet any "<bpf>" 4 0 l`, verbosity **`4`** prints interface name + packet direction (`in`/`out`) + timestamp, making it trivial to spot asymmetric ingress/egress or missing NAT translations in seconds.',
                'Check `diagnose vpn tunnel list` encrypted/decrypted counters: if `enc` increments while `dec` stays at `0`, your outbound IPsec traffic is leaving properly, and either the remote peer lacks return routing/policy or an upstream firewall is blocking ESP/UDP 4500 inbound.'
              ],
              cliConfigs: [
                {
                  title: 'The Complete FortiGate Senior CLI Diagnostic Playbook',
                  platform: 'FortiOS CLI (7.4 / 7.6)',
                  code: `# 1. Debug Flow (Step-by-step Kernel Routing & Policy Decision Trace)
diagnose debug reset
diagnose debug flow filter clear
diagnose debug flow filter addr 10.10.1.50
diagnose debug flow filter dport 443
diagnose debug flow show function-name enable
diagnose debug flow show iprope enable
diagnose debug console timestamp enable
diagnose debug flow trace start 20
diagnose debug enable
# ... reproduce traffic, then immediately stop:
diagnose debug disable
diagnose debug reset

# 2. Packet Sniffer (Verbosity 4 = Interface + Headers, 6 = Full Hex for fgt2eth.pl)
diagnose sniffer packet any "host 10.10.1.50 and port 443" 4 50 l

# 3. Session Table & Offload Check
diagnose sys session filter clear
diagnose sys session filter src 10.10.1.50
diagnose sys session filter dport 443
diagnose sys session list

# 4. HA & VPN Verification
get system ha status
diagnose sys ha checksum show
diagnose vpn ike gateway list
diagnose vpn tunnel list name S2S-PAN-HQ
diagnose debug application ike -1
diagnose debug enable`
                }
              ],
              troubleshooting: [
                {
                  symptom: '`diagnose debug flow` prints `reverse path check fail, drop` immediately on packet ingress.',
                  causes: [
                    'Strict/Feasible RPF check failed because the FortiGate has no valid route back to the Source IP out of the ingress interface (asymmetric routing or missing route).'
                  ],
                  resolution: [
                    'Run `get router info routing-table details <source-ip>` to inspect return routing.',
                    'Fix the missing static/BGP route or asymmetric ECMP path—or adjust `set asymroute enable` only if asymmetric routing is an intentional temporary design.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'In `diagnose debug flow`, you see `iprope_in_check() check failed, drop` vs `reverse path check fail, drop` vs `Denied by forward policy check (policy 0)`. What does each mean?',
                  a: '`reverse path check fail, drop` means RPF failed at ingress (the FortiGate has no route back to the source IP on that ingress interface—missing route or asymmetric routing). `iprope_in_check() check failed, drop` means the packet was destined TO the FortiGate itself (Local-In traffic like SSH/HTTPS/BGP/IKE) and was blocked by Local-In Policy or `allowaccess` settings. `Denied by forward policy check (policy 0)` means the packet routed cleanly across interfaces but failed to match any explicit `accept` firewall policy and hit the implicit deny.',
                  difficulty: 'Principal'
                },
                {
                  q: 'When inspecting `diagnose vpn tunnel list`, you see `enc` packets increasing rapidly while `dec` stays at 0. What are the top 3 causes?',
                  a: '1) The remote peer is receiving our encrypted ESP packets but its local firewall policy/routing drops or fails to reply; 2) An upstream ISP or perimeter device is dropping inbound ESP (IP protocol 50) or NAT-T UDP/4500 packets toward our FortiGate; 3) Phase 2 selectors / routing on the remote side are asymmetric (e.g., remote side sends return traffic unencrypted or down a different tunnel).',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: CLI Root-Cause Isolation Under Time Pressure',
                objectives: ['Use `diagnose debug flow`, `diagnose sniffer`, and `diagnose vpn` to diagnose 3 broken traffic flows.'],
                steps: [
                  'Trace a missing route (`reverse path check fail`), a Local-In block (`iprope_in_check`), and an implicit deny (`policy 0`) using `diagnose debug flow`.',
                  'Capture a 20-packet trace using `diagnose sniffer packet any "..." 4 20 l` and explain NAT + interface transitions.'
                ]
              },
              references: [
                { label: 'FortiOS 7.6.0 CPU & Memory Resource Diagnostics', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/152469/checking-cpu-and-memory-resources' },
                { label: 'FortiOS 7.6.3 Conserve Mode & Recovery Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/administration-guide/194558/conserve-mode' }
              ]
            }
          ]
        }
      ]
    }
  ]
});
