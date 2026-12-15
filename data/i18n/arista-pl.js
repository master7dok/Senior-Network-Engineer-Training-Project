/**
 * Arista Networks — Polish (pl) Localization Overlay
 * Preserves all CLI commands, syntax, and technical acronyms in English.
 */
window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.pl.vendors['arista'] = {
  tagline: 'Architektura EOS 4.32/4.33 Sysdb, MLAG i VARP, EVPN-VXLAN, CloudVision Studios oraz AVD',
  versionFocus: 'Arista EOS 4.32 / 4.33 · CloudVision (CVP / CVaaS) · TerminAttr gNMI · Arista AVD (2026–2027)',
  categories: {
    'arista-eos-architecture': {
      name: 'Architektura Arista EOS i doskonałość operacyjna',
      summary: 'Architektura state-driven Sysdb publish/subscribe, niemodyfikowane jądro Linux, pojedynczy obraz binarny, atomowe aktualizacje oraz Config Sessions.'
    },
    'arista-dc-mlag-varp': {
      name: 'Data Center Leaf-Spine i MLAG / VARP',
      summary: 'Wysoko dostępny dual-homing z Arista MLAG, Peer-Link, pozapasmowym Heartbeat, Reload-Delay oraz bramami active-active VARP.'
    },
    'arista-evpn-vxlan-ebgp': {
      name: 'EVPN-VXLAN i fabryki eBGP Leaf-Spine',
      summary: 'Underlay eBGP leaf-spine wg RFC 7938, BGP Unnumbered (RFC 5549), typy tras EVPN 2/3/5 oraz Symmetric IRB z L3VNI.'
    },
    'arista-cloudvision-telemetry': {
      name: 'CloudVision (CVP / CVaaS) i telemetria',
      summary: 'Oparte na intencjach CloudVision Studios, Change Control, audyt zgodności oraz strumieniowanie stanu Sysdb w czasie rzeczywistym przez TerminAttr gNMI.'
    },
    'arista-automation-troubleshooting': {
      name: 'Automatyzacja (eAPI / AVD) i zaawansowana diagnostyka',
      summary: 'Programowalne JSON-RPC eAPI, Infrastructure-as-Code z Arista AVD / ANTA oraz precyzyjna diagnostyka CLI/tcpdump.'
    }
  },
  subcategories: {
    'eos-sysdb-linux-kernel': {
      name: 'Sysdb, Single Binary i natywny dostęp do Linuksa',
      summary: 'Zrozum, dlaczego EOS oddziela stan procesów od wykonywania agentów i udostępnia niemodyfikowane narzędzia linuksowe.'
    },
    'arista-mlag-architecture': {
      name: 'Architektura MLAG i zapobieganie Split-Brain',
      summary: 'Konfiguruj odporne domeny MLAG z deterministycznym reload-delay i detekcją dual-primary.'
    },
    'arista-ebgp-underlay-unnumbered': {
      name: 'eBGP Underlay wg RFC 7938 i BGP Unnumbered (RFC 5549)',
      summary: 'Buduj skalowalne fabryki IP leaf-spine bez adresacji /30 z wykorzystaniem eBGP i wykrywania sąsiadów przez IPv6 link-local.'
    },
    'arista-evpn-vxlan-symmetric-irb': {
      name: 'Typy tras EVPN 2/3/5 i Symmetric IRB',
      summary: 'Wdrażaj wielodostępne warstwy overlay VXLAN z trasami Type-2 MAC/IP, Type-3 IMET, Type-5 oraz L3VNI Symmetric IRB.'
    },
    'cvp-studios-terminattr': {
      name: 'CloudVision Studios, Change Control i TerminAttr',
      summary: 'Zarządzaj intencjami fabricu, automatycznym compliance oraz ciągłą telemetrią strumieniową Sysdb.'
    },
    'arista-eapi-avd': {
      name: 'eAPI JSON-RPC i Arista AVD (Ansible Validated Designs)',
      summary: 'Automatyzuj projektowanie fabriców, generowanie konfiguracji, wdrażanie oraz walidację za pomocą AVD i ANTA.'
    },
    'arista-cli-packet-troubleshooting': {
      name: 'EOS CLI, tcpdump, diagnostyka EVPN i MLAG',
      summary: 'Błyskawicznie lokalizuj anomalie przekazywania, enkapsulacji i control plane na działających przełącznikach Arista.'
    }
  },
  topics: {
    'eos-sysdb-single-binary': {
      title: 'Architektura State-Driven Sysdb, Single Binary i dostęp do jądra Linux',
      overview: 'Arista EOS (Extensible Operating System) bazuje na niemodyfikowanym jądrze Linux, gdzie każda funkcja przełącznika — BGP, MLAG, LLDP, sterownik ASIC (`Sand`/`Broadcom`/`Jericho`), CLI (`FastCli`) i telemetria (`TerminAttr`) — działa jako izolowany proces przestrzeni użytkownika komunikujący się asynchronicznie przez **Sysdb**, czyli bazę stanu publish/subscribe w pamięci RAM. Ten sam pojedynczy obraz binarny (`EOS.swi`) obsługuje platformy od kampusowych 1G po spine 800G.',
      keyConcepts: [
        {
          term: 'Sysdb (baza danych stanu Publish/Subscribe)',
          detail: 'Agenci nigdy nie komunikują się kruchymi wywołaniami IPC bezpośrednio między sobą. Zamiast tego zapisują stan docelowy/operacyjny w Sysdb i subskrybują interesujące je ścieżki. Jeśli `Bgp` lub `Mlag` ulegnie awarii albo restartowi, Sysdb zachowuje ostatni stan RIB/FIB w pamięci, a zrestartowany agent płynnie się resynchronizuje.'
        },
        {
          term: 'Single Binary Image (EOS.swi) i rozszerzenia',
          detail: 'Jeden zunifikowany obraz `.swi` działa na seriach Arista 7050X, 7060X, 7280R, 7500R oraz 720XP (64-bitowy EOS64 jest standardem w gałęziach 4.32/4.33). Dodatkowe pakiety RPM/SWIX (np. TerminAttr lub własne skrypty Python) instaluje się przez `extension`.'
        },
        {
          term: 'Niemodyfikowane jądro Linux i natywny Bash',
          detail: 'Wejście do `bash` daje pełny dostęp do narzędzi Linuksa: `ip netns`, `tcpdump`, `ss`, `top`, `python3` oraz kontenerów Docker natywnie na przełączniku bez ukrywania przestrzeni sieciowych (każdy VRF w EOS odpowiada bezpośrednio przestrzeni `network namespace` Linuksa!).'
        },
        {
          term: 'Wieloagentowy model routingu (`service routing protocols model multi-agent`)',
          detail: 'Starsze EOS korzystało z pojedynczego procesu `Rib` (`ribd`); współczesne wdrożenia EVPN-VXLAN i dużego BGP MUSZĄ mieć włączone `service routing protocols model multi-agent`, co uruchamia dedykowane procesy `Bgp`, `Ospf`, `Isis` i `Arp` dla pełnego skalowania wielordzeniowego.'
        }
      ],
      architectureDetails: [
        'Ponieważ VRF-y EOS odwzorowują się bezpośrednio na linuksowe przestrzenie sieciowe (`ns-<VRF>`), narzędzia takie jak `sudo ip netns exec ns-PROD ping ...` czy `tcpdump` można uruchamiać wewnątrz dowolnego VRF tenanta bezpośrednio z `bash`.',
        'Izolacja pamięci i procesów sprawia, że błąd w agencie SNMP czy LLDP nie powoduje restartu przełącznika ani przerwy w ruchu ASIC; `ProcMgr` automatycznie podnosi uszkodzony proces w milisekundy.'
      ],
      cliTitles: [
        'Inspekcja agentów Sysdb, trybu Multi-Agent i przestrzeni nazw VRF'
      ],
      troubleshooting: [
        {
          symptom: '`router bgp` odrzuca polecenia `address-family evpn` na świeżo wdrożonym leafie',
          causes: [
            'Przełącznik nadal pracuje w domyślnym starszym modelu jednowątkowym `ribd` zamiast `multi-agent`.'
          ],
          resolution: [
            'Skonfiguruj `service routing protocols model multi-agent`, zapisz konfigurację (`write memory`) i przeładuj przełącznik (`reload now`) podczas wdrożenia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Arista Sysdb chroni przekazywanie pakietów w data plane podczas awarii agenta control plane takiego jak `Bgp` lub `Mlag`?',
          a: 'Sysdb oddziela pamięć procesu od stanu systemu. Stan control plane i programowania sprzętu rezyduje w Sysdb zamiast wyłącznie na stercie pojedynczego agenta. Gdy agent zawiedzie, `ProcMgr` natychmiast go restartuje, podczas gdy układ ASIC kontynuuje przekazywanie w oparciu o zachowane tablice FIB/MAC; po starcie agent odczytuje aktualny stan z Sysdb i płynnie go uzgadnia.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego opcja `service routing protocols model multi-agent` jest wymagana w środowiskach Arista EVPN-VXLAN?',
          a: 'Starszy monolityczny proces `ribd` nie obsługuje rodziny adresów BGP EVPN ani nowoczesnej wielordzeniowej izolacji protokołów routingu. Przełączenie na `multi-agent` uruchamia oddzielne procesy `Bgp`, `Isis`, `Ospf` i `Rib` nad Sysdb, umożliwiając sygnalizację EVPN Type-2/3/5 i szybszą konwergencję.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Eksploracja EOS Sysdb, ProcMgr oraz przestrzeni sieciowych Linuksa',
        objectives: ['Sprawdzić stan trybu `multi-agent`', 'Prześledzić mapowanie VRF do Linux namespace w `bash`'],
        steps: [
          'Zweryfikuj przez `show ip route summary`, że widnieje `Operating mode: multi-agent`.',
          'Utwórz testowy VRF `VRF-LAB`, wejdź do `bash` i wykonaj `ip netns list`, aby zaobserwować `ns-VRF-LAB`.',
          'Przejrzyj `/var/log/agents/`, aby zobaczyć osobne logi poszczególnych agentów.'
        ]
      }
    },
    'eos-atomic-upgrades-config-sessions': {
      title: 'Config Sessions, Commit Timers, Rollback i atomowe aktualizacje (SSU)',
      overview: 'EOS dorównuje bezpieczeństwu operacyjnemu Junos za sprawą **Config Sessions** (`configure session`), pozwalając przygotować złożone zmiany ACL/BGP, obejrzeć różnice diff, wdrożyć je z zegarem automatycznego wycofania `commit timer` lub wykonać atomową podmianę `configure replace`. Do aktualizacji systemu służy Smart System Upgrade (SSU) minimalizujący przerwy w ruchu.',
      keyConcepts: [
        {
          term: 'Config Sessions oraz `commit timer`',
          detail: '`configure session <name>` izoluje edytowane zmiany od `running-config`. `show session-config diffs` pokazuje dokładny podgląd różnic, a `commit timer 00:05:00` aktywuje sesję z automatycznym wycofaniem, jeśli nie zostanie potwierdzona przez `configure session <name> commit` przed upływem czasu.'
        },
        {
          term: 'Atomowy `configure replace`',
          detail: 'Podmienia `running-config` na docelowy plik (`flash:golden.cfg`), wyliczając minimalną deltę i aplikując ją atomowo bez zbędnego flappowania interfejsów.'
        },
        {
          term: 'Smart System Upgrade (SSU) i Hitless Reload',
          detail: 'Zachowuje sprzętowe tablice przekazywania ASIC podczas aktualizacji lub płynnie odprowadza ruch MLAG/BGP (profile `bgp maintenance`) przed restartem jednego leafa z pary MLAG bądź ESI-LAG.'
        }
      ],
      architectureDetails: [
        'EOS Maintenance Mode (profile `maintenance`) automatyzuje łagodne wygaszenie sesji BGP (`GSHUT` community `65535:0`), podniesienie kosztu IGP i sekwencyjne opuszczenie portów, by ruch przeniósł się bezstratnie na bliźniaczy leaf przed SSU/restartem.'
      ],
      cliTitles: [
        'Bezpieczny przebieg EOS Config Session z automatycznym timerem wycofania'
      ],
      troubleshooting: [
        {
          symptom: 'Zatwierdzenie config session kończy się błędem walidacji po niedokończonej edycji',
          causes: [
            'Pozostała niezamknięta sesja konfiguracyjna po wcześniejszym zerwanym połączeniu SSH.'
          ],
          resolution: [
            'Sprawdź otwarte sesje komendą `show configuration sessions` i usuń zaległe przez `configure session <name> abort`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak zabezpieczyć się przed przypadkowym odcięciem dostępu do zdalnego przełącznika Arista podczas modyfikacji list ACL zarządzania lub filtrów BGP?',
          a: 'Przygotuj zmiany w `configure session <name>`, przejrzyj `show session-config diffs` i aktywuj poleceniem `commit timer 00:05:00`. Jeśli połączenie zostanie zerwane i nie wykonasz końcowego `commit`, EOS po wygaśnięciu zegara samoczynnie cofnie całą deltę sesji do poprzedniej konfiguracji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Przygotowanie Config Session i test czasowego wycofania',
        objectives: ['Użyć `configure session`', 'Zweryfikować automatyczny powrót po wygaśnięciu `commit timer`'],
        steps: [
          'Utwórz sesję konfiguracyjną dodającą adres loopback i zastosuj ją z `commit timer 00:01:00`.',
          'Odczekaj 60 sekund bez zatwierdzania i potwierdź w `show ip interface brief`, że konfiguracja wróciła samoczynnie.'
        ]
      }
    },
    'arista-mlag-deep-dive': {
      title: 'Szczegółowa analiza Arista MLAG: Peer-Link, Keepalive Heartbeat i Reload-Delay',
      overview: 'Arista Multi-Chassis Link Aggregation (MLAG) łączy dwa fizyczne przełączniki leaf tak, aby serwery i przełączniki dostępowe widziały jednego logicznego partnera LACP. W odróżnieniu od sztywnych stosów każdy węzeł MLAG zachowuje niezależny control plane EOS i może być aktualizowany osobno — pod warunkiem poprawnego skonfigurowania Peer-Link, Heartbeat Keepalive oraz timerów Reload-Delay eliminujących ryzyko split-brain.',
      keyConcepts: [
        {
          term: 'MLAG Peer-Link i dedykowany SVI sterujący',
          detail: 'Wieloportowy LACP Port-Channel (zwykle 2x 40G/100G/400G) przenoszący ruch kontrolny MLAG, rozgłoszeniowy ruch BUM oraz tranzyt portów orphan. NIE może podlegać blokowaniu przez STP (`no spanning-tree vlan 4094` w dedykowanym VLAN-ie 4094 z `trunk group MLAGPEER`).'
        },
        {
          term: 'Podstawowy Keepalive (`peer-address`) vs. pozapasmowy Heartbeat',
          detail: 'Gdy skonfigurowano TYLKO `peer-address` (przez VLAN 4094 na Peer-Link), zerwanie Peer-Link sprawia, że OBA przełączniki uznają partnera za niedostępnego (split-brain dual-primary — duplikaty IP i flappy MAC!). Dodanie `peer-address heartbeat <mgmt-ip> vrf MGMT` po sieci zarządzania OOB umożliwia precyzyjną detekcję dual-primary (`dual-primary detection delay`).'
        },
        {
          term: 'Reload-Delay (`reload-delay mlag` i `reload-delay non-mlag`)',
          detail: 'Po restarcie przełącznika MLAG jego porty fizyczne podnoszą się ZANIM zbiegną się BGP/OSPF i synchronizacja MLAG, co powodowałoby czarną dziurę dla pakietów. `reload-delay mlag 300` wstrzymuje porty MLAG (errdisabled) do czasu ustabilizowania peer-link i tablic routingu.'
        },
        {
          term: 'MLAG Config-Sanity',
          detail: 'EOS stale audytuje spójność globalną i per-interfejs (VLAN-y, tryb STP, MTU, LACP) między partnerami pod poleceniem `show mlag config-sanity`.'
        }
      ],
      architectureDetails: [
        'Zawsze przypisuj `trunk group MLAGPEER` do VLAN 4094 oraz do Peer-Link Port-Channel, aby VLAN 4094 przechodził WYŁĄCZNIE przez Peer-Link i nigdy nie wyciekł na porty serwerów czy spine.',
        'Ustaw `dual-primary detection delay <sec> action errdisable all-interfaces` na węźle zapasowym, aby w razie awarii Peer-Link przy działającym Management Heartbeat zapasowy przełącznik czysto wyłączył swoje porty zamiast destabilizować fabric.'
      ],
      cliTitles: [
        'Produkcyjna konfiguracja Arista MLAG (Peer-1)'
      ],
      troubleshooting: [
        {
          symptom: 'Po restarcie przełącznika MLAG serwery tracą łączność na około 30 sekund przed powrotem ruchu',
          causes: [
            'Parametr `reload-delay mlag` jest za krótki lub nieustawiony, LUB brakuje `reload-delay non-mlag`, przez co porty w dół przyjmują ruch przed pełną zbieżnością BGP/OSPF do spine.'
          ],
          resolution: [
            'Ustaw `reload-delay mlag 300` oraz `reload-delay non-mlag 330` i zweryfikuj `Reload-delay state` poleceniem `show mlag detail`.'
          ]
        },
        {
          symptom: '`show mlag` zgłasza stan `Inactive` lub `Split-Brain` / `Dual-Primary detected`',
          causes: [
            'Port-Channel Peer-Link jest wyłączony lub VLAN 4094 jest zablokowany / brakuje `trunk group MLAGPEER`.',
            'Niezgodne MTU na `Vlan4094` uniemożliwiające wymianę sesji TCP/stanu MLAG.'
          ],
          resolution: [
            'Sprawdź `show port-channel 1000 detailed`, `ping 10.255.254.2 size 9000 df-bit` oraz `show mlag config-sanity`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego konfiguracja `peer-address heartbeat` przez VRF MGMT jest kluczowa w parze Arista MLAG?',
          a: 'Jeśli MLAG używa wyłącznie interfejsu `Vlan4094` SVI przez Peer-Link, przerwanie Peer-Link odcina widoczność obu przełączników — oba uznają partnera za martwego i przejmują rolę Primary, wywołując split-brain dual-primary (zduplikowane adresy MAC Anycast/VARP i pętle L2). Pozapasmowy `peer-address heartbeat` przez `vrf MGMT` pozwala potwierdzić, że partner żyje i uruchamia `dual-primary detection` do bezpiecznego zablokowania interfejsów jednego węzła.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest rola `reload-delay mlag` względem `reload-delay non-mlag`?',
          a: 'Podczas startu węzła MLAG porty fizyczne podnoszą się szybciej niż protokoły routingu (BGP/OSPF) i synchronizacja MLAG. `reload-delay mlag` utrzymuje porty MLAG w stanie errdisable do czasu zakończenia synchronizacji Peer-Link (chroniąc przed jednostronnym LACP blackhole), natomiast `reload-delay non-mlag` wstrzymuje porty orphan i L3 aż do pełnej konwergencji BGP ze spine.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Symulacja Split-Brain MLAG i audyt Config-Sanity',
        objectives: ['Skonfigurować Peer-Link + MGMT Heartbeat', 'Przetestować `show mlag config-sanity` i zachowanie dual-primary'],
        steps: [
          'Skonfiguruj MLAG z `Vlan4094` oraz `peer-address heartbeat ... vrf MGMT` na dwóch węzłach vEOS/cEOS.',
          'Celowo wprowadź niezgodne MTU dla VLAN 100 na jednym przełączniku i uruchom `show mlag config-sanity`, aby wykryć rozbieżność.',
          'Popraw MTU, wyłącz `Port-Channel1000` i potwierdź w `show mlag detail` detekcję dual-primary po łączu MGMT.'
        ]
      }
    },
    'arista-varp-vs-vrrp': {
      title: 'Redundancja pierwszego przeskoku: VARP (Virtual ARP) vs. VRRP',
      overview: 'Podczas wdrażania interfejsów L3 SVI na parze Arista MLAG klasyczny VRRP narzuca model Active/Standby, w którym ruch trafiający przez LACP na przełącznik Standby musi przekraczać MLAG Peer-Link, by dotrzeć do Active Mastera. Arista **VARP (Virtual ARP)** rozwiązuje ten problem, przydzielając obu leafom identyczny wirtualny adres IP bramy oraz wirtualny MAC jednocześnie — zapewniając prawdziwy lokalny routing active-active.',
      keyConcepts: [
        {
          term: 'VARP (`ip virtual-router mac-address` oraz `ip virtual-router address`)',
          detail: 'Oba przełączniki MLAG współdzielą jeden globalny wirtualny MAC (np. `00:1c:73:00:00:99`) i konfigurują `ip virtual-router address <gw-ip>` obok unikalnych adresów podstawowych na każdym SVI (dla protokołów routingu i zarządzania). Oba odpowiadają na ARP wspólnym vMAC i kierują ruch lokalnie w pierwszym przeskoku.'
        },
        {
          term: 'Dlaczego VRRP jest mniej efektywny w MLAG',
          detail: 'Standardowy VRRP wybiera jednego Mastera. Host podłączony przez LACP do Leaf-1 i Leaf-2 kieruje połowę ramek do przełącznika Backup; bez dodatkowych optymalizacji wymusza to przesyłanie pakietów przez Peer-Link.'
        },
        {
          term: 'VARP vs. EVPN Distributed Anycast Gateway',
          detail: 'Na granicy L2/L3 w samym MLAG stosuje się `ip virtual-router address` z osobnymi podstawowymi IP na każdym SVI. W pełnym fabricu BGP EVPN-VXLAN obejmującym dziesiątki leafów stosuje się `ip address virtual <gw-ip/mask>` (ten sam IP i ten sam `ip virtual-router mac-address` na WSZYSTKICH leafach).'
        }
      ],
      architectureDetails: [
        'Z VARP każdy SVI zachowuje unikalny podstawowy adres IP na Leaf-1 (`10.10.10.2/24`) i Leaf-2 (`10.10.10.3/24`), dzięki czemu sesje OSPF/BGP, ping/traceroute oraz adres źródłowy DHCP relay pozostają jednoznaczne, a hosty korzystają ze wspólnego `ip virtual-router address 10.10.10.1`.'
      ],
      comparisonTable: {
        title: 'Porównanie bram pierwszego przeskoku w Arista EOS',
        headers: ['Cecha', 'VRRP (RFC 5798)', 'VARP (MLAG Active-Active)', 'EVPN Anycast Gateway (`ip address virtual`)'],
        rows: [
          ['Model przekazywania', 'Active / Standby (1 Master)', 'Active / Active na 2 leafach MLAG', 'Active / Active na N leafach EVPN'],
          ['Użycie Peer-Link', 'Backup kieruje L3 do Mastera bez optymalizacji', 'Zero ruchu L3 przez Peer-Link (routing lokalny)', 'Peer-Link zbędny (przy ESI-LAG)'],
          ['Zakres konfiguracji', 'VRID, priorytet, timery per SVI', 'Globalny `ip virtual-router mac-address` + SVI `ip virtual-router address`', 'Globalny vMAC + identyczny `ip address virtual` na każdym VTEP'],
          ['Narzut protokołu', 'Okresowe pakiety multicast VRRP (1s / ms)', 'Zero pakietów hello (bezstanowy ARP/MAC)', 'Zero hello + synchronizacja EVPN Type-2/5']
        ]
      },
      cliTitles: [
        'Brama Active-Active Arista VARP na przełącznikach MLAG'
      ],
      troubleshooting: [
        {
          symptom: 'Hosty okresowo tracą komunikację z bramą domyślną po wdrożeniu VARP',
          causes: [
            'Niezgodny parametr `ip virtual-router mac-address` między Leaf-1 i Leaf-2.',
            'Pominięto unikalny podstawowy `ip address` na interfejsie SVI przed wpisem `ip virtual-router address`.'
          ],
          resolution: [
            'Uruchom `show ip virtual-router` na obu leafach MLAG, by potwierdzić identyczny vMAC, status `Up` oraz spójny wirtualny IP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj Arista VARP i VRRP w parze leafów MLAG. Dlaczego VARP jest preferowany?',
          a: 'VRRP wybiera jednego Mastera i wysyła pakiety hello, co sprawia, że ramki rozłożone przez LACP na węzeł Backup tradycyjnie muszą przekraczać MLAG Peer-Link. VARP nie generuje żadnego ruchu hello i konfiguruje oba przełączniki MLAG z tym samym wirtualnym adresem MAC i IP bramy, dzięki czemu oba realizują natychmiastowy lokalny routing L3 bez obciążania Peer-Link.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Weryfikacja przekazywania Active-Active VARP',
        objectives: ['Skonfigurować VARP w parze MLAG', 'Zbadać `show ip virtual-router` i tablicę ARP'],
        steps: [
          'Skonfiguruj `ip virtual-router mac-address` oraz `Vlan100` VARP na obu przełącznikach MLAG.',
          'Sprawdź przez `show ip virtual-router`, czy oba węzły zgłaszają stan `Up` bez tranzytu L3 przez Peer-Link.'
        ]
      }
    },
    'arista-rfc7938-rfc5549': {
      title: 'Underlay eBGP Leaf-Spine wg RFC 7938 i BGP Unnumbered (RFC 5549)',
      overview: 'Referencyjna architektura Data Center firmy Arista (wg RFC 7938) opiera sieć underlay wyłącznie na eBGP zamiast OSPF/IS-IS, eliminując domeny rozgłoszeniowe IGP i upraszczając skalowanie podów. Nowoczesne fabryki EOS 4.32/4.33 łączą to z **BGP Unnumbered (RFC 5549 / RFC 8950)**, zastępując tysiące ręcznych podsieci `/30` i `/31` automatycznym wykrywaniem sąsiadów poprzez IPv6 Link-Local.',
      keyConcepts: [
        {
          term: 'Schemat przydziału ASN wg RFC 7938',
          detail: 'Wszystkie przełączniki Spine w podzie dzielą JEDEN wspólny numer ASN (np. `65100`), natomiast każdy Leaf (lub para MLAG) otrzymuje unikalny prywatny 2/4-bajtowy ASN (`65101`, `65102`, ...). Wspólny ASN na spine sprawia, że natywna ochrona pętli AS-PATH w eBGP automatycznie blokuje ścieżki leaf->spine->leaf->spine!'
        },
        {
          term: 'BGP Unnumbered (RFC 5549 / RFC 8950)',
          detail: 'Interfejsy fabricu włączają `ipv6 enable` (tylko adresacja link-local `fe80::/64` — globalne IPv6 nie jest potrzebne). Routery wykrywają sąsiadów automatycznie przez IPv6 Router Advertisements (`neighbor interface EthernetX peer-group UNDERLAY`), zestawiają MP-BGP po link-local i ogłaszają prefiksy IPv4 z next-hopem IPv6 (`extended-nexthop`).'
        },
        {
          term: 'Pułapki eBGP Overlay (`ebgp-multihop` i `next-hop-unchanged`)',
          detail: 'Gdy warstwa overlay EVPN RÓWNIEŻ działa na eBGP między Loopback0 leafów i spine’ów, na spine’ach MUSI być włączone `next-hop-unchanged`, aby Loopback VTEP źródłowego leafa pozostał next-hopem EVPN (a nie został nadpisany adresem Spine!).'
        }
      ],
      architectureDetails: [
        'Zawsze konfiguruj `maximum-paths <N> ecmp <N>` pod `router bgp` dla równomiernego ECMP na wszystkie uplinki Spine oraz `bfd` (`neighbor UNDERLAY bfd`) dla subsekundowej detekcji degradacji łącza optycznego.',
        'Uwaga dla MLAG + RFC 7938: para MLAG współdzieli jeden underlay ASN i utrzymuje sesję iBGP przez dedykowany VLAN/SVI non-MLAG pomiędzy Leaf-1 i Leaf-2, aby prefiksy portów orphan pozostały osiągalne przy utracie uplinku do spine.'
      ],
      cliTitles: [
        'Arista Leaf: BGP Unnumbered (RFC 5549) Underlay + eBGP EVPN Overlay'
      ],
      troubleshooting: [
        {
          symptom: 'Sesja BGP Unnumbered nie wstaje przez `neighbor interface Et1`',
          causes: [
            'Brak `ipv6 unicast-routing` lub `ipv6 enable` na routowanym interfejsie punkt-punkt.',
            'Interfejs pozostał w trybie L2 (`switchport`) lub blokowane są ramki Router Advertisement.'
          ],
          resolution: [
            'Sprawdź w `show ipv6 interface brief`, czy interfejs `Et1` ma aktywny adres `fe80::`, i zweryfikuj stan `Estab` w `show bgp ipv4 unicast summary`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób BGP Unnumbered (RFC 5549) eliminuje adresację `/31` na łączach punkt-punkt w fabricu leaf-spine Arista?',
          a: 'Każde łącze leaf-spine włącza lokalną adresację IPv6 (`ipv6 enable`) i nasłuchuje ogłoszeń IPv6 Router Advertisements (`neighbor interface Et1`). EOS automatycznie odkrywa adres `fe80::` sąsiada, nawiązuje sesję BGP i negocjuje Extended Next-Hop Encoding (RFC 8950), umożliwiając wymianę tras IPv4 underlay (`Loopback0/32`, VTEP `Loopback1/32`) z next-hopem IPv6 link-local.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie w warstwie eBGP EVPN overlay, jeśli zapomnisz skonfigurować `next-hop-unchanged` na przełącznikach Spine?',
          a: 'Domyślnie router eBGP zmienia atrybut BGP next-hop na własny adres podczas rozgłaszania tras kolejnemu sąsiadowi eBGP. Jeśli Spine nadpisze next-hop tras EVPN Type-2/Type-3/Type-5 swoim adresem Loopback0, przełączniki leaf spróbują budować tunele VXLAN do Spine zamiast do docelowego VTEP na zdalnym leafie, co całkowicie unieruchomi overlay.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Wdrożenie BGP Unnumbered Underlay między 2 Leaf i 2 Spine',
        objectives: ['Wyeliminować adresy `/31` przez RFC 5549', 'Zweryfikować trasy ECMP IPv4 z next-hopem IPv6 link-local'],
        steps: [
          'Skonfiguruj `ipv6 unicast-routing` oraz `neighbor interface Et1-2` na wszystkich węzłach.',
          'Wykonaj `show ip route 10.255.1.12/32` na Leaf-1 i potwierdź, że ścieżki ECMP rozwiązują się przez adresy `fe80::...`.'
        ]
      }
    },
    'arista-evpn-symmetric-irb': {
      title: 'EVPN-VXLAN Overlay: typy tras 2/3/5 i Symmetric IRB w EOS',
      overview: 'Arista EOS standaryzuje routing EVPN-VXLAN w modelu **Symmetric IRB**, co oznacza, że zarówno leaf wejściowy, jak i wyjściowy wykonują wyszukiwanie L3 wewnątrz współdzielonego VRF tenanta mapowanego na Layer 3 VNI (`vrf <name> vni <l3vni>`). Skutkuje to doskonałą skalowalnością: każdy leaf potrzebuje jedynie lokalnych VLAN-ów/L2VNI dla podpiętych do niego hostów, podczas gdy ruch między podsieciami wędruje przez jeden wspólny L3VNI tenanta.',
      keyConcepts: [
        {
          term: 'Symmetric IRB vs. Asymmetric IRB',
          detail: 'Asymmetric IRB routuje na wejściowym leafie bezpośrednio do docelowego L2VNI — wymuszając obecność KAŻDEGO VLAN-u na KAŻDYM leafie. Symmetric IRB routuje na wejściu do L3VNI tenanta (np. VNI 50001), przesyła pakiet VXLAN przez fabric i na wyjściowym leafie routuje z L3VNI do docelowego VLAN-u.'
        },
        {
          term: 'Typy tras EVPN (2, 3 oraz 5)',
          detail: 'Type-2 (MAC/IP) rozgłasza adresy MAC i wpisy ARP/ND hostów w L2VNI + zasila symetryczne trasy `/32` w L3VNI. Type-3 (IMET) tworzy listy replikacji ingress dla ruchu BUM per L2VNI. Type-5 (IP Prefix) rozgłasza całe podsieci (`redistribute connected` / `static` / zewnętrzny BGP) w L3VNI tenanta.'
        },
        {
          term: 'MLAG Anycast VTEP (`Loopback1`) vs. ESI-LAG',
          detail: 'Na leafach MLAG VXLAN oba przełączniki Leaf-1 i Leaf-2 współdzielą TEN SAM adres VTEP `Loopback1`, dzięki czemu zdalne VTEP widzą jeden logiczny VTEP. Natomiast niezależne leafy bez MLAG używają unikalnych `Loopback1` oraz EVPN Type-1/Type-4 ESI-LAG.'
        }
      ],
      architectureDetails: [
        'W Arista EOS izolację per tenant konfiguruje się bezpośrednio pod `router bgp` za pomocą bloków `vlan <id>` (RD/RT dla L2VNI) i `vrf <tenant>` (RD/RT dla L3VNI + `redistribute connected`), w powiązaniu z `interface Vxlan1` mapującym `vxlan vlan <id> vni <l2vni>` oraz `vxlan vrf <tenant> vni <l3vni>`.',
        'Włącz `arp suppression` na VLAN-ach EVPN, aby leafy odpowiadały na lokalne zapytania ARP z pamięci podręcznej BGP EVPN Type-2 bez zalewania fabricu ruchem BUM.'
      ],
      cliTitles: [
        'Arista EOS Leaf: EVPN-VXLAN Symmetric IRB (L2VNI + L3VNI)'
      ],
      troubleshooting: [
        {
          symptom: 'Komunikacja L2 w obrębie jednego VLAN-u przez VXLAN działa, ale routing między-VLAN między leafami zawodzi',
          causes: [
            'Brak mapowania `vxlan vrf TENANT-PROD vni 50001` lub niezgodne Route Target dla L3VNI między leafami.',
            'Pominięto `ip routing vrf TENANT-PROD` lub rozjeżdża się globalny `ip virtual-router mac-address`.'
          ],
          resolution: [
            'Sprawdź `show bgp evpn route-type imet`, `show bgp evpn route-type ip-prefix` oraz `show vxlan vtep`, aby potwierdzić enkapsulację L3VNI i import RT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz przepływ pakietu i stan control plane w Symmetric IRB na Arista EOS, gdy VM-A (VLAN 100 na Leaf-1) pinguje VM-B (VLAN 200 na Leaf-2).',
          a: 'VM-A wysyła ramkę do lokalnej bramy Anycast Gateway (`ip address virtual` na Leaf-1). Leaf-1 wykonuje lookup L3 w `vrf TENANT-PROD` po trasie `/32` Type-2 (lub prefiksie Type-5) otrzymanej od Leaf-2, enkapsuluje ramkę z **L3VNI 50001** (oraz wewnętrznym Router MAC Leaf-2 z extended community EVPN Router MAC) i przesyła VXLAN do Leaf-2. Leaf-2 zdejmuje VXLAN L3VNI 50001, wykonuje routing w `TENANT-PROD` do VLAN 200, nadpisuje nagłówki L2 i dostarcza pakiet do VM-B.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Zbudowanie i prześledzenie Symmetric IRB między dwoma Leafami',
        objectives: ['Skonfigurować L2VNI 10100/10200 + L3VNI 50001', 'Zweryfikować extended community Router MAC w Type-2'],
        steps: [
          'Skonfiguruj VLAN 100 tylko na Leaf-1 oraz VLAN 200 tylko na Leaf-2 w wspólnym `vrf TENANT-PROD`.',
          'Sprawdź `show bgp evpn route-type mac-ip detail`, aby zobaczyć Router MAC i etykietę L3VNI.',
          'Wykonaj ping z VLAN 100 do VLAN 200 i sprawdź `show vxlan address-table` oraz `show ip route vrf TENANT-PROD`.'
        ]
      }
    },
    'arista-cvp-studios-cc': {
      title: 'CloudVision (CVP / CVaaS): Studios, Change Control i Compliance',
      overview: 'Arista CloudVision — wdrażana lokalnie (CVP) lub w modelu CloudVision-as-a-Service (CVaaS) — to scentralizowana platforma operacyjna, telemetrii strumieniowej oraz konfiguracji opartej na intencjach. W latach 2026–2027 **CloudVision Studios** zastępują ręczne configlety CLI ustrukturyzowanymi szablonami dla L3 Leaf-Spine, Campus Fabric i zarządzania interfejsami.',
      keyConcepts: [
        {
          term: 'CloudVision Studios (projektowanie oparte na intencjach)',
          detail: 'Wbudowane, walidowane schematem obszary robocze (Enterprise L3LS EVPN, Campus Fabric, Connectivity Monitor, Static Config Studio), w których inżynier definiuje parametry topologii (ASN, loopbacki, VLAN-y, VRF-y), a CVP automatycznie generuje kompletne konfiguracje EOS.'
        },
        {
          term: 'Workspaces i cykl życia Change Control',
          detail: 'Każda modyfikacja w Studios odbywa się w roboczym Workspace. Zatwierdzenie Workspace uruchamia walidację Build & Diff względem żywych urządzeń i tworzy zadania w ramach **Change Control** (etapy sekwencyjne/równoległe, testy pre/post, akceptacje oraz natychmiastowy Rollback z migawek NetDB).'
        },
        {
          term: 'Compliance i audyt CVE',
          detail: 'CVP ciągle weryfikuje stan urządzeń (wersje EOS i TerminAttr, dryf konfiguracji oraz podatności Arista PSIRT CVE) względem wzorców referencyjnych.'
        }
      ],
      architectureDetails: [
        'W przeciwieństwie do starszych systemów NMS odpytujących urządzenia przez SNMP co 5 minut, CVP utrzymuje czasową bazę **NetDB** rejestrującą każdą zmianę stanu Sysdb na przestrzeni tygodni i miesięcy — pozwalając cofnąć widok topologii dokładnie do chwili tuż przed awarią.'
      ],
      cliTitles: [
        'Weryfikacja stanu demona TerminAttr oraz rejestracji w CloudVision na EOS'
      ],
      troubleshooting: [
        {
          symptom: 'Przełącznik widnieje jako "Streaming Inactive" lub "Out of Sync" w CloudVision',
          causes: [
            'Wygasły token rejestracyjny lub niezaufany/wygasły certyfikat TLS CloudVision.',
            'Rozbieżność zegara NTP > 5 minut między przełącznikiem EOS a CVP/CVaaS.'
          ],
          resolution: [
            'Sprawdź `show ntp status` oraz `show daemon TerminAttr` pod kątem błędów połączenia.',
            'Zbadaj `/var/log/agents/TerminAttr-*` w `bash`, aby zidentyfikować błędy TLS handshake lub routingu VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym CloudVision Studios różni się od klasycznych Configlets w CVP i jak Change Control ogranicza ryzyko awarii?',
          a: 'Klasyczne Configlets opierają się na luźnych wycinkach CLI lub własnych generatorach Jinja/Python o ograniczonej walidacji międzyurządzeniowej. CloudVision Studios wymuszają ustrukturyzowany model intencji (np. L3LS EVPN), który automatycznie wylicza spójne numery ASN, sąsiedztwa BGP i VNI w całym fabricu. Po zatwierdzeniu CVP buduje pełny diff, pakuje wdrożenie w etapowy Change Control z testami pre/post i punktami przywracania oraz umożliwia szybki rollback jednym kliknięciem.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Audyt demona TerminAttr oraz wykluczeń telemetrii CVP',
        objectives: ['Zweryfikować VRF `TerminAttr` i status gRPC', 'Sprawdzić stan strumieniowania Sysdb'],
        steps: [
          'Przeanalizuj parametry uruchomienia `daemon TerminAttr` (`-cvaddr`, `-cvvrf`, `-cvauth`).',
          'Wykonaj `show daemon TerminAttr` i sprawdź w `/var/log/agents/TerminAttr` aktywność sesji gRPC.'
        ]
      }
    },
    'arista-terminattr-gnmi': {
      title: 'Architektura TerminAttr i telemetrii strumieniowej gNMI',
      overview: 'Klasyczne odpytywanie SNMP nie rejestruje mikroprzeciążeń (microbursts), chwilowych flappów BGP ani odrzuceń kolejek pomiędzy 5-minutowymi interwałami. Agent **TerminAttr** wpina się bezpośrednio w Sysdb i przesyła każdą zmianę stanu w czasie rzeczywistym przez gRPC/gNMI oraz modele OpenConfig — dając subsekundową obserwowalność przy znikomym zużyciu CPU.',
      keyConcepts: [
        {
          term: 'State-Driven Push vs. odpytywanie (Polling)',
          detail: 'TerminAttr subskrybuje ścieżki Sysdb i wysyła delty wyłącznie w momencie zmiany stanu (plus okresowa synchronizacja liczników), rejestrując 100-milisekundowe skoki ruchu, zdarzenia przepełnienia buforów LANZ i przeliczenia BGP.'
        },
        {
          term: 'Obsługa gNMI i OpenConfig',
          detail: 'EOS natywnie wystawia `management api gnmi` wspierający ścieżki OpenConfig YANG (np. `/interfaces/interface/state/counters`) dla zewnętrznych kolektorów takich jak Telegraf, Prometheus czy `gnmic` obok CVP.'
        }
      ],
      architectureDetails: [
        'Dbaj o zgodność wersji TerminAttr z macierzą wydań EOS, aby nowe tabele Sysdb z gałęzi EOS 4.32/4.33 były poprawnie przetwarzane przez moduły compliance i FlowTracker w CloudVision.'
      ],
      cliTitles: [
        'Włączenie OpenConfig gNMI API na EOS obok agenta TerminAttr'
      ],
      troubleshooting: [
        {
          symptom: 'Klient gNMI (`gnmic`) nie może nawiązać subskrypcji na porcie 6030',
          causes: [
            'Brak `vrf MGMT` w sekcji `transport grpc` lub lista ACL na `control-plane` blokuje port TCP 6030.'
          ],
          resolution: [
            'Zweryfikuj `show management api gnmi`, czy widnieje `Server listening on 6030 in VRF MGMT`, i sprawdź ACL dla `control-plane`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Arista TerminAttr zużywa znacznie mniej czasu CPU przełącznika niż agresywne 10-sekundowe odpytywanie SNMP?',
          a: 'SNMP walk cyklicznie serializuje obszerne drzewa MIB na control plane niezależnie od tego, czy stan się zmienił. TerminAttr podpina się natywnie do szyny publish/subscribe Sysdb w pamięci i strumieniuje lekkie binarne delty protobuf przez stałe połączenie HTTP/2 gRPC wyłącznie przy zmianie stanu lub liczników.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Konfiguracja serwera gNMI i inspekcja ścieżek stanu',
        objectives: ['Aktywować `management api gnmi`', 'Potwierdzić nasłuch gRPC w VRF `MGMT`'],
        steps: [
          'Skonfiguruj `management api gnmi` z profilem TLS w VRF `MGMT`.',
          'Użyj `show management api gnmi` oraz `ss -tulnp` w `ns-MGMT`, aby zweryfikować nasłuch na TCP 6030.'
        ]
      }
    },
    'arista-eapi-and-avd': {
      title: 'eAPI JSON-RPC oraz Arista AVD (Architect, Validate, Deploy)',
      overview: 'Arista **eAPI** opakowuje każde polecenie CLI EOS w czysty interfejs HTTPS JSON-RPC, zwracając ustrukturyzowane słowniki JSON bez parsowania tekstu wyrażeniami regularnymi. W skali całych fabriców **Arista AVD** (kolekcja Ansible `arista.avd` oraz biblioteka Python `pyavd`) stanowi standard branżowy Infrastructure-as-Code do modelowania Data Center EVPN-VXLAN w deklaratywnym YAML, generowania konfiguracji, wdrażania przez eAPI/CloudVision oraz automatycznych testów przez **ANTA**.',
      keyConcepts: [
        {
          term: 'eAPI (JSON-RPC przez HTTPS / Unix Socket)',
          detail: 'Przyjmuje uporządkowaną listę poleceń CLI (łącznie z trybem `configure`) i zwraca deterministyczną tablicę wyników JSON lub precyzyjne kody błędów. Lokalne skrypty Python na EOS mogą wywoływać eAPI przez szybki lokalny socket Uniksa (`unix:/var/run/command-api.sock`).'
        },
        {
          term: 'Model danych Arista AVD (`eos_designs` -> `eos_cli_config_gen`)',
          detail: 'Inżynierowie opisują wysokopoziomową intencję w YAML (inwentarz spine/leaf, pule ASN, VLAN/VRF w `network_services`), a `eos_designs` kompiluje zmienne fabricu do kompletnych konfiguracji per przełącznik przez `eos_cli_config_gen` wraz z automatyczną dokumentacją Markdown i tabelami połączeń.'
        },
        {
          term: 'Automated Network Test Automation (ANTA) i `eos_validate_state`',
          detail: 'Po wdrożeniu potok CI/CD uruchamia asercje ANTA przeciwko każdemu przełącznikowi przez eAPI — sprawdzając 100% ustanowionych sesji BGP EVPN, aktywny MLAG, brak błędów CRC, synchronizację NTP oraz osiągalność VTEP.'
        }
      ],
      architectureDetails: [
        'Połączenie `pyavd` (lub `arista.avd`) w GitHub Actions / GitLab CI z Containerlab (`cEOS-lab`) pozwala Senior Inżynierom zbudować pełnego cyfrowego bliźniaka zmian leaf-spine, uruchomić testy ANTA w CI i automatycznie wypchnąć Change Control do CloudVision.'
      ],
      cliTitles: [
        'Włączenie eAPI w VRF MGMT i struktura żądania JSON-RPC'
      ],
      troubleshooting: [
        {
          symptom: 'Połączenie Ansible / AVD z eAPI kończy się błędem HTTP 404 lub Connection Refused',
          causes: [
            '`management api http-commands` jest wyłączone wewnątrz VRF `MGMT` (EOS wymaga jawnego `vrf MGMT; no shutdown`, gdy zarządzanie znajduje się w osobnym VRF).'
          ],
          resolution: [
            'Wykonaj `show management api http-commands` i potwierdź `VRF: MGMT`, `HTTPS server: running` oraz `Enabled: Yes`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Arista AVD organizuje proces od wysokopoziomowej intencji projektowej do walidacji w produkcji?',
          a: 'AVD oddziela wysokopoziomowy model topologii i usług (`eos_designs` YAML opisujący spine’y, leafy, pule IP i VRF/VLAN) od generowania konkretnych bloków CLI (`eos_cli_config_gen`). Po wygenerowaniu powtarzalnych konfiguracji i dokumentacji AVD wdraża zmiany przez eAPI albo CloudVision, a następnie wykonuje `eos_validate_state` (oparte na ANTA), weryfikując każdy sąsiedzki BGP, domenę MLAG oraz liczniki portów.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Odpytanie ustrukturyzowanego stanu EVPN przez eAPI JSON-RPC',
        objectives: ['Włączyć eAPI przez HTTPS', 'Przeanalizować odpowiedź JSON dla `show bgp evpn summary`'],
        steps: [
          'Włącz `management api http-commands` w `vrf MGMT`.',
          'Wyślij żądanie JSON-RPC POST przez `curl -k -u admin:pass`, wywołując `show bgp evpn summary` oraz `show mlag`.'
        ]
      }
    },
    'arista-evpn-mlag-tcpdump-diag': {
      title: 'Diagnostyka produkcyjna: tcpdump, `show bgp evpn` oraz `show mlag`',
      overview: 'Podczas analizy awarii w Data Center na Arista EOS Senior Inżynierowie łączą inspekcję control plane (`show bgp evpn`, `show vxlan`, `show mlag`) z natywnym narzędziem `tcpdump` oraz `monitor session` (mirror-to-CPU), aby w kilka minut odróżnić usterkę warstwy underlay od problemów enkapsulacji overlay czy urządzeń L2.',
      keyConcepts: [
        {
          term: 'Natywny `tcpdump` oraz Mirror-to-CPU',
          detail: 'EOS pozwala uruchomić `tcpdump interface Ethernet1` wprost z CLI (przechwytuje pakiety control plane kierowane do/z CPU). Aby zbadać ruch tranzytowy przełączany sprzętowo z pominięciem CPU, należy skonfigurować `monitor session` z celem `Cpu` oraz filtrem ACL i uruchomić `tcpdump` na interfejsie lustra w `bash`!'
        },
        {
          term: 'Łańcuch weryfikacji stanu EVPN',
          detail: '1) Osiągalność IP underlay do zdalnego VTEP `Loopback1`; 2) `show bgp evpn summary` (sesje Estab); 3) `show bgp evpn route-type mac-ip` / `imet` / `ip-prefix`; 4) `show vxlan vtep` i `show vxlan address-table`; 5) Sprzętowa tablica FIB/MAC.'
        },
        {
          term: 'Audyt kondycji MLAG',
          detail: 'Zawsze weryfikuj łącznie `show mlag`, `show mlag detail` (dual-primary, reload-delay, stan peer-link), `show mlag interfaces detail` oraz `show mlag config-sanity`.'
        }
      ],
      architectureDetails: [
        'KLUCZOWA ZASADA PRZECHWYTYWANIA PAKIETÓW SPRZĘTOWYCH: Zwykły `tcpdump interface Et1` na przełączniku ASIC rejestruje WYŁĄCZNIE pakiety kierowane do CPU (ARP, BGP, LACP, ICMP do IP przełącznika) — NIE ruch tranzytowy przełączany sprzętowo! Stosuj `monitor session <name> source Ethernet1` + `destination Cpu` (koniecznie z filtrem ACL lub ograniczeniem pasma!), aby zanalizować tranzytowy ruch VXLAN albo serwerowy.'
      ],
      cliTitles: [
        'Playbook diagnostyczny Arista EVPN, VXLAN, MLAG oraz przechwytywania ruchu tranzytowego'
      ],
      troubleshooting: [
        {
          symptom: 'Maszyny wirtualne w tym samym VLAN-ie na Leaf-1 i Leaf-2 nie pingują się, a `show vxlan vtep` nie wyświetla zdalnego leafa',
          causes: [
            'Zdalny leaf nie ogłosił trasy EVPN Type-3 (IMET) dla tego VLAN-u lub w underlay brakuje trasy do zdalnego `Loopback1`.',
            'Sesja BGP underlay działa, ale nie aktywowano `address-family evpn` albo nie zgadza się Route-Target.'
          ],
          resolution: [
            'Sprawdź `show bgp evpn route-type imet` oraz `show ip route <remote-vtep-lo1>`.',
            'Uruchom `show vxlan config-sanity`, aby natychmiast wykryć błędy konfiguracji VNI/VLAN/Loopback/MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli uruchomisz `tcpdump interface Ethernet10` na przełączniku Arista 7050X, dlaczego nie zobaczysz tranzytowego ruchu TCP między dwoma serwerami?',
          a: 'Ruch tranzytowy jest przełączany sprzętowo przez układ ASIC i nigdy nie przechodzi przez magistralę PCIe do procesora Linux. Standardowy `tcpdump` na porcie przednim przechwytuje jedynie pakiety control plane kierowane do CPU (ARP, LACP, BGP, LLDP). Aby podejrzeć pakiety tranzytowe, trzeba skonfigurować sprzętową sesję `monitor session` z `destination Cpu` (najlepiej z filtrem ACL/limitem pasma) i uruchomić `tcpdump` na wirtualnym interfejsie `mirror0`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Uruchomienie `show vxlan config-sanity` i przechwytywanie Mirror-to-CPU',
        objectives: ['Przejrzeć komendy sanity EVPN/MLAG', 'Przećwiczyć bezpieczne `monitor session ... destination Cpu`'],
        steps: [
          'Wykonaj `show mlag config-sanity` i `show vxlan config-sanity` na przełączniku leaf.',
          'Skonfiguruj tymczasową `monitor session` kierującą ruch ICMP do `Cpu`, przechwyć 10 pakietów przez `tcpdump` i usuń sesję po teście.'
        ]
      }
    }
  }
};
