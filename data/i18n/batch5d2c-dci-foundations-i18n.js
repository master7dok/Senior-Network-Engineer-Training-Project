// Batch 5D.2C EVPN Multi-Site, DCI & NDFC Expert Masterclass — Module 1 Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, protocol names, RFCs, IP addresses, VNIs, ASNs, and identifiers in English.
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

  const regCat = (vendorId, id, ukCat, plCat) => {
    ensureVendor('uk', vendorId).categories[id] = ukCat;
    ensureVendor('pl', vendorId).categories[id] = plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regCat(
    'cisco',
    'evpn-multisite-dci-ndfc-masterclass',
    {
      name: 'EVPN Multi-Site, DCI та NDFC: майстер-клас рівня Expert',
      summary:
        'Архітектурне проєктування Data Center Interconnect (DCI), EVPN Multi-Site Border Gateways (BGW), маршрутизації Inter-Site Network (ISN), шифрування транспорту CloudSec/MACsec та мультифабричної автоматизації Nexus Dashboard Fabric Controller (NDFC) на Cisco Nexus 9000 NX-OS 10.4(x).'
    },
    {
      name: 'EVPN Multi-Site, DCI i NDFC: kurs mistrzowski poziomu Expert',
      summary:
        'Architektoniczna inżynieria Data Center Interconnect (DCI), EVPN Multi-Site Border Gateways (BGW), trasowania Inter-Site Network (ISN), szyfrowania transportu CloudSec/MACsec oraz wielofabrycznej automatyzacji Nexus Dashboard Fabric Controller (NDFC) na Cisco Nexus 9000 NX-OS 10.4(x).'
    }
  );

  regSub(
    'cisco',
    'ms-dci-foundations',
    {
      name: 'Інженерія зʼєднання дата-центрів (DCI)',
      summary:
        'Компроміси між розширенням L2 і маршрутизованим L3 DCI, темне волокно та когерентна оптика DWDM, Carrier Ethernet і транспорт IP/MPLS, фізичне розмаїття шляхів і SRLG, фізика затримок світла й BDP, MTU та накладні витрати шифрування, топології Active/DR, промислові підключення майданчиків, математика ємності реплікації та міжсайтове врядування.'
    },
    {
      name: 'Inżynieria połączeń między centrami danych (DCI)',
      summary:
        'Kompromisy między rozciąganiem L2 a trasowanym L3 DCI, ciemne włókna i spójna optyka DWDM, Carrier Ethernet oraz transport IP/MPLS, fizyczna różnorodność ścieżek i grupy SRLG, fizyka opóźnień optycznych i BDP, MTU oraz narzut szyfrowania, topologie Active/DR, przemysłowa łączność zakładów z DC, matematyka pojemności replikacji oraz ład operacyjny między ośrodkami.'
    }
  );

  // =========================================================================
  // 1. ms5d2c-dci-purpose-l2-vs-l3
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-purpose-l2-vs-l3',
    {
      title: 'Призначення DCI та компроміси між розширенням L2 і маршрутизованим L3 DCI',
      designBrief:
        'Визначте архітектурні межі між маршрутизованим Layer 3 DCI та вибірковим розширенням Layer 2 в середовищі EuroForge Precision Manufacturing GmbH, відокремивши розтягнутий VLAN 110 у TENANT-ERP від нерозтягнутих навантажень TENANT-OT-WMS.',
      overview:
        '**Data Center Interconnect (DCI)** зʼєднує два або більше географічно розділені дата-центри — такі як **DC-ALPHA** (`site-id 100`, ASN `65100`, `10.100.0.0/16`), **DC-BETA** (`site-id 200`, ASN `65200`, `10.200.0.0/16`) та **DR-GAMMA** (`site-id 300`, ASN `65300`, `10.230.0.0/16`) — для мобільності навантажень, синхронної й асинхронної реплікації сховищ, спільних сервісів та регіонального аварійного відновлення. Головне архітектурне рішення — вибір між **маршрутизованим Layer 3 DCI** та **розширенням Layer 2**: L3 DCI зберігає чітку ізоляцію широкомовлення й меж відмови, тоді як L2-розширення зберігає неперервність IP/MAC-підмережі ціною реплікації BUM і ризику асиметричного вхідного/вихідного трафіку.',
      keyConcepts: [
        {
          term: 'Маршрутизований Layer 3 DCI як базовий стандарт',
          detail: 'Обмін лише IP-префіксами (EVPN Type-5 або VRF-Lite eBGP) між `DC-ALPHA` і `DC-BETA` обмежує ARP, unknown unicast і флуктуації MAC усередині кожного ЦОД. `TENANT-OT-WMS` (`L3VNI 50200`, нерозтягнутий) працює за цією моделлю, щоб шторм у підмережі складських сканерів у `DC-ALPHA` ніколи не поширився через `DCI-CARRIER-A` або `DCI-CARRIER-B`.'
        },
        {
          term: 'Обмежене L2-розширення через EVPN Multi-Site',
          detail: 'Коли застарілим кластерам або живому vMotion потрібна спільна адресація підмережі — як у `TENANT-ERP` (`L3VNI 50100`, розтягнутий VLAN `110` / `L2VNI 10110`) — EVPN Multi-Site термінує локальні тунелі VXLAN на Border Gateways (BGW) і переінкапсулює міжсайтові кадри замість прокладання сирих транків STP через WAN.'
        },
        {
          term: 'Тромбонінг вхідного/вихідного трафіку в розтягнутих підмережах',
          detail: 'Коли `10.100.110.0/24` активна в обох ЦОД (`DC-ALPHA` і `DC-BETA`), периметрові фаєрволи анонсують єдиний агрегат `/24`, якщо не налаштовано інʼєкцію хост-маршрутів `/32` або керування через GSLB/DNS. Трафік, що прийшов у `DC-BETA` до ВМ у `DC-ALPHA`, двічі перетинає DCI.'
        },
        {
          term: 'Ізоляція домену відмови проти операційної зручності',
          detail: 'Безумовне розтягування L2 («розтягнути кожен VLAN про всяк випадок») звʼязує долі control plane `DC-ALPHA` та `DC-BETA` й провокує міжсайтові шторми ARP або split-brain. Досвідчені архітектори вимагають письмового обґрунтування від застосунку перед дозволом будь-якого L2VNI-розтягування.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура вибіркового L2-розтягування та нерозтягнутого L3 DCI в EuroForge',
          detail:
            'Схема сегментації EuroForge Multi-Site:\n```\n  DC-ALPHA (site-id 100, ASN 65100)          DC-BETA (site-id 200, ASN 65200)\n  +--------------------------------+         +--------------------------------+\n  | TENANT-ERP (L3VNI 50100)       |         | TENANT-ERP (L3VNI 50100)       |\n  |  VLAN 110 / L2VNI 10110 [L2] <-+-DCI-A/B-+-> VLAN 110 / L2VNI 10110 [L2]  |\n  | TENANT-OT-WMS (L3VNI 50200)    |         | TENANT-OT-WMS (L3VNI 50200)    |\n  |  VLAN 210 [Local L2 only] <----+--L3 T5--+-> VLAN 220 [Local L2 only]     |\n  | TENANT-SHARED (L3VNI 50900)    |         | TENANT-SHARED (L3VNI 50900)    |\n  +--------------------------------+         +--------------------------------+\n                 \\                                       /\n                  +--- ISN-RS-01/02 (ASN 65099) ---------+--- DR-GAMMA (site-id 300)\n```\nЛише `L2VNI 10110` у `TENANT-ERP` використовує L2-розширення EVPN Multi-Site; `TENANT-OT-WMS` взаємодіє виключно через L3-маршрутизацію EVPN Type-5.'
        },
        {
          title: 'Розмежування control plane через Multi-Site BGW проти сирого VPLS/EoMPLS',
          detail:
            'Застарілі рішення DCI зʼєднували комутатори агрегації псевдопроводами EoMPLS або VPLS, передаючи BPDU STP та широкомовні кадри між майданчиками. Натомість NX-OS 10.4(x) EVPN Multi-Site BGW примусово блокують BPDU STP на межі фабрики, використовують `multisite ingress-replication` вибірково для потрібних VNI й обмінюються привʼязками MAC/IP через BGP EVPN (`AF l2vpn evpn`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перед ввімкненням пірингу DCI підтвердьте унікальність BGP ASN (`65100`, `65200`, `65300`), унікальних `evpn multisite border-gateway` site-id (`100`, `200`, `300`) і неперетинних IP-пулів у `TENANT-OT-WMS`. Операційний ризик: розтягування L2VNI між ЦОД без порогів storm-control та пригнічення ARP (`suppress-arp`) дозволяє несправній мережевій карті в `DC-ALPHA` наситити `DCI-CARRIER-A` і вплинути на сервери `DC-BETA` у `L2VNI 10110`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зафіксуйте `checkpoint pre-dci-l2-stretch` на BGW `DC-ALPHA` і `DC-BETA` до ввімкнення `multisite ingress-replication` на `L2VNI 10110`. Якщо виникають сплески міжсайтового BUM-трафіку або дропи асиметричного фаєрвола, вимкніть `multisite ingress-replication` під `member vni 10110` на інтерфейсі NVE (зберігаючи `L3VNI 50100`) або виконайте `rollback running-config checkpoint pre-dci-l2-stretch` протягом 30 секунд.'
        }
      ],
      cliTitles: [
        'Вибіркове L2VNI-розтягування (TENANT-ERP) та L3-політика VNI на NX-OS 10.4(x) BGW (Simulated evidence)',
        'Перевірка стану Multi-Site для розтягнутого L2VNI та нерозтягнутого L3VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite border-gateway` показує `Site-ID: 100` з активним `BGW-VIP` на `loopback100`; `show nve vni 10110` підтверджує `Multi-Site: Ingress-Repl` для `TENANT-ERP`, тоді як `show nve vni 50200` показує, що `TENANT-OT-WMS` працює виключно як L3VNI (`Type: L3 [50200]`) без міжсайтового L2 BUM-флуду.',
      comparisonTable: {
        title: 'Маршрутизований L3 DCI проти L2-розширення EVPN Multi-Site та застарілого мостового DCI',
        headers: ['Архітектурний критерій', 'Маршрутизований L3 DCI (EVPN Type-5)', 'EVPN Multi-Site L2 (вибірковий L2VNI)', 'Застарілий EoMPLS / VPLS DCI'],
        rows: [
          ['Радіус Broadcast і STP', 'Суворо локально на майданчику; без L2-флуду в WAN', 'Обмежено на розтягнутий L2VNI; BPDU блокуються на BGW', 'Спільний L2-домен між ЦОД; ризик STP/TCN'],
          ['Мобільність IP навантажень', 'Потребує DNS/GSLB або зміни IP при перемиканні', 'Зберігає IP/MAC між DC-ALPHA та DC-BETA', 'Зберігає IP/MAC без оптимізації хост-маршрутів BGP'],
          ['Оптимізація вхідного шляху', 'Детермінована сумаризація IP на майданчик', 'Підтримує хост-маршрути /32 за підтримки L3-краю', 'Виражений тромбонінг через активний шлюз HSRP/VRRP'],
          ['Мапінг тенантів EuroForge', 'TENANT-OT-WMS (L3VNI 50200) та TENANT-SHARED (50900)', 'TENANT-ERP (L3VNI 50100, VLAN 110 / L2VNI 10110)', 'Заборонено в продакшені EuroForge']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хости в TENANT-OT-WMS (L3VNI 50200) втрачають міжсайтову звʼязність після випадкового призначення однакового VLAN 210 і підмережі в DC-BETA',
          causes: [
            'Оскільки `TENANT-OT-WMS` є нерозтягнутим L3-тенантом, перетинні префікси `10.100.210.0/24` в `DC-ALPHA` та `DC-BETA` створюють конфліктні маршрути EVPN Type-5 і призводять до blackholing зворотного трафіку.',
            'IPAM не забезпечив унікальний розподіл підмереж на майданчик для нерозтягнутих тенантів.'
          ],
          resolution: [
            'Призначте окремі підмережі на майданчик для нерозтягнутих OT/WMS VRF (`10.100.210.0/24` у `DC-ALPHA` проти `10.200.220.0/24` у `DC-BETA`).',
            'Перевірте `show bgp l2vpn evpn route-type 5 vrf TENANT-OT-WMS`, щоб підтвердити роздільні префікси від `ASN 65100` та `ASN 65200`.'
          ]
        },
        {
          symptom: 'Відповіді north-south від ERP-серверів у DC-BETA (VLAN 110) періодично дропаються на периметрових фаєрволах DC-ALPHA',
          causes: [
            'Розтягнутий `L2VNI 10110` анонсує однакову `/24` з обох ЦОД, через що вхідний трафік заходить у фаєрвол `DC-ALPHA`, а відповідь виходить через локальний фаєрвол `DC-BETA`.',
            'Анонс хост-маршрутів `/32` у бік Border Leaf / фаєрволів відфільтрований prefix-list лише для `/24`.'
          ],
          resolution: [
            'Налаштуйте локалізоване керування входом (GSLB/VIP на сайт або `/32` хост-маршрути на кластерні фаєрволи) або закріпіть активний вхід ERP за `DC-ALPHA` у штатному режимі.',
            'Перевірте симетрію шляху через `show ip route 10.100.110.x vrf TENANT-ERP` на Border Leaf обох дата-центрів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому архітектор має за замовчуванням обирати маршрутизований Layer 3 DCI замість розтягування Layer 2 VLAN для всіх тенантів?',
          a: 'B1-B2: Маршрутизований L3 DCI утримує широкомовні шторми, ARP-флуд та збої STP усередині одного дата-центру. Деталі Senior: В EuroForge утримання `TENANT-OT-WMS` (`L3VNI 50200`) суворо в L3 ізолює широкомовний трафік цехових сканерів у `DC-ALPHA` або `DC-BETA`. L2-розширення створює спільну долю, витрачає смугу DCI на BUM-трафік і ускладнює симетрію stateful-фаєрволів. Уточнення: Коли L2-розширення виправдане? Лише коли застарілий кластер або жива міграція в `TENANT-ERP` (`VLAN 110` / `L2VNI 10110`) прямо вимагає спільної підмережі.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як NX-OS EVPN Multi-Site запобігає проходженню BPDU STP та широкомовних штормів через DCI при розтягуванні VLAN 110?',
          a: 'B1-B2: EVPN Multi-Site BGW термінують локальні VXLAN-тунелі й передають кадри через BGP EVPN без наскрізного STP-моста. Деталі Senior: На відміну від EoMPLS або VPLS, NX-OS BGW відкидають BPDU STP на межі фабрики, пригнічують ARP (`suppress-arp`) через таблиці BGP EVPN Type-2 і реплікують міжсайтовий BUM-трафік вибірково лише на VNI з `multisite ingress-replication`. Уточнення: Що станеться, якщо `delay-restore` надто короткий після перезавантаження BGW? Передчасна активація BGW може втратити трафік до завершення збіжності underlay/overlay.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть проблему асиметричного тромбонінгу фаєрволів, коли TENANT-ERP VLAN 110 активний одночасно в DC-ALPHA та DC-BETA.',
          a: 'B1-B2: Зовнішній трафік може зайти через DC-ALPHA, а сервер у DC-BETA відповість через DC-BETA, що зламає stateful-фаєрвол. Деталі Senior: Оскільки обидва сайти анонсують `10.100.110.0/24`, вхідний кампусний потік іде через фаєрвол `DC-ALPHA`, перетинає `DCI-CARRIER-A` до сервера в `DC-BETA` і виходить через локальний `anycast gateway` до фаєрвола `DC-BETA`, який дропає потік як out-of-state SYN-ACK. Помʼякшення: хост-маршрути `/32`, кластерна синхронізація стану фаєрволів або GSLB-керування. Уточнення: Як `TENANT-SHARED` (`L3VNI 50900`) уникає цього? Виділенням окремих префіксів на сайт.',
          difficulty: 'Senior'
        },
        {
          q: 'Керівництво EuroForge просить розтягнути всі 40 виробничих OT VLAN між DC-ALPHA та DR-GAMMA для «миттєвого DR». Захистіть відмову й запропонуйте альтернативу.',
          a: 'B1-B2: Розтягування 40 OT VLAN поєднує домени відмови продакшену та DR, тож одна несправність у цеху може зупинити обидва майданчики. Деталі Senior: Захистіть межу за трьома факторами: (1) цехові PLC/WMS покладаються на балакучі L2-протоколи та ARP, навантажуючи `DCI-CARRIER-A/B`, (2) політики безпеки між OT-зонами втрачають чисту привʼязку до сайту, і (3) петля чи шкідливе ПЗ в `DC-ALPHA` поширюється на `DR-GAMMA`. Запропонуйте L3 DCI через `TENANT-OT-WMS` (`L3VNI 50200`) із автоматизованим DNS/GSLB-перемиканням під час DR, залишивши L2 лише для `TENANT-ERP` `L2VNI 10110`. Уточнення: Яка метрика підтвердить рішення? Заміряний DR RTO із DNS-автоматизацією у межах SLA за нульового міжсайтового OT BUM-трафіку.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відокремлення розтягнутого ERP L2VNI від L3-only OT-WMS VRF на Multi-Site BGW',
        objectives: [
          'Перевірити, що `multisite ingress-replication` увімкнено виключно на `L2VNI 10110` (`TENANT-ERP`) і відсутнє на `TENANT-OT-WMS` (`L3VNI 50200`).',
          'Спостерігати мобільність MAC/IP EVPN Type-2 для VLAN 110 проти обміну IP-префіксами EVPN Type-5 для `TENANT-OT-WMS`.'
        ],
        steps: [
          'Перевірте `show nve vni` і `show bgp l2vpn evpn` на BGW `DC-ALPHA` та `DC-BETA`, підтвердивши піринг `site-id 100` і `site-id 200` через `ISN-RS-01/02` (`ASN 65099`).',
          'Зімітуйте перенесення тестового MAC ВМ у `VLAN 110` з `DC-ALPHA` до `DC-BETA` та простежте збільшення sequence у BGP EVPN Type-2.',
          'Підтвердьте, що `TENANT-OT-WMS` (`10.100.210.0/24` та `10.200.220.0/24`) обмінюється лише префіксами EVPN Type-5 без міжсайтового ARP/BUM.'
        ]
      }
    },
    {
      title: 'Cel DCI oraz kompromisy między rozciąganiem L2 a trasowanym L3 DCI',
      designBrief:
        'Wyznacz granice architektoniczne między trasowanym Layer 3 DCI a selektywnym rozciąganiem Layer 2 w środowisku EuroForge Precision Manufacturing GmbH, oddzielając rozciągnięty VLAN 110 w TENANT-ERP od nierozciąganych obciążeń TENANT-OT-WMS.',
      overview:
        '**Data Center Interconnect (DCI)** łączy dwie lub więcej geograficznie rozproszonych fabryk centrów danych — takich jak **DC-ALPHA** (`site-id 100`, ASN `65100`, `10.100.0.0/16`), **DC-BETA** (`site-id 200`, ASN `65200`, `10.200.0.0/16`) i **DR-GAMMA** (`site-id 300`, ASN `65300`, `10.230.0.0/16`) — na potrzeby mobilności obciążeń, replikacji pamięci masowych, usług współdzielonych oraz odzyskiwania po awarii. Kluczowy podział dotyczy wyboru między **trasowanym Layer 3 DCI** a **rozciąganiem Layer 2**: L3 DCI izoluje domeny rozgłoszeniowe i awarie na poziomie ośrodka, natomiast rozciąganie L2 zachowuje ciągłość adresów IP/MAC między ośrodkami kosztem replikacji BUM i ryzyka asymetrii ruchu.',
      keyConcepts: [
        {
          term: 'Trasowany Layer 3 DCI jako domyślny standard bazowy',
          detail: 'Wymiana wyłącznie prefiksów IP (EVPN Type-5 lub VRF-Lite eBGP) między `DC-ALPHA` a `DC-BETA` ogranicza ARP, unknown unicast i niestabilność MAC do pojedynczego ośrodka. `TENANT-OT-WMS` (`L3VNI 50200`, nierozciągany) stosuje ten model, aby burza skanerów magazynowych w `DC-ALPHA` nigdy nie przeszła przez `DCI-CARRIER-A` lub `DCI-CARRIER-B`.'
        },
        {
          term: 'Ograniczone rozciąganie Layer 2 z EVPN Multi-Site',
          detail: 'Gdy starsze klastry lub żywy vMotion wymagają wspólnej podsieci — jak w `TENANT-ERP` (`L3VNI 50100`, rozciągnięty VLAN `110` / `L2VNI 10110`) — EVPN Multi-Site terminuje lokalne tunele VXLAN na Border Gateways (BGW) i przeenkapsuluje ramki między ośrodkami zamiast mostkowania surowego STP przez WAN.'
        },
        {
          term: 'Tromboning ruchu wejściowego/wyjściowego w rozciągniętych podsieciach',
          detail: 'Gdy `10.100.110.0/24` działa aktywnie w `DC-ALPHA` i `DC-BETA`, zapory brzegowe rozgłaszają pojedynczy agregat `/24`, o ile nie wdrożono tras hostów `/32` lub sterowania GSLB/DNS. Ruch trafiający do `DC-BETA` dla VM w `DC-ALPHA` pokonuje łącze DCI dwukrotnie.'
        },
        {
          term: 'Izolacja domeny awarii vs wygoda operacyjna',
          detail: 'Bezwarunkowe rozciąganie L2 („rozciągnij każdy VLAN na wszelki wypadek”) sprzęga płaszczyzny sterowania `DC-ALPHA` i `DC-BETA`, sprzyjając burzom ARP i split-brain klastrów. Doświadczeni architekci wymagają pisemnego uzasadnienia aplikacyjnego przed dopuszczeniem dowolnego rozciągnięcia L2VNI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura selektywnego rozciągania L2 i nierozciąganego L3 DCI w EuroForge',
          detail:
            'Plan segmentacji EuroForge Multi-Site:\n```\n  DC-ALPHA (site-id 100, ASN 65100)          DC-BETA (site-id 200, ASN 65200)\n  +--------------------------------+         +--------------------------------+\n  | TENANT-ERP (L3VNI 50100)       |         | TENANT-ERP (L3VNI 50100)       |\n  |  VLAN 110 / L2VNI 10110 [L2] <-+-DCI-A/B-+-> VLAN 110 / L2VNI 10110 [L2]  |\n  | TENANT-OT-WMS (L3VNI 50200)    |         | TENANT-OT-WMS (L3VNI 50200)    |\n  |  VLAN 210 [Local L2 only] <----+--L3 T5--+-> VLAN 220 [Local L2 only]     |\n  | TENANT-SHARED (L3VNI 50900)    |         | TENANT-SHARED (L3VNI 50900)    |\n  +--------------------------------+         +--------------------------------+\n                 \\                                       /\n                  +--- ISN-RS-01/02 (ASN 65099) ---------+--- DR-GAMMA (site-id 300)\n```\nWyłącznie `L2VNI 10110` w `TENANT-ERP` korzysta z rozciągania L2 EVPN Multi-Site; `TENANT-OT-WMS` komunikuje się ściśle przez trasowanie L3 EVPN Type-5.'
        },
        {
          title: 'Separacja control plane przez Multi-Site BGW vs surowe VPLS/EoMPLS',
          detail:
            'Starsze projekty DCI łączyły przełączniki agregacyjne pseudoprzewodami EoMPLS lub VPLS, przenosząc ramki BPDU STP i zalewanie między ośrodkami. Natomiast BGW NX-OS 10.4(x) EVPN Multi-Site blokują BPDU STP na granicy fabryki, wymuszają `multisite ingress-replication` wybiórczo na wskazanych VNI oraz wymieniają powiązania MAC/IP przez BGP EVPN (`AF l2vpn evpn`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: przed włączeniem sąsiedztwa DCI potwierdź unikalne numery BGP ASN (`65100`, `65200`, `65300`), unikalne site-id `evpn multisite border-gateway` (`100`, `200`, `300`) oraz rozłączne pule IP w `TENANT-OT-WMS`. Ryzyko operacyjne: rozciągnięcie L2VNI między ośrodkami bez progów storm-control i tłumienia ARP (`suppress-arp`) pozwala uszkodzonej karcie NIC w `DC-ALPHA` wysycić `DCI-CARRIER-A` i zakłócić pracę `DC-BETA` w `L2VNI 10110`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: utwórz `checkpoint pre-dci-l2-stretch` na BGW `DC-ALPHA` i `DC-BETA` przed włączeniem `multisite ingress-replication` dla `L2VNI 10110`. W razie skoków ruchu BUM między ośrodkami lub zrzutów na zaporach asymetrycznych usuń `multisite ingress-replication` spod `member vni 10110` (pozostawiając aktywne `L3VNI 50100`) lub wykonaj `rollback running-config checkpoint pre-dci-l2-stretch` w ciągu 30 sekund.'
        }
      ],
      cliTitles: [
        'Selektywne rozciąganie L2VNI (TENANT-ERP) vs polityka L3-only VNI na NX-OS 10.4(x) BGW (Simulated evidence)',
        'Weryfikacja stanu Multi-Site dla rozciągniętego L2VNI i nierozciąganego L3VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite border-gateway` raportuje `Site-ID: 100` z działającym `BGW-VIP` na `loopback100`; `show nve vni 10110` pokazuje `Multi-Site: Ingress-Repl` dla `TENANT-ERP`, podczas gdy `show nve vni 50200` potwierdza, że `TENANT-OT-WMS` działa wyłącznie jako L3VNI (`Type: L3 [50200]`) bez międzyośrodkowego zalewania L2 BUM.',
      comparisonTable: {
        title: 'Trasowany L3 DCI vs rozciąganie L2 EVPN Multi-Site vs starsze mostkowane DCI',
        headers: ['Wymiar architektoniczny', 'Trasowany L3 DCI (EVPN Type-5)', 'EVPN Multi-Site L2 (selektywny L2VNI)', 'Starszy EoMPLS / VPLS Bridged DCI'],
        rows: [
          ['Promień Broadcast i STP', 'Ściśle lokalny w ośrodku; brak zalewania L2 przez WAN', 'Ograniczony na rozciągnięty L2VNI; BPDU blokowane na BGW', 'Wspólna domena L2 między DC; ryzyko STP/TCN'],
          ['Mobilność IP obciążeń', 'Wymaga DNS/GSLB lub zmiany IP przy przełączeniu', 'Zachowuje IP/MAC między DC-ALPHA i DC-BETA', 'Zachowuje IP/MAC bez optymalizacji tras hostów BGP'],
          ['Optymalizacja ścieżki wejścia', 'Deterministyczna sumaryzacja IP na ośrodek', 'Obsługuje trasy hostów /32 przy wsparciu brzegu L3', 'Wyraźny tromboning przez aktywną bramę HSRP/VRRP'],
          ['Mapowanie dzierżawców EuroForge', 'TENANT-OT-WMS (L3VNI 50200) i TENANT-SHARED (50900)', 'TENANT-ERP (L3VNI 50100, VLAN 110 / L2VNI 10110)', 'Zabronione w produkcji EuroForge']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty w TENANT-OT-WMS (L3VNI 50200) tracą łączność między ośrodkami po przypadkowym przypisaniu tej samej sieci VLAN 210 i podsieci w DC-BETA',
          causes: [
            'Ponieważ `TENANT-OT-WMS` jest nierozciąganym dzierżawcą L3, nakładające się prefiksy `10.100.210.0/24` w `DC-ALPHA` i `DC-BETA` tworzą sprzeczne trasy EVPN Type-5 i powodują blackholing ruchu powrotnego.',
            'System IPAM nie wymusił rozłącznego przydziału podsieci na ośrodek.'
          ],
          resolution: [
            'Przypisz odrębne podsieci na ośrodek dla nierozciąganych VRF OT/WMS (`10.100.210.0/24` w `DC-ALPHA` vs `10.200.220.0/24` w `DC-BETA`).',
            'Zweryfikuj przez `show bgp l2vpn evpn route-type 5 vrf TENANT-OT-WMS` rozłączność prefiksów pochodzących z `ASN 65100` oraz `ASN 65200`.'
          ]
        },
        {
          symptom: 'Odpowiedzi north-south z serwerów ERP w DC-BETA (VLAN 110) są okresowo zrzucane na zaporach brzegowych DC-ALPHA',
          causes: [
            'Rozciągnięty `L2VNI 10110` rozgłasza ten sam blok `/24` z obu ośrodków, przez co ruch przychodzący wchodzi przez zaporę `DC-ALPHA`, a odpowiedź wychodzi przez lokalną zaporę `DC-BETA`.',
            'Ogłaszanie tras hostów `/32` do Border Leaf / zapór jest filtrowane listą prefiksów dopuszczającą tylko `/24`.'
          ],
          resolution: [
            'Wdróż lokalne sterowanie ruchem wejściowym (GSLB/VIP na ośrodek lub rozgłaszanie `/32` do zgrupowanych zapór) albo przypnij aktywne wejście ERP do `DC-ALPHA`.',
            'Sprawdź symetrię ścieżki przez `show ip route 10.100.110.x vrf TENANT-ERP` na Border Leaf obu centrów danych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architekt powinien domyślnie wybierać trasowany Layer 3 DCI zamiast rozciągania sieci VLAN Layer 2 dla każdego dzierżawcy?',
          a: 'B1-B2: Trasowany L3 DCI zamyka burze rozgłoszeniowe, zalewanie ARP i błędy STP w obrębie jednego centrum danych. Szczegóły Senior: W EuroForge utrzymanie `TENANT-OT-WMS` (`L3VNI 50200`) wyłącznie w warstwie L3 izoluje gadatliwy ruch skanerów halowych w `DC-ALPHA` lub `DC-BETA`. Rozciąganie L2 wiąże wspólnym ryzykiem awarii, zużywa pasmo DCI na ruch BUM i komplikuje symetrię zapór stanowych. Dopytanie: Kiedy rozciąganie L2 jest uzasadnione? Wyłącznie wtedy, gdy starszy klaster lub żywa migracja w `TENANT-ERP` (`VLAN 110` / `L2VNI 10110`) bezwzględnie wymaga tej samej podsieci.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób NX-OS EVPN Multi-Site blokuje przechodzenie BPDU STP i burz rozgłoszeniowych przez DCI przy rozciąganiu VLAN 110?',
          a: 'B1-B2: BGW EVPN Multi-Site kończą lokalne tunele VXLAN i przekazują ramki przez BGP EVPN bez mostkowania STP między ośrodkami. Szczegóły Senior: W odróżnieniu od EoMPLS czy VPLS, BGW NX-OS odrzucają BPDU STP na brzegu fabryki, tłumią ARP (`suppress-arp`) za pomocą wpisów BGP EVPN Type-2 i replikują ruch BUM między ośrodkami tylko na VNI z `multisite ingress-replication`. Dopytanie: Co się stanie przy zbyt krótkim `delay-restore` po restarcie BGW? Zbyt wczesna aktywacja BGW może powodować czarne dziury przed pełną zbieżnością underlay/overlay.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij problem asymetrycznego tromboningu zapór sieciowych, gdy TENANT-ERP VLAN 110 działa jednocześnie w DC-ALPHA i DC-BETA.',
          a: 'B1-B2: Ruch zewnętrzny może wejść przez DC-ALPHA, podczas gdy serwer w DC-BETA odpowie przez DC-BETA, łamiąc stanowość zapory. Szczegóły Senior: Ponieważ oba ośrodki ogłaszają `10.100.110.0/24`, ruch kampusowy wchodzi przez zaporę `DC-ALPHA`, przechodzi `DCI-CARRIER-A` do serwera w `DC-BETA` i wychodzi lokalną bramą `anycast gateway` do zapory `DC-BETA`, która odrzuca go jako out-of-state SYN-ACK. Rozwiązania obejmują trasy hostów `/32`, synchronizację stanu zapór lub sterowanie GSLB. Dopytanie: Jak `TENANT-SHARED` (`L3VNI 50900`) unika tego zjawiska? Przez przydział odrębnych prefiksów na każdy ośrodek.',
          difficulty: 'Senior'
        },
        {
          q: 'Zarząd EuroForge prosi o rozciągnięcie wszystkich 40 przemysłowych sieci OT VLAN między DC-ALPHA i DR-GAMMA dla „natychmiastowego DR”. Obroń odmowę i zaproponuj alternatywę.',
          a: 'B1-B2: Rozciągnięcie 40 sieci OT VLAN łączy domeny awarii produkcji i DR, więc pojedyncza usterka na hali może zatrzymać oba ośrodki. Szczegóły Senior: Argumentuj trzema punktami: (1) sterowniki PLC/WMS generują duży ruch L2 discovery/ARP obciążający `DCI-CARRIER-A/B`, (2) polityki bezpieczeństwa stref OT tracą przejrzystą izolację ośrodkową i (3) pętla lub ransomware z `DC-ALPHA` rozlewa się do `DR-GAMMA`. Zaproponuj trasowany L3 DCI przez `TENANT-OT-WMS` (`L3VNI 50200`) z automatyzacją DNS/GSLB podczas testów DR, zostawiając L2 wyłącznie dla `TENANT-ERP` `L2VNI 10110`. Dopytanie: Jaki miernik potwierdzi słuszność decyzji? Zmierzony RTO z aktualizacją DNS mieszczący się w SLA przy niemal zerowym ruchu OT BUM przez DCI.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Separacja rozciągniętego ERP L2VNI od L3-only OT-WMS VRF na Multi-Site BGW',
        objectives: [
          'Zweryfikować, że `multisite ingress-replication` działa wyłącznie na `L2VNI 10110` (`TENANT-ERP`) i jest pominięte dla `TENANT-OT-WMS` (`L3VNI 50200`).',
          'Zaobserwować mobilność MAC/IP EVPN Type-2 w VLAN 110 vs wymianę prefiksów IP EVPN Type-5 dla `TENANT-OT-WMS`.'
        ],
        steps: [
          'Sprawdź `show nve vni` oraz `show bgp l2vpn evpn` na BGW `DC-ALPHA` i `DC-BETA`, potwierdzając sesje `site-id 100` i `site-id 200` przez `ISN-RS-01/02` (`ASN 65099`).',
          'Zasymuluj przeniesienie testowego adresu MAC VM w `VLAN 110` z `DC-ALPHA` do `DC-BETA` i zaobserwuj inkrementację sekwencji w BGP EVPN Type-2.',
          'Potwierdź, że `TENANT-OT-WMS` (`10.100.210.0/24` i `10.200.220.0/24`) wymienia wyłącznie prefiksy EVPN Type-5 bez międzyośrodkowego ruchu ARP/BUM.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. ms5d2c-dci-dark-fiber-dwdm
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-dark-fiber-dwdm',
    {
      title: 'Темне волокно, оптичні довжини хвиль (DWDM/OTN) та основи когерентних транспондерів',
      designBrief:
        'Спроєктуйте оптичний транспорт EuroForge DCI-CARRIER-A на базі орендованого темного волокна й каналів DWDM/OTN, узгодивши когерентні транспондери, межі хроматичної дисперсії/PMD, оптичний бюджет і кадрування OTN із портами Nexus 9000 100G/400G.',
      overview:
        'На фізичному рівні високошвидкісного DCI лежить **темне волокно** — непідсвічене одномодове скло (`ITU-T G.652D` / `G.655`), орендоване в оператора та підсвічене або сірими оптичними модулями маршрутизатора (на коротких прольотах <= 40–80 км), або мультиплексоване через **Dense Wavelength Division Multiplexing (DWDM)** та транспондери **Optical Transport Network (OTN)**. EuroForge використовує **DCI-CARRIER-A** (`2x100G` хвилі DWDM уздовж `SRLG-FIBER-NORTH`) між `DC-ALPHA` і `DC-BETA`. Розуміння сітки каналів, **когерентної DSP-модуляції** (`DP-QPSK` / `16-QAM`), **OSNR** і **Forward Error Correction (FEC)** запобігає тихим флапам лінків і помилкам сумісності трансиверів.',
      keyConcepts: [
        {
          term: 'Пряме підсвічування темного волокна проти DWDM-мультиплексування',
          detail: 'Пряме підсвічування використовує одну довжину хвилі (`1310 nm` LR4 або `1550 nm` ER4/ZR4) на пару волокон, обмежуючи ємність одним клієнтським лінком `100G`/`400G`. DWDM ущільнює 40–96+ хвиль C-діапазону (`1530–1565 nm` з кроком `50 GHz` або гнучкою сіткою `75/100 GHz`) в одну пару волокон, масштабуючи смугу EuroForge без прокладання нового кабелю.'
        },
        {
          term: 'Когерентна DSP-модуляція (DP-QPSK vs 16-QAM) та 400G-ZR/ZR+',
          detail: 'Традиційна оптика прямого детектування (IMDD) втрачає якість після 40–80 км через хроматичну дисперсію (CD). Когерентна оптика (`100G/200G DP-QPSK`, `400G-ZR/OpenZR+ 16-QAM`) аналізує амплітуду, фазу та подвійну поляризацію, що дозволяє процесорам DSP електронно компенсувати тисячі ps/nm CD та поляризаційно-модову дисперсію (PMD).'
        },
        {
          term: 'Кадрування OTN (OTU4 / OTUCn) і клієнтська прозорість',
          detail: 'Коли `DCI-CARRIER-A` передає хвилю в оболонці OTN (`OTU4` для `100GbE`), транспондер інкапсулює клієнтський потік `100GBASE-LR4` у кадр OTN із **FEC**, **Tandem Connection Monitoring (TCM)** і службовими байтами, прозоро зберігаючи MAC/LLDP/MACsec і відокремлюючи лінійні оптичні збої від модулів комутатора.'
        },
        {
          term: 'Оптичний бюджет лінії, загасання прольоту та підсилення EDFA',
          detail: 'Стандартне одномодове волокно `1550 nm` має загасання ~`0.20–0.25 dB/km` плюс ~`0.3–0.5 dB` на зварки й конектори. Метро-проліт 60 км дає ~`15–18 dB` сумарних втрат (разом із втратами мультиплексора DWDM `3–5 dB` на бік); довші прольоти потребують підсилювачів **EDFA** та контролю OSNR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Оптична лінійна топологія когерентного DWDM для DCI-CARRIER-A',
          detail:
            'Оптичний тракт EuroForge (`SRLG-FIBER-NORTH`, метро-проліт 52 км):\n```\n[DC-ALPHA BGW-1/2] --100GBASE-LR4 (1310nm)--> [DWDM Transponder / Mux] ===(CH24 193.4 THz)===\n                                                                              |\n                                               52 km Dark Fiber (~14 dB loss + ROADM/Mux)\n                                                                              |\n[DC-BETA BGW-1/2]  <--100GBASE-LR4 (1310nm)-- [DWDM Transponder / Mux] ===(CH24 193.4 THz)===\n  *Примітка: Клієнтський порт бачить чистий 100GBASE-LR4; лінійні сигнали та FEC на транспондері.*\n```'
        },
        {
          title: 'Вбудована когерентна оптика (400G-ZR+ у QSFP-DD) проти виділеного транспондера',
          detail:
            'Установлення когерентних трансиверів `400G-ZR/ZR+` безпосередньо в комутатори Nexus 9000 GX2 ("IP-over-DWDM") прибирає зовнішні шасі транспондерів, заощаджуючи місце та живлення. Водночас зовнішні транспондери забезпечують чітку межу відповідальності між NetOps та оптичною командою, видимість PM/OTDR і оптичний захист перемикання.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: отримайте звіт характеристики волокна (OTDR-рефлектограма, загасання в dB, хроматична дисперсія та PMD) до замовлення оптики й перевірте збіг режиму **RS-FEC** (`rs-fec` / `cl91`) або **no-fec** між портами NX-OS та клієнтськими інтерфейсами транспондера. Операційний ризик: розбіжність FEC або відсутність оптичних атенюаторів на коротких лінках із високою потужністю TX (`> +2 dBm` у приймач із порогом `-3 dBm`) викликає перевантаження приймача, тихі сплески CRC або пошкодження фотодіода.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед перемиканням `DCI-CARRIER-A` із зовнішнього 100G-транспондера на пряму оптику `QSFP-DD` чи зміною каналів DWDM утримуйте одну хвилю `100G` або `DCI-CARRIER-B` під живим трафіком. Зніміть трафік через `route-map DCI-DRAIN`, перевірте рівень Rx у `show interface transceiver details` (`-8 dBm` ... `-1 dBm`) і миттєво поверніться на резервний патч-порт та `checkpoint pre-optic-cutover` при погіршенні pre-FEC BER.'
        }
      ],
      cliTitles: [
        'Перевірка оптичної телеметрії DOM та лічильників FEC на 100G DCI в NX-OS 10.4(x) (Simulated evidence)',
        'Налаштування клієнтського інтерфейсу DCI-CARRIER-A з явним FEC, Carrier-Delay та MTU 9216 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 transceiver details` показує справний `QSFP-100G-LR4` (`Tx: -1.4 dBm`, `Rx: -2.8 dBm`, нуль прапорців `ALRM`), `show interface Ethernet1/1 fec` підтверджує увімкнений `rs-fec` без `Uncorrected` блоків, а `carrier-delay msec 100` приглушує перемикання захисту транспондера <100 мс від флапів BGP.',
      comparisonTable: {
        title: 'Варіанти оптичного DCI-транспорту: пряме темне волокно проти DWDM OTN і IP-over-DWDM',
        headers: ['Інженерний критерій', 'Пряме темне волокно (LR4/ER4)', 'DWDM + зовнішній транспондер OTN', 'Вбудована когерентна оптика (400G-ZR+)'],
        rows: [
          ['Ефективність волокна', '1 лінк на пару волокон (1310/1550 nm)', '40–96+ хвиль на пару волокон', '40–96+ хвиль безпосередньо з комутатора'],
          ['Дальність без підсилення', '10 km (LR4) – 40 km (ER4)', '80–120+ km (з EDFA >1000 km)', '80–120 km (підсилені прольоти ROADM)'],
          ['Межа відповідальності та оптика', 'Лише DOM комутатора; без OTN TCM', 'Повний OTN PM, pre-FEC BER та чіткий поділ NetOps/Optics', 'Вимагає від NetOps керування C-діапазоном і OSNR'],
          ['Живлення, стійка та CapEx', 'Найнижча ціна обладнання; швидко вичерпує волокна', 'Більше юнітів і живлення на шасі транспондерів', 'Менше юнітів і живлення; дорожчі трансивери']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Лінк DCI-CARRIER-A 100G лишається в стані Up на L1, але накопичує помилки FCS/CRC і періодичні скидання таймера BGP hold',
          causes: [
            'Рівень Rx на транспондері або клієнтському порту впав до межі чутливості (`< -12 dBm`) через забруднений конектор LC або високе загасання зварки.',
            'Розбіжність RS-FEC або деградація лазера `100GBASE-LR4` виводить pre-FEC BER за межу корекції.'
          ],
          resolution: [
            'Виконайте `show interface Ethernet1/1 transceiver details` та `show interface Ethernet1/1 fec`, щоб перевірити Rx dBm і `Uncorrected` блоки.',
            'Огляньте й очистіть конектори LC; перевірте OSNR транспондера з оптичною командою та замініть підозрілі патч-корди або модулі.'
          ]
        },
        {
          symptom: 'Нова хвиля 100G-ER4 на темному волокні 3 км не піднімається або видає тривоги перевантаження Rx',
          causes: [
            'Модулі ER4 випромінюють високу потужність (`до +4.5 dBm`) для 40-км прольотів і перенасичують приймач без оптичних атенюаторів.',
            'Або переплутано полярність Tx/Rx на патч-панелі.'
          ],
          resolution: [
            'Розрахуйте втрати прольоту (`3 km * 0.25 dB/km = 0.75 dB`) і вставте фіксовані атенюатори `5–7 dB` на Rx до ввімкнення порту або використайте `100GBASE-LR4`.',
            'Переконайтеся в `show interface transceiver details`, що Rx знаходиться в межах `-1 dBm` ... `-6 dBm`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому стандартна сіра оптика 100GBASE-LR4 не може замінити когерентні DWDM-транспондери на 85-кілометровому метро-лінці темного волокна?',
          a: 'B1-B2: Стандартні модулі LR4 втрачають оптичну потужність і спотворюються через дисперсію задовго до 85 км. Деталі Senior: `100GBASE-LR4` використовує чотири смуги `25G` біля `1310 nm` (`~0.35 dB/km`) із номіналом `10 km`, тож `85 km` перевищує бюджет потужності (`~30 dB`) і хроматичну дисперсію. Когерентні транспондери `1550 nm` поєднують `DP-QPSK`/`16-QAM`, компенсацію дисперсії DSP, потужний FEC і `40–96` хвиль на одній парі волокон. Уточнення: У чому різниця між сірою і кольоровою DWDM оптикою? Сіра оптика працює на непідсилених `1310 nm` для коротких зʼєднань, а кольорова випромінює точні частоти C-діапазону ITU-T для мультиплексування.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли DCI-CARRIER-A зʼєднує Nexus 9000 із зовнішнім DWDM/OTN транспондером по 100GBASE-LR4, чому обрив далекого волокна DWDM може НЕ перевести порт комутатора в down без спеціального налаштування?',
          a: 'B1-B2: Комутатор бачить лише короткий патч-корд до транспондера, а не 50 км темного волокна за ним. Деталі Senior: Оскільки транспондер регенерує сигнал (O-E-O), аварія на лінійній стороні DWDM не гасить клієнтський лазер `100GBASE-LR4`, якщо на транспондері не ввімкнено **Link Fault Propagation (LFP) / Client Signal Fail (CSF)**. Без LFP порт Nexus лишається `up/up` і створює чорну діру до спрацювання таймерів BGP/BFD. Уточнення: Що додатково захищає control plane? Субсекундний **BFD** на L3-інтерфейсі DCI (`bfd interval 100 min_rx 100 multiplier 3`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть операційний компроміс між інтеграцією 400G-ZR+ безпосередньо в комутатори Nexus 9000 GX2 і використанням окремих зовнішніх транспондерів DWDM/OTN.',
          a: 'B1-B2: Вбудована оптика 400G-ZR+ економить місце в стійці та вартість шасі, але зовнішні транспондери дають чіткий поділ команд і глибшу оптичну діагностику. Деталі Senior: IP-over-DWDM прибирає капітальні витрати на транспондери, проте перекладає налаштування каналів C-діапазону, контроль OSNR і сумісність із ROADM на NetOps та привʼязує перезавантаження NX-OS до оптичної лінії. Зовнішні OTN-транспондери зберігають захист `1+1 OCH`, OTN TCM і незалежний цикл оновлення для `DCI-CARRIER-A`. Уточнення: Як захистити трафік при оновленні комутатора з 400G-ZR+? Розносити хвилі на пару BGW (`BGW-1` і `BGW-2`).',
          difficulty: 'Senior'
        },
        {
          q: 'EuroForge фіксує поступове погіршення pre-FEC BER на DCI-CARRIER-A (52 км) із 1e-6 до 1e-3 за три місяці без обриву. Як діагностувати й захистити план усунення до збою?',
          a: 'B1-B2: Зростання pre-FEC BER сигналізує про втрату оптичного запасу через старіння зварок, воду або брудні конектори ще до фактичних втрат пакетів. Деталі Senior: Пост-FEC втрати лишаються нульовими, доки pre-FEC BER не перетне поріг корекції (~`1e-2`), створюючи ефект «обриву скелі». Зіставте тренди pre-FEC BER, OSNR і Rx з новим OTDR-заміром проти базової рефлектограми, щоб локалізувати мікрозгин або зварку вздовж `SRLG-FIBER-NORTH`. Завдяки `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) планово переведіть трафік і дайте оператору перезварити муфту без впливу на `TENANT-ERP`. Уточнення: Навіщо `carrier-delay` поряд із оптичним захистом? Щоб 50-мс перемикання `1+1` не викликало зайвої перебудови IGP/BGP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок оптичного бюджету та перевірка демаркації DWDM-транспондера',
        objectives: [
          'Обчислити наскрізне оптичне загасання та запас для 52-км прольоту темного волокна `DCI-CARRIER-A`.',
          'Перевірити `rs-fec`, пороги DOM і `carrier-delay` на Nexus 9000 NX-OS 10.4(x).'
        ],
        steps: [
          'Обчисліть втрати для 52 км (`0.25 dB/km`), 6 зварок (`0.1 dB` кожна), 4 патч-панелей (`0.5 dB`) та 2 фільтрів DWDM mux/demux (`3.5 dB` кожен), додавши `3.0 dB` ремонтного запасу.',
          'Порівняйте суму dB із бюджетом когерентного транспондера `100G` (`24 dB` без підсилення) та визначте потребу в EDFA.',
          'Застосуйте `mtu 9216`, `fec rs-fec` і `carrier-delay msec 100` на змодельованому інтерфейсі NX-OS та перегляньте `show interface transceiver details` і `show interface fec`.'
        ]
      }
    },
    {
      title: 'Ciemne włókno, długości fal optycznych (DWDM/OTN) i podstawy koherentnych transponderów',
      designBrief:
        'Zaprojektuj transport optyczny EuroForge DCI-CARRIER-A na dzierżawionym ciemnym włóknie i kanałach DWDM/OTN, dopasowując koherentne transpondery, limity dyspersji chromatycznej/PMD, budżet mocy optycznej i ramkowanie OTN do portów Nexus 9000 100G/400G.',
      overview:
        'Fizycznym fundamentem szybkiego DCI jest **ciemne włókno** — nieoświetlone szkło jednomodowe (`ITU-T G.652D` / `G.655`) dzierżawione od operatora, oświetlane szarą optyką routera (na krótkich dystansach <= 40–80 km) lub zwielokrotniane przez **Dense Wavelength Division Multiplexing (DWDM)** i transpondery **Optical Transport Network (OTN)**. EuroForge wykorzystuje **DCI-CARRIER-A** (`2x100G` fale DWDM wzdłuż `SRLG-FIBER-NORTH`) między `DC-ALPHA` i `DC-BETA`. Zrozumienie siatki kanałów, **modulacji koherentnej DSP** (`DP-QPSK` / `16-QAM`), **OSNR** i **Forward Error Correction (FEC)** zapobiega cichym drgnięciom łączy i kosztownym błędom doboru wkładki.',
      keyConcepts: [
        {
          term: 'Bezpośrednie oświetlenie ciemnego włókna vs multipleksacja DWDM',
          detail: 'Bezpośrednie oświetlenie wykorzystuje jedną długość fali (`1310 nm` LR4 lub `1550 nm` ER4/ZR4) na parę włókien, ograniczając pojemność do jednego łącza `100G`/`400G`. DWDM łączy 40–96+ fal pasma C (`1530–1565 nm` z rastrem `50 GHz` lub siatką elastyczną `75/100 GHz`) w jednej parze włókien, zwielokrotniając pasmo EuroForge bez układania nowych kabli.'
        },
        {
          term: 'Modulacja koherentna DSP (DP-QPSK vs 16-QAM) oraz 400G-ZR/ZR+',
          detail: 'Klasyczna optyka detekcji bezpośredniej (IMDD) ma problemy powyżej 40–80 km z powodu dyspersji chromatycznej (CD). Optyka koherentna (`100G/200G DP-QPSK`, `400G-ZR/OpenZR+ 16-QAM`) próbkuje amplitudę, fazę i podwójną polaryzację, umożliwiając procesorom DSP elektroniczną kompensację tysięcy ps/nm dyspersji CD i PMD.'
        },
        {
          term: 'Ramkowanie OTN (OTU4 / OTUCn) i przezroczystość kliencka',
          detail: 'Gdy `DCI-CARRIER-A` dostarcza falę w ramce OTN (`OTU4` dla `100GbE`), transponder pakuje sygnał `100GBASE-LR4` w ramkę OTN z **FEC**, **Tandem Connection Monitoring (TCM)** i bajtami nadzoru — zachowując przezroczystość ramek MAC/LLDP/MACsec oraz separując błędy linii optycznej od wkładek przełącznika.'
        },
        {
          term: 'Budżet łącza optycznego, tłumienie przęsła i wzmacniacze EDFA',
          detail: 'Standardowe włókno jednomodowe `1550 nm` wykazuje ~`0.20–0.25 dB/km` tłumienia plus ~`0.3–0.5 dB` na spaw i złącze. Przęsło miejskie 60 km generuje ~`15–18 dB` całkowitej straty (z wtrąceniem mux/demux DWDM `3–5 dB` na stronę); dłuższe odcinki wymagają wzmacniaczy **EDFA** i kontroli OSNR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Optyczna topologia linii koherentnej DWDM dla DCI-CARRIER-A',
          detail:
            'Tor optyczny EuroForge (`SRLG-FIBER-NORTH`, odcinek miejski 52 km):\n```\n[DC-ALPHA BGW-1/2] --100GBASE-LR4 (1310nm)--> [DWDM Transponder / Mux] ===(CH24 193.4 THz)===\n                                                                              |\n                                               52 km Dark Fiber (~14 dB loss + ROADM/Mux)\n                                                                              |\n[DC-BETA BGW-1/2]  <--100GBASE-LR4 (1310nm)-- [DWDM Transponder / Mux] ===(CH24 193.4 THz)===\n  *Uwaga: Port kliencki widzi czyste 100GBASE-LR4; alarmy linii optycznej i FEC obsługuje transponder.*\n```'
        },
        {
          title: 'Optyka koherentna w routerze (400G-ZR+ w QSFP-DD) vs dedykowany transponder',
          detail:
            'Wpięcie wkładek koherentnych `400G-ZR/ZR+` bezpośrednio do przełączników Nexus 9000 GX2 („IP-over-DWDM”) eliminuje zewnętrzne obudowy transponderów, oszczędzając miejsce i energię. Zewnętrzne transpondery zapewniają jednak wyraźny punkt demarkacji między NetOps a zespołem optycznym, widoczność PM/OTDR oraz optyczne przełączanie ochronne.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: przed zamówieniem optyki uzyskaj raport charakterystyki włókna (wykres OTDR, tłumienie w dB, dyspersja chromatyczna i PMD) oraz potwierdź zgodność trybu **RS-FEC** (`rs-fec` / `cl91`) lub **no-fec** między portami NX-OS a portami klienckimi transpondera. Ryzyko operacyjne: niezgodność FEC lub brak tłumików optycznych na krótkich połączeniach o wysokiej mocy TX (`> +2 dBm` do odbiornika o maksimum `-3 dBm`) powoduje nasycenie odbiornika, błędy CRC lub uszkodzenie fotodiody.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przed migracją `DCI-CARRIER-A` z zewnętrznego transpondera 100G na bezpośrednią optykę `QSFP-DD` lub zmianą kanałów DWDM utrzymuj jedną falę `100G` lub `DCI-CARRIER-B` z żywym ruchem. Odciąż ruch przez `route-map DCI-DRAIN`, zweryfikuj moc Rx w `show interface transceiver details` (`-8 dBm` do `-1 dBm`) i w razie pogorszenia pre-FEC BER natychmiast wróć na rezerwowy port krosowy oraz `checkpoint pre-optic-cutover`.'
        }
      ],
      cliTitles: [
        'Inspekcja telemetrii optycznej DOM i liczników FEC na 100G DCI w NX-OS 10.4(x) (Simulated evidence)',
        'Konfiguracja interfejsu klienckiego DCI-CARRIER-A z jawnym FEC, Carrier-Delay i MTU 9216 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 transceiver details` raportuje prawidłowe `QSFP-100G-LR4` (`Tx: -1.4 dBm`, `Rx: -2.8 dBm`, zero flag `ALRM`), `show interface Ethernet1/1 fec` potwierdza włączony `rs-fec` bez bloków `Uncorrected`, a `carrier-delay msec 100` tłumi krótkie przełączenia ochrony transpondera (<100 ms) przed wywołaniem przeliczeń BGP.',
      comparisonTable: {
        title: 'Opcje transportu optycznego DCI: bezpośrednie ciemne włókno vs DWDM OTN vs IP-over-DWDM',
        headers: ['Kryterium inżynierskie', 'Bezpośrednie ciemne włókno (LR4/ER4)', 'DWDM + zewnętrzny transponder OTN', 'Optyka koherentna w routerze (400G-ZR+)'],
        rows: [
          ['Wydajność włókna', '1 łącze na parę włókien (1310/1550 nm)', '40–96+ fal na parę włókien', '40–96+ fal bezpośrednio z przełącznika'],
          ['Zasięg bez wzmocnienia', '10 km (LR4) do 40 km (ER4)', '80–120+ km (ze wzmocnieniem >1000 km)', '80–120 km (wzmacniane przęsła ROADM)'],
          ['Demarkacja i widoczność optyczna', 'Tylko DOM przełącznika; brak OTN TCM', 'Pełne OTN PM, pre-FEC BER i czysty podział NetOps/Optics', 'Wymaga od NetOps zarządzania pasmem C i OSNR'],
          ['Zasilanie, miejsce i CapEx', 'Najniższy koszt sprzętu; szybko kończy włókna', 'Więcej miejsca U i zasilania na szafy transponderów', 'Mniej miejsca U i mocy; droższe wkładki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Łącze DCI-CARRIER-A 100G pozostaje w stanie Up w warstwie L1, lecz gromadzi błędy FCS/CRC i okresowe zrywania sesji BGP hold',
          causes: [
            'Moc Rx na transponderze lub porcie klienckim spadła w okolice progu czułości (`< -12 dBm`) przez zabrudzone złącze LC lub wysoką stratę spawu.',
            'Niezgodność RS-FEC lub starzenie lasera `100GBASE-LR4` wypycha pre-FEC BER poza próg korekcji.'
          ],
          resolution: [
            'Wykonaj `show interface Ethernet1/1 transceiver details` oraz `show interface Ethernet1/1 fec`, sprawdzając Rx dBm i bloki `Uncorrected`.',
            'Obejrzyj i wyczyść końcówki LC mikroskopem optycznym; skonsultuj OSNR transpondera z zespołem optycznym i wymień wadliwe patchcordy lub wkładki.'
          ]
        },
        {
          symptom: 'Nowa fala 100G-ER4 na ciemnym włóknie o długości 3 km nie podnosi łącza lub zgłasza alarmy przeciążenia Rx',
          causes: [
            'Optyka ER4 nadaje z dużą mocą (`do +4.5 dBm`) przeznaczoną dla 40 km i przesterowuje odbiornik bez tłumików optycznych.',
            'Lub zamieniono polaryzację Tx/Rx na panelu krosowym.'
          ],
          resolution: [
            'Oblicz stratę toru (`3 km * 0.25 dB/km = 0.75 dB`) i wstaw tłumiki `5–7 dB` na Rx przed podniesieniem portów albo użyj `100GBASE-LR4`.',
            'Zweryfikuj w `show interface transceiver details`, że poziom Rx mieści się między `-1 dBm` a `-6 dBm`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego standardowa szara optyka 100GBASE-LR4 nie może zastąpić koherentnych transponderów DWDM na 85-kilometrowym miejskim łączu ciemnego włókna?',
          a: 'B1-B2: Standardowe moduły LR4 tracą budżet mocy i ulegają silnym zniekształceniom dyspersyjnym daleko przed 85 km. Szczegóły Senior: `100GBASE-LR4` używa czterech linii `25G` wokół `1310 nm` (`~0.35 dB/km`) dla zasięgu `10 km`, więc `85 km` przekracza budżet mocy (`~30 dB`) oraz tolerancję dyspersji chromatycznej. Koherentne transpondery `1550 nm` łączą modulację `DP-QPSK`/`16-QAM`, kompensację dyspersji DSP, mocny FEC i `40–96` fal w jednej parze włókien. Dopytanie: Czym różni się szara optyka od kolorowej DWDM? Szara nadaje na szerokich pasmach `1310 nm` na krótkie dystanse, a kolorowa emituje precyzyjne częstotliwości pasma C ITU-T do zwielokrotniania.',
          difficulty: 'Foundation'
        },
        {
          q: 'Gdy DCI-CARRIER-A łączy Nexus 9000 z zewnętrznym transponderem DWDM/OTN przez 100GBASE-LR4, dlaczego przerwanie dalekiego włókna DWDM może NIE opuścić portu przełącznika bez dodatkowej konfiguracji?',
          a: 'B1-B2: Przełącznik widzi jedynie krótki patchcord do transpondera, a nie 50 km ciemnego włókna za nim. Szczegóły Senior: Ponieważ transponder regeneruje sygnał (O-E-O), awaria po stronie liniowej DWDM nie wyłącza lasera klienckiego `100GBASE-LR4`, o ile nie włączono **Link Fault Propagation (LFP) / Client Signal Fail (CSF)**. Bez LFP port Nexus pozostaje `up/up` i tworzy czarną dziurę aż do wygaśnięcia timerów BGP/BFD. Dopytanie: Jaki mechanizm dodatkowo zabezpiecza płaszczyznę sterowania? Subsekundowy **BFD** na interfejsie L3 DCI (`bfd interval 100 min_rx 100 multiplier 3`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij kompromis operacyjny między osadzeniem koherentnej optyki 400G-ZR+ bezpośrednio w przełącznikach Nexus 9000 GX2 a użyciem zewnętrznych transponderów DWDM/OTN.',
          a: 'B1-B2: Optyka 400G-ZR+ w przełączniku oszczędza miejsce w szafie i koszt obudów, natomiast zewnętrzne transpondery dają czystszy podział odpowiedzialności i bogatszą diagnostykę optyczną. Szczegóły Senior: IP-over-DWDM eliminuje CapEx transponderów, ale przenosi strojenie pasma C, monitoring OSNR i zgodność z ROADM na NetOps oraz wiąże restarty NX-OS z linią optyczną. Zewnętrzne transpondery OTN zachowują bezuderzeniową ochronę `1+1 OCH`, monitoring OTN TCM i niezależny cykl życia dla `DCI-CARRIER-A`. Dopytanie: Jak chronić ruch przy aktualizacji przełącznika z 400G-ZR+? Rozdzielać fale między parę BGW (`BGW-1` i `BGW-2`).',
          difficulty: 'Senior'
        },
        {
          q: 'EuroForge dzierżawi ciemne włókno dla DCI-CARRIER-A (52 km) i obserwuje stopniowy wzrost pre-FEC BER z 1e-6 do 1e-3 w ciągu trzech miesięcy bez przecięcia kabla. Jak to zdiagnozować i obronić plan naprawy przed awarią?',
          a: 'B1-B2: Rosnący pre-FEC BER ostrzega, że margines sygnału spada z powodu starzenia spawów, zawilgocenia lub brudnych złączy, zanim zaczną ginąć pakiety. Szczegóły Senior: Utrata pakietów po FEC pozostaje zerowa, dopóki pre-FEC BER nie przekroczy progu korekcji (`~1e-2`), tworząc efekt urwiska. Skoreluj trendy pre-FEC BER, OSNR i mocy Rx z nowym pomiarem OTDR względem śladu odbiorczego, aby wskazać mikrozgięcia lub zdegradowany spaw na `SRLG-FIBER-NORTH`. Przełącz planowo ruch na `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`), umożliwiając operatorowi przespawanie bez wpływu na `TENANT-ERP`. Dopytanie: Po co ustawiać `carrier-delay` przy ochronie optycznej? Aby krótkie przełączenia `1+1` (<50 ms) nie wywoływały zbędnego przeliczania IGP/BGP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budżet łącza optycznego i weryfikacja demarkacji transpondera DWDM',
        objectives: [
          'Obliczyć całkowite tłumienie optyczne i margines dla 52-km odcinka ciemnego włókna `DCI-CARRIER-A`.',
          'Zweryfikować `rs-fec`, progi mocy DOM i `carrier-delay` na Nexus 9000 NX-OS 10.4(x).'
        ],
        steps: [
          'Oblicz całkowitą stratę toru dla 52 km (`0.25 dB/km`), 6 spawów (`0.1 dB` każdy), 4 paneli krosowych (`0.5 dB`) oraz 2 filtrów mux/demux DWDM (`3.5 dB` na stronę), dodając `3.0 dB` zapasu serwisowego.',
          'Porównaj sumę dB z budżetem transpondera koherentnego `100G` (`24 dB` bez wzmacniacza), aby ocenić potrzebę użycia EDFA.',
          'Zastosuj `mtu 9216`, `fec rs-fec` oraz `carrier-delay msec 100` na symulowanym interfejsie NX-OS i sprawdź `show interface transceiver details` oraz `show interface fec`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. ms5d2c-dci-carrier-eth-ip-managed
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-carrier-eth-ip-managed',
    {
      title: 'Carrier Ethernet (EVPL/E-Line), маршрутизований IP/MPLS та керований операторський DCI',
      designBrief:
        'Порівняйте сервіси MEF Carrier Ethernet (EPL/EVPL), Layer 3 маршрутизовані IP/MPLS WAN-послуги (EuroForge DCI-CARRIER-B) і керовані довжини хвиль — проаналізуйте прозорість MTU, полісинг QoS/CIR і моделі BGP-пірингу.',
      overview:
        'Коли оренда темного волокна недоступна або економічно недоцільна — особливо на далеких маршрутах до **DR-GAMMA** (`site-id 300`, ASN `65300`) або для резервного різнотрасового каналу **DCI-CARRIER-B** (`2x100G` маршрутизований IP/MPLS уздовж `SRLG-FIBER-SOUTH`) — підприємства закуповують операторські сервіси трьох класів: **Carrier Ethernet (MEF E-Line / E-LAN)**, **Layer 3 маршрутизований IP/MPLS VPN (`RFC 4364`)** та **керований оптичний DCI**. Кожна послуга формує власну межу маршрутизації, MTU, QoS і control plane між BGW EuroForge та ядром провайдера.',
      keyConcepts: [
        {
          term: 'MEF E-Line: EPL (портовий) проти EVPL (мультиплексований по VLAN)',
          detail: '**Ethernet Private Line (EPL)** віддає фізичний порт UNI одному псевдопроводу точка-точка, забезпечуючи прозорість L2-протоколів керування (LACP/MACsec/LLDP) та стабільний jumbo MTU. **Ethernet Virtual Private Line (EVPL)** ущільнює кілька EVC VLAN на один UNI, вимагаючи чіткого мапінгу `802.1Q`/`802.1ad` S-VLAN і перевірки прозорості **L2CP**, інакше оператор поглинатиме кадри LACP чи MACsec EAPOL.'
        },
        {
          term: 'Операторський Layer 3 IP/MPLS DCI (EuroForge DCI-CARRIER-B)',
          detail: 'У `DCI-CARRIER-B` BGW EuroForge піднімають eBGP (`VRF/IPv4 unicast`) до маршрутизаторів Provider Edge (PE) через `2x100G`. Оператор маршрутизує лише **андерлейні петлі BGW-VIP** (і транзит ISN), тоді як `ISN-RS-01/02` (`ASN 65099`) через eBGP-multihop переносять оверлей `AF l2vpn evpn` між `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`.'
        },
        {
          term: 'CIR, EIR та хвостові втрати операторського полісингу',
          detail: 'Сервіси Carrier Ethernet та MPLS обмежують **CIR** і **EIR** маркерами (`srTCM`/`trTCM`). Мікросплески понад CIR позначаються до скидання або жорстко відкидаються на UNI/NNI, що викликає пилкоподібну деградацію TCP, якщо BGW не шейпує вихідні черги трохи нижче контрактного CIR.'
        },
        {
          term: 'Прозорість L2CP та сумісність із MACsec',
          detail: 'MACsec (`802.1AE`) використовує EtherType `0x88E5` і MKA (`01:80:C2:00:00:03`). Комутатори EVPL часто блокують `01:80:C2:00:00:03` без явного L2CP-тунелювання, а маршрутизований IP/MPLS термінує L2 на PE — вимагаючи наскрізного шифрування **CloudSec / VXLAN IPsec** між BGW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Двооператорська архітектура EuroForge: DWDM (DCI-CARRIER-A) + IP/MPLS (DCI-CARRIER-B)',
          detail:
            'Піринг underlay та overlay крізь різнорідних операторів:\n```\n  DC-ALPHA (ASN 65100)                                    DC-BETA (ASN 65200)\n   [BGW-1] === 100G DWDM (DCI-CARRIER-A, L2/L3 transparent) === [BGW-1]\n   [BGW-2] --- 100G eBGP ---> [Carrier-B MPLS Core] <--- eBGP -- [BGW-2]\n                                     |\n                           [DR-GAMMA (ASN 65300)]\n  *Underlay: eBGP анонсує BGW-VIP Loopback100 (/32) через обох операторів.*\n  *Overlay:  eBGP-multihop EVPN до ISN-RS-01/02 (ASN 65099) працює поверх ECMP.*\n```'
        },
        {
          title: 'Чому E-LAN (VPLS) поступається P2P E-Line або L3-андерлею для EVPN Multi-Site',
          detail:
            'Багатоточковий сервіс E-LAN (VPLS) приховує непрозоре вивчення MAC у провайдера, обмежувачі BUM та асиметричні шляхи ядра в межах одного спільного широкомовного домену. L3-підінтерфейси точка-точка (поверх EPL/EVPL) або чисті інтерфейси L3 IP/MPLS зберігають ISN детермінованим і безпетльовим.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: підтвердьте контрактний **наскрізний MTU >= 9216 байт**, збереження класів DSCP-у-MPLS-EXP та письмову прозорість L2CP (для EPL/EVPL). Операційний ризик: анонс локальних серверних підмереж безпосередньо в PE eBGP `DCI-CARRIER-B` руйнує ізоляцію VXLAN EVPN Multi-Site, витікає маршрутами тенантів в андерлейний VRF оператора і позбавляє контролю `DCI tracking`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: підтримуйте суворі андерлейні prefix-list (`PERMIT-BGW-VIPS-ONLY`) на сесіях eBGP до `DCI-CARRIER-B` і збережіть `checkpoint pre-carrier-b-peering` перед зміною політик AS-path/MED. У разі чорної діри MTU чи втрат QoS у `DCI-CARRIER-B` виконайте `neighbor 10.200.254.2 shutdown` (або `bgp graceful-shutdown`) на BGW, щоб чисто перенести весь андерлейний трафік на `DCI-CARRIER-A` без перезапуску локальних фабрик.'
        }
      ],
      cliTitles: [
        'Андерлейний eBGP-піринг та сувора фільтрація префіксів на DCI-CARRIER-B (NX-OS 10.4(x)) (Simulated evidence)',
        'Перевірка досяжності андерлейних Loopback через DCI-CARRIER-B і стану BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast neighbors 10.100.254.10 advertised-routes` підтверджує експорт лише `10.100.255.100/32` (BGW-VIP loopback) до Carrier-B, `show bfd neighbors` показує `Up`, а `df-bit packet-size 9188` ping успішно проходить крізь MPLS-ядро, доводячи прозорість 9216-байтного MTU.',
      comparisonTable: {
        title: 'Порівняння MEF EPL, EVPL та маршрутизованого IP/MPLS DCI',
        headers: ['Параметр', 'MEF EPL (портовий E-Line)', 'MEF EVPL (VLAN-базований E-Line)', 'Маршрутизований IP/MPLS VPN (RFC 4364)'],
        rows: [
          ['Межа control plane', 'Прозорий L2-провід; підприємство керує IGP/eBGP', 'Тегований L2 EVC; L2CP визначає оператор', 'L3 eBGP-піринг безпосередньо до PE оператора'],
          ['Підтримка MACsec (802.1AE)', 'Зазвичай підтримується за прозорого E-Line', 'Часто блокується без тунелювання EAPOL 01:80:C2:00:00:03', 'Не проходить через PE; потрібен CloudSec/IPsec'],
          ['Масштабування Multi-Site', 'Вимагає N*(N-1)/2 портів точка-точка', 'Кілька EVC ділять один фізичний UNI', 'Природна зірка/сітка L3 досяжності до DR-GAMMA'],
          ['Ризик MTU і фрагментації', 'Детермінований при налаштуванні >=9216 у оператора', 'Залежить від запасу під Q-in-Q (S-VLAN +4B)', 'Потребує явного MPLS + VXLAN MTU >=9216 у провайдера']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Оверлейна сесія BGP EVPN до ISN-RS-01 піднімається, але дані VXLAN тихо губляться через DCI-CARRIER-B',
          causes: [
            'Маршрутизатор PE Carrier-B пропускає малі TCP-пакети BGP (`MSS 1460`), але дропає 9000- чи 1550-байтні пакети VXLAN (`DF=1`) через неналаштований MTU у MPLS-ядрі.',
            'Або андерлейний `PL-BGW-VIPS-OUT` анонсує фізичний `/30` замість `Loopback100` BGW-VIP.'
          ],
          resolution: [
            'Запустіть `ping <remote-bgw-vip> source <local-bgw-vip> df-bit packet-size 1550` і піднімайте розмір до `9188`, щоб визначити точну межу MTU.',
            'Домовтеся з Carrier-B про підняття MTU на UNI та в ядрі MPLS до `>= 9216`, або тимчасово зменште MTU хостів до виправлення.'
          ]
        },
        {
          symptom: 'Масова реплікація сховищ по каналу 10 Gbps EVPL зупиняється на 3.2 Gbps за низького середнього завантаження',
          causes: [
            'Вхідний полісер EVPL відкидає мікросплески вище `CIR` через малий `Bc`, коли порти Nexus 9000 100G передають пачки кадрів на лінійній швидкості.',
            'Повторні передачі TCP стискають вікно перевантаження після дропів червоних пакетів.'
          ],
          resolution: [
            'Налаштуйте ієрархічний QoS шейпінг на виході BGW у бік EVPL UNI трохи нижче контрактного CIR (напр., `9.6 Gbps` для `10 Gbps` CIR), щоб буферизувати мікросплески на комутаторі.',
            'Перевірте мапінг DSCP у черги оператора для розділення реплікації та критичного трафіку ERP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому EuroForge забороняє анонсувати внутрішні підмережі TENANT-ERP або TENANT-OT-WMS безпосередньо в PE-маршрутизатор DCI-CARRIER-B MPLS?',
          a: 'B1-B2: Прямий анонс префіксів тенантів оператору руйнує оверлейну сегментацію та виводить внутрішню маршрутизацію підприємства в чужий WAN. Деталі Senior: У EVPN Multi-Site `DCI-CARRIER-B` має виступати суворо як **андерлейний транспорт**, що передає лише `/32` loopback-адреси BGW (`10.100.255.100/32`, `10.200.255.200/32`). Ізоляція тенантів, інкапсуляція `L3VNI` та шифрування `CloudSec` відбуваються наскрізно між BGW EuroForge через `ISN-RS-01/02` (`ASN 65099`). Уточнення: Що буде при витоку префіксів тенанта до Carrier-B? Мультитенантність зливається в один VRF оператора в обхід політик і шифрування BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка експлуатаційна різниця між MEF EPL і EVPL при розгортанні MACsec на 100G DCI-лінку?',
          a: 'B1-B2: EPL надає виділений прозорий дріт, що зазвичай пропускає MACsec, тоді як EVPL ділить порт і часто блокує службові кадри MACsec. Деталі Senior: Протокол узгодження ключів **MKA** надсилає EAPOL-кадри на `01:80:C2:00:00:03`, яку комутатори споживають локально. Портовий EPL із L2CP-тунелюванням прозоро пропускає MKA та зашифровані `0x88E5` кадри; мультиплексований EVPL зазвичай дропає MKA без спеціального налаштування EVC. Уточнення: Як шифрувати VXLAN крізь маршрутизований Carrier-B IP/MPLS? Використовувати наскрізний VXLAN CloudSec або IPsec між BGW.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому потоки сховищ або TCP через 10G/100G Carrier Ethernet EVPL часто не досягають контрактного CIR навіть при середньому 5-хвилинному завантаженні SNMP нижче 40%?',
          a: 'B1-B2: Порти комутатора відправляють мікросплески на повній швидкості дроту, впираючись у полісер оператора й спричиняючи втрати TCP. Деталі Senior: Порт Nexus 9000 `100G`, що живить субшвидкісний `20G` EVPL, викидає пачки кадрів на `100 Gbps` за мікросекунди. Якщо полісер оператора має малий `Bc`, надлишкові пакети одразу дропаються без буферизації, обвалюючи `cwnd` TCP. Вихідний шейпінг на рівні `~95%` CIR на боці підприємства поглинає мікросплески в буферах комутатора. Уточнення: Як виявити дропи полісера оператора на NX-OS? Зіставити нульові дропи на виході Nexus із високими ретрансмісіями TCP на хостах.',
          difficulty: 'Senior'
        },
        {
          q: 'EuroForge додає третій майданчик DR-GAMMA (site-id 300) і вирішує, чи тягнути туди DWDM DCI-CARRIER-A, чи взяти IP/MPLS порт на DCI-CARRIER-B. Як ви оціните архітектуру?',
          a: 'B1-B2: Порівняйте відстань, оптичну вартість і доступність різних трас — IP/MPLS легко масштабується до далеких DR-сайтів, тоді як DWDM оптимальний між близькими активними ЦОД. Деталі Senior: Оцініть три чинники: (1) Відстань і затримка — на 400 км для асинхронного DR (`RPO 15 хв`) оренда темного волокна та EDFA значно дорожча за IP/MPLS; (2) Масштабування control plane — підключення `DR-GAMMA` до `ISN-RS-01/02` (`ASN 65099`) через IP/MPLS зберігає єдину рефлексію EVPN Multi-Site без повного мешу P2P EPL; (3) Розмаїття — перевірте, щоб остання миля `DR-GAMMA` не перетиналась із колодязями `DC-ALPHA`/`DC-BETA`. Уточнення: Що обовʼязково перевірити перед запуском `DR-GAMMA`? `MTU >= 9216`, підтримку CloudSec/IPsec і фільтрацію лише `BGW-VIP`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Фільтрація андерлейних маршрутів і перевірка Path MTU через операторський IP/MPLS',
        objectives: [
          'Обмежити анонси eBGP у бік `DCI-CARRIER-B` лише андерлейними loopback BGW (`Loopback0`/`Loopback100`).',
          'Перевірити DF-bit Path MTU (`9216` байт) і ліміти безпеки `maximum-prefix`.'
        ],
        steps: [
          'Налаштуйте `ip prefix-list PL-BGW-VIPS-OUT`, дозволяючи лише `/32` loopback BGW, і привʼяжіть його на вихід до сусіда Carrier-B PE.',
          'Перевірте через `show bgp ipv4 unicast neighbors ... advertised-routes`, що жоден внутрішній префікс `TENANT-ERP` чи `TENANT-OT-WMS` не потрапляє в андерлей.',
          'Виконайте `df-bit` пінги для розмірів `1500`, `1550` і `9188` байт (`+28B` IP/ICMP = `9216`) для підтвердження наскрізного MPLS MTU.'
        ]
      }
    },
    {
      title: 'Carrier Ethernet (EVPL/E-Line), trasowany IP/MPLS i zarządzany DCI operatora',
      designBrief:
        'Porównaj usługi MEF Carrier Ethernet (EPL/EVPL), trasowany WAN Layer 3 IP/MPLS (EuroForge DCI-CARRIER-B) oraz zarządzane długości fal DCI — analizując przezroczystość MTU, policery QoS/CIR i modele sąsiedztwa BGP.',
      overview:
        'Gdy dzierżawa ciemnego włókna jest niedostępna lub nieopłacalna — szczególnie na długich trasach do **DR-GAMMA** (`site-id 300`, ASN `65300`) lub na zapasowej trasie różnorodnej **DCI-CARRIER-B** (`2x100G` trasowany IP/MPLS wzdłuż `SRLG-FIBER-SOUTH`) — przedsiębiorstwa zamawiają usługi telekomunikacyjne trzech klas: **Carrier Ethernet (MEF E-Line / E-LAN)**, **trasowany Layer 3 IP/MPLS VPN (`RFC 4364`)** oraz **zarządzane łącza optyczne/DCI**. Każda z nich wyznacza inną granicę trasowania, MTU, QoS i płaszczyzny sterowania między BGW EuroForge a szkieletem operatora.',
      keyConcepts: [
        {
          term: 'MEF E-Line: EPL (portowy) vs EVPL (zwielokrotniany przez VLAN)',
          detail: '**Ethernet Private Line (EPL)** dedykuje fizyczny port UNI jednemu pseudoprzewodowi punkt-punkt, gwarantując przezroczystość protokołów sterujących L2 (LACP/MACsec/LLDP) i spójne ramki jumbo. **Ethernet Virtual Private Line (EVPL)** współdzieli jeden port UNI między wiele EVC VLAN, wymagając jawnego mapowania `802.1Q`/`802.1ad` S-VLAN i weryfikacji przezroczystości **L2CP**, inaczej operator odrzuci ramki LACP lub MACsec EAPOL.'
        },
        {
          term: 'Trasowany operatorski Layer 3 IP/MPLS DCI (EuroForge DCI-CARRIER-B)',
          detail: 'W `DCI-CARRIER-B` węzły BGW EuroForge zestawiają sesje eBGP (`VRF/IPv4 unicast`) z routerami Provider Edge (PE) na łączach `2x100G`. Operator trasuje wyłącznie **pętle zwrotne underlay BGW-VIP** (oraz tranzyt ISN), podczas gdy `ISN-RS-01/02` (`ASN 65099`) przenoszą nakładkę `AF l2vpn evpn` przez eBGP-multihop między `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`.'
        },
        {
          term: 'CIR, EIR oraz zrzuty ogonowe policerów operatora',
          detail: 'Usługi Carrier Ethernet i MPLS kontrolują **CIR** i **EIR** mechanizmami (`srTCM`/`trTCM`). Skoki powyżej CIR są oznaczane lub natychmiast zrzucane na wejściu UNI/NNI, wywołując piłokształtne spadki TCP, jeśli BGW nie kształtuje ruchu wyjściowego nieco poniżej zakontraktowanego CIR.'
        },
        {
          term: 'Przezroczystość L2CP i zgodność z MACsec',
          detail: 'MACsec (`802.1AE`) używa EtherType `0x88E5` i MKA (`01:80:C2:00:00:03`). Przełączniki EVPL często odrzucają `01:80:C2:00:00:03` bez jawnego tunelowania L2CP, natomiast trasowany IP/MPLS kończy L2 na PE — wymuszając szyfrowanie end-to-end **CloudSec / VXLAN IPsec** między BGW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dwuoperatorska architektura EuroForge: DWDM (DCI-CARRIER-A) + IP/MPLS (DCI-CARRIER-B)',
          detail:
            'Sąsiedztwo underlay i overlay przez heterogenicznych operatorów:\n```\n  DC-ALPHA (ASN 65100)                                    DC-BETA (ASN 65200)\n   [BGW-1] === 100G DWDM (DCI-CARRIER-A, L2/L3 transparent) === [BGW-1]\n   [BGW-2] --- 100G eBGP ---> [Carrier-B MPLS Core] <--- eBGP -- [BGW-2]\n                                     |\n                           [DR-GAMMA (ASN 65300)]\n  *Underlay: eBGP rozgłasza BGW-VIP Loopback100 (/32) przez obu operatorów.*\n  *Overlay:  eBGP-multihop EVPN do ISN-RS-01/02 (ASN 65099) korzysta z ECMP.*\n```'
        },
        {
          title: 'Dlaczego E-LAN (VPLS) ustępuje P2P E-Line lub L3 underlay w EVPN Multi-Site',
          detail:
            'Zamówienie wielopunktowej usługi E-LAN (VPLS) ukrywa nieznane uczenie MAC u operatora, limity BUM i asymetryczne ścieżki szkieletu we wspólnej domenie rozgłoszeniowej. Trasowane podinterfejsy L3 punkt-punkt (na EPL/EVPL) lub czyste styki L3 IP/MPLS utrzymują ISN jako deterministyczny i wolny od pętli.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj zakontraktowane **MTU E2E >= 9216 bajtów**, zachowanie mapowania DSCP-do-MPLS-EXP oraz pisemną przezroczystość L2CP (dla EPL/EVPL). Ryzyko operacyjne: rozgłaszanie lokalnych podsieci serwerowych bezpośrednio do PE eBGP `DCI-CARRIER-B` omija izolację VXLAN EVPN Multi-Site, wycieka trasy dzierżawców do VRF operatora i pozbawia widoczności `DCI tracking`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: utrzymuj ścisłe listy prefiksów underlay (`PERMIT-BGW-VIPS-ONLY`) na sesjach eBGP do `DCI-CARRIER-B` i zapisz `checkpoint pre-carrier-b-peering` przed zmianą polityk AS-path/MED. W razie problemów MTU lub zrzutów QoS na `DCI-CARRIER-B` wykonaj `neighbor 10.200.254.2 shutdown` (lub `bgp graceful-shutdown`) na BGW, aby płynnie przenieść ruch underlay na `DCI-CARRIER-A` bez restartowania lokalnych fabryk.'
        }
      ],
      cliTitles: [
        'Sąsiedztwo eBGP underlay i ścisłe filtrowanie prefiksów na DCI-CARRIER-B (NX-OS 10.4(x)) (Simulated evidence)',
        'Weryfikacja osiągalności pętli zwrotnych underlay przez DCI-CARRIER-B oraz stanu BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast neighbors 10.100.254.10 advertised-routes` potwierdza rozgłaszanie wyłącznie `10.100.255.100/32` (loopback BGW-VIP) do Carrier-B, `show bfd neighbors` wskazuje stan `Up`, a test `df-bit packet-size 9188` przechodzi przez rdzeń MPLS, potwierdzając pełną przezroczystość 9216 B MTU.',
      comparisonTable: {
        title: 'Porównanie MEF EPL vs EVPL vs trasowany IP/MPLS DCI operatora',
        headers: ['Atrybut', 'MEF EPL (E-Line na porcie)', 'MEF EVPL (E-Line na VLAN)', 'Trasowany IP/MPLS VPN (RFC 4364)'],
        rows: [
          ['Demarkacja control plane', 'Przezroczysty drut L2; przedsiębiorstwo zarządza IGP/eBGP', 'Znakowany L2 EVC; L2CP zależy od operatora', 'Sąsiedztwo L3 eBGP bezpośrednio z PE operatora'],
          ['Wsparcie MACsec (802.1AE)', 'Zwykle wspierane przy przezroczystym E-Line', 'Często blokowane bez tunelowania EAPOL 01:80:C2:00:00:03', 'Niewspierane przez PE; wymaga CloudSec/IPsec'],
          ['Skalowanie Multi-Site', 'Wymaga N*(N-1)/2 portów punkt-punkt', 'Wiele EVC współdzieli jeden fizyczny UNI', 'Naturalna siatka L3 do DR-GAMMA'],
          ['Ryzyko MTU i fragmentacji', 'Deterministyczne przy >=9216 u operatora', 'Zależne od zapasu pod Q-in-Q (S-VLAN +4B)', 'Wymaga jawnego MTU MPLS + VXLAN >=9216 u operatora']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja nakładki BGP EVPN do ISN-RS-01 zestawia się poprawnie, ale pakiety danych VXLAN giną po cichu przez DCI-CARRIER-B',
          causes: [
            'Router PE Carrier-B przepuszcza małe pakiety TCP BGP (`MSS 1460`), lecz zrzuca ramki VXLAN o rozmiarze 9000 lub 1550 bajtów (`DF=1`) z powodu zaniżonego MTU w rdzeniu MPLS.',
            'Lub lista `PL-BGW-VIPS-OUT` rozgłasza fizyczne `/30` zamiast pętli `Loopback100` BGW-VIP.'
          ],
          resolution: [
            'Wykonaj `ping <remote-bgw-vip> source <local-bgw-vip> df-bit packet-size 1550` aż do `9188`, aby zlokalizować dokładny próg MTU.',
            'Zleć Carrier-B podniesienie MTU na UNI i w rdzeniu MPLS do `>= 9216` albo tymczasowo obniż MTU hostów do czasu naprawy.'
          ]
        },
        {
          symptom: 'Masowa replikacja macierzy przez łącze 10 Gbps EVPL zatrzymuje się na 3.2 Gbps mimo niskiego średniego użycia łącza',
          causes: [
            'Policer wejściowy EVPL zrzuca mikroskoki powyżej `CIR` z powodu małego bufora `Bc`, gdy porty Nexus 9000 100G wysyłają pakiety z pełną prędkością linii.',
            'Retransmisje TCP zmniejszają okno przeciążenia po odrzuceniu pakietów.'
          ],
          resolution: [
            'Skonfiguruj kształtowanie QoS na wyjściu BGW do UNI EVPL nieco poniżej zakontraktowanego CIR (np. `9.6 Gbps` dla `10 Gbps` CIR), buforując mikroskoki na przełączniku.',
            'Zweryfikuj mapowanie DSCP do klas QoS operatora, rozdzielając replikację od ruchu sterującego ERP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego EuroForge zabrania rozgłaszania wewnętrznych podsieci TENANT-ERP lub TENANT-OT-WMS bezpośrednio do routera PE DCI-CARRIER-B MPLS?',
          a: 'B1-B2: Rozgłaszanie prefiksów dzierżawców wprost do operatora niszczy segmentację overlay i ujawnia wewnętrzny routing w sieci WAN dostawcy. Szczegóły Senior: W EVPN Multi-Site operator (`DCI-CARRIER-B`) musi działać wyłącznie jako **transport underlay**, przenosząc tylko adresy loopback `/32` BGW (`10.100.255.100/32`, `10.200.255.200/32`). Izolacja dzierżawców, enkapsulacja `L3VNI` oraz szyfrowanie `CloudSec` realizowane są end-to-end między BGW EuroForge przez `ISN-RS-01/02` (`ASN 65099`). Dopytanie: Co grozi w razie wycieku tras dzierżawcy do Carrier-B? Wielodostępność zlewa się w jeden VRF operatora z pominięciem polityk i szyfrowania BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica operacyjna między MEF EPL a EVPL przy wdrażaniu MACsec na łączu 100G DCI?',
          a: 'B1-B2: EPL daje dedykowany przezroczysty przewód przepuszczający zwykle MACsec, natomiast EVPL współdzieli port i często blokuje ramki sterujące MACsec. Szczegóły Senior: Protokół **MKA** wysyła ramki EAPOL na `01:80:C2:00:00:03`, które przełączniki standardowo przechwytują lokalnie. Portowy EPL z tunelowaniem L2CP przenosi MKA i szyfrowane ramki `0x88E5` przezroczyście; wielousługowy EVPL zazwyczaj odrzuca MKA bez specjalnej konfiguracji EVC. Dopytanie: Jak szyfrować ruch VXLAN przez trasowany Carrier-B IP/MPLS? Stosując VXLAN CloudSec lub IPsec end-to-end między BGW.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego przepływy pamięci masowej lub TCP przez 10G/100G Carrier Ethernet EVPL często osiągają wyniki poniżej zakontraktowanego CIR nawet przy średnim użyciu SNMP poniżej 40%?',
          a: 'B1-B2: Porty przełączników wysyłają mikroskoki z pełną prędkością łącza, uderzając w policer operatora i wywołując zrzuty TCP. Szczegóły Senior: Port `100G` w Nexus 9000 zasilający podzakresowe `20G` EVPL wysyła serie ramek z prędkością `100 Gbps` w skali mikrosekund. Jeśli policer operatora ma mały `Bc`, nadmiarowe pakiety są natychmiast odrzucane bez kolejkowania, zamykając `cwnd` TCP. Kształtowanie wyjściowe na poziomie `~95%` CIR po stronie przedsiębiorstwa wchłania mikroskoki w buforach przełącznika. Dopytanie: Jak wykryć zrzuty policera operatora na NX-OS? Zestawiając zerowe zrzuty wyjściowe na Nexus z wysokimi retransmisjami TCP na hostach.',
          difficulty: 'Senior'
        },
        {
          q: 'EuroForge dodaje trzeci ośrodek DR-GAMMA (site-id 300) i rozważa przedłużenie DWDM DCI-CARRIER-A vs zakup styku IP/MPLS w DCI-CARRIER-B. Jak ocenisz tę decyzję?',
          a: 'B1-B2: Porównaj dystans, koszt optyki i dostępność zróżnicowanych tras — IP/MPLS dobrze skaluje się do odległych ośrodków DR, podczas gdy DWDM sprawdza się między bliskimi centrami aktywnymi. Szczegóły Senior: Oceń trzy kryteria: (1) Dystans i opóźnienie — na 400 km dla asynchronicznego DR (`RPO 15 min`) dzierżawa ciemnego włókna ze wzmacniaczami jest nieproporcjonalnie droga wobec IP/MPLS; (2) Skalowanie control plane — podpięcie `DR-GAMMA` do `ISN-RS-01/02` (`ASN 65099`) przez IP/MPLS utrzymuje spójną refleksję EVPN Multi-Site bez pełnej siatki P2P EPL; (3) Różnorodność — upewnij się, że ostatnia mila `DR-GAMMA` nie dzieli studzienek z `DC-ALPHA`/`DC-BETA`. Dopytanie: Co trzeba zweryfikować przed włączeniem `DR-GAMMA`? `MTU >= 9216`, obsługę CloudSec/IPsec i ścisłe filtrowanie `BGW-VIP`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Filtrowanie tras underlay i weryfikacja Path MTU przez operatorski IP/MPLS',
        objectives: [
          'Ograniczyć ogłoszenia eBGP do `DCI-CARRIER-B` wyłącznie do pętli zwrotnych BGW (`Loopback0`/`Loopback100`).',
          'Zweryfikować testem `df-bit` Path MTU (`9216` bajtów) oraz limity bezpieczeństwa `maximum-prefix`.'
        ],
        steps: [
          'Skonfiguruj `ip prefix-list PL-BGW-VIPS-OUT` zezwalającą tylko na `/32` pętli BGW i podepnij ją na wyjściu do sąsiada Carrier-B PE.',
          'Sprawdź przez `show bgp ipv4 unicast neighbors ... advertised-routes`, że żaden prefiks `TENANT-ERP` ani `TENANT-OT-WMS` nie trafia do warstwy underlay.',
          'Wykonaj testy `df-bit` dla rozmiarów `1500`, `1550` i `9188` bajtów (`+28B` IP/ICMP = `9216`), potwierdzając pełne MTU rdzenia MPLS.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. ms5d2c-dci-path-diversity-srlg
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-path-diversity-srlg',
    {
      title: 'Фізичне розмаїття трас, розділення кабельних каналів і групи спільного ризику (SRLG)',
      designBrief:
        'Усуньте приховані єдині точки відмови між DCI-CARRIER-A (SRLG-FIBER-NORTH) та DCI-CARRIER-B (SRLG-FIBER-SOUTH) в EuroForge за допомогою аудиту KMZ-карт, різних вводів у будівлю та перевірки перепродажу останньої милі.',
      overview:
        'Закупівля двох каналів `100G` у двох різних операторів **не гарантує** автоматично фізичного розмаїття. Оператори часто орендують темне волокно або каналізацію в одного муніципального власника, на спільному мості чи метро-кільці, створюючи **Shared Risk Link Group (SRLG)**, де один екскаватор перерізає обидва «резервні» канали одночасно. EuroForge примусово розділяє **SRLG-FIBER-NORTH** (`DCI-CARRIER-A`) та **SRLG-FIBER-SOUTH** (`DCI-CARRIER-B`) від різних кабельних вводів будівлі (MMR-East і MMR-West) окремими транспортними коридорами.',
      keyConcepts: [
        {
          term: 'Визначення Shared Risk Link Group (SRLG)',
          detail: '**SRLG** — це будь-який набір логічних чи фізичних каналів зі спільним вектором відмови: один кабель, підземна труба, міст, підсилювальний пункт ILA оператора або фідер живлення. Усі учасники SRLG виходять з ладу водночас при пошкодженні спільного вузла.'
        },
        {
          term: 'Пастки оптового перепродажу й останньої милі Type-II',
          detail: 'Carrier-B може мати власну національну мережу MPLS, але субпідряджати фінальні 2 км останньої милі в Carrier-A до `DC-ALPHA`. Без аудиту **KMZ-карти траси** та Circuit Layout Record (CLR) до рівня оглядових колодязів обидва контракти легко сходяться в одній вуличній траншеї.'
        },
        {
          term: 'Подвійні кабельні вводи (MMR-East і MMR-West) та стояки',
          detail: 'Справжнє розмаїття починається всередині `DC-ALPHA` та `DC-BETA`: `DCI-CARRIER-A` (`BGW-1`) заходить через **Meet-Me Room East** (`SRLG-FIBER-NORTH`), а `DCI-CARRIER-B` (`BGW-2`) — через **Meet-Me Room West** (`SRLG-FIBER-SOUTH`) окремими вертикальними стояками та лініями ДБЖ.'
        },
        {
          term: 'Позначення SRLG у маршрутизації та інженерії трафіку',
          detail: 'Тегування інтерфейсів описами, BGP-спільнотами або атрибутами IGP/SR-TE SRLG не дає ECMP чи резервним шляхам обрати трасу в тій самій муфті. Під час робіт на `SRLG-FIBER-NORTH` оператори чисто зливають `DCI-CARRIER-A` на `SRLG-FIBER-SOUTH`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Фізичне розділення SRLG-FIBER-NORTH та SRLG-FIBER-SOUTH в EuroForge',
          detail:
            'План фізичного розмаїття:\n```\n  DC-ALPHA (site-id 100)                                    DC-BETA (site-id 200)\n  +------------------------+                                +------------------------+\n  | [BGW-1] -> MMR-East ===+== SRLG-FIBER-NORTH (North Hwy)=+==> MMR-East -> [BGW-1] |\n  |    | (Power A)         |   (DCI-CARRIER-A 2x100G DWDM)  |         (Power A) |    |\n  |  (Fabric)              |                                |              (Fabric)  |\n  |    | (Power B)         |   (DCI-CARRIER-B 2x100G MPLS)  |         (Power B) |    |\n  | [BGW-2] -> MMR-West ---+--- SRLG-FIBER-SOUTH (Rail Bed)-+--> MMR-West -> [BGW-2] |\n  +------------------------+                                +------------------------+\n  *Нуль спільних колодязів, мостів, вузлів ILA оператора чи кабельних вводів будівлі.*\n```'
        },
        {
          title: 'Щорічний повторний аудит KMZ і дрейф перемикань оператора',
          detail:
            'Оператори періодично проводять реорганізацію оптики («grooming») або аварійні перемикання, що непомітно переносять хвилю в канал конкурента. Щорічний аудит KMZ/CLR і постійний контроль базового RTT (`стрибок на +0.5 мс` сигналізує про зміну фізичної довжини волокна) виявляють втрату розмаїття до обриву.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: вимагайте підписані геокодовані KMZ-накладання, мінімальний рознос трас і договірні застереження проти спільного прокладання від `DCI-CARRIER-A` та `DCI-CARRIER-B`. Операційний ризик: термінація обох каналів на одному шасі BGW (`BGW-1`) або одній стійковій шині PDU перетворює різні кабелі на єдину точку відмови обладнання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: під час перенесення кросу DCI між Meet-Me Room спершу переведіть 100% трафіку BGW-VIP на `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) через `bgp graceful-shutdown` на `DCI-CARRIER-A`, зробіть `checkpoint pre-srlg-move` і тримайте старий патч у резерві до проходження DOM та 24-годинного моніторингу нового вводу.'
        }
      ],
      cliTitles: [
        'Позначення груп SRLG через BGP-спільноти та описи інтерфейсів у NX-OS 10.4(x) (Simulated evidence)',
        'Аудит розподілу спільнот SRLG і плавний дренаж DCI-CARRIER-A (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface description | include SRLG` чітко розділяє `SRLG-FIBER-NORTH` (`MMR-EAST`) і `SRLG-FIBER-SOUTH` (`MMR-WEST`), а `show bgp ipv4 unicast community` підтверджує збалансованість `65100:101` та `65100:102` між незалежними вузлами `BGW-1` і `BGW-2`.',
      comparisonTable: {
        title: 'Рівні розмаїття DCI та залишкові єдині точки відмови (SPOF)',
        headers: ['Рівень розмаїття', 'Фізичні характеристики', 'Залишковий ризик SPOF', 'Стандарт EuroForge'],
        rows: [
          ['Рівень 1: Лише порти/карти', 'Дві хвилі 100G на одній парі волокон оператора', 'Один обрив кабелю знищує 100% DCI', 'Неприйнятно для DC-ALPHA/BETA'],
          ['Рівень 2: Два оператори без аудиту', 'Два провайдери без перевіреного KMZ останньої милі', 'Високий ризик спільної траншеї чи мосту', 'Підлягає аудиту та виправленню'],
          ['Рівень 3: Два канали + два MMR (перевірений SRLG)', 'SRLG-FIBER-NORTH (MMR-East) + SRLG-FIBER-SOUTH (MMR-West)', 'Лише масштабна катастрофа всього міста', 'Обовʼязкова база для DC-ALPHA <-> DC-BETA'],
          ['Рівень 4: Георегіональний трисайт', 'Додає DR-GAMMA >100 km за межами міської зони', 'Захист від блекауту/повені одного міста', 'Реалізовано через DR-GAMMA (site-id 300)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Обидва канали DCI-CARRIER-A і DCI-CARRIER-B одночасно зникають під час дорожніх робіт за 4 км від DC-ALPHA',
          causes: [
            'Carrier-B субпідрядив останню милю Type-II у Carrier-A вздовж тієї самої вуличної траншеї без KMZ-перевірки EuroForge.',
            'Або обидва оператори заходять у `DC-ALPHA` через один спільний оглядовий колодязь біля `MMR-East`.'
          ],
          resolution: [
            'Витребуйте повні наскрізні KMZ-файли та координати колодязів обох операторів для виявлення перетину.',
            'Замовте фізично окремий боковий відвід у `MMR-West` (`SRLG-FIBER-SOUTH`) із договірною гарантією рознесення та щорічним аудитом.'
          ]
        },
        {
          symptom: 'RTT на DCI-CARRIER-A раптово підскочив із 0.52 мс до 1.38 мс уночі без жодного флапу BGP',
          causes: [
            'Carrier-A автоматично або вручну перемкнув хвилю DWDM на довший кільцевий маршрут захисту (`1+1` або ROADM).',
            'Маршрут відновлення може тимчасово ділити каналізацію з `SRLG-FIBER-SOUTH`, тихо скасовуючи розмаїття.'
          ],
          resolution: [
            'Перегляньте безперервні синтетичні зонди затримки (`IP SLA` / `TWAMP`), що фіксують стрибки RTT.',
            'Відкрийте звернення до оператора з вимогою повернути `DCI-CARRIER-A` на основне волокно `SRLG-FIBER-NORTH`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому купівля DCI-каналів у двох конкуруючих операторів автоматично не рятує DC-ALPHA від ізоляції через один обрив кабелю?',
          a: 'B1-B2: Конкурентні провайдери часто користуються тими самими вуличними трубами, мостами або траншеями останньої милі. Деталі Senior: Carrier-B нерідко орендує Type-II доведення в місцевого монополіста (Carrier-A) або обидва заходять через один міст чи кабельний колодязь. Лише наскрізний **геопросторовий аудит KMZ** для `SRLG-FIBER-NORTH` (`MMR-East`) і `SRLG-FIBER-SOUTH` (`MMR-West`) доводить фізичну незалежність. Уточнення: Яка помилка всередині будівлі зводить зовнішнє розмаїття нанівець? Прокладання обох кросів через один Meet-Me Room або один BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як постійний моніторинг RTT виявляє приховану втрату розмаїття SRLG, навіть коли обидва канали DCI лишаються в стані up/up?',
          a: 'B1-B2: Якщо оператор переносить хвилю на резервне кільце, змінюється довжина волокна й помітно стрибає RTT. Деталі Senior: Швидкість світла у волокні стала (`~5 мкс/км`). Стрибок 52-км траси (`~0.52 мс`) до `1.35 мс` вказує на оптичне перемикання на ~135-км обхідне кільце, яке може збігатися з `SRLG-FIBER-SOUTH`. Сигналізація за зміною RTT миттєво викриває несанкціонований оптичний re-grooming. Уточнення: Як зафіксувати SRLG на рівні L3/BGP? Тегуванням BGP-спільнотами (`65100:101` проти `65100:102`) й стандартизованими описами.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Складіть наскрізний чекліст перевірки SRLG для EuroForge перед підписанням акту приймання DCI-CARRIER-B.',
          a: 'B1-B2: Перевірте окремі кабельні вводи, різні вуличні траси, незалежне живлення/обладнання та задокументовані схеми операторів. Деталі Senior: Вимагайте пʼять артефактів: (1) геокодовані KMZ для `SRLG-FIBER-NORTH` і `SRLG-FIBER-SOUTH` з перевіркою в GIS на відсутність спільних труб/мостів, (2) підтвердження вводу `MMR-East` проти `MMR-West` і різних стояків, (3) `BGW-1` (живлення A) проти `BGW-2` (живлення B), (4) незалежні ILA-вузли провайдерів, (5) заборону неповідомленого перенесення трас у договорі. Уточнення: Що робити, якщо єдиний міст змушує перетнути річку разом? Врахувати міст як критичний залишковий SRLG і реплікувати на зовнішній `DR-GAMMA`.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час аудиту закупівлі пропонують відмовитися від DCI-CARRIER-B для економії 40% OPEX, купивши дві «різнотрасові» хвилі в DWDM-мережі Carrier-A. Як захистити другого оператора і подвійний SRLG?',
          a: 'B1-B2: Дві хвилі одного оператора все ще мають спільне оптичне ПЗ, мережу керування і ризик одночасного падіння. Деталі Senior: Захистіть незалежність фізики та control plane: навіть за наявності північної/південної труб у Carrier-A обидві хвилі ділять єдине ПЗ ROADM, систему EMS/NMS і білінг оператора — помилка конфігурації чи баг контролера здатні покласти обидві хвилі водночас. `DCI-CARRIER-B` дає іншого MPLS-оператора, інше обладнання та `MMR-West`, усуваючи корельовані відмови для `TENANT-ERP`. Уточнення: Як обґрунтувати 40% OPEX? Порівняти вартість простою заводу за годину з тривалістю історичних збоїв control plane одного провайдера.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит дерева відмов SRLG та симуляція плавного зливу трас',
        objectives: [
          'Привʼязати кожен логічний лінк DCI в EuroForge до фізичних MMR, BGW та груп SRLG (`SRLG-FIBER-NORTH` проти `SRLG-FIBER-SOUTH`).',
          'Відпрацювати тегування андерлейних маршрутів BGP спільнотами SRLG і чистий дренаж одного SRLG.'
        ],
        steps: [
          'Складіть повну таблицю залежностей L1–L3 від `BGW-1`/`BGW-2` `DC-ALPHA` через MMR, операторів та `ISN-RS-01/02` до `DC-BETA`.',
          'Перевірте теги спільнот `65100:101` (`SRLG-FIBER-NORTH`) і `65100:102` (`SRLG-FIBER-SOUTH`) у `show bgp ipv4 unicast`.',
          'Зімітуйте планове перезварювання на `SRLG-FIBER-NORTH` через `bgp graceful-shutdown` / AS-path prepend на `BGW-1` і підтвердьте перехід `TENANT-ERP` на `BGW-2` (`SRLG-FIBER-SOUTH`).'
        ]
      }
    },
    {
      title: 'Fizyczna różnorodność tras, separacja kanalizacji i grupy wspólnego ryzyka (SRLG)',
      designBrief:
        'Wyeliminuj ukryte pojedyncze punkty awarii między DCI-CARRIER-A (SRLG-FIBER-NORTH) i DCI-CARRIER-B (SRLG-FIBER-SOUTH) w EuroForge dzięki audytom map KMZ, oddzielnym wejściom do budynków i wykrywaniu poddzierżawy ostatniej mili.',
      overview:
        'Zakup dwóch łączy `100G` od dwóch różnych operatorów **nie zapewnia** automatycznie różnorodności fizycznej. Dostawcy często dzierżawią ciemne włókna lub kanalizację od tego samego zarządcy miejskiego, na tym samym moście czy pierścieniu metro — tworząc **Shared Risk Link Group (SRLG)**, w której jedna koparka przecina oba „zapasowe” tory jednocześnie. EuroForge wymusza pełną separację **SRLG-FIBER-NORTH** (`DCI-CARRIER-A`) i **SRLG-FIBER-SOUTH** (`DCI-CARRIER-B`) od osobnych studni wejściowych budynku (MMR-East i MMR-West) aż po odrębne korytarze drogowe/kolejowe.',
      keyConcepts: [
        {
          term: 'Definicja Shared Risk Link Group (SRLG)',
          detail: '**SRLG** to dowolny zestaw łączy logicznych lub fizycznych współdzielących wspólny wektor awarii: jeden kabel, rurociąg kablowy, przeprawę mostową, węzeł wzmacniaczy ILA operatora lub zasilanie. Wszystkie elementy SRLG ulegają awarii jednocześnie przy naruszeniu wspólnego zasobu.'
        },
        {
          term: 'Pułapki hurtowej odsprzedaży i ostatniej mili Type-II',
          detail: 'Carrier-B może posiadać własny krajowy szkielet MPLS, lecz poddzierżawiać ostatnie 2 km dojazdu do `DC-ALPHA` od Carrier-A. Bez audytu **mapy trasy KMZ** oraz Circuit Layout Record (CLR) aż do pojedynczych studzienek oba kontrakty często zbiegają się w jednym wykopie ulicznym.'
        },
        {
          term: 'Podwójne wejścia do budynku (MMR-East i MMR-West) oraz piony kablowe',
          detail: 'Prawdziwa różnorodność zaczyna się wewnątrz `DC-ALPHA` i `DC-BETA`: `DCI-CARRIER-A` (`BGW-1`) wchodzi przez **Meet-Me Room East** (`SRLG-FIBER-NORTH`), podczas gdy `DCI-CARRIER-B` (`BGW-2`) wchodzi przez **Meet-Me Room West** (`SRLG-FIBER-SOUTH`) osobnymi pionami i szynami UPS.'
        },
        {
          term: 'Świadomość SRLG w trasowaniu i inżynierii ruchu',
          detail: 'Oznaczanie łączy opisami, społecznościami BGP lub atrybutami IGP/SR-TE SRLG zapobiega wybieraniu przez ECMP lub zapasowe ścieżki tej samej powłoki kablowej. Podczas prac na `SRLG-FIBER-NORTH` operatorzy płynnie przenoszą `DCI-CARRIER-A` na `SRLG-FIBER-SOUTH`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Fizyczna separacja SRLG-FIBER-NORTH vs SRLG-FIBER-SOUTH w EuroForge',
          detail:
            'Plan fizycznej różnorodności:\n```\n  DC-ALPHA (site-id 100)                                    DC-BETA (site-id 200)\n  +------------------------+                                +------------------------+\n  | [BGW-1] -> MMR-East ===+== SRLG-FIBER-NORTH (North Hwy)=+==> MMR-East -> [BGW-1] |\n  |    | (Power A)         |   (DCI-CARRIER-A 2x100G DWDM)  |         (Power A) |    |\n  |  (Fabric)              |                                |              (Fabric)  |\n  |    | (Power B)         |   (DCI-CARRIER-B 2x100G MPLS)  |         (Power B) |    |\n  | [BGW-2] -> MMR-West ---+--- SRLG-FIBER-SOUTH (Rail Bed)-+--> MMR-West -> [BGW-2] |\n  +------------------------+                                +------------------------+\n  *Zero wspólnych studzienek, mostów, węzłów ILA operatora ani wejść do budynku.*\n```'
        },
        {
          title: 'Coroczna weryfikacja KMZ i dryf przełączeń operatorskich',
          detail:
            'Operatorzy optyczni okresowo porządkują sieć („grooming”) lub przełączają trasy awaryjnie, przenosząc po cichu falę do kanalizacji konkurenta. Coroczne audyty KMZ/CLR i stały monitoring bazowego RTT (skok o `+0.5 ms` zdradza zmianę długości włókna) wykrywają utratę różnorodności przed przecięciem kabla.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: wymagaj podpisanych nakładek geokodowanych KMZ, minimalnej separacji tras oraz klauzul zakazu współprowadzenia w umowach `DCI-CARRIER-A` i `DCI-CARRIER-B`. Ryzyko operacyjne: zakończenie obu łączy na tym samym fizycznym przełączniku BGW (`BGW-1`) lub tej samej listwie PDU zmienia niezależne kable w jeden punkt awarii sprzętu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: podczas migracji krosów DCI między Meet-Me Room najpierw przenieś 100% ruchu BGW-VIP na `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) przez `bgp graceful-shutdown` na `DCI-CARRIER-A`, zapisz `checkpoint pre-srlg-move` i utrzymuj stare połączenie w rezerwie do przejścia testów DOM oraz 24-godzinnej obserwacji nowego wejścia.'
        }
      ],
      cliTitles: [
        'Oznaczanie grup SRLG społecznościami BGP i opisami interfejsów w NX-OS 10.4(x) (Simulated evidence)',
        'Audyt rozkładu społeczności SRLG i płynne odciążenie DCI-CARRIER-A (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface description | include SRLG` wyraźnie oddziela `SRLG-FIBER-NORTH` (`MMR-EAST`) od `SRLG-FIBER-SOUTH` (`MMR-WEST`), a `show bgp ipv4 unicast community` potwierdza równowagę `65100:101` i `65100:102` na niezależnych węzłach `BGW-1` oraz `BGW-2`.',
      comparisonTable: {
        title: 'Poziomy różnorodności DCI i rezydualne pojedyncze punkty awarii (SPOF)',
        headers: ['Poziom różnorodności', 'Cechy fizyczne', 'Pozostałe ryzyko SPOF', 'Standard EuroForge'],
        rows: [
          ['Poziom 1: Tylko porty/karty', 'Dwie fale 100G na jednej parze włókien operatora', 'Jedno przecięcie kabla zrywa 100% DCI', 'Niedopuszczalne dla DC-ALPHA/BETA'],
          ['Poziom 2: Dwóch operatorów bez audytu', 'Dwóch dostawców bez weryfikacji KMZ ostatniej mili', 'Wysokie ryzyko wspólnego wykopu lub mostu', 'Wymaga audytu i naprawy'],
          ['Poziom 3: Dwa tory + dwa MMR (zweryfikowane SRLG)', 'SRLG-FIBER-NORTH (MMR-East) + SRLG-FIBER-SOUTH (MMR-West)', 'Jedynie rozległa katastrofa metropolitalna', 'Wymagany standard dla DC-ALPHA <-> DC-BETA'],
          ['Poziom 4: Georegionalny trójośrodkowy', 'Dodaje DR-GAMMA >100 km poza strefą awarii miasta', 'Chroni przed blackoutem lub powodzią jednego miasta', 'Wdrożono przez DR-GAMMA (site-id 300)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zarówno DCI-CARRIER-A, jak i DCI-CARRIER-B padają jednocześnie podczas robót drogowych 4 km od DC-ALPHA',
          causes: [
            'Carrier-B podzlecił dojście Type-II od Carrier-A w tym samym wykopie ulicznym bez weryfikacji KMZ przez EuroForge.',
            'Lub obaj operatorzy wchodzą do `DC-ALPHA` przez jedną wspólną studzienkę przed `MMR-East`.'
          ],
          resolution: [
            'Pobierz pełne pliki KMZ i współrzędne studzienek od obu dostawców, aby wskazać dokładnie wspólny odcinek.',
            'Zamów fizycznie oddzielne przyłącze do `MMR-West` (`SRLG-FIBER-SOUTH`) z umowną gwarancją rozdzielności i coroczną weryfikacją.'
          ]
        },
        {
          symptom: 'RTT na DCI-CARRIER-A skacze nagle z 0.52 ms do 1.38 ms w nocy bez żadnego przerwania sesji BGP',
          causes: [
            'Carrier-A automatycznie lub ręcznie przełączył falę DWDM na dłuższą pierścieniową trasę ochronną (`1+1` lub ROADM).',
            'Trasa zastępcza może tymczasowo współdzielić kanalizację z `SRLG-FIBER-SOUTH`, po cichu znosząc różnorodność.'
          ],
          resolution: [
            'Sprawdź ciągłe sondy opóźnień (`IP SLA` / `TWAMP`) wykrywające nagłe skoki RTT.',
            'Otwórz zgłoszenie u operatora z żądaniem informacji o trasie zastępczej i powrotu `DCI-CARRIER-A` na podstawowe włókno `SRLG-FIBER-NORTH`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zakup łączy DCI u dwóch konkurencyjnych operatorów nie chroni automatycznie DC-ALPHA przed odcięciem przez jedno przecięcie kabla?',
          a: 'B1-B2: Konkurujący dostawcy często korzystają z tych samych kanałów ulicznych, mostów lub wykopów ostatniej mili. Szczegóły Senior: Carrier-B nierzadko dzierżawi ostatnią milę Type-II od operatora zasiedziałego (Carrier-A) albo obaj przechodzą jednym mostem czy studzienką wejściową. Dopiero pełny **audyt geoprzestrzenny KMZ** potwierdzający `SRLG-FIBER-NORTH` (`MMR-East`) i `SRLG-FIBER-SOUTH` (`MMR-West`) dowodzi fizycznej niezależności. Dopytanie: Jaki błąd wewnątrz budynku niweczy zewnętrzną różnorodność? Wprowadzenie obu krosów przez jeden Meet-Me Room lub zakończenie na jednym BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób ciągły monitoring RTT wykrywa cichą utratę różnorodności SRLG nawet wtedy, gdy oba łącza DCI pozostają w stanie up/up?',
          a: 'B1-B2: Jeśli operator przeniesie falę na pierścień zapasowy, zmienia się długość włókna i skacze RTT. Szczegóły Senior: Prędkość światła w światłowodzie jest stała (`~5 us/km`). Skok z 52 km (`~0.52 ms`) na `1.35 ms` oznacza przełączenie na ~135-km trasę ochronną, która może tymczasowo pokrywać się z `SRLG-FIBER-SOUTH`. Alarmy na skok RTT natychmiast wykrywają niezapowiedziany re-grooming optyczny. Dopytanie: Jak oznaczyć SRLG w warstwie L3/BGP? Społecznościami BGP (`65100:101` vs `65100:102`) i spójnymi opisami interfejsów.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Zaprojektuj listę kontrolną walidacji SRLG dla EuroForge przed podpisaniem odbioru DCI-CARRIER-B.',
          a: 'B1-B2: Zweryfikuj osobne wejścia do budynków, oddzielne trasy uliczne, niezależne zasilanie/sprzęt i udokumentowane przebiegi obu dostawców. Szczegóły Senior: Wymagaj pięciu elementów: (1) geokodowanych plików KMZ dla `SRLG-FIBER-NORTH` i `SRLG-FIBER-SOUTH` sprawdzonych w GIS pod kątem braku wspólnych kanałów/mostów, (2) potwierdzonych wejść `MMR-East` vs `MMR-West` i osobnych pionów, (3) `BGW-1` (Zasilanie A) vs `BGW-2` (Zasilanie B), (4) niezależnych węzłów ILA operatorów, (5) klauzul zakazujących cichego przełączania na wspólne trasy. Dopytanie: Co zrobić, gdy jedyny most zmusza do wspólnego przejścia przez rzekę? Traktować most jako krytyczny rezydualny SRLG i replikować asynchronicznie do `DR-GAMMA`.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas przeglądu budżetowego zakupy sugerują rezygnację z DCI-CARRIER-B dla oszczędności 40% OPEX i kupienie dwóch „różnych” fal w sieci DWDM Carrier-A. Jak obronisz drugiego operatora i podwójne SRLG?',
          a: 'B1-B2: Dwie fale u jednego operatora wciąż dzielą wspólne oprogramowanie optyczne, system zarządzania i ryzyko jednoczesnej awarii. Szczegóły Senior: Broń niezależności zarówno fizycznej, jak i płaszczyzny sterowania: nawet przy północnym i południowym kanale Carrier-A obie fale współdzielą oprogramowanie ROADM, EMS/NMS i kontrolę operatora — błąd konfiguracji lub usterka kontrolera może położyć obie fale naraz. `DCI-CARRIER-B` zapewnia niezależnego operatora MPLS, inny sprzęt optyczny i `MMR-West`, eliminując skorelowane awarie dla `TENANT-ERP`. Dopytanie: Jak uzasadnić koszt 40% OPEX? Zestawić koszt godziny przestoju fabryki z czasem trwania historycznych awarii płaszczyzny sterowania jednego operatora.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt drzewa awarii SRLG i symulacja płynnego opróżniania ścieżki',
        objectives: [
          'Zmapować każde łącze logiczne DCI w EuroForge na fizyczne MMR, BGW i grupy SRLG (`SRLG-FIBER-NORTH` vs `SRLG-FIBER-SOUTH`).',
          'Przećwiczyć oznaczanie tras underlay BGP społecznościami SRLG oraz czyste odciążenie jednego SRLG.'
        ],
        steps: [
          'Sporządź pełną tabelę zależności L1–L3 od `BGW-1`/`BGW-2` w `DC-ALPHA` przez MMR, operatorów i `ISN-RS-01/02` do `DC-BETA`.',
          'Zweryfikuj znaczniki społeczności `65100:101` (`SRLG-FIBER-NORTH`) i `65100:102` (`SRLG-FIBER-SOUTH`) w `show bgp ipv4 unicast`.',
          'Zasymuluj planowane spawanie na `SRLG-FIBER-NORTH` przez `bgp graceful-shutdown` / AS-path prepend na `BGW-1` i potwierdź przejście `TENANT-ERP` na `BGW-2` (`SRLG-FIBER-SOUTH`).'
        ]
      }
    }
  );

  // =========================================================================
  // 5. ms5d2c-dci-latency-jitter-bdp
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-latency-jitter-bdp',
    {
      title: 'Оптична затримка швидкості світла, джиттер, Bandwidth-Delay Product (BDP) та вплив на TCP і сховища',
      designBrief:
        'Розрахуйте точну затримку поширення світла у волокні, вимоги до вікна TCP (BDP), допустимий джиттер і посилення затримок синхронного запису сховищ між DC-ALPHA, DC-BETA та DR-GAMMA в EuroForge.',
      overview:
        'Світло у кварцовому оптичному волокні (`показник заломлення n ≈ 1.468`) рухається повільніше, ніж у вакуумі (`c ≈ 299,792 km/s`), даючи приблизно **204,000 km/s**, або **~4.9–5.0 мікросекунд на кілометр в один бік (~10 мкс/км туди й назад)**. Ця фізична константа визначає межі синхронного кластерування сховищ, затримки коміту БД і пропускної здатності одного потоку TCP між сайтами EuroForge. Розрахунок **Bandwidth-Delay Product (BDP)** (`Bandwidth * RTT`) пояснює, чому 100G-канал здатен обмежити одиничний TCP-бекап до <100 Mbps за малого вікна `RFC 7323`.',
      keyConcepts: [
        {
          term: 'Швидкість світла у волокні (~5 мкс/км в один бік)',
          detail: 'Між `DC-ALPHA` та `DC-BETA` (`52 km` фактичної кабельної траси з урахуванням `1.2x–1.4x` коефіцієнта прокладання) оптична затримка в один бік становить `52 * 4.9 мкс ≈ 0.255 мс` (~`0.51 мс` базового RTT до додавання FEC DWDM/OTN ~`15–40 мкс` і черг MPLS). Натомість траса `420 km` до `DR-GAMMA` має `~4.1 мс` оптичного RTT (`> 5–7 мс` із MPLS), що робить синхронний запис блоків непрактичним.'
        },
        {
          term: 'Bandwidth-Delay Product (BDP) і стеля одного потоку TCP',
          detail: 'Формула: `BDP (bytes) = (Bandwidth_bps * RTT_sec) / 8`. Для потоку `10 Gbps` до `DR-GAMMA` (`RTT = 8 ms = 0.008 s`) `BDP = (10e9 * 0.008) / 8 = 10,000,000 байт (~9.54 MiB)`. Із немасштабованим вікном `64 KiB` (`65,535 Б`) швидкість падає до `65,535 * 8 / 0.008 = 65.5 Mbps` — менше `0.7%` від каналу `10G`!'
        },
        {
          term: 'Джиттер і перевпорядкування пакетів між різними операторами',
          detail: '**Джиттер** виникає через черги та різницю затримок шляхів. Оскільки `DCI-CARRIER-A` (`0.55 мс` DWDM) і `DCI-CARRIER-B` (`1.45 мс` IP/MPLS) мають нерівний RTT, по-пакетне балансування перевпорядковувало б пакети й обвалювало `cwnd` TCP через дублікати ACK. По-потокове 5-tuple ECMP утримує кожен потік на одному операторі.'
        },
        {
          term: 'Пороги затримки для синхронної та асинхронної реплікації',
          detail: 'Синхронне дзеркалювання (`MetroCluster` / `SRDF/S`) чекає підтвердження запису віддаленого масиву перед відповіддю хосту; кожна зайва `1 мс` RTT додає `1 мс` на послідовний I/O (`<= 5 мс` межа, бажано `<= 2 мс` для ERP). Асинхронна реплікація знімає це обмеження буферизацією журналів, витримуючи `10–50 мс` до `DR-GAMMA`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Інженерний бюджет відстаней, RTT та BDP в EuroForge',
          detail:
            'Бюджет затримки між майданчиками EuroForge:\n```\n  DC-ALPHA <== 52 km fiber (DCI-CARRIER-A DWDM) ==> DC-BETA\n    - Optical RTT: ~0.51 ms | Transponder+Switch: ~0.08 ms | Total: ~0.6 ms\n    - 10G BDP @ 0.6 ms = 750 KB | 100G BDP @ 0.6 ms = 7.5 MB\n    - Fit: Synchronous ERP database & MetroCluster (< 2 ms target)\n\n  DC-ALPHA <-- 420 km fiber (DCI-CARRIER-B MPLS) --> DR-GAMMA\n    - Optical RTT: ~4.12 ms | MPLS Queuing/Hops: ~2.88 ms | Total: ~7.0 ms\n    - 10G BDP @ 7.0 ms = 8.75 MB | 100G BDP @ 7.0 ms = 87.5 MB\n    - Fit: Asynchronous replication + RFC 7323 window scaling (rmem/wmem >= 16 MB)\n```'
        },
        {
          title: 'По-потоковий ECMP проти асиметричної затримки між Carrier-A та Carrier-B',
          detail:
            'Коли BGW `DC-ALPHA` тримають активні шляхи через `DCI-CARRIER-A` (`0.6 мс`) і `DCI-CARRIER-B` (`1.4 мс`), NX-OS хешує зовнішні UDP-порти VXLAN (`5-tuple`) по-потоково. Проте прямий і зворотний потоки різних сесій можуть розділитися між DWDM та MPLS, піднімаючи ефективний RTT, якщо `Carrier-A` не закріплено як пріоритетний через BGP Local-Pref/MED.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: виміряйте фактичну довжину волокна (а не пряму по мапі) та підтвердьте масштабування вікна TCP `RFC 7323` (`net.ipv4.tcp_window_scaling = 1`) і буфери `rmem_max`/`wmem_max >= 2 * BDP` на вузлах реплікації до введення `DR-GAMMA`. Операційний ризик: запуск синхронної реплікації через шлях `> 5 мс` або неконтрольовані перемаршрутизації Carrier-B зупиняють транзакції ERP і зривають кворум сховищ.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: при сплесках затримки чи джиттера знизьте пріоритет `DCI-CARRIER-B` через BGP `local-preference` / `MED`, щоб синхронні потоки детерміновано фіксувалися на `DCI-CARRIER-A` (`0.6 мс`), і тримайте автоматизований тригер переведення сховища з синхронного в асинхронний режим (`RPO <= 5 хв`), якщо RTT перевищує `2.5 мс` довше 30 секунд.'
        }
      ],
      cliTitles: [
        'Моніторинг RTT/джиттера DCI через NX-OS IP SLA та вибір DWDM за BGP Local-Pref (Simulated evidence)',
        'Перевірка статистики IP SLA та вибору шляхів ECMP у NX-OS 10.4(x) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip sla statistics 101` фіксує стабільний `Min/Avg/Max RTT: 0.58/0.61/0.66 ms` і джиттер <`0.05 ms` через `DCI-CARRIER-A`, а `show bgp ipv4 unicast 10.200.255.200/32` підтверджує `LocalPref 200` на `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) і гарячий резерв `LocalPref 150` на `DCI-CARRIER-B`.',
      comparisonTable: {
        title: 'Bandwidth-Delay Product (BDP) та максимальна швидкість одного потоку TCP',
        headers: ['Траса EuroForge', 'Виміряний RTT', '10G BDP (Bytes / MiB)', 'Швидкість при вікні 64 KiB', 'Потрібний буфер хоста (>= 2x BDP)'],
        rows: [
          ['DC-ALPHA <-> DC-BETA (DWDM)', '0.6 ms', '750 KB (~0.72 MiB)', '873 Mbps (обмежено вікном)', '>= 2 MiB буфер сокета'],
          ['DC-ALPHA <-> DC-BETA (MPLS)', '1.5 ms', '1.875 MB (~1.79 MiB)', '349 Mbps (обмежено вікном)', '>= 4 MiB буфер сокета'],
          ['DC-ALPHA <-> DR-GAMMA (MPLS)', '7.0 ms', '8.75 MB (~8.34 MiB)', '74.9 Mbps (обмежено вікном)', '>= 18–24 MiB буфер сокета'],
          ['Міжконтинентальний DR (приклад)', '40.0 ms', '50.0 MB (~47.68 MiB)', '13.1 Mbps (обмежено вікном)', '>= 100 MiB або багатопотоковість']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нічний бекап PostgreSQL/ERP у DR-GAMMA (7 мс RTT) іде зі швидкістю лише ~75 Mbps на каналі 100G без втрат пакетів',
          causes: [
            'На хості резервного копіювання вимкнено `RFC 7323` або `tcp_rmem`/`tcp_wmem` обмежено типовим `64 KiB` (`65,535 * 8 / 0.007 ≈ 74.9 Mbps`).',
            'Однопотоковий клієнт не розпаралелює сокети TCP.'
          ],
          resolution: [
            'Увімкніть `net.ipv4.tcp_window_scaling=1` і підніміть максимум `tcp_rmem`/`tcp_wmem` до `33554432` (32 MiB) на обох кінцях (`>= 2x BDP`).',
            'Запустіть паралельну багатопотокову реплікацію (`4–8` потоків TCP), щоб задіяти ECMP та повну смугу.'
          ]
        },
        {
          symptom: 'Синхронний кластер сховищ між DC-ALPHA та DC-BETA фіксує періодичні сплески затримки запису з 400 мкс до 2.1 мс під час пакетних завдань ERP',
          causes: [
            'BGP ECMP спрямовує половину потоків через `DCI-CARRIER-B` (`1.5 мс` MPLS) поряд із `DCI-CARRIER-A` (`0.6 мс` DWDM), або фонові бекапи ділять ту саму чергу.',
            'Мікрочерги в мережі `Carrier-B` додають джиттер під час піків.'
          ],
          resolution: [
            'Закріпіть активний андерлей для чутливих потоків за `DCI-CARRIER-A` (`LocalPref 200` проти `150`) та винесіть трафік сховищ/ERP у пріоритетну чергу QoS.',
            'Використовуйте `DCI-CARRIER-B` як гарячий резерв або для асинхронних потоків `DR-GAMMA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як обчислити фізично мінімальний час кругового обходу (RTT) по оптоволоконному кабелю між двома дата-центрами?',
          a: 'B1-B2: Світло поширюється у волокні зі швидкістю ~204,000 км/с, що додає близько 5 мікросекунд на кілометр в один бік або 10 мкс/км туди й назад. Деталі Senior: Показник заломлення кварцу `n ≈ 1.468`, тож `v = c / 1.468 ≈ 204,225 km/s` (`~4.9 us/km` в один бік, `~9.8 us/km` RTT). Фактична довжина каналізації зазвичай у `1.2x–1.4x` більша за пряму по мапі, плюс FEC DWDM та комутація додають `50–150 us`. Уточнення: Який оптичний RTT 52-км лінії EuroForge до DC-BETA? Приблизно `52 * 9.8 us ≈ 0.51 ms` до затримок транспондерів і комутаторів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому один потік TCP може видавати лише ~75 Mbps на чистому 100G DCI-лінку до DR-GAMMA (7 мс RTT)?',
          a: 'B1-B2: Мале вікно TCP обмежує обсяг непідтверджених даних у польоті, не завантажуючи швидкий довгий канал. Деталі Senior: Стеля одного потоку = `TCP_Window_Bytes * 8 / RTT`. За типового вікна `64 KiB` (`65,535 B`) і `0.007 s` RTT пропускна здатність упирається в `74.9 Mbps`, байдуже чи це `10G`, чи `100G`. Увімкнення `RFC 7323` та буферів `rmem`/`wmem` понад `BDP` (`8.75 MB` для `10G`, `87.5 MB` для `100G`) відкриває повну швидкість. Уточнення: Чи шкодить втрата пакетів за великого BDP? Так — навіть `0.01%` втрат різко стискає `cwnd` без BBR або кількох потоків.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо DC-ALPHA має 2x100G на DCI-CARRIER-A (0.6 мс RTT) та 2x100G на DCI-CARRIER-B (1.5 мс RTT), чи варто запускати рівноцінний active/active ECMP через обох операторів для синхронного ERP-сховища?',
          a: 'B1-B2: Змішування шляхів 0.6 мс і 1.5 мс дає асиметричну затримку та джиттер, що шкодить синхронним транзакціям сховищ і БД. Деталі Senior: Хоча 5-tuple ECMP береже від перевпорядкування всередині одного потоку, прямий та зворотний шляхи можуть розійтися між DWDM і MPLS, збільшуючи RTT та вносячи джиттер MPLS-черг у коміти. Краще налаштувати `Local-Preference` + `MED` на користь `DCI-CARRIER-A` (`0.6 ms`) для чутливого `TENANT-ERP`, залишаючи `DCI-CARRIER-B` для резерву та асинхронного `DR-GAMMA`. Уточнення: Як гарантувати симетрію повернення? Узгодити `MED` і `LocalPref` симетрично на BGW обох ЦОД.',
          difficulty: 'Senior'
        },
        {
          q: 'Постачальник сховища пропонує запустити синхронну реплікацію MetroCluster між DC-ALPHA і DR-GAMMA (420 км, ~7 мс RTT), кажучи «це лише 7 мілісекунд». Доведіть, чому це порушує фізику продуктивності ERP.',
          a: 'B1-B2: Навіть 7 мс на кожен запис накопичуються в величезні затримки, коли ERP виконує тисячі послідовних дискових I/O за транзакцію. Деталі Senior: У синхронному режимі кожен запис чекає проходу `420 km` туди й назад (`7 ms` мережа + обробка масиву ≈ `8–9 ms` на I/O). Однопотоковий пакетний коміт ERP із `1,000` послідовних записів триватиме `~8–9 секунд` замість `< 1 секунди` (`DC-BETA` на `0.6 ms`), а сплеск джиттера до `12–15 ms` загрожує таймаутом кворуму. Обмежте синхронне дзеркалювання межею `<= 2 ms` (`DC-ALPHA <-> DC-BETA`) і застосуйте асинхронну реплікацію (`RPO 5–15 хв`) до `DR-GAMMA`. Уточнення: Що відповісти на вимогу 0 RPO за 420 км? Пояснити закон CAP/PACELC: `0 RPO` на `420 km` неминуче карає затримкою запису або зупинкою при збоях WAN.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок BDP та перевірка фіксації шляху за затримкою',
        objectives: [
          'Обчислити точний оптичний RTT та буфери BDP для `DC-ALPHA <-> DC-BETA` і `DC-ALPHA <-> DR-GAMMA`.',
          'Перевірити телеметрію джиттера IP SLA та детерміноване закріплення BGP Local-Preference на NX-OS 10.4(x).'
        ],
        steps: [
          'Розрахуйте оптичний RTT для `52 km` (`DC-BETA`) і `420 km` (`DR-GAMMA`) за `4.9 us/km` в один бік (`9.8 us/km` RTT) плюс `1.5 ms` черг MPLS до `DR-GAMMA`.',
          'Обчисліть `BDP` для сплеску реплікації `20 Gbps` на `DR-GAMMA` та визначте потрібний розмір буфера `RFC 7323` у `MiB`.',
          'Перегляньте `show ip sla statistics` і `show bgp ipv4 unicast`, підтвердивши, що `LocalPref 200` утримує синхронні потоки на `DCI-CARRIER-A`.'
        ]
      }
    },
    {
      title: 'Optyczne opóźnienie prędkości światła, jitter, Bandwidth-Delay Product (BDP) oraz wpływ na TCP i macierze',
      designBrief:
        'Oblicz dokładne opóźnienie propagacji w światłowodzie, wymagania okna TCP (BDP), tolerancję na jitter i wzmocnienie opóźnień synchronicznego zapisu macierzy między DC-ALPHA, DC-BETA i DR-GAMMA w EuroForge.',
      overview:
        'Światło we włóknie kwarcowym (`współczynnik załamania n ≈ 1.468`) biegnie wolniej niż w próżni (`c ≈ 299,792 km/s`), osiągając około **204,000 km/s**, czyli **~4.9–5.0 mikrosekundy na kilometr w jedną stronę (~10 us/km w obie strony)**. Ta stała fizyczna wyznacza granice synchronicznego klastrowania pamięci masowych, czasu zatwierdzania transakcji baz danych i przepustowości pojedynczego strumienia TCP między ośrodkami EuroForge. Wyliczenie **Bandwidth-Delay Product (BDP)** (`Bandwidth * RTT`) wyjaśnia, dlaczego łącze `100G` może dławić pojedynczą sesję kopii TCP poniżej `100 Mbps` przy zbyt małym oknie `RFC 7323`.',
      keyConcepts: [
        {
          term: 'Prędkość światła w światłowodzie (~5 us/km w jedną stronę)',
          detail: 'Między `DC-ALPHA` a `DC-BETA` (`52 km` rzeczywistej trasy kabla ze współczynnikiem nadmiaru `1.2x–1.4x`) propagacja w jedną stronę wynosi `52 * 4.9 us ≈ 0.255 ms`, dając ~`0.51 ms` bazowego RTT przed dodaniem FEC DWDM/OTN (~`15–40 us`) i kolejek MPLS. Natomiast trasa `420 km` do `DR-GAMMA` ma `~4.1 ms` optycznego RTT (`> 5–7 ms` z MPLS), uniemożliwiając praktyczny zapis synchroniczny.'
        },
        {
          term: 'Bandwidth-Delay Product (BDP) i limit pojedynczego strumienia TCP',
          detail: 'Wzór: `BDP (bytes) = (Bandwidth_bps * RTT_sec) / 8`. Dla przepływu `10 Gbps` do `DR-GAMMA` (`RTT = 8 ms = 0.008 s`) `BDP = (10e9 * 0.008) / 8 = 10,000,000 B (~9.54 MiB)`. Przy domyślnym oknie `64 KiB` (`65,535 B`) przepustowość zatrzymuje się na `65,535 * 8 / 0.008 = 65.5 Mbps` — poniżej `0.7%` pasma `10G`!'
        },
        {
          term: 'Jitter i zmiana kolejności pakietów na niejednorodnych łączach',
          detail: '**Jitter** wynika z zatorów w kolejkach oraz asymetrii opóźnień tras. Ponieważ `DCI-CARRIER-A` (`0.55 ms` DWDM) i `DCI-CARRIER-B` (`1.45 ms` IP/MPLS) mają różne RTT, równoważenie per-pakiet zaburzałoby kolejność ramek i redukowało okno `cwnd` TCP. Haszowanie 5-tuple ECMP utrzymuje każdy przepływ u jednego operatora.'
        },
        {
          term: 'Progi opóźnień dla replikacji synchronicznej i asynchronicznej',
          detail: 'Synchroniczne lustrzane zapisy (`MetroCluster` / `SRDF/S`) czekają na potwierdzenie zdalnej macierzy przed potwierdzeniem dla systemu; każda `1 ms` RTT dodaje `1 ms` do sekwencyjnego I/O (`<= 5 ms` maksimum, zalecane `<= 2 ms` dla ERP). Replikacja asynchroniczna buforuje zapisy w dziennikach lokalnych, tolerując `10–50 ms` RTT do `DR-GAMMA`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Budżet odległości optycznych, RTT i BDP w EuroForge',
          detail:
            'Budżet opóźnień między ośrodkami EuroForge:\n```\n  DC-ALPHA <== 52 km fiber (DCI-CARRIER-A DWDM) ==> DC-BETA\n    - Optical RTT: ~0.51 ms | Transponder+Switch: ~0.08 ms | Total: ~0.6 ms\n    - 10G BDP @ 0.6 ms = 750 KB | 100G BDP @ 0.6 ms = 7.5 MB\n    - Fit: Synchronous ERP database & MetroCluster (< 2 ms target)\n\n  DC-ALPHA <-- 420 km fiber (DCI-CARRIER-B MPLS) --> DR-GAMMA\n    - Optical RTT: ~4.12 ms | MPLS Queuing/Hops: ~2.88 ms | Total: ~7.0 ms\n    - 10G BDP @ 7.0 ms = 8.75 MB | 100G BDP @ 7.0 ms = 87.5 MB\n    - Fit: Asynchronous replication + RFC 7323 window scaling (rmem/wmem >= 16 MB)\n```'
        },
        {
          title: 'ECMP per-przepływ vs asymetryczne opóźnienie między Carrier-A i Carrier-B',
          detail:
            'Gdy BGW `DC-ALPHA` utrzymują aktywne ścieżki przez `DCI-CARRIER-A` (`0.6 ms`) i `DCI-CARRIER-B` (`1.4 ms`), NX-OS haszuje zewnętrzne porty UDP VXLAN (`5-tuple`) per przepływ. Jednak różne sesje lub ścieżka powrotna mogą trafić na innego operatora, podnosząc efektywne RTT, jeśli `Carrier-A` nie jest preferowany przez BGP Local-Pref/MED.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zmierz rzeczywistą długość światłowodu (nie dystans w linii prostej na mapie) oraz potwierdź skalowanie okien TCP `RFC 7323` (`net.ipv4.tcp_window_scaling = 1`) i bufory `rmem_max`/`wmem_max >= 2 * BDP` na urządzeniach replikujących przed uruchomieniem `DR-GAMMA`. Ryzyko operacyjne: włączenie synchronicznej replikacji na ścieżce `> 5 ms` lub niekontrolowane objazdy Carrier-B blokują kolejki transakcji ERP i grożą utratą kworum macierzy.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: w razie skoków opóźnień lub jittera obniż priorytet `DCI-CARRIER-B` przez BGP `local-preference` / `MED`, przypinając ruch synchroniczny deterministycznie do `DCI-CARRIER-A` (`0.6 ms`), oraz utrzymuj procedurę automatycznego przełączenia replikacji z synchronicznej na asynchroniczną (`RPO <= 5 min`), jeśli RTT przekroczy `2.5 ms` przez 30 sekund.'
        }
      ],
      cliTitles: [
        'Monitorowanie RTT/jittera DCI przez NX-OS IP SLA i preferencja DWDM w BGP Local-Pref (Simulated evidence)',
        'Sprawdzenie statystyk IP SLA i wyboru ścieżek ECMP w NX-OS 10.4(x) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip sla statistics 101` wskazuje stabilne `Min/Avg/Max RTT: 0.58/0.61/0.66 ms` i jitter <`0.05 ms` na `DCI-CARRIER-A`, a `show bgp ipv4 unicast 10.200.255.200/32` potwierdza `LocalPref 200` na `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) oraz zapas `LocalPref 150` na `DCI-CARRIER-B`.',
      comparisonTable: {
        title: 'Bandwidth-Delay Product (BDP) i maksymalna przepustowość pojedynczego strumienia TCP',
        headers: ['Trasa EuroForge', 'Zmierzone RTT', '10G BDP (Bytes / MiB)', 'Przepustowość przy oknie 64 KiB', 'Wymagany bufor hosta (>= 2x BDP)'],
        rows: [
          ['DC-ALPHA <-> DC-BETA (DWDM)', '0.6 ms', '750 KB (~0.72 MiB)', '873 Mbps (limit okna)', '>= 2 MiB bufor gniazda'],
          ['DC-ALPHA <-> DC-BETA (MPLS)', '1.5 ms', '1.875 MB (~1.79 MiB)', '349 Mbps (limit okna)', '>= 4 MiB bufor gniazda'],
          ['DC-ALPHA <-> DR-GAMMA (MPLS)', '7.0 ms', '8.75 MB (~8.34 MiB)', '74.9 Mbps (limit okna)', '>= 18–24 MiB bufor gniazda'],
          ['Międzykontynentalny DR (przykład)', '40.0 ms', '50.0 MB (~47.68 MiB)', '13.1 Mbps (limit okna)', '>= 100 MiB lub wiele strumieni']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nocna kopia zapasowa PostgreSQL/ERP do DR-GAMMA (7 ms RTT) blokuje się na ~75 Mbps mimo łącza 100G i zerowej utraty pakietów',
          causes: [
            'System hosta kopii nie ma włączonego `RFC 7323` lub limit `tcp_rmem`/`tcp_wmem` wynosi domyślne `64 KiB` (`65,535 * 8 / 0.007 ≈ 74.9 Mbps`).',
            'Jednowątkowy klient kopii nie otwiera wielu równoległych gniazd TCP.'
          ],
          resolution: [
            'Włącz `net.ipv4.tcp_window_scaling=1` i podnieś maksimum `tcp_rmem`/`tcp_wmem` do `33554432` (32 MiB) po obu stronach (`>= 2x BDP`).',
            'Użyj wielostrumieniowej replikacji (`4–8` połączeń TCP), aby wykorzystać ECMP i pełne pasmo.'
          ]
        },
        {
          symptom: 'Synchroniczny klaster macierzy między DC-ALPHA i DC-BETA rejestruje okresowe skoki opóźnień zapisu z 400 us do 2.1 ms podczas zadań wsadowych ERP',
          causes: [
            'BGP ECMP kieruje połowę przepływów przez `DCI-CARRIER-B` (`1.5 ms` MPLS) obok `DCI-CARRIER-A` (`0.6 ms` DWDM) lub masowe kopie współdzielą tę samą kolejkę.',
            'Mikrokolejkowanie w `Carrier-B` wnosi jitter w godzinach szczytu.'
          ],
          resolution: [
            'Przypnij ruch wrażliwy na opóźnienia do `DCI-CARRIER-A` (`LocalPref 200` vs `150`) i przypisz oznaczenia DSCP macierzy/ERP do dedykowanej kolejki niskoopóźnieniowej QoS.',
            'Przeznacz `DCI-CARRIER-B` jako gorącą rezerwę lub dla asynchronicznego ruchu `DR-GAMMA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak obliczyć fizycznie minimalny czas obiegu (RTT) w kablu światłowodowym między dwoma centrami danych?',
          a: 'B1-B2: Światło biegnie we włóknie z prędkością ok. 204,000 km/s, co daje ok. 5 mikrosekund na kilometr w jedną stronę lub 10 us/km tam i z powrotem. Szczegóły Senior: Współczynnik załamania szkła kwarcowego `n ≈ 1.468` daje `v = c / 1.468 ≈ 204,225 km/s` (`~4.9 us/km` w jedną stronę, `~9.8 us/km` RTT). Rzeczywista trasa kanalizacji jest zwykle `1.2x–1.4x` dłuższa niż linia prosta, a FEC DWDM i przełączniki dodają `50–150 us`. Dopytanie: Ile wynosi optyczny RTT na 52-km trasie EuroForge do DC-BETA? Około `52 * 9.8 us ≈ 0.51 ms` przed opóźnieniami transponderów i przełączników.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego pojedynczy strumień TCP osiąga tylko ~75 Mbps na czystym łączu 100G DCI do DR-GAMMA (7 ms RTT)?',
          a: 'B1-B2: Małe okno TCP ogranicza ilość niepotwierdzonych danych w locie, głodząc szybkie łącza dalekiego zasięgu. Szczegóły Senior: Maksymalna szybkość jednego strumienia to `TCP_Window_Bytes * 8 / RTT`. Przy domyślnym oknie `64 KiB` (`65,535 B`) i `0.007 s` RTT przepustowość staje na `74.9 Mbps`, niezależnie czy port ma `10G`, czy `100G`. Włączenie `RFC 7323` i buforów `rmem`/`wmem` ponad `BDP` (`8.75 MB` dla `10G`, `87.5 MB` dla `100G`) odblokowuje pełne pasmo. Dopytanie: Czy utrata pakietów też niszczy przepustowość przy wysokim BDP? Tak — nawet `0.01%` strat gwałtownie tnie `cwnd` bez BBR lub wielostrumieniowości.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jeśli DC-ALPHA ma 2x100G na DCI-CARRIER-A (0.6 ms RTT) i 2x100G na DCI-CARRIER-B (1.5 ms RTT), czy warto włączać równokosztowy ECMP active/active przez obu operatorów dla synchronicznej pamięci ERP?',
          a: 'B1-B2: Mieszanie ścieżki 0.6 ms i 1.5 ms wywołuje asymetrię opóźnień oraz jitter szkodzący synchronicznym zapisom macierzy i baz danych. Szczegóły Senior: Choć 5-tuple ECMP chroni pojedynczy przepływ przed zmianą kolejności, różne sesje lub ścieżka powrotna mogą przejść przez MPLS zamiast DWDM, podnosząc RTT i wnosząc jitter kolejek MPLS. Lepiej preferować `DCI-CARRIER-A` (`0.6 ms`) przez BGP `Local-Preference` + `MED` dla wrażliwego `TENANT-ERP`, a `DCI-CARRIER-B` zostawić jako rezerwę oraz dla asynchronicznego `DR-GAMMA`. Dopytanie: Jak zapewnić symetrię powrotu? Spójnie ustawić `MED` i `LocalPref` na BGW obu ośrodków.',
          difficulty: 'Senior'
        },
        {
          q: 'Dostawca macierzy proponuje synchroniczny MetroCluster między DC-ALPHA i DR-GAMMA (420 km, ~7 ms RTT), twierdząc że „to tylko 7 milisekund”. Obroń dlaczego łamie to fizykę wydajności ERP.',
          a: 'B1-B2: Nawet 7 ms na pojedynczy zapis kumuluje się w gigantyczne opóźnienia, gdy ERP wykonuje tysiące sekwencyjnych I/O na transakcję. Szczegóły Senior: W trybie synchronicznym każdy zapis czeka na przelot `420 km` w obie strony (`7 ms` sieć + obsługa macierzy ≈ `8–9 ms` na I/O). Jednowątkowy wsad ERP z `1,000` sekwencyjnych zapisów potrwa `~8–9 sekund` zamiast `< 1 sekundy` (`DC-BETA` przy `0.6 ms`), a skok jittera do `12–15 ms` grozi zerwaniem kworum. Ogranicz lustrzany zapis synchroniczny do `<= 2 ms` (`DC-ALPHA <-> DC-BETA`) i stosuj replikację asynchroniczną (`RPO 5–15 min`) do `DR-GAMMA`. Dopytanie: Co odpowiedzieć na żądanie 0 RPO na 420 km? Wyjaśnić kompromis CAP/PACELC: `0 RPO` przy `420 km` wymusza ogromne opóźnienia zapisu albo zatrzymanie systemu podczas awarii WAN.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wyliczanie BDP i weryfikacja przypinania ścieżek wg opóźnienia',
        objectives: [
          'Obliczyć dokładne optyczne RTT oraz bufory BDP dla `DC-ALPHA <-> DC-BETA` i `DC-ALPHA <-> DR-GAMMA`.',
          'Zweryfikować telemetrię jittera IP SLA i deterministyczne przypięcie BGP Local-Preference w NX-OS 10.4(x).'
        ],
        steps: [
          'Oblicz optyczne RTT dla `52 km` (`DC-BETA`) oraz `420 km` (`DR-GAMMA`) przy `4.9 us/km` w jedną stronę (`9.8 us/km` RTT) plus `1.5 ms` kolejek MPLS do `DR-GAMMA`.',
          'Oblicz `BDP` dla skoku replikacji `20 Gbps` do `DR-GAMMA` i podaj wymagany rozmiar bufora `RFC 7323` w `MiB`.',
          'Sprawdź `show ip sla statistics` i `show bgp ipv4 unicast`, potwierdzając że `LocalPref 200` utrzymuje ruch synchroniczny na `DCI-CARRIER-A`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. ms5d2c-dci-mtu-encryption-overhead
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-mtu-encryption-overhead',
    {
      title: 'Наскрізна інженерія DCI MTU та накладні витрати шифрування (MACsec, CloudSec, IPsec)',
      designBrief:
        'Обчисліть точний побайтовий стек інкапсуляції для VXLAN EVPN, MACsec (802.1AE), CloudSec (AES-GCM-256 поверх VXLAN) та IPsec ESP на DCI-лінках EuroForge MTU 9216, щоб усунути тихі втрати jumbo-кадрів.',
      overview:
        'Міжсайтовий трафік DCI несе багатошарові заголовки інкапсуляції: внутрішній кадр Ethernet, зовнішні заголовки VXLAN/UDP/IP (**50 байт** без тега, **54 байти** з 802.1Q), опційні теги провайдера Q-in-Q (**4 байти**) та шифрування транспорту (**MACsec**, **CloudSec** або **IPsec**). Оскільки VXLAN типово виставляє зовнішній біт **Donʼt Fragment (DF)**, єдиний порт уздовж `DCI-CARRIER-A`, `DCI-CARRIER-B` чи `ISN-RS-01/02` з меншим MTU викликає **тихі втрати пакетів** — BGP (`MSS 1460`) працює, а великі пакети ERP SQL чи сховищ зникають.',
      keyConcepts: [
        {
          term: 'Базовий бюджет накладних витрат VXLAN (50–54 байти)',
          detail: 'Внутрішній кадр Ethernet (`1514 Б` для `1500 Б` IP або `9014 Б` для `9000 Б` jumbo) + `8 Б` VXLAN + `8 Б` UDP + `20 Б` зовнішній IPv4 + `14 Б` зовнішній Ethernet = **50 байт** (`54 байти` з 802.1Q). Таким чином, внутрішній `9000 Б` jumbo-пакет потребує `9050–9054 Б` L2 MTU (`9036 Б` L3 IP MTU) ще до шифрування.'
        },
        {
          term: 'MACsec (IEEE 802.1AE) — поканальне шифрування між сусідами',
          detail: 'MACsec шифрує L2-кадри від хопа до хопа через `AES-GCM-128/256`, додаючи **16-байтний SecTAG** + **16-байтний ICV** = **32 байти** на лінк (`802.1AE`). Оскільки MACsec термінується на кожному L2-кінці, він потребує L2-прозорого тракту (`DCI-CARRIER-A` або EPL із L2CP) і не проходить крізь PE-маршрутизатори `DCI-CARRIER-B`.'
        },
        {
          term: 'CloudSec (Cisco VXLAN CloudSec / наскрізне шифрування DCI)',
          detail: '**CloudSec** шифрує пакети VXLAN **наскрізно між BGW-VIP крізь будь-який L3 WAN/ISN** (`DCI-CARRIER-B` IP/MPLS включно) за `AES-GCM-256`, додаючи **40 байт** (загалом `90 байт` поверх внутрішнього Ethernet). Зовнішні IP/UDP заголовки лишаються відкритими, тому `ISN-RS-01/02` та Carrier-B нормально маршрутизують і хешують ECMP.'
        },
        {
          term: 'Тунельний IPsec ESP (RFC 4303) та компроміси продуктивності',
          detail: 'Тунельний режим **IPsec ESP** (`AES-256-GCM`) додає зовнішні `20 Б` IP + `8 Б` ESP + `8 Б` IV + до `16 Б` вирівнювання + `16 Б` ICV = **~60–72 байти**, доводячи суму VXLAN+IPsec до `~110–126 байт`. Апаратний MACsec/CloudSec працює на лінійній швидкості `100G` із субмікросекундною затримкою, тоді як програмний IPsec стає вузьким горлом.'
        }
      ],
      architectureDetails: [
        {
          title: 'Точна побайтова анатомія стека на DCI EuroForge з MTU 9216',
          detail:
            'Стек інкапсуляції (внутрішній 9000B Jumbo Payload -> зовнішній кадр на дроті):\n```\n  +-------------+------------+--------------+-----------+---------+--------------+---------+\n  | Outer Eth   | Outer IPv4 | Outer UDP/   | CloudSec/ | VXLAN   | Inner Eth    | ICV/FCS |\n  | (14B/+4B Q) | (20B)      | NAT (8B)     | ESP Hdr   | (8B)    | (14B + 9000B)| (16+4B) |\n  +-------------+------------+--------------+-----------+---------+--------------+---------+\n  * Базовий VXLAN (9000B inner IP): 9000 + 14 + 50 = 9064B L2 (9050B L3 IP MTU)\n  * VXLAN + MACsec (32B):            9064 + 32      = 9096B кадр на дроті\n  * VXLAN + CloudSec (~40B):         9064 + 40      = 9104B кадр на дроті\n  * Стандарт EuroForge MTU = 9216B => Залишає >110B запасу під Q-in-Q + CloudSec + IPsec!\n```'
        },
        {
          title: 'Чому EuroForge стандартизує MTU 9216 на фабриці, BGW та в операторів',
          detail:
            'Налаштування `system jumbomtu 9216` на всіх комутаторах Nexus 9000, `mtu 9216` на інтерфейсах `DCI-CARRIER-A`/`B` і `ISN-RS-01/02` за збереження `1500 B` чи `9000 B` на серверах залишає `216 байт` запасу над `9000 B` корисного навантаження — вільно вміщуючи VXLAN, CloudSec, MACsec і мітки MPLS/Q-in-Q.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: підтвердьте `mtu 9216` на **кожному** проміжному вузлі (`BGW-1/2`, `ISN-RS-01/02`, порти транспондера `DCI-CARRIER-A` і UNI `DCI-CARRIER-B`) до ввімкнення `9000 B` jumbo-кадрів або CloudSec. Операційний ризик: один підінтерфейс ISN чи порт провайдера на `1500` або `9000` байтах спричиняє чорну діру Path MTU — малі пакети SSH/BGP проходять, а зашифровані VXLAN jumbo-кадри (`~9104 B`) тихо дропаються.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зробіть `checkpoint pre-cloudsec-mtu` до запуску CloudSec/MACsec або підняття MTU серверів до `9000`. Якщо jumbo-кадри VXLAN губляться на `DCI-CARRIER-B`, тимчасово обмежте MSS на фаєрволі або поверніть MTU хостів на `1500 B` (що легко вміщується в `1650 B` зашифрованого VXLAN), зберігаючи `mtu 9216` в андерлеї до виправлення вузла оператора.'
        }
      ],
      cliTitles: [
        'Налаштування глобального Jumbo MTU 9216 та перевірка MTU інтерфейсів DCI в NX-OS 10.4(x) (Simulated evidence)',
        'Аудит наскрізного DCI DF-Bit Path MTU з урахуванням накладеного оверхеду (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system jumbomtu` показує `9216`, `Ethernet1/1` (`DCI-CARRIER-A`) та `Ethernet1/2` (`DCI-CARRIER-B`) звітують `MTU 9216 bytes`, а `ping 10.200.255.200 ... df-bit packet-size 9188` завершується `5/5` (`100%`), підтверджуючи повний запас під 9000B VXLAN + CloudSec/MACsec.',
      comparisonTable: {
        title: 'Варіанти шифрування транспорту DCI: MACsec проти CloudSec та IPsec ESP',
        headers: ['Інженерний параметр', 'MACsec (IEEE 802.1AE)', 'Cisco VXLAN CloudSec', 'IPsec ESP (RFC 4303)'],
        rows: [
          ['Охоплення шифруванням', 'Поканально L2 (відкритий на PE/ISN)', 'Наскрізно BGW-до-BGW через будь-який L3 WAN', 'Наскрізний IP-тунель крізь недовірений WAN'],
          ['Накладні витрати (понад VXLAN)', '+32 байти (SecTAG + ICV)', '+40 байт (шим CloudSec + ICV)', '+60 до +72 байт (ESP + IV + Pad + ICV)'],
          ['Працює через DCI-CARRIER-B IP/MPLS?', 'Ні (термінується на MPLS PE)', 'Так (зовнішні IP/UDP видимі для PE/ISN)', 'Так (маршрутизується за зовнішнім IP ESP)'],
          ['Апаратне розвантаження 100G', 'Нативна швидкість ASIC на FX2/GX2', 'Нативна швидкість ASIC на сумісних N9K BGW', 'Потребує окремих крипто-ASIC / шлюзів IPsec']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Короткі SSH та ICMP проходять між DC-ALPHA і DC-BETA, але знімки сховищ TENANT-ERP із jumbo-MTU зависають на 0%',
          causes: [
            'Проміжний інтерфейс `ISN-RS-01` або підінтерфейс PE `DCI-CARRIER-B` налаштовано на `9000` байт замість `9216`, через що дропаються кадри VXLAN/CloudSec `9050–9104 B` (`DF=1`).',
            'Малі 64-байтні пінги та TCP-рукостискання не перевищують поріг `9000 B`.'
          ],
          resolution: [
            'Запустіть ступінчастий `df-bit` пінг (`8972`, `9022`, `9076`, `9188`) між андерлейними VIP, щоб виявити точний поріг дропу.',
            'Підніміть MTU на проблемному ISN або UNI оператора до `9216` (мінімум `>= 9150`) і повторно перевірте `9188`-байтний `df-bit` тест.'
          ]
        },
        {
          symptom: 'Сесія MACsec MKA між BGW-1 DC-ALPHA та BGW-1 DC-BETA не встановлюється на новому каналі Carrier-A EPL',
          causes: [
            'Оператор налаштував тегований EVPL замість портового EPL і поглинає кадри EAPOL MKA на `01:80:C2:00:00:03`.',
            'Або не збігаються ключі `CAK`/`CKN` чи `cipher-suite` (`GCM-AES-256` проти `GCM-AES-XPN-256`) на BGW.'
          ],
          resolution: [
            'Перевірте `show macsec mka session` на обох BGW і узгодьте `CKN`/`CAK` та підтримку шифру `XPN-256` для портів `100G`.',
            'Перевірте прозорість MKA у Carrier-A або перейдіть на наскрізний **CloudSec** поверх L3 DCI, незалежний від правил L2CP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому налаштування 1500 байт MTU на андерлейному каналі DCI не пропускає стандартні 1500-байтні пакети тенанта всередині VXLAN?',
          a: 'B1-B2: VXLAN додає 50–54 байти службових заголовків навколо кожного пакета, перевищуючи 1550 байт і спричиняючи дропи при DF=1. Деталі Senior: VXLAN додає `14 B` зовнішній Ethernet, `20 B` IPv4, `8 B` UDP та `8 B` VXLAN (`50 B` разом, `54 B` з dot1q). Оскільки VTEP виставляють `DF=1` на зовнішньому IP, канал `1500 B` тихо відкидає повні `1500 B` внутрішні кадри. EuroForge вимагає `MTU 9216` на всій фабриці, ISN і DCI. Уточнення: Який мінімальний L3 IP MTU потрібен для 1500B без шифрування? `1550` байт (`1554` із 802.1Q).',
          difficulty: 'Foundation'
        },
        {
          q: 'Порівняйте MACsec (802.1AE) і Cisco CloudSec для захисту трафіку на DCI-CARRIER-A та DCI-CARRIER-B в EuroForge.',
          a: 'B1-B2: MACsec шифрує окремі L2-лінки поканально, а CloudSec шифрує VXLAN наскрізно крізь маршрутизовані L3-мережі операторів. Деталі Senior: MACsec (`+32 B`) працює на темному волокні/DWDM `DCI-CARRIER-A` завдяки L2-прозорості, проте не проходить через IP/MPLS `DCI-CARRIER-B`, де PE-маршрутизатори термінують L2. CloudSec (`+40 B`) шифрує корисне навантаження VXLAN безпосередньо між BGW-VIP `DC-ALPHA` та `DC-BETA`, лишаючи зовнішні IP/UDP відкритими для маршрутизації й ECMP. Уточнення: Навіщо `GCM-AES-XPN-256` на лінках 100G MACsec? 32-бітні номери пакетів переповнюються за <30 с на 100G; 64-бітний XPN запобігає постійній заміні ключів SAK.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо сервер у TENANT-ERP VLAN 110 надсилає 9000-байтні jumbo-кадри через VXLAN + CloudSec + операторський Q-in-Q поверх DCI, чи вистачить 9050 байт андерлейного MTU? Доведіть побайтово.',
          a: 'B1-B2: Ні — 9050 байт вистачає лише на чистий VXLAN, без запасу під CloudSec і операторський тег, що спричинить тихі втрати. Деталі Senior: Сума стека: `9000 B` внутрішній IP + `14 B` внутрішній Eth = `9014 B`; + `50 B` VXLAN = `9064 B`; + `40 B` CloudSec = `9104 B`; + `4 B` операторський S-VLAN Q-in-Q = `9108 B` (`9112 B` з урахуванням вирівнювання). Отже, `9050 B` відкине кожен jumbo-кадр! Стандарт `MTU 9216` дає >100 байт запасу. Уточнення: Як перевірити це з CLI NX-OS? Командою `ping <remote-vip> df-bit packet-size 9188` (`9188 + 20 IP + 8 ICMP = 9216`).',
          difficulty: 'Senior'
        },
        {
          q: 'Вимоги безпеки вимагають наскрізного шифрування через DCI-CARRIER-B (2x100G IP/MPLS) до DR-GAMMA, і пропонують поставити програмні шлюзи IPsec на Linux/фаєрволах перед BGW. Покритикуйте та захистіть альтернативу.',
          a: 'B1-B2: Програмні шлюзи IPsec задушать пропускну здатність 100G DCI, додадуть затримку, ~72 байти оверхеду й складність маршрутизації. Деталі Senior: Винесення `2x100G` трафіку DCI на зовнішні IPsec-вузли створює вузькі місця, ризики асиметрії станів та сумарні `~110–126 B` накладних витрат VXLAN+IPsec. Захистіть **апаратний CloudSec** безпосередньо на ASIC BGW Nexus 9000 (на підтримуваних моделях NX-OS 10.4(x) FX2/GX2/FX3) для лінійного `AES-GCM-256` крізь `DCI-CARRIER-B` та `DR-GAMMA` разом із `MACsec XPN-256` на темному волокні `DCI-CARRIER-A`. Уточнення: Що робити, якщо старий BGW не підтримує CloudSec у ASIC? Оновити вузол BGW до платформи з підтримкою CloudSec або винести на апаратні крипто-маршрутизатори під контрактний CIR.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок накладеного MTU VXLAN+шифрування та тестування меж DF-Bit',
        objectives: [
          'Обчислити точні розміри кадрів на дроті для `1500 B` і `9000 B` внутрішніх IP-пакетів під VXLAN, MACsec, CloudSec та IPsec.',
          'Перевірити `system jumbomtu 9216` і ступінчастий `df-bit` ICMP-тест між loopback BGW `DC-ALPHA` та `DC-BETA`.'
        ],
        steps: [
          'Заповніть таблицю побайтового підсумовування для `9000 B` IP + `14 B` Eth + `50 B` VXLAN + `40 B` CloudSec + `4 B` Q-in-Q, підтвердивши запас під `9216 B`.',
          'Застосуйте `system jumbomtu 9216` і `mtu 9216` на змодельованих інтерфейсах BGW `DCI-CARRIER-A`/`B`.',
          'Виконайте `ping <remote-bgw-vip> source <local-bgw-vip> df-bit packet-size 9188` і поясніть, чому `9188 + 20 IP + 8 ICMP = 9216` підтверджує повний L3 MTU.'
        ]
      }
    },
    {
      title: 'Inżynieria końcowego MTU DCI i narzut szyfrowania (MACsec, CloudSec, IPsec)',
      designBrief:
        'Policz dokładny co do bajta stos enkapsulacji dla VXLAN EVPN, MACsec (802.1AE), CloudSec (AES-GCM-256 nad VXLAN) oraz IPsec ESP na łączach EuroForge o MTU 9216, aby wyeliminować ciche gubienie ramek jumbo.',
      overview:
        'Ruch między ośrodkami DCI przenosi wielowarstwowe nagłówki enkapsulacji: wewnętrzną ramkę Ethernet, zewnętrzne nagłówki VXLAN/UDP/IP (**50 bajtów** bez tagu, **54 bajty** z 802.1Q), opcjonalne tagi operatora Q-in-Q (**4 bajty**) i szyfrowanie transportu (**MACsec**, **CloudSec** lub **IPsec**). Ponieważ VXLAN domyślnie ustawia zewnętrzny bit **Donʼt Fragment (DF)**, pojedynczy port na trasie `DCI-CARRIER-A`, `DCI-CARRIER-B` lub `ISN-RS-01/02` o zaniżonym MTU wywołuje **ciche zrzuty pakietów** — BGP (`MSS 1460`) działa dalej, a duże ładunki ERP SQL lub macierzy znikają.',
      keyConcepts: [
        {
          term: 'Bazowy budżet narzutu VXLAN (50–54 bajty)',
          detail: 'Wewnętrzna ramka Ethernet (`1514 B` dla `1500 B` IP lub `9014 B` dla `9000 B` jumbo) + `8 B` VXLAN + `8 B` UDP + `20 B` zewnętrzny IPv4 + `14 B` zewnętrzny Ethernet = **50 bajtów** narzutu (`54 bajty` z 802.1Q). Zatem wewnętrzna ramka jumbo `9000 B` wymaga `9050–9054 B` L2 MTU (`9036 B` L3 IP MTU) jeszcze przed szyfrowaniem.'
        },
        {
          term: 'MACsec (IEEE 802.1AE) — szyfrowanie łącza skok po skoku',
          detail: 'MACsec szyfruje ramki L2 punkt-punkt między sąsiadami za pomocą `AES-GCM-128/256`, dodając **16-bajtowy SecTAG** + **16-bajtowy ICV** = **32 bajty** na skok (`802.1AE`). Ponieważ kończy się na każdym łączu L2, wymaga przezroczystego toru L2 (`DCI-CARRIER-A` lub EPL z L2CP) i nie przechodzi przez routery PE `DCI-CARRIER-B`.'
        },
        {
          term: 'CloudSec (Cisco VXLAN CloudSec / szyfrowanie DCI end-to-end)',
          detail: '**CloudSec** szyfruje pakiety VXLAN **bezpośrednio między BGW-VIP przez dowolną sieć L3 WAN/ISN** (w tym `DCI-CARRIER-B` IP/MPLS) algorytmem `AES-GCM-256`, dodając **40 bajtów** (łącznie `90 bajtów` ponad wewnętrzny Ethernet). Zewnętrzne nagłówki IP/UDP pozostają jawne, więc `ISN-RS-01/02` i Carrier-B poprawnie trasują oraz haszują ECMP.'
        },
        {
          term: 'Tunelowy IPsec ESP (RFC 4303) i kompromisy wydajności',
          detail: 'Tryb tunelowy **IPsec ESP** (`AES-256-GCM`) dokłada zewnętrzne `20 B` IP + `8 B` ESP + `8 B` IV + do `16 B` dopełnienia + `16 B` ICV = **~60–72 bajty**, zwiększając narzut VXLAN+IPsec do `~110–126 bajtów`. Sprzętowy MACsec/CloudSec działa z pełną prędkością `100G`, podczas gdy programowy IPsec tworzy wąskie gardło.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dokładna co do bajta anatomia stosu na DCI EuroForge o MTU 9216',
          detail:
            'Stos enkapsulacji (wewnętrzny ładunek jumbo 9000B -> ramka zewnętrzna na kablu):\n```\n  +-------------+------------+--------------+-----------+---------+--------------+---------+\n  | Outer Eth   | Outer IPv4 | Outer UDP/   | CloudSec/ | VXLAN   | Inner Eth    | ICV/FCS |\n  | (14B/+4B Q) | (20B)      | NAT (8B)     | ESP Hdr   | (8B)    | (14B + 9000B)| (16+4B) |\n  +-------------+------------+--------------+-----------+---------+--------------+---------+\n  * Bazowy VXLAN (9000B inner IP): 9000 + 14 + 50 = 9064B L2 (9050B L3 IP MTU)\n  * VXLAN + MACsec (32B):            9064 + 32      = 9096B ramka na kablu\n  * VXLAN + CloudSec (~40B):         9064 + 40      = 9104B ramka na kablu\n  * Standard EuroForge MTU = 9216B => Daje >110B zapasu na Q-in-Q + CloudSec + IPsec!\n```'
        },
        {
          title: 'Dlaczego EuroForge standaryzuje MTU 9216 w fabryce, na BGW i u operatorów',
          detail:
            'Ustawienie `system jumbomtu 9216` na wszystkich przełącznikach Nexus 9000 oraz `mtu 9216` na łączach `DCI-CARRIER-A`/`B` i `ISN-RS-01/02` przy pozostawieniu `1500 B` lub `9000 B` na serwerach daje `216 bajtów` bezpiecznego marginesu ponad `9000 B` ładunku — mieszcząc VXLAN, CloudSec, MACsec i etykiety MPLS/Q-in-Q.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź `mtu 9216` na **każdym** urządzeniu pośrednim (`BGW-1/2`, `ISN-RS-01/02`, porty klienckie transpondera `DCI-CARRIER-A` oraz UNI `DCI-CARRIER-B`) przed włączeniem ramek jumbo `9000 B` lub CloudSec. Ryzyko operacyjne: pozostawienie jednego podinterfejsu ISN lub portu operatora na `1500` lub `9000` bajtów wywołuje czarną dziurę Path MTU — małe pakiety SSH/BGP przechodzą, a zaszyfrowane ramki jumbo VXLAN (`~9104 B`) giną po cichu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz `checkpoint pre-cloudsec-mtu` przed włączeniem CloudSec/MACsec lub podniesieniem MTU serwerów do `9000`. Jeśli ramki jumbo VXLAN giną na `DCI-CARRIER-B`, tymczasowo ogranicz MSS na zaporach lub cofnij MTU hostów do `1500 B` (które mieści się w `1650 B` zaszyfrowanego VXLAN), zachowując `mtu 9216` w underlay do czasu poprawki u operatora.'
        }
      ],
      cliTitles: [
        'Konfiguracja globalnego Jumbo MTU 9216 i weryfikacja MTU interfejsów DCI w NX-OS 10.4(x) (Simulated evidence)',
        'Audyt końcowego Path MTU DF-Bit DCI dla skumulowanego narzutu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system jumbomtu` potwierdza `9216`, zarówno `Ethernet1/1` (`DCI-CARRIER-A`), jak i `Ethernet1/2` (`DCI-CARRIER-B`) raportują `MTU 9216 bytes`, a `ping 10.200.255.200 ... df-bit packet-size 9188` zwraca `5/5` (`100%`), dowodząc pełnego zapasu dla 9000B VXLAN + CloudSec/MACsec.',
      comparisonTable: {
        title: 'Opcje szyfrowania transportu DCI: MACsec vs CloudSec vs IPsec ESP',
        headers: ['Parametr inżynierski', 'MACsec (IEEE 802.1AE)', 'Cisco VXLAN CloudSec', 'IPsec ESP (RFC 4303)'],
        rows: [
          ['Zakres szyfrowania', 'Skok po skoku L2 (jawny na PE/ISN)', 'End-to-end BGW-do-BGW przez dowolny WAN L3', 'Tunel IP end-to-end przez niezaufany WAN'],
          ['Narzut bajtów (ponad VXLAN)', '+32 bajty (SecTAG + ICV)', '+40 bajtów (nagłówek CloudSec + ICV)', '+60 do +72 bajtów (ESP + IV + Pad + ICV)'],
          ['Działa przez DCI-CARRIER-B IP/MPLS?', 'Nie (kończy się na MPLS PE)', 'Tak (zewnętrzne IP/UDP widoczne dla PE/ISN)', 'Tak (trasowalny przez zewnętrzne IP ESP)'],
          ['Odciążenie sprzętowe 100G', 'Natywna prędkość ASIC na FX2/GX2', 'Natywna prędkość ASIC na wspieranych N9K BGW', 'Wymaga dedykowanych układów krypto / bram IPsec']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Małe pakiety SSH i ICMP działają między DC-ALPHA a DC-BETA, lecz migawki macierzy TENANT-ERP z jumbo-MTU wiszą na 0%',
          causes: [
            'Pośredni interfejs `ISN-RS-01` lub podinterfejs PE `DCI-CARRIER-B` jest ustawiony na `9000` bajtów zamiast `9216`, zrzucając ramki VXLAN/CloudSec `9050–9104 B` (`DF=1`).',
            '64-bajtowe pingi i uzgadnianie TCP mieszczą się poniżej limitu `9000 B`.'
          ],
          resolution: [
            'Wykonaj stopniowane testy `df-bit` (`8972`, `9022`, `9076`, `9188`) między adresami VIP underlay, aby znaleźć dokładny próg straty.',
            'Podnieś MTU na wąskim gardle ISN lub UNI operatora do `9216` (minimum `>= 9150`) i potwierdź przejście testu `9188` bajtów `df-bit`.'
          ]
        },
        {
          symptom: 'Sesja MACsec MKA między BGW-1 DC-ALPHA i BGW-1 DC-BETA nie podnosi się na nowym łączu Carrier-A EPL',
          causes: [
            'Carrier-A dostarczył tagowany EVPL zamiast portowego EPL i odrzuca ramki EAPOL MKA kierowane na `01:80:C2:00:00:03`.',
            'Lub niezgodność kluczy `CAK`/`CKN` albo `cipher-suite` (`GCM-AES-256` vs `GCM-AES-XPN-256`) na BGW.'
          ],
          resolution: [
            'Sprawdź `show macsec mka session` na obu BGW i potwierdź zgodne `CKN`/`CAK` oraz wsparcie `XPN-256` dla portów `100G`.',
            'Przetestuj przezroczystość MKA z Carrier-A albo przełącz szyfrowanie na end-to-end **CloudSec** nad L3 DCI, uniezależniając się od reguł L2CP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ustawienie 1500 bajtów MTU na łączu underlay DCI nie przeniesie standardowych 1500-bajtowych pakietów dzierżawcy w tunelu VXLAN?',
          a: 'B1-B2: VXLAN dokłada 50–54 bajtów dodatkowych nagłówków wokół każdego pakietu, wypychając go ponad 1550 bajtów i powodując zrzuty przy DF=1. Szczegóły Senior: VXLAN dodaje `14 B` zewnętrzny Ethernet, `20 B` IPv4, `8 B` UDP oraz `8 B` VXLAN (`50 B` łącznie, `54 B` z dot1q). Ponieważ VTEP ustawiają `DF=1` w zewnętrznym IP, łącze `1500 B` cicho odrzuca pełne ramki `1500 B`. EuroForge wymusza `MTU 9216` na całej fabryce, ISN i DCI. Dopytanie: Jakie jest minimalne L3 IP MTU dla 1500B bez szyfrowania? `1550` bajtów (`1554` z 802.1Q).',
          difficulty: 'Foundation'
        },
        {
          q: 'Porównaj MACsec (802.1AE) i Cisco CloudSec w kontekście zabezpieczenia ruchu na DCI-CARRIER-A oraz DCI-CARRIER-B w EuroForge.',
          a: 'B1-B2: MACsec szyfruje pojedyncze łącza L2 skok po skoku, natomiast CloudSec szyfruje pakiety VXLAN end-to-end przez trasowane sieci L3 operatorów. Szczegóły Senior: MACsec (`+32 B`) działa na ciemnym włóknie/DWDM `DCI-CARRIER-A` dzięki przezroczystości L2, lecz nie przechodzi przez IP/MPLS `DCI-CARRIER-B`, gdzie PE kończą warstwę 2. CloudSec (`+40 B`) szyfruje ładunek VXLAN bezpośrednio między BGW-VIP `DC-ALPHA` i `DC-BETA`, zostawiając zewnętrzne IP/UDP jawne dla trasowania i ECMP. Dopytanie: Po co używać `GCM-AES-XPN-256` na 100G MACsec? 32-bitowe numery pakietów zawijają się w <30 s przy 100G; 64-bitowy XPN zapobiega ciągłej wymianie kluczy SAK.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jeśli serwer w TENANT-ERP VLAN 110 używa ramek jumbo 9000 B przez VXLAN + CloudSec + Q-in-Q operatora na DCI, czy 9050 bajtów MTU underlay wystarczy? Udowodnij bajt po bajcie.',
          a: 'B1-B2: Nie — 9050 bajtów pokrywa tylko czysty VXLAN bez miejsca na CloudSec czy tag operatora, powodując ciche gubienie ramek jumbo. Szczegóły Senior: Zsumuj stos: `9000 B` wewnętrzne IP + `14 B` wewnętrzny Eth = `9014 B`; + `50 B` VXLAN = `9064 B`; + `40 B` CloudSec = `9104 B`; + `4 B` operatora S-VLAN Q-in-Q = `9108 B` (`9112 B` z narzutem). Zatem `9050 B` odrzuci każdą ramkę jumbo! Ustawienie `MTU 9216` daje >100 bajtów zapasu. Dopytanie: Jak to przetestować z CLI NX-OS? Poleceniem `ping <remote-vip> df-bit packet-size 9188` (`9188 + 20 IP + 8 ICMP = 9216`).',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół zgodności wymaga szyfrowania end-to-end przez DCI-CARRIER-B (2x100G IP/MPLS) do DR-GAMMA i pada propozycja postawienia programowych bram IPsec na Linuksie/zaporach przed BGW. Oceń i obroń lepszą alternatywę.',
          a: 'B1-B2: Programowe bramy IPsec zdławią przepustowość 100G DCI, podniosą opóźnienie i dodadzą ~72 bajty narzutu oraz złożoność operacyjną. Szczegóły Senior: Przepuszczanie `2x100G` przez zewnętrzne urządzenia IPsec tworzy wąskie gardła, ryzyko asymetrii stanów i sumarycznie `~110–126 B` narzutu VXLAN+IPsec. Obroń **sprzętowo odciążony CloudSec** bezpośrednio na układach ASIC BGW Nexus 9000 (na wspieranych modelach NX-OS 10.4(x) FX2/GX2/FX3) dla pełnoprędkościowego `AES-GCM-256` przez `DCI-CARRIER-B` i `DR-GAMMA`, uzupełniony o `MACsec XPN-256` na ciemnym włóknie `DCI-CARRIER-A`. Dopytanie: Co jeśli starszy BGW nie ma wsparcia CloudSec w ASIC? Wymienić moduł BGW na sprzęt wspierający CloudSec lub użyć sprzętowych routerów krypto dobranych do CIR.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obliczanie skumulowanego MTU VXLAN+szyfrowanie i testy graniczne DF-Bit',
        objectives: [
          'Wyliczyć dokładne rozmiary ramek w przewodzie dla `1500 B` i `9000 B` ładunków IP pod VXLAN, MACsec, CloudSec oraz IPsec.',
          'Zweryfikować `system jumbomtu 9216` i stopniowane testy ICMP `df-bit` między loopbackami BGW `DC-ALPHA` i `DC-BETA`.'
        ],
        steps: [
          'Uzupełnij arkusz sumowania bajtów dla `9000 B` IP + `14 B` Eth + `50 B` VXLAN + `40 B` CloudSec + `4 B` Q-in-Q, potwierdzając zapas poniżej `9216 B`.',
          'Skonfiguruj `system jumbomtu 9216` i `mtu 9216` na symulowanych interfejsach BGW `DCI-CARRIER-A`/`B`.',
          'Wykonaj `ping <remote-bgw-vip> source <local-bgw-vip> df-bit packet-size 9188` i wyjaśnij, dlaczego `9188 + 20 IP + 8 ICMP = 9216` waliduje pełne L3 MTU.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. ms5d2c-dci-topologies-active-dr
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-topologies-active-dr',
    {
      title: 'Вибір топології DCI: Active/Standby, Active/Active, Primary-DR і мультирегіональний Colocation',
      designBrief:
        'Оберіть і захистіть операційні моделі майданчиків EuroForge між Active/Active DC-ALPHA та DC-BETA, Primary-DR DR-GAMMA та хабами Colocation на основі цілей RPO/RTO, синхронізації стану застосунків і збіжності маршрутизації.',
      overview:
        'Мережа DCI лише відображає операційну модель обчислювальних систем, сховищ і баз даних поверх неї. Архітектори обирають серед чотирьох макротопологій: **Active/Standby** (один робочий ЦОД і холодний/теплий резерв), **Active/Active** (обидва `DC-ALPHA` і `DC-BETA` обслуговують продакшен одночасно), **Primary-DR** (`DR-GAMMA` `site-id 300` для геовіддаленого асинхронного відновлення) і **Multi-Regional Colocation** (нейтральні хаби для WAN/Cloud). Невідповідність мережевого Active/Active стану БД призводить до split-brain замість вищої доступності.',
      keyConcepts: [
        {
          term: 'Active/Standby проти Primary-DR (DC-ALPHA -> DR-GAMMA)',
          detail: 'У **Active/Standby** або **Primary-DR** усі продакшен-записи йдуть в одному ЦОД, а `DR-GAMMA` (`site-id 300`, `10.230.0.0/16`) отримує асинхронні знімки (`RPO 5–15 хв`). Маршрутизація детермінована, що виключає міжсайтові блокування БД і розщеплення станів фаєрволів.'
        },
        {
          term: 'Справжній Active/Active (DC-ALPHA + DC-BETA)',
          detail: 'В **Active/Active** обидва ЦОД (`DC-ALPHA` `site-id 100` і `DC-BETA` `site-id 200`) обробляють навантаження паралельно. Це вимагає або **шардингу без спільного стану**, або **мультимайстерного/синхронного кластера сховищ** із `< 2 мс` RTT (`0.6 мс` через `DCI-CARRIER-A`).'
        },
        {
          term: 'Трисайтова гібридна топологія (стандарт EuroForge)',
          detail: 'EuroForge поєднує **Active/Active метро** (`DC-ALPHA` + `DC-BETA` через `52 км` DWDM для стійкості до локальних збоїв) із **геовіддаленим Primary-DR** (`DR-GAMMA` за `420 км` через `DCI-CARRIER-B` IP/MPLS для захисту від регіональних повеней чи блекаутів).'
        },
        {
          term: 'Мультирегіональний Colocation-хаб (нейтральний край)',
          detail: 'Хаби Colocation розміщують `ISN-RS-01/02` (`ASN 65099`), концентратори SD-WAN/MPLS і прямі хмарні стики у нейтральних дата-центрах, щоб падіння одного ЦОД EuroForge не ізолювало заводи від вцілілого майданчика.'
        }
      ],
      architectureDetails: [
        {
          title: 'Трисайтова топологія EuroForge: Active/Active + Geo-DR',
          detail:
            'Трисайтова операційна топологія:\n```\n  +--------------------------- METRO REGION (0.6 ms RTT) ---------------------------+\n  |  DC-ALPHA (site-id 100, Active) <=== DCI-CARRIER-A/B ===> DC-BETA (site-id 200, Active) |\n  +---------------------------------------+-----------------------------------------+\n                                          |\n                              ISN-RS-01/02 (ASN 65099)\n                             [Carrier-Neutral Colo Edge]\n                                          |\n                                  (7 ms Async WAN)\n                                          v\n                           DR-GAMMA (site-id 300, Geo-DR Standby)\n```'
        },
        {
          title: 'Правила розміщення арбітра (Witness) проти Split-Brain',
          detail:
            'Будь-який двосайтовий Active/Active кластер (`DC-ALPHA` + `DC-BETA`) стикається з **нічиєю кворуму 50/50** при одночасному падінні `DCI-CARRIER-A` і `DCI-CARRIER-B`. **Третій арбітр / witness** ОБОВʼЯЗКОВО має стояти у незалежному домені відмови (`DR-GAMMA` або Colo-хаб `ISN`), а не в `DC-ALPHA` чи `DC-BETA`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте модель кластеризації застосунку (single-writer чи multi-master), розміщення witness у `DR-GAMMA`/Colo і точні SLA `RPO`/`RTO` перед оголошенням сервісу Active/Active. Операційний ризик: ввімкнення Active/Active GSLB/BGP між `DC-ALPHA` і `DC-BETA` для stateful-БД ERP без кворумного witness провокує **split-brain записів** із пошкодженням даних.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: підтримуйте підготовлений режим «Pin-to-Single-Site» (`DC-ALPHA` основний, `DC-BETA` пасивний) через збережені `route-map` політики (`MED`/`AS-path prepend`) і перевірки DNS. У разі міжсайтових аномалій Active/Active запустіть сценарій привʼязки до `DC-ALPHA`, повернувши детермінований Active/Standby за <60 секунд без розриву активних сесій `TENANT-ERP`.'
        }
      ],
      cliTitles: [
        'ISN-RS-01 Route-Server: рефлексія Multi-Site EVPN у трисайтовій топології EuroForge (NX-OS 10.4(x)) (Simulated evidence)',
        'Перевірка трисайтового EVPN-пірингу та ізоляції Site-ID на ISN-RS-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` на `ISN-RS-01` (`ASN 65099`) показує встановлені `eBGP-multihop` сесії до `site-id 100` (`DC-ALPHA`), `site-id 200` (`DC-BETA`) та `site-id 300` (`DR-GAMMA`), а `rewrite-evpn-rt-asn` автоматично транслює Auto-RT між різними ASN.',
      comparisonTable: {
        title: 'Матриця вибору топології DCI',
        headers: ['Модель топології', 'Профіль RPO / RTO', 'Вимога до затримки', 'Операційна складність і ризик Split-Brain'],
        rows: [
          ['Active/Standby (один продакшен)', 'RPO 5–60 хв / RTO 15–60 хв', 'Гнучка (5–50+ мс)', 'Низька складність; нульовий ризик Active/Active split-brain'],
          ['Метро Active/Active (DC-ALPHA + DC-BETA)', 'RPO ~0 / RTO секунди–хвилини', '<= 2 мс RTT суворо', 'Висока; потрібен зовнішній witness (DR-GAMMA) + симетрія фаєрволів'],
          ['Primary-DR (асинхронний геосайт)', 'RPO 1–15 хв / RTO 10–30 хв', '5–30 мс (тюнінг BDP)', 'Помірна; детермінована маршрутизація, перевірені DR-сценарії'],
          ['Мультирегіональний Colo-хаб', 'Витримує втрату одного ЦОД для WAN/Cloud', '< 5 мс до метро-ЦОД', 'Помірна; відокремлює ISN і WAN-край від падіння ЦОД']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після ввімкнення Active/Active GSLB між DC-ALPHA та DC-BETA користувачі отримують помилки блокування БД і застарілі дані читання',
          causes: [
            'Бекенд-БД ERP є single-master (основна в `DC-ALPHA`, read-replica в `DC-BETA`), тоді як GSLB спрямовує транзакції запису на сервери застосунку в `DC-BETA`.',
            'Сервери застосунку в `DC-BETA` відкривають міжсайтові запити до БД через DCI, множачи затримку.'
          ],
          resolution: [
            'Узгодьте GSLB і маршрутизацію з топологією БД: закріпіть активний рівень запису за `DC-ALPHA` (`Active/Passive` на рівень) або розділіть тенантів по сайтах.',
            'Проведіть профілювання затримок перед переведенням будь-якого stateful-рівня в Active/Active.'
          ]
        },
        {
          symptom: 'Маршрути EVPN із DR-GAMMA (ASN 65300) доходять до ISN-RS-01, але не імпортуються в TENANT-SHARED на DC-ALPHA (ASN 65100)',
          causes: [
            'На `ISN-RS-01` (`ASN 65099`) відсутній `retain route-target all` або `rewrite-evpn-rt-asn`, тож NX-OS відкидає EVPN-маршрути з Auto-RT (`65300:50900` проти `65100:50900`).',
            'Або ручні значення `route-target` відрізняються у VRF `DC-ALPHA` та `DR-GAMMA`.'
          ],
          resolution: [
            'Додайте `retain route-target all` глобально під `address-family l2vpn evpn` та `rewrite-evpn-rt-asn` на eBGP-сусідах `ISN-RS-01/02` або стандартизуйте явні `route-target both 65099:50900`.',
            'Перевірте імпорт через `show bgp l2vpn evpn vrf TENANT-SHARED` на BGW `DC-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому принципова різниця між метро-топологією Active/Active і геовіддаленою топологією Primary-DR?',
          a: 'B1-B2: Active/Active обслуговує живий продакшен в обох сайтах одночасно, а Primary-DR тримає віддалений сайт у резерві для регіональних катастроф. Деталі Senior: EuroForge поєднує `DC-ALPHA` і `DC-BETA` (`0.6 ms` RTT по `DCI-CARRIER-A`) для метро-відмовостійкості Active/Active, тоді як `DR-GAMMA` (`420 km`, `7 ms` RTT) працює як Primary-DR з асинхронною реплікацією (`RPO 5–15 хв`). Active/Active вимагає `<= 2 ms` RTT і третього арбітра, а Primary-DR забезпечує чисту регіональну ізоляцію. Уточнення: Чому не зробити всі три сайти Active/Active? Затримка `7 ms` на `420 km` руйнує продуктивність синхронного ERP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому кластерний witness (арбітр кворуму) для Active/Active DC-ALPHA + DC-BETA ніколи не можна розміщувати всередині DC-ALPHA або DC-BETA?',
          a: 'B1-B2: Розміщення арбітра в одному з двох ЦОД викликає split-brain або повну зупинку при розриві DCI. Деталі Senior: Якщо `DC-ALPHA` і `DC-BETA` втрачають обидва канали `DCI-CARRIER-A/B`, кожен вважає партнера мертвим. Якби witness жив у `DC-ALPHA`, `DC-ALPHA` завжди мав би `2/3` голосів, навіть втративши звʼязок із заводами — провокуючи хибний вибір активного сайту або split-brain. Розміщення witness у `DR-GAMMA` (`site-id 300`) чи нейтральному Colo-хабі віддає кворум тому ЦОД, який зберіг звʼязок із WAN. Уточнення: Що буде, якщо `DR-GAMMA` втратить контакт з обома ЦОД? Кворум безпечно заморожує записи замість конфлікту.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому EuroForge розміщує ISN-RS-01 та ISN-RS-02 (ASN 65099) у нейтральних Colocation-центрах, а не всередині DC-ALPHA і DC-BETA?',
          a: 'B1-B2: Нейтральний Colocation зберігає рефлексію маршрутів і WAN-вихід живими, навіть якщо весь корпоративний ЦОД знеструмлено. Деталі Senior: Якби `ISN-RS-01` стояв у `DC-ALPHA`, а `ISN-RS-02` у `DC-BETA`, падіння `DC-ALPHA` лишило б `DC-BETA` та `DR-GAMMA` на єдиному сервері маршрутів. Нейтральні Colo-хаби також агрегують MPLS/SD-WAN/Cloud, виступаючи незалежним хребтом `ASN 65099` без заведення трафіку заводів крізь упалий ЦОД. Уточнення: Чи потрібні інтерфейси VXLAN NVE на `ISN-RS-01`? Ні — ISN маршрутизує лише IP-пакети андерлею (`BGW-VIP`) і рефлектує `l2vpn evpn`.',
          difficulty: 'Senior'
        },
        {
          q: 'Бізнес-підрозділ вимагає «Active/Active нульового RPO» для застарілої одноекземплярної БД Oracle ERP між DC-ALPHA і DC-BETA. Як закрити розрив між запитом бізнесу та технічною реальністю?',
          a: 'B1-B2: Сама лише мережа Active/Active не змусить одноекземплярну БД працювати у двох місцях одночасно — кластеризацію має підтримувати сама архітектура БД. Деталі Senior: Поясніть, що розтягування `L2VNI 10110` (`VLAN 110`) дає мобільність IP і швидкий рестарт/vMotion, **а не** мультимайстерну одночасність БД. Без RAC або кластерного спільного сховища (`<= 2 ms` по `DCI-CARRIER-A`) плюс witness у `DR-GAMMA` запуск двох інстансів знищить цілісність даних. Запропонуйте: (1) Active/Passive ERP у `DC-ALPHA` із синхронним дзеркалом та швидким перезапуском у `DC-BETA` (`RPO ~0`, `RTO ~2–5 хв`), або (2) інвестиції у кластерне ПЗ БД перед ввімкненням Active/Active GSLB. Уточнення: Як подати це керівництву? Як вибір між ризиком пошкодження даних і вартістю кластерних ліцензій.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування трисайтової EVPN-рефлексії та розміщення арбітра кворуму',
        objectives: [
          'Налаштувати `ISN-RS-01` (`ASN 65099`) для багато-ASN рефлексії EVPN із `retain route-target all` і `rewrite-evpn-rt-asn`.',
          'Перевірити детерміноване розміщення split-brain witness поза `DC-ALPHA` та `DC-BETA`.'
        ],
        steps: [
          'Перегляньте конфігурацію BGP EVPN на `ISN-RS-01` для `ASN 65100`, `65200` і `65300`, перевіривши `ebgp-multihop 5` та `update-source loopback0`.',
          'Зімітуйте ізольовану втрату обох `DCI-CARRIER-A` і `DCI-CARRIER-B` між `DC-ALPHA` та `DC-BETA` за збереження звʼязку з `DR-GAMMA`: визначте переможця кворуму.',
          'Підтвердьте в `show bgp l2vpn evpn summary`, що `DR-GAMMA` отримує префікси `TENANT-ERP` і `TENANT-SHARED` без петель data plane.'
        ]
      }
    },
    {
      title: 'Wybór topologii DCI: Active/Standby, Active/Active, Primary-DR oraz wieloregionalny Colocation',
      designBrief:
        'Dobierz i obroń modele operacyjne ośrodków EuroForge między Active/Active DC-ALPHA i DC-BETA, Primary-DR DR-GAMMA oraz węzłami Colocation w oparciu o cele RPO/RTO, synchronizację stanu aplikacji i zbieżność trasowania.',
      overview:
        'Sieć DCI jedynie odzwierciedla model operacyjny warstw obliczeniowych, pamięci masowych i baz danych działających ponad nią. Architekci wybierają spośród czterech makrotopologii: **Active/Standby** (jedno centrum produkcyjne i zimna/ciepła rezerwa), **Active/Active** (zarówno `DC-ALPHA`, jak i `DC-BETA` obsługują produkcję równocześnie), **Primary-DR** (`DR-GAMMA` `site-id 300` do zdalnego asynchronicznego odtwarzania) oraz **Multi-Regional Colocation** (neutralne węzły WAN/Cloud). Niedopasowanie sieci Active/Active do jednowęzłowej bazy danych powoduje split-brain zamiast wyższej dostępności.',
      keyConcepts: [
        {
          term: 'Active/Standby vs Primary-DR (DC-ALPHA -> DR-GAMMA)',
          detail: 'W trybie **Active/Standby** lub **Primary-DR** wszystkie zapisy produkcyjne trafiają do jednego ośrodka, a `DR-GAMMA` (`site-id 300`, `10.230.0.0/16`) odbiera asynchroniczne migawki (`RPO 5–15 min`). Trasowanie jest deterministyczne, co eliminuje blokady baz danych przez WAN i rozszczepienie stanu zapór.'
        },
        {
          term: 'Prawdziwe Active/Active (DC-ALPHA + DC-BETA)',
          detail: 'W modelu **Active/Active** oba ośrodki (`DC-ALPHA` `site-id 100` i `DC-BETA` `site-id 200`) przetwarzają ruch równolegle. Wymaga to **shardingu bez współdzielonego stanu** albo **klastra multi-master / synchronicznej macierzy** poniżej `< 2 ms` RTT (`0.6 ms` przez `DCI-CARRIER-A`).'
        },
        {
          term: 'Hybrydowa topologia trójośrodkowa (standard EuroForge)',
          detail: 'EuroForge łączy **Active/Active metro** (`DC-ALPHA` + `DC-BETA` na `52 km` DWDM przeciw lokalnym awariom zasilania/szaf) z **geoodległym Primary-DR** (`DR-GAMMA` oddalonym o `420 km` przez `DCI-CARRIER-B` IP/MPLS na wypadek powodzi czy blackoutów regionalnych).'
        },
        {
          term: 'Wieloregionalny hub Colocation (brzeg neutralny operatorsko)',
          detail: 'Węzły Colocation utrzymują `ISN-RS-01/02` (`ASN 65099`), koncentratory SD-WAN/MPLS i bezpośrednie łącza chmurowe w obiektach neutralnych, aby utrata jednego centrum danych przedsiębiorstwa nie odcięła zakładów od ocalałego ośrodka.'
        }
      ],
      architectureDetails: [
        {
          title: 'Trójośrodkowa topologia EuroForge: Active/Active + Geo-DR',
          detail:
            'Trójośrodkowa topologia operacyjna:\n```\n  +--------------------------- METRO REGION (0.6 ms RTT) ---------------------------+\n  |  DC-ALPHA (site-id 100, Active) <=== DCI-CARRIER-A/B ===> DC-BETA (site-id 200, Active) |\n  +---------------------------------------+-----------------------------------------+\n                                          |\n                              ISN-RS-01/02 (ASN 65099)\n                             [Carrier-Neutral Colo Edge]\n                                          |\n                                  (7 ms Async WAN)\n                                          v\n                           DR-GAMMA (site-id 300, Geo-DR Standby)\n```'
        },
        {
          title: 'Zasady rozmieszczania arbitra (Witness) przeciw Split-Brain',
          detail:
            'Każdy dwuośrodkowy klaster Active/Active (`DC-ALPHA` + `DC-BETA`) napotyka **remis kworum 50/50** przy równoczesnej awarii `DCI-CARRIER-A` i `DCI-CARRIER-B`. **Trzeci arbiter / witness** MUSI stać w niezależnej domenie awarii (`DR-GAMMA` lub hub Colo `ISN`), nigdy wewnątrz `DC-ALPHA` ani `DC-BETA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj architekturę klastrowania aplikacji (single-writer vs multi-master), lokalizację witness w `DR-GAMMA`/Colo oraz docelowe SLA `RPO`/`RTO` przed ogłoszeniem usługi jako Active/Active. Ryzyko operacyjne: włączenie Active/Active GSLB/BGP między `DC-ALPHA` i `DC-BETA` dla stanowej bazy ERP bez arbitra kworum wywołuje **split-brain zapisów** i uszkodzenie danych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: utrzymuj przygotowany tryb „Pin-to-Single-Site” (`DC-ALPHA` podstawowy, `DC-BETA` pasywny) poprzez gotowe polityki `route-map` (`MED`/`AS-path prepend`) i testy DNS. W razie błędów opóźnień lub stanu zapór w Active/Active uruchom przełączenie na `DC-ALPHA`, przywracając deterministyczne Active/Standby poniżej 60 sekund bez zrywania aktywnych sesji `TENANT-ERP`.'
        }
      ],
      cliTitles: [
        'ISN-RS-01 Route-Server: refleksja Multi-Site EVPN w trójośrodkowej sieci EuroForge (NX-OS 10.4(x)) (Simulated evidence)',
        'Weryfikacja trójośrodkowego sąsiedztwa EVPN i separacji Site-ID na ISN-RS-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` na `ISN-RS-01` (`ASN 65099`) wyświetla zestawione sesje `eBGP-multihop` do `site-id 100` (`DC-ALPHA`), `site-id 200` (`DC-BETA`) i `site-id 300` (`DR-GAMMA`), a `rewrite-evpn-rt-asn` płynnie tłumaczy Auto-RT między różnymi ASN.',
      comparisonTable: {
        title: 'Macierz wyboru topologii DCI',
        headers: ['Model topologii', 'Profil RPO / RTO', 'Wymaganie opóźnienia', 'Złożoność operacyjna i ryzyko Split-Brain'],
        rows: [
          ['Active/Standby (jedna produkcja)', 'RPO 5–60 min / RTO 15–60 min', 'Elastyczne (5–50+ ms)', 'Niska złożoność; zerowe ryzyko Active/Active split-brain'],
          ['Metro Active/Active (DC-ALPHA + DC-BETA)', 'RPO ~0 / RTO sekundy–minuty', '<= 2 ms RTT ściśle wymagane', 'Wysoka; wymaga zewnętrznego witness (DR-GAMMA) + symetrii zapór'],
          ['Primary-DR (asynchroniczny geo-ośrodek)', 'RPO 1–15 min / RTO 10–30 min', '5–30 ms (strojenie BDP)', 'Umiarkowana; deterministyczne trasowanie, przetestowane procedury DR'],
          ['Wieloregionalny hub Colo', 'Odporność na utratę jednego DC dla WAN/Cloud', '< 5 ms do DC metro', 'Umiarkowana; oddziela ISN i brzeg WAN od awarii DC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po włączeniu Active/Active GSLB między DC-ALPHA a DC-BETA użytkownicy zgłaszają błędy blokad baz danych i nieaktualne odczyty',
          causes: [
            'Baza ERP działa jako single-master (główna w `DC-ALPHA`, replika tylko do odczytu w `DC-BETA`), a GSLB kieruje zapisy do serwerów aplikacji w `DC-BETA`.',
            'Warstwa aplikacji w `DC-BETA` otwiera zapytania do bazy przez DCI, mnożąc opóźnienia transakcji.'
          ],
          resolution: [
            'Dostosuj GSLB i trasowanie do topologii bazy: przypnij aktywne zapisy do `DC-ALPHA` (`Active/Passive` per warstwa) lub podziel dzierżawców między ośrodki.',
            'Przeprowadź profilowanie opóźnień przed przeniesieniem jakiejkolwiek warstwy stanowej do Active/Active.'
          ]
        },
        {
          symptom: 'Trasy EVPN z DR-GAMMA (ASN 65300) docierają do ISN-RS-01, ale nie importują się do TENANT-SHARED w DC-ALPHA (ASN 65100)',
          causes: [
            'Na `ISN-RS-01` (`ASN 65099`) brakuje `retain route-target all` lub `rewrite-evpn-rt-asn`, więc NX-OS odrzuca trasy EVPN o niezgodnych Auto-RT (`65300:50900` vs `65100:50900`).',
            'Lub ręczne wartości `route-target` różnią się w VRF `DC-ALPHA` i `DR-GAMMA`.'
          ],
          resolution: [
            'Włącz globalnie `retain route-target all` pod `address-family l2vpn evpn` oraz `rewrite-evpn-rt-asn` dla sąsiadów eBGP na `ISN-RS-01/02` albo ujednolić jawne `route-target both 65099:50900`.',
            'Sprawdź import przez `show bgp l2vpn evpn vrf TENANT-SHARED` na BGW `DC-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest zasadnicza różnica między metropolitalną topologią Active/Active a geoodległą topologią Primary-DR?',
          a: 'B1-B2: Active/Active obsługuje żywy ruch produkcyjny w obu ośrodkach równocześnie, podczas gdy Primary-DR utrzymuje zdalny ośrodek w rezerwie na katastrofy regionalne. Szczegóły Senior: EuroForge łączy `DC-ALPHA` i `DC-BETA` (`0.6 ms` RTT przez `DCI-CARRIER-A`) dla odporności metro Active/Active, a `DR-GAMMA` (`420 km`, `7 ms` RTT) działa jako Primary-DR z replikacją asynchroniczną (`RPO 5–15 min`). Active/Active wymaga `<= 2 ms` RTT i trzeciego arbitra, natomiast Primary-DR zapewnia czystą izolację regionalną. Dopytanie: Dlaczego nie zrobić wszystkich trzech ośrodków Active/Active? Opóźnienie `7 ms` na `420 km` niszczy wydajność synchronicznych zapisów ERP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego arbiter kworum (witness) dla klastra Active/Active DC-ALPHA + DC-BETA nigdy nie może znajdować się wewnątrz DC-ALPHA ani DC-BETA?',
          a: 'B1-B2: Umieszczenie arbitra w jednym z dwóch centrów danych powoduje split-brain lub pełny przestój przy zerwaniu łączy DCI. Szczegóły Senior: Gdy `DC-ALPHA` i `DC-BETA` stracą jednocześnie `DCI-CARRIER-A/B`, każdy ośrodek widzi drugi jako martwy. Gdyby witness stał w `DC-ALPHA`, `DC-ALPHA` zawsze miałoby `2/3` głosów nawet po odcięciu od zakładów produkcyjnych, wymuszając błędny failover lub split-brain. Umieszczenie arbitra w `DR-GAMMA` (`site-id 300`) lub neutralnym hubie Colo oddaje kworum stronie zachowującej łączność z WAN. Dopytanie: Co jeśli `DR-GAMMA` straci kontakt z oboma DC naraz? Kworum bezpiecznie blokuje zapisy zamiast dopuszczać sprzeczne transakcje.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego EuroForge umieszcza serwery tras ISN-RS-01 i ISN-RS-02 (ASN 65099) w neutralnych obiektach Colocation zamiast wewnątrz DC-ALPHA i DC-BETA?',
          a: 'B1-B2: Neutralna kolokacja utrzymuje refleksję tras i wyjście WAN przy życiu nawet po całkowitym wyłączeniu jednego centrum danych firmy. Szczegóły Senior: Gdyby `ISN-RS-01` stał w `DC-ALPHA`, a `ISN-RS-02` w `DC-BETA`, awaria `DC-ALPHA` zostawiłaby `DC-BETA` i `DR-GAMMA` na jednym serwerze tras. Obiekty Colocation skupiają też łącza MPLS/SD-WAN/Cloud, tworząc niezależny kręgosłup `ASN 65099` bez przeplatania ruchu zakładów przez awaryjne DC. Dopytanie: Czy `ISN-RS-01` potrzebuje interfejsów VXLAN NVE? Nie — router ISN przekazuje tylko pakiety IP underlay (`BGW-VIP`) i odbija trasy `l2vpn evpn`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dział biznesowy żąda „Active/Active z zerowym RPO” dla starszej jednowęzłowej bazy Oracle ERP między DC-ALPHA i DC-BETA. Jak rozwiązać rozbieżność między wymogiem biznesowym a realiami technicznymi?',
          a: 'B1-B2: Sama sieć Active/Active nie uruchomi jednowęzłowej bazy w dwóch miejscach naraz — klastrowanie musi zapewniać sama architektura bazy danych. Szczegóły Senior: Wyjaśnij, że rozciągnięcie `L2VNI 10110` (`VLAN 110`) daje mobilność IP i szybki restart/vMotion, **a nie** wielowęzłową równoległość bazy. Bez RAC/współdzielonej macierzy (`<= 2 ms` przez `DCI-CARRIER-A`) i arbitra w `DR-GAMMA` uruchomienie dwóch instancji zniszczy spójność danych. Zaproponuj dwie opcje: (1) Active/Passive ERP w `DC-ALPHA` z synchronicznym lustrem i szybkim startem w `DC-BETA` (`RPO ~0`, `RTO ~2–5 min`) albo (2) inwestycję w licencjonowany klaster bazy przed włączeniem Active/Active GSLB. Dopytanie: Jak przedstawić to zarządowi? Jako wybór między integralnością danych a kosztem licencji klastrowych, a nie ograniczenie sieci.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie trójośrodkowej refleksji EVPN i rozmieszczenia arbitra kworum',
        objectives: [
          'Skonfigurować `ISN-RS-01` (`ASN 65099`) do wielo-ASN refleksji EVPN z `retain route-target all` i `rewrite-evpn-rt-asn`.',
          'Zweryfikować deterministyczne umiejscowienie witness poza `DC-ALPHA` i `DC-BETA`.'
        ],
        steps: [
          'Przejrzyj konfigurację BGP EVPN na `ISN-RS-01` dla `ASN 65100`, `65200` i `65300`, zwracając uwagę na `ebgp-multihop 5` oraz `update-source loopback0`.',
          'Zasymuluj izolowaną utratę obu łączy `DCI-CARRIER-A` i `DCI-CARRIER-B` między `DC-ALPHA` a `DC-BETA` przy zachowaniu łączności z `DR-GAMMA`: wskaż zwycięzcę kworum.',
          'Potwierdź przez `show bgp l2vpn evpn summary`, że `DR-GAMMA` otrzymuje prefiksy `TENANT-ERP` i `TENANT-SHARED` bez pętli data plane.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. ms5d2c-dci-mfg-site-to-dc
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-mfg-site-to-dc',
    {
      title: 'Архітектура підключення промислових майданчиків до ЦОД та звʼязність ERP/WMS',
      designBrief:
        'Підключіть виробничі цехи ЧПУ/PLC та автоматизовані склади EuroForge до DC-ALPHA, DC-BETA і DR-GAMMA з детермінованим входом WAN, розділенням VRF за моделлю Пердью (TENANT-ERP проти TENANT-OT-WMS) та локальним виживанням.',
      overview:
        'У **EuroForge Precision Manufacturing GmbH** збій DCI або повільне перемикання майданчика до ЦОД одразу зупиняє лінії ЧПУ, складські шатли AGV та сканери ERP. Заводи підключаються подвійними каналами WAN (MPLS + SD-WAN) до Border Leaf у **DC-ALPHA** та **DC-BETA**, потрапляючи в ізольовані VRF: **TENANT-ERP** (`L3VNI 50100`), **TENANT-OT-WMS** (`L3VNI 50200`, нерозтягнутий) і **TENANT-SHARED** (`L3VNI 50900`, AD, DNS, NTP і jump-хости). Відокремлення входу заводів на Border Leaf від BGW DCI не дає флапам заводських WAN розхитувати між-ЦОД тунелі VXLAN.',
      keyConcepts: [
        {
          term: 'Сегментація за моделлю Пердью крізь WAN та EVPN VRF',
          detail: 'Промислові системи керування (Рівні 0–3 Пердью) ніколи не повинні ділити L2-домен або спільний VRF із корпоративним ERP. Заводські фаєрволи термінують локальні OT-зони й встановлюють окремі підінтерфейси eBGP/VRF-Lite у `TENANT-OT-WMS` (`L3VNI 50200`) та `TENANT-ERP` (`L3VNI 50100`), спрямовуючи міжзональний обмін крізь фаєрволи `TENANT-SHARED` (`L3VNI 50900`).'
        },
        {
          term: 'Розмежування ролей Border Leaf (WAN заводів) і BGW (міжсайтовий DCI)',
          detail: 'Маршрутизатори SD-WAN/MPLS заводів піряться з **Border Leaf** (`North-South`), а **не** з лінками **BGW** (`East-West DCI`). Коли канал заводу флапає або Border Leaf `DC-ALPHA` виводиться на обслуговування, трафік чисто переходить на Border Leaf `DC-BETA`.'
        },
        {
          term: 'Локальне виживання на краю заводу (Buffer-and-Forward MES/WMS)',
          detail: 'Жоден WAN чи DCI не виключає 100% зовнішніх обривів. На заводах EuroForge розгортаються локальні вузли **Edge MES/WMS**, здатні буферизувати `4–8 годин` сканувань штрих-кодів і програм ЧПУ локально під час повного зникнення WAN із подальшою синхронізацією в `DC-ALPHA`/`DC-BETA`.'
        },
        {
          term: 'Детермінована привʼязка основного ЦОД і швидке перемикання BFD',
          detail: 'Кожен завод має пріоритетний BGP `Local-Preference` / `MED` до найближчого ЦОД (`DC-ALPHA` для Заводів 1–4, `DC-BETA` для Заводів 5–8) із **BFD** (`100 мс x 3`), щоб субсекундне перемикання вкладалось у таймаути сканерів WMS (`~2–3 с`) без обриву сесій.'
        }
      ],
      architectureDetails: [
        {
          title: 'Інтеграція WAN заводів EuroForge із Border Leaf та DCI',
          detail:
            'Потік Plant WAN -> Border Leaf -> VRF -> BGW DCI:\n```\n  [Plant-1 OT/WMS FW] --(VRF OT-WMS)--> [DC-ALPHA Border Leaf] --L3VNI 50200--> [WMS App]\n         |                                                                          |\n         +---(Backup MPLS/SD-WAN)-----> [DC-BETA Border Leaf] ===(DCI-A/B if needed)===\n\n  [Plant-1 ERP Edge]  --(VRF ERP)-----> [DC-ALPHA Border Leaf] --L3VNI 50100--> [ERP VLAN 110]\n  *Жодного прямого route leaking OT-у-ERP усередині фабрики; між-VRF іде крізь NGFW.*\n```'
        },
        {
          title: 'Запобігання тромбонінгу заводського WAN через DCI-CARRIER-A/B',
          detail:
            'Якщо бекенд ERP для Заводу-1 працює в `DC-ALPHA` (`VLAN 110`), однаковий анонс `10.100.110.0/24` із Border Leaf обох ЦОД змусить трафік заходити в `DC-BETA` і перетинати `DCI-CARRIER-A`. Зважені BGP MED (або хост-маршрути `/32` EVPN) спрямовують Завод-1 прямо в `DC-ALPHA`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: підтвердьте сувору ізоляцію VRF `TENANT-OT-WMS` (`L3VNI 50200`) і `TENANT-ERP` (`L3VNI 50100`) на краю заводів і Border Leaf та локальну доступність DNS/NTP у `TENANT-SHARED` (`L3VNI 50900`). Операційний ризик: витік маршрутів `TENANT-OT-WMS` у `TENANT-ERP` на Border Leaf в обхід stateful-фаєрвола відкриває заводські PLC для корпоративних програм-вимагачів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зберігайте `checkpoint pre-plant-wan-cutover` на Border Leaf `DC-ALPHA` та `DC-BETA` до зміни політик MED/Local-Pref або підінтерфейсів VRF-Lite. Якщо завод повідомляє про паузи сканерів WMS, відкличте новий анонс `DC-BETA` чи поверніть `route-map RM-PLANT-WAN-IN` для миттєвого (< 5 с) повернення на `DC-ALPHA`.'
        }
      ],
      cliTitles: [
        'VRF-Lite eBGP на Border Leaf для TENANT-ERP і TENANT-OT-WMS (NX-OS 10.4(x)) (Simulated evidence)',
        'Перевірка пірингу BGP заводів по VRF, стану BFD та ізоляції маршрутів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast summary vrf TENANT-ERP` та `vrf TENANT-OT-WMS` показують ізольовані сесії eBGP до `ASN 65401` з активним `BFD`, підтверджуючи відсутність змішування маршрутів OT-WMS і корпоративного ERP.',
      comparisonTable: {
        title: 'Матриця ізоляції промислових VRF та політики DCI в EuroForge',
        headers: ['Тенант VRF', 'L3VNI / L2VNI', 'Міжсайтовий режим DCI', 'Політика WAN заводів та безпеки'],
        rows: [
          ['TENANT-ERP', 'L3VNI 50100 / L2VNI 10110 (VLAN 110)', 'EVPN Multi-Site L2 + L3 Type-5', 'Окремий VRF-Lite підінтерфейс; stateful-фаєрвол між ERP та OT'],
          ['TENANT-OT-WMS', 'L3VNI 50200 / лише локальний L2', 'Лише маршрутизований L3 EVPN Type-5', 'Нерозтягнуті підмережі; локальний кеш Edge MES/WMS на заводі'],
          ['TENANT-SHARED', 'L3VNI 50900 / лише локальний L2', 'L3 EVPN Type-5 + фаєрвол', 'Розміщує DNS/AD/NTP і jump-хости OT із MFA-перевіркою']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ручні сканери WMS на складі Заводу-2 зависають на 45 секунд під час перезавантаження Border Leaf-1 у DC-ALPHA',
          causes: [
            'WAN BGP-сусід Заводу-2 покладається на стандартні таймери `60s/180s` замість `BFD` (`100 мс x 3`), затримуючи перехід на `Border Leaf-2` / `DC-BETA`.',
            'Таймаути TCP на сканерах спливають швидше за збіжність BGP.'
          ],
          resolution: [
            'Увімкніть `bfd` на обох заводських WAN eBGP сесіях (`100 ms`, multiplier `3` -> `300 ms` детекція) та використовуйте `bgp graceful-shutdown` перед обслуговуванням Border Leaf.',
            'Перевірте субсекундне перемикання в лабораторії до планового вікна.'
          ]
        },
        {
          symptom: 'Інженери OT Заводу-1 не можуть підʼєднатися до jump-хоста в TENANT-SHARED (L3VNI 50900) після перенесення сервера WMS до DC-BETA',
          causes: [
            'Правило фаєрвола або prefix-list між `TENANT-OT-WMS` (`L3VNI 50200`) і `TENANT-SHARED` (`L3VNI 50900`) дозволяє лише підмережу `DC-ALPHA` `10.100.210.0/24` без `DC-BETA` `10.200.220.0/24`.',
            'Оскільки `TENANT-OT-WMS` не розтягується, перенесений сервер отримав нову IP-адресу з `10.200.220.0/24`.'
          ],
          resolution: [
            'Оновіть правила фаєрвола `TENANT-SHARED` і маршрутні карти спільних сервісів, додавши `10.200.220.0/24` (`DC-BETA`).',
            'Перевірте зворотну досяжність у `show ip route vrf TENANT-SHARED` на Border Leaf обох ЦОД.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому EuroForge розділяє Border Leaf для WAN заводів і Multi-Site Border Gateways (BGW) для міжсайтового DCI?',
          a: 'B1-B2: Розведення заводського WAN на Border Leaf, а між-ЦОД DCI на BGW не дає збоям WAN розхитувати тунелі VXLAN Multi-Site. Деталі Senior: Border Leaf термінують зовнішній VRF-Lite/eBGP із заводами та фаєрволами (`North-South`), тоді як BGW обслуговують `loopback100` VIP і `DCI-CARRIER-A`/`B` (`East-West DCI`). Це ізолює флапи SD-WAN/MPLS, виключає асиметричне петлювання через фаєрволи на BGW і дає змогу оновлювати NX-OS незалежно. Уточнення: Чи можна суміщати ролі в малому сайті? Так («Border-Gateway-Leaf»), але великі виробничі ЦОД EuroForge тримають їх окремо.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як сегментація за моделлю Пердью визначає, чи варто розтягувати VLAN у TENANT-OT-WMS між DC-ALPHA та DC-BETA?',
          a: 'B1-B2: Мережі OT і WMS мають лишатися ізольованими на кожному сайті, щоб збій чи вірус у цеху не поширився між дата-центрами. Деталі Senior: `TENANT-OT-WMS` (`L3VNI 50200`) тримає нерозтягнуті L3-підмережі (`10.100.210.0/24` у `DC-ALPHA`, `10.200.220.0/24` у `DC-BETA`). Відсутність L2-розтягування зупиняє цехові широкомовні протоколи перед `DCI-CARRIER-A/B`, примушує міжзоновий обмін іти через фаєрволи `TENANT-SHARED` та ізолює домени відмови. Уточнення: Як сканери WMS переходять при падінні `DC-ALPHA`? Через DNS/GSLB на VIP `10.200.220.x` у `DC-BETA`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як запобігти ситуації, коли трафік заводу до TENANT-ERP VLAN 110 (розміщеного в DC-ALPHA) заходить у WAN-маршрутизатори DC-BETA та петляє через DCI-CARRIER-A?',
          a: 'B1-B2: Керуйте метриками BGP заводу на користь DC-ALPHA, де активний сервер ERP, або анонсуйте точніші хост-маршрути, якщо WAN це дозволяє. Деталі Senior: Якщо обидва Border Leaf однаково анонсують `10.100.110.0/24`, ближчий до `DC-BETA` завод заходить через `DC-BETA` і перетинає `DCI-CARRIER-A`. Пріоритетні `MED`/`Local-Pref` із `DC-ALPHA` (або `/32` EVPN хост-маршрути з боку активного розміщення ВМ) спрямовують потік прямо в `DC-ALPHA`. Уточнення: Який ризик експорту `/32` у WAN MPLS? Перевищення ліміту `maximum-prefix` PE; завжди обмежуйте чи сумаризуйте експорт.',
          difficulty: 'Senior'
        },
        {
          q: 'Керівництво виробництва скаржиться, що 15-хвилинний обрив WAN/DCI зупинив відстеження палет ЧПУ на цілій зміні. Захистіть спільне рішення мережі та застосунку.',
          a: 'B1-B2: Мережа скорочує простої через подвійних операторів і BFD, але лише локальна буферизація на заводі втримує лінії ЧПУ під час повного відрізання WAN. Деталі Senior: Навіть MPLS + SD-WAN + `DCI-CARRIER-A/B` безсилі, якщо місцеві дорожні роботи перерізали обидва вводи біля воріт заводу. Захистіть дворівневий проєкт: (1) субсекундний `BFD` (`100 мс x 3`) + дубльовані Border Leaf прибирають паузи під час одиничних відмов, а (2) локальний вузол **Edge MES/WMS** буферизує 4–8 годин рецептів ЧПУ та сканувань палет із подальшою синхронізацією у `TENANT-OT-WMS` (`L3VNI 50200`). Уточнення: Що захистить DCI під час відновлення? QoS шейпінг доганяючої синхронізації, щоб не перевантажити живі транзакції ERP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Багато-VRF WAN-вхід виробництва та перевірка субсекундного BFD',
        objectives: [
          'Налаштувати ізольовані VRF-Lite підінтерфейси (`TENANT-ERP` та `TENANT-OT-WMS`) на Border Leaf Nexus 9000.',
          'Перевірити час перемикання BFD і відсутність витоку маршрутів між OT-WMS і ERP.'
        ],
        steps: [
          'Перегляньте підінтерфейси `Ethernet1/45.101` (`TENANT-ERP`) і `Ethernet1/45.202` (`TENANT-OT-WMS`) та окремі секції `vrf` у BGP.',
          'Переконайтеся, що `show ip route vrf TENANT-OT-WMS` не містить прямих маршрутів `10.100.110.0/24` (`TENANT-ERP`) в обхід фаєрвола.',
          'Зімітуйте `shutdown` основного WAN-порту Border Leaf під час пінгу `TENANT-OT-WMS` із заводу та підтвердьте перемикання BFD < 1 с.'
        ]
      }
    },
    {
      title: 'Architektura łączności przemysłowych zakładów z DC oraz połączenia ERP/WMS',
      designBrief:
        'Połącz zakłady produkcyjne CNC/PLC i zautomatyzowane magazyny EuroForge z DC-ALPHA, DC-BETA i DR-GAMMA, stosując deterministyczny brzeg WAN, separację VRF wg modelu Purdue (TENANT-ERP vs TENANT-OT-WMS) i lokalne przetrwanie.',
      overview:
        'W **EuroForge Precision Manufacturing GmbH** awaria DCI lub powolne przełączenie zakład–DC natychmiast zatrzymuje linie CNC, wózki AGV i skanery ERP. Zakłady łączą się podwójnymi łączami WAN (MPLS + SD-WAN) z przełącznikami Border Leaf w **DC-ALPHA** i **DC-BETA**, trafiając do ściśle izolowanych VRF: **TENANT-ERP** (`L3VNI 50100`), **TENANT-OT-WMS** (`L3VNI 50200`, nierozciągany) i **TENANT-SHARED** (`L3VNI 50900`, AD, DNS, NTP, hosty przesiadkowe). Oddzielenie brzegu WAN zakładów na Border Leaf od BGW DCI chroni tunele VXLAN między DC przed niestabilnością sieci WAN.',
      keyConcepts: [
        {
          term: 'Segmentacja wg modelu Purdue przez WAN i VRF EVPN',
          detail: 'Systemy sterowania przemysłowego (poziomy 0–3 Purdue) nie mogą nigdy współdzielić domeny rozgłoszeniowej L2 ani wspólnego VRF z korporacyjnym ERP. Zapory zakładowe zamykają lokalne strefy OT i zestawiają oddzielne podinterfejsy eBGP/VRF-Lite do `TENANT-OT-WMS` (`L3VNI 50200`) oraz `TENANT-ERP` (`L3VNI 50100`), wymuszając inspekcję międzystrefową przez zapory `TENANT-SHARED` (`L3VNI 50900`).'
        },
        {
          term: 'Separacja ról Border Leaf (WAN zakładów) i BGW (DCI między ośrodkami)',
          detail: 'Routery SD-WAN/MPLS zakładów zestawiają sesje z **Border Leaf** (`North-South`), a **nie** bezpośrednio z łączami **BGW** (`East-West DCI`). Gdy łącze zakładu drga lub Border Leaf `DC-ALPHA` jest serwisowany, ruch przełącza się czysto na Border Leaf `DC-BETA`.'
        },
        {
          term: 'Lokalna przeżywalność na brzegu zakładu (buforujący MES/WMS)',
          detail: 'Żaden projekt WAN ani DCI nie eliminuje 100% zewnętrznych przerwań kabli. Zakłady EuroForge utrzymują lokalne węzły **Edge MES/WMS**, które buforują `4–8 godzin` skanów kodów kreskowych i programów CNC podczas pełnego odcięcia WAN, synchronizując dane po powrocie łączności z `DC-ALPHA`/`DC-BETA`.'
        },
        {
          term: 'Deterministyczna preferencja ośrodka głównego i szybki BFD',
          detail: 'Każdy zakład ma przypisaną asymetryczną preferencję BGP `Local-Preference` / `MED` do najbliższego DC (`DC-ALPHA` dla Zakładów 1–4, `DC-BETA` dla Zakładów 5–8) wraz z **BFD** (`100 ms x 3`), dzięki czemu subsekundowe przełączenie mieści się w limitach sesji skanerów WMS (`~2–3 s`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Integracja WAN zakładów EuroForge z Border Leaf i DCI',
          detail:
            'Przepływ Plant WAN -> Border Leaf -> VRF -> BGW DCI:\n```\n  [Plant-1 OT/WMS FW] --(VRF OT-WMS)--> [DC-ALPHA Border Leaf] --L3VNI 50200--> [WMS App]\n         |                                                                          |\n         +---(Backup MPLS/SD-WAN)-----> [DC-BETA Border Leaf] ===(DCI-A/B if needed)===\n\n  [Plant-1 ERP Edge]  --(VRF ERP)-----> [DC-ALPHA Border Leaf] --L3VNI 50100--> [ERP VLAN 110]\n  *Zero bezpośredniego wycieku tras OT-do-ERP wewnątrz fabryki; ruch między-VRF idzie przez NGFW.*\n```'
        },
        {
          title: 'Zapobieganie tromboningowi WAN zakładów przez DCI-CARRIER-A/B',
          detail:
            'Jeśli backend ERP dla Zakładu-1 działa w `DC-ALPHA` (`VLAN 110`), rozgłaszanie `10.100.110.0/24` z równą metryką z obu Border Leaf kieruje ruch przez `DC-BETA` i `DCI-CARRIER-A`. Ważone BGP MED (lub trasy hostów `/32` EVPN) wprowadzają Zakład-1 bezpośrednio do `DC-ALPHA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź ścisłą izolację VRF `TENANT-OT-WMS` (`L3VNI 50200`) i `TENANT-ERP` (`L3VNI 50100`) na brzegu zakładów oraz Border Leaf i lokalną osiągalność DNS/NTP w `TENANT-SHARED` (`L3VNI 50900`). Ryzyko operacyjne: wyciek tras `TENANT-OT-WMS` do `TENANT-ERP` na Border Leaf z pominięciem zapory stanowej wystawia fabryczne sterowniki PLC na ransomware z sieci korporacyjnej.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: utrzymuj `checkpoint pre-plant-wan-cutover` na Border Leaf `DC-ALPHA` i `DC-BETA` przed modyfikacją polityk MED/Local-Pref lub podinterfejsów VRF-Lite. Jeśli zakład zgłosi przestoje skanerów WMS podczas przełączenia, wycofaj nowe rozgłoszenie `DC-BETA` lub przywróć `route-map RM-PLANT-WAN-IN`, kierując wejście z powrotem do `DC-ALPHA` w < 5 sekund.'
        }
      ],
      cliTitles: [
        'Sąsiedztwo VRF-Lite eBGP na Border Leaf dla TENANT-ERP i TENANT-OT-WMS (NX-OS 10.4(x)) (Simulated evidence)',
        'Weryfikacja sesji BGP zakładów w VRF, stanu BFD i izolacji tras na Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast summary vrf TENANT-ERP` oraz `vrf TENANT-OT-WMS` pokazują odizolowane sesje eBGP z `ASN 65401` i aktywnym `BFD`, potwierdzając brak mieszania tras OT-WMS oraz korporacyjnego ERP.',
      comparisonTable: {
        title: 'Macierz izolacji przemysłowych VRF i polityki DCI w EuroForge',
        headers: ['Dzierżawca VRF', 'L3VNI / L2VNI', 'Tryb DCI między ośrodkami', 'Polityka WAN zakładów i bezpieczeństwa'],
        rows: [
          ['TENANT-ERP', 'L3VNI 50100 / L2VNI 10110 (VLAN 110)', 'EVPN Multi-Site L2 + L3 Type-5', 'Osobny podinterfejs VRF-Lite; zapora stanowa między ERP i OT'],
          ['TENANT-OT-WMS', 'L3VNI 50200 / tylko lokalne L2', 'Wyłącznie trasowany L3 EVPN Type-5', 'Nierozciągane podsieci; lokalny bufor Edge MES/WMS w zakładzie'],
          ['TENANT-SHARED', 'L3VNI 50900 / tylko lokalne L2', 'L3 EVPN Type-5 + zapora', 'Utrzymuje DNS/AD/NTP i hosty przesiadkowe OT z inspekcją MFA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przenośne skanery WMS w magazynie Zakładu-2 zawieszają się na 45 sekund podczas restartu Border Leaf-1 w DC-ALPHA',
          causes: [
            'Sąsiad BGP WAN Zakładu-2 polega na domyślnych timerach `60s/180s` zamiast `BFD` (`100 ms x 3`), opóźniając przełączenie na `Border Leaf-2` / `DC-BETA`.',
            'Limity sesji TCP skanerów wygasają przed konwergencją BGP.'
          ],
          resolution: [
            'Włącz `bfd` na obu sesjach WAN eBGP (`100 ms`, mnożnik `3` -> `300 ms` detekcji) oraz `bgp graceful-shutdown` przed pracami na Border Leaf.',
            'Przetestuj subsekundowe przełączenie w laboratorium przed oknem serwisowym.'
          ]
        },
        {
          symptom: 'Inżynierowie OT Zakładu-1 nie mogą połączyć się z hostem przesiadkowym w TENANT-SHARED (L3VNI 50900) po przeniesieniu serwera WMS do DC-BETA',
          causes: [
            'Reguła zapory lub lista prefiksów między `TENANT-OT-WMS` (`L3VNI 50200`) a `TENANT-SHARED` (`L3VNI 50900`) dopuszcza tylko podsieć `DC-ALPHA` `10.100.210.0/24` bez `DC-BETA` `10.200.220.0/24`.',
            'Ponieważ `TENANT-OT-WMS` nie jest rozciągany, przeniesiony serwer dostał nowy adres IP z `10.200.220.0/24`.'
          ],
          resolution: [
            'Zaktualizuj reguły zapory `TENANT-SHARED` oraz mapy tras usług wspólnych o blok `10.200.220.0/24` (`DC-BETA`).',
            'Zweryfikuj widoczność trasy powrotnej w `show ip route vrf TENANT-SHARED` na Border Leaf obu DC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego EuroForge rozdziela Border Leaf dla sieci WAN zakładów od Multi-Site Border Gateways (BGW) dla DCI między centrami danych?',
          a: 'B1-B2: Umieszczenie brzegu WAN zakładów na Border Leaf, a DCI między DC na BGW izoluje tunele VXLAN Multi-Site od wahań sieci WAN. Szczegóły Senior: Border Leaf kończą zewnętrzne sesje VRF-Lite/eBGP z zakładami i zaporami (`North-South`), natomiast BGW obsługują adresy `loopback100` VIP i `DCI-CARRIER-A`/`B` (`East-West DCI`). Rozdział izoluje niestabilność SD-WAN/MPLS, zapobiega asymetrycznym pętlom na zaporach i umożliwia niezależne aktualizacje NX-OS. Dopytanie: Czy w mniejszym ośrodku można połączyć te role? Tak („Border-Gateway-Leaf”), lecz duże centra produkcyjne EuroForge utrzymują rozdział.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak segmentacja wg modelu Purdue rozstrzyga, czy należy rozciągać sieci VLAN w TENANT-OT-WMS między DC-ALPHA a DC-BETA?',
          a: 'B1-B2: Sieci OT i WMS muszą pozostawać odizolowane w ramach ośrodka, aby usterka na hali lub robak nie przeniosły się między centrami danych. Szczegóły Senior: `TENANT-OT-WMS` (`L3VNI 50200`) wymusza nierozciągane podsieci L3 (`10.100.210.0/24` w `DC-ALPHA`, `10.200.220.0/24` w `DC-BETA`). Brak rozciągania L2 zatrzymuje gadatliwe protokoły halowe przed `DCI-CARRIER-A/B`, kieruje wymianę międzystrefową przez zapory `TENANT-SHARED` i izoluje domeny awarii. Dopytanie: Jak przełączają się skanery WMS po awarii `DC-ALPHA`? Przez DNS/GSLB na VIP `10.200.220.x` w `DC-BETA`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak zapobiec wchodzeniu ruchu zakładu do TENANT-ERP VLAN 110 (utrzymywanego w DC-ALPHA) przez routery WAN w DC-BETA i zawracaniu przez DCI-CARRIER-A?',
          a: 'B1-B2: Kieruj metrykami BGP zakładu w stronę DC-ALPHA z aktywnym serwerem ERP lub rozgłaszaj trasy hostów, jeśli WAN na to pozwala. Szczegóły Senior: Jeśli oba Border Leaf rozgłaszają `10.100.110.0/24` z równym kosztem, zakład bliższy `DC-BETA` wchodzi przez `DC-BETA` i przechodzi `DCI-CARRIER-A`. Ustawienie lepszych `MED`/`Local-Pref` na `DC-ALPHA` (lub rozgłoszenie tras `/32` EVPN z miejsca pracy VM) kieruje ruch bezpośrednio do `DC-ALPHA`. Dopytanie: Jakie ryzyko niesie eksport tras `/32` do sieci MPLS? Wyczerpanie limitu `maximum-prefix` PE operatora; zawsze ograniczaj lub sumaryzuj eksport.',
          difficulty: 'Senior'
        },
        {
          q: 'Kierownictwo produkcji skarży się, że 15-minutowa przerwa WAN/DCI zatrzymała śledzenie palet CNC na całej zmianie. Obroń wspólne rozwiązanie sieciowo-aplikacyjne.',
          a: 'B1-B2: Sieć skraca przerwy dzięki dwóm operatorom i BFD, lecz tylko lokalne buforowanie w zakładzie utrzymuje linie CNC podczas całkowitego odcięcia WAN. Szczegóły Senior: Nawet MPLS + SD-WAN + `DCI-CARRIER-A/B` nie obronią przed koparką przecinającą oba przyłącza pod bramą fabryki. Zaproponuj projekt dwuwarstwowy: (1) subsekundowy `BFD` (`100 ms x 3`) + podwójne Border Leaf eliminują przestoje pojedynczych łączy i prac serwisowych, zaś (2) lokalny węzeł **Edge MES/WMS** buforuje 4–8 godzin receptur CNC i skanów palet, synchronizując się z `TENANT-OT-WMS` (`L3VNI 50200`) po powrocie WAN. Dopytanie: Co ochroni DCI po wznowieniu łączności? Kształtowanie QoS dla ruchu doganiającego, aby nie zagłodzić bieżących transakcji ERP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przemysłowy brzeg WAN Multi-VRF i weryfikacja subsekundowego BFD',
        objectives: [
          'Skonfigurować odizolowane podinterfejsy VRF-Lite (`TENANT-ERP` i `TENANT-OT-WMS`) na Border Leaf Nexus 9000.',
          'Zweryfikować czas przełączenia BFD oraz brak wycieku tras między OT-WMS a ERP.'
        ],
        steps: [
          'Sprawdź podinterfejsy `Ethernet1/45.101` (`TENANT-ERP`) i `Ethernet1/45.202` (`TENANT-OT-WMS`) oraz rozłączne sekcje `vrf` w BGP.',
          'Potwierdź, że `show ip route vrf TENANT-OT-WMS` nie zawiera bezpośrednich tras `10.100.110.0/24` (`TENANT-ERP`) z pominięciem zapory.',
          'Zasymuluj wyłączenie podstawowego portu WAN na Border Leaf podczas pingowania `TENANT-OT-WMS` z zakładu i sprawdź przełączenie BFD poniżej 1 s.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. ms5d2c-dci-capacity-replication-math
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-capacity-replication-math',
    {
      title: 'Кількісна інженерія ємності DCI, смуги реплікації та вікон резервного копіювання (математика bits/bytes/GB/GiB)',
      designBrief:
        'Виконайте точні розрахунки двійкових (GiB/TiB), десяткових (GB/TB) та мережевих (Gbps) величин для визначення ємності EuroForge 2x100G DCI під синхронний запис ERP, інкрементальні знімки, vMotion і нічні вікна DR-GAMMA.',
      overview:
        'Недостатній розрахунок смуги DCI перетворює плановий нічний знімок чи евакуацію vMotion на міжсайтові втрати пакетів і зрив RPO SLA. Інженери часто плутають **десяткові одиниці мережі та сховищ** (`1 Gbps = 10^9 bps`, `1 TB = 10^12 B`) із **двійковими одиницями ОС/гіпервізорів** (`1 GiB = 2^30 B`, `1 TiB = 2^40 B`) — помилка в **~10% на терабайтах** — і забувають **12–18% оверхеду TCP/IP + VXLAN + CloudSec + Ethernet**. Точна математика перетворює інтенсивність змін сховища та вікна бекапу на гарантовану лінійну швидкість.',
      keyConcepts: [
        {
          term: 'Точність переведення десяткових (GB/TB/Gbps) і двійкових (GiB/TiB) одиниць',
          detail: 'Масиви та гіпервізори зазвичай звітують у **TiB/GiB** (`2^40 / 2^30`), а телеком-канали вимірюються в **Gbps** (`10^9`). Точне переведення: `1 TiB = 1.0995 TB = 8.796 Terabits (Tb) = 8,796 Gigabits (Gb)`. Ігнорування множника `1.0995x` занижує перенесення `50 TiB` майже на `5 TiB` (`~44 Tb`)!'
        },
        {
          term: 'Коефіцієнт протокольної ефективності (~85–88% корисного goodput)',
          detail: 'Кожен `1500 B` кадр TCP несе `20 B` IP + `20–32 B` TCP + `14 B` Eth + `50 B` VXLAN + `40 B` CloudSec + `20 B` IFG/Preamble/FCS — даючи `~88.3%` ефективності (`~96%` на `9000 B` jumbo). Завжди діліть чистий goodput на `0.85` для визначення лінійної швидкості.'
        },
        {
          term: 'Формула щоденної зміни даних і вікна резервного копіювання',
          detail: 'Потрібна швидкість (`Gbps`) = `(Changed_TiB * 8,796 Gb/TiB) / (Compression * Window_Seconds * Efficiency)`. Приклад: `18 TiB` добової дельти на `DR-GAMMA` (стиснення `1.5:1`) за `4 години` (`14,400 s`) з ефективністю `0.85` вимагають `(18 * 8,796) / (1.5 * 14,400 * 0.85) ≈ 8.62 Gbps` безперервно — лінк `10G` не залишає запасу, тоді як `25G/100G` справляється вільно.'
        },
        {
          term: 'Запас на відмову N-1 і резерв під пікові сплески',
          detail: 'EuroForge розгортає `2x100G` на `DCI-CARRIER-A` (`200G`) та `2x100G` на `DCI-CARRIER-B` (`200G`), обмежуючи штатне завантаження **40% на оператора** (`80 Gbps`), щоб повний обрив `SRLG-FIBER-NORTH` уміщував 100% ERP та реплікації на `DCI-CARRIER-B` без втрат.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розрахунковий бюджет ємності EuroForge: ERP Sync + OT-WMS Async + нічний DR',
          detail:
            'Зведений бюджет ємності (`DC-ALPHA -> DC-BETA` і `DR-GAMMA`):\n```\n  1. Синхронне дзеркало TENANT-ERP: 12,000 IOPS запису * 16 KiB = 192 MiB/s\n     -> 192 * 1,048,576 * 8 = 1.61 Gbps payload -> / 0.88 eff = ~1.83 Gbps (Пік x3 = 5.5 Gbps)\n  2. Евакуація vMotion (32 ВМ * 64 GiB RAM за 15 хв = 900 s):\n     -> 2,048 GiB * 8.59 Gb/GiB / (900 s * 0.88) = ~22.2 Gbps сталого сплеску\n  3. Нічний знімок DR-GAMMA (24 TiB дельта, dedupe 1.6:1, вікно 4 год = 14,400 s):\n     -> (24 * 8,796) / (1.6 * 14,400 * 0.85) = ~10.78 Gbps сталого потоку\n  -------------------------------------------------------------------------------------\n  Пікове одночасне навантаження = 5.5 + 22.2 + 10.78 = ~38.5 Gbps (уміщується в 1x100G N-1!)\n```'
        },
        {
          title: 'Чому синхронні сховища потребують запасу від піка до середнього (Peak-to-Average)',
          detail:
            'Середньодобовий IOPS не відображає закриття змін ERP чи перебудови індексів SQL, які зростають у `3x–5x` протягом 10-хвилинних інтервалів. Розрахунок під *середнє*, а не *99-й перцентиль*, переповнює буфери та зупиняє коміти ERP.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: зберіть 30 днів 1-хвилинних (а не 5- чи 60-хвилинних усереднених) гістограм запису сховища та заміряйте реальний коефіцієнт дедуплікації на зашифрованих таблицях ERP перед фіксацією контрактів. Операційний ризик: сумування `DCI-CARRIER-A` (`200G`) і `DCI-CARRIER-B` (`200G`) як `400G` робочої смуги без резерву `N-1` руйнує черги при обриві одного SRLG.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: налаштуйте класи QoS-шейпінгу на BGW, щоб масові знімки `DR-GAMMA` (`DSCP AF11 / CS1`) обмежувались стелею `40 Gbps` і динамічно стискались при зростанні черги `TENANT-ERP` (`EF / AF41`) — це дає змогу миттєво захистити SLA ERP однією правкою policy-map без переривання бекапів.'
        }
      ],
      cliTitles: [
        'Налаштування пріоритетного QoS DCI для ERP Sync проти масових DR-бекапів у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка бітрейту інтерфейсів DCI та лічильників дропів по чергах у NX-OS 10.4(x) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 | include rate|drop` показує `5 minute output rate 38.4 Gbps` за нульових `output drops`, а `show queuing interface Ethernet1/1` підтверджує нульові втрати в `c-out-8q-q3` (`TENANT-ERP` sync), поки DR-бекапи формуються в межах 40%.',
      comparisonTable: {
        title: 'Довідкова таблиця двійкових (GiB/TiB), десяткових (GB/TB) та лінійних швидкостей',
        headers: ['Одиниця сховища / даних', 'Точна кількість байтів', 'Десяткові гігабіти (Payload)', 'Біти на дроті (@ 88% еф.)', 'Час через 10G проти 100G'],
        rows: [
          ['1 GiB (двійковий)', '1,073,741,824 B', '8.590 Gb', '9.761 Gb', '0.98 с (10G) / 0.10 с (100G)'],
          ['1 GB (десятковий)', '1,000,000,000 B', '8.000 Gb', '9.091 Gb', '0.91 с (10G) / 0.09 с (100G)'],
          ['1 TiB (двійковий)', '1,099,511,627,776 B', '8,796.09 Gb', '9,995.56 Gb', '16.7 хв (10G) / 1.67 хв (100G)'],
          ['Нічний знімок 24 TiB', '26.388 TB', '211,106 Gb', '239,893 Gb (без дедупл.)', '6.66 год (10G) / 40.0 хв (100G)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нічний знімок DR на 24 TiB стабільно виходить за межі 4-годинного вікна на каналі 20 Gbps MPLS, хоча попередній розрахунок показував 13.3 Gbps',
          causes: [
            'Початковий розрахунок узяв `24 TiB` як `24 * 10^12` байт (`192 Tb`) замість `24 * 2^40` (`211.1 Tb`), проігнорував ~`15%` оверхеду VXLAN+CloudSec+TCP і заклав `1.6:1` стиснення на вже зашифрованих бекапах БД (`1.0:1`).',
            'За `1.0:1` потрібно `211,106 / (14,400 * 0.85) = 17.25 Gbps` безперервно.'
          ],
          resolution: [
            'Перерахуйте ємність за точними `TiB` (`8,796 Gb/TiB`), реальним `1.0:1` для шифрованих БД та `0.85` ефективності.',
            'Підніміть CIR `DCI-CARRIER-B` або увімкніть багатопотокову реплікацію (`6–8` сокетів TCP) на хвилях `100G`.'
          ]
        },
        {
          symptom: 'Раптова евакуація vMotion через DCI-CARRIER-A погіршує затримку комітів синхронного ERP-сховища',
          causes: [
            'Необмежений `vMotion` забирає `20–40 Gbps` у тій самій FIFO-черзі, що й синхронне дзеркалювання, викликаючи bufferbloat.',
            'У політиці виходу (`PM-DCI-EGRESS`) відсутнє розділення черг за DSCP.'
          ],
          resolution: [
            'Позначте `vMotion` як `DSCP CS1/AF11` та обмежте його (`shape average percent 40`), надавши пріоритет `TENANT-ERP` sync (`AF41/EF`).',
            'Контролюйте `show queuing interface` під час навчальних евакуацій.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому плутанина між TiB (двійковими) і TB (десятковими) та ігнорування оверхеду інкапсуляції зривають вікна резервного копіювання DCI?',
          a: 'B1-B2: Сховища звітують обсяг у двійкових TiB, які майже на 10% більші за десяткові TB, а VXLAN і шифрування додають ще 12–15% оверхеду. Деталі Senior: `1 TiB` дорівнює `8,796 Gb` (`1.0995 TB`), а не `8,000 Gb`. Додавання `VXLAN` (`50 B`), `CloudSec` (`40 B`) і `TCP/IP` знижує ефективність на дроті до ~`85–88%`. У підсумку `24 TiB` перетворюються на `~240 Tb` на кабелі — на `25%` більше за наївне `24 * 8 = 192 Tb`. Уточнення: Чи покращує ефективність jumbo MTU? Підняття з `1500 B` до `9000 B` підвищує ефективність із `~88%` до `~96%`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка стала лінійна смуга потрібна для реплікації 16 TiB двійкової дельти в DR-GAMMA за 4 години, якщо дедуплікація дає 1.4:1, а протокольна ефективність 85%?',
          a: 'B1-B2: Переведіть TiB у гігабіти, поділіть на дедуплікацію, на 14,400 секунд і на ефективність 0.85, отримавши ~8.2 Gbps. Деталі Senior: Крок 1: `16 TiB * 8,796.09 Gb/TiB = 140,737 Gb`. Крок 2: Ділимо на `1.4` = `100,527 Gb`. Крок 3: Ділимо на `14,400 s` (`4 * 3600`) = `6.98 Gbps` goodput. Крок 4: Ділимо на `0.85` = `8.21 Gbps` лінійної швидкості. Уточнення: Чи безпечний канал 10 Gbps? Впритул — `8.21 Gbps` майже не лишає запасу на ретрансмісії або супутній трафік, тож краще `25G/100G` або QoS.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому EuroForge має закладати DCI-CARRIER-A і DCI-CARRIER-B так, щоб пікове завантаження не перевищувало 40–45% сукупної ємності в нормі?',
          a: 'B1-B2: Якщо перевищити 50% на двох операторах, втрата одного перевантажить уцілілого понад 100% і призведе до втрати критичного трафіку. Деталі Senior: EuroForge має `2x100G` на `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) і `2x100G` на `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`). Обрив `SRLG-FIBER-NORTH` миттєво забирає `200G`; утримання штатного навантаження до `40%` дає змогу `DCI-CARRIER-B` поглинути 100% `TENANT-ERP` та `DR-GAMMA` без заторів. Уточнення: Що при втраті однієї хвилі `100G` всередині `DCI-CARRIER-A`? Потрібний запас на одиничному лінку, щоб `100G` витримав втрату однієї хвилі.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженери сховищ заявляють, що передають до DC-BETA в середньому лише 4 Gbps, тож перехід із 10G на 100G DCI є марнотратством. Спростуйте це кількісно через сплески, vMotion та N-1.',
          a: 'B1-B2: Середня швидкість приховує мікросплески, масові евакуації ВМ і навантаження при відмові одного оператора, які переповнюють канали 10G. Деталі Senior: Наведіть три цифри: (1) 5-хвилинне середнє `4 Gbps` регулярно маскує `3x–4x` (`12–16 Gbps`) субхвилинні піки пакетного запису ERP; (2) одна евакуація хостів (`32 ВМ * 64 GiB` за `15 хв`) потребує `~22 Gbps`; (3) у режимі відмови `N-1` одночасно зі знімками `DR-GAMMA` (`~11 Gbps`) пік перевищує `38 Gbps`. Хвилі `100G` усувають черги і тримають `RPO/RTO`. Уточнення: Який компроміс, якщо 100G CIR на MPLS задорогий? Порти `100G` із гнучким `40G` CIR на `DCI-CARRIER-B` поруч із `2x100G` DWDM на `DCI-CARRIER-A`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка таблиці розрахунків ємності DCI та вікна бекапу в EuroForge',
        objectives: [
          'Виконати точні переведення `GiB`/`TiB` у `Gbps` з урахуванням оверхеду VXLAN + CloudSec + TCP/IP.',
          'Перевірити розділення черг QoS між синхронним `TENANT-ERP` і масовими знімками `DR-GAMMA`.'
        ],
        steps: [
          'Обчисліть лінійну швидкість (`Gbps`) для передачі `30 TiB` нестискуваного зашифрованого бекапу ERP за `3.5 години` (`12,600 s`) при `85%` ефективності та `1.0:1` стисненні.',
          'Додайте піковий синхронний запис `TENANT-ERP` (`12,000 IOPS * 16 KiB` із коефіцієнтом `3x`) і перевірте, чи вкладається сума в одну хвилю `100G` (`N-1`).',
          'Застосуйте політику `PM-DCI-EGRESS` на змодельованому `Ethernet1/1` та перевірте `show queuing interface Ethernet1/1`.'
        ]
      }
    },
    {
      title: 'Ilościowa inżynieria pojemności DCI, pasma replikacji i okien kopii zapasowych (matematyka bits/bytes/GB/GiB)',
      designBrief:
        'Wykonaj dokładne obliczenia jednostek binarnych (GiB/TiB), dziesiętnych (GB/TB) i sieciowych (Gbps), aby zwymiarować łącza EuroForge 2x100G DCI dla synchronicznego zapisu ERP, migawek przyrostowych, vMotion i nocnych okien DR-GAMMA.',
      overview:
        'Niedoszacowanie pasma DCI zamienia rutynową nocną migawkę lub ewakuację vMotion w utratę pakietów między ośrodkami i naruszenie RPO SLA. Inżynierowie często mylą **dziesiętne jednostki sieci i dysków** (`1 Gbps = 10^9 bps`, `1 TB = 10^12 B`) z **binarnymi jednostkami systemów/hiperwizorów** (`1 GiB = 2^30 B`, `1 TiB = 2^40 B`) — błąd rzędu **~10% przy terabajtach** — oraz pomijają **12–18% narzutu TCP/IP + VXLAN + CloudSec + Ethernet**. Ścisła matematyka przekłada tempo zmian danych i okna kopii na dokładną przepustowość linii.',
      keyConcepts: [
        {
          term: 'Precyzja przeliczania jednostek dziesiętnych (GB/TB/Gbps) i binarnych (GiB/TiB)',
          detail: 'Macierze i hiperwizory raportują zwykle w **TiB/GiB** (`2^40 / 2^30`), podczas gdy łącza telekomunikacyjne rozlicza się w **Gbps** (`10^9`). Dokładny przelicznik: `1 TiB = 1.0995 TB = 8.796 Terabita (Tb) = 8,796 Gigabitów (Gb)`. Pominięcie czynnika `1.0995x` zaniża transfer `50 TiB` o prawie `5 TiB` (`~44 Tb`)!'
        },
        {
          term: 'Współczynnik sprawności protokołowej (~85–88% użytecznego goodputu)',
          detail: 'Każda ramka TCP `1500 B` przenosi `20 B` IP + `20–32 B` TCP + `14 B` Eth + `50 B` VXLAN + `40 B` CloudSec + `20 B` IFG/Preamble/FCS — dając `~88.3%` sprawności (`~96%` dla jumbo `9000 B`). Zawsze dziel wymagany goodput przez `0.85` przy wymiarowaniu prędkości łącza.'
        },
        {
          term: 'Wzór na dobową deltę zmian i okno kopii zapasowej',
          detail: 'Wymagana przepustowość (`Gbps`) = `(Changed_TiB * 8,796 Gb/TiB) / (Compression * Window_Seconds * Efficiency)`. Przykład: `18 TiB` dobowej delty do `DR-GAMMA` (deduplikacja `1.5:1`) w oknie `4 godz.` (`14,400 s`) przy sprawności `0.85` wymaga `(18 * 8,796) / (1.5 * 14,400 * 0.85) ≈ 8.62 Gbps` średnio — łącze `10G` nie daje rezerwy na skoki, podczas gdy `25G/100G` radzi sobie swobodnie.'
        },
        {
          term: 'Rezerwa awaryjna N-1 i bufor na skoki obciążeń',
          detail: 'EuroForge zestawia `2x100G` na `DCI-CARRIER-A` (`200G`) i `2x100G` na `DCI-CARRIER-B` (`200G`), ograniczając normalne wykorzystanie do **40% na operatora** (`80 Gbps`), aby całkowita utrata `SRLG-FIBER-NORTH` zmieściła 100% ruchu ERP i replikacji na `DCI-CARRIER-B` bez zrzutów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przeliczony budżet pojemności EuroForge: ERP Sync + OT-WMS Async + nocny DR',
          detail:
            'Zestawienie pojemności (`DC-ALPHA -> DC-BETA` i `DR-GAMMA`):\n```\n  1. Synchroniczne lustro TENANT-ERP: 12,000 IOPS zapisu * 16 KiB = 192 MiB/s\n     -> 192 * 1,048,576 * 8 = 1.61 Gbps payload -> / 0.88 eff = ~1.83 Gbps (Szczyt x3 = 5.5 Gbps)\n  2. Ewakuacja vMotion (32 VM * 64 GiB RAM w 15 min = 900 s):\n     -> 2,048 GiB * 8.59 Gb/GiB / (900 s * 0.88) = ~22.2 Gbps ciągłego skoku\n  3. Nocna migawka DR-GAMMA (24 TiB delta, dedupe 1.6:1, okno 4 godz. = 14,400 s):\n     -> (24 * 8,796) / (1.6 * 14,400 * 0.85) = ~10.78 Gbps ciągłego transferu\n  -------------------------------------------------------------------------------------\n  Jednoczesne zapotrzebowanie szczytowe = 5.5 + 22.2 + 10.78 = ~38.5 Gbps (mieści się w 1x100G N-1!)\n```'
        },
        {
          title: 'Dlaczego synchroniczne macierze wymagają zapasu szczyt-do-średniej (Peak-to-Average)',
          detail:
            'Średni dobowy IOPS ukrywa zamknięcia zmian ERP lub przebudowy indeksów SQL, które skaczą `3x–5x` w 10-minutowych oknach. Wymiarowanie pod *średnią* zamiast *99. percentyla* przepełnia bufory i wstrzymuje zatwierdzanie transakcji ERP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zbierz 30 dni 1-minutowych (a nie uśrednianych co 5 lub 60 minut) histogramów zapisu macierzy i zmierz rzeczywisty współczynnik deduplikacji na zaszyfrowanych tabelach ERP przed podpisaniem umów na pasmo. Ryzyko operacyjne: sumowanie `DCI-CARRIER-A` (`200G`) i `DCI-CARRIER-B` (`200G`) jako `400G` użytecznego pasma bez rezerwy `N-1` załamie kolejki przy przecięciu jednego SRLG.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: skonfiguruj klasy kształtowania QoS na BGW tak, aby masowe migawki `DR-GAMMA` (`DSCP AF11 / CS1`) były limitowane do `40 Gbps` i dynamicznie ograniczane przy wzroście kolejki `TENANT-ERP` (`EF / AF41`) — umożliwiając natychmiastową ochronę SLA ERP jedną zmianą policy-map bez przerywania kopii.'
        }
      ],
      cliTitles: [
        'Konfiguracja priorytetowego QoS DCI dla ERP Sync vs masowych kopii DR w NX-OS 10.4(x) (Simulated evidence)',
        'Weryfikacja bieżącego pasma interfejsów DCI i zrzutów w kolejkach w NX-OS 10.4(x) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 | include rate|drop` raportuje `5 minute output rate 38.4 Gbps` z zerową liczbą `output drops`, a `show queuing interface Ethernet1/1` potwierdza brak zrzutów w kolejce `c-out-8q-q3` (`TENANT-ERP` sync), gdy kopie DR kształtują się w limicie 40%.',
      comparisonTable: {
        title: 'Tabela referencyjna jednostek binarnych (GiB/TiB), dziesiętnych (GB/TB) i prędkości w linii',
        headers: ['Jednostka danych / macierzy', 'Dokładna liczba bajtów', 'Gigabity dziesiętne (Payload)', 'Bity na kablu (@ 88% spr.)', 'Czas przez 10G vs 100G'],
        rows: [
          ['1 GiB (binarnie)', '1,073,741,824 B', '8.590 Gb', '9.761 Gb', '0.98 s (10G) / 0.10 s (100G)'],
          ['1 GB (dziesiętnie)', '1,000,000,000 B', '8.000 Gb', '9.091 Gb', '0.91 s (10G) / 0.09 s (100G)'],
          ['1 TiB (binarnie)', '1,099,511,627,776 B', '8,796.09 Gb', '9,995.56 Gb', '16.7 min (10G) / 1.67 min (100G)'],
          ['Nocna migawka 24 TiB', '26.388 TB', '211,106 Gb', '239,893 Gb (bez dedupe)', '6.66 godz. (10G) / 40.0 min (100G)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nocna migawka DR o rozmiarze 24 TiB regularnie przekracza 4-godzinne okno na łączu 20 Gbps MPLS, mimo że szacunki dawały 13.3 Gbps',
          causes: [
            'Pierwotne wyliczenie przyjęło `24 TiB` jako `24 * 10^12` B (`192 Tb`) zamiast `24 * 2^40` B (`211.1 Tb`), pominęło ~`15%` narzutu VXLAN+CloudSec+TCP i założyło `1.6:1` kompresji dla już zaszyfrowanych kopii baz (`1.0:1`).',
            'Przy `1.0:1` wymagane jest `211,106 / (14,400 * 0.85) = 17.25 Gbps` ciągle.'
          ],
          resolution: [
            'Przelicz pojemność z dokładnymi `TiB` (`8,796 Gb/TiB`), współczynnikiem `1.0:1` dla zaszyfrowanych baz i `0.85` sprawności.',
            'Zwiększ CIR `DCI-CARRIER-B` lub włącz replikację wielostrumieniową (`6–8` strumieni TCP) na falach `100G`.'
          ]
        },
        {
          symptom: 'Nagła ewakuacja vMotion przez DCI-CARRIER-A pogarsza opóźnienia zatwierdzania synchronicznego zapisu ERP',
          causes: [
            'Nielimitowany `vMotion` pochłania `20–40 Gbps` w tej samej kolejce FIFO co synchroniczne lustro, wywołując bufferbloat.',
            'W polityce wyjściowej (`PM-DCI-EGRESS`) brakuje podziału kolejek po DSCP.'
          ],
          resolution: [
            'Oznacz `vMotion` jako `DSCP CS1/AF11` i ogranicz go (`shape average percent 40`), dając priorytet dla `TENANT-ERP` sync (`AF41/EF`).',
            'Monitoruj `show queuing interface` podczas próbnych ewakuacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego mylenie TiB (binarnych) z TB (dziesiętnymi) oraz pomijanie narzutu enkapsulacji powoduje przekraczanie okien kopii zapasowych DCI?',
          a: 'B1-B2: Macierze raportują w binarnych TiB, które są o niemal 10% większe niż dziesiętne TB, a VXLAN z szyfrowaniem dokładają kolejne 12–15% narzutu w sieci. Szczegóły Senior: `1 TiB` to `8,796 Gb` (`1.0995 TB`), nie `8,000 Gb`. Dodanie `VXLAN` (`50 B`), `CloudSec` (`40 B`) i `TCP/IP` obniża sprawność na kablu do ~`85–88%`. Razem transfer `24 TiB` zużywa `~240 Tb` w sieci — o `25%` więcej niż naiwne `24 * 8 = 192 Tb`. Dopytanie: Czy jumbo MTU poprawia sprawność? Podniesienie ładunku z `1500 B` do `9000 B` zwiększa sprawność z `~88%` do `~96%`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakiego ciągłego pasma w linii potrzeba do zreplikowania 16 TiB binarnej delty do DR-GAMMA w 4 godziny przy deduplikacji 1.4:1 i sprawności protokołowej 85%?',
          a: 'B1-B2: Przelicz TiB na gigabity, podziel przez deduplikację, przez 14,400 sekund i przez 0.85 sprawności, co daje ~8.2 Gbps. Szczegóły Senior: Krok 1: `16 TiB * 8,796.09 Gb/TiB = 140,737 Gb`. Krok 2: Podziel przez `1.4` = `100,527 Gb`. Krok 3: Podziel przez `14,400 s` (`4 * 3600`) = `6.98 Gbps` goodputu. Krok 4: Podziel przez `0.85` = `8.21 Gbps` ciągłej przepustowości łącza. Dopytanie: Czy łącze 10 Gbps jest bezpieczne? Bardzo ciasno — `8.21 Gbps` zostawia znikomy margines na retransmisje lub ruch poboczny, więc zalecane jest `25G/100G` lub QoS.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego EuroForge musi wymiarować DCI-CARRIER-A i DCI-CARRIER-B tak, aby szczytowe użycie nie przekraczało 40–45% łącznej pojemności w normalnej pracy?',
          a: 'B1-B2: Przekroczenie 50% na dwóch operatorach sprawia, że awaria jednego przeciąża drugiego ponad 100% i gubi krytyczny ruch. Szczegóły Senior: EuroForge dysponuje `2x100G` na `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) i `2x100G` na `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`). Przecięcie `SRLG-FIBER-NORTH` zabiera natychmiast `200G`; utrzymanie ruchu poniżej `40%` gwarantuje, że `DCI-CARRIER-B` przejmie 100% `TENANT-ERP` i `DR-GAMMA` bez nasycenia kolejek. Dopytanie: Co przy utracie jednej fali `100G` w `DCI-CARRIER-A`? Zapewnić zapas per-łącze, by pojedyncze `100G` przejęło utratę sąsiedniej fali.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynierowie macierzy twierdzą, że wysyłają do DC-BETA średnio tylko 4 Gbps, więc przejście z 10G na 100G DCI to marnotrawstwo. Obal ten argument ilościowo przez skoki, vMotion i N-1.',
          a: 'B1-B2: Średnia przepustowość ukrywa mikroskoki, masowe ewakuacje VM i szczyty awaryjne N-1, które przepełniają łącza 10G. Szczegóły Senior: Przedstaw trzy wyliczenia: (1) 5-minutowa średnia `4 Gbps` maskuje `3x–4x` (`12–16 Gbps`) subminutowe piki zapisów ERP; (2) jedna ewakuacja hosta (`32 VM * 64 GiB` w `15 min`) wymaga `~22 Gbps`; (3) w trybie awarii `N-1` przy równoległych migawkach `DR-GAMMA` (`~11 Gbps`) łączny szczyt przekracza `38 Gbps`. Fale `100G` eliminują zatory i chronią `RPO/RTO`. Dopytanie: Jaki jest rozsądny kompromis, jeśli 100G CIR w MPLS jest zbyt drogi? Porty `100G` z elastycznym `40G` CIR na `DCI-CARRIER-B` obok stałych fal `2x100G` DWDM na `DCI-CARRIER-A`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja arkusza pojemności DCI i okna kopii zapasowych EuroForge',
        objectives: [
          'Przeprowadzić dokładne przeliczenia `GiB`/`TiB` na `Gbps` z uwzględnieniem narzutu VXLAN + CloudSec + TCP/IP.',
          'Zweryfikować separację kolejek QoS między synchronicznym `TENANT-ERP` a masowymi migawkami `DR-GAMMA`.'
        ],
        steps: [
          'Oblicz wymaganą przepustowość linii (`Gbps`) do przesłania `30 TiB` niekompresowalnej zaszyfrowanej kopii ERP w `3.5 godz.` (`12,600 s`) przy `85%` sprawności i kompresji `1.0:1`.',
          'Dodaj szczytowy zapis synchroniczny `TENANT-ERP` (`12,000 IOPS * 16 KiB` ze współczynnikiem `3x`) i sprawdź, czy całość mieści się w jednej fali `100G` (`N-1`).',
          'Zastosuj politykę `PM-DCI-EGRESS` na symulowanym `Ethernet1/1` i sprawdź `show queuing interface Ethernet1/1`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. ms5d2c-dci-failure-ops-governance
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dci-failure-ops-governance',
    {
      title: 'Компроміси вартості та доступності DCI, стримування відмов і міжсайтове операційне врядування',
      designBrief:
        'Збалансуйте CAPEX/OPEX із цілями доступності до пʼяти девʼяток, запровадьте заборону одночасних змін і дренажі BGW, запобігайте каскадним штормам маршрутизації Multi-Site і проводьте щоквартальні навчання DR у EuroForge.',
      overview:
        'Навіть бездоганно спроєктована оптика, SRLG та EVPN Multi-Site зазнають аварій, коли порушується операційне врядування — більшість великих двосайтових інцидентів спричиняють одночасні зміни в обох ЦОД, відсутність лімітів BGP або неперевірені DR-сценарії. **Міжсайтове операційне врядування** поєднує кількісний аналіз **Вартості проти Доступності** (`99.9%` vs `99.99%` vs `99.999%`) із жорсткими запобіжниками: розділеними вікнами змін, `maximum-prefix` / `delay-restore` / `dci-tracking` та регулярними game-day тестами `DR-GAMMA`.',
      keyConcepts: [
        {
          term: 'Математика доступності та крива спадної граничної вартості',
          detail: '`99.9%` допускає `8.76 год/рік` простою; `99.99%` — `52.6 хв/рік`; `99.999%` — `5.26 хв/рік`. Перехід від одного оператора (`99.9%`) до подвійного SRLG (`99.99%`) дає високу віддачу на євро. Рух до `99.999%` потребує трисайтового захисту (`DR-GAMMA`), буферів на заводах та усунення людських помилок.'
        },
        {
          term: 'Заборона одночасних змін і канаркове впровадження (Canary Site)',
          detail: 'Ніколи не оновлюйте NX-OS, маршрутні карти `ISN-RS-01/02` чи VRF `TENANT-ERP` у `DC-ALPHA` та `DC-BETA` в одному вікні робіт. Дотримуйтесь **48–72-годинної витримки** після змін на BGW `DC-BETA` до входу в `DC-ALPHA`, щоб баг або помилка шаблону не поклали обидва сайти.'
        },
        {
          term: 'Запобіжники стримування відмов control plane і data plane',
          detail: 'Обовʼязкові чотири барʼєри на кожному BGW та ISN: (1) BGP `maximum-prefix`, (2) `evpn multisite border-gateway` `delay-restore time 300`, (3) `storm-control` на портах доступу `L2VNI 10110` і (4) `evpn multisite dci-tracking`, щоб ізольований BGW миттєво знімав свій VIP.'
        },
        {
          term: 'Щоквартальні навчання Game-Day із перевіркою відмов',
          detail: 'Неперевірене перемикання існує лише на папері. Щокварталу EuroForge відпрацьовує: (a) плановий дренаж `SRLG-FIBER-NORTH`, (b) імітацію жорсткого розриву `DCI-CARRIER-A` із заміром BFD/BGP і (c) часткове відновлення `TENANT-OT-WMS`/`TENANT-ERP` у `DR-GAMMA` з перевіркою реальних `RPO`/`RTO`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця міжсайтового врядування та стримування радіуса відмови EuroForge',
          detail:
            'Конвеєр стримування радіуса ураження:\n```\n  Change Request (DC-ALPHA / DC-BETA / ISN)\n     |-- Gate 1: Правило одного сайту (Ніколи DC-ALPHA + DC-BETA в межах 72 год)\n     |-- Gate 2: Передперевірка (bgp evpn summary, справність SRLG, запас N-1 <40%)\n     |-- Gate 3: Плавний дренаж (bgp graceful-shutdown -> 0 втрат до ребуту)\n     |-- Gate 4: Пост-перевірка (delay-restore 300s + контроль dci-tracking)\n     +-- Gate 5: Готовий відкат (NX-OS checkpoint + перевірена OOB-консоль)\n```'
        },
        {
          title: 'Фінансова модель ALE: вартість простою проти OpEx DCI',
          detail:
            'Обґрунтовуйте витрати DCI через **ALE**: `ALE = (Зекономлені_години_простою_на_рік) * (Вартість_простою_заводу_за_годину)`. Якщо зупинка цехів EuroForge коштує `€85,000/год`, уникнення лише **двох годин** простою на рік зберігає `€170,000/рік` — легко окуповуючи `DCI-CARRIER-B` і автоматизацію `DR-GAMMA`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: підтвердьте незалежний **OOB (Out-of-Band)** доступ до консолі `BGW-1`, `BGW-2` та `ISN-RS-01/02`, який **не** проходить крізь `DCI-CARRIER-A` чи `DCI-CARRIER-B`, перед будь-якими роботами. Операційний ризик: одночасний запуск шаблонів Ansible/NDFC одразу на `DC-ALPHA` та `DC-BETA` («push-to-all») перетворює одну синтаксичну помилку на глобальний блекаут.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: кожне вікно змін DCI починається з `checkpoint pre-dci-chg-<id>` лише на одному цільовому майданчику та жорсткого **15-хвилинного таймера Go/No-Go**. При відхиленні синтетичних зондів `TENANT-ERP`, `show nve multisite dci-links` чи лічильників `ISN-RS-01` негайно виконайте `rollback running-config checkpoint pre-dci-chg-<id>` через OOB без тривалого живого налагодження.'
        }
      ],
      cliTitles: [
        'Налаштування стримування відмов BGW: Delay-Restore, Max-Prefix і Graceful-Shutdown (NX-OS 10.4(x)) (Simulated evidence)',
        'Контрольний аудит стану DCI до і після змін у NX-OS 10.4(x) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite dci-links` показує `DCI-CARRIER-A` і `DCI-CARRIER-B` у стані `Up` з активним `evpn multisite dci-tracking`, `show bgp l2vpn evpn summary` тримається суттєво нижче порога `50000` `maximum-prefix`, а `show checkpoint summary` підтверджує наявність чистої точки відкату.',
      comparisonTable: {
        title: 'Рівні доступності DCI проти річного бюджету простою та дизайну EuroForge',
        headers: ['Ціль доступності', 'Макс. річний простій', 'Необхідна архітектура', 'Головний залишковий ризик'],
        rows: [
          ['99.9% (Три девʼятки)', '8.76 год / рік', 'Один оператор / один ЦОД + холодні бекапи', 'Обриви кабелю, роботи оператора, відмова заліза'],
          ['99.99% (Чотири девʼятки)', '52.6 хв / рік', 'Подвійний SRLG (DCI-A + DCI-B) + 2 BGW + BFD', 'Помилки конфігурації, одночасні зміни в сайтах'],
          ['99.999% (Пʼять девʼяток)', '5.26 хв / рік', 'Трисайти (DC-ALPHA/BETA + DR-GAMMA) + Canary CI/CD + Edge-буфери', 'Неперевірена DR-автоматизація чи спільні баги ПЗ']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після заміни БЖ і перезавантаження BGW-1 у DC-ALPHA розтягнутий VLAN 110 втрачає пакети протягом 40 секунд одразу після підняття BGP',
          causes: [
            'Таймер `delay-restore time` було зменшено до `10` секунд або вимкнено, через що `BGW-1` почав анонсувати EVPN Multi-Site до завершення збіжності внутрішніх Spine-Leaf BGP/NVE тунелів.',
            'Фабричні порти ще не вивчили всі локальні привʼязки `TENANT-ERP`.'
          ],
          resolution: [
            'Встановіть `delay-restore time 300` (або перевірене вікно збіжності `>= 180–300s`) під `evpn multisite border-gateway 100`.',
            'Дозвольте `BGW-2` обслуговувати активний трафік DCI протягом періоду утримання `delay-restore`.'
          ]
        },
        {
          symptom: 'BGW-1 втрачає обидва лінки DCI-CARRIER-A та DCI-CARRIER-B одночасно, але продовжує притягувати внутрішній трафік DC-ALPHA до DC-BETA, спричиняючи blackholing',
          causes: [
            'На DCI-аплінках відсутній `evpn multisite dci-tracking` (або `fabric-tracking` на апілнках до Spine).',
            'Без `dci-tracking` ізольований BGW лишає свій локальний Anycast BGW-VIP активним і забирає трафік у нікуди.'
          ],
          resolution: [
            'Налаштуйте `evpn multisite dci-tracking` на кожному DCI-інтерфейсі та `evpn multisite fabric-tracking` на кожному лінку до Spine.',
            'Перевірте, що `show nve multisite dci-links` автоматично знімає VIP `BGW-1` при ізоляції, миттєво переводячи Leaf `DC-ALPHA` на `BGW-2`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому перехід від 99.99% до 99.999% доступності DCI є насамперед завданням операційного врядування та автоматизації, а не просто купівлі третього волокна?',
          a: 'B1-B2: Чотири девʼятки вже перекривають одиничні обриви кабелю; пʼять девʼяток допускають лише 5 хвилин простою на рік, які миттєво зʼїдають людські помилки. Деталі Senior: `99.99%` дає `52.6 хв/рік`; `99.999%` — лише `5.26 хв/рік`. Подвійні SRLG (`DCI-CARRIER-A` + `DCI-CARRIER-B`) нейтралізують більшість аварій L1, лишаючи головними причинами помилки конфігурації, одночасні оновлення обох ЦОД та неперевірений failover. Пʼять девʼяток потребують `72-годинної` канаркової витримки, автоматичних перевірок, OOB-відкатів і регулярних game-days. Уточнення: Яке одне правило береже від падіння обох сайтів через друкарську помилку? Заборона одночасних змін на `DC-ALPHA` та `DC-BETA` чи `ISN-RS-01/02`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Поясніть роль `evpn multisite dci-tracking` та `delay-restore time 300` під час відмови та відновлення BGW.',
          a: 'B1-B2: `dci-tracking` прибирає відключений BGW з маршрутизації на користь партнера, а `delay-restore` не дає перезавантаженому BGW перехопити трафік зарано. Деталі Senior: Якщо `BGW-1` втрачає всі DCI-лінки (`dci-tracking`), зберігаючи фабричні зʼєднання, він знімає `Loopback100` BGW-VIP, переводячи потоки на `BGW-2`. Після перезавантаження `delay-restore time 300` затримує анонс Multi-Site VIP на 5 хвилин, доки не зійдуться IGP/BGP та локальні таблиці MAC/IP. Уточнення: Яка функція страхує зворотний збій (втрату всіх лінків до Spine)? `evpn multisite fabric-tracking`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як безпечно оновити NX-OS 10.4(x) на BGW-1, BGW-2 та ISN-RS-01/02 EuroForge без переривання TENANT-ERP VLAN 110?',
          a: 'B1-B2: Оновлюйте по одному пристрою в одному сайті за раз, плавно зливаючи трафік перед ребутом, і витримуйте паузу перед другим сайтом. Деталі Senior: Порядок: (1) Перевірте `OOB` і запас `N-1` (`< 40%`); (2) Зробіть `checkpoint` на `BGW-1` `DC-BETA`; (3) Активуйте `bgp graceful-shutdown`, щоб перенести трафік на `BGW-2` (`SRLG-FIBER-SOUTH`); (4) Оновіть і перезавантажте `BGW-1` під захистом `delay-restore 300`; (5) Витримайте `48–72 години` до оновлення `BGW-2` або `DC-ALPHA`; (6) Оновлюйте `ISN-RS-01` і `ISN-RS-02` у різні вікна, бо рефлексія EVPN переживає втрату одного RR. Уточнення: Навіщо пауза 48–72 години? Щоб виявити приховані витоки памʼяті або баги оптики під живим циклом навантаження.',
          difficulty: 'Senior'
        },
        {
          q: 'Керівництво ставить під сумнів бюджет щоквартальних навчань DR-GAMMA, аргументуючи, що «моніторинг показує зелені лінки». Як захистити обовʼязкові живі навчання?',
          a: 'B1-B2: Зелені індикатори лише підтверджують цілісність кабелів, але не гарантують працездатність DNS, фаєрволів, реплікації та маршрутизації при реальній аварії. Деталі Senior: Наведіть три приховані загрози, невидимі для моніторингу лінків: (1) дрейф конфігурації (правило фаєрвола `TENANT-OT-WMS` додали в `DC-ALPHA`, але забули в `DR-GAMMA`), (2) неперевірений шейпінг QoS чи оптичний re-grooming під повним піком DR та (3) прострочені сервісні облікові записи чи застарілі інструкції, що розтягують `RTO` з `15 хв` до `6 год`. Порівняйте вартість 2-годинного навчання зі збитками простою заводу `€85,000/год`. Уточнення: Як знизити ризик під час навчань? Запускати тести на канарковому тенанті `TENANT-SHARED` або у планові вікна з підготовленим `checkpoint` відкатом.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Стримування відмов BGW та відпрацювання відкату під час Game-Day',
        objectives: [
          'Перевірити `delay-restore time 300`, `evpn multisite dci-tracking` та BGP `maximum-prefix` на BGW Nexus 9000.',
          'Виконати контрольований дренаж `bgp graceful-shutdown` і відкат `checkpoint`.'
        ],
        steps: [
          'Перевірте `evpn multisite dci-tracking` на `Ethernet1/1` (`DCI-CARRIER-A`) та `Ethernet1/2` (`DCI-CARRIER-B`) разом із `delay-restore time 300`.',
          'Створіть `checkpoint pre-dci-gameday`, увімкніть `graceful-shutdown` на `BGW-1` і підтвердьте в `show nve multisite dci-links` перехід потоків `TENANT-ERP` на `BGW-2` без втрат.',
          'Виконайте `rollback running-config checkpoint pre-dci-gameday` і переконайтесь у чистому відновленні `BGW-1` після таймера утримання.'
        ]
      }
    },
    {
      title: 'Kompromisy kosztu i dostępności DCI, ograniczanie awarii oraz ład operacyjny między ośrodkami',
      designBrief:
        'Zrównoważ CAPEX/OPEX z celami dostępności do pięciu dziewiątek, wdróż zakaz jednoczesnych zmian i odciążanie BGW, zapobiegaj kaskadowym burzom trasowania Multi-Site oraz prowadź kwartalne ćwiczenia DR w EuroForge.',
      overview:
        'Nawet wzorowo zaprojektowana optyka, SRLG i EVPN Multi-Site zawodzą, gdy zawodzi ład operacyjny — większość poważnych dwuośrodkowych awarii wynika z równoczesnych zmian w obu DC, braku limitów BGP lub nieprzetestowanych procedur DR. **Ład operacyjny między ośrodkami** łączy ilościową analizę **Koszt vs Dostępność** (`99.9%` vs `99.99%` vs `99.999%`) z twardymi zabezpieczeniami: rozdzielonymi oknami zmian, `maximum-prefix` / `delay-restore` / `dci-tracking` oraz kwartalnymi ćwiczeniami game-day na `DR-GAMMA`.',
      keyConcepts: [
        {
          term: 'Matematyka dostępności i krzywa malejących zwrotów kosztowych',
          detail: '`99.9%` dopuszcza `8.76 godz./rok` przestoju; `99.99%` to `52.6 min/rok`; `99.999%` to `5.26 min/rok`. Przejście od jednego operatora (`99.9%`) do podwójnego SRLG (`99.99%`) daje najwyższy zwrot z inwestycji. Osiągnięcie `99.999%` wymaga trójośrodkowej automatyzacji (`DR-GAMMA`), buforów zakładowych i eliminacji błędów ludzkich.'
        },
        {
          term: 'Zakaz jednoczesnych zmian i wdrożenia kanarkowe (Canary Site)',
          detail: 'Nigdy nie aktualizuj NX-OS, map tras `ISN-RS-01/02` ani VRF `TENANT-ERP` równocześnie w `DC-ALPHA` i `DC-BETA` w tym samym oknie. Wymuszaj **48–72-godzinny okres obserwacji** po zmianie na BGW `DC-BETA` przed wejściem do `DC-ALPHA`, aby błąd kodu lub szablonu nie wyłączył obu ośrodków naraz.'
        },
        {
          term: 'Bariery ograniczania awarii control plane i data plane',
          detail: 'Cztery obowiązkowe zabezpieczenia na każdym BGW i ISN: (1) BGP `maximum-prefix`, (2) `evpn multisite border-gateway` `delay-restore time 300`, (3) `storm-control` na portach dostępowych `L2VNI 10110` oraz (4) `evpn multisite dci-tracking`, by odcięty BGW natychmiast wycofał swój VIP.'
        },
        {
          term: 'Kwartalne ćwiczenia Game-Day z kontrolowanych awarii',
          detail: 'Nieprzetestowany failover istnieje wyłącznie na papierze. Co kwartał EuroForge sprawdza: (a) płynne odciążenie `SRLG-FIBER-NORTH`, (b) symulowane twarde zerwanie `DCI-CARRIER-A` z pomiarem BFD/BGP oraz (c) częściowe odtworzenie `TENANT-OT-WMS`/`TENANT-ERP` w `DR-GAMMA` wobec docelowych `RPO`/`RTO`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz ładu międzyośrodkowego i ograniczania promienia awarii w EuroForge',
          detail:
            'Potok ograniczania promienia awarii:\n```\n  Change Request (DC-ALPHA / DC-BETA / ISN)\n     |-- Bramka 1: Zasada jednego ośrodka (Nigdy DC-ALPHA + DC-BETA w oknie 72h)\n     |-- Bramka 2: Kontrola wstępna (bgp evpn summary, stan SRLG, zapas N-1 <40%)\n     |-- Bramka 3: Płynne odciążenie (bgp graceful-shutdown -> 0 strat przed restartem)\n     |-- Bramka 4: Ochrona po starcie (delay-restore 300s + weryfikacja dci-tracking)\n     +-- Bramka 5: Gotowe wycofanie (NX-OS checkpoint + sprawdzona konsola OOB)\n```'
        },
        {
          title: 'Model finansowy ALE: koszt przestoju vs OpEx łączy DCI',
          detail:
            'Uzasadniaj nakłady DCI przez **ALE**: `ALE = (Zaoszczędzone_godziny_przestoju_rocznie) * (Koszt_godziny_przestoju_fabryki)`. Gdy zatrzymanie zakładów EuroForge kosztuje `€85,000/godz.`, uniknięcie zaledwie **dwóch godzin** przestoju rocznie oszczędza `€170,000/rok` — z nawiązką pokrywając `DCI-CARRIER-B` i automatyzację `DR-GAMMA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź niezależny dostęp **OOB (Out-of-Band)** do konsol `BGW-1`, `BGW-2` i `ISN-RS-01/02`, który **nie** przechodzi przez `DCI-CARRIER-A` ani `DCI-CARRIER-B`, przed rozpoczęciem prac. Ryzyko operacyjne: uruchomienie automatów Ansible/NDFC jednocześnie na `DC-ALPHA` i `DC-BETA` („push-to-all”) zamienia jedną literówkę w globalny przestój firmy.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: każde okno zmian DCI zaczyna się od `checkpoint pre-dci-chg-<id>` wyłącznie w jednym docelowym ośrodku i sztywnego **15-minutowego limitu Go/No-Go**. W razie odchyleń sond `TENANT-ERP`, `show nve multisite dci-links` lub liczników `ISN-RS-01` natychmiast wykonaj `rollback running-config checkpoint pre-dci-chg-<id>` przez OOB bez długiego diagnozowania na produkcji.'
        }
      ],
      cliTitles: [
        'Konfiguracja ograniczania awarii BGW: Delay-Restore, Max-Prefix i Graceful-Shutdown (NX-OS 10.4(x)) (Simulated evidence)',
        'Lista kontrolna zdrowia i zabezpieczeń DCI przed i po zmianie w NX-OS 10.4(x) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite dci-links` raportuje `DCI-CARRIER-A` i `DCI-CARRIER-B` w stanie `Up` z uzbrojonym `evpn multisite dci-tracking`, `show bgp l2vpn evpn summary` mieści się daleko poniżej limitu `50000` `maximum-prefix`, a `show checkpoint summary` potwierdza gotowy punkt wycofania.',
      comparisonTable: {
        title: 'Poziomy dostępności DCI vs roczny budżet przestojów i projekt EuroForge',
        headers: ['Cel dostępności', 'Maks. roczny przestój', 'Wymagana architektura', 'Główne pozostałe ryzyko'],
        rows: [
          ['99.9% (Trzy dziewiątki)', '8.76 godz. / rok', 'Jeden operator / jedno DC + zimne kopie', 'Przecięcia kabli, prace operatora, awarie sprzętu'],
          ['99.99% (Cztery dziewiątki)', '52.6 min / rok', 'Podwójne SRLG (DCI-A + DCI-B) + 2 BGW + BFD', 'Błędy konfiguracji, jednoczesne zmiany w ośrodkach'],
          ['99.999% (Pięć dziewiątek)', '5.26 min / rok', 'Trójośrodkowość (DC-ALPHA/BETA + DR-GAMMA) + Canary CI/CD + bufory brzegowe', 'Nieprzetestowana automatyka DR lub wspólne błędy OS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wymianie zasilacza i restarcie BGW-1 w DC-ALPHA rozciągnięty VLAN 110 gubi pakiety przez 40 sekund zaraz po wstaniu BGP',
          causes: [
            'Timer `delay-restore time` obniżono do `10` sekund lub wyłączono, przez co `BGW-1` ogłosił trasy EVPN Multi-Site zanim lokalne tunele BGP/NVE Spine-Leaf osiągnęły zbieżność.',
            'Porty fabryczne nie zdążyły jeszcze zebrać wszystkich lokalnych powiązań `TENANT-ERP`.'
          ],
          resolution: [
            'Ustaw `delay-restore time 300` (lub zweryfikowane okno zbieżności `>= 180–300s`) pod `evpn multisite border-gateway 100`.',
            'Pozwól `BGW-2` obsługiwać ruch DCI przez cały czas trwania blokady `delay-restore`.'
          ]
        },
        {
          symptom: 'BGW-1 traci oba łącza DCI-CARRIER-A i DCI-CARRIER-B jednocześnie, ale nadal przyciąga wewnętrzny ruch DC-ALPHA do DC-BETA, tworząc czarną dziurę',
          causes: [
            'Na łączach DCI brakuje `evpn multisite dci-tracking` (lub `fabric-tracking` na łączach do Spine).',
            'Bez `dci-tracking` odizolowany BGW utrzymuje lokalny adres Anycast BGW-VIP jako aktywny i przechwytuje pakiety donikąd.'
          ],
          resolution: [
            'Skonfiguruj `evpn multisite dci-tracking` na każdym interfejsie DCI oraz `evpn multisite fabric-tracking` na każdym łączu do Spine.',
            'Sprawdź, że `show nve multisite dci-links` automatycznie zdejmuje VIP `BGW-1` podczas izolacji, przenosząc przełączniki Leaf `DC-ALPHA` na `BGW-2`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przejście z 99.99% do 99.999% dostępności DCI jest przede wszystkim wyzwaniem ładu operacyjnego i automatyzacji, a nie dokupienia trzeciego włókna?',
          a: 'B1-B2: Cztery dziewiątki już chronią przed pojedynczymi przecięciami kabli; pięć dziewiątek daje tylko 5 minut przestoju rocznie, które błyskawicznie pochłaniają błędy ludzkie. Szczegóły Senior: `99.99%` to `52.6 min/rok`; `99.999%` to zaledwie `5.26 min/rok`. Podwójne SRLG (`DCI-CARRIER-A` + `DCI-CARRIER-B`) eliminują większość awarii L1, pozostawiając błędy konfiguracji, równoczesne aktualizacje obu DC i nieprzetestowane skrypty failover jako główne przyczyny przestojów. Pięć dziewiątek wymaga `72-godzinnych` wdrożeń kanarkowych, automatycznych kontroli, wycofania OOB i kwartalnych ćwiczeń game-day. Dopytanie: Jaka jedna zasada chroni oba ośrodki przed literówką? Bezwzględny zakaz równoczesnych zmian na `DC-ALPHA` i `DC-BETA` czy `ISN-RS-01/02`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Wyjaśnij rolę `evpn multisite dci-tracking` oraz `delay-restore time 300` podczas awarii i powrotu BGW.',
          a: 'B1-B2: `dci-tracking` wycofuje odcięty BGW na rzecz partnera, a `delay-restore` powstrzymuje restartujący BGW przed zbyt wczesnym przejęciem ruchu. Szczegóły Senior: Gdy `BGW-1` straci wszystkie łącza DCI (`dci-tracking`), zachowując połączenia z fabryką, wycofuje adres `Loopback100` BGW-VIP, więc Leafy `DC-ALPHA` kierują ruch na `BGW-2`. Po restarcie `delay-restore time 300` wstrzymuje rozgłaszanie VIP przez 5 minut, aż IGP/BGP i lokalne tablice MAC/IP w pełni się odbudują. Dopytanie: Co obsługuje odwrotną awarię (utratę wszystkich łączy do Spine)? `evpn multisite fabric-tracking`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak bezpiecznie zaktualizować NX-OS 10.4(x) na BGW-1, BGW-2 oraz ISN-RS-01/02 w EuroForge bez zakłócenia TENANT-ERP VLAN 110?',
          a: 'B1-B2: Aktualizuj jedno urządzenie naraz w jednym ośrodku, płynnie odciążaj ruch przed restartem i odczekaj przed pracami w drugim ośrodku. Szczegóły Senior: Kolejność: (1) Zweryfikuj `OOB` i rezerwę `N-1` (`< 40%`); (2) Zrób `checkpoint` na `BGW-1` w `DC-BETA`; (3) Włącz `bgp graceful-shutdown`, przenosząc ruch na `BGW-2` (`SRLG-FIBER-SOUTH`); (4) Zaktualizuj i zrestartuj `BGW-1` pod osłoną `delay-restore 300`; (5) Odczekaj `48–72 godz.` przed `BGW-2` lub `DC-ALPHA`; (6) Aktualizuj `ISN-RS-01` i `ISN-RS-02` w osobnych oknach, gdyż refleksja EVPN przetrwa utratę jednego RR. Dopytanie: Po co przerwa 48–72 godzin? Aby wychwycić ukryte wycieki pamięci lub usterki optyki w pełnym cyklu produkcyjnym.',
          difficulty: 'Senior'
        },
        {
          q: 'Zarząd kwestionuje budżet na kwartalne ćwiczenia DR-GAMMA, argumentując, że „monitoring pokazuje zielone łącza”. Jak obronisz obowiązkowe testy na żywo?',
          a: 'B1-B2: Zielone kontrolki dowodzą jedynie ciągłości kabli, lecz nigdy nie potwierdzają działania DNS, zapór, replikacji i trasowania w trakcie rzeczywistej awarii. Szczegóły Senior: Wskaż trzy ciche ryzyka niewidoczne dla monitoringu portów: (1) dryf konfiguracji (reguła zapory `TENANT-OT-WMS` dodana w `DC-ALPHA`, pominięta w `DR-GAMMA`), (2) niesprawdzony pod pełnym obciążeniem DR re-grooming optyczny lub policer QoS oraz (3) wygasłe konta serwisowe lub nieaktualne instrukcje wydłużające `RTO` z `15 min` do `6 godz.`. Zestaw koszt 2-godzinnego ćwiczenia z kosztem przestoju zakładu `€85,000/godz.`. Dopytanie: Jak ograniczyć ryzyko w trakcie game-day? Testować na dzierżawcy kanarkowym `TENANT-SHARED` lub w zaplanowanych oknach z gotowym wycofaniem `checkpoint`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ograniczanie awarii BGW i wykonanie wycofania podczas Game-Day',
        objectives: [
          'Zweryfikować `delay-restore time 300`, `evpn multisite dci-tracking` i BGP `maximum-prefix` na BGW Nexus 9000.',
          'Przeprowadzić kontrolowane odciążenie `bgp graceful-shutdown` oraz wycofanie `checkpoint`.'
        ],
        steps: [
          'Sprawdź `evpn multisite dci-tracking` na `Ethernet1/1` (`DCI-CARRIER-A`) i `Ethernet1/2` (`DCI-CARRIER-B`) wraz z `delay-restore time 300`.',
          'Utwórz `checkpoint pre-dci-gameday`, włącz `graceful-shutdown` na `BGW-1` i potwierdź w `show nve multisite dci-links` przejście przepływów `TENANT-ERP` na `BGW-2` bez utraty pakietów.',
          'Wykonaj `rollback running-config checkpoint pre-dci-gameday` i potwierdź czysty powrót `BGW-1` po wygaśnięciu timera.'
        ]
      }
    }
  );
})();
