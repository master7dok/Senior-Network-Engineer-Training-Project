// Batch 5D.2C EVPN Multi-Site, DCI & NDFC Masterclass — Resilience & Disaster Recovery Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, protocol names, RFCs, IP addresses, EuroForge identifiers, and acronyms in English.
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
      name: 'EVPN Multi-Site, DCI та NDFC: майстер-клас',
      summary:
        'Інженерія рівня Principal для Cisco NX-OS EVPN Multi-Site, Data Center Interconnect (DCI), автоматизації NDFC, реплікації сховищ, міжмайданчикової стійкості та наскрізного аварійного відновлення (DR) у середовищі EuroForge.'
    },
    {
      name: 'EVPN Multi-Site, DCI i NDFC: kurs mistrzowski',
      summary:
        'Inżynieria poziomu Principal dla Cisco NX-OS EVPN Multi-Site, Data Center Interconnect (DCI), automatyzacji NDFC, replikacji pamięci masowej, odporności międzyośrodkowej oraz kompleksowego odzyskiwania po awarii (DR) w środowisku EuroForge.'
    }
  );

  regSub(
    'cisco',
    'ms-resilience-dr',
    {
      name: 'Міжмайданчикова стійкість та аварійне відновлення (DR)',
      summary:
        'Моделі HA проти DR, RTO/RPO та синхронна/асинхронна реплікація сховищ, залежності DNS/GSLB/LB/NGFW/БД, захист від split-brain, контрольоване повернення (failback), не-мережеві відмови та 30 нумерованих кейсів матриці відмов Multi-Site.'
    },
    {
      name: 'Odporność międzyośrodkowa i odzyskiwanie po awarii (DR)',
      summary:
        'Modele HA vs DR, RTO/RPO oraz synchroniczna/asynchroniczna replikacja pamięci masowej, zależności DNS/GSLB/LB/NGFW/BD, ochrona przed split-brain, kontrolowany failback, przypadki awarii pozasieciowych oraz 30 numerowanych scenariuszy macierzy awarii Multi-Site.'
    }
  );

  // =========================================================================
  // 1. ms5d2c-dr-ha-vs-dr-models
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-ha-vs-dr-models',
    {
      title: 'Висока доступність (HA) проти аварійного відновлення (DR) та архітектури Active/Active і Active/Passive',
      designBrief:
        'Розмежуйте локальну HA та міжмайданчикове DR між EuroForge DC-ALPHA (Site 100), DC-BETA (Site 200) і DR-GAMMA (Site 300) та визначте, коли Active/Active L3 або Active/Passive захищають безперервність бізнесу.',
      overview:
        'Висока доступність (**HA**) та аварійне відновлення (**DR**) розвʼязують принципово різні домени відмов. HA маскує локальні збої компонентів усередині одного майданчика — перезавантаження Spine, відмову vPC Leaf чи перемикання кластера `FW-ALPHA-HA` — без втрати активних сесій. DR забезпечує виживання при катастрофах рівня всього ЦОД — зникненні живлення, розриві міської оптики або шифруванні ransomware — шляхом відновлення перевірених сервісів у географічно незалежному майданчику (`DC-BETA` або `DR-GAMMA`). Вважати розтягнутий **Active/Active L2VNI** між `DC-ALPHA` та `DC-BETA` повноцінним DR — класична архітектурна пастка: попри ізоляцію BUM на BGW, помилки конфігурації NDFC, пошкодження БД та шкідливе ПЗ поширюються миттєво, а сама збіжність EVPN ніколи не гарантує відновлення застосунків.',
      keyConcepts: [
        {
          term: 'Ізоляція доменів відмов: локальна HA проти міжмайданчикового DR',
          detail: 'Локальна HA спирається на vPC Leaf, резервування Spine, пару `ALPHA-BGW-1`/`ALPHA-BGW-2` і кластер `FW-ALPHA-HA` всередині `DC-ALPHA` (Site 100). DR виходить із припущення, що `DC-ALPHA` повністю недоступний або скомпрометований, і відновлює сервіси на незалежному живленні, сховищах і безпеці в `DC-BETA` (Site 200) або `DR-GAMMA` (Site 300).'
        },
        {
          term: 'Active/Active L3 (GSLB) проти розтягнутого L2 Active/Active',
          detail: 'У **Active/Active L3** `DC-ALPHA` (`10.100.50.0/24`) і `DC-BETA` (`10.200.50.0/24`) анонсують окремі Type-5 префікси й покладаються на GSLB/DNS та реплікацію БД. У **розтягнутому L2 Active/Active** (`L2VNI 30110` для `TENANT-ERP`) BGW переписують VTEP next-hop на Anycast BGW VIP (`10.100.255.100` / `10.200.255.200`), даючи мобільність без зміни IP ціною жорсткого бюджету RTT і синхронного сховища.'
        },
        {
          term: 'Active/Passive (Warm/Cold) DR у DR-GAMMA (Site 300)',
          detail: 'Майданчик EuroForge `DR-GAMMA` (Site 300, AS `65300`) на відстані ~28 мс RTT працює як регіональне сховище відновлення **Active/Passive**. У штатному режимі VIP-адреси `TENANT-ERP` та `TENANT-OT-WMS` не анонсуються з `DR-GAMMA`, обчислення згорнуті (cold/pilot-light), а сховище отримує асинхронні знімки (`SRDF/A` / `SnapMirror Async`).'
        },
        {
          term: 'Чому мережева HA не дорівнює відновленню застосунків',
          detail: 'Навіть за наявності пари BGW, субсекундного BFD через `DCI-CARRIER-A/B` і 100% досяжності EVPN, сервіс не пройде приймальні тести DR, якщо БД лишається в режимі read-only standby, `FW-BETA-HA` дропає асиметричні потоки або недоступні AD/DNS/KMS у `TENANT-SHARED`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Еталонна тримайданчикова архітектура HA та DR EuroForge',
          detail: [
            'Еталонна ASCII-схема:',
            '```',
            ' [DC-ALPHA (Site 100, AS 65100)] <--- 2.8-3.4ms RTT ---> [DC-BETA (Site 200, AS 65200)]',
            '  ALPHA-BGW-1/2 (VIP 10.100.255.100)  DCI-CARRIER-A/B       BETA-BGW-1/2 (VIP 10.200.255.200)',
            '  FW-ALPHA-HA | ARRAY-ALPHA-01        (SRLG-A / SRLG-B)     FW-BETA-HA | ARRAY-BETA-01',
            '               \\                                                   /',
            '                \\------- ~28ms RTT Async ISN / WAN (ISN-RS-1/2) --/',
            '                                         |',
            '                                         v',
            '                         [DR-GAMMA (Site 300, AS 65300)]',
            '                      GAMMA-BGW-1/2 (VIP 10.30.255.30)',
            '                      FW-GAMMA-HA | ARRAY-GAMMA-01 (Cold/Warm DR)',
            '```'
          ].join('\n')
        },
        {
          title: 'Межа Multi-Site BGW та обмеження спільної долі (Shared Fate)',
          detail:
            'Згідно з RFC 9014 і Cisco EVPN Multi-Site, `ALPHA-BGW-1/2` термінують внутрішні тунелі VXLAN і переінкапсулюють міжмайданчиковий трафік через `10.100.255.100`, пригнічуючи unknown-unicast флуд. Однак спільне керування (`ND-CLUSTER-01`), розтягнутий ARP/MAC домен `L2VNI 30110` і синхронне сховище все одно звʼязують `DC-ALPHA` та `DC-BETA` у спільну метрозону ризику — тому потрібен незалежний асинхронний майданчик `DR-GAMMA`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не класифікуйте розтягнутий L2VNI між `DC-ALPHA` та `DC-BETA` як повноцінний DR і не відкривайте маршрутизацію `TENANT-OT-WMS` чи `TENANT-ERP` із `DR-GAMMA` до підтвердження промоції сховища, синхронізації політик NGFW та блокування split-brain. Передчасний анонс Type-5 із неготового DR-майданчика призведе до blackholing продуктивного трафіку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною ролей Multi-Site BGW або політик експорту DR створіть знімок NX-OS `checkpoint pre-ms-dr-change` на всіх BGW (`ALPHA-BGW-1/2`, `BETA-BGW-1/2`, `GAMMA-BGW-1/2`) та експортуйте стан `ND-CLUSTER-01`. Тримайте вихідний фільтр BGP / `graceful-shutdown` активним на `DR-GAMMA`; для відкату виконайте `rollback running-config checkpoint pre-ms-dr-change` і перевірте `show bgp l2vpn evpn summary`.'
        }
      ],
      cliTitles: [
        'Перевірка HA Multi-Site BGW, DCI Tracking та Fabric Tracking у DC-ALPHA (Simulated evidence)',
        'Налаштування EVPN Multi-Site BGW Site-ID, Anycast VIP і Delay-Restore (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite dci-links` показує `Eth1/1` (`DCI-CARRIER-A`) та `Eth1/2` (`DCI-CARRIER-B`) у стані `Up`, `show nve multisite fabric-links` підтверджує `Up` до локальних Spine, `nve1` активує Anycast VIP `10.100.255.100` після 300 с `delay-restore`, а `show bgp l2vpn evpn summary` підтверджує сесії з `ISN-RS-1` (`10.250.0.11`) та `ISN-RS-2` (`10.250.0.12`).',
      comparisonTable: {
        title: 'Моделі стійкості EuroForge: локальна HA проти метро Active/Active та регіонального DR',
        headers: ['Інженерний критерій', 'Локальна HA (DC-ALPHA)', 'Метро Active/Active (ALPHA <-> BETA)', 'Регіональне Active/Passive DR (DR-GAMMA)'],
        rows: [
          ['Маскований масштаб відмови', 'БЖ, Spine, Leaf, vPC-вузол, FW-блок', 'Втрата одного ЦОД за розвʼязаного L3/БД', 'Повна регіональна катастрофа, подвійне знеструмлення, ransomware'],
          ['Обмеження RTT і транспорту', '< 0.2 мс усередині Clos 100G/400G', '< 5 мс RTT по DCI-CARRIER-A/B', '25–50 мс WAN/ISN асинхронний канал'],
          ['Типовий RPO / RTO', 'RPO = 0 / RTO < 1–5 секунд', 'RPO = 0 (sync) / RTO = 30с–10хв (залежно від ПЗ)', 'RPO = 1–15 хв (async) / RTO = 30–120 хв'],
          ['Звʼязаність Control Plane', 'Єдина фабрика BGP EVPN AS 65100', 'BGW Multi-Site + розтягнуті L2/L3VNI', 'Ізольована AS 65300; Type-5 заблоковано до DR'],
          ['Ризик спільної долі', 'Низький для заліза; високий для живлення будівлі', 'Високий при помилковому пуші конфігу або псуванні БД', 'Найнижчий; ізольовані незмінні асинхронні знімки']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-BGW-1 відкликає Anycast VIP 10.100.255.100 з OSPF/BGP, хоча DCI-CARRIER-A і DCI-CARRIER-B фізично Up',
          causes: [
            'Усі порти з `evpn multisite fabric-tracking` впали або втратили суміжність LLDP/IGP до Spine у `DC-ALPHA`.',
            'BGW зафіксував ізоляцію від фабрики та примусово вимкнув інкапсуляцію DCI, щоб уникнути blackholing міжмайданчикового трафіку.'
          ],
          resolution: [
            'Перевірте `show nve multisite fabric-links` та `show ip ospf neighbors` на `ALPHA-BGW-1` для виявлення проблемних аплінків до Spine.',
            'Переконайтеся, що `ALPHA-BGW-2` утримує здорові лінки `fabric-tracking` і несе трафік Site 100 до відновлення аплінків `ALPHA-BGW-1` та завершення `delay-restore`.'
          ]
        },
        {
          symptom: 'Керівництво очікувало нульового простою DR через розтягнутий L2VNI 30110, але помилковий ACL із NDFC поклав TENANT-ERP одразу в обох ЦОД',
          causes: [
            'Розтягнуті фабрики Active/Active ділять спільні шаблони конфігурації `ND-CLUSTER-01` та миттєво реплікують логічні помилки.',
            'Розтягування L2 прибирає відмову заліза одного ЦОД, але не зменшує радіус ураження людської помилки або кібератаки.'
          ],
          resolution: [
            'Відкотіть намір `ND-CLUSTER-01` або checkpoint NX-OS послідовно по майданчиках, почавши з `DC-BETA`.',
            'Запровадьте поетапні канарейкові оновлення та збережіть `DR-GAMMA` ізольованим як справжній рубіж DR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому полягає фундаментальна інженерна різниця між High Availability (HA) та Disaster Recovery (DR) у багатосайтовій архітектурі VXLAN EVPN?',
          a: 'B1-B2: HA утримує сервіси під час локальних поломок обладнання, тоді як DR відновлює їх після втрати всього майданчика. Деталі Senior: HA працює всередині одного домену відмов (`DC-ALPHA` vPC Leaf, резервні Spine, `ALPHA-BGW-1/2`, `FW-ALPHA-HA`), маскуючи поодинокі відмови з майже нульовим RTO. DR перекриває катастрофи рівня ЦОД (живлення, оптика, шифрування БД) через незалежний майданчик (`DC-BETA` чи `DR-GAMMA`) з окремими сховищами, безпекою та планами відновлення. Уточнення: Чи дає сама збіжність EVPN гарантію DR? Ні — промоція сховища, GSLB, стан NGFW і запуск БД визначають реальне відновлення.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Active/Active розтягнутий L2VNI між DC-ALPHA та DC-BETA може фактично збільшити радіус ураження порівняно з Active/Passive L3 DR?',
          a: 'B1-B2: Розтягнення Layer 2 тісніше звʼязує майданчики, тож помилкові зміни чи псування бази даних поширюються між ними. Деталі Senior: Хоча BGW EVPN Multi-Site ізолюють флуд unknown-unicast BUM та термінують тунелі VXLAN, розтягнуті сегменти поділяють IP/MAC-ідентичність, домени синхронного запису сховищ та часто спільні шаблони `ND-CLUSTER-01`. Погане правило міжмережевого екрана або пошкодження БД бʼє по обох метро-ЦОД одночасно. Уточнення: Як EuroForge помʼякшує цей ризик? Утримуючи `DR-GAMMA` (Site 300) як нерозтягнутий асинхронний майданчик відновлення.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `evpn multisite fabric-tracking` і `evpn multisite dci-tracking` запобігають тихому blackholing на парі BGW?',
          a: 'B1-B2: Відстеження вимикає сайтовий VIP на BGW, якщо той втрачає всі лінки до фабрики або всі лінки DCI. Деталі Senior: Якщо `ALPHA-BGW-1` втратить усі аплінки до Spine (`fabric-tracking`) при робочих DCI, `DC-BETA` далі слатиме кадри на `10.100.255.100` через `ALPHA-BGW-1` у нікуди. Tracking змушує `ALPHA-BGW-1` відкликати Anycast BGW VIP (`10.100.255.100`) і вимкнути інкапсуляцію `nve1`, чисто переводячи 100% трафіку на `ALPHA-BGW-2`. Уточнення: Навіщо `delay-restore time 300`? Щоб андерлей OSPF/BGP і локальні Type-2/Type-5 маршрути встигли заповнитися до приймання DCI-трафіку.',
          difficulty: 'Senior'
        },
        {
          q: 'Керівництво питає, навіщо EuroForge потрібен DR-GAMMA (Site 300), якщо DC-ALPHA і DC-BETA вже мають EVPN Multi-Site через двох операторів. Як обґрунтувати Site 300?',
          a: 'B1-B2: Два метро-майданчики за 3 мс один від одного поділяють ризики регіональної енергомережі, трас оптики та синхронної реплікації, яких уникає віддалений третій ЦОД. Деталі Senior: Виділіть три ризики спільної долі між `DC-ALPHA` і `DC-BETA`: (1) регіональні аварії енергомережі чи приховані перетини SRLG, (2) миттєве поширення логічного псування в синхронному сховищі або розтягнутому L2, і (3) відсутність незалежного свідка кворуму для запобігання split-brain. `DR-GAMMA` (28 мс RTT) забезпечує ізольовані асинхронні знімки, незалежну AS `65300` і зовнішній вузол арбітражу. Уточнення: Який компроміс `DR-GAMMA`? Вищий RPO (хвилини) та довший cold/warm RTO порівняно з метро-перемиканням.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Картування доменів відмов EuroForge та перевірка меж BGW Tracking',
        objectives: [
          'Класифікувати локальні HA-події та загальномайданчикові тригери DR для DC-ALPHA, DC-BETA і DR-GAMMA',
          'Перевірити переходи станів `evpn multisite fabric-tracking` та `dci-tracking` на модельованій парі BGW'
        ],
        steps: [
          'Побудуйте радіус ураження для `TENANT-ERP` (розтягнутий `L2VNI 30110`) проти `TENANT-OT-WMS` (локальний `L2VNI 30210` з маршрутизацією Type-5) у трьох майданчиках.',
          'На `ALPHA-BGW-1` розберіть вивід `show nve multisite dci-links` і `show nve multisite fabric-links` та простежте, як `delay-restore time 300` захищає від передчасного притягування VIP.',
          'Задокументуйте три не-мережеві блокери, через які `TENANT-ERP` лишається неробочим навіть після збіжності EVPN на `ALPHA-BGW-2` за < 2 секунди.'
        ]
      }
    },
    {
      title: 'Wysoka dostępność (HA) vs odzyskiwanie po awarii (DR) oraz architektury Active/Active i Active/Passive',
      designBrief:
        'Rozdziel lokalne HA od międzyośrodkowego DR między EuroForge DC-ALPHA (Site 100), DC-BETA (Site 200) i DR-GAMMA (Site 300) oraz określ, kiedy topologie Active/Active L3 lub Active/Passive chronią ciągłość biznesową.',
      overview:
        'Wysoka dostępność (**HA**) i odzyskiwanie po awarii (**DR**) rozwiązują zupełnie inne domeny awarii. HA maskuje usterki pojedynczych komponentów w jednym obiekcie — restart Spine, awarię Leaf vPC czy przełączenie klastra `FW-ALPHA-HA` — bez zrywania aktywnych sesji. DR chroni przed katastrofami całego ośrodka — zanikiem zasilania, przerwaniem miejskich światłowodów lub atakiem ransomware — poprzez przywrócenie zweryfikowanych usług w niezależnej geograficznie lokalizacji (`DC-BETA` lub `DR-GAMMA`). Traktowanie rozciągniętego **Active/Active L2VNI** między `DC-ALPHA` i `DC-BETA` jako kompletnego DR to klasyczna pułapka: mimo izolacji BUM na BGW błędy konfiguracji NDFC, uszkodzenia baz danych oraz złośliwe oprogramowanie rozprzestrzeniają się błyskawicznie, a sama konwergencja EVPN nigdy nie gwarantuje odzyskania aplikacji.',
      keyConcepts: [
        {
          term: 'Izolacja domen awarii: lokalne HA vs międzyośrodkowe DR',
          detail: 'Lokalne HA opiera się na parach vPC Leaf, nadmiarowości Spine, parze `ALPHA-BGW-1`/`ALPHA-BGW-2` i klastrze `FW-ALPHA-HA` wewnątrz `DC-ALPHA` (Site 100). DR zakłada całkowitą niedostępność lub kompromitację `DC-ALPHA` i odtwarza obciążenia na niezależnym zasilaniu, pamięci masowej i zabezpieczeniach w `DC-BETA` (Site 200) lub `DR-GAMMA` (Site 300).'
        },
        {
          term: 'Active/Active L3 (GSLB) vs rozciągnięte L2 Active/Active',
          detail: 'W **Active/Active L3** `DC-ALPHA` (`10.100.50.0/24`) i `DC-BETA` (`10.200.50.0/24`) rozgłaszają odrębne prefiksy Type-5, korzystając z GSLB/DNS i replikacji baz danych. W **rozciągniętym L2 Active/Active** (`L2VNI 30110` dla `TENANT-ERP`) BGW przepisują next-hop VTEP na Anycast BGW VIP (`10.100.255.100` / `10.200.255.200`), dając mobilność bez zmiany IP kosztem ścisłych limitów RTT i synchronicznej macierzy dyskowej.'
        },
        {
          term: 'Active/Passive (Warm/Cold) DR w DR-GAMMA (Site 300)',
          detail: 'Ośrodek EuroForge `DR-GAMMA` (Site 300, AS `65300`), oddalony o ~28 ms RTT, działa jako regionalne centrum **Active/Passive**. W warunkach normalnych adresy VIP `TENANT-ERP` i `TENANT-OT-WMS` nie są rozgłaszane z `DR-GAMMA`, moc obliczeniowa pozostaje wyłączona (cold/pilot-light), a macierz odbiera asynchroniczne migawki (`SRDF/A` / `SnapMirror Async`).'
        },
        {
          term: 'Dlaczego HA sieciowe nie równa się odzyskaniu aplikacji',
          detail: 'Nawet przy nadmiarowych BGW, subsekundowym BFD przez `DCI-CARRIER-A/B` i 100% osiągalności EVPN aplikacja nie przejdzie akceptacji DR, jeśli baza danych pozostaje w trybie read-only standby, `FW-BETA-HA` odrzuca asymetryczne przepływy lub usługi AD/DNS/KMS w `TENANT-SHARED` są nieosiągalne.'
        }
      ],
      architectureDetails: [
        {
          title: 'Referencyjna trójlokalizacyjna architektura HA i DR EuroForge',
          detail: [
            'Referencyjny schemat ASCII:',
            '```',
            ' [DC-ALPHA (Site 100, AS 65100)] <--- 2.8-3.4ms RTT ---> [DC-BETA (Site 200, AS 65200)]',
            '  ALPHA-BGW-1/2 (VIP 10.100.255.100)  DCI-CARRIER-A/B       BETA-BGW-1/2 (VIP 10.200.255.200)',
            '  FW-ALPHA-HA | ARRAY-ALPHA-01        (SRLG-A / SRLG-B)     FW-BETA-HA | ARRAY-BETA-01',
            '               \\                                                   /',
            '                \\------- ~28ms RTT Async ISN / WAN (ISN-RS-1/2) --/',
            '                                         |',
            '                                         v',
            '                         [DR-GAMMA (Site 300, AS 65300)]',
            '                      GAMMA-BGW-1/2 (VIP 10.30.255.30)',
            '                      FW-GAMMA-HA | ARRAY-GAMMA-01 (Cold/Warm DR)',
            '```'
          ].join('\n')
        },
        {
          title: 'Granica Multi-Site BGW oraz ograniczenia wspólnego losu (Shared Fate)',
          detail:
            'Zgodnie z RFC 9014 i Cisco EVPN Multi-Site, `ALPHA-BGW-1/2` terminują wewnętrzne tunele VXLAN i reenkapsulują ruch międzyośrodkowy przez `10.100.255.100`, tłumiąc zalewanie unknown-unicast. Mimo to wspólne zarządzanie (`ND-CLUSTER-01`), rozciągnięta domena ARP/MAC `L2VNI 30110` i synchroniczna replikacja pamięci wiążą `DC-ALPHA` z `DC-BETA` we wspólną strefę ryzyka metro — co uzasadnia utrzymanie niezależnego asynchronicznego `DR-GAMMA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie klasyfikuj rozciągniętego L2VNI między `DC-ALPHA` i `DC-BETA` jako samodzielnego DR i nie otwieraj rozgłaszania `TENANT-OT-WMS` ani `TENANT-ERP` z `DR-GAMMA` przed potwierdzeniem promocji macierzy, synchronizacji reguł NGFW oraz bramek przeciw split-brain. Przedwczesne rozgłoszenie Type-5 z niegotowego ośrodka DR powoduje blackholing ruchu produkcyjnego.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianą ról Multi-Site BGW lub polityk eksportu DR utwórz migawkę NX-OS `checkpoint pre-ms-dr-change` na wszystkich BGW (`ALPHA-BGW-1/2`, `BETA-BGW-1/2`, `GAMMA-BGW-1/2`) i wyeksportuj stan `ND-CLUSTER-01`. Utrzymuj blokadę eksportu BGP / `graceful-shutdown` na `DR-GAMMA`; wycofanie polega na uruchomieniu `rollback running-config checkpoint pre-ms-dr-change` i weryfikacji `show bgp l2vpn evpn summary`.'
        }
      ],
      cliTitles: [
        'Weryfikacja HA Multi-Site BGW, DCI Tracking i Fabric Tracking w DC-ALPHA (Simulated evidence)',
        'Konfiguracja EVPN Multi-Site BGW Site-ID, Anycast VIP i Delay-Restore (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite dci-links` wykazuje `Eth1/1` (`DCI-CARRIER-A`) i `Eth1/2` (`DCI-CARRIER-B`) jako `Up`, `show nve multisite fabric-links` potwierdza `Up` do lokalnych Spine, `nve1` aktywuje Anycast VIP `10.100.255.100` po 300 s `delay-restore`, a `show bgp l2vpn evpn summary` potwierdza sesje do `ISN-RS-1` (`10.250.0.11`) i `ISN-RS-2` (`10.250.0.12`).',
      comparisonTable: {
        title: 'Modele odporności EuroForge: lokalne HA vs metro Active/Active vs regionalne DR',
        headers: ['Kryterium inżynierskie', 'Lokalne HA (DC-ALPHA)', 'Metro Active/Active (ALPHA <-> BETA)', 'Regionalne Active/Passive DR (DR-GAMMA)'],
        rows: [
          ['Maskowany zakres awarii', 'Zasilacz, Spine, Leaf, węzeł vPC, jednostka FW', 'Awaria jednego DC przy rozdzielonym L3/BD', 'Katastrofa regionalna, podwójny zanik zasilania, ransomware'],
          ['Limity RTT i transportu', '< 0.2 ms wewnątrz Clos 100G/400G', '< 5 ms RTT przez DCI-CARRIER-A/B', '25–50 ms łącze asynchroniczne WAN/ISN'],
          ['Typowy cel RPO / RTO', 'RPO = 0 / RTO < 1–5 sekund', 'RPO = 0 (sync) / RTO = 30s–10m (zależne od aplikacji)', 'RPO = 1–15 min (async) / RTO = 30–120 min'],
          ['Sprzężenie Control Plane', 'Pojedyncza fabryka BGP EVPN AS 65100', 'BGW Multi-Site + rozciągnięte L2/L3VNI', 'Izolowany AS 65300; Type-5 wstrzymane do awarii'],
          ['Ryzyko wspólnego losu', 'Niskie dla sprzętu; wysokie dla zasilania budynku', 'Wysokie przy błędnym wdrożeniu lub uszkodzeniu BD', 'Najniższe; odizolowane niezmienne migawki asynchroniczne']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-BGW-1 wycofuje Anycast VIP 10.100.255.100 z OSPF/BGP mimo że DCI-CARRIER-A i DCI-CARRIER-B są fizycznie Up',
          causes: [
            'Wszystkie porty z `evpn multisite fabric-tracking` spadły lub utraciły sąsiedztwo LLDP/IGP do Spine w `DC-ALPHA`.',
            'BGW wykrył izolację od fabryki i celowo wyłączył enkapsulację DCI, aby zapobiec blackholingowi ruchu między ośrodkami.'
          ],
          resolution: [
            'Sprawdź `show nve multisite fabric-links` oraz `show ip ospf neighbors` na `ALPHA-BGW-1`, aby zlokalizować uszkodzone łącza do Spine.',
            'Upewnij się, że `ALPHA-BGW-2` utrzymuje zdrowe łącza `fabric-tracking` i przenosi ruch Site 100 do czasu naprawy `ALPHA-BGW-1` i upłynięcia `delay-restore`.'
          ]
        },
        {
          symptom: 'Zarząd oczekiwał zerowego przestoju DR po rozciągnięciu L2VNI 30110 do DC-BETA, lecz błędny ACL z NDFC unieruchomił TENANT-ERP w obu DC naraz',
          causes: [
            'Rozciągnięte fabryki Active/Active współdzielą szablony z `ND-CLUSTER-01` i natychmiast replikują błędy polityk L2/L3.',
            'Rozciągnięcie L2 eliminuje awarię sprzętu jednego DC, lecz nie ogranicza promienia rażenia błędów ludzkich ani ataków.'
          ],
          resolution: [
            'Wycofaj intencję `ND-CLUSTER-01` lub snapshot NX-OS kolejno per ośrodek, zaczynając od `DC-BETA`.',
            'Wdróż etapowe wdrożenia kanarkowe oraz utrzymuj `DR-GAMMA` odizolowany jako właściwą granicę DR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest fundamentalna różnica inżynierska między High Availability (HA) a Disaster Recovery (DR) w wieloośrodkowej architekturze VXLAN EVPN?',
          a: 'B1-B2: HA utrzymuje usługi podczas lokalnych usterek sprzętu, natomiast DR odtwarza je po utracie całego ośrodka. Szczegóły Senior: HA działa w obrębie jednej domeny awarii (`DC-ALPHA` vPC Leaf, nadmiarowe Spine, `ALPHA-BGW-1/2`, `FW-ALPHA-HA`), maskując pojedyncze usterki z niemal zerowym RTO. DR adresuje katastrofy całego obiektu (zasilanie, światłowody, szyfrowanie baz) przy użyciu niezależnej lokalizacji (`DC-BETA` lub `DR-GAMMA`) z osobną pamięcią masową, bezpieczeństwem i procedurami. Uzupełnienie: Czy sama zbieżność EVPN gwarantuje DR? Nie — promocja macierzy, GSLB, stan NGFW i uruchomienie baz danych decydują o rzeczywistym odzyskaniu.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego rozciągnięte Active/Active L2VNI między DC-ALPHA i DC-BETA może zwiększać promień awarii w porównaniu do Active/Passive L3 DR?',
          a: 'B1-B2: Rozciągnięcie warstwy L2 silniej sprzęga ośrodki, przez co błędne zmiany lub uszkodzenia bazy danych przenoszą się między nimi. Szczegóły Senior: Choć BGW EVPN Multi-Site zatrzymują zalewanie unknown-unicast BUM i terminują tunele VXLAN, rozciągnięte segmenty współdzielą tożsamość IP/MAC, synchroniczne zapisy macierzy oraz często szablony `ND-CLUSTER-01`. Błędna reguła zapory lub uszkodzenie bazy uderza w oba ośrodki metro naraz. Uzupełnienie: Jak EuroForge ogranicza to ryzyko? Utrzymując `DR-GAMMA` (Site 300) jako nierozciągnięty ośrodek asynchronicznego odtwarzania.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób `evpn multisite fabric-tracking` oraz `evpn multisite dci-tracking` zapobiegają cichemu blackholingowi na parze BGW?',
          a: 'B1-B2: Śledzenie wycofuje ośrodkowy adres VIP z BGW, gdy ten straci wszystkie łącza do fabryki albo wszystkie łącza DCI. Szczegóły Senior: Jeśli `ALPHA-BGW-1` straci wszystkie połączenia ze Spine (`fabric-tracking`) przy działających łączach DCI, `DC-BETA` nadal kierowałoby ruch na `10.100.255.100` przez `ALPHA-BGW-1` w próżnię. Tracking wymusza na `ALPHA-BGW-1` wycofanie Anycast BGW VIP (`10.100.255.100`) i wyłączenie enkapsulacji `nve1`, czysto przełączając 100% przepływów na `ALPHA-BGW-2`. Uzupełnienie: Po co `delay-restore time 300`? Aby underlay OSPF/BGP oraz lokalne trasy Type-2/Type-5 w pełni się zsynchronizowały przed przyjęciem ruchu DCI.',
          difficulty: 'Senior'
        },
        {
          q: 'Zarząd pyta, dlaczego EuroForge potrzebuje DR-GAMMA (Site 300), skoro DC-ALPHA i DC-BETA działają już w EVPN Multi-Site przez dwóch operatorów. Jak uzasadnisz Site 300?',
          a: 'B1-B2: Dwa ośrodki metro oddalone o 3 ms współdzielą ryzyka sieci energetycznej, korytarzy światłowodowych oraz replikacji synchronicznej, których unika odległa trzecia lokalizacja. Szczegóły Senior: Wskaż trzy ryzyka wspólnego losu między `DC-ALPHA` i `DC-BETA`: (1) regionalne awarie zasilania lub ukryte nakładanie się SRLG, (2) natychmiastowe rozchodzenie się logicznych uszkodzeń w synchronicznej macierzy i rozciągniętym L2 oraz (3) brak niezależnego świadka kworum do blokady split-brain. `DR-GAMMA` (28 ms RTT) daje odizolowane migawki asynchroniczne, osobny AS `65300` oraz zewnętrzną płaszczyznę arbitrażu. Uzupełnienie: Jaki jest koszt `DR-GAMMA`? Niezerowe RPO (minuty) i dłuższy cold/warm RTO niż przy przełączeniu metro.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie domen awarii EuroForge i weryfikacja granic BGW Tracking',
        objectives: [
          'Sklasyfikować lokalne zdarzenia HA vs międzyośrodkowe wyzwalacze DR dla DC-ALPHA, DC-BETA i DR-GAMMA',
          'Zweryfikować przejścia stanów `evpn multisite fabric-tracking` oraz `dci-tracking` na symulowanej parze BGW'
        ],
        steps: [
          'Rozrysuj promień awarii dla `TENANT-ERP` (rozciągnięte `L2VNI 30110`) vs `TENANT-OT-WMS` (lokalne `L2VNI 30210` z routingiem Type-5) w trzech ośrodkach.',
          'Na `ALPHA-BGW-1` przeanalizuj wyniki `show nve multisite dci-links` i `show nve multisite fabric-links` oraz opisz, jak `delay-restore time 300` chroni przed przedwczesnym przejęciem VIP.',
          'Udokumentuj trzy pozasieciowe blokery utrzymujące `TENANT-ERP` w awarii nawet po konwergencji EVPN na `ALPHA-BGW-2` w < 2 sekundy.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. ms5d2c-dr-rto-rpo-storage
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-rto-rpo-storage',
    {
      title: 'RTO, RPO, синхронна та асинхронна реплікація сховищ і обмеження смуги/затримки DCI',
      designBrief:
        'Перетворіть бізнес-вимоги RPO і RTO на точні оптичні бюджети затримки DCI, розрахунок Bandwidth-Delay Product (BDP), ізоляцію QoS та обмеження синхронної і асинхронної реплікації EuroForge.',
      overview:
        'Контракти безперервності бізнесу задаються через **RPO (Recovery Point Objective)** — максимально допустимий вік утрачених транзакцій — та **RTO (Recovery Time Objective)** — повний час від інциденту до перевіреного відновлення сервісу користувачам. Досягнення RPO = 0 потребує **синхронної реплікації сховищ** (`SRDF/S`, `SRDF/Metro` або `SnapMirror Sync`) між `ARRAY-ALPHA-01` і `ARRAY-BETA-01`, де кожен запис чекає підтвердження по DCI. Оскільки світло в одномодовому волокні рухається ~5 мкс/км (~10 мкс RTT/км), кожна 1 мс RTT DCI прямо додає 1 мс до затримки запису БД. Натомість **асинхронна реплікація** в `DR-GAMMA` (~28 мс RTT) захищає затримку запису застосунків від відстані, але дає ненульовий RPO та створює потужні сплески наздоганяння на DCI без правильного розміру каналу, BDP та QoS.',
      keyConcepts: [
        {
          term: 'RPO проти RTO та WRT (Work Recovery Time)',
          detail: 'Мережеві інженери часто плутають час перемикання BGP (~1–3 с) із **RTO**. Реальний RTO дорівнює `Виявлення + Рішення/Фенсинг + Промоція сховища + Перемикання мережі/NGFW/GSLB + Відновлення ОС/БД + Приймальні тести (WRT)`. Перемикання EVPN за 2 секунди все одно дасть RTO 45 хвилин, якщо відтворення журналу БД триває 40 хвилин.'
        },
        {
          term: 'Синхронна реплікація та оптичний бюджет RTT (< 5 мс)',
          detail: 'За `SRDF/S` або `SnapMirror Sync` масив `ARRAY-ALPHA-01` буферизує запис, передає його через DCI на `ARRAY-BETA-01` і чекає підтвердження NVRAM до відповіді `SCSI GOOD` у `TENANT-ERP`. EuroForge підтримує `DCI-CARRIER-A` (2.8 мс RTT) і `DCI-CARRIER-B` (3.4 мс RTT); перевищення ~5–8 мс зупиняє синхронний запис або примусово переводить пару в async.'
        },
        {
          term: 'Асинхронна реплікація та Bandwidth-Delay Product (BDP)',
          detail: 'До `DR-GAMMA` (28 мс RTT) `ARRAY-ALPHA-01` підтверджує запис локально та шле дельта-цикли (`SRDF/A` кожні 15–60 с). Смуга DCI має покривати **піковий темп змін + 30% запасу наздоганяння**, а TCP-реплікація потребує вікна `BDP = Bandwidth x RTT` (10 Gbps на 28 мс = `35 МБ` у польоті) і чистого MTU 9216 без втрат.'
        },
        {
          term: 'Пріоритетна ізоляція QoS: захист сховищ та EVPN Control Plane',
          detail: 'Коли VXLAN-трафік `TENANT-ERP`, міграції ВМ і реплікація ділять `DCI-CARRIER-A/B`, неконтрольований сплеск бекапів створює bufferbloat, роздуває RTT і зриває таймаути `SRDF/S` або BGP BFD. Політика QoS має виділяти строгий пріоритет BGP/BFD, низьку затримку для sync-сховища та WRED/ECN-обмеження для масової async-реплікації.'
        }
      ],
      architectureDetails: [
        {
          title: 'Математика затримки та буферів Sync проти Async реплікації',
          detail: [
            'Оптичний і BDP бюджет EuroForge:',
            '```',
            'Metro Sync (DC-ALPHA <-> DC-BETA):',
            '  DCI-CARRIER-A: ~280 км траса => ~2.8 ms RTT (Sync OK, ціль <= 5 ms)',
            '  DCI-CARRIER-B: ~340 км траса => ~3.4 ms RTT (Sync OK, +0.6 ms асиметричний джитер)',
            '  Увага: перемаршрутизація на резервний WAN (> 10 ms RTT) => зупинка Sync I/O!',
            '',
            'Regional Async (DC-ALPHA -> DR-GAMMA):',
            '  WAN/ISN шлях : ~2,800 км => ~28 ms RTT',
            '  BDP @ 10 Gbps: 10e9 bps * 0.028 s / 8 = 35,000,000 байт (~33.4 MiB вікно)',
            '  Пікова дельта: 3.2 Gbps записів ERP/OT => мін. 5 Gbps гарантованого класу DCI',
            '```'
          ].join('\n')
        },
        {
          title: 'Вимога незалежного свідка кворуму для синхронного сховища',
          detail:
            'В активному синхронному сховищі (`SRDF/Metro` або `MetroCluster`) при обриві обох `DCI-CARRIER-A/B` один масив має лишитися онлайн, а другий — миттєво заблокувати свої LUN, щоб уникнути split-brain. Арбітр (witness) ОБОВʼЯЗКОВО має розташовуватися на третьому незалежному майданчику (`DR-GAMMA`) із каналом звʼязку, що не перетинається з `DCI-CARRIER-A/B`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не пускайте синхронну реплікацію (`ARRAY-ALPHA-01 <-> ARRAY-BETA-01`) резервним маршрутом, що перевищує поріг RTT виробника сховища (5 мс для `TENANT-ERP` SLA), без попереднього переведення в асинхронний режим, і не допускайте фрагментації jumbo або неконтрольованих бекапів у черзі sync I/O.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною маркування QoS DCI або оптичних шляхів зробіть `checkpoint pre-dci-qos` на BGW, переконайтеся, що стан реплікації — `Synchronized`, і застосуйте нову політику спочатку на `DCI-CARRIER-B`, лишаючи `DCI-CARRIER-A` еталоном. Якщо RTT чи дропи черг зростають (`show policy-map interface`), миттєво зніміть `service-policy`.'
        },
        { term: 'Детермінований відкат (Rollback)', title: 'Детермінований відкат (Rollback)', detail: 'Відкат (rollback): зупиніть зміни QoS/обмежень смуги реплікації та поверніть пріоритизацію DCI з checkpoint, якщо зростає затримка синхронного запису `SRDF/S`.' }
      ],
      cliTitles: [
        'Аудит черг QoS DCI, ECN/WRED та пріоритету Control Plane на ALPHA-BGW-1 (Simulated evidence)',
        'Перевірка наскрізного Jumbo MTU (9216B) і стабільності BFD через канали DCI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show queuing interface ethernet 1/1` підтверджує нуль tail-дропів у пріоритетних чергах control plane і sync-сховища, `ping ... df-bit packet-size 9188` проходить 20/20 без фрагментації, а `show bfd neighbors` демонструє стабільне субсекундне виявлення через `DCI-CARRIER-A/B` при RTT < 3.5 мс.',
      comparisonTable: {
        title: 'Режими реплікації сховищ проти мережевих вимог DCI у EuroForge',
        headers: ['Інженерний параметр', 'Синхронна (SRDF/S / Metro)', 'Асинхронна (SRDF/A / SnapMirror)', 'Холодний бекап / Незмінне сховище'],
        rows: [
          ['Пара EuroForge', 'DC-ALPHA <-> DC-BETA', 'DC-ALPHA -> DR-GAMMA', 'DC-ALPHA/BETA -> DR-GAMMA Vault'],
          ['Досяжний RPO', '0 (нульова втрата підтверджених даних)', 'Від секунд до 15 хвилин', 'Години (погодинний/добовий графік)'],
          ['Макс. допустимий RTT DCI', '<= 5 мс (жорстка чутливість I/O)', '25–100+ мс (буферизація BDP)', 'Некритичний (пакетний TCP/S3 обмін)'],
          ['Вплив на затримку запису хоста', 'Прямо додає RTT DCI до кожного запису', 'Нульовий прямий вплив (локальний NVRAM)', 'Нульовий вплив поза вікном IO бекапу'],
          ['Головний мережевий ризик', 'Хвостова затримка/джитер зупиняє БД ERP', 'Брак смуги породжує відставання RPO', 'Пропуски вікон знімків під час заторів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Час коміту БД TENANT-ERP підскочив із 1.8 мс до 14 мс одразу після планових робіт на DCI-CARRIER-A',
          causes: [
            'Синхронна реплікація перейшла на `DCI-CARRIER-B` або на резервний MPLS-маршрут із більшою оптичною довжиною/RTT.',
            'Масив лишився в синхронному режимі на довшому шляху, додаючи ~12 мс RTT до кожного запису БД.'
          ],
          resolution: [
            'Перевірте активний шлях DCI через `traceroute` та вимірювання RTT; підтвердьте відновлення `DCI-CARRIER-A`.',
            'Якщо RTT > 5 мс тримається, узгодьте зі storage-командою тимчасовий перехід `ARRAY-ALPHA-01` в асинхронний режим до повернення короткої оптики.'
          ]
        },
        {
          symptom: 'Асинхронна реплікація на DR-GAMMA відстає від RPO 15 хв, хоча 10G інтерфейс DCI завантажений у середньому лише на 45%',
          causes: [
            'Мікросплески або зупинки вікна TCP через обмеження MTU (1500B в ISN) чи малі буфери TCP для BDP 28 мс RTT (~33.4 MiB).',
            'Втрати пакетів у черзі best-effort змушують TCP щоразу обвалювати вікно перевантаження.'
          ],
          resolution: [
            'Перевірте наскрізний DF-bit jumbo шлях до `DR-GAMMA` та приберіть обмеження 1500B.',
            'Налаштуйте гарантовану смугу та WRED/ECN на вихідних чергах DCI й перевірте TCP window scaling (RFC 7323) на контролерах сховища.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому перемикання BGP EVPN за 1 секунду НЕ означає, що EuroForge досягнув RTO в 1 секунду?',
          a: 'B1-B2: Збіжність мережі відновлює лише транспорт пакетів; сховищам, базам даних та застосункам потрібен додатковий час на старт. Деталі Senior: RTO вимірює повний час до успішних бізнес-транзакцій. Навіть якщо `ALPHA-BGW-2` чи `BETA-BGW-2` зходяться за < 2 с, до RTO входять виявлення аварії, фенсинг, промоція LUN, перемикання NGFW/GSLB, старт ОС, відтворення журналів БД і функціональне тестування. Уточнення: Чим відрізняються RPO та WRT? RPO — допустима втрата даних до збою; WRT — час звірки даних і бізнес-перевірки після відновлення ІТ.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як затримка DCI прямо обмежує продуктивність синхронної реплікації сховища в TENANT-ERP?',
          a: 'B1-B2: Кожен синхронний запис чекає підтвердження віддаленого майданчика через DCI, сповільнюючи базу даних. Деталі Senior: У режимах `SRDF/S` або `SnapMirror Sync` масив `ARRAY-ALPHA-01` не поверне `SCSI GOOD`, доки кадр не пройде `DCI-CARRIER-A/B`, не запишеться в NVRAM `ARRAY-BETA-01` і не поверне ACK. Додавання 10 мс RTT додає 10 мс до кожного послідовного запису, обвалюючи IOPS журналів БД. Уточнення: Що станеться при перевищенні таймауту масиву? Масив перейде в async або зупинить запис хоста залежно від політики узгодженості.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому канал асинхронної реплікації до DR-GAMMA може відставати на години від RPO при середньому завантаженні інтерфейсу менше 50%?',
          a: 'B1-B2: Ліміти вікна TCP, поодинокі дропи або затиснутий MTU гальмують потоки з великою затримкою задовго до 100% завантаження порту. Деталі Senior: На каналі 28 мс RTT до `DR-GAMMA` потік 10 Gbps потребує вікна BDP ~33.4 MiB. Один tail-дроп без ECN або затиск MTU 1500B в ISN змушує TCP обвалити cwnd, ріжучи швидкість до десятків Mbps, поки дельта записів зростає. Уточнення: Які дві перевірки NX-OS це виявляють? `ping ... df-bit packet-size 9188` та лічильники втрат `show queuing interface`.',
          difficulty: 'Senior'
        },
        {
          q: 'Спроєктуйте ієрархію QoS на DCI, коли VXLAN-потоки TENANT-ERP, синхронний I/O SRDF/S та масова SRDF/A реплікація ділять DCI-CARRIER-A і DCI-CARRIER-B.',
          a: 'B1-B2: Поставте службовий трафік першим, sync-сховище другим із гарантованою малою затримкою, а масовий async обмежте так, щоб не задушити інші класи. Деталі Senior: BGP/BFD/OSPF (`CS6`) спрямуйте в обмежений полісером строгий пріоритет (`PQ`), синхронну реплікацію (`EF`/`AF41`) — у виділену низьколатентну чергу без раннього скидання, транзакційний VXLAN (`AF31/AF21`) — у зважену смугу, а масовий `SRDF/A` і бекапи (`AF11/Default`) — у чергу з WRED/ECN та стелею пропускної здатності. Уточнення: Чому не можна давати нелімітований PQ масовим сховищам? Сплеск наздоганяння задушить BGP Keepalives і покладе EVPN control plane.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок смуги DCI EuroForge, BDP та бюджету Sync-затримки',
        objectives: [
          'Обчислити точний Bandwidth-Delay Product (BDP) і штраф затримки запису для лінків DCI EuroForge',
          'Перевірити jumbo MTU та ізоляцію черг QoS на інтерфейсах DCI BGW NX-OS'
        ],
        steps: [
          'Розрахуйте BDP для каналу 10 Gbps від `DC-ALPHA` до `DR-GAMMA` при 28 мс RTT і визначте мінімальне вікно TCP.',
          'Оцініть падіння IOPS однопотокового журналу `TENANT-ERP` при переході з 2.8 мс DCI на резервний шлях MPLS 18 мс.',
          'Розберіть симульовані команди `show queuing interface` та `ping ... df-bit` для підтвердження відсутності фрагментації й дропів.'
        ]
      }
    },
    {
      title: 'RTO, RPO, synchroniczna i asynchroniczna replikacja pamięci masowej oraz limity pasma/opóźnień DCI',
      designBrief:
        'Przełóż kontrakty biznesowe RPO i RTO na budżety opóźnień optycznych DCI, obliczenia Bandwidth-Delay Product (BDP), izolację QoS oraz ograniczenia replikacji synchronicznej i asynchronicznej w EuroForge.',
      overview:
        'Kontrakty ciągłości działania definiują **RPO (Recovery Point Objective)** — maksymalny akceptowalny wiek utraconych transakcji — oraz **RTO (Recovery Time Objective)** — łączny czas od awarii do zweryfikowanego przywrócenia usług użytkownikom. Osiągnięcie RPO = 0 wymaga **synchronicznej replikacji pamięci masowej** (`SRDF/S`, `SRDF/Metro` lub `SnapMirror Sync`) między `ARRAY-ALPHA-01` i `ARRAY-BETA-01`, gdzie każdy zapis czeka na potwierdzenie przez DCI. Ponieważ światło we włóknie jednomodowym biegnie ok. 5 us/km (~10 us RTT/km), każda 1 ms RTT DCI bezpośrednio wydłuża zapis bazy danych o 1 ms. Natomiast **replikacja asynchroniczna** do `DR-GAMMA` (~28 ms RTT) chroni zapis aplikacji przed dystansem, lecz wprowadza niezerowe RPO i generuje skoki nadrabiania na DCI przy braku odpowiedniego pasma, BDP oraz QoS.',
      keyConcepts: [
        {
          term: 'RPO vs RTO vs WRT (Work Recovery Time)',
          detail: 'Inżynierowie sieciowi często mylą czas przełączenia BGP (~1–3 s) z **RTO**. Rzeczywiste RTO to `Wykrycie + Decyzja/Fencing + Promocja macierzy + Przełączenie sieci/NGFW/GSLB + Odbudowa OS/BD + Testy akceptacyjne (WRT)`. Konwergencja EVPN w 2 sekundy i tak da RTO rzędu 45 minut, jeśli odtwarzanie dziennika bazy zajmie 40 minut.'
        },
        {
          term: 'Replikacja synchroniczna i budżet optyczny RTT (< 5 ms)',
          detail: 'W `SRDF/S` lub `SnapMirror Sync` macierz `ARRAY-ALPHA-01` buforuje zapis, wysyła go przez DCI do `ARRAY-BETA-01` i czeka na potwierdzenie NVRAM przed zwrotem `SCSI GOOD` do `TENANT-ERP`. EuroForge utrzymuje `DCI-CARRIER-A` (2.8 ms RTT) i `DCI-CARRIER-B` (3.4 ms RTT); przekroczenie ~5–8 ms wstrzymuje zapisy lub wymusza tryb asynchroniczny.'
        },
        {
          term: 'Replikacja asynchroniczna i Bandwidth-Delay Product (BDP)',
          detail: 'Do `DR-GAMMA` (28 ms RTT) `ARRAY-ALPHA-01` potwierdza zapisy lokalnie i wysyła cykle delta (`SRDF/A` co 15–60 s). Pasmo DCI musi pokryć **szczytowe tempo zmian + 30% zapasu nadrabiania**, a replikacja IP/TCP wymaga buforowania `BDP = Bandwidth x RTT` (10 Gbps przy 28 ms = `35 MB` w locie) oraz czystego MTU 9216 bez strat.'
        },
        {
          term: 'Priorytetowa izolacja QoS: ochrona pamięci masowej i EVPN Control Plane',
          detail: 'Gdy ruch VXLAN `TENANT-ERP`, migracje VM i replikacja współdzielą `DCI-CARRIER-A/B`, niekontrolowany backup powoduje bufferbloat, podnosi RTT i zrywa timery `SRDF/S` lub BGP BFD. Polityka QoS musi rezerwować ścisły priorytet dla BGP/BFD, kolejkę niskich opóźnień dla sync storage oraz kształtowanie WRED/ECN dla masowej replikacji async.'
        }
      ],
      architectureDetails: [
        {
          title: 'Matematyka opóźnień i buforów dla replikacji Sync vs Async',
          detail: [
            'Budżet optyczny i BDP w EuroForge:',
            '```',
            'Metro Sync (DC-ALPHA <-> DC-BETA):',
            '  DCI-CARRIER-A: ~280 km trasa => ~2.8 ms RTT (Sync OK, cel <= 5 ms)',
            '  DCI-CARRIER-B: ~340 km trasa => ~3.4 ms RTT (Sync OK, +0.6 ms asymetryczny jitter)',
            '  Uwaga: przekierowanie na zapasowy WAN (> 10 ms RTT) => zawieszenie Sync I/O!',
            '',
            'Regional Async (DC-ALPHA -> DR-GAMMA):',
            '  Ścieżka WAN/ISN: ~2,800 km => ~28 ms RTT',
            '  BDP @ 10 Gbps  : 10e9 bps * 0.028 s / 8 = 35,000,000 bajtów (~33.4 MiB okno)',
            '  Szczytowa delta: 3.2 Gbps zapisów ERP/OT => min. 5 Gbps gwarantowanej klasy DCI',
            '```'
          ].join('\n')
        },
        {
          title: 'Wymóg niezależnego świadka kworum dla synchronicznej macierzy',
          detail:
            'W macierzy active/active (`SRDF/Metro` lub `MetroCluster`), jeśli oba łącza `DCI-CARRIER-A/B` pękną przy działającym zasilaniu obu DC, jedna macierz musi pozostać online, a druga natychmiast zablokować swoje LUN-y przed zapisami split-brain. Ten arbiter (witness) MUSI znajdować się w trzecim niezależnym ośrodku (`DR-GAMMA`) dostępnym ścieżką rozłączną z `DCI-CARRIER-A/B`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie kieruj synchronicznej replikacji (`ARRAY-ALPHA-01 <-> ARRAY-BETA-01`) zapasową ścieżką przekraczającą limit RTT dostawcy macierzy (5 ms dla SLA `TENANT-ERP`) bez wcześniejszego przełączenia na tryb asynchroniczny i nie dopuszczaj fragmentacji jumbo ani niekolejkowanych kopii zapasowych na łączach sync I/O.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianą znakowania QoS DCI lub ścieżek optycznych wykonaj `checkpoint pre-dci-qos` na BGW, potwierdź stan replikacji `Synchronized` i wdrażaj polityki najpierw na `DCI-CARRIER-B`, zostawiając `DCI-CARRIER-A` bez zmian. Gdy RTT lub odrzucenia w kolejkach wzrosną (`show policy-map interface`), natychmiast usuń `service-policy`.'
        },
        { term: 'Deterministyczne wycofanie (Rollback)', title: 'Deterministyczne wycofanie (Rollback)', detail: 'Wycofanie (rollback): wstrzymaj zmiany QoS/limitów pasma replikacji i przywróć polityki priorytetyzacji DCI z checkpointu, jeśli rośnie opóźnienie zapisów `SRDF/S`.' }
      ],
      cliTitles: [
        'Audyt kolejek QoS DCI, ECN/WRED i priorytetu Control Plane na ALPHA-BGW-1 (Simulated evidence)',
        'Walidacja ścieżki Jumbo MTU (9216B) i stabilności BFD na łączach DCI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show queuing interface ethernet 1/1` potwierdza zero odrzuceń tail-drop w kolejkach control plane i sync storage, `ping ... df-bit packet-size 9188` przechodzi 20/20 bez fragmentacji, a `show bfd neighbors` wykazuje stabilną subsekundową detekcję przez `DCI-CARRIER-A/B` z RTT < 3.5 ms.',
      comparisonTable: {
        title: 'Tryby replikacji pamięci masowej vs wymagania sieciowe DCI w EuroForge',
        headers: ['Parametr inżynierski', 'Synchroniczna (SRDF/S / Metro)', 'Asynchroniczna (SRDF/A / SnapMirror)', 'Zimny backup / Niezmienne repozytorium'],
        rows: [
          ['Para EuroForge', 'DC-ALPHA <-> DC-BETA', 'DC-ALPHA -> DR-GAMMA', 'DC-ALPHA/BETA -> DR-GAMMA Vault'],
          ['Osiągalne RPO', '0 (zero utraty zatwierdzonych danych)', 'Od sekund do 15 minut', 'Godziny (harmonogram godzinowy/dobowy)'],
          ['Maks. tolerancja RTT DCI', '<= 5 ms (silna wrażliwość I/O)', '25–100+ ms (buforowanie BDP)', 'Nieistotne (wsadowy transfer TCP/S3)'],
          ['Wpływ na opóźnienie zapisu', 'Bezpośrednio dodaje RTT DCI do każdego zapisu', 'Brak bezpośredniego wpływu (lokalny NVRAM)', 'Brak poza obciążeniem IO backupu'],
          ['Główne ryzyko sieciowe', 'Opóźnienie ogonowe/jitter zatrzymuje BD ERP', 'Wyczerpanie pasma wydłuża opóźnienie RPO', 'Przekroczenie okna migawek przy przeciążeniu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Czasy zatwierdzania bazy TENANT-ERP skaczą z 1.8 ms do 14 ms bezpośrednio po pracach na DCI-CARRIER-A',
          causes: [
            'Cała replikacja synchroniczna przeszła na `DCI-CARRIER-B` lub zapasową ścieżkę MPLS o większej długości optycznej/RTT.',
            'Macierz pozostała w trybie synchronicznym na dłuższym torze, dodając ~12 ms RTT do każdego zapisu bazy danych.'
          ],
          resolution: [
            'Sprawdź aktywną ścieżkę DCI przez `traceroute` oraz pomiary RTT; potwierdź przywrócenie `DCI-CARRIER-A`.',
            'Jeśli RTT > 5 ms się utrzymuje, skoordynuj z zespołem Storage tymczasowe przejście `ARRAY-ALPHA-01` w tryb asynchroniczny.'
          ]
        },
        {
          symptom: 'Replikacja asynchroniczna do DR-GAMMA nie wyrabia celu RPO 15 min mimo że łącze DCI 10G ma średnie obciążenie tylko 45%',
          causes: [
            'Mikro-skoki lub dławienie okna TCP przez zaniżone MTU (1500B w ISN) albo zbyt małe bufory TCP dla BDP przy 28 ms RTT (~33.4 MiB).',
            'Utraty pakietów w domyślnej kolejce best-effort wymuszają ciągłe obcinanie okna przeciążenia TCP.'
          ],
          resolution: [
            'Przetestuj ścieżkę DF-bit jumbo przez ISN do `DR-GAMMA` i usuń wąskie gardło 1500B.',
            'Przypisz dedykowane pasmo oraz WRED/ECN na kolejkach wyjściowych DCI i zweryfikuj skalowanie okna TCP (RFC 7323) na macierzy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełączenie BGP EVPN w 1 sekundę NIE oznacza, że EuroForge osiągnęło RTO równe 1 sekundzie?',
          a: 'B1-B2: Konwergencja sieci przywraca tylko ścieżki pakietów; macierze, bazy danych i aplikacje potrzebują dodatkowego czasu na start. Szczegóły Senior: RTO liczy pełny czas od awarii do poprawnych transakcji biznesowych. Nawet gdy `ALPHA-BGW-2` lub `BETA-BGW-2` przełączą EVPN w < 2 s, RTO obejmuje detekcję, fencing, promocję LUN, konwergencję NGFW/GSLB, rozruch OS, odtwarzanie dzienników BD i testy akceptacyjne. Uzupełnienie: Czym różnią się RPO i WRT? RPO to dopuszczalna utrata danych przed awarią; WRT to czas uzgadniania danych i testów po naprawie IT.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak opóźnienie DCI bezpośrednio ogranicza wydajność synchronicznej replikacji pamięci masowej w TENANT-ERP?',
          a: 'B1-B2: Każdy zapis synchroniczny czeka na potwierdzenie ze zdalnego ośrodka przez DCI, spowalniając bazę danych. Szczegóły Senior: W `SRDF/S` lub `SnapMirror Sync` macierz `ARRAY-ALPHA-01` nie zwróci `SCSI GOOD`, dopóki ramka nie przejdzie `DCI-CARRIER-A/B`, nie trafi do NVRAM `ARRAY-BETA-01` i nie wróci ACK. Dodatkowe 10 ms RTT dodaje 10 ms do każdego sekwencyjnego zapisu, załamując IOPS dzienników zatwierdzania. Uzupełnienie: Co się dzieje po przekroczeniu limitu czasu macierzy? Macierz zawiesza tryb sync lub blokuje I/O hosta zależnie od polityki spójności.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego łącze replikacji asynchronicznej do DR-GAMMA może spóźniać się o godziny względem RPO, gdy średnie obciążenie portu wynosi poniżej 50%?',
          a: 'B1-B2: Limity okna TCP, straty pakietów lub przycięte MTU dławią przepływy o wysokim opóźnieniu na długo przed wysyceniem łącza. Szczegóły Senior: Na ścieżce 28 ms RTT do `DR-GAMMA` przepływ 10 Gbps potrzebuje okna BDP ~33.4 MiB. Pojedynczy tail-drop bez ECN albo zacisk MTU 1500B w ISN zmusza TCP do cięcia cwnd do dziesiątek Mbps, podczas gdy przyrosty zapisu narastają. Uzupełnienie: Które dwie komendy NX-OS to diagnozują? `ping ... df-bit packet-size 9188` oraz liczniki odrzuceń `show queuing interface`.',
          difficulty: 'Senior'
        },
        {
          q: 'Zaprojektuj hierarchię QoS dla DCI, gdy ruch VXLAN TENANT-ERP, synchroniczne I/O SRDF/S i masowa replikacja SRDF/A współdzielą DCI-CARRIER-A oraz DCI-CARRIER-B.',
          a: 'B1-B2: Daj najwyższy priorytet ruchowi sterującemu, następnie sync storage z gwarancją niskich opóźnień, a masowy async ogranicz tak, by nie zagłodził pozostałych klas. Szczegóły Senior: Skieruj BGP/BFD/OSPF (`CS6`) do limitowanej kolejki ścisłego priorytetu (`PQ`), synchroniczną replikację (`EF`/`AF41`) do niskoopóźnieniowej kolejki gwarantowanej, transakcyjny VXLAN (`AF31/AF21`) do pasma ważonego, a masowy `SRDF/A` i backupy (`AF11/Default`) do kolejki z WRED/ECN i limitem pasma. Uzupełnienie: Dlaczego unikać nielimitowanego PQ dla pamięci masowej? Skok nadrabiania zagłodzi BGP Keepalives i położy EVPN control plane.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór pasma DCI EuroForge, BDP i budżetów opóźnień Sync',
        objectives: [
          'Obliczyć dokładny Bandwidth-Delay Product (BDP) oraz narzut opóźnienia zapisu dla łączy DCI EuroForge',
          'Zweryfikować jumbo MTU oraz izolację kolejek QoS na interfejsach DCI BGW NX-OS'
        ],
        steps: [
          'Oblicz BDP dla łącza 10 Gbps między `DC-ALPHA` i `DR-GAMMA` przy 28 ms RTT oraz wyznacz minimalny rozmiar okna TCP.',
          'Policz spadek IOPS jednowątkowego zapisu `TENANT-ERP` po przeniesieniu z 2.8 ms DCI na zapasowy tor MPLS 18 ms.',
          'Przeanalizuj symulowane komendy `show queuing interface` i `ping ... df-bit`, potwierdzając brak fragmentacji i odrzuceń.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. ms5d2c-dr-app-dns-lb-fw-deps
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-app-dns-lb-fw-deps',
    {
      title: 'Не-мережеві залежності: DNS/GSLB, балансувальники, стан NGFW та готовність БД (Здорова мережа != Відновлений застосунок)',
      designBrief:
        'Доведіть, чому 100% досяжність BGP EVPN не гарантує відновлення сервісу, і спроєктуйте узгоджене керування DNS/GSLB, інʼєкцію RHI балансувальників, симетрію NGFW та готовність БД/IAM у EuroForge.',
      overview:
        'Фундаментальний принцип старшої інженерії: **здорова мережа не дорівнює відновлюваному застосунку**. Коли `DC-ALPHA` виходить з ладу, `BETA-BGW-1/2` та `ISN-RS-1/2` можуть зійтися по EVPN Type-2 і Type-5 менше ніж за 2 секунди — та `TENANT-ERP` і `TENANT-OT-WMS` лишаться недоступними для заводів EuroForge. Наскрізне відновлення залежить від позамережевого ланцюга: **GSLB/DNS** має перенаправити клієнтів без пасток кешування TTL; **ADC/балансувальники** у `DC-BETA` повинні пройти перевірки L7 й інʼєктувати `/32` VIP через **RHI**; **`FW-BETA-HA`** мусить мати актуальні політики без скидання асиметричних сесій; а **БД, AD, PKI та KMS** мають приймати запис.',
      keyConcepts: [
        {
          term: 'Перевірки GSLB проти реальності кешування рекурсивних DNS',
          detail: 'GSLB опитує VIP у `DC-ALPHA` (`10.100.50.10`) і `DC-BETA` (`10.200.50.10`). Встановлення DNS TTL 10 секунд не гарантує перемикання за 10 с: корпоративні DNS-форвардери та JVM (`networkaddress.cache.ttl`) часто ігнорують малі TTL або кешують IP назавжди, утримуючи клієнтів на мертвому `DC-ALPHA`.'
        },
        {
          term: 'Route Health Injection (RHI) на ADC та ризики Anycast VIP',
          detail: 'Замість самого DNS балансувальники можуть інʼєктувати **Anycast VIP** (`10.254.50.50/32`) на Border Leaf через BGP, лише коли пул проходить L7-пробу. RHI усуває затримки кешу DNS, але потребує глибинної L7-перевірки, щоб ADC не рекламував VIP при мертвій БД.'
        },
        {
          term: 'Стан сесій NGFW та асиметричні дропи при поверненні',
          detail: '`FW-ALPHA-HA` і `FW-BETA-HA` — незалежні кластери; ніколи не розтягуйте синхронізацію стану міжмережевого екрана через DCI. Натомість привʼязуйте повернення симетрично (через окремий SNAT кластера або локальні метрики Type-5), щоб `FW-BETA-HA` не отримував пакети `ACK` без попереднього `SYN`.'
        },
        {
          term: 'Ланцюг готовності БД, IAM та спільних сервісів',
          detail: '`TENANT-ERP` залежить від промоції Primary БД у Read-Write, а `TENANT-ERP` і `TENANT-OT-WMS` залежать від `TENANT-SHARED` (`L3VNI 50300`) для Kerberos, LDAPS, OCSP/CRL, NTP і KMS-ключів. Без локальної репліки DC/KMS у `DC-BETA` вхід ламається при 0% втрат пакетів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Стек залежностей відновлення застосунків',
          detail: [
            'Послідовність залежностей (знизу догори):',
            '```',
            '[Рівень 5: Бізнес-приймання] -> Коміт замовлення ERP + скан OT-WMS успішні',
            '[Рівень 4: Застосунок і БД] -> БД у R/W + пул JVM очищено + Auth/KMS OK',
            '[Рівень 3: Безпека та ADC]  -> FW-BETA-HA політика/SNAT OK + L7 проба -> RHI /32',
            '[Рівень 2: DNS / GSLB]       -> GSLB знімає 10.100.50.10, видає 10.200.50.10',
            '[Рівень 1: EVPN Multi-Site]  -> BETA-BGW-1/2 Type-5 та Anycast VIP 10.200.255.200 Up',
            '*Увага: Рівень 1 зелений + Рівні 2/3/4 червоні = повний простій сервісу*',
            '```'
          ].join('\n')
        },
        {
          title: 'Посайтовий SNAT та вирівнювання метрик на FW-BETA-HA',
          detail:
            'Щоб виключити асиметричні дропи NGFW під час часткового перемикання чи розтягнутого `L2VNI 30110`, EuroForge призначає окремі пули **SNAT** на `FW-ALPHA-HA` (`10.100.245.0/24`) та `FW-BETA-HA` (`10.200.245.0/24`), гарантуючи повернення трафіку в той самий кластер, що створив сесію.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вмикайте ADC Route Health Injection (`RHI`) лише на ICMP-пінгу й не дозволяйте ADC в `DC-BETA` анонсувати VIP, доки його БД перебуває в read-only standby. Хибнопозитивний RHI перенаправляє трафік у неготовий майданчик із помилками HTTP 503.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Тримайте готові ручні профілі GSLB (`Force-DC-ALPHA` / `Force-DC-BETA`), збережіть `checkpoint pre-rhi-cutover` на Border Leaf перед пірингом з ADC/FW та налаштуйте вхідні `prefix-list` / `route-map` обмежувачі. При збої L7-тестів у `DC-BETA` вимкніть BGP RHI сусіда ADC (`shutdown`) і поверніть ваги GSLB за 30 секунд.'
        }
      ],
      cliTitles: [
        'Перевірка інʼєкції BGP RHI на Border Leaf та поширення Type-5 у TENANT-ERP (Simulated evidence)',
        'Налаштування вхідного фільтра RHI та локального пріоритету на Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast vrf TENANT-ERP 10.254.50.50/32` показує VIP від ADC `10.200.50.250` із `local-preference 200`, `show bgp l2vpn evpn route-type 5` підтверджує експорт Type-5 у `DC-BETA` та ISN, а `maximum-prefix 64 80` захищає від помилкової інʼєкції таблиці.',
      comparisonTable: {
        title: 'Механізми перемикання застосунків і типові пастки в майданчиках EuroForge',
        headers: ['Рівень залежності', 'Основний механізм', 'Типова збіжність', 'Тиха пастка (Мережа зелена, застосунок лежить)'],
        rows: [
          ['DNS / GSLB', 'Динамічні A-записи (`10.100.50.x` проти `10.200.50.x`)', '10 с – 15 хв (залежно від резолвера)', 'JVM або філіальний DNS ігнорує TTL 10 с і кешує старий IP'],
          ['ADC RHI VIP', 'Інʼєкція BGP `/32` при проходженні L7', '1 с – 5 с (BGP + BFD)', 'L3/TCP проба зелена, поки бекенд БД у режимі read-only'],
          ['Stateful NGFW', 'Окремі `FW-ALPHA-HA` / `FW-BETA-HA` + SNAT', '1 с – 3 с (локальна HA)', 'Асиметричне повернення бʼє в інший FW без запису TCP SYN'],
          ['TENANT-SHARED IAM', 'Локальні репліки AD/LDAPS/KMS/PKI у кожному ЦОД', 'Миттєво локально; збій без репліки', 'Прострочений CRL або недоступний KMS блокує TLS попри ping OK']
        ]
      },
      troubleshooting: [
        {
          symptom: 'DC-ALPHA ізольований, GSLB DC-BETA видає 10.200.50.10, але сканери складів у TENANT-OT-WMS далі бʼються в 10.100.50.10',
          causes: [
            'Проміжні сервіси OT-WMS закешували IP `DC-ALPHA` у JVM (`networkaddress.cache.ttl=-1`).',
            'Локальні DNS-форвардери заводів примусово підняли мінімальний TTL вище за 15 секунд GSLB.'
          ],
          resolution: [
            'Очистьте локальні DNS-кеші на шлюзах OT-WMS і закріпіть `networkaddress.cache.ttl=15` у конфігурації JVM.',
            'Для критичних сервісів із жорстким RTO перейдіть на BGP Anycast VIP RHI із глибокою L7-пробою БД.'
          ]
        },
        {
          symptom: 'Клієнти досягають VIP TENANT-ERP у DC-BETA, SYN доходить до сервера, але зʼєднання рветься на FW-BETA-HA',
          causes: [
            'Зворотний трафік із розтягнутого `L2VNI 30110` йде через маршрут за замовчуванням у бік `DC-ALPHA` (`FW-ALPHA-HA`), створюючи асиметрію.',
            '`FW-BETA-HA` скидає пакети без наявного запису сесії.'
          ],
          resolution: [
            'Увімкніть посайтовий SNAT (`10.200.245.0/24`) на `FW-BETA-HA` або вирівняйте `local-preference` маршруту `0.0.0.0/0` локально в `DC-BETA`.',
            'Перевірте `show ip route vrf TENANT-ERP` на Leaf у `DC-BETA`, щоб вихід вказував на `FW-BETA-HA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 2-секундна збіжність BGP EVPN Multi-Site не гарантує, що TENANT-ERP відновиться за 2 секунди?',
          a: 'B1-B2: Застосунки залежать також від DNS/GSLB, балансувальників, міжмережевих екранів і баз даних, які перемикаються довше або падають окремо. Деталі Senior: EVPN відновлює лише доставку IP-пакетів. Сесії клієнтів однаково падають, якщо кеші DNS/JVM вказують на `DC-ALPHA`, ADC анонсує VIP при read-only БД, `FW-BETA-HA` дропає асиметричні TCP-потоки або недоступні KMS/AD у `TENANT-SHARED`. Уточнення: Яка метрика вимірює повне відновлення до бізнес-роботи? RTO.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому операційна небезпека використання лише ICMP-перевірки на ADC, який інʼєктує Anycast VIP через BGP RHI?',
          a: 'B1-B2: VIP лишається анонсованим як здоровий, навіть коли веб-сервер або база даних не працюють. Деталі Senior: ICMP-пінг або перевірка TCP SYN проходять, доки живий мережевий стек ОС, тож ADC далі інʼєктує `/32` Type-5 у EVPN Multi-Site, затягуючи користувачів на помилки HTTP 503 чи read-only БД. Уточнення: Що має перевіряти RHI натомість? Синтетичну L7-пробу, що підтверджує read-write статус БД і звʼязок із KMS/IAM.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як запобігти дропам stateful NGFW, коли навантаження розтягнуті між DC-ALPHA та DC-BETA на L2VNI 30110?',
          a: 'B1-B2: Примусово спрямовуйте обидва напрямки кожного потоку через один і той самий кластер міжмережевого екрана за допомогою посайтового SNAT або симетричних метрик. Деталі Senior: Ніколи не розтягуйте state-sync NGFW через міжмайданчиковий DCI. Замість цього налаштуйте окремі SNAT-пули на `FW-ALPHA-HA` і `FW-BETA-HA` та закріпіть локальний `0.0.0.0/0` Type-5 із вищим `local-preference` у кожному ЦОД. Уточнення: Де має стояти захист `TENANT-SHARED`? Локально в кожному ЦОД або на детермінованому Border Leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Філіальний завод у TENANT-OT-WMS усе ще стукає в мертвий DC-ALPHA через 20 хвилин після переведення GSLB на DC-BETA. Опишіть дерево пошуку причини.',
          a: 'B1-B2: Перевірте кеш DNS у JVM клієнта, локальний кеш ОС, перевизначення TTL на філіальному DNS-форвардері та довгі пули TCP-зʼєднань. Деталі Senior: Перевірте 4 рівні: (1) Java `networkaddress.cache.ttl`, зафіксований безкінечно при старті, (2) філіальні DNS-сервери з примусовою підлогою TTL 300–1800 с, (3) постійні HTTP keep-alive або промислові сокети ПЛК, що не закриваються без таймауту, (4) статичні записи `/etc/hosts`. Уточнення: Як прибрати залежність від DNS TTL для критичних шлюзів OT? Через BGP Anycast VIP RHI з L7-гейтами.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит наскрізного ланцюга залежностей поза EVPN Type-5',
        objectives: [
          'Простежити збій перемикання, де маршрутизація EVPN Type-2/Type-5 здорова на 100%, а ERP не працює',
          'Спроєктувати захисні гейти L7 RHI + SNAT + GSLB проти кешування DNS та асиметрії NGFW'
        ],
        steps: [
          'Розберіть конфігурацію BGP RHI на Border Leaf у `DC-BETA` та простежте роль префікс-листа `PL-ERP-RHI-VIPS`.',
          'Простежте TCP 3-way handshake через `FW-BETA-HA`, коли сервер має маршрут за замовчуванням у бік `DC-ALPHA` — визначте дропнутий пакет.',
          'Складіть 5-пунктний чекліст готовності: GSLB, L7 RHI, SNAT/політики `FW-BETA-HA`, `TENANT-SHARED` AD/KMS і блокування БД R/W.'
        ]
      }
    },
    {
      title: 'Zależności pozasieciowe: DNS/GSLB, Load Balancery, stan NGFW i gotowość BD (Zdrowa sieć != Odzyskana aplikacja)',
      designBrief:
        'Udowodnij, dlaczego 100% osiągalności BGP EVPN nigdy nie gwarantuje odzyskania aplikacji, i zaprojektuj zsynchronizowane sterowanie DNS/GSLB, wstrzykiwanie tras RHI, symetrię NGFW oraz gotowość baz danych/IAM w EuroForge.',
      overview:
        'Fundamentalną prawdą inżynierii wieloośrodkowej jest to, że **zdrowa sieć nie równa się odzyskalnej aplikacji**. Gdy `DC-ALPHA` ulega awarii, `BETA-BGW-1/2` i `ISN-RS-1/2` mogą zbiec trasy EVPN Type-2 i Type-5 w mniej niż 2 sekundy — mimo to `TENANT-ERP` i `TENANT-OT-WMS` pozostają całkowicie niedostępne dla fabryk EuroForge. Końcowe odzyskanie zależy od łańcucha poza fabryką Nexus: **GSLB/DNS** musi przełączyć klientów bez pułapek TTL; **Load Balancery (ADC)** w `DC-BETA` muszą przejść testy L7 i wstrzyknąć trasy `/32` VIP przez **RHI**; **`FW-BETA-HA`** musi utrzymywać poprawne polityki bez zrzucania asymetrycznych sesji TCP; a **bazy danych, AD, PKI i KMS** muszą przyjmować zapisy.',
      keyConcepts: [
        {
          term: 'Sondy GSLB vs rzeczywistość buforowania rekurencyjnego DNS',
          detail: 'GSLB monitoruje adresy VIP w `DC-ALPHA` (`10.100.50.10`) i `DC-BETA` (`10.200.50.10`). Ustawienie 10-sekundowego TTL w DNS nie gwarantuje przełączenia w 10 s: korporacyjne forwardery DNS oraz JVM (`networkaddress.cache.ttl`) często wymuszają wyższe minimalne TTL lub cache bezterminowy, utrzymując klientów na martwym `DC-ALPHA`.'
        },
        {
          term: 'Route Health Injection (RHI) na ADC oraz ryzyko Anycast VIP',
          detail: 'Zamiast samego DNS, ADC mogą wstrzykiwać **Anycast VIP** (`10.254.50.50/32`) do Border Leaf przez BGP tylko wtedy, gdy pula przejdzie sondę L7. RHI omija buforowanie DNS, ale wymaga głębokich sond L7, aby ADC nie rozgłaszał VIP przy martwej bazie danych.'
        },
        {
          term: 'Synchronizacja stanu NGFW i asymetryczne odrzucenia powrotne',
          detail: '`FW-ALPHA-HA` i `FW-BETA-HA` są niezależnymi klastrami — nigdy nie rozciągaj synchronizacji sesji zapory przez DCI. Zamiast tego przypinaj ruch powrotny symetrycznie per ośrodek (przez odrębny SNAT klastra lub lokalne metryki Type-5), aby `FW-BETA-HA` nie otrzymywał pakietów `ACK` bez początkowego `SYN`.'
        },
        {
          term: 'Łańcuch gotowości baz danych, IAM i usług współdzielonych',
          detail: '`TENANT-ERP` wymaga promocji głównej bazy danych do Read-Write, a `TENANT-ERP` i `TENANT-OT-WMS` polegają na `TENANT-SHARED` (`L3VNI 50300`) dla Kerberos, LDAPS, OCSP/CRL, NTP i kluczy KMS. Brak lokalnej repliki DC/KMS w `DC-BETA` blokuje logowania mimo 0% strat pakietów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Stos zależności odzyskiwania aplikacji',
          detail: [
            'Sekwencja zależności (od dołu do góry):',
            '```',
            '[Warstwa 5: Akceptacja biznesowa] -> Zatwierdzenie zlecenia ERP + skan OT-WMS OK',
            '[Warstwa 4: Aplikacja i BD]       -> BD w R/W + pula JVM wyczyszczona + Auth/KMS OK',
            '[Warstwa 3: Bezpieczeństwo i ADC] -> FW-BETA-HA polityka/SNAT OK + sonda L7 -> RHI /32',
            '[Warstwa 2: DNS / GSLB]           -> GSLB wycofuje 10.100.50.10, podaje 10.200.50.10',
            '[Warstwa 1: EVPN Multi-Site]      -> BETA-BGW-1/2 Type-5 oraz Anycast VIP 10.200.255.200 Up',
            '*Uwaga: Warstwa 1 zielona + Warstwy 2/3/4 czerwone = całkowita awaria aplikacji*',
            '```'
          ].join('\n')
        },
        {
          title: 'Per-ośrodkowy SNAT i wyrównanie metryk tras na FW-BETA-HA',
          detail:
            'Aby zapobiec asymetrycznym odrzuceniom stanu zapory podczas częściowego przełączenia lub migracji w rozciągniętym `L2VNI 30110`, EuroForge stosuje odrębne pule **SNAT** na `FW-ALPHA-HA` (`10.100.245.0/24`) i `FW-BETA-HA` (`10.200.245.0/24`), gwarantując powrót ruchu do tego samego klastra NGFW, który otworzył sesję.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie włączaj Route Health Injection (`RHI`) wyłącznie na bazie monitora ICMP i nie pozwalaj ADC w `DC-BETA` rozgłaszać adresu VIP, dopóki baza danych jest tylko do odczytu. Fałszywie dodatni RHI wciąga ruch produkcyjny w błędy HTTP 503.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj gotowe profile ręczne GSLB (`Force-DC-ALPHA` / `Force-DC-BETA`), zachowaj `checkpoint pre-rhi-cutover` na Border Leaf przed sąsiedztwem z ADC/FW oraz skonfiguruj filtry wejściowe `prefix-list` / `route-map`. W razie awarii testów L7 wyłącz sesję BGP RHI do ADC (`shutdown`) i przywróć wagi GSLB w 30 sekund.'
        }
      ],
      cliTitles: [
        'Weryfikacja wstrzykiwania BGP RHI na Border Leaf i propagacji Type-5 w TENANT-ERP (Simulated evidence)',
        'Konfiguracja wejściowej mapy RHI i metryki lokalnej na Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast vrf TENANT-ERP 10.254.50.50/32` wykazuje VIP z ADC `10.200.50.250` z `local-preference 200`, `show bgp l2vpn evpn route-type 5` potwierdza eksport Type-5 do `DC-BETA` i ISN, a `maximum-prefix 64 80` blokuje przypadkowe przepełnienie tablicy.',
      comparisonTable: {
        title: 'Mechanizmy przełączania aplikacji i tryby cichych awarii w EuroForge',
        headers: ['Warstwa zależności', 'Główny mechanizm', 'Typowa konwergencja', 'Cicha pułapka (Sieć zielona, aplikacja leży)'],
        rows: [
          ['DNS / GSLB', 'Dynamiczne rekordy A (`10.100.50.x` vs `10.200.50.x`)', '10 s – 15 min (zależnie od resolvera)', 'JVM lub lokalny DNS ignoruje TTL 10 s i trzyma stary IP'],
          ['ADC RHI VIP', 'Wstrzyknięcie BGP `/32` po przejściu L7', '1 s – 5 s (BGP + BFD)', 'Sonda L3/TCP pozostaje zielona mimo bazy w trybie read-only'],
          ['Stateful NGFW', 'Niezależne `FW-ALPHA-HA` / `FW-BETA-HA` + SNAT', '1 s – 3 s (lokalne HA)', 'Asymetryczny powrót trafia w drugi FW bez wpisu TCP SYN'],
          ['TENANT-SHARED IAM', 'Lokalne repliki AD/LDAPS/KMS/PKI w każdym DC', 'Natychmiast lokalnie; awaria bez repliki', 'Wygasły CRL lub nieosiągalny KMS blokuje TLS mimo ping OK']
        ]
      },
      troubleshooting: [
        {
          symptom: 'DC-ALPHA jest odizolowane, a GSLB DC-BETA zwraca 10.200.50.10, lecz skanery magazynowe w TENANT-OT-WMS nadal łączą się z 10.100.50.10',
          causes: [
            'Usługi pośredniczące OT-WMS zbuforowały IP `DC-ALPHA` w pamięci JVM (`networkaddress.cache.ttl=-1`).',
            'Oddziałowe forwardery DNS wymusiły minimalny TTL znacznie powyżej 15 sekund GSLB.'
          ],
          resolution: [
            'Wyczyść lokalne pamięci podręczne DNS na bramkach OT-WMS i wymuś `networkaddress.cache.ttl=15` w JVM.',
            'Dla usług o krytycznym RTO przejdź na BGP Anycast VIP RHI oparty na głębokich sondach L7.'
          ]
        },
        {
          symptom: 'Klienci docierają do VIP TENANT-ERP w DC-BETA, SYN dochodzi do serwera, lecz połączenia są zrywane na FW-BETA-HA',
          causes: [
            'Ruch powrotny z rozciągniętego `L2VNI 30110` kieruje się trasą domyślną do `DC-ALPHA` (`FW-ALPHA-HA`), powodując asymetrię.',
            '`FW-BETA-HA` odrzuca pakiety pozbawione wpisu stanu sesji.'
          ],
          resolution: [
            'Włącz per-ośrodkowy SNAT (`10.200.245.0/24`) na `FW-BETA-HA` lub wyrównaj `local-preference` trasy `0.0.0.0/0` lokalnie w `DC-BETA`.',
            'Sprawdź `show ip route vrf TENANT-ERP` na przełącznikach Leaf w `DC-BETA`, potwierdzając wyjście przez `FW-BETA-HA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 2-sekundowa konwergencja BGP EVPN Multi-Site nie gwarantuje, że TENANT-ERP odzyska sprawność w 2 sekundy?',
          a: 'B1-B2: Aplikacje zależą też od DNS/GSLB, load balancerów, zapór sieciowych i baz danych, które przełączają się dłużej lub zawodzą osobno. Szczegóły Senior: EVPN przywraca wyłącznie transport pakietów IP. Połączenia nadal zawodzą, gdy bufory DNS/JVM wskazują na `DC-ALPHA`, ADC rozgłasza VIP mimo bazy read-only, `FW-BETA-HA` odrzuca asymetryczne sesje lub brakuje KMS/AD w `TENANT-SHARED`. Uzupełnienie: Która metryka mierzy pełne odzyskanie aż do użycia biznesowego? RTO.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie ryzyko operacyjne niesie stosowanie wyłącznie testu ICMP na ADC wstrzykującym Anycast VIP przez BGP RHI?',
          a: 'B1-B2: Adres VIP pozostaje rozgłaszany jako sprawny nawet wtedy, gdy serwer aplikacyjny lub baza danych nie działają. Szczegóły Senior: Ping ICMP lub TCP SYN przechodzą, dopóki działa stos sieciowy systemu, więc ADC utrzymuje prefiks `/32` Type-5 w EVPN Multi-Site, kierując ruch użytkowników na błędy HTTP 503. Uzupełnienie: Co powinno badać RHI? Syntetyczny punkt końcowy L7 potwierdzający zapis R/W w bazie oraz łączność z KMS/IAM.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak zapobiec odrzuceniom stateful NGFW, gdy obciążenia są rozciągnięte między DC-ALPHA i DC-BETA na L2VNI 30110?',
          a: 'B1-B2: Wymuś przechodzenie obu kierunków każdego przepływu przez ten sam klaster zapory, stosując SNAT per ośrodek lub symetryczne metryki tras. Szczegóły Senior: Nigdy nie rozciągaj state-sync zapór przez międzyośrodkowe DCI. Zamiast tego przypisz osobne pule SNAT na `FW-ALPHA-HA` i `FW-BETA-HA` oraz przypnij lokalne `0.0.0.0/0` Type-5 wyższym `local-preference` w każdym centrum danych. Uzupełnienie: Gdzie umieścić zaporę dla `TENANT-SHARED`? Lokalnie w każdym DC lub na deterministycznym Border Leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Fabryka w TENANT-OT-WMS nadal próbuje łączyć się z martwym DC-ALPHA 20 minut po przełączeniu GSLB na DC-BETA. Przedstaw drzewo diagnozy.',
          a: 'B1-B2: Sprawdź bufor DNS w JVM klienta, lokalny cache systemu, nadpisania TTL na oddziałowym DNS oraz długotrwałe pule połączeń TCP. Szczegóły Senior: Przeanalizuj 4 warstwy: (1) Java `networkaddress.cache.ttl` zablokowane bezterminowo przy starcie, (2) oddziałowe serwery DNS wymuszające minimalny TTL 300–1800 s, (3) stałe połączenia HTTP keep-alive lub gniazda PLC niezamykane aż do długiego timeoutu, (4) ręczne wpisy `/etc/hosts`. Uzupełnienie: Jak na stałe ominąć buforowanie DNS dla krytycznych bramek OT? Poprzez BGP Anycast VIP RHI z bramkami L7.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt pełnego łańcucha zależności poza EVPN Type-5',
        objectives: [
          'Prześledzić nieudane przełączenie, w którym routing EVPN Type-2/Type-5 jest w 100% zdrowy, a ERP nie działa',
          'Zaprojektować zabezpieczenia L7 RHI + SNAT + GSLB eliminujące cache DNS i asymetrię zapór'
        ],
        steps: [
          'Przeanalizuj konfigurację BGP RHI na Border Leaf w `DC-BETA` i opisz, jak `PL-ERP-RHI-VIPS` chroni wstrzykiwanie VIP.',
          'Prześledź TCP 3-way handshake przez `FW-BETA-HA`, gdy brama domyślna serwera nadal wskazuje na `DC-ALPHA` — wskaż odrzucany pakiet.',
          'Zbuduj 5-punktową listę kontrolną gotowości: GSLB, sonda L7 RHI, SNAT/polityki `FW-BETA-HA`, `TENANT-SHARED` AD/KMS oraz blokada BD R/W.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. ms5d2c-dr-split-brain-isolation
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-split-brain-isolation',
    {
      title: 'Ризики Split-Brain, часткова ізоляція майданчика, захист Dual-Active ERP/БД та фенсинг',
      designBrief:
        'Унеможливіть катастрофічне розходження даних dual-active при розриві DCI-CARRIER-A та DCI-CARRIER-B між DC-ALPHA і DC-BETA за допомогою свідка кворуму в DR-GAMMA, відстеження EVPN Multi-Site та фенсингу БД/сховищ.',
      overview:
        'Чистий повний блекаут майданчика значно простіше відновити, ніж **розкол мозку (split-brain)**. Коли `DCI-CARRIER-A` і `DCI-CARRIER-B` одночасно обриваються, а `DC-ALPHA` і `DC-BETA` лишаються із живленням і доступом до різних філій WAN, обидва майданчики здаються локально «здоровими». Якщо автоматизація бездумно переводить `DC-BETA` у Read-Write, поки `DC-ALPHA` теж приймає замовлення ERP і скани OT-WMS, два сайти записують конфліктні транзакції з однаковими ключами — спричиняючи **тихе розходження даних**. Захист потребує **кворуму 3 доменів відмови** (`DR-GAMMA`), **фенсингу (STONITH / маскування LUN / відкликання VIP)** до промоції та відстеження DCI на BGW.',
      keyConcepts: [
        {
          term: 'Повний розрив DCI проти часткового сірого збою (Gray Failure)',
          detail: 'При **повному розриві DCI** `DC-ALPHA` і `DC-BETA` втрачають усю звʼязність по DCI при живому локальному WAN. При **сірому збої** BGP EVPN тримається через `ISN-RS-1/2`, тоді як data plane VXLAN UDP 4789 або оптика сховищ не пропускає кадри — обманюючи наївні перевірки heartbeat.'
        },
        {
          term: 'Чому два майданчики не можуть утворити безпечний автоматичний кворум',
          detail: 'За двох вузлів (`DC-ALPHA` і `DC-BETA`) втрата звʼязку між ними математично невідрізненна від загибелі сусіда. Якщо кожен сам оголошує себе головним, при розриві DCI виникає подвійний запис. Автоматизований failover вимагає непарного **3-го свідка** в `DR-GAMMA` через незалежний канал WAN.'
        },
        {
          term: 'Фенсинг сховища та БД (обовʼязковий гейт до промоції)',
          detail: 'Перед переведенням `ARRAY-BETA-01` чи БД `TENANT-ERP` у Read-Write оркестратор мусить підтвердити **фенсинг** `DC-ALPHA`: або свідчення свідка в `DR-GAMMA`, що `DC-ALPHA` втратив оренду й заблокував LUN, або позасмугову ізоляцію вузлів `DC-ALPHA`.'
        },
        {
          term: 'Мережевий фенсинг через EVPN Tracking і відкликання WAN VIP',
          detail: 'Коли `DC-ALPHA` втрачає всі DCI-лінки (`evpn multisite dci-tracking`) або заблокований автоматикою DR, його Border Leaf/BGW зобовʼязані відкликати зовнішні WAN Anycast VIP і маршрути RHI (`track`), щоб філії не слали записи в ізольований сайт.'
        }
      ],
      architectureDetails: [
        {
          title: 'Топологія кворуму трьох доменів відмови та фенсингу',
          detail: [
            'Дерево рішень кворуму і фенсингу:',
            '```',
            '  [DC-ALPHA (Site 100)] ==== РОЗРИВ DCI-CARRIER-A/B ==== [DC-BETA (Site 200)]',
            '          |                                                   |',
            '   (Оренда втрачена?)                                (Виграв оренду свідка!)',
            '          |                                                   |',
            '          +--------- [DR-GAMMA Quorum Witness (Site 300)] ----+',
            '                     (Незалежна площина OOB / WAN)',
            '  Результат:',
            '   - DC-BETA тримає оренду свідка -> Промоція БД/VIP, режим Read-Write',
            '   - DC-ALPHA втрачає оренду -> Блокує локальні LUN + відкликає WAN VIP!',
            '```'
          ].join('\n')
        },
        {
          title: 'Ризик Split-Brain на розтягнутому L2VNI 30110',
          detail:
            'Коли `L2VNI 30110` розтягнуто між `DC-ALPHA` і `DC-BETA` зі спільним Anycast Gateway (`fabric forwarding anycast-gateway-mac`), обидва сайти мають однакові шлюзи й підмережі. При розриві DCI зовнішні маршрутизатори WAN, які досі бачать `10.100.50.0/24` з обох сайтів, розщеплять клієнтський трафік між сайтами, доки переможений сайт не відкличе зовнішні анонси Type-5.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не ставте свідка кворуму сховища всередині `DC-ALPHA` або `DC-BETA` і не налаштовуйте авто-промоцію `TENANT-ERP` у `DC-BETA` лише за втратою ICMP/BGP без підтвердження фенсингу. Без незалежного фенсингу розрив обох DCI гарантує корупцію бази даних.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час тестування тримайте STONITH у режимі підтвердження оператором, доки не перевірена резервованість шляхів до свідка `DR-GAMMA`. Зробіть `checkpoint pre-fencing-policy` перед зміною `track` і BGP `route-map`; відкат виконується через `rollback running-config checkpoint pre-fencing-policy`, утримуючи `DC-ALPHA` у Read-Only до ресинхронізації сховища.'
        }
      ],
      cliTitles: [
        'Налаштування умовного відкликання WAN VIP за DCI Tracking на ALPHA-BGW-1 (Simulated evidence)',
        'Перевірка стану EVPN Multi-Site Tracking, дублікатів MAC/IP та ознак Split-Brain (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Коли обидва маршрути до `ISN-RS-1` (`10.250.0.11/32`) та `ISN-RS-2` (`10.250.0.12/32`) зникають, `show track 100` переходить у `Down`, скидаючи умовний маршрут і припиняючи залучення зовнішніх клієнтів `TENANT-ERP` на ізольований майданчик, а `show bgp l2vpn evpn route-type 2` фіксує конфлікти MAC після відновлення DCI.',
      comparisonTable: {
        title: 'Механізми запобігання Split-Brain і фенсингу на рівнях EuroForge',
        headers: ['Рівень контролю', 'Механізм', 'Усунена загроза', 'Ризик за відсутності'],
        rows: [
          ['Масив сховищ', '3-й свідок у DR-GAMMA (`SRDF/Metro` / кворум)', 'Розрив DCI між ARRAY-ALPHA-01 і ARRAY-BETA-01', 'Обидва масиви R/W -> тиха дивергенція блоків'],
          ['Рівень БД', 'Оренда кворуму + Read-Only фенсинг до промоції', 'Мережевий розкол при живих локальних серверах', 'Конфліктні записи руйнують облік ERP'],
          ['Мережа BGW/WAN', '`dci-tracking` + умовне відкликання WAN VIP', 'Ізольований сайт усе ще притягує філії WAN', 'Користувачі пишуть у застарілий DC-ALPHA'],
          ['EVPN L2 оверлей', 'Порядковий номер мобільності та заморозка дублікатів MAC', 'Однаковий VIP/VM запущений в обох сайтах', 'Постійне флапання ARP/MAC після відновлення DCI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після відновлення DCI-CARRIER-A/B за підсумками 12-хвилинного розриву логи EVPN рясніють тривогами Duplicate MAC у L2VNI 30110',
          causes: [
            'Під час ізоляції та сама ВМ із однаковим MAC/IP працювала в `DC-ALPHA` і паралельно запустилась у `DC-BETA`.',
            'Після відновлення DCI обидва BGW почали рекламувати Type-2 MAC/IP із конкуруючими номерами послідовності.'
          ],
          resolution: [
            'Негайно зупиніть неавторитетну ВМ після перевірки власника Primary БД `TENANT-ERP`.',
            'Очистьте заморожений MAC (`clear l2route evpn mac-ip ...`) лише після підтвердження одного активного джерела.'
          ]
        },
        {
          symptom: 'DC-BETA не виконує авто-промоцію під час блекауту DC-ALPHA попри падіння всіх DCI',
          causes: [
            'Свідок кворуму в `DR-GAMMA` був недоступний із `DC-BETA` через прострочений сертифікат або блок у `TENANT-SHARED`.',
            'Запобіжник безпечно заблокував неперевірену промоцію (`fail-safe` замість `fail-open` split-brain).'
          ],
          resolution: [
            'Позасмугово підтвердьте фізичне знеструмлення `DC-ALPHA` (BMS/UPS/IPMI).',
            'Виконайте задокументований ручний обхід свідка та негайно полагодьте канал `DC-BETA <-> DR-GAMMA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що таке split-brain у багатосайтовому ЦОД і чому він часто гірший за повний блекаут?',
          a: 'B1-B2: Split-brain стається, коли два майданчики втрачають звʼязок і обидва продовжують працювати як головні, руйнуючи цілісність даних. Деталі Senior: При чистому падінні транзакції зупиняються на останній узгодженій точці (`RPO`). При split-brain — наприклад, розриві `DCI-CARRIER-A/B`, коли `DC-ALPHA` та `DC-BETA` обоє приймають записи `TENANT-ERP` — дві бази накопичують несумісні замовлення та залишки. Ручне злиття такого розходження триває днями. Уточнення: Яке правило зупиняє split-brain двох сайтів? 3-й свідок кворуму в `DR-GAMMA`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому одного EVPN Multi-Site `dci-tracking` недостатньо для захисту від split-brain з боку WAN-клієнтів?',
          a: 'B1-B2: `dci-tracking` впливає лише на DCI-інкапсуляцію BGW; зовнішні WAN-маршрутизатори ізольованого сайту все одно притягують клієнтів. Деталі Senior: Коли `ALPHA-BGW-1/2` втрачають усі лінки DCI, `dci-tracking` гасить `10.100.255.100` у бік ISN, але Border Leaf `DC-ALPHA` далі анонсують `10.100.50.0/24` чи Anycast VIP у WAN, доки умовне відстеження або автоматизація не відкличуть їх. Уточнення: Як привʼязати відкликання WAN VIP до здоровʼя DCI? Через умовний BGP `exist-map`/обʼєкти `track`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть поведінку виявлення дублікатів EVPN MAC/IP, якщо однакова ВМ працювала в обох сайтах під час обриву DCI й канали відновилися.',
          a: 'B1-B2: Обидва сайти рекламують однаковий MAC/IP, спрацьовує тротлінг мобільності EVPN і запис заморожується для захисту фабрики. Деталі Senior: За RFC 7432 кожен переїзд MAC піднімає лічильник MAC Mobility. Якщо `DC-ALPHA` і `DC-BETA` одночасно генерують трафік від одного MAC після зцілення DCI, лічильник перевищує поріг NX-OS (наприклад, 5 переїздів за 180 с) і блокує MAC до втручання адміністратора. Уточнення: Чи варто одразу знімати заморозку? Ні — спершу вимкніть зайву ВМ.',
          difficulty: 'Senior'
        },
        {
          q: 'При частковому збої BGP EVPN до ISN-RS-1 лишається Up, але VXLAN UDP 4789 між DC-ALPHA та DC-BETA дропає 100% пакетів. Як наївна автоматизація DR може спричинити split-brain?',
          a: 'B1-B2: Якщо автоматика вважає мережу живою за статусом BGP або перемикає сайт без фенсингу, обидва майданчики лишаються активними. Деталі Senior: Сірий збій (наприклад, фільтр UDP 4789 або падіння MTU в ISN) розриває відповідність між BGP TCP/179 та даними VXLAN. Автоматизація зобовʼязана перевіряти фактичну оренду сховища й явно блокувати LUN/VIP до промоції `DC-BETA`. Уточнення: Як виявляти сірі збої на рівні даних? Синтетичними пробами через фактичний тунель VXLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання розриву обох DCI та перевірка логіки фенсингу',
        objectives: [
          'Простежити механіку split-brain при одночасній відмові `DCI-CARRIER-A` і `DCI-CARRIER-B`',
          'Перевірити, як умовний `track` та арбітр кворуму зупиняють подвійний запис у `TENANT-ERP`'
        ],
        steps: [
          'Змоделюйте втрату обох DCI між `DC-ALPHA` і `DC-BETA` при збереженому WAN і опишіть наслідки подвійного запису.',
          'Розберіть обʼєкт `track 100` (OR) і покажіть, що станеться з `10.254.50.250/32` при зникненні `ISN-RS-1` і `ISN-RS-2`.',
          'Сформулюйте обовʼязкову ручну перевірку перед примусовим обходом недоступного свідка.'
        ]
      }
    },
    {
      title: 'Ryzyko Split-Brain, częściowa izolacja ośrodka, zabezpieczenia Dual-Active ERP/BD i fencing',
      designBrief:
        'Wyeliminuj katastrofalną rozbieżność danych dual-active przy przerwaniu DCI-CARRIER-A i DCI-CARRIER-B między DC-ALPHA a DC-BETA, stosując świadka kworum w DR-GAMMA, śledzenie EVPN Multi-Site oraz fencing baz/macierzy.',
      overview:
        'Czysty zanik całego ośrodka jest znacznie łatwiejszy do opanowania niż **split-brain**. Gdy oba łącza `DCI-CARRIER-A` i `DCI-CARRIER-B` ulegają awarii, a `DC-ALPHA` i `DC-BETA` zachowują zasilanie oraz dostęp do oddziałów WAN, oba ośrodki wyglądają lokalnie na zdrowe. Jeśli automatyzacja wypromuje `DC-BETA` do Read-Write, podczas gdy `DC-ALPHA` dalej przyjmuje zamówienia ERP i skany OT-WMS, obie lokalizacje zapisują sprzeczne transakcje na tych samych kluczach — tworząc nieodwracalną **cichą dywergencję danych**. Ochrona wymaga **kworum trzech domen awarii** (`DR-GAMMA`), **fencingu (STONITH / maskowania LUN / wycofania VIP)** przed promocją oraz śledzenia DCI na BGW.',
      keyConcepts: [
        {
          term: 'Pełny podział DCI vs częściowa szara awaria (Gray Failure)',
          detail: 'W **pełnym podziale DCI** `DC-ALPHA` i `DC-BETA` tracą wszelką łączność DCI przy działającym lokalnym WAN. W **szarej awarii** sesje BGP EVPN utrzymują się przez `ISN-RS-1/2`, podczas gdy płaszczyzna danych VXLAN UDP 4789 lub światłowód pamięci nie przenosi ramek — oszukując naiwne monitory heartbeat.'
        },
        {
          term: 'Dlaczego dwa ośrodki nie tworzą bezpiecznego automatycznego kworum',
          detail: 'Przy dwóch węzłach (`DC-ALPHA` i `DC-BETA`) utrata łączności między nimi jest matematycznie nieodróżnialna od śmierci sąsiada. Jeśli każdy promuje się po utracie kontaktu, cięcie DCI wywołuje jednoczesny zapis. Bezpieczna automatyzacja wymaga nieparzystego **3. świadka** w `DR-GAMMA` na niezależnej ścieżce WAN.'
        },
        {
          term: 'Fencing macierzy i bazy danych (bramka przed promocją)',
          detail: 'Przed przełączeniem `ARRAY-BETA-01` lub bazy `TENANT-ERP` do trybu Read-Write orkiestrator musi potwierdzić **fencing** `DC-ALPHA`: pozytywnym werdyktem świadka w `DR-GAMMA` o odebraniu dzierżawy i zablokowaniu LUN albo pozapasmową izolacją węzłów `DC-ALPHA`.'
        },
        {
          term: 'Fencing sieciowy przez EVPN Tracking i wycofanie VIP WAN',
          detail: 'Gdy `DC-ALPHA` traci wszystkie łącza DCI (`evpn multisite dci-tracking`) lub zostaje odcięte przez procedurę DR, jego Border Leaf/BGW muszą wycofać zewnętrzne Anycast VIP WAN i trasy RHI (`track`), aby zakłady nie wysyłały zapisów do odizolowanego ośrodka.'
        }
      ],
      architectureDetails: [
        {
          title: 'Topologia kworum trzech domen awarii i fencingu',
          detail: [
            'Drzewo decyzji kworum i fencingu:',
            '```',
            '  [DC-ALPHA (Site 100)] ==== CIĘCIE DCI-CARRIER-A/B ==== [DC-BETA (Site 200)]',
            '          |                                                   |',
            '   (Dzierżawa utracona?)                             (Wygrywa dzierżawę świadka!)',
            '          |                                                   |',
            '          +--------- [DR-GAMMA Quorum Witness (Site 300)] ----+',
            '                     (Niezależna płaszczyzna OOB / WAN)',
            '  Wynik:',
            '   - DC-BETA ma dzierżawę świadka -> Promuje BD/VIP, tryb Read-Write',
            '   - DC-ALPHA traci dzierżawę -> Blokuje lokalne LUN + wycofuje VIP WAN!',
            '```'
          ].join('\n')
        },
        {
          title: 'Ryzyko Split-Brain w rozciągniętym L2VNI 30110',
          detail:
            'Gdy `L2VNI 30110` rozciąga się między `DC-ALPHA` i `DC-BETA` ze wspólną bramą Anycast (`fabric forwarding anycast-gateway-mac`), oba ośrodki dzielą ten sam adres bramy i podsieć. Podczas podziału DCI routery WAN widzące `10.100.50.0/24` z obu stron dzielą ruch między lokalizacje, dopóki przegrany ośrodek nie wycofa zewnętrznych prefiksów Type-5.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie umieszczaj świadka kworum pamięci masowej wewnątrz `DC-ALPHA` ani `DC-BETA` i nie konfiguruj automatycznej promocji `TENANT-ERP` w `DC-BETA` wyłącznie na podstawie utraty ICMP/BGP bez potwierdzonego fencingu. Bez niezależnego fencingu przerwanie obu DCI gwarantuje korupcję bazy.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Podczas testów utrzymuj STONITH w trybie potwierdzanym przez operatora do pełnej weryfikacji ścieżek świadka `DR-GAMMA`. Zapisz `checkpoint pre-fencing-policy` przed zmianami obiektów `track` i `route-map` BGP; wycofaj przez `rollback running-config checkpoint pre-fencing-policy`, utrzymując `DC-ALPHA` w trybie Read-Only do końca resynchronizacji macierzy.'
        }
      ],
      cliTitles: [
        'Konfiguracja warunkowego wycofania WAN VIP z użyciem DCI Tracking na ALPHA-BGW-1 (Simulated evidence)',
        'Inspekcja EVPN Multi-Site Tracking, duplikatów MAC/IP oraz oznak Split-Brain (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Gdy oba cele `ISN-RS-1` (`10.250.0.11/32`) i `ISN-RS-2` (`10.250.0.12/32`) stają się nieosiągalne, `show track 100` przechodzi w `Down`, zdejmując trasę warunkową i wstrzymując przyciąganie klientów `TENANT-ERP` do podzielonego ośrodka, a `show bgp l2vpn evpn route-type 2` wykrywa kolizje MAC po powrocie DCI.',
      comparisonTable: {
        title: 'Mechanizmy prewencji Split-Brain i fencingu w warstwach EuroForge',
        headers: ['Warstwa kontroli', 'Mechanizm', 'Adresowany tryb awarii', 'Ryzyko przy braku'],
        rows: [
          ['Macierz dyskowa', '3. świadek w DR-GAMMA (`SRDF/Metro` / kworum)', 'Podział DCI między ARRAY-ALPHA-01 i ARRAY-BETA-01', 'Obie macierze R/W -> cicha dywergencja bloków'],
          ['Warstwa bazy BD', 'Dzierżawa kworum + blokada Read-Only przed promocją', 'Podział sieci przy działających aplikacjach lokalnych', 'Podwójne zapisy niszczą spójność ERP'],
          ['Sieć BGW/WAN', '`dci-tracking` + warunkowe wycofanie VIP WAN', 'Odcięty ośrodek nadal przyciąga użytkowników WAN', 'Użytkownicy piszą do nieaktualnego DC-ALPHA'],
          ['Nakładka EVPN L2', 'Numer sekwencji mobilności i zamrożenie duplikatów MAC', 'Ten sam VIP/VM uruchomiony naraz w obu DC', 'Ciągłe przełączanie ARP/MAC po powrocie DCI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po przywróceniu DCI-CARRIER-A/B po 12-minutowym przerwaniu logi EVPN zalewają alarmy Duplicate MAC w L2VNI 30110',
          causes: [
            'Podczas podziału identyczna VM z tym samym MAC/IP działała w `DC-ALPHA` i równolegle została uruchomiona w `DC-BETA`.',
            'Po powrocie DCI oba BGW rozgłosiły Type-2 MAC/IP ze sprzecznymi numerami sekwencji mobilności.'
          ],
          resolution: [
            'Natychmiast zatrzymaj nieautorytatywną VM po weryfikacji własności głównej bazy danych `TENANT-ERP`.',
            'Wyczyść zamrożony wpis MAC (`clear l2route evpn mac-ip ...`) dopiero po potwierdzeniu jednego źródła prawdy.'
          ]
        },
        {
          symptom: 'DC-BETA nie przejmuje automatycznie roli podczas zaniku zasilania DC-ALPHA mimo spadku łączności DCI',
          causes: [
            'Świadek kworum w `DR-GAMMA` był nieosiągalny z `DC-BETA` z powodu wygasłego certyfikatu lub blokady w `TENANT-SHARED`.',
            'Blokada bezpieczeństwa prawidłowo powstrzymała niezweryfikowaną promocję (`fail-safe` zamiast `fail-open` split-brain).'
          ],
          resolution: [
            'Potwierdź pozapasmowo fizyczny zanik `DC-ALPHA` (BMS/UPS/IPMI).',
            'Wykonaj udokumentowane ręczne przejęcie świadka i natychmiast napraw ścieżkę `DC-BETA <-> DR-GAMMA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym jest split-brain w wieloośrodkowym centrum danych i dlaczego bywa gorszy od całkowitej awarii?',
          a: 'B1-B2: Split-brain występuje, gdy dwa ośrodki tracą kontakt i oba działają dalej jako główne, niszcząc spójność danych. Szczegóły Senior: Podczas czystej awarii transakcje zatrzymują się na ostatnim zatwierdzonym punkcie (`RPO`). Podczas split-brain — np. po cięciu `DCI-CARRIER-A/B`, gdy zarówno `DC-ALPHA`, jak i `DC-BETA` przyjmują zapisy `TENANT-ERP` — dwie bazy gromadzą sprzeczne zamówienia i stany magazynowe. Ręczne uzgadnianie trwa dniami. Uzupełnienie: Jaka reguła zatrzymuje split-brain dwóch DC? Trzeci świadek kworum w `DR-GAMMA`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego samo `dci-tracking` EVPN Multi-Site nie zapobiega split-brain dla klientów WAN North-South?',
          a: 'B1-B2: `dci-tracking` wpływa tylko na enkapsulację DCI na BGW; lokalne routery WAN w odizolowanym ośrodku wciąż przyciągają klientów. Szczegóły Senior: Gdy `ALPHA-BGW-1/2` tracą wszystkie łącza DCI, `dci-tracking` wyłącza `10.100.255.100` w stronę ISN, ale Border Leaf `DC-ALPHA` nadal rozgłasza `10.100.50.0/24` lub Anycast VIP do sieci WAN, dopóki warunkowe śledzenie lub automatyzacja ich nie wycofają. Uzupełnienie: Jak powiązać wycofanie VIP WAN ze zdrowiem DCI? Warunkowym BGP `exist-map` / obiektami `track`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij mechanizm wykrywania duplikatów EVPN MAC/IP, gdy ta sama VM działa równolegle w DC-ALPHA i DC-BETA podczas awarii DCI, a łącza wracają.',
          a: 'B1-B2: Oba ośrodki rozgłaszają ten sam MAC/IP, wywołując ogranicznik mobilności EVPN i zamrożenie adresu MAC. Szczegóły Senior: Zgodnie z RFC 7432 każde przeniesienie MAC podbija licznik sekwencji MAC Mobility. Gdy `DC-ALPHA` i `DC-BETA` jednocześnie wysyłają ruch z tego samego MAC po naprawie DCI, licznik przekracza próg NX-OS (np. 5 ruchów w 180 s) i blokuje wpis do interwencji administratora. Uzupełnienie: Czy czyścić blokadę natychmiast? Nie — najpierw wyłącz nadmiarową VM.',
          difficulty: 'Senior'
        },
        {
          q: 'W częściowej awarii BGP EVPN do ISN-RS-1 pozostaje Up, lecz ruch VXLAN UDP 4789 między DC-ALPHA i DC-BETA gubi 100% pakietów. Jak naiwna automatyzacja DR może wywołać split-brain?',
          a: 'B1-B2: Jeśli automatyzacja uzna sieć za zdrową na podstawie BGP albo przełączy ośrodek bez fencingu, oba obiekty pozostaną aktywne. Szczegóły Senior: Szara awaria (np. blokada UDP 4789 lub cięcie MTU w ISN) rozdziela stan sesji TCP/179 BGP od warstwy danych VXLAN. Prawdziwy fencing wymaga weryfikacji dzierżawy pamięci masowej i jawnego odcięcia LUN/VIP przed promocją `DC-BETA`. Uzupełnienie: Jak wykrywać szare awarie w warstwie danych? Syntetycznymi sondami przez właściwy tunel VXLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja podziału obu DCI i weryfikacja logiki fencingu',
        objectives: [
          'Prześledzić mechanikę split-brain przy jednoczesnej awarii `DCI-CARRIER-A` i `DCI-CARRIER-B`',
          'Zweryfikować, jak warunkowy `track` i świadek kworum blokują podwójne zapisy `TENANT-ERP`'
        ],
        steps: [
          'Zasymuluj utratę obu DCI przy zachowanym dostępie WAN z fabryk i opisz skutki jednoczesnych zapisów do `TENANT-ERP`.',
          'Prześledź logikę obiektu `track 100` (OR) oraz wpływ zniknięcia `ISN-RS-1` i `ISN-RS-2` na `10.254.50.250/32`.',
          'Zredaguj obowiązkową procedurę weryfikacji ręcznej przed obejściem awarii świadka kworum.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. ms5d2c-dr-recovery-failback
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-recovery-failback',
    {
      title: 'Виявлення катастроф, послідовність Cold/Warm/Hot відновлення, пастки Failback і міжкомандні приймальні докази',
      designBrief:
        'Організуйте наскрізне оголошення DR, послідовність Cold/Warm/Hot відновлення в DC-BETA чи DR-GAMMA, безпечне повернення (failback) без перезапису даних та підписання міжкомандних доказів приймання.',
      overview:
        'Аварійне перемикання DR — а особливо **контрольоване повернення (failback)** назад у `DC-ALPHA` — вимагає чіткого порядку дій між командами мережі, сховищ, обчислень, безпеки та БД. Порушення послідовності (наприклад, анонс маршрутів `ALPHA-BGW-1/2` до зворотної ресинхронізації `ARRAY-ALPHA-01` або сліпий деплой застарілого шаблону `ND-CLUSTER-01`) породжує вторинний збій, гірший за первинний. Так само важливо не запускати DR на короткому флапі: оголошення катастрофи потребує підтвердженої телеметрії, послідовного запуску Cold/Warm/Hot і набору **міжкомандних приймальних доказів**.',
      keyConcepts: [
        {
          term: 'Виявлення катастрофи та анти-флап гейт оголошення',
          detail: '15-секундний флап DCI чи перезавантаження одного BGW НІКОЛИ не мають запускати повний DR. EuroForge вимагає **підтвердженого гейту** (3+ хв недоступності живлення/BMS + падіння BFD `DCI`/`ISN` + збій L7-проб `TENANT-ERP` + згода свідка сховища) перед розривом асинхронних знімків.'
        },
        {
          term: 'Послідовність Cold, Warm (Pilot-Light) і Hot відновлення',
          detail: 'У **Hot** (`DC-ALPHA -> DC-BETA`) сховище й ВМ вже працюють; фокус на фенсингу, промоції БД, RHI/GSLB та FW (хвилини). У **Warm** запущені базові `TENANT-SHARED` і standby БД, а сервери масштабуються. У **Cold** (`DR-GAMMA`) вмикають обчислення, монтують асинхронні знімки, відкривають Type-5 і тестують усе покроково (30–120+ хв).'
        },
        {
          term: 'Пастки контрольованого Failback (зворотна синхронізація та старі маршрути)',
          detail: 'Найнебезпечніший момент DR — **повернення живлення** у `DC-ALPHA`. Якщо `ALPHA-BGW-1/2` стартують і одразу анонсують `10.100.50.0/24` чи `10.254.50.50/32` до завершення зворотної реплікації `ARRAY-BETA-01 -> ARRAY-ALPHA-01`, клієнти потраплять на застарілі дані! `DC-ALPHA` треба тримати в BGP `graceful-shutdown` та ізоляції до повної синхронізації.'
        },
        {
          term: 'Матриця міжкомандних доказів приймання',
          detail: 'DR не підписується одним `show bgp l2vpn evpn summary`. Потрібні 5 артефактів: (1) Мережа: BGW/Type-5/BFD + 0 втрат MTU; (2) Безпека: `FW-BETA-HA`/`FW-GAMMA-HA` без асиметричних дропів; (3) Сховище: R/W і захист активні; (4) БД/ПЗ: синтетичні транзакції `TENANT-ERP` та `TENANT-OT-WMS`; (5) GSLB/DNS: зовнішні проби на цільовий VIP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шестиетапний конвеєр DR та контрольованого Failback',
          detail: [
            'Порядок виконання етапів:',
            '```',
            '[Етап 1: Виявлення й рішення] -> Підтвердити телеметрію обʼєкта + мережі + сховища',
            '[Етап 2: Фенсинг Primary]     -> Підтвердити ізоляцію LUN/VIP у DC-ALPHA',
            '[Етап 3: Сховище та БД]       -> Промоція ARRAY-BETA/GAMMA + БД у Read-Write OK',
            '[Етап 4: Мережа та NGFW]      -> Перевірити TENANT-SHARED, FW SNAT, RHI/Type-5',
            '[Етап 5: GSLB та тест ПЗ]     -> Перемкнути GSLB, прогнати синтетичні ERP і OT-WMS',
            '[Етап 6: Контрольований Failback] -> Підняти DC-ALPHA ізольовано -> Зворотна синхронізація ->',
            '                                     Планове вікно переключення -> Повторне приймання!',
            '```'
          ].join('\n')
        },
        {
          title: 'Пастка розсинхронізації NDFC (Config-Drift) під час Failback',
          detail:
            'Під час аварійного DR інженери нерідко вносять екстрені `route-map` або статичні маршрути на `BETA-BGW-1/2` чи `GAMMA-BGW-1/2` через CLI. Після відновлення `ND-CLUSTER-01` сліпе натискання **Recalculate & Deploy** зітре аварійні маршрути й покладе продакшн. Завжди переглядайте **Preview / Diff** перед будь-яким пушем NDFC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вмикайте `DC-ALPHA` Border Gateway або сервери застосунків у робочі VLAN/VRF після блекауту без попереднього BGP `graceful-shutdown` / ізоляції інтерфейсів та перевірки напрямку реплікації (`DC-BETA -> DC-ALPHA`). Неконтрольований автостарт повертає застарілі VIP і породжує split-brain.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Виконуйте failback у плановому вікні, знявши `checkpoint pre-alpha-failback` на всіх BGW і задіявши `bgp graceful-shutdown` / `route-map RM-MAINT-ISOLATE` на `ALPHA-BGW-1/2`. Якщо синтетичний тест `TENANT-ERP` або `FW-ALPHA-HA` не пройде під час перемикання, негайно поверніть `RM-MAINT-ISOLATE` і відкотіть GSLB на `DC-BETA`.'
        }
      ],
      cliTitles: [
        'Попередня ізоляція BGW DC-ALPHA перед зворотною ресинхронізацією сховища (Simulated evidence)',
        'Перевірка доказів збіжності Multi-Site і VRF у DC-BETA / DR-GAMMA після Failover (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): На етапі підготовки `ALPHA-BGW-1` анонсує BGP `graceful-shutdown` (`GSHUT`) і блокує експорт VIP `TENANT-ERP` через `RM-EVPN-FAILBACK-HOLD`, залишаючи 100% трафіку на `DC-BETA` до завершення зворотної реплікації сховища та планового зняття обмеження.',
      comparisonTable: {
        title: 'Порівняння послідовностей Cold, Warm (Pilot-Light) та Hot DR у EuroForge',
        headers: ['Рівень відновлення', 'Майданчик EuroForge', 'Попередній стан', 'Типове вікно RTO', 'Головне вузьке місце'],
        rows: [
          ['Hot Active/Active', 'DC-BETA (Site 200)', 'Обчислення живі, Sync (`SRDF/S`), `FW-BETA-HA` Up', '2 – 15 хвилин', 'Фенсинг кворуму, блокування БД та хвіст DNS TTL'],
          ['Warm / Pilot-Light', 'DC-BETA / DR-GAMMA', 'Базові `TENANT-SHARED` і standby БД Up; ПЗ згорнуто', '15 – 45 хвилин', 'Масштабування ВМ/подів, розігрів ADC та L7 RHI'],
          ['Cold Recovery', 'DR-GAMMA (Site 300)', 'Асинхронні знімки (`SRDF/A`), вимкнені хости, Type-5 закрито', '45 – 180+ хвилин', 'Клонування/монтування LUN, старт ОС, NDFC і QA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Живлення повернулося в DC-ALPHA після 3-годинного збою, і користувачі TENANT-ERP раптом перестали бачити накладні за останні 3 години',
          causes: [
            '`ALPHA-BGW-1/2` завантажилися зі збереженим startup-config та одразу повернули анонси Type-5/WAN VIP, а GSLB пройшов проби.',
            'Користувачів скерувало на несинхронізовану стару базу `DC-ALPHA` замість актуальної `DC-BETA`.'
          ],
          resolution: [
            'Негайно ізолюйте зовнішні VIP `DC-ALPHA` (`graceful-shutdown` / вимкніть RHI / вимкніть пул `DC-ALPHA` у GSLB).',
            'Звірте випадкові записи за час інциденту, виконайте повну зворотну реплікацію `DC-BETA -> DC-ALPHA` і повторіть плановий failback.'
          ]
        },
        {
          symptom: 'NDFC Config Compliance показує Out-of-Sync на GAMMA-BGW-1 одразу після аварійної активації DR',
          causes: [
            'Під час інциденту інженери вручну прописали CLI route-map на `GAMMA-BGW-1` для запуску префіксів `TENANT-OT-WMS`.',
            'Запуск Deploy з `ND-CLUSTER-01` без оновлення намірів видалить аварійні DR-маршрути.'
          ],
          resolution: [
            'НЕ натискайте Deploy наосліп; спершу відкрийте **Preview Config** для перегляду точного diff.',
            'Перенесіть аварійні політики в шаблони/freeform NDFC перед будь-якою автоматичною синхронізацією.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому неконтрольований failback до DC-ALPHA після повернення живлення часто небезпечніший за початкову аварію?',
          a: 'B1-B2: `DC-ALPHA` ще тримає старі дані до завершення синхронізації сховища, тому повернення туди користувачів спричиняє втрату даних чи split-brain. Деталі Senior: При автостарті збережена конфігурація може знову оголосити Border Leaf BGP і підняти локальні сервери, притягуючи GSLB і філії до того, як `ARRAY-BETA-01` реплікує нові транзакції назад на `ARRAY-ALPHA-01`. Уточнення: Як заблокувати притягнення трафіку при старті? Ізолювати VIP/SVI та тримати BGP у `graceful-shutdown` до закінчення зворотної синхронізації.',
          difficulty: 'Foundation'
        },
        {
          q: 'Які критерії відокремлюють короткочасний збій DCI/BGW від офіційного оголошення Disaster Recovery?',
          a: 'B1-B2: Оголошення DR потребує підтвердження на кількох рівнях упродовж таймера витримки, щоб флапи не запускали руйнівних перемикань. Деталі Senior: Розрив асинхронних знімків і промоція БД несуть високу операційну ціну й ризик втрати RPO. EuroForge вимагає збігу телеметрії обʼєкта/BMS, проваленого BFD `DCI`/`ISN` понад таймер витримки, невдалих L7-проб та консенсусу свідка сховища. Уточнення: Чому уникають повністю автоматичного Cold DR? Хибне спрацювання створює зайвий простій і тривале пересинхронізування.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що станеться, якщо інженер запустить NDFC "Recalculate & Deploy" на GAMMA-BGW-1 одразу після ручного CLI DR-перемикання?',
          a: 'B1-B2: NDFC перезапише ручні аварійні маршрути DR старою доаварійною конфігурацією, поклавши сервіс. Деталі Senior: `ND-CLUSTER-01` вважає свою базу намірів еталонною. Поки екстрені CLI `route-map` або VRF-оверрайди не занесені в шаблони/freeform NDFC, сліпий Deploy згенерує `no ...` команди і видалить активні префікси DR. Уточнення: Який обовʼязковий крок перед будь-яким деплоєм NDFC після інциденту? Повна інспекція **Config Preview / Diff** та узгодження намірів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Principal Network Architect, які міжкомандні докази приймання ви вимагаєте перед підписанням DR-перемикання на DR-GAMMA?',
          a: 'B1-B2: Потрібні перевірені артефакти від мережі, безпеки, сховищ, БД і власників ПЗ — а не лише статус BGP Up. Деталі Senior: Зберіть 5 груп доказів: (1) Мережа: стан BGW/Type-5, 9216B MTU, 0 BFD флапів; (2) Безпека: політики `FW-GAMMA-HA` і 0 асиметричних дропів; (3) Сховище: R/W LUN `ARRAY-GAMMA-01` і нові знімки; (4) БД/IAM: `TENANT-ERP` R/W + авторизація `TENANT-SHARED` AD/KMS; (5) Бізнес: синтетичні транзакції ERP та OT-WMS із віддаленої філії. Уточнення: Що робити, якщо BGP зелений, а ERP не працює? Перемикання лишається у статусі FAILED до проходження рівнів 4–5.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова плану Failback без втрати даних і міжкомандного приймання',
        objectives: [
          'Скласти безпечну послідовність failback із `DC-BETA` до `DC-ALPHA` без експозиції застарілих даних',
          'Зібрати 5-командний чекліст доказів приймання: Мережа, Безпека, Сховище, БД і Застосунок'
        ],
        steps: [
          'Опишіть точний порядок повернення `DC-ALPHA` після 4-годинного простою, поки `DC-BETA` тримає головну БД `TENANT-ERP`.',
          'Вставте `checkpoint pre-alpha-failback` і `graceful-shutdown 600` у етап підготовки та поясніть захисну роль `RM-EVPN-FAILBACK-HOLD`.',
          'Визначте мінімальні перевірювані артефакти кожної з 5 команд перед закриттям інциденту DR чи failback.'
        ]
      }
    },
    {
      title: 'Detekcja katastrofy, sekwencjonowanie Cold/Warm/Hot, pułapki Failback i dowody akceptacyjne',
      designBrief:
        'Zorkiestruj ogłoszenie DR w EuroForge, sekwencje odtwarzania Cold/Warm/Hot w DC-BETA lub DR-GAMMA, bezpieczny powrót (failback) bez nadpisania danych oraz międzyzespołowe dowody akceptacji.',
      overview:
        'Przełączenie awaryjne DR — a szczególnie **kontrolowany powrót (failback)** do `DC-ALPHA` — jest precyzyjną choreografią zespołów Sieci, Pamięci masowej, Compute, Bezpieczeństwa oraz Baz danych. Zmiana kolejności kroków (np. rozgłoszenie tras `ALPHA-BGW-1/2` przed wsteczną resynchronizacją `ARRAY-ALPHA-01` lub bezrefleksyjne wypchnięcie szablonów z `ND-CLUSTER-01`) wywołuje wtórną awarię groźniejszą od pierwotnej. Równie krytyczne jest unikanie pochopnego DR na krótkim zacięciu łącza: ogłoszenie katastrofy wymaga skorelowanej telemetrii, właściwej sekwencji Cold/Warm/Hot oraz **międzyzespołowych dowodów akceptacyjnych**.',
      keyConcepts: [
        {
          term: 'Wykrywanie katastrofy i bramka anty-flapowa ogłoszenia',
          detail: '15-sekundowe wahnięcie DCI lub restart pojedynczego BGW NIGDY nie mogą wywoływać pełnego DR. EuroForge wymaga **bramki korelacji** (np. 3+ minuty zaniku zasilania/BMS + utrata BFD `DCI`/`ISN` + awaria sond L7 `TENANT-ERP` + zgoda świadka macierzy) przed zerwaniem migawek asynchronicznych.'
        },
        {
          term: 'Sekwencjonowanie odtwarzania Cold, Warm (Pilot-Light) i Hot',
          detail: 'W **Hot** (`DC-ALPHA -> DC-BETA`) pamięć i VM działają; kluczowy jest fencing, promocja BD, RHI/GSLB i NGFW (minuty). W **Warm** działają `TENANT-SHARED` i standby BD, a warstwa aplikacji jest skalowana. W **Cold** (`DR-GAMMA`) uruchamia się maszyny, montuje klony async, otwiera Type-5 i testuje całość (30–120+ min).'
        },
        {
          term: 'Pułapki kontrolowanego Failback (resynchronizacja wsteczna i stare trasy)',
          detail: 'Najbardziej ryzykowny moment DR to **powrót zasilania** w `DC-ALPHA`. Jeśli `ALPHA-BGW-1/2` wystartują i natychmiast rozgłoszą `10.100.50.0/24` lub `10.254.50.50/32` przed zakończeniem replikacji `ARRAY-BETA-01 -> ARRAY-ALPHA-01`, klienci trafią do starych danych! `DC-ALPHA` musi pozostać w BGP `graceful-shutdown` i izolacji do końca pełnego sync.'
        },
        {
          term: 'Macierz międzyzespołowych dowodów akceptacyjnych',
          detail: 'Odzyskania nigdy nie podpisuje się samym `show bgp l2vpn evpn summary`. Wymagane jest 5 dowodów: (1) Sieć: BGW/Type-5/BFD + 0 strat MTU; (2) Bezpieczeństwo: `FW-BETA-HA`/`FW-GAMMA-HA` bez odrzuceń asymetrycznych; (3) Storage: R/W i ochrona aktywne; (4) BD/Aplikacja: syntetyczna transakcja `TENANT-ERP` i `TENANT-OT-WMS`; (5) GSLB/DNS: zewnętrzne zapytania na docelowy VIP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sześcioetapowy potok DR i kontrolowanego Failback',
          detail: [
            'Kolejność realizacji:',
            '```',
            '[Etap 1: Detekcja i decyzja] -> Korelacja obiektu + sieci + pamięci masowej',
            '[Etap 2: Fencing Primary]    -> Potwierdzenie izolacji LUN/VIP w DC-ALPHA',
            '[Etap 3: Storage i BD]       -> Promocja ARRAY-BETA/GAMMA + BD Read-Write OK',
            '[Etap 4: Sieć i NGFW]        -> Kontrola TENANT-SHARED, FW SNAT, RHI/Type-5',
            '[Etap 5: GSLB i test QA]     -> Przełączenie GSLB, syntetyczne testy ERP i OT-WMS',
            '[Etap 6: Kontrolowany Failback] -> Izolowany start DC-ALPHA -> Resync wsteczny ->',
            '                                   Planowane okno przełączenia -> Ponowna akceptacja!',
            '```'
          ].join('\n')
        },
        {
          title: 'Pułapka rozbieżności konfiguracji NDFC podczas Failback',
          detail:
            'Podczas gwałtownego incydentu DR inżynierowie często wprowadzają awaryjne mapy tras lub trasy statyczne przez CLI na `BETA-BGW-1/2` albo `GAMMA-BGW-1/2`. Po powrocie `ND-CLUSTER-01` bezmyślne kliknięcie **Recalculate & Deploy** skasuje awaryjne trasy DR i położy produkcję. Zawsze sprawdzaj **Preview / Diff** przed wdrożeniem NDFC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie podnoś Border Gatewayów ani serwerów aplikacyjnych w `DC-ALPHA` do produkcyjnych VLAN/VRF po zaniku zasilania bez aktywnego BGP `graceful-shutdown` / izolacji interfejsów oraz weryfikacji kierunku replikacji (`DC-BETA -> DC-ALPHA`). Niekontrolowany autorozruch przyciąga ruch do przestarzałych baz i wywołuje split-brain.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Planuj failback w oknie serwisowym z zapisem `checkpoint pre-alpha-failback` na wszystkich BGW oraz `bgp graceful-shutdown` / `route-map RM-MAINT-ISOLATE` na `ALPHA-BGW-1/2`. Jeśli testy `TENANT-ERP` lub `FW-ALPHA-HA` zawiodą przy przełączaniu, natychmiast przywróć `RM-MAINT-ISOLATE` i wycofaj GSLB na `DC-BETA`.'
        }
      ],
      cliTitles: [
        'Izolacja serwisowa BGW DC-ALPHA przed wsteczną resynchronizacją macierzy (Simulated evidence)',
        'Weryfikacja dowodów konwergencji Multi-Site i VRF w DC-BETA / DR-GAMMA po Failover (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Podczas przygotowania `ALPHA-BGW-1` rozgłasza BGP `graceful-shutdown` (`GSHUT`) i blokuje eksport VIP `TENANT-ERP` przez `RM-EVPN-FAILBACK-HOLD`, utrzymując 100% ruchu produkcyjnego w `DC-BETA` do zakończenia replikacji wstecznej i zdjęcia blokady w oknie serwisowym.',
      comparisonTable: {
        title: 'Porównanie sekwencji Cold, Warm (Pilot-Light) i Hot DR w EuroForge',
        headers: ['Poziom odzyskiwania', 'Ośrodek EuroForge', 'Stan przygotowania', 'Typowe okno RTO', 'Główne wąskie gardło'],
        rows: [
          ['Hot Active/Active', 'DC-BETA (Site 200)', 'Compute aktywne, Sync (`SRDF/S`), `FW-BETA-HA` Up', '2 – 15 minut', 'Fencing kworum, promocja blokady BD i ogon DNS TTL'],
          ['Warm / Pilot-Light', 'DC-BETA / DR-GAMMA', 'Bazowe `TENANT-SHARED` i standby BD Up; aplikacja zgaszona', '15 – 45 minut', 'Skalowanie VM/podów, rozgrzanie ADC i sondy L7 RHI'],
          ['Cold Recovery', 'DR-GAMMA (Site 300)', 'Migawki async (`SRDF/A`), wyłączone hosty, Type-5 zablokowane', '45 – 180+ minut', 'Klonowanie/montaż LUN, start OS, wdrożenie NDFC i QA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zasilanie wraca do DC-ALPHA po 3-godzinnej awarii i użytkownicy TENANT-ERP nagle nie widzą zamówień z ostatnich 3 godzin',
          causes: [
            '`ALPHA-BGW-1/2` wstały ze starego startup-config i od razu zaczęły rozgłaszać VIP-y Type-5/WAN, a GSLB zaliczył sondy.',
            'Ruch został skierowany do nieaktualnej bazy w `DC-ALPHA` zamiast bieżącej w `DC-BETA`.'
          ],
          resolution: [
            'Natychmiast odizoluj zewnętrzne VIP-y `DC-ALPHA` (`graceful-shutdown` / wyłącz RHI / wyłącz pulę `DC-ALPHA` w GSLB).',
            'Zabezpiecz ewentualne nowe zapisy z okna błędu, ukończ pełną replikację wsteczną `DC-BETA -> DC-ALPHA` i powtórz kontrolowany failback.'
          ]
        },
        {
          symptom: 'NDFC Config Compliance zgłasza Out-of-Sync na GAMMA-BGW-1 tuż po awaryjnej aktywacji DR',
          causes: [
            'Podczas awarii inżynierowie dodali ręczne mapy tras CLI na `GAMMA-BGW-1`, aby rozgłosić prefiksy `TENANT-OT-WMS`.',
            'Uruchomienie Deploy w `ND-CLUSTER-01` bez aktualizacji intencji skasuje awaryjne trasy DR.'
          ],
          resolution: [
            'NIE uruchamiaj Deploy na ślepo; najpierw sprawdź **Preview Config**, aby zobaczyć dokładny diff.',
            'Przenieś awaryjne polityki do szablonów/freeform NDFC przed jakąkolwiek automatyczną synchronizacją.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego niekontrolowany failback do DC-ALPHA po powrocie zasilania bywa groźniejszy od pierwotnej awarii?',
          a: 'B1-B2: `DC-ALPHA` wciąż ma przestarzałe dane przed końcem resynchronizacji pamięci masowej, więc powrót użytkowników powoduje utratę danych lub split-brain. Szczegóły Senior: Po automatycznym rozruchu zapisana konfiguracja może wznowić rozgłaszanie Border Leaf BGP i uruchomić serwery, przyciągając GSLB i fabryki zanim `ARRAY-BETA-01` odeśle nowe zapisy do `ARRAY-ALPHA-01`. Uzupełnienie: Jak zatrzymać przyciąganie ruchu po restarcie? Odizolować VIP/SVI oraz utrzymywać BGP w `graceful-shutdown` do pełnej synchronizacji wstecznej.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie kryteria odróżniają chwilowe wahnięcie DCI/BGW od formalnego ogłoszenia Disaster Recovery?',
          a: 'B1-B2: Ogłoszenie DR wymaga potwierdzenia z wielu warstw przez ustalony czas podtrzymania, aby wahnięcia nie wywoływały destrukcyjnych przełączeń. Szczegóły Senior: Zerwanie migawek async i promocja bazy danych niosą koszt operacyjny i ryzyko RPO. EuroForge wymaga zbiegu telemetrii zasilania/BMS, awarii BFD `DCI`/`ISN` ponad okno wyczekiwania, nieudanych sond L7 aplikacji oraz zgodności świadka macierzy. Uzupełnienie: Dlaczego unikać w pełni automatycznego Cold DR? Fałszywy alarm generuje zbędny przestój i wielogodzinną resynchronizację.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie, jeśli inżynier uruchomi w NDFC "Recalculate & Deploy" na GAMMA-BGW-1 zaraz po ręcznym przełączeniu DR przez CLI?',
          a: 'B1-B2: NDFC nadpisze ręczne trasy awaryjne DR starą konfiguracją sprzed awarii, powodując kolejny przestój. Szczegóły Senior: `ND-CLUSTER-01` traktuje swoją bazę intencji jako nadrzędną. Dopóki awaryjne `route-map` lub VRF nie zostaną odzwierciedlone w politykach/freeform NDFC, ślepy Deploy wyśle polecenia `no ...`, usuwając aktywne prefiksy DR. Uzupełnienie: Jaki jest obowiązkowy krok przed wdrożeniem NDFC po incydencie? Pełna analiza **Config Preview / Diff** i uzgodnienie intencji.',
          difficulty: 'Senior'
        },
        {
          q: 'Jako Principal Network Architect, jakich międzyzespołowych dowodów akceptacji wymagasz przed podpisaniem przełączenia DR na DR-GAMMA?',
          a: 'B1-B2: Wymagaj zweryfikowanych dowodów od zespołów sieci, bezpieczeństwa, storage, baz danych i aplikacji — nie samego statusu BGP. Szczegóły Senior: Zbierz 5 artefaktów: (1) Sieć: BGP EVPN/Type-5, 9216B MTU, 0 zacięć BFD; (2) Bezpieczeństwo: polityki `FW-GAMMA-HA` i 0 odrzuceń asymetrycznych; (3) Storage: wolumeny R/W `ARRAY-GAMMA-01` i nowe migawki; (4) BD/IAM: `TENANT-ERP` R/W + logowanie `TENANT-SHARED` AD/KMS; (5) Biznes: syntetyczne transakcje ERP i OT-WMS ze zdalnego zakładu. Uzupełnienie: Co jeśli BGP jest zielone, a ERP nie działa? Przełączenie ma status FAILED do czasu przejścia warstw 4–5.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa procedury bezstratnego Failback i akceptacji międzyzespołowej',
        objectives: [
          'Ułożyć bezpieczną sekwencję powrotu z `DC-BETA` do `DC-ALPHA` bez wystawienia nieaktualnych danych',
          'Zestawić 5-zespołową listę dowodów akceptacji: Sieć, Bezpieczeństwo, Storage, BD i Aplikacja'
        ],
        steps: [
          'Zapisz dokładną kolejność przywracania `DC-ALPHA` po 4-godzinnym przestoju, gdy `DC-BETA` utrzymuje główną bazę `TENANT-ERP`.',
          'Umieść `checkpoint pre-alpha-failback` i `graceful-shutdown 600` w etapie wstępnym oraz wyjaśnij rolę ochronną `RM-EVPN-FAILBACK-HOLD`.',
          'Zdefiniuj minimalne weryfikowalne dowody każdego z 5 zespołów przed zamknięciem incydentu DR lub failback.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. ms5d2c-dr-non-network-failure-cases
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-non-network-failure-cases',
    {
      title: 'Випадки, коли мережа здорова, але відновлення не вдається (DNS TTL, відставання реплікації, стан FW, Auth/PKI)',
      designBrief:
        'Діагностуйте типові інциденти EuroForge після DR-перемикання, коли BGP EVPN, NVE VXLAN та ICMP/TCP проходять на 100%, але TENANT-ERP і TENANT-OT-WMS не працюють через кеш DNS TTL, відставання сховищ, стан NGFW або збої Auth/PKI/KMS.',
      overview:
        'Один із найгостріших конфліктів під час інциденту DR — протистояння **«Мережа зелена, застосунок червоний»**. `BETA-BGW-1/2` показують чисті таблиці EVPN Type-2/Type-5, `ping vrf TENANT-ERP` дає 0% втрат, а на `DCI-CARRIER-A/B` немає дропів — проте сканери `TENANT-OT-WMS` зависають, а `TENANT-ERP` видає HTTP 500 або таймаути входу. Без міжрівневої криміналістики мережевики годинами шукають неіснуючі баги VXLAN, тоді як реальна причина сидить у **кешуванні DNS TTL на рівні JVM/резолверів**, **зупинених журналах async-сховища**, **розсинхронізованих скидах NGFW** або **недоступних сервісах AD/PKI/KMS у `TENANT-SHARED`**.',
      keyConcepts: [
        {
          term: 'Кейс A: Застарілий DNS/GSLB TTL і привʼязка зʼєднань у JVM',
          detail: 'Навіть коли GSLB перемикає `erp.euroforge.internal` із `10.100.50.10` на `10.200.50.10` із TTL 15 с, старі пули застосунків та філіальні DNS-форвардери ігнорують малий TTL або тримають відкриті сокети до мертвої адреси. Пінг на `10.200.50.10` проходить, поки клієнти бʼються в `10.100.50.10`.'
        },
        {
          term: 'Кейс B: Відставання асинхронної реплікації та пошкоджені журнали БД',
          detail: 'При раптовій втраті `DC-ALPHA` сховище `DR-GAMMA` (`ARRAY-GAMMA-01`) може відставати на 45 хвилин через попереднє гальмування async-черги. Фабрика EVPN у Site 300 стартує чисто, та БД не проходить crash-recovery через розсинхрон комітів.'
        },
        {
          term: 'Кейс C: Stateful-дроп NGFW і колізія пулів NAT',
          detail: 'Після часткового перемикання довготривалі TCP-сокети (`TENANT-OT-WMS` сканери) минають рукостискання `SYN` і вдаряють у `FW-BETA-HA` посеред сесії пакетами `PSH/ACK`. Не маючи стану від `FW-ALPHA-HA`, міжмережевий екран тихо скидає їх попри ідеальний L3-маршрут.'
        },
        {
          term: 'Кейс D: Збій Auth, PKI/OCSP та KMS у TENANT-SHARED',
          detail: 'Якщо `DC-BETA` чи `DR-GAMMA` не мають здорового контролера домену AD, ланцюга LDAPS, OCSP/CRL-респондера або репліки ключів KMS у `TENANT-SHARED` (`L3VNI 50300`), TLS-рукостискання падають і зашифровані томи БД не монтуються при 0% втрат пакетів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чотирирівнева матриця тріажу «Мережа зелена / Застосунок червоний»',
          detail: [
            'Міжрівневий алгоритм пошуку:',
            '```',
            ' [Симптом: EVPN і Ping OK, бізнес-застосунок лежить]',
            '   |',
            '   +--> Крок 1 (DNS/Клієнт): dig/nslookup з клієнта -> Досі 10.100.50.10? (TTL/JVM)',
            '   +--> Крок 2 (FW/Безпека): Логи FW-BETA-HA -> tcp-non-syn дроп / колізія NAT?',
            '   +--> Крок 3 (Auth/PKI/KMS): curl OCSP / ldapsearch / KMS 5696 -> Таймаут чи сертифікат?',
            '   +--> Крок 4 (Сховище/БД): Відставання реплікації / БД у Standby Read-Only?',
            '```'
          ].join('\n')
        },
        {
          title: 'Чому Route-Leaking у TENANT-SHARED маскує часткові збої',
          detail:
            '`TENANT-ERP` та `TENANT-OT-WMS` імпортують префікси спільних сервісів (`10.100.30.0/24` і `10.200.30.0/24`) із `TENANT-SHARED` (`L3VNI 50300`). Якщо `DC-ALPHA` впав, але `10.100.30.0/24` лишився статично анонсованим, вузли ERP у `DC-BETA` далі шлють Kerberos/KMS-запити до мертвої репліки замість локальної `10.200.30.0/24`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вмикайте глобальний `tcp-state-bypass` на `FW-BETA-HA` як постійний милицю проти дропів після перемикання і не підписуйте готовність DR у `DR-GAMMA` без перевірки Kerberos, OCSP/CRL та розшифрування KMS за повної ізоляції `DC-ALPHA` і `DC-BETA`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною пріоритетів route-leaking (`RM-SHARED-IMPORT`), DNS/GSLB або тимчасових політик `FW-BETA-HA` створіть `checkpoint pre-shared-dr-fix` на Border Leaf і бекап конфігурації `FW-BETA-HA`. Будь-яка регресія авторизації миттєво відкочується через `rollback running-config checkpoint pre-shared-dr-fix`.'
        }
      ],
      cliTitles: [
        'Підтвердження здоровʼя EVPN та Route-Leaking VRF TENANT-SHARED під час ескалації (Simulated evidence)',
        'Налаштування пріоритету локального TENANT-SHARED і блокування старого сайту (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ping vrf TENANT-ERP 10.200.30.15` проходить 10/10, а `show ip route vrf TENANT-ERP 10.200.30.0/24` підтверджує перевагу локальних сервісів `DC-BETA` (`local-preference 250`), точно локалізуючи решту збою в DNS TTL, стані FW, БД чи PKI/KMS.',
      comparisonTable: {
        title: 'Не-мережеві відмови DR, де телеметрія EVPN виглядає на 100% здоровою',
        headers: ['Домен відмови', 'Чому мережа виглядає зеленою', 'Симптом у застосунку', 'Авторитетний доказ діагностики'],
        rows: [
          ['Застарілий DNS / JVM TTL', 'Маршрути EVPN та VIP DC-BETA пінгуються', 'Клієнти далі падають по таймауту на DC-ALPHA', '`nslookup`/pcap показує SYN на `10.100.50.10`'],
          ['Відставання Async-реплікації', 'Фабрика DR-GAMMA і монтування LUN успішні', 'ERP падає на старті або бракує свіжих замовлень', 'Лог `SRDF/A` lag + мітки часу комітів БД'],
          ['Несинхронний стан NGFW', 'L3-шлях Up; нові SYN проходять', 'Наявні сокети OT-WMS мовчки скидаються', 'Лог `FW-BETA-HA`: `tcp-non-syn` / `session-not-found`'],
          ['Збій Auth / PKI / KMS', 'L3VNI TENANT-SHARED і порти 443/636/5696 відкриті', 'TLS не довіряє серту, вхід падає, БД заблокована', 'Перевірка CRL/OCSP + лог розшифрування KMS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Рівень ERP у DC-BETA пінгує AD/KMS у TENANT-SHARED із затримкою 0.3 мс, але валиться на старті TLS/Kerberos після втрати DC-ALPHA',
          causes: [
            'URL респондера OCSP або точки розповсюдження CRL (CDP) усередині сертифікатів вказував виключно на недоступний FQDN/IP `DC-ALPHA`.',
            'Сувора перевірка відкликання блокує TLS і Kerberos попри наявність контролерів домену в `DC-BETA`.'
          ],
          resolution: [
            'Переконайтеся, що DNS для OCSP/CDP (`ocsp.euroforge.internal`) резолвиться на активний VIP `DC-BETA`.',
            'Розмістіть локальне дзеркало OCSP/CRL у `TENANT-SHARED` (`10.200.30.0/24`) в кожному ЦОД і перевірте через `openssl s_client`.'
          ]
        },
        {
          symptom: 'Нові браузерні сесії в TENANT-ERP працюють у DC-BETA, але постійні сканери складів у TENANT-OT-WMS зависають до перезавантаження',
          causes: [
            'Довгі TCP-сесії, відкриті через `FW-ALPHA-HA`, перейшли на `FW-BETA-HA`, який дропає пакети без початкового `SYN`.',
            'Сканери мають довгий таймер TCP keepalive (2 години) і не перепідключаються швидко.'
          ],
          resolution: [
            'Надішліть активний TCP RST або сигнал перепідключення шлюзам сканерів і скоротіть keepalive `OT-WMS` до 15 с.',
            'Підтвердьте чисте створення нових сесій у таблиці `FW-BETA-HA` після повторного `SYN`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Під час тесту DR у DC-BETA ping і traceroute у VRF TENANT-ERP проходять на 100%, але веб-інтерфейс ERP не дає увійти. Де шукати передусім?',
          a: 'B1-B2: Перевірте резолвінг DNS, логи сесій/політик NGFW та готовність автентифікації/PKI/БД у `TENANT-SHARED`. Деталі Senior: Коли `show ip route vrf TENANT-ERP`, Type-5 BGP та `ping`/`traceroute` довели чисту доставку пакетів, припиніть шукати баг у фабриці Nexus. Перевірте: (1) чи DNS клієнта видає `DC-BETA`, а не кешований `DC-ALPHA`, (2) чи `FW-BETA-HA` пропускає LDAPS/Kerberos/OCSP на `10.200.30.x` без дропів non-SYN, (3) чи БД `TENANT-ERP` переведено в Read-Write. Уточнення: Чому ICMP вводить в оману? Він перевіряє лише L3, а не TLS/IAM/блокування БД.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому перевірки OCSP/CRL часто ламають зашифроване перемикання DR навіть тоді, коли в DC-BETA є локальні контролери домену?',
          a: 'B1-B2: Посилання перевірки відкликання сертифікатів часто вказують лише на один сайт, тож при падінні DC-ALPHA перевірка TLS/Kerberos блокується. Деталі Senior: Сертифікати X.509 зашивають URL OCSP (AIA) і CRL (CDP). Якщо вони ведуть на нереплікований вузол `DC-ALPHA` (`10.100.30.x`), суворі клієнти TLS і LDAPS падають у режимі fail-closed. Уточнення: Як виправити це архітектурно? Публікувати OCSP/CRL за резервованими посайтовими вузлами в `TENANT-SHARED` під керуванням GSLB/Anycast VIP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чим відрізняється вплив асиметрії стану NGFW на нові підключення та на довгі промислові TCP-зʼєднання під час перемикання?',
          a: 'B1-B2: Нові підключення проходять свіжий SYN на FW-BETA-HA і працюють, а наявні посеред сесії скидаються, бо FW-BETA-HA не бачив їхнього SYN. Деталі Senior: Stateful NGFW вимагають 3-етапного рукостискання `SYN -> SYN-ACK -> ACK` для запису сесії. Довгі сокети ПЛК/сканерів `TENANT-OT-WMS`, потрапивши на `FW-BETA-HA`, шлють `PSH/ACK` без `SYN` і тихо дропаються (`tcp-non-syn`), підвішуючи сканери. Уточнення: Яке правильне виправлення? Примусовий скид (`TCP RST`) і швидкий реконект, але не вимкнення інспекції.',
          difficulty: 'Senior'
        },
        {
          q: 'Як побудувати спільний мережево-прикладний smoke-тест DR, щоб EuroForge більше ніколи не оголошував хибнопозитивний успіх DR?',
          a: 'B1-B2: Поєднайте перевірки EVPN фабрики із синтетичним входом користувача, записом у БД та зовнішньою перевіркою DNS/FW із реальних точок клієнта. Деталі Senior: Впровадьте 4-рівневий гейт приймання: (1) Фабрика та DCI: стан BGW, 0 помилок CRC/MTU, локальний пріоритет `TENANT-SHARED`; (2) Безпека: нові сесії `FW-BETA-HA` і 0 дропів `non-syn`; (3) Спільні сервіси: перевірка скидання DNS TTL + LDAPS/OCSP + KMS decrypt; (4) Дані та бізнес: запис `TENANT-ERP` і скан `TENANT-OT-WMS` із віддаленої філії за повної ізоляції `DC-ALPHA`. Уточнення: Чому тестувати з філії, а не всередині DC-BETA? Локальний тест оминає GSLB, WAN та периметровий NAT `FW-BETA-HA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Криміналістика інциденту «Мережа зелена, застосунок червоний»',
        objectives: [
          'Зняти хибні підозри з VXLAN/EVPN за допомогою детермінованих команд NX-OS',
          'Локалізувати залежності DNS TTL, non-SYN дропів NGFW та OCSP/KMS у `TENANT-SHARED`'
        ],
        steps: [
          'Розберіть симульовані `show nve vni`, `show bgp l2vpn evpn route-type 5` і `ping vrf TENANT-ERP` як базовий доказ здоровʼя мережі.',
          'Простежте шлях пакета `PSH/ACK` від сканера через `FW-BETA-HA` без попереднього `SYN` у таблиці станів.',
          'Складіть сценарій автоматизованої синтетичної проби DR: DNS, TLS/OCSP, розблокування KMS і запис у БД.'
        ]
      }
    },
    {
      title: 'Przypadki, gdy sieć jest zdrowa, lecz odzyskiwanie zawodzi (DNS TTL, opóźnienie replikacji, stan FW, Auth/PKI)',
      designBrief:
        'Diagnozuj rzeczywiste awarie po przełączeniu DR w EuroForge, gdy BGP EVPN, NVE VXLAN i sondy ICMP/TCP przechodzą w 100%, ale TENANT-ERP i TENANT-OT-WMS zawodzą przez buforowanie DNS TTL, opóźnienia replikacji, stan NGFW lub błędy Auth/PKI/KMS.',
      overview:
        'Jednym z najczęstszych sporów podczas awarii DR jest impas **„Sieć zielona, aplikacja czerwona”**. `BETA-BGW-1/2` pokazują czyste tablice EVPN Type-2/Type-5, `ping vrf TENANT-ERP` daje 0% strat, a `DCI-CARRIER-A/B` nie mają odrzuceń — mimo to skanery `TENANT-OT-WMS` wiszą, a `TENANT-ERP` zwraca HTTP 500 lub błędy logowania. Bez biegłości międzywarstwowej zespoły sieciowe tracą godziny na szukanie nieistniejących błędów VXLAN, podczas gdy prawdziwa przyczyna tkwi w **buforowaniu DNS TTL w JVM/resolverach**, **zatrzymanych dziennikach replikacji async**, **niesynchronizowanych resetach NGFW** lub **niedostępnych usługach AD/PKI/KMS w `TENANT-SHARED`**.',
      keyConcepts: [
        {
          term: 'Przypadek A: Przestarzały DNS/GSLB TTL i przypięcie połączeń w JVM',
          detail: 'Nawet gdy GSLB przełączy `erp.euroforge.internal` z `10.100.50.10` na `10.200.50.10` z TTL 15 s, starsze pule middleware i oddziałowe forwardery DNS ignorują krótkie TTL albo utrzymują otwarte gniazda do martwego adresu. Ping na `10.200.50.10` działa, gdy klienci dalej uderzają w `10.100.50.10`.'
        },
        {
          term: 'Przypadek B: Opóźnienie replikacji asynchronicznej i uszkodzone dzienniki BD',
          detail: 'Po nagłej utracie `DC-ALPHA` macierz `DR-GAMMA` (`ARRAY-GAMMA-01`) może być spóźniona o 45 minut przez wcześniejszy zator kolejki async. Fabryka EVPN w Site 300 wstaje czysto, lecz baza danych nie przechodzi odtwarzania po awarii przez brakujące zatwierdzenia.'
        },
        {
          term: 'Przypadek C: Odrzucenia stateful NGFW i kolizje pul NAT',
          detail: 'Po częściowym przełączeniu długotrwałe gniazda TCP (`TENANT-OT-WMS` skanery) omijają uścisk dłoni `SYN` i uderzają w `FW-BETA-HA` w środku sesji pakietami `PSH/ACK`. Bez tabeli stanu z `FW-ALPHA-HA` zapora po cichu je odrzuca mimo perfekcyjnego routingu L3.'
        },
        {
          term: 'Przypadek D: Awaria Auth, PKI/OCSP oraz KMS w TENANT-SHARED',
          detail: 'Jeśli `DC-BETA` lub `DR-GAMMA` nie mają zdrowego kontrolera domeny AD, łańcucha LDAPS, respondera OCSP/CRL lub repliki kluczy KMS w `TENANT-SHARED` (`L3VNI 50300`), uzgadnianie TLS zawodzi i zaszyfrowane wolumeny bazy nie montują się przy 0% strat pakietów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Czterowarstwowa matryca triażu „Sieć zielona / Aplikacja czerwona”',
          detail: [
            'Międzywarstwowa ścieżka diagnostyczna:',
            '```',
            ' [Objaw: EVPN i Ping OK, aplikacja biznesowa leży]',
            '   |',
            '   +--> Krok 1 (DNS/Klient): dig/nslookup z klienta -> Nadal 10.100.50.10? (TTL/JVM)',
            '   +--> Krok 2 (FW/Bezpieczeństwo): Logi FW-BETA-HA -> drop tcp-non-syn / kolizja NAT?',
            '   +--> Krok 3 (Auth/PKI/KMS): curl OCSP / ldapsearch / KMS 5696 -> Timeout czy cert?',
            '   +--> Krok 4 (Storage/BD): Opóźnienie replikacji / Baza w trybie Standby Read-Only?',
            '```'
          ].join('\n')
        },
        {
          title: 'Dlaczego Route-Leaking w TENANT-SHARED maskuje częściowe awarie',
          detail:
            '`TENANT-ERP` i `TENANT-OT-WMS` importują trasy usług współdzielonych (`10.100.30.0/24` i `10.200.30.0/24`) z `TENANT-SHARED` (`L3VNI 50300`). Gdy `DC-ALPHA` padnie, ale `10.100.30.0/24` pozostaje statycznie rozgłaszane, serwery ERP w `DC-BETA` nadal kierują zapytania Kerberos/KMS do martwej repliki zamiast lokalnej `10.200.30.0/24`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie włączaj globalnego `tcp-state-bypass` na `FW-BETA-HA` jako stałego obejścia odrzuceń po przełączeniu i nie zatwierdzaj gotowości DR w `DR-GAMMA` bez przetestowania Kerberos, OCSP/CRL i deszyfrowania KMS przy całkowicie odizolowanych `DC-ALPHA` oraz `DC-BETA`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianą preferencji route-leaking (`RM-SHARED-IMPORT`), nadpisań DNS/GSLB lub tymczasowych reguł `FW-BETA-HA` utwórz `checkpoint pre-shared-dr-fix` na Border Leaf oraz kopię konfiguracji `FW-BETA-HA`. Każdą regresję uwierzytelniania cofniesz atomowo poleceniem `rollback running-config checkpoint pre-shared-dr-fix`.'
        }
      ],
      cliTitles: [
        'Dowód zdrowia fabryki EVPN i Route-Leaking VRF TENANT-SHARED podczas eskalacji (Simulated evidence)',
        'Konfiguracja preferencji lokalnego TENANT-SHARED i usunięcie martwego przecieku (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ping vrf TENANT-ERP 10.200.30.15` przechodzi 10/10, a `show ip route vrf TENANT-ERP 10.200.30.0/24` potwierdza preferowanie lokalnych usług `DC-BETA` (`local-preference 250`), jednoznacznie zawężając przyczynę do DNS TTL, stanu FW, dzienników BD lub PKI/KMS.',
      comparisonTable: {
        title: 'Pozasieciowe awarie DR przy w 100% zielonej telemetrii EVPN',
        headers: ['Domena awarii', 'Dlaczego sieć wygląda na zieloną', 'Obserwacja w aplikacji', 'Rozstrzygający dowód diagnostyczny'],
        rows: [
          ['Przestarzały DNS / JVM TTL', 'Trasy EVPN i VIP DC-BETA odpowiadają na ping', 'Klienci nadal mają timeout do martwego DC-ALPHA', '`nslookup`/pcap pokazuje SYN do `10.100.50.10`'],
          ['Opóźnienie replikacji Async', 'Fabryka DR-GAMMA i montaż LUN działają', 'ERP wywraca się przy starcie lub brakuje zleceń', 'Log opóźnienia `SRDF/A` + audyt znaczników czasu BD'],
          ['Niesynchronizowany stan NGFW', 'Ścieżka L3 Up; nowe SYN działają', 'Istniejące gniazda OT-WMS zrywane po cichu', 'Log `FW-BETA-HA`: `tcp-non-syn` / `session-not-found`'],
          ['Awaria Auth / PKI / KMS', 'L3VNI TENANT-SHARED i porty 443/636/5696 otwarte', 'Błąd certyfikatu TLS, logowania lub blokada wolumenu', 'Test CRL/OCSP + dziennik deszyfrowania KMS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Warstwa ERP w DC-BETA pinguje AD/KMS w TENANT-SHARED z RTT 0.3 ms, lecz zawodzi przy starcie TLS/Kerberos po utracie DC-ALPHA',
          causes: [
            'URL respondera OCSP lub punktu dystrybucji CRL (CDP) osadzony w certyfikatach wskazywał wyłącznie na nieosiągalny FQDN/IP `DC-ALPHA`.',
            'Ścisła weryfikacja odwołania certyfikatów blokuje TLS i Kerberos mimo działających kontrolerów domeny w `DC-BETA`.'
          ],
          resolution: [
            'Zweryfikuj, czy DNS dla OCSP/CDP (`ocsp.euroforge.internal`) wskazuje na aktywny VIP w `DC-BETA`.',
            'Utrzymuj lokalne lustro OCSP/CRL w `TENANT-SHARED` (`10.200.30.0/24`) w każdym DC i potwierdź przez `openssl s_client`.'
          ]
        },
        {
          symptom: 'Nowe sesje przeglądarek w TENANT-ERP działają w DC-BETA, lecz stałe sesje skanerów magazynowych TENANT-OT-WMS zawieszają się do restartu',
          causes: [
            'Długotrwałe połączenia TCP nawiązane przez `FW-ALPHA-HA` przeszły na `FW-BETA-HA`, który odrzuca pakiety bez początkowego `SYN`.',
            'Skanery mają długie timery TCP keepalive (2 godziny) i nie wznawiają połączeń szybko.'
          ],
          resolution: [
            'Wymuś wysłanie aktywnego TCP RST lub sygnału ponownego połączenia na bramkach skanerów oraz skróć keepalive `OT-WMS` do 15 s.',
            'Sprawdź czyste budowanie nowych sesji w tabeli `FW-BETA-HA` po świeżym `SYN`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Podczas testu DR w DC-BETA ping i traceroute w VRF TENANT-ERP działają w 100%, ale interfejs ERP odrzuca logowanie. Gdzie szukać najpierw?',
          a: 'B1-B2: Sprawdź rozwiązywanie nazw DNS, logi sesji/polityk NGFW oraz gotowość uwierzytelniania/PKI/BD w `TENANT-SHARED`. Szczegóły Senior: Gdy `show ip route vrf TENANT-ERP`, Type-5 BGP i `ping`/`traceroute` potwierdzają bezbłędne dostarczanie pakietów, przestań szukać błędu w fabryce Nexus. Zweryfikuj: (1) czy DNS klienta zwraca `DC-BETA` zamiast starego `DC-ALPHA`, (2) czy `FW-BETA-HA` przepuszcza LDAPS/Kerberos/OCSP do `10.200.30.x` bez odrzuceń non-SYN, (3) czy baza `TENANT-ERP` ma status Read-Write. Uzupełnienie: Dlaczego ping ICMP bywa mylący? Dowodzi jedynie L3, nie stanu TLS/IAM/blokad BD.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego sprawdzanie OCSP/CRL często psuje szyfrowane przełączenie DR nawet wtedy, gdy w DC-BETA działają lokalne kontrolery domeny?',
          a: 'B1-B2: Adresy sprawdzania unieważnień certyfikatów często wskazują tylko jeden ośrodek, więc po padzie DC-ALPHA weryfikacja TLS/Kerberos blokuje się. Szczegóły Senior: Certyfikaty X.509 zapisują adresy OCSP (AIA) i CRL (CDP). Jeśli prowadzą do niereplikowanego serwera `DC-ALPHA` (`10.100.30.x`), restrykcyjni klienci TLS oraz LDAPS odrzucają połączenia w trybie fail-closed. Uzupełnienie: Jak naprawić to architektonicznie? Wystawić OCSP/CRL z nadmiarowych węzłów w `TENANT-SHARED` w każdym DC pod GSLB/Anycast VIP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czym różni się skutek asymetrii stanu NGFW dla nowych połączeń i dla długotrwałych przemysłowych połączeń TCP podczas przełączenia?',
          a: 'B1-B2: Nowe połączenia wykonują świeży SYN na FW-BETA-HA i działają, podczas gdy istniejące sesje w połowie transmisji są odrzucane, bo FW-BETA-HA nie widział ich SYN. Szczegóły Senior: Stateful NGFW wymaga 3-etapowego uścisku `SYN -> SYN-ACK -> ACK` do założenia sesji. Długotrwałe gniazda PLC/skanerów `TENANT-OT-WMS` po przejściu na `FW-BETA-HA` wysyłają `PSH/ACK` bez `SYN` i są po cichu zrzucane (`tcp-non-syn`), zawieszając skanery. Uzupełnienie: Co rozwiązuje to czysto? Jawny reset `TCP RST` i szybkie odnowienie sesji, nigdy wyłączanie inspekcji.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zorganizować wspólny test dymny sieci i aplikacji DR, aby EuroForge nigdy więcej nie ogłosiło fałszywie pozytywnego zaliczenia DR?',
          a: 'B1-B2: Połącz weryfikację fabryki EVPN z syntetycznym logowaniem użytkownika, zapisem do bazy danych oraz zewnętrznym testem DNS/FW z prawdziwych lokalizacji klienckich. Szczegóły Senior: Zbuduj 4-warstwową bramkę akceptacji: (1) Fabryka i DCI: stan BGW, 0 błędów CRC/MTU, preferencja lokalna `TENANT-SHARED`; (2) Bezpieczeństwo: świeże sesje `FW-BETA-HA` i 0 odrzuceń `non-syn`; (3) Usługi współdzielone: test wygasania DNS TTL + LDAPS/OCSP + odczyt klucza KMS; (4) Dane i biznes: zapis `TENANT-ERP` oraz skan `TENANT-OT-WMS` ze zdalnego zakładu przy całkowicie odciętym `DC-ALPHA`. Uzupełnienie: Dlaczego testować ze zdalnego zakładu zamiast lokalnie w DC-BETA? Test lokalny omija GSLB, WAN oraz brzegowy NAT `FW-BETA-HA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kryminalistyka incydentu „Sieć zielona, aplikacja czerwona”',
        objectives: [
          'Wykluczyć fałszywe podejrzenia wobec VXLAN/EVPN za pomocą deterministycznych komend NX-OS',
          'Wskazać zależności DNS TTL, odrzuceń non-SYN NGFW oraz OCSP/KMS w `TENANT-SHARED`'
        ],
        steps: [
          'Przejrzyj symulowane `show nve vni`, `show bgp l2vpn evpn route-type 5` i `ping vrf TENANT-ERP` jako bazowy dowód zdrowia sieci.',
          'Prześledź drogę pakietu `PSH/ACK` ze skanera przez `FW-BETA-HA` bez wcześniejszego `SYN` w tabeli sesji.',
          'Zaprojektuj automatyczną syntetyczną sondę DR sprawdzającą DNS, TLS/OCSP, KMS oraz zapis do bazy w jednym przebiegu.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. ms5d2c-dr-matrix-01-to-08
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-matrix-01-to-08',
    {
      title: 'Матриця відмов Multi-Site: кейси #01–#08 (обриви DCI, SRLG-волокно, відмова 1/2 BGW, ізоляція Spine-BGW)',
      designBrief:
        'Розберіть кейси матриці відмов Multi-Site #01–#08 для EuroForge: обриви DCI-CARRIER-A/B, приховані SRLG-траси, відмови одного або двох BGW, ізоляцію Spine-BGW, оптичні деградації CRC та пастку delay-restore.',
      overview:
        'Збої фізичного транспорту й прикордонних шлюзів (**BGW**) — перший рубіж випробування міжмайданчикової стійкості. У EuroForge `ALPHA-BGW-1/2` (`Site 100`) і `BETA-BGW-1/2` (`Site 200`) зʼєднані через `DCI-CARRIER-A` (`SRLG-A`) та `DCI-CARRIER-B` (`SRLG-B`) з `ISN-RS-1/2` (`AS 65000`). Поодинокі обриви сходяться за субсекундним BFD/ECMP, але приховані **SRLG**, одночасна втрата обох BGW, ізоляція BGW від Spine, деградація CRC без падіння лінку та замалий `delay-restore` дають зовсім інші наслідки. Кейси `#01`–`#08` описують повні інженерні сценарії.',
      keyConcepts: [
        {
          term: 'Фізичне різноманіття SRLG проти логічного різноманіття операторів',
          detail: 'Оренда каналів у двох операторів (`DCI-CARRIER-A` і `DCI-CARRIER-B`) не дає жодної стійкості, якщо обидва прокладені в одній мостовій трубі чи колодязі (**прихований SRLG**).'
        },
        {
          term: 'Асиметрична відмова BGW: DCI Up / Fabric Down',
          detail: 'Ізольований BGW без аплінків до Spine (`fabric-tracking`) повинен миттєво відкликати свій Anycast VIP (`10.100.255.100`), щоб віддалені майданчики слали 100% трафіку на вцілілий BGW.'
        },
        {
          term: 'Жорсткий обрив проти оптичної деградації CRC/FCS (Brownout)',
          detail: 'Чистий обрив дає LOS і таймаут BFD (< 1 с). Брудний конектор із 2% помилок CRC тримає порт `Eth1/1` у стані Up, тихо знищуючи великі кадри VXLAN та рвучи TCP.'
        },
        {
          term: 'Запас безпеки таймера Delay-Restore',
          detail: 'Під час відновлення BGW `delay-restore time` затримує анонс Anycast VIP (`10.100.255.100`), доки андерлей OSPF і маршрути EVPN Type-2/Type-5 повністю не завантажаться.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Failure Case #01: Обрив одного оператора DCI (DCI-CARRIER-A Down)',
          detail: [
            '**Початкові умови:** `DC-ALPHA` (Site 100) і `DC-BETA` (Site 200) працюють в Active/Active EVPN Multi-Site; `DCI-CARRIER-A` (2.8 мс RTT) і `DCI-CARRIER-B` (3.4 мс RTT) у стані Up; синхронна `SRDF/S` активна.',
            '**Компонент, що відмовив:** Фізичний DWDM-канал `DCI-CARRIER-A` між BGW `DC-ALPHA` та `ISN-RS-1`.',
            '**Послідовність відмови:** Обрив волокна -> Оптичний LOS на `ALPHA-BGW-1 Eth1/1` -> BFD падає за ~150 мс -> eBGP-сесія з `ISN-RS-1` розривається -> ECMP прибирає next-hop `DCI-CARRIER-A` і переводить 100% трафіку на `DCI-CARRIER-B`.',
            '**Масштаб ураження:** Транспортний зріз (`SRLG-A`); обидва майданчики та всі BGW працюють.',
            '**Очікувана поведінка control plane:** BGW зберігають `evpn multisite dci-tracking` у стані Up завдяки живому `DCI-CARRIER-B`; BGP EVPN збігається через `ISN-RS-2` за < 1 с.',
            '**Очікуваний вплив на пересилання:** Нуль втрат після збіжності BFD/ECMP (< 200 мс); RTT зростає з 2.8 до 3.4 мс; пропускна здатність зменшується на 50%.',
            '**Вплив на бізнес:** Прозоро для `TENANT-ERP` і `TENANT-OT-WMS`, якщо `DCI-CARRIER-B` не перевантажений бекапами, що штовхають RTT > 5 мс для `SRDF/S`.',
            '**Діагностичні докази:** `show nve multisite dci-links` показує `DCI-CARRIER-A` Down / `DCI-CARRIER-B` Up; `show bfd neighbors` показує `ISN-RS-1` down; `show policy-map interface` підтверджує 0 дропів пріоритетної черги на `Eth1/2`.',
            '**Процедура відновлення:** Залучити Carrier A для ремонту оптики; перевірити рівні Rx/Tx DOM і витримати 24-годинний прогін без CRC перед увімкненням `Eth1/1`; перевірити повернення ECMP.',
            '**Залишкова невизначеність:** За пікового навантаження на `DCI-CARRIER-B` затримка запису `SRDF/S` може зрости — контролюйте телеметрію масиву.',
            '**Приймальні тести:** (1) `ping 10.200.255.200 df-bit packet-size 9188` — 100%; (2) 0 дропів sync-черги; (3) Масив показує `SRDF/S Synchronized` (< 4 мс RTT); (4) Затримка транзакцій ERP у нормі.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #02: Одночасний обрив обох операторів DCI (DCI-CARRIER-A + DCI-CARRIER-B Down)',
          detail: [
            '**Початкові умови:** Обидва майданчики справні; `TENANT-ERP` розтягнуто на `L2VNI 30110`; `SRDF/S` активна; `DR-GAMMA` доступний окремим OOB/WAN каналом свідка.',
            '**Компонент, що відмовив:** Одночасна втрата `DCI-CARRIER-A` і `DCI-CARRIER-B` (повний розрив метро-DCI).',
            '**Послідовність відмови:** BGW `DC-ALPHA` і `DC-BETA` втрачають усі лінки `dci-tracking` -> Таймер BFD спливає -> BGW згортають тунелі `nve1` multisite -> `track 100` падає -> Свідок у `DR-GAMMA` визначає кворум.',
            '**Масштаб ураження:** Уся площина DCI `DC-ALPHA <-> DC-BETA`; внутрішні фабрики кожного ЦОД лишаються робочими.',
            '**Очікувана поведінка control plane:** Обидві пари BGW відкликають віддалені маршрути EVPN і гасять Anycast VIP DCI-інкапсуляцію; умовний трекінг WAN знімає VIP з переможеного сайту (`DC-ALPHA`).',
            '**Очікуваний вплив на пересилання:** 100% міжмайданчикового VXLAN зупинено; локальна комутація всередині `DC-ALPHA` та `DC-BETA` триває.',
            '**Вплив на бізнес:** Високий ризик split-brain для `TENANT-ERP`, якщо WAN досягає обох сайтів; `SRDF/S` зупиняється на блокованому масиві; заводи перемикаються на `DC-BETA`.',
            '**Діагностичні докази:** Усі `show nve multisite dci-links` у стані Down; `show track 100` Down; `show bgp l2vpn evpn summary` у `Idle/Active`; логи масиву фіксують рішення свідка `DR-GAMMA`.',
            '**Процедура відновлення:** Підтвердьте володіння свідком на `DC-BETA` і фенсинг LUN/WAN VIP у `DC-ALPHA`; відновіть щонайменше один DCI; утримуйте `DC-ALPHA` заблокованим до повної ресинхронізації сховища.',
            '**Залишкова невизначеність:** Транзакції в `DC-ALPHA` за мілісекунди до завершення фенсингу потребують звірки DBA.',
            '**Приймальні тести:** (1) WAN VIP `DC-ALPHA` відсутні в WAN; (2) БД `TENANT-ERP` у `DC-BETA` єдиний R/W; (3) `FW-BETA-HA` без помилок; (4) GSLB видає лише `10.200.50.x`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #03: Приховане спільне волокно SRLG (обидва оператори в одній трубі)',
          detail: [
            '**Початкові умови:** Вважається, що `DCI-CARRIER-A` і `DCI-CARRIER-B` фізично рознесені; `SRDF/S` і `TENANT-ERP` розтягнуті між Site 100 і 200.',
            '**Компонент, що відмовив:** Єдина муніципальна кабельна каналізація на мосту, де пролягають траси обох операторів.',
            '**Послідовність відмови:** Екскаватор перебиває трубу -> `DCI-CARRIER-A` і `DCI-CARRIER-B` падають із різницею < 5 мс -> Ідентичний сценарій повного розриву DCI попри два контракти.',
            '**Масштаб ураження:** Обидва метро-оператори (`SRLG-A` + `SRLG-B` склалися в одну відмову); `DR-GAMMA` WAN не зачеплений.',
            '**Очікувана поведінка control plane:** Усі інтерфейси `dci-tracking` падають одночасно; сесії BGP EVPN до `ISN-RS-1/2` рвуться; `track 100` ініціює фенсинг сайту.',
            '**Очікуваний вплив на пересилання:** Миттєва повна втрата оверлею `DC-ALPHA <-> DC-BETA` і шляху `SRDF/S`.',
            '**Вплив на бізнес:** Несподівана втрата метро-резервування руйнує припущення Active/Active; свідок `DR-GAMMA` рятує від split-brain, залишаючи активним `DC-BETA` або `DR-GAMMA`.',
            '**Діагностичні докази:** Одночасні мітки оптичного LOS (`< 10 мс` різниці) на `Eth1/1` і `Eth1/2`; відстань до обриву за OTDR ідентична в обох операторів.',
            '**Процедура відновлення:** Оголосіть розрив метро-DCI; закріпіть єдину роботу `DC-BETA` (або підійміть `DR-GAMMA`); після інциденту вимагайте аудит карт KMZ/OTDR і фізичне розведення трас SRLG.',
            '**Залишкова невизначеність:** Відновлення розбитої каналізації триває 8–24+ год; основним захистом стає асинхронний RPO на `DR-GAMMA`.',
            '**Приймальні тести:** (1) Єдиний Primary у `DC-BETA`; (2) Async-реплікація `DC-BETA -> DR-GAMMA` активна; (3) Аудит KMZ/OTDR підтверджує відсутність спільних колодязів.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #04: Відмова одного BGW (вихід із ладу шасі ALPHA-BGW-1)',
          detail: [
            '**Початкові умови:** `ALPHA-BGW-1` і `ALPHA-BGW-2` активні з Anycast VIP `10.100.255.100/32` та рівними метриками OSPF/BGP.',
            '**Компонент, що відмовив:** Апаратна відмова живлення або супервізора `ALPHA-BGW-1`.',
            '**Послідовність відмови:** `ALPHA-BGW-1` знеструмлюється -> BFD OSPF/BGP до локальних Spine спливає (< 150 мс) -> Андерлей прибирає шлях через `ALPHA-BGW-1` -> `ISN-RS-1/2` відкликають next-hop -> `ALPHA-BGW-2` бере 100% трафіку Site 100.',
            '**Масштаб ураження:** Один вузол (`ALPHA-BGW-1`); 50% ємності DCI лишається на `ALPHA-BGW-2`.',
            '**Очікувана поведінка control plane:** `ALPHA-BGW-2` утримує всі сесії EVPN і автоматично забирає роль BUM Designated Forwarder (DF) для всіх розтягнутих L2VNI.',
            '**Очікуваний вплив на пересилання:** Короткий мікро-дроп (< 1 с) під час BFD-збіжності; подальший трафік іде через `ALPHA-BGW-2` за наявності запасу смуги.',
            '**Вплив на бізнес:** Нульовий для `TENANT-ERP` і `TENANT-OT-WMS`, якщо пікове навантаження не насичує аплінки `ALPHA-BGW-2`.',
            '**Діагностичні докази:** `show ip ospf neighbors` і `show bgp l2vpn evpn summary` показують падіння `ALPHA-BGW-1`; `ALPHA-BGW-2` тримає роль DF.',
            '**Процедура відновлення:** Замініть шасі/БЖ по RMA; відновіть конфігурацію з `ND-CLUSTER-01` чи бекапу; переконайтеся, що `delay-restore time 300` стримує VIP до повної синхронізації.',
            '**Залишкова невизначеність:** Site 100 тимчасово без резервування BGW (N+0) — відкладіть роботи на `ALPHA-BGW-2`.',
            '**Приймальні тести:** (1) `show nve peers` на `ALPHA-BGW-2` чистий; (2) Нуль дропів на чергах DCI; (3) Після RMA `delay-restore` завершується без втрат.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #05: Одночасна відмова обох BGW (ALPHA-BGW-1 + ALPHA-BGW-2 Down)',
          detail: [
            '**Початкові умови:** Обидва BGW у `DC-ALPHA` живляться від одного PDU або одночасно перезавантажуються через баг ISSU.',
            '**Компонент, що відмовив:** Обидва `ALPHA-BGW-1` та `ALPHA-BGW-2` одночасно офлайн.',
            '**Послідовність відмови:** `10.100.255.100/32` зникає з андерлею та `ISN-RS-1/2` -> Усі міжмайданчикові Type-2/Type-5 Site 100 видаляються -> Звʼязок розтягнутих L2/L3VNI з `DC-BETA` обривається.',
            '**Масштаб ураження:** Уся межа Multi-Site DCI у `DC-ALPHA`; внутрішня комутація Leaf-Spine всередині `DC-ALPHA` продовжується (ізольований острів).',
            '**Очікувана поведінка control plane:** `BETA-BGW-1/2` очищують маршрути Site 100; якщо Border Leaf `DC-ALPHA` окремі від BGW, вихід у WAN може лишатися активним (ризик split-brain!).',
            '**Очікуваний вплив на пересилання:** 100% втрат між VXLAN-оверлеями `DC-ALPHA` та `DC-BETA`.',
            '**Вплив на бізнес:** Крос-сайтові потоки `TENANT-ERP` падають; можливий split-brain за наявності живого WAN у `DC-ALPHA`.',
            '**Діагностичні докази:** `ISN-RS-1/2` показують 0 пірів AS `65100`; `10.100.255.100` відсутній у таблиці маршрутизації `BETA-BGW-1`.',
            '**Процедура відновлення:** Заблокуйте WAN/БД `DC-ALPHA`, якщо `DC-BETA` взяв Primary; підіймайте BGW по черзі на рознесеному живленні A+B із `delay-restore time 300`.',
            '**Залишкова невизначеність:** Якщо IP-реплікація сховищ ішла через BGW, негайно перевірте статус `SRDF/S`.',
            '**Приймальні тести:** (1) `DC-BETA` єдиний Primary ERP; (2) Живлення A+B розділене для `ALPHA-BGW-1/2`; (3) Чистий `show bgp l2vpn evpn` після відновлення.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #06: Ізоляція BGW від Spine (ALPHA-BGW-1: Fabric Down / DCI Up)',
          detail: [
            '**Початкові умови:** На `ALPHA-BGW-1` налаштовано `evpn multisite fabric-tracking` на `Eth1/49-50` до Spine і `dci-tracking` на `Eth1/1-2`.',
            '**Компонент, що відмовив:** Усі аплінки до Spine (`Eth1/49-50`) на `ALPHA-BGW-1` падають (партія бракованих оптик або збій OSPF).',
            '**Послідовність відмови:** `Eth1/49-50` падають -> `ALPHA-BGW-1` втрачає всі `fabric-tracking` лінки -> NX-OS автоматично гасить `nve1` multisite VIP `10.100.255.100` на `ALPHA-BGW-1` і припиняє анонс у `ISN-RS-1/2`.',
            '**Масштаб ураження:** Внутрішня межа `ALPHA-BGW-1`; `ALPHA-BGW-2` лишається повністю звʼязаним зі Spine і DCI.',
            '**Очікувана поведінка control plane:** З `fabric-tracking` `ALPHA-BGW-1` чисто знімає `10.100.255.100`. **КРИТИЧНИЙ БАГ БЕЗ НЬОГО:** без `fabric-tracking` `ALPHA-BGW-1` продовжує приймати з DCI 50% вхідного ECMP-трафіку `DC-BETA -> DC-ALPHA` і дропає його!',
            '**Очікуваний вплив на пересилання:** З tracking: < 1 с перемикання на `ALPHA-BGW-2`. Без tracking: 50% тихий blackhole.',
            '**Вплив на бізнес:** Важкі перебої ERP/OT-WMS при пропуску `fabric-tracking` у шаблоні NDFC.',
            '**Діагностичні докази:** `show nve multisite fabric-links` показує всі Down; `loopback100` переведено в down; `ISN-RS-1` бачить next-hop лише на `ALPHA-BGW-2`.',
            '**Процедура відновлення:** Відновіть аплінки Spine (`Eth1/49-50`) і перевірте OSPF/iBGP RR перед завершенням `delay-restore`.',
            '**Залишкова невизначеність:** Перевірте наявність `fabric-tracking` на кожному BGW у всіх трьох майданчиках.',
            '**Приймальні тести:** (1) `show running-config | include fabric-tracking` присутній на всіх аплінках BGW; (2) Симетричний ECMP відновлено.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #07: Флап / деградація порту DCI (помилки CRC/FCS без падіння лінку)',
          detail: [
            '**Початкові умови:** `ALPHA-BGW-1 Eth1/1` (`DCI-CARRIER-A`) фізично Up на 100G; eBGP з `ISN-RS-1` активний.',
            '**Компонент, що відмовив:** Брудний оптичний конектор або деградуючий DWDM-транспондер із 3–8% помилок CRC/FCS.',
            '**Послідовність відмови:** Оптичний лінк лишається Up (без LOS) -> Великі 9216B VXLAN-кадри масово бʼються об FCS, тоді як дрібні 64B BFD/BGP часто проскакують -> TCP зупиняється, а control plane хаотично флапає.',
            '**Масштаб ураження:** Один канал DCI (`DCI-CARRIER-A`); ECMP далі хешує 50% потоків `DC-ALPHA <-> DC-BETA` у биту трубу!',
            '**Очікувана поведінка control plane:** BGP/BFD оманливо тримаються Up або перериваються кожні 15–90 с без чистого перемикання.',
            '**Очікуваний вплив на пересилання:** Катастрофічний обвал швидкості TCP для половини хешів ECMP.',
            '**Вплив на бізнес:** `TENANT-ERP` та `SRDF/A` періодично зависають; діагностика складна, бо моніторинг показує «зелений» порт.',
            '**Діагностичні докази:** `show interface ethernet 1/1 counters errors` показує швидке зростання `FCS-Err`/`CRC`; `show interface transceiver details` виявляє деградацію Rx або високий pre-FEC BER.',
            '**Процедура відновлення:** **Негайно** виконайте `shutdown` на `Eth1/1` з боку `ALPHA-BGW-1` (і сусіда ISN), щоб перевести 100% трафіку на чистий `DCI-CARRIER-B`; вимагайте чистку/заміну оптики.',
            '**Залишкова невизначеність:** Передчасне повернення порту без добового тесту ризикує повернути втрати.',
            '**Приймальні тести:** (1) Миттєве відновлення TCP після `shutdown` `Eth1/1`; (2) 24-годинний чистий тест без CRC перед увімкненням.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #08: Чорна діра Anycast BGW VIP через занадто короткий Delay-Restore',
          detail: [
            '**Початкові умови:** `ALPHA-BGW-1` перезавантажується після оновлення NX-OS; у `evpn multisite border-gateway 100` помилково задано `delay-restore time 5` замість `300`.',
            '**Компонент, що відмовив:** Координація таймерів control plane на `ALPHA-BGW-1` під час старту.',
            '**Послідовність відмови:** `ALPHA-BGW-1` стартує -> `Eth1/49` і `Eth1/1` підіймаються -> `delay-restore` спливає за 5 секунд -> `ALPHA-BGW-1` анонсує `10.100.255.100/32` в `ISN-RS-1/2` РАНІШЕ, ніж iBGP RR вивчить 10 000 локальних маршрутів Type-2 -> `DC-BETA` шле 50% трафіку на порожній `ALPHA-BGW-1`, який його дропає!',
            '**Масштаб ураження:** 50% вхідного трафіку `DC-BETA -> DC-ALPHA` упродовж 30–90 с збіжності BGP.',
            '**Очікувана поведінка control plane:** `10.100.255.100/32` потрапляє в ISN ECMP передчасно, поки L2RIB/FIB на `ALPHA-BGW-1` порожній.',
            '**Очікуваний вплив на пересилання:** Короткочасний 50% blackhole при кожному перезавантаженні BGW.',
            '**Вплив на бізнес:** Різкий сплеск помилок `TENANT-ERP` і `TENANT-OT-WMS` одразу після планового ребуту BGW.',
            '**Діагностичні докази:** `show nve multisite dci-links` Up, поки `show bgp l2vpn evpn summary` до Spine RR у `Connect` чи з неповними префіксами; конфіг містить `delay-restore time 5`.',
            '**Процедура відновлення:** Стандартизуйте `delay-restore time 300` (або >= 2x повної збіжності фабрики) на всіх BGW через шаблон `ND-CLUSTER-01`.',
            '**Залишкова невизначеність:** Для дуже великих таблиць (> 50k MAC/IP) заміряйте фактичний час холодного старту в стенді.',
            '**Приймальні тести:** (1) Перезавантажте `ALPHA-BGW-1` у вікні робіт; (2) Переконайтеся, що `10.100.255.100` утримується до 100% префіксів RR; (3) Нуль втрат пакетів.'
          ].join('\n')
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не залишайте BGW у продакшені без обох функцій `evpn multisite fabric-tracking` і `evpn multisite dci-tracking`, і не ігноруйте зростання лічильників CRC/FCS на «зеленому» порту DCI — деградація 3% шкодить TCP та `SRDF/S` сильніше, ніж негайний `shutdown` битого лінку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зробіть `checkpoint pre-bgw-triage` на NX-OS перед зміною `delay-restore`, `dci-tracking` чи вимкненням деградованого порту. При небажаному зсуві трафіку після ізоляції `Eth1/1` поверніть `no shutdown` лише після перевірки оптичного BER або виконайте `rollback running-config checkpoint pre-bgw-triage`.'
        }
      ],
      cliTitles: [
        'Тріаж помилок CRC на DCI, стану Tracking і Delay-Restore на ALPHA-BGW-1 (Simulated evidence)',
        'Екстрена ізоляція деградованого порту та стандарт 300s Delay-Restore на BGW (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 counters errors` виявляє оптичні деградації CRC/FCS до настання LOS, `show nve multisite fabric-links` підтверджує авто-відкликання Anycast VIP при ізоляції від Spine, а `delay-restore time 300` усуває чорні діри при перезавантаженні.',
      comparisonTable: {
        title: 'Зведення кейсів відмов #01–#08: швидкість виявлення проти радіуса ураження',
        headers: ['Кейс #', 'Сценарій відмови', 'Швидкість виявлення', 'Авто-перемикання', 'Головна залишкова пастка'],
        rows: [
          ['#01', 'Обрив одного DCI', '< 200 мс (BFD)', 'Перехід на DCI-CARRIER-B', '50% смуги -> стежте за RTT SRDF/S'],
          ['#02', 'Обрив обох DCI', '< 200 мс (BFD)', 'Розрив DCI + Свідок', 'Split-brain, якщо лишити WAN VIP'],
          ['#03', 'Прихований SRLG-обрив', '< 10 мс одночасно', 'Аналогічно подвійному обриву', 'Довгий ремонт труби (8–24+ год)'],
          ['#04', 'Відмова одного BGW', '< 1 с (OSPF/BGP BFD)', 'Другий BGW бере 100% + DF', 'Майданчик без резерву N+0 до RMA'],
          ['#05', 'Відмова обох BGW', '< 1 с', 'Site 100 відрізаний від DCI', 'Окремі Border Leaf можуть створити split-brain'],
          ['#06', 'Ізоляція BGW від Spine', 'Миттєво (`fabric-tracking`)', 'VIP знято на другий BGW', '50% blackhole без tracking'],
          ['#07', 'CRC-деградація DCI', 'Повільно (немає LOS!)', 'Не перемикається чисто!', 'Потрібен ручний `shutdown` порту'],
          ['#08', 'Короткий `delay-restore`', 'При ребуті BGW', '50% вхідний blackhole 30–90 с', 'Обовʼязково `delay-restore time 300`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Міжмайданчикова швидкість TCP падає нижче 2 Mbps між DC-ALPHA і DC-BETA при «зелених» портах і сесіях BGP',
          causes: [
            'Оптична деградація (помилки CRC/FCS) на `DCI-CARRIER-A` дропає великі кадри VXLAN, пропускаючи малі Keepalives (Кейс #07).',
            'ECMP далі направляє 50% потоків через пошкоджений канал.'
          ],
          resolution: [
            'Перевірте `show interface counters errors` та `show interface transceiver details` на всіх портах DCI чотирьох BGW.',
            'Негайно зробіть `shutdown` брудному лінку, щоб перевести 100% на чистий канал, і замовте ремонт у оператора.'
          ]
        },
        {
          symptom: 'Кожне планове перезавантаження ALPHA-BGW-1 викликає 45 секунд втрати пакетів одразу після підняття портів',
          causes: [
            'Таймер `delay-restore time` замалий (< 30 с), через що `10.100.255.100` рекламується до завершення iBGP EVPN RR (Кейс #08).'
          ],
          resolution: [
            'Встановіть `delay-restore time 300` у `evpn multisite border-gateway` на всіх майданчиках через `ND-CLUSTER-01`.',
            'Повторіть тестовий ребут у вікні робіт і переконайтесь у відсутності втрат.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому два контракти з різними телеком-операторами (DCI-CARRIER-A і DCI-CARRIER-B) усе одно можуть впасти одночасно від однієї фізичної аварії?',
          a: 'B1-B2: Обидва оператори нерідко орендують оптику в одній підземній трубі, на мосту чи в колодязі (прихований SRLG). Деталі Senior: Логічне різноманіття постачальників не гарантує фізичного різноманіття трас. Без перевірки OTDR та карт KMZ, що підтверджують відсутність спільних колодязів і мостових переходів, один ківш екскаватора перебиває обидва канали в межах мілісекунд (Кейс #03). Уточнення: Як EuroForge захищається від колапсу метро-SRLG? Через географічно винесений `DR-GAMMA`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому деградація 3% CRC на лінку DCI зазвичай небезпечніша та складніша в діагностиці, ніж повний обрив волокна?',
          a: 'B1-B2: При обриві перемикання стається миттєво, а при CRC порт лишається Up і трафік продовжує застрягати на битому шляху. Деталі Senior: На жорсткому LOS BFD рве сесію за < 200 мс і переводить потоки на `DCI-CARRIER-B`. На деградації (Кейс #07) `Eth1/1` фізично Up, дрібні контрольні пакети інколи проходять, а 1500–9216B VXLAN-кадри масово втрачаються, обвалюючи TCP на половині хешів ECMP. Уточнення: Яка найшвидша перша допомога? Адміністративний `shutdown` брудного інтерфейсу.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Опишіть поведінку ALPHA-BGW-1 у разі втрати всіх аплінків до Spine при живих лінках DCI — з `fabric-tracking` та без нього.',
          a: 'B1-B2: З `fabric-tracking` BGW гасить свій VIP, передаючи трафік сусіду; без нього вхідні пакети мовчки губляться. Деталі Senior: У Кейсі #06 `ALPHA-BGW-1` зберігає BGP до `ISN-RS-1/2` через `Eth1/1-2`. Без `fabric-tracking` він далі анонсує `10.100.255.100/32`, затягуючи 50% трафіку з `DC-BETA` в ізольований вузол. Увімкнений `evpn multisite fabric-tracking` змушує зняти VIP і вимкнути інкапсуляцію, переводячи все на `ALPHA-BGW-2`. Уточнення: Де треба вішати `fabric-tracking`? На кожному порті до Spine на всіх BGW.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ребут BGW із `delay-restore time 5` створює тимчасовий 50% blackhole, хоча всі інтерфейси й OSPF сусіди вже Up?',
          a: 'B1-B2: BGW починає притягувати зовнішній VXLAN-трафік раніше, ніж встигає вивчити локальні маршрути EVPN від своїх Spine. Деталі Senior: Андерлей OSPF підіймається за секунди, тож при малому `delay-restore` (Кейс #08) `10.100.255.100` одразу потрапляє в ISN ECMP. Водночас iBGP EVPN з локальними Spine RR ще 30–90 с синхронізує тисячі Type-2/Type-5 у L2RIB/FIB, і прибулі пакети падають через брак локальних VTEP. Уточнення: Яке значення це знімає? `delay-restore time 300` (більше за час повної збіжності фабрики).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання кейсів матриці відмов #01–#08',
        objectives: [
          'Розрізняти чистий обрив LOS, прихований SRLG та оптичну деградацію CRC',
          'Перевіряти логіку `fabric-tracking`, `dci-tracking` та `delay-restore time 300`'
        ],
        steps: [
          'Порівняйте сигнатури Кейсу #01 (чистий обрив) та Кейсу #07 (CRC-деградація) і поясніть, чому BFD може не помітити 3% FCS.',
          'Простежте пересилання в Кейсі #06 (`ALPHA-BGW-1` без Spine) із `fabric-tracking` та без нього.',
          'Зіставте таймер `delay-restore` із часом заповнення повної таблиці BGP EVPN фабрики.'
        ]
      }
    },
    {
      title: 'Macierz awarii Multi-Site: przypadki #01–#08 (cięcia DCI, SRLG, awarie 1/2 BGW, izolacja Spine-BGW)',
      designBrief:
        'Przeanalizuj scenariusze macierzy awarii Multi-Site #01–#08 w EuroForge: przerwania DCI-CARRIER-A/B, ukryte włókna SRLG, awarie pojedynczego i obu BGW, izolację Spine-BGW, degradacje optyczne CRC oraz pułapkę delay-restore.',
      overview:
        'Usterki warstwy transportowej i bramek granicznych (**BGW**) to pierwsza linia testu odporności międzyośrodkowej. W EuroForge `ALPHA-BGW-1/2` (`Site 100`) i `BETA-BGW-1/2` (`Site 200`) łączą się przez `DCI-CARRIER-A` (`SRLG-A`) oraz `DCI-CARRIER-B` (`SRLG-B`) z `ISN-RS-1/2` (`AS 65000`). Pojedyncze awarie przełączają się subsekundowo dzięki BFD/ECMP, ale ukryte **SRLG**, równoczesna utrata obu BGW, odcięcie BGW od Spine, błędy CRC bez utraty linku oraz zbyt krótki `delay-restore` wywołują zupełnie inne skutki. Przypadki `#01`–`#08` dostarczają pełnych procedur.',
      keyConcepts: [
        {
          term: 'Fizyczna dywersyfikacja SRLG vs logiczna dywersyfikacja operatorów',
          detail: 'Zakup łączy od dwóch operatorów (`DCI-CARRIER-A` i `DCI-CARRIER-B`) nie daje żadnej odporności, jeśli oba biegną tym samym przepustem mostowym lub studzienką (**ukryte SRLG**).'
        },
        {
          term: 'Asymetryczna awaria BGW: DCI Up / Fabric Down',
          detail: 'Odizolowany BGW bez łączy do Spine (`fabric-tracking`) musi natychmiast wycofać swój Anycast VIP (`10.100.255.100`), aby zdalne ośrodki kierowały 100% ruchu do sprawnego partnera BGW.'
        },
        {
          term: 'Twarde cięcie vs optyczna degradacja CRC/FCS (Brownout)',
          detail: 'Czyste przerwanie wywołuje LOS i timeout BFD (< 1 s). Brudny konektor z 2% błędów CRC utrzymuje port `Eth1/1` jako Up, po cichu zrzucając duże ramki VXLAN i paraliżując TCP.'
        },
        {
          term: 'Margines bezpieczeństwa timera Delay-Restore',
          detail: 'Podczas powrotu BGW `delay-restore time` wstrzymuje rozgłaszanie Anycast VIP (`10.100.255.100`), aż underlay OSPF i trasy EVPN Type-2/Type-5 całkowicie się zsynchronizują.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Failure Case #01: Przerwanie jednego operatora DCI (DCI-CARRIER-A Down)',
          detail: [
            '**Warunki początkowe:** `DC-ALPHA` (Site 100) i `DC-BETA` (Site 200) działają w Active/Active EVPN Multi-Site; `DCI-CARRIER-A` (2.8 ms RTT) i `DCI-CARRIER-B` (3.4 ms RTT) są Up; replikacja `SRDF/S` aktywna.',
            '**Uszkodzony komponent:** Fizyczny obwód DWDM `DCI-CARRIER-A` między BGW `DC-ALPHA` i `ISN-RS-1`.',
            '**Sekwencja awarii:** Przerwanie włókna -> Optyczny LOS na `ALPHA-BGW-1 Eth1/1` -> BFD spada w ~150 ms -> Sesja eBGP z `ISN-RS-1` upada -> ECMP usuwa next-hop `DCI-CARRIER-A` i przenosi 100% ruchu na `DCI-CARRIER-B`.',
            '**Zakres:** Przekrój transportowy (`SRLG-A`); oba ośrodki i wszystkie BGW sprawne.',
            '**Oczekiwane zachowanie control plane:** BGW utrzymują `evpn multisite dci-tracking` w stanie Up przez żywy `DCI-CARRIER-B`; BGP EVPN zbiega przez `ISN-RS-2` w < 1 s.',
            '**Oczekiwany wpływ na przekazywanie:** Zero strat po zbieżności BFD/ECMP (< 200 ms); RTT rośnie z 2.8 do 3.4 ms; przepustowość maleje o 50%.',
            '**Wpływ biznesowy:** Przezroczysty dla `TENANT-ERP` i `TENANT-OT-WMS`, o ile `DCI-CARRIER-B` nie wysyci się backupami podbijając RTT > 5 ms dla `SRDF/S`.',
            '**Dowody diagnostyczne:** `show nve multisite dci-links` pokazuje `DCI-CARRIER-A` Down / `DCI-CARRIER-B` Up; `show bfd neighbors` pokazuje `ISN-RS-1` down; `show policy-map interface` potwierdza 0 odrzuceń priorytetowych na `Eth1/2`.',
            '**Procedura odtwarzania:** Zgłoś naprawę optyczną do Operatora A; sprawdź poziomy Rx/Tx DOM oraz 24-godzinny test bez CRC przed podniesieniem `Eth1/1`; zweryfikuj powrót ECMP.',
            '**Pozostała niepewność:** Przy szczytowym ruchu na `DCI-CARRIER-B` opóźnienie zapisu `SRDF/S` może wzrosnąć — monitoruj telemetrię macierzy.',
            '**Testy akceptacyjne:** (1) `ping 10.200.255.200 df-bit packet-size 9188` — 100%; (2) 0 odrzuceń kolejki sync; (3) Macierz potwierdza `SRDF/S Synchronized` (< 4 ms RTT); (4) Czasy ERP w normie.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #02: Równoczesne przerwanie obu operatorów DCI (DCI-CARRIER-A + DCI-CARRIER-B Down)',
          detail: [
            '**Warunki początkowe:** Oba ośrodki sprawne; `TENANT-ERP` rozciągnięty na `L2VNI 30110`; `SRDF/S` aktywna; `DR-GAMMA` dostępny niezależnym łączem OOB/WAN świadka.',
            '**Uszkodzony komponent:** Jednoczesna utrata `DCI-CARRIER-A` i `DCI-CARRIER-B` (pełna izolacja metro DCI).',
            '**Sekwencja awarii:** BGW `DC-ALPHA` i `DC-BETA` tracą wszystkie łącza `dci-tracking` -> Timer BFD wygasa -> BGW zamykają tunele `nve1` multisite -> `track 100` spada -> Świadek w `DR-GAMMA` rozstrzyga kworum.',
            '**Zakres:** Cała płaszczyzna DCI `DC-ALPHA <-> DC-BETA`; lokalne fabryki w każdym DC działają.',
            '**Oczekiwane zachowanie control plane:** Obie pary BGW wycofują zdalne trasy EVPN i gaszą Anycast VIP DCI; warunkowe śledzenie WAN zdejmuje VIP z przegranego ośrodka (`DC-ALPHA`).',
            '**Oczekiwany wpływ na przekazywanie:** 100% ruchu VXLAN między ośrodkami wstrzymane; lokalna komunikacja w `DC-ALPHA` i `DC-BETA` trwa.',
            '**Wpływ biznesowy:** Wysokie ryzyko split-brain w `TENANT-ERP`, jeśli WAN dociera do obu stron; `SRDF/S` zatrzymuje się na zablokowanej macierzy; zakłady przechodzą na `DC-BETA`.',
            '**Dowody diagnostyczne:** Wszystkie `show nve multisite dci-links` Down; `show track 100` Down; `show bgp l2vpn evpn summary` w `Idle/Active`; logi macierzy wskazują decyzję świadka `DR-GAMMA`.',
            '**Procedura odtwarzania:** Potwierdź własność dzierżawy na `DC-BETA` i fencing LUN/WAN VIP w `DC-ALPHA`; napraw co najmniej jedno DCI; utrzymuj `DC-ALPHA` w izolacji do pełnej resynchronizacji macierzy.',
            '**Pozostała niepewność:** Zapisy w `DC-ALPHA` na milisekundy przed zakończeniem fencingu wymagają uzgodnienia DBA.',
            '**Testy akceptacyjne:** (1) Brak WAN VIP `DC-ALPHA` w sieci WAN; (2) Baza `TENANT-ERP` w `DC-BETA` jedynym R/W; (3) `FW-BETA-HA` czysty; (4) GSLB zwraca wyłącznie `10.200.50.x`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #03: Ukryte wspólne włókno SRLG (obaj operatorzy w tym samym kanale)',
          detail: [
            '**Warunki początkowe:** Zarząd zakłada pełną dywersyfikację `DCI-CARRIER-A` i `DCI-CARRIER-B`; `SRDF/S` i `TENANT-ERP` rozciągnięte między Site 100 i 200.',
            '**Uszkodzony komponent:** Pojedyncza rura teletechniczna na moście mieszcząca kable obu operatorów naraz.',
            '**Sekwencja awarii:** Prace budowlane przecinają przepust -> `DCI-CARRIER-A` i `DCI-CARRIER-B` padają w odstępie < 5 ms -> Identyczny skutek jak całkowity podział DCI mimo dwóch umów.',
            '**Zakres:** Obaj operatorzy metro (`SRLG-A` + `SRLG-B` sklejone w jedną usterkę); WAN do `DR-GAMMA` nienaruszony.',
            '**Oczekiwane zachowanie control plane:** Wszystkie porty `dci-tracking` spadają jednocześnie; sesje BGP EVPN do `ISN-RS-1/2` zrywają się; `track 100` uruchamia fencing.',
            '**Oczekiwany wpływ na przekazywanie:** Natychmiastowa utrata nakładki `DC-ALPHA <-> DC-BETA` oraz replikacji `SRDF/S`.',
            '**Wpływ biznesowy:** Nagła utrata redundancji metro podważa założenia Active/Active; świadek `DR-GAMMA` blokuje split-brain, wymuszając pracę na `DC-BETA` lub `DR-GAMMA`.',
            '**Dowody diagnostyczne:** Równoczesne znaczniki optycznego LOS (`< 10 ms` różnicy) na `Eth1/1` i `Eth1/2`; pomiar OTDR daje identyczny kilometraż awarii dla obu łączy.',
            '**Procedura odtwarzania:** Ogłoś izolację metro DCI; utrzymuj `DC-BETA` jako jedyny aktywny ośrodek (lub aktywuj `DR-GAMMA`); po incydencie zażądaj audytu KMZ/OTDR i rozdzielenia SRLG.',
            '**Pozostała niepewność:** Naprawa uszkodzonej kanalizacji trwa 8–24+ h; główną ochroną staje się asynchroniczny RPO do `DR-GAMMA`.',
            '**Testy akceptacyjne:** (1) Pojedynczy Primary w `DC-BETA`; (2) Replikacja async `DC-BETA -> DR-GAMMA` aktywna; (3) Audyt KMZ/OTDR potwierdza rozłączne studzienki.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #04: Awaria pojedynczego BGW (utrata obudowy ALPHA-BGW-1)',
          detail: [
            '**Warunki początkowe:** `ALPHA-BGW-1` i `ALPHA-BGW-2` aktywne z Anycast VIP `10.100.255.100/32` i równymi metrykami OSPF/BGP.',
            '**Uszkodzony komponent:** Awaria zasilaczy lub superwizora `ALPHA-BGW-1`.',
            '**Sekwencja awarii:** `ALPHA-BGW-1` traci zasilanie -> Timery BFD OSPF/BGP do lokalnych Spine wygasają (< 150 ms) -> Underlay usuwa ścieżkę `ALPHA-BGW-1` -> `ISN-RS-1/2` wycofują next-hop -> `ALPHA-BGW-2` przejmuje 100% ruchu Site 100.',
            '**Zakres:** Pojedynczy węzeł (`ALPHA-BGW-1`); 50% pojemności DCI pozostaje na `ALPHA-BGW-2`.',
            '**Oczekiwane zachowanie control plane:** `ALPHA-BGW-2` utrzymuje wszystkie sesje EVPN i automatycznie przejmuje rolę BUM Designated Forwarder (DF) dla rozciągniętych L2VNI.',
            '**Oczekiwany wpływ na przekazywanie:** Krótki mikro-spadek (< 1 s) podczas konwergencji BFD; dalszy ruch płynie przez `ALPHA-BGW-2`, jeśli wystarczy pasma.',
            '**Wpływ biznesowy:** Brak dla `TENANT-ERP` i `TENANT-OT-WMS`, dopóki szczyt ruchu nie wysyci łączy `ALPHA-BGW-2`.',
            '**Dowody diagnostyczne:** `show ip ospf neighbors` i `show bgp l2vpn evpn summary` wykazują brak `ALPHA-BGW-1`; `ALPHA-BGW-2` utrzymuje własność DF.',
            '**Procedura odtwarzania:** Wymień sprzęt RMA; odtwórz konfigurację z `ND-CLUSTER-01` lub backupu; upewnij się, że `delay-restore time 300` wstrzymuje VIP do pełnej synchronizacji.',
            '**Pozostała niepewność:** Site 100 pracuje bez redundancji BGW (N+0) — wstrzymaj prace na `ALPHA-BGW-2`.',
            '**Testy akceptacyjne:** (1) `show nve peers` na `ALPHA-BGW-2` czysty; (2) Zero odrzuceń w kolejkach DCI; (3) Po RMA odliczanie `delay-restore` kończy się bez strat.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #05: Równoczesna awaria obu BGW (ALPHA-BGW-1 + ALPHA-BGW-2 Down)',
          detail: [
            '**Warunki początkowe:** Oba BGW w `DC-ALPHA` dzielą ten sam listwę PDU lub przechodzą równoczesny wadliwy restart ISSU.',
            '**Uszkodzony komponent:** Oba węzły `ALPHA-BGW-1` i `ALPHA-BGW-2` niedostępne naraz.',
            '**Sekwencja awarii:** `10.100.255.100/32` znika z underlay i `ISN-RS-1/2` -> Wszystkie trasy Type-2/Type-5 Site 100 wygasają -> Łączność rozciągniętych L2/L3VNI z `DC-BETA` zostaje zerwana.',
            '**Zakres:** Cała granica Multi-Site DCI w `DC-ALPHA`; wewnętrzny ruch Leaf-Spine w `DC-ALPHA` działa (odizolowana wyspa).',
            '**Oczekiwane zachowanie control plane:** `BETA-BGW-1/2` czyszczą wpisy Site 100; jeśli Border Leafy `DC-ALPHA` są osobne od BGW, wyjście WAN może dalej działać (zagrożenie split-brain!).',
            '**Oczekiwany wpływ na przekazywanie:** 100% strat między nakładkami VXLAN `DC-ALPHA` i `DC-BETA`.',
            '**Wpływ biznesowy:** Przepływy międzyośrodkowe `TENANT-ERP` padają; ryzyko split-brain przy działającym WAN w `DC-ALPHA`.',
            '**Dowody diagnostyczne:** `ISN-RS-1/2` pokazują 0 sąsiadów z AS `65100`; brak `10.100.255.100` w tablicy `BETA-BGW-1`.',
            '**Procedura odtwarzania:** Zablokuj WAN/BD `DC-ALPHA`, jeśli `DC-BETA` przejęło Primary; podnoś BGW pojedynczo na rozdzielonym zasilaniu A+B z `delay-restore time 300`.',
            '**Pozostała niepewność:** Jeśli replikacja IP pamięci szła przez BGW, natychmiast sprawdź stan `SRDF/S`.',
            '**Testy akceptacyjne:** (1) `DC-BETA` jedynym Primary ERP; (2) Rozdzielone tory zasilania A+B dla `ALPHA-BGW-1/2`; (3) Czysty `show bgp l2vpn evpn` po powrocie.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #06: Izolacja BGW od Spine (ALPHA-BGW-1: Fabric Down / DCI Up)',
          detail: [
            '**Warunki początkowe:** `ALPHA-BGW-1` ma `evpn multisite fabric-tracking` na `Eth1/49-50` do Spine oraz `dci-tracking` na `Eth1/1-2`.',
            '**Uszkodzony komponent:** Wszystkie połączenia ze Spine (`Eth1/49-50`) na `ALPHA-BGW-1` spadają (wadliwa seria SFP lub błąd OSPF).',
            '**Sekwencja awarii:** `Eth1/49-50` padają -> `ALPHA-BGW-1` traci wszystkie łącza `fabric-tracking` -> NX-OS automatycznie wygasza `nve1` multisite VIP `10.100.255.100` na `ALPHA-BGW-1` i wycofuje rozgłoszenia do `ISN-RS-1/2`.',
            '**Zakres:** Wewnętrzna granica `ALPHA-BGW-1`; `ALPHA-BGW-2` zachowuje pełną łączność ze Spine i DCI.',
            '**Oczekiwane zachowanie control plane:** Z `fabric-tracking` `ALPHA-BGW-1` czysto wycofuje `10.100.255.100`. **KRYTYCZNY BŁĄD BEZ TEGO:** bez `fabric-tracking` `ALPHA-BGW-1` nadal ściąga z DCI 50% przychodzącego ECMP `DC-BETA -> DC-ALPHA` i gubi pakiety!',
            '**Oczekiwany wpływ na przekazywanie:** Z trackingiem: przełączenie < 1 s na `ALPHA-BGW-2`. Bez trackingu: cichy 50% blackhole.',
            '**Wpływ biznesowy:** Poważne przerwy ERP/OT-WMS przy pominięciu `fabric-tracking` w szablonie NDFC.',
            '**Dowody diagnostyczne:** `show nve multisite fabric-links` pokazuje wszystkie Down; `loopback100` wyłączony; `ISN-RS-1` widzi next-hop wyłącznie na `ALPHA-BGW-2`.',
            '**Procedura odtwarzania:** Przywróć łącza Spine (`Eth1/49-50`) i sprawdź OSPF/iBGP RR przed upływem `delay-restore`.',
            '**Pozostała niepewność:** Zweryfikuj obecność `fabric-tracking` na każdym BGW we wszystkich trzech ośrodkach.',
            '**Testy akceptacyjne:** (1) `show running-config | include fabric-tracking` obecny na wszystkich łączach BGW; (2) Symetryczne ECMP przywrócone.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #07: Drgania / degradacja portu DCI (błędy CRC/FCS bez zrzutu linku)',
          detail: [
            '**Warunki początkowe:** `ALPHA-BGW-1 Eth1/1` (`DCI-CARRIER-A`) fizycznie Up na 100G; sesja eBGP do `ISN-RS-1` aktywna.',
            '**Uszkodzony komponent:** Brudne złącze optyczne lub uszkodzony transponder DWDM wprowadzający 3–8% błędów CRC/FCS.',
            '**Sekwencja awarii:** Łącze pozostaje optycznie Up (brak LOS) -> Duże ramki 9216B VXLAN padają na FCS znacznie częściej niż małe 64B pakiety BFD/BGP -> Przepływy TCP zamierają, a control plane okresowo zrywa sesje.',
            '**Zakres:** Pojedynczy obwód DCI (`DCI-CARRIER-A`); ECMP dalej kieruje 50% przepływów `DC-ALPHA <-> DC-BETA` na uszkodzony tor!',
            '**Oczekiwane zachowanie control plane:** BGP/BFD zwodniczo utrzymują się Up lub zrywają co 15–90 s bez czystego przełączenia.',
            '**Oczekiwany wpływ na przekazywanie:** Katastrofalny spadek przepustowości TCP na połowie haszy ECMP.',
            '**Wpływ biznesowy:** `TENANT-ERP` i `SRDF/A` okresowo zacinają się; trudne do wykrycia, bo dashboardy widzą port jako „Up”.',
            '**Dowody diagnostyczne:** `show interface ethernet 1/1 counters errors` wykazuje szybko rosnące `FCS-Err`/`CRC`; `show interface transceiver details` pokazuje spadek Rx lub wysoki pre-FEC BER.',
            '**Procedura odtwarzania:** **Natychmiast** wykonaj `shutdown` na `Eth1/1` w `ALPHA-BGW-1` (i po stronie ISN), wymuszając 100% ruchu na czysty `DCI-CARRIER-B`; zgłoś czyszczenie/wymianę optyki.',
            '**Pozostała niepewność:** Zbyt szybkie włączenie bez 24h testu ryzykuje nawrót strat pakietów.',
            '**Testy akceptacyjne:** (1) Natychmiastowy powrót wydajności TCP po `shutdown` `Eth1/1`; (2) 24-godzinny test zerowych błędów CRC przed ponownym włączeniem.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #08: Czarna dziura Anycast BGW VIP przez zbyt krótki Delay-Restore',
          detail: [
            '**Warunki początkowe:** `ALPHA-BGW-1` restartuje się po aktualizacji NX-OS; w `evpn multisite border-gateway 100` błędnie ustawiono `delay-restore time 5` zamiast `300`.',
            '**Uszkodzony komponent:** Koordynacja timerów control plane na podnoszącym się `ALPHA-BGW-1`.',
            '**Sekwencja awarii:** `ALPHA-BGW-1` wstaje -> `Eth1/49` i `Eth1/1` są Up -> `delay-restore` wygasa po 5 sekundach -> `ALPHA-BGW-1` rozgłasza `10.100.255.100/32` do `ISN-RS-1/2` ZANIM lokalny iBGP RR nauczy się 10 000 tras Type-2 -> `DC-BETA` kieruje 50% ruchu na pusty `ALPHA-BGW-1`, który go gubi!',
            '**Zakres:** 50% przychodzącego ruchu `DC-BETA -> DC-ALPHA` przez 30–90 s konwergencji BGP.',
            '**Oczekiwane zachowanie control plane:** `10.100.255.100/32` trafia do ISN ECMP zbyt wcześnie, gdy L2RIB/FIB na `ALPHA-BGW-1` jest jeszcze pusty.',
            '**Oczekiwany wpływ na przekazywanie:** Przejściowy 50% blackhole przy każdym restarcie BGW.',
            '**Wpływ biznesowy:** Gwałtowny skok błędów `TENANT-ERP` i `TENANT-OT-WMS` tuż po planowym restarcie BGW.',
            '**Dowody diagnostyczne:** `show nve multisite dci-links` Up, podczas gdy `show bgp l2vpn evpn summary` do Spine RR jest w `Connect` lub ma niepełną liczbę prefiksów; konfiguracja ma `delay-restore time 5`.',
            '**Procedura odtwarzania:** Ujednolić `delay-restore time 300` (lub >= 2x pełnej konwergencji fabryki) na wszystkich BGW szablonem `ND-CLUSTER-01`.',
            '**Pozostała niepewność:** W bardzo dużych tablicach (> 50k MAC/IP) zmierz rzeczywisty czas zimnego startu w laboratorium.',
            '**Testy akceptacyjne:** (1) Przetestuj restart `ALPHA-BGW-1` w oknie serwisowym; (2) Potwierdź wstrzymanie `10.100.255.100` do 100% prefiksów RR; (3) Zero strat pakietów.'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie pozostawiaj BGW w produkcji bez obu funkcji `evpn multisite fabric-tracking` oraz `evpn multisite dci-tracking` i nie ignoruj rosnących błędów CRC/FCS na „zielonym” porcie DCI — 3% degradacji paraliżuje TCP i `SRDF/S` znacznie mocniej niż natychmiastowy `shutdown` uszkodzonego łącza.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wykonaj `checkpoint pre-bgw-triage` na NX-OS przed zmianą `delay-restore`, `dci-tracking` lub wyłączeniem zdegradowanego portu. Przy nieoczekiwanym przesunięciu ruchu po izolacji `Eth1/1` przywróć `no shutdown` dopiero po potwierdzeniu stabilnego optycznego BER albo cofnij przez `rollback running-config checkpoint pre-bgw-triage`.'
        }
      ],
      cliTitles: [
        'Triaż błędów CRC na DCI, statusu Tracking i Delay-Restore na ALPHA-BGW-1 (Simulated evidence)',
        'Awaryjna izolacja zdegradowanego portu oraz standaryzacja 300s Delay-Restore na BGW (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 counters errors` ujawnia optyczne degradacje CRC/FCS przed utratą LOS, `show nve multisite fabric-links` potwierdza automatyczne wycofanie Anycast VIP przy izolacji od Spine, a `delay-restore time 300` eliminuje blackholing przy restarcie.',
      comparisonTable: {
        title: 'Podsumowanie przypadków #01–#08: szybkość detekcji vs promień awarii',
        headers: ['Przypadek #', 'Scenariusz awarii', 'Szybkość detekcji', 'Auto-przełączenie', 'Główna pozostała pułapka'],
        rows: [
          ['#01', 'Cięcie jednego DCI', '< 200 ms (BFD)', 'Przejście na DCI-CARRIER-B', '50% pasma -> obserwuj RTT SRDF/S'],
          ['#02', 'Cięcie obu DCI', '< 200 ms (BFD)', 'Izolacja DCI + Świadek', 'Split-brain, jeśli zostaną WAN VIP'],
          ['#03', 'Ukryte cięcie SRLG', '< 10 ms naraz', 'Jak podwójne cięcie DCI', 'Długa naprawa kanalizacji (8–24h+)'],
          ['#04', 'Awaria jednego BGW', '< 1 s (OSPF/BGP BFD)', 'Drugi BGW bierze 100% + DF', 'Brak redundancji BGW (N+0) do RMA'],
          ['#05', 'Awaria obu BGW', '< 1 s', 'Site 100 odcięty od DCI', 'Osobne Border Leaf mogą dać split-brain'],
          ['#06', 'Utrata uplinków Spine BGW', 'Natychmiast (`fabric-tracking`)', 'VIP zdjęty na drugi BGW', '50% blackhole bez trackingu'],
          ['#07', 'Degradacja CRC na porcie DCI', 'Wolno (brak LOS!)', 'Brak czystego przełączenia!', 'Wymagany ręczny `shutdown` portu'],
          ['#08', 'Krótki `delay-restore`', 'Przy restarcie BGW', '50% blackhole przez 30–90 s', 'Wymagane `delay-restore time 300`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wydajność TCP między DC-ALPHA i DC-BETA spada poniżej 2 Mbps przy „zielonych” portach i sesjach BGP',
          causes: [
            'Degradacja optyczna (błędy CRC/FCS) na `DCI-CARRIER-A` odrzuca duże ramki VXLAN, przepuszczając małe pakiety Keepalive (Przypadek #07).',
            'ECMP nadal kieruje 50% przepływów przez uszkodzony tor.'
          ],
          resolution: [
            'Sprawdź `show interface counters errors` oraz `show interface transceiver details` na wszystkich portach DCI czterech BGW.',
            'Natychmiast wyłącz (`shutdown`) zabrudzone łącze, przenosząc 100% ruchu na czysty tor, i zleć naprawę u operatora.'
          ]
        },
        {
          symptom: 'Każdy planowy restart ALPHA-BGW-1 wywołuje 45-sekundowe straty pakietów tuż po wstaniu portów',
          causes: [
            'Timer `delay-restore time` był zbyt krótki (< 30 s), rozgłaszając `10.100.255.100` przed zbieżnością lokalnego iBGP EVPN RR (Przypadek #08).'
          ],
          resolution: [
            'Ustaw `delay-restore time 300` w `evpn multisite border-gateway` we wszystkich ośrodkach przez `ND-CLUSTER-01`.',
            'Powtórz testowy restart w oknie serwisowym i potwierdź zero strat.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwa obwody od różnych operatorów telekomunikacyjnych (DCI-CARRIER-A i DCI-CARRIER-B) mogą mimo to paść jednocześnie w jednej awarii fizycznej?',
          a: 'B1-B2: Obaj operatorzy często prowadzą włókna w tym samym przepuście, moście lub studzience bez wiedzy klienta (ukryte SRLG). Szczegóły Senior: Logiczna dywersyfikacja dostawców nie gwarantuje fizycznej rozłączności tras. Bez audytu OTDR i map KMZ potwierdzających brak wspólnych studzienek i przepustów jedna koparka przecina oba łącza w odstępie milisekund (Przypadek #03). Uzupełnienie: Jak EuroForge zabezpiecza się przed kolapsem metro-SRLG? Poprzez geograficznie odległy `DR-GAMMA`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego 3% błędów CRC na łączu DCI bywa trudniejsze w diagnozie i groźniejsze od całkowitego przerwania światłowodu?',
          a: 'B1-B2: Przerwanie światłowodu przełącza ruch natychmiast, podczas gdy błędy CRC utrzymują link jako Up i ruch grzęźnie na uszkodzonej ścieżce. Szczegóły Senior: Przy twardym LOS BFD zrywa ścieżkę w < 200 ms i przenosi ruch na `DCI-CARRIER-B`. Przy degradacji (Przypadek #07) `Eth1/1` jest fizycznie Up, małe pakiety sterujące często przechodzą, a duże ramki 1500–9216B VXLAN giną masowo, załamując TCP dla 50% ruchu ECMP. Uzupełnienie: Jaka jest najszybsza interwencja? Administracyjny `shutdown` zabrudzonego interfejsu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij zachowanie ALPHA-BGW-1 po utracie wszystkich uplinków do Spine przy działających łączach DCI — z `fabric-tracking` oraz bez niego.',
          a: 'B1-B2: Z `fabric-tracking` BGW wygasza swój VIP, kierując ruch na sąsiedni BGW; bez niego pakiety przychodzące giną po cichu. Szczegóły Senior: W Przypadku #06 `ALPHA-BGW-1` utrzymuje BGP do `ISN-RS-1/2` przez `Eth1/1-2`. Bez `fabric-tracking` dalej rozgłasza `10.100.255.100/32`, ściągając 50% ruchu z `DC-BETA` do odizolowanego węzła. Włączenie `evpn multisite fabric-tracking` wymusza zdjęcie VIP i zamknięcie enkapsulacji, przenosząc wszystko na `ALPHA-BGW-2`. Uzupełnienie: Gdzie trzeba włączyć `fabric-tracking`? Na każdym porcie do Spine na wszystkich BGW.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego restart BGW z `delay-restore time 5` powoduje przejściowy 50% blackhole, mimo że wszystkie interfejsy i sąsiedztwa OSPF są już Up?',
          a: 'B1-B2: BGW zaczyna przyciągać zdalny ruch VXLAN zanim zdąży nauczyć się lokalnych tras EVPN od własnych Spine. Szczegóły Senior: Underlay OSPF zbiega w sekundy, więc przy krótkim `delay-restore` (Przypadek #08) `10.100.255.100` od razu wchodzi do ISN ECMP. Tymczasem iBGP EVPN z lokalnymi Spine RR nadal potrzebuje 30–90 s na zsynchronizowanie tysięcy tras Type-2/Type-5 do L2RIB/FIB, przez co napływające pakiety giną z braku VTEP. Uzupełnienie: Jaka wartość temu zapobiega? `delay-restore time 300` (powyżej pełnej konwergencji fabryki).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przeprowadzenie triażu przypadków #01–#08 z macierzy awarii',
        objectives: [
          'Odróżnić twarde przerwanie LOS od ukrytego SRLG oraz degradacji optycznej CRC',
          'Zweryfikować działanie `fabric-tracking`, `dci-tracking` i `delay-restore time 300`'
        ],
        steps: [
          'Porównaj sygnatury Przypadku #01 (czyste cięcie) i Przypadku #07 (degradacja CRC) oraz wyjaśnij, dlaczego BFD może przegapić 3% FCS.',
          'Prześledź przekazywanie pakietów w Przypadku #06 (`ALPHA-BGW-1` bez Spine) z włączonym i wyłączonym `fabric-tracking`.',
          'Zestaw czas `delay-restore` z czasem zapełnienia pełnej tablicy BGP EVPN w fabryce.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. ms5d2c-dr-matrix-09-to-16
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-matrix-09-to-16',
    {
      title: 'Матриця відмов Multi-Site: кейси #09–#16 (втрата ISN Route Server, дрейф VRF RT, петля VIP, силос MTU та асиметрія IRB)',
      designBrief:
        'Розберіть кейси матриці відмов Multi-Site #09–#16: відмову одного чи обох ISN Route Server, дрейф імпорту Route-Target, колізію Anycast BGW VIP, прихований силос MTU 1500B, асиметрію повернення IRB, конфлікт BUM DF та розкол андерлею.',
      overview:
        'Коли фізичний транспорт DCI й BGW підняті, наступний клас відмов криється в **control plane ISN та логіці інкапсуляції EVPN**. Кейси `#09`–`#16` досліджують відмову `ISN-RS-1`/`ISN-RS-2` (`AS 65000`) — розрізняючи заморозку control plane і роботу data plane — разом із тихими помилками: дрейф RT у `TENANT-ERP`, дубль Anycast VIP `10.100.255.100`, 1500B **силос MTU** на `DCI-CARRIER-B`, асиметрія повернення IRB через NGFW, розбіжність BUM `DF` і внутрішній розкол OSPF.',
      keyConcepts: [
        {
          term: 'Втрата ISN Route Server: заморозка маршрутів проти негайного блекауту',
          detail: 'Оскільки `ISN-RS-1/2` стоять поза шляхом даних, втрата обох серверів маршрутів не кладе наявні потоки миттєво під Graceful Restart, а **заморожує control plane** до завершення таймера stale-path.'
        },
        {
          term: 'Тиха отрута data plane: силоси MTU та дрейф імпорту RT',
          detail: 'Якщо оператор на `DCI-CARRIER-B` затиснув MTU до 1500B, а `DCI-CARRIER-A` має 9216B, BGP тримається на 100%, а 50% великих VXLAN-кадрів (1550B) мовчки зникають (**силос MTU**).'
        },
        {
          term: 'Асиметрія повернення IRB між розтягнутими L2/L3VNI',
          detail: 'Коли `TENANT-OT-WMS` виходить із `DC-ALPHA` через `FW-ALPHA-HA`, а повертається через `DC-BETA` (`FW-BETA-HA`), міжмережевий екран скидає зворотні пакети як невідомі сесії.'
        },
        {
          term: 'Узгодженість BUM Designated Forwarder (DF)',
          detail: 'Лише один BGW на майданчик (`ALPHA-BGW-1` або `ALPHA-BGW-2`) має бути DF для кожного `L2VNI`; збій вибору DF породжує дублікати або втрату ARP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Failure Case #09: Втрата одного ISN Route Server (ISN-RS-1 Down)',
          detail: [
            '**Початкові умови:** Усі BGW піряться з `ISN-RS-1` (`10.250.0.11`) і `ISN-RS-2` (`10.250.0.12`) в `AS 65000`; multipath активний.',
            '**Компонент, що відмовив:** Збій `ISN-RS-1` або втрата його керуючого каналу.',
            '**Послідовність відмови:** Сесії eBGP EVPN з `ISN-RS-1` падають на всіх сайтах -> BGW очищують шляхи від `ISN-RS-1` -> Ідентичні маршрути від `ISN-RS-2` лишаються активними миттєво.',
            '**Масштаб ураження:** Резервна половина control plane ISN Route Server; нульовий вплив на трафік даних.',
            '**Очікувана поведінка control plane:** Жодної втрати маршрутів за умови повної таблиці на `ISN-RS-2`; втрата резервування RR до відновлення.',
            '**Очікуваний вплив на пересилання:** Нуль втрат пакетів на активних потоках `DC-ALPHA <-> DC-BETA`.',
            '**Вплив на бізнес:** Відсутній; сайтам бракує лише N+1 стійкості RS до ремонту `ISN-RS-1`.',
            '**Діагностичні докази:** `show bgp l2vpn evpn summary` показує `10.250.0.11` у `Idle/Active`, а `10.250.0.12` у `Established` із повним лічильником префіксів.',
            '**Процедура відновлення:** Відновіть `ISN-RS-1`; перевірте повну синхронізацію таблиці EVPN та відновлення multipath/`add-path`.',
            '**Залишкова невизначеність:** Звірте ідентичність route-policy між `ISN-RS-1` і `ISN-RS-2`, щоб уникнути прихованої асиметрії.',
            '**Приймальні тести:** (1) Обидва RS `Established` з рівною кількістю префіксів; (2) Тестовий переїзд ВМ Type-2 сходиться.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #10: Одночасна втрата обох ISN Route Server (ISN-RS-1 + ISN-RS-2 Down)',
          detail: [
            '**Початкові умови:** `ISN-RS-1` і `ISN-RS-2` працюють із BGP Graceful Restart (`graceful-restart`) або стандартними таймерами при живих каналах DCI.',
            '**Компонент, що відмовив:** Обидва `ISN-RS-1` і `ISN-RS-2` впали одночасно (наприклад, спільний кластер гіпервізорів).',
            '**Послідовність відмови:** Усі eBGP EVPN сесії рвуться -> **Із GR (stale-path 120–300 с):** поточні маршрути тримаються в FIB -> **Після спливу GR (або без GR):** BGW стирають віддалені Type-2/Type-5 -> Міжмайданчиковий VXLAN падає попри живу оптику `DCI-CARRIER-A/B`!',
            '**Масштаб ураження:** Увесь control plane EVPN Multi-Site у сайтах 100, 200 і 300.',
            '**Очікувана поведінка control plane:** Без GR — миттєве очищення маршрутів і повний блекаут. Із GR — заморожена топологія (нові ВМ чи DR не збігаються) до закінчення таймера.',
            '**Очікуваний вплив на пересилання:** Тримається лише для статичних потоків до кінця GR, потім падає на 100%.',
            '**Вплив на бізнес:** Заморозка DR і глобальний блекаут після GR; НІКОЛИ не розміщуйте обидва віртуальні RS на одному хості чи в одному ЦОД!',
            '**Діагностичні докази:** `show bgp l2vpn evpn summary` показує обидва `10.250.0.11` і `10.250.0.12` у простої (`Stale` під час GR).',
            '**Процедура відновлення:** Підійміть бодай один RS до спливу GR; рознесіть `ISN-RS-1` і `ISN-RS-2` по незалежних фізичних площадках і живленнях.',
            '**Залишкова невизначеність:** Будь-який vMotion або DR-перемикання в замороженому вікні не зійдеться до повернення RS.',
            '**Приймальні тести:** (1) Фізична ізоляція хостів `ISN-RS-1/2`; (2) Погоджені налаштування BGP GR на BGW та RS.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #11: Дрейф Route-Target Import/Export на BETA-BGW-1 (TENANT-ERP)',
          detail: [
            '**Початкові умови:** `TENANT-ERP` (`L3VNI 50100`) потребує однакового `route-target both auto evpn` (або `65000:50100`) на всіх BGW.',
            '**Компонент, що відмовив:** Ручна правка CLI або частковий пуш NDFC видалив `route-target import 65000:50100 evpn` на `BETA-BGW-1` (на `BETA-BGW-2` лишився).',
            '**Послідовність відмови:** `BETA-BGW-1` припиняє імпортувати Type-5 `DC-ALPHA` у VRF `TENANT-ERP` -> `10.200.255.200` лишається активним -> 50% вихідного трафіку з Leaf `DC-BETA` через `BETA-BGW-1` падає в blackhole VRF!',
            '**Масштаб ураження:** Вихідний трафік одного орендаря (`TENANT-ERP`) на 50% хешів; `TENANT-OT-WMS` і `TENANT-SHARED` працюють.',
            '**Очікувана поведінка control plane:** BGP Up; префікс може бути видимий у глобальній таблиці EVPN, але відсутній у `show bgp ipv4 unicast vrf TENANT-ERP`.',
            '**Очікуваний вплив на пересилання:** 50% детермінований blackhole при 100% пінгу до андерлею BGW.',
            '**Вплив на бізнес:** Випадкові таймаути ERP залежно від 5-tuple хешу ECMP.',
            '**Діагностичні докази:** Порівняння `show bgp l2vpn evpn route-type 5 vrf TENANT-ERP` і `show running-config vrf TENANT-ERP` на `BETA-BGW-1` проти `BETA-BGW-2`; `Out-of-Sync` у NDFC.',
            '**Процедура відновлення:** Поверніть ідентичні RT import/export на `BETA-BGW-1` та перевірте паритет кількості маршрутів VRF.',
            '**Залишкова невизначеність:** Перевірте також симетрію `route-target export` із `BETA-BGW-1` до `ISN-RS-1/2`.',
            '**Приймальні тести:** (1) Рівна кількість префіксів VRF на обох BGW; (2) 100% проходження потоків ERP з різних портів.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #12: Конфлікт / петля Anycast BGW VIP (дубль 10.100.255.100 у DR-GAMMA)',
          detail: [
            '**Початкові умови:** `DC-ALPHA` має Anycast BGW VIP `10.100.255.100/32`, `DC-BETA` — `10.200.255.200/32`, `DR-GAMMA` повинен мати `10.30.255.30/32`.',
            '**Компонент, що відмовив:** Помилка клонування конфігу поставила IP `10.100.255.100/32` на `loopback100` у `GAMMA-BGW-1`.',
            '**Послідовність відмови:** `GAMMA-BGW-1` анонсує `10.100.255.100/32` в ISN -> Маршрутизатори ISN/`DC-BETA` перекидають частину або весь VXLAN для `DC-ALPHA` у `DR-GAMMA` -> Пакети бʼються об `GAMMA-BGW-1` або петляють до вичерпання TTL.',
            '**Масштаб ураження:** Глобальний зовнішній VTEP андерлей у сайтах 100 та 300.',
            '**Очікувана поведінка control plane:** І AS `65100`, і AS `65300` оголошують `10.100.255.100/32` у BGP IPv4 unicast ISN.',
            '**Очікуваний вплив на пересилання:** Масовий blackholing, тромбонінг 28 мс або дропи по TTL для `DC-ALPHA`.',
            '**Вплив на бізнес:** Продуктивний блекаут `TENANT-ERP` та `TENANT-OT-WMS` через помилку налагодження в DR-майданчику!',
            '**Діагностичні докази:** `show bgp ipv4 unicast 10.100.255.100/32` на `ISN-RS-1` показує два різні `AS-Path` (`65100` і `65300`); `traceroute` веде в `DR-GAMMA`.',
            '**Процедура відновлення:** Негайно загасіть `loopback100` на `GAMMA-BGW-1`, призначте унікальний `10.30.255.30/32` і запровадьте суворі вхідні `prefix-list` на `ISN-RS-1/2` для кожної AS.',
            '**Залишкова невизначеність:** Перевірте пули IPAM у NDFC, щоб дублі `loopback100` блокувалися на рівні шаблону.',
            '**Приймальні тести:** (1) `10.100.255.100/32` походить лише від AS `65100`; (2) Вхідні фільтри активні для всіх сайтів.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #13: Тихий силос DCI MTU (затиск 1500B на DCI-CARRIER-B)',
          detail: [
            '**Початкові умови:** Обидва `DCI-CARRIER-A` та `DCI-CARRIER-B` налаштовані на 9216B; ECMP активний.',
            '**Компонент, що відмовив:** Оператор B під час робіт на метро-PE скинув MTU каналу до 1500B без попередження.',
            '**Послідовність відмови:** BGP і BFD (малі пакети) лишаються Up -> Зовнішні VXLAN-кадри для 1500B серверних пакетів досягають 1550B із бітом `DF` -> 50% потоків на `DCI-CARRIER-B` мовчки зникають у мережі оператора B!',
            '**Масштаб ураження:** 50% ECMP-зрізу для всіх розтягнутих VNI (`TENANT-ERP`, `TENANT-OT-WMS`, `TENANT-SHARED`).',
            '**Очікувана поведінка control plane:** Нуль тривог BGP/OSPF/BFD; `show interface` на BGW далі показує `MTU 9216`.',
            '**Очікуваний вплив на пересилання:** 64B ICMP пінг проходить 100%; великі TLS, SMB/NFS, SQL-відповіді та HTTP падають на половині зʼєднань.',
            '**Вплив на бізнес:** Класичне «пінг іде, застосунок висить» — вхід у `TENANT-ERP` відкривається, а звіти та `SRDF/A` стоять.',
            '**Діагностичні докази:** `ping 10.200.255.200 source-interface loopback100 df-bit packet-size 9100` падає на шляху `DCI-CARRIER-B` і проходить на `DCI-CARRIER-A`.',
            '**Процедура відновлення:** Негайно вимкніть порт `DCI-CARRIER-B`, щоб перевести 100% на 9216B `DCI-CARRIER-A`; вимагайте відновлення >= 9216B MTU у оператора та налаштуйте регулярний моніторинг IP-SLA DF-bit.',
            '**Залишкова невизначеність:** Перевірте, чи NGFW не блокує ICMP Fragmentation Needed (PMTUD).',
            '**Приймальні тести:** (1) DF-bit 9188B пінг проходить на кожному окремому DCI; (2) Великі запити ERP успішні на всіх хешах.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #14: Асиметрія повернення IRB між сайтами (FW-ALPHA-HA проти FW-BETA-HA)',
          detail: [
            '**Початкові умови:** Сервери `TENANT-OT-WMS` працюють у `DC-ALPHA` і `DC-BETA` зі спільними зовнішніми префіксами Type-5; `FW-ALPHA-HA` та `FW-BETA-HA` не синхронізують сесії.',
            '**Компонент, що відмовив:** Асиметричні метрики BGP `local-preference` / OSPF випускають трафік із `DC-ALPHA` через `FW-ALPHA-HA`, а повернення з WAN іде через `FW-BETA-HA`.',
            '**Послідовність відмови:** Серверний SYN -> `FW-ALPHA-HA` (сесія створена) -> WAN -> Зворотний пакет входить через `DC-BETA` -> `FW-BETA-HA` бачить `SYN-ACK`/`ACK` без запису сесії та дропає його!',
            '**Масштаб ураження:** Потоки North-South / міжтенантні для `TENANT-OT-WMS` або `TENANT-ERP`.',
            '**Очікувана поведінка control plane:** Таблиці маршрутизації коректні й без петель.',
            '**Очікуваний вплив на пересилання:** 100% обрив асиметричних потоків на NGFW, хоча ICMP може проходити.',
            '**Вплив на бізнес:** Складські термінали втрачають звʼязок із `TENANT-OT-WMS` після правки метрик на Border Leaf.',
            '**Діагностичні докази:** Логи `FW-BETA-HA`: `drop: tcp-non-syn / no-session`; `FW-ALPHA-HA` тримає напіввідкриті `SYN_SENT`; конфлікт inbound/outbound метрик BGP.',
            '**Процедура відновлення:** Увімкніть посайтовий SNAT на `FW-ALPHA-HA` / `FW-BETA-HA` АБО узгодьте AS-Path prepending і local-preference для симетричного входу-виходу в межах одного ЦОД.',
            '**Залишкова невизначеність:** ВМ у розтягнутому `L2VNI 30110` після міграції в `DC-BETA` без `/32` маршруту або SNAT лишаються вразливими.',
            '**Приймальні тести:** (1) SYN і SYN-ACK проходять через один кластер FW; (2) Нуль дропів `non-syn`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #15: Розбіжність BUM Designated Forwarder (DF) у L2VNI 30110',
          detail: [
            '**Початкові умови:** `ALPHA-BGW-1` і `ALPHA-BGW-2` обслуговують розтягнутий `L2VNI 30110`; маршрути EVPN Type-4 узгоджують вибір DF.',
            '**Компонент, що відмовив:** Застарілий стан ES/Type-4 або розбіжність конфігурації призвели до того, що обидва BGW вважають себе DF (або жоден не є DF).',
            '**Послідовність відмови:** Подвійний DF -> Обидва BGW реплікують кожен вхідний ARP/broadcast у `DC-ALPHA`, дублюючи BUM-трафік (або ніхто не передає BUM, зриваючи ARP нових хостів).',
            '**Масштаб ураження:** Тільки BUM-трафік (ARP, DHCP, мультикаст-серцебиття кластерів) у `L2VNI 30110`.',
            '**Очікувана поведінка control plane:** `show l2route evpn ethernet-segment` / Type-4 показує конфлікт володіння DF між `ALPHA-BGW-1` і `ALPHA-BGW-2`.',
            '**Очікуваний вплив на пересилання:** Відомий unicast працює, а нові ARP/ND/DHCP ламаються або дублюються.',
            '**Вплив на бізнес:** Нові ВМ `TENANT-ERP` не можуть вирішити ARP між сайтами.',
            '**Діагностичні докази:** Розбіжності у `show l2route evpn ethernet-segment` та `show bgp l2vpn evpn route-type 4` на парі BGW.',
            '**Процедура відновлення:** Звірте однаковий Site-ID (`border-gateway 100`) і параметри `L2VNI 30110` на обох BGW; за потреби оновіть стан ES Type-4 у вікні робіт.',
            '**Залишкова невизначеність:** Переконайтеся, що `suppress-arp` увімкнено на всіх Leaf для мінімізації міжсайтового BUM.',
            '**Приймальні тести:** (1) Єдиний DF на L2VNI; (2) Крос-сайтовий ARP дає рівно 1 відповідь.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #16: Внутрішній розкол андерлею DC-ALPHA без відкликання DCI',
          detail: [
            '**Початкові умови:** `ALPHA-BGW-1` зʼєднаний із `ALPHA-SPINE-1`, `ALPHA-BGW-2` із `ALPHA-SPINE-2`, а стійки Leaf мають підключатися до всіх Spine.',
            '**Компонент, що відмовив:** Помилка OSPF або збій лінків розділили андерлей `DC-ALPHA` так, що `ALPHA-BGW-1` бачить лише Leaf 1–4, а `ALPHA-BGW-2` — лише Leaf 5–8.',
            '**Послідовність відмови:** Обидва BGW тримають хоча б по одному лінку `fabric-tracking`, тому ЖОДЕН не гасить `10.100.255.100/32` -> `DC-BETA` шле пакет для Leaf 5 на `ALPHA-BGW-1` -> Той не має маршруту до VTEP Leaf 5 і дропає кадр!',
            '**Масштаб ураження:** Розщеплена фабрика `DC-ALPHA` із 50% втратами міжсайтової звʼязності.',
            '**Очікувана поведінка control plane:** Обидва BGW анонсують `10.100.255.100/32`, але володіють неповними підмножинами внутрішніх VTEP.',
            '**Очікуваний вплив на пересилання:** 50% тихих дропів для `DC-BETA -> DC-ALPHA` залежно від вибору BGW.',
            '**Вплив на бізнес:** Хаотична недоступність окремих підів `TENANT-ERP` та `TENANT-OT-WMS` у `DC-ALPHA`.',
            '**Діагностичні докази:** `show ip route 10.100.254.0/24` різниться на `ALPHA-BGW-1` і `ALPHA-BGW-2`; відсутні сесії з одним зі Spine RR.',
            '**Процедура відновлення:** Негайно відновіть повну симетрію Leaf-to-Spine Clos; кожен BGW ОБОВʼЯЗКОВО має підключатися до ВСІХ Spine фабрики.',
            '**Залишкова невизначеність:** Перевірте фізичне каблювання Clos, щоб падіння одного Spine не розколювало BGW.',
            '**Приймальні тести:** (1) Повний паритет VTEP Loopback1 на `ALPHA-BGW-1` і `ALPHA-BGW-2`; (2) 100% Leaf-Spine ECMP.'
          ].join('\n')
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не тримайте обидва віртуальні `ISN-RS-1` і `ISN-RS-2` в одному фізичному домені відмов, не пускайте BGW у роботу без `prefix-list` фільтрів Anycast VIP (`10.100.255.100` / `10.200.255.200` / `10.30.255.30`) і не довіряйте 64-байтовому пінгу замість перевірки jumbo MTU.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зробіть `checkpoint pre-isn-rt-fix` перед зміною RT import/export, IP `loopback100` чи фільтрів `ISN-RS`. Силос MTU миттєво ізолюється через `shutdown` проблемного лінку, а помилки політик відкочуються через `rollback running-config checkpoint pre-isn-rt-fix`.'
        }
      ],
      cliTitles: [
        'Виявлення дрейфу RT, дубля VIP ASN, силосу MTU та конфлікту Type-4 DF (Simulated evidence)',
        'Налаштування суворих префікс-фільтрів Anycast BGW VIP по сайтах на ISN-RS-1 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ISN-RS-1` приймає Anycast VIP строго від закріпленої AS, блокуючи дубль `10.100.255.100/32` із AS `65300`, `ping ... df-bit packet-size 9100` миттєво викриває 1500B силос MTU, а `route-type 4` підтверджує одного DF на сайт.',
      comparisonTable: {
        title: 'Зведення кейсів відмов #09–#16: поведінка Control Plane проти Data Plane',
        headers: ['Кейс #', 'Сценарій відмови', 'Стан BGP EVPN', 'Малий ICMP пінг', 'Вплив на дані/застосунки'],
        rows: [
          ['#09', 'Втрата одного ISN RS', '1 із 2 RS Up', 'Проходить 100%', 'Нуль впливу (multipath живий)'],
          ['#10', 'Втрата обох ISN RS', 'Обидва RS Down', 'Іде до закінчення GR', 'Заморозка -> падіння після таймера GR'],
          ['#11', 'Дрейф VRF RT Import', 'Обидва RS Up', '50% падає на одному BGW', '50% blackhole VRF TENANT-ERP'],
          ['#12', 'Петля дубля Anycast VIP', 'Конфлікт AS', 'Хибний шлях / TTL drop', 'Глобальний блекаут Site 100/300'],
          ['#13', 'Тихий силос 1500B MTU', 'Весь BGP/BFD Up', '64B пінг проходить 100%!', 'Великий TCP падає на 50% ECMP'],
          ['#14', 'Асиметрія повернення IRB', 'Весь BGP Up', 'Може проходити без стану', 'FW-BETA-HA дропає non-SYN'],
          ['#15', 'Конфлікт BUM DF', 'Type-2/5 Up', 'Unicast іде', 'ARP/DHCP/мультикаст дублюється або зникає'],
          ['#16', 'Розкол внутрішньої фабрики', 'Обидва BGW Up', '50% помилок до VTEP', 'Випадкові дропи до частини Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі сесії BGP EVPN на ISN-RS-1/2 у стані Established, 64B пінг іде, але половина запитів HTTPS/SQL TENANT-ERP рветься по таймауту',
          causes: [
            'Один із каналів DCI (`DCI-CARRIER-B`) затиснутий до 1500B MTU (Кейс #13), дропаючи 1550B кадри VXLAN.',
            'Малі службові пакети вміщуються в 1500B і приховують проблему.'
          ],
          resolution: [
            'Запустіть `ping <remote-bgw-vip> df-bit packet-size 9100` окремо через кожен фізичний лінк DCI.',
            'Негайно вимкніть лінк із 1500B і вимагайте відновлення >= 9216B MTU у оператора.'
          ]
        },
        {
          symptom: 'Після змін тенанта BETA-BGW-1 не має 10.100.50.0/24 у VRF TENANT-ERP, тоді як BETA-BGW-2 його бачить',
          causes: [
            'Збився імпорт Route-Target на `BETA-BGW-1` (Кейс #11), відкидаючи вхідні EVPN Type-5 на рівні VRF.'
          ],
          resolution: [
            'Порівняйте `show running-config vrf TENANT-ERP` на обох BGW `DC-BETA`.',
            'Вирівняйте `route-target import` через `ND-CLUSTER-01` після перегляду diff.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо обидва ISN Route Server (ISN-RS-1 та ISN-RS-2) виходять із ладу одночасно, чому поточний трафік може коротко працювати перед повним падінням?',
          a: 'B1-B2: За BGP Graceful Restart маршрутизатори тимчасово утримують активні маршрути, чекаючи повернення Route Server, а після таймера стирають їх. Деталі Senior: У Кейсі #10 `ISN-RS-1/2` несуть лише control plane. За активного `graceful-restart` BGW тримають `Stale` записи Type-2/Type-5 у FIB до кінця таймера (120–300 с), тож незмінні потоки виживають. Потім (або одразу без GR) маршрути очищуються. Уточнення: Що ламається ще під час вікна GR? Будь-які переїзди ВМ чи перемикання DR.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як довести прихований силос MTU 1500 байт на DCI-CARRIER-B, коли звичайні пінги та BGP на 100% зелені?',
          a: 'B1-B2: Запустити великий пінг із бітом нефрагментації (`df-bit packet-size 9100`) по кожному лінку DCI, щоб виявити місце дропу великих VXLAN-кадрів. Деталі Senior: Звичайний пінг (64B) і BGP Keepalives вільно проходять крізь 1500B (Кейс #13). Інкапсуляція VXLAN додає 50–54 байт до 1500B кадру, утворюючи ~1550B із `DF=1`, які безслідно зникають. Проба `df-bit packet-size 9100` по черзі на каналах однозначно знаходить дефектний. Уточнення: Найшвидше помʼякшення? Адміністративно вимкнути 1500B лінк.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як помилка конфігурації в DR-GAMMA (Site 300) може покласти живий продакшн між DC-ALPHA та DC-BETA?',
          a: 'B1-B2: Якщо DR-GAMMA випадково анонсує Anycast BGW VIP майданчика DC-ALPHA (`10.100.255.100`), ISN перенаправить трафік DC-ALPHA у DR-GAMMA. Деталі Senior: У Кейсі #12 дубль `loopback100` `10.100.255.100/32` на `GAMMA-BGW-1` вносить конкуруючий BGP IPv4-маршрут в `AS 65000`. Маршрутизатори ISN перекидають VXLAN-трафік `DC-ALPHA` у Site 300, знищуючи продакшн. Уточнення: Як захистити ISN RS? Посайтовими вхідними `prefix-list` на кожну сусідню AS.',
          difficulty: 'Senior'
        },
        {
          q: 'У Кейсі #11 (дрейф імпорту RT на BETA-BGW-1) чому `show bgp l2vpn evpn` показує маршрут, хоча VRF TENANT-ERP губить 50% пакетів?',
          a: 'B1-B2: Глобальна таблиця EVPN отримує оновлення, але без потрібного Route-Target import комутатор не переносить маршрут у VRF TENANT-ERP. Деталі Senior: За наявності збереження маршрутів або іншої сесії `show bgp l2vpn evpn` може показувати префікс, тоді як у `show ip route vrf TENANT-ERP` його немає. Листи `DC-BETA`, що хешуються на `BETA-BGW-1`, потрапляють у чорну діру VRF. Уточнення: Як це виявляє NDFC? Аудитом відповідності (`Out-of-Sync`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика кейсів матриці відмов #09–#16',
        objectives: [
          'Розрізнити `силос MTU` (Кейс #13), `дрейф RT` (Кейс #11) та `асиметрію IRB` (Кейс #14) за живого BGP',
          'Перевірити префікс-фільтри ISN проти петлі дубля Anycast BGW VIP (Кейс #12)'
        ],
        steps: [
          'Поясніть, чому `ping 10.200.255.200` (56B) проходить, а `ping ... df-bit packet-size 9100` падає в Кейсі #13.',
          'Розберіть `PL-SITE300-BGW-VIP` на `ISN-RS-1` і покажіть, як він блокує Кейс #12.',
          'Простежте `SYN` через `FW-ALPHA-HA` і `SYN-ACK` через `FW-BETA-HA` (Кейс #14) та зафіксуйте два способи усунення.'
        ]
      }
    },
    {
      title: 'Macierz awarii Multi-Site: przypadki #09–#16 (utrata ISN Route Server, dryf VRF RT, pętla VIP, silos MTU i asymetria IRB)',
      designBrief:
        'Przeanalizuj scenariusze macierzy awarii Multi-Site #09–#16: utratę jednego lub obu serwerów tras ISN, dryf importu Route-Target, kolizję Anycast BGW VIP, cichy silos MTU 1500B, asymetrię powrotu IRB, niezgodność BUM DF oraz podział underlay.',
      overview:
        'Gdy fizyczny transport DCI i bramki BGW działają, kolejna klasa usterek kryje się w **płaszczyźnie sterowania ISN oraz logice enkapsulacji EVPN**. Przypadki `#09`–`#16` badają awarię `ISN-RS-1`/`ISN-RS-2` (`AS 65000`) — rozdzielając zamrożenie control plane od przekazywania danych — oraz podstępne błędy konfiguracyjne: dryf RT w `TENANT-ERP`, kolizję Anycast VIP `10.100.255.100`, 1500B **silos MTU** na `DCI-CARRIER-B`, asymetrię powrotu IRB przez NGFW, błąd wyboru BUM `DF` i podział OSPF wewnątrz ośrodka.',
      keyConcepts: [
        {
          term: 'Utrata ISN Route Server: zamrożenie tras vs natychmiastowa awaria',
          detail: 'Ponieważ `ISN-RS-1/2` leżą poza ścieżką danych, utrata obu serwerów tras nie zrywa od razu istniejących przepływów w trybie Graceful Restart, lecz **zamraża control plane** do wygaśnięcia timera stale-path.'
        },
        {
          term: 'Cicha trucizna data plane: silosy MTU i dryf importu RT',
          detail: 'Jeśli operator na `DCI-CARRIER-B` przytnie MTU do 1500B, gdy `DCI-CARRIER-A` ma 9216B, BGP pozostaje w 100% Up, a 50% dużych ramek VXLAN (1550B) ginie po cichu (**silos MTU**).'
        },
        {
          term: 'Asymetria ścieżki powrotnej IRB w rozciągniętym L2/L3VNI',
          detail: 'Gdy `TENANT-OT-WMS` wychodzi z `DC-ALPHA` przez `FW-ALPHA-HA`, a wraca przez `DC-BETA` (`FW-BETA-HA`), zapora odrzuca ruch powrotny jako nieznane sesje TCP.'
        },
        {
          term: 'Synchronizacja BUM Designated Forwarder (DF)',
          detail: 'Tylko jeden BGW w ośrodku (`ALPHA-BGW-1` lub `ALPHA-BGW-2`) może pełnić rolę DF dla każdego `L2VNI`; rozbieżność wyboru DF powoduje duplikację lub zanik ARP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Failure Case #09: Utrata pojedynczego ISN Route Server (ISN-RS-1 Down)',
          detail: [
            '**Warunki początkowe:** Wszystkie BGW łączą się z `ISN-RS-1` (`10.250.0.11`) i `ISN-RS-2` (`10.250.0.12`) w `AS 65000`; multipath aktywny.',
            '**Uszkodzony komponent:** Awaria `ISN-RS-1` lub utrata jego połączenia sterującego.',
            '**Sekwencja awarii:** Sesje eBGP EVPN z `ISN-RS-1` padają na wszystkich stronach -> BGW usuwają ścieżki z `ISN-RS-1` -> Identyczne trasy z `ISN-RS-2` pozostają natychmiast aktywne.',
            '**Zakres:** Zapasowa połowa płaszczyzny sterowania ISN Route Server; zero wpływu na dane.',
            '**Oczekiwane zachowanie control plane:** Brak utraty tras przy pełnej tablicy na `ISN-RS-2`; utrata nadmiarowości RR do naprawy.',
            '**Oczekiwany wpływ na przekazywanie:** Zero strat pakietów w aktywnych przepływach `DC-ALPHA <-> DC-BETA`.',
            '**Wpływ biznesowy:** Brak; ośrodek ma jedynie zmniejszoną odporność RS do powrotu `ISN-RS-1`.',
            '**Dowody diagnostyczne:** `show bgp l2vpn evpn summary` pokazuje `10.250.0.11` `Idle/Active` oraz `10.250.0.12` `Established` z pełną liczbą prefiksów.',
            '**Procedura odtwarzania:** Napraw `ISN-RS-1`; potwierdź pełną synchronizację EVPN i powrót multipath/`add-path`.',
            '**Pozostała niepewność:** Porównaj identyczność polityk na obu RS, aby wykluczyć ukrytą asymetrię.',
            '**Testy akceptacyjne:** (1) Oba RS `Established` z równą liczbą prefiksów; (2) Test przeniesienia VM Type-2 zbiega.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #10: Równoczesna utrata obu ISN Route Server (ISN-RS-1 + ISN-RS-2 Down)',
          detail: [
            '**Warunki początkowe:** `ISN-RS-1` i `ISN-RS-2` działają z BGP Graceful Restart (`graceful-restart`) lub zwykłymi timerami przy sprawnych łączach DCI.',
            '**Uszkodzony komponent:** Oba `ISN-RS-1` i `ISN-RS-2` niedostępne jednocześnie (np. wspólny klaster hiperwizorów).',
            '**Sekwencja awarii:** Wszystkie sesje eBGP EVPN padają -> **Z GR (stale-path 120–300 s):** istniejące trasy zostają w FIB -> **Po wygaśnięciu GR (lub bez GR):** BGW usuwają zdalne Type-2/Type-5 -> VXLAN między ośrodkami upada mimo działających włókien `DCI-CARRIER-A/B`!',
            '**Zakres:** Cała płaszczyzna sterowania EVPN Multi-Site w Site 100, 200 i 300.',
            '**Oczekiwane zachowanie control plane:** Bez GR — natychmiastowe wyczyszczenie tras i pełna awaria. Z GR — zamrożona topologia (nowe migracje i DR nie zbiegają) do wygaśnięcia timera.',
            '**Oczekiwany wpływ na przekazywanie:** Działa krótko dla statycznych przepływów pod GR, po czym spada do 0%.',
            '**Wpływ biznesowy:** Zamrożony DR i globalna awaria po GR; NIGDY nie stawiaj obu wirtualnych RS na tym samym hoście lub w jednym DC!',
            '**Dowody diagnostyczne:** `show bgp l2vpn evpn summary` wykazuje oba `10.250.0.11` i `10.250.0.12` jako wyłączone (`Stale` w trakcie GR).',
            '**Procedura odtwarzania:** Odtwórz choć jeden RS przed upływem GR; rozdziel `ISN-RS-1` i `ISN-RS-2` na niezależne fizyczne domeny zasilania.',
            '**Pozostała niepewność:** Każde vMotion lub przełączenie DR w oknie zamrożenia straci łączność do powrotu RS.',
            '**Testy akceptacyjne:** (1) Fizyczna separacja hostów `ISN-RS-1/2`; (2) Spójna konfiguracja BGP GR na BGW i RS.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #11: Dryf importu/eksportu Route-Target na BETA-BGW-1 (TENANT-ERP)',
          detail: [
            '**Warunki początkowe:** `TENANT-ERP` (`L3VNI 50100`) wymaga zgodnego `route-target both auto evpn` (lub `65000:50100`) na wszystkich BGW.',
            '**Uszkodzony komponent:** Ręczna edycja CLI lub częściowe wdrożenie NDFC usunęło `route-target import 65000:50100 evpn` na `BETA-BGW-1` (na `BETA-BGW-2` zostało).',
            '**Sekwencja awarii:** `BETA-BGW-1` przestaje importować trasy Type-5 `DC-ALPHA` do VRF `TENANT-ERP` -> `10.200.255.200` pozostaje aktywne -> 50% ruchu wychodzącego z Leaf `DC-BETA` przez `BETA-BGW-1` trafia w czarną dziurę VRF!',
            '**Zakres:** Ruch wychodzący jednego tenanta (`TENANT-ERP`) na 50% haszy; `TENANT-OT-WMS` i `TENANT-SHARED` działają.',
            '**Oczekiwane zachowanie control plane:** BGP Up; prefiks może być widoczny w globalnej tabeli EVPN, ale brak go w `show bgp ipv4 unicast vrf TENANT-ERP`.',
            '**Oczekiwany wpływ na przekazywanie:** 50% deterministyczny blackhole przy 100% odpowiedzi ping do underlay BGW.',
            '**Wpływ biznesowy:** Przypadkowe timeouty ERP zależne od 5-krotki hasza ECMP.',
            '**Dowody diagnostyczne:** Różnice w `show bgp l2vpn evpn route-type 5 vrf TENANT-ERP` i `show running-config vrf TENANT-ERP` między `BETA-BGW-1` i `BETA-BGW-2`; `Out-of-Sync` w NDFC.',
            '**Procedura odtwarzania:** Przywróć zgodne reguły RT import/export na `BETA-BGW-1` i potwierdź równą liczbę tras VRF.',
            '**Pozostała niepewność:** Sprawdź również symetrię `route-target export` z `BETA-BGW-1` do `ISN-RS-1/2`.',
            '**Testy akceptacyjne:** (1) Identyczna liczba prefiksów VRF na obu BGW; (2) 100% przepływów ERP z różnych portów źródłowych działa.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #12: Kolizja / pętla Anycast BGW VIP (duplikat 10.100.255.100 w DR-GAMMA)',
          detail: [
            '**Warunki początkowe:** `DC-ALPHA` używa Anycast BGW VIP `10.100.255.100/32`, `DC-BETA` używa `10.200.255.200/32`, `DR-GAMMA` powinien mieć `10.30.255.30/32`.',
            '**Uszkodzony komponent:** Błąd klonowania konfiguracji wpisał IP `10.100.255.100/32` na `loopback100` w `GAMMA-BGW-1`.',
            '**Sekwencja awarii:** `GAMMA-BGW-1` rozgłasza `10.100.255.100/32` do ISN -> Routery ISN/`DC-BETA` kierują część lub całość ruchu VXLAN dla `DC-ALPHA` do `DR-GAMMA` -> Pakiety giną na `GAMMA-BGW-1` lub krążą do wyczerpania TTL.',
            '**Zakres:** Globalny zewnętrzny underlay VTEP między Site 100 i 300.',
            '**Oczekiwane zachowanie control plane:** Zarówno AS `65100`, jak i AS `65300` ogłaszają `10.100.255.100/32` w BGP IPv4 unicast ISN.',
            '**Oczekiwany wpływ na przekazywanie:** Masowy blackholing, 28 ms tromboning lub odrzucenia TTL dla `DC-ALPHA`.',
            '**Wpływ biznesowy:** Awaria produkcyjna `TENANT-ERP` i `TENANT-OT-WMS` wywołana zmianą w ośrodku DR!',
            '**Dowody diagnostyczne:** `show bgp ipv4 unicast 10.100.255.100/32` na `ISN-RS-1` pokazuje dwa różne `AS-Path` (`65100` i `65300`); `traceroute` wpada do `DR-GAMMA`.',
            '**Procedura odtwarzania:** Natychmiast wyłącz `loopback100` na `GAMMA-BGW-1`, przypisz unikalne `10.30.255.30/32` i wdróż ścisłe wejściowe `prefix-list` na `ISN-RS-1/2` per AS.',
            '**Pozostała niepewność:** Zweryfikuj pule IPAM w NDFC, aby duplikaty `loopback100` były blokowane na etapie szablonu.',
            '**Testy akceptacyjne:** (1) `10.100.255.100/32` pochodzi wyłącznie z AS `65100`; (2) Filtry wejściowe aktywne dla każdego ośrodka.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #13: Cichy silos MTU na DCI (przycięcie do 1500B na DCI-CARRIER-B)',
          detail: [
            '**Warunki początkowe:** Oba `DCI-CARRIER-A` i `DCI-CARRIER-B` ustawione na 9216B; ECMP aktywne.',
            '**Uszkodzony komponent:** Operator B podczas prac na metro PE zresetował MTU łącza do 1500B bez powiadomienia EuroForge.',
            '**Sekwencja awarii:** BGP i BFD (małe pakiety) zostają Up -> Ramki VXLAN dla 1500B pakietów serwerowych osiągają 1550B z bitem `DF` -> 50% przepływów kierowanych na `DCI-CARRIER-B` znika po cichu w sieci Operatora B!',
            '**Zakres:** 50% przekroju ECMP we wszystkich rozciągniętych VNI (`TENANT-ERP`, `TENANT-OT-WMS`, `TENANT-SHARED`).',
            '**Oczekiwane zachowanie control plane:** Zero alarmów BGP/OSPF/BFD; `show interface` na BGW nadal pokazuje `MTU 9216`.',
            '**Oczekiwany wpływ na przekazywanie:** Ping 64B przechodzi w 100%; duże TLS, SMB/NFS, zapytania SQL i HTTP padają na połowie połączeń.',
            '**Wpływ biznesowy:** Klasyczne „ping działa, aplikacja wisi” — logowanie `TENANT-ERP` wchodzi, a raporty i `SRDF/A` zamierają.',
            '**Dowody diagnostyczne:** `ping 10.200.255.200 source-interface loopback100 df-bit packet-size 9100` zawodzi na ścieżce `DCI-CARRIER-B` i działa na `DCI-CARRIER-A`.',
            '**Procedura odtwarzania:** Natychmiast wyłącz port `DCI-CARRIER-B`, kierując 100% ruchu na 9216B `DCI-CARRIER-A`; wymuś na operatorze powrót >= 9216B MTU oraz automatyzuj cykliczne sondy IP-SLA DF-bit.',
            '**Pozostała niepewność:** Sprawdź, czy zapory nie wycinają komunikatów ICMP Fragmentation Needed (PMTUD).',
            '**Testy akceptacyjne:** (1) Ping DF-bit 9188B przechodzi przez każde osobne łącze DCI; (2) Duże zapytania ERP działają na wszystkich haszach.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #14: Asymetria powrotu IRB między ośrodkami (FW-ALPHA-HA vs FW-BETA-HA)',
          detail: [
            '**Warunki początkowe:** Serwery `TENANT-OT-WMS` stoją w `DC-ALPHA` i `DC-BETA` ze wspólnymi zewnętrznymi prefiksami Type-5; `FW-ALPHA-HA` i `FW-BETA-HA` nie dzielą stanu sesji.',
            '**Uszkodzony komponent:** Asymetryczne metryki BGP `local-preference` / OSPF wypuszczają ruch z `DC-ALPHA` przez `FW-ALPHA-HA`, a powrót z WAN wchodzi przez `FW-BETA-HA`.',
            '**Sekwencja awarii:** SYN serwera -> `FW-ALPHA-HA` (sesja założona) -> WAN -> Pakiet powrotny wchodzi do `DC-BETA` -> `FW-BETA-HA` widzi `SYN-ACK`/`ACK` bez wpisu w tabeli sesji i odrzuca go!',
            '**Zakres:** Przepływy North-South / międzytenantowe dla `TENANT-OT-WMS` lub `TENANT-ERP`.',
            '**Oczekiwane zachowanie control plane:** Tablice routingu są poprawne i pozbawione pętli.',
            '**Oczekiwany wpływ na przekazywanie:** 100% strat dla przepływów asymetrycznych na zaporze, choć bezstanowy ICMP może działać.',
            '**Wpływ biznesowy:** Terminale magazynowe tracą łączność z `TENANT-OT-WMS` po zmianie metryk na Border Leaf.',
            '**Dowody diagnostyczne:** Logi `FW-BETA-HA`: `drop: tcp-non-syn / no-session`; `FW-ALPHA-HA` ma półotwarte `SYN_SENT`; sprzeczne metryki BGP inbound/outbound.',
            '**Procedura odtwarzania:** Włącz per-ośrodkowy SNAT na `FW-ALPHA-HA` / `FW-BETA-HA` LUB wyrównaj AS-Path prepending i local-preference dla symetrii wejścia-wyjścia w tym samym DC.',
            '**Pozostała niepewność:** Maszyny w rozciągniętym `L2VNI 30110` zmigrowane do `DC-BETA` bez `/32` trasy hosta lub SNAT pozostają narażone.',
            '**Testy akceptacyjne:** (1) SYN i SYN-ACK przechodzą przez ten sam klaster FW; (2) Zero odrzuceń `non-syn`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #15: Niezgodność BUM Designated Forwarder (DF) w L2VNI 30110',
          detail: [
            '**Warunki początkowe:** `ALPHA-BGW-1` i `ALPHA-BGW-2` współdzielą rozciągnięte `L2VNI 30110`; trasy EVPN Type-4 koordynują wybór DF.',
            '**Uszkodzony komponent:** Przestarzały stan ES/Type-4 lub rozbieżna konfiguracja sprawiają, że oba BGW uważają się za DF (albo żaden z nich).',
            '**Sekwencja awarii:** Podwójny DF -> Oba BGW replikują każdy przychodzący ARP/broadcast do `DC-ALPHA`, duplikując ruch BUM (lub nikt nie przekazuje BUM, blokując ARP nowych hostów).',
            '**Zakres:** Wyłącznie ruch BUM (ARP, DHCP, multicastowe heartbeaty klastrów) w `L2VNI 30110`.',
            '**Oczekiwane zachowanie control plane:** `show l2route evpn ethernet-segment` / Type-4 wykazuje konflikt własności DF między `ALPHA-BGW-1` i `ALPHA-BGW-2`.',
            '**Oczekiwany wpływ na przekazywanie:** Znany unicast działa, a nowe ARP/ND/DHCP zawodzą lub dublują się.',
            '**Wpływ biznesowy:** Nowe VM `TENANT-ERP` nie mogą rozwiązać ARP między ośrodkami.',
            '**Dowody diagnostyczne:** Rozbieżności w `show l2route evpn ethernet-segment` oraz `show bgp l2vpn evpn route-type 4` na parze BGW.',
            '**Procedura odtwarzania:** Zweryfikuj identyczny Site-ID (`border-gateway 100`) i konfigurację `L2VNI 30110` na obu BGW; odśwież stan ES Type-4 w oknie serwisowym.',
            '**Pozostała niepewność:** Upewnij się, że `suppress-arp` działa na wszystkich Leaf, minimalizując zależność od BUM.',
            '**Testy akceptacyjne:** (1) Pojedynczy DF na L2VNI; (2) Międzyośrodkowy ARP zwraca dokładnie 1 odpowiedź.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #16: Wewnętrzny podział underlay DC-ALPHA bez wycofania DCI',
          detail: [
            '**Warunki początkowe:** `ALPHA-BGW-1` łączy się z `ALPHA-SPINE-1`, `ALPHA-BGW-2` z `ALPHA-SPINE-2`, a szafy Leaf powinny łączyć się ze wszystkimi Spine.',
            '**Uszkodzony komponent:** Błąd OSPF lub awaria łączy podzieliły underlay `DC-ALPHA` tak, że `ALPHA-BGW-1` widzi tylko Leaf 1–4, a `ALPHA-BGW-2` tylko Leaf 5–8.',
            '**Sekwencja awarii:** Oba BGW utrzymują przynajmniej jedno łącze `fabric-tracking`, więc ŻADEN nie wygasza `10.100.255.100/32` -> `DC-BETA` kieruje pakiet do Leaf 5 na `ALPHA-BGW-1` -> Ten nie ma ścieżki do VTEP Leaf 5 i odrzuca ramkę!',
            '**Zakres:** Podzielona fabryka `DC-ALPHA` powodująca 50% strat międzyośrodkowych.',
            '**Oczekiwane zachowanie control plane:** Oba BGW rozgłaszają `10.100.255.100/32`, ale posiadają rozłączne podzbiory lokalnych VTEP.',
            '**Oczekiwany wpływ na przekazywanie:** 50% cichych odrzuceń `DC-BETA -> DC-ALPHA` zależnie od wybranego BGW.',
            '**Wpływ biznesowy:** Losowa niedostępność części podów `TENANT-ERP` i `TENANT-OT-WMS` w `DC-ALPHA`.',
            '**Dowody diagnostyczne:** `show ip route 10.100.254.0/24` różni się na `ALPHA-BGW-1` i `ALPHA-BGW-2`; brak sesji z jednym ze Spine RR.',
            '**Procedura odtwarzania:** Natychmiast przywróć pełną symetrię Leaf-to-Spine Clos; każdy BGW MUSI łączyć się ze WSZYSTKIMI Spine w fabryce.',
            '**Pozostała niepewność:** Przejrzyj okablowanie Clos, aby utrata jednego Spine nie dzieliła zasięgu BGW.',
            '**Testy akceptacyjne:** (1) Pełna zgodność VTEP Loopback1 na `ALPHA-BGW-1` i `ALPHA-BGW-2`; (2) 100% ECMP Leaf-Spine.'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie utrzymuj obu wirtualnych `ISN-RS-1` i `ISN-RS-2` w tej samej fizycznej domenie awarii, nie wdrażaj BGW bez filtrów `prefix-list` dla Anycast VIP (`10.100.255.100` / `10.200.255.200` / `10.30.255.30`) i nie ufaj 64-bajtowym pingom zamiast weryfikacji jumbo MTU.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz `checkpoint pre-isn-rt-fix` przed zmianą RT import/export, adresów `loopback100` lub filtrów `ISN-RS`. Silos MTU natychmiast izoluje się przez `shutdown` wadliwego łącza, a błędy polityk cofa się atomowo przez `rollback running-config checkpoint pre-isn-rt-fix`.'
        }
      ],
      cliTitles: [
        'Wykrywanie dryfu RT, duplikatu VIP ASN, silosu MTU i niezgodności Type-4 DF (Simulated evidence)',
        'Wymuszanie ścisłych filtrów Anycast BGW VIP per ośrodek na ISN-RS-1 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ISN-RS-1` przyjmuje Anycast VIP wyłącznie z przypisanego AS, odrzucając duplikat `10.100.255.100/32` z AS `65300`, `ping ... df-bit packet-size 9100` natychmiast ujawnia silos MTU 1500B, a `route-type 4` potwierdza pojedynczego DF na ośrodek.',
      comparisonTable: {
        title: 'Podsumowanie przypadków #09–#16: zachowanie Control Plane vs Data Plane',
        headers: ['Przypadek #', 'Scenariusz awarii', 'Stan BGP EVPN', 'Mały ping ICMP', 'Wpływ na dane/aplikacje'],
        rows: [
          ['#09', 'Utrata pojedynczego ISN RS', '1 z 2 RS Up', 'Przechodzi w 100%', 'Zero wpływu (multipath działa)'],
          ['#10', 'Utrata obu ISN RS', 'Oba RS Down', 'Działa do wygaśnięcia GR', 'Zamrożenie -> awaria po timerze GR'],
          ['#11', 'Dryf VRF RT Import', 'Oba RS Up', '50% pada na jednym BGW', '50% blackhole VRF TENANT-ERP'],
          ['#12', 'Pętla duplikatu Anycast VIP', 'Konflikt AS', 'Błędna ścieżka / TTL drop', 'Globalna awaria Site 100/300'],
          ['#13', 'Cichy silos 1500B MTU', 'Cały BGP/BFD Up', 'Ping 64B przechodzi w 100%!', 'Duży TCP pada na 50% ECMP'],
          ['#14', 'Asymetria powrotu IRB', 'Cały BGP Up', 'Może przechodzić bezstanowo', 'FW-BETA-HA odrzuca non-SYN'],
          ['#15', 'Niezgodność BUM DF', 'Type-2/5 Up', 'Unicast przechodzi', 'ARP/DHCP/multicast dublowane lub gubione'],
          ['#16', 'Wewnętrzny podział fabryki', 'Oba BGW Up', '50% błędów do VTEP', 'Losowe straty do części Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie sesje BGP EVPN na ISN-RS-1/2 są Established i ping 64B przechodzi, lecz połowa zapytań HTTPS/SQL TENANT-ERP ma timeout',
          causes: [
            'Jedna ścieżka DCI (`DCI-CARRIER-B`) została przycięta do 1500B MTU (Przypadek #13), gubiąc 1550B ramki VXLAN.',
            'Małe pakiety sterujące mieszczą się w 1500B i maskują usterkę.'
          ],
          resolution: [
            'Wykonaj `ping <remote-bgw-vip> df-bit packet-size 9100` osobno przez każde łącze fizyczne DCI.',
            'Natychmiast wyłącz łącze 1500B i zgłoś do operatora przywrócenie >= 9216B MTU.'
          ]
        },
        {
          symptom: 'Po zmianie tenanta BETA-BGW-1 nie ma 10.100.50.0/24 w VRF TENANT-ERP, podczas gdy BETA-BGW-2 instaluje trasę poprawnie',
          causes: [
            'Rozjechał się import Route-Target na `BETA-BGW-1` (Przypadek #11), odrzucając przychodzące EVPN Type-5 przy imporcie do VRF.'
          ],
          resolution: [
            'Porównaj `show running-config vrf TENANT-ERP` na obu BGW w `DC-BETA`.',
            'Wyrównaj `route-target import` przez `ND-CLUSTER-01` po sprawdzeniu diff.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli oba serwery tras ISN (ISN-RS-1 i ISN-RS-2) ulegną awarii naraz, dlaczego istniejący ruch może działać jeszcze przez chwilę przed pełnym upadkiem?',
          a: 'B1-B2: Przy BGP Graceful Restart routery tymczasowo zatrzymują aktywne trasy, czekając na powrót Route Servera, po czym usuwają je po wygaśnięciu timera. Szczegóły Senior: W Przypadku #10 `ISN-RS-1/2` obsługują wyłącznie control plane. Przy aktywnym `graceful-restart` BGW utrzymują wpisy `Stale` Type-2/Type-5 w FIB przez okres stale-path (120–300 s), więc stałe przepływy przetrwają krótko. Następnie (lub natychmiast bez GR) trasy są czyszczone. Uzupełnienie: Co i tak nie zadziała w oknie GR? Nowe migracje VM i przełączenia DR.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak udowodnić cichy silos MTU 1500 bajtów na DCI-CARRIER-B, gdy standardowe pingi i sesje BGP są w 100% zielone?',
          a: 'B1-B2: Uruchomić duży ping z flagą zakazu fragmentacji (`df-bit packet-size 9100`) przez każde łącze DCI, wskazując miejsce zrzutu dużych ramek VXLAN. Szczegóły Senior: Zwykły ping (64B) i BGP Keepalives mieszczą się w 1500B (Przypadek #13). VXLAN dokleja 50–54 bajty do 1500B ramki, tworząc ~1550B z `DF=1`, które giną bez śladu. Sonda `df-bit packet-size 9100` na pojedynczych łączach izoluje wadliwy tor. Uzupełnienie: Najszybsze obejście? Administracyjny `shutdown` łącza 1500B.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób błędna konfiguracja w DR-GAMMA (Site 300) może unieruchomić produkcyjny ruch między DC-ALPHA i DC-BETA?',
          a: 'B1-B2: Jeśli DR-GAMMA przypadkowo rozgłosi Anycast BGW VIP ośrodka DC-ALPHA (`10.100.255.100`), ISN skieruje ruch DC-ALPHA do DR-GAMMA. Szczegóły Senior: W Przypadku #12 duplikat `loopback100` `10.100.255.100/32` na `GAMMA-BGW-1` wstrzykuje konkurencyjną trasę BGP IPv4 do `AS 65000`. Routery ISN przerzucają pakiety VXLAN przeznaczone dla `DC-ALPHA` do Site 300, powodując awarię produkcji. Uzupełnienie: Jak zabezpieczyć ISN RS? Wejściowymi filtrami `prefix-list` przypisanymi ściśle per sąsiedni AS.',
          difficulty: 'Senior'
        },
        {
          q: 'W Przypadku #11 (dryf importu RT na BETA-BGW-1) dlaczego `show bgp l2vpn evpn` pokazuje trasę, mimo że VRF TENANT-ERP gubi 50% pakietów?',
          a: 'B1-B2: Globalna tabela EVPN odbiera aktualizację, ale bez pasującego Route-Target import przełącznik nie kopiuje jej do VRF TENANT-ERP. Szczegóły Senior: Przy zachowaniu tras lub innej sesji `show bgp l2vpn evpn` może wyświetlać prefiks, podczas gdy brak go w `show ip route vrf TENANT-ERP`. Przełączniki Leaf w `DC-BETA` kierujące ruch na `BETA-BGW-1` wpadają w czarną dziurę VRF. Uzupełnienie: Jak NDFC wykrywa ten problem? Audytem zgodności (`Out-of-Sync`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnostyka przypadków #09–#16 z macierzy awarii',
        objectives: [
          'Odróżnić `silos MTU` (Przypadek #13), `dryf RT` (Przypadek #11) i `asymetrię IRB` (Przypadek #14) przy działającym BGP',
          'Zweryfikować filtry prefix-list ISN przeciw pętli duplikatu Anycast BGW VIP (Przypadek #12)'
        ],
        steps: [
          'Wyjaśnij, dlaczego `ping 10.200.255.200` (56B) przechodzi, a `ping ... df-bit packet-size 9100` zawodzi w Przypadku #13.',
          'Przeanalizuj `PL-SITE300-BGW-VIP` na `ISN-RS-1` i wskaż, jak blokuje Przypadek #12.',
          'Prześledź `SYN` przez `FW-ALPHA-HA` oraz `SYN-ACK` przez `FW-BETA-HA` (Przypadek #14) i opisz dwa deterministyczne rozwiązania.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. ms5d2c-dr-matrix-17-to-23
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-matrix-17-to-23',
    {
      title: 'Матриця відмов Multi-Site: кейси #17–#23 (втрата DC-ALPHA, Cold DR-GAMMA, split-brain VLAN і паузи sync-сховища)',
      designBrief:
        'Розберіть кейси матриці відмов Multi-Site #17–#23: повне знеструмлення DC-ALPHA, холодний старт DR-GAMMA, колізію split-brain у L2VNI 30110, паузи синхронного сховища SRDF/S, втрату ND-CLUSTER-01, таймаути ПЛК OT-WMS та ізоляцію AD/KMS у TENANT-SHARED.',
      overview:
        'Катастрофи рівня майданчика та міжрівневі збої переводять EuroForge від автоматичної маршрутизації до повної **оркестрації Disaster Recovery**. Кейси `#17`–`#23` охоплюють сім критичних сценаріїв: повну втрату живлення/охолодження `DC-ALPHA`; регіональний блекаут із холодним стартом `DR-GAMMA`; конфліктний split-brain на розтягнутому `L2VNI 30110`; затримку `SRDF/S` > 8 мс при зелених лінках DCI; падіння `ND-CLUSTER-01` під час активного інциденту; порушення 20 мс циклу ПЛК `TENANT-OT-WMS` на 28 мс каналі DR та втрату AD/KMS у `TENANT-SHARED`.',
      keyConcepts: [
        {
          term: 'Пороги ескалації: втрата одного ЦОД проти регіональної катастрофи',
          detail: 'Втрата `DC-ALPHA` переводить продакшн на гарячий `DC-BETA` (`SRDF/S` RPO = 0, хвилини RTO). Втрата обох метро-майданчиків запускає холодний старт `DR-GAMMA` (`SRDF/A` ненульовий RPO, 45–120+ хв RTO).'
        },
        {
          term: 'Автономна стійкість фабрики без NDFC (Headless)',
          detail: 'Якщо `ND-CLUSTER-01` гине під час аварії, комутатори Nexus 9000 далі пересилають пакети і сходяться по BGP EVPN автономно, але операторам потрібні офлайн-ранбуки CLI без дрейфу.'
        },
        {
          term: 'Чутливість промислових ПЛК TENANT-OT-WMS до реального часу',
          detail: 'Промислові контролери ПЛК тримають жорсткий сторожовий таймер 10–20 мс; перенесення сервісів на `DR-GAMMA` (32 мс повного RTT) зупиняє конвеєри за відсутності локального edge-вузла.'
        },
        {
          term: 'Децентралізація спільних сервісів (TENANT-SHARED)',
          detail: 'Кожен майданчик відновлення (`DC-BETA`, `DR-GAMMA`) мусить мати локальні репліки AD/DNS/NTP/KMS/OCSP у `TENANT-SHARED` (`L3VNI 50300`), щоб `TENANT-ERP` не залежав від загиблого ЦОД.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Failure Case #17: Повна втрата живлення та охолодження DC-ALPHA (Site 100 Down)',
          detail: [
            '**Початкові умови:** `DC-ALPHA` основний для `TENANT-ERP`; `DC-BETA` гарячий резерв із `SRDF/S Synchronized`; свідок `DR-GAMMA` онлайн.',
            '**Компонент, що відмовив:** Повна відмова введення електроенергії й АВР генераторів у `DC-ALPHA`.',
            '**Послідовність відмови:** Усі Spine, Leaf, `ALPHA-BGW-1/2`, `FW-ALPHA-HA` та `ARRAY-ALPHA-01` вимикаються -> BFD `ISN-RS-1/2` знімає AS `65100` -> `DC-BETA` виграє кворум у `DR-GAMMA` -> `ARRAY-BETA-01` переходить у R/W -> БД стартує -> ADC/RHI і GSLB переходять на `10.200.50.x`.',
            '**Масштаб ураження:** Повна втрата Site 100 (`DC-ALPHA`); `DC-BETA` і `DR-GAMMA` не зачеплені.',
            '**Очікувана поведінка control plane:** `ISN-RS-1/2` очищують усі маршрути `10.100.x.x` та `10.100.255.100/32` за < 2 с; `DC-BETA` анонсує активні VIP.',
            '**Очікуваний вплив на пересилання:** Коротка пауза на промоцію БД і скидання DNS TTL (5–15 хв бізнес-RTO; ~2 с збіжність мережі).',
            '**Вплив на бізнес:** Коротке призупинення ERP; нульова втрата підтверджених транзакцій (`RPO = 0`).',
            '**Діагностичні докази:** Телеметрія BMS/UPS підтверджує блекаут; `show bgp l2vpn evpn summary` без префіксів AS `65100`; свідок у `DR-GAMMA` закріплений за `DC-BETA`.',
            '**Процедура відновлення:** Виконайте чекліст Hot DR у `DC-BETA`; перевірте `FW-BETA-HA` та async до `DR-GAMMA`; утримуйте `DC-ALPHA` в ізоляції після повернення живлення до ресинхронізації.',
            '**Залишкова невизначеність:** Некомічені HTTP-запити в момент блекауту потребують повторної відправки клієнтом.',
            '**Приймальні тести:** (1) Синтетичний запис `TENANT-ERP` у `DC-BETA`; (2) Заводи `TENANT-OT-WMS` на `10.200.50.x`; (3) Нуль дропів `non-syn` на `FW-BETA-HA`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #18: Регіональна втрата обох метро-ЦОД із холодним перемиканням на DR-GAMMA',
          detail: [
            '**Початкові умови:** Регіональний блекаут або катастрофа магістралі поклали `DC-ALPHA` і `DC-BETA`; `DR-GAMMA` (Site 300, AS `65300`) тримає асинхронні знімки `SRDF/A` (RPO 10 хв).',
            '**Компонент, що відмовив:** Одночасна втрата Site 100 та Site 200.',
            '**Послідовність відмови:** `ISN-RS-1/2` втрачають AS `65100` і `65200` -> Рішення DR-комітету -> Монтується узгоджений знімок `SRDF/A` на `ARRAY-GAMMA-01` -> Перевірка `TENANT-SHARED` AD/KMS -> Старт обчислень -> `GAMMA-BGW-1/2` знімають експортний блок Type-5 -> GSLB скеровує на `10.30.50.x`.',
            '**Масштаб ураження:** Повне регіональне переключення на `DR-GAMMA` (Site 300).',
            '**Очікувана поведінка control plane:** `GAMMA-BGW-1/2` прибирають `RM-DR-SUPPRESS` і експортують префікси `TENANT-ERP`, `TENANT-OT-WMS` і `TENANT-SHARED` у WAN/ISN.',
            '**Очікуваний вплив на пересилання:** Мережа сходиться за секунди після відкриття, але холодний старт ОС і БД дає RTO 45–120 хв.',
            '**Вплив на бізнес:** Втрата даних за вікно останнього циклу `SRDF/A` (5–15 хв RPO) і 1–2 год простою; потрібна бізнес-звірка замовлень.',
            '**Діагностичні докази:** `show bgp l2vpn evpn route-type 5` підтверджує експорт Site 300; `ARRAY-GAMMA-01` у стані `Read-Write`.',
            '**Процедура відновлення:** Дотримуйтесь 6-етапного ранбука Cold DR (`Storage -> Shared Services -> FW-GAMMA-HA -> App/DB -> Network VIPs -> GSLB`) і звірки дельти RPO.',
            '**Залишкова невизначеність:** Смуга WAN/ISN до `DR-GAMMA` (28 мс RTT) може вузько обмежувати одночасну роботу всіх заводів — контролюйте QoS.',
            '**Приймальні тести:** (1) Коміт замовлення ERP і скан складу в `DR-GAMMA`; (2) Тунелі заводів активні на Site 300; (3) Захист знімків у Site 300 увімкнено.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #19: Split-Brain на розтягнутому L2VNI 30110 (Dual-Active ERP і БД)',
          detail: [
            '**Початкові умови:** `TENANT-ERP` розтягнуто на `L2VNI 30110`; подвійний розрив DCI ізолював `DC-ALPHA` і `DC-BETA`; скрипт failover без перевірки свідка помилково підняв `DC-BETA` при живому `DC-ALPHA`.',
            '**Компонент, що відмовив:** Зламаний запобіжник фенсингу під час повного розриву DCI.',
            '**Послідовність відмови:** `DC-ALPHA` і `DC-BETA` 25 хвилин одночасно приймають записи ERP -> `DCI-CARRIER-A` оживає -> Сайти знову обмінюються Type-2 -> Однакові MAC VIP стикаються в `L2VNI 30110`, викликаючи заморозку дублікатів MAC у NX-OS при розʼєднаних базах даних!',
            '**Масштаб ураження:** Тяжке логічне й L2-ураження `TENANT-ERP` у сайтах 100 і 200.',
            '**Очікувана поведінка control plane:** NX-OS фіксує надмірну мобільність MAC між `10.100.255.100` та `10.200.255.200` і заморожує MAC (`L2FM` syslog).',
            '**Очікуваний вплив на пересилання:** Періодичний blackholing конфліктних MAC; трафік бʼється в найближчий сайт.',
            '**Вплив на бізнес:** **Найгірший сценарій** — суперечливі фінансові й складські записи вимагають екстреної зупинки і ручного злиття DBA.',
            '**Діагностичні докази:** `show system internal l2fm event-history errors` показує заморозку дубліката MAC; журнали транзакцій БД мають дві гілки часу.',
            '**Процедура відновлення:** Негайно загасіть WAN VIP та дублюючі сервери в `DC-ALPHA`, лишивши `DC-BETA` авторитетним; очистьте MAC (`clear l2route evpn mac-ip`); проведіть DBA-звірку до зворотної синхронізації.',
            '**Залишкова невизначеність:** Автоматичне злиття БД рідко буває безвтратним — потрібна бізнес-інвентаризація 25-хвилинного вікна.',
            '**Приймальні тести:** (1) Нуль тривог дублікатів MAC у NX-OS; (2) Єдина Primary БД; (3) Скрипт фенсингу зі свідком виправлено.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #20: Зупинка синхронної реплікації сховища (SRDF/S > 8 мс RTT)',
          detail: [
            '**Початкові умови:** `ARRAY-ALPHA-01 <-> ARRAY-BETA-01` працюють у `SRDF/S` поверх `DCI-CARRIER-A/B` (2.8–3.4 мс RTT).',
            '**Компонент, що відмовив:** Оптичний захист оператора непомітно перемкнув `DCI-CARRIER-B` на довге кільце 1 400 км (14 мс RTT), поки `DCI-CARRIER-A` у ремонті.',
            '**Послідовність відмови:** Порти 100% Up із 0% втрат -> RTT підростає з 3.4 до 14 мс -> Кожен синхронний запис `TENANT-ERP` гальмує на +14 мс -> Черги запису переповнюються -> `ARRAY-ALPHA-01` зупиняє I/O або скидає `SRDF/S`!',
            '**Масштаб ураження:** Дисковий запис `TENANT-ERP` у `DC-ALPHA`; мережеві графіки показують «ідеальний» зелений канал.',
            '**Очікувана поведінка control plane:** Нуль флапів BGP/OSPF/BFD (14 мс менше за 150 мс BFD).',
            '**Очікуваний вплив на пересилання:** Нуль втрат пакетів; виросла лише оптична затримка (+10.6 мс).',
            '**Вплив на бізнес:** Пакетна обробка ERP і коміти замовлень стоять попри «здоровий» DCI.',
            '**Діагностичні докази:** `ping 10.200.255.200` показує `avg rtt = 14.2 ms`; масив фіксує `RDF Response Time > 10ms` / `Write Pending > 80%`.',
            '**Процедура відновлення:** Тимчасово переведіть `SRDF/S` у `SRDF/A` (async) для розблокування записів ERP або прискорте відновлення Carrier A; зафіксуйте в SLA заборону тихих рерутів > 5 мс.',
            '**Залишкова невизначеність:** Під час тимчасового `SRDF/A` RPO між метро-ЦОД зміщується з 0 на секунди async-циклу.',
            '**Приймальні тести:** (1) Запис ERP < 3 мс; (2) Безперервна проба IP-SLA RTT із порогом тривоги 5 мс.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #21: Втрата площини керування ND-CLUSTER-01 під час активного DR',
          detail: [
            '**Початкові умови:** `ND-CLUSTER-01` (3 вузли Nexus Dashboard / NDFC) розміщений у `DC-ALPHA` (`10.100.240.11-13`); стається аварія `DC-ALPHA`.',
            '**Компонент, що відмовив:** `ND-CLUSTER-01` падає разом із `DC-ALPHA`, лишаючи операторів без GUI NDFC під час перемикання на `DC-BETA`/`DR-GAMMA`.',
            '**Послідовність відмови:** `DC-ALPHA` знеструмлений -> NDFC недоступний -> Фабрики Nexus 9000 та EVPN Multi-Site продовжують працювати **автономно (headless)** -> Оператори виконують правки DR Type-5/RHI через прямий OOB SSH/консоль.',
            '**Масштаб ураження:** Лише площина керування/автоматизації; нульовий прямий вплив на трафік даних.',
            '**Очікувана поведінка control plane:** NX-OS BGP, OSPF, vPC та NVE VXLAN працюють локально незалежно від `ND-CLUSTER-01`.',
            '**Очікуваний вплив на пересилання:** Нуль втрат пакетів через зникнення NDFC; ризик лише в ручних CLI-правках без фіксації.',
            '**Вплив на бізнес:** Повільніша реакція при залежності від GUI та високий ризик перезапису конфігів при поверненні NDFC.',
            '**Діагностичні докази:** Веб-інтерфейс `ND-CLUSTER-01` мовчить; прямий OOB SSH на `BETA-BGW-1` працює і показує здорову таблицю EVPN.',
            '**Процедура відновлення:** Використовуйте офлайн-ранбуки CLI із Git-дзеркала на jump-хості; задокументуйте кожен diff і при поверненні NDFC зробіть **Preview / Out-of-Sync Audit** перед деплоєм.',
            '**Залишкова невизначеність:** Історія телеметрії всередині `ND-CLUSTER-01` за час простою не записується, якщо не налаштований зовнішній syslog/Prometheus.',
            '**Приймальні тести:** (1) Щоквартальний тест DR CLI без NDFC; (2) Резервний вузол/кластер NDFC у `DC-BETA`/`DR-GAMMA`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #22: Таймаут ПЛК TENANT-OT-WMS на 28 мс каналі DR-GAMMA',
          detail: [
            '**Початкові умови:** Складські крани й сортувальники `TENANT-OT-WMS` спілкуються з `DC-ALPHA` (4 мс RTT) із жорстким циклічним таймером ПЛК 20 мс.',
            '**Компонент, що відмовив:** Регіональний DR переніс контролер `TENANT-OT-WMS` у `DR-GAMMA` (28 мс WAN + 4 мс локально = 32 мс RTT).',
            '**Послідовність відмови:** Мережа до `DR-GAMMA` чиста на 100% з 0% втрат -> Сумарний RTT (32 мс) перевищує сторожовий таймер 20 мс -> Конвеєри зупиняються в аварійний стоп кожні 30 секунд!',
            '**Масштаб ураження:** Промислова автоматика реального часу `TENANT-OT-WMS` на складах.',
            '**Очікувана поведінка control plane:** BGP EVPN, `GAMMA-BGW-1/2` і `FW-GAMMA-HA` працюють бездоганно.',
            '**Очікуваний вплив на пересилання:** Нуль дропів, але швидкість світла (28 мс RTT) порушує бюджет реального часу OT.',
            '**Вплив на бізнес:** Фізичне відвантаження на складах стоїть, поки ІТ звітує «мережа та сервери DR на 100% зелені».',
            '**Діагностичні докази:** `ping vrf TENANT-OT-WMS` із заводу до `DR-GAMMA` дає рівно `32.4 ms`; логи ПЛК пишуть `Cyclic Watchdog Timeout (>20ms)`.',
            '**Процедура відновлення:** Тримайте локальні edge-буфери WMS на кожному заводі (режим автономного виживання store-and-forward) або узгоджено змініть некритичні таймери ПЛК лише на час роботи з `DR-GAMMA`.',
            '**Залишкова невизначеність:** Таймери контурів безпеки E-stop заборонено змінювати без затвердження інженерів охорони праці OT.',
            '**Приймальні тести:** (1) Локальний режим виживання обробляє сканування палет без центрального ERP; (2) Цикл ПЛК локально < 10 мс.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #23: Ізоляція AD/DNS/KMS у TENANT-SHARED при здоровому L3',
          detail: [
            '**Початкові умови:** `TENANT-ERP` та `TENANT-OT-WMS` залежать від `TENANT-SHARED` (`L3VNI 50300`) для AD, Kerberos, OCSP/CRL та ключів шифрування KMIP.',
            '**Компонент, що відмовив:** `DC-ALPHA` впав; `DC-BETA` має здорові ВМ ERP і Type-5 маршрути, АЛЕ бракує синхронного локального вузла KMS, а контролер AD застарів.',
            '**Послідовність відмови:** Вузли ERP у `DC-BETA` намагаються розшифрувати таблиці через KMIP (`TCP 5696`) та авторизуватись у AD -> Запити падають на мертвий `10.100.30.x` або локальний KMS повертає `Key-Not-Synced` -> БД не монтується і вхід падає на 100%.',
            '**Масштаб ураження:** Площина спільних сервісів `TENANT-SHARED`, що одночасно блокує `TENANT-ERP` та `TENANT-OT-WMS`.',
            '**Очікувана поведінка control plane:** `BETA-BGW-1/2` тримають `L3VNI 50300` і чистий route-leaking; `10.200.30.0/24` пінгується.',
            '**Очікуваний вплив на пересилання:** Нуль втрат до `10.200.30.x`; спроби до `10.100.30.x` скидаються або KMS не видає ключ.',
            '**Вплив на бізнес:** Повна неможливість підняти зашифровану БД чи авторизувати користувачів під час DR попри справну мережу.',
            '**Діагностичні докази:** `show ip route vrf TENANT-ERP` не має локальної переваги або логи KMS/LDAPS пишуть `Connection Refused / Key Unwrap Failed`.',
            '**Процедура відновлення:** Розгорніть кластерні репліки KMS, AD/DNS і OCSP у кожному майданчику (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`), налаштуйте локальний пріоритет route-leaking (`RM-ERP-IMPORT-SHARED`) та перевіряйте їх за повної ізоляції `DC-ALPHA`.',
            '**Залишкова невизначеність:** Перевіряйте синхронізацію ключів KMS одразу після планової ротації ключів БД.',
            '**Приймальні тести:** (1) При ізольованому `DC-ALPHA` БД `TENANT-ERP` успішно розблоковує ключ KMS та авторизовує Kerberos через `TENANT-SHARED` у `DC-BETA`/`DR-GAMMA`.'
          ].join('\n')
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вводьте `DR-GAMMA` у стрій без локально реплікованих сервісів `TENANT-SHARED` (AD/DNS/OCSP/KMS) і офлайн-ранбуків CLI незалежно від `ND-CLUSTER-01`, та не лишайте `SRDF/S` у синхронному режимі на обхідній оптиці > 8 мс RTT.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед відкриттям префіксів `DR-GAMMA` чи зміною `TENANT-SHARED` route-leaking зніміть `checkpoint pre-site-failover` на цільових BGW і перевірте консистентність знімка сховища. Мережевий експорт відкочується атомарно через `RM-DR-SUPPRESS` / `rollback running-config checkpoint pre-site-failover`.'
        }
      ],
      cliTitles: [
        'Перевірка автономного BGP EVPN і зняття сайту під час втрати DC-ALPHA на BETA-BGW-1 (Simulated evidence)',
        'Зняття обмежувача експорту Type-5 на DR-GAMMA під час регіонального Cold Failover (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): При втраті `DC-ALPHA` комутатор `BETA-BGW-1` автономно підтверджує вихід AS `65100` і здоровʼя локального `TENANT-SHARED` навіть без `ND-CLUSTER-01`; на регіональному DR `GAMMA-BGW-1` вмикає `RM-GAMMA-ISN-EXPORT` лише після проходження гейтів сховища, KMS/AD і `FW-GAMMA-HA`.',
      comparisonTable: {
        title: 'Зведення кейсів відмов #17–#23: тригер, RPO/RTO та головний не-мережевий гейт',
        headers: ['Кейс #', 'Аварія / збій', 'Очікуваний RPO / RTO', 'Поведінка мережі', 'Критичний не-мережевий гейт'],
        rows: [
          ['#17', 'Повна втрата DC-ALPHA', 'RPO 0 / RTO 5–15 хв', 'AS 65100 знято < 2 с', 'Свідок DR-GAMMA + ARRAY-BETA-01 R/W'],
          ['#18', 'Два метро -> DR-GAMMA', 'RPO 5–15 хв / RTO 45–120 хв', 'Type-5 Site 300 відкрито', 'Монтаж SRDF/A + холодний старт'],
          ['#19', 'Split-Brain L2VNI 30110', 'Ризик розходження записів!', 'Заморозка дубля MAC', 'Миттєвий фенсинг + злиття DBA'],
          ['#20', 'Пауза SRDF/S > 8 мс', 'RPO 0 -> тимчас. Async', '0% втрат, 14 мс RTT', 'Перехід на SRDF/A для порятунку I/O'],
          ['#21', 'Відмова ND-CLUSTER-01', 'Прямо немає', 'Комутатори працюють headless', 'Офлайн CLI-ранбуки + Diff до синку'],
          ['#22', 'Таймаут ПЛК OT-WMS (28 мс)', 'Н/З (порушення циклу)', '0% втрат, 32 мс RTT', 'Локальне edge-виживання на заводі'],
          ['#23', 'Ізоляція TENANT-SHARED', 'Прямо немає', 'L3VNI 50300 Up', 'Локальні репліки AD/OCSP/KMS у всіх ЦОД']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ND-CLUSTER-01 недоступний під час падіння DC-ALPHA, і оператори не знають, чи може BETA-BGW-1 далі маршрутизувати або приймати CLI-зміни',
          causes: [
            'Хибне уявлення, ніби NDFC є in-band SDN-контролером, необхідним для пересилання пакетів.'
          ],
          resolution: [
            'Перевірте control plane напряму по OOB SSH (`show bgp l2vpn evpn summary`) — комутатори NX-OS працюють на 100% автономно без NDFC (Кейс #21).',
            'Застосуйте заготовлені CLI-шаблони DR і зафіксуйте зміни, щоб узгодити наміри NDFC перед майбутньою синхронізацією.'
          ]
        },
        {
          symptom: 'Пакетні завдання TENANT-ERP зависають у DC-ALPHA, хоча всі лінки DCI Up, 0% втрат і 0 помилок CRC',
          causes: [
            'Оптичне переключення оператора підняло RTT DCI з 3.4 до 14 мс, порушивши бюджет затримки `SRDF/S` (Кейс #20).'
          ],
          resolution: [
            'Виміряйте живий RTT DCI (`ping ... count 50`) та перевірте час відповіді RDF на масиві.',
            'Тимчасово переведіть `SRDF/S` у `SRDF/A`, щоб повернути швидкість записів ERP до відновлення короткої оптики.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо ND-CLUSTER-01 (Nexus Dashboard / NDFC) падає під час інциденту в DC-ALPHA, чи зупиняється пересилання VXLAN EVPN у DC-BETA?',
          a: 'B1-B2: Ні — комутатори запускають BGP EVPN і VXLAN локально, тож трафік іде нормально навіть без NDFC. Деталі Senior: У Кейсі #21 NDFC є позасмуговою площиною керування, а не контрольором data plane. `BETA-BGW-1/2` та Leaf у `DC-BETA` працюють автономно. Головний ризик — організаційний: потрібні офлайн-ранбуки CLI та перевірка `Preview/Diff` у NDFC після його повернення. Уточнення: Де має стояти резерв NDFC? У незалежних доменах відмов (`DC-BETA`/`DR-GAMMA`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому система ПЛК/конвеєрів у TENANT-OT-WMS падає при чистому перемиканні на DR-GAMMA навіть за 0% втрат пакетів?',
          a: 'B1-B2: Відстань до DR-GAMMA додає ~28–32 мс затримки туди-назад, що порушує жорсткий 20 мс таймер ПЛК. Деталі Senior: У Кейсі #22 `DR-GAMMA` розташований за ~2 800 км, і жодна мережа не подолає швидкість світла у волокні (~5 мкс/км в один бік). Промислові контури реального часу, розраховані на 4 мс, ловлять watchdog-таймаут на 32 мс. Уточнення: Як це вирішити архітектурно? Локальними edge-серверами виживання WMS на кожному заводі.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як вилікувати Кейс #20, коли приховане оптичне переключення оператора підняло RTT DCI з 3.4 до 14 мс і заморозило TENANT-ERP?',
          a: 'B1-B2: Тимчасово переведіть синхронну реплікацію сховищ в асинхронний режим, щоб записи ERP не чекали на довгу оптику, доки ремонтується коротка траса. Деталі Senior: За 14 мс RTT `SRDF/S` додає 14 мс до кожного послідовного запису БД, вичерпуючи кеш масиву за 0% мережевих втрат. Перехід `ARRAY-ALPHA-01` на `SRDF/A` миттєво розблоковує ERP ціною тимчасового ненульового async RPO. Уточнення: Як ловити приховані рерути автоматично? Постійним 1-секундним моніторингом IP-SLA RTT із порогом > 5 мс.',
          difficulty: 'Senior'
        },
        {
          q: 'У Кейсі #23 DC-BETA має чисті маршрути Type-5 і промоція БД пройшла, але зашифровані табличні простори ERP не монтуються. Що сталося в TENANT-SHARED?',
          a: 'B1-B2: Сервер ключів KMS або служба автентифікації AD/OCSP у `TENANT-SHARED` була відсутня локально чи досі вела на мертвий DC-ALPHA. Деталі Senior: Шифрування БД TDE через KMIP (`TCP 5696`) і Kerberos/LDAPS/OCSP спираються на `TENANT-SHARED` (`L3VNI 50300`). Якщо в `DC-BETA` бракує синхронного вузла KMS або `RM-ERP-IMPORT-SHARED` тягнеться до мертвого `10.100.30.x`, L3 пінг іде, а ключі не розпаковуються. Уточнення: Як тестувати це раз на квартал? Тренуваннями DR за повної мережевої ізоляції `DC-ALPHA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оркестрація кейсів матриці відмов #17–#23',
        objectives: [
          'Побудувати послідовність холодного DR-переключення на `DR-GAMMA` без передчасного притягнення VIP',
          'Спроєктувати локальне виживання KMS/AD у `TENANT-SHARED` та edge-автономність `OT-WMS`'
        ],
        steps: [
          'Простежте порядок дій у Кейсі #18 (`DR-GAMMA` Cold DR) і поясніть, чому `RM-GAMMA-ISN-EXPORT` закритий до Кроку 5.',
          'Поясніть, чому Кейс #20 (оптичний рерут 14 мс) кладе `TENANT-ERP`, поки BFD і EVPN зелені на 100%.',
          'Визначте поведінку `DC-BETA` при падінні `ND-CLUSTER-01` (Кейс #21) і заходи проти перезапису після повернення NDFC.'
        ]
      }
    },
    {
      title: 'Macierz awarii Multi-Site: przypadki #17–#23 (utrata DC-ALPHA, Cold DR-GAMMA, split-brain VLAN i zastoje Sync Storage)',
      designBrief:
        'Przeanalizuj scenariusze macierzy awarii Multi-Site #17–#23: całkowitą utratę zasilania DC-ALPHA, zimny start DR-GAMMA, kolizję split-brain na L2VNI 30110, zastoje synchroniczne SRDF/S, awarię ND-CLUSTER-01, timeouty PLC OT-WMS i izolację AD/KMS w TENANT-SHARED.',
      overview:
        'Katastrofy całych obiektów oraz usterki międzywarstwowe przenoszą EuroForge z automatycznego routingu do pełnej **orkiestracji Disaster Recovery**. Przypadki `#17`–`#23` analizują siedem krytycznych scenariuszy: całkowity zanik zasilania/chłodzenia `DC-ALPHA`; awarię regionalną wymuszającą zimne uruchomienie `DR-GAMMA`; kolizję split-brain na rozciągniętym `L2VNI 30110`; opóźnienie `SRDF/S` > 8 ms przy zielonych łączach DCI; awarię `ND-CLUSTER-01` w trakcie incydentu; naruszenie 20 ms cyklu PLC `TENANT-OT-WMS` na 28 ms łączu DR oraz odcięcie AD/KMS w `TENANT-SHARED`.',
      keyConcepts: [
        {
          term: 'Progi eskalacji: utrata jednego DC vs katastrofa regionalna',
          detail: 'Utrata `DC-ALPHA` przenosi produkcję na gorące `DC-BETA` (`SRDF/S` RPO = 0, minuty RTO). Utrata obu obiektów metro wymaga zimnego startu `DR-GAMMA` (`SRDF/A` niezerowe RPO, 45–120+ min RTO).'
        },
        {
          term: 'Autonomiczna odporność fabryki bez NDFC (Headless)',
          detail: 'Gdy `ND-CLUSTER-01` padnie podczas incydentu, przełączniki Nexus 9000 nadal przekazują pakiety i utrzymują BGP EVPN niezależnie, lecz operatorzy potrzebują procedur CLI offline bez dryfu.'
        },
        {
          term: 'Wrażliwość przemysłowych PLC TENANT-OT-WMS na czas rzeczywisty',
          detail: 'Sterowniki PLC pilnują rygorystycznego watchdoga 10–20 ms; przekierowanie do `DR-GAMMA` (32 ms pełnego RTT) zatrzymuje przenośniki przy braku lokalnego bufora brzegowego.'
        },
        {
          term: 'Dekuplacja usług współdzielonych (TENANT-SHARED)',
          detail: 'Każdy ośrodek odtwarzania (`DC-BETA`, `DR-GAMMA`) musi posiadać lokalne repliki AD/DNS/NTP/KMS/OCSP w `TENANT-SHARED` (`L3VNI 50300`), aby `TENANT-ERP` nie polegał na martwym DC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Failure Case #17: Całkowita utrata zasilania i chłodzenia DC-ALPHA (Site 100 Down)',
          detail: [
            '**Warunki początkowe:** `DC-ALPHA` główne dla `TENANT-ERP`; `DC-BETA` w gorącej gotowości z `SRDF/S Synchronized`; świadek `DR-GAMMA` online.',
            '**Uszkodzony komponent:** Całkowita awaria przyłącza energetycznego i SZR generatorów w `DC-ALPHA`.',
            '**Sekwencja awarii:** Wszystkie Spine, Leaf, `ALPHA-BGW-1/2`, `FW-ALPHA-HA` i `ARRAY-ALPHA-01` gasną -> BFD `ISN-RS-1/2` zrzuca AS `65100` -> `DC-BETA` wygrywa dzierżawę świadka w `DR-GAMMA` -> `ARRAY-BETA-01` promuje R/W -> BD startuje -> ADC/RHI i GSLB przechodzą na `10.200.50.x`.',
            '**Zakres:** Pełna utrata Site 100 (`DC-ALPHA`); `DC-BETA` i `DR-GAMMA` sprawne.',
            '**Oczekiwane zachowanie control plane:** `ISN-RS-1/2` usuwają wszystkie trasy `10.100.x.x` i `10.100.255.100/32` w < 2 s; `DC-BETA` rozgłasza aktywne VIP.',
            '**Oczekiwany wpływ na przekazywanie:** Krótka przerwa na promocję BD i wygaśnięcie DNS TTL (5–15 min RTO biznesowego; ~2 s konwergencja sieci).',
            '**Wpływ biznesowy:** Chwilowe wstrzymanie ERP; zero utraty zatwierdzonych transakcji (`RPO = 0`).',
            '**Dowody diagnostyczne:** Telemetria BMS/UPS potwierdza blackout; `show bgp l2vpn evpn summary` bez prefiksów AS `65100`; świadek w `DR-GAMMA` wskazuje `DC-BETA`.',
            '**Procedura odtwarzania:** Zrealizuj listę kontrolną Hot DR w `DC-BETA`; sprawdź `FW-BETA-HA` oraz async do `DR-GAMMA`; trzymaj `DC-ALPHA` w izolacji po powrocie zasilania do zakończenia resynchronizacji.',
            '**Pozostała niepewność:** Niezatwierdzone żądania HTTP z milisekundy zaniku zasilania wymagają ponowienia po stronie klienta.',
            '**Testy akceptacyjne:** (1) Syntetyczny zapis `TENANT-ERP` w `DC-BETA`; (2) Fabryki `TENANT-OT-WMS` na `10.200.50.x`; (3) Zero odrzuceń `non-syn` na `FW-BETA-HA`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #18: Regionalna utrata obu ośrodków metro z zimnym startem DR-GAMMA',
          detail: [
            '**Warunki początkowe:** Regionalna awaria sieci energetycznej lub korytarza światłowodowego wyłącza `DC-ALPHA` i `DC-BETA`; `DR-GAMMA` (Site 300, AS `65300`) przechowuje migawki `SRDF/A` (RPO 10 min).',
            '**Uszkodzony komponent:** Równoczesna utrata Site 100 i Site 200.',
            '**Sekwencja awarii:** `ISN-RS-1/2` tracą AS `65100` i `65200` -> Decyzja sztabu DR -> Montaż spójnej migawki `SRDF/A` na `ARRAY-GAMMA-01` -> Kontrola `TENANT-SHARED` AD/KMS -> Rozruch compute -> `GAMMA-BGW-1/2` zdejmują blokadę eksportu Type-5 -> GSLB kieruje na `10.30.50.x`.',
            '**Zakres:** Pełne przełączenie regionalne na `DR-GAMMA` (Site 300).',
            '**Oczekiwane zachowanie control plane:** `GAMMA-BGW-1/2` usuwają `RM-DR-SUPPRESS` i eksportują prefiksy `TENANT-ERP`, `TENANT-OT-WMS` oraz `TENANT-SHARED` do WAN/ISN.',
            '**Oczekiwany wpływ na przekazywanie:** Sieć zbiega w sekundy po otwarciu, lecz zimny start OS i BD daje RTO 45–120 min.',
            '**Wpływ biznesowy:** Utrata danych z okna ostatniego cyklu `SRDF/A` (5–15 min RPO) i 1–2 h przestoju; wymagane biznesowe uzgodnienie zleceń.',
            '**Dowody diagnostyczne:** `show bgp l2vpn evpn route-type 5` potwierdza eksport Site 300; `ARRAY-GAMMA-01` w stanie `Read-Write`.',
            '**Procedura odtwarzania:** Ściśle przestrzegaj 6-etapowej procedury Cold DR (`Storage -> Shared Services -> FW-GAMMA-HA -> App/DB -> Network VIPs -> GSLB`) i uzgodnienia luki RPO.',
            '**Pozostała niepewność:** Pasmo WAN/ISN do `DR-GAMMA` (28 ms RTT) może być wąskim gardłem dla wszystkich zakładów jednocześnie — pilnuj QoS.',
            '**Testy akceptacyjne:** (1) Zapis zlecenia ERP i skan magazynowy w `DR-GAMMA`; (2) Tunele zakładów aktywne do Site 300; (3) Ochrona migawek w Site 300 uruchomiona.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #19: Split-Brain na rozciągniętym L2VNI 30110 (Dual-Active ERP i BD)',
          detail: [
            '**Warunki początkowe:** `TENANT-ERP` rozciągnięty na `L2VNI 30110`; cięcie obu DCI odizolowało `DC-ALPHA` i `DC-BETA`; skrypt failover bez sprawdzania świadka błędnie wypromował `DC-BETA` przy działającym `DC-ALPHA`.',
            '**Uszkodzony komponent:** Niesprawna blokada fencingu podczas całkowitego podziału DCI.',
            '**Sekwencja awarii:** `DC-ALPHA` i `DC-BETA` przez 25 minut równocześnie przyjmują zapisy ERP -> `DCI-CARRIER-A` wstaje -> Ośrodki znów wymieniają Type-2 -> Identyczne MAC VIP zderzają się w `L2VNI 30110`, wywołując zamrożenie duplikatów MAC w NX-OS przy rozjechanych bazach danych!',
            '**Zakres:** Poważne uszkodzenie logiczne i L2 dla `TENANT-ERP` w Site 100 i 200.',
            '**Oczekiwane zachowanie control plane:** NX-OS wykrywa nadmierną mobilność MAC między `10.100.255.100` a `10.200.255.200` i zamraża adresy MAC (`L2FM` syslog).',
            '**Oczekiwany wpływ na przekazywanie:** Okresowy blackholing kolidujących MAC; ruch trafia do bliższego ośrodka.',
            '**Wpływ biznesowy:** **Najgorszy możliwy scenariusz** — sprzeczne zapisy finansowe i magazynowe wymagają awaryjnego zatrzymania i ręcznego scalenia DBA.',
            '**Dowody diagnostyczne:** `show system internal l2fm event-history errors` pokazuje zamrożenie duplikatów MAC; dzienniki bazy mają dwie rozbieżne linie czasu.',
            '**Procedura odtwarzania:** Natychmiast odetnij WAN VIP i zduplikowane instancje w `DC-ALPHA`, zostawiając `DC-BETA` jako autorytatywne; wyczyść zamrożone MAC (`clear l2route evpn mac-ip`); przeprowadź ekstrakcję konfliktów DBA przed resynchronizacją.',
            '**Pozostała niepewność:** Automatyczne scalenie BD rzadko jest bezstratne — konieczny audyt biznesowy 25-minutowego okna.',
            '**Testy akceptacyjne:** (1) Zero alarmów duplikatów MAC w NX-OS; (2) Jedna autorytatywna baza R/W; (3) Skrypt fencingu ze świadkiem poprawiony.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #20: Zastój synchronicznej replikacji macierzy (SRDF/S > 8 ms RTT)',
          detail: [
            '**Warunki początkowe:** `ARRAY-ALPHA-01 <-> ARRAY-BETA-01` pracują w `SRDF/S` przez `DCI-CARRIER-A/B` (2.8–3.4 ms RTT).',
            '**Uszkodzony komponent:** Optyczne przełączenie ochronne operatora przekierowało po cichu `DCI-CARRIER-B` na pierścień 1 400 km (14 ms RTT), gdy `DCI-CARRIER-A` jest w konserwacji.',
            '**Sekwencja awarii:** Porty pozostają w 100% Up z 0% strat -> RTT rośnie z 3.4 do 14 ms -> Każdy synchroniczny zapis `TENANT-ERP` wydłuża się o +14 ms -> Kolejki zapisu zapełniają się -> `ARRAY-ALPHA-01` dławi I/O lub zawiesza `SRDF/S`!',
            '**Zakres:** Zapisy dyskowe `TENANT-ERP` w `DC-ALPHA`; panele sieciowe pokazują „idealnie zielone” łącze.',
            '**Oczekiwane zachowanie control plane:** Zero zmian BGP/OSPF/BFD (14 ms mieści się głęboko poniżej 150 ms BFD).',
            '**Oczekiwany wpływ na przekazywanie:** Zero strat pakietów; wzrosło jedynie opóźnienie propagacji (+10.6 ms).',
            '**Wpływ biznesowy:** Zadania wsadowe ERP i zatwierdzanie zleceń stają mimo „zdrowego” DCI.',
            '**Dowody diagnostyczne:** `ping 10.200.255.200` zwraca `avg rtt = 14.2 ms`; macierz zgłasza `RDF Response Time > 10ms` / `Write Pending > 80%`.',
            '**Procedura odtwarzania:** Tymczasowo przełącz `SRDF/S` na `SRDF/A` (async), by odblokować zapisy ERP lub przyspiesz naprawę Operatora A; wpisz do SLA zakaz cichych objazdów > 5 ms.',
            '**Pozostała niepewność:** Podczas tymczasowego `SRDF/A` cel RPO między ośrodkami metro przechodzi z 0 na sekundy cyklu async.',
            '**Testy akceptacyjne:** (1) Czas zapisu ERP < 3 ms; (2) Ciągła sonda IP-SLA RTT z alarmem powyżej 5 ms.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #21: Utrata płaszczyzny zarządzania ND-CLUSTER-01 podczas aktywnego przełączenia DCI',
          detail: [
            '**Warunki początkowe:** `ND-CLUSTER-01` (3-węzłowy Nexus Dashboard / NDFC) znajduje się w `DC-ALPHA` (`10.100.240.11-13`); wybucha awaria `DC-ALPHA`.',
            '**Uszkodzony komponent:** `ND-CLUSTER-01` pada razem z `DC-ALPHA`, pozbawiając operatorów GUI NDFC podczas przełączenia na `DC-BETA`/`DR-GAMMA`.',
            '**Sekwencja awarii:** `DC-ALPHA` traci zasilanie -> NDFC nieosiągalne -> Przełączniki Nexus 9000 oraz EVPN Multi-Site pracują dalej **autonomicznie (headless)** -> Operatorzy wdrażają poprawki DR Type-5/RHI przez bezpośredni OOB SSH/konsolę.',
            '**Zakres:** Wyłącznie płaszczyzna zarządzania/automatyzacji; zero bezpośredniego wpływu na ruch danych.',
            '**Oczekiwane zachowanie control plane:** NX-OS BGP, OSPF, vPC i NVE VXLAN działają lokalnie niezależnie od `ND-CLUSTER-01`.',
            '**Oczekiwany wpływ na przekazywanie:** Zero strat pakietów z powodu utraty NDFC; ryzyko wynika tylko z ręcznych zmian CLI bez rejestracji.',
            '**Wpływ biznesowy:** Wolniejsza reakcja przy uzależnieniu od GUI oraz ryzyko nadpisania konfiguracji po powrocie NDFC.',
            '**Dowody diagnostyczne:** Interfejs WWW `ND-CLUSTER-01` nie odpowiada; bezpośredni OOB SSH na `BETA-BGW-1` działa i pokazuje zdrową tablicę EVPN.',
            '**Procedura odtwarzania:** Wykonaj przygotowane skrypty CLI DR offline z kopii Git na jump-hoście; zanotuj każdy diff i po powrocie NDFC zrób **Preview / Out-of-Sync Audit** przed Deploy.',
            '**Pozostała niepewność:** Historia telemetrii wewnątrz `ND-CLUSTER-01` z czasu awarii przepada bez zewnętrznego syslog/Prometheus.',
            '**Testy akceptacyjne:** (1) Kwartalny test DR CLI bez NDFC; (2) Zapasowy węzeł/klaster NDFC w `DC-BETA`/`DR-GAMMA`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #22: Timeout watchdoga PLC TENANT-OT-WMS na 28 ms łączu do DR-GAMMA',
          detail: [
            '**Warunki początkowe:** Suwnice magazynowe i sortery w `TENANT-OT-WMS` komunikują się z `DC-ALPHA` (4 ms RTT) przy sztywnym watchdogu cyklu PLC 20 ms.',
            '**Uszkodzony komponent:** Awaria regionalna przeniosła serwer sterujący `TENANT-OT-WMS` do `DR-GAMMA` (28 ms WAN + 4 ms lokalnie = 32 ms RTT).',
            '**Sekwencja awarii:** Sieć do `DR-GAMMA` jest w 100% czysta z 0% strat -> Łączne RTT (32 ms) przekracza zegar 20 ms -> Przenośniki wchodzą w bezpieczne zatrzymanie awaryjne co 30 sekund!',
            '**Zakres:** Przemysłowa automatyka czasu rzeczywistego `TENANT-OT-WMS` w magazynach.',
            '**Oczekiwane zachowanie control plane:** BGP EVPN, `GAMMA-BGW-1/2` i `FW-GAMMA-HA` pracują bezbłędnie.',
            '**Oczekiwany wpływ na przekazywanie:** Zero odrzuceń, lecz prędkość światła (28 ms RTT) łamie budżet czasu rzeczywistego OT.',
            '**Wpływ biznesowy:** Fizyczna wysyłka towaru staje, mimo że IT melduje „sieć i serwery DR na 100% zielone”.',
            '**Dowody diagnostyczne:** `ping vrf TENANT-OT-WMS` z zakładu do `DR-GAMMA` wskazuje `32.4 ms`; logi PLC rejestrują `Cyclic Watchdog Timeout (>20ms)`.',
            '**Procedura odtwarzania:** Utrzymuj lokalne serwery brzegowe WMS w każdym zakładzie (tryb przetrwania store-and-forward) lub uzgodnij tymczasowe wydłużenie niekrytycznych timerów na czas pracy z `DR-GAMMA`.',
            '**Pozostała niepewność:** Timerów obwodów bezpieczeństwa E-stop nie wolno wydłużać bez zgody inżynierii bezpieczeństwa OT.',
            '**Testy akceptacyjne:** (1) Lokalny tryb przetrwania obsługuje skany palet bez centralnego ERP; (2) Pętla PLC lokalnie < 10 ms.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #23: Izolacja AD/DNS/KMS w TENANT-SHARED przy sprawnym L3',
          detail: [
            '**Warunki początkowe:** `TENANT-ERP` i `TENANT-OT-WMS` zależą od `TENANT-SHARED` (`L3VNI 50300`) dla AD, Kerberos, OCSP/CRL i kluczy szyfrowania KMIP.',
            '**Uszkodzony komponent:** `DC-ALPHA` padło; `DC-BETA` ma sprawne VM ERP i trasy Type-5, LECZ brakuje zsynchronizowanego lokalnego węzła KMS, a kontroler AD ma przestarzałe strefy.',
            '**Sekwencja awarii:** Węzły ERP w `DC-BETA` próbują odblokować szyfrowane przestrzenie tabel przez KMIP (`TCP 5696`) i uwierzytelnić użytkowników w AD -> Żądania lecą do martwego `10.100.30.x` lub lokalny KMS zwraca `Key-Not-Synced` -> Baza nie startuje, logowanie zawodzi w 100%.',
            '**Zakres:** Płaszczyzna usług współdzielonych `TENANT-SHARED`, blokująca równocześnie `TENANT-ERP` i `TENANT-OT-WMS`.',
            '**Oczekiwane zachowanie control plane:** `BETA-BGW-1/2` utrzymują `L3VNI 50300` i czysty route-leaking; `10.200.30.0/24` odpowiada na ping.',
            '**Oczekiwany wpływ na przekazywanie:** Zero strat do `10.200.30.x`; próby do `10.100.30.x` odrzucane lub KMS odmawia klucza.',
            '**Wpływ biznesowy:** Całkowita niemożność uruchomienia szyfrowanej bazy i zalogowania operatorów podczas DR mimo sprawnej sieci.',
            '**Dowody diagnostyczne:** `show ip route vrf TENANT-ERP` nie preferuje lokalnie lub logi KMS/LDAPS zwracają `Connection Refused / Key Unwrap Failed`.',
            '**Procedura odtwarzania:** Wdróż klastrowe repliki KMS, AD/DNS i OCSP w każdym ośrodku (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`), zastosuj lokalne preferencje route-leakingu (`RM-ERP-IMPORT-SHARED`) i testuj kwartalnie przy całkowicie odciętym `DC-ALPHA`.',
            '**Pozostała niepewność:** Kontroluj częstotliwość replikacji kluczy KMS zaraz po rotacji kluczy baz danych.',
            '**Testy akceptacyjne:** (1) Przy odizolowanym `DC-ALPHA` baza `TENANT-ERP` odczytuje klucz KMS i uwierzytelnia Kerberos przez `TENANT-SHARED` w `DC-BETA`/`DR-GAMMA`.'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie oddawaj `DR-GAMMA` do gotowości bez lokalnie replikowanych usług `TENANT-SHARED` (AD/DNS/OCSP/KMS) oraz procedur CLI offline niezależnych od `ND-CLUSTER-01` i nigdy nie zostawiaj `SRDF/S` w trybie synchronicznym na objazdowej optyce > 8 ms RTT.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zdjęciem blokady prefiksów `DR-GAMMA` lub zmianą route-leakingu `TENANT-SHARED` utwórz `checkpoint pre-site-failover` na docelowych BGW i potwierdź spójność migawki macierzy. Eksport tras cofniesz atomowo przez `RM-DR-SUPPRESS` / `rollback running-config checkpoint pre-site-failover`.'
        }
      ],
      cliTitles: [
        'Weryfikacja autonomicznego BGP EVPN i wycofania ośrodka przy utracie DC-ALPHA na BETA-BGW-1 (Simulated evidence)',
        'Zdjęcie blokady eksportu Type-5 na DR-GAMMA podczas regionalnego Cold Failover (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Przy utracie `DC-ALPHA` przełącznik `BETA-BGW-1` autonomicznie weryfikuje usunięcie AS `65100` i zdrowie lokalnego `TENANT-SHARED` nawet bez `ND-CLUSTER-01`; przy awarii regionalnej `GAMMA-BGW-1` włącza `RM-GAMMA-ISN-EXPORT` dopiero po przejściu bramek storage, KMS/AD i `FW-GAMMA-HA`.',
      comparisonTable: {
        title: 'Podsumowanie przypadków #17–#23: wyzwalacz, RPO/RTO i główna bramka pozasieciowa',
        headers: ['Przypadek #', 'Katastrofa / usterka', 'Oczekiwane RPO / RTO', 'Zachowanie sieci', 'Krytyczna bramka pozasieciowa'],
        rows: [
          ['#17', 'Całkowita utrata DC-ALPHA', 'RPO 0 / RTO 5–15 min', 'AS 65100 usunięty < 2 s', 'Świadek DR-GAMMA + ARRAY-BETA-01 R/W'],
          ['#18', 'Oba metro -> DR-GAMMA', 'RPO 5–15 min / RTO 45–120 min', 'Type-5 Site 300 otwarte', 'Montaż SRDF/A + zimny rozruch'],
          ['#19', 'Split-Brain L2VNI 30110', 'Ryzyko rozbieżnych zapisów!', 'Zamrożenie duplikatu MAC', 'Natychmiastowy fencing + scalenie DBA'],
          ['#20', 'Zastój SRDF/S > 8 ms', 'RPO 0 -> tymcz. Async', '0% strat, 14 ms RTT', 'Przejście na SRDF/A dla ratowania I/O'],
          ['#21', 'Awaria ND-CLUSTER-01', 'Bezpośrednio brak', 'Przełączniki działają headless', 'Procedury CLI offline + Diff przed sync'],
          ['#22', 'Timeout PLC OT-WMS (28 ms)', 'Nd. (złamanie cyklu)', '0% strat, 32 ms RTT', 'Lokalne buforowanie brzegowe w zakładzie'],
          ['#23', 'Izolacja TENANT-SHARED', 'Bezpośrednio brak', 'L3VNI 50300 Up', 'Lokalne repliki AD/OCSP/KMS w każdym DC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ND-CLUSTER-01 jest offline podczas awarii DC-ALPHA i operatorzy nie wiedzą, czy BETA-BGW-1 może dalej przekazywać ruch i przyjmować CLI',
          causes: [
            'Błędne przekonanie, że NDFC działa jako kontroler SDN w ścieżce danych wymagany do przekazywania pakietów.'
          ],
          resolution: [
            'Sprawdź płaszczyznę sterowania bezpośrednio przez OOB SSH (`show bgp l2vpn evpn summary`) — przełączniki NX-OS działają w 100% autonomicznie bez NDFC (Przypadek #21).',
            'Zastosuj przygotowane szablony CLI DR i zapisz zmiany, aby uzgodnić intencje NDFC przed późniejszą synchronizacją.'
          ]
        },
        {
          symptom: 'Zadania wsadowe TENANT-ERP zatrzymują się w DC-ALPHA, mimo że wszystkie łącza DCI są Up, z 0% strat i 0 błędów CRC',
          causes: [
            'Przełączenie optyczne u operatora podniosło RTT DCI z 3.4 do 14 ms, łamiąc budżet opóźnień `SRDF/S` (Przypadek #20).'
          ],
          resolution: [
            'Zmierz bieżące RTT DCI (`ping ... count 50`) i sprawdź czas odpowiedzi RDF na macierzy.',
            'Tymczasowo przełącz `SRDF/S` w `SRDF/A`, przywracając wydajność zapisu ERP do naprawy krótkiego toru optycznego.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli ND-CLUSTER-01 (Nexus Dashboard / NDFC) ulegnie awarii podczas zaniku DC-ALPHA, czy przekazywanie VXLAN EVPN w DC-BETA przestaje działać?',
          a: 'B1-B2: Nie — przełączniki uruchamiają BGP EVPN i VXLAN lokalnie, więc ruch działa normalnie nawet bez NDFC. Szczegóły Senior: W Przypadku #21 NDFC jest pozapasmową płaszczyzną zarządzania, nie kontrolerem data plane. `BETA-BGW-1/2` oraz Leafy w `DC-BETA` działają autonomicznie. Główne ryzyko jest operacyjne: potrzebne są procedury CLI offline oraz kontrola `Preview/Diff` w NDFC po jego powrocie. Uzupełnienie: Gdzie umieścić zapas NDFC? W odrębnych domenach awarii (`DC-BETA`/`DR-GAMMA`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego system PLC/przenośników w TENANT-OT-WMS zawodzi przy czystym przełączeniu do DR-GAMMA mimo 0% strat pakietów?',
          a: 'B1-B2: Dystans do DR-GAMMA dodaje ~28–32 ms opóźnienia w obie strony, przekraczając sztywny zegar watchdoga PLC 20 ms. Szczegóły Senior: W Przypadku #22 `DR-GAMMA` leży ~2 800 km dalej, a żadna sieć nie pokona prędkości światła we włóknie (~5 us/km w jedną stronę). Przemysłowe pętle czasu rzeczywistego ustawione na 4 ms wywołują błąd watchdoga przy 32 ms. Uzupełnienie: Jak rozwiązać to architektonicznie? Lokalnymi serwerami brzegowymi przetrwania WMS w każdym zakładzie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak naprawić Przypadek #20, gdy ciche przełączenie optyczne operatora podbiło RTT DCI z 3.4 do 14 ms i zamroziło TENANT-ERP?',
          a: 'B1-B2: Tymczasowo przełącz synchroniczną replikację macierzy na tryb asynchroniczny, aby zapisy ERP nie czekały na długi tor optyczny do czasu naprawy krótkiej trasy. Szczegóły Senior: Przy 14 ms RTT `SRDF/S` dokłada 14 ms do każdego sekwencyjnego zapisu bazy, przepełniając bufory macierzy przy 0% strat sieciowych. Przełączenie `ARRAY-ALPHA-01` na `SRDF/A` natychmiast odblokowuje ERP kosztem chwilowego niezerowego async RPO. Uzupełnienie: Jak automatycznie wykrywać ciche objazdy? Ciągłym 1-sekundowym monitoringiem IP-SLA RTT z progiem > 5 ms.',
          difficulty: 'Senior'
        },
        {
          q: 'W Przypadku #23 DC-BETA ma czyste trasy Type-5 i baza została wypromowana, lecz zaszyfrowane przestrzenie tabel ERP nie montują się. Co zaszło w TENANT-SHARED?',
          a: 'B1-B2: Serwer kluczy KMS lub usługa AD/OCSP w `TENANT-SHARED` brakowała lokalnie albo nadal prowadziła do martwego DC-ALPHA. Szczegóły Senior: Szyfrowanie baz TDE przez KMIP (`TCP 5696`) oraz Kerberos/LDAPS/OCSP opierają się na `TENANT-SHARED` (`L3VNI 50300`). Jeśli `DC-BETA` nie ma zsynchronizowanego węzła KMS lub `RM-ERP-IMPORT-SHARED` preferuje martwe `10.100.30.x`, ping L3 działa, a odczyt kluczy zawodzi. Uzupełnienie: Jak testować to co kwartał? Ćwiczeniami DR przy pełnym odcięciu sieciowym `DC-ALPHA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Orkiestracja przypadków #17–#23 z macierzy awarii',
        objectives: [
          'Ułożyć sekwencję zimnego przełączenia DR na `DR-GAMMA` bez przedwczesnego przyciągania VIP',
          'Zaprojektować lokalne przetrwanie KMS/AD w `TENANT-SHARED` i autonomię brzegową `OT-WMS`'
        ],
        steps: [
          'Prześledź kolejność kroków w Przypadku #18 (`DR-GAMMA` Cold DR) i wyjaśnij, dlaczego `RM-GAMMA-ISN-EXPORT` pozostaje zablokowane do Kroku 5.',
          'Wyjaśnij, dlaczego Przypadek #20 (objazd optyczny 14 ms) blokuje `TENANT-ERP` przy w 100% zielonych BFD i EVPN.',
          'Opisz zachowanie `DC-BETA` po utracie `ND-CLUSTER-01` (Przypadek #21) oraz ochronę przed nadpisaniem po powrocie NDFC.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. ms5d2c-dr-matrix-24-to-30
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-dr-matrix-24-to-30',
    {
      title: 'Матриця відмов Multi-Site: кейси #24–#30 (розбіжність GSLB, несинхронний NGFW, шторм бекапів і контрольований Failback)',
      designBrief:
        'Завершіть 30-кейсову матрицю відмов EuroForge (#24–#30): розщеплені відповіді GSLB, несинхронні перемикання NGFW, вичерпання вікна бекапів, передчасний failback, перегони delay-restore, перезапис NDFC та фінальний гейт контрольованого failback.',
      overview:
        'Фінальні сім кейсів (`#24`–`#30`) описують експлуатаційні пастки, що перетворюють частковий інцидент на затяжний простій — і визначають стандарт **контрольованого failback** із `DC-BETA` назад у `DC-ALPHA`. Навіть після перемоги ядра й сховищ **розкол GSLB** і TTL тримають клієнтів на мертвому VIP; **несинхронні NGFW** дропають живі сокети; **шторми наздоганяння async-бекапів** забивають канал до `DR-GAMMA`; **передчасний failback** затирає години транзакцій DR; **ранній `delay-restore`** створює чорну діру при відновленні; а **сліпий ре-деплой NDFC** стирає аварійні маршрути. Кейс `#30` збирає повний безвтратний гейт повернення.',
      keyConcepts: [
        {
          term: 'Split-Horizon GSLB і фіксація TTL резолвером',
          detail: 'Коли філіальні DNS-форвардери або JVM ігнорують 15-секундний TTL GSLB, частина заводів EuroForge далі шле трафік у мертвий `10.100.50.10` (`DC-ALPHA`) після перемикання.'
        },
        {
          term: 'Шторми наздоганяння Async і вичерпання вікна бекапів',
          detail: 'Після відновлення 10G каналу до `DR-GAMMA` накопичені дельти `SRDF/A` і нічний бекап без QoS-обмеження створюють bufferbloat та рвуть BGP EVPN Keepalives.'
        },
        {
          term: 'Етапна витримка контрольованого Failback (Maintenance Hold)',
          detail: 'Відновлений `DC-ALPHA` мусить стартувати в ізольованому режимі (`graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD` + вимкнений GSLB) до завершення зворотної синхронізації сховищ.'
        },
        {
          term: 'Узгодження намірів NDFC перед повторним деплоєм',
          detail: 'Ніколи не дозволяйте `ND-CLUSTER-01` накочувати конфігурацію на BGW після інциденту без перегляду **Config Preview** та збереження аварійних політик DR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Failure Case #24: Розбіжність GSLB / застарілий TTL резолвера на мертвий DC-ALPHA VIP',
          detail: [
            '**Початкові умови:** `DC-ALPHA` офлайн; `DC-BETA` став Primary `TENANT-ERP`; GSLB видає `10.200.50.10` із TTL 15 с.',
            '**Компонент, що відмовив:** Філіальні DNS-форвардери підіймають мінімальний TTL до 900 с або JVM тримає `networkaddress.cache.ttl=-1`.',
            '**Послідовність відмови:** VIP `10.200.50.10` здоровий -> 35% заводів далі резолвлять/кешують `10.100.50.10` -> Клієнти шлють SYN у мертвий `DC-ALPHA` та скаржаться на падіння ERP!',
            '**Масштаб ураження:** Площина DNS клієнтів у віддалених філіях і middleware.',
            '**Очікувана поведінка control plane:** EVPN і `BETA-BGW-1/2` на 100% здорові; сам GSLB видає `DC-BETA`.',
            '**Очікуваний вплив на пересилання:** Пакети на `10.100.50.10` відкидаються на межі WAN (Unreachable).',
            '**Вплив на бізнес:** Частковий блекаут заводів на 15+ хв (або до рестарту JVM) попри живий DR.',
            '**Діагностичні докази:** Клієнтський `nslookup` видає `10.100.50.10`, тоді як прямий запит на `GSLB-BETA` видає `10.200.50.10`.',
            '**Процедура відновлення:** Скиньте кеш філіальних DNS, перезапустіть пули JVM (закріпіть `ttl=15`) і переведіть критичні VIP на BGP Anycast RHI.',
            '**Залишкова невизначеність:** Кеші некерованих партнерських ОС неможливо скинути віддалено.',
            '**Приймальні тести:** (1) `nslookup` на заводах видає `10.200.50.10`; (2) Нуль SYN на `10.100.50.10` на WAN.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #25: Несинхронне перемикання stateful FW-BETA-HA із дропом живих потоків',
          detail: [
            '**Початкові умови:** Сканери `TENANT-OT-WMS` тримають постійні TCP-сокети через `FW-ALPHA-HA`; маршрутизація перейшла на `DC-BETA` (`FW-BETA-HA`).',
            '**Компонент, що відмовив:** Незалежні кластери NGFW без міжсайтової синхронізації сесій.',
            '**Послідовність відмови:** Трафік переїхав у `DC-BETA` за 2 с -> Сканери шлють `PSH/ACK` у відкриті сокети -> `FW-BETA-HA` не бачить `SYN` у таблиці станів і тихо дропає пакети -> Сканери висять 10+ хв на TCP backoff!',
            '**Масштаб ураження:** Наявні довгі TCP-сесії `TENANT-OT-WMS` і `TENANT-ERP`; нові сесії проходять одразу.',
            '**Очікувана поведінка control plane:** Маршрути BGP EVPN і `FW-BETA-HA` чисті.',
            '**Очікуваний вплив на пересилання:** Нові `SYN` працюють на 100%; старі потоки посеред сесії дропаються.',
            '**Вплив на бізнес:** Складські термінали зависають посеред комплектації до примусового перезавантаження.',
            '**Діагностичні докази:** Логи `FW-BETA-HA` фіксують `drop tcp-non-syn` для IP сканерів.',
            '**Процедура відновлення:** Налаштуйте явний `TCP RST` на невідомих non-SYN потоках у внутрішніх зонах або автоматичне перепідключення шлюзів сканерів для швидкого відкриття нового `SYN`.',
            '**Залишкова невизначеність:** Обмежуйте генерацію `TCP RST` строго внутрішніми зонами ERP/OT-WMS.',
            '**Приймальні тести:** (1) Тест failover з відкритим сокетом сканера; (2) Автоматичний реконект за < 5 с.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #26: Вичерпання вікна бекапів і шторм наздоганяння Async до DR-GAMMA',
          detail: [
            '**Початкові умови:** Нічні бекапи й `SRDF/A` ділять 10G канал до `DR-GAMMA` (28 мс RTT); лінк оживає після 3-годинного обриву.',
            '**Компонент, що відмовив:** Необмежений сплеск наздоганяння `SRDF/A` + перетин із вікном бекапу насичують вихідну чергу DCI.',
            '**Послідовність відмови:** Накопичені дельти й бекап бʼють 10 Gbps у канал -> Буфер переповнюється (bufferbloat) -> RTT стрибає з 28 до 240 мс -> BGP EVPN Keepalives/BFD голодують і рвуться -> RPO ще більше відстає!',
            '**Масштаб ураження:** Канал WAN/ISN `DC-BETA -> DR-GAMMA`; стабільність control plane Site 300.',
            '**Очікувана поведінка control plane:** Періодичні скиди сесій BGP EVPN (`Hold Timer Expired`).',
            '**Очікуваний вплив на пересилання:** Висока хвостова затримка, tail-дропи й обвал швидкості TCP.',
            '**Вплив на бізнес:** RPO `DR-GAMMA` розтягується з 15 хв до > 4 год.',
            '**Діагностичні докази:** `show policy-map interface` та `show queuing interface` показують масові tail-дропи в default-класі; скиди BGP у логах.',
            '**Процедура відновлення:** Запровадьте ієрархію QoS (`CS6` PQ для BGP/BFD; обмежена смуга + WRED/ECN для `SRDF/A`/бекапів), рознесіть графік бекапів і налаштуйте тротлінг `SRDF/A`.',
            '**Залишкова невизначеність:** Якщо добовий обсяг змін перевищує фізичний канал, розширте пропускну здатність DCI.',
            '**Приймальні тести:** (1) Навантаження 100% наздоганяння; (2) Нуль флапів BGP/BFD і дропів PQ; (3) RPO вкладається в SLA.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #27: Передчасний Failback до завершення зворотної ресинхронізації (перезапис старими даними)',
          detail: [
            '**Початкові умови:** `DC-BETA` 6 годин обслуговував живий `TENANT-ERP`, поки `DC-ALPHA` стояв без струму; живлення в `DC-ALPHA` відновилось.',
            '**Компонент, що відмовив:** Автостарт гіпервізорів/комутаторів без перед-фейлбекової ізоляції BGP пустив користувачів на `DC-ALPHA` ДО завершення синхронізації `ARRAY-BETA-01 -> ARRAY-ALPHA-01`.',
            '**Послідовність відмови:** `ALPHA-BGW-1/2` анонсують `10.100.50.0/24` + GSLB оживає на старій ВМ -> Користувачі вертаються в `DC-ALPHA` -> 6 годин нових замовлень зникають з екрана і починаються конфліктні записи!',
            '**Масштаб ураження:** Глобальна цілісність даних `TENANT-ERP` у Site 100 та 200.',
            '**Очікувана поведінка control plane:** `ALPHA-BGW-1/2` справно експортують застарілі локальні маршрути Type-5.',
            '**Очікуваний вплив на пересилання:** Мережа бездоганно доставляє трафік у застарілу на 6 годин базу даних!',
            '**Вплив на бізнес:** Тяжке порушення фінансової/складської цілісності.',
            '**Діагностичні докази:** Номери замовлень ERP відкотилися на 6 годин; `ARRAY-ALPHA-01` у стані `Suspended / Invalid` при активному анонсі `10.100.50.0/24`.',
            '**Процедура відновлення:** Негайно ізолюйте `DC-ALPHA` (`RM-EVPN-FAILBACK-HOLD` + вимкніть GSLB і RHI), збережіть випадкові нові записи для DBA, завершіть повну зворотну ресинхронізацію `DC-BETA -> DC-ALPHA` та проведіть плановий failback.',
            '**Залишкова невизначеність:** Закріпіть ізоляцію при старті в базових скриптах, щоб подача струму ніколи не притягувала клієнтів автоматично.',
            '**Приймальні тести:** (1) Тестовий ребут `DC-ALPHA` дає нуль експозиції VIP до ручного дозволу; (2) Масив у стані `Synchronized` до переключення.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #28: Спливання Delay-Restore BGW до збіжності фабрики при Failback',
          detail: [
            '**Початкові умови:** `ALPHA-BGW-1/2` підіймаються після блекауту; `TENANT-ERP` має 35 000 записів MAC/IP, а внутрішній Spine OSPF сходиться за 90 с.',
            '**Компонент, що відмовив:** Таймер `delay-restore time` (`60s`) сплив раніше, ніж завантажились усі Leaf і заповнились Type-2/Type-5.',
            '**Послідовність відмови:** `ALPHA-BGW-1` оголошує `10.100.255.100/32` на T+60с -> `DC-BETA` шле трафік `L2VNI 30110` у `DC-ALPHA` -> Половина стійок ще стартує -> Пакети губляться всередині `DC-ALPHA`!',
            '**Масштаб ураження:** Трафік `DC-BETA -> DC-ALPHA` у вікні розігріву T+60с..T+240с.',
            '**Очікувана поведінка control plane:** `10.100.255.100/32` потрапляє в ISN до досягнення 100% префіксів Leaf у локальній RIB.',
            '**Очікуваний вплив на пересилання:** Втрата пакетів на 2–3 хвилини під час підйому стійок.',
            '**Вплив на бізнес:** Провалені ранні тести failback та затримка підписання відновлення.',
            '**Діагностичні докази:** `show nve multisite dci-links` Up, але в `show ip route` на BGW бракує частини Loopback1 VTEP.',
            '**Процедура відновлення:** Тримайте `delay-restore time 300` І не знімайте `RM-EVPN-FAILBACK-HOLD`, доки 100% Leaf, Spine і VTEP `DC-ALPHA` не будуть у таблиці.',
            '**Залишкова невизначеність:** Поетапне ввімкнення PDU у великих ЦОД може тривати 8–10 хв — перевірте готовність усіх стійок до відкриття BGP.',
            '**Приймальні тести:** (1) 100% Leaf VTEP у RIB `ALPHA-BGW-1/2`; (2) Нуль втрат на пробі VTEP-to-VTEP перед зняттям холду.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #29: Перезапис аварійних DR Route-Map через Out-of-Sync деплой NDFC',
          detail: [
            '**Початкові умови:** Під час збою `DC-ALPHA` інженери внесли аварійні CLI `route-map` та оверрайди `TENANT-SHARED` на `BETA-BGW-1/2` чи `GAMMA-BGW-1/2`.',
            '**Компонент, що відмовив:** Оператор натиснув **Recalculate & Deploy** у `ND-CLUSTER-01`, не переглянувши **Preview Config / Diff**.',
            '**Послідовність відмови:** `ND-CLUSTER-01` порівнює живий конфіг із доаварійною базою -> Позначає аварійні DR-маршрути як дрейф -> Накочує `no route-map ...` -> Живий DR-трафік `TENANT-ERP` та `TENANT-SHARED` миттєво падає!',
            '**Масштаб ураження:** Весь продуктивний DR-трафік у `DC-BETA` або `DR-GAMMA`.',
            '**Очікувана поведінка control plane:** Префікси BGP чисто видаляються валідними командами NDFC.',
            '**Очікуваний вплив на пересилання:** Миттєвий повний блекаут аварійних VIP і `TENANT-SHARED`.',
            '**Вплив на бізнес:** Вторинний саморобний блекаут одразу після стабілізації DR.',
            '**Діагностичні докази:** Історія деплоїв NDFC і `show accounting log` фіксують `no route-map` від імені облікового запису NDFC.',
            '**Процедура відновлення:** Негайно відкотіть `rollback running-config checkpoint pre-ndfc-deploy` на BGW, а потім перенесіть DR-політики в шаблони NDFC перед увімкненням авто-синхронізації.',
            '**Залишкова невизначеність:** Запровадьте в NDFC Freeze Window для автоматичних комплаєнс-деплоїв на час активних DR-інцидентів.',
            '**Приймальні тести:** (1) **Config Preview** у NDFC не містить неочікуваних `no ...`; (2) Статус `In-Sync` зі збереженими DR-політиками.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #30: Повний контрольований Failback DC-BETA -> DC-ALPHA із гейтом RPO=0',
          detail: [
            '**Початкові умови:** `DC-ALPHA` відремонтовано й прогнано 48 год; `DC-BETA` веде живий продакшн `TENANT-ERP` і `TENANT-OT-WMS`; `ALPHA-BGW-1/2` завантажені в холді (`RM-EVPN-FAILBACK-HOLD`).',
            '**Компонент, що відмовив:** Керований ризик планового зворотного переключення (controlled failback).',
            '**Послідовність відмови:** (1) Перевірка живлення, охолодження, Fabric, `FW-ALPHA-HA` і `TENANT-SHARED` у `DC-ALPHA`; (2) Зворотна синхронізація `ARRAY-BETA-01 -> ARRAY-ALPHA-01` до `Synchronized` (`RPO = 0`); (3) Коротка пауза записів ERP у вікні робіт; (4) Передача Primary сховища `ARRAY-ALPHA-01`; (5) Промоція БД `DC-ALPHA` у R/W; (6) Зняття `RM-EVPN-FAILBACK-HOLD` + запуск RHI/GSLB; (7) Повернення прямих `SRDF/S` і `SRDF/A`.',
            '**Масштаб ураження:** Плановий перехід лідерства EuroForge назад на Site 100.',
            '**Очікувана поведінка control plane:** `ALPHA-BGW-1/2` чисто експортують `10.100.50.x` та RHI VIP, а `BETA-BGW-1/2` плавно передають трафік без втрат.',
            '**Очікуваний вплив на пересилання:** Коротка планова пауза (2–10 хв) на момент перевороту ролі БД і GSLB/RHI; нуль неконтрольованих втрат.',
            '**Вплив на бізнес:** Нульова втрата даних (`RPO = 0`) і повне відновлення первинної резервованості EuroForge.',
            '**Діагностичні докази:** `show bgp l2vpn evpn summary`, `show nve multisite dci-links`, `ARRAY-ALPHA-01` `SRDF/S Synchronized`, сесії `FW-ALPHA-HA` та NDFC `In-Sync` у 3 сайтах.',
            '**Процедура відновлення:** При збої будь-якого кроку до Кроку 6 тримайте `RM-EVPN-FAILBACK-HOLD` увімкненим і поверніть Primary сховище на `DC-BETA` без ризику для клієнтів.',
            '**Залишкова невизначеність:** Спостерігайте за перепідключенням non-SYN сесій `FW-ALPHA-HA` та очищенням DNS TTL у філіях протягом 30 хв.',
            '**Приймальні тести:** (1) Синтетичний запис `TENANT-ERP` та скан `TENANT-OT-WMS` із філії через `DC-ALPHA`; (2) `SRDF/S` + `SRDF/A` зелені; (3) Підпис 5 команд.'
          ].join('\n')
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не запускайте failback із `DC-BETA` в `DC-ALPHA` без вікна заморозки записів, підтвердженого статусу `Synchronized` (`ARRAY-BETA-01 -> ARRAY-ALPHA-01`) та заморозки/перегляду деплоїв NDFC. Поспіх при failback чи сліпий Deploy NDFC призводять до втрати даних.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зніміть `checkpoint pre-controlled-failback` на всіх BGW (`ALPHA-BGW-1/2`, `BETA-BGW-1/2`), збережіть резервну копію `ND-CLUSTER-01` і тримайте `graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD`. Якщо будь-який гейт завалиться до переключення трафіку, лишайте холд увімкненим і відкотіться через `rollback running-config checkpoint pre-controlled-failback`.'
        }
      ],
      cliTitles: [
        'Перевірка паритету фабрики, MTU та checkpoint на DC-ALPHA перед зняттям Failback-холду (Simulated evidence)',
        'Зняття Failback-холду та BGP Graceful-Shutdown після перевороту сховища й БД (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Попередня перевірка підтверджує 100% досяжність VTEP у `DC-ALPHA` та 9216B DCI, поки `RM-EVPN-FAILBACK-HOLD` ще захищає трафік на `DC-BETA`; зняття `graceful-shutdown` і експортного холду після перевороту БД завершує failback із нульовою втратою даних.',
      comparisonTable: {
        title: 'Зведення кейсів відмов #24–#30: операційні пастки та засоби контролю Failback',
        headers: ['Кейс #', 'Пастка експлуатації / Failback', 'Першопричина на рівні', 'Швидке помʼякшення', 'Постійний архітектурний контроль'],
        rows: [
          ['#24', 'Розкол GSLB / TTL-привʼязка', 'DNS-форвардер / JVM', 'Скинути кеш DNS + рестарт JVM', '`networkaddress.cache.ttl=15` + Anycast RHI'],
          ['#25', 'Несинхронні дропи NGFW', 'Stateful NGFW (`FW-BETA-HA`)', 'Надсилати `TCP RST` на невідомий non-SYN', 'Посайтовий SNAT + швидкий реконект'],
          ['#26', 'Шторм наздоганяння бекапів', 'Bufferbloat черги DCI', 'Шейпити клас `SRDF/A` / бекапів', 'Суворий QoS PQ (`CS6`) + WRED/ECN'],
          ['#27', 'Передчасний перезапис Failback', 'Неізольований старт DR', 'Повернути `RM-EVPN-FAILBACK-HOLD`', 'Ізоляція на старті + гейт синхронізації'],
          ['#28', 'Перегони Delay-Restore', 'Таймінг завантаження Leaf', 'Тримати експорт до підйому VTEP', '`delay-restore time 300` + аудит Leaf'],
          ['#29', 'Перезапис Out-of-Sync NDFC', 'Дрейф намірів автоматизації', 'Негайно `rollback checkpoint`', 'Freeze Window NDFC + обовʼязковий Preview'],
          ['#30', 'Повний контрольований Failback', 'Міжкомандна хореографія', 'Скасування до зняття BGP-холду', '7-кроковий Zero-RPO план + підпис 5 команд']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Одразу після запуску NDFC Recalculate & Deploy після інциденту трафік TENANT-ERP у DR-GAMMA падає',
          causes: [
            'NDFC стер ручні аварійні `route-map` (`RM-GAMMA-ISN-EXPORT`), внесені при вимкненому `ND-CLUSTER-01` (Кейс #29).'
          ],
          resolution: [
            'Негайно виконайте `rollback running-config checkpoint` на NX-OS.',
            'Внесіть DR-політики в шаблони/freeform NDFC і перевірте **Preview Config** на відсутність небажаних видалень.'
          ]
        },
        {
          symptom: 'Під час повернення на DC-ALPHA філіальні оператори помічають зникнення замовлень, зроблених під час роботи DC-BETA',
          causes: [
            'Зовнішній BGP/GSLB повернули на `DC-ALPHA` до завершення зворотної реплікації `ARRAY-BETA-01 -> ARRAY-ALPHA-01` (Кейс #27).'
          ],
          resolution: [
            'Негайно поверніть `RM-EVPN-FAILBACK-HOLD` та вимкніть `DC-ALPHA` у GSLB.',
            'Витягніть випадкові записи, завершіть зворотну синхронізацію з `DC-BETA` і повторіть керований failback Кейсу #30.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому філії EuroForge інколи лишаються офлайн 15–30 хвилин після того, як GSLB перемкнув DNS із DC-ALPHA на DC-BETA?',
          a: 'B1-B2: Філіальні DNS-сервери та Java-застосунки кешують стару IP-адресу DC-ALPHA значно довше за TTL GSLB. Деталі Senior: У Кейсі #24 навіть 15-секундний TTL GSLB ламається об мінімальну підлогу 300–900 с на DNS-форвардерах або JVM із `networkaddress.cache.ttl=-1` (вічний кеш до рестарту). Уточнення: Як прибрати затримку DNS TTL для критичних VIP? Використати BGP Anycast VIP Route Health Injection (RHI) за L7-пробами.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому в Кейсі #26 наздоганяюча асинхронна реплікація до DR-GAMMA здатна покласти сесії BGP EVPN?',
          a: 'B1-B2: Трафік наздоганяння забиває буфери каналу DCI і затримує BGP Keepalives до спливу hold-таймера. Деталі Senior: Після відновлення 10G WAN накопичені дельти `SRDF/A` і нічні бекапи прагнуть зайняти 100% смуги, роздуваючи затримки до 240 мс і провокуючи tail-дропи. Без QoS із пріоритетом `CS6` для BGP/BFD та обмеженням масової реплікації службові пакети не проходять. Уточнення: Який QoS захищає від цього? Обмежений PQ для control plane + WRED/ECN-стеля для bulk async.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть точну небезпеку Кейсу #29, коли інженер запускає NDFC "Recalculate & Deploy" після аварійного DR-перемикання.',
          a: 'B1-B2: NDFC видалить екстрені CLI-маршрути, внесені під час збою, бо їх немає в його базі, викликавши повторну аварію. Деталі Senior: Коли `ND-CLUSTER-01` повертається до синхронізації, усі ручні `route-map`, `prefix-list` або `TENANT-SHARED` оверрайди класифікуються як дрейф і зносяться командами `no ...`. Оператори зобовʼязані тримати Freeze Window у DR і перевіряти **Preview Config / Diff**. Уточнення: Яка функція NX-OS рятує за секунди? `rollback running-config checkpoint`.',
          difficulty: 'Senior'
        },
        {
          q: 'Пройдіться по точному обовʼязковому порядку безвтратного контрольованого Failback із DC-BETA назад у відновлений DC-ALPHA (Кейс #30).',
          a: 'B1-B2: Підійміть DC-ALPHA ізольовано, спершу синхронізуйте сховище назад із DC-BETA, коротко зупиніть запис для перевороту БД, а потім відкрийте мережу/GSLB та зберіть приймальні тести. Деталі Senior: Виконайте 7 гейтів: (1) Прогін `DC-ALPHA` із `ALPHA-BGW-1/2` у `graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD`; (2) Зворотний ресинк `ARRAY-BETA-01 -> ARRAY-ALPHA-01` до `Synchronized`; (3) Коротка пауза записів ERP; (4) Переворот Primary на `ARRAY-ALPHA-01`; (5) Промоція БД `DC-ALPHA` у R/W і перевірка `FW-ALPHA-HA`/`TENANT-SHARED`; (6) Зняття `RM-EVPN-FAILBACK-HOLD` + RHI/GSLB; (7) Повернення `SRDF/S`/`SRDF/A` та підпис 5 команд. Уточнення: Що буде при пропуску кроків 1–2? Перезапис старими даними Кейсу #27.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання кейсів #24–#30 та контрольованого Failback',
        objectives: [
          'Усунути привʼязку DNS TTL, зависання NGFW non-SYN та перезаписи NDFC Out-of-Sync',
          'Пройти всі 7 гейтів Кейсу #30 (`DC-BETA -> DC-ALPHA` failback без втрати даних)'
        ],
        steps: [
          'Розберіть Кейс #24 і Кейс #25 разом: як сканер спершу падає через старий DNS (`10.100.50.10`), а після оновлення DNS висне на `tcp-non-syn` у `FW-BETA-HA`.',
          'Перегляньте процес **Preview Config** у NDFC (Кейс #29) та сформулюйте правило DR Freeze-Window для `ND-CLUSTER-01`.',
          'Пройдіть 7-кроковий чекліст Кейсу #30 та зафіксуйте точну умову аварійного скасування до зняття `RM-EVPN-FAILBACK-HOLD`.'
        ]
      }
    },
    {
      title: 'Macierz awarii Multi-Site: przypadki #24–#30 (podzielony GSLB, niesynchronizowany NGFW, burza backupu i kontrolowany Failback)',
      designBrief:
        'Domknij 30-elementową macierz awarii EuroForge (#24–#30): rozbieżne odpowiedzi GSLB, niesynchronizowane przełączenia NGFW, wyczerpanie okna backupu, przedwczesny failback, wyścig delay-restore, nadpisanie NDFC i bramkę pełnego kontrolowanego powrotu.',
      overview:
        'Ostatnich siedem przypadków (`#24`–`#30`) obejmuje pułapki operacyjne zamieniające częściowe awarie w długotrwałe przestoje — oraz definiuje standard **kontrolowanego failbacku** z `DC-BETA` do `DC-ALPHA`. Nawet po sukcesie sieci szkieletowej i macierzy **rozbieżny GSLB** oraz TTL utrzymują klientów na martwym VIP; **niesynchronizowane zapory NGFW** zrzucają otwarte gniazda; **burze nadrabiania backupu async** wysycają łącze do `DR-GAMMA`; **przedwczesny failback** nadpisuje godziny transakcji DR; **zbyt krótki `delay-restore`** tworzy czarną dziurę przy powrocie; a **ślepy re-deploy NDFC** kasuje trasy awaryjne. Przypadek `#30` scala kompletną bezstratną bramkę powrotu.',
      keyConcepts: [
        {
          term: 'Split-Horizon GSLB i przypięcie TTL przez resolvery',
          detail: 'Gdy oddziałowe forwardery DNS lub JVM ignorują 15-sekundowy TTL GSLB, część zakładów EuroForge nadal uderza w martwe `10.100.50.10` (`DC-ALPHA`) długo po przełączeniu.'
        },
        {
          term: 'Burze nadrabiania Async i wyczerpanie okna backupu',
          detail: 'Po powrocie łącza 10G do `DR-GAMMA` skumulowane delty `SRDF/A` oraz nocny backup bez limitu QoS wywołują bufferbloat i zrywają BGP EVPN Keepalives.'
        },
        {
          term: 'Etapowe wstrzymanie kontrolowanego Failback (Maintenance Hold)',
          detail: 'Odzyskane `DC-ALPHA` musi wystartować w izolowanym trybie serwisowym (`graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD` + wyłączony GSLB) aż do pełnej wstecznej synchronizacji macierzy.'
        },
        {
          term: 'Uzgodnienie intencji NDFC przed ponownym wdrożeniem',
          detail: 'Nigdy nie pozwól `ND-CLUSTER-01` wypychać konfiguracji na BGW po incydencie bez analizy **Config Preview** i zachowania awaryjnych reguł DR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Failure Case #24: Rozbieżność GSLB / przestarzały TTL resolvera wskazujący martwy VIP DC-ALPHA',
          detail: [
            '**Warunki początkowe:** `DC-ALPHA` offline; `DC-BETA` promowane na Primary `TENANT-ERP`; GSLB zwraca `10.200.50.10` z TTL 15 s.',
            '**Uszkodzony komponent:** Oddziałowe forwardery DNS wymuszają minimalny TTL 900 s lub klienci Java mają `networkaddress.cache.ttl=-1`.',
            '**Sekwencja awarii:** VIP `10.200.50.10` zdrowy -> 35% zakładów nadal rozwiązuje/buforuje `10.100.50.10` -> Klienci wysyłają SYN na czarny `DC-ALPHA` i zgłaszają awarię ERP!',
            '**Zakres:** Płaszczyzna DNS w oddziałach oraz warstwie middleware.',
            '**Oczekiwane zachowanie control plane:** EVPN i `BETA-BGW-1/2` w 100% zdrowe; sam GSLB zwraca `DC-BETA`.',
            '**Oczekiwany wpływ na przekazywanie:** Pakiety na `10.100.50.10` odrzucane są na brzegu WAN (Unreachable).',
            '**Wpływ biznesowy:** Częściowy paraliż zakładów na 15+ minut (lub do restartu JVM) mimo sprawnego ośrodka DR.',
            '**Dowody diagnostyczne:** Klientowy `nslookup` zwraca `10.100.50.10`, podczas gdy bezpośrednie zapytanie do `GSLB-BETA` zwraca `10.200.50.10`.',
            '**Procedura odtwarzania:** Wyczyść cache DNS w oddziałach, zrestartuj pule JVM (wymuś `ttl=15`) i przenieś krytyczne VIP-y na BGP Anycast RHI.',
            '**Pozostała niepewność:** Buforów DNS w niezarządzanych systemach partnerów nie można wyczyścić zdalnie.',
            '**Testy akceptacyjne:** (1) `nslookup` w zakładach zwraca `10.200.50.10`; (2) Zero SYN do `10.100.50.10` na routerach WAN.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #25: Niesynchronizowane przełączenie stateful FW-BETA-HA zrywające aktywne przepływy',
          detail: [
            '**Warunki początkowe:** Skanery `TENANT-OT-WMS` utrzymują stałe gniazda TCP przez `FW-ALPHA-HA`; ruch przeniósł się na `DC-BETA` (`FW-BETA-HA`).',
            '**Uszkodzony komponent:** Niezależne klastry NGFW bez międzyośrodkowej synchronizacji tabeli sesji.',
            '**Sekwencja awarii:** Routing przechodzi na `DC-BETA` w 2 s -> Skanery ślą `PSH/ACK` na otwartych gniazdach -> `FW-BETA-HA` nie widzi `SYN` w tabeli stanu i po cichu zrzuca pakiety -> Skanery wiszą 10+ min w backoffie TCP!',
            '**Zakres:** Istniejące długie połączenia TCP `TENANT-OT-WMS` i `TENANT-ERP`; nowe połączenia działają natychmiast.',
            '**Oczekiwane zachowanie control plane:** Tablice BGP EVPN i `FW-BETA-HA` czyste.',
            '**Oczekiwany wpływ na przekazywanie:** Nowe `SYN` przechodzą w 100%; trwające sesje bez `SYN` są odrzucane.',
            '**Wpływ biznesowy:** Kolektory magazynowe zawieszają się w trakcie kompletacji aż do twardego restartu.',
            '**Dowody diagnostyczne:** Logi `FW-BETA-HA` rejestrują `drop tcp-non-syn` dla adresów skanerów.',
            '**Procedura odtwarzania:** Skonfiguruj jawny `TCP RST` dla nieznanych sesji non-SYN w strefach wewnętrznych lub automatyczne odnowienie sesji na bramkach skanerów dla szybkiego nowego `SYN`.',
            '**Pozostała niepewność:** Wysyłanie `TCP RST` ogranicz ściśle do wewnętrznych stref ERP/OT-WMS.',
            '**Testy akceptacyjne:** (1) Test failover z otwartym gniazdem skanera; (2) Automatyczne wznowienie połączenia w < 5 s.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #26: Wyczerpanie okna backupu i burza nadrabiania Async do DR-GAMMA',
          detail: [
            '**Warunki początkowe:** Nocne backupy i `SRDF/A` dzielą łącze 10G do `DR-GAMMA` (28 ms RTT); łącze wraca po 3-godzinnym przerwaniu.',
            '**Uszkodzony komponent:** Niekontrolowany skok nadrabiania `SRDF/A` + nakładające się okno backupu wysycają kolejkę wyjściową DCI.',
            '**Sekwencja awarii:** Skumulowane delty i backup wpychają 10 Gbps w łącze -> Bufor przepełnia się (bufferbloat) -> RTT skacze z 28 do 240 ms -> BGP EVPN Keepalives/BFD głodują i zrywają sesje -> RPO opóźnia się jeszcze bardziej!',
            '**Zakres:** Łącze WAN/ISN `DC-BETA -> DR-GAMMA`; stabilność control plane Site 300.',
            '**Oczekiwane zachowanie control plane:** Okresowe resety BGP EVPN (`Hold Timer Expired`).',
            '**Oczekiwany wpływ na przekazywanie:** Wysokie opóźnienia ogonowe, tail-dropy i spadek przepustowości TCP.',
            '**Wpływ biznesowy:** RPO `DR-GAMMA` rośnie z 15 min do > 4 h.',
            '**Dowody diagnostyczne:** `show policy-map interface` i `show queuing interface` pokazują masowe tail-dropy w klasie domyślnej; resety BGP w logach.',
            '**Procedura odtwarzania:** Wdróż hierarchię QoS (`CS6` PQ dla BGP/BFD; limit pasma + WRED/ECN dla `SRDF/A`/backupu), rozsuń harmonogramy backupów i dostrój dławienie `SRDF/A`.',
            '**Pozostała niepewność:** Jeśli dobowy przyrost danych przekracza pojemność WAN, rozbuduj pasmo DCI.',
            '**Testy akceptacyjne:** (1) Symulacja 100% nadrabiania; (2) Zero zacięć BGP/BFD i odrzuceń PQ; (3) RPO wraca w limit SLA.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #27: Przedwczesny Failback przed wsteczną resynchronizacją (nadpisanie starymi danymi)',
          detail: [
            '**Warunki początkowe:** `DC-BETA` przez 6 godzin obsługiwało produkcyjny `TENANT-ERP`, gdy `DC-ALPHA` nie miało prądu; zasilanie wraca do `DC-ALPHA`.',
            '**Uszkodzony komponent:** Automatyczny rozruch hiperwizorów/przełączników bez izolacji BGP wpuścił użytkowników na `DC-ALPHA` ZANIM zakończono synchronizację `ARRAY-BETA-01 -> ARRAY-ALPHA-01`.',
            '**Sekwencja awarii:** `ALPHA-BGW-1/2` rozgłaszają `10.100.50.0/24` + GSLB przechodzi na starej VM -> Ruch wraca do `DC-ALPHA` -> 6 godzin nowych zleceń znika z widoku i zaczynają się sprzeczne zapisy!',
            '**Zakres:** Globalna spójność danych `TENANT-ERP` w Site 100 i 200.',
            '**Oczekiwane zachowanie control plane:** `ALPHA-BGW-1/2` czysto eksportują nieaktualne lokalne trasy Type-5.',
            '**Oczekiwany wpływ na przekazywanie:** Sieć bezbłędnie dostarcza ruch wprost do bazy przestarzałej o 6 godzin!',
            '**Wpływ biznesowy:** Poważna niespójność finansowa i magazynowa.',
            '**Dowody diagnostyczne:** Numery zleceń ERP cofnęły się o 6 godzin; `ARRAY-ALPHA-01` w stanie `Suspended / Invalid` przy aktywnym rozgłaszaniu `10.100.50.0/24`.',
            '**Procedura odtwarzania:** Natychmiast odizoluj `DC-ALPHA` (`RM-EVPN-FAILBACK-HOLD` + wyłącz GSLB i RHI), zabezpiecz przypadkowe nowe zapisy dla DBA, ukończ pełną resynchronizację wsteczną `DC-BETA -> DC-ALPHA` i wykonaj planowany failback.',
            '**Pozostała niepewność:** Wbuduj izolację startową w skrypty rozruchowe, by sam powrót zasilania nigdy nie przyciągał ruchu.',
            '**Testy akceptacyjne:** (1) Test restartu `DC-ALPHA` daje zero ekspozycji VIP przed ręcznym zwolnieniem; (2) Macierz w stanie `Synchronized` przed przełączeniem.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #28: Wygaśnięcie Delay-Restore BGW przed zbieżnością fabryki podczas Failback',
          detail: [
            '**Warunki początkowe:** `ALPHA-BGW-1/2` wstają po awarii ośrodka; `TENANT-ERP` ma 35 000 wpisów MAC/IP, a wewnętrzny Spine OSPF zbiega w 90 s.',
            '**Uszkodzony komponent:** Timer `delay-restore time` (`60s`) wygasł zanim wstały wszystkie Leaf i wypełniły trasy Type-2/Type-5.',
            '**Sekwencja awarii:** `ALPHA-BGW-1` ogłasza `10.100.255.100/32` w T+60s -> `DC-BETA` wysyła ruch `L2VNI 30110` do `DC-ALPHA` -> Połowa szaf wciąż bootuje -> Pakiety giną wewnątrz `DC-ALPHA`!',
            '**Zakres:** Ruch `DC-BETA -> DC-ALPHA` w oknie rozgrzewania T+60s..T+240s.',
            '**Oczekiwane zachowanie control plane:** `10.100.255.100/32` trafia do ISN przed osiągnięciem 100% prefiksów Leaf w lokalnym RIB.',
            '**Oczekiwany wpływ na przekazywanie:** Przejściowe 2–3-minutowe straty pakietów przy uruchamianiu szaf.',
            '**Wpływ biznesowy:** Wczesne testy powrotu zawodzą losowo, opóźniając akceptację.',
            '**Dowody diagnostyczne:** `show nve multisite dci-links` Up, lecz w `show ip route` na BGW brakuje części Loopback1 VTEP.',
            '**Procedura odtwarzania:** Utrzymuj `delay-restore time 300` ORAZ blokadę `RM-EVPN-FAILBACK-HOLD`, dopóki 100% Leaf, Spine i VTEP `DC-ALPHA` nie znajdzie się w tablicy.',
            '**Pozostała niepewność:** Stopniowe włączanie PDU w dużych DC może trwać 8–10 min — potwierdź gotowość wszystkich szaf przed otwarciem BGP.',
            '**Testy akceptacyjne:** (1) 100% Leaf VTEP w RIB `ALPHA-BGW-1/2`; (2) Zero strat w sondzie VTEP-to-VTEP przed zdjęciem blokady.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #29: Nadpisanie awaryjnych map DR przez wdrożenie Out-of-Sync z NDFC',
          detail: [
            '**Warunki początkowe:** Podczas awarii `DC-ALPHA` inżynierowie dodali awaryjne CLI `route-map` i nadpisania `TENANT-SHARED` na `BETA-BGW-1/2` lub `GAMMA-BGW-1/2`.',
            '**Uszkodzony komponent:** Operator kliknął **Recalculate & Deploy** w `ND-CLUSTER-01` bez sprawdzenia **Preview Config / Diff**.',
            '**Sekwencja awarii:** `ND-CLUSTER-01` porównuje działającą konfigurację z bazą sprzed awarii -> Oznacza awaryjne trasy DR jako dryf -> Wysyła `no route-map ...` -> Produkcyjny ruch DR `TENANT-ERP` i `TENANT-SHARED` pada natychmiast!',
            '**Zakres:** Cały ruch produkcyjny DR w `DC-BETA` lub `DR-GAMMA`.',
            '**Oczekiwane zachowanie control plane:** Prefiksy BGP znikają czysto przez poprawne komendy usunięcia wysłane przez NDFC.',
            '**Oczekiwany wpływ na przekazywanie:** Natychmiastowa całkowita awaria VIP DR oraz `TENANT-SHARED`.',
            '**Wpływ biznesowy:** Wtórna awaria wywołana własnoręcznie tuż po ustabilizowaniu DR.',
            '**Dowody diagnostyczne:** Historia wdrożeń NDFC i `show accounting log` wskazują `no route-map` z konta NDFC.',
            '**Procedura odtwarzania:** Natychmiast przywróć `rollback running-config checkpoint pre-ndfc-deploy` na BGW, a następnie odwzoruj polityki DR w szablonach NDFC przed włączeniem auto-zgodności.',
            '**Pozostała niepewność:** Skonfiguruj w NDFC okno zamrożenia (Freeze Window) dla automatycznych wdrożeń podczas aktywnych incydentów DR.',
            '**Testy akceptacyjne:** (1) **Config Preview** w NDFC nie zawiera niespodziewanych `no ...`; (2) Status `In-Sync` z zachowanymi regułami DR.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Failure Case #30: Pełny kontrolowany Failback DC-BETA -> DC-ALPHA z bramką RPO=0',
          detail: [
            '**Warunki początkowe:** `DC-ALPHA` naprawione i wygrzane przez 48 h; `DC-BETA` prowadzi produkcję `TENANT-ERP` i `TENANT-OT-WMS`; `ALPHA-BGW-1/2` uruchomione w blokadzie (`RM-EVPN-FAILBACK-HOLD`).',
            '**Uszkodzony komponent:** Zarządzane ryzyko planowanego przełączenia wstecznego (kontrolowany failback).',
            '**Sekwencja awarii:** (1) Weryfikacja zasilania, chłodzenia, Fabric, `FW-ALPHA-HA` i `TENANT-SHARED` w `DC-ALPHA`; (2) Resynchronizacja wsteczna `ARRAY-BETA-01 -> ARRAY-ALPHA-01` do `Synchronized` (`RPO = 0`); (3) Krótka pauza zapisów ERP w oknie serwisowym; (4) Przełączenie roli Primary na `ARRAY-ALPHA-01`; (5) Promocja BD `DC-ALPHA` do R/W; (6) Zdjęcie `RM-EVPN-FAILBACK-HOLD` + włączenie RHI/GSLB; (7) Przywrócenie prostego `SRDF/S` i `SRDF/A`.',
            '**Zakres:** Planowany powrót roli głównej EuroForge do Site 100.',
            '**Oczekiwane zachowanie control plane:** `ALPHA-BGW-1/2` czysto eksportują `10.100.50.x` i RHI VIP, a `BETA-BGW-1/2` płynnie oddają ruch bez strat.',
            '**Oczekiwany wpływ na przekazywanie:** Krótka planowana przerwa (2–10 min) w chwili zmiany roli BD i GSLB/RHI; zero niekontrolowanych strat.',
            '**Wpływ biznesowy:** Zero utraty danych (`RPO = 0`) i pełne odtworzenie pierwotnej nadmiarowości EuroForge.',
            '**Dowody diagnostyczne:** `show bgp l2vpn evpn summary`, `show nve multisite dci-links`, `ARRAY-ALPHA-01` `SRDF/S Synchronized`, sesje `FW-ALPHA-HA` i NDFC `In-Sync` w 3 ośrodkach.',
            '**Procedura odtwarzania:** W razie błędu dowolnego kroku przed Krokiem 6 utrzymuj `RM-EVPN-FAILBACK-HOLD` i cofnij rolę Primary macierzy na `DC-BETA` bez narażania użytkowników.',
            '**Pozostała niepewność:** Monitoruj wznawianie sesji non-SYN `FW-ALPHA-HA` oraz wygasanie DNS TTL w zakładach przez 30 min po przełączeniu.',
            '**Testy akceptacyjne:** (1) Syntetyczny zapis `TENANT-ERP` i skan `TENANT-OT-WMS` z zakładu przez `DC-ALPHA`; (2) `SRDF/S` + `SRDF/A` zielone; (3) Podpis 5 zespołów.'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie przeprowadzaj failbacku z `DC-BETA` do `DC-ALPHA` bez okna zamrożenia zapisów, potwierdzonego statusu `Synchronized` (`ARRAY-BETA-01 -> ARRAY-ALPHA-01`) oraz zamrożenia/podglądu wdrożeń NDFC. Pośpiech przy failbacku lub ślepe Deploy NDFC prowadzą do utraty danych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utwórz `checkpoint pre-controlled-failback` na wszystkich BGW (`ALPHA-BGW-1/2`, `BETA-BGW-1/2`), zabezpiecz kopię `ND-CLUSTER-01` oraz utrzymuj `graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD`. Jeśli jakakolwiek bramka zawiedzie przed przełączeniem ruchu, pozostaw blokadę aktywną i wycofaj przez `rollback running-config checkpoint pre-controlled-failback`.'
        }
      ],
      cliTitles: [
        'Weryfikacja spójności fabryki, MTU i checkpointu w DC-ALPHA przed zdjęciem blokady Failback (Simulated evidence)',
        'Zdjęcie blokady Failback oraz BGP Graceful-Shutdown po przełączeniu macierzy i BD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Weryfikacja przed failbackiem potwierdza 100% osiągalności VTEP w `DC-ALPHA` i czysty transport 9216B DCI, gdy `RM-EVPN-FAILBACK-HOLD` nadal chroni ruch w `DC-BETA`; usunięcie `graceful-shutdown` i blokady eksportu po przełączeniu bazy kończy kontrolowany failback bez straty danych.',
      comparisonTable: {
        title: 'Podsumowanie przypadków #24–#30: pułapki operacyjne i kontrola Failback',
        headers: ['Przypadek #', 'Pułapka operacyjna / Failback', 'Warstwa przyczyny', 'Szybkie łagodzenie', 'Stała kontrola architektoniczna'],
        rows: [
          ['#24', 'Rozbity GSLB / przypięcie TTL', 'Forwarder DNS / JVM', 'Wyczyść DNS + restart JVM', '`networkaddress.cache.ttl=15` + Anycast RHI'],
          ['#25', 'Niesynchronizowane zrzuty NGFW', 'Stateful NGFW (`FW-BETA-HA`)', 'Wysyłaj `TCP RST` dla nieznanych non-SYN', 'SNAT per ośrodek + szybki reconnect'],
          ['#26', 'Burza nadrabiania backupu', 'Bufferbloat kolejki DCI', 'Kształtuj klasę `SRDF/A` / backup', 'Ścisły QoS PQ (`CS6`) + WRED/ECN'],
          ['#27', 'Przedwczesne nadpisanie Failback', 'Nieodizolowany start DR', 'Przywróć `RM-EVPN-FAILBACK-HOLD`', 'Izolacja startowa + bramka sync macierzy'],
          ['#28', 'Wyścig Delay-Restore na starcie', 'Czas rozruchu Leaf', 'Wstrzymaj eksport do wstania VTEP', '`delay-restore time 300` + kontrola Leaf'],
          ['#29', 'Nadpisanie Out-of-Sync NDFC', 'Dryf intencji automatyzacji', 'Natychmiastowy `rollback checkpoint`', 'Freeze Window NDFC + obowiązkowy Preview'],
          ['#30', 'Pełny kontrolowany Failback', 'Choreografia międzyzespołowa', 'Przerwanie przed zdjęciem blokady BGP', '7-krokowy plan Zero-RPO + podpis 5 zespołów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Chwilę po uruchomieniu NDFC Recalculate & Deploy po incydencie ruch TENANT-ERP w DR-GAMMA zamiera',
          causes: [
            'NDFC skasował ręczne awaryjne `route-map` (`RM-GAMMA-ISN-EXPORT`) dodane przy wyłączonym `ND-CLUSTER-01` (Przypadek #29).'
          ],
          resolution: [
            'Natychmiast uruchom `rollback running-config checkpoint` na NX-OS.',
            'Odwzoruj polityki DR w szablonach/freeform NDFC i sprawdź **Preview Config** pod kątem niepożądanych usunięć.'
          ]
        },
        {
          symptom: 'Podczas powrotu do DC-ALPHA operatorzy w zakładach zauważają brak zleceń utworzonych podczas pracy DC-BETA',
          causes: [
            'Zewnętrzny BGP/GSLB przełączono na `DC-ALPHA` przed zakończeniem replikacji wstecznej `ARRAY-BETA-01 -> ARRAY-ALPHA-01` (Przypadek #27).'
          ],
          resolution: [
            'Natychmiast przywróć `RM-EVPN-FAILBACK-HOLD` i wyłącz `DC-ALPHA` w GSLB.',
            'Wydobądź przypadkowe nowe zapisy, dokończ pełną resynchronizację wsteczną z `DC-BETA` i powtórz kontrolowany failback z Przypadku #30.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zakłady EuroForge pozostają czasem offline przez 15–30 minut po tym, jak GSLB przełączyło DNS z DC-ALPHA na DC-BETA?',
          a: 'B1-B2: Oddziałowe serwery DNS i aplikacje Java buforują stary adres IP DC-ALPHA znacznie dłużej niż wynosi TTL GSLB. Szczegóły Senior: W Przypadku #24 nawet 15-sekundowy TTL GSLB przegrywa z minimalną podłogą 300–900 s na forwarderach DNS lub ustawieniem JVM `networkaddress.cache.ttl=-1` (wieczny cache do restartu). Uzupełnienie: Jak wyeliminować opóźnienie DNS TTL dla krytycznych VIP? Poprzez BGP Anycast VIP Route Health Injection (RHI) z sondami L7.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w Przypadku #26 nadrabiająca replikacja asynchroniczna do DR-GAMMA może zerwać sesje BGP EVPN?',
          a: 'B1-B2: Ruch nadrabiania zapycha bufory łącza DCI i opóźnia pakiety BGP Keepalive do wygaśnięcia timera hold. Szczegóły Senior: Po przywróceniu łącza 10G WAN skumulowane delty `SRDF/A` oraz nocne backupy próbują wysycić 100% pasma, podnosząc RTT do 240 ms i wywołując tail-dropy. Bez QoS priorytetyzującego `CS6` dla BGP/BFD oraz limitowania masowej replikacji pakiety utrzymujące sesję głodują. Uzupełnienie: Jaki QoS temu zapobiega? Limitowany PQ dla control plane + WRED/ECN na klasę bulk async.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij dokładne zagrożenie Przypadku #29, gdy inżynier uruchamia NDFC "Recalculate & Deploy" po awaryjnym przełączeniu DR.',
          a: 'B1-B2: NDFC usunie awaryjne trasy CLI dodane podczas awarii, ponieważ nie ma ich w swojej bazie, wywołując drugi przestój. Szczegóły Senior: Gdy `ND-CLUSTER-01` wznawia synchronizację, wszelkie ręczne `route-map`, `prefix-list` czy nadpisania `TENANT-SHARED` są traktowane jako dryf i usuwane komendami `no ...`. Operatorzy muszą włączyć Freeze Window na czas DR i sprawdzać **Preview Config / Diff**. Uzupełnienie: Co w NX-OS ratuje w kilka sekund? `rollback running-config checkpoint`.',
          difficulty: 'Senior'
        },
        {
          q: 'Przejdź przez dokładną obowiązkową kolejność bezstratnego kontrolowanego Failbacku z DC-BETA z powrotem do odzyskanego DC-ALPHA (Przypadek #30).',
          a: 'B1-B2: Uruchom DC-ALPHA w izolacji, najpierw zsynchronizuj macierz wstecz z DC-BETA, krótko wstrzymaj zapisy na czas przełączenia BD, a potem otwórz sieć/GSLB i zbierz testy akceptacyjne. Szczegóły Senior: Zrealizuj 7 bramek: (1) Wygrzej `DC-ALPHA` z `ALPHA-BGW-1/2` w `graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD`; (2) Resynchronizuj `ARRAY-BETA-01 -> ARRAY-ALPHA-01` do `Synchronized`; (3) Krótka pauza zapisów ERP; (4) Przełącz Primary na `ARRAY-ALPHA-01`; (5) Promuj BD `DC-ALPHA` do R/W i zweryfikuj `FW-ALPHA-HA`/`TENANT-SHARED`; (6) Zdejmij `RM-EVPN-FAILBACK-HOLD` + włącz RHI/GSLB; (7) Przywróć `SRDF/S`/`SRDF/A` i zbierz podpis 5 zespołów. Uzupełnienie: Co się stanie przy pominięciu kroków 1–2? Nadpisanie starymi danymi z Przypadku #27.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Realizacja przypadków #24–#30 oraz kontrolowanego Failbacku',
        objectives: [
          'Wyeliminować przypięcie DNS TTL, zacięcia NGFW non-SYN i nadpisania NDFC Out-of-Sync',
          'Przejść wszystkie 7 bramek Przypadku #30 (`DC-BETA -> DC-ALPHA` failback bez utraty danych)'
        ],
        steps: [
          'Przeanalizuj razem Przypadki #24 i #25: jak skaner najpierw pada na starym DNS (`10.100.50.10`), a po odświeżeniu DNS wisi na `tcp-non-syn` w `FW-BETA-HA`.',
          'Prześledź proces **Preview Config** w NDFC (Przypadek #29) i sformułuj regułę okna zamrożenia DR dla `ND-CLUSTER-01`.',
          'Przejdź 7-krokową listę kontrolną Przypadku #30 i wskaż dokładny warunek przerwania przed zdjęciem `RM-EVPN-FAILBACK-HOLD`.'
        ]
      }
    }
  );
})();
