window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.roadmap = {
  title: '12-Week Senior Network Engineer Study Roadmap (2026–2027)',
  subtitle: 'Structured 3-month mastery plan bridging cross-vendor fundamentals, dark fiber optics, EVPN-VXLAN fabrics, NGFW/Zero Trust, streaming telemetry, Python/NetBox IaC, and hybrid cloud.',
  totalWeeks: 12,
  weeklyHoursTarget: 16,
  phases: [
    {
      id: 'phase-1-core-foundations',
      name: 'Phase 1: Core L2/L3 Engineering & Physical Optical Layer',
      weeksRange: 'Weeks 1–3',
      goal: 'Master loop-free L2 resilience, MLAG/vPC/VSX, OSPF/BGP internals & failure diagnostics, and dark fiber / 400G optical engineering.',
      weeks: [
        {
          week: 1,
          title: 'Layer 2 Resilience, Multi-Chassis LAG & First-Hop Security',
          focus: 'Eliminate L2 outages by mastering RSTP/MSTP convergence, BPDU/Root/Loop Guards, LACP & MLAG/vPC/VSX split-brain prevention, Q-in-Q, and DAI/MACsec.',
          hours: 17.5,
          outcomes: [
            'Predict RSTP/MSTP root & TCN impact',
            'Design split-brain-safe MLAG/VSX/SVL cores',
            'Harden access ports with Snooping, DAI & MACsec'
          ],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'switching-l2-resilience',
              subcategoryId: 'stp-rstp-mstp',
              topicId: 'stp-rstp-mstp-deep-dive',
              label: 'CORE: STP, RSTP & MSTP Architecture, Root Election & TCN Storms',
              estHours: 2.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'switching-l2-resilience',
              subcategoryId: 'l2-loop-protection',
              topicId: 'l2-loop-protection-guards',
              label: 'CORE: BPDU Guard, Root Guard, Loop Guard, UDLD & Err-Disable Recovery',
              estHours: 1.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'switching-l2-resilience',
              subcategoryId: 'lag-mlag-architecture',
              topicId: 'lacp-mlag-vpc-vsx',
              label: 'CORE: LACP (802.3ad/802.1AX) & Multi-Chassis LAG (MLAG / vPC / VSX)',
              estHours: 2.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'switching-l2-resilience',
              subcategoryId: 'vlans-qinq-fhrp',
              topicId: 'vlans-8021q-qinq-fhrp',
              label: 'CORE: 802.1Q, Q-in-Q (802.1ad) & FHRP (HSRP vs VRRP vs Anycast GW)',
              estHours: 2
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'switching-l2-resilience',
              subcategoryId: 'l2-security-macsec',
              topicId: 'l2-security-dai-macsec',
              label: 'CORE: DHCP Snooping, DAI, IP Source Guard & MACsec (802.1AE)',
              estHours: 2
            },
            {
              vendorId: 'cisco',
              categoryId: 'campus-switching',
              subcategoryId: 'stackwise-svl-upgrades',
              topicId: 'stackwise-svl-dad',
              label: 'CISCO: StackWise-480/1T, StackWise Virtual (SVL) & Dual-Active Detection',
              estHours: 3
            },
            {
              vendorId: 'aruba',
              categoryId: 'aruba-switching',
              subcategoryId: 'vsx-vsf-resiliency',
              topicId: 'aruba-vsx-vs-vsf',
              label: 'ARUBA: AOS-CX VSX vs VSF & Comparison with Cisco vPC / StackWise',
              estHours: 4
            }
          ]
        },
        {
          week: 2,
          title: 'OSPF, EIGRP DUAL, PBR/FHRP/HA & Production BGP Security',
          focus: 'Drill OSPF LSAs/areas and adjacency failures, EIGRP DUAL & 64-bit Wide Metrics, PBR/HSRP/GLBP/SSO/NSF, plus the 13-step BGP tie-breaker, communities, RPKI ROV, and Graceful Restart.',
          hours: 22,
          outcomes: [
            'Diagnose every OSPF stuck-state (EXSTART, INIT, FULL-no-routes)',
            'Calculate EIGRP DUAL FD/RD/variance & engineer PBR/SSO/NSF failover',
            'Steer BGP deterministically and deploy RPKI ROV & BFD hardening'
          ],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'routing-ospf-bgp-evpn',
              subcategoryId: 'ospf-deep-dive',
              topicId: 'ospf-adjacency-states-lsas',
              label: 'CORE: OSPF States, DR/BDR, Area Types & LSA Types (1–5, 7)',
              estHours: 3
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'routing-ospf-bgp-evpn',
              subcategoryId: 'ospf-deep-dive',
              topicId: 'ospf-adjacency-failures',
              label: 'CORE: Exact Root Causes of OSPF Adjacency Failures (MTU, Timers, RID)',
              estHours: 1.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'routing-ospf-bgp-evpn',
              subcategoryId: 'bgp-deep-dive',
              topicId: 'bgp-attributes-path-selection',
              label: 'CORE: iBGP vs eBGP, 4-Byte ASNs & 13-Step BGP Best-Path Selection',
              estHours: 3
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'routing-ospf-bgp-evpn',
              subcategoryId: 'bgp-deep-dive',
              topicId: 'bgp-communities-rpki-graceful-restart',
              label: 'CORE: BGP Communities, Filtering, RPKI (ROA/ROV) & Graceful Restart',
              estHours: 2.5
            },
            {
              vendorId: 'cisco',
              categoryId: 'routing-sdwan',
              subcategoryId: 'iosxe-routing-hardening',
              topicId: 'iosxe-bgp-ospf-bfd-nsf',
              label: 'CISCO: IOS-XE BGP & OSPF Production Hardening (BFD, NSF, VRF-Lite)',
              estHours: 3
            },
            {
              vendorId: 'cisco',
              categoryId: 'routing-sdwan',
              subcategoryId: 'eigrp-pbr-redundancy',
              topicId: 'cisco-eigrp-dual-wide-metrics',
              label: 'CISCO: EIGRP DUAL Math, Classic vs Wide Metrics, Named Mode & RTP',
              estHours: 3
            },
            {
              vendorId: 'cisco',
              categoryId: 'routing-sdwan',
              subcategoryId: 'eigrp-pbr-redundancy',
              topicId: 'cisco-pbr-fhrp-nsf-sso',
              label: 'CISCO: Policy-Based Routing (PBR), HSRP/GLBP Tuning & RPR/SSO/NSF',
              estHours: 3
            },
            {
              vendorId: 'juniper',
              categoryId: 'junos-enterprise-sp-routing',
              subcategoryId: 'junos-bgp-ospf-policy',
              topicId: 'junos-policy-bgp-ospf-bfd',
              label: 'JUNOS: BGP policy-options, Communities, Multi-Area OSPF & BFD',
              estHours: 3
            }
          ]
        },
        {
          week: 3,
          title: 'Dark Fiber, 10G–800G Optics, Cisco Switching Paths & Enterprise Campus',
          focus: 'Master SMF/MMF physics, 400ZR/DWDM/EDFA & OTDR diagnostics alongside Cisco Control/Data plane, CAM/TCAM/CEF internals, 3-Tier/Collapsed Core, and Inter-VLAN/VTP/DTP.',
          hours: 20.5,
          outcomes: [
            'Calculate fiber link loss budgets & diagnose low RX via DOM/OTDR',
            'Design SRLG-diverse dark fiber paths with BFD & OLP',
            'Debug Cisco CEF FIB/Adjacency, CAM/TCAM exhaustion & 3-Tier Campus design'
          ],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'dark-fiber-optics',
              subcategoryId: 'fiber-physics-standards',
              topicId: 'smf-vs-mmf-dispersion',
              label: 'CORE: Single-Mode (OS2) vs Multi-Mode (OM3/OM4/OM5) & Dispersion',
              estHours: 2
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'dark-fiber-optics',
              subcategoryId: 'optical-transceivers-reach',
              topicId: 'transceivers-10g-400g-zr',
              label: 'CORE: Optical Transceivers & Reach Standards (10G to 400G/800G, ZR+, BiDi)',
              estHours: 2.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'dark-fiber-optics',
              subcategoryId: 'dark-fiber-cwdm-dwdm',
              topicId: 'cwdm-dwdm-roadm-edfa',
              label: 'CORE: Dark Fiber, CWDM & DWDM (ITU Grid, ROADM, EDFA & DCM)',
              estHours: 2.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'dark-fiber-optics',
              subcategoryId: 'optical-diagnostics-otdr',
              topicId: 'diagnosing-low-rx-otdr',
              label: 'CORE: Diagnosing Low RX Optical Power (DOM/DDM, Bends & OTDR)',
              estHours: 2
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'dark-fiber-optics',
              subcategoryId: 'optical-redundancy-protection',
              topicId: 'optical-redundancy-olp-bfd',
              label: 'CORE: Diverse Conduits, Optical Line Protection (OLP) & Sub-50ms BFD',
              estHours: 1.5
            },
            {
              vendorId: 'cisco',
              categoryId: 'campus-switching',
              subcategoryId: 'cisco-switching-paths',
              topicId: 'cisco-cef-cam-tcam-paths',
              label: 'CISCO: Switching Paths — Control vs Data Plane, CAM/TCAM & CEF',
              estHours: 3
            },
            {
              vendorId: 'cisco',
              categoryId: 'campus-switching',
              subcategoryId: 'cisco-enterprise-campus-qos',
              topicId: 'cisco-enterprise-arch-intervlan',
              label: 'CISCO: Enterprise Architecture, 3-Tier/Collapsed Core & Inter-VLAN/VTP/DTP',
              estHours: 2.5
            },
            {
              vendorId: 'cisco',
              categoryId: 'campus-switching',
              subcategoryId: 'campus-l2-l3-design',
              topicId: 'routed-access-vs-l2-access',
              label: 'CISCO: Routed Access (L3 to the Edge) vs Traditional L2 Access',
              estHours: 2
            },
            {
              vendorId: 'juniper',
              categoryId: 'junos-fundamentals',
              subcategoryId: 'junos-architecture-commits',
              topicId: 'junos-control-forwarding-commits',
              label: 'JUNOS: Control vs Forwarding Plane, Candidate Config & Commit Confirmed',
              estHours: 2.5
            }
          ]
        }
      ]
    },
    {
      id: 'phase-2-fabrics-campus',
      name: 'Phase 2: Data Center Fabrics & Next-Gen Campus Wireless',
      weeksRange: 'Weeks 4–6',
      goal: 'Architect multi-vendor EVPN-VXLAN spine-leaf fabrics (Cisco NX-OS, Arista EOS, Juniper QFX), IOS-XE QoS/MQC, Extreme SPB, and modern Wi-Fi 6E/7 campus architectures.',
      weeks: [
        {
          week: 4,
          title: 'EVPN-VXLAN Fabrics, Nexus vPC, Arista eBGP Underlays & IOS-XE QoS',
          focus: 'Understand MP-BGP EVPN Route Types 1–5, Symmetric IRB, Cisco NX-OS vPC/Anycast VTEP, Arista RFC 7938/5549 unnumbered eBGP fabrics, and IOS-XE MQC/LLQ/WRED QoS.',
          hours: 21.5,
          outcomes: [
            'Trace EVPN Type 2/3/5 routes & Symmetric IRB packet flow',
            'Troubleshoot Nexus vPC Type-1/Type-2 consistency & Anycast VTEPs',
            'Build Arista eBGP fabrics & engineer IOS-XE DSCP/MQC/LLQ/WRED QoS'
          ],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'routing-ospf-bgp-evpn',
              subcategoryId: 'evpn-vxlan-overlay',
              topicId: 'evpn-vxlan-architecture',
              label: 'CORE: MP-BGP EVPN Route Types 1–5, L2/L3VNI & Anycast Gateway',
              estHours: 3
            },
            {
              vendorId: 'cisco',
              categoryId: 'datacenter-nxos',
              subcategoryId: 'nxos-vpc-mastery',
              topicId: 'vpc-architecture-failure-modes',
              label: 'CISCO: Nexus 9000 vPC Architecture, Orphan Ports & Auto-Recovery',
              estHours: 3.5
            },
            {
              vendorId: 'cisco',
              categoryId: 'datacenter-nxos',
              subcategoryId: 'nxos-vxlan-evpn',
              topicId: 'vxlan-evpn-underlay-control-plane',
              label: 'CISCO: NX-OS VXLAN EVPN Underlay, Anycast GW & Symmetric IRB',
              estHours: 4
            },
            {
              vendorId: 'cisco',
              categoryId: 'campus-switching',
              subcategoryId: 'cisco-enterprise-campus-qos',
              topicId: 'cisco-iosxe-qos-mqc',
              label: 'CISCO: IOS-XE QoS Architecture — DSCP/CoS, Trust, MQC, LLQ & WRED',
              estHours: 3
            },
            {
              vendorId: 'arista',
              categoryId: 'arista-dc-mlag-varp',
              subcategoryId: 'arista-mlag-architecture',
              topicId: 'arista-mlag-deep-dive',
              label: 'ARISTA: MLAG Deep Dive — Peer-Link, Keepalive & Reload-Delay',
              estHours: 2.5
            },
            {
              vendorId: 'arista',
              categoryId: 'arista-evpn-vxlan-ebgp',
              subcategoryId: 'arista-ebgp-underlay-unnumbered',
              topicId: 'arista-rfc7938-rfc5549',
              label: 'ARISTA: RFC 7938 eBGP Leaf-Spine Underlay & BGP Unnumbered (RFC 5549)',
              estHours: 2.5
            },
            {
              vendorId: 'arista',
              categoryId: 'arista-evpn-vxlan-ebgp',
              subcategoryId: 'arista-evpn-vxlan-symmetric-irb',
              topicId: 'arista-evpn-symmetric-irb',
              label: 'ARISTA: EOS EVPN-VXLAN Route Types 2/3/5 & Symmetric IRB',
              estHours: 3
            }
          ]
        },
        {
          week: 5,
          title: 'Multi-Vendor Fabric Architectures: Juniper, Arista, Extreme SPB & Cisco SD-Access',
          focus: 'Compare Juniper CRB vs ERB and ESI-LAG, Arista Sysdb, Extreme Universal Hardware Switch Engine vs Fabric Engine (802.1aq SPB), and Cisco SD-Access LISP/VXLAN.',
          hours: 19.5,
          outcomes: [
            'Contrast EVPN CRB vs ERB and ESI-LAG vs proprietary MLAG',
            'Explain Arista Sysdb single-binary & config session safety',
            'Compare Extreme Fabric Connect (SPB IS-IS / I-SID), VXLAN & SD-Access'
          ],
          items: [
            {
              vendorId: 'juniper',
              categoryId: 'junos-dc-campus-switching',
              subcategoryId: 'junos-vc-esilag',
              topicId: 'junos-vc-vs-esilag',
              label: 'JUNOS: EX/QFX Virtual Chassis vs EVPN ESI-LAG Multihoming',
              estHours: 2.5
            },
            {
              vendorId: 'juniper',
              categoryId: 'junos-dc-campus-switching',
              subcategoryId: 'junos-evpn-vxlan-crb-erb',
              topicId: 'junos-crb-vs-erb',
              label: 'JUNOS: EVPN-VXLAN CRB vs ERB & MAC-VRF Configuration',
              estHours: 3
            },
            {
              vendorId: 'arista',
              categoryId: 'arista-eos-architecture',
              subcategoryId: 'eos-sysdb-linux-kernel',
              topicId: 'eos-sysdb-single-binary',
              label: 'ARISTA: Sysdb State-Driven Architecture, Single Binary & Linux Bash',
              estHours: 2.5
            },
            {
              vendorId: 'extreme',
              categoryId: 'extreme-universal-hardware',
              subcategoryId: 'extreme-dual-persona-nos',
              topicId: 'extreme-universal-dual-persona',
              label: 'EXTREME: Universal Hardware & Dual-Persona (Switch Engine vs Fabric Engine)',
              estHours: 2
            },
            {
              vendorId: 'extreme',
              categoryId: 'extreme-fabric-engine-spb',
              subcategoryId: 'spb-isis-control-plane',
              topicId: 'fabric-engine-spb-isis',
              label: 'EXTREME: Fabric Engine Shortest Path Bridging (SPB 802.1aq) & IS-IS',
              estHours: 3
            },
            {
              vendorId: 'extreme',
              categoryId: 'extreme-fabric-engine-spb',
              subcategoryId: 'spb-isid-vsn-vs-vxlan',
              topicId: 'fabric-isid-l2-l3-vsn-comparison',
              label: 'EXTREME: I-SID L2/L3 VSNs, Fabric Attach & SPB vs EVPN-VXLAN',
              estHours: 3
            },
            {
              vendorId: 'cisco',
              categoryId: 'campus-switching',
              subcategoryId: 'sd-access-fabric',
              topicId: 'sda-lisp-vxlan-architecture',
              label: 'CISCO: SD-Access Control Plane (LISP Pub/Sub) & VXLAN-GPO Fabric',
              estHours: 3.5
            }
          ]
        },
        {
          week: 6,
          title: 'Wireless RF Physics, Wi-Fi 7/8 (802.11be/bn), CSMA/CA & Enterprise WLANs',
          focus: 'Master all 802.11 standards through Wi-Fi 7 & Wi-Fi 8 (UHR), MU-MIMO/OFDMA/MLO, CSMA/CA (CCA/NAV/EDCA), cross-vendor RF CLI tuning, and Aruba AOS-8 to AOS-10 design.',
          hours: 21.5,
          outcomes: [
            'Compare 802.11 legacy through Wi-Fi 7 (MLO/320MHz) & Wi-Fi 8 (CO-BF/NPCA)',
            'Tune CSMA/CA, OFDMA, MU-MIMO & Rx-SOP across Cisco/Aruba/FortiAP',
            'Design 6 GHz LPI/AFC Wi-Fi 6E/7 RF plans avoiding CCI/ACI'
          ],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'wireless-rf',
              subcategoryId: 'wifi-standards-phy',
              topicId: 'wifi-standards-evolution',
              label: 'CORE: All Wi-Fi Standards (802.11 Legacy to Wi-Fi 7 802.11be & Wi-Fi 8 UHR)',
              estHours: 3
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'wireless-rf',
              subcategoryId: 'wifi-standards-phy',
              topicId: 'mu-mimo-ofdma-mlo',
              label: 'CORE: MU-MIMO, OFDMA, Beamforming, BSS Coloring & MLO Deep Dive',
              estHours: 2.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'wireless-rf',
              subcategoryId: 'wifi-csmaca-vendor-tuning',
              topicId: 'csmaca-vs-csmacd',
              label: 'CORE: Why Wi-Fi Uses CSMA/CA (CCA, NAV, EDCA & Hidden Node Mitigation)',
              estHours: 2.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'wireless-rf',
              subcategoryId: 'wifi-csmaca-vendor-tuning',
              topicId: 'wifi-csmaca-vendor-config',
              label: 'CORE: Practical Wi-Fi, MU-MIMO & CSMA/CA CLI Tuning Across Vendors',
              estHours: 2.5
            },
            {
              vendorId: 'aruba',
              categoryId: 'aruba-wireless',
              subcategoryId: 'aos8-vs-aos10-central',
              topicId: 'central-airwave-aos8-aos10',
              label: 'ARUBA: Central vs AirWave vs Mobility Controller (AOS-8 vs AOS-10)',
              estHours: 4
            },
            {
              vendorId: 'aruba',
              categoryId: 'aruba-wireless',
              subcategoryId: 'enterprise-rf-design',
              topicId: 'wifi6e-7-rf-design',
              label: 'ARUBA: Large-Office Wi-Fi 6E/7 Design (6 GHz LPI/AFC, CCI vs ACI)',
              estHours: 4
            },
            {
              vendorId: 'aruba',
              categoryId: 'aruba-wireless',
              subcategoryId: 'roaming-rrm',
              topicId: 'roaming-80211kvr-airmatch-arm',
              label: 'ARUBA: Client Roaming (802.11k/r/v), ClientMatch & AirMatch vs ARM',
              estHours: 3
            }
          ]
        }
      ]
    },
    {
      id: 'phase-3-security-sdwan-nac',
      name: 'Phase 3: Zero Trust, NGFW Security, SD-WAN & NAC',
      weeksRange: 'Weeks 7–9',
      goal: 'Master Palo Alto PAN-OS (7-Day Bootcamp + SP3/TLS Decryption/HA), Fortinet FortiOS 7.6 & ADVPN, Juniper SRX, SD-WAN fabrics, and Cisco ISE vs Aruba ClearPass NAC.',
      weeks: [
        {
          week: 7,
          title: 'Zero Trust Architecture & PAN-OS Intensive Bootcamp (Days 1–5)',
          focus: 'Establish NIST SP 800-207 Zero Trust & SASE principles, then execute Days 1–5 of the Palo Alto PAN-OS Bootcamp covering Zones, App-ID, NAT, IPsec/GlobalProtect & HA.',
          hours: 19,
          outcomes: [
            'Explain SP3 single-pass flow & pre-NAT IP / post-NAT zone policy order',
            'Configure Source/Dest/U-Turn NAT & Route-Based IKEv2 IPsec on PAN-OS',
            'Validate Active/Passive HA failover & session sync'
          ],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'security-zero-trust',
              subcategoryId: 'segmentation-ztna-sase',
              topicId: 'zero-trust-microsegmentation-sase',
              label: 'CORE: Segmentation, Microsegmentation, ZTNA & SASE (NIST SP 800-207)',
              estHours: 2.5
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-7day-bootcamp',
              subcategoryId: 'bootcamp-days-1-2',
              topicId: 'day1-panos-fundamentals',
              label: 'PAN-OS: Day 1 — Management, Security Zones, Virtual Routers & Commit',
              estHours: 2
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-7day-bootcamp',
              subcategoryId: 'bootcamp-days-1-2',
              topicId: 'day2-security-policies',
              label: 'PAN-OS: Day 2 — Security Policies, App-ID & Security Profiles',
              estHours: 3
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-7day-bootcamp',
              subcategoryId: 'bootcamp-days-3-5',
              topicId: 'day3-nat-bootcamp',
              label: 'PAN-OS: Day 3 — Source, Destination & U-Turn NAT Mastery',
              estHours: 3
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-7day-bootcamp',
              subcategoryId: 'bootcamp-days-3-5',
              topicId: 'day4-vpn-bootcamp',
              label: 'PAN-OS: Day 4 — IPsec Site-to-Site & GlobalProtect Fundamentals',
              estHours: 3
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-7day-bootcamp',
              subcategoryId: 'bootcamp-days-3-5',
              topicId: 'day5-ha-bootcamp',
              label: 'PAN-OS: Day 5 — Active/Passive HA, HA1/HA2 & Link/Path Monitoring',
              estHours: 3
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-security-architecture',
              subcategoryId: 'sp3-packet-flow-appid',
              topicId: 'sp3-packet-flow-eval-order',
              label: 'PAN-OS: SP3 Packet Flow & Security vs NAT Evaluation Order',
              estHours: 2.5
            }
          ]
        },
        {
          week: 8,
          title: 'Deep Firewall Architecture: TLS Decryption, FortiOS 7.6 & Juniper SRX',
          focus: 'Dive into PAN-OS Forward/Inbound SSL Decryption & A/P vs A/A HA, Fortinet NP7 offloading, FortiOS 7.6 SSL-VPN to IPsec/ZTNA migration, FGCP HA, and Juniper SRX.',
          hours: 19,
          outcomes: [
            'Deploy & troubleshoot Forward Proxy TLS 1.3 decryption safely',
            'Trace FortiGate NP7 fastpath offload & FGCP split-brain prevention',
            'Design IPsec & ZTNA replacements for FortiOS 7.6 SSL-VPN removal'
          ],
          items: [
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-security-architecture',
              subcategoryId: 'ssl-tls-decryption',
              topicId: 'ssl-tls-decryption-deep-dive',
              label: 'PAN-OS: SSL/TLS Decryption (Forward Proxy, Inbound & Pinning Exclusions)',
              estHours: 3
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-networking-ha',
              subcategoryId: 'advanced-nat-vpn-ha',
              topicId: 'ha-ap-vs-aa-split-brain',
              label: 'PAN-OS: Active/Passive vs Active/Active HA & Split-Brain Prevention',
              estHours: 2.5
            },
            {
              vendorId: 'fortinet',
              categoryId: 'fortios-architecture-security',
              subcategoryId: 'spu-np7-packet-flow',
              topicId: 'fortios-spu-np7-offload',
              label: 'FORTI: FortiOS 7.4/7.6 Architecture & SPU/NP7 Hardware Offloading',
              estHours: 3
            },
            {
              vendorId: 'fortinet',
              categoryId: 'fortios-architecture-security',
              subcategoryId: 'spu-np7-packet-flow',
              topicId: 'fortios-policy-inspection-ztna',
              label: 'FORTI: Firewall Policies, Flow vs Proxy Inspection, SSL & ZTNA',
              estHours: 2.5
            },
            {
              vendorId: 'fortinet',
              categoryId: 'fortinet-sdwan-vpn',
              subcategoryId: 'ipsec-and-76-sslvpn-shift',
              topicId: 'ipsec-remote-access-fortios76',
              label: 'FORTI: IPsec VPN & FortiOS 7.6 SSL-VPN Deprecation Shift',
              estHours: 2.5
            },
            {
              vendorId: 'fortinet',
              categoryId: 'fortinet-ha-management-cli',
              subcategoryId: 'fgcp-ha-architecture',
              topicId: 'fortinet-fgcp-ha',
              label: 'FORTI: FGCP High Availability (Election, Session Pickup & Split-Brain)',
              estHours: 2.5
            },
            {
              vendorId: 'juniper',
              categoryId: 'junos-srx-firewalls',
              subcategoryId: 'junos-srx-flow-nat',
              topicId: 'srx-zones-policies-nat',
              label: 'JUNOS: SRX Packet Flow, Security Zones, Policies & NAT',
              estHours: 3
            }
          ]
        },
        {
          week: 9,
          title: 'Enterprise SD-WAN Fabrics & Zero-Trust NAC (ISE vs ClearPass)',
          focus: 'Engineer Cisco Catalyst SD-WAN (OMP/TLOCs/AAR) and Fortinet SD-WAN + ADVPN 2.0, then master 802.1X/EAP-TLS/TEAP/RadSec/CoA across Cisco ISE, Aruba ClearPass & Extreme XIQ.',
          hours: 21,
          outcomes: [
            'Design Catalyst SD-WAN OMP/TLOCs & Fortinet ADVPN 2.0 SLA steering',
            'Write IBNS 2.0 C3PL configs & ClearPass Enforcement Profiles',
            'Compare Cisco ISE 3.4 vs Aruba ClearPass 6.12 side-by-side'
          ],
          items: [
            {
              vendorId: 'cisco',
              categoryId: 'routing-sdwan',
              subcategoryId: 'catalyst-sdwan',
              topicId: 'sdwan-control-plane-omp',
              label: 'CISCO: Catalyst SD-WAN — Manager, Validator, Controller, OMP & TLOCs',
              estHours: 3.5
            },
            {
              vendorId: 'cisco',
              categoryId: 'routing-sdwan',
              subcategoryId: 'catalyst-sdwan',
              topicId: 'sdwan-bfd-aar-policies',
              label: 'CISCO: BFD Over IPsec, Application-Aware Routing & Centralized Policies',
              estHours: 3
            },
            {
              vendorId: 'fortinet',
              categoryId: 'fortinet-sdwan-vpn',
              subcategoryId: 'sdwan-advpn-2',
              topicId: 'fortinet-sdwan-advpn2',
              label: 'FORTI: Fortinet SD-WAN (SLA Probes, Rules) & ADVPN 2.0 Shortcuts',
              estHours: 3
            },
            {
              vendorId: 'cisco',
              categoryId: 'identity-ise',
              subcategoryId: 'ise-ibns2-auth',
              topicId: 'ibns2-c3pl-eap-teap',
              label: 'CISCO: ISE IBNS 2.0 (C3PL) on IOS-XE & EAP-TLS / TEAP Flows',
              estHours: 3.5
            },
            {
              vendorId: 'aruba',
              categoryId: 'aruba-clearpass',
              subcategoryId: 'clearpass-dot1x-radsec-tacacs',
              topicId: 'clearpass-dot1x-eaptls-radsec-coa',
              label: 'ARUBA: ClearPass 802.1X, MAB, EAP-TLS, RadSec (2083) & RADIUS CoA',
              estHours: 3.5
            },
            {
              vendorId: 'aruba',
              categoryId: 'aruba-clearpass',
              subcategoryId: 'clearpass-vs-ise',
              topicId: 'cisco-ise-vs-aruba-clearpass',
              label: 'ARUBA / CISCO: Cisco ISE 3.4 vs Aruba ClearPass 6.12 Architect Comparison',
              estHours: 2
            },
            {
              vendorId: 'extreme',
              categoryId: 'extreme-xiq-ztna-ops',
              subcategoryId: 'xiq-copilot-nac-ztna',
              topicId: 'extreme-xiq-cloud-nac-ztna',
              label: 'EXTREME: ExtremeCloud IQ, CoPilot AIOps, Cloud NAC & Universal ZTNA',
              estHours: 2.5
            }
          ]
        }
      ]
    },
    {
      id: 'phase-4-observability-automation-cloud',
      name: 'Phase 4: Observability, Automation IaC, Hybrid Cloud & Interview Prep',
      weeksRange: 'Weeks 10–12',
      goal: 'Master Wireshark packet forensics, gNMI streaming telemetry, Python/NetBox CI/CD automation, AWS/Azure hybrid transit, and senior interview defense.',
      weeks: [
        {
          week: 10,
          title: 'Wireshark Deep Packet Forensics, Wireless Triage & Streaming Telemetry',
          focus: 'Isolate TCP retransmissions, Zero Window, PMTUD, and TLS 1.3 in Wireshark, execute Aruba/Mist wireless diagnostics, and modernize monitoring from SNMP to gNMI/OpenConfig.',
          hours: 19.5,
          outcomes: [
            'Prove network vs application bottlenecks using Wireshark TCP flags',
            'Diagnose offline APs, brownfield AOS-10 migrations & Mist SLEs',
            'Design OpenConfig gNMI + IPFIX + Syslog TLS observability stacks'
          ],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'monitoring-observability',
              subcategoryId: 'wireshark-packet-analysis',
              topicId: 'wireshark-tcp-tls-diagnostics',
              label: 'CORE: Wireshark Deep Packet Analysis (TCP Retrans, Zero Window, TLS)',
              estHours: 2.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'monitoring-observability',
              subcategoryId: 'telemetry-snmp-gnmi',
              topicId: 'solarwinds-vs-gnmi-observability',
              label: 'CORE: SolarWinds/PRTG vs Modern Observability (SNMPv3, IPFIX, gNMI)',
              estHours: 2
            },
            {
              vendorId: 'aruba',
              categoryId: 'aruba-wireless',
              subcategoryId: 'wireless-tshoot-migration',
              topicId: 'wireless-tshoot-aos10-migration',
              label: 'ARUBA: Offline AP Root-Cause, Wi-Fi Triage & AOS-8 to AOS-10 Migration',
              estHours: 4
            },
            {
              vendorId: 'arista',
              categoryId: 'arista-cloudvision-telemetry',
              subcategoryId: 'cvp-studios-terminattr',
              topicId: 'arista-terminattr-gnmi',
              label: 'ARISTA: TerminAttr & CloudVision gNMI Streaming Telemetry',
              estHours: 1.5
            },
            {
              vendorId: 'aruba',
              categoryId: 'aruba-monitoring',
              subcategoryId: 'central-vs-airwave',
              topicId: 'aruba-central-vs-airwave-ops',
              label: 'ARUBA: AirWave (VisualRF/AMON) vs Aruba Central AIOps Operations',
              estHours: 3
            },
            {
              vendorId: 'cisco',
              categoryId: 'programmability-telemetry',
              subcategoryId: 'cat-center-epc-packet-trace',
              topicId: 'catalyst-center-epc-packet-trace',
              label: 'CISCO: Catalyst Center Assurance, EPC & IOS-XE Packet-Trace',
              estHours: 2.5
            },
            {
              vendorId: 'juniper',
              categoryId: 'juniper-mist-ai',
              subcategoryId: 'mist-assurance-marvis',
              topicId: 'mist-wired-wifi-wan-assurance',
              label: 'JUNOS: Mist AI Wired, Wi-Fi & WAN Assurance (SLEs & dPCAP)',
              estHours: 2.5
            },
            {
              vendorId: 'juniper',
              categoryId: 'juniper-mist-ai',
              subcategoryId: 'mist-assurance-marvis',
              topicId: 'mist-marvis-vna-aiops',
              label: 'JUNOS: Marvis Virtual Network Assistant (VNA), Actions & Minis',
              estHours: 1.5
            }
          ]
        },
        {
          week: 11,
          title: 'Network Automation (Python/Nornir/NetBox CI/CD) & Hybrid Cloud Transit',
          focus: 'Build NetBox-driven Nornir/Scrapli/AVD/NETCONF automation pipelines and architect AWS Direct Connect/TGW/GWLB & Azure Virtual WAN/ExpressRoute/Route Server hybrid networks.',
          hours: 15,
          outcomes: [
            'Choose Netmiko/Scrapli vs NAPALM vs Nornir vs NETCONF/RESTCONF',
            'Integrate NetBox Source of Truth into GitOps CI/CD pipelines',
            'Prevent asymmetric routing across AWS TGW/GWLB & Azure Route Server'
          ],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'network-automation-iac',
              subcategoryId: 'python-netbox-cicd',
              topicId: 'python-nornir-netbox-cicd',
              label: 'CORE: Python (Netmiko, NAPALM, Nornir, Scrapli), Ansible, NetBox & CI/CD',
              estHours: 3
            },
            {
              vendorId: 'arista',
              categoryId: 'arista-automation-troubleshooting',
              subcategoryId: 'arista-eapi-avd',
              topicId: 'arista-eapi-and-avd',
              label: 'ARISTA: eAPI JSON-RPC & Arista AVD (Architect, Validate, Deploy)',
              estHours: 2.5
            },
            {
              vendorId: 'cisco',
              categoryId: 'programmability-telemetry',
              subcategoryId: 'yang-mdt-gnmi',
              topicId: 'netconf-restconf-gnmi-mdt',
              label: 'CISCO: NETCONF/RESTCONF YANG Models & Model-Driven Telemetry (MDT)',
              estHours: 3
            },
            {
              vendorId: 'juniper',
              categoryId: 'junos-fundamentals',
              subcategoryId: 'junos-architecture-commits',
              topicId: 'junos-automation-netconf-pyez',
              label: 'JUNOS: NETCONF, PyEZ, Config Load Verbs & gNMI Telemetry',
              estHours: 1.5
            },
            {
              vendorId: 'core-engineering',
              categoryId: 'cloud-hybrid-connectivity',
              subcategoryId: 'aws-azure-hybrid-cloud',
              topicId: 'aws-azure-directconnect-expressroute',
              label: 'CORE: AWS (VPC, TGW, DX) & Azure (vWAN, ExpressRoute, Route Server)',
              estHours: 3
            },
            {
              vendorId: 'juniper',
              categoryId: 'junos-enterprise-sp-routing',
              subcategoryId: 'junos-routing-instances-vrfs',
              topicId: 'junos-vrfs-route-leaking',
              label: 'JUNOS: Routing Instances (virtual-router vs vrf) & Route Leaking',
              estHours: 2
            }
          ]
        },
        {
          week: 12,
          title: 'Multi-Vendor Production Triage & Senior English Mock Interviews',
          focus: 'Consolidate everything with Panorama/SCM, PAN-OS Day 7 Mock Interview, FortiGate `diagnose debug flow`, Arista EVPN/MLAG packet debugging, Nexus Border Leaf integration, and full Interview Drill mode.',
          hours: 15,
          outcomes: [
            'Triage live firewall, EVPN & optical incidents using exact vendor CLIs',
            'Deliver crisp, structured Senior-level answers in English interviews',
            'Complete full Interview Drill bank across all 8 modules'
          ],
          items: [
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-7day-bootcamp',
              subcategoryId: 'bootcamp-days-6-7',
              topicId: 'day6-panorama-scm',
              label: 'PAN-OS: Day 6 — Panorama Device Groups, Templates & Strata Cloud Manager',
              estHours: 2
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-7day-bootcamp',
              subcategoryId: 'bootcamp-days-6-7',
              topicId: 'day7-troubleshooting-mock-interview',
              label: 'PAN-OS: Day 7 — Logs, Session Browser, Packet Capture & Mock Interview',
              estHours: 3
            },
            {
              vendorId: 'palo-alto',
              categoryId: 'panos-troubleshooting-interview',
              subcategoryId: 'cli-diagnostics-interview-qa',
              topicId: 'panos-senior-interview-masterclass',
              label: 'PAN-OS: Senior PAN-OS Interview Masterclass (9 Core Scenarios)',
              estHours: 2.5
            },
            {
              vendorId: 'fortinet',
              categoryId: 'fortinet-ha-management-cli',
              subcategoryId: 'fortimanager-fortianalyzer-cli',
              topicId: 'fortigate-cli-troubleshooting',
              label: 'FORTI: FortiGate CLI Troubleshooting & Senior Interview Playbook',
              estHours: 2.5
            },
            {
              vendorId: 'arista',
              categoryId: 'arista-automation-troubleshooting',
              subcategoryId: 'arista-cli-packet-troubleshooting',
              topicId: 'arista-evpn-mlag-tcpdump-diag',
              label: 'ARISTA: Production Troubleshooting — tcpdump, show bgp evpn & show mlag',
              estHours: 2
            },
            {
              vendorId: 'cisco',
              categoryId: 'datacenter-nxos',
              subcategoryId: 'nxos-vxlan-evpn',
              topicId: 'vpc-anycast-vtep-border',
              label: 'CISCO: vPC + VXLAN Anycast VTEP, Fabric Peering & Border Leaf',
              estHours: 3
            }
          ]
        }
      ]
    }
  ]
};
