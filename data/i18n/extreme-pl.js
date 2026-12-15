/**
 * Extreme Networks — Polish (pl) Localization Overlay
 * Preserves all CLI commands, syntax, and technical acronyms in English.
 */
window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.vendors['extreme'] = {
  tagline: 'Sprzęt Universal Hardware Dual-Persona (Switch Engine i Fabric Engine), SPB 802.1aq, XIQ i Universal ZTNA',
  versionFocus: 'Switch Engine 32.7 / 33.x · Fabric Engine 9.0 / 9.1 · ExtremeCloud IQ i Universal ZTNA (2026–2027)',
  categories: {
    'extreme-universal-hardware': {
      name: 'Universal Hardware i architektura Dual-Persona NOS',
      summary: 'Jedno zunifikowane portfolio przełączników Universal Switching (5320/5420/5520/5720/7520/7720) uruchamiające Switch Engine (EXOS) albo Fabric Engine (VOSS).'
    },
    'extreme-switch-engine': {
      name: 'Przełączanie kampusowe i pierścieniowe Switch Engine (EXOS)',
      summary: 'Modularne procesy POSIX, semantyka VLAN/portów, redundancja MLAG ISC, ochrona pierścieni EAPS/ERPS (<50 ms) oraz Extreme Policy.'
    },
    'extreme-fabric-engine-spb': {
      name: 'Fabric Engine (VOSS) i Shortest Path Bridging (SPB)',
      summary: 'IEEE 802.1aq Shortest Path Bridging (SPB), pojedynczy control plane IS-IS, MAC-in-MAC 802.1ah, L2/L3 VSN oparte na I-SID oraz porównanie Fabric Connect vs. EVPN-VXLAN.'
    },
    'extreme-xiq-ztna-ops': {
      name: 'ExtremeCloud IQ (XIQ), Universal ZTNA i diagnostyka',
      summary: 'Zarządzanie w chmurze, AIOps CoPilot, Cloud NAC, ExtremeCloud Universal ZTNA oraz rozwiązywanie problemów na poziomie Senior.'
    }
  },
  subcategories: {
    'extreme-dual-persona-nos': {
      name: 'Wybór persony Switch Engine vs. Fabric Engine',
      summary: 'Zrozum abstrakcję sprzętową, przełączanie persony podczas wdrożenia Day-0/XIQ oraz pozycjonowanie architektoniczne.'
    },
    'exos-modular-vlans-mlag-eaps': {
      name: 'Modularny system, VLAN-y, MLAG i pierścienie EAPS/ERPS',
      summary: 'Opanuj semantykę CLI Switch Engine, agregację wieloprzełącznikową oraz deterministyczną ochronę pierścieni.'
    },
    'spb-isis-control-plane': {
      name: 'SPB (IEEE 802.1aq) i Control Plane IS-IS',
      summary: 'Zastąp STP, OSPF, PIM i BGP w rdzeniu kampusowym jednym ujednoliconym link-state fabriciem najkrótszych ścieżek IS-IS.'
    },
    'spb-isid-vsn-vs-vxlan': {
      name: 'Usługi I-SID (L2/L3 VSN) oraz Fabric Connect vs. EVPN-VXLAN',
      summary: 'Wdrażaj brzegowe L2 VSN, L3 VSN, Fabric Attach oraz porównuj SPB bezpośrednio z BGP EVPN-VXLAN.'
    },
    'xiq-copilot-nac-ztna': {
      name: 'ExtremeCloud IQ, Cloud NAC i Universal ZTNA',
      summary: 'Zarządzaj dostępem przewodowym, bezprzewodowym i zdalnym opartym na tożsamości z jednego chmurowego control plane.'
    }
  },
  topics: {
    'extreme-universal-dual-persona': {
      title: 'Universal Hardware i architektura Dual-Persona (Switch Engine vs. Fabric Engine)',
      overview: 'Extreme Networks wyeliminowało odizolowane linie sprzętowe, unifikując przełączniki kampusowe i Data Center (5320, 5420, 5520, 5720, 7520, 7720) w ramach **Universal Hardware**. Każdy przełącznik uniwersalny wspiera dwie persony systemu: operatorzy wybierają **Switch Engine** (rozwinięcie EXOS) do klasycznego przełączania kampusowego/MLAG/EAPS albo **Fabric Engine** (rozwinięcie VOSS) dla zautomatyzowanych fabriców Shortest Path Bridging (SPB / Fabric Connect) — z możliwością zmiany persony na tym samym sprzęcie przez ExtremeCloud IQ lub CLI.',
      keyConcepts: [
        {
          term: 'Model platformy Universal Hardware',
          detail: 'Oddziela zakup fizycznych przełączników/ASIC od wyboru sieciowego OS. Organizacje standaryzują zapasy sprzętowe na modelach dostępowych 5320/5420/5520 i rdzeniowych 5720/7520/7720, migrując etapami z STP/MLAG (Switch Engine) na SPB Fabric Connect (Fabric Engine).'
        },
        {
          term: 'Switch Engine (dawniej EXOS)',
          detail: 'Modularny OS na bazie Linuksa (gałęzie 32.7 / 33.x) przeznaczony do dostępu kampusowego, stackowania SummitStack, MLAG, przemysłowych pierścieni EAPS/ERPS oraz klientów Fabric Attach (FA).'
        },
        {
          term: 'Fabric Engine (dawniej VOSS)',
          detail: 'Operatorski system fabricowy (gałęzie 9.0 / 9.1) implementujący IEEE 802.1aq Shortest Path Bridging (SPB) z control plane IS-IS, enkapsulacją MAC-in-MAC (802.1ah), L2/L3 VSN oraz wielościeżkowym przekazywaniem bez STP.'
        },
        {
          term: 'Minimalne wersje dla Universal ZTNA',
          detail: 'Natywna obsługa egzekwowania ExtremeCloud Universal ZTNA Instant Secure Port wymaga Switch Engine 32.7.1+ lub Fabric Engine 9.0.2+.'
        }
      ],
      architectureDetails: [
        'Wybór persony następuje podczas Zero-Touch Onboarding (przez profil urządzenia w ExtremeCloud IQ) lub lokalnie przez `configure system-type` / bootloader (konwersja między Switch Engine i Fabric Engine wymaga czystego restartu oraz wyzerowania konfiguracji ze względu na zupełnie inne schematy konfiguracyjne).',
        'Popularna ścieżka migracji brownfield wdraża Fabric Engine w warstwie Campus Core / Distribution (`5720`/`7520`), pozostawiając przełączniki dostępowe `5420`/`5520` w trybie Switch Engine jako klientów **Fabric Attach (FA)** dynamicznie pobierających I-SID i VLAN-y przez LLDP!'
      ],
      comparisonTable: {
        title: 'Porównanie person Extreme Switch Engine i Fabric Engine',
        headers: ['Wymiar', 'Switch Engine (dziedzictwo EXOS)', 'Fabric Engine (dziedzictwo VOSS)'],
        rows: [
          ['Główna architektura', 'Modularne przełączanie POSIX kampusowe/brzegowe', 'Fabric IEEE 802.1aq Shortest Path Bridging (SPB)'],
          ['Protokoły Control Plane', 'STP/MSTP, EAPS/ERPS, OSPF/BGP, MLAG, SummitStack', 'Pojedynczy link-state control plane IS-IS (zero STP w fabricu)'],
          ['Enkapsulacja Data Plane', 'Natywny IEEE 802.1Q VLAN / Q-in-Q / VXLAN', 'IEEE 802.1ah MAC-in-MAC (B-MAC / B-VLAN / 24-bitowy I-SID)'],
          ['Wielodostępność i routing', 'Virtual Routers (VR) i VLAN-y', 'L2 VSN oraz L3 VSN (VRF mapowane na 24-bitowe I-SID)'],
          ['Wydania na lata 2026–2027', '32.7.x / 33.x (Universal ZTNA od 32.7.1+)', '9.0.x / 9.1.x (Universal ZTNA od 9.0.2+)'],
          ['Idealna rola wdrożeniowa', 'Dostęp brzegowy, pierścienie przemysłowe EAPS, Fabric Attach Edge', 'Zautomatyzowany Campus Core/Dist, szpitale/administracja Zero-Touch']
        ]
      },
      cliTitles: [
        'Weryfikacja platformy sprzętowej, aktywnej persony NOS i licencji'
      ],
      troubleshooting: [
        {
          symptom: 'Uniwersalny przełącznik 5520 wdrożony do XIQ odrzuca szablon Fabric Connect',
          causes: [
            'Przełącznik uruchomił się z personą Switch Engine, podczas gdy polityka w XIQ zawiera polecenia Fabric Engine (VOSS) SPB.'
          ],
          resolution: [
            'Sprawdź aktywny NOS w XIQ Device Monitor lub przez `show version` w konsoli; przypisz personę Fabric Engine w profilu onboardingu XIQ albo wgraj obraz/przełącz NOS przed wypchnięciem szablonów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki problem rozwiązuje architektura Extreme Universal Hardware Dual-Persona dla architektów sieci korporacyjnych?',
          a: 'Likwiduje przywiązanie sprzętu do jednego modelu operacyjnego. Firma może zakupić jedną ustandaryzowaną flotę przełączników 5420/5520/5720 — używać Switch Engine (EXOS) dzisiaj dla klasycznych VLAN/MLAG/EAPS, a później przekonwertować te same fizyczne urządzenia na Fabric Engine (VOSS) pod SPB Fabric Connect bez kosztownej wymiany sprzętu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Porównanie stanu systemowego Switch Engine i Fabric Engine',
        objectives: ['Sprawdzić szczegóły persony NOS', 'Zweryfikować minimalne wersje bazowe OS dla Universal ZTNA'],
        steps: [
          'Porównaj `show version` (Switch Engine) oraz `show sys-info` (Fabric Engine), aby potwierdzić aktywną gałąź oprogramowania i licencje.',
          'Udokumentuj sposób integracji przełączników dostępowych Switch Engine z rdzeniem Fabric Engine przez LLDP Fabric Attach.'
        ]
      }
    },
    'switch-engine-vlans-mlag-eaps': {
      title: 'Switch Engine (EXOS): modularny OS, VLAN-y, MLAG i ochrona pierścieni EAPS / ERPS',
      overview: 'Extreme **Switch Engine** (dawniej EXOS) działa na prawdziwie modularnej architekturze POSIX, w której każdy protokół (`vlan`, `rtmgr`, `ospf`, `bgp`, `eaps`, `epm`) funkcjonuje w chronionej przestrzeni pamięci. W odróżnieniu od Cisco IOS, gdzie porty posiadają VLAN-y, Switch Engine operuje na **obiektach VLAN** będących właścicielami portów (`configure vlan <name> add ports <list> tagged|untagged`) oraz oferuje bezkonkurencyjną odporność pierścieni kampusowo-przemysłowych dzięki **EAPS** i **ERPS (G.8032)** obok **MLAG**.',
      keyConcepts: [
        {
          term: 'Modularna izolacja procesów (`epm`)',
          detail: 'Extreme Process Manager (`epm`) nadzoruje niezależne procesy (`show process`). Awaria `snmpd` lub `lldp` powoduje restart wyłącznie tego jednego procesu bez przerywania przełączania L2/L3.'
        },
        {
          term: 'Przypisywanie portów z perspektywy VLAN',
          detail: 'Każdy port należy do Virtual Router (`VR-Default` lub `VR-Mgmt`). Port może być untagged tylko w JEDNYM VLAN-ie naraz, przenosząc jednocześnie wiele VLAN-ów tagged.'
        },
        {
          term: 'Switch Engine MLAG (ISC Inter-Switch Connection)',
          detail: 'Dwa przełączniki Switch Engine łączą się przez LAG LACP **ISC (Inter-Switch Connection)** i wymieniają stan checkpoint (`create mlag peer <name>` + `configure mlag peer <name> ipaddress <isc-ip> vr VR-Default`). Wspólne porty w dół używają `enable sharing` + `enable mlag port`.'
        },
        {
          term: 'Ochrona pierścieni EAPS (RFC 3619) i ERPS (ITU-T G.8032)',
          detail: 'W kampusowych pierścieniach światłowodowych, zakładach produkcyjnych i sieciach tranzytowych, gdzie RSTP/MSTP są zbyt wolne, EAPS wyznacza jednego **Mastera**, który w normie blokuje swój port zapasowy i otwiera go w **<50 ms** po wykryciu Link-Down lub utracie ramek kontrolnych. ERPS (G.8032) to wielodostawcowy standard o podobnej zasadzie.'
        },
        {
          term: 'ELRP (Extreme Loop Recovery Protocol)',
          detail: 'Lekka aktywna detekcja pętli rozsyłająca okresowe ramki ELRP PDU w VLAN-ie; jeśli przełącznik odbierze własną ramkę ELRP na innym porcie (nawet przez niezarządzalny switch!), natychmiast wyłącza wadliwy port brzegowy.'
        }
      ],
      architectureDetails: [
        'Zawsze konfiguruj `configure mlag peer <name> alternate-ipaddress <mgmt-ip> vr VR-Mgmt` w parach Switch Engine MLAG! Podobnie jak heartbeat w Arista MLAG, zapobiega to split-brain dual-primary przy przerwaniu światłowodu ISC, gdy oba przełączniki wciąż pracują.',
        'Wdrażając EAPS w Switch Engine, pamiętaj, że **Control VLAN** (przenoszący ramki zdrowia EAPS) MUSI być oddzielny od **Protected Data VLAN**, a wszystkie porty pierścienia na węzłach Master i Transit muszą być członkami tagged obu.'
      ],
      cliTitles: [
        'Switch Engine MLAG + Alternate IP + ELRP + EAPS Ring Master'
      ],
      troubleshooting: [
        {
          symptom: 'Partner Switch Engine MLAG przechodzi w `Rx-Only` lub nie synchronizuje się po flappie ISC',
          causes: [
            'Brak `ipaddress` na ISC VLAN 4090 lub blokada STP na trunku ISC.',
            'Niezgodne `mlag port id` albo rozbieżny system-id LACP.'
          ],
          resolution: [
            'Uruchom `show mlag peer`, `show mlag ports` oraz `show sharing`, aby potwierdzić `Checkpoint Status: Up` i identyczne MLAG ID po obu stronach.'
          ]
        },
        {
          symptom: 'Pierścień EAPS powoduje chwilową burzę rozgłoszeniową podczas konfiguracji',
          causes: [
            'Oba porty pierścienia zostały dodane do Protected Data VLAN PRZED wykonaniem `enable eaps RING1` (lub Control VLAN nie był tagged na obu portach).'
          ],
          resolution: [
            'Zawsze konfiguruj tryb EAPS, porty primary/secondary i `enable eaps <name>` PRZED podniesieniem fizycznych portów pierścienia lub dodaniem chronionych VLAN-ów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Extreme EAPS osiąga przełączenie pierścienia poniżej 50 ms względem RSTP/MSTP i co się stanie przy błędnej konfiguracji Control VLAN?',
          a: 'EAPS wykorzystuje wyznaczony węzeł Master, który logicznie blokuje swój port secondary i wysyła okresowe ramki Hello wokół pierścienia w dedykowanym Control VLAN (obok natychmiastowych pułapek Link-Down od węzłów Transit). Po przerwaniu łącza węzły Transit czyszczą tablice FDB i wysyłają trap Link-Down, a Master natychmiast odblokowuje port secondary w <50 ms bez negocjacji BPDU. Jeśli Control VLAN jest zablokowany lub niespójnie otagowany, Master uznaje pierścień za przerwany i otwiera port secondary przy ciągłym pierścieniu fizycznym — tworząc groźną pętlę L2.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Switch Engine używa parametru `alternate-ipaddress` w konfiguracjach MLAG?',
          a: '`alternate-ipaddress` (zwykle przez `VR-Mgmt`) pełni rolę pozapasmowego mechanizmu sprawdzania split-brain. Jeśli łącze ISC padnie, oba przełączniki weryfikują przez sieć zarządzania, czy partner rzeczywiście nie żyje, czy uszkodzony jest wyłącznie ISC, unikając konfliktów dual-active MLAG.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Konfiguracja Switch Engine MLAG + wykrywanie pętli ELRP',
        objectives: ['Zweryfikować synchronizację MLAG ISC Checkpoint', 'Wywołać i zaobserwować wyłączenie portu przez ELRP'],
        steps: [
          'Skonfiguruj ISC VLAN 4090, `create mlag peer` i `alternate-ipaddress` na dwóch węzłach Switch Engine.',
          'Sprawdź `show mlag peer`, by potwierdzić `Checkpoint Status: Up`.',
          'Włącz `elrp-client` w testowym VLAN-ie i zaobserwuj przyrost liczników `show elrp-client`.'
        ]
      }
    },
    'switch-engine-policy-security': {
      title: 'Extreme Policy, dynamiczne role i kontrola dostępu w Switch Engine',
      overview: 'Extreme **Policy** oddziela bezpieczeństwo portów przełącznika od statycznego konfigurowania VLAN-ów i list ACL. Przełączniki uwierzytelniają użytkowników lub urządzenia IoT przez 802.1X bądź MAC Authentication (NetLogin), otrzymują dynamiczny identyfikator Policy Profile (lub Filter-ID / Tunnel-Private-Group-ID) z ExtremeCloud IQ Cloud NAC / ClearPass / ISE i egzekwują reguły VLAN, QoS oraz L2/L3/L4 ACL sprzętowo w ASIC.',
      keyConcepts: [
        {
          term: 'NetLogin (802.1X, MAC Auth oraz Web-Based)',
          detail: 'Zunifikowany silnik logowania sieciowego Switch Engine wspierający multi-auth (`dot1x` + `mac`) na jednym porcie (np. telefon IP + PC za nim) oraz dynamiczne RADIUS CoA.'
        },
        {
          term: 'Profile polityk (Policy Profiles) i precedencja',
          detail: 'Każdy Policy Profile łączy domyślny PVID/VLAN, limity CoS i uporządkowane reguły ruchu (blokada lateralnego SMB/RDP, przepuszczenie DNS/DHCP) bezpośrednio w TCAM bez potrzeby parsowania złożonych dACL.'
        }
      ],
      architectureDetails: [
        'Zawsze łącz porty NetLogin z `configure policy maptable response both`, gdy serwer RADIUS zwraca `Filter-ID` (nazwę Policy Profile) lub `Tunnel-Private-Group-ID` (RFC 3580 VLAN).'
      ],
      cliTitles: [
        'Switch Engine NetLogin (802.1X + MAC) oraz Policy Profile'
      ],
      troubleshooting: [
        {
          symptom: 'Urządzenie 802.1X przechodzi uwierzytelnianie w logach RADIUS, ale nie dostaje VLAN-u ani Policy na Switch Engine',
          causes: [
            'Globalnie nie włączono `enable policy` lub ciąg `Filter-ID` z serwera RADIUS nie pasuje dokładnie do nazwy `policy profile`.'
          ],
          resolution: [
            'Sprawdź `show netlogin session` oraz `show policy state`, aby zweryfikować przypisany profil i zwrócone atrybuty RADIUS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Extreme Policy upraszcza duże wdrożenia NAC względem tradycyjnych statycznych list ACL na portach?',
          a: 'Zamiast utrzymywać obszerne listy ACL per interfejs czy parsować skomplikowane dACL na każdym porcie, inżynierowie definiują centralnie zestaw Policy Profiles (łączących VLAN, QoS i mikrosegmentację) dla całej floty i pozwalają RADIUS/XIQ dynamicznie przypisywać pasujący profil po udanym 802.1X/MAC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Inspekcja NetLogin Multi-Auth i mapowania Policy Profile',
        objectives: ['Skonfigurować Policy Profile', 'Zweryfikować kolejność uwierzytelniania NetLogin na porcie'],
        steps: [
          'Utwórz Policy Profile 10 (`CORP_USER`) z PVID 100 i włącz `policy`.',
          'Włącz `netlogin dot1x mac` na portach dostępowych i zweryfikuj wynik przez `show netlogin`.'
        ]
      }
    },
    'fabric-engine-spb-isis': {
      title: 'Fabric Engine: Shortest Path Bridging (SPB 802.1aq) i Control Plane IS-IS',
      overview: 'Extreme **Fabric Connect** — działający na **Fabric Engine** (dawniej VOSS) — wdraża **IEEE 802.1aq Shortest Path Bridging (SPB)** w połączeniu z **IEEE 802.1ah Provider Backbone Bridging (MAC-in-MAC)**. Jego największą przewagą architektoniczną jest radykalna prostota: zamiast łączyć STP + OSPF + PIM + BGP + MPLS/VXLAN do dostarczania L2, L3 i Multicast, SPB używa **jednego wspólnego control plane IS-IS** w całym fabricu.',
      keyConcepts: [
        {
          term: 'Pojedynczy Link-State Control Plane IS-IS',
          detail: 'IS-IS działa bezpośrednio w warstwie 2 Ethernet (nie wymaga żadnej adresacji IP underlay między węzłami fabricu!). IS-IS wylicza deterministyczne, symetryczne drzewa najkrótszych ścieżek (ECMP do 16 ścieżek) pomiędzy wszystkimi Backbone Edge Bridge (BEB) i Backbone Core Bridge (BCB).'
        },
        {
          term: 'Enkapsulacja MAC-in-MAC (802.1ah)',
          detail: 'Brzegowe BEB pakują ramki Ethernet klientów w zewnętrzny nagłówek zawierający **B-MAC** (adresy MAC przełączników brzegowych), **B-VLAN** (Backbone VLAN — zwykle dwa nieparzysty/parzysty B-VLAN jak 4051/4052 dla ECMP) oraz 24-bitowy **I-SID** (Service Identifier). Rdzeniowe BCB uczą się WYŁĄCZNIE adresów B-MAC — zero klienckich MAC w rdzeniu!'
        },
        {
          term: 'Reverse Path Forwarding Check (RPFC) i zero STP',
          detail: 'Ponieważ IS-IS buduje bezpętlowe drzewa najkrótszych ścieżek per B-VLAN, a układy ASIC sprzętowo egzekwują RPFC na portach NNI dla źródłowych B-MAC, pętle w SPB nie mogą powstać — eliminując całkowicie Spanning Tree na wszystkich łączach fabricowych (`NNI`).'
        },
        {
          term: 'Porty NNI vs. UNI',
          detail: '**NNI (Network-to-Network Interface)** łączy przełączniki fabricu SPB mówiące IS-IS. **UNI (User-to-Network Interface)** podłącza hosty, serwery lub przełączniki spoza SPB, wprowadzając ruch do odpowiedniego I-SID.'
        }
      ],
      architectureDetails: [
        'Zwróć uwagę na zasadniczą różnicę względem fabriców IP: łącza rdzeniowe SPB (`NNI`) potrzebują **ZERO adresów IP** — IS-IS działa natywnie w L2 za pomocą multicastowych ramek Ethernet i System ID B-MAC (`sys-id`), czyniąc dokładanie nowych węzłów niemal plug-and-play.',
        'Zawsze konfiguruj DWA Backbone VLAN-y (np. B-VLAN `4051` Primary i `4052` Secondary) z różnymi algorytmami Equal-Cost Tree (ECT), aby IS-IS automatycznie rozkładał nieparzyste/parzyste I-SID na wszystkie równoległe ścieżki.'
      ],
      cliTitles: [
        'Fabric Engine (VOSS): włączenie SPB, IS-IS, B-VLAN oraz łącz NNI'
      ],
      troubleshooting: [
        {
          symptom: 'Sąsiedztwo IS-IS SPB zatrzymuje się w `INIT` lub nie nawiązuje na łączu NNI',
          causes: [
            'Niezgodny `manual-area` (np. `49.0001` vs. `49.0002`), rozbieżne numery B-VLAN (`4051,4052`) lub zduplikowany `spbm 1 nick-name` / `system-id`.',
            'Zbyt małe MTU lub brak przepuszczania ramek jumbo przez pośredni transport (MAC-in-MAC dodaje 22–26 bajtów).'
          ],
          resolution: [
            'Uruchom `show isis adjacencies` i `show isis interface`, aby porównać timery hello L1 oraz area ID.',
            'Sprawdź `show isis spbm` pod kątem identycznej listy `b-vid` i unikalnych `nick-name` na każdym węźle.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Shortest Path Bridging (SPB 802.1aq) zapobiega pętlom L2 bez uruchamiania Spanning Tree Protocol?',
          a: 'SPB zastępuje Spanning Tree protokołem link-state IS-IS. Każdy przełącznik zna pełną topologię fabricu i wylicza deterministyczne drzewa najkrótszych ścieżek dla każdego B-MAC i B-VLAN, egzekwując sprzętowy Reverse Path Forwarding Check (RPFC) dla każdej przychodzącej ramki NNI. Jeśli ramka od danego B-MAC nadejdzie na interfejs inny niż najkrótsza ścieżka powrotna do tego B-MAC, zostaje natychmiast odrzucona — czyniąc pętle matematycznie niemożliwymi przy wykorzystaniu 100% łącz przez ECMP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Extreme Fabric Engine konfiguruje dwa B-VLAN-y (np. 4051 i 4052) w SPBM?',
          a: 'Każdy B-VLAN stosuje inny algorytm wyboru ścieżek równorzędnych (ECT) w IS-IS. Przypisanie nieparzystych I-SID do Primary B-VLAN i parzystych do Secondary B-VLAN automatycznie równoważy ruch po wszystkich równoległych ścieżkach rdzenia bez ręcznego strojenia STP root.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Uruchomienie 3-węzłowego rdzenia SPB i inspekcja tablic IS-IS B-MAC',
        objectives: ['Skonfigurować SPBM z dwoma B-VLAN-ami', 'Zweryfikować bez-IP sąsiedztwo NNI i B-MAC FIB'],
        steps: [
          'Skonfiguruj `spbm`, B-VLAN-y `4051,4052` oraz unikalne `nick-name` na 3 węzłach Fabric Engine.',
          'Włącz `isis spbm 1` na portach NNI i potwierdź w `show isis adjacencies` stan `UP` dla Level 1.',
          'Sprawdź `show isis spbm unicast-fib`, aby potwierdzić osiągalność B-MAC każdego węzła przez ECMP.'
        ]
      }
    },
    'fabric-isid-l2-l3-vsn-comparison': {
      title: 'Usługi I-SID (L2/L3 VSN), Fabric Attach oraz Fabric Connect vs. EVPN-VXLAN',
      overview: 'Gdy warstwa SPB IS-IS underlay działa, **całe udostępnianie usług odbywa się wyłącznie na brzegu sieci (przełącznikach BEB)** — rdzeń BCB nie wymaga żadnych zmian przy dodawaniu VLAN-ów, VRF-ów ani strumieni multicast. Usługi oznaczane są 24-bitowym **I-SID (0–16 777 215)**, wspierając **L2 VSN** (rozciągnięte domeny L2), **L3 VSN** (wielodostępny routing VRF przez IS-IS) oraz **IP Multicast nad SPB** bez PIM.',
      keyConcepts: [
        {
          term: 'L2 VSN (mapowanie C-VLAN na I-SID)',
          detail: 'Wiąże lokalny VLAN (np. VLAN 100) na brzegowych BEB z globalnym I-SID (np. `10100`). Ponieważ rdzeń patrzy wyłącznie na zewnętrzny B-MAC/B-VLAN, lokalne numery VLAN mogą się nawet różnić między lokalizacjami przy zachowaniu wspólnego I-SID — a topologia pozostaje ukryta przed traceroute („stealth networking”).'
        },
        {
          term: 'L3 VSN (mapowanie VRF na I-SID)',
          detail: 'Mapuje IP VRF (`ip vrf CORP`) na L3 I-SID (`isid 50001`), redystrybuując lokalne/OSPF/BGP trasy bezpośrednio w rekordach TLV IS-IS. Eliminuje potrzebę używania iBGP Route Reflector, Route Distinguisher i MPLS LDP wewnątrz fabricu kampusowego.'
        },
        {
          term: 'IP Multicast nad SPB (bez protokołu PIM)',
          detail: 'IGMP snooping na brzegowych BEB rozgłasza zainteresowanie `(S,G)` przez IS-IS bezpośrednio do dynamicznie wyliczonego multicastowego B-MAC/I-SID — budując subsekundowe drzewa multicast (idealne dla CCTV i obrazowania medycznego) bez konfigurowania PIM-SM czy Rendezvous Point.'
        },
        {
          term: 'Fabric Attach (FA) Zero-Touch Edge',
          detail: 'Przełączniki dostępowe Switch Engine, punkty dostępowe Extreme AP oraz kamery IP ogłaszają powiązania VLAN/I-SID przez **LLDP Fabric Attach** TLV do nadrzędnego Fabric Engine BEB — automatycznie tworząc VLAN-y i podłączając je do właściwego I-SID.'
        }
      ],
      architectureDetails: [
        'Starsi architekci wybierają Fabric Connect w szpitalach, na uczelniach, w energetyce i rozległych kampusach, ponieważ diagnoza awarii wymaga sprawdzenia JEDNEGO protokołu (IS-IS) zamiast korelowania OSPF underlay + BGP EVPN overlay + PIM multicast + STP na brzegu.',
        'Z kolei hiperskalowe Data Center i środowiska wielodostawcowe zazwyczaj standaryzują się na **BGP EVPN-VXLAN**, ponieważ Arista, Cisco i Juniper natywnie współpracują przez EVPN-VXLAN, podczas gdy SPB w przedsiębiorstwach jest obecnie rozwiązaniem głównie jednego producenta (Extreme).'
      ],
      comparisonTable: {
        title: 'Extreme Fabric Connect (SPB 802.1aq) vs. BGP EVPN-VXLAN',
        headers: ['Czynnik architektoniczny', 'Extreme Fabric Connect (SPB 802.1aq)', 'BGP EVPN-VXLAN (RFC 7432 / 8365)'],
        rows: [
          ['Stos Control Plane', 'Jeden protokół: wyłącznie IS-IS (L2, L3 i Multicast)', 'Wieloprotokołowy: IGP/eBGP Underlay + MP-BGP EVPN Overlay (+ PIM opcjonalnie)'],
          ['Enkapsulacja Data Plane', 'IEEE 802.1ah MAC-in-MAC (22B narzutu, B-MAC/B-VLAN/I-SID)', 'IP/UDP/VXLAN (50B narzutu, zewnętrzne IP + UDP 4789 + 24-bitowy VNI)'],
          ['Adresacja IP Underlay', 'Zero adresów IP na łączach rdzeniowych NNI', 'Wymagane podsieci /30 lub /31 P2P (albo RFC 5549 IPv6 link-local) + Loopback VTEP'],
          ['Routing Multicast', 'Natywnie wewnątrz IS-IS (bez PIM i RP)', 'PIM-SM Anycast RP w underlay lub Ingress Replication (Type-3 IMET)'],
          ['Ekosystem wielodostawcowy', 'Głównie Extreme Networks (Fabric Engine)', 'Uniwersalny standard wielodostawcowy (Cisco, Arista, Juniper, Dell, SONiC)'],
          ['Widoczność / bezpieczeństwo rdzenia', 'Stealth core: brak IP/MAC tenantów w rdzeniu; niewidoczne w L3 traceroute', 'Rdzeń IP underlay widoczny bez ścisłych CoPP/ACL'],
          ['Najlepsze dopasowanie 2026–2027', 'Kampusy, szpitale, przemysł, lotniska, prostota operacyjna', 'Wielodostawcowe Data Center, pody chmurowe Leaf-Spine, klastry AI/GPU']
        ]
      },
      cliTitles: [
        'Fabric Engine: brzegowa konfiguracja L2 VSN, L3 VSN oraz Fabric Attach'
      ],
      troubleshooting: [
        {
          symptom: 'Hosty w VLAN 100 na BEB-1 nie widzą VLAN 100 na BEB-2 przez SPB',
          causes: [
            'Niezgodny numer I-SID między BEB-1 (`10100`) a BEB-2 (`10200`), mimo identycznego numeru VLAN 100.',
            'I-SID nie jest rozgłaszany w IS-IS, ponieważ VLAN nie ma żadnego aktywnego portu w stanie up na BEB-2.'
          ],
          resolution: [
            'Sprawdź `show isis spbm i-sid all` na obu BEB, by potwierdzić identyczny I-SID (`10100`), i zweryfikuj `show vlan members 100`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj Extreme Fabric Connect (SPB) z BGP EVPN-VXLAN. Kiedy zarekomendowałbyś każde z rozwiązań CIO lub VP Infrastruktury?',
          a: 'Zarekomenduj **Fabric Connect (SPB)** dla kampusów, szpitali, przemysłu i oddziałów ceniących prostotę utrzymania, subsekundową konwergencję, natywny multicast bez PIM oraz ukryty bezadresowy rdzeń na jednym protokole IS-IS. Zarekomenduj **BGP EVPN-VXLAN** dla wielodostawcowych Data Center, podów chmurowych i dużych fabriców Leaf-Spine, gdzie kluczowa jest interoperacyjność między Arista/Cisco/Juniper, zaawansowane polityki BGP i klasyczny IP ECMP.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym jest Fabric Attach (FA) w sieci kampusowej Extreme i jak upraszcza wdrażanie przełączników brzegowych oraz punktów AP?',
          a: 'Fabric Attach wykorzystuje ramki LLDP TLV między urządzeniem brzegowym (przełącznikiem Switch Engine, Wi-Fi AP lub kamerą) a nadrzędnym Fabric Engine BEB. Gdy uwierzytelniony użytkownik albo AP wymaga na brzegu konkretnego VLAN/I-SID, FA automatycznie sygnalizuje BEB podpięcie tego VLAN-u do odpowiedniego I-SID w fabricu SPB bez ręcznej konfiguracji trunków w warstwie dystrybucji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Konfiguracja brzegowych L2 VSN i L3 VSN między dwoma BEB Fabric Engine',
        objectives: ['Zweryfikować niezależność VLAN od I-SID', 'Potwierdzić wymianę tras VRF przez IS-IS bez BGP'],
        steps: [
          'Przypisz VLAN 100 na BEB-1 i VLAN 200 na BEB-2 do TEGO SAMEGO I-SID `10999` i przetestuj łączność L2.',
          'Skonfiguruj `ip vrf CORP-PROD` z `i-sid 50001` na obu BEB i sprawdź `show ip route vrf CORP-PROD`, potwierdzając trasy L3 VSN wstrzyknięte przez IS-IS.'
        ]
      }
    },
    'extreme-xiq-cloud-nac-ztna': {
      title: 'ExtremeCloud IQ (XIQ), CoPilot AIOps, Cloud NAC i Universal ZTNA',
      overview: '**ExtremeCloud IQ (XIQ)** to chmurowa platforma zarządzania 4. generacji oparta na mikrousługach, łącząca Switch Engine, Fabric Engine, punkty Extreme Wi-Fi 6E/7 oraz Cloud NAC. W architekturach 2026–2027 **ExtremeCloud Universal ZTNA** scala Cloud NAC (dostęp kampusowy przewodowy/bezprzewodowy) i ZTNA (zdalny dostęp do aplikacji) w jeden silnik polityk tożsamości i oceny urządzenia wspierany przez AIOps **CoPilot**.',
      keyConcepts: [
        {
          term: 'Onboarding w chmurze XIQ (CAPWAP / IQAgent)',
          detail: 'Przełączniki Extreme (z agentem IQAgent na Switch Engine / Fabric Engine) oraz punkty AP łączą się wychodząco przez HTTPS/TLS (`TCP 443`) lub CAPWAP (`UDP 12222/12223` / fallback TCP) do regionalnych centrów danych ExtremeCloud IQ (AWS/GCP/Azure lub lokalnego XIQ Controller).'
        },
        {
          term: 'XIQ CoPilot (wyjaśnialne AIOps)',
          detail: 'Ciągle wyznacza linie bazowe dla jakości RF Wi-Fi, zasilania PoE, wysycenia uplinków, opóźnień DHCP/DNS i zdarzeń radarowych DFS we wszystkich lokalizacjach, prezentując wysoce wiarygodne anomalie z dowodami przyczyny zamiast hałaśliwych alarmów progowych.'
        },
        {
          term: 'XIQ Cloud NAC vs. lokalny ExtremeControl',
          detail: 'Cloud NAC eliminuje potrzebę skalowania lokalnych serwerów RADIUS w oddziałach dzięki chmurowemu RADIUS (lub RadSec TLS na TCP 2083) zintegrowanemu z Entra ID / Okta / Google Workspace; ExtremeControl pozostaje opcją dla sieci odizolowanych (air-gapped) lub złożonych kampusów wielodostawcowych.'
        },
        {
          term: 'ExtremeCloud Universal ZTNA i Instant Secure Port',
          detail: 'Egzekwuje identyczne polityki oparte na tożsamości i stanie urządzenia niezależnie od tego, czy pracownik łączy się zdalnie przez agenta ZTNA, czy wpina w port Switch Engine (32.7.1+) albo Fabric Engine (9.0.2+). **Instant Secure Port** automatyzuje zero-touch konfigurację 802.1X/ZTNA na portach prosto z XIQ.'
        }
      ],
      architectureDetails: [
        'Zawsze stosuj **RadSec (RADIUS over TLS, TCP 2083)** przy integracji Switch Engine lub Fabric Engine z XIQ Cloud NAC — RadSec rozwiązuje problemy z NAT dla UDP 1812/1813 i szyfruje cały ruch uwierzytelniania przez WAN.',
        'Universal ZTNA wymusza dostęp najmniejszych uprawnień (mikrotunele per aplikacja dla użytkowników zdalnych oraz dynamiczne przypisanie VLAN/Policy/I-SID na portach kampusowych) z jednej zunifikowanej tabeli polityk w XIQ.'
      ],
      cliTitles: [
        'Weryfikacja łączności chmurowej XIQ IQAgent na Switch Engine i Fabric Engine'
      ],
      troubleshooting: [
        {
          symptom: 'Przełącznik widnieje jako Offline / Onboarding Failed w ExtremeCloud IQ',
          causes: [
            'Rozsynchronizowany zegar/NTP powodujący odrzucenie certyfikatu TLS chmury XIQ.',
            'Zapora blokuje ruch wychodzący TCP 443 (`iqagent` / redirector) lub DNS zawodzi w `VR-Mgmt` / `VR-Default`.',
            'Numer seryjny przełącznika nie został przypisany do właściwego Location/Network Policy w XIQ.'
          ],
          resolution: [
            'Sprawdź `show ntp` / `show time` i przetestuj DNS (`nslookup hac.extremecloudiq.com`) z aktywnego VR.',
            'Wykonaj `show iqagent`, aby odczytać dokładny stan (`CONNECTED_TO_CLOUD` vs. `CONNECTION_ERROR`) i szczegóły błędu TLS.'
          ]
        },
        {
          symptom: 'Fabric Attach lub Universal ZTNA Instant Secure Port nie przydziela dynamicznie I-SID / Policy',
          causes: [
            'Wersja systemu przełącznika jest starsza niż bazowe Switch Engine 32.7.1 lub Fabric Engine 9.0.2.',
            'LLDP / Fabric Attach jest wyłączony na trunku uplinkowym albo blokowany jest port RadSec TCP 2083.'
          ],
          resolution: [
            'Zweryfikuj wersję OS (`show version` / `show sys-info`), sprawdź czy `show fa elements` widzi nadrzędny BEB oraz przetestuj łączność RadSec/RADIUS w XIQ.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób ExtremeCloud Universal ZTNA łączy kampusowy NAC i zdalny ZTNA oraz jakie wersje systemu na przełącznikach są wymagane?',
          a: 'Universal ZTNA likwiduje rozdzielenie polityk między biurowym 802.1X NAC (porty przełączników + Wi-Fi) a zdalnym VPN/ZTNA. Jedna wspólna polityka tożsamości i stanu urządzenia w ExtremeCloud IQ zarządza dostępem zarówno zdalnie, jak i lokalnie przez Instant Secure Port + Cloud NAC/RadSec. Natywne wsparcie wymaga **Switch Engine 32.7.1+** lub **Fabric Engine 9.0.2+**.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego RadSec (TCP 2083) jest zdecydowanie lepszy od klasycznego UDP RADIUS przy uwierzytelnianiu przełączników przez XIQ Cloud NAC?',
          a: 'Tradycyjny UDP 1812/1813 RADIUS opiera się na słabym MD5/shared-secret i często zawodzi przy timeoutach NAT oraz fragmentacji dużych certyfikatów EAP-TLS przez zapory WAN. RadSec zamyka RADIUS wewnątrz szyfrowanego tunelu TCP/TLS (port 2083), niezawodnie przechodząc przez NAT i chroniąc ruch tożsamości end-to-end.',
          difficulty: 'Senior'
        },
        {
          q: 'Organizacja migruje kampus szpitalny ze starszych przełączników STP + OSPF na Extreme Fabric Engine z XIQ. Przedstaw etapowy plan bez przestojów.',
          a: '1) Zaktualizuj przełączniki rdzenia/dystrybucji Universal Hardware do Fabric Engine 9.0+ i uruchom rdzeń IS-IS SPBM (`B-VLAN 4051/4052`) równolegle do starego rdzenia; 2) Pozostaw warstwę dostępu na Switch Engine 32.7+ z włączonym Fabric Attach (FA), by automatycznie mapowała VLAN-y na I-SID rdzenia przez LLDP; 3) Przenieś bramy domyślne podsieć po podsieci do Fabric Engine L3 VSN (`VRF + I-SID`); 4) Włącz XIQ CoPilot i Universal ZTNA do ciągłej telemetrii oraz zautomatyzowanego NAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Walidacja IQAgent, gotowości RadSec i diagnostyki CoPilot',
        objectives: ['Sprawdzić stany `show iqagent`', 'Zweryfikować wymagania OS dla Universal ZTNA'],
        steps: [
          'Zweryfikuj `show iqagent` i `show ntp` na przełączniku laboratoryjnym Switch Engine / Fabric Engine.',
          'Sprawdź reguły zapory dla wychodzącego DNS oraz TCP 443 / TCP 2083 w `VR-Default` vs. `VR-Mgmt`.',
          'Zaprojektuj politykę Instant Secure Port mapującą grupy Entra ID na Policy Profiles Switch Engine oraz I-SID Fabric Engine.'
        ]
      }
    }
  }
};
