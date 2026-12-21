// Batch 5D.2C EVPN Multi-Site, DCI & NDFC Expert Masterclass — Module A Localization (14 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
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
      name: 'EVPN Multi-Site, DCI і NDFC: майстер-клас рівня Expert',
      summary:
        'Інженерія рівня Principal для Cisco Nexus 9000 NX-OS 10.3/10.4 EVPN Multi-Site, DCI через Inter-Site Network (ISN), Tenant Routed Multicast (TRM), шифрування CloudSec та оркестрації Cisco Nexus Dashboard Fabric Controller (NDFC) у мультирегіональних ЦОД EuroForge.'
    },
    {
      name: 'EVPN Multi-Site, DCI i NDFC: kurs mistrzowski poziomu Expert',
      summary:
        'Inżynieria poziomu Principal dla Cisco Nexus 9000 NX-OS 10.3/10.4 EVPN Multi-Site, DCI przez Inter-Site Network (ISN), Tenant Routed Multicast (TRM), szyfrowania CloudSec oraz orkiestracji Cisco Nexus Dashboard Fabric Controller (NDFC) w wieloregionalnych centrach danych EuroForge.'
    }
  );

  regSub(
    'cisco',
    'ms-evpn-architecture',
    {
      name: 'Control Plane та архітектура EVPN Multi-Site',
      summary:
        'Межі автономних фабрик, сайт-локальний iBGP проти міжсайтового eBGP EVPN, ізоляція через site-id, Multi-Site проти Multi-Pod/ACI/Flat VXLAN, нюанси RFC 7432/8365/9014 проти NX-OS, андерлей ISN, Route Server проти full-mesh, реоригінація маршрутів BGW VIP/PIP, межі Type 1-5, моделі L2+L3 та L3-only, IR проти TRM, масштабування Anycast проти vPC BGW і підтримувані топології NX-OS 10.3/10.4.'
    },
    {
      name: 'Control Plane i architektura EVPN Multi-Site',
      summary:
        'Granice autonomicznych fabryk, lokalny iBGP vs międzystrefowy eBGP EVPN, izolacja przez site-id, Multi-Site vs Multi-Pod/ACI/Flat VXLAN, niuanse RFC 7432/8365/9014 vs NX-OS, underlay ISN, Route Server vs full-mesh, reoryginacja tras BGW VIP/PIP, zakres Type 1-5, modele L2+L3 i L3-only, IR vs TRM, skalowanie Anycast vs vPC BGW oraz wspierane topologie NX-OS 10.3/10.4.'
    }
  );

  // =========================================================================
  // 1. ms5d2c-arch-single-vs-multisite
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-single-vs-multisite',
    {
      title: 'Єдина розтягнута фабрика EVPN проти автономних фабрик EVPN Multi-Site',
      designBrief:
        'Порівняйте розтягнення єдиної IGP/BGP EVPN-фабрики через міську оптику із термінацією тунелів VXLAN на Border Gateway (BGW) для збереження незалежних доменів відмов, масштабу і змін у DC-ALPHA, DC-BETA та DR-GAMMA.',
      overview:
        'Розширення єдиної фабрики Spine-Leaf VXLAN EVPN між двома дата-центрами виглядає оманливо просто: розтягнути IGP-андерлей, прокласти сесії BGP EVPN Route Reflector поверх темної оптики й дозволити Leaf VTEP інкапсулювати трафік напряму. Проте у продакшені єдина розтягнута фабрика зʼєднує майданчики в один **домен флуду IGP**, одне **дерево multicast/BUM** і одну **повну решітку VTEP**, через що локальний флап лінку або шторм BUM у `DC-ALPHA` перетворюється на аварію у `DC-BETA`. **Cisco VXLAN EVPN Multi-Site** усуває це, зберігаючи кожен ЦОД як автономну фабрику (`DC-ALPHA` site-id `100` / ASN `65100`, `DC-BETA` site-id `200` / ASN `65200`, `DR-GAMMA` site-id `300` / ASN `65300`) і термінуючи VXLAN-тунелі та BGP EVPN на **Border Gateways (BGW)**.',
      keyConcepts: [
        { term: 'Автономна фабрика на кожен майданчик (без спільного IGP)', detail: 'В EVPN Multi-Site `DC-ALPHA` використовує власний IGP (OSPF/IS-IS), PIM RP і локальні петльові адреси VTEP (`10.100.0.0/16`). Ані OSPF LSA, ані `/32` адреси Leaf VTEP не перетинають Inter-Site Network (**ISN**); між сайтами анонсуються лише BGW VIP (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) та опційні PIP.' },
        { term: 'Термінація та реінкапсуляція тунелів VXLAN на BGW', detail: 'У розтягнутій фабриці `ALPHA-LEAF-01` інкапсулює напряму до `BETA-LEAF-01`, створюючи N-квадратну кількість звʼязків VTEP. В EVPN Multi-Site `ALPHA-LEAF-01` надсилає VXLAN лише до `ALPHA-BGW-01/02` (`10.100.100.1`), які декапсулюють і повторно інкапсулюють до `BETA-BGW-01/02` (`10.200.100.1`).' },
        { term: 'Ізоляція BUM та пригнічення ARP', detail: 'Розтягнуті фабрики відкривають кожен Leaf для віддалених ARP/ND-штормів через дорогі канали DCI. EVPN Multi-Site обмежує локальні дерева BUM межами сайту, застосовує **per-site ingress replication** або **TRM** на BGW та зменшує кроссайтову плинність MAC.' },
        { term: 'Незалежні оновлення, обслуговування та радіус ураження', detail: 'Оскільки `DC-ALPHA`, `DC-BETA` та `DR-GAMMA` не ділять IGP чи iBGP Route Reflector, інженери EuroForge можуть оновлювати NX-OS на Spine у `DC-ALPHA` без ризику нестабільності control plane у `DC-BETA` чи `DR-GAMMA`.' }
      ],
      architectureDetails: [
        {
          title: 'Порівняння меж пересилання: розтягнута фабрика проти EVPN Multi-Site',
          detail: 'ASCII-порівняння архітектур:\n```\nA) Single Stretched Fabric (Coupled Blast Radius)\n  [ALPHA-LEAF-01] ====== Direct End-to-End VXLAN + Shared IGP/PIM ======> [BETA-LEAF-01]\n  (Shared IGP LSAs, N*M VTEP tunnels, remote BUM floods hit every rack)\n\nB) EVPN Multi-Site Autonomous Fabrics (EuroForge Reference)\n  DC-ALPHA (site-id 100, AS 65100)       ISN (L3 Only)        DC-BETA (site-id 200, AS 65200)\n  [ALPHA-LEAF-01]--VXLAN-->[ALPHA-BGW-01/02]==VXLAN(VIP)==>[BETA-BGW-01/02]--VXLAN-->[BETA-LEAF-01]\n                            10.100.100.1                     10.200.100.1\n```'
        },
        {
          title: 'Захист апаратного масштабу таблиці NVE-партнерів',
          detail: 'Кожен ASIC Nexus 9000 Leaf має скінченну апаратну таблицю NVE peer (зазвичай 512–1 024 записів залежно від платформи/релізу). Розтягування єдиної фабрики на три сайти по 200 Leaf вичерпало б 600 записів NVE на кожному Leaf. EVPN Multi-Site приховує всі віддалені Leaf за Anycast BGW VIP (`10.200.100.1`, `10.230.100.1`), обмежуючи таблицю NVE на Leaf локальним сайтом.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `evpn multisite border-gateway` на Spine або Leaf, які не мають фізичних DCI/ISN-аплінків або досяжності виділеного `loopback100` VIP; помилкове розміщення BGW на вузлах без апаратної підтримки VXLAN-to-VXLAN реінкапсуляції спричинить тихий дроп трафіку для розтягнутого `TENANT-ERP` L2VNI `10110`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть знімок NX-OS `checkpoint pre-ms-arch` на `ALPHA-BGW-01/02` до активації Multi-Site, тримайте сусідів DCI eBGP EVPN у `shutdown`, доки досяжність VIP (`10.100.100.1` <-> `10.200.100.1`) не пройде jumbo-MTU пінг, та миттєво ізолюйте проблемний сайт командою `neighbor <isn-rs-ip> shutdown` або `rollback running-config checkpoint pre-ms-arch`.'
        }
      ],
      cliTitles: [
        'Перевірка локальної ізоляції VTEP та термінації BGW VIP на ALPHA-BGW-01 (Simulated evidence)',
        'Базова конфігурація автономного Multi-Site Border Gateway на ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` показує Site ID `100` (`Up`), `show nve interface nve 1 detail` підтверджує `Source-Interface: loopback0 (10.100.0.11)` і `Multi-Site BGW Interface: loopback100 (10.100.100.1)`, а `show nve peers` відображає віддалені сайти `DC-BETA` (`10.200.100.1`) і `DR-GAMMA` (`10.230.100.1`) лише через BGW VIP.',
      comparisonTable: {
        title: 'Єдина розтягнута фабрика EVPN проти Cisco EVPN Multi-Site',
        headers: ['Архітектурний вимір', 'Єдина розтягнута фабрика EVPN', 'EVPN Multi-Site (модель EuroForge)'],
        rows: [
          ['Межа IGP-андерлею', 'Один спільний домен OSPF/IS-IS через DCI', 'Незалежний IGP у кожному ЦОД (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`)'],
          ['Термінація тунелів VXLAN', 'Наскрізна Leaf-to-Leaf через WAN/DCI', '2-етапна: Leaf -> локальний BGW VIP -> віддалений BGW VIP -> Leaf'],
          ['Споживання таблиці NVE', 'Росте пропорційно сумі всіх Leaf усіх сайтів', 'Обмежено локальними Leaf + BGW VIP віддалених сайтів'],
          ['Радіус флуду BUM / Multicast', 'Події BUM/PIM сайту A одразу бʼють по сайту B', 'Локалізовано на сайті; BGW фільтрують і реплікують через DCI'],
          ['Звʼязаність Control Plane', 'Спільні iBGP RR і єдиний ASN', 'Локальний iBGP/RR відокремлений від міжсайтового eBGP EVPN'],
          ['Ізоляція змін та оновлень', 'Високий ризик регресій між сайтами', 'Автономне обслуговування та оновлення NX-OS на кожному сайті']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-LEAF-01 додає PIP віддалених Leaf з DC-BETA безпосередньо до `show nve peers`, що переповнює NVE та викликає асиметричні втрати',
          causes: [
            'Сесію DCI BGP EVPN налаштували напряму між Spine або без `peer-type fabric-external` на `ALPHA-BGW-01/02`, оминувши реоригінацію BGW.',
            'Андерлей пропустив `/32` маршрути `loopback0` Leaf із `DC-BETA` через ISN замість анонсу лише BGW VIP.'
          ],
          resolution: [
            'Додайте `peer-type fabric-external` під `address-family l2vpn evpn` для всіх сусідів ISN/DCI eBGP на `ALPHA-BGW-01/02` і `BETA-BGW-01/02`.',
            'Налаштуйте вихідні prefix-list до ISN, що дозволяють лише BGW VIP (`10.100.100.1/32`) та PIP (`10.100.0.11-12/32`), блокуючи витік Leaf VTEP `/32`.'
          ]
        },
        {
          symptom: 'Трафік розтягнутого TENANT-ERP зникає на 3 хвилини після перезавантаження ALPHA-BGW-01 під час обслуговування',
          causes: [
            'Таймер `delay-restore time` виставлено некоректно відносно часу збіжності внутрішнього IGP/BGP EVPN.',
            'DCI-лінки піднялися раніше, ніж `ALPHA-BGW-01` отримав локальні EVPN-маршрути `TENANT-ERP` від `ALPHA-SPINE-01/02`.'
          ],
          resolution: [
            'Перевірте `delay-restore time 300` (відкалібрований до повної збіжності IGP/BGP сайту) під `evpn multisite border-gateway 100` разом із `fabric-tracking` і `dci-tracking`.',
            'Переконайтеся у `show evpn multisite border-gateway`, що зворотний відлік `Delay-Restore` завершується лише після переходу iBGP EVPN сесій Spine у стан `Established`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чому великі підприємства уникають розтягування єдиної фабрики VXLAN EVPN між кількома ЦОД поверх темної оптики?', a: 'B1-B2: Розтягування однієї фабрики обʼєднує всі майданчики в спільний домен відмови, де збій IGP чи широкомовний шторм вражає всі ЦОД. Деталі Senior: Розтягнута фабрика має спільний андерлей IGP, спільне дерево BUM/multicast і прямі тунелі Leaf-to-Leaf через DCI, що роздуває таблиці NVE peer, переносить ARP/BUM через WAN і звʼязує оновлення ПЗ між сайтами. Уточнення: Що замінює тунелі Leaf-to-Leaf в EVPN Multi-Site? Двоетапна термінація VXLAN через Anycast VIP шлюзів BGW (`10.100.100.1` <-> `10.200.100.1`).', difficulty: 'Foundation' },
        { q: 'Як EVPN Multi-Site відокремлює DC-ALPHA (ASN 65100) від DC-BETA (ASN 65200) на рівнях андерлею та оверлею?', a: 'B1-B2: Кожен сайт має власну внутрішню маршрутизацію і взаємодіє з іншими лише через Border Gateway. Деталі Senior: Внутрішній OSPF/IS-IS та `/32` адреси Leaf VTEP лишаються всередині сайту; ISN маршрутизує лише VIP і PIP шлюзів BGW. В оверлеї локальні iBGP EVPN сесії працюють в `ASN 65100` / `65200`, а BGW будують eBGP EVPN через ISN із `peer-type fabric-external` для реоригінації маршрутів. Уточнення: Чи потрібні інтерфейси VXLAN NVE на маршрутизаторах ISN? Ні, ISN виконує чистий L3 IP-транзит.', difficulty: 'Intermediate' },
        { q: 'Що відбувається з апаратним масштабом VTEP на ALPHA-LEAF-01, коли EuroForge додає DR-GAMMA та четвертий регіон?', a: 'B1-B2: Комутатори Leaf узагалі не бачать віддалених Leaf, тому їхні таблиці VTEP лишаються компактними. Деталі Senior: Оскільки `BETA-BGW-01/02` і `GAMMA-BGW-01/02` реоригінують EVPN-маршрути з next-hop у вигляді своїх VIP (`10.200.100.1`, `10.230.100.1`), а `ALPHA-BGW-01/02` повторно реоригінують їх локально з `10.100.100.1`, `ALPHA-LEAF-01` бачить лише `10.100.100.1` як єдиний віддалений VTEP для всіх зовнішніх сайтів. Уточнення: Яка команда підтверджує приховування віддалених Leaf? `show nve peers` на `ALPHA-LEAF-01`.', difficulty: 'Senior' },
        { q: 'Команда застосунків вимагає субмілісекундного L2 vMotion між DC-ALPHA і DC-BETA та стверджує, що реінкапсуляція на BGW додає критичну затримку. Як ви відповісте?', a: 'B1-B2: Пересилання на BGW виконується апаратними ASIC за мікросекунди, тоді як затримка в оптиці визначається швидкістю світла. Деталі Senior: Nexus 9300-FX2/FX3/GX BGW виконують декапсуляцію і повторну інкапсуляцію VXLAN на швидкості лінії (~1–3 мкс), що мізерно порівняно з ~5 мкс/км затримки поширення сигналу в метро/WAN-оптиці. Якщо RTT перевищує допуски vMotion (наприклад >10 мс), потрібна зміна архітектури на L3-only або реплікацію СЗД незалежно від Multi-Site. Уточнення: Коли краще обрати L3-only (`TENANT-OT-WMS`) замість розтягнутого L2 (`TENANT-ERP`)? Завжди, коли застосунки не потребують спільної IP-підмережі між сайтами.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування меж автономних сайтів та розрахунок економії таблиці NVE',
        objectives: ['Обчислити скорочення таблиці NVE peer у 3 сайтах EuroForge за рахунок агрегації через BGW VIP', 'Перевірити ізоляцію префіксів андерлею між DC-ALPHA та ISN'],
        steps: [
          'Маючи 120 Leaf у DC-ALPHA, 100 Leaf у DC-BETA та 40 Leaf у DR-GAMMA, порахуйте кількість NVE peer на `ALPHA-LEAF-01` для єдиної розтягнутої фабрики проти EVPN Multi-Site.',
          'Складіть prefix-list на `ALPHA-BGW-01` у бік ISN, який пропускає `10.100.100.1/32` та `10.100.0.11/32` і блокує `10.100.0.100/24` Leaf VTEP.',
          'Перевірте через `show evpn multisite border-gateway` (simulated), що site-id `100` активує `loopback100` як Anycast VIP.'
        ]
      }
    },
    {
      title: 'Pojedyncza rozciągnięta fabryka EVPN vs autonomiczne fabryki EVPN Multi-Site',
      designBrief:
        'Porównaj rozciągnięcie jednej fabryki IGP/BGP EVPN przez światłowody miejskie z terminacją tuneli VXLAN na Border Gateway (BGW), aby zachować niezależne domeny awarii, skali i zmian w DC-ALPHA, DC-BETA oraz DR-GAMMA.',
      overview:
        'Rozciągnięcie pojedynczej fabryki Spine-Leaf VXLAN EVPN między dwoma centrami danych wygląda zwodniczo prosto: rozciągnąć underlay IGP, przedłużyć sesje BGP EVPN Route Reflector po ciemnym włóknie i pozwolić przełącznikom Leaf VTEP enkapsulować ruch bezpośrednio. W produkcji jednak taka fabryka łączy lokalizacje w jedną **domenę zalewania IGP**, jedno **drzewo multicast/BUM** oraz jedną **siatkę VTEP**, przez co drgnięcie światłowodu lub burza BUM w `DC-ALPHA` wywołuje awarię w `DC-BETA`. **Cisco VXLAN EVPN Multi-Site** rozwiązuje ten problem, utrzymując każdy ośrodek jako autonomiczną fabrykę (`DC-ALPHA` site-id `100` / ASN `65100`, `DC-BETA` site-id `200` / ASN `65200`, `DR-GAMMA` site-id `300` / ASN `65300`) oraz terminując tunele VXLAN i sesje BGP EVPN na **Border Gateways (BGW)**.',
      keyConcepts: [
        { term: 'Autonomiczna fabryka na lokalizację (brak wspólnego IGP)', detail: 'W EVPN Multi-Site `DC-ALPHA` uruchamia własny IGP (OSPF/IS-IS), PIM RP oraz lokalne adresy loopback VTEP (`10.100.0.0/16`). Ani pakiety LSA OSPF, ani adresy `/32` Leaf VTEP nie przechodzą przez Inter-Site Network (**ISN**); między ośrodkami rozgłaszane są wyłącznie BGW VIP (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) i opcjonalne PIP.' },
        { term: 'Terminacja i reenkapsulacja tuneli VXLAN na BGW', detail: 'W rozciągniętej fabryce `ALPHA-LEAF-01` enkapsuluje bezpośrednio do `BETA-LEAF-01`, wymuszając N-kwadratową liczbę relacji VTEP. W EVPN Multi-Site `ALPHA-LEAF-01` wysyła VXLAN wyłącznie do `ALPHA-BGW-01/02` (`10.100.100.1`), które dekapsulują i ponownie enkapsulują ruch do `BETA-BGW-01/02` (`10.200.100.1`).' },
        { term: 'Izolacja BUM i tłumienie ARP', detail: 'Rozciągnięte fabryki wystawiają każdy Leaf na zdalne burze ARP/ND przez kosztowne łącza DCI. EVPN Multi-Site lokalizuje drzewa BUM wewnątrz lokalizacji, egzekwuje **per-site ingress replication** lub **TRM** na BGW i ogranicza wpływ rotacji MAC.' },
        { term: 'Niezależne aktualizacje, serwis i promień rażenia', detail: 'Ponieważ `DC-ALPHA`, `DC-BETA` i `DR-GAMMA` nie współdzielą IGP ani iBGP Route Reflector, inżynierowie EuroForge mogą aktualizować NX-OS na Spine w `DC-ALPHA` bez ryzyka niestabilności control plane w `DC-BETA` czy `DR-GAMMA`.' }
      ],
      architectureDetails: [
        {
          title: 'Porównanie granic przekazywania: rozciągnięta fabryka vs EVPN Multi-Site',
          detail: 'Porównanie architektur ASCII:\n```\nA) Single Stretched Fabric (Coupled Blast Radius)\n  [ALPHA-LEAF-01] ====== Direct End-to-End VXLAN + Shared IGP/PIM ======> [BETA-LEAF-01]\n  (Shared IGP LSAs, N*M VTEP tunnels, remote BUM floods hit every rack)\n\nB) EVPN Multi-Site Autonomous Fabrics (EuroForge Reference)\n  DC-ALPHA (site-id 100, AS 65100)       ISN (L3 Only)        DC-BETA (site-id 200, AS 65200)\n  [ALPHA-LEAF-01]--VXLAN-->[ALPHA-BGW-01/02]==VXLAN(VIP)==>[BETA-BGW-01/02]--VXLAN-->[BETA-LEAF-01]\n                            10.100.100.1                     10.200.100.1\n```'
        },
        {
          title: 'Ochrona sprzętowej skali tablicy sąsiadów NVE',
          detail: 'Każdy układ ASIC Nexus 9000 Leaf ma skończoną sprzętową tablicę NVE peer (zwykle 512–1024 wpisów zależnie od platformy/wydania). Rozciągnięcie jednej fabryki na trzy ośrodki po 200 Leaf zużyłoby 600 wpisów NVE na każdym Leaf. EVPN Multi-Site ukrywa zdalne Leafy za Anycast BGW VIP (`10.200.100.1`, `10.230.100.1`), utrzymując tablicę NVE na Leaf w skali lokalnej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj `evpn multisite border-gateway` na Spine ani Leaf pozbawionych fizycznych łączy DCI/ISN lub osiągalności dedykowanego `loopback100` VIP; umieszczenie roli BGW na układach niewspierających sprzętowej reenkapsulacji VXLAN-to-VXLAN powoduje ciche odrzucanie ruchu dla rozciągniętego `TENANT-ERP` L2VNI `10110`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Utwórz migawkę NX-OS `checkpoint pre-ms-arch` na `ALPHA-BGW-01/02` przed aktywacją Multi-Site, utrzymuj sąsiadów DCI eBGP EVPN w stanie `shutdown` do czasu przejścia testu ping jumbo-MTU między VIP (`10.100.100.1` <-> `10.200.100.1`) i natychmiast izoluj wadliwą lokalizację przez `neighbor <isn-rs-ip> shutdown` lub `rollback running-config checkpoint pre-ms-arch`.'
        }
      ],
      cliTitles: [
        'Weryfikacja izolacji lokalnych VTEP i terminacji BGW VIP na ALPHA-BGW-01 (Simulated evidence)',
        'Bazowa konfiguracja autonomicznego Multi-Site Border Gateway na ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` raportuje Site ID `100` (`Up`), `show nve interface nve 1 detail` wykazuje `Source-Interface: loopback0 (10.100.0.11)` i `Multi-Site BGW Interface: loopback100 (10.100.100.1)`, a `show nve peers` wskazuje zdalne ośrodki `DC-BETA` (`10.200.100.1`) oraz `DR-GAMMA` (`10.230.100.1`) wyłącznie przez BGW VIP.',
      comparisonTable: {
        title: 'Pojedyncza rozciągnięta fabryka EVPN vs Cisco EVPN Multi-Site',
        headers: ['Kryterium architektoniczne', 'Rozciągnięta fabryka EVPN', 'EVPN Multi-Site (model EuroForge)'],
        rows: [
          ['Zasięg underlay IGP', 'Jedna wspólna domena OSPF/IS-IS przez DCI', 'Niezależny IGP w każdym DC (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`)'],
          ['Terminacja tuneli VXLAN', 'Bezpośrednio Leaf-to-Leaf przez WAN/DCI', 'Dwuetapowo: Leaf -> lokalny BGW VIP -> zdalny BGW VIP -> Leaf'],
          ['Zużycie tablicy NVE peer', 'Rośnie z sumą wszystkich Leaf we wszystkich DC', 'Ograniczone do lokalnych Leaf + zdalnych BGW VIP'],
          ['Promień rażenia BUM / Multicast', 'Zdarzenia BUM/PIM z Site A uderzają w Site B', 'Zamknięte w lokalizacji; BGW filtrują i replikują przez DCI'],
          ['Sprzężenie Control Plane', 'Wspólne iBGP RR i jeden ASN', 'Lokalny iBGP/RR odseparowany od międzystrefowego eBGP EVPN'],
          ['Izolacja zmian i aktualizacji', 'Wysokie ryzyko regresji między ośrodkami', 'Autonomiczny serwis i aktualizacje NX-OS per lokalizacja']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-LEAF-01 instaluje adresy PIP zdalnych Leaf z DC-BETA bezpośrednio w `show nve peers`, zwiększając zużycie NVE i powodując asymetryczne straty',
          causes: [
            'Sesję DCI BGP EVPN zestawiono bezpośrednio między Spine lub bez `peer-type fabric-external` na `ALPHA-BGW-01/02`, omijając reoryginację BGW.',
            'Underlay przepuścił trasy `/32` `loopback0` Leaf z `DC-BETA` przez ISN zamiast rozgłaszać tylko BGW VIP.'
          ],
          resolution: [
            'Skonfiguruj `peer-type fabric-external` w `address-family l2vpn evpn` dla wszystkich sąsiadów ISN/DCI eBGP na `ALPHA-BGW-01/02` i `BETA-BGW-01/02`.',
            'Zastosuj wychodzące listy prefiksów do ISN przepuszczające wyłącznie BGW VIP (`10.100.100.1/32`) oraz PIP (`10.100.0.11-12/32`), blokując wycieki Leaf VTEP `/32`.'
          ]
        },
        {
          symptom: 'Ruch rozciągniętego TENANT-ERP zanika na 3 minuty po restarcie ALPHA-BGW-01 podczas prac serwisowych',
          causes: [
            'Parametr `delay-restore time` ma niewłaściwą wartość względem czasu konwergencji lokalnego IGP/BGP EVPN.',
            'Łącza DCI podniosły się zanim `ALPHA-BGW-01` pobrał lokalne trasy EVPN `TENANT-ERP` z `ALPHA-SPINE-01/02`.'
          ],
          resolution: [
            'Zweryfikuj `delay-restore time 300` (skalibrowany pod pełną zbieżność IGP/BGP ośrodka) pod `evpn multisite border-gateway 100` wraz z `fabric-tracking` i `dci-tracking`.',
            'Sprawdź w `show evpn multisite border-gateway`, czy odliczanie `Delay-Restore` kończy się dopiero po ustaleniu sesji iBGP EVPN ze Spine.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Dlaczego przedsiębiorstwa unikają rozciągania pojedynczej fabryki VXLAN EVPN między centrami danych po ciemnym włóknie?', a: 'B1-B2: Rozciągnięcie jednej fabryki spina wszystkie ośrodki w jedną domenę awarii, gdzie awaria IGP lub burza rozgłoszeniowa dotyka każdego DC. Szczegóły Senior: Rozciągnięta fabryka dzieli ten sam underlay IGP, drzewo BUM/multicast oraz bezpośrednie tunele Leaf-to-Leaf przez DCI, co obciąża sprzętowe tablice NVE, przesyła ARP/BUM przez WAN i wiąże aktualizacje oprogramowania między lokalizacjami. Pytanie uzupełniające: Co zastępuje tunelowanie Leaf-to-Leaf w EVPN Multi-Site? Dwuetapowa terminacja VXLAN przez Anycast VIP bram BGW (`10.100.100.1` <-> `10.200.100.1`).', difficulty: 'Foundation' },
        { q: 'Jak EVPN Multi-Site oddziela DC-ALPHA (ASN 65100) od DC-BETA (ASN 65200) w warstwach underlay i overlay?', a: 'B1-B2: Każda lokalizacja prowadzi własny routing wewnętrzny i komunikuje się z innymi wyłącznie przez bramy BGW. Szczegóły Senior: Wewnętrzny OSPF/IS-IS oraz adresy `/32` Leaf VTEP pozostają w obrębie lokalizacji; ISN trasuje wyłącznie VIP i PIP bram BGW. W warstwie overlay lokalne sesje iBGP EVPN działają w `ASN 65100` / `65200`, a BGW zestawiają eBGP EVPN przez ISN z `peer-type fabric-external` do reoryginacji tras. Pytanie uzupełniające: Czy routery ISN wymagają interfejsów VXLAN NVE? Nie, ISN to czysty tranzyt IP L3.', difficulty: 'Intermediate' },
        { q: 'Co dzieje się ze skalowaniem sprzętowym VTEP na ALPHA-LEAF-01, gdy EuroForge dodaje DR-GAMMA i czwarty region?', a: 'B1-B2: Przełączniki Leaf nie widzą zdalnych Leafów, więc ich tablice VTEP pozostają małe. Szczegóły Senior: Ponieważ `BETA-BGW-01/02` i `GAMMA-BGW-01/02` reoryginują trasy EVPN z next-hopem ustawionym na własne VIP (`10.200.100.1`, `10.230.100.1`), a `ALPHA-BGW-01/02` reoryginują je lokalnie jako `10.100.100.1`, `ALPHA-LEAF-01` widzi jedynie `10.100.100.1` dla wszystkich zdalnych lokalizacji. Pytanie uzupełniające: Jakim poleceniem potwierdzisz ukrycie zdalnych Leafów? `show nve peers` na `ALPHA-LEAF-01`.', difficulty: 'Senior' },
        { q: 'Zespół aplikacji żąda submilisekundowego L2 vMotion między DC-ALPHA a DC-BETA i twierdzi, że reenkapsulacja na BGW wprowadza niedopuszczalne opóźnienie. Jak odpowiesz?', a: 'B1-B2: Przekazywanie na BGW odbywa się w układach ASIC w mikrosekundy, natomiast o opóźnieniu DCI decyduje prędkość światła w światłowodzie. Szczegóły Senior: Bramy Nexus 9300-FX2/FX3/GX wykonują dekapsulację i ponowną enkapsulację VXLAN z prędkością łącza (~1–3 µs), co jest pomijalne wobec ~5 µs/km propagacji w światłowodzie miejskim/WAN. Jeśli RTT przekracza tolerancję vMotion (np. >10 ms), konieczne jest przeprojektowanie na L3-only lub replikację pamięci masowej niezależnie od wyboru Multi-Site. Pytanie uzupełniające: Kiedy wybrać model L3-only (`TENANT-OT-WMS`) zamiast rozciągniętego L2 (`TENANT-ERP`)? Zawsze, gdy aplikacje nie wymagają współdzielonej podsieci IP między ośrodkami.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt granic autonomicznych ośrodków i redukcja tablic NVE',
        objectives: ['Obliczyć oszczędność wpisów NVE peer w 3 lokalizacjach EuroForge przez agregację BGW VIP', 'Zweryfikować izolację prefiksów underlay między DC-ALPHA a ISN'],
        steps: [
          'Przy 120 Leaf w DC-ALPHA, 100 Leaf w DC-BETA i 40 Leaf w DR-GAMMA policz liczbę sąsiadów NVE na `ALPHA-LEAF-01` w rozciągniętej fabryce vs EVPN Multi-Site.',
          'Przygotuj prefix-list na `ALPHA-BGW-01` w stronę ISN przepuszczającą `10.100.100.1/32` i `10.100.0.11/32`, a blokującą `10.100.0.100/24` Leaf VTEP.',
          'Sprawdź przez `show evpn multisite border-gateway` (simulated), że site-id `100` aktywuje `loopback100` jako Anycast VIP.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. ms5d2c-arch-local-vs-intersite-cp
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-local-vs-intersite-cp',
    {
      title: 'Сайт-локальний Control Plane (iBGP/RR) проти міжсайтового eBGP EVPN Control Plane',
      designBrief:
        'Побудуйте дворівневу ієрархію MP-BGP EVPN: локальні iBGP Route Reflector в AS 65100/65200/65300 у парі з міжсайтовими eBGP EVPN-сесіями, позначеними `peer-type fabric-external`.',
      overview:
        'Ключова перевага **Cisco EVPN Multi-Site** — суворе розмежування між **внутрішньосайтовим** і **міжсайтовим** control plane. Всередині `DC-ALPHA` (`ASN 65100`) шлюзи `ALPHA-BGW-01` і `ALPHA-BGW-02` працюють як звичайні EVPN-клієнти, що мають **iBGP**-сесії зі Spine-рефлекторами `ALPHA-SPINE-01/02`. У напрямку ISN до `ISN-RS-01/02` (`ASN 65099`) або безпосередньо до `BETA-BGW-01/02` (`ASN 65200`) ці ж BGW виступають як **eBGP EVPN**-вузли з командою `peer-type fabric-external`. Саме це ключове слово сигналізує NX-OS про межу Multi-Site, вмикаючи реоригінацію маршрутів, тегування Site-ID та переписування ASN у Route Target.',
      keyConcepts: [
        { term: 'Сайт-локальний iBGP EVPN через Spine Route Reflector', detail: 'Всередині `DC-ALPHA` (`ASN 65100`) Leaf і BGW встановлюють iBGP `l2vpn evpn` сесії з `ALPHA-SPINE-01/02`. Spine зберігають стандартну поведінку RR (`next-hop` не змінюється) і передають `send-community extended`, залишаючи PIP локальних Leaf незмінними.' },
        { term: 'Міжсайтовий eBGP EVPN і `peer-type fabric-external`', detail: 'На BGW у бік ISN під `address-family l2vpn evpn` обовʼязково задається `peer-type fabric-external` (разом з `ebgp-multihop` для пірингу через loopback). Без `peer-type fabric-external` NX-OS вважає eBGP-сусіда внутрішнім вузлом фабрики та не виконує VIP-реоригінацію й split-horizon.' },
        { term: 'Автоматичне переписування RT ASN (`rewrite-evpn-rt-asn`)', detail: 'Оскільки `DC-ALPHA` (`ASN 65100`), `DC-BETA` (`ASN 65200`) і `DR-GAMMA` (`ASN 65300`) мають різні ASN, автогенеровані Route Target (`65100:10110`) не збігатимуться з `65200:10110` без вирівнювання. Увімкнення `rewrite-evpn-rt-asn` або явних уніфікованих RT (наприклад `route-target both 65000:10110`) узгоджує імпорт.' },
        { term: 'Відділення внутрішнього eBGP Clos від міжсайтового eBGP DCI', detail: 'Навіть якщо сайт усередині працює на eBGP Clos (RFC 7938), Multi-Site BGW чітко розрізняють внутрішніх сусідів (`fabric-internal`) і зовнішніх DCI-сусідів (`peer-type fabric-external`).' }
      ],
      architectureDetails: [
        {
          title: 'Дворівнева ієрархія EVPN Control Plane у EuroForge',
          detail: 'ASCII-схема пірингу BGP EVPN:\n```\n  [ALPHA-LEAF-01] <--- iBGP EVPN (AS 65100) ---> [ALPHA-SPINE-01/02 (RR)]\n                                                         |\n                                                iBGP EVPN (AS 65100)\n                                                         |\n                                                         v\n  [ALPHA-BGW-01/02] <-- eBGP EVPN (fabric-external) --> [ISN-RS-01/02 (AS 65099)]\n                                                         |\n                                                eBGP EVPN (fabric-external)\n                                                         v\n                                                 [BETA-BGW-01/02 (AS 65200)]\n```'
        },
        {
          title: 'Явні уніфіковані Route Target проти `rewrite-evpn-rt-asn`',
          detail: 'У топологіях зі стороннім Route Server (`ISN-RS-01/02` в `ASN 65099`) команда `rewrite-evpn-rt-asn` може переписати `65100:10110` на `65099:10110` на проміжному вузлі й зламати імпорт у `DC-BETA`. Найкраща практика в EuroForge з Route Server — задавати **явні спільні RT** (наприклад `65000:50100` для VRF `TENANT-ERP` та `65000:10110` для L2VNI `10110`).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не забувайте `send-community extended` на локальних iBGP RR або міжсайтових eBGP EVPN сесіях; втрата extended community видаляє Route Target, Encapsulation Type (`VXLAN`), Router MAC і атрибути Multi-Site, тихо ламаючи віддалене пересилання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час зміни `peer-type fabric-external` або політик RT на `ALPHA-BGW-01` спершу протестуйте зміни з мʼякою реконфігурацією на `ALPHA-BGW-02`, відстежуючи кількість маршрутів у `show bgp l2vpn evpn` на `ALPHA-BGW-01`. У разі небажаного відкликання маршрутів поверніться через `no peer-type fabric-external` або `checkpoint pre-cp-change`.'
        },
        { term: 'Передумова та ризик', title: 'Передумова та ризик', detail: 'Передумова: перевірте окремі локальні кластерні ID RR і міжмайданчикові eBGP ASN до встановлення пірінгу BGW; операційний ризик: змішування локальних iBGP і міжмайданчикових eBGP-сесій може спричинити витік next-hop через DCI.' }
      ],
      cliTitles: [
        'Конфігурація локального iBGP RR та міжсайтового eBGP EVPN на ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка типів сесій Control Plane та реоригінованих маршрутів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn neighbors 10.255.99.11` підтверджує `Peer-type: fabric-external` і узгоджену можливість `Extended community`, а `show bgp l2vpn evpn vni 10110` показує локальні маршрути `DC-ALPHA` від `10.100.0.1` поряд із віддаленими маршрутами `DC-BETA` / `DR-GAMMA` від `10.255.99.11`.',
      comparisonTable: {
        title: 'Сайт-локальний iBGP EVPN проти міжсайтового eBGP EVPN',
        headers: ['Атрибут Control Plane', 'Сайт-локальний iBGP (Leaf <-> Spine RR)', 'Міжсайтовий eBGP (BGW <-> ISN-RS / Remote BGW)'],
        rows: [
          ['Autonomous System', 'Єдиний ASN сайту (`65100`, `65200` або `65300`)', 'Окремі ASN на кожен сайт + `65099` на ISN-RS'],
          ['Параметр `peer-type` NX-OS', 'Типовий (`fabric-internal`)', 'Обовʼязковий `peer-type fabric-external`'],
          ['Обробка Next-Hop', 'Не змінюється Spine RR (вказує на Leaf VTEP PIP)', 'Реоригінується BGW на Anycast VIP (`10.100.100.1`)'],
          ['Узгодження Route Target', 'Auto RT (`ASN:VNI`) збігається локально', 'Явний спільний RT (`65000:VNI`) або `rewrite-evpn-rt-asn`'],
          ['Запобігання петлям', 'BGP `Originator-ID` і `Cluster-List`', 'BGP `AS_PATH` + EVPN Multi-Site `Site-ID`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесія BGP EVPN між ALPHA-BGW-01 та ISN-RS-01 перебуває в Established, але MAC-адреси DC-BETA не зʼявляються у L2RIB ALPHA-LEAF-01',
          causes: [
            'На сусіді `ISN-RS-01` у `ALPHA-BGW-01` пропущено `peer-type fabric-external`, через що реоригінація Multi-Site не спрацьовує.',
            'Автоматичні Route Target (`65200:10110` проти `65100:10110`) не збігаються через `ASN 65099` без явних спільних RT або `rewrite-evpn-rt-asn`.'
          ],
          resolution: [
            'Переконайтеся, що `peer-type fabric-external` задано для всіх міжсайтових eBGP EVPN сусідів на кожному BGW.',
            'Стандартизуйте явний `route-target both 65000:10110` під `evpn -> vni 10110 l2` і `route-target both 65000:50100` під `vrf context TENANT-ERP` на всіх сайтах.'
          ]
        },
        {
          symptom: 'ALPHA-BGW-01 відкидає EVPN-оновлення від BETA-BGW-01 після транзиту через ISN-RS-01 через AS-path або втрату extended community',
          causes: [
            'Забули `send-community extended` на `ISN-RS-01` або одному із сусідів BGW eBGP.',
            'Якщо сайти помилково повторно використали однаковий ASN, eBGP відхиляє маршрути з власним ASN без `allowas-in`.'
          ],
          resolution: [
            'Увімкніть `send-community extended` у двосторонньому порядку на кожному сусіді `l2vpn evpn`.',
            'Використовуйте унікальні ASN на сайт (`65100`, `65200`, `65300`) і перевірте `show bgp l2vpn evpn <prefix>` на наявність RT та Encap:VXLAN.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Яку точну функцію виконує `peer-type fabric-external` на Border Gateway у Cisco NX-OS?', a: 'B1-B2: Воно позначає сусіда eBGP EVPN як перетин межі сайту, змушуючи BGW перетворювати внутрішні маршрути VTEP на маршрути Multi-Site. Деталі Senior: Без `peer-type fabric-external` NX-OS вважає сесію внутрішнім пірингом Clos і лишає next-hop локального Leaf PIP замість реоригінації з Anycast VIP BGW та семантикою Site-ID. Уточнення: Чи слід ставити `peer-type fabric-external` на iBGP-сесії до Spine? Ні, внутрішні сесії мають лишатися `fabric-internal`.', difficulty: 'Foundation' },
        { q: 'Чому EuroForge призначає окремі BGP ASN (`65100`, `65200`, `65300`, `65099`) кожному сайту та Route Server ISN?', a: 'B1-B2: Унікальні ASN дають BGP змогу природно виявляти петлі маршрутизації між сайтами через `AS_PATH`. Деталі Senior: Різні ASN сайтів забезпечують чистий захист від петель eBGP через `ISN-RS-01/02` без `allowas-in`, а також дають зрозумілі межі політик BGP і чисту ізоляцію фабрик у NDFC. Уточнення: Що трапляється з `route-target auto` за різних ASN? Auto-RT містять локальний ASN (`65100:10110` проти `65200:10110`), тому потрібні явні спільні RT або `rewrite-evpn-rt-asn`.', difficulty: 'Intermediate' },
        { q: 'Чому `rewrite-evpn-rt-asn` безпечний при прямому пірингу BGW-to-BGW, але ризикований за наявності ISN Route Server (`ASN 65099`) посередині?', a: 'B1-B2: Route Server у проміжному ASN може переписати RT на власний ASN, якщо не контролювати політику, і зірвати імпорт на цільовому сайті. Деталі Senior: Коли `ALPHA-BGW-01` надсилає `65100:10110` із `rewrite-evpn-rt-asn` до `ISN-RS-01` (`AS 65099`), RT змінюється під `65099:10110`; без симетричного переписування на `BETA-BGW-01` маршрут буде відкинутий. Явні спільні RT (як `65000:10110`) повністю прибирають цю неоднозначність. Уточнення: Чи потрібні VRF `TENANT-ERP` на `ISN-RS-01`? Ні, достатньо `retain route-target all` під `l2vpn evpn`.', difficulty: 'Senior' },
        { q: 'Який збій control plane виникне, якщо на ALPHA-BGW-01 або ISN-RS-01 відсутня команда `retain route-target all`?', a: 'B1-B2: BGP відкидає EVPN-маршрути для всіх тенантних VNI, не налаштованих локально на маршрутизаторі, зупиняючи їх поширення. Деталі Senior: Типово BGP EVPN фільтрує вхідні маршрути, чиї RT не збігаються з локальним VRF або L2VNI. Оскільки `ISN-RS-01` не має тенантних VRF/VNI, без `retain route-target all` він мовчки знищує всі маршрути від BGW. Уточнення: Який RFC-механізм дозволяє оптимізувати це без втрати потрібних RT? RFC 4684 Route Target Constraint (`rtfilter`).', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування дворівневих сесій iBGP/eBGP EVPN на ALPHA-BGW-01',
        objectives: ['Розмежувати внутрішній RR-піринг і `fabric-external` ISN-піринг', 'Перевірити збереження EVPN RT через ASN 65099'],
        steps: [
          'Складіть повний блок `router bgp 65100` для `ALPHA-BGW-01` з пірингом до `ALPHA-SPINE-01/02` (iBGP) і `ISN-RS-01/02` (eBGP `fabric-external`).',
          'Поясніть, чому `retain route-target all` потрібен на `ALPHA-BGW-01` навіть за наявності `TENANT-ERP` локально.',
          'Простежте маршрут Type-2 MAC/IP від `BETA-LEAF-01` (`AS 65200`) через `ISN-RS-01` (`AS 65099`) до `ALPHA-BGW-01` (`AS 65100`) і вкажіть `AS_PATH` та `RT` на кожному кроці.'
        ]
      }
    },
    {
      title: 'Lokalny Control Plane (iBGP/RR) vs międzystrefowy Control Plane eBGP EVPN',
      designBrief:
        'Zaprojektuj dwupoziomową hierarchię MP-BGP EVPN: lokalne iBGP Route Reflector wewnątrz AS 65100/65200/65300 w połączeniu z międzystrefowymi sesjami eBGP EVPN oznaczonymi `peer-type fabric-external`.',
      overview:
        'Fundamentalną zaletą **Cisco EVPN Multi-Site** jest ścisłe rozdzielenie **wewnątrzośrodkowego** i **międzyośrodkowego** control plane. Wewnątrz `DC-ALPHA` (`ASN 65100`) bramy `ALPHA-BGW-01` i `ALPHA-BGW-02` działają jak standardowi klienci EVPN zestawiający sesje **iBGP** z reflektorami tras `ALPHA-SPINE-01/02`. Od strony ISN w kierunku `ISN-RS-01/02` (`ASN 65099`) lub bezpośrednio do `BETA-BGW-01/02` (`ASN 65200`) te same bramy BGW pracują jako węzły **eBGP EVPN** z opcją `peer-type fabric-external`. To jedno słowo kluczowe informuje NX-OS o granicy Multi-Site, wyzwalając reoryginację tras, tagowanie Site-ID i przepisywanie ASN w Route Target.',
      keyConcepts: [
        { term: 'Lokalna siatka iBGP EVPN przez Spine Route Reflector', detail: 'W `DC-ALPHA` (`ASN 65100`) przełączniki Leaf i BGW utrzymują sesje iBGP `l2vpn evpn` do `ALPHA-SPINE-01/02`. Spine zachowują standardowe działanie RR (bez zmiany `next-hop`) i przekazują `send-community extended`, utrzymując lokalne PIP Leafów.' },
        { term: 'Międzyośrodkowy eBGP EVPN i `peer-type fabric-external`', detail: 'Na BGW od strony ISN pod `address-family l2vpn evpn` wymagane jest `peer-type fabric-external` (oraz `ebgp-multihop` przy sesjach loopback). Bez `peer-type fabric-external` NX-OS traktuje sesję eBGP jak wewnętrzne łącze Clos i nie wykonuje reoryginacji VIP ani split-horizon.' },
        { term: 'Automatyczne przepisywanie RT ASN (`rewrite-evpn-rt-asn`)', detail: 'Ponieważ `DC-ALPHA` (`ASN 65100`), `DC-BETA` (`ASN 65200`) i `DR-GAMMA` (`ASN 65300`) mają różne ASN, automatyczne Route Target (`65100:10110`) nie pasują do `65200:10110` bez wyrównania. Użycie `rewrite-evpn-rt-asn` lub jawnych ujednoliconych RT (`route-target both 65000:10110`) zapewnia spójny import.' },
        { term: 'Rozdzielenie wewnętrznego eBGP Clos od międzystrefowego eBGP DCI', detail: 'Nawet jeśli fabryka wewnątrz działa na eBGP Clos (RFC 7938), bramy BGW odróżniają sąsiadów wewnętrznych (`fabric-internal`) od zewnętrznych sąsiadów DCI (`peer-type fabric-external`).' }
      ],
      architectureDetails: [
        {
          title: 'Dwupoziomowa hierarchia EVPN Control Plane w EuroForge',
          detail: 'Hierarchia sąsiedztw BGP EVPN ASCII:\n```\n  [ALPHA-LEAF-01] <--- iBGP EVPN (AS 65100) ---> [ALPHA-SPINE-01/02 (RR)]\n                                                         |\n                                                iBGP EVPN (AS 65100)\n                                                         |\n                                                         v\n  [ALPHA-BGW-01/02] <-- eBGP EVPN (fabric-external) --> [ISN-RS-01/02 (AS 65099)]\n                                                         |\n                                                eBGP EVPN (fabric-external)\n                                                         v\n                                                 [BETA-BGW-01/02 (AS 65200)]\n```'
        },
        {
          title: 'Jawne ujednolicone Route Target vs `rewrite-evpn-rt-asn`',
          detail: 'W topologiach z zewnętrznym Route Serverem (`ISN-RS-01/02` w `ASN 65099`) opcja `rewrite-evpn-rt-asn` może przepisać `65100:10110` na `65099:10110`, przerywając import w `DC-BETA`. Najlepszą praktyką EuroForge z Route Serverami są **jawne wspólne RT** (np. `65000:50100` dla VRF `TENANT-ERP` i `65000:10110` dla L2VNI `10110`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie pomijaj `send-community extended` na lokalnych sesjach iBGP RR ani międzystrefowych sesjach eBGP EVPN; usunięcie extended community wycina Route Target, Encapsulation Type (`VXLAN`), Router MAC i atrybuty Multi-Site, powodując ciche awarie przekazywania.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Modyfikując `peer-type fabric-external` lub polityki RT na `ALPHA-BGW-01`, wprowadź zmiany najpierw na `ALPHA-BGW-02`, obserwując liczbę tras w `show bgp l2vpn evpn` na `ALPHA-BGW-01`. W razie wycofania tras wróć przez `no peer-type fabric-external` lub `checkpoint pre-cp-change`.'
        },
        { term: 'Warunek wstępny i ryzyko', title: 'Warunek wstępny i ryzyko', detail: 'Warunek wstępny: zweryfikuj oddzielne lokalne cluster-id RR oraz międzylokalizacyjne ASN eBGP przed zestawieniem sesji BGW; ryzyko operacyjne: mieszanie lokalnych iBGP i międzylokalizacyjnych eBGP może ujawnić lokalne next-hop VTEP przez DCI.' }
      ],
      cliTitles: [
        'Konfiguracja lokalnego iBGP RR i międzystrefowego eBGP EVPN na ALPHA-BGW-01 (Simulated evidence)',
        'Weryfikacja typów sesji Control Plane i reoryginowanych ścieżek tras (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn neighbors 10.255.99.11` potwierdza `Peer-type: fabric-external` oraz negocjację `Extended community`, a `show bgp l2vpn evpn vni 10110` wyświetla lokalne trasy `DC-ALPHA` z `10.100.0.1` obok zdalnych tras `DC-BETA` / `DR-GAMMA` z `10.255.99.11`.',
      comparisonTable: {
        title: 'Lokalny iBGP EVPN vs międzystrefowy eBGP EVPN Control Plane',
        headers: ['Atrybut Control Plane', 'Lokalny iBGP (Leaf <-> Spine RR)', 'Międzystrefowy eBGP (BGW <-> ISN-RS / Remote BGW)'],
        rows: [
          ['Autonomous System', 'Jednolity ASN lokalizacji (`65100`, `65200` lub `65300`)', 'Odrębne ASN na ośrodek + `65099` dla ISN-RS'],
          ['Ustawienie `peer-type` NX-OS', 'Domyślne (`fabric-internal`)', 'Wymagane `peer-type fabric-external`'],
          ['Obsługa Next-Hop', 'Bez zmian przez Spine RR (wskazuje na Leaf VTEP PIP)', 'Reoryginowany przez BGW do Anycast VIP (`10.100.100.1`)'],
          ['Uzgodnienie Route Target', 'Auto RT (`ASN:VNI`) pasuje lokalnie', 'Jawny wspólny RT (`65000:VNI`) lub `rewrite-evpn-rt-asn`'],
          ['Zapobieganie pętlom', 'BGP `Originator-ID` i `Cluster-List`', 'BGP `AS_PATH` + EVPN Multi-Site `Site-ID`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja BGP EVPN między ALPHA-BGW-01 a ISN-RS-01 jest w stanie Established, lecz adresy MAC z DC-BETA nie trafiają do L2RIB ALPHA-LEAF-01',
          causes: [
            'Pominięto `peer-type fabric-external` na sąsiedzie `ISN-RS-01` w `ALPHA-BGW-01`, co blokuje reoryginację Multi-Site.',
            'Automatyczne Route Target (`65200:10110` vs `65100:10110`) nie pasują przez `ASN 65099` bez jawnych wspólnych RT lub `rewrite-evpn-rt-asn`.'
          ],
          resolution: [
            'Upewnij się, że `peer-type fabric-external` jest ustawiony na wszystkich międzystrefowych sąsiadach eBGP EVPN każdego BGW.',
            'Ujednolić jawny `route-target both 65000:10110` pod `evpn -> vni 10110 l2` oraz `route-target both 65000:50100` pod `vrf context TENANT-ERP` we wszystkich trzech ośrodkach.'
          ]
        },
        {
          symptom: 'ALPHA-BGW-01 odrzuca aktualizacje EVPN z BETA-BGW-01 po przejściu przez ISN-RS-01 z powodu AS-path lub braku extended community',
          causes: [
            'Pominięto `send-community extended` na `ISN-RS-01` lub jednym z sąsiadów BGW eBGP.',
            'Gdyby lokalizacje omyłkowo współdzieliły ten sam ASN, eBGP odrzuca trasy zawierające własny ASN bez `allowas-in`.'
          ],
          resolution: [
            'Potwierdź dwukierunkowe `send-community extended` na każdym sąsiedzie `l2vpn evpn`.',
            'Stosuj unikalne ASN na ośrodek (`65100`, `65200`, `65300`) i sprawdź w `show bgp l2vpn evpn <prefix>` obecność RT oraz Encap:VXLAN.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Jaką dokładną funkcję pełni `peer-type fabric-external` na Border Gateway w Cisco NX-OS?', a: 'B1-B2: Oznacza sąsiada eBGP EVPN jako przekraczającego granicę ośrodka, dzięki czemu BGW tłumaczy trasy wewnętrznych VTEP na trasy Multi-Site. Szczegóły Senior: Bez `peer-type fabric-external` NX-OS traktuje sesję eBGP jak wewnętrzny peering Clos i pozostawia next-hop lokalnego Leaf PIP zamiast reoryginować trasy z Anycast VIP BGW oraz semantyką Site-ID. Pytanie uzupełniające: Czy `peer-type fabric-external` wolno stosować na wewnętrznych sesjach iBGP do Spine? Nie, wewnętrzne sesje muszą pozostać `fabric-internal`.', difficulty: 'Foundation' },
        { q: 'Dlaczego EuroForge przydziela odrębne BGP ASN (`65100`, `65200`, `65300`, `65099`) każdemu ośrodkowi i serwerom tras ISN?', a: 'B1-B2: Unikalne ASN pozwalają BGP naturalnie wykrywać pętle między ośrodkami poprzez `AS_PATH`. Szczegóły Senior: Odrębne ASN zapewniają czyste wykrywanie pętli eBGP przez `ISN-RS-01/02` bez obchodzenia `allowas-in`, przejrzyste granice polityk BGP oraz czytelną separację fabryk w NDFC. Pytanie uzupełniające: Co dzieje się z automatycznymi Route Target (`route-target auto`) przy różnych ASN? Auto-RT zawierają lokalny ASN (`65100:10110` vs `65200:10110`), dlatego wymagane są jawne wspólne RT lub `rewrite-evpn-rt-asn`.', difficulty: 'Intermediate' },
        { q: 'Dlaczego `rewrite-evpn-rt-asn` działa bezpiecznie w bezpośrednim peeringu BGW-to-BGW, ale jest ryzykowne z ISN Route Serverami (`ASN 65099`) pośrodku?', a: 'B1-B2: Route Server w pośrednim ASN może przepisać RT na własny ASN, przerywając import w docelowym ośrodku. Szczegóły Senior: Gdy `ALPHA-BGW-01` wysyła `65100:10110` z `rewrite-evpn-rt-asn` do `ISN-RS-01` (`AS 65099`), RT dopasowuje się do `65099:10110`; bez symetrycznego przepisywania na `BETA-BGW-01` trasa zostanie odrzucona. Jawne wspólne RT (np. `65000:10110`) eliminują zależność od ASN na Route Serverach. Pytanie uzupełniające: Czy `ISN-RS-01` wymaga lokalnej konfiguracji VRF `TENANT-ERP`? Nie, wystarczy `retain route-target all` pod `l2vpn evpn`.', difficulty: 'Senior' },
        { q: 'Jaka awaria control plane wystąpi, jeśli na ALPHA-BGW-01 lub ISN-RS-01 zabraknie `retain route-target all`?', a: 'B1-B2: BGP odrzuci trasy EVPN dla każdego VNI najemcy nieistniejącego lokalnie na tym routerze, zatrzymując propagację. Szczegóły Senior: Domyślnie BGP EVPN odrzuca przychodzące trasy, których RT nie pasuje do lokalnego VRF lub L2VNI. Ponieważ `ISN-RS-01` nie ma żadnych VRF/VNI najemców, brak `retain route-target all` powoduje ciche filtrowanie wszystkich tras na Route Serverze. Pytanie uzupełniające: Który mechanizm RFC optymalizuje to później bez gubienia potrzebnych RT? RFC 4684 Route Target Constraint (`rtfilter`).', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja dwupłaszczyznowych sesji iBGP/eBGP EVPN na ALPHA-BGW-01',
        objectives: ['Rozdzielić wewnętrzny peering RR od zewnętrznego `fabric-external` ISN', 'Zweryfikować zachowanie EVPN RT przez ASN 65099'],
        steps: [
          'Zapisz pełny blok `router bgp 65100` dla `ALPHA-BGW-01` z peeringiem do `ALPHA-SPINE-01/02` (iBGP) oraz `ISN-RS-01/02` (eBGP `fabric-external`).',
          'Wyjaśnij, dlaczego `retain route-target all` jest wymagane na `ALPHA-BGW-01` nawet przy lokalnie skonfigurowanym `TENANT-ERP`.',
          'Prześledź trasę Type-2 MAC/IP z `BETA-LEAF-01` (`AS 65200`) przez `ISN-RS-01` (`AS 65099`) do `ALPHA-BGW-01` (`AS 65100`), wypisując `AS_PATH` i `RT` na każdym skoku.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. ms5d2c-arch-site-id-boundaries
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-site-id-boundaries',
    {
      title: 'Ідентифікатори Multi-Site (site-id), ізоляція EVPN-області та межі доменів відмови',
      designBrief:
        'Дослідіть, як 48-бітний `site-id` обʼєднує пари BGW (`100`, `200`, `300`), забезпечує DF-контроль BUM без петель та окреслює межі маршрутизаційних і L2-відмов.',
      overview:
        'Коли в одному ЦОД працюють два активні Border Gateway (`ALPHA-BGW-01` та `ALPHA-BGW-02`), вони ділять спільний Anycast VIP (`10.100.100.1`), але незалежно будують піринг із віддаленими сайтами. Без спільного **Multi-Site Identifier (`site-id`)** вони могли б переоголошувати реоригіновані маршрути один одного назад у `DC-ALPHA` або відправляти віддалений BUM-трафік назад у `DR-GAMMA`. Призначення `evpn multisite border-gateway 100` обом шлюзам обʼєднує їх у єдиний логічний домен Multi-Site з детермінованим **захистом від петель** та **ізоляцією домену відмови**.',
      keyConcepts: [
        { term: '48-бітна ідентичність Site-ID (`1` .. `2,814,749,767,110,655`)', detail: 'У NX-OS 10.4(x) `evpn multisite border-gateway <ms-id>` приймає 48-бітне число (часто узгоджене з номером сайту, як `100`, `200`, `300`). Усі BGW одного фізичного сайту **повинні** мати однаковий `site-id`, тоді як різні сайти — унікальний.' },
        { term: 'Multi-Site Designated Forwarder (DF) і Split-Horizon', detail: 'Для розтягнутого L2VNI `10110` кілька BGW у `DC-ALPHA` (`site-id 100`) узгоджують пересилання BUM через вибір **DF** (Type-4 Ethernet Segment), щоб лише один BGW інʼєктував або реплікував BUM — без дублювання кадрів.' },
        { term: 'Фільтрація маршрутів Control Plane за Site-ID', detail: 'BGW кодують свій `site-id` у реоригінованих атрибутах EVPN (та маршрутах Type-4 ES). Якщо `ALPHA-BGW-02` отримує через `ISN-RS-01` маршрут, що виник із `site-id 100` (`ALPHA-BGW-01`), він розпізнає власний `site-id` і відхиляє повернення в `DC-ALPHA`.' },
        { term: 'Семантика меж домену відмови', detail: 'Межі `site-id` збігаються з трьома периметрами відмов: (1) локальний IGP/PIM, (2) межа локальних VTEP PIP та (3) відстеження стану лінків (`fabric-tracking` проти `dci-tracking`), що захищає `DC-BETA` від внутрішніх збоїв Spine у `DC-ALPHA`.' }
      ],
      architectureDetails: [
        {
          title: 'Область дії Site-ID та модель захисту від петель між BGW',
          detail: 'ASCII-карта меж Site-ID:\n```\n  DC-ALPHA (site-id 100)                 DC-BETA (site-id 200)\n  +----------------------------------+   +----------------------------------+\n  | [ALPHA-BGW-01]    [ALPHA-BGW-02] |   | [BETA-BGW-01]     [BETA-BGW-02]  |\n  |  VIP:10.100.100.1  VIP:10.100... |   |  VIP:10.200.100.1  VIP:10.200... |\n  |  BUM DF=Active     BUM DF=Backup |   |  BUM DF=Active     BUM DF=Backup |\n  +---------|---------------|--------+   +---------|---------------|--------+\n            |               |                      |               |\n            +=======[ISN-RS-01/02 (site-id mismatch -> accept)]====+\n  *ALPHA-BGW-02 drops routes tagged site-id 100 from ISN-RS-01 (No hair-pin loop!)*\n```'
        },
        {
          title: 'Відстеження стану лінків (`fabric-tracking` проти `dci-tracking`)',
          detail: 'BGW мусить знати, чи ізольований він від власної фабрики, чи від DCI. Маркування аплінків до Spine командою `evpn multisite fabric-tracking`, а лінків ISN — `evpn multisite dci-tracking` дає NX-OS змогу автоматично опустити Multi-Site VIP (`loopback100`), якщо **всі** лінки DCI або **всі** лінки фабрики впадуть.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не задавайте однаковий `site-id` для BGW у двох різних дата-центрах (`DC-ALPHA` і `DC-BETA`) та не допускайте різних `site-id` (`100` проти `101`) на `ALPHA-BGW-01` та `ALPHA-BGW-02` зі спільним VIP `10.100.100.1`. Дублікат між сайтами знищить міжсайтову досяжність, а розбіжність всередині сайту викличе дублікати BUM і флапінг MAC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Оскільки зміна `evpn multisite border-gateway <id>` скидає стан NVE Multi-Site, перевірте таблицю `site-id` в IPAM/NDFC заздалегідь. Якщо на резервному BGW задано невірний `site-id`, спершу покладіть його DCI-інтерфейси (`shutdown`), виправте `evpn multisite border-gateway 100`, перевірте `show evpn multisite border-gateway` і лише потім виконайте `no shutdown`.'
        }
      ],
      cliTitles: [
        'Налаштування Site-ID 100 із Fabric-Tracking і DCI-Tracking на ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка стану трекінгу Multi-Site та вибору DF на L2VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` та `dci-links` показують `Eth1/1-2` і `Eth1/49-50` у стані `Up`, утримуючи `loopback100` (`10.100.100.1`) активним, а `show bgp l2vpn evpn route-type 4` підтверджує маршрути Type-4 із `site-id 100` для вибору Multi-Site DF.',
      comparisonTable: {
        title: 'Сигнатури збоїв при невірному налаштуванні Site-ID',
        headers: ['Сценарій', 'Першопричина помилки', 'Вплив на Control / Data Plane'],
        rows: [
          ['Коректний розподіл EuroForge', 'ALPHA=`100`, BETA=`200`, GAMMA=`300`', 'Чисте прийняття міжсайтових маршрутів; один DF на сайт для BUM'],
          ['Дублікат `site-id` між сайтами', 'ALPHA=`100` і BETA=`100`', 'BGW вважають віддалені маршрути локальною петлею і відкидають їх'],
          ['Різні `site-id` в одному сайті', 'ALPHA-BGW-01=`100`, ALPHA-BGW-02=`101`', 'Подвійний DF, дублікати BUM і флапінг MAC на `10.100.100.1`'],
          ['Відсутній `dci-tracking` на DCI', 'Усі лінки DCI впали, а `loopback100` лишився Up', 'Локальний трафік `DC-ALPHA` хешується на ізольований BGW у blackhole']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Дублювання broadcast/ARP-пакетів і постійні попередження про переміщення MAC у DC-ALPHA для розтягнутого L2VNI 10110',
          causes: [
            '`ALPHA-BGW-01` (`site-id 100`) і `ALPHA-BGW-02` (`site-id 101`) налаштовані з різними Site ID.',
            'Обидва BGW обирають себе DF для різних Site ID та одночасно інʼєктують однакові віддалені BUM-кадри в `DC-ALPHA`.'
          ],
          resolution: [
            'Виконайте `show evpn multisite border-gateway` на обох BGW і переконайтеся у збігу Site ID `100`.',
            'Уніфікуйте `evpn multisite border-gateway 100` та підтвердьте єдиний статус DF через `show bgp l2vpn evpn route-type 4`.'
          ]
        },
        {
          symptom: '50% втрати пакетів від Leaf DC-ALPHA до хостів TENANT-ERP у DC-BETA при падінні всіх ISN-аплінків на ALPHA-BGW-01',
          causes: [
            'Фізичні інтерфейси у бік DCI на `ALPHA-BGW-01` не мають `evpn multisite dci-tracking`.',
            '`ALPHA-BGW-01` продовжує анонсувати Anycast VIP `10.100.100.1/32` в IGP `DC-ALPHA` попри повну відсутність шляхів DCI.'
          ],
          resolution: [
            'Додайте `evpn multisite dci-tracking` на всі батьківські DCI/ISN інтерфейси `ALPHA-BGW-01/02`.',
            'Перевірте, поклавши DCI-лінки одного BGW, що `loopback100` (`10.100.100.1`) негайно зникає з OSPF/IS-IS `DC-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чому ALPHA-BGW-01 та ALPHA-BGW-02 повинні мати однаковий `site-id 100`, а DC-BETA — `site-id 200`?', a: 'B1-B2: BGW в одному ЦОД ділять спільний `site-id`, щоб працювати як один логічний шлюз, а різні ЦОД потребують унікальних ID для обміну маршрутами. Деталі Senior: Спільний `site-id 100` дає змогу `ALPHA-BGW-01/02` обирати DF для BUM split-horizon і відкидати петльові оновлення з `ISN-RS-01`, що походять із їхнього ж сайту. Окремий `site-id 200` на `DC-BETA` дозволяє приймати міжсайтові маршрути. Уточнення: Який діапазон `site-id` підтримує NX-OS 10.4? Від 1 до 2,814,749,767,110,655 (48 біт).', difficulty: 'Foundation' },
        { q: 'Як `evpn multisite fabric-tracking` і `evpn multisite dci-tracking` запобігають тихому blackholing?', a: 'B1-B2: Вони контролюють аплінки до Spine і DCI та вимикають Anycast VIP шлюзу, якщо він втратив усі шляхи з одного боку. Деталі Senior: Оскільки обидва BGW анонсують `10.100.100.1/32`, ізольований від DCI `ALPHA-BGW-01` все одно притягував би половину трафіку `ALPHA-LEAF-01`, якби `dci-tracking` не знімав `loopback100`. Так само `fabric-tracking` опускає `loopback100` при втраті всіх аплінків до Spine. Уточнення: Які команди перевіряють стан відстеження? `show nve multisite dci-links` і `show nve multisite fabric-links`.', difficulty: 'Intermediate' },
        { q: 'Навіщо NX-OS анонсує маршрути EVPN Type-4 між Multi-Site BGW, якщо до BGW не підключено жодного сервера по vPC/ESI?', a: 'B1-B2: BGW використовують маршрути Type-4 Ethernet Segment для узгодження того, хто з них обробляє BUM-трафік сайту. Деталі Senior: Навіть коли сервери підʼєднані лише до Leaf, пара Anycast BGW у `DC-ALPHA` формує віртуальний Interconnect ES (похідний від `site-id 100` / VIP). Обмін Type-4 ES забезпечує детермінований вибір Designated Forwarder на VNI без дублювання BUM. Уточнення: Чи бере `DC-BETA` участь у виборі DF для `DC-ALPHA`? Ні, вибір DF обмежений межами одного `site-id`.', difficulty: 'Senior' },
        { q: 'Під час часткової відмови, коли DCI-лінки на ALPHA-BGW-01/02 лишаються активними, але fabric-tracking лінки до Spine впали лише на ALPHA-BGW-01, як відновлюється трафік?', a: 'B1-B2: `ALPHA-BGW-01` опускає свій VIP і припиняє приймати трафік із `DC-BETA`, переводячи все на `ALPHA-BGW-02`. Деталі Senior: Коли всі `fabric-tracking` лінки падають на `ALPHA-BGW-01`, NX-OS знімає Multi-Site VIP (`loopback100`) і відкликає `10.100.100.1/32` з ISN. Віддалені BGW (`BETA-BGW-01/02`) миттєво звужують ECMP-шлях на `10.100.100.1` лише на `ALPHA-BGW-02` (`10.100.0.12`). Уточнення: Навіщо разом із трекінгом налаштовують `delay-restore time`? Щоб притримати повернення `loopback100` після відновлення лінку до повного перенавчання iBGP EVPN від Spine.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка меж Site-ID та перемикання DCI-Tracking',
        objectives: ['Перевірити поведінку відкликання VIP при `fabric-tracking` та `dci-tracking`', 'Проаналізувати обмін Type-4 ES між BGW одного сайту'],
        steps: [
          'Перевірте шаблони `ALPHA-BGW-01` і `ALPHA-BGW-02`, щоб підтвердити спільний `evpn multisite border-gateway 100` і `10.100.100.1/32`.',
          'Простежте поведінку `loopback100`, якщо `Eth1/49` і `Eth1/50` (`dci-tracking`) обидва перейдуть у стан `down` на `ALPHA-BGW-01`.',
          'Підтвердьте, що `ALPHA-LEAF-01` переводить увесь трафік до `10.100.100.1` на `ALPHA-BGW-02` після вилучення `loopback100` з локального IGP.'
        ]
      }
    },
    {
      title: 'Identyfikatory Multi-Site (site-id), izolacja zakresu EVPN i granice domen awarii',
      designBrief:
        'Przeanalizuj, jak 48-bitowy `site-id` grupuje pary BGW (`100`, `200`, `300`), wymusza bezpętlowe przekazywanie BUM przez DF i wyznacza granice awarii routingu oraz L2.',
      overview:
        'Gdy w jednym ośrodku działają dwie aktywne bramy Border Gateway (`ALPHA-BGW-01` i `ALPHA-BGW-02`), współdzielą one Anycast VIP (`10.100.100.1`), lecz niezależnie zestawiają sesje ze zdalnymi lokalizacjami. Bez wspólnego **Multi-Site Identifier (`site-id`)** bramy te mogłyby rozgłaszać nawzajem reoryginowane trasy z powrotem do `DC-ALPHA` lub odsyłać zdalny ruch BUM do `DR-GAMMA`. Przypisanie `evpn multisite border-gateway 100` obu węzłom scala je w jedną logiczną domenę Multi-Site z deterministyczną **ochroną przed pętlami** i **izolacją domeny awarii**.',
      keyConcepts: [
        { term: '48-bitowa tożsamość Site-ID (`1` .. `2,814,749,767,110,655`)', detail: 'W NX-OS 10.4(x) polecenie `evpn multisite border-gateway <ms-id>` przyjmuje wartość 48-bitową (często powiązaną z numerem ośrodka, np. `100`, `200`, `300`). Wszystkie BGW w tej samej lokalizacji **muszą** mieć identyczny `site-id`, natomiast różne ośrodki — unikalny.' },
        { term: 'Multi-Site Designated Forwarder (DF) i Split-Horizon', detail: 'Dla rozciągniętego L2VNI `10110` bramy BGW w `DC-ALPHA` (`site-id 100`) koordynują ruch BUM przez elekcję **DF** (trasa Type-4 Ethernet Segment), dzięki czemu tylko jedna brama na ośrodek przekazuje ruch BUM — bez duplikacji ramek.' },
        { term: 'Filtrowanie tras Control Plane według Site-ID', detail: 'Bramy BGW kodują swój `site-id` w reoryginowanych atrybutach EVPN (oraz trasach Type-4 ES). Gdy `ALPHA-BGW-02` otrzyma przez `ISN-RS-01` trasę z `site-id 100` (`ALPHA-BGW-01`), rozpoznaje własny `site-id` i odrzuca wstrzyknięcie jej z powrotem do `DC-ALPHA`.' },
        { term: 'Semantyka granic domeny awarii', detail: 'Granice `site-id` pokrywają się z trzema obwodami awarii: (1) lokalny IGP/PIM, (2) granica lokalnych VTEP PIP oraz (3) śledzenie stanu łączy (`fabric-tracking` vs `dci-tracking`), chroniąc `DC-BETA` przed awariami Spine wewnątrz `DC-ALPHA`.' }
      ],
      architectureDetails: [
        {
          title: 'Zasięg Site-ID i model ochrony przed pętlami między BGW',
          detail: 'Mapa granic Site-ID ASCII:\n```\n  DC-ALPHA (site-id 100)                 DC-BETA (site-id 200)\n  +----------------------------------+   +----------------------------------+\n  | [ALPHA-BGW-01]    [ALPHA-BGW-02] |   | [BETA-BGW-01]     [BETA-BGW-02]  |\n  |  VIP:10.100.100.1  VIP:10.100... |   |  VIP:10.200.100.1  VIP:10.200... |\n  |  BUM DF=Active     BUM DF=Backup |   |  BUM DF=Active     BUM DF=Backup |\n  +---------|---------------|--------+   +---------|---------------|--------+\n            |               |                      |               |\n            +=======[ISN-RS-01/02 (site-id mismatch -> accept)]====+\n  *ALPHA-BGW-02 drops routes tagged site-id 100 from ISN-RS-01 (No hair-pin loop!)*\n```'
        },
        {
          title: 'Śledzenie stanu łączy (`fabric-tracking` vs `dci-tracking`)',
          detail: 'Brama BGW musi wiedzieć, czy straciła łączność z własną fabryką, czy z DCI. Oznaczenie łączy do Spine przez `evpn multisite fabric-tracking` oraz łączy ISN przez `evpn multisite dci-tracking` pozwala NX-OS automatycznie wyłączyć Multi-Site VIP (`loopback100`), gdy padną **wszystkie** łącza DCI lub **wszystkie** łącza fabryki.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie ustawiaj tego samego `site-id` na BGW w dwóch różnych centrach danych (`DC-ALPHA` i `DC-BETA`) ani różnych `site-id` (`100` vs `101`) na `ALPHA-BGW-01` i `ALPHA-BGW-02` dzielących VIP `10.100.100.1`. Duplikat między ośrodkami zrywa łączność międzystrefową, a rozbieżność w tym samym ośrodku wywołuje duplikację BUM i fluktuacje MAC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Ponieważ zmiana `evpn multisite border-gateway <id>` resetuje stan NVE Multi-Site, zweryfikuj przydział `site-id` w IPAM/NDFC przed wdrożeniem. W razie błędnego `site-id` na zapasowym BGW najpierw wyłącz jego porty DCI (`shutdown`), popraw `evpn multisite border-gateway 100`, sprawdź `show evpn multisite border-gateway` i przywróć porty przez `no shutdown`.'
        }
      ],
      cliTitles: [
        'Konfiguracja Site-ID 100 z Fabric-Tracking i DCI-Tracking na ALPHA-BGW-01 (Simulated evidence)',
        'Inspekcja stanu śledzenia Multi-Site i elekcji DF na L2VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` i `dci-links` raportują `Eth1/1-2` oraz `Eth1/49-50` jako `Up`, utrzymując aktywność `loopback100` (`10.100.100.1`), a `show bgp l2vpn evpn route-type 4` potwierdza trasy Type-4 niosące `site-id 100` dla deterministycznej elekcji DF.',
      comparisonTable: {
        title: 'Sygnatury awarii błędnej konfiguracji Site-ID',
        headers: ['Scenariusz', 'Przyczyna błędu', 'Skutek w Control / Data Plane'],
        rows: [
          ['Poprawny przydział EuroForge', 'ALPHA=`100`, BETA=`200`, GAMMA=`300`', 'Prawidłowa akceptacja tras; pojedynczy DF na ośrodek dla BUM'],
          ['Duplikat `site-id` między DC', 'ALPHA=`100` i BETA=`100`', 'BGW odrzucają zdalne trasy jako pętlę z tego samego ośrodka'],
          ['Niezgodny `site-id` w jednym DC', 'ALPHA-BGW-01=`100`, ALPHA-BGW-02=`101`', 'Podwójny DF, duplikaty BUM i fluktuacje MAC na `10.100.100.1`'],
          ['Brak `dci-tracking` na łączach DCI', 'Wszystkie łącza DCI padły, `loopback100` nadal Up', 'Lokalny ruch `DC-ALPHA` trafia do odciętego BGW i wpada w czarną dziurę']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zduplikowane pakiety broadcast/ARP oraz ciągłe alerty przenoszenia MAC w DC-ALPHA dla rozciągniętego L2VNI 10110',
          causes: [
            '`ALPHA-BGW-01` (`site-id 100`) i `ALPHA-BGW-02` (`site-id 101`) skonfigurowano z różnymi Site ID.',
            'Obie bramy wybierają siebie jako DF dla osobnych Site ID i równolegle wstrzykują identyczne ramki BUM do `DC-ALPHA`.'
          ],
          resolution: [
            'Sprawdź `show evpn multisite border-gateway` na obu `ALPHA-BGW`, potwierdzając identyczny Site ID `100`.',
            'Ujednolić `evpn multisite border-gateway 100` oraz zweryfikuj pojedynczego DF w `show bgp l2vpn evpn route-type 4`.'
          ]
        },
        {
          symptom: '50% strat pakietów z Leafów DC-ALPHA do hostów TENANT-ERP w DC-BETA po utracie wszystkich łączy ISN na ALPHA-BGW-01',
          causes: [
            'Interfejsy DCI na `ALPHA-BGW-01` nie mają `evpn multisite dci-tracking`.',
            '`ALPHA-BGW-01` nadal rozgłasza Anycast VIP `10.100.100.1/32` do IGP `DC-ALPHA` mimo braku ścieżek DCI.'
          ],
          resolution: [
            'Dodaj `evpn multisite dci-tracking` na wszystkich fizycznych interfejsach DCI/ISN w `ALPHA-BGW-01/02`.',
            'Przetestuj wyłączając łącza DCI jednego BGW i potwierdzając natychmiastowe wycofanie `loopback100` (`10.100.100.1`) z OSPF/IS-IS `DC-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Dlaczego ALPHA-BGW-01 i ALPHA-BGW-02 muszą mieć dokładnie ten sam `site-id 100`, podczas gdy DC-BETA używa `site-id 200`?', a: 'B1-B2: Bramy BGW w tym samym DC współdzielą `site-id`, aby działać jak jedna brama logiczna, a inne DC wymagają unikalnych ID do wymiany tras. Szczegóły Senior: Wspólny `site-id 100` pozwala `ALPHA-BGW-01/02` przeprowadzać elekcję DF dla BUM split-horizon i odrzucać zapętlone aktualizacje z `ISN-RS-01` pochodzące z własnego ośrodka. Odrębny `site-id 200` w `DC-BETA` umożliwia akceptację tras międzystrefowych. Pytanie uzupełniające: Jaki zakres `site-id` obsługuje NX-OS 10.4? Od 1 do 2 814 749 767 110 655 (48 bitów).', difficulty: 'Foundation' },
        { q: 'Jak `evpn multisite fabric-tracking` i `evpn multisite dci-tracking` zapobiegają cichemu blackholingowi?', a: 'B1-B2: Monitorują łącza do Spine i DCI oraz wyłączają Anycast VIP bramy po utracie wszystkich ścieżek z jednej strony. Szczegóły Senior: Ponieważ oba BGW rozgłaszają `10.100.100.1/32`, odcięty od DCI `ALPHA-BGW-01` nadal przyciągałby połowę ruchu `ALPHA-LEAF-01`, gdyby `dci-tracking` nie wycofał `loopback100`. Analogicznie `fabric-tracking` zdejmuje `loopback100` przy utracie wszystkich łączy do Spine. Pytanie uzupełniające: Które polecenia weryfikują stan śledzenia? `show nve multisite dci-links` oraz `show nve multisite fabric-links`.', difficulty: 'Intermediate' },
        { q: 'Dlaczego NX-OS rozgłasza trasy EVPN Type-4 między Multi-Site BGW, skoro do BGW nie są podpięte żadne serwery vPC/ESI?', a: 'B1-B2: Bramy BGW używają tras Type-4 Ethernet Segment do uzgodnienia, która z nich obsługuje ruch BUM dla ośrodka. Szczegóły Senior: Nawet gdy serwery łączą się tylko do Leafów, para Anycast BGW w `DC-ALPHA` tworzy wirtualny Interconnect ES (wyliczany z `site-id 100` / VIP). Wymiana Type-4 ES zapewnia deterministyczną elekcję DF per VNI bez duplikacji BUM. Pytanie uzupełniające: Czy `DC-BETA` uczestniczy w elekcji DF dla `DC-ALPHA`? Nie, elekcja DF jest ograniczona do jednego `site-id`.', difficulty: 'Senior' },
        { q: 'Podczas rozszczepienia, w którym łącza DCI pozostają aktywne na ALPHA-BGW-01/02, lecz łącza fabric-tracking do Spine padły tylko na ALPHA-BGW-01, jak wraca ruch?', a: 'B1-B2: `ALPHA-BGW-01` wyłącza swój VIP i przestaje przyciągać ruch z `DC-BETA`, przełączając całość na `ALPHA-BGW-02`. Szczegóły Senior: Po utracie wszystkich łączy `fabric-tracking` na `ALPHA-BGW-01` NX-OS wyłącza Multi-Site VIP (`loopback100`) i wycofuje `10.100.100.1/32` w stronę ISN. Zdalne bramy (`BETA-BGW-01/02`) zbieżnie kierują ECMP dla `10.100.100.1` wyłącznie na `ALPHA-BGW-02` (`10.100.0.12`). Pytanie uzupełniające: Dlaczego obok śledzenia ustawia się `delay-restore time`? Aby przytrzymać powrót `loopback100` po naprawie łącza do czasu pełnego pobrania tras iBGP EVPN ze Spine.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja zakresu Site-ID i przełączania DCI-Tracking',
        objectives: ['Zweryfikować wycofanie VIP przy `fabric-tracking` oraz `dci-tracking`', 'Przeanalizować wymianę tras Type-4 ES między BGW tej samej lokalizacji'],
        steps: [
          'Sprawdź szablony `ALPHA-BGW-01` i `ALPHA-BGW-02`, potwierdzając wspólny `evpn multisite border-gateway 100` oraz `10.100.100.1/32`.',
          'Prześledź stan `loopback100`, gdy zarówno `Eth1/49`, jak i `Eth1/50` (`dci-tracking`) przejdą w stan `down` na `ALPHA-BGW-01`.',
          'Potwierdź, że `ALPHA-LEAF-01` przekierowuje cały ruch do `10.100.100.1` wyłącznie na `ALPHA-BGW-02` po wycofaniu `loopback100` z IGP.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. ms5d2c-arch-multisite-vs-multipod-aci
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-multisite-vs-multipod-aci',
    {
      title: 'EVPN Multi-Site проти Multi-Pod проти Cisco ACI Multi-Site проти Flat VXLAN Extension',
      designBrief:
        'Порівняйте чотири корпоративні DCI-архітектури за ізоляцією control plane, роллю контролера, термінацією VXLAN, масштабуванням BUM і радіусом відмов для обґрунтування вибору EuroForge.',
      overview:
        'Архітекторам часто доводиться захищати **NX-OS EVPN Multi-Site** перед трьома альтернативами: **EVPN Multi-Pod** (єдина фабрика через Inter-Pod Network), **Cisco ACI Multi-Site** (політична оркестрація APIC/NDO із Spine-to-Spine DCI) та **Flat VXLAN Extension** (пряме розширення Spine-Leaf без BGW). Кожна модель по-своєму балансує **автономність control plane**, **єдину консоль політик** і **вартість обладнання**. Чітке розрізнення цих меж запобігає помилкам на кшталт запуску Multi-Pod на високозатримковому WAN.',
      keyConcepts: [
        { term: 'NX-OS EVPN Multi-Site (Автономні фабрики + термінація на BGW)', detail: 'Кожен ЦОД працює як незалежна фабрика NX-OS EVPN із виділеними BGW (`ALPHA-BGW-01/02`), що термінують VXLAN і реоригінують eBGP EVPN. Найкраще підходить для географічно рознесених сайтів (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) із жорсткою ізоляцією відмов.' },
        { term: 'EVPN Multi-Pod (Єдиний Control Plane / IPN-андерлей)', detail: 'У Multi-Pod кілька подів Spine-Leaf в одному кампусі ділять **єдиний** control plane EVPN і прямі тунелі Leaf-to-Leaf VXLAN через Inter-Pod Network (**IPN**). Менша затримка в межах кампусу, але спільний радіус ураження.' },
        { term: 'Cisco ACI Multi-Site (APIC + Nexus Dashboard Orchestrator)', detail: 'У Cisco ACI переклад VXLAN/EVPN виконують самі **комутатори Spine** (EX/FX/GX) — без BGW рівня Leaf. Незалежні кластери APIC координує **Nexus Dashboard Orchestrator (NDO)**, тоді як NX-OS Multi-Site покладається на **NDFC** і стандартний BGP EVPN.' },
        { term: 'Flat VXLAN Extension (Без межі BGW)', detail: 'Пряме розтягнення фабрики поверх темної оптики без BGW прибирає зайвий вузол, але відкриває кожен Leaf для збоїв IGP сусіднього сайту, N-квадратних таблиць VTEP і спільного BUM-флуду через WAN.' }
      ],
      architectureDetails: [
        {
          title: 'Порівняння архітектурних меж DCI',
          detail: 'ASCII-порівняння моделей:\n```\n1) Flat VXLAN / Multi-Pod:  [Pod1-Leaf] <====== End-to-End VXLAN + Shared CP ======> [Pod2-Leaf]\n2) NX-OS EVPN Multi-Site:   [Leaf] -> [BGW VIP] === Re-originated VXLAN/eBGP ===> [BGW VIP] -> [Leaf]\n3) Cisco ACI Multi-Site:    [Leaf] -> [ACI Spine (ISN TEP)] === EVPN/VXLAN ===> [ACI Spine] -> [Leaf]\n                            (APIC Cluster 1)     <-- NDO Policy -->     (APIC Cluster 2)\n```'
        },
        {
          title: 'Чому EuroForge обрала NX-OS EVPN Multi-Site',
          detail: 'EuroForge експлуатує три автономні регіони (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) на різнорідних каналах WAN, де `TENANT-ERP` вимагає вибіркового L2 (`10110`), а `TENANT-OT-WMS` — суворого L3 (`50200`). NX-OS EVPN Multi-Site забезпечує стандартизований BGP EVPN, відсутність спільного IGP через WAN та чисте керування через NDFC без привʼязки до ACI APIC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте ACI Multi-Site Spine і NX-OS EVPN Multi-Site BGW в одну площину VXLAN-to-VXLAN для L2-розтягнення; ACI кодує пропрієтарні теги політик (SGT/pcTag у заголовку VXLAN GBP) і семантику ISN-TEP, несумісні з прямим NX-OS BGW без L3-стику (VRF-Lite / SR-MPLS).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед міграцією пари кампусних подів Multi-Pod чи Flat VXLAN на автономні фабрики NX-OS Multi-Site розгорніть нову пару BGW паралельно з тестовим `L3VNI`-тенантним VRF (`TENANT-OT-WMS`), перевірте відмовостійкість і лишайте старі прямі лінки Spine вимкненими до завершення міграції.'
        },
        { term: 'Детермінований відкат (Rollback)', title: 'Детермінований відкат (Rollback)', detail: 'Відкат (rollback): збережіть базові checkpoint NX-OS перед переходом до Multi-Site; поверніть шаблони пірінгу та розширення VNI у зворотному порядку.' }
      ],
      cliTitles: [
        'Перевірка ролі NX-OS Multi-Site BGW і зведення маршрутів на відміну від Multi-Pod (Simulated evidence)',
        'Застосування політики меж Multi-Site на ALPHA-BGW-01 для блокування витоку Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` підтверджує автономну роботу Multi-Site BGW, а `RM-ISN-UNDERLAY-OUT` гарантує вихід з `DC-ALPHA` лише `10.100.100.1/32` та BGW PIP, унеможливлюючи плоский VXLAN чи Multi-Pod.',
      comparisonTable: {
        title: 'Матриця DCI-архітектур: NX-OS EVPN Multi-Site проти Multi-Pod проти Cisco ACI Multi-Site проти Flat VXLAN',
        headers: ['Інженерний критерій', 'NX-OS EVPN Multi-Site', 'NX-OS EVPN Multi-Pod', 'Cisco ACI Multi-Site', 'Flat VXLAN Extension'],
        rows: [
          ['Радіус ураження Control Plane', 'Ізольований на сайт (iBGP локально + eBGP DCI)', 'Єдиний спільний EVPN control plane', 'Ізольовані кластери APIC; NDO координує', 'Єдиний IGP + BGP RR на всі сайти'],
          ['Термінація тунелів VXLAN', 'Термінація й реінкапсуляція на BGW', 'Наскрізно Leaf-to-Leaf через IPN', 'Термінація та переклад на ACI Spine', 'Наскрізно Leaf-to-Leaf через DCI'],
          ['Роль апаратного шлюзу', 'Виділені/Border Leaf BGW (N9300-FX2/FX3/GX)', 'Немає BGW; Spine маршрутизують IP-андерлей', 'Модульні/фіксовані ACI Spine (EX/FX/GX)', 'Немає BGW; прямий піринг Leaf'],
          ['Протокол андерлею через DCI', 'Лише Unicast IP (IR) або PIM ASM/Bidir (TRM)', 'Маршрутизований IPN із PIM Bidir/ASM', 'ISN L3 IP + OSPF/BGP + опційний PIM', 'Повний IGP сайту (OSPF/IS-IS) через DCI'],
          ['Ізоляція BUM та відмов', 'DF на кожен сайт і split-horizon на BGW', 'Спільний домен BUM на VNI між подами', 'Spine HREP / межі multicast на сайт', 'Необмежений BUM-флуд через WAN'],
          ['Керування / оркестрація', 'NX-OS CLI / Ansible / NDFC', 'NX-OS CLI / NDFC єдина фабрика', 'APIC на сайт + Nexus Dashboard Orchestrator', 'Єдиний контролер фабрики / CLI'],
          ['Типовий географічний масштаб', 'Метро — мультирегіональний WAN (`DC-ALPHA`..`DR-GAMMA`)', 'Один кампус / метро (<5 мс RTT)', 'Корпоративні мульти-ЦОД ACI', 'Один машинний зал / сусідні будівлі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Команда інженерів помилково зʼєднала Spine-to-Spine через iBGP по темній оптиці (як у Multi-Pod), через що перерахунок OSPF у DC-ALPHA валить DC-BETA',
          causes: [
            'OSPF Area 0 розтягнули через темну оптику DCI, зливши `DC-ALPHA` та `DC-BETA` в один LSDB.',
            'Spine зʼєднані по iBGP EVPN напряму без BGW і `peer-type fabric-external`.'
          ],
          resolution: [
            'Термінуйте OSPF Area 0 на `ALPHA-BGW-01/02` та запустіть окремий eBGP/ISN-роутинг через DCI.',
            'Розгорніть Multi-Site BGW (`site-id 100` / `200`) і переведіть трафік із тунелів Leaf-to-Leaf на BGW VIP.'
          ]
        },
        {
          symptom: 'Спроба прямого VXLAN EVPN Multi-Site пірингу між ACI Spine та NX-OS ALPHA-BGW-01 не передає L2-кадри тенанта',
          causes: [
            'Cisco ACI використовує заголовки VXLAN-GPO/GBP із пропрієтарними pcTag/class-ID та ISN-TEP трансляцією.',
            'NX-OS EVPN Multi-Site очікує стандартний VXLAN (RFC 7348) і семантику NX-OS BGW Type-2/3/5.'
          ],
          resolution: [
            'Зʼєднуйте фабрики ACI та NX-OS EVPN Multi-Site через L3 VRF-Lite eBGP (зовнішній стик Type-5) замість прямого VXLAN-пірингу.',
            'Тримайте розтягнуті L2VNI (`10110`) суто між фабриками NX-OS Multi-Site.'
          ]
        }
      ],
      interviewQA: [
        { q: 'У чому головна архітектурна відмінність між EVPN Multi-Pod та EVPN Multi-Site на Cisco Nexus 9000?', a: 'B1-B2: Multi-Pod ділить один control plane фабрики між подами, тоді як Multi-Site зберігає сайти незалежними за шлюзами BGW. Деталі Senior: У Multi-Pod Leaf VTEP інкапсулюють напряму через IPN зі спільним control plane і доменом BUM. В EVPN Multi-Site кожен сайт має власні IGP та iBGP RR, а BGW термінують тунелі VXLAN і реоригінують eBGP EVPN через ISN. Уточнення: Яка модель краще витримує вищий WAN RTT і жорсткішу ізоляцію відмов? EVPN Multi-Site.', difficulty: 'Foundation' },
        { q: 'Як Cisco ACI Multi-Site відрізняється від NX-OS EVPN Multi-Site місцем трансляції тунелів VXLAN?', a: 'B1-B2: В ACI трансляція відбувається на Spine-комутаторах, а в NX-OS Multi-Site — на Border Gateway рівня Leaf. Деталі Senior: ACI Multi-Site працює на ACI Spine під керуванням APIC + Nexus Dashboard Orchestrator (NDO), зберігаючи політики GBP/pcTag. NX-OS Multi-Site використовує виділені або суміщені BGW на крайовому рівні під керуванням NDFC чи CLI. Уточнення: Чи можуть Spine ACI нативно встановити L2 VXLAN BGW-тунель з NX-OS BGW? Ні, для стику між ACI та NX-OS застосовуйте L3 VRF-Lite/eBGP.', difficulty: 'Intermediate' },
        { q: 'Чому Flat VXLAN Extension операційно ламається на масштабі, навіть якщо затримка темної оптики мінімальна?', a: 'B1-B2: Низька затримка не прибирає спільний радіус ураження, ліміти апаратних таблиць VTEP і кроссайтовий BUM-флуд. Деталі Senior: Без BGW кожен Leaf у сайті A тримає NVE-сусідство з кожним Leaf у сайті B, флуд IGP LSA перетинає оптику, а помилка в IGP або RR сайту A миттєво бʼє по сайту B. Уточнення: Скільки віддалених VTEP зберігає `ALPHA-LEAF-01` для `DC-BETA` в EVPN Multi-Site? Нуль віддалених Leaf — лише `10.100.100.1` (власний BGW VIP).', difficulty: 'Senior' },
        { q: 'Технічний директор питає, чи може EuroForge почати з Multi-Pod між DC-ALPHA і DC-BETA (2 мс RTT), а пізніше додати DR-GAMMA (18 мс RTT). Що ви порадите?', a: 'B1-B2: Починайте з EVPN Multi-Site із першого дня, бо перехід із живого Multi-Pod на Multi-Site потребує перероблення control і data plane. Деталі Senior: Multi-Pod використовує єдиний ASN, спільні RR і прямі тунелі Leaf-to-Leaf, тоді як `DR-GAMMA` з 18 мс RTT вимагає автономності Multi-Site. Вбудовування BGW у працюючий Multi-Pod є переривчастим через перебудову VTEP-інтерфейсів. Старт із NX-OS Multi-Site одразу масштабується на 3+ регіони. Уточнення: Як масштабувати окремий кампус усередині Multi-Site? Додавати Leaf у `DC-ALPHA` під `site-id 100`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка компромісів архітектур DCI для EuroForge',
        objectives: ['Оцінити NX-OS Multi-Site, Multi-Pod та ACI Multi-Site за 6 корпоративними критеріями', 'Спроєктувати фільтр префіксів ISN проти витоку плоских Leaf'],
        steps: [
          'Порівняйте вимоги до RTT, залежність від APIC і ліміти NVE peer у всіх 4 моделях DCI за таблицею.',
          'Визначте, який тенант EuroForge (`TENANT-ERP` проти `TENANT-OT-WMS`) диктує потребу у вибірковій термінації L2VNI на BGW.',
          'Опишіть точні зміни в control plane та data plane для перетворення 2-подової плоскої фабрики на пару Multi-Site.'
        ]
      }
    },
    {
      title: 'EVPN Multi-Site vs Multi-Pod vs Cisco ACI Multi-Site vs płaskie rozszerzenie VXLAN',
      designBrief:
        'Porównaj cztery korporacyjne architektury DCI pod kątem izolacji control plane, zakresu kontrolera, terminacji VXLAN, skali BUM i promienia awarii, uzasadniając wybór dla EuroForge.',
      overview:
        'Architekci często muszą bronić **NX-OS EVPN Multi-Site** wobec trzech alternatyw: **EVPN Multi-Pod** (jedna fabryka przez Inter-Pod Network), **Cisco ACI Multi-Site** (polityki APIC/NDO z DCI na Spine) oraz **Flat VXLAN Extension** (rozciągnięcie Spine-Leaf bez BGW). Każdy model inaczej wyważa **autonomię control plane**, **centralizację polityk** i **koszt sprzętu**. Znajomość tych granic chroni przed błędami takimi jak wdrażanie Multi-Pod przez łącza WAN o dużym opóźnieniu.',
      keyConcepts: [
        { term: 'NX-OS EVPN Multi-Site (Autonomiczne fabryki + terminacja BGW)', detail: 'Każde DC działa jako niezależna fabryka NX-OS EVPN z dedykowanymi bramami BGW (`ALPHA-BGW-01/02`) terminującymi tunele VXLAN i reoryginującymi trasy eBGP EVPN. Najlepsze rozwiązanie dla rozproszonych ośrodków (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) wymagających twardej izolacji awarii.' },
        { term: 'EVPN Multi-Pod (Wspólny Control Plane / underlay IPN)', detail: 'W modelu Multi-Pod wiele podów Spine-Leaf w jednym kampusie współdzieli **jeden** logiczny control plane EVPN i bezpośrednie tunele Leaf-to-Leaf VXLAN przez Inter-Pod Network (**IPN**). Daje niskie opóźnienia w kampusie, lecz jeden wspólny promień awarii.' },
        { term: 'Cisco ACI Multi-Site (APIC + Nexus Dashboard Orchestrator)', detail: 'W Cisco ACI translację VXLAN/EVPN wykonują **przełączniki Spine** (EX/FX/GX) bez bram BGW w warstwie Leaf. Niezależne klastry APIC spina **Nexus Dashboard Orchestrator (NDO)**, podczas gdy NX-OS Multi-Site korzysta z **NDFC** i standardowego BGP EVPN.' },
        { term: 'Flat VXLAN Extension (Brak granicy BGW)', detail: 'Rozciągnięcie fabryki bezpośrednio po ciemnym włóknie bez BGW eliminuje bramę, ale wystawia każdego Leafa na awarie IGP sąsiedniego DC, N-kwadratowe tablice VTEP i wspólne zalewanie BUM przez WAN.' }
      ],
      architectureDetails: [
        {
          title: 'Porównanie granic architektonicznych DCI',
          detail: 'Porównanie strukturalne ASCII:\n```\n1) Flat VXLAN / Multi-Pod:  [Pod1-Leaf] <====== End-to-End VXLAN + Shared CP ======> [Pod2-Leaf]\n2) NX-OS EVPN Multi-Site:   [Leaf] -> [BGW VIP] === Re-originated VXLAN/eBGP ===> [BGW VIP] -> [Leaf]\n3) Cisco ACI Multi-Site:    [Leaf] -> [ACI Spine (ISN TEP)] === EVPN/VXLAN ===> [ACI Spine] -> [Leaf]\n                            (APIC Cluster 1)     <-- NDO Policy -->     (APIC Cluster 2)\n```'
        },
        {
          title: 'Dlaczego EuroForge wybrało NX-OS EVPN Multi-Site',
          detail: 'EuroForge zarządza trzema autonomicznymi regionami (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) na zróżnicowanych łączach WAN, gdzie `TENANT-ERP` wymaga selektywnego L2 (`10110`), a `TENANT-OT-WMS` ścisłego L3 (`50200`). NX-OS EVPN Multi-Site zapewnia standardowy BGP EVPN, brak wspólnego IGP przez WAN i przejrzyste zarządzanie w NDFC bez uzależnienia od APIC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie łącz Spine ACI Multi-Site i BGW NX-OS EVPN Multi-Site w jedną płaszczyznę VXLAN-to-VXLAN do rozciągania L2; ACI koduje własnościowe tagi polityk (SGT/pcTag w nagłówku VXLAN GBP) oraz semantykę ISN-TEP niezgodną bezpośrednio z NX-OS BGW bez styku L3 (VRF-Lite / SR-MPLS).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed migracją pary kampusowej Multi-Pod lub Flat VXLAN do osobnych fabryk NX-OS Multi-Site uruchom nową parę BGW równolegle z testowym VRF `L3VNI` (`TENANT-OT-WMS`), zweryfikuj przełączanie awaryjne i utrzymuj stare łącza bezpośrednie Spine wyłączone (nieusunięte) do czasu pełnej walidacji.'
        },
        { term: 'Deterministyczne wycofanie (Rollback)', title: 'Deterministyczne wycofanie (Rollback)', detail: 'Wycofanie (rollback): zapisz bazowe checkpointy NX-OS przed migracją do Multi-Site; przywróć szablony sesji i rozszerzenia VNI w odwrotnej kolejności.' }
      ],
      cliTitles: [
        'Inspekcja roli NX-OS Multi-Site BGW i podsumowania tras vs brak Multi-Pod (Simulated evidence)',
        'Wymuszenie polityki granicznej Multi-Site na ALPHA-BGW-01 zapobiegającej wyciekowi Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` potwierdza autonomiczną pracę Multi-Site BGW, a `RM-ISN-UNDERLAY-OUT` przepuszcza z `DC-ALPHA` wyłącznie `10.100.100.1/32` i PIP bram BGW, strukturalnie blokując płaski VXLAN czy Multi-Pod.',
      comparisonTable: {
        title: 'Macierz architektur DCI: NX-OS EVPN Multi-Site vs Multi-Pod vs Cisco ACI Multi-Site vs Flat VXLAN',
        headers: ['Kryterium inżynierskie', 'NX-OS EVPN Multi-Site', 'NX-OS EVPN Multi-Pod', 'Cisco ACI Multi-Site', 'Flat VXLAN Extension'],
        rows: [
          ['Promień awarii Control Plane', 'Izolowany per ośrodek (iBGP lokalnie + eBGP DCI)', 'Jeden wspólny EVPN control plane', 'Izolowane klastry APIC; NDO koordynuje', 'Jeden IGP + BGP RR na wszystkie DC'],
          ['Terminacja tuneli VXLAN', 'Terminacja i reenkapsulacja na BGW', 'Koniec-do-końca Leaf-to-Leaf przez IPN', 'Terminacja i translacja na ACI Spine', 'Koniec-do-końca Leaf-to-Leaf przez DCI'],
          ['Rola bramy sprzętowej', 'Dedykowane/Border Leaf BGW (N9300-FX2/FX3/GX)', 'Brak BGW; Spine trasują underlay IP', 'Modularne/stałe ACI Spine (EX/FX/GX)', 'Brak BGW; bezpośredni peering Leaf'],
          ['Protokół underlay przez DCI', 'Wyłącznie Unicast IP (IR) lub PIM ASM/Bidir (TRM)', 'Trasowany IPN z PIM Bidir/ASM', 'ISN L3 IP + OSPF/BGP + opcjonalny PIM', 'Pełny IGP ośrodka (OSPF/IS-IS) przez DCI'],
          ['Izolacja BUM i awarii', 'DF per ośrodek i split-horizon na BGW', 'Wspólna domena zalewania BUM na VNI', 'Spine HREP / granica multicast na DC', 'Nieograniczone zalewanie BUM przez WAN'],
          ['Zarządzanie / orkiestracja', 'NX-OS CLI / Ansible / NDFC', 'NX-OS CLI / NDFC jedna fabryka', 'APIC na DC + Nexus Dashboard Orchestrator', 'Jeden kontroler fabryki / CLI'],
          ['Typowy zasięg geograficzny', 'Metro do wieloregionalnego WAN (`DC-ALPHA`..`DR-GAMMA`)', 'Ten sam kampus / metro (<5 ms RTT)', 'Wieloośrodkowe korporacyjne ACI', 'Jedna hala DC / sąsiednie budynki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zespół omyłkowo zestawił Spine-to-Spine iBGP przez ciemne włókno jak w Multi-Pod, przez co przeliczanie OSPF w DC-ALPHA powoduje przerwy w DC-BETA',
          causes: [
            'Rozciągnięto OSPF Area 0 przez ciemne włókno DCI, scalając `DC-ALPHA` i `DC-BETA` w jedną bazę LSDB.',
            'Przełączniki Spine zestawiają iBGP EVPN bezpośrednio bez BGW i `peer-type fabric-external`.'
          ],
          resolution: [
            'Zakończ OSPF Area 0 na `ALPHA-BGW-01/02` i uruchom osobny routing eBGP/ISN przez DCI.',
            'Wdróż bramy Multi-Site BGW (`site-id 100` / `200`) i zmigruj ruch z tuneli Leaf-to-Leaf na BGW VIP.'
          ]
        },
        {
          symptom: 'Próba bezpośredniego peeringu VXLAN EVPN Multi-Site między ACI Spine a NX-OS ALPHA-BGW-01 nie przekazuje ramek L2 najemcy',
          causes: [
            'Cisco ACI używa nagłówków VXLAN-GPO/GBP z własnościowymi znacznikami pcTag/class-ID oraz translacją ISN-TEP.',
            'NX-OS EVPN Multi-Site oczekuje standardowego VXLAN (RFC 7348) i semantyki NX-OS BGW Type-2/3/5.'
          ],
          resolution: [
            'Połącz fabryki ACI i NX-OS EVPN Multi-Site przez styk L3 VRF-Lite eBGP (Type-5) zamiast bezpośredniego tunelowania VXLAN.',
            'Utrzymuj rozciągnięte L2VNI (`10110`) wyłącznie między fabrykami NX-OS Multi-Site.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Jaka jest kluczowa różnica architektoniczna między EVPN Multi-Pod a EVPN Multi-Site na Cisco Nexus 9000?', a: 'B1-B2: Multi-Pod współdzieli jedną płaszczyznę sterowania między podami, natomiast Multi-Site utrzymuje niezależne ośrodki za bramami BGW. Szczegóły Senior: W Multi-Pod przełączniki Leaf VTEP enkapsulują ruch bezpośrednio przez IPN ze wspólnym control plane i domeną BUM. W EVPN Multi-Site każdy ośrodek ma własny IGP i iBGP RR, a BGW terminują tunele VXLAN i reoryginują eBGP EVPN przez ISN. Pytanie uzupełniające: Który model lepiej radzi sobie z wyższym opóźnieniem WAN i twardą izolacją awarii? EVPN Multi-Site.', difficulty: 'Foundation' },
        { q: 'Czym różni się Cisco ACI Multi-Site od NX-OS EVPN Multi-Site pod względem miejsca translacji VXLAN?', a: 'B1-B2: ACI wykonuje translację VXLAN na przełącznikach Spine, a NX-OS Multi-Site na bramach Border Gateway w warstwie Leaf. Szczegóły Senior: ACI Multi-Site działa na przełącznikach ACI Spine zarządzanych przez APIC + Nexus Dashboard Orchestrator (NDO), zachowując polityki GBP/pcTag. NX-OS EVPN Multi-Site wykorzystuje dedykowane lub współdzielone BGW w warstwie brzegowej pod kontrolą NDFC lub CLI. Pytanie uzupełniające: Czy ACI Spine mogą natywnie utworzyć tunel L2 VXLAN BGW z NX-OS BGW? Nie, między ACI a NX-OS należy użyć styku L3 VRF-Lite/eBGP.', difficulty: 'Intermediate' },
        { q: 'Dlaczego Flat VXLAN Extension zawodzi operacyjnie w dużej skali nawet przy niskim opóźnieniu ciemnego włókna?', a: 'B1-B2: Niskie opóźnienie nie eliminuje wspólnego promienia awarii, limitów VTEP ani zalewania BUM przez DCI. Szczegóły Senior: Bez BGW każdy Leaf w Site A utrzymuje relacje NVE ze wszystkimi Leafami w Site B, zalewanie IGP LSA przechodzi przez włókno, a błąd w IGP lub RR w Site A natychmiast uderza w Site B. Pytanie uzupełniające: Ile wpisów zdalnych VTEP utrzymuje `ALPHA-LEAF-01` dla `DC-BETA` w EVPN Multi-Site? Zero zdalnych Leafów — wyłącznie `10.100.100.1` (własny BGW VIP).', difficulty: 'Senior' },
        { q: 'CTO pyta, czy EuroForge może zacząć od Multi-Pod między DC-ALPHA i DC-BETA (2 ms RTT), a później dołączyć DR-GAMMA (18 ms RTT). Co doradzisz?', a: 'B1-B2: Należy wdrożyć EVPN Multi-Site od pierwszego dnia, ponieważ migracja działającego Multi-Pod do Multi-Site wymaga przebudowy control i data plane. Szczegóły Senior: Multi-Pod dzieli jeden ASN, wspólne RR i tunele Leaf-to-Leaf, podczas gdy `DR-GAMMA` przy 18 ms RTT wymaga autonomii Multi-Site. Wstawienie BGW do działającego Multi-Pod przerywa ruch przy zmianie terminacji VTEP. Start z NX-OS Multi-Site skaluje się płynnie na 3+ regiony. Pytanie uzupełniające: Jak skalować pojedynczy kampus wewnątrz Multi-Site? Dokładając Leafy w `DC-ALPHA` pod `site-id 100`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Ocena kompromisów architektur DCI dla EuroForge',
        objectives: ['Ocenić NX-OS Multi-Site, Multi-Pod i ACI Multi-Site według 6 kryteriów korporacyjnych', 'Zaprojektować filtr prefiksów ISN blokujący wyciek płaskich Leafów'],
        steps: [
          'Porównaj tolerancję RTT, zależność od APIC i limity NVE peer wszystkich 4 modeli DCI w oparciu o tabelę.',
          'Wskaż, który najemca EuroForge (`TENANT-ERP` vs `TENANT-OT-WMS`) wymusza selektywną terminację L2VNI na BGW.',
          'Opisz dokładne zmiany w control i data plane niezbędne do przekształcenia 2-podowej płaskiej fabryki w parę Multi-Site.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. ms5d2c-arch-standards-vs-cisco-nxos
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-standards-vs-cisco-nxos',
    {
      title: 'Стандартизований RFC 7432/8365/9014 EVPN проти особливостей реалізації Cisco NX-OS Multi-Site',
      designBrief:
        'Розрізніть механізми IETF RFC 7432, RFC 8365, RFC 9014 (DCI/UMR) та RFC 9136 (IP Prefix) від фірмових розширень Cisco NX-OS 10.4(x) Multi-Site і нюансів мультивендорної сумісності.',
      overview:
        'Хоча **MP-BGP EVPN** стандартизовано в **RFC 7432**, **RFC 8365** (NVO3 VXLAN), **RFC 9014** (Interconnect для EVPN) і **RFC 9136** (IP Prefix), міжоператорська сумісність DCI лишається тонкою. Cisco NX-OS **EVPN Multi-Site** зʼявився до фіналізації RFC 9014 і запровадив специфічні для NX-OS механізми — зокрема **спільний Anycast BGW VIP**, **`peer-type fabric-external`**, **трекінг `site-id`** і **генерацію Type-4 ES із `site-id`** — які відрізняються від RFC 9014 I-ES та Unknown MAC Routes (UMR).',
      keyConcepts: [
        { term: 'Сумісність формату на рівні RFC 7432 / RFC 8365', detail: 'Усередині фабрики та між eBGP EVPN сусідами NX-OS передає стандартні AFI 25 / SAFI 70 NLRI: Type-2 (MAC/IP), Type-3 (IMET), Type-4 (ES) і Type-5 (IP Prefix з RFC 9136) із VXLAN Encapsulation (`Encap Type 8`) і Router MAC.' },
        { term: 'RFC 9014 Interconnect (I-ES і UMR) проти моделі NX-OS BGW', detail: 'RFC 9014 описує **Interconnect Ethernet Segments (I-ES)** і **Unknown MAC Routes (UMR)** для захисту Leaf від розростання таблиць MAC. NX-OS Multi-Site захищає Leaf від таблиць VTEP через переписування Next-Hop на BGW VIP, але все ще поширює хост-маршрути Type-2 між сайтами замість UMR.' },
        { term: 'Пропрієтарна семантика NX-OS `site-id` та Anycast VIP', detail: 'Cisco NX-OS за командами `evpn multisite border-gateway <site-id>` і `multisite border-gateway interface loopback100` автоматично формує віртуальний ES/DF та Anycast VIP без ручного налаштування 10-байтових ESI на DCI.' },
        { term: 'Межа мультивендорної сумісності DCI', detail: 'При зʼєднанні сайту Nexus 9000 (`DC-ALPHA`) зі сторонньою фабрикою EVPN (наприклад Arista EOS чи Juniper QFX) прямий VXLAN-to-VXLAN Multi-Site піринг здатен наштовхнутися на розбіжності DF/Type-4/split-horizon. Надійніше застосовувати L3 **Type-5 / VRF-Lite eBGP**.' }
      ],
      architectureDetails: [
        {
          title: 'Стек стандартів RFC проти розширень Cisco NX-OS 10.4 Multi-Site',
          detail: 'ASCII-відповідність стандартів:\n```\n  IETF Standard Layer                      Cisco NX-OS 10.4 Multi-Site Realization\n  -------------------------------------    ---------------------------------------------\n  RFC 7348 (VXLAN Data Plane)         ==>  interface nve1, UDP 4789, 50B IPv4 overhead\n  RFC 7432 + 8365 (EVPN NVO3)         ==>  AFI 25 / SAFI 70 (Type 2, 3, 4) + Encap Type 8\n  RFC 9136 (EVPN IP Prefix Route)     ==>  Type-5 routes (L3VNI 50100/50200 + GW IP/RMAC)\n  RFC 9014 (EVPN Overlay Interconnect)==>  NX-OS BGW VIP + peer-type fabric-external + site-id\n```'
        },
        {
          title: 'Нюанси Router MAC (RMAC) та Extended Community',
          detail: 'У Symmetric IRB (`TENANT-ERP` L3VNI `50100`) BGW NX-OS переписують extended community **Router MAC** на власний RMAC шлюзу при реоригінації Type-2 IP і Type-5 маршрутів через `fabric-external`, щоб внутрішній Ethernet DST MAC вказував саме на BGW.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вважайте, що сторонній DCI-маршрутизатор інтерпретує Type-4 ES на базі Cisco `site-id` або Anycast VIP BUM split-horizon ідентично NX-OS; включення стороннього шлюзу в той самий Anycast VIP (`10.100.100.1`) чи `site-id` загрожує петлями BUM або дублікатами пакетів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Вводячи не-Cisco піри на межі сайту, спершу розгорніть L3 VRF-Lite eBGP або ізольований тестовий L2VNI/L3VNI, перевірте декодування NLRI через `show bgp l2vpn evpn detail` і тримайте напоготові маршрутну карту (`route-map RM-DENY-ALL`) для негайного блокування несумісних EVPN-маршрутів.'
        }
      ],
      cliTitles: [
        'Інспекція Extended Communities (Encap:VXLAN, RMAC, Sticky/Seq) на реоригінованих маршрутах (Simulated evidence)',
        'Перевірка можливостей RFC 7348 / 8365 / 9136 NVE і BGP EVPN на ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32 detail` показує стандартний Type-2 NLRI (AFI 25 / SAFI 70) із `ENCAP:8` (VXLAN за RFC 8365), `Router MAC`, переписаним на `ALPHA-BGW-01`, та `RT:65000:10110` / `RT:65000:50100`.',
      comparisonTable: {
        title: 'Стандарти IETF RFC EVPN Interconnect (RFC 9014) проти Cisco NX-OS 10.4 Multi-Site',
        headers: ['Механізм / параметр', 'Стандарт IETF RFC 7432/8365/9014', 'Cisco NX-OS 10.4 EVPN Multi-Site'],
        rows: [
          ['Інкапсуляція оверлею', 'RFC 7348 VXLAN (`ENCAP:8`) / NVGRE / MPLS', 'RFC 7348 VXLAN (`ENCAP:8`) поверх IPv4/IPv6 андерлею'],
          ['Ідентифікація сегмента шлюзу', 'Явний 10-байтовий I-ES ESI + Type-4 ES', '48-бітний `site-id` автоматично формує DF/ES'],
          ['Переписування Next-Hop', 'Шлюз змінює BGP Next-Hop на свій VTEP', 'Реоригінація на Anycast VIP (`10.100.100.1`) або PIP (CloudSec)'],
          ['Масштабування MAC на межі', 'Опційний Unknown MAC Route (UMR) у RFC 9014', 'Повне поширення Type-2 MAC/IP між BGW; VIP ховає Leaf'],
          ['Маршрутизація IP-префіксів', 'RFC 9136 EVPN Type-5 IP Prefix', 'Маршрути Type-5 з L3VNI (`50100`/`50200`) + RMAC BGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Міжвендорний eBGP EVPN сусід надсилає Type-2 MAC/IP маршрут без Router MAC або без ENCAP:8, зриваючи L3-пересилання TENANT-ERP',
          causes: [
            'Віддалений сторонній пристрій не додає extended community `ENCAP:8` (VXLAN) або `Router MAC` для Symmetric IRB.',
            'Route-map на віддаленому вузлі вирізає невідомі BGP extended communities.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn <prefix> detail` на `ALPHA-BGW-01` на наявність `ENCAP:8` і `Router MAC`.',
            'Увімкніть `send-community extended` з обох боків або перейдіть на L3 VRF-Lite / Type-5 стик між вендорами.'
          ]
        },
        {
          symptom: 'Виникає подвійний BUM-флуд при спробі поєднати сторонній шлюз у парі з NX-OS Anycast BGW',
          causes: [
            'Сторонній шлюз не бере участі в NX-OS виборі DF через Type-4 ES на основі `site-id`.',
            'Обидва шлюзи незалежно інʼєктують IMET (Type-3) BUM-трафік у локальну фабрику.'
          ],
          resolution: [
            'Ніколи не змішуйте сторонні VXLAN-шлюзи в межах одного NX-OS Multi-Site `site-id`.',
            'Використовуйте однорідні Cisco Nexus 9000 BGW на сайт (`ALPHA-BGW-01/02`), а різнорідні фабрики зʼєднуйте через L3 VRF-Lite.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Які стандарти RFC визначають інкапсуляцію VXLAN, control plane EVPN, маршрути Type-5 і міжфабричний EVPN interconnect?', a: 'B1-B2: RFC 7348 описує VXLAN, RFC 7432/8365 — EVPN над NVO3, RFC 9136 — IP-префікси Type-5, а RFC 9014 — обʼєднання EVPN-оверлеїв. Деталі Senior: Разом вони розділяють data plane (UDP 4789) та сигналізацію AFI 25/SAFI 70 (`ENCAP:8`), тоді як RFC 9014 формалізує моделі шлюзів DCI (Decoupled проти Integrated, I-ES, UMR). Уточнення: Чи використовує NX-OS Multi-Site механізм RFC 9014 UMR? Ні, NX-OS BGW поширюють хост-маршрути Type-2 між сайтами, ховаючи PIP локальних Leaf за VIP.', difficulty: 'Foundation' },
        { q: 'Чим NX-OS EVPN Multi-Site відрізняється від RFC 9014 у способі резервування Border Gateway?', a: 'B1-B2: RFC 9014 спирається на ручні Interconnect Ethernet Segments, а NX-OS будує резервування автоматично із `site-id` та Anycast VIP. Деталі Senior: В NX-OS команди `evpn multisite border-gateway 100` та спільний `loopback100` (`10.100.100.1`) на `ALPHA-BGW-01/02` автоматично створюють active-active VIP для unicast ECMP та вибір DF через Type-4 без ручних 10-байтових ESI. Уточнення: Коли NX-OS все ж використовує PIP замість VIP? За активації `dci-advertise-pip` (для CloudSec або деяких сценаріїв TRM/vPC BGW).', difficulty: 'Intermediate' },
        { q: 'Чому Border Gateway має переписувати extended community Router MAC у реоригінованих маршрутах Type-2 і Type-5?', a: 'B1-B2: Тому що віддалений сайт надсилає маршрутизовані VXLAN-пакети саме на BGW, а не напряму на початковий Leaf. Деталі Senior: У Symmetric IRB (`TENANT-ERP` L3VNI `50100`) вхідний VTEP (`BETA-LEAF-01`) ставить внутрішній DST MAC у пакеті рівним `RMAC` наступного VTEP. Оскільки `BETA-BGW-01` шле трафік на `ALPHA-BGW-01` (`10.100.100.1`), `ALPHA-BGW-01` підставляє власний RMAC для коректної маршрутизації після декапсуляції. Уточнення: Яка команда показує RMAC шлюзу BGW? `show nve interface nve 1 detail` або `show bgp l2vpn evpn <prefix> detail`.', difficulty: 'Senior' },
        { q: 'Якщо EuroForge придбає компанію з не-Cisco EVPN-комутаторами на 4-му майданчику, чи варто пірити їх напряму як Multi-Site BGW з `ISN-RS-01`?', a: 'B1-B2: Ні — прямий VXLAN Multi-Site піринг між різними вендорами ризикує несумісністю DF, Type-4 і BUM split-horizon. Деталі Senior: Хоча базові формати RFC 7432/8365/9136 збігаються, розширення Multi-Site (`site-id` Type-4 ES, пригнічення BUM на Anycast VIP, CloudSec PIP) є вендор-специфічними. Зʼєднайте придбаний сайт через L3 VRF-Lite eBGP (або border Type-5) для `TENANT-OT-WMS`. Уточнення: Що слід перевіряти в `show bgp l2vpn evpn detail` під час будь-якого міжвендорного тесту? Наявність `ENCAP:8` і коректного `Router MAC`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Декодування EVPN Extended Communities на межі BGW',
        objectives: ['Привʼязати атрибути виводу NX-OS BGP до RFC 7432/8365/9014/9136', 'Оцінити ризики міжвендорного L2 проти L3 стику DCI'],
        steps: [
          'Розберіть поля `show bgp l2vpn evpn 10.10.110.50/32 detail` і співвіднесіть кожне з RFC 7432, RFC 8365 або NX-OS Multi-Site.',
          'Поясніть, чому Symmetric IRB вимагає переписування Router MAC на `ALPHA-BGW-01` при анонсі `10.10.110.50/32` в `DC-BETA`.',
          'Обґрунтуйте вибір L3 VRF-Lite замість VXLAN BGW при підключенні сторонньої фабрики в `DR-GAMMA`.'
        ]
      }
    },
    {
      title: 'Standardowy EVPN RFC 7432/8365/9014 vs niuanse implementacji Cisco NX-OS EVPN Multi-Site',
      designBrief:
        'Odróżnij mechanizmy IETF RFC 7432, RFC 8365, RFC 9014 (DCI/UMR) i RFC 9136 (IP Prefix) od własnościowych rozszerzeń Cisco NX-OS 10.4(x) Multi-Site oraz pułapek interoperacyjności między producentami.',
      overview:
        'Chociaż **MP-BGP EVPN** ustandaryzowano w **RFC 7432**, **RFC 8365** (NVO3 VXLAN), **RFC 9014** (Interconnect dla EVPN) i **RFC 9136** (IP Prefix), wieloproducencka interoperacyjność DCI bywa złożona. Cisco NX-OS **EVPN Multi-Site** powstał przed finalizacją RFC 9014 i wprowadził rozwiązania specyficzne dla NX-OS — w tym **wspólny Anycast BGW VIP**, **`peer-type fabric-external`**, **śledzenie `site-id`** oraz **trasy Type-4 ES generowane z `site-id`** — które różnią się od I-ES i Unknown MAC Routes (UMR) z RFC 9014.',
      keyConcepts: [
        { term: 'Zgodność formatu ramki RFC 7432 / RFC 8365', detail: 'Wewnątrz fabryki i na sesjach eBGP EVPN NX-OS wymienia standardowe NLRI AFI 25 / SAFI 70: Type-2 (MAC/IP), Type-3 (IMET), Type-4 (ES) oraz Type-5 (IP Prefix z RFC 9136) z atrybutami `Encap Type 8` (VXLAN) i Router MAC.' },
        { term: 'RFC 9014 Interconnect (I-ES i UMR) vs model NX-OS BGW', detail: 'RFC 9014 definiuje **Interconnect Ethernet Segments (I-ES)** oraz **Unknown MAC Routes (UMR)** chroniące przełączniki Leaf przed rozrostem tablic MAC. NX-OS Multi-Site chroni tablice VTEP Leafów przez przepisywanie Next-Hop na BGW VIP, lecz nadal propaguje trasy hostów Type-2 między lokalizacjami zamiast UMR.' },
        { term: 'Specyficzna semantyka NX-OS `site-id` i Anycast VIP', detail: 'Cisco NX-OS poleceniami `evpn multisite border-gateway <site-id>` i `multisite border-gateway interface loopback100` automatycznie tworzy wirtualny ES/DF oraz Anycast VIP bez ręcznego definiowania 10-bajtowych ESI na łączach DCI.' },
        { term: 'Granica interoperacyjności między producentami', detail: 'Łącząc ośrodek Nexus 9000 (`DC-ALPHA`) z obcą fabryką EVPN (np. Arista EOS lub Juniper QFX), bezpośredni peering VXLAN-to-VXLAN Multi-Site może natrafić na różnice DF/Type-4/split-horizon. Bezpieczniejszy jest styk L3 **Type-5 / VRF-Lite eBGP**.' }
      ],
      architectureDetails: [
        {
          title: 'Stos standardów RFC vs rozszerzenia Cisco NX-OS 10.4 Multi-Site',
          detail: 'Mapowanie standardów ASCII:\n```\n  IETF Standard Layer                      Cisco NX-OS 10.4 Multi-Site Realization\n  -------------------------------------    ---------------------------------------------\n  RFC 7348 (VXLAN Data Plane)         ==>  interface nve1, UDP 4789, 50B IPv4 overhead\n  RFC 7432 + 8365 (EVPN NVO3)         ==>  AFI 25 / SAFI 70 (Type 2, 3, 4) + Encap Type 8\n  RFC 9136 (EVPN IP Prefix Route)     ==>  Type-5 routes (L3VNI 50100/50200 + GW IP/RMAC)\n  RFC 9014 (EVPN Overlay Interconnect)==>  NX-OS BGW VIP + peer-type fabric-external + site-id\n```'
        },
        {
          title: 'Niuanse Router MAC (RMAC) i Extended Community',
          detail: 'W Symmetric IRB (`TENANT-ERP` L3VNI `50100`) bramy BGW NX-OS przepisują extended community **Router MAC** na własny RMAC bramy przy reoryginacji tras Type-2 IP i Type-5 przez `fabric-external`, dzięki czemu wewnętrzny docelowy MAC Ethernet wskazuje właściwy BGW.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zakładaj, że router DCI innego producenta zinterpretuje trasy Type-4 ES oparte na Cisco `site-id` lub tłumienie BUM na Anycast VIP identycznie jak NX-OS; wpięcie obcej bramy do tego samego Anycast VIP (`10.100.100.1`) lub `site-id` grozi cichymi pętlami BUM lub duplikacją pakietów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wprowadzając sąsiadów spoza ekosystemu Cisco na granicy lokalizacji, uruchom najpierw L3 VRF-Lite eBGP lub izolowany testowy L2VNI/L3VNI, zweryfikuj dekodowanie NLRI w `show bgp l2vpn evpn detail` i utrzymuj gotową mapę (`route-map RM-DENY-ALL`) do natychmiastowego odfiltrowania niezgodnych tras EVPN.'
        }
      ],
      cliTitles: [
        'Inspekcja Extended Communities (Encap:VXLAN, RMAC, Sticky/Seq) na reoryginowanych trasach (Simulated evidence)',
        'Weryfikacja możliwości RFC 7348 / 8365 / 9136 NVE i BGP EVPN na ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32 detail` pokazuje standardowe Type-2 NLRI (AFI 25 / SAFI 70) z `ENCAP:8` (VXLAN wg RFC 8365), `Router MAC` przepisany na `ALPHA-BGW-01` oraz `RT:65000:10110` / `RT:65000:50100`.',
      comparisonTable: {
        title: 'Standardy IETF RFC EVPN Interconnect (RFC 9014) vs Cisco NX-OS 10.4 Multi-Site',
        headers: ['Funkcja / mechanizm', 'Standard IETF RFC 7432/8365/9014', 'Cisco NX-OS 10.4 EVPN Multi-Site'],
        rows: [
          ['Enkapsulacja overlay', 'RFC 7348 VXLAN (`ENCAP:8`) / NVGRE / MPLS', 'RFC 7348 VXLAN (`ENCAP:8`) nad underlay IPv4/IPv6'],
          ['Tożsamość segmentu bramy', 'Jawny 10-bajtowy I-ES ESI + Type-4 ES', '48-bitowy `site-id` automatycznie wylicza DF/ES'],
          ['Przepisywanie Next-Hop', 'Brama zmienia BGP Next-Hop na własny VTEP', 'Reoryginacja na Anycast VIP (`10.100.100.1`) lub PIP (CloudSec)'],
          ['Skalowanie MAC na brzegu', 'Opcjonalny Unknown MAC Route (UMR) w RFC 9014', 'Pełna propagacja Type-2 MAC/IP między BGW; VIP ukrywa Leafy'],
          ['Routing prefiksów IP', 'RFC 9136 EVPN Type-5 IP Prefix', 'Trasy Type-5 z L3VNI (`50100`/`50200`) + RMAC BGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiad eBGP EVPN innego producenta wysyła trasę Type-2 MAC/IP bez Router MAC lub bez ENCAP:8, blokując routing L3 dla TENANT-ERP',
          causes: [
            'Zdalny węzeł nie dodaje extended community `ENCAP:8` (VXLAN) lub `Router MAC` wymaganego przez Symmetric IRB.',
            'Route-map po stronie zdalnej wycina nierozpoznane BGP extended communities.'
          ],
          resolution: [
            'Sprawdź w `show bgp l2vpn evpn <prefix> detail` na `ALPHA-BGW-01` obecność `ENCAP:8` i `Router MAC`.',
            'Włącz `send-community extended` po obu stronach lub zmień styk międzyproducencki na L3 VRF-Lite / Type-5.'
          ]
        },
        {
          symptom: 'Podwójne zalewanie BUM występuje przy próbie zestawienia bramy innego producenta w parze z NX-OS Anycast BGW',
          causes: [
            'Obca brama nie uczestniczy w elekcji DF opartej na Type-4 ES z NX-OS `site-id`.',
            'Obie bramy niezależnie wstrzykują ruch IMET (Type-3) BUM do lokalnej fabryki.'
          ],
          resolution: [
            'Nigdy nie mieszaj obcych bram VXLAN wewnątrz tego samego `site-id` NX-OS Multi-Site.',
            'Stosuj jednorodne bramy Cisco Nexus 9000 BGW w każdym ośrodku (`ALPHA-BGW-01/02`), a niejednorodne fabryki łącz przez L3 VRF-Lite.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Które dokumenty RFC definiują enkapsulację VXLAN, control plane EVPN, trasy Type-5 i łączenie domen EVPN DCI?', a: 'B1-B2: RFC 7348 definiuje VXLAN, RFC 7432/8365 definiują EVPN dla NVO3, RFC 9136 trasy prefiksów IP Type-5, a RFC 9014 łączenie nakładek EVPN. Szczegóły Senior: Łącznie rozdzielają data plane (UDP 4789) od sygnalizacji AFI 25/SAFI 70 (`ENCAP:8`), podczas gdy RFC 9014 formalizuje modele bram DCI (Decoupled vs Integrated, I-ES, UMR). Pytanie uzupełniające: Czy NX-OS Multi-Site używa mechanizmu UMR z RFC 9014? Nie, BGW NX-OS rozgłaszają trasy hostów Type-2 między ośrodkami, ukrywając PIP Leafów za VIP.', difficulty: 'Foundation' },
        { q: 'Czym różni się NX-OS EVPN Multi-Site od RFC 9014 w zakresie redundancji wielu bram Border Gateway?', a: 'B1-B2: RFC 9014 wymaga ręcznych Interconnect Ethernet Segments, a NX-OS wyprowadza redundancję automatycznie z `site-id` i Anycast VIP. Szczegóły Senior: W NX-OS polecenia `evpn multisite border-gateway 100` i wspólny `loopback100` (`10.100.100.1`) na `ALPHA-BGW-01/02` tworzą automatycznie active-active VIP dla unicast ECMP i elekcję DF po Type-4 bez ręcznej konfiguracji 10-bajtowych ESI. Pytanie uzupełniające: Kiedy NX-OS nadal używa PIP zamiast VIP? Przy aktywnym `dci-advertise-pip` (m.in. dla CloudSec lub wybranych trybów TRM/vPC BGW).', difficulty: 'Intermediate' },
        { q: 'Dlaczego brama Border Gateway musi przepisywać extended community Router MAC w reoryginowanych trasach Type-2 i Type-5?', a: 'B1-B2: Ponieważ zdalny ośrodek wysyła trasowane pakiety VXLAN do BGW, a nie bezpośrednio do źródłowego przełącznika Leaf. Szczegóły Senior: W Symmetric IRB (`TENANT-ERP` L3VNI `50100`) źródłowy VTEP (`BETA-LEAF-01`) wpisuje jako wewnętrzny docelowy MAC pakietu wartość `RMAC` kolejnego VTEP. Ponieważ `BETA-BGW-01` kieruje ruch do `ALPHA-BGW-01` (`10.100.100.1`), `ALPHA-BGW-01` wstawia własny RMAC, aby po dekapsulacji rozpoznać ramkę i ją trasować. Pytanie uzupełniające: Jakim poleceniem podejrzysz RMAC bramy BGW? `show nve interface nve 1 detail` lub `show bgp l2vpn evpn <prefix> detail`.', difficulty: 'Senior' },
        { q: 'Jeśli EuroForge przejmie firmę z przełącznikami EVPN innego producenta w czwartym DC, czy należy zestawić z nimi bezpośredni peering Multi-Site BGW do `ISN-RS-01`?', a: 'B1-B2: Nie — bezpośredni peering VXLAN Multi-Site między różnymi producentami grozi niezgodnością DF, Type-4 oraz BUM split-horizon. Szczegóły Senior: Mimo zgodności podstawowych formatów RFC 7432/8365/9136 rozszerzenia Multi-Site (Type-4 ES z `site-id`, tłumienie BUM na Anycast VIP, sygnalizacja PIP dla CloudSec) zależą od implementacji producenta. Przejęty ośrodek połącz przez L3 VRF-Lite eBGP (lub styk Type-5) dla `TENANT-OT-WMS`. Pytanie uzupełniające: Co zweryfikujesz w `show bgp l2vpn evpn detail` w testach międzyproducenckich? Obecność `ENCAP:8` oraz poprawnego `Router MAC`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Dekodowanie EVPN Extended Communities na granicy BGW',
        objectives: ['Powiązać atrybuty z wyjścia NX-OS BGP ze standardami RFC 7432/8365/9014/9136', 'Ocenić ryzyko styku DCI L2 vs L3 między producentami'],
        steps: [
          'Przeanalizuj pola wyjścia `show bgp l2vpn evpn 10.10.110.50/32 detail` i przypisz każde do RFC 7432, RFC 8365 lub NX-OS Multi-Site.',
          'Wyjaśnij, dlaczego Symmetric IRB wymaga przepisania Router MAC na `ALPHA-BGW-01` podczas rozgłaszania `10.10.110.50/32` do `DC-BETA`.',
          'Uzasadnij wybór styku L3 VRF-Lite zamiast łączenia VXLAN BGW, gdyby `DR-GAMMA` korzystało z fabryki innego producenta.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. ms5d2c-arch-underlay-isn-reqs
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-underlay-isn-reqs',
    {
      title: 'Вимоги до Inter-Site Network (ISN) та маршрутизації андерлею Multi-Site',
      designBrief:
        'Визначте суворі L3-вимоги до Inter-Site Network (ISN): досяжність Anycast VIP/PIP, jumbo MTU, субсекундний BFD, хешування ECMP та відсутність стану VXLAN на маршрутизаторах ISN.',
      overview:
        '**Inter-Site Network (ISN)** — це маршрутизований L3-транспорт, що зʼєднує Border Gateway `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`. Принципово важливо, що ISN не має **жодного знання про VXLAN**: маршрутизатори ISN не запускають `feature nv overlay`, не мають `nve1` і не розбирають внутрішні VLAN чи VRF тенантів. Їхня єдина задача — детермінована IP-досяжність із високим MTU між **Anycast VIP** (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) та **PIP** (`10.100.0.11/12`, `10.200.0.21/22`, `10.230.0.31/32`) із швидким виявленням збоїв (**BFD**) і ECMP за UDP-портом.',
      keyConcepts: [
        { term: 'Нульовий стан VXLAN у мережі ISN', detail: 'Маршрутизатори ISN пересилають звичайні IPv4/IPv6 пакети UDP порт `4789` виключно за зовнішніми `/32` маршрутами VIP/PIP BGW. Це дозволяє проходити через операторський MPLS L3VPN, темну оптику або виділене L3-ядро без залучення апаратних таблиць VXLAN.' },
        { term: 'Досяжність Anycast VIP (`/32`) + PIP (`/32`) та ECMP', detail: 'Обидва шлюзи `ALPHA-BGW-01` і `ALPHA-BGW-02` анонсують `10.100.100.1/32` (`loopback100`) в андерлей ISN, забезпечуючи `DC-BETA` та `DR-GAMMA` **active-active ECMP** на обидва BGW. Унікальні PIP (`10.100.0.11/32`, `10.100.0.12/32`) також потрібні для eBGP EVPN і CloudSec/TRM.' },
        { term: 'Бюджет MTU в ISN (>= 1550Б / ціль 9216Б)', detail: 'Стандартний IPv4 VXLAN додає **50 байтів** (54 байти з 802.1Q); шифрування **CloudSec** додає ще ~32 байти (разом 82–86 байтів). Кожен лінк ISN і канал оператора мусить пропускати **jumbo MTU** (`9216`, або мінімум `1554`–`1600` байтів без фрагментації), бо VXLAN-пакети з `DF=1` тихо відкидаються.' },
        { term: 'Субсекундний BFD і швидкий BGP-відкат', detail: 'Оскільки лінки BGW-to-ISN часто йдуть через оптичні транспондери або канали L2 WAN, де фізичний сигнал не гасне миттєво, **BFD** на пірингу ISN перемикає маршрути `10.100.100.1/32` за частки секунди.' }
      ],
      architectureDetails: [
        {
          title: 'Межа маршрутизації та інкапсуляції андерлею ISN EuroForge',
          detail: 'ASCII-шлях транспорту ISN:\n```\n  [ALPHA-BGW-01] (VIP 10.100.100.1 / PIP 10.100.0.11)\n       |  eBGP IPv4 Unicast + BFD (MTU 9216)          \n       v                                              \n  [ISN Core (Pure IP Routing - NO NVE/VXLAN)]  <== ECMP across UDP 4789 src-port\n       ^                                              \n       |  eBGP IPv4 Unicast + BFD (MTU 9216)          \n  [BETA-BGW-01/02] (VIP 10.200.100.1 / PIPs 10.200.0.21-22)\n```'
        },
        {
          title: 'Вибір протоколу маршрутизації андерлею ISN (eBGP IPv4 проти IGP)',
          detail: 'Cisco наполегливо рекомендує **eBGP IPv4 Unicast** (із `maximum-paths` на ISN і BGW) поверх DCI-аплінків замість розтягування OSPF/IS-IS в ISN. eBGP дає жорстку фільтрацію префіксів (`PL-ISN-EXPORT-VIP`) та ізолює внутрішні таймери OSPF від джитеру WAN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не анонсуйте `10.100.100.1/32` в ISN без `evpn multisite dci-tracking` на портах DCI та `maximum-paths 4` у BGP IPv4 unicast. Без `maximum-paths` `BETA-BGW-01` обере лише один шлях на `10.100.100.1/32`, заморозивши 50% ємності BGW; без тесту `df-bit` jumbo MTU TCP-потоки 1500 байтів тихо зависнуть.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевіряйте MTU андерлею ISN до запуску оверлеїв командою `ping <remote-vip> packet-size 8900 df-bit source loopback100`. Якщо агресивні таймери BFD спричиняють помилкові флапи через джитер WAN, послабте інтервали BFD (`multiplier 5` / `min_rx 250`) на проблемному підінтерфейсі без впливу на внутрішню фабрику.'
        }
      ],
      cliTitles: [
        'Налаштування андерлею ISN eBGP IPv4 Unicast, BFD і Jumbo MTU на ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка ECMP-шляхів Anycast VIP, стану BFD та Path MTU із DF-Bit (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.200.100.1/32` показує рівновартісні шляхи через аплінки ISN `ALPHA-BGW-01` (`maximum-paths 4`), `show bfd neighbors` звітує `Up`, а пінги `df-bit` на `1600` і `8900` байтів проходять без втрат.',
      comparisonTable: {
        title: 'Варіанти андерлею ISN для транспорту BGW VIP/PIP',
        headers: ['Критерій андерлею ISN', 'eBGP IPv4 Unicast (Рекомендовано)', 'Розтягнутий OSPF / IS-IS через ISN'],
        rows: [
          ['Ізоляція збоїв і LSA', 'Повна; обмін лише явними `/32` VIP/PIP', 'Хвилі LSA/LSP поширюються через WAN'],
          ['Детальність фільтрації префіксів', 'Вхідний/вихідний `prefix-list` на сусіда', 'Обмежена фільтрація всередині області OSPF / рівня IS-IS'],
          ['Балансування Anycast VIP', 'Потрібен `maximum-paths` + `bgp multipath`', 'Нативний IGP ECMP за рівних метрик'],
          ['Інтеграція з BFD', 'Посусідський `bfd` миттєво відкликає BGP', 'Поінтерфейсний `ip ospf bfd` / `isis bfd`'],
          ['Сумісність з операторським MPLS L3VPN', 'Нативний PE-CE eBGP стик на межі WAN', 'Потребує sham-link / складного мульти-area']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Короткі SSH/ICMP пакети проходять між DC-ALPHA та DC-BETA, але реплікація БД ERP і великі HTTP-відповіді зависають',
          causes: [
            'Проміжний комутатор ISN або канал оператора має MTU `1500` байтів, відкидаючи 1550-байтові VXLAN-пакети з `DF=1`.',
            'MTU підняли на `ALPHA-BGW-01` (`9216`), але забули на `ISN-PE-01` або `BETA-BGW-01`.'
          ],
          resolution: [
            'Виконайте ступінчастий `ping <remote-vip> source loopback100 packet-size <1500..9000> df-bit` покроково через ISN для пошуку вузького місця.',
            'Підніміть фізичний і L3 MTU до `9216` (або мінімум `1600` із запасом під CloudSec) на кожному хопі ISN.'
          ]
        },
        {
          symptom: 'Міжсайтовий VXLAN-трафік із DC-ALPHA потрапляє лише на BETA-BGW-01, а лінки BETA-BGW-02 простоюють',
          causes: [
            'Пропущено `maximum-paths` у `router bgp -> address-family ipv4 unicast` на `ALPHA-BGW-01/02` або маршрутизаторах ISN.',
            '`BETA-BGW-02` анонсує `10.200.100.1/32` із довшим AS-path або гіршим MED через резервний WAN.'
          ],
          resolution: [
            'Додайте `maximum-paths 4` (або `maximum-paths eibgp`) в `address-family ipv4 unicast` і вирівняйте `AS_PATH` / MED для `BETA-BGW-01` та `BETA-BGW-02`.',
            'Перевірте наявність кількох next-hop у `show ip route 10.200.100.1/32`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чи потрібні на мережі Inter-Site Network (ISN) команди `feature nv overlay`, VNI або тенантні VRF?', a: 'B1-B2: Ні, ISN — це звичайна L3 IP-мережа, що маршрутизує зовнішні VXLAN-пакети між loopback-адресами BGW. Деталі Senior: Маршрутизаторам ISN потрібна лише IP-досяжність `/32` для Anycast VIP (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) та PIP (`loopback0`), а також достатній MTU для заголовків VXLAN. Це дозволяє будувати DCI поверх MPLS L3VPN, темної оптики чи IP-магістралі без тенантного стану. Уточнення: Який мінімальний MTU потрібен в ISN для нешифрованих кадрів 1500Б? 1550 байтів без тегу (1554 з 802.1Q), рекомендовано 9216.', difficulty: 'Foundation' },
        { q: 'Чому через ISN мають маршрутизуватися як Anycast VIP (`loopback100`), так і унікальні PIP (`loopback0`)?', a: 'B1-B2: VIP забезпечує ECMP-балансування даних між BGW, тоді як унікальні PIP ідентифікують окремі BGW для BGP-пірингу та спецфункцій. Деталі Senior: Віддалені BGW шлють дані на `10.100.100.1` (Anycast VIP), розподіляючи потоки між `ALPHA-BGW-01` і `ALPHA-BGW-02`. Натомість eBGP EVPN до `ISN-RS-01`, сесії CloudSec, vPC BGW і TRM потребують унікальних `loopback0` PIP (`10.100.0.11`, `10.100.0.12`). Уточнення: Яка команда перевіряє досяжність VIP великими кадрами? `ping <remote-vip> source <local-vip> packet-size 8900 df-bit`.', difficulty: 'Intermediate' },
        { q: 'Як BFD взаємодіє з eBGP IPv4 unicast на лінках ISN під час прихованого оптичного обриву на DWDM?', a: 'B1-B2: BFD виявляє втрату звʼязку за мілісекунди й миттєво відкликає маршрут BGP замість очікування 90–180 секунд. Деталі Senior: Коли транспондери DWDM тримають фізичний лінк SFP у стані Up при обриві дальньої ділянки, звичайний BGP чекає закінчення Hold-таймера. Посусідський `bfd` скидає сесію за `3 x 100мс = 300мс`, прибираючи мертвий шлях до `10.200.100.1/32`. Уточнення: Чи варто ставити 50 мс BFD на міжконтинентальний WAN із 40 мс RTT? Ні, налаштовуйте інтервали понад 2x–3x від максимального джитеру RTT.', difficulty: 'Senior' },
        { q: 'Чому на IPv4-андерлеї ISN потрібно вмикати `maximum-paths`, навіть якщо ISN працює в єдиній операторській AS?', a: 'B1-B2: Без `maximum-paths` BGP обере лише один найкращий шлях до `10.200.100.1/32`, залишаючи другий BGW без вхідного трафіку. Деталі Senior: І `BETA-BGW-01`, і `BETA-BGW-02` анонсують `10.200.100.1/32` в eBGP. Типово BGP інсталює лише одного переможця за найменшим Router-ID або IP сусіда. Увімкнення `maximum-paths` додає обидва next-hop у FIB, дозволяючи ISN хешувати потоки за зовнішнім UDP-портом джерела. Уточнення: Що станеться, якщо один BGW має довший `AS_PATH`? ECMP проігнорує його без вирівнювання або обережного `multipath-relax`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Бюджет MTU в андерлеї ISN та перевірка ECMP для Anycast VIP',
        objectives: ['Порахувати точні мінімуми MTU для VXLAN і CloudSec в ISN', 'Перевірити eBGP multipath і перемикання BFD для `10.200.100.1/32`'],
        steps: [
          'Обчисліть мінімальний IP MTU в ISN для 1500Б тенантних кадрів із: (а) базовим IPv4 VXLAN, (б) зовнішнім 802.1Q VXLAN і (в) шифрованим CloudSec Multi-Site.',
          'Складіть конфігурацію eBGP IPv4 unicast для `ALPHA-BGW-01` з анонсом `10.100.100.1/32` та `10.100.0.11/32`, `bfd` і `maximum-paths 4`.',
          'Поясніть, як `ALPHA-BGW-01` обробляє `10.200.100.1/32`, коли `BETA-BGW-01` та `BETA-BGW-02` анонсують однакові метрики через `ISN-PE-01/02`.'
        ]
      }
    },
    {
      title: 'Wymagania Inter-Site Network (ISN) i routingu underlay w Multi-Site',
      designBrief:
        'Określ ścisłe wymagania warstwy L3 dla Inter-Site Network (ISN): osiągalność Anycast VIP/PIP, jumbo MTU, subsekundowy BFD, haszowanie ECMP oraz brak stanu VXLAN na routerach ISN.',
      overview:
        '**Inter-Site Network (ISN)** to trasowany transport warstwy L3 łączący bramy Border Gateway ośrodków `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`. Kluczową cechą ISN jest **całkowity brak świadomości VXLAN**: routery ISN nie uruchamiają `feature nv overlay`, nie utrzymują interfejsów `nve1` i nie zaglądają w sieci VLAN ani VRF najemców. Ich jedynym zadaniem jest deterministyczna osiągalność IP z wysokim MTU między **Anycast VIP** (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) oraz **PIP** (`10.100.0.11/12`, `10.200.0.21/22`, `10.230.0.31/32`) wraz z szybkim wykrywaniem awarii (**BFD**) i ECMP po porcie UDP.',
      keyConcepts: [
        { term: 'Zerowy stan VXLAN w sieci ISN', detail: 'Routery ISN przekazują zwykłe pakiety IPv4/IPv6 na porcie UDP `4789` wyłącznie na podstawie zewnętrznych tras `/32` VIP/PIP bram BGW. Pozwala to przechodzić przez operatorski MPLS L3VPN, ciemne włókno lub dedykowany rdzeń IP bez obciążania sprzętu stanem VXLAN.' },
        { term: 'Osiągalność Anycast VIP (`/32`) + PIP (`/32`) i ECMP', detail: 'Zarówno `ALPHA-BGW-01`, jak i `ALPHA-BGW-02` rozgłaszają `10.100.100.1/32` (`loopback100`) do underlay ISN, zapewniając `DC-BETA` i `DR-GAMMA` ścieżki **active-active ECMP** do obu BGW. Unikalne PIP (`10.100.0.11/32`, `10.100.0.12/32`) służą do sesji eBGP EVPN oraz CloudSec/TRM.' },
        { term: 'Budżet MTU w ISN (>= 1550B / cel 9216B)', detail: 'Standardowy IPv4 VXLAN dodaje **50 bajtów** (54B z tagiem 802.1Q); szyfrowanie **CloudSec** dorzuca ~32 bajty (łącznie 82–86B). Każde łącze ISN i obwód operatorski musi przenosić **jumbo MTU** (`9216`, minimum `1554`–`1600` bajtów bez fragmentacji), ponieważ pakiety VXLAN z `DF=1` są cicho odrzucane.' },
        { term: 'Subsekundowy BFD i szybkie przełączanie BGP', detail: 'Ponieważ łącza BGW-to-ISN często przechodzą przez transpondery optyczne lub łącza L2 WAN maskujące fizyczny zanik linku, włączenie **BFD** na sesjach ISN zapewnia zbieżność dla `10.100.100.1/32` poniżej sekundy.' }
      ],
      architectureDetails: [
        {
          title: 'Granica routingu i enkapsulacji underlay ISN w EuroForge',
          detail: 'Ścieżka transportu ISN ASCII:\n```\n  [ALPHA-BGW-01] (VIP 10.100.100.1 / PIP 10.100.0.11)\n       |  eBGP IPv4 Unicast + BFD (MTU 9216)          \n       v                                              \n  [ISN Core (Pure IP Routing - NO NVE/VXLAN)]  <== ECMP across UDP 4789 src-port\n       ^                                              \n       |  eBGP IPv4 Unicast + BFD (MTU 9216)          \n  [BETA-BGW-01/02] (VIP 10.200.100.1 / PIPs 10.200.0.21-22)\n```'
        },
        {
          title: 'Wybór protokołu routingu underlay ISN (eBGP IPv4 vs IGP)',
          detail: 'Cisco zdecydowanie zaleca **eBGP IPv4 Unicast** (z `maximum-paths` na ISN i BGW) na łączach DCI zamiast rozciągania OSPF/IS-IS do ISN. eBGP zapewnia precyzyjne filtrowanie prefiksów (`PL-ISN-EXPORT-VIP`) oraz izoluje wewnętrzne timery OSPF od fluktuacji WAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie rozgłaszaj `10.100.100.1/32` do ISN bez `evpn multisite dci-tracking` na portach DCI oraz `maximum-paths 4` w BGP IPv4 unicast. Brak `maximum-paths` powoduje wybór tylko jednej ścieżki do `10.100.100.1/32` (marnując 50% pojemności BGW), a brak testu `df-bit` jumbo MTU prowadzi do cichego zawieszania sesji TCP 1500B.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zweryfikuj MTU underlay ISN przed uruchomieniem nakładek EVPN poleceniem `ping <remote-vip> packet-size 8900 df-bit source loopback100`. Jeśli agresywne timery BFD powodują fałszywe zaniki na łączu WAN o wysokim jitterze, wydłuż interwały BFD (`multiplier 5` / `min_rx 250`) na tym podinterfejsie bez ruszania wewnętrznej fabryki.'
        }
      ],
      cliTitles: [
        'Konfiguracja underlay ISN eBGP IPv4 Unicast, BFD i Jumbo MTU na ALPHA-BGW-01 (Simulated evidence)',
        'Weryfikacja ścieżek ECMP Anycast VIP, stanu BFD i Path MTU z DF-Bit (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.200.100.1/32` pokazuje równokosztowe ścieżki przez łącza ISN `ALPHA-BGW-01` (`maximum-paths 4`), `show bfd neighbors` raportuje `Up`, a testy `df-bit` dla `1600` i `8900` bajtów przechodzą z 0% strat.',
      comparisonTable: {
        title: 'Opcje projektu underlay ISN dla transportu BGW VIP/PIP',
        headers: ['Kryterium underlay ISN', 'eBGP IPv4 Unicast (Zalecane)', 'Rozciągnięty OSPF / IS-IS przez ISN'],
        rows: [
          ['Izolacja awarii i LSA', 'Pełna; wymieniane wyłącznie jawne `/32` VIP/PIP', 'Przeliczanie LSA/LSP przechodzi przez łącza WAN'],
          ['Granulacja filtrowania prefiksów', 'Listy `prefix-list` / `route-map` per sąsiad', 'Ograniczone filtrowanie wewnątrz obszaru OSPF / poziomu IS-IS'],
          ['Podział obciążenia Anycast VIP', 'Wymaga `maximum-paths` + `bgp multipath`', 'Natywny IGP ECMP przy równych metrykach'],
          ['Integracja BFD', 'Per-sąsiad `bfd` natychmiast wycofuje trasy BGP', 'Per-interfejs `ip ospf bfd` / `isis bfd`'],
          ['Dopasowanie do MPLS L3VPN', 'Natywny styk PE-CE eBGP na granicy WAN', 'Wymaga sham-linków / złożoności multi-area']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Małe pakiety SSH/ICMP działają między DC-ALPHA i DC-BETA, lecz replikacja bazy ERP i duże transfery HTTP zamierają',
          causes: [
            'Pośredni przełącznik ISN lub łącze operatorskie wymusza MTU `1500` bajtów, odrzucając 1550-bajtowe ramki VXLAN z `DF=1`.',
            'MTU zwiększono na `ALPHA-BGW-01` (`9216`), ale pominięto `ISN-PE-01` lub `BETA-BGW-01`.'
          ],
          resolution: [
            'Uruchom stopniowany `ping <remote-vip> source loopback100 packet-size <1500..9000> df-bit` skok po skoku przez ISN, aby wskazać wąskie gardło.',
            'Podnieś fizyczne i L3 MTU do `9216` (lub minimum `1600` na obwodach WAN z zapasem pod CloudSec) na każdym skoku ISN.'
          ]
        },
        {
          symptom: 'Tylko BETA-BGW-01 odbiera międzystrefowy ruch VXLAN z DC-ALPHA, a łącza BETA-BGW-02 stoją bezczynnie',
          causes: [
            'Brakuje `maximum-paths` w `router bgp -> address-family ipv4 unicast` na `ALPHA-BGW-01/02` lub routerach rdzenia ISN.',
            '`BETA-BGW-02` rozgłasza `10.200.100.1/32` z dłuższą ścieżką AS lub gorszym MED przez zapasowy WAN.'
          ],
          resolution: [
            'Dodaj `maximum-paths 4` (lub `maximum-paths eibgp`) w `address-family ipv4 unicast` i wyrównaj długość `AS_PATH` / MED między `BETA-BGW-01` a `BETA-BGW-02`.',
            'Potwierdź obecność wielu next-hopów w `show ip route 10.200.100.1/32`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Czy w sieci Inter-Site Network (ISN) trzeba włączać `feature nv overlay`, VNI lub VRF najemców?', a: 'B1-B2: Nie, ISN to zwykła sieć IP L3 trasująca zewnętrzne pakiety VXLAN między loopbackami BGW. Szczegóły Senior: Routery ISN potrzebują wyłącznie osiągalności `/32` dla Anycast VIP (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) i PIP (`loopback0`) oraz odpowiedniego MTU dla nagłówków VXLAN. Pozwala to przenosić DCI przez MPLS L3VPN, ciemne włókno lub szkielet IP bez stanu najemców. Pytanie uzupełniające: Jakie minimalne MTU musi obsłużyć ISN dla nieszyfrowanych ramek 1500B? 1550 bajtów bez tagu (1554B z 802.1Q), zalecane 9216B.', difficulty: 'Foundation' },
        { q: 'Dlaczego zarówno Anycast VIP (`loopback100`), jak i unikalne PIP (`loopback0`) muszą być osiągalne przez ISN?', a: 'B1-B2: VIP odpowiada za podział ruchu danych ECMP między BGW, natomiast unikalne PIP identyfikują konkretne BGW w peeringu BGP i funkcjach specjalnych. Szczegóły Senior: Zdalne BGW kierują ruch danych na `10.100.100.1` (Anycast VIP), dzięki czemu ECMP w ISN rozkłada przepływy na `ALPHA-BGW-01` i `ALPHA-BGW-02`. Z kolei sesje eBGP EVPN do `ISN-RS-01`, tunele CloudSec, vPC BGW i TRM wymagają unikalnych adresów `loopback0` PIP (`10.100.0.11`, `10.100.0.12`). Pytanie uzupełniające: Jakie polecenie sprawdza osiągalność VIP dużymi ramkami? `ping <remote-vip> source <local-vip> packet-size 8900 df-bit`.', difficulty: 'Intermediate' },
        { q: 'Jak BFD współpracuje z eBGP IPv4 unicast na łączach ISN podczas awarii transpondera optycznego?', a: 'B1-B2: BFD wykrywa przerwę w przekazywaniu w milisekundy i natychmiast wycofuje trasę BGP zamiast czekać 90–180 sekund na timer BGP. Szczegóły Senior: Gdy sprzęt DWDM maskuje zdalne cięcie włókna i port SFP utrzymuje stan Up, standardowy BGP czeka do wygaśnięcia Hold Timera. Sąsiedzki `bfd` zrywa sesję w `3 x 100ms = 300ms`, usuwając martwą ścieżkę do `10.200.100.1/32` i kierując ruch na sprawny BGW. Pytanie uzupełniające: Czy stosować agresywny BFD 50 ms na łączu transkontynentalnym o RTT 40 ms? Nie, ustaw interwały powyżej 2x–3x maksymalnego jittera RTT.', difficulty: 'Senior' },
        { q: 'Dlaczego konfigurujesz `maximum-paths` w IPv4 underlay ISN nawet wtedy, gdy ISN korzysta z jednego AS operatora?', a: 'B1-B2: Bez `maximum-paths` BGP instaluje tylko jedną najlepszą ścieżkę do `10.200.100.1/32`, pozostawiając drugi BGW bez ruchu przychodzącego. Szczegóły Senior: Zarówno `BETA-BGW-01`, jak i `BETA-BGW-02` ogłaszają `10.200.100.1/32` do eBGP. Domyślnie BGP wybiera jednego zwycięzcę po najniższym Router-ID lub adresie IP sąsiada. Włączenie `maximum-paths` instaluje równokosztowe ścieżki do obu BGW, umożliwiając routerom ISN haszowanie po zewnętrznym porcie źródłowym UDP. Pytanie uzupełniające: Co jeśli jeden BGW ma dłuższy `AS_PATH`? ECMP go pominie bez wyrównania ścieżek lub ostrożnego `multipath-relax`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Budżet MTU underlay ISN i weryfikacja ECMP dla Anycast VIP',
        objectives: ['Obliczyć dokładne minimalne MTU dla VXLAN i CloudSec przez obwody ISN', 'Zweryfikować eBGP multipath i przełączenie BFD dla `10.200.100.1/32`'],
        steps: [
          'Policz minimalne wymagane IP MTU w ISN dla ramek najemcy 1500B przy: (a) zwykłym IPv4 VXLAN, (b) zewnętrznym 802.1Q VXLAN oraz (c) szyfrowanym CloudSec Multi-Site.',
          'Zapisz konfigurację eBGP IPv4 unicast dla `ALPHA-BGW-01` rozgłaszającą `10.100.100.1/32` i `10.100.0.11/32` z `bfd` i `maximum-paths 4`.',
          'Wyjaśnij zachowanie `ALPHA-BGW-01` dla `10.200.100.1/32`, gdy `BETA-BGW-01` i `BETA-BGW-02` ogłaszają identyczne metryki przez `ISN-PE-01/02`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. ms5d2c-arch-overlay-fullmesh-vs-rs
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-overlay-fullmesh-vs-rs',
    {
      title: 'Повна решітка eBGP в оверлеї проти Multi-Site Route Server (ISN-RS-01/02): масштабування, Next-Hop Unchanged та RT-Constraint',
      designBrief:
        'Порівняйте пряму повну решітку eBGP між BGW із зовнішніми Multi-Site Route Server (`ISN-RS-01/02`, AS 65099), зосередившись на `next-hop-unchanged`, `retain route-target all`, `AS_PATH` та RFC 4684 RT-Constraint.',
      overview:
        'Коли мережа переростає два дата-центри — як EuroForge із `DC-ALPHA`, `DC-BETA` та `DR-GAMMA` (6 BGW, або 10+ у майбутньому) — **повна решітка eBGP EVPN** між усіма BGW зростає квадратично (`N*(N-1)/2` сесій). Введення резервованих **Multi-Site EVPN Route Server** (`ISN-RS-01` та `ISN-RS-02` в `ASN 65099`) скорочує кількість міжсайтових сесій на кожному BGW до двох. Оскільки Route Server не стоять у потоці даних, їм критично потрібні **`next-hop-unchanged`**, **`retain route-target all`**, **`send-community extended`** і фільтрація **Route Target Constraint (RFC 4684)**.',
      keyConcepts: [
        { term: 'Квадратична решітка (`N*(N-1)/2`) проти лінійного масштабу RS (`2N`)', detail: 'Для 6 BGW у 3 сайтах EuroForge повна решітка потребує `15` сесій eBGP EVPN; для 10 сайтів (20 BGW) — `190` сесій і переналаштування всіх старих BGW при запуску нового сайту. З `ISN-RS-01/02` кожен BGW має лише **2** сесії незалежно від кількості регіонів.' },
        { term: 'Обовʼязковий `next-hop-unchanged` на `ISN-RS-01/02`', detail: 'Стандартний eBGP змінює `NEXT_HOP` на IP відправника (`10.255.99.11`). Оскільки `ISN-RS-01/02` не мають NVE-інтерфейсів, переписування `NEXT_HOP` спрямувало б VXLAN-трафік у Route Server і спричинило blackholing. `next-hop-unchanged` зберігає `10.100.100.1` / `10.200.100.1` як адресу тунелю.' },
        { term: 'Обовʼязковий `retain route-target all` на Route Server', detail: 'Оскільки на `ISN-RS-01/02` немає жодного тенантного VRF (`TENANT-ERP`, `TENANT-OT-WMS`) чи L2VNI (`10110`), типова фільтрація EVPN мовчки відкидала б усі маршрути. `retain route-target all` під `address-family l2vpn evpn` вимикає локальне відкидання за RT.' },
        { term: 'RFC 4684 Route Target Constraint (`rtfilter`) для масштабу', detail: 'Якщо `TENANT-OT-WMS` існує лише в `DC-ALPHA` і `DC-BETA`, а `DR-GAMMA` обслуговує лише `TENANT-ERP`, передача маршрутів `TENANT-OT-WMS` на `GAMMA-BGW-01/02` марнує памʼять. **RFC 4684 (`address-family ipv4 rtfilter`)** дозволяє BGW сигналізувати на `ISN-RS-01/02` лише потрібні їм RT.' }
      ],
      architectureDetails: [
        {
          title: 'Топологія повної решітки eBGP проти виділених ISN-RS-01/02',
          detail: 'ASCII-порівняння масштабування Control Plane:\n```\n  Full-Mesh (O(N^2) sessions)             Route Server Model (O(2N) sessions)\n  [ALPHA-BGW-01/02]---[BETA-BGW-01/02]    [ALPHA-BGW-01/02]    [BETA-BGW-01/02]\n         \\    \\       /    /                      \\     \\      /     /\n          \\    \\     /    /                        v     v    v     v\n           [GAMMA-BGW-01/02]                       [ISN-RS-01] [ISN-RS-02] (AS 65099)\n                                                         ^     ^\n                                                         |     |\n                                                    [GAMMA-BGW-01/02]\n```'
        },
        {
          title: 'Вибір платформи для Multi-Site Route Server',
          detail: 'Оскільки `ISN-RS-01/02` не пересилають пакети даних VXLAN, їм не потрібні високошвидкісні 100G ASIC чи апаратні таблиці NVE; вони можуть працювати на виділених Nexus 9300, віртуальних маршрутизаторах Catalyst 8000v / IOS-XRv або NX-OS 9000v VM за умови підтримки `l2vpn evpn`, `next-hop-unchanged` і `retain route-target all`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `next-hop-self` і не пропускайте `next-hop-unchanged` у вихідних політиках `ISN-RS-01/02`; навіть одна пропущена команда `next-hop-unchanged` змусить BGW будувати VXLAN-тунелі до `10.255.99.11` (Route Server), миттєво поклавши міжсайтовий трафік.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Завжди розгортайте `ISN-RS-01` та `ISN-RS-02` парою active-active, оновлюючи політики по одному RS за раз. Перед увімкненням `rtfilter` (RFC 4684) на робочому RS памʼятайте, що додавання нового address-family скидає сесію BGP (якщо не активний Graceful Restart); спершу змініть `ISN-RS-02`, поки `ISN-RS-01` тримає маршрути.'
        },
        { term: 'Детермінований відкат (Rollback)', title: 'Детермінований відкат (Rollback)', detail: 'Відкат (rollback): зберігайте резервну конфігурацію пірінгу або відновіть попередню конфігурацію ISN Route Server із збереженого checkpoint NX-OS до перенаправлення трафіку.' }
      ],
      cliTitles: [
        'Конфігурація Multi-Site EVPN Route Server на ISN-RS-01 (ASN 65099) (Simulated evidence)',
        'Перевірка незмінних BGW VIP Next-Hop і фільтрації RT-Constraint на ISN-RS-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32` на `ISN-RS-01` і `BETA-BGW-01` показує `next-hop`, збережений як `10.100.100.1` (а не `10.255.99.11`), а `show bgp l2vpn evpn summary` підтверджує лінійний піринг `2N` на кожен BGW.',
      comparisonTable: {
        title: 'Топологія міжсайтового Control Plane: пряма решітка проти ISN Route Server',
        headers: ['Показник дизайну', 'Пряма решітка eBGP Full-Mesh', 'Виділені ISN Route Server (`ISN-RS-01/02`)'],
        rows: [
          ['Кількість сесій (3 сайти / 6 BGW)', '15 міжсайтових сесій BGP', '12 сесій загалом (2 на кожен BGW; лінійний ріст)'],
          ['Кількість сесій (6 сайтів / 12 BGW)', '66 міжсайтових сесій BGP', '24 сесії загалом (досі по 2 на BGW)'],
          ['Вплив підключення нового сайту', 'Треба змінювати всі наявні BGW усіх сайтів', 'Налаштування лише нових BGW + `ISN-RS-01/02`'],
          ['Обробка Next-Hop', 'Нативний eBGP ставить Next-Hop відправника BGW VIP', 'Потрібен явний `next-hop-unchanged` на RS'],
          ['Збереження та фільтрація RT', 'BGW використовують `retain route-target all` локально', 'RS потребує `retain route-target all` + опційний `rtfilter`'],
          ['Ізоляція відмов Control Plane', 'Падіння сесії зачіпає 1 пару BGW', 'Пара RS (`01/02`) прибирає єдину точку відмови']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BETA-BGW-01 додає NVE peer `10.255.99.11` (ISN-RS-01) і відкидає весь міжсайтовий VXLAN-трафік TENANT-ERP',
          causes: [
            'Пропущено `next-hop-unchanged` у шаблоні/сусіді `l2vpn evpn` на `ISN-RS-01`.',
            'Стандартний eBGP перезаписав `10.100.100.1` на `10.255.99.11`, скерувавши VXLAN у Route Server.'
          ],
          resolution: [
            'Додайте `next-hop-unchanged` під `address-family l2vpn evpn` на `ISN-RS-01` і `ISN-RS-02` до всіх BGW-сусідів.',
            'Виконайте `clear bgp l2vpn evpn * soft` і перевірте в `show nve peers` на `BETA-BGW-01`, що присутній `10.100.100.1` замість `10.255.99.11`.'
          ]
        },
        {
          symptom: 'ISN-RS-01 приймає EVPN-маршрути від ALPHA-BGW-01 у `Received`, але анонсує 0 маршрутів до BETA-BGW-01',
          causes: [
            'Відсутня команда `retain route-target all` під `router bgp 65099 -> address-family l2vpn evpn` на `ISN-RS-01`.',
            'Без локальних VRF/VNI під `65000:10110` `ISN-RS-01` мовчки відкидає маршрути до збереження в RIB.'
          ],
          resolution: [
            'Налаштуйте `retain route-target all` під `address-family l2vpn evpn` на обох `ISN-RS-01` і `ISN-RS-02`.',
            'Переконайтеся, що `show bgp l2vpn evpn summary` має ненульовий `PfxRcd` і `advertised-routes` до `10.200.0.21` заповнюється.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Коли варто обирати Multi-Site Route Server (`ISN-RS-01/02`) замість прямої повної решітки eBGP між BGW?', a: 'B1-B2: Для двох сайтів пряма решітка проста; починаючи з трьох і більше сайтів, Route Server рятують від квадратичного зростання сесій BGP. Деталі Senior: Прямий піринг для 2 сайтів (4 BGW) — це лише 4 сесії, тоді як для 5 сайтів (10 BGW) — уже 45 сесій і зміна конфігурації всіх BGW при додаванні кожного нового ЦОД. Із `ISN-RS-01/02` кожен BGW має лише 2 сесії. Уточнення: Що трапиться, якщо обидва `ISN-RS-01` і `ISN-RS-02` впадуть одночасно? Сесії BGP вичерпають таймери й маршрути зникнуть, якщо не налаштовано Graceful Restart / Long-Lived GR.', difficulty: 'Foundation' },
        { q: 'Чому на eBGP EVPN Route Server обовʼязкові обидві команди: `next-hop-unchanged` і `retain route-target all`?', a: 'B1-B2: `retain route-target all` не дає RS викидати маршрути чужих VRF, а `next-hop-unchanged` лишає потік даних безпосередньо між BGW. Деталі Senior: Оскільки `ISN-RS-01` не містить тенантних VRF або NVE, без `retain route-target all` він відфільтрує всі вхідні EVPN NLRI. Без `next-hop-unchanged` eBGP замінить `10.100.100.1` на `10.255.99.11`, зацикливши VXLAN-інкапсуляцію на control-plane вузол. Уточнення: Чи потрібен `peer-type fabric-external` на самому `ISN-RS-01`? Ні, `peer-type fabric-external` налаштовується на BGW.', difficulty: 'Intermediate' },
        { q: 'Як RFC 4684 Route Target Constraint (`rtfilter`) підвищує масштаб Route Server і BGW у мультитенантному середовищі?', a: 'B1-B2: RT-Constraint повідомляє Route Server, які тенанти реально розміщені на кожному сайті, щоб не розсилати зайві маршрути. Деталі Senior: Узгодивши `address-family ipv4 rtfilter`, `GAMMA-BGW-01` оголошує підписку на `65000:50100` (`TENANT-ERP`) і не просить `65000:50200` (`TENANT-OT-WMS`), якщо OT/WMS відсутній у `DR-GAMMA`. `ISN-RS-01` фільтрує вихідні оновлення під конкретний BGW, економлячи памʼять і CPU. Уточнення: Чому все одно потрібен уважний баланс із `retain route-target all`? RS має приймати всі маршрути BGW і спиратися на таблицю `rtfilter` для вибіркової роздачі.', difficulty: 'Senior' },
        { q: 'Якщо `ISN-RS-01` запущено як віртуальний маршрутизатор у DC-ALPHA, а `ISN-RS-02` у DC-BETA, як уникнути ізоляції control plane при знеструмленні DC-ALPHA?', a: 'B1-B2: Розміщуйте `ISN-RS-01` і `ISN-RS-02` у різних доменах відмови (або в нейтральному ядрі WAN) та анонсуйте їхні loopback через андерлей ISN незалежно від оверлею. Деталі Senior: Розміщення обох RS всередині `DC-ALPHA` створює спільну долю відмови: падіння живлення `DC-ALPHA` покладе міжсайтовий control plane і між `DC-BETA` та `DR-GAMMA`. Рознесення по різних локаціях (`DC-ALPHA` OOB/ISN та `DC-BETA`/`DR-GAMMA`) із маршрутизацією через ISN underlay гарантує виживання. Уточнення: Що станеться, якщо на `ALPHA-BGW-01` лишити `rewrite-evpn-rt-asn` при пірингу з `ISN-RS-01`? Авто-RT перепишуться під `65099:VNI`, тому краще використовувати явні спільні RT.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання пари Multi-Site Route Server (ISN-RS-01/02) із `next-hop-unchanged`',
        objectives: ['Порахувати економію сесій для 3–6 сайтів EuroForge', 'Перевірити `next-hop-unchanged` та `retain route-target all` на `ISN-RS-01`'],
        steps: [
          'Порівняйте сумарну кількість eBGP-сесій для 3, 4 та 6 сайтів із двома BGW у моделі Full-Mesh проти `ISN-RS-01/02`.',
          'Напишіть шаблон BGP на `ISN-RS-01` для `DC-ALPHA`, `DC-BETA` і `DR-GAMMA` з `next-hop-unchanged`, `retain route-target all` та `ebgp-multihop 5`.',
          'Поясніть, як `address-family ipv4 rtfilter` запобігає отриманню маршрутів `TENANT-OT-WMS` на `GAMMA-BGW-01/02`, якщо `L3VNI 50200` там не налаштовано.'
        ]
      }
    },
    {
      title: 'Pełna siatka eBGP overlay vs Multi-Site Route Servers (ISN-RS-01/02): skalowalność, Next-Hop Unchanged i RT-Constraint',
      designBrief:
        'Porównaj bezpośrednią pełną siatkę eBGP między BGW z zewnętrznymi serwerami tras Multi-Site (`ISN-RS-01/02`, AS 65099), skupiając się na `next-hop-unchanged`, `retain route-target all`, `AS_PATH` i RFC 4684 RT-Constraint.',
      overview:
        'Gdy sieć przekracza dwa centra danych — jak EuroForge łączący `DC-ALPHA`, `DC-BETA` i `DR-GAMMA` (6 BGW, a docelowo 10+ w kolejnych regionach) — **pełna siatka eBGP EVPN** między wszystkimi BGW rośnie kwadratowo (`N*(N-1)/2` sesji). Wstawienie redundantnych **Multi-Site EVPN Route Servers** (`ISN-RS-01` i `ISN-RS-02` w `ASN 65099`) ogranicza liczbę sesji międzystrefowych na każdym BGW do zaledwie dwóch. Ponieważ Route Servery nie leżą w ścieżce danych, wymagają **`next-hop-unchanged`**, **`retain route-target all`**, **`send-community extended`** oraz przemyślanego **Route Target Constraint (RFC 4684)**.',
      keyConcepts: [
        { term: 'Siatka kwadratowa (`N*(N-1)/2`) vs skalowanie liniowe RS (`2N`)', detail: 'Dla 6 BGW w 3 ośrodkach EuroForge full-mesh wymaga `15` sesji eBGP EVPN; przy 10 ośrodkach (20 BGW) rośnie do `190` sesji i wymusza zmiany na każdym istniejącym BGW przy dodaniu nowej lokalizacji. Z `ISN-RS-01/02` każdy BGW utrzymuje tylko **2** sesje niezależnie od liczby regionów.' },
        { term: 'Obowiązkowe `next-hop-unchanged` na `ISN-RS-01/02`', detail: 'Standardowy eBGP zmienia `NEXT_HOP` na IP nadawcy (`10.255.99.11`). Ponieważ `ISN-RS-01/02` to węzły wyłącznie control plane bez interfejsów NVE, nadpisanie `NEXT_HOP` skierowałoby ruch VXLAN do Route Servera w czarną dziurę. `next-hop-unchanged` zachowuje `10.100.100.1` / `10.200.100.1`.' },
        { term: 'Obowiązkowe `retain route-target all` na Route Serverach', detail: 'Ponieważ `ISN-RS-01/02` nie mają skonfigurowanych VRF najemców (`TENANT-ERP`, `TENANT-OT-WMS`) ani L2VNI (`10110`), domyślne filtrowanie EVPN odrzuciłoby wszystkie trasy. `retain route-target all` w `address-family l2vpn evpn` wyłącza lokalne odrzucanie po RT.' },
        { term: 'RFC 4684 Route Target Constraint (`rtfilter`) dla skali', detail: 'Gdy `TENANT-OT-WMS` istnieje tylko w `DC-ALPHA` i `DC-BETA`, a `DR-GAMMA` hostuje tylko `TENANT-ERP`, wysyłanie tras `TENANT-OT-WMS` do `GAMMA-BGW-01/02` marnuje pamięć. **RFC 4684 (`address-family ipv4 rtfilter`)** pozwala BGW zgłaszać do `ISN-RS-01/02` wyłącznie importowane RT.' }
      ],
      architectureDetails: [
        {
          title: 'Pełna siatka eBGP vs dedykowana topologia Control Plane ISN-RS-01/02',
          detail: 'Porównanie skalowania Control Plane ASCII:\n```\n  Full-Mesh (O(N^2) sessions)             Route Server Model (O(2N) sessions)\n  [ALPHA-BGW-01/02]---[BETA-BGW-01/02]    [ALPHA-BGW-01/02]    [BETA-BGW-01/02]\n         \\    \\       /    /                      \\     \\      /     /\n          \\    \\     /    /                        v     v    v     v\n           [GAMMA-BGW-01/02]                       [ISN-RS-01] [ISN-RS-02] (AS 65099)\n                                                         ^     ^\n                                                         |     |\n                                                    [GAMMA-BGW-01/02]\n```'
        },
        {
          title: 'Dobór platformy dla Multi-Site Route Server',
          detail: 'Ponieważ `ISN-RS-01/02` nigdy nie przesyłają pakietów danych VXLAN, nie potrzebują układów ASIC 100G ani sprzętowych tablic NVE; mogą działać na dedykowanych Nexus 9300, wirtualnych routerach Catalyst 8000v / IOS-XRv lub NX-OS 9000v VM pod warunkiem obsługi `l2vpn evpn`, `next-hop-unchanged` i `retain route-target all`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj `next-hop-self` ani nie pomijaj `next-hop-unchanged` w wychodzących politykach eBGP na `ISN-RS-01/02`; nawet pojedynczy brak `next-hop-unchanged` kieruje tunele NVE bram BGW na `10.255.99.11` (Route Server), natychmiast przerywając ruch międzystrefowy.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zawsze wdrażaj `ISN-RS-01` i `ISN-RS-02` jako parę active-active, wprowadzając zmiany po jednym serwerze naraz. Przed włączeniem `rtfilter` (RFC 4684) na działającym serwerze pamiętaj, że dodanie nowego address-family resetuje sesję BGP (bez Graceful Restart); zacznij od `ISN-RS-02`, gdy `ISN-RS-01` utrzymuje trasy.'
        },
        { term: 'Deterministyczne wycofanie (Rollback)', title: 'Deterministyczne wycofanie (Rollback)', detail: 'Wycofanie (rollback): utrzymuj zapasową grupę sąsiadów lub przywróć poprzednią konfigurację ISN Route Server z zapisanego checkpointu NX-OS przed przełączeniem ruchu.' }
      ],
      cliTitles: [
        'Konfiguracja Multi-Site EVPN Route Server na ISN-RS-01 (ASN 65099) (Simulated evidence)',
        'Weryfikacja niezmienionych Next-Hop BGW VIP i filtrowania RT-Constraint na ISN-RS-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32` na `ISN-RS-01` oraz `BETA-BGW-01` zachowuje `next-hop` jako `10.100.100.1` (nigdy `10.255.99.11`), a `show bgp l2vpn evpn summary` potwierdza liniową liczbę sesji `2N` na BGW.',
      comparisonTable: {
        title: 'Topologia Control Plane między ośrodkami: bezpośredni Full-Mesh vs ISN Route Servers',
        headers: ['Metryka projektowa', 'Bezpośredni eBGP Full-Mesh', 'Dedykowane ISN Route Servers (`ISN-RS-01/02`)'],
        rows: [
          ['Liczba sesji (3 DC / 6 BGW)', '15 międzystrefowych sesji BGP', '12 sesji łącznie (2 na BGW; wzrost liniowy)'],
          ['Liczba sesji (6 DC / 12 BGW)', '66 międzystrefowych sesji BGP', '24 sesje łącznie (nadal po 2 na BGW)'],
          ['Zmiany przy dodaniu nowego DC', 'Wymaga rekonfiguracji każdego istniejącego BGW', 'Konfiguracja tylko nowych BGW + `ISN-RS-01/02`'],
          ['Obsługa Next-Hop', 'Natywny eBGP ustawia Next-Hop na wysyłający BGW VIP', 'Wymaga jawnego `next-hop-unchanged` na RS'],
          ['Retencja i filtrowanie RT', 'BGW używają `retain route-target all` lokalnie', 'RS wymaga `retain route-target all` + opcjonalnego `rtfilter`'],
          ['Izolacja awarii Control Plane', 'Awaria sesji dotyczy 1 pary BGW', 'Para RS (`01/02`) eliminuje pojedynczy punkt awarii']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BETA-BGW-01 instaluje sąsiada NVE `10.255.99.11` (ISN-RS-01) i odrzuca cały międzystrefowy ruch VXLAN TENANT-ERP',
          causes: [
            'Pominięto `next-hop-unchanged` w konfiguracji sąsiada/szablonu `l2vpn evpn` na `ISN-RS-01`.',
            'Standardowy eBGP nadpisał `10.100.100.1` adresem `10.255.99.11`, kierując dane VXLAN do Route Servera.'
          ],
          resolution: [
            'Dodaj `next-hop-unchanged` pod `address-family l2vpn evpn` na `ISN-RS-01` i `ISN-RS-02` dla wszystkich sąsiadów BGW.',
            'Wykonaj `clear bgp l2vpn evpn * soft` i potwierdź w `show nve peers` na `BETA-BGW-01` obecność `10.100.100.1` zamiast `10.255.99.11`.'
          ]
        },
        {
          symptom: 'ISN-RS-01 przyjmuje trasy EVPN z ALPHA-BGW-01 w `Received`, ale rozgłasza 0 tras do BETA-BGW-01',
          causes: [
            'Brakuje `retain route-target all` w `router bgp 65099 -> address-family l2vpn evpn` na `ISN-RS-01`.',
            'Bez lokalnych VRF/VNI pasujących do `65000:10110` `ISN-RS-01` cicho odrzuca trasy przed zapisem do BGP RIB.'
          ],
          resolution: [
            'Skonfiguruj `retain route-target all` w `address-family l2vpn evpn` na `ISN-RS-01` oraz `ISN-RS-02`.',
            'Sprawdź, czy `show bgp l2vpn evpn summary` wykazuje niezerowe `PfxRcd`, a `advertised-routes` dla `10.200.0.21` się wypełnia.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Kiedy przedsiębiorstwo powinno wybrać Multi-Site Route Servery (`ISN-RS-01/02`) zamiast bezpośredniego full-mesh eBGP między BGW?', a: 'B1-B2: Przy dwóch lokalizacjach bezpośredni full-mesh jest prosty; od trzech i więcej ośrodków Route Servery zapobiegają kwadratowemu rozrostowi sesji BGP. Szczegóły Senior: Peering dla 2 ośrodków (4 BGW) to tylko 4 sesje, lecz dla 5 ośrodków (10 BGW) rośnie do 45 sesji i wymaga zmian na każdym BGW przy włączeniu nowego DC. Z `ISN-RS-01/02` każdy BGW ma tylko 2 sesje niezależnie od liczby regionów. Pytanie uzupełniające: Co się stanie, jeśli oba `ISN-RS-01` i `ISN-RS-02` padną jednocześnie? Sesje BGP wygasną i trasy zostaną wycofane bez Graceful Restart / Long-Lived GR.', difficulty: 'Foundation' },
        { q: 'Dlaczego na eBGP EVPN Route Serverze wymagane są jednocześnie `next-hop-unchanged` i `retain route-target all`?', a: 'B1-B2: `retain route-target all` chroni przed wyrzucaniem tras obcych VRF, a `next-hop-unchanged` utrzymuje przepływ danych bezpośrednio między BGW. Szczegóły Senior: Ponieważ `ISN-RS-01` nie ma VRF-ów ani interfejsów NVE, bez `retain route-target all` odrzuci wszystkie przychodzące EVPN NLRI. Bez `next-hop-unchanged` eBGP zamieni `10.100.100.1` na `10.255.99.11`, wpychając ruch VXLAN w serwer tras. Pytanie uzupełniające: Czy `ISN-RS-01` potrzebuje `peer-type fabric-external`? Nie, `peer-type fabric-external` konfiguruje się na BGW, nie na RS.', difficulty: 'Intermediate' },
        { q: 'Jak RFC 4684 Route Target Constraint (`rtfilter`) poprawia skalowalność Route Serverów i BGW w środowisku wielonajemcowym?', a: 'B1-B2: RT-Constraint informuje Route Server, którzy najemcy faktycznie istnieją w danym ośrodku, ograniczając zbędne rozgłaszanie. Szczegóły Senior: Negocjując `address-family ipv4 rtfilter`, `GAMMA-BGW-01` zgłasza członkostwo dla `65000:50100` (`TENANT-ERP`) i pomija `65000:50200` (`TENANT-OT-WMS`), jeśli OT/WMS nie ma w `DR-GAMMA`. `ISN-RS-01` buduje filtr wychodzący per BGW, oszczędzając pamięć BGP RIB i CPU. Pytanie uzupełniające: Dlaczego nadal należy uważnie parować to z `retain route-target all`? RS musi przyjąć wszystkie RT przez `rtfilter`, aby wiedzieć, komu je przekazać.', difficulty: 'Senior' },
        { q: 'Jeśli `ISN-RS-01` działa jako maszyna wirtualna w DC-ALPHA, a `ISN-RS-02` w DC-BETA, jak uniknąć izolacji control plane przy awarii zasilania DC-ALPHA?', a: 'B1-B2: Rozmieść `ISN-RS-01` i `ISN-RS-02` w osobnych domenach awarii (lub w rdzeniu WAN) i rozgłaszaj ich loopbacki przez underlay ISN niezależnie od nakładki. Szczegóły Senior: Hostowanie obu RS wewnątrz `DC-ALPHA` tworzy wspólny punkt awarii: zanik zasilania w `DC-ALPHA` odcina także control plane między `DC-BETA` a `DR-GAMMA`. Rozdzielenie lokalizacji (`DC-ALPHA` OOB/ISN i `DC-BETA`/`DR-GAMMA`) z routingiem przez underlay ISN chroni komunikację. Pytanie uzupełniające: Co się stanie, jeśli `ALPHA-BGW-01` używa `rewrite-evpn-rt-asn` wobec `ISN-RS-01`? Przepisze auto-RT na `65099:VNI`, więc należy stosować jawne wspólne RT.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie pary Multi-Site Route Serverów (ISN-RS-01/02) z `next-hop-unchanged`',
        objectives: ['Policzyć redukcję sesji dla 3–6 ośrodków EuroForge', 'Zweryfikować `next-hop-unchanged` oraz `retain route-target all` na `ISN-RS-01`'],
        steps: [
          'Porównaj łączną liczbę sesji eBGP dla 3, 4 i 6 podwójnych ośrodków BGW w modelu Full-Mesh vs `ISN-RS-01/02`.',
          'Napisz szablon BGP na `ISN-RS-01` dla `DC-ALPHA`, `DC-BETA` i `DR-GAMMA` zawierający `next-hop-unchanged`, `retain route-target all` i `ebgp-multihop 5`.',
          'Wyjaśnij, jak dodanie `address-family ipv4 rtfilter` chroni `GAMMA-BGW-01/02` przed odbiorem tras `TENANT-OT-WMS`, jeśli `L3VNI 50200` tam nie występuje.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. ms5d2c-arch-route-reorigination
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-route-reorigination',
    {
      title: 'Реоригінація маршрутів EVPN на Border Gateway (підміна Local VTEP -> BGW VIP/PIP)',
      designBrief:
        'Простежте двоетапний конвеєр реоригінації BGP EVPN на Border Gateway: заміну PIP Leaf на Anycast VIP (або PIP), переписування Router MAC, обробку Dual RD та збереження лічильників мобільності MAC.',
      overview:
        'Реоригінація маршрутів (**route re-origination**) — серце Cisco EVPN Multi-Site. На відміну від пасивного Route Reflector, що пересилає NLRI без змін, Border Gateway (`ALPHA-BGW-01`) **термінує** локальний маршрут EVPN від `ALPHA-LEAF-01` (`10.100.0.101`) та **породжує новий маршрут EVPN** у бік `ISN-RS-01` (`fabric-external`) і навпаки на вході. При цьому BGW підміняє Next-Hop (`10.100.0.101` -> `10.100.100.1`), змінює **Router MAC** на власний, призначає **RD** та копіює послідовність **MAC Mobility** для чистого vMotion між сайтами.',
      keyConcepts: [
        { term: 'Вихідна реоригінація (Локальний Leaf -> Anycast VIP)', detail: 'Коли `ALPHA-BGW-01` отримує Type-2 (`10.10.110.50/32`) або Type-5 (`10.11.210.0/24`) від `ALPHA-LEAF-01` (`10.100.0.101`), він інсталює його локально, а далі реоригінує новий NLRI до `ISN-RS-01` із `NEXT_HOP = 10.100.100.1` (Anycast VIP) та `Router MAC = RMAC ALPHA-BGW-01`.' },
        { term: 'Вхідна реоригінація (Віддалений VIP -> Локальний VIP)', detail: 'Отримавши `10.10.110.50/32` із `NEXT_HOP = 10.100.100.1` від `ISN-RS-01`, `BETA-BGW-01` програмує свою NVE-суміжність на `10.100.100.1` і реоригінує маршрут у `DC-BETA` iBGP із `NEXT_HOP = 10.200.100.1` (`DC-BETA` VIP), щоб `BETA-LEAF-01` інкапсулював лише до локальних BGW.' },
        { term: 'Підтримка Dual RD і збереження шляхів кількох BGW', detail: 'Якби `ALPHA-BGW-01` і `ALPHA-BGW-02` реоригінували той самий Type-2 із однаковим RD (`site-id:VNI`), `ISN-RS-01` без Add-Path віддав би лише **один** кращий шлях. **Dual RD** у NX-OS призначає різний RD на кожен BGW, зберігаючи обидва шляхи в RIB.' },
        { term: 'Збереження MAC Mobility Sequence і `dci-advertise-pip`', detail: 'При міграції ВМ із `ALPHA-LEAF-01` на `BETA-LEAF-01` збільшений номер послідовності `MAC Mobility` (`Seq: 1`) мусить пережити реоригінацію BGW, щоб старий сайт вичистив застарілий MAC. Додатково `dci-advertise-pip` дає змогу використовувати PIP для Type-3/CloudSec чи vPC BGW.' }
      ],
      architectureDetails: [
        {
          title: 'Наскрізний конвеєр реоригінації маршрутів (ALPHA-LEAF-01 -> BETA-LEAF-01)',
          detail: 'ASCII-проходження реоригінації:\n```\n  1) ALPHA-LEAF-01 (10.100.0.101) originates Type-2: 10.10.110.50, NH=10.100.0.101, RMAC=LEAF01\n        |\n        v  [iBGP via ALPHA-SPINE-01/02]\n  2) ALPHA-BGW-01 re-originates to ISN-RS-01:         NH=10.100.100.1 (VIP), RMAC=ALPHA-BGW-01\n        |\n        v  [eBGP next-hop-unchanged via ISN-RS-01]\n  3) BETA-BGW-01 programs remote NVE=10.100.100.1,\n     re-originates into DC-BETA iBGP:               NH=10.200.100.1 (VIP), RMAC=BETA-BGW-01\n        |\n        v  [iBGP via BETA-SPINE-01/02]\n  4) BETA-LEAF-01 installs local NVE=10.200.100.1 -> Sends VXLAN to BETA-BGW-01/02!\n```'
        },
        {
          title: 'Залежність від локального RIB/FIB і стану VNI на BGW',
          detail: 'BGW NX-OS не реоригінує локальні EVPN-маршрути наосліп: локальний VTEP (`10.100.0.101`) мусить бути досяжним в андерлеї сайту, а сам VNI (`10110` / `50100`) — створеним локально на BGW (`interface nve1 -> member vni 10110`). Відсутність розтягнутого VNI на BGW зупиняє реоригінацію навіть із `retain route-target all`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Кожен розтягнутий L2VNI (`10110`) та L3VNI (`50100`) має бути ідентично створений на **обох** `ALPHA-BGW-01` та `ALPHA-BGW-02` (VLAN, `vn-segment`, SVI/VRF і `nve1`). Якщо `VNI 10110` є на `ALPHA-BGW-01`, але відсутній на `ALPHA-BGW-02`, 50% потоків на `10.100.100.1` потраплять у чорну діру.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Звіряйте симетрію VNI на парах BGW командою `show nve vni` перед активацією `multisite ingress-replication`. При виявленні асиметричної реоригінації миттєво виведіть проблемний BGW із потоку, поклавши його DCI-лінки (`dci-tracking` зніме `10.100.100.1`), доки не виправите секцію VNI.'
        },
        { term: 'Передумова, ризик і відкат (Rollback)', title: 'Передумова, ризик і відкат (Rollback)', detail: 'Передумова та ризик: перед увімкненням реорігінації перевірте ідентичність Anycast VIP та унікальність PIP на парі BGW. Відкат (rollback): вимкніть лише нову групу eBGP DCI та відновіть базовий checkpoint.' }
      ],
      cliTitles: [
        'Відстеження трансформації Next-Hop і Router-MAC на ALPHA-BGW-01 (Simulated evidence)',
        'Налаштування розтягнутого TENANT-ERP L2VNI 10110 та L3VNI 50100 на ALPHA-BGW-01 для реоригінації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32` показує локальний шлях через `10.100.0.101`, тоді як `advertised-routes` на `10.255.99.11` відображає реоригінований запис із `Next Hop: 10.100.100.1` і Router MAC `ALPHA-BGW-01`.',
      comparisonTable: {
        title: 'Трансформація атрибутів маршруту під час реоригінації на BGW',
        headers: ['Поле маршруту EVPN', 'Локальний (ALPHA-LEAF-01 -> ALPHA-BGW-01)', 'Реоригінований (ALPHA-BGW-01 -> ISN-RS-01)'],
        rows: [
          ['BGP Next-Hop', '`10.100.0.101` (Leaf PIP)', '`10.100.100.1` (BGW Anycast VIP)'],
          ['Router MAC ExtComm', 'System RMAC `ALPHA-LEAF-01`', 'System RMAC `ALPHA-BGW-01`'],
          ['Route Distinguisher (RD)', 'RD Leaf (`10.100.0.101:32877`)', 'RD BGW / Dual RD (`10.100.0.11:...` або Site-RD)'],
          ['Route Target (RT)', '`65000:10110` / `65000:50100`', 'Зберігається (або переписується при `rewrite-evpn-rt-asn`)'],
          ['MAC Mobility Sequence', '`Seq: N` (напр. `0` або `1`)', 'Зберігається (`Seq: N`) через межу сайту']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-BGW-01 отримує Type-2 маршрут 10.10.110.50/32 від ALPHA-LEAF-01, але не анонсує його на ISN-RS-01',
          causes: [
            'L2VNI `10110` (або його VLAN `110` / `vn-segment 10110`) відсутній в `interface nve1` або `evpn` на `ALPHA-BGW-01`.',
            'Забули `multisite ingress-replication` (або DCI mcast-group) під `member vni 10110` на `interface nve1`.'
          ],
          resolution: [
            'Перевірте ідентичність `member vni 10110` із `multisite ingress-replication` і `member vni 50100 associate-vrf` на `ALPHA-BGW-01` та `ALPHA-BGW-02`.',
            'Переконайтеся, що `show nve vni 10110` показує `Mode: CP`, `State: Up` і `MS IR: Enabled`.'
          ]
        },
        {
          symptom: 'Під час vMotion ВМ із DC-ALPHA в DC-BETA трафік з DR-GAMMA продовжує летіти на VIP DC-ALPHA 10.100.100.1',
          causes: [
            'Sticky-біт або збій передачі MAC Mobility sequence призвів до того, що `DC-BETA` анонсував `Seq: 0` замість `Seq: 1`.',
            'Мовчазна ВМ не надіслала GARP/RARP після прибуття в `DC-BETA`, тому `BETA-LEAF-01` ще не вивчив її MAC.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn <mac> detail` на наявність збільшеного `MAC Mobility` (`Seq: 1`) на `BETA-BGW-01` і `GAMMA-BGW-01`.',
            'Ініціюйте GARP/ping із ВМ або перевірте налаштування "Notify Switches" на vSwitch гіпервізора.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Навіщо Border Gateway замінює Next-Hop Leaf VTEP на власний Anycast VIP (`10.100.100.1`) під час реоригінації EVPN?', a: 'B1-B2: Заміна PIP Leaf на VIP BGW термінує VXLAN-тунель на межі сайту й приховує внутрішню топологію Leaf від віддалених ЦОД. Деталі Senior: Віддаленим сайтам потрібно знати лише `10.100.100.1`, що зменшує таблиці NVE, приховує локальні збої Leaf і вмикає ECMP на `ALPHA-BGW-01/02`. Уточнення: Чи бачить `BETA-LEAF-01` адресу `10.100.100.1`? Ні, `BETA-BGW-01/02` реоригінують маршрут вдруге в `DC-BETA` із `10.200.100.1`.', difficulty: 'Foundation' },
        { q: 'Чому розтягнутий L2VNI (`10110`) має бути налаштований на ALPHA-BGW-01/02, хоча до BGW не підключено жодного сервера?', a: 'B1-B2: BGW не може термінувати чи реоригінувати VXLAN-трафік для VNI, якого немає в його базі NVE та VLAN. Деталі Senior: На відміну від транзитного Spine RR, BGW є data-plane вузлом VTEP, який декапсулює і перепаковує кадри для `VNI 10110`. Без `vlan 110 -> vn-segment 10110`, `evpn -> vni 10110 l2` і `nve1 -> member vni 10110` NX-OS не реоригінує маршрут через DCI. Уточнення: А як щодо `L3VNI 50100`? Він також обовʼязково створюється на BGW через `vrf context TENANT-ERP` та `member vni 50100 associate-vrf`.', difficulty: 'Intermediate' },
        { q: 'Як Dual RD на BGW NX-OS 10.4 допомагає, коли між активними парами BGW стоять Route Server (`ISN-RS-01/02`)?', a: 'B1-B2: Dual RD надає кожному BGW окремий Route Distinguisher, щоб Route Server віддавав шляхи обох BGW замість приховування другого. Деталі Senior: Без Add-Path Route Server обирає лише один кращий шлях на ключ `(RD, Prefix)`. Якби `ALPHA-BGW-01` та `ALPHA-BGW-02` ділили однаковий `site-id:VNI` RD, `ISN-RS-01` приховав би другий BGW. Унікальні RD (`rd auto` з `loopback0`) або Dual RD зберігають обидва шляхи. Уточнення: Як `DC-BETA` все одно балансує на обидва BGW для даних? Через спільний `10.100.100.1` у ECMP андерлею ISN.', difficulty: 'Senior' },
        { q: 'Під час міжсайтової міграції ВМ із `ALPHA-LEAF-01` на `BETA-LEAF-01` що зламається, якщо BGW скине номер послідовності MAC Mobility?', a: 'B1-B2: Інші сайти не зрозуміють, яка локація новіша, і трафік залипне на старому сайті або розділиться. Деталі Senior: Мобільність MAC за RFC 7432 спирається на зростання лічильника (`Seq: 0` -> `Seq: 1`). Коли `BETA-LEAF-01` вивчає переміщений MAC і шле `Seq: 1`, `BETA-BGW-01` та `ALPHA-BGW-01` мусять зберегти `Seq: 1`, щоб `ALPHA-LEAF-01` відкликав застарілий `Seq: 0`. Скидання на `0` викликає постійне придушення дублікатів MAC. Уточнення: Якою командою перевірити поточний номер послідовності? `show bgp l2vpn evpn <mac> detail`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування двоетапної реоригінації Next-Hop і RMAC',
        objectives: ['Простежити кожну зміну полів від Leaf PIP до BGW VIP і віддаленого BGW VIP', 'Перевірити вимоги конфігурації VNI на парах BGW'],
        steps: [
          'Випишіть усі 4 хопи маршруту Type-2 MAC/IP від `ALPHA-LEAF-01` (`10.100.0.101`) до `BETA-LEAF-01` (`10.200.0.101`), вказуючи `Next-Hop`, `RMAC` і `AS_PATH`.',
          'Поясніть, чому `BETA-LEAF-01` бачить в апаратній таблиці NVE адресу `10.200.100.1`, а не `10.100.100.1`.',
          'Опишіть точну сигнатуру відмови, якщо `ALPHA-BGW-02` не має `member vni 10110`, але анонсує `10.100.100.1/32`.'
        ]
      }
    },
    {
      title: 'Reoryginacja tras EVPN na Border Gateway (podmiana Local VTEP -> BGW VIP/PIP)',
      designBrief:
        'Prześledź dwuetapowy proces reoryginacji BGP EVPN na Border Gateway: zamianę PIP Leafa na Anycast VIP (lub PIP), przepisanie Router MAC, obsługę Dual RD i zachowanie numerów sekwencyjnych mobilności MAC.',
      overview:
        '**Reoryginacja tras (route re-origination)** jest sercem Cisco EVPN Multi-Site. W przeciwieństwie do pasywnego Route Reflectora przekazującego NLRI bez zmian, brama Border Gateway (`ALPHA-BGW-01`) **terminuje** lokalną trasę EVPN z `ALPHA-LEAF-01` (`10.100.0.101`) i **generuje zupełnie nową trasę EVPN** w kierunku `ISN-RS-01` (`fabric-external`), a na wejściu wykonuje ten sam proces w głąb ośrodka. Podczas reoryginacji BGW podmienia Next-Hop (`10.100.0.101` -> `10.100.100.1`), zamienia **Router MAC** na własny, nadaje **RD** i przenosi numer sekwencyjny **MAC Mobility** dla bezbłędnego vMotion między DC.',
      keyConcepts: [
        { term: 'Reoryginacja wychodząca (Lokalny Leaf -> Anycast VIP)', detail: 'Gdy `ALPHA-BGW-01` odbierze trasę Type-2 (`10.10.110.50/32`) lub Type-5 (`10.11.210.0/24`) z `ALPHA-LEAF-01` (`10.100.0.101`), instaluje ją lokalnie, po czym reoryginuje nowy NLRI do `ISN-RS-01` z `NEXT_HOP = 10.100.100.1` (Anycast VIP) i `Router MAC = RMAC ALPHA-BGW-01`.' },
        { term: 'Reoryginacja przychodząca (Zdalny VIP -> Lokalny VIP)', detail: 'Po otrzymaniu `10.10.110.50/32` z `NEXT_HOP = 10.100.100.1` z `ISN-RS-01`, `BETA-BGW-01` programuje sąsiedztwo NVE na `10.100.100.1` i reoryginuje trasę do `DC-BETA` iBGP z `NEXT_HOP = 10.200.100.1` (`DC-BETA` VIP), aby `BETA-LEAF-01` enkapsulował tylko do lokalnych BGW.' },
        { term: 'Wsparcie Dual RD i zachowanie ścieżek wielu BGW', detail: 'Gdyby `ALPHA-BGW-01` i `ALPHA-BGW-02` reoryginowały ten sam Type-2 z identycznym RD (`site-id:VNI`), `ISN-RS-01` bez Add-Path rozgłosiłby tylko **jedną** najlepszą ścieżkę. **Dual RD** w NX-OS nadaje osobne RD na każdy BGW, utrzymując obie ścieżki w BGP RIB.' },
        { term: 'Zachowanie sekwencji MAC Mobility i `dci-advertise-pip`', detail: 'Gdy VM przenosi się z `ALPHA-LEAF-01` na `BETA-LEAF-01`, inkrementowany numer sekwencyjny `MAC Mobility` (`Seq: 1`) musi przetrwać reoryginację BGW, by stary ośrodek wyczyścił nieaktualny MAC. Opcja `dci-advertise-pip` umożliwia ponadto użycie PIP dla Type-3/CloudSec lub vPC BGW.' }
      ],
      architectureDetails: [
        {
          title: 'Pełny potok reoryginacji tras (ALPHA-LEAF-01 -> BETA-LEAF-01)',
          detail: 'Przebieg reoryginacji ASCII:\n```\n  1) ALPHA-LEAF-01 (10.100.0.101) originates Type-2: 10.10.110.50, NH=10.100.0.101, RMAC=LEAF01\n        |\n        v  [iBGP via ALPHA-SPINE-01/02]\n  2) ALPHA-BGW-01 re-originates to ISN-RS-01:         NH=10.100.100.1 (VIP), RMAC=ALPHA-BGW-01\n        |\n        v  [eBGP next-hop-unchanged via ISN-RS-01]\n  3) BETA-BGW-01 programs remote NVE=10.100.100.1,\n     re-originates into DC-BETA iBGP:               NH=10.200.100.1 (VIP), RMAC=BETA-BGW-01\n        |\n        v  [iBGP via BETA-SPINE-01/02]\n  4) BETA-LEAF-01 installs local NVE=10.200.100.1 -> Sends VXLAN to BETA-BGW-01/02!\n```'
        },
        {
          title: 'Zależność od lokalnego RIB/FIB i obecności VNI na BGW',
          detail: 'Bramy BGW NX-OS nie reoryginują tras EVPN w ciemno: lokalny VTEP (`10.100.0.101`) musi być osiągalny w underlayu ośrodka, a dany VNI (`10110` / `50100`) musi istnieć lokalnie na BGW (`interface nve1 -> member vni 10110`). Brak rozciągniętego VNI na BGW blokuje reoryginację nawet przy `retain route-target all`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Każdy rozciągnięty L2VNI (`10110`) i L3VNI (`50100`) musi być identycznie skonfigurowany na **obu** bramach `ALPHA-BGW-01` i `ALPHA-BGW-02` (VLAN, `vn-segment`, SVI/VRF i `nve1`). Jeśli `VNI 10110` istnieje na `ALPHA-BGW-01`, lecz brak go na `ALPHA-BGW-02`, 50% ruchu do `10.100.100.1` wpadnie w czarną dziurę.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zweryfikuj symetrię konfiguracji VNI między parami BGW przez `show nve vni` przed włączeniem `multisite ingress-replication`. Po wykryciu asymetrycznej reoryginacji wycofaj wadliwy BGW, wyłączając jego łącza DCI (`dci-tracking` zdejmie `10.100.100.1`), aż poprawisz sekcję VNI.'
        },
        { term: 'Warunek wstępny, ryzyko i wycofanie', title: 'Warunek wstępny, ryzyko i wycofanie', detail: 'Warunek wstępny i ryzyko: zweryfikuj spójny Anycast VIP oraz unikalne PIP na BGW przed włączeniem re-origination. Wycofanie (rollback): wyłącz nową grupę eBGP DCI i przywróć bazowy checkpoint.' }
      ],
      cliTitles: [
        'Śledzenie transformacji Next-Hop i Router-MAC na ALPHA-BGW-01 (Simulated evidence)',
        'Konfiguracja rozciągniętego TENANT-ERP L2VNI 10110 i L3VNI 50100 na ALPHA-BGW-01 dla reoryginacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32` prezentuje lokalną ścieżkę przez `10.100.0.101`, podczas gdy `advertised-routes` do `10.255.99.11` wyświetla reoryginowany wpis z `Next Hop: 10.100.100.1` oraz Router MAC `ALPHA-BGW-01`.',
      comparisonTable: {
        title: 'Transformacja atrybutów trasy podczas reoryginacji na BGW',
        headers: ['Pole trasy EVPN', 'Lokalna (ALPHA-LEAF-01 -> ALPHA-BGW-01)', 'Reoryginowana (ALPHA-BGW-01 -> ISN-RS-01)'],
        rows: [
          ['BGP Next-Hop', '`10.100.0.101` (Leaf PIP)', '`10.100.100.1` (BGW Anycast VIP)'],
          ['Router MAC ExtComm', 'System RMAC `ALPHA-LEAF-01`', 'System RMAC `ALPHA-BGW-01`'],
          ['Route Distinguisher (RD)', 'RD Leafa (`10.100.0.101:32877`)', 'RD BGW / Dual RD (`10.100.0.11:...` lub Site-RD)'],
          ['Route Target (RT)', '`65000:10110` / `65000:50100`', 'Zachowany (lub przepisany przy `rewrite-evpn-rt-asn`)'],
          ['MAC Mobility Sequence', '`Seq: N` (np. `0` lub `1`)', 'Zachowany (`Seq: N`) przez granicę ośrodka']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-BGW-01 odbiera trasę Type-2 10.10.110.50/32 z ALPHA-LEAF-01, lecz nie rozgłasza jej do ISN-RS-01',
          causes: [
            'Brakuje L2VNI `10110` (lub jego VLAN `110` / `vn-segment 10110`) pod `interface nve1` lub `evpn` na `ALPHA-BGW-01`.',
            'Pominięto `multisite ingress-replication` (lub DCI mcast-group) pod `member vni 10110` w `interface nve1`.'
          ],
          resolution: [
            'Potwierdź identyczne `member vni 10110` z `multisite ingress-replication` i `member vni 50100 associate-vrf` na `ALPHA-BGW-01` oraz `ALPHA-BGW-02`.',
            'Zweryfikuj, że `show nve vni 10110` pokazuje `Mode: CP`, `State: Up` i `MS IR: Enabled`.'
          ]
        },
        {
          symptom: 'Podczas vMotion VM z DC-ALPHA do DC-BETA ruch z DR-GAMMA nadal trafia na VIP DC-ALPHA 10.100.100.1',
          causes: [
            'Bit sticky lub brak propagacji sekwencji MAC Mobility sprawił, że `DC-BETA` rozgłosiło `Seq: 0` zamiast `Seq: 1`.',
            'Cicha VM nie wysłała GARP/RARP po przybyciu do `DC-BETA`, więc `BETA-LEAF-01` jeszcze nie nauczył się jej MAC.'
          ],
          resolution: [
            'Sprawdź w `show bgp l2vpn evpn <mac> detail`, czy `MAC Mobility` zwiększyło się do `Seq: 1` na `BETA-BGW-01` i `GAMMA-BGW-01`.',
            'Wyzwól GARP/ping z VM lub zweryfikuj ustawienie "Notify Switches" na vSwitchu hiperwizora.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Dlaczego Border Gateway zamienia Next-Hop Leaf VTEP na własny Anycast VIP (`10.100.100.1`) podczas reoryginacji tras EVPN?', a: 'B1-B2: Podmiana PIP Leafa na VIP BGW terminuje tunel VXLAN na granicy ośrodka i ukrywa wewnętrzną topologię Leaf przed zdalnymi DC. Szczegóły Senior: Zdalne lokalizacje potrzebują wyłącznie trasy do `10.100.100.1`, co ogranicza tablice NVE, ukrywa lokalne przetasowania Leaf i włącza ECMP na `ALPHA-BGW-01/02`. Pytanie uzupełniające: Czy `BETA-LEAF-01` widzi kiedykolwiek adres `10.100.100.1`? Nie, `BETA-BGW-01/02` reoryginują trasę ponownie w `DC-BETA` z `10.200.100.1`.', difficulty: 'Foundation' },
        { q: 'Dlaczego rozciągnięty L2VNI (`10110`) musi być skonfigurowany na ALPHA-BGW-01/02, skoro żaden serwer nie jest wpięty bezpośrednio do BGW?', a: 'B1-B2: BGW nie potrafi terminować ani reoryginować ruchu VXLAN dla VNI nieistniejącego w jego własnej bazie NVE i VLAN. Szczegóły Senior: W odróżnieniu od Spine RR, BGW jest węzłem VTEP w data plane, który dekapsuluje i reenkapsuluje ramki dla `VNI 10110`. Bez `vlan 110 -> vn-segment 10110`, `evpn -> vni 10110 l2` i `nve1 -> member vni 10110` NX-OS odrzuca trasę zamiast wysłać ją przez DCI. Pytanie uzupełniające: A co z `L3VNI 50100`? Również musi istnieć na każdym BGW poprzez `vrf context TENANT-ERP` i `member vni 50100 associate-vrf`.', difficulty: 'Intermediate' },
        { q: 'W jaki sposób Dual RD na BGW NX-OS 10.4 pomaga, gdy między parami BGW stoją serwery tras (`ISN-RS-01/02`)?', a: 'B1-B2: Dual RD daje każdemu BGW osobny Route Distinguisher, dzięki czemu Route Server rozgłasza ścieżki obu BGW zamiast ukrywać drugą. Szczegóły Senior: Bez Add-Path Route Server wybiera jedną najlepszą ścieżkę dla klucza `(RD, Prefix)`. Gdyby `ALPHA-BGW-01` i `ALPHA-BGW-02` miały identyczny `site-id:VNI` RD, `ISN-RS-01` wyciąłby drugi BGW. Osobne RD (`rd auto` z `loopback0`) lub Dual RD utrzymują oba BGW w RIB serwera. Pytanie uzupełniające: Jak `DC-BETA` nadal równoważy ruch na oba BGW? Dzięki wspólnemu `10.100.100.1` w ECMP underlay ISN.', difficulty: 'Senior' },
        { q: 'Co psuje się podczas migracji VM z `ALPHA-LEAF-01` do `BETA-LEAF-01`, jeśli BGW zgubi lub wyzeruje numer sekwencyjny MAC Mobility?', a: 'B1-B2: Pozostałe ośrodki nie wiedzą, która lokalizacja jest nowsza, przez co ruch utknie w starym DC lub się podzieli. Szczegóły Senior: Mobilność MAC wg RFC 7432 bazuje na rosnącej sekwencji (`Seq: 0` -> `Seq: 1`). Gdy `BETA-LEAF-01` nauczy się MAC i wyśle `Seq: 1`, `BETA-BGW-01` i `ALPHA-BGW-01` muszą zachować `Seq: 1`, aby `ALPHA-LEAF-01` wycofał stary wpis `Seq: 0`. Wyzerowanie do `0` wywołuje trwałe tłumienie duplikatów MAC. Pytanie uzupełniające: Jakim poleceniem sprawdzisz bieżący numer sekwencyjny na BGW? `show bgp l2vpn evpn <mac> detail`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie dwuetapowej reoryginacji Next-Hop i RMAC',
        objectives: ['Prześledzić każdą zmianę pól od Leaf PIP przez BGW VIP do zdalnego BGW VIP', 'Zweryfikować wymagania konfiguracji VNI na parach BGW'],
        steps: [
          'Wypisz wszystkie 4 skoki trasy Type-2 MAC/IP z `ALPHA-LEAF-01` (`10.100.0.101`) do `BETA-LEAF-01` (`10.200.0.101`), podając `Next-Hop`, `RMAC` i `AS_PATH`.',
          'Wyjaśnij, dlaczego `BETA-LEAF-01` instaluje w sprzętowej tablicy NVE adres `10.200.100.1`, a nie `10.100.100.1`.',
          'Opisz dokładną sygnaturę awarii, gdy `ALPHA-BGW-02` nie ma `member vni 10110`, ale rozgłasza `10.100.100.1/32`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. ms5d2c-arch-intersite-propagation-scope
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-intersite-propagation-scope',
    {
      title: 'Що лишається локальним на сайті, а що поширюється між сайтами (Type 1/2/3/4/5)',
      designBrief:
        'Класифікуйте кожен BGP EVPN NLRI (Type 1, Type 2, Type 3, Type 4, Type 5) за тим, чи лишається він усередині DC-ALPHA, чи вибірково реоригінується через ISN у DC-BETA і DR-GAMMA.',
      overview:
        'Поширена помилка в проєктуванні EVPN Multi-Site — уявлення, ніби кожен маршрут BGP EVPN із `DC-ALPHA` переливається через DCI до `DC-BETA`. Насправді Border Gateway Cisco NX-OS забезпечують сувору **ізоляцію областей маршрутів**. Локальні серверні **Type-1 (EAD)** і **Type-4 (ES)** для vPC/ESI лишаються всередині `DC-ALPHA`, бо `DC-BETA` не цікавить, до яких саме портів Leaf підключений сервер. Натомість **Type-2 (MAC/IP)**, **Type-3 (IMET)** і **Type-5 (IP Prefix)** для розтягнутих VNI/VRF вибірково реоригінуються через `fabric-external`, а BGW обмінюються власними **Multi-Site Type-4**.',
      keyConcepts: [
        { term: 'Лише локально: серверні Type-1 (EAD) і Leaf Type-4 (ES)', detail: 'Коли хост підключено до `ALPHA-LEAF-01/02` через vPC або EVPN ESI, маршрути Type-1 EAD та Leaf Type-4 ES лишаються суто в `DC-ALPHA` (`AS 65100`). `ALPHA-BGW-01/02` ніколи не розголошують ESI-топологію Leaf через ISN.' },
        { term: 'Лише розтягнуті L2VNI: Type-2 MAC/IP та Type-3 IMET (`10110`)', detail: 'Маршрути Type-2 (MAC/MAC+IP) і Type-3 (**IMET**) для розтягнутого `TENANT-ERP` L2VNI `10110` реоригінуються в `DC-BETA` і `DR-GAMMA`. Локальні L2VNI (`10210` у `TENANT-OT-WMS`) залишаються повністю ізольованими на своєму сайті.' },
        { term: 'Міжсайтові Type-4 ES (лише BGW-to-BGW)', detail: 'Попри ізоляцію Leaf ES, самі BGW генерують Multi-Site Type-4 на базі `site-id` (`100`, `200`, `300`) через `fabric-external` для відстеження живучості сусідніх BGW і вибору єдиного DF на сайт.' },
        { term: 'Міжсайтовий L3: Type-5 IP Prefix (`50100`, `50200`)', detail: 'Префікси **Type-5** проходять між сайтами для `TENANT-ERP` (`L3VNI 50100`) і L3-only `TENANT-OT-WMS` (`L3VNI 50200`), даючи змогу маршрутизувати між `10.11.210.0/24` та `10.12.220.0/24` без розтягування L2.' }
      ],
      architectureDetails: [
        {
          title: 'Матриця меж поширення типів маршрутів EVPN у EuroForge',
          detail: 'ASCII-фільтр на межі BGW:\n```\n  Inside DC-ALPHA (Leaf <-> BGW)          Boundary Filter at ALPHA-BGW         Across ISN -> DC-BETA\n  ------------------------------          --------------------------         ---------------------\n  Type-1 (Leaf vPC/ESI EAD)          ==>  [DROPPED / SITE-LOCAL ONLY]\n  Type-4 (Leaf Server ESI)           ==>  [DROPPED / SITE-LOCAL ONLY]\n  Type-2 (Local-only L2VNI 10210)    ==>  [DROPPED (No DCI/RT match)]\n  Type-2 (Stretched L2VNI 10110)     ==>  [RE-ORIGINATED -> VIP]        ==>  Type-2 (NH=10.100.100.1)\n  Type-3 (IMET for L2VNI 10110)      ==>  [RE-ORIGINATED -> VIP/PIP]    ==>  Type-3 (IR BUM list)\n  Type-4 (BGW Multi-Site ES 100)     ==>  [GENERATED BY BGW]            ==>  Type-4 (DF / Site Tracking)\n  Type-5 (L3VNI 50100 / 50200)       ==>  [RE-ORIGINATED -> VIP]        ==>  Type-5 (NH=10.100.100.1)\n```'
        },
        {
          title: 'Витік хост-маршрутів `/32` проти агрегації Type-5',
          detail: 'Для `TENANT-OT-WMS` (`L3VNI 50200`, L3-only) хостам у `10.11.210.0/24` потрібен лише префікс `/24` Type-5 через ISN — не `/32` хост-маршрути Type-2! Утримання `L2VNI 10210` локально автоматично запобігає роздуванню апаратних таблиць хостів у `DC-BETA` та `DR-GAMMA`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не додавайте локальний L2VNI `TENANT-OT-WMS` (`10210`) під `evpn -> vni 10210 l2` зі спільним міжсайтовим Route Target чи `multisite ingress-replication`, якщо мета — L3-only; це спричинить витік Type-2/Type-3 через ISN і конфлікт однакових VLAN між сайтами.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевіряйте `show bgp l2vpn evpn neighbors 10.255.99.11 advertised-routes` після запуску кожного нового VNI. Якщо локальний L2VNI (`10210`) випадково протік назовні, видаліть `multisite ingress-replication` із `member vni 10210` на BGW (або приберіть `10210` із BGW `nve1`) і зробіть RT сайт-унікальним.'
        }
      ],
      cliTitles: [
        'Перевірка відфільтрованих і поширених типів маршрутів EVPN на ALPHA-BGW-01 (Simulated evidence)',
        'Забезпечення L3-only ізоляції Type-5 для TENANT-OT-WMS на ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `advertised-routes` до `10.255.99.11` не містить жодного Leaf Type-1/Type-4 чи `L2VNI 10210`, поширюючи лише Type-2/Type-3 для `L2VNI 10110`, BGW Type-4 для `site-id 100` та Type-5 для `L3VNI 50100` і `50200`.',
      comparisonTable: {
        title: 'Поширення типів маршрутів EVPN через межі Multi-Site',
        headers: ['Тип маршруту EVPN', 'Призначення', 'Іде через ISN?', 'Поведінка BGW'],
        rows: [
          ['Type-1 (EAD-ES / EAD-EVI)', 'Локальний ESI / vPC aliasing і mass-withdraw', 'Ні (Лише локально)', 'Споживається `ALPHA-BGW-01/02`; не йде до `ISN-RS-01`'],
          ['Type-2 (MAC / MAC+IP)', 'Досяжність хостів у розтягнутому L2VNI (`10110`)', 'Так (Лише розтягнуті L2VNI)', 'Реоригінується з VIP `10.100.100.1` + RMAC; локальні лишаються всередині'],
          ['Type-3 (IMET)', 'Виявлення сусідів BUM Ingress Replication', 'Так (Лише розтягнуті L2VNI)', 'Реоригінується для `10110` (`multisite ingress-replication`)'],
          ['Type-4 (Leaf Server ES)', 'Вибір DF для мультіхомінгу серверів на Leaf', 'Ні (Лише локально)', 'Фільтрується на межі сайту'],
          ['Type-4 (BGW Multi-Site ES)', 'Вибір DF на рівні сайту BGW (`site-id`)', 'Так (BGW-to-BGW / RS)', 'Генерується BGW для кожного `site-id` для BUM split-horizon'],
          ['Type-5 (IP Prefix)', 'Маршрутизація підмереж / L3-only VRF (`50100`/`50200`)', 'Так (Спільні VRF тенантів)', 'Реоригінується з VIP `10.100.100.1` + RMAC BGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Таблиці хост-маршрутів (/32) на BETA-LEAF-01 несподівано заповнюються кінцевими точками TENANT-OT-WMS із DC-ALPHA',
          causes: [
            'L2VNI `10210` помилково розтягнули на `ALPHA-BGW-01/02` і `BETA-BGW-01/02` із `multisite ingress-replication` та спільним RT.',
            'Через сайти йдуть `/32` Type-2 замість агрегованих префіксів `/24` Type-5 у `L3VNI 50200`.'
          ],
          resolution: [
            'Вилучіть `L2VNI 10210` із Multi-Site конфігурації `nve1` на BGW (`no member vni 10210`, якщо на BGW немає серверів OT-WMS).',
            'Анонсуйте лише `10.11.210.0/24` як префікс EVPN Type-5 у `TENANT-OT-WMS` (`L3VNI 50200`).'
          ]
        },
        {
          symptom: 'Інженер шукає маршрути Type-1 EAD на BETA-BGW-01 для сервера в DC-ALPHA на vPC/ESI',
          causes: [
            'Хибне очікування, що серверні Type-1 EAD мусять бути видимими на віддалених BGW.',
            'Або сесія RR `ALPHA-SPINE-01/02` всередині `DC-ALPHA` відфільтрувала Type-1.'
          ],
          resolution: [
            'Перевірте наявність Type-1 EAD усередині `DC-ALPHA` на `ALPHA-BGW-01` через `show bgp l2vpn evpn route-type 1`; переконайтеся, що на `BETA-BGW-01` їх немає за задумом.',
            'Памʼятайте, що `DC-BETA` спирається лише на VIP `10.100.100.1`, а не на Type-1 Leaf у `DC-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чому серверні маршрути EVPN Type-1 (EAD) ніколи не перетинають межу EVPN Multi-Site до віддалених ЦОД?', a: 'B1-B2: Віддаленим сайтам потрібно досягати лише локального BGW Anycast VIP, а не конкретних Leaf-комутаторів сервера. Деталі Senior: Type-1 EAD-per-ES і EAD-per-EVI потрібні для внутрішнього aliasing та швидкого відкликання між Leaf одного серверного ESI. Оскільки `BETA-BGW-01` інкапсулює виключно на `10.100.100.1`, деталі ESI лишаються прихованими за VIP. Уточнення: Що відбувається при падінні NIC сервера на `ALPHA-LEAF-01`? `ALPHA-BGW-01/02` використовують локальний Type-1 withdraw для перенаправлення пакетів на `ALPHA-LEAF-02` без участі `DC-BETA`.', difficulty: 'Foundation' },
        { q: 'Які типи маршрутів EVPN перетинають ISN для розтягнутого L2VNI (`10110`) на відміну від L3-only VRF (`50200`)?', a: 'B1-B2: Розтягнуті L2VNI передають Type-2 і Type-3 (плюс BGW Type-4), тоді як L3-only VRF передають лише Type-5 IP Prefix. Деталі Senior: Для `TENANT-ERP` (`10110` + `50100`) BGW реоригінують Type-2 MAC/IP, Type-3 IMET і Type-5 разом із BGW Type-4 ES. Для `TENANT-OT-WMS` (`50200` L3-only) на BGW немає L2VNI, тому через ISN ідуть лише Type-5. Уточнення: Навіщо `TENANT-OT-WMS` усе одно потрібен `L3VNI 50200` на BGW? Бо міжсайтова L3-маршрутизація VXLAN працює через Symmetric IRB у `VNI 50200`.', difficulty: 'Intermediate' },
        { q: 'Якщо хости TENANT-ERP у DC-ALPHA звертаються до іншої підмережі TENANT-ERP у DC-BETA через L3, які типи маршрутів задіяні?', a: 'B1-B2: Міжпідмережевий трафік використовує або Type-2 хост-IP (якщо обидві підмережі розтягнуті), або Type-5 (якщо підмережі локальні на сайтах). Деталі Senior: Якщо `10.10.110.0/24` (`L2VNI 10110`) розтягнута, а `10.10.120.0/24` локальна в `DC-BETA`, `ALPHA-LEAF-01` знаходить `/24` Type-5 на `10.100.100.1` (`L3VNI 50100`) і маршрутизує через BGW до `BETA-LEAF-01`. Уточнення: Який VNI стоїть у заголовку VXLAN в ISN для цього потоку? `L3VNI 50100`.', difficulty: 'Senior' },
        { q: 'Як архітектор може випадково допустити витік `/32` Type-2 маршрутів для L3-only тенанта і як це проаудитувати?', a: 'B1-B2: Помилково додавши локальний L2VNI на BGW зі спільним Route Target. Деталі Senior: Навіть коли `DC-ALPHA` має `VLAN 210` (`10210`), а `DC-BETA` — `VLAN 220` (`10220`), налаштування `vni 10210 l2` із `multisite ingress-replication` на `ALPHA-BGW-01` спричинить вихід Type-2/Type-3 в `ISN-RS-01`. Перевіряйте `show bgp l2vpn evpn neighbors <rs-ip> advertised-routes`, щоб у L3-only VRF не було жодного Type-2/Type-3. Уточнення: Чи змінює це `advertise-pip`? Ні, склад розтягнутих L2VNI визначається членством VNI на `nve1`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит фільтрації типів маршрутів на ALPHA-BGW-01',
        objectives: ['Відокремити локальні Type-1/4 від міжсайтових Type-2/3/5', 'Перевірити ефективність L3-only префіксів для `TENANT-OT-WMS`'],
        steps: [
          'Перелічіть усі 5 типів маршрутів EVPN усередині `DC-ALPHA` та вкажіть, які 3 проходять через `ISN-RS-01` для `TENANT-ERP` і які 1–2 для `TENANT-OT-WMS`.',
          'Порахуйте економію BGP RIB у `DR-GAMMA`, коли `TENANT-OT-WMS` передає один префікс `/24` Type-5 замість 500 хост-маршрутів `/32` Type-2.',
          'Перевірте конфігурацію NVE `ALPHA-BGW-01`, щоб переконатися у відсутності `L2VNI 10210`.'
        ]
      }
    },
    {
      title: 'Co zostaje lokalnie w ośrodku, a co propaguje przez granice (Type 1/2/3/4/5)',
      designBrief:
        'Sklasyfikuj każdy NLRI BGP EVPN (Type 1, Type 2, Type 3, Type 4, Type 5) według tego, czy pozostaje zamknięty wewnątrz DC-ALPHA, czy podlega selektywnej reoryginacji przez ISN do DC-BETA i DR-GAMMA.',
      overview:
        'Częstym błędem w projektowaniu EVPN Multi-Site jest założenie, że każda trasa BGP EVPN z `DC-ALPHA` przechodzi przez DCI do `DC-BETA`. W rzeczywistości bramy Border Gateway Cisco NX-OS narzucają ścisłą **izolację zakresu typów tras**. Lokalne trasy serwerowe **Type-1 (EAD)** i **Type-4 (ES)** dla vPC/ESI pozostają wyłącznie wewnątrz `DC-ALPHA`, ponieważ `DC-BETA` nie potrzebuje wiedzy o portach Leaf danego serwera. Z kolei trasy **Type-2 (MAC/IP)**, **Type-3 (IMET)** oraz **Type-5 (IP Prefix)** dla rozciągniętych VNI/VRF są selektywnie reoryginowane przez `fabric-external`, a BGW wymieniają własne trasy **Multi-Site Type-4**.',
      keyConcepts: [
        { term: 'Wyłącznie lokalnie: serwerowe Type-1 (EAD) i Leaf Type-4 (ES)', detail: 'Gdy host łączy się do `ALPHA-LEAF-01/02` przez vPC lub EVPN ESI, wynikowe trasy Type-1 EAD oraz Leaf Type-4 ES nie opuszczają `DC-ALPHA` (`AS 65100`). Bramy `ALPHA-BGW-01/02` nigdy nie wyciekają topologii ESI Leafów przez ISN.' },
        { term: 'Rozciągnięte L2VNI: Type-2 MAC/IP i Type-3 IMET (`10110`)', detail: 'Trasy Type-2 (MAC/MAC+IP) i Type-3 (**IMET**) dla rozciągniętego `TENANT-ERP` L2VNI `10110` są reoryginowane do `DC-BETA` i `DR-GAMMA`. Lokalne L2VNI (`10210` w `TENANT-OT-WMS`) pozostają ściśle lokalne.' },
        { term: 'Międzyośrodkowe Type-4 ES (tylko BGW-to-BGW)', detail: 'Mimo zatrzymania Leaf ES same bramy BGW wymieniają trasy Multi-Site Type-4 wyliczone z `site-id` (`100`, `200`, `300`) przez `fabric-external` do śledzenia sąsiadów BGW i elekcji pojedynczego DF na ośrodek.' },
        { term: 'Międzyośrodkowe L3: Type-5 IP Prefix (`50100`, `50200`)', detail: 'Prefiksy **Type-5** propagują się między ośrodkami zarówno dla `TENANT-ERP` (`L3VNI 50100`), jak i L3-only `TENANT-OT-WMS` (`L3VNI 50200`), umożliwiając routing między `10.11.210.0/24` a `10.12.220.0/24` bez rozciągania domen L2.' }
      ],
      architectureDetails: [
        {
          title: 'Macierz zakresu propagacji tras EVPN przez granice EuroForge',
          detail: 'Filtr graniczny ASCII na ALPHA-BGW:\n```\n  Inside DC-ALPHA (Leaf <-> BGW)          Boundary Filter at ALPHA-BGW         Across ISN -> DC-BETA\n  ------------------------------          --------------------------         ---------------------\n  Type-1 (Leaf vPC/ESI EAD)          ==>  [DROPPED / SITE-LOCAL ONLY]\n  Type-4 (Leaf Server ESI)           ==>  [DROPPED / SITE-LOCAL ONLY]\n  Type-2 (Local-only L2VNI 10210)    ==>  [DROPPED (No DCI/RT match)]\n  Type-2 (Stretched L2VNI 10110)     ==>  [RE-ORIGINATED -> VIP]        ==>  Type-2 (NH=10.100.100.1)\n  Type-3 (IMET for L2VNI 10110)      ==>  [RE-ORIGINATED -> VIP/PIP]    ==>  Type-3 (IR BUM list)\n  Type-4 (BGW Multi-Site ES 100)     ==>  [GENERATED BY BGW]            ==>  Type-4 (DF / Site Tracking)\n  Type-5 (L3VNI 50100 / 50200)       ==>  [RE-ORIGINATED -> VIP]        ==>  Type-5 (NH=10.100.100.1)\n```'
        },
        {
          title: 'Wyciek tras hostów `/32` vs sumaryzowany projekt Type-5',
          detail: 'Dla `TENANT-OT-WMS` (`L3VNI 50200`, L3-only) hosty w `10.11.210.0/24` wymagają rozgłaszania przez ISN jedynie prefiksu `/24` Type-5 (lub sumy `/16`) — nie tras hostów `/32` Type-2! Utrzymanie `L2VNI 10210` lokalnie chroni sprzętowe tablice hostów w `DC-BETA` i `DR-GAMMA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie dodawaj lokalnego L2VNI `TENANT-OT-WMS` (`10210`) pod `evpn -> vni 10210 l2` ze wspólnym międzyośrodkowym Route Target ani `multisite ingress-replication`, gdy założeniem jest L3-only; spowoduje to wyciek Type-2/Type-3 przez ISN i ryzyko kolizji VLAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Po wdrożeniu nowego VNI audytuj `show bgp l2vpn evpn neighbors 10.255.99.11 advertised-routes`. Jeśli lokalny L2VNI (`10210`) omyłkowo wyciekł, usuń `multisite ingress-replication` z `member vni 10210` na BGW (lub usuń `10210` z `nve1` na BGW) i zachowaj unikalny RT dla ośrodka.'
        }
      ],
      cliTitles: [
        'Weryfikacja odfiltrowanych i propagowanych typów tras EVPN na ALPHA-BGW-01 (Simulated evidence)',
        'Wymuszenie izolacji L3-only Type-5 dla TENANT-OT-WMS na ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `advertised-routes` do `10.255.99.11` nie zawiera żadnych tras Leaf Type-1/Type-4 ani `L2VNI 10210`, propagując Type-2/Type-3 dla `L2VNI 10110`, BGW Type-4 dla `site-id 100` oraz Type-5 dla `L3VNI 50100` i `50200`.',
      comparisonTable: {
        title: 'Propagacja typów tras EVPN przez granice Multi-Site',
        headers: ['Typ trasy EVPN', 'Przeznaczenie', 'Przechodzi przez ISN?', 'Zachowanie BGW'],
        rows: [
          ['Type-1 (EAD-ES / EAD-EVI)', 'Lokalny ESI / vPC aliasing i mass-withdraw', 'Nie (Tylko lokalnie)', 'Konsumowane lokalnie przez `ALPHA-BGW-01/02`; nie trafia do `ISN-RS-01`'],
          ['Type-2 (MAC / MAC+IP)', 'Osiągalność hostów w rozciągniętym L2VNI (`10110`)', 'Tak (Tylko rozciągnięte L2VNI)', 'Reoryginowane z VIP `10.100.100.1` + RMAC; lokalne L2VNI zostają wewnątrz'],
          ['Type-3 (IMET)', 'Odkrywanie sąsiadów BUM Ingress Replication', 'Tak (Tylko rozciągnięte L2VNI)', 'Reoryginowane dla `10110` (`multisite ingress-replication`)'],
          ['Type-4 (Leaf Server ES)', 'Elekcja DF dla serwerów dual-homed na Leaf', 'Nie (Tylko lokalnie)', 'Filtrowane na granicy ośrodka'],
          ['Type-4 (BGW Multi-Site ES)', 'Elekcja DF na poziomie ośrodka BGW (`site-id`)', 'Tak (BGW-to-BGW / RS)', 'Generowane przez BGW per `site-id` dla BUM split-horizon'],
          ['Type-5 (IP Prefix)', 'Routing podsieci / VRF L3-only (`50100`/`50200`)', 'Tak (Wspólne VRF najemców)', 'Reoryginowane z VIP `10.100.100.1` + RMAC BGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Tablice tras hostów (/32) na BETA-LEAF-01 nieoczekiwanie zapełniają się punktami końcowymi TENANT-OT-WMS z DC-ALPHA',
          causes: [
            'L2VNI `10210` omyłkowo rozciągnięto na `ALPHA-BGW-01/02` oraz `BETA-BGW-01/02` z `multisite ingress-replication` i wspólnym RT.',
            'Przez ośrodki propagują się trasy `/32` Type-2 zamiast zsumaryzowanych prefiksów `/24` Type-5 w `L3VNI 50200`.'
          ],
          resolution: [
            'Usuń `L2VNI 10210` z konfiguracji Multi-Site `nve1` na BGW (`no member vni 10210`, jeśli BGW nie obsługują lokalnych serwerów OT-WMS).',
            'Rozgłaszaj wyłącznie `10.11.210.0/24` jako prefiks EVPN Type-5 w `TENANT-OT-WMS` (`L3VNI 50200`).'
          ]
        },
        {
          symptom: 'Inżynier szuka tras Type-1 EAD na BETA-BGW-01 dla serwera w DC-ALPHA podłączonego przez vPC/ESI',
          causes: [
            'Błędne przekonanie, że serwerowe trasy Type-1 EAD powinny być widoczne na zdalnych BGW.',
            'Lub wewnętrzna sesja RR `ALPHA-SPINE-01/02` w `DC-ALPHA` odrzuciła Type-1.'
          ],
          resolution: [
            'Potwierdź obecność tras Type-1 EAD wewnątrz `DC-ALPHA` na `ALPHA-BGW-01` przez `show bgp l2vpn evpn route-type 1`; na `BETA-BGW-01` nie występują celowo.',
            'Pamiętaj, że `DC-BETA` korzysta wyłącznie z VIP `10.100.100.1`, a nie z aliasingu Type-1 Leafów w `DC-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Dlaczego serwerowe trasy EVPN Type-1 (EAD) nigdy nie przekraczają granicy EVPN Multi-Site do zdalnych centrów danych?', a: 'B1-B2: Zdalne ośrodki muszą osiągać wyłącznie lokalny Anycast VIP bramy BGW, a nie poszczególne przełączniki Leaf podpięte do serwera. Szczegóły Senior: Trasy Type-1 EAD-per-ES i EAD-per-EVI służą do lokalnego aliasingu i szybkiego wycofania między Leafami dzielącymi ESI serwera. Ponieważ `BETA-BGW-01` enkapsuluje tylko do `10.100.100.1`, topologia ESI Leafów jest ukryta za VIP. Pytanie uzupełniające: Co dzieje się przy awarii karty NIC serwera na `ALPHA-LEAF-01`? `ALPHA-BGW-01/02` używają lokalnego wycofania Type-1, aby skierować pakiety do `ALPHA-LEAF-02` bez informowania `DC-BETA`.', difficulty: 'Foundation' },
        { q: 'Które typy tras EVPN przechodzą przez ISN dla rozciągniętego L2VNI (`10110`), a które dla VRF L3-only (`50200`)?', a: 'B1-B2: Rozciągnięte L2VNI wymieniają trasy Type-2 i Type-3 (oraz BGW Type-4), natomiast VRF L3-only wymieniają wyłącznie trasy Type-5 IP Prefix. Szczegóły Senior: Dla `TENANT-ERP` (`10110` + `50100`) bramy BGW reoryginują Type-2 MAC/IP, Type-3 IMET i Type-5 obok BGW Type-4 ES. Dla `TENANT-OT-WMS` (`50200` L3-only) żaden L2VNI nie jest rozciągany na BGW, więc przez ISN idą wyłącznie trasy Type-5. Pytanie uzupełniające: Dlaczego `TENANT-OT-WMS` nadal wymaga `L3VNI 50200` na BGW? Ponieważ międzystrefowy routing VXLAN używa Symmetric IRB w `VNI 50200`.', difficulty: 'Intermediate' },
        { q: 'Jeśli hosty TENANT-ERP w DC-ALPHA komunikują się przez L3 z inną podsiecią TENANT-ERP w DC-BETA, które typy tras są faktycznie używane?', a: 'B1-B2: Ruch między podsieciami wykorzystuje albo trasy hostów Type-2 (jeśli obie podsieci są rozciągnięte), albo trasy Type-5 (jeśli podsieci są lokalne). Szczegóły Senior: Gdy `10.10.110.0/24` (`L2VNI 10110`) jest rozciągnięta, a `10.10.120.0/24` lokalna w `DC-BETA`, `ALPHA-LEAF-01` rozwiązuje `/24` Type-5 dla `10.10.120.0/24` na `10.100.100.1` (`L3VNI 50100`) i trasuje przez BGW do `BETA-LEAF-01`. Pytanie uzupełniające: Jaki numer VNI widać w nagłówku VXLAN w sieci ISN dla takiego przepływu? `L3VNI 50100`.', difficulty: 'Senior' },
        { q: 'Jak architekt może nieumyślnie doprowadzić do wycieku tras hostów `/32` Type-2 dla najemcy L3-only i jak to audytować?', a: 'B1-B2: Omyłkowo dodając lokalny L2VNI na BGW ze wspólnym Route Target. Szczegóły Senior: Nawet gdy `DC-ALPHA` ma `VLAN 210` (`10210`), a `DC-BETA` `VLAN 220` (`10220`), skonfigurowanie `vni 10210 l2` z `multisite ingress-replication` na `ALPHA-BGW-01` wyśle trasy Type-2/Type-3 do `ISN-RS-01`. Audytuj `show bgp l2vpn evpn neighbors <rs-ip> advertised-routes`, upewniając się o zerowej liczbie Type-2/Type-3 dla VRF L3-only. Pytanie uzupełniające: Czy `advertise-pip` to zmienia? Nie, zakres rozciąganych L2VNI zależy od przynależności VNI pod `nve1`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt filtrowania typów tras na ALPHA-BGW-01',
        objectives: ['Oddzielić lokalne Type-1/4 od międzystrefowych Type-2/3/5', 'Zweryfikować efektywność prefiksów L3-only dla `TENANT-OT-WMS`'],
        steps: [
          'Wypisz wszystkie 5 typów tras EVPN wewnątrz `DC-ALPHA` i określ, które 3 przechodzą przez `ISN-RS-01` dla `TENANT-ERP`, a które 1–2 dla `TENANT-OT-WMS`.',
          'Policz oszczędność w BGP RIB w `DR-GAMMA`, gdy `TENANT-OT-WMS` rozgłasza jeden prefiks `/24` Type-5 zamiast 500 tras hostów `/32` Type-2.',
          'Sprawdź konfigurację NVE `ALPHA-BGW-01`, potwierdzając pominięcie `L2VNI 10210` z rozciągania Multi-Site.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. ms5d2c-arch-tenant-extension-models
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-tenant-extension-models',
    {
      title: 'Моделі розширення тенантів: розтягнутий L2VNI + L3VNI проти L3-Only VRF Interconnect',
      designBrief:
        'Порівняйте тенантів із розтягнутим L2 + L3 (`TENANT-ERP`: L2VNI `10110` + L3VNI `50100`) та маршрутизованих L3-only (`TENANT-OT-WMS`: L3VNI `50200`), включно з Asymmetric VNI та Distributed Anycast Gateway.',
      overview:
        'Не кожен тенант між `DC-ALPHA`, `DC-BETA` та `DR-GAMMA` повинен розтягувати L2-підмережі. EuroForge свідомо розділяє навантаження на дві моделі: **`TENANT-ERP`** використовує **розтягнутий L2VNI + L3VNI** (`L2VNI 10110` + `L3VNI 50100`) для збереження IP `10.10.110.0/24` при кластеризації та DR, тоді як **`TENANT-OT-WMS`** працює як **L3-Only VRF Interconnect** (`L3VNI 50200` лише на BGW), тримаючи промислові підмережі (`10.11.210.0/24`, `10.12.220.0/24`) локально. Модель L3-only різко зменшує BUM-трафік у DCI, прибирає спільний широкомовний домен і дає чисту агрегацію маршрутів.',
      keyConcepts: [
        { term: 'Модель A: Розтягнутий L2VNI + L3VNI (`TENANT-ERP`: `10110` + `50100`)', detail: 'Той самий VLAN/VNI (`10110`) і **Distributed Anycast Gateway** (`10.10.110.1/24` з ідентичним віртуальним MAC `0000.2222.3333`) присутні на Leaf усіх сайтів. Трафік усередині підмережі йде через `L2VNI 10110`, а міжпідмережевий маршрутизується локально через `L3VNI 50100`.' },
        { term: 'Модель B: L3-Only VRF Interconnect (`TENANT-OT-WMS`: `L3VNI 50200`)', detail: 'На BGW створюється лише `L3VNI 50200` (`vrf context TENANT-OT-WMS`); локальні L2VNI (`10210` у `DC-ALPHA`, `10220` у `DC-BETA`) лишаються на локальних Leaf. Між сайтами обмінюються лише префікси **Type-5** (`10.11.210.0/24`, `10.12.220.0/24`) без ARP/BUM.' },
        { term: 'Локально оптимізований шлюз проти вхідного тромбонінгу', detail: 'Коли ВМ `TENANT-ERP` у `DC-ALPHA` (`10.10.110.50`) звертається до іншої підмережі (`10.10.120.50`), `ALPHA-LEAF-01` маршрутизує пакет одразу через свій Anycast Gateway (`10.10.110.1`) без зайвого перетинання DCI на L2.' },
        { term: 'Асиметричні VNI при злитті фабрик (NX-OS 10.4)', detail: 'Якщо в brownfield-середовищі `DC-ALPHA` вже використовує `L2VNI 10110`, а `DC-BETA` — `L2VNI 20110`, NX-OS 10.4 підтримує **Asymmetric VNIs in Multi-Site** через зіставлення різних локальних VNI зі спільними ручними Route Target на BGW.' }
      ],
      architectureDetails: [
        {
          title: 'Інкапсуляція data plane: TENANT-ERP (L2+L3) проти TENANT-OT-WMS (L3-Only)',
          detail: 'ASCII-порівняння моделей тенантів:\n```\n  TENANT-ERP (Stretched L2+L3)\n  [ALPHA-LEAF: VLAN 110 / L2VNI 10110] --(VNI 10110)--> [ALPHA-BGW] ==(VNI 10110/50100)==> [BETA-BGW]\n  *Same subnet 10.10.110.0/24 & Anycast GW 10.10.110.1 across all sites; ARP/BUM traverses DCI*\n\n  TENANT-OT-WMS (L3-Only Interconnect)\n  [ALPHA-LEAF: 10.11.210.0/24 L2VNI 10210] --(L3VNI 50200)--> [ALPHA-BGW] ==(L3VNI 50200 ONLY)==> [BETA-BGW]\n  *Distinct site subnets; ZERO L2VNI on BGW; ZERO inter-site ARP/BUM*\n```'
        },
        {
          title: 'Ризик тромбонінгу зворотного трафіку North-South для розтягнутого L2',
          detail: 'Хоча Anycast Gateway оптимізує East-West вихід локально, **North-South** вхідний трафік із WAN до розтягнутої підмережі `10.10.110.0/24` може потрапити на Border Leaf `DC-ALPHA`, навіть якщо ВМ переїхала в `DC-BETA`, змушуючи потік іти через `L2VNI 10110` по DCI, якщо не налаштовано інʼєкцію `/32` хост-маршрутів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розтягуйте `L2VNI 10110` між сайтами з різними `fabric forwarding anycast-gateway-mac` у `DC-ALPHA` та `DC-BETA`. Розбіжність віртуального MAC для `10.10.110.1` призводить до втрати звʼязку зі шлюзом у мігрованих ВМ до закінчення таймера ARP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Кожен новий тенант на зразок `TENANT-OT-WMS` завжди вводьте у режимі **L3-only** (`L3VNI 50200`); додати L2-розтягнення пізніше нескладно, а от звузити живу розтягнуту L2-підмережу без переадресації неможливо. Якщо розтягнутий `10110` перевантажує DCI BUM-штормами, вилучіть `multisite ingress-replication` на резервному сайті після міграції ВМ.'
        }
      ],
      cliTitles: [
        'Налаштування розтягнутого TENANT-ERP (10110/50100) проти L3-Only TENANT-OT-WMS (50200) на ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка узгодженості Anycast Gateway MAC та маршрутів VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show running-config | include anycast-gateway-mac` підтверджує однаковий віртуальний MAC шлюзу на всіх сайтах, `show bgp l2vpn evpn vni 50200` містить лише префікси Type-5 (`10.11.210.0/24`, `10.12.220.0/24`), а `TENANT-ERP` обслуговує як L2, так і L3.',
      comparisonTable: {
        title: 'Моделі розширення тенантів: TENANT-ERP (L2+L3) проти TENANT-OT-WMS (L3-Only)',
        headers: ['Інженерний критерій', 'Розтягнутий L2VNI + L3VNI (`TENANT-ERP`)', 'L3-Only VRF Interconnect (`TENANT-OT-WMS`)'],
        rows: [
          ['VNI, налаштовані на BGW', 'Обидва: `L2VNI 10110` і `L3VNI 50100`', 'Лише `L3VNI 50200` (локальні L2VNI поза BGW)'],
          ['Адресація підмереж', 'Спільна підмережа (`10.10.110.0/24`) на всіх сайтах', 'Унікальна підмережа на сайт (`10.11.210.0/24` vs `10.12.220.0/24`)'],
          ['Міжсайтовий BUM / ARP', 'Перетинає DCI (стримується ARP-suppression та IR)', 'Нуль L2 BUM або ARP трафіку через DCI'],
          ['Маршрути EVPN через ISN', 'Type-2 MAC/IP, Type-3 IMET, Type-4, Type-5', 'Лише префіксні маршрути Type-5 IP Prefix'],
          ['Мобільність навантажень', 'Живий vMotion зі збереженням IP між ЦОД', 'DNS / GSLB / BGP перемикання між різними підмережами'],
          ['Радіус відмови', 'Спільний широкомовний домен для `10110`', 'Широкомовний домен суворо ізольований у межах сайту']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Мігрована ВМ TENANT-ERP втрачає звʼязок зі шлюзом 10.10.110.1 на кілька хвилин після переїзду з DC-ALPHA в DC-BETA',
          causes: [
            '`fabric forwarding anycast-gateway-mac` відрізняється між Leaf `DC-ALPHA` та `DC-BETA`.',
            'Таблиця ARP усередині ВМ все ще тримає MAC шлюзу `DC-ALPHA`, невідомий на `BETA-LEAF-01`.'
          ],
          resolution: [
            'Стандартизуйте `fabric forwarding anycast-gateway-mac 0000.2222.3333` однаково на всіх Leaf у `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`.',
            'Оновіть ARP на гостьовій ОС або зачекайте оновлення після вирівнювання MAC.'
          ]
        },
        {
          symptom: 'Хости TENANT-OT-WMS у DC-ALPHA (10.11.210.0/24) не бачать DC-BETA (10.12.220.0/24), хоча обидва сайти бачать маршрути Type-5',
          causes: [
            'На одному з BGW (`BETA-BGW-01`) пропущено `member vni 50200 associate-vrf` або `vlan 3902 -> vn-segment 50200`.',
            'Або забули `advertise l2vpn evpn` у `router bgp -> vrf TENANT-OT-WMS` на `ALPHA-LEAF-01`.'
          ],
          resolution: [
            'Перевірте ідентичність `member vni 50200 associate-vrf` і `vrf context TENANT-OT-WMS` на всіх BGW і Leaf.',
            'Переконайтеся у `show ip route 10.12.220.0/24 vrf TENANT-OT-WMS` на `ALPHA-LEAF-01`, що вказано `segid: 50200` і `tunnelid: 10.100.100.1`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чому архітектор має типово обирати L3-only VRF interconnect (`TENANT-OT-WMS`) замість розтягнення L2VNI (`TENANT-ERP`) скрізь?', a: 'B1-B2: L3-only утримує широкомовні шторми, ARP-трафік і таблиці MAC усередині кожного ЦОД. Деталі Senior: Тільки сервіси з жорсткою вимогою L2-кластеризації чи незмінних IP виправдовують розтягнення L2 (`10110`). L3-only (`L3VNI 50200`) прибирає Type-2/Type-3 із ISN, дозволяє агрегувати `/24` чи `/16` у Type-5 та ізолює L2-домени відмов. Уточнення: Який VNI все одно мусить бути на BGW для L3-only тенанта? Тільки `L3VNI` (`50200 associate-vrf`).', difficulty: 'Foundation' },
        { q: 'Як Distributed Anycast Gateway усуває тромбонінг, коли хост розтягнутого TENANT-ERP маршрутизується в іншу підмережу?', a: 'B1-B2: Кожен Leaf має однакові IP і MAC шлюзу, тому маршрутизація між підмережами відбувається миттєво на локальному Leaf. Деталі Senior: Коли `10.10.110.50` у `DC-ALPHA` шле пакет до `10.10.120.80` у `DC-BETA`, `ALPHA-LEAF-01` виступає як `10.10.110.1` (`0000.2222.3333`), маршрутизує його одразу в `L3VNI 50100` і передає на `10.100.100.1` -> `10.200.100.1` без L2-бриджингу через `L2VNI 10110`. Уточнення: Що станеться за різних Anycast Gateway MAC між `DC-ALPHA` та `DC-BETA`? Мігровані ВМ втратять звʼязок зі шлюзом до спливання кешу ARP.', difficulty: 'Intermediate' },
        { q: 'Як працює Asymmetric VNI у Multi-Site на NX-OS 10.4 та коли його варто застосовувати?', a: 'B1-B2: Він дає змогу зʼєднати розтягнуті сервіси двох сайтів, навіть якщо в них уже призначено різні номери VNI. Деталі Senior: У режимі Asymmetric VNI в NX-OS 10.4 `DC-ALPHA` (`L2VNI 10110`) і `DC-BETA` (`L2VNI 20110`) зіставляються зі спільними ручними Route Target на BGW, які транслюють VNI під час реінкапсуляції VXLAN. Використовуйте це лише як перехідний міст при злитті існуючих ЦОД; для нових проєктів дотримуйтеся симетричних VNI. Уточнення: Чи підтримується асиметрична трансляція і для L2VNI, і для L3VNI? Так, при узгоджених ручних RT згідно з документацією NX-OS 10.4.', difficulty: 'Senior' },
        { q: 'Чому вхідний трафік North-South від WAN-маршрутизатора до розтягнутої підмережі `TENANT-ERP` (`10.10.110.0/24`) може робити тромбонінг через DCI попри Anycast Gateway?', a: 'B1-B2: Зовнішні WAN-маршрутизатори бачать префікс `/24` з обох ЦОД і можуть відправляти зворотний трафік не в той сайт. Деталі Senior: Навіть якщо `10.10.110.50` переїхала до `DC-BETA`, Border Leaf обох сайтів анонсують `10.10.110.0/24` у WAN. Зворотний потік, що зайшов у `DC-ALPHA`, мусить пройти через `L2VNI 10110` по ISN у `DC-BETA`. Помʼякшення — інʼєкція `/32` хост-маршрутів у North-South BGP (Host Route Injection) або привʼязка активних навантажень до основного WAN-сайту. Уточнення: Чи має таку проблему `TENANT-OT-WMS`? Ні, бо кожен сайт володіє окремим `/24` (`10.11.210.0/24` проти `10.12.220.0/24`).', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування двох моделей мультитенантності (TENANT-ERP проти TENANT-OT-WMS)',
        objectives: ['Розрізнити VNI-секції BGW для L2+L3 та L3-only тенантів', 'Перевірити однаковість Anycast Gateway MAC у EuroForge'],
        steps: [
          'Запишіть відмінності конфігурації `ALPHA-BGW-01` між `TENANT-ERP` (`10110`/`50100`) і `TENANT-OT-WMS` (`50200`).',
          'Поясніть, чому `TENANT-OT-WMS` не потребує `multisite ingress-replication` у `nve1`.',
          'Змоделюйте міграцію ВМ у `TENANT-ERP` і вкажіть, чому `fabric forwarding anycast-gateway-mac` має збігатися на `ALPHA-LEAF-01` та `BETA-LEAF-01`.'
        ]
      }
    },
    {
      title: 'Modele rozszerzania najemców: rozciągnięty L2VNI + L3VNI vs L3-Only VRF Interconnect',
      designBrief:
        'Porównaj najemców z rozciągniętym L2 + L3 (`TENANT-ERP`: L2VNI `10110` + L3VNI `50100`) oraz trasowanych L3-only (`TENANT-OT-WMS`: L3VNI `50200`), w tym Asymmetric VNI i Distributed Anycast Gateway.',
      overview:
        'Nie każdy najemca działający w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA` powinien rozciągać podsieci L2. EuroForge celowo dzieli obciążenia na dwa wzorce: **`TENANT-ERP`** używa **rozciągniętego L2VNI + L3VNI** (`L2VNI 10110` + `L3VNI 50100`), aby zachować ciągłość IP `10.10.110.0/24` dla klastrów i DR, natomiast **`TENANT-OT-WMS`** stosuje **L3-Only VRF Interconnect** (tylko `L3VNI 50200` na BGW), utrzymując podsieci przemysłowe (`10.11.210.0/24`, `10.12.220.0/24`) lokalnie. Wybór L3-only drastycznie redukuje ruch BUM w DCI, eliminuje wspólną domenę rozgłoszeniową i ułatwia sumaryzację BGP.',
      keyConcepts: [
        { term: 'Model A: Rozciągnięty L2VNI + L3VNI (`TENANT-ERP`: `10110` + `50100`)', detail: 'Ten sam VLAN/VNI (`10110`) i **Distributed Anycast Gateway** (`10.10.110.1/24` z identycznym wirtualnym MAC `0000.2222.3333`) istnieją na Leafach wszystkich ośrodków. Ruch wewnątrz podsieci idzie przez `L2VNI 10110`, a między podsieciami trasuje się lokalnie przez `L3VNI 50100`.' },
        { term: 'Model B: L3-Only VRF Interconnect (`TENANT-OT-WMS`: `L3VNI 50200`)', detail: 'Na BGW konfiguruje się wyłącznie `L3VNI 50200` (`vrf context TENANT-OT-WMS`); lokalne L2VNI (`10210` w `DC-ALPHA`, `10220` w `DC-BETA`) pozostają na lokalnych Leafach. Przez ISN wymieniane są wyłącznie prefiksy **Type-5** (`10.11.210.0/24`, `10.12.220.0/24`) bez ARP/BUM.' },
        { term: 'Lokalnie zoptymalizowana brama vs tromboning wejściowy', detail: 'Gdy VM `TENANT-ERP` w `DC-ALPHA` (`10.10.110.50`) wysyła ruch do innej podsieci (`10.10.120.50`), `ALPHA-LEAF-01` trasuje go natychmiast przez swój Anycast Gateway (`10.10.110.1`) bez przechodzenia przez DCI w warstwie L2.' },
        { term: 'Asymmetric VNIs przy łączeniu fabryk (NX-OS 10.4)', detail: 'Gdy w środowiskach zastanych `DC-ALPHA` używa już `L2VNI 10110`, a `DC-BETA` `L2VNI 20110`, NX-OS 10.4 wspiera **Asymmetric VNIs in Multi-Site** poprzez mapowanie różnych lokalnych VNI do wspólnie uzgodnionych ręcznych Route Target na BGW.' }
      ],
      architectureDetails: [
        {
          title: 'Enkapsulacja data plane: TENANT-ERP (L2+L3) vs TENANT-OT-WMS (L3-Only)',
          detail: 'Porównanie modeli najemców ASCII:\n```\n  TENANT-ERP (Stretched L2+L3)\n  [ALPHA-LEAF: VLAN 110 / L2VNI 10110] --(VNI 10110)--> [ALPHA-BGW] ==(VNI 10110/50100)==> [BETA-BGW]\n  *Same subnet 10.10.110.0/24 & Anycast GW 10.10.110.1 across all sites; ARP/BUM traverses DCI*\n\n  TENANT-OT-WMS (L3-Only Interconnect)\n  [ALPHA-LEAF: 10.11.210.0/24 L2VNI 10210] --(L3VNI 50200)--> [ALPHA-BGW] ==(L3VNI 50200 ONLY)==> [BETA-BGW]\n  *Distinct site subnets; ZERO L2VNI on BGW; ZERO inter-site ARP/BUM*\n```'
        },
        {
          title: 'Pułapka tromboningu ruchu powrotnego North-South przy rozciągniętym L2',
          detail: 'Choć Distributed Anycast Gateway optymalizuje ruch East-West lokalnie, ruch powrotny **North-South** z sieci WAN do rozciągniętej podsieci `10.10.110.0/24` może trafić na Border Leaf w `DC-ALPHA`, nawet jeśli VM przeniosła się do `DC-BETA`, przechodząc przez DCI w `L2VNI 10110`, o ile nie zastosowano wstrzykiwania tras hostów `/32`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie rozciągaj `L2VNI 10110` między lokalizacjami o niezgodnych `fabric forwarding anycast-gateway-mac` w `DC-ALPHA` i `DC-BETA`. Różny wirtualny MAC dla `10.10.110.1` powoduje utratę łączności z bramą domyślną u migrujących VM aż do wygaśnięcia wpisów ARP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Nowych najemców takich jak `TENANT-OT-WMS` wdrażaj domyślnie w trybie **L3-only** (`L3VNI 50200`); późniejsze dodanie rozciągnięcia L2 jest bezproblemowe, podczas gdy zwężenie aktywnej podsieci L2 wymaga re-adresacji hostów. Jeśli rozciągnięty `10110` wysyca DCI burzami BUM, usuń `multisite ingress-replication` w drugim DC po ewakuacji VM.'
        }
      ],
      cliTitles: [
        'Konfiguracja rozciągniętego TENANT-ERP (10110/50100) vs L3-Only TENANT-OT-WMS (50200) na ALPHA-BGW-01 (Simulated evidence)',
        'Weryfikacja spójności Anycast Gateway MAC i redystrybucji tras VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show running-config | include anycast-gateway-mac` potwierdza identyczny wirtualny MAC bramy we wszystkich DC, `show bgp l2vpn evpn vni 50200` wyświetla wyłącznie prefiksy Type-5 (`10.11.210.0/24`, `10.12.220.0/24`), a `TENANT-ERP` obsługuje zarówno L2, jak i L3.',
      comparisonTable: {
        title: 'Modele rozszerzania najemców: TENANT-ERP (L2+L3) vs TENANT-OT-WMS (L3-Only)',
        headers: ['Kryterium inżynierskie', 'Rozciągnięty L2VNI + L3VNI (`TENANT-ERP`)', 'L3-Only VRF Interconnect (`TENANT-OT-WMS`)'],
        rows: [
          ['VNI skonfigurowane na BGW', 'Zarówno `L2VNI 10110`, jak i `L3VNI 50100`', 'Tylko `L3VNI 50200` (lokalne L2VNI poza BGW)'],
          ['Projekt podsieci IP', 'Wspólna podsieć (`10.10.110.0/24`) w ośrodkach', 'Osobne podsieci per DC (`10.11.210.0/24` vs `10.12.220.0/24`)'],
          ['Międzyośrodkowy BUM / ARP', 'Przechodzi przez DCI (ograniczany przez ARP suppression i IR)', 'Zero ruchu L2 BUM lub ARP przez DCI'],
          ['Trasy EVPN przez ISN', 'Type-2 MAC/IP, Type-3 IMET, Type-4, Type-5', 'Wyłącznie trasy prefiksowe Type-5 IP Prefix'],
          ['Mobilność obciążeń', 'Live vMotion / zachowanie IP między DC', 'DNS / GSLB / przełączenie BGP między podsieciami'],
          ['Promień awarii', 'Wspólna domena rozgłoszeniowa dla `10110`', 'Domena rozgłoszeniowa ściśle zamknięta w ośrodku']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zmigrowana VM TENANT-ERP traci łączność z bramą 10.10.110.1 na kilka minut po przejściu z DC-ALPHA do DC-BETA',
          causes: [
            '`fabric forwarding anycast-gateway-mac` różni się między przełącznikami Leaf w `DC-ALPHA` i `DC-BETA`.',
            'Cache ARP w VM wciąż wskazuje wirtualny MAC z `DC-ALPHA`, nieznany na `BETA-LEAF-01`.'
          ],
          resolution: [
            'Ujednolić `fabric forwarding anycast-gateway-mac 0000.2222.3333` identycznie na każdym Leaf w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`.',
            'Odśwież ARP w systemie gościa lub poczekaj na wygaśnięcie wpisu po wyrównaniu adresu MAC.'
          ]
        },
        {
          symptom: 'Hosty TENANT-OT-WMS w DC-ALPHA (10.11.210.0/24) nie osiągają DC-BETA (10.12.220.0/24), mimo że oba ośrodki widzą trasy Type-5',
          causes: [
            'Pominięto `member vni 50200 associate-vrf` lub `vlan 3902 -> vn-segment 50200` na jednym z BGW (`BETA-BGW-01`).',
            'Lub brakuje `advertise l2vpn evpn` pod `router bgp -> vrf TENANT-OT-WMS` na `ALPHA-LEAF-01`.'
          ],
          resolution: [
            'Zweryfikuj identyczność `member vni 50200 associate-vrf` i `vrf context TENANT-OT-WMS` na wszystkich BGW oraz Leafach.',
            'Sprawdź, czy `show ip route 10.12.220.0/24 vrf TENANT-OT-WMS` na `ALPHA-LEAF-01` pokazuje `segid: 50200` i `tunnelid: 10.100.100.1`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Dlaczego architekt powinien domyślnie wybierać L3-only VRF interconnect (`TENANT-OT-WMS`) zamiast rozciągania L2VNI (`TENANT-ERP`) wszędzie?', a: 'B1-B2: L3-only zamyka burze rozgłoszeniowe, ruch ARP i tablice MAC wewnątrz każdego centrum danych. Szczegóły Senior: Jedynie aplikacje z twardym wymogiem klastrów L2 lub niezmiennych IP uzasadniają rozciąganie L2 (`10110`). L3-only (`L3VNI 50200`) eliminuje Type-2/Type-3 z ISN, pozwala na sumaryzację `/24` czy `/16` w Type-5 i izoluje domeny awarii L2. Pytanie uzupełniające: Jaki VNI nadal musi istnieć na BGW dla najemcy L3-only? Wyłącznie `L3VNI` (`50200 associate-vrf`).', difficulty: 'Foundation' },
        { q: 'Jak Distributed Anycast Gateway zapobiega tromboningowi, gdy host rozciągniętego TENANT-ERP trasuje się między podsieciami?', a: 'B1-B2: Każdy Leaf ma ten sam IP i MAC bramy, więc routing między podsieciami odbywa się natychmiast na lokalnym Leafie. Szczegóły Senior: Gdy `10.10.110.50` w `DC-ALPHA` wysyła pakiety do `10.10.120.80` w `DC-BETA`, `ALPHA-LEAF-01` działa jako `10.10.110.1` (`0000.2222.3333`), trasuje pakiet lokalnie do `L3VNI 50100` i wysyła prosto do `10.100.100.1` -> `10.200.100.1` bez mostkowania przez `L2VNI 10110`. Pytanie uzupełniające: Co się stanie przy różnych Anycast Gateway MAC między `DC-ALPHA` i `DC-BETA`? Zmigrowane VM utracą bramę do wygaśnięcia ARP.', difficulty: 'Intermediate' },
        { q: 'Jak działa Asymmetric VNI w Multi-Site na NX-OS 10.4 i kiedy warto go używać?', a: 'B1-B2: Umożliwia połączenie rozciągniętych usług między dwoma ośrodkami mimo wcześniej przydzielonych różnych numerów VNI. Szczegóły Senior: W trybie Asymmetric VNI w NX-OS 10.4 `DC-ALPHA` (`L2VNI 10110`) i `DC-BETA` (`L2VNI 20110`) mapują swoje lokalne VNI do wspólnych ręcznych Route Target na BGW, które tłumaczą numery VNI przy reenkapsulacji VXLAN. Stosuj to wyłącznie jako pomost przy konsolidacji zastanych środowisk; w nowych wdrożeniach utrzymuj symetryczne VNI. Pytanie uzupełniające: Czy NX-OS BGW potrafią tłumaczyć asymetrycznie zarówno L2VNI, jak i L3VNI? Tak, przy spójnych ręcznych RT wg wytycznych NX-OS 10.4.', difficulty: 'Senior' },
        { q: 'Dlaczego ruch przychodzący North-South z routera WAN do rozciągniętej podsieci `TENANT-ERP` (`10.10.110.0/24`) może robić tromboning przez DCI mimo Anycast Gateway?', a: 'B1-B2: Routery WAN widzą całą podsieć `/24` rozgłaszaną z obu DC i mogą kierować ruch powrotny do niewłaściwego ośrodka. Szczegóły Senior: Nawet jeśli `10.10.110.50` przeniosła się do `DC-BETA`, oba Border Leafy ogłaszają `10.10.110.0/24` do WAN. Ruch powrotny trafiający w `DC-ALPHA` musi przejść mostkiem `L2VNI 10110` przez ISN do `DC-BETA`. Łagodzi się to wstrzykiwaniem tras `/32` do BGP North-South (Host Route Injection) lub przypięciem obciążeń do głównego wejścia WAN. Pytanie uzupełniające: Czy problem dotyczy `TENANT-OT-WMS`? Nie, ponieważ każdy ośrodek ma własne `/24` (`10.11.210.0/24` vs `10.12.220.0/24`).', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrażanie dwóch modeli wielodostępności (TENANT-ERP vs TENANT-OT-WMS)',
        objectives: ['Rozróżnić bloki VNI na BGW dla najemców L2+L3 i L3-only', 'Zweryfikować jednolitość Anycast Gateway MAC w EuroForge'],
        steps: [
          'Zapisz różnice konfiguracji `ALPHA-BGW-01` między `TENANT-ERP` (`10110`/`50100`) a `TENANT-OT-WMS` (`50200`).',
          'Wyjaśnij, dlaczego `TENANT-OT-WMS` nie wymaga żadnego `multisite ingress-replication` w `nve1`.',
          'Przeprowadź symulację migracji VM w `TENANT-ERP` i wskaż, dlaczego `fabric forwarding anycast-gateway-mac` musi być identyczny na `ALPHA-LEAF-01` i `BETA-LEAF-01`.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. ms5d2c-arch-multisite-bum-ir
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-multisite-bum-ir',
    {
      title: 'Обробка BUM у Multi-Site через Ingress Replication (IR без TRM та BGW Split-Horizon)',
      designBrief:
        'Проаналізуйте, як Ingress Replication (IR) доставляє Broadcast, Unknown Unicast та Multicast через ISN без PIM в андерлеї, включно зі списками Type-3 IMET, вибором BGW DF та split-horizon VXLAN.',
      overview:
        'Операторські WAN, MPLS L3VPN і канали DCI часто не дозволяють запускати **PIM Multicast** в андерлеї. **Multi-Site Ingress Replication (IR)** забезпечує повноцінне пересилання L2 BUM (`TENANT-ERP` `L2VNI 10110`) поверх чистого **unicast** ISN. Кожен BGW дізнається VIP віддалених BGW через **EVPN Type-3 (IMET)** і будує список реплікації для VNI. При цьому всередині `DC-ALPHA` може працювати **локальний multicast** (PIM ASM/Bidir), а на DCI — **Ingress Replication** із захистом через вибір **Designated Forwarder (DF)** і **split-horizon**.',
      keyConcepts: [
        { term: 'Незалежні режими BUM у фабриці та на DCI', detail: 'NX-OS розділяє внутрішній і зовнішній BUM: `DC-ALPHA` може тримати `mcast-group 239.1.1.110` всередині `AS 65100`, тоді як `ALPHA-BGW-01/02` використовують `multisite ingress-replication` до `DC-BETA` та `DR-GAMMA` через unicast ISN.' },
        { term: 'Виявлення пірів Type-3 IMET і Head-End Replication', detail: 'Кожен BGW генерує маршрут **Type-3 IMET** для `L2VNI 10110` із PMSI = `Ingress Replication` та Tunnel ID = Anycast VIP (`10.100.100.1`). Отримавши локальний BUM, BGW-DF створює по одній unicast VXLAN-копії на кожен віддалений сайт (`10.200.100.1`, `10.230.100.1`).' },
        { term: 'Вибір BGW DF і єдина копія на сайт', detail: 'Усередині `DC-ALPHA` лише обраний **Multi-Site DF** для `VNI 10110` відправляє локальний BUM назовні через DCI. Коли ж BUM приходить із віддаленого сайту на `10.100.100.1`, ECMP доставляє його на один `ALPHA-BGW`, який вводить кадр лише всередину `DC-ALPHA`.' },
        { term: 'Правило DCI Split-Horizon', detail: 'Пакет, що прибув на `ALPHA-BGW-01` від **DCI-сусіда** (`BETA-BGW-01`), може флудитися *лише* у `DC-ALPHA` (`fabric-internal`), але ніколи не пересилається назад у `DR-GAMMA` (`fabric-external`), бо `BETA-BGW-01` сам напряму надіслав копію до `10.230.100.1`.' }
      ],
      architectureDetails: [
        {
          title: 'Покрокова схема Multi-Site Ingress Replication і Split-Horizon',
          detail: 'ASCII-схема BUM IR:\n```\n  1) Host in DC-ALPHA sends ARP Broadcast on L2VNI 10110 (suppressed if ARP-suppression hits)\n  2) ALPHA-LEAF-01 replicates locally (Fabric Mcast/IR) -> hits ALPHA-BGW-01 (DF) & ALPHA-BGW-02 (Non-DF)\n  3) ALPHA-BGW-02 drops DCI copy (Non-DF); ALPHA-BGW-01 (DF) replicates unicast IR:\n       ---> Copy 1 to 10.200.100.1 (DC-BETA VIP)\n       ---> Copy 2 to 10.230.100.1 (DR-GAMMA VIP)\n  4) BETA-BGW-01 receives DCI BUM -> Floods ONLY inside DC-BETA (Split-Horizon blocks DCI->DCI!)\n```'
        },
        {
          title: 'Синергія пригнічення ARP (ARP Suppression) через ISN',
          detail: 'Увімкнення `suppress-arp` на Leaf у L2VNI `10110` різко зменшує навантаження IR на канали DCI: оскільки `ALPHA-LEAF-01` уже має звʼязки IP-to-MAC хостів `DC-BETA` з реоригінованих маршрутів Type-2, він відповідає на ARP локально без випуску BUM у WAN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `multisite ingress-replication` на `ALPHA-BGW-01`, лишаючи DCI multicast underlay на `BETA-BGW-01` для того ж L2VNI (`10110`); змішування IR та DCI-multicast на одному VNI руйнує доставку BUM. Також контролюйте смугу DCI, якщо `suppress-arp` вимкнено.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Якщо збійний застосунок влаштує BUM-шторм через `L2VNI 10110`, спершу застосуйте **storm-control** (`storm-control broadcast level 1.00`) на серверних портах і перевірте `suppress-arp` на Leaf, а за критичної потреби ізолюйте проблемний VNI від реплікації DCI командою `no multisite ingress-replication` на BGW.'
        }
      ],
      cliTitles: [
        'Гібридна конфігурація локального Multicast + DCI Ingress Replication на ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка списку пірів Multi-Site IR, маршрутів Type-3 IMET та володіння DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni 10110 ingress-replication` відображає віддалені BGW VIP `10.200.100.1` і `10.230.100.1` у секції `Multi-Site IR`, `show bgp l2vpn evpn route-type 3` показує маршрути Type-3 IMET на сайт, а `dci-es-state` підтверджує одного активного DF на сайт.',
      comparisonTable: {
        title: 'Транспорт BUM у Multi-Site: Ingress Replication проти DCI Multicast Underlay',
        headers: ['Параметр BUM', 'DCI Ingress Replication (IR)', 'DCI Underlay Multicast (PIM)'],
        rows: [
          ['Вимога до андерлею ISN', 'Лише чистий unicast IP (дружній до MPLS/WAN)', 'Наскрізний PIM ASM/Bidir + RP через ISN'],
          ['Навантаження реплікації', 'BGW DF шле 1 копію на кожен віддалений сайт (2 для 3 сайтів)', 'BGW шле 1 копію у mcast-групу; ISN розмножує'],
          ['Незалежність боку фабрики', 'Працює як із локальним PIM, так і з локальним IR', 'Потребує узгодження PIM / split-horizon між сайтом і DCI'],
          ['Складність налаштування', 'Низька (`multisite ingress-replication` + Type-3 IMET)', 'Висока (ISN PIM, RP, `split-horizon per-site`, MSDP/Anycast RP)'],
          ['Сумісність із шифруванням CloudSec', 'Підтримується (unicast IR з `dci-advertise-pip`)', 'Обмежена / не підтримується для multicast-груп DCI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Unicast зі статичним ARP/MAC працює, але ARP-запити та L2 multicast у L2VNI 10110 не проходять між DC-ALPHA і DC-BETA',
          causes: [
            'Пропущено `multisite ingress-replication` під `interface nve1 -> member vni 10110` на одному з BGW.',
            'Маршрути Type-3 IMET не мають збіжних RT або заблоковані route-map.'
          ],
          resolution: [
            'Переконайтеся, що `multisite ingress-replication` задано під `member vni 10110` на кожному BGW у `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`.',
            'Перевірте `show nve vni 10110 ingress-replication` на наявність віддалених VIP (`10.200.100.1`, `10.230.100.1`).'
          ]
        },
        {
          symptom: 'Хости в DR-GAMMA отримують подвійні broadcast-пакети з DC-ALPHA під час нормальної роботи',
          causes: [
            'Обидва `ALPHA-BGW-01` і `ALPHA-BGW-02` обрали себе DF через розбіжність `site-id` або блокування Type-4 ES на `ISN-RS-01`.',
            'Або зламався split-horizon між `fabric-internal` і `fabric-external` через відсутній `peer-type fabric-external`.'
          ],
          resolution: [
            'Перевірте проходження BGW Type-4 ES через `ISN-RS-01/02` і однаковий `site-id 100` на обох `ALPHA-BGW`.',
            'Переконайтеся у `show evpn multisite dci-es-state`, що лише один вузол (`ALPHA-BGW-01`) є DF для `VNI 10110`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чи може DC-ALPHA використовувати PIM multicast усередині фабрики та unicast Ingress Replication через ISN?', a: 'B1-B2: Так, NX-OS розділяє обробку BUM усередині фабрики та на DCI окремо для кожного VNI. Деталі Senior: Можна залишити `mcast-group 239.1.1.110` для ефективного multicast усередині `DC-ALPHA`, одночасно додавши `multisite ingress-replication` для DCI під `member vni 10110`. BGW DF переводить локальні multicast BUM-пакети в unicast IR копії до `10.200.100.1` та `10.230.100.1` без PIM у WAN. Уточнення: Який тип маршруту BGP будує список пірів DCI IR? EVPN Type-3 (IMET).', difficulty: 'Foundation' },
        { q: 'Як ALPHA-BGW-01 і ALPHA-BGW-02 уникають надсилання двох копій кожного широкомовного кадру через ISN?', a: 'B1-B2: Вони обирають єдиного Designated Forwarder (DF) на сайт для кожного розтягнутого VNI, щоб лише один BGW реплікував у DCI. Деталі Senior: Через Multi-Site Type-4 ES сигналізацію, привʼязану до `site-id 100`, `ALPHA-BGW-01` і `ALPHA-BGW-02` детерміновано обирають DF для VNI. Обидва чують локальний BUM, але не-DF блокує вихід у DCI. Уточнення: Що відбудеться, якщо DF (`ALPHA-BGW-01`) втратить лінки DCI? `dci-tracking` запустить перевибори, і `ALPHA-BGW-02` миттєво стане DF.', difficulty: 'Intermediate' },
        { q: 'У чому полягає правило VXLAN split-horizon у Multi-Site і чому воно критичне в 3-сайтовій мережі EuroForge?', a: 'B1-B2: BGW ніколи не пересилає BUM-трафік, отриманий з одного віддаленого сайту, на інший віддалений сайт. Деталі Senior: Коли `BETA-BGW-01` отримує BUM від `DC-ALPHA` через `fabric-external`, split-horizon дозволяє флуд лише у внутрішні NVE-піри `DC-BETA` (`fabric-internal`). Інакше `BETA-BGW-01` продублював би трафік у `DR-GAMMA`, створюючи дублікати й петлі. Уточнення: Чому `DR-GAMMA` все ж отримує цей BUM? Бо `ALPHA-BGW-01` сам надсилає пряму IR-копію на `10.230.100.1`.', difficulty: 'Senior' },
        { q: 'Чому Multi-Site Ingress Replication масштабується набагато передбачуваніше, ніж Leaf-рівневий IR у єдиній розтягнутій фабриці?', a: 'B1-B2: Leaf реплікують лише локально, а BGW реплікує один раз на віддалений *сайт*, а не на кожен віддалений *Leaf*. Деталі Senior: У 3 сайтах із 260 Leaf наскрізний Leaf IR надсилав би до 259 копій через WAN на один ARP-запит. В EVPN Multi-Site `ALPHA-BGW-01` шле лише **2** копії через DCI (на `10.200.100.1` і `10.230.100.1`), а кожен віддалений BGW розносить кадр своїм локальним деревом. У поєднанні з `suppress-arp` трафік BUM на DCI мінімальний. Уточнення: Коли досі обирають DCI multicast замість IR? Лише для десятків сайтів з інтенсивним L2 multicast, якщо WAN підтримує PIM.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування Type-3 IMET і реплікації BUM Split-Horizon у 3 сайтах EuroForge',
        objectives: ['Перевірити гібридну конфігурацію fabric-multicast + DCI-IR', 'Простежити пригнічення на BGW DF і split-horizon'],
        steps: [
          'Простежте ARP-broadcast від `ALPHA-LEAF-01` (`L2VNI 10110`) через `ALPHA-BGW-01` (DF) та `ALPHA-BGW-02` (Non-DF) до `DC-BETA` і `DR-GAMMA`.',
          'Поясніть, чому `BETA-BGW-01` ніколи не пересилає BUM-кадр від `10.100.100.1` далі на `10.230.100.1`.',
          'Порахуйте кількість unicast IR-копій від `ALPHA-BGW-01`, якщо EuroForge виросте з 3 до 8 сайтів.'
        ]
      }
    },
    {
      title: 'Obsługa BUM w Multi-Site z Ingress Replication (IR bez TRM oraz BGW Split-Horizon)',
      designBrief:
        'Przeanalizuj, jak Ingress Replication (IR) obsługuje Broadcast, Unknown Unicast i Multicast przez ISN bez PIM w underlayu, w tym listy Type-3 IMET, elekcję BGW DF i regułę VXLAN split-horizon.',
      overview:
        'Sieci operatorskie WAN, MPLS L3VPN i obwody DCI często zabraniają **PIM Multicast** w underlayu. **Multi-Site Ingress Replication (IR)** zapewnia pełne przekazywanie L2 BUM (`TENANT-ERP` `L2VNI 10110`) przez czysty **unicast** ISN. Każdy BGW poznaje VIP-y zdalnych BGW przez trasy **EVPN Type-3 (IMET)** i utrzymuje listę replikacji per VNI. Co ważne, wewnątrz `DC-ALPHA` nadal może działać **multicast w underlayu** (PIM ASM/Bidir), podczas gdy strona DCI używa **Ingress Replication** — z elekcją **Designated Forwarder (DF)** i **split-horizon**.',
      keyConcepts: [
        { term: 'Niezależne tryby BUM w fabryce i na DCI', detail: 'NX-OS rozdziela BUM lokalny od BUM na DCI: `DC-ALPHA` może utrzymywać `mcast-group 239.1.1.110` wewnątrz `AS 65100`, podczas gdy `ALPHA-BGW-01/02` stosują `multisite ingress-replication` do `DC-BETA` i `DR-GAMMA` po łączu unicast ISN.' },
        { term: 'Odkrywanie sąsiadów Type-3 IMET i Head-End Replication', detail: 'Każdy BGW rozgłasza trasę **Type-3 IMET** dla `L2VNI 10110` z PMSI = `Ingress Replication` oraz Tunnel ID = Anycast VIP (`10.100.100.1`). Po odebraniu lokalnego BUM wybrany BGW DF wysyła po jednej kopii unicast VXLAN do każdego zdalnego VIP (`10.200.100.1`, `10.230.100.1`).' },
        { term: 'Elekcja BGW DF i wstrzykiwanie pojedynczej kopii na ośrodek', detail: 'W `DC-ALPHA` tylko wybrany **Multi-Site DF** dla `VNI 10110` wysyła lokalny ruch BUM na DCI. Gdy ruch BUM przychodzi ze zdalnego ośrodka na `10.100.100.1`, ECMP dostarcza go do jednego `ALPHA-BGW`, który wstrzykuje go wyłącznie do `DC-ALPHA`.' },
        { term: 'Reguła DCI Split-Horizon', detail: 'Pakiet docierający do `ALPHA-BGW-01` od **sąsiada DCI** (`BETA-BGW-01`) może być zalewany *wyłącznie* do `DC-ALPHA` (`fabric-internal`), nigdy dalej do `DR-GAMMA` (`fabric-external`), ponieważ `BETA-BGW-01` wysłał już osobną kopię bezpośrednio do `10.230.100.1`.' }
      ],
      architectureDetails: [
        {
          title: 'Przebieg Multi-Site Ingress Replication i przekazywania Split-Horizon',
          detail: 'Schemat BUM IR ASCII:\n```\n  1) Host in DC-ALPHA sends ARP Broadcast on L2VNI 10110 (suppressed if ARP-suppression hits)\n  2) ALPHA-LEAF-01 replicates locally (Fabric Mcast/IR) -> hits ALPHA-BGW-01 (DF) & ALPHA-BGW-02 (Non-DF)\n  3) ALPHA-BGW-02 drops DCI copy (Non-DF); ALPHA-BGW-01 (DF) replicates unicast IR:\n       ---> Copy 1 to 10.200.100.1 (DC-BETA VIP)\n       ---> Copy 2 to 10.230.100.1 (DR-GAMMA VIP)\n  4) BETA-BGW-01 receives DCI BUM -> Floods ONLY inside DC-BETA (Split-Horizon blocks DCI->DCI!)\n```'
        },
        {
          title: 'Synergia tłumienia ARP (ARP Suppression) przez ISN',
          detail: 'Włączenie `suppress-arp` na Leafach w L2VNI `10110` drastycznie redukuje pasmo IR na łączach DCI: ponieważ `ALPHA-LEAF-01` zna już powiązania IP-do-MAC hostów z `DC-BETA` dzięki reoryginowanym trasom Type-2, odpowiada na ARP lokalnie bez wysyłania BUM przez WAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj `multisite ingress-replication` na `ALPHA-BGW-01`, zostawiając underlay multicast na DCI na `BETA-BGW-01` dla tego samego L2VNI (`10110`); mieszanie IR i DCI-multicast na tym samym VNI psuje dostarczanie BUM. Monitoruj też przepustowość DCI przy wyłączonym `suppress-arp`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Jeśli wadliwa aplikacja wywoła burzę BUM w `L2VNI 10110`, nałóż najpierw **storm-control** (`storm-control broadcast level 1.00`) na porty brzegowe hostów i sprawdź `suppress-arp` na Leafach, a w razie konieczności odetnij problematyczny VNI od replikacji DCI przez `no multisite ingress-replication` na BGW.'
        }
      ],
      cliTitles: [
        'Hybrydowa konfiguracja lokalnego Multicast + DCI Ingress Replication na ALPHA-BGW-01 (Simulated evidence)',
        'Weryfikacja listy sąsiadów Multi-Site IR, tras Type-3 IMET i roli DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni 10110 ingress-replication` wypisuje zdalne BGW VIP `10.200.100.1` i `10.230.100.1` w sekcji `Multi-Site IR`, `show bgp l2vpn evpn route-type 3` pokazuje wpisy IMET per ośrodek, a `dci-es-state` potwierdza jednego aktywnego DF na lokalizację.',
      comparisonTable: {
        title: 'Transport BUM w Multi-Site: Ingress Replication vs DCI Multicast Underlay',
        headers: ['Wymiar BUM', 'DCI Ingress Replication (IR)', 'DCI Underlay Multicast (PIM)'],
        rows: [
          ['Wymaganie dla underlay ISN', 'Czysty unicast IP (przyjazny dla MPLS/WAN)', 'End-to-end PIM ASM/Bidir + RP przez ISN'],
          ['Obciążenie replikacją Head-End', 'BGW DF wysyła 1 kopię na zdalne DC (2 dla 3 DC)', 'BGW wysyła 1 kopię na grupę DCI; ISN powiela'],
          ['Niezależność strony fabryki', 'Działa z lokalnym PIM lub lokalnym IR wewnątrz DC', 'Wymaga spójności PIM / split-horizon między DC a DCI'],
          ['Złożoność konfiguracji', 'Niska (`multisite ingress-replication` + Type-3 IMET)', 'Wysoka (ISN PIM, RP, `split-horizon per-site`, MSDP/Anycast RP)'],
          ['Zgodność z szyfrowaniem CloudSec', 'Wspierane (unicast IR z `dci-advertise-pip`)', 'Ograniczona / niewspierana na grupach multicast DCI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch unicast ze statycznym ARP/MAC działa, ale zapytania ARP i L2 multicast w L2VNI 10110 nie przechodzą między DC-ALPHA a DC-BETA',
          causes: [
            'Pominięto `multisite ingress-replication` pod `interface nve1 -> member vni 10110` na jednym z BGW.',
            'Trasy Type-3 IMET nie mają zgodnych RT lub zostały zablokowane przez route-map.'
          ],
          resolution: [
            'Potwierdź `multisite ingress-replication` pod `member vni 10110` na każdym BGW w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`.',
            'Sprawdź w `show nve vni 10110 ingress-replication`, czy widnieją zdalne VIP (`10.200.100.1`, `10.230.100.1`).'
          ]
        },
        {
          symptom: 'Hosty w DR-GAMMA odbierają zduplikowane pakiety broadcast z DC-ALPHA w trakcie normalnej pracy',
          causes: [
            'Zarówno `ALPHA-BGW-01`, jak i `ALPHA-BGW-02` wybrały siebie na DF przez niezgodny `site-id` lub zablokowane trasy Type-4 ES na `ISN-RS-01`.',
            'Lub zawiódł split-horizon między `fabric-internal` a `fabric-external` z powodu braku `peer-type fabric-external`.'
          ],
          resolution: [
            'Sprawdź przejście tras BGW Type-4 ES przez `ISN-RS-01/02` i identyczny `site-id 100` na obu `ALPHA-BGW`.',
            'Zweryfikuj w `show evpn multisite dci-es-state`, że `ALPHA-BGW-01` jest DF, a `ALPHA-BGW-02` non-DF dla `VNI 10110`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Czy DC-ALPHA może używać PIM multicast wewnątrz fabryki oraz unicast Ingress Replication przez ISN?', a: 'B1-B2: Tak, NX-OS rozdziela obsługę BUM wewnątrz fabryki od obsługi BUM na DCI dla każdego VNI. Szczegóły Senior: Możesz zachować `mcast-group 239.1.1.110` do wydajnego multicastu wewnątrz `DC-ALPHA`, dodając jednocześnie `multisite ingress-replication` dla DCI pod `member vni 10110`. Brama BGW DF zamienia lokalne pakiety multicast BUM w kopie unicast IR do `10.200.100.1` i `10.230.100.1` bez PIM w WAN. Pytanie uzupełniające: Który typ trasy BGP buduje listę sąsiadów DCI IR? EVPN Type-3 (IMET).', difficulty: 'Foundation' },
        { q: 'Jak ALPHA-BGW-01 i ALPHA-BGW-02 zapobiegają wysyłaniu dwóch kopii każdej ramki rozgłoszeniowej przez ISN?', a: 'B1-B2: Wybierają jednego Designated Forwardera (DF) na ośrodek dla każdego rozciągniętego VNI, aby tylko jedna brama replikowała na DCI. Szczegóły Senior: Dzięki sygnalizacji Multi-Site Type-4 ES powiązanej z `site-id 100` `ALPHA-BGW-01` i `ALPHA-BGW-02` deterministycznie wybierają DF per VNI. Obie odbierają lokalny BUM, lecz non-DF tłumi wysyłkę na DCI. Pytanie uzupełniające: Co się stanie, gdy DF (`ALPHA-BGW-01`) straci łącza DCI? `dci-tracking` wyzwoli reelekcję i `ALPHA-BGW-02` natychmiast przejmie rolę DF.', difficulty: 'Intermediate' },
        { q: 'Na czym polega reguła VXLAN split-horizon w Multi-Site i dlaczego jest kluczowa w 3-ośrodkowej topologii EuroForge?', a: 'B1-B2: Brama BGW nigdy nie przekazuje ruchu BUM odebranego z jednego zdalnego ośrodka dalej do kolejnego zdalnego ośrodka. Szczegóły Senior: Gdy `BETA-BGW-01` odbiera pakiet BUM z `DC-ALPHA` przez łącze `fabric-external`, split-horizon ogranicza zalewanie wyłącznie do wewnętrznych sąsiadów NVE `DC-BETA` (`fabric-internal`). Bez tej reguły `BETA-BGW-01` powieliłby ruch do `DR-GAMMA`, tworząc duplikaty i pętle. Pytanie uzupełniające: Dlaczego `DR-GAMMA` mimo to otrzymuje ten pakiet BUM? Bo `ALPHA-BGW-01` wysyła własną bezpośrednią kopię IR do `10.230.100.1`.', difficulty: 'Senior' },
        { q: 'Dlaczego Multi-Site Ingress Replication skaluje się znacznie lepiej niż Leaf-level IR w pojedynczej rozciągniętej fabryce?', a: 'B1-B2: Przełączniki Leaf replikują wyłącznie lokalnie, a brama BGW wysyła jedną kopię na zdalny *ośrodek*, zamiast na każdy zdalny *Leaf*. Szczegóły Senior: W 3 ośrodkach z 260 Leafami Leaf-level IR wysyłałby do 259 kopii przez WAN dla pojedynczego zapytania ARP. W EVPN Multi-Site `ALPHA-BGW-01` wysyła zaledwie **2** kopie IR przez DCI (`10.200.100.1` i `10.230.100.1`), a każdy zdalny BGW rozprowadza ramkę lokalnie. Razem z `suppress-arp` zużycie pasma DCI dla BUM jest minimalne. Pytanie uzupełniające: Kiedy nadal wybiera się DCI multicast zamiast IR? Tylko przy dziesiątkach ośrodków z dużym ruchem L2 multicast, gdy WAN w pełni wspiera PIM.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie Type-3 IMET i replikacji BUM Split-Horizon w 3 DC EuroForge',
        objectives: ['Zweryfikować hybrydową konfigurację fabric-multicast + DCI-IR', 'Prześledzić tłumienie na BGW DF i split-horizon'],
        steps: [
          'Prześledź ARP broadcast z `ALPHA-LEAF-01` (`L2VNI 10110`) przez `ALPHA-BGW-01` (DF) i `ALPHA-BGW-02` (Non-DF) do `DC-BETA` i `DR-GAMMA`.',
          'Wyjaśnij, dlaczego `BETA-BGW-01` nigdy nie przekazuje ramki BUM odebranej z `10.100.100.1` dalej do `10.230.100.1`.',
          'Policz liczbę kopii unicast IR wysyłanych przez `ALPHA-BGW-01`, jeśli EuroForge rozrośnie się z 3 do 8 ośrodków.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. ms5d2c-arch-multisite-bum-mcast
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-multisite-bum-mcast',
    {
      title: 'BUM у Multi-Site із Multicast-андерлеєм / Tenant Routed Multicast (TRM): вимоги та застереження',
      designBrief:
        'Оцініть DCI multicast-андерлей (`split-horizon per-site`) та Tenant Routed Multicast (TRM / ngMVPN) між сайтами EuroForge: топології PIM/RP, нюанси PIP та обмеження релізу NX-OS 10.4.',
      overview:
        'Коли підприємство передає інтенсивні **L2/L3 IP-multicast** потоки між ЦОД (біржові котирування, реплікація, телеметрія OT), unicast IR може витрачати зайву смугу WAN. Cisco NX-OS підтримує два механізми multicast у Multi-Site: (1) **DCI Underlay Multicast** для L2 BUM (`multisite mcast-group`) і (2) **Multi-Site Tenant Routed Multicast (TRM)** на базі `feature ngmvpn` (BGP MVPN Type-1/3/5/7) для маршрутизації L3 multicast у VRF (`TENANT-ERP` / `TENANT-OT-WMS`). Обидва висувають жорсткі вимоги до **PIM**, **RP**, **Anycast проти PIP** і **`split-horizon per-site`**.',
      keyConcepts: [
        { term: 'DCI Underlay Multicast (`mcast-group`) і `split-horizon per-site`', detail: 'При використанні PIM ASM в андерлеї ISN для L2 BUM Anycast BGW зі спільним `10.100.100.1` петляли б або ламали RPF без `split-horizon per-site` під `evpn multisite border-gateway 100`.' },
        { term: 'Tenant Routed Multicast (TRM) через Multi-Site (`feature ngmvpn`)', detail: 'TRM маршрутизує L3 multicast тенанта (`(S,G)` / `(*,G)`) через `L3VNI 50100` / `50200` за допомогою BGP `address-family ipv4 mvpn` (або `ipv6 mvpn`). На боці DCI NX-OS 10.4 підтримує TRM як із **PIM в ISN**, так і як **TRM over Ingress Replication (IR) на DCI**.' },
        { term: 'Архітектура RP (RP-Everywhere проти центрального RP)', detail: 'У Multi-Site TRM схема **RP-Everywhere** (Anycast RP + MSDP усередині кожного сайту) тримає локальні PIM-підписки в межах сайту, обмінюючись активними `(S,G)` між BGW через MVPN Type-5 (Source Active) і Type-7 (Join) без зайвого транзиту RP через WAN.' },
        { term: 'Жорсткі апаратні й програмні обмеження (NX-OS 10.4)', detail: 'У NX-OS 10.4(x) перевіряйте матрицю сумісності: **vPC BGW** має обмеження щодо IPv6 multicast андерлею; **CloudSec** не шифрує multicast-групи DCI; а в TRM VRF обовʼязковий `ip multicast multipath sg-hash next-hop-based` для ECMP на BGW.' }
      ],
      architectureDetails: [
        {
          title: 'Control Plane і Data Plane Multi-Site TRM у EuroForge',
          detail: 'ASCII-схема Multi-Site TRM:\n```\n  DC-ALPHA (site-id 100)                     ISN (Unicast IR or PIM)       DC-BETA (site-id 200)\n  [Source 10.10.110.50] -> [ALPHA-LEAF-01]                                 [BETA-LEAF-01] -> [Receiver]\n                                |  (MVPN + L3VNI 50100)                         ^\n                                v                                               |\n                           [ALPHA-BGW-01/02] ======(BGP ipv4 mvpn via ISN-RS)===> [BETA-BGW-01/02]\n                           (Local RP-Everywhere)                            (Local RP-Everywhere)\n```'
        },
        {
          title: 'TRM із Multicast-андерлеєм проти TRM із IR-андерлеєм на DCI',
          detail: 'Починаючи з NX-OS 10.2/10.3/10.4, **TRM Multi-Site з Ingress Replication на DCI** дозволяє запускати PIM ASM усередині `DC-ALPHA` і `DC-BETA` поверх чистого unicast ISN (із сигналізацією `ipv4 mvpn` через `ISN-RS-01/02`), уникаючи експлуатації PIM + MSDP у WAN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `feature ngmvpn` і `address-family ipv4 mvpn` на BGW без глобального `ip igmp snooping vxlan`, `send-community extended` на сусідах MVPN (включно з `ISN-RS-01/02`) та перевіреної досяжності RP у кожному VRF. Пропущений `ipv4 mvpn` на `ISN-RS-01/02` тихо блокує міжсайтовий `(S,G)`, хоча unicast EVPN лишається справним.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Вмикайте TRM по-VRF на тестовому VRF (`TENANT-OT-WMS`) до зміни продуктивного `TENANT-ERP`. Зробіть `checkpoint pre-trm-multisite`; у разі петель multicast або навантаження CPU приберіть `address-family ipv4 mvpn` із VRF без впливу на unicast Type-2/Type-5.'
        },
        { term: 'Детермінований відкат (Rollback)', title: 'Детермінований відкат (Rollback)', detail: 'Відкат (rollback): поверніть прив’язки TRM/мультикасту та відновіть `multisite ingress-replication` із попереднього checkpoint.' }
      ],
      cliTitles: [
        'Активація Multi-Site TRM (`ngmvpn`) і BGP MVPN Control Plane на ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка стану сусідів MVPN, маршрутів Type-5/7 і тенантного Multicast (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 mvpn summary` показує `Established` із `ISN-RS-01/02`, `show bgp ipv4 mvpn vrf TENANT-ERP` містить маршрути Type-5 SA та Type-7 Join, а `show ip mroute vrf TENANT-ERP` підтверджує RPF через `L3VNI 50100`.',
      comparisonTable: {
        title: 'Стратегії Multicast у Multi-Site на Cisco NX-OS 10.4',
        headers: ['Критерій', 'Лише L2 BUM IR (без TRM)', 'TRM поверх DCI IR', 'TRM поверх DCI PIM Multicast'],
        rows: [
          ['Маршрутизований L3 тенантний Multicast', 'Ні (лише L2-флуд у межах VLAN)', 'Так (`feature ngmvpn` + `ipv4/v6 mvpn`)', 'Так (`feature ngmvpn` + `ipv4/v6 mvpn`)'],
          ['Чи потрібен PIM в андерлеї ISN?', 'Ні (чистий unicast ISN)', 'Ні (PIM усередині сайтів; IR через ISN)', 'Так (PIM ASM/Bidir + RP через ISN)'],
          ['BGW `split-horizon per-site`', 'Забезпечується автоматично через IR', 'Потрібно за локального multicast андерлею', 'Обовʼязково під `evpn multisite border-gateway`'],
          ['Шифрування DCI CloudSec', 'Підтримується (`dci-advertise-pip`)', 'Перевірте матрицю релізу (unicast IR)', 'Не підтримується для mcast-груп DCI'],
          ['Операційна складність', 'Мінімальна', 'Помірна (MVPN AF + RP-Everywhere)', 'Висока (ISN PIM + RP + MVPN + RPF)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Локальні отримувачі в DC-ALPHA бачать multicast-потік TENANT-ERP 239.10.10.50, але отримувачі в DC-BETA не отримують нічого',
          causes: [
            '`address-family ipv4 mvpn` увімкнено на BGW `DC-ALPHA` та `DC-BETA`, але забуто на `ISN-RS-01/02` (або немає `retain route-target all` під `ipv4 mvpn`).',
            'Пропущено `ip multicast multipath sg-hash next-hop-based` чи `ip pim sparse-mode` на SVI `L3VNI 50100` (`Vlan3901`).'
          ],
          resolution: [
            'Налаштуйте `address-family ipv4 mvpn` із `retain route-target all` і `next-hop-unchanged` на `ISN-RS-01/02`.',
            'Перевірте `show bgp ipv4 mvpn vrf TENANT-ERP` на `BETA-BGW-01` на наявність Type-5 SA та `ip pim sparse-mode` на `Vlan3901`.'
          ]
        },
        {
          symptom: 'На Anycast BGW виникають дублікати multicast-пакетів або відкидання RPF при використанні PIM multicast через ISN',
          causes: [
            'Пропущено `split-horizon per-site` під `evpn multisite border-gateway 100`.',
            'Anycast VIP `10.100.100.1` створює неоднозначність RPF між `ALPHA-BGW-01` та `ALPHA-BGW-02`.'
          ],
          resolution: [
            'Увімкніть `split-horizon per-site` під `evpn multisite border-gateway` на всіх BGW.',
            'Перевірте `show ip rpf` або перейдіть на TRM-over-IR на DCI, якщо операторський PIM у WAN нестабільний.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чим відрізняється Multi-Site L2 BUM multicast-андерлей від Multi-Site Tenant Routed Multicast (TRM)?', a: 'B1-B2: L2 BUM multicast переносить лише широкомовний/L2-трафік в межах одного VLAN, тоді як TRM маршрутизує L3 IP-multicast між різними підмережами і VRF. Деталі Senior: `mcast-group` замінює IR для L2-флуду `VNI 10110`. TRM (`feature ngmvpn`) використовує BGP `ipv4/ipv6 mvpn` для побудови дерев між відправниками й отримувачами різних підмереж через `L3VNI 50100` / `50200`. Уточнення: Чи вимагає TRM у NX-OS 10.4 увімкненого PIM в ISN? Ні, TRM підтримує Ingress Replication на стороні DCI.', difficulty: 'Foundation' },
        { q: 'Чому Cisco рекомендує RP-Everywhere всередині кожного сайту для Multi-Site TRM замість єдиного центрального RP у DC-ALPHA?', a: 'B1-B2: Локальні RP у кожному ЦОД не дають multicast-сигналізації та стартовому трафіку зайвий раз ходити через WAN. Деталі Senior: За RP-Everywhere (Anycast RP у `DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) локальні підписки йдуть до місцевого RP, а активні джерела `(S,G)` передаються між сайтами через MVPN Type-5 SA лише за наявності віддалених слухачів. Уточнення: Що буде при падінні `DC-ALPHA`, якщо єдиний RP стояв там? Зламається навіть локальний multicast у `DC-BETA`.', difficulty: 'Intermediate' },
        { q: 'Яку проблему вирішує `split-horizon per-site` на Anycast Border Gateway при multicast-андерлеї DCI?', a: 'B1-B2: Воно не дає Anycast BGW одного сайту зациклювати чи дублювати multicast-пакети, отримані з DCI, назад у DCI чи сусідньому BGW. Деталі Senior: Оскільки `ALPHA-BGW-01` і `ALPHA-BGW-02` ділять `10.100.100.1` і підписані на спільну multicast-групу DCI, `split-horizon per-site` суворо обмежує вхід із `fabric-external` межами `site-id 100`. Уточнення: Яка функція NVE вимагає глобального `ip igmp snooping vxlan`? TRM.', difficulty: 'Senior' },
        { q: 'Які апаратні й режимні обмеження треба перевірити перед запуском NX-OS 10.4 Multi-Site TRM з IPv6-андерлеєм або CloudSec?', a: 'B1-B2: Окремі комбінації, як-от vPC BGW або CloudSec, не сумісні з усіма multicast-режимами андерлею. Деталі Senior: За документацією NX-OS 10.4(x), vPC BGW має обмеження на IPv6 multicast андерлей (PIMv6), а CloudSec шифрує лише unicast-тунелі на базі PIP (`dci-advertise-pip`), не підтримуючи multicast-групи DCI. Завжди звіряйте BOM із `Cisco Nexus 9000 Verified Scalability Guide`. Уточнення: Навіщо в TRM VRF прописувати `sg-hash next-hop-based`? Для балансування `(S,G)` потоків через кілька BGW по ECMP.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування RP-Everywhere і MVPN-сигналізації для Multi-Site TRM',
        objectives: ['Налаштувати `feature ngmvpn` та `ipv4 mvpn` на BGW і `ISN-RS-01`', 'Порівняти TRM-over-IR проти TRM-over-PIM'],
        steps: [
          'Запишіть секцію `address-family ipv4 mvpn` для `ISN-RS-01` (`retain route-target all` + `next-hop-unchanged`) у парі з `ALPHA-BGW-01`.',
          'Простежте, як IGMP Join у `DC-BETA` (`TENANT-ERP`) ініціює MVPN Type-7 Join у бік `DC-ALPHA`.',
          'Назвіть 3 передумови перед запуском `multisite mcast-group` через операторський ISN.'
        ]
      }
    },
    {
      title: 'BUM w Multi-Site z multicastowym underlayem / Tenant Routed Multicast (TRM): wymagania i ograniczenia',
      designBrief:
        'Oceń multicastowy underlay DCI (`split-horizon per-site`) i Tenant Routed Multicast (TRM / ngMVPN) w ośrodkach EuroForge: topologie PIM/RP, niuanse PIP oraz ograniczenia wydania NX-OS 10.4.',
      overview:
        'Gdy firma przesyła intensywne strumienie **L2/L3 IP multicast** między centrami danych (dane rynkowe, replikacje, telemetria OT), unicastowy IR na DCI może marnować pasmo WAN. Cisco NX-OS oferuje dwa mechanizmy multicastowe w Multi-Site: (1) **DCI Underlay Multicast** dla L2 BUM (`multisite mcast-group`) oraz (2) **Multi-Site Tenant Routed Multicast (TRM)** wykorzystujący `feature ngmvpn` (trasy BGP MVPN Type-1/3/5/7) do routingu L3 multicast w VRF (`TENANT-ERP` / `TENANT-OT-WMS`). Oba wymagają ścisłego spełnienia zasad **PIM**, **RP**, **Anycast vs PIP** oraz **`split-horizon per-site`**.',
      keyConcepts: [
        { term: 'DCI Underlay Multicast (`mcast-group`) i `split-horizon per-site`', detail: 'Przy PIM ASM w underlayu ISN dla L2 BUM bramy Anycast BGW dzielące `10.100.100.1` wpadłyby w pętle lub odrzucenia RPF bez `split-horizon per-site` pod `evpn multisite border-gateway 100`.' },
        { term: 'Tenant Routed Multicast (TRM) w Multi-Site (`feature ngmvpn`)', detail: 'TRM trasuje multicast L3 najemcy (`(S,G)` / `(*,G)`) przez `L3VNI 50100` / `50200` za pomocą `address-family ipv4 mvpn` (lub `ipv6 mvpn`). Od strony DCI NX-OS 10.4 obsługuje TRM zarówno z **PIM w ISN**, jak i jako **TRM over Ingress Replication (IR) na DCI**.' },
        { term: 'Architektura RP (RP-Everywhere vs centralny RP)', detail: 'W Multi-Site TRM model **RP-Everywhere** (Anycast RP + MSDP wewnątrz każdego ośrodka) utrzymuje lokalne zgłoszenia PIM na miejscu, wymieniając aktywne źródła `(S,G)` między BGW przez MVPN Type-5 (Source Active) i Type-7 (Join) bez tromboningu RP przez WAN.' },
        { term: 'Ścisłe ograniczenia sprzętowe i wydaniowe (NX-OS 10.4)', detail: 'W NX-OS 10.4(x) sprawdzaj macierz zgodności: **vPC BGW** ma wyłączenia dla multicastowego underlayu IPv6; **CloudSec** nie szyfruje grup multicast DCI; a w TRM VRF wymagane jest `ip multicast multipath sg-hash next-hop-based` dla ECMP przez BGW.' }
      ],
      architectureDetails: [
        {
          title: 'Control Plane i Data Plane Multi-Site TRM w EuroForge',
          detail: 'Schemat Multi-Site TRM ASCII:\n```\n  DC-ALPHA (site-id 100)                     ISN (Unicast IR or PIM)       DC-BETA (site-id 200)\n  [Source 10.10.110.50] -> [ALPHA-LEAF-01]                                 [BETA-LEAF-01] -> [Receiver]\n                                |  (MVPN + L3VNI 50100)                         ^\n                                v                                               |\n                           [ALPHA-BGW-01/02] ======(BGP ipv4 mvpn via ISN-RS)===> [BETA-BGW-01/02]\n                           (Local RP-Everywhere)                            (Local RP-Everywhere)\n```'
        },
        {
          title: 'TRM z multicastowym underlayem vs TRM z underlayem IR na DCI',
          detail: 'Od NX-OS 10.2/10.3/10.4 **TRM Multi-Site z Ingress Replication na DCI** pozwala utrzymać PIM ASM wewnątrz `DC-ALPHA` i `DC-BETA` nad czysto unicastowym ISN (z sygnalizacją `ipv4 mvpn` przez `ISN-RS-01/02`), eliminując złożoność PIM + MSDP w sieci WAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj `feature ngmvpn` i `address-family ipv4 mvpn` na BGW bez globalnego `ip igmp snooping vxlan`, `send-community extended` na sąsiadach MVPN (w tym `ISN-RS-01/02`) i osiągalności RP w każdym VRF. Brak `ipv4 mvpn` na `ISN-RS-01/02` cicho blokuje międzystrefowe `(S,G)`, choć unicast EVPN działa normalnie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Włączaj TRM per VRF na testowym VRF (`TENANT-OT-WMS`) przed zmianą produkcyjnego `TENANT-ERP`. Zapisz `checkpoint pre-trm-multisite`; w razie pętli multicast lub skoku CPU usuń `address-family ipv4 mvpn` spod VRF bez wpływu na trasy unicast Type-2/Type-5.'
        },
        { term: 'Deterministyczne wycofanie (Rollback)', title: 'Deterministyczne wycofanie (Rollback)', detail: 'Wycofanie (rollback): cofnij powiązania TRM/multicast i przywróć `multisite ingress-replication` z poprzedniego checkpointu.' }
      ],
      cliTitles: [
        'Włączenie Multi-Site TRM (`ngmvpn`) i BGP MVPN Control Plane na ALPHA-BGW-01 (Simulated evidence)',
        'Weryfikacja stanu sąsiadów MVPN, tras Type-5/7 i przekazywania Multicast najemcy (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 mvpn summary` wykazuje `Established` z `ISN-RS-01/02`, `show bgp ipv4 mvpn vrf TENANT-ERP` prezentuje trasy Type-5 SA i Type-7 Join, a `show ip mroute vrf TENANT-ERP` potwierdza RPF przez `L3VNI 50100`.',
      comparisonTable: {
        title: 'Strategie Multicast w Multi-Site na Cisco NX-OS 10.4',
        headers: ['Kryterium', 'Tylko L2 BUM IR (bez TRM)', 'TRM przez DCI IR', 'TRM przez DCI PIM Multicast'],
        rows: [
          ['Trasowany Multicast L3 najemcy', 'Brak (tylko zalewanie L2 w VLAN)', 'Wspierane (`feature ngmvpn` + `ipv4/v6 mvpn`)', 'Wspierane (`feature ngmvpn` + `ipv4/v6 mvpn`)'],
          ['Wymagany PIM w underlayu ISN?', 'Nie (czysty unicast ISN)', 'Nie (PIM wewnątrz DC; IR przez ISN)', 'Tak (PIM ASM/Bidir + RP przez ISN)'],
          ['BGW `split-horizon per-site`', 'Zapewniane automatycznie przez IR', 'Wymagane przy lokalnym multicast underlay', 'Obowiązkowe pod `evpn multisite border-gateway`'],
          ['Szyfrowanie DCI CloudSec', 'Wspierane (`dci-advertise-pip`)', 'Sprawdź macierz wydania (unicast IR)', 'Niewspierane na grupach multicast DCI'],
          ['Złożoność operacyjna', 'Minimalna', 'Umiarkowana (MVPN AF + RP-Everywhere)', 'Wysoka (ISN PIM + RP + MVPN + RPF)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Lokalni odbiorcy w DC-ALPHA odbierają strumień multicast TENANT-ERP 239.10.10.50, lecz odbiorcy w DC-BETA nic nie dostają',
          causes: [
            '`address-family ipv4 mvpn` aktywowano na BGW w `DC-ALPHA` i `DC-BETA`, lecz pominięto na `ISN-RS-01/02` (lub brak `retain route-target all` pod `ipv4 mvpn`).',
            'Brakuje `ip multicast multipath sg-hash next-hop-based` lub `ip pim sparse-mode` na SVI `L3VNI 50100` (`Vlan3901`).'
          ],
          resolution: [
            'Skonfiguruj `address-family ipv4 mvpn` z `retain route-target all` i `next-hop-unchanged` na `ISN-RS-01/02`.',
            'Sprawdź w `show bgp ipv4 mvpn vrf TENANT-ERP` na `BETA-BGW-01` trasy Type-5 SA oraz `ip pim sparse-mode` na `Vlan3901`.'
          ]
        },
        {
          symptom: 'Duplikaty pakietów multicast lub odrzucenia RPF na Anycast BGW przy użyciu PIM multicast przez ISN',
          causes: [
            'Pominięto `split-horizon per-site` pod `evpn multisite border-gateway 100`.',
            'Anycast VIP `10.100.100.1` powoduje niejednoznaczność RPF między `ALPHA-BGW-01` a `ALPHA-BGW-02`.'
          ],
          resolution: [
            'Włącz `split-horizon per-site` pod `evpn multisite border-gateway` na wszystkich BGW.',
            'Sprawdź ścieżki RPF (`show ip rpf`) lub przejdź na TRM-over-IR na DCI przy niestabilności PIM operatora.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Jaka jest różnica między multicastowym underlayem L2 BUM w Multi-Site a Multi-Site Tenant Routed Multicast (TRM)?', a: 'B1-B2: L2 BUM multicast przenosi tylko zalany ruch L2 w obrębie jednego VLAN-u, natomiast TRM trasuje multicast IP L3 między różnymi podsieciami i VRF. Szczegóły Senior: `mcast-group` zastępuje IR dla zalewania L2 `VNI 10110`. TRM (`feature ngmvpn`) wykorzystuje BGP `ipv4/ipv6 mvpn` do dynamicznej budowy drzew między nadawcami i odbiorcami z różnych podsieci przez `L3VNI 50100` / `50200`. Pytanie uzupełniające: Czy TRM w NX-OS 10.4 wymaga PIM w ISN? Nie, TRM obsługuje Ingress Replication po stronie DCI.', difficulty: 'Foundation' },
        { q: 'Dlaczego Cisco zaleca RP-Everywhere wewnątrz każdego ośrodka dla Multi-Site TRM zamiast jednego centralnego RP w DC-ALPHA?', a: 'B1-B2: Lokalne RP w każdym DC utrzymują ruch sygnalizacyjny multicast z dala od łącza WAN. Szczegóły Senior: Przy RP-Everywhere (Anycast RP w `DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) lokalni odbiorcy rejestrują się w lokalnym RP, a aktywne źródła `(S,G)` są ogłaszane między ośrodkami przez MVPN Type-5 SA tylko wtedy, gdy istnieją zdalni słuchacze. Pytanie uzupełniające: Co się stanie przy awarii `DC-ALPHA`, jeśli jedyny RP był w `DC-ALPHA`? Przestanie działać nawet lokalny multicast w `DC-BETA`.', difficulty: 'Intermediate' },
        { q: 'Jaki problem rozwiązuje `split-horizon per-site` na Anycast Border Gateway z multicastowym underlayem DCI?', a: 'B1-B2: Uniemożliwia Anycast BGW z tego samego ośrodka zapętlenie lub zduplikowanie pakietów multicast odebranych z DCI z powrotem do DCI lub sąsiedniego BGW. Szczegóły Senior: Ponieważ `ALPHA-BGW-01` i `ALPHA-BGW-02` współdzielą `10.100.100.1` i tę samą grupę multicast DCI, `split-horizon per-site` zamyka ruch z `fabric-external` wyłącznie w obrębie `site-id 100`. Pytanie uzupełniające: Która funkcja NVE wymaga globalnie `ip igmp snooping vxlan`? TRM.', difficulty: 'Senior' },
        { q: 'Jakie ograniczenia sprzętowe i trybów musisz zweryfikować przed wdrożeniem NX-OS 10.4 Multi-Site TRM z underlayem IPv6 lub CloudSec?', a: 'B1-B2: Niektóre kombinacje, jak vPC BGW czy CloudSec, nie obsługują wszystkich trybów multicastowego underlayu. Szczegóły Senior: Zgodnie z dokumentacją NX-OS 10.4(x) vPC BGW ma ograniczenia dla multicastowego underlayu IPv6 (PIMv6), a CloudSec szyfruje wyłącznie tunele unicast oparte na PIP (`dci-advertise-pip`), nie obsługując grup multicast DCI. Zawsze sprawdzaj BOM względem `Cisco Nexus 9000 Verified Scalability Guide`. Pytanie uzupełniające: Po co w TRM VRF konfiguruje się `sg-hash next-hop-based`? Aby rozkładać strumienie `(S,G)` przez wiele BGW w ECMP.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie RP-Everywhere i sygnalizacji MVPN dla Multi-Site TRM',
        objectives: ['Skonfigurować `feature ngmvpn` i `ipv4 mvpn` na BGW oraz `ISN-RS-01`', 'Porównać TRM-over-IR vs TRM-over-PIM'],
        steps: [
          'Zapisz blok `address-family ipv4 mvpn` dla `ISN-RS-01` (`retain route-target all` + `next-hop-unchanged`) obok `ALPHA-BGW-01`.',
          'Prześledź, jak IGMP Join w `DC-BETA` (`TENANT-ERP`) wyzwala MVPN Type-7 Join w stronę `DC-ALPHA`.',
          'Wymień 3 warunki wstępne przed włączeniem `multisite mcast-group` przez operatorski ISN.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. ms5d2c-arch-redundancy-scalability
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-redundancy-scalability',
    {
      title: 'Резервування BGW Multi-Site, платформні ліміти масштабу (Anycast проти vPC BGW) та обмеження релізів',
      designBrief:
        'Порівняйте Anycast BGW (2–6 незалежних BGW на сайт) із парами vPC BGW за сумісністю ASIC, підтримкою CloudSec/TRM, лімітами таблиць (MAC, VNI, VIP/PIP, NVE peer) та обмеженнями NX-OS 10.3/10.4.',
      overview:
        'Резервування Border Gateway в EVPN Multi-Site має дві моделі: **Anycast BGW** та **vPC BGW**. **Anycast BGW** розгортає від 2 до 6 незалежних Nexus 9000 (`ALPHA-BGW-01/02`) без vPC peer-link, ділячи `loopback100` (`10.100.100.1`) для горизонтального ECMP. **vPC BGW** обʼєднує рівно два комутатори в домен vPC — зручно, якщо файрволи чи сервери підключаються прямо до BGW — але накладає vPC peer-link, ліміт у 2 вузли та жорсткіші обмеження функцій у NX-OS 10.3/10.4.',
      keyConcepts: [
        { term: 'Anycast BGW (2–6 BGW, без vPC Peer-Link)', detail: 'Anycast BGW працюють як незалежні L3-вузли зі спільним `site-id` та `10.100.100.1`. Відсутність vPC peer-link дозволяє масштабуватися горизонтально до **6 BGW на сайт** (залежно від релізу) та оновлювати вузли по одному без ризику split-brain.' },
        { term: 'vPC BGW (пара з 2 вузлів для прямого підключення edge-пристроїв)', detail: 'vPC BGW поєднує vPC із Multi-Site, коли файрволи або старі комутатори підключаються по vPC безпосередньо до BGW. Вимагає vPC peer-link, peer-keepalive, VIP і vPC secondary IP та **обмежує сайт 2 вузлами**.' },
        { term: 'Вимоги до ASIC і платформ у NX-OS 10.3/10.4', detail: 'Multi-Site потребує Cloud Scale ASIC: Nexus 9300-EX (обмежено), **9300-FX/FX2/FX3**, **9300-GX/GX2**, **9332D-H2R / 9364C-H1**, Nexus 9500 з картами -EX/-FX/-GX та Nexus 9800 (із релізною підтримкою 10.4).' },
        { term: 'Багатовимірні ліміти масштабу (NVE Peers, VNI, Host MAC/IP)', detail: 'BGW тримають **обʼєднання** локальних маршрутів і всіх розтягнутих віддалених маршрутів. Апаратні таблиці TCAM/LPM/MAC на BGW повинні вміщувати всі розтягнуті Type-2 MAC, Type-5 префікси, L2VNI та списки IR згідно з **Verified Scalability Guide (10.4(x))**.' }
      ],
      architectureDetails: [
        {
          title: 'Структурне та аварійне порівняння: Anycast BGW проти vPC BGW',
          detail: 'ASCII-моделі резервування:\n```\n  Model 1: Anycast BGW (EuroForge Standard)         Model 2: vPC BGW (Direct Dual-Homed Edge)\n  [ALPHA-BGW-01]    [ALPHA-BGW-02] ... [BGW-06]     [BGW-01] === vPC Peer-Link === [BGW-02]\n   (No peer-link! Pure L3 ECMP via 10.100.100.1)       |  (Supports direct vPC FW/Host)  |\n   Supports 2..6 BGWs, CloudSec, IPv6 Mcast            +-----[Firewall / Legacy L2]-----+\n                                                       (Max 2 BGWs; vPC restrictions apply)\n```'
        },
        {
          title: 'Чому EuroForge використовує Anycast BGW (а не vPC BGW)',
          detail: 'EuroForge підключає всі сервери, СЗД і файрволи на виділені Service/Compute Leaf, лишаючи `ALPHA-BGW-01/02`, `BETA-BGW-01/02` і `GAMMA-BGW-01/02` чистими Anycast BGW. Це виключає ризик vPC peer-link на межі DCI, відкриває шлях до 4–6 BGW та зберігає повну підтримку CloudSec і IPv6 multicast андерлею в NX-OS 10.4.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте Anycast BGW і vPC BGW в одному `site-id` та не запускайте Nexus 9300-EX/FX на великому масштабі без перевірки **багатовимірних** лімітів NX-OS 10.4(x) (одночасне поєднання VXLAN + Multi-Site + TRM + CloudSec). Переповнення TCAM або таблиць реплікації викликає тихі відмови інсталяції маршрутів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед оновленням NX-OS або розширенням кількості BGW (`2 -> 4`) плавно дренуйте один BGW через `bgp graceful-shutdown` або вимкнення його `dci-tracking` інтерфейсів, щоб `loopback100` знявся й 100% трафіку перейшли на живих партнерів до початку робіт. Зберігайте `checkpoint` конфігурації та резервний образ NX-OS.'
        }
      ],
      cliTitles: [
        'Аудит завантаженості апаратних таблиць TCAM/NVE та масштабу BGW на ALPHA-BGW-01 (Simulated evidence)',
        'Плавне виведення ALPHA-BGW-01 на обслуговування через вимкнення DCI-Tracking (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni summary` та `show hardware access-list resource utilization` підтверджують запас ресурсів BGW у межах профілю NX-OS 10.4(x), а вимкнення портів `dci-tracking` чисто переводить трафік `ALPHA-BGW-01` на `ALPHA-BGW-02`.',
      comparisonTable: {
        title: 'Порівняння Anycast BGW проти vPC BGW (Cisco NX-OS 10.4(x))',
        headers: ['Інженерний параметр', 'Anycast BGW (Рекомендовано)', 'vPC BGW'],
        rows: [
          ['Максимум BGW на сайт', 'До 6 BGW на сайт (горизонтальне масштабування)', 'Суворо 2 BGW (1 пара vPC)'],
          ['Чи потрібен vPC Peer-Link?', 'Ні (чистий L3 / підключення до Spine)', 'Так (vPC peer-link + peer-keepalive)'],
          ['Прямі vPC-сервери/FW на BGW', 'Ні (використовуйте виділені Service Leaf)', 'Так (підтримує vPC порти)'],
          ['Підтримка IPv6 Multicast андерлею', 'Підтримується на сумісних платформах 10.4', 'Обмежено / не підтримується на vPC BGW'],
          ['Підтримка шифрування CloudSec', 'Підтримується (`dci-advertise-pip`)', 'Вимагає перевірки застережень PIP/vPC за релізом'],
          ['Поведінка при обслуговуванні', 'Чистий ECMP-дрен одного BGW через `dci-tracking`', 'Залежність від стану vPC peer-link і Type-1']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Доданий 3-й BGW (ALPHA-BGW-03) не інсталює розтягнуті L2VNI або викликає помилки неузгодженості vPC',
          causes: [
            'Сайт спочатку побудовано як пару **vPC BGW** (`feature vpc`), яка не масштабується понад 2 BGW.',
            'Або `ALPHA-BGW-03` має несумісний старий ASIC чи інший `system routing template`.'
          ],
          resolution: [
            'Перевірте `show vpc` проти Anycast BGW; перед додаванням BGW-03..06 перенесіть підключених хостів на Leaf і перейдіть на чистий Anycast BGW.',
            'Звірте модель шасі та `show system routing mode` із вимогами NX-OS 10.4(x).'
          ]
        },
        {
          symptom: 'BGW перестає інсталювати віддалені маршрути Type-2/Type-5 при масштабі понад 50 000 розтягнутих хостів',
          causes: [
            'Надмірне розтягування некритичних L2VNI переповнило апаратні таблиці MAC/ARP/Type-2 за багатовимірні ліміти Verified Scalability.',
            'BGW поєднують роль Leaf із серверами замість роботи виділеним Border Gateway.'
          ],
          resolution: [
            'Приберіть серверні порти з BGW і переведіть тенантів без потреби в L2 на модель L3-only (`TENANT-OT-WMS`).',
            'Звірте `show mac address-table count` і `show ip route summary vrf all` із таблицями масштабування Cisco 10.4.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Яка максимальна кількість Border Gateway на сайт підтримується в Anycast BGW проти vPC BGW і чому?', a: 'B1-B2: Anycast BGW масштабується від 2 до 6 шлюзів на сайт, тоді як vPC BGW обмежений 2 комутаторами. Деталі Senior: Anycast BGW не мають vPC peer-link або синхронізації парного стану, тож кожен BGW незалежно анонсує `10.100.100.1/32` в ECMP. Натомість vPC BGW привʼязаний до двовузлового домену vPC. Уточнення: Коли vPC BGW досі виправданий? У компактних фабриках, де файрволи чи сервери повинні мати vPC-підключення прямо в BGW.', difficulty: 'Foundation' },
        { q: 'Чому Border Gateway Nexus 9000 відчувають вищий тиск на апаратні таблиці, ніж звичайні Leaf?', a: 'B1-B2: Leaf зберігають маршрути лише для своїх стійкових VLAN/VRF, тоді як BGW зберігають усі розтягнуті VNI та VRF усіх сайтів. Деталі Senior: Кожен розтягнутий `L2VNI 10110`, `L3VNI 50100/50200` і кожен віддалений хост/префікс мусять одночасно бути в апаратних таблицях BGW. Розміщення серверів на BGW додатково зʼїдає TCAM/MAC. Уточнення: Який документ містить точні одномірні та багатовимірні ліміти BGW? Cisco Nexus 9000 Verified Scalability Guide (10.4(x)).', difficulty: 'Intermediate' },
        { q: 'Як `delay-restore time` захищає розтягнутий трафік під час перезавантаження BGW або відновлення лінку?', a: 'B1-B2: Він затримує активацію Anycast VIP, доки BGW не отримає всі внутрішні маршрути від Spine. Деталі Senior: Після завантаження `ALPHA-BGW-01` фізичні порти та IGP піднімаються на секунди раніше, ніж iBGP EVPN завантажить десятки тисяч маршрутів `TENANT-ERP`. Без `delay-restore` `ALPHA-BGW-01` притягував би трафік на `10.100.100.1` у чорну діру. Уточнення: Чи впливає `delay-restore` на локальний трафік Spine-Leaf? Ні, лише на участь у Multi-Site.', difficulty: 'Senior' },
        { q: 'Які обмеження платформ і функцій NX-OS 10.4(x) слід перевірити перед вибором vPC BGW для наявного ЦОД?', a: 'B1-B2: vPC BGW обмежує масштаб 2 вузлами й має винятки функцій, зокрема щодо IPv6 multicast андерлею та правил vPC/PIP. Деталі Senior: Окрім ліміту у 2 комутатори, vPC BGW вимагає швидкісного vPC peer-link, уважного проєктування `orphan-port` / L3-over-vPC і не підтримує IPv6 multicast андерлей згідно з документацією 10.4(x). Також CloudSec та TRM вимагають перевірки `dci-advertise-pip` і vPC secondary IP. За можливості виносьте файрволи на Service Leaf. Уточнення: Чи може `DC-ALPHA` використовувати Anycast BGW, а `DR-GAMMA` — vPC BGW? Так, бо сайти автономні.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір між Anycast і vPC BGW та процедура плавного дренажу',
        objectives: ['Обрати режим BGW для сайтів EuroForge з урахуванням лімітів', 'Скласти детерміновану процедуру обслуговування BGW'],
        steps: [
          'Обґрунтуйте вибір Anycast BGW для `DC-ALPHA`, `DC-BETA` та `DR-GAMMA` замість vPC BGW (масштаб до 4 BGW, CloudSec, без peer-link).',
          'Запишіть точну послідовність команд pre-check, drain, upgrade і post-check для патчингу `ALPHA-BGW-01`, поки `ALPHA-BGW-02` тримає трафік `TENANT-ERP`.',
          'Поясніть, як `delay-restore time 300` захищає потік при поверненні `ALPHA-BGW-01` у стрій.'
        ]
      }
    },
    {
      title: 'Redundancja BGW Multi-Site, limity skali platform (Anycast vs vPC BGW) i ograniczenia wydań',
      designBrief:
        'Porównaj Anycast BGW (2–6 niezależnych BGW na DC) z parami vPC BGW pod kątem kwalifikowalności ASIC, wsparcia CloudSec/TRM, limitów tablic (MAC, VNI, VIP/PIP, NVE peers) oraz ograniczeń NX-OS 10.3/10.4.',
      overview:
        'Redundancja Border Gateway w EVPN Multi-Site występuje w dwóch modelach: **Anycast BGW** i **vPC BGW**. **Anycast BGW** wykorzystuje od 2 do 6 niezależnych przełączników Nexus 9000 (`ALPHA-BGW-01/02`) bez vPC peer-linku, dzielących `loopback100` (`10.100.100.1`) dla poziomego ECMP. **vPC BGW** łączy dokładnie dwa przełączniki w domenę vPC — przydatne, gdy zapory lub starsze urządzenia podpinają się bezpośrednio do BGW — kosztem peer-linku, limitu 2 węzłów i ostrzejszych ograniczeń w NX-OS 10.3/10.4.',
      keyConcepts: [
        { term: 'Anycast BGW (2–6 BGW, brak vPC Peer-Linku)', detail: 'Anycast BGW działają jako niezależne węzły L3 współdzielące `site-id` i `10.100.100.1`. Brak peer-linku pozwala skalować ośrodek poziomo od 2 do **6 BGW na DC** (zależnie od wydania) oraz aktualizować węzły pojedynczo bez ryzyka split-brain.' },
        { term: 'vPC BGW (para 2-węzłowa dla urządzeń podpiętych bezpośrednio)', detail: 'vPC BGW łączy redundancję vPC z Multi-Site, gdy zapory ogniowe lub starsze przełączniki muszą łączyć się po vPC wprost do BGW. Wymaga peer-linku, peer-keepalive, VIP oraz vPC secondary IP i **zamyka ośrodek w 2 węzłach**.' },
        { term: 'Wymagania ASIC i platform w NX-OS 10.3/10.4', detail: 'VXLAN EVPN Multi-Site wymaga układów Cloud Scale: Nexus 9300-EX (z ograniczeniami), **9300-FX/FX2/FX3**, **9300-GX/GX2**, **9332D-H2R / 9364C-H1**, Nexus 9500 z kartami -EX/-FX/-GX oraz Nexus 9800 (z odpowiednim wsparciem 10.4).' },
        { term: 'Wielowymiarowe limity skali (NVE Peers, VNI, Host MAC/IP)', detail: 'Bramy BGW przechowują **sumę** tras lokalnych i rozciągniętych tras zdalnych. Sprzętowe tablice TCAM/LPM/MAC na BGW muszą pomieścić wszystkie rozciągnięte MAC Type-2, prefiksy Type-5, L2VNI i listy IR zgodnie z **Verified Scalability Guide (10.4(x))**.' }
      ],
      architectureDetails: [
        {
          title: 'Porównanie strukturalne i awaryjne: Anycast BGW vs vPC BGW',
          detail: 'Modele redundancji ASCII:\n```\n  Model 1: Anycast BGW (EuroForge Standard)         Model 2: vPC BGW (Direct Dual-Homed Edge)\n  [ALPHA-BGW-01]    [ALPHA-BGW-02] ... [BGW-06]     [BGW-01] === vPC Peer-Link === [BGW-02]\n   (No peer-link! Pure L3 ECMP via 10.100.100.1)       |  (Supports direct vPC FW/Host)  |\n   Supports 2..6 BGWs, CloudSec, IPv6 Mcast            +-----[Firewall / Legacy L2]-----+\n                                                       (Max 2 BGWs; vPC restrictions apply)\n```'
        },
        {
          title: 'Dlaczego EuroForge wybrało Anycast BGW (zamiast vPC BGW)',
          detail: 'EuroForge terminuje wszystkie serwery, macierze i zapory na dedykowanych Service/Compute Leafach, pozostawiając `ALPHA-BGW-01/02`, `BETA-BGW-01/02` i `GAMMA-BGW-01/02` jako czyste Anycast BGW. Eliminuje to ryzyko vPC peer-linku na granicy DCI, otwiera drogę do 4–6 BGW i zachowuje pełne wsparcie CloudSec oraz multicastowego underlayu IPv6 w NX-OS 10.4.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj Anycast BGW i vPC BGW w obrębie tego samego `site-id` ani nie wdrażaj Nexus 9300-EX/FX na dużą skalę bez sprawdzenia **wielowymiarowych** limitów NX-OS 10.4(x) (łączących VXLAN + Multi-Site + TRM + CloudSec). Przekroczenie limitów TCAM lub replikacji wywołuje ciche błędy instalacji tras.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed aktualizacją NX-OS lub zwiększeniem liczby BGW (`2 -> 4`) płynnie opróżnij jeden BGW poprzez `bgp graceful-shutdown` lub wyłączenie jego portów `dci-tracking`, aby `loopback100` wycofało się i 100% ruchu przeszło na zdrowych sąsiadów. Zachowaj `checkpoint` konfiguracji i zapasowy obraz NX-OS.'
        }
      ],
      cliTitles: [
        'Audyt obciążenia sprzętowych tablic TCAM/NVE i skali BGW na ALPHA-BGW-01 (Simulated evidence)',
        'Płynne opróżnienie serwisowe ALPHA-BGW-01 przez wyłączenie DCI-Tracking (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni summary` i `show hardware access-list resource utilization` potwierdzają bezpieczny zapas zasobów BGW w granicach profilu NX-OS 10.4(x), a wyłączenie portów `dci-tracking` płynnie przełącza ruch `ALPHA-BGW-01` na `ALPHA-BGW-02`.',
      comparisonTable: {
        title: 'Porównanie Anycast BGW vs vPC BGW (Cisco NX-OS 10.4(x))',
        headers: ['Parametr inżynierski', 'Anycast BGW (Zalecany)', 'vPC BGW'],
        rows: [
          ['Maksymalna liczba BGW na DC', 'Do 6 BGW na ośrodek (skalowanie poziome)', 'Ściśle 2 BGW (1 para vPC)'],
          ['Wymagany vPC Peer-Link?', 'Nie (czyste L3 / połączenie do Spine)', 'Tak (vPC peer-link + peer-keepalive)'],
          ['Bezpośrednie porty vPC na BGW', 'Nie (użyj dedykowanych Service Leafów)', 'Tak (obsługuje porty vPC)'],
          ['Wsparcie IPv6 Multicast Underlay', 'Wspierane na zgodnych platformach 10.4', 'Ograniczone / niewspierane na vPC BGW'],
          ['Wsparcie szyfrowania CloudSec', 'Wspierane (`dci-advertise-pip`)', 'Wymaga weryfikacji ograniczeń PIP/vPC per wydanie'],
          ['Zachowanie podczas serwisu', 'Czyste opróżnienie ECMP per BGW przez `dci-tracking`', 'Zależność od stanu vPC peer-link i Type-1']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo dodany 3. BGW (ALPHA-BGW-03) nie instaluje rozciągniętych L2VNI lub zgłasza błędy niespójności vPC',
          causes: [
            'Ośrodek zbudowano pierwotnie jako parę **vPC BGW** (`feature vpc`), która nie skaluje się powyżej 2 BGW.',
            'Lub `ALPHA-BGW-03` ma starszy nieobsługiwany ASIC albo inny `system routing template`.'
          ],
          resolution: [
            'Sprawdź `show vpc` vs Anycast BGW; przed dodaniem BGW-03..06 przenieś hosty na Leafy i przejdź na czysty Anycast BGW.',
            'Zweryfikuj model platformy i `show system routing mode` z wymaganiami NX-OS 10.4(x).'
          ]
        },
        {
          symptom: 'BGW przestaje instalować zdalne trasy Type-2/Type-5 po przekroczeniu 50 000 rozciągniętych hostów',
          causes: [
            'Nadmierne rozciąganie zbędnych L2VNI przepełniło sprzętowe tablice MAC/ARP/Type-2 powyżej wielowymiarowych limitów Verified Scalability.',
            'BGW łączą rolę Leaf z serwerami zamiast pracować jako dedykowane Border Gateway.'
          ],
          resolution: [
            'Usuń porty serwerowe z BGW i przenieś najemców bez wymogu L2 na model L3-only (`TENANT-OT-WMS`).',
            'Audytuj `show mac address-table count` i `show ip route summary vrf all` względem tabel skali Cisco 10.4.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Jaka jest maksymalna liczba bram Border Gateway na ośrodek w Anycast BGW vs vPC BGW i dlaczego?', a: 'B1-B2: Anycast BGW skaluje się od 2 do 6 bram na ośrodek, natomiast vPC BGW jest ograniczony do 2 przełączników. Szczegóły Senior: Anycast BGW nie mają vPC peer-linku ani synchronizacji stanu pary, więc każdy BGW niezależnie rozgłasza `10.100.100.1/32` do ECMP. vPC BGW jest z natury związany z dwuwęzłową domeną vPC. Pytanie uzupełniające: Kiedy vPC BGW nadal ma uzasadnienie? W małych fabrykach, gdzie zapory lub serwery muszą łączyć się po vPC bezpośrednio do samych BGW.', difficulty: 'Foundation' },
        { q: 'Dlaczego bramy Border Gateway Nexus 9000 podlegają silniejszej presji na tablice sprzętowe niż zwykłe Leafy?', a: 'B1-B2: Leafy przechowują trasy tylko dla swoich szafowych VLAN/VRF, podczas gdy BGW muszą pomieścić wszystkie rozciągnięte VNI i VRF ze wszystkich DC. Szczegóły Senior: Każdy rozciągnięty `L2VNI 10110`, `L3VNI 50100/50200` i każdy zdalny host/prefiks muszą jednocześnie mieścić się w tablicach sprzętowych BGW. Umieszczanie serwerów na BGW dodatkowo zużywa TCAM/MAC. Pytanie uzupełniające: Który dokument podaje dokładne jednowymiarowe i wielowymiarowe limity BGW? Cisco Nexus 9000 Verified Scalability Guide (10.4(x)).', difficulty: 'Intermediate' },
        { q: 'W jaki sposób `delay-restore time` chroni rozciągnięty ruch podczas restartu BGW lub powrotu łącza?', a: 'B1-B2: Wstrzymuje aktywację Anycast VIP, dopóki odtwarzany BGW nie pobierze wszystkich tras wewnętrznych ze Spine. Szczegóły Senior: Po starcie `ALPHA-BGW-01` porty fizyczne i IGP wstają sekundy wcześniej, zanim iBGP EVPN pobierze dziesiątki tysięcy tras `TENANT-ERP`. Bez `delay-restore` `ALPHA-BGW-01` przyciągałby ruch na `10.100.100.1` w czarną dziurę. Pytanie uzupełniające: Czy `delay-restore` wpływa na lokalny ruch Spine-Leaf? Nie, dotyczy wyłącznie udziału w Multi-Site.', difficulty: 'Senior' },
        { q: 'Jakie ograniczenia platform i funkcji NX-OS 10.4(x) musisz sprawdzić przed wyborem vPC BGW dla istniejącego DC?', a: 'B1-B2: vPC BGW ogranicza skalę do 2 węzłów i niesie wyłączenia funkcji, m.in. w zakresie multicastowego underlayu IPv6 oraz reguł vPC/PIP. Szczegóły Senior: Poza limitem 2 przełączników vPC BGW wymaga szybkiego peer-linku, ostrożnego projektu `orphan-port` / L3-over-vPC i nie wspiera multicastowego underlayu IPv6 wg dokumentacji 10.4(x). Także CloudSec i TRM wymagają weryfikacji `dci-advertise-pip` i vPC secondary IP. Gdy to możliwe, umieszczaj zapory na Service Leafach. Pytanie uzupełniające: Czy `DC-ALPHA` może używać Anycast BGW, a `DR-GAMMA` vPC BGW? Tak, ponieważ ośrodki są autonomiczne.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór Anycast vs vPC BGW i procedura płynnego opróżnienia',
        objectives: ['Wybrać tryb BGW dla ośrodków EuroForge z uwzględnieniem limitów', 'Opracować deterministyczną procedurę serwisową BGW'],
        steps: [
          'Uzasadnij wybór Anycast BGW dla `DC-ALPHA`, `DC-BETA` i `DR-GAMMA` zamiast vPC BGW (skala do 4 BGW, CloudSec, brak peer-linku).',
          'Zapisz dokładną kolejność poleceń pre-check, drain, upgrade i post-check przy aktualizacji `ALPHA-BGW-01`, gdy `ALPHA-BGW-02` obsługuje ruch `TENANT-ERP`.',
          'Wyjaśnij, jak `delay-restore time 300` chroni przepływy przy powrocie `ALPHA-BGW-01`.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. ms5d2c-arch-supported-deployment-models
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-arch-supported-deployment-models',
    {
      title: 'Підтримувані топології EVPN Multi-Site у NX-OS 10.3/10.4 (Back-to-Back, Dedicated ISN, Dual-Homed Sites)',
      designBrief:
        'Зіставте офіційно підтримувані фізичні та логічні топології NX-OS 10.3/10.4 EVPN Multi-Site — Back-to-Back BGW, Dedicated ISN Core, Dual-Homed BGW-to-ISN — і виділіть непідтримувані антипатерни.',
      overview:
        'Навіть із синтаксично коректним BGP EVPN непідтримуване фізичне розміщення ламає `fabric-tracking`, `dci-tracking` або рециркуляцію VXLAN. Cisco NX-OS 10.3/10.4 чітко визначає **підтримувані топології Multi-Site**: (1) **Back-to-Back Direct BGW** (два сайти напряму по темній оптиці без ISN), (2) **Dedicated L3 ISN Core** (3+ сайти як EuroForge `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` через ISN PE та `ISN-RS-01/02`) і (3) **Dual-Homed BGW-to-ISN** із резервованими аплінками до Spine та ISN. Транзит крізь проміжні BGW або розміщення BGW на непідтримуваних Spine заборонені.',
      keyConcepts: [
        { term: 'Модель 1: Back-to-Back BGW (2 сайти на темній оптиці)', detail: 'Застосовується лише для `DC-ALPHA` та `DC-BETA` напряму через темну оптику без проміжних L3-маршрутизаторів. `ALPHA-BGW-01/02` зʼєднуються P2P `/31` з `BETA-BGW-01/02` через прямий eBGP underlay та eBGP EVPN `fabric-external` без `ISN-RS-01/02`.' },
        { term: 'Модель 2: Dedicated ISN + Route Server (3+ сайти — EuroForge)', detail: 'Із додаванням `DR-GAMMA` або операторського WAN/MPLS L3VPN шлюзи BGW працюють через L3 ISN (`ISN-PE-01/02`) та `ISN-RS-01/02` (`AS 65099`). Масштабується на будь-яку кількість сайтів і різнорідні WAN.' },
        { term: 'Модель 3: Dual-Homed розміщення BGW (Border Leaf)', detail: 'У фабриці Clos кожен BGW стоїть на крайовому рівні: двома лінками до власних Spine (`fabric-tracking`) і двома лінками до `ISN-PE-01/02` (`dci-tracking`). Кожен BGW підключається лише до Spine **свого** сайту.' },
        { term: 'Непідтримувані топології та антипатерни', detail: 'Уникайте: (а) **ланцюгового транзиту**, коли `DR-GAMMA` іде до `DC-BETA` через BGW `DC-ALPHA`, (б) **BGW на Spine** без підтримки рециркуляції/BGW, і (в) **прямого кабелю від `ALPHA-BGW` до `BETA-SPINE`**, що руйнує автономність.' }
      ],
      architectureDetails: [
        {
          title: 'Схема підтримуваних топологій NX-OS 10.3/10.4',
          detail: 'ASCII-схема підтримуваних топологій:\n```\n  1) Back-to-Back (2 Sites, No ISN)        2) Dedicated ISN + Route Servers (EuroForge 3-Site)\n  [ALPHA-SPINE-01/02]  [BETA-SPINE-01/02]  [ALPHA-SPINE]     [BETA-SPINE]     [GAMMA-SPINE]\n       |       |            |       |            |                 |                |\n  [ALPHA-BGW-01/02]====[BETA-BGW-01/02]    [ALPHA-BGW-01/02] [BETA-BGW-01/02] [GAMMA-BGW-01/02]\n    (Direct /31 P2P + eBGP EVPN)                 \\                 |                /\n                                                  +=======[ISN Core + ISN-RS-01/02]======+\n```'
        },
        {
          title: 'Чому ланцюговий транзит крізь BGW не підтримується',
          detail: 'BGW застосовують split-horizon між інтерфейсами `fabric-external` (пересилання `DCI-to-DCI` заборонене). Отже, кожен сайт у розтягнутому VNI/VRF мусить мати пряму IP-досяжність по ISN до всіх інших VIP (`10.100.100.1` <-> `10.200.100.1` <-> `10.230.100.1`), без транзиту через BGW іншого сайту.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не підключайте DCI-аплінк `ALPHA-BGW-01` назад у `ALPHA-SPINE-01` без дотримання чіткої ізоляції та спеціальних правил NX-OS; змішування `fabric-tracking` і `dci-tracking` на спільних фізичних портах провокує каскадне вимкнення VIP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'При переході з 2-сайтового Back-to-Back на 3-сайтовий Dedicated ISN підніміть `ISN-PE` / `ISN-RS-01/02` паралельно на вільних DCI-портах, перемикайте BGW по одному (`BGW-02`, потім `BGW-01`), тримаючи прямі P2P-лінки в резерві до повної перевірки збіжності через ISN.'
        }
      ],
      cliTitles: [
        'Валідація двохопорних лінків до Spine та ISN на ALPHA-BGW-01 (Simulated evidence)',
        'Адаптація BGP-сусідів від Back-to-Back до Dedicated ISN на ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` показує два `Up`-лінки до `ALPHA-SPINE-01/02`, `dci-links` показує два `Up`-лінки до `ISN-PE-01/02`, а `show ip route` підтверджує прямі шляхи в ISN до `DC-BETA` (`10.200.100.1/32`) та `DR-GAMMA` (`10.230.100.1/32`).',
      comparisonTable: {
        title: 'Підтримувані топології розгортання EVPN Multi-Site у NX-OS 10.3/10.4',
        headers: ['Модель топології', 'Кількість сайтів', 'Інфраструктура ISN', 'Схема пірингу EVPN', 'Придатність для EuroForge'],
        rows: [
          ['Back-to-Back Direct BGW', 'Лише 2 сайти', 'Немає (пряма темна оптика P2P)', 'Прямий eBGP BGW-to-BGW', 'Лише проміжний етап для 2 сайтів'],
          ['Dedicated ISN + прямий eBGP', '2–4 сайти', 'L3 ISN / MPLS WAN маршрутизатори', 'Full-mesh BGW eBGP (`fabric-external`)', 'Помірна; вимагає правок усіх BGW при рості'],
          ['Dedicated ISN + Route Server', '3+ сайти (масштабування)', 'L3 ISN + `ISN-RS-01/02`', 'Hub-spoke eBGP до RS (`next-hop-unchanged`)', 'Цільова архітектура EuroForge (`DC-ALPHA`/`BETA`/`GAMMA`)'],
          ['BGW-on-Spine / транзит через BGW', 'Непідтримуваний антипатерн', 'Ланцюг BGW', 'Непрямий транзит / спільні лінки', 'Заборонено (порушує split-horizon і масштаб)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'DR-GAMMA бачить DC-ALPHA, а DC-ALPHA бачить DC-BETA, проте DR-GAMMA не досягає DC-BETA за відсутності прямого маршруту GAMMA-BETA в ISN',
          causes: [
            'Топологію помилково зʼєднали ланцюгом (`DR-GAMMA -> DC-ALPHA -> DC-BETA`), розраховуючи, що `ALPHA-BGW-01` буде транзитом DCI-to-DCI.',
            'Split-horizon Multi-Site блокує пересилання між інтерфейсами `fabric-external`.'
          ],
          resolution: [
            'Забезпечте в андерлеї ISN пряму повну звʼязність IP між `10.100.100.1`, `10.200.100.1` і `10.230.100.1`.',
            'Не використовуйте проміжні BGW для VXLAN-транзиту; зʼєднуйте всі сайти через маршрутизований ISN.'
          ]
        },
        {
          symptom: 'Вимкнення одного лінку ISN на ALPHA-BGW-01 спричиняє хибну ізоляцію `dci-tracking`, хоча другий лінк ISN працює',
          causes: [
            'Тільки один DCI-лінк мав `evpn multisite dci-tracking`, або другий не додали до групи відстеження.',
            'Або `ALPHA-BGW-01` підключався лише до одного маршрутизатора ISN PE, який перезавантажився.'
          ],
          resolution: [
            'Підключайте кожен BGW до пари резервованих `ISN-PE-01` та `ISN-PE-02` і ставте `evpn multisite dci-tracking` на **всі** DCI-інтерфейси.',
            'Переконайтеся, що `show nve multisite dci-links` показує щонайменше два `Up`-інтерфейси на кожен BGW.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Коли допустима топологія Back-to-Back EVPN Multi-Site, а коли потрібно переходити на Dedicated ISN?', a: 'B1-B2: Back-to-Back підходить лише для двох ЦОД по темній оптиці; три і більше сайти або операторські WAN потребують Dedicated ISN. Деталі Senior: У Back-to-Back `ALPHA-BGW-01/02` зʼєднані P2P напряму з `BETA-BGW-01/02`. При додаванні `DR-GAMMA` або використанні MPLS/WAN Dedicated ISN забезпечує прямий IP-маршрут між VIP та вводить `ISN-RS-01/02` без транзиту крізь BGW. Уточнення: Чи вимагає Back-to-Back налаштування `site-id` та `peer-type fabric-external`? Так.', difficulty: 'Foundation' },
        { q: 'Чому Border Gateway EVPN Multi-Site не можуть працювати транзитними VXLAN-хабами між двома іншими сайтами?', a: 'B1-B2: Multi-Site BGW блокують пересилання трафіку з одного DCI-лінку на інший DCI-лінк для запобігання петлям. Деталі Senior: Інтерфейси `fabric-external` виконують split-horizon, тож `ALPHA-BGW-01` ніколи не розверне VXLAN-пакет від `GAMMA-BGW-01` у бік `BETA-BGW-01`. Усі сайти мусять мати пряму L3-досяжність між BGW VIP через ISN. Уточнення: Що робити при обриві каналу між `DC-BETA` і `DR-GAMMA`? Саме IP-андерлей ISN (а не BGW) обходить обрив між `10.200.100.1` та `10.230.100.1`.', difficulty: 'Intermediate' },
        { q: 'Яке правильне фізичне розміщення та поділ інтерфейс-трекінгу для dual-homed BGW?', a: 'B1-B2: Кожен BGW стоїть на рівні Leaf, двома аплінками до своїх Spine (`fabric-tracking`) і двома аплінками до резервованих роутерів ISN (`dci-tracking`). Деталі Senior: Чіткий поділ `Eth1/1-2` (`fabric-tracking`) та `Eth1/49-50` (`dci-tracking`) дає NX-OS змогу точно визначати відмовлену площину й знімати `loopback100` (`10.100.100.1`) лише при падінні всіх лінків у *будь-якій* площині. Уточнення: Чи має BGW підключатися до Spine іншого сайту? Ні, це руйнує автономність сайтів.', difficulty: 'Senior' },
        { q: 'Як виконати безперебійну міграцію з 2-сайтового Back-to-Back Multi-Site на 3-сайтовий Dedicated ISN із `ISN-RS-01/02`?', a: 'B1-B2: Підніміть андерлей ISN і сесії Route Server паралельно до вимкнення прямих Back-to-Back лінків. Деталі Senior: Налаштуйте `ISN-PE-01/02` та `ISN-RS-01/02` (`AS 65099`), перевірте `10.100.100.1` <-> `10.200.100.1` з jumbo MTU через ISN, спершу переведіть `ALPHA-BGW-02` та `BETA-BGW-02` на `ISN-RS-01/02` (тримаючи чистий трафік на `BGW-01` або дренуючи через `dci-tracking`), потім мігруйте `BGW-01`, приберіть старі P2P-лінки й додайте `DR-GAMMA`. Уточнення: Навіщо мігрувати BGW по одному? Щоб другий BGW безперервно тримав потік даних під час перебудови BGP.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Міграція з Back-to-Back BGW на 3-сайтову топологію Dedicated ISN',
        objectives: ['Спроєктувати dual-homed аплінки BGW-to-Spine і BGW-to-ISN', 'Усунути ланцюгові транзитні залежності перед підключенням DR-GAMMA'],
        steps: [
          'Накресліть 3-сайтову топологію EuroForge із `ALPHA-SPINE-01/02`, `ALPHA-BGW-01/02`, `ISN-PE-01/02`, `ISN-RS-01/02`, `BETA-BGW-01/02` і `GAMMA-BGW-01/02`.',
          'Визначте, які інтерфейси отримують `fabric-tracking`, а які `dci-tracking` на `GAMMA-BGW-01`.',
          'Опишіть кроки безшовного перемикання `DC-ALPHA` <-> `DC-BETA` із прямого Back-to-Back на `ISN-RS-01/02`.'
        ]
      }
    },
    {
      title: 'Wspierane topologie EVPN Multi-Site w NX-OS 10.3/10.4 (Back-to-Back, Dedicated ISN, Dual-Homed Sites)',
      designBrief:
        'Zmapuj oficjalnie wspierane fizyczne i logiczne topologie NX-OS 10.3/10.4 EVPN Multi-Site — Back-to-Back BGW, Dedicated ISN Core, Dual-Homed BGW-to-ISN — oraz wskaż niewspierane antywzorce.',
      overview:
        'Nawet przy składniowo poprawnym BGP EVPN niewspierane umieszczenie fizyczne psuje `fabric-tracking`, `dci-tracking` lub recyrkulację VXLAN. Cisco NX-OS 10.3/10.4 precyzyjnie określa **wspierane topologie Multi-Site**: (1) **Back-to-Back Direct BGW** (dwa ośrodki po ciemnym włóknie bez ISN), (2) **Dedicated L3 ISN Core** (3+ ośrodki jak EuroForge `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` przez ISN PE i `ISN-RS-01/02`) oraz (3) **Dual-Homed BGW-to-ISN** z nadmiarowymi łączami do Spine i ISN. Łączenie łańcuchowe przez BGW lub umieszczanie BGW na niewspieranych Spine jest niedopuszczalne.',
      keyConcepts: [
        { term: 'Model 1: Back-to-Back BGW (2 DC po ciemnym włóknie)', detail: 'Stosowany wyłącznie między `DC-ALPHA` i `DC-BETA` bezpośrednio po ciemnym włóknie bez pośrednich routerów L3. `ALPHA-BGW-01/02` łączą się P2P `/31` z `BETA-BGW-01/02` przez bezpośredni eBGP underlay i eBGP EVPN `fabric-external` bez `ISN-RS-01/02`.' },
        { term: 'Model 2: Dedicated ISN + Route Server (3+ DC — EuroForge)', detail: 'Po dodaniu `DR-GAMMA` lub operatorskiego WAN/MPLS L3VPN bramy BGW komunikują się przez L3 ISN (`ISN-PE-01/02`) i `ISN-RS-01/02` (`AS 65099`). Skaluje się na dowolną liczbę lokalizacji i zróżnicowanych łącz WAN.' },
        { term: 'Model 3: Umieszczenie Dual-Homed BGW (Border Leaf)', detail: 'W fabryce Clos każdy BGW stoi w warstwie brzegowej: z dwoma łączami do własnych Spine (`fabric-tracking`) oraz dwoma do `ISN-PE-01/02` (`dci-tracking`). Każdy BGW łączy się wyłącznie ze Spine **swojego** ośrodka.' },
        { term: 'Niewspierane topologie i antywzorce', detail: 'Unikaj: (a) **tranzytu łańcuchowego**, gdy `DR-GAMMA` idzie do `DC-BETA` przez BGW `DC-ALPHA`, (b) **BGW na Spine** na platformach bez wsparcia recyrkulacji/BGW oraz (c) **bezpośredniego łączenia `ALPHA-BGW` z `BETA-SPINE`**, które łamie granice autonomii.' }
      ],
      architectureDetails: [
        {
          title: 'Diagram wspieranych topologii NX-OS 10.3/10.4',
          detail: 'Wspierane topologie ASCII:\n```\n  1) Back-to-Back (2 Sites, No ISN)        2) Dedicated ISN + Route Servers (EuroForge 3-Site)\n  [ALPHA-SPINE-01/02]  [BETA-SPINE-01/02]  [ALPHA-SPINE]     [BETA-SPINE]     [GAMMA-SPINE]\n       |       |            |       |            |                 |                |\n  [ALPHA-BGW-01/02]====[BETA-BGW-01/02]    [ALPHA-BGW-01/02] [BETA-BGW-01/02] [GAMMA-BGW-01/02]\n    (Direct /31 P2P + eBGP EVPN)                 \\                 |                /\n                                                  +=======[ISN Core + ISN-RS-01/02]======+\n```'
        },
        {
          title: 'Dlaczego tranzyt łańcuchowy przez BGW jest niewspierany',
          detail: 'Bramy BGW wymuszają split-horizon między interfejsami `fabric-external` (przekazywanie `DCI-to-DCI` jest blokowane). Każdy ośrodek uczestniczący w rozciągniętym VNI/VRF musi mieć bezpośrednią osiągalność IP przez ISN do VIP każdego innego ośrodka (`10.100.100.1` <-> `10.200.100.1` <-> `10.230.100.1`), bez tranzytu przez BGW pośredniego DC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie podłączaj łącza DCI z `ALPHA-BGW-01` z powrotem do `ALPHA-SPINE-01` bez ścisłej izolacji oraz specjalnych wytycznych NX-OS; mieszanie `fabric-tracking` i `dci-tracking` na wspólnych portach fizycznych wywołuje kaskadowe pętle wycofywania VIP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przechodząc z 2-ośrodkowego Back-to-Back na 3-ośrodkowy Dedicated ISN, uruchom `ISN-PE` / `ISN-RS-01/02` równolegle na wolnych portach DCI, migruj peering EVPN po jednym BGW (`BGW-02`, potem `BGW-01`), zachowując bezpośrednie łącza P2P w rezerwie aż do pełnej weryfikacji konwergencji ISN.'
        }
      ],
      cliTitles: [
        'Walidacja dwu-homingowych interfejsów Spine i ISN na ALPHA-BGW-01 (Simulated evidence)',
        'Adaptacja sąsiedztw BGP z Back-to-Back na Dedicated ISN na ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` wykazuje parę łączy `Up` do `ALPHA-SPINE-01/02`, `dci-links` wykazuje parę łączy `Up` do `ISN-PE-01/02`, a `show ip route` potwierdza bezpośrednie ścieżki w ISN do `DC-BETA` (`10.200.100.1/32`) oraz `DR-GAMMA` (`10.230.100.1/32`).',
      comparisonTable: {
        title: 'Wspierane topologie wdrożeń EVPN Multi-Site w NX-OS 10.3/10.4',
        headers: ['Model topologii', 'Liczba ośrodków', 'Infrastruktura ISN', 'Wzorzec peeringu EVPN', 'Przydatność dla EuroForge'],
        rows: [
          ['Back-to-Back Direct BGW', 'Tylko 2 ośrodki', 'Brak (bezpośrednie ciemne włókno P2P)', 'Bezpośredni eBGP BGW-to-BGW', 'Wyłącznie faza przejściowa 2 DC'],
          ['Dedicated ISN + bezpośredni eBGP', '2–4 ośrodki', 'Routery L3 ISN / MPLS WAN', 'Full-mesh BGW eBGP (`fabric-external`)', 'Umiarkowana; wymaga zmian na wszystkich BGW'],
          ['Dedicated ISN + Route Servery', '3+ ośrodki (skalowanie)', 'L3 ISN + `ISN-RS-01/02`', 'Hub-spoke eBGP do RS (`next-hop-unchanged`)', 'Docelowa architektura EuroForge (`DC-ALPHA`/`BETA`/`GAMMA`)'],
          ['BGW-on-Spine / tranzyt przez BGW', 'Niewspierany antywzorzec', 'Łańcuchowe BGW', 'Pośredni tranzyt / współdzielone łącza', 'Zabronione (łamie split-horizon i skalę)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'DR-GAMMA osiąga DC-ALPHA, a DC-ALPHA osiąga DC-BETA, lecz DR-GAMMA nie widzi DC-BETA przy braku bezpośredniej trasy GAMMA-BETA w ISN',
          causes: [
            'Topologię omyłkowo połączono łańcuchowo (`DR-GAMMA -> DC-ALPHA -> DC-BETA`), zakładając że `ALPHA-BGW-01` przekaże ruch DCI-to-DCI.',
            'Reguła split-horizon Multi-Site blokuje przekazywanie między interfejsami `fabric-external`.'
          ],
          resolution: [
            'Zapewnij w underlayu ISN bezpośrednią łączność IP każdy-z-każdym między `10.100.100.1`, `10.200.100.1` i `10.230.100.1`.',
            'Nie używaj pośrednich BGW jako węzłów tranzytowych VXLAN; łącz wszystkie ośrodki przez trasowany ISN.'
          ]
        },
        {
          symptom: 'Wyłączenie jednego łącza ISN na ALPHA-BGW-01 powoduje fałszywą izolację `dci-tracking`, mimo że drugie łącze ISN działa',
          causes: [
            'Tylko jeden interfejs DCI miał `evpn multisite dci-tracking`, lub drugi nie był objęty śledzeniem.',
            'Lub `ALPHA-BGW-01` był podpięty pojedynczo do jednego routera ISN PE, który uległ awarii.'
          ],
          resolution: [
            'Podłącz każdy BGW do dwóch nadmiarowych `ISN-PE-01` oraz `ISN-PE-02` i ustaw `evpn multisite dci-tracking` na **wszystkich** interfejsach DCI.',
            'Sprawdź, czy `show nve multisite dci-links` wykazuje co najmniej dwa interfejsy `Up` na każdym BGW.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Kiedy topologia Back-to-Back EVPN Multi-Site jest poprawna, a kiedy trzeba przejść na Dedicated ISN?', a: 'B1-B2: Back-to-Back działa przy dokładnie dwóch centrach danych po ciemnym włóknie; trzy lub więcej ośrodków albo sieci WAN wymagają Dedicated ISN. Szczegóły Senior: W Back-to-Back `ALPHA-BGW-01/02` łączą się bezpośrednio P2P z `BETA-BGW-01/02`. Po dodaniu `DR-GAMMA` lub przejściu przez MPLS/WAN Dedicated ISN zapewnia bezpośredni routing VIP i obsługuje `ISN-RS-01/02` bez tranzytu przez BGW. Pytanie uzupełniające: Czy Back-to-Back nadal wymaga `site-id` i `peer-type fabric-external`? Tak.', difficulty: 'Foundation' },
        { q: 'Dlaczego bramy Border Gateway EVPN Multi-Site nie mogą działać jako tranzytowe koncentratory VXLAN między dwoma innymi ośrodkami?', a: 'B1-B2: Multi-Site BGW blokują przekazywanie ruchu z jednego łącza DCI na drugie łącze DCI, aby zapobiec pętlom. Szczegóły Senior: Interfejsy `fabric-external` egzekwują split-horizon, więc `ALPHA-BGW-01` nigdy nie odeśle pakietu VXLAN od `GAMMA-BGW-01` do `BETA-BGW-01`. Wszystkie ośrodki muszą mieć bezpośrednią łączność L3 między VIP przez ISN. Pytanie uzupełniające: Co jeśli padnie łącze między `DC-BETA` a `DR-GAMMA`? Underlay IP sieci ISN (a nie BGW) musi ominąć awarię między `10.200.100.1` a `10.230.100.1`.', difficulty: 'Intermediate' },
        { q: 'Jakie jest prawidłowe umiejscowienie i podział śledzenia interfejsów dla dual-homed BGW?', a: 'B1-B2: Każdy BGW stoi w warstwie Leaf, łącząc się podwójnie do swoich Spine (`fabric-tracking`) oraz do dwóch routerów ISN (`dci-tracking`). Szczegóły Senior: Wyraźny podział `Eth1/1-2` (`fabric-tracking`) i `Eth1/49-50` (`dci-tracking`) pozwala NX-OS precyzyjnie rozpoznać awarię płaszczyzny i zdjąć `loopback100` (`10.100.100.1`), gdy padną wszystkie łącza w *którejkolwiek* płaszczyźnie. Pytanie uzupełniające: Czy BGW powinien łączyć się ze Spine innego ośrodka? Nie, narusza to autonomię ośrodków.', difficulty: 'Senior' },
        { q: 'Jak wykonać bezprzerwową migrację z 2-ośrodkowego Back-to-Back Multi-Site na 3-ośrodkowy Dedicated ISN z `ISN-RS-01/02`?', a: 'B1-B2: Uruchom underlay ISN i sesje Route Serverów równolegle przed wygaszeniem bezpośrednich łącz Back-to-Back. Szczegóły Senior: Wdróż `ISN-PE-01/02` i `ISN-RS-01/02` (`AS 65099`), zweryfikuj osiągalność `10.100.100.1` <-> `10.200.100.1` z jumbo MTU przez ISN, przełącz najpierw `ALPHA-BGW-02` i `BETA-BGW-02` na `ISN-RS-01/02` (opróżniając lub utrzymując ruch przez `BGW-01`), potem zmigruj `BGW-01`, usuń stare P2P i dołącz `DR-GAMMA`. Pytanie uzupełniające: Dlaczego migrujemy po jednym BGW naraz? Aby drugi BGW bez przerwy utrzymywał ruch podczas przełączania sesji BGP.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Migracja z Back-to-Back BGW do 3-ośrodkowej topologii Dedicated ISN',
        objectives: ['Zaprojektować łącza dual-homed BGW-to-Spine i BGW-to-ISN', 'Usunąć zależności tranzytu łańcuchowego przed podpięciem DR-GAMMA'],
        steps: [
          'Rozrysuj 3-ośrodkową topologię EuroForge z `ALPHA-SPINE-01/02`, `ALPHA-BGW-01/02`, `ISN-PE-01/02`, `ISN-RS-01/02`, `BETA-BGW-01/02` i `GAMMA-BGW-01/02`.',
          'Wskaż, które interfejsy otrzymują `fabric-tracking`, a które `dci-tracking` na `GAMMA-BGW-01`.',
          'Opisz kroki bezuderzeniowego przełączenia `DC-ALPHA` <-> `DC-BETA` z bezpośredniego Back-to-Back na `ISN-RS-01/02`.'
        ]
      }
    }
  );

})();
