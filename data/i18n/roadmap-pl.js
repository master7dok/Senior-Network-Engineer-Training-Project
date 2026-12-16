window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.roadmap = {
  title: '12-tygodniowy plan nauki Senior Network Engineer (2026–2027)',
  subtitle: 'Ustrukturyzowany 3-miesięczny plan opanowania fundamentów wielowendorowych, optyki ciemnych włókien, fabryk EVPN-VXLAN, Wi-Fi 7/8, NGFW/Zero Trust, telemetrii strumieniowej, Python/NetBox IaC i chmury hybrydowej.',
  phases: {
    'phase-1-core-foundations': {
      name: 'Etap 1: Podstawy L2/L3 i fizyczna warstwa optyczna',
      goal: 'Opanować bezpętlową odporność L2, MLAG/vPC/VSX, mechanizmy i diagnostykę OSPF/BGP oraz inżynierię ciemnych włókien i optyki 400G.'
    },
    'phase-2-fabrics-campus': {
      name: 'Etap 2: Fabryki centrów danych i nowoczesne sieci Wi-Fi 7/8',
      goal: 'Projektować wielowendorowe fabryki EVPN-VXLAN (Cisco NX-OS, Arista EOS, Juniper QFX), IOS-XE QoS/MQC, Extreme SPB, Cisco SD-Access oraz korporacyjne sieci bezprzewodowe Wi-Fi 6E/7/8.'
    },
    'phase-3-security-sdwan-nac': {
      name: 'Etap 3: Zero Trust, bezpieczeństwo NGFW, SD-WAN i NAC',
      goal: 'Opanować Palo Alto PAN-OS (7-dniowy bootcamp + SP3/deszyfrowanie TLS/HA), Fortinet FortiOS 7.6 i ADVPN, Juniper SRX, SD-WAN oraz Cisco ISE vs Aruba ClearPass.'
    },
    'phase-4-observability-automation-cloud': {
      name: 'Etap 4: Obserwowalność, automatyzacja IaC, chmura hybrydowa i rekrutacja',
      goal: 'Opanować analizę pakietów Wireshark, telemetrię gNMI, potoki Python/NetBox CI/CD, tranzyt hybrydowy AWS/Azure oraz obronę na rozmowach technicznych Senior.'
    }
  },
  weeks: {
    1: {
      title: 'Odporność Layer 2, Multi-Chassis LAG i bezpieczeństwo pierwszego skoku',
      focus: 'Eliminuj awarie L2 przez zrozumienie zbieżności RSTP/MSTP, BPDU/Root/Loop Guard, LACP, ochronę przed split-brain w MLAG/vPC/VSX, Q-in-Q oraz DAI/MACsec.',
      outcomes: [
        'Przewidywać elekcję Root w RSTP/MSTP oraz skutki burz TCN',
        'Projektować rdzenie MLAG/VSX/SVL odporne na split-brain',
        'Zabezpieczać porty dostępowe za pomocą Snooping, DAI i MACsec'
      ],
      itemLabels: [
        'CORE: Architektura STP, RSTP i MSTP, elekcja Root Bridge i burze TCN',
        'CORE: BPDU Guard, Root Guard, Loop Guard, UDLD i odzyskiwanie Err-Disable',
        'CORE: LACP (802.3ad/802.1AX) i Multi-Chassis LAG (MLAG / vPC / VSX)',
        'CORE: 802.1Q, Q-in-Q (802.1ad) i FHRP (HSRP vs VRRP vs Anycast GW)',
        'CORE: DHCP Snooping, DAI, IP Source Guard i MACsec (802.1AE)',
        'CISCO: StackWise-480/1T, StackWise Virtual (SVL) i Dual-Active Detection',
        'ARUBA: AOS-CX VSX vs VSF i porównanie z Cisco vPC / StackWise'
      ]
    },
    2: {
      title: 'OSPF, EIGRP DUAL, PBR/FHRP/HA i produkcyjne bezpieczeństwo BGP',
      focus: 'Przećwicz LSA/obszary OSPF i awarie sąsiedztwa, EIGRP DUAL i 64-bitowe Wide Metrics, PBR/HSRP/GLBP/SSO/NSF oraz 13-krokowy Best-Path BGP, społeczności, RPKI ROV i Graceful Restart.',
      outcomes: [
        'Diagnozować każdy stan zawieszenia OSPF (EXSTART, INIT, FULL-bez-tras)',
        'Obliczać EIGRP DUAL FD/RD/variance i projektować PBR/SSO/NSF',
        'Deterministycznie sterować BGP oraz wdrażać RPKI ROV i BFD'
      ],
      itemLabels: [
        'CORE: Stany OSPF, DR/BDR, typy obszarów i typy LSA (1–5, 7)',
        'CORE: Dokładne przyczyny awarii sąsiedztwa OSPF (MTU, timery, RID)',
        'CORE: iBGP vs eBGP, 4-bajtowe ASN i 13-krokowy Best-Path BGP',
        'CORE: Społeczności BGP, filtrowanie, RPKI (ROA/ROV) i Graceful Restart',
        'CISCO: Produkcyjne utwardzanie BGP i OSPF w IOS-XE (BFD, NSF, VRF-Lite)',
        'CISCO: EIGRP DUAL, Classic vs Wide Metrics, Named Mode i RTP',
        'CISCO: Policy-Based Routing (PBR), strojenie HSRP/GLBP i RPR/SSO/NSF',
        'JUNOS: BGP policy-options, społeczności, wieloobszarowy OSPF i BFD'
      ]
    },
    3: {
      title: 'Ciemne włókna, optyka 10G–800G, Cisco Switching Paths i kampus',
      focus: 'Opanuj fizykę SMF/MMF, 400ZR/DWDM/EDFA i diagnostykę OTDR wraz z Control/Data plane Cisco, CAM/TCAM/CEF, architekturą 3-Tier/Collapsed Core oraz Inter-VLAN/VTP/DTP.',
      outcomes: [
        'Obliczać budżet strat łącza i diagnozować niski RX przez DOM/OTDR',
        'Projektować trasy ciemnych włókien o dywersyfikacji SRLG z BFD i OLP',
        'Diagnozować Cisco CEF FIB/Adjacency, wyczerpanie CAM/TCAM i 3-Tier Campus'
      ],
      itemLabels: [
        'CORE: Jednomodowe (OS2) vs wielomodowe (OM3/OM4/OM5) i dyspersja',
        'CORE: Transceivery optyczne i standardy zasięgu (10G–400G/800G, ZR+, BiDi)',
        'CORE: Ciemne włókna, CWDM i DWDM (siatka ITU, ROADM, EDFA i DCM)',
        'CORE: Diagnostyka niskiej mocy RX (DOM/DDM, zgięcia i wykresy OTDR)',
        'CORE: Dywersyfikacja kabli, Optical Line Protection (OLP) i BFD <50 ms',
        'CISCO: Switching Paths — Control vs Data Plane, CAM/TCAM i CEF',
        'CISCO: Architektura Enterprise, 3-Tier/Collapsed Core i Inter-VLAN/VTP/DTP',
        'CISCO: Routed Access (L3 do dostępu) vs klasyczny L2 Access',
        'JUNOS: Control vs Forwarding Plane, Candidate Config i Commit Confirmed'
      ]
    },
    4: {
      title: 'Fabryki EVPN-VXLAN, Nexus vPC, underlaye eBGP Arista i IOS-XE QoS',
      focus: 'Poznaj trasy MP-BGP EVPN 1–5, Symmetric IRB, Cisco NX-OS vPC/Anycast VTEP, nienumerowane fabryki eBGP Arista wg RFC 7938/5549 oraz architekturę QoS MQC/LLQ/WRED w IOS-XE.',
      outcomes: [
        'Śledzić trasy EVPN Type 2/3/5 i przepływ pakietów w Symmetric IRB',
        'Rozwiązywać błędy spójności Type-1/Type-2 w Nexus vPC i Anycast VTEP',
        'Budować fabryki Arista eBGP oraz projektować IOS-XE DSCP/MQC/LLQ/WRED QoS'
      ],
      itemLabels: [
        'CORE: Typy tras MP-BGP EVPN 1–5, L2/L3VNI i Anycast Gateway',
        'CISCO: Architektura Nexus 9000 vPC, porty Orphan i Auto-Recovery',
        'CISCO: Underlay NX-OS VXLAN EVPN, Anycast GW i Symmetric IRB',
        'CISCO: Architektura IOS-XE QoS — DSCP/CoS, Trust, MQC, LLQ i WRED',
        'ARISTA: Dogłębny MLAG — Peer-Link, Keepalive i Reload-Delay',
        'ARISTA: Underlay RFC 7938 eBGP Leaf-Spine i BGP Unnumbered (RFC 5549)',
        'ARISTA: Typy tras EOS EVPN-VXLAN 2/3/5 i Symmetric IRB'
      ]
    },
    5: {
      title: 'Wielowendorowe fabryki: Juniper, Arista, Extreme SPB i Cisco SD-Access',
      focus: 'Porównaj Juniper CRB vs ERB i ESI-LAG, architekturę Arista Sysdb, podwójną osobowość sprzętu Extreme Switch Engine / Fabric Engine (802.1aq SPB) i Cisco SD-Access.',
      outcomes: [
        'Porównywać EVPN CRB vs ERB oraz ESI-LAG vs własnościowy MLAG',
        'Wyjaśniać architekturę Arista Sysdb i bezpieczne config sessions',
        'Porównywać Extreme Fabric Connect (SPB IS-IS / I-SID), VXLAN i SD-Access'
      ],
      itemLabels: [
        'JUNOS: EX/QFX Virtual Chassis vs EVPN ESI-LAG Multihoming',
        'JUNOS: EVPN-VXLAN CRB vs ERB i konfiguracja MAC-VRF',
        'ARISTA: Architektura Sysdb, Single Binary i Linux Bash',
        'EXTREME: Universal Hardware i Dual-Persona (Switch Engine vs Fabric Engine)',
        'EXTREME: Fabric Engine Shortest Path Bridging (SPB 802.1aq) i IS-IS',
        'EXTREME: I-SID L2/L3 VSN, Fabric Attach i SPB vs EVPN-VXLAN',
        'CISCO: Płaszczyzna sterowania SD-Access (LISP Pub/Sub) i fabryka VXLAN-GPO'
      ]
    },
    6: {
      title: 'Fizyka pasma RF, Wi-Fi 7/8 (802.11be/bn), CSMA/CA i korporacyjne WLAN',
      focus: 'Opanuj wszystkie standardy 802.11 aż po Wi-Fi 7 i Wi-Fi 8 (UHR), MU-MIMO/OFDMA/MLO, CSMA/CA (CCA/NAV/EDCA), wielowendorowe strojenie CLI i projektowanie Aruba AOS-8/AOS-10.',
      outcomes: [
        'Porównywać standardy od 802.11 do Wi-Fi 7 (MLO/320MHz) i Wi-Fi 8 (CO-BF/NPCA)',
        'Stroił CSMA/CA, OFDMA, MU-MIMO i Rx-SOP na Cisco/Aruba/FortiAP',
        'Projektować plany RF 6 GHz LPI/AFC dla Wi-Fi 6E/7 bez CCI/ACI'
      ],
      itemLabels: [
        'CORE: Wszystkie standardy Wi-Fi (od 802.11 po Wi-Fi 7 802.11be i Wi-Fi 8 UHR)',
        'CORE: Dogłębna analiza MU-MIMO, OFDMA, Beamforming, BSS Coloring i MLO',
        'CORE: Dlaczego Wi-Fi używa CSMA/CA (CCA, NAV, EDCA i Hidden Nodes)',
        'CORE: Praktyczna konfiguracja Wi-Fi, MU-MIMO i CSMA/CA w CLI producentów',
        'ARUBA: Central vs AirWave vs Mobility Controller (AOS-8 vs AOS-10)',
        'ARUBA: Projekt Wi-Fi 6E/7 w dużym biurze (6 GHz LPI/AFC, CCI vs ACI)',
        'ARUBA: Roaming klientów (802.11k/r/v), ClientMatch i AirMatch vs ARM'
      ]
    },
    7: {
      title: 'Architektura Zero Trust i intensywny bootcamp PAN-OS (Dni 1–5)',
      focus: 'Opanuj zasady NIST SP 800-207 Zero Trust i SASE, a następnie wykonaj dni 1–5 bootcampu Palo Alto PAN-OS: strefy, App-ID, NAT, IPsec/GlobalProtect i HA.',
      outcomes: [
        'Wyjaśniać przepływ SP3 oraz kolejność pre-NAT IP / post-NAT zone',
        'Konfigurować Source/Dest/U-Turn NAT i Route-Based IKEv2 IPsec w PAN-OS',
        'Weryfikować przełączanie Active/Passive HA i synchronizację sesji'
      ],
      itemLabels: [
        'CORE: Segmentacja, mikrosegmentacja, ZTNA i SASE (NIST SP 800-207)',
        'PAN-OS: Dzień 1 — zarządzanie, Security Zones, Virtual Routers i Commit',
        'PAN-OS: Dzień 2 — polityki bezpieczeństwa, App-ID i profile ochrony',
        'PAN-OS: Dzień 3 — mistrzostwo Source, Destination i U-Turn NAT',
        'PAN-OS: Dzień 4 — IPsec Site-to-Site i podstawy GlobalProtect',
        'PAN-OS: Dzień 5 — Active/Passive HA, HA1/HA2 i Link/Path Monitoring',
        'PAN-OS: Przepływ pakietów SP3 i kolejność oceny Security vs NAT'
      ]
    },
    8: {
      title: 'Zaawansowane firewalle: deszyfrowanie TLS, FortiOS 7.6 i Juniper SRX',
      focus: 'Zgłęb Forward/Inbound SSL Decryption i A/P vs A/A HA w PAN-OS, odciążanie sprzętowe NP7 w Fortinet, odejście od SSL-VPN w 7.6 na rzecz IPsec/ZTNA, FGCP HA i Juniper SRX.',
      outcomes: [
        'Bezpiecznie wdrażać i diagnozować deszyfrowanie Forward Proxy TLS 1.3',
        'Śledzić fastpath FortiGate NP7 i zapobieganie split-brain w FGCP',
        'Projektować zamienniki SSL-VPN w FortiOS 7.6 w oparciu o IPsec i ZTNA'
      ],
      itemLabels: [
        'PAN-OS: Deszyfrowanie SSL/TLS (Forward Proxy, Inbound i wyjątki pinningu)',
        'PAN-OS: Active/Passive vs Active/Active HA i zapobieganie Split-Brain',
        'FORTI: Architektura FortiOS 7.4/7.6 i odciążanie sprzętowe SPU/NP7',
        'FORTI: Polityki firewalla, inspekcja Flow vs Proxy, SSL i ZTNA',
        'FORTI: IPsec VPN i zmiana po wycofaniu SSL-VPN w FortiOS 7.6',
        'FORTI: Wysoka dostępność FGCP (elekcja, Session Pickup i Split-Brain)',
        'JUNOS: Przepływ pakietów SRX, Security Zones, polityki i NAT'
      ]
    },
    9: {
      title: 'Korporacyjne SD-WAN i systemy NAC Zero Trust (ISE vs ClearPass)',
      focus: 'Projektuj Cisco Catalyst SD-WAN (OMP/TLOC/AAR) i Fortinet SD-WAN + ADVPN 2.0 oraz 802.1X/EAP-TLS/TEAP/RadSec/CoA w Cisco ISE, Aruba ClearPass i Extreme XIQ.',
      outcomes: [
        'Konfigurować Catalyst SD-WAN OMP/TLOC i sterowanie SLA ADVPN 2.0',
        'Pisać konfiguracje IBNS 2.0 C3PL oraz profile Enforcement w ClearPass',
        'Porównywać Cisco ISE 3.4 i Aruba ClearPass 6.12 na poziomie architekta'
      ],
      itemLabels: [
        'CISCO: Catalyst SD-WAN — Manager, Validator, Controller, OMP i TLOC',
        'CISCO: BFD nad IPsec, Application-Aware Routing i polityki centralne',
        'FORTI: Fortinet SD-WAN (SLA Probes, Rules) i skróty ADVPN 2.0',
        'CISCO: ISE IBNS 2.0 (C3PL) na IOS-XE i przepływy EAP-TLS / TEAP',
        'ARUBA: ClearPass 802.1X, MAB, EAP-TLS, RadSec (2083) i RADIUS CoA',
        'ARUBA / CISCO: Porównanie architektoniczne Cisco ISE 3.4 vs ClearPass 6.12',
        'EXTREME: ExtremeCloud IQ, CoPilot AIOps, Cloud NAC i Universal ZTNA'
      ]
    },
    10: {
      title: 'Forensyka Wireshark, diagnostyka Wi-Fi i telemetria strumieniowa',
      focus: 'Izoluj retransmisje TCP, Zero Window, PMTUD i TLS 1.3 w Wireshark, diagnozuj sieci Wi-Fi Aruba/Mist i modernizuj monitoring z SNMP na gNMI/OpenConfig.',
      outcomes: [
        'Rozróżniać winy sieci od serwera za pomocą flag TCP w Wireshark',
        'Diagnozować AP offline, migracje AOS-10 i metryki SLE w Mist',
        'Projektować stosy obserwowalności OpenConfig gNMI + IPFIX + Syslog TLS'
      ],
      itemLabels: [
        'CORE: Głęboka analiza Wireshark (retransmisje TCP, Zero Window, TLS)',
        'CORE: SolarWinds/PRTG vs nowoczesna obserwowalność (SNMPv3, IPFIX, gNMI)',
        'ARUBA: Diagnostyka AP offline, słabego Wi-Fi i migracja AOS-8 -> AOS-10',
        'ARISTA: TerminAttr i telemetria strumieniowa CloudVision gNMI',
        'ARUBA: AirWave (VisualRF/AMON) vs operacje Aruba Central AIOps',
        'CISCO: Catalyst Center Assurance, EPC i IOS-XE Packet-Trace',
        'JUNOS: Mist AI Wired, Wi-Fi i WAN Assurance (SLEs i dPCAP)',
        'JUNOS: Wirtualny asystent Marvis (VNA), Marvis Actions i Minis'
      ]
    },
    11: {
      title: 'Automatyzacja sieci (Python/Nornir/NetBox CI/CD) i chmura hybrydowa',
      focus: 'Buduj potoki IaC oparte na NetBox z Nornir/Scrapli/AVD/NETCONF oraz projektuj hybrydowy tranzyt AWS Direct Connect/TGW/GWLB i Azure vWAN/ExpressRoute/Route Server.',
      outcomes: [
        'Dobierać między Netmiko/Scrapli, NAPALM, Nornir i NETCONF/RESTCONF',
        'Integrować NetBox Source of Truth z potokami GitOps CI/CD',
        'Unikać routingu asymetrycznego za AWS TGW/GWLB i Azure Route Server'
      ],
      itemLabels: [
        'CORE: Python (Netmiko, NAPALM, Nornir, Scrapli), Ansible, NetBox i CI/CD',
        'ARISTA: eAPI JSON-RPC i Arista AVD (Architect, Validate, Deploy)',
        'CISCO: Modele NETCONF/RESTCONF YANG i Model-Driven Telemetry (MDT)',
        'JUNOS: NETCONF, PyEZ, czasowniki ładowania konfiguracji i gNMI',
        'CORE: AWS (VPC, TGW, DX) i Azure (vWAN, ExpressRoute, Route Server)',
        'JUNOS: Routing Instances (virtual-router vs vrf) i Route Leaking'
      ]
    },
    12: {
      title: 'Produkcyjny triage CLI i finałowe próbne rozmowy po angielsku',
      focus: 'Utrwal wiedzę na Panorama/SCM, Dniu 7 PAN-OS Mock Interview, `diagnose debug flow` FortiGate, diagnostyce Arista EVPN/MLAG, Border Leaf w Nexus oraz w trybie Interview Drill.',
      outcomes: [
        'Sprawnie diagnozować incydenty na firewallach, EVPN i optyce z poziomu CLI',
        'Udzielać zwięzłych, ustrukturyzowanych odpowiedzi po angielsku na rozmowach Senior',
        'Przejść pełny bank pytań Interview Drill ze wszystkich 8 modułów'
      ],
      itemLabels: [
        'PAN-OS: Dzień 6 — Panorama Device Groups, Templates i Strata Cloud Manager',
        'PAN-OS: Dzień 7 — logi, Session Browser, Packet Capture i próbna rozmowa',
        'PAN-OS: Masterclass Senior PAN-OS (9 kluczowych scenariuszy rekrutacyjnych)',
        'FORTI: Diagnostyka CLI FortiGate i playbook na rozmowę Senior',
        'ARISTA: Diagnostyka produkcyjna — tcpdump, show bgp evpn i show mlag',
        'CISCO: vPC + VXLAN Anycast VTEP, Fabric Peering i Border Leaf'
      ]
    }
  }
};
