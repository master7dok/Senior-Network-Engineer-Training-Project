/**
 * Juniper Networks — Polish (pl) Localization Overlay
 * Preserves all CLI commands, syntax, and technical acronyms in English.
 */
window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.vendors['juniper'] = {
  tagline: 'Junos OS / Evolved, QFX/EX EVPN-VXLAN (CRB/ERB), routing MX, zapory SRX oraz Mist AI',
  versionFocus: 'Junos OS 24.4 / 25.2 · Junos OS Evolved · Mist AI i Marvis VNA (2026–2027)',
  categories: {
    'junos-fundamentals': {
      name: 'Podstawy Junos OS i doskonałość operacyjna',
      summary: 'Ścisła separacja Routing Engine (RE) od Packet Forwarding Engine (PFE), transakcyjne konfiguracje candidate, atomowe commity i bezpieczny rollback.'
    },
    'junos-dc-campus-switching': {
      name: 'Przełączanie Data Center i Campus (QFX / EX)',
      summary: 'Stackowanie Virtual Chassis, redundancja Active-Active ESI-LAG oraz architektury EVPN-VXLAN CRB vs. ERB na platformach QFX i EX.'
    },
    'junos-enterprise-sp-routing': {
      name: 'Routing Enterprise i Service Provider (MX Series)',
      summary: 'Inżynieria polityk BGP policy-options, communities, wieloobszarowy OSPF, Routing Instances (VRF) oraz subsekundowa detekcja BFD.'
    },
    'junos-srx-firewalls': {
      name: 'Zapory SRX NGFW i bezpieczeństwo',
      summary: 'Stanowy potok pakietów flowd w SRX, security zones/policies, kolejność ewaluacji NAT, klastry Chassis Cluster HA i route-based IPsec VPN.'
    },
    'juniper-mist-ai': {
      name: 'Juniper Mist AI i operacje AIOps',
      summary: 'Chmurowa architektura mikrousług dla Wired, Wi-Fi i WAN Assurance oparta na wskaźnikach SLE, Marvis VNA oraz dynamicznej telemetrii.'
    }
  },
  subcategories: {
    'junos-architecture-commits': {
      name: 'Architektura i transakcyjne zarządzanie konfiguracją',
      summary: 'Opanuj izolację control/data plane w Junos, konfigurację candidate vs. active, commit confirmed oraz procedury rollback.'
    },
    'junos-vc-esilag': {
      name: 'Virtual Chassis i multihoming ESI-LAG',
      summary: 'Poznaj mechanizmy ochrony przed split-brain w kampusowym Virtual Chassis oraz nowoczesny EVPN ESI-LAG zastępujący starszy MC-LAG.'
    },
    'junos-evpn-vxlan-crb-erb': {
      name: 'Projektowanie fabriców EVPN-VXLAN (CRB vs. ERB)',
      summary: 'Porównaj topologie Centrally-Routed Bridging (CRB) i Edge-Routed Bridging (ERB) na przełącznikach QFX i EX.'
    },
    'junos-bgp-ospf-policy': {
      name: 'BGP Policy-Statements, Communities i OSPF',
      summary: 'Twórz deterministyczne polityki routingu wykorzystujące semantykę term w Junos, BGP communities, obszary OSPF i BFD.'
    },
    'junos-routing-instances-vrfs': {
      name: 'Routing Instances, VRF i Route Leaking',
      summary: 'Izoluj tenantów i domeny WAN za pomocą instancji virtual-router vs. vrf, rib-groups oraz auto-export.'
    },
    'junos-srx-flow-nat': {
      name: 'Security Zones, Policies i architektura NAT',
      summary: 'Zrozum przepływ first-path w SRX, polityki strefowe vs. globalne oraz kolejność przetwarzania Source/Destination/Static NAT.'
    },
    'mist-assurance-marvis': {
      name: 'Wired / Wi-Fi / WAN Assurance i Marvis VNA',
      summary: 'Zarządzaj przełącznikami EX/QFX, punktami Mist AP oraz bramami SRX/SSR z użyciem Service Level Expectations i analizy AI przyczyn źródłowych.'
    }
  },
  topics: {
    'junos-control-forwarding-commits': {
      title: 'Control Plane vs. Forwarding Plane, Candidate Config i bezpieczny Commit',
      overview: 'Junos OS opiera się na rygorystycznej separacji między Routing Engine (RE, opartym na FreeBSD lub Linuksie w Junos Evolved) a Packet Forwarding Engine (PFE, dedykowane układy ASIC Triton/Express/Broadcom). W połączeniu z dwuetapowym transakcyjnym modelem konfiguracji (candidate vs. active) inżynierowie zyskują atomową walidację, czytelne różnice diff oraz automatyczny rollback chroniący przed odcięciem dostępu zarządzającego.',
      keyConcepts: [
        {
          term: 'Routing Engine (RE) vs. Packet Forwarding Engine (PFE)',
          detail: 'RE uruchamia demony control plane (rpd dla routingu, dcd dla interfejsów, chassisd dla sprzętu, mgd dla CLI/API) i buduje RIB (inet.0). PFE otrzymuje wyłącznie aktywną tablicę przekazywania (FIB) przez łącze wewnętrzne i przełącza pakiety sprzętowo; nawet restart rpd nie przerywa ruchu tranzytowego (Nonstop Active Routing).'
        },
        {
          term: 'Candidate vs. Active Configuration oraz Ephemeral DB',
          detail: 'Zmiany w trybie configure nie wpływają na ruch produkcyjny aż do wykonania commit. Junos przechowuje do 50 historycznych konfiguracji (0 to bieżąca active, 1..49 w lokalnej pamięci). Instancje Ephemeral omijają bufor candidate dla subsekundowego programowego wstrzykiwania tras i filtrów.'
        },
        {
          term: 'commit check oraz show | compare',
          detail: 'show | compare wyświetla zunifikowany diff (+ / -) między konfiguracją candidate a active (lub względem rollback N). commit check przeprowadza pełną walidację składniową i semantyczną (np. odwołanie do nieistniejącej prefix-listy) bez aktywacji zmian.'
        },
        {
          term: 'commit confirmed <minutes>',
          detail: 'Aktywuje konfigurację candidate na określony czas odliczania (domyślnie 10 minut; 1–65535 min). Jeśli przed upływem czasu nie zostanie wykonany drugi commit (lub commit check), Junos automatycznie wraca do poprzedniej konfiguracji active i wysyła ostrzeżenie syslog — kluczowe zabezpieczenie przy edycji uplinków WAN czy filtrów.'
        },
        {
          term: 'Junos OS vs. Junos OS Evolved',
          detail: 'Klasyczny Junos działa na FreeBSD z mikrojądrami PFE; Junos OS Evolved (QFX5130/5220/5230, PTX10000) bazuje na natywnym Linuksie ze wspólną bazą Distributed State Database (DDS), gdzie każdy demon i sterownik ASIC jest niezależnym, restartowalnym procesem.'
        }
      ],
      architectureDetails: [
        'Ochronę control plane (CoPP) w Junos realizuje się poprzez bezstanowe filtry firewall na interfejsie lo0.0 (input); brak filtra na lo0 wystawia demony RE na ataki TTL-1/control-plane, natomiast błędny filtr bez jawnego zezwolenia na BGP/OSPF/SSH/BFD natychmiast zrywa sesje protokołów.',
        'Na platformach z dwoma modułami RE (MX480/MX960, EX9200) Graceful Routing Engine Switchover (GRES) zachowuje stan PFE podczas przełączenia RE, Nonstop Active Routing (NSR) synchronizuje stan sesji TCP rpd, a commit synchronize atomowo zapisuje konfigurację na obu RE.',
        'configure exclusive blokuje bazę candidate przed równoległą edycją innych operatorów, natomiast configure private daje każdemu administratorowi odizolowaną kopię candidate i zatwierdza wyłącznie jego własną deltę.'
      ],
      cliTitles: [
        'Bezpieczny transakcyjny proces zmian i weryfikacja Rollback',
        'Ochrona Routing Engine za pomocą filtra Loopback Firewall (CoPP)'
      ],
      troubleshooting: [
        {
          symptom: 'Commit kończy się błędem "mgd: commit failed" lub komunikatem blokady bazy danych',
          causes: [
            'Inny inżynier lub narzędzie automatyzacji (Mist/Ansible/Netconf) utrzymuje blokadę configure exclusive.',
            'W globalnym buforze candidate pozostały niezatwierdzone zmiany.',
            'Brak wolnego miejsca na partycji /var/tmp lub /config flash na RE.'
          ],
          resolution: [
            'Uruchom `show system users` oraz `show configuration | compare` w trybie operacyjnym, aby zidentyfikować aktywne sesje.',
            'Korzystaj z `configure private` dla izolowanej pracy lub zamknij zawieszoną sesję poleceniem `request system logout user <name>` po uzgodnieniu z zespołem.',
            'Wykonaj `request system storage cleanup dry-run` i usuń stare zrzuty core/logi, jeśli zajętość flash przekracza 90%.'
          ]
        },
        {
          symptom: 'BGP lub BFD zaczyna niestabilnie flappować tuż po zastosowaniu filtra input na lo0.0',
          causes: [
            'Filtr lo0.0 w Junos analizuje WSZYSTKIE pakiety kierowane do RE ze wszystkich interfejsów, w tym tranzytowe protokoły routingu i dynamiczne porty powrotne.',
            'Brak jawnych reguł accept dla nawiązanych sesji TCP (wysokie porty BGP) lub portów BFD 3784/4784.'
          ],
          resolution: [
            'Zawsze testuj zmiany filtra lo0 z użyciem `commit confirmed 3`.',
            'Dopasuj `source-port bgp` ORAZ `destination-port bgp` z `tcp-established` dla wychodzących sesji BGP i obserwuj liczniki `show firewall filter PROTECT-RE` (`RE-DROPS`), by wykryć odrzucany ruch sterujący.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij różnicę operacyjną między `configure`, `configure private` i `configure exclusive` w Junos oraz kiedy stosować każdy z tych trybów.',
          a: 'Standardowe `configure` współdzieli jedną globalną bazę candidate między wszystkimi zalogowanymi użytkownikami — gdy Inżynier A wykona `commit`, niedokończone zmiany Inżyniera B również trafią na produkcję. `configure private` przydziela każdemu prywatną kopię active i zatwierdza tylko jego własną deltę — idealne przy wspólnej diagnostyce. `configure exclusive` zakłada blokadę zapisu uniemożliwiającą równoczesne edycje — najlepsze podczas dużych okien serwisowych i wdrożeń automatycznych.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym różnią się `commit confirmed` i `rollback 0` od `commit` i `rollback 1`?',
          a: '`commit confirmed N` natychmiast aktywuje nową konfigurację i uruchamia N-minutowy licznik; bez kolejnego `commit` (lub `commit check`) Junos automatycznie cofa zmiany do poprzedniego stanu active. `rollback 0` odrzuca niezatwierdzone modyfikacje w bieżącym buforze candidate (przywracając stan active), natomiast `rollback 1` ładuje do candidate konfigurację aktywną przed ostatnim commitem, pozwalając przejrzeć `show | compare` i ją zatwierdzić.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z ruchem data plane podczas awarii procesu `rpd` na urządzeniu QFX lub MX z pojedynczym RE i jak Junos Evolved poprawia izolację demonów?',
          a: 'Ponieważ PFE utrzymuje własną tablicę FIB pobraną z RE, ruch tranzytowy jest nadal przekazywany sprzętowo podczas restartu `rpd` (o ile NSR/Graceful Restart powstrzyma sąsiadów przed zerwaniem tras). W Junos OS Evolved warstwa RE działa na natywnym Linuksie z Distributed Data Store (DDS): demony i sterowniki PFE są odseparowanymi mikrousługami, które można niezależnie restartować z pełnym odtworzeniem stanu bez wpływu na chassis.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Bezawaryjna zmiana konfiguracji i zabezpieczenie Control Plane na lo0.0',
        objectives: [
          'Przećwiczyć `configure private`, `show | compare`, `commit check` oraz `commit confirmed`',
          'Wdrożyć i zweryfikować filtr ochrony Routing Engine na `lo0.0` bez zrywania BGP/OSPF'
        ],
        steps: [
          'Wejdź w `configure private` na węźle laboratoryjnym vEX/vQFX/vMX z aktywnym sąsiadem BGP.',
          'Utwórz filtr `PROTECT-RE`, celowo pomijając BGP, przypisz do `lo0.0` i uruchom `commit confirmed 1`.',
          'Zaobserwuj zerwanie BGP przy zachowaniu dostępu SSH i poczekaj 60 sekund na automatyczny rollback.',
          'Sprawdź wpis automatycznego wycofania w `show system commit`, następnie dodaj regułę dla `port bgp` i zatwierdź na stałe.'
        ]
      }
    },
    'junos-automation-netconf-pyez': {
      title: 'NETCONF, PyEZ, tryby ładowania konfiguracji i telemetria gNMI',
      overview: 'Junos został zaprojektowany w podejściu API-first wokół XML i protokołu NETCONF (RFC 6241) na długo przed upowszechnieniem współczesnej automatyzacji sieci. Każde polecenie CLI mapuje się 1:1 na wywołanie XML RPC, umożliwiając niezawodną automatyzację bez parsowania tekstu przy użyciu PyEZ, Ansible, Terraform oraz strumieniowej telemetrii OpenConfig gNMI.',
      keyConcepts: [
        {
          term: 'NETCONF over SSH (Port 830)',
          detail: 'Natywny protokół zarządzania XML-RPC wspierający blokowanie konfiguracji candidate, `<validate>`, `<commit confirmed/>` oraz ustrukturyzowane operacyjne RPC (`| display xml rpc`).'
        },
        {
          term: 'load merge vs. load replace vs. load override',
          detail: '`load merge` dopisuje/aktualizuje sekcje; `load replace` podmienia wyłącznie sekcje oznaczone znacznikiem `replace:` w ładunku (idealne dla pojedynczej grupy BGP czy prefix-listy); `load override` nadpisuje CAŁĄ konfigurację.'
        },
        {
          term: 'Rescue Configuration',
          detail: 'Zweryfikowana konfiguracja bazowa zapisana przez `request system configuration rescue save`, którą można odtworzyć poleceniem `rollback rescue` w sytuacjach awaryjnych.'
        }
      ],
      architectureDetails: [
        'Dopisanie `| display xml rpc` lub `| display json` do dowolnej komendy operacyjnej Junos ujawnia dokładne wywołanie RPC lub schemat JSON potrzebny dla PyEZ i REST API.',
        'Junos Telemetry Interface (JTI) przesyła natywne sensory oraz modele OpenConfig po gRPC/gNMI (`system services extension-service request-response grpc`) bezpośrednio do Mist AI, Telegrafa lub Prometheusa.'
      ],
      cliTitles: [
        'Włączenie NETCONF, telemetrii gNMI oraz inspekcja XML RPC'
      ],
      troubleshooting: [
        {
          symptom: 'Skrypt Ansible/PyEZ `load override` przypadkowo usunął interfejs zarządzający lub konta użytkowników',
          causes: [
            'Użyto trybu `override` z częściowym wycinkiem konfiguracji zamiast `merge` lub `replace`.'
          ],
          resolution: [
            'Zawsze otaczaj automatyczne wdrożenia parametrem `confirm=5` w PyEZ (`cu.commit(confirm=5)`), a finalny `cu.commit()` wywołuj dopiero po przejściu automatycznych testów weryfikacyjnych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przy automatycznej aktualizacji pojedynczej prefix-listy przez PyEZ lub NETCONF należy użyć `load replace` zamiast `load merge` czy `load override`?',
          a: '`load merge` jedynie dopisuje nowe wpisy i pozostawia usunięte stare prefiksy. `load override` grozi nadpisaniem pozostałych sekcji routera, jeśli szablon czegoś nie zawiera. `load replace` z tagiem `replace:` precyzyjnie zastępuje wyłącznie wskazaną prefix-listę, nie naruszając reszty konfiguracji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Odkrywanie NETCONF RPC i bezpieczna częściowa podmiana konfiguracji',
        objectives: ['Wyciągnąć wywołania RPC z CLI Junos', 'Zweryfikować działanie `load replace`'],
        steps: [
          'Wykonaj `show bgp neighbor | display xml rpc` i przeanalizuj strukturę `<get-bgp-neighbor-information>`.',
          'Przetestuj `load replace terminal` ze zmodyfikowaną `prefix-list` i sprawdź w `show | compare`, czy usunięte pozycje mają znak `-`.'
        ]
      }
    },
    'junos-vc-vs-esilag': {
      title: 'Architektura EX/QFX Virtual Chassis a EVPN ESI-LAG (All-Active Multihoming)',
      overview: 'Przełączniki kampusowe Juniper EX4100/EX4400 powszechnie wykorzystują Virtual Chassis (VC) do utrzymania jednego control plane w szafach IDF, natomiast nowoczesne Data Center (QFX5120/QFX5130) i rdzenie kampusowe (EX4650/EX9200) zastępują własnościowy MC-LAG oraz duże stacki przez standardowy EVPN ESI-LAG (RFC 7432), oferując niezależny od dostawcy multihoming Active-Active z odseparowanymi control plane.',
      keyConcepts: [
        {
          term: 'Role Virtual Chassis (VC) i ochrona przed Split-Brain',
          detail: 'VC wybiera role Primary (RE), Backup (RE) i Linecard przez dedykowane porty VCP. W 2-elementowym VC często wymagana jest opcja `no-split-detection`, aby awaria jednego kabla nie wyłączyła węzła zapasowego, lecz najlepszą praktyką są co najmniej 3 węzły lub podwójny pierścień VCP gwarantujący kworum.'
        },
        {
          term: 'ESI-LAG (Ethernet Segment Identifier LAG)',
          detail: 'Dwa lub więcej niezależnych przełączników leaf dzieli identyczną 10-bajtową wartość `esi` oraz ten sam `system-id` LACP na swoich interfejsach `ae`. Z perspektywy serwera lub przełącznika dostępowego oba leaf-y wyglądają jak jeden partner LACP — i nie wymagają żadnego łącza peer-link (w przeciwieństwie do vPC czy MLAG!).'
        },
        {
          term: 'Trasy EVPN Type-1 (EAD) i Type-4 (ES)',
          detail: 'Trasy Type-4 Ethernet Segment wykrywają wszystkie leaf-y podpięte do tego samego ESI i przeprowadzają elekcję Designated Forwarder (DF), aby tylko JEDEN leaf wysyłał ruch BUM do segmentu lokalnego. Trasy Type-1 Ethernet Auto-Discovery ogłaszają osiągalność do szybkiego wycofania MAC oraz aliasingu (ECMP na wszystkie leaf-y).'
        },
        {
          term: 'Reguła Split-Horizon w EVPN',
          detail: 'Gdy Leaf-1 wysyła pakiet BUM przez fabric VXLAN z etykietą ESI, Leaf-2 (należący do tego samego ESI) odrzuca go przed wypuszczeniem na lokalny ESI-LAG, zapobiegając pętlom L2 bez protokołu Spanning Tree.'
        }
      ],
      architectureDetails: [
        'W przeciwieństwie do Cisco vPC czy Arista MLAG, EVPN ESI-LAG obsługuje 3- lub 4-krotny multihoming active-active, eliminuje wąskie gardło międzyprzełącznikowego łącza peer-link oraz uniezależnia aktualizacje oprogramowania.',
        'Każdy leaf w parze ESI-LAG MUSI mieć identyczny `system-id` i `admin-key` LACP na interfejsie `ae`, inaczej serwer utworzy rozdzielone połączenia i przeniesie połowę portów w stan suspended.'
      ],
      cliTitles: [
        'Interfejs QFX/EX EVPN ESI-LAG Active-Active dla serwera/dostępu',
        'Konfiguracja Preprovisioned Virtual Chassis na przełącznikach EX4400'
      ],
      troubleshooting: [
        {
          symptom: 'Wiązka LACP hosta ustawia w Collecting/Distributing tylko porty do Leaf-1; porty na Leaf-2 są Standby',
          causes: [
            'Różny parametr `aggregated-ether-options lacp system-id` między Leaf-1 i Leaf-2.',
            'Niespójna lub zduplikowana wartość `esi` uniemożliwiająca synchronizację EVPN Type-4 DF/ESI.'
          ],
          resolution: [
            'Uruchom `show lacp interfaces ae10` na obu leaf-ach i potwierdź identyczny Actor System ID.',
            'Sprawdź `show evpn ethernet-segment`, czy oba loopbacki VTEP widnieją w `ESI peers` w trybie `all-active`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Juniper rekomenduje EVPN ESI-LAG zamiast starszego MC-LAG czy rozbudowanych stosów Virtual Chassis w nowoczesnych Data Center i rdzeniach kampusowych?',
          a: 'Virtual Chassis łączy wszystkie przełączniki w jeden control plane, zwiększając promień rażenia błędów oprogramowania i przestojów przy aktualizacjach. MC-LAG polega na własnościowym protokole ICCP i ogranicza się do 2 urządzeń. EVPN ESI-LAG wykorzystuje standardowe trasy BGP EVPN Type-1 i Type-4 dla multihomingu all-active na niezależnych przełącznikach, skaluje się powyżej 2 węzłów, usuwa pojedynczy punkt awarii ICCP/peer-link i pozwala na niezależny upgrade pojedynczych leaf-ów.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką rolę pełni elekcja Designated Forwarder (DF) w EVPN ESI-LAG i który typ trasy BGP za nią odpowiada?',
          a: 'Trasy BGP EVPN Type-4 (Ethernet Segment) rozgłaszają identyfikator ESI oraz IP źródłowego VTEP pomiędzy wszystkimi leaf-ami współdzielącymi segment wielodostępny. Na ich podstawie odbywa się wybór DF (zwykle przez hash modulus lub HRW), dzięki czemu tylko jeden leaf przekazuje zalany ruch BUM z warstwy overlay do lokalnego hosta, eliminując duplikację pakietów przy pełnym ruchu unicast active-active.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Weryfikacja EVPN ESI-LAG oraz test przełączenia awaryjnego',
        objectives: ['Skonfigurować ESI-LAG na parze leaf', 'Zweryfikować trasy Type-1/Type-4 i przełączenie DF'],
        steps: [
          'Skonfiguruj zgodne `esi` oraz `lacp system-id` na Leaf-1 i Leaf-2 w kierunku podwójnie podłączonego hosta.',
          'Sprawdź `show bgp group EVPN-OVERLAY` oraz `show route table bgp.evpn.0` w celu identyfikacji tras Type-1 i Type-4.',
          'Wyłącz `ae10` na Leaf-1 i zaobserwuj szybkie wycofanie MAC oraz subsekundowe przejęcie ruchu przez Leaf-2.'
        ]
      }
    },
    'junos-crb-vs-erb': {
      title: 'Architektury EVPN-VXLAN: CRB vs. ERB oraz konfiguracja MAC-VRF',
      overview: 'Juniper standaryzuje kampusowe i serwerowniowe fabryki EVPN-VXLAN wokół dwóch głównych modeli routingu: Centrally-Routed Bridging (CRB), gdzie bramy IRB rezydują na warstwie spine/core, oraz Edge-Routed Bridging (ERB), gdzie każdy leaf utrzymuje bramę Anycast IRB dla optymalnego ruchu east-west. Nowoczesne wdrożenia Junos 23.4+/24.4+ zdecydowanie faworyzują instancje MAC-VRF zamiast starszej globalnej instancji `default-switch`.',
      keyConcepts: [
        {
          term: 'CRB (Centrally-Routed Bridging)',
          detail: 'Przełączniki leaf realizują wyłącznie bridging L2 VXLAN (VTEP), podczas gdy bramy L3 IRB znajdują się wyłącznie na warstwie Spine/Core. Upraszcza to konfigurację IP/VRF na tańszym sprzęcie brzegowym, lecz ruch east-west między różnymi sieciami VLAN wykonuje hairpin przez spine.'
        },
        {
          term: 'ERB (Edge-Routed Bridging)',
          detail: 'Każdy leaf działa zarówno jako L2 VTEP, jak i L3 Anycast Gateway (identyczny adres IP IRB oraz Anycast MAC na wszystkich leaf-ach). Ruch east-west między VLAN-ami jest routowany bezpośrednio na wejściowym leafie w jednym przebiegu, pozostawiając spine lekkim szkieletem IP underlay + BGP Route Reflector.'
        },
        {
          term: 'Typ instancji MAC-VRF',
          detail: 'Nowoczesny kontener EVPN w Junos izolujący tenantów (`instance-type mac-vrf`), obsługujący tryby `vlan-based`, `vlan-aware` lub `vlan-bundle`. Znosi ograniczenia globalnego `switch-options` i pozwala nakładać te same numery VLAN między różnymi tenantami.'
        },
        {
          term: 'Typy tras EVPN 2, 3 oraz 5',
          detail: 'Type-2 rozgłasza adresy MAC i powiązania MAC+IP hostów; Type-3 (IMET) buduje listy replikacji ingress dla ruchu BUM; Type-5 (IP Prefix) rozgłasza zewnętrzne lub zagregowane podsieci IP w L3 VRF bez konieczności istnienia wpisów MAC hostów.'
        }
      ],
      architectureDetails: [
        'W projektach Juniper ERB przełączniki spine zazwyczaj nie przechowują żadnych klienckich VLAN-ów ani VRF — działają wyłącznie jako routery underlay eBGP/OSPF oraz iBGP EVPN Route Reflector (z zachowaniem `no-nexthop-change` i `vtep-source-interface` po stronie leaf).',
        'Symmetric IRB w Junos EVPN używa dedykowanego Layer 3 VNI (`vni` w ramach `instance-type vrf`), dzięki czemu zarówno leaf wejściowy, jak i wyjściowy wykonuje routing spójnie wewnątrz VRF tenanta bez wymogu posiadania każdego VLAN-u na każdym leafie.'
      ],
      comparisonTable: {
        title: 'Juniper EVPN-VXLAN: porównanie CRB i ERB',
        headers: ['Wymiar projektowy', 'CRB (Centrally-Routed Bridging)', 'ERB (Edge-Routed Bridging)'],
        rows: [
          ['Lokalizacja bramy (IRB)', 'Przełączniki Spine / Core', 'Każdy przełącznik Leaf / Distribution (Anycast IRB)'],
          ['Ścieżka East-West między VLAN', 'Hairpin: Leaf -> Spine (L3 IRB) -> Leaf', 'Routing bezpośrednio na wejściowym Leaf -> VXLAN -> Wyjściowy Leaf'],
          ['Rola i skala Spine', 'Terminacja L3 VRF/IRB + duże tablice ARP/ND', 'Lekki IP Underlay + wyłącznie EVPN Route Reflector'],
          ['Wymagania sprzętowe Leaf', 'Mniejsza skala FIB/VRF (czysty L2 VTEP)', 'Wymagana obsługa routingu L3 VXLAN + Symmetric IRB (QFX5120/EX4400+)'],
          ['Optymalne zastosowanie 2026–2027', 'Mały/średni kampus ze starszą warstwą dostępu', 'Nowoczesne Data Center i Mist Campus Fabric IP Clos']
        ]
      },
      cliTitles: [
        'Junos ERB Leaf: MAC-VRF (VLAN-Aware) + L3 VRF tenanta'
      ],
      troubleshooting: [
        {
          symptom: 'Ciche hosty za zdalnym VTEP nie przechodzą ARP ani routingu między-VLAN w ERB',
          causes: [
            'Konflikt supresji ARP (`no-arp-suppression`) lub rozbieżny Anycast MAC na IRB między leaf-ami.',
            'MTU w sieci underlay < 1550 bajtów (VXLAN dodaje 50 bajtów nagłówka IP/UDP/VXLAN; sfragmentowane pakiety VTEP są po cichu odrzucane).'
          ],
          resolution: [
            'Uruchom `ping overlay tunnel-type vxlan vni 10100 ...` lub zweryfikuj jumbo MTU (9000–9216) end-to-end na wszystkich łączach tranzytowych underlay.',
            'Przeanalizuj `show evpn database` oraz `show ethernet-switching vxlan-tunnel-end-point remote`, aby sprawdzić osiągalność VTEP i naukę Type-3 IMET.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przy projektowaniu sieci kampusowej lub Data Center Juniper wybiera się ERB zamiast CRB — i kiedy CRB nadal ma sens?',
          a: 'ERB eliminuje nieoptymalne zawracanie ruchu (trombone/hairpin) na spine dzięki rozmieszczeniu Anycast IRB na każdym leafie, co odciąża warstwę spine (tylko IP underlay + BGP Route Reflector) i liniowo skaluje pasmo east-west. CRB ma wciąż uzasadnienie w środowiskach brownfield, gdzie przełączniki dostępowe nie wspierają sprzętowo L3 IRB VXLAN lub gdy polityka wymaga skupienia całego routingu między-VLAN w rdzeniu albo na zaporze.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym jest `instance-type mac-vrf` w Junos OS i dlaczego Juniper go wprowadził?',
          a: 'Wcześniej Junos umieszczał wszystkie VLAN-y EVPN w jednej globalnej instancji `default-switch`, co ograniczało wielodostępność i uniemożliwiało powtarzanie numerów VLAN. `mac-vrf` zapewnia oddzielne instancje L2 EVPN dla każdego tenanta z własnymi Route Distinguisher, Route Target i typami usług (`vlan-based`, `vlan-aware`, `vlan-bundle`), wyraźnie izolując control plane tenantów.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Wdrożenie 2-Leaf fabricu ERB z użyciem MAC-VRF',
        objectives: ['Skonfigurować eBGP/OSPF underlay + iBGP EVPN overlay', 'Zweryfikować trasy Type-2/Type-3/Type-5 i lokalny routing L3 IRB'],
        steps: [
          'Skonfiguruj Jumbo MTU (9216) oraz loopbacki VTEP na Leaf-1, Leaf-2 i Spine-1.',
          'Uruchom `TENANT-A-L2` (`mac-vrf`) i `TENANT-A-L3` (`vrf`) z `irb.100` na obu leaf-ach.',
          'Sprawdź `show route table TENANT-A-L2.evpn.0` i przetestuj ping między sieciami VLAN przez VXLAN.'
        ]
      }
    },
    'junos-policy-bgp-ospf-bfd': {
      title: 'BGP policy-options, Communities, wieloobszarowy OSPF i BFD',
      overview: 'Routery Juniper MX zasilają szkielety operatorskie oraz korporacyjne styki WAN głównie dzięki czytelności polityk routingu w Junos. W przeciwieństwie do route-map w Cisco, `policy-options policy-statement` opiera się na uporządkowanych blokach `term` z jawnymi warunkami `from`, akcjami `then` i jednoznacznym sterowaniem przepływem (`accept`, `reject`, `next term`, `next policy`).',
      keyConcepts: [
        {
          term: 'Ewaluacja Term w politykach i Flow Control',
          detail: 'Bloki term oceniane są od góry do dołu. `accept` oraz `reject` to akcje kończące, natychmiast przerywające cały łańcuch polityk. Akcje niekończące (np. `local-preference 200`, `community add NO-EXPORT`) modyfikują atrybuty i przechodzą dalej TYLKO przy użyciu `next term` lub braku akcji kończącej; bez dopasowania ocena trafia do domyślnej polityki protokołu (BGP domyślnie przyjmuje i rozgłasza wszystkie trasy BGP!).'
        },
        {
          term: 'route-filter vs. prefix-list',
          detail: '`prefix-list` wykonuje wyłącznie dokładne dopasowanie, chyba że zostanie użyta wewnątrz `prefix-list-filter <name> orlonger`. `route-filter` wewnątrz term obsługuje operatory w linii: `exact`, `longer`, `orlonger`, `upto /24`.'
        },
        {
          term: 'BGP Standard, Extended i Large Communities',
          detail: 'Definiowane raz w `policy-options community <name> members [ 65000:100 large:65000:1:100 ]`, a następnie dopasowywane lub modyfikowane (`community add`, `community set`, `community delete`) wewnątrz bloków `policy-statement`.'
        },
        {
          term: 'Wieloobszarowy OSPF i integracja BFD',
          detail: 'Junos wymaga ustawienia `reference-bandwidth` (np. `100g` lub `1t` dla rdzeni 400G), aby łącza 10G i 100G nie dostawały domyślnego kosztu 1. Włączenie `bfd-liveness-detection` w OSPF lub BGP zapewnia detekcję awarii poniżej 50 ms (lub `micro-bfd` dla każdego łącza w LAG).'
        }
      ],
      architectureDetails: [
        'KRYTYCZNA PUŁAPKA JUNOS: Domyślna polityka import/export BGP w Junos akceptuje WSZYSTKIE aktywne trasy BGP do rozgłoszenia do sąsiadów eBGP i iBGP! Zawsze stosuj jawne łańcuchy `policy-statement` kończące się jawnym `reject` na sesjach eBGP do ISP/partnerów, aby zapobiec wyciekowi tras (route leak).',
        'Eksportując trasy connected/static do OSPF lub BGP, zawsze ograniczaj term `from protocol direct` poprzez `route-filter` lub konkretny `interface`.'
      ],
      cliTitles: [
        'Produkcyjna polityka eBGP na MX z Communities, filtrowaniem prefiksów i BFD',
        'Wieloobszarowy OSPF z Reference Bandwidth 100G i obszarem NSSA'
      ],
      troubleshooting: [
        {
          symptom: 'Polityka eksportu BGP zmienia Local-Pref lub Community w Term 1, lecz prefiksy są odrzucane na końcu polityki',
          causes: [
            'Term 1 nie zawierał `accept` ani `next term` i wpadł w końcowy `reject`, LUB Term 1 miał `accept`, zanim Term 2 zdążył dopisać kolejną community.'
          ],
          resolution: [
            'Stosuj `then next term` w blokach znakujących atrybuty i umieszczaj `then accept` w ostatnim termie dopuszczającym.',
            'Testuj politykę offline poleceniem `test policy TRANSIT-OUT 198.51.100.0/24` oraz weryfikuj rozgłoszenia przez `show route advertising-protocol bgp 203.0.113.1`.'
          ]
        },
        {
          symptom: 'Sesje BFD flappują okresowo podczas skoków ruchu na MX lub QFX',
          causes: [
            'Wyłączony sprzętowy inline BFD lub pakiety BFD odrzucane przez filtr na `lo0.0`.',
            'Skoki obciążenia CPU przy `no-delegate-processing` lub zbyt agresywne timery (<10 ms) na łączach WAN.'
          ],
          resolution: [
            'Sprawdź przez `show bfd session extensive`, czy widnieje `Client BGP`, `Detect time` i tryb `Inline`.',
            'Upewnij się, że `lo0.0` jawnie przepuszcza UDP 3784/4784 i dostosuj WAN BFD do `minimum-interval 100 multiplier 3` (300 ms).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między `next term` a `next policy` w `policy-statement` Junos i dlaczego domyślna polityka BGP jest ryzykowna bez jawnych filtrów?',
          a: 'W Junos `next term` przechodzi do kolejnego termu w tej samej polityce po wykonaniu akcji niekończących (np. dodania community), podczas gdy `next policy` natychmiast opuszcza bieżącą politykę i kontynuuje analizę w kolejnej z listy (`export [ POL1 POL2 ]`). Ponieważ domyślna polityka BGP w Junos akceptuje wszystkie aktywne trasy BGP do rozgłoszenia do sąsiadów eBGP, brak jawnego `reject` na końcu polityki eksportowej może zamienić sieć firmową w tranzytowy AS.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak przetestować politykę routingu w Junos bez narażania działających sesji BGP?',
          a: 'Użyj polecenia operacyjnego `test policy <policy-name> <prefix>`, aby sprawdzić dopasowanie prefiksów, w połączeniu z `show route receive-protocol bgp <neighbor>` oraz `show route advertising-protocol bgp <neighbor>`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Łańcuchowane polityki BGP i znakowanie Communities z `test policy`',
        objectives: ['Zbudować niekończące polityki atrybutów łączone przez `next policy`', 'Zweryfikować wynik przez `test policy`'],
        steps: [
          'Utwórz `TAG-REGION` używającą `community add` + `then next policy` oraz `FILTER-OUT` z `accept`/`reject`.',
          'Przypisz `export [ TAG-REGION FILTER-OUT ]` do sesji eBGP.',
          'Sprawdź przez `show route advertising-protocol bgp <peer> detail`, czy dołączono oczekiwaną community.'
        ]
      }
    },
    'junos-vrfs-route-leaking': {
      title: 'Routing Instances (virtual-router vs. vrf) oraz między-VRF Route Leaking',
      overview: 'Junos abstrahuje odrębne tablice routingu za pomocą `routing-instances`. Wiedza, kiedy wybrać `virtual-router` (VRF-Lite) względem `vrf` (MP-BGP L3VPN / EVPN Type-5) oraz jak bezpiecznie realizować route leaking poprzez `instance-import` lub `auto-export` bez tworzenia pętli, to fundament pracy Senior/Principal inżyniera MX i QFX.',
      keyConcepts: [
        {
          term: 'Typy instancji virtual-router vs. vrf',
          detail: '`virtual-router` tworzy odizolowany RIB (`<name>.inet.0`) dla VRF-Lite bez wymogu Route Distinguisher (RD) i Route Target (RT). `vrf` jest wymagany dla sygnalizacji MPLS L3VPN lub EVPN L3VNI i wymusza RD + `vrf-target` (lub `vrf-import`/`vrf-export`).'
        },
        {
          term: 'forwarding (Filter-Based Forwarding / PBR)',
          detail: '`instance-type forwarding` nie zawiera bezpośrednio przypiętych interfejsów; zamiast tego filtr firewall dopasowuje ruch i wywołuje `then routing-instance <name>`, kierując go np. z sieci gościnnej na dedykowaną zaporę.'
        },
        {
          term: 'instance-import vs. rib-groups vs. auto-export',
          detail: '`instance-import` to najczystszy lokalny mechanizm wycieku między dwiema instancjami `virtual-router` za pomocą standardowego `policy-statement` (`from instance VR-A`). `auto-export` wymienia trasy lokalne między instancjami `vrf` na tym samym PE w oparciu o pasujące `vrf-target`. `rib-groups` kopiują trasy z protokołów do wielu RIB równolegle.'
        }
      ],
      architectureDetails: [
        'Każdy routing-instance utrzymuje własny nazwany RIB (np. `CORP.inet.0`, `GUEST.inet.0`), podglądany przez `show route table CORP.inet.0` i testowany przez `ping routing-instance CORP 10.1.1.1`.',
        'Pamiętaj, że `instance-import` importuje wyłącznie *aktywne* trasy ze źródłowej instancji; gdy wymagane są trasy zapasowe lub replikacja bezpośrednio z protokołu do wielu RIB, stosuj `rib-groups` lub MP-BGP `auto-export`.'
      ],
      cliTitles: [
        'Czysty międzyinstancyjny Route Leaking z użyciem instance-import'
      ],
      troubleshooting: [
        {
          symptom: 'Wyciekające trasy są widoczne w `SHARED-SVC.inet.0` pod `show route`, ale komunikacja dwukierunkowa nie działa',
          causes: [
            'Asymetryczny leak: trasy zaimportowano z `CORP` do `SHARED-SVC`, ale zapomniano zaimportować trasy powrotne z `SHARED-SVC` z powrotem do `CORP`.'
          ],
          resolution: [
            'Dodaj wzajemną politykę `instance-import` w `CORP` dla podsieci `SHARED-SVC` i potwierdź next-hop w `show route table CORP.inet.0 <dest> extensive`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy należy stosować `instance-type virtual-router`, a kiedy `instance-type vrf` w Junos oraz jak wymienić trasy między dwoma `vrf` na tym samym PE?',
          a: 'Wybierz `virtual-router` do lokalnej segmentacji lub VRF-Lite na dedykowanych subinterfejsach/VLAN-ach bez sygnalizacji MPLS/EVPN. Użyj `vrf` dla fabryk MP-BGP L3VPN lub EVPN wymagających RD i RT. Na tym samym routerze PE dwie instancje `vrf` domyślnie NIE wymienią tras przez BGP, dopóki nie włączysz `routing-options auto-export` (ze wspólnymi import/export Route Target) lub `rib-groups`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Dwukierunkowy Route Leaking między dwoma Virtual-Routerami',
        objectives: ['Odizolować dwa VRF', 'Udostępnić współdzieloną podsieć DNS/AD przez `instance-import`'],
        steps: [
          'Utwórz instancje `CORP` i `SHARED` oraz potwierdź brak komunikacji ping między nimi.',
          'Skonfiguruj wzajemne polityki `instance-import` dopuszczające wyłącznie `/24` usług wspólnych i zweryfikuj przez `ping routing-instance CORP`.'
        ]
      }
    },
    'srx-zones-policies-nat': {
      title: 'Przepływ pakietów SRX, Security Zones, Policies oraz Source/Dest/Static NAT',
      overview: 'Zapory Juniper SRX przetwarzają ruch w stanowym silniku `flowd` według ściśle określonego potoku. Znajomość dokładnej kolejności operacji — w szczególności faktu, że Static NAT i Destination NAT wykonują się PRZED wyszukaniem trasy i oceną polityki bezpieczeństwa, podczas gdy Source NAT wykonuje się PO ocenie polityki — jest kluczowa w diagnostyce NAT oraz reguł firewall.',
      keyConcepts: [
        {
          term: 'First-Path vs. Fast-Path (tablica sesji SRX)',
          detail: 'Dla pierwszego pakietu przepływu `flowd` wykonuje screens, Static/Dest NAT, Route Lookup (ustalając strefę wyjściową), ocenę Security Policy, Source NAT i instaluje dwukierunkowy wpis sesji. Kolejne pakiety zgodne z 6-krotką (src/dst IP, porty, protokół, strefa) idą bezpośrednio ścieżką fast-path.'
        },
        {
          term: 'Ewaluacja Security Policy i przypisanie Address-Book',
          detail: 'Polityki dopasowują pary `(from-zone -> to-zone)` lub reguły globalne. Ponieważ Destination NAT i Static NAT tłumaczą adres docelowy PRZED wyszukaniem trasy i oceną polityki, polityka bezpieczeństwa w SRX musi wskazywać **adres prywatny POST-NAT** i docelową strefę POST-NAT, natomiast Source NAT następuje PO polityce, więc reguły sprawdzają **źródłowy adres PRE-NAT**.'
        },
        {
          term: 'Source NAT (Interface, Pool) vs. Destination NAT i Static NAT',
          detail: 'Static NAT to bezstanowe mapowanie 1:1 w obu kierunkach (oceniane jako pierwsze). Destination NAT tłumaczy przychodzące IP:port docelowe przed routingiem i polityką. Source NAT tłumaczy wychodzące IP:port źródłowe (`interface` PAT lub `pool`) po akceptacji w polityce.'
        },
        {
          term: 'Wymóg Proxy ARP dla pul NAT',
          detail: 'Gdy pula Static, Destination lub Source NAT wykorzystuje publiczne adresy z podsieci untrust NIEprzypisane bezpośrednio do fizycznego interfejsu SRX, należy skonfigurować `security nat proxy-arp interface <untrust-if>`, inaczej routery brzegowe nigdy nie otrzymają odpowiedzi ARP.'
        }
      ],
      architectureDetails: [
        'Dokładna kolejność SRX First-Path: 1) Ingress Screen/IDS -> 2) Static NAT (dest) i Destination NAT -> 3) Route Lookup (wyznaczenie interfejsu i strefy wyjściowej) -> 4) Security Policy (`from-zone` -> `to-zone`, używając **pre-NAT source IP** oraz **post-NAT destination IP**) -> 5) Source NAT -> 6) AppID/IPS/UTM -> 7) Zapis sesji.',
        'Zawsze analizuj sesje przez `show security flow session source-prefix ...`, aby jednocześnie zobaczyć wejściowy (`In:`) i przetłumaczony powrotny (`Out:`) 5-krotny klucz sesji.'
      ],
      cliTitles: [
        'SRX Zones, Global Address-Book Policy, Source PAT i Dest NAT + Proxy-ARP'
      ],
      troubleshooting: [
        {
          symptom: 'Reguła przychodzącego Destination NAT istnieje, ale `show security nat destination rule all` pokazuje zero trafień',
          causes: [
            'Brak `security nat proxy-arp` na interfejsie untrust dla publicznego VIP.',
            'Polityka bezpieczeństwa błędnie używa publicznego VIP (`WEB-PUB`) zamiast prywatnego IP po DNAT (`WEB-PRIV`).'
          ],
          resolution: [
            'Sprawdź `show security nat proxy-arp` oraz tablicę `show arp` na routerze nadrzędnym.',
            'Uruchom `show security flow session destination-prefix 203.0.113.50` lub `security flow traceoptions`, by sprawdzić, czy pakiet odpada na routingu czy polityce.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Pisząc security policy na zaporze Juniper SRX dla przychodzącego ruchu Destination NAT, dopasowujesz adres publiczny (pre-NAT) czy prywatny (post-NAT) — i dlaczego?',
          a: 'Należy dopasować **prywatny adres IP (post-NAT)** w polu `destination-address` polityki bezpieczeństwa. Na SRX Static NAT i Destination NAT działają PRZED wyszukaniem trasy i oceną polityki, więc w momencie weryfikacji `from-zone UNTRUST to-zone DMZ` adres docelowy jest już przetłumaczony na wewnętrzne IP serwera (natomiast Source NAT działa PO polityce, więc dla źródła podaje się adres pre-NAT).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Destination NAT lub Static NAT na SRX często nie działa do momentu włączenia `proxy-arp`?',
          a: 'Jeśli adres NAT nie jest bezpośrednio skonfigurowany jako IP interfejsu UNTRUST, SRX nie odpowiada automatycznie na żądania ARP od routera brzegowego dla tego VIP. Polecenie `security nat proxy-arp interface <if> address <vip>` nakazuje SRX odpowiadać własnym adresem MAC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'SRX DNAT + Polityka bezpieczeństwa + Inspekcja tablicy sesji',
        objectives: ['Skonfigurować DNAT z Proxy-ARP', 'Zweryfikować translację pre/post-NAT w `show security flow session`'],
        steps: [
          'Skonfiguruj `DNAT-UNTRUST` mapujący `203.0.113.50:443` na `172.16.50.10:443` wraz z `proxy-arp`.',
          'Utwórz regułę `UNTRUST -> DMZ` wskazującą `172.16.50.10`.',
          'Wygeneruj ruch HTTPS i sprawdź `show security flow session destination-prefix 203.0.113.50` pod kątem translacji In/Out.'
        ]
      }
    },
    'srx-chassis-cluster-ipsec': {
      title: 'SRX Chassis Cluster HA oraz Route-Based IPsec VPN',
      overview: 'W sieciach korporacyjnych i Data Center pary zapór SRX łączone są w klaster Active/Passive (lub Active/Active per RG) Chassis Cluster za pomocą dedykowanych łącz Control (`fxp1`) i Fabric (`fab0`/`fab1`) oraz interfejsów Redundant Ethernet (`reth`). Dla połączeń WAN i chmurowych Juniper zaleca Route-Based IPsec VPN wiążący skojarzenia IKEv2 z wirtualnymi interfejsami `st0`.',
      keyConcepts: [
        {
          term: 'Grupy redundancji: RG0 vs. RG1+',
          detail: 'RG0 zarządza Control Plane (rolą Primary Routing Engine). RG1 (i wyższe) zarządza Data Plane (interfejsami `reth` oraz przekazywaniem pakietów). Spójne priorytety RG0 i RG1 z polityką preempt zapobiegają rozjazdowi control/data plane.'
        },
        {
          term: 'Łącza klastra: fxp0, fxp1 (Control) i fab0/fab1 (Fabric)',
          detail: '`fxp0` to interfejs zarządzania OOB (unikalny IP na węzeł + opcjonalny `master-only` VIP); `fxp1` przenosi heartbeat klastra, synchronizację konfiguracji i stan sterowania; `fab0`/`fab1` zapewniają szybką synchronizację sesji `flowd` oraz tranzyt ruchu między węzłami.'
        },
        {
          term: 'Progi monitoringu interfejsów i IP',
          detail: 'Każdy węzeł zaczyna z wagą RG równą 255. Monitory interfejsów/IP odejmują skonfigurowane wagi (np. 255 przy awarii uplinku), wywołując automatyczny failover RG1, gdy suma spadnie do 0.'
        },
        {
          term: 'Route-Based IPsec VPN (`st0` + IKEv2)',
          detail: 'W odróżnieniu od starszych policy-based VPN, route-based VPN przypisuje `ipsec vpn <name> bind-interface st0.0`. Ponieważ `st0.0` jest zwykłym interfejsem L3, pozwala uruchomić BGP, OSPF, ECMP i BFD na wielu tunelach do AWS/Azure czy oddziałów.'
        }
      ],
      architectureDetails: [
        'Gdy `reth` działa w klastrze SRX Chassis Cluster, tylko węzeł główny danej Redundancy Group wymienia ramki LACP PDU i posiada wirtualny adres MAC (`00:10:db:ff:...`), unikając duplikatów MAC w sieci.',
        'Zawsze przypisuj `st0.x` do dedykowanej strefy `VPN` i ustawiaj `tcp-mss ipsec-vpn 1350`, aby wykluczyć problemy z PMTUD w tunelach WAN.'
      ],
      cliTitles: [
        'Grupy redundancji SRX Chassis Cluster i monitoring Reth',
        'IKEv2 Route-Based IPsec VPN powiązany ze st0.0'
      ],
      troubleshooting: [
        {
          symptom: 'Klaster SRX przechodzi w stan `hold` lub split-brain (`both nodes primary` dla RG1)',
          causes: [
            'Awaria fizyczna lub błędny VLAN L2 na łączu kontrolnym (`fxp1`) i/lub łączu fabric (`fab0`).'
          ],
          resolution: [
            'Sprawdź `show chassis cluster statistics` oraz `show chassis cluster control-plane statistics`.',
            'Nigdy nie prowadź `fxp1` ani `fab0` przez niemonitorowane przełączniki pośrednie bez redundancji; bezpośrednie połączenia światłowodowe są najlepszą praktyką.'
          ]
        },
        {
          symptom: 'Faza 1 IKEv2 jest UP, ale ruch Fazy 2 nie przechodzi lub sesje TCP zamierają',
          causes: [
            'Brak polityki bezpieczeństwa zezwalającej na ruch `TRUST <-> VPN`.',
            'Brak `host-inbound-traffic system-services ike` na interfejsie UNTRUST lub zbyt wysokie MTU/MSS (>1400 B) z flagą DF.'
          ],
          resolution: [
            'Zweryfikuj `show security ike security-associations` i `show security ipsec security-associations` pod kątem aktywnych SPI oraz przyrastających liczników encrypted/decrypted.',
            'Wymuś `security flow tcp-mss ipsec-vpn mss 1350` i sprawdź przypisanie `st0.0` do strefy bezpieczeństwa.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym różnią się RG0, RG1, `fxp1` oraz `fab0` w klastrze Juniper SRX Chassis Cluster?',
          a: 'RG0 zarządza rolą główną Control Plane (RE i demony routingu), natomiast RG1+ steruje warstwą Data Plane i interfejsami `reth`. `fxp1` to łącze kontrolne przenoszące heartbeat, stan klastra i synchronizację konfiguracji. `fab0` to łącze fabric do bieżącej synchronizacji tablicy sesji `flowd` oraz przekazywania pakietów tranzytowych wpadających na węzeł pasywny.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nowoczesne sieci korporacyjne wybierają Route-Based (`st0`) IPsec VPN zamiast Policy-Based VPN na Juniper SRX?',
          a: 'Route-based VPN oddziela szyfrowanie od polityk bezpieczeństwa poprzez standardowy interfejs L3 `st0`. Umożliwia to dynamiczny routing (BGP/OSPF) w tunelu, równoważenie ECMP przez wielu dostawców ISP, szybkie przełączanie BFD oraz przejrzyste reguły między strefami zamiast skomplikowanych proxy-ID.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Uruchomienie tunelu IPsec st0 i diagnostyka failover',
        objectives: ['Skonfigurować VPN IKEv2 `st0.0`', 'Zweryfikować liczniki SPI oraz BGP przez IPsec'],
        steps: [
          'Skonfiguruj IKEv2 + IPsec AES-256-GCM podpięty pod `st0.0` między dwoma vSRX.',
          'Sprawdź `show security ike sa` i `show security ipsec sa` pod kątem statusów `UP` i `Active`.',
          'Uruchom BGP przez `st0.0` (`169.254.10.1` <-> `.2`) i obserwuj przyrost liczników szyfrowania podczas testu ping.'
        ]
      }
    },
    'mist-wired-wifi-wan-assurance': {
      title: 'Architektura Mist AI: Wired, Wi-Fi i WAN Assurance (SLE oraz dPCAP)',
      overview: 'Juniper Mist zastępuje tradycyjne kontrolery bezprzewodowe i ręczną konfigurację CLI przełączników chmurową platformą mikrousług. Wykorzystując strumieniową telemetrię Junos oraz stany klientów z punktów Mist AP, system ocenia realną jakość doświadczenia użytkowników poprzez wskaźniki Service Level Expectations (SLE) dla Wi-Fi, przełączników EX/QFX i bram WAN SRX/SSR.',
      keyConcepts: [
        {
          term: 'Chmura mikrousług i Zero-Touch Claiming',
          detail: 'Punkty Mist AP, przełączniki EX/QFX oraz bramy SRX/SSR rejestrują się kodami Claim/QR przez wychodzący HTTPS/TLS (TCP 443) i Netconf-over-SSH-outbound (TCP 2200). Lokalny control plane zachowuje pełną odporność nawet przy chwilowej utracie łączności z chmurą.'
        },
        {
          term: 'Wi-Fi Assurance i Service Level Expectations (SLE)',
          detail: 'Stale mierzy 7 kluczowych metryk Wi-Fi SLE (Time to Connect, Successful Connects, Coverage, Capacity, Roaming, Throughput, AP Health) na poziomie minutowym dla każdego klienta, wspierane przez automatyczne Dynamic Packet Capture (dPCAP) przy każdym błędzie uwierzytelniania lub DHCP.'
        },
        {
          term: 'Wired Assurance i szablony Campus Fabric',
          detail: 'Odbiera telemetrię przełączników (`junos-telemetry` / `agentd`), oceniając Wired SLE (Switch Throughput, Successful Connects, Switch Health — burze broadcastowe, PoE, pętle STP, błędy 802.1X/RADIUS) oraz automatyzuje wdrażanie EVPN-VXLAN Campus Fabric (CRB/ERB/IP Clos).'
        },
        {
          term: 'WAN Assurance (SRX oraz Session Smart Router SSR)',
          detail: 'Rozszerza widoczność SLE (WAN Link Health, Application Health, Gateway Health) na zapory SRX i routery Session Smart Router (beztunelowy routing SVR) z automatycznymi politykami SD-WAN.'
        }
      ],
      architectureDetails: [
        'Mist Dynamic Packet Capture (dPCAP) eliminuje konieczność ręcznego odtwarzania losowych usterek Wi-Fi czy 802.1X: przy niepowodzeniu EAP-TLS lub DHCP punkt dostępowy Mist automatycznie zapisuje dokładne ramki 802.11/EAPOL/DHCP i dołącza plik PCAP do osi czasu klienta.',
        'Mist RRM (Radio Resource Management) stosuje uczenie ze wzmocnieniem zamiast sztywnych cykli czasowych, badając realny wpływ na wskaźniki SLE przed zmianą kanału lub mocy nadawania.'
      ],
      cliTitles: [
        'Weryfikacja wychodzącej telemetrii Mist i połączenia z chmurą na przełączniku EX/QFX'
      ],
      troubleshooting: [
        {
          symptom: 'Dodany przełącznik EX widnieje jako "Disconnected" w panelu Mist po rejestracji',
          causes: [
            'Zapora blokuje wychodzący ruch TCP 2200 (`outbound-ssh` do Mist ep-terminator) lub TCP 443.',
            'Rozbieżność zegara (brak NTP) powodująca odrzucenie certyfikatu TLS lub błąd DNS dla `*.mist.com`.'
          ],
          resolution: [
            'Sprawdź synchronizację czasu (`show ntp status`) oraz rozwiązywanie nazw DNS z VRF zarządzającego (`mgmt_junos`).',
            'Upewnij się, że sekcja `outbound-ssh` wskazuje właściwy region chmury Mist (US/EU/Global) oraz że porty TCP 443 i 2200 są otwarte.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym Mist AI Wi-Fi Assurance różni się architektonicznie od klasycznych systemów z kontrolerem (Cisco WLC lub Aruba AOS-8)?',
          a: 'Mist zastępuje fizyczne i wirtualne kontrolery elastyczną chmurową architekturą mikrousług. Punkty Mist AP przełączają ruch użytkowników lokalnie (bez konieczności centralnego tunelowania GRE/CAPWAP, chyba że używany jest Mist Edge), jednocześnie strumieniując szczegółową telemetrię klientów oraz automatyczne zrzuty dPCAP do chmury w celu oceny SLE i sterowania RRM przez AI.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie porty i protokoły muszą być dozwolone na wyjściu podczas podłączania przełącznika Juniper EX lub punktu Mist AP do Juniper Mist?',
          a: 'Punkty Mist AP wymagają wychodzącego HTTPS (TCP 443) do zarządzania i telemetrii oraz DNS/NTP/DHCP. Przełączniki EX/QFX w Wired Assurance nawiązują dodatkowo szyfrowany tunel wychodzący Netconf-over-SSH na porcie TCP 2200 (`outbound-ssh`) obok HTTPS TCP 443.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Analiza metryk SLE Wired/Wi-Fi w Mist oraz mechanizmu dPCAP',
        objectives: ['Powiązać klasyfikatory przyczyn SLE', 'Zweryfikować stan adopcji przełącznika w CLI'],
        steps: [
          'Przeanalizuj 7 wskaźników Wi-Fi SLE oraz 3 Wired SLE w architekturze Mist i przypisz klasyfikatory (`Association`, `Authorization`, `DHCP`, `DNS`) do przyczyn na poziomie pakietów.',
          'Sprawdź `show configuration system services outbound-ssh` na podłączonym przełączniku EX oraz osiągalność w `mgmt_junos`.'
        ]
      }
    },
    'mist-marvis-vna-aiops': {
      title: 'Marvis Virtual Network Assistant (VNA), Marvis Actions i Minis',
      overview: 'Marvis to konwersacyjny silnik AI firmy Juniper działający bezpośrednio na pełnej telemetrii Mist (Wi-Fi, przełączniki EX/QFX, WAN SRX/SSR). Zamiast zalewać zespoły NOC nieskorelowanymi pułapkami SNMP, Marvis łączy anomalie w precyzyjne zalecenia **Marvis Actions** — wskazując brakujące VLAN-y na trunkach, uszkodzone kable, błędy RADIUS lub asymetrię WAN — oraz wykonuje proaktywne testy syntetyczne poprzez **Marvis Minis**.',
      keyConcepts: [
        {
          term: 'Marvis Actions (automatyczna diagnostyka naprawcza)',
          detail: 'Wysokiej jakości wnioski AI podzielone na Switch, AP, WAN i Authentication: np. "Missing VLAN" (wykrywa AP nadające SSID, którego VLAN-u brakuje na uplinku przełącznika EX), "Bad Cable" (korelacja TDR/CRC), "Negotiation Mismatch" oraz "RADIUS Unresponsive".'
        },
        {
          term: 'Marvis Minis (cyfrowy bliźniak doświadczenia)',
          detail: 'Bezsprzętowi klienci syntetyczni uruchomieni natywnie na punktach Mist AP i przełącznikach, którzy cyklicznie testują DHCP, DNS, ARP i dostępność aplikacji — wychwytując awarie jeszcze przed pojawieniem się pracowników.'
        },
        {
          term: 'Konwersacyjne rozwiązywanie problemów (NLP)',
          detail: 'Administratorzy zadają pytania w języku naturalnym ("Troubleshoot user alice@corp.com yesterday"), a Marvis prześwietla całą trasę Client -> AP -> Switch Port -> WAN Gateway wraz ze wskazaniem przyczyny źródłowej.'
        }
      ],
      architectureDetails: [
        'Mist wykorzystuje wskaźniki wzajemnej informacji i wnioskowanie bayesowskie na milionach zdarzeń klienckich, aby odróżnić odosobniony problem sterownika pojedynczego urządzenia końcowego (np. błędny sterownik karty Wi-Fi) od systemowej awarii infrastruktury (np. niedziałającego serwera RADIUS czy portu przełącznika).'
      ],
      cliTitles: [
        'Weryfikacja wykrytych przez Marvis usterek kabla / VLAN / PoE po stronie przełącznika'
      ],
      troubleshooting: [
        {
          symptom: 'Marvis Action zgłasza "Missing VLAN" lub "Auth Server Failure" na przełączniku oddziałowym',
          causes: [
            'Na porcie trunk podpiętym do punktu dostępowego zabrakło VLAN-u nowo dodanego SSID.',
            'Adres zarządzania przełącznika nie ma trasy do serwera RADIUS ClearPass/ISE lub nie zgadza się shared secret.'
          ],
          resolution: [
            'Użyj Switch Port Profiles w Mist lub szablonu Wired Assurance, aby spójnie dodać brakujący VLAN na wszystkich uplinkach AP.',
            'Przetestuj RADIUS bezpośrednio z przełącznika lub sprawdź sekcję Client Insights -> Authorization w Mist.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Marvis VNA odróżnia usterkę urządzenia końcowego od rzeczywistej awarii infrastruktury sieciowej?',
          a: 'Marvis koreluje telemetrię wszystkich klientów korzystających z tego samego punktu AP, portu przełącznika, VLAN-u, puli DHCP i serwera RADIUS. Jeśli 100% błędów dotyczy jednego adresu MAC lub jednej wersji systemu przy poprawnej pracy innych urządzeń, problem przypisywany jest klientowi; gdy wielu różnych użytkowników zawodzi na etapie DHCP lub RADIUS w tym samym VLAN-ie bądź przełączniku, Marvis zgłasza przyczynę infrastrukturalną w Marvis Actions.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Diagnostyka kabli TDR i korelacja brakujących VLAN-ów',
        objectives: ['Potwierdzić alarmy warstwy fizycznej Marvis w CLI Junos', 'Sprawdzić spójność VLAN-ów na trunkach'],
        steps: [
          'Uruchom `request diagnostics tdr start interface <if>` na porcie dostępowym EX, aby odczytać stan par i ewentualne uszkodzenia.',
          'Porównaj `show ethernet-switching interface` z mapowaniem VLAN-ów SSID punktów AP, by wyeliminować ciche gubienie ramek.'
        ]
      }
    }
  }
};
