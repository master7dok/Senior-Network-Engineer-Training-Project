// Polish (pl) localization overlay for Cisco Systems curriculum (data/cisco.js)

window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.vendors['cisco'] = {
  tagline: 'IOS-XE Catalyst 9000, NX-OS Nexus 9000 vPC/EVPN, ISE 3.4, Catalyst SD-WAN oraz Telemetry',
  versionFocus: 'IOS-XE 17.15 · NX-OS 10.4 · ISE 3.4 · Catalyst Center (2026–2027)',
  categories: {
    'campus-switching': {
      name: 'Przełączanie kampusowe (IOS-XE Catalyst 9000)',
      summary: 'Architektura sieci kampusowych na Catalyst 9200/9300/9500/9600 z IOS-XE 17.15+: StackWise, StackWise Virtual, aktualizacje xFSU/ISSU, utwardzanie L2/L3 oraz fabryki SD-Access LISP/VXLAN.'
    },
    'datacenter-nxos': {
      name: 'Przełączanie w Data Center (NX-OS Nexus 9000)',
      summary: 'Architektury Data Center na Nexus 9000 pod kontrolą NX-OS 10.4(x): mechanika Virtual Port Channel (vPC), kontrole spójności Type-1/Type-2, fabryki VXLAN BGP EVPN oraz vPC Anycast VTEP.'
    },
    'routing-sdwan': {
      name: 'Routing korporacyjny i Catalyst SD-WAN',
      summary: 'Produkcyjne utwardzanie BGP oraz OSPF na IOS-XE (BFD, NSF/Graceful Restart, RPKI, VRF-Lite) wraz z Cisco Catalyst SD-WAN (Manager, Controller, Validator, OMP, TLOCs i AAR).'
    },
    'identity-ise': {
      name: 'Tożsamość i kontrola dostępu (Cisco ISE 3.3 / 3.4)',
      summary: 'Zero Trust Network Access z Cisco ISE 3.3/3.4: IBNS 2.0 (C3PL) na IOS-XE, EAP-TLS i TEAP EAP-Chaining, Profiling, dACLs, TrustSec SGTs, CoA, TACACS+ oraz porównanie z ClearPass.'
    },
    'programmability-telemetry': {
      name: 'Programowalność, Catalyst Center i Telemetry',
      summary: 'Nowoczesna automatyzacja sieci i głęboka obserwowalność na IOS-XE 17.15+: modele YANG, NETCONF/RESTCONF, telemetria strumieniowa gRPC/gNMI MDT, Catalyst Center Assurance, EPC i Packet-Trace.'
    }
  },
  subcategories: {
    'stackwise-svl-upgrades': {
      name: 'StackWise, StackWise Virtual i bezprzerwowe aktualizacje',
      summary: 'Topologie wysokiej dostępności, wykrywanie rozszczepienia Dual-Active Detection (DAD), operacje w trybie Install oraz aktualizacje bezprzerwowe lub z przestojem poniżej 30 sekund.'
    },
    'campus-l2-l3-design': {
      name: 'Najlepsze praktyki L2/L3 w kampusie oraz Routed Access',
      summary: 'Niezawodny Spanning Tree (RSTP/MST), ochrona portów, LACP, FHRP z BFD oraz nowoczesna kampusowa architektura L3 Routed Access.'
    },
    'sd-access-fabric': {
      name: 'Cisco SD-Access i kampusowa fabryka LISP/VXLAN',
      summary: 'Fabryka kampusowa Intent-based oddzielająca tożsamość punktu końcowego (IP/MAC + SGT) od fizycznej lokalizacji przełącznika poprzez underlay IS-IS, płaszczyznę sterowania LISP Pub/Sub i płaszczyznę danych VXLAN-GPO.'
    },
    'nxos-vpc-mastery': {
      name: 'Dogłębna analiza Virtual Port Channel (vPC)',
      summary: 'Podwójne podłączanie serwerów i przełączników do pary niezależnych płaszczyzn sterowania NX-OS z unikaniem pętli, blokowania portów orphan i scenariuszy split-brain.'
    },
    'nxos-vxlan-evpn': {
      name: 'VXLAN BGP EVPN na NX-OS 10.4',
      summary: 'Nowoczesna fabryka Data Center Spine-Leaf: routing underlay, replikacja BUM multicast lub ingress, trasy MP-BGP EVPN Type-2/3/5, Distributed Anycast Gateway i integracja vPC VTEP.'
    },
    'iosxe-routing-hardening': {
      name: 'Produkcyjne utwardzanie BGP i OSPF na IOS-XE',
      summary: 'Odporność routingu klasy operatorskiej, subsekundowe wykrywanie awarii BFD, filtrowanie prefiksów oraz segmentacja VRF-Lite na Catalyst 8000 / 9500.'
    },
    'catalyst-sdwan': {
      name: 'Cisco Catalyst SD-WAN (Manager, Controller, Validator)',
      summary: 'Nowoczesna architektura nakładkowa SD-WAN oparta na Catalyst SD-WAN Manager/Controller/Validator, OMP, TLOCs, BFD po IPsec oraz Application-Aware Routing (AAR).'
    },
    'ise-ibns2-auth': {
      name: '802.1X, MAB, EAP-TLS/TEAP oraz IBNS 2.0 (C3PL)',
      summary: 'Nowoczesna składnia Identity-Based Network Services 2.0 na Catalyst 9000, etapowe tryby wdrożenia oraz uwierzytelnianie certyfikatowe EAP-TLS / TEAP.'
    },
    'ise-tacacs-comparison': {
      name: 'Administracja urządzeniami TACACS+ oraz porównanie ISE i ClearPass',
      summary: 'Kontrola dostępu oparta na rolach (RBAC) dla CLI/API przez TACACS+ w ISE 3.4 oraz szczegółowe porównanie architektoniczne Cisco ISE i Aruba ClearPass.'
    },
    'yang-mdt-gnmi': {
      name: 'NETCONF/RESTCONF YANG oraz Model-Driven Telemetry (MDT)',
      summary: 'Odejście od parsowania CLI i 5-minutowego odpytywania SNMP na rzecz strukturalnych API YANG oraz subsekundowej telemetrii strumieniowej gRPC/gNMI.'
    },
    'cat-center-epc-packet-trace': {
      name: 'Catalyst Center Assurance, EPC i diagnostyka Packet-Trace',
      summary: 'Eksploatacja Cisco Catalyst Center 2.3.7 Assurance i SWIM wraz z wbudowanym przechwytywaniem pakietów IOS-XE Embedded Packet Capture (EPC) oraz śledzeniem FED/QFP Packet-Trace.'
    },
    'cisco-switching-paths': {
      name: 'Ścieżki przełączania Cisco, CAM/TCAM i architektura CEF',
      summary: 'Mechanika przekazywania sprzętowego vs programowego w IOS-XE: płaszczyzny Control/Data/Management, Process/Fast/CEF switching, wyczerpanie CAM/TCAM VMR/SDM oraz przepisywanie FIB/Adjacency.'
    },
    'cisco-enterprise-campus-qos': {
      name: 'Architektura korporacyjna, Inter-VLAN Routing i IOS-XE QoS',
      summary: 'Modularny projekt Cisco Enterprise (3-tier vs Collapsed Core), modele Inter-VLAN routing, pułapki VTP/DTP/PAgP oraz kompleksowy IOS-XE MQC QoS (DSCP/CoS, Trust Boundaries, LLQ/CBWFQ, WRED, Policing vs Shaping).'
    },
    'eigrp-pbr-redundancy': {
      name: 'EIGRP DUAL, Policy-Based Routing (PBR) i HA przełączników (RPR/SSO/NSF)',
      summary: 'Zagadnienia poziomu Principal: EIGRP Named Mode, 64-bitowe Wide Metrics, warunek wykonalności DUAL i ochrona przed SIA, Policy-Based Routing (PBR), dostrajanie FHRP (HSRPv1/v2, GLBP) oraz tryby HA supervisorów Catalyst (RPR/RPR+/SSO/NSF).'
    }
  },
  topics: {
    'stackwise-svl-dad': {
      title: 'StackWise-480/1T, StackWise Virtual (SVL) oraz Dual-Active Detection',
      designBrief: 'Rozróżniaj odporność pierścienia StackWise i zachowanie StackWise Virtual (SVL) przy utracie pojedynczego członka vs całej wiązki, wdrażaj bezpośrednie Fast Hello lub ePAgP DAD bez niewspieranych obejść oraz zarządzaj deterministycznym odtwarzaniem.',
      overview: 'Nowoczesne architektury kampusowe Cisco łączą płaszczyzny sterowania i zarządzania w warstwie dostępu (StackWise-480/1T na C9300/C9300X) oraz dystrybucji/rdzenia (StackWise Virtual na C9500/C9600/C9400). Opanowanie mechaniki pierścienia StackWise, utraty pojedynczego łącza SVL vs całej wiązki logicznej, wspieranych metod Dual-Active Detection (DAD) i zasad Recovery Reload zapobiega awariom split-brain przy uszkodzeniach światłowodów lub wkładek.',
      keyConcepts: [
        {
          term: 'StackWise-480 / StackWise-1T',
          detail: 'Sprzętowe stackowanie tylną magistralą za pomocą dedykowanych kabli StackWise na Catalyst 9300 (480 Gbps) i 9300X (1 Tbps) ze współdzieleniem zasilania StackPower i Stateful Switchover (SSO) między przełącznikami Active i Standby.'
        },
        {
          term: 'Wiązka logiczna StackWise Virtual (SVL)',
          detail: 'Wirtualizuje dwa identyczne przełączniki Catalyst 9400, 9500 lub 9600 w jedną logiczną płaszczyznę sterowania po bezpośrednich łączach Ethernet 10G/25G/40G/100G (i 400G na 9500X/9600X; do 8 łączy SVL w jednej wiązce logicznej; porty 1G i breakout NIE są wspierane dla SVL).'
        },
        {
          term: 'Dual-Active Detection (DAD)',
          detail: 'Mechanizm wykrywający jednoczesną utratę WSZYSTKICH fizycznych łączy SVL w wiązce logicznej przy włączonych obu przełącznikach. Bez DAD (lub przy jednoczesnej utracie DAD) oba przechodzą w rolę Active z identycznymi adresami SVI IP i systemowymi MAC, wywołując ciężki split-brain.'
        },
        {
          term: 'Enhanced PAgP (ePAgP) vs bezpośredni Fast Hello DAD (brak BFD DAD na Cat 9K)',
          detail: 'SVL na Catalyst 9400/9500/9600 wspiera WYŁĄCZNIE dwie metody DAD: (1) bezpośredni Fast Hello DAD punkt-punkt (do 4 bezpośrednich łączy L2; nie może przechodzić przez przełącznik pośredni ani przenosić ruchu użytkowników) oraz (2) Enhanced PAgP (ePAgP) po dolnym MEC Cisco. BFD NIE jest wspieraną metodą SVL DAD na Catalyst 9000.'
        },
        {
          term: 'Recovery Mode oraz domyślne zachowanie Recovery Reload',
          detail: 'Po wykryciu dual-active dotychczasowy Active wchodzi w Recovery Mode (wyłącza wszystkie interfejsy inne niż SVL/DAD, aby się odizolować), podczas gdy Standby przejmuje rolę Active. Po fizycznym odzyskaniu SVL domyślnie (Recovery Reload włączony) odizolowany przełącznik automatycznie restartuje się, aby wrócić jako Standby, chyba że ustawiono `dual-active recovery-reload-disable`.'
        }
      ],
      architectureDetails: [
        'W pierścieniu StackWise-480/1T awaria jednego kabla stackowego obniża przepustowość o połowę (240 Gbps / 500 Gbps) bez przerwania pracy płaszczyzny sterowania; przerwanie dwóch kabli dzieli stos.',
        'Separacja awarii w SVL: utrata JEDNEGO fizycznego łącza w wielołączowej wiązce SVL redukuje pasmo SVL bez promocji Standby i bez split-brain; utrata CAŁEJ wiązki logicznej SVL (wszystkie łącza SVL w dół) wyzwala promocję SSO Standby->Active + DAD Recovery; utrata TYLKO łącza DAD przy zdrowym SVL generuje alarm bez przerywania przekazywania; jednoczesna utrata SVL i DAD powoduje niewykryty split-brain.',
        'Catalyst 9300 obsługuje do 8 przełączników w stosie (modułowy C9200 wspiera StackWise-160; stałoportowy C9200L ma StackWise-80). Zawsze eliminuj losowość autowyboru, jawnie ustawiając `switch priority 15` na Switch 1 i `priority 14` na Switch 2.',
        'StackWise Virtual (SVL) wymaga bezpośrednio połączonych identycznych modeli obudów/supervisorów, zgodnego poziomu licencji Network Advantage, identycznych wersji IOS-XE w trybie Install oraz dopasowanych szablonów SDM. Zarezerwuj globalnie VLAN 4094 na modelach innych niż 9500X (używany do IPC między obudowami).',
        'Oficjalne ograniczenie IOS-XE 17.15 (brak przełączników pośrednich / brak BFD DAD): zarówno łącza Fast Hello DAD, jak i łącza SVL MUSZĄ być bezpośrednimi połączeniami Ethernet między dwoma obudowami SVL (`stackwise-virtual dual-active-detection`, maks. 4 porty; dla SVL zakazane są porty `1G`, breakout oraz `SFP-10G-T-X`). NIE prowadź Fast Hello DAD przez pośredni przełącznik L2 (nawet w odizolowanym VLAN-ie) i nie myl IP BFD (OSPF/BGP/HSRP) lub starego Catalyst 6500 VSS L3 BFD z Catalyst 9000 SVL DAD.',
        'Ryzyko operacyjne i rollback: przed zmianą portów SVL/DAD lub opcji `dual-active recovery-reload-disable` zapisz konfigurację startową (`write memory` jest obowiązkowe, ponieważ domena i przypisania SVL aktualizują ROMMON/bazę systemu i działają dopiero po restarcie). Przy domyślnym Recovery Reload odzyskanie SVL automatycznie przeładuje odizolowaną obudowę; przy ustawionym `dual-active recovery-reload-disable` po sprawdzeniu optyki zrestartuj ręcznie WYŁĄCZNIE obudowę w Recovery Mode.'
      ],
      cliTitles: [
        'Catalyst 9500/9600 StackWise Virtual (SVL) oraz Fast Hello DAD',
        'Operacyjna weryfikacja SVL i StackWise'
      ],
      comparisonTable: {
        title: 'Porównanie architektur wysokiej dostępności w kampusie',
        headers: ['Cecha', 'StackWise-480 / 1T (C9300/X)', 'StackWise Virtual (C9500/C9600)', 'Niezależna para routowana (L3 ECMP)'],
        rows: [
          ['Maks. liczba węzłów', '8 fizycznych przełączników', '2 fizyczne przełączniki', '2+ niezależne przełączniki'],
          ['Medium połączeniowe', 'Dedykowane tylne kable StackWise (do 3 m)', 'Standardowy światłowód/DAC (10G/25G/40G/100G, km)', 'Standardowe routowane uplinki Ethernet'],
          ['Płaszczyzna sterowania', 'Jedna współdzielona płaszczyzna sterowania (SSO)', 'Jedna współdzielona płaszczyzna sterowania (SSO)', 'Całkowicie odizolowane płaszczyzny sterowania'],
          ['Ryzyko wspólnej awarii', 'Niskie–średnie (wspólny błąd OS / restart)', 'Średnie (wymaga DAD przeciw split-brain)', 'Najniższe (brak wspólnej awarii control plane)'],
          ['L2 MEC / Multi-Chassis LAG', 'Natywny cross-stack EtherChannel', 'Natywny cross-chassis EtherChannel', 'Wymaga L3 do brzegu lub EVPN ESI-LAG'],
          ['Typowa rola w kampusie', 'Szafy dostępowe (IDF)', 'Rdzeń zwinięty / Dystrybucja (MDF)', 'Duży rdzeń korporacyjny / Routowany Spine']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik SVL wchodzi w Recovery Mode (%STACKMGR-1-DUAL_ACTIVE_RECOVERY) i wyłącza wszystkie interfejsy klienckie',
          causes: [
            'Wszystkie łącza SVL między Switch 1 a Switch 2 upadły jednocześnie (przecięcie światłowodu, wysunięty QSFP28 lub awaria pojedynczego łącza SVL), podczas gdy łącze DAD pozostało aktywne.',
            'Łącza SVL szybko flappowały z powodu brudnych złączy lub niezgodności MTU/prędkości, wywołując timeout keepalive SVL.'
          ],
          resolution: [
            'Sprawdź warstwę fizyczną portów SVL poleceniami `show stackwise-virtual link` i `show interfaces transceiver detail`.',
            'Potwierdź, który przełącznik pozostał Active (`show switch`) i zweryfikuj poprawny przepływ ruchu na sprawnym chassis.',
            'Przywróć najpierw fizyczną łączność SVL. Przy domyślnym Recovery Reload odizolowany przełącznik zrestartuje się automatycznie po podniesieniu SVL; jeśli skonfigurowano `dual-active recovery-reload-disable`, zrestartuj ręcznie WYŁĄCZNIE obudowę w Recovery Mode, aby powróciła jako `STANDBY HOT`.'
          ]
        },
        {
          symptom: 'Członek stosu Catalyst 9300 nie dołącza po wymianie (V-Mismatch lub Version Mismatch)',
          causes: [
            'Przełącznik zastępczy ma starszą lub nowszą wersję IOS-XE niż przełącznik Active, a `software auto-upgrade` jest wyłączony.',
            'Niezgodność poziomu licencji (np. Network Essentials vs Network Advantage) lub szablonu SDM.'
          ],
          resolution: [
            'Włącz `software auto-upgrade enable` w konfiguracji globalnej przed podłączeniem nowego członka lub ręcznie uruchom go w trybie Install w wersji z Active.',
            'Sprawdź `show switch detail` i wyrównaj poziom licencji (`license boot level network-advantage addon dna-advantage`), po czym wykonaj reload.'
          ]
        }
      ],
      expected: 'Simulated evidence: `show stackwise-virtual link` pokazuje wszystkie porty wiązki SVL jako `Up`/`Ready`, a `show stackwise-virtual dual-active-detection` potwierdza bezpośrednie Fast Hello `Up` bez `In dual-active recovery mode: Yes`.',
      interviewQA: [
        {
          q: 'Dlaczego w StackWise Virtual nigdy nie wolno polegać wyłącznie na pojedynczym łączu SVL bez Dual-Active Detection?',
          a: 'Gdy w `stackwise-virtual link 1` spięte są co najmniej dwa fizyczne łącza SVL, awaria JEDNEGO członka NIE powoduje promocji Standby, ponieważ IPC działa dalej po pozostałych łączach. Jeśli jednak wdrożono TYLKO jedno łącze SVL (lub jednocześnie padną WSZYSTKIE łącza SVL), Standby przestaje odbierać pakiety keepalive i promuje się do roli Active. Oba przełączniki mają wtedy identyczne SVI, identyfikatory routingu i systemowe adresy MAC. Wspierany DAD (bezpośrednie łącza Fast Hello lub Enhanced PAgP na dolnym MEC — BFD DAD nie istnieje na Cat 9K) wykrywa ten podział i izoluje dawny Active w Recovery Mode.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy wybierzesz niezależną parę routowaną (L3 ECMP) zamiast StackWise Virtual w warstwie dystrybucji kampusu?',
          a: 'Niezależne pary routowane wybieramy, gdy priorytetem jest izolacja promienia rażenia (zero wspólnej awarii control plane przy błędach IOS-XE lub aktualizacjach), a przełączniki dostępowe wspierają L3 Routed Access lub EVPN multi-homing. SVL wybieramy, gdy warstwa dostępu wymaga L2 multi-chassis EtherChannel (MEC) oraz prostego zarządzania jednym logicznym urządzeniem bez wdrażania EVPN w kampusie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa i test awarii 2-węzłowej pary StackWise Virtual',
        objectives: [
          'Skonfigurować domenę SVL 10 z dwoma łączami 40G/100G SVL oraz dedykowanym portem Fast Hello DAD.',
          'Zweryfikować stan SSO Active/Standby i zasymulować przerwanie obu łączy SVL w celu obserwacji DAD Recovery Mode.'
        ],
        steps: [
          'Upewnij się, że oba przełączniki C9500 działają na identycznych obrazach IOS-XE 17.15 w trybie Install (`show version` pokazuje `INSTALL`).',
          'Skonfiguruj priorytety 15/14, `stackwise-virtual domain 10`, dwa interfejsy `stackwise-virtual link 1` oraz jeden port `stackwise-virtual dual-active-detection` na każdym urządzeniu.',
          'Zapisz i zrestartuj oba przełączniki; potwierdź za pomocą `show stackwise-virtual link`, że oba łącza są `Up`, a `show redundancy` zwraca `STANDBY HOT`.',
          'Wyłącz administracyjnie oba łącza SVL na Switch 1 lub odłącz wirtualne kable w CML; sprawdź `show switch` pod kątem Dual-Active Recovery oraz zachowanie dolnego LACP Port-Channelu na Active.'
        ]
      }
    },
    'issu-xfsu-upgrades': {
      title: 'Tryb Install w IOS-XE, ISSU oraz Extended Fast Software Upgrade (xFSU)',
      designBrief: 'Rozróżniaj specyficzne dla platform metody aktualizacji IOS-XE 17.15 (zimny restart C9200, xFSU na C9300, ISSU na C9400/9500/9600) i przed oknem serwisowym weryfikuj `show xfsu eligibility` oraz punkty rollback.',
      overview: 'Starszy tryb Bundle Mode (start bezpośrednio z .bin) jest wycofywany z produkcji na Catalyst 9000. Starszy inżynier musi opanować tryb Install (`packages.conf`), wsparcie sprzętowe aktualizacji (ISSU działa na podwójnych SUP C9400/C9600 lub parach SVL C9400/C9500/C9600, natomiast xFSU `activate xfsu` dotyczy wyłącznie Catalyst 9300/9300L/9300X, a NIE wolnostojących C9500 czy C9200) oraz deterministyczny rollback.',
      keyConcepts: [
        {
          term: 'Tryb Install (packages.conf)',
          detail: 'Rozpakowuje pod-pakiety (.pkg) z monolitycznego pliku .bin do pamięci flash, przyspieszając start, zmniejszając zużycie RAM i umożliwiając łatanie SMU, ISSU/xFSU oraz atomowy rollback.'
        },
        {
          term: 'ISSU (In-Service Software Upgrade)',
          detail: 'Prawie bezprzerwowa aktualizacja z minimalnym przełączeniem płaszczyzny sterowania (<200 ms SSO; NIE bezwzględna zerowa utrata pakietów przy przejściach data plane/ASIC lub interfejsów) na podwójnych Supervisorach (C9400/C9600) lub StackWise Virtual (C9400/C9500/C9600) poprzez aktualizację najpierw Standby, SSO i dawnego Active. NIE jest obsługiwane na Catalyst 9200 i 9300.'
        },
        {
          term: 'xFSU (Extended Fast Software Upgrade)',
          detail: 'Aktualizacja z szybkim restartem wspieranym sprzętowo/przez NSF (`activate xfsu` w IOS-XE 17.8.1+, zastępująca przestarzałe słowo kluczowe `reloadfast`) obsługiwana specjalnie na Catalyst 9300/9300L/9300X wolnostojących (Network Essentials+) i w stosie (Network Advantage), gdy `show xfsu eligibility` przechodzi pozytywnie (wymaga RSTP/MSTP, zgodnej FPGA, trybu Install).'
        },
        {
          term: 'SMU (Software Maintenance Upgrade)',
          detail: 'Celowana poprawka błędu lub luki PSIRT instalowana i aktywowana bez pełnej aktualizacji wersji ani restartu całego przełącznika (dla SMU niewymagających przeładowania).'
        },
        {
          term: 'Licznik Auto-Abort Rollback',
          detail: 'Przy aktywacji oprogramowania bez natychmiastowego commit IOS-XE uruchamia zegar wycofania; jeśli połączenie z inżynierem zostanie zerwane, przełącznik bezpiecznie wraca do poprzedniego zatwierdzonego obrazu.'
        }
      ],
      architectureDetails: [
        'Ograniczenia sprzętowe platform: nigdy nie zakładaj, że xFSU lub ISSU działają na każdym modelu. Catalyst 9200/9200L wykonują wyłącznie zimny restart w trybie Install; Catalyst 9300/9300L/9300X obsługują xFSU (`activate xfsu`, blokowane przez 802.1D STP na łączach do Root lub wymaganą aktualizację FPGA); Catalyst 9500/9600/9400 wykonują ISSU WYŁĄCZNIE w układzie dual-SUP lub SVL.',
        'Warunki wstępne i ryzyko operacyjne: przed planowaniem krótkich okien sprawdź `show xfsu eligibility` (na C9300 od 17.8 do 17.15) i `show install summary`, potwierdź `boot system flash:packages.conf` i wykonaj `install remove inactive` na wszystkich członkach stosu (wymagane `1.2–1.6 GB` wolnej pamięci flash).',
        'Nowoczesny CLI Install używa `install add file ... activate xfsu commit` (C9300 IOS-XE 17.8+) lub 3-etapowego `install add file ...` -> `install activate issu` -> `install commit` (SVL/Dual-SUP), zastępując wycofaną składnię `request platform software package`.',
        'Deterministyczny rollback: dla etapowych aktualizacji ISSU lub Install przed `install commit` wycofuj zmianę poleceniem `install abort issu` lub `install rollback to base`; przed rozpoczęciem zawsze eksportuj running-config i zapisuj `show boot`.'
      ],
      cliTitles: [
        'Procedury czystego trybu Install, kontroli xFSU Eligibility i SVL ISSU w IOS-XE 17.15'
      ],
      troubleshooting: [
        {
          symptom: '`install add ... activate` kończy się błędem "Not enough space on flash" na członku stosu 3',
          causes: [
            'Stare nieaktywne pliki `.pkg` lub stare pliki crashinfo/EPC `.pcap` zostały usunięte tylko na Switch 1 lub nigdy nie wyczyszczone przez `install remove inactive`.'
          ],
          resolution: [
            'Uruchom `install remove inactive` (automatycznie czyści wszystkich członków stosu).',
            'Sprawdź pamięć flash poszczególnych członków przez `dir flash-3:` pod kątem dużych plików `.pcap` czy `.bin`, usuń zbędne i ponów `install add`.'
          ]
        },
        {
          symptom: 'xFSU przechodzi w pełny zimny restart (>3 min przestoju) zamiast szybkiego przeładowania',
          causes: [
            'Aktualizacja przeskakuje nieobsługiwaną granicę wersji głównych lub wymaga aktualizacji firmware ROMMON/FPGA w docelowym wydaniu 17.15.',
            'Przełącznik działa w trybie Bundle lub aktywne są nieobsługiwane funkcje (określone kombinacje MACsec/PTP/NAT zależne od sprzętu).'
          ],
          resolution: [
            'Przed oknem serwisowym sprawdź macierz zgodności xFSU w Release Notes dla IOS-XE 17.15.',
            'Wykonaj `show install state` i sprawdź, czy automatyczna aktualizacja FPGA/CPLD wymusiła pełny cykl zasilania.'
          ]
        }
      ],
      expected: 'Simulated evidence: `show xfsu eligibility` potwierdza `Install Mode: Yes`, `Supported FPGA: Yes` i `Spanning Tree: Eligible` przed `activate xfsu commit`, a `show install summary` po aktualizacji raportuje `IMG | C` (`Committed`).',
      interviewQA: [
        {
          q: 'Jaka jest różnica między ISSU a xFSU na przełącznikach Catalyst 9000 i kiedy stosujemy każdą z metod?',
          a: 'ISSU wymaga nadmiarowych płaszczyzn sterowania (podwójnych Supervisorów w C9400/C9600 lub StackWise Virtual na C9400/C9500/C9600) i osiąga przełączenie sterowania <200 ms przez SSO przy aktualizacji jednego węzła naraz (z zastrzeżeniami fizycznymi/ASIC). xFSU (`activate xfsu` w IOS-XE 17.8+) dotyczy specjalnie Catalyst 9300/9300L/9300X (wolnostojące z Network Essentials+, stosy z Network Advantage), utrzymując przekazywanie UADP podczas szybkiego restartu CPU po spełnieniu `show xfsu eligibility` (RSTP/MSTP, zgodna FPGA). Wolnostojące C9500 oraz wszystkie C9200 wykonują standardowy zimny restart w trybie Install.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Etapowa aktualizacja w trybie Install oraz test wycofania (Rollback)',
        objectives: [
          'Zweryfikować pracę Catalyst 9000 w trybie Install Mode (`packages.conf`).',
          'Porównać kryteria `show xfsu eligibility` i SVL ISSU, przygotować obraz bez `commit`, sprawdzić punkty wycofania i przetestować abort.'
        ],
        steps: [
          'Wykonaj `show install summary`, aby zanotować bieżącą zatwierdzoną wersję i zmienną `boot system`.',
          'Uruchom `install remove inactive` oraz (na C9300) `show xfsu eligibility`, aby zweryfikować ograniczenia FPGA i trybu STP.',
          'Wykonaj `install add file flash:<target>.bin activate` (pomiń `commit`) i obserwuj licznik auto-abort w `show install summary`.',
          'Wykonaj `install rollback to base` (lub `install abort`), aby zweryfikować automatyczny, deterministyczny powrót do pierwotnego obrazu.'
        ]
      }
    },
    'campus-stp-lacp-fhrp': {
      title: 'RSTP/MST, ochrona przed pętlami, LACP i utwardzanie HSRP/VRRP',
      overview: 'Nawet w nowoczesnych kampusach pętle Layer 2 na brzegu sieci, nieautoryzowane przełączniki, asymetryczne haszowanie Port-Channel czy wolne przełączanie FHRP potrafią sparaliżować całe budynki. Utwardzanie Rapid PVST+/MST, ochrona portów brzegowych, szybkie timery LACP oraz HSRP/VRRP z BFD to podstawowa higiena każdego Senior Network Engineera.',
      keyConcepts: [
        {
          term: 'Rapid PVST+ vs MSTP (802.1s)',
          detail: 'Rapid PVST+ uruchamia osobną instancję STP dla każdego VLAN-u (proste, ale wysokie zużycie CPU przy >128 VLAN); MSTP mapuje grupy VLAN-ów do kilku instancji (skalowalny standard IEEE, wymaga identycznej nazwy regionu, rewizji i tabeli VLAN-do-instancji).'
        },
        {
          term: 'BPDU Guard vs Root Guard',
          detail: 'BPDU Guard (porty dostępowe) natychmiast wprowadza port w stan `err-disable`, gdy pojawi się JAKIKOLWIEK BPDU (blokuje nieautoryzowane switche). Root Guard (downlinki dystrybucji) blokuje lepsze BPDU (`root-inconsistent`), chroniąc lokalizację Root Bridge bez wyłączania dolnych switchy.'
        },
        {
          term: 'Loop Guard vs UDLD Aggressive',
          detail: 'Loop Guard zapobiega przejściu portów Alternate/Root do stanu Forwarding przy zaniku BPDU (awaria jednokierunkowa). UDLD Aggressive aktywnie wysyła sondy Layer 2 i wyłącza jednokierunkowe łącza miedziane lub światłowodowe.'
        },
        {
          term: 'Storm Control',
          detail: 'Sprzętowy ogranicznik ruchu na wejściu interfejsu dla ruchu broadcast, multicast lub unknown unicast (`level pps` lub `%`) z opcją `action shutdown` albo `action trap` do powstrzymywania burz NIC/ARP.'
        },
        {
          term: 'HSRP v2 / VRRPv3 + BFD',
          detail: 'Protokoły nadmiarowości bramy pierwszego skoku połączone z subsekundowym BFD (`bfd` na SVI) oraz śledzeniem interfejsów/IP-SLA (`track 10 decrement 20`), skracające czas przełączenia z 3–10 sekund do ~150 ms.'
        }
      ],
      architectureDetails: [
        'Zawsze konfiguruj globalnie `spanning-tree portfast edge default` oraz `spanning-tree portfast edge bpduguard default` na przełącznikach dostępowych, a następnie jawnie wyłączaj PortFast na trunkach uplinkowych (tryb trunk automatycznie wyłącza edge PortFast).',
        'Włącz `errdisable recovery cause` dla `bpduguard`, `udld`, `psecure-violation` i `storm-control` z rozsądnym `errdisable recovery interval 300`, aby chwilowe pętle same się leczyły po wypięciu błędnego patchcordu — jednocześnie alarmując przez Syslog/SNMP/MDT.',
        'Ustaw globalnie `port-channel load-balance src-dst-mixed-ip-port` na Catalyst 9000, aby porty L4 + IP L3 równomiernie rozkładały ruch po łączach składowych (domyślne `src-dst-ip` lub `src-mac` powoduje polaryzację przy routingu między dwoma firewallami lub bramami NAT).',
        'Zawsze stosuj LACP (`channel-group X mode active`) po obu stronach Port-Channelu — nigdy `mode on` (statyczny EtherChannel nie weryfikuje sąsiada i po cichu powoduje pętle lub czarne dziury przy błędnym okablowaniu). Na kluczowych uplinkach włącz `lacp rate fast` (1 s hello, 3 s timeout).',
        'W HSRP v2 (`standby version 2`) wyrównuj Root Bridge Spanning Tree (`priority 4096` / `8192`) z aktywną bramą HSRP (`priority 110`, `preempt delay minimum 60`), aby uniknąć suboptymalnego ruchu L2 przez łącze międzydystrybucyjne.'
      ],
      cliTitles: [
        'Produkcyjne utwardzanie dostępu Catalyst 9300 i dystrybucji 9500'
      ],
      troubleshooting: [
        {
          symptom: 'Burza rozgłoszeniowa nasyca VLAN dostępowy mimo skonfigurowanego Storm Control',
          causes: [
            'Próg Storm Control ustawiony zbyt wysoko (np. 50% na porcie 10G przepuszcza 5 Gbps ruchu broadcast, zatykając porty dostępowe 1G).',
            'Ruch to Unknown Unicast (przepełnienie tablicy MAC lub routing asymetryczny), podczas gdy Storm Control filtruje wyłącznie broadcast.'
          ],
          resolution: [
            'Obniż progi Storm Control do `1.00`–`5.00` procent (lub wartości `pps` dopasowanych do bazy) i dodaj `storm-control unicast level` na portach serwerów/VM.',
            'Sprawdź `show storm-control` oraz `show spanning-tree detail | include IEEE|changes|from` w celu zlokalizowania źródła Topology Change Notification (TCN).'
          ]
        },
        {
          symptom: 'Członek Port-Channelu tkwi w stanie `(I)` Stand-alone lub `(s)` Suspended',
          causes: [
            'Zdalny przełącznik skonfigurowany w `mode on`, gdy strona lokalna działa w `mode active` (timeout LACP bez ramek PDU).',
            'Niezgodność prędkości, dupleksu, native VLAN lub listy dozwolonych VLAN-ów pomiędzy portami składowymi.'
          ],
          resolution: [
            'Uruchom `show etherchannel summary`, `show lacp neighbor` oraz `show lacp internal`, aby zweryfikować wymianę LACP PDU.',
            'Ujednolić konfigurację wszystkich portów w agregacji i ustawić `mode active` po obu stronach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w kampusie L2 aktywny HSRP oraz Spanning Tree Root Bridge muszą znajdować się na tym samym przełączniku dystrybucyjnym?',
          a: 'Jeśli Distribution-A jest aktywną bramą HSRP dla VLAN 10, ale Distribution-B pełni rolę STP Root Bridge, uplinki z przełączników dostępowych do Distribution-A mogą zostać zablokowane przez STP. Ruch klientów płynie wtedy ścieżką Access -> Distribution-B (Root) -> łącze międzydystrybucyjne -> Distribution-A (HSRP Active), marnując pasmo łącza międzywęzłowego i zwiększając opóźnienia.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się w MSTP, jeśli na jednym przełączniku mapowanie VLAN-do-instancji różni się od sąsiadów?',
          a: 'Przełącznik z niezgodnym skrótem konfiguracji MST wypada z regionu MST i zachowuje się jak oddzielny przełącznik brzegowy CST/IST. Ponieważ MST traktuje łącza międzyregionalne jako pojedynczą granicę Common Spanning Tree (CST), może to nieoczekiwanie zablokować całe trunki lub zmienić ścieżki ruchu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ochrona przed pętlami w kampusie i subsekundowe przełączenie HSRP',
        objectives: [
          'Zweryfikować wyłączenie portu przez BPDU Guard i automatyczne przywrócenie po podłączeniu nieautoryzowanego switcha do portu dostępowego.',
          'Zmierzyć zbieżność HSRP v2 ze śledzeniem BFD i bez niego.'
        ],
        steps: [
          'Skonfiguruj Rapid PVST+, globalne `portfast edge bpduguard default` oraz `errdisable recovery cause bpduguard` na przełączniku dostępowym.',
          'Podłącz dodatkowy przełącznik wysyłający BPDU do portu dostępowego; potwierdź natychmiastowe zadziałanie `show interfaces status err-disabled`.',
          'Skonfiguruj HSRP v2 + `standby bfd` między dwoma SVI dystrybucji i uruchom ciągły ping z hosta przy wyłączaniu aktywnego interfejsu dystrybucji.'
        ]
      }
    },
    'routed-access-vs-l2-access': {
      title: 'Routed Access (L3 do brzegu) kontra tradycyjny L2 Access',
      designBrief: 'Terminuj interfejsy SVI lokalnie na stosach dostępowych Catalyst 9300 z uplinkami /31 OSPF/BGP i sprzętowym BFD, aby wyeliminować blokowanie STP między dostępem a dystrybucją, odblokować pełne pasmo ECMP i odizolować domeny rozgłoszeniowe — z uwzględnieniem limitów tras Network Essentials i wymagań przyległości L2.',
      overview: 'Architektura Routed Access przenosi routing warstwy 3 aż na stosy dostępowe Catalyst 9300, kończąc VLAN-y lokalnie w warstwie dostępu. Eliminuje to Spanning Tree między dostępem a dystrybucją, odblokowuje pełne pasmo Equal-Cost Multi-Path (ECMP) na uplinkach i zapewnia subsekundową zbieżność dzięki BFD.',
      keyConcepts: [
        {
          term: 'Routed Access (L3 Access)',
          detail: 'Przełącznik dostępowy utrzymuje lokalne bramy domyślne SVI; uplinki do przełączników dystrybucji/rdzenia to routowane łącza punkt-punkt L3 `/30` lub `/31` z OSPF, EIGRP albo BGP.'
        },
        {
          term: 'Brak międzyprzełącznikowych pętli STP',
          detail: 'Ponieważ uplinki są portami routowanymi Layer 3 (`no switchport`), ramki BPDU nie przechodzą między szafami dostępowymi a dystrybucją — eliminując burze TCN i zablokowane uplinki zapasowe.'
        },
        {
          term: 'Pełne wykorzystanie ECMP',
          detail: 'Oba uplinki ze stosu dostępowego do dwóch przełączników dystrybucji przekazują ruch jednocześnie przez ECMP, zamiast marnować 50% przepustowości w stanie STP Blocking.'
        },
        {
          term: 'Ograniczenie zasięgu VLAN-ów',
          detail: 'VLAN-y są lokalizowane w obrębie pojedynczej szafy dostępowej zamiast rozciągania między budynkami, zmniejszając domeny rozgłoszeniowe i izolując usterki ARP/DHCP do jednego IDF.'
        }
      ],
      architectureDetails: [
        'W Routed Access stosuj podsieci `/31` (RFC 3021) na uplinkach z `ip ospf network point-to-point` (pomija wybory DR/BDR, skracając czas zestawienia sąsiedztwa) w parze z `bfd interval 50 min_rx 50 multiplier 3`.',
        'Catalyst 9300 wymaga licencji Network Advantage (lub Essentials dla podstawowego OSPF z limitem tras — weryfikuj limit 1000 tras w Essentials względem pełnego OSPF/BGP/VRF w Network Advantage!).',
        'Ograniczenie czystego Routed Access: nie można rozciągnąć pojedynczego VLAN-u/podsieci między wieloma szafami dla starszych sterowników OT/BMS, drukarek wymagających sąsiedztwa L2 lub starszych projektów NAC ze scentralizowanymi bramami L3 — dokładnie ten problem rozwiązuje SD-Access (nakładka VXLAN nad routowanym underlayem).',
        'Architektura i wyjaśnienie na rozmowę kwalifikacyjną: Routed Access przesuwa granicę STP na same porty dostępowe (`PortFast` + `BPDU Guard`), podczas gdy uplinki w stronę dystrybucji działają jako routowane łącza L3 ECMP `no switchport` (`ip cef load-sharing algorithm include-ports source destination` przeciwdziała polaryzacji przepływów). Na rozmowach odróżnia się czysty L3 Routed Access od EVPN/SD-Access na podstawie potrzeby mobilności podsieci między szafami.',
        'Warunki wstępne: potwierdź globalnie `ip routing` i `ip cef`, ujednolić identyczne `auto-cost reference-bandwidth 100000` (lub `1000000` dla rdzeni 400G) na każdym routerze OSPF, skonfiguruj `ip helper-address` na każdym lokalnym SVI w IDF oraz zweryfikuj, czy zakresy DHCP i polityki ISE/NAC obsługują osobne podsieci na szafę.',
        'Limity platformowe: Catalyst 9300 (`UADP 2.0`) skaluje się do ~32K–64K tras IPv4 FIB zależnie od `sdm prefer` (`Network Essentials` ogranicza OSPF/EIGRP do 1000 tras / trybu stub; pełny OSPF/BGP/VRF-Lite wymaga `Network Advantage`) oraz ~128–256 sprzętowych sesji BFD, podczas gdy rdzenie dystrybucji Catalyst 9500/9500X (`UADP 3.0` / `Silicon One Q200`) obsługują 256K–2M+ tras FIB i wyższą gęstość BFD, a Catalyst 8300/ASR1000 (`QFP`) utrzymuje wielomilionowe tablice agregacji WAN z głębokim HQoS/kryptografią.',
        'Ostrzeżenie o ryzyku operacyjnym: przestawienie uplinków na `no switchport` natychmiast przerywa każdy VLAN rozciągnięty między szafami IDF dla sterowników BMS/OT lub starszych urządzeń; niezgodność masek `/31` vs `/30` uniemożliwia sąsiedztwo OSPF, a niespójne `auto-cost reference-bandwidth` po cichu kieruje ruch jednym uplinkiem lub błędnie równoważy 1G z 25G.',
        'Deterministyczne wycofanie: przed przełączeniem wyeksportuj bazowe konfiguracje trunków uplinkowych i szablony HSRP SVI w dystrybucji. Aby deterministycznie wycofać szafę, wyłącz lokalne `interface Vlan` SVI na stosie dostępowym, przywróć na obu uplinkach `switchport mode trunk` z bazową listą VLAN-ów i ponownie aktywuj scentralizowane bramy HSRP SVI na przełącznikach dystrybucji.'
      ],
      cliTitles: [
        'Szablon uplinka Routed Access i lokalnego SVI na Catalyst 9300',
        'Weryfikacja Routed Access OSPF ECMP, BFD i CEF'
      ],
      expected: 'Simulated evidence: `show ip ospf neighbor` potwierdza oba uplinki `/31` w stanie `FULL/  -` bez wyborów DR/BDR, `show bfd neighbors details` weryfikuje sprzętowe sesje `Up` (`50 ms x 3`) zarejestrowane dla OSPF, a `show ip route 0.0.0.0` instaluje równokosztowe ścieżki przez `TwentyFiveGigE1/1/1` oraz `TwentyFiveGigE2/1/1`.',
      comparisonTable: {
        title: 'Porównanie architektur sieci kampusowej',
        headers: ['Kryterium projektowe', 'Tradycyjny L2 Access (STP + HSRP)', 'Routed Access (L3 ECMP)', 'Cisco SD-Access (LISP/VXLAN)'],
        rows: [
          ['Wykorzystanie uplinków', '50% blokowane przez STP (chyba że SVL/vPC)', '100% aktywne przez L3 ECMP', '100% aktywne przez routowany underlay ECMP'],
          ['Promień rażenia STP', 'Cały blok dystrybucji / budynek', 'Wyłącznie pojedynczy stos dostępowy', 'Wyłącznie pojedynczy port/brzeg dostępu'],
          ['Szybkość zbieżności', '1–3 sekundy (RSTP + HSRP/BFD)', '< 200 ms (OSPF/BGP + BFD)', '< 200 ms underlay + LISP Pub/Sub'],
          ['Mobilność podsieci / rozciąganie L2', 'Natywna w obrębie domeny L2', 'Brak (zmiana IP w każdym IDF)', 'Płynny Anycast Gateway w całym kampusie'],
          ['Licencjonowanie i złożoność', 'Network Essentials · Niska', 'Network Advantage · Średnia', 'DNA Advantage + Catalyst Center · Wysoka']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Routing asymetryczny lub jeden z uplinków niewykorzystany na przełączniku Routed Access',
          causes: [
            'Niezgodność kosztu OSPF na interfejsach (np. uplink 10G vs 25G bez ujednoliconego `auto-cost reference-bandwidth 100000`, gdzie domyślne 100 Mbps nadaje koszt 1 łączom 1G/10G/25G!).'
          ],
          resolution: [
            'Ustaw `auto-cost reference-bandwidth 100000` (100 Gbps) spójnie na WSZYSTKICH routerach i przełącznikach.',
            'Zweryfikuj równe ścieżki przez `show ip route 0.0.0.0` oraz `show ip cef 0.0.0.0`.'
          ]
        },
        {
          symptom: 'Uplink OSPF zatrzymuje się na 40 sekund w `2WAY`/`EXSTART` albo BFD nie rejestruje się na nowo skonfigurowanym porcie `/31`',
          causes: [
            'Po jednej stronie łącza pominięto `ip ospf network point-to-point` (tryb Broadcast czeka 40 s na Wait Timer DR/BDR i tworzy niezgodność typu sieci) lub jedna strona ma maskę `/30` zamiast `/31`.'
          ],
          resolution: [
            'Zweryfikuj przez `show ip ospf interface TwentyFiveGigE1/1/1`, że ustawiono `Network Type POINT_TO_POINT` oraz zgodne maski `/31` (`255.255.255.254`) po obu stronach.',
            'Potwierdź, że `bfd interval 50 min_rx 50 multiplier 3` przypisano bezpośrednio na porcie fizycznym `no switchport`, a `show bfd neighbors` raportuje `Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego domyślny `reference-bandwidth` OSPF (100 Mbps) psuje inżynierię ECMP we współczesnych kampusach 10G/25G/100G?',
          a: 'Przy domyślnej szerokości odniesienia 100 Mbps interfejsy 1G, 10G, 25G i 100G wyliczają ten sam koszt OSPF równy 1 (`100/przepustowość`, minimum 1). OSPF błędnie rozłoży ruch po równo na zapasowe łącze 1G i główne 100G. Ustawienie `auto-cost reference-bandwidth 100000` (lub `1000000` dla rdzeni 400G/800G) gwarantuje precyzyjne rozróżnianie przepustowości.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak licencja Catalyst 9300 Network Essentials ogranicza wdrożenie OSPF/EIGRP Routed Access względem Network Advantage i kiedy pomaga sumaryzacja w warstwie dystrybucji?',
          a: 'Na Catalyst 9300 licencja `Network Essentials` ogranicza routing dynamiczny do stub/podstawowego OSPF i EIGRP z limitem 1000 tras oraz wyklucza pełny BGP, VRF-Lite i routing multi-VRF. Jeśli kampus wstrzykuje tysiące tras z oddziałów lub SD-WAN do Area 0, stosy Essentials osiągają limit licencji. Sumaryzacja na ABR dystrybucji (`area <id> range` lub obszary `totally stubby`) utrzymuje RIB dostępu poniżej 1000 tras, podczas gdy pełny L3/VRF/BGP wymaga `Network Advantage`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego uplinki Routed Access na Catalyst 9300 powinny łączyć podsieci /31 (RFC 3021) z `ip ospf network point-to-point` zamiast domyślnego trybu /30 Broadcast Ethernet?',
          a: 'Domyślny tryb Broadcast wymusza 40-sekundowy Wait Timer wyboru DR/BDR przy starcie i zalewa LSDB zbędnymi Type-2 Network LSA dla każdego łącza tranzytowego. Przełączenie na `ip ospf network point-to-point` całkowicie eliminuje wybory DR/BDR i Type-2 LSA, a adresacja `/31` podwaja wydajność wykorzystania adresacji IP bez domeny rozgłoszeniowej.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak podczas migracji budynku do Routed Access bezpiecznie obsłużyć starsze sterowniki OT/BMS lub drukarki ze statycznymi IP wymagające ciągłości L2 między szafami bez powrotu do Spanning Tree?',
          a: 'Czysty Routed Access lokalizuje każdą podsieć w pojedynczym stosie IDF i nie może rozciągnąć jednej domeny L2 przez routowane uplinki. Dla systemów OT/BMS lub urządzeń wymagających mobilności między szafami wdróż selektywnie nakładkę VXLAN/EVPN albo fabrykę Cisco SD-Access nad routowanym underlayem (z Anycast Gateway między szafami) lub odizoluj te urządzenia do wydzielonej strefy VRF/VLAN bez cofania całego kampusu do STP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Migracja uplinków L2 Access do Routed Access z /31 i BFD',
        objectives: [
          'Przekonfigurować przełącznik dostępowy z dwoma uplinkami z L2 trunk + HSRP na L3 ECMP z OSPF point-to-point i BFD.'
        ],
        steps: [
          'Skonfiguruj adresy IP `/31` na obu uplinkach dostępowych i odpowiadających im portach dystrybucji.',
          'Włącz OSPF area 0 z `auto-cost reference-bandwidth 100000`, `ip ospf network point-to-point` oraz `bfd all-interfaces`.',
          'Potwierdź dwie równokosztowe ścieżki next-hop w `show ip route` i zmierz czas przełączenia (<200 ms) po wyłączeniu jednego z uplinków.'
        ]
      }
    },
    'sda-lisp-vxlan-architecture': {
      title: 'Płaszczyzna sterowania SD-Access (LISP Pub/Sub), płaszczyzna danych VXLAN i Anycast Gateway',
      designBrief: 'Porównaj kampusową architekturę Cisco SD-Access LISP Pub/Sub + VXLAN-GPO (24-bitowy VNID i 16-bitowy SGT) z fabryką Data Center Nexus VXLAN BGP EVPN: wspólna enkapsulacja UDP 4789 NIE oznacza równoważności płaszczyzny sterowania i wymaga translacji Border do standardowego IP/VRF-Lite lub BGP.',
      expected: 'Simulated evidence (Device tested: 0): `show lisp session` pokazuje aktywne sesje `Up` TCP/TLS Pub/Sub do węzłów CP, `show lisp eid-table` rozwiązuje EID->RLOC, a `show cts role-based counters` potwierdza trafienia SGT nad VXLAN-GPO (w odróżnieniu od tras MP-BGP EVPN Type-2/5).',
      overview: 'Cisco SD-Access przekształca kampus w zautomatyzowaną fabrykę LISP/VXLAN zarządzaną przez Catalyst Center (dawniej DNA Center). W odróżnieniu od EVPN-VXLAN w Data Center, SD-Access używa LISP (w szczególności nowoczesnego LISP Pub/Sub w Catalyst Center 2.3.7 + IOS-XE 17.12/17.15) do dynamicznego wyszukiwania hostów oraz VXLAN-GPO do przenoszenia metadanych Virtual Network (VN) i TrustSec Security Group Tag (SGT) od końca do końca.',
      keyConcepts: [
        {
          term: 'Fabric Edge Node (xTR)',
          detail: 'Przełącznik dostępowy (C9200/C9300) pełniący rolę LISP Ingress/Egress Tunnel Router (ITR/ETR) i VXLAN VTEP. Terminuje hosty, utrzymuje Distributed Anycast Gateway i egzekwuje polityki SGT.'
        },
        {
          term: 'Fabric Control Plane Node (CP / MS-MR)',
          detail: 'Zwykle C9500/C9600 utrzymujący bazę Host Tracking Database (HTDB), mapującą Endpoint ID (EID: IPv4/IPv6/MAC) na Routing Locators (RLOC: Loopback0 węzła Edge).'
        },
        {
          term: 'LISP Pub/Sub (Publish/Subscribe)',
          detail: 'Nowoczesny tryb LISP w SD-Access zastępujący starszy model pull-only/LISP-BGP na brzegu. Węzły Edge i Border subskrybują prefiksy/VN z Control Plane, co zapewnia subsekundową aktualizację przy roamingu i obsługę cichych hostów.'
        },
        {
          term: 'Fabric Border Node (Internal / External / Anywhere)',
          detail: 'Brama łącząca fabrykę SD-Access z zewnętrznymi sieciami (WAN, Data Center, Internet) przez BGP/VRF-Lite lub SD-Access Transit, tłumacząca LISP/VXLAN na standardowy routing IP.'
        },
        {
          term: 'VXLAN-GPO (Group Policy Option)',
          detail: 'Wariant enkapsulacji VXLAN przenoszący 24-bitowy VNID (makrosegmentacja / izolacja VRF) ORAZ 16-bitowy SGT (mikrosegmentacja) wewnątrz zewnętrznego nagłówka UDP 4789.'
        }
      ],
      architectureDetails: [
        'Underlay: Catalyst Center LAN Automation używa PnP + IS-IS (Level-2) na routowanych łączach `/30` lub `/31` z RLOC na Loopback0 (obowiązkowe jumbo MTU `ip mtu 9100` dla 50-bajtowego narzutu VXLAN-GPO bez fragmentacji).',
        'Przepływ pakietu Data Plane: Host A (VN=Corp, SGT=10) na Edge-1 wysyła ruch do Hosta B (VN=Corp, SGT=20) na Edge-2. Edge-1 sprawdza lokalny LISP map-cache; przy braku wpisu wysyła LISP Map-Request do CP Node, otrzymuje RLOC Edge-2, enkapsuluje ramkę w VXLAN-GPO (VNID=4099, SGT=10) i kieruje przez underlay IS-IS.',
        'Anycast Gateway: każdy Fabric Edge Node konfiguruje dokładnie ten sam adres IP SVI oraz wirtualny MAC w całym Fabric Site dla danej podsieci/VN. Punkty końcowe przełączają się płynnie między szafami (przewodowo lub przez Fabric-enabled C9800 WLC) bez zmiany IP czy bramy.',
        'Makro- vs Mikrosegmentacja: Virtual Networks (VN) mapują się 1:1 na VRF (izolacja L3 — komunikacja wyłącznie przez zewnętrzny firewall lub Extranet VN). SGT egzekwują reguły SGACL oparte na rolach wewnątrz VN przez macierz TrustSec.',
        'Fabric Wireless: kontroler Cisco Catalyst 9800 WLC rejestruje klientów bezprzewodowych w Control Plane Node (CP), podczas gdy AP zestawiają tunele sterujące CAPWAP do WLC oraz tunele danych VXLAN bezpośrednio do lokalnego przełącznika Fabric Edge (rozproszone data plane).'
      ],
      cliTitles: [
        'Komendy weryfikacyjne SD-Access Edge i LISP w IOS-XE 17.15'
      ],
      troubleshooting: [
        {
          symptom: 'Ruch między przewodowymi hostami w różnych szafach zanika przy pakietach > 1450 bajtów',
          causes: [
            'Przełącznik underlay lub łącze pośrednie nie ma ustawionego jumbo MTU (>= 1550 / 9100 bajtów), przez co ramki VXLAN z flagą DF są odrzucane.'
          ],
          resolution: [
            'Zweryfikuj `system mtu 9100` (lub `mtu 9100` na łączach routowanych) na całej ścieżce przez przełączniki Edge, Intermediate, Control Plane i Border.',
            'Przetestuj ścieżkę underlay poleceniem `ping <remote-rloc> source loopback0 size 1600 df-bit`.'
          ]
        },
        {
          symptom: 'Cichy host (np. drukarka lub urządzenie IoT ze statycznym IP) jest nieosiągalny spoza swojego przełącznika Edge',
          causes: [
            'Host dawno nie wysyłał ARP/DHCP/ruchu, więc Edge nie zarejestrował jego EID w LISP Control Plane, lub `lisp mobility` dynamic-eid go pominął.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id <id> ipv4 database` na Edge oraz `show lisp site` na węźle Control Plane.',
            'Upewnij się, że `ip device tracking` / `device-tracking` oraz ARP gleaning są aktywne na interfejsie SVI Edge.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco SD-Access stosuje LISP + VXLAN-GPO w kampusie zamiast BGP EVPN?',
          a: 'Sieci kampusowe cechuje duża rotacja i roaming punktów końcowych (laptopy/telefony między AP i portami) oraz potrzeba natywnej mikrosegmentacji SGT. LISP wykorzystuje model katalogowy pull/pub-sub (tylko przełączniki Edge aktywnie rozmawiające z danym EID przechowują jego wpis, oszczędzając TCAM słabszych przełączników dostępowych), a VXLAN-GPO natywnie przenosi 16-bitowy tag TrustSec SGT w nagłówku. BGP EVPN rozsyła wszystkie trasy MAC/IP do wszystkich VTEP, co lepiej sprawdza się w Data Center Spine-Leaf.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie rozwiązywania LISP EID-to-RLOC i przekazywania VXLAN-GPO',
        objectives: [
          'Sprawdzić sesje LISP Pub/Sub, wypełnianie map-cache oraz tagowanie SGT w VXLAN-GPO pomiędzy dwoma węzłami Fabric Edge.'
        ],
        steps: [
          'Uruchom `show lisp session` na Edge-1 i Border-1, aby potwierdzić stan `Up` sesji TCP/TLS do Control Plane Node.',
          'Wykonaj ping z Host-1 (Edge-1) do Host-2 (Edge-2) w tej samej sieci VN.',
          'Sprawdź `show lisp eid-table vrf <VN> ipv4 map-cache` na Edge-1 dla wpisu EID->RLOC oraz `show cts role-based counters`, aby potwierdzić przyrost liczników polityki SGT.'
        ]
      }
    },
    'vpc-architecture-failure-modes': {
      title: 'Nexus 9000 vPC: Peer-Link, Keepalive, Orphan Ports, Peer-Gateway oraz Auto-Recovery',
      designBrief: 'Zaprojektuj odporną domenę Nexus 9000 vPC rozdzielającą niezależne płaszczyzny sterowania, pozapasmowy Peer-Keepalive, ochronę przed pętlami Peer-Link, zabezpieczenie portów orphan oraz deterministyczne timery odtwarzania (zobacz też moduł vPC Mastery w nexus-dc-masterclass).',
      overview: 'W przeciwieństwie do StackWise Virtual, Cisco vPC zachowuje dwie całkowicie niezależne płaszczyzny sterowania NX-OS (dwie osobne instancje STP, dwie tablice routingu, niezależne aktualizacje), prezentując urządzeniom podłączonym poniżej jeden logiczny Port-Channel. Zrozumienie każdego mechanizmu vPC — zwłaszcza Peer-Gateway, Orphan Ports i reguły vPC Loop Avoidance — jest kluczowe na rozmowach kwalifikacyjnych i w produkcji Data Center.',
      keyConcepts: [
        {
          term: 'vPC Peer-Link',
          detail: 'Dedykowany trunk L2 Port-Channel (minimum 2 porty 10G/25G/40G/100G) przenoszący ruch Cisco Fabric Services over Ethernet (CFSoE) do synchronizacji MAC/ARP/IGMP, ramki BPDU oraz ruch dla pojedynczo podłączonych portów orphan lub w trakcie awarii łączy.'
        },
        {
          term: 'vPC Peer-Keepalive Link',
          detail: 'Pozapasmowe łącze heartbeat L3 (port UDP 3200 przez `mgmt0` lub dedykowany VRF L3 — NIGDY nie trasowane przez Peer-Link!), służące wyłącznie do odróżnienia awarii drugiego przełącznika od zerwania samego Peer-Linku.'
        },
        {
          term: 'vPC Loop Avoidance Rule',
          detail: 'Sprzętowa reguła mówiąca, że ramka wchodząca do przełącznika przez vPC Peer-Link NIE MOŻE opuścić go lokalnym portem vPC (chyba że odpowiadający mu port vPC na zdalnym peerze jest w stanie down). Zapobiega duplikatom pakietów i pętlom.'
        },
        {
          term: 'Orphan Ports',
          detail: 'Urządzenia/porty niebędące w vPC, podpięte tylko do JEDNEGO peera vPC. Gdy padnie Peer-Link, peer Secondary zawiesza swoje porty vPC, narażając porty orphan, chyba że użyto `vpc orphan-port suspend`.'
        },
        {
          term: 'Peer-Gateway',
          detail: 'Pozwala każdemu peerowi vPC działać jako aktywny router L3 dla pakietów zaadresowanych na adres MAC routera DRUGIEGO peera — eliminując zbędne przechodzenie przez Peer-Link i odrzucenia z tytułu loop-avoidance przy pracy z NAS/load-balancerami (NetApp/F5).'
        }
      ],
      architectureDetails: [
        'Wybór roli: niższy `role priority` (domyślnie 32667) wygrywa Primary; przy remisie decyduje niższy systemowy MAC. Rola NIE jest wywłaszczana (non-preemptive): po restarcie i powrocie Primary dotychczasowy Operational Secondary zachowuje rolę Operational Primary aż do własnej awarii.',
        'Scenariusz awarii Peer-Linku: jeśli Peer-Link pada przy działającym Peer-Keepalive, Operational Secondary natychmiast wyłącza wszystkie swoje porty vPC (oraz interfejsy SVI/L3, jeśli nie skonfigurowano `dual-active exclude interface-vlan`), aby zapobiec pętlom dual-active.',
        'Scenariusz Split-Brain: jeśli NAJPIERW padnie Peer-Keepalive, a NASTĘPNIE Peer-Link, żaden przełącznik nie wie, czy partner żyje. Oba pozostają aktywne jako Primary — powstaje klasyczny split-brain L2/L3.',
        'Peer-Switch (`peer-switch`): synchronizuje STP Bridge ID pomiędzy oboma peerami vPC, dzięki czemu dolne przełączniki widzą jeden Root Bridge bez przeliczania STP podczas restartu węzła.',
        'Auto-Recovery (`auto-recovery`, domyślnie 240 s): jeśli oba przełączniki stracą zasilanie i wróci TYLKO jeden (zarówno Peer-Link, jak i Peer-Keepalive są down), ocalały przełącznik podniesie porty vPC po 240 sekundach zamiast pozostawić centrum danych całkowicie odcięte.',
        'Delay Restore (`delay restore 150` / `delay restore interface-vlan 15`): wstrzymuje podniesienie portów vPC po restarcie peera, dopóki nie zbiegnie się routing (OSPF/BGP) i nie ustabilizują SVI, zapobiegając czarnym dziurom ruchu powrotnego.'
      ],
      cliTitles: [
        'Produkcyjna konfiguracja domeny vPC na Nexus 9000',
        'Komendy weryfikacji i kondycji vPC'
      ],
      expected: 'Simulated evidence (Device tested: 0): `show vpc brief` potwierdza zestawione sąsiedztwo Peer oraz aktywny Peer-Keepalive w `vrf management`, `show vpc role` rozróżnia Operational Primary i Secondary (bez wywłaszczania), a `show vpc orphan-ports` potwierdza ochronę portów pojedynczych przez `vpc orphan-port suspend`.',
      troubleshooting: [
        {
          symptom: 'Ruch z Load Balancera / NAS jest gubiony po trafieniu na węzeł Secondary vPC',
          causes: [
            'W domenie vPC brakuje `peer-gateway`; NAS wysyła pakiety powrotne L3 bezpośrednio na fizyczny MAC Peer-1, a haszowanie LACP kieruje je na Peer-2, zmuszając Peer-2 do przesłania pakietu przez Peer-Link pod rygorem odrzucenia vPC Loop Avoidance.'
          ],
          resolution: [
            'Włącz `peer-gateway` w `vpc domain <id>` na OBU peerach vPC (dodaj też `layer3 peer-router`, jeśli protokoły routingu pracują po SVI vPC).'
          ]
        },
        {
          symptom: 'Routing Active-Active gubi pakiety przez vPC przy zestawianiu sesji OSPF/BGP na VLAN-ie vPC',
          causes: [
            'Routing po vPC do zewnętrznego routera L3 bez `layer3 peer-router` powoduje błędy TTL/MAC lub problemy przejścia przez Peer-Link w NX-OS.'
          ],
          resolution: [
            'Najlepsza praktyka: uruchamiaj routing L3 na dedykowanych łączach P2P poza vPC (`no switchport`). Jeśli routing przez SVI vPC jest konieczny, skonfiguruj `layer3 peer-router` w `vpc domain` na obu peerach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij regułę vPC Loop Avoidance Rule i dlaczego podwójnie podłączony serwer nadal otrzymuje ruch z portu orphan, gdy padnie jego lokalne łącze do Peer-1.',
          a: 'Reguła vPC Loop Avoidance zabrania pakietowi odebranemu z vPC Peer-Linku opuszczenia przełącznika lokalnym portem vPC. Zazwyczaj port orphan na Peer-1 wysyła ruch do Peer-1, a ten dostarcza go bezpośrednio do serwera. Gdy lokalne łącze Peer-1 do serwera upadnie, Peer-1 wysyła ramkę przez Peer-Link na Peer-2; ponieważ odpowiedni port vPC serwera na Peer-1 jest w stanie down, NX-OS dynamicznie zdejmuje wyjątek loop avoidance dla tego vPC na Peer-2.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego łącze vPC Peer-Keepalive NIGDY nie powinno przebiegać przez vPC Peer-Link?',
          a: 'Jeśli Peer-Keepalive biegnie po Peer-Linku, pojedyncza awaria Peer-Linku zabija jednocześnie Peer-Link i Peer-Keepalive — powodując dual-active split-brain, w którym żaden peer nie rozróżnia śmierci partnera od izolacji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przełączenie awaryjne vPC, zawieszanie portów Orphan i test Peer-Gateway',
        objectives: [
          'Wdrożyć parę Nexus 9000 vPC z `peer-switch`, `peer-gateway`, `auto-recovery` oraz `vpc orphan-port suspend`.'
        ],
        steps: [
          'Potwierdź przez `show vpc brief`, że sąsiedztwo Peer zostało utworzone, a Peer-Keepalive działa w `vrf management`.',
          'Sprawdź przez `show vpc role`, które urządzenie jest Operational Primary, a które Secondary.',
          'Wyłącz Port-Channel Peer-Link na przełączniku Secondary; zaobserwuj natychmiastowe zawieszenie portów vPC oraz portów `vpc orphan-port suspend` na Secondary, gdy Primary nadal przekazuje ruch.'
        ]
      }
    },
    'vpc-consistency-checks': {
      title: 'Kontrole spójności vPC Type-1 vs Type-2 oraz odzyskiwanie po Split-Brain',
      designBrief: 'Rozróżniaj globalne, interfejsowe i per-VLAN kontrole spójności Type-1 vPC od cichych rozbieżności Type-2 na liście dozwolonych VLAN-ów oraz przygotuj deterministyczny plan odtwarzania po split-brain.',
      overview: 'Jednym z najczęstszych tematów diagnostyki na Nexus 9000 są kontrole spójności vPC (Consistency Checks). Niezgodność Type-1 natychmiast zawiesza vPC lub VLAN-y, podczas gdy niezgodność Type-2 generuje jedynie ciche ostrzeżenie syslog przy jednoczesnym wycinaniu ruchu.',
      keyConcepts: [
        {
          term: 'Type-1 Consistency Check',
          detail: 'Krytyczne parametry, które MUSZĄ być identyczne na obu peerach vPC. Globalna niezgodność Type-1 zawiesza WSZYSTKIE vPC na Secondary; niezgodność interfejsu zawiesza konkretny vPC (z `graceful consistency-check` — wyłącznie na Secondary).'
        },
        {
          term: 'Type-2 Consistency Check',
          detail: 'Parametry generujące w razie rozbieżności jedynie ostrzeżenie syslog (`%VPC-2-VPC_CONSISTENCY_CHECK_FAILED`), bez zawieszania vPC — przede wszystkim rozbieżność listy `switchport trunk allowed vlan`.'
        },
        {
          term: 'Graceful Consistency-Check',
          detail: 'Domyślnie włączone w nowoczesnym NX-OS; zapewnia, że przy niezgodności Type-1 tylko peer Secondary zawiesza vPC, podczas gdy Primary utrzymuje przekazywanie ruchu bez całkowitej awarii.'
        }
      ],
      architectureDetails: [
        'Częste przyczyny Global Type-1: tryb STP (`rapid-pvst` vs `mst`), STP Bridge Assurance (`spanning-tree port type network` na portach innych niż peer-link), polityki kolejek QoS i rozbieżność `lacp system-priority`.',
        'Częste przyczyny Interface Type-1: prędkość/dupleks interfejsu, tryb portu (`access` vs `trunk`), Native VLAN ID, rozmiar MTU oraz typ portu STP (`edge` vs `normal`).',
        'Dlaczego Type-2 (`allowed vlan`) jest podstępny: załóżmy, że VLAN 50 dodano na Peer-1 vPC 20, ale zapomniano na Peer-2 vPC 20. Port-Channel vPC pozostaje UP (`Type-2`), więc serwer haszuje 50% pakietów VLAN 50 na Peer-2 — który po cichu je odrzuca!',
        'Wyjątek spójności VLAN: jeśli na interfejsie brakuje VLAN-u na trunku Peer-Link lub występuje rozbieżność STP, vPC zawiesza WYŁĄCZNIE ten VLAN na vPC (`show vpc` pokazuje `VLANs suspended`), a nie cały Port-Channel.'
      ],
      cliTitles: [
        'Inspekcja parametrów spójności vPC Type-1 oraz Type-2'
      ],
      expected: 'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` oraz `show vpc consistency-parameters interface port-channel 21` wykazują zgodność wartości Local i Peer (`success`), natomiast niezgodność Type-2 `Allowed VLANs` utrzymuje vPC w stanie UP, logując wyłącznie ostrzeżenie syslog.',
      comparisonTable: {
        title: 'Kontrole spójności vPC Type-1 vs Type-2',
        headers: ['Kategoria', 'Przykładowe parametry', 'Akcja przy niezgodności', 'Ryzyko operacyjne'],
        rows: [
          ['Type-1 (Global)', 'Tryb STP, Bridge Assurance, System QoS, konfiguracja VXLAN NVE', 'Zawiesza WSZYSTKIE vPC na Secondary (z graceful check)', 'Natychmiastowe przejście ruchu na Primary; utrata połowy pasma'],
          ['Type-1 (Interface)', 'MTU, Native VLAN, tryb Access/Trunk, Speed/Duplex, STP Port Type', 'Zawiesza dany vPC na Secondary', 'Łącze down na Secondary; ruch tylko przez Primary'],
          ['Type-1 (Per-VLAN)', 'Brakujący VLAN na Peer-Linku lub rozbieżność stanu STP', 'Zawiesza tylko niezgodne VLAN-y na vPC', 'Częściowa awaria wybranego VLAN-u na członku vPC'],
          ['Type-2', 'Lista Allowed VLAN na trunku, SVI IP/HSRP, IGMP snooping', 'TYLKO ostrzeżenie syslog; vPC zostaje UP', 'Cicha 50% utrata pakietów (blackhole) przy haszowaniu!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przerywana 50% utrata pakietów do podwójnie podłączonej VM/serwera w nowo dodanym VLAN-ie',
          causes: [
            'Nowy VLAN dodano do `switchport trunk allowed vlan` na vPC Primary i Peer-Linku, lecz pominięto na vPC Secondary (niezgodność Type-2).'
          ],
          resolution: [
            'Uruchom `show vpc consistency-parameters interface port-channel <id>` i porównaj `Local Value` z `Peer Value` dla `Allowed VLANs`.',
            'Dodaj brakujący VLAN na port-channelu Secondary i potwierdź `Consistency Status: success`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Która niezgodność vPC jest trudniejsza do wykrycia w produkcji: Type-1 czy Type-2 i dlaczego?',
          a: 'Niezgodność Type-2 (np. rozbieżne listy `allowed vlan`) jest znacznie trudniejsza do wykrycia i wywołuje podstępne awarie. Type-1 zawiesza port-channel i generuje czytelne alarmy LACP/link-down, natomiast Type-2 utrzymuje vPC w stanie UP — powodując 50% strat pakietów za każdym razem, gdy LACP zhashuje przepływ na peera bez danego VLAN-u.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wywołanie i diagnostyka niezgodności Type-1 MTU oraz Type-2 VLAN',
        objectives: [
          'Zaobserwować dokładne zachowanie NX-OS dla błędów spójności Type-1 i Type-2.'
        ],
        steps: [
          'Zmień MTU na 9216 wyłącznie na Port-Channel 21 węzła Peer-2; sprawdź `show vpc` oraz `show vpc consistency-parameters interface port-channel 21`.',
          'Przywróć MTU, a następnie dodaj VLAN 99 na liście allowed wyłącznie na Peer-1; potwierdź, że vPC pozostaje UP, podczas gdy `Allowed VLANs` zgłasza niezgodność `Type 2`.'
        ]
      }
    },
    'vxlan-evpn-underlay-control-plane': {
      title: 'Underlay VXLAN EVPN, replikacja BUM, trasy Type-2/Type-5 oraz Anycast Gateway',
      designBrief: 'Zaprojektuj routowaną fabrykę Spine-Leaf VXLAN BGP EVPN na Nexus 9000 (NX-OS 10.4): połącz underlay OSPF/eBGP (MTU 9216) oraz PIM Anycast RP lub Type-3 Ingress Replication z MP-BGP EVPN (`retain route-target all` na Spine RR), Symmetric IRB (L2VNI + L3VNI) i Distributed Anycast Gateway.',
      expected: 'Simulated evidence (Device tested: 0): `show nve peers` wykazuje stan `UP` zdalnych VTEP, `show bgp l2vpn evpn route-type 2`/`5` potwierdza zaimportowane trasy hostów i prefiksów z RMAC, a `show ip arp suppression-cache detail` weryfikuje cache ARP Suppression.',
      overview: 'VXLAN BGP EVPN to branżowy standard fabryki Data Center na Nexus 9000. Łączy routowany underlay IP w topologii Spine-Leaf Clos z płaszczyzną sterowania MP-BGP EVPN i płaszczyzną danych VXLAN Symmetric Integrated Routing and Bridging (IRB) — zapewniając mobilność L2, optymalny routing east-west przez Distributed Anycast Gateway i wielodzierżawczą izolację VRF.',
      keyConcepts: [
        {
          term: 'Underlay (OSPF vs eBGP)',
          detail: 'Zapewnia osiągalność między Loopbackami VTEP przełączników Leaf (`loopback0`) i RP przełączników Spine. OSPF (Area 0, `point-to-point`, MTU 9216) jest prosty w parze z iBGP EVPN; underlay eBGP stosuje unikalne ASN na Leaf i wspólny ASN na Spine z `next-hop-unchanged`.'
        },
        {
          term: 'Anycast RP (PIM ASM) vs Ingress Replication',
          detail: 'Dla ruchu BUM (Broadcast, Unknown Unicast, Multicast): Anycast RP z PIM ASM mapuje każdy L2VNI na grupę multicast (świetnie skaluje, wymaga PIM w underlayu); Ingress Replication (`ingress-replication protocol bgp`) używa tras BGP EVPN Type-3 IMET do replikacji unicast bez multicastu w underlayu.'
        },
        {
          term: 'EVPN Type-2 (MAC/IP) i ARP Suppression',
          detail: 'Rozgłasza wyuczone adresy MAC oraz pary MAC+IP przez MP-BGP EVPN. Umożliwia lokalnym VTEP odpowiadanie na zapytania ARP z lokalnego cache ARP Suppression zamiast zalewania całej fabryki ruchem ARP.'
        },
        {
          term: 'EVPN Type-3 (IMET) i Type-5 (IP Prefix)',
          detail: 'Type-3 (Inclusive Multicast Ethernet Tag) buduje drzewo Ingress Replication dla BUM na każdy L2VNI. Type-5 rozgłasza podsieci/prefiksy IP (np. `/24` lub trasy zewnętrzne z Border) bezpośrednio do L3VNI.'
        },
        {
          term: 'Symmetric IRB i L3VNI',
          detail: 'Każdy VRF dzierżawcy ma jeden dedykowany L3VNI (`associate-vrf`) zmapowany na tranzytowy VLAN/SVI. Zarówno wejściowy, jak i wyjściowy Leaf wykonuje lookup L3: wejściowy Leaf routuje z L2VNI -> L3VNI i enkapsuluje z Router MAC wyjściowego Leaf (`rmac`), a wyjściowy Leaf routuje L3VNI -> docelowy L2VNI.'
        },
        {
          term: 'Distributed Anycast Gateway',
          detail: 'Każdy Leaf hostujący dany VLAN konfiguruje dokładnie ten sam adres IP SVI oraz globalny `fabric forwarding anycast-gateway-mac` (np. `2020.0000.00aa`). Maszyny VM zawsze trafiają na swój lokalny Leaf jako pierwszy przeskok.'
        }
      ],
      architectureDetails: [
        'Przepływ pakietu Symmetric IRB (VM-A w VLAN 10 na Leaf-1 -> VM-B w VLAN 20 na Leaf-2, ten sam Tenant VRF-A): VM-A wysyła ARP po Anycast Gateway i kieruje ramkę na Leaf-1. Leaf-1 routuje w VRF-A, znajduje trasę EVPN hosta (`/32` Type-2 z Leaf-2) wskazującą VTEP IP Leaf-2 z L3VNI 50001 i Router MAC Leaf-2. Leaf-1 podmienia wewnętrzny DMAC na RMAC Leaf-2, pakuje w VXLAN (VNI 50001) i śle przez Spine. Leaf-2 dekapsuluje, widzi swój RMAC + L3VNI 50001, robi lookup L3 w VRF-A, przepisuje adresy MAC i dostarcza do VM-B w VLAN 20.',
        'Na przełącznikach Leaf pod NX-OS 10.4 zawsze włączaj `nv overlay evpn`, `feature vn-segment-vlan-based`, `feature bgp` i `feature interface-vlan`. Na przełącznikach Spine działających jako BGP Route-Reflector (z underlayem OSPF) skonfiguruj `retain route-target all`, ponieważ Spine nie utrzymują lokalnie VRF/VNI dzierżawców.',
        'Anycast RP (`ip pim anycast-rp <RP-VIP> <Spine-1-Lo>`) synchronizuje aktywne źródła multicast pomiędzy Spine’ami natywnymi rejestrami PIM bez konieczności stosowania MSDP.',
        'Włącz `suppress-arp` na L2VNI pod `interface nve1` (wymaga `host-reachability protocol bgp` i weryfikacji podziału TCAM `arp-ether` na starszych platformach).'
      ],
      cliTitles: [
        'Konfiguracja VXLAN BGP EVPN na Nexus 9000 Leaf (NX-OS 10.4)',
        'Weryfikacja VXLAN EVPN na NX-OS 10.4'
      ],
      troubleshooting: [
        {
          symptom: 'Trasy BGP EVPN są widoczne na Spine RR (`show bgp l2vpn evpn`), ale brak ich na zdalnych przełącznikach Leaf',
          causes: [
            'Na Spine Route-Reflector brakuje `retain route-target all` w `address-family l2vpn evpn`, przez co odrzuca on trasy EVPN z powodu braku lokalnych VRF/VNI pasujących do Route Target.'
          ],
          resolution: [
            'Dodaj `retain route-target all` w `router bgp <ASN>` -> `address-family l2vpn evpn` na każdym Spine RR.',
            'Sprawdź także `send-community extended` u sąsiadów BGP na Spine i Leaf — bez extended communities atrybuty Route Target są usuwane.'
          ]
        },
        {
          symptom: 'Zapytania ARP z VM-A nie odnajdują VM-B przez VTEP przy aktywnym `suppress-arp`',
          causes: [
            'VM-B milczy (nie wysyłała ruchu/ARP, więc zdalny Leaf nie nauczył się trasy Type-2 MAC-IP) lub brakuje powiązania SVI na zdalnym Leafie.'
          ],
          resolution: [
            'Sprawdź `show ip arp suppression-cache detail` oraz `show l2route evpn mac-ip all`.',
            'Upewnij się, że `interface Vlan10` istnieje z `fabric forwarding mode anycast-gateway` na zdalnym Leafie, aby wyzwolić ARP gleaning.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Symmetric IRB wymaga L3VNI, a Asymmetric IRB nie, i dlaczego Symmetric IRB lepiej skaluje?',
          a: 'W Asymmetric IRB wejściowy Leaf musi mieć skonfigurowany ZARÓWNO źródłowy, JAK i docelowy L2VNI, aby wykonać routing L3 przed zmostkowaniem po tunelu VXLAN — wymusza to obecność każdego VLAN-u dzierżawcy na każdym Leafie (słabe skalowanie MAC/VLAN). W Symmetric IRB oba Leafy (wejściowy i wyjściowy) wykonują routing L3 z użyciem współdzielonego na VRF L3VNI, więc dany Leaf potrzebuje tylko VLAN-ów lokalnie podpiętych do jego portów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie fabryki 2-Spine 2-Leaf VXLAN BGP EVPN z Symmetric IRB',
        objectives: [
          'Skonfigurować underlay OSPF+PIM Anycast RP, MP-BGP EVPN z `retain route-target all` oraz Symmetric IRB między dwoma VLAN-ami dzierżawcy.'
        ],
        steps: [
          'Zestaw OSPF + PIM między Leaf i Spine oraz potwierdź `show ip pim rp` wskazujący Anycast RP IP.',
          'Skonfiguruj sąsiedztwo BGP EVPN, L2VNI 10010 / 10020 oraz L3VNI 50001 na obu Leafach.',
          'Sprawdź `show nve peers` (`UP`), przetestuj ping między Host-1 (VLAN 10 na Leaf-1) a Host-2 (VLAN 20 na Leaf-2) i zbadaj `show bgp l2vpn evpn route-type 2`.'
        ]
      }
    },
    'vpc-anycast-vtep-border': {
      title: 'vPC + VXLAN Anycast VTEP, Fabric Peering i integracja Border Leaf',
      designBrief: 'Zaprojektuj odporne pary vPC VXLAN Leaf i Border Leaf na Nexus 9000 ze współdzielonym wtórnym Anycast VIP oraz unikalnym Primary IP (`advertise-pip` i `advertise virtual-rmac`), odróżniając zależny od wersji i platformy NX-OS vPC Fabric Peering od standardowego EVPN ESI-LAG.',
      expected: 'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` pokazuje zarówno Primary IP (PIP), jak i Secondary IP (Anycast VIP), natomiast `show bgp l2vpn evpn route-type 5` potwierdza, że trasy zewnętrzne Type-5 i orphan Type-2 używają PIP zamiast wspólnego VIP.',
      overview: 'Podwójne podłączanie serwerów do fabryki VXLAN EVPN na Nexus 9000 opiera się na vPC Anycast VTEP (w odróżnieniu od EVPN ESI-LAG w Juniper/Arista). Oba peery vPC współdzielą wtórny adres IP na Loopback0 jako wirtualny VTEP — co wiąże się z kluczowymi niuansami dotyczącymi `advertise-pip`, osiągalności portów orphan, vPC Fabric Peering i routingu zewnętrznego Border Leaf.',
      keyConcepts: [
        {
          term: 'vPC Anycast VTEP',
          detail: 'Oba peery vPC Leaf konfigurują identyczny wtórny adres `/32` na `loopback0` (źródło dla `nve1`). Zdalne VTEP widzą jeden logiczny adres VTEP dostępny przez Spine ECMP.'
        },
        {
          term: 'advertise-pip i Virtual RMAC',
          detail: 'Nakazuje vPC VTEP rozgłaszać trasy EVPN Type-5 IP Prefix oraz trasy Type-2 z portów non-vPC (orphan) z użyciem własnego Primary IP (PIP) i unikalnego systemowego MAC, podczas gdy hosty na vPC używają Anycast VIP i wirtualnego RMAC (`advertise virtual-rmac`).'
        },
        {
          term: 'vPC Fabric Peering (NX-OS 10.4)',
          detail: 'Eliminuje fizyczne kable Peer-Link między przełącznikami vPC Leaf; zamiast nich ruch sterujący CFS oraz tranzyt Peer-Linku biegną dedykowanym tunelem VXLAN `virtual peer-link` przez Spine.'
        },
        {
          term: 'Border Leaf (łączność zewnętrzna)',
          detail: 'Dedykowana para VTEP obsługująca VRF-Lite (eBGP na każdy VRF dzierżawcy) lub styk SR-MPLS/IP z zewnętrznym WAN/firewallami, redystrybuująca zewnętrzne prefiksy do tras EVPN Type-5 (`advertise l2vpn evpn`).'
        }
      ],
      architectureDetails: [
        'Dlaczego `advertise-pip` ma kluczowe znaczenie: bez `advertise-pip` serwer orphan podłączony WYŁĄCZNIE do vPC-Leaf-1 jest rozgłaszany za wspólnym Anycast VIP. Zdalny Leaf może zhashować ruch na vPC-Leaf-2, zmuszając pakiety do przejścia przez Peer-Link. Jeszcze gorzej jest z trasami zewnętrznymi Type-5 na vPC Border Leaf — muszą używać PIP, aby ruch powrotny trafił dokładnie na ten Border, który utrzymuje zewnętrznego sąsiada BGP.',
        'Gdy `advertise-pip` jest włączony w `router bgp` (`address-family l2vpn evpn`), należy również dodać `advertise virtual-rmac` w `interface nve1`, aby pakiety Symmetric IRB zaadresowane na wirtualny RMAC vPC były akceptowane przez oba peery.',
        'vPC Fabric Peering (`virtual peer-link` po tunelu underlay o priorytecie QoS DSCP) oszczędza frontowe porty 100G na przełącznikach ToR i znosi ograniczenia fizycznego okablowania peer-link między szafami, nadal wymagając vPC Peer-Keepalive (przez mgmt0 lub Spine L3).'
      ],
      cliTitles: [
        'vPC Anycast VTEP z advertise-pip na NX-OS 10.4'
      ],
      comparisonTable: {
        title: 'Opcje połączeń vPC VXLAN (NX-OS 10.4)',
        headers: ['Cecha', 'Tradycyjny vPC Peer-Link + VXLAN', 'vPC Fabric Peering (Virtual Peer-Link)'],
        rows: [
          ['Fizyczne kable między Leafami', 'Wymagane (2x dedykowane porty 40G/100G)', 'Niewymagane (korzysta z uplinków do Spine)'],
          ['Oszczędność portów przedniego panelu', 'Zużywa 2+ porty na każdą parę ToR', 'Odzyskuje wszystkie porty dla serwerów/uplinków'],
          ['Ścieżka ruchu CFS i Peer-Link', 'Bezpośrednie łącze Leaf-to-Leaf', 'Enkapsulacja przez fabrykę Spine (QoS DSCP 56)'],
          ['Wspierane role', 'Access Leafs i Border Leafs', 'Access Leafs (sprawdź ograniczenia Border w Release Notes 10.4)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch do zewnętrznego Border Leaf przez EVPN Type-5 zanika okresowo na jednym z peerów vPC Border',
          causes: [
            'Brak `advertise-pip` lub `advertise virtual-rmac` na parze vPC Border Leaf powoduje asymetryczne rozwiązywanie next-hop przez Anycast VIP.'
          ],
          resolution: [
            'Skonfiguruj `advertise-pip` w `router bgp -> address-family l2vpn evpn` oraz `advertise virtual-rmac` w `interface nve1` na obu Border Leafach.',
            'Sprawdź `show bgp l2vpn evpn route-type 5`, czy BGP Next-Hop wskazuje unikalny PIP (`10.255.0.11` / `.12`) zamiast wspólnego VIP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w fabryce vPC VXLAN EVPN polecenie `advertise-pip` jest wymagane na Border Leafach i pomocne przy portach Orphan?',
          a: 'Bez `advertise-pip` para vPC rozgłasza wszystkie trasy — w tym zewnętrzne prefiksy Type-5 oraz pojedynczo podłączone adresy MAC orphan — ze wspólnym Anycast VIP jako next-hopem. Jeśli tylko Border-1 ma łączność z siecią zewnętrzną (lub tylko Leaf-1 ma hosta orphan), zdalne Leafy haszujące na Peer-2 przepychają ruch przez Peer-Link lub go gubią. `advertise-pip` oznacza trasy Type-5 oraz orphan Type-2 unikalnym Primary IP każdego przełącznika.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja Next-Hop PIP vs Anycast VIP na vPC Border Leaf',
        objectives: [
          'Skonfigurować wtórny Anycast VIP na `loopback0`, włączyć `advertise-pip` i zbadać next-hopy EVPN Type-2 vs Type-5.'
        ],
        steps: [
          'Skonfiguruj parę vPC Leaf z wtórnym IP `10.255.0.100/32` na `loopback0` oraz podłącz jednego hosta vPC i jednego hosta orphan.',
          'Włącz `advertise-pip` i `advertise virtual-rmac`.',
          'Na zdalnym Leafie wykonaj `show bgp l2vpn evpn` i potwierdź, że host vPC rozwiązuje się na `10.255.0.100`, podczas gdy host orphan oraz zewnętrzny prefiks Type-5 wskazują PIP właściwego przełącznika.'
        ]
      }
    },
    'iosxe-bgp-ospf-bfd-nsf': {
      title: 'Produkcyjne utwardzanie BGP i OSPF na IOS-XE: BFD, NSF/Graceful Restart, Route-Maps i VRF-Lite',
      designBrief: 'Utwardzaj produkcyjne brzegi IOS-XE BGP i OSPF za pomocą odciążonego sprzętowo BFD, koordynacji NSF/Graceful Restart, restrykcyjnych list prefix-list i filtrów AS-path antytranzytowych, GTSM (ttl-security), limitów maximum-prefix oraz segmentacji VRF-Lite na Catalyst 8300 QFP i Catalyst 9500 UADP.',
      overview: 'Domyślne konfiguracje BGP i OSPF są kruche w produkcji: domyślnie BGP czeka 180 sekund na wykrycie martwego sąsiada przez transport L2, akceptuje nieograniczone prefiksy i może nieumyślnie rozgłaszać trasy. Utwardzenie routingu IOS-XE przez BFD, NSF/Graceful Restart, restrykcyjne Prefix-Lists/Route-Maps, `maximum-prefix` i VRF-Lite to standard na routerach brzegowych i WAN.',
      keyConcepts: [
        {
          term: 'BFD (Bidirectional Forwarding Detection)',
          detail: 'Niezależne od protokołu subsekundowe wykrywanie żywotności (np. 50 ms x 3 = 150 ms) odciążone sprzętowo na NPU/ASIC w Catalyst 8000/9000, wyzwalające natychmiastową zbieżność OSPF/BGP bez czekania na timery hold.'
        },
        {
          term: 'NSF / Graceful Restart (RFC 4724)',
          detail: 'Pozwala routerowi przechodzącemu przełączenie płaszczyzny sterowania (SSO/xFSU) utrzymać przekazywanie pakietów i nakazać sąsiadom BGP/OSPF chwilowe zachowanie nieaktualnych tras zamiast zrywania ruchu.'
        },
        {
          term: 'Pułapka BFD + Graceful Restart',
          detail: 'Jeśli BFD działa programowo lub przestaje odpowiadać podczas restartu control plane bez sygnalizacji Echo/C-bit, BFD pada natychmiast i unieważnia Graceful Restart — zmuszając sąsiadów do zerwania sesji! Wymagany jest sprzętowy BFD z C-bit lub koordynacja `nsf`.'
        },
        {
          term: 'Zabezpieczenia BGP',
          detail: 'Wejściowe/wyjściowe `ip prefix-list` + `route-map`, `neighbor maximum-prefix` (z progiem `restart`), GTSM (`ttl-security hops 1` dla eBGP), uwierzytelnianie TCP-AO / MD5 oraz walidacja RPKI (`bgp rpki server`).'
        },
        {
          term: 'VRF-Lite',
          detail: 'Routing wielo-VRF bez MPLS (`vrf definition`) z osobnymi podinterfejsami (`.100`, `.200`) na każdy segment — izolujący tablice routingu Guest, Corp, PCI i IoT na stykach kampus/WAN.'
        }
      ],
      architectureDetails: [
        'Na routerach BGP w IOS-XE zawsze dodawaj `bgp log-neighbor-changes`, `bgp deterministic-med` oraz `no bgp default ipv4-unicast`, aby sąsiedzi IPv4 unicast musieli być jawnie aktywowani w `address-family ipv4` (chroni przed przypadkowym rozgłaszaniem przy dodawaniu IPv6 lub VPNv4).',
        'Na sesjach eBGP do ISP filtruj ZARÓWNO ruch przychodzący (odrzucaj bogony, RFC 1918, trasy domyślne/własne), JAK i wychodzący (zezwalaj wyłącznie na własne bloki PI/PA przez `prefix-list` + `as-path access-list ^$`, aby nigdy nie stać się AS tranzytowym!).',
        'Utwardzanie OSPF: ustaw `passive-interface default` i włączaj `no passive-interface` wyłącznie na routowanych łączach P2P, ustaw `ip ospf network point-to-point` na `/30`/`/31` Ethernet (eliminuje zbędne wybory DR/BDR) oraz włącz uwierzytelnianie HMAC SHA-256 (`ip ospf authentication key-chain`).',
        'Wyciek tras (route leaking) w VRF-Lite bez zewnętrznego firewalla można zrealizować czysto przez BGP `import map` / `export map` z Route Targetami (`rd` + `route-target`), unikając pętli statycznych `ip route vrf A ... global`.',
        'Architektura i wyjaśnienie na rozmowę kwalifikacyjną: odciążony sprzętowo BFD oddziela subsekundowe wykrywanie żywotności (`100 ms x 3 = 300 ms`) od wolnych timerów BGP (`60/180s`) i OSPF (`10/40s`), natomiast `no bgp default ipv4-unicast`, GTSM (`ttl-security hops 1`), `maximum-prefix` oraz symetryczne `route-map` wejścia/wyjścia ograniczają promień rażenia. Rekruterzy sprawdzają, czy wiesz, że programowy BFD bez obsługi C-bit unieważnia Graceful Restart podczas SSO.',
        'Warunki wstępne: potwierdź własność prefiksów (`PL_OUTBOUND_CORP`) i oczekiwaną liczbę odbieranych tras ISP przed włączeniem `maximum-prefix`, zweryfikuj minimalne interwały BFD oraz obsługę C-bit u sąsiada przed łączeniem BFD z `bgp graceful-restart` lub OSPF `nsf`, a także zapewnij unikalność Route Distinguisher (`rd`) między rdzeniami wielodostępnymi.',
        'Limity platformowe: Catalyst 9500 (`UADP 3.0`, `256K–512K` tras IPv4 FIB zależnie od modelu/SDM; dla BGP/VRF-Lite wymagana licencja `Network Advantage`; ~256–512 sprzętowych sesji BFD) nie nadaje się do utrzymywania wielu pełnych tablic Internetu DFZ ~950K+ (poza `C9500X` Q200 do ~2M FIB), podczas gdy Catalyst 8300/8500 i ASR 1000 (`QFP`) obsługują wielomilionowe tablice DRAM/FIB, wysoką gęstość sprzętowego BFD/TCP-AO oraz liczne instancje VRF-Lite/IPsec.',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `maximum-prefix 50000` bez `warning-only` na sesji ISP, która nagle wyśle pełny DFZ ~950K tras, natychmiast zrywa sesję do stanu `Idle (PfxCt)`; brak wyjściowego filtra `PL_OUTBOUND_*` + `^$` zamienia przedsiębiorstwo z dwoma ISP w AS tranzytowy; a połączenie BFD bez odciążenia sprzętowego z NSF/GR zmienia planowe przełączenie supervisora w twardy reset sąsiedztwa.',
        'Deterministyczne wycofanie: przed edycją filtrów wyeksportuj `show bgp vrf CORP summary`, `show ip ospf neighbor` oraz `show bfd neighbors`. Wdrażaj korekty polityk przez Route Refresh (`clear bgp ... soft out/in`); wycofuj zmiany natychmiastowo przez przywrócenie poprzednich `route-map` lub wykonanie `no neighbor <ip> fall-over bfd` bez restartu całego procesu BGP.'
      ],
      cliTitles: [
        'Szablon utwardzonego eBGP + OSPF + BFD + VRF-Lite w IOS-XE',
        'Weryfikacja operacyjna utwardzonego BGP, BFD, Graceful Restart i VRF-Lite'
      ],
      expected: 'Simulated evidence: `show bgp vrf CORP summary` raportuje sesję `198.51.100.1` w stanie `Established` (`PfxRcd: 1`), `show bgp vrf CORP neighbors` potwierdza `BFD peer is Up (C-bit enabled)`, wynegocjowany `Graceful Restart` oraz aktywny `GTSM` (`min TTL 254`), a `advertised-routes` dowodzi eksportu wyłącznie `203.0.113.0/24`.',
      comparisonTable: {
        title: 'Mechanizmy produkcyjnego utwardzania BGP i OSPF w IOS-XE',
        headers: ['Mechanizm utwardzania', 'Ograniczane zagrożenie / awaria', 'Konfiguracja IOS-XE', 'Zastrzeżenie operacyjne'],
        rows: [
          ['Sprzętowy BFD (`fall-over bfd`)', 'Wolne wykrywanie awarii L2 (180s BGP / 40s OSPF)', '`bfd interval 100 min_rx 100 multiplier 3`', 'Wymaga C-bit / odciążenia sprzętowego przy pracy z NSF/GR'],
          ['GTSM (`ttl-security hops 1`)', 'Zdalne ataki spoofingiem TCP RST / przejęcie BGP', 'Wymaga przychodzącego IP TTL >= `255 - hops` (`254`)', 'Obie strony eBGP MUSZĄ włączyć GTSM symetrycznie'],
          ['Filtrowanie antytranzytowe', 'Przypadkowy tranzyt ISP lub wyciek tras prywatnych/bogon', 'Wejściowa `prefix-list` + wyjściowy własny blok/`^$`', 'Po każdej zmianie `route-map` sprawdź `advertised-routes`'],
          ['Ochrona `maximum-prefix`', 'Wyciek pełnej tablicy DFZ od ISP wyczerpujący RIB/FIB', '`maximum-prefix 50000 80 restart 10`', 'Najpierw sprawdź liczbę tras lub użyj `warning-only`'],
          ['Segmentacja VRF-Lite', 'Izolacja tras między strefami bez MPLS', '`vrf definition` + podinterfejsy `.1q` + import BGP RT', 'Wymaga licencji `Network Advantage` na Catalyst 9000']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja BGP zestawia się (`Established`), po czym natychmiast spada z `%BGP-5-ADJCHANGE: ... Maximum Prefix exceeded`',
          causes: [
            'Dostawca ISP rozgłosił pełną tablicę DFZ (~950 tys. tras) zamiast samej trasy domyślnej/klienta, uruchamiając ochronę `maximum-prefix 50000`.'
          ],
          resolution: [
            'Zweryfikuj odbierane trasy przed filtrowaniem, popraw `ip prefix-list` lub zgłoś do ISP wysyłanie wyłącznie trasy domyślnej + wybranych prefiksów.',
            'Po naprawie przywróć sesję z stanu idle komendą `clear bgp ipv4 unicast 198.51.100.1`.'
          ]
        },
        {
          symptom: 'Sąsiad OSPF utknął w stanie `EXSTART` lub `EXCHANGE` po modernizacji łącza WAN',
          causes: [
            'Niezgodność MTU na łączu WAN lub interfejsie tunelowym.'
          ],
          resolution: [
            'Przetestuj path MTU za pomocą `ping <peer> size 1500 df-bit`, ujednolić `ip mtu` po obu stronach i unikaj `ip ospf mtu-ignore` poza doraźnym obejściem serwisowym.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie BFD może w praktyce zepsuć BGP Graceful Restart / xFSU podczas restartu płaszczyzny sterowania?',
          a: 'BFD wymienia pakiety w odstępach milisekundowych. Jeśli BFD nie działa sprzętowo lub nie sygnalizuje bitu Control-Plane Independent (C-bit), sąsiad traci pakiety BFD podczas przełączenia i natychmiast uznaje łącze za martwe — zrywając sesję BGP/OSPF i czyszcząc trasy Graceful Restart. Konieczny jest sprzętowy BFD lub właściwa integracja `nsf`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego na brzegu eBGP przedsiębiorstwa z dwoma ISP w IOS-XE należy łączyć `no bgp default ipv4-unicast` z jawną wyjściową `prefix-list` oraz filtrem AS-path `^$`?',
          a: '`no bgp default ipv4-unicast` zapobiega automatycznej aktywacji nowo dodanych sąsiadów (IPv6, VPNv4, EVPN) w address-family IPv4 unicast i przypadkowemu dziedziczeniu rozgłoszeń. Połączenie jawnej wyjściowej `prefix-list` (wyłącznie własne bloki PA/PI) z `ip as-path access-list 10 permit ^$` tworzy ochronę warstwową, aby trasy z ISP-A nigdy nie wyciekły do ISP-B, uniemożliwiając stanie się AS tranzytowym.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `passive-interface default` w OSPF połączony z `ip ospf network point-to-point` i `key-chain` HMAC-SHA-256 utwardza rdzeń Catalyst 9500/8300 lepiej niż zwykłe uwierzytelnianie obszaru?',
          a: '`passive-interface default` domyślnie blokuje nawiązywanie sąsiedztwa OSPF na wszystkich SVI użytkowników/serwerów, dopuszczając wyłącznie jawnie włączone łącza routowane. `ip ospf network point-to-point` usuwa zbędne wybory DR/BDR na `/30`/`/31`, a `key-chain` z `hmac-sha-256` zastępuje słabe MD5 kryptograficznym SHA-256 z bezprzerwową rotacją kluczy według harmonogramu.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj przydatność sprzętową Catalyst 9500 UADP oraz Catalyst 8300 QFP przy projektowaniu brzegu dual-ISP eBGP z segmentacją VRF-Lite i sprzętowym BFD.',
          a: 'Przełączniki Catalyst 9500 (`UADP 3.0`) sprawdzają się świetnie jako rdzenie kampusowe z VRF-Lite, OSPF, sprzętowym BFD oraz trasą domyślną/częściowym BGP (`<= 256K–512K` tras FIB zależnie od modelu/SDM), natomiast przyjęcie dwóch pełnych tablic DFZ (~950K tras) wyczerpuje UADP FIB/TCAM (poza `C9500X` Q200 z ~2M tras). Routery Catalyst 8300/8500 (`QFP`) utrzymują miliony tras w pamięci pakietów DRAM i łączą pełny DFZ z głębokim HQoS i IPsec.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzenie eBGP przez GTSM, Prefix-Lists, Max-Prefix i BFD',
        objectives: [
          'Skonfigurować sąsiedztwo eBGP w VRF ze ścisłym filtrowaniem antytranzytowym, BFD oraz przetestować limit `maximum-prefix`.'
        ],
        steps: [
          'Skonfiguruj eBGP w VRF `CORP` z `ttl-security hops 1`, `fall-over bfd` oraz wejściową/wyjściową `prefix-list` + `route-map`.',
          'Wstrzyknij 15 prefiksów testowych od sąsiada przy lokalnym `maximum-prefix 10`; zaobserwuj ochronne rozłączenie i komunikat syslog.',
          'Sprawdź przez `show bgp vrf CORP neighbors 198.51.100.1 advertised-routes`, czy na zewnątrz wychodzi wyłącznie `203.0.113.0/24`.'
        ]
      }
    },
    'sdwan-control-plane-omp': {
      title: 'Architektura Catalyst SD-WAN: Manager, Validator, Controller, OMP i TLOCs',
      overview: 'Cisco Catalyst SD-WAN (nowe nazewnictwo dla Viptela vManage/vSmart/vBond od wersji 20.12+/IOS-XE 17.12+) wyraźnie rozdziela płaszczyzny zarządzania, orkiestracji, sterowania i danych. Zrozumienie uwierzytelnianych certyfikatami tuneli DTLS/TLS, dystrybucji tras OMP/TLOC i wymiany kluczy bez klasycznego IKE to fundament dla architektów WAN.',
      keyConcepts: [
        {
          term: 'Catalyst SD-WAN Manager (dawniej vManage)',
          detail: 'Centralna konsola zarządzania (Configuration Groups, Feature Profiles, Policy Builder, Telemetry/Analytics, cykl życia oprogramowania). NIE uczestniczy w przekazywaniu pakietów płaszczyzny danych ani sterowania.'
        },
        {
          term: 'Catalyst SD-WAN Validator (dawniej vBond)',
          detail: 'Płaszczyzna orkiestracji z publicznym IP (lub 1:1 NAT). Uwierzytelnia każdy Controller, Manager i Edge certyfikatami Root CA / Enterprise PKI, realizuje NAT traversal (odkrywanie publicznego IP/portu w stylu STUN) oraz kieruje Edge do właściwych Controllerów.'
        },
        {
          term: 'Catalyst SD-WAN Controller (dawniej vSmart)',
          detail: 'Scentralizowana płaszczyzna sterowania uruchamiająca Overlay Management Protocol (OMP) po tunelach DTLS/TLS do routerów WAN Edge. Wylicza i dystrybuuje trasy, polityki bezpieczeństwa oraz Application-Aware Routing (AAR), działając niczym zaawansowany BGP Route Reflector.'
        },
        {
          term: 'OMP (Overlay Management Protocol)',
          detail: 'Protokół routingu po TCP (wewnątrz DTLS/TLS) wymieniający trzy typy tras: OMP Routes (vRoutes — prefiksy LAN), TLOC Routes (Transport Locators — interfejsy WAN następnego przeskoku) oraz Service Routes (wstrzykiwane firewalle/load-balancery).'
        },
        {
          term: 'TLOC (Transport Locator)',
          detail: 'Unikalnie identyfikuje punkt zakończenia tunelu WAN Edge przez trójkę parametrów: `(System-IP, Color, Encapsulation)` — np. `(10.255.1.10, biz-internet, ipsec)`.'
        }
      ],
      architectureDetails: [
        'Zestawianie Control Plane: Edge startuje -> rozwiązuje FQDN Validatora -> buduje tymczasowy tunel DTLS do Validatora -> wymienia org-name i podpisane certyfikaty -> Validator zwraca adresy IP Controllerów + Managera oraz publiczny NAT IP/port samego Edge’a -> Edge zestawia stałe tunele DTLS/TLS do Controllerów i Managera, po czym zamyka tunel do Validatora.',
        'Data Plane IPsec bez IKE: routery Catalyst SD-WAN NIE negocjują punkt-punkt IKEv1/IKEv2 między oddziałami! Każdy Edge lokalnie generuje symetryczne klucze AES-256-GCM, wysyła je w atrybucie TLOC po szyfrowanym kanale OMP do Controllera, a Controller rozsyła je uprawnionym Edge’om — zapewniając skalowanie O(N).',
        'Kolory TLOC (Colors): oznaczają typ transportu (`mpls`, `metro-ethernet`, `biz-internet`, `lte`, `gold`). Kolory prywatne (`mpls`, `metro-ethernet`, `private1-6`) próbują łączyć się bezpośrednio na prywatne IP underlay; kolory publiczne używają publicznych IP po NAT odkrytych przez Validator.',
        'TLOC Extension: pozwala routerowi z jednym łączem WAN w parze oddziałowej (Edge-1 na MPLS, Edge-2 na INET) pożyczyć transport sąsiada przez lokalny interfejs L3, zapewniając obu routerom aktywną dwuścieżkową odporność.',
        'Serwisowe VRF (VPN 1–511, 513–65527) vs VPN 0 (transportowy/underlay VRF) vs VPN 512 (zarządzanie OOB): ścisła separacja VRF zapobiega przenikaniu tras internetowych underlayu do korporacyjnych tablic serwisowych.'
      ],
      cliTitles: [
        'Weryfikacja Control Plane i OMP na Catalyst 8000V/8300 SD-WAN Edge (cEdge)'
      ],
      troubleshooting: [
        {
          symptom: 'WAN Edge utknął w stanie `challenge` albo `DTLSSetupFail` / `ORGNMMISMATCH` podczas onboardingu',
          causes: [
            'Rozjazd zegara systemowego (brak NTP powoduje błąd weryfikacji certyfikatów TLS).',
            'Niezgodność Organization Name między Edge, Validator i Manager lub brakujący łańcuch Root CA.',
            'Firewall blokuje UDP 12346–12426 (DTLS) albo TCP 23456 (TLS) do Validator/Controllers.'
          ],
          resolution: [
            'Wykonaj `show sdwan control connections-history` na cEdge, aby odczytać dokładne kody `Local Error` i `Remote Error` (np. `CRTREJ`, `ERR_CERT`, `DTLSTMOUT`).',
            'Sprawdź `show clock` względem UTC NTP, dokładność `system organization-name` (wielkość liter!) oraz osiągalność portów do Validatora.'
          ]
        },
        {
          symptom: 'Trasy OMP są widoczne w `show sdwan omp routes` jako `C,R` (Chosen, Resolved), ale brak ich w `show ip route vrf 10`',
          causes: [
            'Next-Hop TLOC (`Color`) jest nieosiągalny, sesja BFD do zdalnego TLOC jest `down` lub atrybut `restrict` blokuje zestawienie między kolorami.'
          ],
          resolution: [
            'Sprawdź `show sdwan omp routes detail` pod kątem `Status` (`Inv` = Invalid TLOC).',
            'Zweryfikuj `show sdwan bfd sessions` między lokalnym a zdalnym kolorem TLOC; upewnij się, że `restrict` nie blokuje nieumyślnie komunikacji MPLS-Internet.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Catalyst SD-WAN skaluje szyfrowanie IPsec na 1000+ oddziałów bez przeciążenia CPU przez pełnosiatkowy IKEv2?',
          a: 'Catalyst SD-WAN całkowicie eliminuje negocjacje IKE punkt-punkt. Każdy router WAN Edge generuje własne klucze AES-256-GCM płaszczyzny danych i rozgłasza je w atrybutach TLOC przez pojedyncze połączenie TLS/DTLS OMP do Catalyst SD-WAN Controllera. Sąsiednie Edge pobierają klucz zdalnego TLOC z OMP i natychmiast budują IPsec SA — redukując złożoność wymiany kluczy z O(N^2) do O(N).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest praktyczna różnica między prywatnym kolorem TLOC (np. `mpls`) a publicznym kolorem TLOC (np. `biz-internet`)?',
          a: 'Dla kolorów publicznych Edge buduje tunele IPsec na publiczny adres IP i port UDP po NAT odkryty przez Catalyst SD-WAN Validator. Dla kolorów prywatnych używa własnego surowego adresu IP sprzed NAT — zakładając prywatną osiągalność bez NAT. Użycie prywatnego koloru za operatorskim CGNAT/PAT zerwie tunele IPsec w data plane bez włączenia `nat` lub zmiany koloru na publiczny.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Analiza rozwiązywania OMP Route/TLOC i dystrybucji kluczy IPsec',
        objectives: [
          'Prześledzić, jak podsieć serwisowa staje się trasą OMP powiązaną z dwoma TLOC i trafia do tablicy RIB na cEdge.'
        ],
        steps: [
          'Wykonaj `show sdwan control connections` na cEdge i potwierdź stan `up` do Controllera (vSmart) i Managera (vManage).',
          'Wykonaj `show sdwan omp routes vpn 10` i `show sdwan omp tlocs`, aby powiązać prefiksy z `(System-IP, Color, Encap)`.',
          'Sprawdź `show sdwan ipsec outbound-connections`, aby zobaczyć aktywne SPI oraz szyfrowanie AES-GCM bez żadnej skonfigurowanej sesji IKEv2.'
        ]
      }
    },
    'sdwan-bfd-aar-policies': {
      title: 'BFD po tunelach IPsec, Application-Aware Routing (AAR) oraz scentralizowane polityki',
      overview: 'Application-Aware Routing (AAR) to flagowa funkcja Catalyst SD-WAN: ciągły pomiar strat pakietów, opóźnienia i jittera w szyfrowanych tunelach IPsec za pomocą sond BFD oraz przełączanie krytycznych aplikacji (głos, ERP, SaaS) z degradujących łączy (brownout), zanim użytkownicy odczują spadek jakości.',
      keyConcepts: [
        {
          term: 'BFD po tunelach IPsec',
          detail: 'Działa wewnątrz każdego tunelu IPsec między parami TLOC. Pełni dwie role: (1) szybkie wykrywanie zaniku (`hello-interval` x `multiplier`) przy awariach blackout, oraz (2) przenoszenie sond ze znacznikami czasu do pomiaru strat, opóźnienia i jittera dla AAR.'
        },
        {
          term: 'AAR Poll Interval i Multiplier',
          detail: 'Określa kroczące okno oceny zgodności z SLA. Domyślne 600 000 ms (10 min) x 6 = 60 minut (zbyt wolno dla ruchu głosowego!). W produkcji skraca się to np. do 60 000 ms x 3 = 3 minuty dla szybkiej reakcji bez oscylacji.'
        },
        {
          term: 'SLA Class i Preferred Color',
          detail: 'Definiuje dopuszczalne progi (np. Głos: Loss <= 1%, Latency <= 150ms, Jitter <= 30ms) oraz preferowany kolor transportu (`mpls` główny, `biz-internet` zapasowy).'
        },
        {
          term: 'Fallback-to-Best-Path vs Strict Drop',
          detail: 'Gdy ŻADEN tunel nie spełnia klasy SLA, domyślny AAR wybiera dostępną ścieżkę (lub `backup-sla-preferred-color`); opcja `strict` odrzuca ruch zamiast degradować wrażliwe aplikacje na słabym łączu zapasowym.'
        },
        {
          term: 'Centralized Control Policy vs Data Policy',
          detail: 'Control Policies działają na SD-WAN Controllerze i modyfikują tablice OMP (Hub-and-Spoke, Regional Mesh, Service Chaining). Data Policies są spychane przez OMP na Edge i kontrolują pakiety (L3/L4/App-ID NBAR2): DIA NAT, QoS lub sterowanie ruchem.'
        }
      ],
      architectureDetails: [
        'Matematyka BFD Blackout vs AAR Brownout: wykrycie całkowitej przerwy trwa `hello-interval * multiplier` (np. 1000 ms * 7 = 7 s na Internecie, 300 ms * 3 = 900 ms na MPLS). Reakcja na degradację (AAR) trwa `poll-interval * multiplier` — zostawiając domyślne 10 min * 6, głos utknie na łączu z 5% stratą na pełną godzinę!',
        'NIE ustawiaj `app-route poll-interval` zbyt agresywnie (np. 5 sekund) na niestabilnych łączach broadband/LTE, bo AAR będzie ciągle przerzucać sesje TCP między MPLS a Internetem.',
        'Kolejność ewaluacji polityk na cEdge: Ingress Data Policy -> Lookup routingu (OMP/AAR) -> Egress Data Policy / QoS -> Enkapsulacja IPsec. Jeśli Centralized Data Policy wymusza `set local-tloc`, nadpisuje ona AAR, o ile nie zostaną jawnie połączone.',
        'Direct Internet Access (DIA) z NBAR2 DPI: Centralized Data Policies rozpoznają aplikacje SaaS (Microsoft 365, Zoom, Salesforce) i wyprowadzają je przez `nat vpn 0` lokalnie łączem `biz-internet` TLOC, unikając kosztownego powrotu przez MPLS Hub.'
      ],
      cliTitles: [
        'Inspekcja metryk SLA BFD oraz wyboru ścieżki AAR na cEdge'
      ],
      troubleshooting: [
        {
          symptom: 'Połączenia głosowe przerywają (3% straty pakietów na MPLS), lecz AAR nie przerzuca ruchu na Internet',
          causes: [
            'Domyślne `app-route poll-interval` (10 min) i `multiplier` (6) wymagają 60 minut naruszenia SLA przed zadziałaniem.',
            'Polityka AAR dopasowuje zły DSCP/VPN albo podano błędną nazwę `preferred-color`.'
          ],
          resolution: [
            'Zmień BFD `app-route poll-interval` na `60000` (1 min) i `multiplier` na `3`–`5` w profilu BFD.',
            'Uruchom `show sdwan app-route stats`, aby porównać bieżące przedziały strat/opóźnień z `show sdwan app-route sla-class`.'
          ]
        },
        {
          symptom: 'Polityka Data Policy dla DIA nie wyprowadza lokalnie ruchu Microsoft 365',
          causes: [
            'Silnik DPI (`NBAR2`) nie sklasyfikował pierwszych pakietów TCP SYN przed zapisaniem decyzji w cache, lub brakuje `nat` na interfejsie transportowym `VPN 0`.'
          ],
          resolution: [
            'Włącz `app-visibility` / sondy Cloud OnRamp SaaS lub dopisz `data-prefix-list` z adresami IP/FQDN obok DPI.',
            'Upewnij się, że na publicznym interfejsie `VPN 0` włączono `NAT` w szablonie Managera.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pozostawienie domyślnych timerów AAR BFD może wywołać długą awarię głosu przy degradacji MPLS i jak je bezpiecznie dostroić?',
          a: 'Domyślny AAR stosuje `poll-interval` równy 10 minut oraz `multiplier` równy 6 — więc łącze MPLS musi łamać SLA przez 60 minut z rzędu przed przełączeniem. Ustawienie `poll-interval` na 60 000 ms (1 min) i `multiplier` na 3 daje czas reakcji 3 minuty, wygładzając krótkie mikro-skoki bez wahania przepływów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między Centralized Control Policy a Centralized Data Policy w Catalyst SD-WAN?',
          a: 'Centralized Control Policy działa na SD-WAN Controllerze i modyfikuje rozgłaszanie OMP (kształtując topologię Hub-and-Spoke, preferencje TLOC lub Service Insertion). Centralized Data Policy jest spychana przez OMP na routery Edge w celu inspekcji pojedynczych pakietów w płaszczyźnie danych (AAR, DIA NAT, znakowanie QoS lub filtrowanie ACL).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja degradacji (Brownout) i weryfikacja przełączenia AAR',
        objectives: [
          'Skonfigurować politykę AAR dla Głosu (Loss < 1%, Latency < 100ms) preferującą `mpls` nad `biz-internet`, wstrzyknąć 3% strat i potwierdzić automatyczne sterowanie.'
        ],
        steps: [
          'W SD-WAN Manager utwórz klasę SLA (`Loss 1%`, `Latency 100ms`, `Jitter 20ms`) i podepnij ją pod politykę AAR dla DSCP 46 (EF).',
          'Ustaw BFD `app-route poll-interval` na 60000 ms oraz `multiplier` na 2.',
          'Wstrzyknij 3% strat pakietów na łączu underlay MPLS; obserwuj `show sdwan app-route stats` aż średnia przekroczy 1% i potwierdź przejście ruchu na `biz-internet`.'
        ]
      }
    },
    'ibns2-c3pl-eap-teap': {
      title: 'IBNS 2.0 (C3PL) na IOS-XE oraz nowoczesne przepływy EAP (EAP-TLS, TEAP)',
      designBrief:
        'Projektowanie równoległych szablonów IBNS 2.0 C3PL na Catalyst 9000 z łańcuchowym uwierzytelnianiem EAP-TLS/TEAP (RFC 9930, który zastąpił historyczny RFC 7170) w ISE 3.4, migracją z PEAP przy Credential Guard SSO oraz bezpiecznym przejściem Monitor -> Low-Impact -> Closed.',
      overview: 'Starszy IBNS 1.0 (`authentication order dot1x mab`) nie potrafi uruchamiać 802.1X i MAB równolegle ani elastycznie reagować na zdarzenia awaryjne. Catalyst 9000 z IOS-XE 17.15 opiera się na IBNS 2.0 z językiem Cisco Common Classification Policy Language (C3PL) — w parze z Cisco ISE 3.4 wspierającym EAP-TLS oraz TEAP (standaryzowany w RFC 9930 [luty 2026], który zastąpił RFC 7170 i zaktualizował RFC 9427; obecne wydania ISE 3.4 i Windows 11 realizują zachowanie RFC 7170 + RFC 9427 TLS 1.3 do czasu wdrożenia zmian RFC 9930) dla uwierzytelniania łańcuchowego Zero-Trust.',
      keyConcepts: [
        {
          term: 'IBNS 2.0 (C3PL)',
          detail: 'Silnik polityk sterowanych zdarzeniami (`class-map type control subscriber` + `policy-map type control subscriber`) obsługujący równoległe 802.1X/MAB, wdrażanie szablonowe oraz granularną obsługę błędów i braku AAA.'
        },
        {
          term: 'Monitor Mode vs Low-Impact Mode vs Closed Mode',
          detail: 'Etapowe wdrażanie NAC: Monitor Mode (`authentication open` + polityka zezwalająca) zbiera telemetrię bez blokowania; Low-Impact Mode dodaje pre-auth ACL (tylko DHCP/DNS/AD) przed pełną autoryzacją; Closed Mode blokuje cały ruch poza EAPOL do czasu uwierzytelnienia.'
        },
        {
          term: 'EAP-TLS',
          detail: 'Wzajemne uwierzytelnianie certyfikatami wewnątrz TLS 1.2/1.3. Zarówno ISE, jak i urządzenie weryfikują certyfikaty X.509 — pełna odporność na phishing haseł i ataki na MSCHAPv2.'
        },
        {
          term: 'TEAP (Tunnel EAP — RFC 9930 / historyczny RFC 7170)',
          detail: 'Nowoczesny standard tunelowanego EAP (IETF) zastępujący wycofany EAP-FAST i hasłowy PEAP-MSCHAPv2 (którego buforowane skróty SSO NTLMv1/MSCHAPv2 są blokowane przez Windows Credential Guard). RFC 9930 (luty 2026) zastąpił RFC 7170, usunął nieużywany PAC i ujednolicił TLS 1.3 (`RFC 9427`); wspiera EAP Chaining certyfikatów maszyny i użytkownika w jednym tunelu TLS.'
        },
        {
          term: 'Critical Auth (AAA-Down)',
          detail: 'Zdarzenie awaryjne IBNS 2.0 (`aaa-available` / `authentication-failure` przy niedostępności serwerów ISE), umieszczające hosty w Critical Data/Voice VLAN, aby awaria WAN/ISE nigdy nie odcięła oddziału.'
        }
      ],
      architectureDetails: [
        'Równoległy vs sekwencyjny IBNS 2.0: wpisanie `10 authenticate using dot1x priority 10` oraz `20 authenticate using mab priority 20` w tym samym bloku `event session-started` uruchamia OBA mechanizmy naraz — eliminując 90-sekundowe czekanie na timeout EAPOL przed uwierzytelnieniem drukarek/kamer przez MAB!',
        'W środowiskach Windows 11 z włączonym Credential Guard (domyślnie na zgodnych edycjach Enterprise/Education) scenariusze SSO oraz maszynowe `PEAP-MSCHAPv2` zawodzą, gdyż Windows blokuje wysyłanie buforowanych/SSO poświadczeń NTLMv1 i MSCHAPv2 (wymuszając ręczne monity lub zrywając bezobsługowe logowanie; wyłączanie Credential Guard przez `LsaCfgFlags=0` jest niedopuszczalne). Migracja do EAP-TLS lub TEAP (zewnętrzny TLS + wewnętrzny EAP-TLS) jest standardem na lata 2026–2027.',
        'ISE 3.4 wprowadza obsługę TLS 1.3 dla TEAP, zaktualizowane szyfry FIPS, automatyzację REST API i łatanie Zero-Touch.',
        'Zawsze konfiguruj `ip radius source-interface Loopback0`, `radius-server dead-criteria time 5 tries 3` oraz `automate-tester` dla przewidywalnego wykrywania awarii PSN i przełączania.',
        'Wymagania wstępne, limity platformy i wycofanie: zweryfikuj skalę sesji IBNS 2.0 i limity szablonów C3PL na Catalyst 9200/9300/9500 (~2k–32k zależnie od SKU) przed masowym wdrożeniem; utrzymuj procedurę szybkiego przywrócenia pojedynczego portu do trybu Monitor w <10 s.'
      ],
      cliTitles: [
        'Polityka równoległego 802.1X + MAB w IBNS 2.0 (C3PL) na Catalyst 9300',
        'Weryfikacja sesji IBNS 2.0 na IOS-XE (symulowany wynik CLI)'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/15 details` potwierdza `dot1x Authc Success`, `Status: Authorized` w domenie `DATA` (`10.110.20.45`), a `show aaa servers` wskazuje stan `ALIVE` z `deadtime 15`.',
      troubleshooting: [
        {
          symptom: 'Urządzenia MAB (drukarki/telefony IP) czekają 60–90 sekund na dostęp po podłączeniu do portu',
          causes: [
            'Polityka IBNS 2.0 uruchamia 802.1X sekwencyjnie jako pierwsze (`dot1x` samo w `session-started`) i czeka 3x `tx-period` (po 30 s) przed przejściem na MAB.'
          ],
          resolution: [
            'Uruchom `dot1x` (`priority 10`) i `mab` (`priority 20`) równolegle w `event session-started`, aby MAB przeszedł w <1 s, gdy 802.1X nasłuchuje na EAPOL-Start.'
          ]
        },
        {
          symptom: 'Laptopy Windows 11 masowo odrzuca 802.1X po aktualizacji zabezpieczeń systemu OS',
          causes: [
            'Włączono Windows Credential Guard, który blokuje przekazywanie buforowanych/SSO skrótów NTLMv1 i MSCHAPv2 w starszych profilach `PEAP-MSCHAPv2`.'
          ],
          resolution: [
            'Zmigruj klientów Windows oraz ISE Allowed Protocols na EAP-TLS lub TEAP z metodą wewnętrzną EAP-TLS (certyfikaty ADCS / Intune SCEP/PKCS).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego TEAP z EAP Chaining zastępuje PEAP-MSCHAPv2 w korporacyjnych wdrożeniach Cisco ISE 3.4?',
          a: 'PEAP-MSCHAPv2 opiera się na podatnej wymianie NTLM, której buforowane skróty SSO/maszyny są blokowane przy aktywnym Windows Credential Guard (zrywając bezobsługowe logowanie lub wymuszając ręczne monity; wyłączanie Credential Guard osłabia ochronę LSA). TEAP (RFC 9930, który zastąpił historyczny RFC 7170; zweryfikuj zakres wdrożenia aktualizacji RFC 9930 w wydaniach ISE 3.4/Windows) zestawia tunel TLS (do TLS 1.3 wg RFC 9427) i weryfikuje certyfikat maszyny ORAZ użytkownika w jednej sesji.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak wdrożyć Cisco ISE w kampusie firmowym bez odcięcia użytkowników pierwszego dnia?',
          a: 'Stosuj trzyfazowe wdrożenie: (1) Monitor Mode (`no access-session closed`, otwarta reguła w ISE) do zinwentaryzowania wszystkich urządzeń i naprawy certyfikatów; (2) Low-Impact Mode (otwarty dostęp z restrykcyjnym pre-auth ACL wpuszczającym tylko DHCP/DNS/AD/ISE oraz dynamicznymi dACL po autoryzacji); (3) Closed Mode (`access-session closed`) dopiero po uzyskaniu >99% widoczności i przetestowaniu Critical Auth VLAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Migracja portu z IBNS 1.0 na IBNS 2.0 C3PL z Critical Auth',
        objectives: [
          'Skonfigurować równoległe 802.1X + MAB w IBNS 2.0, przetestować Monitor vs Closed Mode oraz zasymulować awarię ISE PSN dla uruchomienia Critical VLAN.'
        ],
        steps: [
          'Skonfiguruj serwer `RADIUS` z `automate-tester` i `aaa server radius dynamic-author` (CoA).',
          'Zbuduj `policy-map type control subscriber` z równoległym `dot1x`/`mab` oraz klasą `AAA_DOWN` aktywującą `CRITICAL_DATA_VLAN`.',
          'Zablokuj UDP 1812 do ISE i podepnij klienta testowego; sprawdź w `show access-session details`, że port trafił do VLAN 900.'
        ]
      }
    },
    'ise-profiling-dacls-sgt-coa': {
      title: 'Profilowanie urządzeń, polityki autoryzacji, dACLs, TrustSec SGTs oraz CoA',
      designBrief:
        'Budowa wielosondowego profilowania w ISE (`DHCP/RADIUS/device-sensor/HTTP`), porównanie skali dACL, lokalnych ACL i TrustSec SGT oraz diagnostyka cichych odrzuceń CoA (`RFC 5176 UDP 3799` vs domyślny `UDP 1700` w IOS-XE).',
      overview: 'Uwierzytelnianie dowodzi jedynie kto lub co się podłączyło; Autoryzacja określa, dokąd wolno się łączyć. Cisco ISE 3.4 łączy wielosondowe profilowanie punktów końcowych (Endpoint Profiling), dynamiczne Downloadable ACLs (dACLs), tagi TrustSec Security Group Tags (SGTs) oraz Change of Authorization (CoA), aby na bieżąco dostosowywać dostęp w trakcie trwania sesji.',
      keyConcepts: [
        {
          term: 'Sondy profilowania (Profiling Probes)',
          detail: 'ISE klasyfikuje urządzenia bez suplikanta (kamery, kontrola dostępu, medyczne IoT) poprzez RADIUS accounting, DHCP Option 55/60 (`ip helper-address` do PSN), CDP/LLDP przez SNMP/RADIUS, HTTP User-Agent, DNS i pxGrid.'
        },
        {
          term: 'Downloadable ACL (dACL)',
          detail: 'Przypisana do użytkownika/urządzenia lista ACL IPv4/IPv6 pobierana dynamicznie z ISE podczas RADIUS Access-Accept (`Cisco-AVPair = ip:inacl#1=...`) i egzekwowana sprzętowo w TCAM portu dostępowego.'
        },
        {
          term: 'TrustSec SGT oraz SGACL',
          detail: 'Zastępuje kłopotliwe listy ACL oparte na IP 16-bitowym tagiem Security Group Tag (np. SGT 10 = Employees, SGT 20 = Cameras, SGT 30 = DC-Apps) przenoszonym w ramce przez CMD (Cisco MetaData) lub VXLAN-GPO albo przez SXP. Polityki egzekwuje macierz SGACL przy wyjściu.'
        },
        {
          term: 'CoA (Change of Authorization — RFC 5176)',
          detail: 'Dynamiczny komunikat z ISE PSN do przełącznika (standard **RFC 5176 — UDP 3799**, natomiast **domyślny port w Cisco IOS-XE to UDP 1700**, o ile nie zmieniono `port 3799`) modyfikujący aktywną sesję: `CoA-Reauthenticate`, `CoA-Port-Bounce` (wymuszenie DHCP przy zmianie VLAN!) lub `CoA-Terminate`.'
        },
        {
          term: 'IP Device Tracking (SISF)',
          detail: 'Nowoczesna `device-tracking policy` (Switch Integrated Security Features) monitoruje ARP/ND/DHCP, aby przełącznik Catalyst znał adres IP hosta na potrzeby dACL i rozliczania RADIUS.'
        }
      ],
      architectureDetails: [
        'dACL vs Named ACL vs SGT: dACL są wygodne do centralnego zarządzania w ISE, lecz każdy unikalny dACL zajmuje wpisy TCAM na przełączniku dostępowym. Named ACL leżą lokalnie na przełącznikach (niskie zużycie TCAM, szybsze uwierzytelnianie). TrustSec SGT najlepiej skaluje się w dużych firmach, uniezależniając polityki od adresacji IP.',
        'Dlaczego CoA Port-Bounce jest kluczowe: gdy urządzenie trafia najpierw jako `Unknown` MAB (kwarantanna VLAN 99), a 5 sekund później zostaje sprofilowane przez DHCP Option 55 jako `Axis-Camera` (VLAN 200), zwykły `CoA-Reauth` przeniesie port do VLAN 200 — ale kamera nie odświeży IP przed wygaśnięciem dzierżawy DHCP! `CoA-Port-Bounce` rozłącza link na ~1 s, wymuszając natychmiastowy DHCP Discover w VLAN 200.',
        'Uwaga na stare `ip device tracking`: na Catalyst 9000 IOS-XE zawsze stosuj nowoczesną `device-tracking policy` podpinaną do portów/VLAN-ów z `tracking enable` i `security-level glean` (unikając starych globalnych sond IPDT powodujących w Windows fałszywe konflikty IP!).',
        'Limity platformy i wycofanie: setki unikalnych dACL szybko zapełniają Security ACL TCAM na Catalyst 9200/9300 (kontroluj przez `show platform hardware fed switch active fwd-asic resource tcam utilization`); na zaporach otwórz oba porty CoA (`UDP 1700` oraz `3799`) i wyłącz Port-Bounce dla krytycznych telefonów VoIP/OT.'
      ],
      cliTitles: [
        'SISF Device-Tracking, TrustSec i weryfikacja CoA na Catalyst 9000 (symulowany wynik)'
      ],
      expected:
        'Simulated evidence: `show ip access-lists dynamic` potwierdza instalację indywidualnego dACL w TCAM (`xACSACLx-IP-...`), a `show aaa dynamic-author statistics` wykazuje `CoA requests received: 14, NAKs sent: 0`.',
      troubleshooting: [
        {
          symptom: 'Host dopasował regułę Profiling w ISE i otrzymał nowy VLAN przez CoA, ale zachował stary adres IP i nie ma ruchu',
          causes: [
            'Profil autoryzacji ISE wysłał `CoA-Reauthenticate` zamiast `CoA-Port-Bounce`, więc system urządzenia nie wykrył spadku łącza i nie wysłał nowego żądania DHCP.'
          ],
          resolution: [
            'Ustaw typ CoA profilowania w ISE (`Administration > System > Settings > Profiling > CoA Type`) na `Port Bounce` dla przewodowych zmian VLAN, albo utrzymuj jeden VLAN z ograniczeniami dACL/SGT.'
          ]
        },
        {
          symptom: 'ISE wysyła `CoA-Reauth`, ale przełącznik Catalyst odrzuca go (`NAK`) lub ignoruje',
          causes: [
            'Brak `aaa server radius dynamic-author` z pasującym IP/kluczem PSN lub asymetryczny routing powodujący odbiór CoA na innym interfejsie niż `ip radius source-interface`.'
          ],
          resolution: [
            'Sprawdź liczniki odrzuceń/NAK przez `show aaa dynamic-author statistics`.',
            'Zweryfikuj zgodność IP PSN i wspólnego klucza w `aaa server radius dynamic-author` z wpisem NAD w ISE oraz ruch UDP 1700 na firewallach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego TrustSec SGT skaluje się znacznie lepiej niż Downloadable ACLs (dACLs) w dużych sieciach korporacyjnych?',
          a: 'dACL bazują na adresach IP i są aplikowane na wejściu każdego portu; utrzymywanie tysięcy reguł IP na przełącznikach i firewallach wyczerpuje TCAM i wymaga zmian przy każdej przebudowie podsieci. TrustSec przypisuje na wejściu abstrakcyjny 16-bitowy tag SGT zależny od roli i egzekwuje zwięzłe reguły `source-SGT -> destination-SGT` SGACL sprzętowo (lub przez SXP/VXLAN-GPO) całkowicie niezależnie od adresacji IP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dynamiczne pobieranie dACL i weryfikacja CoA Port-Bounce',
        objectives: [
          'Potwierdzić załadowanie dACL do TCAM Catalysta oraz zweryfikować statystyki UDP 1700 CoA.'
        ],
        steps: [
          'Podepnij `DT_ACCESS_POLICY` na porcie dostępowym i uwierzytelnij hosta profilem ISE zawierającym dACL (`PERMIT-WEB-ONLY`).',
          'Sprawdź `show access-session interface ... details` oraz `show ip access-lists dynamic`, aby zobaczyć powiązaną listę `xACSACLx-IP-...`.',
          'Wyzwól CoA z ISE Live Logs i zweryfikuj `show aaa dynamic-author statistics`.'
        ]
      }
    },
    'ise-tacacs-rbac-clearpass': {
      title: 'Administracja urządzeniami TACACS+, RBAC oraz Cisco ISE vs Aruba ClearPass',
      designBrief:
        'Wdrożenie szyfrowanego TCP/49 TACACS+ z autoryzacją każdej komendy i lokalnym awaryjnym powrotem konsoli na IOS-XE 17.15 oraz porównanie architektoniczne Cisco ISE 3.4 vs HPE Aruba ClearPass 6.12.',
      overview: 'Zabezpieczenie dostępu CLI/API do infrastruktury wymaga scentralizowanego TACACS+ z drobiazgową autoryzacją komend i rozliczaniem — a nie współdzielonych haseł `enable`. Ponadto starsi inżynierowie często projektują lub migrują między Cisco ISE a HPE Aruba ClearPass, co wymaga znajomości ich dokładnych różnic technicznych.',
      keyConcepts: [
        {
          term: 'TACACS+ (TCP 49) vs RADIUS (UDP 1812/1813 / RadSec 2083)',
          detail: 'Klasyczny TACACS+ (RFC 8907) działa na TCP 49, pozostawia 12-bajtowy jawny nagłówek, stosuje obfuskację ciała MD5 XOR (nie prawdziwe szyfrowanie kryptograficzne; RFC 9887 wprowadza TACACS+ over TLS 1.3) oraz rozdziela AuthN, autoryzację per polecenie i Acct dla Device Admin. Klasyczny UDP RADIUS chroni `User-Password` (`Attr 2`, RFC 2865) / `Tunnel-Password` (`Attr 69`, RFC 2868), gwarantuje integralność przez `Message-Authenticator` (`Attr 80`, RFC 3579) i szyfruje dane wewnętrzne w TLS przy EAP-TLS/PEAP/TEAP, natomiast pełną poufność pakietu daje `RadSec` (`RFC 6614` TLS / `RFC 7360` DTLS na porcie `2083`).'
        },
        {
          term: 'Shell Profile i Command Sets',
          detail: 'W centrum Device Admin ISE Shell Profile nadaje poziom uprawnień (`priv-lvl=15` lub w NX-OS `shell:roles="network-admin"`), a Command Sets zezwalają/blokują konkretne komendy CLI przez regex (np. zezwól na `show`, zabroń `configure terminal`).'
        },
        {
          term: 'Bezpieczny fallback AAA (`if-authenticated` / `local`)',
          detail: 'Zawsze umieszczaj `local` jako ostatnią metodę rezerwową na listach AAA (oraz awaryjny dostęp na `line console 0`), aby awaria ISE/TACACS nigdy nie zablokowała administratorom dostępu w trakcie incydentu.'
        }
      ],
      architectureDetails: [
        'Role (persony) ISE 3.4: PAN (Policy Administration Node — Active/Standby DB konfiguracji), MnT (Monitoring & Troubleshooting — logi/UI CoA), PSN (Policy Service Node — obsługa RADIUS/TACACS+/Profiling) oraz pxGrid (wymiana kontekstu z firewallami/SIEM).',
        'Pamiętaj o `aaa authorization config-commands`: bez tego polecenia na IOS-XE `aaa authorization commands 15` weryfikuje tylko komendy trybu Exec (np. `configure terminal`), pomijając podkomendy wewnątrz `interface` czy `router bgp`!',
        'Zawsze ustawiaj `ip tacacs source-interface Loopback0` i włączaj `single-connection` na nowoczesnym IOS-XE 17.x + ISE 3.4, aby używać jednego trwałego gniazda TCP 49 dla całej sesji zamiast otwierania osobnego TCP przy każdym wysłanym poleceniu CLI (pojedyncze znaki wędrują wewnątrz sesji SSH). Pamiętaj, że RFC 8907 używa 12-bajtowego jawnego nagłówka i obfuskacji MD5, a Management VRF zapewnia jedynie izolację routingu, a nie poufność ładunku — chroń ruch przez IPsec lub TACACS+ over TLS (`RFC 9887`, TCP 300).',
        'Ostrzeżenie o ryzyku i wycofanie: nigdy nie umieszczaj TACACS+ przed `local` w `CONSOLE_AUTH` i zawsze testuj nowe profile Shell/Command Sets w osobnej sesji SSH, pozostawiając pierwszą autoryzowaną konsolę aktywną.'
      ],
      cliTitles: [
        'IOS-XE 17.15 TACACS+ Device Admin z autoryzacją każdej komendy i fallbackiem lokalnym (symulacja)'
      ],
      expected:
        'Simulated evidence: `show tacacs` potwierdza utrzymane połączenie `Single-Connection Open` na `TCP/49`, a ISE Device Admin Live Logs rejestrują każde dozwolone i zablokowane polecenie CLI.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 vs HPE Aruba ClearPass 6.12 (porównanie platform NAC)',
        headers: ['Kryterium', 'Cisco ISE 3.4', 'HPE Aruba ClearPass (CPPM 6.12)'],
        rows: [
          ['Architektura klastra', 'Dedykowane persony: PAN (2), MnT (2), PSN (do 50), pxGrid', 'Publisher + Subscribers (jednorodne węzły polityk + Insight)'],
          ['Model licencjonowania', 'Terminowe Essentials / Advantage / Premier (na punkt) + dodatek Device Admin', 'Access (wieczyste/subskrypcyjne na punkt) + OnGuard/Onboard/TACACS+ w cenie Access'],
          ['Wsparcie wielowendorowe', 'Silne wsparcie standardu RADIUS; najgłębsze funkcje (dACL/TrustSec/IBNS 2.0) pod Cisco', 'Niezależny od dostawcy; bogate wbudowane słowniki/CoA/DUR dla Cisco, Aruba, Juniper, Arista'],
          ['EAP Chaining / TEAP', 'Natywny TEAP (ISE 3.4 opiera się na RFC 7170 + RFC 9427 TLS 1.3; RFC 9930 zastąpił 7170 w 2026 r.)', 'Natywny TEAP (6.11+) + agent ClearPass OnGuard (stały lub jednorazowy)'],
          ['Mikrosegmentacja', 'Głębokie TrustSec SGT, macierze SGACL, natywna integracja SD-Access / Catalyst Center', 'Downloadable User Roles (DUR) dla AOS-CX/AOS-10, dynamiczne VLAN/ACL, kontekst dla firewalli'],
          ['Device Admin (TACACS+)', 'Wbudowany Work Center (wymaga licencji Device Admin); szczegółowe Shell/Command sets', 'Wbudowana usługa TACACS+ (zawarta bez osobnej licencji Device Admin w obecnych pakietach)'],
          ['Automatyzacja i kontekst', 'pxGrid 2.0, OpenAPI REST API, Ansible `cisco.ise`, chmura AWS/Azure/OCI', 'REST API, Extension Store (Slack/ServiceNow/CrowdStrike), ClearPass Policy Manager API'],
          ['Najlepsze dopasowanie', 'Środowiska Cisco Catalyst/Nexus/SD-Access/Firepower wymagające SGT od końca do końca', 'Heterogeniczne sieci wielowendorowe (Aruba + Cisco + Juniper) ceniące szybkie wdrożenie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Administratorzy są blokowani na VTY SSH komunikatem "Authorization failed" mimo poprawnego hasła',
          causes: [
            'Uwierzytelnianie TACACS+ w ISE powiodło się, ale `Authorization` zawiodło przez brak pasującego Shell Profile (`priv-lvl=15`), lub brak `if-authenticated` podczas niedostępności TACACS.'
          ],
          resolution: [
            'Sprawdź ISE Device Admin Live Logs pod kątem trafionej reguły autoryzacji i potwierdź zaznaczenie `Default Privilege = 15` w Shell Profile.',
            'Połącz się przez Console (`CONSOLE_AUTH` używa `local` jako pierwszego), jeśli żaden serwer TACACS nie odpowiada.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie sieciowi stosują TACACS+ zamiast RADIUS do zarządzania CLI routerów i przełączników?',
          a: 'RADIUS łączy uwierzytelnianie z autoryzacją i nie posiada standardowej autoryzacji pojedynczych komend CLI, a klasyczny UDP RADIUS ukrywa jedynie `User-Password`/`Tunnel-Password` (ze wsparciem integralności `Message-Authenticator` i opcjonalnym szyfrowaniem w `RadSec` RFC 6614/7360). TACACS+ działa na TCP 49 i rozdziela AuthN, AuthZ per komenda oraz Acct — przy czym ze względu na 12-bajtowy jawny nagłówek i obfuskację MD5 XOR z RFC 8907 wymaga zaufanej sieci zarządzającej/IPsec lub przejścia na TLS 1.3 (`RFC 9887`).',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy rekomendujesz Aruba ClearPass zamiast Cisco ISE (lub odwrotnie) w nowym projekcie?',
          a: 'Wybierz Cisco ISE, gdy infrastruktura jest w większości oparta na Cisco (Catalyst 9000, SD-Access, Firepower/Secure Firewall) i wymaga mikrosegmentacji TrustSec SGT, integracji pxGrid oraz orkiestracji Catalyst Center. Wybierz Aruba ClearPass w mocno wielowendorowych kampusach, gdzie prostota uniwersalnych szablonów CoA/DUR oraz zawarty w cenie TACACS+ obniżają koszt i złożoność operacyjną.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie wielopoziomowego RBAC (NetOps Read-Only vs Admin) przez TACACS+',
        objectives: [
          'Skonfigurować autoryzację pojedynczych komend TACACS+ na IOS-XE i zweryfikować ograniczenie do `show` wobec pełnego `conf t`.'
        ],
        steps: [
          'Skonfiguruj `TACACS_GRP` z `single-connection`, `aaa authorization config-commands` i zabezpieczeniem `CONSOLE_AUTH local`.',
          'W Device Admin na ISE utwórz dwa Command Sets (`READ_ONLY_CMDS` zezwalający tylko na `show`; `FULL_ADMIN_CMDS` zezwalający na wszystko prócz niezatwierdzonego `reload`).',
          'Zaloguj się przez SSH na oba konta i sprawdź, czy `READ_ONLY` otrzymuje `% Command authorization failed.` przy `configure terminal`, a ISE Live Logs rejestrują każdą komendę.'
        ]
      }
    },
    'netconf-restconf-gnmi-mdt': {
      title: 'Modele YANG NETCONF/RESTCONF oraz telemetria strumieniowa gRPC/gNMI (MDT)',
      overview: 'Tradycyjne odpytywanie SNMPv3 obciąża CPU przełączników i gubi milisekundowe skoki strat pomiędzy 5-minutowymi interwałami. IOS-XE 17.15 natywnie udostępnia strukturalne modele YANG (OpenConfig, IETF i Cisco-IOS-XE) przez NETCONF/RESTCONF do transakcyjnej automatyzacji konfiguracji oraz strumieniuje stan operacyjny w czasie rzeczywistym przez gRPC/gNMI Model-Driven Telemetry (MDT).',
      keyConcepts: [
        {
          term: 'Modele danych YANG (Native vs OpenConfig vs IETF)',
          detail: 'Język schematów (RFC 7950) opisujący drzewa konfiguracyjne (`rw`) i stanu (`ro`). `Cisco-IOS-XE-native` odwzorowuje funkcje IOS-XE 1:1; `openconfig-*` dostarcza neutralnych modeli między Cisco/Arista/Juniper.'
        },
        {
          term: 'NETCONF (RFC 6241 — TCP 830)',
          detail: 'Protokół RPC nad XML/SSH z magazynami running/candidate, jawną blokadą (`lock`), walidacją (`validate`), atomowym `commit` oraz automatycznym wycofaniem `confirmed-commit` — idealny do bezawaryjnych potoków automatyzacji.'
        },
        {
          term: 'RESTCONF (RFC 8040 — HTTPS 443)',
          detail: 'Bezstanowy interfejs HTTP/JSON RESTful mapujący ścieżki YANG na adresy URL (`/restconf/data/...`). Wygodny dla skryptów Python `requests` lub curl, choć pozbawiony wielourządzeniowych transakcji candidate-commit.'
        },
        {
          term: 'Model-Driven Telemetry (MDT) — Dial-Out vs Dial-In',
          detail: 'Dial-Out (`telemetry ietf subscription`): przełącznik wypycha dane YANG przez gRPC/TCP (`kvGPB`/`GPB`) do kolektorów Telegraf/TIG. Dial-In (gNMI TCP 9339/57400): kolektor łączy się z przełącznikiem i wywołuje `Get`, `Set` lub `Subscribe` (`sample` albo zdarzeniowy `on-change`).'
        }
      ],
      architectureDetails: [
        'Zawsze łącz w `telemetry ietf subscription` strumienie `on-change` dla krytycznych zmian stanu (spadek sąsiada BGP, zmiana oper-status portu, odpięcie członka stosu) oraz `periodic` (np. co 10–30 s `cadence`) dla liczników interfejsów i CPU/RAM.',
        'Na Catalyst 9000 z IOS-XE 17.15 włączenie `gnxi` + `gnxi secure-init` uruchamia serwer gNMI/gNOI na szyfrowanym porcie TLS 9339 (w produkcji wymagany certyfikat Trustpoint/PKI).',
        'Unikaj odpytywania ogromnych poddrzew jak `Cisco-IOS-XE-interfaces-oper` co 1 sekundę na 48+ portach bez filtrowania — stosuj precyzyjne filtry XPath (np. `/interfaces-ios-xe-oper:interfaces/interface/statistics`), utrzymując narzut `pubd`/`confd` poniżej 2% CPU.'
      ],
      cliTitles: [
        'Konfiguracja NETCONF, RESTCONF, gNMI oraz MDT Dial-Out w IOS-XE 17.15'
      ],
      comparisonTable: {
        title: 'Porównanie protokołów zarządzania siecią i telemetrii',
        headers: ['Protokół', 'Transport i kodowanie', 'Magazyn / Rollback', 'Główne zastosowanie'],
        rows: [
          ['SNMPv3', 'UDP 161/162 · ASN.1 BER MIB', 'Brak (bezstanowy set/get)', 'Starszy polling; wolny w skali, słabe możliwości konfiguracyjne'],
          ['NETCONF', 'SSH TCP 830 · XML (YANG)', 'Candidate / Running / Confirmed-Commit', 'Produkcyjna automatyzacja IaC (Ansible, Nornir, Terraform)'],
          ['RESTCONF', 'HTTPS TCP 443 · JSON/XML (YANG)', 'Tylko Running (bezstanowe HTTP)', 'Lekkie skrypty API, testy stanu CI/CD, Webhooki'],
          ['gNMI / MDT', 'HTTP/2 gRPC · Protobuf (GPB) / JSON', 'gNMI Set/Get/Subscribe', 'Subsekundowa obserwowalność strumieniowa (`on-change` + periodic)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Subskrypcja MDT pozostaje w stanie `Invalid` lub `Disconnected` w `show telemetry ietf subscription all`',
          causes: [
            'Błędna składnia XPath (musi dokładnie odpowiadać prefiksowi/przestrzeni nazw modułu YANG dla danego wydania IOS-XE 17.15).',
            'Żądanie trybu `on-change` na liczniku wspierającym wyłącznie próbkowanie `periodic`.'
          ],
          resolution: [
            'Zweryfikuj dokładny XPath ze schematem YANG urządzenia (`netconf-yang` lub `yang-suite`) i sprawdź pole `Notes` w `show telemetry ietf subscription <id> detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego gNMI / Model-Driven Telemetry likwiduje ślepe plamy mikro-skoków w porównaniu z odpytywaniem SNMPv3?',
          a: 'SNMP odpytuje płaskie tablice OID co 300 sekund, obciążając CPU i uśredniając 50-milisekundowe zrzuty kolejek lub błyskawiczne flapy BGP. MDT strumieniuje ustrukturyzowane metryki YANG co 1–10 sekund i używa zdarzeniowych powiadomień `on-change` po HTTP/2 gRPC, zapewniając natychmiastową precyzję alarmów przy minimalnym narzucie na płaszczyznę sterowania.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Strumieniowanie interfejsów IOS-XE i stanu BGP przez gRPC/gNMI',
        objectives: [
          'Włączyć `netconf-yang`, `restconf`, `gnxi` i strumieniować subskrypcje `yang-push` do lokalnego kolektora Telegraf/gnmic.'
        ],
        steps: [
          'Włącz `netconf-yang` i `restconf`; wykonaj zapytanie RESTCONF GET na `/restconf/data/Cisco-IOS-XE-native:native/hostname` przez curl.',
          'Skonfiguruj subskrypcję MDT 101 (`periodic 1000` dla statystyk interfejsów) oraz 102 (`on-change` dla stanu sąsiadów BGP).',
          'Wyłącz sąsiada BGP i zaobserwuj subsekundowy komunikat `on-change` gRPC w `show telemetry internal connection` oraz logach kolektora.'
        ]
      }
    },
    'catalyst-center-epc-packet-trace': {
      title: 'Catalyst Center Assurance, Embedded Packet Capture (EPC) i IOS-XE Packet-Trace',
      designBrief: 'Połącz telemetrię Catalyst Center 2.3.7.x Assurance, Path Trace oraz kontekst SWIM z lokalnymi licznikami EPC/FED na Catalyst 9000 i QFP Packet-Trace na Catalyst 8000 w celu izolacji cichych strat wewnątrz układów ASIC.',
      overview: 'Starszy inżynier nie może czekać, aż ktoś pojedzie do oddziału z laptopem z Wiresharkiem i tapem SPAN. Połączenie Catalyst Center Assurance/SWIM z wbudowanym w IOS-XE Embedded Packet Capture (EPC) oraz diagnostyką płaszczyzny danych Packet-Trace/FED pozwala zlokalizować odrzucenia pakietów bezpośrednio wewnątrz układu ASIC przełącznika lub routera.',
      keyConcepts: [
        {
          term: 'Catalyst Center Assurance i AI Analytics',
          detail: 'Zbiera Streaming Telemetry, NetFlow, Syslog oraz kontekst ISE pxGrid do wyliczania Client/Network Health Scores, Intelligent Capture (iCAP) dla ramek Wi-Fi i automatycznej analizy przyczyn Root Cause awarii DHCP/DNS/RADIUS.'
        },
        {
          term: 'SWIM (Software Image Management)',
          detail: 'Silnik zarządzania cyklem życia oprogramowania w Catalyst Center do oznaczania Golden Image, pre-checków, dystrybucji oraz aktywacji ISSU/xFSU na setkach przełączników i kontrolerów WLC.'
        },
        {
          term: 'Embedded Packet Capture (EPC)',
          detail: 'Wbudowane przechwytywanie pakietów zgodne z Wireshark (`monitor capture`) w IOS-XE na Catalyst 9000 i Catalyst 8000 — rejestruje ruch tranzytowy data plane oraz control plane CPU prosto do bufora RAM lub pliku `.pcap` we `flash:`.'
        },
        {
          term: 'Packet-Trace (QFP) vs diagnostyka FED Punt',
          detail: 'Na Catalyst 8000/ASR1000 (ścieżka danych QFP) `debug platform packet-trace` wskazuje dokładną funkcję (NAT, ACL, IPsec, ZBFW), która odrzuciła pakiet. Na Catalyst 9000 (UADP ASIC / FED) `show platform software fed switch active punt cause` pokazuje, dlaczego pakiety trafiają na CPU lub są zrzucane.'
        }
      ],
      architectureDetails: [
        'Dobra praktyka EPC na Catalyst 9000: ZAWSZE podpinaj wąską `access-list` (lub `match ipv4 ...`) i ograniczaj `buffer size` (np. 10–50 MB) + `limit duration 60`, aby przechwytywanie na mocno obciążonych łączach 10G/25G nie wyczerpało pamięci DRAM ani nie zalało ścieżki punt do CPU!',
        'Control-Plane EPC: użycie `control-plane` zamiast interfejsu przechwytuje pakiety kierowane do CPU przełącznika (STP BPDU, LACP, OSPF, ARP, RADIUS) — bezcenne, gdy porty fizyczne wyglądają czysto, ale padają protokoły sterujące.',
        'Sprzętowe liczniki odrzuceń UADP na Catalyst 9000: gdy EPC widzi pakiet wchodzący na interfejs, lecz niewychodzący na zewnątrz, sprawdź `show platform hardware fed switch active qos queue stats` (zrzuty przepełnionych kolejek) oraz `show platform software fed switch active drop` / `punt cause summary`.'
      ],
      cliTitles: [
        'IOS-XE 17.15 Embedded Packet Capture (EPC) i C8000 Packet-Trace'
      ],
      troubleshooting: [
        {
          symptom: 'Obciążenie CPU przełącznika skacze do 95% (`FED Punject` / `IOSd`) przy normalnym ruchu',
          causes: [
            'Pętle routingu z wygasającym TTL=1, burze nieznanego multicastu/ARP gleaning lub źle skonfigurowany EPC bez filtra ACL podnoszący gigabity ruchu tranzytowego do CPU.'
          ],
          resolution: [
            'Natychmiast sprawdź `show platform software fed switch active punt cause summary` i posortuj po przyroście pakietów, aby wskazać przyczynę punt (np. `RP<->Q` ARP, L2 control, TTL expired).',
            'Zastosuj Control Plane Policing (`CoPP` / `system cpp`) lub usuń źródło pętli/burzy glean.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przy diagnozowaniu cichej utraty pakietów na routerze Catalyst 8300 SD-WAN polecenie `debug platform packet-trace` przewyższa zwykłe `debug ip packet`?',
          a: '`debug ip packet` widzi wyłącznie pakiety kierowane do CPU IOSd i potrafi zawiesić router produkcyjny pod obciążeniem; większość ruchu tranzytowego idzie przez płaszczyznę danych QFP. `debug platform packet-trace` z `debug platform condition` działa bezpiecznie bezpośrednio w QFP tylko dla wyfiltrowanej piątki (5-tuple), pokazując każdy przechodzony moduł FIA (NAT, SD-WAN IPsec, ACL, ZBFW) oraz dokładny kod powodu odrzucenia.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przechwycenie i eksport pliku .pcap przez IOS-XE EPC oraz śledzenie QFP',
        objectives: [
          'Przechwycić odfiltrowany ruch dwukierunkowy na Catalyst 9000 bez zewnętrznego laptopa i zbadać liczniki odrzuceń QFP/FED.'
        ],
        steps: [
          'Utwórz `CAP_FILTER` dla konkretnej pary hostów testowych i skonfiguruj `monitor capture MY_CAP` z buforem 10 MB i limitem 30 s.',
          'Uruchom przechwytywanie, wygeneruj ruch HTTP/ICMP, zatrzymaj je i wyeksportuj `flash:issue_cap.pcap` przez SCP/TFTP do Wiresharka.',
          'Wykonaj `no monitor capture MY_CAP`, aby czysto usunąć punkt przechwytywania.'
        ]
      }
    },
    'cisco-cef-cam-tcam-paths': {
      title: 'Ścieżki przełączania Cisco: Control vs Data Plane, CAM/TCAM i CEF (FIB oraz Adjacency)',
      overview: 'Gdy zawodzi sprzętowe przekazywanie pakietów lub przełącznik wyczerpuje pamięć TCAM, samo sprawdzenie konfiguracji CLI nigdy nie wskaże przyczyny źródłowej. Inżynierowie Principal śledzą pakiety przez płaszczyzny Control, Data i Management, rozróżniają Process, Fast i topologiczny CEF switching, dekodują wyszukiwanie CAM/TCAM Value-Mask-Result (VMR) oraz diagnozują stany CEF FIB/Adjacency i polaryzację równoważenia obciążenia.',
      keyConcepts: [
        {
          term: 'Control vs Data vs Management Plane',
          detail: 'Control Plane (CPU/Route Processor: OSPF, BGP, EIGRP, STP, ARP) buduje tablice RIB/ARP i programuje tablice sprzętowe. Data Plane (ASIC/QFP/UADP) przesyła ruch tranzytowy z szybkością linii. Management Plane (SSH, NETCONF, gNMI, SNMP) obsługuje telemetrię i ruch sterujący kierowany do CPU.'
        },
        {
          term: 'Process vs Fast vs CEF Switching',
          detail: 'Process switching analizuje każdy pakiet w CPU (najwolniejszy, pełne przeszukanie RIB). Fast switching buforuje pierwszy pakiet przepływu w route cache (`ip route-cache`). CEF (Cisco Express Forwarding) z wyprzedzeniem buduje sprzętowe tablice FIB + Adjacency z RIB/ARP, dzięki czemu nawet pierwszy pakiet przełączany jest sprzętowo.'
        },
        {
          term: 'CAM vs TCAM (VMR: Value, Mask, Result)',
          detail: 'CAM (Content Addressable Memory) wykonuje dokładne binarne dopasowanie `0/1` dla mapowań L2 MAC->port->VLAN (`show mac address-table`). TCAM (Ternary CAM) dodaje trzeci stan `X` (dowolny) do dopasowania masek w jednym cyklu zegara dla ACL, klasyfikacji QoS, PBR i L3 longest-prefix match.'
        },
        {
          term: 'Stany tablic CEF FIB i Adjacency',
          detail: 'FIB odzwierciedla RIB dla L3 next-hopów; Adjacency Table przechowuje gotowe nagłówki L2 z ARP/ND. Specjalne wpisy: `Glean` (podsieć podłączona jeszcze bez ARP — kieruje pakiet do CPU, aby wysłać ARP), `Punt` (wymaga obsługi CPU), `Drop`/`Discard`/`Null` (blackhole/ACL/Null0).'
        },
        {
          term: 'Polaryzacja CEF (CEF Polarization)',
          detail: 'Gdy wiele równokosztowych przeskoków L3 ECMP na dwóch warstwach przełączników haszuje ruch przy użyciu identycznych pól 5-tuple i ziarna (seed), każdy kolejny przeskok wybiera ten sam indeks łącza — pozostawiając równoległe ścieżki ECMP całkowicie puste.'
        }
      ],
      architectureDetails: [
        'Pułapka rozbieżności starzenia CAM i ARP: domyślny czas starzenia CAM wynosi `300` sekund (5 min), podczas gdy domyślny timeout ARP w Cisco to `14 400` sekund (4 godziny). Ruch jednokierunkowy (np. UDP Syslog lub NetFlow) bez ramek powrotnych wygasa z tablicy CAM po 5 minutach, gdy ARP pozostaje ważny przez 4 godziny — zamieniając ruch unicast w ciągłe Unknown Unicast Flooding w całym VLAN-ie do czasu dostrojenia `mac address-table aging-time` lub powrotu ruchu.',
        'Awaria przy przepełnieniu CAM: w przeciwieństwie do routingu IP, adresów MAC L2 nie można sumaryzować. Gdy tablica CAM się przepełni (atak MAC flooding lub zbyt duża płaska sieć L2), przełącznik zachowuje się jak hub i zalewa cały ruch unknown unicast po domenie rozgłoszeniowej.',
        'Wyczerpanie TCAM i szablony SDM: każdy Catalyst 9000 dzieli skończoną pamięć TCAM między Security ACL, QoS, Routing (FIB) i SGT/EVPN poprzez szablony `sdm prefer` (wymaga restartu). Rozbudowane ACL z wieloma zakresami portów TCP (`gt`/`lt`/`range`) zużywają rejestry LOU i wpisy TCAM; po zapełnieniu TCAM IOS-XE kieruje ruch do CPU (`FED punt`) lub przełącza programowo.',
        'Nowoczesny IOS-XE Catalyst 9000 wymusza CEF na stałe w układach UADP ASIC (`ip cef` nie można wyłączyć w sprzętowej ścieżce danych na C9K, w przeciwieństwie do routerów programowych/IOL, gdzie `no ip route-cache cef` włącza Process/Fast switching do diagnostyki).',
        'Eliminacja polaryzacji CEF: IOS-XE stosuje `ip cef load-sharing algorithm universal` (generuje unikalny per-router hash seed) lub `include-ports source destination`, aby kolejne warstwy ECMP obliczały różne indeksy.'
      ],
      cliTitles: [
        'Weryfikacja CEF, Adjacency, CAM/TCAM oraz sprzętowego UADP w IOS-XE'
      ],
      comparisonTable: {
        title: 'Porównanie mechanizmów przełączania i pamięci wyszukiwania Cisco',
        headers: ['Mechanizm / Pamięć', 'Klucz wyszukiwania i sprzęt', 'Obciążenie CPU', 'Zachowanie i tryb awarii'],
        rows: [
          ['Process Switching', 'Pełne przeszukanie RIB + ARP na CPU dla każdego pakietu', 'Krytyczne (nasyca CPU)', 'Ostateczność dla funkcji spoza CEF; wysoki jitter i straty'],
          ['Fast Switching', 'Pierwszy pakiet do CPU; przepływ w cache programowym', 'Umiarkowane (pierwszy pakiet)', 'Starsze unieważnianie cache przy zmianach topologii'],
          ['CEF (FIB + Adjacency)', 'Zbudowany z góry sprzętowy FIB + nagłówek L2', 'Prawie zerowe (line rate)', 'Domyślna ścieżka sprzętowa; `Glean` kieruje brakujące ARP do CPU'],
          ['CAM Table', 'Dokładny `0/1` MAC + VLAN -> port wyjściowy', 'Zerowe (ASIC)', 'Starzenie 300 s vs 4 h ARP; zalewa VLAN po przepełnieniu'],
          ['TCAM Table', 'Trójstanowy `0/1/X` VMR (ACL, QoS, PBR, LPM)', 'Zerowe do zapełnienia', 'Równoległe dopasowanie w 1 cyklu; przepełnienie kieruje do CPU (`FED`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Obciążenie CPU przełącznika osiąga 90%+, a `show platform software fed switch active punt cause summary` pokazuje masowe `Glean` lub `ACL` punts',
          causes: [
            'Skanowanie/ruch robaków trafiający w nieprzydzielone adresy IP w dużej podsieci `/16` na SVI wyzwala tysiące wpisów `Glean` do CPU w celu rozwiązania ARP.',
            'Region TCAM ACL lub Routing został wyczerpany (`100%` w `tcam utilization`), zmuszając niedopasowane przepływy do obsługi programowej.'
          ],
          resolution: [
            'Sprawdź zajętość TCAM przez `show platform hardware fed switch active fwd-asic resource tcam utilization`; skonsoliduj ACL używając `object-group` lub zmień profil `sdm prefer`.',
            'Ogranicz szybkość `Glean` ARP przez CoPP (`system cpp`) i unikaj zbyt dużych podłączonych SVI `/16` na routerach rdzeniowych.'
          ]
        },
        {
          symptom: 'Połowa 4-łączowej wiązki L3 ECMP spine-leaf przenosi 0% ruchu, podczas gdy dwa łącza się nasycają',
          causes: [
            'Polaryzacja CEF: routery górnej i dolnej warstwy używają identycznego algorytmu haszowania oraz ziarna, kierując przepływy w te same przedziały.'
          ],
          resolution: [
            'Skonfiguruj `ip cef load-sharing algorithm include-ports source destination` (lub `universal`) i zweryfikuj wybór ścieżki za pomocą `show ip cef exact-route <src> <dst>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź, co dzieje się wewnątrz CEF, gdy Catalyst 9500 odbiera pierwszy pakiet dla bezpośrednio podłączonego hosta, którego ARP nie został jeszcze rozwiązany.',
          a: 'Wpis FIB dla podłączonej podsieci `/24` wskazuje na sąsiedztwo `Glean` zamiast gotowego nagłówka L2. Ponieważ nie istnieje jeszcze przepisanie MAC, sprzęt kieruje pakiet do CPU (`Glean` punt), co wyzwala wysłanie ARP Request na danym SVI (z limitem CoPP). Po otrzymaniu ARP Reply CPU uzupełnia cache ARP i programuje pełny wpis Adjacency w układzie ASIC, aby kolejne pakiety szły z prędkością linii.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego 300-sekundowy timer starzenia CAM w połączeniu z 4-godzinnym timeoutem ARP powoduje ciche zalewanie ruchem w Data Center?',
          a: 'W przypadku ruchu jednokierunkowego (jak UDP Syslog, eksport NetFlow czy asymetryczne ścieżki przez firewall) przełącznik uczy się MAC serwera tylko wtedy, gdy ten wyśle pakiet lub odpowiedź ARP. Po 300 sekundach ciszy ze strony serwera przełącznik usuwa jego MAC z CAM, podczas gdy klienci nadal trzymają wpis ARP przez 4 godziny i wysyłają ramki unicast — zmuszając przełącznik do rozsyłania ich na wszystkie porty VLAN-u.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przejście CEF Glean->Adjacency, zajętość TCAM i haszowanie Exact-Route',
        objectives: [
          'Zaobserwować wypełnianie FIB/Adjacency z ARP oraz routingu i zweryfikować dywersyfikację hasza ECMP.'
        ],
        steps: [
          'Wyczyść ARP na testowym SVI (`clear ip arp <ip>`), uruchom `show ip cef <subnet> detail`, aby zobaczyć `Glean` adjacency, następnie spinguj hosta i potwierdź pojawienie się przepisania L2 MAC w `show adjacency detail`.',
          'Wykonaj `show platform hardware fed switch active fwd-asic resource tcam utilization`, aby sprawdzić procentowe zużycie TCAM przez Security ACL, QoS i FIB.',
          'Przetestuj 4 różne przepływy TCP za pomocą `show ip cef exact-route <src> <dst> <src-port> <dst-port>`, potwierdzając rozkład po ścieżkach ECMP.'
        ]
      }
    },
    'cisco-enterprise-arch-intervlan': {
      title: 'Architektura korporacyjna Cisco, 3-Tier/Collapsed Core, Inter-VLAN Routing i VTP/DTP/PAgP',
      overview: 'Starsi architekci sieciowi muszą uzasadniać modularność fizyczną i logiczną — wiedząc dokładnie, kiedy dwuwarstwowy Collapsed Core osiąga limit pełnej siatki (`B x (N - 2)`) i wymaga wydzielonej warstwy Core, wybierając optymalny model Inter-VLAN routing oraz eliminując pułapki starszych protokołów L2, takich jak DTP, nadpisanie rewizji VTPv1/v2 czy błędne negocjacje EtherChannel.',
      keyConcepts: [
        {
          term: 'Modularna architektura Cisco Enterprise',
          detail: 'Dzieli sieć na odizolowane awaryjnie bloki funkcjonalne: Enterprise Campus (Access/Distribution/Core + Data Center Spine-Leaf), Enterprise Edge (ISP/VPN/WAN), Service Provider Edge oraz Remote Locations (Oddziały/Cloud OnRamp).'
        },
        {
          term: '3-Tier Campus vs 2-Tier Collapsed Core',
          detail: 'Collapsed Core łączy Distribution i Core w jednej parze urządzeń (idealny dla 1–2 budynków). Powyżej 2–3 bloków dystrybucji łączenie ich bez warstwy Core wymaga pełnej siatki (`B x (N - 2)` łączy między blokami — np. 4 bloki x 2 switche = 24 łącza!), co wymusza dedykowany rdzeń L3 Core.'
        },
        {
          term: 'Modele Inter-VLAN Routing',
          detail: 'Router-on-a-Stick (podinterfejsy 802.1Q na jednym łączu — wąskie gardło hairpin), Multilayer Switch SVI (`interface VlanX` — routing z szybkością ASIC) oraz Routed Switch Ports (`no switchport` — dedykowane uplinki L3 P2P).'
        },
        {
          term: 'Zagrożenie VTPv1/v2 vs VTPv3 / VTP Off',
          detail: 'VTPv1/v2 bezwarunkowo nadpisuje `vlan.dat` całego kampusu, jeśli podłączy się przełącznik testowy z wyższym Configuration Revision Number! Praktyką produkcyjną jest `vtp mode off` (lub `transparent`) albo VTPv3 (wybór Primary Server + ukryte hasła + rozszerzone VLAN-y).'
        },
        {
          term: 'Utwardzanie DTP i Native VLAN',
          detail: 'Dynamic Trunking Protocol (`dynamic auto`/`desirable`) niesie ryzyko nieautoryzowanego zestawienia trunka (VLAN hopping). Zawsze ustawiaj `switchport mode access` lub `switchport mode trunk` ORAZ `switchport nonegotiate`, a Native VLAN przenieś z VLAN 1 na nieużywany odizolowany VLAN.'
        }
      ],
      architectureDetails: [
        'Matematyka Collapsed Core vs wydzielony Core: przy 2 przełącznikach dystrybucyjnych na blok budynku (`N = 2B`) pełna siatka między blokami wymaga `B * (N - 2)` łączy międzyblokowych (2 bloki = 4 łącza, 3 bloki = 12 łączy, 4 bloki = 24 łącza) i wykładniczo większej liczby sąsiedztw routingu. Wstawienie dedykowanej pary Core redukuje okablowanie do `2 * B` uplinków (`O(N)`) i izoluje zmiany od szkieletu.',
        'Macierz negocjacji EtherChannel: LACP (`active`/`active` lub `active`/`passive`) to otwarty standard IEEE 802.3ad/802.1AX; PAgP (`desirable`/`desirable` lub `desirable`/`auto`) to własnościowy protokół Cisco (domyślnie `non-silent` na `desirable`, `silent` na `auto`); statyczny `on` (`on`/`on`) nie wysyła PDU i grozi pętlami przy błędzie po stronie sąsiada. Pary `passive`+`passive` i `auto`+`auto` NIGDY nie tworzą wiązki!',
        'Zawsze dobieraj potęgę dwójki (2, 4 lub 8 aktywnych łączy) w wiązce EtherChannel. Ponieważ hasz XOR odczytuje najmłodsze 1, 2 lub 3 bity (`00, 01, 10, 11`), wiązka 3-łączowa rozkłada ruch nierównomiernie w proporcji `2:1:1`!',
        'Sprawdzaj haszowanie EtherChannel przed wymianą światłowodów: polecenie `test etherchannel load-balance interface port-channel <id> ip <src> <dst>` w IOS-XE wskazuje dokładny port fizyczny wybierany dla danego przepływu.'
      ],
      cliTitles: [
        'Utwardzanie VLAN/Trunk w kampusie, routing SVI i weryfikacja EtherChannel'
      ],
      comparisonTable: {
        title: 'Zestawienie opcji Inter-VLAN Routing i negocjacji EtherChannel',
        headers: ['Opcja / Tryb', 'Control Plane / Protokół', 'Przepustowość i sprzęt', 'Werdykt produkcyjny'],
        rows: [
          ['Router-on-a-Stick (ROAS)', 'Podinterfejsy 802.1Q (`encapsulation dot1Q`)', 'Jedno łącze fizyczne; pasmo dzielone na pół przez hairpin', 'Tylko obrzeże oddziału / DMZ firewalla; nigdy rdzeń kampusu'],
          ['Multilayer SVI (`interface Vlan`)', 'Lokalny interfejs L3 na ASIC przełącznika', 'Sprzętowe przełączanie CEF z prędkością linii', 'Standardowa brama kampusu/DC dla lokalnych VLAN-ów'],
          ['Routed Switch Port (`no switchport`)', 'Dedykowany interfejs P2P L3 (`/31`)', 'Prędkość CEF; zerowy narzut STP', 'Standard dla uplinków Core/Distribution i Routed Access'],
          ['LACP (`active`/`active` lub `passive`)', 'IEEE 802.3ad / 802.1AX PDU', 'Do 8 aktywnych + 8 zapasowych łączy', 'Obowiązkowy standard wielowendorowy w firmach'],
          ['PAgP (`desirable`/`auto`)', 'Własnościowe PDU Cisco', 'Do 8 aktywnych łączy', 'Starsze środowiska wyłącznie Cisco; unikać w nowych projektach'],
          ['Static (`on`/`on`)', 'Brak (bez walidacji sąsiada)', 'Bezwarunkowe łączenie', 'Ryzykowne (ciche pętle); tylko gdy partner nie wspiera LACP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EtherChannel Guard wprowadza porty w `err-disabled` (`%PM-SP-4-ERR_DISABLE: channel-misconfig`)',
          causes: [
            'Jedna strona trunka pracuje w `mode on`, podczas gdy druga nie jest zagregowana lub jest niezgodna, przez co identyczne ramki BPDU z różnymi Port ID docierają na porty w wiązce.'
          ],
          resolution: [
            'Uruchom `show etherchannel summary` oraz `show lacp neighbor` na OBU przełącznikach.',
            'Przełącz obie strony na `channel-group <id> mode active`, wyrównaj `allowed vlan` i `native vlan`, a następnie wykonaj `shut` / `no shut`.'
          ]
        },
        {
          symptom: 'SVI `Vlan110` pozostaje w stanie `up/down` (`line protocol is down`) po utworzeniu',
          causes: [
            'VLAN 110 nie istnieje w lokalnej bazie VLAN (`vlan 110` nieutworzony) lub żaden aktywny port access/trunk nie przenosi VLAN 110 w stanie STP Forwarding (reguła `autostate`).'
          ],
          resolution: [
            'Sprawdź, czy istnieje `show vlan id 110` oraz czy `show interfaces trunk` wykazuje VLAN 110 aktywny w forwarding, albo dodaj `no autostate` pod `interface Vlan110`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w EtherChannel należy zawsze konfigurować parzystą liczbę łączy będącą potęgą dwójki (2, 4, 8) zamiast 3 lub 5 łączy?',
          a: 'Układy ASIC wyliczają hasz XOR wskazanych pól i odczytują N najmłodszych bitów (1 bit dla 2 łączy, 2 bity dla 4, 3 bity dla 8) do indeksowania tablicy port-channel. Dla 3 łączy ASIC nadal musi analizować 2 bity (4 przedziały: 00, 01, 10, 11) i przypisuje dwa przedziały jednemu łączu — tworząc asymetryczny rozkład obciążenia 2:1:1.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak młodszy inżynier może przypadkowo skasować wszystkie VLAN-y w kampusie przez VTPv2 i jak trwale temu zapobiec?',
          a: 'W trybach VTPv1/v2 Server lub Client dowolny przełącznik dołączający do tej samej domeny VTP z wyższym Configuration Revision Number nadpisuje bazę VLAN wszystkich przełączników w domenie — kasując nawet wszystkie produkcyjne VLAN-y, jeśli sam posiada tylko VLAN 1. Zabezpiecz się trwale ustawiając `vtp mode off` (lub `transparent`) na wszystkich przełącznikach albo wdrażając VTPv3 z jednym wyznaczonym Primary Server.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzone trunki, SVI Autostate i weryfikacja hasza EtherChannel',
        objectives: [
          'Wyeliminować ryzyko DTP/VTP, skonfigurować routing SVI oraz przetestować rozkład XOR w 2-łączowym LACP.'
        ],
        steps: [
          'Ustaw `vtp mode off` i skonfiguruj trunk 802.1Q z `switchport nonegotiate` oraz `switchport trunk native vlan 999`.',
          'Utwórz `interface Vlan110` zanim jakikolwiek port użyje VLAN 110, aby zaobserwować `up/down` autostate, następnie przypisz aktywny port i potwierdź `up/up`.',
          'Uruchom `test etherchannel load-balance interface port-channel 10 ip ...` z kolejnymi i zróżnicowanymi adresami IP, aby zbadać wybór przedziałów.'
        ]
      }
    },
    'cisco-iosxe-qos-mqc': {
      title: 'Architektura IOS-XE QoS: DSCP/CoS, granice zaufania, MQC, LLQ/CBWFQ i WRED',
      designBrief: 'Wymuszaj wejściowe granice zaufania (Trust Boundaries) na portach dostępowych Catalyst 9000, stosuj klasyfikację RFC 4594 DSCP/CoS w kolejkach UADP 2P6Q3T oraz osadzaj polityki WAN LLQ/CBWFQ/WRED wewnątrz nadrzędnego shapera HQoS na routerach Catalyst 8000 QFP, zanim policer operatora zacznie odrzucać głos.',
      overview: 'Samo dokładanie przepustowości nigdy nie chroni głosu VoIP/wideo przed jitterem w trakcie mikro-skoków ani przy niedopasowaniu prędkości LAN/WAN (np. port 10G podłączony do łącza 500M DIA). Inżynierowie Principal projektują kompleksowy QoS w oparciu o ścisłe wejściowe Trust Boundaries, znakowanie RFC 4594 DSCP/CoS, Modular QoS CLI (MQC), kolejkowanie Low Latency Queuing (LLQ) + CBWFQ, unikanie przeciążeń WRED oraz wyjściowy Shaping vs wejściowy Policing.',
      keyConcepts: [
        {
          term: 'Budżety SLA aplikacji (Głos / Wideo / Dane)',
          detail: 'Interaktywny głos toleruje <= 150 ms opóźnienia w jedną stronę, <= 30 ms jittera i <= 1% utraty pakietów (przewidywalne ~24–100 kbps/rozmowę). Interaktywne wideo toleruje <= 150 ms opóźnienia, <= 30 ms jittera i <= 0.1–1% strat przy skokach klatek kluczowych.'
        },
        {
          term: 'CoS (802.1p 3-bitowy) vs DSCP (6-bitowy PHB)',
          detail: 'CoS (0–7) istnieje tylko w tagu 802.1Q L2 i znika na przeskokach L3. DSCP (0–63) utrzymuje się od końca do końca w nagłówku IP: `EF (46)` dla głosu, `AF41 (34)` dla interaktywnego wideo, `CS3 (24)`/`AF31` dla sygnalizacji połączeń, `AF21 (18)` dla danych transakcyjnych i `CS1 (8)` dla ruchu Scavenger.'
        },
        {
          term: 'Trust Boundary (Granica zaufania)',
          detail: 'Dokładna krawędź wejściowa, na której niezaufane urządzenia (PC/drukarki) są zerowane/przeznakowane na `DSCP 0`, aby użytkownicy nie fałszowali `EF 46`, podczas gdy zaufane urządzenia (telefony IP Cisco przez CDP/LLDP, AP, zaufane trunki) zachowują swoje znaczniki.'
        },
        {
          term: 'MQC (Modular QoS CLI)',
          detail: 'Trzyetapowy szkielet IOS-XE: `class-map` (CO dopasować po DSCP/ACL/NBAR2), `policy-map` (JAK traktować każdą klasę — priority, bandwidth, queue-limit, police, shape) oraz `service-policy` (GDZIE zastosować wejście/wyjście).'
        },
        {
          term: 'LLQ (`priority`) vs CBWFQ (`bandwidth`)',
          detail: 'CBWFQ gwarantuje minimalny udział pasma poprzez ważone kolejki sprawiedliwe przy przeciążeniu. LLQ dodaje ścisłą kolejkę priorytetową (`priority percent` — utrzymuj <= 33% łącza!) obsługiwaną PRZED wszystkimi innymi, wbudowanie ograniczaną (policed), by głos nie zagłodził BGP/OSPF/danych.'
        },
        {
          term: 'WRED vs Tail Drop oraz Policing vs Shaping',
          detail: 'Tail Drop odrzuca wszystkie nadchodzące pakiety po zapełnieniu kolejki, wywołując TCP Global Synchronization. WRED losowo odrzuca pakiety TCP o niższym priorytecie wcześniej, rozkładając wycofania okien w czasie. Policing zrzuca/przeznakowuje nadmiar (wywołuje retransmisje TCP); Shaping buforuje nadmiar w kolejce (wygładza skoki pod wolniejsze łącze WAN/CIR).'
        }
      ],
      architectureDetails: [
        'Nigdy nie konfiguruj `priority` (LLQ) bez jawnego sufitu (`priority percent 20` lub `priority <kbps>`) — nieograniczona kolejka priorytetowa może całkowicie zagłodzić BGP/OSPF/SSH (`CS6`) i ruch masowy podczas skoku ruchu lub pętli.',
        'Hierarchical QoS (HQoS) na krawędzi WAN: ponieważ łącza Metro-Ethernet / DIA pracują fizycznie na 1G/10G Ethernet, gdy ISP wymusza policer 200 Mbps CIR, interfejs routera NIGDY nie widzi sprzętowego przeciążenia! Musisz zastosować nadrzędną `policy-map` z `shape average 200000000` i zagnieździć w niej podrzędną `service-policy` LLQ/CBWFQ/WRED, aby kolejki zadziałały na TWOIM routerze zanim ślepy policer ISP zrzuci pakiety EF.',
        'Starsze `mls qos` (Catalyst 2960/3750) jest przestarzałe na Catalyst 9000 IOS-XE! Catalyst 9000 używa natywnego MQC (`class-map` / `policy-map` / `table-map`) w układach UADP ASIC, a `auto qos` generuje standardowe szablony MQC.',
        'W kampusach korporacyjnych klasyfikuj i znakuj RAZ na wejściowej granicy zaufania przełącznika dostępowego, ufaj DSCP na trunkach szkieletowych (`trust dscp`), a kolejkowanie/planowanie stosuj WYŁĄCZNIE w punktach przeciążenia (nadsubskrypcja uplinków lub wyjście WAN).',
        'Architektura i wyjaśnienie na rozmowę kwalifikacyjną: korporacyjny QoS w IOS-XE oddziela brzegowe znakowanie (`table-map` / wejściowy MQC) od planowania kolejek w punktach przeciążenia (`2P6Q3T` WTD na portach kampusowych UADP vs 2/3-poziomowe kształtowanie HQoS na interfejsach WAN QFP). Na rozmowach sprawdza się rozumienie, dlaczego nadrzędny shaper ustawia się nieco poniżej CIR operatora (~95%), aby wchłonąć narzut L2/FCS/QinQ/IPsec przed zadziałaniem policera ISP.',
        'Warunki wstępne: zmierz lub potwierdź kontraktowo dokładny CIR operatora, narzut enkapsulacji L2 (QinQ, PPPoE, IPsec) oraz jednoczesność ruchu głos/wideo przed doborem `shape average` i `priority percent`; określ, czy na portach dostępowych pracują telefony IP (zaufanie CDP/LLDP) czy wyłącznie niezaufane PC, oraz włącz `qos pre-classify` na tunelach GRE/IPsec, jeśli wymagane jest dopasowanie wewnętrznej piątki L3/L4.',
        'Limity platformowe: układy `UADP` w Catalyst 9200/9300/9500 realizują sprzętowe kolejkowanie wyjściowe `2P6Q3T` (lub `1P3Q3T` w mniejszych modelach) na poziomie portu fizycznego ze wspólnymi buforami (`~6–36 MB`) bez wielopoziomowego kształtowania HQoS na podinterfejsach, natomiast Catalyst 9500X (`Silicon One Q200`) wprowadza `VoQ` (`80 MB` SRAM + `8 GB` HBM) eliminujące blokowanie HoL; z kolei platformy Catalyst 8300/8500 i ASR 1000 (`QFP`) utrzymują tysiące hierarchicznych kolejek wirtualnych w pamięci pakietów dla sub-rate CIR i kształtowania tuneli SD-WAN/DMVPN.',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie nadrzędnego `shape average` dokładnie na `100%` CIR bez zapasu na narzut L2 powoduje ciche odrzucenia głosu przez policer operatora; pozostawienie `priority` bez limitu procentowego głodzi płaszczyznę sterowania (`CS6`); a przypięcie `ACCESS_UNTRUSTED_IN` na porcie współdzielonym przez telefon IP i PC zeruje znaczniki `EF` telefonu bez osobnego dopasowania Voice VLAN.',
        'Deterministyczne wycofanie: przed zmianami wyeksportuj `show policy-map interface` oraz definicje `class-map`/`policy-map`. Wycofuj zmiany błyskawicznie na poziomie interfejsu przez `no service-policy input ACCESS_UNTRUSTED_IN` lub `no service-policy output WAN_PARENT_200M` — ruch natychmiast wraca do domyślnej obsługi FIFO bez zrywania łącza.'
      ],
      cliTitles: [
        'IOS-XE 17.15 Trust Boundary w kampusie i WAN HQoS (Shaper + LLQ + CBWFQ + WRED)',
        'Statystyki polityk QoS, liczniki kolejek UADP i weryfikacja HQoS'
      ],
      expected: 'Simulated evidence: `show policy-map interface GigabitEthernet0/0/0 output` potwierdza aktywny shaper `WAN_PARENT_200M` na poziomie `200000000 bps`, dzięki czemu `WAN_CHILD_QUEUING` w kontrolowany sposób odrzuca `2419` pakietów przez `random-detect dscp-based` w `class-default`, zachowując `0` strat w `VOICE_EF` (`priority percent 20`).',
      comparisonTable: {
        title: 'Porównanie narzędzi Policing, Shaping i kolejkowania',
        headers: ['Narzędzie', 'Zachowanie przy nadmiarze', 'Wpływ na bufor / opóźnienie', 'Gdzie wdrażać'],
        rows: [
          ['Policing (`police`)', 'Natychmiast odrzuca lub przeznakowuje nadmiar (Token Bucket)', 'Zerowe opóźnienie buforowania; wyzwala straty/retransmisje TCP', 'Wejściowa Trust Boundary / egzekwowanie na styku ISP'],
          ['Shaping (`shape average`)', 'Buforuje nadmiar w kolejkach do odnowienia tokenów', 'Dodaje opóźnienie kolejki; zapobiega tail drop u ISP', 'Wyjście WAN na łączach sub-rate CIR (nadrzędny HQoS)'],
          ['LLQ (`priority`)', 'Ścisła obsługa przed innymi kolejkami (ograniczony sufit)', '< 5 ms jittera kolejki; odrzuca powyżej limitu', 'Głos czasu rzeczywistego (`EF 46`) i krytyczne sterowanie'],
          ['CBWFQ (`bandwidth`)', 'Gwarantowany minimalny udział pasma przy zatorze', 'Elastyczne buforowanie do `queue-limit`', 'Wideo (`AF41`), ERP (`AF21`), sygnalizacja (`CS3`)'],
          ['WRED (`random-detect`)', 'Probabilistycznie odrzuca TCP przed zapełnieniem kolejki', 'Zapobiega TCP Global Synchronization / bufferbloat', 'Klasy z dominacją TCP `AF`/`BE` (nigdy na UDP Voice `EF`!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dźwięk VoIP tnie podczas dużych backupów na łączu 200M ISP z portem 1G mimo włączonego `priority percent 20`',
          causes: [
            'Brakuje nadrzędnej polityki `shape average 200000000` w HQoS! Ponieważ port fizyczny działa z prędkością 1000 Mbps, IOS-XE nie widzi zatoru lokalnie i omija kolejkowanie LLQ — wpuszczając piki 1G prosto w ślepy policer 200M operatora.'
          ],
          resolution: [
            'Owiń podrzędną politykę kolejek w nadrzędną `policy-map` z `shape average 200000000` (~95% CIR uwzględniając narzut L2) i sprawdź zrzuty w `show policy-map interface`.'
          ]
        },
        {
          symptom: '`show policy-map interface` wykazuje 0 dopasowań dla `VOICE_EF`, mimo że telefony wysyłają RTP',
          causes: [
            'Wcześniejszy port przełącznika miał niezaufaną politykę wejściową zerującą `EF` na `DSCP 0` lub klasyfikacja QoS zachodzi po szyfrowaniu IPsec bez `qos pre-classify`.'
          ],
          resolution: [
            'Zweryfikuj znaczniki od końca do końca przez EPC/Wireshark, sprawdź Trust Boundary na portach telefonów IP (`auto qos voip cisco-phone` / zaufanie CDP) i dodaj `qos pre-classify` na tunelach GRE/IPsec.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIGDY nie konfiguruje się WRED dla klasy głosu LLQ (`EF`) i dlaczego HQoS Shaping jest konieczny na łączach WAN sub-rate?',
          a: 'Po pierwsze, WRED jest przeznaczony dla przepływów TCP, aby nadawcy zmniejszali okna przeciążenia przed wystąpieniem tail-drop; VoIP używa UDP (które nie zwalnia przy losowych stratach), więc WRED wyłącznie psułby jakość rozmów. Po drugie, na fizycznym porcie 1G/10G z limitem ISP 200 Mbps CIR karta sieciowa nie odczuwa nasycenia i omija kolejkowanie, dopóki nadrzędny `shape average 200M` sztucznie nie uruchomi podrzędnego harmonogramu LLQ/CBWFQ.',
          difficulty: 'Principal'
        },
        {
          q: 'Co przestanie działać na przełączniku dostępowym Catalyst 9300, jeśli inżynier zastosuje wejściową politykę zerującą `set dscp default` bezpośrednio na porcie obsługującym jednocześnie telefon IP Cisco i PC?',
          a: 'Przypisanie `class class-default / set dscp default` bezwarunkowo nadpisuje pakiety `DSCP EF (46)` oraz `CS3 (24)` nadchodzące z Voice VLAN telefonu, obniżając priorytet głosu do Best Effort. Na współdzielonych portach telefon+PC użyj `auto qos voip cisco-phone` (lub zaufania `trust device cisco-phone` przez CDP/LLDP oraz dopasowania Voice VLAN), aby zerować wyłącznie niezaufany ruch z PC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego IOS-XE odrzuca `service-policy output` z hierarchicznym kształtowaniem na podinterfejsie L3 w Catalyst 9300/9500, lecz wykonuje je bez problemu na routerze WAN Catalyst 8300 QFP?',
          a: 'Układy UADP w Catalyst 9300/9500 obsługują ruch przez stałe sprzętowe kolejki wyjściowe portu fizycznego `2P6Q3T` (`8` kolejek na port) i nie wspierają arbitralnego hierarchicznego kształtowania per VLAN/podinterfejs (poza wybranymi trybami na C9500). Mikrokod Catalyst 8300/8500 QFP utrzymuje tysiące programowo planowanych kolejek wirtualnych w DRAM pakietów, realizując 2- i 3-poziomowe drzewa HQoS dla podinterfejsów, VRF lub tuneli.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `qos pre-classify` jest obowiązkowy na tunelach WAN GRE/IPsec, gdy `policy-map` MQC dopasowuje wewnętrzne porty TCP/UDP lub podsieci źródłowe zamiast zewnętrznego nagłówka DSCP?',
          a: 'Domyślnie IOS-XE uruchamia wyjściową klasyfikację QoS PO enkapsulacji tunelu i szyfrowaniu IPsec ESP, gdy wewnętrzne adresy IP i porty L4 są już zaszyfrowane i nieczytelne. Włączenie `qos pre-classify` na `interface Tunnel` buforuje kopię wewnętrznych metadanych nagłówka przed szyfrowaniem, umożliwiając polityce MQC na interfejsie fizycznym dokładne rozpoznanie aplikacji obok skopiowanego zewnętrznego bajtu DSCP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa i test obciążeniowy HQoS Parent Shaper + Child LLQ/WRED',
        objectives: [
          'Zweryfikować zerową utratę pakietów DSCP `EF` podczas nasycania ukształtowanego łącza 50 Mbps ruchem TCP `class-default` iPerf.'
        ],
        steps: [
          'Skonfiguruj `WAN_CHILD_QUEUING` (`EF` `priority percent 20`, `class-default` `bandwidth remaining percent 80` + `random-detect dscp-based`) wewnątrz polityki nadrzędnej `shape average 50000000`.',
          'Nasyć łącze ruchem 80 Mbps TCP `DSCP 0` równolegle ze strumieniem 2 Mbps UDP `DSCP EF`.',
          'Wykonaj `show policy-map interface` i potwierdź, że `class-default` notuje odrzucenia WRED/tail-drop, podczas gdy `VOICE_EF` ma 0 strat i minimalny jitter.'
        ]
      }
    },
    'cisco-eigrp-dual-wide-metrics': {
      title: 'Architektura EIGRP: matematyka DUAL, Classic vs Wide Metrics, Named Mode i RTP',
      designBrief: 'Projektuj deterministyczny routing EIGRP Named Mode z 64-bitowymi Wide Metrics (`metric rib-scale`), ścisłą weryfikacją warunku wykonalności DUAL (`RD < FD`), nierównokosztowym równoważeniem `variance`, uwierzytelnianiem HMAC-SHA-256 oraz granicami izolacji zapytań SIA przez stub/summary na Catalyst 9500 i Catalyst 8300.',
      overview: 'W dużej sieci EIGRP sprawdź warunek wykonalności DUAL przed uznaniem ścieżki za zapasową. Porównaj rozdzielczość metryk klasycznych i szerokich, odróżnij metrykę topologii od wartości w RIB i ogranicz zakres zapytań podczas awarii.',
      keyConcepts: [
        {
          term: 'Reliable Transport Protocol (RTP — IP Protocol 88)',
          detail: 'Silnik transportowy EIGRP działający bezpośrednio nad IPv4/IPv6 z multicastem `224.0.0.10` / `FF02::A` i retransmisjami unicast. Pięć typów pakietów: Hello i ACK (niezawodne nie są), Update, Query oraz Reply (niezawodne ze śledzeniem sekwencji/ACK przez SRTT/RTO).'
        },
        {
          term: 'Dokładne wymagania sąsiedztwa EIGRP',
          detail: 'Sąsiedzi MUSZĄ mieć zgodne: (1) numer Autonomous System (lub AS w Named Mode), (2) wartości K (`K1–K5` / `K6`), (3) podstawową podsieć IP (adresy wtórne nie zestawiają sąsiedztwa!) i (4) uwierzytelnianie (`hmac-sha-256` / MD5). Timery Hello/Hold NIE muszą być zgodne (w przeciwieństwie do OSPF).'
        },
        {
          term: 'Classic 32-bit vs Wide 64-bit Metrics',
          detail: 'Dla domyślnych wartości K składnik pasma to dzielenie całkowite 10^7 przez najmniejszą przepustowość w kb/s. Dla 1 Gb/s wynosi 10, a dla 10 Gb/s wynosi 1. Szybsze łącza mogą utracić rozdzielczość. Liczy się też opóźnienie. Wide Metrics zwiększają precyzję, a metric rib-scale skaluje wynik dla RIB.'
        },
        {
          term: 'DUAL: FD, RD/AD i Feasibility Condition',
          detail: 'RD to odległość zgłoszona przez sąsiada. FD jest najmniejszą lokalną odległością od ostatniego przejścia ze stanu Active do Passive. Może być mniejsza od bieżącej metryki sukcesora. Warunek RD < FD jest ścisły. Jego niespełnienie nie dowodzi istnienia pętli.'
        },
        {
          term: 'Nierównokosztowe równoważenie obciążenia (`variance`)',
          detail: 'Najpierw sprawdź RD < FD. Porównaj całkowitą metrykę kandydata z metryką najlepszej ścieżki pomnożoną przez variance. Sprawdź maximum-paths oraz zainstalowane trasy. Variance nie omija warunku wykonalności.'
        },
        {
          term: 'Stan Active i Stuck-in-Active (SIA)',
          detail: 'Gdy zawiedzie Successor i brak Feasible Successora, trasa przechodzi w stan `Active` i wysyła niezawodne pakiety Query do sąsiadów. Jeśli sąsiad nie odpowie w czasie Active timer (domyślnie 3 min), EIGRP wysyła `SIA-Query` w 90. sekundzie; brak `SIA-Reply` zrywa sąsiedztwo.'
        }
      ],
      architectureDetails: [
        'Dlaczego zmiana Delay przewyższa zmianę Bandwidth: EIGRP bierze MINIMALNĄ przepustowość wzdłuż trasy i SKUMULOWANE opóźnienie. Zmiana `bandwidth` może zepsuć wyliczenia procentowe QoS/telemetrii albo zostać zignorowana przez wolniejsze łącze dalej; zmiana `delay` (lub `offset-list`) deterministycznie steruje EIGRP bez skutków ubocznych.',
        'Classic vs Named Mode: `router eigrp <NAME>` (Named Mode) łączy address-family IPv4 i IPv6 w jednym procesie, automatycznie aktywuje 64-bitowe Wide Metrics, wspiera HMAC-SHA-256 (`af-interface default`) i porządkuje timery/passive/summary na poziomie interfejsów.',
        'Ograniczanie zasięgu zapytań EIGRP (ochrona przed burzami SIA): zawsze konfiguruj `eigrp stub connected summary` w oddziałach/spokes, aby Hub NIGDY nie wysyłał Query w stronę oddziałów przy flapach WAN, oraz sumaryzuj trasy na granicach dystrybucji (`summary-address`) — Query zatrzymuje się natychmiast na routerze, którego sumaryzacja obejmuje prefiks bez trasy składowej.',
        'MTU i Hop Count w EIGRP: choć MTU jest przenoszone w aktualizacjach EIGRP, NIE wchodzi do wzoru metryki (`K5=0` domyślnie); służy wyłącznie jako ostateczny rozstrzygacz, gdy liczba równokosztowych ścieżek przekracza `maximum-paths`.',
        'Architektura i wyjaśnienie na rozmowę kwalifikacyjną: EIGRP Named Mode wylicza 64-bitowe Wide Metrics w jednostkach przepustowości pikosekundowej i skumulowanego opóźnienia (mnożnik `65536`) przed podzieleniem przez `metric rib-scale 128` dla 32-bitowego RIB. Na rozmowach zawsze najpierw udowodnij `RD < FD` przed zastosowaniem `variance` i pamiętaj, że Classic `delay` liczy dziesiątki mikrosekund (`10 us`), a Wide Metrics używa pikosekund.',
        'Warunki wstępne: ujednolić wagi K (`K1=1, K2=0, K3=1, K4=0, K5=0, K6=0`) oraz `metric rib-scale 128` na wszystkich routerach w AS, przygotuj identyczne sekrety lub `key-chain` HMAC-SHA-256 po obu stronach oraz potwierdź, że routery z `eigrp stub` są końcowymi oddziałami bez ruchu tranzytowego między rdzeniami.',
        'Limity platformowe: Catalyst 9300 (`Network Essentials` ogranicza EIGRP do trybu stub; `Network Advantage` odblokowuje pełny Named Mode/tranzyt/VRF) i Catalyst 9500 (`UADP`) programują w CEF 4–32 ścieżek ECMP/UCMP zależnie od `maximum-paths` i `sdm prefer`, podczas gdy Catalyst 8300/8500 i ASR 1000 (`QFP`) obsługują wielkie koncentratory WAN DMVPN / EIGRP Over-the-Top (OTP) z tysiącami sąsiedztw i FRR/LFA dla Wide Metrics.',
        'Ostrzeżenie o ryzyku operacyjnym: zmiana `metric rib-scale` na pracujących routerach gwałtownie przelicza i przeinstalowuje wpisy EIGRP w RIB; mieszanie Classic 32-bit z Named 64-bit przy niestandardowym `rib-scale` zniekształca wybór trasy na granicy trybów; a włączenie `eigrp stub` na routerze tranzytowym lub dwu-uplinkowym tłumi rozgłaszanie tras tranzytowych i odcina podsieci za nim.',
        'Deterministyczne wycofanie: przed zmianą zapisz `show eigrp address-family ipv4 topology` oraz `show ip route eigrp`. Cofaj zmiany `variance`, `delay` lub `metric rib-scale` bezpośrednio w `topology base` / `af-interface`, albo przywróć zapisany fragment Classic/Named przez `configure replace` z pamięci flash.'
      ],
      cliTitles: [
        'EIGRP Named Mode w IOS-XE 17.15 (64-bit Wide Metrics, SHA-256, Stub i Variance)',
        'Weryfikacja Wide Metrics, DUAL FD/RD oraz granic zapytań Stub'
      ],
      expected: 'Simulated evidence: `show eigrp address-family ipv4 neighbors detail` potwierdza flagę `Stub Peer Advertising (CONNECTED SUMMARY)` z `Suppressing queries`, a `topology 10.20.0.0/16` wykazuje `State is Passive`, `FD is 1638400` (`RIB is 12800`) oraz Feasible Successor (`RD 983040 < FD 1638400`) kwalifikujący się do `variance 2`.',
      comparisonTable: {
        title: 'EIGRP Classic Mode vs Named Mode (Wide Metrics)',
        headers: ['Cecha', 'Classic Mode (`router eigrp <AS>`)', 'Named Mode (`router eigrp <NAME>`)'],
        rows: [
          ['Rozdzielczość metryki', '32 bity · ograniczona precyzja na szybkich łączach', '64-bitowa Wide Metrics (skala pikosekundowa do 4.2 Tbps)'],
          ['Wsparcie Address Family', 'Oddzielne `router eigrp` i `ipv6 router eigrp`', 'Zunifikowane AF IPv4 i IPv6 w jednym nazwanym bloku'],
          ['Uwierzytelnianie', 'Tylko MD5 przez key-chain', 'Natywny HMAC-SHA-256 + MD5'],
          ['Zakres konfiguracji interfejsów', 'Rozproszony między `interface` a `router`', 'Scentralizowany `af-interface default` + nadpisania'],
          ['Zgodność z RIB', 'Natywne 32-bitowe wartości RIB', 'Skaluje 64-bitową metrykę przez `metric rib-scale` (domyślnie 128)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiedztwo EIGRP cyklicznie się zrywa z `%DUAL-5-NBRCHANGE: ... stuck-in-active` lub timeoutami `SIA-Query`',
          causes: [
            'Flap łącza szkieletowego dla trasy bez Feasible Successora rozesłał pakiety Query do wielu oddziałów non-stub przez przeciążone/jednokierunkowe łącza WAN, przekraczając 3-minutowy Active timer.'
          ],
          resolution: [
            'Uruchom `show ip eigrp topology active` w trakcie zdarzenia, aby wskazać zablokowany prefiks i nieodpowiadającego sąsiada.',
            'Skonfiguruj `eigrp stub connected summary` na wszystkich routerach oddziałowych/spoke oraz sumaryzuj prefiksy na granicach dystrybucji, aby zatrzymać propagację Query.'
          ]
        },
        {
          symptom: 'Ścieżka zapasowa widnieje w `show ip eigrp topology all-links`, ale NIE przejmuje ruchu natychmiast ani nie wchodzi do `variance 2`',
          causes: [
            'Ścieżka zapasowa nie spełnia warunku DUAL Feasibility Condition (`Reported Distance >= bieżący Successor Feasible Distance`), więc EIGRP odrzuca ją jako potencjalną pętlę.'
          ],
          resolution: [
            'Porównaj RD z historycznym FD za pomocą show ip eigrp topology all-links. Lokalne opóźnienie zmienia koszt ścieżki, ale nie wartość podaną przez sąsiada. Zbadaj jego metrykę przed zmianami w laboratorium.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego EIGRP Classic Mode nie rozróżnia łączy 10G, 25G i 100G i jak rozwiązuje to Named Mode Wide Metrics?',
          a: 'Zaokrąglenia w klasycznej metryce mogą zrównać składnik przepustowości szybkich łączy. Porównaj minimalne pasmo i sumę opóźnień obu ścieżek. Wide Metrics w trybie Named Mode dają większą precyzję. Oddziel wynik topologii od wartości przeskalowanej dla RIB.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij DUAL Feasibility Condition i dlaczego `variance` odmawia równoważenia ruchu przez ścieżkę o metryce mniejszej niż `2 * FD`.',
          a: 'Trasa staje się Feasible Successorem wyłącznie wtedy, gdy Advertised/Reported Distance sąsiada (`RD`) jest ostro mniejsze od bieżącego Feasible Distance lokalnego routera (`RD < FD`) — co gwarantuje, że sąsiad jest bliżej celu i nie zawróci pętli przez nas. Polecenie `variance` bierze pod uwagę WYŁĄCZNIE Feasible Successors; jeśli ścieżka nie spełnia `RD < FD`, `variance` ją ignoruje niezależnie od całkowitej metryki.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka natychmiastowa awaria routingu nastąpi, jeśli inżynier omyłkowo włączy `eigrp stub connected summary` na dwu-uplinkowym regionalnym routerze tranzytowym zamiast na oddziałowym spoke?',
          a: 'Router z konfiguracją `eigrp stub connected summary` wysyła flagę Stub w pakietach Hello i przestaje rozgłaszać trasy dynamiczne poznane od innych sąsiadów. Koncentratory Hub natychmiast przestają wysyłać do niego Query, a sam router przestaje przekazywać zdalne prefiksy między swoimi interfejsami WAN/LAN — natychmiastowo izolując wszystkie podsieci za tym węzłem tranzytowym.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `metric rib-scale 128` przenosi 64-bitowe Wide Metrics EIGRP do 32-bitowej tablicy RIB IOS-XE i dlaczego niesymetryczna zmiana tego parametru w mieszanej sieci Classic/Named zaburza wybór tras?',
          a: 'Wide Metrics oblicza 64-bitowe metryki złożone do `65536` razy większe niż Classic, aby szybkie łącza zachowały precyzję pikosekundową. Przed wpisaniem tras do 32-bitowego RIB Named Mode dzieli 64-bitową metrykę topologii przez `metric rib-scale` (domyślnie `128`). Zmiana `rib-scale` tylko na części routerów zniekształca porównywanie metryk RIB podczas redystrybucji i na styku Classic 32-bit / Named 64-bit.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: EIGRP Named Mode, Feasibility Condition i ograniczanie zapytań Stub',
        objectives: [
          'Skonfigurować EIGRP Named Mode z SHA-256 + `variance 2`, sprawdzić `RD < FD` w `topology all-links` i udowodnić zatrzymanie Query przez `eigrp stub`.'
        ],
        steps: [
          'Zbuduj trójkąt 3 routerów w `router eigrp CORE_FABRIC` w Named Mode z `metric rib-scale 128`.',
          'Dobierz opóźnienia tak, by Ścieżka B stała się Feasible Successorem (`RD < FD`), włącz `variance 2` i potwierdź nierównokosztowe wpisy w `show ip route`.',
          'Skonfiguruj `eigrp stub connected summary` na routerze oddziałowym, włącz `debug eigrp packets query` i wyłącz loopback Huba, aby potwierdzić zerowe rozchodzenie się Query poza stub.'
        ]
      }
    },
    'cisco-pbr-fhrp-nsf-sso': {
      title: 'Policy-Based Routing (PBR), dostrajanie HSRPv1/v2 i GLBP oraz HA przełączników (RPR / SSO / NSF)',
      designBrief: 'Łącz sprzętowy Policy-Based Routing z weryfikacją dostępności (IP SLA verify-availability), deterministyczne opóźnienia preempcji HSRPv2/VRRPv3/GLBP oraz wysoką dostępność supervisorów SSO/NSF — wyraźnie rozróżniając limity TCAM PBR na Catalyst 9000 UADP od działania QFP PBR i NSF/SSO na Catalyst 8000 / ASR 1000.',
      overview: 'PBR może wybrać łącze według źródła. FHRP wybiera bramę, a SSO i NSF wspierają odbudowę płaszczyzny sterowania. Zbadaj każdą awarię osobno. Zmierz straty pakietów i powrót transakcji przed określeniem czasu odtworzenia.',
      keyConcepts: [
        {
          term: 'Policy-Based Routing (PBR)',
          detail: 'Nadpisuje standardowe przeszukanie RIB według celu na wejściu (`ip policy route-map`) lub dla ruchu generowanego przez router (`ip local policy route-map`) za pomocą `route-map` (źródło/cel IP, porty L4, długość `length`, DSCP), wymuszając niestandardowe next-hopy.'
        },
        {
          term: '`set ip next-hop` vs `set ip default next-hop`',
          detail: 'Kluczowa różnica kolejności: `set ip next-hop` nadpisuje tablicę routingu JAKO PIERWSZE (wraca do RIB tylko gdy next-hop jest niedostępny). `set ip default next-hop` NAJPIERW sprawdza RIB pod kątem konkretnej trasy i uruchamia PBR wyłącznie wtedy, gdy brak konkretnego wpisu (lub istnieje tylko trasa domyślna).'
        },
        {
          term: 'PBR + IP SLA Verify-Availability',
          detail: 'Zwykłe `set ip next-hop` sprawdza jedynie lokalny ARP/interfejs — po cichu tworząc blackhole, gdy łącze padnie głębiej w sieci ISP! Połączenie `set ip next-hop verify-availability <ip> <seq> track <id>` z IP SLA + Object Tracking nadaje PBR świadomość kondycji ścieżki.'
        },
        {
          term: 'HSRPv1 vs HSRPv2 vs VRRP vs GLBP',
          detail: 'HSRPv1 (`224.0.0.2`, grupy 0–255, vMAC `0000.0c07.acXX`); HSRPv2 (`224.0.0.102`, grupy 0–4095 zgodne z VLAN ID, IPv6, vMAC `0000.0c9f.fXXX`); VRRP (RFC 5798, `224.0.0.18`, vMAC `0000.5e00.01XX`); GLBP (pojedynczy AVG przydziela do 4 vMAC AVF `0007.b400.XXYY` przez `round-robin`/`weighted`/`host-dependent` — tylko dla topologii bez pętli).'
        },
        {
          term: 'HA supervisorów: RPR vs RPR+ vs SSO vs NSF',
          detail: 'RPR i RPR+ różnią się stopniem inicjalizacji rezerwy na obsługiwanych platformach. SSO synchronizuje obsługiwany stan. NSF może utrzymać przekazywanie podczas odbudowy routingu ze zgodnymi sąsiadami. Oddzielnie zmierz utratę pakietów, powrót routingu i aplikacji.'
        }
      ],
      architectureDetails: [
        'Matematyka Preempt Delay w HSRP/VRRP: nigdy nie włączaj `standby <g> preempt` bez `delay minimum` (ok. 50% dłużej niż czas startu i zbieżności IGP, np. `preempt delay minimum 180`). Bez opóźnienia restartujący przełącznik dystrybucji natychmiast odbiera rolę HSRP Active zaraz po wstaniu SVI — zanim OSPF/BGP odbuduje trasy do rdzenia — wywołując 100% blackhole ruchu wyjściowego w VLAN-ie!',
        'PBR przełączany w CEF vs Process-switched: na nowoczesnych IOS-XE Catalyst 9000/8000 standardowy PBR (`match ip address` + `set ip next-hop`) działa sprzętowo w CEF/QFP (`show ip policy`). Złożone `set ip next-hop recursive` lub `match length` mogą jednak trafiać do CPU zależnie od ASIC — zawsze sprawdzaj liczniki TCAM/QFP w laboratorium.',
        'Automat stanowy HSRP i Gratuitous ARP: routery przechodzą `Initial -> Listen -> Speak -> Standby -> Active`. Po przełączeniu nowy Active rozsyła 3 ramki Gratuitous ARP (GARP) dla Virtual IP/MAC, aby dolne przełączniki L2 natychmiast zaktualizowały swoje tablice CAM.',
        'Dlaczego GLBP nie może pracować w zapętlonych topologiach L2: GLBP opiera się na jednym AVG odpowiadającym na ARP klientów różnymi adresami MAC AVF. W topologiach z pętlami STP lub vPC/SVL asymetryczne ścieżki powrotne i zablokowane łącza STP psują GLBP; stosuj go tylko na bezpętlowych agregacjach.',
        'Warunki wstępne: potwierdź globalnie `ip cef`, zweryfikuj zapas Security/PBR TCAM przed podpięciem `ip policy route-map` na SVI Catalyst 9000, użyj `standby version 2` dla VLAN-ów powyżej 255 oraz sprawdź, czy `show redundancy states` wykazuje `STANDBY HOT` (`sso`), a sąsiedzi wspierają NSF Helper przed uruchomieniem `nsf`.',
        'Limity platformowe: Catalyst 9300/9500 (`UADP`) wykonuje standardowy PBR (`match ip address` + `set ip next-hop`) w wejściowym TCAM — nieobsługiwane klauzule (`match length`, rozbudowane rekurencyjne next-hopy lub przepełniony TCAM; dla VRF-aware PBR wymagana `Network Advantage`) kierują ruch na CPU; Catalyst 8300/8500 oraz ASR 1000 (`QFP`) realizują złożony PBR, śledzenie IP SLA i podwójny RP NSF/SSO w pamięci DRAM QFP bez wyczerpania TCAM przełącznika, natomiast Catalyst 9200 / pojedynczy supervisor nie obsługują w ogóle SSO/NSF.',
        'Ostrzeżenie o ryzyku operacyjnym: samo `set ip next-hop` bez `verify-availability ... track` po cichu odcina ruch podsieci po awarii dalej u ISP, gdy lokalne łącze Ethernet do CPE pozostaje `up/up`; brak `preempt delay minimum` zrywa ruch wyjściowy VLAN-u podczas startu przełącznika; a ani SSO, ani NSF nie gwarantuje braku strat pakietów — zawsze mierz rzeczywistą przerwę w płaszczyźnie danych (`50 ms–2s`) i weryfikuj tryb NSF Helper sąsiadów.',
        'Deterministyczne wycofanie: przed zmianami zapisz `show ip policy`, `show standby brief`, `show track` i `show redundancy states`. Wycofaj PBR błyskawicznie przez `no ip policy route-map RM_PBR_GUEST` na `Vlan99`, przywróć priorytety/preempcję HSRP na SVI bez rozłączania portów, a tryb `nsf` / `redundancy mode` modyfikuj wyłącznie w zaplanowanym oknie serwisowym.'
      ],
      cliTitles: [
        'PBR z weryfikacją IP SLA (Verify-Availability), MHSRP i NSF/SSO',
        'Weryfikacja trafień PBR, obiektu IP SLA Track, stanu HSRP i SSO/NSF'
      ],
      expected: 'Simulated evidence: `show route-map RM_PBR_GUEST` potwierdza `verify-availability 198.51.100.1 10 track 10 [up]` z `148920` sprzętowymi dopasowaniami PBR, `show standby brief` weryfikuje `Vl10 Grp 10` jako `Active` (`Standby 10.10.10.3`), a `show redundancy states` potwierdza `peer state = 8 -STANDBY HOT` w trybie `sso`.',
      comparisonTable: {
        title: 'Tryby nadmiarowości supervisorów przełączników Catalyst',
        headers: ['Tryb nadmiarowości', 'Stan Standby Supervisor', 'Zachowanie kart liniowych', 'Przerwa przy przełączeniu'],
        rows: [
          ['RPR (Route Processor Redundancy)', 'Częściowo uruchomiony; konfiguracja niezsynchronizowana', 'Restartuje WSZYSTKIE karty liniowe przy przełączeniu', 'Zmierz na urządzeniu'],
          ['RPR+ (Enhanced RPR)', 'Uruchomiony route engine; puste tablice L2/L3', 'Karty liniowe zostają włączone, lecz porty/sesje się resetują', 'Zmierz na urządzeniu'],
          ['SSO (Stateful Switchover)', 'W pełni uruchomiony; config + L2/MAC + stan portów zsynchronizowane', 'Brak restartu kart; porty pozostają up', 'Zmierz na urządzeniu'],
          ['NSF + SSO (Nonstop Forwarding)', 'SSO + zachowanie RIB/CEF przez Graceful Restart', 'ASIC/CEF przekazuje pakiety bez przerw w trakcie odbudowy RIB', 'Zmierz na urządzeniu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'PBR nie przełącza ruchu po awarii łącza głębiej u ISP, wycinając `10.99.0.0/16` mimo obecności zapasowej trasy domyślnej BGP',
          causes: [
            'W `route-map` użyto `set ip next-hop <isp-gw>` bez `verify-availability ... track`; ponieważ lokalny port Ethernet do CPE operatora jest up/up i ARP jest ważny, PBR ciągle pcha ruch do martwego ISP.'
          ],
          resolution: [
            'Skonfiguruj IP SLA + `track` monitorujące zdalny przeskok u ISP i zmień PBR na `set ip next-hop verify-availability <gw> 10 track 10`.'
          ]
        },
        {
          symptom: 'Budynek traci łączność zewnętrzną na 90 sekund za każdym razem, gdy Distribution-1 kończy restart',
          causes: [
            'W HSRP `standby preempt` brakuje `delay minimum` — Distribution-1 natychmiast przejmuje rolę HSRP Active zanim OSPF/BGP zbiegnie trasy na uplinkach.'
          ],
          resolution: [
            'Dodaj `standby <group> preempt delay minimum 180` (oraz `nsf`), aby Distribution-1 zaczekał na pełne sąsiedztwa IGP/BGP i wypełnienie RIB przed odzyskaniem roli Active.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest dokładna różnica w działaniu między `set ip next-hop` a `set ip default next-hop` w route-map PBR?',
          a: '`set ip next-hop` ewaluuje PBR PRZED tablicą routingu — wymuszając wysłanie dopasowanych pakietów na ten next-hop nawet jeśli w RIB istnieje bardziej szczegółowa trasa (wraca do RIB tylko przy nieosiągalności next-hopu). `set ip default next-hop` NAJPIERW sprawdza RIB; jeśli istnieje konkretna trasa niedomyślna do celu, wygrywa normalny routing, a PBR uruchamia się tylko przy braku konkretnej trasy.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego NSF wymaga SSO i dlaczego należy łączyć HSRP `preempt` z `delay minimum`?',
          a: 'SSO utrzymuje obsługiwany stan podczas zmiany supervisora. NSF wymaga obsługi protokołu i współpracy sąsiadów. Opóźnij preempcję HSRP do potwierdzenia łączności z siecią nadrzędną. Zmierz czas przerwy i sprawdź aktualność następnych skoków.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego interfejsowe `ip policy route-map` po cichu pomija pakiety sterujące generowane przez sam router (SNMP, TACACS+, IP SLA) i jakie odrębne polecenie je przechwytuje?',
          a: 'Przypisane do interfejsu `ip policy route-map` ocenia WYŁĄCZNIE pakiety tranzytowe wchodzące przez ten interfejs, nigdy ruch wytwarzany lokalnie przez CPU samego routera. Aby objąć PBR ruch generowany lokalnie (np. kierowanie sond IP SLA lub zarządzania przez zapasowego ISP), należy w trybie globalnym skonfigurować `ip local policy route-map <name>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj realizację PBR w pamięci TCAM na Catalyst 9500 UADP oraz w pamięci pakietów na Catalyst 8300 QFP, gdy polityka dopasowuje pola nietypowe takie jak długość pakietu (`match length`) lub rekurencyjne next-hopy.',
          a: 'Układy Catalyst 9500 UADP korzystają z ograniczonej tabeli wejściowego Security/PBR TCAM (`show platform hardware fed switch active fwd-asic resource tcam utilization`); dodanie `match length` lub wyczerpanie TCAM powoduje przekazywanie pakietów PBR do CPU (`iosd`), załamując przepustowość. Routery Catalyst 8300 QFP wykonują elastyczny PBR i wieloetapowe śledzenie w DRAM pakietów bez limitów TCAM przełącznika, dzięki czemu znacznie bezpieczniej obsługują złożony WAN PBR.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Test `set ip next-hop` vs `set ip default next-hop` i przełączenie PBR przez IP SLA',
        objectives: [
          'Zweryfikować liczniki trafień PBR, porównać kolejność `next-hop` i `default next-hop` oraz wywołać automatyczny powrót przez IP SLA.'
        ],
        steps: [
          'Zastosuj `RM_PBR_GUEST` na `Vlan99` z `set ip next-hop verify-availability ... track 10` i potwierdź przyrost liczników w `show route-map`.',
          'Spinguj trasę wewnętrzną obecną w RIB używając `set ip next-hop` (nadpisuje RIB) vs `set ip default next-hop` (wygrywa RIB).',
          'Zablokuj ICMP do monitorowanego celu IP SLA; zweryfikuj przejście `show track 10` w `Down` i płynny powrót ruchu do standardowego RIB.'
        ]
      }
    }
  }
};
