// Complete UK / PL localization overlays for the 25 Batch 5B Enterprise Routing Troubleshooting Simulator scenarios (scenarios 71-95).
// Preserves canonical CLI commands, simulated evidence outputs, protocol names, and Cisco IOS-XE terms in English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  root.uk ??= { vendors: {}, roadmap: null };
  root.pl ??= { vendors: {}, roadmap: null };
  root.uk.tshootSim ??= {};
  root.pl.tshootSim ??= {};

  const PREVENTION_I18N = {
    'rt-sim-ospf-exstart-mtu-eompls': {
      uk: 'Перевіряйте наскрізний L2 MTU псевдоводу/оператора командою `ping <peer> size <mtu> df-bit` до запуску OSPF, стандартизуйте однакові `mtu` / `ip mtu` на обох кінцях і ніколи не залишайте `ip ospf mtu-ignore` у продукційних шаблонах.',
      pl: 'Weryfikuj rzeczywiste MTU pseudowire L2 operatora poleceniem `ping <peer> size <mtu> df-bit` przed uruchomieniem OSPF, dopasuj symetrycznie `mtu` / `ip mtu` po obu stronach i nigdy nie zostawiaj `ip ospf mtu-ignore` na stałe w szablonach produkcyjnych.'
    },
    'rt-sim-ospf-type5-fa-unreachable': {
      uk: 'Контролюйте доступність кожної підмережі Forwarding Address (`FA`) у Type-5/7 LSA через Intra-Area або Inter-Area маршрут OSPF (`show ip ospf rib`), уникайте `not-advertise` для транзитних підмереж ASBR або свідомо використовуйте `passive-interface` / `translate type7 suppress-fa`.',
      pl: 'Weryfikuj osiągalność każdej podsieci Forwarding Address (`FA`) z LSA Type-5/7 przez trasę OSPF Intra-Area lub Inter-Area (`show ip ospf rib`), unikaj `not-advertise` dla podsieci tranzytowych ASBR lub świadomie stosuj `passive-interface` / `translate type7 suppress-fa`.'
    },
    'rt-sim-ospf-area0-partition-abr': {
      uk: 'Розгортайте щонайменше два фізично рознесені канали `Area 0` між кожною парою ABR, щоб одиничний обрив волокна не розділяв магістраль, і використовуйте OSPF `virtual-link` виключно як тимчасове аварійне відновлення.',
      pl: 'Wdrażaj co najmniej dwa fizycznie rozdzielone łącza `Area 0` między każdą parą ABR, aby pojedyncze przerwanie włókna nie podzieliło szkieletu, a `virtual-link` traktuj wyłącznie jako tymczasowe obejście awaryjne.'
    },
    'rt-sim-ospf-nssa-translator-drop': {
      uk: 'Не додавайте ізольовані інтерфейси `Loopback0` в `Area 0` на ABR без резервованих фізичних лінків `Area 0` (інакше прапорець `B-bit` зберігається і перехоплює NSSA-трансляцію), а також перевіряйте `show ip ospf` `NSSA Translator State` під час навчань.',
      pl: 'Nie przypisuj izolowanych interfejsów `Loopback0` do `Area 0` na ABR bez redundantnych łącz fizycznych `Area 0` (podtrzymany `B-bit` przejmuje translację NSSA) oraz sprawdzaj `show ip ospf` `NSSA Translator State` podczas testów awaryjnych.'
    },
    'rt-sim-bgp-ibgp-nexthop-self': {
      uk: 'Налаштовуйте `neighbor <peer-group> next-hop-self` на всіх межових маршрутизаторах ASBR у бік внутрішніх iBGP-сусідів/RR, ніколи не вмикайте `next-hop-self all` на винесених із тракту даних Route Reflector і відстежуйте записи `show bgp` без маркера `>` (`inaccessible`).',
      pl: 'Stosuj `neighbor <peer-group> next-hop-self` na wszystkich routerach brzegowych ASBR wobec iBGP/RR, nigdy nie używaj `next-hop-self all` na Route Reflector poza ścieżką danych i monitoruj wpisy `show bgp` bez znacznika `>` (`inaccessible`).'
    },
    'rt-sim-bgp-rr-cluster-hotpotato': {
      uk: 'Розгортайте локальні Route Reflector у кожному географічному POP або вмикайте BGP `additional-paths` (`send`/`receive` + `select all`), щоб крайові маршрутизатори бачили локальні виходи замість залежності від IGP-метрики віддаленого RR.',
      pl: 'Wdrażaj regionalne Route Reflector w każdym POP lub włącz BGP `additional-paths` (`send`/`receive` + `select all`), aby routery brzegowe otrzymywały lokalnych kandydatów wyjścia zamiast dziedziczyć metrykę IGP zdalnego RR.'
    },
    'rt-sim-bgp-med-diff-as-asymmetry': {
      uk: 'Увімкніть ОБИДВА параметри `bgp always-compare-med` і `bgp deterministic-med` узгоджено на кожному BGP-вузлі всередині AS (або керуйте виходом до двох ISP через вхідний `local-preference`), щоб пропуск між-AS MED не спричиняв асиметрії фаєрволів.',
      pl: 'Włącz OBIE dyrektywy `bgp always-compare-med` i `bgp deterministic-med` spójnie na każdym routerze BGP wewnątrz AS (lub steruj wyjściem dual-ISP poprzez wejściowy `local-preference`), aby pomijanie MED między różnymi AS nie wywoływało asymetrii na firewallach.'
    },
    'rt-sim-bgp-gr-bfd-software-blackhole': {
      uk: 'Перевіряйте апаратну підтримку `C-bit` (`Control-Plane Independent`) у `show bfd neighbors details` перед поєднанням `fall-over bfd` із BGP Graceful Restart (`NSF/SSO`) та тестуйте кероване перемикання RP у вікнах обслуговування.',
      pl: 'Zweryfikuj sprzętowy bit `C-bit` (`Control-Plane Independent`) w `show bfd neighbors details` przed łączeniem `fall-over bfd` z BGP Graceful Restart (`NSF/SSO`) i testuj kontrolowane przełączenia RP w oknach serwisowych.'
    },
    'rt-sim-bgp-dual-isp-cond-default': {
      uk: 'Приберіть `always` з OSPF `default-information originate` і ліквідуйте невідстежувані статичні маршрути `0.0.0.0/0` з AD 1; привʼязуйте анонс WAN-маршруту за замовчуванням до багатоцільового IP SLA трекінгу та наявності BGP default.',
      pl: 'Usuń `always` z OSPF `default-information originate` i wyeliminuj niemonitorowane trasy statyczne `0.0.0.0/0` o AD 1; uzależniaj rozgłaszanie trasy domyślnej WAN od wielocelowego śledzenia IP SLA oraz obecności default w BGP.'
    },
    'rt-sim-bgp-rib-failure-ad-trap': {
      uk: 'Регулярно перевіряйте `show ip bgp rib-failure` після міграцій, видаляйте тимчасові статичні маршрути з AD 1, що перекривають префікси BGP, і залишайте `bgp suppress-inactive` увімкненим, щоб неактивні маршрути не анонсувалися сусідам.',
      pl: 'Audytuj `show ip bgp rib-failure` po migracjach, usuwaj tymczasowe trasy statyczne AD 1 przesłaniające prefiksy BGP i utrzymuj `bgp suppress-inactive` aktywne, aby nieinstalowane trasy nie były rozgłaszane sąsiadom.'
    },
    'rt-sim-bgp-rpki-invalid-drop': {
      uk: 'Узгоджуйте аудит `maxLength` у RPKI ROA з критичними партнерами перед увімкненням `deny rpki invalid`, моніторте стан і терміни дії ROA та оформлюйте аварійні винятки лише у вигляді вузьких тимчасових префікс-правил.',
      pl: 'Przeprowadzaj audyt `maxLength` RPKI ROA z kluczowymi partnerami przed wymuszeniem `deny rpki invalid`, monitoruj status ROA i wprowadzaj awaryjne obejścia wyłącznie jako wąskie, czasowe wyjątki dla konkretnych prefiksów.'
    },
    'rt-sim-eigrp-sia-remote-spoke': {
      uk: 'Налаштовуйте `eigrp stub connected summary` на кожному периферійному spoke-маршрутизаторі (ніколи `timers active-time disabled` на хабі) й сумаризуйте префікси на межі розподілу для обмеження зони DUAL Query.',
      pl: 'Konfiguruj `eigrp stub connected summary` na każdym routerze spoke WAN (nigdy `timers active-time disabled` na hubie) oraz sumaryzuj prefiksy na granicach dystrybucji, aby ograniczyć zasięg zapytań DUAL Query.'
    },
    'rt-sim-eigrp-variance-fc-fail': {
      uk: 'Перевіряйте умову відсутності петель DUAL (`RD < FD`) у `show eigrp address-family ipv4 topology all-links` перед налаштуванням `variance`, системно коригуючи `delay` каналу замість вгадування множників.',
      pl: 'Sprawdzaj warunek wykonalności DUAL (`RD < FD`) w `show eigrp address-family ipv4 topology all-links` przed użyciem `variance`, dostrajając systematycznie `delay` łącza zamiast zgadywania mnożników.'
    },
    'rt-sim-isis-overload-mtu-padding': {
      uk: 'Узгоджуйте L2/L3 MTU та `clns mtu` на транках IS-IS до ввімкнення інтерфейсу, щоб Hello padding проходив природно, і замінюйте статичний `set-overload-bit` на `set-overload-bit on-startup wait-for-bgp`.',
      pl: 'Standaryzuj L2/L3 MTU i `clns mtu` na łączach IS-IS przed ich uruchomieniem, aby dopełnianie Hello działało naturalnie, oraz zastąp statyczny `set-overload-bit` opcją `set-overload-bit on-startup wait-for-bgp`.'
    },
    'rt-sim-redist-eigrp-ospf-tag-loop': {
      uk: 'Впроваджуйте детерміністичну двосторонню фільтрацію за тегами через `route-map` (`set tag` + `deny` чужих тегів) і явний контроль seed-метрик та AD на кожній межі взаємної редистрибуції з кількома ASBR.',
      pl: 'Wymuszaj deterministyczne dwukierunkowe filtrowanie tagami w `route-map` (`set tag` + `deny` obcych tagów) oraz jawne zarządzanie metrykami seed i AD na każdej granicy wzajemnej redystrybucji z wieloma ASBR.'
    },
    'rt-sim-mpls-pe-ce-downbit-drop': {
      uk: 'Налаштовуйте `capability vrf-lite` виключно на маршрутизаторах CE VRF-Lite без MPLS (ніколи на реальних MPLS PE) та розгортайте OSPF `sham-link` між loopback-інтерфейсами PE за наявності резервного backdoor-лінка.',
      pl: 'Konfiguruj `capability vrf-lite` wyłącznie na routerach CE VRF-Lite niebędących PE MPLS (nigdy na faktycznych MPLS PE) i wdrażaj OSPF `sham-link` między adresami loopback PE zawsze, gdy oddziały współdzielą łącze backdoor OSPF.'
    },
    'rt-sim-vrf-lite-leak-rt-mismatch': {
      uk: 'Анонсуйте потрібні підмережі явно всередині `router bgp -> address-family ipv4 vrf` разом із двосторонніми `route-target import`/`export` та обмеженим `export map` префікс-фільтром.',
      pl: 'Rozgłaszaj wybrane podsieci jawnie w `router bgp -> address-family ipv4 vrf` wraz z dwukierunkowymi `route-target import`/`export` oraz zawężonym filtrem prefiksów w `export map`.'
    },
    'rt-sim-mcast-pim-rpf-asymmetric': {
      uk: 'Узгоджуйте шлях юнікастного IGP з PIM-інтерфейсами або задавайте явні статичні `ip mroute` перенаправлення RPF у бік джерела мультикасту, перевіряючи RPF для `(S,G)` під час приймання.',
      pl: 'Utrzymuj spójność trasowania unicast IGP z interfejsami PIM lub konfiguruj jawne statyczne nadpisania RPF przez `ip mroute` w stronę źródła multicast, weryfikując RPF dla `(S,G)` przy uruchomieniu.'
    },
    'rt-sim-mcast-anycast-msdp-mesh': {
      uk: 'Привʼязуйте сесії MSDP та `ip msdp originator-id` суворо до унікальних `Loopback0` кожного маршрутизатора, залишаючи спільну Anycast IP-адресу (`Loopback100`) виключно для сигналізації PIM RP.',
      pl: 'Wiąż sesje MSDP oraz `ip msdp originator-id` wyłącznie z unikalnymi adresami `Loopback0` każdego routera, pozostawiając współdzielony adres Anycast (`Loopback100`) wyłącznie do sygnalizacji PIM RP.'
    },
    'rt-sim-qos-c9300-2p6q3t-voice-drops': {
      uk: 'Привʼязуйте явні політики вхідної класифікації/довіри MQC на всіх портах доступу й AP та обмежуйте `priority level 1` на аплінках Catalyst 9300 `2P6Q3T` `10G->1G` за допомогою `police rate`.',
      pl: 'Przypinaj jawne polityki wejściowej klasyfikacji i zaufania MQC na portach dostępowych i AP oraz łącz kolejkę `priority level 1` na uplinkach Catalyst 9300 `2P6Q3T` `10G->1G` z limitem `police rate`.'
    },
    'rt-sim-ipv6-pmtud-icmpv6-drop': {
      uk: 'Завжди дозволяйте `ICMPv6 Type 2 Packet-Too-Big` (`permit icmp any any packet-too-big`), ND і `time-exceeded` у межових IPv6 ACL/фаєрволах у парі з `ipv6 tcp adjust-mss` на тунелях GRE/IPsec.',
      pl: 'Zawsze zezwalaj na `ICMPv6 Type 2 Packet-Too-Big` (`permit icmp any any packet-too-big`), ND oraz `time-exceeded` w brzegowych listach IPv6 ACL/firewallach, łącząc to z `ipv6 tcp adjust-mss` na tunelach GRE/IPsec.'
    },
    'rt-sim-ipv6-raguard-blocks-core': {
      uk: 'Явно призначайте політику RA Guard із роллю `device-role router` на довірених аплінках до маршрутизаторів (`Po1`) перед розгортанням `device-role host` на портах доступу.',
      pl: 'Jawnie przypisuj politykę RA Guard z rolą `device-role router` na zaufanych uplinkach do routerów (`Po1`) przed wdrożeniem polityk `device-role host` na portach dostępowych.'
    },
    'rt-sim-bfd-asymmetric-copp-flap': {
      uk: 'Налаштовуйте реалістичні таймери BFD (`150–300ms x 3`) на програмних інтерфейсах SVI/multihop без апаратного розвантаження й контролюйте лічильники скидань `system-cpp-police-bfd` під час штормів BGP.',
      pl: 'Dobieraj realistyczne timery BFD (`150–300ms x 3`) na programowo obsługiwanych interfejsach SVI/multihop bez akceleracji sprzętowej oraz monitoruj odrzucenia `system-cpp-police-bfd` podczas zmian BGP.'
    },
    'rt-sim-hsrp-preempt-delay-blackhole': {
      uk: 'Завжди налаштовуйте `standby <grp> preempt delay minimum <sec> reload <sec>` із запасом понад повну збіжність IGP + BGP разом з обʼєктами трекінгу північних аплінків `track` на парі шлюзів ядра.',
      pl: 'Zawsze konfiguruj `standby <grp> preempt delay minimum <sec> reload <sec>` przekraczające pełną zbieżność IGP + BGP wraz z obiektami `track` monitorującymi północne uplinki na rdzeniowych bramach FHRP.'
    },
    'rt-sim-sdwan-cedge-omp-bgp-loop': {
      uk: 'Задавайте єдиний для майданчика `overlay-as` та узгоджені тегові фільтри `route-map` на обох маршрутизаторах cEdge Catalyst SD-WAN при взаємній редистрибуції `OMP <-> BGP` з боку сервісного VPN.',
      pl: 'Konfiguruj spójny dla lokalizacji `overlay-as` oraz symetryczne filtry tagów `route-map` na obu routerach cEdge Catalyst SD-WAN przy wzajemnej redystrybucji `OMP <-> BGP` po stronie VPN usługowej.'
    }
  };

  const reg = (id, ukObj, plObj) => {
    const p = PREVENTION_I18N[id];
    const injectPrev = (obj, langText) => {
      if (!obj || !obj.stage4Remediation || !langText) return obj;
      return {
        ...obj,
        stage4Remediation: {
          ...obj.stage4Remediation,
          preventionSummary: obj.stage4Remediation.preventionSummary || langText
        }
      };
    };
    root.uk.tshootSim[id] = injectPrev(ukObj, p && p.uk);
    root.pl.tshootSim[id] = injectPrev(plObj, p && p.pl);
  };

  // 71. rt-sim-ospf-exstart-mtu-eompls
  reg(
    'rt-sim-ospf-exstart-mtu-eompls',
    {
      title: 'OSPF зависає в EXSTART/EXCHANGE через невідповідність MTU псевдоводу EoMPLS',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF / EoMPLS',
      stage1: {
        ticketSummary:
          'Після переключення WAN на новий операторський 10G L2-псевдовод EoMPLS між `CORE-EAST` (C9500) та `PE-WEST` (Cat8300) суміжність OSPF безперервно циклічно падає `EXSTART -> EXCHANGE -> DOWN` і не переходить у `FULL`, ізолюючи західний вузол.',
        reportedTopology:
          '`CORE-EAST` (`C9500-48Y4C`, `Te1/0/24`, `10.10.20.2/30`) <-> Операторський L2 EoMPLS <-> `PE-WEST` (`C8300-1N1S-4T2X`, `Te0/0/1`, `10.10.20.1/30`) в OSPF `Area 0` (`network point-to-point`).',
        initialConstraints:
          'Відновіть стабільну суміжність OSPF `FULL`, не створюючи прихованого «чорного вікна» для великих пакетів поверх операторського EoMPLS.'
      },
      stage2Probes: {
        'rt71-probe-ospf-mtu': {
          label: 'Перевірити стан сусіда OSPF, повторні DBD та OSPF MTU на обох маршрутизаторах',
          analysis:
            'Високосигнальний доказ: `CORE-EAST` оголошує `MTU 9000` у пакетах OSPF DBD, тоді як `PE-WEST` — `MTU 1500`. За RFC 2328 `PE-WEST` відкидає DBD з більшим MTU (`> 1500`), і суміжність застрягає в `EXSTART`/`EXCHANGE` до перевищення ліміту ретрансляцій.'
        },
        'rt71-probe-df-ping': {
          label: 'Перевірити реальний MTU шляху EoMPLS пінгами з `df-bit` (`1500` проти `1501` байтів)',
          analysis:
            'Підтвердження: операторський псевдовод EoMPLS жорстко обмежений `1500B` IP MTU (`1518B` L2-кадр). Постійне `ip ospf mtu-ignore` лише замаскувало б помилку на етапі DBD, спричинивши тихі втрати пакетів даних і великих LSU > 1500B!'
        },
        'rt71-probe-hello-timers': {
          label: 'Порівняти таймери Hello/Dead та автентифікацію OSPF на `Te1/0/24`',
          analysis:
            'Марна проба (+6 хв MTTR): розбіжність таймерів або ключів блокує вже початковий `INIT`/`2-WAY`, тоді як вхід у `EXSTART`/`EXCHANGE` доводить їхню сумісність.'
        },
        'rt71-probe-bgp-table': {
          label: 'Перевірити таблицю BGP та статус MPLS LDP на `CORE-EAST`',
          analysis:
            'Марна проба (+7 хв MTTR): підприємство отримує від оператора чистий L2 Ethernet поверх EoMPLS; LDP працює виключно всередині ядра провайдера.'
        }
      },
      stage3Hypotheses: {
        'rt71-hyp-1': {
          label: 'Невідповідність MTU інтерфейсу (`9000` на `CORE-EAST` проти `1500` на `PE-WEST`) поверх обмеженого `1500B` псевдоводу EoMPLS змушує `PE-WEST` відкидати пакети DBD від `CORE-EAST` в `EXSTART`/`EXCHANGE`.',
          feedback: 'Підтверджено через `show ip ospf interface` (`MTU 9000` проти `1500`) та `ping ... df-bit` (`1500` проходить, `1501` губиться на 100%).'
        },
        'rt71-hyp-2': {
          label: 'Псевдовод EoMPLS блокує мультикаст OSPF Hello `224.0.0.5`.',
          feedback: 'Спростовано: сусіди входять у `EXSTART`/`EXCHANGE`, отже Hello та дрібні DBD проходять.'
        },
        'rt71-hyp-3': {
          label: 'Дублювання OSPF Router-ID між `CORE-EAST` та `PE-WEST` скидає суміжність.',
          feedback: 'Спростовано: `CORE-EAST` (`10.255.0.1`) бачить унікальний `Neighbor ID 10.255.0.21`, а логи прямо вказують на `Too many DBD retransmissions`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt71-act-safe': {
            label: 'Вирівняти L3/фізичний MTU на `CORE-EAST` `TenGigabitEthernet1/0/24` до `1500` (`mtu 1500` / `ip mtu 1500`) відповідно до `PE-WEST` та підтвердженої стелі `1500B` EoMPLS, перевірити `FULL` без `mtu-ignore` та узгодити з оператором модернізацію L2 MTU для 9000B на майбутнє.',
            feedback: 'Правильне детерміністичне рішення: усуває конфлікт DBD MTU, узгоджує control plane із реальним data plane EoMPLS (`1500B`) і запобігає прихованим втратам jumbo-пакетів.'
          },
          'rt71-act-mtu-ignore': {
            label: 'Залишити `mtu 9000` на `CORE-EAST` і назавжди додати `ip ospf mtu-ignore` на обох маршрутизаторах.',
            feedback: 'Небезпечний антипатерн: змушує `FULL`, але залишає `CORE-EAST` відправляти кадри `>1500B` та великі LSU, які операторський EoMPLS мовчки дропає!'
          },
          'rt71-act-raise-pe': {
            label: 'Підняти MTU на `PE-WEST` `TenGigabitEthernet0/0/1` до `9000` без перевірки ліміту псевдоводу.',
            feedback: 'Ламає передачу даних: тест `ping ... size 1501 df-bit` уже провалився на `100%`; `PE-WEST` так само втрачатиме всі пакети `>1500B` в ядрі провайдера.'
          }
        },
        preconditions: [
          'Перевірте через `ping ... size 1500 df-bit` та `1501 df-bit` фактичну максимальну нефрагментовану корисну ємність псевдоводу EoMPLS.',
          'Переконайтеся, що на `TenGigabitEthernet1/0/24` немає суміжних протоколів чи субінтерфейсів, які потребують попереднього вирівнювання фізичного `mtu`.'
        ],
        riskWarning: 'Ніколи не використовуйте `ip ospf mtu-ignore` як постійний «ремонт»! Придушення перевірки DBD MTU маскує розсинхронізацію data plane і призводить до тихої втрати великих LSU та TCP-потоків на каналах EoMPLS.'
      }
    },
    {
      title: 'OSPF zablokowany w EXSTART/EXCHANGE przez niezgodność MTU na łączu EoMPLS',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF / EoMPLS',
      stage1: {
        ticketSummary:
          'Po przełączeniu WAN na nowy operatorski pseudowire L2 EoMPLS 10G między `CORE-EAST` (C9500) i `PE-WEST` (Cat8300) sąsiedztwo OSPF nieustannie waha się `EXSTART -> EXCHANGE -> DOWN` i nie osiąga stanu `FULL`, odcinając węzeł zachodni.',
        reportedTopology:
          '`CORE-EAST` (`C9500-48Y4C`, `Te1/0/24`, `10.10.20.2/30`) <-> Operatorskie L2 EoMPLS <-> `PE-WEST` (`C8300-1N1S-4T2X`, `Te0/0/1`, `10.10.20.1/30`) w OSPF `Area 0` (`network point-to-point`).',
        initialConstraints:
          'Przywróć stabilną relację OSPF `FULL` bez wywoływania cichej czarnej dziury dla ramek jumbo w pseudowire operatora.'
      },
      stage2Probes: {
        'rt71-probe-ospf-mtu': {
          label: 'Sprawdź stan sąsiada OSPF, retransmisje DBD oraz MTU interfejsów OSPF po obu stronach',
          analysis:
            'Kluczowy dowód: `CORE-EAST` wysyła w pakietach DBD wartość `MTU 9000`, a `PE-WEST` ma `MTU 1500`. Zgodnie z RFC 2328 `PE-WEST` odrzuca DBD z wyższym MTU (`> 1500`), zatrzymując sąsiedztwo w `EXSTART`/`EXCHANGE` aż do wyczerpania retransmisji.'
        },
        'rt71-probe-df-ping': {
          label: 'Zmierz rzeczywiste MTU ścieżki EoMPLS testem `ping ... df-bit` (`1500` vs `1501` bajtów)',
          analysis:
            'Potwierdzenie: pseudowire EoMPLS narzuca twardy limit `1500B` IP MTU (ramka Ethernet `1518B`). Stałe ustawienie `ip ospf mtu-ignore` tylko zamaskowałoby błąd wymiany DBD, powodując ciche gubienie pakietów danych i dużych LSU > 1500B!'
        },
        'rt71-probe-hello-timers': {
          label: 'Porównaj timery Hello/Dead i uwierzytelnianie OSPF na `Te1/0/24`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): niezgodność timerów lub kluczy blokuje relację już przed `EXSTART`; wejście w `EXSTART`/`EXCHANGE` dowodzi zgodności Hello.'
        },
        'rt71-probe-bgp-table': {
          label: 'Sprawdź tablicę BGP i sąsiedztwa MPLS LDP na `CORE-EAST`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): przedsiębiorstwo widzi wyłącznie styk L2 Ethernet nad EoMPLS; LDP działa wewnątrz szkieletu operatora.'
        }
      },
      stage3Hypotheses: {
        'rt71-hyp-1': {
          label: 'Niezgodność MTU interfejsu (`9000` na `CORE-EAST` vs `1500` na `PE-WEST`) nad ograniczonym do `1500B` pseudowire EoMPLS sprawia, że `PE-WEST` odrzuca pakiety DBD od `CORE-EAST` w stanie `EXSTART`/`EXCHANGE`.',
          feedback: 'Potwierdzone przez `show ip ospf interface` (`MTU 9000` vs `1500`) oraz `ping ... df-bit` (`1500` przechodzi, `1501` traci 100%).'
        },
        'rt71-hyp-2': {
          label: 'Łącze EoMPLS wycina ruch multicast OSPF Hello `224.0.0.5`.',
          feedback: 'Obalone: sąsiedzi przechodzą do `EXSTART`/`EXCHANGE`, co potwierdza prawidłowe dostarczanie Hello.'
        },
        'rt71-hyp-3': {
          label: 'Zduplikowany OSPF Router-ID między `CORE-EAST` i `PE-WEST` zrywa sąsiedztwo.',
          feedback: 'Obalone: `CORE-EAST` (`10.255.0.1`) widzi odrębny `Neighbor ID 10.255.0.21`, a logi wskazują wprost `Too many DBD retransmissions`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt71-act-safe': {
            label: 'Wyrównaj MTU warstwy L3 i interfejsu na `CORE-EAST` `TenGigabitEthernet1/0/24` do `1500` (`mtu 1500` / `ip mtu 1500`) zgodnie z `PE-WEST` oraz potwierdzonym limitem `1500B` EoMPLS, zweryfikuj stan `FULL` bez `mtu-ignore` i zamów u operatora rozbudowę L2 MTU przed przyszłym włączeniem jumbo.',
            feedback: 'Poprawne rozwiązanie: usuwa rozbieżność DBD MTU, utrzymuje spójność płaszczyzny sterowania z realną przepustowością EoMPLS (`1500B`) i chroni przed cichą utratą pakietów jumbo.'
          },
          'rt71-act-mtu-ignore': {
            label: 'Pozostaw `mtu 9000` na `CORE-EAST` i włącz na stałe `ip ospf mtu-ignore` na obu routerach.',
            feedback: 'Groźny antywzorzec: wymusza stan `FULL`, lecz `CORE-EAST` nadal wysyła ramki `>1500B` i duże aktualizacje LSU po cichu odrzucane przez EoMPLS.'
          },
          'rt71-act-raise-pe': {
            label: 'Podnieś MTU na `PE-WEST` `TenGigabitEthernet0/0/1` do `9000` bez modyfikacji pseudowire operatora.',
            feedback: 'Niszczy płaszczyznę danych: test `ping ... size 1501 df-bit` już wykazał `100%` strat; większe pakiety nadal będą ginąć w sieci operatora.'
          }
        },
        preconditions: [
          'Zweryfikuj testem `ping ... size 1500 df-bit` i `1501 df-bit` maksymalną niepofragmentowaną pojemność IP przenoszoną przez EoMPLS.',
          'Sprawdź, czy na `TenGigabitEthernet1/0/24` nie działają inne podinterfejsy lub protokoły przed zmianą fizycznego `mtu` vs `ip mtu`.'
        ],
        riskWarning: 'Nigdy nie stosuj `ip ospf mtu-ignore` jako trwałej naprawy! Wyłączenie kontroli DBD MTU maskuje rozbieżność płaszczyzny danych i powoduje ciche gubienie dużych LSU oraz przepływów TCP w sieciach EoMPLS.'
      }
    }
  );

  // 72. rt-sim-ospf-type5-fa-unreachable
  reg(
    'rt-sim-ospf-type5-fa-unreachable',
    {
      title: 'OSPF Type-5 External LSA присутній у LSDB, але відсутній у RIB через недоступний Forwarding Address',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF LSDB / ABR',
      stage1: {
        ticketSummary:
          'Користувачі в `Area 0` втратили доступ до партнерської DMZ-підмережі `172.24.80.0/24` одразу після зміни безпеки на `ABR-1` для приховування транзитного DMZ-сегмента ASBR. `CORE-R1` досі бачить `172.24.80.0/24` у базі OSPF Type-5, проте маршрут зник із `show ip route`.',
        reportedTopology:
          '`CORE-R1` (`Area 0`) <-> `ABR-1` (`RID 10.255.0.1`, `Area 0`/`Area 20`) <-> `ASBR-DMZ` (`RID 10.255.0.5`, `Area 20`), підключений у широкомовному DMZ-сегменті `192.168.55.0/24` (`Gi0/0/2` в OSPF `Area 20`) до фаєрвола `192.168.55.2` (шлюз до `172.24.80.0/24`).',
        initialConstraints:
          'Відновіть доступність `172.24.80.0/24` в `Area 0` штатним OSPF-шляхом без прописування статичного маршруту на `CORE-R1`.'
      },
      stage2Probes: {
        'rt72-probe-lsdb-rib': {
          label: 'Перевірити Forwarding Address у Type-5 External LSA та розрахунок OSPF RIB на `CORE-R1`',
          analysis:
            'Високосигнальний доказ: через активний непасивний OSPF на `192.168.55.0/24` (`Gi0/0/2`) RFC 2328 записує в Type-5 LSA ненульовий `Forward Address: 192.168.55.2`. OSPF інсталює Type-5 маршрут лише тоді, коли `FA` доступний через Intra-Area (`O`) або Inter-Area (`O IA`) маршрут — але `192.168.55.0/24` відсутній у RIB `CORE-R1`!'
        },
        'rt72-probe-abr-filter': {
          label: 'Перевірити налаштування `area 20 range` / фільтрів на `ABR-1`, що блокують `192.168.55.0/24`',
          analysis:
            'Підтвердження: `area 20 range 192.168.55.0 255.255.255.0 not-advertise` на `ABR-1` придушив анонс Type-3 Summary LSA для `192.168.55.0/24` в `Area 0`, миттєво зламавши валідацію `FA 192.168.55.2`.'
        },
        'rt72-probe-asbr-redist': {
          label: 'Перевірити `route-map` редистрибуції та початкову метрику на `ASBR-DMZ`',
          analysis:
            'Марна проба (+6 хв MTTR): редистрибуція на `ASBR-DMZ` спрацювала коректно — `CORE-R1` уже має Type-5 LSA в LSDB.'
        },
        'rt72-probe-bgp-acl': {
          label: 'Перевірити лічильники ACL на інтерфейсах `CORE-R1` і фаєрвола `192.168.55.2`',
          analysis:
            'Марна проба (+7 хв MTTR): пакети взагалі не маршрутизуються за відсутності запису в таблиці маршрутизації.'
        }
      },
      stage3Hypotheses: {
        'rt72-hyp-1': {
          label: '`ABR-1` відфільтрував `192.168.55.0/24` через `area 20 range ... not-advertise`, зробивши ненульову Forwarding Address (`192.168.55.2`) недосяжною через OSPF `O`/`O IA` в `Area 0`, через що `CORE-R1` не інсталює `172.24.80.0/24` у RIB.',
          feedback: 'Підтверджено LSDB + конфігурацією `ABR-1`: ненульова `FA 192.168.55.2` вимагає наявності OSPF-маршруту `O`/`O IA` в `Area 0`.'
        },
        'rt72-hyp-2': {
          label: 'Зовнішні Type-5 LSA не поширюються зі звичайної `Area 20` в `Area 0`.',
          feedback: 'Спростовано: Type-5 LSA розповсюджуються по всьому домену (окрім stub/NSSA), і `CORE-R1` уже має цю LSA у своїй LSDB.'
        },
        'rt72-hyp-3': {
          label: '`CORE-R1` проігнорував `172.24.80.0/24`, оскільки `Metric Type 2` має гіршу AD за `Area 0`.',
          feedback: 'Спростовано: зовнішні маршрути OSPF мають однакову AD `110`, і причина суто в недосяжному `FA`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt72-act-safe': {
            label: 'Прибрати `area 20 range 192.168.55.0 255.255.255.0 not-advertise` на `ABR-1`, щоб `192.168.55.0/24` прийшов в `Area 0` як маршрут `O IA` (роблячи `FA 192.168.55.2` доступним), АБО задати `passive-interface GigabitEthernet0/0/2` на `ASBR-DMZ` за відсутності сусідів OSPF у DMZ, щоб `FA` дорівнювала `0.0.0.0`.',
            feedback: 'Правильне рішення: зняття `not-advertise` негайно відновлює `O IA` доступність до `FA 192.168.55.2` без зміни сусідств `ASBR-DMZ` (а `passive-interface` за відсутності сусідів у DMZ чисто встановлює `FA = 0.0.0.0`).'
          },
          'rt72-act-static-fa': {
            label: 'Прописати статичний маршрут `ip route 192.168.55.2 255.255.255.255 <ABR-1>` на `CORE-R1` і редистрибувати його як Type-5.',
            feedback: 'Порушує RFC 2328: OSPF ігнорує статичні та зовнішні Type-5 маршрути при перевірці Forwarding Address — `FA` має бути досяжною суто через Intra/Inter-Area OSPF!'
          },
          'rt72-act-nssa': {
            label: 'Перевести `Area 20` у `area 20 stub` на `ABR-1`, залишивши `ASBR-DMZ` активним.',
            feedback: 'Аварія `Area 20`: звичайні Stub-зони забороняють ASBR (`Type-5`/`Type-7`) і рвуть усі суміжності через невідповідність stub-прапорця.'
          }
        },
        preconditions: [
          'Перевірте, чи є на `192.168.55.0/24` інші сусіди OSPF, перш ніж обирати між скасуванням `not-advertise` і `passive-interface`.',
          'Переконайтеся, що жоден `distribute-list` на `CORE-R1` або інших ABR не блокує `192.168.55.0/24`.'
        ],
        riskWarning: 'Ніколи не приховуйте транзитні DMZ-підмережі через `area range ... not-advertise` без перевірки Forwarding Address (`FA`) в Type-5/7 LSA! Навіть маршрут за замовчуванням `0.0.0.0/0` НЕ задовольняє вимогу досяжності `FA` в OSPF.'
      }
    },
    {
      title: 'LSA OSPF Type-5 obecne w LSDB, ale nieobecne w RIB przez nieosiągalny Forwarding Address',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF LSDB / ABR',
      stage1: {
        ticketSummary:
          'Użytkownicy w `Area 0` utracili łączność z partnerską podsiecią DMZ `172.24.80.0/24` tuż po zmianie na `ABR-1` mającej ukryć segment tranzytowy DMZ routera ASBR. `CORE-R1` nadal widzi `172.24.80.0/24` w bazie OSPF Type-5, lecz trasa zniknęła z `show ip route`.',
        reportedTopology:
          '`CORE-R1` (`Area 0`) <-> `ABR-1` (`RID 10.255.0.1`, `Area 0`/`Area 20`) <-> `ASBR-DMZ` (`RID 10.255.0.5`, `Area 20`) połączony w segmencie rozgłoszeniowym DMZ `192.168.55.0/24` (`Gi0/0/2` w OSPF `Area 20`) z firewallem `192.168.55.2` (bramą do `172.24.80.0/24`).',
        initialConstraints:
          'Przywróć osiągalność `172.24.80.0/24` w `Area 0` natywnie przez OSPF bez ręcznych tras statycznych na `CORE-R1`.'
      },
      stage2Probes: {
        'rt72-probe-lsdb-rib': {
          label: 'Sprawdź Forwarding Address w LSA Type-5 oraz obliczenia OSPF RIB na `CORE-R1`',
          analysis:
            'Kluczowy dowód: ponieważ `ASBR-DMZ` ma aktywny niepasywny OSPF w `192.168.55.0/24` (`Gi0/0/2`), RFC 2328 wpisuje w LSA Type-5 niezerowy `Forward Address: 192.168.55.2`. OSPF instaluje trasę Type-5 wyłącznie wtedy, gdy `FA` jest osiągalny trasą OSPF Intra-Area (`O`) lub Inter-Area (`O IA`), a `192.168.55.0/24` brakuje w RIB `CORE-R1`!'
        },
        'rt72-probe-abr-filter': {
          label: 'Zweryfikuj konfigurację `area 20 range` / filtrów na `ABR-1` blokujących `192.168.55.0/24`',
          analysis:
            'Potwierdzenie: wpis `area 20 range 192.168.55.0 255.255.255.0 not-advertise` na `ABR-1` wytłumił rozgłaszanie LSA Type-3 dla `192.168.55.0/24` do `Area 0`, unieważniając `FA 192.168.55.2`.'
        },
        'rt72-probe-asbr-redist': {
          label: 'Sprawdź `route-map` redystrybucji i metrykę początkową na `ASBR-DMZ`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): redystrybucja na `ASBR-DMZ` już zadziałała — `CORE-R1` posiada LSA Type-5 w bazie LSDB.'
        },
        'rt72-probe-bgp-acl': {
          label: 'Sprawdź liczniki ACL na interfejsach `CORE-R1` i firewalla `192.168.55.2`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): pakiety nie trafiają na żaden interfejs wyjściowy, dopóki brakuje wpisu w tablicy routingu.'
        }
      },
      stage3Hypotheses: {
        'rt72-hyp-1': {
          label: '`ABR-1` odfiltrował `192.168.55.0/24` przez `area 20 range ... not-advertise`, czyniąc niezerowy Forwarding Address (`192.168.55.2`) nieosiągalnym przez OSPF `O`/`O IA` w `Area 0`, więc `CORE-R1` pomija `172.24.80.0/24` w RIB.',
          feedback: 'Potwierdzone przez LSDB i konfigurację `ABR-1`: niezerowy `FA 192.168.55.2` wymaga ścieżki OSPF `O`/`O IA` w `Area 0`.'
        },
        'rt72-hyp-2': {
          label: 'Zewnętrzne LSA Type-5 nie przechodzą ze zwykłej strefy `Area 20` do `Area 0`.',
          feedback: 'Obalone: LSA Type-5 rozchodzą się po całej domenie poza strefami stub/NSSA i znajdują się już w LSDB `CORE-R1`.'
        },
        'rt72-hyp-3': {
          label: '`CORE-R1` odrzucił `172.24.80.0/24`, ponieważ `Metric Type 2` ma wyższą wartość AD niż `Area 0`.',
          feedback: 'Obalone: zewnętrzne trasy OSPF mają AD `110` niezależnie od `E1`/`E2`, a problemem jest wyłącznie nieosiągalny `FA`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt72-act-safe': {
            label: 'Usuń `area 20 range 192.168.55.0 255.255.255.0 not-advertise` na `ABR-1`, aby `192.168.55.0/24` rozgłaszała się jako trasa `O IA` do `Area 0` (przywracając osiągalność `FA 192.168.55.2`), LUB ustaw `passive-interface GigabitEthernet0/0/2` na `ASBR-DMZ` przy braku sąsiadów OSPF w DMZ, aby wyzerować `FA = 0.0.0.0`.',
            feedback: 'Poprawne rozwiązanie: usunięcie `not-advertise` natychmiast przywraca ścieżkę `O IA` do `FA 192.168.55.2` bez naruszania relacji OSPF na `ASBR-DMZ`, a `passive-interface` przy braku sąsiadów czyści `FA` do `0.0.0.0`.'
          },
          'rt72-act-static-fa': {
            label: 'Dodaj trasę statyczną `ip route 192.168.55.2 255.255.255.255 <ABR-1>` na `CORE-R1` i redystrybuuj ją jako Type-5.',
            feedback: 'Niezgodne z RFC 2328: OSPF nie uznaje tras statycznych ani zewnętrznych Type-5 przy rozwiązywaniu `Forwarding Address` — `FA` musi być trasą Intra lub Inter-Area OSPF!'
          },
          'rt72-act-nssa': {
            label: 'Zmień `Area 20` na `area 20 stub` na `ABR-1`, zostawiając `ASBR-DMZ` w środku.',
            feedback: 'Paraliżuje `Area 20`: strefy Stub zakazują routerów ASBR (`Type-5`/`Type-7`) i zrywają sąsiedztwa przy niezgodności flagi Stub.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy w `192.168.55.0/24` działają inni sąsiedzi OSPF na `ASBR-DMZ`, zanim wybierzesz między usunięciem `not-advertise` a `passive-interface`.',
          'Sprawdź, czy żaden `distribute-list` na `CORE-R1` lub innych ABR nie filtruje `192.168.55.0/24`.'
        ],
        riskWarning: 'Nigdy nie blokuj podsieci tranzytowych DMZ za pomocą `area range ... not-advertise` bez weryfikacji `Forwarding Address` (`FA`) w LSA Type-5/7! Nawet trasa domyślna `0.0.0.0/0` NIE spełnia warunku osiągalności `FA` w OSPF.'
      }
    }
  );

  // 73. rt-sim-ospf-area0-partition-abr
  reg(
    'rt-sim-ospf-area0-partition-abr',
    {
      title: 'Розділення OSPF Area 0 блокує міжзонові сумарні LSA на ABR через не-backbone транзит',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF Area 0 / ABR',
      stage1: {
        ticketSummary:
          'Після обриву темного волокна (`Hu1/0/49`) між ядрами `CORE-A` та `CORE-B` канали розподілу в `Area 10` між майданчиками лишаються у стані `FULL`. Проте сервери в `Area 0` на `CORE-A` (`10.10.0.0/16`) втратили звʼязок із WAN-підмережею `Area 0` за `CORE-B` (`10.20.0.0/16`).',
        reportedTopology:
          '`CORE-A` (`RID 10.255.0.1`) та `CORE-B` (`RID 10.255.0.2`) зʼєднані в `Area 0` (`Hu1/0/49` розірвано) та виступають двома ABR у стандартну `Area 10` (`R-DIST1`, `R-DIST2`) регіонального кільця.',
        initialConstraints:
          'Зʼєднайте розірвану `Area 0` через наявний шлях `Area 10` без виникнення петель OSPF і без переривання `Area 10` до завершення зварювання волокна.'
      },
      stage2Probes: {
        'rt73-probe-abr-lsdb': {
          label: 'Перевірити сусідів `Area 0`, Type-3 LSA в `Area 10` і RIB на `CORE-A` для `10.20.0.0/16`',
          analysis:
            'Високосигнальний доказ: обрив `Hu1/0/49` розколов `Area 0` на два острови! Оскільки `CORE-A` досі має локальні активні інтерфейси в `Area 0` (`Lo0`/DC SVI), він залишається ABR (`B-bit`) — а RFC 2328 забороняє ABR приймати Type-3 Summary LSA крізь не-магістральну `Area 10`!'
        },
        'rt73-probe-area10-type': {
          label: 'Перевірити тип зони `Area 10`, транзитну здатність та автентифікацію на `CORE-A` і `CORE-B`',
          analysis:
            'Підтвердження: `Area 10` є звичайною зоною (не Stub і не NSSA), що дозволяє негайно підняти аварійний OSPF `virtual-link` між `10.255.0.1` та `10.255.0.2`.'
        },
        'rt73-probe-bgp-timers': {
          label: 'Перевірити таймери SPF throttle та LSA pacing на `CORE-A`',
          analysis:
            'Марна проба (+6 хв MTTR): SPF відпрацював чисто; маршрут `10.20.0.0/16` ігнорується за правилом захисту від петель Type-3 на ABR.'
        },
        'rt73-probe-cef-drops': {
          label: 'Перевірити скидання апаратного CEF на `CORE-A`',
          analysis:
            'Марна проба (+7 хв MTTR): CEF лише відображає відсутній запис у RIB через розірвану `Area 0`.'
        }
      },
      stage3Hypotheses: {
        'rt73-hyp-1': {
          label: 'Обрив `Hu1/0/49` розділив `Area 0` між `CORE-A` та `CORE-B`; будучи активними ABR, обидва маршрутизатори бачать Type-3 LSA сусіда в `Area 10`, але відкидають їх за правилом запобігання петлям Type-3 крізь non-backbone зону.',
          feedback: 'Підтверджено через `show ip ospf database summary` та `show ip route`: `CORE-A` тримає LSA `10.20.0.0` у LSDB `Area 10`, але не інсталює її в RIB як ABR.'
        },
        'rt73-hyp-2': {
          label: '`R-DIST1` усередині `Area 10` відфільтрував Type-3 LSA, оскільки `Area 10` є Totally Stubby.',
          feedback: 'Спростовано: `CORE-A` уже отримав Type-3 LSA `10.20.0.0` від `CORE-B`, і `show ip ospf` підтверджує тип Normal для `Area 10`.'
        },
        'rt73-hyp-3': {
          label: 'Маршрутизатори `CORE-A` та `CORE-B` не можуть обмінюватися LSA через різні OSPF Process ID.',
          feedback: 'Спростовано: OSPF Process ID має лише локальне значення.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt73-act-safe': {
            label: 'Тимчасово налаштувати OSPF `area 10 virtual-link` між `CORE-A` (`10.255.0.1`) та `CORE-B` (`10.255.0.2`), щоб негайно зʼєднати розірвану `Area 0` поверх `Area 10`, а після ремонту/прокладання резервного фізичного каналу `Area 0` прибрати `virtual-link`.',
            feedback: 'Правильне детерміністичне рішення: `area 10 virtual-link` динамічно тунелює `Area 0` через нормальну `Area 10`, відновлюючи звʼязність магістралі на час ремонту оптики.'
          },
          'rt73-act-redist': {
            label: 'Запустити другий процес `router ospf 2` на обох ядрах із взаємною редистрибуцією `OSPF 1 <-> OSPF 2`.',
            feedback: 'Ризик петель маршрутизації та втрата метрик/типу Intra/Inter-Area через перетворення маршрутів у `E2`.'
          },
          'rt73-act-move-area10': {
            label: 'Посеред робочого дня перевести всі серверні SVI `CORE-A` з `Area 0` в `Area 10`.',
            feedback: 'Масова перерва сервісів: зміна зони обриває всі сусідства `Area 0` на `CORE-A`, а локальний `Loopback0` у `Area 0` усе одно лишає його ABR.'
          }
        },
        preconditions: [
          'Переконайтеся, що `Area 10` є звичайною зоною (Stub/NSSA не підтримують `virtual-link`) і перевірте параметри автентифікації `Area 0`.',
          'Перевірте стабільність Router-ID `CORE-A` (`10.255.0.1`) та `CORE-B` (`10.255.0.2`).'
        ],
        riskWarning: 'OSPF `virtual-link` пропускає між’ядерний трафік крізь транзитну `Area 10` — не залишайте його в продакшені назавжди! Видаляйте `virtual-link` одразу після відновлення фізичного резервованого лінка `Area 0` у стані `FULL`.'
      }
    },
    {
      title: 'Podział OSPF Area 0 blokuje międzyobszarowe podsumowania na ABR przez regułę non-backbone',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF Area 0 / ABR',
      stage1: {
        ticketSummary:
          'Po przecięciu ciemnego włókna (`Hu1/0/49`) między rdzeniami `CORE-A` i `CORE-B` łącza dystrybucyjne w `Area 10` pozostają w stanie `FULL`. Mimo to serwery w `Area 0` przy `CORE-A` (`10.10.0.0/16`) straciły całą łączność z podsiecią WAN w `Area 0` za `CORE-B` (`10.20.0.0/16`).',
        reportedTopology:
          '`CORE-A` (`RID 10.255.0.1`) i `CORE-B` (`RID 10.255.0.2`) współdzielą `Area 0` (`Hu1/0/49` zerwane) oraz pełnią rolę podwójnych ABR do standardowej `Area 10` (`R-DIST1`, `R-DIST2`) w pierścieniu regionalnym.',
        initialConstraints:
          'Połącz podzielone wyspy `Area 0` przez ocalałą ścieżkę `Area 10` bez tworzenia pętli OSPF ani przerywania ruchu w `Area 10` na czas naprawy włókna.'
      },
      stage2Probes: {
        'rt73-probe-abr-lsdb': {
          label: 'Sprawdź sąsiadów `Area 0`, LSA Type-3 w `Area 10` oraz RIB na `CORE-A` dla `10.20.0.0/16`',
          analysis:
            'Kluczowy dowód: przerwanie `Hu1/0/49` podzieliło `Area 0` na dwie rozłączne wyspy! Ponieważ `CORE-A` ma nadal aktywne interfejsy w `Area 0` (`Lo0`/SVI DC), pozostaje ABR (`B-bit`), a RFC 2328 kategorycznie zabrania ABR instalowania LSA Type-3 odebranych przez strefę nie-szkieletową (`Area 10`)!'
        },
        'rt73-probe-area10-type': {
          label: 'Zweryfikuj typ strefy `Area 10`, zdolność tranzytową i uwierzytelnianie na `CORE-A` oraz `CORE-B`',
          analysis:
            'Potwierdzenie: `Area 10` jest strefą normalną (ani Stub, ani NSSA), więc obsługuje awaryjny OSPF `virtual-link` między `10.255.0.1` i `10.255.0.2`.'
        },
        'rt73-probe-bgp-timers': {
          label: 'Sprawdź timery SPF throttle i LSA pacing na `CORE-A`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): algorytm SPF działa poprawnie; brak `10.20.0.0/16` wynika z ochrony przed pętlami Type-3 na ABR.'
        },
        'rt73-probe-cef-drops': {
          label: 'Sprawdź odrzucenia sprzętowe CEF na `CORE-A`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): CEF jedynie odzwierciedla brak wpisu w tablicy RIB po rozdzieleniu `Area 0`.'
        }
      },
      stage3Hypotheses: {
        'rt73-hyp-1': {
          label: 'Zerwanie `Hu1/0/49` podzieliło `Area 0` między `CORE-A` i `CORE-B`; jako aktywne ABR oba routery widzą LSA Type-3 sąsiada w `Area 10`, ale odrzucają je przez regułę anty-pętlową dla stref nie-szkieletowych.',
          feedback: 'Potwierdzone przez `show ip ospf database summary` i `show ip route`: `CORE-A` przechowuje `10.20.0.0` w LSDB `Area 10`, lecz jako ABR jej nie instaluje.'
        },
        'rt73-hyp-2': {
          label: '`R-DIST1` w `Area 10` odfiltrował LSA Type-3, ponieważ `Area 10` to strefa Totally Stubby.',
          feedback: 'Obalone: `CORE-A` odebrał już LSA Type-3 `10.20.0.0` od `CORE-B`, a `show ip ospf` potwierdza typ Normal.'
        },
        'rt73-hyp-3': {
          label: '`CORE-A` i `CORE-B` nie wymieniają LSA z powodu różnych OSPF Process ID.',
          feedback: 'Obalone: OSPF Process ID ma znaczenie wyłącznie lokalne i nie wpływa na akceptację LSA.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt73-act-safe': {
            label: 'Skonfiguruj awaryjnie `area 10 virtual-link` między `CORE-A` (`10.255.0.1`) i `CORE-B` (`10.255.0.2`), aby natychmiast zszyć podzielone `Area 0` przez `Area 10`, a następnie po naprawie / dodaniu zapasowego łącza fizycznego `Area 0` usuń `virtual-link`.',
            feedback: 'Poprawne rozwiązanie: `area 10 virtual-link` tworzy logiczny most `Area 0` przez normalną `Area 10`, przywracając ciągłość szkieletu na czas naprawy włókna.'
          },
          'rt73-act-redist': {
            label: 'Utwórz drugi proces `router ospf 2` na obu rdzeniach z wzajemną redystrybucją `OSPF 1 <-> OSPF 2`.',
            feedback: 'Powoduje groźne pętle wielopunktowej redystrybucji oraz degraduje trasy Intra/Inter-Area do zewnętrznych `E2`.'
          },
          'rt73-act-move-area10': {
            label: 'Przenieś wszystkie serwerowe SVI na `CORE-A` z `Area 0` do `Area 10` w godzinach pracy.',
            feedback: 'Ryzyko masowej przerwy: zmiana strefy zrywa wszystkie sąsiedztwa `Area 0` na `CORE-A`, a `Loopback0` w `Area 0` i tak utrzymuje status ABR.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `Area 10` to strefa Normal (Stub i NSSA nie obsługują `virtual-link`), oraz sprawdź ustawienia uwierzytelniania `Area 0`.',
          'Potwierdź stabilność obu OSPF Router-ID (`10.255.0.1` i `10.255.0.2`) przed uruchomieniem `virtual-link`.'
        ],
        riskWarning: 'OSPF `virtual-link` kieruje ruch rdzeniowy przez tranzytową strefę `Area 10` — nigdy nie zostawiaj go na stałe w produkcji! Usuń `virtual-link` niezwłocznie po przywróceniu fizycznej redundancji `Area 0` w stanie `FULL`.'
      }
    }
  );

  // 74. rt-sim-ospf-nssa-translator-drop
  reg(
    'rt-sim-ospf-nssa-translator-drop',
    {
      title: 'Збій NSSA-трансляції Type-7 у Type-5 через ізольований ABR з Loopback0 в Area 0',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF NSSA / RFC 3101',
      stage1: {
        ticketSummary:
          'Після падіння аплінка `Area 0` на `ABR-2` зовнішні префікси з NSSA-зони `Area 50` (`172.30.40.0/24`) повністю зникли з `CORE-R1` (`Area 0`), хоча сусідній справний `ABR-1` утримує активні суміжності в обох зонах `Area 0` та `Area 50`.',
        reportedTopology:
          '`Area 50` (`area 50 nssa`) зʼєднує `ASBR-LAB` з двома ABR: `ABR-1` (`RID 10.255.0.10`, `Area 0` і `Area 50` активні) та `ABR-2` (`RID 10.255.0.20`, `Loopback0` у `Area 0`, фізичний аплінк `Area 0` `Te1/0/1` Down).',
        initialConstraints:
          'Негайно поверніть поширення Type-5 для `172.30.40.0/24` в `Area 0` без скидання сусідств на `ASBR-LAB` та робочих інтерфейсів `ABR-1`.'
      },
      stage2Probes: {
        'rt74-probe-nssa-state': {
          label: 'Перевірити `NSSA Translator State` і сусідів `Area 0` на `ABR-1` та `ABR-2`',
          analysis:
            'Високосигнальний доказ: через `Loopback0` в `Area 0` маршрутизатор `ABR-2` і далі виставляє прапорець ABR (`B-bit`) в `Area 50`! Маючи `10.255.0.20 > 10.255.0.10`, `ABR-2` виграє вибори транслятора RFC 3101 (`Elected`) і вимикає справний `ABR-1` (`Disabled`), але не має ЖОДНОГО сусіда в `Area 0` для передачі Type-5 LSA!'
        },
        'rt74-probe-lsdb-pbit': {
          label: 'Перевірити прапорець `P-bit` (`Propagate`) у Type-7 LSA на `ASBR-LAB` та наявність Type-5 в `Area 0`',
          analysis:
            'Підтвердження: `ASBR-LAB` коректно виставив `P-bit` (`Type 7/5 translation`), тож збій відбувається виключно через перехоплення ролі транслятора ізольованим `ABR-2`.'
        },
        'rt74-probe-asbr-redist': {
          label: 'Перевірити метрику редистрибуції та `no-redistribution` на `ASBR-LAB`',
          analysis:
            'Марна проба (+6 хв MTTR): Type-7 LSA з прапорцем `P-bit` уже присутній у LSDB `Area 50` на обох ABR.'
        },
        'rt74-probe-mtu-check': {
          label: 'Перевірити MTU та помилки CRC на аплінку `Area 0` маршрутизатора `ABR-1`',
          analysis:
            'Марна проба (+7 хв MTTR): канал `ABR-1` до `CORE-R1` цілком справний — `ABR-1` не надсилає Type-5 лише тому, що його статус транслятора `Disabled`.'
        }
      },
      stage3Hypotheses: {
        'rt74-hyp-1': {
          label: '`ABR-2` утримує `Loopback0` в `Area 0` попри втрату фізичних лінків `Area 0` — тому зберігає статус ABR (`B-bit`), перемагає `ABR-1` (`10.255.0.20 > 10.255.0.10`) як єдиний NSSA-транслятор Type-7->Type-5 і блокує вихід Type-5 в `Area 0`.',
          feedback: 'Підтверджено через `show ip ospf`: `ABR-2` (`Elected`) без сусідів `Area 0` і здоровий `ABR-1` у стані `Disabled`.'
        },
        'rt74-hyp-2': {
          label: 'Зона OSPF NSSA ніколи не транслює Type-7 LSA у Type-5 за наявності двох ABR.',
          feedback: 'Спростовано: за стандартом RFC 3101 за наявності двох ABR транслятором обирається ABR із найвищим Router-ID.'
        },
        'rt74-hyp-3': {
          label: '`ASBR-LAB` потребує `area 50 nssa translate type7 suppress-fa`, щоб `ABR-1` почав трансляцію.',
          feedback: 'Спростовано: `suppress-fa` працює на самому ABR-трансляторі для обнулення `FA` і не впливає на вибір транслятора.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt74-act-safe': {
            label: 'Примусово увімкнути трансляцію на здоровому `ABR-1` через `area 50 nssa translate type7 always` (миттєво повертаючи Type-5 LSA в `Area 0`), а далі відновити фізичний лінк `Area 0` на `ABR-2` або вивести ізольований `Loopback0` з `Area 0`, щоб відірваний вузол не вдавав із себе ABR.',
            feedback: 'Правильне детерміністичне рішення: `translate type7 always` негайно відновлює `172.30.40.0/24` в `Area 0`, а прибирання осиротілого `Loopback0` усуває повторення інциденту.'
          },
          'rt74-act-clear-ospf': {
            label: 'Виконати `clear ip ospf process` одночасно на `ABR-1` та `ABR-2`.',
            feedback: 'Повна перерва без результату: після перезапуску `ABR-2` з `Loopback0` в `Area 0` і більшим RID знову переможе у виборах транслятора!'
          },
          'rt74-act-no-summary': {
            label: 'Додати `area 50 nssa no-summary` лише на `ABR-1`.',
            feedback: 'Придушує Type-3/4 всередину `Area 50` (Totally NSSA) і не примушує `ABR-1` транслювати `Type-7` назовні в `Area 0`.'
          }
        },
        preconditions: [
          'Перевірте, що `ABR-1` має активного `FULL` сусіда в `Area 0` перед примусовою активацією трансляції.',
          'Памʼятайте: режим `always` змушує `ABR-1` транслювати одночасно з `ABR-2` після відновлення `ABR-2` — поверніть автовибори лише після забезпечення фізичного резервування `Area 0` на `ABR-2`.'
        ],
        riskWarning: 'Ніколи не залишайте `Loopback0` в `Area 0` на ABR, що має лише один фізичний лінк до `Area 0`! При падінні цього лінка `Loopback0` утримує `B-bit` активним, ламаючи трансляцію NSSA та міжзоновий транзит.'
      }
    },
    {
      title: 'Błąd translacji OSPF NSSA Type-7 do Type-5 przez osierocony ABR w Area 0',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 OSPF NSSA / RFC 3101',
      stage1: {
        ticketSummary:
          'Po awarii łącza `Area 0` na `ABR-2` zewnętrzne prefiksy ze strefy NSSA `Area 50` (`172.30.40.0/24`) zniknęły z `CORE-R1` (`Area 0`), mimo że drugi zdrowy `ABR-1` nadal utrzymuje aktywne sąsiedztwa w `Area 0` i `Area 50`.',
        reportedTopology:
          '`Area 50` (`area 50 nssa`) łączy `ASBR-LAB` z dwoma ABR: `ABR-1` (`RID 10.255.0.10`, sprawne `Area 0` i `Area 50`) oraz `ABR-2` (`RID 10.255.0.20`, `Loopback0` w `Area 0`, fizyczny uplink `Area 0` `Te1/0/1` Down).',
        initialConstraints:
          'Przywróć natychmiast rozgłaszanie Type-5 dla `172.30.40.0/24` do `Area 0` bez zrywania relacji na `ASBR-LAB` ani produkcyjnych interfejsów `ABR-1`.'
      },
      stage2Probes: {
        'rt74-probe-nssa-state': {
          label: 'Sprawdź `NSSA Translator State` i sąsiadów `Area 0` na `ABR-1` oraz `ABR-2`',
          analysis:
            'Kluczowy dowód: dzięki `Loopback0` w `Area 0` router `ABR-2` wciąż ustawia bit ABR (`B-bit`) w `Area 50`! Ponieważ `10.255.0.20 > 10.255.0.10`, `ABR-2` wygrywa elekcję translatora RFC 3101 (`Elected`) i wyłącza sprawnego `ABR-1` (`Disabled`), lecz nie ma żadnego sąsiada w `Area 0`, by rozesłać LSA Type-5!'
        },
        'rt74-probe-lsdb-pbit': {
          label: 'Sprawdź flagę `P-bit` (`Propagate`) w LSA Type-7 na `ASBR-LAB` oraz obecność Type-5 w `Area 0`',
          analysis:
            'Potwierdzenie: `ASBR-LAB` poprawnie ustawił `P-bit` (`Type 7/5 translation`), co dowodzi, że winę ponosi przejęcie roli translatora przez odizolowany `ABR-2`.'
        },
        'rt74-probe-asbr-redist': {
          label: 'Sprawdź metrykę redystrybucji i `no-redistribution` na `ASBR-LAB`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): LSA Type-7 z flagą `P-bit` znajduje się już w LSDB `Area 50` na obu ABR.'
        },
        'rt74-probe-mtu-check': {
          label: 'Sprawdź MTU i błędy CRC na łączu `Area 0` routera `ABR-1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): połączenie `ABR-1` z `CORE-R1` działa bez błędów — `ABR-1` nie generuje Type-5 wyłącznie przez stan `Disabled`.'
        }
      },
      stage3Hypotheses: {
        'rt74-hyp-1': {
          label: '`ABR-2` zachowuje `Loopback0` w `Area 0` mimo utraty wszystkich fizycznych łącz `Area 0`, dzięki czemu pozostaje ABR (`B-bit`), wygrywa z `ABR-1` (`10.255.0.20 > 10.255.0.10`) elekcję translatora Type-7->Type-5 i więzi przetłumaczone LSA Type-5.',
          feedback: 'Potwierdzone przez `show ip ospf`: `ABR-2` (`Elected`) bez sąsiadów w `Area 0` oraz zdrowy `ABR-1` w stanie `Disabled`.'
        },
        'rt74-hyp-2': {
          label: 'Strefy OSPF NSSA nigdy nie tłumaczą Type-7 do Type-5 przy dwóch ABR.',
          feedback: 'Obalone: w topologii z dwoma ABR standard RFC 3101 wyznacza na translatora ABR z najwyższym Router-ID.'
        },
        'rt74-hyp-3': {
          label: '`ASBR-LAB` wymaga `area 50 nssa translate type7 suppress-fa`, aby `ABR-1` rozpoczął translację.',
          feedback: 'Obalone: `suppress-fa` działa na routerze ABR tłumaczącym LSA do zerowania `FA`, a nie na ASBR.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt74-act-safe': {
            label: 'Wymuś aktywną translację na zdrowym `ABR-1` poleceniem `area 50 nssa translate type7 always` (przywracając LSA Type-5 do `Area 0`), a następnie napraw fizyczne łącze `Area 0` na `ABR-2` lub usuń osierocony `Loopback0` z `Area 0`, aby odizolowany router nie udawał ABR.',
            feedback: 'Poprawne rozwiązanie: `translate type7 always` natychmiast przywraca `172.30.40.0/24` w `Area 0`, a usunięcie samotnego `Loopback0` z `Area 0` zapobiega powtórzeniu usterki.'
          },
          'rt74-act-clear-ospf': {
            label: 'Wykonaj `clear ip ospf process` równocześnie na `ABR-1` i `ABR-2`.',
            feedback: 'Powoduje pełną przerwę bez efektu: po restarcie `ABR-2` z `Loopback0` w `Area 0` i wyższym RID znów przejmie rolę translatora!'
          },
          'rt74-act-no-summary': {
            label: 'Dodaj `area 50 nssa no-summary` tylko na `ABR-1`.',
            feedback: 'Wycina LSA Type-3/4 do wnętrza `Area 50` (Totally NSSA), ale nie wymusza translacji `Type-7` na zewnątrz do `Area 0`.'
          }
        },
        preconditions: [
          'Potwierdź przez `show ip ospf neighbor`, że `ABR-1` ma aktywnego sąsiada `FULL` w `Area 0` przed wymuszeniem translacji.',
          'Pamiętaj, że `always` powoduje jednoczesną translację na `ABR-1` po powrocie `ABR-2` — przywróć automatyczną elekcję dopiero po zapewnieniu fizycznej redundancji `Area 0` na `ABR-2`.'
        ],
        riskWarning: 'Nigdy nie umieszczaj odizolowanego `Loopback0` w `Area 0` na ABR posiadającym tylko jedno fizyczne łącze `Area 0`! Utrata tego łącza pozostawia aktywny `B-bit`, blokując translację NSSA oraz ruch międzyobszarowy.'
      }
    }
  );

  // 75. rt-sim-bgp-ibgp-nexthop-self
  reg(
    'rt-sim-bgp-ibgp-nexthop-self',
    {
      title: 'Префікс iBGP недосяжний через Route Reflector без next-hop-self на ASBR',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / Route Reflector',
      stage1: {
        ticketSummary:
          'Нова партнерська підмережа `198.51.100.0/24`, отримана по eBGP на `ASBR-1`, присутня в `show bgp ipv4 unicast` на `CORE-PE-2`, проте повністю відсутня в таблиці маршрутизації `CORE-PE-2` (`show ip route`), блокуючи трафік кампусу до партнера.',
        reportedTopology:
          '`ISP-X` (`203.0.113.2/30`) --eBGP--> `ASBR-1` (`10.255.0.1`, `AS 65100`) --iBGP--> винесений `RR-1` (`10.255.0.100`) --iBGP--> `CORE-PE-2` (`10.255.0.2`). OSPF анонсує внутрішні loopback-адреси (`10.255.0.0/24`), не включаючи зовнішній DMZ `/30` `203.0.113.0/30`.',
        initialConstraints:
          'Інсталюйте `198.51.100.0/24` у RIB `CORE-PE-2`, не спрямовуючи транзитний трафік даних крізь винесений із площини даних Route Reflector `RR-1`.'
      },
      stage2Probes: {
        'rt75-probe-bgp-detail': {
          label: 'Перевірити BGP-запис `198.51.100.0/24` та розвʼязання Next-Hop на `CORE-PE-2`',
          analysis:
            'Високосигнальний доказ: `ASBR-1` передав зовнішній eBGP `next-hop 203.0.113.2` без змін до `RR-1`, а `RR-1` відбив його до `CORE-PE-2`. Оскільки `203.0.113.0/30` немає в OSPF, `CORE-PE-2` позначає вузол `(inaccessible)`, відмовляє у виборі кращого шляху (`no best path`) і не записує маршрут у RIB.'
        },
        'rt75-probe-asbr-rr-cfg': {
          label: 'Перевірити налаштування `next-hop-self` на `ASBR-1` та `RR-1`',
          analysis:
            'Підтвердження: хтось уже намагався поставити `next-hop-self` на `RR-1`, але в IOS-XE `next-hop-self` на RR змінює лише маршрути від eBGP-сусідів, а НЕ відбиті iBGP! А `next-hop-self all` на винесеному `RR-1` загорнув би весь трафік через контрольний сервер RR.'
        },
        'rt75-probe-rib-failure': {
          label: 'Перевірити `show ip bgp rib-failure` на `CORE-PE-2`',
          analysis:
            'Марна проба (+6 хв MTTR): `rib-failure` показує лише маршрути, що перемогли в BGP (`>`), але програли за AD у RIB; тут `(inaccessible)` зупинився ще до вибору best-path.'
        },
        'rt75-probe-ebgp-multihop': {
          label: 'Перевірити стан eBGP-сесії між `ASBR-1` та `ISP-X`',
          analysis:
            'Марна проба (+7 хв MTTR): зовнішня eBGP-сесія на `ASBR-1` працює штатно.'
        }
      },
      stage3Hypotheses: {
        'rt75-hyp-1': {
          label: '`ASBR-1` не має `next-hop-self` у бік `RR-1`, а `203.0.113.0/30` відсутній в OSPF; звичайний `next-hop-self` на `RR-1` не переписує відбиті iBGP-шляхи, залишаючи `203.0.113.2` `(inaccessible)` на `CORE-PE-2`.',
          feedback: 'Підтверджено через `show bgp ipv4 unicast 198.51.100.0/24` та конфігурації `ASBR-1`/`RR-1`.'
        },
        'rt75-hyp-2': {
          label: '`RR-1` відкинув префікс через збіг `CLUSTER_ID` з `ASBR-1`.',
          feedback: 'Спростовано: `CORE-PE-2` успішно отримав маршрут від `10.255.0.100`, він просто позначений `(inaccessible)`.'
        },
        'rt75-hyp-3': {
          label: 'Адміністративна дистанція iBGP `200` не дозволила записати `198.51.100.0/24` у RIB.',
          feedback: 'Спростовано: конкуруючих маршрутів із меншою AD немає; iBGP `AD 200` стає в RIB за будь-якого валідного best path.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt75-act-safe': {
            label: 'Налаштувати `neighbor 10.255.0.100 next-hop-self` на `ASBR-1` (підставляючи `Loopback0 10.255.0.1` замість DMZ-адреси), прибрати неефективний `next-hop-self` з винесеного `RR-1` і виконати `clear ip bgp 10.255.0.100 soft out` на `ASBR-1`.',
            feedback: 'Правильне детерміністичне рішення: `CORE-PE-2` розвʼязує `10.255.0.1` через OSPF, обирає `>`, інсталює `198.51.100.0/24` і спрямовує пакети напряму на `ASBR-1` в обхід `RR-1`.'
          },
          'rt75-act-rr-all': {
            label: 'Додати `neighbor 10.255.0.2 next-hop-self all` на винесеному `RR-1`.',
            feedback: 'Архітектурна загроза: `next-hop-self all` на винесеному Route Reflector затягує весь транзитний трафік підприємства на маршрутизатор площини керування RR!'
          },
          'rt75-act-redist-bgp': {
            label: 'Редистрибувати таблицю eBGP з `ASBR-1` в OSPF `Area 0`.',
            feedback: 'Небезпечний антипатерн: заливання eBGP-префіксів у OSPF перевантажує LSDB/SPF і руйнує керованість політик BGP.'
          }
        },
        preconditions: [
          'Переконайтеся, що `Loopback0` на `ASBR-1` (`10.255.0.1/32`) анонсується в OSPF `Area 0` і досяжна з `CORE-PE-2`.',
          'Перевірте, що сесія `ASBR-1 <-> RR-1` використовує `update-source Loopback0` перед активацією `next-hop-self`.'
        ],
        riskWarning: 'Ніколи не застосовуйте `next-hop-self all` на винесеному з тракту даних Route Reflector! Змінювати `NEXT_HOP` мають виключно крайові ASBR (або RR, що фізично стоять у тракті даних).'
      }
    },
    {
      title: 'Prefiks iBGP nieosiągalny za Route Reflectorem przez brak next-hop-self na ASBR',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / Route Reflector',
      stage1: {
        ticketSummary:
          'Nowa podsieć partnerska `198.51.100.0/24` odbierana przez eBGP na `ASBR-1` widnieje w `show bgp ipv4 unicast` na `CORE-PE-2`, ale całkowicie brakuje jej w tablicy routingu `CORE-PE-2` (`show ip route`), odcinając ruch kampusu do partnera.',
        reportedTopology:
          '`ISP-X` (`203.0.113.2/30`) --eBGP--> `ASBR-1` (`10.255.0.1`, `AS 65100`) --iBGP--> pozaścieżkowy `RR-1` (`10.255.0.100`) --iBGP--> `CORE-PE-2` (`10.255.0.2`). OSPF rozgłasza wewnętrzne adresy loopback (`10.255.0.0/24`), pomijając zewnętrzny DMZ `/30` `203.0.113.0/30`.',
        initialConstraints:
          'Zainstaluj `198.51.100.0/24` w tablicy RIB `CORE-PE-2` bez kierowania ruchu tranzytowego przez router kontrolny Route Reflector `RR-1`.'
      },
      stage2Probes: {
        'rt75-probe-bgp-detail': {
          label: 'Sprawdź wpis BGP `198.51.100.0/24` i rozwiązywalność Next-Hop na `CORE-PE-2`',
          analysis:
            'Kluczowy dowód: `ASBR-1` pozostawił zewnętrzny `next-hop 203.0.113.2` do `RR-1`, a `RR-1` odbił trasę do `CORE-PE-2`. Ponieważ `203.0.113.0/30` nie ma w OSPF, `CORE-PE-2` oznacza adres jako `(inaccessible)`, nie wybiera najlepszej trasy (`no best path`) i nie wpisuje jej do RIB.'
        },
        'rt75-probe-asbr-rr-cfg': {
          label: 'Zweryfikuj konfigurację `next-hop-self` na `ASBR-1` oraz `RR-1`',
          analysis:
            'Potwierdzenie: ktoś dodał `next-hop-self` na `RR-1`, co w IOS-XE zmienia wyłącznie trasy od sąsiadów eBGP, a NIE trasy odbite po iBGP! Natomiast `next-hop-self all` na pozaścieżkowym `RR-1` przepuściłoby ruch danych przez RR.'
        },
        'rt75-probe-rib-failure': {
          label: 'Sprawdź `show ip bgp rib-failure` na `CORE-PE-2`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): `rib-failure` wykazuje tylko trasy wybrane jako najlepsze (`>`), które przegrały z niższym AD w RIB; tutaj `(inaccessible)` zatrzymuje selekcję wcześniej.'
        },
        'rt75-probe-ebgp-multihop': {
          label: 'Sprawdź stan sesji eBGP między `ASBR-1` a `ISP-X`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): zewnętrzna sesja eBGP na `ASBR-1` jest w pełni stabilna.'
        }
      },
      stage3Hypotheses: {
        'rt75-hyp-1': {
          label: '`ASBR-1` nie ma `next-hop-self` w stronę `RR-1`, a `203.0.113.0/30` nie istnieje w OSPF; zwykły `next-hop-self` na `RR-1` nie modyfikuje odbitych tras iBGP, pozostawiając `203.0.113.2` `(inaccessible)` na `CORE-PE-2`.',
          feedback: 'Potwierdzone przez `show bgp ipv4 unicast 198.51.100.0/24` oraz konfiguracje `ASBR-1` i `RR-1`.'
        },
        'rt75-hyp-2': {
          label: '`RR-1` odrzucił trasę przez kolizję `CLUSTER_ID` z `ASBR-1`.',
          feedback: 'Obalone: `CORE-PE-2` poprawnie odebrał prefiks od `10.255.0.100` — widnieje w tabeli BGP jako `(inaccessible)`.'
        },
        'rt75-hyp-3': {
          label: 'Dystans administracyjny iBGP `200` zablokował wpis `198.51.100.0/24` w RIB.',
          feedback: 'Obalone: brak konkurencyjnej trasy o niższym AD; iBGP `AD 200` instaluje się w RIB dla każdej ważnej trasy `>`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt75-act-safe': {
            label: 'Skonfiguruj `neighbor 10.255.0.100 next-hop-self` na `ASBR-1` (nadpisując `NEXT_HOP` na osiągalny w OSPF `Loopback0 10.255.0.1`), usuń nieskuteczne `next-hop-self` z pozaścieżkowego `RR-1` i wykonaj `clear ip bgp 10.255.0.100 soft out` na `ASBR-1`.',
            feedback: 'Poprawne rozwiązanie: `CORE-PE-2` rozwiązuje `10.255.0.1` przez OSPF, wybiera `>`, instaluje `198.51.100.0/24` i kieruje ruch bezpośrednio do `ASBR-1` z pominięciem `RR-1`.'
          },
          'rt75-act-rr-all': {
            label: 'Włącz `neighbor 10.255.0.2 next-hop-self all` na pozaścieżkowym `RR-1`.',
            feedback: 'Zagrożenie architektoniczne: `next-hop-self all` na Route Reflectorze poza ścieżką danych wciąga cały ruch tranzytowy na płaszczyznę sterowania RR!'
          },
          'rt75-act-redist-bgp': {
            label: 'Zredystrybuuj pełne trasy eBGP z `ASBR-1` do OSPF `Area 0`.',
            feedback: 'Groźny antywzorzec: wstrzykiwanie tras eBGP do OSPF przeciąża LSDB/SPF i niszczy kontrolę polityk BGP.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `Loopback0` `ASBR-1` (`10.255.0.1/32`) jest rozgłaszany w OSPF `Area 0` i osiągalny z `CORE-PE-2`.',
          'Sprawdź, czy `ASBR-1` nawiązuje sesję z `RR-1` przez `update-source Loopback0` przed włączeniem `next-hop-self`.'
        ],
        riskWarning: 'Nigdy nie stosuj `next-hop-self all` na Route Reflectorze BGP stojącym poza ścieżką danych! Zmianę `NEXT_HOP` powinny wykonywać routery brzegowe ASBR (lub RR pracujące bezpośrednio w torze danych).'
      }
    }
  );

  // 76. rt-sim-bgp-rr-cluster-hotpotato
  reg(
    'rt-sim-bgp-rr-cluster-hotpotato',
    {
      title: 'IGP-перспектива Route Reflector приховує локальний вихід і спричиняє трансатлантичний гак',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP RR / ADD-PATH',
      stage1: {
        ticketSummary:
          'Лондонські користувачі (`LON-PE2`) при зверненні до резервованого префікса `10.180.0.0/16` ідуть крізь перевантажений `90 ms` трансатлантичний WAN до `NYC-PE1` замість локального виходу `LON-PE1` (`1 ms`), попри однакові `LOCAL_PREF` і довжину `AS_PATH`.',
        reportedTopology:
          'Єдина `AS 65100`: Лондон (`LON-PE1` `10.255.1.1`, `LON-PE2` `10.255.1.2`, OSPF-вартість `10`) і Нью-Йорк (`NYC-PE1` `10.255.2.1`) підключені як iBGP-клієнти до центрального `RR-NYC` (`10.255.2.100`, `Cluster ID 10.255.2.100`) у Нью-Йорку (OSPF-вартість `10` до `NYC-PE1`, `1200` до `LON-PE1`).',
        initialConstraints:
          'Поверніть локальну маршрутизацію hot-potato (`LON -> LON-PE1`, `NYC -> NYC-PE1`) без втрати автоматичного резервування `LON <-> NYC`.'
      },
      stage2Probes: {
        'rt76-probe-rr-paths': {
          label: 'Порівняти кандидати BGP на `RR-NYC` з відбитими шляхами на `LON-PE2`',
          analysis:
            'Високосигнальний доказ: стандартний Route Reflector обирає кращий шлях зі **своєї власної IGP-перспективи** й анонсує лише ОДНОГО переможця! Оскільки `RR-NYC` розташований у Нью-Йорку (`metric 10` до `NYC-PE1` проти `1200` до `LON-PE1`), він обирає `NYC-PE1` і приховує `LON-PE1` від `LON-PE2`.'
        },
        'rt76-probe-cluster-addpath': {
          label: 'Перевірити `CLUSTER_LIST`, `Cluster ID` та підтримку BGP `additional-paths` на `RR-NYC` і `LON-PE2`',
          analysis:
            'Підтвердження: жодних петель `CLUSTER_LIST` немає — сліпа зона виникає виключно через відсутність локального RR у Лондоні або BGP `ADD-PATH` (`RFC 7911`).'
        },
        'rt76-probe-med-lp': {
          label: 'Перевірити `LOCAL_PREF` та `MED` на `LON-PE1` і `NYC-PE1`',
          analysis:
            'Марна проба (+6 хв MTTR): рівні атрибути доходять аж до кроку 8 (IGP-метрика до next-hop), де центральний `RR-NYC` розриває нічию на користь Нью-Йорка.'
        },
        'rt76-probe-mtu-wan': {
          label: 'Перевірити черги QoS та втрати на трансатлантичному WAN',
          analysis:
            'Марна проба (+7 хв MTTR): завантаження WAN — лише наслідок зайвого гаку через RR, а не фізична проблема.'
        }
      },
      stage3Hypotheses: {
        'rt76-hyp-1': {
          label: 'Центральний `RR-NYC` оцінює крок 8 BGP (`IGP metric to NEXT_HOP`) із Нью-Йорка (`10` до `NYC-PE1` проти `1200` до `LON-PE1`) і відбиває лише одного переможця `NYC-PE1` (`Cluster 10.255.2.100`), приховуючи `LON-PE1` від `LON-PE2`.',
          feedback: 'Підтверджено `show bgp` на `RR-NYC` і `LON-PE2`: `LON-PE2` отримує лише `NYC-PE1`, хоча перебуває в `metric 10` від `LON-PE1`.'
        },
        'rt76-hyp-2': {
          label: '`LON-PE2` відкинув шлях `LON-PE1` через збіг `ORIGINATOR_ID` і `Cluster ID`.',
          feedback: 'Спростовано: `RR-NYC` узагалі не відправляв маршрут `LON-PE1` на `LON-PE2`.'
        },
        'rt76-hyp-3': {
          label: '`LON-PE1` забув налаштувати `next-hop-self` у бік `RR-NYC`.',
          feedback: 'Спростовано: `RR-NYC` містить валідний шлях `LON-PE1` з `NEXT_HOP 10.255.1.1 (metric 1200)`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt76-act-safe': {
            label: 'Увімкнути BGP `additional-paths send receive` + `bgp additional-paths select best 2` на `RR-NYC` та `ADD-PATH receive` на `LON-PE2`/`NYC-PE2` (або розгорнути регіональний Route Reflector у Лондоні з власним Cluster ID), щоб `LON-PE2` бачив обидва виходи й обирав ближній `LON-PE1` за локальною IGP-метрикою `10`.',
            feedback: 'Правильне детерміністичне рішення: передача обох кандидатів через `ADD-PATH` (або локальні RR) повертає чесний hot-potato вибір зі збереженням миттєвого резервування через `NYC-PE1`.'
          },
          'rt76-act-bump-lp': {
            label: 'Підняти `LOCAL_PREF 200` глобально на `LON-PE1`.',
            feedback: 'Вивертає асиметрію навпаки: змушує користувачів із Нью-Йорка ходити через Атлантику в Лондон!'
          },
          'rt76-act-static-lon': {
            label: 'Прописати статичний маршрут `ip route 10.180.0.0 255.255.0.0 10.255.1.1` на `LON-PE2`.',
            feedback: 'Ламає резервування: при втраті зовнішньої eBGP-сесії на `LON-PE1` трафік Лондона назавжди падатиме в «чорну діру».'
          }
        },
        preconditions: [
          'Переконайтеся, що всі цільові PE підтримують RFC 7911 `ADD-PATH`, і врахуйте, що узгодження нової capability перезавантажує BGP-сесію — плануйте у вікні змін або через окремий регіональний RR.',
          'Оцініть памʼять BGP RIB перед `select all` на повній таблиці інтернету (`select best 2` надійно обмежує обсяг).'
        ],
        riskWarning: 'Увімкнення capability `additional-paths` рве та наново встановлює iBGP-сесії! Плануйте активацію у вікні робіт або паралельно вводьте регіональний RR перед виведенням старих пірингів.'
      }
    },
    {
      title: 'Perspektywa IGP Route Reflectora ukrywa lokalne wyjście wywołując transatlantycki detour',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP RR / ADD-PATH',
      stage1: {
        ticketSummary:
          'Użytkownicy w Londynie (`LON-PE2`) łączący się z redundantnym prefiksem `10.180.0.0/16` przechodzą przez obciążony `90 ms` link transatlantycki do `NYC-PE1` zamiast lokalnego wyjścia `LON-PE1` (`1 ms`), mimo identycznych `LOCAL_PREF` i długości `AS_PATH`.',
        reportedTopology:
          'Pojedynczy `AS 65100`: Londyn (`LON-PE1` `10.255.1.1`, `LON-PE2` `10.255.1.2`, koszt OSPF `10`) i Nowy Jork (`NYC-PE1` `10.255.2.1`) są klientami iBGP scentralizowanego `RR-NYC` (`10.255.2.100`, `Cluster ID 10.255.2.100`) w Nowym Jorku (koszt OSPF `10` do `NYC-PE1`, `1200` do `LON-PE1`).',
        initialConstraints:
          'Przywróć lokalny routing hot-potato (`LON -> LON-PE1`, `NYC -> NYC-PE1`) przy zachowaniu automatycznego przełączenia awaryjnego `LON <-> NYC`.'
      },
      stage2Probes: {
        'rt76-probe-rr-paths': {
          label: 'Porównaj trasy kandydujące BGP na `RR-NYC` ze ścieżkami odbieranymi przez `LON-PE2`',
          analysis:
            'Kluczowy dowód: standardowy Route Reflector wybiera najlepszą ścieżkę z **własnej perspektywy IGP** i odbija wyłącznie JEDNEGO zwycięzcę! Ponieważ `RR-NYC` stoi w Nowym Jorku (`metric 10` do `NYC-PE1` vs `1200` do `LON-PE1`), wybiera `NYC-PE1` i ukrywa `LON-PE1` przed `LON-PE2`.'
        },
        'rt76-probe-cluster-addpath': {
          label: 'Sprawdź `CLUSTER_LIST`, `Cluster ID` i negocjację BGP `additional-paths` na `RR-NYC` oraz `LON-PE2`',
          analysis:
            'Potwierdzenie: brak jakichkolwiek pętli `CLUSTER_LIST` — problem wynika wyłącznie z braku regionalnego RR w Londynie lub funkcji BGP `ADD-PATH` (`RFC 7911`).'
        },
        'rt76-probe-med-lp': {
          label: 'Zweryfikuj `LOCAL_PREF` i `MED` na `LON-PE1` oraz `NYC-PE1`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): równe atrybuty docierają aż do kroku 8 (metryka IGP do next-hop), gdzie centralny `RR-NYC` rozstrzyga remis na korzyść Nowego Jorku.'
        },
        'rt76-probe-mtu-wan': {
          label: 'Sprawdź kolejki QoS i straty pakietów na łączu transatlantyckim WAN',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): wysycone łącze WAN jest jedynie skutkiem nadmiarowego ruchu z Londynu.'
        }
      },
      stage3Hypotheses: {
        'rt76-hyp-1': {
          label: 'Scentralizowany `RR-NYC` ocenia krok 8 BGP (`IGP metric to NEXT_HOP`) z Nowego Jorku (`10` do `NYC-PE1` vs `1200` do `LON-PE1`) i rozsyła tylko jedną trasę `NYC-PE1` (`Cluster 10.255.2.100`), ukrywając `LON-PE1` przed `LON-PE2`.',
          feedback: 'Potwierdzone przez `show bgp` na `RR-NYC` vs `LON-PE2`: `LON-PE2` otrzymuje wyłącznie `NYC-PE1`, choć ma `metric 10` do `LON-PE1`.'
        },
        'rt76-hyp-2': {
          label: '`LON-PE2` odrzucił trasę `LON-PE1`, gdyż `ORIGINATOR_ID` pokrywał się z `Cluster ID`.',
          feedback: 'Obalone: `RR-NYC` w ogóle nie wysłał ścieżki `LON-PE1` do `LON-PE2`.'
        },
        'rt76-hyp-3': {
          label: '`LON-PE1` nie ustawił `next-hop-self` w stronę `RR-NYC`.',
          feedback: 'Obalone: `RR-NYC` posiada poprawny wpis `LON-PE1` z `NEXT_HOP 10.255.1.1 (metric 1200)`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt76-act-safe': {
            label: 'Włącz BGP `additional-paths send receive` + `bgp additional-paths select best 2` na `RR-NYC` oraz `ADD-PATH receive` na `LON-PE2`/`NYC-PE2` (lub wdróż regionalny Route Reflector w Londynie z odrębnym Cluster ID), aby `LON-PE2` otrzymywał oba wyjścia i wybierał lokalny `LON-PE1` przez lokalny koszt IGP `10`.',
            feedback: 'Poprawne rozwiązanie: przekazanie wielu ścieżek przez `ADD-PATH` (lub lokalne RR) przywraca właściwy routing hot-potato przy zachowaniu automatycznego failoveru na `NYC-PE1`.'
          },
          'rt76-act-bump-lp': {
            label: 'Ustaw globalnie `LOCAL_PREF 200` na `LON-PE1`.',
            feedback: 'Odwraca problem: wymusza na użytkownikach z Nowego Jorku ruch przez Atlantyk do Londynu!'
          },
          'rt76-act-static-lon': {
            label: 'Dodaj trasę statyczną `ip route 10.180.0.0 255.255.0.0 10.255.1.1` na `LON-PE2`.',
            feedback: 'Łamie redundancję: awaria eBGP na `LON-PE1` przy działającym `Lo0` uwięzi ruch Londynu w czarnej dziurze.'
          }
        },
        preconditions: [
          'Sprawdź obsługę RFC 7911 `ADD-PATH` na wszystkich docelowych PE i pamiętaj, że negocjacja nowej capability zrywa i ponownie zestawia sesje iBGP — zaplanuj okno zmian lub wdróż równoległy regionalny RR.',
          'Zweryfikuj zapas pamięci BGP RIB przed użyciem `select all` dla pełnej tablicy DFZ (`select best 2` bezpiecznie ogranicza zużycie).'
        ],
        riskWarning: 'Negocjacja nowej zdolności BGP `additional-paths` resetuje sesje iBGP! Wdróż zmianę w oknie serwisowym albo dostaw lokalny RR obok istniejących sesji przed ich przełączeniem.'
      }
    }
  );

  // 77. rt-sim-bgp-med-diff-as-asymmetry
  reg(
    'rt-sim-bgp-med-diff-as-asymmetry',
    {
      title: 'Асиметрія Dual-ISP через пропуск між-AS MED без always-compare-med і deterministic-med',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP MED / Dual-ISP',
      stage1: {
        ticketSummary:
          'TCP-сесії користувачів до партнерської підмережі `198.18.40.0/24` рвуться на периметрових stateful-фаєрволах. Вхідний трафік приходить від `ISP-B` (`AS 3356`), тоді як `EDGE-R1` шле вихідні пакети через `ISP-A` (`AS 174`), хоча `ISP-B` анонсує значно менший `MED 20` проти `MED 500` у `ISP-A`.',
        reportedTopology:
          'Підприємство `AS 65100` (`EDGE-R1` -> `ISP-A AS 174`, `EDGE-R2` -> `ISP-B AS 3356`, iBGP `10.255.0.1 <-> 10.255.0.2`). Партнер `AS 64500` передає `198.18.40.0/24` з `MED 500` через `ISP-A` і `MED 20` через `ISP-B`.',
        initialConstraints:
          'Узгодьте вихідний вибір маршруту між `EDGE-R1` і `EDGE-R2` симетрично без ризику iBGP-петель маршрутизації.'
      },
      stage2Probes: {
        'rt77-probe-bgp-med': {
          label: 'Перевірити вибір кращого шляху BGP і значення MED для `198.18.40.0/24` на `EDGE-R1` і `EDGE-R2`',
          analysis:
            'Високосигнальний доказ: за RFC 4271 BGP за замовчуванням порівнює `MED` ЛИШЕ між шляхами з однаковим першим номером AS в `AS_PATH`! Оскільки шлях 1 починається з `174`, а шлях 2 — з `3356`, `EDGE-R1` пропускає крок 6 (`MED 500` vs `20`) і переходить до кроку 7 (`eBGP > iBGP`), направляючи трафік через `ISP-A` (`MED 500`), поки `EDGE-R2` іде через `ISP-B` (`MED 20`)!'
        },
        'rt77-probe-firewall-drops': {
          label: 'Перевірити логи stateful-фаєрволу та конфігурацію `MED` на всіх iBGP-вузлах',
          analysis:
            'Підтвердження: відсутність `bgp always-compare-med` та `bgp deterministic-med` змушує `EDGE-R1` обирати власний eBGP-лінк `ISP-A`, розриваючи симетрію сесій на фаєрволах.'
        },
        'rt77-probe-aspath-prepend': {
          label: 'Перевірити, чи не додавав `ISP-A` зайвих AS-prepend на `198.18.40.0/24`',
          analysis:
            'Марна проба (+6 хв MTTR): довжина `AS_PATH` однакова (`2` хопи), що лише підтверджує пропуск оцінки `MED` між різними AS.'
        },
        'rt77-probe-rpki-check': {
          label: 'Перевірити статус RPKI для `198.18.40.0/24`',
          analysis:
            'Марна проба (+7 хв MTTR): обидва шляхи валідні й присутні в таблиці BGP.'
        }
      },
      stage3Hypotheses: {
        'rt77-hyp-1': {
          label: 'Оскільки `ISP-A (AS 174)` та `ISP-B (AS 3356)` мають різні сусідні AS, BGP пропускає порівняння `MED` (`500` проти `20`) без `bgp always-compare-med` + `bgp deterministic-med` на всіх вузлах `AS 65100`, тож `EDGE-R1` асиметрично обирає власний eBGP `ISP-A`.',
          feedback: 'Підтверджено через `show bgp`: `174 64500` (`MED 500`, `external`) виграє у `3356 64500` (`MED 20`, `internal`) саме через вимкнене порівняння між-AS MED.'
        },
        'rt77-hyp-2': {
          label: '`EDGE-R1` не бачив `MED 20`, оскільки `ISP-B` скинув атрибут на виході eBGP.',
          feedback: 'Спростовано: `EDGE-R1` чітко показує `metric 20` у шляху `3356 64500`, отриманому від `EDGE-R2`.'
        },
        'rt77-hyp-3': {
          label: 'iBGP `AD 200` перебиває eBGP `AD 20` ще до порівняння атрибута `MED`.',
          feedback: 'Спростовано: BGP порівнює атрибути (`LP -> AS_PATH -> Origin -> MED -> eBGP>iBGP`) ДО перевірки AD у RIB.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt77-act-safe': {
            label: 'Увімкнути ОБИДВА параметри `bgp always-compare-med` та `bgp deterministic-med` ідентично на ВСІХ маршрутизаторах BGP в `AS 65100` (`EDGE-R1`, `EDGE-R2`, RR) — або нормувати вибір між ISP явним вхідним `local-preference` у `route-map`, якщо зовнішнім MED не можна довіряти.',
            feedback: 'Правильне детерміністичне рішення: одночасне застосування `always-compare-med` і `deterministic-med` у всій AS гарантує, що і `EDGE-R1`, і `EDGE-R2` синхронно оберуть `MED 20` (`ISP-B`) без залежності від порядку сесій.'
          },
          'rt77-act-one-router': {
            label: 'Увімкнути `bgp always-compare-med` лише на `EDGE-R1` (не чіпаючи `EDGE-R2`).',
            feedback: 'Ризик петлі маршрутизації: неузгоджені правила MED між вузлами однієї AS призводять до конфліктуючих виборів best path і циклів пересилання!'
          },
          'rt77-act-maxpaths': {
            label: 'Увімкнути `maximum-paths eibgp 2` на `EDGE-R1` для одночасного балансування через обох ISP.',
            feedback: 'Поглиблює асиметрію фаєрволів: ECMP розкидає пакети одного TCP-зʼєднання через різні периметрові фаєрволи.'
          }
        },
        preconditions: [
          'Складіть повний перелік усіх BGP-маршрутизаторів в `AS 65100`, щоб зміни `always-compare-med` і `deterministic-med` були атомарними по всій AS.',
          'Перевірте, чи не прилітають від `ISP-A`/`ISP-B` випадкові внутрішні IGP-метрики у полі MED (інакше краще керувати виходом через `local-preference`).'
        ],
        riskWarning: 'Ніколи не вмикайте `bgp always-compare-med` лише на частині маршрутизаторів AS і завжди поєднуйте його з `bgp deterministic-med`! Без `deterministic-med` оцінка залежить від віку сесій і може породити стійку осциляцію/петлю в iBGP.'
      }
    },
    {
      title: 'Asymetria Dual-ISP przez pomijanie MED między różnymi AS bez always-compare-med',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP MED / Dual-ISP',
      stage1: {
        ticketSummary:
          'Sesje TCP użytkowników do sieci partnerskiej `198.18.40.0/24` zrywają się na stanowych firewallach brzegowych. Ruch powrotny wraca przez `ISP-B` (`AS 3356`), natomiast `EDGE-R1` kieruje ruch wychodzący przez `ISP-A` (`AS 174`), mimo że `ISP-B` rozgłasza znacznie niższy `MED 20` wobec `MED 500` od `ISP-A`.',
        reportedTopology:
          'Przedsiębiorstwo `AS 65100` (`EDGE-R1` -> `ISP-A AS 174`, `EDGE-R2` -> `ISP-B AS 3356`, iBGP `10.255.0.1 <-> 10.255.0.2`). Partner `AS 64500` wysyła `198.18.40.0/24` z `MED 500` przez `ISP-A` oraz `MED 20` przez `ISP-B`.',
        initialConstraints:
          'Ujednolić wychodzący wybór trasy BGP na `EDGE-R1` i `EDGE-R2` symetrycznie bez ryzyka pętli routingu iBGP.'
      },
      stage2Probes: {
        'rt77-probe-bgp-med': {
          label: 'Sprawdź selekcję ścieżki BGP i wartości MED dla `198.18.40.0/24` na `EDGE-R1` oraz `EDGE-R2`',
          analysis:
            'Kluczowy dowód: zgodnie z RFC 4271 BGP domyślnie porównuje `MED` WYŁĄCZNIE między ścieżkami mającymi identyczny pierwszy AS w `AS_PATH`! Ponieważ pierwsza zaczyna się od `174`, a druga od `3356`, `EDGE-R1` pomija krok 6 (`MED 500` vs `20`) i w kroku 7 wybiera lokalne `eBGP > iBGP` przez `ISP-A`, gdy `EDGE-R2` wysyła przez `ISP-B`!'
        },
        'rt77-probe-firewall-drops': {
          label: 'Sprawdź logi stanowego firewalla i konfigurację `MED` na wszystkich routerach iBGP',
          analysis:
            'Potwierdzenie: brak `bgp always-compare-med` i `bgp deterministic-med` powoduje asymetryczne preferowanie `ISP-A` na `EDGE-R1` mimo wyższego MED.'
        },
        'rt77-probe-aspath-prepend': {
          label: 'Zweryfikuj, czy `ISP-A` dodał AS-path prepend dla `198.18.40.0/24`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): równe długości `AS_PATH` (`2` skoki) potwierdzają przejście do oceny `MED` i jego pominięcie między różnymi AS.'
        },
        'rt77-probe-rpki-check': {
          label: 'Sprawdź status walidacji RPKI dla `198.18.40.0/24`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): obie trasy są ważne i widnieją w tablicy BGP.'
        }
      },
      stage3Hypotheses: {
        'rt77-hyp-1': {
          label: 'Ponieważ `ISP-A (AS 174)` i `ISP-B (AS 3356)` mają różne sąsiednie numery AS, BGP pomija porównanie `MED` (`500` vs `20`) bez `bgp always-compare-med` + `bgp deterministic-med` na wszystkich routerach `AS 65100`, więc `EDGE-R1` wybiera lokalne eBGP `ISP-A`.',
          feedback: 'Potwierdzone przez `show bgp`: `174 64500` (`MED 500`, `external`) wygrywa z `3356 64500` (`MED 20`, `internal`) właśnie przez domyślne pomijanie MED między różnymi AS.'
        },
        'rt77-hyp-2': {
          label: '`EDGE-R1` zignorował `MED 20`, ponieważ `ISP-B` wyzerował atrybut na styku eBGP.',
          feedback: 'Obalone: `EDGE-R1` wyświetla wyraźnie `metric 20` dla ścieżki `3356 64500` od `EDGE-R2`.'
        },
        'rt77-hyp-3': {
          label: 'Dystans `AD 200` dla iBGP zawsze wygrywa przed sprawdzeniem `MED` z eBGP `AD 20`.',
          feedback: 'Obalone: BGP ocenia atrybuty (`LP -> AS_PATH -> Origin -> MED -> eBGP>iBGP`) ZANIM dystans administracyjny zadecyduje o wpisie do RIB.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt77-act-safe': {
            label: 'Wdróż OBIE dyrektywy `bgp always-compare-med` i `bgp deterministic-med` spójnie na WSZYSTKICH routerach BGP w `AS 65100` (`EDGE-R1`, `EDGE-R2`, RR) — lub kontroluj wyjście do obu ISP jawną polityką wejściową `local-preference` w `route-map`, jeśli zewnętrzne MED nie są godne zaufania.',
            feedback: 'Poprawne rozwiązanie: spójne włączenie `always-compare-med` oraz `deterministic-med` w całym AS gwarantuje, że oba routery zgodnie wybiorą `MED 20` (`ISP-B`) bez wahań zależnych od kolejności sesji.'
          },
          'rt77-act-one-router': {
            label: 'Włącz `bgp always-compare-med` wyłącznie na `EDGE-R1`, pozostawiając `EDGE-R2` bez zmian.',
            feedback: 'Zagrożenie pętlą routingu: niespójna konfiguracja `always-compare-med` wewnątrz tego samego AS może spowodować sprzeczne decyzje best-path i pętlę pakietów!'
          },
          'rt77-act-maxpaths': {
            label: 'Włącz `maximum-paths eibgp 2` na `EDGE-R1`, aby wysyłać ruch przez obu ISP równocześnie.',
            feedback: 'Pogłębia asymetrię firewalli: ECMP rozszczepia przepływy TCP między niezależnymi zaporami brzegowymi.'
          }
        },
        preconditions: [
          'Zinwentaryzuj wszystkie routery BGP w `AS 65100`, aby wdrożyć `bgp always-compare-med` i `bgp deterministic-med` atomowo w całym AS.',
          'Upewnij się, że `ISP-A`/`ISP-B` nie przekazują losowych metryk wewnętrznego IGP w polu MED (w przeciwnym razie użyj wejściowego `local-preference`).'
        ],
        riskWarning: 'Nigdy nie włączaj `bgp always-compare-med` tylko na wybranych routerach swojego AS i zawsze paruj go z `bgp deterministic-med`! Brak `deterministic-med` uzależnia wynik od kolejności zestawiania sesji i może wywołać trwałe pętle/oscylacje iBGP.'
      }
    }
  );

  // 78. rt-sim-bgp-gr-bfd-software-blackhole
  reg(
    'rt-sim-bgp-gr-bfd-software-blackhole',
    {
      title: 'Перемикання SSO ламає BGP Graceful Restart через програмний BFD без C-bit',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP GR / BFD SSO',
      stage1: {
        ticketSummary:
          'Під час планового `redundancy force-switchover` на двомодульному `EDGE-CORE` (з увімкненим `bgp graceful-restart`) сусід `CORE-PEER` миттєво очистив усі BGP-маршрути на `38 секунд` замість утримання stale-записів на час `12-секундного` перемикання RP.',
        reportedTopology:
          '`EDGE-CORE` (`ASR1006-X` Dual-RP SSO, `10.1.0.1`) <--10G P2P (`Te0/0/0`)--> `CORE-PEER` (`10.1.0.2`). Обидва мають `bgp graceful-restart` ТА `neighbor ... fall-over bfd` (`50ms x 3`).',
        initialConstraints:
          'Збережіть швидке виявлення обривів там, де є апаратна підтримка, АБО поверніть безперебійний BGP Graceful Restart (`NSF/SSO`) під час перемикання RP без `38s` втрати маршрутів.'
      },
      stage2Probes: {
        'rt78-probe-bfd-cbit': {
          label: 'Перевірити `BFD C-bit` (`Control-Plane Independent`), таймери та логи перемикання на `CORE-PEER`',
          analysis:
            'Високосигнальний доказ: BFD-сесія на `EDGE-CORE` працювала з **`C-bit = 0`** (залежна від активного RP). Через `150ms` після старту перемикання SSO BFD сплив і передав сигнал падіння у `fall-over bfd`, змусивши `CORE-PEER` миттєво розірвати BGP та **видалити stale-маршрути** всупереч 120s таймеру BGP Graceful Restart!'
        },
        'rt78-probe-bgp-gr': {
          label: 'Перевірити узгодження BGP Graceful Restart та стан NSF на `EDGE-CORE` і `CORE-PEER`',
          analysis:
            'Підтвердження: BGP GR узгоджено чисто (`120s`/`360s`), що доводить: саме не-C-bit `fall-over bfd` перебив утримання stale-шляхів під час переходу RP.'
        },
        'rt78-probe-sso-sync': {
          label: 'Перевірити синхронізацію SSO RP та версію IOS-XE на `EDGE-CORE`',
          analysis:
            'Марна проба (+6 хв MTTR): SSO-синхронізація шасі була справною; збій спричинив програмний BFD (`C-bit=0`) під час короткої паузи перемикання.'
        },
        'rt78-probe-ospf-lsa': {
          label: 'Перевірити статус OSPF NSF/GR на `EDGE-CORE`',
          analysis:
            'Марна проба (+7 хв MTTR): очищені префікси переносилися через BGP, а не OSPF.'
        }
      },
      stage3Hypotheses: {
        'rt78-hyp-1': {
          label: 'BFD працював без апаратного прапорця `C-bit=1` (`50ms x 3`), тож під час перемикання RP SSO він впав за `150ms`, а `fall-over bfd` змусив `CORE-PEER` негайно скинути всі маршрути BGP замість утримання `Stale` записів GR.',
          feedback: 'Підтверджено через `show bfd neighbors details` (`C-bit: 0`) та syslog (`Down BFD adjacency down` на `+155ms` попри активний GR).'
        },
        'rt78-hyp-2': {
          label: 'BGP Graceful Restart узагалі не узгодився між `EDGE-CORE` та `CORE-PEER`.',
          feedback: 'Спростовано: `show ip bgp neighbors` показує `Graceful Restart Capability: advertised and received` (`120s`).'
        },
        'rt78-hyp-3': {
          label: 'Порт `Te0/0/0` фізично вимкнувся на 12 секунд через перемикання RP.',
          feedback: 'Спростовано: інтерфейс `Te0/0/0` лишався `up/up`, зупинилися лише програмні пакети `BFDFSM`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt78-act-safe': {
            label: 'Прибрати `fall-over bfd` (або перейти на апаратно-розвантажений BFD із підтвердженим `C-bit=1`, якщо лінійні карти підтримують) на захищеному SSO BGP-сусіді, щоб `CORE-PEER` коректно тримав `Stale` FIB-записи через BGP Graceful Restart (`NSF/SSO`), покладаючись на `carrier-delay msec 0` для миттєвого реагування на L1-обрив.',
            feedback: 'Правильне детерміністичне рішення: узгоджує детекцію збоїв із реальною підтримкою `C-bit`, зберігаючи `Stale` трафік під час RP failover і швидку реакцію на фізичний обрив волокна.'
          },
          'rt78-act-holdtime': {
            label: 'Залишити програмний `fall-over bfd`, піднявши `timers bgp 180 540`.',
            feedback: 'Абсолютно недієво: `fall-over bfd` рве BGP миттєво за подією BFD незалежно від тривалості Hold-таймера BGP!'
          },
          'rt78-act-disable-gr': {
            label: 'Вимкнути `bgp graceful-restart` і перевести `ASR1006-X` із `SSO` в режим `RPR`.',
            feedback: 'Критичне погіршення доступності: кожне оновлення або перемикання RP спричинятиме багатомінутне холодне перезавантаження маршрутизації.'
          }
        },
        preconditions: [
          'Перевірте реальну наявність апаратного `Control-Plane Independent (C-bit): 1` у `show bfd neighbors details`, перш ніж покладатись на BFD при SSO.',
          'Заплануйте контрольну перевірку `redundancy force-switchover` у сервісному вікні для підтвердження нульового очищення stale-маршрутів.'
        ],
        riskWarning: 'Ніколи не поєднуйте `fall-over bfd` із BGP Graceful Restart (`SSO`/`NSF`), якщо `show bfd neighbors details` не показує `C-bit: 1`! Програмний BFD без `C-bit` перетворює кожне `2–12s` перемикання RP на повне обнулення BGP-маршрутів.'
      }
    },
    {
      title: 'Przełączenie SSO wywołuje blackhole BGP GR przez programowy BFD bez C-bit',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP GR / BFD SSO',
      stage1: {
        ticketSummary:
          'Podczas planowego `redundancy force-switchover` na dwuprocesorowym `EDGE-CORE` (z włączonym `bgp graceful-restart`) sąsiad `CORE-PEER` natychmiast skasował wszystkie trasy BGP na `38 sekund`, zamiast przetrzymać wpisy `Stale` w trakcie `12-sekundowego` przełączenia RP.',
        reportedTopology:
          '`EDGE-CORE` (`ASR1006-X` Dual-RP SSO, `10.1.0.1`) <--10G P2P (`Te0/0/0`)--> `CORE-PEER` (`10.1.0.2`). Oba routery używają `bgp graceful-restart` ORAZ `neighbor ... fall-over bfd` (`50ms x 3`).',
        initialConstraints:
          'Utrzymaj szybkie wykrywanie awarii tam, gdzie wspiera je sprzęt, LUB przywróć bezstratny BGP Graceful Restart (`NSF/SSO`) przy przełączaniu RP bez `38s` wyczyszczenia tablicy tras.'
      },
      stage2Probes: {
        'rt78-probe-bfd-cbit': {
          label: 'Sprawdź `BFD C-bit` (`Control-Plane Independent`), timery oraz logi przełączenia na `CORE-PEER`',
          analysis:
            'Kluczowy dowód: sesja BFD na `EDGE-CORE` działała z **`C-bit = 0`** (zależna od aktywnego RP). Po `150ms` od startu SSO BFD wygasł i wyzwolił `fall-over bfd`, zmuszając `CORE-PEER` do natychmiastowego zerwania BGP i **usunięcia tras stale** wbrew 120s timerowi BGP Graceful Restart!'
        },
        'rt78-probe-bgp-gr': {
          label: 'Zweryfikuj negocjację BGP Graceful Restart i stan NSF na `EDGE-CORE` oraz `CORE-PEER`',
          analysis:
            'Potwierdzenie: BGP GR wynegocjowano poprawnie (`120s`/`360s`), co dowodzi, że to właśnie brak `C-bit` w `fall-over bfd` nadpisał ochronę stale podczas przełączenia RP.'
        },
        'rt78-probe-sso-sync': {
          label: 'Sprawdź stan synchronizacji RP SSO i wersję IOS-XE na `EDGE-CORE`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): synchronizacja SSO w obudowie była pełna; problem wywołał programowy BFD (`C-bit=0`) w trakcie krótkiej pauzy przełączenia RP.'
        },
        'rt78-probe-ospf-lsa': {
          label: 'Sprawdź status OSPF NSF/GR na `EDGE-CORE`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): usunięte trasy były przenoszone przez BGP, a nie OSPF.'
        }
      },
      stage3Hypotheses: {
        'rt78-hyp-1': {
          label: 'BFD działał bez sprzętowego bitu `C-bit=1` (`50ms x 3`), więc w trakcie przełączenia RP SSO wygasł w `150ms`, a `fall-over bfd` wymusił na `CORE-PEER` natychmiastowe wyczyszczenie tras BGP zamiast utrzymania wpisów `Stale` GR.',
          feedback: 'Potwierdzone przez `show bfd neighbors details` (`C-bit: 0`) oraz logi (`Down BFD adjacency down` w `+155ms` mimo aktywnego GR).'
        },
        'rt78-hyp-2': {
          label: 'BGP Graceful Restart nie został wynegocjowany między `EDGE-CORE` a `CORE-PEER`.',
          feedback: 'Obalone: `show ip bgp neighbors` potwierdza `Graceful Restart Capability: advertised and received` (`120s`).'
        },
        'rt78-hyp-3': {
          label: 'Łącze fizyczne `Te0/0/0` wyłączyło się na 12 sekund podczas przełączenia RP.',
          feedback: 'Obalone: interfejs `Te0/0/0` pozostał `up/up`; zatrzymały się tylko programowe pakiety `BFDFSM`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt78-act-safe': {
            label: 'Usuń `fall-over bfd` (lub przejdź na sprzętowo wspierany BFD z potwierdzonym `C-bit=1` na kartach liniowych) na sesji chronionej SSO, aby `CORE-PEER` zachował wpisy `Stale` FIB w ramach BGP Graceful Restart (`NSF/SSO`), polegając na `carrier-delay msec 0` do subsekundowego wykrywania przecięć L1.',
            feedback: 'Poprawne rozwiązanie: dopasowuje detekcję do wsparcia `C-bit`, chroniąc ruch w czasie przełączania RP przy zachowaniu szybkiej reakcji na fizyczną awarię włókna.'
          },
          'rt78-act-holdtime': {
            label: 'Pozostaw programowy `fall-over bfd` i zwiększ `timers bgp 180 540`.',
            feedback: 'Całkowicie nieskuteczne: `fall-over bfd` zrywa BGP natychmiast po sygnale BFD niezależnie od długości Hold-timera BGP!'
          },
          'rt78-act-disable-gr': {
            label: 'Wyłącz `bgp graceful-restart` i zmień tryb `ASR1006-X` z `SSO` na `RPR`.',
            feedback: 'Drastycznie obniża dostępność: każde przełączenie RP lub aktualizacja spowoduje wielominutowy zimny restart routingu.'
          }
        },
        preconditions: [
          'Zweryfikuj sprzętową obsługę `Control-Plane Independent (C-bit): 1` w `show bfd neighbors details`, zanim połączysz BFD z SSO.',
          'Zaplanuj powtórny test `redundancy force-switchover` w oknie serwisowym, aby potwierdzić brak przedwczesnego kasowania tras stale.'
        ],
        riskWarning: 'Nigdy nie łącz `fall-over bfd` z BGP Graceful Restart (`SSO`/`NSF`), jeśli `show bfd neighbors details` nie wykazuje `C-bit: 1`! Programowy BFD bez `C-bit` zamienia każde `2–12s` przełączenie RP w pełną utratę tras BGP.'
      }
    }
  );

  // 79. rt-sim-bgp-dual-isp-cond-default
  reg(
    'rt-sim-bgp-dual-isp-cond-default',
    {
      title: 'Збій транзиту основного ISP за невідстежуваного статичного default і OSPF always',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / Conditional Default',
      stage1: {
        ticketSummary:
          'У основного провайдера `ISP-A` стався збій магістрального транзиту за межами його CPE (`Gi0/0/0` лишився `up/up` і eBGP лишився `Established`), однак трафік кампусу не перейшов на справний `ISP-B` (`EDGE-ISP2`), продовжуючи падати в «чорну діру» через `EDGE-ISP1`.',
        reportedTopology:
          '`EDGE-ISP1` (`C8300`, `Gi0/0/0` -> `ISP-A 198.51.100.2/30`, основний `LOCAL_PREF 200`) і `EDGE-ISP2` (`ISP-B`, резервний `LOCAL_PREF 100`) віддають `0.0.0.0/0` у ядро OSPF `Area 0` на `CORE-SW` (`EDGE-ISP1` метрика `10`, `EDGE-ISP2` метрика `100`).',
        initialConstraints:
          'Забезпечте детерміністичне відкликання OSPF default на `EDGE-ISP1` при збоях транзиту `ISP-A`, не спричиняючи хибних перемикань від джиттера одиничного ICMP-пінгу.'
      },
      stage2Probes: {
        'rt79-probe-rib-ospf': {
          label: 'Перевірити `0.0.0.0/0` у BGP, RIB і конфігурацію OSPF `default-information originate` на `EDGE-ISP1`',
          analysis:
            'Високосигнальний доказ: наклалися дві помилки: (1) невідстежуваний `ip route 0.0.0.0/0 198.51.100.2` (`AD 1`) перекриває iBGP default від `EDGE-ISP2` (`AD 200`), хоча `ISP-A` уже відкликав свій BGP default; і (2) `default-information originate always` безумовно заливає `O*E2 0.0.0.0/0` метрикою `10` у `CORE-SW`!'
        },
        'rt79-probe-sla-track': {
          label: 'Перевірити IP SLA проби, трекінг обʼєктів і реальний транзит через `ISP-A` (`Gi0/0/0`)',
          analysis:
            'Підтвердження: обʼєкти `track` узагалі відсутні (`show track` порожній), а пінги до обох зовнішніх цілей (`1.1.1.1` і `9.9.9.9`) через `ISP-A` провалюються на `100%` попри фізичний `up/up` порту `Gi0/0/0`.'
        },
        'rt79-probe-bgp-timers': {
          label: 'Перевірити таймери eBGP і стан BFD до CPE `ISP-A`',
          analysis:
            'Марна проба (+6 хв MTTR): пір CPE доступний і сам коректно відкликав `0.0.0.0/0`; збій утримує локальна статика + OSPF `always`.'
        },
        'rt79-probe-nat-xlate': {
          label: 'Перевірити статистику пулу NAT на `EDGE-ISP1`',
          analysis:
            'Марна проба (+7 хв MTTR): переповнення NAT не є причиною; вихідний канал за `198.51.100.2` не має транзиту в інтернет.'
        }
      },
      stage3Hypotheses: {
        'rt79-hyp-1': {
          label: 'Невідстежуваний статичний маршрут AD 1 (`198.51.100.2`) затінює iBGP `0.0.0.0/0` від `EDGE-ISP2` (`AD 200`), а OSPF `default-information originate always` не має умовного `route-map` / багатоцільового IP SLA трекінгу — утримуючи `CORE-SW` на мертвому `ISP-A`.',
          feedback: 'Підтверджено через `show bgp` (`ISP-A` відкликав `0.0.0.0/0`), `show ip route` (статичний `S*`) та порожній `show track`.'
        },
        'rt79-hyp-2': {
          label: '`EDGE-ISP2` встановив `LOCAL_PREF 100` замість `150`, що завадило OSPF вивчити маршрут `EDGE-ISP2`.',
          feedback: 'Спростовано: BGP default від `EDGE-ISP2` присутній у таблиці BGP на `EDGE-ISP1` (`LP 100`), але `CORE-SW` не перемикається через безумовний OSPF `always` на `EDGE-ISP1`.'
        },
        'rt79-hyp-3': {
          label: 'OSPF не може одночасно тримати два Type-5 LSA `0.0.0.0/0` від двох крайових маршрутизаторів.',
          feedback: 'Спростовано: OSPF штатно тримає обидва Type-5 LSA з різними метриками (`10` проти `100`) і миттєво перемикається після відкликання на `EDGE-ISP1`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt79-act-safe': {
            label: 'Видалити невідстежуваний статичний default AD 1 (`no ip route 0.0.0.0 0.0.0.0 198.51.100.2`), щоб маршрутом за замовчуванням керував eBGP (або привʼязати резерв до `track 10`), прибрати `always` з OSPF на користь `default-information originate metric 10 route-map RM-ISPA-COND-DEFAULT` та перевіряти два зовнішні синтетичні орієнтири через `track 10` `boolean or`.',
            feedback: 'Правильне детерміністичне рішення: знімає тінь статики AD 1, повʼязує OSPF-анонс виключно з реальною транзитною доступністю `ISP-A` (`boolean or` виключає хибне падіння через один сервер) і чисто перемикає ядро на `EDGE-ISP2`.'
          },
          'rt79-act-shut-gi': {
            label: 'Залишити `default-information originate always` та вручну робити `shutdown` на `Gi0/0/0` при аваріях `ISP-A`.',
            feedback: 'Ручний милиця, що не працює: навіть із вимкненим `Gi0/0/0` опція `always` ПРОДОВЖУЄ анонсувати `O*E2 0.0.0.0/0` метрикою `10` в OSPF!'
          },
          'rt79-act-single-ping': {
            label: 'Налаштувати IP SLA трекінг лише на безпосередній шлюз CPE `198.51.100.2`.',
            feedback: 'Безсило при магістральних збоях: CPE `198.51.100.2` відповідав на пінги весь час, поки транзит за ним був повністю мертвий.'
          }
        },
        preconditions: [
          'Привʼязуйте статичні `/32` маршрути IP SLA (`208.67.222.222/32`, `4.2.2.2/32`) через `ISP-A` ЛИШЕ для виділених синтетичних цілей, а не для робочих DNS-резолверів (`1.1.1.1`/`8.8.8.8`), щоб робочий трафік міг перемкнутися на `ISP-B`.',
          'Перевірте, що `EDGE-ISP2` теж анонсує `O*E2 0.0.0.0/0` метрикою `100` умовно (без `always`).'
        ],
        riskWarning: 'Ніколи не поєднуйте `default-information originate always` із невідстежуваним статичним маршрутом AD 1 на краю мережі з двома ISP! І не прибивайте продакшн-DNS (`1.1.1.1`) статичним маршрутом до одного провайдера задля SLA-перевірки.'
      }
    },
    {
      title: 'Awaria tranzytu głównego ISP powoduje blackhole przez statyczny default i OSPF always',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / Conditional Default',
      stage1: {
        ticketSummary:
          'Główny operator `ISP-A` doznał awarii tranzytu w głębi sieci poza swoim CPE (`Gi0/0/0` pozostał `up/up` i eBGP był `Established`), lecz ruch kampusu nie przełączył się na zdrowy `ISP-B` (`EDGE-ISP2`) i nadal wpadał w czarną dziurę przez `EDGE-ISP1`.',
        reportedTopology:
          '`EDGE-ISP1` (`C8300`, `Gi0/0/0` -> `ISP-A 198.51.100.2/30`, główny `LOCAL_PREF 200`) oraz `EDGE-ISP2` (`ISP-B`, zapasowy `LOCAL_PREF 100`) wstrzykują `0.0.0.0/0` do rdzenia OSPF `Area 0` na `CORE-SW` (`EDGE-ISP1` metryka `10`, `EDGE-ISP2` metryka `100`).',
        initialConstraints:
          'Zapewnij deterministyczne wycofanie trasy domyślnej OSPF z `EDGE-ISP1` przy awarii tranzytu `ISP-A`, unikając fałszywego przełączenia na skutek jittera pojedynczego pakietu ICMP.'
      },
      stage2Probes: {
        'rt79-probe-rib-ospf': {
          label: 'Sprawdź `0.0.0.0/0` w BGP, RIB oraz konfigurację OSPF `default-information originate` na `EDGE-ISP1`',
          analysis:
            'Kluczowy dowód: zbiegły się dwa błędy: (1) niemonitorowany `ip route 0.0.0.0/0 198.51.100.2` (`AD 1`) przesłania trasę iBGP z `EDGE-ISP2` (`AD 200`), mimo że `ISP-A` wycofał swój default w BGP; oraz (2) `default-information originate always` bezwarunkowo rozgłasza `O*E2 0.0.0.0/0` z metryką `10` do `CORE-SW`!'
        },
        'rt79-probe-sla-track': {
          label: 'Sprawdź sondy IP SLA, obiekty `track` i rzeczywisty tranzyt przez `ISP-A` (`Gi0/0/0`)',
          analysis:
            'Potwierdzenie: brak jakichkolwiek obiektów `track`, a pingi do obu celów zewnętrznych (`1.1.1.1` i `9.9.9.9`) przez `ISP-A` giną w `100%` mimo fizycznie sprawnego portu `Gi0/0/0`.'
        },
        'rt79-probe-bgp-timers': {
          label: 'Sprawdź timery eBGP i stan BFD do CPE `ISP-A`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): bezpośredni peer CPE działa i sam wycofał `0.0.0.0/0`; ruch więzi wyłącznie statyczny default + OSPF `always`.'
        },
        'rt79-probe-nat-xlate': {
          label: 'Sprawdź statystyki puli NAT na `EDGE-ISP1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): pula NAT nie jest problemem; ścieżka wyjściowa za `198.51.100.2` nie ma tranzytu.'
        }
      },
      stage3Hypotheses: {
        'rt79-hyp-1': {
          label: 'Niemonitorowana trasa statyczna AD 1 (`198.51.100.2`) przesłania domyślną trasę iBGP `EDGE-ISP2` (`AD 200`), a OSPF `default-information originate always` nie posiada warunkowego `route-map` ani wielocelowego śledzenia IP SLA — utrzymując `CORE-SW` na martwym `ISP-A`.',
          feedback: 'Potwierdzone przez `show bgp` (`ISP-A` wycofał `0.0.0.0/0`), `show ip route` (statyczna `S*`) i pusty `show track`.'
        },
        'rt79-hyp-2': {
          label: '`EDGE-ISP2` ustawił `LOCAL_PREF 100` zamiast `150`, co zablokowało naukę jego trasy przez OSPF.',
          feedback: 'Obalone: domyślna trasa z `EDGE-ISP2` znajduje się w tablicy BGP na `EDGE-ISP1` (`LP 100`), ale `CORE-SW` trwa przy `EDGE-ISP1` przez bezwarunkowe `always`.'
        },
        'rt79-hyp-3': {
          label: 'OSPF nie potrafi utrzymywać dwóch zewnętrznych LSA `0.0.0.0/0` z dwóch routerów brzegowych.',
          feedback: 'Obalone: OSPF standardowo obsługuje oba LSA Type-5 o różnych metrykach (`10` vs `100`) i natychmiast przełącza się po wycofaniu LSA przez `EDGE-ISP1`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt79-act-safe': {
            label: 'Usuń niemonitorowaną trasę statyczną AD 1 (`no ip route 0.0.0.0 0.0.0.0 198.51.100.2`), aby `0.0.0.0/0` kontrolował eBGP (lub podepnij zapas pod `track 10`), zastąp OSPF `always` przez `default-information originate metric 10 route-map RM-ISPA-COND-DEFAULT` i monitoruj dwa zewnętrzne cele syntetyczne przez `track 10` `boolean or`.',
            feedback: 'Poprawne rozwiązanie: usuwa cień statyki AD 1, uzależnia rozgłaszanie OSPF od rzeczywistej drożności tranzytu `ISP-A` (`boolean or` chroni przed awarią jednego serwera testowego) i czysto oddaje ruch do `EDGE-ISP2`.'
          },
          'rt79-act-shut-gi': {
            label: 'Pozostaw `default-information originate always` i ręcznie wpisuj `shutdown` na `Gi0/0/0` przy awariach `ISP-A`.',
            feedback: 'Nieskuteczne obejście: nawet po wyłączeniu `Gi0/0/0` opcja `always` NADAL rozgłasza `O*E2 0.0.0.0/0` z metryką `10` w OSPF!'
          },
          'rt79-act-single-ping': {
            label: 'Monitoruj sondą IP SLA wyłącznie adres bramy CPE `198.51.100.2`.',
            feedback: 'Zawodzi przy awarii szkieletu ISP: adres `198.51.100.2` odpowiadał przez cały czas trwania awarii tranzytowej.'
          }
        },
        preconditions: [
          'Przypinaj statyczne trasy `/32` dla sond IP SLA (`208.67.222.222/32`, `4.2.2.2/32`) przez `ISP-A` wyłącznie dla dedykowanych celów monitorujących, nigdy dla produkcyjnych serwerów DNS (`1.1.1.1`/`8.8.8.8`), aby ruch użytkowników przełączył się na `ISP-B`.',
          'Potwierdź, że `EDGE-ISP2` również rozgłasza `O*E2 0.0.0.0/0` z metryką `100` warunkowo (bez `always`).'
        ],
        riskWarning: 'Nigdy nie łącz `default-information originate always` z niemonitorowaną trasą statyczną AD 1 na styku Dual-ISP! Unikaj też wiązania produkcyjnych adresów DNS (`1.1.1.1`) statycznie do jednego łącza na potrzeby IP SLA.'
      }
    }
  );

  // 80. rt-sim-bgp-rib-failure-ad-trap
  reg(
    'rt-sim-bgp-rib-failure-ad-trap',
    {
      title: 'Старий статичний маршрут з AD 1 викликає BGP RIB-Failure (r>) і блокує зовнішній анонс',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP RIB-Failure / AD',
      stage1: {
        ticketSummary:
          'Хмарні й партнерські BGP-піри перестали отримувати корпоративну підмережу `10.220.0.0/16` від `EDGE-BGP-1`, а локальний трафік на `EDGE-BGP-1` у бік `10.220.0.0/16` падає на списаному сегменті фаєрволу.',
        reportedTopology:
          '`EDGE-BGP-1` (`ASR1001-X`, `AS 65100`) вивчає `10.220.0.0/16` від `DC-CORE` через iBGP (`AD 200`) і анонсує її до AWS Direct Connect та `ISP-A` по eBGP. Глобально увімкнено політику `bgp suppress-inactive`.',
        initialConstraints:
          'Відновіть коректну інсталяцію в RIB та вихідний eBGP-анонс `10.220.0.0/16`, НЕ вимикаючи захист `bgp suppress-inactive`.'
      },
      stage2Probes: {
        'rt80-probe-rib-failure': {
          label: 'Виконати `show ip bgp rib-failure` і перевірити BGP + RIB записи для `10.220.0.0/16`',
          analysis:
            'Високосигнальний доказ: забутий міграційний статичний маршрут з `AD 1` (`via 10.1.1.2`) перебиває iBGP (`AD 200`), переводячи `10.220.0.0/16` у статус BGP `RIB-Failure` (`r>`). За увімкненого `bgp suppress-inactive` IOS-XE припиняє анонсувати префікси `r>`, які не стоять у RIB!'
        },
        'rt80-probe-adv-routes': {
          label: 'Перевірити конфігурацію `bgp suppress-inactive` та вихідні анонси до eBGP-піра `203.0.113.2`',
          analysis:
            'Підтвердження: `bgp suppress-inactive` справедливо заблокував анонс маршруту, що не інстальований у RIB (`RIB-NH Matches: No` на мертвий `10.1.1.2`).'
        },
        'rt80-probe-route-map-out': {
          label: 'Перевірити вихідні `prefix-list` і `route-map` для `203.0.113.2`',
          analysis:
            'Марна проба (+6 хв MTTR): вихідна політика дозволяє `10.220.0.0/16`, але `bgp suppress-inactive` зупиняє маршрут ще до політики.'
        },
        'rt80-probe-arp-10112': {
          label: 'Перевірити ARP-запис для `10.1.1.2` на `EDGE-BGP-1`',
          analysis:
            'Марна проба (+7 хв MTTR): підтверджує неактивність старого `10.1.1.2`, тож сам статичний маршрут слід видалити.'
        }
      },
      stage3Hypotheses: {
        'rt80-hyp-1': {
          label: 'Старий статичний маршрут `AD 1` (`via 10.1.1.2`) перемагає iBGP (`AD 200`) для `10.220.0.0/16`, породжуючи `RIB-Failure` (`r>`), через що `bgp suppress-inactive` блокує вихідний eBGP-анонс до видалення статики.',
          feedback: 'Підтверджено через `show ip bgp rib-failure` (`Higher admin distance`), стан `r>` та порожній `advertised-routes` за `bgp suppress-inactive`.'
        },
        'rt80-hyp-2': {
          label: 'BGP `Next-Hop 10.255.0.50` недосяжний в OSPF, тому маршрут не обирається як best-path.',
          feedback: 'Спростовано: запис має маркер `>` у `r>i` — отже next-hop досяжний, а збій стався на етапі AD у RIB (`1 < 200`).'
        },
        'rt80-hyp-3': {
          label: 'Захист від петель eBGP `AS_PATH` відкинув `10.220.0.0/16` на вході від `DC-CORE`.',
          feedback: 'Спростовано: `EDGE-BGP-1` коректно зберігає iBGP-шлях від `DC-CORE` у таблиці BGP.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt80-act-safe': {
            label: 'Видалити старий статичний маршрут `AD 1` (`no ip route 10.220.0.0 255.255.0.0 10.1.1.2`), щоб iBGP (`AD 200` через `10.255.0.50`) інсталювався в RIB, зняв прапорець `r` і негайно відновив eBGP-анонс зі збереженням захисту `bgp suppress-inactive`.',
            feedback: 'Правильне детерміністичне рішення: одночасно усуває чорну діру (`10.1.1.2`) у площині даних і знімає придушення анонсу в площині керування, зберігаючи `bgp suppress-inactive`.'
          },
          'rt80-act-no-suppress': {
            label: 'Вимкнути `no bgp suppress-inactive` під `router bgp 65100`, залишивши старий статичний маршрут.',
            feedback: 'Створює асиметричну чорну діру! Анонсуватиме `10.220.0.0/16` в AWS/ISP, тоді як сам `EDGE-BGP-1` надалі скидатиме трафік на мертвий `10.1.1.2`!'
          },
          'rt80-act-distance-bgp': {
            label: 'Змінити глобально `distance bgp 1 1 1`, щоб iBGP перебив статику `AD 1`.',
            feedback: 'Критична загроза маршрутизації: `AD 1` для BGP зламає пріоритети OSPF/connected/статичних маршрутів ядра з ризиком рекурсивних петель.'
          }
        },
        preconditions: [
          'Переконайтеся, що `10.255.0.50` (`DC-CORE`) реально передає `10.220.0.0/16` (`show ip cef 10.255.0.50`), перед видаленням статичного маршруту.',
          'Перевірте `show ip bgp rib-failure` на наявність інших міграційних статичних маршрутів.'
        ],
        riskWarning: 'Ніколи не вимикайте `bgp suppress-inactive` лише для обходу попередження `RIB-Failure`! Позначка `r>` сигналізує, що реальний RIB/FIB пересилає пакети зовсім в інший (часто мертвий) next-hop, ніж той, що анонсує BGP.'
      }
    },
    {
      title: 'Stara trasa statyczna AD 1 wywołuje BGP RIB-Failure (r>) blokując rozgłaszanie na zewnątrz',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP RIB-Failure / AD',
      stage1: {
        ticketSummary:
          'Chmurowi i partnerscy sąsiedzi BGP przestali otrzymywać korporacyjną podsieć `10.220.0.0/16` z `EDGE-BGP-1`, a ruch lokalny na `EDGE-BGP-1` do `10.220.0.0/16` wpada w wycofany segment firewalla.',
        reportedTopology:
          '`EDGE-BGP-1` (`ASR1001-X`, `AS 65100`) poznaje `10.220.0.0/16` od `DC-CORE` przez iBGP (`AD 200`) i rozgłasza ją do AWS Direct Connect oraz `ISP-A` po eBGP. Globalnie włączono `bgp suppress-inactive`.',
        initialConstraints:
          'Przywróć poprawną instalację w RIB oraz wychodzące rozgłaszanie eBGP dla `10.220.0.0/16` BEZ wyłączania ochrony `bgp suppress-inactive`.'
      },
      stage2Probes: {
        'rt80-probe-rib-failure': {
          label: 'Uruchom `show ip bgp rib-failure` i sprawdź wpisy BGP oraz RIB dla `10.220.0.0/16`',
          analysis:
            'Kluczowy dowód: pozostała z migracji trasa statyczna `AD 1` (`via 10.1.1.2`) wygrywa z iBGP (`AD 200`), wprowadzając `10.220.0.0/16` w stan BGP `RIB-Failure` (`r>`). Przy aktywnym `bgp suppress-inactive` IOS-XE automatycznie wstrzymuje rozgłaszanie tras `r>` nieobecnych w RIB!'
        },
        'rt80-probe-adv-routes': {
          label: 'Zweryfikuj konfigurację `bgp suppress-inactive` oraz trasy rozgłaszane do sąsiada eBGP `203.0.113.2`',
          analysis:
            'Potwierdzenie: `bgp suppress-inactive` słusznie zablokował rozgłaszanie trasy, która nie znajduje się w aktywnym RIB (`RIB-NH Matches: No` dla martwego `10.1.1.2`).'
        },
        'rt80-probe-route-map-out': {
          label: 'Sprawdź wychodzącą `prefix-list` i `route-map` dla `203.0.113.2`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): polityka wychodząca dopuszcza `10.220.0.0/16`, ale `bgp suppress-inactive` odcina prefiks przed jej oceną.'
        },
        'rt80-probe-arp-10112': {
          label: 'Sprawdź wpis ARP dla `10.1.1.2` na `EDGE-BGP-1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): potwierdza wycofanie starego `10.1.1.2`, więc trzeba usunąć samą trasę statyczną.'
        }
      },
      stage3Hypotheses: {
        'rt80-hyp-1': {
          label: 'Nieaktualna trasa statyczna `AD 1` (`via 10.1.1.2`) pokonuje iBGP (`AD 200`) dla `10.220.0.0/16`, powodując `RIB-Failure` (`r>`), przez co `bgp suppress-inactive` blokuje wychodzące ogłoszenie eBGP do czasu usunięcia statyki.',
          feedback: 'Potwierdzone przez `show ip bgp rib-failure` (`Higher admin distance`), flagę `r>` oraz pusty `advertised-routes` przy `bgp suppress-inactive`.'
        },
        'rt80-hyp-2': {
          label: 'BGP `Next-Hop 10.255.0.50` jest nieosiągalny w OSPF, blokując wybór best-path.',
          feedback: 'Obalone: wpis ma znacznik `>` w `r>i`, co dowodzi pełnej osiągalności `10.255.0.50`; kolizja zachodzi na poziomie AD w RIB (`1 < 200`).'
        },
        'rt80-hyp-3': {
          label: 'Ochrona pętli `AS_PATH` w eBGP odrzuciła `10.220.0.0/16` od `DC-CORE`.',
          feedback: 'Obalone: `EDGE-BGP-1` utrzymuje ścieżkę iBGP od `DC-CORE` poprawnie w tablicy BGP.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt80-act-safe': {
            label: 'Usuń nieaktualną trasę statyczną `AD 1` (`no ip route 10.220.0.0 255.255.0.0 10.1.1.2`), aby iBGP (`AD 200` przez `10.255.0.50`) trafił do RIB, wyczyścił flagę `r` i natychmiast przywrócił rozgłaszanie eBGP przy aktywnym `bgp suppress-inactive`.',
            feedback: 'Poprawne rozwiązanie: usuwa zarówno czarną dziurę danych (`10.1.1.2`), jak i blokadę rozgłaszania, utrzymując ochronę `bgp suppress-inactive`.'
          },
          'rt80-act-no-suppress': {
            label: 'Wyłącz `no bgp suppress-inactive` w `router bgp 65100`, zostawiając starą trasę statyczną.',
            feedback: 'Tworzy czarną dziurę ruchu przychodzącego! Router rozgłosi `10.220.0.0/16` do AWS/ISP, a jego własny RIB nadal skieruje pakiety na martwy `10.1.1.2`!'
          },
          'rt80-act-distance-bgp': {
            label: 'Zmień globalnie `distance bgp 1 1 1`, aby iBGP pobiło statyczną `AD 1`.',
            feedback: 'Poważne zagrożenie dla stabilności: `AD 1` dla BGP zaburzy priorytety OSPF/connected/statycznych tras infrastruktury z ryzykiem pętli rekurencyjnych.'
          }
        },
        preconditions: [
          'Zweryfikuj przez `show ip cef 10.255.0.50`, że `DC-CORE` aktywnie kieruje ruch do `10.220.0.0/16`, zanim usuniesz trasę statyczną.',
          'Sprawdź `show ip bgp rib-failure` pod kątem innych pozostałości tras statycznych z migracji.'
        ],
        riskWarning: 'Nigdy nie wyłączaj `bgp suppress-inactive` tylko po to, by obejść ostrzeżenie `RIB-Failure`! Flaga `r>` oznacza, że rzeczywisty RIB/FIB wysyła ruch na zupełnie inny (często martwy) next-hop niż ten rozgłaszany przez BGP.'
      }
    }
  );

  // 81. rt-sim-bgp-rpki-invalid-drop
  reg(
    'rt-sim-bgp-rpki-invalid-drop',
    {
      title: 'Легітимні /24 префікси партнера тихо відкидає RPKI ROV Invalid через ROA maxLength /23',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / RPKI ROV',
      stage1: {
        ticketSummary:
          'Одразу після ввімкнення валідації RPKI (`deny rpki invalid`) на інтернет-межі `BORDER-1` зупинився EDI-обмін із довіреним партнером `AS 64590` (`198.51.100.0/24` та `198.51.101.0/24`), і обидва префікси зникли з `show ip bgp`.',
        reportedTopology:
          '`BORDER-1` (`C8500-12X`, `AS 65100`) має eBGP із `ISP-A` (`soft-reconfiguration inbound` увімкнено) та RPKI-RTR TCP/3323 до локального валідатора `Routinator` (`10.255.99.10`). Партнер `AS 64590` анонсує `198.51.100.0/24` і `198.51.101.0/24`.',
        initialConstraints:
          'Швидко відновіть звʼязок із партнером, не знімаючи глобальний захист RPKI від `invalid`-перехоплень для решти таблиці інтернету.'
      },
      stage2Probes: {
        'rt81-probe-rpki-table': {
          label: 'Перевірити таблицю RPKI ROA, стан валідації та pre-policy отримані префікси для `198.51.100.0/24`',
          analysis:
            'Високосигнальний доказ: партнер `AS 64590` випустив ROA для `198.51.100.0/23` із `maxLength /23` замість `/24`! За RFC 6811 більш детальні анонси `/24`, що перевищують `maxLength /23`, отримують статус **`RPKI Invalid`** і тихо відхиляються вхідним `route-map RM-ISP-IN`!'
        },
        'rt81-probe-rpki-policy': {
          label: 'Перевірити статус RPKI-RTR сервера та вхідний `route-map RM-ISP-IN` на `BORDER-1`',
          analysis:
            'Підтвердження: локальний `Routinator` здоровий (`492,110` ROA), тож блокування на 100% спричинене помилковим `maxLength /23` у ROA партнера `AS 64590`.'
        },
        'rt81-probe-aspath-acl': {
          label: 'Перевірити фільтри AS-path та Bogon prefix-list на `BORDER-1`',
          analysis:
            'Марна проба (+6 хв MTTR): `received-routes` показує, що `ISP-A` передав префікси, а дроп відбувся саме в `RM-ISP-IN seq 10`.'
        },
        'rt81-probe-isp-bfd': {
          label: 'Перевірити аптайм та історію флапів eBGP з `ISP-A`',
          analysis:
            'Марна проба (+7 хв MTTR): сесія з `ISP-A` стабільна; зникли лише партнерські `/24`, які стали `RPKI Invalid`.'
        }
      },
      stage3Hypotheses: {
        'rt81-hyp-1': {
          label: 'Партнер `AS 64590` видав RPKI ROA на `198.51.100.0/23` із `maxLength /23` замість `/24`, через що IOS-XE класифікував його легітимні `/24`-анонси як `Invalid` і відкинув їх у `RM-ISP-IN seq 10`.',
          feedback: 'Підтверджено через `show bgp ipv4 unicast rpki table` (`198.51.100.0/23-23`) та `received-routes` зі статусом `Invalid`.'
        },
        'rt81-hyp-2': {
          label: '`Routinator` втратив сесію TCP/3323 і за замовчуванням позначив усі маршрути як `Invalid`.',
          feedback: 'Спростовано: `10.255.99.10:3323` працює (`492,110` ROA), а при падінні валідатора маршрути стають `NotFound`, а не `Invalid`.'
        },
        'rt81-hyp-3': {
          label: 'Опція `soft-reconfiguration inbound` стирає валідні підписи RPKI.',
          feedback: 'Спростовано: вона лише кешує вхідні маршрути до політики, не впливаючи на обчислення RPKI.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt81-act-safe': {
            label: 'Терміново звʼязатися з NOC партнера `AS 64590` для виправлення RIR ROA на `maxLength /24` (~15–30 хв поширення), а за погодженням CAB/Security на час оновлення додати суворо точковий тимчасовий `permit` (`seq 5`) ЛИШЕ на `198.51.100.0/24` + `198.51.101.0/24` від походження `AS 64590$` перед `deny rpki invalid` (`seq 10`), прибравши `seq 5` після переходу в `RPKI Valid`.',
            feedback: 'Правильне детерміністичне рішення: відновлює критичний EDI-канал негайно з мінімальним радіусом винятку `(точний префікс + origin AS)`, зберігаючи захист RPKI від `invalid` по всій таблиці інтернету.'
          },
          'rt81-act-disable-rpki': {
            label: 'Видалити `seq 10 deny match rpki invalid` із `RM-ISP-IN` глобально.',
            feedback: 'Неприйнятне послаблення безпеки: відкриває весь інтернет-периметр підприємства для BGP-перехоплень і помилкових витоків маршрутів.'
          },
          'rt81-act-static-roa': {
            label: 'Прописати постійний статичний маршрут `ip route 198.51.100.0 255.255.255.0 203.0.113.1` в обхід BGP.',
            feedback: 'Ламає резервування BGP: якщо `ISP-A` втратить звʼязок із `AS 64590`, трафік падатиме в «чорну діру» замість перемикання на `ISP-B`.'
          }
        },
        preconditions: [
          'Підтвердіть позасмугово з NOC `AS 64590`, що `198.51.100.0/24` і `198.51.101.0/24` належать `AS 64590` і відповідають їхньому ROA `/23`, перед додаванням винятку.',
          'Створіть тікет контролю змін, щоб видалити `seq 5`, щойно `show bgp ipv4 unicast rpki table` покаже `/23-24` або `/24-24`.'
        ],
        riskWarning: 'Ніколи не вимикайте RPKI `deny invalid` глобально через один помилковий ROA партнера й ніколи не робіть тимчасовий обхід без одночасної привʼязки точного префікса (`ip prefix-list`) ТА кінцевої AS (`as-path access-list _64590$`)!'
      }
    },
    {
      title: 'Poprawne prefiksy /24 partnera odrzucane przez RPKI ROV Invalid z powodu ROA maxLength /23',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 BGP / RPKI ROV',
      stage1: {
        ticketSummary:
          'Bezpośrednio po włączeniu RPKI Route Origin Validation (`deny rpki invalid`) na routerze brzegowym `BORDER-1` ustał ruch EDI do zaufanego partnera `AS 64590` (`198.51.100.0/24` i `198.51.101.0/24`), a oba prefiksy zniknęły z `show ip bgp`.',
        reportedTopology:
          '`BORDER-1` (`C8500-12X`, `AS 65100`) utrzymuje eBGP z `ISP-A` (z włączonym `soft-reconfiguration inbound`) oraz połączenie RPKI-RTR TCP/3323 z lokalnym walidatorem `Routinator` (`10.255.99.10`). Partner `AS 64590` rozgłasza `198.51.100.0/24` i `198.51.101.0/24`.',
        initialConstraints:
          'Przywróć szybko łączność z partnerem przy zachowaniu globalnej ochrony RPKI przed przejęciami `invalid` dla pozostałej tablicy Internetu.'
      },
      stage2Probes: {
        'rt81-probe-rpki-table': {
          label: 'Sprawdź tablicę RPKI ROA, stan walidacji i odebrane prefiksy pre-policy dla `198.51.100.0/24`',
          analysis:
            'Kluczowy dowód: partner `AS 64590` opublikował RPKI ROA dla `198.51.100.0/23` z `maxLength /23` zamiast `/24`! Zgodnie z RFC 6811 bardziej szczegółowe `/24` przekraczające `maxLength /23` dostają status **`RPKI Invalid`** i są po cichu odrzucane przez wejściową `route-map RM-ISP-IN`!'
        },
        'rt81-probe-rpki-policy': {
          label: 'Zweryfikuj status serwera RPKI-RTR oraz wejściową `route-map RM-ISP-IN` na `BORDER-1`',
          analysis:
            'Potwierdzenie: lokalny walidator `Routinator` działa poprawnie (`492,110` ROA) — blokada wynika w 100% z błędnego `maxLength /23` w ROA partnera `AS 64590`.'
        },
        'rt81-probe-aspath-acl': {
          label: 'Sprawdź filtry AS-path oraz Bogon prefix-list na `BORDER-1`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): `received-routes` potwierdza odbiór obu `/24` od `ISP-A`, a odrzucenie następuje w `RM-ISP-IN seq 10`.'
        },
        'rt81-probe-isp-bfd': {
          label: 'Sprawdź czas pracy i historię flapów sesji eBGP z `ISP-A`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): sesja z `ISP-A` jest stabilna; zniknęły wyłącznie partnerskie `/24` oznaczone jako `RPKI Invalid`.'
        }
      },
      stage3Hypotheses: {
        'rt81-hyp-1': {
          label: 'Partner `AS 64590` wystawił RPKI ROA dla `198.51.100.0/23` z `maxLength /23` zamiast `/24`, przez co IOS-XE sklasyfikował jego poprawne `/24` jako `Invalid` i odrzucił w `RM-ISP-IN seq 10`.',
          feedback: 'Potwierdzone przez `show bgp ipv4 unicast rpki table` (`198.51.100.0/23-23`) oraz `received-routes` ze statusem `Invalid`.'
        },
        'rt81-hyp-2': {
          label: '`Routinator` stracił połączenie TCP/3323 i ustawił wszystkie trasy na `Invalid`.',
          feedback: 'Obalone: `10.255.99.10:3323` ma stan `UP` (`492,110` ROA), a brak walidatora oznacza trasy jako `NotFound`, nie `Invalid`.'
        },
        'rt81-hyp-3': {
          label: '`soft-reconfiguration inbound` usuwa podpisy RPKI na sesjach eBGP.',
          feedback: 'Obalone: opcja przechowuje jedynie niefiltrowane trasy w pamięci i nie zmienia wyniku walidacji RPKI.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt81-act-safe': {
            label: 'Powiadom natychmiast NOC partnera `AS 64590`, aby zaktualizował ROA RIR do `maxLength /24` (~15–30 min propagacji), a po zgodzie CAB/Security na czas propagacji dodaj ściśle zawężony tymczasowy `permit` (`seq 5`) wyłącznie dla `198.51.100.0/24` + `198.51.101.0/24` od źródłowego `AS 64590$` przed `deny rpki invalid` (`seq 10`), usuwając `seq 5` po zmianie na `RPKI Valid`.',
            feedback: 'Poprawne rozwiązanie: natychmiast przywraca krytyczny ruch EDI z minimalnym promieniem wyjątku `(dokładny prefiks + origin AS)`, utrzymując pełną ochronę RPKI `invalid` dla reszty Internetu.'
          },
          'rt81-act-disable-rpki': {
            label: 'Usuń globalnie `seq 10 deny match rpki invalid` z `RM-ISP-IN`.',
            feedback: 'Niedopuszczalna luka bezpieczeństwa: otwiera cały brzeg sieci na przejęcia BGP i przypadkowe wycieki tras.'
          },
          'rt81-act-static-roa': {
            label: 'Wpisz stałą trasę statyczną `ip route 198.51.100.0 255.255.255.0 203.0.113.1` z pominięciem BGP.',
            feedback: 'Niszczy automatyczny failover: gdy `ISP-A` straci ścieżkę do `AS 64590`, ruch będzie wpadał w czarną dziurę zamiast przejść przez `ISP-B`.'
          }
        },
        preconditions: [
          'Potwierdź poza pasmem z NOC `AS 64590`, że `198.51.100.0/24` i `198.51.101.0/24` pochodzą legalnie z `AS 64590` przed dodaniem tymczasowego wyjątku.',
          'Otwórz zlecenie pilnujące usunięcia `seq 5`, gdy tylko `show bgp ipv4 unicast rpki table` pokaże `/23-24` lub `/24-24`.'
        ],
        riskWarning: 'Nigdy nie wyłączaj RPKI `deny invalid` globalnie z powodu błędnego ROA jednego partnera i nigdy nie twórz tymczasowego obejścia bez jednoczesnego przypięcia konkretnych prefiksów (`ip prefix-list`) ORAZ źródłowego ASN (`as-path access-list _64590$`)!'
      }
    }
  );

  // 82. rt-sim-eigrp-sia-remote-spoke
  reg(
    'rt-sim-eigrp-sia-remote-spoke',
    {
      title: 'Каскадні скидання сусідів EIGRP Stuck-in-Active (SIA) через не-stub віддалені заводи',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 EIGRP Named Mode / SIA',
      stage1: {
        ticketSummary:
          'Щоразу, коли супутниковий/LTE-канал до віддаленого заводу `SPOKE-09` деградує (`35%` втрат пакетів), `WAN-HUB` через ~3 хвилини скидає не лише `SPOKE-09` із помилкою `DUAL-5-NBRCHANGE: Peer stuck in active`, а й запускає хвилю перерахунків і затримок збіжності на всіх 25 заводах.',
        reportedTopology:
          '`WAN-HUB` (`C8300`, EIGRP Named Mode `CORP-WAN AS 100`) зʼєднаний тунелями MPLS/DMVPN із 25 заводами (`SPOKE-01..25`); жоден із spoke-маршрутизаторів не має `eigrp stub`, а `WAN-HUB` віддає повні специфічні префікси без сумаризації.',
        initialConstraints:
          'Усуньте каскадні скидання SIA, не вимикаючи виявлення реальних обривів каналів на центральному хабі WAN.'
      },
      stage2Probes: {
        'rt82-probe-eigrp-active': {
          label: 'Перевірити активні записи топології EIGRP, логи SIA та `Stub`-статус spoke-сусідів на `WAN-HUB`',
          analysis:
            'Високосигнальний доказ: через відсутність `eigrp stub` на всіх 25 spoke і відсутність сумаризації на `WAN-HUB` кожен флап змушує хаб розсилати `QUERY` на всі 25 заводів! Проблемний `SPOKE-09` губить `Reply` та `SIA-Reply` на `90s`, і на `180s` `WAN-HUB` розриває сусідство через SIA.'
        },
        'rt82-probe-spoke-config': {
          label: 'Перевірити конфігурацію EIGRP Named Mode та сумаризацію на `WAN-HUB` і `SPOKE-09`',
          analysis:
            'Підтвердження: на spoke відсутній `eigrp stub connected summary`, а на `WAN-HUB` `Tunnel100` немає `summary-address`, через що домен запитів DUAL охоплює весь WAN.'
        },
        'rt82-probe-kvalues': {
          label: 'Перевірити K-коефіцієнти метрики EIGRP і номери AS',
          analysis:
            'Марна проба (+6 хв MTTR): невідповідність K-значень блокує сусідство з самого початку; скидання SIA трапляються лише на вже встановлених сусідствах.'
        },
        'rt82-probe-cpu-hub': {
          label: 'Перевірити завантаження CPU `WAN-HUB` під час подій `SIA`',
          analysis:
            'Марна проба (+7 хв MTTR): CPU хаба не перевантажений — процес DUAL просто чекає на втрачений `Reply` від нестабільного не-stub spoke.'
        }
      },
      stage3Hypotheses: {
        'rt82-hyp-1': {
          label: 'Віддалені заводи не мають `eigrp stub` (а `WAN-HUB` не має `summary-address`), тож `WAN-HUB` розсилає DUAL `QUERY` усім 25 вузлам; втратний `SPOKE-09` не відповідає в межах `90s`/`180s` SIA і провокує каскадні скидання сусідств.',
          feedback: 'Підтверджено через `show eigrp ... topology active` (`Remaining replies: via 10.200.0.9`) та `neighbors detail` із 0 `Stub` пірів.'
        },
        'rt82-hyp-2': {
          label: 'Режим EIGRP Named Mode `wide-metrics` не підтримує `SIA-Query` / `SIA-Reply`.',
          feedback: 'Спростовано: Named Mode повністю підтримує `SIA-Query`/`SIA-Reply`; `SPOKE-09` не відповів через втрати в каналі, хоча взагалі не мав отримувати транзитні `QUERY`.'
        },
        'rt82-hyp-3': {
          label: 'Дублювання EIGRP Router-ID між `SPOKE-09` та `WAN-HUB` викликало SIA.',
          feedback: 'Спростовано: однакові Router-ID не спричиняють `DUAL-3-SIA`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt82-act-safe': {
            label: 'Налаштувати `eigrp stub connected summary` на всіх 25 периферійних spoke-маршрутизаторах (повністю виключаючи їх із запитів `QUERY` хаба) ТА додати `summary-address` на `WAN-HUB` `af-interface Tunnel100` після перевірки, що жоден spoke не слугує транзитом між двома сайтами.',
            feedback: 'Правильне детерміністичне рішення: `eigrp stub connected summary` миттєво припиняє відправку `QUERY`/`SIA-Query` до spoke-вузлів, назавжди усуваючи SIA-скидання через погані канали заводів.'
          },
          'rt82-act-disable-active': {
            label: 'Вимкнути таймер SIA командою `timers active-time disabled` на `WAN-HUB`.',
            feedback: 'Небезпека вічної чорної діри: маршрути в стані `Active` (`Inaccessible`) зависатимуть назавжди без відновлення при реальному зависанні вузла!'
          },
          'rt82-act-stub-hub': {
            label: 'Увімкнути `eigrp stub` на самому `WAN-HUB` замість віддалених сайтів.',
            feedback: 'Зупиняє міжсайтову маршрутизацію: `WAN-HUB` перестане передавати маршрути ядра та інших філій на заводи!'
          }
        },
        preconditions: [
          'Перевірте, чи не редистрибує якийсь завод статичні маршрути OT-обладнання або не є транзитом: за потреби використовуйте `eigrp stub connected summary static` (або `redistributed`), щоб не приховати локальні підмережі.',
          'Урахуйте короткий перезапуск EIGRP-сусідства при увімкненні `eigrp stub` — впроваджуйте почергово або у вікні змін.'
        ],
        riskWarning: 'Ніколи не вмикайте `eigrp stub` наосліп без перевірки типів анонсованих маршрутів spoke-вузла (`static`/`redistributed`), щоб випадково не зрізати локальні OT-підмережі! І НІКОЛИ не ставте `eigrp stub` на центральному WAN-хабі.'
      }
    },
    {
      title: 'Kaskadowe resety sąsiedztw EIGRP Stuck-in-Active (SIA) przez brak trybu stub w oddziałach',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 EIGRP Named Mode / SIA',
      stage1: {
        ticketSummary:
          'Zawsze gdy łącze satelitarne/LTE do zdalnego zakładu `SPOKE-09` ma straty (`35%` packet loss), `WAN-HUB` po ok. 3 minutach zrywa nie tylko `SPOKE-09` błędem `DUAL-5-NBRCHANGE: Peer stuck in active`, lecz także wywołuje falę przeliczeń i opóźnień zbieżności w całych 25 zakładach.',
        reportedTopology:
          '`WAN-HUB` (`C8300`, EIGRP Named Mode `CORP-WAN AS 100`) łączy się tunelami MPLS/DMVPN z 25 zakładami produkcyjnymi (`SPOKE-01..25`); żaden router spoke nie ma `eigrp stub`, a `WAN-HUB` rozgłasza szczegółowe prefiksy bez sumaryzacji.',
        initialConstraints:
          'Wyeliminuj kaskadowe resety SIA bez wyłączania wykrywania faktycznych awarii łączy na centralnym hubie WAN.'
      },
      stage2Probes: {
        'rt82-probe-eigrp-active': {
          label: 'Sprawdź aktywne wpisy topologii EIGRP, logi SIA i status `Stub` sąsiadów na `WAN-HUB`',
          analysis:
            'Kluczowy dowód: przez brak `eigrp stub` na wszystkich 25 spoke oraz brak sumaryzacji na `WAN-HUB`, każdy flap zmusza hub do wysłania `QUERY` do wszystkich 25 zakładów! Stratny `SPOKE-09` gubi `Reply` i `SIA-Reply` w `90s`, a po `180s` `WAN-HUB` resetuje sąsiedztwo.'
        },
        'rt82-probe-spoke-config': {
          label: 'Zweryfikuj konfigurację EIGRP Named Mode i sumaryzację na `WAN-HUB` oraz `SPOKE-09`',
          analysis:
            'Potwierdzenie: routery spoke nie mają `eigrp stub connected summary`, a `Tunnel100` na `WAN-HUB` brakuje `summary-address`, przez co domena zapytań DUAL obejmuje całą sieć WAN.'
        },
        'rt82-probe-kvalues': {
          label: 'Sprawdź współczynniki K metryki EIGRP i zgodność numeru AS',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): niezgodność K-values uniemożliwia nawiązanie sąsiedztwa w ogóle; SIA występuje wyłącznie na już zestawionych sesjach.'
        },
        'rt82-probe-cpu-hub': {
          label: 'Sprawdź obciążenie CPU `WAN-HUB` podczas zdarzeń `SIA`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): CPU huba nie jest przeciążone — proces DUAL czeka wyłącznie na zagubione odpowiedzi `Reply` ze stratnego spoke.'
        }
      },
      stage3Hypotheses: {
        'rt82-hyp-1': {
          label: 'Zdalne zakłady nie mają `eigrp stub` (a `WAN-HUB` brakuje `summary-address`), więc `WAN-HUB` rozsyła DUAL `QUERY` do wszystkich 25 oddziałów; stratny `SPOKE-09` gubi odpowiedzi poza limitem `90s`/`180s` SIA i wyzwala resety sąsiadów.',
          feedback: 'Potwierdzone przez `show eigrp ... topology active` (`Remaining replies: via 10.200.0.9`) i `neighbors detail` z zerem peerów `Stub`.'
        },
        'rt82-hyp-2': {
          label: 'Tryb EIGRP Named Mode `wide-metrics` nie obsługuje pakietów `SIA-Query` / `SIA-Reply`.',
          feedback: 'Obalone: Named Mode w pełni wspiera `SIA-Query`/`SIA-Reply`; `SPOKE-09` nie odpowiedział przez straty pakietów, a w ogóle nie powinien być odpytywany.'
        },
        'rt82-hyp-3': {
          label: 'Zduplikowane Router-ID EIGRP między `SPOKE-09` i `WAN-HUB` wywołało SIA.',
          feedback: 'Obalone: identyczne Router-ID nie powodują `DUAL-3-SIA` w EIGRP.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt82-act-safe': {
            label: 'Skonfiguruj `eigrp stub connected summary` na wszystkich 25 routerach spoke (całkowicie wstrzymując wysyłanie `QUERY` przez `WAN-HUB` do oddziałów) ORAZ dodaj `summary-address` na `WAN-HUB` `af-interface Tunnel100` po upewnieniu się, że żaden spoke nie przenosi ruchu tranzytowego.',
            feedback: 'Poprawne rozwiązanie: `eigrp stub connected summary` natychmiast wyłącza wysyłanie `QUERY`/`SIA-Query` do oddziałów, trwale eliminując resety SIA powodowane przez niestabilne łącza brzegowe.'
          },
          'rt82-act-disable-active': {
            label: 'Wyłącz timer SIA poleceniem `timers active-time disabled` na `WAN-HUB`.',
            feedback: 'Ryzyko trwałej czarnej dziury: trasy w stanie `Active` (`Inaccessible`) zostaną zablokowane na stałe przy rzeczywistym zawieszeniu routera!'
          },
          'rt82-act-stub-hub': {
            label: 'Ustaw `eigrp stub` na `WAN-HUB` zamiast na routerach spoke.',
            feedback: 'Zatrzymuje routing między oddziałami: `WAN-HUB` przestanie rozgłaszać trasy rdzenia i innych oddziałów do zakładów!'
          }
        },
        preconditions: [
          'Zweryfikuj, czy dany spoke nie rozgłasza lokalnych tras statycznych OT lub redystrybuowanych (w razie potrzeby użyj `eigrp stub connected summary static` / `redistributed`, aby nie wyciąć podsieci zakładu).',
          'Uwzględnij krótki reset sąsiedztwa EIGRP po włączeniu `eigrp stub` — wdrażaj oddział po oddziale lub w oknie serwisowym.'
        ],
        riskWarning: 'Nigdy nie włączaj `eigrp stub` bez sprawdzenia, jakie trasy ogłasza router spoke (`static`/`redistributed`), aby przypadkowo nie odciąć sieci OT! I NIGDY nie konfiguruj `eigrp stub` na centralnym hubie WAN.'
      }
    }
  );

  // 83. rt-sim-eigrp-variance-fc-fail
  reg(
    'rt-sim-eigrp-variance-fc-fail',
    {
      title: 'EIGRP variance 2 не балансує резервний WAN-канал через порушення DUAL Feasibility Condition',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco IOS-XE 17.12 EIGRP DUAL / Variance',
      stage1: {
        ticketSummary:
          'На філіальному `BRANCH-R1` налаштовано `variance 2` і `maximum-paths 4` в EIGRP Named Mode для нерівноцінного розподілу `10.90.0.0/16` між `1G` MPLS (`Tu100`) і `500M` IPsec (`Tu200`). Попри те, що метрика `Tu200` укладається у `2x` від `Tu100`, `show ip route 10.90.0.0` показує лише `Tu100`.',
        reportedTopology:
          '`BRANCH-R1` (`C8300`, EIGRP Named Mode `AS 100`) має канали `Tu100` (основний MPLS -> `HUB-1`) і `Tu200` (резервний IPsec -> `HUB-2`) до ЦОД `10.90.0.0/16`.',
        initialConstraints:
          'Увімкніть нерівноцінне балансування через `Tu100` і `Tu200` без ризику петлі DUAL і без спотворення QoS-параметрів `bandwidth` на тунелі.'
      },
      stage2Probes: {
        'rt83-probe-topology-all': {
          label: 'Перевірити таблицю топології `all-links` (`FD` проти `RD`) і RIB для `10.90.0.0/16`',
          analysis:
            'Високосигнальний доказ: повна метрика `Tu200` (`1,920,000`) входить у `variance 2` (`<= 2,560,000`), але `HUB-2` анонсує `RD = 1,350,000`, що `>=` за `FD` основного Successor (`1,280,000`)! Оскільки `Tu200` порушує **умову допустимості DUAL (`RD < FD`)**, він НЕ є Feasible Successor і `variance` його ігнорує!'
        },
        'rt83-probe-int-delay': {
          label: 'Перевірити параметри EIGRP `variance`, `maximum-paths` і затримки `delay` на `HUB-2` / `Tu200`',
          analysis:
            'Підтвердження: завищений `delay 5000` на аплінку `HUB-2` (`Te0/0/2`) підняв `RD` від `HUB-2` (`1,350,000`) вище `FD` на `BRANCH-R1` (`1,280,000`), дискваліфікувавши `Tu200`.'
        },
        'rt83-probe-cef-share': {
          label: 'Перевірити лічильники балансування CEF на `BRANCH-R1`',
          analysis:
            'Марна проба (+6 хв MTTR): CEF лише дублює єдиний маршрут із RIB, бо EIGRP не інсталював `Tu200`.'
        },
        'rt83-probe-ipsec-sa': {
          label: 'Перевірити статус IPsec SA і BFD на `Tunnel200`',
          analysis:
            'Марна проба (+7 хв MTTR): шифрування й сусідство на `Tu200` працюють; проблема суто в математиці `RD < FD`.'
        }
      },
      stage3Hypotheses: {
        'rt83-hyp-1': {
          label: 'Хоча повна метрика `Tu200` (`1,920,000`) менша за `2 * FD` (`2,560,000`), її `Reported Distance` (`RD 1,350,000`) перевищує `FD` Successor (`1,280,000`), порушуючи умову відсутності петель DUAL (`RD < FD`) і блокуючи `variance 2`.',
          feedback: 'Підтверджено через `show eigrp ... topology all-links`: `Tu200` (`1920000/1350000`) відсіюється умовою `1350000 < 1280000`.'
        },
        'rt83-hyp-2': {
          label: 'EIGRP `variance 2` у Named Mode балансує лише шляхи з метрикою < `1.5x` FD.',
          feedback: 'Спростовано: `variance 2` працює так само (`FD_cand <= 2 * FD_best`), але виключно серед валідних Feasible Successors (`RD < FD`).'
        },
        'rt83-hyp-3': {
          label: 'Параметр `maximum-paths 4` заблокував нерівноцінне балансування.',
          feedback: 'Спростовано: для інсталяції кількох шляхів при `variance` параметр `maximum-paths` якраз має бути `>= 2`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt83-act-safe': {
            label: 'Прибрати застарілий завищений `delay 5000` на аплінку ЦОД маршрутизатора `HUB-2` (скоригувавши `delay` так, щоб `RD` від `HUB-2` став строго нижчим за `1,280,000`, напр. `RD = 400,000`, а повний `FD` `Tu200` залишався `<= 2 * 1,280,000`), і перевірити інсталяцію обох шляхів у `show ip route 10.90.0.0`.',
            feedback: 'Правильне детерміністичне рішення: зняття зайвого `delay` повертає `RD < FD` без петель DUAL, роблячи `Tu200` Feasible Successor, щоб `variance 2` збалансував трафік пропорційно метрикам.'
          },
          'rt83-act-raise-variance': {
            label: 'Підняти `variance 2` до `variance 10` на `BRANCH-R1` без коригування `delay`.',
            feedback: 'Абсолютно безрезультатно: навіть `variance 128` НІКОЛИ не інсталює маршрут, що порушує `RD < FD`!'
          },
          'rt83-act-bw-hack': {
            label: 'Задати штучний `bandwidth 10000000` (10G) на `500M` інтерфейсі `Tunnel200`.',
            feedback: 'Ламає QoS і не виконує FC: штучний `bandwidth` ламає відсоткові профілі QoS і все одно не зменшує `Reported Distance` (`RD`), який приходить від сусіда `HUB-2`!'
          }
        },
        preconditions: [
          'Переконайтеся, що зміна `delay` на `Te0/0/2` маршрутизатора `HUB-2` не змінює небажаним чином основну маршрутизацію інших філій за `HUB-2`.',
          'Перевірте наявність `traffic-share balanced` (типово) у `topology base`, щоб навантаження ділилося пропорційно пропускній здатності.'
        ],
        riskWarning: 'Ніколи не підбирайте `variance` навмання без перевірки `RD < FD` у `all-links`! Збільшення `variance` не обходить Feasibility Condition, а маніпуляції з `bandwidth` на живих WAN-тунелях ламають MQC QoS.'
      }
    },
    {
      title: 'EIGRP variance 2 nie równoważy łącza zapasowego przez naruszenie warunku DUAL FC',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco IOS-XE 17.12 EIGRP DUAL / Variance',
      stage1: {
        ticketSummary:
          'W oddziale `BRANCH-R1` włączono `variance 2` i `maximum-paths 4` w EIGRP Named Mode, aby dzielić ruch `10.90.0.0/16` między `1G` MPLS (`Tu100`) i `500M` IPsec (`Tu200`). Mimo że metryka `Tu200` mieści się w `2x` względem `Tu100`, `show ip route 10.90.0.0` zawiera tylko `Tu100`.',
        reportedTopology:
          '`BRANCH-R1` (`C8300`, EIGRP Named Mode `AS 100`) utrzymuje `Tu100` (główny MPLS -> `HUB-1`) oraz `Tu200` (zapasowy IPsec -> `HUB-2`) do centrum danych `10.90.0.0/16`.',
        initialConstraints:
          'Uruchom bezpieczne nierównokosztowe równoważenie obciążenia na `Tu100` i `Tu200` bez ryzyka pętli DUAL oraz bez psucia polityk QoS bazujących na `bandwidth`.'
      },
      stage2Probes: {
        'rt83-probe-topology-all': {
          label: 'Sprawdź tablicę topologii `all-links` (`FD` vs `RD`) oraz RIB dla `10.90.0.0/16`',
          analysis:
            'Kluczowy dowód: całkowita metryka `Tu200` (`1,920,000`) mieści się w `variance 2` (`<= 2,560,000`), lecz `HUB-2` rozgłasza `RD = 1,350,000`, czyli `>=` względem `FD` głównego Successora (`1,280,000`)! Ponieważ `Tu200` narusza **warunek wykonalności DUAL (`RD < FD`)**, nie jest Feasible Successorem i `variance` go pomija!'
        },
        'rt83-probe-int-delay': {
          label: 'Zweryfikuj ustawienia EIGRP `variance`, `maximum-paths` oraz `delay` na `HUB-2` / `Tu200`',
          analysis:
            'Potwierdzenie: zawyżone `delay 5000` pozostawione na łączu DC `HUB-2` (`Te0/0/2`) podniosło `RD` od `HUB-2` (`1,350,000`) ponad `FD` na `BRANCH-R1` (`1,280,000`), dyskwalifikując `Tu200`.'
        },
        'rt83-probe-cef-share': {
          label: 'Sprawdź liczniki podziału ruchu CEF na `BRANCH-R1`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): CEF odzwierciedla wyłącznie pojedynczy wpis z RIB, bo EIGRP nie wypromował `Tu200`.'
        },
        'rt83-probe-ipsec-sa': {
          label: 'Sprawdź status IPsec SA i BFD na `Tunnel200`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): szyfrowanie i sąsiedztwo na `Tu200` działają poprawnie — problem leży wyłącznie w warunku `RD < FD`.'
        }
      },
      stage3Hypotheses: {
        'rt83-hyp-1': {
          label: 'Choć metryka całkowita `Tu200` (`1,920,000`) mieści się w `variance 2` (`<= 2,560,000`), jego `Reported Distance` (`RD 1,350,000`) jest `>=` niż `FD` Successora (`1,280,000`), łamiąc warunek bezpętlowości DUAL (`RD < FD`).',
          feedback: 'Potwierdzone przez `show eigrp ... topology all-links`: `Tu200` (`1920000/1350000`) odpada na teście `1350000 < 1280000`.'
        },
        'rt83-hyp-2': {
          label: 'EIGRP `variance 2` w Named Mode równoważy tylko ścieżki z metryką poniżej `1.5x` FD.',
          feedback: 'Obalone: `variance 2` działa identycznie (`FD_cand <= 2 * FD_best`), ale wyłącznie dla ścieżek spełniających `RD < FD`.'
        },
        'rt83-hyp-3': {
          label: '`maximum-paths 4` blokuje nierównokosztowe równoważenie ruchu.',
          feedback: 'Obalone: `maximum-paths` musi wynosić `>= 2`, aby `variance` zainstalował w RIB więcej niż jedną trasę.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt83-act-safe': {
            label: 'Usuń zawyżone `delay 5000` na łączu DC routera `HUB-2` (obniżając `RD` z `HUB-2` ściśle poniżej `1,280,000`, np. `RD = 400,000`, przy `FD` `Tu200 <= 2 * 1,280,000`) i potwierdź pojawienie się obu ścieżek w `show ip route 10.90.0.0`.',
            feedback: 'Poprawne rozwiązanie: skorygowanie zawyżonego `delay` przywraca warunek `RD < FD` bez ryzyka pętli DUAL, dzięki czemu `Tu200` staje się Feasible Successorem i `variance 2` instaluje go w RIB.'
          },
          'rt83-act-raise-variance': {
            label: 'Zwiększ `variance 2` do `variance 10` na `BRANCH-R1` bez zmiany `delay`.',
            feedback: 'Całkowicie nieskuteczne: nawet `variance 128` NIGDY nie doda ścieżki niespełniającej warunku wykonalności (`RD < FD`)!'
          },
          'rt83-act-bw-hack': {
            label: 'Wpisz sztuczne `bandwidth 10000000` (10G) na `500M` tunelu `Tunnel200`.',
            feedback: 'Niszczy QoS i nie spełnia FC: fałszowanie `bandwidth` psuje procentowe kolejki QoS i nie obniża `Reported Distance` (`RD`) rozgłaszanego przez `HUB-2`!'
          }
        },
        preconditions: [
          'Zweryfikuj, czy korekta `delay` na `Te0/0/2` routera `HUB-2` nie zmienia niepożądanie ścieżki głównej w innych oddziałach.',
          'Sprawdź aktywność `traffic-share balanced` (domyślne) w `topology base`, aby proporcje ruchu odpowiadały metrykom.'
        ],
        riskWarning: 'Nigdy nie podbijaj ślepo mnożnika `variance` bez sprawdzenia `RD < FD` w `all-links`! Zwiększanie `variance` nie omija Feasibility Condition, a fałszowanie `bandwidth` na tunelach WAN psuje polityki MQC QoS.'
      }
    }
  );

  // 84. rt-sim-isis-overload-mtu-padding
  reg(
    'rt-sim-isis-overload-mtu-padding',
    {
      title: 'IS-IS застрягає в INIT через IIH Hello padding та втрачає транзит через статичний set-overload-bit',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 IS-IS / MTU & Overload',
      stage1: {
        ticketSummary:
          'Після нічних робіт у ядрі виникли два збої IS-IS: (1) новий транк Level-2 `CORE-1 <-> CORE-2` застряг у стані `INIT`, а (2) `CORE-3` після перезавантаження піднявся, але IS-IS веде весь транзит в обхід `CORE-3` й ізолює одноплечі вузли за ним.',
        reportedTopology:
          '`CORE-1` (`Te0/0/1`, `mtu 1500`) <--1500B L2-транк оператора--> `CORE-2` (`Te0/0/1`, `mtu 9000` / `clns mtu 8997`), плюс `CORE-3` (`ASR1002-HX`) у кільці IS-IS Level-2.',
        initialConstraints:
          'Підніміть `CORE-1 <-> CORE-2` в `UP` із чесним узгодженням L2/CLNS MTU та поверніть транзит на `CORE-3`, зберігши захисний `on-startup` на майбутні перезавантаження.'
      },
      stage2Probes: {
        'rt84-probe-isis-adj': {
          label: 'Перевірити стан суміжності IS-IS, `clns mtu` і MTU інтерфейсів на `CORE-1` та `CORE-2`',
          analysis:
            'Високосигнальний доказ #1: IS-IS за замовчуванням доповнює IIH Hello-пакети (`padding`) до повного `CLNS MTU` інтерфейсу (`8997B` на `CORE-2` проти `1497B` на `CORE-1`). `1500B` операторський транк відкидає `8997B` Hello від `CORE-2`, зупиняючи сесію в `INIT`!'
        },
        'rt84-probe-isis-olbit': {
          label: 'Перевірити прапорець перевантаження `OL` в LSP `CORE-3` і секцію `router isis` на `CORE-3`',
          analysis:
            'Високосигнальний доказ #2: перед роботами на `CORE-3` задали постійний безумовний `set-overload-bit` (без `on-startup wait-for-bgp`), через що `OL=1` залишився у LSP назавжди й SPF відмовився пропускати транзит через `CORE-3`!'
        },
        'rt84-probe-isis-net': {
          label: 'Перевірити унікальність System-ID і рівень `is-type` Level-2',
          analysis:
            'Марна проба (+6 хв MTTR): адреси зон `49.0001` та рівень Level-2 збігаються.'
        },
        'rt84-probe-bgp-core3': {
          label: 'Перевірити стан BGP-сесій на `CORE-3`',
          analysis:
            'Марна проба (+7 хв MTTR): BGP-піри на `CORE-3` уже `Established` — трафік оминає `CORE-3` суто через `OL=1` в IS-IS.'
        }
      },
      stage3Hypotheses: {
        'rt84-hyp-1': {
          label: '`CORE-2` доповнює IS-IS IIH Hello до `8997B` (`mtu 9000`), що губиться на `1500B` каналі та тримає `CORE-1 <-> CORE-2` в `INIT`, тоді як `CORE-3` виставляє постійний `OL=1` через статичний `set-overload-bit` без `on-startup`.',
          feedback: 'Підтверджено через `show clns interface` (`8997` проти `1497`) та `show isis database CORE-3.00-00 detail` (`Att/P/OL: 0/0/1`).'
        },
        'rt84-hyp-2': {
          label: '`CORE-1` та `CORE-2` мають різні Area Address (`49.0001` проти `49.0002`), що зриває Level-2.',
          feedback: 'Спростовано: Level-2 суміжності не вимагають збігу Area Address, і в обох `49.0001` однаковий.'
        },
        'rt84-hyp-3': {
          label: 'На `CORE-3` закінчилася памʼять TCAM, що автоматично ввімкнуло `OL=1`.',
          feedback: 'Спростовано: `show running-config` прямо містить статичну команду `set-overload-bit`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt84-act-safe': {
            label: 'Вирівняти `mtu 1500` / `clns mtu 1497` на `CORE-2` `TenGigabitEthernet0/0/1` відповідно до `CORE-1` і `1500B` каналу, щоб Hello padding проходив нативно, ТА замінити статичний `set-overload-bit` на `CORE-3` на `set-overload-bit on-startup wait-for-bgp` (миттєво скидаючи `OL=1`).',
            feedback: 'Правильне детерміністичне рішення: відновлює чесне `1500B`/`1497B` сусідство IS-IS без приховування розбіжності MTU, знімає вічний `OL=1` на `CORE-3` і зберігає BGP-захист при наступних перезавантаженнях.'
          },
          'rt84-act-no-pad-only': {
            label: 'Залишити `mtu 9000` на `CORE-2`, назавжди прописавши `no isis hello-padding` і не чіпаючи `set-overload-bit` на `CORE-3`.',
            feedback: 'Залишає обидві проблеми: `no isis hello-padding` дозволить сусідству піднятися, але пакети даних/LSP >1500B дропатимуться на транку, а `CORE-3` залишиться ізольованим!'
          },
          'rt84-act-rm-ol-completely': {
            label: 'Повністю видалити `set-overload-bit` без `on-startup` і підняти `CORE-1` до `mtu 9000` на `1500B` каналі.',
            feedback: 'Подвійний збій: `1500B` транк усе одно дропатиме `9000B` Hello з обох боків, а відсутність `on-startup` спричинить чорні діри BGP при майбутніх перезавантаженнях `CORE-3`.'
          }
        },
        preconditions: [
          'Підтвердьте `ping ... size 1500 df-bit` / `1501` фактичний L2-ліміт каналу `CORE-1 <-> CORE-2`, перш ніж встановлювати `mtu 1500`.',
          'Переконайтеся, що всі BGP-сесії на `CORE-3` уже `Established` і зійшлися, перед тим як знімати статичний `set-overload-bit`.'
        ],
        riskWarning: 'Ніколи не використовуйте `no isis hello-padding` як постійну заміну узгодженню L2/CLNS MTU — IS-IS навмисне тестує канал розміром Hello, щоб не допускати чорних дір для великих LSP! А `set-overload-bit` завжди поєднуйте з `on-startup <sec|wait-for-bgp>`.'
      }
    },
    {
      title: 'IS-IS zatrzymuje się w INIT przez padding Hello i traci tranzyt przez statyczny overload bit',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 IS-IS / MTU & Overload',
      stage1: {
        ticketSummary:
          'Po nocnych pracach w rdzeniu ujawniły się dwie awarie IS-IS: (1) nowe łącze Level-2 `CORE-1 <-> CORE-2` utknęło na stałe w stanie `INIT`, oraz (2) `CORE-3` wstał po restarcie, lecz IS-IS omija go z ruchem tranzytowym i odcina odnogi podłączone wyłącznie do `CORE-3`.',
        reportedTopology:
          '`CORE-1` (`Te0/0/1`, `mtu 1500`) <--1500B łącze L2 operatora--> `CORE-2` (`Te0/0/1`, `mtu 9000` / `clns mtu 8997`), oraz `CORE-3` (`ASR1002-HX`) w pierścieniu IS-IS Level-2.',
        initialConstraints:
          'Przywróć sąsiedztwo `CORE-1 <-> CORE-2` do `UP` z rzetelną zgodnością L2/CLNS MTU oraz ruch tranzytowy przez `CORE-3`, zachowując ochronę `on-startup` przy przyszłych restartach.'
      },
      stage2Probes: {
        'rt84-probe-isis-adj': {
          label: 'Sprawdź stan sąsiadów IS-IS, `clns mtu` i MTU interfejsów na `CORE-1` oraz `CORE-2`',
          analysis:
            'Kluczowy dowód #1: IS-IS domyślnie dopełnia ramki IIH Hello (`padding`) do pełnego `CLNS MTU` interfejsu (`8997B` na `CORE-2` vs `1497B` na `CORE-1`). Łącze `1500B` operatora wycina ramki `8997B` od `CORE-2`, zatrzymując relację w `INIT`!'
        },
        'rt84-probe-isis-olbit': {
          label: 'Sprawdź flagę `OL` (Overload) w LSP `CORE-3` oraz konfigurację `router isis` na `CORE-3`',
          analysis:
            'Kluczowy dowód #2: na `CORE-3` wpisano stałe bezwarunkowe `set-overload-bit` (bez `on-startup wait-for-bgp`), co na stałe utrwaliło `OL=1` w LSP i wyłączyło `CORE-3` z tranzytu SPF!'
        },
        'rt84-probe-isis-net': {
          label: 'Sprawdź unikalność System-ID oraz konfigurację Level-2',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): adresy obszaru `49.0001` oraz poziom Level-2 są w pełni spójne.'
        },
        'rt84-probe-bgp-core3': {
          label: 'Sprawdź sesje BGP na `CORE-3`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): sesje BGP na `CORE-3` są już `Established` — ruch omija `CORE-3` wyłącznie z powodu `OL=1` w IS-IS.'
        }
      },
      stage3Hypotheses: {
        'rt84-hyp-1': {
          label: '`CORE-2` dopełnia pakiety IS-IS IIH Hello do `8997B` (`mtu 9000`), które giną na łączu `1500B`, blokując `CORE-1 <-> CORE-2` w `INIT`, a `CORE-3` ogłasza stały bit `OL=1` przez statyczne `set-overload-bit` bez `on-startup`.',
          feedback: 'Potwierdzone przez `show clns interface` (`8997` vs `1497`) oraz `show isis database CORE-3.00-00 detail` (`Att/P/OL: 0/0/1`).'
        },
        'rt84-hyp-2': {
          label: '`CORE-1` i `CORE-2` mają różne Area Address (`49.0001` vs `49.0002`), co zrywa Level-2.',
          feedback: 'Obalone: sąsiedztwo Level-2 nie wymaga zgodnych Area Address, a oba routery i tak używają `49.0001`.'
        },
        'rt84-hyp-3': {
          label: '`CORE-3` wyczerpał pamięć TCAM, co automatycznie włączyło bit `OL=1`.',
          feedback: 'Obalone: `show running-config` na `CORE-3` zawiera bezpośrednio statyczne polecenie `set-overload-bit`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt84-act-safe': {
            label: 'Dopasuj `mtu 1500` / `clns mtu 1497` na `CORE-2` `TenGigabitEthernet0/0/1` do `CORE-1` i łącza `1500B`, aby dopełnianie Hello działało natywnie, ORAZ zamień statyczne `set-overload-bit` na `CORE-3` na `set-overload-bit on-startup wait-for-bgp` (czyszcząc `OL=1` natychmiast).',
            feedback: 'Poprawne rozwiązanie: przywraca zgodne sąsiedztwo IS-IS `1500B`/`1497B` bez ukrywania niezgodności MTU, zdejmuje stały `OL=1` na `CORE-3` i zachowuje ochronę przy przyszłych restartach.'
          },
          'rt84-act-no-pad-only': {
            label: 'Zostaw `mtu 9000` na `CORE-2`, włącz na stałe `no isis hello-padding` i zostaw `set-overload-bit` na `CORE-3`.',
            feedback: 'Pozostawia oba problemy: `no isis hello-padding` pozwoli zestawić sąsiedztwo, lecz pakiety LSP/danych `>1500B` zginą na łączu, a `CORE-3` pozostanie odcięty!'
          },
          'rt84-act-rm-ol-completely': {
            label: 'Usuń `set-overload-bit` całkowicie bez `on-startup` i podnieś `CORE-1` do `mtu 9000` na łączu `1500B`.',
            feedback: 'Podwójna awaria: łącze `1500B` odrzuci `9000B` Hello z obu stron, a brak `on-startup` wywoła blackhole BGP przy kolejnym restarcie `CORE-3`.'
          }
        },
        preconditions: [
          'Zweryfikuj testem `ping ... size 1500 df-bit` / `1501` rzeczywiste MTU toru `CORE-1 <-> CORE-2` przed ustawieniem `mtu 1500`.',
          'Potwierdź pełną zbieżność BGP na `CORE-3` (`show ip bgp summary`), zanim zdejmiesz statyczny `set-overload-bit`.'
        ],
        riskWarning: 'Nigdy nie traktuj `no isis hello-padding` jako trwałego zamiennika zgodnego L2/CLNS MTU — IS-IS dopełnia Hello celowo, aby wyłapywać czarne dziury przed awarią dużych LSP! Z kolei `set-overload-bit` zawsze łącz z `on-startup <sec|wait-for-bgp>`.'
      }
    }
  );

  // 85. rt-sim-redist-eigrp-ospf-tag-loop
  reg(
    'rt-sim-redist-eigrp-ospf-tag-loop',
    {
      title: 'Двостороння петля редистрибуції EIGRP (170) <-> OSPF (110) між двома ASBR без тегів',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 Mutual Redistribution',
      stage1: {
        ticketSummary:
          'Після ввімкнення резервної редистрибуції на другому граничному комутаторі (`ASBR-2`) між `OSPF 1` і `EIGRP 100` трафік до філіальної підмережі `10.77.0.0/16` (`D EX 170`) падає з `TTL expired in transit`, а traceroute нескінченно стрибає `ASBR-1 <-> ASBR-2`.',
        reportedTopology:
          '`ASBR-1` та `ASBR-2` (`C9500-48Y4C`) поєднують `OSPF Area 0` (`CORE`) і `EIGRP 100` (`BRANCH-GW`, що анонсує `10.77.0.0/16` як `D EX`, `AD 170`). Обидва ASBR взаємно редистрибують `OSPF <-> EIGRP` без тегів `route-map`.',
        initialConstraints:
          'Назавжди приберіть петлю маршрутизації `ASBR-1 <-> ASBR-2`, зберігши двостороннє резервування через обидва ASBR.'
      },
      stage2Probes: {
        'rt85-probe-rib-ad': {
          label: 'Порівняти `show ip route 10.77.0.0`, базу OSPF Type-5 і `traceroute` на `ASBR-1` і `ASBR-2`',
          analysis:
            'Високосигнальний доказ: класична петля інверсії AD! `10.77.0.0/16` приходить в EIGRP як `D EX` (`AD 170`). `ASBR-1` віддає її в OSPF як `O E2` (`AD 110`). Оскільки **`OSPF AD 110 < EIGRP External AD 170`**, `ASBR-2` обирає шлях OSPF через `ASBR-1` замість прямого EIGRP і повертає його назад у EIGRP!'
        },
        'rt85-probe-redist-cfg': {
          label: 'Перевірити команди `redistribute` та теги `route-map` на `ASBR-1` і `ASBR-2`',
          analysis:
            'Підтвердження: обидва ASBR мають голі `redistribute` без тегування — це гарантує петлю зворотного звʼязку для кожного зовнішнього EIGRP-маршруту `AD 170`.'
        },
        'rt85-probe-stp-loop': {
          label: 'Перевірити зміни топології Spanning Tree у VLAN між `ASBR-1` та `ASBR-2`',
          analysis:
            'Марна проба (+6 хв MTTR): `traceroute` явно стрибає між L3 IP-адресами обох ASBR — це L3-петля маршрутизації, а не L2-шторм STP.'
        },
        'rt85-probe-eigrp-sia': {
          label: 'Перевірити SIA-записи в топології EIGRP на `ASBR-1`',
          analysis:
            'Марна проба (+7 хв MTTR): маршрути не застрягли в SIA, а активно циркулюють між таблицями `OSPF <-> EIGRP`.'
        }
      },
      stage3Hypotheses: {
        'rt85-hyp-1': {
          label: 'Оскільки `OSPF External AD 110 < EIGRP External AD 170` і жоден ASBR не фільтрує теги через `route-map`, редистрибутовані префікси `EIGRP EX` (`10.77.0.0/16`) перемагають в OSPF на сусідньому ASBR і знову впорскуються в EIGRP, утворюючи стійку петлю `ASBR-1 <-> ASBR-2`.',
          feedback: 'Підтверджено через `show ip route` (`O E2 [110/20]` на сусідній ASBR), зациклений `traceroute` і відсутність `route-map`.'
        },
        'rt85-hyp-2': {
          label: '`ASBR-2` використав `OSPF E1` замість `E2`, що змінило пріоритет метрики.',
          feedback: 'Спростовано: `show ip route` показує `O E2 [110/20]`, а рішення ухвалюється за `AD` (`110 < 170`) ще до метрики.'
        },
        'rt85-hyp-3': {
          label: 'Механізм EIGRP `split-horizon` відмовив між `ASBR-1` та `ASBR-2`.',
          feedback: 'Спростовано: `split-horizon` працює в межах одного інтерфейсу EIGRP і не захищає від повернення маршруту через інший протокол OSPF.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt85-act-safe': {
            label: 'Впровадити симетричні тегові фільтри `route-map` на ОБОХ `ASBR-1` та `ASBR-2` (`EIGRP -> OSPF`: забороняти tag `110`, ставити tag `170`; `OSPF -> EIGRP`: забороняти tag `170`, ставити tag `110`), а також виставити `distance ospf external 171` (або `distance eigrp 90 105`), щоб власні зовнішні маршрути EIGRP не перебивалися відбитим OSPF.',
            feedback: 'Правильне детерміністичне рішення: двосторонній захист тегами миттєво блокує зворотну редистрибуцію, а коригування AD гарантує, що `ASBR-1`/`ASBR-2` обиратимуть прямий EIGRP замість обходу через сусіда OSPF.'
          },
          'rt85-act-rm-asbr2': {
            label: 'Назавжди видалити всю редистрибуцію на `ASBR-2`, залишивши лише `ASBR-1`.',
            feedback: 'Знищує резервування: при відмові або оновленні `ASBR-1` звʼязок між доменами OSPF і EIGRP повністю обірветься.'
          },
          'rt85-act-acl-static': {
            label: 'Прописати `ip route 10.77.0.0 255.255.0.0 Null0` на `ASBR-2` для розриву петлі.',
            feedback: 'Створює чорну діру для `10.77.0.0/16` через `ASBR-2` і не вирішує петлі на жодних інших префіксах `D EX`!'
          }
        },
        preconditions: [
          'Спочатку створіть `route-map` на обох `ASBR-1` і `ASBR-2`, і лише потім привʼязуйте їх до команд `redistribute`.',
          'Перевірте, чи не використовуються теги `110` або `170` іншими статичними/зовнішніми маршрутами в мережі.'
        ],
        riskWarning: 'Самі теги блокують **повторну редистрибуцію**, але для `D EX` (`AD 170`) `ASBR-2` однаково може обрати шлях `O E2 (AD 110)` через `ASBR-1` замість прямого `EIGRP (AD 170)` (неоптимальний гак!), якщо додатково не узгодити `distance` (`distance ospf external 171` або `distance eigrp 90 105`) на обох ASBR!'
      }
    },
    {
      title: 'Dwustronna pętla redystrybucji EIGRP (170) <-> OSPF (110) między dwoma ASBR bez tagów',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 Mutual Redistribution',
      stage1: {
        ticketSummary:
          'Po uruchomieniu zapasowej redystrybucji na drugim routerze brzegowym (`ASBR-2`) między `OSPF 1` i `EIGRP 100` ruch do podsieci oddziałowej `10.77.0.0/16` (`D EX 170`) ginie z komunikatem `TTL expired in transit`, a traceroute krąży bez końca między `ASBR-1` i `ASBR-2`.',
        reportedTopology:
          '`ASBR-1` i `ASBR-2` (`C9500-48Y4C`) łączą `OSPF Area 0` (`CORE`) z `EIGRP 100` (`BRANCH-GW` rozgłaszający `10.77.0.0/16` jako `D EX`, `AD 170`). Oba ASBR prowadzą wzajemną redystrybucję `OSPF <-> EIGRP` bez tagów `route-map`.',
        initialConstraints:
          'Wyeliminuj pętlę routingu `ASBR-1 <-> ASBR-2` na stałe, zachowując pełną redundancję przez oba ASBR.'
      },
      stage2Probes: {
        'rt85-probe-rib-ad': {
          label: 'Porównaj `show ip route 10.77.0.0`, bazę OSPF Type-5 i `traceroute` na `ASBR-1` oraz `ASBR-2`',
          analysis:
            'Kluczowy dowód: klasyczna pętla inwersji AD! `10.77.0.0/16` wchodzi do EIGRP jako `D EX` (`AD 170`). `ASBR-1` wstrzykuje ją do OSPF jako `O E2` (`AD 110`). Ponieważ **`OSPF AD 110 < EIGRP External AD 170`**, `ASBR-2` wybiera ścieżkę OSPF przez `ASBR-1` ponad natywny EIGRP i wstrzykuje ją Z POWROTEM do EIGRP!'
        },
        'rt85-probe-redist-cfg': {
          label: 'Sprawdź polecenia `redistribute` i filtry tagów `route-map` na `ASBR-1` oraz `ASBR-2`',
          analysis:
            'Potwierdzenie: oba ASBR używają gołego `redistribute` bez tagów — gwarantując pętle zwrotne dla każdego zewnętrznego prefiksu EIGRP `AD 170`.'
        },
        'rt85-probe-stp-loop': {
          label: 'Sprawdź zmiany topologii Spanning Tree w VLAN między `ASBR-1` i `ASBR-2`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): `traceroute` krąży między adresami IP warstwy L3 obu ASBR — to pętla routingu L3, nie burza STP.'
        },
        'rt85-probe-eigrp-sia': {
          label: 'Sprawdź wpisy SIA w topologii EIGRP na `ASBR-1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): trasy nie są zablokowane w SIA, lecz aktywnie krążą między tablicami `OSPF <-> EIGRP`.'
        }
      },
      stage3Hypotheses: {
        'rt85-hyp-1': {
          label: 'Ponieważ `OSPF External AD 110 < EIGRP External AD 170`, a żaden ASBR nie filtruje tagów w `route-map`, zredystrybuowane prefiksy `EIGRP EX` (`10.77.0.0/16`) wygrywają w OSPF na drugim ASBR i wracają do EIGRP w stałej pętli `ASBR-1 <-> ASBR-2`.',
          feedback: 'Potwierdzone przez `show ip route` (`O E2 [110/20]` do drugiego ASBR), zapętlony `traceroute` i brak tagujących `route-map`.'
        },
        'rt85-hyp-2': {
          label: '`ASBR-2` zastosował `OSPF E1` zamiast `E2`, co zmieniło preferencję metryk.',
          feedback: 'Obalone: `show ip route` wskazuje `O E2 [110/20]`, a o wygranej decyduje `AD` (`110 < 170`) przed oceną metryki.'
        },
        'rt85-hyp-3': {
          label: 'Mechanizm `split-horizon` EIGRP zawiódł między `ASBR-1` i `ASBR-2`.',
          feedback: 'Obalone: `split-horizon` działa w ramach jednej domeny EIGRP per interfejs i nie chroni przed powrotem trasy przez obcy proces OSPF.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt85-act-safe': {
            label: 'Wdróż symetryczne filtry tagów `route-map` na OBU `ASBR-1` i `ASBR-2` (`EIGRP -> OSPF`: blokuj tag `110`, ustaw tag `170`; `OSPF -> EIGRP`: blokuj tag `170`, ustaw tag `110`), oraz ustaw `distance ospf external 171` (lub `distance eigrp 90 105`), aby natywne trasy `D EX` nie były nadpisywane przez OSPF.',
            feedback: 'Poprawne rozwiązanie: dwukierunkowe tagowanie natychmiast blokuje ponowne wstrzykiwanie tras, a korekta AD gwarantuje wybór bezpośredniego EIGRP zamiast objazdu przez drugiego ASBR.'
          },
          'rt85-act-rm-asbr2': {
            label: 'Usuń na stałe redystrybucję z `ASBR-2`, pozostawiając tylko `ASBR-1`.',
            feedback: 'Likwiduje redundancję: awaria lub przeładowanie `ASBR-1` całkowicie odetnie wymianę tras między domenami OSPF i EIGRP.'
          },
          'rt85-act-acl-static': {
            label: 'Dodaj `ip route 10.77.0.0 255.255.0.0 Null0` na `ASBR-2`, aby przerwać pętlę.',
            feedback: 'Tworzy czarną dziurę dla `10.77.0.0/16` przez `ASBR-2` i nie rozwiązuje pętli dla żadnych innych prefiksów `D EX`!'
          }
        },
        preconditions: [
          'Zdefiniuj obiekty `route-map` na obu ASBR ZANIM przypniesz je do poleceń `redistribute`.',
          'Sprawdź, czy tagi `110` lub `170` nie kolidują z innymi istniejącymi trasami statycznymi/zewnętrznymi.'
        ],
        riskWarning: 'Samo filtrowanie tagami blokuje **ponowną redystrybucję**, lecz dla tras `D EX` (`AD 170`) `ASBR-2` nadal wybierze ścieżkę `O E2 (AD 110)` przez `ASBR-1` zamiast bezpośredniego `EIGRP (AD 170)` (nieoptymalne trasowanie!), jeśli nie dostosujesz też `distance` (`distance ospf external 171` lub `distance eigrp 90 105`) na obu ASBR!'
      }
    }
  );

  // 86. rt-sim-mpls-pe-ce-downbit-drop
  reg(
    'rt-sim-mpls-pe-ce-downbit-drop',
    {
      title: 'MPLS L3VPN PE-CE OSPF відкидає міжсайтові маршрути через Down-Bit (DN) на VRF-Lite CE',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 MPLS PE-CE OSPF',
      stage1: {
        ticketSummary:
          'У резервованому філіалі `SITE-B` комутатор доступу VRF-Lite `CE-SW2` бачить підмережу віддаленого сайту `SITE-A` (`10.30.0.0/16`) у своїй базі LSDB `OSPF VRF CORP` від `CE-SW1`, але відмовляється інсталювати її в `show ip route vrf CORP` — зриваючи міжсайтовий звʼязок через `CE-SW2`.',
        reportedTopology:
          '`SITE-A` (`10.30.0.0/16`) <--MP-BGP VPNv4--> `PE-1` (`ASR1002-HX`) --OSPF VRF CORP--> `CE-SW1` (`C9500` VRF-Lite) --Внутрішній OSPF Area 0--> `CE-SW2` (`C9500` VRF-Lite, теж підключений до `PE-2`).',
        initialConstraints:
          'Дозвольте `CE-SW2` коректно інсталювати `10.30.0.0/16`, не вимикаючи захист від петель MPLS PE-to-PE на операторських маршрутизаторах `PE-1` і `PE-2`.'
      },
      stage2Probes: {
        'rt86-probe-dnbit': {
          label: 'Перевірити прапорець `DN` в LSA Type-3 та таблицю маршрутизації `VRF CORP` на `CE-SW2`',
          analysis:
            'Високосигнальний доказ: при передачі маршрутів із MP-BGP VPNv4 у PE-CE OSPF `PE-1` за RFC 4577 виставляє **Downward (`DN`) bit** у Type-3 LSA (і `domain-tag` у Type-5/7) для захисту від MPLS-петель між PE. Оскільки на `CE-SW2` задано `router ospf 10 vrf CORP` БЕЗ **`capability vrf-lite`**, `CE-SW2` вважає себе MPLS PE і відкидає кожну LSA з `DN=1`!'
        },
        'rt86-probe-vrf-ospf': {
          label: 'Перевірити атрибути процесу OSPF `VRF` (`Capability`, `Domain-ID`, `Sham-Link`) на `PE-1` і `CE-SW2`',
          analysis:
            'Підтвердження: `CE-SW2` не підключений до MPLS Superbackbone, але без `capability vrf-lite` виконує PE-перевірки `DN-bit` та `domain-tag`.'
        },
        'rt86-probe-bgp-vpnv4': {
          label: 'Перевірити імпорт маршруту `10.30.0.0/16` в MP-BGP VPNv4 на `PE-1` і `PE-2`',
          analysis:
            'Марна проба (+6 хв MTTR): доставка через MP-BGP до `PE-1`/`PE-2` успішна — `PE-1` уже передав Type-3 LSA в LSDB `CE-SW2`.'
        },
        'rt86-probe-ldp-labels': {
          label: 'Перевірити таблицю міток MPLS LDP на `PE-1`',
          analysis:
            'Марна проба (+7 хв MTTR): ядро MPLS працює чисто; маршрут не проходить локальний розрахунок OSPF-у-RIB на `CE-SW2`.'
        }
      },
      stage3Hypotheses: {
        'rt86-hyp-1': {
          label: '`CE-SW2` запускає `router ospf 10 vrf CORP` без `capability vrf-lite`, через що цей не-PE комутатор приймає LSA Type-3 від `PE-1` із `DN-bit=1` (`10.30.0.0/16`) за MPLS-петлю PE-to-PE й викидає її з VRF RIB.',
          feedback: 'Підтверджено через `show ip ospf vrf CORP database summary` (`Options: ... Downward`) та відсутній `capability vrf-lite` на `CE-SW2`.'
        },
        'rt86-hyp-2': {
          label: 'У `PE-1` та `PE-2` не збігаються `Domain-ID`, що перетворює `10.30.0.0/16` на `Type-5` без `FA`.',
          feedback: 'Спростовано: `CE-SW2` прямо відображає `10.30.0.0` як `Summary Links (Type-3)` із прапорцем `Downward`.'
        },
        'rt86-hyp-3': {
          label: 'OSPF Area 0 не працює всередині VRF без `bgp redist-internal` на `PE-1`.',
          feedback: 'Спростовано: Area 0 працює нативно в `vrf CORP`; відмова викликана виключно відсутністю `capability vrf-lite` на `CE-SW2`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt86-act-safe': {
            label: 'Налаштувати `capability vrf-lite` під `router ospf 10 vrf CORP` на не-PE пристроях VRF-Lite CE (`CE-SW1` та `CE-SW2`), вимкнувши PE-перевірки `DN-bit`/`domain-tag` на клієнтських вузлах зі збереженням повного захисту MPLS-петель на `PE-1` і `PE-2` — і розгорнути OSPF `sham-link` між loopback-адресами PE за наявності внутрішньосайтового backdoor-лінка.',
            feedback: 'Правильне детерміністичне рішення: `capability vrf-lite` повідомляє `CE-SW1`/`CE-SW2`, що вони є клієнтськими VRF-Lite CE, миттєво інсталюючи `10.30.0.0/16` без ослаблення безпеки на PE.'
          },
          'rt86-act-vrf-lite-on-pe': {
            label: 'Задати `capability vrf-lite` на провайдерських MPLS маршрутизаторах `PE-1` та `PE-2`.',
            feedback: 'Критична загроза MPLS-петлі: вимкнення `DN-bit`/`domain-tag` на реальних MPLS PE дозволить `PE-2` затягнути маршрути `PE-1` назад у MP-BGP!'
          },
          'rt86-act-rm-vrf': {
            label: 'Вивести `CE-SW2` із `VRF CORP` у глобальну таблицю маршрутизації.',
            feedback: 'Руйнує ізоляцію VRF і негайно зриває піринг із `PE-2`.'
          }
        },
        preconditions: [
          'Переконайтеся, що `CE-SW1` і `CE-SW2` — чисті VRF-Lite CE без жодної сесії MP-BGP VPNv4, перш ніж додавати `capability vrf-lite`.',
          'Урахуйте короткий перезапуск OSPF VRF процесу (~5с) на `CE-SW2` при застосуванні `capability vrf-lite` — перевірте, що `CE-SW1` у цей момент обслуговує трафік.'
        ],
        riskWarning: 'НІКОЛИ не прописуйте `capability vrf-lite` на реальному MPLS L3VPN PE-маршрутизаторі з MP-BGP VPNv4! Ця команда призначена суто для не-MPLS VRF-Lite CE комутаторів/маршрутизаторів.'
      }
    },
    {
      title: 'MPLS L3VPN PE-CE OSPF odrzuca trasy międzyoddziałowe przez Down-Bit (DN) na VRF-Lite CE',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 MPLS PE-CE OSPF',
      stage1: {
        ticketSummary:
          'W dwułączowym oddziale `SITE-B` przełącznik VRF-Lite `CE-SW2` odbiera prefiks zdalnego oddziału `SITE-A` (`10.30.0.0/16`) w swojej bazie LSDB `OSPF VRF CORP` od `CE-SW1`, lecz odmawia wpisania go do `show ip route vrf CORP` — blokując ruch międzyoddziałowy przez `CE-SW2`.',
        reportedTopology:
          '`SITE-A` (`10.30.0.0/16`) <--MP-BGP VPNv4--> `PE-1` (`ASR1002-HX`) --OSPF VRF CORP--> `CE-SW1` (`C9500` VRF-Lite) --Wewnętrzny OSPF Area 0--> `CE-SW2` (`C9500` VRF-Lite, podłączony także do `PE-2`).',
        initialConstraints:
          'Umożliw `CE-SW2` instalację `10.30.0.0/16` bez wyłączania ochrony anty-pętlowej MPLS PE-to-PE na routerach operatora `PE-1` i `PE-2`.'
      },
      stage2Probes: {
        'rt86-probe-dnbit': {
          label: 'Sprawdź flagę `DN` w LSA Type-3 oraz tablicę routingu `VRF CORP` na `CE-SW2`',
          analysis:
            'Kluczowy dowód: przy wstrzykiwaniu tras MP-BGP VPNv4 do PE-CE OSPF `PE-1` zgodnie z RFC 4577 ustawia **bit Downward (`DN`)** w LSA Type-3 (oraz `domain-tag` w Type-5/7) dla ochrony przed pętlami MPLS PE-to-PE. Ponieważ `CE-SW2` ma `router ospf 10 vrf CORP` BEZ **`capability vrf-lite`**, udaje router MPLS PE i odrzuca każde LSA z `DN=1`!'
        },
        'rt86-probe-vrf-ospf': {
          label: 'Zweryfikuj atrybuty procesu OSPF `VRF` (`Capability`, `Domain-ID`, `Sham-Link`) na `PE-1` i `CE-SW2`',
          analysis:
            'Potwierdzenie: `CE-SW2` nie jest częścią szkieletu MPLS Superbackbone, lecz bez `capability vrf-lite` wykonuje kontrolę `DN-bit` i `domain-tag` właściwą dla routerów PE.'
        },
        'rt86-probe-bgp-vpnv4': {
          label: 'Sprawdź import trasy `10.30.0.0/16` w MP-BGP VPNv4 na `PE-1` i `PE-2`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): MP-BGP dostarczyło trasę poprawnie — `PE-1` wygenerował już nawet LSA Type-3 do bazy `CE-SW2`.'
        },
        'rt86-probe-ldp-labels': {
          label: 'Sprawdź tablicę etykiet MPLS LDP na `PE-1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): płaszczyzna MPLS jest zdrowa; trasa odpada na etapie obliczeń OSPF-do-RIB na `CE-SW2`.'
        }
      },
      stage3Hypotheses: {
        'rt86-hyp-1': {
          label: '`CE-SW2` uruchamia `router ospf 10 vrf CORP` bez `capability vrf-lite`, przez co ten niebędący PE przełącznik uznaje LSA Type-3 z `PE-1` mające `DN-bit=1` (`10.30.0.0/16`) za pętlę MPLS PE-to-PE i nie wpisuje trasy do VRF RIB.',
          feedback: 'Potwierdzone przez `show ip ospf vrf CORP database summary` (`Options: ... Downward`) oraz brak `capability vrf-lite` na `CE-SW2`.'
        },
        'rt86-hyp-2': {
          label: '`PE-1` i `PE-2` mają niezgodne `Domain-ID`, co zamieniło `10.30.0.0/16` w `Type-5` bez `FA`.',
          feedback: 'Obalone: `CE-SW2` wykazuje `10.30.0.0` jako `Summary Links (Type-3)` z ustawionym bitem `Downward`.'
        },
        'rt86-hyp-3': {
          label: 'OSPF Area 0 nie działa wewnątrz VRF bez `bgp redist-internal` na `PE-1`.',
          feedback: 'Obalone: Area 0 działa natywnie w `vrf CORP` na IOS-XE; przyczyną jest wyłącznie brak `capability vrf-lite` na `CE-SW2`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt86-act-safe': {
            label: 'Skonfiguruj `capability vrf-lite` w `router ospf 10 vrf CORP` wyłącznie na nie-PE routerach VRF-Lite CE (`CE-SW1` i `CE-SW2`), znosząc kontrolę `DN-bit`/`domain-tag` na urządzeniach klienckich przy zachowaniu pełnej ochrony MPLS na `PE-1` i `PE-2` — oraz wdróż OSPF `sham-link` między adresami loopback PE, gdy łącze backdoor ma wyższy priorytet.',
            feedback: 'Poprawne rozwiązanie: `capability vrf-lite` informuje `CE-SW1`/`CE-SW2`, że pracują jako CE VRF-Lite, natychmiast instalując `10.30.0.0/16` bez naruszania zabezpieczeń na PE.'
          },
          'rt86-act-vrf-lite-on-pe': {
            label: 'Wpisz `capability vrf-lite` na routerach MPLS `PE-1` i `PE-2`.',
            feedback: 'Krytyczne ryzyko pętli MPLS: wyłączenie `DN-bit`/`domain-tag` na faktycznych MPLS PE pozwala `PE-2` wstrzyknąć trasy z `PE-1` z powrotem do MP-BGP!'
          },
          'rt86-act-rm-vrf': {
            label: 'Przenieś `CE-SW2` z `VRF CORP` do globalnej tablicy routingu.',
            feedback: 'Niszczy segmentację VRF i natychmiast zrywa relację OSPF VRF z `PE-2`.'
          }
        },
        preconditions: [
          'Zweryfikuj, że `CE-SW1` i `CE-SW2` to czyste urządzenia VRF-Lite CE bez sesji MP-BGP VPNv4 przed dodaniem `capability vrf-lite`.',
          'Uwzględnij krótki restart procesu OSPF VRF (~5s) na `CE-SW2` po wpisaniu `capability vrf-lite`, upewniając się, że `CE-SW1` obsługuje ruch w trakcie przełączenia.'
        ],
        riskWarning: 'NIGDY nie konfiguruj `capability vrf-lite` na prawdziwym routerze MPLS L3VPN PE obsługującym MP-BGP VPNv4! Polecenie to jest przeznaczone wyłącznie dla urządzeń VRF-Lite CE poniżej PE MPLS.'
      }
    }
  );

  // 87. rt-sim-vrf-lite-leak-rt-mismatch
  reg(
    'rt-sim-vrf-lite-leak-rt-mismatch',
    {
      title: 'Локальний VRF-Lite route leaking мовчки не працює без BGP VRF-анонсування та парних RT',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco IOS-XE 17.12 VRF-Lite / MP-BGP Leak',
      stage1: {
        ticketSummary:
          'Робочі станції в `VRF FINANCE` (`10.10.20.0/24`) не мають доступу до серверів DNS/AD у `VRF SHARED-DNS` (`10.99.50.0/24`) на комутаторі `C9500-BORDER`, хоча інженер додав `route-target import 65100:99` у `vrf definition FINANCE`.',
        reportedTopology:
          '`C9500-BORDER` (`C9500-48Y4C`) локально термінує `VRF FINANCE` (`RD 65100:10`, `Vl10 10.10.20.1/24`), `VRF HR` (`RD 65100:30`) і `VRF SHARED-DNS` (`RD 65100:99`, `Vl99 10.99.50.1/24`) без жодних зовнішніх MPLS-сусідів.',
        initialConstraints:
          'Обміняйте ЛИШЕ `10.99.50.0/24` <-> `10.10.20.0/24` симетрично між `FINANCE` та `SHARED-DNS`, суворо ізолюючи `FINANCE <-> HR`.'
      },
      stage2Probes: {
        'rt87-probe-vrf-bgp': {
          label: 'Перевірити `show vrf detail`, адресні родини VRF у `router bgp` та таблиці RIB VRF на `C9500-BORDER`',
          analysis:
            'Високосигнальний доказ: локальний VRF-Lite leaking за `route-target` (`RD`/`RT`) НЕ працює без локального процесу `router bgp`, що оголошує й імпортує маршрути через `address-family ipv4 vrf`! До того ж у `SHARED-DNS` взагалі немає зворотного `route-target import`!'
        },
        'rt87-probe-vpnv4-table': {
          label: 'Перевірити таблицю BGP VPNv4 і ізоляцію `export map` відносно `VRF HR`',
          analysis:
            'Підтвердження: у локальній таблиці BGP VPNv4/VRF немає жодного префікса, а без точкового `export map` є ризик випадково пропустити маршрути `HR`.'
        },
        'rt87-probe-svi-up': {
          label: 'Перевірити стан SVI-інтерфейсів (`Vlan10`, `Vlan99`) і записи ARP',
          analysis:
            'Марна проба (+6 хв MTTR): обидва SVI підняті у своїх VRF — відсутній лише між-VRF маршрут.'
        },
        'rt87-probe-acl-vrf': {
          label: 'Перевірити VLAN ACL та політики на `Vlan10` і `Vlan99`',
          analysis:
            'Марна проба (+7 хв MTTR): жоден ACL не блокує пакети, доки в RIB немає маршруту.'
        }
      },
      stage3Hypotheses: {
        'rt87-hyp-1': {
          label: 'VRF-Lite `route-target` leaking вимагає локального `router bgp 65100` (`address-family ipv4 vrf`) для анонсу `10.99.50.0/24` і `10.10.20.0/24` в локальні таблиці MP-BGP, а також симетричного `route-target import` + вузького `export map` у `VRF SHARED-DNS`.',
          feedback: 'Підтверджено через `show running-config | section router bgp` (порожні VRF AF) і `show vrf detail SHARED-DNS` (немає `import` RT).'
        },
        'rt87-hyp-2': {
          label: 'Catalyst 9500 вимагає увімкненого глобально MPLS LDP для локального витоку між VRF.',
          feedback: 'Спростовано: локальний leaking на одному комутаторі потребує виключно `router bgp` `address-family ipv4 vrf` + `RD`/`RT`, без жодного MPLS/LDP.'
        },
        'rt87-hyp-3': {
          label: '`FINANCE` і `SHARED-DNS` мають використовувати однаковий Route Distinguisher (`65100:10`).',
          feedback: 'Спростовано: кожен VRF МУСИТЬ мати унікальний `RD`, а обмін керується через `route-target`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt87-act-safe': {
            label: 'Налаштувати локальний `router bgp 65100` з `address-family ipv4 vrf FINANCE` і `SHARED-DNS` (`network` для `10.10.20.0/24` та `10.99.50.0/24`), додати двосторонні `route-target import` і точкові `export map` на обох VRF для суворої ізоляції від `VRF HR` і перевірити симетричні VRF RIB.',
            feedback: 'Правильне детерміністичне рішення: запускає локальний MP-BGP обмін між VRF, суворо фільтрує експорт префіксами через `export map` щодо `VRF HR` і забезпечує двосторонній звʼязок.'
          },
          'rt87-act-static-global': {
            label: 'Прописати `ip route vrf FINANCE 10.99.50.0 255.255.255.0 10.99.50.1 global`.',
            feedback: 'Хибне рішення: `global` іде в глобальну таблицю маршрутизації (не в `VRF SHARED-DNS`), ламаючи ізоляцію та зворотний шлях.'
          },
          'rt87-act-import-all': {
            label: 'Додати необмежений `route-target import` для `65100:10` і `65100:30` без `export map` із сирим `redistribute connected`.',
            feedback: 'Порушує вимоги безпеки: відкриває транзитне перетікання між `FINANCE` та `HR` крізь `SHARED-DNS` і зливає службові мережі.'
          }
        },
        preconditions: [
          'Закріпіть стабільний `bgp router-id` на `C9500-BORDER` перед запуском локального `router bgp 65100`.',
          'Перевірте `route-target` у `VRF HR`, щоб жоден спільний RT не поєднав `FINANCE` з `HR`.'
        ],
        riskWarning: 'Завжди обмежуйте VRF-Lite leaking точковим `export map` (або `import map`) лише для схвалених сервісних підмереж! Нефільтрований `redistribute connected` зі спільними RT може випадково зʼєднати ізольовані VRF (`FINANCE` і `HR`) через спільний хаб VRF.'
      }
    },
    {
      title: 'Lokalny VRF-Lite route leaking nie działa przez brak rozgłaszania w BGP i niesymetryczne RT',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco IOS-XE 17.12 VRF-Lite / MP-BGP Leak',
      stage1: {
        ticketSummary:
          'Stacje robocze w `VRF FINANCE` (`10.10.20.0/24`) nie mogą połączyć się z serwerami DNS/AD w `VRF SHARED-DNS` (`10.99.50.0/24`) na przełączniku `C9500-BORDER`, mimo dodania `route-target import 65100:99` w `vrf definition FINANCE`.',
        reportedTopology:
          '`C9500-BORDER` (`C9500-48Y4C`) lokalnie terminuje `VRF FINANCE` (`RD 65100:10`, `Vl10 10.10.20.1/24`), `VRF HR` (`RD 65100:30`) i `VRF SHARED-DNS` (`RD 65100:99`, `Vl99 10.99.50.1/24`) bez zewnętrznych sąsiadów MPLS.',
        initialConstraints:
          'Przekaż WYŁĄCZNIE `10.99.50.0/24` <-> `10.10.20.0/24` symetrycznie między `FINANCE` i `SHARED-DNS`, utrzymując pełną izolację `FINANCE <-> HR`.'
      },
      stage2Probes: {
        'rt87-probe-vrf-bgp': {
          label: 'Sprawdź `show vrf detail`, rodziny adresów VRF w `router bgp` oraz tablice RIB VRF na `C9500-BORDER`',
          analysis:
            'Kluczowy dowód: lokalny leaking VRF-Lite za pomocą `route-target` (`RD`/`RT`) NIE zadziała bez lokalnego procesu `router bgp`, który wstrzykuje i importuje trasy w `address-family ipv4 vrf`! Ponadto `SHARED-DNS` nie ma zwrotnego `route-target import`!'
        },
        'rt87-probe-vpnv4-table': {
          label: 'Zweryfikuj tablicę BGP VPNv4 oraz izolację `export map` wobec `VRF HR`',
          analysis:
            'Potwierdzenie: tablice lokalnego BGP VPNv4/VRF są puste, a brak zawężonego `export map` grozi przypadkowym wyciekiem tras do lub z `HR`.'
        },
        'rt87-probe-svi-up': {
          label: 'Sprawdź status interfejsów SVI (`Vlan10`, `Vlan99`) i wpisy ARP',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): oba lokalne SVI działają poprawnie w swoich VRF — brakuje jedynie trasy między VRF.'
        },
        'rt87-probe-acl-vrf': {
          label: 'Sprawdź listy VLAN ACL na `Vlan10` i `Vlan99`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): żaden ACL nie blokuje pakietów, gdy w tablicy RIB brakuje docelowej trasy.'
        }
      },
      stage3Hypotheses: {
        'rt87-hyp-1': {
          label: 'VRF-Lite `route-target` leaking wymaga lokalnego `router bgp 65100` (`address-family ipv4 vrf`) do wstrzyknięcia `10.99.50.0/24` i `10.10.20.0/24` do lokalnych tablic MP-BGP oraz dwukierunkowego `route-target import` i zawężonego `export map` w `VRF SHARED-DNS`.',
          feedback: 'Potwierdzone przez `show running-config | section router bgp` (brak VRF AF) oraz `show vrf detail SHARED-DNS` (brak `import` RT).'
        },
        'rt87-hyp-2': {
          label: 'Catalyst 9500 wymaga globalnego MPLS LDP przed włączeniem lokalnego wycieku między VRF.',
          feedback: 'Obalone: lokalny leaking w obrębie jednego przełącznika potrzebuje wyłącznie `router bgp` `address-family ipv4 vrf` + `RD`/`RT`, bez MPLS/LDP.'
        },
        'rt87-hyp-3': {
          label: '`FINANCE` i `SHARED-DNS` muszą mieć identyczny Route Distinguisher (`65100:10`).',
          feedback: 'Obalone: VRF MUSZĄ mieć unikalne `RD`, a wymianę selektywną sterują wartości `route-target`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt87-act-safe': {
            label: 'Skonfiguruj lokalnie `router bgp 65100` z `address-family ipv4 vrf FINANCE` i `SHARED-DNS` (`network` dla `10.10.20.0/24` oraz `10.99.50.0/24`), dodaj dwustronne `route-target import` oraz zawężone `export map` w obu VRF dla ścisłej izolacji od `VRF HR` i sprawdź symetryczne wpisy VRF RIB.',
            feedback: 'Poprawne rozwiązanie: aktywuje lokalną wymianę MP-BGP między VRF, wymusza selektywne filtrowanie prefiksów przez `export map` chroniące `VRF HR` i zapewnia pełną komunikację zwrotną.'
          },
          'rt87-act-static-global': {
            label: 'Dodaj `ip route vrf FINANCE 10.99.50.0 255.255.255.0 10.99.50.1 global`.',
            feedback: 'Błędna architektura: `global` kieruje ruch do globalnej tablicy routingu (nie do `VRF SHARED-DNS`), niszcząc segmentację i trasę zwrotną.'
          },
          'rt87-act-import-all': {
            label: 'Skonfiguruj bezfiltrowy `route-target import` dla `65100:10` i `65100:30` bez `export map` z surowym `redistribute connected`.',
            feedback: 'Łamie wymagania izolacji: grozi tranzytowym połączeniem `FINANCE <-> HR` przez `SHARED-DNS` i ujawnia sieci techniczne.'
          }
        },
        preconditions: [
          'Ustaw deterministycznie `bgp router-id` na `C9500-BORDER` przed aktywacją lokalnego `router bgp 65100`.',
          'Zweryfikuj wartości `route-target` w `VRF HR`, aby żaden wspólny RT nie połączył `FINANCE` z `HR`.'
        ],
        riskWarning: 'Zawsze zawężaj VRF-Lite route leaking za pomocą `export map` (lub `import map`) wyłącznie do zatwierdzonych podsieci współdzielonych! Niefiłtrowany `redistribute connected` przy wspólnych RT może przypadkiem połączyć odseparowane VRF (`FINANCE` i `HR`) przez wspólny VRF usługowy.'
      }
    }
  );

  // 88. rt-sim-mcast-pim-rpf-asymmetric
  reg(
    'rt-sim-mcast-pim-rpf-asymmetric',
    {
      title: 'Телеметрія мультикаст SCADA зупиняється в ядрі ((*,G) є, (S,G) немає) через помилку PIM RPF',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 PIM-SM / Multicast RPF',
      stage1: {
        ticketSummary:
          'Потік телеметрії OT SCADA в групі мультикасту `239.40.10.10` від джерела `10.40.10.25` не доходить до операторів у `Vlan50`. `C9500-CORE` показує `(*, 239.40.10.10)` із підписаними отримувачами, проте `(10.40.10.25, 239.40.10.10)` повністю відсутній у `show ip mroute`.',
        reportedTopology:
          '`SCADA-PLC` (`10.40.10.25`) шле мультикаст через OT-фаєрвол `Gi1/0/10` (`10.40.0.2`, PIM-SM увімкнено) на `C9500-CORE`. Також на `C9500-CORE` є резервний OOB-канал `Tunnel10` (`10.250.0.2`, **PIM вимкнено**), що анонсує `10.40.10.0/24` із нижчою метрикою OSPF.',
        initialConstraints:
          'Відновіть пересилання `(10.40.10.25, 239.40.10.10)` через `Gi1/0/10`, не пускаючи мультикаст через `Tunnel10` і не ламаючи OOB-управління.'
      },
      stage2Probes: {
        'rt88-probe-rpf-mroute': {
          label: 'Виконати `show ip rpf 10.40.10.25`, `show ip mroute 239.40.10.10` та `show ip pim traffic` на `C9500-CORE`',
          analysis:
            'Високосигнальний доказ: юнікастний OSPF веде `10.40.10.0/24` через `Tunnel10` (`10.250.0.2`), тому PIM RPF очікує мультикаст саме з `Tunnel10` (де PIM взагалі вимкнено!). Реальні пакети SCADA, що приходять на `Gi1/0/10`, провалюють перевірку RPF і відкидаються!'
        },
        'rt88-probe-pim-nbr': {
          label: 'Перевірити сусідство PIM на `Gi1/0/10` (`10.40.0.2`) та мапінг `RP`',
          analysis:
            'Підтвердження: PIM-сусід на `Gi1/0/10` та `RP` працюють чисто — збій виникає виключно через невірний RPF-інтерфейс для `10.40.10.25` (`Tunnel10` проти `Gi1/0/10`).'
        },
        'rt88-probe-igmp-vlan50': {
          label: 'Перевірити IGMP snooping і `show ip igmp groups` у `Vlan50`',
          analysis:
            'Марна проба (+6 хв MTTR): підписки операторів у `Vlan50` успішні (`(*,G)` містить `Vlan50` в OIL).'
        },
        'rt88-probe-ttl-scada': {
          label: 'Перевірити поріг TTL мультикасту на `Gi1/0/10`',
          analysis:
            'Марна проба (+7 хв MTTR): поріг TTL дорівнює `0` — пакети відкидає саме помилка RPF на `Tunnel10`.'
        }
      },
      stage3Hypotheses: {
        'rt88-hyp-1': {
          label: 'Юнікастний OSPF направляє `10.40.10.0/24` у `Tunnel10` без PIM, тоді як реальний потік мультикасту входить через `Gi1/0/10` (`10.40.0.2`) — тож перевірка PIM RPF провалюється й блокує створення `(10.40.10.25, 239.40.10.10)`.',
          feedback: 'Підтверджено через `show ip rpf 10.40.10.25` (`RPF interface: Tunnel10`, `RPF neighbor: 0.0.0.0`) за наявного `(*,G)`.'
        },
        'rt88-hyp-2': {
          label: 'PIM Sparse-Mode потребує MSDP перед створенням локального `(S,G)`.',
          feedback: 'Спростовано: `C9500-CORE` є єдиним RP (`10.255.0.1`), і внутрішньодоменний PIM-SM будує `(S,G)` миттєво після проходження RPF.'
        },
        'rt88-hyp-3': {
          label: 'IGMPv2 snooping відкинув запити `239.40.10.10` у `Vlan50`.',
          feedback: 'Спростовано: запис `(*, 239.40.10.10)` прямо містить `Vlan50` у списку OIL.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt88-act-safe': {
            label: 'Налаштувати явний статичний мультикаст-маршрут RPF (`ip mroute 10.40.10.0 255.255.255.0 10.40.0.2`) на `C9500-CORE`, спрямувавши перевірку RPF джерела SCADA на `Gi1/0/10` (`10.40.0.2`) без зміни юнікастної маршрутизації (або вирівняти OSPF-вартість на користь `Gi1/0/10`).',
            feedback: 'Правильне детерміністичне рішення: `ip mroute` чисто перемикає мультикаст RPF на PIM-інтерфейс `10.40.0.2` (`Gi1/0/10`), миттєво будуючи `(10.40.10.25, 239.40.10.10)` у `Vlan50`.'
          },
          'rt88-act-pim-tunnel': {
            label: 'Увімкнути `ip pim sparse-mode` на позасмуговому `Tunnel10`.',
            feedback: 'Не працює й небезпечно: потік SCADA фізично не йде через `Tunnel10` (джерело транслює на `Gi1/0/10`), а PIM на OOB-тунелі порушує сегментацію OT!'
          },
          'rt88-act-dense': {
            label: 'Перевести `Gi1/0/10` і `Vlan50` з `ip pim sparse-mode` на `ip pim dense-mode`.',
            feedback: 'Dense-mode так само виконує перевірку RPF — тож `(S,G)` надалі дропатиметься, але мережу ще й заллє зайвий dense-трафік!'
          }
        },
        preconditions: [
          'Переконайтеся через `show ip pim neighbor`, що `10.40.0.2` є активним сусідом PIM на `Gi1/0/10`, перед додаванням `ip mroute`.',
          'Перевірте, чи має `10.40.0.2` резервний OT-інтерфейс (за наявності резерву краще вирівняти симетричну вартість OSPF або додати резервний `ip mroute` із вищою AD).'
        ],
        riskWarning: 'Статичний `ip mroute` перекриває RPF незалежно від юнікастної таблиці — якщо основний канал `10.40.0.2` впаде за наявності резерву PIM, одиничний статичний `ip mroute` сам не перемкнеться без вирівнювання IGP або резервного `ip mroute` з більшою AD!'
      }
    },
    {
      title: 'Telemetria multicast SCADA staje w rdzeniu ((*,G) jest, brak (S,G)) przez błąd PIM RPF',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 PIM-SM / Multicast RPF',
      stage1: {
        ticketSummary:
          'Strumień telemetrii OT SCADA grupy multicast `239.40.10.10` ze źródła `10.40.10.25` nie dociera do stacji operatorskich w `Vlan50`. `C9500-CORE` pokazuje `(*, 239.40.10.10)` z dołączonymi odbiorcami, lecz `(10.40.10.25, 239.40.10.10)` całkowicie brakuje w `show ip mroute`.',
        reportedTopology:
          '`SCADA-PLC` (`10.40.10.25`) wysyła multicast przez firewall OT `Gi1/0/10` (`10.40.0.2`, z włączonym PIM-SM) do `C9500-CORE`. `C9500-CORE` posiada też zapasowy tunel OOB `Tunnel10` (`10.250.0.2`, **PIM wyłączony**) ogłaszający `10.40.10.0/24` z niższym kosztem OSPF.',
        initialConstraints:
          'Przywróć przekazywanie `(10.40.10.25, 239.40.10.10)` przez `Gi1/0/10` bez puszczania multicastu przez `Tunnel10` i bez psucia zarządzania OOB.'
      },
      stage2Probes: {
        'rt88-probe-rpf-mroute': {
          label: 'Uruchom `show ip rpf 10.40.10.25`, `show ip mroute 239.40.10.10` i `show ip pim traffic` na `C9500-CORE`',
          analysis:
            'Kluczowy dowód: routing unicast OSPF kieruje `10.40.10.0/24` przez `Tunnel10` (`10.250.0.2`), więc PIM RPF spodziewa się pakietów od `10.40.10.25` na `Tunnel10` (gdzie nie ma nawet PIM!). Pakiety docierające faktycznie na `Gi1/0/10` oblewają weryfikację RPF i giną sprzętowo!'
        },
        'rt88-probe-pim-nbr': {
          label: 'Zweryfikuj sąsiedztwo PIM na `Gi1/0/10` (`10.40.0.2`) oraz mapowanie `RP`',
          analysis:
            'Potwierdzenie: relacja PIM na `Gi1/0/10` oraz `RP` są zdrowe — zawodzi wyłącznie wybór interfejsu RPF dla `10.40.10.25` (`Tunnel10` vs `Gi1/0/10`).'
        },
        'rt88-probe-igmp-vlan50': {
          label: 'Sprawdź IGMP snooping oraz `show ip igmp groups` w `Vlan50`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): zgłoszenia IGMP odbiorców zadziałały poprawnie (`Vlan50` widnieje w OIL dla `(*,G)`).'
        },
        'rt88-probe-ttl-scada': {
          label: 'Sprawdź próg TTL multicast na `Gi1/0/10`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): próg TTL wynosi `0` — pakiety odpadają wcześniej przez niezgodność RPF na `Tunnel10`.'
        }
      },
      stage3Hypotheses: {
        'rt88-hyp-1': {
          label: 'Unicastowy OSPF kieruje `10.40.10.0/24` przez `Tunnel10` bez PIM, podczas gdy rzeczywisty ruch multicast napływa przez `Gi1/0/10` (`10.40.0.2`) — przez co test PIM RPF zawodzi i blokuje utworzenie `(10.40.10.25, 239.40.10.10)`.',
          feedback: 'Potwierdzone przez `show ip rpf 10.40.10.25` (`RPF interface: Tunnel10`, `RPF neighbor: 0.0.0.0`) przy istniejącym `(*,G)`.'
        },
        'rt88-hyp-2': {
          label: 'PIM Sparse-Mode wymaga MSDP przed zbudowaniem lokalnego `(S,G)`.',
          feedback: 'Obalone: `C9500-CORE` jest jedynym RP (`10.255.0.1`), a wewnątrzdomenowy PIM-SM tworzy `(S,G)` natychmiast po przejściu RPF.'
        },
        'rt88-hyp-3': {
          label: 'IGMPv2 snooping odrzucił dołączenia do `239.40.10.10` w `Vlan50`.',
          feedback: 'Obalone: wpis `(*, 239.40.10.10)` zawiera `Vlan50` na liście OIL.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt88-act-safe': {
            label: 'Skonfiguruj jawną statyczną trasę RPF multicast (`ip mroute 10.40.10.0 255.255.255.0 10.40.0.2`) na `C9500-CORE`, kierując sprawdzanie RPF źródła SCADA na `Gi1/0/10` (`10.40.0.2`) bez naruszania trasowania unicast (lub wyrównaj koszt OSPF na korzyść `Gi1/0/10`).',
            feedback: 'Poprawne rozwiązanie: `ip mroute` przekierowuje RPF multicastu na aktywny interfejs PIM `10.40.0.2` (`Gi1/0/10`), natychmiast uruchamiając strumień `(10.40.10.25, 239.40.10.10)` do `Vlan50`.'
          },
          'rt88-act-pim-tunnel': {
            label: 'Włącz `ip pim sparse-mode` na pozaścieżkowym `Tunnel10`.',
            feedback: 'Nieskuteczne i niebezpieczne: ruch SCADA nie płynie przez `Tunnel10` (nadawany jest na `Gi1/0/10`), a włączanie PIM na tunelu OOB łamie segmentację OT!'
          },
          'rt88-act-dense': {
            label: 'Przełącz `Gi1/0/10` i `Vlan50` z `ip pim sparse-mode` na `ip pim dense-mode`.',
            feedback: 'Tryb Dense-mode NADAL egzekwuje identyczny test RPF — więc `(S,G)` i tak będzie ginąć, a resztę sieci zaleje niechciany ruch dense!'
          }
        },
        preconditions: [
          'Zweryfikuj w `show ip pim neighbor`, że `10.40.0.2` jest aktywnym sąsiadem PIM na `Gi1/0/10`, zanim przypniesz `ip mroute`.',
          'Sprawdź, czy `10.40.0.2` ma zapasowe łącze firewalla OT (jeśli tak, ujednolić koszt OSPF między łączami PIM zamiast pojedynczego statycznego `ip mroute`).'
        ],
        riskWarning: 'Statyczny `ip mroute` nadpisuje RPF niezależnie od tablicy unicast — w razie awarii `10.40.0.2` pojedynczy `ip mroute` nie przełączy się na zapasową ścieżkę PIM, jeśli nie dodasz trasy zapasowej z wyższym AD lub spójnych kosztów IGP!'
      }
    }
  );

  // 89. rt-sim-mcast-anycast-msdp-mesh
  reg(
    'rt-sim-mcast-anycast-msdp-mesh',
    {
      title: 'Anycast-RP MSDP не синхронізує SA між ядрами через піринг зі спільної Anycast-адреси',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 Anycast-RP / MSDP',
      stage1: {
        ticketSummary:
          'Мультикаст-потоки IPTV, що реєструються біля `CORE-1` (`(10.60.10.50, 239.60.1.1)`), коректно видимі в `mroute` на `CORE-1`, проте отримувачі за резервним ядром `CORE-2` не бачать жодного трафіку, хоча обидва ядра ділять Anycast-RP `10.255.255.1`.',
        reportedTopology:
          '`CORE-1` (`Lo0 10.255.0.1/32`) та `CORE-2` (`Lo0 10.255.0.2/32`) анонсують спільний `Loopback100 10.255.255.1/32` в OSPF як Anycast-RP (`ip pim rp-address 10.255.255.1`). Між ядрами налаштовано MSDP.',
        initialConstraints:
          'Залиште спільну адресу Anycast-RP `10.255.255.1` незмінною на всіх комутаторах кампусу, відновивши обмін `(S,G)` MSDP SA між `CORE-1` і `CORE-2`.'
      },
      stage2Probes: {
        'rt89-probe-msdp-peer': {
          label: 'Перевірити `show ip msdp summary`, `sa-cache` і конфігурацію MSDP на `CORE-1` та `CORE-2`',
          analysis:
            'Високосигнальний доказ: обидва ядра налаштували `ip msdp peer 10.255.255.1 connect-source Loopback100` зі **спільної Anycast-RP адреси `10.255.255.1`**! Маршрутизатор намагається підʼєднатися сам до себе (`Listen`) замість сусіда, а MSDP SA не пройшли б RPF при однаковій `originator-id`!'
        },
        'rt89-probe-mroute-cores': {
          label: 'Порівняти `show ip mroute 239.60.1.1` на `CORE-1` і `CORE-2`',
          analysis:
            'Підтвердження: джерело `10.60.10.50` зареєструвалося на найближчому RP `CORE-1`, а отримувачі підключилися до найближчого `CORE-2` — явна відсутність обміну MSDP Source-Active (`SA`).'
        },
        'rt89-probe-pim-rp': {
          label: 'Перевірити `ip pim rp-address 10.255.255.1` та досяжність `10.255.255.1` в OSPF',
          analysis:
            'Марна проба (+6 хв MTTR): Anycast-RP досяжність працює штатно — саме тому потоки потрапили на різні ядра і потребують MSDP між унікальними Loopback.'
        },
        'rt89-probe-acl-639': {
          label: 'Перевірити ACL для TCP порту `639` між ядрами',
          analysis:
            'Марна проба (+7 хв MTTR): жоден ACL не блокує TCP/639 — трафік не виходить за межі локального `Loopback100`.'
        }
      },
      stage3Hypotheses: {
        'rt89-hyp-1': {
          label: 'Сесії MSDP спрямували на спільну Anycast-адресу `10.255.255.1` (`Loopback100`) замість унікальних `Loopback0` кожного ядра (`10.255.0.1` <-> `10.255.0.2`), що спричинило самопіринг (`Listen`) і зірвало синхронізацію MSDP `SA`.',
          feedback: 'Підтверджено через `show ip msdp summary` (`10.255.255.1 Listen`) та розділені `(S,G)` / `(*,G)` на `CORE-1`/`CORE-2`.'
        },
        'rt89-hyp-2': {
          label: 'IOS-XE забороняє анонс `/32` `10.255.255.1` в OSPF одночасно з двох маршрутизаторів.',
          feedback: 'Спростовано: дубльований `/32` анонс в OSPF — базовий принцип Anycast-RP за RFC 3446.'
        },
        'rt89-hyp-3': {
          label: 'PIM-SM Anycast-RP потребує Auto-RP (`224.0.1.39`) замість статичного `rp-address`.',
          feedback: 'Спростовано: статичний `ip pim rp-address 10.255.255.1` працює коректно; унікальні IP потрібні саме для MSDP.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt89-act-safe': {
            label: 'Прибрати помилковий піринг на `10.255.255.1` і налаштувати MSDP виключно між унікальними `Loopback0` (`CORE-1` -> `10.255.0.2 connect-source Loopback0`, `CORE-2` -> `10.255.0.1 connect-source Loopback0`) разом з `ip msdp originator-id Loopback0`, залишивши `Loopback100` (`10.255.255.1`) лише для PIM RP.',
            feedback: 'Правильне детерміністичне рішення: унікальні `Loopback0` негайно піднімають TCP/639 MSDP (`Up`), `originator-id Loopback0` забезпечує проходження MSDP SA RPF, і `CORE-2` вивчає `(10.60.10.50, 239.60.1.1)`.'
          },
          'rt89-act-shut-lo100': {
            label: 'Назавжди вимкнути `Loopback100` (`10.255.255.1`) на `CORE-2`.',
            feedback: 'Знищує резервування Anycast-RP, перетворюючи `CORE-1` на єдину точку відмови мультикасту.'
          },
          'rt89-act-pim-anycast-v6': {
            label: 'Увімкнути `ip msdp redistribute` або додати `Loopback100` у `ip msdp default-peer`.',
            feedback: 'Не виправляє проблему: підключення з `10.255.255.1` на `10.255.255.1` завжди замикається локально на себе.'
          }
        },
        preconditions: [
          'Перевірте, що `Loopback0` (`10.255.0.1/32` та `10.255.0.2/32`) доступні по OSPF і мають `ip pim sparse-mode` (обовʼязково для перевірки RPF повідомлень MSDP SA!).',
          'Переконайтеся, що між `10.255.0.1 <-> 10.255.0.2` дозволено TCP/639.'
        ],
        riskWarning: 'Ніколи не використовуйте спільну Anycast-адресу RP (`Loopback100`) для `ip msdp peer`, `connect-source` або `originator-id`! І обовʼязково вмикайте `ip pim sparse-mode` на унікальному `Loopback0`, щоб проходила перевірка RPF для MSDP SA.'
      }
    },
    {
      title: 'Anycast-RP MSDP nie synchronizuje SA między rdzeniami przez peering ze wspólnego Anycastu',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 Anycast-RP / MSDP',
      stage1: {
        ticketSummary:
          'Strumienie multicast IPTV rejestrowane przy `CORE-1` (`(10.60.10.50, 239.60.1.1)`) widnieją poprawnie w `mroute` na `CORE-1`, lecz odbiorcy podłączeni do drugiego rdzenia `CORE-2` nie odbierają pakietów mimo wspólnego Anycast-RP `10.255.255.1`.',
        reportedTopology:
          '`CORE-1` (`Lo0 10.255.0.1/32`) i `CORE-2` (`Lo0 10.255.0.2/32`) rozgłaszają wspólny `Loopback100 10.255.255.1/32` w OSPF jako Anycast-RP (`ip pim rp-address 10.255.255.1`). Między rdzeniami skonfigurowano MSDP.',
        initialConstraints:
          'Zachowaj niezmieniony adres Anycast-RP `10.255.255.1` na wszystkich przełącznikach kampusu i przywróć wymianę `(S,G)` MSDP SA między `CORE-1` i `CORE-2`.'
      },
      stage2Probes: {
        'rt89-probe-msdp-peer': {
          label: 'Sprawdź `show ip msdp summary`, `sa-cache` i konfigurację MSDP na `CORE-1` oraz `CORE-2`',
          analysis:
            'Kluczowy dowód: oba rdzenie skonfigurowały `ip msdp peer 10.255.255.1 connect-source Loopback100` używając **wspólnego adresu Anycast-RP `10.255.255.1`**! Router próbuje połączyć się sam ze sobą (`Listen`), a komunikaty SA oblałyby RPF przy identycznym `originator-id`!'
        },
        'rt89-probe-mroute-cores': {
          label: 'Porównaj `show ip mroute 239.60.1.1` na `CORE-1` i `CORE-2`',
          analysis:
            'Potwierdzenie: źródło `10.60.10.50` zarejestrowało się w bliższym RP `CORE-1`, a odbiorcy w bliższym `CORE-2` — potwierdzając brak wymiany MSDP Source-Active (`SA`).'
        },
        'rt89-probe-pim-rp': {
          label: 'Zweryfikuj `ip pim rp-address 10.255.255.1` oraz osiągalność `10.255.255.1` w OSPF',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): routing Anycast-RP działa zgodnie z projektem — właśnie dlatego potrzebna jest sesja MSDP między unikalnymi interfejsami Loopback.'
        },
        'rt89-probe-acl-639': {
          label: 'Sprawdź listy ACL dla portu TCP `639` na łączach rdzeniowych',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): żaden ACL nie blokuje TCP/639 — pakiety nie opuszczają lokalnego `Loopback100`.'
        }
      },
      stage3Hypotheses: {
        'rt89-hyp-1': {
          label: 'Peering MSDP wskazano na współdzielony adres Anycast-RP `10.255.255.1` (`Loopback100`) zamiast unikalnych adresów `Loopback0` (`10.255.0.1` <-> `10.255.0.2`), powodując autopeering (`Listen`) i blokując synchronizację MSDP `SA`.',
          feedback: 'Potwierdzone przez `show ip msdp summary` (`10.255.255.1 Listen`) i rozdzielone wpisy `(S,G)` / `(*,G)` na `CORE-1` i `CORE-2`.'
        },
        'rt89-hyp-2': {
          label: 'IOS-XE zabrania rozgłaszania `/32` `10.255.255.1` w OSPF z dwóch routerów równocześnie.',
          feedback: 'Obalone: podwójne wstrzyknięcie `/32` w OSPF jest fundamentem Anycast-RP (RFC 3446).'
        },
        'rt89-hyp-3': {
          label: 'PIM-SM Anycast-RP wymaga Auto-RP (`224.0.1.39`) zamiast statycznego `rp-address`.',
          feedback: 'Obalone: statyczny `ip pim rp-address 10.255.255.1` działa niezawodnie; unikalne adresy są wymagane tylko dla MSDP.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt89-act-safe': {
            label: 'Usuń błędne sesje na `10.255.255.1` i skonfiguruj MSDP wyłącznie między unikalnymi adresami `Loopback0` (`CORE-1` do `10.255.0.2 connect-source Loopback0`, `CORE-2` do `10.255.0.1 connect-source Loopback0`) z `ip msdp originator-id Loopback0`, pozostawiając `Loopback100` (`10.255.255.1`) wyłącznie dla PIM RP.',
            feedback: 'Poprawne rozwiązanie: unikalne `Loopback0` od razu zestawiają sesję TCP/639 MSDP (`Up`), `originator-id Loopback0` zapewnia poprawny test RPF dla MSDP SA, a `CORE-2` poznaje `(10.60.10.50, 239.60.1.1)`.'
          },
          'rt89-act-shut-lo100': {
            label: 'Wyłącz `Loopback100` (`10.255.255.1`) na `CORE-2` na stałe.',
            feedback: 'Niszczy redundancję Anycast-RP i czyni z `CORE-1` pojedynczy punkt awarii multicastu.'
          },
          'rt89-act-pim-anycast-v6': {
            label: 'Włącz `ip msdp redistribute` lub dodaj `Loopback100` do `ip msdp default-peer`.',
            feedback: 'Nie rozwiązuje błędu: połączenie z `10.255.255.1` na `10.255.255.1` zawsze kieruje się lokalnie do samego siebie.'
          }
        },
        preconditions: [
          'Potwierdź, że `Loopback0` (`10.255.0.1/32` i `10.255.0.2/32`) są osiągalne przez OSPF i mają włączony `ip pim sparse-mode` (niezbędne do RPF komunikatów MSDP SA!).',
          'Upewnij się, że żaden ACL nie blokuje TCP/639 między `10.255.0.1 <-> 10.255.0.2`.'
        ],
        riskWarning: 'Nigdy nie używaj współdzielonego adresu Anycast-RP (`Loopback100`) jako adresu `ip msdp peer`, `connect-source` ani `originator-id`! Pamiętaj także o włączeniu `ip pim sparse-mode` na unikalnym `Loopback0`, aby działała walidacja RPF dla MSDP SA.'
      }
    }
  );

  // 90. rt-sim-qos-c9300-2p6q3t-voice-drops
  reg(
    'rt-sim-qos-c9300-2p6q3t-voice-drops',
    {
      title: 'Втрати голосу на аплінку C9300 2P6Q3T 10G->1G через брак вхідного trust і необмежений LLQ',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 QoS 2P6Q3T',
      stage1: {
        ticketSummary:
          'IP-телефони та клієнти Teams на комутаторі доступу `C9300-IDF1` зазнають сильного джиттера й уривання звуку (`MOS 2.1`) щоразу, коли сервери резервування дають сплески SMB через `Te1/0/1` (`10G`) в `1G` аплінк `Gi1/1/1`.',
        reportedTopology:
          '`C9300-IDF1` (`C9300-48P`, апаратні черги UADP 2.0 `2P6Q3T`): `Gi1/0/1-40` (телефони + ПК), `Te1/0/1` (`10G` backup-сервер) і `Gi1/1/1` (`1G` аплінк у ядро з вихідною політикою `2P6Q3T`).',
        initialConstraints:
          'Захистіть RTP `EF` (`DSCP 46`) і сигналізацію SIP `CS3` (`DSCP 24`) під час мікросплесків `10G->1G`, не допускаючи виснаження `BE` чи службових черг випадковим трафіком `EF`.'
      },
      stage2Probes: {
        'rt90-probe-policy-int': {
          label: 'Перевірити `show policy-map interface Gi1/1/1` і вхідну QoS-конфігурацію на портах доступу',
          analysis:
            'Високосигнальний доказ: дві поєднані помилки UADP `2P6Q3T` QoS: (1) на портах доступу відсутня вхідна MQC-політика класифікації/довіри (`service-policy input`), тож трафік `EF`/`CS3` падає в `class-default` (`BE`) і дропається сплесками `10G->1G`; і (2) черга `VOICE-EF` має `priority level 1` без обмежувача `police`, що загрожує голодуванням решти черг!'
        },
        'rt90-probe-fed-drops': {
          label: 'Перевірити апаратні лічильники черг UADP на `Gi1/1/1` (`2P6Q3T`)',
          analysis:
            'Підтвердження: лічильники FED показують, що пріоритетна черга `Q0` простоює (`0`), а весь голос і резервні копії бʼються в черзі `Q5` (`Default BE`) при звуженні `10G->1G`.'
        },
        'rt90-probe-duplex-gi': {
          label: 'Перевірити швидкість/дуплекс і фізичні помилки CRC на `Gi1/1/1`',
          analysis:
            'Марна проба (+6 хв MTTR): фізичний трансивер чистий (`0 CRC`); скидання виникають виключно в буферних чергах UADP.'
        },
        'rt90-probe-cdp-phone': {
          label: 'Перевірити визначення IP-телефонів по CDP/LLDP на `Gi1/0/10`',
          analysis:
            'Марна проба (+7 хв MTTR): телефони коректно в Voice VLAN 120, але Catalyst 9300 вимагає явного MQC `service-policy input` замість старого `mls qos trust` (відсутнього на IOS-XE C9K!).'
        }
      },
      stage3Hypotheses: {
        'rt90-hyp-1': {
          label: 'На портах доступу `C9300-IDF1` бракує вхідної політики MQC `service-policy input` (команда `mls qos` на Catalyst 9000 не існує), тому голос `EF`/`CS3` потрапляє у `Q5 class-default` під хвостові скидання `10G->1G`, а `EGRESS-2P6Q3T` ще й не обмежує `priority level 1` полісером.',
          feedback: 'Підтверджено через `show policy-map interface Gi1/1/1` (`VOICE-EF: 0`, `class-default: 14.8 MB drops`) та FED статистику черг.'
        },
        'rt90-hyp-2': {
          label: 'Апаратна архітектура `2P6Q3T` на Catalyst 9300 має лише 2 черги й не відділяє `EF` від `BE`.',
          feedback: 'Спростовано: `2P6Q3T` має 2 пріоритетні + 6 непріоритетних черг (разом 8) з 3 порогами WTD.'
        },
        'rt90-hyp-3': {
          label: 'IP-телефони у `Voice VLAN 120` автоматично потрапляють у пріоритетну чергу без вхідної політики.',
          feedback: 'Спростовано: на IOS-XE Catalyst 9300 потрібна явна вхідна/вихідна класифікація MQC.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt90-act-safe': {
            label: 'Привʼязати явну вхідну політику MQC `service-policy input` на портах доступу/серверів (довіряти/класифікувати `EF`/`CS3` для телефонів і перемаркувати сплески сервера `Te1/0/1` у `DSCP 0`!), поєднати `priority level 1` у `EGRESS-2P6Q3T` на `Gi1/1/1` з `police rate percent 15` (щоб LLQ не виморив контроль/дані) і налаштувати `queue-buffers ratio` під `10G->1G`.',
            feedback: 'Правильне детерміністичне рішення: спрямовує `EF`/`CS3` у виділені апаратні черги, захищає від підміни DSCP серверами, обмежує LLQ через `police rate percent 15` і згладжує мікросплески `10G->1G`.'
          },
          'rt90-act-unpoliced-llq': {
            label: 'Довіряти всім портам сліпо, залишивши `priority level 1` абсолютно без `police`.',
            feedback: 'Ризик повного блокування: будь-який некоректний потік `EF` забере 100% `1G` аплінка в `priority level 1`, заморивши OSPF, STP, SIP і дані!'
          },
          'rt90-act-legacy-mls': {
            label: 'Розгорнути старі шаблони Catalyst 3750 `mls qos trust dscp` на `C9300-IDF1`.',
            feedback: 'Несумісний синтаксис: Catalyst 9000 IOS-XE використовує лише MQC (`class-map`/`policy-map`) і відхиляє команди `mls qos`.'
          }
        },
        preconditions: [
          'Перевірте, що піковий сумарний обсяг одночасних RTP-дзвінків комфортно вкладається в `police rate percent 15` (`150 Mbps` на `1G`).',
          'Обовʼязково привʼяжіть політику перемаркування до `DSCP 0` на серверному порту `Te1/0/1`, щоб резервне копіювання не перехопило `EF`.'
        ],
        riskWarning: 'Ніколи не вмикайте `priority level 1` на Catalyst 9000 `2P6Q3T` без обмеження `police`! Нелімітована сувора черга здатна повністю задушити `CS3`, OSPF Hello і весь трафік даних при сплесках або помилковому маркуванні.'
      }
    },
    {
      title: 'Straty głosu na uplinku C9300 2P6Q3T 10G->1G przez brak wejściowego trust i nieograniczony LLQ',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 QoS 2P6Q3T',
      stage1: {
        ticketSummary:
          'Telefony IP i klienci Teams na przełączniku dostępowym `C9300-IDF1` doświadczają dużego jittera i rwania głosu (`MOS 2.1`) zawsze, gdy serwery wykonują skokowe backupy SMB z `Te1/0/1` (`10G`) na `1G` uplink `Gi1/1/1`.',
        reportedTopology:
          '`C9300-IDF1` (`C9300-48P`, sprzętowe kolejkowanie UADP 2.0 `2P6Q3T`): `Gi1/0/1-40` (telefony + PC), `Te1/0/1` (`10G` serwer backupu) i `Gi1/1/1` (`1G` uplink do rdzenia z polityką wyjściową `2P6Q3T`).',
        initialConstraints:
          'Ochroń RTP `EF` (`DSCP 46`) i sygnalizację SIP `CS3` (`DSCP 24`) przy skokach `10G->1G`, nie pozwalając, by fałszywy ruch `EF` zagłodził kolejki `BE` lub sterujące.'
      },
      stage2Probes: {
        'rt90-probe-policy-int': {
          label: 'Sprawdź `show policy-map interface Gi1/1/1` oraz wejściową konfigurację QoS na portach dostępowych',
          analysis:
            'Kluczowy dowód: dwie nakładające się wady UADP `2P6Q3T` QoS: (1) portom dostępowym brakuje wejściowej polityki klasyfikacji/zaufania MQC (`service-policy input`), więc ruch `EF`/`CS3` trafia do `class-default` (`BE`) i ginie podczas burstów `10G->1G`; oraz (2) `VOICE-EF` ma `priority level 1` bez limitu `police`, grożąc zagłodzeniem pozostałych kolejek!'
        },
        'rt90-probe-fed-drops': {
          label: 'Zweryfikuj sprzętowe statystyki kolejek UADP na `Gi1/1/1` (`2P6Q3T`)',
          analysis:
            'Potwierdzenie: statystyki FED dowodzą, że kolejka priorytetowa `Q0` stoi pusta (`0`), a cały głos z ruchem SMB zderzają się w `Q5` (`Default BE`) na zwężeniu `10G->1G`.'
        },
        'rt90-probe-duplex-gi': {
          label: 'Sprawdź speed/duplex oraz fizyczne błędy CRC na `Gi1/1/1`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): tor optyczny jest czysty (`0 CRC`); odrzucenia następują wyłącznie w kolejkach bufora UADP.'
        },
        'rt90-probe-cdp-phone': {
          label: 'Sprawdź wykrywanie telefonów IP przez CDP/LLDP na `Gi1/0/10`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): telefony działają w Voice VLAN 120, ale Catalyst 9300 wymaga jawnego MQC `service-policy input` zamiast starszego `mls qos trust` (nieobsługiwanego na IOS-XE C9K!).'
        }
      },
      stage3Hypotheses: {
        'rt90-hyp-1': {
          label: 'Portom dostępowym `C9300-IDF1` brakuje wejściowej polityki MQC `service-policy input` (składnia `mls qos` nie istnieje na Catalyst 9000), przez co głos `EF`/`CS3` wpada do `Q5 class-default` pod odrzucenia `10G->1G`, a `EGRESS-2P6Q3T` dodatkowo nie ogranicza `priority level 1` policerem.',
          feedback: 'Potwierdzone przez `show policy-map interface Gi1/1/1` (`VOICE-EF: 0`, `class-default: 14.8 MB drops`) oraz liczniki kolejek FED.'
        },
        'rt90-hyp-2': {
          label: 'Sprzętowy model `2P6Q3T` na Catalyst 9300 oferuje łącznie tylko 2 kolejki i nie oddziela `EF` od `BE`.',
          feedback: 'Obalone: `2P6Q3T` udostępnia 2 kolejki priorytetowe + 6 niepriorytetowych (razem 8) z 3 progami WTD.'
        },
        'rt90-hyp-3': {
          label: 'Telefony IP w `Voice VLAN 120` automatycznie omijają `class-default` bez polityki wejściowej.',
          feedback: 'Obalone: IOS-XE Catalyst 9300 wymaga jawnego dopasowania i zaufania przez MQC.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt90-act-safe': {
            label: 'Podepnij jawną wejściową politykę MQC `service-policy input` na portach dostępowych i serwerowych (klasyfikując `EF`/`CS3` dla telefonów i remarkując ruch serwera `Te1/0/1` do `DSCP 0`!), połącz `priority level 1` w `EGRESS-2P6Q3T` na `Gi1/1/1` z `police rate percent 15` (zapobiegając zagłodzeniu) oraz dostrój `queue-buffers ratio` pod `10G->1G`.',
            feedback: 'Poprawne rozwiązanie: chroni `EF`/`CS3` w sprzętowych kolejkach od wejścia do wyjścia, blokuje podszywanie się pod `EF`, ogranicza LLQ przez `police rate percent 15` i pochłania mikroskoki `10G->1G`.'
          },
          'rt90-act-unpoliced-llq': {
            label: 'Zaufaj ślepo wszystkim portom i pozostaw `priority level 1` bez żadnego `police`.',
            feedback: 'Ryzyko zagłodzenia łącza: błędny lub złośliwy strumień `EF` zajmie 100% uplinku `1G`, odcinając OSPF, STP, SIP i cały ruch danych!'
          },
          'rt90-act-legacy-mls': {
            label: 'Wdróż stare szablony Catalyst 3750 `mls qos trust dscp` na `C9300-IDF1`.',
            feedback: 'Nieobsługiwana składnia: Catalyst 9000 IOS-XE korzysta wyłącznie z MQC (`class-map`/`policy-map`) i odrzuca polecenia `mls qos`.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy maksymalny wolumen równoczesnych połączeń RTP mieści się z zapasem w `police rate percent 15` (`150 Mbps` na łączu `1G`).',
          'Zastosuj na porcie serwerowym `Te1/0/1` wejściowe remarkowanie na `DSCP 0` (`BE`), aby backupy nie mogły zawłaszczyć kolejki `EF`.'
        ],
        riskWarning: 'Nigdy nie konfiguruj `priority level 1` na Catalyst 9000 `2P6Q3T` bez limitu `police`! Nielimitowana ścisła kolejka może całkowicie zagłodzić `CS3`, pakiety Hello OSPF i cały ruch `BE` podczas skoków lub błędnego znakowania.'
      }
    }
  );

  // 91. rt-sim-ipv6-pmtud-icmpv6-drop
  reg(
    'rt-sim-ipv6-pmtud-icmpv6-drop',
    {
      title: 'IPv6 HTTPS/TLS зависає після SYN/ACK через GRE/IPsec WAN через блокування ICMPv6 Type 2 PTB',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 IPv6 PMTUD / GRE-IPsec',
      stage1: {
        ticketSummary:
          'Двостекові клієнти філії при підключенні по IPv6 до внутрішніх HTTPS-серверів проходять 3-сторонній TCP handshake (`SYN`, `SYN-ACK`, `ACK`), але кожна TLS-сесія зависає намертво на етапі `ServerHello` / сертифіката — тоді як IPv4 HTTPS працює чисто.',
        reportedTopology:
          '`BRANCH-CLIENT` (`2001:db8:10::50`, `MTU 1500`) -> `C8300-WAN` (`Tunnel10` IPv6-over-GRE/IPsec `ipv6 mtu 1400`) -> `Gi0/0/1` (периметровий ACL `ACL-WAN-V6-IN`) -> `HQ-APP` (`2001:db8:99::443`, `MTU 1500`).',
        initialConstraints:
          'Відновіть коректні сесії IPv6 TLS/HTTPS без вимкнення захисту периметрового IPv6 ACL і без зменшення фізичного LAN MTU на всіх хостах.'
      },
      stage2Probes: {
        'rt91-probe-ipv6-acl-mtu': {
          label: 'Перевірити IPv6 MTU `Tunnel10`, статистику `ICMPv6` та правила `ACL-WAN-V6-IN` на `C8300-WAN`',
          analysis:
            'Високосигнальний доказ: на відміну від IPv4, **маршрутизатори IPv6 НІКОЛИ не фрагментують транзитні пакети**! Коли `HQ-APP` шле `1500B` TLS `ServerHello` назад у `Tunnel10` (`MTU 1400`), тунель відкидає їх і шле `ICMPv6 Type 2 Packet-Too-Big (MTU 1400)` — але `ACL-WAN-V6-IN` (`deny ipv6 any any`) дропає `ICMPv6 Type 2` (`packet-too-big`) на вході, ламаючи PMTUD!'
        },
        'rt91-probe-ping-v6-size': {
          label: 'Протестувати IPv6 path MTU через `Tunnel10` пінгами розміром `1352B` проти `1452B`',
          analysis:
            'Підтвердження: малі IPv6-пакети (`SYN`/`ACK`/`1352B`) проходять `Tunnel10` чисто, тоді як кадри `1452B`+ зникають мовчки через заблокований `ICMPv6 Type 2`.'
        },
        'rt91-probe-ospfv3': {
          label: 'Перевірити стан сусідства OSPFv3 поверх `Tunnel10`',
          analysis:
            'Марна проба (+6 хв MTTR): TCP handshake уже довів двосторонню IPv6-маршрутизацію.'
        },
        'rt91-probe-tls-cipher': {
          label: 'Перевірити термін дії TLS-сертифіката на `HQ-APP`',
          analysis:
            'Марна проба (+7 хв MTTR): той самий сервер із тим самим сертифікатом ідеально працює поверх IPv4.'
        }
      },
      stage3Hypotheses: {
        'rt91-hyp-1': {
          label: 'IPv6-маршрутизатори забороняють транзитну фрагментацію, а `ACL-WAN-V6-IN` блокує `ICMPv6 Type 2 Packet-Too-Big` (`PTB`), потрібний для `1400B` PMTUD на `Tunnel10` — тож TCP `SYN`/`ACK` проходять, а `1500B` TLS-пакети губляться нескінченно.',
          feedback: 'Підтверджено через `show ipv6 access-lists` (скидання `deny ipv6 any any`), `Tunnel10 MTU 1400` і тест `ping ipv6 size 1352` проти `1452`.'
        },
        'rt91-hyp-2': {
          label: 'На `Tunnel10` не вистачає `ip mtu 1400` замість `ipv6 mtu`.',
          feedback: 'Спростовано: `show ipv6 interface Tunnel10` уже показує `MTU is 1400 bytes`, а для IPv6 PMTUD потрібна доставка `ICMPv6 Type 2` до відправника.'
        },
        'rt91-hyp-3': {
          label: 'Опція SLAAC RA MTU на `BRANCH-CLIENT` знизила MSS до `1280`.',
          feedback: 'Спростовано: за `MTU 1280` пакети `HQ-APP` не перевищували б `1400B` (`MSS 1220`); клієнт використовує `1500B` і залежить від PMTUD.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt91-act-safe': {
            label: 'Явно дозволити `ICMPv6 Type 2 Packet-Too-Big` (`permit icmp any any packet-too-big`), Neighbor Discovery (`nd-na`, `nd-ns`) і `time-exceeded` в `ACL-WAN-V6-IN` (та всіх периметрових IPv6 ACL/фаєрволах), а також додати `ipv6 tcp adjust-mss 1340` на `Tunnel10` (`1400 - 60B`) як додатковий захист.',
            feedback: 'Правильне детерміністичне рішення: відновлює стандартний RFC 8201 IPv6 PMTUD через `packet-too-big` і підстраховує TCP MSS на рівні `1340B` (`1400 - 40 - 20`).'
          },
          'rt91-act-permit-all-v6': {
            label: 'Повністю зняти `ACL-WAN-V6-IN` (`no ipv6 traffic-filter`) з інтерфейсу `Gi0/0/1`.',
            feedback: 'Серйозна загроза безпеці: залишає WAN-маршрутизатор і внутрішній IPv6-простір без периметрової фільтрації.'
          },
          'rt91-act-v6-frag': {
            label: 'Увімкнути `ipv6 virtual-reassembly` на `Gi0/0/1`, щоб `C8300-WAN` фрагментував `1500B` транзитні IPv6-пакети всередині `Tunnel10`.',
            feedback: 'Порушує RFC 8200: проміжні маршрутизатори IPv6 НІКОЛИ не фрагментують транзитні пакети — фрагментацію виконує лише хост-відправник через PMTUD!'
          }
        },
        preconditions: [
          'Перевірте, чи не застосовується аналогічний `ACL-WAN-V6-IN` на `HQ-WAN` або міжмережевих екранах (`PAN-OS` / `FTD`) — `ICMPv6 Type 2` має проходити наскрізно.',
          'Коректно розрахуйте `ipv6 tcp adjust-mss` (`Tunnel MTU 1400 - 40B IPv6 - 20B TCP = 1340`).'
        ],
        riskWarning: 'Ніколи не пишіть крайовий IPv6 ACL, який пропускає лише `echo-reply` і відкидає решту `ICMPv6`! Блокування `ICMPv6 Type 2 (packet-too-big)` або Neighbor Discovery (`135/136`) повністю ламає IPv6 PMTUD і звʼязність.'
      }
    },
    {
      title: 'IPv6 HTTPS/TLS zawiesza się po SYN/ACK nad GRE/IPsec WAN przez blokadę ICMPv6 Type 2 PTB',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 IPv6 PMTUD / GRE-IPsec',
      stage1: {
        ticketSummary:
          'Klienci dual-stack w oddziale nawiązujący połączenia IPv6 HTTPS do serwerów korporacyjnych kończą poprawnie uzgadnianie TCP (`SYN`, `SYN-ACK`, `ACK`), lecz każda sesja TLS zamiera na `ServerHello` / wymianie certyfikatu — podczas gdy IPv4 HTTPS działa bez zarzutu.',
        reportedTopology:
          '`BRANCH-CLIENT` (`2001:db8:10::50`, `MTU 1500`) -> `C8300-WAN` (`Tunnel10` IPv6-over-GRE/IPsec `ipv6 mtu 1400`) -> `Gi0/0/1` (brzegowy ACL `ACL-WAN-V6-IN`) -> `HQ-APP` (`2001:db8:99::443`, `MTU 1500`).',
        initialConstraints:
          'Przywróć stabilne sesje IPv6 TLS/HTTPS bez wyłączania ochrony brzegowej IPv6 ACL ani zmniejszania fizycznego MTU LAN na wszystkich hostach.'
      },
      stage2Probes: {
        'rt91-probe-ipv6-acl-mtu': {
          label: 'Sprawdź IPv6 MTU `Tunnel10`, statystyki `ICMPv6` oraz wpisy `ACL-WAN-V6-IN` na `C8300-WAN`',
          analysis:
            'Kluczowy dowód: w odróżnieniu od IPv4, **routery IPv6 NIGDY nie fragmentują pakietów tranzytowych**! Gdy `HQ-APP` wysyła `1500B` TLS `ServerHello` w stronę `Tunnel10` (`MTU 1400`), router je odrzuca i wysyła `ICMPv6 Type 2 Packet-Too-Big (MTU 1400)` — ale `ACL-WAN-V6-IN` (`deny ipv6 any any`) wycina `ICMPv6 Type 2` (`packet-too-big`), psując IPv6 PMTUD!'
        },
        'rt91-probe-ping-v6-size': {
          label: 'Przetestuj path MTU IPv6 przez `Tunnel10` pakietami `1352B` vs `1452B`',
          analysis:
            'Potwierdzenie: małe pakiety IPv6 (`SYN`/`ACK`/`1352B`) przechodzą przez `Tunnel10` bez strat, a ramki `1452B`+ giną po cichu przez zablokowany `ICMPv6 Type 2`.'
        },
        'rt91-probe-ospfv3': {
          label: 'Sprawdź stan sąsiedztwa OSPFv3 na `Tunnel10`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): udany handshake TCP dowiódł już dwukierunkowego routingu IPv6.'
        },
        'rt91-probe-tls-cipher': {
          label: 'Sprawdź ważność certyfikatu TLS na `HQ-APP`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): ten sam serwer z tym samym certyfikatem obsługuje IPv4 HTTPS w 100% poprawnie.'
        }
      },
      stage3Hypotheses: {
        'rt91-hyp-1': {
          label: 'Routery IPv6 zabraniają fragmentacji tranzytowej, a `ACL-WAN-V6-IN` wycina `ICMPv6 Type 2 Packet-Too-Big` (`PTB`) niezbędny dla `1400B` PMTUD na `Tunnel10` — więc `SYN`/`ACK` przechodzą, a pakiety TLS `1500B` giną w nieskończoność.',
          feedback: 'Potwierdzone przez `show ipv6 access-lists` (odrzucenia `deny ipv6 any any`), `Tunnel10 MTU 1400` i test `ping ipv6 size 1352` vs `1452`.'
        },
        'rt91-hyp-2': {
          label: '`Tunnel10` wymaga `ip mtu 1400` zamiast `ipv6 mtu`.',
          feedback: 'Obalone: `show ipv6 interface Tunnel10` już zgłasza `MTU is 1400 bytes`, a do działania PMTUD niezbędne jest dotarcie `ICMPv6 Type 2` do nadawcy.'
        },
        'rt91-hyp-3': {
          label: 'Opcja SLAAC RA MTU wymusiła na `BRANCH-CLIENT` wartość `1280`.',
          feedback: 'Obalone: przy `MTU 1280` `MSS` wynosiłoby `1220` i pakiety nie przekraczałyby `1400B`; klient używa `1500B` i polega na PMTUD.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt91-act-safe': {
            label: 'Jawnie zezwól na `ICMPv6 Type 2 Packet-Too-Big` (`permit icmp any any packet-too-big`), Neighbor Discovery (`nd-na`, `nd-ns`) i `time-exceeded` w `ACL-WAN-V6-IN` (oraz wszystkich brzegowych ACL/firewallach IPv6), a dodatkowo włącz `ipv6 tcp adjust-mss 1340` na `Tunnel10` (`1400 - 60B`) jako zabezpieczenie głębokie.',
            feedback: 'Poprawne rozwiązanie: natychmiast przywraca zgodne z RFC 8201 IPv6 PMTUD poprzez `packet-too-big` oraz bezpiecznie przycina MSS TCP na tunelu do `1340B` (`1400 - 40 - 20`).'
          },
          'rt91-act-permit-all-v6': {
            label: 'Usuń całkowicie `ACL-WAN-V6-IN` (`no ipv6 traffic-filter`) na `Gi0/0/1`.',
            feedback: 'Poważne zagrożenie bezpieczeństwa: wystawia router brzegowy WAN i sieć wewnętrzną IPv6 bez filtrowania brzegowego.'
          },
          'rt91-act-v6-frag': {
            label: 'Włącz `ipv6 virtual-reassembly` na `Gi0/0/1`, aby `C8300-WAN` fragmentował tranzytowe pakiety IPv6 `1500B` w `Tunnel10`.',
            feedback: 'Sprzeczne z RFC 8200: routery pośredniczące IPv6 NIGDY nie fragmentują przekazywanych pakietów — fragmentować może wyłącznie źródłowy host dzięki PMTUD!'
          }
        },
        preconditions: [
          'Zweryfikuj, czy bliźniaczy `ACL-WAN-V6-IN` nie działa na `HQ-WAN` lub zaporach (`PAN-OS` / `FTD`) — `ICMPv6 Type 2` musi przechodzić symetrycznie.',
          'Wylicz precyzyjnie `ipv6 tcp adjust-mss` (`Tunnel MTU 1400 - 40B IPv6 - 20B TCP = 1340`).'
        ],
        riskWarning: 'Nigdy nie twórz brzegowego IPv6 ACL przepuszczającego jedynie `echo-reply` i blokującego resztę `ICMPv6`! Wycięcie `ICMPv6 Type 2 (packet-too-big)` lub Neighbor Discovery (`Type 135/136`) całkowicie paraliżuje IPv6 PMTUD i łączność.'
      }
    }
  );

  // 92. rt-sim-ipv6-raguard-blocks-core
  reg(
    'rt-sim-ipv6-raguard-blocks-core',
    {
      title: 'C9300 IPv6 RA Guard блокує RA легітимного маршрутизатора ядра без політики ролі роутера на аплінку',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IPv6 FHS',
      stage1: {
        ticketSummary:
          'Через кілька хвилин після масового застосування `ipv6 nd raguard` на комутаторі доступу `C9300-ACC1` за політикою FHS кінцеві IPv6-пристрої втратили шлюзи за замовчуванням SLAAC (`fe80::1`) і перестали отримувати IPv6-адреси.',
        reportedTopology:
          '`C9500-CORE` (`Vlan20`, легітимний шлюз IPv6 `fe80::1`, що розсилає RA) <--Транковий аплінк `Po1`--> `C9300-ACC1` (порти доступу `Gi1/0/1-48` + аплінк `Po1`).',
        initialConstraints:
          'Негайно поверніть доставку легітимних IPv6 RA клієнтам доступу, зберігаючи блокування підроблених Router Advertisement на всіх портах користувачів.'
      },
      stage2Probes: {
        'rt92-probe-raguard': {
          label: 'Перевірити політики `ipv6 nd raguard`, привʼязки до інтерфейсів і лічильники скидань на `C9300-ACC1`',
          analysis:
            'Високосигнальний доказ: гола команда `ipv6 nd raguard` без явної `attach-policy <router-policy>` за замовчуванням працює в ролі **`device-role host`**, і шаблон повісив її також на **`Port-channel1`** (аплінк до ядра)! У результаті `C9300-ACC1` відкинув `100%` легітимних `ICMPv6 Type 134` RA від `C9500-CORE`!'
        },
        'rt92-probe-vlan-ra': {
          label: 'Перевірити відправку RA з `C9500-CORE` у `Vlan20` і дозвіл `VLAN 20` на транку `Po1`',
          analysis:
            'Підтвердження: `C9500-CORE` штатно відправляє RA у `Vlan20`, доводячи, що їх ріже саме режим `Host` на `Port-channel1` комутатора `C9300-ACC1`.'
        },
        'rt92-probe-dad-mac': {
          label: 'Перевірити конфлікти IPv6 DAD і таблицю сусідів у `Vlan20`',
          analysis:
            'Марна проба (+6 хв MTTR): конфліктів DAD немає; клієнти мають лише link-local адреси без префікса SLAAC і шлюзу через відкинуті RA.'
        },
        'rt92-probe-dhcpv6-relay': {
          label: 'Перевірити налаштування `ipv6 dhcp relay` на `C9500-CORE`',
          analysis:
            'Марна проба (+7 хв MTTR): навіть stateful DHCPv6 потребує `ICMPv6` RA для отримання шлюзу `fe80::1` та прапорців `M`/`O`.'
        }
      },
      stage3Hypotheses: {
        'rt92-hyp-1': {
          label: 'Команда `ipv6 nd raguard` за замовчуванням активує `device-role host` і була призначена на магістральний аплінк `Port-channel1` — через що `C9300-ACC1` відкидає 100% авторизованих Router Advertisement від `C9500-CORE`.',
          feedback: 'Підтверджено через `show ipv6 nd raguard interface Port-channel1` (`Mode: Host`) і `Dropped RAs: 482`.'
        },
        'rt92-hyp-2': {
          label: 'Catalyst 9300 RA Guard блокує всі пакети `ICMPv6` (`Type 135/136` NS/NA) без попереднього `dhcpv6` snooping.',
          feedback: 'Спростовано: RA Guard фільтрує виключно `ICMPv6 Type 134` Router Advertisement (та редиректи) на портах у режимі `Host`.'
        },
        'rt92-hyp-3': {
          label: '`C9500-CORE` придушив RA через зміну віртуального link-local в HSRP.',
          feedback: 'Спростовано: `C9500-CORE` продовжує слати RA (`482` отримано й скинуто на `Po1` `C9300-ACC1`).'
        }
      },
      stage4Remediation: {
        actions: {
          'rt92-act-safe': {
            label: 'Створити окремі іменовані політики RA Guard: `RA-POLICY-ROUTER` (`device-role router`, `trusted-port`) для аплінка `Port-channel1` (`attach-policy RA-POLICY-ROUTER`) та `RA-POLICY-HOST` (`device-role host`) виключно для портів доступу `Gi1/0/1-48`.',
            feedback: 'Правильне детерміністичне рішення: пропускає легітимні RA від `C9500-CORE` по `Po1`, надійно блокуючи будь-які ворожі RA з клієнтських портів `Gi1/0/1-48`.'
          },
          'rt92-act-rm-all-raguard': {
            label: 'Повністю видалити `ipv6 nd raguard` з усіх інтерфейсів (`Gi1/0/1-48` і `Po1`) на `C9300-ACC1`.',
            feedback: 'Знімає захист FHS: залишає всю шафу доступу VLAN 20 відкритою до MITM-атак підробленими `ICMPv6` Router Advertisement.'
          },
          'rt92-act-router-everywhere': {
            label: 'Призначити `device-role router` також і на клієнтські порти `Gi1/0/1-48`.',
            feedback: 'Повністю нівелює RA Guard: роль `router` на портах доступу дозволяє будь-якому хосту розсилати фіктивні RA.'
          }
        },
        preconditions: [
          'Чітко розмежуйте всі транкові аплінки (`Po1`, міжкомутаторні лінки, порти маршрутизаторів) від портів кінцевих хостів перед розгортанням шаблонів FHS.',
          'Памʼятайте: `ipv6 nd raguard` без `attach-policy` завжди вмикає `device-role host` — іменуйте політики явно.'
        ],
        riskWarning: 'Ніколи не розкочуйте FHS-шаблони командою `interface range` на транкові аплінки (`Po1`) без явного розділення політик `device-role router` для магістралей і `device-role host` для портів доступу!'
      }
    },
    {
      title: 'C9300 IPv6 RA Guard wycina RA rdzeniowego routera bez polityki device-role router na uplinku',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IPv6 FHS',
      stage1: {
        ticketSummary:
          'Kilka minut po wdrożeniu `ipv6 nd raguard` na `C9300-ACC1` w ramach polityki FHS stacje końcowe IPv6 utraciły domyślne bramy SLAAC (`fe80::1`) i nie mogą pobrać adresów IPv6.',
        reportedTopology:
          '`C9500-CORE` (`Vlan20`, autoryzowana brama IPv6 `fe80::1` wysyłająca RA) <--Uplink trunk `Po1`--> `C9300-ACC1` (porty dostępowe `Gi1/0/1-48` + uplink `Po1`).',
        initialConstraints:
          'Natychmiast przywróć dostarczanie prawidłowych IPv6 RA do hostów końcowych, utrzymując blokadę fałszywych Router Advertisement na wszystkich portach dostępowych.'
      },
      stage2Probes: {
        'rt92-probe-raguard': {
          label: 'Sprawdź polityki `ipv6 nd raguard`, przypisania do interfejsów i liczniki odrzuceń na `C9300-ACC1`',
          analysis:
            'Kluczowy dowód: samo polecenie `ipv6 nd raguard` (bez jawnego `attach-policy <router-policy>`) domyślnie przyjmuje rolę **`device-role host`**, a szablon podpiął je także pod **`Port-channel1`** (uplink do rdzenia)! W rezultacie `C9300-ACC1` odrzucił `100%` legalnych `ICMPv6 Type 134` RA od `C9500-CORE`!'
        },
        'rt92-probe-vlan-ra': {
          label: 'Zweryfikuj wysyłanie RA przez `C9500-CORE` w `Vlan20` oraz obecność `VLAN 20` na `Po1`',
          analysis:
            'Potwierdzenie: `C9500-CORE` normalnie wysyła RA na `Po1`, co dowodzi, że blokuje je wyłącznie tryb `Host` na `Port-channel1` w `C9300-ACC1`.'
        },
        'rt92-probe-dad-mac': {
          label: 'Sprawdź konflikty IPv6 DAD i tablicę sąsiadów w `Vlan20`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): brak kolizji DAD; hosty mają jedynie adresy link-local bez prefiksu SLAAC i bramy przez odrzucone RA.'
        },
        'rt92-probe-dhcpv6-relay': {
          label: 'Sprawdź konfigurację `ipv6 dhcp relay` na `C9500-CORE`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): nawet stanowy DHCPv6 wymaga `ICMPv6` RA do poznania bramy `fe80::1` i flag `M`/`O`.'
        }
      },
      stage3Hypotheses: {
        'rt92-hyp-1': {
          label: '`ipv6 nd raguard` domyślnie działa jako `device-role host` i zostało nałożone na uplink do rdzenia `Port-channel1` — przez co `C9300-ACC1` odrzuca 100% autoryzowanych Router Advertisement z `C9500-CORE`.',
          feedback: 'Potwierdzone przez `show ipv6 nd raguard interface Port-channel1` (`Mode: Host`) i `Dropped RAs: 482`.'
        },
        'rt92-hyp-2': {
          label: 'Catalyst 9300 RA Guard wycina wszystkie komunikaty `ICMPv6` (`Type 135/136` NS/NA) bez wcześniejszego `dhcpv6` snooping.',
          feedback: 'Obalone: RA Guard kontroluje wyłącznie `ICMPv6 Type 134` Router Advertisement (i przekierowania) na portach `Host`.'
        },
        'rt92-hyp-3': {
          label: '`C9500-CORE` wyłączył RA po zmianie wirtualnego adresu link-local HSRP.',
          feedback: 'Obalone: `C9500-CORE` cały czas wysyła RA (`482` odebrane i odrzucone na `Po1` `C9300-ACC1`).'
        }
      },
      stage4Remediation: {
        actions: {
          'rt92-act-safe': {
            label: 'Utwórz jawne nazwane polityki RA Guard: `RA-POLICY-ROUTER` (`device-role router`, `trusted-port`) podpiętą do uplinku `Port-channel1` (`attach-policy RA-POLICY-ROUTER`), oraz `RA-POLICY-HOST` (`device-role host`) wyłącznie na portach dostępowych `Gi1/0/1-48`.',
            feedback: 'Poprawne rozwiązanie: przepuszcza legalne RA od `C9500-CORE` przez `Po1`, blokując jednocześnie wszelkie nieuprawnione RA nadawane z portów końcowych `Gi1/0/1-48`.'
          },
          'rt92-act-rm-all-raguard': {
            label: 'Usuń `ipv6 nd raguard` globalnie ze wszystkich interfejsów (`Gi1/0/1-48` i `Po1`) na `C9300-ACC1`.',
            feedback: 'Znosi ochronę FHS: wystawia cały segment dostępowy VLAN 20 na trywialny atak MITM fałszywymi ogłoszeniami RA.'
          },
          'rt92-act-router-everywhere': {
            label: 'Zastosuj `device-role router` również na portach dostępowych `Gi1/0/1-48`.',
            feedback: 'Całkowicie obezwładnia RA Guard: rola `router` na porcie użytkownika pozwala każdemu hostowi rozgłaszać fałszywe RA.'
          }
        },
        preconditions: [
          'Zinwentaryzuj wszystkie uplinki trunk (`Po1`, łącza międzyprzełącznikowe, porty routerów) oddzielnie od portów końcowych przed wdrożeniem FHS.',
          'Pamiętaj, że `ipv6 nd raguard` bez `attach-policy` zawsze wybiera `device-role host` — nazywaj i przypisuj polityki jawnie.'
        ],
        riskWarning: 'Nigdy nie wdrażaj szablonów FHS przez `interface range` na uplinki (`Po1`) bez wyraźnego oddzielenia polityk `device-role router` dla trunków szkieletowych od `device-role host` dla portów dostępowych!'
      }
    }
  );

  // 93. rt-sim-bfd-asymmetric-copp-flap
  reg(
    'rt-sim-bfd-asymmetric-copp-flap',
    {
      title: 'Шторм хибних падінь BFD 50ms x 3 під час змін BGP через програмний punt і ліміти CoPP',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 BFD / CoPP',
      stage1: {
        ticketSummary:
          'Під час перебудови таблиці BGP або інтенсивного опитування SNMP/телеметрії `C9500-CORE` одночасно втрачає всі 24 SVI/multihop BFD-сесії (`50ms x 3 = 150ms`), провокуючи лавину флапів `%BGP-5-ADJCHANGE` та `%OSPF-5-ADJCHG` поверх справних оптичних каналів.',
        reportedTopology:
          '`C9500-CORE` (`C9500-48Y4C`) має `bfd interval 50 min_rx 50 multiplier 3` на SVI (`Vlan100`, `Vlan200`) і multihop BGP-сесіях із 24 пірами ядра/WAN за типової політики CoPP `system-cpp-policy`.',
        initialConstraints:
          'Припиніть хибні спрацювання BFD під час сплесків площини керування, зберігши захист CoPP (`system-cpp-policy`) для стабільності CPU.'
      },
      stage2Probes: {
        'rt93-probe-bfd-copp': {
          label: 'Перевірити статистику FED punt, скидання CoPP `system-cpp-police-bfd` і статус offload BFD на `C9500-CORE`',
          analysis:
            'Високосигнальний доказ: на Catalyst 9500 SVI і multihop сесії BFD **не розвантажуються апаратно** (`Hardware Offload: No`) і піднімаються на CPU через черги CoPP (`system-cpp-police-bfd`). Агресивний таймер `50ms x 3` (`150ms`) миттєво зривається при будь-якій >150ms паузі CPU чи скиданні полісером `system-cpp-police-bfd`!'
        },
        'rt93-probe-cpu-history': {
          label: 'Звірити сплески CPU та мітки часу падінь BFD у системних логах',
          analysis:
            'Підтвердження: жоден фізичний порт не впав — короткий `220ms` пік обробки оновлень BGP перевищив `150ms` вікно програмного BFD.'
        },
        'rt93-probe-sfp-dom': {
          label: 'Перевірити рівні оптики SFP28 та лічильники CRC на транках',
          analysis:
            'Марна проба (+6 хв MTTR): фізичний рівень ідеально чистий — усі 24 сесії BFD впали синхронно в черзі програмного CPU punt.'
        },
        'rt93-probe-bgp-damp': {
          label: 'Перевірити параметри BGP route dampening на `C9500-CORE`',
          analysis:
            'Марна проба (+7 хв MTTR): dampening вимкнено; BGP просто реагує на хибні сигнали падіння від BFD.'
        }
      },
      stage3Hypotheses: {
        'rt93-hyp-1': {
          label: 'SVI/multihop сесії BFD працюють програмно без апаратного розвантаження (`software-punted`), тому жорсткі таймери `50ms x 3` (`150ms`) стикаються з лімітами `system-cpp-police-bfd` і сплесками BGP CPU (`>150ms`), викликаючи синхронні хибні падіння.',
          feedback: 'Підтверджено через `show bfd neighbors details` (`Hardware Offload: No`), дропи `system-cpp-police-bfd` і `220ms` пік CPU без помилок на оптиці.'
        },
        'rt93-hyp-2': {
          label: 'Catalyst 9500 апаратно підтримує максимум 8 сесій BFD.',
          feedback: 'Спростовано: C9500 підтримує сотні сесій, але SVI/multihop BFD обробляються програмно і не витримують `50ms x 3` під навантаженням CPU.'
        },
        'rt93-hyp-3': {
          label: 'Стандартні інтервали OSPF Hello (`10s`) конфліктували з таймерами BFD `50ms`.',
          feedback: 'Спростовано: BFD працює незалежно від OSPF Hello.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt93-act-safe': {
            label: 'Послабити програмні SVI/multihop таймери BFD з `50ms x 3` (`150ms`) до реалістичних `150–300ms x 3` (`450–900ms`) через `bfd-template`, перенести прямі P2P-маршрутизаційні лінки з SVI на нативні L3-інтерфейси (`no switchport`), де працює апаратний offload, і перевірити чистоту `system-cpp-police-bfd` без вимкнення CoPP.',
            feedback: 'Правильне детерміністичне рішення: `250–300ms x 3` (`750–900ms`) субсекундної детекції вільно витримує 200ms сплески BGP/SNMP без жодного хибного флапу, зберігаючи захист CoPP `system-cpp-policy`.'
          },
          'rt93-act-no-copp': {
            label: 'Вимкнути `system-cpp-policy` (`no service-policy input system-cpp-policy` під `control-plane`), залишивши `50ms x 3` програмний BFD.',
            feedback: 'Критична вразливість CPU: зняття CoPP відкриває CPU до DoS-штормів, і навіть без CoPP `220ms` сплески BGP однаково зриватимуть `150ms` програмний BFD!'
          },
          'rt93-act-20ms': {
            label: 'Зменшити BFD до `20ms x 3` без `bfd echo` для швидшого відновлення.',
            feedback: 'Підвищує потік punt-пакетів у 2.5 раза, гарантуючи безперервні дропи CoPP та нескінченні флапи BFD!'
          }
        },
        preconditions: [
          'Узгоджуйте зміни `bfd interval` / `bfd-template` симетрично з обох боків кожного пірингу у вікні змін.',
          'Перевірте `show platform software fed ... punt cause summary` на наявність стороннього паразитного трафіку punt (`IP redirects`, `Unreachables`, ARP-флуди).'
        ],
        riskWarning: 'Ніколи не ставте `50ms x 3` (`150ms`) BFD на програмних SVI чи multihop-інтерфейсах без перевіреного апаратного розвантаження (`Hardware Offload: Yes`)! Програмний BFD із порогом <200ms перетворює звичайні сплески BGP/SNMP на загальномережеві аварії.'
      }
    },
    {
      title: 'Burza fałszywych flapów BFD 50ms x 3 przy zmianach BGP przez programowy punt i limity CoPP',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 BFD / CoPP',
      stage1: {
        ticketSummary:
          'Podczas przeliczania tablicy BGP lub intensywnego odpytywania SNMP/telemetrii `C9500-CORE` zrywa równocześnie wszystkie 24 sesje BFD na SVI/multihop (`50ms x 3 = 150ms`), wywołując lawinę flapów `%BGP-5-ADJCHANGE` i `%OSPF-5-ADJCHG` na sprawnych łączach światłowodowych.',
        reportedTopology:
          '`C9500-CORE` (`C9500-48Y4C`) używa `bfd interval 50 min_rx 50 multiplier 3` na interfejsach SVI (`Vlan100`, `Vlan200`) i sesjach multihop BGP z 24 sąsiadami rdzeniowymi/WAN przy domyślnej ochronie CoPP `system-cpp-policy`.',
        initialConstraints:
          'Wyeliminuj fałszywe alarmy BFD podczas skoków płaszczyzny sterowania przy zachowaniu pełnej ochrony CoPP (`system-cpp-policy`) dla stabilności CPU.'
      },
      stage2Probes: {
        'rt93-probe-bfd-copp': {
          label: 'Sprawdź statystyki FED punt, odrzucenia CoPP `system-cpp-police-bfd` i offload BFD na `C9500-CORE`',
          analysis:
            'Kluczowy dowód: na Catalyst 9500 sesje SVI oraz multihop BFD są **przekazywane programowo do CPU** (`Hardware Offload: No`) przez kolejki CoPP (`system-cpp-police-bfd`). Agresywny timer `50ms x 3` (`150ms`) zrywa się przy każdym >150ms skoku BGP/CPU lub przycięciu przez policer `system-cpp-police-bfd`!'
        },
        'rt93-probe-cpu-history': {
          label: 'Porównaj skoki obciążenia CPU ze znacznikami czasu zerwania sesji BFD w logach',
          analysis:
            'Potwierdzenie: żadne łącze fizyczne nie padło — przejściowy `220ms` skok aktualizacji BGP przekroczył `150ms` okno tolerancji programowego BFD.'
        },
        'rt93-probe-sfp-dom': {
          label: 'Zweryfikuj moc optyczną SFP28 i błędy CRC na łączach szkieletowych',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): warstwa fizyczna jest w 100% czysta — wszystkie 24 sesje BFD spadły synchronicznie w kolejce programowej CPU.'
        },
        'rt93-probe-bgp-damp': {
          label: 'Sprawdź parametry BGP route dampening na `C9500-CORE`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): dampening jest wyłączony; BGP po prostu reaguje na fałszywe powiadomienia BFD Down.'
        }
      },
      stage3Hypotheses: {
        'rt93-hyp-1': {
          label: 'Sesje BFD SVI/multihop nie mają akceleracji sprzętowej (`software-punted`), więc agresywne timery `50ms x 3` (`150ms`) zderzają się z limitami `system-cpp-police-bfd` i skokami CPU BGP (`>150ms`), powodując masowe fałszywe flapy.',
          feedback: 'Potwierdzone przez `show bfd neighbors details` (`Hardware Offload: No`), odrzucenia `system-cpp-police-bfd` i `220ms` skok CPU przy zerowych błędach optycznych.'
        },
        'rt93-hyp-2': {
          label: 'Catalyst 9500 obsługuje sprzętowo maksymalnie 8 sesji BFD łącznie.',
          feedback: 'Obalone: C9500 obsługuje setki sesji, lecz BFD na SVI/multihop działa w CPU i nie toleruje `50ms x 3` przy skokach sterowania.'
        },
        'rt93-hyp-3': {
          label: 'Interwały OSPF Hello (`10s`) kolidują z timerami `50ms` BFD.',
          feedback: 'Obalone: BFD działa niezależnie od timerów OSPF Hello.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt93-act-safe': {
            label: 'Złagodź programowe timery BFD na SVI/multihop z `50ms x 3` (`150ms`) do bezpiecznych `150–300ms x 3` (`450–900ms`) przez `bfd-template`, przenieś bezpośrednie połączenia P2P z SVI na natywne porty routowane L3 (`no switchport`) z akceleracją sprzętową tam, gdzie to możliwe, i sprawdź brak odrzuceń `system-cpp-police-bfd` bez wyłączania CoPP.',
            feedback: 'Poprawne rozwiązanie: `250–300ms x 3` (`750–900ms`) detekcji subsekundowej bezpiecznie amortyzuje 200ms skoki BGP/SNMP bez fałszywych flapów, zachowując ochronę CoPP `system-cpp-policy`.'
          },
          'rt93-act-no-copp': {
            label: 'Wyłącz `system-cpp-policy` (`no service-policy input system-cpp-policy` pod `control-plane`), zachowując `50ms x 3` programowego BFD.',
            feedback: 'Krytyczna luka dla CPU: usunięcie CoPP wystawia procesor na trywialne ataki punt, a `220ms` skoki RIB BGP i tak nadal będą zrywać `150ms` programowy BFD!'
          },
          'rt93-act-20ms': {
            label: 'Zaostrz BFD do `20ms x 3` bez `bfd echo`, aby przyspieszyć odbudowę.',
            feedback: 'Zwiększa strumień pakietów do CPU 2,5-krotnie, gwarantując ciągłe odrzucenia CoPP i niekończące się flapy BFD!'
          }
        },
        preconditions: [
          'Uzgodnij zmiany `bfd interval` / `bfd-template` symetrycznie po obu stronach sesji w oknie serwisowym.',
          'Przejrzyj `show platform software fed ... punt cause summary` pod kątem zbędnego ruchu punt (`IP redirects`, `Unreachables`, burze ARP) obciążającego CPU.'
        ],
        riskWarning: 'Nigdy nie wdrażaj `50ms x 3` (`150ms`) BFD na programowo obsługiwanych SVI lub sesjach multihop bez potwierdzonego wsparcia sprzętowego (`Hardware Offload: Yes`)! Programowy BFD poniżej 200ms zamienia zwykłe skoki BGP/SNMP w globalne awarie sieci.'
      }
    }
  );

  // 94. rt-sim-hsrp-preempt-delay-blackhole
  reg(
    'rt-sim-hsrp-preempt-delay-blackhole',
    {
      title: 'Миттєвий preempt HSRPv2 (delay minimum 0) перехоплює шлюз до збіжності BGP/OSPF (35s blackhole)',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 HSRPv2',
      stage1: {
        ticketSummary:
          'Щоразу після перезавантаження `CORE-1` під час планового оновлення IOS-XE користувачі `VLAN 20` отримують повну `35-секундну` втрату звʼязку, хоча резервний `CORE-2` чисто обслуговував шлюз Active HSRP.',
        reportedTopology:
          '`CORE-1` (`C9500`, `Vlan20` `standby 20 priority 110`, `standby 20 preempt`) та `CORE-2` (`standby 20 priority 100`) обслуговують шлюз `10.20.0.1` для `VLAN 20` і мають північний піринг OSPF + корпоративний BGP (`~35s` збіжності після старту).',
        initialConstraints:
          'Залиште `CORE-1` головним шлюзом у нормальному режимі, але гарантуйте, що `CORE-1` НІКОЛИ не перехопить Active HSRP до повного завершення збіжності OSPF/BGP у північному напрямку.'
      },
      stage2Probes: {
        'rt94-probe-hsrp-logs': {
          label: 'Зіставити мітки часу зміни стану `HSRP` зі збіжністю `OSPF`/`BGP` у логах `CORE-1`',
          analysis:
            'Високосигнальний доказ: через типовий `standby 20 preempt` із **`delay minimum 0` / `reload 0`** маршрутизатор `CORE-1` перехопив VIP `10.20.0.1` через `1 секунду` після підняття `Vlan20` — за `35 секунд` ДО того, як північні OSPF і BGP заповнили його RIB/FIB, спрямувавши весь трафік `VLAN 20` у порожню таблицю маршрутизації!'
        },
        'rt94-probe-track-objs': {
          label: 'Перевірити трекінг північних інтерфейсів або маршрутів BGP у HSRP (`show track`)',
          analysis:
            'Підтвердження: немає ані `preempt delay reload`, ані жодного обʼєкта `track`, через що `CORE-1` утримує Active HSRP навіть за повної ізоляції від північного ядра!'
        },
        'rt94-probe-stp-portfast': {
          label: 'Перевірити стан пересилання Spanning Tree на транках `CORE-1` при завантаженні',
          analysis:
            'Марна проба (+6 хв MTTR): RSTP відкрив `Vlan20` менш ніж за 1 секунду — 35-секундна затримка виникла суто на рівні L3 в очікуванні BGP/OSPF.'
        },
        'rt94-probe-arp-gratuitous': {
          label: 'Перевірити обробку Gratuitous ARP на нижчих комутаторах `C9300`',
          analysis:
            'Марна проба (+7 хв MTTR): GARP спрацював миттєво, тому передчасне перехоплення HSRP одразу завернуло всіх клієнтів у порожній RIB `CORE-1`.'
        }
      },
      stage3Hypotheses: {
        'rt94-hyp-1': {
          label: '`CORE-1` має `standby 20 preempt` із типовим `delay minimum 0` / `reload 0` без трекінгу північного напрямку, тож перехоплює Active HSRP на `t+1s` після завантаження — за `35s` до завершення збіжності OSPF і BGP.',
          feedback: 'Підтверджено хронологією syslog (`03:12:05` HSRP Active проти `03:12:40` BGP converged) і порожнім `show track`.'
        },
        'rt94-hyp-2': {
          label: 'Різниця пріоритетів HSRPv2 `110` проти `100` замала та затягує вибори.',
          feedback: 'Спростовано: вибори відбулися миттєво о `03:12:05`; збій трапився саме через ЗАНАДТО швидке перехоплення до готовності L3 RIB.'
        },
        'rt94-hyp-3': {
          label: 'HSRPv2 має вбудовану 35-секундну паузу після старту перед передачею пакетів.',
          feedback: 'Спростовано: HSRP почав приймати пакети о `03:12:05`, а дропи тривали до завершення BGP о `03:12:40`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt94-act-safe': {
            label: 'Налаштувати `standby 20 preempt delay minimum 90 reload 120` на `CORE-1` (із запасом понад `35s` збіжності OSPF + BGP після перезавантаження чи підняття лінка) ТА додати `standby 20 track 100 decrement 20`, відстежуючи північний аплінк і опорний BGP-маршрут, щоб ізольований `CORE-1` поступався роллю `CORE-2`.',
            feedback: 'Правильне детерміністичне рішення: `CORE-2` безперебійно тримає трафік протягом `120s`, поки `CORE-1` повністю відновлює OSPF/BGP FIB, а північний трекінг захищає від ізоляції аплінка.'
          },
          'rt94-act-no-preempt': {
            label: 'Повністю видалити `standby 20 preempt`, залишивши пріоритет `110` проти `100`.',
            feedback: 'Неповне рішення: прибирає втрати при перезавантаженні, але назавжди позбавляє детермінованого повернення шлюзу на `CORE-1` (і загрожує асиметрією щодо Root Bridge STP).'
          },
          'rt94-act-delay-5': {
            label: 'Встановити `standby 20 preempt delay minimum 5` (5 секунд).',
            feedback: 'Усе одно дає `30-секундну` чорну діру, оскільки BGP сходиться `~35 секунд`!'
          }
        },
        preconditions: [
          'Виміряйте найгірший час повної збіжності IGP + BGP RIB/FIB (`~35s`) і задавайте `delay reload` (`120s`) не менш ніж у 2–3 рази більшим.',
          'Переконайтеся, що на `CORE-2` теж увімкнено `standby 20 preempt`, щоб `CORE-2` перехопив Active, якщо пріоритет `CORE-1` впаде до `90 < 100`.'
        ],
        riskWarning: 'Ніколи не вмикайте `standby preempt` без ОБИДВОХ захистів — `delay minimum <sec> reload <sec>` (понад повну збіжність BGP + IGP) ТА північного `track`-декременту! Без них кожен ребут чи втрата аплінка ядра створює гарантовану чорну діру.'
      }
    },
    {
      title: 'Natychmiastowy preempt HSRPv2 (delay minimum 0) przejmuje bramę przed zbieżnością BGP/OSPF (35s blackhole)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 HSRPv2',
      stage1: {
        ticketSummary:
          'Po każdym restarcie `CORE-1` podczas aktualizacji IOS-XE użytkownicy w `VLAN 20` tracą łączność na pełne `35 sekund`, mimo że zapasowy `CORE-2` płynnie obsługiwał ruch jako brama Active HSRP.',
        reportedTopology:
          '`CORE-1` (`C9500`, `Vlan20` `standby 20 priority 110`, `standby 20 preempt`) i `CORE-2` (`standby 20 priority 100`) stanowią bramę `10.20.0.1` dla `VLAN 20` oraz utrzymują północny peering OSPF + korporacyjny BGP (`~35s` zbieżności po starcie).',
        initialConstraints:
          'Zachowaj `CORE-1` jako główną bramę w stanie ustalonym, gwarantując, że `CORE-1` NIGDY nie przejmie Active HSRP przed pełną zbieżnością OSPF/BGP na łączach północnych.'
      },
      stage2Probes: {
        'rt94-probe-hsrp-logs': {
          label: 'Porównaj czasy zmiany stanu `HSRP` ze zbieżnością `OSPF`/`BGP` w logach `CORE-1`',
          analysis:
            'Kluczowy dowód: przez domyślne `standby 20 preempt` z **`delay minimum 0` / `reload 0`** router `CORE-1` przejął VIP `10.20.0.1` w `1 sekundę` po wstaniu `Vlan20` — na `35 sekund` PRZED zakończeniem zbieżności OSPF i BGP w górę sieci, kierując ruch `VLAN 20` do pustej tablicy RIB!'
        },
        'rt94-probe-track-objs': {
          label: 'Sprawdź obecność obiektów `track` monitorujących północne uplinki/BGP w HSRP (`show track`)',
          analysis:
            'Potwierdzenie: brak zarówno `preempt delay reload`, jak i jakichkolwiek obiektów `track` sprawia, że `CORE-1` przejmuje Active HSRP nawet będąc całkowicie odciętym od rdzenia/BGP!'
        },
        'rt94-probe-stp-portfast': {
          label: 'Sprawdź stan przełączania Spanning Tree na trunkach `CORE-1` po restarcie',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): RSTP otworzył `Vlan20` w mniej niż 1 sekundę — 35-sekundowa przerwa wynikała wyłącznie z warstwy L3 czekającej na BGP/OSPF.'
        },
        'rt94-probe-arp-gratuitous': {
          label: 'Sprawdź obsługę Gratuitous ARP na przełącznikach dostępowych `C9300`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): GARP zadziałał natychmiast — dlatego przedwczesne przejęcie HSRP błyskawicznie przekierowało klientów do pustego RIB na `CORE-1`.'
        }
      },
      stage3Hypotheses: {
        'rt94-hyp-1': {
          label: '`CORE-1` używa `standby 20 preempt` z domyślnym `delay minimum 0` / `reload 0` i bez śledzenia uplinków północnych, więc przejmuje Active HSRP w `t+1s` po starcie — `35s` przed zakończeniem zbieżności OSPF i BGP.',
          feedback: 'Potwierdzone osią czasu syslog (`03:12:05` HSRP Active vs `03:12:40` BGP converged) oraz brakiem `show track`.'
        },
        'rt94-hyp-2': {
          label: 'Różnica priorytetów HSRPv2 `110` vs `100` jest zbyt mała i wydłuża elekcję.',
          feedback: 'Obalone: elekcja zaszła natychmiast o `03:12:05`; problem wynika właśnie ze ZBYT SZYBKIEGO przejęcia przed zapełnieniem RIB.'
        },
        'rt94-hyp-3': {
          label: 'HSRPv2 ma wbudowany 35-sekundowy czas wstrzymania po restarcie zanim zacznie przekazywać pakiety.',
          feedback: 'Obalone: HSRP zaczął przyjmować pakiety o `03:12:05`, a czarna dziura trwała do końca zbieżności BGP o `03:12:40`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt94-act-safe': {
            label: 'Skonfiguruj `standby 20 preempt delay minimum 90 reload 120` na `CORE-1` (zapewniając zapas ponad `35s` zbieżności OSPF + BGP po restarcie lub podniesieniu łącza) ORAZ dodaj `standby 20 track 100 decrement 20` śledzący północny uplink i kotwicę BGP, aby odizolowany `CORE-1` oddał rolę do `CORE-2`.',
            feedback: 'Poprawne rozwiązanie: `CORE-2` utrzymuje ruch bez przerw przez `120s`, gdy `CORE-1` odbudowuje pełny FIB OSPF/BGP, a śledzenie północnych łączy chroni przed izolacją bramy.'
          },
          'rt94-act-no-preempt': {
            label: 'Usuń całkowicie `standby 20 preempt`, pozostawiając priorytety `110` vs `100`.',
            feedback: 'Niepełna konfiguracja: zapobiega przerwie po restarcie, lecz trwale likwiduje deterministyczny powrót na główną bramę `CORE-1` (grożąc asymetrią względem Root STP).'
          },
          'rt94-act-delay-5': {
            label: 'Ustaw `standby 20 preempt delay minimum 5` (5 sekund).',
            feedback: 'Nadal wywoła `30-sekundowy` blackhole, ponieważ BGP potrzebuje `~35 sekund` na zbieżność!'
          }
        },
        preconditions: [
          'Zmierz najgorszy czas pełnej zbieżności IGP + BGP RIB/FIB (`~35s`) i ustaw `delay reload` (`120s`) na co najmniej 2–3-krotność tego czasu.',
          'Upewnij się, że `CORE-2` ma włączone `standby 20 preempt`, aby przejął rolę Active, gdy priorytet `CORE-1` spadnie do `90 < 100`.'
        ],
        riskWarning: 'Nigdy nie włączaj `standby preempt` bez OBU mechanizmów ochronnych — `delay minimum <sec> reload <sec>` (przekraczającego pełną zbieżność BGP + IGP) ORAZ dekrementu `track` dla ścieżek północnych! Bez nich każdy restart lub awaria uplinku rdzenia tworzy gwarantowany blackhole.'
      }
    }
  );

  // 95. rt-sim-sdwan-cedge-omp-bgp-loop
  reg(
    'rt-sim-sdwan-cedge-omp-bgp-loop',
    {
      title: 'Осциляція OMP <-> BGP на парі cEdge Catalyst SD-WAN через відсутність overlay-as і тегів',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst SD-WAN cEdge 17.12 OMP / BGP',
      stage1: {
        ticketSummary:
          'На майданчику з двома маршрутизаторами `SITE-40` сервісні корпоративні префікси (`10.40.0.0/16` і віддалені SD-WAN маршрути `10.80.0.0/16`) безперервно флапають між `cEdge-1`, `cEdge-2` і контролерами `vSmart` після будь-якої зміни TLOC або локального лінка.',
        reportedTopology:
          '`cEdge-1` і `cEdge-2` (`C8300-1N1S-6T` IOS-XE SD-WAN, `VPN 10`, `Site-ID 40`) взаємно редистрибують `OMP <-> BGP` (`AS 65210`) з L3-ядром кампусу `CORE-SW` (`AS 65200`). Параметр `overlay-as` і тегові фільтри `route-map` відсутні.',
        initialConstraints:
          'Зупиніть осциляцію `OMP <-> BGP` на обох маршрутизаторах cEdge без втрати active-active резервування SD-WAN у `SITE-40`.'
      },
      stage2Probes: {
        'rt95-probe-omp-bgp': {
          label: 'Перевірити `show sdwan omp routes`, `show ip bgp vpn vrf 10` і наявність `overlay-as` на `cEdge-1` та `cEdge-2`',
          analysis:
            'Високосигнальний доказ: `cEdge-1` редистрибував віддалений SD-WAN префікс `10.80.0.0/16` з `OMP` у сервісний `BGP` до `CORE-SW` (`AS 65200`), а той повернув його на `cEdge-2`. Через відсутність `overlay-as` і тегів та правило **eBGP (`AD 20`) < OMP (`AD 251`)** `cEdge-2` обирає eBGP-копію від `CORE-SW`, витісняє прямий OMP і впорскує `10.80.0.0/16` НАЗАД в `OMP`!'
        },
        'rt95-probe-omp-peers': {
          label: 'Перевірити стан OMP-пірингу з `vSmart` і збіг `Site-ID` на `cEdge-1` та `cEdge-2`',
          analysis:
            'Підтвердження: OMP-сесії з `vSmart` стабільні, `Site-ID 40` спільний — петля виникає суто в сервісній редистрибуції `VPN 10` `OMP <-> BGP`.'
        },
        'rt95-probe-bfd-tloc': {
          label: 'Перевірити затримку й втрати в BFD-тунелях SD-WAN TLOC',
          analysis:
            'Марна проба (+6 хв MTTR): транспортні BFD-тунелі чисті (0% втрат); флапи викликає лише зворотний звʼязок control plane.'
        },
        'rt95-probe-vrf-mtu': {
          label: 'Перевірити MTU інтерфейсу в сервісному `VRF 10` на `cEdge-1`',
          analysis:
            'Марна проба (+7 хв MTTR): MTU 1500 не повʼязане з петлею редистрибуції `OMP <-> BGP`.'
        }
      },
      stage3Hypotheses: {
        'rt95-hyp-1': {
          label: 'Взаємна редистрибуція `OMP <-> BGP` на двох cEdge не має захисту `overlay-as` (і фільтрації тегів), тому `cEdge-1` віддає OMP-маршрути через `CORE-SW` (`eBGP AD 20 < OMP AD 251`) на `cEdge-2`, який без кінця повертає їх назад в `OMP`.',
          feedback: 'Підтверджено через `show sdwan omp routes ... detail` (`origin-proto: bgp-external` на віддаленому `10.80.0.0/16`) та відсутній `overlay-as` у BGP `VRF 10`.'
        },
        'rt95-hyp-2': {
          label: '`cEdge-1` та `cEdge-2` потребують різних `Site-ID` (`40` і `41`), щоб зупинити петлі OMP.',
          feedback: 'Спростовано: два cEdge на ОДНОМУ сайті МУСЯТЬ мати однаковий `Site-ID 40` — саме однаковий `site-id` захищає від петель в overlay, а різні ID ламають топологію!'
        },
        'rt95-hyp-3': {
          label: 'Адміністративна дистанція OMP `251` вища за OSPF `110`, що ламає BGP.',
          feedback: 'Спростовано: `OMP AD 251` проти `eBGP AD 20` задумано спеціально, а захист від зациклення забезпечує саме `overlay-as` + тегові `route-map`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt95-act-safe': {
            label: 'Налаштувати однаковий SD-WAN `overlay-as <ASN>` (напр., `65500`) на ОБОХ `cEdge-1` та `cEdge-2` у `router bgp 65210 -> address-family ipv4 vrf 10` (щоб маршрути з OMP несли `65500` у сервісний BGP і автоматично відхилялися за `AS_PATH`, якщо повернуться від `CORE-SW`!) разом з узгодженими префікс/теговими `route-map` через шаблони vManage/SD-WAN Manager.',
            feedback: 'Правильне детерміністичне рішення: `overlay-as` додає спільний віртуальний ASN в `AS_PATH` експортованих з OMP маршрутів, завдяки чому `cEdge-1` і `cEdge-2` автоматично відкидають зациклені eBGP-копії без втрати active-active балансування!'
          },
          'rt95-act-split-site-id': {
            label: 'Змінити `system site-id` на `cEdge-2` з `40` на `41` у vManage.',
            feedback: 'Руйнує архітектуру сайту SD-WAN: змушує `cEdge-1` і `cEdge-2` будувати IPsec/BFD-тунелі ОДИН ДО ОДНОГО поверх WAN і погіршує петлі!'
          },
          'rt95-act-omp-ad-15': {
            label: 'Знизити адміністративну дистанцію `OMP` до `15` (`< eBGP AD 20`) на обох cEdge без `overlay-as`.',
            feedback: 'Ламає локальну маршрутизацію: `OMP AD 15` перекриватиме реальні локальні маршрути ядра `CORE-SW`, а експорт зациклених префіксів у `CORE-SW` усе одно залишиться.'
          }
        },
        preconditions: [
          'Оберіть `overlay-as` ASN (напр., `65500` із приватного діапазону RFC 6996), який не збігається з `CORE-SW` (`65200`) або cEdge (`65210`), і переконайтеся, що на `CORE-SW` вимкнено `allowas-in`.',
          'Вносьте зміни через Catalyst SD-WAN Manager (`vManage` Feature Template / Config Group), щоб централізований шаблон не перезаписав виправлення.'
        ],
        riskWarning: 'Ніколи не запускайте взаємну редистрибуцію `OMP <-> BGP` на двомаршрутизаторному SD-WAN сайті без `overlay-as` (та фільтрації `route-map`), розгорнутих атомарно через SD-WAN Manager — і НІКОЛИ не задавайте різні `Site-ID` двом cEdge на одному майданчику!'
      }
    },
    {
      title: 'Oscylacja OMP <-> BGP na parze cEdge Catalyst SD-WAN przez brak overlay-as i tagów',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst SD-WAN cEdge 17.12 OMP / BGP',
      stage1: {
        ticketSummary:
          'W dwurouterowym oddziale `SITE-40` firmowe prefiksy usługowe (`10.40.0.0/16` oraz zdalne trasy SD-WAN `10.80.0.0/16`) nieustannie flapują między `cEdge-1`, `cEdge-2` i kontrolerami `vSmart` po każdej zmianie TLOC lub łącza lokalnego.',
        reportedTopology:
          '`cEdge-1` i `cEdge-2` (`C8300-1N1S-6T` IOS-XE SD-WAN, `VPN 10`, `Site-ID 40`) prowadzą wzajemną redystrybucję `OMP <-> BGP` (`AS 65210`) z rdzeniem kampusu `CORE-SW` (`AS 65200`). Pominięto `overlay-as` oraz strażników tagów `route-map`.',
        initialConstraints:
          'Zatrzymaj oscylację `OMP <-> BGP` na obu routerach cEdge na stałe, zachowując redundancję active-active SD-WAN dla `SITE-40`.'
      },
      stage2Probes: {
        'rt95-probe-omp-bgp': {
          label: 'Sprawdź `show sdwan omp routes`, `show ip bgp vpn vrf 10` i konfigurację `overlay-as` na `cEdge-1` oraz `cEdge-2`',
          analysis:
            'Kluczowy dowód: `cEdge-1` zredystrybuował zdalny prefiks SD-WAN `10.80.0.0/16` z `OMP` do usługowego `BGP` w stronę `CORE-SW` (`AS 65200`), który rozesłał go z powrotem do `cEdge-2`. Przez brak `overlay-as` i regułę **eBGP (`AD 20`) < OMP (`AD 251`)** `cEdge-2` wybiera ścieżkę eBGP od `CORE-SW`, porzuca OMP i wstrzykuje `10.80.0.0/16` Z POWROTEM do `OMP`!'
        },
        'rt95-probe-omp-peers': {
          label: 'Zweryfikuj sesje OMP z `vSmart` i zgodność `Site-ID` na `cEdge-1` i `cEdge-2`',
          analysis:
            'Potwierdzenie: sesje OMP do `vSmart` działają stabilnie, `Site-ID 40` jest wspólny — pętla powstaje wyłącznie w usługowej redystrybucji `VPN 10` `OMP <-> BGP`.'
        },
        'rt95-probe-bfd-tloc': {
          label: 'Sprawdź opóźnienia i straty w tunelach SD-WAN BFD TLOC',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): tunele transportowe BFD są czyste (`0%` strat); flapy wynikają ze sprzężenia zwrotnego w płaszczyźnie sterowania.'
        },
        'rt95-probe-vrf-mtu': {
          label: 'Sprawdź MTU interfejsu w usługowym `VRF 10` na `cEdge-1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): MTU 1500 nie ma związku z pętlą redystrybucji `OMP <-> BGP`.'
        }
      },
      stage3Hypotheses: {
        'rt95-hyp-1': {
          label: 'Wzajemna redystrybucja `OMP <-> BGP` na parze cEdge nie posiada ochrony `overlay-as` (oraz filtrów tagów), więc `cEdge-1` wycieka trasy OMP przez `CORE-SW` (`eBGP AD 20 < OMP AD 251`) do `cEdge-2`, który nieprzerwanie wstrzykuje je z powrotem do `OMP`.',
          feedback: 'Potwierdzone przez `show sdwan omp routes ... detail` (`origin-proto: bgp-external` dla zdalnego `10.80.0.0/16`) i brak `overlay-as` w BGP `VRF 10`.'
        },
        'rt95-hyp-2': {
          label: '`cEdge-1` i `cEdge-2` wymagają różnych `Site-ID` (`40` i `41`), aby zapobiec pętlom OMP.',
          feedback: 'Obalone: dwa cEdge w JEDNYM oddziale MUSZĄ współdzielić ten sam `Site-ID 40` (OMP używa zgodnego `site-id` do blokowania pętli); zmiana `Site-ID` niszczy topologię!'
        },
        'rt95-hyp-3': {
          label: 'Dystans administracyjny OMP `251` jest wyższy niż OSPF `110`, co uszkadza BGP.',
          feedback: 'Obalone: `OMP AD 251` vs `eBGP AD 20` jest celowe, a przed pętlą zwrotną chroni właśnie `overlay-as` i tagujące `route-map`.'
        }
      },
      stage4Remediation: {
        actions: {
          'rt95-act-safe': {
            label: 'Skonfiguruj spójny SD-WAN `overlay-as <ASN>` (np. `65500`) na OBU `cEdge-1` i `cEdge-2` w `router bgp 65210 -> address-family ipv4 vrf 10` (dodając `65500` do `AS_PATH` tras z OMP, aby `cEdge-2` odrzucał je natywnie po powrocie z `CORE-SW`!) wraz z precyzyjnymi `route-map` (`OMP <-> BGP`) wdrażanymi przez szablony vManage/SD-WAN Manager.',
            feedback: 'Poprawne rozwiązanie: `overlay-as` osadza współdzielony wirtualny ASN na prefiksach eksportowanych z OMP, dzięki czemu `cEdge-1` i `cEdge-2` automatycznie odrzucają zapętlone kopie eBGP przy zachowaniu pracy active-active!'
          },
          'rt95-act-split-site-id': {
            label: 'Zmień `system site-id` na `cEdge-2` z `40` na `41` w vManage.',
            feedback: 'Niszczy semantykę lokalizacji SD-WAN: wymusza zestawienie tuneli IPsec/BFD MIĘDZY `cEdge-1` i `cEdge-2` przez WAN oraz pogłębia pętle!'
          },
          'rt95-act-omp-ad-15': {
            label: 'Obniż dystans administracyjny `OMP` do `15` (`< eBGP AD 20`) na obu cEdge bez `overlay-as`.',
            feedback: 'Psuje lokalne trasowanie: `OMP AD 15` nadpisze prawdziwe lokalne trasy z `CORE-SW`, a wyciek do `CORE-SW` nadal pozostanie aktywny.'
          }
        },
        preconditions: [
          'Wybierz `overlay-as` ASN (np. `65500` z prywatnej puli RFC 6996), który nie koliduje z `CORE-SW` (`65200`) ani cEdge (`65210`), i upewnij się, że `CORE-SW` ma wyłączone `allowas-in`.',
          'Wprowadzaj zmiany przez Catalyst SD-WAN Manager (`vManage` Feature Template / Config Group), aby centralny szablon nie nadpisał poprawki.'
        ],
        riskWarning: 'Nigdy nie wdrażaj wzajemnej redystrybucji `OMP <-> BGP` w oddziale z dwoma cEdge bez `overlay-as` (oraz filtracji `route-map`) rozłożonych atomowo przez SD-WAN Manager — i NIGDY nie przypisuj różnych `Site-ID` dwóm cEdge w tej samej lokalizacji!'
      }
    }
  );
})();
