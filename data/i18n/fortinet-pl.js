window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.vendors['fortinet'] = {
  tagline: 'FortiOS 7.4/7.6 SPU NP7 Offloading, inspekcja Flow/Proxy, SD-WAN ADVPN 2.0, FGCP HA i FortiManager',
  versionFocus: 'FortiOS 7.4 / 7.6 · NP7 SPU · ADVPN 2.0 · FortiManager 7.6 · FortiAnalyzer 7.6 (2026–2027)',
  categories: {
    'fortios-architecture-security': {
      name: 'Architektura FortiOS 7.4/7.6, SPU i inspekcja bezpieczeństwa',
      summary: 'Odciążanie sprzętowe SPU/NP7 (Fastpath vs NPU i CPU), potoki inspekcji Flow-based oraz Proxy-based, Deep SSL Inspection i ZTNA Access Proxy.'
    },
    'fortinet-sdwan-vpn': {
      name: 'SD-WAN, ADVPN 2.0 i IPsec / Dostęp zdalny',
      summary: 'Fortinet Secure SD-WAN (sondy Performance SLA, reguły SD-WAN), dynamiczne tunele ADVPN 2.0 oraz kluczowe przejście FortiOS 7.6 z SSL-VPN na IPsec/ZTNA.'
    },
    'fortinet-ha-management-cli': {
      name: 'FGCP HA, FortiManager i diagnostyka CLI',
      summary: 'Wysoka dostępność FGCP (Active-Passive / Active-Active, Heartbeat, Session Pickup, Override, Split-Brain), ADOM-y FortiManager, FortiAnalyzer i narzędzia CLI.'
    }
  },
  subcategories: {
    'spu-np7-packet-flow': {
      name: 'Odciążanie sprzętowe SPU / NP7 i przepływ pakietów',
      summary: 'Fastpath akcelerowany układami ASIC vs CPU Slowpath, offload sesji w NP7 oraz diagnostyka omijania offloadu.'
    },
    'sdwan-advpn-2': {
      name: 'Secure SD-WAN i ADVPN 2.0',
      summary: 'Sondy stanu Performance SLA, reguły Lowest Cost / Best Quality SD-WAN oraz dynamiczne bezpośrednie tunele Spoke-to-Spoke.'
    },
    'ipsec-and-76-sslvpn-shift': {
      name: 'IPsec VPN i dostęp zdalny (usunięcie SSL-VPN w FortiOS 7.6)',
      summary: 'Route-based IKEv2 Site-to-Site IPsec, Dial-up IPsec po TCP/443 oraz obowiązkowa migracja ze SSL-VPN tunnel mode w FortiOS 7.6.3+.'
    },
    'fgcp-ha-architecture': {
      name: 'Klaster wysokiej dostępności FGCP',
      summary: 'Kolejność wyboru Primary, session pickup, pułapki override oraz zapobieganie Split-Brain.'
    },
    'fortimanager-fortianalyzer-cli': {
      name: 'FortiManager, FortiAnalyzer i diagnostyka CLI',
      summary: 'ADOM-y, Policy Packages, Install Preview, logowanie SOC w FortiAnalyzer oraz kompletny playbook diagnostyki CLI.'
    }
  },
  topics: {
    'fortios-spu-np7-offload': {
      title: 'Architektura FortiOS 7.4/7.6 i odciążanie sprzętowe SPU/NP7',
      overview: 'Opanuj autorską architekturę ASIC Fortinet Security Processing Unit (SPU): jak procesory sieciowe (NP7/NP6XLite), procesory treści (CP9) oraz układy SoC4/SoC5 rozdzielają tworzenie sesji na CPU slow-path od przekazywania z prędkością linii w NPU Fastpath, szyfrowania IPsec i sprzętowego traffic shapingu.',
      keyConcepts: [
        { term: 'NP7 (Network Processor 7)', detail: 'Wyspecjalizowany układ ASIC Fortinet w seriach F i G (ponad 200+ Gbps na jeden NP7), przejmujący L2/L3/L4 Fastpath, VXLAN/GRE, sprzętowy IPsec AES-GCM, odciążanie DoS/CAPWAP oraz sprzętowy shaping.' },
        { term: 'CP9 (Content Processor 9)', detail: 'Koprocesor przyspieszający operacje kryptograficzne (uzgadnianie TLS/SSL, Deep SSL Inspection) oraz dopasowywanie sygnatur IPS i Antivirus, odciążający główny CPU.' },
        { term: 'CPU Slow Path vs NPU Fast Path', detail: 'Pierwszy pakiet (SYN) trafia do jądra CPU w celu sprawdzenia trasy, polityki, NAT i utworzenia sesji. Jeśli ruch kwalifikuje się (`auto-asic-offload enable`), krotka sesji jest programowana w NP7, a kolejne pakiety omijają CPU z submikrosekundowym opóźnieniem.' },
        { term: 'IPSengine vs demon WAD', detail: 'Inspekcja Flow-based analizuje strumienie przez pamięć współdzieloną `ipsengine` (pozwalając na częściowe wsparcie NPU/CP9); inspekcja Proxy-based terminuje TCP w procesie `wad` przestrzeni użytkownika (wykluczając NP7 Fastpath offload).' },
        { term: 'ISFW / Matryca Hardware Switch', detail: 'Internal Switch Fabric (ISF) łączy porty fizyczne z procesorami NP7; błędne przypisanie portów między układami NP lub użycie software switch wymusza zbędne przejścia przez CPU.' }
      ],
      architectureDetails: [
        'Cykl życia pakietu na FortiGate z NP7: 1) Wejściowy PHY -> ISF -> NP7; 2) Sesja istnieje i jest odciążona? Jeśli TAK -> NP7 wykonuje NAT/TTL/IPsec/Shaping -> Wyjściowy PHY (0% CPU); 3) Jeśli NIE (nowa sesja) -> NP7 przekazuje pierwszy pakiet do jądra CPU -> Kontrola DoS/RPF -> Lookup trasy (SD-WAN/FIB) -> Dopasowanie Firewall Policy -> Zapis w tablicy sesji -> Jeśli Flow/No-UTM, zaprogramowanie offloadu NP7 (flaga `npu`).',
        'Najczęstsze powody powrotu sesji do CPU (brak NPU offload): profile Proxy-based (`wad`), `set auto-asic-offload disable` w polityce lub IPsec phase1, interfejsy software switch / VLAN na software switch albo aktywny sniffer (`diagnose sniffer` tymczasowo omija offload dla dopasowanego ruchu!).',
        'Ważna wskazówka diagnostyczna: uruchomienie `diagnose sniffer packet` lub `diagnose debug flow` przy aktywnym offloadzie NP7 często pokazuje TYLKO kilka pierwszych pakietów (SYN/SYN-ACK), bo kolejne odciążone pakiety omijają CPU — w razie potrzeby tymczasowo ustaw `set auto-asic-offload disable` na testowej regule.'
      ],
      cliTitles: [
        'Sprawdzenie stanu offloadu NP7 i selektywne wyłączenie offloadu do analizy pakietów'
      ],
      comparisonTable: {
        title: 'Ścieżki przetwarzania w FortiGate: NPU Fastpath vs Flow CPU/CP9 vs Proxy WAD',
        headers: ['Ścieżka', 'Silnik', 'Możliwości inspekcji', 'Wpływ na przepustowość / opóźnienia'],
        rows: [
          ['NPU Fastpath', 'ASIC NP7 / NP6XLite', 'Stanowy L4, NAT, IPsec AES-GCM, VXLAN, DoS, Shaping', 'Prędkość liniowa 100G+, <10µs opóźnienia, 0% głównego CPU'],
          ['Flow-Based UTM', 'CPU `ipsengine` + CP9', 'Jednoprzebiegowy IPS, Flow AV, App Control, Web Filter, TLS inspect', 'Wysoka przepustowość; TCP zachowany bez pełnej terminacji'],
          ['Proxy-Based UTM', 'CPU demon `wad` + CP9', 'Pełna terminacja TCP, ICAP, DLP, głębokie przepisywanie HTTP/SMTP, ZTNA', 'Najwyższe zużycie CPU/RAM; brak NP7 Fastpath offload']
        ]
      },
      troubleshooting: [
        {
          symptom: '`diagnose sniffer packet` pokazuje tylko TCP SYN i SYN-ACK, po czym milknie mimo działającego transferu.',
          causes: [
            'Układ ASIC NP7 przejął ustanowioną sesję po handshake, omijając jądro Linux, w którym działa `sniffer`.'
          ],
          resolution: [
            'Sprawdź `diagnose sys session list` pod kątem flag `ofld-orig`/`ofld-reply`.',
            'Tymczasowo ustaw `set auto-asic-offload disable` na testowanej polityce (pamiętaj o ponownym włączeniu!) lub użyj SPAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `diagnose sniffer packet` czasem przestaje wyświetlać pakiety zaraz po 3-kierunkowym uzgodnieniu TCP na FortiGate?',
          a: 'Początkowe SYN i SYN-ACK trafiają do jądra CPU (Slow Path), aby FortiOS mógł wyznaczyć trasę, dopasować politykę i utworzyć sesję. Po jej ustanowieniu — jeśli nie użyto inspekcji proxy — FortiOS programuje sesję w układzie ASIC NP7 (`auto-asic-offload`). Kolejne pakiety płyną sprzętową ścieżką Fastpath w NP7 i w ogóle nie docierają do jądra CPU, gdzie operuje `diagnose sniffer`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica architektoniczna między NP7 a CP9 w sprzęcie Fortinet SPU?',
          a: 'NP7 (Network Processor) działa bezpośrednio w matrycy sieciowej, przyspieszając Fastpath forwarding, NAT, VXLAN, ochronę DoS, traffic shaping oraz masowe szyfrowanie IPsec. CP9 (Content Processor) to koprocesor podłączony do szyny CPU, odciążający operacje kryptograficzne handshake TLS/SSL, Deep SSL Inspection oraz dopasowywanie sygnatur IPS/Antivirus.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Porównanie Slow Path i NP7/CP9 Offload w politykach Flow vs Proxy',
        objectives: ['Zaobserwować flagi `npu` w `diagnose sys session list` dla reguł Flow i Proxy.'],
        steps: [
          'Utwórz dwie reguły testowe: Polityka A (bez UTM lub Flow) oraz Polityka B (Proxy-based Web Filter).',
          'Wygeneruj ruch HTTP/HTTPS przez obie i porównaj flagi offload w `diagnose sys session list` oraz obciążenie CPU w `get system performance status`.'
        ]
      }
    },
    'fortios-policy-inspection-ztna': {
      title: 'Polityki zapory, inspekcja Flow vs Proxy, SSL i ZTNA',
      overview: 'Konfiguruj polityki NGFW w FortiOS 7.4/7.6, rozróżniaj tryby inspekcji Flow-Based i Proxy-Based (z uwzględnieniem ograniczeń modeli 2GB RAM w 7.4/7.6), wdrażaj Deep SSL Inspection vs Certificate Inspection oraz konfiguruj Zero Trust Network Access (ZTNA) Access Proxy.',
      keyConcepts: [
        { term: 'Inspekcja Flow-Based vs Proxy-Based', detail: 'Flow-based (domyślna) skanuje strumienie w locie przez `ipsengine` dla maksymalnej wydajności i oszczędności RAM; Proxy-based terminuje TCP w `wad` dla pełnej modyfikacji nagłówków/treści, ICAP i proxy ZTNA HTTP/TCP.' },
        { term: 'Ograniczenia Proxy w modelach 2GB (7.4 / 7.6)', detail: 'Od wersji 7.4.4 ograniczono funkcje proxy na wybranych modelach z pamięcią do 2 GB. Sprawdź wyjątki dla danej wersji, w tym obsługę poczty w 7.6.5. SSL VPN ma osobny harmonogram zmian.' },
        { term: 'Certificate Inspection vs Deep Inspection', detail: 'Certificate Inspection sprawdza wyłącznie SNI w TLS ClientHello oraz CN/SAN certyfikatu serwera bez deszyfrowania; Deep Inspection działa jako MitM Sub-CA do pełnego odszyfrowania TLS 1.3/1.2 dla IPS/AV/DLP.' },
        { term: 'ZTNA Access Proxy', detail: 'Zastępuje szeroki dostęp VPN punktowym reverse proxy HTTPS/TCP (`vip` typu `access-proxy`), weryfikującym certyfikat urządzenia oraz tagi postawy FortiClient EMS przy każdej sesji.' }
      ],
      architectureDetails: [
        'W politykach FortiOS pamiętaj o kontroli **RPF (Reverse Path Forwarding)** (`strict` vs `feasible` — domyślnie `feasible` przez `src-check`) przy wielokanałowym SD-WAN/BGP, aby ruch asymetryczny nie był odrzucany przed oceną polityki.',
        'W Flow-based Deep SSL Inspection FortiOS deszyfruje i ponownie szyfruje TLS w `ipsengine`, zachowując oryginalne numery sekwencyjne TCP — jeśli aplikacja zawodzi przez pinning lub ALPN/HTTP2, dodaj ją do `ssl-exempt` zamiast wyłączać Deep Inspection globalnie.',
        'Fortinet ZTNA integruje się natywnie z **FortiClient EMS**: EMS przesyła bieżącą telemetrię stacji (łatki OS, działający AV, przynależność do domeny, podatności) jako **ZTNA Security Tags** do FortiGate, który egzekwuje tag + tożsamość SAML na każdym połączeniu `access-proxy`.'
      ],
      cliTitles: [
        'Konfiguracja profilu Deep SSL Inspection i polityki bezpieczeństwa'
      ],
      troubleshooting: [
        {
          symptom: 'Demon WAD (`wad`) zużywa 99% CPU na FortiGate obsługującym polityki Proxy lub ZTNA.',
          causes: [
            'Zbyt wiele jednoczesnych sesji Deep-Inspected HTTPS lub wyciek pamięci w procesach roboczych `wad`.',
            'Duże strumienie wideo lub aktualizacje OS przechodzące przez inspekcję Proxy bez wyjątków SSL.'
          ],
          resolution: [
            'Sprawdź `diagnose sys top 2 20` oraz `diagnose wad stats memory`.',
            'Wyłącz kategorie streamingu/aktualizacji OS w `ssl-exempt` lub przełącz zwykłe reguły na tryb Flow-based.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy w FortiOS musisz wybrać inspekcję Proxy-Based zamiast Flow-Based?',
          a: 'Wybieraj **Flow-Based** (domyślną) dla 90% ruchu korporacyjnego, ponieważ strumieniuje pakiety przez `ipsengine`, minimalizuje opóźnienia i zużycie RAM. **Proxy-Based** wybieraj tylko wtedy, gdy wymagasz funkcji opartych o pełną terminację TCP: ZTNA Access Proxy, jawnego web proxy, odciążania ICAP, przepisywania nagłówków/URL HTTP lub ścisłego inline DLP / neutralizacji załączników.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Wdrożenie Deep SSL Inspection i wyjątków dla domen z pinningiem',
        objectives: ['Skonfigurować profil Deep Inspection z Sub-CA, zweryfikować TLS 1.3 i wykluczyć domenę.'],
        steps: [
          'Wgraj wewnętrzne Sub-CA (`Corp_SubCA_Cert`) i skonfiguruj `CORP-DEEP-INSPECT` z minimum `tls-1.2`.',
          'Podepnij profil pod wychodzącą regułę Flow i sprawdź odszyfrowane logi URL/IPS na FortiGate.',
          'Wyklucz `*.microsoftupdate.com` w `ssl-exempt` i potwierdź w przeglądarce oryginalnego wystawcę certyfikatu.'
        ]
      }
    },
    'fortinet-sdwan-advpn2': {
      title: 'Fortinet SD-WAN (sondy SLA, reguły) i dynamiczne tunele ADVPN 2.0',
      overview: 'Projektuj skalowalne nakładki Fortinet Secure SD-WAN łączące strefy SD-WAN, aktywne sondy Performance SLA (opóźnienie, jitter, utrata pakietów), inteligentne reguły sterowania ruchem oraz **ADVPN 2.0** (FortiOS 7.4/7.6) dla rozproszonych, świadomych SLA bezpośrednich tuneli spoke-to-spoke.',
      keyConcepts: [
        { term: 'Strefy i członkowie SD-WAN', detail: 'Logiczne strefy (`underlay-wan`, `overlay-hub`) grupują fizyczne łącza WAN i nakładkowe tunele IPsec, dzięki czemu reguły zapory odwołują się do strefy SD-WAN zamiast pojedynczych interfejsów.' },
        { term: 'Performance SLA Health Checks', detail: 'Aktywne sondy (ICMP, HTTP, DNS, TWAMP) mierzące w czasie rzeczywistym Latency, Jitter i Packet Loss każdego członka SD-WAN, zasilając maski bitowe SLA dla reguł i BGP Route-Tags.' },
        { term: 'Tryby reguł SD-WAN', detail: '1) **Lowest Cost (SLA)**: preferuje najtańsze/najwyżej priorytetyzowane łącze spełniające SLA; 2) **Best Quality**: dynamicznie wybiera łącze o najniższym opóźnieniu/jitterze/stracie; 3) **Maximize Bandwidth (SLA)**: równoważy ruch między wszystkimi łączami spełniającymi SLA.' },
        { term: 'ADVPN 1.0 vs ADVPN 2.0 (FortiOS 7.4/7.6)', detail: 'ADVPN 1.0 opierał się na centralnym Hub BGP route-reflection i wyzwalaczach `auto-discovery-sender/receiver`. **ADVPN 2.0** dodaje rozproszone wykrywanie na brzegu i telemetrię SLA edge-to-edge, pozwalając oddziałom samodzielnie wybierać najlepszy transport skrótu bez wąskiego gardła Huba.' }
      ],
      architectureDetails: [
        'Zawsze łącz reguły SD-WAN z **BGP on Loopback** lub **Embedded SD-WAN SLA Route-Tagging**: gdy łącze ISP narusza SLA (`sla-fail-log-period`), FortiGate aktualizuje community/MED BGP (`route-tag`), dzięki czemu Hub natychmiast przestaje kierować ruch powrotny przez zdegradowany kanał.',
        'W ADVPN początkowe pakiety między oddziałami płyną przez Hub; Hub wykrywa ruch `auto-discovery-sender`, wysyła IKE Shortcut Offer do Spoke A, a Spoke A zestawia bezpośrednie dynamiczne IPsec SA wprost do Spoke B (`T_10.1.2.1_0`), aktualizując FIB/BGP bez zrywania sesji TCP.',
        'Dzięki akceleracji sprzętowej NP7 zarówno stałe tunele do Huba, jak i dynamicznie tworzone tunele skrótu ADVPN są odciążane do NP7 z pełnym szyfrowaniem AES-GCM.'
      ],
      cliTitles: [
        'Konfiguracja SD-WAN Performance SLA, reguły i tunelu nakładkowego ADVPN'
      ],
      troubleshooting: [
        {
          symptom: 'Ruch między oddziałami nadal przechodzi przez Hub zamiast zestawić bezpośredni skrót ADVPN.',
          causes: [
            'Brak `auto-discovery-sender enable` w phase1-interface na Hubie lub `auto-discovery-receiver enable` na oddziałach.',
            'Oddziały znajdują się za restrykcyjnym Symmetric NAT (PAT) uniemożliwiającym bezpośredni ruch peer-to-peer UDP/4500.'
          ],
          resolution: [
            'Uruchom `diagnose vpn ike gateway list` oraz `diagnose debug application ike -1`, szukając wymiany `shortcut-offer` / `shortcut-query`.',
            'Upewnij się, że na dial-up phase1 Huba ustawiono `net-device disable` oraz `exchange-interface-ip enable`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Fortinet ADVPN uruchamia bezpośredni tunel między oddziałami bez zrywania aktywnej sesji TCP i co ulepszył ADVPN 2.0 w FortiOS 7.4/7.6?',
          a: 'Początkowo Spoke A wysyła ruch do Spoke B przez Hub. Dzięki `auto-discovery-sender enable` Hub rozpoznaje ruch tranzytowy między dwoma oddziałami ADVPN i odsyła szyfrowaną ofertę Shortcut Offer kanałem IKE do Spoke A z publicznym IP WAN Spoke B. Oddziały negocjują bezpośrednie IPsec Child SA (`shortcut`) i aktualizują FIB/BGP, płynnie przenosząc sesję na bezpośredni tunel. **ADVPN 2.0** (7.4/7.6) usuwa zależność od centralnego Huba poprzez rozproszone wykrywanie ścieżek na brzegu i ciągły pomiar SLA edge-to-edge dla wszystkich łączy WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dual-ISP SD-WAN + ADVPN Hub-and-Spoke',
        objectives: ['Zweryfikować automatyczny failover przy utracie pakietów i utworzenie bezpośredniego tunelu skrótu.'],
        steps: [
          'Skonfiguruj Hub + 2 Spokes z podwójnymi nakładkami IPsec ISP i BGP route reflection.',
          'Wstrzyknij 5% utraty pakietów na ISP1; sprawdź, czy `diagnose sys sdwan health-check` wykrywa naruszenie SLA #1 i przełącza ruch na ISP2 w 1.5s.',
          'Wykonaj ping z LAN Spoke 1 do LAN Spoke 2 i potwierdź pojawienie się dynamicznego skrótu w `diagnose vpn tunnel list`.'
        ]
      }
    },
    'ipsec-remote-access-fortios76': {
      title: 'IPsec Site-to-Site i dostęp zdalny (wycofanie SSL-VPN w FortiOS 7.6)',
      overview: 'Opanuj Route-Based IKEv2 Site-to-Site IPsec VPN oraz zdalny dostęp Dial-Up IPsec — w tym przełomową zmianę na lata 2026–2027 w **FortiOS 7.6.3+**, gdzie Fortinet definitywnie usunął tryb tunelowy SSL-VPN na rzecz IPsec VPN (włącznie z enkapsulacją TCP/443) i ZTNA.',
      keyConcepts: [
        { term: 'FortiOS 7.6.0 (modele 2GB) a wycofanie SSL-VPN w 7.6.3', detail: 'W **FortiOS 7.6.0** OBA tryby SSL-VPN (tunnel mode i web mode) usunięto na modelach FortiGate z **2 GB RAM lub mniej** (np. serie 40F/60F/61F). W **FortiOS 7.6.3** Fortinet globalnie usunął **SSL-VPN tunnel mode ze wszystkich modeli FortiGate** niezależnie od RAM (tryb web przemianowano na **Agentless VPN**, gdzie pozwala sprzęt). Istniejące konfiguracje i polityki SSL-VPN NIE są migrowane przy aktualizacji.' },
        { term: 'IPsec po TCP/443 (FortiOS 7.6.3)', detail: 'W 7.6.3 użyj set transport tcp w fazie 1 i sprawdź set ike-tcp-port 443 w config system settings. Sprawdź kolizje z portem GUI i zgodność klienta.' },
        { term: 'Route-Based IPsec (`vpn ipsec phase1-interface`)', detail: 'Tworzy wirtualny interfejs tunelowy (`wan1-to-hq`) routowany statycznie, przez OSPF, BGP lub SD-WAN z selektorami Phase 2 `0.0.0.0/0`.' },
        { term: 'DPD (Dead Peer Detection)', detail: 'Tryby `on-idle` lub `on-demand` szybko wykrywają niedostępność partnera i usuwają martwe SA, pozwalając przejąć ruch trasom zapasowym lub SD-WAN.' }
      ],
      architectureDetails: [
        'Krytyczne ostrzeżenie na rozmowy 2026–2027: bezpośrednia aktualizacja FortiGate ze starszym SSL-VPN tunnel mode do FortiOS 7.6.3+ po cichu usuwa konfigurację SSL-VPN i jej polityki! Organizacje MUSZĄ przed aktualizacją zmigrować użytkowników na **IKEv2 Dial-Up IPsec (UDP/4500 lub TCP/443)**, **ZTNA Access Proxy** lub **FortiSASE**.',
        'W wielowendorowych tunelach Site-to-Site IPsec (FortiGate <-> Palo Alto / Cisco) stosuj IKEv2, AES-256-GCM (lub AES-256-CBC + SHA256), DH Group 19/14, wyłącz `add-route` przy BGP przez tunel i przypisz adresy `/30` lub `/31` na interfejsie tunelu (`config system interface`) dla przejrzystego peeringu BGP/OSPF.'
      ],
      cliTitles: [
        'IKEv2 Route-Based Site-to-Site VPN oraz Dial-Up IPsec po TCP/443 (standard 7.6)'
      ],
      comparisonTable: {
        title: 'Ewolucja dostępu zdalnego Fortinet (FortiOS 7.4 -> 7.6.3+)',
        headers: ['Metoda', 'Status w FortiOS 7.6.3+', 'Transport / Port', 'Zalecane zastosowanie'],
        rows: [
          ['SSL-VPN Tunnel Mode', 'USUNIĘTY (Wycofany)', 'TLS TCP/443', 'Tylko starsze wersje (<7.6.3); pilna migracja'],
          ['SSL-VPN Web Mode -> Agentless VPN', 'Zmieniono nazwę na Agentless VPN', 'HTTPS Reverse Proxy', 'Bezklientowy dostęp przez przeglądarkę do HTTP/RDP/SSH'],
          ['IKEv2 Dial-Up IPsec (UDP lub TCP/443)', 'Główny następca VPN', 'UDP 500/4500 lub TCP 443', 'Dostęp full/split-tunnel w FortiClient z akceleracją NP7'],
          ['ZTNA Access Proxy', 'Strategiczny standard Zero Trust', 'HTTPS/TCP Access Proxy', 'Dostęp per aplikacja weryfikowany tożsamością i tagami EMS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy zdalni tracą dostęp VPN natychmiast po aktualizacji FortiGate do FortiOS 7.6.3.',
          causes: [
            'FortiOS 7.6.3 usunął SSL-VPN tunnel mode; dawne ustawienia `vpn ssl settings` i polityki SSL-VPN zostały pominięte przy aktualizacji.'
          ],
          resolution: [
            'Przed aktualizacją zmigruj profile FortiClient EMS do **IKEv2 Dial-Up IPsec** (z transportem TCP/443 dla restrykcyjnych sieci hotelowych/lotniskowych) lub **ZTNA Access Proxy**.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Fortinet zmienił architekturę zdalnego dostępu VPN w FortiOS 7.6 i jaka jest Twoja strategia migracji z SSL-VPN?',
          a: 'Z powodu powtarzających się podatności powierzchni ataku SSL-VPN i braku akceleracji ASIC Fortinet całkowicie usunął SSL-VPN tunnel mode w FortiOS 7.6.3 (a wcześniej na modelach 2GB), przemianowując tryb web na Agentless VPN bez automatycznej konwersji konfiguracji. Moja strategia: 1) Audyt grup i tras split/full tunnel; 2) Wdrożenie **IKEv2 Dial-Up IPsec** (z `transport tcp` na porcie 443 tam, gdzie UDP/4500 jest blokowane), zyskując odciążenie NP7/CP9; 3) Przenoszenie kluczowych aplikacji HTTP/SSH/RDP do **ZTNA Access Proxy** z tagami postawy FortiClient EMS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Migracja dostępu zdalnego ze SSL-VPN na IKEv2 IPsec po TCP/443',
        objectives: ['Skonfigurować dynamiczne IKEv2 Phase 1/2 z EAP oraz Mode-Config i sprawdzić SA w CLI.'],
        steps: [
          'Skonfiguruj `RA-IPSEC-TCP443` z `ike-version 2`, `transport tcp`, `eap enable` i `mode-cfg enable`.',
          'Utwórz politykę z `RA-IPSEC-TCP443` do `LAN` i zweryfikuj zestawienie przez `diagnose vpn ike gateway list` oraz `diagnose vpn tunnel list`.'
        ]
      }
    },
    'fortinet-fgcp-ha': {
      title: 'FGCP High Availability: A/P, A/A, wybory Primary, Session Pickup i Split-Brain',
      overview: 'Projektuj i obsługuj klastry FortiGate Clustering Protocol (FGCP) Active-Passive oraz Active-Active — opanowując reguły wyboru Primary, zachowanie `override`, stanowy `session-pickup`, dedykowane łącza heartbeat i ochronę przed Split-Brain.',
      keyConcepts: [
        { term: 'Kolejność wyboru Primary w FGCP', detail: 'Oceniana ściśle sekwencyjnie (gdy `override` jest wyłączone, uptime wygrywa z priorytetem!): **1. Aktywne Monitored Ports -> 2. HA Uptime (jeśli różnica > 5 min i `override disable`) -> 3. Skonfigurowany Priority (wyższa liczba wygrywa!) -> 4. Wyższy Serial Number**.' },
        { term: 'Pułapka kierunku Priority', detail: 'W przeciwieństwie do części rozwiązań VRRP/Cisco, na FortiGate wygrywa **WYŻSZA wartość liczbowa Priority** (np. `200` pokonuje `128`).' },
        { term: '`override` (domyślnie wyłączone)', detail: 'Przy `override disable` (domyślnie) HA Uptime stoi PRZED Priority, więc zrestartowana jednostka główna NIE przejmuje roli z powrotem i nie powoduje drugiej przerwy. Przy `override enable` Priority wyprzedza Uptime.' },
        { term: 'Session Pickup (`session-pickup`)', detail: 'Synchronizuje tablice TCP (oraz opcjonalnie UDP/ICMP przez `session-pickup-connectionless`) i IPsec SA przez łącze heartbeat dla bezprzerwowego przełączenia.' },
        { term: 'Wirtualne adresy MAC i Gratuitous ARP', detail: 'FGCP przydziela współdzielone Virtual MAC (`00:09:0f:09:xx:yy`) interfejsom klastra; przy failoverze nowy Primary wysyła GARP, by przełączniki błyskawicznie odświeżyły tablice MAC.' }
      ],
      architectureDetails: [
        'Zawsze konfiguruj **minimum dwa dedykowane interfejsy heartbeat** (`hbdev ha1 50 ha2 50`) przez bezpośrednie kable krosowe lub odizolowane VLAN-y — NIGDY nie współdziel heartbeat z ruchem produkcyjnym.',
        'Skonfiguruj **osobne interfejsy zarządzania Out-of-Band** (`ha-mgmt-status enable`), aby móc łączyć się po SSH/HTTPS bezpośrednio do jednostki Secondary przy aktualizacjach lub rozwiązywaniu Split-Brain.',
        'W trybie **Active-Active** Primary nadal obsługuje cały routing/ARP i rozkłada wyłącznie **obciążone przez CPU sesje proxy/UTM** na jednostki Secondary — czyste sesje NPU zawsze kończą się na Primary! W 95% środowisk **Active-Passive** jest prostsze i bezpieczniejsze.'
      ],
      cliTitles: [
        'Konfiguracja FGCP Active-Passive HA i weryfikacja synchronizacji klastra'
      ],
      troubleshooting: [
        {
          symptom: 'Klaster HA zgłasza `Configuration out of sync` (rozbieżne sumy w `diagnose sys ha checksum show`).',
          causes: [
            'Niezgodność certyfikatu, bazy sygnatur FortiGuard lub lokalnego obiektu między węzłami.',
            'Utrata pakietów lub fragmentacja MTU na łączach `hbdev`.'
          ],
          resolution: [
            'Porównaj `diagnose sys ha checksum show` na Primary i Secondary (`execute ha manage 1`), aby wskazać dokładną różniącą się tablicę.',
            'Uruchom `diagnose sys ha checksum recalculate` na obu jednostkach, a w razie potrzeby `execute ha synchronize start` na Secondary.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przedstaw dokładną kolejność wyboru Primary w FGCP przy wyłączonym i włączonym `override` oraz wyjaśnij, który numer Priority wygrywa.',
          a: 'Na FortiGate wygrywa **wyższa** liczba Priority (200 > 100). Gdy `override` jest **wyłączone** (zalecane domyślnie), kolejność wygląda tak: 1) Najwięcej aktywnych **Monitored Interfaces**, 2) **HA Uptime** (jeśli różnica > 5 minut), 3) **Priority**, 4) **Serial Number**. Ponieważ Uptime jest przed Priority, naprawiony Primary pozostaje Secondary bez drugiego failoveru. Gdy `override` jest **włączone**, Priority przeskakuje przed HA Uptime i zawsze wymusza powrót roli na jednostkę o wyższym priorytecie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja elekcji FGCP, sum kontrolnych i `execute ha manage`',
        objectives: ['Zbudować 2-węzłowy klaster A/P FGCP, sprawdzić session-pickup i przełączenie przez port monitorowany.'],
        steps: [
          'Skonfiguruj FW-1 (`priority 200`) i FW-2 (`priority 100`) w trybie `a-p`, `session-pickup enable`, `override disable`, `monitor wan1 lan1`.',
          'Sprawdź `get system ha status` (`in-sync`) i identyczne sumy w `diagnose sys ha checksum show`.',
          'Wyłącz `wan1` na FW-1, potwierdź przejęcie roli przez FW-2 z zachowaniem sesji TCP, przywróć `wan1` i sprawdź, czy FW-2 pozostał Primary.'
        ]
      }
    },
    'fortimanager-fortianalyzer': {
      title: 'Centralne zarządzanie: FortiManager ADOMs i FortiAnalyzer',
      overview: 'Skaluj administrację wieloma urządzeniami FortiGate z użyciem **FortiManager** (Administrative Domains / ADOMs, Device Manager vs Policy & Objects, Policy Packages, historia rewizji, Install Preview) oraz centralnego logowania i analityki SOC w **FortiAnalyzer** (OFTP po TLS, magazyny logów ADOM, Event Handlers).',
      keyConcepts: [
        { term: 'ADOMs (Administrative Domains)', detail: 'Izolują zarządzane FortiGate według wersji FortiOS (np. 7.4 ADOM vs 7.6 ADOM), jednostki biznesowej lub klienta, z osobnymi Policy Packages i bazami obiektów.' },
        { term: 'Device Manager DB vs ADOM Policy DB', detail: 'Device Manager przechowuje ustawienia specyficzne dla urządzenia (interfejsy, trasy statyczne, BGP, DNS); Policy & Objects — wspólne polityki zapory, dynamiczne obiekty/interfejsy i profile bezpieczeństwa.' },
        { term: 'Per-Device Mapping i Normalized Interfaces', detail: 'Pozwalają wdrożyć jeden wspólny Policy Package (`CORP-BRANCH-PKG`) na 500 różnych modelach FortiGate przez mapowanie nazw logicznych (`LAN`, `WAN1`) na porty fizyczne (`port1` vs `internal1`).' },
        { term: 'Install Preview i Policy Check', detail: 'Zawsze uruchamiaj **Install Preview** przed wdrożeniem produkcyjnym, aby zweryfikować dokładny diff CLI; FortiManager utrzymuje pełną historię rewizji do natychmiastowego wycofania zmian.' },
        { term: 'FortiAnalyzer (FAZ)', detail: 'Odbiera skompresowane i szyfrowane logi w czasie rzeczywistym przez **OFTP (TCP/514)** z urządzeń FortiGate, dostarczając raporty historyczne, korelację incydentów SOC oraz wyzwalacze automatyzacji.' }
      ],
      architectureDetails: [
        'Wersja ADOM w FortiManager MUSI odpowiadać oprogramowaniu zarządzanych FortiGate — nigdy nie aktualizuj FortiGate do nowej gałęzi (np. 7.4 -> 7.6) przed aktualizacją samego FortiManager i migracją ADOM.',
        'Gdy administrator wprowadzi awaryjną zmianę bezpośrednio na FortiGate (status `Conflict` / `Modified` w FortiManager), NIE wypychaj na ślepo Policy Package — użyj **Retrieve Config** / Import Policy, jeśli zmiana ma zostać, w przeciwnym razie kolejny Install nadpisze ją stanem z FMG.',
        'Włącz **Workspace Mode** (blokowanie `Workflow` lub `Normal`) w zespołach wieloadministratorskich FortiManager, aby dwie osoby nie edytowały jednocześnie tego samego ADOM Policy Package.'
      ],
      cliTitles: [
        'Weryfikacja łączności z FortiManager i FortiAnalyzer na FortiGate'
      ],
      troubleshooting: [
        {
          symptom: 'Wdrożenie (Install) z FortiManager kończy się błędem `copy` lub `install` na jednym z FortiGate.',
          causes: [
            'Na tym urządzeniu brakuje Per-Device Mapping dla nowego Normalized Interface lub obiektu VIP.',
            'Wersja firmware FortiGate nie pasuje do wersji ADOM.'
          ],
          resolution: [
            'Sprawdź dokładny odrzucony wiersz CLI w szczegółach zadania **Install Log** w FortiManager.',
            'Zweryfikuj mapowania `Policy & Objects > Normalized Interface` i uruchom **Install Preview** przed ponowieniem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dzieje się w FortiManager, gdy inżynier wprowadzi awaryjną regułę bezpośrednio przez CLI na FortiGate, i jak bezpiecznie to zsynchronizować?',
          a: 'FortiManager wykrywa zmianę sumy kontrolnej przez FGFM (TCP/541) i oznacza urządzenie jako `Modified` / `Out-of-Sync` (Auto-Update zapisze zmianę urządzenia w Revision History, ale Policy Package pozostanie rozsynchronizowany). Ślepe uruchomienie Install Wizard nadpisze i usunie awaryjną regułę. Prawidłowa procedura to sprawdzenie różnic w Revision History, użycie **Import Policy** (lub odtworzenie reguły w ADOM Policy Package), weryfikacja przez **Install Preview** i dopiero wtedy Install.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Normalized Interfaces w FortiManager i Install Preview',
        objectives: ['Wdrożyć wspólny Policy Package na dwa różne modele FortiGate dzięki Per-Device Mappings.'],
        steps: [
          'Utwórz `7.6` ADOM, dodaj dwa FortiGate i zdefiniuj Normalized Interface `CORP-LAN` zmapowany na `port2` (FW-A) oraz `lan` (FW-B).',
          'Dodaj politykę z `CORP-LAN`, uruchom **Install Preview**, sprawdź wygenerowane CLI dla obu urządzeń i wykonaj instalację.'
        ]
      }
    },
    'fortigate-cli-troubleshooting': {
      title: 'Diagnostyka CLI FortiGate i playbook do rozmowy Senior',
      overview: 'Opanuj niezastąpiony zestaw diagnostyczny CLI FortiGate — `diagnose debug flow`, `diagnose sniffer packet`, `diagnose sys session list`, `get system ha status` oraz `diagnose vpn ike gateway list` — do błyskawicznego wykrywania przyczyn awarii na produkcji i podczas rozmów rekrutacyjnych.',
      keyConcepts: [
        { term: '`diagnose debug flow`', detail: 'Śledzi dokładną ścieżkę decyzyjną w jądrze FortiOS: interfejs wejściowy, kontrolę RPF, wybór trasy, NAT, dopasowane ID polityki (lub niejawną odmowę `policy-0`) i powód odrzucenia.' },
        { term: '`diagnose sniffer packet`', detail: 'Wbudowany odpowiednik tcpdump (interfejs `any`, filtr BPF, szczegółowość `1–6`, limit pakietów, znacznik czasu `a`/`l`). Poziom `4` drukuje nazwy interfejsów; poziom `6` zrzuca pełny hex do konwersji na `.pcap`.' },
        { term: '`get system ha status`', detail: 'Prezentuje stan zdrowia klastra, role Primary/Secondary, status synchronizacji, obciążenie łączy heartbeat i stan portów monitorowanych.' },
        { term: '`diagnose vpn ike gateway list` i `tunnel list`', detail: 'Weryfikuje stan Phase 1 IKE SA, liczniki DPD, NAT-T, selektory Phase 2 oraz liczniki zaszyfrowanych/odszyfrowanych bajtów (`enc`/`dec`).' }
      ],
      architectureDetails: [
        'Zawsze ustawiaj wąski filtr oraz limit `diagnose debug flow trace start <count>` (np. `20` pakietów, NIGDY bez limitu na obciążonym środowisku produkcyjnym) i ZAWSZE wywołuj `diagnose debug disable` + `diagnose debug reset` zaraz po teście.',
        'W `diagnose sniffer packet any "<bpf>" 4 0 l` poziom **`4`** pokazuje nazwę interfejsu, kierunek (`in`/`out`) i czas, co w kilka sekund ujawnia routing asymetryczny lub błędy NAT.',
        'W `diagnose vpn tunnel list` kontroluj liczniki `enc`/`dec`: jeśli `enc` rośnie, a `dec` wynosi `0`, ruch wychodzący szyfruje się poprawnie, natomiast po stronie zdalnej brakuje trasy/polityki powrotnej albo zapora po drodze blokuje przychodzące ESP/UDP 4500.'
      ],
      cliTitles: [
        'Kompletny podręcznik diagnostyczny CLI Senior FortiGate'
      ],
      troubleshooting: [
        {
          symptom: '`diagnose debug flow` wypisuje `reverse path check fail, drop` zaraz po wejściu pakietu.',
          causes: [
            'Kontrola RPF (Strict/Feasible) odrzuciła pakiet, ponieważ FortiGate nie ma trasy powrotnej do IP źródłowego przez interfejs wejściowy (asymetria lub brak trasy).'
          ],
          resolution: [
            'Sprawdź `get router info routing-table details <source-ip>`, aby ocenić routing powrotny.',
            'Napraw brakującą trasę/BGP lub asymetryczne ECMP (albo ustaw `set asymroute enable` wyłącznie wtedy, gdy asymetria wynika ze świadomego tymczasowego projektu).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W `diagnose debug flow` widzisz `iprope_in_check() check failed, drop` vs `reverse path check fail, drop` vs `Denied by forward policy check (policy 0)`. Co oznacza każdy z nich?',
          a: '`reverse path check fail, drop` oznacza błąd RPF na wejściu (brak trasy powrotnej do źródłowego IP przez dany interfejs — brakująca trasa lub routing asymetryczny). `iprope_in_check() check failed, drop` dotyczy pakietu kierowanego DO samego FortiGate (ruch Local-In: SSH/HTTPS/BGP/IKE) i odrzuconego przez Local-In Policy lub `allowaccess`. `Denied by forward policy check (policy 0)` oznacza poprawny routing przez zaporę, ale brak dopasowania do żadnej jawnej polityki `accept` i trafienie w niejawną blokadę.',
          difficulty: 'Principal'
        },
        {
          q: 'W `diagnose vpn tunnel list` licznik `enc` szybko rośnie, a `dec` pozostaje na 0. Jakie są 3 najczęstsze przyczyny?',
          a: '1) Zdalny peer odbiera zaszyfrowane pakiety ESP, ale jego lokalna polityka lub trasa blokuje/gubi odpowiedź; 2) Pośredni ISP lub zapora brzegowa wycina przychodzące ESP (protokół IP 50) albo NAT-T UDP/4500 w stronę naszego FortiGate; 3) Selektory Phase 2 lub routing po stronie zdalnej są asymetryczne (ruch zwrotny idzie otwartym tekstem lub innym tunelem).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Izolacja przyczyny źródłowej w CLI pod presją czasu',
        objectives: ['Wykorzystać `diagnose debug flow`, `diagnose sniffer` i `diagnose vpn` do zdiagnozowania 3 uszkodzonych przepływów.'],
        steps: [
          'Prześledź brak trasy (`reverse path check fail`), blokadę Local-In (`iprope_in_check`) oraz niejawną odmowę (`policy 0`) w `diagnose debug flow`.',
          'Przechwyć 20 pakietów przez `diagnose sniffer packet any "..." 4 20 l` i opisz zmiany interfejsów oraz NAT.'
        ]
      }
    }
  }
};
