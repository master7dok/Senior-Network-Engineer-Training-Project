window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.vendors['core-engineering'] = {
  name: 'Inżynieria rdzeniowa i wielowendorowa',
  tagline: 'Switching, OSPF/BGP/EVPN, ciemne włókna i optyka, Wi-Fi 7/8, Zero Trust, obserwowalność, automatyzacja i chmura hybrydowa',
  versionFocus: 'Standardy RFC · Optyka 400G/800G · Wi-Fi 7/8 (802.11be/bn) · Telemetria gNMI · Python/NetBox IaC (2026–2027)',
  categories: {
    'switching-l2-resilience': {
      name: 'Switching i odporność Layer 2',
      summary: 'Bezpętlowe topologie Layer 2, zbieżność RSTP/MSTP, LACP i Multi-Chassis LAG (MLAG/vPC/VSX), Q-in-Q, FHRP vs Anycast Gateway oraz bezpieczeństwo L2 z prędkością linii wraz z MACsec.'
    },
    'routing-ospf-bgp-evpn': {
      name: 'Routing — OSPF, BGP i EVPN-VXLAN',
      summary: 'Automaty stanów OSPF, LSA i diagnostyka błędów sąsiedztwa; 13-krokowy wybór ścieżki BGP, społeczności i RPKI ROV; fabryki nakładkowe MP-BGP EVPN-VXLAN.'
    },
    'dark-fiber-optics': {
      name: 'Ciemne włókna i sieci optyczne',
      summary: 'Mistrzostwo warstwy fizycznej: fizyka OS2 vs OM3/OM4/OM5, transceivery 10G–800G (SR/LR/ER/ZR+/BiDi), CWDM/DWDM/ROADM/EDFA, diagnostyka niskiej mocy RX i OTDR oraz ochrona <50 ms.'
    },
    'security-zero-trust': {
      name: 'Bezpieczeństwo sieci i architektura Zero Trust',
      summary: 'Makrosegmentacja (VRF/VLAN/Zone), mikrosegmentacja (SGT/EVPN-GBP/agenci hostowi), stateless vs stateful ACL, ZTNA oraz konwergencja SASE (NIST SP 800-207).'
    },
    'monitoring-observability': {
      name: 'Monitoring, analiza pakietów i obserwowalność',
      summary: 'Głęboka analiza pakietów w Wireshark (retransmisje TCP, Zero Window, PMTUD, TLS 1.3) oraz nowoczesna telemetria strumieniowa gNMI/OpenConfig vs starszy polling SNMP/SolarWinds/PRTG.'
    },
    'network-automation-iac': {
      name: 'Automatyzacja sieci i Infrastructure as Code',
      summary: 'Automatyzacja w Pythonie (Netmiko, Scrapli, NAPALM, Nornir), kolekcje Ansible Network, API NETCONF/RESTCONF/REST, NetBox jako Source of Truth oraz walidacja GitOps CI/CD.'
    },
    'cloud-hybrid-connectivity': {
      name: 'Łączność chmurowa i hybrydowa',
      summary: 'Routing BGP w AWS (VPC, Transit Gateway, Direct Connect, GWLB) oraz Azure (Virtual WAN, ExpressRoute, Azure Route Server), hybrydowy SD-WAN/IPsec i symetryczne wstawianie chmurowych NVA.'
    },
    'wireless-rf': {
      name: 'Sieci bezprzewodowe i architektura Wi-Fi 7/8',
      summary: 'Pełna ewolucja 802.11 od klasycznego 802.11 do Wi-Fi 7 (802.11be) i Wi-Fi 8 (802.11bn UHR), mechanika MU-MIMO/OFDMA/MLO/BSS Coloring, fizyka CSMA/CA (CCA/NAV/EDCA) i konfiguracja CLI.'
    },
    'multi-vendor-cli-reference': {
      name: 'Kompendium CLI 15 producentów (Switching, NOS, NGFW, ADC, DDI, SASE)',
      summary: 'Zestawienie operacyjnych ściągawek CLI (300 poleceń produkcyjnych) dla 10 platform przełączających/NOS oraz 5 platform NGFW, ADC, DDI i Cloud SASE.'
    }
  },
  subcategories: {
    'stp-rstp-mstp': {
      name: 'Zbieżność STP, RSTP i MSTP',
      summary: 'Mechanika elekcji Bridge ID, synchronizacja Proposal/Agreement w RSTP, burze TCN zalewające sieć ruchem unicast oraz regiony MSTP.'
    },
    'l2-loop-protection': {
      name: 'Zapobieganie pętlom L2 i ochrona łączy',
      summary: 'Zabezpieczanie topologii L2 za pomocą BPDU Guard, Root Guard, Loop Guard, UDLD/BFD, Storm Control i automatycznego odzyskiwania Err-Disable.'
    },
    'lag-mlag-architecture': {
      name: 'Agregacja łączy i Multi-Chassis LAG',
      summary: 'Negocjacja LACP (802.3ad/802.1AX), hashowanie przepływów i polaryzacja oraz architektury MLAG/vPC/VSX z dwoma płaszczyznami sterowania i ochroną przed split-brain.'
    },
    'vlans-qinq-fhrp': {
      name: 'VLAN, 802.1Q, Q-in-Q i FHRP',
      summary: 'Tagowanie IEEE 802.1Q, zagrożenia Native VLAN, operatorskie Q-in-Q (802.1ad) oraz porównanie HSRP, VRRP i Distributed Anycast Gateway.'
    },
    'l2-security-macsec': {
      name: 'Bezpieczeństwo Layer 2 i MACsec (802.1AE)',
      summary: 'Triada bezpieczeństwa pierwszego skoku (DHCP Snooping, DAI, IP Source Guard), Port Security oraz szyfrowanie liniowe IEEE 802.1AE MACsec.'
    },
    'ospf-deep-dive': {
      name: 'Dogłębna analiza OSPF i diagnostyka sąsiedztwa',
      summary: 'Maszyna stanów OSPFv2/v3, elekcja DR/BDR, typy obszarów i LSA 1–5/7, pułapki Reference Bandwidth, bezpętlowa redystrybucja i dokładne przyczyny błędów sąsiedztwa.'
    },
    'bgp-deep-dive': {
      name: 'Dogłębna analiza BGP, wybór ścieżki i RPKI',
      summary: 'Mechanika iBGP vs eBGP, 2/4-bajtowe ASN, 13-krokowy algorytm wyboru trasy, społeczności BGP (Standard/Extended/Large), walidacja RPKI oraz Graceful Restart.'
    },
    'evpn-vxlan-overlay': {
      name: 'Architektura nakładkowa EVPN-VXLAN',
      summary: 'Separacja Underlay/Overlay, enkapsulacja VXLAN, typy tras MP-BGP EVPN 1–5, Asymmetric vs Symmetric IRB, L2VNI/L3VNI i Distributed Anycast Gateway.'
    },
    'fiber-physics-standards': {
      name: 'Fizyka światłowodów i standardy kabli',
      summary: 'Geometria rdzenia OS2 (SMF) vs OM3/OM4/OM5 (MMF), dyspersja modowa vs chromatyczna oraz tłumienność odbicia szlifu UPC vs APC.'
    },
    'optical-transceivers-reach': {
      name: 'Transceivery optyczne i standardy zasięgu (10G–800G)',
      summary: 'Optyka SR, LR, ER, ZR/ZR+, obudowy SFP+/SFP28/QSFP28/QSFP-DD/OSFP, PAM4/RS-FEC, jednowłóknowe BiDi WDM oraz kable breakout.'
    },
    'dark-fiber-cwdm-dwdm': {
      name: 'Inżynieria ciemnych włókien, CWDM i DWDM',
      summary: 'Zwiększanie pojemności dzierżawionych włókien: pasywny CWDM vs siatka ITU DWDM, straty Mux/Demux, ROADM, EDFA, OSNR i kompensacja dyspersji.'
    },
    'optical-diagnostics-otdr': {
      name: 'Diagnostyka optyczna i analiza niskiej mocy RX',
      summary: 'Analiza telemetrii DOM/DDM, zanieczyszczenia czół złączy, straty na makrozgięciach, brudne patch-panele, odczyt wykresów OTDR i degradacja lasera.'
    },
    'optical-redundancy-protection': {
      name: 'Fizyczna redundancja optyczna i ochrona <50 ms',
      summary: 'Dywersyfikacja tras kablowych i SRLG, Optical Line Protection (OLP), przełączanie LACP + BGP multipath oraz detekcja BFD poniżej 50 ms.'
    },
    'segmentation-ztna-sase': {
      name: 'Segmentacja, mikrosegmentacja, ZTNA i SASE',
      summary: 'Przejście od obrony obwodowej do Zero Trust wg NIST SP 800-207, proxy tożsamościowego ZTNA, punktów obecności SASE oraz mikrosegmentacji East-West.'
    },
    'wireshark-packet-analysis': {
      name: 'Głęboka analiza pakietów w Wireshark',
      summary: 'Filtry przechwytywania (BPF) vs filtry wyświetlania, mechanika retransmisji TCP, zatory Zero Window, czarne dziury PMTUD oraz analiza TLS handshake.'
    },
    'telemetry-snmp-gnmi': {
      name: 'SNMPv3, IPFIX i telemetria strumieniowa gNMI',
      summary: 'Ograniczenia odpytywania SolarWinds/PRTG vs nowoczesna obserwowalność: SNMPv3 AuthPriv, NetFlow/IPFIX, gNMI/OpenConfig oraz Syslog TLS.'
    },
    'python-netbox-cicd': {
      name: 'Python, Ansible, API i NetBox GitOps',
      summary: 'Dobór narzędzi od CLI SSH (Netmiko/Scrapli) po API oparte na modelach (NETCONF/RESTCONF), współbieżność Nornir, NetBox SoT i potoki CI/CD Batfish/pyATS.'
    },
    'aws-azure-hybrid-cloud': {
      name: 'AWS, Azure i hybrydowa architektura NVA',
      summary: 'Korporacyjne wieloregionowe szkieletowe sieci chmurowe: TGW vs Azure vWAN, mechanika BGP Direct Connect vs ExpressRoute, Route Server oraz NVA.'
    },
    'wifi-standards-phy': {
      name: 'Ewolucja standardów Wi-Fi, MU-MIMO, OFDMA i MLO',
      summary: 'Wszystkie standardy IEEE 802.11 od 1997 roku do Wi-Fi 7 (802.11be) i Wi-Fi 8 (802.11bn UHR) oraz głęboka mechanika PHY/MAC dla MU-MIMO, OFDMA, Beamforming, BSS Coloring i MLO.'
    },
    'wifi-csmaca-vendor-tuning': {
      name: 'Fizyka pasma CSMA/CA i strojenie CLI u producentów',
      summary: 'Dlaczego Wi-Fi używa CSMA/CA zamiast CSMA/CD, mechanika CCA-SD/CCA-ED/NAV/RTS-CTS, kolejki WMM EDCA, Hidden/Exposed Nodes oraz CLI Cisco/Aruba/FortiAP/Mist/XIQ.'
    },
    'cli-ref-switching-nos': {
      name: 'Przełączniki kampusowe i Data Center NOS (10 producentów)',
      summary: '20 kluczowych poleceń operacyjnych dla przełączników kampusowych i DC: Cisco, Fortinet, HPE Aruba, Extreme, Ubiquiti, Juniper, Arista, NVIDIA Cumulus, Nokia SR Linux i Huawei VRP.'
    },
    'cli-ref-security-adc-sase': {
      name: 'CLI dla NGFW, ADC, DDI i Cloud SASE (5 producentów)',
      summary: 'Po 20 podstawowych poleceń diagnostycznych i operacyjnych dla Palo Alto PAN-OS, Check Point Gaia, F5 BIG-IP TMOS, Infoblox NIOS oraz Zscaler ZPA / Cloud Connector.'
    }
  },
  topics: {
    'stp-rstp-mstp-deep-dive': {
      title: 'Architektura STP, RSTP i MSTP, elekcja Root Bridge oraz burze TCN',
      overview: 'Nawet w nowoczesnych fabrykach leaf-spine i sieciach kampusowych Spanning Tree pozostaje kluczowym bezpiecznikiem Layer 2 chroniącym przed błędami fizycznego okablowania. Inżynier Senior musi rozumieć nie tylko wybór Root Bridge, ale i powody, dla których przestarzałe timery 802.1D niszczą współczesne aplikacje, jak Proposal/Agreement w 802.1w synchronizuje łącza w ułamku sekundy, jak TCN wywołują masowe czyszczenie tablic MAC i zalewanie sieci ruchem unicast oraz jak MSTP 802.1s skaluje się między producentami.',
      keyConcepts: [
        { term: 'Bridge ID (BID) i elekcja Root Bridge', detail: 'BID = 2-bajtowy Bridge Priority (krok 4096 + 12-bitowy Extended System ID / VLAN ID) + 6-bajtowy Base MAC. Wygrywa najniższy BID. Deterministyczny projekt przypisuje Primary Root na 4096, a Secondary Root na 8192 na przełącznikach rdzenia/agregacji.' },
        { term: 'Role i stany portów RSTP', detail: 'Role: Root (najlepsza ścieżka do Root), Designated (przesyłanie w głąb segmentu), Alternate (zapasowa droga do Root), Backup (zapas w segmencie współdzielonym). Stany uproszczone do Discarding, Learning i Forwarding.' },
        { term: 'Synchronizacja Proposal / Agreement', detail: 'Na łączach punkt-punkt full-duplex RSTP zastępuje 30-sekundowe oczekiwanie Listening+Learning jawnym uzgodnieniem: port Designated wysyła Proposal, przełącznik podrzędny blokuje pozostałe niebrzegowe porty Designated (sync), odsyła Agreement i natychmiast przełącza Root Port w Forwarding.' },
        { term: 'Burza TCN i zalewanie ruchem Unicast', detail: 'W RSTP tylko przejście portu niebrzegowego (non-edge) do stanu Forwarding generuje TC BPDU (nie sam spadek łącza). Odebranie TC czyści wpisy MAC na wszystkich pozostałych portach (poza edge i odbierającym), powodując przejściowy unknown unicast flooding w całym VLAN-ie.' },
        { term: 'Regiony MSTP i CIST/IST', detail: 'Przełączniki należą do tego samego regionu MST TYLKO wtedy, gdy identycznie zgadzają się 3 parametry: Region Name, Revision Number oraz skrót MD5 mapowania VLAN-do-Instance. Różnica choćby jednego bajtu tworzy granicę CST (Instance 0).' }
      ],
      architectureDetails: [
        'Rozstrzyganie remisów ścieżki: (1) Najniższy Root Bridge ID, (2) Najniższy łączny koszt do Root (32-bitowy `long`: 2000 dla 10G, 200 dla 100G, 20 dla 1T; unikaj 16-bitowego `short`, który wysyca się przy 10G!), (3) Najniższy Sender BID, (4) Najniższy Sender Port ID, (5) Najniższy Local Port ID.',
        'Porty brzegowe (PortFast / admin-edge): Każdy port dostępowy dla hostów MUSI być skonfigurowany jako edge, aby usypianie laptopów czy restarty PXE nie wywoływały TCN w całym kampusie.',
        'Interoperacyjność MSTP: Cisco PVST+/Rapid-PVST wysyła BPDU na `01:00:0c:cc:cc:cd`, natomiast standardowe RSTP/MSTP używa `01:80:c2:00:00:00`. Zawsze świadomie standaryzuj 802.1s MSTP lub RPVST+.',
        'Nowoczesny kampus: Ograniczaj zasięg awarii STP, przesuwając Layer 3 do warstwy dostępu/agregacji (Routed Access) lub zamykając L2 w fabrykach EVPN-VXLAN.'
      ],
      cliTitles: [
        'Deterministyczna konfiguracja MSTP rdzenia i portów brzegowych',
        'Równoważna konfiguracja MSTP i portów brzegowych w AOS-CX'
      ],
      comparisonTable: {
        title: 'Porównanie rodziny protokołów Spanning Tree',
        headers: ['Cecha', 'STP (802.1D)', 'RSTP (802.1w)', 'Rapid-PVST+', 'MSTP (802.1s)'],
        rows: [
          ['Czas zbieżności', '30–50 sekund (timery)', '< 1 sekundy (Proposal/Agree)', '< 1 sekundy na VLAN', '< 1 sekundy na Instance'],
          ['Liczba drzew', '1 globalne drzewo (CST)', '1 globalne drzewo', '1 na VLAN (obciążenie CPU)', 'N instancji dla grup VLAN'],
          ['Stany portów', 'Disabled/Blocking/Listening/Learning/Forwarding', 'Discarding / Learning / Forwarding', 'Discarding / Learning / Forwarding', 'Discarding / Learning / Forwarding'],
          ['Wyzwalacz TCN', 'Każde up/down -> przekaźnik do Root', 'Tylko non-edge do Forwarding', 'Tylko non-edge do Forwarding', 'Tylko non-edge do Forwarding'],
          ['Zgodność wielowendorowa', 'Uniwersalny (przestarzały)', 'Uniwersalny standard IEEE', 'Własnościowy Cisco + klony', 'Uniwersalny IEEE (wymaga zgodnego digestu)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Okresowe straty pakietów, wysokie użycie CPU przełączników i masowy unknown unicast flooding co kilka minut w VLAN-ie kampusowym',
          causes: [
            'Port dostępowy bez PortFast/admin-edge podpięty do niestabilnej karty sieciowej, stacji dokującej lub vSwitcha generuje ciągłe TCN BPDU.',
            'Każdy TCN czyści tablicę CAM w całej instancji STP, zmieniając przepływy unicast w broadcast do czasu ponownej nauki MAC.'
          ],
          resolution: [
            'Uruchom `show spanning-tree detail` (IOS-XE) lub `show spanning-tree mst`, sprawdzając liczniki zmian topologii i ostatni port źródłowy.',
            'Włącz `portfast edge` / `admin-edge` oraz `bpduguard` na wszystkich portach końcowych.'
          ]
        },
        {
          symptom: 'Suboptymalna ścieżka ruchu lub zablokowane łącza między dwoma przełącznikami MSTP o pozornie identycznych instancjach',
          causes: [
            'Nazwa regionu MST, numer rewizji lub mapa VLAN-do-Instance różnią się o choćby jeden VLAN, tworząc granicę regionu MST.',
            'Na granicy MST działa wyłącznie Instance 0 (CIST); ruch w Instance 1/2 nie może być niezależnie równoważony.'
          ],
          resolution: [
            'Porównaj `show spanning-tree mst configuration digest` na każdym przełączniku w regionie.',
            'Automatyzuj konfigurację regionu MST szablonami Ansible/NetBox, aby zapobiec dryfowi.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego niestabilność pojedynczego portu dostępowego może wywołać spowolnienie i zalewanie ruchem unicast w całym kampusie oraz jak RSTP temu zapobiega?',
          a: 'Jeśli port nie ma konfiguracji PortFast/edge, każde przejście do stanu Forwarding w RSTP (lub up/down w 802.1D) generuje Topology Change (TC). Przełączniki czyszczą nauczone adresy MAC na pozostałych portach, zmuszając sieć do zalewania ruchu unicast na wszystkie porty do chwili ponownej nauki MAC. Oznaczenie portu jako edge całkowicie tłumi generowanie TCN przy zmianach linku stacji roboczych.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób RSTP osiąga zbieżność poniżej sekundy bez czekania na timery Forward Delay?',
          a: 'Na łączach punkt-punkt full-duplex RSTP stosuje aktywny mechanizm Proposal/Agreement. Gdy port Designated chce przejść do Forwarding, wysyła BPDU z bitem Proposal. Przełącznik podrzędny blokuje swoje pozostałe niebrzegowe porty Designated (operacja sync) dla gwarancji braku pętli, odsyła Agreement BPDU i obie strony natychmiast przechodzą do Forwarding.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Symulacja niezgodności regionów MSTP i burzy TCN',
        objectives: [
          'Skonfigurować 3-przełącznikową topologię MSTP z deterministycznym Primary/Secondary Root dla Instance 1 i 2.',
          'Zmierzyć zbieżność Proposal/Agreement przy awarii uplinku.',
          'Porównać liczniki czyszczenia MAC od TCN na porcie zwykłym vs edge.'
        ],
        steps: [
          'Skonfiguruj wspólną nazwę regionu MST, rewizję 1 oraz podział parzystych/nieparzystych VLAN-ów między Instance 1 i 2 na wszystkich 3 przełącznikach.',
          'Zweryfikuj identyczność `show spanning-tree mst configuration` digest na każdym urządzeniu.',
          'Zmień rewizję na 2 na jednym przełączniku i zaobserwuj blokowanie na granicy CIST.',
          'Przywróć rewizję 1, zrestartuj port dostępowy bez `portfast edge` obserwując licznik TC, a następnie dodaj `portfast edge` i potwierdź zero TCN.'
        ]
      }
    },
    'l2-loop-protection-guards': {
      title: 'BPDU Guard, Root Guard, Loop Guard, UDLD i odzyskiwanie Err-Disable',
      overview: 'Sam protokół STP nie ochroni przed nieautoryzowanym przełącznikiem wpiętym w gniazdko biurowe, cichym jednokierunkowym przerwaniem włókna światłowodowego czy burzami rozgłoszeniowymi. Inżynier Senior wdraża warstwowe zabezpieczenia L2 dopasowane do konkretnych awarii wraz z kontrolowanym odzyskiwaniem err-disable.',
      keyConcepts: [
        { term: 'BPDU Guard vs BPDU Filter', detail: 'BPDU Guard natychmiast wyłącza port brzegowy (err-disabled) po odebraniu jakiegokolwiek BPDU. BPDU Filter na interfejsie po cichu blokuje wysyłanie/odbieranie BPDU i wyłącza STP na porcie — BARDZO NIEBEZPIECZNE, bo ukrywa pętle; stosuj tylko przy styku z niezaufanym operatorem.' },
        { term: 'Root Guard', detail: 'Konfigurowany na portach Designated skierowanych w dół (do warstwy dostępowej lub klienta). Odebranie lepszego BPDU przełącza port w stan Root-Inconsistent (blokowanie), chroniąc rolę Root Bridge, i automatycznie odblokowuje go po ustaniu lepszych BPDU.' },
        { term: 'Loop Guard', detail: 'Konfigurowany na portach nie-Designated (Root/Alternate). Jeśli BPDU nagle przestaną docierać (uszkodzone włókno RX lub zawieszony CPU sąsiada), Loop Guard nie dopuszcza do wygaśnięcia MaxAge i przejścia zablokowanego portu do Forwarding — przenosi go w Loop-Inconsistent.' },
        { term: 'UDLD (Unidirectional Link Detection)', detail: 'Protokół L2 dla światłowodów/miedzi wykrywający transmisję jednokierunkową (TX działa, RX martwy). Tryb Normal ostrzega lub reaguje przy niezgodności; Aggressive ponawia próby 8 razy co sekundę, po czym wprowadza port w err-disabled.' },
        { term: 'Automatyczne odzyskiwanie Err-Disable', detail: 'Automatycznie przywraca porty zablokowane przez bpduguard, udld czy link-flap po upływie zadanego czasu (np. 300 s), eliminując ręczne interwencje przy chwilowych zakłóceniach.' }
      ],
      architectureDetails: [
        'Zasada łączenia: Root Guard i Loop Guard wzajemnie się wykluczają na tym samym porcie — Root Guard stosuje się na portach Designated w dół, a Loop Guard na portach Root/Alternate w górę.',
        'UDLD vs Loop Guard: UDLD bada fizykę każdego pojedynczego łącza (wykrywa jednokierunkowe uszkodzenie nawet wewnątrz wiązki LACP, którą STP widzi jako jeden port logiczny!). Loop Guard działa per instancja STP. W rdzeniach światłowodowych często stosuje się oba jednocześnie.',
        'Storm Control: Sprzętowe progi dla broadcast/multicast/unknown-unicast (np. 5–10%) chronią CPU przełącznika podczas pętli L2 zanim zareaguje STP.'
      ],
      cliTitles: ['Bazowe utwardzenie krawędzi i rdzenia L2 (BPDU Guard, Loop Guard, UDLD, Err-Disable)'],
      comparisonTable: {
        title: 'Macierz mechanizmów ochrony Layer 2',
        headers: ['Mechanizm', 'Gdzie stosowany', 'Wyzwalacz', 'Stan wynikowy', 'Samoczynny powrót?'],
        rows: [
          ['BPDU Guard', 'Porty dostępowe / Edge', 'Odebranie dowolnego BPDU', 'Err-Disabled', 'Tylko z `errdisable recovery`'],
          ['Root Guard', 'Porty Designated w dół', 'Odebranie lepszego BPDU', 'Root-Inconsistent (Discarding)', 'Tak, gdy ustąpią lepsze BPDU'],
          ['Loop Guard', 'Światłowodowe uplinki Root / Alternate', 'Zanik BPDU (wygaśnięcie MaxAge)', 'Loop-Inconsistent (Discarding)', 'Tak, po powrocie BPDU'],
          ['UDLD Aggressive', 'Łącza światłowodowe P2P', 'Brak echa / łącze jednokierunkowe', 'Err-Disabled', 'Tylko z `errdisable recovery`'],
          ['BPDU Filter (interfejs)', 'Niezaufany styk (rzadko)', 'Brak — tłumi wszystkie BPDU', 'Forwarding (STP wyłączony!)', 'Nie (pętle NIE są blokowane)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Światłowodowy uplink pokazuje UP/UP na jednym przełączniku, DOWN na drugim lub przepuszcza ruch w jedną stronę, tworząc cichą pętlę STP',
          causes: [
            'Jedno włókno dupleksowego patchcordu LC jest złamane, brudne lub źle skrosowane, tworząc łącze jednokierunkowe.',
            'Bez UDLD czy limitu czasu LACP strona nadawcza przestaje otrzymywać BPDU i przełącza zablokowany port w Forwarding.'
          ],
          resolution: [
            'Sprawdź `show udld <int>` i `show interface <int> transceiver` pod kątem mocy RX (-40 dBm = brak światła).',
            'Włącz `udld aggressive` oraz `spanning-tree loopguard` na trunkach optycznych; wyczyść lub wymień wadliwy patchcord.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy stosować Root Guard, Loop Guard i BPDU Guard oraz czy Root Guard i Loop Guard mogą działać razem na tym samym porcie?',
          a: 'BPDU Guard trafia na porty końcowe hostów, aby natychmiast blokować obce przełączniki. Root Guard stosuje się na portach Designated skierowanych w dół, aby sąsiednie przełączniki nie przejęły roli Root Bridge. Loop Guard działa na portach Root/Alternate, zapobiegając odblokowaniu przy zaniku BPDU spowodowanym awarią jednokierunkową. Nie można ich włączyć razem na jednym porcie, bo Root Guard chroni porty Designated, a Loop Guard nie-Designated.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Testowanie BPDU Guard, Root Guard i odzyskiwania Err-Disable',
        objectives: [
          'Potwierdzić, że BPDU Guard blokuje port brzegowy po podpięciu przełącznika.',
          'Zweryfikować blokowanie przełącznika podrzędnego z Priority 0 przez Root Guard.',
          'Przetestować 30-sekundowe automatyczne odzyskiwanie errdisable.'
        ],
        steps: [
          'Skonfiguruj `errdisable recovery cause bpduguard` oraz `interval 30`.',
          'Podepnij przełącznik do portu z BPDU Guard i sprawdź `show interfaces status err-disabled`.',
          'Włącz `spanning-tree guard root` na trunku w dół i ustaw priority 0 na sąsiedzie; zaobserwuj stan `ROOT_INC` w `show spanning-tree`.'
        ]
      }
    },
    'lacp-mlag-vpc-vsx': {
      title: 'LACP (802.3ad / 802.1AX) i Multi-Chassis LAG (MLAG / vPC / VSX)',
      overview: 'Pojedyncze uplinki nie zapewniają odporności lub są blokowane przez STP. Agregacja łączy (LACP) łączy równoległe porty w jeden interfejs logiczny, a Multi-Chassis LAG (Cisco vPC, Arista MLAG, HPE Aruba VSX, Juniper MC-LAG/ESI-LAG) eliminuje pojedynczy punkt awarii przełącznika, pozwalając serwerowi lub przełącznikowi utworzyć jedną wiązkę LACP do dwóch niezależnych peerów.',
      keyConcepts: [
        { term: 'LACP Active vs Passive i timery', detail: 'Active wysyła ramki LACPDU aktywnie; Passive tylko odpowiada. Najlepsza praktyka: Active-Active po obu stronach (nigdy statyczny `mode on` w produkcji, bo błędne przepięcie tworzy cichą pętlę L2 lub blackhole). Fast LACP (1 s / timeout 3 s) wykrywa awarię w 3 s zamiast 90 s w trybie Slow.' },
        { term: 'Hashowanie równoważenia obciążenia i polaryzacja', detail: 'LACP hashuje ruch per-flow (nigdy round-robin, które przestawia kolejność pakietów TCP) po 5-krotce (MAC/IP/porty). Polaryzacja występuje, gdy sąsiednie warstwy używają tego samego ziarna hasha, pozostawiając połowę łączy pustą — rozwiązywana przez różne seedy lub Resilient Hashing.' },
        { term: 'MLAG / vPC / VSX — podwójna płaszczyzna sterowania', detail: 'W przeciwieństwie do stackowania (StackWise/VSF), gdzie dwa przełączniki dzielą jeden CPU/OS (awaria lub aktualizacja dotyka obu), MLAG/vPC/VSX utrzymują DWIE niezależne płaszczyzny sterowania, synchronizując jedynie stany MAC/ARP/IGMP/LACP System-ID przez ISL / Peer-Link.' },
        { term: 'Split-Brain i ochrona przed Dual-Active', detail: 'Jeśli Peer-Link/ISL ulegnie awarii przy działających obu przełącznikach, każdy uznaje partnera za martwego i oba nadają z tym samym wirtualnym MAC/LACP ID. Dedykowany pozapasmowy Peer-Keepalive wykrywa żywego partnera: Secondary zawiesza swoje porty MLAG, oddając ruch do Primary.' },
        { term: 'Reguła zapobiegania pętlom Peer-Link', detail: 'Aby nie zapętlić ruchu przy połączeniach active-active, ramka przychodząca przez MLAG Peer-Link/ISL NIE MOŻE opuścić lokalnego portu członkowskiego MLAG (może wyjść tylko na port orphan), chyba że lokalny port wiązki MLAG jest w stanie down.' }
      ],
      architectureDetails: [
        'Ryzyko portów Orphan: Urządzenia podłączone tylko do jednego peera MLAG tracą łączność przy jego restarcie lub izolacji — zawsze podłączaj krytyczne serwery i firewalle do obu peerów.',
        'Pułapka routingu nad vPC/MLAG: Zestawianie sąsiedztwa OSPF/BGP na SVI ponad MLAG Peer-Link może prowadzić do odrzucania pakietów przez regułę pętli Peer-Link — używaj dedykowanych łączy P2P L3 lub dedykowanych opcji Peer-Gateway/Routed-Sync.',
        'EVPN ESI-LAG (All-Active Multihoming): Nowoczesny, otwarty następca własnościowych MLAG/vPC/VSX. Dowolne 2–4 przełączniki leaf współdzielą Ethernet Segment Identifier (ESI) w BGP EVPN (Type 1 i Type 4) bez fizycznego kabla Peer-Link!'
      ],
      cliTitles: ['Wzorzec Arista MLAG oraz szybkich timerów LACP'],
      comparisonTable: {
        title: 'Stackowanie vs MLAG (vPC/VSX) vs EVPN ESI-LAG',
        headers: ['Cecha', 'Stackowanie (StackWise / VSF)', 'MLAG / vPC / VSX', 'EVPN ESI-LAG (RFC 7432)'],
        rows: [
          ['Płaszczyzna sterowania', 'Jeden wspólny CPU/OS', 'Dwie niezależne płaszczyzny sterowania', 'Niezależne płaszczyzny sterowania (N węzłów)'],
          ['Aktualizacja bez przestoju', 'Przestój (poza wsparciem ISSU)', 'Rolling upgrade bez utraty ruchu', 'Rolling upgrade bez utraty ruchu'],
          ['Wymagany Inter-Switch Link?', 'Dedykowane kable stack/VSF', 'Tak (Peer-Link + Keepalive)', 'Brak dedykowanego peer-linku'],
          ['Zależność od producenta', 'Identyczne modele jednego producenta', 'Para jednego producenta', 'Otwarty standard wielowendorowy'],
          ['Typowe zastosowanie', 'Szafy dostępowe kampusu', 'Rdzeń kampusu i pary leaf w DC', 'Nowoczesne fabryki Spine-Leaf EVPN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zespół kart sieciowych serwera w LACP zgłasza tylko 1 z 2 uplinków jako Active (drugi w Suspended lub Individual) na parze MLAG',
          causes: [
            'Niezgodność LACP System ID między peerami MLAG (brak synchronizacji MLAG).',
            'Niezgodność parametrów Type-1 (VLAN, MTU, STP, prędkość) między portami Peer 1 i Peer 2.',
            'Port serwera skonfigurowany statycznie zamiast LACP Active lub błędny numer Port-Channel.'
          ],
          resolution: [
            'Sprawdź, czy `show mlag` / `show vpc` / `show vsx status` raportuje Active/In-Sync.',
            'Uruchom `show lacp neighbor` oraz `show vpc consistency-parameters interface PoX` w celu znalezienia różnic VLAN/MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij, co dzieje się podczas awarii split-brain w MLAG / vPC i jak Peer-Keepalive zapobiega katastrofie sieciowej.',
          a: 'Gdy Peer-Link (ISL) pada przy obu działających przełącznikach, żaden nie wie, czy partner uległ awarii, czy zawiodło tylko połączenie między nimi. Bez keepalive oba pozostają Primary z tym samym wirtualnym LACP System ID i Active Gateway IP, co powoduje flapy MAC i utratę pakietów. Pozapasmowy Peer-Keepalive potwierdza, że partner żyje, po czym przełącznik Secondary automatycznie zawiesza swoje porty MLAG, kierując cały ruch przez Primary.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego statyczny EtherChannel (`mode on`) uznaje się za antywzorzec względem LACP (`mode active`)?',
          a: 'Tryb statyczny nie przeprowadza żadnego uzgodnienia. Jeśli technik omyłkowo przepnie jeden z 4 kabli do innego przełącznika lub błędnego VLAN-u, statyczna wiązka będzie dalej wysyłać ruch, tworząc cichą pętlę L2 lub czarną dziurę dla 25% przepływów. LACP wymienia System ID oraz Key w LACPDU i odrzuca niezgodne łącza.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Symulacja przełączenia MLAG i awarii Split-Brain',
        objectives: [
          'Zbudować parę MLAG/vPC/VSX z podwójnie podpiętym przełącznikiem podrzędnym na szybkich timerach LACP.',
          'Zmierzyć straty pakietów przy odłączeniu Peer-Linku podczas aktywnego Keepalive.'
        ],
        steps: [
          'Skonfiguruj Peer-Link, Keepalive (w VRF mgmt) i podwójny Port-Channel.',
          'Uruchom ciągły ping z hosta podrzędnego do bramy SVI.',
          'Wyłącz interfejsy Peer-Link przy działającym Keepalive; potwierdź zawieszenie portów MLAG na Secondary i ciągłość ruchu przez Primary.'
        ]
      }
    },
    'vlans-8021q-qinq-fhrp': {
      title: 'Trunking 802.1Q, Q-in-Q (802.1ad) i FHRP (HSRP vs VRRP vs Anycast Gateway)',
      overview: 'Sieci korporacyjne opierają się na izolacji 802.1Q VLAN, sieci operatorskie Metro Ethernet na podwójnym tagowaniu Q-in-Q (802.1ad), a hosty wymagają odpornej bramy domyślnej. Znajomość różnic między protokołami FHRP (HSRP/VRRP) a Distributed Anycast Gateway — oraz narzutu MTU w Q-in-Q — to fundament pracy architekta.',
      keyConcepts: [
        { term: 'Budowa tagu IEEE 802.1Q (4 bajty)', detail: 'Wstawiany między Source MAC a EtherType: 2-bajtowy TPID (`0x8100`) + 2-bajtowy TCI (3-bitowy PCP CoS QoS, 1-bitowy DEI, 12-bitowy VID 1–4094; 0 i 4095 zarezerwowane).' },
        { term: 'Native VLAN i atak Double-Tagging', detail: 'Ruch w Native VLAN opuszcza trunk bez tagu. Niezgodność Native VLAN po dwóch stronach łączy dwa różne VLAN-y! Dobra praktyka: ustawić Native VLAN na nieużywany pusty VLAN (np. 999) i globalnie wymusić `vlan dot1q tag native`.' },
        { term: 'Q-in-Q (802.1ad Provider Bridging)', detail: 'Dokleja zewnętrzny tag operatorski (S-TAG, TPID `0x88a8`) wokół wewnętrznego C-TAG klienta (`0x8100`), przenosząc do 4094 VLAN-ów klienta w jednym VLAN-ie operatora. Wymaga podniesienia L2 MTU do >= 1504/1522+ (lub 9000).' },
        { term: 'HSRP v2 vs VRRP v3', detail: 'HSRP to standard własnościowy Cisco (Active/Standby, UDP 1985, `224.0.0.102`, wywłaszczanie domyślnie wyłączone). VRRP to otwarty standard RFC 5798 (Master/Backup, IP Proto 112, `224.0.0.18`, wywłaszczanie włączone, natywne timery milisekundowe).' },
        { term: 'Distributed Anycast Gateway', detail: 'Stosowany w EVPN-VXLAN, Aruba VSX Active Gateway i Arista VARP. Każdy przełącznik leaf posiada IDENTYCZNY wirtualny IP i MAC bramy równocześnie — routując ruch lokalnie na wejściu bez zbędnego krążenia FHRP (tromboningu).' }
      ],
      architectureDetails: [
        'Zgodność FHRP + STP: Zawsze umieszczaj Active HSRP / Master VRRP na tym samym przełączniku co STP Root Bridge dla danego VLAN-u; inaczej ruch hostów niepotrzebnie przechodzi przez łącze między przełącznikami dystrybucji.',
        'Śledzenie uplinków (Object Tracking): Zawsze konfiguruj `track` dla łączy WAN/BGP (`decrement 30`), aby router po utracie wyjścia na świat oddał rolę Active/Master sprawnemu partnerowi.',
        'L2PT (Layer 2 Protocol Tunneling): Przy tunelowaniu ramek STP/CDP/LLDP klienta przez Q-in-Q operator przepisuje docelowy adres MAC na wejściu i odtwarza na wyjściu, aby STP klienta nie wpływał na sieć operatora.'
      ],
      cliTitles: ['Konfiguracja VRRP v3 z trackingiem uplinku oraz utwardzonym trunkiem 802.1Q'],
      comparisonTable: {
        title: 'Redundancja bramy: HSRP vs VRRP vs Distributed Anycast Gateway',
        headers: ['Cecha', 'HSRPv2', 'VRRPv3 (RFC 5798)', 'Distributed Anycast Gateway'],
        rows: [
          ['Standaryzacja', 'Własnościowy Cisco', 'Otwarty standard IETF', 'RFC 9135 (EVPN) / VARP / VSX Active GW'],
          ['Model przekazywania', 'Active / Standby (1 aktywny)', 'Master / Backup (1 aktywny)', 'All-Active na każdym Leaf/Peer'],
          ['Domyślne Preempt', 'Wyłączone', 'Włączone', 'Nie dotyczy (zawsze aktywny wszędzie)'],
          ['Przełączanie <1 s', '250–750 ms z BFD', 'Natywnie <1 s / BFD', 'Natychmiastowy routing lokalny + ECMP'],
          ['Tromboning ruchu', 'Możliwy przy rozbieżności z STP/vPC', 'Możliwy przy rozbieżności z STP/MLAG', 'Brak (routing w pierwszym skoku)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Duże transfery TCP zrywają przez operatorskie łącze Q-in-Q, podczas gdy małe pingi ICMP przechodzą poprawnie',
          causes: [
            'Przełączniki operatora lub klienta nie mają dodatkowych 4+ bajtów L2 MTU (1504+ bajtów) na jednoczesny C-TAG i S-TAG.',
            'PMTUD zawodzi przez blokowanie ICMP Fragmentation Needed lub ciche odrzucanie przerośniętych ramek w warstwie L2.'
          ],
          resolution: [
            'Sprawdź ścieżkę poleceniem `ping <ip> size 1500 df-bit`.',
            'Ustaw `system mtu 9216` (lub >= 1522) na wszystkich portach trunk i tunelowych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Distributed Anycast Gateway przewyższa HSRP/VRRP w nowoczesnym centrum danych Spine-Leaf?',
          a: 'HSRP i VRRP utrzymują wirtualny adres IP/MAC tylko na jednej centralnej bramie (lub parze vPC). W fabryce EVPN z 40 leafami ruch między podsieciami z Leaf-12 musiałby wędrować przez spine’y do centralnej bramy (tromboning). Dzięki Distributed Anycast Gateway wszystkie 40 leafów współdzieli lokalnie ten sam adres IP i MAC bramy, więc Leaf-12 routuje pakiet od razu na wejściu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium opóźnienia wywłaszczenia VRRP i Object Tracking uplinku',
        objectives: [
          'Skonfigurować VRRP między dwoma przełącznikami dystrybucji z monitorowaniem uplinku.',
          'Potwierdzić, że preempt delay zapobiega czarnej dziurze w trakcie zbieżności BGP/OSPF po restarcie.'
        ],
        steps: [
          'Skonfiguruj grupę VRRP 10 z priorytetem 120 na R1 i 100 na R2.',
          'Dodaj `track 1` monitorujący uplink WAN na R1 z obniżeniem priorytetu o 30.',
          'Wyłącz uplink WAN na R1 i potwierdź przejęcie roli Master przez R2 w ciągu 3 sekund.'
        ]
      }
    },
    'l2-security-dai-macsec': {
      title: 'DHCP Snooping, Dynamic ARP Inspection (DAI), IP Source Guard i MACsec (802.1AE)',
      overview: 'Bez First-Hop Security (FHS) dowolne przejęte urządzenie końcowe może uruchomić fałszywy serwer DHCP, zatruć tablice ARP dla ataku MitM lub podszyć się pod cudze IP/MAC. Na łączach ciemnych włókien WAN/DCI standard IEEE 802.1AE MACsec szyfruje każdą ramkę Ethernet z pełną prędkością linii (10G/100G/400G) bez narzutu i fragmentacji IPsec.',
      keyConcepts: [
        { term: 'DHCP Snooping i baza powiązań', detail: 'Oznacza uplinki jako Trusted, a porty dostępowe jako Untrusted. Blokuje pakiety DHCP Offer/ACK/NAK na portach niezaufanych i buduje żywą tablicę wiązań (MAC -> IP -> Lease -> VLAN -> Port) zasilającą DAI i IP Source Guard.' },
        { term: 'Dynamic ARP Inspection (DAI)', detail: 'Przechwytuje wszystkie zapytania i odpowiedzi ARP na portach untrusted, weryfikując zgodność Sender MAC-to-IP z tablicą DHCP Snooping (lub statycznymi ACL ARP dla serwerów). Limit prędkości ARP (np. 15 pps) chroni przed zalaniem ARP.' },
        { term: 'IP Source Guard (IPSG)', detail: 'Sprzętowo instaluje portowe ACL dopuszczające WYŁĄCZNIE pary IP/MAC obecne w bazie DHCP Snooping (lub statyczne wiązania `ip source binding`), blokując spoofing IP na poziomie L2.' },
        { term: 'Port Security', detail: 'Ogranicza maksymalną liczbę adresów MAC na porcie dostępowym (np. max 2 dla telefonu IP + PC) z reakcją Shutdown, Restrict lub Protect.' },
        { term: 'MACsec (IEEE 802.1AE i MKA 802.1X-2010)', detail: 'Zapewnia liniową poufność, integralność i ochronę przed powtórzeniami w warstwie L2 przy użyciu GCM-AES-128/256. Klucze są negocjowane dynamicznie przez MKA z PSK (switch-switch) lub EAP-TLS (host-switch), dodając jedynie 32 bajty narzutu.' }
      ],
      architectureDetails: [
        'Pułapka hostów ze statycznym IP: Włączenie DAI lub IPSG w VLAN-ie zawierającym drukarki lub serwery ze statycznym IP BEZ dodania wpisów `ip source binding` / `arp access-list` natychmiast odetnie je od sieci!',
        'Kwestia DHCP Option 82: Przełączniki domyślnie wstawiają Option 82 z `giaddr=0.0.0.0`, co sprawia, że część przekaźników DHCP odrzuca pakiety — wyłączaj `no ip dhcp snooping information option`, jeśli nie wymaga tego NAC.',
        'WAN MACsec nad łączem L2 operatora: Ramki MACsec używają EtherType `0x88E5`, a MKA — EAPoL (`0x888E`) na adres `01:80:c2:00:00:03`, który standardowe przełączniki L2 pochłaniają! W usługach E-Line używaj WAN-MACsec lub czystych ciemnych włókien/DWDM.'
      ],
      cliTitles: ['Triada First-Hop Security (Snooping + DAI + IPSG) oraz MKA MACsec między przełącznikami'],
      troubleshooting: [
        {
          symptom: 'Po włączeniu DHCP Snooping klienci wysyłają DHCP Discover, ale nigdy nie otrzymują adresu IP',
          causes: [
            'Uplink w stronę serwera DHCP / IP helper nie otrzymał konfiguracji `ip dhcp snooping trust`.',
            'Przełącznik wstrzyknął DHCP Option 82 z `giaddr=0.0.0.0`, przez co przekaźnik nadrzędny odrzuca żądanie.'
          ],
          resolution: [
            'Sprawdź `show ip dhcp snooping` i dodaj `ip dhcp snooping trust` na wszystkich uplinkach.',
            'Wyłącz wstrzykiwanie Option 82 (`no ip dhcp snooping information option`), jeśli nie jest wymagane.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego warto wybrać 802.1AE MACsec zamiast IPsec do szyfrowania 100G ciemnego włókna Data Center Interconnect?',
          a: 'IPsec działa w Layer 3 ze znacznym narzutem nagłówków, problemami fragmentacji i często wymaga drogich układów kryptograficznych lub obniża przepustowość. MACsec działa sprzętowo w warstwie PHY/ASIC na Layer 2 z pełną prędkością linii 100G/400G, submikrosekundowym opóźnieniem i zaledwie 32 bajtami narzutu, chroniąc cały ruch włącznie z ARP, LACP i BGP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Wdrożenie DHCP Snooping, DAI i IPSG ze statycznymi wyjątkami',
        objectives: [
          'Skonfigurować DHCP Snooping + DAI + IPSG w VLAN-ie dostępowym.',
          'Potwierdzić zablokowanie fałszywego statycznego IP/ARP przy poprawnym działaniu klienta DHCP.'
        ],
        steps: [
          'Włącz snooping i DAI w VLAN 10; ustaw uplink jako zaufany.',
          'Pobierz adres przez DHCP na kliencie i sprawdź wpis w `show ip dhcp snooping binding`.',
          'Zmień ręcznie IP na kliencie z pominięciem DHCP i zaobserwuj odrzucone ARP w `show ip arp inspection statistics`.'
        ]
      }
    },
    'ospf-adjacency-states-lsas': {
      title: 'Stany sąsiedztwa OSPF, elekcja DR/BDR, typy obszarów oraz LSA (1–5, 7)',
      overview: 'OSPF pozostaje dominującym protokołem IGP w kampusach i sieciach underlay. Inżynier Senior musi perfekcyjnie znać 8-stanową maszynę sąsiedztwa, powód zatrzymywania się routerów DROther w stanie 2-Way, propagację LSA 1–5 i 7 w obszarach Standard, Stub, Totally Stubby i NSSA, pułapkę domyślnego Reference Bandwidth 100 Mbps na łączach 10G/100G oraz zapobieganie pętlom redystrybucji.',
      keyConcepts: [
        { term: 'Stany sąsiedztwa OSPF (Down → Full)', detail: 'Down -> Attempt (tylko NBMA) -> Init (odebrano Hello bez własnego RID) -> 2-Way (własny RID w Hello sąsiada; tu następuje elekcja DR/BDR!) -> ExStart (negocjacja Master/Slave i sekwencji DBD) -> Exchange (wymiana nagłówków LSA) -> Loading (LSR/LSU/LSAck) -> Full (zsynchronizowana LSDB).' },
        { term: 'Elekcja DR / BDR i normalność stanu 2-Way', detail: 'Wybierane w segmentach Broadcast/NBMA, by zredukować liczbę relacji z O(n^2) do O(n). Wygrywa najwyższy priorytet (0 = brak udziału), potem najwyższy Router-ID. Brak wywłaszczania! DROther pozostają w `2-WAY/DROTHER` między sobą i osiągają `FULL` tylko z DR (`224.0.0.6`) i BDR.' },
        { term: 'Typy LSA (1, 2, 3, 4, 5, 7)', detail: 'Type 1 (Router LSA: łącza wewnątrz obszaru), Type 2 (Network LSA: generowane przez DR), Type 3 (Summary LSA: ABR między obszarami), Type 4 (ASBR Summary: trasa do ASBR), Type 5 (External LSA: trasy redystrybuowane E1/E2), Type 7 (NSSA External: tłumaczone na Type 5 przez ABR o najwyższym RID).' },
        { term: 'Typy obszarów (Stub, Totally Stubby, NSSA)', detail: 'Standard: dopuszcza 1–5. Stub: blokuje 4 i 5, ABR wstrzykuje Type 3 `0.0.0.0/0`. Totally Stubby: blokuje 3, 4, 5 — tylko Type 3 default! NSSA: blokuje zewnętrzne 4/5, ale pozwala lokalnemu ASBR tworzyć Type 7. Totally NSSA: blokuje 3, 4, 5 i dopuszcza lokalne Type 7 + Type 3 default.' },
        { term: 'Pułapka Reference Bandwidth (domyślne 100 Mbps)', detail: 'Wzór `Cost = 100 Mbps / Bandwidth`. Każde łącze >= 100 Mbps (1G, 10G, 100G, 400G) dostaje Cost = 1! Zawsze konfiguruj `auto-cost reference-bandwidth 1000000` (1 Tbps w Mbps) identycznie na WSZYSTKICH routerach OSPF.' }
      ],
      architectureDetails: [
        'Optymalizacja Point-to-Point: Ustawiaj `ip ospf network point-to-point` na wszystkich bezpośrednich łączach P2P L3 między dwoma routerami — pomija elekcję DR/BDR, eliminuje LSA Type 2 i przyspiesza zbieżność.',
        'Metryki zewnętrzne E1 vs E2: E2 (domyślnie) zachowuje stały koszt zewnętrzny (20) niezależnie od ścieżki wewnętrznej; E1 dolicza wewnętrzny koszt OSPF — wybieraj E1 przy wielu ASBR, aby ruch wychodził przez najbliższy brzeg.',
        'Zapobieganie pętlom redystrybucji: Wzajemna redystrybucja między OSPF a BGP/EIGRP na dwóch routerach brzegowych grozi pętlą (OSPF AD 110 bije iBGP AD 200 i EIGRP ext AD 170). Oznaczaj trasy tagami (`set tag`) i blokuj ich powrót.'
      ],
      cliTitles: ['Nowoczesny rdzeń OSPF 100G/400G oraz ochrona redystrybucji przed pętlami'],
      comparisonTable: {
        title: 'Zestawienie typów obszarów OSPF i filtrowania LSA',
        headers: ['Typ obszaru', 'Type 1 i 2', 'Type 3 Summary', 'Type 4 i 5 External', 'Type 7 NSSA', 'Wstrzykiwana trasa 0.0.0.0/0?'],
        rows: [
          ['Backbone (Area 0)', 'Tak', 'Tak', 'Tak', 'Nie', 'Tylko po konfiguracji'],
          ['Standard Area', 'Tak', 'Tak', 'Tak', 'Nie', 'Tylko po konfiguracji'],
          ['Stub Area', 'Tak', 'Tak', 'Blokowane', 'Nie', 'Tak (Type 3 od ABR)'],
          ['Totally Stubby', 'Tak', 'Blokowane (poza 0/0)', 'Blokowane', 'Nie', 'Tak (Type 3 od ABR)'],
          ['NSSA', 'Tak', 'Tak', 'Blokowane', 'Tak', 'Opcjonalnie (`default-information-originate`)'],
          ['Totally NSSA', 'Tak', 'Blokowane (poza 0/0)', 'Blokowane', 'Tak', 'Tak (Type 3 od ABR)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch w OSPF rozkłada się po równo między zapasowe łącze 1G a główne światłowodowe 100G',
          causes: [
            'Domyślne reference-bandwidth wciąż wynosi 100 Mbps, przypisując Cost=1 zarówno dla 1G, jak i 100G.'
          ],
          resolution: [
            'Wdróż spójnie `auto-cost reference-bandwidth 1000000` (1 Tbps) na każdym routerze OSPF (wtedy 100G=10, 1G=1000).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego widok sąsiada OSPF w stanie `2-WAY/DROTHER` jest całkowicie normalny i kiedy świadczy o błędzie?',
          a: 'W segmencie broadcast pełne sąsiedztwo FULL buduje się wyłącznie z DR i BDR. Routery DROther celowo zatrzymują się w `2-WAY` między sobą, aby uniknąć zbędnego zalewania LSA. Problem występuje tylko wtedy, gdy router nie dochodzi do FULL z DR/BDR lub gdy na łączu punkt-punkt omyłkowo zostawiono typ sieci Broadcast.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij różnicę między metryką OSPF External E1 a E2 i po co tagować redystrybuowane trasy.',
          a: 'E2 zachowuje stały koszt zewnętrzny bez uwzględniania kosztu wewnętrznego do ASBR, natomiast E1 sumuje koszt wewnętrzny z zewnętrznym, kierując ruch do najbliższego ASBR. Tagowanie tras zapobiega pętlom przy dwukierunkowej redystrybucji na parze routerów brzegowych, blokując powrót trasy do protokołu źródłowego.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium translacji NSSA Type-7 do Type-5 i Reference Bandwidth',
        objectives: [
          'Zaobserwować Type 7 LSA w obszarze NSSA i sprawdzić, który ABR tłumaczy je na Type 5.',
          'Zweryfikować naprawę ścieżek ECMP po zmianie reference-bandwidth.'
        ],
        steps: [
          'Skonfiguruj Area 10 jako NSSA z dwoma ABR podłączonymi do Area 0.',
          'Zredystrybuuj trasę statyczną wewnątrz Area 10 i sprawdź pojawienie się `O N2`/`O N1` w Area 10 oraz `O E2`/`O E1` w Area 0.',
          'Potwierdź, że translację Type-7 -> Type-5 wykonuje wyłącznie ABR o najwyższym Router-ID.'
        ]
      }
    },
    'ospf-adjacency-failures': {
      title: 'Dokładne przyczyny awarii sąsiedztwa OSPF (MTU, timery, typy sieci i RID)',
      overview: 'Jednym z najczęstszych zadań rekrutacyjnych i operacyjnych w NOC jest diagnoza, dlaczego sąsiad OSPF utknął w określonym stanie i nie osiąga FULL — albo osiąga FULL, lecz nie instaluje żadnych tras w RIB! Rozpoznanie objawu w `show ip ospf neighbor` oszczędza godziny podczas awarii.',
      keyConcepts: [
        { term: '1. Niezgodność MTU (zatrzymanie w EXSTART / EXCHANGE)', detail: 'OSPF przesyła IP MTU interfejsu w pakietach DBD. Gdy sąsiad A ma MTU 9000, a B ma 1500, pakiety Hello przechodzą (2-Way), po czym sesja utyka w EXSTART/EXCHANGE z ciągłymi retransmisjami DBD aż do resetu.' },
        { term: '2. Niezgodność Area ID (brak nawet stanu Init)', detail: 'Hello przenoszą 32-bitowy Area ID. Przy niezgodności (np. Area 0 vs Area 1) pakiety są odrzucane po cichu — sąsiad w ogóle nie pojawia się w `show ip ospf neighbor`.' },
        { term: '3. Niezgodność timerów Hello / Dead', detail: 'Oba interwały muszą zgadzać się CO DO SEKUNDY (domyślnie 10s/40s na Broadcast/P2P, 30s/120s na NBMA). W przeciwnym razie Hello są odrzucane przed Init.' },
        { term: '4. Niezgodność typu lub klucza uwierzytelniania', detail: 'Jeśli jedna strona stosuje MD5/HMAC-SHA-256, a druga Null lub inny Key-ID/klucz, Hello są odrzucane przed Init.' },
        { term: '5. Niezgodność Network Type (Broadcast vs Point-to-Point)', detail: 'KLASYCZNA PUŁAPKA! Broadcast (10s/40s) i Point-to-Point (10s/40s) mają IDENTYCZNE domyślne timery! Sąsiedztwo dochodzi do FULL — JEDNAK strona Broadcast oczekuje Type 2 Network LSA, którego P2P nie generuje, więc SPF nie wpisuje tras do tablicy routingu!' },
        { term: '6. Zduplikowany Router-ID', detail: 'Dwa bezpośrednio połączone routery z tym samym RID nie nawiążą sąsiedztwa; dwa odległe routery z identycznym RID wywołują ciągłe flapy i przeliczanie SPF w całym obszarze.' },
        { term: '7. Niezgodność flag Stub / NSSA', detail: 'Bity opcji E (External) i N (NSSA) w pakietach Hello muszą się zgadzać. Obszar Standard nie nawiąże relacji z obszarem Stub.' },
        { term: '8. Maska podsieci, Passive-Interface i ACL', detail: 'W sieciach Broadcast maska podsieci musi być identyczna. `passive-interface` wycisza Hello. ACL/CoPP blokujące `224.0.0.5` / `224.0.0.6` lub IP Proto 89 zrywają sąsiedztwo.' }
      ],
      architectureDetails: [
        'Ścieżka szybkiej diagnozy: (1) Sprawdź `show ip ospf interface` (Area, Network Type, Timers, Passive, Auth); (2) Sprawdź `show ip ospf neighbor`: pusto = Area/Timers/Auth/Mask/Stub/Passive/ACL; utknięcie w INIT = jednostronny multicast/ACL; utknięcie w EXSTART/EXCHANGE = MTU lub duplikat RID; FULL bez tras = Broadcast vs Point-to-Point!',
        'Pułapka MTU między producentami: Cisco porównuje IP MTU (1500), natomiast w Junos parametr `mtu` na interfejsie fizycznym obejmuje 14-bajtowy nagłówek Ethernet (`mtu 9014` odpowiada IP MTU 9000).'
      ],
      cliTitles: ['Szybkie polecenia diagnostyczne sąsiedztwa OSPF'],
      comparisonTable: {
        title: 'Ściąga diagnostyczna: Stan sąsiada OSPF -> Dokładna przyczyna',
        headers: ['Obserwowany stan sąsiada', 'Prawdopodobna przyczyna', 'Polecenie weryfikacji'],
        rows: [
          ['Brak sąsiada (pusto)', 'Area ID, Timers, Auth, Maska, Flaga Stub, Passive-Int, ACL na Proto 89', '`show ip ospf interface` / `show ip ospf stat error`'],
          ['Zatrzymane w INIT', 'Łączność jednostronna lub blokada multicast/unicast Hello', '`ping 224.0.0.5` / zrzut pakietów'],
          ['Zatrzymane w 2-WAY (wszystkie)', 'Wszystkie routery mają `ip ospf priority 0` (brak DR)', '`show ip ospf interface` (Priority 0)'],
          ['Zatrzymane w EXSTART / EXCHANGE', 'Niezgodność IP MTU lub duplikat Router-ID na łączu', 'Test MTU `show ip int` / `debug ip ospf adj`'],
          ['FULL, ale brak tras w RIB', 'Niezgodność Network Type (Broadcast vs Point-to-Point)', '`show ip ospf interface` (Network Type)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiad OSPF cyklicznie przełącza się między EXSTART a DOWN co ~40 sekund po zmianie łącza WAN',
          causes: [
            'Jeden router ma `ip mtu 9000`, a drugi `ip mtu 1500` (lub operator po drodze odrzuca większe pakiety DBD).'
          ],
          resolution: [
            'Wyrównaj IP MTU identycznie po obu stronach (`1500` lub `9000`) i sprawdź `ping <peer> size <mtu> df-bit`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Sąsiad OSPF utknął w stanie EXSTART/EXCHANGE. Jaka jest przyczyna nr 1 i dlaczego dzieje się to właśnie w tym stanie?',
          a: 'Niezgodność IP MTU. Pakiety Hello są małe i przechodzą przez Init oraz 2-Way. W ExStart/Exchange routery wymieniają pakiety DBD przenoszące pole IP MTU interfejsu. Jeśli router otrzyma DBD z innym MTU lub większy pakiet DBD zginie po drodze, wymiana zatrzymuje się w ExStart/Exchange.',
          difficulty: 'Senior'
        },
        {
          q: 'Dwa bezpośrednio połączone routery OSPF są w stanie FULL, ale żaden nie instaluje tras drugiego w tablicy routingu. Jak to możliwe?',
          a: 'Niezgodność Network Type — Broadcast po jednej stronie i Point-to-Point po drugiej. Oba mają domyślne timery 10s/40s i dochodzą do FULL, ale strona Broadcast szuka Type 2 Network LSA od DR, a strona P2P go nie generuje, przez co SPF odrzuca te trasy podczas budowy RIB.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Odtworzenie i diagnoza wszystkich 6 awarii OSPF',
        objectives: [
          'Zasymulować niezgodność MTU, timerów, obszaru, uwierzytelniania, passive-interface oraz Broadcast-vs-P2P.',
          'Zidentyfikować każdą z nich wyłącznie z `show ip ospf neighbor` i `show ip ospf interface`.'
        ],
        steps: [
          'Zestaw działające sąsiedztwo P2P w Area 0 między R1 i R2.',
          'Zmień IP MTU na R2 (`ip mtu 1400`) i zaobserwuj zatrzymanie w EXSTART.',
          'Przywróć MTU, przestaw R2 na `ip ospf network broadcast` przy `point-to-point` na R1; potwierdź stan FULL i brak tras w `show ip route ospf`.'
        ]
      }
    },
    'bgp-attributes-path-selection': {
      title: 'iBGP vs eBGP, ASN (2/4-bajtowe) oraz 13-krokowy wybór najlepszej ścieżki BGP',
      overview: 'BGP jest kręgosłupem routingu Internetu, wielochmurowych sieci WAN i fabryk EVPN. W odróżnieniu od IGP optymalizujących pasmo/opóźnienie, BGP jest protokołem sterowanym polityką atrybutów. Opanowanie 13-krokowego algorytmu Best-Path, reguły split-horizon iBGP / Route Reflectors oraz osiągalności Next-Hop to fundament roli Senior Network Engineer.',
      keyConcepts: [
        { term: 'Mechanika eBGP vs iBGP', detail: 'eBGP (różne AS): AD 20, domyślny TTL=1 (wymaga `ebgp-multihop` lub `ttl-security` dla loopbacków), dopisuje lokalny ASN do AS_PATH, nadpisuje NEXT_HOP na siebie. iBGP (ta sama AS): AD 200, multi-hop domyślnie, NIE zmienia AS_PATH ani NEXT_HOP (stąd potrzeba `next-hop-self`), egzekwuje split-horizon (nie przekazuje tras od iBGP do innych iBGP bez Route Reflector lub Confederations).' },
        { term: '2-bajtowe vs 4-bajtowe ASN (RFC 6793)', detail: 'Starsze 16-bitowe ASN (1–65535; prywatne 64512–65534). Współczesne 32-bitowe ASN (do 4 294 967 295; prywatne 4200000000–4294967294), zapisywane w `asplain` lub `asdot`. Zawsze standaryzuj `asplain`.' },
        { term: 'Kolejność wyboru ścieżki BGP (13 kroków)', detail: 'Warunek wstępny: Next-Hop osiągalny i brak pętli AS! Dalej: (1) Najwyższy Weight, (2) Najwyższy LOCAL_PREF (polityka wyjściowa AS), (3) Lokalnie wygenerowane, (4) Najkrótszy AS_PATH, (5) Najniższy Origin (IGP < EGP < ?), (6) Najniższy MED, (7) eBGP nad iBGP, (8) Najniższy koszt IGP do NEXT_HOP, (9) [Multipath przy `maximum-paths`], (10) Najstarsza ścieżka eBGP, (11) Najniższy BGP Router-ID, (12) Najkrótszy Cluster-List, (13) Najniższy IP sąsiada.' },
        { term: 'NEXT_HOP i `next-hop-self`', detail: 'Gdy router brzegowy odbiera prefiks po eBGP i wysyła go w iBGP, NEXT_HOP nadal wskazuje na zewnętrzny adres ISP. Jeśli sieć wewnętrzna nie zna tego styku /30, trasa jest oznaczona jako nieosiągalna (`inaccessible`)! Skonfiguruj `next-hop-self` na routerach ASBR.' }
      ],
      architectureDetails: [
        'Route Reflectors (RFC 4456): Eliminują pełną siatkę iBGP O(n^2). RR zapobiegają pętlom przez `ORIGINATOR_ID` i `CLUSTER_LIST`. Wdrażaj nadmiarowe pary RR poza ścieżką danych (lub jako inline spine RR).',
        'BGP Multipath (`maximum-paths`): Pozwala instalować wiele równorzędnych tras w FIB do kroku 8. W fabrykach eBGP spine-leaf z różnymi ASN włączaj `bgp bestpath as-path multipath-relax`.',
        'Deterministyczne porównywanie MED: Domyślnie MED porównuje się tylko między trasami z TEGO SAMEGO sąsiedniego AS; włącz `bgp deterministic-med`, aby wynik nie zależał od kolejności nadejścia aktualizacji.'
      ],
      cliTitles: ['Dwukanałowy styk korporacyjny eBGP (Local-Pref, AS-Prepend, Next-Hop-Self i Multipath)'],
      comparisonTable: {
        title: 'Zakres i rola kluczowych atrybutów ścieżki BGP',
        headers: ['Atrybut', 'Typ', 'Zakres', 'Wartość domyślna', 'Główna rola inżynierii ruchu'],
        rows: [
          ['Weight', 'Lokalny dla producenta', 'Tylko jeden router', '32768 (lokalny), 0 (otrzymany)', 'Szybkie lokalne nadpisanie'],
          ['LOCAL_PREF', 'Well-known Discretionary', 'Cała lokalna AS (iBGP)', '100', 'Steruje WYJŚCIOWYM wyborem łącza'],
          ['AS_PATH', 'Well-known Mandatory', 'Globalnie (eBGP)', 'Dopisuje lokalny ASN', 'Ochrona przed pętlami + sterowanie ruchem przychodzącym'],
          ['MED', 'Optional Non-transitive', 'Między sąsiednimi AS', '0 (lub metryka IGP)', 'Sugestia WEJŚCIA przy 2 łączach do jednego ISP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trasa BGP jest widoczna w `show bgp ipv4 unicast` od peera iBGP, ale brakuje znaku `>` (best) i nie trafia do RIB',
          causes: [
            'Adres IP NEXT_HOP jest nieosiągalny w lokalnym RIB/IGP (brak `next-hop-self` na ASBR).',
            'Polityka odrzucania tras RPKI Invalid (jeśli włączona).'
          ],
          resolution: [
            'Sprawdź `show bgp ipv4 unicast <prefix>` — poszukaj dopisku `(inaccessible)` przy Next-Hop.',
            'Skonfiguruj `next-hop-self` na sesjach iBGP na ASBR lub rozgłoś pasywnie styk brzegowy w IGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz, jak sterujesz ruchem wychodzącym oraz przychodzącym w BGP przy podłączeniu do dwóch różnych dostawców ISP.',
          a: 'Ruch wychodzący kontrolujemy w pełni: na trasach przychodzących z preferowanego ISP ustawiamy wyższy `LOCAL_PREF` (np. 200 vs 100). Ruch przychodzący zależy od decyzji obcych AS: na łączu zapasowym wydłużamy własny `AS_PATH` (`set as-path prepend`), na głównym rozgłaszamy bardziej szczegółowe `/24` obok agregatu `/23` lub sygnalizujemy społeczności BGP prosząc zapasowego ISP o obniżenie Local-Pref w jego szkielecie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego iBGP wymaga pełnej siatki lub Route Reflectorów, podczas gdy eBGP nie?',
          a: 'Ochrona przed pętlami w BGP opiera się na sprawdzaniu własnego ASN w `AS_PATH`. Ponieważ peery iBGP należą do tej samej AS i nie dopisują swojego ASN przy wymianie wewnętrznej, `AS_PATH` nie wykryłby pętli wewnątrz AS. Dlatego iBGP stosuje regułę split-horizon: tras od peera iBGP nie przekazuje się innym peerom iBGP bez Route Reflectorów (które dodają `ORIGINATOR_ID` i `CLUSTER_LIST`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Manipulacja wyborem ścieżki BGP i Next-Hop-Self',
        objectives: [
          'Zademonstrować błąd nieosiągalnego Next-Hop w iBGP i naprawić go przez `next-hop-self`.',
          'Sterować ruchem wychodzącym za pomocą Local-Pref i przychodzącym przez AS-Path Prepending.'
        ],
        steps: [
          'Zestaw eBGP na ASBR1 i ASBR2 z dwoma ISP oraz iBGP z Core-R3.',
          'Sprawdź `show bgp ipv4 unicast` na Core-R3 przed i po włączeniu `next-hop-self`.',
          'Ustaw LP 200 na ASBR1 (in) i 2x AS-Prepend na ASBR2 (out); zweryfikuj symetrię tras powrotnych.'
        ]
      }
    },
    'bgp-communities-rpki-graceful-restart': {
      title: 'Społeczności BGP, filtrowanie tras, RPKI (ROA/ROV), stany sesji i Graceful Restart',
      overview: 'Bezpieczeństwo i higiena operacyjna BGP w latach 2026–2027 wykraczają daleko poza podstawowy peering. Inżynierowie Senior/Principal stosują społeczności Standard, Extended i 96-bitowe Large Communities do skalowalnego tagowania polityk, egzekwują ścisłe filtrowanie i RPKI ROV przeciwko przejęciom tras (hijacks) oraz konfigurują Graceful Restart + BFD dla bezprzerwowych restartów płaszczyzny sterowania.',
      keyConcepts: [
        { term: 'Standard, Extended i Large Communities', detail: 'Standard (RFC 1997, 32 bity `ASN:Value`, plus `no-export`, `no-advertise`, `graceful-shutdown` RFC 8326). Extended (RFC 4360, 64 bity, np. Route-Targets `RT:65100:100` w MPLS/EVPN). Large Communities (RFC 8092, 96 bitów `GlobalAdmin:Local1:Local2` — w pełni obsługują 4-bajtowe ASN!).' },
        { term: 'RPKI (ROA i ROV — RFC 6811 / 8210)', detail: 'Route Origin Authorization (ROA) kryptograficznie wiąże prefiks i max-length z autoryzowanym ASN w bazach RIR. Routery łączą się protokołem RTR (RFC 8210) do lokalnego walidatora (Routinator/StayRTR/rpki-client) i oznaczają trasy jako Valid, NotFound lub Invalid — odrzucając Invalid.' },
        { term: 'Ścisłe filtrowanie prefiksów i Route-Maps', detail: 'Nigdy nie przyjmuj pełnej tablicy ani tras klientów bez limitu `maximum-prefix`, list IRR/RPKI i filtrów Bogon/RFC1918. Blokuj rozgłaszanie tras tranzytowych między dwoma ISP, by nie zostać przypadkowym tranzytem.' },
        { term: 'Maszyna stanów BGP (FSM)', detail: 'Idle (inicjalizacja) -> Connect (wysłano TCP 179 SYN) -> Active (błąd TCP, ponawianie/nasłuch) -> OpenSent (TCP zestawiony, wysłano OPEN) -> OpenConfirm (wymiana KEEPALIVE) -> Established (wymiana UPDATE).' },
        { term: 'Graceful Restart (RFC 4724): kiedy pomaga, a kiedy wydłuża czarną dziurę', detail: 'GR zachowuje wpisy FIB w sprzęcie ASIC WYŁĄCZNIE wtedy, gdy płaszczyzna sterowania BGP restartuje się przy sprawnej płaszczyźnie danych, utrzymując trasy jako stale do upływu `Restart Time`/`Stalepath Time` (np. `120s`/`360s`). **NIE gwarantuje zerowej utraty pakietów**: podczas **pełnej awarii węzła, łącza fizycznego lub uszkodzenia data plane** przestarzałe trasy w RIB/ECMP sąsiadów **wydłużają blackholing** aż do wygaśnięcia timerów! Stosuj sprzętowy C-bit BFD dla nagłych awarii oraz RFC 8326 `graceful-shutdown` (`65535:0`) przed planowaną konserwacją.' }
      ],
      architectureDetails: [
        'Graceful Shutdown (RFC 8326): Przed planowaną konserwacją routera brzegowego dodaj na wyjściu społeczność `65535:0` (`graceful-shutdown`), aby peery obniżyły Local-Pref do 0 i płynnie opróżniły ruch przed zamknięciem sesji.',
        'Utknięcie w Active vs Idle: Stan `Active` oznacza problem z zestawieniem TCP 179 (ACL/firewall, błędny IP, brak `update-source Loopback0` lub eBGP TTL=1 bez `ebgp-multihop`). Stan `Idle` zwykle wskazuje brak trasy do sąsiada lub przekroczenie `maximum-prefix`.',
        'BMP (BGP Monitoring Protocol, RFC 7854): Strumieniowanie tablic Adj-RIB-In przed i po politykach w czasie rzeczywistym do kolektorów (OpenBMP/pmacct) dla natychmiastowej widoczności flapów i naruszeń RPKI.'
      ],
      cliTitles: ['Walidacja RPKI ROV, Large Communities, Max-Prefix i Graceful Shutdown'],
      troubleshooting: [
        {
          symptom: 'Peer BGP krąży w kółko między Idle a Active lub utyka w OpenSent',
          causes: [
            'Utknięcie w Active: TCP 179 blokowany przez firewall/CoPP, brak `update-source Loopback0` lub brak `ebgp-multihop`.',
            'Zerwanie po OpenSent: niezgodność ASN, hasła MD5 lub niezgodne Address-Family capabilities (IPv4 vs EVPN).'
          ],
          resolution: [
            'Sprawdź `show bgp summary` oraz `show bgp neighbor <ip> | include Last reset`, aby odczytać dokładny kod błędu BGP NOTIFICATION (np. Cease/Max-Prefix, Bad Peer AS).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób RPKI Route Origin Validation (ROV) chroni przedsiębiorstwo lub operatora i jakie są 3 stany walidacji?',
          a: 'RPKI kryptograficznie weryfikuje poprzez rekordy ROA, czy dany ASN jest upoważniony do ogłaszania prefiksu. Router pobiera zwalidowane dane z lokalnego walidatora RPKI przez RTR (RFC 8210) i oznacza każdą trasę jako Valid (zgodny prefiks/max-length i ASN), Invalid (prefiks pokrywa się z ROA, lecz ASN lub długość maski narusza regułę — polityka odrzuca taką trasę jako hijack/pomyłkę) lub NotFound (brak opublikowanego ROA).',
          difficulty: 'Senior'
        },
        {
          q: 'Sąsiad BGP utknął w stanie `Active`. Co tak naprawdę oznacza `Active` i jakie są 4 główne przyczyny?',
          a: 'Active NIE oznacza działającej sesji — oznacza, że router aktywnie próbuje nawiązać połączenie TCP na port 179 i mu się to nie udaje. Główne przyczyny: (1) ACL/firewall blokuje TCP 179, (2) błędny `remote-as` lub adres IP sąsiada, (3) peering na loopbackach bez `update-source Loopback0`, (4) eBGP przez wiele skoków bez `ebgp-multihop`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Polityka odrzucania RPKI Invalid i BGP Graceful Shutdown',
        objectives: [
          'Skonfigurować route-map odrzucającą prefiksy RPKI Invalid i preferującą Valid nad NotFound.',
          'Przetestować płynne wygaszanie sesji społecznością `graceful-shutdown` (RFC 8326).'
        ],
        steps: [
          'Połącz router labowy FRR/IOS-XE z lokalnym serwerem testowym StayRTR/Routinator.',
          'Wstrzyknij fałszywy prefiks naruszający testowe ROA i potwierdź jego odrzucenie w `show bgp ipv4 unicast`.',
          'Nałóż `set community graceful-shutdown` w stronę peera i sprawdź natychmiastowy spadek Local-Pref do 0 po stronie sąsiada.'
        ]
      }
    },
    'evpn-vxlan-architecture': {
      title: 'Typy tras MP-BGP EVPN 1–5, VTEP, L2VNI/L3VNI i Distributed Anycast Gateway',
      overview: 'EVPN-VXLAN to niekwestionowany standard lat 2026–2027 dla wielowendorowych centrów danych i dużych fabryk kampusowych. Zastępując zalewanie L2 i Spanning Tree routowanym underlayem IP + płaszczyzną sterowania MP-BGP EVPN + enkapsulacją VXLAN UDP, fabryki skalują się horyzontalnie na dziesiątki leafów z deterministycznym ECMP, wielodostępnością i lokalnym routingiem Anycast.',
      keyConcepts: [
        { term: 'Separacja Underlay i Overlay', detail: 'Underlay: czysta fabryka L3 Leaf-Spine IP (zwykle eBGP RFC 7938 lub OSPF/IS-IS), zapewniająca osiągalność loopbacków VTEP z ECMP i MTU >= 9216 (VXLAN dodaje 50–54 bajty). Overlay: tunele VXLAN (UDP 4789) orkiestrowane przez MP-BGP EVPN (`l2vpn evpn`).' },
        { term: 'VTEP, L2VNI i L3VNI', detail: 'VTEP (VXLAN Tunnel Endpoint) terminuje tunele VXLAN na interfejsach Loopback leafów. L2VNI odwzorowuje domenę rozgłoszeniową L2 (VLAN -> VNI). L3VNI odwzorowuje routowany VRF tenanta (1 L3VNI na VRF) dla routingu między podsieciami w Symmetric IRB.' },
        { term: 'Typy tras EVPN 1–5', detail: 'Type 1 (Ethernet Auto-Discovery): szybka zbieżność i aliasing dla ESI all-active multihoming. Type 2 (MAC/IP Advertisement): rozgłaszanie MAC + opcjonalnego IP hosta (ARP suppression i mobilność /32). Type 3 (Inclusive Multicast): budowa list BUM (Ingress Replication) per L2VNI. Type 4 (Ethernet Segment): odkrywanie peerów ESI i elekcja Designated Forwarder. Type 5 (IP Prefix): rozgłaszanie prefiksów IP niezależnie od MAC.' },
        { term: 'Asymmetric vs Symmetric IRB (RFC 9135)', detail: 'Asymmetric IRB: leaf wejściowy routuje ze źródłowego L2VNI prosto do docelowego L2VNI, wymuszając obecność WSZYSTKICH VLAN-ów na WSZYSTKICH leafach. Symmetric IRB: leaf wejściowy routuje do wspólnego L3VNI tenanta, wysyła przez VXLAN z L3VNI, a leaf wyjściowy routuje z L3VNI do docelowego L2VNI — każdy leaf trzyma tylko lokalne VLAN-y!' },
        { term: 'ARP Suppression i Distributed Anycast Gateway', detail: 'Każdy leaf współdzieli identyczny IP oraz wirtualny MAC bramy Anycast. Ponieważ trasy Type 2 zawierają MAC i IP, leaf wejściowy lokalnie odpowiada na zapytania ARP (`ARP Suppression`), nie zalewając spine’ów ruchem BUM.' }
      ],
      architectureDetails: [
        'Obsługa ruchu BUM: Nowoczesne fabryki wybierają Ingress Replication (EVPN Type 3) zamiast multicastu PIM BiDir/Anycast-RP w underlayu — dramatycznie upraszczając utrzymanie.',
        'Mobilność MAC i detekcja duplikatów: Trasy Type 2 przenoszą Extended Community `MAC Mobility` z rosnącym numerem sekwencyjnym podczas vMotion VM z Leaf-1 na Leaf-2. Zbyt częste przeskoki (>5 razy w 180 s) zamrażają duplikat MAC, zatrzymując ciche pętle L2.',
        'Integracja Border Leaf: Border leafy rozgłaszają trasy zewnętrzne przez EVPN Type 5 wewnątrz fabryki i przekazują VRF-y na zewnątrz przez VRF-Lite (eBGP) do firewalli obwodowych, WAN czy bramek chmurowych.'
      ],
      cliTitles: ['Koncepcyjna konfiguracja EVPN-VXLAN Symmetric IRB na przełączniku Leaf'],
      comparisonTable: {
        title: 'Zestawienie typów tras MP-BGP EVPN (1–5)',
        headers: ['Typ trasy', 'Oficjalna nazwa', 'Przenoszone informacje', 'Główne zastosowanie operacyjne'],
        rows: [
          ['Type 1', 'Ethernet Auto-Discovery', 'ESI, VNI, etykieta VXLAN/MPLS', 'Aliasing All-Active multihoming i masowe wycofanie MAC'],
          ['Type 2', 'MAC/IP Advertisement', 'MAC, opcjonalnie IP, L2VNI (+L3VNI)', 'Nauka hostów, mobilność VM, ARP suppression, /32 w Symmetric IRB'],
          ['Type 3', 'Inclusive Multicast (IMET)', 'IP źródłowego VTEP, L2VNI', 'Automatyczna budowa list Ingress Replication dla ruchu BUM'],
          ['Type 4', 'Ethernet Segment', 'ESI, IP źródłowego VTEP', 'Odkrywanie peerów ESI oraz elekcja Designated Forwarder (DF)'],
          ['Type 5', 'IP Prefix', 'Prefiks/maska IP, Gateway IP, L3VNI', 'Czyste rozgłaszanie podsieci L3 i 0.0.0.0/0 z Border Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch L2 w tym samym VLAN-ie między Leaf-1 i Leaf-2 działa, lecz routing między podsieciami na różnych leafach zawodzi',
          causes: [
            'Brak powiązania VLAN-u L3VNI z VRF (`associate-vrf`) na jednym z leafów.',
            'MTU underlayu nadal wynosi 1500 zamiast >= 9216, odrzucając pakiety 1500B po enkapsulacji VXLAN.',
            'Niezgodność wirtualnego adresu MAC Anycast Gateway między leafami.'
          ],
          resolution: [
            'Sprawdź `show nve vni` i `show bgp l2vpn evpn route-type 2` / `route-type 5` pod kątem poprawnych route-target L3VNI.',
            'Przetestuj MTU między VTEP: `ping <remote-vtep> source <local-vtep> size 9000 df-bit`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj Symmetric IRB oraz Asymmetric IRB w EVPN-VXLAN i prześledź drogę pakietu w Symmetric IRB.',
          a: 'W Asymmetric IRB leaf wejściowy routuje ze źródłowego L2VNI od razu do docelowego L2VNI, przez co każdy leaf musi mieć wszystkie VLAN-y fabryki. W Symmetric IRB każdy leaf utrzymuje tylko lokalne VLAN-y plus wspólny L3VNI tenanta. Leaf wejściowy routuje Source-L2VNI -> Tenant-L3VNI, enkapsuluje w VXLAN z VNI=L3VNI i DstMAC=Router-MAC leafu wyjściowego, wysyła przez underlay IP, a leaf wyjściowy routuje L3VNI -> Destination-L2VNI.',
          difficulty: 'Principal'
        },
        {
          q: 'Które typy tras EVPN są niezbędne do podstawowej komunikacji L2+L3 z Ingress Replication i po co dodaje się Type 1 i Type 4?',
          a: 'Do podstawowego L2+L3 single-homed wystarczą Type 2 (MAC/IP hostów), Type 3 (lista BUM dla Ingress Replication) i Type 5 (prefiksy zewnętrzne/podsieci). Type 1 i Type 4 dochodzą przy multihomingu ESI-LAG: Type 4 wykrywa sąsiadów na wspólnym segmencie do elekcji Designated Forwarder, a Type 1 zapewnia aliasing (ECMP) oraz szybkie masowe wycofanie MAC po awarii łącza.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Inspekcja tras EVPN-VXLAN Type 2, Type 3 i Symmetric IRB',
        objectives: [
          'Zweryfikować osiągalność VTEP w underlayu i jumbo MTU.',
          'Zbadać trasy BGP EVPN Type 2, 3 i 5 podczas komunikacji hostów oraz migracji VM.'
        ],
        steps: [
          'Podnieś underlay eBGP Spine-Leaf oraz sesje `l2vpn evpn` między loopbackami.',
          'Uruchom ping między Host-A (VLAN 10, Leaf-1) a Host-B (VLAN 20, Leaf-2).',
          'Sprawdź `show bgp l2vpn evpn`, śledząc route-targety dla L2VNI (10010/10020), L3VNI (50001) oraz Router-MAC extended communities.'
        ]
      }
    },
    'smf-vs-mmf-dispersion': {
      title: 'Fizyka światłowodów jednomodowych (OS2) vs wielomodowych (OM3/OM4/OM5) i dyspersja',
      overview: 'Każdy pakiet pokonuje najpierw prawa fizyki optyki, zanim dotrze do tablicy BGP. Zrozumienie, dlaczego wielomodowe łącza VCSEL 850 nm załamują się po 100–400 m przy 100G/400G, dlaczego jednomodowe OS2 skaluje się od 10 km do tysięcy kilometrów oraz dlaczego połączenie zielonej wtyczki APC z niebieską UPC trwale niszczy sygnał, jest kluczowe w DC i sieciach metro.',
      keyConcepts: [
        { term: 'Światłowód jednomodowy OS2 (9/125 µm, żółty płaszcz)', detail: 'Wąski rdzeń 9 µm przepuszcza WYŁĄCZNIE jeden mod propagacji wiązki laserowej (1310 nm O-band / 1550 nm C-band), eliminując dyspersję modową. Typowe tłumienie ~0.35 dB/km przy 1310 nm i ~0.22 dB/km przy 1550 nm. Standard dla szkieletów, DCI, CWDM/DWDM.' },
        { term: 'Światłowód wielomodowy OM3 / OM4 / OM5 (50/125 µm)', detail: 'Szerszy rdzeń 50 µm przewodzi setki modów z tanich laserów VCSEL 850 nm. OM3 (2000 MHz·km), OM4 (4700 MHz·km), OM5 (szerokopasmowy 850–953 nm SWDM4). Zasięg ograniczony do ~70–150 m przy 100G/400G; stary OM1 62.5 µm jest przestarzały.' },
        { term: 'Dyspersja modowa, chromatyczna i polaryzacyjna (PMD)', detail: 'Dyspersja modowa: promienie odbijają się pod różnymi kątami w MMF i docierają w różnym czasie (zero w SMF). Dyspersja chromatyczna (CD): różne długości fal biegną z różną prędkością w szkle (~17 ps/nm·km przy 1550 nm). PMD: asymetria rdzenia rozszczepia polaryzacje na długich trasach 100G+.' },
        { term: 'Szlif złączy: UPC (niebieski) vs APC (zielony)', detail: 'UPC (Ultra Physical Contact) ma płaskie/wypukłe czoło 0° (-50 dB odbicia), standard w transceiverach Ethernet SFP/QSFP. APC (Angled Physical Contact) ma szlif pod kątem 8° (-60..-65 dB), stosowany w DWDM i EDFA. NIGDY nie łącz APC z UPC!' }
      ],
      architectureDetails: [
        'Zasada nowych centrów danych (2026–2027): Kładź magistrale jednomodowe OS2 między wszystkimi rzędami, halami i budynkami; MMF OM4/OM5 zostawiaj wyłącznie na krótkie <30 m połączenia w szafie lub kable DAC/AOC. OS2 obsłuży kolejno 10G, 100G, 400G i 800G na tym samym szkle.',
        'Polaryzacja w trunkach MPO/MTP (Type A, B, C): Optyka równoległa 100G-SR4/400G-SR8 używa 8/12/16-włóknowych złączy MPO. Pomylenie polaryzacji Type-A z Type-B spina TX z TX oraz RX z RX, dając brak światła na odbiorniku.'
      ],
      cliTitles: ['Sprawdzanie mocy optycznej poszczególnych linii (lanes) oraz kondycji FEC'],
      comparisonTable: {
        title: 'Porównanie standardów mediów światłowodowych',
        headers: ['Standard', 'Rdzeń / Płaszcz', 'Kolor płaszcza', 'Typowa długość fali', 'Zasięg 100G-SR4 / DR', 'Główne zastosowanie'],
        rows: [
          ['OM3', '50 / 125 µm MMF', 'Błękitny (Aqua)', '850 nm', '70 m (100G-SR4)', 'Starsze krótkie łącza w DC'],
          ['OM4', '50 / 125 µm MMF', 'Aqua / Fioletowy', '850 nm', '100 m (100G-SR4)', 'Krótkie połączenia ToR/serwer AOC/MPO'],
          ['OM5', '50 / 125 µm WB-MMF', 'Limonkowy', '850–953 nm (SWDM)', '150 m (SWDM4)', 'Ponowne użycie dupleksu MMF dla 40G/100G'],
          ['OS2', '9 / 125 µm SMF', 'Żółty', '1310 nm / 1550 nm', '500 m (DR) do 80–120+ km (ZR)', 'Kampus, DCI, DWDM, ciemne włókna']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowe łącze 100G-SR4 MPO pozostaje w stanie down/notconnect z mocą RX -40 dBm na wszystkich 4 liniach',
          causes: [
            'Niezgodność polaryzacji MPO (Type A vs Type B patchcordu/kasety) łącząca TX z TX.',
            'Niezgodność klucza key-up/key-down adaptera MPO lub zabrudzone czoło złącza MPO.'
          ],
          resolution: [
            'Sprawdź TX i RX na każdej linii (`show int trans details`) oraz potwierdź prostą polaryzację Type-B dla 40G/100G-SR4 MPO.',
            'Wyczyść czoła MPO czyścikiem MPO One-Click i skontroluj mikroskopem światłowodowym.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego jednomodowe OS2 przenosi 400G na dystansie 80 km, podczas gdy wielomodowe OM4 zawodzi już po ~100 metrach?',
          a: 'Światłowód wielomodowy ma szeroki rdzeń 50 µm, w którym światło biegnie setkami ścieżek (modów). Różne czasy dotarcia modów (dyspersja modowa) rozmazują szybkie symbole PAM4 już po ~100 metrach. OS2 ma rdzeń 9 µm prowadzący wyłącznie jeden mod, całkowicie eliminując dyspersję modową.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Kalkulacja budżetu tłumienności łącza optycznego',
        objectives: [
          'Obliczyć najgorsze tłumienie dla 12-kilometrowej trasy kampusowej OS2.'
        ],
        steps: [
          'Pomnóż 12 km × 0.35 dB/km (1310 nm) = 4.2 dB tłumienia włókna.',
          'Dodaj 4 pary złączy LC × 0.5 dB = 2.0 dB + 6 spawów × 0.1 dB = 0.6 dB + 3.0 dB zapasu na starzenie/naprawy = 9.8 dB całkowitej straty.',
          'Porównaj z budżetem 100GBASE-LR4 (~6.3–10.3 dB) i w razie małego zapasu wybierz ER4 (budżet 18 dB).'
        ]
      }
    },
    'transceivers-10g-400g-zr': {
      title: 'Transceivery optyczne i standardy zasięgu: od 10G do 400G/800G (SR, LR, ER, ZR/ZR+, BiDi)',
      overview: 'Wybór niewłaściwego transceivera marnuje dziesiątki tysięcy dolarów — albo wypala fotodiodę odbiornika na krótkim odcinku! Inżynier Senior musi płynnie poruszać się w ekosystemie optyki od 10G do 400G/800G: nazewnictwie (SR/DR/FR/LR/ER/ZR), modulacji PAM4 vs NRZ, obowiązkowym RS-FEC, jednowłóknowych wkładkach BiDi oraz koherentnych modułach 400ZR/ZR+.',
      keyConcepts: [
        { term: 'Oznaczenia zasięgu (SR, DR, FR, LR, ER, ZR/ZR+)', detail: 'SR (Short Reach, MMF 850 nm, 70–100 m), DR (Data Center Reach, SMF 500 m), FR (Far Reach, SMF 2 km), LR (Long Reach, SMF 10 km), ER (Extended Reach, SMF 30–40 km), ZR / OpenZR+ (80–120+ km koherentny DWDM 1550 nm — 400ZR wkłada się wprost do portów QSFP-DD/OSFP routera bez zewnętrznych transponderów!).' },
        { term: 'Obudowy (flota 2026–2027)', detail: '10G: SFP+ (NRZ). 25G: SFP28 (NRZ). 100G: QSFP28 (4×25G NRZ lub 1×100G-DR PAM4). 400G: QSFP-DD (8×50G PAM4, zgodny wstecznie z QSFP28) i OSFP (lepsze chłodzenie do 20+ W dla 400ZR+/800G). 800G: OSFP / QSFP-DD800 (8×100G PAM4).' },
        { term: 'PAM4 i korekcja błędów RS-FEC', detail: 'Linie 50G/100G używają PAM4 (4 poziomy amplitudy = 2 bity/symbol) o mniejszym marginesie SNR niż NRZ. Dlatego RS-FEC (CL91/CL108/CL119) jest OBOWIĄZKOWY na 25G/100G/400G; niezgodność trybu FEC (`rs-fec` vs `none`) utrzymuje port w stanie DOWN!' },
        { term: 'Jednowłóknowe transceivery BiDi (Bidirectional)', detail: 'Nadają i odbierają po JEDNYM włóknie dzięki dwóm długościom fal (np. 1270 TX / 1330 RX po stronie A oraz 1330 TX / 1270 RX po stronie B). Natychmiast podwajają pojemność wyczerpanych par włókien — wymagają wyłącznie sparowania A+B.' },
        { term: 'Kable Breakout i przesterowanie odbiornika', detail: 'Moduł 400G-DR4 QSFP-DD może dzielić się na 4×100G-DR rozdzielaczem MPO-4×LC. UWAGA KRYTYCZNA: Nigdy nie spinaj optyki ER (40 km) ani ZR (80 km) krótkim 2-metrowym patchcordem bez tłumika optycznego (10–15 dB), bo wysoka moc TX uszkodzi fotodiodę RX!' }
      ],
      architectureDetails: [
        'IP-over-DWDM z 400ZR / OpenZR+ (OIF): Koherentne transceivery DP-16QAM 400ZR/ZR+ wchodzą bezpośrednio w porty routerów Arista/Cisco/Juniper, generując strojone kanały C-band DWDM wprost na linię OLS/ROADM bez drogich mukspanderów.',
        'Monitorowanie Pre-FEC BER vs Post-FEC BER: Na łączach PAM4/koherentnych surowy Pre-FEC BER (np. 1e-5) jest korygowany przez RS-FEC do zera błędów Post-FEC. Rosnący Pre-FEC BER (w stronę 1e-3) ostrzega o degradacji włókna ZANIM wystąpi utrata pakietów!'
      ],
      cliTitles: ['Weryfikacja trybu FEC, Pre-FEC BER i koherentnego interfejsu 400G-ZR'],
      comparisonTable: {
        title: 'Zestawienie klas transceiverów, długości fal i zasięgów',
        headers: ['Klasa optyki', 'Prędkość / Obudowa', 'Włókno / Złącze', 'Długość fali', 'Maks. zasięg', 'Uwagi / Pułapki'],
        rows: [
          ['10GBASE-SR', '10G SFP+', 'MMF Duplex LC', '850 nm', '300 m (OM3) / 400 m (OM4)', 'Nie działa po jednomodowym SMF'],
          ['10GBASE-LR / BiDi', '10G SFP+', 'SMF Duplex LC (1-żyłowe BiDi)', '1310 nm (1270/1330)', '10 km (20–40 km BiDi)', 'BiDi wymaga przeciwnej pary U/D'],
          ['25GBASE-SR / LR', '25G SFP28', 'MMF / SMF Duplex LC', '850 / 1310 nm', '100 m / 10 km', 'Weryfikuj zgodność RS-FEC CL108'],
          ['100GBASE-SR4', '100G QSFP28', 'MMF MPO-12 (8 włókien)', '850 nm (4×25G)', '70 m OM3 / 100 m OM4', 'Wymaga polaryzacji MPO Type-B'],
          ['100GBASE-LR4 / CWDM4', '100G QSFP28', 'SMF Duplex LC', '1271–1331 / 1295–1309 nm', '2 km (CWDM4) / 10 km (LR4)', 'CWDM4 wymaga RS-FEC'],
          ['400G-FR4 / LR4', '400G QSFP-DD / OSFP', 'SMF Duplex LC', '4×100G PAM4 CWDM', '2 km (FR4) / 10 km (LR4)', 'Wysoki pobór mocy (~10–12 W)'],
          ['400ZR / OpenZR+', '400G QSFP-DD / OSFP', 'SMF Duplex LC (DWDM)', 'Strojona 1550 nm C-band', '80–120 km (ZR) / 500+ km (ZR+)', 'Koherentna DP-16QAM, wymaga EDFA/OLS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Łącze światłowodowe 25G lub 100G ma prawidłową moc światła (-3 dBm RX/TX), ale protokół pozostaje w stanie DOWN',
          causes: [
            'Niezgodność trybu FEC (np. jedna strona ma `rs-fec`, a druga `no-fec` lub `fc-fec`).',
            'Niezgodność prędkości/breakoutu lub podłączenie 100G-CWDM4 do 100G-LR4.'
          ],
          resolution: [
            'Sprawdź `show interface <int> capabilities` i `show interface <int> phy detail` po obu stronach.',
            'Wymuś jawnie identyczny FEC (`reed-solomon` / CL91/CL108) oraz zweryfikuj zgodność standardów optycznych (LR4 z LR4).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Spinasz dwa transceivery 100G czystym patchcordem, DOM raportuje -2.5 dBm mocy RX po obu stronach, a łącze pozostaje DOWN. Jakie są główne przyczyny?',
          a: 'Po pierwsze, niezgodność FEC (np. RS-FEC włączony tylko z jednej strony — częste w 25G/100G między producentami). Po drugie, niekompatybilne standardy optyczne o różnych długościach fal lub multipleksowaniu linii (np. 100G-CWDM4 vs 100G-LR4 albo 100G-DR vs 100G-FR4). Po trzecie, niezgodność trybu prędkości/breakout na porcie.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Audyt kompatybilności transceiverów i budżetu przesterowania',
        objectives: [
          'Zweryfikować zestawienie optyki pod kątem błędów FEC, parowania BiDi oraz ryzyka przesterowania odbiornika.'
        ],
        steps: [
          'Potwierdź, że BiDi-A (1270TX/1330RX) paruje się wyłącznie z BiDi-B (1330TX/1270RX).',
          'Oblicz, czy optyka 40 km ER4 (+2 dBm TX, próg przesterowania -2 dBm) na 500-metrowym patchcordzie wymaga tłumika LC 5–7 dB.',
          'Ujednolić politykę RS-FEC na wszystkich portach 25G/100G/400G.'
        ]
      }
    },
    'cwdm-dwdm-roadm-edfa': {
      title: 'Inżynieria ciemnych włókien, CWDM i DWDM (siatka ITU, ROADM, EDFA i DCM)',
      overview: 'Gdy przedsiębiorstwo lub operator dzierżawi nieoświetlone („ciemne”) włókno jednomodowe między centrami danych czy węzłami metro, puszczenie jednej szarej optyki 100G marnuje 99% pojemności szkła. WDM zwielokrotnia pojedynczą parę włókien do 8–96+ niezależnych kanałów optycznych 100G/400G/800G.',
      keyConcepts: [
        { term: 'Pasywny CWDM (odstęp 20 nm, 1270–1610 nm)', detail: 'Szerokie odstępy 20 nm (do 18 kanałów, zwykle 8 kanałów 1470–1610 nm) z niechłodzonymi laserami. Zero zasilania na pasywnych Mux/Demux! Ograniczenie: brak wzmocnienia EDFA (poza pasmem C), zasięg ograniczony stratą Mux (~2–3.5 dB/strona) + tłumieniem włókna do ~40–70 km.' },
        { term: 'DWDM i siatka ITU-T G.694.1 (100 / 50 GHz / Flex-Grid)', detail: 'Gęsto pakuje 40, 80 lub 96+ kanałów w paśmie C 1530–1565 nm (100 GHz ≈ 0.8 nm, 50 GHz ≈ 0.4 nm, Flex-Grid co 12.5 GHz dla superkanałów 400G/800G) z laserami stabilizowanymi termicznie lub koherentnymi.' },
        { term: 'ROADM (Reconfigurable Optical Add-Drop Multiplexer)', detail: 'Wykorzystuje przełączniki Wavelength Selective Switches (WSS) do zdalnego, programowego dodawania, wydzielania i kierowania fal DWDM w sieciach wielopunktowych bez wizyt techników.' },
        { term: 'EDFA (Erbium-Doped Fiber Amplifier) i OSNR', detail: 'Wzmacnia WSZYSTKIE fale DWDM pasma C jednocześnie w domenie optycznej co ~60–80 km bez konwersji O-E-O! Koszt: wnosi szum ASE, obniżając OSNR (Optical Signal-to-Noise Ratio).' },
        { term: 'Kompensacja dyspersji (DCM vs koherentny DSP)', detail: 'Starsze systemy 10G NRZ wymagały szpul kompensacyjnych DCF/DCM (~6–10 dB strat!). Współczesna optyka koherentna 100G/400G/800G kompensuje ogromną dyspersję chromatyczną matematycznie w procesorze DSP, czyniąc fizyczne DCM zbędnymi (a wręcz szkodliwymi!).' }
      ],
      architectureDetails: [
        'Pasywny DWDM DCI (< 60 km metro): Włóż optykę 100G/400G DWDM wprost do przełączników/routerów -> podepnij do pasywnego 40-kanałowego Mux/Demux (1U bez zasilania) -> jedna dzierżawiona para OS2. Łączna strata Mux+20 km włókna ~10 dB działa bez wzmacniaczy!',
        'OSC (Optical Supervisory Channel): Aktywne systemy DWDM używają pozapasmowego kanału zarządzania (1510 nm lub 1625 nm) poza oknem wzmacniania EDFA.'
      ],
      cliTitles: ['Konfiguracja strojonego kanału DWDM oraz sprawdzenie telemetrii Pre-FEC BER'],
      comparisonTable: {
        title: 'Opcje transportu na ciemnych włóknach: Gray vs CWDM vs DWDM',
        headers: ['Parametr', 'Optyka Gray (1310/1550 nm)', 'Pasywny CWDM', 'Pasywny DWDM', 'Aktywny DWDM (EDFA/ROADM)'],
        rows: [
          ['Kanałów na parę włókien', '1', '8–18 (skok 20 nm)', '40–96 (pasmo C)', '64–96+ (Flex-Grid C+L)'],
          ['Zasilanie na Mux?', 'Nie dotyczy', 'Nie (pasywny)', 'Nie (pasywny)', 'Tak (aktywne chassis + EDFA)'],
          ['Wzmocnienie EDFA?', 'Nie (1310 nm)', 'Nie', 'Tak (przy rozbudowie)', 'Tak (setki/tysiące km)'],
          ['Zasięg bez wzmacniacza', '10–80 km', '40–60 km', '40–70 km', '80–2000+ km (ze wzmocnieniem)'],
          ['Najlepsze zastosowanie', 'Pojedynczy link kampusowy', 'Budżetowe 8×10G metro', 'Opłacalne 400G metro DCI', 'Wielopunktowe SP / Long-haul DCI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowe koherentne łącze 400ZR DWDM nie zestawia się lub ma wysoki Pre-FEC BER na starszej trasie operatorskiej',
          causes: [
            'W torze optycznym pozostała stara szpula kompensacji dyspersji (DCM), wnosząc nieliniowe zniekształcenia fazowe i duże tłumienie.',
            'Szerokość pasma filtra starszego pasywnego Mux/ROADM (50 GHz) przycina szersze widmo ~60–75 GHz sygnału 400ZR.'
          ],
          resolution: [
            'Zweryfikuj szerokość kanału filtra (400ZR wymaga 75 GHz / 100 GHz Flex-Grid).',
            'Omiń fizyczne moduły DCM przy migracji trasy na koherentne moduły 100G+/400G.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego łącza DWDM można wzmacniać optycznie za pomocą EDFA, podczas gdy CWDM nie?',
          a: 'Wzmacniacze erbowe (EDFA) mają fizyczne pasmo wzmocnienia ściśle w zakresie 1530–1565 nm (pasmo C, oraz częściowo pasmo L). DWDM upakowuje 40–96 kanałów dokładnie w paśmie C, więc jeden EDFA wzmacnia wszystkie fale naraz. CWDM rozkłada kanały co 20 nm od 1270 do 1610 nm, przez co większość fal CWDM wypada poza zakresem wzmocnienia erbu.'
        }
      ],
      labExercise: {
        title: 'Projektowanie budżetu mocy i planu kanałów pasywnego DWDM',
        objectives: [
          'Zaprojektować pasywny 40-kanałowy link DWDM DCI na 28-kilometrowym pierścieniu metro.'
        ],
        steps: [
          'Policz całkowitą stratę toru: 28 km × 0.25 dB/km (1550 nm) = 7.0 dB + 2× Mux/Demux (po 3.5 dB = 7.0 dB) + 1.5 dB na spawy/patche + 3 dB zapasu = 18.5 dB.',
          'Sprawdź, czy budżet koherentnego modułu 100G/400G ZR+ (24–28 dB) z zapasem pokrywa 18.5 dB bez aktywnych EDFA.'
        ]
      }
    },
    'diagnosing-low-rx-otdr': {
      title: 'Diagnostyka niskiej mocy RX: DOM/DDM, inspekcja złączy, promień gięcia i wykresy OTDR',
      overview: 'Gdy poziom RX na ciemnym włóknie spada z -4 dBm do -19 dBm — powodując błędy CRC, skoki FEC i flapy BGP — początkujący od razu wymieniają wkładkę SFP na ślepo. Inżynier Senior izoluje usterkę metodycznie przy użyciu telemetrii DOM/DDM, miernika mocy, mikroskopu IEC 61300-3-35 oraz interpretacji śladów OTDR.',
      keyConcepts: [
        { term: 'Telemetria DOM / DDM (SFF-8472)', detail: 'Digital Optical Monitoring raportuje 5 parametrów na żywo: temperaturę, napięcie, prąd polaryzacji lasera TX Bias (rosnące mA oznaczają starzejący się laser!), moc nadawania TX (dBm) i moc odbioru RX (dBm) względem progów Warning/Alarm.' },
        { term: 'Brudne czoła złączy i patch-panele (przyczyna nr 1!)', detail: 'Rdzeń SMF 9 µm jest mniejszy niż drobina kurzu (~10–20 µm) czy tłuszcz z palca! Spięcie nieczyszczonego złącza wgniata brud w szkło, dając 1–10+ dB straty i silne odbicia. Zawsze czyść (One-Click) i oglądaj pod mikroskopem 200x/400x.' },
        { term: 'Makrozgięcia i przyciśnięcia kabla', detail: 'Zgięcie włókna OS2 poniżej minimalnego promienia (~30 mm) lub ściśnięcie opaską/drzwiami szafy powoduje ucieczkę światła z rdzenia. Charakterystyczny objaw: dłuższa fala 1550 nm traci ZNACZNIE więcej dB na zgięciu niż 1310 nm!' },
        { term: 'Interpretacja wykresu OTDR', detail: 'OTDR mierzy wsteczne rozpraszanie Rayleigha (dB) w funkcji odległości (km): (1) Równy spadek = tłumienie szkła (~0.22–0.35 dB/km); (2) Schodek w dół bez szpilki = spaw (~0.05–0.1 dB); (3) Szpilka w górę + schodek = złącze odbijające / brudny port; (4) Wielka szpilka i spadek w szum = przerwanie włókna; (5) Duży spadek gorszy przy 1550 nm niż 1310 nm = makrozgięcie!' },
        { term: 'Degradacja lasera TX transceivera', detail: 'Jeśli lokalny RX jest niski (-20 dBm), sprawdź TX Power oraz TX Bias po ZDALNEJ stronie! Jeśli zdalny TX spadł do -15 dBm przy wysokim Bias mA, pada zdalny laser, a nie światłowód.' }
      ],
      architectureDetails: [
        'Metodyczna izolacja w 5 minut: (1) Sprawdź DOM po OBU stronach (TX/RX/Bias). (2) Przetestuj lokalny SFP czystą krótką pętlą (z tłumikiem dla ER/ZR!). (3) Wyczyść i obejrzyj złącza w przełączniku i panelu. (4) Zmierz moc miernikiem OPM na punkcie demarkacji budynku, by oddzielić okablowanie wewnętrzne od trasy operatora. (5) Zleć pomiar OTDR operatorowi.',
        'Strefy martwe OTDR i szpula rozbiegowa: OTDR nie widzi usterek na pierwszych ~10–50 m (Event/Attenuation Dead Zone) z powodu nasycenia odbicia pierwszego złącza. Zawsze podłączaj szpulę rozbiegową 100–500 m przy pomiarach OTDR, aby wyraźnie ocenić pierwszy port patch-panelu.'
      ],
      cliTitles: ['Polecenia korelacji DOM/DDM oraz liczników błędów CRC'],
      comparisonTable: {
        title: 'Interpretacja zdarzeń na śladzie OTDR',
        headers: ['Sygnatura na wykresie OTDR', 'Znaczenie fizyczne', 'Typowa akceptowalna strata', 'Wymagana akcja'],
        rows: [
          ['Stałe liniowe opadanie', 'Normalne rozpraszanie w szkle', '0.22 dB/km (1550), 0.35 dB/km (1310)', 'Norma'],
          ['Mały schodek w dół bez szpilki', 'Nieodbijający spaw termiczny', '< 0.1 dB', 'Norma <= 0.15 dB; przespawać przy > 0.3 dB'],
          ['Szpilka w górę + schodek w dół', 'Złącze mechaniczne / patch-panel', '0.3 – 0.5 dB', 'Wyczyścić i zbadać jeśli > 0.75 dB'],
          ['Spadek na 1550 nm dużo większy niż 1310 nm', 'Makrozgięcie / przyciśnięty kabel', '0.5 – 15+ dB', 'Namierzyć metr i poluzować zacisk/drzwi'],
          ['Wysoka szpilka i spadek do szumu', 'Otwarte / przerwane włókno', '100% straty', 'Wysłać ekipę spawalniczą na dokładny metraż']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Łącze 10GBASE-LR zgłasza RX Power = -21.5 dBm (Low Alarm) i straty pakietów przy zdalnym TX Power = -1.8 dBm',
          causes: [
            'Zabrudzone czoło złącza LC w przełączniku lub na przełącznicy MDF.',
            'Zbyt ciasno zagięty patchcord w organizerze lub przygnieciony drzwiami szafy.',
            'Degradacja spawu lub częściowe uszkodzenie zewnętrznego ciemnego włókna.'
          ],
          resolution: [
            'Wyczyść ferrulę SFP i port patch-panelu czyścikiem One-Click i zweryfikuj pod mikroskopem.',
            'Sprawdź promienie gięcia patchcordu (<30 mm) lub wymień przewód.',
            'Zmierz poziom miernikiem OPM na demarku operatora; przy słabym sygnale z zewnątrz zgłoś zlecenie pomiaru OTDR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Łącze 10GBASE-LR gubi pakiety, a DOM pokazuje RX -22 dBm (norma -3 dBm). Przeprowadź mnie krok po kroku przez diagnostykę od szafy do operatora.',
          a: 'Najpierw sprawdzam DOM po OBU stronach: jeśli zdalny TX spadł lub wzrósł TX Bias, wymieniamy zdalny SFP. Gdy zdalny TX jest zdrowy (~ -2 dBm), tłumienie leży na torze. Sprawdzam liczniki CRC, czyszczę i oglądam mikroskopem lokalny SFP i patchcord (brud to przyczyna nr 1), oraz kontroluję zgięcia kabla. Następnie mierzę moc OPM na demarku budynku, by rozdzielić okablowanie wewnętrzne od trasy operatora; dla odcinka zewnętrznego wykonuję pomiar OTDR ze szpulą rozbiegową, aby namierzyć brudny panel, spaw, przerwę lub makrozgięcie (gdzie strata na 1550 nm przewyższa 1310 nm).'
        }
      ],
      labExercise: {
        title: 'Ćwiczenie diagnostyki progów DOM i czułości na makrozgięcia',
        objectives: [
          'Odczytać progi Warning/Alarm SFF-8472 i zmierzyć tłumienie zgięcia dla 1310 nm vs 1550 nm.'
        ],
        steps: [
          'Zbierz bazowe wartości `show int transceiver detail` (Temp, Bias mA, TX/RX dBm).',
          'Owiń testowy patchcord OS2 wokół trzpienia 15 mm i porównaj spadek dB na OPM dla 1310 nm i 1550 nm.',
          'Potwierdź wygenerowanie alarmu RX Low Warning w syslogu/SNMP przed zerwaniem linku.'
        ]
      }
    },
    'optical-redundancy-olp-bfd': {
      title: 'Dywersyfikacja tras światłowodowych, Optical Line Protection (OLP), LACP/BGP Multipath i BFD <50 ms',
      overview: 'Dzierżawa „dwóch niezależnych ciemnych włókien” od różnych operatorów nic nie daje, jeśli oba kable biegną tym samym przepustem pod mostem lub wchodzą do budynku tą samą studzienką (wspólna grupa ryzyka SRLG). Prawdziwa wysoka dostępność łączy fizyczną dywersyfikację tras z Optical Line Protection (OLP) lub L3 ECMP + BFD poniżej 50–150 ms.',
      keyConcepts: [
        { term: 'Prawdziwa dywersyfikacja fizyczna i audyt SRLG', detail: 'Wymagaj od operatorów map KMZ/GIS przebiegu włókien! Weryfikuj rozdzielność na poziomie: (1) Różnych kanałów ulicznych/mostów, (2) Różnych wejść do budynku (Północ/Południe), (3) Różnych pionów i pomieszczeń MDF, (4) Różnych kart liniowych i zasilań.' },
        { term: 'Optical Line Protection (OLP)', detail: 'Sprzętowy przełącznik optyczny 1+1 między transceiverem a dwoma trasami światłowodowymi. Dzieli światło TX 50/50 (-3.5 dB) na oba włókna i monitoruje RX na obu — przełączając mechanicznie/MEMS w <15–50 ms po przecięciu włókna głównego, całkowicie przezroczyście dla L2/L3.' },
        { term: 'Active/Active LACP i BGP ECMP', detail: 'Wydajniejsze pasmowo niż OLP: uruchom dwa niezależne łącza 100G/400G trasami Północ i Południe bezpośrednio do routerów rdzeniowych przez L3 BGP ECMP (uzyskując 200G aktywnego pasma zamiast 100G zapasu).' },
        { term: 'BFD (Bidirectional Forwarding Detection — RFC 5880)', detail: 'Lekki, sprzętowo odciążany protokół UDP (port 3784) działający np. co 50 ms × 3 = 150 ms (lub 10 ms × 3 = 30 ms). Niezbędny przy przejściu przez DWDM/urządzenia operatorskie, gdzie dalekie przecięcie kabla nie gasi lokalnego światła (brak propagacji LOS) — inaczej BGP czekałoby 90–180 s na Hold Timer!' }
      ],
      architectureDetails: [
        'Pułapka „cichego UP” na DWDM/transporcie: Jeśli Twój router wpina się w lokalny transponder DWDM lub NID operatora, a koparka przetnie kabel 10 km dalej, lokalny patchcord nadal ma światło lasera — port routera zostaje UP/UP! Bez BFD lub LFPT ruch wpada w czarną dziurę aż do wygaśnięcia timerów.',
        'Tryb BFD Echo vs Asynchronous: Async wymienia pakiety kontrolne dwukierunkowo; Echo zapętla szybkie pakiety przez płaszczyznę przekazywania sąsiada bez obciążania jego CPU.'
      ],
      cliTitles: ['Sprzętowy BFD <150 ms dla BGP i OSPF na ciemnym włóknie / DWDM'],
      comparisonTable: {
        title: 'Mechanizmy ochrony ścieżek optycznych i WAN',
        headers: ['Mechanizm', 'Warstwa', 'Czas przełączenia', 'Puste pasmo zapasowe?', 'Wykrywa pośrednie cięcie za DWDM/NID?'],
        rows: [
          ['Optical Line Protection (OLP)', 'Layer 1 optyczna', '15 – 50 ms', 'Tak (zapas 1+1)', 'Tak (monitoruje moc RX)'],
          ['LACP (szybkie timery 1s/3s)', 'Layer 2', '~3 sekundy', 'Nie (Active/Active)', 'Tak (timeout LACPDU)'],
          ['OSPF / BGP ECMP + BFD (50ms×3)', 'Layer 3', '~150 ms (30 ms przy 10 ms)', 'Nie (Active/Active ECMP)', 'Tak (test end-to-end L3)'],
          ['BGP bez BFD (domyślne timery)', 'Layer 3', '90 – 180 sekund', 'Zależy od projektu', 'Wolno (czeka na Hold Timer!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas awarii dalekiego odcinka DWDM ruch ginie przez 90+ sekund mimo posiadania zapasowej sesji BGP',
          causes: [
            'Sesja BGP działa na domyślnych timerach 60s/180s bez BFD.',
            'Lokalny transponder DWDM utrzymuje światło Ethernet w kierunku routera podczas awarii po stronie liniowej.'
          ],
          resolution: [
            'Włącz BFD (`interval 50 min_rx 50 multiplier 3`) powiązane z BGP (`fall-over bfd`) i OSPF.',
            'Aktywuj Link Fault Pass-Through (LFPT) na urządzeniach NID/transponderach operatora.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przerwanie światłowodu 20 km dalej może nie zgasić portu fizycznego na Twoim routerze i jak zagwarantować przełączenie poniżej sekundy?',
          a: 'Gdy router łączy się z pośrednim sprzętem optycznym (mukspanderem DWDM lub NID-em operatora), krótki patchcord między routerem a NID nadal świeci mimo przecięcia kabla w ulicy (brak propagacji LOS). Poleganie na timerach BGP oznacza 90–180 sekund przerwy. Wdrożenie end-to-end BFD (np. 50 ms × 3) wykrywa brak przekazywania L3 w 150 ms i błyskawicznie przełącza ścieżkę BGP/OSPF ECMP.'
        }
      ],
      labExercise: {
        title: 'Subsekundowe przełączenie BFD przez pośredni przełącznik L2',
        objectives: [
          'Wykazać, że odcięcie łącza pośredniego utrzymuje porty routerów w stanie UP/UP oraz potwierdzić przełączenie BFD <200 ms.'
        ],
        steps: [
          'Połącz R1 i R2 przez pośredni przełącznik L2 (symulacja NID/DWDM).',
          'Skonfiguruj eBGP z `fall-over bfd` (50 ms × 3) na ścieżce głównej oraz ścieżkę zapasową.',
          'Odepnij drugi koniec przełącznika pośredniego przy pingu co 10 ms i zmierz przejście BGP <200 ms.'
        ]
      }
    },
    'zero-trust-microsegmentation-sase': {
      title: 'Segmentacja korporacyjna, mikrosegmentacja, ACL, ZTNA i SASE (NIST SP 800-207)',
      overview: 'Współczesne włamania wykorzystują płaskie sieci wewnętrzne do ruchu poziomego (lateral movement) po przejęciu pojedynczego hosta. Architektura Zero Trust (NIST SP 800-207) likwiduje niejawne zaufanie oparte na podsieci IP czy lokalizacji, egzekwując ciągłą weryfikację tożsamości i kondycji urządzenia przez ZTNA/SASE dla użytkowników oraz mikrosegmentację dla ruchu East-West.',
      keyConcepts: [
        { term: 'Makrosegmentacja vs Mikrosegmentacja', detail: 'Makrosegmentacja izoluje duże domeny (Prod, Dev, PCI, IoT, Guest) przy użyciu VRF, VLAN i stref NGFW. Mikrosegmentacja izoluje pojedyncze serwery/kontenery nawet w TEJ SAMEJ podsieci przez TrustSec SGT, EVPN Group-Based Policy (GBP), PVLAN lub hostowych agentów eBPF.' },
        { term: 'Stateless ACL vs Stateful NGFW', detail: 'ACL na przełącznikach/routerach są bezstanowe (działają w TCAM z prędkością linii — wymagają jawnego dopuszczenia powrotnych portów efemerycznych lub `established`). NGFW śledzą pełny stan sesji, App-ID, User-ID i inspekcję TLS.' },
        { term: 'Zero Trust Network Access (ZTNA)', detail: 'Zastępuje przestarzałe pełnotunelowe VPN IPsec/SSL dające dostęp do całych podsieci RFC1918. Brokerzy ZTNA (PDP + PEP) weryfikują MFA oraz stan EDR i wystawiają proxy WYŁĄCZNIE do uprawnionej aplikacji L7 bez ujawniania wewnętrznych IP.' },
        { term: 'SASE (Secure Access Service Edge)', detail: 'Łączy sieć (SD-WAN) i chmurowy stos bezpieczeństwa (ZTNA, SWG, CASB, FWaaS, DLP) w globalnie rozproszonej sieci punktów PoP, eliminując zawracanie ruchu internetowego oddziałów przez centralne DC.' }
      ],
      architectureDetails: [
        'Filary NIST SP 800-207: (1) Wszystkie zasoby traktowane są jak usługi wymagające ochrony; (2) Cała komunikacja jest zabezpieczona niezależnie od lokalizacji; (3) Dostęp przyznawany per sesja wg zasady najmniejszych uprawnień; (4) Decyzja zależy od dynamicznej polityki tożsamości + zdrowia urządzenia; (5) Ciągły monitoring.',
        'Izolacja płaszczyzny zarządzania (CoPP i OOB Mgmt VRF): Stosuj Zero Trust wobec samej sieci — przenieś SSH/gNMI/RESTCONF do wydzielonego VRF OOB, ogranicz dostęp ACL-kami do hostów skokowych i chroń CPU przez CoPP.',
        'Różnica SSE i SASE: SSE (Security Service Edge) = chmurowy stos bezpieczeństwa (SWG + CASB + ZTNA + FWaaS). SASE = SSE + SD-WAN.'
      ],
      cliTitles: ['ACL infrastrukturalny z Object-Group oraz utwardzenie OOB Management'],
      comparisonTable: {
        title: 'Tradycyjny obwodowy VPN vs ZTNA / SASE',
        headers: ['Wymiar', 'Klasyczny obwód / IPsec VPN', 'ZTNA + SASE (2026–2027)'],
        rows: [
          ['Model zaufania', 'Niejawne zaufanie wewnątrz podsieci korporacyjnej', 'Zero niejawnego zaufania; weryfikacja tożsamości i stanu per sesja'],
          ['Zasięg rażenia', 'Swobodny ruch w podsieciach RFC1918', 'Dostęp wyłącznie do konkretnej aplikacji L7; wewnętrzne IP ukryte'],
          ['Ścieżka ruchu', 'Zawracanie (hairpin) przez firewalle centrali', 'Bezpośrednio do najbliższego chmurowego PoP SASE'],
          ['Podstawa polityk', 'Statyczne adresy IP i porty TCP/UDP', 'IdP User/Group + stan EDR + App-ID + kontekst']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Bezstanowy ACL na przełączniku blokuje ruch powrotny HTTPS do klientów, mimo że ruch wychodzący na TCP 443 jest dozwolony',
          causes: [
            'Bezstanowy ACL nie pamięta nawiązanych połączeń: pakiety powrotne wracają z portu źródłowego 443 na losowe porty efemeryczne (1024–65535).'
          ],
          resolution: [
            'Dodaj `permit tcp any eq 443 any established` (dopasowanie flag ACK/RST) w ACL powrotnym lub przenieś kontrolę międzysegmentową na stanowy NGFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij architektoniczną różnicę między tradycyjnym VPN IPsec a ZTNA oraz jak SASE łączy się z SD-WAN.',
          a: 'Klasyczny VPN wpuszcza zdalny laptop w firmową podsieć L3, ograniczoną jedynie zgrubnymi regułami firewalla — umożliwiając ruch poziomy po infekcji endpointu. ZTNA kończy sesję na brokerze, weryfikuje tożsamość (IdP/MFA) oraz stan EDR, a następnie proxy’uje dostęp wyłącznie do konkretnej aplikacji L7 bez przyznawania routingu L3. SASE spaja ten chmurowy stos bezpieczeństwa (SSE) z brzegowym SD-WAN w rozproszonych punktach PoP.'
        }
      ],
      labExercise: {
        title: 'Projekt wielowarstwowej makro- i mikrosegmentacji',
        objectives: [
          'Zaprojektować 3-warstwową segmentację sieci z VRF oraz mikrosegmentacją East-West.'
        ],
        steps: [
          'Wydziel osobne VRF dla Corp-Users, Prod-Apps, PCI-CDE i IoT/OT.',
          'Skieruj cały ruch między-VRF North-South przez nadmiarowe NGFW z inspekcją App-ID i TLS.',
          'Zdefiniuj reguły East-West wewnątrz Prod-Apps blokujące boczne połączenia SSH/DB między serwerami WWW.'
        ]
      }
    },
    'wireshark-tcp-tls-diagnostics': {
      title: 'Głęboka analiza pakietów w Wireshark: retransmisje TCP, Zero Window, TLS i filtry',
      overview: 'Gdy właściciele aplikacji obwiniają sieć („wszystko muli”), analiza pakietów dostarcza obiektywnych dowodów — pod warunkiem właściwego punktu przechwytywania i kontekstu. Inżynier Senior za pomocą Wireshark/tcpdump oraz liczników interfejsów oddziela straty pakietów w sieci (Dup ACK / Retransmissions), wysycenie bufora odbiorcy (`TCP Zero Window`), czarne dziury MTU/MSS, opóźnienia TLS i wąskie gardła aplikacji, pamiętając o ograniczeniach pojedynczego punktu zrzutu (SYN proxy, load balancery full-proxy, asymetria tras i dryf zegarów).',
      keyConcepts: [
        { term: 'Filtry przechwytywania (BPF) vs Filtry wyświetlania', detail: 'Filtry BPF (`tcpdump`/`dumpcap`, np. `host 10.1.1.5 and port 443`) działają w jądrze PRZED zapisem na dysk — niezbędne na łączach 10G/100G, by nie gubić ramek! Filtry wyświetlania (`ip.addr == ... && tcp.analysis.flags`) działają w GUI Wireshark.' },
        { term: 'TCP Retransmission vs Fast Retransmit (Dup ACK)', detail: '3+ duplikaty ACK (`tcp.analysis.duplicate_ack`) i natychmiastowy Fast Retransmit wskazują na pojedynczą stratę pakietu w locie przy przechodzeniu kolejnych pakietów. Retransmisja RTO (cisza 200 ms–1+ s) oznacza ciężkie przeciążenie, tail-drop lub flap łącza.' },
        { term: 'TCP Zero Window i Window Full (odróżnij endpoint od proxy)', detail: '`TCP Zero Window` (`tcp.analysis.zero_window`) oznacza, że bufor odbiorczy TCP osiągnął 0 bajtów z powodu zbyt wolnego odczytu danych przez proces aplikacji. Zawsze sprawdź jednak, czy nadawcą Zero Window jest docelowy serwer backendowy, czy pośredni firewall/load balancer typu full-proxy oczekujący na wolniejsze połączenie z serwerem.' },
        { term: 'Czarna dziura PMTUD i MSS Clamping', detail: 'Gdy pakiety 1500B z DF=1 trafiają w tunel IPsec/VXLAN/GRE o MTU 1400B, a firewall wycina ICMP Type 3 Code 4 (Fragmentation Needed), krótkie TCP SYN/ACK przechodzą, lecz przesył większych danych zawiesza się na stałe!' },
        { term: 'Inspekcja uzgodnienia TLS 1.2 vs TLS 1.3', detail: 'TLS 1.3 kończy handshake w 1-RTT i szyfruje nawet certyfikat serwera! Analizuj jawne pole `ClientHello` SNI (`tls.handshake.extensions_server_name`), ALPN (`h2`), obsługiwane wersje i krytyczne komunikaty `tls.alert_message.desc`.' }
      ],
      architectureDetails: [
        'Ograniczenia zrzutu jednopunktowego vs dwupunktowego: delta między `SYN` i `SYN-ACK` w jednym punkcie mierzy RTT wyłącznie od miejsca przechwytywania do odpowiadającego stosu TCP i z powrotem — obecność SYN proxy, IPS lub full-proxy LB kończy handshake lokalnie w <2 ms mimo 150 ms opóźnienia na dalszym łączu WAN; z kolei po stronie samego serwera `SYN`→`SYN-ACK` pokazuje niemal wyłącznie czas jądra (~0 ms), więc na serwerze bada się `SYN-ACK`→`ACK`. Czas żądanie→odpowiedź zawiera także wywołania baz danych i ewentualne retransmisje. Do precyzyjnej izolacji użyj zsynchronizowanych przez NTP/PTP zrzutów po stronie klienta i serwera.',
        'Praktyka SPAN / ERSPAN / EPC: lokalny port SPAN może gubić ramki przy przeciążeniu i zmieniać profil mikroszoków; na szybkich łączach używaj CLI `dumpcap` z buforem kołowym zamiast graficznego Wireshark.'
      ],
      cliTitles: ['Niezbędnik przechwytywania tcpdump oraz filtrów wyświetlania Wireshark'],
      comparisonTable: {
        title: 'Sygnatura w Wireshark -> Diagnoza (sieć vs endpoint)',
        headers: ['Objaw w Wireshark', 'Domena przyczyny', 'Znaczenie techniczne'],
        rows: [
          ['Delta `SYN` -> `SYN-ACK` (>100 ms po stronie klienta bez SYN proxy)', 'Sieć / Ścieżka odpowiedzi', 'Łączne opóźnienie propagacji w przód i powrotu lub kolejkowanie WAN (pojedynczy zrzut nie rozdziela kierunków)'],
          ['`Dup ACK` ×3 -> `Fast Retransmit`', 'Sieć / Interfejs', 'Utrata segmentu w locie (mikroskok tail-drop, błędy CRC, policer); porównaj punkty przechwytywania'],
          ['`TCP Zero Window` z serwera / LB', 'Stos odbiorcy / Aplikacja (lub Proxy)', 'Bufor odbiorczy pełny przez wolny odczyt aplikacji (CPU/dysk/DB); sprawdź czy to backend czy full-proxy LB'],
          ['`SYN` działa, duży transfer TLS/HTTP stoi', 'Path MTU / Tunel', 'Przerośnięte ramki DF=1 gubione na IPsec/GRE/VXLAN bez ICMP Frag Needed'],
          ['Natychmiastowy `TCP RST` po `SYN` lub `ClientHello`', 'Firewall / System hosta', 'Port zamknięty na serwerze lub NGFW/IPS aktywnie zrywa blokowaną sesję']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy łączą się przez VPN IPsec i widzą ekran logowania, ale ładowanie dużych stron wisi w nieskończoność',
          causes: [
            'Czarna dziura PMTUD: MTU tunelu wynosi ~1380–1420 B, klient wysyła 1500B z DF=1, a firewall blokuje ICMP Type 3 Code 4.'
          ],
          resolution: [
            'Potwierdź w Wireshark filtrem `ip.len > 1400` ciągłe retransmisje segmentów 1500B bez ACK.',
            'Włącz TCP MSS clamping (`ip tcp adjust-mss 1360`) na bramach tunelowych i przepuść ICMP Type 3 Code 4.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W zrzucie pakietów widzisz częste komunikaty `TCP Zero Window`, a po chwili `TCP Window Update`. Czy sieć gubi pakiety?',
          a: '`TCP Zero Window` jest wysyłany bezpośrednio przez stos odbiorcy, gdy jego bufor odbiorczy spada do 0 bajtów z powodu wolnego odczytu przez aplikację (CPU/dysk/blokada DB) — oznacza to, że segmenty faktycznie dotarły. Nie należy jednak wykluczać problemów sieciowych z jednego punktu zrzutu: potwierdź, czy nadawcą jest rzeczywisty serwer backendowy, czy pośredni firewall/load balancer full-proxy z zatorami po drugiej stronie, oraz sprawdź brak równoległych retransmisji.'
        }
      ],
      labExercise: {
        title: 'Triaging TCP w Wireshark i weryfikacja MSS Clamping',
        objectives: [
          'Zarejestrować symulowaną awarię MTU 1400B i potwierdzić zniknięcie retransmisji po włączeniu MSS clamping.'
        ],
        steps: [
          'Uruchom `dumpcap` podczas pobierania pliku 5 MB przez tunel GRE/IPsec o MTU 1400B z zablokowanym ICMP.',
          'Zidentyfikuj zablokowane ramki 1514B w Wireshark.',
          'Zastosuj `ip tcp adjust-mss 1360` na interfejsie tunelowym i sprawdź zmianę opcji SYN MSS na 1360 oraz natychmiastowe ukończenie transferu.'
        ]
      }
    },
    'solarwinds-vs-gnmi-observability': {
      title: 'Odpytywanie SolarWinds/PRTG vs nowoczesna obserwowalność (SNMPv3, IPFIX, gNMI/OpenConfig, Syslog TLS)',
      overview: 'Odpytywanie liczników co 5 minut przez SolarWinds lub PRTG po SNMP całkowicie przeocza subsekundowe mikroskoki przepełnienia buforów, krótkie flapy BGP i skoki Pre-FEC BER — jednocześnie obciążając CPU przełączników. Obserwowalność 2026–2027 przechodzi na strumieniową telemetrię push gRPC/gNMI w modelach OpenConfig YANG, rekordy IPFIX oraz szyfrowany Syslog over TLS.',
      keyConcepts: [
        { term: 'Ograniczenia klasycznego pollingu (SNMPv2c/v3 w SolarWinds/PRTG)', detail: 'Model pull SNMP odpytuje setki OID co 60–300 s, uśredniając 50-milisekundowe mikroskoki do płaskiego wykresu 40%! SNMPv2c wysyła community otwartym tekstem — tam gdzie SNMP jest jeszcze konieczne, wymuszaj wyłącznie SNMPv3 `authPriv` (SHA-256 + AES).' },
        { term: 'NetFlow v9 / IPFIX (RFC 7011)', detail: 'Eksportuje metadane przepływów (IP, porty, protokół, DSCP, ASN, bajty/pakiety, flagi TCP) z układów ASIC routerów do kolektorów (Kentik/Akvorado/ElastiFlow) na potrzeby planowania pojemności East-West, detekcji DDoS i analizy ruchu chmurowego.' },
        { term: 'Telemetria strumieniowa gNMI i OpenConfig YANG', detail: 'gRPC Network Management Interface (gNMI) używa HTTP/2 + Protobuf over TLS (`Subscribe` RPC), aby urządzenia same wysyłały ustrukturyzowany OpenConfig YANG cyklicznie (`SAMPLE` co 1–10 s) lub natychmiast przy zmianie (`ON_CHANGE` — awaria BGP/portu w <50 ms!).' },
        { term: 'Syslog over TLS (RFC 5425)', detail: 'Zastępuje zawodny, otwarty UDP 514 niezawodnym, wzajemnie uwierzytelnionym przesyłem TCP/TLS na porcie 6514 do systemów SIEM.' }
      ],
      architectureDetails: [
        'Nowoczesny stos obserwowalności: Urządzenia strumieniują gNMI (przez `gNMIc`, Telegraf lub Arista TerminAttr) do bazy szeregów czasowych (Prometheus / VictoriaMetrics / InfluxDB), a Grafana buduje dashboardy i alarmy do PagerDuty/Slacka.',
        'Neutralność OpenConfig: Zamiast utrzymywać 7 różnych drzew SNMP MIB dla BGP czy optyki DOM, OpenConfig definiuje jedną ujednoliconą ścieżkę np. `/interfaces/interface/state/counters` na Cisco, Arista, Juniper i Nokia.'
      ],
      cliTitles: ['Włączenie telemetrii gNMI over TLS, SNMPv3 AuthPriv i Syslog over TLS'],
      comparisonTable: {
        title: 'Klasyczny polling SNMP vs telemetria strumieniowa gNMI',
        headers: ['Cecha', 'SNMPv2c/v3 (SolarWinds / PRTG)', 'gNMI + OpenConfig Streaming Telemetry'],
        rows: [
          ['Model zbierania', 'Pull (kolektor odpytuje co 1–5 min)', 'Push (urządzenie strumieniuje po gRPC HTTP/2)'],
          ['Opóźnienie zdarzeń', 'Do 5 minut do kolejnego cyklu', 'Milisekundy (subskrypcja `ON_CHANGE`)'],
          ['Schemat danych', 'Różne MIB-y producentów / surowe OID', 'Ściśle typowane modele OpenConfig YANG'],
          ['Wpływ na CPU', 'Skoki CPU przy masowych zapytaniach walk', 'Niskie, stabilne zużycie przy protobuf'],
          ['Bezpieczeństwo', 'Otwarty tekst (v2c) lub AuthPriv (v3)', 'Natywny TLS / mTLS nad HTTP/2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Aplikacja zgłasza zrzuty TCP (tail-drops) o każdej pełnej godzinie, mimo że wykresy SolarWinds pokazują tylko 35% obciążenia łącza',
          causes: [
            '5-minutowe odpytywanie SNMP uśrednia ruch z 300 sekund, całkowicie ukrywając 500-milisekundowe mikroskoki zapełniające płytkie bufory portów.'
          ],
          resolution: [
            'Włącz wysokoczęstotliwościową telemetrię gNMI (1–5 s lub on-change) dla liczników `out-discards` i sprzętowych wskaźników wypełnienia kolejek.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego telemetria strumieniowa gNMI z OpenConfig wypiera odpytywanie SNMP w nowoczesnych sieciach 100G/400G?',
          a: 'SNMP używa modelu pull o długich interwałach (1–5 min), który gubi mikroskoki, obciąża CPU routerów podczas odczytu dużych tablic i różni się między producentami. gNMI wypycha typowane modele OpenConfig YANG przez stałe strumienie TLS/HTTP2 gRPC — zapewniając 1-sekundową ziarnistość oraz natychmiastowe powiadomienia `ON_CHANGE` o awariach BGP/portów w milisekundach według jednego schematu.'
        }
      ],
      labExercise: {
        title: 'Subskrypcja liczników OpenConfig za pomocą gNMIc',
        objectives: [
          'Odpytać i strumieniować na żywo stan interfejsów i BGP z wirtualnego przełącznika przez `gnmic`.'
        ],
        steps: [
          'Włącz `management api gnmi` na węźle labowym cEOS/IOS-XE.',
          'Uruchom `gnmic -a 10.250.0.10:6030 subscribe --path /interfaces/interface/state/counters`, obserwując strumień JSON.',
          'Wyłącz interfejs i zaobserwuj natychmiastowe powiadomienie `ON_CHANGE`.'
        ]
      }
    },
    'python-nornir-netbox-cicd': {
      title: 'Python (Netmiko, NAPALM, Nornir, Scrapli), Ansible, NETCONF/RESTCONF, NetBox i CI/CD',
      overview: 'Ręczne wklejanie konfiguracji przez SSH nie skaluje się i prowadzi do awarii. Inżynierowie sieciowi 2026–2027 budują potoki Infrastructure-as-Code (IaC): modelują stan docelowy w NetBox i Gicie, renderują konfiguracje w Jinja2, weryfikują topologię w Batfish/Containerlab, wdrażają atomowo przez Nornir/Scrapli/Ansible/RESTCONF i wykonują testy powdrożeniowe pyATS/pytest.',
      keyConcepts: [
        { term: 'Netmiko vs Scrapli vs NAPALM vs Nornir', detail: 'Netmiko: sprawdzona synchroniczna biblioteka SSH (+ TextFSM/Genie). Scrapli: nowoczesny ultraszybki SSH sync/async i NETCONF z czystym transportem. NAPALM: warstwa abstrakcji niezależna od producenta (`get_bgp_neighbors()`, `compare_config()`, `commit_config()`, `rollback()`). Nornir: wielowątkowy framework w czystym Pythonie (setki razy szybszy niż pętle Ansible YAML na 500+ urządzeniach).' },
        { term: 'Kolekcje Ansible Network', detail: 'Deklaratywne playbooki YAML z kolekcjami producentów (`cisco.ios`, `arista.eos`, `arubanetworks.aoscx`, `junipernetworks.junos`) przez `network_cli`, `httpapi` lub `netconf` — świetne do spójnego compliance Day-1/Day-2.' },
        { term: 'Parsowanie CLI vs NETCONF vs RESTCONF / REST', detail: 'Parsowanie CLI psuje się przy zmianie formatu tekstu. NETCONF (RFC 6241, XML nad SSH 830) zapewnia transakcyjne magazyny konfiguracji, blokady i confirmed-commit. RESTCONF (RFC 8040, JSON nad HTTPS 443) oferuje lekki dostęp REST do modeli YANG.' },
        { term: 'NetBox jako Source of Truth (SoT)', detail: 'Centralna autorytatywna baza danych (IPAM, szafy DCIM, okablowanie, optyka, VLAN, VRF, ASN, sesje BGP), z której Nornir/Ansible pobierają inwentarz przez GraphQL/REST API do generowania konfiguracji — sieć odzwierciedla NetBox, nigdy odwrotnie!' },
        { term: 'Sieciowy potok CI/CD (Pre-Flight + Post-Check)', detail: 'Git PR -> Linting (yamllint/ruff) -> Renderowanie z NetBox -> Walidacja w cyfrowym bliźniaku (Containerlab / Batfish) -> Wdrożenie kanarkowe -> Automatyczne testy pyATS/Suzieq/pytest (BGP Established, OSPF Full, zero CRC) -> Automatyczny rollback przy błędzie.' }
      ],
      architectureDetails: [
        'Idempotentność i wykrywanie dryfu: Automatyzacja musi być bezpieczna przy wielokrotnym uruchomieniu. Stosuj diffy `napalm` lub deklaratywne operacje YANG `replace` oraz codzienne zadania wykrywania dryfu między produkcją a Gitem/NetBoxem.',
        'Zarządzanie sekretami: Nigdy nie zapisuj haseł TACACS/API w Gicie! Pobieraj poświadczenia dynamicznie z HashiCorp Vault, CyberArk lub sekretów OIDC w czasie wykonania.'
      ],
      cliTitles: [
        'Wzorzec dynamicznego inwentarza Nornir + Scrapli + NetBox (Python)',
        'Zapytanie stanu operacyjnego RESTCONF przez curl / Python'
      ],
      comparisonTable: {
        title: 'Macierz doboru narzędzi i protokołów automatyzacji sieci',
        headers: ['Narzędzie / Protokół', 'Transport / Format', 'Mocna strona', 'Najlepsze zastosowanie'],
        rows: [
          ['Netmiko / Scrapli', 'SSH CLI (+ async w Scrapli)', 'Działa na każdym starszym i nowym OS', 'Szybka diagnostyka i nieustrukturyzowane CLI'],
          ['NAPALM', 'SSH / eAPI / NETCONF', 'Ujednolicone gettery + `compare/commit/rollback`', 'Wielowendorowe wdrożenia z diffem i rollbackiem'],
          ['Nornir', 'Wielowątkowy Python', '100× szybszy od Ansible przy 500+ urządzeniach', 'Orkiestracja na dużą skalę i logika pod NetBox'],
          ['Ansible Collections', 'Deklaratywny YAML', 'Niski próg wejścia; idempotentne moduły', 'Standaryzowany compliance Day-1/Day-2 i CI'],
          ['NETCONF / RESTCONF', 'XML (SSH 830) / JSON (HTTPS)', 'Walidowane schematy YANG, transakcje i locki', 'Natywny IaC oparty na modelach danych']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skrypt automatyzacji zawiesza się bez końca lub rzuca błąd `Pattern not detected` podczas wysyłania konfiguracji po SSH',
          causes: [
            'Polecenie wyświetla stronicowanie `--More--` albo prosi o interaktywne potwierdzenie (`[confirm]`, `y/n`).',
            'Zmiana hostname w trakcie skryptu Day-0 psuje wzorzec regex wykrywania znaku zachęty.'
          ],
          resolution: [
            'Upewnij się, że `terminal length 0` jest wysyłane automatycznie, używaj `expect_string` do potwierdzeń albo przejdź na NETCONF/RESTCONF bez promptów CLI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NetBox w połączeniu z Nornir/Ansible jest lepszy niż statyczne pliki YAML `host_vars` w Gicie?',
          a: 'Statyczne pliki YAML szybko dezaktualizują się po ręcznych przepięciach czy zmianach IP. NetBox pełni rolę relacyjnego Source of Truth, wymuszając unikalność adresacji, powiązania portów i ról urządzeń. Nornir lub Ansible odpytują API NetBox dynamicznie w locie, dzięki czemu każdy wygenerowany sąsiad BGP, VLAN i opis portu odpowiada stanowi faktycznemu, a CI/CD może zweryfikować zmiany w cyfrowym bliźniaku przed produkcją.'
        }
      ],
      labExercise: {
        title: 'Zautomatyzowany potok Pre-Check / Config Diff / Post-Check',
        objectives: [
          'Zbudować skrypt Nornir + NAPALM pobierający stan BGP, proponujący diff NTP/SNMPv3, wdrażający go i cofający zmianę przy błędzie testu.'
        ],
        steps: [
          'Zdefiniuj 2 wirtualne przełączniki w inwentarzu z atrybutami NetBox/YAML.',
          'Pobierz `napalm_get` (`bgp_neighbors`, `facts`) jako pre-flight.',
          'Uruchom `napalm_configure(dry_run=True)`, sprawdź dokładny diff, wdróż konfigurację i potwierdź zachowanie liczby sesji BGP Established.'
        ]
      }
    },
    'aws-azure-directconnect-expressroute': {
      title: 'AWS (VPC, TGW, Direct Connect) i Azure (vWAN, ExpressRoute, Route Server) + hybrydowe NVA',
      overview: 'Inżynier Senior projektuje spójne ścieżki hybrydowe łączące lokalne centra danych i oddziały SD-WAN z chmurami AWS i Azure. Biegłość w Transit Gateway vs Virtual WAN, Direct Connect VIF vs ExpressRoute, przełączaniu BGP oraz symetrycznym wpinaniu chmurowych NVA wyróżnia architektów gotowych na środowiska wielochmurowe.',
      keyConcepts: [
        { term: 'AWS VPC, Transit Gateway (TGW) i Direct Connect (DX)', detail: 'VPC nie routują tranzytowo domyślnie — Transit Gateway pełni rolę zarządzanego regionalnego hubu L3 z izolowanymi tablicami TGW Route Tables (Prod/Dev/Shared/Inspection). Direct Connect łączy on-prem przez Private VIF (1 VPC), Public VIF lub Transit VIF -> Direct Connect Gateway (DXGW) -> wieloregionowe TGW.' },
        { term: 'Azure Virtual WAN (vWAN), ExpressRoute i Route Server', detail: 'Azure Virtual WAN to zarządzana przez Microsoft globalna sieć tranzytowa hub-and-spoke łącząca VNet, ExpressRoute, S2S VPN i User VPN z Routing Intent do inspekcji NGFW. Poza vWAN **Azure Route Server** działa jako zarządzany BGP Route Reflector w Hub VNet, pozwalając NVA/SD-WAN dynamicznie wymieniać trasy z SDN Azure bez ręcznych UDR!' },
        { term: 'BGP nad Direct Connect / ExpressRoute i zapasowy IPsec', detail: 'Zawsze uruchamiaj parę nadmiarowych łączy DX/ExpressRoute w dwóch różnych punktach POP. Projektuj BGP Local-Pref / AS-Path / LPM symetrycznie, aby ruch powrotny nie dzielił się asymetrycznie między DX a zapasowy IPsec przez Internet!' },
        { term: 'Wstawianie firewalli chmurowych (GWLB i symetria)', detail: 'Stanowe NVA (Palo Alto/Fortinet) w AWS/Azure zrywają ruch przy asymetrii między strefami AZ! AWS **Gateway Load Balancer (GWLB)** rozwiązuje to enkapsulacją GENEVE (UDP 6081) z lepkim hashowaniem 5-tuple; Azure zapewnia symetrię przez vWAN Secured Hub / Azure GWLB.' }
      ],
      architectureDetails: [
        'Limity BGP w AWS Direct Connect: DX wymusza eBGP TTL=1, posiada limit 100–200 prefiksów na Private/Transit VIF (agreguj podsieci on-prem, bo przekroczenie limitu zrywa sesję BGP!) i obsługuje BFD (`300 ms × 3`).',
        'Specyfika Azure ExpressRoute: Każdy obwód natywnie tworzy dwie redundantne sesje BGP (Primary i Secondary MSEE); limit tras to 4 000 (standard) lub 10 000 (FastPath/Global Reach), więc również agreguj prefiksy na brzegu.',
        'Globalny IPAM bez NAT: Planuj rozłączną adresację w NetBox (`10.100.0.0/16` AWS, `10.110.0.0/16` Azure, `10.0.0.0/16` on-prem) dla czystego routingu BGP bez nakładek CIDR.'
      ],
      cliTitles: ['Peering eBGP lokalnego routera brzegowego z AWS Direct Connect + zapasowy IPsec'],
      comparisonTable: {
        title: 'Hybrydowy tranzyt w chmurze: AWS vs Azure',
        headers: ['Komponent', 'Odpowiednik w AWS', 'Odpowiednik w Azure', 'Kluczowa uwaga operacyjna'],
        rows: [
          ['Zarządzany hub tranzytowy', 'AWS Transit Gateway (TGW)', 'Azure Virtual WAN (vWAN Hub)', 'vWAN zawiera wbudowany globalny routing między hubami oraz Routing Intent'],
          ['Dedykowane łącze prywatne', 'AWS Direct Connect (Transit/Private VIF)', 'Azure ExpressRoute (Private Peering)', 'Oba używają redundantnych VLAN-ów + eBGP + BFD'],
          ['Dynamiczny BGP z NVA', 'TGW Connect (GRE + BGP)', 'Azure Route Server (BGP RR w Hub VNet)', 'Eliminuje ręczne UDR przy dokładaniu nowych spoke’ów'],
          ['Skalowalne wstawianie firewalla', 'AWS Gateway Load Balancer (GENEVE 6081)', 'Azure vWAN Secured Hub / Azure GWLB', 'Utrzymuje symetrię przepływów w pulach NVA'],
          ['Pułapka limitu tras BGP', 'Maks. 100–200 prefiksów na DX VIF', 'Maks. 4 000 prefiksów na ExpressRoute', 'Zawsze agreguj lokalne podsieci na routerze brzegowym!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch z firmy wychodzi przez Direct Connect, dociera do serwera w AWS, lecz pakiety powrotne giną po cichu na firewallu',
          causes: [
            'Routing asymetryczny między DX a zapasowym IPsec lub dwoma POP.',
            'Załącznik TGW Inspection VPC nie ma włączonego **Appliance Mode**, przez co ruch między strefami AZ trafia na dwa różne firewalle!'
          ],
          resolution: [
            'Włącz `Appliance Mode` na załączniku TGW Inspection VPC, aby przypiąć oba kierunki przepływu do tej samej strefy AZ.',
            'Zweryfikuj AS-Path prepending i tablice TGW / Azure Effective Routes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wstawiłeś parę firewalli Palo Alto active/active w AWS Inspection VPC za Transit Gateway. Połowa sesji między różnymi AZ losowo pada. Czego zabrakło?',
          a: 'Dwóch kluczowych elementów: po pierwsze, na załączniku TGW Inspection VPC musi być włączony **Appliance Mode** — bez niego TGW kieruje ruch w źródłowej AZ na wejściu i w docelowej AZ na powrocie, posyłając SYN do Firewall-AZ1, a SYN-ACK do Firewall-AZ2 (drop stanowy). Po drugie, należy użyć AWS Gateway Load Balancer (GWLB) z GENEVE (UDP 6081), aby 5-tuple hashing kierował oba kierunki przepływu na ten sam firewall.'
        },
        {
          q: 'Jaki problem rozwiązuje Azure Route Server przy wdrażaniu SD-WAN lub NGFW wewnątrz Azure Hub VNet?',
          a: 'Standardowe sieci VNet w Azure nie uczą się tras BGP od maszyn wirtualnych/NVA, co zmuszało do ręcznego utrzymywania dziesiątek statycznych tabel UDR po każdej zmianie podsieci w oddziałach. Azure Route Server działa jako zarządzany BGP Route Reflector wewnątrz Hub VNet: urządzenia NVA nawiązują z nim sesję BGP, a Route Server automatycznie programuje nauczone trasy w warstwie SDN Azure oraz bramkach ExpressRoute/VPN.'
        }
      ],
      labExercise: {
        title: 'Architektura przełączania hybrydowego BGP i agregacji tras',
        objectives: [
          'Zaprojektować politykę failover AWS DX + IPsec oraz topologię Azure Route Server NVA.'
        ],
        steps: [
          'Zagreguj 40 podsieci oddziałowych `/24` do dwóch bloków `/16` na brzegu, aby zmieścić się znacznie poniżej limitu 100 tras na DX.',
          'Ustaw Local-Pref 200 na wejściu z DX oraz 3× AS-Prepend na wyjściu do zapasowego IPsec.',
          'Zweryfikuj symetryczność powrotu w trybie podstawowym (DX) i awaryjnym (IPsec).'
        ]
      }
    },
    'wifi-standards-evolution': {
      title: 'Wszystkie standardy Wi-Fi (od klasycznego 802.11 po Wi-Fi 7 802.11be i Wi-Fi 8 802.11bn UHR)',
      overview: 'Rozmowy rekrutacyjne na stanowiska Wireless/Senior Network Engineer sprawdzają zarówno znajomość 25+ lat ewolucji standardów IEEE 802.11, jak i biegłość w Wi-Fi 7 (802.11be EHT) oraz nadchodzącym Wi-Fi 8 (802.11bn UHR, planowanym na ~2028 r.). Zrozumienie zwrotu od wyścigu na szczytowe Gb/s (Wi-Fi 4–7) ku deterministycznej niezawodności i koordynacji wielu AP (Wi-Fi 8) wyróżnia architektów klasy Principal.',
      keyConcepts: [
        { term: 'Fundament klasyczny: 802.11 (1997), 802.11b (Wi-Fi 1), 802.11a (Wi-Fi 2), 802.11g (Wi-Fi 3)', detail: '802.11-1997 (1–2 Mb/s FHSS/DSSS); 802.11b (11 Mb/s CCK @ 2.4 GHz, tylko 3 nienachodzące kanały 1/6/11); 802.11a (54 Mb/s OFDM @ 5 GHz, kanały 20 MHz); 802.11g (54 Mb/s OFDM @ 2.4 GHz z wymaganą ochroną CTS-to-Self/RTS wokół klientów 11b).' },
        { term: 'Wi-Fi 4 (802.11n HT) i Wi-Fi 5 (802.11ac VHT Wave 1 / Wave 2)', detail: '802.11n (2.4/5 GHz, do 600 Mb/s): wprowadziło MIMO (do 4×4), kanały 40 MHz, agregację ramek A-MPDU/A-MSDU oraz Block ACK. 802.11ac (tylko 5 GHz): Wave 1 dodało 80 MHz i 256-QAM; Wave 2 — 160 MHz, 4-kliencki DL MU-MIMO, do 8 strumieni i standaryzowany Explicit TxBF.' },
        { term: 'Wi-Fi 6 / 6E (802.11ax HE — High Efficiency)', detail: 'Wprowadziło OFDMA (UL+DL Resource Units dzielące kanał dla wielu klientów IoT/głosowych naraz), UL+DL MU-MIMO (do 8×8), 1024-QAM, 4× dłuższy symbol OFDM (12.8 µs), BSS Coloring (Spatial Reuse OBSS PD) oraz Target Wake Time (TWT). Wi-Fi 6E otworzyło czyste pasmo 6 GHz (wymaga WPA3!).' },
        { term: 'Wi-Fi 7 (802.11be EHT — Extremely High Throughput)', detail: 'Podwaja szerokość kanału do 320 MHz w 6 GHz, podnosi modulację do 4096-QAM (12 bitów/symbol, wymaga >40 dB SNR!), dodaje Multi-Link Operation (MLO: STR, NSTR, EMLSR między 2.4/5/6 GHz), Multi-RU, Preamble Puncturing (wycinanie zakłóconego podkanału 20 MHz bez zrzucania całego 160/320 MHz!) i Restricted TWT (r-TWT).' },
        { term: 'Wi-Fi 8 (802.11bn UHR — Ultra High Reliability, szkic ~2028)', detail: 'Skupia się nie na wyższym suficie Gb/s, lecz na redukcji ogona opóźnień (-25% P95) i stabilności w zatłoczonym środowisku poprzez koordynację Multi-AP: Coordinated Beamforming (CO-BF — wyciszanie interferencji dla klientów sąsiedniego AP), Coordinated Spatial Reuse (CO-SR — skoordynowana regulacja mocy TX), CO-TDMA, Non-Primary Channel Access (NPCA — dostęp przez czyste kanały niepodstawowe), Dynamic Subband Operation (DSO), Distributed-Tone RUs i Seamless Roaming.' },
        { term: 'Kluczowe poprawki funkcjonalne (k/r/v/w/u/mc/az/ah/ad/ay)', detail: '802.11k (Neighbor Reports), 802.11r (Fast BSS Transition), 802.11v (BSS Transition Management), 802.11w (PMF — obowiązkowe na 6 GHz/WPA3), 802.11u (Passpoint), 802.11mc/az (FTM pozycjonowanie <1 m), 802.11ah (HaLow sub-1GHz IoT), 802.11ad/ay (60 GHz WiGig).' }
      ],
      architectureDetails: [
        'Dlaczego Wi-Fi 8 (802.11bn) rezygnuje z 640 MHz i 16384-QAM: Fizyka ogranicza SNR w budynkach do 35–42 dB, więc 4096-QAM działa już tylko kilka metrów od AP, a pasmo 6 GHz mieści w USA raptem trzy kanały 320 MHz (jeszcze mniej w Europie ETSI 480 MHz!). Dlatego 802.11bn uwalnia pojemność przez koordynację sąsiednich AP (CO-BF/CO-SR) oraz ominięcie wąskiego gardła kanału podstawowego 20 MHz (NPCA).',
        'Rzeczywistość szerokości kanałów w firmie: Mimo możliwości Wi-Fi 7 gęste biura wielopiętrowe stosują 20 MHz na 5 GHz (maks. 40 MHz) oraz 40/80 MHz na 6 GHz, rezerwując 160/320 MHz dla laboratoriów czy hal bez ryzyka CCI.',
        'Tryby regulacyjne 6 GHz (LPI vs Standard Power AFC): Low Power Indoor (LPI) działa bez bazy AFC (zintegrowane anteny wewnętrzne); Standard Power (SP) pozwala na wysokie EIRP i AP zewnętrzne po odpytaniu chmurowej bazy Automated Frequency Coordination (AFC) co 24 h.'
      ],
      cliTitles: ['Włączanie 802.11be (Wi-Fi 7) MLO, Preamble Puncturing oraz profilu 6 GHz (Cisco Catalyst 9800)'],
      comparisonTable: {
        title: 'Pełne porównanie standardów Wi-Fi (od 802.11-1997 do Wi-Fi 8 802.11bn)',
        headers: ['Generacja / IEEE', 'Pasma', 'Szerokości kanałów', 'Maks. modulacja', 'Maks. strumienie', 'Przełomowe innowacje PHY / MAC'],
        rows: [
          ['Legacy (802.11-1997)', '2.4 GHz', '20/22 MHz', 'DBPSK/DQPSK', '1×1', 'Fundament 2 Mb/s DSSS/FHSS'],
          ['Wi-Fi 1 (802.11b)', '2.4 GHz', '22 MHz', 'CCK', '1×1', '11 Mb/s DSSS/CCK (kanały 1/6/11)'],
          ['Wi-Fi 2 (802.11a)', '5 GHz', '20 MHz', '64-QAM', '1×1', '54 Mb/s OFDM w paśmie 5 GHz'],
          ['Wi-Fi 3 (802.11g)', '2.4 GHz', '20 MHz', '64-QAM', '1×1', '54 Mb/s OFDM + ochrona 11b CTS'],
          ['Wi-Fi 4 (802.11n HT)', '2.4 / 5 GHz', '20, 40 MHz', '64-QAM', '4×4 MIMO', 'Strumienie przestrzenne, A-MPDU/A-MSDU, Block ACK'],
          ['Wi-Fi 5 (802.11ac VHT)', '5 GHz', '20–160 MHz', '256-QAM', '8×8 (W2)', 'DL MU-MIMO (4 klientów), Explicit TxBF'],
          ['Wi-Fi 6 / 6E (802.11ax HE)', '2.4 / 5 / 6 GHz', '20–160 MHz', '1024-QAM', '8×8', 'UL+DL OFDMA, UL+DL MU-MIMO, BSS Color, TWT, 6 GHz'],
          ['Wi-Fi 7 (802.11be EHT)', '2.4 / 5 / 6 GHz', 'Do 320 MHz', '4096-QAM', '16×16 (std)/8×8', 'MLO (STR/EMLSR), Multi-RU, Preamble Puncturing, r-TWT'],
          ['Wi-Fi 8 (802.11bn UHR)', '2.4 / 5 / 6 GHz', 'Do 320 MHz', '4096-QAM', '8×8 (UHR)', 'CO-BF, CO-SR, CO-TDMA, NPCA, DSO, dRU, Seamless Roaming']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Laptopy Wi-Fi 6E / Wi-Fi 7 widzą i łączą się na 5 GHz, lecz odmawiają przejścia na radio 6 GHz tego samego SSID',
          causes: [
            'Pasmo 6 GHz wymaga bezwzględnie WPA3 (SAE/Enterprise) lub OWE z PMF (`802.11w` mandatory) — starsze WPA2 lub opcjonalne PMF blokują rozgłaszanie 6 GHz.',
            'Klient pomija Reduced Neighbor Report (RNR) w beaconach 2.4/5 GHz lub ma nieaktualny sterownik kraju dla 6 GHz.'
          ],
          resolution: [
            'Zweryfikuj `security wpa wpa3` oraz `security pmf mandatory` w profilu WLAN 6 GHz.',
            'Potwierdź, że beacony 2.4/5 GHz rozgłaszają RNR IE wskazujący kanały PSC 6 GHz (5, 21, 37, 53...).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Preamble Puncturing w Wi-Fi 7 ratuje przepustowość w zatłoczonym paśmie 5/6 GHz oraz jak Wi-Fi 8 NPCA idzie o krok dalej?',
          a: 'W Wi-Fi 5/6 zakłócenie lub radar na pojedynczym niepodstawowym kanale 20 MHz zmuszały cały kanał 160 MHz do zawężenia do 80 lub 40 MHz, marnując czyste pasmo powyżej zakłócenia. Wi-Fi 7 Preamble Puncturing wycina punktowo brudne 20/40 MHz i wiąże pozostałe czyste bloki RU. Wi-Fi 8 (802.11bn) dokłada NPCA (Non-Primary Channel Access), umożliwiając start transmisji na czystych kanałach drugorzędnych 20 MHz nawet wtedy, gdy główny kanał podstawowy 20 MHz jest zajęty ruchem OBSS.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Wi-Fi 8 (802.11bn UHR) stawia na koordynację wielu AP (CO-BF, CO-SR) zamiast poszerzać kanały powyżej 320 MHz?',
          a: 'W gęstych biurach szczytowe prędkości jednego AP (4096-QAM na 320 MHz) rzadko są osiągalne dalej niż kilka metrów i cierpią z powodu kolizji sąsiednich komórek BSS. Wi-Fi 8 koordynuje sąsiednie AP bezpośrednio: CO-BF wycisza wiązkę w kierunku klientów sąsiedniego AP, a CO-SR dynamicznie skaluje moc TX tak, by sąsiednie AP mogły nadawać jednocześnie — radykalnie poprawiając opóźnienia P95 i pojemność całego piętra.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Weryfikacja pasma Wi-Fi 6E/7 i odkrywania przez RNR',
        objectives: [
          'Zweryfikować wymuszenie WPA3 + PMF na 6 GHz, plan kanałów PSC oraz ogłoszenia Wi-Fi 7 MLO.'
        ],
        steps: [
          'Skonfiguruj wielopasmowy SSID z WPA3-Enterprise + PMF mandatory.',
          'Przechwyć ramki beacon 5 GHz w Wireshark i sprawdź pola Reduced Neighbor Report (RNR) oraz EHT Capabilities / Multi-Link IE.',
          'Połącz klienta w 6 GHz i potwierdź aktywną szerokość kanału oraz parowanie łączy MLO.'
        ]
      }
    },
    'mu-mimo-ofdma-mlo': {
      title: 'Dogłębna analiza MU-MIMO, OFDMA, Beamforming, BSS Coloring i MLO',
      overview: 'Materiały marketingowe zachwalają MU-MIMO i 4096-QAM, a mimo to doświadczeni architekci regularnie WYŁĄCZAJĄ Downlink MU-MIMO na gęstych piętrach 5 GHz, zostawiając włączone OFDMA, Explicit Beamforming, BSS Coloring oraz Wi-Fi 7 MLO. Zrozumienie narzutu sondowania kanału (sounding), fizyki separacji przestrzennej i mechaniki ramek wyzwalających wyjaśnia dlaczego.',
      keyConcepts: [
        { term: 'SU-MIMO vs DL MU-MIMO vs UL+DL MU-MIMO', detail: 'SU-MIMO wysyła wszystkie strumienie przestrzenne do JEDNEGO klienta na TXOP. MU-MIMO dzieli macierz antenową AP (4×4 lub 8×8), aby nadawać równocześnie do wielu klientów rozdzielonych przestrzennie na TYM SAMYM kanale (802.11ac = tylko DL do 4 klientów; 802.11ax/be = UL+DL do 8 klientów).' },
        { term: 'Narzut sondowania kanału (NDPA -> NDP -> Compressed Beamforming Report)', detail: 'Zarówno Explicit TxBF, jak i MU-MIMO wymagają wysłania przez AP ramek NDPA + NDP, a następnie odebrania obszernych macierzy zwrotnych od każdego klienta — spalając czysty czas antenowy! Przy ruchomych klientach lub krótkich pakietach narzut ten pochłania więcej pasma niż oszczędza MU-MIMO.' },
        { term: 'OFDMA (UL/DL Resource Units)', detail: 'Zamiast oddawać cały kanał 20/80 MHz jednemu 100-bajtowemu pakietowi VoIP/IoT, OFDMA dzieli pasmo na Resource Units (26/52/106 tonów) i obsługuje do 9 klientów (20 MHz) lub 37 klientów (80 MHz) w JEDNYM PPDU za pomocą Trigger Frames z AP!' },
        { term: 'BSS Coloring i Spatial Reuse (OBSS PD)', detail: '802.11ax zapisuje 6-bitowy BSS Color (1–63) w preambule HE PHY. Słysząc ramkę obcego AP z INNYM kolorem poniżej progu OBSS PD (np. -72 dBm zamiast -82 dBm) i proporcjonalnie obniżając własną moc TX, AP może nadawać równolegle zamiast czekać!' },
        { term: 'Wi-Fi 7 MLO: STR vs NSTR vs EMLSR', detail: 'MLO spina wiele pasm (5 GHz + 6 GHz) pod wspólnym adresem MLD MAC. STR pozwala na pełne jednoczesne TX/RX na obu pasmach (AP i laptopy); NSTR chroni przed autozakłóceniami bliskich pasm; EMLSR (smartfony) nasłuchuje obu kanałów jednocześnie i natychmiast przełącza pełny tor radiowy tam, gdzie medium zwolniło się jako pierwsze!' }
      ],
      architectureDetails: [
        'Dlaczego wyłącza się MU-MIMO w gęstych biurach 5 GHz: MU-MIMO zyskuje TYLKO gdy: (1) AP ma >= 4×4/8×8 radia, (2) klienci są nieruchomi przy SNR >25 dB, (3) klienci są wyraźnie rozstawieni kątowo wokół AP, (4) przesyłane są duże strumienie. W realnych biurach z poruszającymi się laptopami narzut NDPA/NDP obniża wydajność względem SU-MIMO + OFDMA!',
        'Zastosowanie OFDMA vs duże transfery: OFDMA najlepiej redukuje opóźnienia przy dużej liczbie klientów z małymi pakietami (VoIP, Teams/Zoom, skanery, IoT); dla jednego klienta pobierającego 10 GB po SMB najszybsze jest SU-MIMO na pełnej szerokości.'
      ],
      cliTitles: ['Strojenie OFDMA + BSS Coloring z wyłączeniem MU-MIMO na gęstym 5 GHz (Aruba AOS-8/10)'],
      comparisonTable: {
        title: 'Kompromisy operacyjne: OFDMA vs MU-MIMO vs BSS Coloring vs MLO',
        headers: ['Technologia', 'Dzielony zasób', 'Najlepszy profil ruchu', 'Główne ograniczenie / Narzut'],
        rows: [
          ['OFDMA (802.11ax/be)', 'Częstotliwość (podnośne / RU)', 'Duża gęstość, małe pakiety (VoIP, IoT, telemetria)', 'Wymaga harmonogramowania UL Trigger; mały zysk dla 1 hosta'],
          ['MU-MIMO (802.11ac/ax/be)', 'Przestrzeń (wiązki antenowe)', 'Stacjonarni klienci z wysokim SNR, duże strumienie', 'Ciężkie sondowanie NDPA/NDP; zawodzi przy ruchu i skupiskach'],
          ['BSS Coloring (OBSS PD)', 'Próg konkurencji na kanale', 'Gęste wielopiętrowe biura z nieuniknionym CCI', 'Wymaga obsługi Spatial Reuse oraz redukcji mocy TX'],
          ['MLO (802.11be Wi-Fi 7)', 'Wiele pasm RF pod 1 MLD MAC', 'Ultraniskie opóźnienia XR/głos i płynny failover pasm', 'Telefony EMLSR nie agregują STR naraz; wymaga 6+5 GHz']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zajętość kanału (Airtime) na 5 GHz rośnie >75% przy zaledwie 15 klientach po włączeniu MU-MIMO',
          causes: [
            'Nadmiarowe ramki sondowania NDPA/NDP wysyłane bez przerwy do przemieszczających się lub usypiających klientów.',
            'Klienci o niskim SNR w grupach MU-MIMO spadają na niskie MCS i generują retransmisje.'
          ],
          resolution: [
            'Sprawdź udział ramek kontrolnych/zarządzających (NDPA / Beamforming Report) w Wireshark lub Mist/Central.',
            'Wyłącz `dl-mu-mimo` / `ul-mu-mimo` na gęstych profilach 5 GHz, zachowując OFDMA i BSS Coloring.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy wybrać OFDMA zamiast MU-MIMO i dlaczego wielu inżynierów wyłącza MU-MIMO na paśmie 5 GHz?',
          a: 'OFDMA dzieli częstotliwość na małe Resource Units, dzięki czemu jedna transmisja obsługuje dziesiątki klientów VoIP/IoT naraz z minimalnym narzutem i niskim opóźnieniem. MU-MIMO kształtuje wiązki przestrzenne, wymagając ciągłego sondowania NDPA/NDP od każdego klienta, wysokiego SNR i wyraźnej separacji kątowej. W typowych biurach z ruchomymi laptopami i drobnymi pakietami sondowanie MU-MIMO pożera więcej czasu antenowego niż oszczędza — stąd wyłączenie MU-MIMO przy pozostawieniu OFDMA + BSS Coloring daje wyższą wydajność.'
        }
      ],
      labExercise: {
        title: 'Analiza narzutu sondowania i ramek OFDMA w eterze',
        objectives: [
          'Porównać udział czasu antenowego ramek zarządzających przy włączonym i wyłączonym MU-MIMO.'
        ],
        steps: [
          'Przechwyć ramki w trybie monitor na kanale 802.11ax/be przy 10 aktywnych klientach.',
          'Przefiltruj w Wireshark `wlan.fc.type_subtype == 0x15` (NDPA) oraz Trigger frames (`0x12`).',
          'Zmierz udział sondowania przed i po wyłączeniu MU-MIMO.'
        ]
      }
    },
    'csmaca-vs-csmacd': {
      title: 'Dlaczego Wi-Fi używa CSMA/CA (a nie CSMA/CD): CCA, NAV, EDCA i walka z Hidden Nodes',
      overview: 'Przewodowy Ethernet używał historycznie CSMA/CD (wykrywania kolizji) — dlaczego więc Wi-Fi nie potrafi po prostu nasłuchiwać kolizji podczas nadawania? Zrozumienie półdupleksowej fizyki samozagłuszania RF, fizycznego i wirtualnego badania zajętości nośnej (CCA-SD/CCA-ED/NAV), kolejek WMM EDCA oraz zjawiska ukrytych/odsłoniętych węzłów to fundament diagnostyki RF.',
      keyConcepts: [
        { term: 'Dlaczego CSMA/CD zawodzi w RF (samozagłuszanie i capture effect)', detail: 'Radio Wi-Fi jest półdupleksowe: własny nadajnik emituje ~+15..+20 dBm (miliwaty), całkowicie ogłuszając własny odbiornik próbujący usłyszeć dalekiego klienta przy -70 dBm (pikowaty) — różnica mocy rzędu miliarda razy! Ponadto dwaj klienci po przeciwnych stronach AP mogą się nawzajem nie słyszeć (Hidden Node), więc Wi-Fi MUSI unikać kolizji PRZED nadaniem (CSMA/CA).' },
        { term: 'Physical Carrier Sense: CCA-SD (-82 dBm) vs CCA-ED (-62 dBm)', detail: 'Clear Channel Assessment ma dwa progi na głównym kanale 20 MHz: CCA-SD (Signal Detect, -82 dBm) reaguje na poprawną preambułę 802.11; CCA-ED (Energy Detect, -62 dBm, o 20 dB wyżej!) reaguje na KAŻDĄ energię nie-Wi-Fi (mikrofalówka, Bluetooth, radar, zniekształcone ramki).' },
        { term: 'Virtual Carrier Sense: NAV i RTS/CTS (rozwiązanie Hidden Node)', detail: 'Każdy nagłówek MAC 802.11 niesie pole `Duration/ID`, ustawiające licznik Network Allocation Vector (NAV) u sąsiednich stacji. Dla ukrytych węzłów (Klient A i B nie słyszą się wzajemnie, słyszą tylko AP) `RTS/CTS` rezerwuje medium: A wysyła RTS -> AP rozgłasza CTS słyszalne przez A i B (ustawiając NAV u B), zapobiegając kolizji!' },
        { term: 'Odstępy międzyramkowe: SIFS, PIFS, DIFS i AIFS', detail: 'SIFS (16 µs na 5 GHz) = najkrótsza pauza dla ACK/CTS/BlockACK; PIFS (25 µs); DIFS (34 µs) dla starszych danych; AIFS (Arbitration IFS) w WMM/EDCA skraca czekanie dla głosu i wideo względem ruchu Best Effort.' },
        { term: '4 kolejki WMM EDCA (AC_VO, AC_VI, AC_BE, AC_BK)', detail: 'EDCA realizuje statystyczny QoS przez `AIFSN`, okno losowego oczekiwania `CWmin`/`CWmax` i limit `TXOP`: `AC_VO` (głos, CW 3–7, TXOP 1.5 ms), `AC_VI` (wideo, CW 7–15), `AC_BE` (Best Effort, CW 15–1023), `AC_BK` (tło). W 802.11ax/be `MU-EDCA` wstrzymuje na chwilę klientów OFDMA po wyzwalaczu UL.' }
      ],
      architectureDetails: [
        'Hidden Node vs Exposed Node: Hidden Node — dwie stacje nadają do AP jednocześnie, bo nie słyszą siebie nawzajem (wysokie powtórzenia L2 mimo dobrego RSSI; pomaga `rts-threshold`, zagęszczenie AP lub wyłączenie niskich prędkości). Exposed Node — stacja A słyszy klienta sąsiedniego AP i niepotrzebnie zwleka z nadawaniem (łagodzone przez BSS Coloring OBSS PD i Rx-SOP).',
        'Ostrożność z Rx-SOP: Podniesienie Rx-SOP (np. z -82 do -76 dBm) każe AP ignorować słabe dalekie preambuły w halach/stadionach — jednak zbyt agresywny próg (-70 dBm) tworzy sztuczne Hidden Nodes, odcinając legalnych klientów na skraju komórki!'
      ],
      cliTitles: ['Filtry Wireshark do wykrywania powtórzeń CSMA/CA, RTS/CTS oraz kolejek WMM'],
      comparisonTable: {
        title: 'CSMA/CD (starszy Ethernet) vs CSMA/CA (IEEE 802.11 Wi-Fi)',
        headers: ['Mechanizm', 'CSMA/CD (802.3 Half-Duplex)', 'CSMA/CA (802.11 Wi-Fi)'],
        rows: [
          ['Medium', 'Zamknięty przewód miedziany / koncentryk', 'Otwarta współdzielona przestrzeń RF'],
          ['Jednoczesne TX i nasłuch?', 'Tak (komparator napięcia)', 'Nie (TX +20 dBm zagłusza RX -80 dBm)'],
          ['Obsługa kolizji', 'Wykrycie -> sygnał Jam -> Backoff', 'Unikanie PRZED TX przez CCA + NAV + Backoff'],
          ['Podatność na Hidden Node', 'Brak (wszyscy słyszą napięcie)', 'Wysoka (RTS/CTS i odpowiednie planowanie komórek)'],
          ['Priorytetyzacja QoS', 'Brak', '4 kolejki WMM EDCA (AIFSN, CWmin/max, TXOP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci raportują doskonałe RSSI -58 dBm i niskie zajęcie kanału (30%), lecz mają >25% powtórzeń ramek i rwący dźwięk w Teams',
          causes: [
            'Klasyczny Hidden Node: klienci po przeciwnych stronach betonowego/szklanego korytarza nie słyszą się na progu CCA-SD (-82 dBm) i zderzają w AP.',
            'Włączone przestarzałe niskie prędkości (1–11 Mb/s) rozciągające krawędzie komórek.'
          ],
          resolution: [
            'Ustaw testowo `rts-threshold` (np. 500–1024 bajtów) na profilu SSID, by sprawdzić czy RTS/CTS redukuje powtórzenia.',
            'Wyłącz prędkości 802.11b (min. basic rate 12/24 Mb/s na 5 GHz) i popraw rozmieszczenie AP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Wi-Fi nie może stosować CSMA/CD jak dawny Ethernet i jak współdziałają CCA-SD, CCA-ED oraz NAV?',
          a: 'Transceiver Wi-Fi nie potrafi odbierać słabego sygnału -75 dBm w trakcie własnego nadawania +18 dBm z powodu samozagłuszenia odbiornika, a ukryte węzły nie słyszą się nawzajem przez przeszkody. Dlatego Wi-Fi używa CSMA/CA: przed nadaniem radio sprawdza fizycznie CCA-SD (-82 dBm dla preambuł 802.11) i CCA-ED (-62 dBm dla dowolnej energii RF) oraz wirtualnie licznik NAV z pól Duration/ID sąsiednich ramek i RTS/CTS. Dopiero gdy zarówno CCA, jak i NAV są wolne, odlicza losowy backoff EDCA.'
        }
      ],
      labExercise: {
        title: 'Badanie kolejkowania EDCA i łagodzenia Hidden Node przez RTS/CTS',
        objectives: [
          'Sprawdzić parametry WMM EDCA w beaconach i zweryfikować sekwencję RTS/CTS w Wireshark.'
        ],
        steps: [
          'Otwórz ramkę beacon AP w Wireshark i sprawdź pola `WMM/WME Parameter Element` (AIFSN, ECWmin/ECWmax dla AC_VO/VI/BE/BK).',
          'Obniż `rts-threshold` do 256 bajtów na testowym SSID, uruchom iperf3 TCP i potwierdź sekwencję `RTS` -> `CTS` -> `Data` -> `ACK`.'
        ]
      }
    },
    'wifi-csmaca-vendor-config': {
      title: 'Praktyczna konfiguracja standardów Wi-Fi, MU-MIMO i CSMA/CA u różnych producentów',
      overview: 'Sama teoria to tylko połowa rozmowy kwalifikacyjnej — Inżynier Senior musi umieć przełożyć parametry OFDMA, MU-MIMO, BSS Coloring, Rx-SOP, RTS/CTS i EDCA na konkretne polecenia konfiguracji oraz weryfikacji w Cisco Catalyst 9800, HPE Aruba AOS-8/AOS-10, Fortinet FortiAP, Juniper Mist oraz ExtremeCloud IQ.',
      keyConcepts: [
        { term: 'Cisco Catalyst 9800 (IOS-XE Wireless)', detail: 'Wykorzystuje modułową architekturę tagów i profili (`Policy Tag` + `Site Tag` + `RF Tag`). Wi-Fi 7 konfiguruje się w `wireless profile dot11be` + `mlo-group`; przełączniki OFDMA/MU-MIMO w `dot11be`/`dot11ax`; Rx-SOP w `ap dot11 5ghz rf-profile`; EDCA przez `ap dot11 <band> edca-parameters`.' },
        { term: 'HPE Aruba AOS-8 i AOS-10 (Central)', detail: 'Hierarchiczne profile: `wlan he-ssid-profile` steruje OFDMA/MU-MIMO/TWT (`he-mu-ofdma`, `he-mu-mimo`); `rf dot11a-radio-profile` ustawia `bss-color`, `rx-sensitivity-threshold` i `channel-reuse-mode`; `wlan ssid-profile` ustawia `rts-threshold`; `wlan edca-parameters-profile` dostraja WMM.' },
        { term: 'Fortinet FortiAP (zintegrowany kontroler FortiOS)', detail: 'Konfiguracja przez `config wireless-controller wtp-profile` (np. `radio-3` dla 6 GHz: `set band 802.11be-6G`, `set channel-bonding 320MHz`, `channel-bonding-ext`) oraz `config wireless-controller vap` (`rts-threshold`, `mu-mimo`, `ofdma`).' },
        { term: 'Juniper Mist AI i ExtremeCloud IQ (XIQ)', detail: 'Chmurowe szablony oparte na intencjach: w Mist `RF Templates` i `WLAN Templates` zarządzają RRM, 6 GHz 802.11be/MLO, WMM, SLE oraz automatycznym `dPCAP`; w XIQ `Radio Profiles` i `SSID QoS Profiles` obsługują AP4000/AP5010/AP5020.' }
      ],
      architectureDetails: [
        'Zasada bezpiecznego wdrażania zmian RF: Nigdy nie zmieniaj `rx-sop` / `rx-sensitivity-threshold`, `rts-threshold` ani `edca-parameters` globalnie dla całego kampusu naraz! Sklonuj profil RF, przypisz do jednego piętra testowego, monitoruj powtórzenia, opóźnienia P95 i rozkład RSSI przez 48 godzin, a dopiero potem wdrażaj szerzej.',
        'Weryfikacja wynegocjowanych możliwości klienta: Nawet przy włączonym Wi-Fi 7 MLO i OFDMA sprawdzaj szczegóły asocjacji (`show wireless client mac ... detail` / `show ap association`), aby potwierdzić tryb `EHT`/`HE`, a nie spadek do `VHT` przez stare sterowniki.'
      ],
      cliTitles: [
        'Cisco Catalyst 9800: Wi-Fi 7, OFDMA/MU-MIMO, Rx-SOP i EDCA',
        'HPE Aruba AOS-8 / AOS-10: HE/EHT, BSS Color, Rx-Sensitivity i EDCA',
        'Fortinet FortiAP (FortiOS 7.6): 6 GHz 802.11be 320 MHz i strojenie RTS'
      ],
      comparisonTable: {
        title: 'Wielowendorowe mapowanie parametrów RF i CSMA/CA',
        headers: ['Funkcja', 'Cisco Catalyst 9800', 'HPE Aruba AOS-8/10', 'FortiAP (FortiOS)', 'Juniper Mist / Extreme XIQ'],
        rows: [
          ['Przełącznik Wi-Fi 7 (802.11be)', '`wireless profile dot11be` / `ap dot11 <band> dot11be`', 'Profil AOS-10 EHT / AP-700', '`set band 802.11be-6G`', 'WLAN/Radio Template -> EHT / MLO'],
          ['OFDMA / MU-MIMO', '`dot11be downlink-ofdma` / `downlink-mumimo`', '`wlan he-ssid-profile` (`he-mu-ofdma` / `he-mu-mimo`)', '`vap` `set mu-mimo` / `ofdma`', 'Przełączniki w profilu SSID/Radio'],
          ['Strojenie CCA / Rx-SOP', '`rf-profile` `rx-sop threshold custom`', '`rf dot11a-radio-profile` `rx-sensitivity-threshold`', '`wtp-profile` `rx-sop` / czułość', 'Mist RRM / XIQ Radio Sensitivity'],
          ['BSS Coloring', 'Globalnie / auto RRM `ap dot11`', '`rf dot11a-radio-profile bss-color`', '`set bss-color-mode auto|static`', 'Automatyczne przydzielanie RRM BSS Color'],
          ['EDCA i RTS Threshold', '`edca-parameters` / `rts-threshold`', '`wlan edca-parameters-profile` / `rts-threshold`', '`vap` `set rts-threshold` / WMM QoS', 'Szablon WLAN QoS / WMM EDCA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po podniesieniu progu Rx-SOP do -72 dBm w auli bliskie laptopy działają, a klienci 12 metrów dalej tracą łączność zwrotną',
          causes: [
            'Zbyt agresywny Rx-SOP zmusił AP do ignorowania preambuł legalnych klientów docierających na poziomie -74 dBm, powodując jednostronną głuchotę AP.'
          ],
          resolution: [
            'Cofnij Rx-SOP do `-80` lub `-82 dBm` (albo `low`/`disable`), opierając się na BSS Coloring, węższych kanałach 20/40 MHz i progach min-RSSI roamingu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak bezpiecznie stroisz Rx-SOP, RTS/CTS oraz MU-MIMO/OFDMA na kontrolerze Cisco 9800 lub Aruba bez odcinania klientów na skraju komórki?',
          a: 'Zaczynam od sklonowanego testowego profilu RF dla jednego piętra zamiast zmian globalnych. Zostawiam włączone OFDMA i BSS Coloring dla wydajności gęstych sieci, a na 5 GHz wyłączam DL/UL MU-MIMO, jeśli narzut sondowania jest wysoki. RTS threshold zostawiam domyślny (2347), obniżając go do 500–1024 dopiero po potwierdzeniu Hidden Nodes w Wireshark. Rx-SOP traktuję chirurgicznie (stadiony/sale), nie podnosząc go powyżej -78/-80 dBm bez analizy percentyli RSSI klientów.'
        }
      ],
      labExercise: {
        title: 'Audyt wielowendorowych profili RF i możliwości klientów',
        objectives: [
          'Przełożyć spójny korporacyjny standard RF (OFDMA on, MU-MIMO off na 5G, BSS Coloring on, WPA3+PMF na 6G) na Cisco 9800, Aruba i FortiAP.'
        ],
        steps: [
          'Przygotuj konfigurację Cisco 9800 `rf-profile` + `dot11be` i zweryfikuj `show wireless profile dot11be summary`.',
          'Przygotuj odpowiedniki Aruba `he-ssid-profile` + `rf dot11a-radio-profile` oraz FortiOS `wtp-profile`.',
          'Sprawdź szczegóły asocjacji klientów, potwierdzając aktywne tryby HE/EHT + PMF + WMM EDCA.'
        ]
      }
    },
    'cli-campus-switches-5': {
      title: 'CLI przełączników kampusowych: Cisco IOS-XE, FortiSwitchOS, Aruba AOS-CX, Extreme EXOS i UniFi',
      overview: 'Inżynierowie seniorzy często diagnozują wielowendorowe warstwy dostępu i dystrybucji podczas migracji, fuzji oraz awarii. To zestawienie grupuje po 20 najważniejszych poleceń weryfikacji L1/L2/L3, PoE, optyki DOM, stosów/MLAG oraz zapisu konfiguracji dla **Cisco IOS-XE**, **Fortinet FortiSwitchOS**, **HPE Aruba AOS-CX**, **Extreme Switch Engine (EXOS)** i **Ubiquiti UniFi / EdgeSwitch**.',
      keyConcepts: [
        { term: 'Stan operacyjny vs model konfiguracji', detail: 'IOS-XE, AOS-CX i UniFi używają `show running-config` oraz `write memory` / `copy running-config startup-config`; FortiSwitchOS — `show full-configuration` i auto-zapis po `end`; EXOS — `show configuration` i `save configuration`.' },
        { term: 'Diagnostyka optyki DOM / transceiverów', detail: 'Każda platforma kampusowa udostępnia poziomy TX/RX modułów SFP/SFP+ dedykowanym poleceniem (`show inventory`, `diagnose switch modules detail`, `show interface <int> transceiver`, `show ports transceiver information`, `show fiber-ports optics all`).' },
        { term: 'Weryfikacja LACP i stosów', detail: 'Nazwy poleceń agregacji różnią się składniowo (`etherchannel`, `trunk`, `lacp aggregates`, `sharing`, `port-channel`), ale sprawdzają ten sam stan actor/partner LACP.' }
      ],
      architectureDetails: [
        '**Cisco IOS-XE i HPE Aruba AOS-CX** dzielą podobną składnię `show`, lecz AOS-CX przechowuje stan w OVSDB i dodaje `show vsx status` / `show vsf` oraz natywne `show interface <int> transceiver`.',
        '**Fortinet FortiSwitchOS** rozdziela polecenia na `get` (konfiguracja/tabele), `diagnose` (stan sprzętowy/ASIC/SFP/STP), `config` (edycja) oraz `execute` (ping, traceroute, backup).',
        '**Extreme Switch Engine (EXOS)** stosuje obiektowe nazewnictwo (`fdb` zamiast tabeli MAC, `sharing` dla LAG, `stpd` dla domen STP, `inline-power` dla PoE).',
        '**Ubiquiti UniFi Switch** wymaga połączenia SSH, a następnie wejścia do powłoki `cli` lub `mca-cli`.'
      ],
      cliTitles: [
        '1. Cisco (IOS-XE / Catalyst) — 20 kluczowych poleceń',
        '2. Fortinet (FortiSwitchOS) — 20 kluczowych poleceń',
        '3. HPE Aruba (AOS-CX) — 20 kluczowych poleceń',
        '4. Extreme Networks (Switch Engine / EXOS) — 20 kluczowych poleceń',
        '5. Ubiquiti (UniFi Switch / EdgeSwitch CLI) — 20 kluczowych poleceń'
      ],
      comparisonTable: {
        title: 'Macierz tłumaczenia poleceń CLI dla przełączników kampusowych',
        headers: ['Zadanie', 'Cisco IOS-XE', 'FortiSwitchOS', 'Aruba AOS-CX', 'Extreme EXOS', 'UniFi CLI'],
        rows: [
          ['Status portów', '`show interfaces status`', '`diagnose switch physical-ports summary`', '`show interface brief`', '`show ports information`', '`show interfaces status`'],
          ['Tabela MAC', '`show mac address-table`', '`diagnose switch mac-address list`', '`show mac-address-table`', '`show fdb`', '`show mac-addr-table`'],
          ['LACP / LAG', '`show etherchannel summary`', '`diagnose switch trunk list`', '`show lacp aggregates`', '`show sharing`', '`show port-channel all`'],
          ['Optyka DOM', '`show inventory` / `show int transceiver`', '`diagnose switch modules detail`', '`show interface <int> transceiver`', '`show ports transceiver information`', '`show fiber-ports optics all`'],
          ['Zapis konfiguracji', '`copy run start` / `write mem`', 'Auto-zapis po `end` / `execute backup`', '`write memory`', '`save configuration`', '`write memory`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Łącze trunk między Cisco Catalyst a Extreme EXOS lub Aruba AOS-CX gubi tagowane VLAN-y albo nie podnosi LACP',
          causes: [
            'Niezgodność trybu LACP (obie strony passive) lub brakujący VLAN po jednej ze stron.',
            'Niezgodny native/untagged VLAN albo zadziałanie BPDU Guard po stronie sąsiada.'
          ],
          resolution: [
            'Sprawdź stan partnera LACP przez `show etherchannel summary` (Cisco), `show lacp aggregates` (AOS-CX) lub `show sharing` (EXOS).',
            'Zweryfikuj przypisanie VLAN-ów (`show vlan brief`, `show vlan`) oraz liczniki błędów (`show interfaces <int> counters errors`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Logujesz się na nieznany przełącznik kampusowy (FortiSwitchOS lub Extreme EXOS) podczas awarii. Jakie 5 poleceń natychmiast pokaże stan L1/L2/L3?',
          a: 'Sprawdź 1) łącza fizyczne i błędy (`diagnose switch physical-ports summary` / `show ports information`), 2) sąsiadów LLDP (`diagnose switch lldp neighbors-detail` / `show lldp neighbors`), 3) agregacje LACP (`diagnose switch trunk list` / `show sharing`), 4) tablicę MAC (`diagnose switch mac-address list` / `show fdb`) oraz 5) konfigurację/logi (`show full-configuration` lub `show log`).'
        }
      ],
      labExercise: {
        title: 'Ćwiczenie wielowendorowego triażu kampusowego',
        objectives: [
          'Odwzorować każde polecenie diagnostyki L1/L2/L3 z Cisco IOS-XE na dokładny odpowiednik w FortiSwitchOS, Aruba AOS-CX oraz Extreme EXOS.'
        ],
        steps: [
          'Wybierz scenariusz awarii portu dostępowego (brak PoE, niski RX na SFP lub awaria LACP).',
          'Zapisz po 4 polecenia weryfikacyjne dla każdej z 5 platform kampusowych z pamięci.',
          'Porównaj odpowiedzi z macierzą tłumaczenia poleceń CLI.'
        ]
      }
    },
    'cli-dc-nos-5': {
      title: 'CLI Data Center i SP NOS: Junos OS, Arista EOS, NVIDIA Cumulus NVUE, Nokia SR Linux i Huawei VRP',
      overview: 'Nowoczesne fabryki Leaf-Spine i rdzenie operatorskie pracują na transakcyjnych lub natywnie linuksowych systemach NOS. To zestawienie obejmuje po 20 kluczowych poleceń operacyjnych, EVPN/BGP, MLAG/ESI, optyki DOM i zatwierdzania zmian dla **Juniper Junos OS (EX/QFX)**, **Arista EOS**, **NVIDIA Cumulus Linux (NVUE)**, **Nokia SR Linux** oraz **Huawei VRP (CloudEngine / S-Series)**.',
      keyConcepts: [
        { term: 'Transakcyjna konfiguracja kandydująca', detail: 'Junos (`configure` → `commit check` → `commit` / `rollback 0`), Cumulus NVUE (`nv set` → `nv config diff` → `nv config apply` → `nv config save`) oraz Nokia SR Linux (`enter candidate` → `diff` → `commit validate` → `commit now` → `save startup`) eliminują częściowe wdrożenia.' },
        { term: 'Kontrola BGP i EVPN w fabryce', detail: 'Weryfikacja fabryki opiera się na: `show bgp summary` (EOS), `nv show evpn` i `nv show router bgp neighbor` (NVUE), `show network-instance default protocols bgp neighbor` (SR Linux).' },
        { term: 'Sieci natywnie linuksowe', detail: 'Cumulus Linux (`ip neigh show`, `lldpctl`), Arista EOS i Nokia SR Linux udostępniają bezpośrednio tabele jądra Linux oraz modele gNMI/JSON.' }
      ],
      architectureDetails: [
        '**Juniper Junos OS** rozdziela konfigurację candidate i active (`show configuration | display set`, `commit`, `rollback 0`) oraz używa `show interfaces diagnostics optics` do odczytu DOM.',
        '**Arista EOS** łączy składnię zbliżoną do Cisco z bazą stanów Sysdb; główne polecenia fabryki to `show mlag` oraz `show bgp summary`.',
        '**NVIDIA Cumulus Linux (NVUE)** zastępuje ręczną edycję plików ujednoliconym interfejsem `nv show`, `nv set`, `nv config diff`, `nv config apply` i `nv config save`.',
        '**Nokia SR Linux** opiera się na hierarchii YANG (`enter candidate`, `info`, `info flat`, `commit validate`, `commit now`, `discard now`, `save startup`).',
        '**Huawei VRP** używa słowa `display` zamiast `show` (`display interface brief`, `display eth-trunk`, `display current-configuration`, `system-view`, `save`).'
      ],
      cliTitles: [
        '6. Juniper Networks (Junos OS — EX / QFX) — 20 kluczowych poleceń',
        '7. Arista Networks (EOS) — 20 kluczowych poleceń',
        '8. NVIDIA Networking (Cumulus Linux — NVUE) — 20 kluczowych poleceń',
        '9. Nokia (SR Linux) — 20 kluczowych poleceń',
        '10. Huawei (VRP — CloudEngine / S-Series) — 20 kluczowych poleceń'
      ],
      comparisonTable: {
        title: 'Macierz CLI dla Data Center i SP NOS',
        headers: ['Operacja', 'Junos OS', 'Arista EOS', 'Cumulus NVUE', 'Nokia SR Linux', 'Huawei VRP'],
        rows: [
          ['Tryb konfiguracji', '`configure`', '`configure terminal`', '`nv set ...`', '`enter candidate`', '`system-view`'],
          ['Podgląd zmian / Walidacja', '`show | compare` / `commit check`', 'Config session `show session-config diffs`', '`nv config diff`', '`diff` / `commit validate`', '`display configuration candidate`'],
          ['Zatwierdzenie / Zapis', '`commit` / `rollback 0`', '`write memory`', '`nv config apply` + `nv config save`', '`commit now` + `save startup`', '`commit` + `save`'],
          ['BGP / EVPN', '`show bgp summary`', '`show bgp summary`', '`nv show evpn` / `nv show router bgp neighbor`', '`show network-instance default protocols bgp neighbor`', '`display bgp peer`'],
          ['Optyka DOM', '`show interfaces diagnostics optics`', '`show interfaces transceiver`', '`nv show interface <int> transceiver`', '`show interface <int> transceiver`', '`display transceiver interface <int> verbose`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik leaf EVPN-VXLAN traci sesję BGP underlay lub synchronizację MLAG po oknie serwisowym',
          causes: [
            'Zmiany zostały zastosowane (`nv config apply` lub `commit`), ale nie zapisane w startup (`nv config save`), co spowodowało powrót starej konfiguracji po restarcie.',
            'Spadek poziomu optycznego RX poniżej progu na łączu leaf-spine.'
          ],
          resolution: [
            'Zweryfikuj stan BGP i MLAG (`show bgp summary` / `show mlag` na EOS; `nv show router bgp neighbor` / `nv show mlag` na Cumulus).',
            'Sprawdź DOM transceiverów (`show interfaces diagnostics optics`, `show interfaces transceiver`, `nv show interface <int> transceiver`) i zapisz konfigurację.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj cykl zatwierdzania konfiguracji w Junos OS, NVIDIA Cumulus NVUE, Nokia SR Linux i Arista EOS.',
          a: 'Junos (`configure` -> `commit check` -> `commit` / `rollback 0`), Cumulus NVUE (`nv set` -> `nv config diff` -> `nv config apply` -> `nv config save`) oraz Nokia SR Linux (`enter candidate` -> `diff` -> `commit validate` -> `commit now` -> `save startup`) są domyślnie transakcyjne. Klasyczny Arista EOS wdraża polecenia natychmiast w `configure terminal`, chyba że jawnie użyjesz `configure session <name>` z `commit timer`.'
        }
      ],
      labExercise: {
        title: 'Wielosystemowy audyt fabryki Leaf-Spine',
        objectives: [
          'Przeprowadzić identyczną 5-etapową kontrolę (Interfejsy, LLDP, MLAG/LAG, BGP/EVPN, Optyka DOM) w Junos, EOS, NVUE, SR Linux i VRP.'
        ],
        steps: [
          'Wypisz dokładne 5 poleceń dla każdej z 5 platform Data Center NOS.',
          'Wskaż platformy, na których zastosowanie zmian i zapis do startup to dwa oddzielne polecenia.'
        ]
      }
    },
    'cli-ngfw-adc-ddi-sase-5': {
      title: 'CLI dla NGFW, ADC, DDI i SASE: Palo Alto PAN-OS, Check Point Gaia, F5 BIG-IP TMOS, Infoblox NIOS i Zscaler ZPA',
      overview: 'Inżynierowie seniorzy regularnie diagnozują ruch przechodzący przez **zapory NGFW (Palo Alto PAN-OS, Check Point Gaia)**, **kontrolery ADC (F5 BIG-IP TMOS)**, **systemy DDI (Infoblox NIOS)** oraz **chmurowe konektory SSE/SASE (Zscaler ZPA)**. Poniżej zebrano po 20 kluczowych poleceń diagnostycznych, tablic sesji, HA, przechwytywania pakietów i usług dla wszystkich 5 producentów.',
      keyConcepts: [
        { term: 'Sesje i śledzenie pakietów na NGFW', detail: 'PAN-OS wykorzystuje `show session all` / `show counter global` / `test security-policy-match`; Check Point Gaia — `fw tab -t connections -s`, `fw monitor`, `fw ctl pstat` oraz `cpview`.' },
        { term: 'Stan Virtual Server i pul na ADC', detail: 'F5 BIG-IP używa powłoki `tmsh` do inspekcji `ltm virtual`, `ltm pool`, `sys connection`, `cm failover-status` oraz przechwytywania pakietów `tcpdump -nni 0.0:nnn`.' },
        { term: 'DDI i chmurowe konektory SASE', detail: 'Infoblox NIOS udostępnia `show status`, `show db_replication`, `show dns`, `show dhcp` oraz `set traffic_capture`. Zscaler to usługa chmurowa bez własnego CLI przełączników — diagnostyka odbywa się na maszynach wirtualnych Linux **ZPA App Connector / Branch Connector** przez `systemctl`, `journalctl`, `ss`, `dig`, `curl` i `openssl s_client`.' }
      ],
      architectureDetails: [
        '**Palo Alto PAN-OS** rozdziela tryb operacyjny (`show ...`, `test ...`) od trybu konfiguracji kandydującej (`configure`, `show`, `commit`).',
        '**Check Point Gaia** łączy Clish (`show interfaces`, `show route`, `save config`) z narzędziami Expert/jądra (`cphaprob state`, `fw tab`, `fw monitor`, `cpstat fw`, `cpview`).',
        '**F5 BIG-IP TMOS** grupuje telemetrię sieciową i LTM w `tmsh show ...` oraz `tmsh list net`, a `qkview` generuje paczkę diagnostyczną.',
        '**Infoblox NIOS** oferuje dedykowane CLI do kontroli klastra Grid/HA (`show status`, `show db_replication`), usług DNS/DHCP i przechwytywania pakietów.',
        '**Zscaler ZPA App Connector** działa na Linuksie; weryfikacja łączności z chmurą wymaga `curl -I https://gateway.zscaler.net`, `openssl s_client`, `chronyc tracking` i `journalctl -u zpa-connector -f`.'
      ],
      cliTitles: [
        '11. Palo Alto Networks (PAN-OS — NGFW) — 20 kluczowych poleceń',
        '12. Check Point (Gaia OS — NGFW) — 20 kluczowych poleceń',
        '13. F5 Networks (BIG-IP TMOS — ADC) — 20 kluczowych poleceń',
        '14. Infoblox (NIOS — DDI: DNS / DHCP / IPAM) — 20 kluczowych poleceń',
        '15. Zscaler (Cloud SSE / SASE — Linux CLI na ZPA App Connector) — 20 kluczowych poleceń'
      ],
      comparisonTable: {
        title: 'Macierz diagnostyczna NGFW, ADC, DDI i SASE',
        headers: ['Obszar diagnostyki', 'Palo Alto PAN-OS', 'Check Point Gaia', 'F5 BIG-IP TMOS', 'Infoblox NIOS', 'Zscaler ZPA VM'],
        rows: [
          ['Status HA / Klastra', '`show high-availability state`', '`cphaprob state`', '`tmsh show cm failover-status`', '`show status`', 'Redundantne App Connectors w portalu + `systemctl status zpa-connector`'],
          ['Aktywne sesje', '`show session all`', '`fw tab -t connections -s`', '`tmsh show sys connection`', '`show dns` / `show dhcp`', '`ss -tulnp`'],
          ['Przechwytywanie pakietów', '`debug dataplane packet-diag`', '`fw monitor` / `tcpdump -i <int>`', '`tcpdump -nni 0.0:nnn`', 'GUI Packet Capture / `traffic_capture`', '`tcpdump -i any`'],
          ['Routing i ARP', '`show routing route` / `show arp all`', '`show route` / `show arp dynamic all`', '`tmsh show net route` / `tmsh show net arp`', '`show routes` / `show arp`', '`ip route show` / `ip neigh show`'],
          ['Zapis konfiguracji', '`commit`', '`save config`', '`tmsh save sys config`', 'Auto-zapis po `set`', 'Push z chmury / `systemctl restart`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Aplikacja za F5 BIG-IP i Palo Alto / Check Point NGFW nie odpowiada dla użytkowników zdalnych Zscaler ZPA',
          causes: [
            'ZPA App Connector nie rozwiązuje wewnętrznego DNS (`dig <domain>`) lub traci sesję TLS do chmury (`curl -I https://gateway.zscaler.net`).',
            'Członkowie puli na F5 są niedostępni (`tmsh show ltm pool`) albo NGFW odrzuca ruch asymetryczny (`show counter global` / `fw ctl pstat`).'
          ],
          resolution: [
            'Na ZPA Connector sprawdź `systemctl status zpa-connector`, `journalctl -u zpa-connector -f`, `dig <domain>` i `chronyc tracking` (dryf zegara zrywa TLS).',
            'Na F5 sprawdź `tmsh show ltm virtual` i `tmsh show ltm pool`; na NGFW sprawdź `show session all` / `fw tab -t connections -s`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak przeprowadzić diagnostykę CLI awarii Zscaler ZPA App Connector, skoro Zscaler nie ma własnego CLI przełączników?',
          a: 'Zscaler jest usługą chmurową SSE/SASE, więc diagnostyka CLI odbywa się na maszynie wirtualnej Linux ZPA App Connector: sprawdzamy usługę (`systemctl status zpa-connector`, `journalctl -u zpa-connector -f`), wewnętrzny DNS (`resolvectl status`, `dig <domain>`), wychodzący TLS do bramy Zscaler (`curl -I https://gateway.zscaler.net`, `openssl s_client`), czas NTP (`chronyc tracking`) oraz gniazda/routing (`ss -tulnp`, `ip route show`).'
        }
      ],
      labExercise: {
        title: 'Weryfikacja ścieżki end-to-end Edge → NGFW → ADC',
        objectives: [
          'Prześledzić ruch klienta od Zscaler ZPA Connector przez PAN-OS / Check Point Gaia do Virtual Server na F5 BIG-IP z użyciem Infoblox DNS.'
        ],
        steps: [
          'Zweryfikuj rozwiązywanie nazw DNS i synchronizację czasu na ZPA Connector (`dig`, `chronyc tracking`).',
          'Potwierdź stan HA oraz utworzenie sesji na NGFW (`show high-availability state` / `cphaprob state`).',
          'Sprawdź Virtual Server, Pool oraz aktywne połączenie na F5 (`tmsh show ltm virtual`, `tmsh show ltm pool`, `tmsh show sys connection`).'
        ]
      }
    }
  }
};
