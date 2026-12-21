// Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module J Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic (NO regCat).
// Preserves all CLI commands, protocol names, RFCs, IP addresses, and acronyms in English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });

  const ensureVendor = (lang, vendorId) => {
    const l = (root[lang] ??= { vendors: {}, roadmap: null });
    const v = (l.vendors ??= {});
    const vd = (v[vendorId] ??= { categories: {}, subcategories: {}, topics: {} });
    vd.categories ??= {};
    vd.subcategories ??= {};
    vd.topics ??= {};
    return vd;
  };

  ensureVendor('uk', 'cisco');
  ensureVendor('pl', 'cisco');

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regSub(
    'cisco',
    'evpn-ops-troubleshooting',
    {
      name: 'Поглиблена діагностика EVPN та експлуатація однієї фабрики',
      summary:
        'Доказова 17-рівнева ізоляція збоїв EVPN, розбір несправностей NVE/VNI/IMET/Type-2/Type-5, тихі хости та аномалії suppress-arp, MTU VXLAN і дефектні шляхи Spine ECMP, збої межі NGFW/бондингу серверів, brownfield-переходи в одній фабриці та операційні базові рівні NX-OS 10.4(x).'
    },
    {
      name: 'Zaawansowana diagnostyka EVPN i operacje pojedynczej fabryki',
      summary:
        'Oparta na dowodach 17-warstwowa izolacja awarii EVPN, analiza usterek NVE/VNI/IMET/Type-2/Type-5, ciche hosty i anomalie suppress-arp, MTU VXLAN oraz wadliwe ścieżki Spine ECMP, błędy styku NGFW/bondingu serwerów, migracje brownfield w jednej fabryce i bazowe procedury NX-OS 10.4(x).'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-ts-17layer-decision-tree
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-17layer-decision-tree',
    {
      title: 'Доказове 17-рівневе дерево рішень EVPN: системна ізоляція збоїв без сліпих перезапусків',
      designBrief:
        'Застосовуйте дисципліновану 17-рівневу методику ізоляції збоїв EVPN від фізичної оптики до L2RIB, ARP, FIB, міжмережевого екрана, серверного бондингу та прикладного рівня без сліпих перезапусків процесів і хибних доказів однією командою.',
      overview:
        'Складні аварії VXLAN BGP EVPN рідко піддаються вгадуванню. Інженери рівня Senior і Principal ізолюють збої за **доказовим 17-рівневим деревом рішень**: (1) Фізика/оптика/DOM, (2) LACP/vPC, (3) крайовий VLAN/STP, (4) клієнтський VRF/SVI/Anycast GW, (5) Underlay P2P і досяжність `/32`, (6) VTEP loopback і `source-interface` NVE, (7) піри NVE та ініціалізація VNI, (8) MP-BGP EVPN `AFI 25 / SAFI 70`, (9) імпорт/експорт RT і фільтрація, (10) синхронізація L2RIB (`l2route`), (11) таблиця MAC, (12) кеш ARP/`suppress-arp`, (13) апаратний FIB/суміжність, (14) межа Border, (15) stateful NGFW/SLB, (16) бондинг/VLAN/offload сервера і (17) поведінка L4/L7 застосунку. Два головні правила: **НІКОЛИ не перезапускайте BGP чи `nve1` першими** та **НІКОЛИ не вважайте одну зелену команду** доказом наскрізного пересилання.',
      keyConcepts: [
        {
          term: 'Рівні 1–4: Доступ хостів і локальна межа Leaf',
          detail: 'Перед звинуваченням BGP EVPN перевірте DOM/CRC трансиверів (`show interface counters errors`), стан LACP/vPC (`show port-channel summary`, `show vpc`), активність VLAN (`show vlan id <id>`) та піднятий стан SVI/Anycast Gateway (`show ip interface brief vrf <name>`).'
        },
        {
          term: 'Рівні 5–13: Underlay, Overlay Control Plane та апаратний FIB',
          detail: 'Перевірте досяжність `/32` VTEP через Spine ECMP, ініціалізацію `interface nve1` та `show nve vni`, Extended Communities MP-BGP `AFI 25 / SAFI 70`, імпорт RT у VRF/EVI, передачу `show l2route evpn` у `show mac address-table` / `show ip arp` та програмування ASIC FIB (`show forwarding route`).'
        },
        {
          term: 'Рівні 14–17: Зовнішній Border, NGFW, сервер і застосунок',
          detail: 'Понад 35% «збоїв EVPN» виникають поза overlay: відсутній експорт Type-5 на Border Leaf, асиметричні скидання stateful NGFW, пропущений VLAN на транку ESXi/Linux, помилки VXLAN/TSO offload мережевої карти або ліміти ОС/TLS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому сліпі перезапуски знищують докази першопричини',
          detail: 'Команди `restart bgp`, `clear bgp *` чи `shut`/`no shut` на `interface nve1` стирають перехідні лічильники L2RIB, стан Adj-RIB-In і таблиці пірів NVE, перетворюючи детерміновану помилку RT/MTU/ASIC на невідтворюваний збій, що повернеться за 48 годин.'
        },
        {
          title: 'Пастки хибнопозитивних перевірок однією командою',
          detail: 'Underlay `ping` шле 64-байтні пакети через один хеш-бакет ECMP і не бачить NVE/BGP/MTU; `BGP Established` доводить лише TCP 179 і обмін OPEN, а не імпорт RT, синхронізацію L2RIB чи запис у суміжність ASIC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Зберіть `show tech-support` або точкові read-only виводи на вихідному Leaf, цільовому Leaf і Border Leaf до будь-яких змін конфігурації. Ніколи не скидайте `nve1` чи всіх пірів BGP на живому Leaf під час розслідування збою одного тенанта чи VNI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Якщо ізоляція вимагає правки політики (наприклад, імпорту RT чи MTU SVI), спершу зніміть `checkpoint pre-triage` на цільовому Leaf і обмежте зону впливу лише проблемним VRF/VNI, щоб `rollback running-config checkpoint pre-triage` миттєво повернув вихідний стан.'
        }
      ],
      cliTitles: [
        'Збір read-only доказів рівнів 1–8 (Доступ, Underlay, NVE, BGP) (Simulated evidence)',
        'Ланцюг доказів overlay рівнів 9–13 від RIB до ASIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): кожен рівень від L1 (`0` помилок CRC/входу) до L13 (`show forwarding ipv4 route` із розвʼязаною суміжністю VTEP RMAC) дає несуперечливі докази перед початком виправлення.',
      comparisonTable: {
        title: '17-рівнева карта ізоляції збоїв EVPN (Згруповані контрольні точки)',
        headers: ['Діапазон рівнів', 'Основні підсистеми', 'Авторитетна перевірка NX-OS', 'Типова хибна оцінка для відхилення'],
        rows: [
          ['L1–L4 (Крайовий доступ)', 'Оптика, LACP/vPC, VLAN, SVI', '`show interface counters errors`, `show vpc`', 'Лінк UP вважається чистим попри CRC/блокування LACP'],
          ['L5–L7 (Underlay і NVE)', 'P2P IGP/BGP, Loopback1, піри/VNI NVE', '`show ip route <vtep>`, `show nve vni`', '64B `ping` між Loopback доводить MTU або роботу NVE'],
          ['L8–L10 (EVPN Control)', 'BGP AFI 25/SAFI 70, RT, L2RIB', '`show bgp l2vpn evpn`, `show l2route evpn`', '`BGP Established` доводить імпорт RT або синхронізацію L2RIB'],
          ['L11–L13 (Таблиці й ASIC)', 'MAC, ARP, VRF RIB, апаратний FIB', '`show mac address-table`, `show forwarding`', 'Наявність у control-plane RIB доводить запис у ASIC'],
          ['L14–L17 (Зовнішня межа/Хост)', 'Border, NGFW, серверний NIC, застосунок', '`show ip route vrf`, `ethtool`/логи FW', 'Чистий тест Leaf-to-Leaf доводить роботу NGFW/сервісу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Черговий інженер багаторазово перезапускав `bgp` і пересмикував `nve1` під час часткової аварії без усунення втрат пакетів',
          causes: [
            'Пропуск перевірок L1–L4 та L5–L7 приховав дефектну оптику аплінку Spine, що губила 1500B пакети VXLAN на одному бакеті ECMP.',
            'Перезапуск BGP знищив тимчасові докази послідовностей L2RIB і NVE та викликав шторм оновлень MAC/маршрутів по всій фабриці.'
          ],
          resolution: [
            'Негайно припиніть перезапуски; виконайте read-only прохід L1–L13 на обох Leaf.',
            'Зіставте `show interface counters errors` на аплінках Spine та запустіть `ping <remote-vtep> df-bit packet-size 9188` для виявлення реального рівня збою.'
          ]
        },
        {
          symptom: 'Усі дашборди EVPN показують BGP `Established` і `nve1` `UP`, але VM у Tenant-A не бачать зовнішніх підмереж',
          causes: [
            'Валідація однією командою проігнорувала рівень 9 (невідповідність імпорту RT) та рівні 14–15 (Border Leaf / асиметрія stateful NGFW).',
            'Маршрути Type-5 присутні в глобальній таблиці BGP EVPN (`show bgp l2vpn evpn`), але не імпортуються в RIB VRF `TENANT-A`.'
          ],
          resolution: [
            'Послідовно перевірте рівні 9–15: `show ip route vrf TENANT-A` на Compute Leaf і Border Leaf, а також логи сесій NGFW.',
            'Підтвердьте симетрію `route-target import/export` і зворотних маршрутів екрана перед правкою overlay.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання 17-рівневого сценарію збору доказів EVPN',
        objectives: [
          'Провести неруйнівну read-only діагностику рівнів 1–13 на Leaf Nexus 9000',
          'Визначити точний збійний рівень у багатосимптомній аварії без перезапуску BGP чи NVE'
        ],
        steps: [
          'Зберіть стан L1–L4 (`counters errors`, `vpc`, `vlan`, `ip interface`) на обох Leaf.',
          'Зберіть стан L5–L13 (`ip route <vtep>`, `nve peers/vni`, `bgp l2vpn evpn`, `l2route`, `mac`, `arp`, `forwarding`).',
          'Зафіксуйте точку першого розриву ланцюга (наприклад, є в BGP EVPN, відсутнє в VRF RIB) і перевірте межі L14–L17.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому інженер ніколи не повинен перезапускати BGP або скидати інтерфейс nve1 як перший крок діагностики у фабриці EVPN?',
          a: 'B1-B2: Перезапуск знищує живі підказки та створює ширший збій для здорових тенантів, не вирішуючи реальної причини. Деталі Senior: Очищення BGP чи вимкнення `nve1` стирає тимчасові номери послідовностей L2RIB, лічильники блокування duplicate-MAC і стан Adj-RIB-In, одночасно запускаючи шторм відкликання й повторного анонсу Type-2/Type-3/Type-5 у всіх здорових VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому статус BGP EVPN Established не гарантує звʼязності між віртуальними машинами?',
          a: 'B1-B2: Established означає лише те, що комутатори обмінюються BGP, а не те, що маршрути імпортовано в апаратну памʼять і пакети проходять за MTU. Деталі Senior: `Established` підтверджує тільки TCP 179 і узгодження AFI 25 / SAFI 70. Трафік усе одно падатиме при зрізанні Extended Communities, незбігу RT на імпорті, недосяжному `/32` next-hop VTEP, відсутності `ip forward` на L3VNI SVI чи втратах jumbo-кадрів на Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як у 17-рівневому дереві рішень EVPN відрізнити внутрішню несправність NX-OS (рівні 10–13) від збою NGFW або сервера (рівні 15–16)?',
          a: 'B1-B2: Потрібно перевірити, чи апаратна таблиця пересилання Nexus вже містить правильні MAC, ARP і next-hop до виходу трафіку з комутатора. Деталі Senior: Якщо `show bgp l2vpn evpn`, `show l2route evpn`, `show ip route vrf` і `show forwarding ipv4 route` узгоджені на обох Leaf, а лічильники портів зростають без помилок, фабрика пересилає чисто — далі перевіряйте таблиці станів NGFW та бондинг/VLAN/offload сервера.',
          difficulty: 'Senior'
        },
        {
          q: 'Який саме артефакт доказів підтверджує, що Leaf Nexus 9000 Cloud Scale справді може інкапсулювати й пересилати трафік до віддаленої VM?',
          a: 'B1-B2: Лише запис в апаратній таблиці пересилання з дійсним віддаленим VTEP і Router MAC доводить готовність data plane. Деталі Principal: Запису в control-plane RIB (`show ip route vrf`) замало без RMAC чи суміжності ECMP у памʼяті ASIC; підтвердження `show forwarding ipv4 route <dst> vrf <tenant>`, наявності RMAC у `show nve peers` та jumbo `df-bit` тесту через underlay доводить реальну працездатність.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Oparte na dowodach 17-warstwowe drzewo decyzyjne EVPN: systematyczna izolacja awarii bez ślepych restartów',
      designBrief:
        'Zastosuj zdyscyplinowaną 17-warstwową metodologię izolacji awarii EVPN od optyki fizycznej przez L2RIB, ARP, FIB, firewall, bonding serwerów i warstwę aplikacji bez ślepych restartów procesów ani fałszywych dowodów jednym poleceniem.',
      overview:
        'Złożone awarie VXLAN BGP EVPN rzadko poddają się zgadywaniu. Inżynierowie Senior i Principal izolują usterki za pomocą **opartego na dowodach 17-warstwowego drzewa decyzyjnego**: (1) Fizyka/optyka/DOM, (2) LACP/vPC, (3) brzegowy VLAN/STP, (4) kliencki VRF/SVI/Anycast GW, (5) Underlay P2P i osiągalność `/32`, (6) loopback VTEP i `source-interface` NVE, (7) peery NVE oraz instancjacja VNI, (8) MP-BGP EVPN `AFI 25 / SAFI 70`, (9) import/eksport RT i filtrowanie, (10) synchronizacja L2RIB (`l2route`), (11) tablica MAC, (12) pamięć ARP/`suppress-arp`, (13) sprzętowy FIB/sąsiedztwo, (14) brzeg Border, (15) stanowy NGFW/SLB, (16) bonding/VLAN/offload serwera oraz (17) zachowanie aplikacji L4/L7. Dwie żelazne zasady: **NIGDY nie restartuj BGP ani `nve1` jako pierwszego kroku** i **NIGDY nie traktuj jednego zielonego polecenia** jako dowodu pełnego przekazywania.',
      keyConcepts: [
        {
          term: 'Warstwy 1–4: Dostęp hostów i lokalny brzeg Leaf',
          detail: 'Zanim obwinisz BGP EVPN, sprawdź DOM/CRC wkładek (`show interface counters errors`), stan LACP/vPC (`show port-channel summary`, `show vpc`), aktywność VLAN (`show vlan id <id>`) oraz stan `UP` bramy SVI/Anycast Gateway (`show ip interface brief vrf <name>`).'
        },
        {
          term: 'Warstwy 5–13: Underlay, Overlay Control Plane i sprzętowy FIB',
          detail: 'Zweryfikuj osiągalność `/32` VTEP przez Spine ECMP, inicjalizację `interface nve1` i `show nve vni`, Extended Communities MP-BGP `AFI 25 / SAFI 70`, import RT do VRF/EVI, propagację `show l2route evpn` do `show mac address-table` / `show ip arp` oraz programowanie ASIC FIB (`show forwarding route`).'
        },
        {
          term: 'Warstwy 14–17: Zewnętrzny Border, NGFW, serwer i aplikacja',
          detail: 'Ponad 35% „awarii EVPN” występuje poza overlayem: brakujący eksport Type-5 na Border Leaf, asymetryczne zrzuty stanowego NGFW, pominięty VLAN na trunku ESXi/Linux, błędy odciążenia VXLAN/TSO karty NIC albo limity OS/TLS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego ślepe restarty niszczą dowody przyczyny źródłowej',
          detail: 'Wykonanie `restart bgp`, `clear bgp *` lub `shut`/`no shut` na `interface nve1` kasuje ulotne liczniki sekwencji L2RIB, stan Adj-RIB-In oraz tablice peerów NVE, często zamieniając deterministyczny błąd RT/MTU/ASIC w niepowtarzalną usterkę wracającą po 48 godzinach.'
        },
        {
          title: 'Pułapki fałszywie pozytywnych testów jednym poleceniem',
          detail: 'Underlay `ping` wysyła 64-bajtowe pakiety przez jeden koszyk hasza ECMP i pomija NVE/BGP/MTU; `BGP Established` dowodzi wyłącznie TCP 179 i wymiany OPEN, a nie importu RT, synchronizacji L2RIB czy wpisu sąsiedztwa w ASIC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Zbierz `show tech-support` lub celowane odczyty read-only na źródłowym Leaf, docelowym Leaf oraz Border Leaf przed jakąkolwiek zmianą konfiguracji. Nigdy nie restartuj `nve1` ani wszystkich sesji BGP na żywym Leaf podczas analizy problemu pojedynczego najemcy lub VNI.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Gdy izolacja wymaga modyfikacji polityki (np. importu RT lub MTU SVI), najpierw wykonaj `checkpoint pre-triage` na docelowym Leaf i ogranicz zasięg wyłącznie do uszkodzonego VRF/VNI, aby `rollback running-config checkpoint pre-triage` błyskawicznie przywrócił stan wyjściowy.'
        }
      ],
      cliTitles: [
        'Zbieranie dowodów read-only warstw 1–8 (Dostęp, Underlay, NVE, BGP) (Simulated evidence)',
        'Łańcuch dowodów overlay warstw 9–13 od RIB do ASIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): każda warstwa od L1 (`0` błędów CRC/wejścia) do L13 (`show forwarding ipv4 route` z rozwiązanym sąsiedztwem VTEP RMAC) dostarcza spójnych dowodów przed rozpoczęciem naprawy.',
      comparisonTable: {
        title: '17-warstwowa mapa izolacji awarii EVPN (Zgrupowane punkty kontrolne)',
        headers: ['Zakres warstw', 'Główne podsystemy', 'Autorytatywna weryfikacja NX-OS', 'Typowy fałszywy trop do odrzucenia'],
        rows: [
          ['L1–L4 (Brzeg dostępu)', 'Optyka, LACP/vPC, VLAN, SVI', '`show interface counters errors`, `show vpc`', 'Link UP uznany za czysty mimo CRC/blokady LACP'],
          ['L5–L7 (Underlay i NVE)', 'P2P IGP/BGP, Loopback1, peery/VNI NVE', '`show ip route <vtep>`, `show nve vni`', '64B `ping` między Loopback dowodzi MTU lub NVE'],
          ['L8–L10 (EVPN Control)', 'BGP AFI 25/SAFI 70, RT, L2RIB', '`show bgp l2vpn evpn`, `show l2route evpn`', '`BGP Established` dowodzi importu RT lub L2RIB'],
          ['L11–L13 (Tablice i ASIC)', 'MAC, ARP, VRF RIB, sprzętowy FIB', '`show mac address-table`, `show forwarding`', 'Wpis w control-plane RIB dowodzi istnienia sąsiedztwa ASIC'],
          ['L14–L17 (Zewnętrze/Host)', 'Border, NGFW, NIC serwera, aplikacja', '`show ip route vrf`, `ethtool`/logi FW', 'Czysty test Leaf-to-Leaf dowodzi działania NGFW/usługi']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier dyżurny wielokrotnie restartował `bgp` i przełączał `nve1` podczas częściowej awarii bez usunięcia utraty pakietów',
          causes: [
            'Pominięcie warstw L1–L4 i L5–L7 ukryło uszkodzoną wkładkę optyczną uplinku Spine zrzucającą 1500B pakiety VXLAN na jednym koszyku ECMP.',
            'Restart BGP wyczyścił ulotne dowody sekwencji L2RIB i NVE oraz wywołał burzę aktualizacji MAC/tras w całej fabryce.'
          ],
          resolution: [
            'Natychmiast wstrzymaj restarty; przeprowadź odczyt read-only warstw L1–L13 na obu przełącznikach Leaf.',
            'Skoreluj `show interface counters errors` na uplinkach Spine i uruchom `ping <remote-vtep> df-bit packet-size 9188`, aby wskazać właściwą warstwę usterki.'
          ]
        },
        {
          symptom: 'Wszystkie panele monitoringu EVPN pokazują BGP `Established` oraz `nve1` `UP`, ale VM w Tenant-A nie osiągają podsieci zewnętrznych',
          causes: [
            'Walidacja pojedynczym poleceniem pominęła warstwę 9 (niezgodność importu RT) oraz warstwy 14–15 (Border Leaf / asymetria stanowego NGFW).',
            'Trasy Type-5 widnieją w globalnej tablicy BGP EVPN (`show bgp l2vpn evpn`), ale nie trafiają do RIB VRF `TENANT-A`.'
          ],
          resolution: [
            'Sprawdź kolejno warstwy 9–15: `show ip route vrf TENANT-A` na Compute Leaf i Border Leaf oraz logi sesji firewalla.',
            'Potwierdź symetrię `route-target import/export` oraz tras powrotnych NGFW przed zmianą konfiguracji overlay.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Realizacja 17-warstwowego scenariusza zbierania dowodów EVPN',
        objectives: [
          'Przeprowadzić bezinwazyjną diagnostykę read-only warstw 1–13 na przełączniku Leaf Nexus 9000',
          'Wskazać dokładną uszkodzoną warstwę w wieloobjawowej awarii bez restartu BGP lub NVE'
        ],
        steps: [
          'Zbierz stan L1–L4 (`counters errors`, `vpc`, `vlan`, `ip interface`) na źródłowym i docelowym Leaf.',
          'Zbierz stan L5–L13 (`ip route <vtep>`, `nve peers/vni`, `bgp l2vpn evpn`, `l2route`, `mac`, `arp`, `forwarding`).',
          'Wyznacz punkt pierwszego rozejścia łańcucha dowodów (np. jest w BGP EVPN, brak w VRF RIB) i zweryfikuj granice L14–L17.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego inżynier nigdy nie powinien restartować BGP ani przeładowywać interfejsu nve1 jako pierwszego kroku w fabryce EVPN?',
          a: 'B1-B2: Restart kasuje żywe wskazówki i powoduje szerszą przerwę dla zdrowych najemców, nie usuwając prawdziwej przyczyny. Szczegóły Senior: Czyszczenie BGP lub wyłączenie `nve1` usuwa ulotne numery sekwencji L2RIB, liczniki zamrożenia duplicate-MAC i stan Adj-RIB-In, wywołując jednocześnie burzę wycofań i ponownych rozgłoszeń Type-2/Type-3/Type-5 w zdrowych VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego stan BGP EVPN Established nie gwarantuje łączności między maszynami wirtualnymi?',
          a: 'B1-B2: Established oznacza jedynie, że przełączniki rozmawiają przez BGP, a nie że trasy zostały zaimportowane do sprzętu lub mieszczą się w MTU. Szczegóły Senior: `Established` potwierdza tylko TCP 179 i negocjację AFI 25 / SAFI 70. Ruch nadal zawodzi przy obciętych Extended Communities, niezgodnych RT importu, nieosiągalnym next-hopie `/32` VTEP, braku `ip forward` na L3VNI SVI czy stratach ramek jumbo na Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak w 17-warstwowym drzewie decyzyjnym EVPN odróżnić wewnętrzną usterkę NX-OS (warstwy 10–13) od błędu NGFW lub serwera (warstwy 15–16)?',
          a: 'B1-B2: Sprawdzasz, czy sprzętowa tablica przekazywania Nexus ma już poprawne wpisy MAC, ARP i next-hop zanim pakiet opuści przełącznik. Szczegóły Senior: Gdy `show bgp l2vpn evpn`, `show l2route evpn`, `show ip route vrf` i `show forwarding ipv4 route` są spójne na obu Leaf, a liczniki portów rosną czysto, fabryka działa poprawnie — kolejno badaj tablice sesji NGFW oraz bonding/VLAN/offload serwera.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki pojedynczy artefakt dowodowy potwierdza, że Leaf Nexus 9000 Cloud Scale może faktycznie enkapsulować i przekazywać ruch do zdalnej VM?',
          a: 'B1-B2: Dopiero wpis w sprzętowej tablicy przekazywania wskazujący poprawny zdalny VTEP i Router MAC dowodzi gotowości data plane. Szczegóły Principal: Sama obecność w control-plane RIB (`show ip route vrf`) nie wystarcza bez RMAC czy sąsiedztwa ECMP w pamięci ASIC; sprawdzenie `show forwarding ipv4 route <dst> vrf <tenant>`, obecności RMAC w `show nve peers` i testu `df-bit` jumbo przez underlay potwierdza realne przekazywanie.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 2. evpn5d2b-ts-underlay-up-nve-down
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-underlay-up-nve-down',
    {
      title: 'Underlay доступний, але NVE Oper-Down: ізоляція Source-Interface, Loopback, Feature та Multicast/IR',
      designBrief:
        'Діагностуйте ситуації, коли ping в underlay між Leaf проходить, але інтерфейс nve1 залишається в стані oper-down або VNI не піднімаються через відсутній source-interface, неанонсований loopback VTEP, вимкнені feature або збій BUM-транспорту.',
      overview:
        'Типова пастка при введенні в експлуатацію чи після робіт: інженер виконує `ping 10.10.0.12 source loopback0` в underlay і вважає VXLAN-транспорт здоровим, тоді як `show interface nve1` показує `admin-state: up, oper-state: down` або всі VNI лишаються `Down`. У NX-OS `nve1` — логічний тунельний інтерфейс, готовність якого залежить від **обовʼязкових прапорців feature**, **живого `/32` `source-interface` loopback** (`loopback1` у схемі з двома loopback), `host-reachability protocol bgp` та (для multicast BUM) справної ініціалізації PIM/RP.',
      keyConcepts: [
        {
          term: 'Життєздатність Source-Interface NVE (`loopback1`)',
          detail: 'Якщо `source-interface loopback1` відсутній під `interface nve1`, вимкнений (`shutdown`), не має IPv4 `/32` або не анонсується в `ip ospf`/`router isis`/BGP, то `nve1` або лишається в `oper-down`, або створює односторонній blackhole.'
        },
        {
          term: 'Обовʼязковий ланцюжок feature NX-OS для NVE',
          detail: 'NX-OS потребує `feature nv overlay`, `feature vn-segment-vlan-based`, `nv overlay evpn` і `feature bgp` (та `feature interface-vlan` для IRB). Відсутність `nv overlay evpn` дозволяє створити `interface nve1`, але ламає привʼязку `host-reachability protocol bgp`.'
        },
        {
          term: 'Готовність вторинного Loopback vPC (`ip address x.x.x.x/32 secondary`)',
          detail: 'На парі vPC VTEP `loopback1` несе унікальний primary `/32` і спільний Anycast VTEP secondary `/32`. Якщо secondary `/32` пропущено на одному вузлі чи не анонсовано в underlay, `nve1` не синхронізується або розщеплює трафік.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому ping з Loopback0 вводить операторів в оману',
          detail: 'Перевірка `ping` із `loopback0` (Router-ID) тестує лише досяжність BGP-пірингу. Якщо `loopback1` (джерело VTEP NVE) забули додати в OSPF `ip router ospf` чи BGP `network`, `loopback0` працює бездоганно, а VXLAN на `nve1` падає.'
        },
        {
          title: 'Таймери Hold-Down і Delay-Restore на NVE',
          detail: 'Після перезавантаження Leaf таймер `source-interface hold-down-time` (типово 180 секунд) навмисно тримає `nve1` у стані down до стабілізації underlay IGP/BGP та vPC peer-link. Помилкове сприйняття активного hold-down як бага провокує передчасні правки.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змінюйте `source-interface loopbackX` на живому NVE з активними VNI без попереднього дренажу Leaf: NX-OS покладе `nve1` або відхилить зміну при `no shut`, миттєво обірвавши всі тунелі VXLAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть `checkpoint pre-nve-fix` перед виправленням `loopback1` чи `nve1`. Якщо додавання анонсу в underlay або зміна `source-interface` спричиняють небажане коливання пірів, виконайте `rollback running-config checkpoint pre-nve-fix`.'
        }
      ],
      cliTitles: [
        'Діагностика NVE Oper-Down, таймера Hold-Down і стану Source-Interface (Simulated evidence)',
        'Шаблон відновлення: Dual-IP Loopback1 і привʼязка NVE1 на vPC Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` показує `State: Up`, `Source-Interface: loopback1 (primary: 10.10.1.11, secondary: 10.10.1.100, status: Up)`, `Hold-Down Time: 0` і `Encap: VXLAN` із `Host-Reachability: BGP`.',
      comparisonTable: {
        title: 'Чому NVE1 лишається Down попри успішний Underlay Ping із Loopback0',
        headers: ['Спостережуваний симптом у `show nve interface`', 'Першопричина', 'Найшвидший авторитетний доказ', 'Детерміноване виправлення'],
        rows: [
          ['`Source-Interface: None` або `Down`', 'Немає `source-interface loopback1` або `loopback1` shut/без IP', '`show running-config interface nve1` і `show ip int lo1`', 'Задайте `/32` IP на `loopback1`, `no shut`, привʼяжіть `source-interface loopback1`'],
          ['`Hold-Down Time` > 0 залишилось', 'Після перезавантаження ще триває `source-interface hold-down-time`', '`show nve interface nve 1 detail`', 'Дочекайтеся завершення таймера після збіжності underlay і vPC'],
          ['`nve1` Up локально, нуль пірів/VNI Up', '`loopback1` не анонсовано в OSPF/IS-IS/BGP underlay', '`show ip route 10.10.1.11` із віддаленого Leaf', 'Увімкніть IGP/BGP анонс на `loopback1`'],
          ['Multicast VNI лишаються `Down` на `nve1`', 'Немає `feature pim` / `ip pim sparse-mode` на `loopback1` чи аплінках', '`show ip pim interface` і `show ip mroute`', 'Увімкніть `ip pim sparse-mode` на `loopback1` і всіх P2P аплінках']
        ]
      },
      troubleshooting: [
        {
          symptom: '`ping 10.10.0.12 source loopback0` проходить через Spine, але `show interface nve1` показує `line protocol is down`',
          causes: [
            '`interface nve1` створено без `source-interface loopback1`, або `loopback1` перебуває в `shutdown`.',
            'Відсутній `feature vn-segment-vlan-based` чи `nv overlay evpn` блокує підняття NVE.'
          ],
          resolution: [
            'Перевірте `show nve interface nve 1 detail` і `show ip interface loopback1` щодо привʼязки `source-interface` та статусу `/32` IP.',
            'Налаштуйте `loopback1` `/32` + `no shut`, переконайтеся в активності `feature nv overlay` і `nv overlay evpn` та дочекайтеся `State: Up`.'
          ]
        },
        {
          symptom: 'На Leaf-1 `nve1` у стані `Up` і `loopback0` доступний усюди, але віддалені Leaf не піднімають пірів NVE чи гублять інкапсульовані кадри',
          causes: [
            '`loopback1` `/32` (primary або вторинний vPC Anycast IP) виключено з анонсу OSPF/IS-IS/eBGP underlay.',
            'PIM sparse-mode помилково налаштовано на `loopback0` замість `loopback1`, що ламає дерева multicast VNI.'
          ],
          resolution: [
            'Перевірте `show ip route 10.10.1.11` та `10.10.1.100` зі Spine і віддаленого Leaf — маршрути `/32` мають вести через усі Spine.',
            'Додайте `ip router ospf ...` (або BGP network) і `ip pim sparse-mode` безпосередньо під `interface loopback1`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція операційного Down-стану NVE за справного Loopback0 Ping',
        objectives: [
          'Відрізнити досяжність `loopback0` (BGP control plane) від готовності `loopback1` (NVE VTEP)',
          'Перевірити таймери hold-down NVE, увімкнення PIM та анонс вторинного `/32` vPC VTEP'
        ],
        steps: [
          'Виконайте `ping 10.10.0.12 source loopback0` для підтвердження звʼязності control plane.',
          'Перегляньте `show nve interface nve 1 detail` і `show ip interface loopback1` на предмет відсутнього `source-interface` чи неанонсованого `/32`.',
          'Перевірте `show ip route 10.10.1.12` із віддалених Leaf і підтвердьте перехід `nve1` у `State: Up`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому ping між двома Leaf може проходити успішно, тоді як інтерфейс nve1 лишається операційно down?',
          a: 'B1-B2: Успішний ping між керуючими або BGP loopback-інтерфейсами не означає, що сам VXLAN-тунель має справне джерело loopback і ввімкнені модулі. Деталі Senior: `ping source loopback0` перевіряє лише маршрутизацію `loopback0`. `interface nve1` лишається down, якщо бракує або вимкнено `source-interface loopback1`, відсутній IPv4 `/32`, триває `source-interface hold-down-time` після завантаження або не активовано `nv overlay`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що зламається, якщо анонсувати loopback0 в underlay IGP/BGP, але забути анонсувати loopback1?',
          a: 'B1-B2: Сесії BGP EVPN піднімуться, але всі тунельні пакети VXLAN між комутаторами губитимуться. Деталі Senior: MP-BGP EVPN встановлюється поверх `loopback0`, але кожен маршрут EVPN ставить BGP Next-Hop на `loopback1` (NVE VTEP). Віддалені Leaf не можуть розвʼязати цей `/32` next-hop в underlay RIB, що лишає маршрути невалідними і блокує пірів `nve1`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Навіщо NX-OS використовує таймер source-interface hold-down-time на інтерфейсі nve1 після перезавантаження Leaf?',
          a: 'B1-B2: Він коротко чекає перед увімкненням VXLAN, щоб маршрутизація й vPC встигли повністю піднятися. Деталі Senior: Якщо `nve1` почне приймати VXLAN-трафік до збіжності vPC peer-link, маршрутів ECMP та BGP EVPN RIB після рестарту, виникне blackholing. Таймер hold-down (зазвичай 180 с) стримує підняття `nve1` до стабілізації underlay і vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому на парі vPC VTEP обидві адреси /32 (primary та secondary) з loopback1 потрібно перевіряти в таблицях маршрутизації віддалених Leaf?',
          a: 'B1-B2: Обидва комутатори ділять спільну secondary VTEP-адресу для vPC-трафіку, і якщо один із них її не анонсує, трафік ламається асиметрично. Деталі Principal: vPC Leaf використовують primary `/32` або VIP/PIP (залежно від `advertise-pip`) для orphan-портів і спільний Anycast secondary `/32` для vPC-портів. Пропуск secondary `/32` на Peer-2 спрямовує весь зворотний потік на Peer-1 або обриває orphan-відповіді.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Underlay osiągalny, lecz NVE Oper-Down: izolacja Source-Interface, Loopback, Feature i Multicast/IR',
      designBrief:
        'Diagnozuj scenariusze, w których ping w underlay między Leafami działa, lecz interfejs nve1 pozostaje operacyjnie down lub stany VNI pozostają Down z powodu braku source-interface, nieogłoszonego loopbacku VTEP, wyłączonych funkcji albo awarii transportu BUM.',
      overview:
        'Częsta pułapka przy wdrożeniu lub po pracach serwisowych pojawia się, gdy inżynier testuje `ping 10.10.0.12 source loopback0` w underlay i uznaje transport VXLAN za zdrowy, tymczasem `show interface nve1` wykazuje `admin-state: up, oper-state: down` albo wszystkie VNI pozostają `Down`. W NX-OS `nve1` jest logicznym interfejsem tunelowym, którego gotowość zależy od **wymaganych flag feature**, **aktywnego `/32` loopbacku `source-interface`** (`loopback1` w projekcie dwuloopbackowym), `host-reachability protocol bgp` oraz — przy BUM multicast — poprawnej inicjalizacji PIM/RP.',
      keyConcepts: [
        {
          term: 'Aktywność Source-Interface NVE (`loopback1`)',
          detail: 'Gdy brakuje `source-interface loopback1` pod `interface nve1`, jest on wyłączony (`shutdown`), nie ma adresu IPv4 `/32` lub nie jest rozgłaszany w `ip ospf`/`router isis`/BGP, to `nve1` pozostaje `oper-down` albo tworzy jednostronny blackhole.'
        },
        {
          term: 'Obowiązkowy łańcuch funkcji NX-OS dla NVE',
          detail: 'NX-OS wymaga `feature nv overlay`, `feature vn-segment-vlan-based`, `nv overlay evpn` oraz `feature bgp` (a dla IRB `feature interface-vlan`). Brak `nv overlay evpn` pozwala utworzyć `interface nve1`, ale psuje powiązanie `host-reachability protocol bgp`.'
        },
        {
          term: 'Gotowość drugorzędnego Loopbacka vPC (`ip address x.x.x.x/32 secondary`)',
          detail: 'W parze vPC VTEP `loopback1` przenosi unikalny primary `/32` oraz współdzielony Anycast VTEP secondary `/32`. Jeśli secondary `/32` brakuje na jednym z węzłów lub nie trafia do underlay, `nve1` nie synchronizuje vPC VTEP albo rozdziela ruch.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego ping z Loopback0 myli operatorów',
          detail: 'Test `ping` z `loopback0` (Router-ID) weryfikuje wyłącznie osiągalność sesji BGP. Jeśli `loopback1` (źródło VTEP NVE) pominięto w OSPF `ip router ospf` albo BGP `network`, `loopback0` działa bez zarzutu, podczas gdy ruch VXLAN na `nve1` ginie.'
        },
        {
          title: 'Timery Hold-Down i Delay-Restore na NVE',
          detail: 'Po restarcie Leaf timer `source-interface hold-down-time` (typowo 180 sekund) celowo utrzymuje `nve1` w stanie down do czasu zbieżności IGP/BGP underlay i vPC peer-link. Mylne uznanie aktywnego hold-down za błąd wywołuje przedwczesne zmiany konfiguracji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zmieniaj `source-interface loopbackX` na żywym NVE z aktywnymi VNI bez wcześniejszego drenażu Leaf: NX-OS zrzuca `nve1` lub odrzuca zmianę przy `no shut`, zrywając jednocześnie wszystkie tunele VXLAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-nve-fix` przed naprawą `loopback1` lub `nve1`. Jeśli dodanie rozgłoszenia w underlay lub zmiana `source-interface` wywoła nieoczekiwane zrywanie peerów, wykonaj `rollback running-config checkpoint pre-nve-fix`.'
        }
      ],
      cliTitles: [
        'Diagnostyka NVE Oper-Down, timera Hold-Down i stanu Source-Interface (Simulated evidence)',
        'Wzorzec naprawy: Dual-IP Loopback1 i powiązanie NVE1 na vPC Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` wykazuje `State: Up`, `Source-Interface: loopback1 (primary: 10.10.1.11, secondary: 10.10.1.100, status: Up)`, `Hold-Down Time: 0` oraz `Encap: VXLAN` z `Host-Reachability: BGP`.',
      comparisonTable: {
        title: 'Dlaczego NVE1 pozostaje Down mimo sprawnego Underlay Ping z Loopback0',
        headers: ['Obserwowany objaw w `show nve interface`', 'Przyczyna źródłowa', 'Najszybszy autorytatywny dowód', 'Deterministyczna naprawa'],
        rows: [
          ['`Source-Interface: None` lub `Down`', 'Brak `source-interface loopback1` lub `loopback1` shut/bez IP', '`show running-config interface nve1` i `show ip int lo1`', 'Przypisz `/32` IP na `loopback1`, `no shut`, powiąż `source-interface loopback1`'],
          ['`Hold-Down Time` > 0 pozostało', 'Po restarcie nadal odlicza się `source-interface hold-down-time`', '`show nve interface nve 1 detail`', 'Poczekaj na wygaśnięcie timera po zbieżności underlay i vPC'],
          ['`nve1` Up lokalnie, zero peerów/VNI Up', '`loopback1` nie jest rozgłaszany w underlay OSPF/IS-IS/BGP', '`show ip route 10.10.1.11` ze zdalnego Leaf', 'Włącz rozgłaszanie IGP/BGP na `loopback1`'],
          ['Multicast VNI pozostają `Down` na `nve1`', 'Brak `feature pim` / `ip pim sparse-mode` na `loopback1` lub uplinkach', '`show ip pim interface` i `show ip mroute`', 'Włącz `ip pim sparse-mode` na `loopback1` i wszystkich łączach P2P']
        ]
      },
      troubleshooting: [
        {
          symptom: '`ping 10.10.0.12 source loopback0` przechodzi przez Spine, lecz `show interface nve1` pokazuje `line protocol is down`',
          causes: [
            '`interface nve1` utworzono bez `source-interface loopback1` albo `loopback1` jest wyłączony (`shutdown`).',
            'Brak `feature vn-segment-vlan-based` lub `nv overlay evpn` uniemożliwia podniesienie NVE.'
          ],
          resolution: [
            'Sprawdź `show nve interface nve 1 detail` oraz `show ip interface loopback1` pod kątem powiązania `source-interface` i statusu `/32` IP.',
            'Skonfiguruj `loopback1` `/32` + `no shut`, upewnij się co do `feature nv overlay` i `nv overlay evpn`, a następnie potwierdź przejście `nve1` w `State: Up`.'
          ]
        },
        {
          symptom: 'Leaf-1 ma `nve1` `Up` i `loopback0` osiągalny wszędzie, lecz zdalne Leafy nie budują peerów NVE lub gubią ramki enkapsulowane',
          causes: [
            '`loopback1` `/32` (primary lub secondary Anycast IP vPC) został pominięty w rozgłaszaniu underlay OSPF/IS-IS/eBGP.',
            'PIM sparse-mode skonfigurowano omyłkowo na `loopback0` zamiast `loopback1`, co psuje drzewa multicastowe VNI.'
          ],
          resolution: [
            'Sprawdź `show ip route 10.10.1.11` i `10.10.1.100` ze Spine oraz zdalnego Leaf — trasy `/32` muszą istnieć przez wszystkie Spine.',
            'Dodaj `ip router ospf ...` (lub BGP network) oraz `ip pim sparse-mode` bezpośrednio pod `interface loopback1`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja stanu operacyjnego Down NVE przy sprawnym Loopback0 Ping',
        objectives: [
          'Odróżnić osiągalność `loopback0` (BGP control plane) od gotowości `loopback1` (NVE VTEP)',
          'Zweryfikować timery hold-down NVE, włączenie PIM oraz rozgłaszanie secondary `/32` vPC VTEP'
        ],
        steps: [
          'Uruchom `ping 10.10.0.12 source loopback0`, aby potwierdzić łączność control plane underlay.',
          'Zbadaj `show nve interface nve 1 detail` i `show ip interface loopback1` pod kątem brakującego `source-interface` lub nieogłoszonych `/32`.',
          'Zweryfikuj `show ip route 10.10.1.12` ze zdalnych Leaf i potwierdź przejście `nve1` do `State: Up`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego ping między dwoma Leafami może działać, podczas gdy interfejs nve1 pozostaje operacyjnie down?',
          a: 'B1-B2: Udany ping między interfejsami loopback do BGP nie oznacza, że sam tunel VXLAN ma poprawny interfejs źródłowy lub włączone funkcje. Szczegóły Senior: `ping source loopback0` testuje tylko routing `loopback0`. `interface nve1` pozostaje down, jeśli brakuje lub wyłączono `source-interface loopback1`, brakuje IPv4 `/32`, działa jeszcze `source-interface hold-down-time` po starcie lub brakuje wymagań `nv overlay`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co przestanie działać, jeśli ogłosisz loopback0 w underlay IGP/BGP, ale zapomnisz ogłosić loopback1?',
          a: 'B1-B2: Sesje BGP EVPN zestawią się poprawnie, ale wszystkie pakiety tunelu VXLAN między przełącznikami będą gubione. Szczegóły Senior: MP-BGP EVPN zestawia się po `loopback0`, jednak każda trasa EVPN ustawia BGP Next-Hop na `loopback1` (NVE VTEP). Zdalne Leafy nie rozwiążą tego `/32` next-hopa w underlay RIB, pozostawiając ścieżki EVPN nieprawidłowe i blokując peery `nve1`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego NX-OS stosuje timer source-interface hold-down-time na interfejsie nve1 po restarcie Leaf?',
          a: 'B1-B2: Przełącznik chwilę czeka przed włączeniem VXLAN, aby routing i łącza vPC zdążyły się ustabilizować. Szczegóły Senior: Gdyby `nve1` przyciągał ruch VXLAN przed zbieżnością vPC peer-link, tras ECMP i tablicy BGP EVPN po restarcie, nastąpiłby blackholing. Timer hold-down (zwykle 180 s) wstrzymuje podniesienie `nve1` do pełnej stabilizacji underlay i vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w parze vPC VTEP oba adresy /32 (primary i secondary) z loopback1 muszą być zweryfikowane w tablicach routingu zdalnych Leaf?',
          a: 'B1-B2: Oba przełączniki współdzielą adres secondary VTEP dla ruchu vPC, więc brak jego rozgłaszania na jednym z nich psuje ruch asymetrycznie. Szczegóły Principal: Leafy vPC używają primary `/32` lub VIP/PIP (zależnie od `advertise-pip`) dla portów orphan oraz współdzielonego Anycast secondary `/32` dla portów vPC. Brak secondary `/32` na Peer-2 kieruje cały ruch powrotny na Peer-1 lub zrywa odpowiedzi orphan.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. evpn5d2b-ts-nve-peer-single-vni-down
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-nve-peer-single-vni-down',
    {
      title: 'Піри NVE у стані UP, але один L2VNI чи L3VNI не піднімається: зіставлення VLAN, SVI і Type-3 IMET',
      designBrief:
        'Усувайте ізольовані збої окремого VNI, коли show nve peers має статус UP глобально, але один L2VNI чи L3VNI лишається Down або не реплікує BUM через помилки привʼязки VLAN-to-VNI, ip forward на SVI чи маршруту EVPN Type-3 IMET.',
      overview:
        'Коли 49 VNI працюють бездоганно і відмовляє лише **VNI 201020** або **L3VNI 50001**, глобальний underlay і сесії BGP здорові — отже, дефект криється в **локальному ланцюжку ініціалізації цього VNI** або в сигналізації **EVPN Route Type-3 (IMET)**. У NX-OS 10.4(x) L2VNI потребує наявності активного VLAN у базі, `vn-segment <vni>`, `member vni <vni>` під `nve1` і `mcast-group` або `ingress-replication protocol bgp`. Для L3VNI додатково потрібні `vni <l3vni>` у `vrf context`, `member vni <l3vni> associate-vrf` та транзитний SVI із `vrf member`, `no shutdown` і `ip forward`.',
      keyConcepts: [
        {
          term: 'Ланцюжок L2VNI (VLAN -> vn-segment -> NVE -> Type-3 IMET)',
          detail: 'L2VNI переходить у `Down` на `nve1`, якщо відповідний VLAN відсутній у `show vlan`, переведений у `shut`/suspend, не має активного UP-порту доступу/транку/vPC або не містить `vn-segment <vni>`.'
        },
        {
          term: 'Ingress Replication Type-3 IMET проти Multicast-груп Underlay',
          detail: 'При Ingress Replication (`ingress-replication protocol bgp`) віддалені VTEP дізнаються список учасників флудингу L2VNI виключно з маршрутів **EVPN Type-3 IMET** (`PMSI Tunnel Attribute`). Якщо Type-3 відфільтровано або бракує RT, `show nve peers` лишається UP для інших VNI, а BUM/ARP у цьому L2VNI зникає.'
        },
        {
          term: 'Звʼязка L3VNI `associate-vrf` та SVI `ip forward`',
          detail: 'L3VNI не переносить BUM-трафік (`Type-3` для нього не використовується), тому `show nve vni` вимагає `Type: L3` з `associate-vrf` під `nve1` і транзитний SVI (`interface Vlan<x>`, `vrf member <name>`, `ip forward`, `no ip redirects`). Пропуск `ip forward` тихо ламає Symmetric IRB.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому стан VLAN керує операційним статусом VNI на NVE',
          detail: 'NX-OS жорстко привʼязує кожен L2VNI до локального Bridge Domain VLAN. Створення `member vni 201020` під `nve1` без `vlan 1020` і `vn-segment 201020` — або статус `act/lshut` у `vlan 1020` — тримає `show nve vni 201020` у `Down`.'
        },
        {
          title: 'Збій BUM для одного VNI при Ingress Replication',
          detail: 'У режимі BGP Ingress Replication пропуск секції `evpn` -> `vni 201020 l2` -> `rd auto` / `route-target both auto` блокує генерацію Type-3 IMET. Тоді `show nve vni 201020` показує `Up`, але `show bgp l2vpn evpn route-type 3` не містить віддалених VTEP для цього VNI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змінюйте `vn-segment` на живому VLAN з активними хостами: перепризначення VLAN-to-VNI руйнує L2 bridge domain і скидає всі MAC цього VLAN на Leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зніміть `checkpoint pre-vni-repair` і перевірте пари VLAN/VNI на всіх Leaf через `show nve vni` до додавання `member vni` або `vni <l3vni> l3`, щоб у разі потреби виконати миттєвий `rollback running-config checkpoint pre-vni-repair`.'
        }
      ],
      cliTitles: [
        'Аудит ініціалізації окремого L2VNI та L3VNI (Simulated evidence)',
        'Чистий шаблон відновлення L2VNI та L3VNI у NX-OS 10.4(x) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni` показує `201020` (`L2`, `Up`, `BGP` / `IR` або `mcast-group`) та `50001` (`L3`, `Up`, `TENANT-A`), а `show bgp l2vpn evpn route-type 3` містить валідні Type-3 IMET від кожного віддаленого VTEP.',
      comparisonTable: {
        title: 'Матриця ознак збою одного VNI (Піри UP, один VNI не працює)',
        headers: ['Тип VNI', 'Спостережуваний стан', 'Найімовірніший пропуск у конфігу', 'Авторитетна перевірка'],
        rows: [
          ['L2VNI', '`show nve vni` показує `Down`', 'VLAN відсутній, у `shut` або без `vn-segment`', '`show vlan id <vlan>` і `show running-config vlan <vlan>`'],
          ['L2VNI', '`Up` локально, BUM/ARP падає до віддаленого Leaf', 'Немає Type-3 IMET (`evpn vni <id> l2` або RT/IR)', '`show bgp l2vpn evpn route-type 3`'],
          ['L3VNI', 'У `show nve vni` бракує `associate-vrf`', 'Пропущено `member vni <l3vni> associate-vrf` під `nve1`', '`show nve vni` і `show running-config interface nve1`'],
          ['L3VNI', '`Up` на `nve1`, маршрутизація Symmetric IRB не йде', 'Транзитний SVI без `ip forward` або `vrf member`', '`show ip interface Vlan<l3>` і `show vrf <name>`']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show nve peers` показує всі віддалені VTEP у стані `UP`, але `show nve vni` тримає `201020` у `Down`',
          causes: [
            '`vlan 1020` не створено в базі VLAN або він не має `vn-segment 201020`.',
            'Multicast-орієнтований L2VNI має хибну/неналаштовану `mcast-group` або вимкнений PIM на Leaf.'
          ],
          resolution: [
            'Перевірте `show vlan id 1020` (`active`) і `show running-config vlan 1020` (`vn-segment 201020`).',
            'Переконайтеся, що `member vni 201020` під `interface nve1` використовує стандартну для фабрики `mcast-group` або `ingress-replication protocol bgp`.'
          ]
        },
        {
          symptom: 'L2VNI `201020` у стані `Up` на Leaf-1 і Leaf-2, але широкомовні ARP-запити не доходять до Leaf-2 при Ingress Replication',
          causes: [
            'На Leaf-2 пропущено `evpn` -> `vni 201020 l2` (`rd`/`route-target`), тому він не згенерував маршрут Type-3 IMET.',
            'Вхідний або вихідний BGP `route-map` на Spine RR чи Leaf випадково відкинув маршрути EVPN Type-3.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn route-type 3` на обох Leaf, щоб переконатися в наявності та імпорті IMET (`[3]:[0]:[32]:[<vtep>]`) кожного VTEP.',
            'Додайте відсутню секцію `evpn vni 201020 l2` або дозвольте маршрути Type-3 у `route-map` EVPN.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика відмови одного VNI при здорових пірах NVE',
        objectives: [
          'Відстежити збій одного L2VNI через базу VLAN, `nve1` і таблиці EVPN Type-3 IMET',
          'Перевірити привʼязку `associate-vrf` для L3VNI та `ip forward` на транзитному SVI'
        ],
        steps: [
          'Виконайте `show nve peers` та `show nve vni`, щоб ізолювати єдиний `Down` або відсутній VNI.',
          'Звірте `show vlan id <id>` і `show bgp l2vpn evpn route-type 3` на наявність анонсів IMET.',
          'Перевірте, що L3VNI SVI (`show ip interface Vlan<l3>`) має `ip forward` і правильний `vrf member`.'
        ]
      },
      interviewQA: [
        {
          q: 'Що означає ситуація, коли show nve peers показує всі віддалені VTEP у стані UP, але один L2VNI залишається Down?',
          a: 'B1-B2: Спільна тунельна інфраструктура VXLAN працює, проте локальна конфігурація цього одного VLAN або VNI неповна. Деталі Senior: `show nve peers` відстежує досяжність віддалених VTEP для активних VNI. Окремий L2VNI лишається `Down`, якщо локальний VLAN не створений або вимкнений, бракує `vn-segment`, немає активного порту/SVI, або збилася привʼязка `mcast-group`/IR під `nve1`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому в L2VNI з Ingress Replication не працює доставка ARP/broadcast при втраті EVPN Type-3 IMET?',
          a: 'B1-B2: Без маршрутів Type-3 комутатор не має списку віддалених комутаторів, яким потрібно розсилати копії широкомовного трафіку. Деталі Senior: За `ingress-replication protocol bgp` NX-OS будує список реплікації для кожного VNI виключно з імпортованих NLRI EVPN Type-3 IMET (`PMSI Tunnel Attribute`). Якщо `evpn vni <id> l2` пропущено чи відфільтровано, ARP не доходить до віддалених Leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що станеться в Symmetric IRB, якщо L3VNI SVI існує у правильному VRF, але в ньому забули ip forward?',
          a: 'B1-B2: Міжпідмережева маршрутизація VXLAN тихо скидатиме пакети, оскільки комутатор не маршрутизуватиме декапсульовані кадри L3VNI. Деталі Senior: Транзитний SVI L3VNI (`interface Vlan<x>`) не має власної IP-адреси — він покладається на `ip forward` для активації IPv4/IPv6 пересилання та програмування System RMAC для `member vni <l3vni> associate-vrf`. Без `ip forward` маршрутизовані пакети VXLAN падають при пошуку.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому show nve vni може показувати L2VNI як Up на Leaf-1, хоча Leaf-2 ніколи не отримує BUM-кадри від Leaf-1?',
          a: 'B1-B2: Leaf-1 вважає локальний VNI активним, але не вивчив Leaf-2 як дійсного отримувача широкомовного трафіку цього VNI. Деталі Principal: Локальний стан VNI на `nve1` стає `Up`, щойно виконано локальні вимоги VLAN, `vn-segment` і `member vni`. Реальна доставка BUM все одно провалиться, якщо маршрут Type-3 IMET від Leaf-2 не пройшов імпорт RT на Leaf-1 або на вузлах задано різні `mcast-group`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Peery NVE UP, lecz pojedynczy L2VNI lub L3VNI zawodzi: mapowanie VLAN, SVI i Type-3 IMET',
      designBrief:
        'Diagnozuj izolowane awarie pojedynczego VNI, gdy show nve peers ma status UP globalnie, ale jeden L2VNI lub L3VNI pozostaje Down albo nie replikuje BUM przez błędy VLAN-to-VNI, ip forward na SVI lub tras EVPN Type-3 IMET.',
      overview:
        'Gdy 49 VNI działa bezbłędnie i zawodzi wyłącznie **VNI 201020** albo **L3VNI 50001**, globalny underlay i sesje BGP są zdrowe — usterka tkwi więc w **lokalnym łańcuchu instancjacji tego VNI** lub sygnalizacji **EVPN Route Type-3 (IMET)**. W NX-OS 10.4(x) L2VNI wymaga aktywnego VLAN w bazie, `vn-segment <vni>`, `member vni <vni>` pod `nve1` oraz `mcast-group` lub `ingress-replication protocol bgp`. L3VNI wymaga dodatkowo `vni <l3vni>` w `vrf context`, `member vni <l3vni> associate-vrf` i tranzytowego SVI z `vrf member`, `no shutdown` oraz `ip forward`.',
      keyConcepts: [
        {
          term: 'Łańcuch L2VNI (VLAN -> vn-segment -> NVE -> Type-3 IMET)',
          detail: 'L2VNI spada do `Down` na `nve1`, gdy powiązany VLAN nie istnieje w `show vlan`, jest w stanie `shut`/suspend, nie ma aktywnego portu UP dostępu/trunku/vPC albo brakuje `vn-segment <vni>`.'
        },
        {
          term: 'Ingress Replication Type-3 IMET vs grupy Multicast Underlay',
          detail: 'Przy Ingress Replication (`ingress-replication protocol bgp`) zdalne VTEP poznają listę uczestników zalewania L2VNI wyłącznie z tras **EVPN Type-3 IMET** (`PMSI Tunnel Attribute`). Gdy Type-3 zostanie odfiltrowany lub brakuje RT, `show nve peers` pozostaje UP dla innych VNI, a BUM/ARP w tym VNI znika.'
        },
        {
          term: 'Powiązanie L3VNI `associate-vrf` i SVI `ip forward`',
          detail: 'L3VNI nie przenosi ruchu BUM (`Type-3` nie jest dla niego używany), więc `show nve vni` wymaga `Type: L3` z `associate-vrf` pod `nve1` oraz pasującego tranzytowego SVI (`interface Vlan<x>`, `vrf member <name>`, `ip forward`, `no ip redirects`). Pominięcie `ip forward` po cichu psuje Symmetric IRB.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego stan VLAN steruje operacyjnym statusem VNI na NVE',
          detail: 'NX-OS wiąże każdy L2VNI bezpośrednio z lokalną domeną mostkową VLAN. Utworzenie `member vni 201020` pod `nve1` bez `vlan 1020` i `vn-segment 201020` — albo stan `act/lshut` na `vlan 1020` — wymusza pozostanie `show nve vni 201020` w `Down`.'
        },
        {
          title: 'Awaria BUM pojedynczego VNI przy Ingress Replication',
          detail: 'W trybie BGP Ingress Replication brak sekcji `evpn` -> `vni 201020 l2` -> `rd auto` / `route-target both auto` blokuje generację Type-3 IMET. W efekcie `show nve vni 201020` pokazuje `Up`, lecz `show bgp l2vpn evpn route-type 3` nie zawiera zdalnych VTEP dla tego VNI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zmieniaj `vn-segment` na działającym VLAN z aktywnymi hostami: zmiana mapowania VLAN-to-VNI rozrywa domenę mostkową L2 i wyczyszcza wszystkie wpisy MAC tego VLAN na Leaf.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wykonaj `checkpoint pre-vni-repair` i zweryfikuj pary VLAN/VNI na wszystkich Leaf przez `show nve vni` przed dodaniem `member vni` lub `vni <l3vni> l3`, zachowując natychmiastowy `rollback running-config checkpoint pre-vni-repair`.'
        }
      ],
      cliTitles: [
        'Audyt instancjacji pojedynczego L2VNI i L3VNI (Simulated evidence)',
        'Czysty szablon naprawy L2VNI i L3VNI w NX-OS 10.4(x) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni` pokazuje `201020` (`L2`, `Up`, `BGP` / `IR` lub `mcast-group`) oraz `50001` (`L3`, `Up`, `TENANT-A`), natomiast `show bgp l2vpn evpn route-type 3` zawiera poprawne wpisy Type-3 IMET od każdego zdalnego VTEP.',
      comparisonTable: {
        title: 'Macierz sygnatur awarii pojedynczego VNI (Peery UP, jeden VNI uszkodzony)',
        headers: ['Typ VNI', 'Obserwowany stan', 'Najbardziej prawdopodobny brak w konfiguracji', 'Autorytatywna weryfikacja'],
        rows: [
          ['L2VNI', '`show nve vni` pokazuje `Down`', 'Brak VLAN, `shut` lub brak `vn-segment`', '`show vlan id <vlan>` i `show running-config vlan <vlan>`'],
          ['L2VNI', '`Up` lokalnie, BUM/ARP ginie do zdalnego Leaf', 'Brak Type-3 IMET (`evpn vni <id> l2` lub RT/IR)', '`show bgp l2vpn evpn route-type 3`'],
          ['L3VNI', 'W `show nve vni` brak `associate-vrf`', 'Pominięte `member vni <l3vni> associate-vrf` pod `nve1`', '`show nve vni` i `show running-config interface nve1`'],
          ['L3VNI', '`Up` na `nve1`, routing Symmetric IRB nie działa', 'Tranzytowy SVI bez `ip forward` lub `vrf member`', '`show ip interface Vlan<l3>` i `show vrf <name>`']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show nve peers` pokazuje wszystkie zdalne VTEP jako `UP`, lecz `show nve vni` utrzymuje `201020` w stanie `Down`',
          causes: [
            '`vlan 1020` nie został utworzony w bazie VLAN albo nie ma `vn-segment 201020`.',
            'L2VNI oparty na multicaście ma błędną/nieskonfigurowaną `mcast-group` albo wyłączony PIM na Leaf.'
          ],
          resolution: [
            'Sprawdź `show vlan id 1020` (`active`) i `show running-config vlan 1020` (`vn-segment 201020`).',
            'Upewnij się, że `member vni 201020` pod `interface nve1` stosuje standardową `mcast-group` lub `ingress-replication protocol bgp`.'
          ]
        },
        {
          symptom: 'L2VNI `201020` ma status `Up` na Leaf-1 i Leaf-2, ale rozgłoszeniowe zapytania ARP nigdy nie docierają do Leaf-2 przy Ingress Replication',
          causes: [
            'Leaf-2 pominął `evpn` -> `vni 201020 l2` (`rd`/`route-target`), przez co nie wygenerował trasy Type-3 IMET.',
            'Przychodząca lub wychodząca `route-map` BGP na Spine RR lub Leaf omyłkowo odrzuciła trasy EVPN Type-3.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn route-type 3` na obu Leafach, potwierdzając obecność i import IMET (`[3]:[0]:[32]:[<vtep>]`) każdego VTEP.',
            'Dodaj brakującą sekcję `evpn vni 201020 l2` lub zezwól na trasy Type-3 w `route-map` EVPN.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnozowanie awarii pojedynczego VNI przy zdrowych peerach NVE',
        objectives: [
          'Prześledzić usterkę pojedynczego L2VNI w bazie VLAN, `nve1` i tablicach EVPN Type-3 IMET',
          'Zweryfikować powiązanie `associate-vrf` dla L3VNI oraz `ip forward` na tranzytowym SVI'
        ],
        steps: [
          'Uruchom `show nve peers` i `show nve vni`, aby wyizolować jedyny `Down` lub brakujący VNI.',
          'Porównaj `show vlan id <id>` z `show bgp l2vpn evpn route-type 3` pod kątem brakujących ogłoszeń IMET.',
          'Potwierdź, że L3VNI SVI (`show ip interface Vlan<l3>`) ma `ip forward` i poprawny `vrf member`.'
        ]
      },
      interviewQA: [
        {
          q: 'Co oznacza sytuacja, gdy show nve peers pokazuje wszystkie zdalne VTEP jako UP, ale jeden L2VNI pozostaje Down?',
          a: 'B1-B2: Wspólna infrastruktura tunelowa VXLAN działa, jednak lokalna konfiguracja tego jednego VLAN-u lub VNI jest niekompletna. Szczegóły Senior: `show nve peers` śledzi osiągalność zdalnych VTEP dla aktywnych VNI. Pojedynczy L2VNI pozostaje `Down`, jeśli lokalny VLAN nie istnieje albo jest wyłączony, brakuje `vn-segment`, brak aktywnego portu/SVI lub zawiodło powiązanie `mcast-group`/IR pod `nve1`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w L2VNI z Ingress Replication dostarczanie ARP/broadcast zawodzi przy braku EVPN Type-3 IMET?',
          a: 'B1-B2: Bez tras Type-3 przełącznik nie ma listy zdalnych przełączników, którym trzeba wysyłać kopie ruchu rozgłoszeniowego. Szczegóły Senior: Przy `ingress-replication protocol bgp` NX-OS buduje listę replikacji per VNI wyłącznie z zaimportowanych NLRI EVPN Type-3 IMET (`PMSI Tunnel Attribute`). Gdy `evpn vni <id> l2` jest pominięte lub odfiltrowane, ARP nie dociera do zdalnych Leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie w Symmetric IRB, jeśli L3VNI SVI istnieje w poprawnym VRF, lecz brakuje w nim ip forward?',
          a: 'B1-B2: Międzypodsieciowy routing VXLAN po cichu odrzuca pakiety, ponieważ przełącznik nie będzie routować zdekapsulowanych ramek L3VNI. Szczegóły Senior: Tranzytowy SVI L3VNI (`interface Vlan<x>`) nie ma własnego adresu IP — polega na `ip forward`, aby włączyć przekazywanie IPv4/IPv6 i zaprogramować System RMAC dla `member vni <l3vni> associate-vrf`. Bez `ip forward` routowane pakiety VXLAN przepadają.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego show nve vni może pokazywać L2VNI jako Up na Leaf-1, mimo że Leaf-2 nigdy nie dostaje ramek BUM od Leaf-1?',
          a: 'B1-B2: Leaf-1 uważa lokalny VNI za aktywny, ale nie nauczył się Leaf-2 jako poprawnego odbiorcy ruchu rozgłoszeniowego dla tego VNI. Szczegóły Principal: Lokalny stan VNI na `nve1` przechodzi na `Up`, gdy spełnione są lokalne wymagania VLAN, `vn-segment` i `member vni`. Rzeczywiste dostarczanie BUM nadal zawiedzie, jeśli trasa Type-3 IMET z Leaf-2 nie przeszła importu RT na Leaf-1 albo węzły mają różne `mcast-group`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 4. evpn5d2b-ts-bgp-up-no-type2-unreachable
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-bgp-up-no-type2-unreachable',
    {
      title: 'BGP EVPN у стані Established без маршрутів Type-2 або з наявним Type-2, але недосяжним хостом',
      designBrief:
        'Розвʼязуйте обидві половини збоїв EVPN Type-2: сесія BGP Established без генерації маршрутів Type-2 MAC/IP та наявність Type-2 у таблиці BGP EVPN при провалі досяжності на рівнях L2RIB/MAC/ARP/FIB.',
      overview:
        'Статус `BGP state = Established` у `show bgp l2vpn evpn summary` часто створює ілюзію справного control plane. Насправді діагностика Type-2 MAC/IP поділяється на дві різні зони: **(A) Відсутність генерації/поширення Type-2**, коли хости вивчені локально, але не зʼявляються на віддалених Leaf; і **(B) Type-2 є в таблиці, але хост недосяжний**, коли `show bgp l2vpn evpn` показує `[2]:...`, проте трафік падає через невалідний bestpath, зрізані Extended Communities, неімпортований RT чи збій перенесення з L2RIB в апаратну памʼять.',
      keyConcepts: [
        {
          term: 'Половина A: BGP Established, нуль анонсів Type-2',
          detail: 'Маршрути Type-2 вимагають `feature nv overlay`, `nv overlay evpn`, активного локального MAC/ARP у VLAN із `vn-segment`, `evpn vni <l2vni> l2` з `rd`/`route-target` та `send-community extended` на КОЖНОМУ хопі eBGP/iBGP (включно зі Spine RR). Пропуск `send-community extended` зрізає RT/RMAC/Encap.'
        },
        {
          term: 'Половина B: Type-2 є в таблиці BGP, але хост недосяжний',
          detail: 'Уважно перевірте `show bgp l2vpn evpn <prefix>`: чи стоїть позначка `*>` (valid і best). Якщо `>` бракує (`inaccessible next-hop`), `/32` віддаленого VTEP відсутній у глобальному underlay RIB. Якщо `*>` є, але запис відсутній у `show l2route evpn mac-ip all`, збився імпорт RT або привʼязка L2VNI/L3VNI.'
        },
        {
          term: 'MAC-only проти MAC+IP Type-2 та суміжність RMAC',
          detail: 'Комутація L2 потребує лише MAC-only Type-2 (`[2]:[0]:[0]:[48]:[MAC]:[0]:[0.0.0.0]`), імпортованого в L2VNI. Маршрутизація Symmetric IRB L3 вимагає **MAC+IP Type-2**, імпортованого в клієнтський VRF (за L3VNI Export RT) з Extended Community **Router MAC (RMAC)** віддаленого VTEP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Пастка `send-community extended` на Spine Route Reflector',
          detail: 'Якщо Spine-1 RR забув `send-community extended` у бік Leaf-2, оновлення Type-2 від Leaf-1 проходять через Spine-1 без Route Target, Encapsulation Type 8 (VXLAN) і RMAC — і Leaf-2 їх тихо відкидає або не імпортує.'
        },
        {
          title: 'Немає локального вивчення хоста — немає Type-2',
          detail: 'EVPN не вигадує маршрути Type-2 зі статичної конфігурації: вихідний Leaf мусить спершу вивчити MAC у `show mac address-table` (та IP у `show ip arp` на Anycast SVI для MAC+IP). Якщо серверний порт заблоковано LACP/STP чи хост мовчить, Type-2 не генерується.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Додавання `send-community extended` до активного BGP peer-template чи сусіда не повертає вже зрізані спільноти без BGP Route Refresh (`clear bgp l2vpn evpn * soft in`); уникайте жорстких скидань `clear bgp *`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-type2-policy` перед правкою `evpn vni`, `send-community extended` чи `route-map`. Перевірте один тестовий хост MAC/IP та збережіть `rollback running-config checkpoint pre-type2-policy` для миттєвого відновлення.'
        }
      ],
      cliTitles: [
        'Трасування генерації та поширення Type-2 (MAC -> L2RIB -> BGP) (Simulated evidence)',
        'На віддаленому Leaf: перевірка Bestpath, Communities, імпорту RT і FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): вихідний Leaf експортує `[2]:[0]:[0]:[48]:[aabb.cc00.1010]:[32]:[10.20.10.50]` із `RT`, `Encap:VXLAN` і `Router MAC`; віддалений Leaf позначає його `*>` bestpath, імпортує в `l2route` та RIB VRF `TENANT-A` як `/32` і програмує апаратну суміжність.',
      comparisonTable: {
        title: 'Розбір збоїв Type-2 MAC/IP по площинах Control і Data Plane',
        headers: ['Спостережуваний доказ', 'Точне місце збою', 'Ознака перевірки', 'Правильне усунення'],
        rows: [
          ['Немає у вихідному `show mac address-table`', 'Хост/крайовий доступ (L1–L4)', 'Порт down, LACP suspend, тихий хост, хибний VLAN', 'Полагодьте порт/транк або ініціюйте ARP/трафік хоста'],
          ['Є в `mac address-table`, нема в `l2route`', 'Локальна конфігурація EVPN/L2VNI', 'Відсутні `evpn vni <id> l2` чи `nv overlay evpn`', 'Налаштуйте `nv overlay evpn` і `evpn vni <id> l2`'],
          ['Є на BGP джерела, зрізано на віддаленому BGP', 'Сусід BGP / Spine RR', 'Відсутнє `send-community extended` на пірі/RR', 'Додайте `send-community extended` + `soft in` refresh'],
          ['У віддаленому BGP без `*>` (`invalid`)', 'Underlay Next-Hop', 'У глобальному RIB нема `/32` віддаленого VTEP', 'Анонсуйте `loopback1 /32` VTEP в underlay'],
          ['`*>` у віддаленому BGP, нема в VRF/L2RIB', 'Імпорт RT / L3VNI', 'Розбіжність RT або відсутній `associate-vrf` L3VNI', 'Вирівняйте `route-target import` і привʼязку L3VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGP EVPN має статус `Established` з 0 отриманих префіксів на Leaf-2, хоча на Leaf-1 є активні локальні VM',
          causes: [
            'На Spine Route Reflector забули `send-community extended` (або `send-community both`) під `address-family l2vpn evpn`.',
            'На Leaf-1 пропущено `evpn` -> `vni <l2vni> l2` -> `rd auto` / `route-target both auto`.'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn` на Leaf-1 і Spine-1, щоб побачити, де обривається маршрут Type-2 або губляться Extended Communities.',
            'Додайте `send-community extended` на всіх EVPN-пірах/шаблонах та виконайте `clear bgp l2vpn evpn * soft`.'
          ]
        },
        {
          symptom: '`show bgp l2vpn evpn` на Leaf-2 містить віддалену VM `10.20.10.50` (`[2]:...`), але ping із VM на Leaf-2 не проходить',
          causes: [
            'Маршрут не має `*>` bestpath через недосяжність next-hop VTEP `10.10.1.11` у глобальній таблиці маршрутизації Leaf-2.',
            'Маршрут має `*>` для L2-комутації, але не має Export RT L3VNI клієнта чи `Router MAC` для Symmetric IRB L3.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn 10.20.10.50` щодо `inaccessible` next-hop та перевірте `show ip route 10.10.1.11`.',
            'Підтвердьте чистий імпорт і L2VNI RT (MAC), і L3VNI RT (маршрут `/32`) у `l2route` та `show ip route vrf TENANT-A`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Наскрізний аудит конвеєра Type-2 (MAC -> L2RIB -> BGP -> віддалений FIB)',
        objectives: [
          'Знайти точку зупинки маршруту Type-2 між локальним вивченням MAC та записом у віддаленому VRF FIB',
          'Відрізнити відсутність `send-community extended` від нерозвʼязного next-hop VTEP'
        ],
        steps: [
          'Перевірте вихідний MAC (`show mac address-table`) та ARP (`show ip arp vrf`) на Leaf-1.',
          'Перегляньте `show l2route evpn mac-ip all` і `show bgp l2vpn evpn` на Leaf-1 та Spine-1 щодо `RT`, `Encap:VXLAN` і `Router MAC`.',
          'На Leaf-2 підтвердьте статус `*>` bestpath, `show ip route <host>/32 vrf` та `show forwarding ipv4 route`.'
        ]
      },
      interviewQA: [
        {
          q: 'Що станеться, якщо пропустити send-community extended на Spine Route Reflector для address-family l2vpn evpn?',
          a: 'B1-B2: Spine відкидає мітки та теги EVPN, які повідомляють віддаленим Leaf, до якого VNI чи VRF належить маршрут. Деталі Senior: EVPN передає Route Target, Encapsulation Type 8 (VXLAN), Router MAC та лічильники MAC Mobility усередині BGP Extended Communities. Без `send-community extended` (або `both`) RR зрізає ці спільноти, і віддалені Leaf не можуть імпортувати маршрути Type-2/3/5.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо show bgp l2vpn evpn показує віддалений маршрут Type-2 без позначки *> bestpath, яка найімовірніша причина?',
          a: 'B1-B2: Комутатор не знає, як дістатися до IP віддаленого VTEP, вказаного в BGP next-hop. Деталі Senior: BGP вимагає рекурсивної досяжності BGP Next-Hop (зазвичай `loopback1` `/32` вихідного Leaf) у глобальному underlay RIB. Якщо цей `/32` відсутній або відфільтрований, BGP позначає шлях EVPN невалідним (без `>`), блокуючи L2RIB і FIB.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як маршрут Type-2 MAC+IP може працювати для трафіку L2 в одному VLAN, але не працювати для міжпідмережевого Symmetric IRB?',
          a: 'B1-B2: Комутація потребує лише тега MAC, а маршрутизація — ще й тега клієнтського VRF і Router MAC. Деталі Senior: У NX-OS Symmetric IRB маршрут Type-2 MAC+IP несе два Route Target — L2VNI RT і Export RT VRF L3VNI — плюс Router MAC (RMAC) віддаленого VTEP. При незбігу L3VNI RT чи відсутності `ip forward` на L3VNI SVI L2 працює, а L3 IRB падає.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому хост може бути присутнім у show mac address-table на Leaf-1, але не генерувати маршрут Type-2 MAC+IP?',
          a: 'B1-B2: Саме лише L2-вивчення MAC не повідомляє EVPN про IP-адресу хоста, доки комутатор не вивчить його ARP-запис. Деталі Principal: Маршрут MAC-only Type-2 формується з L2-таблиці (`l2fm`), тоді як MAC+IP Type-2 вимагає активного ARP/ND-запису на локальному Anycast Gateway SVI (`ip arp` / `hmm`). Тихі L2-пристрої, відсутність Anycast SVI або незбіг ARP пригнічують анонс `/32`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'BGP EVPN Established bez tras Type-2 lub Type-2 obecne, lecz host nieosiągalny',
      designBrief:
        'Rozwiązuj obie połowy awarii EVPN Type-2: sesję BGP Established bez ogłoszeń Type-2 MAC/IP oraz obecność Type-2 w tablicy BGP EVPN przy jednoczesnym braku osiągalności w warstwach L2RIB/MAC/ARP/FIB.',
      overview:
        'Widok `BGP state = Established` w `show bgp l2vpn evpn summary` często usypia czujność operatorów. W praktyce diagnostyka Type-2 MAC/IP dzieli się na dwa odrębne obszary: **(A) Brak generacji/propagacji Type-2**, gdy hosty są nauczone lokalnie, ale nie pojawiają się na zdalnych Leafach; oraz **(B) Type-2 obecny, lecz host nieosiągalny**, gdy `show bgp l2vpn evpn` pokazuje trasę `[2]:...`, a ruch wpada w czarną dziurę przez nieprawidłowy bestpath, brak Extended Communities, niezaimportowane RT lub błąd instalacji z L2RIB do sprzętu.',
      keyConcepts: [
        {
          term: 'Połowa A: BGP Established, zero ogłoszeń Type-2',
          detail: 'Trasy Type-2 wymagają `feature nv overlay`, `nv overlay evpn`, aktywnego lokalnego MAC/ARP w VLAN z `vn-segment`, `evpn vni <l2vni> l2` z `rd`/`route-target` oraz `send-community extended` na KAŻDYM skoku eBGP/iBGP (łącznie ze Spine RR). Brak `send-community extended` wycina RT/RMAC/Encap.'
        },
        {
          term: 'Połowa B: Type-2 w tablicy BGP, lecz endpoint nieosiągalny',
          detail: 'Sprawdź dokładnie `show bgp l2vpn evpn <prefix>`: czy wpis ma znacznik `*>` (valid i best). Jeśli brak `>` (`inaccessible next-hop`), w globalnym underlay RIB brakuje `/32` zdalnego VTEP. Jeśli `*>` istnieje, ale brak wpisu w `show l2route evpn mac-ip all`, zawiódł import RT albo powiązanie L2VNI/L3VNI.'
        },
        {
          term: 'MAC-only vs MAC+IP Type-2 oraz sąsiedztwo RMAC',
          detail: 'Mostkowanie L2 potrzebuje wyłącznie trasy MAC-only Type-2 (`[2]:[0]:[0]:[48]:[MAC]:[0]:[0.0.0.0]`) zaimportowanej do L2VNI. Routing Symmetric IRB L3 wymaga trasy **MAC+IP Type-2** zaimportowanej do VRF najemcy (pasującej do L3VNI Export RT) z Extended Community **Router MAC (RMAC)** zdalnego VTEP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Pułapka `send-community extended` na Spine Route Reflector',
          detail: 'Jeśli Spine-1 RR pominie `send-community extended` w stronę Leaf-2, aktualizacje Type-2 z Leaf-1 docierają i są odbijane bez Route Target, Encapsulation Type 8 (VXLAN) oraz RMAC — przez co Leaf-2 po cichu je odrzuca lub nie importuje.'
        },
        {
          title: 'Brak lokalnej nauki hosta = brak generacji Type-2',
          detail: 'EVPN nigdy nie tworzy tras Type-2 z samej konfiguracji statycznej: źródłowy Leaf musi najpierw nauczyć się MAC w `show mac address-table` (oraz IP w `show ip arp` na Anycast SVI dla MAC+IP). Jeśli port serwera blokuje LACP/STP lub host milczy, nie powstaje żaden Type-2.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Dodanie `send-community extended` pod aktywnym peer-template lub sąsiadem BGP nie przywraca wstecznie wyciętych społeczności bez Route Refresh (`clear bgp l2vpn evpn * soft in`); unikaj twardego resetu `clear bgp *`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wykonaj `checkpoint pre-type2-policy` przed zmianą `evpn vni`, `send-community extended` czy `route-map`. Zweryfikuj jednego testowego hosta MAC/IP i zachowaj `rollback running-config checkpoint pre-type2-policy` dla natychmiastowego powrotu.'
        }
      ],
      cliTitles: [
        'Śledzenie generacji i propagacji Type-2 (MAC -> L2RIB -> BGP) (Simulated evidence)',
        'Na zdalnym Leaf: weryfikacja Bestpath, Communities, importu RT i FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): źródłowy Leaf eksportuje `[2]:[0]:[0]:[48]:[aabb.cc00.1010]:[32]:[10.20.10.50]` z `RT`, `Encap:VXLAN` i `Router MAC`; zdalny Leaf oznacza go `*>` bestpath, importuje do `l2route` oraz RIB VRF `TENANT-A` jako `/32` i programuje sąsiedztwo sprzętowe.',
      comparisonTable: {
        title: 'Podział awarii Type-2 MAC/IP w płaszczyznach Control i Data Plane',
        headers: ['Zaobserwowany dowód', 'Dokładne miejsce usterki', 'Wskazówka diagnostyczna', 'Właściwa naprawa'],
        rows: [
          ['Brak w źródłowym `show mac address-table`', 'Host/brzeg dostępu (L1–L4)', 'Port down, zawieszenie LACP, cichy host, zły VLAN', 'Napraw port/trunk lub wywołaj ruch/ARP hosta'],
          ['W `mac address-table`, brak w `l2route`', 'Lokalna konfiguracja EVPN/L2VNI', 'Brak `evpn vni <id> l2` lub `nv overlay evpn`', 'Skonfiguruj `nv overlay evpn` i `evpn vni <id> l2`'],
          ['Na źródłowym BGP, wycięte na zdalnym BGP', 'Sąsiad BGP / Spine RR', 'Brak `send-community extended` na peerze/RR', 'Dodaj `send-community extended` + `soft in` refresh'],
          ['Na zdalnym BGP bez `*>` (`invalid`)', 'Underlay Next-Hop', 'Brak `/32` zdalnego VTEP w globalnym RIB', 'Ogłoś `loopback1 /32` VTEP w underlay'],
          ['`*>` na zdalnym BGP, brak w VRF/L2RIB', 'Import RT / L3VNI', 'Niezgodność RT lub brak `associate-vrf` L3VNI', 'Ujednolić `route-target import` i powiązanie L3VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGP EVPN ma status `Established` z 0 odebranych prefiksów na Leaf-2, choć Leaf-1 posiada aktywne lokalne VM',
          causes: [
            'Spine Route Reflector pominął `send-community extended` (lub `send-community both`) pod `address-family l2vpn evpn`.',
            'Leaf-1 nie ma `evpn` -> `vni <l2vni> l2` -> `rd auto` / `route-target both auto`.'
          ],
          resolution: [
            'Uruchom `show bgp l2vpn evpn` na Leaf-1 i Spine-1, aby wskazać miejsce zatrzymania trasy Type-2 lub utraty Extended Communities.',
            'Dodaj `send-community extended` na wszystkich sąsiadach/szablonach EVPN i wykonaj `clear bgp l2vpn evpn * soft`.'
          ]
        },
        {
          symptom: '`show bgp l2vpn evpn` na Leaf-2 zawiera zdalną VM `10.20.10.50` (`[2]:...`), lecz ping z VM na Leaf-2 nie działa',
          causes: [
            'Trasa nie ma znacznika `*>` bestpath z powodu nieosiągalności next-hopa VTEP `10.10.1.11` w globalnej tablicy routingu Leaf-2.',
            'Trasa ma `*>` dla mostkowania L2, ale brakuje jej Export RT L3VNI najemcy lub `Router MAC` wymaganego dla Symmetric IRB L3.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn 10.20.10.50` pod kątem `inaccessible` next-hop oraz zweryfikuj `show ip route 10.10.1.11`.',
            'Potwierdź poprawny import zarówno L2VNI RT (MAC), jak i L3VNI RT (trasa hosta `/32`) w `l2route` oraz `show ip route vrf TENANT-A`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt potoku Type-2 end-to-end (MAC -> L2RIB -> BGP -> zdalny FIB)',
        objectives: [
          'Zlokalizować etap zatrzymania trasy Type-2 między lokalną nauką MAC a instalacją w zdalnym VRF FIB',
          'Odróżnić brak `send-community extended` od nierozwiązywalnego next-hopa VTEP'
        ],
        steps: [
          'Zweryfikuj źródłowy MAC (`show mac address-table`) oraz ARP (`show ip arp vrf`) na Leaf-1.',
          'Sprawdź `show l2route evpn mac-ip all` i `show bgp l2vpn evpn` na Leaf-1 oraz Spine-1 pod kątem `RT`, `Encap:VXLAN` i `Router MAC`.',
          'Na Leaf-2 potwierdź status `*>` bestpath, `show ip route <host>/32 vrf` oraz `show forwarding ipv4 route`.'
        ]
      },
      interviewQA: [
        {
          q: 'Co się stanie, jeśli na Spine Route Reflector pominiesz send-community extended dla address-family l2vpn evpn?',
          a: 'B1-B2: Spine obcina znaczniki i etykiety EVPN mówiące zdalnym Leafom, do którego VNI lub VRF należy dana trasa. Szczegóły Senior: EVPN przenosi Route Target, Encapsulation Type 8 (VXLAN), Router MAC oraz numery sekwencji MAC Mobility w BGP Extended Communities. Bez `send-community extended` (lub `both`) RR usuwa te społeczności, uniemożliwiając zdalnym Leafom import tras Type-2/3/5.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli show bgp l2vpn evpn pokazuje zdalną trasę Type-2 bez znacznika *> bestpath, co jest głównym podejrzanym?',
          a: 'B1-B2: Przełącznik nie wie, jak dotrzeć do adresu IP zdalnego VTEP wskazanego jako BGP next-hop. Szczegóły Senior: BGP wymaga rekurencyjnej osiągalności BGP Next-Hop (zwykle `loopback1` `/32` źródłowego Leaf) w globalnym underlay RIB. Jeśli ta trasa `/32` jest nieobecna lub odfiltrowana, BGP oznacza ścieżkę EVPN jako nieprawidłową (brak `>`), blokując L2RIB i FIB.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak trasa Type-2 MAC+IP może działać dla ruchu L2 w tym samym VLAN-ie, a zawodzić dla ruchu L3 Symmetric IRB między VLAN-ami?',
          a: 'B1-B2: Mostkowanie wymaga tylko znacznika MAC, natomiast routing potrzebuje znacznika VRF najemcy oraz Router MAC. Szczegóły Senior: W NX-OS Symmetric IRB trasa Type-2 MAC+IP przenosi dwa Route Targety — L2VNI RT i Export RT VRF L3VNI — oraz Router MAC (RMAC) zdalnego VTEP. Gdy L3VNI RT nie pasuje lub na L3VNI SVI brakuje `ip forward`, L2 działa, a L3 IRB zawodzi.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego host może być widoczny w show mac address-table na Leaf-1, a mimo to nie generować trasy Type-2 MAC+IP?',
          a: 'B1-B2: Sama nauka adresu MAC w L2 nie przekazuje EVPN adresu IP hosta, dopóki przełącznik nie pozna jego wpisu ARP. Szczegóły Principal: Trasa MAC-only Type-2 powstaje z nauki MAC L2 (`l2fm`), natomiast MAC+IP Type-2 wymaga aktywnego wpisu ARP/ND na lokalnym Anycast Gateway SVI (`ip arp` / `hmm`). Ciche urządzenia L2, brak Anycast SVI lub rozbieżności ARP tłumią ogłoszenie `/32`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 5. evpn5d2b-ts-type5-import-rt-mismatch
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-type5-import-rt-mismatch',
    {
      title: 'Префікс Type-5 анонсовано чисто, але його немає в VRF RIB/FIB: незбіг імпорту RT і L3VNI',
      designBrief:
        'Діагностуйте ситуацію, коли префікси EVPN Route Type-5 чисто відображаються у show bgp l2vpn evpn, але не потрапляють до клієнтської таблиці VRF RIB/FIB через незбіг Route-Target на імпорті, пастки Multi-AS auto-RT або відсутні привʼязки L3VNI.',
      overview:
        'Маршрут **EVPN Route Type-5 (IP Prefix Route, RFC 9136)** переносить зовнішні підмережі, маршрути за замовчуванням (`0.0.0.0/0`) та агреговані клієнтські префікси через фабрику VXLAN. Типова операційна загадка: `show bgp l2vpn evpn route-type 5` на Compute Leaf упевнено показує префікс Border Leaf зі статусом `*>` bestpath, але в `show ip route vrf TENANT-A` його немає. Оскільки маршрути Type-5 імпортуються в таблиці VRF виключно через **Route Target L3VNI** і розвʼязуються через **RMAC/next-hop L3VNI**, будь-який незбіг RT, помилка `auto` RT у Multi-AS чи пропуск `advertise l2vpn evpn` / `associate-vrf` зриває запис у VRF RIB.',
      keyConcepts: [
        {
          term: 'Пастка `route-target both auto evpn` у Multi-AS eBGP',
          detail: 'У NX-OS `route-target both auto evpn` формує RT як `<BGP_ASN>:<L3VNI>`. У **Multi-AS eBGP** overlay, де Border Leaf-1 має `AS 65199`, а Compute Leaf-1 — `AS 65101`, `auto` генерує `65199:50001` на Border і `65101:50001` на Compute, гарантуючи провал імпорту Type-5 без явних спільних RT (наприклад, `65000:50001`).'
        },
        {
          term: 'Обовʼязкові `advertise l2vpn evpn` у BGP VRF і `retain route-target all`',
          detail: 'Border Leaf мусить мати `advertise l2vpn evpn` у `router bgp -> vrf <name> -> address-family ipv4 unicast`, щоб перетворювати VRF IPv4-маршрути в EVPN Type-5. Натомість eBGP Spine без клієнтських VRF потребують `retain route-target all` під `address-family l2vpn evpn`, інакше вони викидають вхідні Type-5/Type-2.'
        },
        {
          term: 'Привʼязка `vni <l3vni>` у VRF та залежність від транзитного SVI',
          detail: 'Навіть при збігу RT Compute Leaf не запише маршрут Type-5 у VRF RIB/FIB, якщо `vrf context TENANT-A` не має `vni 50001`, `nve1` не має `member vni 50001 associate-vrf`, а транзитний L3VNI SVI не містить `vrf member TENANT-A` + `ip forward`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Тихе відкидання на eBGP Spine без `retain route-target all`',
          detail: 'Стандартний BGP відкидає маршрути VPN/EVPN, чиї Route Target не збігаються з жодним локальним VRF (`Automatic Route Filtering`). Оскільки Spine є транзитними вузлами без клієнтських VRF, відсутність `retain route-target all` на eBGP Spine призводить до тихого відхилення всіх маршрутів Type-5 від Border Leaf.'
        },
        {
          title: 'Gateway IP у Type-5 проти інкапсуляції Router MAC',
          detail: 'У Symmetric IRB NX-OS виставляє Gateway IP у Type-5 на `0.0.0.0`, BGP Next-Hop на VTEP `/32` Border Leaf, мітку L3VNI на `50001` і прикріплює Extended Community **Router MAC** Border Leaf. Якщо політика обрізає RMAC чи Spine змінює next-hop (без `next-hop-unchanged` в eBGP), VRF RIB чи FIB зазнає збою.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змінюйте явні `route-target` усередині живого VRF у робочі години без перевірки кожного Leaf і Border Leaf: розбіжні під час переходу RT обривають маршрут `0.0.0.0/0` для половини фабрики.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зніміть `checkpoint pre-rt-fix` на Border і Compute Leaf перед заміною `auto` RT на явні `AS:L3VNI` або додаванням `retain route-target all` на Spine. Тримайте `rollback running-config checkpoint pre-rt-fix` напоготові для миттєвого відновлення.'
        }
      ],
      cliTitles: [
        'Діагностика Type-5 у таблиці EVPN за його відсутності в VRF RIB (Simulated evidence)',
        'Виправлення явного Route-Target у Multi-AS і збереження на eBGP Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 0.0.0.0/0` показує `Extcommunity: RT:65000:50001 ENCAP:8 Router MAC:...`, `show ip route 0.0.0.0/0 vrf TENANT-A` встановлює Border VTEP `/32` через `Vlan3001` (`segid: 50001`), а апаратний FIB успішно програмується.',
      comparisonTable: {
        title: 'Чому Type-5 є в BGP EVPN, але не потрапляє в VRF RIB / FIB',
        headers: ['Симптом', 'Першопричина', 'Ключова ознака в CLI', 'Виправлення'],
        rows: [
          ['Type-5 є на Border, нема на eBGP Spine/Leaf', 'Відсутній `retain route-target all` на eBGP Spine', '0 префіксів у `show bgp l2vpn evpn` на Spine', 'Додайте `retain route-target all` на Spine'],
          ['Type-5 є в EVPN Leaf, нема в VRF RIB', 'Незбіг `auto` RT у Multi-AS (`65199:50001` проти `65101:50001`)', 'Звірте `RT:` у `show bgp l2vpn evpn` з `show run vrf`', 'Задайте однакові явні `route-target` (`65000:50001 evpn`)'],
          ['У VRF RIB є, ASIC/ping падає', 'Немає `member vni 50001 associate-vrf` чи `ip forward` на SVI', 'У `show nve vni` нема L3VNI або SVI down', 'Привʼяжіть `associate-vrf` та `ip forward` на L3VNI SVI'],
          ['Border Leaf не генерує Type-5', 'Пропущено `advertise l2vpn evpn` під BGP VRF', 'У `show bgp vrf TENANT-A` є, в `l2vpn evpn` нема', 'Додайте `advertise l2vpn evpn` у BGP VRF AF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Compute Leaf бачить `0.0.0.0/0` у `show bgp l2vpn evpn route-type 5`, але `show ip route vrf TENANT-A` не має маршруту за замовчуванням',
          causes: [
            'У Multi-AS eBGP фабриці налаштували `route-target both auto evpn`, через що Border Leaf (`AS 65199`) і Compute Leaf (`AS 65101`) отримали несумісні RT.',
            'Вхідний `route-map` або пропуск `vni 50001` усередині `vrf context TENANT-A` заблокував імпорт у VRF RIB.'
          ],
          resolution: [
            'Порівняйте `Extcommunity: RT:...` у `show bgp l2vpn evpn 0.0.0.0/0` із `route-target import` у `show running-config vrf TENANT-A`.',
            'Стандартизуйте явні `route-target import/export 65000:50001 evpn` на всіх Leaf та Border Leaf.'
          ]
        },
        {
          symptom: 'Border Leaf локально генерує зовнішні маршрути Type-5, але Compute Leaf ніколи не отримують їх через eBGP Spine',
          causes: [
            'eBGP Spine не мають `retain route-target all` під `address-family l2vpn evpn` і викидають маршрути з невідомими RT.',
            'eBGP Spine перезаписали BGP Next-Hop на власний IP Spine замість збереження VTEP `/32` Border Leaf (пропущено `next-hop-unchanged`).'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn` на Spine; якщо таблиця порожня, додайте `retain route-target all` під `address-family l2vpn evpn`.',
            'Переконайтеся, що `next-hop-unchanged` застосовано до всіх EVPN-сусідів на eBGP Spine.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Усунення збоїв імпорту Type-5 RT у Multi-AS і збереження на Spine',
        objectives: [
          'Звірити Extended Community RT маршруту Type-5 із локальною політикою імпорту VRF',
          'Перевірити роботу `retain route-target all` і `next-hop-unchanged` на eBGP Spine'
        ],
        steps: [
          'Перегляньте `show bgp l2vpn evpn route-type 5` на Border Leaf, Spine та Compute Leaf.',
          'Порівняйте анонсований `RT:<asn>:<l3vni>` із `show running-config vrf TENANT-A`.',
          'Замініть `auto` RT на явний `65000:50001 evpn` і переконайтеся, що `0.0.0.0/0` зʼявився у `show ip route vrf TENANT-A` із `segid: 50001`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому route-target both auto evpn ламає імпорт Type-5 у Multi-AS eBGP EVPN фабриці?',
          a: 'B1-B2: Оскільки `auto` підставляє власний номер AS кожного комутатора, вузли в різних AS створюють різні теги і відмовляються імпортувати маршрути одне одного. Деталі Senior: NX-OS формує `auto` RT як `<Local_ASN>:<VNI>`. У схемі Multi-AS, де кожен Leaf/Border має унікальний ASN, Border експортує `65199:50001`, а Compute імпортує `65101:50001`. Потрібні явні спільні RT (наприклад, `65000:50001`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому комутатори eBGP Spine мусять налаштовувати retain route-target all, хоча не несуть жодного клієнтського VRF?',
          a: 'B1-B2: Без цієї директиви BGP-комутатор без відповідних локальних VRF автоматично викидає маршрути EVPN замість передавати їх далі. Деталі Senior: BGP Automatic Route Filtering скидає маршрути VPN/EVPN, коли жоден локальний VRF не імпортує їхні Route Target. Оскільки Spine лишаються без клієнтських VRF, `retain route-target all` під `address-family l2vpn evpn` змушує Spine зберігати й передавати всі NLRI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо Compute Leaf отримує валідний маршрут *> Type-5 у show bgp l2vpn evpn, що ще може завадити йому потрапити до show ip route vrf?',
          a: 'B1-B2: У VRF або не збігаються імпортні Route Target, або бракує привʼязки L3VNI, або зламаний транзитний SVI L3VNI. Деталі Senior: Імпорт у VRF RIB потребує збігу `route-target import <x:y> evpn`, директиви `vni <l3vni>` у `vrf context`, активного `member vni <l3vni> associate-vrf` на `nve1` і робочого L3VNI SVI (`vrf member`, `ip forward`). Пропуск будь-якої ланки блокує VRF RIB.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо eBGP Spine забуде next-hop-unchanged при передачі маршрутів Type-5 до Compute Leaf?',
          a: 'B1-B2: Compute Leaf спробує побудувати тунель VXLAN на Spine замість Border Leaf, що покладе data plane. Деталі Principal: За замовчуванням eBGP виконує `next-hop-self`, перезаписуючи VTEP `/32` Border Leaf на IP інтерфейсу Spine і ламаючи інкапсуляцію VXLAN — тоді як Spine не мають інтерфейсу NVE і не здатні термінувати VXLAN.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Prefiks IP Type-5 rozgłoszony czysto, lecz nieobecny w VRF RIB/FIB: niezgodność importu RT i L3VNI',
      designBrief:
        'Diagnozuj sytuacje, w których prefiksy EVPN Route Type-5 widnieją poprawnie w show bgp l2vpn evpn, ale nie trafiają do tablicy VRF RIB/FIB najemcy z powodu niezgodności Route-Target na imporcie, pułapek Multi-AS auto-RT lub brakujących powiązań L3VNI.',
      overview:
        'Trasa **EVPN Route Type-5 (IP Prefix Route, RFC 9136)** rozgłasza zewnętrzne podsieci, trasy domyślne (`0.0.0.0/0`) i sumaryczne prefiksy najemców w całej fabryce VXLAN. Klasyczna zagadka operacyjna pojawia się, gdy `show bgp l2vpn evpn route-type 5` na Compute Leaf pokazuje prefiks z Border Leaf ze znacznikiem `*>` bestpath, ale w `show ip route vrf TENANT-A` prefiksu całkowicie brakuje. Ponieważ trasy Type-5 trafiają do tablic VRF wyłącznie przez **Route Target L3VNI** i rozwiązują się przez **RMAC/next-hop L3VNI**, każda niezgodność RT, pułapka `auto` RT w Multi-AS czy brak `advertise l2vpn evpn` / `associate-vrf` blokuje instalację w VRF RIB.',
      keyConcepts: [
        {
          term: 'Pułapka `route-target both auto evpn` w Multi-AS eBGP',
          detail: 'W NX-OS `route-target both auto evpn` buduje RT jako `<BGP_ASN>:<L3VNI>`. W overlayu **Multi-AS eBGP**, gdzie Border Leaf-1 ma `AS 65199`, a Compute Leaf-1 `AS 65101`, `auto` generuje `65199:50001` na Border i `65101:50001` na Compute — gwarantując błąd importu Type-5 bez jawnych wspólnych RT (np. `65000:50001`).'
        },
        {
          term: 'Obowiązkowe `advertise l2vpn evpn` w BGP VRF i `retain route-target all`',
          detail: 'Border Leaf musi mieć `advertise l2vpn evpn` w `router bgp -> vrf <name> -> address-family ipv4 unicast`, aby konwertować trasy VRF IPv4 na EVPN Type-5. Natomiast przełączniki eBGP Spine bez VRF najemców wymagają `retain route-target all` pod `address-family l2vpn evpn`, inaczej odrzucają przychodzące Type-5/Type-2.'
        },
        {
          term: 'Powiązanie `vni <l3vni>` z VRF i zależność od tranzytowego SVI',
          detail: 'Nawet przy zgodnych RT Compute Leaf nie zainstaluje trasy Type-5 w VRF RIB/FIB, jeśli `vrf context TENANT-A` nie definiuje `vni 50001`, `nve1` nie ma `member vni 50001 associate-vrf`, a L3VNI SVI nie posiada `vrf member TENANT-A` + `ip forward`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ciche odrzucanie na eBGP Spine bez `retain route-target all`',
          detail: 'Standardowy BGP odrzuca trasy VPN/EVPN, których Route Targety nie pasują do żadnego lokalnego VRF (`Automatic Route Filtering`). Ponieważ Spine są czystymi węzłami tranzytowymi bez VRF najemców, brak `retain route-target all` na eBGP Spine powoduje ciche odrzucenie wszystkich tras Type-5 z Border Leaf.'
        },
        {
          title: 'Gateway IP w Type-5 vs enkapsulacja Router MAC',
          detail: 'W Symmetric IRB NX-OS ustawia Gateway IP trasy Type-5 na `0.0.0.0`, BGP Next-Hop na VTEP `/32` Border Leaf, etykietę L3VNI na `50001` oraz dołącza Extended Community **Router MAC** Border Leaf. Jeśli polityka wytnie RMAC lub Spine nadpisze next-hop (brak `next-hop-unchanged` w eBGP), instalacja w VRF RIB lub FIB zawiedzie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zmieniaj jawnych `route-target` wewnątrz produkcyjnego VRF w godzinach pracy bez uprzedniej kontroli każdego Leaf i Border Leaf; niezgodne w trakcie zmiany RT zrywają trasę domyślną `0.0.0.0/0` w połowie fabryki.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-rt-fix` na Border i Compute Leaf przed zamianą `auto` RT na jawne `AS:L3VNI` lub dodaniem `retain route-target all` na Spine. Zachowaj `rollback running-config checkpoint pre-rt-fix` na potrzeby natychmiastowego powrotu.'
        }
      ],
      cliTitles: [
        'Diagnostyka Type-5 obecnego w tablicy EVPN, lecz brakującego w VRF RIB (Simulated evidence)',
        'Naprawa jawnego Route-Target w Multi-AS i retencji na eBGP Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 0.0.0.0/0` wyświetla `Extcommunity: RT:65000:50001 ENCAP:8 Router MAC:...`, `show ip route 0.0.0.0/0 vrf TENANT-A` instaluje Border VTEP `/32` przez `Vlan3001` (`segid: 50001`), a sprzętowy FIB programuje się poprawnie.',
      comparisonTable: {
        title: 'Dlaczego Type-5 istnieje w BGP EVPN, lecz zawodzi w VRF RIB / FIB',
        headers: ['Objaw', 'Przyczyna źródłowa', 'Kluczowa wskazówka w CLI', 'Naprawa'],
        rows: [
          ['Type-5 na Border, brak na eBGP Spine/Leaf', 'Brak `retain route-target all` na eBGP Spine', '0 prefiksów w `show bgp l2vpn evpn` na Spine', 'Skonfiguruj `retain route-target all` na Spine'],
          ['Type-5 w tablicy EVPN Leaf, brak w VRF RIB', 'Niezgodność `auto` RT w Multi-AS (`65199:50001` vs `65101:50001`)', 'Porównaj `RT:` w `show bgp l2vpn evpn` z `show run vrf`', 'Użyj identycznych jawnych `route-target` (`65000:50001 evpn`)'],
          ['VRF RIB ma trasę, ASIC/ping zrzuca', 'Brak `member vni 50001 associate-vrf` lub `ip forward` na SVI', '`show nve vni` bez L3VNI lub SVI down', 'Powiąż `associate-vrf` i `ip forward` na L3VNI SVI'],
          ['Border Leaf nie generuje Type-5', 'Brak `advertise l2vpn evpn` pod BGP VRF', '`show bgp vrf TENANT-A` ma trasę, `l2vpn evpn` jej nie ma', 'Dodaj `advertise l2vpn evpn` w BGP VRF AF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Compute Leaf widzi `0.0.0.0/0` w `show bgp l2vpn evpn route-type 5`, lecz `show ip route vrf TENANT-A` nie ma trasy domyślnej',
          causes: [
            'W fabryce Multi-AS eBGP skonfigurowano `route-target both auto evpn`, przez co Border Leaf (`AS 65199`) i Compute Leaf (`AS 65101`) wyznaczyły niezgodne RT.',
            'Przychodząca `route-map` lub brak `vni 50001` wewnątrz `vrf context TENANT-A` zablokowały import do VRF RIB.'
          ],
          resolution: [
            'Porównaj `Extcommunity: RT:...` w `show bgp l2vpn evpn 0.0.0.0/0` z `route-target import` w `show running-config vrf TENANT-A`.',
            'Ustandaryzuj jawne `route-target import/export 65000:50001 evpn` na wszystkich Leaf i Border Leaf.'
          ]
        },
        {
          symptom: 'Border Leaf generuje lokalnie zewnętrzne trasy Type-5, ale Compute Leafy nigdy ich nie otrzymują przez eBGP Spine',
          causes: [
            'Przełączniki eBGP Spine nie mają `retain route-target all` pod `address-family l2vpn evpn` i odrzucają trasy z nieznanymi RT.',
            'eBGP Spine nadpisały BGP Next-Hop własnym adresem IP Spine zamiast zachować VTEP `/32` Border Leaf (brak `next-hop-unchanged`).'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn` na Spine; jeśli jest puste, dodaj `retain route-target all` pod `address-family l2vpn evpn`.',
            'Upewnij się, że `next-hop-unchanged` obowiązuje wobec wszystkich sąsiadów EVPN na eBGP Spine.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozwiązywanie awarii importu Type-5 RT w Multi-AS i retencji na Spine',
        objectives: [
          'Zweryfikować Extended Community RT trasy Type-5 względem lokalnej polityki importu VRF',
          'Sprawdzić działanie `retain route-target all` i `next-hop-unchanged` na eBGP Spine'
        ],
        steps: [
          'Przeanalizuj `show bgp l2vpn evpn route-type 5` na Border Leaf, Spine oraz Compute Leaf.',
          'Porównaj rozgłoszony `RT:<asn>:<l3vni>` z `show running-config vrf TENANT-A`.',
          'Zamień `auto` RT na jawny `65000:50001 evpn` i potwierdź pojawienie się `0.0.0.0/0` w `show ip route vrf TENANT-A` z `segid: 50001`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego route-target both auto evpn psuje import Type-5 w fabryce Multi-AS eBGP EVPN?',
          a: 'B1-B2: Ponieważ `auto` używa własnego numeru AS każdego przełącznika, urządzenia w różnych AS tworzą różne tagi i nie importują nawzajem swoich tras. Szczegóły Senior: NX-OS wylicza `auto` RT jako `<Local_ASN>:<VNI>`. W projekcie Multi-AS, gdzie każdy Leaf/Border ma unikalny ASN, Border eksportuje `65199:50001`, a Compute importuje `65101:50001`. Niezbędne są jawne wspólne RT (np. `65000:50001`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego przełączniki eBGP Spine muszą mieć skonfigurowane retain route-target all mimo braku lokalnych VRF najemców?',
          a: 'B1-B2: Bez tego przełącznik BGP nieposiadający pasujących lokalnych VRF automatycznie wyrzuca trasy EVPN zamiast przekazywać je dalej. Szczegóły Senior: BGP Automatic Route Filtering odrzuca trasy VPN/EVPN, gdy żaden lokalny VRF nie importuje ich Route Targetów. Ponieważ Spine nie utrzymują VRF najemców, `retain route-target all` pod `address-family l2vpn evpn` nakazuje im zachować i rozgłaszać wszystkie NLRI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jeśli Compute Leaf odbiera poprawną trasę *> Type-5 w show bgp l2vpn evpn, co jeszcze może blokować jej wejście do show ip route vrf?',
          a: 'B1-B2: W VRF nie zgadzają się Route Targety importu, brakuje powiązania L3VNI albo tranzytowy SVI L3VNI jest uszkodzony. Szczegóły Senior: Import do VRF RIB wymaga zgodnego `route-target import <x:y> evpn`, `vni <l3vni>` w `vrf context`, aktywnego `member vni <l3vni> associate-vrf` na `nve1` oraz działającego L3VNI SVI (`vrf member`, `ip forward`). Brak dowolnego ogniwa blokuje VRF RIB.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, gdy eBGP Spine pominie next-hop-unchanged podczas rozgłaszania tras Type-5 do Compute Leaf?',
          a: 'B1-B2: Compute Leaf spróbuje zestawić tunel VXLAN do Spine zamiast do Border Leaf, co zerwie data plane. Szczegóły Principal: Domyślnie eBGP stosuje `next-hop-self`, nadpisując VTEP `/32` Border Leaf adresem IP styku Spine i niszcząc ścieżkę enkapsulacji VXLAN — tymczasem Spine nie ma interfejsu NVE i nie potrafi terminować VXLAN.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. evpn5d2b-ts-silent-host-arp-stale
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-silent-host-arp-stale',
    {
      title: 'Досяжність тихих хостів, розсинхронізація Suppress-ARP, застарілі MAC/ARP і Duplicate Freeze',
      designBrief:
        'Діагностуйте втрату звʼязку з тихими хостами, неузгоджений кеш розподіленого пригнічення ARP, застарілі віддалені записи MAC/ARP після міграції VM та заморожування duplicate-MAC у NX-OS 10.4(x).',
      overview:
        'Навіть коли underlay, NVE і BGP EVPN здорові на 100%, досяжність кінцевих точок ламається на **крайових випадках життєвого циклу ARP і MAC**. У промисловості виділяються три хронічні сценарії: **(1) Тихі хости** (контролери IPMI/iLO, пасивні резервні вузли кластерів, bare-metal), які мовчать, доки до них не звернуться; **(2) Перекіс кешу `suppress-arp`**, коли віддалений Leaf відповідає застарілими даними або не вивчає запис; та **(3) Заморожування при міграції VM / MAC Mobility**, коли швидкі коливання MAC через помилку тімінгу NIC або L2-петлю перевищують поріг NX-OS і блокують MAC у всій фабриці.',
      keyConcepts: [
        {
          term: 'Виявлення тихих хостів і поведінка gleaning',
          detail: 'Якщо тихий хост не шле GARP або трафік після старту, локальний Leaf не вивчає його MAC і IP — у EVPN немає маршруту Type-2. Коли віддалений клієнт звертається першим, цільовий Leaf має локально опитати хост через ARP/glean (або доставити широкомовний ARP через L2VNI при промаху `suppress-arp`).'
        },
        {
          term: 'Механіка кешу розподіленого `suppress-arp`',
          detail: 'З `suppress-arp` під `member vni <l2vni>` Leaf перехоплює широкомовний ARP-запит (ACL `arp-ether` у TCAM) і відповідає локально з L2RIB/ARP-кешу без флудингу у фабрику. Якщо хост змінює IP без GARP або перед увімкненням `suppress-arp` не виділено TCAM `arp-ether`, ARP тихо ламається.'
        },
        {
          term: 'Номери послідовностей MAC Mobility і заморожування Duplicate-MAC',
          detail: 'RFC 7432 збільшує **sequence number у MAC Mobility Extended Community** при кожному переїзді VM, щоб старі шляхи негайно поступалися. Якщо MAC стрибає між двома VTEP занадто часто (типово 5 разів за 180 с у NX-OS), система позначає його `duplicate` / `frozen` і припиняє оновлення.'
        }
      ],
      architectureDetails: [
        {
          title: 'Передумова нарізки TCAM для `suppress-arp`',
          detail: 'На платформах Nexus 9300-EX/FX/FX2/FX3/GX пригнічення ARP потребує ненульового регіону TCAM `arp-ether` (`hardware access-list tcam region arp-ether 256 double-wide`). Без нього NX-OS або відхиляє `suppress-arp`, або поводиться неузгоджено між Leaf.'
        },
        {
          title: 'Застарілий MAC/ARP після міграції VM без GARP',
          detail: 'Якщо VM переїхала з Leaf-1 на Leaf-2 без RARP/GARP (або пасивний кластерний VIP перемкнувся тихо), Leaf-1 продовжує анонсувати старий Type-2 до закінчення локального таймера MAC (типово 1800 с проти ARP 1500 с), створюючи асиметричний blackholing.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вимикайте `dup-host-mac-detection` назавжди як обхідний шлях для реальної L2-петлі або помилкового active-active бондингу сервера: це перетворить локальне блокування MAC на шторм CPU і Type-2 по всій фабриці.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `suppress-arp` чи `mac-address-table aging-time` на живому L2VNI перевірте TCAM (`show hardware access-list tcam region`) і збережіть `checkpoint pre-arp-fix`. Якщо `no suppress-arp` різко підвищить BUM-трафік, `rollback running-config checkpoint pre-arp-fix` миттєво поверне попередній режим.'
        }
      ],
      cliTitles: [
        'Перевірка кешу Suppress-ARP, регіону TCAM і стану тихого хоста (Simulated evidence)',
        'Виявлення заморожування Duplicate-MAC і застарілих номерів послідовностей (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip arp suppression-cache vlan 1010` збігається з `show l2route evpn mac-ip all` за ідентичними VTEP next-hop, TCAM `arp-ether` виділено (`256`), а `show l2route evpn mac all` не містить жодного запису `duplicate` / frozen.',
      comparisonTable: {
        title: 'Матриця аномалій тихих хостів, Suppress-ARP і MAC Mobility',
        headers: ['Шаблон збою', 'Першопричина', 'Команда діагностики', 'Точкове виправлення'],
        rows: [
          ['Тихий хост недосяжний на першому ping', 'Хост не передавав трафіку; Type-2 відсутній у EVPN', '`show ip arp` і `show mac address-table` на цільовому Leaf', 'Ініціюйте трафік із Leaf SVI (`ping <host> vrf`) або ввімкніть GARP'],
          ['`suppress-arp` відповідає старим MAC', 'Застарілий кеш пригнічення після тихого перемикання', '`show ip arp suppression-cache vlan <id>`', 'Очистіть старий запис або спровокуйте GARP з нового хоста'],
          ['ARP зникає при ввімкненні `suppress-arp`', 'Регіон TCAM `arp-ether` дорівнює 0', '`show hardware access-list tcam region`', 'Виділіть `arp-ether 256` (потрібен reload) або тимчасово `no suppress-arp`'],
          ['MAC заморожено (прапорець `duplicate`)', '5+ переїздів MAC за 180 с (бонд NIC або L2-петля)', '`show l2route evpn mac all` і `show logging`', 'Полагодьте LACP/active-standby сервера та зніміть блокування']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно переміщена VM або пасивний VIP відмовляють у трафіку кілька хвилин, доки їх не пропінгують локально з Leaf шлюзу',
          causes: [
            'Хост не надіслав GARP/RARP під час міграції, залишивши активними маршрут Type-2 і кеш `suppress-arp` старого Leaf.',
            'Тихий хост жодного разу не ініціював вихідний трафік після старту, тому фабрика не мала стану Type-2.'
          ],
          resolution: [
            'Перевірте `show ip arp suppression-cache vlan 1010` і `show l2route evpn mac-ip all` на обох Leaf, щоб знайти застарілий вказівник VTEP.',
            'Налаштуйте періодичний GARP/keepalive на кластерних VIP/тихих пристроях та узгодьте TCAM `arp-ether` і таймери.'
          ]
        },
        {
          symptom: 'Трафік VM періодично зупиняється по всій фабриці, а `show logging` фіксує події заморожування duplicate MAC',
          causes: [
            'Двопідключений сервер використовує `balance-rr` або хибний active-active тімінг NIC на два окремі Leaf без vPC.',
            'Випадкова L2-петля нижче Leaf закручує кадри з одним source MAC між двома Leaf, активуючи захист NX-OS.'
          ],
          resolution: [
            'Перевірте `show l2route evpn mac all` на наявність `duplicate` і `show mac address-table notification mac-move`, щоб знайти два порти коливання.',
            'Налаштуйте коректний LACP (`802.3ad`) у парі vPC або active-backup на сервері та скиньте стан duplicate.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит перекосу кешу Suppress-ARP і подій Duplicate MAC Freeze',
        objectives: [
          'Порівняти записи `show ip arp suppression-cache` із `show l2route evpn mac-ip all`',
          'Виявити й усунути причину duplicate-freeze без вимкнення захисту фабрики від петель'
        ],
        steps: [
          'Перевірте `show hardware access-list tcam region` щодо виділення `arp-ether` перед роботою з `suppress-arp`.',
          'Порівняйте `show ip arp suppression-cache vlan 1010` на Leaf-1 і Leaf-2 із номерами послідовностей у `show bgp l2vpn evpn`.',
          'Зімітуйте швидке перемикання MAC між двома портами, зафіксуйте `duplicate` у `show l2route evpn mac all` і виправте port-channel.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому тихий хост на Leaf VXLAN EVPN може бути недосяжним із віддалених Leaf, доки його не пропінгують локально з Leaf SVI?',
          a: 'B1-B2: Оскільки тихий хост не говорить першим, локальний Leaf не знає його MAC або IP і не анонсує їх у BGP EVPN. Деталі Senior: Маршрути Type-2 зʼявляються лише після локального вивчення MAC (`l2fm`) та IP (`arp`/`hmm`). Хоча віддалений ARP має дійти через Type-3 IMET при промаху `suppress-arp`, асиметричні потоки чи без-ARP обмін падають, доки локальний Leaf сам не зробить ARP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка апаратна передумова на комутаторах Nexus 9300 обовʼязкова перед увімкненням suppress-arp на L2VNI?',
          a: 'B1-B2: Комутатор мусить заздалегідь виділити памʼять TCAM під правила перехоплення ARP. Деталі Senior: Розподілене пригнічення ARP перехоплює широкомовні кадри ARP в апаратурі через регіон TCAM `arp-ether` (`hardware access-list tcam region arp-ether 256 double-wide`). За нульового розміру регіону програмування TCAM зазнає збою або вимагає перезавантаження після виділення.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як BGP EVPN миттєво оновлює застарілі записи MAC/ARP під час нормальної живої міграції vMotion?',
          a: 'B1-B2: Новий комутатор позначає маршрут вищим номером послідовності, щоб усі інші комутатори одразу замінили старий шлях. Деталі Senior: За RFC 7432 цільовий Leaf вивчає переміщений MAC (зазвичай із RARP/GARP гіпервізора), збільшує sequence number у MAC Mobility Extended Community (`seq: 1 -> 2`) і анонсує новий Type-2, змушуючи старий Leaf відкликати запис.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли NX-OS заморожує MAC-адресу як duplicate у EVPN, чому слід виправити сервер/порт, а не вимикати виявлення дублікатів?',
          a: 'B1-B2: Заморожування захищає мережу від реальної петлі чи зламаного бондингу сервера, які інакше затопили б BGP оновленнями. Деталі Principal: Швидкі почергові оновлення Type-2 між VTEP перевантажують CPU BGP/L2RIB і дестабілізують таблиці MAC по всій фабриці. Захист (типово 5 переїздів за 180 с) ізолює проблемний MAC, щоб ви безпечно виправили vPC/LACP або петлю.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Osiągalność cichych hostów, niespójność cache Suppress-ARP, nieaktualne MAC/ARP i Duplicate Freeze',
      designBrief:
        'Diagnozuj problemy cichych hostów, rozsynchronizowaną pamięć podręczną rozproszonego tłumienia ARP, nieaktualne zdalne wpisy MAC/ARP po migracji VM oraz zamrożenia duplicate-MAC w NX-OS 10.4(x).',
      overview:
        'Nawet przy w 100% zdrowym underlay, NVE i BGP EVPN łączność punktów końcowych załamuje się na **brzegowych przypadkach cyklu życia ARP i MAC**. W produkcji wyróżniają się trzy przewlekłe scenariusze: **(1) Ciche hosty** (kontrolery IPMI/iLO, pasywne węzły klastrów, serwery bare-metal), które milczą do pierwszego zapytania; **(2) Rozjazd cache `suppress-arp`**, gdy zdalny Leaf odpowiada nieaktualnymi danymi lub nie uczy się wpisu; oraz **(3) Zamrożenie po migracji VM / MAC Mobility**, gdy szybkie przeskoki MAC przez błędny teaming NIC lub pętlę L2 przekraczają próg NX-OS i blokują MAC w całej fabryce.',
      keyConcepts: [
        {
          term: 'Odkrywanie cichych hostów i mechanika gleaning',
          detail: 'Jeśli cichy host po starcie nie wysyła GARP ani ruchu, lokalny Leaf nie uczy się jego MAC ani IP — w EVPN nie istnieje trasa Type-2. Gdy zdalny klient odezwie się pierwszy, docelowy Leaf musi lokalnie wywołać ARP/glean (lub rozesłać zapytanie ARP przez L2VNI przy chybieniu `suppress-arp`).'
        },
        {
          term: 'Mechanika pamięci podręcznej rozproszonego `suppress-arp`',
          detail: 'Z `suppress-arp` pod `member vni <l2vni>` Leaf przechwytuje rozgłoszeniowe zapytania ARP (ACL `arp-ether` w TCAM) i odpowiada lokalnie z pamięci L2RIB/ARP bez zalewania fabryki. Gdy host zmieni IP bez GARP albo nie wydzielono TCAM `arp-ether` przed włączeniem `suppress-arp`, ARP po cichu przestaje działać.'
        },
        {
          term: 'Numery sekwencji MAC Mobility i zamrożenie Duplicate-MAC',
          detail: 'RFC 7432 zwiększa **sequence number w MAC Mobility Extended Community** przy każdym przeniesieniu VM, aby stare ścieżki ustępowały natychmiast. Jeśli MAC przeskakuje między dwoma VTEP zbyt często (domyślnie 5 razy w 180 s na NX-OS), system oznacza go jako `duplicate` / `frozen` i wstrzymuje aktualizacje.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymóg podziału TCAM dla `suppress-arp`',
          detail: 'Na platformach Nexus 9300-EX/FX/FX2/FX3/GX tłumienie ARP wymaga niezerowego regionu TCAM `arp-ether` (`hardware access-list tcam region arp-ether 256 double-wide`). Bez tego NX-OS odrzuca `suppress-arp` albo zachowuje się niespójnie między Leafami.'
        },
        {
          title: 'Nieaktualne MAC/ARP po migracji VM bez GARP',
          detail: 'Gdy VM przeniesie się z Leaf-1 na Leaf-2 bez wysłania RARP/GARP (lub pasywny VIP klastra przełączy się po cichu), Leaf-1 nadal rozgłasza stary Type-2 aż do wygaśnięcia lokalnego timera MAC (domyślnie 1800 s vs ARP 1500 s), powodując asymetryczny blackholing.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wyłączaj na stałe `dup-host-mac-detection` jako obejścia prawdziwej pętli L2 lub błędnego aktywno-aktywnego bondingu serwera: wyłączenie detekcji duplikatów zamienia lokalne zamrożenie MAC w burzę CPU i Type-2 w całej fabryce.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą `suppress-arp` lub `mac-address-table aging-time` na działającym L2VNI sprawdź TCAM (`show hardware access-list tcam region`) i utwórz `checkpoint pre-arp-fix`. Jeśli `no suppress-arp` gwałtownie podniesie ruch BUM, `rollback running-config checkpoint pre-arp-fix` natychmiast przywróci poprzedni tryb.'
        }
      ],
      cliTitles: [
        'Inspekcja pamięci Suppress-ARP, regionu TCAM i stanu cichego hosta (Simulated evidence)',
        'Wykrywanie zamrożenia Duplicate-MAC i nieaktualnych numerów sekwencji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip arp suppression-cache vlan 1010` zgadza się z `show l2route evpn mac-ip all` z identycznymi next-hopami VTEP, TCAM `arp-ether` jest wydzielony (`256`), a `show l2route evpn mac all` nie wykazuje żadnych wpisów `duplicate` / frozen.',
      comparisonTable: {
        title: 'Macierz anomalii cichych hostów, Suppress-ARP i MAC Mobility',
        headers: ['Wzorzec usterki', 'Przyczyna źródłowa', 'Polecenie diagnostyczne', 'Celowana naprawa'],
        rows: [
          ['Cichy host nieosiągalny przy pierwszym pingu', 'Host nie nadawał; brak Type-2 w EVPN', '`show ip arp` i `show mac address-table` na docelowym Leaf', 'Wyślij ruch z SVI Leaf (`ping <host> vrf`) lub włącz GARP'],
          ['`suppress-arp` odpowiada starym MAC', 'Nieaktualna pamięć tłumienia po cichym failover', '`show ip arp suppression-cache vlan <id>`', 'Wyczyść stary wpis lub wymuś GARP z nowego hosta'],
          ['ARP przestaje działać po włączeniu `suppress-arp`', 'Region TCAM `arp-ether` ustawiony na 0', '`show hardware access-list tcam region`', 'Wydziel `arp-ether 256` (wymaga reload) lub tymczasowo `no suppress-arp`'],
          ['MAC zamrożony (flaga `duplicate`)', '5+ przeskoków MAC w 180 s (bond NIC lub pętla L2)', '`show l2route evpn mac all` i `show logging`', 'Napraw LACP/active-standby serwera i odblokuj stan']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Świeżo zmigrowana VM lub pasywny VIP gubią ruch przez kilka minut, dopóki nie zostaną spingowane lokalnie z bramy Leaf',
          causes: [
            'Host nie wyemitował GARP/RARP przy migracji, pozostawiając aktywną trasę Type-2 i wpis `suppress-arp` na starym Leaf.',
            'Cichy host nigdy nie wysłał ruchu wychodzącego po starcie, więc fabryka nie miała żadnego stanu Type-2.'
          ],
          resolution: [
            'Zbadaj `show ip arp suppression-cache vlan 1010` i `show l2route evpn mac-ip all` na obu Leafach, aby wskazać przeterminowany wskaźnik VTEP.',
            'Skonfiguruj okresowy GARP/keepalive na VIP-ach klastrowych/cichych urządzeniach oraz dopasuj TCAM `arp-ether` i timery.'
          ]
        },
        {
          symptom: 'Ruch VM zatrzymuje się okresowo w całej fabryce, a `show logging` rejestruje zdarzenia zamrożenia duplicate MAC',
          causes: [
            'Serwer dual-homed używa `balance-rr` lub błędnego aktywno-aktywnego teamingu NIC do dwóch osobnych Leaf bez vPC.',
            'Przypadkowa pętla L2 poniżej Leaf zawraca ramki z tym samym źródłowym MAC między dwoma Leaf, wyzwalając detekcję NX-OS.'
          ],
          resolution: [
            'Sprawdź `show l2route evpn mac all` pod kątem `duplicate` oraz `show mac address-table notification mac-move`, aby wskazać dwa przełączające porty.',
            'Wymuś poprawny LACP (`802.3ad`) na parze vPC lub active-backup na serwerze, a następnie wyczyść stan duplicate.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt rozjazdu pamięci Suppress-ARP i zdarzeń Duplicate MAC Freeze',
        objectives: [
          'Porównać wpisy `show ip arp suppression-cache` z `show l2route evpn mac-ip all`',
          'Zidentyfikować i usunąć przyczynę duplicate-freeze bez wyłączania ochrony przed pętlami w fabryce'
        ],
        steps: [
          'Sprawdź `show hardware access-list tcam region` pod kątem przydziału `arp-ether` przed zaufaniem `suppress-arp`.',
          'Porównaj `show ip arp suppression-cache vlan 1010` na Leaf-1 i Leaf-2 z numerami sekwencji w `show bgp l2vpn evpn`.',
          'Zasymuluj szybkie przeskoki MAC między dwoma portami, zaobserwuj flagę `duplicate` w `show l2route evpn mac all` i napraw port-channel.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego cichy host na przełączniku Leaf VXLAN EVPN może być nieosiągalny ze zdalnych Leaf do momentu lokalnego pingu z SVI Leaf?',
          a: 'B1-B2: Ponieważ cichy host nie odzywa się jako pierwszy, jego lokalny Leaf nie poznaje jego MAC ani IP i nie ogłasza ich w BGP EVPN. Szczegóły Senior: Trasy Type-2 powstają dopiero po lokalnej nauce MAC (`l2fm`) i IP (`arp`/`hmm`). Choć zdalne zapytanie ARP powinno przejść przez Type-3 IMET przy chybieniu `suppress-arp`, ruch asymetryczny lub bez-ARP zawodzi, dopóki lokalny Leaf sam nie wyśle ARP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaki warunek sprzętowy na przełącznikach Nexus 9300 jest wymagany przed włączeniem suppress-arp na L2VNI?',
          a: 'B1-B2: Przełącznik musi wcześniej zarezerwować pamięć TCAM na reguły przechwytywania ARP. Szczegóły Senior: Rozproszone tłumienie ARP przechwytuje rozgłoszeniowe ramki ARP sprzętowo za pomocą regionu TCAM `arp-ether` (`hardware access-list tcam region arp-ether 256 double-wide`). Jeśli ten region ma rozmiar zero, programowanie TCAM zawodzi lub wymaga restartu po wydzieleniu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak BGP EVPN natychmiast rozwiązuje nieaktualne wpisy MAC/ARP podczas normalnej migracji na żywo vMotion?',
          a: 'B1-B2: Nowy przełącznik oznacza trasę wyższym numerem sekwencji, dzięki czemu wszystkie pozostałe przełączniki od razu zastępują starą ścieżkę. Szczegóły Senior: Zgodnie z RFC 7432 docelowy Leaf uczy się zmigrowanego MAC (zwykle z RARP/GARP hypervisora), inkrementuje sequence number w MAC Mobility Extended Community (`seq: 1 -> 2`) i ogłasza wyższy Type-2, wymuszając wycofanie starego wpisu.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy NX-OS zamraża adres MAC jako duplicate w EVPN, dlaczego należy naprawić serwer/port zamiast wyłączać detekcję duplikatów?',
          a: 'B1-B2: Zamrożenie chroni sieć przed rzeczywistą pętlą lub błędnym bondingiem serwera, który w przeciwnym razie zalałby BGP aktualizacjami. Szczegóły Principal: Szybko naprzemienne aktualizacje Type-2 między VTEP obciążają CPU BGP/L2RIB i destabilizują tablice MAC w całej fabryce. Detekcja duplikatów (domyślnie 5 przeskoków w 180 s) izoluje skaczący MAC, dając czas na bezpieczną naprawę vPC/LACP lub pętli.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. evpn5d2b-ts-mtu-pmtud-defective-ecmp
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-mtu-pmtud-defective-ecmp',
    {
      title: 'Малі пакети проходять, а великі падають: асиметричний MTU VXLAN, прогалини PMTUD і дефектний шлях ECMP',
      designBrief:
        'Діагностуйте частковий blackholing data plane, коли 64-байтні ping проходять, але TLS/SMB/БД зависають через 50–54 байти інкапсуляції VXLAN, зламаний PMTUD або один дефектний аплінк Spine ECMP.',
      overview:
        'Один із найпідступніших виробничих збоїв у фабриках VXLAN — **вибіркова втрата великих пакетів**: сесії SSH, ICMP `ping` і keepalive BGP працюють на 100%, тоді як TLS-рукостискання, запити до БД, iSCSI або NFS зависають. Цю картину створюють два механізми: **(1) Асиметрія MTU / сліпа зона PMTUD**, коли 50-байтний (або 54B із 802.1Q) зовнішній заголовок VXLAN перетворює стандартний 1500B кадр на **1550/1554 байти**, які тихо губляться на будь-якому лінку Spine/Leaf із MTU 1500 (бо VTEP виставляє `DF=1`, а внутрішні VM не отримують зовнішніх ICMP `Fragmentation Needed`); та **(2) Один дефектний шлях Spine ECMP**, коли 1 із 4 лінків Spine має помилки FCS/CRC, затухання оптики або хибний MTU і губить лише потоки конкретного 5-tuple / зовнішнього UDP source port.',
      keyConcepts: [
        {
          term: 'Точний накладний розмір VXLAN і мінімальний MTU Underlay',
          detail: 'RFC 7348 додає 14B Outer Eth + 20B Outer IPv4 + 8B Outer UDP + 8B VXLAN = **50 байтів** (54B із зовнішнім dot1q). Для стандартного корисного навантаження 1500B потрібен underlay MTU >= 1550B/1554B; для 9000B jumbo — **9216B** на кожному аплінку Leaf, порту Spine і vPC peer-link.'
        },
        {
          term: 'Чому PMTUD не спрацьовує крізь тунелі VXLAN',
          detail: 'VTEP Nexus 9000 інкапсулюють зовнішні пакети IPv4 з прапорцем `DF=1` і не фрагментують VXLAN в апаратурі. Якщо Spine скидає завеликий зовнішній пакет, Spine шле ICMP Type 3 Code 4 назад на **інкапсулюючий Leaf VTEP (`loopback1`)**, а НЕ на клієнтську VM — стек TCP якої зависає у `TCP Retransmission`.'
        },
        {
          term: 'Один дефектний лінк Spine ECMP і поляризація потоків',
          detail: 'Оскільки VXLAN хешує внутрішній 5-tuple у зовнішній UDP source port (`49152–65535`), усі пакети одного TCP-потоку йдуть **тим самим єдиним аплінком Spine**. Звичайний `ping` може потрапити на здоровий Spine-1, тоді як робочий HTTPS хешується на битий Spine-3 — даючи 0% втрат у базових тестах і 100% зависання частини користувачів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Глобальний `system jumbomtu 9216` проти явного L3 `mtu 9216`',
          detail: 'У NX-OS `system jumbomtu 9216` керує лише L2 switchport; маршрутизовані порти L3 Spine-Leaf (`no switchport`) мають за замовчуванням `mtu 1500`, якщо на них явно не прописано `mtu 9216` (і узгоджений MTU на SVI). Один порт Spine з дефолтним 1500 скине 25% усіх великих потоків у 4-Spine фабриці!'
        },
        {
          title: 'Полінкові зонди DF-bit і аудит лічильників оптичних помилок',
          detail: 'Щоб перевірити кожен шлях ECMP детерміновано без лотереї хешів, виконайте `ping <spine-p2p> df-bit packet-size 9188` окремо по кожному P2P-лінку Spine і перегляньте `show interface counters errors` разом із DOM Rx/Tx на всіх аплінках Spine.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змінюйте `mtu 9216` на живому лінку Spine-Leaf OSPF/IS-IS без перевірки парної сторони або попереднього дренажу: зміна MTU на льоту скидає сусідство OSPF (`EXSTART`) або створює blackholing IIH в IS-IS.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Ізолюючи підозрілий лінк Spine, спершу плавно здренуйте його (`ip ospf cost 65535` або BGP `shutdown`/`graceful-shutdown`), не висмикуйте волокно, зніміть `checkpoint pre-mtu-fix` і переконайтеся, що решта Spine стабільно прийняли навантаження.'
        }
      ],
      cliTitles: [
        'Полінковий зонд Jumbo DF-Bit і аудит помилок Spine ECMP (Simulated evidence)',
        'Перевірка узгодженого L3 MTU 9216 та Resilient ECMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): кожен P2P-аплінк Spine-Leaf звітує `MTU 9216 bytes`, `0` помилок CRC/FCS/input, здоровий оптичний Rx (`>-8 dBm`), а `ping <p2p-peer> df-bit packet-size 9188` проходить з `0% packet loss` через усі площини Spine.',
      comparisonTable: {
        title: 'Визначник симптомів MTU та дефектного ECMP',
        headers: ['Сигнатура симптому', 'Ймовірний дефект', 'Найшвидший тест ізоляції', 'Виправлення'],
        rows: [
          ['100% потоків >1450B зависають; 64B ping іде', 'Усі L3-порти Spine/Leaf лишилися на `mtu 1500`', '`ping <vtep> df-bit packet-size 1550` падає', 'Налаштуйте `mtu 9216` симетрично на всіх лінках Leaf/Spine'],
          ['~25% великих потоків зависає (1 із 4 Spine битий)', 'Один аплінк Spine на `mtu 1500` або CRC оптики', 'Полінковий `ping df-bit 9188` + `counters errors`', 'Здренуйте проблемний лінк Spine, вирівняйте MTU або замініть SFP/QSFP'],
          ['Лише окремі TCP-застосунки стають на ~1450B', 'VM MTU 1500 проти зовнішнього FW/WAN 1400B + блокований PMTUD', 'Тест `ping -M do -s 1472` проти `1372` із VM', 'Виправте ACL для ICMP Type 3 Code 4 або увімкніть TCP MSS clamping'],
          ['Поривчасті втрати на 1 лінку Spine при Elephant-потоках', 'Поляризація хешу ECMP / брак ентропії L4-портів', '`show interface Eth1/49-52 counters brief`', 'Увімкніть `source-destination port-included` + унікальний seed Spine/Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: '64-байтні ICMP ping проходять між усіма VM, але HTTPS/TLS і запити БД періодично зависають (~25% сесій)',
          causes: [
            'Один із чотирьох аплінків Spine (наприклад, Spine-3 `Ethernet1/51`) після заміни залишився на `mtu 1500`, тоді як інші три мають `mtu 9216`.',
            'Потоки, чий внутрішній 5-tuple хешується на Spine-3, пропускають дрібні TCP SYN/ACK і гублять 1550-байтні кадри даних TLS.'
          ],
          resolution: [
            'Виконайте `show interface Ethernet1/49-52 | include MTU` і протестуйте кожен P2P-лінк Spine напряму через `ping <p2p> df-bit packet-size 9188`.',
            'Здренуйте невідповідний лінк, виставте `mtu 9216` з обох боків Leaf і Spine та підтвердьте сусідство OSPF/IS-IS і проходження jumbo-зонду.'
          ]
        },
        {
          symptom: 'Усі аплінки Spine показують `MTU 9216`, проте ~25% потоків тенантів потерпають від випадкових повторних передач TCP',
          causes: [
            'Брудний торець волокна або деградуючий трансивер QSFP28 на одному лінку Spine ECMP вносить помилки FCS/CRC без падіння лінка.',
            'Оскільки VXLAN фіксує привʼязку кожного потоку до одного шляху ECMP, уражені сесії постійно йдуть через битий лінк.'
          ],
          resolution: [
            'Перегляньте `show interface counters errors` і `show interface transceiver details` на всіх лінках Spine-Leaf щодо зростання `CRC` / `in-err` чи слабкого Rx.',
            'Плавно здренуйте трафік із деградованого лінка (`ip ospf cost 65535` або `shutdown`), очистіть або замініть оптику та патч-корд.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявлення єдиного дефектного лінка Spine ECMP та асиметрії MTU VXLAN',
        objectives: [
          'Перевірити наскрізний L3 MTU 9216 байтів на кожному шляху Spine-Leaf',
          'Ізолювати єдиний деградований шлях ECMP за допомогою полінкових DF-bit тестів і лічильників помилок'
        ],
        steps: [
          'Перевірте `show interface Ethernet1/49-52 | include MTU` і `counters errors` на Leaf та Spine.',
          'Виконайте `ping <spine-p2p> df-bit packet-size 9188` окремо до кожного сусіда Spine.',
          'Порівняйте здорову таблицю 4-Spine ECMP із деградованим лінком і відпрацюйте плавний дренаж OSPF/BGP перед ремонтом оптики.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому малі 64-байтні ping проходять крізь фабрику VXLAN, тоді як великі передачі HTTPS або баз даних зависають?',
          a: 'B1-B2: Малі пакети вміщуються в 1500-байтний лінк навіть із доданими заголовками VXLAN, тоді як повні 1500-байтні пакети перевищують межу і губляться. Деталі Senior: RFC 7348 додає 50 байтів (54 з dot1q) до кожного внутрішнього кадру Ethernet, збільшуючи 1500B пакет VM до 1550B. Оскільки Nexus VTEP ставить `DF=1` і не фрагментує VXLAN, будь-який лінк Spine/Leaf на `mtu 1500` мовчки скидає великі пакети, пропускаючи 64B ping.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому стандартний Path MTU Discovery (PMTUD) не рятує VM тенантів, коли Spine у underlay скидає завеликі пакети VXLAN?',
          a: 'B1-B2: Spine повертає повідомлення про помилку IP-адресі Leaf-комутатора, а не самій VM, яка надіслала початковий пакет. Деталі Senior: Коли маршрутизатор underlay скидає 1550B зовнішній пакет VXLAN (`DF=1`), він шле ICMP Type 3 Code 4 (Fragmentation Needed) на зовнішню адресу джерела — `loopback1` VTEP Leaf. Leaf не транслює цю зовнішню ICMP-помилку у внутрішній VRF тенанта, і стек TCP VM зависає на ретрансмісіях 1500B.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як одне пошкоджене волокно чи хибний MTU лише на 1 із 4 Spine призводить до збою тільки частини потоків VM?',
          a: 'B1-B2: VXLAN хешує кожну розмову на один конкретний шлях через Spine, тому ламаються лише потоки, що потрапили на несправний Spine. Деталі Senior: Leaf VTEP хешують внутрішній 5-tuple у зовнішній UDP source port (`49152–65535`), детерміновано закріплюючи кожну TCP-сесію за одним аплінком Spine для уникнення перестановки пакетів. Якщо 1 із 4 лінків Spine має `mtu 1500` чи помилки CRC, 25% сесій падають, поки звичайні ping іншим хешем чисті.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому операційна небезпека налаштування system jumbomtu 9216 на NX-OS із припущенням, що лінки Spine-Leaf тепер підтримують Jumbo-кадри?',
          a: 'B1-B2: `system jumbomtu` змінює лише порти Layer 2; маршрутизовані Layer 3 лінки Spine-Leaf лишаються на 1500 байтах, доки їх не налаштувати окремо. Деталі Principal: Підключення underlay Spine-Leaf використовують `no switchport` (маршрутизовані L3-інтерфейси), які ігнорують `system jumbomtu` і працюють із `mtu 1500`. Необхідно явно задавати `mtu 9216` на кожному L3-аплінку та перевіряти сусідство OSPF/IS-IS (ніколи не приховуючи проблему через `ip ospf mtu-ignore`).',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Małe pakiety przechodzą, a duże znikają: asymetryczne MTU VXLAN, luki PMTUD i wadliwa ścieżka ECMP',
      designBrief:
        'Diagnozuj częściowe czarne dziury data plane, w których 64-bajtowy ping przechodzi, podczas gdy transfery TLS/SMB/DB wiszą przez 50–54 bajty narzutu VXLAN, zepsute PMTUD lub pojedynczy wadliwy uplink Spine ECMP.',
      overview:
        'Jedną z najbardziej mylących awarii produkcyjnych w fabrykach VXLAN jest **selektywna utrata dużych pakietów**: sesje SSH, ICMP `ping` i keepalive BGP działają w 100%, podczas gdy uzgadnianie TLS, zapytania baz danych, iSCSI lub NFS zawieszają się. Wywołują ją dwa mechanizmy: **(1) Asymetria MTU / ślepy punkt PMTUD**, gdzie 50-bajtowy (lub 54B z 802.1Q) zewnętrzny nagłówek VXLAN powiększa standardową ramkę 1500B do **1550/1554 bajtów**, co po cichu ginie na dowolnym łączu Spine/Leaf zostawionym na MTU 1500 (ponieważ VTEP ustawia `DF=1`, a VM nie dostają zewnętrznego ICMP `Fragmentation Needed`); oraz **(2) Pojedyncza wadliwa ścieżka Spine ECMP**, gdzie 1 z 4 łącz Spine ma błędy FCS/CRC, tłumienie optyki albo błędne MTU i gubi wyłącznie przepływy o określonym 5-tuple / zewnętrznym porcie źródłowym UDP.',
      keyConcepts: [
        {
          term: 'Dokładny narzut enkapsulacji VXLAN i minimalne MTU Underlay',
          detail: 'RFC 7348 dodaje 14B Outer Eth + 20B Outer IPv4 + 8B Outer UDP + 8B VXLAN = **50 bajtów** (54B z zewnętrznym dot1q). Obsługa standardowego ładunku 1500B wymaga MTU underlay >= 1550B/1554B; obsługa ramek jumbo 9000B wymaga **9216B** na każdym uplinku Leaf, porcie Spine i vPC peer-link.'
        },
        {
          term: 'Dlaczego PMTUD zawodzi przez tunele VXLAN',
          detail: 'VTEP Nexus 9000 enkapsulują zewnętrzne pakiety IPv4 z flagą `DF=1` i nigdy nie fragmentują VXLAN sprzętowo. Gdy Spine odrzuci zbyt duży pakiet zewnętrzny, odsyła ICMP Type 3 Code 4 do **enkapsulującego Leaf VTEP (`loopback1`)**, a NIE do VM najemcy — której stos TCP wisi w `TCP Retransmission`.'
        },
        {
          term: 'Pojedyncze wadliwe łącze Spine ECMP i polaryzacja przepływów',
          detail: 'Ponieważ VXLAN haszuje wewnętrzne 5-tuple do zewnętrznego portu źródłowego UDP (`49152–65535`), każdy pakiet danej sesji TCP podąża **tą samą pojedynczą ścieżką Spine**. Zwykły `ping` może trafić na zdrowy Spine-1, podczas gdy produkcyjny HTTPS trafia na uszkodzony Spine-3 — dając 0% strat w prostych testach i 100% zawieszeń u części użytkowników.'
        }
      ],
      architectureDetails: [
        {
          title: 'Globalne `system jumbomtu 9216` vs jawne L3 `mtu 9216`',
          detail: 'W NX-OS `system jumbomtu 9216` dotyczy wyłącznie portów L2 switchport; trasowane porty L3 Spine-Leaf (`no switchport`) startują z domyślnym `mtu 1500`, dopóki jawnie nie ustawi się na nich `mtu 9216` (oraz spójnego MTU na SVI). Jeden port Spine z domyślnym 1500 zrzuci 25% dużych przepływów w fabryce z 4 Spine!'
        },
        {
          title: 'Testy DF-bit per łącze i audyt liczników błędów optycznych',
          detail: 'Aby sprawdzić każdą ścieżkę ECMP deterministycznie bez losowania haszy, uruchom `ping <spine-p2p> df-bit packet-size 9188` osobno na każdym łączu P2P Spine i przejrzyj `show interface counters errors` oraz DOM Rx/Tx na wszystkich uplinkach Spine.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zmieniaj `mtu 9216` na żywym łączu Spine-Leaf OSPF/IS-IS bez uzgodnienia drugiej strony lub wcześniejszego drenażu: zmiana MTU w locie zrywa sąsiedztwo OSPF (`EXSTART`) lub powoduje blackholing IIH w IS-IS.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Izolując podejrzane łącze Spine, najpierw wykonaj jego kontrolowany drenaż (`ip ospf cost 65535` lub BGP `shutdown`/`graceful-shutdown`), nie wyciągaj światłowodu na ślepo, zapisz `checkpoint pre-mtu-fix` i upewnij się, że pozostałe Spine przejęły ruch stabilnie.'
        }
      ],
      cliTitles: [
        'Test Jumbo DF-Bit per łącze i audyt błędów Spine ECMP (Simulated evidence)',
        'Weryfikacja spójnego L3 MTU 9216 i Resilient ECMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): każdy uplink P2P Spine-Leaf raportuje `MTU 9216 bytes`, `0` błędów CRC/FCS/input, prawidłową moc optyczną Rx (`>-8 dBm`), a `ping <p2p-peer> df-bit packet-size 9188` przechodzi z `0% packet loss` przez wszystkie płaszczyzny Spine.',
      comparisonTable: {
        title: 'Klasyfikator objawów MTU i wadliwego ECMP',
        headers: ['Sygnatura objawu', 'Prawdopodobna usterka', 'Najszybszy test izolacji', 'Naprawa'],
        rows: [
          ['100% przepływów >1450B wisi; 64B ping działa', 'Wszystkie porty L3 Spine/Leaf zostawione na `mtu 1500`', '`ping <vtep> df-bit packet-size 1550` zawodzi', 'Skonfiguruj `mtu 9216` symetrycznie na wszystkich łączach Leaf/Spine'],
          ['~25% dużych przepływów staje (1 z 4 Spine uszkodzony)', 'Pojedynczy uplink Spine na `mtu 1500` lub CRC optyki', 'Test `ping df-bit 9188` per Spine + `counters errors`', 'Zdrenuj wadliwe łącze Spine, wyrównaj MTU lub wymień SFP/QSFP'],
          ['Tylko wybrane aplikacje TCP stają przy ~1450B', 'VM MTU 1500 vs zewnętrzny FW/WAN 1400B + blokada PMTUD', 'Test `ping -M do -s 1472` vs `1372` z VM', 'Popraw ACL dla ICMP Type 3 Code 4 lub ustaw TCP MSS clamping'],
          ['Chwilowe straty na 1 łączu Spine przy ruchach Elephant', 'Polaryzacja hasza ECMP / brak entropii portów L4', '`show interface Eth1/49-52 counters brief`', 'Włącz `source-destination port-included` + unikalny seed Spine/Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: '64-bajtowe pingi ICMP przechodzą między wszystkimi VM, ale połączenia HTTPS/TLS i baz danych okresowo wiszą (~25% sesji)',
          causes: [
            'Jeden z czterech uplinków Spine (np. Spine-3 `Ethernet1/51`) po wymianie pozostał na `mtu 1500`, podczas gdy trzy pozostałe mają `mtu 9216`.',
            'Przepływy, których wewnętrzne 5-tuple haszuje się na Spine-3, przepuszczają krótkie TCP SYN/ACK i tracą 1550-bajtowe ramki danych TLS.'
          ],
          resolution: [
            'Uruchom `show interface Ethernet1/49-52 | include MTU` i przetestuj każde łącze P2P Spine bezpośrednio przez `ping <p2p> df-bit packet-size 9188`.',
            'Zdrenuj niezgodne łącze, ustaw `mtu 9216` po obu stronach Leaf i Spine oraz potwierdź sąsiedztwo OSPF/IS-IS i test jumbo.'
          ]
        },
        {
          symptom: 'Wszystkie uplinki Spine wykazują `MTU 9216`, ale ~25% przepływów najemców ma losowe retransmisje TCP i niską przepustowość',
          causes: [
            'Zabrudzone włókno lub uszkodzony transceiver QSFP28 na jednym łączu Spine ECMP wprowadza błędy FCS/CRC bez rozłączenia linku.',
            'Ponieważ VXLAN przypina dany przepływ do jednej ścieżki ECMP, dotknięte sesje stale trafiają na zdegradowane łącze.'
          ],
          resolution: [
            'Sprawdź `show interface counters errors` i `show interface transceiver details` na każdym łączu Spine-Leaf pod kątem rosnących `CRC` / `in-err` lub słabego Rx.',
            'Kontrolowanie zdrenuj ruch z uszkodzonego łącza (`ip ospf cost 65535` lub `shutdown`), wyczyść albo wymień optykę i patchcord.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykrywanie pojedynczego wadliwego łącza Spine ECMP i asymetrycznej luki MTU VXLAN',
        objectives: [
          'Zweryfikować spójne L3 MTU 9216 bajtów na każdej ścieżce Spine-Leaf',
          'Wyizolować jedno zdegradowane łącze ECMP za pomocą testów DF-bit per łącze i liczników błędów'
        ],
        steps: [
          'Sprawdź `show interface Ethernet1/49-52 | include MTU` oraz `counters errors` na obu Leafach i Spine.',
          'Wykonaj `ping <spine-p2p> df-bit packet-size 9188` indywidualnie do każdego sąsiada Spine.',
          'Porównaj zdrową tablicę 4-Spine ECMP ze zdegradowanym łączem i przećwicz łagodny drenaż OSPF/BGP przed wymianą optyki.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego małe 64-bajtowe pingi przechodzą przez fabrykę VXLAN, podczas gdy duże transfery HTTPS lub baz danych zawieszają się?',
          a: 'B1-B2: Małe pakiety mieszczą się w 1500-bajtowym łączu nawet z dodanymi nagłówkami VXLAN, natomiast pełne pakiety 1500-bajtowe przekraczają limit i są zrzucane. Szczegóły Senior: RFC 7348 dodaje 50 bajtów (54 z dot1q) do każdej wewnętrznej ramki Ethernet, powiększając pakiet 1500B VM do 1550B. Ponieważ Nexus VTEP ustawia `DF=1` i nie fragmentuje VXLAN, każde łącze Spine/Leaf z `mtu 1500` po cichu odrzuca duże pakiety, przepuszczając 64B ping.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego standardowe Path MTU Discovery (PMTUD) nie ratuje maszyn VM najemców, gdy Spine w underlay odrzuca zbyt duże pakiety VXLAN?',
          a: 'B1-B2: Spine odsyła komunikat błędu do adresu IP przełącznika Leaf, a nie do VM, która wysłała oryginalny pakiet. Szczegóły Senior: Gdy router underlay zrzuca 1550B zewnętrzny pakiet VXLAN (`DF=1`), wysyła ICMP Type 3 Code 4 (Fragmentation Needed) na zewnętrzny adres źródłowy — `loopback1` VTEP Leaf. Leaf nie tłumaczy tego zewnętrznego błędu ICMP do wewnętrznego VRF najemcy, więc stos TCP VM zawiesza się na retransmisjach 1500B.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak pojedynczy uszkodzony światłowód lub błędne MTU na zaledwie 1 z 4 Spine może psuć tylko część przepływów VM?',
          a: 'B1-B2: VXLAN haszuje każdą sesję na jedną konkretną ścieżkę przez Spine, więc psują się tylko przepływy trafiające na wadliwy Spine. Szczegóły Senior: Leaf VTEP haszują wewnętrzne 5-tuple do zewnętrznego portu źródłowego UDP (`49152–65535`), deterministycznie przypinając każdą sesję TCP do jednego uplinku Spine dla zachowania kolejności pakietów. Jeśli 1 z 4 łącz Spine ma `mtu 1500` lub błędy CRC, 25% sesji zawodzi całkowicie, mimo czystych testów ping w innym koszyku hasza.',
          difficulty: 'Senior'
        },
        {
          q: 'Na czym polega ryzyko operacyjne ustawienia system jumbomtu 9216 w NX-OS i założenia, że łącza Spine-Leaf obsługują już ramki Jumbo?',
          a: 'B1-B2: `system jumbomtu` zmienia wyłącznie porty warstwy 2; trasowane łącza warstwy 3 Spine-Leaf pozostają na 1500 bajtach, dopóki nie skonfigurujesz ich osobno. Szczegóły Principal: Łącza underlay Spine-Leaf używają `no switchport` (trasowane interfejsy L3), które ignorują `system jumbomtu` i domyślnie pracują z `mtu 1500`. Trzeba jawnie ustawić `mtu 9216` na każdym łączu L3 i zweryfikować sąsiedztwo OSPF/IS-IS (nigdy nie maskując rozbieżności przez `ip ospf mtu-ignore`).',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 8. evpn5d2b-ts-firewall-server-trunk-green
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-firewall-server-trunk-green',
    {
      title: 'Моніторинг зелений, але сервіс не працює: асиметрія Stateful NGFW, бондинг серверів і NIC Offload',
      designBrief:
        'Вирішуйте виробничі інциденти, коли вся телеметрія фабрики Nexus EVPN зелена, але застосунки відмовляють через асиметричні зворотні шляхи stateful firewall, пропущені VLAN або помилки бондингу ESXi/Linux чи NIC VXLAN/TSO offload.',
      overview:
        'У зрілих фабриках EVPN найдовші інциденти P1 виникають тоді, коли **рівні 1–13 на Nexus 9000 абсолютно зелені** (`nve1` Up, Type-2/Type-5 чисті, лічильники ASIC ростуть), але сервіс лежить. Рівні 14–17 — межа між Border/Compute Leaf, **stateful Next-Generation Firewalls (NGFW)**, **бондингом гіпервізора/Linux** та **апаратним offload мережевих карт** — створюють непомітні скидання, яких мережевий моніторинг не бачить.',
      keyConcepts: [
        {
          term: 'Обхід Stateful Firewall на зворотному шляху (асиметрія)',
          detail: 'Коли дві зони безпеки ділять один VRF з Anycast Gateway на Leaf або коли трафік заходить через active/standby NGFW, а повертається напряму через EVPN Border Leaf / Distributed Anycast Gateway в обхід екрана, NGFW скидає `SYN-ACK` чи пакети середини сесії як **out-of-state / non-SYN**.'
        },
        {
          term: 'Бондинг LACP сервера та пропуски VLAN на транку',
          detail: 'Порт-канал Leaf vPC у `mode active`, підключений до Linux `active-backup` бонда або ESXi vSwitch `Route based on originating virtual port`, переводить одне плече в suspend (`I` / individual) або губить половину MAC. Так само додавання `vlan 1020` на Leaf без VLAN 1020 у порт-групі ESXi чи Linux `8021q` миттєво блокує застосунок.'
        },
        {
          term: 'Помилки NIC VXLAN / TSO / GRO Checksum Offload',
          detail: 'Окремі драйвери серверних NIC 25G/100G псують контрольні суми зовнішніх/внутрішніх заголовків при поєднанні VXLAN або вкладеного overlay (Kubernetes/NSX/OVS поверх Nexus VXLAN) з **апаратним TSO/GSO/VXLAN offload**, через що отримувач відкидає пакети з битим TCP/UDP checksum попри чисті лічильники комутатора.'
        }
      ],
      architectureDetails: [
        {
          title: 'Забезпечення симетричного транзиту безпеки окремими VRF',
          detail: 'Ніколи не розміщуйте зовнішню підмережу та захищену серверну підмережу в одному VRF без примусового проходу через екран: Nexus Distributed Anycast Gateway завжди скорочує внутрішній трафік VRF напряму між Leaf, минаючи NGFW на зворотному шляху. Розводьте зони в окремі EVPN VRF (`TENANT-EXT` і `TENANT-APP`), замкнені на NGFW.'
        },
        {
          title: 'vPC `lacp suspend-individual` і діагностика крайових портів',
          detail: 'Перевіряйте `show port-channel summary` і `show lacp neighbor` на обох vPC Leaf: якщо сервер не шле LACP PDU (`0` Rx PDU), опція `no lacp suspend-individual` (доречна лише для PXE) маскує зламаний бонд, залишаючи одне плече `(I)` при втраті зворотних пакетів через партнера.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не перемикайте `lacp suspend-individual` або режим бондингу сервера (`mode=802.3ad` проти `active-backup`) віддалено через той самий інтерфейс без out-of-band консолі/iLO/IPMI — розбіжність миттєво ізолює сервер.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед правкою route leaking на Border/NGFW або списку VLAN на серверному порт-каналі зніміть `checkpoint pre-edge-fix` у NX-OS та експортуйте знімок політики NGFW для атомарного відкату.'
        }
      ],
      cliTitles: [
        'Перевірка серверного LACP, транкових VLAN і межі VRF для NGFW (Simulated evidence)',
        'Перевірка симетричного транзиту Multi-VRF NGFW та чистого vPC LACP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel summary` показує `(P)` на обох vPC Leaf з активним двостороннім обміном LACP PDU, `show interface port-channel 101 trunk` пропускає `1010,1020`, а маршрути між `TENANT-APP` і `TENANT-EXT` симетрично йдуть через транзитний VIP NGFW.',
      comparisonTable: {
        title: 'Крайові збої, коли моніторинг фабрики Nexus EVPN на 100% зелений',
        headers: ['Рівень збою', 'Симптом', 'Ознака на Nexus + хості', 'Виправлення'],
        rows: [
          ['L15 Stateful NGFW', 'TCP SYN проходить FW; SYN-ACK скинуто', 'Обидві підмережі в одному VRF -> прямий IRB shortcut на Leaf', 'Розділіть зони на окремі VRF, звʼязані через NGFW'],
          ['L16 Серверний LACP', '50% втрат пакетів або 1 лінк мертвий', '`show port-channel summary` показує `(I)` або 0 Rx LACP PDU', 'Узгодьте `802.3ad` (`lacp mode active`) на сервері й обох vPC Leaf'],
          ['L16 Транк гіпервізора', 'Leaf знає MAC на хибному/іншому порту', '`show int po101 trunk` має VLAN, у ESXi/Linux VLAN відсутній', 'Додайте VLAN ID у порт-групу vSwitch / інтерфейс Linux `8021q`'],
          ['L16 NIC Offload', 'Лічильники комутатора чисті; застосунок рве TCP', '`tcpdump` показує битий checksum / завеликі TSO кадри', 'Вимкніть `tx-udp_tnl-segmentation` / оновіть прошивку NIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти досягають веб-рівня лише після вимкнення stateful-інспекції, тоді як маршрути VRF і NVE на Nexus виглядають ідеально',
          causes: [
            'Підмережі Web і App опинилися в одному EVPN VRF (`TENANT-PROD`), через що Distributed Anycast Gateway маршрутизував зворотні відповіді напряму Leaf-to-Leaf в обхід екрана.',
            'Active-Active Border Leaf асиметрично оголошували зовнішні маршрути, поки трафік виходив через інше шасі NGFW.'
          ],
          resolution: [
            'Перевірте `show ip route <src> vrf TENANT-PROD` на цільовому Leaf; якщо next-hop вказує на віддалений Compute Leaf замість NGFW, рознесіть зони безпеки у різні VRF.',
            'Переконайтеся, що прямий і зворотний потоки проходять через один логічний NGFW (HA active/standby VIP або кластер зі state-sync).'
          ]
        },
        {
          symptom: 'Нова VM у VLAN 1020 провалює всі мережеві тести, хоча `show nve vni 201020` і BGP EVPN у стані Up',
          causes: [
            'Транк порт-каналу сервера пропускав лише `1010`, забувши `1020` на одному з vPC Leaf або на vSwitch ESXi/KVM.',
            'Linux `bond0` працює в `active-backup` проти Nexus vPC у режимі LACP `mode active`.'
          ],
          resolution: [
            'Виконайте `show interface port-channel 101 trunk` і `show vpc consistency-parameters interface port-channel 101` на обох vPC-вузлах.',
            'Перевірте наявність VLAN `1020` на обох Leaf та бонді хоста і переконайтеся у двосторонніх LACP PDU у `show lacp counters`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція асиметричного транзиту NGFW та розбіжностей LACP/транку сервера',
        objectives: [
          'Перевірити, чи EVPN Distributed Anycast Gateway не обходить stateful-екран',
          'Звірити лічильники vPC LACP і дозволені VLAN транку з конфігурацією NIC хоста'
        ],
        steps: [
          'Відстежте прямий (`src -> dst`) і зворотний (`dst -> src`) VRF next-hop через `show ip route vrf` на Compute і Border Leaf.',
          'Перевірте `show port-channel summary`, `show lacp counters` і `show interface trunk` на обох vPC-пірах.',
          'Переконайтеся, що `TENANT-EXT` і `TENANT-APP` примусово ведуть трафік через NGFW без обходу всередині VRF.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому розміщення двох зон безпеки в одному EVPN VRF ламає інспекцію stateful-екрана, навіть якщо статичні маршрути вказують на екран?',
          a: 'B1-B2: Комутатори Nexus автоматично маршрутизують трафік напряму між підмережами одного VRF, дозволяючи зворотному потоку оминути екран. Деталі Senior: Distributed Anycast Gateway працює на кожному Compute Leaf для всіх SVI у VRF. Навіть якщо запит пішов через NGFW, цільовий Leaf бачить підмережу клієнта безпосередньо в тій самій таблиці VRF і шле `SYN-ACK` навпростець, через що stateful NGFW скидає зʼєднання.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається, коли Linux-сервер налаштовано на active-backup bonding, а пара Nexus vPC очікує LACP (mode active)?',
          a: 'B1-B2: Комутатор не отримує пакетів LACP від сервера, тому блокує порти або губить половину трафіку. Деталі Senior: За стандартного `lacp suspend-individual` обидва порти vPC переходять у стан `(s)` (suspended) до появи LACP PDU — повністю ізолюючи сервер. Якщо задано `no lacp suspend-individual`, активується лише один порт як `(I)`, а зворотні кадри через партнера vPC губляться.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як фабрика Nexus EVPN може не мати жодних скидань і мати ідеальний стан BGP/NVE, поки TCP-трафік між серверами стає через NIC offload?',
          a: 'B1-B2: Мережеві карти серверів іноді псують контрольні суми або заголовки сегментації, коли апаратне прискорення стикається з інкапсуляцією VXLAN. Деталі Senior: Через помилки драйверів при вкладеному overlay чи VXLAN offload (`tx-udp_tnl-segmentation`, GRO/TSO) Nexus Leaf чесно пересилає вже пошкоджені кадри без помилок CRC, а стек TCP сервера-отримувача відкидає биті сегменти.',
          difficulty: 'Senior'
        },
        {
          q: 'Як гарантувати детерміновану симетричну фільтрацію через екран у фабриці Anycast-Gateway EVPN без втрати швидкої локальної маршрутизації всередині зони?',
          a: 'B1-B2: Тримайте підмережі без взаємного екранування в одному VRF, а зони, які потребують інспекції, рознесіть у різні VRF, зʼєднані через екран. Деталі Principal: Використовуйте окремі EVPN VRF для кожної зони безпеки (`VRF-WEB`, `VRF-APP`, `VRF-DB`), щоб трафік усередині зони швидко йшов через Anycast Gateway, а будь-який міжзональний потік обовʼязково проходив транзитний інтерфейс NGFW без обходу на Leaf.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Zielony monitoring, lecz niedziałająca usługa: asymetria Stateful NGFW, bonding serwerów i NIC Offload',
      designBrief:
        'Rozwiązuj awarie produkcyjne, gdy cała telemetria fabryki Nexus EVPN jest zielona, ale aplikacje zawodzą z powodu asymetrycznych tras powrotnych stanowego firewalla, brakujących VLAN-ów lub błędów bondingu ESXi/Linux i odciążenia NIC VXLAN/TSO.',
      overview:
        'W dojrzałych fabrykach EVPN najdłuższe incydenty P1 zdarzają się wtedy, gdy **warstwy 1–13 na Nexus 9000 są w 100% zielone** (`nve1` Up, Type-2/Type-5 czyste, liczniki ASIC rosną), lecz aplikacja nie działa. Warstwy 14–17 — styk między Border/Compute Leaf, **stanowymi zaporami NGFW**, **bondingiem hypervisora/Linux** i **sprzętowym odciążeniem kart NIC** — generują ciche zrzuty niewidoczne w samym monitoringu sieci.',
      keyConcepts: [
        {
          term: 'Ominięcie Stateful Firewall na ścieżce powrotnej (asymetria)',
          detail: 'Gdy dwie strefy bezpieczeństwa współdzielą VRF z Anycast Gateway na Leaf lub ruch wchodzi przez active/standby NGFW, a wraca bezpośrednio przez EVPN Border Leaf / Distributed Anycast Gateway z pominięciem zapory, NGFW odrzuca `SYN-ACK` lub pakiety środka sesji jako **out-of-state / non-SYN**.'
        },
        {
          term: 'Bonding LACP serwera i pominięcia VLAN na trunku',
          detail: 'Port-channel Leaf vPC w trybie `mode active` podłączony do bonda Linux `active-backup` albo vSwitcha ESXi `Route based on originating virtual port` zawiesza jedną nogę (`I` / individual) lub blokuje połowę adresów MAC. Podobnie dodanie `vlan 1020` na Leaf bez VLAN 1020 w grupie portów ESXi lub interfejsie Linux `8021q` natychmiast zatrzymuje aplikację.'
        },
        {
          term: 'Błędy NIC VXLAN / TSO / GRO Checksum Offload',
          detail: 'Niektóre sterowniki kart 25G/100G psują sumy kontrolne zewnętrznych/wewnętrznych nagłówków, gdy VXLAN lub zagnieżdżony overlay (Kubernetes/NSX/OVS nad Nexus VXLAN) spotyka **sprzętowe odciążenie TSO/GSO/VXLAN**, przez co host docelowy odrzuca pakiety z błędnym checksumem TCP/UDP mimo czystych liczników przełącznika.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zapewnienie symetrycznego tranzytu bezpieczeństwa przez osobne VRF',
          detail: 'Nigdy nie umieszczaj zewnętrznej podsieci i chronionej podsieci serwerowej w tym samym VRF bez wymuszonego przejścia przez zaporę: Nexus Distributed Anycast Gateway zawsze skraca ruch wewnątrz VRF bezpośrednio Leaf-to-Leaf, omijając NGFW w drodze powrotnej. Izoluj strefy w osobnych VRF EVPN (`TENANT-EXT` i `TENANT-APP`) zakotwiczonych na NGFW.'
        },
        {
          title: 'vPC `lacp suspend-individual` i diagnostyka portów brzegowych',
          detail: 'Sprawdzaj `show port-channel summary` i `show lacp neighbor` na obu Leaf vPC: jeśli serwer nie wysyła LACP PDU (`0` Rx PDU), opcja `no lacp suspend-individual` (przeznaczona tylko dla PXE) ukrywa zepsuty bond, zostawiając jedno łącze jako `(I)` przy stratach ruchu powrotnego na drugim Leaf.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przełączaj `lacp suspend-individual` ani trybu bondingu serwera (`mode=802.3ad` vs `active-backup`) zdalnie po tym samym interfejsie bez dostępu out-of-band konsoli/iLO/IPMI — niezgodność natychmiast odcina hosta.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą wycieku tras VRF na Border/NGFW lub listy VLAN na port-channelu serwerowym zapisz `checkpoint pre-edge-fix` w NX-OS oraz wyeksportuj migawkę polityki NGFW dla atomowego wycofania.'
        }
      ],
      cliTitles: [
        'Inspekcja LACP serwera, VLAN-ów trunku i granicy VRF dla NGFW (Simulated evidence)',
        'Weryfikacja symetrycznego tranzytu Multi-VRF NGFW oraz czystego vPC LACP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel summary` pokazuje `(P)` na obu Leaf vPC z dwukierunkowymi LACP PDU, `show interface port-channel 101 trunk` przenosi `1010,1020`, a trasy między `TENANT-APP` i `TENANT-EXT` prowadzą symetrycznie przez tranzytowy VIP NGFW.',
      comparisonTable: {
        title: 'Błędy brzegu sieci przy w 100% zielonym monitoringu fabryki Nexus EVPN',
        headers: ['Warstwa błędu', 'Objaw', 'Wskazówka Nexus + host', 'Rozwiązanie'],
        rows: [
          ['L15 Stateful NGFW', 'TCP SYN przechodzi FW; SYN-ACK zrzucony', 'Obie podsieci w tym samym VRF -> skrót IRB na Leaf', 'Rozdziel strefy na osobne VRF spięte przez NGFW'],
          ['L16 LACP serwera', '50% strat pakietów lub 1 link martwy', '`show port-channel summary` pokazuje `(I)` lub 0 Rx LACP PDU', 'Wyrównaj `802.3ad` (`lacp mode active`) na serwerze i obu vPC Leaf'],
          ['L16 Trunk hypervisora', 'Leaf zna MAC na złym/innym porcie', '`show int po101 trunk` ma VLAN, ESXi/Linux nie ma VLAN ID', 'Dodaj VLAN ID w grupie portów vSwitch / interfejsie Linux `8021q`'],
          ['L16 NIC Offload', 'Liczniki przełącznika czyste; aplikacja zrywa TCP', '`tcpdump` pokazuje zły checksum / przerośnięte ramki TSO', 'Wyłącz `tx-udp_tnl-segmentation` / zaktualizuj firmware NIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci docierają do warstwy web dopiero po wyłączeniu inspekcji stanowej, choć trasy VRF i NVE na Nexus wyglądają perfekcyjnie',
          causes: [
            'Podsieci Web i App trafiły do jednego EVPN VRF (`TENANT-PROD`), przez co Distributed Anycast Gateway routował ruch powrotny bezpośrednio Leaf-to-Leaf z pominięciem zapory.',
            'Active-Active Border Leafy asymetrycznie rozgłaszały trasy zewnętrzne, podczas gdy ruch wychodził przez inne chassis NGFW.'
          ],
          resolution: [
            'Sprawdź `show ip route <src> vrf TENANT-PROD` na docelowym Leaf; jeśli next-hop wskazuje zdalny Compute Leaf zamiast NGFW, rozdziel strefy bezpieczeństwa do osobnych VRF EVPN.',
            'Upewnij się, że ruch wychodzący i powrotny przechodzi przez ten sam logiczny NGFW (HA active/standby VIP lub klaster ze state-sync).'
          ]
        },
        {
          symptom: 'Nowo wdrożona VM w VLAN 1020 nie przechodzi testów sieciowych mimo stanu Up w `show nve vni 201020` i BGP EVPN',
          causes: [
            'Trunk port-channelu serwera przepuszczał tylko `1010`, z pominięciem `1020` na jednym z vPC Leaf lub na vSwitchu ESXi/KVM.',
            'Linux `bond0` działa w trybie `active-backup` wobec pary Nexus vPC skonfigurowanej na LACP `mode active`.'
          ],
          resolution: [
            'Uruchom `show interface port-channel 101 trunk` i `show vpc consistency-parameters interface port-channel 101` na obu partnerach vPC.',
            'Potwierdź obecność VLAN `1020` na obu Leaf oraz w bondzie hosta i sprawdź dwukierunkowe pakiety w `show lacp counters`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja asymetrycznego tranzytu NGFW oraz rozbieżności LACP/trunku serwera',
        objectives: [
          'Zweryfikować, czy EVPN Distributed Anycast Gateway nie omija stanowego firewalla',
          'Porównać liczniki vPC LACP i dozwolone VLAN-y trunku z konfiguracją NIC hosta'
        ],
        steps: [
          'Prześledź next-hopy VRF w obie strony (`src -> dst` i `dst -> src`) w `show ip route vrf` na Compute i Border Leaf.',
          'Sprawdź `show port-channel summary`, `show lacp counters` oraz `show interface trunk` na obu partnerach vPC.',
          'Potwierdź, że `TENANT-EXT` i `TENANT-APP` wymuszają symetryczną inspekcję NGFW bez skrótów wewnątrz VRF.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego umieszczenie dwóch stref bezpieczeństwa w tym samym EVPN VRF psuje inspekcję stanowego firewalla mimo tras statycznych wskazujących na firewall?',
          a: 'B1-B2: Przełączniki Nexus automatycznie routują bezpośrednio między podsieciami w jednym VRF, pozwalając ruchowi powrotnemu ominąć zaporę. Szczegóły Senior: Distributed Anycast Gateway działa na każdym Compute Leaf dla wszystkich SVI w danym VRF. Nawet jeśli ruch wychodzi przez NGFW, docelowy Leaf zna podsieć klienta bezpośrednio w tej samej tablicy VRF i odsyła `SYN-ACK` na skróty, przez co stanowy NGFW odrzuca sesję.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co się dzieje, gdy serwer Linux używa bondingu active-backup, a para Nexus vPC oczekuje protokołu LACP (mode active)?',
          a: 'B1-B2: Przełącznik nie otrzymuje ramek LACP od serwera, więc zawiesza porty albo gubi połowę ruchu. Szczegóły Senior: Przy standardowym `lacp suspend-individual` oba porty vPC przechodzą w stan zawieszenia `(s)` do czasu pojawienia się LACP PDU — całkowicie odcinając serwer. Jeśli ustawiono `no lacp suspend-individual`, tylko jeden port uruchamia się jako `(I)`, a ruch powrotny przez drugiego Leaf vPC przepada.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak fabryka Nexus EVPN może wykazywać zero strat i idealny stan BGP/NVE, podczas gdy ruch TCP między serwerami staje przez NIC offload?',
          a: 'B1-B2: Karty sieciowe serwerów potrafią uszkodzić sumy kontrolne lub nagłówki segmentacji przy styku odciążenia sprzętowego z enkapsulacją VXLAN. Szczegóły Senior: Błędy sterowników w zagnieżdżonym overlay lub VXLAN offload (`tx-udp_tnl-segmentation`, GRO/TSO) powodują, że Nexus Leaf przekazuje uszkodzone ramki czysto bez błędów CRC, a stos TCP serwera docelowego odrzuca zepsute segmenty.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zagwarantować deterministyczną symetryczną inspekcję firewalla w fabryce Anycast-Gateway EVPN bez utraty szybkiego routingu lokalnego wewnątrz strefy?',
          a: 'B1-B2: Trzymaj podsieci niewymagające filtrowania w jednym VRF, a strefy wymagające inspekcji rozdziel do osobnych VRF spiętych przez firewall. Szczegóły Principal: Stosuj osobne VRF EVPN dla stref bezpieczeństwa (`VRF-WEB`, `VRF-APP`, `VRF-DB`), dzięki czemu ruch wewnątrz strefy korzysta z Distributed Anycast Gateway, a każdy ruch międzystrefowy musi przejść przez interfejs tranzytowy NGFW bez obejścia na Leaf.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 9. evpn5d2b-ts-brownfield-single-fabric-mig
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-brownfield-single-fabric-mig',
    {
      title: 'Brownfield-міграція в одній фабриці: співіснування L2/vPC/Catalyst і перенесення шлюзу',
      designBrief:
        'Виконуйте безвідмовну brownfield-міграцію в одній фабриці зі старого ядра STP/Catalyst/vPC на Nexus 9000 VXLAN EVPN із тимчасовим L2-співіснуванням, поетапним перемиканням Anycast Gateway і детермінованим відкатом.',
      overview:
        'Більшість підприємств не можуть одразу перенести всі сервери на нову greenfield-фабрику. Натомість інженери проводять **brownfield-міграцію в межах однієї фабрики** (окремо від Multi-Site/NDFC, що розглядається пізніше), поєднуючи старе ядро **Catalyst/vPC L2/HSRP** із новою фабрикою **Nexus 9000 VXLAN EVPN**. Найризикованіший момент — **співіснування Layer 2 і перемикання Default Gateway**: якщо старий HSRP і EVPN Distributed Anycast Gateway (`fabric forwarding mode anycast-gateway`) активні одночасно в одному VLAN, дублікати IP/MAC шлюзу миттєво розколюють підмережу.',
      keyConcepts: [
        {
          term: 'L2-співіснування на межі та ізоляція Spanning Tree',
          detail: 'Під час поетапного перенесення виділена пара **Migration vPC Leaf** зʼєднується зі старим ядром транком 802.1Q. Тримайте старе ядро коренем STP (або налаштуйте STP Root Guard на краю EVPN до старого ядра, залишаючи `bpduguard` лише на серверних портах доступу) і додавайте VLAN по одному через `switchport trunk allowed vlan`.'
        },
        {
          term: 'Поетапне перемикання Default Gateway (HSRP -> Anycast Gateway)',
          detail: 'На першому етапі міграції тримайте **HSRP/VRRP старого ядра єдиним активним L3-шлюзом** (жодного IP на SVI у EVPN — лише чистий L2VNI). Тільки у запланованому вікні перемикання вимикайте старий HSRP SVI та вмикайте EVPN `fabric forwarding mode anycast-gateway` SVI з тією самою адресою та GARP.'
        },
        {
          term: 'Стримування MAC-Move і налаштування `peer-gateway`',
          detail: 'Коли старі пари vPC і EVPN vPC Leaf обмінюються кадрами під час співіснування, увімкніть `peer-gateway` та `arp synchronize` у доменах vPC, перевірте `ip arp synchronize` і відстежуйте `show mac address-table notification mac-move`, щоб переноси не спровокували хибний duplicate-MAC freeze.'
        }
      ],
      architectureDetails: [
        {
          title: 'Заборона одночасної активації старого HSRP і EVPN Anycast Gateway',
          detail: 'Якщо HSRP Active (`10.20.10.1`, MAC `0000.0c9f.f00a`) на старому ядрі працює одночасно з увімкненим `10.20.10.1` (`fabric forwarding anycast-gateway-mac`) на Leaf EVPN, виникає війна ARP: половина хостів кешує HSRP MAC, інша половина — Anycast MAC, що ламає сесії та заливає EVPN.'
        },
        {
          title: 'Поетапна послідовність: підготовка проти перемикання',
          detail: 'Підготуйте EVPN Anycast SVI у стані `shutdown` під час L2-співіснування (`interface Vlan1010`, `ip address 10.20.10.1/24`, `fabric forwarding mode anycast-gateway`, `shutdown`). У вікні перемикання: (1) `shutdown` старого HSRP SVI, (2) перевірка зникнення HSRP hello, (3) `no shutdown` EVPN SVI на всіх Leaf, (4) перевірка Type-2/Type-5 і Border-маршрутів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не прокидайте старий VLAN у EVPN L2VNI, доки не переконаєтесь, що зовнішній анонс підмережі зі старого ядра (`10.20.10.0/24`) і експорт Type-5 на Border Leaf не перетинаються з утворенням асиметричного зворотного маршруту під час перемикання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зніміть `checkpoint pre-gw-cutover` на Leaf EVPN і збережіть конфіг старого ядра перед `shutdown` HSRP. Якщо після перемикання перевірка не пройде, вимкніть EVPN Anycast SVI (`rollback running-config checkpoint pre-gw-cutover`) і підніміть старий HSRP SVI — повернувши L3-маршрутизацію менш ніж за 15 секунд без перепідключення серверів.'
        }
      ],
      cliTitles: [
        'Етап 1 до перемикання: чисте співіснування L2VNI й підготовлений Shut SVI (Simulated evidence)',
        'Етап 2 перемикання шлюзу та пост-міграційна перевірка (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на Етапі 1 `show ip interface Vlan1010` лишається `administratively down`, а перенесені сервери доходять до старого HSRP через `port-channel 200`. Після Етапу 2 `Vlan1010` має статус `protocol-up/link-up`, старий HSRP зник, а Border Leaf експортує `10.20.10.0/24` назовні.',
      comparisonTable: {
        title: 'Фази brownfield-співіснування та перемикання шлюзу в одній фабриці',
        headers: ['Фаза міграції', 'Стан EVPN L2VNI', 'Стан EVPN Anycast SVI', 'Стан SVI старого ядра', 'Головний запобіжник'],
        rows: [
          ['Фаза 0: Перевірка', 'Створено, транк обрізаний', '`shutdown`', 'Активний HSRP + зовнішній анонс', 'Перевірте корінь STP і відсутність колізій VLAN/VNI'],
          ['Фаза 1: L2-співіснування', 'Активний через міграційний транк', '`shutdown` (підготовлено)', 'Активний HSRP + зовнішній анонс', 'Переносьте хости лише по L2; стежте за STP TCN і MAC move'],
          ['Фаза 2: Перемикання GW', 'Активний на всіх Leaf', '`no shutdown` (усі Leaf)', '`shutdown` (вимкнено)', 'Жодного перекриття між HSRP `shut` і EVPN `no shut`'],
          ['Фаза 3: Декомісія', 'Міграційний транк прибрано', '`no shutdown` (штатний режим)', 'VLAN видалено зі старого ядра', 'Підтвердьте зовнішній Type-5 на Border перед зняттям транку']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хости у VLAN 1010 втрачають ~50% пакетів і постійно перезаписують ARP одразу після створення EVPN Anycast SVI',
          causes: [
            'Інтерфейс EVPN `Vlan1010` із `10.20.10.1/24` лишили у `no shutdown`, поки HSRP `10.20.10.1` на старому ядрі ще працював через міграційний L2-транк.',
            'Обидва шлюзи відповідають на ARP для `10.20.10.1` різними MAC-адресами (Anycast MAC проти HSRP vMAC).'
          ],
          resolution: [
            'Негайно переведіть EVPN `Vlan1010` у `shutdown` (`rollback running-config checkpoint pre-gw-cutover`), щоб повернути єдиний шлюз на старому ядрі.',
            'Переплануйте L3-вікно так, щоб спершу вимкнути й очистити старий HSRP SVI, і лише потім піднімати EVPN `Vlan1010`.'
          ]
        },
        {
          symptom: 'Перенесення серверної стійки викликає шторм STP TCN або блокує міграційний vPC-транк EVPN',
          causes: [
            'Старе ядро мало гірший (більший) пріоритет STP, ніж дефолт EVPN Leaf, що спричинило зміну кореня STP крізь фабрику VXLAN.',
            'На міжблоковому транку помилково ввімкнули `bpduguard`, що поклало `port-channel 200` у `err-disabled` при першому BPDU.'
          ],
          resolution: [
            'Перевірте `show spanning-tree vlan 1010` і `show interface port-channel 200 status` на міграційному Leaf.',
            'Зафіксуйте кращий пріоритет STP на старому ядрі під час Фази 1 і використовуйте звичайний транк (а не `bpduguard`) на міграційному лінку.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Поетапне L2-співіснування Brownfield та тренування перемикання шлюзу',
        objectives: [
          'Експлуатувати тимчасовий L2-транк між старим HSRP-ядром і EVPN L2VNI без конфлікту шлюзів',
          'Виконати атомарний перехід HSRP -> Anycast Gateway із перевіреним відкатом'
        ],
        steps: [
          'Налаштуйте VLAN 1010 -> VNI 201010 на Leaf EVPN із підготовленим `interface Vlan1010` у стані `shutdown`.',
          'Переконайтеся, що сервери на EVPN Leaf розвʼязують ARP для `10.20.10.1` у старий HSRP MAC через міграційний транк.',
          'Зніміть `checkpoint pre-gw-cutover`, вимкніть HSRP SVI, увімкніть EVPN Anycast SVI та перевірте експорт маршруту на Border Leaf.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому EVPN Anycast Gateway SVI має лишатися у shutdown, доки старий HSRP SVI ще активний у спільному VLAN?',
          a: 'B1-B2: Два активні шлюзи з однаковою IP-адресою й різними MAC-адресами плутають усі сервери в підмережі. Деталі Senior: Старий HSRP відповідає з `0000.0c9f.fxxx`, а EVPN Distributed Anycast Gateway — із налаштованим `anycast-gateway-mac`. Якщо обидва працюють через міграційний L2-транк, ARP-відповіді змагаються між собою, спричиняючи асиметричні втрати пакетів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як сервери, уже перенесені на Leaf Nexus EVPN, досягають інших підмереж під час Фази 1 L2-співіснування?',
          a: 'B1-B2: Вони надсилають свій маршрутизований трафік тимчасовим L2-транком назад до HSRP-шлюзу на старому ядрі. Деталі Senior: На Фазі 1 Leaf EVPN працюють у чистому L2VNI-мості для мігруючого VLAN (`interface Vlan1010` залишається у `shutdown`). Кадри в інші підмережі проходять через VXLAN до міграційного vPC-транку та маршрутизуються старим ядром до Фази 2.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що станеться, якщо перенести шлюз на EVPN Anycast Gateway на Compute Leaf без оновлення зовнішнього анонсу маршруту на Border Leaf?',
          a: 'B1-B2: Сервери зможуть спілкуватися всередині нової фабрики, але зовнішній зворотний трафік усе ще йтиме на старе ядро й падатиме. Деталі Senior: Коли активним L3-шлюзом стає EVPN, Border Leaf мусить анонсувати підмережу (через EVPN Type-5 / BGP) до WAN/екрана, а старе ядро — відкликати свій анонс; інакше зворотний потік обірветься на вимкненому HSRP SVI.',
          difficulty: 'Senior'
        },
        {
          q: 'Як спроєктувати детермінований 15-секундний відкат для brownfield-перемикання шлюзу в EVPN?',
          a: 'B1-B2: Зберігайте тимчасовий L2-міст у роботі та просто вимкніть новий EVPN SVI, знову ввімкнувши старий HSRP SVI. Деталі Principal: Залишивши міграційний L2-транк активним протягом усього вікна перемикання шлюзу та знявши `checkpoint pre-gw-cutover` заздалегідь, відкат не потребує перепідключення серверів: достатньо `shut` EVPN SVI і `no shut` старого HSRP SVI.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Migracja brownfield w jednej fabryce: współistnienie L2/vPC/Catalyst i przełączenie bramy',
      designBrief:
        'Przeprowadzaj bezawaryjne migracje brownfield w pojedynczej fabryce ze starego rdzenia STP/Catalyst/vPC do Nexus 9000 VXLAN EVPN z tymczasowym współistnieniem L2, etapowym przełączeniem Anycast Gateway i deterministycznym wycofaniem.',
      overview:
        'Większość przedsiębiorstw nie może zbudować fabryki greenfield i przenieść wszystkich serwerów w jedną noc. Zamiast tego inżynierowie realizują **migrację brownfield w pojedynczej fabryce** (odrębną od orkiestracji Multi-Site/NDFC omawianej później), łącząc stary rdzeń **Catalyst/vPC L2/HSRP** z nową fabryką **Nexus 9000 VXLAN EVPN**. Najbardziej ryzykownym momentem jest **współistnienie Layer 2 i przełączenie Default Gateway**: jeśli stary HSRP i EVPN Distributed Anycast Gateway (`fabric forwarding mode anycast-gateway`) działają równocześnie w tym samym VLAN-ie, zduplikowane IP i sprzeczne MAC bramy natychmiast rozrywają podsieć.',
      keyConcepts: [
        {
          term: 'Współistnienie L2 na brzegu i izolacja Spanning Tree',
          detail: 'Podczas etapowych przenosin dedykowana para **Migration vPC Leaf** łączy się ze starym rdzeniem trunkiem 802.1Q. Utrzymuj stary rdzeń jako STP Root (albo zastosuj STP Root Guard na brzegu EVPN wobec starego rdzenia, zostawiając `bpduguard` wyłącznie na portach dostępowych serwerów) i dodawaj VLAN-y stopniowo przez `switchport trunk allowed vlan`.'
        },
        {
          term: 'Etapowe przełączenie Default Gateway (HSRP -> Anycast Gateway)',
          detail: 'W fazie L2 utrzymuj **HSRP/VRRP starego rdzenia jako jedyną aktywną bramę L3** (zero IP na SVI w EVPN — czysty L2VNI). Dopiero w zaplanowanym oknie przełączenia wyłącz stary HSRP SVI i włącz SVI EVPN `fabric forwarding mode anycast-gateway` z tym samym adresem IP oraz GARP.'
        },
        {
          term: 'Ograniczanie MAC-Move i świadomość `peer-gateway`',
          detail: 'Gdy stare pary vPC i EVPN vPC Leaf wymieniają ramki podczas współistnienia, włącz `peer-gateway` oraz `arp synchronize` w domenach vPC, sprawdź `ip arp synchronize` i monitoruj `show mac address-table notification mac-move`, aby przenosiny nie wywołały fałszywego duplicate-MAC freeze.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zakaz jednoczesnego uruchamiania starego HSRP i EVPN Anycast Gateway',
          detail: 'Praca HSRP Active (`10.20.10.1`, MAC `0000.0c9f.f00a`) na starym rdzeniu równolegle z `10.20.10.1` (`fabric forwarding anycast-gateway-mac`) `no shut` na Leafach EVPN wywołuje wojnę ARP: połowa hostów zapisuje HSRP MAC, połowa Anycast MAC, zrywając sesje stanowe i zalewając EVPN.'
        },
        {
          title: 'Sekwencja etapowa: przygotowanie vs przełączenie',
          detail: 'Przygotuj SVI EVPN Anycast w stanie `shutdown` podczas współistnienia L2 (`interface Vlan1010`, `ip address 10.20.10.1/24`, `fabric forwarding mode anycast-gateway`, `shutdown`). W oknie przełączenia: (1) `shutdown` starego HSRP SVI, (2) weryfikacja braku HSRP hello, (3) `no shutdown` SVI EVPN na wszystkich Leaf, (4) weryfikacja Type-2/Type-5 i tras Border.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mostkuj starego VLAN-u do L2VNI EVPN przed sprawdzeniem, że zewnętrzne rozgłaszanie podsieci ze starego rdzenia (`10.20.10.0/24`) i eksport Type-5 z Border Leaf nie nałożą się, tworząc asymetryczną ścieżkę powrotną w trakcie przełączenia.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-gw-cutover` na Leafach EVPN oraz konfigurację starego rdzenia przed `shutdown` HSRP. Jeśli walidacja po przełączeniu zawiedzie, wyłącz EVPN Anycast SVI (`rollback running-config checkpoint pre-gw-cutover`) i podnieś stary HSRP SVI — przywracając routing L3 w mniej niż 15 sekund przy zachowaniu łączności L2 serwerów.'
        }
      ],
      cliTitles: [
        'Faza 1 przed przełączeniem: czyste współistnienie L2VNI i przygotowany Shut SVI (Simulated evidence)',
        'Faza 2 przełączenie bramy i weryfikacja po migracji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): w Fazie 1 `show ip interface Vlan1010` pozostaje `administratively down`, a przeniesione serwery osiągają stary HSRP przez `port-channel 200`. Po Fazie 2 `Vlan1010` jest `protocol-up/link-up`, stary HSRP znika, a Border Leaf eksportuje `10.20.10.0/24` na zewnątrz.',
      comparisonTable: {
        title: 'Fazy współistnienia brownfield i przełączenia bramy w jednej fabryce',
        headers: ['Faza migracji', 'Stan EVPN L2VNI', 'Stan EVPN Anycast SVI', 'Stan SVI starego rdzenia', 'Główna barierka ochronna'],
        rows: [
          ['Faza 0: Kontrola wstępna', 'Utworzony, trunk przycięty', '`shutdown`', 'Aktywny HSRP + ogłoszenie zewn.', 'Potwierdź STP Root i brak kolizji ID VLAN/VNI'],
          ['Faza 1: Współistnienie L2', 'Aktywny przez trunk migracyjny', '`shutdown` (przygotowany)', 'Aktywny HSRP + ogłoszenie zewn.', 'Przenoś hosty tylko w L2; monitoruj STP TCN i MAC move'],
          ['Faza 2: Przełączenie GW', 'Aktywny na Leafach', '`no shutdown` (wszystkie Leaf)', '`shutdown` (wyłączony)', 'Zero nakładania między HSRP `shut` a EVPN `no shut`'],
          ['Faza 3: Wygaszenie', 'Trunk migracyjny usunięty', '`no shutdown` (stan docelowy)', 'VLAN usunięty ze starego rdzenia', 'Potwierdź Type-5 na Border przed usunięciem trunku']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty w VLAN 1010 doświadczają 50% strat pakietów i gwałtownych zmian ARP natychmiast po utworzeniu EVPN Anycast SVI',
          causes: [
            'Interfejs EVPN `Vlan1010` z `10.20.10.1/24` pozostawiono w stanie `no shutdown`, gdy HSRP `10.20.10.1` na starym rdzeniu nadal działał przez trunk L2.',
            'Obie bramy odpowiadają na ARP dla `10.20.10.1` różnymi adresami MAC (Anycast MAC vs HSRP vMAC).'
          ],
          resolution: [
            'Natychmiast przełącz EVPN `Vlan1010` w `shutdown` (`rollback running-config checkpoint pre-gw-cutover`), przywracając jedną bramę na starym rdzeniu.',
            'Przeplanuj okno L3 tak, aby najpierw wyłączyć i wyczyścić stary HSRP SVI przed podniesieniem EVPN `Vlan1010`.'
          ]
        },
        {
          symptom: 'Przeniesienie szafy serwerowej wywołuje burzę STP TCN lub blokuje migracyjny trunk vPC EVPN',
          causes: [
            'Stary rdzeń miał gorszy (wyższy) priorytet STP niż domyślny EVPN Leaf, co wywołało zmianę korzenia STP przez fabrykę VXLAN.',
            'Błędnie skonfigurowany `bpduguard` na trunku międzyrdzeniowym przełączył `port-channel 200` w `err-disabled` przy pierwszym BPDU.'
          ],
          resolution: [
            'Sprawdź `show spanning-tree vlan 1010` i `show interface port-channel 200 status` na Leafie migracyjnym.',
            'Ustaw lepszy priorytet STP na starym rdzeniu w Fazie 1 i użyj zwykłego typu portu (nigdy `bpduguard`) na trunku migracyjnym.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Etapowe współistnienie L2 brownfield i ćwiczenie przełączenia bramy',
        objectives: [
          'Utrzymywać tymczasowy trunk L2 między starym rdzeniem HSRP a EVPN L2VNI bez konfliktu bram',
          'Przeprowadzić atomowe przejście HSRP -> Anycast Gateway ze zweryfikowanym wycofaniem'
        ],
        steps: [
          'Skonfiguruj VLAN 1010 -> VNI 201010 na Leafach EVPN z przygotowanym `interface Vlan1010` w stanie `shutdown`.',
          'Potwierdź, że serwery przeniesione na Leafy EVPN nadal rozwiązują ARP dla `10.20.10.1` na stary MAC HSRP przez trunk migracyjny.',
          'Zapisz `checkpoint pre-gw-cutover`, wyłącz stary HSRP SVI, włącz SVI EVPN Anycast i zweryfikuj rozgłaszanie trasy na Border Leaf.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego EVPN Anycast Gateway SVI musi pozostać w stanie shutdown, dopóki stary HSRP SVI jest aktywny w tym samym VLAN-ie?',
          a: 'B1-B2: Dwie aktywne bramy domyślne o tym samym IP i różnych adresach MAC dezorientują wszystkie serwery w podsieci. Szczegóły Senior: Stary HSRP używa `0000.0c9f.fxxx`, a EVPN Distributed Anycast Gateway skonfigurowanego `anycast-gateway-mac`. Jeśli oba są `no shut` na trunku migracyjnym L2, odpowiedzi ARP ścigają się nieustannie, wywołując asymetryczne straty.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak serwery przeniesione już na Leafy Nexus EVPN osiągają inne podsieci podczas Fazy 1 współistnienia L2?',
          a: 'B1-B2: Wysyłają swój ruch routowany tymczasowym trunkiem L2 z powrotem do bramy HSRP na starym rdzeniu. Szczegóły Senior: W Fazie 1 Leafy EVPN realizują wyłącznie mostkowanie L2VNI dla migrowanego VLAN-u (`interface Vlan1010` jest w `shutdown`). Ramki do innych podsieci przechodzą przez VXLAN do migracyjnego trunku vPC i są routowane na starym rdzeniu aż do Fazy 2.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie, jeśli przeniesiesz bramę domyślną na EVPN Anycast Gateway na Compute Leafach bez aktualizacji eksportu tras zewnętrznych na Border Leaf?',
          a: 'B1-B2: Serwery będą rozmawiać wewnątrz nowej fabryki, ale zewnętrzny ruch powrotny nadal będzie trafiał na stary rdzeń i przepadnie. Szczegóły Senior: Gdy EVPN staje się aktywną bramą L3, Border Leaf musi rozgłosić podsieć (przez EVPN Type-5 / BGP) do WAN/firewalla, a stary rdzeń wycofać swoje stare ogłoszenie; inaczej ruch powrotny zginie na wyłączonym HSRP SVI.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zaprojektować deterministyczne 15-sekundowe wycofanie dla migracyjnego przełączenia bramy brownfield w EVPN?',
          a: 'B1-B2: Utrzymaj tymczasowy most L2 w działaniu i po prostu wyłącz nowy SVI EVPN, włączając z powrotem stary HSRP SVI. Szczegóły Principal: Pozostawienie migracyjnego trunku L2 aktywnego przez całe okno przełączenia bramy oraz wcześniejszy `checkpoint pre-gw-cutover` sprawia, że wycofanie nie wymaga przepinania serwerów: wystarczy `shut` SVI EVPN i `no shut` starego HSRP SVI.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 10. evpn5d2b-ts-ops-baselines-prepost
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ts-ops-baselines-prepost',
    {
      title: 'Операційні базові рівні NX-OS EVPN у продакшені: верифікація Pre/Post і Change Gates',
      designBrief:
        'Впроваджуйте повторювані золоті операційні базові рівні NX-OS 10.4(x) для однієї фабрики, структуроване порівняння стану до/після змін і жорсткі ворота Go/No-Go перед закриттям будь-якого вікна робіт.',
      overview:
        'Високонадійні фабрики VXLAN BGP EVPN частіше падають не через екзотичні баги протоколів, а через **закриті занадто рано неперевірені зміни**. Ставлення «SSH повернувся і `ping` іде» як до валідації приховує зниклі VNI, ізольовані VTEP, тиху втрату MAC чи напівзбіжні шляхи ECMP аж до ранкового піку в понеділок. Інженери Senior і Principal дотримуються детермінованих **золотих операційних базових рівнів** та **воріт Pre/Post-Change** — знімаючи зрізи `show nve`, `show bgp l2vpn evpn`, `show l2route`, лічильники маршрутів VRF, MAC та помилок інтерфейсів до і після кожної зміни.',
      keyConcepts: [
        {
          term: 'Золотий набір телеметрії базового рівня (одна фабрика NX-OS 10.4)',
          detail: 'Кожен базовий зріз Leaf і Spine фіксує: здоровʼя системи (`show version`, `show module`, `show environment`, `show cores`), underlay (`show ip ospf neighbors`, `show ip route summary`, `show interface counters errors`), overlay (`show nve peers`, `show nve vni`, `show bgp l2vpn evpn summary`) та лічильники пересилання (`show mac address-table count`, `show ip route vrf all summary`, `show l2route evpn mac all | count`).'
        },
        {
          term: 'Кількісний diff Pre/Post замість візуального перегляду',
          detail: 'Порівнюйте точні лічильники маршрутів, MAC, пірів NVE та VNI до й після обслуговування (`diff pre.txt post.txt`). Втрата 1 із 24 пірів NVE чи 80 із 1 200 записів MAC у `VRF-PROD` одразу помітна в кількісному diff — навіть коли `show bgp l2vpn evpn summary` здається зеленим.'
        },
        {
          term: 'Обовʼязкові жорсткі Change Gates і вікна витримки (Soak)',
          detail: 'Визначайте чіткі **ворота Go / No-Go**: (Gate 1) до змін нуль критичних збоїв + збережено `checkpoint`; (Gate 2) після змін 100% пірів NVE `UP`, 0 `Down` VNI, 0 неочікувано втрачених префіксів BGP, 0 нових CRC/CoPP скидань; (Gate 3) витримка 15–30 хвилин перед закриттям робіт.'
        }
      ],
      architectureDetails: [
        {
          title: 'Фіксація `show cores` і `show system reset-reason` у базовому рівні',
          detail: 'Тихі перезапуски процесів (`l2fm`, `nve`, `bgp`) часто лишають дампи (`show cores`) або скинутий час аптайму сесії в `show bgp l2vpn evpn summary`, хоча сам комутатор не перезавантажувався. Перевірка `show cores` і `show processes cpu history` виявляє приховану нестабільність ще до початку вікна робіт.'
        },
        {
          title: 'Чому `copy running-config startup-config` і `checkpoint` потрібні разом',
          detail: 'У NX-OS `checkpoint` створює швидку точку відкату на bootflash, а `copy running-config startup-config` гарантує збереження після зникнення живлення. Регламент робіт вимагає `checkpoint` *до* правок і `copy running-config startup-config` *лише після* проходження всіх пост-воріт.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розпочинайте планове оновлення NX-OS або зміну фабрики, якщо Pre-Change Gate 1 виявив уже деградований вузол vPC, відсутню суміжність Spine ECMP чи несподіваний файл core — спершу усуньте наявну несправність або скасуйте роботи.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зафіксуйте в кожному плані робіт жорсткий **час запуску відкату (Abort Trigger Time)** — наприклад, якщо Post-Change Gate 2 не проходить понад 10 хвилин після перемикання, виконується автоматичний `rollback running-config checkpoint pre-chg-<id>` замість відлагодження під час простою сервісу.'
        }
      ],
      cliTitles: [
        'Скрипт збору золотого базового рівня до змін (Read-Only) (Simulated evidence)',
        'Перевірка воріт після змін і безпечне збереження конфігурації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `checkpoint pre-chg-20261221` створено, `show cores` порожній, `show nve vni | include Down` повертає нуль рядків, лічильники NVE peer/BGP/L2RIB/MAC після змін збігаються з базовим рівнем, `show policy-map interface control-plane` не має нових втрат, а `copy running-config startup-config` фіксує чистий стан.',
      comparisonTable: {
        title: 'Чекліст Change Gates для однієї фабрики NX-OS EVPN',
        headers: ['Етап воріт', 'Обовʼязкова перевірка', 'Критерій проходження', 'Дія при провалі'],
        rows: [
          ['Gate 1 (До змін)', 'Core/залізо/vPC/Underlay + `checkpoint`', '0 core, vPC `success`, усі Spine UP', 'NO-GO: скасувати зміну й усунути наявний збій'],
          ['Gate 2 (Одразу після)', '`nve peers`, `nve vni`, `bgp evpn summary`', '100% пірів/VNI `Up`, нуль `Down` VNI', 'Аналіз <= 10 хв або `rollback checkpoint`'],
          ['Gate 3 (Кількісний diff)', 'Лічильники MAC, L2RIB, VRF RIB summary', 'Лічильники збігаються з базою; немає втрат префіксів', 'Запустити відкат при незрозумілій втраті тенанта'],
          ['Gate 4 (Soak і збереження)', '15–30 хв лічильники/CoPP + `copy run start`', '0 нових CRC/CoPP втрат; чистий syslog', 'Зберегти startup-config і закрити заявку на зміну']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Вікно обслуговування закрили «успішно» о 03:00, але о 09:00 Tenant-B повідомляє про зникнення віддалених підмереж',
          causes: [
            'Інженер перевірив лише `show bgp l2vpn evpn summary` (сесія Established), не порівнявши `show ip route vrf TENANT-B summary` чи `show nve vni` з базовими лічильниками.',
            'Тиха помилка VNI чи імпорту RT вибила маршрути Tenant-B, поки Tenant-A лишався справним.'
          ],
          resolution: [
            'Запровадьте обовʼязковий кількісний diff по кожному VRF і VNI (`show nve vni | include Down`, `show ip route vrf all summary`).',
            'Ніколи не закривайте зміну без звірки кількості маршрутів VRF і записів L2RIB MAC-IP із базовим зрізом до змін.'
          ]
        },
        {
          symptom: 'Дрібна зміна конфігу Leaf тижнями працює в RAM, але ламає фабрику після неповʼязаного вимкнення живлення',
          causes: [
            'Оператор перевірив роботу й пішов, забувши виконати `copy running-config startup-config`.',
            'Або ж `copy running-config startup-config` виконали *до* Gate 2, зацементувавши биту конфігурацію.'
          ],
          resolution: [
            'Завжди знімайте `checkpoint` перед правкою, пройдіть Gates 2–4 і запускайте `copy running-config startup-config` лише останнім кроком Gate 4.',
            'Запустіть щотижневий аудит дрейфу конфігурацій (`show running-config diff`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова й виконання автоматизованого Runbook Pre/Post Change Gate для EVPN',
        objectives: [
          'Сформувати єдиний блок команд для збору базового рівня NX-OS EVPN до та після змін',
          'Відпрацювати кількісний diff лічильників і відкат по checkpoint за таймером Abort Trigger'
        ],
        steps: [
          'Створіть `checkpoint pre-chg` і зафіксуйте базові лічильники (`nve peers`, `nve vni`, `bgp l2vpn evpn`, `l2route`, `mac`, `vrf route summary`).',
          'Внесіть контрольовану зміну, повторно зберіть базовий зріз і порівняйте всі кількості та фільтр `Down`.',
          'Перевірте, що `show running-config diff` порожній після фінального `copy running-config startup-config`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому перевірки лише show bgp l2vpn evpn summary недостатньо як контрольних воріт після змін?',
          a: 'B1-B2: Вона доводить лише те, що BGP-зʼєднання підняті, а не те, що всі VNI, маршрути та MAC-адреси пережили зміну. Деталі Senior: Навіть за BGP `Established` після змін один L2VNI може залишитися `Down`, половина `l2route` — зникнути, Type-5 — не імпортуватися в VRF або зростати CRC/CoPP втрати на Spine. Обовʼязкові кількісні diff по NVE, L2RIB, MAC і VRF RIB.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому copy running-config startup-config слід виконувати ЛИШЕ після проходження пост-воріт, а checkpoint — ДО початку редагування?',
          a: 'B1-B2: Резервний checkpoint перед початком дає миттєве скасування змін, а очікування зі збереженням startup-config не дає закріпити зламану конфігурацію. Деталі Senior: `checkpoint pre-chg` захищає від помилок через `rollback running-config checkpoint pre-chg`. Залишення `startup-config` незмінним до проходження Gates 2–4 гарантує, що аварійне живлення поверне останній завідомо справний стан.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Які приховані операційні проблеми виявляють команди show cores і show policy-map interface control-plane у базовому зрізі EVPN?',
          a: 'B1-B2: Вони виявляють тихі програмні падіння процесів і скидання CPU rate-limiter, які не кладуть увесь комутатор. Деталі Senior: Процес `l2fm`, `nve` або `bgp` після збою може автоматично перезапуститися за секунди, лишивши дамп (`show cores`), тоді як лічильники CoPP (`show policy-map interface control-plane`) показують голодування ARP/BGP/BFD перед повним розривом сесій.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому кожен план робіт в одній фабриці EVPN повинен мати жорсткий Abort Trigger Time разом із перевірками Gate 1 до змін?',
          a: 'B1-B2: Перевірка до початку не дає накласти дві проблеми одну на одну, а чіткий ліміт часу змушує інженерів вчасно відкотитися замість відлагодження під час простою. Деталі Principal: Gate 1 блокує старт за наявних дефектів (втрачений Spine ECMP, розбіжність vPC, core dumps). Якщо Gate 2 падає після перемикання, Abort Trigger Time (наприклад, 10 хв) запускає детермінований `rollback` для відновлення SLA перед розслідуванням причини.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Produkcyjne bazowe poziomy operacyjne NX-OS EVPN: weryfikacja Pre/Post i Change Gates',
      designBrief:
        'Wdróż powtarzalne złote bazowe poziomy operacyjne NX-OS 10.4(x) dla jednej fabryki, ustrukturyzowane porównania stanu przed i po zmianie oraz rygorystyczne bramki Go/No-Go przed zamknięciem okna serwisowego.',
      overview:
        'Wysokodostępne fabryki VXLAN BGP EVPN częściej zawodzą nie przez egzotyczne błędy protokołów, lecz przez **zbyt wcześnie zamknięte, niezweryfikowane zmiany**. Traktowanie „SSH wrócił i `ping` działa” jako walidacji ukrywa zrzucone VNI, osierocone VTEP, cichą utratę wpisów MAC czy połowicznie zbieżne ścieżki ECMP aż do poniedziałkowego szczytu ruchu. Operatorzy Senior i Principal egzekwują deterministyczne **złote poziomy bazowe** i **bramki Pre/Post-Change** — zbierając `show nve`, `show bgp l2vpn evpn`, `show l2route`, liczniki tras VRF, MAC oraz delty błędów interfejsów przed każdą zmianą i po niej.',
      keyConcepts: [
        {
          term: 'Złoty zestaw telemetrii bazowej (pojedyncza fabryka NX-OS 10.4)',
          detail: 'Każdy zrzut bazowy Leaf i Spine obejmuje: zdrowie systemu (`show version`, `show module`, `show environment`, `show cores`), underlay (`show ip ospf neighbors`, `show ip route summary`, `show interface counters errors`), overlay (`show nve peers`, `show nve vni`, `show bgp l2vpn evpn summary`) oraz liczniki przekazywania (`show mac address-table count`, `show ip route vrf all summary`, `show l2route evpn mac all | count`).'
        },
        {
          term: 'Ilościowy diff Pre/Post zamiast wzrokowego skanowania',
          detail: 'Porównuj dokładne liczby tras, MAC, peerów NVE i VNI przed pracami i po nich (`diff pre.txt post.txt`). Utrata 1 z 24 peerów NVE lub 80 z 1 200 wpisów MAC w `VRF-PROD` jest natychmiast widoczna w różnicy ilościowej — nawet gdy `show bgp l2vpn evpn summary` wygląda na zdrowe.'
        },
        {
          term: 'Obowiązkowe twarde Change Gates i okna wygrzewania (Soak)',
          detail: 'Zdefiniuj jawne **bramki Go / No-Go**: (Gate 1) przed zmianą zero awarii krytycznych + zapisany `checkpoint`; (Gate 2) po zmianie 100% peerów NVE `UP`, 0 `Down` VNI, 0 nieoczekiwanie utraconych prefiksów BGP, 0 nowych strat CRC/CoPP; (Gate 3) 15–30 minut obserwacji soak przed zamknięciem prac.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zbieranie `show cores` i `show system reset-reason` w poziomie bazowym',
          detail: 'Ciche restarty procesów (`l2fm`, `nve`, `bgp`) często zostawiają zrzuty pamięci (`show cores`) lub wyzerowany czas uptime sesji w `show bgp l2vpn evpn summary`, mimo że sam przełącznik nie zrestartował się. Kontrola `show cores` i `show processes cpu history` wykrywa ukrytą niestabilność jeszcze przed otwarciem okna.'
        },
        {
          title: 'Dlaczego `copy running-config startup-config` i `checkpoint` są potrzebne razem',
          detail: 'W NX-OS `checkpoint` tworzy szybki cel wycofania na bootflash, podczas gdy `copy running-config startup-config` zapewnia przetrwanie zaniku zasilania. Procedura wymaga `checkpoint` *przed* zmianami i `copy running-config startup-config` *dopiero po* zaliczeniu bramek po zmianie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie rozpoczynaj planowej aktualizacji NX-OS ani zmiany w fabryce, jeśli Pre-Change Gate 1 wykaże już zdegradowany węzeł vPC, brakujące sąsiedztwo Spine ECMP lub niespodziewany plik core — usuń usterkę lub odwołaj zmianę, zanim nałożą się dwie awarie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'W każdym planie zmiany zapisz sztywny **czas wyzwolenia wycofania (Abort Trigger Time)** — np. jeśli Post-Change Gate 2 nie przechodzi dłużej niż 10 minut po przełączeniu, uruchom automatyczny `rollback running-config checkpoint pre-chg-<id>` zamiast debugowania na żywo podczas przestoju usługi.'
        }
      ],
      cliTitles: [
        'Skrypt zbierania złotego poziomu bazowego przed zmianą (Read-Only) (Simulated evidence)',
        'Weryfikacja bramek po zmianie i bezpieczny zapis konfiguracji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `checkpoint pre-chg-20261221` powiódł się, `show cores` jest puste, `show nve vni | include Down` zwraca zero linii, liczniki NVE peer/BGP/L2RIB/MAC po zmianie zgadzają się z poziomem bazowym, `show policy-map interface control-plane` wykazuje zero nowych strat, a `copy running-config startup-config` utrwala czysty stan.',
      comparisonTable: {
        title: 'Lista kontrolna Change Gates dla jednej fabryki NX-OS EVPN',
        headers: ['Etap bramki', 'Obowiązkowa weryfikacja', 'Kryterium zaliczenia', 'Działanie przy porażce'],
        rows: [
          ['Gate 1 (Przed zmianą)', 'Core/sprzęt/vPC/Underlay + `checkpoint`', '0 core, vPC `success`, wszystkie Spine UP', 'NO-GO: przerwij zmianę i usuń istniejącą usterkę'],
          ['Gate 2 (Zaraz po)', '`nve peers`, `nve vni`, `bgp evpn summary`', '100% peerów/VNI `Up`, zero `Down` VNI', 'Analiza <= 10 min lub `rollback checkpoint`'],
          ['Gate 3 (Ilościowy diff)', 'Liczniki MAC, L2RIB, VRF RIB summary', 'Liczniki zgodne z bazą; brak utraty prefiksów', 'Wykonaj wycofanie przy niewyjaśnionej utracie najemcy'],
          ['Gate 4 (Soak i zapis)', '15–30 min liczniki/CoPP + `copy run start`', '0 nowych strat CRC/CoPP; czysty syslog', 'Zapisz startup-config i zamknij zgłoszenie zmiany']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Okno serwisowe zamknięto „pomyślnie” o 03:00, lecz o 09:00 Tenant-B zgłasza brak zdalnych podsieci',
          causes: [
            'Inżynier sprawdził wyłącznie `show bgp l2vpn evpn summary` (sesja Established), nie porównując `show ip route vrf TENANT-B summary` ani `show nve vni` z licznikami bazowymi.',
            'Cichy błąd VNI lub importu RT usunął trasy Tenant-B, podczas gdy Tenant-A pozostał zdrowy.'
          ],
          resolution: [
            'Wymuś ilościowe diffy dla każdego VRF i VNI (`show nve vni | include Down`, `show ip route vrf all summary`).',
            'Nigdy nie zamykaj zmiany bez porównania liczby tras VRF oraz wpisów L2RIB MAC-IP ze stanem bazowym sprzed zmiany.'
          ]
        },
        {
          symptom: 'Drobna zmiana konfiguracji Leaf działa tygodniami w RAM, ale psuje fabrykę po niepowiązanej przerwie zasilania',
          causes: [
            'Operator zweryfikował działanie i wyszedł bez uruchomienia `copy running-config startup-config`.',
            'Albo odwrotnie — `copy running-config startup-config` wykonano *przed* Gate 2, utrwalając uszkodzoną konfigurację.'
          ],
          resolution: [
            'Zawsze rób `checkpoint` przed edycją, zalicz Gates 2–4 i wykonuj `copy running-config startup-config` dopiero jako ostatni krok Gate 4.',
            'Uruchom cotygodniowy audyt dryfu konfiguracji (`show running-config diff`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa i wykonanie zautomatyzowanego runbooka Pre/Post Change Gate EVPN',
        objectives: [
          'Zbudować pojedynczy zestaw poleceń do zbierania poziomu bazowego NX-OS EVPN przed i po zmianie',
          'Przećwiczyć ilościowy diff liczników oraz wycofanie z checkpointa według czasu Abort Trigger'
        ],
        steps: [
          'Zapisz `checkpoint pre-chg` i zbierz liczniki bazowe (`nve peers`, `nve vni`, `bgp l2vpn evpn`, `l2route`, `mac`, `vrf route summary`).',
          'Wprowadź kontrolowaną zmianę, ponownie zbierz zrzut bazowy i porównaj wszystkie liczby oraz filtr `Down`.',
          'Sprawdź, że `show running-config diff` jest puste po końcowym `copy running-config startup-config`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego samo sprawdzenie show bgp l2vpn evpn summary nie wystarcza jako bramka walidacyjna po zmianie?',
          a: 'B1-B2: Dowodzi to tylko, że połączenia BGP działają, a nie że wszystkie VNI, trasy i adresy MAC przetrwały zmianę. Szczegóły Senior: Nawet przy BGP `Established` zmiana może zostawić jeden L2VNI w `Down`, zgubić połowę `l2route`, zablokować import Type-5 do VRF lub zacząć generować straty CRC/CoPP na Spine. Obowiązkowe są ilościowe diffy dla NVE, L2RIB, MAC i VRF RIB.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego copy running-config startup-config należy wykonać DOPIERO po przejściu bramek po zmianie, a checkpoint PRZED edycją?',
          a: 'B1-B2: Zapisanie checkpointa przed startem daje natychmiastowy przycisk cofnięcia, a wstrzymanie zapisu startup-config chroni przed utrwaleniem błędnej zmiany. Szczegóły Senior: `checkpoint pre-chg` zabezpiecza przed pomyłką poprzez `rollback running-config checkpoint pre-chg`. Pozostawienie `startup-config` bez zmian do zaliczenia Gates 2–4 gwarantuje, że awaria zasilania przywróci ostatni znany sprawny stan.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jakie ukryte problemy operacyjne wykrywają polecenia show cores i show policy-map interface control-plane w zrzucie bazowym EVPN?',
          a: 'B1-B2: Wykrywają ciche awarie procesów i zrzuty mechanizmu ograniczania CPU, które nie wyłączają całego przełącznika. Szczegóły Senior: Proces `l2fm`, `nve` lub `bgp` po błędzie może zrestartować się w kilka sekund, zostawiając zrzut (`show cores`), natomiast liczniki CoPP (`show policy-map interface control-plane`) ujawniają głodzenie pakietów ARP/BGP/BFD przed pełnym zerwaniem sesji.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego każdy plan prac w pojedynczej fabryce EVPN musi określać sztywny Abort Trigger Time obok kontroli wstępnych Gate 1?',
          a: 'B1-B2: Kontrola przed zmianą zapobiega nałożeniu dwóch usterek na siebie, a ścisły limit czasu powstrzymuje inżynierów przed debugowaniem w trakcie awarii zamiast wycofania. Szczegóły Principal: Gate 1 blokuje start przy istniejących defektach (brakujący Spine ECMP, niezgodność vPC, pliki core). Jeśli Gate 2 zawiedzie po przełączeniu, Abort Trigger Time (np. 10 min) wymusza deterministyczny `rollback`, aby przywrócić SLA przed dalszą analizą.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
