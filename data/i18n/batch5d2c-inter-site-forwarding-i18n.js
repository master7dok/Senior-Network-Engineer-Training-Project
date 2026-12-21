// Batch 5D.2C EVPN Multi-Site, DCI & NDFC Masterclass — Module C Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, protocol names, RFCs, IP addresses, VNIs, hostnames, and acronyms in English.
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
        'Інженерія Cisco NX-OS 10.4(x) VXLAN EVPN Multi-Site і DCI рівня Principal у середовищі EuroForge DC-ALPHA (site 100), DC-BETA (site 200) та DR-GAMMA (site 300): конвеєри декапсуляції/реінкапсуляції BGW, поширення Type-2/3/5, межі розтягнутих L2VNI проти L3VNI, інтеграція спільних сервісів/NGFW/WAN, 24 деталізовані Multi-Site Packet Walks та детермінована експлуатація NDFC.'
    },
    {
      name: 'EVPN Multi-Site, DCI i NDFC: kurs mistrzowski',
      summary:
        'Inżynieria Cisco NX-OS 10.4(x) VXLAN EVPN Multi-Site i DCI poziomu Principal w środowisku EuroForge DC-ALPHA (site 100), DC-BETA (site 200) i DR-GAMMA (site 300): potoki dekapsulacji/re-enkapsulacji BGW, propagacja Type-2/3/5, granice rozciągniętych L2VNI vs L3VNI, integracja usług współdzielonych/NGFW/WAN, 24 szczegółowe Multi-Site Packet Walks oraz deterministyczna eksploatacja NDFC.'
    }
  );

  regSub(
    'cisco',
    'ms-intersite-forwarding',
    {
      name: 'Міжмайданчикова маршрутизація, пересилання та Packet Walks',
      summary:
        'Наскрізна механіка control plane і data plane у EuroForge Multi-Site: пряме внутрішньомайданчикове пересилання Leaf проти BGW VIP декапсуляції/реінкапсуляції, міждоменне поширення Type-2/3/5, межі розтягнутих L2VNI проти симетричних L3VNI, зворотні шляхи спільних сервісів/NGFW/WAN та 24 анотовані Multi-Site Packet Walks (#01-#24) для штатної роботи, відмов, міграцій і безпеки.'
    },
    {
      name: 'Routing międzyośrodkowy, przekazywanie i Packet Walks',
      summary:
        'Kompleksowa mechanika control plane i data plane w EuroForge Multi-Site: bezpośrednie przekazywanie wewnątrzośrodkowe Leaf vs dekapsulacja/re-enkapsulacja BGW VIP, między domenowa propagacja Type-2/3/5, granice rozciągniętych L2VNI vs symetrycznych L3VNI, ścieżki powrotne usług współdzielonych/NGFW/WAN oraz 24 opisane Multi-Site Packet Walks (#01-#24) dla pracy normalnej, awarii, migracji i bezpieczeństwa.'
    }
  );

  // =========================================================================
  // 1. ms5d2c-fwd-intrasite-vs-intersite
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-intrasite-vs-intersite',
    {
      title: 'Внутрішньомайданчикове пряме пересилання Leaf проти конвеєра декапсуляції/реінкапсуляції BGW',
      designBrief:
        'Розмежуйте чисте внутрішньомайданчикове VXLAN-пересилання між Leaf усередині EuroForge DC-ALPHA та двоетапний конвеєр декапсуляції й реінкапсуляції Border Gateway (BGW) через DCI-CARRIER-A/B до DC-BETA.',
      overview:
        'Базовим інваріантом Cisco VXLAN EVPN Multi-Site є **сувора ізоляція доменів**: внутрішні Leaf VTEP у `DC-ALPHA` (`ALPHA-LEAF-101..104`) не мають ані IP-звʼязності underlay, ані BGP EVPN-сесій до Leaf VTEP у `DC-BETA` (`BETA-LEAF-201..204`) чи `DR-GAMMA`. Коли обидва хости розташовані в межах однієї фабрики (наприклад, `ALPHA-LEAF-101` до `ALPHA-LEAF-102`), пакети інкапсулюються напряму між локальними Leaf VTEP через андерлей Spine і **ніколи** не торкаються `ALPHA-BGW-01/02`. Натомість при виході за межі майданчика локальний **Border Gateway (BGW)** термінує тунель VXLAN фабрики від вхідного Leaf, перезаписує зовнішню інкапсуляцію зі свого Multi-Site **Anycast VIP** (`10.100.100.1`) на VIP віддаленого майданчика (`10.200.100.1`) і передає трафік через `DCI-CARRIER-A/B`.',
      keyConcepts: [
        {
          term: 'Пряме тунелювання Leaf-to-Leaf усередині майданчика (без BGW hairpin)',
          detail: 'У межах `DC-ALPHA` (Site 100) `ALPHA-SPINE-101/102` відображають маршрути EVPN Type-2 і Type-5 із початковими next-hop NVE VTEP самих Leaf (`10.100.2.101` -> `10.100.2.102`). Трафік іде шляхом `Ingress Leaf -> Spine -> Egress Leaf` в одному тунелі VXLAN без проходження через `ALPHA-BGW-01/02`.'
        },
        {
          term: 'Міжмайданчиковий конвеєр BGW Decap / Re-Encap',
          detail: 'Коли `ALPHA-BGW-01/02` реоригінують віддалені маршрути EVPN `DC-BETA` у `DC-ALPHA`, вони встановлюють BGP Next-Hop на свій внутрішній VTEP фабрики (VIP `10.100.100.1`) і анонсують маршрути `DC-ALPHA` у `DC-BETA` з Next-Hop `10.100.100.1`. Кожен міжмайданчиковий пакет проходить послідовно тунелі `Leaf -> Local BGW`, `Local BGW -> Remote BGW` і `Remote BGW -> Egress Leaf`.'
        },
        {
          term: 'Anycast VIP проти індивідуального PIP на BGW',
          detail: 'У EuroForge `ALPHA-BGW-01` (`PIP 10.100.10.11`) та `ALPHA-BGW-02` (`PIP 10.100.10.12`) поділяють Multi-Site Anycast **VIP `10.100.100.1`** (`multisite border-gateway interface loopback100`). Unicast EVPN-маршрути ведуть на спільний VIP для active-active DCI ECMP, тоді як реплікація BUM/IMET використовує **PIP**, щоб кожен BGW зберігав незалежну ідентичність split-horizon.'
        },
        {
          term: 'DCI BUM Split-Horizon та захист вибором DF',
          detail: 'NX-OS Multi-Site призначає роль Designated Forwarder (**DF**) на кожен VLAN/L2VNI між `ALPHA-BGW-01` і `ALPHA-BGW-02`, щоб лише один BGW передавав внутрішньомайданчиковий BUM у DCI і лише DF декапсулював віддалений BUM у локальну фабрику, запобігаючи дублюванню штормів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр інкапсуляції всередині майданчика проти міжмайданчикового',
          detail:
            'Межі інкапсуляції data plane у EuroForge:\n```\n[Intra-Site DC-ALPHA] (NO BGW Traversal)\n  ALPHA-LEAF-101 (VTEP 10.100.2.101) ===[VXLAN Fabric]===► ALPHA-LEAF-102 (VTEP 10.100.2.102)\n\n[Inter-Site DC-ALPHA -> DC-BETA] (3-Segment VXLAN Stitch)\n  ALPHA-LEAF-101 (10.100.2.101)\n     ===[Fabric VXLAN Dst: 10.100.100.1]===► ALPHA-BGW-01/02 (Decap + Lookup + Re-Encap)\n     ===[DCI VXLAN Src: 10.100.100.1 Dst: 10.200.100.1 via DCI-CARRIER-A/B]===► BETA-BGW-01/02\n     ===[Remote Fabric VXLAN Dst: 10.200.2.201]===► BETA-LEAF-201\n```'
        },
        {
          title: 'Чому BGW перезаписують зовнішній VXLAN, VNI та Router-MAC',
          detail:
            'Оскільки `DC-ALPHA` та `DC-BETA` працюють з ізольованими IGP (`OSPF/IS-IS` локально) і різними просторами VTEP, `ALPHA-LEAF-101` не може маршрутизувати напряму до `10.200.2.201`. `ALPHA-BGW-01` знімає заголовок VXLAN фабрики, виконує пошук L2 MAC або L3 VRF (`TENANT-ERP` L3VNI `50100`), перезаписує внутрішній DMAC на Virtual RMAC `BETA-BGW` (для L3VNI) та додає новий заголовок IP/UDP/VXLAN від `10.100.100.1` до `10.200.100.1`.'
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Ніколи не анонсуйте внутрішні loopback VTEP Leaf (`10.100.2.0/24`) через DCI BGP-сесії й не публікуйте DCI VIP без привʼязки `evpn multisite fabric-tracking` і `evpn multisite dci-tracking` до фізичних інтерфейсів. Якщо BGW втратить усі DCI-аплінки, але продовжить анонсувати VIP `10.100.100.1` у `DC-ALPHA`, внутрішні Leaf створять blackhole для міжмайданчикового трафіку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною `multisite border-gateway` або перерозподілу VIP Loopback на `ALPHA-BGW-01/02` зробіть знімок `checkpoint pre-ms-bgw-fwd`. У разі blackholing або флапу виборів DF мʼяко виведіть трафік, перевівши DCI-порти у `shutdown` або виконавши `rollback running-config checkpoint pre-ms-bgw-fwd`.'
        }
      ],
      cliTitles: [
        'Перевірка VIP/PIP, стану відстеження та DF на ALPHA-BGW-01 (Simulated evidence)',
        'Налаштування Anycast BGW VIP/PIP і Fabric/DCI Tracking на ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` підтверджує `Source-IP: 10.100.10.11` (PIP) і `MultiSite VIP: 10.100.100.1`, `show nve multisite dci-links` показує `Eth1/51 Up`, а внутрішньомайданчикові записи `show bgp l2vpn evpn` на `ALPHA-LEAF-101` вказують прямо на `10.100.2.102`, а не на `10.100.100.1`.',
      comparisonTable: {
        title: 'Пряме пересилання Leaf усередині майданчика проти конвеєра BGW (EuroForge)',
        headers: ['Параметр пересилання', 'Intra-Site (ALPHA-LEAF-101 -> ALPHA-LEAF-102)', 'Inter-Site (ALPHA-LEAF-101 -> BETA-LEAF-201)'],
        rows: [
          ['Кількість тунелів VXLAN', 'Один тунель фабрики (1 encap / 1 decap)', 'Три послідовні тунелі (Fabric -> DCI -> Remote Fabric)'],
          ['Участь BGW', 'Відсутня (нульовий hairpin через BGW)', 'Обовʼязкова декапсуляція/реінкапсуляція на ALPHA-BGW і BETA-BGW'],
          ['BGP Next-Hop на вхідному Leaf', 'PIP віддаленого Leaf (`10.100.2.102`)', 'Anycast VIP локального BGW (`10.100.100.1`)'],
          ['Зовнішній IP-заголовок DCI', 'Не застосовується (не залишає DC-ALPHA)', 'Src `10.100.100.1` -> Dst `10.200.100.1`'],
          ['Ізоляція відмов', 'Лише локальний IGP/Spine ECMP', 'Аварія DCI-провайдера знімає VIP через dci-tracking']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Внутрішньомайданчиковий трафік між ALPHA-LEAF-101 і ALPHA-LEAF-102 несподівано петляє через ALPHA-BGW-01',
          causes: [
            'Вхідний Leaf не отримав прямого маршруту EVPN Type-2/Type-5 від RR `ALPHA-SPINE-101/102` і збігся з ширшим маршрутом від BGW.',
            'Помилковий `set ip next-hop` route-map застосовано в бік внутрішніх Leaf замість лише DCI eBGP-пірів.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn <prefix>` на `ALPHA-LEAF-101`, щоб побачити наявність `10.100.2.102` поруч із `10.100.100.1` та порівняти атрибути best-path.',
            'Обмежте перезапис next-hop BGW виключно DCI eBGP-сусідами й перевірте розділення `fabric-tracking` та `dci-tracking`.'
          ]
        },
        {
          symptom: 'Міжмайданчикові потоки з DC-ALPHA до DC-BETA мовчки губляться після обриву DCI-CARRIER-A на ALPHA-BGW-01',
          causes: [
            'На фізичному DCI-інтерфейсі `Eth1/51` `ALPHA-BGW-01` відсутній `evpn multisite dci-tracking`, або його помилково повісили на SVI.',
            'Без `dci-tracking` `ALPHA-BGW-01` не відкликає VIP `10.100.100.1` із локального OSPF/IS-IS, притягуючи половину ECMP-трафіку в мертвий край DCI.'
          ],
          resolution: [
            'Налаштуйте `evpn multisite dci-tracking` на всіх фізичних DCI-інтерфейсах (`Eth1/51`, `Eth1/52`) обох `ALPHA-BGW-01` і `ALPHA-BGW-02`.',
            'Переконайтеся через `show nve multisite dci-links`, що при втраті всіх DCI-лінків VIP loopback падає, детерміновано переводячи трафік на `ALPHA-BGW-02`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco VXLAN EVPN Multi-Site забороняє внутрішнім Leaf VTEP встановлювати сесії або тунелі напряму до Leaf VTEP іншого майданчика?',
          a: 'B1-B2: Прямі тунелі між Leaf різних майданчиків обʼєднують домени відмови та розносять коливання MAC по всіх ЦОД. Деталі Senior: Розмежування майданчиків через BGW ізолює локальні IGP, обмежує шторми STP/TCN і BUM, не дає локальним флапам у віддаленому ЦОД запускати перерахунок BGP/IGP на 3 майданчиках і прибирає вибухове зростання `N^2` NVE-тунелів. Уточнення: Як внутрішні Leaf DC-ALPHA досягають серверів DC-BETA без видимості `10.200.2.0/24`? Вони спрямовують віддалені маршрути на локальний Anycast BGW VIP (`10.100.100.1`), який виконує decap/re-encap до `10.200.100.1`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Поясніть точну різницю між PIP (`10.100.10.11`) та Multi-Site Anycast VIP (`10.100.100.1`) на `ALPHA-BGW-01`.',
          a: 'B1-B2: Спільний VIP балансує unicast-трафік між обома BGW, тоді як PIP унікально ідентифікує кожен окремий BGW. Деталі Senior: Anycast VIP (`multisite border-gateway interface loopback100`) є BGP Next-Hop для unicast Type-2/Type-5 маршрутів, що дає active-active ECMP між `ALPHA-BGW-01` і `ALPHA-BGW-02`. PIP (`source-interface loopback1`) унікальний для кожного пристрою й використовується для Type-3 IMET BUM-реплікації, TRM або CloudSec PIP-to-PIP, щоб split-horizon і DF не плутали два BGW. Уточнення: Що станеться, якщо `ALPHA-BGW-01` втратить усі DCI-лінки, а `ALPHA-BGW-02` лишиться в роботі? `dci-tracking` відкличе `10.100.100.1` із локального IGP `ALPHA-BGW-01`, і всі Leaf спрямують трафік лише на `ALPHA-BGW-02`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Опишіть три зовнішні заголовки IP/VXLAN для пакета від `ALPHA-LEAF-101` до `BETA-LEAF-201` у `TENANT-ERP`.',
          a: 'B1-B2: Пакет іде тунелем фабрики до локального BGW, DCI-тунелем між BGW та тунелем віддаленої фабрики до кінцевого Leaf. Деталі Senior: Сегмент 1 (DC-ALPHA): Outer Src `10.100.2.101`, Outer Dst `10.100.100.1`, VNI `50100` (або `10110` для L2). `ALPHA-BGW-01` декапсулює, виконує пошук L3/L2, перезаписує внутрішній DMAC (для L3) і формує Сегмент 2 (DCI): Outer Src `10.100.100.1`, Outer Dst `10.200.100.1`, VNI `50100`. `BETA-BGW-01` декапсулює й формує Сегмент 3 (DC-BETA): Outer Src `10.200.100.1`, Outer Dst `10.200.2.201`, VNI `50100`. Уточнення: Чи використовує внутрішньомайданчиковий пакет `ALPHA-LEAF-101 -> ALPHA-LEAF-102` адресу `10.100.100.1`? Ні — він інкапсулюється напряму з `10.100.2.101` на `10.100.2.102`.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час часткової відмови `ALPHA-BGW-01` втрачає аплінки фабрики (`Eth1/49-50`) до спайнів `DC-ALPHA`, але зберігає DCI-лінки до `DC-BETA`. Як мережа уникає blackholing?',
          a: 'B1-B2: `fabric-tracking` виявляє ізоляцію від фабрики та припиняє анонс маршрутів майданчика у DCI. Деталі Senior: За наявності `evpn multisite fabric-tracking` на аплінках до спайнів втрата всіх звʼязків із фабрикою негайно гасить Multi-Site VIP на боці DCI та ініціює відкликання `10.100.100.1` і маршрутів через DCI eBGP. Віддалені `BETA-BGW-01/02` продовжують досягати `DC-ALPHA` через `ALPHA-BGW-02` (`10.100.100.1`). Уточнення: Від чого захищає `delay-restore time 180` після відновлення лінків? Від передчасного залучення VIP-трафіку до завершення конвергенції BGP/IGP і програмування таблиць VNI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження прямого Leaf-пересилання проти BGW Anycast VIP реінкапсуляції',
        objectives: [
          'Переконатися, що внутрішньомайданчикові потоки в DC-ALPHA ведуть напряму на Leaf VTEP `10.100.2.102` без BGW',
          'Спостерігати перехід зовнішньої інкапсуляції BGW VIP `10.100.100.1` -> `10.200.100.1` для міжмайданчикового трафіку'
        ],
        steps: [
          'На `ALPHA-LEAF-101` виконайте `show bgp l2vpn evpn` для локального хоста `DC-ALPHA` (`10.10.110.21`) і віддаленого хоста `DC-BETA` (`10.10.110.51`) у VLAN 110 / L2VNI 10110.',
          'Підтвердьте, що `10.10.110.21` має Next-Hop `10.100.2.102`, тоді як `10.10.110.51` має Next-Hop `10.100.100.1` (ALPHA-BGW Anycast VIP).',
          'Перевірте `show nve multisite dci-links` і `show nve multisite fabric-links` на `ALPHA-BGW-01` та зімітуйте вимкнення порту DCI для спостереження відкликання VIP.'
        ]
      }
    },
    {
      title: 'Przekazywanie bezpośrednie Leaf wewnątrz ośrodka vs potok dekapsulacji/re-enkapsulacji BGW',
      designBrief:
        'Rozróżnij czyste przekazywanie VXLAN wewnątrz ośrodka EuroForge DC-ALPHA od dwuetapowego potoku dekapsulacji i re-enkapsulacji Border Gateway (BGW) przez DCI-CARRIER-A/B do DC-BETA.',
      overview:
        'Podstawowym niezmiennikiem Cisco VXLAN EVPN Multi-Site jest **ścisła izolacja domen**: wewnętrzne węzły Leaf VTEP w `DC-ALPHA` (`ALPHA-LEAF-101..104`) nie mają ani osiągalności IP w underlay, ani sesji BGP EVPN do Leaf VTEP w `DC-BETA` (`BETA-LEAF-201..204`) czy `DR-GAMMA`. Gdy oba punkty końcowe znajdują się w tej samej fabryce (np. `ALPHA-LEAF-101` do `ALPHA-LEAF-102`), pakiety są enkapsulowane bezpośrednio między lokalnymi Leaf VTEP przez underlay Spine i **nigdy** nie przechodzą przez `ALPHA-BGW-01/02`. Gdy ruch opuszcza ośrodek, lokalny **Border Gateway (BGW)** kończy tunel VXLAN fabryki ze źródłowego Leaf, przepisuje zewnętrzną enkapsulację z adresu Multi-Site **Anycast VIP** (`10.100.100.1`) na VIP zdalnego ośrodka (`10.200.100.1`) i przesyła ruch przez `DCI-CARRIER-A/B`.',
      keyConcepts: [
        {
          term: 'Bezpośrednie tunelowanie Leaf-to-Leaf w ośrodku (zero hairpina BGW)',
          detail: 'W obrębie `DC-ALPHA` (Site 100) `ALPHA-SPINE-101/102` odbijają trasy EVPN Type-2 i Type-5 z oryginalnymi next-hopami NVE VTEP przełączników Leaf (`10.100.2.101` -> `10.100.2.102`). Ruch płynie ścieżką `Ingress Leaf -> Spine -> Egress Leaf` w jednym tunelu VXLAN z pominięciem `ALPHA-BGW-01/02`.'
        },
        {
          term: 'Międzyośrodkowy potok BGW Decap / Re-Encap',
          detail: 'Gdy `ALPHA-BGW-01/02` reoryginują zdalne trasy EVPN z `DC-BETA` do `DC-ALPHA`, ustawiają BGP Next-Hop na swój wewnętrzny VTEP fabryki (VIP `10.100.100.1`) i ogłaszają trasy `DC-ALPHA` do `DC-BETA` z Next-Hop `10.100.100.1`. Każdy pakiet międzyośrodkowy przechodzi kolejno trzy tunele: `Leaf -> Local BGW`, `Local BGW -> Remote BGW` i `Remote BGW -> Egress Leaf`.'
        },
        {
          term: 'Anycast VIP vs indywidualny adres PIP na BGW',
          detail: 'W EuroForge `ALPHA-BGW-01` (`PIP 10.100.10.11`) oraz `ALPHA-BGW-02` (`PIP 10.100.10.12`) współdzielą Multi-Site Anycast **VIP `10.100.100.1`** (`multisite border-gateway interface loopback100`). Trasy unicast EVPN wskazują wspólny VIP dla ECMP active-active po DCI, natomiast replikacja BUM/IMET używa **PIP**, zapewniając niezależną tożsamość split-horizon każdego BGW.'
        },
        {
          term: 'DCI BUM Split-Horizon i ochrona przez wybór DF',
          detail: 'NX-OS Multi-Site przydziela rolę Designated Forwarder (**DF**) na każdy VLAN/L2VNI pomiędzy `ALPHA-BGW-01` i `ALPHA-BGW-02`, aby tylko jeden BGW wysyłał lokalny BUM na DCI i tylko DF dekapsulował zdalny BUM do lokalnej fabryki, zapobiegając duplikacji burz rozgłoszeniowych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok enkapsulacji wewnątrzośrodkowej vs międzyośrodkowej',
          detail:
            'Granice enkapsulacji data plane w EuroForge:\n```\n[Intra-Site DC-ALPHA] (NO BGW Traversal)\n  ALPHA-LEAF-101 (VTEP 10.100.2.101) ===[VXLAN Fabric]===► ALPHA-LEAF-102 (VTEP 10.100.2.102)\n\n[Inter-Site DC-ALPHA -> DC-BETA] (3-Segment VXLAN Stitch)\n  ALPHA-LEAF-101 (10.100.2.101)\n     ===[Fabric VXLAN Dst: 10.100.100.1]===► ALPHA-BGW-01/02 (Decap + Lookup + Re-Encap)\n     ===[DCI VXLAN Src: 10.100.100.1 Dst: 10.200.100.1 via DCI-CARRIER-A/B]===► BETA-BGW-01/02\n     ===[Remote Fabric VXLAN Dst: 10.200.2.201]===► BETA-LEAF-201\n```'
        },
        {
          title: 'Dlaczego węzły BGW przepisują zewnętrzny VXLAN, VNI i Router-MAC',
          detail:
            'Ponieważ `DC-ALPHA` i `DC-BETA` utrzymują odizolowane lokalne IGP (`OSPF/IS-IS`) oraz odrębne pule VTEP, `ALPHA-LEAF-101` nie może trasować bezpośrednio do `10.200.2.201`. `ALPHA-BGW-01` zdejmuje nagłówek VXLAN fabryki, wykonuje lookup L2 MAC lub L3 VRF (`TENANT-ERP` L3VNI `50100`), przepisuje wewnętrzny DMAC na Virtual RMAC `BETA-BGW` (dla L3VNI) i nakłada nowy nagłówek IP/UDP/VXLAN z `10.100.100.1` do `10.200.100.1`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie ogłaszaj wewnętrznych adresów loopback Leaf VTEP (`10.100.2.0/24`) przez sesje BGP na DCI ani nie publikuj adresów VIP bez powiązania `evpn multisite fabric-tracking` oraz `evpn multisite dci-tracking` z portami fizycznymi. Jeśli BGW straci wszystkie łącza DCI, ale nadal ogłasza VIP `10.100.100.1` do `DC-ALPHA`, przełączniki Leaf utworzą blackhole dla ruchu międzyośrodkowego.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianą konfiguracji `multisite border-gateway` lub redystrybucji VIP Loopback na `ALPHA-BGW-01/02` wykonaj migawkę `checkpoint pre-ms-bgw-fwd`. W razie blackholingu lub niestabilności elekcji DF wycofaj ruch zamykając porty DCI (`shutdown`) lub wykonując `rollback running-config checkpoint pre-ms-bgw-fwd`.'
        }
      ],
      cliTitles: [
        'Inspekcja VIP/PIP, śledzenia łączy oraz stanu DF na ALPHA-BGW-01 (Simulated evidence)',
        'Konfiguracja Anycast BGW VIP/PIP i Fabric/DCI Tracking na ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` potwierdza `Source-IP: 10.100.10.11` (PIP) i `MultiSite VIP: 10.100.100.1`, `show nve multisite dci-links` raportuje `Eth1/51 Up`, a wewnątrzośrodkowe wpisy `show bgp l2vpn evpn` na `ALPHA-LEAF-101` wskazują wprost na `10.100.2.102`, a nie `10.100.100.1`.',
      comparisonTable: {
        title: 'Przekazywanie bezpośrednie Leaf vs potok BGW (EuroForge)',
        headers: ['Atrybut przekazywania', 'Intra-Site (ALPHA-LEAF-101 -> ALPHA-LEAF-102)', 'Inter-Site (ALPHA-LEAF-101 -> BETA-LEAF-201)'],
        rows: [
          ['Liczba tuneli VXLAN', 'Pojedynczy tunel fabryki (1 encap / 1 decap)', 'Trzy kolejne tunele (Fabric -> DCI -> Remote Fabric)'],
          ['Udział BGW', 'Brak (zero hairpina przez BGW)', 'Obowiązkowy decap/re-encap na ALPHA-BGW i BETA-BGW'],
          ['BGP Next-Hop na wejściowym Leaf', 'PIP zdalnego Leaf (`10.100.2.102`)', 'Anycast VIP lokalnego BGW (`10.100.100.1`)'],
          ['Zewnętrzny nagłówek IP DCI', 'Nie dotyczy (ruch nie opuszcza DC-ALPHA)', 'Src `10.100.100.1` -> Dst `10.200.100.1`'],
          ['Izolacja awarii', 'Wyłącznie lokalny IGP/Spine ECMP', 'Awaria operatora DCI wycofuje VIP przez dci-tracking']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch wewnątrzośrodkowy między ALPHA-LEAF-101 i ALPHA-LEAF-102 nieoczekiwanie zawraca przez ALPHA-BGW-01',
          causes: [
            'Wejściowy Leaf nie otrzymał bezpośredniej trasy EVPN Type-2/Type-5 z RR `ALPHA-SPINE-101/102` i dopasował ogólniejszą trasę z BGW.',
            'Błędna route-map `set ip next-hop` została nałożona w kierunku wewnętrznych Leaf zamiast wyłącznie do sąsiadów DCI eBGP.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn <prefix>` na `ALPHA-LEAF-101`, aby zweryfikować obecność `10.100.2.102` obok `10.100.100.1` i porównać atrybuty best-path.',
            'Ogranicz przepisywanie next-hop na BGW wyłącznie do sesji DCI eBGP i zweryfikuj podział `fabric-tracking` vs `dci-tracking`.'
          ]
        },
        {
          symptom: 'Przepływy międzyośrodkowe z DC-ALPHA do DC-BETA giną po przerwaniu łącza DCI-CARRIER-A na ALPHA-BGW-01',
          causes: [
            'Brak `evpn multisite dci-tracking` na fizycznym porcie DCI `Eth1/51` w `ALPHA-BGW-01` lub konfiguracja śledzenia na SVI.',
            'Bez `dci-tracking` `ALPHA-BGW-01` nie wycofuje VIP `10.100.100.1` z lokalnego OSPF/IS-IS, przyciągając połowę ruchu ECMP do odizolowanego BGW.'
          ],
          resolution: [
            'Skonfiguruj `evpn multisite dci-tracking` na wszystkich fizycznych portach DCI (`Eth1/51`, `Eth1/52`) na `ALPHA-BGW-01` i `ALPHA-BGW-02`.',
            'Zweryfikuj przez `show nve multisite dci-links`, że utrata wszystkich łącz DCI wyłącza VIP loopback i kieruje ruch w 100% na `ALPHA-BGW-02`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco VXLAN EVPN Multi-Site zabrania wewnętrznym Leaf VTEP nawiązywania sesji lub tuneli bezpośrednio do Leaf VTEP innego ośrodka?',
          a: 'B1-B2: Bezpośrednie tunele między ośrodkami łączą domeny awarii i rozlewają fluktuacje MAC na wszystkie centra danych. Szczegóły Senior: Separacja za pomocą BGW izoluje lokalne IGP, ogranicza zasięg burz STP/TCN i BUM, chroni pozostałe lokalizacje przed przeliczaniem BGP/IGP po awarii zdalnego Leaf i zapobiega eksponencjalnemu wzrostowi tuneli NVE (`N^2`). Uzupełnienie: Jak Leaf w DC-ALPHA osiąga serwery w DC-BETA bez znajomości `10.200.2.0/24`? Kieruje zdalne prefiksy na lokalny Anycast BGW VIP (`10.100.100.1`), który wykonuje decap/re-encap do `10.200.100.1`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Wyjaśnij dokładną różnicę między adresem PIP (`10.100.10.11`) a Multi-Site Anycast VIP (`10.100.100.1`) na `ALPHA-BGW-01`.',
          a: 'B1-B2: Wspólny VIP równoważy ruch unicast między oboma BGW, podczas gdy PIP jednoznacznie identyfikuje pojedynczy BGW. Szczegóły Senior: Anycast VIP (`multisite border-gateway interface loopback100`) pełni rolę BGP Next-Hop dla tras unicast Type-2/Type-5, umożliwiając ECMP active-active na `ALPHA-BGW-01` i `ALPHA-BGW-02`. PIP (`source-interface loopback1`) jest unikalny dla każdego węzła i służy do replikacji BUM Type-3 IMET, TRM lub szyfrowania CloudSec PIP-to-PIP, aby mechanizmy split-horizon i DF rozróżniały oba BGW. Uzupełnienie: Co się stanie, gdy `ALPHA-BGW-01` straci wszystkie łącza DCI przy sprawnym `ALPHA-BGW-02`? `dci-tracking` wycofa `10.100.100.1` z IGP na `ALPHA-BGW-01` i cały ruch popłynie przez `ALPHA-BGW-02`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Prześledź trzy zewnętrzne nagłówki IP/VXLAN dla pakietu z `ALPHA-LEAF-101` do `BETA-LEAF-201` w `TENANT-ERP`.',
          a: 'B1-B2: Pakiet używa tunelu fabryki do lokalnego BGW, tunelu DCI między BGW oraz tunelu zdalnej fabryki do docelowego Leaf. Szczegóły Senior: Segment 1 (DC-ALPHA): Outer Src `10.100.2.101`, Outer Dst `10.100.100.1`, VNI `50100` (lub `10110` dla L2). `ALPHA-BGW-01` dekapsuluje, wykonuje lookup L3/L2, przepisuje wewnętrzny DMAC (dla L3) i wysyła Segment 2 (DCI): Outer Src `10.100.100.1`, Outer Dst `10.200.100.1`, VNI `50100`. `BETA-BGW-01` dekapsuluje i wysyła Segment 3 (DC-BETA): Outer Src `10.200.100.1`, Outer Dst `10.200.2.201`, VNI `50100`. Uzupełnienie: Czy ruch wewnątrz `DC-ALPHA` (`ALPHA-LEAF-101 -> ALPHA-LEAF-102`) używa adresu `10.100.100.1`? Nie — enkapsulacja odbywa się bezpośrednio z `10.100.2.101` do `10.100.2.102`.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas częściowej awarii `ALPHA-BGW-01` traci łącza do Spine `DC-ALPHA` (`Eth1/49-50`), ale zachowuje sprawne łącza DCI do `DC-BETA`. Jak uniknąć blackholingu?',
          a: 'B1-B2: `fabric-tracking` wykrywa izolację od fabryki i wstrzymuje ogłaszanie tras ośrodka na DCI. Szczegóły Senior: Dzięki `evpn multisite fabric-tracking` na łączach do Spine utrata wszystkich ścieżek do fabryki zamyka Multi-Site VIP po stronie DCI oraz wycofuje `10.100.100.1` i prefiksy z sesji DCI eBGP. Zdalne `BETA-BGW-01/02` docierają do `DC-ALPHA` przez `ALPHA-BGW-02` (`10.100.100.1`). Uzupełnienie: Przed czym chroni `delay-restore time 180` po powrocie łączy? Przed przedwczesnym przyciąganiem ruchu VIP zanim zakończą się zbieżność BGP/IGP oraz programowanie sprzętowych wpisów VNI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja bezpośredniego przekazywania Leaf vs re-enkapsulacji BGW Anycast VIP',
        objectives: [
          'Potwierdzić, że ruch wewnątrzośrodkowy w DC-ALPHA wskazuje bezpośrednio na Leaf VTEP `10.100.2.102` bez udziału BGW',
          'Zaobserwować przejście zewnętrznej enkapsulacji BGW VIP `10.100.100.1` -> `10.200.100.1` dla ruchu międzyośrodkowego'
        ],
        steps: [
          'Na `ALPHA-LEAF-101` uruchom `show bgp l2vpn evpn` dla lokalnego hosta `DC-ALPHA` (`10.10.110.21`) i zdalnego hosta `DC-BETA` (`10.10.110.51`) w VLAN 110 / L2VNI 10110.',
          'Potwierdź, że `10.10.110.21` ma Next-Hop `10.100.2.102`, natomiast `10.10.110.51` ma Next-Hop `10.100.100.1` (ALPHA-BGW Anycast VIP).',
          'Sprawdź `show nve multisite dci-links` oraz `show nve multisite fabric-links` na `ALPHA-BGW-01` i zasymuluj wyłączenie portu DCI, aby obserwować wycofanie VIP.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. ms5d2c-fwd-type2-3-5-propagation
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-type2-3-5-propagation',
    {
      title: 'Міжмайданчикове поширення EVPN Type-2 MAC/IP, Type-3 IMET та Type-5 IP Prefix між доменами',
      designBrief:
        'Простежте, як Border Gateway реоригінують маршрути EVPN Type-2, 3 і 5 між Site-100, Site-200 та Site-300, перезаписуючи Next-Hop, RD, Router-MAC і розширені спільноти інкапсуляції при збереженні Route Targets тенанта.',
      overview:
        'У мультисайтовій фабриці BGW **не** виступають прозорими BGP route reflector — вони працюють як **реоригінатори маршрутів EVPN** на межі AS/доменів (`AS 65100` <-> `AS 65001/65002` <-> `AS 65200`). Коли `ALPHA-LEAF-101` анонсує EVPN Type-2 для ВМ `10.10.110.21` або Type-5 для локального VLAN 111 (`10.10.111.0/24`), `ALPHA-BGW-01/02` імпортують маршрут локально, генерують новий EVPN NLRI з власним RD, змінюють BGP Next-Hop на `10.100.100.1` (або PIP для Type-3), оновлюють **Router MAC Extended Community** на Virtual RMAC BGW і експортують маршрут через DCI eBGP.',
      keyConcepts: [
        {
          term: 'Реоригінація хост-маршрутів Type-2 MAC/IP (розтягнутий L2VNI 10110)',
          detail: 'Маршрути Type-2 передаються через DCI **лише** для розтягнутих L2VNI (`multisite ingress-replication` у `member vni 10110`). `ALPHA-BGW-01` імпортує Type-2 від Leaf (`NH 10.100.2.101`) і реоригінує новий Type-2 (`NH 10.100.100.1`, Virtual RMAC BGW, ESI=0) до `BETA-BGW-01/02`, зберігаючи послідовність MAC Mobility для vMotion.'
        },
        {
          term: 'Ізоляція маршрутів Type-3 IMET (адресація PIP на кожен майданчик)',
          detail: 'Маршрути EVPN Type-3 IMET ніколи не передають початковий IP Leaf прозоро через DCI. Кожен BGW генерує Type-3 зі своїм **PIP** (`10.100.10.11` і `10.100.10.12`) для Ingress Replication поверх DCI, тоді як внутрішньомайданчикові Type-3 привʼязані лише до локальних Leaf/мультикаст-груп.'
        },
        {
          term: 'Поширення префіксів Type-5 IP Prefix (L3VNI 50100 / 50200)',
          detail: 'Маршрути Type-5 переносять підмережі (`10.10.111.0/24`, `10.20.211.0/24` або WAN-агрегати) між сайтами всередині L3VNI (`50100`). Це дозволяє нерозтягнутим підмережам (`VLAN 111` в Alpha, `VLAN 211` у Beta) взаємодіяти без розтягування L2 broadcast-доменів і ARP.'
        },
        {
          term: 'DCI eBGP Route-Server `rewrite-evpn-rt-asn` та незмінний Next-Hop',
          detail: 'Коли `DCI-CARRIER-A/B` виступають як eBGP Route Server (`AS 65001/65002`), на них обовʼязкові `retain route-target all` та **відсутність** `next-hop-self` на сесіях L2VPN EVPN, щоб VIP `10.100.100.1` і RMAC доходили незмінними між BGW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця перезапису атрибутів при реоригінації на BGW',
          detail:
            'Атрибути маршруту, що змінюються або зберігаються на шляху `DC-ALPHA` -> `DCI` -> `DC-BETA`:\n```\nAttribute               Leaf Originated         ALPHA-BGW Re-Originated     BETA-BGW Re-Originated\n---------------------   ---------------------   -------------------------   -------------------------\nRoute Distinguisher     10.100.2.101:32877      10.100.10.11:32877          10.200.10.21:32877\nBGP Next-Hop (T2/T5)    10.100.2.101 (Leaf)     10.100.100.1 (Alpha VIP)    10.200.100.1 (Beta VIP)\nBGP Next-Hop (T3 IMET)  10.100.2.101 (Leaf)     10.100.10.11 (Alpha PIP)    10.200.10.21 (Beta PIP)\nRouter MAC (RMAC)       ALPHA-LEAF-101 RMAC     ALPHA-BGW Virtual RMAC      BETA-BGW Virtual RMAC\nMAC Mobility Seq        Seq N (from Leaf)       Preserved (Seq N)           Preserved (Seq N)\nRoute Target (RT)       65100:10110 / 50100     Rewritten if asymmetric ASN Mapped to 65200:* on import\n```'
        },
        {
          title: 'Фільтрація нерозтягнутих L2VNI на межі BGW',
          detail:
            'Локальний VLAN `111` (L2VNI `10111`) у `DC-ALPHA` та VLAN `211` (L2VNI `10211`) у `DC-BETA` не містять `multisite ingress-replication` у блоці `member vni` на BGW. Тому BGW блокують поширення їхніх Type-2 і Type-3 через DCI, але експортують їхні підмережі як Type-5 у L3VNI `50100`.'
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'У мульти-AS топологіях EuroForge (`AS 65100` в Alpha, `AS 65200` у Beta) авто-RT (`route-target both auto`) генерують `65100:10110` проти `65200:10110`, що викликає тихі відмови імпорту, доки не налаштовано явні єдині RT (`65000:10110` / `65000:50100`) або узгоджений `rewrite-evpn-rt-asn`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Тестуйте зміни політик RT/ASN на канарейковому VRF (`TENANT-OT-WMS` L3VNI `50200`) перед `TENANT-ERP`, зберігайте знімок `checkpoint pre-rt-policy` на всіх BGW і миттєво повертайтеся командою `rollback running-config checkpoint pre-rt-policy`.'
        },
        { term: 'Передумова та ризик', title: 'Передумова та ризик', detail: 'Передумова та ризик: перевірте `send-community extended` та узгоджені RT для L2VNI/L3VNI на ISN Route Server перед оголошенням міжмайданчикових маршрутів Type-2/3/5.' }
      ],
      cliTitles: [
        'Перевірка атрибутів реоригінації Type-2, Type-3 і Type-5 на ALPHA-BGW-01 (Simulated evidence)',
        'Явне узгодження Multi-Site RT та налаштування розтягнутих і локальних L2VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 2 10.10.110.51` показує `Next Hop: 10.200.100.1` і `RT: 65000:10110` на `ALPHA-BGW-01`, `route-type 3` містить віддалені PIP `10.200.10.21/22`, а `10.20.211.0/24` присутній виключно як Type-5 у L3VNI `50100`.',
      comparisonTable: {
        title: 'Поведінка поширення типів маршрутів EVPN через Multi-Site BGW',
        headers: ['Тип маршруту EVPN', 'Обсяг через DCI', 'Next-Hop BGW у DCI', 'Основне застосування в EuroForge'],
        rows: [
          ['Type-2 (MAC / MAC-IP)', 'Лише розтягнуті L2VNI (`10110`)', 'Anycast VIP майданчика (`10.100.100.1`)', 'L2 stretch, ARP suppression, vMotion між майданчиками'],
          ['Type-3 (IMET)', 'Лише розтягнуті L2VNI (на кожен BGW)', 'Унікальний PIP BGW (`10.100.10.11/12`)', 'Міжмайданчиковий BUM Ingress Replication і DF split-horizon'],
          ['Type-5 (IP Prefix)', 'Усі спільні L3VNI тенантів (`50100`, `50200`)', 'Anycast VIP майданчика (`10.100.100.1`)', 'Маршрутизовані підмережі (`10.10.111.0/24` <-> `10.20.211.0/24`) і WAN'],
          ['Type-1 / Type-4 (ES)', 'Лише всередині майданчика (без витоку в DCI)', 'Не передається через DCI', 'Локальний vPC / EVPN-MH split-horizon у DC-ALPHA або DC-BETA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалені Type-2 і Type-5 із DC-BETA видно в `show bgp l2vpn evpn` на ALPHA-BGW-01, але вони відкинуті або відсутні в VRF RIB',
          causes: [
            '`DC-ALPHA` використовує ASN `65100`, а `DC-BETA` — `65200` із `route-target both auto`, створюючи несумісні RT (`65100:50100` vs `65200:50100`).',
            '`rewrite-evpn-rt-asn` увімкнено лише з одного боку або пропущено на DCI eBGP-сусіді.'
          ],
          resolution: [
            'Стандартизуйте явні спільні Route Targets (`65000:50100` для `TENANT-ERP`, `65000:10110` для `10110`) у `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`.',
            'Підтвердьте прийняття через `show bgp l2vpn evpn vrf TENANT-ERP` та `show ip route vrf TENANT-ERP`.'
          ]
        },
        {
          symptom: 'Хост `10.10.110.51` доступний з `DC-ALPHA`, але міжмайданчиковий broadcast/ARP у VLAN 110 губиться',
          causes: [
            '`member vni 10110` на `ALPHA-BGW-01/02` не має `multisite ingress-replication`, тому Type-3 IMET тунелі через DCI не будуються.',
            'Андерлей DCI блокує UDP 4789 або не маршрутизує PIP `10.200.10.21/22` (анонсовано лише VIP `10.200.100.1`).'
          ],
          resolution: [
            'Перевірте наявність `multisite ingress-replication` у `interface nve1 -> member vni 10110` на кожному BGW.',
            'Перевірте `show nve peers` на `ALPHA-BGW-01` для `10.200.10.21/22` та анонсування в андерлеї DCI як VIP `/32`, так і PIP `/32`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Multi-Site BGW анонсують Type-2 і Type-5 зі своїм Anycast VIP (`10.100.100.1`), а Type-3 IMET — зі своїм індивідуальним PIP (`10.100.10.11`)?',
          a: 'B1-B2: Unicast використовує спільний VIP для балансування між обома BGW, а мультикаст/BUM потребує унікальних PIP, щоб уникнути петель. Деталі Senior: Anycast VIP забезпечує active-active ECMP для unicast між `ALPHA-BGW-01` і `ALPHA-BGW-02`. Type-3 IMET формує списки head-end Ingress Replication для BUM; якби обидва BGW ділили один IP для IMET, віддалені BGW не змогли б розрізняти split-horizon джерела чи запобігати дублюванню BUM. Уточнення: Що має анонсувати андерлей DCI? І спільний VIP `/32`, і унікальний PIP `/32` кожного BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається з EVPN Router MAC Extended Community, коли `ALPHA-BGW-01` реоригінує маршрут Type-5 від `ALPHA-LEAF-101`?',
          a: 'B1-B2: BGW замінює Router MAC комутатора Leaf на власний BGW Router MAC перед відправленням у DCI. Деталі Senior: На `ALPHA-LEAF-101` маршрут Type-5 несе системний RMAC Leaf. Оскільки `BETA-BGW-01` пересилає пакети лише до `ALPHA-BGW`, `ALPHA-BGW` перезаписує RMAC на свій спільний Virtual RMAC (`0200.6464.0001`). Таким чином `BETA-LEAF-201` використовує `BETA-BGW` RMAC у Сегменті 1, `BETA-BGW` — `ALPHA-BGW` RMAC у Сегменті 2, а `ALPHA-BGW` — `ALPHA-LEAF-101` RMAC у Сегменті 3. Уточнення: Що буде при невідповідності Virtual RMAC між двома BGW одного майданчика? Асиметричне програмування апаратного FIB спричинить дроп внутрішнього DMAC на другому BGW.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому DCI eBGP Route Server (`DCI-CARRIER-A`) мусить зберігати `next-hop-unchanged` і `retain route-target all` для L2VPN EVPN?',
          a: 'B1-B2: Route server обслуговує лише control plane і не термінує VXLAN-тунелі, тому не повинен ставати на шляху трафіку. Деталі Senior: Якщо `DCI-CARRIER-A` застосує `next-hop-self`, `BETA-BGW-01` спробує інкапсулювати VXLAN UDP 4789 на IP route server замість `10.100.100.1`. А без `retain route-target all` route server без локальних VRF/VNI відкине всі вхідні EVPN-маршрути. Уточнення: Що робить eBGP за замовчуванням без `next-hop-unchanged`? Змінює Next-Hop на власну адресу сесії.',
          difficulty: 'Senior'
        },
        {
          q: 'Припустімо, EuroForge має `AS 65100` у DC-ALPHA та `AS 65200` у DC-BETA з `route-target both auto` для `TENANT-ERP`. Чому `rewrite-evpn-rt-asn` дає збій за наявності проміжного `DCI-CARRIER-A` (`AS 65001`)?',
          a: 'B1-B2: Авто-RT кодує початковий ASN майданчика, і проміжний ASN провайдера ламає просту заміну сусіднього ASN. Деталі Senior: `rewrite-evpn-rt-asn` замінює лише ASN безпосереднього сусіда (`65001`) на локальний (`65100`), що не переписує RT із міткою `65200`, який прийшов через два хопи AS, якщо провайдер чи попередні вузли не привели його до спільного формату. Явні незалежні від AS Route Targets (`65000:<VNI>`) повністю знімають залежність від AS-Path для 3+ майданчиків (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`). Уточнення: Як NDFC автоматизує це? Шаблони NDFC VXLAN EVPN Multi-Site централізовано розгортають узгоджені явні RT або правила перезапису.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит реоригінації Type-2, Type-3 і Type-5 між автономними системами',
        objectives: [
          'Порівняти значення Next-Hop і Router-MAC маршрутів Type-2 до та після реоригінації на BGW',
          'Переконатися, що нерозтягнутий VLAN 111 генерує префікси Type-5 без витоку Type-2/Type-3 у DCI'
        ],
        steps: [
          'На `ALPHA-LEAF-101` зберіть `show bgp l2vpn evpn route-type 2` для ВМ `10.10.110.21` та `route-type 5 10.10.111.0/24`.',
          'На `DCI-CARRIER-A` (або `ALPHA-BGW-01 advertised-routes`) перевірте реоригіновані NLRI: Next-Hop `10.100.100.1`, перезаписаний RMAC і відсутність Type-2/3 для L2VNI `10111`.',
          'На `BETA-LEAF-201` підтвердьте, що `10.10.110.21` вказує на `10.200.100.1` (BETA-BGW VIP), а не на `10.100.2.101`.'
        ]
      }
    },
    {
      title: 'Międzyośrodkowa propagacja EVPN Type-2 MAC/IP, Type-3 IMET i Type-5 IP Prefix między domenami',
      designBrief:
        'Prześledź, jak węzły Border Gateway reoryginują trasy EVPN Type-2, 3 oraz 5 pomiędzy Site-100, Site-200 i Site-300, przepisując Next-Hop, RD, Router-MAC i rozszerzone wspólnoty enkapsulacji przy zachowaniu Route Targets najemcy.',
      overview:
        'W fabryce wieloośrodkowej BGW **nie** pełnią roli przezroczystych reflektorów BGP — działają jako **reoryginatory tras EVPN** na granicy AS/domen (`AS 65100` <-> `AS 65001/65002` <-> `AS 65200`). Gdy `ALPHA-LEAF-101` rozgłasza EVPN Type-2 dla VM `10.10.110.21` lub Type-5 dla lokalnego VLAN 111 (`10.10.111.0/24`), `ALPHA-BGW-01/02` importują trasę lokalnie, generują nowy NLRI EVPN z własnym RD, zmieniają BGP Next-Hop na `10.100.100.1` (lub PIP dla Type-3), aktualizują **Router MAC Extended Community** na Virtual RMAC BGW i eksportują trasę przez DCI eBGP.',
      keyConcepts: [
        {
          term: 'Reoryginacja tras hostowych Type-2 MAC/IP (rozciągnięty L2VNI 10110)',
          detail: 'Trasy Type-2 przechodzą przez DCI **wyłącznie** dla rozciągniętych L2VNI (`multisite ingress-replication` w `member vni 10110`). `ALPHA-BGW-01` importuje Type-2 z Leaf (`NH 10.100.2.101`) i reoryginuje nowy Type-2 (`NH 10.100.100.1`, Virtual RMAC BGW, ESI=0) do `BETA-BGW-01/02`, zachowując numer sekwencyjny MAC Mobility dla vMotion.'
        },
        {
          term: 'Izolacja tras Type-3 IMET (adresacja PIP per ośrodek)',
          detail: 'Trasy EVPN Type-3 IMET nigdy nie przekazują źródłowego IP Leaf przez DCI. Każdy BGW generuje Type-3 ze swoim **PIP** (`10.100.10.11` i `10.100.10.12`) na potrzeby Ingress Replication po DCI, podczas gdy lokalne Type-3 pozostają przypisane do lokalnych Leaf lub grup multicast.'
        },
        {
          term: 'Propagacja prefiksów Type-5 IP Prefix (L3VNI 50100 / 50200)',
          detail: 'Trasy Type-5 przenoszą prefiksy podsieci (`10.10.111.0/24`, `10.20.211.0/24` lub agregaty WAN) w ramach L3VNI najemcy (`50100`). Umożliwia to komunikację nierozciągniętych podsieci (`VLAN 111` w Alpha, `VLAN 211` w Beta) bez rozciągania domen rozgłoszeniowych L2 i tablic ARP.'
        },
        {
          term: 'DCI eBGP Route-Server `rewrite-evpn-rt-asn` i niezmienny Next-Hop',
          detail: 'Gdy `DCI-CARRIER-A/B` pełnią rolę serwerów tras eBGP (`AS 65001/65002`), muszą mieć `retain route-target all` i **nie mogą** ustawiać `next-hop-self` na sesjach L2VPN EVPN, aby VIP `10.100.100.1` oraz RMAC pozostały nienaruszone między BGW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz przepisywania atrybutów podczas reoryginacji na BGW',
          detail:
            'Atrybuty trasy zmieniane lub zachowywane wzdłuż `DC-ALPHA` -> `DCI` -> `DC-BETA`:\n```\nAttribute               Leaf Originated         ALPHA-BGW Re-Originated     BETA-BGW Re-Originated\n---------------------   ---------------------   -------------------------   -------------------------\nRoute Distinguisher     10.100.2.101:32877      10.100.10.11:32877          10.200.10.21:32877\nBGP Next-Hop (T2/T5)    10.100.2.101 (Leaf)     10.100.100.1 (Alpha VIP)    10.200.100.1 (Beta VIP)\nBGP Next-Hop (T3 IMET)  10.100.2.101 (Leaf)     10.100.10.11 (Alpha PIP)    10.200.10.21 (Beta PIP)\nRouter MAC (RMAC)       ALPHA-LEAF-101 RMAC     ALPHA-BGW Virtual RMAC      BETA-BGW Virtual RMAC\nMAC Mobility Seq        Seq N (from Leaf)       Preserved (Seq N)           Preserved (Seq N)\nRoute Target (RT)       65100:10110 / 50100     Rewritten if asymmetric ASN Mapped to 65200:* on import\n```'
        },
        {
          title: 'Filtrowanie nierozciągniętych L2VNI na granicy BGW',
          detail:
            'Lokalny VLAN `111` (L2VNI `10111`) w `DC-ALPHA` i VLAN `211` (L2VNI `10211`) w `DC-BETA` pomijają `multisite ingress-replication` w konfiguracji `member vni` na BGW. Dzięki temu BGW blokują propagację Type-2 i Type-3 przez DCI, eksportując wyłącznie ich podsieci jako Type-5 w L3VNI `50100`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'W wdrożeniach wielo-AS EuroForge (`AS 65100` w Alpha, `AS 65200` w Beta) automatyczne Route Targety (`route-target both auto`) generują `65100:10110` vs `65200:10110`, powodując ciche odrzucanie importu, dopóki nie zostaną skonfigurowane jawne wspólne RT (`65000:10110` / `65000:50100`) lub spójne `rewrite-evpn-rt-asn`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Testuj zmiany polityk RT/ASN na testowym VRF (`TENANT-OT-WMS` L3VNI `50200`) przed dotknięciem `TENANT-ERP`, zachowaj migawkę `checkpoint pre-rt-policy` na wszystkich BGW i wycofaj błędne zmiany przez `rollback running-config checkpoint pre-rt-policy`.'
        },
        { term: 'Warunek wstępny i ryzyko', title: 'Warunek wstępny i ryzyko', detail: 'Warunek wstępny i ryzyko: potwierdź `send-community extended` oraz spójne RT dla L2VNI/L3VNI na ISN Route Server przed rozgłoszeniem tras Type-2/3/5 między lokalizacjami.' }
      ],
      cliTitles: [
        'Weryfikacja atrybutów reoryginacji Type-2, Type-3 i Type-5 na ALPHA-BGW-01 (Simulated evidence)',
        'Jawne wyrównanie Multi-Site RT oraz konfiguracja rozciągniętych i lokalnych L2VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 2 10.10.110.51` pokazuje `Next Hop: 10.200.100.1` i `RT: 65000:10110` na `ALPHA-BGW-01`, `route-type 3` wyświetla zdalne PIP `10.200.10.21/22`, a `10.20.211.0/24` występuje wyłącznie jako Type-5 w L3VNI `50100`.',
      comparisonTable: {
        title: 'Zachowanie propagacji typów tras EVPN przez Multi-Site BGW',
        headers: ['Typ trasy EVPN', 'Zasięg przez DCI', 'Next-Hop BGW do DCI', 'Główne zastosowanie w EuroForge'],
        rows: [
          ['Type-2 (MAC / MAC-IP)', 'Tylko rozciągnięte L2VNI (`10110`)', 'Anycast VIP ośrodka (`10.100.100.1`)', 'L2 stretch, ARP suppression, vMotion między ośrodkami'],
          ['Type-3 (IMET)', 'Tylko rozciągnięte L2VNI (per BGW)', 'Indywidualny PIP BGW (`10.100.10.11/12`)', 'Międzyośrodkowa replikacja BUM IR i DF split-horizon'],
          ['Type-5 (IP Prefix)', 'Wszystkie wspólne L3VNI (`50100`, `50200`)', 'Anycast VIP ośrodka (`10.100.100.1`)', 'Podsieci trasowane (`10.10.111.0/24` <-> `10.20.211.0/24`) i WAN'],
          ['Type-1 / Type-4 (ES)', 'Wyłącznie lokalnie w ośrodku (bez DCI)', 'Niepropagowane przez DCI', 'Lokalny split-horizon vPC / EVPN-MH w DC-ALPHA lub DC-BETA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalne trasy Type-2 i Type-5 z DC-BETA są widoczne w `show bgp l2vpn evpn` na ALPHA-BGW-01, ale nie trafiają do VRF RIB',
          causes: [
            '`DC-ALPHA` używa ASN `65100`, a `DC-BETA` ASN `65200` z `route-target both auto`, tworząc niezgodne RT (`65100:50100` vs `65200:50100`).',
            '`rewrite-evpn-rt-asn` skonfigurowano jednostronnie lub pominięto na sesji DCI eBGP.'
          ],
          resolution: [
            'Ustandaryzuj jawne Route Targety (`65000:50100` dla `TENANT-ERP`, `65000:10110` dla `10110`) w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`.',
            'Zweryfikuj import przez `show bgp l2vpn evpn vrf TENANT-ERP` i `show ip route vrf TENANT-ERP`.'
          ]
        },
        {
          symptom: 'Host `10.10.110.51` odpowiada z `DC-ALPHA`, lecz ruch broadcast/ARP między ośrodkami w VLAN 110 ginie',
          causes: [
            'W `member vni 10110` na `ALPHA-BGW-01/02` brakuje `multisite ingress-replication`, blokując tworzenie tuneli Type-3 IMET po DCI.',
            'Underlay DCI blokuje UDP 4789 lub nie trasuje adresów PIP `10.200.10.21/22` (ogłoszono tylko VIP `10.200.100.1`).'
          ],
          resolution: [
            'Sprawdź obecność `multisite ingress-replication` pod `interface nve1 -> member vni 10110` na każdym BGW.',
            'Zweryfikuj `show nve peers` na `ALPHA-BGW-01` dla `10.200.10.21/22` oraz ogłaszanie zarówno VIP `/32`, jak i PIP `/32` w underlay DCI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Multi-Site BGW ogłaszają trasy Type-2 i Type-5 ze swoim Anycast VIP (`10.100.100.1`), natomiast Type-3 IMET z unikalnym PIP (`10.100.10.11`)?',
          a: 'B1-B2: Ruch unicast wykorzystuje wspólny VIP do równoważenia obciążenia na obu BGW, a multicast BUM wymaga unikalnych PIP, aby uniknąć pętli. Szczegóły Senior: Anycast VIP umożliwia aktywne ECMP dla unicast na `ALPHA-BGW-01` i `ALPHA-BGW-02`. Type-3 IMET buduje listy replikacji Ingress Replication dla BUM; gdyby oba BGW dzieliły ten sam IP dla IMET, zdalne BGW nie rozróżniałyby źródeł split-horizon ani nie zapobiegały duplikatom BUM. Uzupełnienie: Co musi ogłaszać underlay DCI? Zarówno wspólny VIP `/32`, jak i indywidualne PIP `/32` każdego BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się z rozszerzoną wspólnotą EVPN Router MAC, gdy `ALPHA-BGW-01` reoryginuje trasę Type-5 od `ALPHA-LEAF-101`?',
          a: 'B1-B2: BGW zastępuje Router MAC przełącznika Leaf swoim własnym BGW Router MAC przed wysłaniem trasy przez DCI. Szczegóły Senior: Na `ALPHA-LEAF-101` trasa Type-5 niesie systemowy RMAC Leaf. Ponieważ `BETA-BGW-01` przekazuje pakiety wyłącznie do `ALPHA-BGW`, `ALPHA-BGW` nadpisuje RMAC swoim wspólnym Virtual RMAC (`0200.6464.0001`). Dzięki temu `BETA-LEAF-201` adresuje `BETA-BGW` RMAC w Segmencie 1, `BETA-BGW` używa `ALPHA-BGW` RMAC w Segmencie 2, a `ALPHA-BGW` wpisuje `ALPHA-LEAF-101` RMAC w Segmencie 3. Uzupełnienie: Co się stanie przy niezgodności Virtual RMAC między dwoma BGW w jednym ośrodku? Asymetryczne programowanie tablic FIB spowoduje odrzucenie wewnętrznego DMAC na drugim BGW.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego DCI eBGP Route Server (`DCI-CARRIER-A`) musi zachowywać `next-hop-unchanged` oraz `retain route-target all` dla L2VPN EVPN?',
          a: 'B1-B2: Route server obsługuje wyłącznie control plane i nie kończy tuneli VXLAN, więc nie może stawać na ścieżce danych. Szczegóły Senior: Jeśli `DCI-CARRIER-A` użyje `next-hop-self`, `BETA-BGW-01` spróbuje enkapsulować pakiety VXLAN UDP 4789 na adres IP serwera tras zamiast `10.100.100.1`. Bez `retain route-target all` serwer tras bez lokalnych VRF/VNI odrzuci wszystkie przychodzące trasy EVPN. Uzupełnienie: Jak domyślnie zachowuje się eBGP bez `next-hop-unchanged`? Nadpisuje Next-Hop swoim adresem sesji.',
          difficulty: 'Senior'
        },
        {
          q: 'Załóżmy, że EuroForge używa `AS 65100` w DC-ALPHA i `AS 65200` w DC-BETA z `route-target both auto` dla `TENANT-ERP`. Dlaczego `rewrite-evpn-rt-asn` zawodzi przy pośrednim `DCI-CARRIER-A` (`AS 65001`)?',
          a: 'B1-B2: Automatyczny RT zapisuje ASN ośrodka źródłowego, a pośredni ASN operatora psuje proste przepisywanie sąsiedniego ASN. Szczegóły Senior: `rewrite-evpn-rt-asn` zamienia jedynie ASN bezpośredniego sąsiada (`65001`) na lokalny (`65100`), co nie przepisuje RT z tagiem `65200` oddalonego o dwa skoki AS, o ile nie zostało wcześniej ujednolicone. Jawne, niezależne od AS Route Targety (`65000:<VNI>`) całkowicie eliminują zależność od AS-Path przy 3+ ośrodkach (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`). Uzupełnienie: Jak NDFC może to zautomatyzować? Szablony NDFC VXLAN EVPN Multi-Site spójnie wdrażają jawne RT lub jednolite polityki na wszystkich ośrodkach.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt reoryginacji Type-2, Type-3 i Type-5 między systemami autonomicznymi',
        objectives: [
          'Porównać wartości Next-Hop i Router-MAC tras Type-2 przed i po reoryginacji na BGW',
          'Potwierdzić, że nierozciągnięty VLAN 111 generuje prefiksy Type-5 bez wycieku Type-2/Type-3 do DCI'
        ],
        steps: [
          'Na `ALPHA-LEAF-101` zbierz `show bgp l2vpn evpn route-type 2` dla VM `10.10.110.21` oraz `route-type 5 10.10.111.0/24`.',
          'Na `DCI-CARRIER-A` (lub `ALPHA-BGW-01 advertised-routes`) zweryfikuj zreoryginowane NLRI: Next-Hop `10.100.100.1`, przepisany RMAC i brak Type-2/3 dla L2VNI `10111`.',
          'Na `BETA-LEAF-201` sprawdź, że `10.10.110.21` wskazuje na `10.200.100.1` (BETA-BGW VIP), a nigdy na `10.100.2.101`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. ms5d2c-fwd-stretched-l2-vs-l3vni
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-stretched-l2-vs-l3vni',
    {
      title: 'Бріджинг розтягнутого L2VNI проти симетричної маршрутизації L3VNI та меж інкапсуляції',
      designBrief:
        'Порівняйте L2-бріджинг через розтягнутий VNI (`VLAN 110 / L2VNI 10110`) із симетричною маршрутизацією IRB L3VNI (`L3VNI 50100`) між DC-ALPHA і DC-BETA, фіксуючи точні зміни VNI, перезаписи внутрішніх MAC та роботу Anycast Gateway.',
      overview:
        'Вибір між розтягуванням L2VNI через майданчики та завершенням L2 у кожному ЦОД із маршрутизацією через L3VNI визначає радіус відмови, навантаження BUM і ризик субоптимального трафіку. У EuroForge **VLAN 110 (L2VNI 10110)** розтягнуто між `DC-ALPHA` і `DC-BETA` для active-active кластерів (`10.10.110.0/24`), тоді як **VLAN 111 (`10.10.111.0/24`)** і **VLAN 211 (`10.20.211.0/24`)** локальні й сполучаються лише через **Symmetric IRB** у `TENANT-ERP` **L3VNI 50100**.',
      keyConcepts: [
        {
          term: 'Бріджинг розтягнутого L2VNI (одна підмережа між майданчиками)',
          detail: 'Для `10.10.110.21` (`DC-ALPHA`) -> `10.10.110.51` (`DC-BETA`) `ALPHA-LEAF-101` виконує бріджинг у `L2VNI 10110` до `10.100.100.1`. Усі три тунелі (`Leaf -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF`) несуть **L2VNI 10110**, внутрішній IP TTL не змінюється, а внутрішні SMAC/DMAC належать хостам.'
        },
        {
          term: 'Symmetric IRB через L3VNI (різні підмережі між майданчиками)',
          detail: 'Для `10.10.110.21` (`VLAN 110`) -> `10.20.211.51` (`VLAN 211` у `DC-BETA`) `ALPHA-LEAF-101` термінує `VLAN 110` на **Distributed Anycast Gateway (`10.10.110.1`)**, зменшує IP TTL на 1 і маршрутизує у **L3VNI 50100**. Усі три сегменти VXLAN несуть `L3VNI 50100` із перезаписом внутрішнього DMAC на RMAC кожного наступного VTEP.'
        },
        {
          term: 'Незалежність Distributed Anycast Gateway та ізоляція ARP',
          detail: 'І `ALPHA-LEAF-101..104`, і `BETA-LEAF-201..204` мають однаковий SVI `Vlan110` IP `10.10.110.1/24` і `fabric forwarding anycast-gateway-mac 2020.0000.00aa`. Завдяки локальній обробці ARP та блокуванню витоку MAC шлюзу через DCI хости завжди маршрутизуються через свій локальний Leaf без тромбонінгу.'
        },
        {
          term: 'Локальна маршрутизація на вході без тромбонінгу через DCI',
          detail: 'У розтягнутій підмережі `10.10.110.0/24` трафік до іншої підмережі `10.20.211.51` маршрутизується локально на `ALPHA-LEAF-101` (`VLAN 110 -> L3VNI 50100`) без перетину L2-мережі до `DC-BETA`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Межі заголовків для L2VNI 10110 проти L3VNI 50100 Symmetric Routing',
          detail:
            'Порівняння внутрішніх та зовнішніх заголовків:\n```\nMode A: Stretched L2VNI Bridging (10.10.110.21 -> 10.10.110.51)\n  VNI across all 3 tunnels : 10110 (L2VNI)\n  Inner SMAC / DMAC        : Host-A MAC / Host-B MAC (unchanged across BGWs)\n  IP TTL Decrement         : 0 (pure L2 bridge across DCI)\n\nMode B: Symmetric IRB L3VNI Routing (10.10.110.21 -> 10.20.211.51)\n  VNI across all 3 tunnels : 50100 (L3VNI)\n  Seg 1 Inner SMAC / DMAC  : ALPHA-LEAF-101 RMAC / ALPHA-BGW Virtual RMAC\n  Seg 2 Inner SMAC / DMAC  : ALPHA-BGW Virtual RMAC / BETA-BGW Virtual RMAC\n  Seg 3 Inner SMAC / DMAC  : BETA-BGW Virtual RMAC / BETA-LEAF-201 RMAC\n  IP TTL Decrement         : -1 at ALPHA-LEAF-101 (and -1 at each L3 hop if routed further)\n```'
        },
        {
          title: 'Перевага дизайну з локальними L2VNI (VLAN 111 / 211)',
          detail:
            'Коли застосунку не потрібна жива L2-мобільність між ЦОД, збереження `VLAN 111` лише в `DC-ALPHA` та `VLAN 211` лише в `DC-BETA` зменшує таблиці Type-2 MAC/IP на всіх Leaf, утримує Type-3 IMET BUM суворо всередині майданчиків і маршрутизує весь міжмайданчиковий трафік через `L3VNI 50100`.'
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Ніколи не розтягуйте VLAN (`110`) між майданчиками без ідентичного `fabric forwarding anycast-gateway-mac`, однакового IP/маски SVI (`10.10.110.1/24`) та `suppress-arp` на кожному Leaf. Розбіжність MAC-адреси Anycast Gateway викликає тихі відмови ARP/ND після міграції ВМ.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Щоб зняти розтягування проблемного L2VNI (`10110`) без зупинки L3-маршрутизації, видаліть `multisite ingress-replication` із `member vni 10110` на `ALPHA-BGW-01/02` і `BETA-BGW-01/02` (або відкотіть через `checkpoint pre-l2-stretch`), зберігаючи `L3VNI 50100`.'
        }
      ],
      cliTitles: [
        'Перевірка розтягнутого L2VNI 10110 та симетричного L3VNI 50100 на ALPHA-LEAF-101 (Simulated evidence)',
        'Налаштування Anycast Gateway та Symmetric IRB на Leaf для TENANT-ERP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.20.211.51 vrf TENANT-ERP` на `ALPHA-LEAF-101` показує `segid: 50100 tunnelid: 0x0a646401` (`10.100.100.1`) із `RMAC` від `ALPHA-BGW`, а `show l2route evpn mac all vni 10110` привʼязує віддалений `10.10.110.51` MAC до `10.100.100.1`.',
      comparisonTable: {
        title: 'Бріджинг розтягнутого L2VNI проти симетричної маршрутизації L3VNI',
        headers: ['Інженерний критерій', 'Розтягнутий L2VNI (VLAN 110 / VNI 10110)', 'Симетричний L3VNI (VRF TENANT-ERP / VNI 50100)'],
        rows: [
          ['Топологія IP-підмереж', 'Одна підмережа на два майданчики (`10.10.110.0/24`)', 'Окремі підмережі на майданчик (`10.10.111.0/24` vs `10.20.211.0/24`)'],
          ['VNI в заголовку VXLAN', 'L2VNI (`10110`)', 'L3VNI (`50100`)'],
          ['Операція пошуку на BGW', 'Пошук MAC у таблиці VNI `10110`', 'Пошук L3 VRF FIB у `TENANT-ERP` + перезапис RMAC'],
          ['Вплив BUM / Broadcast', 'Перетинає DCI через Type-3 IMET (помʼякшується ARP suppression)', 'Нуль L2 BUM через DCI'],
          ['Рекомендований стандарт', 'Лише виняток (спадкові L2-кластери / live vMotion)', 'Бажаний стандарт для надійного поділу майданчиків']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хости в розтягнутому VLAN 110 (`DC-ALPHA`) пінгують локальний Anycast Gateway `10.10.110.1`, але трафік до `10.20.211.51` (`DC-BETA`) губиться на `ALPHA-BGW-01`',
          causes: [
            'Транзитний SVI для L3VNI `50100` (`interface vlan501`) не має `ip forward` або на `ALPHA-BGW-01` відсутній `member vni 50100 associate-vrf`.',
            'Розбіжність ID L3VNI `50100` між `DC-ALPHA` та `DC-BETA` без явного відображення асиметричних VNI.'
          ],
          resolution: [
            'Переконайтеся, що `show nve vni 50100 detail` показує `State: Up`, `Mode: L3` і `VRF: TENANT-ERP` на всіх Leaf та BGW.',
            'Перевірте наявність `vrf member TENANT-ERP`, `ip forward` та `no shutdown` на `interface vlan501`.'
          ]
        },
        {
          symptom: 'Хост у VLAN 110 `DC-ALPHA` отримує старий MAC шлюзу `10.10.110.1` і втрачає звʼязок після міграції з `DC-BETA`',
          causes: [
            'На `BETA-LEAF` і `ALPHA-LEAF` було задано різні адреси `fabric forwarding anycast-gateway-mac`.',
            'ОС хоста закешувала попередній MAC шлюзу, тоді як локальний Leaf очікує `2020.0000.00aa`.'
          ],
          resolution: [
            'Перевірте `show running-config | include anycast-gateway-mac` на всіх Leaf у `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`, вирівнявши до `2020.0000.00aa`.',
            'Очистьте кеш ARP на хості або надішліть gratuitous ARP після завершення міграції ВМ.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco EVPN використовує Symmetric IRB (`L3VNI 50100`) замість Asymmetric IRB у мультисайтових фабриках?',
          a: 'B1-B2: Symmetric IRB дозволяє тримати на Leaf лише локально підключені VLAN/L2VNI, а решту маршрутизувати через єдиний спільний VRF L3VNI. Деталі Senior: В Asymmetric IRB вхідний Leaf мусить мати всі цільові L2VNI локально, змушуючи кожен Leaf у `DC-ALPHA` та `DC-BETA` нести всі VLAN і MAC. Symmetric IRB маршрутизує з вхідного L2VNI у `L3VNI 50100` на вході та назад у цільовий L2VNI на виході, масштабуючи таблиці незалежно. Уточнення: Що робить `ALPHA-BGW-01` із пакетом у `L3VNI 50100`? Виконує пошук у VRF `TENANT-ERP` і залишає пакет у `L3VNI 50100` через DCI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чи зменшує пакет від `10.10.110.21` (`DC-ALPHA`) до `10.10.110.51` (`DC-BETA`) свій внутрішній IP TTL на `ALPHA-BGW-01` чи `BETA-BGW-01`?',
          a: 'B1-B2: Ні, оскільки обидва хости в розтягнутому VLAN 110, BGW виконують L2-бріджинг усередині L2VNI 10110. Деталі Senior: Декрементується лише TTL зовнішнього IP-заголовка VXLAN на спайнах і маршрутизаторах DCI. Внутрішній IP-заголовок залишається незмінним, бо всі чотири VTEP шукають виключно внутрішній DMAC у `L2VNI 10110`. Уточнення: Коли внутрішній TTL зменшується? При переході до іншої підмережі, наприклад `10.20.211.51`, через Anycast Gateway у `L3VNI 50100`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `ALPHA-LEAF-101` уникає пересилання трафіку від `10.10.110.21` до `10.20.211.51` у `DC-BETA` перед маршрутизацією?',
          a: 'B1-B2: Кожен Leaf локально тримає Distributed Anycast Gateway для VLAN 110, тому маршрутизація відбувається одразу на вході. Деталі Senior: `ALPHA-LEAF-101` володіє `10.10.110.1/24` із `fabric forwarding mode anycast-gateway`. Отримавши кадр до шлюзу для `10.20.211.51`, він перехоплює його локально, шукає маршрут у `TENANT-ERP` (`L3VNI 50100`) і інкапсулює одразу на `10.100.100.1` без L2-тромбонінгу. Уточнення: Що станеться, якщо на Leaf видалити `interface vlan110`, лишивши VLAN 110 на серверному транку? Сервер втратить локальний шлюз.',
          difficulty: 'Senior'
        },
        {
          q: 'У EuroForge інженер забув увімкнути `suppress-arp` на розтягнутому `L2VNI 10110` між `DC-ALPHA` та `DC-BETA`. Який вплив це має у штатному режимі та при деградації DCI?',
          a: 'B1-B2: Запити ARP флудять через DCI замість локальної відповіді від Leaf. Деталі Senior: Без `suppress-arp` кожен ARP Request у `DC-ALPHA` іде через `ALPHA-BGW -> DCI -> BETA-BGW -> усі Leaf DC-BETA` за Type-3 IMET, витрачаючи смугу DCI. Під час деградації DCI хости не можуть розвʼязати ARP, навіть маючи EVPN Type-2 записи в локальному L2RIB, тоді як `suppress-arp` відповідає локально з кешу. Уточнення: Які передумови потрібні для `suppress-arp` на NX-OS? Виділений регіон TCAM `arp-ether` та записи Type-2 MAC+IP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння заголовків VNI та внутрішніх MAC для L2VNI 10110 і L3VNI 50100',
        objectives: [
          'Спостерігати збереження L2VNI `10110` через BGW для міжмайданчикового L2-трафіку',
          'Простежити ланцюжок RMAC у L3VNI `50100` через `ALPHA-LEAF-101 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`'
        ],
        steps: [
          'Простежте ping від `10.10.110.21` (`DC-ALPHA`) до `10.10.110.51` (`DC-BETA`) і перевірте поля RMAC і VNI у `show bgp l2vpn evpn` на обох BGW.',
          'Простежте ping від `10.10.110.21` (`VLAN 110`) до `10.20.211.51` (`VLAN 211`) і зафіксуйте `tunnelid` та RMAC у `show ip route vrf TENANT-ERP` на кожному хопі.',
          'Порівняйте TTL отриманих ICMP-пакетів на `10.20.211.51` та `10.10.110.51` для підтвердження декременту L3 проти прозорості L2.'
        ]
      }
    },
    {
      title: 'Bridging rozciągniętego L2VNI vs symetryczny routing L3VNI i granice enkapsulacji',
      designBrief:
        'Porównaj bridging L2 przez rozciągnięty VNI (`VLAN 110 / L2VNI 10110`) z symetrycznym routingiem IRB L3VNI (`L3VNI 50100`) między DC-ALPHA i DC-BETA, wskazując dokładne zmiany VNI, przepisywanie wewnętrznych MAC oraz działanie Anycast Gateway.',
      overview:
        'Wybór między rozciąganiem L2VNI między ośrodkami a zakończeniem L2 wewnątrz każdego DC z routingiem po L3VNI decyduje o promieniu awarii, narzucie BUM i ryzyku suboptymalnych tras. W EuroForge **VLAN 110 (L2VNI 10110)** jest rozciągnięty między `DC-ALPHA` i `DC-BETA` dla klastrów active-active (`10.10.110.0/24`), natomiast **VLAN 111 (`10.10.111.0/24`)** oraz **VLAN 211 (`10.20.211.0/24`)** są lokalne i łączą się wyłącznie poprzez **Symmetric IRB** w `TENANT-ERP` **L3VNI 50100**.',
      keyConcepts: [
        {
          term: 'Bridging rozciągniętego L2VNI (ta sama podsieć między ośrodkami)',
          detail: 'Dla ruchu `10.10.110.21` (`DC-ALPHA`) -> `10.10.110.51` (`DC-BETA`) `ALPHA-LEAF-101` wykonuje bridging w `L2VNI 10110` do `10.100.100.1`. Wszystkie trzy tunele (`Leaf -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF`) przenoszą **L2VNI 10110**, wewnętrzny IP TTL nie ulega zmianie, a wewnętrzne SMAC/DMAC należą do hostów.'
        },
        {
          term: 'Symmetric IRB po L3VNI (różne podsieci między ośrodkami)',
          detail: 'Dla ruchu `10.10.110.21` (`VLAN 110`) -> `10.20.211.51` (`VLAN 211` w `DC-BETA`) `ALPHA-LEAF-101` kończy `VLAN 110` na **Distributed Anycast Gateway (`10.10.110.1`)**, zmniejsza IP TTL o 1 i trasuje w **L3VNI 50100**. Wszystkie trzy segmenty VXLAN niosą `L3VNI 50100` z przepisywaniem wewnętrznego DMAC na RMAC każdego kolejnego VTEP.'
        },
        {
          term: 'Niezależność Distributed Anycast Gateway i izolacja ARP',
          detail: 'Zarówno `ALPHA-LEAF-101..104`, jak i `BETA-LEAF-201..204` posiadają identyczny SVI `Vlan110` IP `10.10.110.1/24` oraz `fabric forwarding anycast-gateway-mac 2020.0000.00aa`. Lokalna obsługa ARP i blokada wycieku MAC bramy przez DCI sprawiają, że hosty zawsze korzystają z lokalnego Leaf bez tromboningu.'
        },
        {
          term: 'Lokalny routing na wejściu bez tromboningu przez DCI',
          detail: 'W rozciągniętej podsieci `10.10.110.0/24` ruch do innej podsieci `10.20.211.51` jest trasowany lokalnie na `ALPHA-LEAF-101` (`VLAN 110 -> L3VNI 50100`), unikając zbędnego rozciągania L2 przez DCI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Granice nagłówków dla L2VNI 10110 vs L3VNI 50100 Symmetric Routing',
          detail:
            'Porównanie nagłówków wewnętrznych i zewnętrznych:\n```\nMode A: Stretched L2VNI Bridging (10.10.110.21 -> 10.10.110.51)\n  VNI across all 3 tunnels : 10110 (L2VNI)\n  Inner SMAC / DMAC        : Host-A MAC / Host-B MAC (unchanged across BGWs)\n  IP TTL Decrement         : 0 (pure L2 bridge across DCI)\n\nMode B: Symmetric IRB L3VNI Routing (10.10.110.21 -> 10.20.211.51)\n  VNI across all 3 tunnels : 50100 (L3VNI)\n  Seg 1 Inner SMAC / DMAC  : ALPHA-LEAF-101 RMAC / ALPHA-BGW Virtual RMAC\n  Seg 2 Inner SMAC / DMAC  : ALPHA-BGW Virtual RMAC / BETA-BGW Virtual RMAC\n  Seg 3 Inner SMAC / DMAC  : BETA-BGW Virtual RMAC / BETA-LEAF-201 RMAC\n  IP TTL Decrement         : -1 at ALPHA-LEAF-101 (and -1 at each L3 hop if routed further)\n```'
        },
        {
          title: 'Przewaga projektu z lokalnymi L2VNI (VLAN 111 / 211)',
          detail:
            'Gdy aplikacja nie wymaga mobilności L2 między ośrodkami, utrzymanie `VLAN 111` lokalnie w `DC-ALPHA` i `VLAN 211` lokalnie w `DC-BETA` zmniejsza tablice Type-2 MAC/IP na wszystkich Leaf, zamyka BUM Type-3 IMET w obrębie ośrodka i trasuje cały ruch międzyośrodkowy przez `L3VNI 50100`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie rozciągaj sieci VLAN (`110`) między ośrodkami bez identycznego `fabric forwarding anycast-gateway-mac`, zgodnego IP/maski SVI (`10.10.110.1/24`) i `suppress-arp` na każdym Leaf. Rozbieżne adresy MAC bramy Anycast wywołują ciche błędy ARP/ND po migracji VM.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Aby wycofać rozciągnięcie problemowego L2VNI (`10110`) bez przerywania routingu L3, usuń `multisite ingress-replication` spod `member vni 10110` na `ALPHA-BGW-01/02` i `BETA-BGW-01/02` (lub wycofaj przez `checkpoint pre-l2-stretch`), utrzymując aktywny `L3VNI 50100`.'
        }
      ],
      cliTitles: [
        'Weryfikacja rozciągniętego L2VNI 10110 i symetrycznego L3VNI 50100 na ALPHA-LEAF-101 (Simulated evidence)',
        'Konfiguracja Anycast Gateway oraz Symmetric IRB na Leaf dla TENANT-ERP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.20.211.51 vrf TENANT-ERP` na `ALPHA-LEAF-101` pokazuje `segid: 50100 tunnelid: 0x0a646401` (`10.100.100.1`) z `RMAC` od `ALPHA-BGW`, zaś `show l2route evpn mac all vni 10110` rozwiązuje zdalny MAC `10.10.110.51` na `10.100.100.1`.',
      comparisonTable: {
        title: 'Bridging rozciągniętego L2VNI vs symetryczny routing L3VNI',
        headers: ['Kryterium inżynierskie', 'Rozciągnięty L2VNI (VLAN 110 / VNI 10110)', 'Symetryczny L3VNI (VRF TENANT-ERP / VNI 50100)'],
        rows: [
          ['Topologia podsieci IP', 'Jedna podsieć w obu ośrodkach (`10.10.110.0/24`)', 'Odrębne podsieci na ośrodek (`10.10.111.0/24` vs `10.20.211.0/24`)'],
          ['VNI w nagłówku VXLAN', 'L2VNI (`10110`)', 'L3VNI (`50100`)'],
          ['Operacja lookup na BGW', 'Przeszukanie tablicy MAC w VNI `10110`', 'Lookup L3 VRF FIB w `TENANT-ERP` + przepisanie RMAC'],
          ['Ekspozycja na BUM / Broadcast', 'Przechodzi przez DCI via Type-3 IMET (łagodzi ARP suppression)', 'Zero ruchu L2 BUM przez DCI'],
          ['Zalecany standard', 'Tylko wyjątek (klastry L2 / live vMotion)', 'Preferowany standard dla izolacji awarii między ośrodkami']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty w rozciągniętym VLAN 110 (`DC-ALPHA`) pingują lokalny Anycast Gateway `10.10.110.1`, lecz ruch do `10.20.211.51` (`DC-BETA`) ginie na `ALPHA-BGW-01`',
          causes: [
            'Tranzytowy SVI dla L3VNI `50100` (`interface vlan501`) nie ma `ip forward` lub na `ALPHA-BGW-01` brakuje `member vni 50100 associate-vrf`.',
            'Niezgodne ID L3VNI `50100` między `DC-ALPHA` i `DC-BETA` bez jawnego mapowania asymetrycznych VNI.'
          ],
          resolution: [
            'Sprawdź, czy `show nve vni 50100 detail` raportuje `State: Up`, `Mode: L3` i `VRF: TENANT-ERP` na wszystkich Leaf i BGW.',
            'Upewnij się, że `interface vlan501` ma `vrf member TENANT-ERP`, `ip forward` oraz `no shutdown`.'
          ]
        },
        {
          symptom: 'Host w VLAN 110 `DC-ALPHA` rozwiązuje ARP dla `10.10.110.1` na stary MAC bramy i traci łączność po migracji z `DC-BETA`',
          causes: [
            'Na `BETA-LEAF` i `ALPHA-LEAF` skonfigurowano różne adresy `fabric forwarding anycast-gateway-mac`.',
            'System operacyjny hosta utrzymuje stary wpis ARP bramy, podczas gdy lokalny Leaf oczekuje `2020.0000.00aa`.'
          ],
          resolution: [
            'Zweryfikuj `show running-config | include anycast-gateway-mac` na wszystkich Leaf w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`, ujednolicając do `2020.0000.00aa`.',
            'Wyczyść pamięć podręczną ARP na hoście lub wymuś gratuitous ARP po zakończeniu migracji VM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco EVPN stosuje Symmetric IRB (`L3VNI 50100`) zamiast Asymmetric IRB w fabrykach wieloośrodkowych?',
          a: 'B1-B2: Symmetric IRB pozwala utrzymywać na Leaf tylko lokalnie podpięte VLAN/L2VNI, a resztę trasować przez wspólny VRF L3VNI. Szczegóły Senior: W Asymmetric IRB wejściowy Leaf musi posiadać każdy docelowy L2VNI lokalnie, zmuszając wszystkie Leaf w `DC-ALPHA` i `DC-BETA` do przechowywania wszystkich VLAN i MAC. Symmetric IRB trasuje ze źródłowego L2VNI do `L3VNI 50100` na wejściu i z powrotem do docelowego L2VNI na wyjściu, ograniczając skalę L2VNI. Uzupełnienie: Co robi `ALPHA-BGW-01` z pakietem w `L3VNI 50100`? Wykonuje lookup w VRF `TENANT-ERP` i utrzymuje pakiet w `L3VNI 50100` przez DCI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czy pakiet z `10.10.110.21` (`DC-ALPHA`) do `10.10.110.51` (`DC-BETA`) zmniejsza swój wewnętrzny IP TTL na `ALPHA-BGW-01` lub `BETA-BGW-01`?',
          a: 'B1-B2: Nie, ponieważ oba hosty należą do rozciągniętego VLAN 110, więc BGW wykonują bridging w L2VNI 10110. Szczegóły Senior: Dekrementacji ulega wyłącznie TTL zewnętrznego nagłówka IP VXLAN na routerach Spine i DCI. Wewnętrzny nagłówek IP pozostaje nietknięty, ponieważ wszystkie cztery VTEP wykonują lookup L2 po wewnętrznym DMAC w `L2VNI 10110`. Uzupełnienie: Kiedy wewnętrzny TTL maleje? Gdy ruch trafia do innej podsieci, np. `10.20.211.51`, przez Anycast Gateway do `L3VNI 50100`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób `ALPHA-LEAF-101` unika wysyłania ruchu z `10.10.110.21` do `10.20.211.51` do `DC-BETA` przed wykonaniem routingu?',
          a: 'B1-B2: Każdy Leaf utrzymuje lokalnie Distributed Anycast Gateway dla VLAN 110, więc routing zachodzi od razu na wejściu. Szczegóły Senior: `ALPHA-LEAF-101` obsługuje `10.10.110.1/24` z `fabric forwarding mode anycast-gateway`. Po odebraniu ramki do bramy dla `10.20.211.51` przechwytuje ją lokalnie, znajduje trasę w `TENANT-ERP` (`L3VNI 50100`) i enkapsuluje bezpośrednio do `10.100.100.1` bez tromboningu L2. Uzupełnienie: Co się stanie, jeśli na Leaf zostanie usunięty `interface vlan110`, ale VLAN 110 pozostanie na porcie serwera? Serwer straci bramę domyślną.',
          difficulty: 'Senior'
        },
        {
          q: 'W EuroForge inżynier zapomniał włączyć `suppress-arp` dla rozciągniętego `L2VNI 10110` między `DC-ALPHA` i `DC-BETA`. Jaki skutek przyniesie to w normalnej pracy oraz podczas degradacji DCI?',
          a: 'B1-B2: Żądania ARP są zalewane przez DCI zamiast otrzymywać odpowiedź lokalnie z Leaf. Szczegóły Senior: Bez `suppress-arp` każdy ARP Request w `DC-ALPHA` przechodzi `ALPHA-BGW -> DCI -> BETA-BGW -> wszystkie Leaf DC-BETA` przez Type-3 IMET, marnując pasmo DCI. Podczas awarii/przeciążenia DCI hosty nie rozwiązują ARP mimo posiadania wpisów EVPN Type-2 w lokalnym L2RIB, podczas gdy `suppress-arp` odpowiada natychmiast z pamięci podręcznej. Uzupełnienie: Jakie wymagania ma `suppress-arp` w NX-OS? Alokacja TCAM `arp-ether` oraz wpisy Type-2 MAC+IP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie enkapsulacji VNI i wewnętrznych MAC dla L2VNI 10110 vs L3VNI 50100',
        objectives: [
          'Zaobserwować zachowanie L2VNI `10110` na BGW dla ruchu L2 między ośrodkami',
          'Prześledzić łańcuch RMAC w L3VNI `50100` przez `ALPHA-LEAF-101 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`'
        ],
        steps: [
          'Wykonaj ping z `10.10.110.21` (`DC-ALPHA`) do `10.10.110.51` (`DC-BETA`) i sprawdź pola RMAC i VNI w `show bgp l2vpn evpn` na obu BGW.',
          'Wykonaj ping z `10.10.110.21` (`VLAN 110`) do `10.20.211.51` (`VLAN 211`) i zanotuj `tunnelid` oraz RMAC z `show ip route vrf TENANT-ERP` na każdym skoku.',
          'Porównaj TTL odebranych pakietów ICMP na `10.20.211.51` vs `10.10.110.51`, aby potwierdzić dekrementację L3 vs przezroczystość L2.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. ms5d2c-fwd-shared-svc-fw-wan
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-shared-svc-fw-wan',
    {
      title: 'Спільні сервіси, інтеграція Stateful NGFW та залежності зворотного шляху корпоративного WAN',
      designBrief:
        'Проєктуйте між-VRF спільні сервіси (`TENANT-SHARED` L3VNI `50900`), інсерцію stateful міжмережевих екранів (`FW-ALPHA-HA` / `FW-BETA-HA`) та вхід/вихід корпоративного WAN у майданчиках EuroForge без асиметричних дропів стану або тромбонінгу через DCI.',
      overview:
        'Виробничий трафік EuroForge регулярно перетинає межі VRF, міжмережевих екранів і WAN. `TENANT-ERP` (`L3VNI 50100`) і `TENANT-OT-WMS` (`L3VNI 50200`) звертаються до централізованих DNS/AD/NTP у `TENANT-SHARED` (`L3VNI 50900`), проходять міжтенантну інспекцію через `FW-ALPHA-HA` / `FW-BETA-HA` та обмінюються префіксами з WAN (`172.16.0.0/16`). Кожна така інтеграція створює критичну залежність від **симетрії зворотного шляху**.',
      keyConcepts: [
        {
          term: 'Між-VRF Route Leaking проти проходження через NGFW',
          detail: 'Для довіреної інфраструктури (`TENANT-SHARED` `10.90.0.0/24`, DNS `10.90.0.53`) **EVPN VRF Route Leaking** (`route-target import 65000:50900` із `import map`) дозволяє `ALPHA-LEAF-101` маршрутизувати з `L3VNI 50100` у `L3VNI 50900` апаратно. Для недовірених потоків (`TENANT-OT-WMS` <-> `TENANT-ERP`) витік заборонено — трафік мусить іти через `FW-ALPHA-HA` або `FW-BETA-HA` по VRF-Lite.'
        },
        {
          term: 'Локальна привʼязка до NGFW майданчика проти тромбонінгу через DCI',
          detail: '`FW-ALPHA-HA` і `FW-BETA-HA` повинні анонсувати маршрути з вищим локальним пріоритетом (`local-preference` або коротшим AS-Path) усередині свого майданчика, щоб Leaf `DC-ALPHA` прямували до `FW-ALPHA-HA`, а `DC-BETA` — до `FW-BETA-HA`.'
        },
        {
          term: 'Симетрія зворотного шляху для Stateful-сесій через DCI',
          detail: 'Якщо прямий потік вийшов через `FW-ALPHA-HA`, зворотний пакет **мусить** повернутися через `FW-ALPHA-HA` (якщо кластери не синхронізують стан через DCI). Це гарантується SNAT на вузлі NGFW, специфічними `/32` маршрутами або активною/резервною політикою WAN.'
        },
        {
          term: 'Реоригінація зовнішніх WAN Type-5 маршрутів на BGW',
          detail: 'Коли `ALPHA-LEAF-103` отримує `172.16.0.0/16` від `WAN-RTR-ALPHA` як EVPN Type-5 у `TENANT-ERP`, `ALPHA-BGW-01/02` реоригінують цей префікс через DCI у `DC-BETA` як резервний вихід WAN із нижчим `local-preference`, ніж локальний `WAN-RTR-BETA`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця трафіку спільних сервісів, NGFW і WAN у EuroForge',
          detail:
            'Межі між-VRF і stateful сервісів:\n```\n1. Direct Hardware Route Leak (Trusted Shared DNS/AD):\n   TENANT-ERP (L3VNI 50100) <---[RT 65000:50900 + prefix-list]---> TENANT-SHARED (L3VNI 50900)\n\n2. Stateful NGFW Inter-VRF Enforcement (Untrusted OT <-> ERP):\n   TENANT-OT-WMS (Leaf 101) --[L3VNI 50200]--> ALPHA-LEAF-103/104 --[VRF-Lite]--> FW-ALPHA-HA\n                                                                         |\n   TENANT-ERP    (BETA-201) <--[DCI L3VNI 50100]-- ALPHA-BGW <--[Leaf 103/104]--+\n\n3. Corporate WAN Return-Path Rule:\n   DC-ALPHA Subnets (10.10.111.0/24) preferred via WAN-RTR-ALPHA (LP 200 / MED 10)\n   DC-BETA  Subnets (10.20.211.0/24) preferred via WAN-RTR-BETA  (LP 200 / MED 10)\n   Stretched 10.10.110.0/24 requires SNAT or Primary-WAN-Active pinning to prevent FW asymmetry!\n```'
        },
        {
          title: 'Пастка Active-Active асиметрії для розтягнутого VLAN 110 на WAN',
          detail:
            'Якщо `FW-ALPHA-HA` і `FW-BETA-HA` є незалежними HA-кластерами, однаковий анонс `10.10.110.0/24` у корпоративний WAN змушує маршрутизатори WAN балансувати зворотні пакети через `FW-BETA-HA`, хоча вихідний SYN ішов через `FW-ALPHA-HA`. Рішення — SNAT на NGFW або асиметричний препенд/пріоритет `/24` із хост-маршрутами `/32`.'
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Ніколи не допускайте витоку `0.0.0.0/0` між `TENANT-SHARED` і робочими VRF (`TENANT-ERP`, `TENANT-OT-WMS`) через невідфільтрований `route-target import`, інакше трафік мовчки омине `FW-ALPHA-HA` / `FW-BETA-HA` та утворить петлі з WAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди застосовуйте жорсткі списки префіксів `import map` (`10.90.0.0/24`), робіть `checkpoint pre-shared-svc-leak` на BGW і Leaf та миттєво відкочуйтеся через `rollback running-config checkpoint pre-shared-svc-leak`.'
        }
      ],
      cliTitles: [
        'Фільтрований між-VRF EVPN Route Leaking для DNS/AD у TENANT-SHARED (Simulated evidence)',
        'Перевірка витоку маршрутів, next-hop NGFW та зворотних шляхів WAN Type-5 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.90.0.53 vrf TENANT-ERP` показує префікс із тегом `segid: 50900` без сторонніх підмереж, а `show bgp l2vpn evpn 172.16.0.0/16` надає перевагу локальному `ALPHA-LEAF-103` у `DC-ALPHA` над резервним шляхом через `ALPHA-BGW`.',
      comparisonTable: {
        title: 'Патерни інтеграції спільних сервісів і між-VRF маршрутизації',
        headers: ['Патерн інтеграції', 'Шлях Data Plane', 'Інспекція безпеки', 'Головний ризик / асиметрія'],
        rows: [
          ['Фільтрований EVPN Route Leaking (`import map`)', 'Пряме апаратне пересилання (`L3VNI 50900`)', 'Лише ACL / без стану', 'Занадто широкий `import map` пропускає `0.0.0.0/0`'],
          ['VRF-Lite NGFW Service Leaf (`FW-ALPHA-HA`)', 'Leaf -> Service Leaf -> NGFW -> Service Leaf -> Dest', 'Повна L7 stateful інспекція NGFW', 'Прямий трафік через `FW-ALPHA-HA`, зворотний через `FW-BETA-HA`'],
          ['Multi-Site WAN Edge (`WAN-RTR-ALPHA/BETA`)', 'Service/Border Leaf eBGP Type-5 через DCI', 'WAN-екран / VRF на виході майданчика', 'Балансування ECMP у WAN розрізає розтягнутий `/24` (`10.10.110.0/24`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти в `TENANT-ERP` (`DC-ALPHA`) бачать `10.90.0.53` (`TENANT-SHARED`), але TCP-сесії до `TENANT-OT-WMS` зриваються після SYN-ACK',
          causes: [
            'Прямий пакет із `DC-ALPHA` пройшов крізь `FW-ALPHA-HA`, тоді як зворотний трафік `TENANT-OT-WMS` пішов через `FW-BETA-HA`.',
            'Stateful інспекція `FW-BETA-HA` відкидає SYN-ACK/ACK без активної сесії.'
          ],
          resolution: [
            'Вирівняйте `local-preference` і MED на `FW-ALPHA-HA` та `FW-BETA-HA` для симетричного повернення трафіку в кожному потоці.',
            'Перевірте симетрію next-hop через `show ip route vrf TENANT-ERP` і `show ip route vrf TENANT-OT-WMS` на обох майданчиках.'
          ]
        },
        {
          symptom: 'Хости `TENANT-ERP` у `DC-BETA` не досягають `10.90.0.53` (`TENANT-SHARED` у `DC-ALPHA`), хоча `DC-ALPHA` працює',
          causes: [
            '`ALPHA-BGW-01/02` не мають VRF `TENANT-SHARED` / `L3VNI 50900` для реоригінації `10.90.0.0/24` через DCI.',
            'Або на `BETA-BGW-01/02` відсутній `import map` для `65000:50900` у `TENANT-ERP`.'
          ],
          resolution: [
            'Додайте `vrf context TENANT-SHARED` (`vni 50900`) і `member vni 50900 associate-vrf` на всі BGW (`ALPHA-BGW` та `BETA-BGW`).',
            'Перевірте наявність `10.90.0.0/24` у `TENANT-ERP` RIB на `BETA-LEAF-201`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому між-VRF EVPN route leaking (`L3VNI 50100 <-> L3VNI 50900`) підходить для DNS/AD (`TENANT-SHARED`), але небезпечний між `TENANT-OT-WMS` та `TENANT-ERP`?',
          a: 'B1-B2: Route leaking обходить фаєрволи й маршрутизує в апаратурі комутатора, що прийнятно для довірених сервісів, але неприпустимо між зонами безпеки. Деталі Senior: Апаратний витік обмінюється префіксами у таблицях FIB на лінійній швидкості без stateful-контролю. Промисловий `TENANT-OT-WMS` і корпоративний `TENANT-ERP` потребують L7-інспекції та контролю сесій через `FW-ALPHA-HA`/`FW-BETA-HA`. Уточнення: Що станеться, якщо прибрати `import map` при `route-target import 65000:50900`? Усі префікси `TENANT-SHARED`, включно зі службовими чи default, потраплять у `TENANT-ERP`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як NX-OS запобігає петлі маршрутизації, коли `TENANT-ERP` імпортує `10.90.0.0/24` із `TENANT-SHARED` через Multi-Site BGW?',
          a: 'B1-B2: Імпортовані маршрути позначаються іншим Route Target і не реекспортуються назад у початковий VRF. Деталі Senior: Під час EVPN route leaking NX-OS встановлює префікси з RT `65000:50900` у локальний VRF RIB `TENANT-ERP`, але забороняє їхній повторний експорт під RT `65000:50100`. Кожен майданчик незалежно виконує той самий контрольований імпорт із `65000:50900`. Уточнення: Чому `TENANT-SHARED` (`L3VNI 50900`) все одно потрібен на `ALPHA-BGW` і `BETA-BGW`? Щоб `10.90.0.0/24` передавався через DCI всередині `L3VNI 50900`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Корпоративний WAN-сервер (`172.16.50.10`) звертається до ВМ у розтягнутому VLAN 110 (`10.10.110.21`) в `DC-ALPHA`. Обидва ЦОД анонсують `10.10.110.0/24` у WAN через `FW-ALPHA-HA` і `FW-BETA-HA`. Чому сесії періодично падають?',
          a: 'B1-B2: WAN бачить рівнозначні шляхи до `10.10.110.0/24` через обидва ЦОД і повертає частину пакетів на інший фаєрвол. Деталі Senior: Вихідний потік будує TCP-стан на `FW-ALPHA-HA`. Якщо ядро WAN через ECMP спрямує зворотні пакети через `WAN-RTR-BETA -> FW-BETA-HA`, `FW-BETA-HA` не матиме сесії й відкине трафік. Це вирішується SNAT на NGFW, анонсуванням `/32` маршруту активного хоста або активним/резервним пріоритетом у WAN. Уточнення: Чи виникає ця ж проблема для нерозтягнутої `10.10.111.0/24`? Лише якщо `DC-BETA` помилково анонсує її в WAN з рівною метрикою.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `DC-ALPHA` може зберегти локальний вихід у WAN через `WAN-RTR-ALPHA`, але безшовно перемикатися через DCI на `WAN-RTR-BETA` при відмові першого?',
          a: 'B1-B2: Анонсуйте `172.16.0.0/16` від обох WAN-маршрутизаторів на їхні локальні Border Leaf, задавши локальному шляху вищий BGP `local-preference`. Деталі Senior: `ALPHA-LEAF-103` імпортує `172.16.0.0/16` від `WAN-RTR-ALPHA` з `LP 200` у `TENANT-ERP`, а від `BETA-BGW` через DCI приймає той самий префікс з `LP 100`. При падінні `WAN-RTR-ALPHA` шлях `LP 200` зникає, і `ALPHA-LEAF-101` автоматично переходить на `LP 100` через `ALPHA-BGW -> DCI -> BETA-BGW -> WAN-RTR-BETA`. Уточнення: Який нюанс виникає при наявності stateful NGFW? Існуючі TCP-сесії потрібно перевстановити без синхронізації стану.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка фільтрованого витоку спільних сервісів та симетрії WAN',
        objectives: [
          'Зробити витік `10.90.0.0/24` (`TENANT-SHARED`) у `TENANT-ERP` із суворим `import map`',
          'Перевірити локальну перевагу NGFW і WAN для уникнення міжмайданчикової асиметрії'
        ],
        steps: [
          'Налаштуйте `PL-SHARED-SVC-IN` та `RM-IMPORT-SHARED` на `ALPHA-LEAF-101`, `ALPHA-BGW-01` і `BETA-LEAF-201`, підтвердивши наявність лише `10.90.0.53` у `TENANT-ERP`.',
          'Перегляньте `show bgp l2vpn evpn 172.16.0.0/16` на `ALPHA-LEAF-101` і `BETA-LEAF-201`, підтвердивши `LP 200` для локального Border Leaf проти `LP 100` через BGW.',
          'Зімітуйте відмову аплінка `WAN-RTR-ALPHA` і переконайтеся у переході на резервний маршрут Type-5 через `DC-BETA`.'
        ]
      }
    },
    {
      title: 'Usługi współdzielone, integracja Stateful NGFW i zależności ścieżki powrotnej WAN',
      designBrief:
        'Zaprojektuj między-VRF usługi współdzielone (`TENANT-SHARED` L3VNI `50900`), insercję zaporowych klastrów stanowych (`FW-ALPHA-HA` / `FW-BETA-HA`) oraz ruch korporacyjnego WAN w ośrodkach EuroForge bez asymetrycznych odrzuceń sesji ani tromboningu po DCI.',
      overview:
        'Ruch produkcyjny EuroForge regularnie przekracza granice VRF, zapór ogniowych i sieci WAN. `TENANT-ERP` (`L3VNI 50100`) oraz `TENANT-OT-WMS` (`L3VNI 50200`) korzystają ze scentralizowanych DNS/AD/NTP w `TENANT-SHARED` (`L3VNI 50900`), przechodzą inspekcję między najemcami przez `FW-ALPHA-HA` / `FW-BETA-HA` i wymieniają prefiksy z siecią korporacyjną WAN (`172.16.0.0/16`). Każda z tych integracji wprowadza ścisłą zależność od **symetrii ścieżki powrotnej**.',
      keyConcepts: [
        {
          term: 'Między-VRF Route Leaking vs kierowanie przez NGFW',
          detail: 'Dla zaufanej infrastruktury (`TENANT-SHARED` `10.90.0.0/24`, DNS `10.90.0.53`) **EVPN VRF Route Leaking** (`route-target import 65000:50900` z `import map`) pozwala `ALPHA-LEAF-101` trasować z `L3VNI 50100` do `L3VNI 50900` sprzętowo. Dla niezaufanych przepływów (`TENANT-OT-WMS` <-> `TENANT-ERP`) wyciek jest zakazany — ruch przechodzi przez `FW-ALPHA-HA` lub `FW-BETA-HA` po VRF-Lite.'
        },
        {
          term: 'Lokalna preferencja NGFW w ośrodku vs tromboning po DCI',
          detail: '`FW-ALPHA-HA` i `FW-BETA-HA` powinny ogłaszać trasy z wyższą preferencją lokalną (`local-preference` lub krótszym AS-Path) w swoim ośrodku, aby Leaf w `DC-ALPHA` wybierały `FW-ALPHA-HA`, a w `DC-BETA` — `FW-BETA-HA`.'
        },
        {
          term: 'Symetria ścieżki powrotnej dla sesji stanowych przez DCI',
          detail: 'Gdy przepływ wychodzący opuścił ośrodek przez `FW-ALPHA-HA`, pakiet powrotny **musi** wrócić przez `FW-ALPHA-HA` (jeśli klastry nie synchronizują stanu przez DCI). Wymusza się to przez SNAT na NGFW, bardziej szczegółowe trasy `/32` lub tryb active-standby w WAN.'
        },
        {
          term: 'Reoryginacja zewnętrznych tras WAN Type-5 przez BGW',
          detail: 'Gdy `ALPHA-LEAF-103` pobiera `172.16.0.0/16` z `WAN-RTR-ALPHA` jako EVPN Type-5 w `TENANT-ERP`, `ALPHA-BGW-01/02` reoryginują tę trasę po DCI do `DC-BETA` jako ścieżkę zapasową WAN z niższym `local-preference` niż lokalny `WAN-RTR-BETA`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz ruchu usług współdzielonych, NGFW i WAN w EuroForge',
          detail:
            'Granice usług między-VRF i stanowych:\n```\n1. Direct Hardware Route Leak (Trusted Shared DNS/AD):\n   TENANT-ERP (L3VNI 50100) <---[RT 65000:50900 + prefix-list]---> TENANT-SHARED (L3VNI 50900)\n\n2. Stateful NGFW Inter-VRF Enforcement (Untrusted OT <-> ERP):\n   TENANT-OT-WMS (Leaf 101) --[L3VNI 50200]--> ALPHA-LEAF-103/104 --[VRF-Lite]--> FW-ALPHA-HA\n                                                                         |\n   TENANT-ERP    (BETA-201) <--[DCI L3VNI 50100]-- ALPHA-BGW <--[Leaf 103/104]--+\n\n3. Corporate WAN Return-Path Rule:\n   DC-ALPHA Subnets (10.10.111.0/24) preferred via WAN-RTR-ALPHA (LP 200 / MED 10)\n   DC-BETA  Subnets (10.20.211.0/24) preferred via WAN-RTR-BETA  (LP 200 / MED 10)\n   Stretched 10.10.110.0/24 requires SNAT or Primary-WAN-Active pinning to prevent FW asymmetry!\n```'
        },
        {
          title: 'Pułapka asymetrii Active-Active dla rozciągniętego VLAN 110 w WAN',
          detail:
            'Gdy `FW-ALPHA-HA` i `FW-BETA-HA` działają jako niezależne klastry HA, równorzędne ogłaszanie `10.10.110.0/24` do sieci WAN powoduje, że routery WAN kierują część pakietów powrotnych przez `FW-BETA-HA`, mimo że sesja powstała na `FW-ALPHA-HA`. Rozwiązaniem jest SNAT na NGFW lub asymetryczne preferowanie `/24` wsparte trasami `/32`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie dopuszczaj do wycieku `0.0.0.0/0` między `TENANT-SHARED` a produkcyjnymi VRF (`TENANT-ERP`, `TENANT-OT-WMS`) przez niefiltrowany `route-target import`, gdyż ruch ominie inspekcję `FW-ALPHA-HA` / `FW-BETA-HA` i utworzy pętle z siecią WAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze stosuj restrykcyjne listy prefiksów `import map` (`10.90.0.0/24`), zapisuj `checkpoint pre-shared-svc-leak` na BGW oraz Leaf i wycofuj zmiany poleceniem `rollback running-config checkpoint pre-shared-svc-leak`.'
        }
      ],
      cliTitles: [
        'Filtrowany między-VRF EVPN Route Leaking dla DNS/AD w TENANT-SHARED (Simulated evidence)',
        'Weryfikacja wycieku tras, next-hopów NGFW oraz ścieżek powrotnych WAN Type-5 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.90.0.53 vrf TENANT-ERP` pokazuje trasę z tagiem `segid: 50900` bez nieautoryzowanych podsieci, a `show bgp l2vpn evpn 172.16.0.0/16` preferuje lokalny `ALPHA-LEAF-103` w `DC-ALPHA` nad ścieżką zapasową przez `ALPHA-BGW`.',
      comparisonTable: {
        title: 'Wzorce integracji usług współdzielonych i routingu między-VRF',
        headers: ['Wzorzec integracji', 'Ścieżka Data Plane', 'Inspekcja bezpieczeństwa', 'Główne ryzyko / asymetria'],
        rows: [
          ['Filtrowany EVPN Route Leaking (`import map`)', 'Bezpośrednie przekazywanie sprzętowe (`L3VNI 50900`)', 'Wyłącznie ACL / bezstanowa', 'Zbyt szeroki `import map` przepuszcza `0.0.0.0/0`'],
          ['VRF-Lite NGFW Service Leaf (`FW-ALPHA-HA`)', 'Leaf -> Service Leaf -> NGFW -> Service Leaf -> Dest', 'Pełna stanowa inspekcja L7 NGFW', 'Wyjście przez `FW-ALPHA-HA`, powrót przez `FW-BETA-HA`'],
          ['Multi-Site WAN Edge (`WAN-RTR-ALPHA/BETA`)', 'Service/Border Leaf eBGP Type-5 przez DCI', 'Zapora WAN / VRF na brzegu ośrodka', 'ECMP w sieci WAN rozdziela rozciągnięte `/24` (`10.10.110.0/24`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci w `TENANT-ERP` (`DC-ALPHA`) osiągają `10.90.0.53` (`TENANT-SHARED`), lecz sesje TCP do `TENANT-OT-WMS` zrywają się po SYN-ACK',
          causes: [
            'Pakiet wychodzący z `DC-ALPHA` przeszedł przez `FW-ALPHA-HA`, natomiast odpowiedź `TENANT-OT-WMS` trafiła na `FW-BETA-HA`.',
            'Silnik stanowy `FW-BETA-HA` odrzuca SYN-ACK/ACK bez pasującej sesji.'
          ],
          resolution: [
            'Wyrównaj `local-preference` i MED na `FW-ALPHA-HA` oraz `FW-BETA-HA`, aby zapewnić symetryczny powrót ruchu przez ten sam klaster NGFW.',
            'Zweryfikuj symetrię next-hop przez `show ip route vrf TENANT-ERP` i `show ip route vrf TENANT-OT-WMS` w obu ośrodkach.'
          ]
        },
        {
          symptom: 'Hosty `TENANT-ERP` w `DC-BETA` nie osiągają `10.90.0.53` (`TENANT-SHARED` w `DC-ALPHA`), mimo że `DC-ALPHA` działa poprawnie',
          causes: [
            'Na `ALPHA-BGW-01/02` brakuje VRF `TENANT-SHARED` / `L3VNI 50900` do reoryginacji `10.90.0.0/24` przez DCI.',
            'Lub na `BETA-BGW-01/02` pominięto `import map` dla `65000:50900` w `TENANT-ERP`.'
          ],
          resolution: [
            'Dodaj `vrf context TENANT-SHARED` (`vni 50900`) i `member vni 50900 associate-vrf` na wszystkie BGW (`ALPHA-BGW` i `BETA-BGW`).',
            'Zweryfikuj obecność `10.90.0.0/24` w `TENANT-ERP` RIB na `BETA-LEAF-201`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego między-VRF EVPN route leaking (`L3VNI 50100 <-> L3VNI 50900`) sprawdza się dla DNS/AD (`TENANT-SHARED`), lecz jest ryzykowny między `TENANT-OT-WMS` a `TENANT-ERP`?',
          a: 'B1-B2: Route leaking omija zapory i trasuje bezpośrednio w sprzęcie przełącznika, co jest właściwe dla zaufanych usług, lecz niebezpieczne między strefami bezpieczeństwa. Szczegóły Senior: Sprzętowy wyciek wymienia prefiksy w tablicach FIB z pełną prędkością łączy bez stanowej kontroli sesji. Przemysłowy `TENANT-OT-WMS` oraz korporacyjny `TENANT-ERP` wymagają inspekcji L7 i śledzenia sesji przez `FW-ALPHA-HA`/`FW-BETA-HA`. Uzupełnienie: Co się stanie po pominięciu `import map` przy `route-target import 65000:50900`? Wszystkie trasy z `TENANT-SHARED`, w tym zarządzanie czy trasa domyślna, przenikną do `TENANT-ERP`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak NX-OS zapobiega pętlom routingu, gdy `TENANT-ERP` importuje `10.90.0.0/24` z `TENANT-SHARED` przez Multi-Site BGW?',
          a: 'B1-B2: Zaimportowane trasy zachowują odrębny Route Target i nie są re-eksportowane z powrotem do pierwotnego VRF. Szczegóły Senior: Podczas EVPN route leaking NX-OS instaluje prefiksy oznaczone `65000:50900` w lokalnej tablicy `TENANT-ERP`, ale blokuje ich ponowny eksport pod RT `65000:50100`. Każdy ośrodek wykonuje ten sam kontrolowany import z `65000:50900`. Uzupełnienie: Dlaczego `TENANT-SHARED` (`L3VNI 50900`) musi jednak istnieć na `ALPHA-BGW` i `BETA-BGW`? Aby `10.90.0.0/24` przenosiło się po DCI wewnątrz `L3VNI 50900`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Serwer korporacyjny WAN (`172.16.50.10`) łączy się z VM w rozciągniętym VLAN 110 (`10.10.110.21`) w `DC-ALPHA`. Oba ośrodki ogłaszają `10.10.110.0/24` do WAN przez `FW-ALPHA-HA` i `FW-BETA-HA`. Dlaczego sesje przerywają?',
          a: 'B1-B2: Sieć WAN widzi równorzędne ścieżki do `10.10.110.0/24` przez oba DC i wysyła ruch powrotny przez niewłaściwy firewall. Szczegóły Senior: Przepływ wychodzący tworzy sesję na `FW-ALPHA-HA`. Jeśli rdzeń WAN przez ECMP skieruje pakiety powrotne na `WAN-RTR-BETA -> FW-BETA-HA`, ten drugi klaster nie zna sesji i odrzuci ruch. Rozwiązania to SNAT na NGFW, ogłaszanie tras `/32` aktywnej VM lub wyraźny priorytet active/standby w WAN. Uzupełnienie: Czy ten sam problem dotyczy nierozciągniętej sieci `10.10.111.0/24`? Tylko jeśli `DC-BETA` błędnie ogłaszałby ją do WAN z równą metryką.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `DC-ALPHA` może zachować lokalne wyjście do WAN przez `WAN-RTR-ALPHA`, a jednocześnie płynnie przełączyć się przez DCI na `WAN-RTR-BETA` w razie awarii?',
          a: 'B1-B2: Ogłaszaj `172.16.0.0/16` z obu routerów WAN do lokalnych Border Leaf, nadając lokalnemu ośrodkowi wyższy BGP `local-preference`. Szczegóły Senior: `ALPHA-LEAF-103` importuje `172.16.0.0/16` z `WAN-RTR-ALPHA` z `LP 200` do `TENANT-ERP`, a trasę z `BETA-BGW` przez DCI przyjmuje z `LP 100`. Po awarii `WAN-RTR-ALPHA` znika trasa `LP 200` i `ALPHA-LEAF-101` przełącza się na `LP 100` przez `ALPHA-BGW -> DCI -> BETA-BGW -> WAN-RTR-BETA`. Uzupełnienie: Jaki jest wpływ obecności stanowego NGFW? Istniejące sesje TCP wymagają ponownego nawiązania, jeśli stan nie jest synchronizowany.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja filtrowanego wycieku usług współdzielonych i symetrii WAN',
        objectives: [
          'Wdrożyć wyciek `10.90.0.0/24` (`TENANT-SHARED`) do `TENANT-ERP` ze ścisłym `import map`',
          'Zweryfikować lokalną preferencję NGFW i WAN w celu eliminacji asymetrii międzyośrodkowej'
        ],
        steps: [
          'Skonfiguruj `PL-SHARED-SVC-IN` i `RM-IMPORT-SHARED` na `ALPHA-LEAF-101`, `ALPHA-BGW-01` i `BETA-LEAF-201`, sprawdzając obecność wyłącznie `10.90.0.53` w `TENANT-ERP`.',
          'Sprawdź `show bgp l2vpn evpn 172.16.0.0/16` na `ALPHA-LEAF-101` i `BETA-LEAF-201`, potwierdzając `LP 200` dla lokalnego Border Leaf vs `LP 100` przez BGW.',
          'Zasymuluj awarię łącza `WAN-RTR-ALPHA` i potwierdź przełączenie na ścieżkę zapasową Type-5 przez `DC-BETA`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. ms5d2c-fwd-walks-01-to-04
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-walks-01-to-04',
    {
      title: 'Multi-Site Packet Walks #01–#04: локальний L2/IRB проти розтягнутого L2VNI та L3VNI',
      designBrief:
        'Простежте базові штатні EuroForge Packet Walks #01–#04 покроково: підтвердьте відсутність BGW для внутрішньомайданчикових L2 та IRB потоків проти 3-тунельного конвеєра BGW для розтягнутого L2VNI 10110 і симетричного L3VNI 50100.',
      overview:
        'Перед діагностикою аварій інженер мусить упевнено читати заголовки штатних пакетів крізь три домени EuroForge (`DC-ALPHA`, `DCI-CARRIER-A/B`, `DC-BETA`). Packet Walks **#01** і **#02** фіксують золоте правило локального трафіку: обмін між двома Leaf у `DC-ALPHA` **ніколи** не проходить через `ALPHA-BGW-01/02`. Packet Walks **#03** і **#04** розкривають два базові режими міжмайданчикового пересилання: розтягнутий L2-бріджинг `L2VNI 10110` проти симетричної IRB-маршрутизації `L3VNI 50100`.',
      keyConcepts: [
        {
          term: 'Золоте правило: внутрішньомайданчикові потоки не петляють через BGW',
          detail: 'У Walks #01 і #02 `ALPHA-LEAF-101` отримує прямі EVPN Type-2/Type-5 маршрути від `ALPHA-SPINE-101/102` із вказівкою на `10.100.2.102`, повністю оминаючи `ALPHA-BGW-01/02`.'
        },
        {
          term: 'Однотунельна фабрика проти трисегментної мультисайтової стиковки',
          detail: 'Внутрішній трафік використовує 1 тунель VXLAN (`10.100.2.101 -> 10.100.2.102`). Міжмайданчиковий у Walks #03 та #04 проходить 3 послідовні тунелі (`Leaf -> ALPHA-BGW VIP`, `ALPHA-BGW VIP -> BETA-BGW VIP`, `BETA-BGW VIP -> BETA-LEAF`).'
        },
        {
          term: 'Збереження VNI проти ланцюжка RMAC',
          detail: 'Walk #03 зберігає `L2VNI 10110` та MAC кінцевих хостів на всіх 3 тунелях; Walk #04 переводить пакет у `L3VNI 50100` на вхідному Leaf і переписує внутрішні RMAC на кожному VTEP.'
        },
        {
          term: 'Локальне перехоплення через Anycast Gateway',
          detail: 'У Walks #02 і #04 `ALPHA-LEAF-101` локально термінує шлюз хоста (`10.10.110.1`, MAC `2020.0000.00aa`), тому L3-маршрутизація починається одразу на вході.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #01: Внутрішньомайданчиковий L2-бріджинг (DC-ALPHA VLAN 110 -> VLAN 110, без BGW)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.110.22` (`0050.56aa.0102`, `DC-ALPHA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (лише L2-комутація; SVI `Vlan110` належить цьому VRF).',
            '3. **VLAN і VNI**: Вхід `VLAN 110` -> `L2VNI 10110` -> Вихід `VLAN 110`.',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (VTEP `10.100.2.101`, Eth1/10).',
            '5. **Локальний BGW**: **Немає** — внутрішньомайданчиковий трафік НІКОЛИ не петляє через `ALPHA-BGW-01/02`.',
            '6. **Транспорт DCI**: **Немає** (лишається всередині андерлею Spine-Leaf `DC-ALPHA`).',
            '7. **Віддалений BGW**: **Немає**.',
            '8. **Вихідний Leaf**: `ALPHA-LEAF-102` (VTEP `10.100.2.102`, Eth1/10).',
            '9. **Залежності Control Plane**: `ALPHA-LEAF-102` анонсує EVPN Type-2 (`0050.56aa.0102` + `10.10.110.22`, NH `10.100.2.102`, RT `65000:10110`) через RR `ALPHA-SPINE-101/102`; `suppress-arp` відповідає на ARP локально на `ALPHA-LEAF-101`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Оригінальний L2-кадр (`SMAC 0050.56aa.0101`, `DMAC 0050.56aa.0102`, `IP 10.10.110.21 -> 10.10.110.22`) одноразово інкапсулюється у VXLAN (`Outer Src 10.100.2.101`, `Outer Dst 10.100.2.102`, `UDP 4789`, `VNI 10110`). Спайни маршрутизують лише за зовнішнім IP; `ALPHA-LEAF-102` декапсулює.',
            '11. **Пошук пересилання**: `ALPHA-LEAF-101` шукає MAC у BD `110` -> вказує на NVE-пір `10.100.2.102`; `ALPHA-LEAF-102` декапсулює і шукає MAC у BD `110` -> локальний порт `Eth1/10`. Внутрішній TTL незмінний.',
            '12. **Зворотний шлях**: Симетричний прямий VXLAN `10.100.2.102 -> 10.100.2.101` через спайни `DC-ALPHA` (ECMP на `ALPHA-SPINE-101/102`), без участі BGW.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show l2route evpn mac all vni 10110` на `ALPHA-LEAF-101` показує `0050.56aa.0102` через `10.100.2.102`; `show bgp l2vpn evpn 0050.56aa.0102` підтверджує NH `10.100.2.102` (не `10.100.100.1`).'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #02: Внутрішньомайданчикова маршрутизація Symmetric IRB (DC-ALPHA VLAN 110 -> VLAN 111, без BGW)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.111.31` (`0050.56aa.0111`, `DC-ALPHA`).',
            '2. **Tenant VRF**: `TENANT-ERP`.',
            '3. **VLAN і VNI**: Вхід `VLAN 110` (`L2VNI 10110`) -> Транзит `L3VNI 50100` (`VLAN 501`) -> Вихід `VLAN 111` (`L2VNI 10111`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (VTEP `10.100.2.101`).',
            '5. **Локальний BGW**: **Немає** — внутрішньомайданчиковий трафік НІКОЛИ не петляє через `ALPHA-BGW-01/02`.',
            '6. **Транспорт DCI**: **Немає**.',
            '7. **Віддалений BGW**: **Немає**.',
            '8. **Вихідний Leaf**: `ALPHA-LEAF-103` (VTEP `10.100.2.103`).',
            '9. **Залежності Control Plane**: Обидва Leaf мають спільний Anycast GW MAC `2020.0000.00aa` (`10.10.110.1` / `10.10.111.1`). `ALPHA-LEAF-103` анонсує `/32` Type-2 (`10.10.111.31`, RMAC `0010.0100.0103`, RT `65000:50100`) і `/24` Type-5 (`10.10.111.0/24`) через `ALPHA-SPINE-101/102`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Хост надсилає кадр на `DMAC 2020.0000.00aa`. `ALPHA-LEAF-101` зменшує TTL (-1), перезаписує внутрішній `SMAC = ALPHA-LEAF-101 RMAC (0010.0100.0101)`, `DMAC = ALPHA-LEAF-103 RMAC (0010.0100.0103)` і одноразово інкапсулює (`Outer Src 10.100.2.101`, `Outer Dst 10.100.2.103`, `VNI 50100`). `ALPHA-LEAF-103` термінує VXLAN.',
            '11. **Пошук пересилання**: `ALPHA-LEAF-101` шукає в `TENANT-ERP` FIB (`10.10.111.31/32 -> 10.100.2.103`, `segid 50100`). `ALPHA-LEAF-103` бачить внутрішній `DMAC == власний RMAC`, маршрутизує у `Vlan111`, знаходить ARP `10.10.111.31` і ставить `SMAC = 2020.0000.00aa`, `DMAC = 0050.56aa.0111`.',
            '12. **Зворотний шлях**: Симетричний прямий тунель `10.100.2.103 -> 10.100.2.101` через `L3VNI 50100`, оминаючи BGW.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show ip route 10.10.111.31 vrf TENANT-ERP` на `ALPHA-LEAF-101` виводить `segid: 50100`, `tunnelid: 0x0a640267` (`10.100.2.103`) та `RMAC 0010.0100.0103`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #03: Віддалений розтягнутий L2VNI бріджинг (DC-ALPHA VLAN 110 -> DC-BETA VLAN 110)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.110.51` (`0050.56bb.0201`, `DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (режим L2-мосту через розтягнутий `VLAN 110`).',
            '3. **VLAN і VNI**: Вхід `VLAN 110` -> `L2VNI 10110` (зберігається на всіх 3 тунелях) -> Вихід `VLAN 110`.',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01` або `ALPHA-BGW-02` (Anycast VIP `10.100.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A` / `DCI-CARRIER-B` (L3 IP андерлей для UDP 4789 між `10.100.100.1` та `10.200.100.1`).',
            '7. **Віддалений BGW**: `BETA-BGW-01` або `BETA-BGW-02` (Anycast VIP `10.200.100.1`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Залежності Control Plane**: `BETA-LEAF-201` генерує Type-2 (`0050.56bb.0201`, `10.10.110.51`, NH `10.200.2.201`). `BETA-BGW` реоригінує через DCI з NH `10.200.100.1` (`RT 65000:10110`); `ALPHA-BGW` реоригінує в `DC-ALPHA` з NH `10.100.100.1`. `multisite ingress-replication` увімкнено на `member vni 10110`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Внутрішній L2 (`0050.56aa.0101 -> 0050.56bb.0201`, TTL без змін) незмінний на всьому шляху. Seg 1 (`10.100.2.101 -> 10.100.100.1`, VNI `10110`) термінується на `ALPHA-BGW`. Seg 2 (`10.100.100.1 -> 10.200.100.1`, VNI `10110`) термінується на `BETA-BGW`. Seg 3 (`10.200.100.1 -> 10.200.2.201`, VNI `10110`) термінується на `BETA-LEAF-201`.',
            '11. **Пошук пересилання**: Кожен транзитний VTEP (`ALPHA-LEAF-101`, `ALPHA-BGW`, `BETA-BGW`, `BETA-LEAF-201`) шукає MAC у BD/VNI `10110` із переходом до наступного VTEP або порту хоста.',
            '12. **Зворотний шлях**: `BETA-LEAF-201` -> `BETA-BGW` VIP (`10.200.100.1`) -> DCI -> `ALPHA-BGW` VIP (`10.100.100.1`) -> `ALPHA-LEAF-101` (`10.100.2.101`) через ECMP активних пар BGW.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show l2route evpn mac all vni 10110` показує `0050.56bb.0201 -> 10.100.100.1` на `ALPHA-LEAF-101`, `-> 10.200.100.1` на `ALPHA-BGW-01` і `-> 10.200.2.201` на `BETA-BGW-01`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #04: Віддалена маршрутизація Symmetric IRB між підмережами (DC-ALPHA VLAN 110 -> DC-BETA VLAN 211)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP`.',
            '3. **VLAN і VNI**: Вхід `VLAN 110` (`L2VNI 10110`) -> Транзит `L3VNI 50100` (усі 3 VXLAN тунелі) -> Вихід `VLAN 211` (`L2VNI 10211`, нерозтягнутий).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`, Virtual RMAC `0200.6464.0001`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A` / `DCI-CARRIER-B` (UDP 4789 `10.100.100.1 -> 10.200.100.1`).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`, Virtual RMAC `0200.c8c8.0001`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`, RMAC `0020.0200.0201`).',
            '9. **Залежності Control Plane**: `BETA-LEAF-201` експортує Type-5 `10.20.211.0/24` і Type-2 `/32` `10.20.211.51` (`RT 65000:50100`). `BETA-BGW` реоригінує з NH `10.200.100.1` + RMAC `0200.c8c8.0001`; `ALPHA-BGW` реоригінує в `DC-ALPHA` з NH `10.100.100.1` + RMAC `0200.6464.0001`. `VLAN 211` НЕ розтягнуто через DCI.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: `ALPHA-LEAF-101` зменшує внутрішній TTL (-1) на Anycast GW (`2020.0000.00aa`). Seg 1 (`10.100.2.101 -> 10.100.100.1`, `VNI 50100`, внутрішній `DMAC 0200.6464.0001`) термінується на `ALPHA-BGW`. Seg 2 (`10.100.100.1 -> 10.200.100.1`, `VNI 50100`, `DMAC 0200.c8c8.0001`) на `BETA-BGW`. Seg 3 (`10.200.100.1 -> 10.200.2.201`, `VNI 50100`, `DMAC 0020.0200.0201`) на `BETA-LEAF-201`.',
            '11. **Пошук пересилання**: Кожен VTEP термінує VXLAN, звіряє внутрішній `DMAC == власний RMAC`, виконує L3 FIB пошук у `TENANT-ERP` (`L3VNI 50100`), переписує SMAC/DMAC на RMAC наступного VTEP, а `BETA-LEAF-201` маршрутизує в локальний `Vlan211` (`DMAC 0050.56bb.0211`).',
            '12. **Зворотний шлях**: `BETA-LEAF-201` маршрутизує на локальному Anycast GW `10.20.211.1` у `L3VNI 50100` -> `BETA-BGW` VIP -> DCI -> `ALPHA-BGW` VIP -> `ALPHA-LEAF-101` (`VLAN 110`).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show ip route 10.20.211.0/24 vrf TENANT-ERP` на `ALPHA-LEAF-101` показує `segid: 50100`, `tunnelid: 0x0a646401` (`10.100.100.1`), `RMAC: 0200.6464.0001`.'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Перед перевіркою Packet Walks #01–#04 у продакшені ніколи не запускайте тестові `ping`/`traceroute` із VRF `default` замість `vrf TENANT-ERP` та активного клієнтського SVI, інакше перевірятимете андерлей замість оверлею.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час діагностичних захватів трафіку (`ethanalyzer` або SPAN) на `ALPHA-BGW-01` для аналізу заголовків VXLAN обмежуйте фільтр (`udp port 4789`) і лічильник (`limit-captured-frames 200`); одразу вимикайте `no monitor session`, якщо CPU control plane зростає.'
        }
      ],
      cliTitles: [
        'Перевірка прямих Leaf next-hop (Walk #01/#02) проти BGW VIP next-hop (Walk #03/#04) (Simulated evidence)',
        'Інспекція апаратного RMAC BGW та програмування Multi-Site тунелів на ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Walks #01/#02 вказують прямо на `10.100.2.102`/`10.100.2.103`, тоді як Walks #03/#04 вказують на `10.100.100.1` на `ALPHA-LEAF-101` і `10.200.100.1` на `ALPHA-BGW-01`, із `L2VNI 10110` для Walk #03 та `L3VNI 50100` для Walk #04.',
      comparisonTable: {
        title: 'Зведення архітектури штатних Packet Walks #01–#04',
        headers: ['Walk ID', 'Межа шляху', 'Сегменти інкапсуляції', 'Використаний VNI', 'Участь BGW?'],
        rows: [
          ['Walk #01', 'DC-ALPHA `10.10.110.21 -> .22`', '1 (`10.100.2.101 -> .102`)', '`10110` (L2VNI)', 'Ні (прямий Leaf)'],
          ['Walk #02', 'DC-ALPHA `10.10.110.21 -> 10.10.111.31`', '1 (`10.100.2.101 -> .103`)', '`50100` (L3VNI)', 'Ні (прямий Leaf)'],
          ['Walk #03', 'DC-ALPHA `10.10.110.21` -> DC-BETA `.51`', '3 (`Leaf -> BGW -> BGW -> Leaf`)', '`10110` (L2VNI)', 'Так (L2 Bridge)'],
          ['Walk #04', 'DC-ALPHA `10.10.110.21` -> DC-BETA `10.20.211.51`', '3 (`Leaf -> BGW -> BGW -> Leaf`)', '`50100` (L3VNI)', 'Так (L3 Route)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Внутрішньомайданчиковий IRB-трафік Walk #02 губиться між `ALPHA-LEAF-101` і `ALPHA-LEAF-103`, тоді як L2-трафік Walk #01 працює',
          causes: [
            'На `ALPHA-LEAF-103` відсутній або вимкнений `vlan 501` (`vn-segment 50100`) чи `interface vlan501` (`ip forward`).',
            'У `interface nve1` пропущено `member vni 50100 associate-vrf`.'
          ],
          resolution: [
            'Перевірте `show nve vni 50100` та `show interface vlan501` на `ALPHA-LEAF-101` і `ALPHA-LEAF-103`.',
            'Відновіть привʼязку L3VNI VLAN/SVI/NVE і перевірте `show ip route 10.10.111.31 vrf TENANT-ERP`.'
          ]
        },
        {
          symptom: 'У Walk #04 трафік L3VNI залишає `ALPHA-BGW-01` до `BETA-BGW-01` (`10.200.100.1`), але `BETA-BGW-01` відкидає пакет після декапсуляції',
          causes: [
            'Перезапис внутрішнього DMAC на `ALPHA-BGW-01` використав застарілий RMAC замість поточного Virtual RMAC `BETA-BGW` (`0200.c8c8.0001`).',
            'Або на `BETA-BGW-01` не налаштовано `vrf context TENANT-ERP` (`vni 50100`).'
          ],
          resolution: [
            'Перевірте `Router MAC` Extended Community у `show bgp l2vpn evpn 10.20.211.0/24` на `ALPHA-BGW-01` і звірте з `show nve vrf TENANT-ERP` на `BETA-BGW-01`.',
            'Виконайте мʼяке оновлення BGP (`clear bgp l2vpn evpn * soft in`) після виправлення узгодженості Virtual-RMAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як із таблиці маршрутизації `ALPHA-LEAF-101` миттєво визначити, чи йде потік за Walk #02 (Same-Site), чи за Walk #04 (Inter-Site)?',
          a: 'B1-B2: Локальні маршрути вказують на VTEP IP іншого Leaf (`10.100.2.103`), а міжмайданчикові — на локальний BGW VIP (`10.100.100.1`). Деталі Senior: `show ip route <dst> vrf TENANT-ERP` виводить рекурсивний `tunnelid` і `segid: 50100`. Якщо `tunnelid` веде на `10.100.2.102..104`, пакет іде прямо Leaf-to-Leaf через Spine ECMP; якщо на `10.100.100.1`, він входить у конвеєр BGW. Уточнення: Який RMAC видно на Leaf у Walk #04? Virtual RMAC `ALPHA-BGW` (`0200.6464.0001`), ніколи не RMAC `BETA-LEAF-201`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому в Packet Walk #03 (`VLAN 110` розтягнутий між `DC-ALPHA` та `DC-BETA`) `ALPHA-BGW-01` усе одно декапсулює і реінкапсулює пакет, попри незмінний VNI (`10110`)?',
          a: 'B1-B2: Внутрішній VTEP IP фабрики та зовнішній DCI VIP належать різним доменам маршрутизації, тому зовнішній заголовок треба переписати. Деталі Senior: `ALPHA-LEAF-101` не бачить `10.200.2.201` і шле на `10.100.100.1`. `ALPHA-BGW-01` знімає заголовок VXLAN фабрики, шукає MAC у `L2VNI 10110` (із вказівкою на `10.200.100.1`) та створює новий зовнішній VXLAN-пакет від `10.100.100.1` до `10.200.100.1` через DCI. Уточнення: Чи змінюються внутрішні SMAC/DMAC у Walk #03? Ні, вони лишаються `0050.56aa.0101 -> 0050.56bb.0201`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чим у Packet Walk #04 (`10.10.110.21 -> 10.20.211.51`) декремент внутрішнього IP TTL відрізняється від Walk #03 (`10.10.110.21 -> 10.10.110.51`)?',
          a: 'B1-B2: Walk #04 маршрутизується на L3 і зменшує внутрішній TTL на кожному L3-вузлі VTEP, тоді як Walk #03 комутується на L2 зі збереженням TTL. Деталі Senior: У Walk #04 (`L3VNI 50100`) кожен VTEP, що виконує L3 VRF IP-пошук (`ALPHA-LEAF-101`, `ALPHA-BGW`, `BETA-BGW`, `BETA-LEAF-201`), зменшує внутрішній TTL на 1 (разом `TTL - 4`), тоді як спайни та DCI-маршрутизатори зменшують лише зовнішній TTL VXLAN. У Walk #03 (`L2VNI 10110`) внутрішній TTL не змінюється. Уточнення: Як перевірити ці L3 оверлейні хопи? `traceroute 10.20.211.51 vrf TENANT-ERP` покаже саме вузли оверлейної маршрутизації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому EuroForge тримає `VLAN 211` (`10.20.211.0/24`) нерозтягнутим (Walk #04), замість розтягувати кожну підмережу як `VLAN 110` (Walk #03)?',
          a: 'B1-B2: Локальні підмережі прибирають міжмайданчиковий broadcast/ARP трафік і скорочують MAC-таблиці на кожному Leaf. Деталі Senior: Розтягнуті L2VNI вимагають стану Type-2 MAC/IP і Type-3 IMET у всіх майданчиках та піддають DCI ризику BUM-штормів чи L2-петель. Розділення `VLAN 111` у `DC-ALPHA` та `VLAN 211` у `DC-BETA` із маршрутизацією виключно через `L3VNI 50100` мінімізує шум control plane та ізолює L2-збої одним ЦОД. Уточнення: Коли виправдане розтягування `VLAN 110`? Лише для старих кластерів або живого міжмайданчикового vMotion без зміни IP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка базових EuroForge Packet Walks #01–#04',
        objectives: [
          'Підтвердити пряме Leaf-to-Leaf розвʼязання VTEP для внутрішніх Walks #01 та #02',
          'Перевірити ланцюжок BGW VIP, збереження VNI (#03) і перезапис RMAC (#04) через DCI'
        ],
        steps: [
          'Виконайте `show l2route evpn mac-ip all vni 10110` на `ALPHA-LEAF-101` і розмежуйте локальні (`10.100.2.*`) та віддалені (`10.100.100.1`) next-hop.',
          'Зніміть `show forwarding ipv4 route 10.20.211.51 vrf TENANT-ERP` на `ALPHA-LEAF-101`, `ALPHA-BGW-01` і `BETA-BGW-01` для перевірки трихопового ланцюжка RMAC.',
          'Підтвердьте, що лічильники `ALPHA-BGW-01` лишаються незмінними під час обміну `10.10.110.21 <-> 10.10.110.22`.'
        ]
      }
    },
    {
      title: 'Multi-Site Packet Walks #01–#04: lokalny L2/IRB vs rozciągnięty L2VNI i L3VNI',
      designBrief:
        'Prześledź krok po kroku bazowe ścieżki EuroForge Packet Walks #01–#04: potwierdź brak udziału BGW dla lokalnych przepływów L2 i IRB wobec 3-tunelowego potoku BGW dla rozciągniętego L2VNI 10110 i symetrycznego L3VNI 50100.',
      overview:
        'Przed diagnozowaniem awarii architekt musi bezbłędnie czytać nagłówki pakietów w trzech domenach EuroForge (`DC-ALPHA`, `DCI-CARRIER-A/B`, `DC-BETA`). Packet Walks **#01** i **#02** utrwalają złotą zasadę ruchu lokalnego: ruch między dwoma przełącznikami Leaf w `DC-ALPHA` **nigdy** nie zawraca przez `ALPHA-BGW-01/02`. Packet Walks **#03** i **#04** zestawiają dwa podstawowe tryby przekazywania międzyośrodkowego: rozciągnięty bridging `L2VNI 10110` oraz symetryczny routing IRB w `L3VNI 50100`.',
      keyConcepts: [
        {
          term: 'Złota zasada: przepływy wewnątrzośrodkowe nigdy nie przechodzą przez BGW',
          detail: 'W Walks #01 i #02 `ALPHA-LEAF-101` otrzymuje bezpośrednie trasy EVPN Type-2/Type-5 z `ALPHA-SPINE-101/102` wskazujące na `10.100.2.102`, całkowicie omijając `ALPHA-BGW-01/02`.'
        },
        {
          term: 'Pojedynczy tunel fabryki vs trzysegmentowe zszycie wieloośrodkowe',
          detail: 'Ruch lokalny używa 1 tunelu VXLAN (`10.100.2.101 -> 10.100.2.102`). Ruch międzyośrodkowy w Walks #03 i #04 pokonuje 3 kolejne tunele (`Leaf -> ALPHA-BGW VIP`, `ALPHA-BGW VIP -> BETA-BGW VIP`, `BETA-BGW VIP -> BETA-LEAF`).'
        },
        {
          term: 'Zachowanie VNI vs łańcuchowanie RMAC',
          detail: 'Walk #03 utrzymuje `L2VNI 10110` oraz adresy MAC hostów we wszystkich 3 tunelach; Walk #04 przechodzi na `L3VNI 50100` na wejściowym Leaf i przepisuje wewnętrzne RMAC na każdym VTEP.'
        },
        {
          term: 'Lokalne przechwytywanie przez Anycast Gateway',
          detail: 'W Walks #02 i #04 `ALPHA-LEAF-101` lokalnie obsługuje bramę hosta (`10.10.110.1`, MAC `2020.0000.00aa`), dzięki czemu routing L3 następuje natychmiast na wejściu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #01: Lokalny bridging L2 w ośrodku (DC-ALPHA VLAN 110 -> VLAN 110, bez BGW)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.110.22` (`0050.56aa.0102`, `DC-ALPHA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (wyłącznie przełączanie L2; SVI `Vlan110` należy do tego VRF).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 110` -> `L2VNI 10110` -> Wyjście `VLAN 110`.',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (VTEP `10.100.2.101`, Eth1/10).',
            '5. **Lokalny BGW**: **Brak** — ruch wewnątrzośrodkowy NIE MOŻE zawracać przez `ALPHA-BGW-01/02`.',
            '6. **Transport DCI**: **Brak** (pozostaje wyłącznie w underlay Spine-Leaf `DC-ALPHA`).',
            '7. **Zdalny BGW**: **Brak**.',
            '8. **Leaf wyjściowy**: `ALPHA-LEAF-102` (VTEP `10.100.2.102`, Eth1/10).',
            '9. **Zależności Control Plane**: `ALPHA-LEAF-102` ogłasza EVPN Type-2 (`0050.56aa.0102` + `10.10.110.22`, NH `10.100.2.102`, RT `65000:10110`) przez RR `ALPHA-SPINE-101/102`; `suppress-arp` odpowiada lokalnie na `ALPHA-LEAF-101`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Oryginalna ramka L2 (`SMAC 0050.56aa.0101`, `DMAC 0050.56aa.0102`, `IP 10.10.110.21 -> 10.10.110.22`) enkapsulowana raz w VXLAN (`Outer Src 10.100.2.101`, `Outer Dst 10.100.2.102`, `UDP 4789`, `VNI 10110`). Spine przekazuje po zewnętrznym IP; `ALPHA-LEAF-102` dekapsuluje.',
            '11. **Lookup przekazywania**: `ALPHA-LEAF-101` sprawdza MAC w BD `110` -> kieruje na NVE peer `10.100.2.102`; `ALPHA-LEAF-102` dekapsuluje i wyszukuje MAC w BD `110` -> lokalny port `Eth1/10`. Wewnętrzny TTL bez zmian.',
            '12. **Ścieżka powrotna**: Symetryczny bezpośredni tunel VXLAN `10.100.2.102 -> 10.100.2.101` przez Spine `DC-ALPHA` (ECMP na `ALPHA-SPINE-101/102`), zero udziału BGW.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show l2route evpn mac all vni 10110` na `ALPHA-LEAF-101` pokazuje `0050.56aa.0102` przez `10.100.2.102`; `show bgp l2vpn evpn 0050.56aa.0102` potwierdza NH `10.100.2.102` (nie `10.100.100.1`).'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #02: Lokalny routing Symmetric IRB w ośrodku (DC-ALPHA VLAN 110 -> VLAN 111, bez BGW)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.111.31` (`0050.56aa.0111`, `DC-ALPHA`).',
            '2. **Tenant VRF**: `TENANT-ERP`.',
            '3. **VLAN-y i VNI**: Wejście `VLAN 110` (`L2VNI 10110`) -> Tranzyt `L3VNI 50100` (`VLAN 501`) -> Wyjście `VLAN 111` (`L2VNI 10111`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (VTEP `10.100.2.101`).',
            '5. **Lokalny BGW**: **Brak** — ruch wewnątrzośrodkowy NIE MOŻE zawracać przez `ALPHA-BGW-01/02`.',
            '6. **Transport DCI**: **Brak**.',
            '7. **Zdalny BGW**: **Brak**.',
            '8. **Leaf wyjściowy**: `ALPHA-LEAF-103` (VTEP `10.100.2.103`).',
            '9. **Zależności Control Plane**: Oba Leaf współdzielą Anycast GW MAC `2020.0000.00aa` (`10.10.110.1` / `10.10.111.1`). `ALPHA-LEAF-103` ogłasza `/32` Type-2 (`10.10.111.31`, RMAC `0010.0100.0103`, RT `65000:50100`) i `/24` Type-5 (`10.10.111.0/24`) przez `ALPHA-SPINE-101/102`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Host wysyła na `DMAC 2020.0000.00aa`. `ALPHA-LEAF-101` zmniejsza TTL (-1), przepisuje wewnętrzny `SMAC = ALPHA-LEAF-101 RMAC (0010.0100.0101)`, `DMAC = ALPHA-LEAF-103 RMAC (0010.0100.0103)` i enkapsuluje raz (`Outer Src 10.100.2.101`, `Outer Dst 10.100.2.103`, `VNI 50100`). `ALPHA-LEAF-103` kończy VXLAN.',
            '11. **Lookup przekazywania**: `ALPHA-LEAF-101` trasuje w `TENANT-ERP` FIB (`10.10.111.31/32 -> 10.100.2.103`, `segid 50100`). `ALPHA-LEAF-103` widzi wewnętrzny `DMAC == własny RMAC`, trasuje do `Vlan111`, rozwiązuje ARP dla `10.10.111.31` i wpisuje `SMAC = 2020.0000.00aa`, `DMAC = 0050.56aa.0111`.',
            '12. **Ścieżka powrotna**: Symetryczny bezpośredni tunel `10.100.2.103 -> 10.100.2.101` w `L3VNI 50100`, z pominięciem BGW.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show ip route 10.10.111.31 vrf TENANT-ERP` na `ALPHA-LEAF-101` pokazuje `segid: 50100`, `tunnelid: 0x0a640267` (`10.100.2.103`) i `RMAC 0010.0100.0103`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #03: Zdalny bridging rozciągniętego L2VNI (DC-ALPHA VLAN 110 -> DC-BETA VLAN 110)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.110.51` (`0050.56bb.0201`, `DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (tryb mostu L2 w rozciągniętym `VLAN 110`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 110` -> `L2VNI 10110` (zachowane w 3 tunelach) -> Wyjście `VLAN 110`.',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01` lub `ALPHA-BGW-02` (Anycast VIP `10.100.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A` / `DCI-CARRIER-B` (underlay L3 IP przenoszący UDP 4789 między `10.100.100.1` i `10.200.100.1`).',
            '7. **Zdalny BGW**: `BETA-BGW-01` lub `BETA-BGW-02` (Anycast VIP `10.200.100.1`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Zależności Control Plane**: `BETA-LEAF-201` ogłasza Type-2 (`0050.56bb.0201`, `10.10.110.51`, NH `10.200.2.201`). `BETA-BGW` reoryginuje na DCI z NH `10.200.100.1` (`RT 65000:10110`); `ALPHA-BGW` reoryginuje do `DC-ALPHA` z NH `10.100.100.1`. `multisite ingress-replication` aktywne na `member vni 10110`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Wewnętrzny L2 (`0050.56aa.0101 -> 0050.56bb.0201`, TTL bez zmian) pozostaje nietknięty. Seg 1 (`10.100.2.101 -> 10.100.100.1`, VNI `10110`) kończy się na `ALPHA-BGW`. Seg 2 (`10.100.100.1 -> 10.200.100.1`, VNI `10110`) na `BETA-BGW`. Seg 3 (`10.200.100.1 -> 10.200.2.201`, VNI `10110`) na `BETA-LEAF-201`.',
            '11. **Lookup przekazywania**: Każdy węzeł VTEP (`ALPHA-LEAF-101`, `ALPHA-BGW`, `BETA-BGW`, `BETA-LEAF-201`) przeszukuje tablicę MAC w BD/VNI `10110`, kierując do kolejnego VTEP lub portu hosta.',
            '12. **Ścieżka powrotna**: `BETA-LEAF-201` -> `BETA-BGW` VIP (`10.200.100.1`) -> DCI -> `ALPHA-BGW` VIP (`10.100.100.1`) -> `ALPHA-LEAF-101` (`10.100.2.101`) z użyciem ECMP między parami BGW.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show l2route evpn mac all vni 10110` pokazuje `0050.56bb.0201 -> 10.100.100.1` na `ALPHA-LEAF-101`, `-> 10.200.100.1` na `ALPHA-BGW-01` i `-> 10.200.2.201` na `BETA-BGW-01`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #04: Zdalny routing Symmetric IRB między podsieciami (DC-ALPHA VLAN 110 -> DC-BETA VLAN 211)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP`.',
            '3. **VLAN-y i VNI**: Wejście `VLAN 110` (`L2VNI 10110`) -> Tranzyt `L3VNI 50100` (wszystkie 3 tunele VXLAN) -> Wyjście `VLAN 211` (`L2VNI 10211`, nierozciągnięty).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`, Virtual RMAC `0200.6464.0001`).',
            '6. **Transport DCI**: `DCI-CARRIER-A` / `DCI-CARRIER-B` (UDP 4789 `10.100.100.1 -> 10.200.100.1`).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`, Virtual RMAC `0200.c8c8.0001`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (`10.200.2.201`, RMAC `0020.0200.0201`).',
            '9. **Zależności Control Plane**: `BETA-LEAF-201` eksportuje Type-5 `10.20.211.0/24` i Type-2 `/32` `10.20.211.51` (`RT 65000:50100`). `BETA-BGW` reoryginuje z NH `10.200.100.1` + RMAC `0200.c8c8.0001`; `ALPHA-BGW` reoryginuje do `DC-ALPHA` z NH `10.100.100.1` + RMAC `0200.6464.0001`. `VLAN 211` NIE jest rozciągnięty przez DCI.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: `ALPHA-LEAF-101` zmniejsza wewnętrzny TTL (-1) na Anycast GW (`2020.0000.00aa`). Seg 1 (`10.100.2.101 -> 10.100.100.1`, `VNI 50100`, wewnętrzny `DMAC 0200.6464.0001`) kończy na `ALPHA-BGW`. Seg 2 (`10.100.100.1 -> 10.200.100.1`, `VNI 50100`, `DMAC 0200.c8c8.0001`) na `BETA-BGW`. Seg 3 (`10.200.100.1 -> 10.200.2.201`, `VNI 50100`, `DMAC 0020.0200.0201`) na `BETA-LEAF-201`.',
            '11. **Lookup przekazywania**: Każdy VTEP kończy VXLAN, dopasowuje wewnętrzny `DMAC == własny RMAC`, wykonuje lookup L3 FIB w `TENANT-ERP` (`L3VNI 50100`), przepisuje SMAC/DMAC na RMAC kolejnego VTEP, a `BETA-LEAF-201` trasuje do lokalnego `Vlan211` (`DMAC 0050.56bb.0211`).',
            '12. **Ścieżka powrotna**: `BETA-LEAF-201` trasuje na lokalnym Anycast GW `10.20.211.1` do `L3VNI 50100` -> `BETA-BGW` VIP -> DCI -> `ALPHA-BGW` VIP -> `ALPHA-LEAF-101` (`VLAN 110`).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show ip route 10.20.211.0/24 vrf TENANT-ERP` na `ALPHA-LEAF-101` pokazuje `segid: 50100`, `tunnelid: 0x0a646401` (`10.100.100.1`), `RMAC: 0200.6464.0001`.'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Przed weryfikacją Packet Walks #01–#04 w produkcji nigdy nie uruchamiaj sond `ping`/`traceroute` z VRF `default` zamiast jawnego `vrf TENANT-ERP` oraz aktywnego interfejsu źródłowego najemcy, w przeciwnym razie przetestujesz underlay zamiast overlay.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Podczas diagnostycznych przechwytywań ruchu (`ethanalyzer` lub SPAN) na `ALPHA-BGW-01` do inspekcji nagłówków VXLAN stosuj ścisły filtr (`udp port 4789`) i limit (`limit-captured-frames 200`); natychmiast wyłącz `no monitor session`, gdy obciążenie CPU control plane rośnie.'
        }
      ],
      cliTitles: [
        'Weryfikacja bezpośrednich next-hopów Leaf (Walk #01/#02) vs BGW VIP next-hopów (Walk #03/#04) (Simulated evidence)',
        'Inspekcja sprzętowego RMAC BGW i programowania tuneli Multi-Site na ALPHA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Walks #01/#02 rozwiązują się bezpośrednio na `10.100.2.102`/`10.100.2.103`, natomiast Walks #03/#04 wskazują na `10.100.100.1` na `ALPHA-LEAF-101` i `10.200.100.1` na `ALPHA-BGW-01`, z `L2VNI 10110` dla Walk #03 oraz `L3VNI 50100` dla Walk #04.',
      comparisonTable: {
        title: 'Podsumowanie architektury bazowych Packet Walks #01–#04',
        headers: ['Walk ID', 'Zakres ścieżki', 'Segmenty enkapsulacji', 'Użyte VNI', 'Udział BGW?'],
        rows: [
          ['Walk #01', 'DC-ALPHA `10.10.110.21 -> .22`', '1 (`10.100.2.101 -> .102`)', '`10110` (L2VNI)', 'Nie (bezpośredni Leaf)'],
          ['Walk #02', 'DC-ALPHA `10.10.110.21 -> 10.10.111.31`', '1 (`10.100.2.101 -> .103`)', '`50100` (L3VNI)', 'Nie (bezpośredni Leaf)'],
          ['Walk #03', 'DC-ALPHA `10.10.110.21` -> DC-BETA `.51`', '3 (`Leaf -> BGW -> BGW -> Leaf`)', '`10110` (L2VNI)', 'Tak (L2 Bridge)'],
          ['Walk #04', 'DC-ALPHA `10.10.110.21` -> DC-BETA `10.20.211.51`', '3 (`Leaf -> BGW -> BGW -> Leaf`)', '`50100` (L3VNI)', 'Tak (L3 Route)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wewnątrzośrodkowy ruch IRB Walk #02 ginie między `ALPHA-LEAF-101` i `ALPHA-LEAF-103`, podczas gdy ruch L2 Walk #01 działa',
          causes: [
            'Na `ALPHA-LEAF-103` brakuje lub wyłączony jest `vlan 501` (`vn-segment 50100`) bądź `interface vlan501` (`ip forward`).',
            'Brak `member vni 50100 associate-vrf` pod `interface nve1`.'
          ],
          resolution: [
            'Sprawdź `show nve vni 50100` oraz `show interface vlan501` na `ALPHA-LEAF-101` i `ALPHA-LEAF-103`.',
            'Przywróć brakujące powiązanie L3VNI VLAN/SVI/NVE i ponownie zweryfikuj `show ip route 10.10.111.31 vrf TENANT-ERP`.'
          ]
        },
        {
          symptom: 'W Walk #04 ruch L3VNI wychodzi z `ALPHA-BGW-01` do `BETA-BGW-01` (`10.200.100.1`), lecz `BETA-BGW-01` odrzuca pakiet po dekapsulacji',
          causes: [
            'Przepisanie wewnętrznego DMAC na `ALPHA-BGW-01` użyło przestarzałego RMAC zamiast aktualnego Virtual RMAC `BETA-BGW` (`0200.c8c8.0001`).',
            'Lub na `BETA-BGW-01` brakuje `vrf context TENANT-ERP` (`vni 50100`).'
          ],
          resolution: [
            'Zweryfikuj `Router MAC` Extended Community w `show bgp l2vpn evpn 10.20.211.0/24` na `ALPHA-BGW-01` i porównaj z `show nve vrf TENANT-ERP` na `BETA-BGW-01`.',
            'Wykonaj miękkie odświeżenie BGP (`clear bgp l2vpn evpn * soft in`) po naprawieniu spójności Virtual-RMAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak na podstawie tablicy routingu `ALPHA-LEAF-101` od razu rozpoznać, czy ruch podąża ścieżką Walk #02 (Same-Site) czy Walk #04 (Inter-Site)?',
          a: 'B1-B2: Trasy lokalne wskazują VTEP IP innego Leaf (`10.100.2.103`), a międzyośrodkowe — lokalny BGW VIP (`10.100.100.1`). Szczegóły Senior: `show ip route <dst> vrf TENANT-ERP` wyświetla rekurencyjny `tunnelid` i `segid: 50100`. Gdy `tunnelid` wskazuje `10.100.2.102..104`, ruch biegnie wprost Leaf-to-Leaf przez Spine ECMP; gdy `10.100.100.1`, wchodzi w potok BGW. Uzupełnienie: Jaki RMAC widać na Leaf w Walk #04? Virtual RMAC `ALPHA-BGW` (`0200.6464.0001`), nigdy RMAC `BETA-LEAF-201`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w Packet Walk #03 (`VLAN 110` rozciągnięty między `DC-ALPHA` i `DC-BETA`) `ALPHA-BGW-01` nadal dekapsuluje i re-enkapsuluje pakiet, mimo że VNI (`10110`) pozostaje takie samo?',
          a: 'B1-B2: Wewnętrzny VTEP IP fabryki i zewnętrzny DCI VIP należą do osobnych domen routingu, więc zewnętrzny nagłówek musi zostać przepisany. Szczegóły Senior: `ALPHA-LEAF-101` nie osiąga `10.200.2.201` bezpośrednio i wysyła do `10.100.100.1`. `ALPHA-BGW-01` zdejmuje nagłówek VXLAN fabryki, sprawdza MAC w `L2VNI 10110` (kierując do `10.200.100.1`) i buduje nowy zewnętrzny pakiet VXLAN z `10.100.100.1` do `10.200.100.1` przez DCI. Uzupełnienie: Czy wewnętrzne SMAC/DMAC zmieniają się w Walk #03? Nie, pozostają `0050.56aa.0101 -> 0050.56bb.0201`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czym w Packet Walk #04 (`10.10.110.21 -> 10.20.211.51`) dekrementacja wewnętrznego IP TTL różni się od Walk #03 (`10.10.110.21 -> 10.10.110.51`)?',
          a: 'B1-B2: Walk #04 jest trasowany w warstwie 3 i zmniejsza wewnętrzny TTL na każdym etapie routingu VTEP, podczas gdy Walk #03 jest mostkowany w warstwie 2 bez zmiany TTL. Szczegóły Senior: W Walk #04 (`L3VNI 50100`) każdy VTEP wykonujący lookup L3 VRF IP (`ALPHA-LEAF-101`, `ALPHA-BGW`, `BETA-BGW`, `BETA-LEAF-201`) zmniejsza wewnętrzny TTL o 1 (łącznie `TTL - 4`), natomiast Spine i routery DCI zmniejszają tylko zewnętrzny TTL VXLAN. W Walk #03 (`L2VNI 10110`) wewnętrzny TTL pozostaje nietknięty. Uzupełnienie: Jak zweryfikować te skoki L3? `traceroute 10.20.211.51 vrf TENANT-ERP` ujawni właśnie etapy routingu overlay.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego EuroForge utrzymuje `VLAN 211` (`10.20.211.0/24`) jako nierozciągnięty (Walk #04), zamiast rozciągać każdą podsieć tak jak `VLAN 110` (Walk #03)?',
          a: 'B1-B2: Lokalne podsieci eliminują ruch broadcast/ARP między ośrodkami i zmniejszają rozmiar tablic MAC na każdym Leaf. Szczegóły Senior: Rozciągnięte L2VNI wymagają wpisów Type-2 MAC/IP i Type-3 IMET we wszystkich lokalizacjach oraz narażają DCI na burze BUM lub pętle L2. Odizolowanie `VLAN 111` w `DC-ALPHA` i `VLAN 211` w `DC-BETA` z komunikacją wyłącznie po `L3VNI 50100` minimalizuje szum control plane i zamyka awarie L2 w jednym DC. Uzupełnienie: Kiedy rozciąganie `VLAN 110` jest uzasadnione? Tylko dla starszych klastrów L2 lub migracji vMotion na żywo bez zmiany IP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja bazowych EuroForge Packet Walks #01–#04',
        objectives: [
          'Potwierdzić bezpośrednie rozwiązywanie VTEP Leaf-to-Leaf dla lokalnych Walks #01 i #02',
          'Zweryfikować łańcuchowanie BGW VIP, zachowanie VNI (#03) i przepisywanie RMAC (#04) przez DCI'
        ],
        steps: [
          'Uruchom `show l2route evpn mac-ip all vni 10110` na `ALPHA-LEAF-101` i rozdziel next-hopy lokalne (`10.100.2.*`) od zdalnych (`10.100.100.1`).',
          'Zapisz `show forwarding ipv4 route 10.20.211.51 vrf TENANT-ERP` na `ALPHA-LEAF-101`, `ALPHA-BGW-01` i `BETA-BGW-01`, aby potwierdzić trójskokowy łańcuch RMAC.',
          'Potwierdź, że liczniki `ALPHA-BGW-01` nie rosną podczas wymiany `10.10.110.21 <-> 10.10.110.22`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. ms5d2c-fwd-walks-05-to-08
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-walks-05-to-08',
    {
      title: 'Multi-Site Packet Walks #05–#08: спільні сервіси, NGFW, корпоративний WAN і віддалений Active App',
      designBrief:
        'Простежте сервісні Multi-Site Packet Walks #05–#08: між-VRF спільні сервіси (`L3VNI 50900`), інсерцію stateful NGFW через Service Leaf (`FW-ALPHA-HA`), корпоративний WAN (`WAN-RTR-ALPHA`) та трафік до активного застосунку у віддаленому ЦОД.',
      overview:
        'Виробничий трафік EuroForge постійно перетинає межі VRF, фаєрволів та WAN поверх мультисайтових тунелів DCI. Packet Walks **#05–#08** описують чотири сервісні сценарії: **#05** (клієнт `DC-BETA` звертається до `TENANT-SHARED` DNS `10.90.0.53` у `DC-ALPHA`), **#06** (`TENANT-OT-WMS` у `DC-ALPHA` через `FW-ALPHA-HA` до `TENANT-ERP` у `DC-BETA`), **#07** (корпоративний WAN `172.16.50.10` до `DC-BETA` через `WAN-RTR-ALPHA`) та **#08** (клієнт `DC-ALPHA` до активного застосунку в `DC-BETA` при пасивному `DR-GAMMA`).',
      keyConcepts: [
        {
          term: 'Апаратний між-VRF витік через DCI (`L3VNI 50900`)',
          detail: 'У Walk #05 `BETA-LEAF-201` імпортує `10.90.0.53/32` із `TENANT-SHARED` (`65000:50900`) у `TENANT-ERP`, тому транзит через DCI відбувається напряму в `L3VNI 50900` до `ALPHA-BGW` та `ALPHA-LEAF-104` без фаєрвола.'
        },
        {
          term: 'Проходження через Service-Leaf NGFW перед транзитом DCI',
          detail: 'У Walk #06 `ALPHA-LEAF-101` (`TENANT-OT-WMS` `L3VNI 50200`) передає потік на `ALPHA-LEAF-103` (`FW-ALPHA-HA`), виводить у VRF-Lite на `FW-ALPHA-HA`, приймає назад у `TENANT-ERP` (`L3VNI 50100`) і відправляє через `ALPHA-BGW -> DCI -> BETA-BGW -> BETA-LEAF-201`.'
        },
        {
          term: 'Точка входу корпоративного WAN і транзитний шлях DCI',
          detail: 'У Walk #07 `WAN-RTR-ALPHA` вводить `172.16.50.0/24` на `ALPHA-LEAF-103` (`TENANT-ERP`). При зверненні філії до `DC-BETA` через `WAN-RTR-ALPHA` (наприклад, під час робіт на `WAN-RTR-BETA`) `ALPHA-LEAF-103` інкапсулює пакет у `L3VNI 50100` через DCI.'
        },
        {
          term: 'Активний застосунок у віддаленому ЦОД і пасивний DR-GAMMA',
          detail: 'У Walk #08 активні сервери працюють у `DC-BETA` (`10.20.211.60`), тоді як `DR-GAMMA` (`site 300`) тримає резервні вузли з нижчим пріоритетом, утримуючи весь трафік `DC-ALPHA -> DC-BETA` на `DCI-CARRIER-A/B`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #05: Віддалені спільні сервіси (DC-BETA ERP -> DC-ALPHA TENANT-SHARED DNS)',
          detail: [
            '1. **Джерело / Призначення**: `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`) -> `10.90.0.53` (`0050.56aa.0953`, `DC-ALPHA`, `TENANT-SHARED` Core DNS).',
            '2. **Tenant VRF**: Вхідний VRF `TENANT-ERP` (`BETA-LEAF-201`) -> Витік у `TENANT-SHARED` (`L3VNI 50900`).',
            '3. **VLAN і VNI**: Вхід `VLAN 211` (`L2VNI 10211`) -> Транзит `L3VNI 50900` (усі 3 сегменти VXLAN) -> Вихід `VLAN 900` (`L2VNI 50901`).',
            '4. **Вхідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '5. **Локальний BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`, Virtual RMAC `0200.c8c8.0001`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (`10.200.100.1 -> 10.100.100.1`, UDP 4789).',
            '7. **Віддалений BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`, Virtual RMAC `0200.6464.0001`).',
            '8. **Вихідний Leaf**: `ALPHA-LEAF-104` (`10.100.2.104`, обслуговує DNS `10.90.0.53`).',
            '9. **Залежності Control Plane**: `ALPHA-LEAF-104` експортує `10.90.0.0/24` і `/32` `10.90.0.53` з RT `65000:50900`. Обидва BGW (`ALPHA-BGW` і `BETA-BGW`) мають `TENANT-SHARED` (`vni 50900`). `BETA-LEAF-201` імпортує `65000:50900` у `TENANT-ERP` через `RM-IMPORT-SHARED`, а `ALPHA-LEAF-104` імпортує `65000:50100` (`10.20.211.0/24`) у `TENANT-SHARED` для зворотного шляху.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: `BETA-LEAF-201` перемикає VRF на запис `TENANT-SHARED` (`segid 50900`), зменшує TTL (-1), ставить DMAC `0200.c8c8.0001`. Seg 1 (`10.200.2.201 -> 10.200.100.1`, VNI `50900`) -> `BETA-BGW` -> Seg 2 (`10.200.100.1 -> 10.100.100.1`, VNI `50900`) -> `ALPHA-BGW` -> Seg 3 (`10.100.100.1 -> 10.100.2.104`, VNI `50900`) -> `ALPHA-LEAF-104` у `VLAN 900`.',
            '11. **Пошук пересилання**: Прямий апаратний L3-пошук ASIC на кожному VTEP у `L3VNI 50900` без заходу на NGFW.',
            '12. **Зворотний шлях**: `ALPHA-LEAF-104` знаходить `10.20.211.51` у `TENANT-SHARED` (імпортовано з `65000:50100`, `segid 50100`) і відповідає через `L3VNI 50100` (`ALPHA-BGW -> DCI -> BETA-BGW -> BETA-LEAF-201`).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show ip route 10.90.0.53 vrf TENANT-ERP` на `BETA-LEAF-201` виводить `segid: 50900` і `tunnelid` `10.200.100.1`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #06: Віддалений між-VRF трафік через зовнішній NGFW (DC-ALPHA OT-WMS -> FW-ALPHA-HA -> DC-BETA ERP)',
          detail: [
            '1. **Джерело / Призначення**: `10.20.210.40` (`0050.56aa.0210`, `DC-ALPHA`, `TENANT-OT-WMS`) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`).',
            '2. **Tenant VRF**: `TENANT-OT-WMS` (`L3VNI 50200`) -> `FW-ALPHA-HA` -> `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Вхід `VLAN 210` (`L2VNI 20210`) -> `L3VNI 50200` (`ALPHA-LEAF-101 -> ALPHA-LEAF-103`) -> VRF-Lite субінтерфейси (`Eth1/20.502` / `.501` на `FW-ALPHA-HA`) -> `L3VNI 50100` (через DCI) -> Вихід `VLAN 211` (`L2VNI 10211`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Service Leaf і Локальний BGW**: `ALPHA-LEAF-103` (`10.100.2.103`, VRF-Lite до `FW-ALPHA-HA`), потім `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `50100`).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Залежності Control Plane**: `FW-ALPHA-HA` анонсує `10.20.211.0/24` у `TENANT-OT-WMS` на `ALPHA-LEAF-103` (`LP 200`) та анонсує `10.20.210.0/24` у `TENANT-ERP` (`LP 200` у `DC-ALPHA` з реоригінацією в `DC-BETA`). Прямого витоку між `50200` і `50100` немає.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Seg 1 (`10.100.2.101 -> 10.100.2.103`, `VNI 50200`) декапсулюється на `ALPHA-LEAF-103` в 802.1Q транк до `FW-ALPHA-HA` (без VXLAN). Після L7-інспекції `FW-ALPHA-HA` повертає пакет у субінтерфейс `TENANT-ERP` на `ALPHA-LEAF-103`, який інкапсулює в `L3VNI 50100`: Seg 2 (`10.100.2.103 -> 10.100.100.1`) -> Seg 3 (`10.100.100.1 -> 10.200.100.1`) -> Seg 4 (`10.200.100.1 -> 10.200.2.201`).',
            '11. **Пошук пересилання**: `ALPHA-LEAF-101` маршрутизує в `TENANT-OT-WMS`; `FW-ALPHA-HA` створює TCP-сесію; `ALPHA-LEAF-103` маршрутизує в `TENANT-ERP` до `ALPHA-BGW` VIP.',
            '12. **Зворотний шлях**: **Критично**: `BETA-LEAF-201` (`TENANT-ERP`) мусить обирати маршрут `FW-ALPHA-HA` для `10.20.210.0/24` (`BETA-BGW -> DCI -> ALPHA-BGW -> ALPHA-LEAF-103`), а не `FW-BETA-HA`, щоб відповідь потрапила в активну сесію на `FW-ALPHA-HA`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show ip route 10.20.210.40 vrf TENANT-ERP` на `BETA-LEAF-201` вказує через `BETA-BGW` (`10.200.100.1`) назад у `DC-ALPHA`, а `FW-ALPHA-HA` фіксує двонапрямний трафік сесії.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #07: Корпоративний WAN до тенанта (WAN-RTR-ALPHA -> DC-BETA ERP)',
          detail: [
            '1. **Джерело / Призначення**: `172.16.50.10` (філія корпоративного WAN) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Зовнішній VRF-Lite `VLAN 3901` (`WAN-RTR-ALPHA -> ALPHA-LEAF-103`) -> `L3VNI 50100` (3 сегменти VXLAN) -> Вихід `VLAN 211` (`L2VNI 10211`).',
            '4. **Вхідний Border/Service Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`, VRF-Lite eBGP до `WAN-RTR-ALPHA`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `50100`).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Залежності Control Plane**: `ALPHA-LEAF-103` отримує `10.20.211.0/24` як EVPN Type-5 від `ALPHA-BGW`, інсталює у `TENANT-ERP` та експортує до `WAN-RTR-ALPHA` через VRF-Lite eBGP (резервно або як основний під час робіт на `WAN-RTR-BETA`).',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: `WAN-RTR-ALPHA` передає чистий IP-пакет на `ALPHA-LEAF-103`. Той інкапсулює в `L3VNI 50100` (`10.100.2.103 -> 10.100.100.1`, DMAC `0200.6464.0001`). `ALPHA-BGW` (`10.100.100.1 -> 10.200.100.1`, DMAC `0200.c8c8.0001`). `BETA-BGW` (`10.200.100.1 -> 10.200.2.201`, DMAC `0020.0200.0201`). `BETA-LEAF-201` виводить у `VLAN 211`.',
            '11. **Пошук пересилання**: Стандартний пошук FIB `TENANT-ERP` (`L3VNI 50100`) уздовж `ALPHA-LEAF-103 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`.',
            '12. **Зворотний шлях**: `BETA-LEAF-201` обирає локальний `WAN-RTR-BETA` (`LP 200`), якщо він активний, або повертає через `DC-ALPHA` (`LP 100`), якщо `WAN-RTR-BETA` вимкнено.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp ipv4 unicast 10.20.211.0/24 vrf TENANT-ERP` на `ALPHA-LEAF-103` показує походження `evpn` із `Next Hop 10.100.100.1`, анонсоване до `WAN-RTR-ALPHA`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #08: Активний застосунок у віддаленому ЦОД (Клієнт DC-ALPHA -> DC-BETA Active App, DR-GAMMA Standby)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.111.31` (`0050.56aa.0111`, Web-рівень `DC-ALPHA`) -> `10.20.211.60` (`0050.56bb.0260`, активний ERP App у `DC-BETA`; `DR-GAMMA` site `300` у резерві).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Вхід `VLAN 111` (`L2VNI 10111`, локальний для `DC-ALPHA`) -> Транзит `L3VNI 50100` -> Вихід `VLAN 211` (`L2VNI 10211`, локальний для `DC-BETA`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, ECMP між двома провайдерами).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-202` (`10.200.2.202`).',
            '9. **Залежності Control Plane**: `BETA-LEAF-202` анонсує `/32` Type-2 (`10.20.211.60`) і `/24` Type-5 (`10.20.211.0/24`). `DR-GAMMA` (`GAMMA-BGW-01/02`, VIP `10.30.100.1`) або не анонсує `10.20.211.60`, або дає довший `AS-Path` (`65300 65300`) / нижчий `LP`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: `ALPHA-LEAF-103` зменшує TTL (-1), інкапсулює на `10.100.100.1` (`VNI 50100`, DMAC `0200.6464.0001`). `ALPHA-BGW` на `10.200.100.1` (`VNI 50100`, DMAC `0200.c8c8.0001`). `BETA-BGW` на `10.200.2.202` (`VNI 50100`, DMAC `0020.0200.0202`). `BETA-LEAF-202` виводить у `VLAN 211`.',
            '11. **Пошук пересилання**: BGP best-path на `ALPHA-BGW` обирає `BETA-BGW` (`10.200.100.1`) замість `GAMMA-BGW` (`10.30.100.1`), виключаючи витік у `DR-GAMMA`.',
            '12. **Зворотний шлях**: `BETA-LEAF-202` -> `BETA-BGW` (`10.200.100.1`) -> DCI -> `ALPHA-BGW` (`10.100.100.1`) -> `ALPHA-LEAF-103` (`VLAN 111`).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.60` на `ALPHA-BGW-01` показує best-path `>` через `10.200.100.1` (`DC-BETA`) і резервний неактивний шлях через `10.30.100.1` (`DR-GAMMA`).'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Ніколи не анонсуйте однаковий `/24` префікс від `FW-ALPHA-HA` та `FW-BETA-HA` в один VRF із рівними атрибутами BGP без синхронізації стану, інакше міжмайданчикові потоки (як у Walk #06) неминуче падатимуть на асиметричному фаєрволі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте знімки `checkpoint pre-svc-policy` на сервісних Leaf (`ALPHA-LEAF-103`, `BETA-LEAF-203`) і BGW перед правкою `local-preference` NGFW чи `MED` WAN; відкочуйтесь однією командою `rollback running-config checkpoint pre-svc-policy`.'
        }
      ],
      cliTitles: [
        'Перевірка атрибутів зворотного шляху Service-Leaf NGFW і WAN між майданчиками (Simulated evidence)',
        'Примусове закріплення локального пріоритету NGFW та WAN через BGP Route-Maps (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.90.0.53` підтверджує `L3VNI 50900` на `ALPHA-BGW` і `BETA-BGW`, `show ip route 10.20.210.40 vrf TENANT-ERP` на `BETA-LEAF-201` повертає потік через `FW-ALPHA-HA`, а `10.20.211.60` тримає best-path `>` на `DC-BETA` (`10.200.100.1`).',
      comparisonTable: {
        title: 'Зведення сервісної інсерції та контролю зворотного шляху Walks #05–#08',
        headers: ['Packet Walk', 'Межа сервісу', 'Транзитний L3VNI', 'Головний запобіжник зворотного шляху'],
        rows: [
          ['Walk #05', 'Довірені спільні сервіси (`TENANT-SHARED`)', '`50900` (запит) / `50100` (відповідь)', 'Суворий `import map` (`10.90.0.0/24`) + двосторонній витік'],
          ['Walk #06', 'Stateful між-VRF NGFW (`FW-ALPHA-HA`)', '`50200` -> FW -> `50100`', 'Симетричний пріоритет `FW-ALPHA-HA` у `TENANT-ERP`'],
          ['Walk #07', 'Корпоративний WAN (`WAN-RTR-ALPHA`)', '`50100` через DCI', 'Локальний `LP 200` проти резервного DCI `LP 100`'],
          ['Walk #08', 'Активний ЦОД (`DC-BETA`) + `DR-GAMMA`', '`50100` на `10.200.100.1`', 'Вищий `LP` / коротший AS-Path на активному `DC-BETA`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Walk #05 DNS-запити від `BETA-LEAF-201` (`10.20.211.51`) долітають до `10.90.0.53` у `DC-ALPHA`, але відповіді DNS не повертаються',
          causes: [
            '`TENANT-ERP` імпортував `10.90.0.0/24` (`65000:50900`), але `TENANT-SHARED` на `ALPHA-LEAF-104` не імпортував `10.20.211.0/24` (`65000:50100`).',
            'Або `import map` у `TENANT-SHARED` дозволив лише підмережу `DC-ALPHA` `10.10.111.0/24`.'
          ],
          resolution: [
            'Оновіть `import map` у `TENANT-SHARED` на `ALPHA-LEAF-104` і BGW, дозволивши `10.20.211.0/24` та `10.10.110.0/24`.',
            'Перевірте, що `show ip route 10.20.211.51 vrf TENANT-SHARED` вказує на `10.100.100.1` (`segid 50100`).'
          ]
        },
        {
          symptom: 'У Walk #08 трафік із `DC-ALPHA` хаотично перестрибує між `DC-BETA` (`10.200.100.1`) та пасивним `DR-GAMMA` (`10.30.100.1`)',
          causes: [
            'Резервний сервер у `DR-GAMMA` піднявся з тим самим VIP `10.20.211.60` і рівними BGP-атрибутами (`LP 100`, однакова довжина AS-Path).',
            '`multipath-relax` або ECMP інсталювали обидва шляхи одночасно.'
          ],
          resolution: [
            'Додайте вихідний `route-map` на `GAMMA-BGW-01/02` із `set as-path prepend 65300 65300` або зниженим `LP 80` у пасивному стані.',
            'Підтвердьте в `show bgp l2vpn evpn 10.20.211.60`, що активним є лише `10.200.100.1`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У Packet Walk #05, коли `10.20.211.51` (`TENANT-ERP` у `DC-BETA`) запитує DNS `10.90.0.53` (`TENANT-SHARED` у `DC-ALPHA`), який L3VNI перетинає DCI у прямому та зворотному напрямках?',
          a: 'B1-B2: Прямий запит перетинає DCI у `TENANT-SHARED` (`L3VNI 50900`), а відповідь — у `TENANT-ERP` (`L3VNI 50100`). Деталі Senior: `BETA-LEAF-201` виконує між-VRF пошук локально за витеченим маршрутом `segid 50900`, тому запит іде через `DCI-CARRIER-A/B` у `L3VNI 50900`. На зворотному шляху `ALPHA-LEAF-104` знаходить `10.20.211.51` через витік `65000:50100` (`segid 50100`). Уточнення: Що зламається, якщо `ALPHA-BGW` не має `TENANT-SHARED`? Пакети в `L3VNI 50900` будуть відкинуті на межі BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Packet Walk #06 спрямовує трафік крізь `FW-ALPHA-HA` перед перетином DCI замість прямого апаратного витоку між `TENANT-OT-WMS` та `TENANT-ERP`?',
          a: 'B1-B2: `TENANT-OT-WMS` і `TENANT-ERP` — це різні зони безпеки, які вимагають stateful-інспекції NGFW, котру апаратний VXLAN route leaking оминає. Деталі Senior: VRF leaking не надає контролю L7 чи відстеження стану сесій. Пропуск крізь VRF-Lite на `ALPHA-LEAF-103` виводить трафік у `FW-ALPHA-HA` для перевірки політик перед входом у `TENANT-ERP` (`L3VNI 50100`). Уточнення: Яка ключова вимога до `BETA-LEAF-201`? Повертати відповідь до `10.20.210.40` через `FW-ALPHA-HA`, а не `FW-BETA-HA`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Під час Packet Walk #07 `WAN-RTR-BETA` відмовляє, і `DC-BETA` (`10.20.211.51`) починає отримувати трафік філій від `172.16.50.10` через `WAN-RTR-ALPHA` і DCI. Чому `ALPHA-LEAF-103` знає куди інкапсулювати цей потік?',
          a: 'B1-B2: `ALPHA-LEAF-103` уже отримує `10.20.211.0/24` через EVPN Type-5 із Next-Hop `10.100.100.1` та передає його як резервний анонс до `WAN-RTR-ALPHA`. Деталі Senior: Як Border/Service Leaf, `ALPHA-LEAF-103` імпортує `10.20.211.0/24` з EVPN і експортує у VRF-Lite eBGP до `WAN-RTR-ALPHA` з гіршою метрикою (MED/AS-Path prepend), ніж `WAN-RTR-BETA`. Після відмови `WAN-RTR-BETA` WAN-ядро переводить потік на `WAN-RTR-ALPHA -> ALPHA-LEAF-103 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`. Уточнення: Чому тут не підійде `redistribute direct`? Бо віддалений префікс `DC-BETA` є BGP EVPN маршрутом, а не локальним SVI.',
          difficulty: 'Senior'
        },
        {
          q: 'Як у Packet Walk #08 EuroForge гарантує, що клієнти `DC-ALPHA` не розділять трафік між активним `DC-BETA` і пасивним `DR-GAMMA`, коли обидва входять у `TENANT-ERP` (`L3VNI 50100`)?',
          a: 'B1-B2: Тримати резервні сервіси неанонсованими до моменту аварії або позначати маршрути `DR-GAMMA` завідомо гіршими атрибутами BGP (`AS-Path prepend` / нижчий `LP`). Деталі Senior: Найнадійніше — тримати пасивні ВМ/VIP у `DR-GAMMA` вимкненими (без Type-2 `/32`) або використовувати окрему підмережу (`10.30.211.0/24`) під керуванням DNS/GSLB. Якщо ж однакові префікси мусять існувати, `GAMMA-BGW` додає `as-path prepend 65300 65300` і нижчий `LP` на вихідних маршрутах у DCI. Уточнення: Чи заважає тут `multipath-relax`? Довший AS-Path у `DR-GAMMA` все одно виключає його з ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання спільних сервісів, NGFW Service Leaf та WAN-потоків (#05–#08)',
        objectives: [
          'Перевірити двосторонній витік маршрутів `TENANT-ERP <-> TENANT-SHARED` через DCI',
          'Переконатися у симетрії повернення `FW-ALPHA-HA` і локальній перевазі WAN'
        ],
        steps: [
          'Перевірте `show ip route 10.90.0.53 vrf TENANT-ERP` на `BETA-LEAF-201` і `show ip route 10.20.211.51 vrf TENANT-SHARED` на `ALPHA-LEAF-104`.',
          'Порівняйте таблиці `TENANT-ERP` і `TENANT-OT-WMS` на `ALPHA-LEAF-103` та `BETA-LEAF-201` для симетрії `FW-ALPHA-HA` (`10.20.210.40 <-> 10.20.211.51`).',
          'Переконайтеся, що префікс `10.20.211.60` із `DR-GAMMA` має довший AS-Path / нижчий `LP`, утримуючи Walk #08 у `DC-BETA`.'
        ]
      }
    },
    {
      title: 'Multi-Site Packet Walks #05–#08: usługi współdzielone, NGFW, korporacyjny WAN i zdalny Active App',
      designBrief:
        'Prześledź ścieżki usługowe Multi-Site Packet Walks #05–#08: między-VRF usługi współdzielone (`L3VNI 50900`), insercję stanowego NGFW na Service Leaf (`FW-ALPHA-HA`), korporacyjny WAN (`WAN-RTR-ALPHA`) oraz ruch do aktywnej aplikacji w zdalnym DC.',
      overview:
        'Produkcyjny ruch EuroForge stale przekracza granice VRF, zapór ogniowych i sieci WAN nad tunelami Multi-Site DCI. Packet Walks **#05–#08** analizują cztery scenariusze usługowe: **#05** (klient `DC-BETA` łączący się z DNS `10.90.0.53` w `TENANT-SHARED` w `DC-ALPHA`), **#06** (`TENANT-OT-WMS` w `DC-ALPHA` przez `FW-ALPHA-HA` do `TENANT-ERP` w `DC-BETA`), **#07** (korporacyjny WAN `172.16.50.10` do `DC-BETA` przez `WAN-RTR-ALPHA`) oraz **#08** (klient `DC-ALPHA` do aktywnej aplikacji w `DC-BETA` przy pasywnym `DR-GAMMA`).',
      keyConcepts: [
        {
          term: 'Sprzętowy wyciek między-VRF przez DCI (`L3VNI 50900`)',
          detail: 'W Walk #05 `BETA-LEAF-201` importuje `10.90.0.53/32` z `TENANT-SHARED` (`65000:50900`) do `TENANT-ERP`, dzięki czemu tranzyt przez DCI odbywa się bezpośrednio w `L3VNI 50900` do `ALPHA-BGW` i `ALPHA-LEAF-104` z pominięciem zapór.'
        },
        {
          term: 'Przejście przez Service-Leaf NGFW przed tranzytem DCI',
          detail: 'W Walk #06 `ALPHA-LEAF-101` (`TENANT-OT-WMS` `L3VNI 50200`) wysyła pakiet do `ALPHA-LEAF-103` (`FW-ALPHA-HA`), wypuszcza po VRF-Lite do `FW-ALPHA-HA`, przyjmuje z powrotem w `TENANT-ERP` (`L3VNI 50100`) i kieruje przez `ALPHA-BGW -> DCI -> BETA-BGW -> BETA-LEAF-201`.'
        },
        {
          term: 'Punkt wejścia korporacyjnego WAN i tranzyt po DCI',
          detail: 'W Walk #07 `WAN-RTR-ALPHA` wstrzykuje `172.16.50.0/24` na `ALPHA-LEAF-103` (`TENANT-ERP`). Gdy oddział łączy się z `DC-BETA` przez `WAN-RTR-ALPHA` (np. podczas prac na `WAN-RTR-BETA`), `ALPHA-LEAF-103` enkapsuluje w `L3VNI 50100` przez DCI.'
        },
        {
          term: 'Aktywna aplikacja w zdalnym DC i pasywny DR-GAMMA',
          detail: 'W Walk #08 aktywne serwery działają w `DC-BETA` (`10.20.211.60`), natomiast `DR-GAMMA` (`site 300`) utrzymuje węzły zapasowe o niższym priorytecie, kierując cały ruch `DC-ALPHA -> DC-BETA` wyłącznie przez `DCI-CARRIER-A/B`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #05: Zdalne usługi współdzielone (DC-BETA ERP -> DC-ALPHA TENANT-SHARED DNS)',
          detail: [
            '1. **Źródło / Cel**: `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`) -> `10.90.0.53` (`0050.56aa.0953`, `DC-ALPHA`, `TENANT-SHARED` Core DNS).',
            '2. **Tenant VRF**: Wejściowy VRF `TENANT-ERP` (`BETA-LEAF-201`) -> Wyciek do `TENANT-SHARED` (`L3VNI 50900`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 211` (`L2VNI 10211`) -> Tranzyt `L3VNI 50900` (wszystkie 3 segmenty VXLAN) -> Wyjście `VLAN 900` (`L2VNI 50901`).',
            '4. **Leaf wejściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '5. **Lokalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`, Virtual RMAC `0200.c8c8.0001`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (`10.200.100.1 -> 10.100.100.1`, UDP 4789).',
            '7. **Zdalny BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`, Virtual RMAC `0200.6464.0001`).',
            '8. **Leaf wyjściowy**: `ALPHA-LEAF-104` (`10.100.2.104`, obsługujący DNS `10.90.0.53`).',
            '9. **Zależności Control Plane**: `ALPHA-LEAF-104` eksportuje `10.90.0.0/24` i `/32` `10.90.0.53` z RT `65000:50900`. Oba BGW (`ALPHA-BGW` i `BETA-BGW`) posiadają `TENANT-SHARED` (`vni 50900`). `BETA-LEAF-201` importuje `65000:50900` do `TENANT-ERP` przez `RM-IMPORT-SHARED`, a `ALPHA-LEAF-104` importuje `65000:50100` (`10.20.211.0/24`) do `TENANT-SHARED` dla ścieżki powrotnej.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: `BETA-LEAF-201` przełącza VRF na wpis `TENANT-SHARED` (`segid 50900`), zmniejsza TTL (-1), ustawia DMAC `0200.c8c8.0001`. Seg 1 (`10.200.2.201 -> 10.200.100.1`, VNI `50900`) -> `BETA-BGW` -> Seg 2 (`10.200.100.1 -> 10.100.100.1`, VNI `50900`) -> `ALPHA-BGW` -> Seg 3 (`10.100.100.1 -> 10.100.2.104`, VNI `50900`) -> `ALPHA-LEAF-104` do `VLAN 900`.',
            '11. **Lookup przekazywania**: Bezpośredni sprzętowy lookup L3 ASIC na każdym VTEP w `L3VNI 50900`; brak przejścia przez NGFW.',
            '12. **Ścieżka powrotna**: `ALPHA-LEAF-104` znajduje `10.20.211.51` w `TENANT-SHARED` (zaimportowane z `65000:50100`, `segid 50100`) i odpowiada w `L3VNI 50100` (`ALPHA-BGW -> DCI -> BETA-BGW -> BETA-LEAF-201`).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show ip route 10.90.0.53 vrf TENANT-ERP` na `BETA-LEAF-201` wyświetla `segid: 50900` oraz `tunnelid` `10.200.100.1`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #06: Zdalny ruch między-VRF przez zewnętrzny NGFW (DC-ALPHA OT-WMS -> FW-ALPHA-HA -> DC-BETA ERP)',
          detail: [
            '1. **Źródło / Cel**: `10.20.210.40` (`0050.56aa.0210`, `DC-ALPHA`, `TENANT-OT-WMS`) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`).',
            '2. **Tenant VRF**: `TENANT-OT-WMS` (`L3VNI 50200`) -> `FW-ALPHA-HA` -> `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 210` (`L2VNI 20210`) -> `L3VNI 50200` (`ALPHA-LEAF-101 -> ALPHA-LEAF-103`) -> podinterfejsy VRF-Lite (`Eth1/20.502` / `.501` na `FW-ALPHA-HA`) -> `L3VNI 50100` (przez DCI) -> Wyjście `VLAN 211` (`L2VNI 10211`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Service Leaf i Lokalny BGW**: `ALPHA-LEAF-103` (`10.100.2.103`, VRF-Lite do `FW-ALPHA-HA`), następnie `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `50100`).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Zależności Control Plane**: `FW-ALPHA-HA` ogłasza `10.20.211.0/24` do `TENANT-OT-WMS` na `ALPHA-LEAF-103` (`LP 200`) oraz ogłasza `10.20.210.0/24` do `TENANT-ERP` (`LP 200` w `DC-ALPHA` z reoryginacją do `DC-BETA`). Brak bezpośredniego wycieku między `50200` i `50100`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Seg 1 (`10.100.2.101 -> 10.100.2.103`, `VNI 50200`) dekapsuluje się na `ALPHA-LEAF-103` na trunk 802.1Q do `FW-ALPHA-HA` (bez VXLAN). Po inspekcji L7 `FW-ALPHA-HA` zwraca ruch do podinterfejsu `TENANT-ERP` na `ALPHA-LEAF-103`, który enkapsuluje w `L3VNI 50100`: Seg 2 (`10.100.2.103 -> 10.100.100.1`) -> Seg 3 (`10.100.100.1 -> 10.200.100.1`) -> Seg 4 (`10.200.100.1 -> 10.200.2.201`).',
            '11. **Lookup przekazywania**: `ALPHA-LEAF-101` trasuje w `TENANT-OT-WMS`; `FW-ALPHA-HA` zakłada sesję TCP; `ALPHA-LEAF-103` trasuje w `TENANT-ERP` do `ALPHA-BGW` VIP.',
            '12. **Ścieżka powrotna**: **Krytyczne**: `BETA-LEAF-201` (`TENANT-ERP`) musi wybrać trasę przez `FW-ALPHA-HA` dla `10.20.210.0/24` (`BETA-BGW -> DCI -> ALPHA-BGW -> ALPHA-LEAF-103`), a nie `FW-BETA-HA`, aby powrót trafił w aktywną sesję na `FW-ALPHA-HA`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show ip route 10.20.210.40 vrf TENANT-ERP` na `BETA-LEAF-201` wskazuje przez `BETA-BGW` (`10.200.100.1`) na `DC-ALPHA`, a `FW-ALPHA-HA` raportuje dwukierunkowy ruch w sesji.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #07: Korporacyjny WAN do zasobu najemcy (WAN-RTR-ALPHA -> DC-BETA ERP)',
          detail: [
            '1. **Źródło / Cel**: `172.16.50.10` (klient oddziału korporacyjnego WAN) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Zewnętrzny VRF-Lite `VLAN 3901` (`WAN-RTR-ALPHA -> ALPHA-LEAF-103`) -> `L3VNI 50100` (3 segmenty VXLAN) -> Wyjście `VLAN 211` (`L2VNI 10211`).',
            '4. **Wejściowy Border/Service Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`, sesja VRF-Lite eBGP z `WAN-RTR-ALPHA`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `50100`).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Zależności Control Plane**: `ALPHA-LEAF-103` otrzymuje `10.20.211.0/24` jako EVPN Type-5 z `ALPHA-BGW`, instaluje w `TENANT-ERP` i eksportuje do `WAN-RTR-ALPHA` przez VRF-Lite eBGP (jako zapasowy lub główny przy niedostępności `WAN-RTR-BETA`).',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: `WAN-RTR-ALPHA` dostarcza czysty pakiet IP do `ALPHA-LEAF-103`. Ten enkapsuluje w `L3VNI 50100` (`10.100.2.103 -> 10.100.100.1`, DMAC `0200.6464.0001`). `ALPHA-BGW` (`10.100.100.1 -> 10.200.100.1`, DMAC `0200.c8c8.0001`). `BETA-BGW` (`10.200.100.1 -> 10.200.2.201`, DMAC `0020.0200.0201`). `BETA-LEAF-201` kieruje do `VLAN 211`.',
            '11. **Lookup przekazywania**: Standardowy lookup FIB `TENANT-ERP` (`L3VNI 50100`) na ścieżce `ALPHA-LEAF-103 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`.',
            '12. **Ścieżka powrotna**: `BETA-LEAF-201` preferuje lokalny `WAN-RTR-BETA` (`LP 200`), jeśli działa, lub wraca przez `DC-ALPHA` (`LP 100`), gdy `WAN-RTR-BETA` jest wyłączony.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp ipv4 unicast 10.20.211.0/24 vrf TENANT-ERP` na `ALPHA-LEAF-103` wykazuje pochodzenie `evpn` z `Next Hop 10.100.100.1` ogłaszane do `WAN-RTR-ALPHA`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #08: Aktywna aplikacja w zdalnym DC (Klient DC-ALPHA -> DC-BETA Active App, DR-GAMMA Standby)',
          detail: [
            '1. **Źródło / Cel**: `10.10.111.31` (`0050.56aa.0111`, warstwa Web `DC-ALPHA`) -> `10.20.211.60` (`0050.56bb.0260`, aktywna aplikacja ERP w `DC-BETA`; `DR-GAMMA` site `300` w trybie standby).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 111` (`L2VNI 10111`, lokalny w `DC-ALPHA`) -> Tranzyt `L3VNI 50100` -> Wyjście `VLAN 211` (`L2VNI 10211`, lokalny w `DC-BETA`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, ECMP przez obu operatorów).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-202` (`10.200.2.202`).',
            '9. **Zależności Control Plane**: `BETA-LEAF-202` ogłasza `/32` Type-2 (`10.20.211.60`) i `/24` Type-5 (`10.20.211.0/24`). `DR-GAMMA` (`GAMMA-BGW-01/02`, VIP `10.30.100.1`) nie ogłasza `10.20.211.60` w trybie standby albo dodaje dłuższy `AS-Path` (`65300 65300`) / niższy `LP`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: `ALPHA-LEAF-103` zmniejsza TTL (-1), enkapsuluje do `10.100.100.1` (`VNI 50100`, DMAC `0200.6464.0001`). `ALPHA-BGW` do `10.200.100.1` (`VNI 50100`, DMAC `0200.c8c8.0001`). `BETA-BGW` do `10.200.2.202` (`VNI 50100`, DMAC `0020.0200.0202`). `BETA-LEAF-202` kieruje do `VLAN 211`.',
            '11. **Lookup przekazywania**: BGP best-path na `ALPHA-BGW` wybiera `BETA-BGW` (`10.200.100.1`) przed `GAMMA-BGW` (`10.30.100.1`), gwarantując brak wycieku ruchu do `DR-GAMMA`.',
            '12. **Ścieżka powrotna**: `BETA-LEAF-202` -> `BETA-BGW` (`10.200.100.1`) -> DCI -> `ALPHA-BGW` (`10.100.100.1`) -> `ALPHA-LEAF-103` (`VLAN 111`).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.60` na `ALPHA-BGW-01` wskazuje best-path `>` przez `10.200.100.1` (`DC-BETA`) i nieaktywną ścieżkę zapasową przez `10.30.100.1` (`DR-GAMMA`).'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie ogłaszaj identycznego prefiksu `/24` z `FW-ALPHA-HA` oraz `FW-BETA-HA` do tego samego VRF z równymi atrybutami BGP bez synchronizacji stanu sesji, w przeciwnym razie przepływy międzyośrodkowe jak w Walk #06 ulegną odrzuceniu na asymetrycznej zaporze.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisuj migawki `checkpoint pre-svc-policy` na Service Leafach (`ALPHA-LEAF-103`, `BETA-LEAF-203`) i BGW przed zmianą polityk `local-preference` NGFW lub `MED` WAN; przywracaj jednym poleceniem `rollback running-config checkpoint pre-svc-policy`.'
        }
      ],
      cliTitles: [
        'Weryfikacja atrybutów ścieżki powrotnej Service-Leaf NGFW i WAN między ośrodkami (Simulated evidence)',
        'Wymuszanie lokalnej preferencji NGFW i WAN przez BGP Route-Maps (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.90.0.53` potwierdza `L3VNI 50900` na `ALPHA-BGW` i `BETA-BGW`, `show ip route 10.20.210.40 vrf TENANT-ERP` na `BETA-LEAF-201` kieruje powrót przez `FW-ALPHA-HA`, a `10.20.211.60` utrzymuje best-path `>` na `DC-BETA` (`10.200.100.1`).',
      comparisonTable: {
        title: 'Podsumowanie insercji usług i kontroli ścieżki powrotnej Walks #05–#08',
        headers: ['Packet Walk', 'Granica usługi', 'Tranzytowy L3VNI', 'Główne zabezpieczenie powrotu'],
        rows: [
          ['Walk #05', 'Zaufane usługi współdzielone (`TENANT-SHARED`)', '`50900` (żądanie) / `50100` (odpowiedź)', 'Ścisły `import map` (`10.90.0.0/24`) + dwukierunkowy wyciek'],
          ['Walk #06', 'Stanowy między-VRF NGFW (`FW-ALPHA-HA`)', '`50200` -> FW -> `50100`', 'Symetryczna preferencja `FW-ALPHA-HA` w `TENANT-ERP`'],
          ['Walk #07', 'Korporacyjny WAN (`WAN-RTR-ALPHA`)', '`50100` przez DCI', 'Lokalny `LP 200` vs zapasowy DCI `LP 100`'],
          ['Walk #08', 'Aktywne DC (`DC-BETA`) + `DR-GAMMA`', '`50100` do `10.200.100.1`', 'Wyższy `LP` / krótszy AS-Path w aktywnym `DC-BETA`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W Walk #05 zapytania DNS z `BETA-LEAF-201` (`10.20.211.51`) docierają do `10.90.0.53` w `DC-ALPHA`, lecz odpowiedzi nie wracają',
          causes: [
            '`TENANT-ERP` zaimportował `10.90.0.0/24` (`65000:50900`), ale `TENANT-SHARED` na `ALPHA-LEAF-104` pominął import `10.20.211.0/24` (`65000:50100`).',
            'Lub `import map` w `TENANT-SHARED` przepuścił jedynie podsieć `DC-ALPHA` `10.10.111.0/24`.'
          ],
          resolution: [
            'Zaktualizuj `import map` w `TENANT-SHARED` na `ALPHA-LEAF-104` oraz BGW, zezwalając na `10.20.211.0/24` i `10.10.110.0/24`.',
            'Sprawdź, czy `show ip route 10.20.211.51 vrf TENANT-SHARED` wskazuje `10.100.100.1` (`segid 50100`).'
          ]
        },
        {
          symptom: 'W Walk #08 ruch z `DC-ALPHA` przełącza się nieprzewidywalnie między `DC-BETA` (`10.200.100.1`) a pasywnym `DR-GAMMA` (`10.30.100.1`)',
          causes: [
            'Zapasowy serwer w `DR-GAMMA` uruchomił się z tym samym VIP `10.20.211.60` i równymi atrybutami BGP (`LP 100`, identyczny AS-Path).',
            '`multipath-relax` lub ECMP zainstalowały obie ścieżki naraz.'
          ],
          resolution: [
            'Nałóż wyjściową `route-map` na `GAMMA-BGW-01/02` z `set as-path prepend 65300 65300` lub niższym `LP 80` w trybie pasywnym.',
            'Potwierdź w `show bgp l2vpn evpn 10.20.211.60`, że aktywny jest wyłącznie `10.200.100.1`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W Packet Walk #05, gdy `10.20.211.51` (`TENANT-ERP` w `DC-BETA`) pyta DNS `10.90.0.53` (`TENANT-SHARED` w `DC-ALPHA`), który L3VNI przechodzi przez DCI w obie strony?',
          a: 'B1-B2: Zapytanie idzie przez DCI w `TENANT-SHARED` (`L3VNI 50900`), a odpowiedź wraca w `TENANT-ERP` (`L3VNI 50100`). Szczegóły Senior: `BETA-LEAF-201` wykonuje lookup między-VRF lokalnie przez wyciek `segid 50900`, więc pakiet przekracza `DCI-CARRIER-A/B` w `L3VNI 50900`. W drodze powrotnej `ALPHA-LEAF-104` odnajduje `10.20.211.51` przez wyciek `65000:50100` (`segid 50100`). Uzupełnienie: Co zawiedzie, jeśli `ALPHA-BGW` pominie `TENANT-SHARED`? Pakiety w `L3VNI 50900` zostaną odrzucone na granicy BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Packet Walk #06 kieruje ruch przez `FW-ALPHA-HA` przed przekroczeniem DCI zamiast bezpośredniego wycieku sprzętowego między `TENANT-OT-WMS` i `TENANT-ERP`?',
          a: 'B1-B2: `TENANT-OT-WMS` i `TENANT-ERP` to odrębne strefy bezpieczeństwa wymagające stanowej inspekcji NGFW, którą wyciek VXLAN pomija. Szczegóły Senior: VRF route leaking nie zapewnia kontroli L7 ani śledzenia sesji. Skierowanie przez podinterfejsy VRF-Lite na `ALPHA-LEAF-103` wyprowadza ruch do `FW-ALPHA-HA` przed wejściem do `TENANT-ERP` (`L3VNI 50100`). Uzupełnienie: Jaki jest kluczowy wymóg dla `BETA-LEAF-201`? Musi kierować powrót do `10.20.210.40` przez `FW-ALPHA-HA`, nie `FW-BETA-HA`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podczas Packet Walk #07 `WAN-RTR-BETA` ulega awarii i `DC-BETA` (`10.20.211.51`) odbiera ruch oddziałów z `172.16.50.10` przez `WAN-RTR-ALPHA` i DCI. Skąd `ALPHA-LEAF-103` wie, jak enkapsulować ten ruch?',
          a: 'B1-B2: `ALPHA-LEAF-103` już uczy się `10.20.211.0/24` przez EVPN Type-5 z Next-Hop `10.100.100.1` i ogłasza go zapasowo do `WAN-RTR-ALPHA`. Szczegóły Senior: Jako Border/Service Leaf, `ALPHA-LEAF-103` importuje `10.20.211.0/24` z EVPN i eksportuje do VRF-Lite eBGP w stronę `WAN-RTR-ALPHA` z gorszą metryką (MED/AS-Path prepend) niż `WAN-RTR-BETA`. Po awarii `WAN-RTR-BETA` rdzeń WAN kieruje ruch trasą `WAN-RTR-ALPHA -> ALPHA-LEAF-103 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`. Uzupełnienie: Dlaczego `redistribute direct` nie wystarczy? Ponieważ zdalny prefiks `DC-BETA` pochodzi z BGP EVPN, a nie lokalnego SVI.',
          difficulty: 'Senior'
        },
        {
          q: 'W Packet Walk #08 jak EuroForge gwarantuje, że klienci `DC-ALPHA` nie rozdzielą ruchu między aktywne `DC-BETA` i pasywne `DR-GAMMA`, gdy oba należą do `TENANT-ERP` (`L3VNI 50100`)?',
          a: 'B1-B2: Utrzymywać usługi standby bez ogłaszania do czasu awarii albo oznaczać trasy `DR-GAMMA` gorszymi atrybutami BGP (`AS-Path prepend` / niższy `LP`). Szczegóły Senior: Najbezpieczniej jest utrzymywać zapasowe VM/VIP w `DR-GAMMA` wyłączone (brak Type-2 `/32`) lub w osobnej podsieci (`10.30.211.0/24`) sterowanej przez DNS/GSLB. Jeśli identyczne prefiksy muszą być widoczne, `GAMMA-BGW` dodaje `as-path prepend 65300 65300` i niższy `LP` na eksporcie do DCI. Uzupełnienie: Czy `multipath-relax` tutaj przeszkadza? Dłuższy AS-Path z `DR-GAMMA` nadal wyklucza go z ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie usług współdzielonych, NGFW Service Leaf i ścieżek WAN (#05–#08)',
        objectives: [
          'Zweryfikować dwukierunkowy wyciek tras `TENANT-ERP <-> TENANT-SHARED` przez DCI',
          'Potwierdzić symetrię powrotu `FW-ALPHA-HA` oraz lokalną preferencję WAN'
        ],
        steps: [
          'Sprawdź `show ip route 10.90.0.53 vrf TENANT-ERP` na `BETA-LEAF-201` i `show ip route 10.20.211.51 vrf TENANT-SHARED` na `ALPHA-LEAF-104`.',
          'Porównaj tablice `TENANT-ERP` i `TENANT-OT-WMS` na `ALPHA-LEAF-103` i `BETA-LEAF-201` pod kątem symetrii `FW-ALPHA-HA` (`10.20.210.40 <-> 10.20.211.51`).',
          'Potwierdź, że prefiks `10.20.211.60` z `DR-GAMMA` niesie dłuższy AS-Path / niższy `LP`, utrzymując Walk #08 w `DC-BETA`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. ms5d2c-fwd-walks-09-to-12
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-walks-09-to-12',
    {
      title: 'Multi-Site Packet Walks #09–#12: часткова втрата DCI, ізоляція сайту, міграція ВМ і застарілий кеш',
      designBrief:
        'Простежте Packet Walks #09–#12 для відмов і мобільності: втрата DCI на `ALPHA-BGW-01`, повна ізоляція `DC-BETA`, живий vMotion (`VLAN 110`) між майданчиками та застарілий кеш віддаленого хоста.',
      overview:
        'Мультисайтова архітектура виправдовує свою складність під час часткових збоїв лінків і живої міграції навантажень. Packet Walks **#09–#12** показують реакцію EuroForge: **#09** (обрив DCI на `ALPHA-BGW-01` за працездатного `ALPHA-BGW-02`), **#10** (повна DCI-ізоляція `DC-BETA` при збереженні звʼязку `DC-ALPHA` з `DR-GAMMA`), **#11** (живий vMotion `10.10.110.25` із `ALPHA-LEAF-102` на `BETA-LEAF-201` з інкрементом MAC Mobility) і **#12** (тихий blackhole через застарілий Type-2/CAM кеш після нештатного переміщення).',
      keyConcepts: [
        {
          term: 'Зняття VIP одного BGW через `dci-tracking` (Walk #09)',
          detail: 'Коли `ALPHA-BGW-01` втрачає обидва DCI-аплінки, `evpn multisite dci-tracking` гасить VIP `10.100.100.1` локально на `ALPHA-BGW-01` і відкликає `10.100.100.1/32` з IGP `DC-ALPHA`, переводячи 100% трафіку на `ALPHA-BGW-02`.'
        },
        {
          term: 'Повна ізоляція майданчика та виживання локального трафіку (Walk #10)',
          detail: 'При втраті обох DCI-лінків на `BETA-BGW-01/02` усі віддалені маршрути `DC-BETA` відкликаються з DCI route-server, проте внутрішньомайданчиковий обмін `BETA-LEAF-201 <-> BETA-LEAF-202` триває без перебоїв.'
        },
        {
          term: 'Інкремент MAC Mobility Sequence при міжмайданчиковому vMotion (Walk #11)',
          detail: 'Під час переїзду ВМ `10.10.110.25` (`0050.56aa.1125`) на `BETA-LEAF-201` гіпервізор надсилає GARP/RARP, `BETA-LEAF-201` піднімає послідовність `Seq 0 -> Seq 1`, а BGW зберігають `Seq 1` через DCI, миттєво перемикаючи `DC-ALPHA` на `10.100.100.1`.'
        },
        {
          term: 'Застарілий кеш віддаленого хоста та тимчасовий blackhole (Walk #12)',
          detail: 'Якщо ВМ перемістилась або зупинилася без GARP чи падіння порту, старий Leaf утримує `Seq 0` до старіння CAM (`1800s` за замовчуванням), викликаючи втрату кадрів, доки новий Leaf не згенерує `Seq 1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #09: Часткова втрата DCI (ALPHA-BGW-01 без DCI, ALPHA-BGW-02 тримає потік)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Вхід `VLAN 110` (`L2VNI 10110`) -> `L3VNI 50100` -> Вихід `VLAN 211` (`L2VNI 10211`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Локальний BGW**: `ALPHA-BGW-02` (PIP `10.100.10.12`, активний VIP `10.100.100.1`; на `ALPHA-BGW-01` VIP знято через `dci-tracking`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-B` через `ALPHA-BGW-02` (`10.100.100.1 -> 10.200.100.1`).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Залежності Control Plane**: `ALPHA-BGW-01` фіксує падіння `Eth1/51` і `Eth1/52` (`evpn multisite dci-tracking`), гасить `loopback100` (`10.100.100.1`), відкликає `/32` з OSPF/IS-IS `DC-ALPHA` і здає роль DF. Спайни оновлюють ECMP на `ALPHA-BGW-02`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Seg 1 (`10.100.2.101 -> 10.100.100.1`, `VNI 50100`) гешується виключно на `ALPHA-BGW-02`. Seg 2 (`10.100.100.1 -> 10.200.100.1`) -> `BETA-BGW-01/02` -> Seg 3 (`10.200.100.1 -> 10.200.2.201`).',
            '11. **Пошук пересилання**: `ALPHA-LEAF-101` зберігає незмінний EVPN-маршрут (`NH 10.100.100.1`), тоді як андерлейний ECMP за мілісекунди обходить `ALPHA-BGW-01`.',
            '12. **Зворотний шлях**: `BETA-BGW-01/02` шле `10.200.100.1 -> 10.100.100.1` через `DCI-CARRIER-B` прямо на `ALPHA-BGW-02`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show nve multisite dci-links` на `ALPHA-BGW-01` показує `Down`, а `show ip route 10.100.100.1` на `ALPHA-LEAF-101` має лише шлях через спайни до `ALPHA-BGW-02`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #10: Повна ізоляція майданчика (DC-BETA втратив усі DCI-лінки)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, недоступний), тоді як локальний `10.20.211.51 -> 10.20.211.52` у `DC-BETA` працює.',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: `VLAN 111` (`L2VNI 10111`) -> `L3VNI 50100` (скидається на `ALPHA-LEAF-103` чи `ALPHA-BGW`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (отримує відкликання `10.20.211.0/24` і `10.200.100.1/32` від DCI route-servers).',
            '6. **Транспорт DCI**: Розірваний до `DC-BETA`; активний між `DC-ALPHA` та `DR-GAMMA`.',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (ізольовані; `dci-tracking` гасить VIP `10.200.100.1` усередині `DC-BETA`).',
            '8. **Вихідний Leaf**: Недосяжний із `DC-ALPHA`; локальний `BETA-LEAF-201 <-> BETA-LEAF-202` працює штатно.',
            '9. **Залежності Control Plane**: DCI eBGP сесії `BETA-BGW-01/02` з `DCI-CARRIER-A/B` завершуються за BFD/Hold, відкликаючи всі маршрути `DC-BETA`. `ALPHA-BGW` прибирає `10.20.211.0/24` у `DC-ALPHA` (або перемикає на резерв `DR-GAMMA`).',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Після конвергенції BGP `ALPHA-LEAF-103` видаляє `10.20.211.51` з FIB `TENANT-ERP` і повертає ICMP Net Unreachable без засилання пакетів у blackhole. Усередині `DC-BETA` локальний VXLAN (`10.200.2.201 -> 10.200.2.202`) не зачеплений.',
            '11. **Пошук пересилання**: Пошук FIB на `ALPHA-LEAF-103` дає `drop / no route` (або резервний VIP `10.30.100.1` `DR-GAMMA`).',
            '12. **Зворотний шлях**: Міжмайданчиковий шлях відсутній до відновлення DCI та завершення `delay-restore time 180` на `BETA-BGW`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` на `ALPHA-BGW-01` виводить `Network not in table`, тоді як `BETA-LEAF-201` зберігає всі локальні маршрути `DC-BETA`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #11: Жива міжмайданчикова міграція ВМ (VLAN 110 ВМ переїжджає ALPHA-LEAF-102 -> BETA-LEAF-201)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`0050.56aa.0101`, лишається на `ALPHA-LEAF-101`) -> `10.10.110.25` (`0050.56aa.1125`, мігрувала наживо з `ALPHA-LEAF-102` на `BETA-LEAF-201`).',
            '2. **Tenant VRF**: `TENANT-ERP` (розтягнутий `VLAN 110`).',
            '3. **VLAN і VNI**: `VLAN 110` -> `L2VNI 10110` (до та після vMotion).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`, новий хост для `0050.56aa.1125`).',
            '9. **Залежності Control Plane**: До міграції `ALPHA-LEAF-101` досягав `10.10.110.25` напряму через `10.100.2.102` (`Seq 0`). Після перемикання vMotion гіпервізор на `BETA-LEAF-201` шле RARP/GARP; `BETA-LEAF-201` виявляє переміщення і генерує Type-2 із **MAC Mobility `Seq 1`**. `BETA-BGW` і `ALPHA-BGW` зберігають `Seq 1` через DCI; `ALPHA-LEAF-102` відкликає старий `Seq 0`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Трафік миттєво змінює формат з 1 тунелю (`10.100.2.101 -> 10.100.2.102`) на 3-тунельний Multi-Site (`10.100.2.101 -> 10.100.100.1 -> 10.200.100.1 -> 10.200.2.201`, `VNI 10110`).',
            '11. **Пошук пересилання**: L2RIB на `ALPHA-LEAF-101` обирає найвищий `Seq 1` (`NH 10.100.100.1`), виключаючи петлі чи blackhole на старому Leaf.',
            '12. **Зворотний шлях**: `BETA-LEAF-201` -> `BETA-BGW` -> DCI -> `ALPHA-BGW` -> `ALPHA-LEAF-101` (`0050.56aa.0101`).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp l2vpn evpn 0050.56aa.1125` на `ALPHA-LEAF-101` показує `MM:0, seq: 1` і `Next Hop: 10.100.100.1`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #12: Застарілий кеш віддаленого вузла (тихий blackhole при нештатному переміщенні)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`DC-ALPHA`) -> `10.10.110.25` (`0050.56aa.1125`, тихо перенесена без GARP на `BETA-LEAF-202` за живого порту на `BETA-LEAF-201`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L2VNI 10110`).',
            '3. **VLAN і VNI**: `VLAN 110` -> `L2VNI 10110`.',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (пересилає за застарілим Type-2 на VIP `10.200.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `10110`).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (тримає застарілий `0050.56aa.1125 -> 10.200.2.201`, доки `BETA-LEAF-202` не дасть `Seq 1`).',
            '8. **Вихідний Leaf**: Пакет помилково потрапляє на старий `BETA-LEAF-201` замість `BETA-LEAF-202`.',
            '9. **Залежності Control Plane**: Оскільки інтерфейс `BETA-LEAF-201` не падав і мовчазна ВМ не надсилала кадрів із нового порту, `BETA-LEAF-201` тримає локальний `0050.56aa.1125` до старіння CAM (`1800s` за замовчуванням).',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: `ALPHA-LEAF-101 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201` (`VNI 10110`). `BETA-LEAF-201` декапсулює і викидає кадр у старий порт vSwitch без ВМ — **тиха втрата**.',
            '11. **Пошук пересилання**: Усі VTEP збігаються зі старим `Seq 0`, доки не спрацює таймер старіння або ВМ не передасть кадр на `BETA-LEAF-202` (`Seq 1`).',
            '12. **Зворотний шлях**: Не працює до оновлення control plane (`Seq 1` від `BETA-LEAF-202`).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show mac address-table address 0050.56aa.1125` на `BETA-LEAF-201` досі показує прапорець `L` на старому порту.'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Ніколи не занижуйте пороги виявлення дублікатів MAC без демпфірування на розтягнутих L2VNI; помилка active-active агрегації в гіпервізорі між майданчиками спровокує заморожування MAC (`Seq` шторм) у всіх ЦОД.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо мігрована ВМ (`10.10.110.25`) застрягла в стані замороженого дубліката чи застарілого кешу, точково очистьте MAC на проблемному Leaf (`clear mac address-table dynamic address <mac> vlan 110`) і викличте GARP/arping замість скидання BGP-сесій.'
        }
      ],
      cliTitles: [
        'Діагностика перемикання DCI Tracking та таймерів Delay-Restore на ALPHA-BGW-01 (Simulated evidence)',
        'Відстеження послідовності MAC Mobility та виявлення застарілих/заморожених MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): У Walk #09 `show nve multisite dci-links` знімає VIP `10.100.100.1` на `ALPHA-BGW-01`, лишаючи `ALPHA-BGW-02` активним; у Walk #11 `show bgp l2vpn evpn 0050.56aa.1125` піднімає `seq: 1` із NH `10.100.100.1`; у Walk #12 `l2dbg macdb` виявляє застарілі локальні прапорці `L`.',
      comparisonTable: {
        title: 'Матриця переходів відмов і мобільності Walks #09–#12',
        headers: ['Walk ID', 'Подія', 'Дія Control Plane', 'Ефект у Data Plane'],
        rows: [
          ['Walk #09', '`ALPHA-BGW-01` втрачає всі DCI-лінки', '`dci-tracking` гасить VIP на BGW-01', '100% міжмайданчикового трафіку переходить на `ALPHA-BGW-02`'],
          ['Walk #10', '`DC-BETA` втрачає всі DCI-лінки', 'DCI eBGP відкликає маршрути `DC-BETA`', 'Зовнішні сайти відкидають чисто; локальний `DC-BETA` живий'],
          ['Walk #11', 'Живий vMotion `DC-ALPHA -> DC-BETA`', 'Type-2 `MM Seq 1` через BGW', 'Субсекундний перехід із `10.100.2.102` на `10.100.100.1`'],
          ['Walk #12', 'Тихий переїзд без GARP / флапу порту', 'Старий Leaf тримає `Seq 0` до CAM age', 'Тимчасовий blackhole на попередньому Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Walk #09 трафік втрачається на 180 секунд після відновлення оптики DCI (`Eth1/51`) на `ALPHA-BGW-01`',
          causes: [
            'Насправді `delay-restore time 180` у нормі тримає VIP на `ALPHA-BGW-01` вимкненим 180 с, поки працює `ALPHA-BGW-02` — якщо тільки `ALPHA-BGW-02` не впав одночасно або `dci-tracking` не застряг.',
            'Якщо трафік губиться *протягом* 180-секундного вікна, `ALPHA-BGW-01` оголосив VIP в андерлей `DC-ALPHA` передчасно до завершення `delay-restore` чи конвергенції BGP EVPN.'
          ],
          resolution: [
            'Перевірте однаковий `delay-restore time 180` на `ALPHA-BGW-01` і `ALPHA-BGW-02` та відлік у `show nve interface nve1 detail`.',
            'Переконайтеся, що OSPF/BGP фабрики сходяться за ~30 с до підняття VIP.'
          ]
        },
        {
          symptom: 'Після живого vMotion у Walk #11 ВМ `10.10.110.25` блокується як `Duplicate MAC` між `DC-ALPHA` та `DC-BETA`',
          causes: [
            'Помилка налаштування vSwitch NIC teaming у гіпервізорі активувала MAC `0050.56aa.1125` одночасно на `ALPHA-LEAF-102` і `BETA-LEAF-201` (5 перемикань `Seq` за 180 с).',
            'Механізм захисту NX-OS заморозив запис MAC.'
          ],
          resolution: [
            'Перевірте `show l2route evpn mac-mobility` та виправте спліт portgroup/teaming на гіпервізорі, щоб MAC був активний лише на одному майданчику.',
            'Очистьте заморожений стан на активному Leaf (`clear mac address-table dynamic address 0050.56aa.1125 vlan 110`) і перевірте стабілізацію `Seq`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У Packet Walk #09 чому `ALPHA-BGW-01` відкликає власний loopback `10.100.100.1` з IGP `DC-ALPHA`, коли падають його DCI-аплінки?',
          a: 'B1-B2: Щоб внутрішні Leaf припинили слати міжмайданчиковий трафік на BGW без виходу в DCI. Деталі Senior: Оскільки обидва BGW ділять Anycast VIP `10.100.100.1`, Leaf балансують на обидва через ECMP. `evpn multisite dci-tracking` гасить `loopback100` локально на `ALPHA-BGW-01`, видаляючи його `/32` з OSPF/IS-IS, і 100% потоків ідуть через `ALPHA-BGW-02`. Уточнення: Що буде при падінні лише 1 з 2 DCI-лінків? `dci-tracking` тримає VIP активним, доки живий бодай один DCI-лінк.',
          difficulty: 'Foundation'
        },
        {
          q: 'Під час Walk #10 (повна ізоляція DCI `DC-BETA`) чому робочі навантаження всередині `DC-BETA` (`BETA-LEAF-201 <-> BETA-LEAF-202`) продовжують працювати без перешкод?',
          a: 'B1-B2: Кожен майданчик має власний незалежний IGP-андерлей, Spine RR і локальний EVPN control plane. Деталі Senior: `BETA-LEAF-201` і `BETA-LEAF-202` не спілкуються через DCI та не використовують `10.200.100.1` для локального трафіку. Втрата DCI ізолює лише зовнішні eBGP-сесії `BETA-BGW`. Уточнення: Як `BETA-BGW` уникає притягування трафіку до недоступних зовнішніх префіксів? Відкликання маршрутів по DCI BGP видаляє віддалені маршрути `DC-ALPHA` із FIB `BETA-LEAF`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть, як номери послідовності MAC Mobility (RFC 7432) усувають застарілі шляхи під час живого vMotion між `DC-ALPHA` та `DC-BETA` (Walk #11).',
          a: 'B1-B2: Новий Leaf збільшує номер послідовності (`Seq 1`), який перемагає старий `Seq 0` на кожному BGP-вузлі та BGW. Деталі Senior: Навчаючи `0050.56aa.1125` локально при наявному `Seq 0`, `BETA-LEAF-201` генерує Type-2 із `MAC Mobility Seq = 1`. Обидва BGW зберігають `Seq 1` через DCI, `ALPHA-LEAF-101` одразу перемикається на `10.100.100.1`, а `ALPHA-LEAF-102` відкликає `Seq 0`. Уточнення: Що станеться, якщо обидва Leaf бачитимуть трафік одного MAC одночасно? Спрацює заморожування дубліката MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому параметр `delay-restore time 180` критичний на `ALPHA-BGW-01` при відновленні після Walk #09 чи Walk #10?',
          a: 'B1-B2: Він не дає BGW анонсувати Anycast VIP `10.100.100.1` раніше, ніж завершаться синхронізація таблиць BGP EVPN та програмування апаратних маршрутів VXLAN. Деталі Senior: Після відновлення лінків IGP піднімається за секунди, тоді як повний обмін десятками тисяч EVPN Type-2/Type-5 маршрутів і запис у NVE/FIB тривають довше. `delay-restore` утримує VIP вимкненим заданий час, щоб `ALPHA-BGW-02` спокійно обслуговував трафік до повної готовності `ALPHA-BGW-01`. Уточнення: Чи впливає `delay-restore` на Type-3 BUM DF? Так, він стабілізує відновлення DF без втрати BUM.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тестування втрати DCI, ізоляції сайту та живої MAC-мобільності (#09–#12)',
        objectives: [
          'Перевірити зняття VIP через `dci-tracking` при втраті DCI на одному BGW',
          'Перевірити поширення `MAC Mobility Seq N+1` при живому переїзді ВМ між ЦОД'
        ],
        steps: [
          'Вимкніть DCI-інтерфейси на `ALPHA-BGW-01` і зафіксуйте `show nve multisite dci-links` та `show ip route 10.100.100.1` на `ALPHA-LEAF-101`.',
          'Зімітуйте переміщення ВМ `10.10.110.25` з `ALPHA-LEAF-102` на `BETA-LEAF-201` із GARP і підтвердьте появу `Seq 1` на `ALPHA-LEAF-101`.',
          'Увімкніть DCI-лінки на `ALPHA-BGW-01` та простежте роботу таймера `delay-restore`.'
        ]
      }
    },
    {
      title: 'Multi-Site Packet Walks #09–#12: częściowa utrata DCI, izolacja ośrodka, migracja VM i nieaktualny cache',
      designBrief:
        'Prześledź Packet Walks #09–#12 dla awarii i mobilności: utrata DCI na `ALPHA-BGW-01`, pełna izolacja `DC-BETA`, migracja VM vMotion na żywo (`VLAN 110`) między ośrodkami oraz problem nieaktualnego wpisu końcowego.',
      overview:
        'Architektura wieloośrodkowa dowodzi swojej wartości podczas częściowych awarii łącz oraz migracji obciążeń na żywo. Packet Walks **#09–#12** obrazują reakcję EuroForge: **#09** (utrata łącz DCI na `ALPHA-BGW-01` przy sprawnym `ALPHA-BGW-02`), **#10** (pełna izolacja DCI ośrodka `DC-BETA` przy zachowanej łączności `DC-ALPHA` z `DR-GAMMA`), **#11** (vMotion `10.10.110.25` z `ALPHA-LEAF-102` na `BETA-LEAF-201` z inkrementacją MAC Mobility) i **#12** (cichy blackhole przez nieaktualny wpis Type-2/CAM po cichym przeniesieniu VM).',
      keyConcepts: [
        {
          term: 'Wycofanie VIP pojedynczego BGW przez `dci-tracking` (Walk #09)',
          detail: 'Gdy `ALPHA-BGW-01` traci oba łącza DCI, `evpn multisite dci-tracking` zamyka VIP `10.100.100.1` lokalnie na `ALPHA-BGW-01` i wycofuje `10.100.100.1/32` z IGP `DC-ALPHA`, przenosząc 100% ruchu na `ALPHA-BGW-02`.'
        },
        {
          term: 'Pełna izolacja ośrodka i przetrwanie ruchu lokalnego (Walk #10)',
          detail: 'Po utracie obu łącz DCI na `BETA-BGW-01/02` wszystkie zdalne trasy `DC-BETA` są wycofywane z serwerów tras DCI, natomiast komunikacja wewnątrz `DC-BETA` (`BETA-LEAF-201 <-> BETA-LEAF-202`) działa bez zakłóceń.'
        },
        {
          term: 'Inkrementacja MAC Mobility Sequence podczas vMotion między ośrodkami (Walk #11)',
          detail: 'Podczas przeniesienia VM `10.10.110.25` (`0050.56aa.1125`) na `BETA-LEAF-201` hypervisor wysyła GARP/RARP, `BETA-LEAF-201` zwiększa sekwencję `Seq 0 -> Seq 1`, a BGW przenoszą `Seq 1` przez DCI, natychmiast przełączając `DC-ALPHA` na `10.100.100.1`.'
        },
        {
          term: 'Nieaktualny cache zdalnego hosta i przejściowy blackhole (Walk #12)',
          detail: 'Jeśli VM przeniesie się lub wyłączy bez GARP i bez spadku portu, stary Leaf utrzymuje `Seq 0` do wygaśnięcia CAM (`1800s` domyślnie), powodując utratę ramek do czasu nadania ruchu z nowego Leaf (`Seq 1`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #09: Częściowa utrata DCI (ALPHA-BGW-01 bez DCI, ALPHA-BGW-02 przejmuje ruch)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 110` (`L2VNI 10110`) -> `L3VNI 50100` -> Wyjście `VLAN 211` (`L2VNI 10211`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-02` (PIP `10.100.10.12`, aktywny VIP `10.100.100.1`; na `ALPHA-BGW-01` VIP wyłączony przez `dci-tracking`).',
            '6. **Transport DCI**: `DCI-CARRIER-B` przez `ALPHA-BGW-02` (`10.100.100.1 -> 10.200.100.1`).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Zależności Control Plane**: `ALPHA-BGW-01` wykrywa spadek `Eth1/51` i `Eth1/52` (`evpn multisite dci-tracking`), zamyka `loopback100` (`10.100.100.1`), wycofuje `/32` z OSPF/IS-IS `DC-ALPHA` i oddaje rolę DF. Spiny aktualizują ECMP wyłącznie na `ALPHA-BGW-02`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Seg 1 (`10.100.2.101 -> 10.100.100.1`, `VNI 50100`) trafia wyłącznie na `ALPHA-BGW-02`. Seg 2 (`10.100.100.1 -> 10.200.100.1`) -> `BETA-BGW-01/02` -> Seg 3 (`10.200.100.1 -> 10.200.2.201`).',
            '11. **Lookup przekazywania**: `ALPHA-LEAF-101` zachowuje tę samą trasę EVPN (`NH 10.100.100.1`), podczas gdy ECMP w underlay w ułamku sekundy omija `ALPHA-BGW-01`.',
            '12. **Ścieżka powrotna**: `BETA-BGW-01/02` wysyła `10.200.100.1 -> 10.100.100.1` przez `DCI-CARRIER-B` wprost na `ALPHA-BGW-02`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show nve multisite dci-links` na `ALPHA-BGW-01` raportuje `Down`, a `show ip route 10.100.100.1` na `ALPHA-LEAF-101` ma wyłącznie ścieżkę przez Spiny do `ALPHA-BGW-02`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #10: Pełna izolacja ośrodka (DC-BETA traci wszystkie łącza DCI)',
          detail: [
            '1. **Źródło / Cel**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, nieosiągalny), podczas gdy ruch lokalny `10.20.211.51 -> 10.20.211.52` w `DC-BETA` działa.',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: `VLAN 111` (`L2VNI 10111`) -> `L3VNI 50100` (odrzucony na `ALPHA-LEAF-103` lub `ALPHA-BGW`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (odbiera wycofanie `10.20.211.0/24` i `10.200.100.1/32` z DCI route-servers).',
            '6. **Transport DCI**: Zerwany do `DC-BETA`; aktywny między `DC-ALPHA` i `DR-GAMMA`.',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (oba odizolowane; `dci-tracking` zamyka VIP `10.200.100.1` wewnątrz `DC-BETA`).',
            '8. **Leaf wyjściowy**: Nieosiągalny z `DC-ALPHA`; lokalna komunikacja `BETA-LEAF-201 <-> BETA-LEAF-202` bez zmian.',
            '9. **Zależności Control Plane**: Sesje DCI eBGP `BETA-BGW-01/02` z `DCI-CARRIER-A/B` wygasają (BFD/Hold), wycofując wszystkie trasy `DC-BETA`. `ALPHA-BGW` usuwa `10.20.211.0/24` w `DC-ALPHA` (lub przełącza na zapas w `DR-GAMMA`).',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Po zbieżności BGP `ALPHA-LEAF-103` usuwa `10.20.211.51` z FIB `TENANT-ERP` i zwraca ICMP Net Unreachable bez wysyłania ruchu w blackhole. Wewnątrz `DC-BETA` ruch VXLAN (`10.200.2.201 -> 10.200.2.202`) działa bez przerwy.',
            '11. **Lookup przekazywania**: Lookup FIB na `ALPHA-LEAF-103` zwraca `drop / no route` (lub zapasowy VIP `10.30.100.1` w `DR-GAMMA`).',
            '12. **Ścieżka powrotna**: Brak ścieżki międzyośrodkowej do powrotu DCI i upłynięcia `delay-restore time 180` na `BETA-BGW`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` na `ALPHA-BGW-01` podaje `Network not in table`, podczas gdy `BETA-LEAF-201` zachowuje wszystkie lokalne podsieci `DC-BETA`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #11: Migracja VM na żywo między ośrodkami (VLAN 110 VM z ALPHA-LEAF-102 na BETA-LEAF-201)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`0050.56aa.0101`, pozostaje na `ALPHA-LEAF-101`) -> `10.10.110.25` (`0050.56aa.1125`, zmigrowana na żywo z `ALPHA-LEAF-102` na `BETA-LEAF-201`).',
            '2. **Tenant VRF**: `TENANT-ERP` (rozciągnięty `VLAN 110`).',
            '3. **VLAN-y i VNI**: `VLAN 110` -> `L2VNI 10110` (przed oraz po vMotion).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (`10.200.2.201`, nowy host dla `0050.56aa.1125`).',
            '9. **Zależności Control Plane**: Przed migracją `ALPHA-LEAF-101` docierał do `10.10.110.25` bezpośrednio przez `10.100.2.102` (`Seq 0`). Po przełączeniu vMotion hypervisor na `BETA-LEAF-201` wysyła RARP/GARP; `BETA-LEAF-201` wykrywa przeniesienie i generuje Type-2 z **MAC Mobility `Seq 1`**. `BETA-BGW` i `ALPHA-BGW` przenoszą `Seq 1` przez DCI; `ALPHA-LEAF-102` wycofuje stary `Seq 0`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Ruch przełącza się natychmiast z 1 tunelu (`10.100.2.101 -> 10.100.2.102`) na 3 tunele Multi-Site (`10.100.2.101 -> 10.100.100.1 -> 10.200.100.1 -> 10.200.2.201`, `VNI 10110`).',
            '11. **Lookup przekazywania**: L2RIB na `ALPHA-LEAF-101` wybiera wyższy `Seq 1` (`NH 10.100.100.1`), zapobiegając pętlom lub blackhole na starym Leaf.',
            '12. **Ścieżka powrotna**: `BETA-LEAF-201` -> `BETA-BGW` -> DCI -> `ALPHA-BGW` -> `ALPHA-LEAF-101` (`0050.56aa.0101`).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp l2vpn evpn 0050.56aa.1125` na `ALPHA-LEAF-101` pokazuje `MM:0, seq: 1` i `Next Hop: 10.100.100.1`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #12: Nieaktualny cache zdalnego punktu końcowego (cichy blackhole po migracji)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`DC-ALPHA`) -> `10.10.110.25` (`0050.56aa.1125`, cicho przeniesiona bez GARP na `BETA-LEAF-202` przy aktywnym porcie na `BETA-LEAF-201`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L2VNI 10110`).',
            '3. **VLAN-y i VNI**: `VLAN 110` -> `L2VNI 10110`.',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (kieruje według nieaktualnego Type-2 na VIP `10.200.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `10110`).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (utrzymuje nieaktualny `0050.56aa.1125 -> 10.200.2.201`, dopóki `BETA-LEAF-202` nie wyśle `Seq 1`).',
            '8. **Leaf wyjściowy**: Pakiet trafia błędnie na stary `BETA-LEAF-201` zamiast `BETA-LEAF-202`.',
            '9. **Zależności Control Plane**: Ponieważ port `BETA-LEAF-201` nie upadł, a milcząca VM nie nadała ramki na nowym porcie, `BETA-LEAF-201` trzyma lokalny `0050.56aa.1125` aż do wygaśnięcia CAM (`1800s` domyślnie).',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: `ALPHA-LEAF-101 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201` (`VNI 10110`). `BETA-LEAF-201` dekapsuluje i wysyła ramkę na stary port vSwitch bez VM — **cicha utrata**.',
            '11. **Lookup przekazywania**: Wszystkie VTEP trafiają w przestarzały `Seq 0`, dopóki nie wygaśnie CAM albo VM nie wyśle ramki na `BETA-LEAF-202` (`Seq 1`).',
            '12. **Ścieżka powrotna**: Nie działa aż do odświeżenia control plane (`Seq 1` z `BETA-LEAF-202`).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show mac address-table address 0050.56aa.1125` na `BETA-LEAF-201` nadal pokazuje flagę `L` na starym porcie.'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie ustawiaj agresywnie niskich progów wykrywania duplikatów MAC bez tłumienia na rozciągniętych L2VNI; błąd konfiguracji NIC teamingu w hypervisorze między ośrodkami wywoła zamrożenie MAC (`Seq` storm) w całej fabryce.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli zmigrowana VM (`10.10.110.25`) utknęła w stanie zamrożonego duplikatu lub nieaktualnego cache, wyczyść selektywnie wpis MAC na właściwym Leaf (`clear mac address-table dynamic address <mac> vlan 110`) i wyślij GARP/arping zamiast restartować sesje BGP.'
        }
      ],
      cliTitles: [
        'Diagnostyka przełączenia DCI Tracking i timerów Delay-Restore na ALPHA-BGW-01 (Simulated evidence)',
        'Śledzenie sekwencji MAC Mobility oraz wykrywanie nieaktualnych/zamrożonych MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): W Walk #09 `show nve multisite dci-links` zdejmuje VIP `10.100.100.1` na `ALPHA-BGW-01`, utrzymując `ALPHA-BGW-02`; w Walk #11 `show bgp l2vpn evpn 0050.56aa.1125` podnosi `seq: 1` z NH `10.100.100.1`; w Walk #12 `l2dbg macdb` ujawnia przestarzałe lokalne flagi `L`.',
      comparisonTable: {
        title: 'Macierz przejść awarii i mobilności Walks #09–#12',
        headers: ['Walk ID', 'Zdarzenie', 'Akcja Control Plane', 'Efekt w Data Plane'],
        rows: [
          ['Walk #09', '`ALPHA-BGW-01` traci wszystkie łącza DCI', '`dci-tracking` zamyka VIP na BGW-01', '100% ruchu międzyośrodkowego przejmuje `ALPHA-BGW-02`'],
          ['Walk #10', '`DC-BETA` traci wszystkie łącza DCI', 'DCI eBGP wycofuje trasy `DC-BETA`', 'Zdalne ośrodki odrzucają czysto; lokalny `DC-BETA` działa'],
          ['Walk #11', 'vMotion na żywo `DC-ALPHA -> DC-BETA`', 'Type-2 `MM Seq 1` przez BGW', 'Subsekundowe przejście z `10.100.2.102` na `10.100.100.1`'],
          ['Walk #12', 'Ciche przeniesienie bez GARP / spadku portu', 'Stary Leaf trzyma `Seq 0` do CAM age', 'Przejściowy blackhole na poprzednim Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W Walk #09 ruch ginie na 180 sekund po powrocie światłowodu DCI (`Eth1/51`) na `ALPHA-BGW-01`',
          causes: [
            'W rzeczywistości `delay-restore time 180` normalnie wstrzymuje VIP na `ALPHA-BGW-01` przez 180 s, gdy działa `ALPHA-BGW-02` — chyba że `ALPHA-BGW-02` padł jednocześnie lub `dci-tracking` utknął.',
            'Jeśli ruch ginie *podczas* 180-sekundowego okna, `ALPHA-BGW-01` ogłosił VIP w underlayu `DC-ALPHA` przedwcześnie przed ukończeniem `delay-restore` lub zbieżnością BGP EVPN.'
          ],
          resolution: [
            'Potwierdź identyczne `delay-restore time 180` na `ALPHA-BGW-01` i `ALPHA-BGW-02` oraz odliczanie w `show nve interface nve1 detail`.',
            'Upewnij się, że OSPF/BGP fabryki zbiegają w ~30 s przed podniesieniem VIP.'
          ]
        },
        {
          symptom: 'Po vMotion na żywo w Walk #11 VM `10.10.110.25` zostaje zablokowana jako `Duplicate MAC` między `DC-ALPHA` i `DC-BETA`',
          causes: [
            'Błędna konfiguracja NIC teamingu w hypervisorze uaktywniła MAC `0050.56aa.1125` naraz na `ALPHA-LEAF-102` i `BETA-LEAF-201` (5 przeskoków `Seq` w 180 s).',
            'Mechanizm ochronny NX-OS zamroził wpis MAC.'
          ],
          resolution: [
            'Sprawdź `show l2route evpn mac-mobility` i napraw podział portgroup/teamingu w hypervisorze, aby MAC był aktywny tylko w jednym ośrodku.',
            'Wyczyść zamrożony stan na aktywnym Leaf (`clear mac address-table dynamic address 0050.56aa.1125 vlan 110`) i potwierdź stabilizację `Seq`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w Packet Walk #09 `ALPHA-BGW-01` wycofuje swój loopback `10.100.100.1` z IGP `DC-ALPHA`, gdy tracą łączność jego porty DCI?',
          a: 'B1-B2: Aby wewnętrzne Leaf przestały wysyłać ruch międzyośrodkowy do BGW pozbawionego wyjścia DCI. Szczegóły Senior: Ponieważ oba BGW współdzielą Anycast VIP `10.100.100.1`, Leaf dzielą ruch przez ECMP. `evpn multisite dci-tracking` zamyka `loopback100` lokalnie na `ALPHA-BGW-01`, usuwając jego `/32` z OSPF/IS-IS, dzięki czemu 100% ruchu płynie przez `ALPHA-BGW-02`. Uzupełnienie: Co się dzieje przy stracie 1 z 2 portów DCI? `dci-tracking` utrzymuje VIP tak długo, jak aktywne jest choć jedno śledzone łącze DCI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego podczas Walk #10 (całkowita izolacja DCI `DC-BETA`) obciążenia wewnątrz `DC-BETA` (`BETA-LEAF-201 <-> BETA-LEAF-202`) działają dalej bez zakłóceń?',
          a: 'B1-B2: Każdy ośrodek prowadzi własny niezależny underlay IGP, Spine RR i lokalny control plane EVPN. Szczegóły Senior: `BETA-LEAF-201` i `BETA-LEAF-202` nie komunikują się przez DCI i nie używają `10.200.100.1` w ruchu lokalnym. Utrata DCI odcina jedynie zewnętrzne sesje eBGP na `BETA-BGW`. Uzupełnienie: Jak `BETA-BGW` zapobiega kierowaniu ruchu do nieosiągalnych zdalnych prefiksów? Wycofanie tras po DCI BGP usuwa zdalne wpisy `DC-ALPHA` z tablic FIB `BETA-LEAF`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij, jak numery sekwencyjne MAC Mobility (RFC 7432) eliminują przestarzałe ścieżki przy vMotion na żywo między `DC-ALPHA` i `DC-BETA` (Walk #11).',
          a: 'B1-B2: Nowy Leaf podbija numer sekwencyjny (`Seq 1`), który wygrywa ze starym `Seq 0` na każdym routerze BGP i BGW. Szczegóły Senior: Ucząc się `0050.56aa.1125` lokalnie przy istniejącym `Seq 0`, `BETA-LEAF-201` rozgłasza Type-2 z `MAC Mobility Seq = 1`. Oba BGW zachowują `Seq 1` przez DCI, `ALPHA-LEAF-101` przełącza się na `10.100.100.1`, a `ALPHA-LEAF-102` wycofuje `Seq 0`. Uzupełnienie: Co się stanie, jeśli oba Leaf zobaczą ruch dla tego samego MAC jednocześnie? Zadziała zamrożenie duplikatu MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego parametr `delay-restore time 180` jest kluczowy na `ALPHA-BGW-01` przy powrocie po awarii z Walk #09 lub Walk #10?',
          a: 'B1-B2: Chroni przed ogłaszaniem Anycast VIP `10.100.100.1`, zanim zakończą się synchronizacja tablic BGP EVPN i programowanie wpisów VXLAN w sprzęcie. Szczegóły Senior: Po przywróceniu łączy IGP zbiega w sekundy, podczas gdy wymiana dziesiątek tysięcy tras EVPN Type-2/Type-5 i zapis do NVE/FIB trwa dłużej. `delay-restore` wstrzymuje VIP na wyznaczony czas, aby `ALPHA-BGW-02` bezstratnie obsługiwał ruch do pełnej gotowości `ALPHA-BGW-01`. Uzupełnienie: Czy `delay-restore` obejmuje też wybór DF dla Type-3 BUM? Tak, stabilizuje przywracanie roli DF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Testowanie utraty DCI, izolacji ośrodka i mobilności MAC na żywo (#09–#12)',
        objectives: [
          'Zweryfikować wycofanie VIP przez `dci-tracking` po utracie DCI na pojedynczym BGW',
          'Potwierdzić propagację `MAC Mobility Seq N+1` podczas przeniesienia VM między DC'
        ],
        steps: [
          'Wyłącz interfejsy DCI na `ALPHA-BGW-01` i zanotuj wynik `show nve multisite dci-links` oraz `show ip route 10.100.100.1` na `ALPHA-LEAF-101`.',
          'Zasymuluj migrację VM `10.10.110.25` z `ALPHA-LEAF-102` na `BETA-LEAF-201` z GARP i potwierdź pojawienie się `Seq 1` na `ALPHA-LEAF-101`.',
          'Przywróć łącza DCI na `ALPHA-BGW-01` i obserwuj działanie timera `delay-restore`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. ms5d2c-fwd-walks-13-to-16
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-walks-13-to-16',
    {
      title: 'Multi-Site Packet Walks #13–#16: відсутній RT import, зворотний маршрут, DCI MTU і BUM IR',
      designBrief:
        'Простежте Packet Walks #13–#16 для типових збоїв: відсутній імпорт Route-Target на BGW, втрачений зворотний маршрут у віддаленому VRF, дроп через DCI MTU 1500 для VXLAN jumbo та Multi-Site BUM IR проти локального мультикасту.',
      overview:
        'Навіть коли андерлейні OSPF та eBGP перебувають у стані `Established`, чотири типові помилки конфігурації непомітно ламають пересилання EuroForge. Packet Walks **#13–#16** показують точні точки скидання пакетів: **#13** (пропущений RT import), **#14** (прямий трафік доходить до `10.20.211.51`, але зворотний шлях у `DC-BETA` відсутній), **#15** (провайдер DCI із MTU 1500 відкидає 1550B VXLAN-пакети з `DF=1`) та **#16** (перехід BUM з ASM мультикасту `239.1.1.110` у `DC-ALPHA` на Type-3 Ingress Replication поверх DCI).',
      keyConcepts: [
        {
          term: 'Тиха невідповідність RT на межі мульти-AS BGW (Walk #13)',
          detail: 'Якщо `BETA-BGW` експортує `65200:50100`, а `ALPHA-BGW` імпортує лише `65000:50100`, `ALPHA-BGW` приймає NLRI в `Adj-RIB-In` і відкидає його перед `Loc-RIB` без помилки BGP.'
        },
        {
          term: 'Одностороннє пересилання через відсутній зворотний експорт (Walk #14)',
          detail: 'Коли `DC-ALPHA` знає `10.20.211.0/24`, а `DC-BETA` не має `10.10.111.0/24`, пакети `10.10.111.31 -> 10.20.211.51` реально доходять до мережевої карти `10.20.211.51`, яка не може відповісти.'
        },
        {
          term: 'Накладні 50–54 байти VXLAN проти MTU 1500B на DCI (Walk #15)',
          detail: 'Пакет 1500B (`DF=1`) у VXLAN виростає до **1550B** (`Outer IP 20B + UDP 8B + VXLAN 8B + Inner Eth 14B`). Якщо `DCI-CARRIER-A` обмежує MTU до 1500B, великі TCP-сегменти зникають (PMTUD blackhole), тоді як короткі ping проходять.'
        },
        {
          term: 'Поділ між мультикастом фабрики та DCI Ingress Replication (Walk #16)',
          detail: 'Усередині `DC-ALPHA` BUM (`L2VNI 10110`) іде через PIM ASM (`239.1.1.110`), тоді як через `DCI-CARRIER-A/B` `ALPHA-BGW` конвертує BUM у **Type-3 Ingress Replication** unicast-копії на PIP `BETA-BGW-01` (`10.200.10.21`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #13: Втрата через відсутній RT Import (маршрут у Adj-RIB-In, але не інстальований)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, недоступний через невідповідність RT).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Вхід `VLAN 110` (`L2VNI 10110`) -> скинуто на `ALPHA-LEAF-101` (`no route` у `TENANT-ERP`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`, не має `10.20.211.0/24`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (отримує `10.20.211.0/24` із `RT 65200:50100`, не збігається з `65000:50100`).',
            '6. **Транспорт DCI**: Control-plane UPDATE надходить, але жоден data-plane пакет не виходить у DCI.',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (експортував `RT 65200:50100` замість `65000:50100`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (локально справний, трафіку не отримує).',
            '9. **Залежності Control Plane**: `ALPHA-BGW` імпортує `65000:50100`, тоді як `BETA-BGW` експортував авто-RT `65200:50100` без `rewrite-evpn-rt-asn` чи ручного вирівнювання RT.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Хост шле пакет на Anycast GW `2020.0000.00aa`; `ALPHA-LEAF-101` відкидає пакет до VXLAN-інкапсуляції та повертає ICMP Net Unreachable.',
            '11. **Пошук пересилання**: Пошук у RIB/FIB `TENANT-ERP` на `ALPHA-LEAF-101` не знаходить `10.20.211.0/24`.',
            '12. **Зворотний шлях**: Відсутній (пакет не покидає `DC-ALPHA`).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` на `ALPHA-BGW-01` показує маршрут лише в `received-routes`, але не в `show bgp l2vpn evpn vrf TENANT-ERP`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #14: Відсутній зворотний маршрут (одностороння втрата звʼязку)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Прямий шлях `VLAN 111` (`10111`) -> `L3VNI 50100` -> `VLAN 211` (`10211`); зворотний падає на `BETA-LEAF-201`.',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (пересилає прямий трафік, але не експортував `10.10.111.0/24` через помилковий route-map).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (доставляє прямий пакет `10.100.100.1 -> 10.200.100.1`).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (успішно декапсулює на `BETA-LEAF-201`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (доставляє на `10.20.211.51`, але скидає SYN-ACK / Echo Reply!).',
            '9. **Залежності Control Plane**: `DC-ALPHA` має `10.20.211.0/24`, проте `ALPHA-BGW` або `ALPHA-LEAF-103` не експортували `10.10.111.0/24` у `DC-BETA`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Усі 3 сегменти прямого VXLAN проходять до мережевої карти `10.20.211.51` (`tcpdump` бачить вхідний SYN/Echo Request).',
            '11. **Пошук пересилання**: `10.20.211.51` відповідає на `10.20.211.1`; `BETA-LEAF-201` шукає `10.10.111.31` у `TENANT-ERP` -> **no route**, скидає відповідь до інкапсуляції.',
            '12. **Зворотний шлях**: Обірваний на `BETA-LEAF-201` (`no route to 10.10.111.0/24`).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `tcpdump` на `10.20.211.51` фіксує Echo Request, тоді як `show ip route 10.10.111.0/24 vrf TENANT-ERP` на `BETA-LEAF-201` видає `% Route not found`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #15: Скидання через невідповідність DCI MTU (короткі ping проходять, 1500B зависають)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, передача TCP / кадри 1500B із `DF=1`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: `VLAN 110` -> `L3VNI 50100` -> `VLAN 211`.',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (MTU 9216, відправляє 1550B VXLAN-пакет).',
            '5. **Локальний BGW**: `ALPHA-BGW-01` (порт `Eth1/51` MTU 9216, зовнішній `DF=1`).',
            '6. **Транспорт DCI**: Маршрутизатор `DCI-CARRIER-A` налаштований на **IP MTU 1500** — **ТОЧКА ВТРАТИ**!',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (приймає TCP SYN і 64B ICMP, але ніколи не отримує 1500B сегменти даних).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (рукостискання TCP завершується, обмін TLS/HTTP зависає після SYN-ACK).',
            '9. **Залежності Control Plane**: Службові пакети BGP EVPN та OSPF (<1500B) проходять без перешкод, маскуючи проблему при базовому `ping`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Корисні 1500B + 14B Eth + 8B VXLAN + 8B UDP + 20B Outer IP = **1550B** (`DF=1`). `DCI-CARRIER-A` відкидає пакет >1500B і шле ICMP Frag Needed до `10.100.100.1` (VRF андерлею), що ніколи не доходить до `10.10.110.21` у `TENANT-ERP`.',
            '11. **Пошук пересилання**: `ALPHA-BGW-01` пересилає справно; `DCI-CARRIER-A` скидає на вихідній перевірці MTU.',
            '12. **Зворотний шлях**: Малі ACK з `DC-BETA` проходять, поки `10.10.110.21` нескінченно ретранслює великі сегменти.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `ping 10.200.100.1 source 10.100.100.1 packet-size 1500 df-bit` проходить, а `packet-size 1550 df-bit` дає 100% втрат.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #16: Доставка BUM у Multi-Site (ASM мультикаст фабрики -> Type-3 Ingress Replication у DCI)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> Broadcast/Multicast `ff:ff:ff:ff:ff:ff` (непригнічений UDP broadcast або unknown-unicast у `VLAN 110`).',
            '2. **Tenant VRF**: `TENANT-ERP` (L2 BUM у `L2VNI 10110`).',
            '3. **VLAN і VNI**: `VLAN 110` -> `L2VNI 10110` (група `239.1.1.110` у `DC-ALPHA`, DCI IR через носії, `239.2.2.110` у `DC-BETA`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01` (обраний **DF** для `L2VNI 10110`, PIP `10.100.10.11`; не-DF `ALPHA-BGW-02` блокує вихід BUM у DCI).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (unicast Ingress Replication із `10.100.10.11` до `10.200.10.21` і `.22`).',
            '7. **Віддалений BGW**: `BETA-BGW-01` (PIP `10.200.10.21`, обраний **DF** у `DC-BETA`; `BETA-BGW-02` не впускає дублікати у фабрику).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201..204` (а також локальні `ALPHA-LEAF-102..104`).',
            '9. **Залежності Control Plane**: BGW приєднуються до локального PIM ASM `(*, 239.1.1.110)` і обмінюються Type-3 IMET (`PIP 10.100.10.11` <-> `10.200.10.21/22`) через DCI. Вибір DF гарантує відсутність дублікатів.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Seg 1 (`10.100.2.101 -> 239.1.1.110`, `VNI 10110`). `ALPHA-BGW-01` (DF) декапсулює і шле unicast IR Seg 2 (`Outer Src 10.100.10.11 [PIP]`, `Outer Dst 10.200.10.21 [PIP]`, `VNI 10110`). `BETA-BGW-01` (DF) декапсулює і шле Seg 3 (`Outer Src 10.200.10.21`, `Outer Dst 239.2.2.110`, `VNI 10110`).',
            '11. **Пошук пересилання**: Кожен BGW перевіряє статус DF та **Multi-Site BUM split-horizon** (кадри, отримані з DCI PIP, не повертаються назад на DCI).',
            '12. **Зворотний шлях**: Зворотний BUM із `DC-BETA` йде через `BETA-BGW-01 (DF)` PIP -> DCI IR -> `ALPHA-BGW-01 (DF)` PIP -> `239.1.1.110`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show nve vni 10110 detail` підтверджує `IR` на DCI, `239.1.1.110` у `DC-ALPHA`, а `show l2route evpn imet` перелічує PIP `10.200.10.21/22`.'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Ніколи не вважайте, що канал провайдера DCI підтримує jumbo-кадри лише через `mtu 9216` на вашому порту `ALPHA-BGW-01`; канали L3VPN/MPLS провайдерів часто ріжуть IP MTU на 1500B–1526B, доки ви не підтвердите наскрізно `df-bit` >= 1554 байти.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо оператор DCI під час перемикання несподівано ріже MTU 1500B, тимчасово обмежте TCP MSS (`ip tcp adjust-mss 1380` на SVI або NGFW) як аварійне помʼякшення та приберіть `adjust-mss` після підтвердження 9000+ MTU через `df-bit`.'
        }
      ],
      cliTitles: [
        'Діагностика невідповідності RT, soft-reconfig Adj-RIB-In та односторонніх маршрутів (Simulated evidence)',
        'Наскрізна перевірка Jumbo MTU через df-bit та інспекція Multi-Site Type-3 IMET (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ping 10.200.100.1 source 10.100.100.1 packet-size 1554 df-bit` миттєво виявляє обрізання MTU провайдером, порівняння `received-routes` і `vrf TENANT-ERP` викриває дроп RT, а `show l2route evpn imet all vni 10110` підтверджує PIP `10.200.10.21/22`.',
      comparisonTable: {
        title: 'Сигнатури збоїв та діагностичні тести Walks #13–#16',
        headers: ['Walk ID', 'Механізм збою', 'Що продовжує працювати', 'Вирішальний діагностичний тест'],
        rows: [
          ['Walk #13', 'Пропущений RT import (`65200` vs `65000`)', 'DCI eBGP у стані `Established`', 'Є в `received-routes`, але порожньо у `vrf`'],
          ['Walk #14', 'Відсутній зворотний маршрут', 'Прямий пакет доходить до NIC', '`tcpdump` на цілі бачить SYN; `show ip route` до джерела порожній'],
          ['Walk #15', 'DCI IP MTU 1500 (< 1550B VXLAN)', 'BGP, OSPF та 64B ICMP проходять', '`ping ... packet-size 1554 df-bit` дає 100% втрат'],
          ['Walk #16', 'Трансляція BUM multicast-to-IR', 'Unicast Type-2 працює штатно', '`show l2route evpn imet` і статус DF на VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SSH/HTTPS зʼєднання між `DC-ALPHA` і `DC-BETA` зависають після банера авторизації при успішному ICMP ping',
          causes: [
            'Канал провайдера `DCI-CARRIER-A` обмежує MTU 1500B, відкидаючи інкапсульовані VXLAN TCP-сегменти 1550B (`DF=1`), поки малі SYN/ICMP проходять.',
            'ICMP Frag-Needed від PE повертається в андерлей на `10.100.100.1` і не досягає тенанта `10.10.110.21`.'
          ],
          resolution: [
            'Виконайте `ping 10.200.100.1 source 10.100.100.1 packet-size 1554 df-bit` (та `9000 df-bit`) через обидва провайдери.',
            'Підніміть MTU у провайдера до >= 9216 (мінімум 1600+ із CloudSec) або тимчасово зменште TCP MSS.'
          ]
        },
        {
          symptom: 'У розтягнутому `VLAN 110` зʼявляються дублікати broadcast/ARP відповідей між `DC-ALPHA` та `DC-BETA`',
          causes: [
            'Обидва `ALPHA-BGW-01` і `ALPHA-BGW-02` обрали себе DF для `L2VNI 10110` через розбіжність IMET/ES або втрату звʼязку між собою.',
            'Кожен BGW дублює той самий кадр у DCI unicast IR.'
          ],
          resolution: [
            'Переконайтеся, що BGW бачать PIP один одного (`show bgp l2vpn evpn route-type 3` і `show nve multisite dci-links`).',
            'Звірте ідентичний `evpn multisite border-gateway 100` на обох BGW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як на кризовому дзвінку швидко відрізнити Walk #13 (пропущений RT import) від Walk #14 (відсутній зворотний маршрут)?',
          a: 'B1-B2: Перевірте `show ip route <dst> vrf TENANT-ERP` на вихідному Leaf: якщо маршруту немає — проблема на прямому шляху (#13); якщо маршрут є і пакети доходять до цілі без відповіді — зворотний шлях (#14). Деталі Senior: У Walk #13 вхідний Leaf скидає пакет локально, а `received-routes` vs `vrf` на `ALPHA-BGW` виявляє відкинутий RT. У Walk #14 прямий трафік долітає до NIC `10.20.211.51`, а `show ip route <src>` на `BETA-LEAF-201` порожній. Уточнення: Що увімкнути в BGP для перегляду `received-routes`? `soft-reconfiguration inbound` (або `clear bgp l2vpn evpn * soft in`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому в Walk #15 `ping` проходить, а TLS/SSH-сесії зависають через DCI MTU 1500B?',
          a: 'B1-B2: Короткі ping і TCP SYN вміщуються в 1500B навіть із VXLAN, тоді як повні 1500B сегменти даних виростають до 1550+ байтів і губляться. Деталі Senior: Звичайний ICMP (64B) із 50B оверхеду VXLAN становить <160B. Але 1500B TCP із `DF=1` стає 1550B (або ~1582B із CloudSec). Провайдер DCI скидає кадр, а його ICMP Frag-Needed іде на андерлейний VIP `10.100.100.1` замість хоста тенанта, ламаючи PMTUD. Уточнення: Який мінімальний MTU DCI потрібен із CloudSec? Не менше 1600+ байтів (рекомендовано 9216 наскрізно).',
          difficulty: 'Intermediate'
        },
        {
          q: 'У Walk #16 чому `DC-ALPHA` та `DC-BETA` використовують Type-3 Ingress Replication поверх DCI, навіть якщо всередині обох фабрик працює PIM ASM мультикаст?',
          a: 'B1-B2: Провайдери DCI рідко підтримують клієнтський мультикаст через різнорідні L3-канали, тому BGW транслюють мультикаст у unicast IR копії. Деталі Senior: У `DC-ALPHA` ASM (`239.1.1.110`) ефективно доставляє BUM локальним Leaf. `ALPHA-BGW-01` (DF для `10110`) декапсулює мультикаст і шле unicast VXLAN на PIP віддалених BGW (`10.200.10.21`) зі списку Type-3 IMET, а `BETA-BGW-01` переводить його в локальний `239.2.2.110`. Уточнення: Чому IMET бере PIP замість VIP? Для унікальної ідентифікації джерела при split-horizon і DF.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо `ALPHA-BGW-01` і `ALPHA-BGW-02` втратять звʼязність між своїми PIP у фабриці за активних лінків DCI, що станеться з BUM у Walk #16?',
          a: 'B1-B2: Обидва BGW втратять узгодженість IMET/ES і можуть одночасно оголосити себе DF, дублюючи BUM-трафік через DCI. Деталі Senior: Вибори DF вимагають взаємної видимості BGW через EVPN Type-3/Type-4. При розщепленні обидва BGW пересилатимуть локальний BUM у DCI й впускатимуть віддалений BUM назад у `DC-ALPHA`, подвоюючи broadcast-шторми. Уточнення: Чи зменшує `suppress-arp` наслідки такого збою? Так, бо відомі ARP відповідають локально без потрапляння в BUM.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення RT-дропів, односторонніх маршрутів, DCI MTU і BUM IR (#13–#16)',
        objectives: [
          'Розрізнити збій імпорту RT (#13) і відсутність зворотного маршруту (#14)',
          'Виявити 1500B DCI MTU blackhole через `df-bit` тести і перевірити Type-3 IMET DF'
        ],
        steps: [
          'Змініть експортний RT на `BETA-BGW-01` для тестового VRF і переконайтеся, що `Adj-RIB-In` містить NLRI при порожньому FIB.',
          'Зменште MTU на тестовому лінку DCI до `1500` і порівняйте 64B `ping` проти 1500B `df-bit` передачі.',
          'Перевірте `show l2route evpn imet all vni 10110` на наявність `10.200.10.21/22` і єдиного активного DF.'
        ]
      }
    },
    {
      title: 'Multi-Site Packet Walks #13–#16: brakujący import RT, trasa powrotna, DCI MTU i BUM IR',
      designBrief:
        'Prześledź usterki Packet Walks #13–#16: brakujący import Route-Target na BGW, brak trasy powrotnej w zdalnym VRF, zrzucanie ramek jumbo VXLAN przez DCI MTU 1500 oraz Multi-Site BUM IR vs lokalny multicast.',
      overview:
        'Nawet gdy underlay OSPF i sesje eBGP są w stanie `Established`, cztery klasyczne błędy konfiguracji po cichu blokują ruch w EuroForge. Packet Walks **#13–#16** wskazują dokładne miejsca odrzuceń: **#13** (brakujący import RT), **#14** (ruch dociera do `10.20.211.51`, ale brak trasy powrotnej w `DC-BETA`), **#15** (operator DCI z MTU 1500 zrzuca 1550B pakiety VXLAN z `DF=1`) oraz **#16** (konwersja BUM z multicastu ASM `239.1.1.110` w `DC-ALPHA` na Type-3 Ingress Replication po DCI).',
      keyConcepts: [
        {
          term: 'Cicha niezgodność RT na granicy wielo-AS BGW (Walk #13)',
          detail: 'Gdy `BETA-BGW` eksportuje `65200:50100`, a `ALPHA-BGW` importuje tylko `65000:50100`, `ALPHA-BGW` odbiera NLRI do `Adj-RIB-In` i odrzuca go przed `Loc-RIB` bez zgłoszenia błędu BGP.'
        },
        {
          term: 'Jednokierunkowe przekazywanie przez brak eksportu powrotnego (Walk #14)',
          detail: 'Gdy `DC-ALPHA` zna `10.20.211.0/24`, lecz `DC-BETA` nie ma `10.10.111.0/24`, pakiety `10.10.111.31 -> 10.20.211.51` faktycznie docierają do karty NIC `10.20.211.51`, która nie potrafi odpowiedzieć.'
        },
        {
          term: 'Narzut 50–54 bajtów VXLAN vs MTU 1500B na DCI (Walk #15)',
          detail: 'Pakiet 1500B (`DF=1`) po enkapsulacji VXLAN osiąga **1550B** (`Outer IP 20B + UDP 8B + VXLAN 8B + Inner Eth 14B`). Gdy `DCI-CARRIER-A` wymusza MTU 1500B, duże segmenty TCP giną (PMTUD blackhole), podczas gdy małe pingi przechodzą.'
        },
        {
          term: 'Podział między multicastem fabryki a DCI Ingress Replication (Walk #16)',
          detail: 'Wewnątrz `DC-ALPHA` ruch BUM (`L2VNI 10110`) używa PIM ASM (`239.1.1.110`), natomiast po `DCI-CARRIER-A/B` `ALPHA-BGW` tłumaczy BUM na kopie unicast **Type-3 Ingress Replication** do PIP `BETA-BGW-01` (`10.200.10.21`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #13: Odrzucenie przez brakujący import RT (trasa w Adj-RIB-In, brak w FIB)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, nieosiągalny przez niezgodność RT).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 110` (`L2VNI 10110`) -> odrzucone na `ALPHA-LEAF-101` (`no route` w `TENANT-ERP`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`, brak wpisu `10.20.211.0/24`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (odbiera `10.20.211.0/24` z `RT 65200:50100`, brak dopasowania do `65000:50100`).',
            '6. **Transport DCI**: Komunikat UPDATE dociera w control plane, ale żaden pakiet danych nie wchodzi na DCI.',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (wyeksportował `RT 65200:50100` zamiast `65000:50100`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (lokalnie sprawny, nie otrzymuje ruchu).',
            '9. **Zależności Control Plane**: `ALPHA-BGW` importuje `65000:50100`, podczas gdy `BETA-BGW` wysłał auto-RT `65200:50100` bez `rewrite-evpn-rt-asn` ani ręcznego wyrównania RT.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Host kieruje pakiet do Anycast GW `2020.0000.00aa`; `ALPHA-LEAF-101` odrzuca go przed enkapsulacją VXLAN i odsyła ICMP Net Unreachable.',
            '11. **Lookup przekazywania**: Przeszukanie RIB/FIB `TENANT-ERP` na `ALPHA-LEAF-101` nie znajduje `10.20.211.0/24`.',
            '12. **Ścieżka powrotna**: Brak (pakiet nie opuszcza `DC-ALPHA`).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` na `ALPHA-BGW-01` wykazuje trasę wyłącznie w `received-routes`, brak w `show bgp l2vpn evpn vrf TENANT-ERP`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #14: Brak trasy powrotnej (jednokierunkowa utrata łączności)',
          detail: [
            '1. **Źródło / Cel**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Kierunek do celu `VLAN 111` (`10111`) -> `L3VNI 50100` -> `VLAN 211` (`10211`); powrót upada na `BETA-LEAF-201`.',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (przekazuje ruch do przodu, ale pominął eksport `10.10.111.0/24` przez błędną route-map).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (dostarcza pakiet wychodzący `10.100.100.1 -> 10.200.100.1`).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (poprawnie dekapsuluje do `BETA-LEAF-201`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (dostarcza do `10.20.211.51`, ale zrzuca SYN-ACK / Echo Reply!).',
            '9. **Zależności Control Plane**: `DC-ALPHA` posiada `10.20.211.0/24`, natomiast `ALPHA-BGW` lub `ALPHA-LEAF-103` nie wyeksportowały `10.10.111.0/24` do `DC-BETA`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Wszystkie 3 segmenty VXLAN w przód docierają aż do karty sieciowej `10.20.211.51` (`tcpdump` widzi przychodzący SYN/Echo Request).',
            '11. **Lookup przekazywania**: `10.20.211.51` odpowiada na `10.20.211.1`; `BETA-LEAF-201` szuka `10.10.111.31` w `TENANT-ERP` -> **no route**, zrzuca odpowiedź przed enkapsulacją.',
            '12. **Ścieżka powrotna**: Przerwana na `BETA-LEAF-201` (`no route to 10.10.111.0/24`).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `tcpdump` na `10.20.211.51` rejestruje Echo Request, a `show ip route 10.10.111.0/24 vrf TENANT-ERP` na `BETA-LEAF-201` zwraca `% Route not found`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #15: Zrzucanie przez niezgodność DCI MTU (małe pingi przechodzą, 1500B zamierają)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, transfer TCP / ramki 1500B z `DF=1`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: `VLAN 110` -> `L3VNI 50100` -> `VLAN 211`.',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (MTU 9216, wysyła 1550B pakiet VXLAN).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01` (port `Eth1/51` MTU 9216, zewnętrzny bit `DF=1`).',
            '6. **Transport DCI**: Router `DCI-CARRIER-A` skonfigurowany z **IP MTU 1500** — **PUNKT UTRATY**!',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (odbiera TCP SYN i 64B ICMP, nigdy nie dostaje 1500B segmentów danych).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (handshake TCP kończy się, transfer TLS/HTTP zawiesza się po SYN-ACK).',
            '9. **Zależności Control Plane**: Pakiety BGP EVPN i OSPF (<1500B) przechodzą bez problemu, maskując usterkę przy zwykłym `ping`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: 1500B danych + 14B Eth + 8B VXLAN + 8B UDP + 20B Outer IP = **1550B** (`DF=1`). `DCI-CARRIER-A` odrzuca pakiet >1500B i odsyła ICMP Frag Needed na `10.100.100.1` (VRF underlay), co nigdy nie trafia do `10.10.110.21` w `TENANT-ERP`.',
            '11. **Lookup przekazywania**: `ALPHA-BGW-01` przekazuje poprawnie; `DCI-CARRIER-A` zrzuca na wyjściu przez limit MTU.',
            '12. **Ścieżka powrotna**: Małe ACK z `DC-BETA` docierają, a `10.10.110.21` w kółko retransmituje duże segmenty.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `ping 10.200.100.1 source 10.100.100.1 packet-size 1500 df-bit` działa, a `packet-size 1550 df-bit` ma 100% strat.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #16: Dostarczanie BUM w Multi-Site (multicast ASM fabryki -> Type-3 Ingress Replication po DCI)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> Broadcast/Multicast `ff:ff:ff:ff:ff:ff` (nietłumiony UDP broadcast lub unknown-unicast w `VLAN 110`).',
            '2. **Tenant VRF**: `TENANT-ERP` (L2 BUM w `L2VNI 10110`).',
            '3. **VLAN-y i VNI**: `VLAN 110` -> `L2VNI 10110` (grupa `239.1.1.110` w `DC-ALPHA`, DCI IR po łączach, `239.2.2.110` w `DC-BETA`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01` (wybrany **DF** dla `L2VNI 10110`, PIP `10.100.10.11`; nie-DF `ALPHA-BGW-02` blokuje wysyłanie BUM na DCI).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (unicast Ingress Replication z `10.100.10.11` do `10.200.10.21` i `.22`).',
            '7. **Zdalny BGW**: `BETA-BGW-01` (PIP `10.200.10.21`, wybrany **DF** w `DC-BETA`; `BETA-BGW-02` blokuje powtórną iniekcję do fabryki).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201..204` (oraz lokalne `ALPHA-LEAF-102..104`).',
            '9. **Zależności Control Plane**: BGW dołączają do lokalnego PIM ASM `(*, 239.1.1.110)` i wymieniają Type-3 IMET (`PIP 10.100.10.11` <-> `10.200.10.21/22`) przez DCI. Elekcja DF zapobiega duplikatom.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Seg 1 (`10.100.2.101 -> 239.1.1.110`, `VNI 10110`). `ALPHA-BGW-01` (DF) dekapsuluje i wysyła unicast IR Seg 2 (`Outer Src 10.100.10.11 [PIP]`, `Outer Dst 10.200.10.21 [PIP]`, `VNI 10110`). `BETA-BGW-01` (DF) dekapsuluje i wysyła Seg 3 (`Outer Src 10.200.10.21`, `Outer Dst 239.2.2.110`, `VNI 10110`).',
            '11. **Lookup przekazywania**: Każdy BGW sprawdza stan DF oraz **Multi-Site BUM split-horizon** (ramki odebrane z DCI PIP nigdy nie wracają na DCI).',
            '12. **Ścieżka powrotna**: Odwrotny BUM z `DC-BETA` podąża przez `BETA-BGW-01 (DF)` PIP -> DCI IR -> `ALPHA-BGW-01 (DF)` PIP -> `239.1.1.110`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show nve vni 10110 detail` potwierdza `IR` na DCI, `239.1.1.110` w `DC-ALPHA`, a `show l2route evpn imet` zawiera PIP `10.200.10.21/22`.'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zakładaj, że łącze operatora DCI wspiera ramki jumbo tylko na podstawie `mtu 9216` na własnym porcie `ALPHA-BGW-01`; usługi L3VPN/MPLS często tną IP MTU na 1500B–1526B, dopóki nie zweryfikujesz ścieżki testem `df-bit` >= 1554 bajty.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli operator DCI podczas przełączenia niespodziewanie wymusza MTU 1500B, tymczasowo przytnij TCP MSS (`ip tcp adjust-mss 1380` na SVI lub NGFW) jako doraźne obejście i usuń `adjust-mss` po potwierdzeniu 9000+ MTU testem `df-bit`.'
        }
      ],
      cliTitles: [
        'Diagnostyka niezgodności RT, soft-reconfig Adj-RIB-In i tras jednokierunkowych (Simulated evidence)',
        'End-to-end test Jumbo MTU przez df-bit oraz inspekcja Multi-Site Type-3 IMET (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ping 10.200.100.1 source 10.100.100.1 packet-size 1554 df-bit` od razu wykrywa przycinanie MTU przez operatora, porównanie `received-routes` i `vrf TENANT-ERP` ujawnia odrzut RT, a `show l2route evpn imet all vni 10110` potwierdza PIP `10.200.10.21/22`.',
      comparisonTable: {
        title: 'Sygnatury usterek i testy izolujące Walks #13–#16',
        headers: ['Walk ID', 'Mechanizm awarii', 'Co nadal działa', 'Rozstrzygający test diagnostyczny'],
        rows: [
          ['Walk #13', 'Brakujący import RT (`65200` vs `65000`)', 'Sesja DCI eBGP `Established`', 'Obecna w `received-routes`, brak w `vrf`'],
          ['Walk #14', 'Brak trasy powrotnej', 'Pakiet w przód dociera do NIC', '`tcpdump` na celu widzi SYN; `show ip route` do źródła puste'],
          ['Walk #15', 'DCI IP MTU 1500 (< 1550B VXLAN)', 'BGP, OSPF i 64B ICMP działają', '`ping ... packet-size 1554 df-bit` ma 100% strat'],
          ['Walk #16', 'Tłumaczenie BUM multicast-to-IR', 'Ruch unicast Type-2 bez zmian', '`show l2route evpn imet` i status DF dla VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesje SSH/HTTPS między `DC-ALPHA` i `DC-BETA` zawieszają się po banerze logowania przy działającym ping ICMP',
          causes: [
            'Łącze operatora `DCI-CARRIER-A` ma MTU 1500B i zrzuca enkapsulowane w VXLAN segmenty TCP 1550B (`DF=1`), podczas gdy małe SYN/ICMP przechodzą.',
            'Komunikat ICMP Frag-Needed z PE wraca w underlay na `10.100.100.1` i nie dociera do najemcy `10.10.110.21`.'
          ],
          resolution: [
            'Uruchom `ping 10.200.100.1 source 10.100.100.1 packet-size 1554 df-bit` (oraz `9000 df-bit`) po obu łączach operatorów.',
            'Podnieś MTU u operatora do >= 9216 (minimum 1600+ z CloudSec) lub doraźnie ogranicz TCP MSS.'
          ]
        },
        {
          symptom: 'W rozciągniętym `VLAN 110` pojawiają się duplikaty odpowiedzi broadcast/ARP między `DC-ALPHA` i `DC-BETA`',
          causes: [
            'Oba węzły `ALPHA-BGW-01` i `ALPHA-BGW-02` wybrały się na DF dla `L2VNI 10110` przez rozbieżność IMET/ES lub brak wzajemnej widoczności.',
            'Każdy BGW powiela tę samą ramkę jako osobny unicast IR po DCI.'
          ],
          resolution: [
            'Sprawdź, czy BGW widzą wzajemnie swoje PIP (`show bgp l2vpn evpn route-type 3` i `show nve multisite dci-links`).',
            'Potwierdź identyczne `evpn multisite border-gateway 100` na obu BGW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak podczas mostka awaryjnego szybko odróżnić Walk #13 (brakujący import RT) od Walk #14 (brak trasy powrotnej)?',
          a: 'B1-B2: Sprawdź najpierw `show ip route <dst> vrf TENANT-ERP` na Leafie źródłowym: brak trasy oznacza problem ścieżki w przód (#13); obecność trasy i dotarcie SYN do celu bez odpowiedzi oznacza ścieżkę powrotną (#14). Szczegóły Senior: W Walk #13 wejściowy Leaf zrzuca ruch lokalnie, a `received-routes` vs `vrf` na `ALPHA-BGW` ujawnia odrzucenie RT. W Walk #14 pakiety w przód docierają do NIC `10.20.211.51`, a `show ip route <src>` na `BETA-LEAF-201` jest puste. Uzupełnienie: Co włączyć w BGP, aby podejrzeć `received-routes`? `soft-reconfiguration inbound` (lub `clear bgp l2vpn evpn * soft in`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w Walk #15 `ping` przechodzi, a sesje TLS/SSH zamierają przy DCI MTU 1500B?',
          a: 'B1-B2: Małe pakiety ping i TCP SYN mieszczą się w 1500B nawet z nagłówkami VXLAN, podczas gdy pełne 1500B segmenty danych rosną do 1550+ bajtów i giną. Szczegóły Senior: Zwykły ICMP (64B) z 50B narzutu VXLAN ma <160B. Ale 1500B TCP z `DF=1` rośnie do 1550B (lub ~1582B z CloudSec). Operator DCI zrzuca pakiet, a jego ICMP Frag-Needed trafia na VIP `10.100.100.1` w underlay zamiast do hosta najemcy, psując PMTUD. Uzupełnienie: Jakie minimalne MTU DCI jest potrzebne z CloudSec? Co najmniej 1600+ bajtów (zalecane 9216 end-to-end).',
          difficulty: 'Intermediate'
        },
        {
          q: 'W Walk #16 dlaczego `DC-ALPHA` i `DC-BETA` używają Type-3 Ingress Replication po DCI, nawet jeśli obie fabryki działają na multicascie PIM ASM?',
          a: 'B1-B2: Operatorzy DCI rzadko wspierają multicast klienta na zróżnicowanych łączach L3, więc BGW tłumaczą multicast na kopie unicast IR. Szczegóły Senior: W `DC-ALPHA` ASM (`239.1.1.110`) efektywnie rozsyła BUM do lokalnych Leaf. `ALPHA-BGW-01` (DF dla `10110`) dekapsuluje multicast i wysyła unicast VXLAN do PIP zdalnych BGW (`10.200.10.21`) z listy Type-3 IMET, a `BETA-BGW-01` wstrzykuje go do lokalnej grupy `239.2.2.110`. Uzupełnienie: Dlaczego IMET używa PIP zamiast VIP? Do jednoznacznej identyfikacji źródła przy split-horizon i DF.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli `ALPHA-BGW-01` i `ALPHA-BGW-02` stracą wzajemną widoczność swoich PIP w fabryce przy aktywnych łączach DCI, co stanie się z BUM w Walk #16?',
          a: 'B1-B2: Oba BGW stracą spójność IMET/ES i mogą jednocześnie ogłosić się DF, duplikując ruch BUM przez DCI. Szczegóły Senior: Elekcja DF wymaga wzajemnej widoczności BGW przez EVPN Type-3/Type-4. W stanie split-brain oba BGW wyślą lokalny BUM na DCI i wpuszczą zdalny BUM do `DC-ALPHA`, podwajając burze broadcastowe. Uzupełnienie: Czy `suppress-arp` zmniejsza skutki takiego podziału? Tak, ponieważ znane zapytania ARP otrzymują odpowiedź lokalnie bez wejścia do BUM.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtwarzanie odrzutów RT, tras jednokierunkowych, DCI MTU i BUM IR (#13–#16)',
        objectives: [
          'Odróżnić błąd importu RT (#13) od braku trasy powrotnej (#14)',
          'Wykryć blackhole 1500B DCI MTU testami `df-bit` i zweryfikować DF dla Type-3 IMET'
        ],
        steps: [
          'Zmień eksportowany RT na `BETA-BGW-01` dla testowego VRF i potwierdź obecność NLRI w `Adj-RIB-In` przy pustym FIB.',
          'Zmniejsz MTU testowego łącza DCI do `1500` i porównaj 64B `ping` z transmisją 1500B `df-bit`.',
          'Sprawdź `show l2route evpn imet all vni 10110` pod kątem obecności `10.200.10.21/22` i pojedynczego aktywnego DF.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. ms5d2c-fwd-walks-17-to-20
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-walks-17-to-20',
    {
      title: 'Multi-Site Packet Walks #17–#20: ARP Suppression vs Glean, збій DNS, асиметрія FW і Fabric-Tracking',
      designBrief:
        'Простежте тонкі експлуатаційні Packet Walks #17–#20: локальний проксі ARP Suppression проти міжсайтового ARP Glean, зупинку застосунку через DNS у `TENANT-SHARED`, асиметричний дроп на `FW-BETA-HA` та перемикання `evpn multisite fabric-tracking`.',
      overview:
        'Не кожен збій у Multi-Site є фізичним обривом лінка. Packet Walks **#17–#20** розбирають чотири підступні виробничі інциденти: **#17** (ARP Suppression Hit відповідає локально з Type-2 проти ARP Glean Miss для мовчазного хоста), **#18** (застосунок не працює за іменем через збій `L3VNI 50900` DNS при повністю живому `L3VNI 50100`), **#19** (stateful `FW-BETA-HA` скидає зворотний SYN-ACK від потоку, відкритого через `FW-ALPHA-HA`) та **#20** (`ALPHA-BGW-01` втрачає аплінки до спайнів, але зберігає порт DCI, активуючи `fabric-tracking`).',
      keyConcepts: [
        {
          term: 'ARP Suppression Proxy проти ARP Glean для мовчазного хоста (Walk #17)',
          detail: 'З увімкненим `suppress-arp` на `L2VNI 10110` `ALPHA-LEAF-101` відповідає на ARP до відомого віддаленого `10.10.110.51` локально без перетину DCI. Якщо хост мовчазний (відсутній IP у Type-2), Leaf переходить до флуду ARP через Type-3 IMET.'
        },
        {
          term: 'Залежність від DNS маскує справний Data Plane застосунку (Walk #18)',
          detail: 'У EuroForge `TENANT-ERP` (`L3VNI 50100`) може проходити 100% прямих IP-тестів (`ping 10.20.211.51`), поки всі застосунки падають через збій маршруту чи витоку до `10.90.0.53` (`TENANT-SHARED` `L3VNI 50900`).'
        },
        {
          term: 'Асиметричне скидання стану на парних NGFW майданчиків (Walk #19)',
          detail: 'Оскільки `FW-ALPHA-HA` і `FW-BETA-HA` не синхронізують TCP-стан через DCI, будь-яка сесія, що вийшла крізь `FW-ALPHA-HA` і повернулася на `FW-BETA-HA`, одразу знищується як `no-session`.'
        },
        {
          term: 'Ізоляція відмови фабрики через BGW `fabric-tracking` (Walk #20)',
          detail: 'Якщо `ALPHA-BGW-01` втрачає всі лінки до `ALPHA-SPINE-101/102`, `evpn multisite fabric-tracking` гасить `loopback100` (`10.100.100.1`) на боці DCI і відкликає маршрути з DCI eBGP, переводячи `BETA-BGW` на `ALPHA-BGW-02`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #17: Міжмайданчиковий ARP Suppression (Hit) проти Silent-Host ARP Glean (Miss)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) шле ARP для `10.10.110.51` (`0050.56bb.0201`, `DC-BETA`, `VLAN 110`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L2VNI 10110`).',
            '3. **VLAN і VNI**: `VLAN 110` -> `L2VNI 10110` (локальний проксі при Hit; Type-3 IMET `239.1.1.110` / DCI IR при Miss).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`, `suppress-arp` активний на `member vni 10110`).',
            '5. **Локальний BGW**: **Немає** при Hit; `ALPHA-BGW-01` (DF, PIP `10.100.10.11`) при Miss.',
            '6. **Транспорт DCI**: **Немає** при Hit; unicast Type-3 IR через `DCI-CARRIER-A/B` при Miss.',
            '7. **Віддалений BGW**: **Немає** при Hit; `BETA-BGW-01` (DF, PIP `10.200.10.21`) при Miss.',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (уже передав Type-2 при Hit; доставляє broadcast ARP Request до порту `10.10.110.51` при Miss).',
            '9. **Залежності Control Plane**: При Hit `BETA-LEAF-201` заздалегідь експортував Type-2 (`0050.56bb.0201` + `10.10.110.51`) до кешу `ip arp suppression-cache` на `ALPHA-LEAF-101`. При Miss мовчазний `10.10.110.51` не має IP в Type-2, і Leaf флудить ARP.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: При Hit `ALPHA-LEAF-101` генерує ARP Reply (`SMAC 0050.56bb.0201`, `DMAC 0050.56aa.0101`) локально без VXLAN. При Miss broadcast проходить `10.100.2.101 -> 239.1.1.110` -> `ALPHA-BGW-01 (10.100.10.11) -> BETA-BGW-01 (10.200.10.21) -> 239.2.2.110 -> BETA-LEAF-201`.',
            '11. **Пошук пересилання**: `ALPHA-LEAF-101` перевіряє апаратний TCAM (`arp-ether`); Hit = локальна відповідь, Miss = Type-3 BUM флуд.',
            '12. **Зворотний шлях**: При Miss відповідь `10.10.110.51` породжує Type-2 (`Seq 0`) і unicast ARP Reply назад через `BETA-BGW -> ALPHA-BGW -> ALPHA-LEAF-101`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show ip arp suppression-cache vlan 110` на `ALPHA-LEAF-101` показує `10.10.110.51 -> 0050.56bb.0201` з прапором `R` через `10.100.100.1`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #18: Зупинка застосунку через DNS (L3VNI 50100 справний, L3VNI 50900 DNS не працює)',
          detail: [
            '1. **Джерело / Призначення**: `10.20.211.51` (`DC-BETA` клієнт) запитує `erp-db.euroforge.internal` у `10.90.0.53` (`DC-ALPHA`, `TENANT-SHARED`) перед підключенням до `10.10.111.31` (`DC-ALPHA`, `TENANT-ERP`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`50100`) з витоком у `TENANT-SHARED` (`50900`).',
            '3. **VLAN і VNI**: UDP/53 DNS іде у `VLAN 211` -> `L3VNI 50900` (зламаний!), тоді як TCP/443 іде у `L3VNI 50100` (справний!).',
            '4. **Вхідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '5. **Локальний BGW**: `BETA-BGW-01/02` (відсутній `vrf context TENANT-SHARED` або `member vni 50900 associate-vrf`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (не переносить `L3VNI 50900` з `DC-BETA` або пакет скидається на `BETA-BGW`).',
            '7. **Віддалений BGW**: `ALPHA-BGW-01/02` (має `TENANT-SHARED`, але не отримує UDP/53 з `DC-BETA`).',
            '8. **Вихідний Leaf**: `ALPHA-LEAF-104` (`10.90.0.53` простоює).',
            '9. **Залежності Control Plane**: Без `TENANT-SHARED` (`50900`) на `BETA-BGW` маршрут `10.90.0.53` або не доходить до `BETA-LEAF-201`, або втрачається при інкапсуляції на `BETA-BGW`, зупиняючи DNS до встановлення TCP/443.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: UDP/53 губиться на `BETA-LEAF-201` чи `BETA-BGW` (`L3VNI 50900`), тоді як ручний `curl http://10.10.111.31` по `L3VNI 50100` успішний.',
            '11. **Пошук пересилання**: `BETA-LEAF-201` не знаходить `10.90.0.53` (або втрачає на BGW), тоді як `10.10.111.31` (`L3VNI 50100`) маршрутизується чисто.',
            '12. **Зворотний шлях**: Зупинка до появи DNS-відповіді (таймаут після 5 с повторів).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `ping 10.10.111.31 vrf TENANT-ERP` із `BETA-LEAF-201` проходить, а `ping 10.90.0.53 vrf TENANT-ERP` падає і `show nve vni 50900` відсутній на `BETA-BGW-01`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #19: Асиметричне скидання на NGFW (Вихід через FW-ALPHA-HA, повернення на FW-BETA-HA)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`DC-ALPHA` `VLAN 110`) -> `172.16.50.10` (корпоративний WAN App) через два кластери `FW-ALPHA-HA` і `FW-BETA-HA`.',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`) -> зовнішній WAN VRF.',
            '3. **VLAN і VNI**: Вихід `VLAN 110` -> `ALPHA-LEAF-103` -> `FW-ALPHA-HA` -> `WAN-RTR-ALPHA`; Повернення `WAN-RTR-BETA` -> `FW-BETA-HA` -> `BETA-LEAF-203` -> `L3VNI 50100` -> `BETA-BGW` -> `ALPHA-BGW` -> `ALPHA-LEAF-101`.',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Локальний / Віддалений FW і BGW**: Вихід через `FW-ALPHA-HA`; зворотний пакет влучає у `FW-BETA-HA` (**ТОЧКА ВТРАТИ**!).',
            '6. **Транспорт DCI**: Зворотний трафік не доходить до DCI, бо `FW-BETA-HA` скидає SYN-ACK перед `BETA-LEAF-203`.',
            '7. **Віддалений BGW**: `BETA-BGW` не задіяний на зламаному поверненні.',
            '8. **Вихідний Leaf**: `ALPHA-LEAF-103` (вихід) / `BETA-LEAF-203` (повернення).',
            '9. **Залежності Control Plane**: Обидва `FW-ALPHA-HA` і `FW-BETA-HA` анонсують розтягнутий `10.10.110.0/24` до WAN з рівними AS-Path і MED, тому WAN балансує повернення до `10.10.110.21` через `WAN-RTR-BETA -> FW-BETA-HA`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Вихідний TCP SYN створює стан `SYN_SENT` на `FW-ALPHA-HA`. Зворотний SYN-ACK приходить з WAN на `FW-BETA-HA` (802.1Q) і миттєво знищується stateful-рушієм (`tcp-non-syn` / `no-session`).',
            '11. **Пошук пересилання**: Ядро WAN робить ECMP для `10.10.110.0/24` між `WAN-RTR-ALPHA` і `WAN-RTR-BETA`.',
            '12. **Зворотний шлях**: Зупинено лічильником stateful-дропів на `FW-BETA-HA`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `FW-ALPHA-HA` показує надіслані `SYN` із `0` зворотних байтів; `FW-BETA-HA` логує `SYN-ACK without session` для `172.16.50.10 -> 10.10.110.21`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #20: Перемикання BGW Fabric-Tracking (ALPHA-BGW-01 втрачає лінки Spine при живому DCI)',
          detail: [
            '1. **Джерело / Призначення**: `10.20.211.51` (`DC-BETA`) -> `10.10.111.31` (`DC-ALPHA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Вхід `VLAN 211` (`10211`) -> `L3VNI 50100` -> Вихід `VLAN 111` (`10111`).',
            '4. **Вхідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '5. **Локальний BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` маршрутизує `10.100.100.1/32` виключно на `ALPHA-BGW-02` (не на `ALPHA-BGW-01`).',
            '7. **Віддалений BGW**: `ALPHA-BGW-02` активний; `ALPHA-BGW-01` втратив усі лінки до спайнів (`Eth1/49-50`), активувавши `evpn multisite fabric-tracking`.',
            '8. **Вихідний Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '9. **Залежності Control Plane**: Після падіння `Eth1/49-50` `ALPHA-BGW-01` відкликає DCI-анонс `10.100.100.1/32` та EVPN-маршрути у бік `DCI-CARRIER-A/B` і гасить `loopback100` з боку DCI, хоча `Eth1/51` (DCI) фізично Up/Up. `DCI-CARRIER-A/B` миттєво переводить весь потік `10.100.100.1` на `ALPHA-BGW-02`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Seg 1 (`10.200.2.201 -> 10.200.100.1`, `VNI 50100`) -> `BETA-BGW` -> Seg 2 (`10.200.100.1 -> 10.100.100.1`, направлений DCI на `ALPHA-BGW-02`) -> `ALPHA-BGW-02` -> Seg 3 (`10.100.100.1 -> 10.100.2.103`, `VNI 50100`) -> `ALPHA-LEAF-103`.',
            '11. **Пошук пересилання**: RIB на `DCI-CARRIER-A` видаляє next-hop `ALPHA-BGW-01` для `10.100.100.1/32`, унеможливлюючи blackhole в ізольований BGW.',
            '12. **Зворотний шлях**: `ALPHA-LEAF-103` -> `ALPHA-BGW-02` -> DCI -> `BETA-BGW` -> `BETA-LEAF-201`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show nve multisite fabric-links` на `ALPHA-BGW-01` показує `Eth1/49-50 Down`, `MultiSite VIP: Down`, а `DCI-CARRIER-A` бачить `10.100.100.1/32` лише через `ALPHA-BGW-02`.'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Ніколи не впроваджуйте `evpn multisite dci-tracking` без одночасного `evpn multisite fabric-tracking` на кожному фізичному лінку до Spine на кожному BGW; захист лише з боку DCI лишає фабрику вразливою до тихого blackhole при втраті внутрішніх аплінків.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною `suppress-arp`, BGP MED/AS-Path фаєрволів чи інтерфейсів `fabric-tracking` зніміть `checkpoint pre-fwd-guardrails`; при аварійній асиметрії NGFW тимчасово закріпіть анонси розтягнутого `/24` у WAN за `DC-ALPHA` через AS-Path prepend на `DC-BETA` або відкотіть через `rollback running-config checkpoint pre-fwd-guardrails`.'
        }
      ],
      cliTitles: [
        'Перевірка кешу ARP Suppression, лічильників Glean та шляху DNS у TENANT-SHARED (Simulated evidence)',
        'Перевірка статусу Fabric-Tracking та пріоритету зворотного шляху фаєрволів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip arp suppression-cache vlan 110` розрізняє локальні та віддалені `R` записи, `show nve vni 50900` ізолює DNS-затримку Walk #18 від справного `L3VNI 50100`, а `show nve multisite fabric-links` підтверджує відкликання через `fabric-tracking` на `ALPHA-BGW-01`.',
      comparisonTable: {
        title: 'Приховані сигнатури експлуатаційних збоїв Walks #17–#20',
        headers: ['Walk ID', 'Оманливий симптом', 'Першопричина на рівні', 'Швидка команда перевірки'],
        rows: [
          ['Walk #17', 'Мовчазна ВМ втрачає 1-й ping, далі працює', 'Промах ARP Suppression -> IMET Glean', '`show ip arp suppression-cache vlan 110`'],
          ['Walk #18', 'Застосунок падає за DNS-іменем, працює за IP', 'Відсутній `L3VNI 50900` (`TENANT-SHARED`)', '`show nve vni 50900` і `show ip route 10.90.0.53`'],
          ['Walk #19', 'TCP SYN пішов; жодної відповіді клієнту', 'WAN ECMP направляє на stateful `FW-BETA-HA`', 'Порівняти логи дропів `FW-ALPHA-HA` проти `FW-BETA-HA`'],
          ['Walk #20', 'Порт DCI Up/Up, але трафік до сайту зникає', 'Впали аплінки Spine без `fabric-tracking`', '`show nve multisite fabric-links` на BGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Walk #17 `suppress-arp` не відповідає для відомого віддаленого хоста `10.10.110.51`, безперервно флудячи ARP у DCI',
          causes: [
            '`BETA-LEAF-201` вивчив лише L2 MAC `0050.56bb.0201` без IP `10.10.110.51` (мовчазний хост або відсутній SVI `vlan110` на `BETA-LEAF-201`).',
            'Або регіон TCAM `arp-ether` лишився нульовим на EX/FX Leaf.'
          ],
          resolution: [
            'Переконайтеся, що `interface vlan110` піднятий (`up/up`) на `BETA-LEAF-201`, та перевірте `show hardware access-list tcam region | include arp-ether`.',
            'Перевірте наявність MAC та IP у `show ip arp suppression-cache vlan 110`.'
          ]
        },
        {
          symptom: 'У Walk #20 вимкнення аплінків до спайнів на `ALPHA-BGW-01` залишає `10.100.100.1/32` в анонсах до `DCI-CARRIER-A`',
          causes: [
            '`evpn multisite fabric-tracking` пропущено на одному з аплінків до Spine (`Eth1/50`) або застосовано на сабінтерфейс замість фізичного порту.',
            'Або `ALPHA-BGW-01` має обхідний шлях iBGP/IGP через `ALPHA-BGW-02`, що тримає небажаний фабричний лінк під відстеженням.'
          ],
          resolution: [
            'Додайте `evpn multisite fabric-tracking` на **кожен** фізичний порт у бік Spine (`Eth1/49`, `Eth1/50`) на обох BGW.',
            'Перевірте `show nve multisite fabric-links`, щоб переконатися у відстеженні всіх справжніх аплінків.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли на розтягнутому `VLAN 110` увімкнено `suppress-arp`, як `ALPHA-LEAF-101` обробляє ARP-запит для мовчазної віддаленої ВМ у `DC-BETA` (Walk #17)?',
          a: 'B1-B2: При промаху кешу `ALPHA-LEAF-101` переходить до флуду ARP через фабрику й DCI за Type-3 IMET, щоб віддалена ВМ відповіла. Деталі Senior: `suppress-arp` відповідає локально лише за наявності пари IP+MAC у `ip arp suppression-cache` (з Type-2). Для мовчазної ВМ `ALPHA-LEAF-101` шле ARP Broadcast у `239.1.1.110` -> `ALPHA-BGW-01 (DF)` -> DCI IR -> `BETA-BGW-01 (DF)` -> `BETA-LEAF-201`, що витягує відповідь і заселяє Type-2. Уточнення: Навіщо SVI `vlan110` на `BETA-LEAF-201`? Без нього Leaf не снупить IP в ARP для Type-2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому в Walk #18 `ping 10.10.111.31 vrf TENANT-ERP` проходив, тоді як усі застосунки падали?',
          a: 'B1-B2: Застосунки залежали від DNS (`10.90.0.53` у `TENANT-SHARED` `L3VNI 50900`), який вийшов із ладу незалежно від `TENANT-ERP` (`L3VNI 50100`). Деталі Senior: Спільні сервіси використовують окремий L3VNI (`50900`) та RT (`65000:50900`). Відсутність `member vni 50900 associate-vrf` на `BETA-BGW-01` чи пошкоджений `import map` ламають UDP/53 при повністю живому `L3VNI 50100`. Уточнення: Як убезпечити `DC-BETA` від збою DNS у `DC-ALPHA`? Розмістити локальний DNS-резолвер (`10.90.1.53`) у `DC-BETA` `TENANT-SHARED`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У Walk #19 чому `FW-BETA-HA` скидає зворотний трафік для `10.10.110.21`, хоча політика безпеки на обох фаєрволах ідентична?',
          a: 'B1-B2: Фаєрволи зберігають стан сесій — `FW-ALPHA-HA` володіє таблицею зʼєднання, тож `FW-BETA-HA` не знає про вихідний SYN і скидає SYN-ACK. Деталі Senior: Без синхронізації стану між двома ЦОД кожен кластер бачить лише власні сесії. Рівний анонс розтягнутого `/24` (`10.10.110.0/24`) у WAN з обох ЦОД спричиняє ECMP-розщеплення зворотного трафіку. Уточнення: Назвіть два детерміновані рішення. (1) SNAT на кожному кластері фаєрволів до WAN або (2) асиметричний пріоритет `/24` із хост-маршрутами `/32`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `evpn multisite fabric-tracking` запобігає blackholing, коли `ALPHA-BGW-01` втрачає аплінки до спайнів (`Eth1/49-50`) за живого порту DCI `Eth1/51` (Walk #20)?',
          a: 'B1-B2: Механізм бачить падіння всіх портів фабрики й вимикає Multi-Site VIP на боці DCI, щоб віддалені ЦОД припинили слати трафік. Деталі Senior: Без `fabric-tracking` DCI eBGP лишався б `Established`, а `DCI-CARRIER-A` продовжував би слати 50% трафіку `10.100.100.1` у ізольований `ALPHA-BGW-01`. З `fabric-tracking` втрата всіх звʼязків зі спайнами гасить `loopback100` на боці DCI, відкликає `10.100.100.1/32` та EVPN-маршрути, і `DCI-CARRIER-A` перемикає 100% на `ALPHA-BGW-02`. Уточнення: Чи вимикає це PIP `10.100.10.11`? Ні, PIP лишається для менеджменту/BGP, тоді як VIP і NVE Multi-Site пересилання відкликаються.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ARP Suppression, залежності DNS та BGW Fabric-Tracking (#17–#20)',
        objectives: [
          'Спостерігати ARP Suppression Hit проти Silent-Host Glean між `DC-ALPHA` і `DC-BETA`',
          'Перевірити зняття DCI VIP `10.100.100.1` через `fabric-tracking` при падінні всіх аплінків Spine'
        ],
        steps: [
          'Перевірте `show ip arp suppression-cache vlan 110` на `ALPHA-LEAF-101` до та після очищення ARP хоста `10.10.110.51` на `BETA-LEAF-201`.',
          'У лабораторії тимчасово приберіть `member vni 50900` на `BETA-BGW-01`, щоб переконатися: прямий IP у `L3VNI 50100` працює, а DNS `10.90.0.53` зависає; далі поверніть `50900`.',
          'Вимкніть лінки до спайнів `Eth1/49-50` на `ALPHA-BGW-01` і перевірте, що `DCI-CARRIER-A` видалив `ALPHA-BGW-01` для `10.100.100.1/32`.'
        ]
      }
    },
    {
      title: 'Multi-Site Packet Walks #17–#20: ARP Suppression vs Glean, awaria DNS, asymetria FW i Fabric-Tracking',
      designBrief:
        'Prześledź subtelne awarie Packet Walks #17–#20: lokalne proxy ARP Suppression vs międzyośrodkowy ARP Glean, zatrzymanie aplikacji przez DNS w `TENANT-SHARED`, asymetryczne odrzucanie na `FW-BETA-HA` oraz przełączenie `evpn multisite fabric-tracking`.',
      overview:
        'Nie każda awaria w Multi-Site wynika z przecięcia światłowodu. Packet Walks **#17–#20** wyjaśniają cztery podstępne scenariusze produkcyjne: **#17** (ARP Suppression Hit odpowiada lokalnie z Type-2 vs ARP Glean Miss dla milczącego hosta), **#18** (aplikacja nie działa po nazwie przez awarię `L3VNI 50900` DNS mimo w pełni sprawnego `L3VNI 50100`), **#19** (stanowy `FW-BETA-HA` odrzuca powrotny SYN-ACK sesji otwartej przez `FW-ALPHA-HA`) oraz **#20** (`ALPHA-BGW-01` traci łącza do Spine przy działającym porcie DCI, uruchamiając `fabric-tracking`).',
      keyConcepts: [
        {
          term: 'ARP Suppression Proxy vs ARP Glean dla milczącego hosta (Walk #17)',
          detail: 'Z aktywnym `suppress-arp` na `L2VNI 10110` `ALPHA-LEAF-101` odpowiada na ARP do znanego zdalnego `10.10.110.51` lokalnie bez przechodzenia przez DCI. Gdy host milczy (brak IP w Type-2), Leaf zalewa ARP przez Type-3 IMET.'
        },
        {
          term: 'Zależność od DNS maskująca sprawny Data Plane aplikacji (Walk #18)',
          detail: 'W EuroForge `TENANT-ERP` (`L3VNI 50100`) może przechodzić 100% testów bezpośrednio po IP (`ping 10.20.211.51`), podczas gdy aplikacje zawodzą przez błąd trasy lub wycieku do `10.90.0.53` (`TENANT-SHARED` `L3VNI 50900`).'
        },
        {
          term: 'Asymetryczne odrzucanie sesji na bliźniaczych NGFW ośrodków (Walk #19)',
          detail: 'Ponieważ `FW-ALPHA-HA` i `FW-BETA-HA` nie synchronizują stanu TCP przez DCI, każde połączenie wychodzące przez `FW-ALPHA-HA` i wracające na `FW-BETA-HA` jest natychmiast odrzucane jako `no-session`.'
        },
        {
          term: 'Izolacja awarii fabryki przez BGW `fabric-tracking` (Walk #20)',
          detail: 'Gdy `ALPHA-BGW-01` traci wszystkie łącza do `ALPHA-SPINE-101/102`, `evpn multisite fabric-tracking` zamyka `loopback100` (`10.100.100.1`) po stronie DCI i wycofuje trasy z DCI eBGP, przełączając `BETA-BGW` na `ALPHA-BGW-02`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #17: Międzyośrodkowy ARP Suppression (Hit) vs Silent-Host ARP Glean (Miss)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) pyta ARP o `10.10.110.51` (`0050.56bb.0201`, `DC-BETA`, `VLAN 110`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L2VNI 10110`).',
            '3. **VLAN-y i VNI**: `VLAN 110` -> `L2VNI 10110` (lokalne proxy przy Hit; Type-3 IMET `239.1.1.110` / DCI IR przy Miss).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`, aktywny `suppress-arp` na `member vni 10110`).',
            '5. **Lokalny BGW**: **Brak** przy Hit; `ALPHA-BGW-01` (DF, PIP `10.100.10.11`) przy Miss.',
            '6. **Transport DCI**: **Brak** przy Hit; unicast Type-3 IR przez `DCI-CARRIER-A/B` przy Miss.',
            '7. **Zdalny BGW**: **Brak** przy Hit; `BETA-BGW-01` (DF, PIP `10.200.10.21`) przy Miss.',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (wyeksportował już Type-2 przy Hit; dostarcza broadcast ARP Request do portu `10.10.110.51` przy Miss).',
            '9. **Zależności Control Plane**: Przy Hit `BETA-LEAF-201` wcześniej ogłosił Type-2 (`0050.56bb.0201` + `10.10.110.51`) do pamięci `ip arp suppression-cache` na `ALPHA-LEAF-101`. Przy Miss milczący `10.10.110.51` nie ma IP w Type-2 i Leaf zalewa ARP.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Przy Hit `ALPHA-LEAF-101` tworzy ARP Reply (`SMAC 0050.56bb.0201`, `DMAC 0050.56aa.0101`) lokalnie bez VXLAN. Przy Miss broadcast idzie przez `10.100.2.101 -> 239.1.1.110` -> `ALPHA-BGW-01 (10.100.10.11) -> BETA-BGW-01 (10.200.10.21) -> 239.2.2.110 -> BETA-LEAF-201`.',
            '11. **Lookup przekazywania**: `ALPHA-LEAF-101` sprawdza sprzętowy TCAM (`arp-ether`); Hit = odpowiedź lokalna, Miss = zalanie Type-3 BUM.',
            '12. **Ścieżka powrotna**: Przy Miss odpowiedź `10.10.110.51` generuje Type-2 (`Seq 0`) i unicast ARP Reply przez `BETA-BGW -> ALPHA-BGW -> ALPHA-LEAF-101`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show ip arp suppression-cache vlan 110` na `ALPHA-LEAF-101` pokazuje `10.10.110.51 -> 0050.56bb.0201` z flagą `R` przez `10.100.100.1`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #18: Zatrzymanie aplikacji zależnej od DNS (L3VNI 50100 sprawny, L3VNI 50900 DNS uszkodzony)',
          detail: [
            '1. **Źródło / Cel**: `10.20.211.51` (klient `DC-BETA`) rozwiązuje `erp-db.euroforge.internal` na `10.90.0.53` (`DC-ALPHA`, `TENANT-SHARED`) przed połączeniem z `10.10.111.31` (`DC-ALPHA`, `TENANT-ERP`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`50100`) z wyciekiem do `TENANT-SHARED` (`50900`).',
            '3. **VLAN-y i VNI**: UDP/53 DNS idzie przez `VLAN 211` -> `L3VNI 50900` (uszkodzony!), natomiast TCP/443 korzysta z `L3VNI 50100` (sprawny!).',
            '4. **Leaf wejściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '5. **Lokalny BGW**: `BETA-BGW-01/02` (brak `vrf context TENANT-SHARED` lub `member vni 50900 associate-vrf`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (nie przenosi `L3VNI 50900` z `DC-BETA` lub pakiet jest zrzucany na `BETA-BGW`).',
            '7. **Zdalny BGW**: `ALPHA-BGW-01/02` (posiada `TENANT-SHARED`, lecz nie dostaje UDP/53 z `DC-BETA`).',
            '8. **Leaf wyjściowy**: `ALPHA-LEAF-104` (`10.90.0.53` nie otrzymuje zapytań).',
            '9. **Zależności Control Plane**: Bez `TENANT-SHARED` (`50900`) na `BETA-BGW` trasa `10.90.0.53` nie trafia na `BETA-LEAF-201` lub ginie przy enkapsulacji na `BETA-BGW`, blokując DNS przed nawiązaniem TCP/443.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Pakiet UDP/53 ginie na `BETA-LEAF-201` lub `BETA-BGW` (`L3VNI 50900`), podczas gdy ręczny `curl http://10.10.111.31` po `L3VNI 50100` działa poprawnie.',
            '11. **Lookup przekazywania**: `BETA-LEAF-201` nie rozwiązuje `10.90.0.53` (lub zrzuca na BGW), podczas gdy `10.10.111.31` (`L3VNI 50100`) trasuje się czysto.',
            '12. **Ścieżka powrotna**: Awaria przed otrzymaniem odpowiedzi DNS (timeout po 5 s powtórzeń).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `ping 10.10.111.31 vrf TENANT-ERP` z `BETA-LEAF-201` przechodzi, a `ping 10.90.0.53 vrf TENANT-ERP` zawodzi i brak `show nve vni 50900` na `BETA-BGW-01`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #19: Asymetryczne odrzucenie na NGFW (Wyjście przez FW-ALPHA-HA, powrót na FW-BETA-HA)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`DC-ALPHA` `VLAN 110`) -> `172.16.50.10` (aplikacja korporacyjna WAN) przez dwa klastry `FW-ALPHA-HA` i `FW-BETA-HA`.',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`) -> zewnętrzny WAN VRF.',
            '3. **VLAN-y i VNI**: Wyjście `VLAN 110` -> `ALPHA-LEAF-103` -> `FW-ALPHA-HA` -> `WAN-RTR-ALPHA`; Powrót `WAN-RTR-BETA` -> `FW-BETA-HA` -> `BETA-LEAF-203` -> `L3VNI 50100` -> `BETA-BGW` -> `ALPHA-BGW` -> `ALPHA-LEAF-101`.',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Lokalny / Zdalny FW i BGW**: Wyjście przez `FW-ALPHA-HA`; pakiet powrotny trafia do `FW-BETA-HA` (**PUNKT ODRZUTU**!).',
            '6. **Transport DCI**: Ruch powrotny nie dociera do DCI, ponieważ `FW-BETA-HA` zrzuca SYN-ACK przed `BETA-LEAF-203`.',
            '7. **Zdalny BGW**: `BETA-BGW` nie uczestniczy w zerwanym powrocie.',
            '8. **Leaf wyjściowy**: `ALPHA-LEAF-103` (wyjście) / `BETA-LEAF-203` (powrót).',
            '9. **Zależności Control Plane**: Oba klastry `FW-ALPHA-HA` i `FW-BETA-HA` ogłaszają rozciągnięty `10.10.110.0/24` do WAN z równym AS-Path i MED, więc sieć WAN kieruje powrót dla `10.10.110.21` przez `WAN-RTR-BETA -> FW-BETA-HA`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Wychodzący TCP SYN zakłada stan `SYN_SENT` na `FW-ALPHA-HA`. Powracający SYN-ACK dociera z WAN do `FW-BETA-HA` (802.1Q) i jest natychmiast odrzucany przez silnik stanowy (`tcp-non-syn` / `no-session`).',
            '11. **Lookup przekazywania**: Rdzeń WAN dzieli `10.10.110.0/24` przez ECMP między `WAN-RTR-ALPHA` i `WAN-RTR-BETA`.',
            '12. **Ścieżka powrotna**: Zatrzymana przez licznik odrzuceń stanowych na `FW-BETA-HA`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `FW-ALPHA-HA` pokazuje wysłane `SYN` przy `0` bajtów powrotu; `FW-BETA-HA` loguje `SYN-ACK without session` dla `172.16.50.10 -> 10.10.110.21`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #20: Przełączenie BGW Fabric-Tracking (ALPHA-BGW-01 traci łącza Spine przy aktywnym DCI)',
          detail: [
            '1. **Źródło / Cel**: `10.20.211.51` (`DC-BETA`) -> `10.10.111.31` (`DC-ALPHA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 211` (`10211`) -> `L3VNI 50100` -> Wyjście `VLAN 111` (`10111`).',
            '4. **Leaf wejściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '5. **Lokalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` kieruje `10.100.100.1/32` wyłącznie do `ALPHA-BGW-02` (nie do `ALPHA-BGW-01`).',
            '7. **Zdalny BGW**: `ALPHA-BGW-02` aktywny; `ALPHA-BGW-01` stracił wszystkie łącza do Spine (`Eth1/49-50`), uruchamiając `evpn multisite fabric-tracking`.',
            '8. **Leaf wyjściowy**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '9. **Zależności Control Plane**: Po spadku `Eth1/49-50` `ALPHA-BGW-01` wycofuje ogłoszenie DCI `10.100.100.1/32` oraz trasy EVPN do `DCI-CARRIER-A/B` i zamyka `loopback100` po stronie DCI, mimo że `Eth1/51` (DCI) nadal jest Up/Up. `DCI-CARRIER-A/B` natychmiast kieruje cały ruch `10.100.100.1` do `ALPHA-BGW-02`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Seg 1 (`10.200.2.201 -> 10.200.100.1`, `VNI 50100`) -> `BETA-BGW` -> Seg 2 (`10.200.100.1 -> 10.100.100.1`, skierowany przez DCI wyłącznie na `ALPHA-BGW-02`) -> `ALPHA-BGW-02` -> Seg 3 (`10.100.100.1 -> 10.100.2.103`, `VNI 50100`) -> `ALPHA-LEAF-103`.',
            '11. **Lookup przekazywania**: RIB na `DCI-CARRIER-A` usuwa next-hop `ALPHA-BGW-01` dla `10.100.100.1/32`, zapobiegając wpadaniu ruchu w odizolowany BGW.',
            '12. **Ścieżka powrotna**: `ALPHA-LEAF-103` -> `ALPHA-BGW-02` -> DCI -> `BETA-BGW` -> `BETA-LEAF-201`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show nve multisite fabric-links` na `ALPHA-BGW-01` pokazuje `Eth1/49-50 Down`, `MultiSite VIP: Down`, a `DCI-CARRIER-A` widzi `10.100.100.1/32` wyłącznie przez `ALPHA-BGW-02`.'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wdrażaj `evpn multisite dci-tracking` bez jednoczesnego `evpn multisite fabric-tracking` na każdym porcie fizycznym do Spine na każdym BGW; ochrona wyłącznie strony DCI pozostawia fabrykę podatną na cichy blackhole po utracie łącz wewnętrznych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianą `suppress-arp`, BGP MED/AS-Path zapór lub portów `fabric-tracking` zapisz `checkpoint pre-fwd-guardrails`; w nagłych awariach asymetrii NGFW tymczasowo przypnij rozciągnięte `/24` w WAN do `DC-ALPHA` przez AS-Path prepend na `DC-BETA` lub cofnij zmiany poleceniem `rollback running-config checkpoint pre-fwd-guardrails`.'
        }
      ],
      cliTitles: [
        'Inspekcja ARP Suppression Cache, liczników Glean i ścieżki DNS w TENANT-SHARED (Simulated evidence)',
        'Weryfikacja stanu Fabric-Tracking i preferencji powrotu zaporowego (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip arp suppression-cache vlan 110` odróżnia wpisy lokalne od zdalnych `R`, `show nve vni 50900` izoluje problem DNS Walk #18 od sprawnego `L3VNI 50100`, a `show nve multisite fabric-links` potwierdza wycofanie przez `fabric-tracking` na `ALPHA-BGW-01`.',
      comparisonTable: {
        title: 'Sygnatury subtelnych awarii eksploatacyjnych Walks #17–#20',
        headers: ['Walk ID', 'Mylący objaw', 'Warstwa przyczyny źródłowej', 'Szybka komenda weryfikacji'],
        rows: [
          ['Walk #17', 'Milcząca VM traci 1. ping, potem działa', 'Chybienie ARP Suppression -> IMET Glean', '`show ip arp suppression-cache vlan 110`'],
          ['Walk #18', 'Aplikacja zawodzi po nazwie, działa po IP', 'Brak `L3VNI 50900` (`TENANT-SHARED`)', '`show nve vni 50900` i `show ip route 10.90.0.53`'],
          ['Walk #19', 'TCP SYN wysłany; brak pakietów powrotnych', 'WAN ECMP kieruje na stanowy `FW-BETA-HA`', 'Porównaj logi odrzuceń `FW-ALPHA-HA` vs `FW-BETA-HA`'],
          ['Walk #20', 'Port DCI Up/Up, lecz ruch do ośrodka ginie', 'Utracone łącza Spine bez `fabric-tracking`', '`show nve multisite fabric-links` na BGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W Walk #17 `suppress-arp` nie odpowiada dla znanego zdalnego hosta `10.10.110.51`, stale zalewając ARP przez DCI',
          causes: [
            '`BETA-LEAF-201` nauczył się jedynie L2 MAC `0050.56bb.0201` bez adresu IP `10.10.110.51` (milczący host lub brak SVI `vlan110` na `BETA-LEAF-201`).',
            'Lub obszar TCAM `arp-ether` pozostał zerowy na Leaf EX/FX.'
          ],
          resolution: [
            'Upewnij się, że `interface vlan110` jest `up/up` na `BETA-LEAF-201` oraz sprawdź `show hardware access-list tcam region | include arp-ether`.',
            'Zweryfikuj obecność MAC i IP w `show ip arp suppression-cache vlan 110`.'
          ]
        },
        {
          symptom: 'W Walk #20 wyłączenie portów do Spine na `ALPHA-BGW-01` pozostawia `10.100.100.1/32` w ogłoszeniach do `DCI-CARRIER-A`',
          causes: [
            'Pominięto `evpn multisite fabric-tracking` na jednym z łącz do Spine (`Eth1/50`) lub przypięto je do podinterfejsu zamiast portu fizycznego.',
            'Lub `ALPHA-BGW-01` ma okrężną ścieżkę iBGP/IGP przez `ALPHA-BGW-02`, utrzymującą niepożądane łącze fabryczne jako śledzone.'
          ],
          resolution: [
            'Skonfiguruj `evpn multisite fabric-tracking` na **każdym** fizycznym porcie do Spine (`Eth1/49`, `Eth1/50`) na obu BGW.',
            'Sprawdź `show nve multisite fabric-links`, aby potwierdzić śledzenie wszystkich łącz fabryki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy na rozciągniętym `VLAN 110` włączone jest `suppress-arp`, jak `ALPHA-LEAF-101` obsługuje żądanie ARP dla milczącej zdalnej VM w `DC-BETA` (Walk #17)?',
          a: 'B1-B2: Przy braku wpisu w cache `ALPHA-LEAF-101` przechodzi do zalania żądania ARP przez fabrykę i DCI za pomocą Type-3 IMET, aby zdalna VM odpowiedziała. Szczegóły Senior: `suppress-arp` odpowiada lokalnie tylko wtedy, gdy `ip arp suppression-cache` zawiera parę IP+MAC z Type-2. Dla milczącej VM `ALPHA-LEAF-101` wysyła ARP Broadcast do `239.1.1.110` -> `ALPHA-BGW-01 (DF)` -> DCI IR -> `BETA-BGW-01 (DF)` -> `BETA-LEAF-201`, co wywołuje odpowiedź i wypełnia Type-2. Uzupełnienie: Po co SVI `vlan110` na `BETA-LEAF-201`? Bez niego Leaf nie podsłuchuje IP z ARP do wpisu Type-2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w Walk #18 `ping 10.10.111.31 vrf TENANT-ERP` działał, podczas gdy wszystkie aplikacje biznesowe zawodziły?',
          a: 'B1-B2: Aplikacje zależały od DNS (`10.90.0.53` w `TENANT-SHARED` `L3VNI 50900`), który przestał działać niezależnie od `TENANT-ERP` (`L3VNI 50100`). Szczegóły Senior: Usługi współdzielone działają na odrębnym L3VNI (`50900`) i osobnym RT (`65000:50900`). Brak `member vni 50900 associate-vrf` na `BETA-BGW-01` lub błędny `import map` blokują UDP/53 przy całkowicie sprawnym `L3VNI 50100`. Uzupełnienie: Jak zabezpieczyć `DC-BETA` przed awarią DNS w `DC-ALPHA`? Utrzymywać lokalny serwer DNS (`10.90.1.53`) w `DC-BETA` `TENANT-SHARED`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W Walk #19 dlaczego `FW-BETA-HA` zrzuca ruch powrotny dla `10.10.110.21`, mimo że oba klastry zaporowe mają identyczną regułę bezpieczeństwa?',
          a: 'B1-B2: Zapory są stanowe — `FW-ALPHA-HA` przechowuje tablicę sesji dla tego połączenia, więc `FW-BETA-HA` nie zna wychodzącego SYN i odrzuca powracający SYN-ACK. Szczegóły Senior: Bez synchronizacji stanu między dwoma DC każdy klaster śledzi wyłącznie własne sesje. Równorzędne ogłaszanie rozciągniętego `/24` (`10.10.110.0/24`) do WAN powoduje rozdzielenie ruchu powrotnego przez ECMP. Uzupełnienie: Podaj dwa deterministyczne rozwiązania. (1) SNAT na każdym klastrze zapór w stronę WAN lub (2) asymetryczne preferowanie `/24` wsparte trasami `/32`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `evpn multisite fabric-tracking` zapobiega blackholingowi, gdy `ALPHA-BGW-01` traci łącza do Spine (`Eth1/49-50`), zachowując aktywny port DCI `Eth1/51` (Walk #20)?',
          a: 'B1-B2: Wykrywa spadek wszystkich portów fabryki i zamyka Multi-Site VIP po stronie DCI, aby zdalne ośrodki przestały kierować tam ruch. Szczegóły Senior: Bez `fabric-tracking` sesja DCI eBGP pozostałaby `Established`, a `DCI-CARRIER-A` kierowałby połowę ruchu `10.100.100.1` na odizolowany `ALPHA-BGW-01`. Z `fabric-tracking` utrata łącz do Spine wyłącza `loopback100` po stronie DCI, wycofuje `10.100.100.1/32` i trasy EVPN, a `DCI-CARRIER-A` kieruje 100% ruchu na `ALPHA-BGW-02`. Uzupełnienie: Czy wyłącza to także PIP `10.100.10.11`? Nie, PIP pozostaje aktywny dla zarządzania/BGP, a wycofaniu ulegają VIP i przekazywanie NVE Multi-Site.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja ARP Suppression, zależności DNS i BGW Fabric-Tracking (#17–#20)',
        objectives: [
          'Zaobserwować ARP Suppression Hit vs Silent-Host Glean między `DC-ALPHA` i `DC-BETA`',
          'Zweryfikować wycofanie DCI VIP `10.100.100.1` przez `fabric-tracking` po utracie wszystkich łącz Spine'
        ],
        steps: [
          'Sprawdź `show ip arp suppression-cache vlan 110` na `ALPHA-LEAF-101` przed i po wyczyszczeniu ARP hosta `10.10.110.51` na `BETA-LEAF-201`.',
          'W laboratorium tymczasowo usuń `member vni 50900` na `BETA-BGW-01`, potwierdzając działanie IP w `L3VNI 50100` przy zawieszeniu DNS `10.90.0.53`, a następnie przywróć `50900`.',
          'Wyłącz łącza do Spine `Eth1/49-50` na `ALPHA-BGW-01` i upewnij się, że `DCI-CARRIER-A` usunął `ALPHA-BGW-01` dla `10.100.100.1/32`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. ms5d2c-fwd-walks-21-to-24
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-fwd-walks-21-to-24',
    {
      title: 'Multi-Site Packet Walks #21–#24: шифрування PIP, L3-Only відмова, затримка RS та DR Cutover',
      designBrief:
        'Простежте просунуті Packet Walks #21–#24: шифрування DCI CloudSec PIP-to-PIP (`dci-advertise-pip`), відмовостійкість нерозтягнутого L3-only VRF (`TENANT-OT-WMS` `L3VNI 50200`), затримку відкликання на DCI Route-Server і повний DR-перехід на `DR-GAMMA` (`site 300`).',
      overview:
        'Завершальна четвірка Packet Walks (**#21–#24**) охоплює шифрований DCI, L3-only перемикання, таймінги конвергенції control plane та аварійне перемикання на резервний ЦОД. Walk **#21** показує перехід зовнішніх заголовків на `PIP -> PIP` для VXLAN CloudSec (`dci-advertise-pip`), Walk **#22** — чисту Type-5 відмовостійкість `TENANT-OT-WMS` (`L3VNI 50200`), Walk **#23** — вікно втрат через MRAI-затримку `DCI-CARRIER-A` Route-Server, а Walk **#24** — повний керований DR cutover із `DC-ALPHA` (`site 100`) на `DR-GAMMA` (`site 300`).',
      keyConcepts: [
        {
          term: 'DCI CloudSec та зсув зовнішніх заголовків через `dci-advertise-pip` (Walk #21)',
          detail: 'Оскільки SA шифрування CloudSec не можуть ділити лічильники анти-реплею між двома Anycast BGW, `dci-advertise-pip` перемикає DCI Type-2/Type-5 Next-Hop на індивідуальні **PIP** (`10.100.10.11/.12` -> `10.200.10.21/.22`), зберігаючи VIP усередині фабрики.'
        },
        {
          term: 'Відмовостійкість L3-Only нерозтягнутого VRF (`TENANT-OT-WMS`, Walk #22)',
          detail: '`TENANT-OT-WMS` (`L3VNI 50200`) не містить розтягнутих L2VNI — перемикання спирається виключно на Type-5 префікси й ECMP між BGW, що дає швидку збіжність без MAC/IMET-стану.'
        },
        {
          term: 'Вікно затримки відкликання на DCI Route-Server (Walk #23)',
          detail: 'Якщо eBGP Route Server (`DCI-CARRIER-A/B`) має неналаштований `advertisement-interval 30` чи відсутній BFD, вікно доставки `MP_UNREACH_NLRI` створює тимчасовий blackhole у 1–5+ секунд.'
        },
        {
          term: 'Керований Active-Standby DR Cutover на DR-GAMMA (Walk #24)',
          detail: 'Під час DR cutover із `DC-ALPHA` на `DR-GAMMA` (`site 300`, VIP `10.30.100.1`) `GAMMA-BGW-01/02` підвищують маршрути `TENANT-ERP`, а `DC-BETA` переводить `L3VNI 50100` із `10.100.100.1` на `10.30.100.1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #21: Шлях шифрування DCI CloudSec PIP (активний `dci-advertise-pip`)',
          detail: [
            '1. **Джерело / Призначення**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Вхід `VLAN 110` (`10110`) -> `L3VNI 50100` (відкрито всередині фабрик, **зашифровано CloudSec GCM-AES-256** через DCI) -> Вихід `VLAN 211` (`10211`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101` -> усе ще шле на локальний VIP `10.100.100.1`!).',
            '5. **Локальний BGW**: `ALPHA-BGW-01` (PIP `10.100.10.11`, індивідуальний RMAC `0010.0100.0011`, активна CloudSec SA до `10.200.10.21` і `.22`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (несе шифрований VXLAN `Outer Src 10.100.10.11 -> Outer Dst 10.200.10.21`, потребує +~32B MTU -> >= 1600B!).',
            '7. **Віддалений BGW**: `BETA-BGW-01` (PIP `10.200.10.21`, індивідуальний RMAC `0020.0200.0021`, дешифрує CloudSec і знімає VXLAN).',
            '8. **Вихідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Залежності Control Plane**: `dci-advertise-pip` змушує `ALPHA-BGW-01` анонсувати `10.100.10.11` у DCI eBGP при збереженні VIP `10.100.100.1` усередині `DC-ALPHA`. Ключі CloudSec узгоджуються між PIP-парами.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Seg 1 (`10.100.2.101 -> 10.100.100.1`, відкритий `VNI 50100`). `ALPHA-BGW-01` реінкапсулює з **Outer Src `10.100.10.11` -> Outer Dst `10.200.10.21`** + CloudSec ESP/заголовок шифрування. `BETA-BGW-01` дешифрує та шле Seg 3 (`10.200.100.1 -> 10.200.2.201`, відкритий `VNI 50100`).',
            '11. **Пошук пересилання**: `BETA-BGW-01` і `BETA-BGW-02` виступають двома рівними ECMP Next-Hop (`10.200.10.21`, `10.200.10.22`) при `maximum-paths 4`.',
            '12. **Зворотний шлях**: `BETA-LEAF-201 -> BETA-BGW VIP -> [PIP 10.200.10.21/22 -> PIP 10.100.10.11/12 CloudSec] -> ALPHA-BGW -> ALPHA-LEAF-101`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` на `ALPHA-BGW-01` показує два Next-Hop `10.200.10.21` і `.22` (PIP), а `show cloudsec sa` — `Active`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #22: Відмовостійкість L3-Only нерозтягнутого VRF (TENANT-OT-WMS L3VNI 50200)',
          detail: [
            '1. **Джерело / Призначення**: `10.20.210.40` (`DC-ALPHA` PLC/SCADA) -> `10.20.212.40` (`DC-BETA` WMS БД, локальна підмережа).',
            '2. **Tenant VRF**: `TENANT-OT-WMS` (`L3VNI 50200`, нуль розтягнутих L2VNI).',
            '3. **VLAN і VNI**: Вхід `VLAN 210` (`L2VNI 20210`) -> `L3VNI 50200` -> Вихід `VLAN 212` (`L2VNI 20212`).',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01` активний -> безшовно перемикається на `ALPHA-BGW-02` (`10.100.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A` падає -> `DCI-CARRIER-B` несе `L3VNI 50200`.',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-202` (`10.200.2.202`).',
            '9. **Залежності Control Plane**: `TENANT-OT-WMS` не має `multisite ingress-replication` L2VNI — лише Type-5 префікси (`10.20.210.0/24`, `10.20.212.0/24`) у `L3VNI 50200` (`RT 65000:50200`). Під час аварії не перераховуються ані Type-2 MAC, ані DF IMET.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: `ALPHA-LEAF-101` зменшує TTL (-1), шле `L3VNI 50200` на `10.100.100.1` -> `ALPHA-BGW-02` -> `10.200.100.1` (`L3VNI 50200`) -> `BETA-BGW` -> `BETA-LEAF-202` (`VLAN 212`).',
            '11. **Пошук пересилання**: Чистий L3 FIB пошук у `TENANT-OT-WMS` (`50200`); повний імунітет до L2 BUM/ARP штормів.',
            '12. **Зворотний шлях**: `BETA-LEAF-202` -> `BETA-BGW` (`10.200.100.1`) -> `DCI-CARRIER-B` -> `ALPHA-BGW-02` -> `ALPHA-LEAF-101`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp l2vpn evpn vrf TENANT-OT-WMS` містить виключно `route-type 5` через DCI, а `show nve vni 20210` показує `Multi-Site: Disabled`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #23: Вікно затримки відкликання на DCI Route-Server',
          detail: [
            '1. **Джерело / Призначення**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.55` (сервер `DC-BETA`, чий порт або `BETA-LEAF-204` раптово впав; `DR-GAMMA` тримає резерв).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: `VLAN 111` -> `L3VNI 50100` -> `VLAN 211`.',
            '4. **Вхідний Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '5. **Локальний BGW**: `ALPHA-BGW-01/02` (тримає маршрут через `BETA-BGW` протягом 1–5 с вікна поширення RS).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` eBGP Route Servers (`AS 65001/65002` без BFD або зі стандартним `advertisement-interval 30`).',
            '7. **Віддалений BGW**: `BETA-BGW-01/02` (відкликав `10.20.211.55/32`, чекаючи ретрансляції `MP_UNREACH_NLRI` від RS до `ALPHA-BGW`).',
            '8. **Вихідний Leaf**: `BETA-LEAF-204` (вимкнений або ізольований).',
            '9. **Залежності Control Plane**: Стандартний eBGP MRAI (`advertisement-interval`) або повільні hold-таймери затримують доставку `MP_UNREACH_NLRI` на `ALPHA-BGW`. Доки він не прийде, `ALPHA-BGW` шле пакети до `BETA-BGW`, де вони скидаються.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Транзитні пакети проходять `10.100.2.103 -> 10.100.100.1 -> 10.200.100.1` (`VNI 50100`) і падають на `BETA-BGW-01`, який уже видалив `10.20.211.55` зі свого FIB.',
            '11. **Пошук пересилання**: FIB `ALPHA-BGW` відстає від `BETA-BGW` на `RS_MRAI + RTT`, поки не прийде `MP_UNREACH_NLRI` (перехід на `DR-GAMMA` `10.30.100.1`).',
            '12. **Зворотний шлях**: Скидається до завершення поширення `MP_UNREACH_NLRI`.',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp l2vpn evpn neighbors 10.255.1.1 | include MinRoute|Hold|BFD` виявляє `30s` MRAI або відсутній BFD, що виправляється `timers bgp 3 9`, BFD і `advertisement-interval 0`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #24: Повний Active-Standby DR Cutover (DC-ALPHA Site 100 -> DR-GAMMA Site 300)',
          detail: [
            '1. **Джерело / Призначення**: `10.20.211.51` (`DC-BETA`) -> `10.10.110.50` / `10.30.111.50` (`DR-GAMMA`, переведений у Primary ERP App після евакуації `DC-ALPHA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN і VNI**: Вхід `VLAN 211` (`10211`) -> `L3VNI 50100` (або `L2VNI 10110` при розтягнутому `VLAN 110`) -> Вихід `VLAN 110`/`311` (`GAMMA-LEAF-301`).',
            '4. **Вхідний Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
            '5. **Локальний BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '6. **Транспорт DCI**: `DCI-CARRIER-A/B` (`10.200.100.1 -> 10.30.100.1`, перемикання з `DC-ALPHA` на `DR-GAMMA`).',
            '7. **Віддалений BGW**: `GAMMA-BGW-01/02` (Site `300`, VIP `10.30.100.1`, Virtual RMAC `0200.1e1e.0001`).',
            '8. **Вихідний Leaf**: `GAMMA-LEAF-301` (`10.30.2.101`).',
            '9. **Залежності Control Plane**: `DC-ALPHA` мʼяко зупиняє сервіси й відкликає VIP/WAN, а `DR-GAMMA` запускає ERP (`Seq N+1` для `10.10.110.50` або знімає AS-Path prepend `65300 65300` і оновлює GSLB у `TENANT-SHARED`). `BETA-BGW` обирає `10.30.100.1`.',
            '10. **Внутрішні/Зовнішні заголовки та термінація інкапсуляції**: Seg 1 (`10.200.2.201 -> 10.200.100.1`). `BETA-BGW` -> Seg 2 (`10.200.100.1 -> 10.30.100.1` через DCI). `GAMMA-BGW` -> Seg 3 (`10.30.100.1 -> 10.30.2.101`) -> `GAMMA-LEAF-301` доставляє відновленому стеку ERP.',
            '11. **Пошук пересилання**: FIB `BETA-BGW` оновлюється з `10.100.100.1` (`DC-ALPHA`) на `10.30.100.1` (`DR-GAMMA`); корпоративний WAN переходить на `WAN-RTR-GAMMA` / `FW-GAMMA-HA`.',
            '12. **Зворотний шлях**: `GAMMA-LEAF-301` -> `GAMMA-BGW` (`10.30.100.1`) -> DCI -> `BETA-BGW` (`10.200.100.1`) -> `BETA-LEAF-201` (симетричний `L3VNI 50100`).',
            '13. **Очікувані докази перевірки** *(Simulated)*: `show bgp l2vpn evpn 10.10.110.50` на `BETA-BGW-01` підтверджує `Next Hop: 10.30.100.1` (`Site 300`) зі збільшеним `MM seq`, а `BETA-LEAF-201` маршрутизує через `10.200.100.1` -> `GAMMA-BGW`.'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про ризик',
          detail:
            'Ніколи не вмикайте `dci-advertise-pip` лише на одній парі BGW або без підтвердженого DCI MTU >= 1600B для накладних даних CloudSec; частково увімкнений PIP ламає Anycast ECMP і мовчки скидає шифровані великі пакети.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед DR cutover на `DR-GAMMA` або перемиканням `dci-advertise-pip` / CloudSec зніміть `checkpoint pre-dr-cutover` на всіх BGW, перевірте резервні маршрути `DR-GAMMA` на тестовому префіксі та тримайте `DC-ALPHA` у зворотному `bgp graceful-shutdown`.'
        },
        { term: 'Детермінований відкат (Rollback)', title: 'Детермінований відкат (Rollback)', detail: 'Відкат (rollback): скасуйте `dci-advertise-pip`, політики CloudSec чи тестові route-map DR у зворотному порядку та перевірте відновлення лічильників VIP на `DC-ALPHA`.' }
      ],
      cliTitles: [
        'Налаштування DCI PIP Advertisement і швидкої конвергенції EVPN Route-Server (Simulated evidence)',
        'Перевірка Next-Hop після DR-GAMMA Cutover, стану CloudSec SA і L3-Only VRF 50200 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `dci-advertise-pip` переводить DCI Next-Hop на `10.200.10.21/22` із `CloudSec SA: Active`, `TENANT-OT-WMS` (`50200`) містить лише Type-5, `advertisement-interval 0` + `bfd` прибирає 30-секундну затримку RS, а перемикання на `DR-GAMMA` дає NH `10.30.100.1`.',
      comparisonTable: {
        title: 'Зведення транспорту, таймінгів та DR-перемикання Walks #21–#24',
        headers: ['Walk ID', 'Зовнішня адресація DCI', 'Фокус Control Plane', 'Ключовий експлуатаційний запобіжник'],
        rows: [
          ['Walk #21', '`PIP -> PIP` (`10.100.10.11 -> 10.200.10.21`)', 'CloudSec SA на пару BGW', 'Перевірити DCI MTU >= 1600B + симетричний `dci-advertise-pip`'],
          ['Walk #22', '`VIP -> VIP` (`10.100.100.1 -> 10.200.100.1`)', 'Лише Type-5 у `L3VNI 50200`', 'Відсутність розтягнутих L2VNI прискорює відмовостійкість'],
          ['Walk #23', '`VIP -> VIP` під час відкликання RS', 'BGP `MRAI` і `MP_UNREACH_NLRI`', 'Задати `advertisement-interval 0`, `bfd` та `dci-tracking`'],
          ['Walk #24', '`BETA VIP -> GAMMA VIP` (`10.30.100.1`)', 'Підвищення Site 100 -> Site 300', 'Перевірити DNS/GSLB у `TENANT-SHARED` + симетрію FW/WAN у Site 300']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Увімкнення `dci-advertise-pip` на `ALPHA-BGW-01/02` ламає ECMP у `DC-BETA` (працює лише `BETA-BGW-01`)',
          causes: [
            'У `router bgp` `address-family l2vpn evpn` на `ALPHA-BGW-01/02` не вистачає `maximum-paths 2` (або `maximum-paths eibgp 2`), через що обирається лише 1 best-path із двох віддалених PIP `10.200.10.21` і `10.200.10.22`.',
            'Раніше з Anycast VIP існував єдиний VIP `10.200.100.1`, тому `maximum-paths` у EVPN AF не був потрібен.'
          ],
          resolution: [
            'Додайте `maximum-paths 4` у `router bgp <ASN> -> address-family l2vpn evpn` на всіх BGW разом із `dci-advertise-pip`.',
            'Перевірте `multipath` для `10.200.10.21` і `.22` у `show bgp l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Під час DR cutover у `DR-GAMMA` (Walk #24) `DC-BETA` перейшов на `GAMMA-BGW`, але клієнти WAN (`172.16.50.10`) не бачать `DR-GAMMA`',
          causes: [
            '`WAN-RTR-ALPHA` продовжував анонсувати `10.10.110.0/24` із вищим пріоритетом, ніж `WAN-RTR-GAMMA`, створюючи blackhole на вході WAN у `DC-ALPHA` під час часткового збою.',
            'Або на `FW-GAMMA-HA` бракувало актуальних політик NAT/безпеки для перенесених сервісів у `DR-GAMMA`.'
          ],
          resolution: [
            'Використайте `bgp graceful-shutdown` або відкличте `10.10.110.0/24` на `WAN-RTR-ALPHA` одночасно з підняттям `GAMMA-BGW` і `WAN-RTR-GAMMA`.',
            'Заздалегідь синхронізуйте політики `FW-GAMMA-HA` через NDFC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому шифрування DCI CloudSec вимагає `dci-advertise-pip` замість спільного Anycast VIP (`10.100.100.1`) на зовнішніх заголовках DCI (Walk #21)?',
          a: 'B1-B2: Ключі шифрування та лічильники анти-реплею CloudSec привʼязані до конкретного апаратного пристрою, тому два Anycast BGW не можуть ділити одну зашифровану IP-адресу. Деталі Senior: GCM-AES-256 веде суворі порядкові номери пакетів на кожну SA. Спільний VIP змусив би два BGW слати пакети з різною нумерацією, викликаючи дропи анти-реплею на приймачі. `dci-advertise-pip` переводить DCI на унікальні PIP (`10.100.10.11/.12`), зберігаючи VIP всередині фабрики. Уточнення: Який параметр EVPN потрібен для ECMP із `dci-advertise-pip`? `maximum-paths` у `address-family l2vpn evpn`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `TENANT-OT-WMS` (`L3VNI 50200`, Walk #22) відновлюється швидше і безпечніше за розтягнутий `TENANT-ERP` (`VLAN 110`) при збоях DCI?',
          a: 'B1-B2: Бо `TENANT-OT-WMS` обмінюється виключно Type-5 IP-префіксами без міжмайданчикового стану MAC/ARP/IMET. Деталі Senior: Нерозтягнутий L3-only VRF не тримає Type-2 хостів і Type-3 BUM через DCI. Під час флапу BGW чи провайдера в BGP перераховуються лише компактні префікси `/24` без штормів мобільності MAC або виборів DF. Уточнення: Чим доводиться жертвувати при L3-only дизайні? Збереженням однакового IP ВМ при міграції між `DC-ALPHA` та `DC-BETA`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У Walk #23 `BETA-BGW-01` уже видалив недосяжний хост із власного FIB, але `ALPHA-BGW-01` ще кілька секунд шле туди пакети через DCI. Чому і як це скоротити?',
          a: 'B1-B2: DCI Route Server потребує часу на обробку та передачу відкликання `MP_UNREACH_NLRI`, особливо через таймери MRAI. Деталі Senior: Проміжний eBGP Route Server (`DCI-CARRIER-A/B`) додає затримку серіалізації та `advertisement-interval` (до 30 с за замовчуванням у деяких профілях). Мінімізуйте вікно через `advertisement-interval 0`, BFD на андерлеї/eBGP і `dci-tracking`/`fabric-tracking`. Уточнення: Чи впливає `next-hop-unchanged` на швидкість відкликання? Ні, він лише зберігає VIP/PIP.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час планового DR cutover із `DC-ALPHA` (`site 100`) на `DR-GAMMA` (`site 300`, Walk #24) опишіть точний порядок дій control plane і сервісів без split-brain.',
          a: 'B1-B2: Спочатку виведіть трафік із `DC-ALPHA` (WAN + BGW/застосунки), потім підніміть і анонсуйте `DR-GAMMA`, оновіть DNS/GSLB у `TENANT-SHARED` і перевірте таблиці `DC-BETA`. Деталі Senior: (1) Зупиніть активні вузли в `DC-ALPHA` та знизьте пріоритет `WAN-RTR-ALPHA` / `ALPHA-BGW`. (2) Запустіть навантаження в `DR-GAMMA`, підтвердьте Type-2 (`Seq N+1`) і Type-5 (`NH 10.30.100.1`), зніміть AS-Path prepend на `GAMMA-BGW` та `WAN-RTR-GAMMA`. (3) Перемкніть GSLB/DNS у `TENANT-SHARED`. (4) Перевірте на `BETA-BGW-01` виключний шлях на `10.30.100.1` і чисті сесії `FW-GAMMA-HA`. Уточнення: Що буде при одночасному старті `10.10.110.50` у обох ЦОД? Заморожування дубліката MAC по всіх 3 сайтах.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка CloudSec PIP режиму, тюнінгу RS і DR-GAMMA Cutover (#21–#24)',
        objectives: [
          'Спостерігати перехід EVPN Next-Hop з VIP `10.200.100.1` на PIP `10.200.10.21/22` із `dci-advertise-pip`',
          'Виконати кероване DR-перемикання Site 100 -> Site 300 і перевірити конвергенцію `DC-BETA`'
        ],
        steps: [
          'Увімкніть `dci-advertise-pip` і `maximum-paths 4` на `ALPHA-BGW-01/02` і `BETA-BGW-01/02`, підтвердивши VIP на Leaf і PIP на DCI.',
          'Налаштуйте `advertisement-interval 0` та `timers 3 9` на DCI RS-пірах і зафіксуйте швидкість `MP_UNREACH_NLRI`.',
          'Підніміть префікс `10.10.110.50` на `DR-GAMMA` (`10.30.100.1`) при гасінні `DC-ALPHA` і підтвердьте перемикання `BETA-BGW-01` на `10.30.100.1`.'
        ]
      }
    },
    {
      title: 'Multi-Site Packet Walks #21–#24: szyfrowanie PIP, awaria L3-Only, opóźnienie RS i DR Cutover',
      designBrief:
        'Prześledź zaawansowane Packet Walks #21–#24: szyfrowanie DCI CloudSec PIP-to-PIP (`dci-advertise-pip`), przełączanie awaryjne nierozciągniętego VRF L3-only (`TENANT-OT-WMS` `L3VNI 50200`), opóźnienie wycofania na DCI Route-Server oraz pełny DR cutover do `DR-GAMMA` (`site 300`).',
      overview:
        'Zamykająca czwórka Packet Walks (**#21–#24**) obejmuje szyfrowany transport DCI, niezawodność L3-only, czasy zbieżności control plane oraz pełne przełączenie do ośrodka zapasowego. Walk **#21** opisuje przejście zewnętrznych nagłówków na `PIP -> PIP` dla VXLAN CloudSec (`dci-advertise-pip`), Walk **#22** — czystą odporność Type-5 dla `TENANT-OT-WMS` (`L3VNI 50200`), Walk **#23** — przejściowy blackhole przez opóźnienie MRAI na `DCI-CARRIER-A` Route-Server, a Walk **#24** — kontrolowany DR cutover z `DC-ALPHA` (`site 100`) do `DR-GAMMA` (`site 300`).',
      keyConcepts: [
        {
          term: 'DCI CloudSec i przesunięcie nagłówków przez `dci-advertise-pip` (Walk #21)',
          detail: 'Ponieważ skojarzenia SA szyfrowania CloudSec nie mogą współdzielić liczników anti-replay między dwoma Anycast BGW, `dci-advertise-pip` przełącza DCI Next-Hop na unikalne **PIP** (`10.100.10.11/.12` -> `10.200.10.21/.22`), zachowując VIP wewnątrz fabryk.'
        },
        {
          term: 'Odporność nierozciągniętego VRF L3-Only (`TENANT-OT-WMS`, Walk #22)',
          detail: '`TENANT-OT-WMS` (`L3VNI 50200`) nie zawiera rozciągniętych L2VNI — przełączanie opiera się wyłącznie na prefiksach Type-5 i ECMP między BGW, zapewniając szybką zbieżność bez stanu MAC/IMET.'
        },
        {
          term: 'Okno opóźnienia wycofania na DCI Route-Server (Walk #23)',
          detail: 'Jeśli eBGP Route Server (`DCI-CARRIER-A/B`) ma niedostrojony `advertisement-interval 30` lub brak BFD, czas propagacji `MP_UNREACH_NLRI` tworzy chwilowy blackhole rzędu 1–5+ sekund.'
        },
        {
          term: 'Kontrolowany Active-Standby DR Cutover do DR-GAMMA (Walk #24)',
          detail: 'Podczas DR cutover z `DC-ALPHA` do `DR-GAMMA` (`site 300`, VIP `10.30.100.1`) `GAMMA-BGW-01/02` promują prefiksy `TENANT-ERP`, a `DC-BETA` przełącza `L3VNI 50100` z `10.100.100.1` na `10.30.100.1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Multi-Site Packet Walk #21: Ścieżka szyfrowania DCI CloudSec PIP (aktywne `dci-advertise-pip`)',
          detail: [
            '1. **Źródło / Cel**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 110` (`10110`) -> `L3VNI 50100` (jawnie wewnątrz fabryk, **szyfrowane CloudSec GCM-AES-256** przez DCI) -> Wyjście `VLAN 211` (`10211`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101` -> nadal kieruje na lokalny VIP `10.100.100.1`!).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01` (PIP `10.100.10.11`, indywidualny RMAC `0010.0100.0011`, aktywna CloudSec SA do `10.200.10.21` i `.22`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (przenosi szyfrowany VXLAN `Outer Src 10.100.10.11 -> Outer Dst 10.200.10.21`, wymaga +~32B MTU -> >= 1600B!).',
            '7. **Zdalny BGW**: `BETA-BGW-01` (PIP `10.200.10.21`, indywidualny RMAC `0020.0200.0021`, odszyfrowuje CloudSec i zdejmuje VXLAN).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '9. **Zależności Control Plane**: `dci-advertise-pip` powoduje ogłaszanie `10.100.10.11` przez `ALPHA-BGW-01` w DCI eBGP przy zachowaniu VIP `10.100.100.1` wewnątrz `DC-ALPHA`. Klucze CloudSec są wymieniane między parami PIP.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Seg 1 (`10.100.2.101 -> 10.100.100.1`, jawny `VNI 50100`). `ALPHA-BGW-01` re-enkapsuluje z **Outer Src `10.100.10.11` -> Outer Dst `10.200.10.21`** + nagłówek CloudSec szyfrujący VXLAN. `BETA-BGW-01` odszyfrowuje i wysyła Seg 3 (`10.200.100.1 -> 10.200.2.201`, jawny `VNI 50100`).',
            '11. **Lookup przekazywania**: `BETA-BGW-01` i `BETA-BGW-02` występują jako dwa równorzędne ECMP Next-Hop (`10.200.10.21`, `10.200.10.22`) przy `maximum-paths 4`.',
            '12. **Ścieżka powrotna**: `BETA-LEAF-201 -> BETA-BGW VIP -> [PIP 10.200.10.21/22 -> PIP 10.100.10.11/12 CloudSec] -> ALPHA-BGW -> ALPHA-LEAF-101`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` na `ALPHA-BGW-01` pokazuje dwa Next-Hop `10.200.10.21` i `.22` (PIP), a `show cloudsec sa` raportuje `Active`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #22: Przełączanie awaryjne nierozciągniętego VRF L3-Only (TENANT-OT-WMS L3VNI 50200)',
          detail: [
            '1. **Źródło / Cel**: `10.20.210.40` (`DC-ALPHA` PLC/SCADA) -> `10.20.212.40` (`DC-BETA` baza WMS, podsieć lokalna).',
            '2. **Tenant VRF**: `TENANT-OT-WMS` (`L3VNI 50200`, zero rozciągniętych L2VNI).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 210` (`L2VNI 20210`) -> `L3VNI 50200` -> Wyjście `VLAN 212` (`L2VNI 20212`).',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-101` (`10.100.2.101`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01` aktywny -> płynnie przełącza na `ALPHA-BGW-02` (`10.100.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A` zawodzi -> `DCI-CARRIER-B` przenosi `L3VNI 50200`.',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-202` (`10.200.2.202`).',
            '9. **Zależności Control Plane**: `TENANT-OT-WMS` nie ma L2VNI z `multisite ingress-replication` — wyłącznie prefiksy Type-5 (`10.20.210.0/24`, `10.20.212.0/24`) w `L3VNI 50200` (`RT 65000:50200`). Podczas przełączenia nie są przeliczane ani MAC Type-2, ani DF IMET.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: `ALPHA-LEAF-101` zmniejsza TTL (-1), wysyła `L3VNI 50200` do `10.100.100.1` -> `ALPHA-BGW-02` -> `10.200.100.1` (`L3VNI 50200`) -> `BETA-BGW` -> `BETA-LEAF-202` (`VLAN 212`).',
            '11. **Lookup przekazywania**: Czysty lookup L3 FIB w `TENANT-OT-WMS` (`50200`); pełna odporność na burze L2 BUM i ARP.',
            '12. **Ścieżka powrotna**: `BETA-LEAF-202` -> `BETA-BGW` (`10.200.100.1`) -> `DCI-CARRIER-B` -> `ALPHA-BGW-02` -> `ALPHA-LEAF-101`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp l2vpn evpn vrf TENANT-OT-WMS` wymienia wyłącznie `route-type 5` przez DCI, a `show nve vni 20210` pokazuje `Multi-Site: Disabled`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #23: Okno opóźnienia wycofania na DCI Route-Server',
          detail: [
            '1. **Źródło / Cel**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.55` (serwer `DC-BETA`, którego port lub `BETA-LEAF-204` nagle padł; `DR-GAMMA` trzyma kopię zapasową).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: `VLAN 111` -> `L3VNI 50100` -> `VLAN 211`.',
            '4. **Leaf wejściowy**: `ALPHA-LEAF-103` (`10.100.2.103`).',
            '5. **Lokalny BGW**: `ALPHA-BGW-01/02` (nadal trzyma trasę przez `BETA-BGW` przez 1–5 s okna propagacji RS).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` eBGP Route Servers (`AS 65001/65002` bez BFD lub z domyślnym `advertisement-interval 30`).',
            '7. **Zdalny BGW**: `BETA-BGW-01/02` (wycofał `10.20.211.55/32`, czekając na przekazanie `MP_UNREACH_NLRI` przez RS do `ALPHA-BGW`).',
            '8. **Leaf wyjściowy**: `BETA-LEAF-204` (wyłączony lub odizolowany).',
            '9. **Zależności Control Plane**: Domyślny eBGP MRAI (`advertisement-interval`) lub wolne timery hold opóźniają dostarczenie `MP_UNREACH_NLRI` do `ALPHA-BGW`. W tym oknie `ALPHA-BGW` nadal enkapsuluje ruch do `BETA-BGW`, gdzie jest zrzucany.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Pakiety w locie przechodzą `10.100.2.103 -> 10.100.100.1 -> 10.200.100.1` (`VNI 50100`) i giną na `BETA-BGW-01`, który usunął już `10.20.211.55` ze swojego FIB.',
            '11. **Lookup przekazywania**: FIB `ALPHA-BGW` jest opóźniony względem `BETA-BGW` o `RS_MRAI + RTT`, dopóki nie nadejdzie `MP_UNREACH_NLRI` (przełączenie na `DR-GAMMA` `10.30.100.1`).',
            '12. **Ścieżka powrotna**: Zrzucana aż do rozpropagowania `MP_UNREACH_NLRI`.',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp l2vpn evpn neighbors 10.255.1.1 | include MinRoute|Hold|BFD` ujawnia `30s` MRAI lub brak BFD, co eliminuje się przez `timers bgp 3 9`, BFD i `advertisement-interval 0`.'
          ].join('\n')
        },
        {
          title: 'Multi-Site Packet Walk #24: Pełny Active-Standby DR Cutover (DC-ALPHA Site 100 -> DR-GAMMA Site 300)',
          detail: [
            '1. **Źródło / Cel**: `10.20.211.51` (`DC-BETA`) -> `10.10.110.50` / `10.30.111.50` (`DR-GAMMA`, promowany na Primary ERP App po ewakuacji `DC-ALPHA`).',
            '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
            '3. **VLAN-y i VNI**: Wejście `VLAN 211` (`10211`) -> `L3VNI 50100` (lub `L2VNI 10110` przy rozciągniętym `VLAN 110`) -> Wyjście `VLAN 110`/`311` (`GAMMA-LEAF-301`).',
            '4. **Leaf wejściowy**: `BETA-LEAF-201` (`10.200.2.201`).',
            '5. **Lokalny BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
            '6. **Transport DCI**: `DCI-CARRIER-A/B` (`10.200.100.1 -> 10.30.100.1`, przełączenie z `DC-ALPHA` do `DR-GAMMA`).',
            '7. **Zdalny BGW**: `GAMMA-BGW-01/02` (Site `300`, VIP `10.30.100.1`, Virtual RMAC `0200.1e1e.0001`).',
            '8. **Leaf wyjściowy**: `GAMMA-LEAF-301` (`10.30.2.101`).',
            '9. **Zależności Control Plane**: `DC-ALPHA` wygasza usługi i wycofuje VIP/WAN, a `DR-GAMMA` uruchamia ERP (`Seq N+1` dla `10.10.110.50` lub zdejmuje AS-Path prepend `65300 65300` i aktualizuje GSLB w `TENANT-SHARED`). `BETA-BGW` wybiera `10.30.100.1`.',
            '10. **Nagłówki wewnętrzne/zewnętrzne i terminacja enkapsulacji**: Seg 1 (`10.200.2.201 -> 10.200.100.1`). `BETA-BGW` -> Seg 2 (`10.200.100.1 -> 10.30.100.1` przez DCI). `GAMMA-BGW` -> Seg 3 (`10.30.100.1 -> 10.30.2.101`) -> `GAMMA-LEAF-301` dostarcza do odtworzonego stosu ERP.',
            '11. **Lookup przekazywania**: FIB `BETA-BGW` przechodzi z `10.100.100.1` (`DC-ALPHA`) na `10.30.100.1` (`DR-GAMMA`); korporacyjny WAN kieruje wejście przez `WAN-RTR-GAMMA` / `FW-GAMMA-HA`.',
            '12. **Ścieżka powrotna**: `GAMMA-LEAF-301` -> `GAMMA-BGW` (`10.30.100.1`) -> DCI -> `BETA-BGW` (`10.200.100.1`) -> `BETA-LEAF-201` (symetryczny `L3VNI 50100`).',
            '13. **Oczekiwane dowody weryfikacji** *(Simulated)*: `show bgp l2vpn evpn 10.10.110.50` na `BETA-BGW-01` potwierdza `Next Hop: 10.30.100.1` (`Site 300`) z podbitym `MM seq`, a `BETA-LEAF-201` kieruje ruch przez `10.200.100.1` -> `GAMMA-BGW`.'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie włączaj `dci-advertise-pip` tylko na jednej parze BGW ani bez potwierdzonego DCI MTU >= 1600B dla narzutu CloudSec; połowicznie wdrożony PIP psuje ECMP Anycast i cicho zrzuca szyfrowane duże ramki.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed DR cutover do `DR-GAMMA` lub zmianą `dci-advertise-pip` / CloudSec zapisz `checkpoint pre-dr-cutover` na wszystkich BGW, przetestuj trasy zapasowe `DR-GAMMA` na prefiksie kanarkowym i utrzymuj odwracalny `bgp graceful-shutdown` po stronie `DC-ALPHA`.'
        },
        { term: 'Deterministyczne wycofanie (Rollback)', title: 'Deterministyczne wycofanie (Rollback)', detail: 'Wycofanie (rollback): cofnij `dci-advertise-pip`, polityki CloudSec lub mapy tras DR w odwrotnej kolejności i potwierdź powrót ruchu przez VIP `DC-ALPHA`.' }
      ],
      cliTitles: [
        'Konfiguracja DCI PIP Advertisement i szybkiej zbieżności EVPN Route-Server (Simulated evidence)',
        'Weryfikacja Next-Hop po DR-GAMMA Cutover, CloudSec SA oraz L3-Only VRF 50200 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `dci-advertise-pip` przełącza DCI Next-Hop na `10.200.10.21/22` z `CloudSec SA: Active`, `TENANT-OT-WMS` (`50200`) wykazuje wyłącznie Type-5, `advertisement-interval 0` + `bfd` usuwa 30-sekundowe opóźnienie RS, a przełączenie na `DR-GAMMA` daje NH `10.30.100.1`.',
      comparisonTable: {
        title: 'Podsumowanie zaawansowanego transportu, czasów i DR Walks #21–#24',
        headers: ['Walk ID', 'Zewnętrzne adresowanie DCI', 'Fokus Control Plane', 'Kluczowe zabezpieczenie operacyjne'],
        rows: [
          ['Walk #21', '`PIP -> PIP` (`10.100.10.11 -> 10.200.10.21`)', 'CloudSec SA na parę BGW', 'Potwierdzić DCI MTU >= 1600B + symetryczne `dci-advertise-pip`'],
          ['Walk #22', '`VIP -> VIP` (`10.100.100.1 -> 10.200.100.1`)', 'Wyłącznie Type-5 w `L3VNI 50200`', 'Brak rozciągniętych L2VNI przyspiesza failover'],
          ['Walk #23', '`VIP -> VIP` podczas wycofania RS', 'BGP `MRAI` i `MP_UNREACH_NLRI`', 'Ustawić `advertisement-interval 0`, `bfd` oraz `dci-tracking`'],
          ['Walk #24', '`BETA VIP -> GAMMA VIP` (`10.30.100.1`)', 'Promocja Site 100 -> Site 300', 'Sprawdzić DNS/GSLB w `TENANT-SHARED` + symetrię FW/WAN w Site 300']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Włączenie `dci-advertise-pip` na `ALPHA-BGW-01/02` psuje ECMP do `DC-BETA` (ruch płynie tylko na `BETA-BGW-01`)',
          causes: [
            'W `router bgp` `address-family l2vpn evpn` na `ALPHA-BGW-01/02` brakuje `maximum-paths 2` (lub `maximum-paths eibgp 2`), przez co BGP wybiera wyłącznie 1 best-path spośród dwóch zdalnych PIP `10.200.10.21` i `10.200.10.22`.',
            'Wcześniej z Anycast VIP istniał tylko jeden VIP `10.200.100.1`, więc `maximum-paths` w EVPN AF nie był wymagany.'
          ],
          resolution: [
            'Dodaj `maximum-paths 4` w `router bgp <ASN> -> address-family l2vpn evpn` na wszystkich BGW równolegle z `dci-advertise-pip`.',
            'Zweryfikuj `multipath` dla `10.200.10.21` i `.22` w `show bgp l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Podczas DR cutover do `DR-GAMMA` (Walk #24) `DC-BETA` przełączył się na `GAMMA-BGW`, lecz klienci WAN (`172.16.50.10`) nie osiągają `DR-GAMMA`',
          causes: [
            '`WAN-RTR-ALPHA` nadal ogłaszał `10.10.110.0/24` z wyższym priorytetem niż `WAN-RTR-GAMMA`, tworząc blackhole na wejściu WAN w `DC-ALPHA` podczas częściowej awarii.',
            'Lub na `FW-GAMMA-HA` brakowało aktualnych reguł NAT/bezpieczeństwa dla usług przeniesionych do `DR-GAMMA`.'
          ],
          resolution: [
            'Zastosuj `bgp graceful-shutdown` lub wycofaj `10.10.110.0/24` na `WAN-RTR-ALPHA` równocześnie z aktywacją `GAMMA-BGW` i `WAN-RTR-GAMMA`.',
            'Wcześniej zsynchronizuj polityki `FW-GAMMA-HA` za pomocą NDFC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego szyfrowanie DCI CloudSec wymaga `dci-advertise-pip` zamiast wspólnego Anycast VIP (`10.100.100.1`) w zewnętrznych nagłówkach DCI (Walk #21)?',
          a: 'B1-B2: Klucze szyfrowania i liczniki anti-replay CloudSec są przypisane do konkretnego sprzętu, więc dwa Anycast BGW nie mogą dzielić jednego szyfrowanego adresu IP. Szczegóły Senior: GCM-AES-256 utrzymuje ścisłe numery sekwencyjne pakietów na każde SA. Wspólny VIP powodowałby wysyłanie niespójnych numerów przez dwa BGW i odrzucanie pakietów jako ataków replay. `dci-advertise-pip` przełącza DCI na unikalne PIP (`10.100.10.11/.12`), zachowując VIP wewnątrz fabryk. Uzupełnienie: Jaka opcja EVPN jest wymagana dla ECMP z `dci-advertise-pip`? `maximum-paths` w `address-family l2vpn evpn`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `TENANT-OT-WMS` (`L3VNI 50200`, Walk #22) odtwarza się szybciej i bezpieczniej niż rozciągnięty `TENANT-ERP` (`VLAN 110`) podczas awarii DCI?',
          a: 'B1-B2: Ponieważ `TENANT-OT-WMS` wymienia wyłącznie prefiksy IP Type-5 bez międzyośrodkowego stanu MAC/ARP/IMET. Szczegóły Senior: Nierozciągnięty VRF L3-only nie przenosi wpisów hostowych Type-2 ani BUM Type-3 przez DCI. Podczas awarii BGW lub łącza operatora w BGP przeliczane są jedynie zwarte podsieci `/24` bez burz mobilności MAC czy elekcji DF. Uzupełnienie: Z jakiej możliwości rezygnujemy w projekcie L3-only? Z zachowania identycznego IP VM podczas migracji między `DC-ALPHA` a `DC-BETA`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W Walk #23 `BETA-BGW-01` usunął już nieosiągalnego hosta ze swojego FIB, lecz `ALPHA-BGW-01` nadal wysyła tam pakiety przez DCI przez kilka sekund. Dlaczego i jak to skrócić?',
          a: 'B1-B2: DCI Route Server potrzebuje czasu na przetworzenie i przekazanie wycofania `MP_UNREACH_NLRI`, zwłaszcza przez timery MRAI. Szczegóły Senior: Pośredni eBGP Route Server (`DCI-CARRIER-A/B`) wprowadza opóźnienie serializacji oraz `advertisement-interval` (domyślnie nawet 30 s). Okno to skraca się przez `advertisement-interval 0`, BFD na sesjach underlay/eBGP i `dci-tracking`/`fabric-tracking`. Uzupełnienie: Czy `next-hop-unchanged` wpływa na szybkość wycofania? Nie, zachowuje tylko mapowanie VIP/PIP.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas planowanego DR cutover z `DC-ALPHA` (`site 100`) do `DR-GAMMA` (`site 300`, Walk #24) opisz dokładną kolejność kroków control plane i usług bez split-brain.',
          a: 'B1-B2: Najpierw wycofaj ruch z `DC-ALPHA` (WAN + BGW/aplikacje), potem uruchom i ogłoś `DR-GAMMA`, zaktualizuj DNS/GSLB w `TENANT-SHARED` i zweryfikuj tablice `DC-BETA`. Szczegóły Senior: (1) Wygaszaj obciążenia w `DC-ALPHA` i obniż priorytet `WAN-RTR-ALPHA` / `ALPHA-BGW`. (2) Uruchom aplikacje w `DR-GAMMA`, potwierdź Type-2 (`Seq N+1`) i Type-5 (`NH 10.30.100.1`), zdejmij AS-Path prepend na `GAMMA-BGW` oraz `WAN-RTR-GAMMA`. (3) Przełącz GSLB/DNS w `TENANT-SHARED`. (4) Potwierdź na `BETA-BGW-01` wyłączną ścieżkę na `10.30.100.1` i poprawne sesje `FW-GAMMA-HA`. Uzupełnienie: Co się stanie przy jednoczesnym uruchomieniu `10.10.110.50` w obu DC? Zamrożenie duplikatu MAC na wszystkich 3 ośrodkach.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja trybu CloudSec PIP, tuningu RS i DR-GAMMA Cutover (#21–#24)',
        objectives: [
          'Zaobserwować przejście EVPN Next-Hop z VIP `10.200.100.1` na PIP `10.200.10.21/22` z `dci-advertise-pip`',
          'Przeprowadzić kontrolowane przełączenie DR Site 100 -> Site 300 i sprawdzić zbieżność `DC-BETA`'
        ],
        steps: [
          'Włącz `dci-advertise-pip` i `maximum-paths 4` na `ALPHA-BGW-01/02` oraz `BETA-BGW-01/02`, potwierdzając VIP dla Leaf i PIP na DCI.',
          'Skonfiguruj `advertisement-interval 0` i `timers 3 9` na sąsiadach DCI RS oraz zmierz czas propagacji `MP_UNREACH_NLRI`.',
          'Aktywuj prefiks `10.10.110.50` w `DR-GAMMA` (`10.30.100.1`) przy wygaszaniu `DC-ALPHA` i zweryfikuj przełączenie `BETA-BGW-01` na `10.30.100.1`.'
        ]
      }
    }
  );
})();
