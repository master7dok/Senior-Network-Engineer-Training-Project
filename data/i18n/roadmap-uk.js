window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.roadmap = {
  title: '12-тижневий план підготовки Senior Network Engineer (2026–2027)',
  subtitle: 'Структурований 3-місячний план опанування міжвендорної бази, оптики темного волокна, фабрик EVPN-VXLAN, Wi-Fi 7/8, NGFW/Zero Trust, потокової телеметрії, Python/NetBox IaC та гібридної хмари.',
  phases: {
    'phase-1-core-foundations': {
      name: 'Етап 1: Базова інженерія L2/L3 та фізичний оптичний рівень',
      goal: 'Опанувати безпетлеву відмовостійкість L2, MLAG/vPC/VSX, внутрішню роботу та діагностику OSPF/BGP і інженерію темного волокна й оптики 400G.'
    },
    'phase-2-fabrics-campus': {
      name: 'Етап 2: Фабрики дата-центрів та бездротові мережі Wi-Fi 7/8',
      goal: 'Проєктувати мультивендорні фабрики EVPN-VXLAN (Cisco NX-OS, Arista EOS, Juniper QFX), IOS-XE QoS/MQC, Extreme SPB, Cisco SD-Access та сучасні кампусні мережі Wi-Fi 6E/7/8.'
    },
    'phase-3-security-sdwan-nac': {
      name: 'Етап 3: Zero Trust, безпека NGFW, SD-WAN та NAC',
      goal: 'Опанувати Palo Alto PAN-OS (7-денний буткемп + SP3/TLS-дешифрування/HA), Fortinet FortiOS 7.6 та ADVPN, Juniper SRX, SD-WAN і Cisco ISE проти Aruba ClearPass.'
    },
    'phase-4-observability-automation-cloud': {
      name: 'Етап 4: Спостережуваність, автоматизація IaC, гібридна хмара та інтерв’ю',
      goal: 'Оволодіти пакетною форензикою Wireshark, телеметрією gNMI, конвеєрами Python/NetBox CI/CD, гібридним транзитом AWS/Azure та захистом на Senior-співбесідах.'
    }
  },
  weeks: {
    1: {
      title: 'Відмовостійкість Layer 2, Multi-Chassis LAG та безпека першого хопу',
      focus: 'Усувайте L2-збої через розуміння збіжності RSTP/MSTP, BPDU/Root/Loop Guard, LACP, запобігання split-brain у MLAG/vPC/VSX, Q-in-Q та DAI/MACsec.',
      outcomes: [
        'Прогнозувати вибори Root у RSTP/MSTP та вплив штормів TCN',
        'Проєктувати відмовостійкі ядра MLAG/VSX/SVL без split-brain',
        'Захищати порти доступу за допомогою Snooping, DAI та MACsec'
      ],
      itemLabels: [
        'CORE: Архітектура STP, RSTP і MSTP, вибори Root Bridge та шторми TCN',
        'CORE: BPDU Guard, Root Guard, Loop Guard, UDLD та відновлення Err-Disable',
        'CORE: LACP (802.3ad/802.1AX) та Multi-Chassis LAG (MLAG / vPC / VSX)',
        'CORE: 802.1Q, Q-in-Q (802.1ad) та FHRP (HSRP проти VRRP проти Anycast GW)',
        'CORE: DHCP Snooping, DAI, IP Source Guard та MACsec (802.1AE)',
        'CISCO: StackWise-480/1T, StackWise Virtual (SVL) та Dual-Active Detection',
        'ARUBA: AOS-CX VSX проти VSF та порівняння з Cisco vPC / StackWise'
      ]
    },
    2: {
      title: 'OSPF, EIGRP DUAL, PBR/FHRP/HA та продакшн-безпека BGP',
      focus: 'Опрацюйте LSA/області OSPF і збої суміжності, EIGRP DUAL і 64-бітні Wide Metrics, PBR/HSRP/GLBP/SSO/NSF, а також 13-кроковий Best-Path BGP, спільноти, RPKI ROV та Graceful Restart.',
      outcomes: [
        'Діагностувати кожен стан зависання OSPF (EXSTART, INIT, FULL-без-маршрутів)',
        'Розраховувати EIGRP DUAL FD/RD/variance та налаштовувати PBR/SSO/NSF',
        'Детерміновано керувати BGP і розгортати RPKI ROV та BFD-захист'
      ],
      itemLabels: [
        'CORE: Стани OSPF, DR/BDR, типи областей та типи LSA (1–5, 7)',
        'CORE: Точні першопричини збоїв суміжності OSPF (MTU, таймери, RID)',
        'CORE: iBGP проти eBGP, 4-байтові ASN та 13-кроковий Best-Path BGP',
        'CORE: Спільноти BGP, фільтрація, RPKI (ROA/ROV) та Graceful Restart',
        'CISCO: Продакшн-загартування BGP та OSPF на IOS-XE (BFD, NSF, VRF-Lite)',
        'CISCO: EIGRP DUAL, Classic проти Wide Metrics, Named Mode та RTP',
        'CISCO: Policy-Based Routing (PBR), HSRP/GLBP тюнінг та RPR/SSO/NSF',
        'JUNOS: BGP policy-options, спільноти, мультиобласний OSPF та BFD'
      ]
    },
    3: {
      title: 'Темне волокно, оптика 10G–800G, Cisco Switching Paths та кампус',
      focus: 'Опануйте фізику SMF/MMF, 400ZR/DWDM/EDFA та OTDR-діагностику разом із Control/Data plane Cisco, CAM/TCAM/CEF, 3-Tier/Collapsed Core та Inter-VLAN/VTP/DTP.',
      outcomes: [
        'Розраховувати оптичний бюджет і діагностувати низький RX через DOM/OTDR',
        'Проєктувати SRLG-диверсифіковані траси темного волокна з BFD і OLP',
        'Діагностувати Cisco CEF FIB/Adjacency, вичерпання CAM/TCAM і 3-Tier дизайн'
      ],
      itemLabels: [
        'CORE: Одномодове (OS2) проти багатомодового (OM3/OM4/OM5) та дисперсія',
        'CORE: Оптичні трансивери та стандарти дальності (10G–400G/800G, ZR+, BiDi)',
        'CORE: Темне волокно, CWDM та DWDM (сітка ITU, ROADM, EDFA та DCM)',
        'CORE: Діагностика низького RX (DOM/DDM, вигини та рефлектограми OTDR)',
        'CORE: Диверсифікація кабелю, Optical Line Protection (OLP) та BFD <50 мс',
        'CISCO: Switching Paths — Control проти Data Plane, CAM/TCAM та CEF',
        'CISCO: Архітектура Enterprise, 3-Tier/Collapsed Core та Inter-VLAN/VTP/DTP',
        'CISCO: Routed Access (L3 до доступу) проти класичного L2 Access',
        'JUNOS: Control проти Forwarding Plane, Candidate Config та Commit Confirmed'
      ]
    },
    4: {
      title: 'Фабрики EVPN-VXLAN, Nexus vPC, eBGP-андерлеї Arista та IOS-XE QoS',
      focus: 'Розберіть маршрути MP-BGP EVPN 1–5, Symmetric IRB, Cisco NX-OS vPC/Anycast VTEP, ненумеровані eBGP-фабрики Arista за RFC 7938/5549 та архітектуру QoS MQC/LLQ/WRED у IOS-XE.',
      outcomes: [
        'Простежувати маршрути EVPN Type 2/3/5 та потік пакетів Symmetric IRB',
        'Усувати збої перевірок Type-1/Type-2 у Nexus vPC та Anycast VTEP',
        'Будувати фабрики Arista eBGP і налаштовувати IOS-XE DSCP/MQC/LLQ/WRED QoS'
      ],
      itemLabels: [
        'CORE: Типи маршрутів MP-BGP EVPN 1–5, L2/L3VNI та Anycast Gateway',
        'CISCO: Архітектура Nexus 9000 vPC, Orphan-порти та Auto-Recovery',
        'CISCO: Андерлей NX-OS VXLAN EVPN, Anycast GW та Symmetric IRB',
        'CISCO: Архітектура IOS-XE QoS — DSCP/CoS, Trust, MQC, LLQ та WRED',
        'ARISTA: Глибокий розбір MLAG — Peer-Link, Keepalive та Reload-Delay',
        'ARISTA: RFC 7938 eBGP Leaf-Spine андерлей та BGP Unnumbered (RFC 5549)',
        'ARISTA: Типи маршрутів EOS EVPN-VXLAN 2/3/5 та Symmetric IRB'
      ]
    },
    5: {
      title: 'Мультивендорні фабрики: Juniper, Arista, Extreme SPB та Cisco SD-Access',
      focus: 'Порівняйте Juniper CRB проти ERB та ESI-LAG, архітектуру Arista Sysdb, двоперсонне обладнання Extreme Switch Engine / Fabric Engine (802.1aq SPB) та Cisco SD-Access.',
      outcomes: [
        'Порівнювати EVPN CRB проти ERB та ESI-LAG проти пропрієтарного MLAG',
        'Пояснювати однобінарний Arista Sysdb та безпечні config sessions',
        'Порівнювати Extreme Fabric Connect (SPB IS-IS / I-SID), VXLAN та SD-Access'
      ],
      itemLabels: [
        'JUNOS: EX/QFX Virtual Chassis проти EVPN ESI-LAG Multihoming',
        'JUNOS: EVPN-VXLAN CRB проти ERB та конфігурація MAC-VRF',
        'ARISTA: Архітектура Sysdb, Single Binary та Linux Bash',
        'EXTREME: Universal Hardware та Dual-Persona (Switch Engine проти Fabric Engine)',
        'EXTREME: Fabric Engine Shortest Path Bridging (SPB 802.1aq) та IS-IS',
        'EXTREME: I-SID L2/L3 VSN, Fabric Attach та SPB проти EVPN-VXLAN',
        'CISCO: Площина керування SD-Access (LISP Pub/Sub) і фабрика VXLAN-GPO'
      ]
    },
    6: {
      title: 'Фізика бездротового ефіру, Wi-Fi 7/8 (802.11be/bn), CSMA/CA та WLAN',
      focus: 'Опануйте всі стандарти 802.11 до Wi-Fi 7 та Wi-Fi 8 (UHR), MU-MIMO/OFDMA/MLO, CSMA/CA (CCA/NAV/EDCA), крос-вендорний CLI-тюнінг і дизайн Aruba AOS-8/AOS-10.',
      outcomes: [
        'Порівнювати стандарти від 802.11 до Wi-Fi 7 (MLO/320MHz) і Wi-Fi 8 (CO-BF/NPCA)',
        'Налаштовувати CSMA/CA, OFDMA, MU-MIMO та Rx-SOP у Cisco/Aruba/FortiAP',
        'Проєктувати RF-плани 6 ГГц LPI/AFC для Wi-Fi 6E/7 без CCI/ACI'
      ],
      itemLabels: [
        'CORE: Усі стандарти Wi-Fi (від 802.11 до Wi-Fi 7 802.11be та Wi-Fi 8 UHR)',
        'CORE: Глибокий розбір MU-MIMO, OFDMA, Beamforming, BSS Coloring та MLO',
        'CORE: Чому Wi-Fi використовує CSMA/CA (CCA, NAV, EDCA та Hidden Nodes)',
        'CORE: Практичний CLI-тюнінг Wi-Fi, MU-MIMO та CSMA/CA у різних вендорів',
        'ARUBA: Central проти AirWave проти Mobility Controller (AOS-8 проти AOS-10)',
        'ARUBA: Дизайн Wi-Fi 6E/7 у великому офісі (6 ГГц LPI/AFC, CCI проти ACI)',
        'ARUBA: Роумінг клієнтів (802.11k/r/v), ClientMatch та AirMatch проти ARM'
      ]
    },
    7: {
      title: 'Архітектура Zero Trust та інтенсив PAN-OS (Дні 1–5)',
      focus: 'Закладіть принципи NIST SP 800-207 Zero Trust і SASE та пройдіть 1–5 дні буткемпу Palo Alto PAN-OS: зони, App-ID, NAT, IPsec/GlobalProtect та HA.',
      outcomes: [
        'Пояснювати потік SP3 і порядок оцінки pre-NAT IP / post-NAT zone',
        'Налаштовувати Source/Dest/U-Turn NAT та Route-Based IKEv2 IPsec на PAN-OS',
        'Перевіряти відмовостійкість Active/Passive HA та синхронізацію сесій'
      ],
      itemLabels: [
        'CORE: Сегментація, мікросегментація, ZTNA та SASE (NIST SP 800-207)',
        'PAN-OS: День 1 — керування, Security Zones, Virtual Routers і Commit',
        'PAN-OS: День 2 — політики безпеки, App-ID та профілі захисту',
        'PAN-OS: День 3 — майстерність Source, Destination і U-Turn NAT',
        'PAN-OS: День 4 — IPsec Site-to-Site та основи GlobalProtect',
        'PAN-OS: День 5 — Active/Passive HA, HA1/HA2 і Link/Path Monitoring',
        'PAN-OS: Потік пакетів SP3 та порядок перевірки Security проти NAT'
      ]
    },
    8: {
      title: 'Поглиблена архітектура фаєрволів: TLS-дешифрування, FortiOS 7.6 та Juniper SRX',
      focus: 'Опануйте Forward/Inbound SSL Decryption та A/P проти A/A HA у PAN-OS, апаратне розвантаження NP7 у Fortinet, міграцію SSL-VPN 7.6 на IPsec/ZTNA, FGCP HA та Juniper SRX.',
      outcomes: [
        'Безпечно впроваджувати та діагностувати дешифрування Forward Proxy TLS 1.3',
        'Розуміти fastpath FortiGate NP7 і запобігання split-brain у FGCP',
        'Проєктувати заміну SSL-VPN у FortiOS 7.6 через IPsec та ZTNA'
      ],
      itemLabels: [
        'PAN-OS: Дешифрування SSL/TLS (Forward Proxy, Inbound і винятки pinning)',
        'PAN-OS: Active/Passive проти Active/Active HA та запобігання Split-Brain',
        'FORTI: Архітектура FortiOS 7.4/7.6 та апаратне розвантаження SPU/NP7',
        'FORTI: Політики фаєрвола, Flow проти Proxy інспекції, SSL і ZTNA',
        'FORTI: IPsec VPN та перехід після видалення SSL-VPN у FortiOS 7.6',
        'FORTI: Висока доступність FGCP (вибори, Session Pickup і Split-Brain)',
        'JUNOS: Потік пакетів SRX, Security Zones, політики та NAT'
      ]
    },
    9: {
      title: 'Корпоративні фабрики SD-WAN та NAC Zero Trust (ISE проти ClearPass)',
      focus: 'Проєктуйте Cisco Catalyst SD-WAN (OMP/TLOC/AAR) і Fortinet SD-WAN + ADVPN 2.0, а також 802.1X/EAP-TLS/TEAP/RadSec/CoA у Cisco ISE, Aruba ClearPass та Extreme XIQ.',
      outcomes: [
        'Налаштовувати Catalyst SD-WAN OMP/TLOC та SLA-маршрутизацію ADVPN 2.0',
        'Писати конфіги IBNS 2.0 C3PL та профілі Enforcement у ClearPass',
        'Порівнювати Cisco ISE 3.4 та Aruba ClearPass 6.12 на рівні архітектора'
      ],
      itemLabels: [
        'CISCO: Catalyst SD-WAN — Manager, Validator, Controller, OMP і TLOC',
        'CISCO: BFD поверх IPsec, Application-Aware Routing та централізовані політики',
        'FORTI: Fortinet SD-WAN (SLA Probes, Rules) та тунелі ADVPN 2.0',
        'CISCO: ISE IBNS 2.0 (C3PL) на IOS-XE та сценарії EAP-TLS / TEAP',
        'ARUBA: ClearPass 802.1X, MAB, EAP-TLS, RadSec (2083) та RADIUS CoA',
        'ARUBA / CISCO: Архітектурне порівняння Cisco ISE 3.4 проти ClearPass 6.12',
        'EXTREME: ExtremeCloud IQ, CoPilot AIOps, Cloud NAC та Universal ZTNA'
      ]
    },
    10: {
      title: 'Форензика Wireshark, діагностика Wi-Fi та потокова телеметрія',
      focus: 'Локалізуйте TCP-ретрансмісії, Zero Window, PMTUD і TLS 1.3 у Wireshark, проводьте діагностику Wi-Fi Aruba/Mist та модернізуйте моніторинг до gNMI/OpenConfig.',
      outcomes: [
        'Доводити різницю між збоями мережі та хоста за прапорами TCP у Wireshark',
        'Усувати причини офлайнових AP, міграцій до AOS-10 і проблем Mist SLE',
        'Проєктувати стеки спостережуваності OpenConfig gNMI + IPFIX + Syslog TLS'
      ],
      itemLabels: [
        'CORE: Глибокий аналіз Wireshark (TCP-ретрансмісії, Zero Window, TLS)',
        'CORE: SolarWinds/PRTG проти сучасної спостережуваності (SNMPv3, IPFIX, gNMI)',
        'ARUBA: Діагностика офлайнових AP, поганого Wi-Fi та міграція AOS-8 -> AOS-10',
        'ARISTA: TerminAttr та потокова телеметрія CloudVision gNMI',
        'ARUBA: AirWave (VisualRF/AMON) проти операцій Aruba Central AIOps',
        'CISCO: Catalyst Center Assurance, EPC та IOS-XE Packet-Trace',
        'JUNOS: Mist AI Wired, Wi-Fi та WAN Assurance (SLEs і dPCAP)',
        'JUNOS: Віртуальний асистент Marvis (VNA), Marvis Actions та Minis'
      ]
    },
    11: {
      title: 'Автоматизація мереж (Python/Nornir/NetBox CI/CD) та гібридна хмара',
      focus: 'Будуйте IaC-конвеєри на базі NetBox із Nornir/Scrapli/AVD/NETCONF і проєктуйте гібридний транзит AWS Direct Connect/TGW/GWLB та Azure vWAN/ExpressRoute/Route Server.',
      outcomes: [
        'Обирати між Netmiko/Scrapli, NAPALM, Nornir і NETCONF/RESTCONF',
        'Інтегрувати NetBox Source of Truth у конвеєри GitOps CI/CD',
        'Уникати асиметричної маршрутизації за AWS TGW/GWLB та Azure Route Server'
      ],
      itemLabels: [
        'CORE: Python (Netmiko, NAPALM, Nornir, Scrapli), Ansible, NetBox і CI/CD',
        'ARISTA: eAPI JSON-RPC та Arista AVD (Architect, Validate, Deploy)',
        'CISCO: Моделі NETCONF/RESTCONF YANG та Model-Driven Telemetry (MDT)',
        'JUNOS: NETCONF, PyEZ, команди завантаження конфігурації та gNMI',
        'CORE: AWS (VPC, TGW, DX) та Azure (vWAN, ExpressRoute, Route Server)',
        'JUNOS: Routing Instances (virtual-router проти vrf) та Route Leaking'
      ]
    },
    12: {
      title: 'Продакшн CLI-тріаж та фінальні мок-інтерв’ю англійською',
      focus: 'Закріпіть матеріал на Panorama/SCM, Дні 7 PAN-OS Mock Interview, `diagnose debug flow` FortiGate, діагностиці Arista EVPN/MLAG, Border Leaf у Nexus та в режимі Interview Drill.',
      outcomes: [
        'Оперативно розслідувати інциденти на фаєрволах, EVPN і оптиці через CLI',
        'Чітко й структуровано відповідати на Senior-співбесідах англійською',
        'Пройти повний банк питань Interview Drill по всіх 8 модулях'
      ],
      itemLabels: [
        'PAN-OS: День 6 — Panorama Device Groups, Templates та Strata Cloud Manager',
        'PAN-OS: День 7 — логи, Session Browser, Packet Capture та мок-інтерв’ю',
        'PAN-OS: Майстер-клас Senior PAN-OS інтерв’ю (9 ключових сценаріїв)',
        'FORTI: CLI-діагностика FortiGate та підготовка до Senior-співбесіди',
        'ARISTA: Продакшн-діагностика — tcpdump, show bgp evpn і show mlag',
        'CISCO: vPC + VXLAN Anycast VTEP, Fabric Peering та Border Leaf'
      ]
    }
  }
};
