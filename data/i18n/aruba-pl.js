window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.vendors['aruba'] = {
  tagline: 'AOS-CX VSX/VSF, sieci bezprzewodowe AOS-10 & AOS-8, Aruba Central, AirWave i ClearPass NAC',
  versionFocus: 'AOS-CX 10.15 · AOS-10 / AOS-8.12 · ClearPass 6.12 · Aruba Central (2026–2027)',
  categories: {
    'aruba-switching': {
      name: 'Przełączanie Aruba (AOS-CX)',
      summary: 'Oparta na bazie danych architektura AOS-CX, telemetria NAE, active-active VSX dla rdzenia/agregacji vs stosowanie VSF, odporność L2 kampusu oraz Dynamic Segmentation (UBT).'
    },
    'aruba-wireless': {
      name: 'Architektura bezprzewodowa Aruba (AOS-8, AOS-10 & RF Design)',
      summary: 'AOS-8 MCR/MC vs chmurowa architektura AOS-10, projektowanie RF 6 GHz dla Wi-Fi 6E/7, 802.11k/r/v i AirMatch/ClientMatch, PEF/DPI/CPSec oraz playbooki migracji.'
    },
    'aruba-clearpass': {
      name: 'Aruba ClearPass Policy Manager (6.11 / 6.12)',
      summary: 'Silnik polityk Authentication vs Enforcement, Downloadable User Roles (DUR), profilowanie urządzeń i OnGuard, 802.1X/MAB/EAP-TLS/RadSec/CoA, TACACS+, Guest oraz porównanie Cisco ISE vs ClearPass.'
    },
    'aruba-monitoring': {
      name: 'Monitorowanie i zarządzanie (Aruba Central & AirWave)',
      summary: 'Lokalny monitoring AirWave (SNMP/AMON/VisualRF) vs chmurowa platforma HPE Aruba Networking Central (AIOps, zgodność firmware i diagnostyka na żywo).'
    }
  },
  subcategories: {
    'aos-cx-platform': {
      name: 'Architektura i automatyzacja AOS-CX',
      summary: 'Baza stanów OVSDB, automatyzacja REST API-first, Network Analytics Engine (NAE), checkpoints i NetEdit.'
    },
    'vsx-vsf-resiliency': {
      name: 'Wysoka dostępność: VSX vs VSF',
      summary: 'Dwu-kontrolerowa architektura active-active VSX (ISL, Keepalive, Active Gateway, MC-LAG) vs jedno-kontrolerowy stos VSF oraz porównanie z Cisco vPC/StackWise.'
    },
    'campus-switching-ubt': {
      name: 'Przełączanie kampusowe i Dynamic Segmentation',
      summary: 'VLAN, LACP, utwardzanie RSTP/MSTP w AOS-CX oraz tunelowanie User-Based Tunneling (UBT) do bram Aruba Mobility Gateways.'
    },
    'aos8-vs-aos10-central': {
      name: 'AOS-8 vs AOS-10 i ewolucja Control Plane',
      summary: 'Hierarchia Mobility Conductor / Controller (AOS-8) vs rozproszone chmurowe AP i bramy zarządzane z Aruba Central (AOS-10).'
    },
    'enterprise-rf-design': {
      name: 'Projektowanie RF dużego biura korporacyjnego (Wi-Fi 6E / 7)',
      summary: '6 GHz LPI vs Standard Power AFC, planowanie szerokości kanałów (20/40/80 MHz), równowaga mocy TX, gęstość AP oraz CCI vs ACI.'
    },
    'roaming-rrm': {
      name: 'Roaming klientów i dynamiczne RF (AirMatch / ClientMatch)',
      summary: 'Mechanika szybkiego roamingu 802.11k, 802.11r, 802.11v, sterowanie klientami ClientMatch oraz AirMatch vs starszy ARM.'
    },
    'wireless-security-pef': {
      name: 'Bezpieczeństwo Wi-Fi, PEF Firewall i CPSec',
      summary: 'WPA2/WPA3-Enterprise, Enhanced Open (OWE), zapora stanowa oparta na rolach (PEF), DPI AppRF oraz Control Plane Security (CPSec).'
    },
    'wireless-tshoot-migration': {
      name: 'Diagnostyka Wi-Fi i migracja do AOS-10',
      summary: 'Metodyka analizy przyczyn źródłowych Offline AP, diagnostyka niskiej wydajności Wi-Fi oraz plan migracji brownfield z AOS-8 do AOS-10 / Aruba Central.'
    },
    'clearpass-policy-engine': {
      name: 'Silnik polityk, Enforcement i profilowanie urządzeń',
      summary: 'Potok ewaluacji usług, Authentication vs Enforcement Policies/Profiles (DUR) oraz pasywne i aktywne profilowanie.'
    },
    'clearpass-dot1x-radsec-tacacs': {
      name: '802.1X, RadSec, CoA, TACACS+ i Guest',
      summary: 'Przepływy 802.1X/MAB/EAP-TLS, szyfrowany RadSec (TCP 2083), RADIUS CoA (UDP 3799), administracja TACACS+ i portal ClearPass Guest L3 Captive Portal.'
    },
    'clearpass-vs-ise': {
      name: 'Cisco ISE vs Aruba ClearPass',
      summary: 'Architektoniczne, operacyjne, licencyjne i wielowendorowe porównanie Cisco ISE 3.4 i HPE Aruba ClearPass 6.12.'
    },
    'central-vs-airwave': {
      name: 'Operacje Aruba Central vs AirWave',
      summary: 'Protokoły telemetrii, VisualRF vs plany pięter Central, wykrywanie anomalii AIOps, cykl życia firmware i przechwytywanie pakietów na żywo.'
    }
  },
  topics: {
    'aos-cx-architecture-nae': {
      title: 'Architektura AOS-CX, REST API-first OS, NAE, Checkpoints i NetEdit',
      overview: 'W przeciwieństwie do starszych monolitycznych systemów przełączników (w tym AOS-Switch / ProCurve), HPE Aruba Networking AOS-CX (6000/6100/6200/6300/6400/8100/83xx/8400/9300/10000) to chmurowy, mikroserwisowy system Linux zbudowany wokół centralnej bazy stanów w pamięci (OVSDB). Każde polecenie CLI, akcja w Web UI, wywołanie REST API oraz agent Python NAE korzystają z tego samego schematu bazy, eliminując rozjazdy konfiguracji i umożliwiając deterministyczne checkpoints, analitykę strumieniową oraz orkiestrację NetEdit.',
      keyConcepts: [
        {
          term: 'OVSDB (Centralna Baza Stanów)',
          detail: 'Open vSwitch Database pełni rolę jedynego źródła prawdy (Single Source of Truth) dla całego stanu operacyjnego i konfiguracyjnego. Demony (routing, LACP, VSX, port-access) subskrybują wybrane tabele i kolumny zamiast kruchych komunikatów IPC.'
        },
        {
          term: 'Architektura REST API-First',
          detail: 'Interfejs REST API w AOS-CX (v10.09+ / v10.15) jest automatycznie generowany ze schematu OVSDB. 100% funkcji CLI jest dostępnych przez punkty końcowe HTTPS REST (/rest/v10.15/system/...), umożliwiając idempotentną automatyzację w Pythonie (pyaoscx) lub Ansible.'
        },
        {
          term: 'NAE (Network Analytics Engine)',
          detail: 'Wbudowany silnik monitoringu w Python 3 działający bezpośrednio na warstwie control plane przełącznika obok lokalnej bazy szeregów czasowych (TSDB). Agenci NAE obserwują zmiany w OVSDB, generują alerty, uruchamiają diagnostykę i zapisują oś czasu przyczyn źródłowych.'
        },
        {
          term: 'Checkpoints i Auto-Rollback',
          detail: 'Ponieważ konfiguracja i stan to ustrukturyzowane migawki bazy danych, AOS-CX przechowuje nazwane checkpoints. Polecenie `checkpoint auto <minutes>` automatycznie wycofuje ryzykowną zdalną zmianę, jeśli inżynier nie potwierdzi jej przed upływem czasu.'
        },
        {
          term: 'Aruba NetEdit',
          detail: 'Lokalne narzędzie orkiestracji (OVA) dla floty AOS-CX, zapewniające masową edycję konfiguracji, walidację spójności przed i po zmianie (VLAN/STP/VSX), plany wdrożeń oraz wizualizację topologii bez rezygnacji z klasycznego CLI.'
        }
      ],
      architectureDetails: [
        'Izolacja mikroserwisów: Demony control plane (bgpd, ospfd, lldpd, port-accessd) działają jako odizolowane procesy Linux komunikujące się wyłącznie przez OVSDB. Awaria pojedynczego demona kończy się czystym restartem i odtworzeniem stanu z OVSDB bez restartu przełącznika ani utraty ruchu w ASIC.',
        'CLI = Klient REST: Pod spodem vtysh/AOS-CX CLI tłumaczy polecenia interaktywne na transakcje OVSDB. Pamiętaj, że w AOS-CX porty mogą być domyślnie L3 (`routing`) lub L2 (`no routing`) w zależności od serii — zawsze sprawdzaj stan poleceniem `show interface`!',
        'Przepływ pracy NAE: Script (kod Python definiujący OVSDB URI, monitory, progi i akcje) -> Agent (uruchomiona instancja z parametrami wdrożenia, np. interfejsem lub adresem sąsiada BGP). NAE działa w piaskownicy zasobów, aby błędny skrypt nie przeciążył CPU.',
        'Mechanika Checkpoints: Checkpoints rejestrują pełny stan JSON bazy OVSDB. Polecenie `checkpoint diff <cp1> <cp2>` wyświetla dokładną różnicę linia po linii przed wycofaniem zmian i deterministycznie wylicza minimalny zestaw transakcji.',
        'Cykl życia AOS-CX 10.14/10.15: HPE rozdziela wydania Long-Supported Releases (LSR) dla stabilnych kampusów od Short-Supported Releases (SSR) z najnowszymi funkcjami (rozszerzony EVPN/VXLAN, optyka 100G/400G, skalowanie UBT i integracja z Central).'
      ],
      cliTitles: [
        'Proces Checkpoints, Auto-Rollback i Diff',
        'Włączenie REST API oraz inspekcja NAE',
        'Wywołanie REST API przez curl (pobranie interfejsów i tworzenie VLAN)'
      ],
      troubleshooting: [
        {
          symptom: 'REST API / NetEdit zwraca błąd 401/403 lub connection refused na przełączniku AOS-CX',
          causes: [
            'Serwer HTTPS jest powiązany wyłącznie z VRF `mgmt`, podczas gdy NetEdit lub skrypt łączy się przez VRF `default` (in-band).',
            'Tryb dostępu REST jest ustawiony na `read-only` (domyślnie w profilach utwardzonych) zamiast `read-write`.',
            'Wyczerpano limit równoczesnych sesji HTTPS/REST, ponieważ skrypty automatyzacji nie wywołały `/logout`.'
          ],
          resolution: [
            'Sprawdź `show https-server` i skonfiguruj `https-server vrf default` lub `https-server vrf mgmt` zgodnie ze ścieżką zarządzania.',
            'Ustaw `https-server rest access-mode read-write` dla zmian wykonywanych przez NetEdit/Ansible.',
            'Zweryfikuj aktywne sesje za pomocą `show user-sessions` i zawsze wywołuj `/rest/v10.15/logout` w bloku `finally`.'
          ]
        },
        {
          symptom: 'Agent NAE przechodzi w stan Error/Disabled lub przestaje zbierać telemetrię',
          causes: [
            'Monitorowany OVSDB URI lub nazwa kolumny uległy zmianie między głównymi wersjami AOS-CX.',
            'Przekroczono limit pamięci/CPU piaskownicy NAE z powodu zbyt szerokiego odpytywania (`depth` na dużych tablicach BGP/MAC).'
          ],
          resolution: [
            'Sprawdź `show nae-agent <name> details` oraz `show events -d hpe-nae` w poszukiwaniu dokładnego śladu wyjątku Pythona.',
            'Zaktualizuj skrypt NAE z HPE Aruba Solution Exchange / GitHub do wersji dopasowanej do zainstalowanego AOS-CX.',
            'Zawęź monitory OVSDB wyłącznie do wymaganych kluczy zamiast odpytywania całych tablic.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym architektonicznie różni się AOS-CX od klasycznego IOS lub ProCurve/AOS-Switch i dlaczego ma to znaczenie produkcyjne?',
          a: 'AOS-CX opiera się na bazie stanów OVSDB w pamięci, z którą współpracują wszystkie procesy (CLI, REST, routing, NAE). Daje to trzy konkretne korzyści produkcyjne: (1) izolację awarii demonów bez restartu urządzenia, (2) 100% zgodności CLI i REST API (generowanego automatycznie z OVSDB), (3) deterministyczne checkpoints oraz wbudowany monitoring szeregów czasowych przez NAE.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie wdrożyć ryzykowną zmianę BGP lub management VLAN na zdalnym przełączniku rdzeniowym AOS-CX oddalonym o 500 km?',
          a: 'Najpierw utwórz punkt odniesienia `checkpoint PRE_CHANGE`. Następnie uruchom `checkpoint auto 10` przed zmianą. Jeśli konfiguracja odetnie SSH lub routing, AOS-CX po 10 minutach automatycznie przywróci stan bazy OVSDB. Po weryfikacji wykonaj `checkpoint auto confirm` i `write memory`.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij różnicę między NAE Script a NAE Agent i podaj praktyczny przykład diagnostyczny.',
          a: 'NAE Script to reużywalny kod Python definiujący monitorowane OVSDB URI, progi i akcje. NAE Agent to uruchomiona instancja skryptu powiązana z konkretnymi parametrami (np. interfejsem 1/1/48 lub obszarem OSPF 0). Przykład: agent równocześnie obserwuje poziom RX mocy optycznej DOM oraz błędy CRC — gdy RX spada poniżej -12 dBm i rosną CRC, automatycznie zbiera diagnostykę i wysyła alert przed zerwaniem łącza.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Bezpieczne zmiany z Checkpoints i monitoring anomalii NAE',
        objectives: [
          'Utworzyć nazwane checkpoints OVSDB i przetestować automatyczne wycofanie `checkpoint auto`.',
          'Włączyć REST API w trybie read-write na właściwym VRF i odpytać OVSDB przez curl/Postman.',
          'Wdrożyć i zweryfikować wbudowanego agenta NAE do monitoringu interfejsów oraz zasobów.'
        ],
        steps: [
          'Utwórz bazowy checkpoint (`checkpoint BASELINE_LAB`) i sprawdź `show checkpoint`.',
          'Aktywuj `checkpoint auto 2`, wyłącz testowy interfejs loopback/SVI, potwierdź timer w `show checkpoint` i odczekaj 2 minuty na automatyczne przywrócenie.',
          'Włącz `https-server vrf mgmt` oraz `https-server rest access-mode read-write`, zaloguj się na `/rest/v10.15/login` i pobierz `/rest/v10.15/system/interfaces`.',
          'Wdróż agenta NAE System Resource lub Interface Health przez Web UI i zweryfikuj jego stan poleceniem `show nae-agent`.'
        ]
      }
    },

    'aruba-vsx-vs-vsf': {
      title: 'Aruba VSX vs VSF oraz porównanie z Cisco vPC / StackWise',
      overview: 'Wybór właściwej topologii wysokiej dostępności to jedna z najważniejszych decyzji projektowych w kampusie i centrum danych Aruba. W AOS-CX dostępne są dwie zasadniczo odmienne technologie klastrowania: VSF (Virtual Switching Framework) dla stosowania warstwy dostępowej z pojedynczym control plane (6200/6300) oraz VSX (Virtual Switching Extension) dla rdzenia, agregacji i DC z dwoma niezależnymi control plane w trybie active-active (6400/8100/8325/8360/8400/10000).',
      keyConcepts: [
        {
          term: 'VSX (Virtual Switching Extension)',
          detail: 'Dwu-węzłowa architektura active-active wysokiej dostępności z DWOMA niezależnymi płaszczyznami sterowania (osobne instancje OVSDB) i zsynchronizowanym stanem data plane. Obsługuje bezprzerwowe aktualizacje oprogramowania (`vsx update-software`).'
        },
        {
          term: 'ISL (Inter-Switch Link)',
          detail: 'Szybkie połączenie LACP LAG łączące oba węzły VSX (zwykle 2x 25G/40G/100G). Przenosi synchronizację stanu control plane (MAC, ARP/ND, IGMP, LACP system-ID), zapasowy keepalive oraz ruch tranzytowy dla urządzeń jednoramiennych.'
        },
        {
          term: 'VSX Keepalive',
          detail: 'Dedykowany pozapasmowy (OOB) mechanizm UDP heartbeat (najlepiej przez VRF `mgmt` lub osobny link L3), służący wyłącznie do wykrywania split-brain. Gdy ISL padnie przy żywym Keepalive, węzeł Secondary wyłącza swoje porty MC-LAG (`vsx-shutdown`).'
        },
        {
          term: 'Active Gateway (Anycast L3 SVI)',
          detail: 'Umożliwia obu przełącznikom VSX jednoczesne aktywne routowanie ruchu dla tego samego adresu IP bramy i wirtualnego MAC (`active-gateway ip` + `active-gateway mac`), zastępując ograniczenia active/standby HSRP/VRRP prawdziwym active-active L3.'
        },
        {
          term: 'VSF (Virtual Switching Framework)',
          detail: 'Technologia stosowania na portach frontowych w seriach Aruba 6200/6300, łącząca do 8 (6200) lub 10 (6300) przełączników w JEDEN logiczny przełącznik ze wspólnym control plane (Conductor + Standby + Members).'
        }
      ],
      architectureDetails: [
        'Macierz awarii VSX (kluczowe pytanie rekrutacyjne): (1) ISL Down + Keepalive UP -> Secondary wykrywa przez Keepalive, że Primary żyje, i wyłącza swoje porty MC-LAG (`vsx-shutdown`), by zapobiec duplikacji ruchu. (2) Keepalive Down + ISL UP -> Ruch działa normalnie, pojawia się ostrzeżenie (`Keepalive-Failed`). (3) Awaria Primary -> Jednoczesna utrata ISL i Keepalive -> Secondary przejmuje MC-LAG oraz Active Gateway bez przerwania ruchu.',
        'Selektywna synchronizacja `vsx-sync`: W przeciwieństwie do VSF z jednym plikiem konfiguracji, VSX pozwala wskazać obiekty wypychane z Primary na Secondary (`vsx-global`, `mclag-interfaces`, `active-gateways`, `stp-global`, `vlans`). Łącza L3 P2P do firewalli/WAN pozostają unikalne na każdym węźle.',
        'Active-Forwarding vs Active Gateway: `active-gateway` obsługuje SVI dla hostów (ARP i routing dla wirtualnego IP/MAC). `active-forwarding` pozwala węzłowi VSX routować pakiety skierowane na fizyczny MAC sąsiada bezpośrednio przez lokalne uplinki bez przechodzenia przez ISL.',
        'VSX Live Upgrade (`vsx update-software`): Najpierw aktualizowany jest Secondary, gdy Primary obsługuje 100% ruchu; następnie ruch płynnie przechodzi na Secondary i aktualizowany jest Primary (strata pakietów zwykle poniżej sekundy).',
        'VSF Split-Stack / MAD: Ponieważ VSF współdzieli jeden control plane, przerwanie pierścienia tworzy dwa fragmenty o tym samym IP i MAC. Konfiguruj `vsf split-detect mgmt` lub detekcję LACP, aby mniejszy fragment zablokował swoje porty.'
      ],
      cliTitles: [
        'Produkcyjny szablon AOS-CX VSX dla węzła Primary i Secondary',
        '2-członowy stos dostępowy AOS-CX VSF z MAD'
      ],
      comparisonTable: {
        title: 'Aruba VSX vs Aruba VSF vs Cisco vPC vs Cisco StackWise',
        headers: ['Cecha / Wymiar', 'Aruba VSX (6400/8xxx)', 'Aruba VSF (6200/6300)', 'Cisco NX-OS vPC (Nexus 9k)', 'Cisco StackWise / SVL (Cat 9k)'],
        rows: [
          ['Model Control Plane', 'Dwa niezależne control plane (synchronizacja OVSDB)', 'Pojedynczy wspólny control plane (Conductor/Standby)', 'Dwa niezależne control plane (synchronizacja CFS)', 'Pojedynczy wspólny control plane (Active/Standby)'],
          ['Maks. liczba węzłów', 'Ściśle 2 węzły', 'Do 8 (6200) lub 10 (6300)', 'Ściśle 2 węzły', 'Do 8 (StackWise) lub 2 (SVL)'],
          ['Warstwa docelowa', 'Rdzeń / Agregacja / DC Spine-Leaf', 'Dostęp kampusowy / Mały rdzeń', 'DC Leaf / Agregacja', 'Dostęp (StackWise) / Rdzeń (SVL)'],
          ['Aktualizacja bez przestoju', 'Tak — natywne `vsx update-software` (<1s)', 'Nie — restart całego stosu', 'Tak — NX-OS ISSU / graceful reload', 'Częściowo — xFSU/ISSU tylko na wybranych modelach'],
          ['Redundancja bramy L3', 'Natywne `active-gateway` (prawdziwy Active-Active SVI)', 'Jeden logiczny SVI (1 control plane)', 'Wymaga HSRP/VRRP + `peer-gateway` (lub Anycast GW w EVPN)', 'Jeden logiczny SVI (1 control plane)'],
          ['Mechanizm Split-Brain', 'OOB Keepalive (`vrf mgmt`) wyłącza MC-LAG na Secondary', 'MAD (`vsf split-detect mgmt`) wyłącza odłączony fragment', 'vPC Peer-Keepalive zawiesza porty vPC Secondary', 'DAD (Dual-Active Detection przez ePAGP/BFD/Fast-Hello)'],
          ['Synchronizacja konfiguracji', 'Selektywne `vsx-sync` (Primary -> Secondary)', 'Jeden współdzielony plik konfiguracyjny', 'Ręczna / Ansible / NDFC (kontrola spójności Type-1/2)', 'Jeden współdzielony plik konfiguracyjny']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Status VSX pokazuje `ISL State: Out-of-Sync` lub `Configuration Sync: Out-of-Sync`',
          causes: [
            'Fizyczne porty ISL są wyłączone, niezgodność prędkości/FEC lub błąd LACP na `lag 256`.',
            'Różne wersje AOS-CX między Primary a Secondary poza oknem aktualizacji.',
            'Ręczna sprzeczna zmiana wykonana na Secondary dla obiektu zarządzanego przez `vsx-sync`.'
          ],
          resolution: [
            'Sprawdź `show vsx brief` i `show lacp interfaces` na portach ISL.',
            'Uruchom `show vsx configuration consistency`, aby zlokalizować dokładnie niezgodny parametr.',
            'Wszystkie zsynchronizowane zmiany wykonuj wyłącznie na węźle Primary.'
          ]
        },
        {
          symptom: 'Ruch asymetryczny lub gubione pingi przez VSX Active Gateway z zewnętrznego firewalla/routera L3',
          causes: [
            'Urządzenie L3 kieruje ruch na fizyczny adres IP SVI zamiast na `active-gateway ip`, a brakuje `active-forwarding`.',
            'Łącze OOB Keepalive było niedostępne, po czym nastąpił flap ISL wywołujący split-brain.'
          ],
          resolution: [
            'Włącz `active-forwarding` na interfejsach SVI narażonych na ruch asymetryczny z firewallami lub użyj dedykowanych podsieci tranzytowych /30.',
            'Sprawdź, czy `show vsx status keepalive` raportuje `Keepalive-Established` ścieżką niezależną od ISL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w rdzeniu kampusu lub centrum danych NIE należy stosować VSF zamiast VSX?',
          a: 'VSF łączy dwa przełączniki w jeden wspólny control plane. Błąd oprogramowania, wyciek pamięci lub aktualizacja systemu unieruchamia oba urządzenia naraz. VSX utrzymuje dwa niezależne control plane z synchronizacją stanów w OVSDB, co umożliwia bezprzerwowe aktualizacje (`vsx update-software`) i izoluje awarie sterowania do jednego węzła.',
          difficulty: 'Senior'
        },
        {
          q: 'Opisz krok po kroku, co dzieje się w VSX, gdy padnie łącze ISL, ale Keepalive pozostanie aktywne.',
          a: 'Po utracie ISL węzeł Secondary odpytuje Primary przez pozapasmowe łącze Keepalive. Ponieważ Primary odpowiada, Secondary wie, że partner jest sprawny. Aby zapobiec split-brain na portach MC-LAG, Secondary natychmiast wyłącza swoje interfejsy MC-LAG (`vsx-shutdown`), kierując 100% ruchu przez Primary aż do odtworzenia ISL.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak Aruba VSX Active Gateway wypada w porównaniu z Cisco vPC + HSRP?',
          a: 'W klasycznym Cisco vPC trzeba konfigurować HSRP lub VRRP oraz `peer-gateway`, aby unikać nieoptymalnego ruchu przez Peer-Link. W Aruba VSX polecenia `active-gateway ip` i `active-gateway mac` programują sprzętowo ten sam wirtualny IP i MAC na obu przełącznikach bez narzutu protokołów FHRP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie pary VSX z Active Gateway i symulacja awarii ISL',
        objectives: [
          'Skonfigurować 2-węzłową parę VSX z 2-portowym ISL LACP oraz dedykowanym OOB Keepalive.',
          'Skonfigurować SVI `active-gateway` oraz podłączony w dół MC-LAG do stosu VSF.',
          'Przetestować scenariusze awarii Primary oraz przerwania ISL przy aktywnym Keepalive.'
        ],
        steps: [
          'Skonfiguruj adresy `mgmt` na obu przełącznikach VSX i zweryfikuj komunikację ICMP.',
          'Utwórz `lag 256` na obu węzłach i skonfiguruj sekcję `vsx` (`role`, `inter-switch-link`, `keepalive`, `vsx-sync`).',
          'Skonfiguruj `interface vlan 10` z `active-gateway ip 10.10.10.1` oraz `lag 10 multi-chassis`.',
          'Sprawdź stan `In-Sync` w `show vsx brief`, wyłącz porty ISL na Secondary i zaobserwuj kontrolowane zablokowanie MC-LAG na Secondary bez utraty ruchu.'
        ]
      }
    },

    'campus-vlans-lacp-stp-ubt': {
      title: 'Kampusowe VLAN-y, LACP, RSTP/MSTP i Dynamic Segmentation (UBT)',
      overview: 'Nowoczesne kampusy Aruba łączą higienę warstwy 2 na krawędzi dostępu (RSTP/MSTP, BPDU Guard, LACP) z technologią Dynamic Segmentation — w szczególności User-Based Tunneling (UBT). UBT pozwala przełącznikowi dostępowemu AOS-CX zamykać ruch przewodowy użytkowników lub IoT w tunelach GRE kierowanych bezpośrednio do klastra Aruba Gateway, stosując dokładnie te same stanowe polityki PEF, DPI AppRF i role użytkowników co w sieci Wi-Fi.',
      keyConcepts: [
        {
          term: 'Tryb portu AOS-CX (`no routing` vs `routing`)',
          detail: 'Na modularnych i rdzeniowych platformach AOS-CX (6400/8xxx) interfejsy mogą być domyślnie L3 (`routing`) lub L2 (`no routing`) w zależności od serii. Przed przypisaniem `vlan access` lub `vlan trunk` należy jawnie ustawić `no routing`.'
        },
        {
          term: 'Utwardzanie RSTP / MSTP na portach brzegowych',
          detail: 'Każdy port użytkownika lub AP musi mieć `spanning-tree port-type admin-edge` (odpowiednik PortFast) wraz z `spanning-tree bpdu-guard`, aby nieautoryzowane przełączniki nie wywoływały burz TCN ani nie przejęły roli Root Bridge.'
        },
        {
          term: 'User-Based Tunneling (UBT)',
          detail: 'AOS-CX kapsułkuje ruch z uwierzytelnionych portów przewodowych w sterowane przez PAPI tunele GRE zakończone na bramie Aruba Mobility Gateway (AOS-8 MC lub AOS-10 Gateway), zapewniając centralną inspekcję PEF bez rozciągania VLAN-ów po całym kampusie.'
        },
        {
          term: 'Port-Based vs Role-Based Dynamic Segmentation',
          detail: 'Dzięki UBT + ClearPass zaufane urządzenia (punkty AP czy laptopy firmowe) są przełączane lokalnie (`local-user-role`), podczas gdy niezaufane kamery IoT czy goście na tym samym przełączniku trafiają dynamicznie tunelem UBT (`gateway-zone`) do firewalla Gateway.'
        },
        {
          term: 'Tryby UBT: Local-VLAN vs VLAN-Extend',
          detail: 'W zalecanym trybie `local-vlan` przełącznik terminuje klienta w wydzielonym `ubt-client-vlan` (np. 3999) przed enkapsulacją GRE, izolując domenę rozgłoszeniową. Tryb `vlan-extend` przenosi oryginalny numer VLAN przez tunel GRE.'
        }
      ],
      architectureDetails: [
        'Przepływ Control & Data Plane w UBT: (1) Urządzenie podpina się do portu AOS-CX i przechodzi 802.1X lub MAC-Auth w ClearPass. (2) ClearPass zwraca Role (LUR lub DUR). (3) Jeśli rola wskazuje `gateway-zone`, przełącznik przez PAPI (UDP 8211) zestawia tunel GRE (IP Proto 47) z `ip source-interface ubt` do Gateway. (4) Wszystkie ramki klienta trafiają do Gateway, gdzie działają PEF + DPI.',
        'Redundancja bram UBT: Zdefiniuj `primary-controller` i `backup-controller` w `ubt zone`. W razie awarii bramy głównej przełączniki AOS-CX automatycznie przełączają tunele UBT na bramę zapasową.',
        'LACP i uplinki dla punktów dostępowych: Punkty Wi-Fi 6E/7 (AP-655, AP-735, AP-755) z dwoma portami 5G/10G wspierają LACP (`lacp mode active` na przełączniku) lub pracę active/standby.',
        'RSTP vs MSTP w AOS-CX: AOS-CX obsługuje `rpvst` (zgodny z Cisco Rapid-PVST+) i `mstp`. W środowiskach wielowendorowych Cisco + Aruba uzgodnij nazwę regionu MSTP, rewizję i mapowanie VLAN-to-instance albo użyj `rpvst`.'
      ],
      cliTitles: [
        'Utwardzony port dostępowy AOS-CX + trunk LACP + RSTP',
        'Konfiguracja Dynamic Segmentation (UBT) w AOS-CX'
      ],
      troubleshooting: [
        {
          symptom: 'Uwierzytelniony klient UBT ma `Tunnel Status: Down` lub nie otrzymuje adresu DHCP',
          causes: [
            'Zapora w sieci underlay blokuje UDP 8211 (PAPI) lub protokół IP 47 (GRE) między `ip source-interface ubt` a adresem Gateway.',
            'Gateway nie ma zdefiniowanej pasującej `gateway-role` lub `ubt-client-vlan` koliduje z aktywnym interfejsem SVI.',
            'Fragmentacja MTU pakietów GRE na łączach ograniczonych ściśle do 1500 bajtów.'
          ],
          resolution: [
            'Sprawdź osiągalność z `ip source-interface ubt` do obu bram oraz przepuść UDP 8211 + GRE (proto 47).',
            'Zweryfikuj `show ubt users` na AOS-CX i `show user-table` na Gateway pod kątem sesji PAPI i nazwy roli.',
            'Zwiększ MTU na trunkach szkieletowych kampusu do >= 1576–9000 bajtów.'
          ]
        },
        {
          symptom: 'Port dostępowy zablokowany przez naruszenie BPDU Guard po podpięciu małego switcha w sali konferencyjnej',
          causes: [
            'Użytkownik podłączył niezarządzalny lub obsługujący STP przełącznik wysyłający ramki BPDU na port `admin-edge` z `bpdu-guard`.'
          ],
          resolution: [
            'Sprawdź `show spanning-tree detail` oraz `show events -d hpe-stp`, aby potwierdzić wyzwalacz BPDU Guard.',
            'Odłącz nieautoryzowany przełącznik lub skonfiguruj `bpdu-guard timeout` do kontrolowanego odblokowania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki problem rozwiązuje Aruba Dynamic Segmentation (UBT) względem tradycyjnego podejścia VLAN-na-dział w kampusie?',
          a: 'Tradycyjna sieć wymaga rozciągania dziesiątek VLAN-ów po wszystkich trunkach IDF, aby odseparować IoT, gości i podwykonawców, co powiększa domeny STP/broadcast i komplikuje ACL. Dzięki UBT przełącznik utrzymuje prosty underlay i dynamicznie tuneluje niezaufany ruch przewodowy przez GRE do Aruba Gateway, stosując scentralizowane polityki L4-L7 PEF i DPI identyczne jak w Wi-Fi.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy port przewodowy powinien zostać na przełączaniu lokalnym (Local Role / DUR), a kiedy być tunelowany przez UBT?',
          a: 'Zaufany ruch o dużej przepustowości (punkty AP, serwery, stacje robocze, lokalne drukarki) lepiej przełączać lokalnie z użyciem ClearPass DUR, unikając narzutu tunelowania przez Gateway. Niezaufane urządzenia IoT, kamery, terminale POS i gniazda dla gości zyskują na UBT dzięki pełnej inspekcji stanowej PEF + DPI w Gateway.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzanie portów dostępowych i tunelowanie UBT Dynamic Segmentation',
        objectives: [
          'Skonfigurować RPVST+/MSTP z `admin-edge` i `bpdu-guard`.',
          'Utworzyć strefę UBT na AOS-CX kierującą do Aruba Gateway i powiązać `port-access role` z rolą bramy.',
          'Zweryfikować enkapsulację GRE klienta przewodowego oraz wymuszanie polityk na Gateway.'
        ],
        steps: [
          'Skonfiguruj VLAN-y, uplink LACP i zabezpieczenia portów na AOS-CX 6300.',
          'Powiąż `loopback 0` jako `ip source-interface ubt`, utwórz `ubt-client-vlan 3999` i `ubt zone CAMPUS-GW-ZONE`.',
          'Podłącz klienta testowego w roli `UBT-IOT-CAMERAS` i sprawdź `show ubt users` oraz `show user-table` na Gateway.'
        ]
      }
    },

    'central-airwave-aos8-aos10': {
      title: 'Aruba Central, AirWave i Mobility Controller (AOS-8 MCR/MC vs AOS-10)',
      overview: 'Rozróżnienie płaszczyzn zarządzania (management), sterowania (control) i danych (data) pomiędzy AOS-8 a AOS-10 to najważniejsze pytanie na rozmowach rekrutacyjnych Senior Aruba Wireless Engineer. AOS-8 opiera się na lokalnej hierarchii control plane w Mobility Conductor (MCR) i Mobility Controllers (MC), monitorowanej opcjonalnie przez AirWave. AOS-10 całkowicie usuwa Mobility Conductor, przenosi control plane na same punkty dostępowe (AP), a HPE Aruba Networking Central pełni rolę chmurowej płaszczyzny zarządzania z bramami Gateways działającymi wyłącznie jako opcjonalne kotwice data/policy plane (w tym obsługa Wi-Fi 7 serii AP-700 w AOS-10.7+).',
      keyConcepts: [
        {
          term: 'AOS-8 Mobility Conductor (MCR)',
          detail: 'Lokalny wirtualny lub sprzętowy kontroler przechowujący drzewo konfiguracji (`/md` Managed Network > Group > Device), pule licencji, silnik AirMatch i orkiestrację klastrów MC. Nie terminuje tuneli z ruchem użytkowników.'
        },
        {
          term: 'AOS-8 Mobility Controller (MC) i klastrowanie',
          detail: 'Terminuje tunele GRE/IPsec od Campus AP (CAP), egzekwuje reguły PEF/DPI i utrzymuje stan klientów. W klastrze AOS-8 każdy AP otrzymuje Active/Standby AAC, a każdy klient UAC dla bezprzerwowego przełączania L2/L3.'
        },
        {
          term: 'AOS-8 Named VLANs i VLAN Pooling',
          detail: 'Pozwala zdefiniować abstrakcyjną nazwę VLAN (`Corp-Users`) na poziomie Managed Network w MCR, a następnie zmapować ją na różne fizyczne numery VLAN lub pule haszujące (`101-104`) lokalnie na poszczególnych MC/oddziałach.'
        },
        {
          term: 'Chmurowe AP w AOS-10 (Rozproszony Control Plane)',
          detail: 'W AOS-10 punkty dostępowe samodzielnie wykonują cały bezprzewodowy control plane lokalnie (stany 802.11, cache kluczy, roaming, lokalny bridging/PEF) i łączą się przez HTTPS/WebSocket z Aruba Central, zachowując pełną przeżywalność podczas awarii WAN.'
        },
        {
          term: 'Bramy AOS-10 Gateways (Wyłącznie kotwica Data/Policy Plane)',
          detail: 'Urządzenia 9004/9240/72xx z systemem AOS-10 pełnią rolę bram Tunnel/SD-Branch dla ruchu gościnnego, UBT lub centralnych polityk — odciążone z logiki control plane 802.11, co niemal podwaja ich wydajność tunelową.'
        }
      ],
      architectureDetails: [
        'Odpowiedź na klasyczne pytanie rekrutacyjne ("Różnica między Aruba Central, AirWave, kontrolerami AOS-8 i AOS-10"): (1) AirWave to klasyczny lokalny system NMS (SNMP/AMON/VisualRF) do monitorowania AOS-8/Instant/switchy — NIE jest kontrolerem AOS-10. (2) AOS-8 MCR + MC to lokalna architektura kontrolerowa, gdzie Campus AP muszą terminować się na MC. (3) Aruba Central to chmurowa platforma SaaS do zarządzania, AIOps i orkiestracji. (4) AOS-10 to ujednolicony OS dla AP i bram zarządzanych z Aruba Central, zastępujący tryby Campus AP i Instant (IAP) jednym modelem rozproszonym.',
        'Elastyczność przekazywania ruchu w AOS-10: W przeciwieństwie do AOS-8 opartego głównie na tunelowaniu do MC, AOS-10 natywnie wspiera Bridge Mode (lokalny switching L2 na AP bez bramy), Tunnel Mode (tunel AP -> Gateway) oraz Mixed Mode (np. SSID firmowy w Bridge Mode + SSID gościnny w Tunnel Mode jednocześnie na tym samym AP).',
        'Potęga i pułapka hierarchii AOS-8: Konfiguracja dziedziczy się z góry na dół (`/` -> `/mm` -> `/md` -> `/md/SiteA` -> `MC-IP`). Częstym błędem jest edycja parametrów na poziomie pojedynczego urządzenia (`MC-IP`), co tworzy ukryte lokalne nadpisania (overrides) psujące spójność klastra.',
        'Zmiana licencjonowania: AOS-8 korzysta z wieczystych licencji przypisanych do kontrolerów w puli MCR (AP, PEFNG, RFProtect). AOS-10 wymaga subskrypcji SaaS HPE GreenLake / Aruba Central (Foundation lub Advanced) dla każdego AP i każdej bramy Gateway.',
        'Wsparcie Wi-Fi 7 (802.11be / EHT): Najnowsze punkty HPE Aruba serii AP-700 (AP-735, AP-755) wymagają AOS-10.7+ w Aruba Central (lub aktualnych wydań AOS-8.12+), aby odblokować tryb EHT, MLO oraz kanały 320 MHz w paśmie 6 GHz z wymaganym szyfrowaniem WPA3/OWE.'
      ],
      cliTitles: [
        'Weryfikacja hierarchii MCR, klastra oraz Named VLAN w AOS-8',
        'Weryfikacja operacyjna AP i Gateway w AOS-10 (przez Central Remote Console / SSH)'
      ],
      comparisonTable: {
        title: 'AOS-8 (MCR/MC + AirWave) vs AOS-10 (Aruba Central + Gateways)',
        headers: ['Warstwa architektury', 'AOS-8 (Model Campus Controller)', 'AOS-10 (Model Chmurowo-Natywny)'],
        rows: [
          ['Management Plane', 'Lokalny Mobility Conductor (MCR) + AirWave (opcjonalnie)', 'HPE Aruba Networking Central (Cloud SaaS / On-Prem Central)'],
          ['Lokalizacja Control Plane', 'Scentralizowana w Mobility Controllers (MC) i MCR', 'Rozproszona natywnie na punktach dostępowych (Edge AP)'],
          ['Zależność AP od kontrolera', 'Obowiązkowa dla Campus AP (nie działają samodzielnie)', 'Opcjonalna — Bridge SSID działają bez żadnej bramy'],
          ['Tryby ruchu', 'Głównie centralny Tunnel (lub Bridge VAP)', 'Bridge, Tunnel lub Mixed Mode osobno dla każdego SSID'],
          ['Klastrowanie / HA', 'AAC + UAC synchronizacja stanów klientów w klastrze MC', 'Central orkiestruje klastry Gateway wyłącznie jako kotwice data'],
          ['Optymalizacja RF', 'AirMatch na MCR (lub Central dla IAP)', 'AI AirMatch + ClientMatch w chmurze Aruba Central'],
          ['Model licencjonowania', 'Wieczyste licencje AP/PEF/RFProtect w puli MCR', 'Subskrypcje HPE GreenLake / Aruba Central (Foundation/Adv)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zmiana konfiguracji na AOS-8 MCR nie pojawia się na Mobility Controllers',
          causes: [
            'Zmiany wprowadzono w węźle `/md` bez wykonania `write memory` (commit) lub na poziomie MC istnieje lokalne nadpisanie.',
            'Połączenie kontrolne IPsec/PAPI między MCR a MC jest przerwane (`CONFIG_SYNC_FAILURE`).'
          ],
          resolution: [
            'Uruchom `show configuration pending` i `write memory` we właściwym węźle hierarchii.',
            'Sprawdź `show configuration node-hierarchy` oraz `show switches` (`Config Sync: COMPLETE`) i usuń zbędne lokalne nadpisania.'
          ]
        },
        {
          symptom: 'Punkt dostępowy AOS-10 traci łączność z Aruba Central podczas awarii łącza WAN',
          causes: [
            'Awaria uplinku WAN lub blokada ruchu TCP 443 WebSocket/HTTPS do Aruba Central na firewallu.'
          ],
          resolution: [
            'Potwierdź, że lokalne sieci Bridge-SSID nadal obsługują użytkowników (przeżywalność AOS-10).',
            'Po powrocie WAN sprawdź `show ap debug cloud-server` oraz `show log system` na AP, aby potwierdzić resynchronizację.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij na rozmowie dokładną różnicę między Aruba Central, AirWave, kontrolerami AOS-8 i systemem AOS-10.',
          a: 'AOS-8 opiera się na lokalnych Mobility Conductors i Controllers, gdzie kontrolery obsługują zarówno control plane (roaming, 802.1X, AirMatch), jak i tunele danych, a AirWave to osobny lokalny NMS do monitoringu SNMP/AMON i map VisualRF. AOS-10 przenosi środowisko do modelu chmurowego w Aruba Central: Mobility Conductor znika, control plane działa lokalnie na samych AP, a bramy AOS-10 Gateways są opcjonalnymi kotwicami data/policy używanymi wyłącznie przy SSID tunelowanych, SD-Branch lub UBT.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego w AOS-8 na Mobility Conductor stosuje się Named VLANs?',
          a: 'Named VLANs oddzielają definicję SSID od fizycznej numeracji VLAN w poszczególnych lokalizacjach. Globalnie przypisujesz SSID do nazwy `Employee-WiFi`, a na lokalnych kontrolerach mapujesz ją na VLAN 110 w Warszawie lub VLAN 210 w Krakowie (albo na pulę haszującą `110-113`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie hierarchii AOS-8 MCR na topologię AOS-10 Central',
        objectives: [
          'Przeprowadzić audyt drzewa `/md/Group/MC` w AOS-8 dla Named VLANs, AP Groups i ról PEF.',
          'Zaprojektować odpowiadającą strukturę Groups i Sites w Aruba Central dla AOS-10.',
          'Rozdzielić SSID na Bridge Mode oraz Tunnel Mode do klastra AOS-10 Gateway.'
        ],
        steps: [
          'Wyświetl `show configuration effective` w grupie AOS-8 MCR i spisz wszystkie VAP, Named VLANs oraz profile AAA.',
          'W Aruba Central utwórz grupę AOS-10 AP i grupę Gateway w Organization -> Groups.',
          'Skonfiguruj korporacyjny SSID 802.1X w Bridge Mode oraz gościnny Captive Portal w Tunnel Mode zakotwiczony w klastrze AOS-10 Gateway.'
        ]
      }
    },

    'wifi6e-7-rf-design': {
      title: 'Projektowanie Wi-Fi dużego biura: Wi-Fi 6E/7, 6 GHz LPI/AFC, planowanie kanałów i CCI vs ACI',
      overview: 'Projektowanie firmowego Wi-Fi dla biura open-space na 500–5,000+ użytkowników to zadanie z zakresu pojemności pasma RF i ograniczania zakłóceń, a nie zasięgu. Nowoczesne HPE Aruba AP-635/655 (Wi-Fi 6E) oraz seria AP-700 AP-735/755 (Wi-Fi 7 / 802.11be EHT) wnoszą czyste pasmo 6 GHz, kanały 320 MHz, Multi-Link Operation (MLO), Preamble Puncturing i 4K-QAM — natomiast właściwe strojenie profili HE/EHT, BSS Coloring, progów CCA (`rx-sensitivity-threshold`), RTS/CTS oraz EDCA decyduje o realnej sprawiedliwości dostępu do medium CSMA/CA.',
      keyConcepts: [
        {
          term: '6 GHz LPI (Low Power Indoor) vs Standard Power (SP) + AFC',
          detail: 'Punkty wewnętrzne ze zintegrowanymi antenami (AP-635, AP-655, AP-735, AP-755) pracują w trybie LPI: ograniczenie mocy według gęstości PSD, wyłącznie wewnątrz budynków, BEZ wymogu AFC. Punkty zewnętrzne lub z antenami zewnętrznymi (AP-634/734) w trybie Standard Power MUSZĄ codziennie odpytywać serwer AFC przez Aruba Central FCO w celu ochrony radiolinii mikrofalowych.'
        },
        {
          term: '6 GHz PSC (Preferred Scanning Channels)',
          detail: 'Ponieważ pasmo 6 GHz obejmuje do 1200 MHz (59 kanałów 20 MHz w USA / 24 w ETSI), aktywne skanowanie rozładowuje baterie klientów. Standard wyznacza kanały PSC co 4. kanał (5, 21, 37, 53, 69, 85...) — umieszczaj primary control channel bloków 80 MHz właśnie na PSC!'
        },
        {
          term: 'Wi-Fi 7 (802.11be / EHT) w serii Aruba AP-700',
          detail: 'AP-735 i AP-755 wprowadzają EHT: Multi-Link Operation (MLO na 5+6 GHz dla minimalnych opóźnień i odporności łącza), 4096-QAM (wymaga >=35 dB SNR), Preamble Puncturing (wycięcie zakłóconego podkanału 20 MHz wewnątrz 80/160/320 MHz) oraz kanały 320 MHz (w gęstych biurach stosuj 80/160 MHz!).'
        },
        {
          term: 'Mechanika czasu antenowego HE / EHT (OFDMA, MU-MIMO, BSS Coloring)',
          detail: 'Profil Aruba `wlan he-ssid-profile` steruje UL/DL OFDMA (podział kanału na Resource Units dla małych ramek IoT/głosowych) oraz UL/DL MU-MIMO. W gęstych biurach inżynierowie zachowują `he-mu-ofdma` i `bss-color`, często wyłączając `he-mu-mimo`, gdy narzut sondowania NDP obniża wydajność.'
        },
        {
          term: 'Strojenie CSMA/CA Spatial Reuse i EDCA',
          detail: '`channel-reuse-mode` + `rx-sensitivity-threshold` podnoszą próg detekcji energii CCA, aby ignorować odległe transmisje OBSS. `rts-threshold` chroni przed ukrytymi węzłami (Hidden Node) przez NAV, a `wlan edca-parameters-profile` reguluje okna rywalizacji WMM (CWmin/CWmax/AIFSN/TXOP).'
        },
        {
          term: 'Interferencja CCI (Co-Channel) vs ACI (Adjacent-Channel)',
          detail: 'CCI pojawia się, gdy sąsiednie AP dzielą dokładnie ten sam kanał (CSMA/CA grzecznie kolejkuje ruch). ACI zachodzi na kanałach sąsiednich lub częściowo nakładających się — odbiorniki nie dekodują preambuły, traktują sygnał jak czysty szum RF i generują lawinę błędów CRC oraz retransmisji (ACI jest znacznie gorsza niż CCI!).'
        }
      ],
      architectureDetails: [
        'Planowanie szerokości kanałów według pasm (standard 2026–2027): (1) 2.4 GHz: wyłącznie 20 MHz na kanałach 1, 6, 11 z wyłączeniem 30–50% modułów 2.4 GHz przez AirMatch. (2) 5 GHz: 20 MHz w audytoriach i 40 MHz w typowych dużych biurach (nigdy 80/160 MHz w gęstej zabudowie wielopiętrowej!). (3) 6 GHz: 80 MHz jako optimum korporacyjne (14 nienakładających się kanałów 80 MHz w FCC lub 6 w ETSI UNII-5; 40 MHz przy ekstremalnej gęstości w ETSI; 160/320 MHz tylko w strefach izolowanych).',
        'Wi-Fi 7 MLO i Preamble Puncturing w przedsiębiorstwach: MLO (STR na AP-735/755 lub EMLSR na smartfonach) łączy pasma 5 GHz i 6 GHz w jedną sesję MAC, kierując ramki na mniej obciążone łącze. Preamble Puncturing ratuje szerokie kanały przed degradacją do 20 MHz przy wąskopasmowych zakłóceniach.',
        'Symetria mocy TX AP i klienta: Laptop/smartfon nadaje z mocą ~12–15 dBm EIRP. Ustawienie maksymalnej mocy AP (21–24 dBm) tworzy asymetrię ("krzyczący AP, szepczący klient"). Celuj w 12–15 dBm EIRP na 5 GHz (oraz dopasowane PSD w 6 GHz LPI).',
        'Praktyczne strojenie CSMA/CA w Aruba: Nie podnoś `rx-sensitivity-threshold` zbyt agresywnie (np. -65 dBm), bo AP ogłuchnie na własnych brzegowych klientów! Zacznij od `channel-reuse-mode dynamic` i `bss-color`, a tryb `static -80` dBm stosuj ostrożnie w bardzo gęstych halach. Domyślne `rts-threshold 2347` zmniejsz do `512`–`1024` bajtów wyłącznie po potwierdzeniu kolizji hidden-node.',
        'Gęstość AP i kontrola narzutu zarządzania: Projektuj krawędź komórki na -65..-67 dBm (~1 AP na 110–165 m² lub 25–35 aktywnych klientów), wyłącz przestarzałe prędkości 802.11b (1–11 Mbps) i ustaw minimalny basic rate na 12/24 Mbps.'
      ],
      cliTitles: [
        'Korporacyjne profile radiowe AOS-8 / AOS-10, Basic Rates i Wi-Fi 7 (EHT)',
        'Strojenie CSMA/CA, OFDMA/MU-MIMO, BSS Coloring, CCA i EDCA w Aruba'
      ],
      comparisonTable: {
        title: 'Macierz projektowania pasm RF w dużym biurze (2026–2027)',
        headers: ['Pasmo', 'Szerokość kanału', 'Kanały nienakładające się (US / EU)', 'Docelowy EIRP AP', 'Kluczowa zasada operacyjna'],
        rows: [
          ['2.4 GHz', 'Wyłącznie 20 MHz', '3 (Ch 1, 6, 11)', '6–9 dBm', 'Wyłącz 2.4 GHz na 30–50% AP na gęstych piętrach'],
          ['5 GHz', '20 MHz (HD) / 40 MHz (Std)', '25x 20MHz / 12x 40MHz (US, z DFS)', '12–15 dBm', 'Wyklucz kanały radarów pogodowych DFS (120-128) blisko lotnisk'],
          ['6 GHz (LPI)', '80 MHz (Std) / 40 MHz (ETSI HD)', '14x 80MHz (US) / 6x 80MHz (ETSI)', '15–18 dBm (PSD)', 'Kotwicz kanał primary na PSC; OWE/WPA3 obowiązkowe']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Silny sygnał (-55 dBm) w biurze open-space, ale bardzo niska przepustowość (<20 Mbps) i rwący dźwięk w Zoom',
          causes: [
            'Zbyt szerokie kanały (80/160 MHz w 5 GHz) wywołujące silne CCI i ACI między piętrami.',
            'AP nadają z pełną mocą (21+ dBm), powodując przyklejanie się klientów (sticky clients) i kolizje ukrytych węzłów.',
            'Ramki beacon/broadcast na 1/2/5.5 Mbps zużywają >40% czasu antenowego.'
          ],
          resolution: [
            'Sprawdź `show ap debug radio-stats` / Central RF Health pod kątem Channel Utilization (>60% to nasycenie) i retransmisji.',
            'Zmniejsz szerokość w 5 GHz do 20/40 MHz, ogranicz EIRP do 12–15 dBm i podnieś min basic rate do 12/24 Mbps.',
            'Zweryfikuj, czy AirMatch / Central RRM prawidłowo rozdzielił kanały na sąsiednich piętrach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij różnicę między Co-Channel Interference (CCI) a Adjacent-Channel Interference (ACI) i wskaż, która jest groźniejsza.',
          a: 'CCI występuje, gdy dwa radia współdzielą ten sam kanał: dekodują nawzajem swoje preambuły i czekają w kolejce CSMA/CA, co obniża przepustowość w sposób kontrolowany. ACI pojawia się na kanałach sąsiednich/nakładających się: odbiornik nie dekoduje obcej preambuły, traktuje transmisję jako szum tła i nadaje równocześnie, wywołując błędy CRC i retransmisje. ACI jest zawsze groźniejsza.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy wdrażając punkty Aruba Wi-Fi 6E/7 wewnątrz biura w paśmie 6 GHz, potrzebujesz serwera AFC?',
          a: 'Nie w przypadku standardowych punktów wewnętrznych ze zintegrowanymi antenami (AP-635, AP-655, AP-735, AP-755) pracujących w trybie Low Power Indoor (LPI) — mają one obniżone limity mocy PSD i działają bez AFC. AFC (przez Aruba Central FCO) jest wymagany wyłącznie dla punktów zewnętrznych lub z antenami zewnętrznymi w trybie Standard Power (SP).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego w dużym biurze celowo ograniczamy moc TX w paśmie 5 GHz do 12 dBm zamiast 21 dBm?',
          a: 'Aby zachować symetrię budżetu łącza z urządzeniami końcowymi (laptopy/telefony nadają z mocą ~12–15 dBm) i zmniejszyć nakładanie komórek. Zbyt głośny AP powoduje problem sticky clients oraz gwałtowny wzrost CCI między pokojami i piętrami.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt kanałów, mocy i CSMA/CA dla dużego biura',
        objectives: [
          'Skonfigurować wielopasmowy profil RF 2.4 / 5 / 6 GHz oraz parametry HE/EHT.',
          'Zweryfikować basic rates, granice szerokości kanałów, PSC oraz ustawienia BSS Color / EDCA.'
        ],
        steps: [
          'Ustaw 2.4 GHz (20 MHz, 1/6/11, 6–9 dBm), 5 GHz (40 MHz, 12–15 dBm, `bss-color enable`) i 6 GHz LPI (80 MHz na PSC).',
          'Utwórz `wlan he-ssid-profile` z `he-mu-ofdma` i porównaj obciążenie medium z włączonym oraz wyłączonym `he-mu-mimo`.',
          'Zweryfikuj pokrycie zapasowe >= -67 dBm oraz parametry EHT/MLO w `show radio config`.'
        ]
      }
    },

    'roaming-80211kvr-airmatch-arm': {
      title: 'Roaming klientów (802.11k/r/v), ClientMatch oraz AirMatch vs ARM',
      overview: 'Zespoły VoIP i wideokonferencji często obwiniają Wi-Fi za zrywanie połączeń podczas spaceru korytarzem — co zwykle wynika z powolnego skanowania kanałów, pełnego uwierzytelniania 802.1X przy każdym przejściu lub przyklejonych klientów na -82 dBm. Aruba łączy poprawki IEEE 802.11k/r/v, aktywne sterowanie ClientMatch oraz globalny optymalizator AirMatch, zapewniając roaming poniżej 50 ms.',
      keyConcepts: [
        {
          term: '802.11k (Radio Resource Measurement)',
          detail: 'AP wysyła klientowi Neighbor Report z listą dokładnych kanałów sąsiednich AP. Zamiast tracić 150–400 ms na ślepe skanowanie 25+ kanałów 5 GHz lub 59 kanałów 6 GHz, klient sonduje wyłącznie wskazane kanały.'
        },
        {
          term: '802.11r (Fast BSS Transition - FT)',
          detail: 'Wstępnie wylicza klucze PMK-R0/R1 w klastrze/kontrolerze, dzięki czemu klient kończy 4-way handshake wewnątrz ramek 802.11 Auth/Reassoc — skracając opóźnienie roamingu 802.1X z ~300–800 ms do <30 ms.'
        },
        {
          term: '802.11v (BSS Transition Management - BTM)',
          detail: 'Pozwala AP lub silnikowi ClientMatch wysłać ramkę BTM Request z sugestią przejścia na konkretny lepszy BSSID (z flagą disassociation-imminent przy braku reakcji).'
        },
        {
          term: 'ClientMatch',
          detail: 'Aktywny mechanizm sterowania klientami Aruba: rozpoznaje możliwości radia klienta (HE/EHT/5GHz/6GHz), wykrywa sticky clients i wymusza migrację za pomocą 802.11v BTM lub celowanego rozłączania.'
        },
        {
          term: 'AirMatch vs ARM (Adaptive Radio Management)',
          detail: 'Starszy ARM optymalizował kanały/moc lokalnie na każdym AP w czasie rzeczywistym (reaktywnie, co powodowało efekt domina). AirMatch zastępuje go scentralizowanym 24-godzinnym solverem globalnym (na MCR lub w Aruba Central) z natychmiastową reakcją na radary DFS.'
        }
      ],
      architectureDetails: [
        'Pułapka 802.11r w środowiskach mieszanych: Starsze skanery kodów kreskowych i wybrane urządzenia IoT odmawiają połączenia do SSID z reklamowanym FT (`802.11r`). Stosuj Adaptive 802.11r lub wydzielony SSID dla starego IoT bez 11r, zachowując OKC jako mechanizm zapasowy.',
        'Dlaczego w 6 GHz kluczowy jest 802.11k / RNR: Klienci nie skanują ręcznie 59 kanałów 6 GHz. Punkty Aruba rozgłaszają Reduced Neighbor Reports (RNR) w ramkach beacon 2.4/5 GHz oraz Neighbor Reports 802.11k wskazujące bezpośrednio BSSID w 6 GHz.',
        'Mechanika AirMatch (z CAM-1 Lab 8 i AOS-10): Wszystkie AP raportują tłumienie ścieżek (`AMON` w AOS-8 MCR lub telemetria gRPC w Central) do solvera AirMatch. Raz na dobę (np. o 04:00) AirMatch wylicza optymalny plan kanałów i mocy, a doraźnie można go uruchomić poleceniem `airmatch runnow`.',
        'Synergia Wi-Fi 7 MLO i BSS Color w roamingu: Na punktach AP-735/755 z MLO klient utrzymuje równoczesne połączenie 5 GHz i 6 GHz z tym samym AP — maskując chwilowe zakłócenia bez przełączania L2, podczas gdy AirMatch automatycznie rozdziela `bss-color` między sąsiednie komórki.'
      ],
      cliTitles: [
        'Włączenie 802.11k/r/v, ClientMatch i weryfikacja AirMatch'
      ],
      comparisonTable: {
        title: 'Starszy ARM vs AirMatch (AOS-8 MCR / AOS-10 Central)',
        headers: ['Cecha', 'Starszy ARM', 'AirMatch (AOS-8 MCR & AOS-10 Central)'],
        rows: [
          ['Zasięg widzenia RF', 'Wyłącznie lokalnie (AP i bezpośredni sąsiedzi)', 'Globalna macierz RF całego kampusu/lokalizacji'],
          ['Harmonogram optymalizacji', 'Ciągłe zmiany reaktywne', 'Planowany solver co 24h + natychmiastowa reakcja na DFS/zakłócenia'],
          ['Ryzyko oscylacji kanałów', 'Wysokie (efekt fali między piętrami)', 'Minimalne — rozwiązuje cały graf jednocześnie'],
          ['Wyłączanie zbędnych radiów 2.4 GHz', 'Jedynie redukcja mocy', 'Inteligentne przełączanie nadmiarowych 2.4 GHz na Monitor lub Dual-5/6 GHz'],
          ['Dobór szerokości kanałów', 'Statycznie skonfigurowana szerokość', 'Dynamiczny przydział 20/40/80 MHz zależnie od gęstości RF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Połączenia VoIP/Teams zrywają na 1–2 sekundy przy przechodzeniu między punktami dostępowymi',
          causes: [
            'Wyłączone 802.11r (FT) lub OKC wymusza pełny handshake 802.1X EAP-TLS z ClearPass przy każdym przejściu.',
            'Wyłączone 802.11k zmusza klienta do powolnego skanowania wszystkich kanałów DFS.',
            'Zbyt duża moc TX punktu AP utrzymuje klienta do RSSI poniżej -80 dBm.'
          ],
          resolution: [
            'Sprawdź, czy w profilu SSID włączono `dot11k`, `dot11v`, `dot11r` i `okc`.',
            'Zweryfikuj logi roamingu w Central Live Events lub `show ap debug client-table` (powinna być widoczna wymiana `FT` zamiast pełnego `EAP`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj 802.11k, 802.11r i 802.11v w jednym zwięzłym wyjaśnieniu technicznym.',
          a: '802.11k informuje klienta GDZIE szukać (lista kanałów sąsiadów skracająca skanowanie); 802.11r przyspiesza JAK się uwierzytelnić (Fast BSS Transition wstępnie przygotowuje klucze bez pełnego 802.1X); a 802.11v wskazuje KIEDY i DOKĄD przejść (ramki BTM od AP/ClientMatch sterujące przyklejonymi klientami).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Aruba zastąpiła ARM przez AirMatch?',
          a: 'ARM podejmuje lokalne, reaktywne decyzje na pojedynczych AP, co w ciągu dnia pracy wywołuje kaskadowe przeskoki kanałów w całym budynku. AirMatch zbiera globalną telemetrię sąsiedztwa i raz na 24 godziny wylicza stabilny plan dla całego kampusu, reagując natychmiastowo jedynie na zdarzenia radarowe/DFS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Szybki roaming i wykonanie AirMatch (na bazie CAM-1 Lab 8)',
        objectives: [
          'Włączyć 802.11k/r/v na testowym SSID 802.1X i zarejestrować przebieg roamingu.',
          'Sprawdzić telemetrię AirMatch i ręcznie uruchomić cykl optymalizacji.'
        ],
        steps: [
          'Włącz `dot11k`, `dot11r`, `dot11v` w profilu testowego WLAN SSID.',
          'Zweryfikuj raportowanie AMON/telemetrii i wykonaj `show airmatch debug reporting-radios`.',
          'Przejdź z klientem między dwoma AP i potwierdź szybki roaming `FT-802.1X` oraz logi ClientMatch BTM.'
        ]
      }
    },

    'wireless-security-pef-dpi-cpsec': {
      title: 'WPA2/WPA3-Enterprise, OWE, User Roles, PEF Firewall, DPI AppRF i CPSec',
      overview: 'Bezpieczeństwo bezprzewodowe Aruba sięga znacznie dalej niż szyfrowanie L2 WPA2/WPA3. Każda sesja bezprzewodowa (oraz przewodowa w UBT) otrzymuje User Role egzekwowaną przez Policy Enforcement Firewall (PEF) — stanową zaporę L4–L7 wbudowaną w ścieżkę danych bram i AP — połączoną z Deep Packet Inspection (AppRF) oraz kryptograficzną ochroną warstwy sterowania CPSec.',
      keyConcepts: [
        {
          term: 'WPA3-Enterprise i WPA3-SAE vs WPA2',
          detail: 'WPA3-Enterprise wymusza PMF (802.11w) blokujący podszywanie się pod ramki deauth i oferuje 192-bitowy pakiet CNSA. WPA3-Personal zastępuje PSK protokołem SAE (Dragonfly), odpornym na ataki słownikowe offline.'
        },
        {
          term: 'Enhanced Open (OWE - RFC 8110)',
          detail: 'Zapewnia nieuwierzytelnione oportunistyczne szyfrowanie Diffie-Hellman w otwartych sieciach gościnnych — chroniąc ruch przed pasywnym podsłuchem w eterze. Obowiązkowy dla sieci otwartych w paśmie 6 GHz.'
        },
        {
          term: 'PEF (Policy Enforcement Firewall) i User Roles',
          detail: 'Zapora stanowa analizująca reguły od góry do dołu dla każdej User Role (`logon` -> `authenticated` -> rola z ClearPass). Korzysta z NetDestinations (aliasów IP/FQDN) i list ACL z niejawnym `deny any` na końcu.'
        },
        {
          term: 'DPI (Deep Packet Inspection) / AppRF',
          detail: 'Wbudowany klasyfikator ponad 3 000 aplikacji (Teams, YouTube, BitTorrent, SMB) niezależny od numeru portu, pozwalający na precyzyjne blokowanie, znakowanie QoS DSCP lub limity pasma.'
        },
        {
          term: 'CPSec (Control Plane Security)',
          detail: 'Automatycznie dostarcza certyfikaty X.509 do Campus AP i zamyka cały ruch kontrolny PAPI między AP a Controller/Gateway w tunelach IKEv2/IPsec z kontrolą listy `ap-whitelist`.'
        }
      ],
      architectureDetails: [
        'Kolejność wyliczania roli (Role Derivation): Po asocjacji klient trafia do `initial-role` (zwykle `logon`). Po uwierzytelnieniu rola wynika z priorytetów: (1) VSA `Aruba-User-Role` z ClearPass, (2) User Derivation Rules (UDR po MAC/DHCP), lub (3) rola domyślna w profilu AAA.',
        'Logika oceny PEF: Reguły w `user-role` przetwarzane są ściśle od góry do dołu. Zawsze umieszczaj `common-policy` oraz szczegółowe blokady `app` PRZED ogólnymi regułami `any any permit`.',
        'Wymogi bezpieczeństwa 6 GHz: Wi-Fi Alliance bezwzględnie zabrania WEP, TKIP, WPA2-PSK i nieszyfrowanych sieci Open na 6 GHz — dozwolone są wyłącznie WPA3-SAE, WPA3-Enterprise oraz Enhanced Open (OWE).'
      ],
      cliTitles: [
        'Konfiguracja PEF NetDestination, polityki DPI AppRF i User Role'
      ],
      troubleshooting: [
        {
          symptom: 'Uwierzytelniony pracownik otrzymuje adres IP z DHCP, ale nie ma dostępu do internetu ani zasobów wewnętrznych',
          causes: [
            'Użytkownik pozostał w roli `logon` zamiast `EMPLOYEE-CORP` przez błąd VSA ClearPass lub literówkę w nazwie roli.',
            'Lista ACL wewnątrz roli trafiła na wcześniejsze `deny` lub silnik DPI zablokował legalny ruch.'
          ],
          resolution: [
            'Sprawdź `show user-table ip <client-ip>`, aby zweryfikować przypisaną rolę i metodę auth.',
            'Uruchom `show datapath session table <client-ip>` i poszukaj flag `D` (Deny), wskazujących regułę odrzucającą ruch.'
          ]
        },
        {
          symptom: 'AP nie może nawiązać połączenia po włączeniu CPSec na Mobility Controller/Gateway',
          causes: [
            'Rozjechany czas systemowy (brak NTP) powoduje odrzucenie certyfikatu X.509 punktu AP.',
            'Wyłączone auto-provisionowanie certyfikatów i brak MAC-adresu AP w `whitelist-db cpsec`.'
          ],
          resolution: [
            'Sprawdź `show clock` oraz synchronizację NTP na kontrolerach/bramach.',
            'Zweryfikuj `show whitelist-db cpsec` oraz `show crypto isakmp sa` pod kątem błędów tunelu IPsec.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nie można rozgłaszać zwykłego nieszyfrowanego Open Guest SSID ani WPA2-PSK w paśmie 6 GHz?',
          a: 'Specyfikacja 6 GHz zabrania przestarzałych szyfrów i niezaszyfrowanych ramek. Sieci otwarte dla gości na 6 GHz muszą używać Enhanced Open (OWE), sieci z hasłem — WPA3-SAE, a korporacyjne — WPA3-Enterprise z obowiązkowym PMF (802.11w).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między słowem kluczowym `any` a `user` w regule ACL zapory Aruba PEF?',
          a: 'Słowo `user` dynamicznie podstawia adres IP konkretnej sesji klienta przypisanej do danej roli, podczas gdy `any` pasuje do każdego IP. Stosowanie `user` chroni przed podszywaniem się pod IP i gwarantuje dokładne wiązanie reguły z sesją.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Stanowa zapora PEF z DPI oraz weryfikacją CPSec (CAM-1 Lab 5 i 7)',
        objectives: [
          'Skonfigurować alias NetDestination, politykę blokowania DPI AppRF oraz uporządkowaną User Role.',
          'Zweryfikować ochronę tunelu CPSec i zbadać odrzucone sesje w tabeli datapath.'
        ],
        steps: [
          'Włącz `firewall dpi`, utwórz `CORP-INTERNAL-NETS` i politykę `BLOCK-STREAMING-DPI`.',
          'Podepnij ją przed `EMPLOYEE-BASE-ACL` w `user-role EMPLOYEE-CORP`.',
          'Uwierzytelnij klienta, sprawdź `show user-table`, spróbuj otworzyć YouTube i zweryfikuj liczniki `show rights` oraz flagi `D` w `show datapath session table`.'
        ]
      }
    },

    'wireless-tshoot-aos10-migration': {
      title: 'Diagnostyka Offline AP, słabej wydajności Wi-Fi i migracja brownfield z AOS-8 do AOS-10/Central',
      overview: 'Starszych inżynierów ocenia się po szybkości lokalizacji przyczyny offline AP lub degradacji piętra — oraz po tym, jak czysto przeprowadzają migrację działającego kampusu z AOS-8 do AOS-10 / Aruba Central bez przerywania 802.1X, portali gościnnych i roamingu.',
      keyConcepts: [
        {
          term: '6-warstwowy lejek diagnostyczny Offline AP',
          detail: 'Systematyczna kontrola bez zgadywania: (1) PoE/L1 (budżet 802.3at/bt i LLDP-MED), (2) VLAN/DHCP (IP/GW + Option 43/60 dla AOS-8), (3) DNS/NTP (rozwiązywanie chmury i poprawny czas dla TLS/CPSec), (4) Porty firewalla (TCP 443 Central / UDP 4500+8211 AOS-8), (5) CPSec/Whitelist oraz (6) Licencjonowanie/subskrypcja.'
        },
        {
          term: 'Pułapki negocjacji PoE (Wi-Fi 6E/7)',
          detail: 'AP-655 oraz AP-735/755 wymagają 802.3bt (Class 5/6) do pełnej pracy wszystkich trzech radiów i drugiego portu, spadając do trybu ograniczonego przy 802.3af lub 802.3at bez LLDP-MED power TLV.'
        },
        {
          term: 'Strategia migracji Brownfield AOS-8 -> AOS-10',
          detail: 'Unikaj jednoczesnego przełączania 500 AP naraz. Prowadź migrację falami (całymi piętrami/budynkami) na równoległych grupach AOS-8 i AOS-10 z tymi samymi SSID i politykami ClearPass, utrzymując fizyczny podział granic roamingu.'
        },
        {
          term: 'Zgodność sprzętu i licencji',
          detail: 'AOS-10 obsługują nowoczesne AP (wybrane AP-3xx, AP-5xx, AP-6xx, AP-7xx) i bramy 9004/9240/72xx (po konwersji obrazu). Starsze AP-2xx i kontrolery 70xx należy wymienić przed migracją.'
        }
      ],
      architectureDetails: [
        'Dokładne przyczyny Offline AP: (1) AOS-8 CAP nie wstaje przez brak DHCP Option 43/60 (`ArubaAP`) lub DNS `aruba-master`, blokadę UDP 4500/8211 bądź słabe PoE. (2) AOS-10 AP nie wstaje przez blokadę TCP 443 do `device.arubanetworks.com` / `*.central.arubanetworks.com`, brak NTP (rywa TLS handshake!) albo brak przypisanej subskrypcji Aruba Central w HPE GreenLake.',
        'Kolejność analizy wolnego Wi-Fi: (1) Warstwa RF (Channel Utilization >50%, zakłócenia spoza Wi-Fi/radar, asymetria TX), (2) Retransmisje i niski indeks MCS (niski SNR lub ACI), (3) Uplink przewodowy / PoE (błędy kabla, spadek do 100M, ograniczenie IPM), (4) Opóźnienia AAA/RADIUS (>200 ms na ClearPass).',
        '6-etapowy playbook migracji AOS-8 -> AOS-10: Faza 1: Inwentaryzacja sprzętu, ClearPass i subskrypcji GreenLake. Faza 2: Wdrożenie bram AOS-10 Gateways w Central i test ClearPass RadSec/RADIUS. Faza 3: Przeniesienie profili RF, SSID i ról PEF do grup Central (Bridge vs Tunnel). Faza 4: Pilotaż konwersji 1 piętra/oddziału. Faza 5: Fale migracji całymi budynkami bez mieszania AOS-8 i AOS-10 na jednym piętrze. Faza 6: Wygaszenie MCR/AirWave.'
      ],
      cliTitles: [
        'Diagnostyka konsolowa i SSH dla Offline AP oraz wolnego Wi-Fi'
      ],
      troubleshooting: [
        {
          symptom: 'Nowy punkt AOS-10 otrzymuje zasilanie, ale nie pojawia się jako Online w Aruba Central',
          causes: [
            'Numer seryjny AP nie ma przypisanej subskrypcji GreenLake Aruba Central.',
            'Firewall blokuje ruch wychodzący TCP 443 do Aruba Activate (`device.arubanetworks.com`) lub WebSocket Central.',
            'Brak DNS lub NTP w podsieci zarządzania AP.'
          ],
          resolution: [
            'Sprawdź przypisanie aktywnej licencji Foundation/Advanced w HPE GreenLake Devices & Subscriptions.',
            'Zaloguj się po konsoli/SSH na AP i sprawdź `show ap debug cloud-server` oraz komunikację DNS/NTP.',
            'Przepuść UDP 123 (NTP) oraz TCP 443 (HTTPS) do chmury Aruba.'
          ]
        },
        {
          symptom: 'Klient łączy się z Wi-Fi, dostaje IP, lecz doświadcza 30% strat pakietów i częstych rozłączeń',
          causes: [
            'Uszkodzony kabel krosowy zrzuca link Ethernet AP do 100 Mbps lub generuje błędy FCS/CRC.',
            'Przełącznik podaje tylko 802.3af (15.4W), przez co AP włącza tryb oszczędzania IPM i ogranicza radio 6 GHz / strumienie.'
          ],
          resolution: [
            'Sprawdź `show interface <port>` na przełączniku AOS-CX (oczekiwane `1000Mb/s`/`2.5Gb/s`/`5Gb/s` bez błędów CRC).',
            'Zweryfikuj `show power-over-ethernet` na switchu oraz `show ap debug system-status` na AP pod kątem throttlingu IPM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'AP jest Offline w Aruba Central lub Mobility Conductor. Przedstaw dokładną kolejność diagnostyki od L1 do L7.',
          a: '1) L1/PoE: stan linku, prędkość/dupleks, brak błędów CRC i budżet PoE (802.3at/bt z LLDP-MED). 2) L2/L3: VLAN, IP z DHCP, brama, Option 43/60 (AOS-8). 3) Usługi: DNS i precyzyjny NTP (kluczowy dla certyfikatów TLS/CPSec). 4) Firewall: TCP 443 do Central/Activate (AOS-10) lub UDP 4500/8211 do MC (AOS-8). 5) Tożsamość/licencja: whitelist CPSec (AOS-8) lub subskrypcja w GreenLake (AOS-10).',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie jest największe zagrożenie dla roamingu podczas migracji z AOS-8 na AOS-10 i jak go uniknąć?',
          a: 'Mieszanie punktów AOS-8 Campus AP i AOS-10 na tym samym piętrze z tym samym SSID. Ponieważ w AOS-8 control plane jest na MC, a w AOS-10 lokalnie na AP, nie wymieniają one kluczy 802.11r/OKC — co powoduje twarde rozłączenia przy przemieszczaniu. Zawsze migruj całe piętra lub budynki jedną falą.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja usterek Offline AP i lista kontrolna migracji',
        objectives: [
          'Zdiagnozować symulowane błędy DHCP/NTP/Firewall/PoE podczas uruchamiania AP.',
          'Przygotować kompletną listę kontrolną migracji budynku z AOS-8 na AOS-10.'
        ],
        steps: [
          'Zweryfikuj przydział PoE i LLDP-MED poleceniem `show power-over-ethernet`.',
          'Zablokuj tymczasowo UDP 123 (NTP) lub TCP 443 w laboratorium i przeanalizuj błąd TLS w `show ap debug cloud-server`.',
          'Opracuj plan fali przełączenia z podziałem na SSID Bridge vs Tunnel oraz testem gotowości ClearPass/RadSec.'
        ]
      }
    },

    'clearpass-auth-vs-enforcement': {
      title: 'Potok usług ClearPass: Authentication vs Role Mapping i Enforcement Policies/Profiles (DUR)',
      overview: 'ClearPass Policy Manager (CPPM 6.11/6.12) to najbardziej elastyczny wielowendorowy silnik NAC na rynku korporacyjnym. Opanowanie ClearPass wymaga zrozumienia 5-etapowego potoku przetwarzania usług — zwłaszcza ścisłego rozdziału między Authentication (kim jesteś?), Role Mapping (jaki masz kontekst?) a Enforcement (jaką dokładnie politykę sieciową wysyłamy na przełącznik, AP lub firewall?).',
      keyConcepts: [
        {
          term: 'Service Selection Rules',
          detail: 'Uporządkowana od góry lista usług dopasowująca przychodzące żądania RADIUS/TACACS+/WebAuth po atrybutach (`Connection:SSID`, `NAS-IP-Address`, `NAS-Port-Type`). Żądanie obsługuje wyłącznie PIERWSZA pasująca usługa.'
        },
        {
          term: 'Authentication Method & Sources',
          detail: 'Określa JAK weryfikowane są poświadczenia (EAP-TLS, PEAP, PAP, MAC-Auth) oraz GDZIE przechowywane są tożsamości (AD, Microsoft Entra ID przez rozszerzenie/OAuth2, SQL, certyfikaty). Pomyślna autentykacja oznacza wyłącznie poprawne dane — sama z siebie nie nadaje dostępu!'
        },
        {
          term: 'Role Mapping Policy',
          detail: 'Przekształca surowe atrybuty źródeł autoryzacji (`AD:memberOf`, `Endpoint:Device-Category`, `Posture:Healthy`) w czytelne wewnętrzne role ClearPass (`[Employee]`, `[Corp-Device]`, `[IoT-Camera]`).'
        },
        {
          term: 'Enforcement Policy (First-Match vs Evaluate-All)',
          detail: 'Centrum decyzyjne: zestawia role ClearPass, stan urządzenia i porę dnia z uporządkowanymi warunkami, uruchamiając jeden lub więcej Enforcement Profiles (z domyślnym profilem odrzucenia `[Deny Access Profile]`).'
        },
        {
          term: 'Enforcement Profiles i Downloadable User Roles (DUR)',
          detail: 'Akcje zwrotne wysyłane do urządzenia NAD: standardowe atrybuty RADIUS VLAN/Filter-ID, VSA `Aruba-User-Role` lub **Aruba Downloadable User Role (DUR)**, gdzie ClearPass dynamicznie przesyła pełną definicję roli (ACL + VLAN + UBT + QoS) do przełącznika AOS-CX po HTTPS/REST.'
        }
      ],
      architectureDetails: [
        'Przebieg potoku ClearPass krok po kroku: (1) NAD wysyła RADIUS Access-Request -> (2) Service Categorization wybiera pierwszą pasującą usługę -> (3) Authentication sprawdza tożsamość/certyfikat -> (4) Authorization Sources (AD, EndpointsDB, Intune MDM) wzbogacają kontekst -> (5) Role Mapping przypisuje role wewnętrzne -> (6) Enforcement Policy wybiera Enforcement Profile(s) -> (7) RADIUS Access-Accept zwraca wynik.',
        'Evaluate-All vs First-Applicable: Stosuj `First applicable` dla wzajemnie wykluczających się przypisań (VLAN pracownika vs gościa vs kwarantanna). Stosuj `Evaluate all`, gdy chcesz wykonać kilka akcji naraz — np. przypisać profil DUR i jednocześnie wysłać tag User-ID do firewalla Palo Alto przez Syslog/API.',
        'Mechanizm DUR na AOS-CX: ClearPass zwraca w RADIUS Access-Accept jedynie wersjonowany wskaźnik `HPE-User-Role = "EMP_CORP-3011-1"`. Przełącznik AOS-CX sprawdza lokalny cache i w razie braku pobiera definicję roli po HTTPS (TCP 443) za pomocą konta `cppm-dur`.'
      ],
      cliTitles: [
        'Konfiguracja przełącznika AOS-CX dla ClearPass Downloadable User Roles (DUR)'
      ],
      troubleshooting: [
        {
          symptom: 'Użytkownik przechodzi uwierzytelnianie (zielony znacznik w Access Tracker), ale dostaje Deny Access lub błędny VLAN',
          causes: [
            'Żądanie wpadło do innej, wyżej umieszczonej usługi w Service Rules.',
            'Warunek w Role Mapping lub Enforcement Policy ma błędną wielkość liter w `AD:memberOf` i spada do `[Deny Access Profile]`.',
            'Wybrano `First applicable` zamiast `Evaluate all` tam, gdzie miały zadziałać dwa profile.'
          ],
          resolution: [
            'Otwórz **Monitoring -> Live Monitoring -> Access Tracker** i sprawdź `Service Name`, `Computed Attributes`, `Roles` oraz `Enforcement Profiles`.',
            'Upewnij się, że źródło autoryzacji (`AD`) zostało dodane na zakładce Authorization danej usługi, a nie tylko w Authentication.'
          ]
        },
        {
          symptom: 'AOS-CX nie potrafi pobrać Downloadable User Role z ClearPass (`DUR_DOWNLOAD_FAILED`)',
          causes: [
            'Przełącznik nie ma łączności HTTPS TCP 443 z ClearPass lub nie ufa certyfikatowi HTTPS serwera ClearPass.',
            'Błędne dane logowania `cppm-dur` lub błąd składni w trybie tekstowym Advanced DUR.'
          ],
          resolution: [
            'Sprawdź `show port-access role clearpass` oraz `show events -d hpe-port-access` na AOS-CX.',
            'Zaimportuj certyfikat CA HTTPS ClearPass do magazynu zaufania AOS-CX (`crypto pki ta-profile`) i przetestuj najpierw walidowany tryb Standard DUR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij różnicę między Role Mapping Policy a Enforcement Policy w ClearPass.',
          a: 'Role Mapping tłumaczy atrybuty tożsamości i kontekstu (grupy AD, zgodność MDM, typ urządzenia) na abstrakcyjne role wewnętrzne ClearPass (np. `[Corporate-Laptop]`, `[Unhealthy]`). Enforcement Policy analizuje te role i podejmuje ostateczną decyzję sieciową — wybiera Enforcement Profiles nadające VLAN, DUR, tag firewalla lub RADIUS Reject.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak działają Aruba Downloadable User Roles (DUR) i dlaczego przewyższają role statyczne oraz Cisco dACL?',
          a: 'Przy DUR to ClearPass jest jedynym źródłem prawdy: w pakiecie RADIUS Access-Accept przesyłana jest tylko nazwa i wersja roli (`HPE-User-Role`), a przełącznik AOS-CX pobiera pełną definicję po HTTPS i ją buforuje. W odróżnieniu od Cisco dACL (zawierających tylko L3/L4 ACL), DUR pakują w jeden obiekt VLAN, PoE, QoS, strefę tunelu UBT i ACL.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa usługi ClearPass z Role Mapping i egzekwowaniem DUR',
        objectives: [
          'Skonfigurować usługę przewodowego 802.1X z AD + EndpointsDB oraz profilami DUR.',
          'Zweryfikować ewaluację w Access Tracker i buforowanie roli na AOS-CX.'
        ],
        steps: [
          'Utwórz w ClearPass usługę 802.1X Wired dopasowaną do `Radius:IETF:NAS-Port-Type EQUALS Ethernet`.',
          'Skonfiguruj Role Mapping według `Authorization:AD:memberOf` -> `[IT-Admin]` i `[Employee]`.',
          'Utwórz profil Aruba Downloadable Role Enforcement i sprawdź `show port-access role clearpass` na przełączniku.'
        ]
      }
    },

    'clearpass-device-profiling': {
      title: 'Profilowanie urządzeń w ClearPass (DHCP, HTTP, MAC OUI, SNMP) oraz OnGuard Posture',
      overview: 'Nie da się skutecznie egzekwować polityk NAC dla bezgłowych urządzeń IoT (drukarki, telefony IP, kontrolery dostępu, HVAC), jeśli sieć nie potrafi ich rozpoznać. ClearPass Device Profiling zbiera pasywną i aktywną telemetrię sieciową do klasyfikacji urządzeń według Category/Family/Name, a agent OnGuard (lub API MDM takie jak Intune) weryfikuje zgodność systemu operacyjnego.',
      keyConcepts: [
        {
          term: 'DHCP Fingerprinting (IP Helper / Relay)',
          detail: 'Najbardziej niezawodny pasywny sygnał profilowania. Dodanie ClearPass jako zapasowego `ip helper-address` przekazuje kopię pakietów DHCP Discover/Request, umożliwiając analizę **Option 55** (kolejności parametrów) oraz **Option 60** (Vendor Class ID).'
        },
        {
          term: 'MAC OUI i atrybuty RADIUS',
          detail: 'Analiza pierwszych 24 bitów adresu MAC (prefiks producenta IEEE) oraz atrybutów RADIUS `Calling-Station-Id` / `Aruba-Device-Type`. Samodzielnie łatwy do sfałszowania — zawsze łącz z DHCP/HTTP/SNMP!'
        },
        {
          term: 'HTTP User-Agent, mDNS, LLDP i SNMP',
          detail: 'ClearPass zbiera nagłówki HTTP User-Agent (przez portal lub SPAN), odpytywanie SNMP tablic MAC na przełącznikach oraz opisy LLDP-MED wysyłane przez telefony IP i punkty dostępowe.'
        },
        {
          term: 'ClearPass OnGuard (Agent Posture)',
          detail: 'Stały lub jednorazowy agent weryfikujący aktualizacje systemu, działanie antywirusa (CrowdStrike/Defender), szyfrowanie BitLocker oraz zaporę lokalną, przekazujący do ClearPass status (`Healthy` / `Quarantine`).'
        },
        {
          term: 'Zmiana profilu wyzwalająca CoA',
          detail: 'Nieznane urządzenie IoT przy pierwszym MAB otrzymuje ograniczoną rolę pozwalającą na pobranie DHCP. Gdy tylko DHCP Option 55 rozpozna w nim `Printer`, ClearPass natychmiast wysyła **RADIUS CoA**, przenosząc port do właściwej roli drukarek.'
        }
      ],
      architectureDetails: [
        'Dobra praktyka IP Helper: Dodaj `ip helper-address <ClearPass-VIP>` na każdym SVI użytkowników/IoT w rdzeniu VSX obok głównych serwerów DHCP. Przełącznik wysyła kopię ruchu UDP 67 do ClearPass bez jakiegokolwiek obciążenia dla serwerów DHCP.',
        'Zakaz ufania samemu MAC OUI: Napastnik może podrobić MAC kamery na laptopie w 2 sekundy. Zasada produkcyjna: zezwalaj na MAB wyłącznie przy zgodności `Endpoint:Device-Category` ORAZ `Endpoint:Conflict EQUALS false` — jeśli odcisk DHCP wskaże system Windows/Linux na adresie MAC kamery, ClearPass natychmiast wysyła CoA i kieruje port do kwarantanny!',
        'ClearPass Device Insight (CPDI) / Profilowanie AI: Dla zaawansowanych środowisk OT i medycznego IoT w latach 2026–2027 ClearPass integruje się z chmurową analityką ML (CPDI / Central Client Insights).'
      ],
      cliTitles: [
        'Konfiguracja DHCP Relay na rdzeniu AOS-CX VSX dla profilowania ClearPass'
      ],
      troubleshooting: [
        {
          symptom: 'Urządzenia widnieją w ClearPass wyłącznie z adresem MAC — pola OS Family i Device Category pozostają `Unknown`',
          causes: [
            'Na interfejsach SVI rdzenia/dystrybucji brakuje `ip helper-address <ClearPass-VIP>`.',
            'Urządzenia mają statyczne adresy IP i nigdy nie wysyłają pakietów DHCP.',
            'Silnik profilowania ClearPass (`Endpoint Profiler` / `Passive DHCP`) jest wyłączony lub firewall blokuje UDP 67.'
          ],
          resolution: [
            'Zweryfikuj konfigurację `ip helper-address` na SVI oraz potwierdź przez `tcpdump` / ClearPass Packet Capture, że ruch UDP 67 dociera.',
            'Dla statycznych urządzeń IoT włącz aktywne skanowanie SNMP/Nmap lub korzystaj z atrybutów LLDP/CDP w RADIUS Accounting.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak bezpiecznie wdrożyć MAB dla bezgłowych urządzeń IoT, aby nie dało się po prostu podszyć pod MAC drukarki na laptopie?',
          a: 'Należy łączyć wieloczynnikowe profilowanie (DHCP Option 55/60 przez `ip helper-address`, LLDP/CDP, HTTP User-Agent i SNMP) zamiast ufać samemu MAC OUI. W ClearPass trzeba włączyć wykrywanie konfliktów (`Endpoint:Conflict`) i Profile-Change CoA: gdy laptop z podrobionym MAC drukarki wyśle opcje DHCP Windows/Linux, ClearPass wykryje konflikt odcisku i natychmiast odetnie lub odizoluje port przez CoA.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Profilowanie DHCP i MAB odporny na konflikty w ClearPass',
        objectives: [
          'Dodać ClearPass jako dodatkowy `ip helper-address` na SVI AOS-CX.',
          'Zweryfikować klasyfikację DHCP Option 55 w ClearPass Endpoints oraz wywołanie CoA po aktualizacji profilu.'
        ],
        steps: [
          'Skonfiguruj `ip helper-address <CPPM-IP>` na testowym VLAN SVI.',
          'Podłącz urządzenie przez MAB, zaobserwuj rolę początkową, a następnie odnów dzierżawę DHCP.',
          'Sprawdź wypełnienie pól Category/Family/Name oraz automatyczny CoA w `Access Tracker`.'
        ]
      }
    },

    'clearpass-dot1x-eaptls-radsec-coa': {
      title: '802.1X, MAC Auth (MAB), EAP-TLS, RadSec (TCP 2083) i RADIUS CoA',
      overview: 'Produkcyjne wdrożenia 802.1X w latach 2026–2027 zdecydowanie odchodzą od hasłowego PEAP-MSCHAPv2 (którego buforowane poświadczenia SSO NTLMv1/MSCHAPv2 są blokowane przez Windows Credential Guard, obok wycofywania starszego TLS) na rzecz certyfikatowego **EAP-TLS** przesyłanego w szyfrowanym tunelu **RadSec (TCP 2083)** oraz dynamicznego **RADIUS CoA (UDP 3799)** do natychmiastowej kwarantanny i zmiany ról.',
      keyConcepts: [
        {
          term: 'EAP-TLS (Wzajemne uwierzytelnianie certyfikatami)',
          detail: 'Zarówno ClearPass, jak i urządzenie klienckie (certyfikat X.509 wdrożony przez Intune/ADCS/ClearPass Onboard) weryfikują się wzajemnie w trakcie uzgadniania TLS. Odporny na phishing haseł, Credential Guard i rotację haseł AD.'
        },
        {
          term: 'Priorytet i timery 802.1X + MAB',
          detail: 'Na portach przewodowych AOS-CX `auth-precedence dot1x mac-auth` próbuje najpierw 802.1X (~3–9s) i przechodzi na MAB dla drukarek/IoT. Kolejność `mac-auth dot1x` daje natychmiastowy dostęp MAB z automatycznym podniesieniem do 802.1X po nadejściu EAPOL-Start.'
        },
        {
          term: 'RadSec (RADIUS over TLS — RFC 6614)',
          detail: 'Zamyka uwierzytelnianie i rozliczanie RADIUS w stałym dwustronnym tunelu TLS na porcie TCP 2083, eliminując słabe współdzielone sekrety i jawne metadane UDP 1812/1813. Niezbędny dla chmurowego ClearPass (AWS/Azure) i zgodności z PCI-DSS 4.0.'
        },
        {
          term: 'RADIUS CoA (Change of Authorization — RFC 5176)',
          detail: 'Niezapowiedziany pakiet UDP 3799 wysyłany Z ClearPass DO przełącznika/AP/Gateway w celu modyfikacji aktywnej sesji na żywo: `Bounce-Port` (restart portu dla nowego DHCP), `Reauthenticate` lub `Terminate-Session`.'
        }
      ],
      architectureDetails: [
        'Walidacja certyfikatów EAP-TLS w ClearPass 6.12: Nigdy nie wyłączaj autoryzacji w AD/Intune polegając wyłącznie na podpisie CA — w przeciwnym razie skradziony lub wycofany laptop z ważnym certyfikatem przejdzie do sieci! Skonfiguruj OCSP/CRL i porównuj `Certificate:Subject-CN` lub `SAN-URI` (Intune Device ID) z aktywnym rekordem w AD/MDM.',
        'Wzajemny TLS (mTLS) w RadSec: Obie strony (ClearPass i NAD) posiadają certyfikaty podpisane przez zaufane CA. Po zestawieniu połączenia TCP 2083 cała komunikacja RADIUS i CoA bezpiecznie przechodzi nawet przez publiczny internet i NAT.',
        'CoA Port-Bounce vs Reauthenticate: Przy zmianie **VLAN** (np. z rejestracji gości lub kwarantanny do sieci docelowej) MUSISZ wysłać `Bounce-Port` (przewodowo) lub `Disconnect` (Wi-Fi), aby system klienta odnowił DHCP! Przy zmianie wyłącznie ACL/User-Role w tym samym VLAN wystarczy `Reauthenticate`.'
      ],
      cliTitles: [
        'Konfiguracja RadSec (TCP 2083) + CoA (UDP 3799) + portów 802.1X na AOS-CX'
      ],
      troubleshooting: [
        {
          symptom: 'Firmowe laptopy Windows 11 natychmiast przerywają PEAP lub EAP-TLS zanim pakiet dotrze do ClearPass Access Tracker',
          causes: [
            'Na porcie przełącznika brakuje `dot1x authenticator enable` lub w Windows wyłączona jest usługa Wired AutoConfig (`dot3svc`).',
            'Klient odrzuca certyfikat serwera RADIUS ClearPass przez brak głównego CA w Windows Trusted Root lub niezgodny SAN.'
          ],
          resolution: [
            'Sprawdź w `show aaa authentication port-access interface 1/1/x client-status`, czy docierają ramki EAPOL.',
            'Przeanalizuj dziennik Windows Event Viewer (`Microsoft-Windows-Wired-AutoConfig/Operational`), aby odczytać dokładny błąd TLS.'
          ]
        },
        {
          symptom: 'ClearPass wysyła CoA po zalogowaniu w portalu lub zmianie statusu OnGuard, ale klient pozostaje w starej roli',
          causes: [
            'Zapora blokuje UDP 3799 między ClearPass a adresem IP przełącznika/kontrolera.',
            'Na urządzeniu NAD brakuje `radius dyn-authorization client` lub nie zgadza się współdzielony klucz CoA.',
            'Brak `Acct-Session-Id` z powodu wyłączonego RADIUS Accounting na NAD.'
          ],
          resolution: [
            'Włącz RADIUS Accounting (`aaa accounting port-access`), aby ClearPass znał dokładne identyfikatory sesji.',
            'Zweryfikuj statystyki CoA NAK poleceniami `show radius dyn-authorization` (AOS-CX) lub `show aaa rfc-3576-server statistics` (Aruba Gateway).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w latach 2026–2027 rezygnuje się z PEAP-MSCHAPv2 na rzecz EAP-TLS?',
          a: 'PEAP-MSCHAPv2 bazuje na starszych skrótach NT haseł — przy Windows Credential Guard buforowane uwierzytelnianie SSO i maszynowe jest blokowane (wymuszając ręczne monity lub zrywając SSO, a wyłączanie Credential Guard jest niezgodne z hardeningiem), zawodzi dla bezhasłowych kont Entra ID i naraża na ataki Evil-Twin przy braku walidacji certyfikatu serwera. EAP-TLS wykorzystuje wzajemne certyfikaty X.509 (Intune/SCEP/PKI), eliminując hasła i gwarantując kryptograficzną tożsamość.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego RADIUS Accounting jest obowiązkowy dla niezawodnego działania ClearPass CoA?',
          a: 'Aby zbudować poprawny pakiet RFC 5176 CoA, ClearPass musi precyzyjnie wskazać aktywną sesję na przełączniku/bramie poprzez atrybuty `Acct-Session-Id` i `Framed-IP-Address`, które są dostarczane i aktualizowane właśnie przez pakiety RADIUS Accounting Start oraz Interim-Update.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zabezpieczanie 802.1X za pomocą EAP-TLS, RadSec i CoA',
        objectives: [
          'Skonfigurować RadSec (TCP 2083) między AOS-CX/AOS-10 a ClearPass 6.12.',
          'Zweryfikować wzajemne uwierzytelnianie EAP-TLS oraz przetestować CoA port-bounce / rozłączenie sesji.'
        ],
        steps: [
          'Zaimportuj wewnętrzny certyfikat Root/Issuing CA do magazynu zaufania AOS-CX i ClearPass Trust List.',
          'Skonfiguruj `radius-server host <CPPM> tls` oraz `radius dyn-authorization` na AOS-CX.',
          'Uwierzytelnij klienta przez EAP-TLS, sprawdź stan TCP 2083 ESTABLISHED i wywołaj `Disconnect` z Live Monitoring w ClearPass.'
        ]
      }
    },

    'clearpass-tacacs-guest': {
      title: 'Administracja urządzeniami przez TACACS+ oraz ClearPass Guest (L3 Captive Portal)',
      overview: 'Poza 802.1X ClearPass obsługuje dwa kluczowe scenariusze korporacyjne: (1) scentralizowane zarządzanie infrastrukturą sieciową przez TACACS+ (TCP 49) ze szczegółową autoryzacją poleceń CLI i audytem oraz (2) portal gościnny ClearPass Guest L3 Captive Portal z akceptacją sponsora, autorejestracją i mechanizmem MAC Caching.',
      keyConcepts: [
        {
          term: 'TACACS+ vs RADIUS w administracji urządzeniami',
          detail: 'Klasyczny TACACS+ (RFC 8907) działa na TCP 49, zachowuje 12-bajtowy jawny nagłówek, stosuje obfuskację MD5 XOR ciała pakietu (nie pełne szyfrowanie kryptograficzne; chroń w zaufanej sieci/IPsec lub wdrażaj RFC 9887 TACACS+ over TLS 1.3) i rozdziela Authentication, Authorization oraz Accounting — umożliwiając dopuszczanie lub blokowanie pojedynczych poleceń CLI (np. zezwól na `show`, zablokuj `write erase`).'
        },
        {
          term: 'Poziomy uprawnień i grupy TACACS+ w AOS-CX',
          detail: 'Profil ClearPass TACACS+ zwraca `priv-lvl = 15` (grupa `administrators` w AOS-CX) lub `priv-lvl = 1` (`operators`) bądź niestandardowe grupy autoryzacji, zapisując każde wydane polecenie w ClearPass Accounting.'
        },
        {
          term: 'Przepływ ClearPass Guest L3 Captive Portal',
          detail: 'Klient łączy się z gościnnym Open/OWE SSID -> Gateway nadaje rolę wstępną `guest-logon` (wyłącznie DNS, DHCP i HTTPS do ClearPass VIP) -> przekierowanie HTTP kieruje na formularz ClearPass Guest -> po rejestracji ClearPass wysyła RADIUS CoA przenoszący sesję do internetowej roli `guest-authenticated`.'
        },
        {
          term: 'Guest MAC Caching',
          detail: 'Zapobiega konieczności ponownego logowania w portalu po uśpieniu smartfona. Po pierwszym uwierzytelnieniu ClearPass zapisuje znacznik `MAC-Auth Expiry` w bazie Endpoints, dzięki czemu kolejne połączenia omijają portal aż do wygaśnięcia dostępu.'
        }
      ],
      architectureDetails: [
        'Krytyczny wymóg L3 Captive Portal (z CAM-1 Lab 9.2): Profil Captive Portal na bramie Aruba Gateway MUSI używać nazwy FQDN ClearPass Guest z publicznie zaufanym certyfikatem SSL (np. `guest.corp.com` z DigiCert/Let’s Encrypt). Certyfikat samopodpisany blokuje Captive Network Assistant w iOS/Android oraz wywołuje błędy HSTS!',
        'Izolacja roli wstępnej: Rola `guest-logon` powinna zezwalać wyłącznie na UDP 53 (DNS), UDP 67/68 (DHCP), TCP 80/443 do adresu ClearPass Guest VIP i blokować cały ruch wewnętrzny RFC1918 oraz internetowy.',
        'Przeżywalność logowania TACACS+: Zawsze ustawiaj `aaa authentication login default group TACACS_GROUP local`, aby zachować awaryjne konto lokalne na wypadek niedostępności ClearPass.'
      ],
      cliTitles: [
        'Administracja urządzeniem AOS-CX przez TACACS+ i kontrola poleceń',
        'Profil L3 Captive Portal na bramie AOS-8 / AOS-10 (CAM-1 Lab 9.2)'
      ],
      troubleshooting: [
        {
          symptom: 'Gość łączy się z Wi-Fi, ale zamiast okna logowania widzi błąd certyfikatu SSL lub pustą stronę',
          causes: [
            'Certyfikat HTTPS w ClearPass Guest jest samopodpisany lub nie pasuje do FQDN w `login-page`.',
            'Rola `guest-logon` blokuje zapytania DNS lub port TCP 443 do adresu ClearPass VIP.',
            'Przeglądarka używa DoH (DNS-over-HTTPS), omijając przechwytywanie portalu przez bramę.'
          ],
          resolution: [
            'Zainstaluj publicznie zaufany certyfikat TLS zgodny z `guest.corp.com` w ClearPass HTTPS.',
            'Zweryfikuj listy ACL w `guest-logon` i zablokuj zewnętrzne serwery DoH przed uwierzytelnieniem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz krok po kroku przebieg logowania w portalu L3 ClearPass Guest wraz z MAC Caching.',
          a: '1) Klient łączy się z Open/OWE SSID; Gateway wysyła wstępny MAC-Auth, który nie znajduje ważnego MAC Caching i przypisuje rolę `guest-logon`. 2) Klient dostaje DHCP IP i wysyła ruch HTTP; Gateway przekierowuje go na `https://guest.corp.com/...`. 3) Po rejestracji lub akceptacji sponsora ClearPass zapisuje `Endpoints:MAC-Auth Expiry` i wysyła RADIUS CoA. 4) Gateway przełącza klienta na `guest-authenticated`. 5) Przy kolejnych powrotach klient przechodzi od razu przez regułę MAC Caching.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kontrola poleceń TACACS+ oraz portal ClearPass Guest',
        objectives: [
          'Skonfigurować logowanie, autoryzację poleceń i rozliczanie TACACS+ na AOS-CX z ClearPass.',
          'Skonfigurować L3 Captive Portal i prześledzić przejście `guest-logon` -> CoA -> `guest-authenticated`.'
        ],
        steps: [
          'Skonfiguruj TACACS+ na AOS-CX oraz utwórz w ClearPass usługi dla NetOps (`priv-lvl 15`) i Helpdesk (tylko `show`).',
          'Spróbuj uruchomić `configure terminal` jako Helpdesk i sprawdź odmowę oraz wpis audytowy w ClearPass Accounting.',
          'Zweryfikuj przekierowanie `guest-logon` do ClearPass Guest i przejście roli przez CoA w Access Tracker.'
        ]
      }
    },

    'cisco-ise-vs-aruba-clearpass': {
      title: 'Cisco ISE 3.4 vs Aruba ClearPass 6.12: Porównanie dla architektów',
      overview: 'Architekci sieci korporacyjnych często porównują Cisco Identity Services Engine (ISE 3.3/3.4) z HPE Aruba ClearPass Policy Manager (6.11/6.12). Obie platformy realizują 802.1X, MAB, profilowanie, TACACS+ i Guest NAC, jednak różnią się fundamentalnie modelem bazy danych, licencjonowaniem, obsługą środowisk wielowendorowych oraz mechanizmami egzekwowania polityk.',
      keyConcepts: [
        {
          term: 'Wielowendorowe DNA',
          detail: 'ClearPass od podstaw projektowano jako system niezależny od dostawcy (równie sprawnie zarządza Aruba, Cisco IOS-XE, Juniper, Palo Alto, Fortinet i Mist). Cisco ISE najpełniej działa na Catalyst/Meraki (TrustSec SGT/dACL).'
        },
        {
          term: 'Prostota licencjonowania vs pakiety wielopoziomowe',
          detail: 'ClearPass licencjonuje się według liczby jednocześnie aktywnych urządzeń końcowych (Access licenses), gdzie Guest, Profiling, Onboard i TACACS+ są w większości wliczone. Cisco ISE 3.x dzieli funkcje na poziomy Essentials / Advantage / Premier oraz osobne licencje Device Admin.'
        },
        {
          term: 'Struktura polityk (Service Pipeline vs Policy Sets)',
          detail: 'ClearPass rozdziela Services -> Role Mapping -> Enforcement Policies/Profiles (reużywalne obiekty). ISE stosuje Policy Sets -> Authentication Policy -> Authorization Policy.'
        },
        {
          term: 'Dynamiczne egzekwowanie dostępu',
          detail: 'ClearPass wyróżnia się przez Aruba Downloadable User Roles (DUR) i uniwersalne atrybuty RADIUS/CoA; Cisco ISE przez Downloadable ACLs (dACL) oraz tagi Cisco TrustSec SGT (pxGrid).'
        }
      ],
      architectureDetails: [
        'Architektura klastra i HA: ClearPass opiera się na prostej replikacji Publisher / Subscriber (1 Publisher + N Subscribers; każdy węzeł obsługuje RADIUS/TACACS+). Cisco ISE rozdziela wyspecjalizowane role PAN (Policy Admin), MnT (Monitoring) oraz PSN (Policy Service Nodes).',
        'Kiedy wybrać ClearPass: Środowiska heterogeniczne (np. przełączniki Cisco + Wi-Fi Aruba lub pełny stos Aruba AOS-CX + AOS-10), zespoły ceniące błyskawiczną diagnostykę na jednym ekranie (Access Tracker) oraz przewidywalny model licencyjny.',
        'Kiedy wybrać Cisco ISE: Jednolite środowiska Cisco SD-Access / Catalyst 9000 / Firepower głęboko wykorzystujące TrustSec SGT oraz integracje pxGrid.'
      ],
      cliTitles: [
        'Porównanie interoperacyjności: ClearPass autoryzujący Cisco IOS-XE (dACL) vs AOS-CX (DUR)'
      ],
      comparisonTable: {
        title: 'Cisco ISE 3.4 vs HPE Aruba ClearPass 6.12 — Macierz architektoniczna',
        headers: ['Wymiar', 'Cisco ISE 3.3 / 3.4', 'HPE Aruba ClearPass 6.11 / 6.12'],
        rows: [
          ['Model uwierzytelniania i polityk', 'Policy Sets -> AuthC Policy -> AuthZ Policy', 'Service Rules -> Auth Methods -> Role Mapping -> Enforcement Policy (First-match lub Evaluate-All)'],
          ['Autoryzacja / Egzekwowanie', 'VLAN, dACLs, Security Group Tags (SGT / TrustSec), Airespace ACLs', 'VLAN, `Aruba-User-Role`, Downloadable User Roles (DUR po HTTPS), Cisco dACLs, tagi API firewalli'],
          ['Profilowanie urządzeń', 'Probes (RADIUS, DHCP, HTTP, SNMP, Nmap, NetFlow, pxGrid, AI Analytics)', 'Collectors (DHCP IP-Helper, HTTP, MAC OUI, SNMP, LLDP, OnGuard, CPDI ML)'],
          ['TACACS+ Device Admin', 'Wymaga osobnej licencji Device Admin i aktywacji roli', 'Wbudowane w bazową architekturę ClearPass (pełny RBAC na poziomie komend)'],
          ['Portale gościnne', 'Sponsor/Self-Reg Portals (CWA przez PSN)', 'Moduł ClearPass Guest (L3 Captive Portal, Sponsor, Self-Reg, SMS/Email, MAC Caching)'],
          ['802.1X / MAB / RadSec', 'EAP-TLS, TEAP, PEAP, MAB; obsługa RadSec', 'EAP-TLS, TEAP, PEAP, MAB; natywny RadSec Server i RadSec Proxy (TCP 2083)'],
          ['Architektura klastra', 'PAN (Primary/Secondary) + MnT + PSN', 'Publisher + Standby Publisher + Subscribers (ujednolicony model węzłów)'],
          ['Elastyczność wielowendorowa', 'Najlepsza w ekosystemie Cisco; słabsza abstrakcja dla innych dostawców', 'Wzorzec rynkowy dla sieci mieszanych (Cisco + Aruba + Juniper + Fortinet/PAN)'],
          ['Ergonomia diagnostyki', 'RADIUS Live Logs (szczegółowe, kilka zakładek)', 'Access Tracker (natychmiastowy pełny ślad na jednym ekranie: Input -> Computed -> Output)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po migracji z Cisco ISE na ClearPass przełączniki Cisco Catalyst odrzucają autoryzację IBNS 2.0',
          causes: [
            'Profil ClearPass wysyłał atrybuty Aruba VSA zamiast Cisco `Cisco-AVPair` (`ACS:CiscoSecure-Defined-ACL` lub `ip:inacl`).'
          ],
          resolution: [
            'Utwórz dedykowaną usługę lub regułę sprawdzającą `NAD:Vendor EQUALS Cisco` i zwracającą właściwe profile Cisco dACL / `Tunnel-Private-Group-ID`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Firma posiada przełączniki Cisco Catalyst 9300 i sieć Wi-Fi Aruba AOS-10. Czy zarekomendujesz Cisco ISE, czy Aruba ClearPass i dlaczego?',
          a: 'Aruba ClearPass. ClearPass obsługuje Cisco IOS-XE jako platformę pierwszej kategorii (wysyłając Cisco dACL, VLAN i CoA w standardzie IBNS 2.0), a równocześnie natywnie dostarcza Aruba User Roles, DUR i RadSec dla AOS-10 — wraz z wbudowanym TACACS+ bez dodatkowych licencji Device Admin. ISE uwierzytelni punkty Aruba po zwykłym RADIUS, ale traci natywne DUR i przejrzystość Access Tracker.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt wielowendorowego NAC (ClearPass dla AOS-CX i Catalyst 9300)',
        objectives: [
          'Zaprojektować reguły Service Selection rozdzielające adresy NAS-IP AOS-CX i Cisco Catalyst.',
          'Zweryfikować dostarczenie DUR do AOS-CX oraz dACL do IOS-XE z jednego klastra ClearPass.'
        ],
        steps: [
          'Dodaj oba przełączniki w ClearPass Network Devices z poprawnymi tagami producenta (`Aruba` i `Cisco`).',
          'Rozgałęź Enforcement Policy lub utwórz osobne usługi na podstawie `Connection:NAD-Vendor`.',
          'Zweryfikuj wyniki ewaluacji w `Access Tracker` dla obu urządzeń.'
        ]
      }
    },

    'aruba-central-vs-airwave-ops': {
      title: 'AirWave (VisualRF/AMON) vs HPE Aruba Networking Central (AIOps, Firmware Compliance i Live Troubleshooting)',
      overview: 'Widoczność operacyjna infrastruktury Aruba zależy od doboru platformy zarządzania. **AirWave** (z CAM-1 Lab 2 i 10) to klasyczny lokalny NMS dla środowisk AOS-8/Instant/ProCurve wykorzystujący SNMP, AMON i mapy cieplne VisualRF. **HPE Aruba Networking Central** to nowoczesna platforma chmurowa SaaS 2026–2027 (oraz wersja On-Prem/VPC) dla AOS-10, przełączników AOS-CX i bram Gateways ze strumieniową telemetrią, AIOps, kontrolą zgodności firmware i diagnostyką na żywo.',
      keyConcepts: [
        {
          term: 'AMON vs telemetria strumieniowa (Streaming Telemetry)',
          detail: 'W AOS-8 kontrolery wysyłają binarne statystyki klientów/RF/AppRF w czasie rzeczywistym po UDP 8211 (AMON) do AirWave i MCR, unikając powolnego odpytywania SNMP. W AOS-10/AOS-CX urządzenia przesyłają dane przez gRPC/WebSocket w TLS TCP 443 prosto do Aruba Central.'
        },
        {
          term: 'VisualRF vs plany pięter Aruba Central',
          detail: 'AirWave VisualRF generuje mapy RF 2D/3D, lokalizację klientów i triangulację obcych AP. W Central interaktywne plany pięter ze śladami klientów i podpowiedziami AI są wbudowane bezpośrednio w widok topologii lokalizacji.'
        },
        {
          term: 'Aruba Central AIOps (AI Insights i Peer Benchmarks)',
          detail: 'Uczenie maszynowe analizuje miliony zarządzanych urządzeń i automatycznie wskazuje przyczyny źródłowe problemów (np. timeouty DHCP w VLAN 20 w Oddziale B czy skoki poboru PoE), porównując metryki z podobnymi sieciami.'
        },
        {
          term: 'Firmware Compliance i harmonogramy aktualizacji',
          detail: 'Central egzekwuje zatwierdzone wersje oprogramowania dla grup i typów sprzętu (`AOS-10 AP`, `AOS-CX 6300`, `Gateway`), obsługuje rozłożone okna serwisowe i integruje się z bezprzerwowym VSX Live Upgrade.'
        },
        {
          term: 'Narzędzia Live Troubleshooting w Central',
          detail: 'Pozwalają inżynierom NOC uruchamiać przechwytywanie pakietów na żywo (`pcap` w przeglądarce), otwierać Remote Console CLI do AP/switchy, wykonywać testy kabli TDR oraz śledzić oś czasu logowania klienta (802.11 + RADIUS + DHCP + DNS) bez VPN/SSH.'
        }
      ],
      architectureDetails: [
        'Gdzie AirWave nadal występuje w latach 2026–2027: Ściśle izolowane (air-gapped) sieci obronne, rządowe lub przemysłowe działające na AOS-8 bez dostępu do chmury GreenLake — choć dla dużych środowisk odciętych od internetu dostępny jest także HPE Aruba Networking Central On-Premises.',
        'Tryby konfiguracji przełączników w Central (UI Groups vs Template Groups): UI Groups oferują formularze graficzne, natomiast Template Groups dają szablony CLI ze zmiennymi CSV (`%hostname%`, `%vsx_peer_ip%`) dla ustandaryzowanych par VSX (a New Central ujednolica zarządzanie hierarchiczne obu podejść).',
        'Integracja ITSM przez Webhooks: Central wysyła alerty przez Webhooks i REST API bezpośrednio do ServiceNow, PagerDuty, Slacka lub Microsoft Teams zamiast przestarzałych burz pułapek SNMP.'
      ],
      cliTitles: [
        'Weryfikacja AMON do AirWave (AOS-8) oraz łączności Aruba Central w AOS-CX 10.15'
      ],
      comparisonTable: {
        title: 'Aruba AirWave vs HPE Aruba Networking Central (2026–2027)',
        headers: ['Funkcja', 'Aruba AirWave (Lokalny NMS)', 'HPE Aruba Networking Central (Chmura / On-Prem)'],
        rows: [
          ['Główne systemy docelowe', 'AOS-8 (MCR/MC), starsze Instant (IAP), AOS-Switch, inne SNMP', 'AOS-10 (AP i Gateways), przełączniki AOS-CX, SD-Branch (oraz monitoring AOS-8)'],
          ['Protokół telemetrii', 'Odpytywanie SNMPv2c/v3 + AMON (UDP 8211) + Syslog', 'Stały TLS WebSocket + strumieniowanie gRPC (TCP 443)'],
          ['Zarządzanie konfiguracją', 'Częściowe (szablony / IGC; głównie monitoring)', 'Pełne chmurowe źródło prawdy (UI Groups, Templates, Multi-Edit)'],
          ['Mapy RF i wykrywanie Rogue AP', 'VisualRF (dojrzała triangulacja obcych AP)', 'Wbudowany Floorplan Manager + AI RF Insights oraz Rogue/WIDS'],
          ['AIOps i analityka anomalii', 'Proste alerty progowe i wykresy historyczne', 'Pełne ML AI Insights (analiza DHCP/DNS/RADIUS, Client Health, benchmarki)'],
          ['Cykl życia firmware', 'Ręczne lub zaplanowane wysyłanie obrazów', 'Grupowe polityki Firmware Compliance + automatyczne okna serwisowe'],
          ['Diagnostyka na żywo', 'Wykresy historyczne i odnośniki do kontrolera', 'Live Client Waterfall, Remote Console, chmurowy PCAP, test kabli TDR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik AOS-CX ma status `Not Connected` w Aruba Central mimo dostępu do internetu',
          causes: [
            'Demon `aruba-central` wskazuje błędny VRF (`default` vs `mgmt`) lub w tym VRF brakuje konfiguracji DNS.',
            'Rozbieżność czasu NTP (>5 minut) przerywa walidację TLS do Central.',
            'Numer seryjny przełącznika nie ma aktywnej subskrypcji Switch Foundation/Advanced w GreenLake.'
          ],
          resolution: [
            'Uruchom `show aruba-central`, aby sprawdzić `Connection Status`, `Central Location` i dokładny powód błędu.',
            'Skonfiguruj `ip dns server-address` oraz `ntp server` w odpowiednim VRF i zweryfikuj przypisanie subskrypcji w GreenLake.'
          ]
        },
        {
          symptom: 'AirWave widzi kontrolery AOS-8 jako Up, ale liczba klientów i mapy VisualRF są puste (przypadek CAM-1 Lab 2/10)',
          causes: [
            'Na kontrolerze brakuje `mgmt-server type amp` (AMON) lub firewall blokuje UDP 8211 między kontrolerem a AirWave.',
            'SNMPv3 działa poprawnie, lecz w profilu AMP wyłączono flagi `stats`, `mon` lub `rf`.'
          ],
          resolution: [
            'Sprawdź `show mgmt-server` na MCR/MC, aby w profilu AMP włączone były `stats` i `location`.',
            'Przepuść UDP 8211 między kontrolerami a AirWave i zweryfikuj przyrost liczników w `show amon counters`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AMON (w AOS-8/AirWave) lub strumieniowy WebSocket/gRPC (w Central) są znacznie lepsze od klasycznego odpytywania SNMP w monitoringu Wi-Fi?',
          a: 'Odpytywanie SNMP co 5 minut gubi krótkie 15-sekundowe problemy roamingu, skoki błędów autoryzacji i chwilowe nasycenie kanałów, a odpytywanie ogromnych tablic klientów przeciąża CPU kontrolera. AMON (UDP 8211) i telemetria strumieniowa Central natychmiast raportują zdarzenia w czasie rzeczywistym.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak Aruba Central AIOps pomaga starszemu inżynierowi rozwiązać zgłoszenie "W budynku 3 nie działa Wi-Fi" w 2 minuty?',
          a: 'Zamiast ręcznego logowania SSH na 40 punktów AP i ClearPass, Central AI Insights od razu wskazuje zawodzący etap — na przykład pokazując, że asocjacja 802.11 i RADIUS w ClearPass przechodzą w 40 ms, a 68% awarii to timeouty DHCP w VLAN 120 w Budynku 3 — błyskawicznie wskazując wyczerpaną pulę DHCP lub brak `ip helper-address`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnozowanie problemów logowania klientów przez Aruba Central Live Tools i AirWave AMON',
        objectives: [
          'Zweryfikować status telemetrii `show aruba-central` w AOS-CX oraz AOS-10.',
          'Prześledzić błędnego klienta na osi Association -> 802.1X/RADIUS -> DHCP -> DNS w Aruba Central.'
        ],
        steps: [
          'Sprawdź `show aruba-central` na przełączniku AOS-CX i potwierdź stan `Connected`.',
          'W Aruba Central wejdź w Clients, wybierz klienta testowego i przeanalizuj oś czasu Live Events oraz wykresy SNR/MCS.',
          'Uruchom Live Packet Capture (PCAP) na radiu AP lub porcie uplinkowym bezpośrednio z narzędzi Aruba Central.'
        ]
      }
    }
  }
};
