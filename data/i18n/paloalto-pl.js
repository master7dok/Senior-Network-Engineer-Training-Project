window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.vendors['palo-alto'] = {
  tagline: 'Architektura SP3, App-ID/User-ID, SSL Decryption, NAT, Route-Based IPsec, HA i Strata Cloud Manager',
  versionFocus: 'PAN-OS 11.2 · PAN-OS 12.1 · Panorama · Strata Cloud Manager (2026–2027)',
  categories: {
    'panos-7day-bootcamp': {
      name: '7-dniowy intensywny bootcamp PAN-OS',
      summary: 'Ustrukturyzowany 7-dniowy sprint (łącznie 19 godzin): od podstaw PAN-OS i polityk bezpieczeństwa po NAT, VPN, HA, Panorama/SCM oraz pełny trening rozmowy kwalifikacyjnej po angielsku.'
    },
    'panos-security-architecture': {
      name: 'Zaawansowana architektura bezpieczeństwa i deszyfrowanie',
      summary: 'Przepływ pakietów SP3 Single-Pass Parallel Processing, kolejność ewaluacji pre-NAT/post-NAT, potoki App-ID/User-ID/Content-ID oraz inżynieria SSL/TLS Decryption.'
    },
    'panos-networking-ha': {
      name: 'Routing, NAT, VPN i wysoka dostępność (HA)',
      summary: 'Routing korporacyjny na Virtual Routers, BGP/OSPF/BFD, eliminacja routingu asymetrycznego, zaawansowane topologie NAT, Route-Based IPsec/GlobalProtect oraz Active/Passive vs Active/Active HA.'
    },
    'panos-troubleshooting-interview': {
      name: 'Diagnostyka usterek i przygotowanie do rozmowy Senior',
      summary: 'Produkcyjna diagnostyka dataplane (`test`, `show session`, `debug dataplane packet-diag`) i dogłębne odpowiedzi na 9+ kluczowych pytań rekrutacyjnych Senior PAN-OS.'
    }
  },
  subcategories: {
    'bootcamp-days-1-2': {
      name: 'Dni 1–2: Podstawy i polityki bezpieczeństwa',
      summary: 'Podstawy Management Plane i Dataplane, Security Zones, Virtual Routers, commit, App-ID oraz Security Profiles.'
    },
    'bootcamp-days-3-5': {
      name: 'Dni 3–5: NAT, VPN i High Availability',
      summary: 'Source/Destination/U-Turn NAT, Route-Based IPsec VPN i GlobalProtect oraz niezawodność Active/Passive HA.'
    },
    'bootcamp-days-6-7': {
      name: 'Dni 6–7: Centralne zarządzanie i egzamin końcowy',
      summary: 'Panorama Device Groups/Templates, migracja do Strata Cloud Manager (SCM), logi/pcap dataplane i pełna symulacja rozmowy.'
    },
    'sp3-packet-flow-appid': {
      name: 'Przepływ pakietów SP3, App-ID, User-ID i Content-ID',
      summary: 'Wewnętrzny potok dataplane, sekwencja sprawdzania Zone/NAT/Policy oraz dynamiczne silniki identyfikacji Layer 7.'
    },
    'ssl-tls-decryption': {
      name: 'Inżynieria SSL/TLS Decryption',
      summary: 'Forward Proxy, Inbound Inspection, architektura certyfikatów PKI, obsługa TLS 1.3/Post-Quantum, wyjątki i diagnostyka niedziałających aplikacji.'
    },
    'vr-routing-asymmetry': {
      name: 'Virtual Routers, routing dynamiczny i asymetria',
      summary: 'Strojenie BGP/OSPF/BFD, ECMP Symmetric Return, Policy-Based Forwarding i usuwanie dropów z ruchu asymetrycznego.'
    },
    'advanced-nat-vpn-ha': {
      name: 'Zaawansowany NAT, IPsec/GlobalProtect i Active/Active HA',
      summary: 'Bidirectional/U-Turn NAT, Route-Based IPsec i GlobalProtect HIP oraz Active/Passive vs Active/Active HA i ochrona przed Split-Brain.'
    },
    'cli-diagnostics-interview-qa': {
      name: 'Playbook diagnostyki CLI i masterclass rekrutacyjny',
      summary: 'Biegłość w kluczowych poleceniach diagnostycznych CLI i pewne przechodzenie technicznych rozmów rekrutacyjnych.'
    }
  },
  topics: {
    'day1-panos-fundamentals': {
      title: 'Dzień 1: Podstawy PAN-OS (2h)',
      overview: 'Opanuj fundamenty NGFW Palo Alto Networks: rozdzielenie Management Plane (Control Plane) i Dataplane, konfigurację interfejsu Management (MGT), tworzenie interfejsów Layer 3, Security Zones i Virtual Routers oraz pracę z konfiguracją Candidate i Running przy bezpiecznym commit i kopiach zapasowych.',
      keyConcepts: [
        { term: 'Management Plane vs Dataplane', detail: 'Dedykowany CPU zarządzania obsługuje Web UI, CLI, logowanie i aktualizacje dynamiczne; osobne procesory Dataplane (DP) realizują przekazywanie pakietów, App-ID, Content-ID oraz szyfrowanie.' },
        { term: 'Konfiguracja Candidate vs Running', detail: 'Zmiany w GUI/CLI modyfikują wyłącznie Candidate Configuration w pamięci RAM, dopóki jawny `commit` nie zwaliduje ich i nie wdroży do Running Configuration.' },
        { term: 'Security Zones', detail: 'Logiczne granice grupujące interfejsy (Layer 3, Layer 2, Virtual Wire, Tap, Tunnel). Polityki bezpieczeństwa ściśle kontrolują ruch między strefami (interzone) lub wewnątrz strefy (intrazone).' },
        { term: 'Virtual Router (VR) / Logical Router', detail: 'Zapewnia niezależne tablice routingu (static, OSPF, BGP) na poziomie tenanta lub VRF. PAN-OS 11+ wprowadza dodatkowo silnik Advanced Routing Engine (ARE) Logical Routers.' },
        { term: 'Audyt i kopie zapasowe konfiguracji', detail: 'Zapisuj nazwane migawki (`save config to <name>.xml`), eksportuj Device State (zawiera klucze prywatne/certyfikaty + konfigurację) i porównuj rewizje przez `show config diff`.' }
      ],
      architectureDetails: [
        'Port MGT działa we własnej, odizolowanej tablicy routingu zarządzania (oddzielnej od dataplane Virtual Routers) i korzysta z Service Routes, gdy usługi zarządzania (DNS, NTP, LDAP, Panorama, WildFire) muszą wychodzić przez interfejs dataplane zamiast MGT.',
        'W jednej Security Zone nie można mieszać różnych typów interfejsów — każdy interfejs przypisany do strefy musi być tego samego typu (np. wszystkie Layer 3 lub wszystkie Virtual Wire).',
        'Operacja commit w PAN-OS przeprowadza walidację schematu, ostrzega przed nakładaniem się reguł i kompiluje polityki do tablic wyszukiwania dataplane; `commit validate` sprawdza składnię i logikę bez aktywacji zmian.',
        'W laboratoriach VM-Series (ESXi/KVM/EVE-NG) upewnij się, że CPU wspiera AES-NI, przydziel minimum 2–4 vCPU i 6.5–9 GB RAM dla PAN-OS 11.x, a promiscuous mode / MAC spoofing włączaj tylko tam, gdzie wymaga tego HA lub VWire.'
      ],
      cliTitles: [
        'Początkowa konfiguracja Management, Security Zones, interfejsów Layer 3 i Virtual Router',
        'Kopia zapasowa konfiguracji, diff i weryfikacja operacyjna'
      ],
      troubleshooting: [
        {
          symptom: 'Zapora nie może połączyć się z serwerami DNS, NTP ani aktualizacji Palo Alto po wstępnym wdrożeniu.',
          causes: [
            'Interfejs MGT nie ma skonfigurowanej bramy domyślnej lub serwera DNS.',
            'Port MGT nie ma dostępu do Internetu, a Service Routes nie zostały przekierowane na interfejs dataplane.'
          ],
          resolution: [
            'Sprawdź `show system info` i wykonaj ping z MGT: `ping source 10.250.1.10 host 8.8.8.8`.',
            'Jeśli ruch zarządzający ma wychodzić przez dataplane, skonfiguruj `Device > Setup > Services > Service Route Configuration`.'
          ]
        },
        {
          symptom: 'Ruch nie przechodzi między dwoma interfejsami Layer 3 mimo reguły Allow All.',
          causes: [
            'Interfejsy dodano do Security Zones, ale pominięto je w Virtual Router.',
            'Interface Management Profile blokuje ping/odpowiedzi lub interfejsy są w stanie `down`.'
          ],
          resolution: [
            'Wykonaj `show interface all` i `show routing fib`, aby potwierdzić przynależność interfejsów do tego samego VR i obecność tras.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij rozdzielenie Management Plane i Dataplane w PAN-OS oraz dlaczego ma ono kluczowe znaczenie podczas awarii lub ataku DDoS.',
          a: 'Management Plane działa w wydzielonej domenie CPU/pamięci i obsługuje SSH/HTTPS GUI, łączność z Panorama/SCM, logowanie oraz aktualizacje dynamiczne. Dataplane wykorzystuje dedykowane procesory/FPGA do przekazywania pakietów, obsługi sesji, App-ID i inspekcji Threat. Podczas skoku CPU w dataplane lub ataku DDoS administratorzy nadal mogą połączyć się przez MGT po SSH/GUI, sprawdzić logi, wdrożyć reguły mitygujące lub wykonać failover bez blokowania warstwy zarządzania.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między zapisaniem nazwanej migawki konfiguracji a eksportem Device State?',
          a: 'Zapis lub eksport `running-config.xml` pobiera wyłącznie konfigurację XML. Eksport `Device State` pakuje konfigurację XML wraz z krytycznym stanem lokalnym: certyfikatami Panorama/SCM, kluczami prywatnymi GlobalProtect/Decryption oraz sekretami zaszyfrowanymi przez Master Key — co jest niezbędne przy odtwarzaniu sprzętu (RMA).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab 1: Podstawowe uruchomienie PAN-OS VM-Series',
        objectives: [
          'Skonfigurować MGT IP, DNS, NTP i hasło administratora.',
          'Utworzyć strefy TRUST i UNTRUST, przypisać ethernet1/1 i ethernet1/2 do VR-MAIN oraz zapisać migawkę konfiguracji.'
        ],
        steps: [
          'Wdróż obraz ewaluacyjny VM-Series i ustaw statyczne IP MGT w CLI (`set deviceconfig system ...`).',
          'Zaloguj się do Web UI, skonfiguruj `ethernet1/1` (TRUST) i `ethernet1/2` (UNTRUST) jako interfejsy Layer 3 z Interface Management Profile zezwalającym na Ping.',
          'Dodaj oba interfejsy do `VR-MAIN` ze statyczną trasą domyślną do bramy nadrzędnej.',
          'Wykonaj `commit` i wyeksportuj zarówno `running-config.xml`, jak i `Device State`.'
        ]
      }
    },
    'day2-security-policies': {
      title: 'Dzień 2: Polityki bezpieczeństwa i profile (3h)',
      overview: 'Zbuduj polityki bezpieczeństwa oparte na zasadzie najmniejszych uprawnień z wykorzystaniem stref, obiektów Address/Service, App-ID (`application-default`), Security Profile Groups (Antivirus, Anti-Spyware, Vulnerability Protection, URL Filtering, WildFire) oraz spójnego logowania ruchu.',
      keyConcepts: [
        { term: 'Ewaluacja od góry do dołu (First-Match)', detail: 'Reguły bezpieczeństwa są sprawdzane sekwencyjnie od góry; pierwsza pasująca reguła wykonuje swoją akcję (Allow, Deny, Drop, Reset) i przerywa dalsze wyszukiwanie.' },
        { term: 'Domyślne reguły Interzone i Intrazone', detail: '`intrazone-default` domyślnie zezwala na ruch wewnątrz tej samej strefy; `interzone-default` blokuje ruch między różnymi strefami. Obie mają wyłączone logowanie — zawsze nadpisuj je, aby logować odrzucenia.' },
        { term: 'Usługa Application-Default', detail: 'Wymusza, aby rozpoznane App-ID działało wyłącznie na swoich standardowych portach IANA/producenta (np. `ssl` na TCP/443), blokując próby tunelowania po niestandardowych portach.' },
        { term: 'Security Profile Group', detail: 'Grupuje profile AV, Anti-Spyware (DNS Sinkholing), Vulnerability Protection, URL Filtering, File Blocking i WildFire Analysis do spójnego podpinania pod reguły Allow.' },
        { term: 'Tagowanie i grupowanie reguł', detail: 'Kolorowe tagi polityk porządkują wizualnie reguły przychodzące, wychodzące, DMZ oraz infrastrukturalne, ułatwiając audyt.' }
      ],
      architectureDetails: [
        'Podczas początkowego 3-kierunkowego uzgadniania TCP PAN-OS nie widzi jeszcze zawartości Layer 7, więc ocenia Security Policy na podstawie 5-tuple (Strefy, IP, Port), dopuszczając dowolne potencjalne App-ID na tym porcie.',
        'Po napłynięciu bajtów Layer 7 App-ID rozpoznaje właściwą aplikację (np. `web-browsing` -> `slack-base`) i ponownie ewaluuje tablicę Security Policy. Jeśli końcowe App-ID lub usługa narusza `application-default` albo trafia na niższą regułę Deny, sesja jest natychmiast przerywana.',
        'Włączaj `Log at Session End` (zamiast `Log at Session Start` w typowej produkcji, poza audytem długich dropów), aby zmniejszyć wolumen logów o połowę przy zachowaniu liczby bajtów, czasu trwania i finalnego App-ID.'
      ],
      cliTitles: [
        'Obiekty Address, Security Profile Group i reguła polityki App-ID'
      ],
      troubleshooting: [
        {
          symptom: 'Ruch pasuje do reguły Allow podczas handshake, a po kilku pakietach zostaje odrzucony (`aged-out` lub `policy-deny`).',
          causes: [
            'Reguła zezwala na `web-browsing` lub `ssl`, lecz App-ID przełącza się w trakcie sesji na pod-aplikację (np. `youtube-base`, `ms-teams`) nieujętą w regule.',
            'Service ustawiono na `application-default`, a aplikacja działa na niestandardowym porcie (np. SSL na TCP/8443).'
          ],
          resolution: [
            'Sprawdź Traffic Logs (`Monitor > Logs > Traffic`), analizując kolumny `Application` i `Session End Reason`.',
            'Dodaj docelowe App-ID lub utwórz niestandardowy obiekt Service (`tcp/8443`), jeśli niestandardowy port jest uzasadniony.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w Security Policies PAN-OS należy wybierać `application-default` zamiast `any` w kolumnie Service?',
          a: 'Ustawienie `any` pozwala aplikacji (np. `ssh` czy `ssl`) działać na dowolnym porcie TCP/UDP, co ułatwia obchodzenie kontroli portowej (np. SSH na TCP/443). `application-default` egzekwuje jednocześnie identyfikację Layer 7 App-ID oraz powiązanie ze standardowymi portami.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między akcjami `Deny`, `Drop` i `Reset` w politykach bezpieczeństwa PAN-OS?',
          a: '`Deny` stosuje domyślną metodę blokowania danej aplikacji (np. TCP RST dla ruchu web, cichy drop dla innych); `Drop` po cichu odrzuca pakiety bez powiadamiania nadawcy (najlepsze na skany z zewnątrz); `Reset Client/Server/Both` wysyła jawne pakiety TCP RST, aby wewnętrzne aplikacje zamykały połączenie natychmiast zamiast czekać na timeout.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab 2: Budowa wychodzącej polityki najmniejszych uprawnień z App-ID',
        objectives: [
          'Utworzyć Address Objects, Security Profile Group, regułę wychodzącą App-ID i zweryfikować Traffic Logs.'
        ],
        steps: [
          'Utwórz Address Object `CORP-NET` (`192.168.10.0/24`).',
          'Sklonuj domyślne profile bezpieczeństwa do grupy `CORP-STRICT-GROUP` (AV, Anti-Spyware, Vulnerability, URL Filtering).',
          'Skonfiguruj regułę `ALLOW-OUTBOUND-WEB` zezwalającą na `dns`, `web-browsing`, `ssl`, `ping` z `application-default` i `Log at Session End`.',
          'Nadpisz `interzone-default`, aby logować odmowy, przetestuj przepływy dozwolone/blokowane i zweryfikuj przez `test security-policy-match`.'
        ]
      }
    },
    'day3-nat-bootcamp': {
      title: 'Dzień 3: Architektura i diagnostyka NAT (3h)',
      overview: 'Wdróż Source NAT (Dynamic IP and Port / DIPP), Static 1:1 Bidirectional NAT, Destination NAT do publikacji serwerów DMZ oraz U-Turn NAT dla klientów wewnętrznych łączących się z lokalnymi serwerami przez publiczny FQDN.',
      keyConcepts: [
        { term: 'Dynamic IP and Port (DIPP)', detail: 'Translacja PAT wiele-do-jednego lub wiele-do-kilku, mapująca tysiące sesji wewnętrznych na pojedynczy adres wyjściowy lub pulę IP z użyciem efemerycznych portów źródłowych.' },
        { term: 'Destination NAT (DNAT)', detail: 'Tłumaczy publiczny adres/port docelowy na wewnętrzne IP serwera DMZ. Wymaga jawnej Security Policy dopasowanej do pre-NAT IP oraz post-NAT Destination Zone.' },
        { term: 'U-Turn NAT', detail: 'Rozwiązuje problem hairpinningu, gdy klient ze strefy TRUST rozwiązuje adres serwera DMZ na publiczny VIP — wymaga jednocześnie DNAT (VIP -> DMZ IP) i SNAT (Client -> IP zapory), aby ruch powrotny nie ominął firewalla.' },
        { term: 'NAT Oversubscription', detail: 'PAN-OS obsługuje konfigurowalny współczynnik nadsubskrypcji DIPP (`1x`, `2x`, `4x`, `8x`), wielokrotnie wykorzystując porty źródłowe dla różnych krotek docelowego IP/portu na dużych bramach.' }
      ],
      architectureDetails: [
        'PAN-OS ewaluuje reguły NAT Policy przed regułami Security Policy w fazie slow-path tworzenia sesji, używając oryginalnych (pre-NAT) stref i IP do dopasowania reguły NAT, a następnie ustala post-NAT strefę docelową poprzez drugie sprawdzenie tablicy routingu.',
        'Security Policies ZAWSZE odnoszą się do **pre-NAT Source IP**, **pre-NAT Destination IP**, **pre-NAT Source Zone** oraz **post-NAT Destination Zone**.',
        'Dla adresów Static/Destination NAT innych niż fizyczne IP interfejsu PAN-OS automatycznie odpowiada na ARP (Proxy ARP) tylko wtedy, gdy publiczne IP należy do podsieci interfejsu wyjściowego (lub przy konfiguracji static ARP / loopback).'
      ],
      cliTitles: [
        'Wychodzący DIPP SNAT, przychodzący DNAT i U-Turn NAT'
      ],
      troubleshooting: [
        {
          symptom: 'Przychodząca reguła Destination NAT pasuje, ale ruch zostaje odrzucony przez Security Policy.',
          causes: [
            'W Security Policy wpisano prywatne IP post-NAT serwera DMZ zamiast publicznego VIP pre-NAT.',
            'W Security Policy wskazano Destination Zone `UNTRUST` zamiast strefy post-NAT (`DMZ`).'
          ],
          resolution: [
            'Popraw Security Policy: `Source Zone: UNTRUST`, `Destination Zone: DMZ`, `Destination Address: <Pre-NAT Public VIP>`.',
            'Zweryfikuj poleceniami `test nat-policy-match` i `test security-policy-match`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Konfigurując Destination NAT z Untrust do serwera w DMZ, jakie IP i jaką strefę wpisujesz w Security Policy?',
          a: 'Należy podać **docelowy adres IP pre-NAT** (publiczny VIP) oraz **docelową strefę post-NAT** (strefę DMZ, w której stoi prywatny serwer). PAN-OS najpierw ocenia NAT Policy i przez route lookup wyznacza strefę po translacji, lecz Security Policy sprawdza jeszcze na oryginalnych nagłówkach IP przed przepisaniem pakietu na wyjściu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab 3: Konfiguracja DIPP SNAT, przychodzącego DNAT i U-Turn NAT',
        objectives: ['Potwierdzić semantykę pre-NAT IP / post-NAT zone przy użyciu poleceń CLI `test`.'],
        steps: [
          'Dodaj `ethernet1/3` w strefie `DMZ` (`172.16.10.1/24`) z testowym serwerem WWW `172.16.10.20`.',
          'Skonfiguruj wychodzący DIPP SNAT, przychodzący DNAT oraz pasującą Security Policy (`UNTRUST -> DMZ`, cel `203.0.113.20`).',
          'Uruchom `test nat-policy-match` i `test security-policy-match`, a następnie sprawdź aktywną translację przez `show session all filter destination 203.0.113.20`.'
        ]
      }
    },
    'day4-vpn-bootcamp': {
      title: 'Dzień 4: IPsec Site-to-Site i GlobalProtect VPN (3h)',
      overview: 'Zbuduj tunele Route-Based IPsec Site-to-Site z wykorzystaniem IKE Phase 1 (IKEv2), profili szyfrowania IPsec Phase 2, logicznych interfejsów `tunnel`, Proxy IDs vs routingu dynamicznego oraz podstaw zdalnego dostępu GlobalProtect.',
      keyConcepts: [
        { term: 'Route-Based VPN (`tunnel.X`)', detail: 'PAN-OS wspiera wyłącznie Route-Based IPsec VPN na logicznych interfejsach `tunnel` podpiętych do Virtual Router i Security Zone, co pozwala uruchamiać trasy statyczne, OSPF lub BGP przez tunel.' },
        { term: 'IKE Phase 1 (IKE Crypto & Gateway)', detail: 'Tworzy szyfrowany kanał sterujący (preferowany IKEv2: AES-256-GCM lub AES-256-CBC + SHA256/SHA384 + DH Group 19/20/14) i uwierzytelnia węzły za pomocą PSK lub certyfikatów.' },
        { term: 'IPsec Phase 2 (IPsec Crypto & Proxy IDs)', detail: 'Negocjuje podrzędne SA do szyfrowania ruchu (`esp-aes-256-gcm` / `sha256` + PFS). Proxy IDs domyślnie wynoszą `0.0.0.0/0` dla Palo-to-Palo/Cisco VTI lub jawne podsieci dla partnerów Policy-Based.' },
        { term: 'GlobalProtect Portal i Gateway', detail: 'Portal dostarcza konfigurację klienta, listę bram i główne CA; Gateway terminuje tunel SSL/IPsec zdalnego dostępu, egzekwuje kontrole HIP (Host Information Profile) i przydziela adresy z puli.' }
      ],
      architectureDetails: [
        'Zawsze przypisuj interfejs `tunnel.X` do dedykowanej strefy VPN (np. `VPN-S2S`) zamiast `TRUST` czy `UNTRUST`, aby precyzyjnie kontrolować i logować ruch tunelowany.',
        'Jeśli którakolwiek strona stoi za urządzeniem NAT, włącz NAT-Traversal (NAT-T, UDP/4500) na IKE Gateway; w przeciwnym razie protokół ESP (IP 50) nie przejdzie przez PAT.',
        'GlobalProtect najpierw próbuje zestawić IPsec (UDP/4501) dla najwyższej wydajności, a gdy zapory hotelowe/lotniskowe blokują UDP, automatycznie przełącza się na TLS/SSL (TCP/443).'
      ],
      cliTitles: [
        'IKEv2 Route-Based IPsec Site-to-Site VPN i diagnostyka CLI'
      ],
      troubleshooting: [
        {
          symptom: 'IKE Phase 1 wstaje (`show vpn ike-sa` aktywne), lecz Phase 2 nie zestawia się (`no ipsec-sa`).',
          causes: [
            'Niezgodność Proxy ID przy połączeniu z zaporą Policy-Based (Cisco ASA / Fortinet Policy VPN).',
            'Niezgodność grupy PFS (Perfect Forward Secrecy), czasu życia lub profilu kryptograficznego IPsec.'
          ],
          resolution: [
            'Sprawdź `less mp-log ikemgr.log` lub System Logs (`subtype eq vpn`) pod kątem komunikatów `NO_PROPOSAL_CHOSEN` lub `TS_UNACCEPTABLE`.',
            'Jawnie skonfiguruj Proxy IDs odpowiadające domenie szyfrowania drugiej strony.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak PAN-OS współpracuje z partnerem Policy-Based IPsec, skoro sam PAN-OS jest wyłącznie Route-Based?',
          a: 'Konfigurujesz standardowy interfejs Route-Based `tunnel.X` oraz trasy w VR, a w konfiguracji IPsec Tunnel definiujesz jawne **Proxy IDs** (lokalną i zdalną podsieć). PAN-OS wynegocjuje osobne Phase 2 Child SA dla każdego Proxy ID, spełniając wymagania urządzenia Policy-Based przy jednoczesnym routowaniu pakietów przez Virtual Router.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab 4: Zestawienie tunelu IKEv2 Site-to-Site i weryfikacja SA',
        objectives: ['Zestawić IKEv2 Phase 1 i Phase 2 SA między dwoma PAN-OS oraz przesłać ruch statyczny/BGP.'],
        steps: [
          'Utwórz `tunnel.10` w strefie `VPN-S2S` i podepnij do `VR-MAIN`.',
          'Skonfiguruj IKEv2 Crypto Profile, IKE Gateway, IPsec Crypto Profile oraz IPsec Tunnel z włączonym Tunnel Monitor.',
          'Dodaj politykę `TRUST <-> VPN-S2S`, przetestuj ping przez tunel i zweryfikuj `show vpn flow name TUN-BRANCH1`.'
        ]
      }
    },
    'day5-ha-bootcamp': {
      title: 'Dzień 5: High Availability (Active/Passive) (3h)',
      overview: 'Wdróż i przetestuj niezawodny klaster Active/Passive High Availability: łącze sterujące i synchronizacji HA1, łącze danych/sesji/IPsec SA HA2, Link/Path Monitoring, higienę Preemption oraz testy przełączania na żywo.',
      keyConcepts: [
        { term: 'HA1 (Control Link)', detail: 'Łącze Layer 3 do wymiany heartbeat, pakietów hello, synchronizacji konfiguracji oraz komunikatów maszyny stanów HA (TCP/28769 i 28260). Zawsze konfiguruj zapasowy link HA1 Backup (często MGT).' },
        { term: 'HA2 (Data Link)', detail: 'Łącze Layer 2 (EtherType `0x7261`) lub IP/UDP synchronizujące tablice aktywnych sesji, routingu/ARP/MAC oraz IPsec Security Associations (SAs) z Active do Passive.' },
        { term: 'Synchronizacja sesji', detail: 'Podtrzymuje połączenia TCP/UDP podczas failoveru bez zrywania sesji użytkowników; jednostka Passive przechowuje lustrzany stan w swoim dataplane.' },
        { term: 'Link i Path Monitoring', detail: 'Wyzwala deterministyczne przełączenie, gdy padną kluczowe porty dataplane (Link Monitoring) lub zawiedzie ping do bramy/next-hop (Path Monitoring).' },
        { term: 'Dobre praktyki Preemption', detail: 'Utrzymuj `Preemptive` **wyłączone** w produkcji, aby niestabilne lub flapujące urządzenie nie odbierało cyklicznie roli Active przed usunięciem przyczyny awarii.' }
      ],
      architectureDetails: [
        'Oba węzły HA MUSZĄ posiadać identyczny model sprzętu/VM, dokładnie tę samą wersję PAN-OS (major/minor/maintenance), identyczne wersje baz Threat/App-ID oraz aktywne licencje.',
        'W chwili failoveru nowy węzeł Active natychmiast rozsyła pakiety Gratuitous ARP (GARP) ze współdzielonymi wirtualnymi adresami MAC (`00:1b:17:00:xx:yy`), dzięki czemu przełączniki nadrzędne aktualizują tablice CAM w ułamku sekundy.',
        'Zawsze włączaj `HA2 State Synchronization` i `HA2 Keepalive` (`log-only` lub `split-datapath` zależnie od projektu), aby cicha awaria kabla HA2 nie pozostawiła jednostki Passive z nieaktualną tablicą sesji.'
      ],
      cliTitles: [
        'Konfiguracja Active/Passive HA i testy przełączania'
      ],
      troubleshooting: [
        {
          symptom: 'Węzły HA pozostają w stanie `Non-functional` lub `Config Sync: Out of Sync`.',
          causes: [
            'Niezgodność wersji PAN-OS lub wersji baz Threat/App-ID między urządzeniami.',
            'Brak HA1-backup lub rozjazd czasu NTP powodujący błąd walidacji certyfikatu na HA1.'
          ],
          resolution: [
            'Sprawdź dokładną przyczynę przez `show high-availability all`.',
            'Po wyrównaniu wersji uruchom `request high-availability sync-to-remote running-config` na jednostce Active.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie produkcyjni wyłączają Preemption w parach Active/Passive HA na PAN-OS?',
          a: 'Przy włączonym Preemption zrestartowana lub niestabilna jednostka główna natychmiast odbierze rolę Active po powrocie do sieci — co może wywołać drugą przerwę w ruchu lub pętlę przełączeń, jeśli usterka (np. niestabilny transceiver optyczny) nadal występuje. Wyłączone Preemption zapewnia pojedynczy czysty failover i kontrolowany powrót w oknie serwisowym.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab 5: Konfiguracja A/P HA i pomiar przełączenia sesji',
        objectives: ['Zweryfikować synchronizację HA1/HA2, replikację aktywnych sesji oraz failover bez utraty SSH/ping.'],
        steps: [
          'Połącz FW-01 (priority 100) i FW-02 (priority 200) w Active/Passive HA z HA1, HA1-backup i HA2.',
          'Uruchom ciągłą sesję SSH oraz ping przez klaster; potwierdź obecność lustrzanej sesji na Passive (`show session all`).',
          'Wykonaj `request high-availability state suspend` na FW-01, obserwując przełączenie przez GARP bez zerwania sesji SSH.'
        ]
      }
    },
    'day6-panorama-scm': {
      title: 'Dzień 6: Panorama i Strata Cloud Manager (2h)',
      overview: 'Skaluj zarządzanie dziesiątkami lub tysiącami NGFW dzięki Panorama (Device Groups, Templates, Template Stacks, zmienne) oraz poznaj nowoczesne przejście w latach 2026–2027 na **Strata Cloud Manager (SCM)** do ujednoliconego zarządzania NGFW i Prisma SASE.',
      keyConcepts: [
        { term: 'Device Groups (Polityki i obiekty)', detail: 'Hierarchiczne kontenery zarządzające `Pre-Rules`, `Post-Rules`, obiektami oraz Security Profiles. Podrzędne DG dziedziczą ustawienia po nadrzędnych (`Shared` -> `Region` -> `Site`).' },
        { term: 'Templates i Template Stacks', detail: 'Zarządzają zakładkami `Network` i `Device` (interfejsy, strefy, VR, HA, syslog). Stacks łączą wiele szablonów ze ścisłym priorytetem od góry do dołu; zmienne (`$wan-ip`) parametryzują wartości per firewall.' },
        { term: 'Kolejność ewaluacji polityk (Panorama)', detail: '1. Panorama Pre-Rules (od góry) -> 2. Lokalne reguły firewalla -> 3. Panorama Post-Rules -> 4. Reguły domyślne (`intrazone-default` / `interzone-default`).' },
        { term: 'Strata Cloud Manager (SCM)', detail: 'Chmurowa platforma zarządzania wspierana przez AI, uzupełniająca lub zastępująca Panoramę dla sprzętowych/VM NGFW (PAN-OS 11.2/12.1) i Prisma Access SASE, oferująca AIOps oraz Best Practice Assessment (BPA).' }
      ],
      architectureDetails: [
        'Panorama wymaga dwuetapowego wdrażania zmian: `Commit to Panorama` zapisuje konfigurację w bazie Panoramy, a `Push to Devices` (`Commit and Push`) kompiluje i wysyła paczki konfiguracyjne do zarządzanych zapór.',
        'W Template Stacks **najwyższy** szablon na liście wygrywa, jeśli dwa szablony definiują ten sam parametr (np. serwer NTP lub MTU). Lokalne nadpisania na zaporze mają pierwszeństwo przed szablonem (oznaczone zieloną/pomarańczową ikoną zębatki).',
        'Od PAN-OS 11.2.8+ i 12.1.2+ telemetria urządzeń dla Strata Cloud Manager jest domyślnie włączona na nowo uruchamianych zaporach, zapewniając predykcyjne alerty pojemności, automatyczne grupy aktualizacji oraz spójną postawę polityk SASE/NGFW.'
      ],
      cliTitles: [
        'Weryfikacja łączności z Panorama / SCM i statusu push na zaporze'
      ],
      comparisonTable: {
        title: 'Panorama vs Strata Cloud Manager (SCM) — Operacje 2026/2027',
        headers: ['Wymiar', 'Panorama (On-Prem / VM)', 'Strata Cloud Manager (SCM SaaS)'],
        rows: [
          ['Model wdrożenia', 'Dedykowane urządzenie/VM zarządzane przez klienta (HA + Log Collectors)', 'Chmurowa usługa SaaS utrzymywana przez Palo Alto Networks'],
          ['Zarządzana flota', 'Sprzętowe PA-Series, VM-Series, CN-Series', 'Ujednolicone NGFW (PAN-OS 11.2/12.1) + Prisma Access / SD-WAN'],
          ['Hierarchia polityk', 'Shared -> Parent DG -> Child DG (Pre/Post Rules)', 'Hierarchia Folderów i Snippets z jednolitymi regułami SASE/NGFW'],
          ['Telemetria i AIOps', 'Wymaga osobnej integracji Telemetry/AIOps', 'Wbudowane AIOps, Command Center, ADEM i automatyczny BPA'],
          ['Środowiska Air-Gapped', 'Pełne wsparcie dla sieci odizolowanych', 'Wymaga wychodzącej łączności chmurowej do tenanta SCM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zapora zgłasza `Connected: No` do Panoramy lub wypychanie konfiguracji kończy się błędem.',
          causes: [
            'Wygasły certyfikat urządzenia Panorama lub niezgodny klucz uwierzytelniania.',
            'Template Stack zawiera sprzeczne nazwy VR/Zone odwołujące się do nieistniejących interfejsów lokalnych.'
          ],
          resolution: [
            'Sprawdź `show panorama-status` i `less mp-log ms.log`.',
            'Upewnij się, że MGT lub Service Route przepuszcza TCP/3978 (Panorama) oraz TCP/28443 (Telemetry/SCM).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest dokładna kolejność oceny Pre-Rules, reguł lokalnych i Post-Rules przy użyciu Panoramy?',
          a: 'Zapora analizuje reguły ściśle od góry do dołu w kolejności: 1) **Pre-Rules** (Shared -> Parent DG -> Child DG), 2) **Lokalne** reguły bezpośrednio na NGFW, 3) **Post-Rules** (Child DG -> Parent DG -> Shared), 4) Reguły **Default** (`intrazone-default` / `interzone-default`). Globalne blokady trafiają do Pre-Rules, a wspólne reguły końcowego logowania/odmowy — do Post-Rules.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab 6: Template Stack i dziedziczenie polityk Device Group',
        objectives: ['Zbudować modularny Template Stack ze zmiennymi i zweryfikować dziedziczenie Pre/Post rules.'],
        steps: [
          'Utwórz szablon bazowy (DNS/NTP/Syslog) i szablon regionalny (Zone/VR), łącząc je w Template Stack.',
          'Utwórz grupę nadrzędną `CORP-GLOBAL` z regułą `Pre-Rule` blokującą znane zagrożenia oraz grupę potomną `BRANCH-NYC` z lokalnymi regułami dostępu.',
          'Wykonaj Commit w Panoramie, Push na zaporę i zweryfikuj wynikową kolejność przez `show config merged`.'
        ]
      }
    },
    'day7-troubleshooting-mock-interview': {
      title: 'Dzień 7: Diagnostyka i próbna rozmowa po angielsku (3h)',
      overview: 'Połącz wiedzę z Dni 1–6 w podsumowującej sesji diagnostycznej oraz próbnej rozmowie kwalifikacyjnej po angielsku: logi Traffic/System/Threat, Session Browser, 4-etapowe Packet Captures (Receive/Firewall/Transmit/Drop), globalne liczniki dataplane i zwięzłe wyjaśnienia przy tablicy.',
      keyConcepts: [
        { term: '4-etapowy Packet Capture', detail: 'Dataplane PAN-OS przechwytuje pakiety na czterech etapach: `receive` (wejście z sieci przed obróbką), `firewall` (po dopasowaniu sesji/polityk), `transmit` (wyjście na sieć) oraz `drop` (dokładny odrzucony pakiet).' },
        { term: 'Globalne liczniki Dataplane', detail: '`show counter global filter packet-filter yes delta yes` izoluje sprzętowe/programowe dropy (np. `flow_policy_deny`, `flow_tcp_non_syn_drop`, `flow_nat_no_nat_ip`) wyłącznie dla odfiltrowanego ruchu testowego.' },
        { term: 'Session Browser i `show session`', detail: 'Prezentuje przepływy c2s (klient->serwer) i s2c (serwer->klient), translacje NAT, dopasowane reguły Security/NAT, stan App-ID i flagę offload.' },
        { term: 'Symulacja polityk (`test` CLI)', detail: '`test security-policy-match`, `test nat-policy-match` oraz `test routing fib-lookup` błyskawicznie weryfikują logikę bez generowania prawdziwego ruchu.' }
      ],
      architectureDetails: [
        'Zawsze ustawiaj wąski filtr 5-tuple (`debug dataplane packet-diag set filter`) i wyłączaj przechwytywanie natychmiast po teście, aby nie obciążać CPU dataplane na urządzeniach produkcyjnych.',
        'Gdy pakiet widnieje na etapach `receive` i `drop` (bez `transmit`), zestawienie zrzutu z licznikami `delta yes` jednoznacznie wskaże moduł odpowiedzialny za odrzucenie.',
        'Na anglojęzycznych rozmowach Senior strukturyzuj wypowiedzi według modelu **CARL** (Context -> Architecture Mechanism -> Risk/Edge-Case -> Live CLI Verification Command).'
      ],
      cliTitles: [
        'Kompletny proces 4-etapowego Packet Capture i globalnych liczników dropów'
      ],
      troubleshooting: [
        {
          symptom: 'Ruch pojawia się na etapie `receive`, zlicza `tcp_drop_packet` lub `flow_tcp_non_syn_drop` i nigdy nie dociera do `transmit`.',
          causes: [
            'Routing asymetryczny: początkowy SYN przeszedł przez inną zaporę/router, a SYN-ACK lub PSH/ACK dotarł do tej zapory bez istniejącej sesji.',
            'Hashowanie ECMP na przełącznikach/routerach rozdzieliło ścieżkę tam i z powrotem między dwie niezależne zapory.'
          ],
          resolution: [
            'Napraw asymetrię na poziomie topologii L3/ECMP (lub zastosuj Active/Active HA albo symetrię BGP MED/AS-prepend).',
            'Potwierdź diagnozę poleceniami `show session all filter source <ip>` i `show counter global filter packet-filter yes delta yes`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz dokładną sekwencję diagnostyczną, gdy użytkownik zgłasza brak dostępu do wewnętrznego serwera HTTPS za zaporą Palo Alto.',
          a: 'Najpierw weryfikuję routing i polityki bez ingerencji w ruch produkcyjny przez `test routing fib-lookup`, `test nat-policy-match` i `test security-policy-match`. Następnie przeszukuję Traffic Logs (`Monitor > Logs > Traffic`) lub `show session all filter destination <server-ip>`, sprawdzając czy powstała sesja, która reguła zadziałała i jaki jest `session-end-reason` (`policy-deny`, `tcp-rst-from-server`, `aged-out`). Jeśli brak logu, włączam wąski filtr `debug dataplane packet-diag` dla `receive`, `firewall`, `transmit`, `drop` wraz z `show counter global filter packet-filter yes delta yes`, aby udowodnić asymetrię, non-SYN drop lub problem z deszyfrowaniem TLS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab 7: Ćwiczenie Break-Fix i próbna rozmowa na czas',
        objectives: ['Zdiagnozować trzy wstrzyknięte usterki (błędna strefa DNAT, drop asymetryczny, zerwany TLS) w mniej niż 20 minut wyłącznie przez CLI.'],
        steps: [
          'Użyj poleceń `test` i `show session`, aby wykryć, dlaczego ruch DNAT wpada w `interzone-default`.',
          'Wykorzystaj `debug dataplane packet-diag` i `show counter global` do potwierdzenia usterki `flow_tcp_non_syn_drop`.',
          'Wygłoś 3-minutowe wyjaśnienie po angielsku dotyczące przepływu pakietów SP3 i kolejności NAT/Security.'
        ]
      }
    },
    'sp3-packet-flow-eval-order': {
      title: 'Architektura SP3, przepływ pakietów i kolejność ewaluacji polityk',
      overview: 'Zrozum architekturę Palo Alto Networks Single-Pass Parallel Processing (SP3) oraz szczegółowy cykl życia pakietu — zwłaszcza interakcję Security Policy z NAT Policy (pre-NAT IP, pre-NAT Source Zone, post-NAT Destination Zone) i reguły Interzone vs Intrazone.',
      keyConcepts: [
        { term: 'Single-Pass Parallel Processing (SP3)', detail: 'Realizuje obsługę sieciową, wyszukiwanie polityk, App-ID, User-ID i Content-ID (AV/IPS/URL/WildFire) w jednym strumieniowym przebiegu zamiast łączenia osobnych demonów proxy.' },
        { term: 'Slow Path (Tworzenie sesji)', detail: 'Pierwszy pakiet nowego przepływu przechodzi walidację L2/L3, Route Lookup, Zone Protection, ewaluację NAT, wyszukiwanie Security Policy oraz alokację wpisu sesji.' },
        { term: 'Fast Path (Ustanowiona sesja)', detail: 'Kolejne pakiety trafiają bezpośrednio w istniejący wpis w tablicy sesji, omijając przeszukiwanie reguł i przechodząc prosto do App-ID/Content-ID/enkapsulacji/wyjścia.' },
        { term: 'Zasada Pre-NAT IP / Post-NAT Zone', detail: 'Reguły NAT są oceniane PRZED Security Policy w Slow Path wyłącznie w celu poznania docelowej strefy post-NAT; Security Policy nadal dopasowuje **adresy IP pre-NAT**!' },
        { term: 'Ruch Interzone vs Intrazone', detail: 'Ruch w ramach jednej strefy wpada w `intrazone-default` (Allow); ruch międzystrefowy wpada w `interzone-default` (Deny). Jawne reguły nadpisują obie.' }
      ],
      architectureDetails: [
        'Dokładna kolejność Slow Path: 1) Interfejs wejściowy i walidacja L2/L3 -> 2) Ingress Zone Protection / DoS -> 3) Route Lookup (ustala interfejs wyjściowy i strefę pre-NAT) -> 4) Ewaluacja NAT Policy (jeśli DNAT zmienia docelowe IP, drugi Route Lookup wyznacza **post-NAT destination zone**) -> 5) Wyszukiwanie Security Policy (Pre-NAT Src Zone, Post-NAT Dest Zone, Pre-NAT Src IP, Pre-NAT Dest IP) -> 6) Instalacja sesji -> 7) App-ID / SSL Decrypt / Content-ID -> 8) Faktyczne przepisanie nagłówków (NAT rewrite) następuje tuż przed wyjściową enkapsulacją L2.',
        'Ponieważ rzeczywista translacja nagłówków IP zachodzi na wyjściu (krok 8), zrzut pakietów na etapie `receive` pokazuje nagłówki pre-NAT, natomiast etap `transmit` pokazuje nagłówki post-NAT.',
        'Odciążenie sprzętowe (offload na układach FPGA/ASIC w średnich i dużych PA-Series) przejmuje kwalifikujące się sesje po ustabilizowaniu App-ID, gdy nie jest już wymagana dalsza inspekcja L7 Content-ID.'
      ],
      cliTitles: [
        'Weryfikacja dokładnej kolejności oceny Policy i NAT w CLI'
      ],
      comparisonTable: {
        title: 'Macierz ewaluacji pakietu w PAN-OS (NAT vs Security Policy)',
        headers: ['Typ polityki', 'Strefa źródłowa', 'Strefa docelowa', 'Źródłowe IP', 'Docelowe IP'],
        rows: [
          ['Reguła NAT Policy', 'Strefa wejściowa Pre-NAT', 'Strefa wyjściowa Pre-NAT (z 1. Route Lookup)', 'Pre-NAT Source IP', 'Pre-NAT Destination IP'],
          ['Reguła Security Policy', 'Pre-NAT Source Zone', 'Post-NAT Destination Zone (z 2. Route Lookup przy DNAT)', 'Pre-NAT Source IP', 'Pre-NAT Destination IP'],
          ['Pakiet wyjściowy na drucie', 'Nd.', 'Interfejs strefy wyjściowej', 'Post-NAT Source IP (jeśli SNAT)', 'Post-NAT Destination IP (jeśli DNAT)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch niespodziewanie trafia w `intrazone-default` przy przejściu między dwoma interfejsami.',
          causes: [
            'Oba interfejsy przypadkowo przypisano do tej samej Security Zone.',
            'Ruch wewnątrz tej samej strefy jest domyślnie dozwolony, o ile nie zostanie zablokowany regułą jawną lub zmianą `intrazone-default`.'
          ],
          resolution: [
            'Sprawdź powiązania stref przez `show interface logical` i rozdziel różne poziomy bezpieczeństwa na osobne strefy.',
            'Nadpisz `intrazone-default`, aby logować lub blokować ruch, jeśli wymagana jest ścisła mikrosegmentacja.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź pakiet przez architekturę SP3 przy przychodzącym Destination NAT. Dlaczego Security Policy używa pre-NAT IP oraz post-NAT strefy?',
          a: 'W Slow Path PAN-OS wykonuje pierwszy route lookup dla publicznego VIP, dopasowuje regułę NAT (`UNTRUST -> UNTRUST`), wykrywa zmianę docelowego IP na prywatny adres w DMZ i wykonuje drugi route lookup, aby ustalić **docelową strefę post-NAT (`DMZ`)**. Następnie ocenia Security Policy używając tej **strefy post-NAT (`DMZ`)** oraz **pre-NAT IP** (ponieważ właściwa podmiana nagłówków następuje dopiero na wyjściu). Pozwala to tworzyć czytelne polityki międzystrefowe (`UNTRUST -> DMZ`) odwołujące się do zewnętrznego VIP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dowód działania Slow Path vs Fast Path oraz kolejności NAT/Security',
        objectives: ['Wykorzystać polecenia `test` i `show session id` do obserwacji pól Pre-NAT i Post-NAT.'],
        steps: [
          'Uruchom `test nat-policy-match` i `test security-policy-match` dla przychodzącego ruchu DNAT.',
          'Wywołaj aktywne żądanie HTTPS i zbadaj `show session id <id>`, porównując krotki c2s (pre-NAT) i s2c (post-NAT).'
        ]
      }
    },
    'appid-userid-contentid': {
      title: 'App-ID, User-ID (LDAP/WMI/Syslog/CIE) i Content-ID',
      overview: 'Opanuj trzy filary tożsamości w NGFW Palo Alto Networks: App-ID (klasyfikacja L7 oparta na dekoderach i zachowaniu), User-ID (mapowanie IP na konta AD/Entra/Okta przez LDAP, WMI, Syslog, XML API, GlobalProtect i Cloud Identity Engine) oraz Content-ID (strumieniowe wykrywanie zagrożeń).',
      keyConcepts: [
        { term: 'Cykl życia App-ID', detail: 'Przechodzi od uzgadniania TCP (`incomplete`) -> pierwszych bajtów (`insufficient-data` lub `unknown-tcp`) -> aplikacji bazowej (`ssl`/`web-browsing`) -> docelowej aplikacji (`ms-teams`, `github-base`).' },
        { term: 'Źródła mapowania User-ID', detail: 'PAN-OS uczy się mapowań IP-to-User przez **Cloud Identity Engine (CIE)**, odpytywanie logów zabezpieczeń kontrolerów domeny AD (WMI/WinRM), nasłuch Syslog (ISE/ClearPass/NAC), GlobalProtect Agent, Captive Portal lub XML API.' },
        { term: 'Cloud Identity Engine (CIE)', detail: 'Nowoczesna usługa chmurowa na lata 2026–2027 synchronizująca użytkowników i grupy z Entra ID (Azure AD), Okta, Ping oraz lokalnego AD pomiędzy NGFW, Panorama, SCM i Prisma Access bez awaryjnego odpytywania WMI.' },
        { term: 'Silnik Content-ID', detail: 'Jednolity silnik sygnaturowy skanujący odszyfrowane/jawne strumienie w czasie rzeczywistym pod kątem Antivirus, Anti-Spyware (C2/DNS Security), Vulnerability Protection (IPS), File Blocking, Data Filtering oraz WildFire.' }
      ],
      architectureDetails: [
        'WinRM (po HTTPS/HTTP) wyparł w większości klasyczny DCOM/WMI na nowoczesnych kontrolerach domeny Windows Server 2019/2022/2025, podczas gdy **Cloud Identity Engine (CIE)** stanowi strategiczny standard Palo Alto dla hybrydowych środowisk Entra ID / Okta.',
        'Zawsze łącz User-ID Group Mapping (`LDAP` lub `CIE`) z odpowiednim czasem wygaśnięcia (`User Identification Timeout`, np. 45–60 min) i wykluczaj podsieci serwerów wielodostępowych (`User-ID Ignore User List` lub wyłączenie sondowania WMI), aby serwery RDS/Citrix nie nadpisywały mapowań (tam używaj Terminal Services Agent).',
        'W logach ruchu `incomplete` oznacza nieukończony 3-kierunkowy handshake TCP (często błąd routingu lub blokada po drodze); `insufficient-data` oznacza nawiązanie połączenia, które zamknęło się przed przesłaniem wystarczającej liczby bajtów L7 do klasyfikacji.'
      ],
      cliTitles: [
        'Weryfikacja mapowań User-ID, list grup i sygnatur App-ID'
      ],
      troubleshooting: [
        {
          symptom: 'Logi ruchu pokazują `unknown-tcp` lub `insufficient-data` zamiast oczekiwanego App-ID.',
          causes: [
            '`incomplete`: wysłano SYN, brak odpowiedzi SYN-ACK (routing lub blokada przed zaporą).',
            '`insufficient-data`: handshake zakończony, lecz wymieniono <2–3 pakiety danych przed FIN/RST.',
            '`unknown-tcp`: zaszyfrowany lub własnościowy protokół niepasujący do żadnej sygnatury (często wymaga SSL Decryption lub Custom App-ID).'
          ],
          resolution: [
            'Sprawdź, czy włączono deszyfrowanie TLS dla ruchu HTTPS; bez niego aplikacje wewnątrz TLS widnieją jedynie jako `ssl`.',
            'Jeśli własna aplikacja wewnętrzna stale zgłasza się jako `unknown-tcp`, utwórz Custom Application Signature (`Objects > Applications`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między `incomplete`, `insufficient-data` i `unknown-tcp` w Traffic Logs PAN-OS?',
          a: '`incomplete` oznacza, że uzgadnianie TCP nie zakończyło się (brak SYN-ACK — problem z routingiem, blokada po drodze lub zamknięty port). `insufficient-data` oznacza ukończony handshake, lecz zamknięcie sesji zanim dotarło wystarczająco danych L7 do klasyfikacji. `unknown-tcp` oznacza pełną wymianę danych TCP, która nie dopasowała żadnego wbudowanego dekodera ani sygnatury App-ID.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak obsłużyć User-ID na wielodostępnych serwerach Citrix/RDS w porównaniu z nowoczesnymi kontami chmurowymi Entra ID?',
          a: 'Standardowe zbieranie zdarzeń z DC mapuje jednego użytkownika na jeden adres IP, więc kolejne logowania na serwerze terminalowym nadpisują poprzednie. Na hostach RDS/Citrix wdraża się **PAN-OS Terminal Services Agent**, przypisujący każdemu użytkownikowi osobny zakres portów źródłowych. Dla tożsamości chmurowych (Entra ID/Okta) stosuje się **Cloud Identity Engine (CIE)** do czystej synchronizacji grup i sesji SAML/GlobalProtect.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Parsowanie Syslog dla User-ID i weryfikacja CIE/TS',
        objectives: ['Pobrać zdarzenie logowania z NAC/ISE przez Syslog, zasilić mapowanie IP-to-User i wymusić politykę per użytkownik.'],
        steps: [
          'Skonfiguruj Syslog Parse Profile (`Device > User Identification > User Mapping > Palo Alto Networks User-ID Agent Setup > Syslog Filters`).',
          'Wyślij testowy komunikat Syslog mapujący `10.10.5.42` na `corp\\jdoe` i potwierdź przez `show user ip-user-mapping ip 10.10.5.42`.',
          'Utwórz regułę bezpieczeństwa zezwalającą tylko grupie `corp\\sec-admins` i sprawdź logi zezwoleń/odmów.'
        ]
      }
    },
    'ssl-tls-decryption-deep-dive': {
      title: 'SSL/TLS Decryption: Forward Proxy, Inbound i diagnostyka',
      overview: 'Projektuj i utrzymuj korporacyjne deszyfrowanie SSL/TLS bez psucia aplikacji biznesowych: SSL Forward Proxy (inspekcja wychodząca), SSL Inbound Inspection (ochrona serwerów wewnętrznych), zaufanie PKI przez Subordinate CA, obsługa TLS 1.3 / Post-Quantum Cryptography (PQC) w PAN-OS 11.2/12.1, wyjątki No-Decrypt oraz rozwiązywanie problemów z certificate pinning.',
      keyConcepts: [
        { term: 'SSL Forward Proxy (Wychodzące)', detail: 'Zapora działa jako zaufany MitM: terminuje handshake TLS klienta z użyciem korporacyjnego Subordinate CA (`Forward Trust`), weryfikuje certyfikat serwera docelowego i dynamicznie go podpisuje. Dla błędnych certyfikatów serwera używa `Forward Untrust`, aby przeglądarka ostrzegła użytkownika.' },
        { term: 'SSL Inbound Inspection', detail: 'Chroni serwery wewnętrzne (DMZ/VIP): na zaporę wgrywa się rzeczywisty certyfikat serwera wraz z kluczem prywatnym, dzięki czemu zapora odszyfrowuje przychodzący TLS i wykonuje inspekcję IPS/Threat.' },
        { term: 'Certyfikaty Forward Trust i Forward Untrust', detail: '`Forward Trust` musi być podpisany przez Enterprise Root CA i zaufany na stacjach przez GPO/MDM. `Forward Untrust` MUSI być niezaufanym samopodpisanym CA, aby końcówki nadal ostrzegały przy niewiarygodnym certyfikacie w Internecie!' },
        { term: 'Certificate Pinning i HSTS', detail: 'Aplikacje natywne (bankowość, aplikacje mobilne, Windows Update, aktualizatory Zoom/Slack, Python `pip`/`curl` z własnym magazynem CA) odrzucają certyfikaty MitM ze względu na twarde przypięcie klucza publicznego serwera lub wystawcy.' },
        { term: 'TLS 1.3 i gotowość PQC w PAN-OS 12.1', detail: 'PAN-OS 11.2/12.1 wprowadza sprzętowo przyspieszane deszyfrowanie TLS 1.3 oraz widoczność i kontrolę Post-Quantum Cryptography (PQC) w Decryption Profiles.' }
      ],
      architectureDetails: [
        'Zawsze wdrażaj dwa odrębne certyfikaty dla SSL Forward Proxy: 1) `FWD-TRUST-CA` (Subordinate CA z Enterprise PKI wdrożony do magazynów OS, Firefox/Java/Python), oraz 2) `FWD-UNTRUST-CA` (samopodpisany na zaporze, NIGDY nie dystrybuowany na stacje robocze).',
        'Buduj uporządkowany stos Decryption Policy: górne reguły = `No-Decrypt` dla kategorii regulowanych (`health-and-medicine`, `financial-services`, `government`) + wykluczenia aplikacji z pinningiem; dolna reguła = `Decrypt` (`SSL Forward Proxy`) dla reszty ruchu.',
        'Nigdy nie wyłączaj deszyfrowania dla całej podsieci, gdy jedna aplikacja przestaje działać — sprawdź `Monitor > Logs > Decryption`, odczytaj dokładny SNI/FQDN z błędem (`cert-validation-failure` lub `client-cert-requested` dla mTLS) i dodaj do `No-Decrypt` wyłącznie ten konkretny FQDN.'
      ],
      cliTitles: [
        'Polityka Decryption, profil wykluczeń i diagnostyka CLI'
      ],
      comparisonTable: {
        title: 'SSL Forward Proxy vs SSL Inbound Inspection',
        headers: ['Cecha', 'SSL Forward Proxy', 'SSL Inbound Inspection'],
        rows: [
          ['Kierunek ruchu', 'Użytkownicy wewnętrzni -> Internet / SaaS', 'Klienci zewnętrzni/wewnętrzni -> Wewnętrzne serwery DMZ'],
          ['Wymagane certyfikaty', 'Korporacyjny Sub-CA (Forward Trust) + Samopodpisany (Forward Untrust)', 'Kopia certyfikatu serwera wewnętrznego + klucz prywatny'],
          ['Zaufanie na kliencie', 'Klienci MUSZĄ ufać Forward Trust Sub-CA', 'Brak dodatkowych wymagań (zapora prezentuje prawdziwy certyfikat)'],
          ['Główne awarie', 'Certificate pinning, mTLS client certs, osobny magazyn CA w Firefox/CLI', 'Wygasły certyfikat niezaktualizowany na zaporze, niezgodność PFS/ECDHE']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wybrana aplikacja desktopowa lub narzędzie CLI (`git`, `python pip`, bankowość) zawodzi na handshake TLS po włączeniu SSL Forward Proxy.',
          causes: [
            'Aplikacja używa własnego wbudowanego magazynu CA (ignorując systemowy magazyn Windows/macOS) lub stosuje Certificate Pinning.',
            'Zdalny serwer żąda Mutual TLS (certyfikatu klienta mTLS), co załamuje się przy pośrednictwie proxy.'
          ],
          resolution: [
            'Sprawdź `Monitor > Logs > Decryption` oraz `show system setting ssl-decrypt exclude-cache`.',
            'Dla narzędzi deweloperskich (`pip`, `node`, `git`) wskaż firmowy Root CA przez `SSL_CERT_FILE` / `NODE_EXTRA_CA_CERTS`.',
            'Dla ścisłego pinningu lub mTLS SaaS dodaj dokładny SNI/FQDN do reguły `No-Decrypt` lub na listę SSL Exclusion List.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w SSL Forward Proxy potrzebujesz ZARÓWNO certyfikatu Forward Trust, jak i Forward Untrust?',
          a: 'Zapora podpisuje ruch certyfikatem **Forward Trust** (wydanym przez Enterprise CA, któremu ufają końcówki) tylko wtedy, gdy zewnętrzny serwer przedstawia prawidłowy, zaufany certyfikat. Jeśli zewnętrzny serwer ma certyfikat wygasły, samopodpisany lub unieważniony, zapora przepisuje go certyfikatem **Forward Untrust** (któremu końcówki celowo NIE ufają), aby przeglądarka nadal wyświetliła ostrzeżenie zamiast bezrefleksyjnie zaufać podejrzanej witrynie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak diagnozujesz aplikację, która przestaje działać po włączeniu SSL Forward Proxy, bez globalnego wyłączania deszyfrowania?',
          a: 'Najpierw sprawdzam `Monitor > Logs > Decryption` dla IP klienta, aby poznać dokładny powód (`unknown-ca`, `client-auth-req`, `unsupported-cipher` lub reset zaraz po ServerHello). Następnie analizuję `show counter global filter category proxy delta yes` oraz `show system setting ssl-decrypt exclude-cache`. Na koniec ustalam, czy aplikacja jedynie omija magazyn CA systemu OS (wówczas wgrywam Root CA do jej magazynu), czy używa ścisłego Certificate Pinning / mTLS (wtedy dodaję wyłącznie ten SNI/FQDN do górnej reguły `No-Decrypt`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Wdrożenie SSL Forward Proxy z selektywnym No-Decrypt',
        objectives: ['Wygenerować Forward Trust/Untrust CA, zweryfikować deszyfrowanie TLS 1.3 w Traffic Logs i wykluczyć domenę z pinningiem.'],
        steps: [
          'Wygeneruj Subordinate CA (`FWD-TRUST`) oraz samopodpisany CA (`FWD-UNTRUST`) w `Device > Certificate Management` i zaimportuj `FWD-TRUST` do przeglądarki testowej.',
          'Utwórz Decryption Profile wymuszający TLS 1.2+ i blokujący wygasłe/niezaufane certyfikaty.',
          'Dodaj `NO-DECRYPT-SENSITIVE` ponad `DECRYPT-ALL` i potwierdź `Decrypted: Yes` w `Monitor > Logs > Traffic`.'
        ]
      }
    },
    'vr-bgp-ospf-asymmetric': {
      title: 'Virtual Routers, BGP/OSPF/BFD i routing asymetryczny',
      overview: 'Projektuj odporny routing dynamiczny na Virtual Routers w PAN-OS (oraz Logical Routers Advanced Routing Engine w PAN-OS 11+) z użyciem BGP, OSPF i BFD dla subsekundowego failoveru, ECMP Symmetric Return oraz wykrywania i eliminacji odrzuceń z tytułu asymetrii.',
      keyConcepts: [
        { term: 'Virtual Router vs Logical Router', detail: 'Klasyczne Virtual Routers uruchamiają osobne procesy routingu per VR; Advanced Routing Engine (ARE) w PAN-OS 11+ wprowadza Logical Routers (oparte na FRR) z bogatszym filtrowaniem BGP/OSPF, skalowaniem BFD i pełnym wsparciem route-map.' },
        { term: 'BFD (Bidirectional Forwarding Detection)', detail: 'Zapewnia subsekundową (np. 3x 100ms = 300ms) detekcję awarii ścieżki dla BGP/OSPF/tras statycznych przez przełączniki L2 lub łącza WAN, gdzie fizyczny port nie spada.' },
        { term: 'ECMP i Symmetric Return', detail: 'Obsługuje do 4 (lub 8 na większych platformach) równokosztowych ścieżek; opcja `Symmetric Return` wymusza zwrot pakietów przez ten sam MAC i interfejs wejściowy.' },
        { term: 'Awaria przez routing asymetryczny', detail: 'Zachodzi, gdy początkowy SYN przechodzi przez Firewall A (zakładając sesję), a powrotny SYN-ACK lub dane trafiają na Firewall B (który nie ma wpisu sesji i odrzuca ruch przez `tcp-reject-non-syn` / `flow_tcp_non_syn_drop`).' }
      ],
      architectureDetails: [
        'Domyślnie PAN-OS wymusza ścisłą inspekcję stanową TCP (`tcp-reject-non-syn = yes`, `asymmetric-path = drop`). Wyłączanie `reject-non-syn` NIGDY nie jest zalecanym obejściem — osłabia bezpieczeństwo i i tak zawodzi przy NAT lub App-ID. Zawsze naprawiaj topologię routingu.',
        'Przy dual-homingu do dwóch ISP lub dwóch przełączników rdzeniowych przez BGP stosuj symetrycznie `AS-Path Prepending` + `Local Preference` (lub `MED`), aby ruch wychodzący i przychodzący zawsze trafiał na ten sam aktywny firewall.',
        'Policy-Based Forwarding (PBF) nadpisuje tablicę FIB Virtual Routera dla wybranego ruchu (np. sieć gościnna przez zapasowego ISP) i wspiera kontrolę `Monitor` next-hop z opcją `Symmetric Return`.'
      ],
      cliTitles: [
        'Konfiguracja BGP z BFD i ECMP Symmetric Return'
      ],
      troubleshooting: [
        {
          symptom: 'Sesja BGP zrywa się okresowo lub przełącza się zbyt wolno (90–180 sekund).',
          causes: [
            'BFD nie jest włączony lub timery BFD są zbyt agresywne jak na jitter wirtualnego dataplane.',
            'Domyślny hold-time BGP (90s) czeka na wygaśnięcie bez sygnału link-down przez pośredni switch L2.'
          ],
          resolution: [
            'Włącz BFD (`100ms x 3` na sprzętowych PA-Series, `300ms x 3` na VM-Series) i zweryfikuj przez `show routing bfd summary`.',
            'Sprawdź liczniki `show counter global filter category bfd`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego routing asymetryczny psuje stanowy firewall PAN-OS i dlaczego wyłączenie `reject-non-syn` jest złym obejściem?',
          a: 'Jeśli SYN wejdzie przez Firewall A, a SYN-ACK wróci przez Firewall B, Firewall B nie ma pasującej sesji w tablicy dataplane i odrzuca pakiet non-SYN (`flow_tcp_non_syn_drop`), chroniąc przed atakami na stan TCP. Nawet po tymczasowym wyłączeniu `tcp-reject-non-syn` Firewall B nie zna opcji handshake (Window Scaling), psuje stan Source/Destination NAT i nie może poprawnie wykonać App-ID/SSL Decryption na połowicznym strumieniu. Właściwym rozwiązaniem jest symetryczny routing L3 (BGP Local-Pref/AS-Prepend, koszt OSPF, PBF Symmetric Return lub Active/Active HA3).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Failover BGP + BFD i ECMP Symmetric Return',
        objectives: ['Zaobserwować subsekundową konwergencję BGP z BFD oraz zweryfikować ECMP symmetric return.'],
        steps: [
          'Zestaw eBGP między `VR-MAIN` w PAN-OS a routerem rdzeniowym z BFD `100ms x 3`.',
          'Włącz ECMP z `Symmetric Return` na dwóch równokosztowych uplinkach.',
          'Wyłącz pośrednio jeden uplink na porcie przełącznika i zmierz czas przełączenia w `show routing bfd`.'
        ]
      }
    },
    'advanced-nat-patterns': {
      title: 'Zaawansowany NAT: Bidirectional, U-Turn i Dual-ISP NAT',
      overview: 'Opanuj złożone korporacyjne architektury NAT: Static 1:1 Bidirectional NAT (z istotnymi zastrzeżeniami bezpieczeństwa), U-Turn NAT vs Split-Horizon DNS / DNS Rewrite oraz właściwą kolejność reguł Multi-ISP Source NAT.',
      keyConcepts: [
        { term: 'Bidirectional 1:1 Static NAT', detail: 'Automatycznie generuje niejawną odwrotną regułę SNAT obok reguły Static DNAT. Uwaga: wygenerowana reguła odwrotna dopasowuje strefę docelową `any`, jeśli nie zostanie zawężona — zawsze sprawdzaj `test nat-policy-match`!' },
        { term: 'U-Turn NAT vs Split-Horizon DNS', detail: 'Split-Horizon DNS zwraca wewnątrz sieci prywatny adres IP (unikając hairpinningu); U-Turn NAT tłumaczy jednocześnie Destination (Public VIP -> DMZ Private IP) i Source (Client IP -> IP interfejsu DMZ zapory), gdy Split DNS nie jest możliwy.' },
        { term: 'DNS Rewrite (opcja DNAT)', detail: 'Modyfikuje odpowiedzi DNS typu A przechodzące przez zaporę z publicznego VIP na prywatne IP, dzięki czemu klienci wewnętrzni łączą się bezpośrednio z serwerem DMZ bez U-Turn SNAT.' },
        { term: 'Kolejność reguł i przesłanianie (Shadowing)', detail: 'Bardziej szczegółowe reguły (np. No-NAT dla IPsec VPN lub U-Turn NAT) MUSZĄ znajdować się nad ogólnymi regułami `TRUST -> UNTRUST` DIPP SNAT.' }
      ],
      architectureDetails: [
        'Ilekroć zaznaczysz Bidirectional w Static 1:1 NAT, PAN-OS tworzy ukrytą wychodzącą regułę SNAT `Any -> Any` (lub dla wybranej strefy). Jeśli ten sam serwer komunikuje się przez tunel IPsec, zbyt szeroka reguła Bidirectional NAT może przypadkowo zNATować ruch VPN, o ile wyżej nie umieścisz reguły `No-NAT`.',
        'Przy U-Turn NAT translacja adresu źródłowego na IP interfejsu DMZ zapory maskuje prawdziwe IP klienta w logach serwera WWW — użyj nagłówka `X-Forwarded-For` na load balancerze lub Split-Horizon DNS, jeśli audyt backendu wymaga oryginalnych adresów.'
      ],
      cliTitles: [
        'Reguła No-NAT dla IPsec VPN oraz Static 1:1 NAT'
      ],
      troubleshooting: [
        {
          symptom: 'Ruch przez tunel IPsec VPN nie dopasowuje zdalnych Proxy IDs mimo poprawnych tras.',
          causes: [
            'Szeroka reguła `Dynamic IP and Port` lub `Bidirectional` NAT przetłumaczyła lokalną podsieć przed wejściem do tunelu.'
          ],
          resolution: [
            'Zweryfikuj przez `test nat-policy-match` dla `from TRUST to VPN-S2S`; dodaj jawną regułę `No-NAT` nad innymi regułami NAT lub ogranicz wychodzący SNAT wyłącznie do `to UNTRUST`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij U-Turn NAT w Palo Alto Networks i dlaczego wymagane są zarówno Destination, jak i Source NAT.',
          a: 'Gdy użytkownik ze strefy TRUST łączy się z wewnętrznym serwerem DMZ po jego publicznym VIP, pakiet wchodzi do TRUST i kieruje się ku UNTRUST. Najpierw Destination NAT zmienia publiczny VIP na prywatne IP w DMZ (`172.16.10.20`). Bez Source NAT serwer DMZ zobaczyłby prawdziwe IP klienta (`192.168.10.50`) i odpowiedziałby bezpośrednio (asymetrycznie z pominięciem zapory lub w L2, a klient odrzuciłby pakiet od `172.16.10.20`, bo oczekuje go od `203.0.113.20`!). Dodanie Source NAT (translacja źródła na IP interfejsu DMZ zapory) wymusza powrót odpowiedzi przez zaporę, która symetrycznie odwraca oba nagłówki.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Test pierwszeństwa No-NAT i U-Turn NAT',
        objectives: ['Zademonstrować przesłanianie między `No-NAT` a `DIPP` oraz dwukierunkową translację U-Turn.'],
        steps: [
          'Umieść `No-NAT` poniżej ogólnej reguły DIPP, uruchom `test nat-policy-match`, zaobserwuj niepożądany NAT, a następnie przenieś `No-NAT` na górę.',
          'Przetestuj dostęp U-Turn z TRUST do DMZ VIP i sprawdź translacje c2s oraz s2c w `show session all`.'
        ]
      }
    },
    'ha-ap-vs-aa-split-brain': {
      title: 'Active/Passive vs Active/Active HA i zapobieganie Split-Brain',
      overview: 'Porównaj architektury Active/Passive i Active/Active High Availability w PAN-OS, omawiając łącza HA1/HA2/HA3, wirtualne MAC vs floating IP, przekazywanie ruchu asymetrycznego przez HA3 oraz zapobieganie i wychodzenie ze Split-Brain.',
      keyConcepts: [
        { term: 'Active/Passive HA', detail: 'Jedna jednostka obsługuje 100% ruchu dataplane, a Passive utrzymuje zsynchronizowaną konfigurację (HA1) oraz sesje/IPsec SA (HA2). Proste, przewidywalne i zalecane przez Palo Alto w 95%+ wdrożeń.' },
        { term: 'Active/Active HA', detail: 'Oba firewalle równolegle przetwarzają sesje z użyciem Virtual Addresses / ARP Load-Sharing lub Floating IPs + L3 ECMP. Wymaga łącza **HA3** do przekazywania pakietów między jednostkami, gdy właściciel sesji != odbiorca pakietu.' },
        { term: 'HA3 (Packet Forwarding Link)', detail: 'Łącze Layer 2 (enkapsulacja MAC-in-MAC, EtherType `0x7262`) używane wyłącznie w Active/Active HA do kierowania pakietów asymetrycznych z węzła odbierającego do Session Owner.' },
        { term: 'Scenariusz Split-Brain', detail: 'Występuje przy jednoczesnej awarii łączy HA1 i HA1-Backup — oba firewalle uznają partnera za niedostępnego i promują się do roli Active, powodując konflikty IP/MAC w całej sieci.' }
      ],
      architectureDetails: [
        'Active/Active HA NIE podwaja przepustowości inspekcji L7 — w razie awarii jednej jednostki ocalała musi obsłużyć 100% ruchu produkcyjnego (zasada wymiarowania: nie przekraczać ~45% CPU na węzeł w A/A). Wybieraj Active/Passive, chyba że masz nieusuwalny routing asymetryczny na brzegu L3.',
        'Aby wyeliminować Split-Brain: 1) Zawsze konfiguruj dedykowane HA1 + osobne HA1-Backup (np. MGT przez niezależny switch OOB), 2) Włącz **Heartbeat Backup** na HA1, 3) Skonfiguruj **HA2 Keepalive** (`split-datapath` lub `log-only`), 4) Skonfiguruj **Link Monitoring** i **Path Monitoring**.'
      ],
      cliTitles: [
        'Diagnostyka Split-Brain HA, kontrola łączy i priorytetów'
      ],
      comparisonTable: {
        title: 'PAN-OS Active/Passive vs Active/Active HA',
        headers: ['Cecha', 'Active/Passive HA', 'Active/Active HA'],
        rows: [
          ['Wymagane łącza HA', 'HA1 (+ HA1 Backup) + HA2', 'HA1 (+ HA1 Backup) + HA2 + HA3 (Packet Forwarding)'],
          ['Przetwarzanie ruchu', 'Active obsługuje całość; Passive w gorącej rezerwie', 'Oba przekazują ruch; Session Owner realizuje inspekcję L7'],
          ['Tolerancja na asymetrię', 'Odrzuca asymetryczny powrót rozdzielony między węzły', 'Tolerowana przez przekazywanie HA3 do Session Owner'],
          ['Złożoność operacyjna', 'Niska (zalecana domyślnie)', 'Wysoka (Floating IPs, pule NAT Device-ID 0/1, narzut HA3)'],
          ['Skalowanie przepustowości', 'Wydajność jednego urządzenia (pełny zapas na failover)', 'Współdzielona (przy awarii nadal limitowana do 1 jednostki!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Awaria sieci z przerywaną utratą pakietów; oba firewalle zgłaszają `State: active`.',
          causes: [
            'Split-Brain: HA1 i HA1-Backup równocześnie utraciły łączność przy działających interfejsach dataplane.',
            'Oba węzły rozgłaszają identyczne Virtual MACs / Floating IPs, powodując niestabilność tablic CAM na przełącznikach.'
          ],
          resolution: [
            'Natychmiast wstrzymaj jedną jednostkę (`request high-availability state suspend`) przez konsolę/MGT OOB, przywracając pojedynczego Active.',
            'Odbuduj fizyczną redundancję HA1 + HA1-Backup na niezależnych przełącznikach/optyce i sprawdź `show high-availability control-link statistics`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij role łączy HA1, HA2 i HA3 w Palo Alto HA oraz kiedy wybrałbyś Active/Active zamiast Active/Passive?',
          a: 'HA1 to łącze sterujące L3 dla heartbeat, hello i synchronizacji konfiguracji. HA2 to łącze danych (L2/UDP) synchronizujące aktywne sesje, tablice ARP/routingu oraz IPsec SA. HA3 istnieje wyłącznie w Active/Active HA do przesyłania asymetrycznych pakietów w enkapsulacji MAC-in-MAC do Session Owner. W niemal każdym przedsiębiorstwie polecam **Active/Passive**, bo jest prostsze, unika pułapek split-NAT/HA3 i gwarantuje pełną wydajność po awarii. **Active/Active** ma sens tylko wtedy, gdy asymetrii L3 ECMP/BGP między dwoma brzegami DC nie można usunąć po stronie routerów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Symulacja ochrony przed HA1 Split-Brain',
        objectives: ['Sprawdzić działanie Heartbeat Backup przy zerwaniu HA1 oraz przełączenie Link Monitoring.'],
        steps: [
          'Skonfiguruj A/P HA z HA1, HA1-Backup (MGT) oraz HA2 Keepalive.',
          'Wyłącz port HA1 i potwierdź w `show high-availability all`, że klaster utrzymuje normalny stan przez HA1-Backup bez Split-Brain.',
          'Przywróć HA1, odłącz monitorowany uplink dataplane i potwierdź deterministyczny failover.'
        ]
      }
    },
    'panos-cli-diagnostics-mastery': {
      title: 'Biegłość CLI Dataplane: testy polityk, sesje i Packet-Diag',
      overview: 'Błyskawicznie izoluj usterki routingu, NAT, polityk, App-ID oraz sprzętowych dropów w PAN-OS, korzystając z zestawu narzędzi diagnostycznych CLI wymaganego od Senior Network Security Engineera.',
      keyConcepts: [
        { term: '`test security-policy-match`', detail: 'Symuluje dopasowanie Security Policy dla zadanego 6-tuple (`from`, `to`, `source`, `destination`, `protocol`, `destination-port`, `application`).' },
        { term: '`test nat-policy-match`', detail: 'Symuluje trafienie w regułę NAT i wypisuje wynikowy przetłumaczony adres IP oraz port źródła/celu.' },
        { term: '`show session all filter ...`', detail: 'Wylistowuje aktywne sesje dataplane filtrowane po IP, porcie, strefie, aplikacji lub regule, zwracając Session ID.' },
        { term: '`show session id <ID>`', detail: 'Pokazuje pełny stan sesji: przepływy c2s i s2c, interfejsy wejścia/wyjścia, flagi NAT, App-ID, stan deszyfrowania, dopasowaną regułę i przyczynę zakończenia.' },
        { term: '`debug dataplane packet-diag`', detail: 'Przechwytuje pakiety na żywo na etapach `receive`, `firewall`, `transmit` oraz `drop` w połączeniu z `show counter global filter packet-filter yes delta yes`.' }
      ],
      architectureDetails: [
        'Zawsze wykonuj `show counter global filter packet-filter yes delta yes` dwukrotnie (przed ruchem testowym, aby wyzerować deltę, i zaraz po nim) z aktywnym filtrem `packet-diag` — bez `packet-filter yes` liczniki obejmują cały ruch urządzenia.',
        'Przy skokach CPU dataplane (`show running resource-monitor minute last 15`) sprawdzaj `show session info` (obciążenie sesjami, CPS) oraz ciężkie przepływy (`show session all filter min-kb 100000`).'
      ],
      cliTitles: [
        'Niezbędny podręcznik poleceń diagnostycznych Senior PAN-OS CLI'
      ],
      troubleshooting: [
        {
          symptom: 'CPU Dataplane skacze okresowo powyżej 95%, powodując opóźnienia pakietów.',
          causes: [
            'Duże przepływy typu elephant (backupy/replikacja) poddawane inspekcji L7/SSL bez odciążenia sprzętowego ani QoS.',
            'Pozostawiony aktywny `packet-diag` capture na zaporze produkcyjnej.'
          ],
          resolution: [
            'Sprawdź `debug dataplane packet-diag show setting` i natychmiast wyłącz zapomniane przechwytywanie.',
            'Uruchom `show running resource-monitor` oraz `show session all filter`, aby zlokalizować najbardziej obciążające sesje.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak współpracują ze sobą `show counter global filter packet-filter yes delta yes` oraz `debug dataplane packet-diag`?',
          a: 'Najpierw ustawiasz wąski filtr 5-tuple w `debug dataplane packet-diag set filter`. Opcja `packet-filter yes` zawęża `show counter global` WYŁĄCZNIE do pakietów zgodnych z tym filtrem, a `delta yes` zwraca przyrost od poprzedniego wywołania. Jeśli wyślesz 5 pakietów ping i zobaczysz wzrost `flow_policy_deny` o 5, a w `drop.pcap` pojawi się dokładnie te 5 pakietów ICMP, masz 100% matematyczny dowód przyczyny i miejsca odrzucenia.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Izolacja usterki wyłącznie z poziomu CLI',
        objectives: ['Zdiagnozować zablokowany przepływ bez klikania w GUI — tylko przez `test`, `show session` i `packet-diag`.'],
        steps: [
          'Uruchom `test routing fib-lookup`, `test nat-policy-match` oraz `test security-policy-match` dla problematycznego adresu.',
          'Wykonaj 5-sekundowe przechwycenie `packet-diag` i przejrzyj `drop.pcap` poleceniem `view-pcap`.'
        ]
      }
    },
    'panos-senior-interview-masterclass': {
      title: 'Masterclass rozmowy Senior PAN-OS (9 kluczowych scenariuszy)',
      overview: 'Wyczerpujące wzorcowe odpowiedzi na 9 najczęstszych scenariuszy rozmów kwalifikacyjnych na stanowisko Senior Palo Alto Networks Security Engineer — obejmujące architekturę, przypadki brzegowe, dowody z CLI i praktyki na lata 2026–2027.',
      keyConcepts: [
        { term: 'Potok SP3 Single-Pass i kolejność NAT/Zone', detail: 'SP3 skanuje L7 App-ID, User-ID i Content-ID w jednym przebiegu. Slow Path ocenia **Pre-NAT Source/Destination IP** wraz z **Post-NAT Destination Zone** w regułach Security Policy.' },
        { term: 'Zmiana App-ID, zależności i Application Default', detail: 'Sesje startują warunkowo (`incomplete` / `insufficient-data`), a po analizie L7 zmieniają identyfikator (`ssl` -> `web-browsing` -> `slack-base`). `application-default` blokuje niestandardowe porty.' },
        { term: 'SSL Forward Proxy, HA Split-Brain i Panorama/SCM', detail: 'Podwójny model CA (Forward Trust + Untrust) zachowuje ostrzeżenia o błędnych certyfikatach. Active/Passive HA korzysta z HA1 + HA2, a Panorama Pre/Local/Post i Strata Cloud Manager porządkują reguły.' }
      ],
      architectureDetails: [
        'Rekruterzy na poziomach Senior/Principal sprawdzają głębię wykraczającą poza GUI: spodziewaj się pytań uzupełniających o moment przepisywania nagłówków NAT, zmianę App-ID w trakcie sesji, synchronizację IPsec SA po HA2 czy błędy SSL Decryption dla aplikacji z pinningiem.',
        'Wykazuj aktualną wiedzę z lat 2026–2027, odwołując się do Cloud Identity Engine (CIE) zamiast przestarzałego WMI polling, IKEv2 Route-Based VPN zamiast IKEv1/Policy VPN oraz Strata Cloud Manager (SCM) obok Panoramy.'
      ],
      cliTitles: [
        'Ściągawka szybkich poleceń weryfikacyjnych CLI na rozmowę'
      ],
      troubleshooting: [
        {
          symptom: 'Kandydat ma trudność z wyjaśnieniem, dlaczego dozwolona sesja zostaje zerwana w połowie transferu po zmianie App-ID.',
          causes: [
            'Mylenie klasycznego zapamiętywania stanu 5-tuple z dynamiczną ponowną ewaluacją L7 App-ID.'
          ],
          resolution: [
            'Wyjaśnij jasno: początkowy SYN tworzy sesję warunkowo; gdy ładunek L7 precyzuje `ssl` -> `slack-base`, PAN-OS ponownie sprawdza tablicę Security Policy. Jeśli `slack-base` nie jest dozwolone (lub narusza `application-default`), dataplane natychmiast zrywa połączenie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: '1. Co fundamentalnie odróżnia architekturę SP3 firmy Palo Alto od klasycznych zapór UTM?',
          a: 'Klasyczne urządzenia UTM łączą szeregowo osobne demony/proxy inspekcji (firewall -> proxy AV -> demon IPS -> filtr URL), wielokrotnie parsując i deszyfrując pakiety z dużym narzutem opóźnień. SP3 w PAN-OS skanuje strumień w jednym równoległym przebiegu we współdzielonej pamięci, stosując spójny silnik sygnatur jednocześnie dla App-ID, User-ID i Content-ID.',
          difficulty: 'Senior'
        },
        {
          q: '2. Dlaczego Security Policy w PAN-OS dopasowuje Pre-NAT IP oraz Post-NAT strefy?',
          a: 'W Slow Path PAN-OS wykonuje pierwszy route lookup, sprawdza NAT Policy i — jeśli DNAT zmienia docelowe IP — robi drugi route lookup dla prywatnego IP wyłącznie po to, aby poznać **Post-NAT Destination Zone**. Faktyczne przepisanie nagłówków następuje dopiero na wyjściu, więc podczas oceny Security Policy pakiet wciąż ma **Pre-NAT Source i Destination IP**.',
          difficulty: 'Principal'
        },
        {
          q: '3. Wyjaśnij cykl życia App-ID oraz różnicę między `incomplete` a `insufficient-data` w Traffic Logs.',
          a: 'PAN-OS wstępnie przepuszcza handshake TCP, jeśli pasuje dowolna reguła 5-tuple, a następnie analizuje bajty L7, doprecyzowując App-ID (`incomplete` -> `insufficient-data` -> `ssl` -> `ms-teams`) i ponownie ocenia politykę. `incomplete` oznacza nieukończony handshake (brak SYN-ACK); `insufficient-data` oznacza ukończony handshake zakończony przed zgromadzeniem wystarczającego ładunku L7.',
          difficulty: 'Senior'
        },
        {
          q: '4. Dlaczego SSL Forward Proxy wymaga dwóch osobnych CA (Forward Trust i Forward Untrust)?',
          a: 'Forward Trust (podpisany przez Enterprise CA i zaufany na końcówkach) przejrzyście podpisuje poprawne certyfikaty zewnętrzne. Forward Untrust (celowo niezaufany samopodpisany CA) podpisuje wygasłe lub niewiarygodne certyfikaty zewnętrzne, dzięki czemu przeglądarka nadal wyświetla ostrzeżenie bezpieczeństwa.',
          difficulty: 'Senior'
        },
        {
          q: '5. Jak zaprojektujesz U-Turn NAT, gdy klient wewnętrzny łączy się z publicznym IP serwera DMZ?',
          a: 'Stosując JEDNOCZEŚNIE Destination NAT (Public VIP -> DMZ Private IP) i Source NAT (Client IP -> IP interfejsu DMZ zapory) w regule `TRUST -> UNTRUST`. Bez Source NAT serwer DMZ odpowiedziałby bezpośrednio do klienta wewnętrznego (omijając zaporę lub odpowiadając z prywatnego IP zamiast VIP), co zerwałoby sesję.',
          difficulty: 'Senior'
        },
        {
          q: '6. Porównaj Active/Passive vs Active/Active HA oraz metody zapobiegania Split-Brain.',
          a: 'Active/Passive używa HA1 (sterowanie/konfiguracja) i HA2 (synchronizacja sesji/IPsec SA) z jednym aktywnym węzłem — to prosty i niezawodny standard. Active/Active dodaje HA3 (przekazywanie pakietów MAC-in-MAC) do Session Owner dla ruchu asymetrycznego. Zapobieganie Split-Brain: dedykowane HA1 + niezależne HA1-Backup (włączony Heartbeat Backup), HA2 Keepalives i wyłączone Preemption.',
          difficulty: 'Principal'
        },
        {
          q: '7. Jak Panorama (Device Groups, Templates) i Strata Cloud Manager (SCM) organizują polityki korporacyjne?',
          a: 'Panorama rozdziela polityki/obiekty (Device Groups: Pre-Rules -> Local Rules -> Post-Rules -> Defaults) od ustawień sieciowych/systemowych (Templates & Template Stacks, gdzie wygrywa najwyższy szablon). Strata Cloud Manager (SCM) łączy zarządzanie NGFW (PAN-OS 11.2/12.1) i Prisma SASE w SaaS z użyciem folderów, snippets, automatycznych aktualizacji oraz wbudowanego AIOps.',
          difficulty: 'Senior'
        },
        {
          q: '8. Dlaczego routing asymetryczny psuje PAN-OS i jak udowodnisz to w 60 sekund?',
          a: 'PAN-OS wymaga dwukierunkowego stanu (`flow_tcp_non_syn_drop` odrzuca pakiety non-SYN bez aktywnej sesji). Udowodnisz to w 60 sekund, ustawiając filtr 5-tuple w `debug dataplane packet-diag`, włączając przechwytywanie `receive` i `drop`, oraz uruchamiając `show counter global filter packet-filter yes delta yes`, gdzie wzrośnie `flow_tcp_non_syn_drop`.',
          difficulty: 'Principal'
        },
        {
          q: '9. Jak zmigrować starszy Policy-Based IPsec VPN do PAN-OS Route-Based IKEv2 VPN?',
          a: 'Utwórz logiczny interfejs `tunnel.X` w dedykowanej strefie `VPN-S2S` podpiętej do Virtual Router, skonfiguruj profile IKEv2 i IPsec (AES-256-GCM / SHA256 / DH19), włącz NAT-T w razie potrzeby, umieść `No-NAT` nad wychodzącym SNAT i zdefiniuj jawne Proxy IDs w konfiguracji tunelu zgodnie ze zdalną domeną szyfrowania (lub `0.0.0.0/0` przy przejściu obu stron na BGP po IPsec).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Pełna 30-minutowa symulacja rozmowy z obroną w CLI',
        objectives: ['Zwięźle odpowiedzieć na wszystkie 9 scenariuszy według schematu CARL i zademonstrować komendy CLI na żywo.'],
        steps: [
          'Rozrysuj na tablicy przepływ pakietów SP3 oraz kolejność ewaluacji NAT/Security.',
          'Zademonstruj `test security-policy-match`, `test nat-policy-match`, `show session id` i izolację dropów w `packet-diag` na labie.'
        ]
      }
    }
  }
};
