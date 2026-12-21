// Batch 5D.2C VXLAN EVPN Multi-Site, DCI & NDFC Masterclass — Module A Localization (12 Topics)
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
      name: 'VXLAN EVPN Multi-Site, DCI та NDFC: майстер-клас',
      summary:
        'Мультифабрична архітектура Cisco Nexus 9000 NX-OS 10.4(x) рівня Principal: Border Gateway (BGW) EVPN Multi-Site, Anycast VIP проти PIP, відстеження лінків DCI/Fabric, ISN Route Server, шифрування CloudSec, ізоляція відмов та оркестрація NDFC Multi-Site.'
    },
    {
      name: 'VXLAN EVPN Multi-Site, DCI i NDFC: kurs mistrzowski',
      summary:
        'Wielofabrykowa architektura Cisco Nexus 9000 NX-OS 10.4(x) poziomu Principal: bramy Border Gateway (BGW) EVPN Multi-Site, Anycast VIP vs PIP, śledzenie łączy DCI/Fabric, ISN Route Server, szyfrowanie CloudSec, izolacja awarii oraz orkiestracja NDFC Multi-Site.'
    }
  );

  regSub(
    'cisco',
    'ms-border-gateway',
    {
      name: 'Інженерія Border Gateway (BGW)',
      summary:
        'Поглиблена інженерія Border Gateway у середовищі EuroForge DC-ALPHA та DC-BETA: двоплощинні ролі BGW, адресація Lo0/PIP/Anycast VIP, порівняння Anycast і vPC BGW, dci-advertise-pip, автоматизація dci-tracking і fabric-tracking, ре-оригінація EVPN та вибори DF, одиночні й подвійні відмови DCI/фабрики, односпрямована асиметрія, діагностика помилок і умовні межі виробничої перевірки.'
    },
    {
      name: 'Inżynieria Border Gateway (BGW)',
      summary:
        'Zaawansowana inżynieria Border Gateway w środowisku EuroForge DC-ALPHA i DC-BETA: dwupłaszczyznowe role BGW, adresacja Lo0/PIP/Anycast VIP, porównanie Anycast vs vPC BGW, dci-advertise-pip, automaty śledzenia dci-tracking i fabric-tracking, re-oryginacja EVPN i wybór DF, pojedyncze i podwójne awarie DCI/fabryki, jednokierunkowa asymetria, diagnostyka błędów konfiguracji oraz warunkowe granice walidacji produkcyjnej.'
    }
  );

  // =========================================================================
  // 1. ms5d2c-bgw-architecture-roles
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-architecture-roles',
    {
      title: 'Архітектура Border Gateway, двоплощинне позиціювання (Fabric + DCI) та ролі Spine проти Leaf BGW',
      designBrief:
        'Спроєктуйте EVPN Multi-Site Border Gateway як суворі межі ізоляції відмов та інкапсуляції між EuroForge DC-ALPHA (site-id 100) і DC-BETA (site-id 200), порівнюючи BGW рівня Leaf і Spine.',
      overview:
        '**Border Gateway (BGW)** завершує як внутрішньофабричну площину VXLAN EVPN, так і міжмайданчикову площину Data Center Interconnect (DCI) без обʼєднання їхніх доменів відмови. У EuroForge DC-ALPHA (`site-id 100`) вузли `ALPHA-BGW-01` і `ALPHA-BGW-02` встановлюють iBGP EVPN усередину з локальними Spine (`ALPHA-SPINE-01/02`) та eBGP EVPN назовні з `ISN-RS-01/02` (ASN `65099`). Замість розтягування одного IGP, одного multicast RP або одного домену ARP/BUM через темне волокно кожен BGW термінує локальні тунелі VXLAN і ре-оригінує маршрути EVPN на межі майданчика, локалізуючи збої IGP, broadcast-шторми та проблеми Route Reflector.',
      keyConcepts: [
        {
          term: 'Призначення та межа ізоляції доменів відмови',
          detail: 'BGW запобігає спільному радіусу ураження розтягнутої фабрики. Underlay IGP (OSPF/IS-IS), локальні multicast-групи та фабричні Route Reflector лишаються ізольованими в `DC-ALPHA` (ASN `65100`) і `DC-BETA` (ASN `65200`); через Inter-Site Network (ISN) проходять лише міжмайданчикові NLRI EVPN та переінкапсульовані потоки VXLAN.'
        },
        {
          term: 'Двоплощинне позиціювання: Fabric-Side проти DCI-Side',
          detail: 'Кожен BGW підтримує дві логічно розділені площини: інтерфейси **fabric-facing** (`evpn multisite fabric-tracking`), що беруть участь у локальному андерлеї Clos та iBGP EVPN, і інтерфейси **DCI-facing** (`evpn multisite dci-tracking`), які несуть чистий L3 IP / eBGP до `ISN-RS-01/02` та досяжність віддалених VIP/PIP.'
        },
        {
          term: 'Виділений Leaf BGW проти суміщеного Spine BGW',
          detail: 'Референтні архітектури Cisco надають перевагу **Dedicated Border Gateway Leafs** нижче локальних Spine (зберігаючи чистий транзит L3 на Spine). Розміщення BGW безпосередньо на Spine (**Border Spine BGW**) заощаджує юніти в малих подах, але змушує Spine виконувати інкапсуляцію VXLAN, тримати таблиці ARP/MAC/LPM орендарів і привʼязувати ISSU до простою DCI.'
        },
        {
          term: 'Передумови, масштаб апаратури та застереження NX-OS 10.4',
          detail: 'Потрібні `feature nv overlay`, `feature vn-segment-vlan-based`, `feature bgp`, `nv overlay evpn`, однаковий `evpn multisite border-gateway <site-id>` на вузлах майданчика й ASIC із підтримкою Multi-Site (Nexus 9300-EX/FX/FX2/FX3/GX/H1/H2R або Nexus 9800 X9836DM-A/X98900CD-A у NX-OS 10.4(3)F+). Розподіл TCAM, поведінка Dual-RD і таймери `delay-restore` залежать від платформи та релізу NX-OS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Двоплощинна топологія EuroForge BGW (призначення, control і data plane)',
          detail: 'Референтна ASCII-схема:\n```\n  [DC-ALPHA Fabric: site-id 100, ASN 65100]         [ISN Core: ASN 65099]        [DC-BETA Fabric: site-id 200, ASN 65200]\n  Compute Leafs <--> ALPHA-SPINE-01/02                                           BETA-SPINE-01/02 <--> Compute Leafs\n                         | (Fabric-Tracking)                                           | (Fabric-Tracking)\n               ALPHA-BGW-01 / ALPHA-BGW-02  ====== DCI-Tracking ======> ISN-RS-01/02 <====== BETA-BGW-01 / BETA-BGW-02\n               VIP Lo100: 10.100.100.1/32                                                    VIP Lo100: 10.200.100.1/32\n  * Control Plane: iBGP EVPN inward + eBGP EVPN outward (re-originated routes)\n  * Data Plane: Local VTEP <-> BGW PIP <-> BGW VIP (or PIP) <-> Remote BGW VIP <-> Remote VTEP\n```'
        },
        {
          title: 'Поведінка Data Plane, відновлення після відмов та обмеження',
          detail: 'Для міжмайданчикового unicast `ALPHA-BGW-01` декапсулює пакет VXLAN від локального Compute Leaf (outer SIP = Leaf VTEP, outer DIP = PIP `ALPHA-BGW-01` `10.100.1.201`), виконує внутрішній пошук MAC/IP і переінкапсулює з outer SIP = `10.100.100.1` (Anycast VIP або PIP при `dci-advertise-pip`) та outer DIP = `10.200.100.1`. Відмова всіх фабричних або DCI-аплінків активує ізоляцію NVE Multi-Site; відновлення очікує `delay-restore` (типово 300 с, залежить від конфігурації/релізу), щоб IGP і BGP зійшлися до повернення трафіку. Обмеження: Spine-BGW не відокремлюють збої транзитного андерлею від VRF орендарів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перед активацією `evpn multisite border-gateway 100` на робочих Leaf або Spine перевірте підтримку ASIC для переінкапсуляції VXLAN Multi-Site, L3 MTU >= 9216 на всіх фабричних і DCI-лінках та відсутність збігу `site-id` між DC-ALPHA (`100`) і DC-BETA (`200`). Увімкнення Multi-Site на транзитному Spine без належного розподілу LPM/Host TCAM загрожує переповненням таблиць або тихими втратами пакетів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зніміть `checkpoint pre-bgw-deployment` на `ALPHA-BGW-01/02` до налаштування `evpn multisite border-gateway 100`. Тримайте DCI-сусідів eBGP у стані `shutdown`, а `multisite border-gateway interface` не застосованим під `nve1`, доки локальний iBGP EVPN не пройде перевірку. Для негайного відкату зупиніть DCI eBGP, зніміть привʼязку під `nve1` або виконайте `rollback running-config checkpoint pre-bgw-deployment`.'
        }
      ],
      cliTitles: [
        'Базовий двоплощинний скелет Border Gateway ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка глобальної ролі BGW, стану NVE та двоплощинного пірингу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` підтверджує `Site ID: 100` і налаштований `Delay Restore Time`, а `show nve interface nve1 detail` показує локальний VTEP PIP (`loopback1`, `10.100.1.201`) і Multi-Site VIP (`loopback100`, `10.100.100.1`) у стані `Up`.',
      comparisonTable: {
        title: 'Виділений Leaf BGW проти Spine BGW у EVPN Multi-Site',
        headers: ['Інженерний вимір', 'Dedicated Leaf BGW (рекомендовано)', 'Spine-Tier BGW (суміщений)'],
        rows: [
          ['Ізоляція Clos Underlay', 'Spine лишаються чистим stateless L3 транзитом + RR', 'Spine виконують encap/decap VXLAN і тримають VRF орендарів'],
          ['Масштаб TCAM та апаратури', 'Таблиці LPM/Host виділені під масштаб border/DCI', 'Ресурси діляться із загальнофабричним транзитом і станом RR'],
          ['Радіус ураження оновлення / ISSU', 'Перезавантаження одного BGW переводить потоки на партнера', 'Перезавантаження Spine впливає на локальний Clos ECMP і DCI'],
          ['Сумісність платформ (10.4)', 'Широка підтримка N9300-EX/FX/FX2/FX3/GX/H1/H2R', 'Потрібні лінійні карти Spine із підтримкою VTEP (наприклад, N9800 X9836DM-A у 10.4(3)F+)'],
          ['Чіткість DCI + Fabric Tracking', 'Чіткий поділ північних/південних лінків фабрики й DCI', 'Аплінки DCI та даунлінки фабрики ділять долю одного шасі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGW встановлює сесії eBGP EVPN з ISN-RS-01/02, але локальні Compute Leaf не отримують маршрути MAC/IP віддаленого DC-BETA',
          causes: [
            'На BGW налаштовано `evpn multisite border-gateway 100` без `multisite border-gateway interface loopback100` під `interface nve1`, що блокує ре-оригінацію маршрутів.',
            'Локальний iBGP EVPN до `ALPHA-SPINE-01/02` не має `send-community extended` або має неузгоджені Route-Target для L2VNI/L3VNI.'
          ],
          resolution: [
            'Додайте `multisite border-gateway interface loopback100` під `interface nve1` та переконайтеся в `show nve interface nve1 detail`, що стан Multi-Site — `Up`.',
            'Перевірте наявність `send-community` і `send-community extended` під `address-family l2vpn evpn` для всіх iBGP і eBGP сусідів.'
          ]
        },
        {
          symptom: 'Високе завантаження CPU та періодичні втрати L2VNI на Spine-комутаторах у ролі Collapsed BGW під час коливань зовнішнього BGP',
          causes: [
            'Spine BGW поєднують внутрішньофабричний стан RR із повними таблицями MAC/IP/LPM орендарів та переінкапсуляцією DCI.',
            'Флапи лінків андерлею на обчислювальних Leaf водночас провокують збіжність IGP і оновлення NVE BGW на одному control plane.'
          ],
          resolution: [
            'Перенесіть роль BGW на Dedicated Border Gateway Leafs (`ALPHA-BGW-01/02`), залишивши Spine у чистому default VRF.',
            'Залишайте Spine Route Reflectors без стану даних (`retain route-target all`) і без `interface nve1`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка двоплощинної ролі EuroForge BGW та аудит меж',
        objectives: [
          'Перевірити відокремлення локального андерлею фабрики (`ASN 65100`) від ISN DCI (`ASN 65099`) на `ALPHA-BGW-01`',
          'Підтвердити привʼязку окремих інтерфейсів PIP (`Lo1`) і Multi-Site VIP (`Lo100`) до `nve1`'
        ],
        steps: [
          'Перегляньте `show evpn multisite border-gateway` і `show nve interface nve1 detail` для підтвердження Site ID `100` та привʼязок NVE.',
          'Простежте межі control plane через `show bgp l2vpn evpn summary`, відокремивши iBGP (фабричні RR) від eBGP (ISN RS).',
          'Задокументуйте, які VRF (`EF_PROD`) і L2VNI (`30100`, `30101`) розтягуються через DCI, а які лишаються локальними.'
        ]
      },
      interviewQA: [
        {
          q: 'Яку проблему вирішує EVPN Multi-Site Border Gateway порівняно з розтягуванням однієї фабрики VXLAN між двома дата-центрами?',
          a: 'B1-B2: BGW ізолює кожен дата-центр, щоб локальні флапи маршрутизації та broadcast-шторми лишалися всередині одного майданчика. Деталі Senior: Розтягнута фабрика змушує DC-ALPHA і DC-BETA ділити спільний IGP underlay, спільний multicast RP/BUM та єдиний домен Route Reflector. BGW термінують локальні VXLAN-тунелі, ре-оригінують маршрути EVPN через ISN і створюють чітку межу відмови. Уточнення: BGW виконує бриджинг нативних VLAN чи переінкапсуляцію VXLAN? Він термінує VXLAN і переінкапсулює VXLAN-у-VXLAN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому референтні архітектури Cisco надають перевагу Dedicated Leaf BGW перед розміщенням функцій BGW на Spine-комутаторах?',
          a: 'B1-B2: Розміщення BGW на виділених Leaf залишає Spine простими, швидкими й призначеними лише для транзитної маршрутизації. Деталі Senior: Dedicated Leaf BGW зберігають чисті L3-транзитні Spine у default VRF, відокремлюють масштаб LPM/Host TCAM орендарів від Spine RR і не звʼязують обслуговування DCI зі смугою Clos. Уточнення: Коли може бути виправданим Border Spine BGW? Лише у компактних подах, де апаратна підтримка (наприклад, N9800 у NX-OS 10.4(3)F+) та бюджети TCAM явно перевірені.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як взаємодіють fabric-facing та DCI-facing площини всередині Border Gateway під час штатного пересилання?',
          a: 'B1-B2: Площина фабрики обслуговує локальний трафік Spine/Leaf VXLAN, а площина DCI відправляє переінкапсульований VXLAN через WAN/ISN до віддалених майданчиків. Деталі Senior: Лінк фабрики несе локальний underlay IGP та сесії iBGP EVPN з локальними VTEP через PIP (`Lo1`), тоді як DCI-лінки несуть eBGP EVPN до `ISN-RS-01/02` і досяжність Anycast VIP (`Lo100`). ASIC декапсулює вхідний VXLAN, робить внутрішній lookup і переінкапсулює до віддаленого майданчика. Уточнення: Що станеться, якщо впадуть усі лінки фабрики? `fabric-tracking` зупинить межу Multi-Site, щоб уникнути blackholing.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час масштабування EuroForge з 2 до 4 майданчиків на NX-OS 10.4(x) які змінні платформи й таймерів не дають робити універсальних детермінованих припущень?',
          a: 'B1-B2: Різні моделі Nexus 9000 та релізи NX-OS відрізняються обсягом TCAM, підтримкою CloudSec і таймерами відновлення Multi-Site. Деталі Senior: Можливості інкапсуляції (N9300-EX проти FX3/GX або N9800 X9836DM-A), поведінка Dual-RD, сумісність із CloudSec і таймери `delay-restore` (типово 300 с) безпосередньо визначають збіжність і масштаб. Не можна переносити припущення між різними поколіннями без перевірки Scalability Guide і Release Notes 10.4(x). Уточнення: Навіщо потрібен `delay-restore` під час завантаження BGW? Він дає IGP і BGP EVPN завантажитися до приймання трафіку.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Architektura Border Gateway, dwupłaszczyznowe pozycjonowanie (Fabric + DCI) oraz role Spine vs Leaf BGW',
      designBrief:
        'Zaprojektuj bramy EVPN Multi-Site Border Gateway jako ścisłe granice izolacji awarii i enkapsulacji między EuroForge DC-ALPHA (site-id 100) a DC-BETA (site-id 200), porównując wdrożenia na warstwie Leaf i Spine.',
      overview:
        '**Border Gateway (BGW)** zakańcza zarówno wewnątrzfabrykową płaszczyznę VXLAN EVPN, jak i międzylokalizacyjną płaszczyznę Data Center Interconnect (DCI) bez łączenia ich domen awarii. W EuroForge DC-ALPHA (`site-id 100`) węzły `ALPHA-BGW-01` i `ALPHA-BGW-02` zestawiają iBGP EVPN do wewnątrz z lokalnymi Spine (`ALPHA-SPINE-01/02`) oraz eBGP EVPN na zewnątrz z `ISN-RS-01/02` (ASN `65099`). Zamiast rozciągać jeden IGP, jeden multicast RP czy jedną domenę ARP/BUM po ciemnym włóknie, każdy BGW zakańcza lokalne tunele VXLAN i re-oryginuje trasy EVPN na granicy lokalizacji, zamykając niestabilność IGP, burze rozgłoszeniowe i błędy Route Reflector w jednym ośrodku.',
      keyConcepts: [
        {
          term: 'Cel i granica izolacji domen awarii',
          detail: 'BGW eliminuje wspólny promień rażenia rozciągniętej fabryki. Underlay IGP (OSPF/IS-IS), lokalne grupy multicast i fabryczne Route Reflector pozostają w pełni lokalne dla `DC-ALPHA` (ASN `65100`) i `DC-BETA` (ASN `65200`); przez Inter-Site Network (ISN) przechodzą wyłącznie międzylokalizacyjne NLRI EVPN oraz re-enkapsulowane strumienie VXLAN.'
        },
        {
          term: 'Pozycjonowanie dwupłaszczyznowe: Fabric-Side vs DCI-Side',
          detail: 'Każdy BGW utrzymuje dwie logicznie rozdzielone płaszczyzny: interfejsy **fabric-facing** (`evpn multisite fabric-tracking`) uczestniczące w lokalnym underlay Clos i sesjach iBGP EVPN oraz interfejsy **DCI-facing** (`evpn multisite dci-tracking`) przenoszące czyste L3 IP / eBGP do `ISN-RS-01/02` i osiągalność zdalnych VIP/PIP.'
        },
        {
          term: 'Dedykowany Leaf BGW vs skonsolidowany Spine BGW',
          detail: 'Architektury referencyjne Cisco preferują **Dedicated Border Gateway Leafs** poniżej lokalnych Spine (co utrzymuje czysty tranzyt L3 na Spine). Umieszczanie roli BGW bezpośrednio na Spine (**Border Spine BGW**) oszczędza jednostki rackowe w małych podach, ale zmusza Spine do enkapsulacji VXLAN, utrzymywania tablic ARP/MAC/LPM najemców i wiąże aktualizacje ISSU z przerwą DCI.'
        },
        {
          term: 'Wymagania wstępne, skala sprzętowa i zastrzeżenia NX-OS 10.4',
          detail: 'Wymaga `feature nv overlay`, `feature vn-segment-vlan-based`, `feature bgp`, `nv overlay evpn`, spójnego `evpn multisite border-gateway <site-id>` na węzłach lokalizacji oraz układów ASIC obsługujących Multi-Site (Nexus 9300-EX/FX/FX2/FX3/GX/H1/H2R lub Nexus 9800 X9836DM-A/X98900CD-A od NX-OS 10.4(3)F+). Podział TCAM, domyślne Dual-RD i timery `delay-restore` zależą od platformy i wydania NX-OS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dwupłaszczyznowa topologia EuroForge BGW (cel, control i data plane)',
          detail: 'Schemat referencyjny ASCII:\n```\n  [DC-ALPHA Fabric: site-id 100, ASN 65100]         [ISN Core: ASN 65099]        [DC-BETA Fabric: site-id 200, ASN 65200]\n  Compute Leafs <--> ALPHA-SPINE-01/02                                           BETA-SPINE-01/02 <--> Compute Leafs\n                         | (Fabric-Tracking)                                           | (Fabric-Tracking)\n               ALPHA-BGW-01 / ALPHA-BGW-02  ====== DCI-Tracking ======> ISN-RS-01/02 <====== BETA-BGW-01 / BETA-BGW-02\n               VIP Lo100: 10.100.100.1/32                                                    VIP Lo100: 10.200.100.1/32\n  * Control Plane: iBGP EVPN inward + eBGP EVPN outward (re-originated routes)\n  * Data Plane: Local VTEP <-> BGW PIP <-> BGW VIP (or PIP) <-> Remote BGW VIP <-> Remote VTEP\n```'
        },
        {
          title: 'Zachowanie Data Plane, odtwarzanie po awarii i ograniczenia',
          detail: 'W ruchu unicast między lokalizacjami `ALPHA-BGW-01` dekapsuluje pakiet VXLAN z lokalnego Compute Leaf (outer SIP = Leaf VTEP, outer DIP = PIP `ALPHA-BGW-01` `10.100.1.201`), wykonuje wewnętrzne przeszukanie MAC/IP i re-enkapsuluje z outer SIP = `10.100.100.1` (Anycast VIP lub PIP przy `dci-advertise-pip`) oraz outer DIP = `10.200.100.1`. Awaria wszystkich łączy fabrycznych lub DCI wyłącza stan Multi-Site na NVE; powrót oczekuje na timer `delay-restore` (domyślnie 300 s, zależnie od konfiguracji/wydania), aby IGP i BGP zbiegły przed przyciągnięciem ruchu. Ograniczenie: Spine-BGW nie izolują błędów tranzytu underlay od VRF najemców.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Przed włączeniem `evpn multisite border-gateway 100` na produkcyjnych Leaf lub Spine potwierdź wsparcie ASIC dla re-enkapsulacji VXLAN Multi-Site, L3 MTU >= 9216 na łączach fabryki i DCI oraz brak kolizji `site-id` między DC-ALPHA (`100`) a DC-BETA (`200`). Aktywacja Multi-Site na tranzytowym Spine bez właściwego rzeźbienia LPM/Host TCAM grozi przepełnieniem tablic lub cichym gubieniem pakietów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-bgw-deployment` na `ALPHA-BGW-01/02` przed konfiguracją `evpn multisite border-gateway 100`. Utrzymuj sąsiadów DCI eBGP w stanie `shutdown`, a `multisite border-gateway interface` nieprzypięty pod `nve1`, dopóki lokalny iBGP EVPN nie przejdzie weryfikacji. Aby wycofać natychmiast, zamknij sesje DCI eBGP, usuń przypięcie pod `nve1` lub wykonaj `rollback running-config checkpoint pre-bgw-deployment`.'
        }
      ],
      cliTitles: [
        'Bazowy dwupłaszczyznowy szkielet Border Gateway ALPHA-BGW-01 (Simulated evidence)',
        'Weryfikacja globalnej roli BGW, stanu NVE i dwupłaszczyznowego peerowania (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` potwierdza `Site ID: 100` oraz skonfigurowany `Delay Restore Time`, natomiast `show nve interface nve1 detail` wykazuje lokalny VTEP PIP (`loopback1`, `10.100.1.201`) i Multi-Site VIP (`loopback100`, `10.100.100.1`) w stanie `Up`.',
      comparisonTable: {
        title: 'Dedykowany Leaf BGW vs Spine BGW w EVPN Multi-Site',
        headers: ['Kryterium inżynierskie', 'Dedicated Leaf BGW (zalecane)', 'Spine-Tier BGW (skonsolidowane)'],
        rows: [
          ['Izolacja Clos Underlay', 'Spine pozostają czystym bezstanowym tranzytem L3 + RR', 'Spine wykonują encap/decap VXLAN i utrzymują VRF najemców'],
          ['Skala TCAM i sprzętu', 'Tablice LPM/Host dedykowane dla skali border/DCI', 'Zasoby współdzielone z tranzytem całej fabryki i stanem RR'],
          ['Promień rażenia aktualizacji / ISSU', 'Restart jednego BGW przenosi przepływy na partnera', 'Restart Spine uderza w lokalny Clos ECMP i DCI'],
          ['Zgodność platform (10.4)', 'Szerokie wsparcie N9300-EX/FX/FX2/FX3/GX/H1/H2R', 'Wymaga kart liniowych Spine z obsługą VTEP (np. N9800 X9836DM-A w 10.4(3)F+)'],
          ['Czytelność DCI + Fabric Tracking', 'Czysty rozdział łączy fabrycznych od łączy DCI', 'Łącza DCI i fabryki dzielą los pojedynczego chassis']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGW zestawia sesje eBGP EVPN z ISN-RS-01/02, ale lokalne Compute Leaf nigdy nie uczą się zdalnych tras MAC/IP z DC-BETA',
          causes: [
            'Na BGW skonfigurowano `evpn multisite border-gateway 100` bez `multisite border-gateway interface loopback100` pod `interface nve1`, co blokuje re-oryginację tras.',
            'Lokalne sesje iBGP EVPN do `ALPHA-SPINE-01/02` nie mają `send-community extended` lub mają niezgodne Route-Target dla L2VNI/L3VNI.'
          ],
          resolution: [
            'Skonfiguruj `multisite border-gateway interface loopback100` pod `interface nve1` i zweryfikuj w `show nve interface nve1 detail`, że stan Multi-Site to `Up`.',
            'Upewnij się, że szablony sąsiadów w `address-family l2vpn evpn` zawierają `send-community` i `send-community extended` dla iBGP oraz eBGP.'
          ]
        },
        {
          symptom: 'Wysokie obciążenie CPU i okresowe straty L2VNI na przełącznikach Spine w roli Collapsed BGW podczas wahań zewnętrznego BGP',
          causes: [
            'Spine BGW łączą wewnątrzfabryczny stan RR z pełnymi tablicami MAC/IP/LPM najemców i re-enkapsulacją DCI.',
            'Drgnięcia łączy underlay na Leaf obliczeniowych wywołują jednocześnie zbieżność IGP i aktualizacje NVE BGW na jednej płaszczyźnie sterowania.'
          ],
          resolution: [
            'Przenieś rolę BGW na Dedicated Border Gateway Leafs (`ALPHA-BGW-01/02`), utrzymując Spine wyłącznie w default VRF.',
            'Pozostaw Spine Route Reflectors bezstanowe (`retain route-target all`) i bez `interface nve1`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja dwupłaszczyznowej roli EuroForge BGW i audyt granic',
        objectives: [
          'Zweryfikować separację lokalnego underlay fabryki (`ASN 65100`) od ISN DCI (`ASN 65099`) na `ALPHA-BGW-01`',
          'Potwierdzić przypisanie odrębnych interfejsów PIP (`Lo1`) i Multi-Site VIP (`Lo100`) do `nve1`'
        ],
        steps: [
          'Sprawdź `show evpn multisite border-gateway` i `show nve interface nve1 detail`, aby potwierdzić Site ID `100` i powiązania NVE.',
          'Prześledź granice control plane przez `show bgp l2vpn evpn summary`, oddzielając iBGP (RR fabryki) od eBGP (ISN RS).',
          'Udokumentuj, które VRF (`EF_PROD`) i L2VNI (`30100`, `30101`) są rozciągane przez DCI, a które pozostają lokalne.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki problem rozwiązuje EVPN Multi-Site Border Gateway w porównaniu z rozciągnięciem jednej fabryki VXLAN między dwoma centrami danych?',
          a: 'B1-B2: BGW izoluje każde centrum danych, dzięki czemu lokalne awarie routingu i burze rozgłoszeniowe pozostają w jednej lokalizacji. Szczegóły Senior: Rozciągnięta fabryka zmusza DC-ALPHA i DC-BETA do współdzielenia underlay IGP, drzewa multicast RP/BUM i jednej domeny Route Reflector. BGW zakańczają lokalne tunele VXLAN, re-oryginują trasy EVPN przez ISN i wymuszają ścisłą izolację awarii. Pytanie uzupełniające: Czy BGW wykonuje bridging natywnych VLAN-ów czy re-enkapsulację VXLAN? Zakańcza VXLAN i re-enkapsuluje VXLAN-do-VXLAN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego architektury referencyjne Cisco preferują Dedicated Leaf BGW nad umieszczaniem funkcji BGW na przełącznikach Spine?',
          a: 'B1-B2: Pozostawienie roli BGW na dedykowanych Leaf utrzymuje Spine jako proste, szybkie węzły czystego tranzytu. Szczegóły Senior: Dedykowane Leaf BGW utrzymują czysty tranzyt L3 na Spine w default VRF, izolują skalę LPM/Host TCAM najemców od Spine RR i odsprzęgają serwis DCI od pasma Clos. Pytanie uzupełniające: Kiedy Border Spine BGW może być uzasadniony? Wyłącznie w małych podach, gdzie wsparcie sprzętowe (np. N9800 w NX-OS 10.4(3)F+) i budżet TCAM są jawnie zweryfikowane.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak współpracują płaszczyzny fabric-facing i DCI-facing wewnątrz Border Gateway podczas normalnego przekazywania ruchu?',
          a: 'B1-B2: Płaszczyzna fabryki obsługuje lokalny ruch VXLAN ze Spine/Leaf, a płaszczyzna DCI wysyła re-enkapsulowany VXLAN przez WAN/ISN do zdalnych lokalizacji. Szczegóły Senior: Łącza fabryczne przenoszą lokalny underlay IGP i iBGP EVPN z lokalnymi VTEP przez PIP (`Lo1`), podczas gdy łącza DCI przenoszą eBGP EVPN do `ISN-RS-01/02` oraz osiągalność Anycast VIP (`Lo100`). ASIC dekapsuluje przychodzący VXLAN, wykonuje wewnętrzny lookup i re-enkapsuluje do zdalnego ośrodka. Pytanie uzupełniające: Co się stanie, gdy padną wszystkie łącza fabryczne? `fabric-tracking` zamyka granicę Multi-Site, aby zapobiec blackholingowi.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas skalowania EuroForge z 2 do 4 lokalizacji na NX-OS 10.4(x) jakie zmienne platformy i timerów wykluczają przyjmowanie uniwersalnych założeń deterministycznych?',
          a: 'B1-B2: Różne modele Nexus 9000 i wydania NX-OS różnią się rozmiarem TCAM, wsparciem CloudSec i timerami odtwarzania Multi-Site. Szczegóły Senior: Możliwości enkapsulacji (N9300-EX vs FX3/GX lub N9800 X9836DM-A), domyślne Dual-RD, zgodność CloudSec oraz timery `delay-restore` (domyślnie 300 s) bezpośrednio rządzą zbieżnością i skalą. Nie przenoś założeń między generacjami sprzętu bez weryfikacji Scalability Guide i Release Notes 10.4(x). Pytanie uzupełniające: Dlaczego `delay-restore` jest kluczowy przy starcie BGW? Pozwala IGP i BGP EVPN wypełnić tablice przed przyciągnięciem ruchu.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 2. ms5d2c-bgw-interfaces-loopbacks
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-interfaces-loopbacks',
    {
      title: 'Інтерфейси DCI-Facing проти Fabric-Facing, Loopback0, PIP (Lo1), Anycast VIP (Lo100) та інтерфейси джерела Multi-Site',
      designBrief:
        'Спроєктуйте чітке розмежування loopback-інтерфейсів і класифікацію відстеження портів на ALPHA-BGW-01/02, щоб BGP RID, локальний VTEP PIP і Multi-Site Anycast VIP ніколи не конфліктували.',
      overview:
        'Чітке розділення loopback-інтерфейсів є основою EVPN Multi-Site. На `ALPHA-BGW-01` і `ALPHA-BGW-02` три окремі `/32` loopback виконують неперетинні ролі: **Loopback0** (`10.100.0.201/202`) слугує BGP Router-ID та адресою пірингу; **Loopback1** (`10.100.1.201/202`) є унікальним **Primary IP (PIP)** (`source-interface loopback1`) для локальних тунелів VXLAN; а **Loopback100** (`10.100.100.1/32`) є спільним **Anycast Virtual IP (VIP)** (`multisite border-gateway interface loopback100`), що оголошується в DCI. Змішування цих адрес або невірне призначення `fabric-tracking` проти `dci-tracking` ламає симетрію ECMP, спотворює split-horizon або створює чорні діри.',
      keyConcepts: [
        {
          term: 'Loopback0 (ідентичність маршрутизації та BGP-пірингу)',
          detail: 'Унікально ідентифікує кожен BGW в OSPF/IS-IS і задає `update-source loopback0` для iBGP EVPN до `ALPHA-SPINE-01/02` та eBGP EVPN (`ebgp-multihop`) до `ISN-RS-01/02`. Ніколи не робіть `Loopback0` anycast-адресою.'
        },
        {
          term: 'Loopback1 (PIP — локальний інтерфейс джерела NVE VTEP)',
          detail: 'Налаштовується через `source-interface loopback1` під `interface nve1`. Адреси `10.100.1.201` (`ALPHA-BGW-01`) і `10.100.1.202` (`ALPHA-BGW-02`) унікальні на кожному BGW і досяжні лише всередині DC-ALPHA (або через DCI лише при навмисному `dci-advertise-pip` для CloudSec/TRM).'
        },
        {
          term: 'Loopback100 (Anycast VIP — інтерфейс джерела Multi-Site)',
          detail: 'Конфігурується однаково (`10.100.100.1/32`) на обох `ALPHA-BGW-01` і `ALPHA-BGW-02` через `multisite border-gateway interface loopback100`. Оголошується в андерлей ISN, щоб `DC-BETA` (`BETA-BGW-01/02`) розподіляв міжмайданчиковий VXLAN через ECMP між усіма справними BGW DC-ALPHA.'
        },
        {
          term: 'Класифікація інтерфейсів і правила оголошення',
          detail: 'Маршрутизовані порти в бік фабрики отримують `evpn multisite fabric-tracking` і входять до IGP DC-ALPHA. Порти в бік DCI отримують `evpn multisite dci-tracking` і оголошують `Lo100` (`10.100.100.1/32`) + `Lo0` (`10.100.0.201/202`) в ISN eBGP, фільтруючи локальні VTEP-адреси фабрики, якщо не потрібен `dci-advertise-pip`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця адресації та площин інтерфейсів EuroForge',
          detail: 'Таблиця Loopback та інтерфейсів:\n```\nDevice        Lo0 (BGP RID)     Lo1 (NVE PIP)     Lo100 (Anycast VIP)  Fabric Links (Track)   DCI Links (Track)\nALPHA-BGW-01  10.100.0.201/32   10.100.1.201/32   10.100.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nALPHA-BGW-02  10.100.0.202/32   10.100.1.202/32   10.100.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nBETA-BGW-01   10.200.0.201/32   10.200.1.201/32   10.200.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nBETA-BGW-02   10.200.0.202/32   10.200.1.202/32   10.200.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\n```'
        },
        {
          title: 'Control Plane, Data Plane, відмови та обмеження',
          detail: 'У control plane `nve1` відстежує операційний стан `Loopback1` і `Loopback100` разом із лінками `fabric-tracking`/`dci-tracking`. У data plane пакети від Leaf DC-ALPHA прибувають на `10.100.1.201` (PIP), декапсулюються й виходять у бік DC-BETA з джерелом `10.100.100.1` (VIP). Випадкове оголошення `Lo100` у бік локальних Leaf із кращою метрикою або відсутність `Lo100` в експорті DCI викликає тромбонінг чи blackholing. Обмеження: IPv6-only Multi-Site андерлеї (NX-OS 10.4(3)F+) потребують `/128` IPv6 без dual-stack на інтерфейсах джерела NVE/Multi-Site.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не використовуйте `Loopback0` одночасно як адресу пірингу eBGP і Anycast VIP (`Loopback100`); спільна anycast-адреса для BGP спричиняє колізії TCP між `ALPHA-BGW-01` і `ALPHA-BGW-02` на `ISN-RS-01`. Також не налаштовуйте `Lo100` без експорту в маршрутизацію DCI, інакше віддалені BGW відкинуть усі ре-оригіновані маршрути EVPN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `source-interface` чи `multisite border-gateway interface` створіть `checkpoint pre-loopback-refactor` і перевірте досяжність `Lo0`/`Lo1`/`Lo100` з `ISN-RS-01` та `ALPHA-SPINE-01` через `ping <ip> source <lo0>`. У разі збою тунелів NVE негайно поверніть привʼязки через `rollback running-config checkpoint pre-loopback-refactor`.'
        }
      ],
      cliTitles: [
        'Налаштування Lo0/Lo1/Lo100 та відстеження Fabric/DCI на ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка досяжності Loopback, класифікації відстеження та привʼязок NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` показує фабричні аплінки (`Eth1/49-50`) у стані `Up`, `show nve multisite dci-links` показує DCI-аплінки (`Eth1/51-52`) у стані `Up`, а `show ip route 10.200.100.1/32` підтверджує ECMP-досяжність Anycast VIP DC-BETA виключно через інтерфейси DCI.',
      comparisonTable: {
        title: 'Функціональне розмежування Loopback на EuroForge ALPHA-BGW-01/02',
        headers: ['Інтерфейс', 'IP EuroForge (/32)', 'Область унікальності', 'Основна функція', 'Де оголошується'],
        rows: [
          ['Loopback0', '10.100.0.201 / .202', 'Унікальний на BGW', 'OSPF RID, iBGP та eBGP EVPN `update-source`', 'Локальний IGP + ISN Underlay BGP'],
          ['Loopback1 (PIP)', '10.100.1.201 / .202', 'Унікальний на BGW', 'NVE `source-interface` для внутрішніх тунелів VTEP', 'Локальний IGP фабрики (у DCI лише з `dci-advertise-pip`)'],
          ['Loopback100 (VIP)', '10.100.100.1', 'Спільний Anycast на BGW майданчика', 'NVE `multisite border-gateway interface`', 'ISN/DCI Underlay (+ локальний IGP з відстеженням)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесія eBGP EVPN від ALPHA-BGW-01 до ISN-RS-01 постійно скидається через TCP reset кожні кілька секунд',
          causes: [
            'Для eBGP помилково вказано `update-source loopback100` (спільний Anycast VIP `10.100.100.1`) замість унікального `loopback0`.',
            'Обидва вузли `ALPHA-BGW-01` і `ALPHA-BGW-02` мають `10.100.100.1`, через що пакети від `ISN-RS-01` потрапляють по черзі на різні BGW.'
          ],
          resolution: [
            'Змініть `update-source loopback100` на `update-source loopback0` (`10.100.0.201` / `10.100.0.202`) на обох BGW і оновіть адреси сусідів на `ISN-RS-01/02`.',
            'Переконайтеся, що `show bgp l2vpn evpn summary` стабілізувався без зростання лічильників скидання.'
          ]
        },
        {
          symptom: 'DC-BETA отримує маршрути EVPN Type-2/Type-5 із next-hop 10.100.100.1, проте весь міжмайданчиковий трафік тихо зникає',
          causes: [
            'Політика BGP/IGP андерлею DCI на `ALPHA-BGW-01/02` оголошує `Lo0` (`10.100.0.201/32`), але пропускає `Lo100` (`10.100.100.1/32`).',
            'BGP на `BETA-BGW-01` позначає ре-оригіновані маршрути EVPN як недійсні/`inaccessible` через відсутність маршруту до `10.100.100.1/32`.'
          ],
          resolution: [
            'Додайте `network 10.100.100.1/32` (або редистрибуцію `Lo100`) у площину андерлею DCI із явним route-map.',
            'Підтвердьте через `show ip route 10.100.100.1/32` та `show bgp l2vpn evpn`, що на `BETA-BGW-01/02` зʼявився чинний `bestpath`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит ізоляції Loopback та ролей відстеження Multi-Site',
        objectives: [
          'Підтвердити суворий поділ функцій control plane та data plane між `Lo0`, `Lo1` і `Lo100`',
          'Перевірити вплив зняття `evpn multisite dci-tracking` на видимість NVE Multi-Site'
        ],
        steps: [
          'Виконайте `show ip interface brief` і `show nve interface nve1 detail` на `ALPHA-BGW-01` та зафіксуйте всі три адреси loopback.',
          'Переконайтеся, що `show nve multisite fabric-links` і `show nve multisite dci-links` відповідають фізичним портам Spine та ISN.',
          'Підтвердьте, що `show ip route 10.200.100.1/32` розвʼязується виключно через DCI-лінки, а не через локальні Spine.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо Anycast Border Gateway потребує трьох окремих loopback-інтерфейсів (Lo0, PIP Lo1 і VIP Lo100)?',
          a: 'B1-B2: Кожен loopback має одну задачу — ідентифікатор маршрутизації, локальний VTEP IP і спільний міжмайданчиковий VIP — щоб не заважати іншим. Деталі Senior: `Lo0` забезпечує унікальний BGP RID/адресу пірингу, `Lo1` (`PIP`) дає локальним Leaf детермінований VTEP на кожен BGW, а `Lo100` (`VIP`) вмикає Anycast ECMP через DCI без конфліктів BGP TCP. Уточнення: Що зламається, якщо `Lo1` і `Lo100` матимуть однаковий IP? Внутрішні Leaf бачитимуть Anycast VTEP усередині фабрики, порушуючи вибори DF і розмежування `dci-advertise-pip`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається в data plane, якщо Loopback100 (VIP) випадково відфільтровано з DCI underlay, а сесія eBGP EVPN лишається Up?',
          a: 'B1-B2: Маршрути control plane приходять на віддалений майданчик, але трафік не досягає VIP і губиться. Деталі Senior: Оскільки `ISN-RS-01/02` передають маршрути EVPN із next-hop `10.100.100.1`, `BETA-BGW-01` отримує NLRI через eBGP (`Lo0` працює), однак розвʼязання next-hop BGP зазнає поразки без `10.100.100.1/32` у RIB, тому маршрути не потрапляють у FIB. Уточнення: Яка команда показує недосяжність next-hop? `show bgp l2vpn evpn <prefix>` зі статусом `(inaccessible)` біля `10.100.100.1`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як NX-OS відрізняє інтерфейси в бік фабрики від інтерфейсів DCI і що зламається, якщо DCI-лінк позначити як fabric-tracking?',
          a: 'B1-B2: `fabric-tracking` стежить за лінками Spine, а `dci-tracking` — за лінками ISN; їх плутанина вимикає не ту площину під час збою. Деталі Senior: NX-OS використовує `evpn multisite fabric-tracking` для виявлення повної ізоляції від фабрики й `evpn multisite dci-tracking` для ізоляції від DCI. Якщо DCI-лінк помилково позначити як `fabric-tracking`, втрата всіх реальних лінків Spine залишить `fabric-tracking` у стані `Up`, і BGW продовжить притягувати трафік без можливості доставити його до Leaf DC-ALPHA. Уточнення: Чи може один порт мати обидва tracking? Ні, площини мають бути окремими.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час міграції EuroForge до IPv6-only Multi-Site андерлеїв на NX-OS 10.4(3)F+ яке обмеження діє для loopback-інтерфейсів NVE і Multi-Site?',
          a: 'B1-B2: Потрібно призначити адреси IPv6 `/128` і не можна поєднувати dual-stack IPv4+IPv6 на інтерфейсах джерела NVE. Деталі Senior: NX-OS 10.4(3)F+ підтримує IPv6 Multi-Site underlay (IR та PIMv6 ASM на Anycast BGW), проте явно забороняє dual-stack на `source-interface` та `multisite border-gateway interface`, а vPC BGW не підтримують IPv6 multicast underlay. Плануйте окремі етапи міграції IPv4/IPv6. Уточнення: Яка довжина префікса потрібна для IPv6 NVE loopback? `/128`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Interfejsy DCI-Facing vs Fabric-Facing, Loopback0, PIP (Lo1), Anycast VIP (Lo100) i interfejsy źródłowe Multi-Site',
      designBrief:
        'Zaprojektuj jednoznaczną separację interfejsów loopback i klasyfikację śledzenia portów na ALPHA-BGW-01/02, aby BGP RID, lokalny VTEP PIP i Multi-Site Anycast VIP nigdy ze sobą nie kolidowały.',
      overview:
        'Czysta separacja pętli zwrotnych i interfejsów stanowi kręgosłup EVPN Multi-Site. Na `ALPHA-BGW-01` i `ALPHA-BGW-02` trzy odrębne `/32` loopbacki pełnią rozłączne role: **Loopback0** (`10.100.0.201/202`) jest identyfikatorem BGP Router-ID i peerowania; **Loopback1** (`10.100.1.201/202`) to unikalny **Primary IP (PIP)** (`source-interface loopback1`) dla lokalnych tuneli VXLAN; natomiast **Loopback100** (`10.100.100.1/32`) stanowi współdzielony **Anycast Virtual IP (VIP)** (`multisite border-gateway interface loopback100`) rozgłaszany przez DCI. Pomylenie tych adresów lub błędna klasyfikacja `fabric-tracking` vs `dci-tracking` niszczy symetrię ECMP, psuje split-horizon BUM albo powoduje blackholing.',
      keyConcepts: [
        {
          term: 'Loopback0 (tożsamość routingu i peerowania BGP)',
          detail: 'Unikalnie identyfikuje każdy BGW w OSPF/IS-IS i służy jako `update-source loopback0` zarówno dla iBGP EVPN do `ALPHA-SPINE-01/02`, jak i eBGP EVPN (`ebgp-multihop`) do `ISN-RS-01/02`. Nigdy nie używaj `Loopback0` jako adresu anycast.'
        },
        {
          term: 'Loopback1 (PIP — lokalny interfejs źródłowy VTEP NVE)',
          detail: 'Konfigurowany przez `source-interface loopback1` pod `interface nve1`. Adresy `10.100.1.201` (`ALPHA-BGW-01`) i `10.100.1.202` (`ALPHA-BGW-02`) muszą być unikalne na BGW i osiągalne wyłącznie wewnątrz DC-ALPHA (lub przez DCI tylko przy celowym `dci-advertise-pip` dla CloudSec/TRM).'
        },
        {
          term: 'Loopback100 (Anycast VIP — interfejs źródłowy Multi-Site)',
          detail: 'Konfigurowany identycznie (`10.100.100.1/32`) na obu węzłach `ALPHA-BGW-01` i `ALPHA-BGW-02` przez `multisite border-gateway interface loopback100`. Rozgłaszany w underlay ISN, aby `DC-BETA` (`BETA-BGW-01/02`) równoważył ruch VXLAN przez ECMP na wszystkie sprawne BGW DC-ALPHA.'
        },
        {
          term: 'Klasyfikacja ról interfejsów i zasady rozgłaszania',
          detail: 'Łącza trasowane w stronę fabryki otrzymują `evpn multisite fabric-tracking` i uczestniczą w IGP DC-ALPHA. Łącza DCI otrzymują `evpn multisite dci-tracking` i rozgłaszają `Lo100` (`10.100.100.1/32`) + `Lo0` (`10.100.0.201/202`) w ISN eBGP, filtrując lokalne adresy VTEP fabryki, chyba że wymagany jest `dci-advertise-pip`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz adresacji i płaszczyzn interfejsów EuroForge',
          detail: 'Mapowanie Loopback i interfejsów:\n```\nDevice        Lo0 (BGP RID)     Lo1 (NVE PIP)     Lo100 (Anycast VIP)  Fabric Links (Track)   DCI Links (Track)\nALPHA-BGW-01  10.100.0.201/32   10.100.1.201/32   10.100.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nALPHA-BGW-02  10.100.0.202/32   10.100.1.202/32   10.100.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nBETA-BGW-01   10.200.0.201/32   10.200.1.201/32   10.200.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nBETA-BGW-02   10.200.0.202/32   10.200.1.202/32   10.200.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\n```'
        },
        {
          title: 'Control Plane, Data Plane, awarie i ograniczenia',
          detail: 'W control plane `nve1` monitoruje stan operacyjny `Loopback1` i `Loopback100` wraz z łączami `fabric-tracking`/`dci-tracking`. W data plane pakiety z Leaf DC-ALPHA docierają na `10.100.1.201` (PIP), są dekapsulowane i wychodzą do DC-BETA ze źródłem `10.100.100.1` (VIP). Przypadkowe rozgłoszenie `Lo100` do lokalnych Leaf z lepszą metryką albo brak `Lo100` w eksporcie DCI powoduje tromboning lub blackholing. Ograniczenie: underlay IPv6-only Multi-Site (NX-OS 10.4(3)F+) wymaga adresów `/128` IPv6 bez dual-stack na interfejsach źródłowych NVE/Multi-Site.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie używaj `Loopback0` jednocześnie jako adresu peerowania eBGP i Anycast VIP (`Loopback100`); współdzielony IP anycast dla BGP wywołuje kolizje TCP między `ALPHA-BGW-01` a `ALPHA-BGW-02` względem `ISN-RS-01`. Nie konfiguruj też `Lo100` bez rozgłaszania w routingu DCI, bo zdalne BGW odrzucą wszystkie re-oryginowane trasy EVPN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą `source-interface` lub `multisite border-gateway interface` utwórz `checkpoint pre-loopback-refactor` i zweryfikuj osiągalność `Lo0`/`Lo1`/`Lo100` z `ISN-RS-01` oraz `ALPHA-SPINE-01` przez `ping <ip> source <lo0>`. Gdyby zmiana zakłóciła tunele NVE, natychmiast przywróć powiązania przez `rollback running-config checkpoint pre-loopback-refactor`.'
        }
      ],
      cliTitles: [
        'Konfiguracja Lo0/Lo1/Lo100 oraz śledzenia Fabric vs DCI na ALPHA-BGW-01 (Simulated evidence)',
        'Weryfikacja osiągalności Loopback, klasyfikacji śledzenia i powiązań NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` wykazuje łącza fabryczne (`Eth1/49-50`) w stanie `Up`, `show nve multisite dci-links` wykazuje łącza DCI (`Eth1/51-52`) jako `Up`, a `show ip route 10.200.100.1/32` potwierdza osiągalność ECMP do Anycast VIP DC-BETA wyłącznie przez interfejsy DCI.',
      comparisonTable: {
        title: 'Separacja funkcjonalna Loopback na EuroForge ALPHA-BGW-01/02',
        headers: ['Interfejs', 'IP EuroForge (/32)', 'Zakres unikalności', 'Główna funkcja', 'Gdzie rozgłaszany'],
        rows: [
          ['Loopback0', '10.100.0.201 / .202', 'Unikalny na BGW', 'OSPF RID, iBGP oraz eBGP EVPN `update-source`', 'Lokalny IGP + ISN Underlay BGP'],
          ['Loopback1 (PIP)', '10.100.1.201 / .202', 'Unikalny na BGW', 'NVE `source-interface` dla lokalnych tuneli VTEP', 'Lokalny IGP fabryki (w DCI tylko z `dci-advertise-pip`)'],
          ['Loopback100 (VIP)', '10.100.100.1', 'Współdzielony Anycast na BGW ośrodka', 'NVE `multisite border-gateway interface`', 'ISN/DCI Underlay (+ lokalny IGP ze śledzeniem)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja eBGP EVPN z ALPHA-BGW-01 do ISN-RS-01 wielokrotnie zrywa się z TCP reset co kilka sekund',
          causes: [
            'Dla sesji eBGP omyłkowo skonfigurowano `update-source loopback100` (współdzielony Anycast VIP `10.100.100.1`) zamiast unikalnego `loopback0`.',
            'Oba węzły `ALPHA-BGW-01` i `ALPHA-BGW-02` współdzielą `10.100.100.1`, przez co pakiety z `ISN-RS-01` trafiają naprzemiennie na różne BGW.'
          ],
          resolution: [
            'Zmień `update-source loopback100` na `update-source loopback0` (`10.100.0.201` / `10.100.0.202`) na obu BGW i zaktualizuj adresy sąsiadów na `ISN-RS-01/02`.',
            'Zweryfikuj w `show bgp l2vpn evpn summary`, że sesja jest stabilna bez narastających liczników resetów.'
          ]
        },
        {
          symptom: 'DC-BETA otrzymuje trasy EVPN Type-2/Type-5 z next-hop 10.100.100.1, ale cały ruch między lokalizacjami ginie po cichu',
          causes: [
            'Polityka BGP/IGP underlay DCI na `ALPHA-BGW-01/02` rozgłasza `Lo0` (`10.100.0.201/32`), lecz pomija `Lo100` (`10.100.100.1/32`).',
            'BGP na `BETA-BGW-01` oznacza re-oryginowane trasy EVPN jako nieosiągalne (`inaccessible`) z powodu braku trasy do `10.100.100.1/32`.'
          ],
          resolution: [
            'Dodaj `network 10.100.100.1/32` (lub redystrybucję `Lo100`) do płaszczyzny routingu DCI z jawnym route-mapem.',
            'Potwierdź w `show ip route 10.100.100.1/32` i `show bgp l2vpn evpn`, że `BETA-BGW-01/02` wybierają ważny `bestpath`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt izolacji Loopback i ról śledzenia Multi-Site',
        objectives: [
          'Zweryfikować ścisły podział funkcji control plane i data plane między `Lo0`, `Lo1` oraz `Lo100`',
          'Przetestować wpływ usunięcia `evpn multisite dci-tracking` na widoczność NVE Multi-Site'
        ],
        steps: [
          'Wykonaj `show ip interface brief` i `show nve interface nve1 detail` na `ALPHA-BGW-01`, zapisując wszystkie trzy adresy loopback.',
          'Sprawdź, czy `show nve multisite fabric-links` i `show nve multisite dci-links` odpowiadają fizycznym portom Spine i ISN.',
          'Potwierdź, że `show ip route 10.200.100.1/32` rozwiązuje się wyłącznie przez łącza DCI, a nigdy przez lokalne Spine.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Anycast Border Gateway wymaga trzech osobnych interfejsów loopback (Lo0, PIP Lo1 i VIP Lo100)?',
          a: 'B1-B2: Każdy loopback ma jedno zadanie — identyfikator routingu, lokalny VTEP IP i współdzielony VIP między ośrodkami — aby się nie zakłócały. Szczegóły Senior: `Lo0` zapewnia unikalny BGP RID/adres peerowania, `Lo1` (`PIP`) daje lokalnym Leaf deterministyczny VTEP per BGW, a `Lo100` (`VIP`) umożliwia Anycast ECMP przez DCI bez kolizji BGP TCP. Pytanie uzupełniające: Co się zepsuje, jeśli `Lo1` i `Lo100` dostaną ten sam IP? Wewnętrzne Leaf zobaczą Anycast VTEP w fabryce, łamiąc wybór DF i separację `dci-advertise-pip`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się w data plane, gdy Loopback100 (VIP) zostanie omyłkowo odfiltrowany z rozgłoszeń DCI underlay przy aktywnym eBGP EVPN?',
          a: 'B1-B2: Trasy control plane docierają do zdalnego ośrodka, ale pakiety danych nie potrafią dotrzeć do VIP i giną. Szczegóły Senior: Ponieważ `ISN-RS-01/02` przekazują trasy EVPN z next-hop `10.100.100.1`, `BETA-BGW-01` odbiera NLRI przez eBGP (`Lo0` działa), lecz bez `10.100.100.1/32` w RIB nie rozwiązuje next-hopa i nie instaluje tras w FIB. Pytanie uzupełniające: Które polecenie potwierdza nieosiągalność next-hopa? `show bgp l2vpn evpn <prefix>` pokazujące `(inaccessible)` dla `10.100.100.1`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak NX-OS odróżnia interfejsy fabryczne od interfejsów DCI i co się psuje, gdy łącze DCI otrzyma znacznik fabric-tracking?',
          a: 'B1-B2: `fabric-tracking` pilnuje łączy Spine, a `dci-tracking` łączy ISN; ich zamiana wyłącza niewłaściwą płaszczyznę podczas awarii. Szczegóły Senior: NX-OS używa `evpn multisite fabric-tracking` do wykrywania pełnej izolacji od fabryki i `evpn multisite dci-tracking` do wykrywania izolacji od DCI. Omyłkowe oznaczenie łącza DCI jako `fabric-tracking` sprawia, że po utracie wszystkich realnych łączy Spine `fabric-tracking` pozostaje `Up`, a BGW nadal przyciąga ruch, którego nie może dostarczyć do Leaf DC-ALPHA. Pytanie uzupełniające: Czy jeden port może mieć oba śledzenia? Nie, płaszczyzny muszą pozostać rozłączne.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas migracji EuroForge do underlay IPv6-only Multi-Site w NX-OS 10.4(3)F+ jakie ograniczenie dotyczy loopbacków NVE i Multi-Site?',
          a: 'B1-B2: Należy użyć adresów IPv6 `/128` na loopbackach i nie wolno uruchamiać dual-stack IPv4+IPv6 na interfejsach źródłowych NVE. Szczegóły Senior: NX-OS 10.4(3)F+ wspiera underlay IPv6 Multi-Site (IR oraz PIMv6 ASM na Anycast BGW), lecz jawnie zabrania dual-stack na `source-interface` i `multisite border-gateway interface`, a vPC BGW nie obsługuje IPv6 multicast underlay. Zaplanuj osobne fazy migracji. Pytanie uzupełniające: Jaka długość prefiksu jest wymagana dla IPv6 NVE loopback? `/128`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. ms5d2c-bgw-anycast-vs-vpc
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-anycast-vs-vpc',
    {
      title: 'Anycast Border Gateway проти vPC Border Gateway (особливості релізів, CloudSec і платформ)',
      designBrief:
        'Порівняйте Anycast BGW (2–4+ незалежних BGW із VIP Lo100) та пари vPC BGW за можливостями NX-OS 10.4(x), сумісністю з CloudSec, підключенням локальних хостів і поведінкою при відмовах.',
      overview:
        'Cisco NX-OS підтримує дві принципово різні архітектури Multi-Site Border Gateway: **Anycast BGW** (незалежні L3 BGW зі спільним Multi-Site Anycast VIP `Lo100`, що масштабуються горизонтально до 4–6 вузлів на майданчик) і **vPC BGW** (сувора пара партнерів vPC зі спільним локальним Anycast VTEP IP і Multi-Site VIP у DCI). Хоча vPC BGW дозволяє водночас підключати локальні сервери або міжмережеві екрани через vPC, саме **Anycast BGW** є сучасним стандартом Cisco для великих фабрик завдяки відсутності залежності від vPC peer-link, масштабуванню N-way, підтримці шифрування CloudSec на сумісних платформах і чистому розмежуванню доменів відмови.',
      keyConcepts: [
        {
          term: 'Архітектура Anycast BGW (незалежний масштаб N-way)',
          detail: 'Кожен Anycast BGW (`ALPHA-BGW-01`, `ALPHA-BGW-02`, до підтримуваної платформою кількості — зазвичай 4–6 на майданчик) працює незалежно зі своїми `Lo0`, унікальним `Lo1` PIP і спільним `Lo100` Anycast VIP без домену vPC, peer-link чи peer-keepalive.'
        },
        {
          term: 'Архітектура vPC BGW (звʼязана пара з 2 вузлів)',
          detail: 'Два BGW утворюють домен vPC із vPC peer-link і мають спільний вторинний VTEP IP на `Lo1` та Multi-Site VIP на `Lo100`. Суворо обмежено **двома** BGW на майданчик.'
        },
        {
          term: 'Застереження щодо CloudSec, Asymmetric VNI та IPv6 Multi-Site (NX-OS 10.4)',
          detail: 'Паритет функцій сильно залежить від режиму й релізу: **CloudSec** (`tunnel-encryption` через DCI) вимагає `dci-advertise-pip` і підтримується на **Anycast BGW** окремих платформ (наприклад, N9300-FX/FX2/FX3/GX), тоді як **vPC BGW** має суворіші обмеження (відсутність IPv6 multicast underlay у 10.4(3)F, жорсткіші правила peer-link і обмежений паритет CloudSec/N9800).'
        },
        {
          term: 'Multicast Underlay у DCI та обробка BUM',
          detail: 'В Anycast BGW із multicast underlay у DCI команда `split-horizon per-site` (під `evpn multisite border-gateway`) запобігає петлям між BGW одного майданчика; при Ingress Replication (IR) міжмайданчиковий BUM пересилає лише **Designated Forwarder (DF)**. У vPC BGW потрібне точне узгодження `peer-gateway` та маршрутів резервування.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порівняння топології пакетів і керування Anycast BGW проти vPC BGW',
          detail: 'Структурне порівняння:\n```\nAnycast BGW (Recommended N-Way)              vPC BGW (2-Node Pair Only)\n  [ALPHA-BGW-01]     [ALPHA-BGW-02]            [BGW-vPC-1] ===peer-link=== [BGW-vPC-2]\n   Lo1: .1.201        Lo1: .1.202               Lo1: .1.201 + sec VIP       Lo1: .1.202 + sec VIP\n   Lo100: .100.1      Lo100: .100.1             Lo100: .100.1                 Lo100: .100.1\n  (No peer-link; 2..6 BGWs; CloudSec OK)       (Allows vPC hosts/FWs; max 2 BGWs; peer-link fate)\n```'
        },
        {
          title: 'Control Plane, відмови, відновлення та платформні межі',
          detail: 'В Anycast BGW втрата `ALPHA-BGW-01` не зачіпає `ALPHA-BGW-02` — ECMP у DCI вилучає шляхи `ALPHA-BGW-01`, а перевибори DF переносять BUM на `ALPHA-BGW-02`. У vPC BGW відмова peer-link разом із втратою keepalive викликає призупинення split-brain (`dual-active`). Завжди звіряйте точні Release Notes NX-OS 10.4(x) перед увімкненням CloudSec, Asymmetric VNI чи TRM Multi-Site на vPC BGW проти Anycast BGW, оскільки підтримка комбінацій функцій залежить від мінорного релізу та сімейства ASIC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте режими Anycast BGW і vPC BGW в одному майданчику (`site-id 100`) і не переводьте активну пару vPC BGW у режим Anycast на льоту без відведення трафіку. Видалення домену vPC, коли `nve1` несе вторинний Anycast VTEP IP, перериває всі локальні VTEP-звʼязки та скидає стан DF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Якщо розгортання пари vPC BGW для суміщеного підключення локального міжмережевого екрана не проходить перевірку CloudSec або TRM, тримайте попередньо скоммутовану пару Anycast BGW (`ALPHA-BGW-01/02`), переведіть перевагу DCI eBGP через `AS-Path` prepend / `MED` і перенесіть border-VNI. Будь-яку спробу відкочуйте через `checkpoint pre-bgw-mode-change`.'
        }
      ],
      cliTitles: [
        'Шаблон конфігурації Anycast BGW на ALPHA-BGW-01 (без домену vPC) (Simulated evidence)',
        'Шаблон конфігурації vPC BGW (вторинний VTEP IP + vPC Peer-Link) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): На Anycast BGW `show nve interface nve1 detail` показує `secondary: 0.0.0.0` без залежності від `vpc`, тоді як на vPC BGW виводиться спільний вторинний VTEP IP (`10.100.1.200`) на `loopback1` разом зі станом `peer-gateway` домену `vpc domain 100`.',
      comparisonTable: {
        title: 'Інженерне порівняння Anycast BGW проти vPC BGW (NX-OS 10.4)',
        headers: ['Критерій', 'Anycast Border Gateway', 'vPC Border Gateway'],
        rows: [
          ['Максимум BGW на майданчик', 'N-way (типово 4–6+ залежно від NX-OS/масштабу)', 'Суворо 2 вузли (одна пара vPC)'],
          ['Між-BGW залежність', 'Немає (повністю незалежні L3-вузли)', 'Потрібні vPC peer-link + peer-keepalive'],
          ['Прямі порти хостів / NGFW vPC', 'Не підтримуються на самому Anycast BGW', 'Підтримуються (суміщений border + vPC-доступ)'],
          ['Шифрування DCI CloudSec', 'Підтримується на сумісних -FX/-FX2/-FX3/-GX із PIP', 'Обмежено / не підтримується в низці топологій 10.4'],
          ['IPv6 Multicast Underlay (10.4(3)F+)', 'Підтримується (із `/128` IPv6 loopback)', 'IPv6 multicast underlay не підтримується на vPC BGW'],
          ['Ізоляція оновлень', 'Чисте виведення одного вузла без впливу на партнера', 'ISSU / перезавантаження vPC звʼязане зі станом партнера']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Шифрування CloudSec `tunnel-encryption` не активується або пропускає відкритий трафік на парі vPC BGW',
          causes: [
            'Режим vPC BGW не задовольняє апаратно-програмним вимогам CloudSec у розгорнутому релізі NX-OS 10.4(x).',
            'BGW не мають `dci-advertise-pip` або намагаються узгодити SA CloudSec через спільний VIP замість унікальних PIP.'
          ],
          resolution: [
            'Перевірте точну матрицю сумісності платформ і CloudSec у Cisco NX-OS 10.4(x) VXLAN Configuration Guide.',
            'Розгорніть виділені Anycast BGW із `dci-advertise-pip` та унікальними PIP (`Lo1`) для тунелів CloudSec DCI.'
          ]
        },
        {
          symptom: 'BUM-трафік дублюється між двома Anycast BGW при використанні multicast-андерлею DCI',
          causes: [
            'Відсутня команда `split-horizon per-site` під `evpn multisite border-gateway 100` (або платформа потребує розділення груп DCI).',
            'Обидва вузли `ALPHA-BGW-01` і `ALPHA-BGW-02` мають однаковий стан DF через збій синхронізації EVPN Route-Type 4 / Multi-Site ESM.'
          ],
          resolution: [
            'Додайте `split-horizon per-site` під `evpn multisite border-gateway 100` на всіх BGW майданчика.',
            'Перевірте `show nve multisite dci-links`, `show bgp l2vpn evpn route-type 4` та стан DF у `show nve vni`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка компромісів між Anycast BGW та vPC BGW',
        objectives: [
          'Порівняти вимоги до loopback на `nve1` і конфігурації vPC між режимами Anycast та vPC BGW',
          'Перевірити наслідки `split-horizon per-site` і виборів DF'
        ],
        steps: [
          'Порівняйте вивід `show nve interface nve1 detail` між Anycast BGW (`secondary: 0.0.0.0`) і vPC BGW (`secondary: 10.100.1.200`).',
          'Звірте обмеження функцій NX-OS 10.4(x) для CloudSec, TRM Multi-Site та Asymmetric VNI для обох режимів.',
          'Підготуйте ADR-обґрунтування, чому EuroForge обирає Anycast BGW (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`).'
        ]
      },
      interviewQA: [
        {
          q: 'Яка принципова архітектурна відмінність між Anycast BGW та vPC BGW?',
          a: 'B1-B2: Anycast BGW — це незалежні L3-комутатори зі спільним VIP, а vPC BGW — два комутатори, зʼєднані vPC peer-link. Деталі Senior: Anycast BGW прибирають залежність від vPC peer-link, масштабуються понад два вузли на майданчик і чисто ізолюють збої шасі. vPC BGW звʼязують пару комутаторів спільним вторинним VTEP IP на `Lo1`, дозволяючи локальні vPC-порти ціною ліміту у 2 вузли. Уточнення: Який режим Cisco рекомендує для виділеного рівня DCI? Anycast BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому vPC BGW обмежує горизонтальне масштабування пропускної здатності DCI порівняно з Anycast BGW?',
          a: 'B1-B2: Домен vPC завжди складається лише з двох комутаторів, тоді як до Anycast BGW можна легко додати 3-й чи 4-й вузол. Деталі Senior: vPC є суворо двошасійною конструкцією; розширення DCI понад два BGW вимагає більших шасі або переходу на Anycast BGW, де 4–6 незалежних Nexus 9300 ділять `Lo100` (`10.100.100.1/32`) через ECMP. Уточнення: Що змінюється в BGP при додаванні 3-го Anycast BGW? Він приєднується до iBGP/eBGP із тим самим `site-id` і `Lo100` VIP та автоматично входить у DF і ECMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Під час оцінювання CloudSec і IPv6 Multi-Site underlay на NX-OS 10.4(x) як вибір режиму BGW обмежує дизайн?',
          a: 'B1-B2: vPC BGW не має повної підтримки функцій на кшталт CloudSec або IPv6 multicast underlay, які працюють на Anycast BGW. Деталі Senior: CloudSec потребує точкових SA на основі унікальних PIP (`dci-advertise-pip`) на Anycast BGW сумісних платформ (-FX/-FX2/-FX3/-GX), а NX-OS 10.4(3)F+ явно зазначає відсутність підтримки IPv6 multicast underlay на vPC BGW. Передчасний вибір vPC BGW блокує шифрування та міграцію на IPv6 DCI. Уточнення: Де підключати локальні фаєрволи? На Compute/Service Leaf через vPC, залишаючи Anycast BGW чистими.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `split-horizon per-site` захищає пару Anycast BGW при використанні multicast-андерлею через DCI?',
          a: 'B1-B2: Вона не дозволяє BGW пересилати multicast-пакети VXLAN із DCI назад своєму партнеру BGW у тому самому майданчику. Деталі Senior: Коли `ALPHA-BGW-01` надсилає BUM у спільну multicast-групу DCI, `ALPHA-BGW-02` теж отримує цей потік. `split-horizon per-site` гарантує, що `ALPHA-BGW-02` відкине пакети BUM із DCI, згенеровані VIP/пірами власного сайту, не повертаючи їх у DC-ALPHA. Уточнення: Чи потрібна вона при Ingress Replication замість multicast? IR спирається на DF per L2VNI, але `split-horizon per-site` лишається доброю практикою.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Anycast Border Gateway vs vPC Border Gateway (ograniczenia wydań, CloudSec i platform)',
      designBrief:
        'Porównaj Anycast BGW (2–4+ niezależnych BGW z VIP Lo100) z parami vPC BGW pod kątem możliwości NX-OS 10.4(x), zgodności z CloudSec, lokalnego podłączania hostów i zachowania podczas awarii.',
      overview:
        'Cisco NX-OS obsługuje dwie zasadniczo odmienne architektury Multi-Site Border Gateway: **Anycast BGW** (niezależne L3 BGW współdzielące Multi-Site Anycast VIP `Lo100`, skalujące się poziomo od 2 do 4 lub 6 węzłów na ośrodek) oraz **vPC BGW** (ścisła para sąsiadów vPC ze współdzielonym lokalnym Anycast VTEP IP i Multi-Site VIP w DCI). Choć vPC BGW pozwala jednocześnie zakańczać lokalne serwery lub firewalle przez vPC, to właśnie **Anycast BGW** jest nowoczesnym standardem Cisco dla dużych fabryk dzięki braku zależności od vPC peer-link, skalowaniu N-way, obsłudze szyfrowania CloudSec na wspieranych platformach i czystej separacji domen awarii.',
      keyConcepts: [
        {
          term: 'Architektura Anycast BGW (niezależne skalowanie N-way)',
          detail: 'Każdy Anycast BGW (`ALPHA-BGW-01`, `ALPHA-BGW-02`, aż do limitu platformy — zwykle 4–6 na lokalizację) działa niezależnie z własnym `Lo0`, unikalnym `Lo1` PIP i wspólnym `Lo100` Anycast VIP, bez domeny vPC, peer-linku ani peer-keepalive.'
        },
        {
          term: 'Architektura vPC BGW (sprzężona para 2 węzłów)',
          detail: 'Dwa BGW tworzą domenę vPC z łączem vPC peer-link, współdzieląc zapasowy wtórny VTEP IP na `Lo1` oraz Multi-Site VIP na `Lo100`. Ściśle ograniczone do **dwóch** BGW na lokalizację.'
        },
        {
          term: 'Zastrzeżenia CloudSec, Asymmetric VNI i IPv6 Multi-Site (NX-OS 10.4)',
          detail: 'Parytet funkcji zależy mocno od trybu i wydania: **CloudSec** (`tunnel-encryption` na DCI) wymaga `dci-advertise-pip` i działa na **Anycast BGW** wybranych platform (np. N9300-FX/FX2/FX3/GX), natomiast **vPC BGW** ma ostrzejsze ograniczenia (brak IPv6 multicast underlay w 10.4(3)F, złożone interakcje peer-link i ograniczony parytet CloudSec/N9800).'
        },
        {
          term: 'Multicast Underlay w DCI oraz obsługa ruchu BUM',
          detail: 'W Anycast BGW z multicast underlay w DCI polecenie `split-horizon per-site` (pod `evpn multisite border-gateway`) zapobiega pętlom między BGW tej samej lokalizacji; przy Ingress Replication (IR) ruch BUM przez DCI przesyła tylko **Designated Forwarder (DF)**. W vPC BGW wymagane jest precyzyjne zgranie `peer-gateway` i ścieżek zapasowych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Porównanie topologii pakietów i sterowania Anycast BGW vs vPC BGW',
          detail: 'Porównanie strukturalne:\n```\nAnycast BGW (Recommended N-Way)              vPC BGW (2-Node Pair Only)\n  [ALPHA-BGW-01]     [ALPHA-BGW-02]            [BGW-vPC-1] ===peer-link=== [BGW-vPC-2]\n   Lo1: .1.201        Lo1: .1.202               Lo1: .1.201 + sec VIP       Lo1: .1.202 + sec VIP\n   Lo100: .100.1      Lo100: .100.1             Lo100: .100.1                 Lo100: .100.1\n  (No peer-link; 2..6 BGWs; CloudSec OK)       (Allows vPC hosts/FWs; max 2 BGWs; peer-link fate)\n```'
        },
        {
          title: 'Control Plane, awarie, odtwarzanie i granice platformowe',
          detail: 'W Anycast BGW utrata `ALPHA-BGW-01` nie wpływa na `ALPHA-BGW-02` — ECMP w DCI usuwa ścieżki `ALPHA-BGW-01`, a reelekcja DF przenosi BUM na `ALPHA-BGW-02`. W vPC BGW awaria peer-linku połączona z utratą keepalive wywołuje zawieszenie split-brain (`dual-active`). Zawsze sprawdzaj dokładne Release Notes NX-OS 10.4(x) przed włączeniem CloudSec, Asymmetric VNI lub TRM Multi-Site na vPC BGW vs Anycast BGW, bo wsparcie kombinacji funkcji zależy od wydania i rodziny ASIC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj trybów Anycast BGW i vPC BGW w obrębie jednej lokalizacji (`site-id 100`) i nie konwertuj aktywnej pary vPC BGW na Anycast w locie bez odprowadzenia ruchu. Usunięcie domeny vPC, gdy `nve1` utrzymuje wtórny Anycast VTEP IP, przerywa lokalne tunele VTEP i resetuje stan DF.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Jeśli wdrożenie pary vPC BGW dla podłączenia lokalnego firewalla nie przejdzie testów CloudSec lub TRM, utrzymuj okablowaną parę Anycast BGW (`ALPHA-BGW-01/02`), przesuń preferencję DCI eBGP przez `AS-Path` prepend / `MED` i przenieś VNI brzegowe. Każdą próbę wycofasz przez `checkpoint pre-bgw-mode-change`.'
        }
      ],
      cliTitles: [
        'Wzorzec konfiguracji Anycast BGW na ALPHA-BGW-01 (bez domeny vPC) (Simulated evidence)',
        'Wzorzec konfiguracji vPC BGW (wtórny VTEP IP + vPC Peer-Link) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Na Anycast BGW `show nve interface nve1 detail` pokazuje `secondary: 0.0.0.0` bez zależności od `vpc`, podczas gdy vPC BGW wyświetla współdzielony wtórny VTEP IP (`10.100.1.200`) na `loopback1` wraz ze stanem `peer-gateway` domeny `vpc domain 100`.',
      comparisonTable: {
        title: 'Porównanie inżynierskie Anycast BGW vs vPC BGW (NX-OS 10.4)',
        headers: ['Kryterium', 'Anycast Border Gateway', 'vPC Border Gateway'],
        rows: [
          ['Maks. liczba BGW na ośrodek', 'N-way (typowo 4–6+ zależnie od NX-OS/skali)', 'Ściśle 2 węzły (jedna para vPC)'],
          ['Zależność między BGW', 'Brak (niezależne węzły L3)', 'Wymaga vPC peer-link + peer-keepalive'],
          ['Bezpośrednie porty hostów / NGFW vPC', 'Nieobsługiwane na samym Anycast BGW', 'Obsługiwane (skonsolidowany border + vPC)'],
          ['Szyfrowanie DCI CloudSec', 'Wspierane na zgodnych -FX/-FX2/-FX3/-GX z PIP', 'Ograniczone / niewspierane w wielu topologiach 10.4'],
          ['IPv6 Multicast Underlay (10.4(3)F+)', 'Wspierane (z loopbackami `/128` IPv6)', 'IPv6 multicast underlay niewspierane na vPC BGW'],
          ['Izolacja aktualizacji', 'Czyste odciążenie jednego węzła bez sprzężenia', 'ISSU / restart vPC sprzężony ze stanem partnera']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Szyfrowanie CloudSec `tunnel-encryption` nie startuje albo przepuszcza ruch nieszyfrowany na parze vPC BGW',
          causes: [
            'Tryb vPC BGW nie spełnia wymagań sprzętowo-programowych CloudSec w wdrożonym wydaniu NX-OS 10.4(x).',
            'BGW nie mają `dci-advertise-pip` lub próbują negocjować SA CloudSec przez współdzielony VIP zamiast unikalnych PIP.'
          ],
          resolution: [
            'Zweryfikuj dokładną macierz platform i wydań CloudSec w Cisco NX-OS 10.4(x) VXLAN Configuration Guide.',
            'Wdróż dedykowane Anycast BGW z `dci-advertise-pip` i unikalnymi PIP (`Lo1`) dla tuneli CloudSec DCI.'
          ]
        },
        {
          symptom: 'Ruch BUM duplikuje się między dwoma Anycast BGW przy użyciu multicast underlay w DCI',
          causes: [
            'Brak `split-horizon per-site` pod `evpn multisite border-gateway 100` (lub platforma wymaga separacji grup DCI).',
            'Oba węzły `ALPHA-BGW-01` i `ALPHA-BGW-02` mają identyczny stan DF wskutek błędu synchronizacji EVPN Route-Type 4 / Multi-Site ESM.'
          ],
          resolution: [
            'Skonfiguruj `split-horizon per-site` pod `evpn multisite border-gateway 100` na wszystkich BGW w lokalizacji.',
            'Sprawdź `show nve multisite dci-links`, `show bgp l2vpn evpn route-type 4` oraz stan DF w `show nve vni`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ocena kompromisów między Anycast BGW a vPC BGW',
        objectives: [
          'Porównać wymagania dotyczące pętli zwrotnych `nve1` i konfiguracji vPC między trybami Anycast i vPC BGW',
          'Zweryfikować implikacje `split-horizon per-site` oraz wyboru DF'
        ],
        steps: [
          'Porównaj wynik `show nve interface nve1 detail` między Anycast BGW (`secondary: 0.0.0.0`) a vPC BGW (`secondary: 10.100.1.200`).',
          'Sprawdź ograniczenia funkcji NX-OS 10.4(x) dla CloudSec, TRM Multi-Site i Asymmetric VNI dla obu trybów.',
          'Przygotuj dokument ADR uzasadniający wybór Anycast BGW w EuroForge (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`).'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest fundamentalna różnica architektoniczna między Anycast BGW a vPC BGW?',
          a: 'B1-B2: Anycast BGW to niezależne przełączniki L3 współdzielące VIP, a vPC BGW to dwa przełączniki spięte przez vPC peer-link. Szczegóły Senior: Anycast BGW eliminują peer-link vPC, skalują się powyżej dwóch węzłów na ośrodek i czysto izolują awarie chassis. vPC BGW sprzęgają parę przełączników wspólnym wtórnym VTEP IP na `Lo1`, umożliwiając lokalne porty vPC kosztem limitu 2 węzłów. Pytanie uzupełniające: Który tryb Cisco zaleca dla dedykowanej warstwy DCI? Anycast BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego vPC BGW ogranicza poziome skalowanie pasma DCI w porównaniu z Anycast BGW?',
          a: 'B1-B2: Domena vPC ma zawsze tylko dwa przełączniki, podczas gdy do Anycast BGW łatwo dodasz 3. lub 4. węzeł. Szczegóły Senior: vPC jest konstrukcją ściśle dwuwęzłową; wyjście ponad dwa BGW wymaga większych chassis albo przejścia na Anycast BGW, gdzie 4–6 niezależnych Nexus 9300 dzieli `Lo100` (`10.100.100.1/32`) przez ECMP. Pytanie uzupełniające: Co zmienia się w BGP po dodaniu 3. Anycast BGW? Dołącza do iBGP/eBGP z tym samym `site-id` i `Lo100` VIP, automatycznie wchodząc w wybór DF i ECMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podczas oceny CloudSec i underlay IPv6 Multi-Site w NX-OS 10.4(x) jak wybór trybu BGW ogranicza projekt?',
          a: 'B1-B2: vPC BGW nie ma pełnego wsparcia dla funkcji takich jak CloudSec czy IPv6 multicast underlay dostępnych na Anycast BGW. Szczegóły Senior: CloudSec wymaga punktowych SA opartych na unikalnych PIP (`dci-advertise-pip`) na zgodnych Anycast BGW (-FX/-FX2/-FX3/-GX), a NX-OS 10.4(3)F+ wyklucza IPv6 multicast underlay na vPC BGW. Przedwczesny wybór vPC BGW blokuje szyfrowanie i migrację IPv6 DCI. Pytanie uzupełniające: Gdzie podłączać lokalne firewalle? Na Compute/Service Leaf przez vPC, zostawiając Anycast BGW czyste.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `split-horizon per-site` chroni parę Anycast BGW przy wykorzystaniu multicast underlay przez DCI?',
          a: 'B1-B2: Zatrzymuje BGW przed przesyłaniem pakietów multicast VXLAN z DCI do partnera BGW w tej samej lokalizacji. Szczegóły Senior: Gdy `ALPHA-BGW-01` wysyła BUM na współdzieloną grupę multicast DCI, `ALPHA-BGW-02` też odbiera ten strumień. `split-horizon per-site` sprawia, że `ALPHA-BGW-02` odrzuca pakiety BUM z DCI pochodzące z własnego VIP/sąsiadów lokalizacji zamiast zapętlać je z powrotem do DC-ALPHA. Pytanie uzupełniające: Czy jest potrzebne przy Ingress Replication zamiast multicast? IR opiera się na wyborze DF per L2VNI, choć `split-horizon per-site` pozostaje dobrą praktyką.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 4. ms5d2c-bgw-dci-advertise-pip
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-dci-advertise-pip',
    {
      title: 'Механіка dci-advertise-pip: вибір Next-Hop VIP проти PIP, перезапис Type-2/Type-5 та сумісність із шифруванням',
      designBrief:
        'Розберіть точну зміну control plane та data plane від команди `dci-advertise-pip` для маршрутів EVPN Type-2 і Type-5 і зрозумійте, чому CloudSec та окремі дизайни TRM вимагають оголошення PIP.',
      overview:
        'Типово EVPN Multi-Site Border Gateway ре-оригінує маршрути EVPN Type-2 (MAC/IP) і Type-5 (IP Prefix) у бік віддалених майданчиків зі спільним **Anycast VIP (`Lo100`, `10.100.100.1`)** як BGP Next-Hop. Увімкнення **`dci-advertise-pip`** під `evpn multisite border-gateway 100` змінює цю поведінку: unicast-маршрути Type-2 і Type-5 у DCI використовують унікальний **Primary IP (`PIP`, `Lo1`, `10.100.1.201/202`)** конкретного BGW як BGP Next-Hop, тоді як **BUM (Type-3 IMET)** і далі спирається на Anycast VIP (`Lo100`). Це критично для тунельного шифрування **CloudSec**, детермінованої видимості шляхів і деяких топологій Multi-Site TRM.',
      keyConcepts: [
        {
          term: 'Призначення: чому VIP типовий і коли потрібен PIP',
          detail: 'Режим VIP-only мінімізує дублювання шляхів BGP і приховує кількість BGW за `10.100.100.1`. `dci-advertise-pip` відкриває індивідуальні PIP (`10.100.1.201`, `10.100.1.202`) через DCI, щоб криптосесії **CloudSec** (MKA/MACsec-over-UDP) привʼязувалися до унікальних вузлів.'
        },
        {
          term: 'Control Plane: Next-Hop для Type-2 / Type-5 проти Type-3',
          detail: 'Із `dci-advertise-pip` вузол `ALPHA-BGW-01` ставить у ре-оригінованих **Type-2** і **Type-5** Next-Hop `10.100.1.201` (PIP), а `ALPHA-BGW-02` — `10.100.1.202` (PIP). Віддалений `BETA-BGW-01` бачить два шляхи BGP (ECMP при увімкненому `maximum-paths`). Маршрути **Type-3 IMET** лишаються привʼязаними до `10.100.100.1` (VIP).'
        },
        {
          term: 'Data Plane та IP джерела інкапсуляції',
          detail: 'Коли `BETA-BGW-01` пересилає unicast до хоста DC-ALPHA за PIP, зовнішній DIP VXLAN дорівнює `10.100.1.201` (або `.202`), а `ALPHA-BGW-01` відправляє зворотні unicast-кадри з джерелом `10.100.1.201` — утворюючи двонаправлену пару IP для пошуку SA CloudSec.'
        },
        {
          term: 'Передумови, сумісність CloudSec та вплив на масштаб',
          detail: 'Вимагає оголошення `/32` PIP (`Lo1`) кожного BGW в андерлей DCI (на відміну від режиму VIP-only). Також збільшує таблицю EVPN BGP на віддалених BGW та ISN-RS у `N` разів (у взаємодії з Dual-RD) і потребує `maximum-paths` >= кількості BGW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порівняння Control/Data потоків: VIP-Only проти dci-advertise-pip',
          detail: 'Порівняння маршрутів і пакетів:\n```\nMode A: Default VIP-Only                          Mode B: dci-advertise-pip (CloudSec-Ready)\n  ALPHA-BGW-01 (Lo1 .1.201) --+                     ALPHA-BGW-01 -- NH 10.100.1.201 (T2/T5) --+\n                              +--> NH 10.100.100.1                                           +--> ISN-RS\n  ALPHA-BGW-02 (Lo1 .1.202) --+                     ALPHA-BGW-02 -- NH 10.100.1.202 (T2/T5) --+\n  * T2/T5/T3 NH = VIP 10.100.100.1                  * T2/T5 NH = PIP; T3 (BUM) NH = VIP 10.100.100.1\n  * CloudSec: INCOMPATIBLE (Anycast SA break)       * CloudSec: COMPATIBLE (Unique PIP-to-PIP SAs)\n```'
        },
        {
          title: 'Відмови, відновлення та умовні обмеження',
          detail: 'Якщо увімкнути `dci-advertise-pip` на `ALPHA-BGW-01` без експорту `10.100.1.201/32` в андерлей ISN, `BETA-BGW-01` відкине всі unicast-маршрути EVPN як `inaccessible`, хоча Type-3 VIP лишаться чинними. Асиметричне увімкнення лише на одному майданчику порушує симетрію зовнішньої інкапсуляції та політики CloudSec. У NX-OS 10.4(x) взаємодію Dual-RD, CloudSec і Asymmetric VNI слід перевіряти під конкретну платформу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не перемикайте `dci-advertise-pip` під піковим навантаженням без перевірки двох умов: (1) усі PIP BGW (`10.100.1.201/32`, `.202/32`, `10.200.1.201/32`, `.202/32`) досяжні через андерлей ISN, і (2) `ISN-RS-01/02` та віддалені BGW мають `maximum-paths` і запас памʼяті EVPN для `N x` копій маршрутів. Перемикання спричиняє масову ре-оригінацію маршрутів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть `checkpoint pre-pip-enable` до додавання `dci-advertise-pip` під `evpn multisite border-gateway 100`. Якщо віддалені BGW показують `(inaccessible)` next-hop або CloudSec не піднімає SA, зніміть `dci-advertise-pip` або відновіть стан через `rollback running-config checkpoint pre-pip-enable`.'
        }
      ],
      cliTitles: [
        'Увімкнення dci-advertise-pip та експорт Lo1 PIP в андерлей DCI (Simulated evidence)',
        'Перевірка PIP Next-Hop на Type-2/Type-5 проти VIP Next-Hop на Type-3 IMET (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` показує `Multi-Site DCI Advertise PIP: Enabled`, віддалені маршрути Type-2/Type-5 на `BETA-BGW-01` розвʼязуються через `10.100.1.201` і `10.100.1.202` (PIP), тоді як Type-3 IMET зберігає `10.100.100.1` (VIP).',
      comparisonTable: {
        title: 'Типовий режим VIP проти режиму dci-advertise-pip',
        headers: ['Атрибут', 'Типовий режим Anycast VIP', 'Увімкнений dci-advertise-pip'],
        rows: [
          ['Next-Hop для EVPN Type-2 / Type-5 (DCI)', 'Спільний VIP (`10.100.100.1`)', 'Унікальний BGW PIP (`10.100.1.201`, `.202`)'],
          ['Next-Hop для EVPN Type-3 (BUM) (DCI)', 'Спільний VIP (`10.100.100.1`)', 'Спільний VIP (`10.100.100.1`)'],
          ['Вимога до андерлею DCI', 'Експорт `Lo0` + `Lo100` (VIP)', 'Експорт `Lo0` + `Lo100` (VIP) + усіх `Lo1` (PIP)'],
          ['Шифрування DCI CloudSec', 'Не підтримується (Anycast ламає MKA/SA)', 'Підтримується (унікальні SA PIP-до-PIP)'],
          ['Масштаб EVPN на ISN / віддалених BGW', '1 шлях на VIP майданчика', '`N` шляхів на майданчик (по 1 на кожен PIP BGW)'],
          ['Керування ECMP через DCI', 'ECMP андерлею до Anycast VIP', 'Потрібні BGP `maximum-paths` + ECMP андерлею']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після увімкнення `dci-advertise-pip` у DC-ALPHA міжмайданчиковий unicast падає, хоча BUM/ARP і далі проходить через DCI',
          causes: [
            'Type-3 IMET досі використовує `Lo100` (`10.100.100.1`), який є в андерлеї DCI, тому BUM працює, тоді як Type-2/Type-5 перейшли на `Lo1` PIP (`10.100.1.201/202`).',
            'Політика експорту IPv4 unicast DCI досі фільтрує діапазон `10.100.1.0/24`, залишаючи PIP недосяжними для `BETA-BGW-01/02`.'
          ],
          resolution: [
            'Оновіть route-map IPv4 unicast на `ALPHA-BGW-01/02` та `ISN-RS-01/02`, щоб дозволити `10.100.1.201/32` і `10.100.1.202/32`.',
            'Перевірте у `show bgp l2vpn evpn` на `BETA-BGW-01`, що маршрути переходять із `inaccessible` у `bestpath`.'
          ]
        },
        {
          symptom: 'Із активним `dci-advertise-pip` увесь unicast із DC-BETA заходить у DC-ALPHA лише через ALPHA-BGW-01, а ALPHA-BGW-02 простоює',
          causes: [
            'На віддалених `BETA-BGW-01/02` бракує `maximum-paths 4` під `address-family l2vpn evpn`, тому BGP обирає єдиний `bestpath` (`10.100.1.201`).',
            'Або `ISN-RS-01/02` приховують другий шлях PIP через однаковий RD / відсутність `Dual-RD`.'
          ],
          resolution: [
            'Налаштуйте `maximum-paths 4` (і `maximum-paths ibgp 4` за потреби) під `address-family l2vpn evpn` на всіх BGW.',
            'Переконайтеся, що `ISN-RS-01/02` використовують eBGP без `next-hop-self` і передають обидва шляхи PIP (Dual-RD).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перехід EuroForge з VIP-Only на dci-advertise-pip',
        objectives: [
          'Спостерігати перезапис next-hop EVPN Type-2/Type-5 з `10.100.100.1` на `10.100.1.201/202`',
          'Підтвердити, що Type-3 IMET лишається привʼязаним до `10.100.100.1`, і перевірити multipath ECMP'
        ],
        steps: [
          'Зафіксуйте базовий вивід `show bgp l2vpn evpn vni 30100` на `BETA-BGW-01` із `10.100.100.1` для всіх типів маршрутів.',
          'Експортуйте `10.100.1.201/32` та `.202/32` в андерлей ISN і спочатку підтвердьте їх досяжність у RIB на `BETA-BGW-01`.',
          'Увімкніть `dci-advertise-pip` на `ALPHA-BGW-01/02` і переконайтеся, що Type-2/Type-5 перейшли на PIP, а Type-3 лишився на VIP.'
        ]
      },
      interviewQA: [
        {
          q: 'Що саме змінює команда `dci-advertise-pip` у маршрутах EVPN, які оголошуються через DCI?',
          a: 'B1-B2: Вона змушує кожен BGW оголошувати власний унікальний PIP замість спільного Anycast VIP для unicast-маршрутів. Деталі Senior: За `dci-advertise-pip` ре-оригіновані Type-2 (MAC/IP) і Type-5 (IP Prefix) отримують унікальний `Lo1` PIP (`10.100.1.201`) як BGP Next-Hop, тоді як Type-3 (IMET) продовжують використовувати спільний `Lo100` VIP (`10.100.100.1`). Уточнення: Чому Type-3 лишаються на VIP? Щоб вибори Anycast Multi-Site DF і split-horizon лишалися привʼязаними до VIP майданчика.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `dci-advertise-pip` є обовʼязковою умовою при розгортанні шифрування CloudSec поверх лінків EVPN Multi-Site DCI?',
          a: 'B1-B2: Ключі шифрування не можна безпечно ділити між двома різними комутаторами під одним Anycast VIP. Деталі Senior: CloudSec будує точкові Security Associations (MACsec-over-UDP) між конкретними тунельними точками через MKA/BGP. Якби `ALPHA-BGW-01` і `ALPHA-BGW-02` ділили `10.100.100.1`, зашифровані пакети хешувалися б на інший BGW без відповідного SA. Унікальні PIP гарантують однозначне зіставлення 1:1. Уточнення: Чи треба оголошувати PIP в андерлеї DCI? Так, обидва майданчики мусять маршрутизувати `/32` PIP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Ви вмикаєте `dci-advertise-pip`, і раптом `BETA-BGW-01` інсталює в апаратурі лише `ALPHA-BGW-01` (`10.100.1.201`), залишаючи `ALPHA-BGW-02` без трафіку. Чому?',
          a: 'B1-B2: Імовірно, на `BETA-BGW-01` не ввімкнено BGP EVPN multipath (`maximum-paths`), тому BGP обирає лише один найкращий PIP. Деталі Senior: У режимі VIP-only `10.100.100.1` є єдиним next-hop EVPN, і ECMP відбувається в андерлеї. Із `dci-advertise-pip` адреси `10.100.1.201` і `10.100.1.202` є різними next-hop EVPN; без `maximum-paths` під `address-family l2vpn evpn` BGP інсталює лише один PIP. Уточнення: Що якщо обидва PIP приходять з одного `ISN-RS-01` із однаковим RD? Dual-RD або окремі RD заважають RS приховати другий шлях.',
          difficulty: 'Senior'
        },
        {
          q: 'Як взаємодія з Dual-RD впливає на `dci-advertise-pip` та приховування шляхів на Route Server у Multi-Site?',
          a: 'B1-B2: Dual-RD надає кожному BGW унікальний Route Distinguisher, щоб Route Server передавав шляхи від обох BGW, а не ховав один із них. Деталі Senior: Якщо `ALPHA-BGW-01` і `ALPHA-BGW-02` ре-оригінують той самий MAC/IP з ідентичним RD, `ISN-RS` без Additional-Paths вибирає єдиний `bestpath` і приховує PIP другого BGW. NX-OS Dual-RD (`rd dual` типово в сучасних 10.x) забезпечує доставлення обох шляхів PIP у `DC-BETA`. Уточнення: Який компроміс унікальних RD на BGW? Подвійне споживання памʼяті/TCAM EVPN NLRI.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Mechanika dci-advertise-pip: wybór Next-Hop VIP vs PIP, przepisywanie Type-2/Type-5 i zgodność z szyfrowaniem',
      designBrief:
        'Opanuj dokładną zmianę w control plane i data plane wywoływaną przez `dci-advertise-pip` dla tras EVPN Type-2 oraz Type-5 i zrozum, dlaczego CloudSec oraz wybrane topologie TRM wymagają rozgłaszania PIP.',
      overview:
        'Domyślnie EVPN Multi-Site Border Gateway re-oryginuje trasy EVPN Type-2 (MAC/IP) i Type-5 (IP Prefix) do zdalnych lokalizacji ze współdzielonym **Anycast VIP (`Lo100`, `10.100.100.1`)** jako BGP Next-Hop. Włączenie **`dci-advertise-pip`** pod `evpn multisite border-gateway 100` zmienia to zachowanie: trasy unicast Type-2 i Type-5 w DCI używają unikalnego **Primary IP (`PIP`, `Lo1`, `10.100.1.201/202`)** konkretnego BGW jako BGP Next-Hop, podczas gdy **BUM (Type-3 IMET)** nadal opiera się na Anycast VIP (`Lo100`). To rozróżnienie jest obowiązkowe dla szyfrowania tuneli **CloudSec**, deterministycznej widoczności ścieżek i części wdrożeń Multi-Site TRM.',
      keyConcepts: [
        {
          term: 'Cel: dlaczego VIP jest domyślny i kiedy potrzebny jest PIP',
          detail: 'Tryb VIP-only minimalizuje duplikację ścieżek BGP i ukrywa liczbę BGW za `10.100.100.1`. `dci-advertise-pip` eksponuje indywidualne PIP (`10.100.1.201`, `10.100.1.202`) w DCI, aby sesje kryptograficzne **CloudSec** (MKA/MACsec-over-UDP) wiązały się z unikalnymi punktami końcowymi.'
        },
        {
          term: 'Control Plane: Next-Hop dla Type-2 / Type-5 vs Type-3',
          detail: 'Z `dci-advertise-pip` węzeł `ALPHA-BGW-01` przepisuje BGP Next-Hop w re-oryginowanych **Type-2** i **Type-5** na `10.100.1.201` (PIP), a `ALPHA-BGW-02` na `10.100.1.202` (PIP). Zdalny `BETA-BGW-01` widzi dwie ścieżki BGP (ECMP z `maximum-paths`). Trasy **Type-3 IMET** wciąż wskazują `10.100.100.1` (VIP).'
        },
        {
          term: 'Data Plane oraz źródłowy IP enkapsulacji',
          detail: 'Gdy `BETA-BGW-01` kieruje ruch unicast do hosta DC-ALPHA przez PIP, zewnętrzny DIP VXLAN to `10.100.1.201` (lub `.202`), a `ALPHA-BGW-01` wysyła powrotne ramki unicast ze źródłem `10.100.1.201` — tworząc dwukierunkową parę IP wymaganą przez CloudSec SA.'
        },
        {
          term: 'Wymagania wstępne, zgodność CloudSec i wpływ na skalę',
          detail: 'Wymaga rozgłaszania `/32` PIP (`Lo1`) każdego BGW w underlay DCI (odwrotnie niż w trybie VIP-only). Zwiększa również tablicę EVPN BGP na zdalnych BGW i ISN-RS `N`-krotnie (w relacji z Dual-RD) oraz wymaga `maximum-paths` >= liczbie BGW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Porównanie przepływu Control/Data: VIP-Only vs dci-advertise-pip',
          detail: 'Porównanie tras i pakietów:\n```\nMode A: Default VIP-Only                          Mode B: dci-advertise-pip (CloudSec-Ready)\n  ALPHA-BGW-01 (Lo1 .1.201) --+                     ALPHA-BGW-01 -- NH 10.100.1.201 (T2/T5) --+\n                              +--> NH 10.100.100.1                                           +--> ISN-RS\n  ALPHA-BGW-02 (Lo1 .1.202) --+                     ALPHA-BGW-02 -- NH 10.100.1.202 (T2/T5) --+\n  * T2/T5/T3 NH = VIP 10.100.100.1                  * T2/T5 NH = PIP; T3 (BUM) NH = VIP 10.100.100.1\n  * CloudSec: INCOMPATIBLE (Anycast SA break)       * CloudSec: COMPATIBLE (Unique PIP-to-PIP SAs)\n```'
        },
        {
          title: 'Awarie, odtwarzanie i ograniczenia warunkowe',
          detail: 'Włączenie `dci-advertise-pip` na `ALPHA-BGW-01` bez eksportu `10.100.1.201/32` do underlay ISN powoduje, że `BETA-BGW-01` odrzuca wszystkie unicastowe trasy EVPN jako `inaccessible`, podczas gdy trasy Type-3 VIP działają. Asymetryczne włączenie tylko po jednej stronie łamie symetrię enkapsulacji i polityki CloudSec. W NX-OS 10.4(x) interakcje Dual-RD, CloudSec i Asymmetric VNI trzeba weryfikować per platforma.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przełączaj `dci-advertise-pip` w godzinach szczytu bez potwierdzenia dwóch warunków: (1) wszystkie PIP BGW (`10.100.1.201/32`, `.202/32`, `10.200.1.201/32`, `.202/32`) są osiągalne przez underlay ISN oraz (2) `ISN-RS-01/02` i zdalne BGW mają `maximum-paths` i zapas pamięci EVPN dla `N x` kopii tras. Przełączenie wywołuje re-oryginację wszystkich tras między lokalizacjami.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-pip-enable` przed dodaniem `dci-advertise-pip` pod `evpn multisite border-gateway 100`. Jeśli zdalne BGW zgłaszają `(inaccessible)` next-hopy albo CloudSec nie zestawia SA, usuń `dci-advertise-pip` lub przywróć stan przez `rollback running-config checkpoint pre-pip-enable`.'
        }
      ],
      cliTitles: [
        'Włączenie dci-advertise-pip i rozgłoszenie Lo1 PIP w underlay DCI (Simulated evidence)',
        'Weryfikacja PIP Next-Hop na Type-2/Type-5 vs VIP Next-Hop na Type-3 IMET (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` zgłasza `Multi-Site DCI Advertise PIP: Enabled`, zdalne trasy Type-2/Type-5 na `BETA-BGW-01` rozwiązują się przez `10.100.1.201` i `10.100.1.202` (PIP), natomiast Type-3 IMET zachowuje `10.100.100.1` (VIP).',
      comparisonTable: {
        title: 'Domyślny tryb VIP vs tryb dci-advertise-pip',
        headers: ['Atrybut', 'Domyślny tryb Anycast VIP', 'Włączony dci-advertise-pip'],
        rows: [
          ['Next-Hop EVPN Type-2 / Type-5 (DCI)', 'Współdzielony VIP (`10.100.100.1`)', 'Unikalny BGW PIP (`10.100.1.201`, `.202`)'],
          ['Next-Hop EVPN Type-3 (BUM) (DCI)', 'Współdzielony VIP (`10.100.100.1`)', 'Współdzielony VIP (`10.100.100.1`)'],
          ['Wymaganie underlay DCI', 'Rozgłoszenie `Lo0` + `Lo100` (VIP)', 'Rozgłoszenie `Lo0` + `Lo100` (VIP) + wszystkich `Lo1` (PIP)'],
          ['Szyfrowanie DCI CloudSec', 'Niewspierane (Anycast psuje MKA/SA)', 'Wspierane (unikalne SA PIP-do-PIP)'],
          ['Skala EVPN na ISN / zdalnych BGW', '1 ścieżka na VIP ośrodka', '`N` ścieżek na ośrodek (1 na każdy PIP BGW)'],
          ['Kontrola ECMP przez DCI', 'ECMP underlay do Anycast VIP', 'Wymaga BGP `maximum-paths` + ECMP underlay']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po włączeniu `dci-advertise-pip` w DC-ALPHA ruch unicast między lokalizacjami zamiera, podczas gdy BUM/ARP nadal przechodzi przez DCI',
          causes: [
            'Type-3 IMET nadal używa `Lo100` (`10.100.100.1`) obecnego w underlay DCI, więc BUM działa, natomiast Type-2/Type-5 przeszły na `Lo1` PIP (`10.100.1.201/202`).',
            'Polityka eksportu IPv4 unicast DCI wciąż filtruje `10.100.1.0/24`, przez co `BETA-BGW-01/02` nie osiągają PIP.'
          ],
          resolution: [
            'Zaktualizuj route-map IPv4 unicast na `ALPHA-BGW-01/02` i `ISN-RS-01/02`, zezwalając na `10.100.1.201/32` i `10.100.1.202/32`.',
            'Potwierdź w `show bgp l2vpn evpn` na `BETA-BGW-01`, że trasy przechodzą z `inaccessible` w `bestpath`.'
          ]
        },
        {
          symptom: 'Z aktywnym `dci-advertise-pip` cały ruch unicast z DC-BETA wchodzi do DC-ALPHA tylko przez ALPHA-BGW-01, a ALPHA-BGW-02 jest bezczynny',
          causes: [
            'Zdalne `BETA-BGW-01/02` nie mają `maximum-paths 4` pod `address-family l2vpn evpn`, więc BGP wybiera jeden `bestpath` (`10.100.1.201`).',
            'Lub `ISN-RS-01/02` ukrywają drugą ścieżkę PIP przez identyczny RD / brak `Dual-RD`.'
          ],
          resolution: [
            'Skonfiguruj `maximum-paths 4` (oraz `maximum-paths ibgp 4` w razie potrzeby) pod `address-family l2vpn evpn` na wszystkich BGW.',
            'Upewnij się, że `ISN-RS-01/02` używają eBGP bez `next-hop-self` i przekazują obie ścieżki PIP (Dual-RD).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przejście EuroForge z trybu VIP-Only na dci-advertise-pip',
        objectives: [
          'Zaobserwować przepisanie next-hopa EVPN Type-2/Type-5 z `10.100.100.1` na `10.100.1.201/202`',
          'Potwierdzić pozostanie Type-3 IMET na `10.100.100.1` i zweryfikować multipath ECMP'
        ],
        steps: [
          'Zapisz wynik bazowy `show bgp l2vpn evpn vni 30100` na `BETA-BGW-01` z `10.100.100.1` dla wszystkich typów tras.',
          'Rozgłoś `10.100.1.201/32` i `.202/32` w underlay ISN i najpierw potwierdź ich osiągalność w RIB na `BETA-BGW-01`.',
          'Włącz `dci-advertise-pip` na `ALPHA-BGW-01/02` i sprawdź przejście Type-2/Type-5 na PIP przy zachowaniu VIP dla Type-3.'
        ]
      },
      interviewQA: [
        {
          q: 'Co dokładnie zmienia polecenie `dci-advertise-pip` w trasach EVPN rozgłaszanych przez DCI?',
          a: 'B1-B2: Powoduje, że każdy BGW rozgłasza własny unikalny PIP zamiast współdzielonego Anycast VIP dla tras unicast. Szczegóły Senior: Z `dci-advertise-pip` re-oryginowane trasy Type-2 (MAC/IP) i Type-5 (IP Prefix) niosą unikalny `Lo1` PIP (`10.100.1.201`) jako BGP Next-Hop, podczas gdy Type-3 (IMET) nadal używają współdzielonego `Lo100` VIP (`10.100.100.1`). Pytanie uzupełniające: Dlaczego Type-3 zostają przy VIP? Aby wybór Anycast Multi-Site DF i split-horizon pozostały zakotwiczone w VIP ośrodka.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `dci-advertise-pip` jest obowiązkowe przy wdrażaniu szyfrowania CloudSec na łączach EVPN Multi-Site DCI?',
          a: 'B1-B2: Kluczy szyfrowania nie można bezpiecznie współdzielić na jednym Anycast VIP obsługiwanym przez dwa różne przełączniki. Szczegóły Senior: CloudSec tworzy punktowe Security Associations (MACsec-over-UDP) między konkretnymi końcówkami tunelu przez MKA/BGP. Gdyby `ALPHA-BGW-01` i `ALPHA-BGW-02` dzieliły `10.100.100.1`, zaszyfrowane pakiety mogłyby trafić na drugi BGW bez odpowiedniego SA. Unikalne PIP gwarantują jednoznaczne mapowanie 1:1. Pytanie uzupełniające: Czy PIP muszą być rozgłaszane w underlay DCI? Tak, obie strony muszą trasować `/32` PIP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Włączasz `dci-advertise-pip` i nagle `BETA-BGW-01` instaluje w sprzęcie wyłącznie `ALPHA-BGW-01` (`10.100.1.201`), głodząc `ALPHA-BGW-02`. Dlaczego?',
          a: 'B1-B2: Na `BETA-BGW-01` prawdopodobnie nie włączono BGP EVPN multipath (`maximum-paths`), więc BGP wybiera tylko jeden najlepszy PIP. Szczegóły Senior: W trybie VIP-only `10.100.100.1` to jeden next-hop EVPN i ECMP zachodzi w underlay. Przy `dci-advertise-pip` adresy `10.100.1.201` oraz `10.100.1.202` są odrębnymi next-hopami EVPN; bez `maximum-paths` pod `address-family l2vpn evpn` BGP instaluje tylko jeden PIP. Pytanie uzupełniające: Co jeśli oba PIP przychodzą z jednego `ISN-RS-01` z identycznym RD? Dual-RD lub osobne RD zapobiegają ukryciu drugiej ścieżki.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak interakcja z Dual-RD wpływa na `dci-advertise-pip` oraz ukrywanie ścieżek na Route Serverze w Multi-Site?',
          a: 'B1-B2: Dual-RD przydziela każdemu BGW unikalny Route Distinguisher, aby Route Server przekazywał ścieżki z obu BGW zamiast ukrywać jedną z nich. Szczegóły Senior: Gdyby `ALPHA-BGW-01` i `ALPHA-BGW-02` re-oryginowały ten sam MAC/IP z identycznym RD, `ISN-RS` bez Additional-Paths wybrałby jeden `bestpath` i ukrył PIP drugiego BGW. NX-OS Dual-RD (`rd dual` domyślne w nowoczesnych 10.x) zapewnia dostarczenie obu ścieżek PIP do `DC-BETA`. Pytanie uzupełniające: Jaki jest koszt unikalnych RD per BGW? Podwojone zużycie pamięci/TCAM dla EVPN NLRI.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 5. ms5d2c-bgw-dci-tracking
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-dci-tracking',
    {
      title: 'Внутрішня механіка evpn multisite dci-tracking, перевірка (show nve multisite dci-links) та відкликання маршрутів',
      designBrief:
        'Дослідіть, як `evpn multisite dci-tracking` відстежує фізичні й агреговані інтерфейси DCI, вимикає Multi-Site VIP при повній ізоляції від DCI та відкликає маршрути для захисту від blackholing.',
      overview:
        'Коли Border Gateway втрачає **всі** свої аплінки DCI до ISN, він більше не може доставляти трафік до віддалених майданчиків; але якщо його фабричні порти лишаються справними, локальні Compute Leaf усе одно спрямовували б туди потоки. Команда **`evpn multisite dci-tracking`** на кожному фізичному або port-channel інтерфейсі DCI змушує NX-OS безперервно стежити за станом лінків DCI. Щойно падає **останній** інтерфейс `dci-tracking`, BGW негайно переводить стан NVE Multi-Site у Down і знімає міжмайданчикові маршрути з локальної фабрики, переводячи 100% вихідного трафіку DC-ALPHA на `ALPHA-BGW-02`.',
      keyConcepts: [
        {
          term: 'Призначення: запобігання локальному blackholing при втраті DCI',
          detail: 'Без `dci-tracking`, якщо `ALPHA-BGW-01` втратить обидва аплінки DCI (`Eth1/51-52`), а `Eth1/49-50` до Spine лишаться Up, він продовжить приймати пакети від Compute Leaf і тихо їх губити. `dci-tracking` жорстко звʼязує фізичну справність DCI зі статусом Multi-Site.'
        },
        {
          term: 'Передумови конфігурації та правильне розміщення на портах',
          detail: 'Застосовуйте `evpn multisite dci-tracking` лише на L3 маршрутизованих інтерфейсах, субінтерфейсах або L3 port-channel у бік ISN. Ніколи не ставте `dci-tracking` на аплінках Spine, vPC peer-link чи Loopback.'
        },
        {
          term: 'Control Plane та Data Plane при відмові (всі DCI Down)',
          detail: 'Втрата **одного** лінка DCI (`Eth1/51` down, `Eth1/52` up) залишає `dci-tracking` у стані `Up` — локальний ECMP перехешовує потоки на `Eth1/52`. Лише падіння **всіх** лінків `dci-tracking` вимикає стан Multi-Site, ізолює `Loopback100` (VIP) і відкликає віддалені маршрути від локальних Spine/Leaf.'
        },
        {
          term: 'Відновлення та механіка Delay-Restore',
          detail: 'Коли лінк DCI повертається в `Up`, `ALPHA-BGW-01` **не** притягує трафік миттєво. Таймер `delay-restore` (типово 300 с у NX-OS, або налаштований, наприклад, `delay-restore time 180`) утримує активацію VIP/Multi-Site, доки eBGP EVPN і андерлей не зійдуться.'
        }
      ],
      architectureDetails: [
        {
          title: 'Автомат станів dci-tracking: часткова проти повної втрати DCI',
          detail: 'Переходи станів на ALPHA-BGW-01:\n```\n  [Eth1/51 Up, Eth1/52 Up]  --> DCI-Tracking: UP   | VIP Lo100 Active | Re-origination Active\n  [Eth1/51 Down, Eth1/52 Up] --> DCI-Tracking: UP   | VIP Lo100 Active | Rehash to Eth1/52\n  [Eth1/51 Down, Eth1/52 Down]-> DCI-Tracking: DOWN | Multi-Site Inactive | Withdraw from Fabric\n  [Eth1/51 Recovers]         --> Delay-Restore Hold (e.g., 180s-300s) -> Multi-Site UP after BGP sync\n```'
        },
        {
          title: 'Перевірка, обмеження та сліпа зона непрямої відмови DCI',
          detail: 'Перевіряйте через `show nve multisite dci-links` та `show nve interface nve1 detail`. Важливе обмеження: `dci-tracking` керується **фізичним станом лінка** (L1/LACP). Якщо `Eth1/51` і `Eth1/52` лишаються фізично `Up` (наприклад, через проміжний L2/оптичний комутатор чи ISN PE із мертвим WAN-портом), `dci-tracking` залишається `Up`, і виявлення покладається на таймери BFD/BGP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вводьте Anycast BGW у продакшн без жодного інтерфейсу `dci-tracking` і не позначайте локальні порти керування чи OOB як `dci-tracking`. Відсутність відстеження лишає NVE Multi-Site хибно активним при обриві оптики DCI, а зайвий порт у списку блокує виявлення повної ізоляції.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Якщо `dci-tracking` помилково призначено на нецільовий порт або це викликає неочікуване відкликання VIP під час робіт, зніміть команду лише з хибного порту, зберігши справжні аплінки DCI, або відкотіть `checkpoint pre-tracking-edit`. Підтвердьте через `show nve multisite dci-links`.'
        }
      ],
      cliTitles: [
        'Налаштування DCI-Tracking на L3-аплінку DCI та Port-Channel (Simulated evidence)',
        'Перевірка стану DCI-Tracking і лічильників відкликання Multi-Site (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite dci-links` показує кожен аплінк до ISN у стані `Up`, а `show nve interface nve1 detail` підтверджує `Multi-Site State: Up`; втрата всіх зазначених лінків DCI переводить Multi-Site у `Down` і запускає `delay-restore` при відновленні.',
      comparisonTable: {
        title: 'Сценарії втрати лінків DCI під evpn multisite dci-tracking',
        headers: ['Умова відмови', 'Стан dci-links', 'Lo100 VIP і ре-оригінація', 'Вплив на трафік DC-ALPHA'],
        rows: [
          ['1 із 2 лінків DCI впав (Eth1/51 down)', 'Up (Eth1/52 лишається Up)', 'Активні', 'Локальний ECMP перехешовує на Eth1/52; без перемикання BGW'],
          ['Усі лінки DCI впали (Eth1/51 і Po52 down)', 'Усі Down', 'Multi-Site Down / Відкликано', 'Leaf фабрики вилучають маршрути ALPHA-BGW-01 -> перехід на ALPHA-BGW-02'],
          ['Фізичні лінки DCI Up, але збій далі в ISN', 'Up (не бачить віддалений хоп)', 'Активні до спливання BFD/BGP Hold', 'Тимчасовий blackhole до відкликання маршрутів BGP'],
          ['Лінк DCI відновлюється після повної втрати', 'Up (активний Delay-restore)', 'Утримуються Down до завершення таймера', 'Нульове передчасне притягнення трафіку до синхронізації BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Вимкнення Ethernet1/51 і Ethernet1/52 не знімає віддалені маршрути EVPN ALPHA-BGW-01 із локальних Leaf',
          causes: [
            '`evpn multisite dci-tracking` не налаштовано під `Ethernet1/51` і `Ethernet1/52` або задано не на всіх DCI-портах.',
            'Інший сторонній або невикористовуваний інтерфейс помилково має `dci-tracking` і лишається `Up`.'
          ],
          resolution: [
            'Виконайте `show nve multisite dci-links`, щоб перевірити точний перелік відстежуваних інтерфейсів.',
            'Додайте `evpn multisite dci-tracking` на всі реальні аплінки DCI та приберіть зі сторонніх портів.'
          ]
        },
        {
          symptom: 'Після відновлення лінка DCI на ALPHA-BGW-01 міжмайданчиковий трафік лишається на ALPHA-BGW-02 протягом 5 хвилин',
          causes: [
            'Спрацьовує штатний захист `delay-restore` (типовий таймер 300 с під `evpn multisite border-gateway 100`), що утримує Multi-Site до стабілізації BGP/IGP.',
            'Перевірте `show nve interface nve1 detail` на наявність активного відліку delay-restore.'
          ],
          resolution: [
            'Дозвольте таймеру `delay-restore` завершитися природно, перевіривши статус `Established` у `show bgp l2vpn evpn summary`.',
            'Якщо SLA вимагає швидшого повернення після підтвердженої збіжності BGP, обережно зменште `delay-restore time <seconds>` (наприклад, 120–180 с).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Провокування та хронометраж відкликання dci-tracking і Delay-Restore',
        objectives: [
          'Спостерігати поведінку `show nve multisite dci-links` при частковому та повному вимкненні DCI',
          'Перевірити відкликання маршрутів у бік локальних Spine і зворотний відлік `delay-restore`'
        ],
        steps: [
          'Перевірте базові `show nve multisite dci-links` і `show bgp l2vpn evpn` на Compute Leaf DC-ALPHA (два шляхи BGW).',
          'Вимкніть один лінк DCI (`Eth1/51`) на `ALPHA-BGW-01` і підтвердьте, що `dci-tracking` лишається `Up`.',
          'Вимкніть другий лінк (`Eth1/52`), зафіксуйте `Multi-Site State: Down` і перехід на `ALPHA-BGW-02`, далі виконайте `no shut` і спостерігайте `delay-restore`.'
        ]
      },
      interviewQA: [
        {
          q: 'Яке призначення `evpn multisite dci-tracking` і коли саме вона деактивує Multi-Site VIP?',
          a: 'B1-B2: Вона стежить за аплінками DCI, щоб у разі втрати всіх шляхів DCI BGW перестав приймати міжмайданчиковий трафік від локальних Leaf. Деталі Senior: `dci-tracking` утримує `Multi-Site State: Up`, доки бодай один відстежуваний інтерфейс DCI є `Up`. Лише коли падають **усі** інтерфейси `dci-tracking`, BGW вимикає стан NVE Multi-Site і відкликає віддалені маршрути з фабрики. Уточнення: Що буде при падінні 1 із 2 лінків DCI? Лише локальне оновлення ECMP; Multi-Site лишається `Up`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка команда перевіряє перелік інтерфейсів у DCI tracking і яка типова помилка там ховається?',
          a: 'B1-B2: `show nve multisite dci-links` показує кожен інтерфейс під DCI-tracking та його статус Up/Down. Деталі Senior: Інженери часто забувають додати `evpn multisite dci-tracking` на новий DCI port-channel або лишають тестовий/службовий порт у переліку. Навіть один зайвий інтерфейс `Up` у `show nve multisite dci-links` не дасть спрацювати вимкненню при повній ізоляції DCI. Уточнення: Чи можна ставити `dci-tracking` на Loopback? Ні, лише на фізичні або port-channel лінки DCI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `dci-tracking` не спрацьовує миттєво, якщо оптичне кільце оператора DCI рветься за два хопи всередині хмари провайдера?',
          a: 'B1-B2: Бо `dci-tracking` бачить лише локальний фізичний стан порту, а не наскрізну досяжність через мережу оператора. Деталі Senior: Коли BGW підключений до ISN PE або комутатора демаркації, віддалений обрив залишає локальний оптичний інтерфейс у стані `Up`. Тоді відновлення залежить від таймерів BFD та BGP EVPN Hold замість миттєвого link-tracking. Уточнення: Як прискорити виявлення непрямих збоїв DCI? Поєднати `dci-tracking` з агресивним BFD на underlay та eBGP-сесіях.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час тесту відновлення DCI чому NX-OS чекає на `delay-restore` навіть після того, як `show nve multisite dci-links` показує порти Up?',
          a: 'B1-B2: `delay-restore` дає IGP і BGP час синхронізувати маршрути перед тим, як BGW знову прийме VXLAN-трафік. Деталі Senior: Підняття фізичного лінка випереджає сусідство IGP, інсталяцію маршрутів і завантаження таблиць Type-2/Type-3/Type-5 через eBGP EVPN від `ISN-RS-01/02`. Без `delay-restore` (типово 300 с) `ALPHA-BGW-01` привабив би трафік із порожньою таблицею маршрутизації, створивши тимчасовий blackhole. Уточнення: Який ризик надто малого `delay-restore` (наприклад, 5 с)? Передчасне перехоплення трафіку до збіжності BGP.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Mechanika wewnętrzna evpn multisite dci-tracking, weryfikacja (show nve multisite dci-links) i wycofywanie tras',
      designBrief:
        'Przeanalizuj, jak `evpn multisite dci-tracking` monitoruje interfejsy DCI, zamyka Multi-Site VIP przy pełnej izolacji DCI i wycofuje trasy w fabryce, aby wyeliminować blackholing.',
      overview:
        'Gdy Border Gateway traci **wszystkie** swoje łącza DCI do ISN, nie może już przekazywać ruchu do zdalnych lokalizacji; jednak jeśli jego porty fabryczne są sprawne, lokalne Compute Leaf nadal kierowałyby tam ruch. Polecenie **`evpn multisite dci-tracking`** na każdym fizycznym lub zagregowanym łączu DCI nakazuje NX-OS ciągłe śledzenie stanu tych łączy. W chwili upadku **ostatniego** interfejsu `dci-tracking` BGW natychmiast zamyka stan NVE Multi-Site i wycofuje zdalne trasy z lokalnej fabryki, przełączając 100% ruchu wychodzącego DC-ALPHA na `ALPHA-BGW-02`.',
      keyConcepts: [
        {
          term: 'Cel: zapobieganie lokalnemu blackholingowi po utracie DCI',
          detail: 'Bez `dci-tracking`, jeśli `ALPHA-BGW-01` straci oba łącza DCI (`Eth1/51-52`), a `Eth1/49-50` do Spine pozostaną Up, przełącznik nadal przyciągałby pakiety z Compute Leaf i po cichu je gubił. `dci-tracking` sprzęga fizyczną sprawność DCI ze statusem Multi-Site.'
        },
        {
          term: 'Wymagania wstępne i poprawne przypisanie portów',
          detail: 'Stosuj `evpn multisite dci-tracking` wyłącznie na trasowanych interfejsach L3, subinterfejsach lub L3 port-channelach skierowanych do ISN. Nigdy nie dodawaj `dci-tracking` na łączach do Spine, vPC peer-link ani na interfejsach Loopback.'
        },
        {
          term: 'Control Plane i Data Plane przy awarii (wszystkie DCI Down)',
          detail: 'Utrata **jednego** łącza DCI (`Eth1/51` down, `Eth1/52` up) utrzymuje `dci-tracking` w stanie `Up` — lokalny ECMP przelicza hash na `Eth1/52`. Dopiero upadek **wszystkich** łączy `dci-tracking` wyłącza stan Multi-Site, izoluje `Loopback100` (VIP) i wycofuje zdalne trasy z lokalnych Spine/Leaf.'
        },
        {
          term: 'Odtwarzanie i mechanika Delay-Restore',
          detail: 'Po powrocie łącza DCI do `Up`, `ALPHA-BGW-01` **nie** przyciąga ruchu natychmiast. Timer `delay-restore` (domyślnie 300 s w NX-OS lub dostrojony, np. `delay-restore time 180`) wstrzymuje aktywację VIP/Multi-Site do czasu pełnej zbieżności eBGP EVPN i underlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Automat stanów dci-tracking: częściowa vs całkowita utrata DCI',
          detail: 'Przejścia stanów na ALPHA-BGW-01:\n```\n  [Eth1/51 Up, Eth1/52 Up]  --> DCI-Tracking: UP   | VIP Lo100 Active | Re-origination Active\n  [Eth1/51 Down, Eth1/52 Up] --> DCI-Tracking: UP   | VIP Lo100 Active | Rehash to Eth1/52\n  [Eth1/51 Down, Eth1/52 Down]-> DCI-Tracking: DOWN | Multi-Site Inactive | Withdraw from Fabric\n  [Eth1/51 Recovers]         --> Delay-Restore Hold (e.g., 180s-300s) -> Multi-Site UP after BGP sync\n```'
        },
        {
          title: 'Weryfikacja, ograniczenia i ślepa plamka pośredniej awarii DCI',
          detail: 'Weryfikuj poleceniami `show nve multisite dci-links` i `show nve interface nve1 detail`. Krytyczne ograniczenie: `dci-tracking` bazuje na **stanie fizycznym łącza** (L1/LACP). Jeśli `Eth1/51` i `Eth1/52` pozostają fizycznie `Up` (np. za przełącznikiem optycznym L2 lub ISN PE z uszkodzonym portem WAN), `dci-tracking` zostaje `Up` i polega na timerach BFD/BGP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wdrażaj Anycast BGW produkcyjnie bez żadnego interfejsu `dci-tracking` i nie przypisuj `dci-tracking` do portów zarządzania lub OOB. Brak śledzenia utrzymuje NVE Multi-Site fałszywie aktywnym podczas cięcia światłowodu DCI, a zbędny port na liście blokuje wykrycie pełnej izolacji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Jeśli `dci-tracking` dodano omyłkowo na nieodpowiedni port albo wywołuje nieoczekiwane wycofanie VIP podczas prac, usuń wpis wyłącznie z błędnego portu, zachowując realne łącza DCI, lub wycofaj przez `checkpoint pre-tracking-edit`. Potwierdź w `show nve multisite dci-links`.'
        }
      ],
      cliTitles: [
        'Konfiguracja DCI-Tracking na łączu L3 DCI i Port-Channel (Simulated evidence)',
        'Weryfikacja stanu DCI-Tracking i liczników wycofania Multi-Site (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite dci-links` wyświetla każdy uplink do ISN w stanie `Up`, a `show nve interface nve1 detail` potwierdza `Multi-Site State: Up`; utrata wszystkich wymienionych łączy DCI przełącza Multi-Site w `Down` i uruchamia `delay-restore` po powrocie.',
      comparisonTable: {
        title: 'Scenariusze utraty łączy DCI pod evpn multisite dci-tracking',
        headers: ['Warunek awarii', 'Stan dci-links', 'Lo100 VIP i re-oryginacja', 'Wpływ na ruch DC-ALPHA'],
        rows: [
          ['1 z 2 łączy DCI padło (Eth1/51 down)', 'Up (Eth1/52 zostaje Up)', 'Aktywne', 'Lokalny ECMP przelicza hash na Eth1/52; brak przełączenia BGW'],
          ['Wszystkie łącza DCI padły (Eth1/51 i Po52 down)', 'Wszystkie Down', 'Multi-Site Down / Wycofane', 'Leafy fabryki wycofują trasy ALPHA-BGW-01 -> przejście na ALPHA-BGW-02'],
          ['Łącza fizyczne DCI Up, usterka dalej w ISN', 'Up (nie widzi zdalnego skoku)', 'Aktywne do wygaśnięcia BFD/BGP Hold', 'Tymczasowy blackhole do momentu wycofania tras BGP'],
          ['Łącze DCI wstaje po całkowitej utracie', 'Up (aktywny Delay-restore)', 'Wstrzymane Down do końca timera', 'Brak przedwczesnego przyciągania ruchu przed synchronizacją BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zamknięcie Ethernet1/51 i Ethernet1/52 nie wycofuje zdalnych tras EVPN ALPHA-BGW-01 z lokalnych Leaf',
          causes: [
            'Brak `evpn multisite dci-tracking` pod `Ethernet1/51` i `Ethernet1/52` albo konfiguracja tylko na części portów DCI.',
            'Inny niepowiązany lub nieużywany port ma omyłkowo włączony `dci-tracking` i pozostaje `Up`.'
          ],
          resolution: [
            'Uruchom `show nve multisite dci-links`, aby skontrolować dokładną listę monitorowanych interfejsów.',
            'Dodaj `evpn multisite dci-tracking` na wszystkie rzeczywiste łącza DCI i usuń z przypadkowych portów.'
          ]
        },
        {
          symptom: 'Po odtworzeniu łącza DCI na ALPHA-BGW-01 ruch między lokalizacjami pozostaje wyłącznie na ALPHA-BGW-02 przez 5 minut',
          causes: [
            'Działa oczekiwana ochrona `delay-restore` (domyślny timer 300 s pod `evpn multisite border-gateway 100`), wstrzymująca Multi-Site do stabilizacji BGP/IGP.',
            'Sprawdź `show nve interface nve1 detail` pod kątem aktywnego odliczania delay-restore.'
          ],
          resolution: [
            'Pozwól timerowi `delay-restore` dobiec końca, potwierdzając stan `Established` w `show bgp l2vpn evpn summary`.',
            'Jeśli SLA wymaga szybszego powrotu po zweryfikowanej zbieżności BGP, ostrożnie dostrój `delay-restore time <seconds>` (np. 120–180 s).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wyzwolenie i pomiar czasu wycofania dci-tracking oraz Delay-Restore',
        objectives: [
          'Zaobserwować zachowanie `show nve multisite dci-links` przy częściowym i całkowitym wyłączeniu DCI',
          'Zweryfikować wycofanie tras do lokalnych Spine oraz odliczanie `delay-restore`'
        ],
        steps: [
          'Sprawdź bazowe `show nve multisite dci-links` i `show bgp l2vpn evpn` na Compute Leaf DC-ALPHA (dwie ścieżki BGW).',
          'Wyłącz jedno łącze DCI (`Eth1/51`) na `ALPHA-BGW-01` i potwierdź, że `dci-tracking` pozostaje `Up`.',
          'Wyłącz drugie łącze (`Eth1/52`), sprawdź `Multi-Site State: Down` i przejście na `ALPHA-BGW-02`, po czym wykonaj `no shut` i obserwuj `delay-restore`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki jest cel `evpn multisite dci-tracking` i kiedy dokładnie dezaktywuje ono Multi-Site VIP?',
          a: 'B1-B2: Monitoruje łącza DCI, aby w razie utraty wszystkich ścieżek DCI BGW przestał przyciągać ruch międzylokalizacyjny z lokalnych Leaf. Szczegóły Senior: `dci-tracking` utrzymuje `Multi-Site State: Up`, dopóki choć jeden śledzony interfejs DCI jest `Up`. Dopiero gdy padną **wszystkie** interfejsy `dci-tracking`, BGW zamyka stan NVE Multi-Site i wycofuje zdalne trasy z lokalnej fabryki. Pytanie uzupełniające: Co się dzieje po awarii 1 z 2 łączy DCI? Tylko lokalna aktualizacja ECMP; Multi-Site pozostaje `Up`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Które polecenie weryfikuje listę interfejsów objętych DCI tracking i jaki częsty błąd tam się ukrywa?',
          a: 'B1-B2: `show nve multisite dci-links` wypisuje każdy interfejs z DCI-tracking i jego status Up/Down. Szczegóły Senior: Inżynierowie często zapominają dodać `evpn multisite dci-tracking` na nowo utworzony DCI port-channel lub zostawiają port testowy/zarządzania na liście. Nawet jeden niezamierzony interfejs `Up` w `show nve multisite dci-links` uniemożliwia wyłączenie przy pełnej izolacji DCI. Pytanie uzupełniające: Czy można dać `dci-tracking` na Loopback? Nie, śledzenie należy tylko do fizycznych lub zagregowanych łączy DCI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `dci-tracking` nie zadziała natychmiast, jeśli pierścień optyczny operatora DCI przerwie się dwa skoki dalej w sieci dostawcy?',
          a: 'B1-B2: Ponieważ `dci-tracking` widzi jedynie lokalny stan portu Up/Down, a nie osiągalność przez sieć operatora. Szczegóły Senior: Gdy BGW łączy się z ISN PE lub przełącznikiem demarkacyjnym, awaria głębiej w rdzeniu pozostawia lokalny interfejs światłowodowy w stanie `Up`. Wykrycie zależy wtedy od timerów BFD oraz BGP EVPN Hold zamiast natychmiastowego link-tracking. Pytanie uzupełniające: Jak przyspieszyć wykrywanie pośrednich awarii DCI? Połączyć `dci-tracking` z agresywnym BFD na underlay i sesjach eBGP.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas testu odtwarzania DCI dlaczego NX-OS czeka na `delay-restore` nawet wtedy, gdy `show nve multisite dci-links` pokazuje porty jako Up?',
          a: 'B1-B2: `delay-restore` daje IGP i BGP czas na synchronizację tras przed ponownym przyjęciem ruchu VXLAN przez BGW. Szczegóły Senior: Podniesienie warstwy fizycznej wyprzedza nawiązanie sąsiedztwa IGP, instalację tras i pobranie pełnych tablic Type-2/Type-3/Type-5 przez eBGP EVPN z `ISN-RS-01/02`. Bez `delay-restore` (domyślnie 300 s) `ALPHA-BGW-01` przyciągnąłby pakiety przy pustej tablicy routingu, wywołując chwilowy blackhole. Pytanie uzupełniające: Jakie jest ryzyko zbyt niskiego `delay-restore` (np. 5 s)? Przedwczesne przejęcie ruchu przed zbieżnością BGP.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. ms5d2c-bgw-fabric-tracking
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-fabric-tracking',
    {
      title: 'Внутрішня механіка evpn multisite fabric-tracking, перевірка (show nve multisite fabric-links) та запобігання Split-Brain',
      designBrief:
        'Зрозумійте, як `evpn multisite fabric-tracking` захищає DC-ALPHA від притягування трафіку з DC-BETA на ізольований від фабрики BGW, запобігаючи split-brain і тихому blackholing.',
      overview:
        'Якщо `dci-tracking` захищає локальні Leaf від ізольованого від DCI вузла, то **`evpn multisite fabric-tracking`** вирішує зворотну проблему: захищає **віддалені** майданчики (`DC-BETA`) від BGW (`ALPHA-BGW-01`), у якого ще працюють DCI-лінки до `ISN-RS-01/02`, але зникли **всі** фабричні аплінки до `ALPHA-SPINE-01/02`. Без `fabric-tracking` вузол `ALPHA-BGW-01` і далі оголошував би Anycast VIP `10.100.100.1/32` в ISN, забираючи 50% потоків DC-BETA->DC-ALPHA й гублячи кожен пакет. `fabric-tracking` пригнічує Anycast VIP і зупиняє Multi-Site, щойно впадуть усі аплінки фабрики.',
      keyConcepts: [
        {
          term: 'Призначення: запобігання blackholing ззовні та Split-Brain',
          detail: 'Коли `ALPHA-BGW-01` втрачає всі лінки до `ALPHA-SPINE-01/02`, він стає островом, підключеним лише до ISN. `fabric-tracking` переводить Multi-Site NVE у Down і відкликає `10.100.100.1/32` (VIP) та ре-оригіновані маршрути EVPN від `ALPHA-BGW-01`, спрямовуючи `DC-BETA` виключно на `ALPHA-BGW-02`.'
        },
        {
          term: 'Передумови конфігурації та сфера застосування',
          detail: 'Налаштовуйте `evpn multisite fabric-tracking` на **всіх** маршрутизованих L3-інтерфейсах (або L3 port-channel), що зʼєднують BGW із локальними Spine (`ALPHA-SPINE-01/02`). Ніколи не ставте його на DCI-аплінки, порти керування чи vPC peer-link.'
        },
        {
          term: 'Механіка Control Plane та Data Plane',
          detail: 'Доки бодай один інтерфейс `fabric-tracking` у стані `Up`, `ALPHA-BGW-01` тримає Multi-Site `Up` і працює через уцілілі Spine. Щойно падає **останній** лінк `fabric-tracking`, NX-OS зупиняє Multi-Site NVE, вилучає `Lo100` (VIP) із маршрутизації DCI та відкликає оголошення EVPN у бік ISN.'
        },
        {
          term: 'Симетричний захист із dci-advertise-pip і Delay-Restore',
          detail: 'Якщо увімкнено `dci-advertise-pip`, зупинка `fabric-tracking` також припиняє ре-оригінацію через `Lo1` (`10.100.1.201`), тож `BETA-BGW-01/02` переходять на `10.100.1.202` (`ALPHA-BGW-02`). Після відновлення лінка до Spine `delay-restore` утримує Multi-Site до синхронізації IGP та iBGP EVPN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Сценарій ізоляції від фабрики та запобігання Split-Brain',
          detail: 'Потік відмови та ізоляції:\n```\n  [ALPHA-SPINE-01]   [ALPHA-SPINE-02]\n         X  (cut)         X  (cut)         <-- All fabric-tracking links DOWN on ALPHA-BGW-01\n      [ALPHA-BGW-01]    [ALPHA-BGW-02]\n         | (DCI Up)        | (DCI Up)\n         +-----[ISN-RS-01/02]-----+\n                    |\n             [BETA-BGW-01/02]\n  * With fabric-tracking: ALPHA-BGW-01 withdraws Lo100 VIP & EVPN routes -> 100% traffic uses ALPHA-BGW-02\n  * Without fabric-tracking: ISN ECMP sends 50% of DC-BETA flows to isolated ALPHA-BGW-01 -> 50% BLACKHOLE\n```'
        },
        {
          title: 'Перевірка, обмеження та часткова досяжність Spine',
          detail: 'Перевіряйте через `show nve multisite fabric-links`, `show nve interface nve1 detail` і `show ip route 10.100.100.1/32` на `ISN-RS-01`. Обмеження: як і `dci-tracking`, `fabric-tracking` спрацьовує лише при фізичному `Down` **усіх** відстежуваних аплінків фабрики. Якщо iBGP EVPN до Spine RR зникає при фізично `Up` порту `Eth1/49`, стан `fabric-tracking` лишається `Up` і відновлення залежить від відкликання BGP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Переконайтеся, що `Loopback100` (VIP) коректно відкликається політикою маршрутизації DCI при спрацьовуванні `fabric-tracking` (перевірте в лабораторії через `show ip bgp` на `ISN-RS-01`). Також ніколи не забувайте додавати `fabric-tracking` на новий аплінк Spine під час розширення.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-fabric-tracking` до редагування `evpn multisite fabric-tracking` на аплінках Spine. Якщо помилкова конфігурація передчасно скине стан Multi-Site, поверніть налаштування порту або запустіть `rollback running-config checkpoint pre-fabric-tracking` і перевірте `show nve multisite fabric-links`.'
        }
      ],
      cliTitles: [
        'Налаштування Fabric-Tracking на аплінках Spine у ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка лінків Fabric-Tracking, стану NVE Multi-Site та відкликання VIP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` показує обидва аплінки Spine (`Eth1/49`, `Eth1/50`) у стані `Up`; вимкнення обох лінків переводить Multi-Site на `ALPHA-BGW-01` у Down, прибирає притягнення VIP `Lo100` з ISN і переводить 100% трафіку на `ALPHA-BGW-02`.',
      comparisonTable: {
        title: 'Операційні ролі dci-tracking проти fabric-tracking',
        headers: ['Вимір', 'evpn multisite dci-tracking', 'evpn multisite fabric-tracking'],
        rows: [
          ['Відстежувані інтерфейси', 'Північні DCI-лінки до ISN', 'Південні фабричні лінки до локальних Spine'],
          ['Тригер спрацювання', 'УСІ лінки DCI-tracking у Down', 'УСІ лінки fabric-tracking у Down'],
          ['Попереджена проблема', 'Blackholing локальних Leaf через ізольований від DCI BGW', 'Blackholing віддалених сайтів через ізольований від фабрики BGW'],
          ['Команда перевірки', '`show nve multisite dci-links`', '`show nve multisite fabric-links`'],
          ['Ворота повернення', 'Таймер Multi-Site `delay-restore`', 'Таймер Multi-Site `delay-restore`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Розрив обох аплінків Spine на ALPHA-BGW-01 спричиняє 50% втрат пакетів із DC-BETA до DC-ALPHA',
          causes: [
            'Аплінки Spine (`Eth1/49-50`) не мають `evpn multisite fabric-tracking`, тому `ALPHA-BGW-01` продовжує оголошувати `Lo100` (`10.100.100.1/32`) на `ISN-RS-01/02`.',
            'ECMP в ISN і далі спрямовує половину VXLAN-потоків DC-BETA->DC-ALPHA на ізольований `ALPHA-BGW-01`.'
          ],
          resolution: [
            'Налаштуйте `evpn multisite fabric-tracking` на всіх аплінках до Spine (`Eth1/49`, `Eth1/50`) на обох `ALPHA-BGW-01` і `ALPHA-BGW-02`.',
            'Перевірте через `show nve multisite fabric-links`, що стан усіх Spine-портів відстежується коректно.'
          ]
        },
        {
          symptom: 'ALPHA-BGW-01 скидає стан Multi-Site під час робіт на Eth1/49, хоча Eth1/50 до ALPHA-SPINE-02 лишається Up',
          causes: [
            'Порт `Eth1/50` пропустили під час конфігурації `evpn multisite fabric-tracking`, тож NX-OS стежить лише за `Eth1/49`.',
            'Коли `Eth1/49` переходить у `Down`, NX-OS не бачить жодного активного порту `fabric-tracking` і запускає повне відкликання Multi-Site.'
          ],
          resolution: [
            'Виконайте `show nve multisite fabric-links` і негайно додайте `evpn multisite fabric-tracking` на `Eth1/50`.',
            'Дочекайтеся завершення `delay-restore` і підтвердьте `Up` для обох аплінків.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тест запобігання Split-Brain через Fabric-Tracking',
        objectives: [
          'Підтвердити, що `show nve multisite fabric-links` коректно стежить за всіма аплінками Spine',
          'Перевірити відкликання VIP `10.100.100.1/32` з `ISN-RS-01` при падінні всіх лінків фабрики'
        ],
        steps: [
          'Перевірте `show nve multisite fabric-links` на `ALPHA-BGW-01`, підтвердивши `Up` для `Eth1/49` та `Eth1/50`.',
          'Вимкніть лише `Eth1/49`; переконайтеся, що Multi-Site лишається `Up`, а трафік перемикається на `Eth1/50`.',
          'Вимкніть також `Eth1/50`; підтвердьте перехід Multi-Site у `Down`, вилучення шляху на `ISN-RS-01` та чистий потік через `ALPHA-BGW-02`.'
        ]
      },
      interviewQA: [
        {
          q: 'Від якого сценарію відмови захищає `evpn multisite fabric-tracking`?',
          a: 'B1-B2: Вона не дає BGW, який втратив усі зʼєднання зі своєю локальною фабрикою, продовжувати приймати трафік із віддалених дата-центрів. Деталі Senior: Якщо `ALPHA-BGW-01` втратить усі аплінки до `ALPHA-SPINE-01/02`, поки DCI працює, `fabric-tracking` вимикає Multi-Site NVE і відкликає `Lo100` (`10.100.100.1/32`) та EVPN-маршрути в бік ISN, переводячи 100% трафіку DC-BETA на `ALPHA-BGW-02`. Уточнення: Що буде без `fabric-tracking`? 50% трафіку з DC-BETA потрапить у чорну діру на ізольованому BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що станеться, якщо налаштувати `evpn multisite fabric-tracking` лише на ОДНОМУ з двох аплінків Spine на ALPHA-BGW-01?',
          a: 'B1-B2: Вимкнення цього єдиного відстежуваного аплінка змусить NX-OS вважати, що вся фабрика зникла, навіть коли другий аплінк працює. Деталі Senior: NX-OS оцінює звʼязність із фабрикою суворо за списком у `show nve multisite fabric-links`. Пропуск `Eth1/50` призводить до хибного відкликання Multi-Site під час робіт на `Eth1/49` та 300-секундного очікування `delay-restore`. Уточнення: Яка команда виявляє цю помилку за секунду? `show nve multisite fabric-links`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому кажуть, що `fabric-tracking` необхідна для запобігання split-brain у Multi-Site?',
          a: 'B1-B2: Без неї дві розʼєднані частини майданчика — одна видима лише через DCI, інша всередині — викликають розрив маршрутизації й тихі втрати пакетів. Деталі Senior: Осиротілий BGW зі справним DCI виглядає здоровим для `ISN-RS-01/02`, продовжує претендувати на маршрути `site-id 100` та вибори DF і розколює доступність майданчика. `fabric-tracking` гарантує детерміноване відкликання ізольованого вузла. Уточнення: Чи виявляє `fabric-tracking` втрату лінка між Spine і Compute Leaf? Ні, лише локальні лінки BGW-Spine.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо `ALPHA-BGW-01` втратив обидва лінки до Spine і через 10 секунд `Eth1/49` піднявся, чому трафік НЕ має повертатися миттєво?',
          a: 'B1-B2: Локальному OSPF/IS-IS та сесіям iBGP EVPN зі Spine потрібен час для перебудови, перш ніж `ALPHA-BGW-01` зможе пересилати пакети. Деталі Senior: Фізичне підняття порту передує сусідству IGP, маршрутам до VTEP і завантаженню таблиць MAC/IP через iBGP EVPN. Без `delay-restore` відновлений `ALPHA-BGW-01` оголосив би `Lo100` в ISN із порожнім RIB, створивши втрату пакетів. Уточнення: Як перевірити активність `delay-restore`? Через `show nve interface nve1 detail`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Mechanika wewnętrzna evpn multisite fabric-tracking, weryfikacja (show nve multisite fabric-links) i ochrona przed Split-Brain',
      designBrief:
        'Zrozum, jak `evpn multisite fabric-tracking` chroni DC-ALPHA przed przyciąganiem ruchu z DC-BETA na odizolowany od fabryki BGW, zapobiegając split-brain i cichemu blackholingowi.',
      overview:
        'Podczas gdy `dci-tracking` chroni lokalne Leaf przed BGW odciętym od DCI, **`evpn multisite fabric-tracking`** rozwiązuje problem odwrotny: chroni **zdalne** ośrodki (`DC-BETA`) przed BGW (`ALPHA-BGW-01`), który ma sprawne łącza DCI do `ISN-RS-01/02`, lecz utracił **wszystkie** łącza fabryczne do `ALPHA-SPINE-01/02`. Bez `fabric-tracking` `ALPHA-BGW-01` nadal rozgłaszałby Anycast VIP `10.100.100.1/32` w ISN, przejmując 50% ruchu DC-BETA->DC-ALPHA i gubiąc każdy pakiet. `fabric-tracking` wygasza Anycast VIP i zamyka Multi-Site natychmiast po upadku wszystkich łączy fabryki.',
      keyConcepts: [
        {
          term: 'Cel: zapobieganie blackholingowi z zewnątrz i Split-Brain',
          detail: 'Gdy `ALPHA-BGW-01` traci wszystkie łącza do `ALPHA-SPINE-01/02`, staje się wyspą podpiętą tylko do ISN. `fabric-tracking` przełącza Multi-Site NVE w Down i wycofuje `10.100.100.1/32` (VIP) oraz re-oryginowane trasy EVPN z `ALPHA-BGW-01`, kierując `DC-BETA` wyłącznie przez `ALPHA-BGW-02`.'
        },
        {
          term: 'Wymagania wstępne konfiguracji i zakres stosowania',
          detail: 'Konfiguruj `evpn multisite fabric-tracking` na **wszystkich** trasowanych interfejsach L3 (lub L3 port-channelach) łączących BGW z lokalnymi Spine (`ALPHA-SPINE-01/02`). Nigdy nie dodawaj go na łącza DCI, porty zarządzania ani vPC peer-link.'
        },
        {
          term: 'Mechanika Control Plane i Data Plane',
          detail: 'Dopóki przynajmniej jeden interfejs `fabric-tracking` jest `Up`, `ALPHA-BGW-01` utrzymuje Multi-Site `Up` i korzysta z działających Spine. Gdy padnie **ostatnie** łącze `fabric-tracking`, NX-OS zawiesza Multi-Site NVE, usuwa `Lo100` (VIP) z routingu DCI i wycofuje rozgłoszenia EVPN w stronę ISN.'
        },
        {
          term: 'Symetryczna ochrona z dci-advertise-pip i Delay-Restore',
          detail: 'Przy włączonym `dci-advertise-pip` wyłączenie `fabric-tracking` zatrzymuje również re-oryginację przez `Lo1` (`10.100.1.201`), więc `BETA-BGW-01/02` przechodzą na `10.100.1.202` (`ALPHA-BGW-02`). Po powrocie łącza Spine `delay-restore` wstrzymuje Multi-Site do synchronizacji IGP i iBGP EVPN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Scenariusz izolacji fabryki i ochrony przed Split-Brain',
          detail: 'Przepływ awarii i izolacji:\n```\n  [ALPHA-SPINE-01]   [ALPHA-SPINE-02]\n         X  (cut)         X  (cut)         <-- All fabric-tracking links DOWN on ALPHA-BGW-01\n      [ALPHA-BGW-01]    [ALPHA-BGW-02]\n         | (DCI Up)        | (DCI Up)\n         +-----[ISN-RS-01/02]-----+\n                    |\n             [BETA-BGW-01/02]\n  * With fabric-tracking: ALPHA-BGW-01 withdraws Lo100 VIP & EVPN routes -> 100% traffic uses ALPHA-BGW-02\n  * Without fabric-tracking: ISN ECMP sends 50% of DC-BETA flows to isolated ALPHA-BGW-01 -> 50% BLACKHOLE\n```'
        },
        {
          title: 'Weryfikacja, ograniczenia i częściowa osiągalność Spine',
          detail: 'Weryfikuj przez `show nve multisite fabric-links`, `show nve interface nve1 detail` i `show ip route 10.100.100.1/32` na `ISN-RS-01`. Ograniczenie: podobnie jak `dci-tracking`, `fabric-tracking` reaguje dopiero na fizyczne `Down` **wszystkich** śledzonych łączy fabryki. Jeśli iBGP EVPN do Spine RR padnie przy fizycznie `Up` porcie `Eth1/49`, `fabric-tracking` zostaje `Up` i polega na wycofaniu BGP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Potwierdź, że `Loopback100` (VIP) jest poprawnie wycofywany przez politykę routingu DCI po zadziałaniu `fabric-tracking` (sprawdź w laboratorium w `show ip bgp` na `ISN-RS-01`). Nigdy też nie pomijaj `fabric-tracking` przy dodawaniu nowego łącza do Spine.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Utwórz `checkpoint pre-fabric-tracking` przed edycją `evpn multisite fabric-tracking` na łączach do Spine. Jeśli błędna konfiguracja przedwcześnie zrzuci Multi-Site, cofnij zmianę na interfejsie lub uruchom `rollback running-config checkpoint pre-fabric-tracking` i sprawdź `show nve multisite fabric-links`.'
        }
      ],
      cliTitles: [
        'Konfiguracja Fabric-Tracking na łączach Spine w ALPHA-BGW-01 (Simulated evidence)',
        'Weryfikacja łączy Fabric-Tracking, stanu NVE Multi-Site i wycofania VIP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` wyświetla oba łącza Spine (`Eth1/49`, `Eth1/50`) jako `Up`; wyłączenie obu łączy zamyka Multi-Site na `ALPHA-BGW-01`, usuwa przyciąganie VIP `Lo100` z ISN i kieruje 100% ruchu na `ALPHA-BGW-02`.',
      comparisonTable: {
        title: 'Role operacyjne dci-tracking vs fabric-tracking',
        headers: ['Wymiar', 'evpn multisite dci-tracking', 'evpn multisite fabric-tracking'],
        rows: [
          ['Monitorowane interfejsy', 'Północne łącza DCI do ISN', 'Południowe łącza fabryczne do lokalnych Spine'],
          ['Wyzwalacz awarii', 'WSZYSTKIE łącza DCI-tracking Down', 'WSZYSTKIE łącza fabric-tracking Down'],
          ['Rozwiązywany problem', 'Blackholing lokalnych Leaf przez BGW bez DCI', 'Blackholing zdalnych ośrodków przez BGW bez fabryki'],
          ['Polecenie weryfikacji', '`show nve multisite dci-links`', '`show nve multisite fabric-links`'],
          ['Bramka odtworzenia', 'Timer Multi-Site `delay-restore`', 'Timer Multi-Site `delay-restore`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przecięcie obu łączy Spine na ALPHA-BGW-01 powoduje 50% strat pakietów z DC-BETA do DC-ALPHA',
          causes: [
            'Łącza do Spine (`Eth1/49-50`) nie mają `evpn multisite fabric-tracking`, więc `ALPHA-BGW-01` nadal rozgłasza `Lo100` (`10.100.100.1/32`) do `ISN-RS-01/02`.',
            'ECMP w ISN wciąż kieruje połowę strumieni VXLAN DC-BETA->DC-ALPHA na odizolowany `ALPHA-BGW-01`.'
          ],
          resolution: [
            'Skonfiguruj `evpn multisite fabric-tracking` na wszystkich łączach do Spine (`Eth1/49`, `Eth1/50`) na `ALPHA-BGW-01` i `ALPHA-BGW-02`.',
            'Zweryfikuj przez `show nve multisite fabric-links`, że wszystkie porty Spine są poprawnie śledzone.'
          ]
        },
        {
          symptom: 'ALPHA-BGW-01 zrzuca stan Multi-Site podczas prac na Eth1/49, mimo że Eth1/50 do ALPHA-SPINE-02 działa',
          causes: [
            'Port `Eth1/50` pominięto przy konfiguracji `evpn multisite fabric-tracking`, więc NX-OS śledzi wyłącznie `Eth1/49`.',
            'Gdy `Eth1/49` przechodzi w `Down`, NX-OS widzi zero aktywnych portów `fabric-tracking` i uruchamia pełne wycofanie Multi-Site.'
          ],
          resolution: [
            'Uruchom `show nve multisite fabric-links` i natychmiast dodaj `evpn multisite fabric-tracking` na `Eth1/50`.',
            'Odczekaj na koniec `delay-restore` i potwierdź `Up` dla obu łączy.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Test ochrony przed Split-Brain przez Fabric-Tracking',
        objectives: [
          'Potwierdzić, że `show nve multisite fabric-links` dokładnie śledzi wszystkie łącza do Spine',
          'Zweryfikować wycofanie VIP `10.100.100.1/32` z `ISN-RS-01` po utracie wszystkich łączy fabryki'
        ],
        steps: [
          'Sprawdź `show nve multisite fabric-links` na `ALPHA-BGW-01`, potwierdzając `Up` na `Eth1/49` i `Eth1/50`.',
          'Wyłącz tylko `Eth1/49`; potwierdź, że Multi-Site pozostaje `Up`, a ruch przechodzi na `Eth1/50`.',
          'Wyłącz także `Eth1/50`; potwierdź przejście Multi-Site w `Down`, usunięcie ścieżki na `ISN-RS-01` oraz czysty ruch przez `ALPHA-BGW-02`.'
        ]
      },
      interviewQA: [
        {
          q: 'Przed jakim scenariuszem awarii chroni `evpn multisite fabric-tracking`?',
          a: 'B1-B2: Zapobiega przyciąganiu ruchu ze zdalnych centrów danych przez BGW, który stracił wszystkie połączenia ze swoją lokalną fabryką. Szczegóły Senior: Jeśli `ALPHA-BGW-01` utraci wszystkie łącza do `ALPHA-SPINE-01/02` przy działającym DCI, `fabric-tracking` zamyka Multi-Site NVE i wycofuje `Lo100` (`10.100.100.1/32`) oraz trasy EVPN w ISN, kierując 100% ruchu DC-BETA przez `ALPHA-BGW-02`. Pytanie uzupełniające: Co się stanie bez `fabric-tracking`? 50% ruchu z DC-BETA wpadnie w czarną dziurę na odizolowanym BGW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co się stanie, jeśli skonfigurujesz `evpn multisite fabric-tracking` tylko na JEDNYM z dwóch łączy do Spine na ALPHA-BGW-01?',
          a: 'B1-B2: Wyłączenie tego jedynego śledzonego łącza sprawi, że NX-OS uzna całą fabrykę za odłączoną, mimo sprawnego drugiego łącza. Szczegóły Senior: NX-OS ocenia łączność z fabryką ściśle według listy w `show nve multisite fabric-links`. Pominięcie `Eth1/50` powoduje fałszywe wycofanie Multi-Site podczas prac na `Eth1/49` i 300-sekundowe oczekiwanie na `delay-restore`. Pytanie uzupełniające: Jakie polecenie wykrywa ten błąd w sekundę? `show nve multisite fabric-links`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego mówi się, że `fabric-tracking` jest niezbędne do zapobiegania split-brain w Multi-Site?',
          a: 'B1-B2: Bez niego dwie rozdzielone części ośrodka — jedna widoczna przez DCI, druga wewnątrz — powodują rozłam routingu i ciche straty pakietów. Szczegóły Senior: Osierocony BGW ze sprawnym DCI wygląda zdrowo dla `ISN-RS-01/02`, nadal zgłasza własność tras `site-id 100` i wyborów DF, dzieląc osiągalność lokalizacji. `fabric-tracking` wymusza deterministyczne wycofanie odizolowanego węzła. Pytanie uzupełniające: Czy `fabric-tracking` wykrywa awarię łącza między Spine a Compute Leaf? Nie, tylko lokalne łącza BGW-Spine.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli `ALPHA-BGW-01` stracił oba łącza do Spine i po 10 sekundach `Eth1/49` wraca, dlaczego ruch NIE powinien wracać natychmiast?',
          a: 'B1-B2: Lokalny OSPF/IS-IS oraz sesje iBGP EVPN ze Spine potrzebują czasu na odbudowę, zanim `ALPHA-BGW-01` przekaże pakiety. Szczegóły Senior: Podniesienie portu fizycznego wyprzedza sąsiedztwo IGP, trasy do VTEP oraz pobranie tablic MAC/IP przez iBGP EVPN. Bez `delay-restore` wracający `ALPHA-BGW-01` rozgłosiłby `Lo100` w ISN z pustym RIB, tworząc chwilowy blackhole. Pytanie uzupełniające: Jak sprawdzić aktywność `delay-restore`? Poleceniem `show nve interface nve1 detail`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. ms5d2c-bgw-reorigination-nexthop
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-reorigination-nexthop',
    {
      title: 'Ре-оригінація маршрутів EVPN, Designated Forwarder для Multi-Site BUM та обробка Next-Hop між майданчиками',
      designBrief:
        'Простежте ре-оригінацію EVPN Route-Type 2, 3 і 5 на BGW, механіку Dual-RD, збереження Route-Target, перезапис Next-Hop та вибори Multi-Site Designated Forwarder (DF) для реплікації BUM.',
      overview:
        'Multi-Site Border Gateway — це не пасивний BGP Route Reflector, а вузол, що **термінує та ре-оригінує** маршрути EVPN на межі майданчика. Коли Compute Leaf у `DC-ALPHA` породжує EVPN Type-2 для ВМ `10.10.100.51` із Next-Hop = локальний Leaf VTEP, вузли `ALPHA-BGW-01` та `ALPHA-BGW-02` імпортують маршрут, виділяють Multi-Site RD (Dual-RD), **перезаписують BGP Next-Hop** на Anycast VIP `10.100.100.1` (або PIP за `dci-advertise-pip`), замінюють Router-MAC на власний RMAC BGW і передають новий NLRI до `ISN-RS-01/02`. Одночасно BGW обирають **Designated Forwarder (DF)** на кожен L2VNI, щоб міжмайданчиковий BUM передавав лише **один** BGW на сайт.',
      keyConcepts: [
        {
          term: 'Ре-оригінація маршрутів та перезапис Next-Hop / Router-MAC',
          detail: 'VTEP у `DC-BETA` не потребують маршрутів андерлею до Compute Leaf у `DC-ALPHA`. `ALPHA-BGW-01` ставить Next-Hop `10.100.100.1` (VIP) і власний RMAC; `BETA-BGW-01` імпортує маршрут із DCI й ре-оригінує його всередину `DC-BETA` з Next-Hop `10.200.1.201` (PIP) і власним RMAC.'
        },
        {
          term: 'Підтримка Dual-RD та обробка Asymmetric VNI / Route-Target',
          detail: 'У NX-OS 10.4(x) **Dual-RD** ввімкнено автоматично для Multi-Site на підтримуваних платформах, щоб BGW мав локальний RD та Multi-Site RD і уникав приховування шляхів на `ISN-RS-01/02`. Route-Target мусять збігатися між майданчиками (або відображатися явно для різних ASN).'
        },
        {
          term: 'Вибори Multi-Site Designated Forwarder (DF) для BUM',
          detail: 'Для кожного розтягнутого L2VNI (`30100`, `30101`) BGW у `site-id 100` обирають одного **Multi-Site DF**. Лише обраний DF інкапсулює локальний BUM у DCI й приймає BUM із DCI в локальну фабрику, усуваючи петлі та дублікати.'
        },
        {
          term: 'Control Plane, відмови та умовні обмеження',
          detail: 'Якщо DF BGW (`ALPHA-BGW-01`) втрачає DCI або фабрику, `ALPHA-BGW-02` перебирає роль DF після оновлення стану Multi-Site. Важливе обмеження: при **різних** BGP ASN (`65100` у DC-ALPHA проти `65200` у DC-BETA) `route-target both auto` генерує різні RT (`65100:30100` проти `65200:30100`), тому міжмайданчикові маршрути не імпортуватимуться без явних спільних RT (наприклад, `65099:30100`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Наскрізний ланцюг ре-оригінації EVPN та перезапису Next-Hop',
          detail: 'Багатокроковий перезапис Next-Hop і інкапсуляції:\n```\n  [ALPHA-LEAF-01] ---(iBGP: NH=10.100.1.11, RMAC=Leaf1)---> [ALPHA-BGW-01/02]\n                                                                   | (Re-originate: NH=10.100.100.1, RMAC=BGW-A)\n                                                                   v\n                                                            [ISN-RS-01/02]\n                                                                   | (eBGP reflect: NH=10.100.100.1 unchanged)\n                                                                   v\n  [BETA-LEAF-01]  <--(iBGP: NH=10.200.1.201, RMAC=BGW-B)-- [BETA-BGW-01/02]\n  * Data Plane: Leaf-A -> BGW-A PIP -> BGW-B VIP -> BGW-B PIP -> Leaf-B\n```'
        },
        {
          title: 'Вибори DF, ARP Suppression та умовні межі',
          detail: 'Коли `arp-suppression` увімкнено на локальних Leaf, відомі MAC/IP відповідаються локально без перетину DCI; у DF BGW потрапляє лише початковий unknown-unicast/broadcast або непригнічений ARP. У NX-OS 10.4(x) навантаження DF по L2VNI розподіляється між `ALPHA-BGW-01` і `ALPHA-BGW-02`, однак точне хешування та поведінка `no rd dual` залежать від релізу й платформи.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розгортайте `route-target both auto` без перевірки збігу BGP ASN між `DC-ALPHA` (`65100`) і `DC-BETA` (`65200`). Автоматичні RT при різних ASN тихо відкидають усі міжмайданчикові маршрути. Також переконайтеся, що `ISN-RS-01/02` мають `next-hop-unchanged` для eBGP EVPN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'До зміни Route-Target чи параметрів Dual-RD зніміть `checkpoint pre-reorigination-policy` і спершу перевіряйте на тестовому VRF/L2VNI (`30199`). Відкочуйте непередбачені коливання маршрутів або дублікати BUM через `rollback running-config checkpoint pre-reorigination-policy`.'
        }
      ],
      cliTitles: [
        'Явні між-ASN Route-Targets і конфігурація Next-Hop-Unchanged на ISN-RS (Simulated evidence)',
        'Перевірка ре-оригінації маршрутів, Dual-RD та ролі Multi-Site DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni 30100` підтверджує, що ре-оригіновані маршрути DC-BETA мають Next-Hop `10.200.100.1` (збережений `ISN-RS-01` через `next-hop-unchanged`) і спільний `RT:65099:30100`, а `show nve vni 30100 detail` показує `Multi-Site DF: Yes` рівно на одному BGW DC-ALPHA.',
      comparisonTable: {
        title: 'Трансформація атрибутів при ре-оригінації BGW (DC-ALPHA -> ISN -> DC-BETA)',
        headers: ['Атрибут EVPN', 'ALPHA-LEAF -> ALPHA-BGW (iBGP)', 'ALPHA-BGW -> ISN-RS (eBGP)', 'BETA-BGW -> BETA-LEAF (iBGP)'],
        rows: [
          ['BGP Next-Hop', 'Локальний Leaf VTEP (`10.100.1.11`)', 'ALPHA VIP (`10.100.100.1`) або PIP', 'BETA BGW PIP (`10.200.1.201`)'],
          ['Router-MAC (Type-2/5)', 'ALPHA-LEAF-01 RMAC', 'ALPHA-BGW RMAC', 'BETA-BGW RMAC'],
          ['Route Distinguisher', 'Локальний Leaf RD', 'Dual-RD / BGW Multi-Site RD', 'BETA-BGW Local RD'],
          ['Шлях інкапсуляції VXLAN', 'Leaf-01 -> BGW-01/02 PIP', 'ALPHA VIP -> BETA VIP', 'BETA-BGW PIP -> Leaf-02'],
          ['Route-Target', 'Узгоджений RT (`65099:30100`)', 'Збережений (`retain route-target all` на RS)', 'Зіставлений та імпортований у VNI/VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ISN-RS-01 отримує маршрути EVPN Type-2/5 від ALPHA-BGW-01, але BETA-BGW-01 намагається інкапсулювати VXLAN на IP ISN-RS-01 (10.99.0.11)',
          causes: [
            'На `ISN-RS-01` бракує `next-hop-unchanged` під `address-family l2vpn evpn` для eBGP-сусідів, тож стандартний eBGP перезаписує Next-Hop на `10.99.0.11`.',
            '`ISN-RS-01` не має `interface nve1` і тихо відкидає весь VXLAN UDP/4789.'
          ],
          resolution: [
            'Додайте `next-hop-unchanged` під `address-family l2vpn evpn` для кожного BGW-сусіда на `ISN-RS-01` та `ISN-RS-02`.',
            'Виконайте `clear bgp l2vpn evpn * soft in` і переконайтеся, що Next-Hop повернувся до `10.100.100.1`.'
          ]
        },
        {
          symptom: 'BUM-трафік VLAN 100 (L2VNI 30100) не доходить із DC-ALPHA в DC-BETA або постійно дублюється',
          causes: [
            'Усі BGW у `DC-ALPHA` мають `Multi-Site DF: No` або обидва мають `Yes` (через різні значення `site-id`, наприклад `100` проти `101`).',
            'Відсутній `split-horizon per-site` при multicast-андерлеї DCI.'
          ],
          resolution: [
            'Перевірте однаковий `evpn multisite border-gateway 100` на обох `ALPHA-BGW-01` і `ALPHA-BGW-02`.',
            'Перегляньте `show nve vni 30100 detail` на обох BGW для підтвердження єдиного DF та наявності `split-horizon per-site`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження перезапису Next-Hop EVPN і виборів DF між майданчиками',
        objectives: [
          'Простежити точну трансформацію BGP Next-Hop і Router-MAC від `ALPHA-LEAF-01` до `BETA-LEAF-01`',
          'Перевірити єдиного власника Multi-Site DF на кожен L2VNI між `ALPHA-BGW-01/02`'
        ],
        steps: [
          'Перегляньте `show bgp l2vpn evpn` для хоста `10.10.100.51/32` у 4 точках: `ALPHA-LEAF-01`, `ALPHA-BGW-01`, `ISN-RS-01` та `BETA-BGW-01`.',
          'Підтвердьте, що `ISN-RS-01` зберігає Next-Hop `10.100.100.1` без заміни на `10.99.0.11`.',
          'Перевірте `show nve vni 30100 detail` та `30101 detail` на обох BGW DC-ALPHA, щоб переконатися в розподілі DF.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо Multi-Site Border Gateway перезаписує BGP Next-Hop і Router-MAC під час ре-оригінації маршрутів EVPN?',
          a: 'B1-B2: Щоб віддаленим ЦОД потрібно було знати лише VIP BGW, а не IP кожного обчислювального комутатора іншого ЦОД. Деталі Senior: Перезапис Next-Hop на `10.100.100.1` (VIP) і RMAC на MAC самого BGW повністю розвʼязує андерлеї `DC-ALPHA` та `DC-BETA`. `BETA-LEAF-01` інкапсулює трафік лише до `BETA-BGW`, який переінкапсулює до `ALPHA-BGW` VIP. Уточнення: Що зламається, якщо на `ISN-RS-01` забути `next-hop-unchanged`? `BETA-BGW` спробує слати VXLAN на IP Route Server (`10.99.0.11`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка роль Multi-Site Designated Forwarder (DF) у групі Anycast BGW?',
          a: 'B1-B2: Він обирає лише один BGW на майданчик для передачі й приймання broadcast/unknown-unicast через DCI без дублювання пакетів. Деталі Senior: Для кожного L2VNI (`30100`, `30101`) BGW з однаковим `site-id` обирають одного DF. Лише DF пересилає локальний BUM у DCI та імпортує BUM із DCI, тоді як non-DF BGW блокують міжмайданчиковий BUM цього L2VNI. Уточнення: Чи впливає вибір DF на відомий unicast? Ні, unicast балансується через ECMP по всіх справних BGW.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `route-target both auto` не працює в EVPN Multi-Site, коли DC-ALPHA використовує ASN 65100, а DC-BETA — ASN 65200?',
          a: 'B1-B2: Автоматичні Route-Target містять локальний ASN, тому майданчики з різними ASN генерують несумісні RT і відкидають маршрути. Деталі Senior: `route-target both auto` у NX-OS формує `ASN:VNI` (`65100:30100` в ALPHA проти `65200:30100` у BETA). `BETA-BGW-01` відкидає `65100:30100` на імпорті. Потрібні спільні явні RT (наприклад, `65099:30100`) на обох майданчиках або `rewrite-evpn-rt-asn` за узгодженою політикою. Уточнення: Чи рятує `retain route-target all` на `ISN-RS-01`? Ні, це стосується лише рефлексії на RS.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Dual-RD у NX-OS 10.4(x) запобігає приховуванню шляхів на Route Server та колізіям RD на Multi-Site BGW?',
          a: 'B1-B2: Dual-RD тримає окремі локальний і Multi-Site RD, щоб маршрути від двох BGW не перезаписували один одного на Route Server. Деталі Senior: BGW отримує локальний маршрут із RD Leaf і ре-оригінує його в DCI із Multi-Site RD. Якби `ALPHA-BGW-01` і `ALPHA-BGW-02` використовували однаковий RD, `ISN-RS-01` без Additional-Paths віддавав би лише один `bestpath`, ламаючи ECMP за `dci-advertise-pip`. Dual-RD/унікальний RD на BGW зберігає обидва шляхи. Уточнення: Який компроміс вимкнення `rd dual`? Менше памʼяті ціною ризику втрати різноманіття шляхів.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Re-oryginacja tras EVPN, Designated Forwarder dla Multi-Site BUM oraz obsługa Next-Hop między ośrodkami',
      designBrief:
        'Prześledź re-oryginację tras EVPN Type-2, 3 i 5 na BGW, mechanikę Dual-RD, zachowanie Route-Target, przepisywanie Next-Hop i wybór Multi-Site Designated Forwarder (DF) dla replikacji BUM.',
      overview:
        'Multi-Site Border Gateway nie jest pasywnym BGP Route Reflectorem — **zakańcza i re-oryginuje** trasy EVPN na granicy lokalizacji. Gdy Compute Leaf w `DC-ALPHA` generuje trasę EVPN Type-2 dla VM `10.10.100.51` z Next-Hop = lokalny Leaf VTEP, węzły `ALPHA-BGW-01` i `ALPHA-BGW-02` importują ją, przydzielają Multi-Site RD (Dual-RD), **przepisują BGP Next-Hop** na Anycast VIP `10.100.100.1` (lub PIP przy `dci-advertise-pip`), podmieniają Router-MAC na własny RMAC BGW i wysyłają nowy NLRI do `ISN-RS-01/02`. Równolegle BGW wybierają **Designated Forwardera (DF)** dla każdego L2VNI, aby tylko **jeden** BGW na lokalizację przesyłał ruch BUM przez DCI.',
      keyConcepts: [
        {
          term: 'Re-oryginacja tras oraz przepisanie Next-Hop / Router-MAC',
          detail: 'VTEP-y w `DC-BETA` nigdy nie potrzebują tras underlay do Compute Leaf w `DC-ALPHA`. `ALPHA-BGW-01` wpisuje Next-Hop `10.100.100.1` (VIP) i własny RMAC; `BETA-BGW-01` importuje trasę z DCI i re-oryginuje ją do `DC-BETA` z Next-Hop `10.200.1.201` (PIP) i własnym RMAC.'
        },
        {
          term: 'Wsparcie Dual-RD oraz obsługa Asymmetric VNI / Route-Target',
          detail: 'W NX-OS 10.4(x) **Dual-RD** jest włączane automatycznie dla Multi-Site na wspieranych platformach, aby BGW rozdzielał lokalny RD i Multi-Site RD bez ukrywania ścieżek na `ISN-RS-01/02`. Route-Targety muszą być zgodne między ośrodkami (lub mapowane jawnie przy różnych ASN).'
        },
        {
          term: 'Wybór Multi-Site Designated Forwarder (DF) dla ruchu BUM',
          detail: 'Dla każdego rozciągniętego L2VNI (`30100`, `30101`) BGW z `site-id 100` wybierają jednego **Multi-Site DF**. Wyłącznie wybrany DF enkapsuluje lokalny BUM do DCI i odbiera BUM z DCI do lokalnej fabryki, eliminując pętle i duplikaty.'
        },
        {
          term: 'Control Plane, awarie i ograniczenia warunkowe',
          detail: 'Gdy DF BGW (`ALPHA-BGW-01`) traci DCI lub fabrykę, `ALPHA-BGW-02` przejmuje rolę DF po aktualizacji stanu Multi-Site. Krytyczne ograniczenie: przy **różnych** BGP ASN (`65100` w DC-ALPHA vs `65200` w DC-BETA) `route-target both auto` tworzy rozbieżne RT (`65100:30100` vs `65200:30100`), więc wymiana tras wymaga jawnych wspólnych RT (np. `65099:30100`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Pełny łańcuch re-oryginacji EVPN i przepisania Next-Hop',
          detail: 'Wieloskokowa transformacja Next-Hop i enkapsulacji:\n```\n  [ALPHA-LEAF-01] ---(iBGP: NH=10.100.1.11, RMAC=Leaf1)---> [ALPHA-BGW-01/02]\n                                                                   | (Re-originate: NH=10.100.100.1, RMAC=BGW-A)\n                                                                   v\n                                                            [ISN-RS-01/02]\n                                                                   | (eBGP reflect: NH=10.100.100.1 unchanged)\n                                                                   v\n  [BETA-LEAF-01]  <--(iBGP: NH=10.200.1.201, RMAC=BGW-B)-- [BETA-BGW-01/02]\n  * Data Plane: Leaf-A -> BGW-A PIP -> BGW-B VIP -> BGW-B PIP -> Leaf-B\n```'
        },
        {
          title: 'Wybór DF, ARP Suppression i granice warunkowe',
          detail: 'Gdy na lokalnych Leaf działa `arp-suppression`, znane MAC/IP obsługiwane są lokalnie bez przekraczania DCI; do DF BGW trafia wyłącznie początkowy unknown-unicast/broadcast lub niezdławiony ARP. W NX-OS 10.4(x) rola DF per L2VNI równoważy się między `ALPHA-BGW-01` i `ALPHA-BGW-02`, lecz dokładny algorytm i skutki `no rd dual` zależą od wydania i platformy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wdrażaj `route-target both auto` bez sprawdzenia zgodności BGP ASN między `DC-ALPHA` (`65100`) a `DC-BETA` (`65200`). Automatyczne RT przy różnych ASN po cichu odrzucają wszystkie trasy międzylokalizacyjne. Potwierdź też obecność `next-hop-unchanged` na `ISN-RS-01/02` dla eBGP EVPN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed modyfikacją Route-Target lub ustawień Dual-RD utwórz `checkpoint pre-reorigination-policy` i przetestuj na testowym VRF/L2VNI (`30199`). Nieoczekiwane wahania tras lub duplikację BUM wycofasz przez `rollback running-config checkpoint pre-reorigination-policy`.'
        }
      ],
      cliTitles: [
        'Jawne między-ASN Route-Targets i konfiguracja Next-Hop-Unchanged na ISN-RS (Simulated evidence)',
        'Weryfikacja re-oryginacji tras, Dual-RD oraz własności Multi-Site DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni 30100` potwierdza, że re-oryginowane trasy z DC-BETA niosą Next-Hop `10.200.100.1` (zachowany przez `ISN-RS-01` dzięki `next-hop-unchanged`) i wspólne `RT:65099:30100`, a `show nve vni 30100 detail` pokazuje `Multi-Site DF: Yes` dokładnie na jednym BGW DC-ALPHA.',
      comparisonTable: {
        title: 'Transformacja atrybutów podczas re-oryginacji BGW (DC-ALPHA -> ISN -> DC-BETA)',
        headers: ['Atrybut EVPN', 'ALPHA-LEAF -> ALPHA-BGW (iBGP)', 'ALPHA-BGW -> ISN-RS (eBGP)', 'BETA-BGW -> BETA-LEAF (iBGP)'],
        rows: [
          ['BGP Next-Hop', 'Lokalny Leaf VTEP (`10.100.1.11`)', 'ALPHA VIP (`10.100.100.1`) lub PIP', 'BETA BGW PIP (`10.200.1.201`)'],
          ['Router-MAC (Type-2/5)', 'ALPHA-LEAF-01 RMAC', 'ALPHA-BGW RMAC', 'BETA-BGW RMAC'],
          ['Route Distinguisher', 'Lokalny Leaf RD', 'Dual-RD / BGW Multi-Site RD', 'BETA-BGW Local RD'],
          ['Ścieżka enkapsulacji VXLAN', 'Leaf-01 -> BGW-01/02 PIP', 'ALPHA VIP -> BETA VIP', 'BETA-BGW PIP -> Leaf-02'],
          ['Route-Target', 'Zgodny RT (`65099:30100`)', 'Zachowany (`retain route-target all` na RS)', 'Dopasowany i zaimportowany do VNI/VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ISN-RS-01 odbiera trasy EVPN Type-2/5 z ALPHA-BGW-01, ale BETA-BGW-01 próbuje enkapsulować VXLAN na IP ISN-RS-01 (10.99.0.11)',
          causes: [
            'Na `ISN-RS-01` brakuje `next-hop-unchanged` pod `address-family l2vpn evpn` dla sąsiadów eBGP, więc domyślny eBGP nadpisuje Next-Hop adresem `10.99.0.11`.',
            '`ISN-RS-01` nie ma `interface nve1` i po cichu odrzuca cały ruch VXLAN UDP/4789.'
          ],
          resolution: [
            'Dodaj `next-hop-unchanged` pod `address-family l2vpn evpn` dla każdego sąsiada BGW na `ISN-RS-01` oraz `ISN-RS-02`.',
            'Wykonaj `clear bgp l2vpn evpn * soft in` i potwierdź powrót Next-Hop na `10.100.100.1`.'
          ]
        },
        {
          symptom: 'Ruch BUM dla VLAN 100 (L2VNI 30100) nie dociera z DC-ALPHA do DC-BETA albo duplikuje się w pętli',
          causes: [
            'Wszystkie BGW w `DC-ALPHA` mają `Multi-Site DF: No` lub oba mają `Yes` (np. przez niezgodny `site-id` `100` vs `101`).',
            'Brak `split-horizon per-site` przy multicast underlay w DCI.'
          ],
          resolution: [
            'Sprawdź identyczną konfigurację `evpn multisite border-gateway 100` na `ALPHA-BGW-01` i `ALPHA-BGW-02`.',
            'Zweryfikuj `show nve vni 30100 detail` na obu BGW pod kątem pojedynczego DF oraz obecności `split-horizon per-site`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie przepisania Next-Hop EVPN i wyborów DF między lokalizacjami',
        objectives: [
          'Prześledzić dokładną transformację BGP Next-Hop i Router-MAC od `ALPHA-LEAF-01` do `BETA-LEAF-01`',
          'Zweryfikować jednego właściciela Multi-Site DF na L2VNI między `ALPHA-BGW-01/02`'
        ],
        steps: [
          'Sprawdź `show bgp l2vpn evpn` dla hosta `10.10.100.51/32` w 4 punktach: `ALPHA-LEAF-01`, `ALPHA-BGW-01`, `ISN-RS-01` oraz `BETA-BGW-01`.',
          'Potwierdź, że `ISN-RS-01` zachowuje Next-Hop `10.100.100.1` bez nadpisania na `10.99.0.11`.',
          'Sprawdź `show nve vni 30100 detail` i `30101 detail` na obu BGW DC-ALPHA, potwierdzając podział DF.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Multi-Site Border Gateway musi przepisać BGP Next-Hop i Router-MAC podczas re-oryginacji tras EVPN?',
          a: 'B1-B2: Aby zdalne centra danych musiały znać jedynie VIP bramy BGW zamiast adresów IP każdego przełącznika obliczeniowego w drugim ośrodku. Szczegóły Senior: Przepisanie Next-Hop na `10.100.100.1` (VIP) oraz RMAC na adres MAC BGW całkowicie odsprzęga sieci underlay `DC-ALPHA` i `DC-BETA`. `BETA-LEAF-01` enkapsuluje ruch tylko do `BETA-BGW`, który re-enkapsuluje do `ALPHA-BGW` VIP. Pytanie uzupełniające: Co się psuje, gdy na `ISN-RS-01` zabraknie `next-hop-unchanged`? `BETA-BGW` próbuje wysyłać VXLAN na IP Route Servera (`10.99.0.11`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest rola Multi-Site Designated Forwardera (DF) wśród Anycast BGW?',
          a: 'B1-B2: Wybiera tylko jeden BGW na ośrodek do wysyłania i odbierania ruchu broadcast/unknown-unicast przez DCI, by nie powielać pakietów. Szczegóły Senior: Dla każdego L2VNI (`30100`, `30101`) BGW o tym samym `site-id` wybierają jednego DF. Wyłącznie DF przesyła lokalny BUM przez DCI i przyjmuje BUM z DCI do fabryki, podczas gdy non-DF odrzucają ruch BUM między lokalizacjami dla tego L2VNI. Pytanie uzupełniające: Czy wybór DF wpływa na znany ruch unicast? Nie, unicast korzysta z ECMP na wszystkich sprawnych BGW.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `route-target both auto` nie działa w EVPN Multi-Site, gdy DC-ALPHA używa ASN 65100, a DC-BETA używa ASN 65200?',
          a: 'B1-B2: Automatyczne Route-Targety wbudowują lokalny ASN, więc ośrodki z różnymi ASN generują niezgodne RT i odrzucają nawzajem swoje trasy. Szczegóły Senior: `route-target both auto` w NX-OS wylicza `ASN:VNI` (`65100:30100` w ALPHA vs `65200:30100` w BETA). `BETA-BGW-01` odrzuca `65100:30100` na imporcie. Należy skonfigurować zgodne jawne RT (np. `65099:30100`) w obu ośrodkach lub zastosować `rewrite-evpn-rt-asn` zgodnie z polityką. Pytanie uzupełniające: Czy `retain route-target all` na `ISN-RS-01` naprawia niezgodne RT? Nie, zapobiega tylko odrzucaniu przez sam RS.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób Dual-RD w NX-OS 10.4(x) zapobiega ukrywaniu ścieżek na Route Serverze i kolizjom RD na Multi-Site BGW?',
          a: 'B1-B2: Dual-RD utrzymuje osobne lokalne i Multi-Site RD, dzięki czemu trasy z dwóch BGW nie nadpisują się nawzajem na Route Serverze. Szczegóły Senior: BGW odbiera lokalną trasę z RD Leaf i re-oryginuje ją w DCI z Multi-Site RD. Gdyby `ALPHA-BGW-01` i `ALPHA-BGW-02` używały identycznego RD, `ISN-RS-01` bez Additional-Paths wybrałby jeden `bestpath`, niszcząc ECMP przy `dci-advertise-pip`. Dual-RD/unikalne RD na BGW zachowują obie ścieżki. Pytanie uzupełniające: Jaki jest kompromis wyłączenia `rd dual`? Mniej pamięci kosztem utraty różnorodności ścieżek.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 8. ms5d2c-bgw-dci-link-failures
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-dci-link-failures',
    {
      title: 'Деградація одного лінка DCI проти повної втрати шляху DCI на Anycast BGW',
      designBrief:
        'Розмежуйте часткову деградацію/відмову одного аплінка DCI та повну ізоляцію від DCI на ALPHA-BGW-01, відстежуючи перехешування ECMP, BFD, відкликання dci-tracking і переключення DF.',
      overview:
        'Не всі відмови DCI поводяться однаково на Anycast BGW. **Втрата одного лінка DCI** (`Eth1/51` down, поки `Eth1/52` лишається `Up`) є суто локальною подією L3 ECMP: `dci-tracking` лишається `Up`, VIP `10.100.100.1/32` активний, а відкликання Multi-Site не відбувається. Натомість **повна втрата шляху DCI** (`Eth1/51` і `Eth1/52` обидва down) запускає `dci-tracking`, вимикає Multi-Site на `ALPHA-BGW-01` і переводить DF на `ALPHA-BGW-02`. Найнебезпечнішою є **сіра деградація** (помилки CRC, падіння оптичної потужності Rx або MTU-blackhole при стані лінка `Up`), бо її не бачать ні `dci-tracking`, ні ECMP.',
      keyConcepts: [
        {
          term: 'Втрата одного лінка DCI (лише локальний перерахунок ECMP)',
          detail: 'Коли `Eth1/51` падає на `ALPHA-BGW-01`, а `Eth1/52` працює, `show nve multisite dci-links` лишається `Up`. OSPF/BGP/BFD миттєво вилучають `Eth1/51` з апаратного ECMP без переривання EVPN-сесій `ALPHA-BGW-01`.'
        },
        {
          term: 'Повна втрата шляху DCI на ALPHA-BGW-01 (повний failover)',
          detail: 'Коли відмовляють обидва `Eth1/51` і `Eth1/52`, `dci-tracking` вимикає стан Multi-Site на `ALPHA-BGW-01`. Локальні Leaf знімають віддалені шляхи через `ALPHA-BGW-01` та переводять 100% unicast на `ALPHA-BGW-02`, який водночас бере роль DF для всіх L2VNI (`30100`, `30101`).'
        },
        {
          term: 'Тиха деградація DCI (CRC, оптичні втрати, односпрямовані збої)',
          detail: 'Несправний трансивер QSFP28 із помилками FCS/CRC або 10% втрат залишає порт `Eth1/51` фізично `Up`. Андерлей ECMP далі хешує 50% потоків `ALPHA-BGW-01` у пошкоджений лінк, а `dci-tracking` не реагує — ламаючи TCP-потоки.'
        },
        {
          term: 'Залежність від таймерів і платформи (BFD, Debounce, Hold)',
          detail: 'Точний час збіжності залежить від таймерів `debounce` NX-OS, інтервалів `bfd` на DCI-лінках, таймерів eBGP Hold до `ISN-RS-01/02` та `delay-restore` при відновленні. Не називайте універсальних мілісекундних чисел без привʼязки до конкретного профілю таймерів і платформи.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця впливу: одинична відмова проти повної втрати проти сірої деградації DCI',
          detail: 'Поведінка за класами збоїв:\n```\n  1) Single DCI Link Down (Eth1/51 X, Eth1/52 OK):  ECMP rehash on BGW-01 | Lo100 UP | DF unchanged\n  2) Total DCI Path Loss (Eth1/51 X, Eth1/52 X):   dci-tracking DOWN     | Lo100 withdrawn | DF -> BGW-02\n  3) Gray CRC / Microburst Loss (Eth1/51 dirty):   ECMP STILL hashes 50% | dci-tracking UP | TCP stalls!\n```'
        },
        {
          title: 'Послідовність відновлення, перевірка та обмеження',
          detail: 'Повернення після повної втрати DCI обмежується `delay-restore` (типово 300 с), поки `ALPHA-BGW-01` не відновить eBGP EVPN з `ISN-RS-01/02`. Для сірої деградації використовуйте `show interface ethernet1/51 counters errors`, DOM (`show interface transceiver details`), EEM/NDFC і BFD або вручну переведіть хворий лінк у `shutdown`, щоб ECMP безпечно його оминув.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перед адміністративним `shutdown` підозрілого DCI-лінка (`Eth1/51`) на `ALPHA-BGW-01` перевірте через `show nve multisite dci-links`, що принаймні один інший лінк DCI (`Eth1/52`) перебуває в `Up` зі справною маршрутизацією (`ping 10.99.0.11 source loopback0`). Вимкнення єдиного активного лінка викличе повне відкликання Multi-Site і штраф `delay-restore`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Ізолюючи деградований лінк DCI, застосуйте BGP `graceful-shutdown` або `shutdown` на `Eth1/51` після перевірки запасу ємності на резервному каналі. Після заміни оптики очистіть лічильники (`clear counters`), підніміть порт і спостерігайте DOM Rx/Tx та CRC 5 хвилин перед поверненням в ECMP; зміни політик відкочуйте через `checkpoint pre-dci-remediation`.'
        },
        { term: 'Передумова та ризик', title: 'Передумова та ризик', detail: 'Передумова та ризик: перевірте активність резервних шляхів `dci-tracking` і >=50% запасу пропускної здатності перед виведенням одного DCI-каналу; повторний обрив ізолює майданчик.' }
      ],
      cliTitles: [
        'Посилення DCI-андерлею через BFD та пороги моніторингу оптики/помилок (Simulated evidence)',
        'Діагностика сірої деградації DCI проти повного виходу DCI з ладу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet1/51 counters errors` виявляє зростання `FCS-Err` / `Rcv-Err` на деградованій оптиці, навіть коли `show nve multisite dci-links` показує `Up`; вимкнення `Eth1/51` зберігає `dci-tracking: Up` через `Eth1/52`, а `show bfd neighbors` підтверджує субсекундний захист.',
      comparisonTable: {
        title: 'Режими відмов DCI та механізми збіжності',
        headers: ['Тип відмови', 'Дія dci-tracking', 'Дія BFD / BGP', 'Перевибори DF', 'Помʼякшення'],
        rows: [
          ['Жорстке падіння 1 лінка DCI', 'Жодної (`dci-links` лишається `Up`)', 'Локальний ECMP і BFD знімають шлях', 'Немає (BGW активний)', 'Тримати >= 2 незалежні аплінки DCI на BGW'],
          ['Падіння всіх лінків DCI на 1 BGW', 'Переводить Multi-Site у `Down`', 'Відкликає VIP і EVPN-шляхи для Leaf', 'Переходить на живого `ALPHA-BGW-02`', 'Чекати `delay-restore` при поверненні'],
          ['Сірі помилки CRC / оптична деградація', 'Жодної (лінк фізично `Up`)', 'Може не спрацювати без порогів BFD', 'Немає (пакети губляться в дорозі)', 'Контролювати DOM/CRC; `shutdown` проблемного порту'],
          ['Невідповідність MTU на 1 лінку DCI', 'Жодної (лінк `Up`)', 'BGP лишається `Up`; великий VXLAN гине', 'Немає', 'Перевіряти `mtu 9216` наскрізно через ISN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Міжмайданчикова реплікація БД по TCP зависає на 50% потоків, тоді як `show nve multisite dci-links` і `show bgp l2vpn evpn summary` зелені',
          causes: [
            'На одному лінку DCI (`Eth1/51`) занижено MTU (наприклад, 1500 у провайдера) або несправна оптика викликає CRC на великих кадрах VXLAN.',
            'Дрібні keepalive BGP проходять, тому `dci-tracking` і BGP лишаються `Up`, а 50% потоків ECMP гублять jumbo VXLAN.'
          ],
          resolution: [
            'Запустіть `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` і перевірте `show interface Eth1/51 counters errors` + `transceiver details`.',
            'Вимкніть деградований порт (`shutdown`), щоб ECMP перевів усе на справний `Eth1/52` / `ALPHA-BGW-02` на час заміни оптики чи виправлення MTU.'
          ]
        },
        {
          symptom: 'Повна втрата DCI на ALPHA-BGW-01 викликає короткий blackhole BUM у VLAN 100 до переходу пересилання на ALPHA-BGW-02',
          causes: [
            'Перевибори Multi-Site DF для L2VNI `30100` залежать від виявлення в control plane (`dci-tracking` + синхронізація пірів).',
            'Неоптимальні таймери BGP/Hold або відсутність швидкого відкликання затримали передачу DF.'
          ],
          resolution: [
            'Перевірте наявність `evpn multisite dci-tracking` на всіх лінках DCI та `bfd` на сесіях underlay/ISN.',
            'Переконайтеся в `show nve vni 30100 detail`, що `ALPHA-BGW-02` коректно перейшов у `Multi-Site DF: Yes`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція сірої деградації лінка DCI проти жорсткої відмови',
        objectives: [
          'Перевірити jumbo-пінгами `df-bit` (`1600`+ байт) приховані дефекти MTU/CRC на шляхах DCI',
          'Порівняти вплив вимкнення одного та обох лінків на `dci-tracking` і роль DF'
        ],
        steps: [
          'Виконайте `show interface counters errors` та `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` на `ALPHA-BGW-01`.',
          'Зімітуйте втрату одного лінка DCI (`shutdown` на `Eth1/51`); підтвердьте, що `dci-links` лишається `Up` без перевиборів DF.',
          'Зімітуйте повну втрату DCI (`shutdown` і на `Eth1/52`); перевірте перехід DF на `ALPHA-BGW-02` для VNI `30100` і `30101`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому втрата одного з двох лінків DCI на `ALPHA-BGW-01` НЕ запускає відкликання Multi-Site через `dci-tracking`?',
          a: 'B1-B2: Бо другий лінк DCI усе ще справний, тож `ALPHA-BGW-01` далі досягає DC-BETA і просто оновлює локальну маршрутизацію. Деталі Senior: `evpn multisite dci-tracking` вимикає Multi-Site лише тоді, коли падають **усі** відстежувані інтерфейси DCI на BGW. Одинична втрата лише прибирає один next-hop з локального L3 ECMP, зберігаючи `Lo100` VIP і ролі DF. Уточнення: Що варто перевірити при падінні одного лінка? Достатність пропускної здатності вцілілого лінка DCI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому сіра деградація DCI (помилки CRC або ліміт 1500 байт MTU) небезпечніша за повний розрив оптики на Anycast BGW?',
          a: 'B1-B2: При повному розриві поганий шлях одразу вилучається, а при сірій деградації порт лишається Up і ECMP далі шле туди пакети. Деталі Senior: Малі keepalive BGP та Hello OSPF проходять через порт із 5% втрат або обмеженням MTU, утримуючи `dci-tracking` і BGP у стані `Up`. ECMP продовжує хешувати ~50% інкапсульованого VXLAN у проблемний лінк до ручного втручання. Уточнення: Яка CLI-перевірка миттєво викриває MTU-обмеження? `ping <remote-VIP> source loopback100 df-bit packet-size 1600`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли `ALPHA-BGW-01` одночасно втрачає всі лінки DCI, яка послідовність переводить і unicast, і BUM на `ALPHA-BGW-02`?',
          a: 'B1-B2: `dci-tracking` вимикає Multi-Site на `ALPHA-BGW-01`, локальні Leaf переводять unicast на `ALPHA-BGW-02`, а `ALPHA-BGW-02` стає DF для BUM. Деталі Senior: Повна втрата `dci-tracking` знімає стан Multi-Site NVE на `ALPHA-BGW-01`, відкликає віддалені маршрути EVPN із локальної фабрики та сповіщає `ISN-RS-01/02` і партнера про вихід із Multi-Site, після чого `ALPHA-BGW-02` приймає роль DF для всіх розтягнутих L2VNI. Уточнення: Який таймер стримує повернення трафіку після відновлення? `delay-restore`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи можна гарантувати єдиний фіксований час перемикання в мілісекундах для всіх впроваджень Anycast BGW на NX-OS 10.4(x) при непрямих збоях DCI?',
          a: 'B1-B2: Ні — точний час перемикання залежить від апаратної платформи, таймерів BFD/BGP та типу збою (прямий обрив чи непрямий). Деталі Senior: Прямий обрив порту спирається на фізичний `debounce`, локальний ECMP і `dci-tracking`, тоді як непрямий збій усередині ISN чекає на таймери BFD (`interval * multiplier`) та збіжність BGP EVPN. Називайте лише умовні межі відповідно до перевірених таймерів. Уточнення: Що найбільше прискорює виявлення непрямих збоїв? BFD на DCI underlay та eBGP.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Degradacja pojedynczego łącza DCI vs całkowita utrata ścieżki DCI na Anycast BGW',
      designBrief:
        'Rozróżnij degradację/awarię pojedynczego łącza DCI od pełnej izolacji DCI na ALPHA-BGW-01, śledząc przeliczanie ECMP, zbieżność BFD, wycofanie dci-tracking i przełączenie DF.',
      overview:
        'Nie wszystkie awarie DCI zachowują się jednakowo na Anycast BGW. **Utrata pojedynczego łącza DCI** (`Eth1/51` down przy sprawnym `Eth1/52`) to wyłącznie lokalne zdarzenie L3 ECMP: `dci-tracking` pozostaje `Up`, VIP `10.100.100.1/32` jest aktywny i nie dochodzi do wycofania Multi-Site. Natomiast **całkowita utrata ścieżki DCI** (`Eth1/51` i `Eth1/52` oba down) wyzwala `dci-tracking`, zamyka Multi-Site na `ALPHA-BGW-01` i przenosi DF na `ALPHA-BGW-02`. Najgroźniejsza jest **szara degradacja** (błędy CRC, spadek mocy Rx optyki lub blackhole MTU przy stanie portu `Up`), niewidoczna dla `dci-tracking` i ECMP.',
      keyConcepts: [
        {
          term: 'Utrata pojedynczego łącza DCI (tylko lokalny rehash ECMP)',
          detail: 'Gdy na `ALPHA-BGW-01` pada `Eth1/51`, a `Eth1/52` działa, `show nve multisite dci-links` pozostaje `Up`. OSPF/BGP/BFD natychmiast usuwają `Eth1/51` ze sprzętowego ECMP bez przerywania sesji EVPN `ALPHA-BGW-01`.'
        },
        {
          term: 'Całkowita utrata ścieżki DCI na ALPHA-BGW-01 (pełny failover)',
          detail: 'Gdy oba łącza `Eth1/51` i `Eth1/52` padają, `dci-tracking` wyłącza stan Multi-Site na `ALPHA-BGW-01`. Lokalne Leafy wycofują zdalne ścieżki `ALPHA-BGW-01` i kierują 100% unicastu na `ALPHA-BGW-02`, który przejmuje rolę DF dla wszystkich L2VNI (`30100`, `30101`).'
        },
        {
          term: 'Cicha degradacja DCI (CRC, zaniki optyczne, straty jednokierunkowe)',
          detail: 'Uszkodzony transceiver QSFP28 generujący błędy FCS/CRC lub 10% strat pozostawia port `Eth1/51` fizycznie `Up`. Underlay ECMP nadal kieruje 50% przepływów `ALPHA-BGW-01` w uszkodzone łącze, a `dci-tracking` nie reaguje — zrywając sesje TCP.'
        },
        {
          term: 'Zależności od timerów i platformy (BFD, Debounce, Hold)',
          detail: 'Dokładny czas zbieżności zależy od timerów `debounce` NX-OS, interwałów `bfd` na łączach DCI, timerów eBGP Hold do `ISN-RS-01/02` i czasu `delay-restore` przy powrocie. Nie podawaj sztywnych milisekund bez odniesienia do konkretnej platformy i profilu timerów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz wpływu: pojedyncza awaria vs całkowita utrata vs szara degradacja DCI',
          detail: 'Zachowanie w poszczególnych klasach awarii:\n```\n  1) Single DCI Link Down (Eth1/51 X, Eth1/52 OK):  ECMP rehash on BGW-01 | Lo100 UP | DF unchanged\n  2) Total DCI Path Loss (Eth1/51 X, Eth1/52 X):   dci-tracking DOWN     | Lo100 withdrawn | DF -> BGW-02\n  3) Gray CRC / Microburst Loss (Eth1/51 dirty):   ECMP STILL hashes 50% | dci-tracking UP | TCP stalls!\n```'
        },
        {
          title: 'Sekwencja odtwarzania, weryfikacja i ograniczenia',
          detail: 'Powrót po całkowitej utracie DCI jest bramkowany przez `delay-restore` (domyślnie 300 s), dopóki `ALPHA-BGW-01` nie odbuduje eBGP EVPN z `ISN-RS-01/02`. Przy szarej degradacji polegaj na `show interface ethernet1/51 counters errors`, DOM (`show interface transceiver details`), EEM/NDFC i BFD lub ręcznie wyłącz uszkodzony port (`shutdown`), by ECMP czysto go ominął.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Przed administracyjnym `shutdown` podejrzanego łącza DCI (`Eth1/51`) na `ALPHA-BGW-01` sprawdź w `show nve multisite dci-links`, że przynajmniej jedno inne łącze DCI (`Eth1/52`) jest `Up` i ma sprawny routing (`ping 10.99.0.11 source loopback0`). Zamknięcie ostatniego czynnego łącza wyzwoli pełne wycofanie Multi-Site i karencję `delay-restore`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Izolując zdegradowane łącze DCI, użyj BGP `graceful-shutdown` lub `shutdown` na `Eth1/51` po weryfikacji zapasu pasma na łączu zapasowym. Po wymianie optyki wyczyść liczniki (`clear counters`), włącz port i obserwuj DOM Rx/Tx oraz CRC przez 5 minut przed powrotem do ECMP; zmiany polityk wycofasz przez `checkpoint pre-dci-remediation`.'
        },
        { term: 'Warunek wstępny i ryzyko', title: 'Warunek wstępny i ryzyko', detail: 'Warunek wstępny i ryzyko: potwierdź sprawne zapasowe łącza `dci-tracking` oraz >=50% zapasu pasma przed pracami na jednym łączu DCI; wtórna awaria odetnie całą lokalizację.' }
      ],
      cliTitles: [
        'Utwardzenie underlay DCI przez BFD i progi monitoringu optyki/błędów (Simulated evidence)',
        'Diagnostyka szarej degradacji DCI vs całkowitej awarii DCI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet1/51 counters errors` ujawnia narastające `FCS-Err` / `Rcv-Err` na uszkodzonej optyce, nawet gdy `show nve multisite dci-links` nadal zgłasza `Up`; wyłączenie `Eth1/51` utrzymuje `dci-tracking: Up` przez `Eth1/52`, a `show bfd neighbors` potwierdza subsekundową ochronę.',
      comparisonTable: {
        title: 'Tryby awarii DCI i mechanizmy zbieżności',
        headers: ['Typ awarii', 'Akcja dci-tracking', 'Akcja BFD / BGP', 'Reelekcja DF', 'Mitygacja'],
        rows: [
          ['Twardy upadek 1 łącza DCI', 'Brak (`dci-links` zostaje `Up`)', 'Lokalny ECMP i BFD usuwają ścieżkę', 'Brak (BGW aktywny)', 'Zapewnij >= 2 niezależne łącza DCI na BGW'],
          ['Upadek wszystkich łączy DCI na 1 BGW', 'Przełącza Multi-Site w `Down`', 'Wycofuje VIP i ścieżki EVPN do Leaf', 'Przechodzi na żywy `ALPHA-BGW-02`', 'Odczekaj `delay-restore` przy powrocie'],
          ['Szare błędy CRC / degradacja optyczna', 'Brak (łącze fizycznie `Up`)', 'Może nie zadziałać bez progów BFD', 'Brak (pakiety giną w locie)', 'Monitoruj DOM/CRC; `shutdown` wadliwego portu'],
          ['Niezgodność MTU na 1 łączu DCI', 'Brak (łącze `Up`)', 'BGP zostaje `Up`; duży VXLAN ginie', 'Brak', 'Zweryfikuj `mtu 9216` end-to-end przez ISN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Międzylokalizacyjna replikacja baz danych TCP zacina się na 50% strumieni, podczas gdy `show nve multisite dci-links` i `show bgp l2vpn evpn summary` są zielone',
          causes: [
            'Jedno łącze DCI (`Eth1/51`) ma niższy MTU (np. 1500 po stronie operatora) albo uszkodzona optyka gubi duże ramki VXLAN przez CRC.',
            'Małe pakiety keepalive BGP przechodzą, więc `dci-tracking` i BGP są `Up`, a 50% hashy ECMP gubi jumbo VXLAN.'
          ],
          resolution: [
            'Uruchom `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` i sprawdź `show interface Eth1/51 counters errors` + `transceiver details`.',
            'Wyłącz administracyjnie (`shutdown`) zdegradowany port, aby ECMP przekierował ruch na sprawne `Eth1/52` / `ALPHA-BGW-02` na czas wymiany wkładki lub naprawy MTU.'
          ]
        },
        {
          symptom: 'Całkowita utrata DCI na ALPHA-BGW-01 wywołuje krótki blackhole BUM w VLAN 100 przed przejęciem przekazywania przez ALPHA-BGW-02',
          causes: [
            'Reelekcja Multi-Site DF dla L2VNI `30100` zależy od detekcji w control plane (`dci-tracking` + synchronizacja sąsiadów).',
            'Zbyt łagodne timery BGP/Hold lub brak szybkiego wycofania tras opóźniły przekazanie roli DF.'
          ],
          resolution: [
            'Upewnij się, że `evpn multisite dci-tracking` działa na wszystkich łączach DCI oraz że `bfd` jest aktywne w underlay/ISN.',
            'Potwierdź w `show nve vni 30100 detail`, że `ALPHA-BGW-02` czysto przeszedł na `Multi-Site DF: Yes`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja szarej degradacji łącza DCI vs twardej awarii',
        objectives: [
          'Przetestować pingami jumbo `df-bit` (`1600`+ bajtów) ukryte usterki MTU/CRC na ścieżkach DCI',
          'Porównać wpływ wyłączenia jednego vs obu łączy na `dci-tracking` i własność DF'
        ],
        steps: [
          'Wykonaj `show interface counters errors` oraz `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` na `ALPHA-BGW-01`.',
          'Zasymuluj utratę jednego łącza DCI (`shutdown` na `Eth1/51`); potwierdź, że `dci-links` zostaje `Up` bez zmiany DF.',
          'Zasymuluj pełną utratę DCI (`shutdown` również na `Eth1/52`); zweryfikuj przejęcie DF przez `ALPHA-BGW-02` dla VNI `30100` i `30101`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego utrata jednego z dwóch łączy DCI na `ALPHA-BGW-01` NIE wyzwala wycofania Multi-Site przez `dci-tracking`?',
          a: 'B1-B2: Ponieważ drugie łącze DCI nadal działa, więc `ALPHA-BGW-01` wciąż osiąga DC-BETA i jedynie aktualizuje lokalny routing. Szczegóły Senior: `evpn multisite dci-tracking` zamyka Multi-Site dopiero po upadku **wszystkich** śledzonych interfejsów DCI na tym BGW. Utrata jednego łącza usuwa tylko jeden next-hop z lokalnego L3 ECMP, utrzymując `Lo100` VIP i role DF. Pytanie uzupełniające: Co trzeba nadal sprawdzić po awarii jednego łącza? Czy pozostałe łącze DCI ma wystarczające pasmo.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego szara awaria DCI (błędy CRC lub limit 1500 B MTU) jest gorsza niż całkowite przecięcie światłowodu na Anycast BGW?',
          a: 'B1-B2: Całkowite cięcie natychmiast usuwa wadliwą ścieżkę, a szara awaria zostawia port Up, więc ECMP nadal kieruje tam pakiety. Szczegóły Senior: Małe keepalive BGP i Hello OSPF przechodzą przez łącze z 5% strat lub obciętym MTU, utrzymując `dci-tracking` i BGP jako `Up`. ECMP wciąż kieruje ~50% enkapsulowanego VXLAN na wadliwe łącze aż do ręcznego wyłączenia portu. Pytanie uzupełniające: Jaki test CLI najszybciej ujawnia limit MTU? `ping <remote-VIP> source loopback100 df-bit packet-size 1600`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Gdy `ALPHA-BGW-01` traci jednocześnie wszystkie łącza DCI, jaka sekwencja przenosi zarówno unicast, jak i BUM na `ALPHA-BGW-02`?',
          a: 'B1-B2: `dci-tracking` zamyka Multi-Site na `ALPHA-BGW-01`, lokalne Leafy przełączają unicast na `ALPHA-BGW-02`, a `ALPHA-BGW-02` przejmuje DF dla BUM. Szczegóły Senior: Całkowita utrata `dci-tracking` zamyka stan Multi-Site NVE na `ALPHA-BGW-01`, wycofuje zdalne trasy EVPN z lokalnej fabryki i powiadamia `ISN-RS-01/02` oraz partnera o opuszczeniu Multi-Site, co skłania `ALPHA-BGW-02` do przejęcia DF dla wszystkich rozciągniętych L2VNI. Pytanie uzupełniające: Który timer opóźnia powrót ruchu po naprawie? `delay-restore`.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy możesz podać stałą milisekundową gwarancję failover dla wszystkich wdrożeń Anycast BGW na NX-OS 10.4(x) przy pośrednich awariach DCI?',
          a: 'B1-B2: Nie — dokładny czas przełączenia zależy od platformy sprzętowej, timerów BFD/BGP oraz tego, czy awaria jest bezpośrednim spadkiem linku, czy awarią pośrednią. Szczegóły Senior: Bezpośrednie cięcie portu opiera się na fizycznym `debounce`, lokalnym ECMP i `dci-tracking`, podczas gdy pośrednia awaria w ISN czeka na timery BFD (`interval * multiplier`) i zbieżność BGP EVPN. Podawaj wyłącznie granice warunkowe oparte na zweryfikowanych timerach. Pytanie uzupełniające: Co najbardziej przyspiesza detekcję pośrednich awarii DCI? BFD na underlay DCI i sesjach eBGP.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 9. ms5d2c-bgw-fabric-isolation-bgw-loss
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-fabric-isolation-bgw-loss',
    {
      title: 'Ізоляція від фабрики, відмова одного BGW та послідовність відновлення при повній ізоляції двох BGW',
      designBrief:
        'Проаналізуйте втрату одного шасі BGW, повну ізоляцію одного BGW від фабрики та подвійну ізоляцію DC-ALPHA, визначивши сувору черговість відновлення для уникнення передчасного blackholing.',
      overview:
        'Надійна експлуатація Multi-Site вимагає розуміння трьох рівнів ескалації відмов: (1) **ізоляції від фабрики** на `ALPHA-BGW-01` (усі аплінки до Spine down, DCI ще up), (2) **повної втрати вузла** `ALPHA-BGW-01` (аварія живлення/супервізора) та (3) **подвійної ізоляції майданчика** (обидва `ALPHA-BGW-01` і `ALPHA-BGW-02` втрачають DCI або фабрику, відрізаючи `DC-ALPHA` від `DC-BETA`). Тоді як втрата одного BGW переводить 100% навантаження на `ALPHA-BGW-02`, **подвійна ізоляція** створює розрив між майданчиками, де сувора **послідовність відновлення** (IGP -> iBGP EVPN -> eBGP EVPN -> завершення `delay-restore` -> стабілізація DF) критична при поверненні лінків.',
      keyConcepts: [
        {
          term: 'Повна відмова одного BGW проти ізоляції лише від фабрики',
          detail: 'При зникненні живлення `ALPHA-BGW-01` падають і фабричні, і DCI-лінки; `ALPHA-SPINE-01/02` та `ISN-RS-01/02` прибирають вузол, а `ALPHA-BGW-02` бере 100% трафіку `Lo100` (`10.100.100.1`) та DF BUM. При ізоляції лише від фабрики `evpn multisite fabric-tracking` дає той самий ефект відкликання.'
        },
        {
          term: 'Поведінка при подвійній ізоляції BGW (DC-ALPHA відрізаний)',
          detail: 'Якщо обидва `ALPHA-BGW-01` і `ALPHA-BGW-02` втрачають DCI (або фабрику), `DC-ALPHA` продовжує безперебійно працювати **всередині** (`10.10.100.0/24` живе в DC-ALPHA), як і `DC-BETA` всередині себе. Розтягнуті кластери втрачають серцебиття між майданчиками й ризикують отримати split-brain без witness у 3-й локації.'
        },
        {
          term: 'Детермінована черговість відновлення після подвійної ізоляції',
          detail: 'При відновленні звʼязку спершу сходиться андерлей IGP/BGP (`Lo0`, `Lo1`, `Lo100`), потім синхронізуються iBGP EVPN з `ALPHA-SPINE-01/02` та eBGP EVPN з `ISN-RS-01/02`. Multi-Site `delay-restore` (180–300 с) затримує активацію NVE Multi-Site до повної готовності обох площин.'
        },
        {
          term: 'Плавний drain перед обслуговуванням проти аварійного збою',
          detail: 'Під час планових оновлень NX-OS виведення BGW через BGP `graceful-shutdown` (або GIR, залежно від платформи/релізу) переводить потоки до перезавантаження. При раптовому падінні короткочасна втрата BUM триває до завершення перевиборів DF.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шкала часу подвійної ізоляції BGW та впорядкованого відновлення',
          detail: 'Порядок воріт відновлення:\n```\n  Phase 0 (Isolated):   DC-ALPHA internal OK | DC-BETA internal OK | Inter-Site unreachable\n  Phase 1 (Physical):   DCI / Fabric links UP -> IGP & Underlay BGP restore Lo0/Lo1/Lo100 routes\n  Phase 2 (BGP EVPN):   iBGP (Spines) + eBGP (ISN-RS) Established -> Type-2/3/5 tables populate\n  Phase 3 (Hold Gate):  Multi-Site delay-restore counts down -> prevents premature VIP attraction\n  Phase 4 (Cut-In):     delay-restore expires -> Lo100 active -> DF elected -> ECMP balanced\n```'
        },
        {
          title: 'Ризик застарілих MAC/IP та розтягнутих кластерів після відновлення',
          detail: 'Під час тривалої ізоляції двох BGW робочі навантаження могли перезапуститися в `DC-BETA`, лишившись активними в `DC-ALPHA`, що породжує конфлікти IP/MAC на Фазі 4. Перевіряйте `show l2route evpn mac-ip all` і номери послідовностей `mobility sequence` у `show bgp l2vpn evpn`, щоб перемогла актуальна ВМ.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не перезавантажуйте `ALPHA-BGW-01` і `ALPHA-BGW-02` одночасно й не обнуляйте `delay-restore` (наприклад, `0` чи `10` секунд) на великих фабриках EVPN із десятками тисяч маршрутів. Таймер, менший за час завантаження таблиці BGP EVPN, гарантує blackholing після старту BGW.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Для планових робіт активуйте `system mode maintenance` (GIR) або застосуйте BGP `route-map` (`AS-Path` prepend + `MED` + `graceful-shutdown`) на `ALPHA-BGW-01`, підтвердьте нульовий трафік на DCI (`show interface Eth1/51-52 | include rate`) і лише тоді перезавантажуйте. Якщо перевірки після оновлення провалені, тримайте `ALPHA-BGW-01` ізольованим або відновіть образ / `checkpoint pre-bgw-maint`.'
        }
      ],
      cliTitles: [
        'Плавне виведення ALPHA-BGW-01 перед плановим обслуговуванням (Simulated evidence)',
        'Аудит впорядкованого відновлення після інциденту на ALPHA-BGW-01/02 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Після перезавантаження або повернення з ізоляції `show ip ospf neighbors`, `show nve multisite fabric-links`, `show nve multisite dci-links` та `show bgp l2vpn evpn summary` переходять у `Up`/`Established` *до* завершення таймера `Delay-restore` у `show nve interface nve1 detail`.',
      troubleshooting: [
        {
          symptom: 'Після відновлення обох BGW трафік зникає на 30–60 секунд одразу після закінчення `delay-restore`',
          causes: [
            'Значення `delay-restore time` знизили надто агресивно (наприклад, 30 с), тоді як `ISN-RS-01/02` передають 50 000+ маршрутів EVPN довше.',
            'VIP `Lo100` активувався до того, як `ALPHA-BGW-01` записав віддалені Type-2/Type-5 в апаратний ASIC.'
          ],
          resolution: [
            'Поверніть `delay-restore time 180` (або типові `300`) під `evpn multisite border-gateway 100`.',
            'Виміряйте реальний час повної збіжності BGP EVPN у лабораторному тесті перед скороченням `delay-restore`.'
          ]
        },
        {
          symptom: 'Після тривалого split-brain двох BGW у DC-ALPHA та DC-BETA зʼявляються попередження про дублікати IP/MAC',
          causes: [
            'Під час ізоляції автоматика HA підняла ВМ із тим самим IP/MAC у `DC-BETA`, поки оригінал працював у `DC-ALPHA`.',
            'Відновлення звʼязку провокує стрибки `sequence` MAC-мобільності та замороження виявлення дублікатів у NX-OS.'
          ],
          resolution: [
            'Перегляньте `show l2route evpn mac-ip all` та `show bgp l2vpn evpn` на прапорці `duplicate` і стрімке зростання sequence.',
            'Вимкніть або ізолюйте застарілий дублікат навантаження, а потім скиньте заморожений стан дубліката.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Подвійна ізоляція BGW та перевірка впорядкованого відновлення',
        objectives: [
          'Підтвердити, що внутрішній трафік DC-ALPHA лишається на 100% працездатним при ізоляції обох BGW від DC-BETA',
          'Простежити 4-фазний чекліст відновлення при поверненні лінків DCI'
        ],
        steps: [
          'Переконайтеся, що `ALPHA-LEAF-01` до `ALPHA-LEAF-02` пінгується успішно при вимкнених DCI-лінках на обох `ALPHA-BGW-01` і `ALPHA-BGW-02`.',
          'Відновіть DCI спочатку на `ALPHA-BGW-02`, простежте Фази 1–4 (`OSPF -> BGP EVPN -> delay-restore -> VIP active`) і підтвердьте міжмайданчиковий ping.',
          'Відновіть `ALPHA-BGW-01` другим і переконайтеся в безшовному поверненні ECMP.'
        ]
      },
      interviewQA: [
        {
          q: 'Якщо обидва ALPHA-BGW-01 і ALPHA-BGW-02 одночасно втратять весь звʼязок DCI, що станеться з серверами всередині DC-ALPHA?',
          a: 'B1-B2: Внутрішня взаємодія всередині DC-ALPHA продовжує працювати штатно без жодних переривань. Деталі Senior: Оскільки Multi-Site ізолює локальний IGP, Route Reflector і внутрішні VTEP-тунелі від площини DCI, East-West трафік між `ALPHA-LEAF-01` та `ALPHA-LEAF-02` ніколи не заходить на BGW. Перериваються лише потоки в бік `DC-BETA`. Уточнення: Який ризик лишається для розтягнутих додатків? Кластерний split-brain без witness у 3-й локації.',
          difficulty: 'Foundation'
        },
        {
          q: 'Під час планового оновлення ALPHA-BGW-01 чому потрібно перевіряти стан DF і BGP на `ALPHA-BGW-02` ДО виведення ALPHA-BGW-01?',
          a: 'B1-B2: Якщо на `ALPHA-BGW-02` вже був прихований збій, вимкнення `ALPHA-BGW-01` призведе до повної зупинки DCI майданчика. Деталі Senior: Завжди проводьте передпольотний аудит (`show nve multisite fabric-links`, `dci-links`, `show bgp l2vpn evpn summary`, `show nve vni`) на партнері `ALPHA-BGW-02` спершу. Це гарантує безшовне перемикання. Уточнення: Чи можна перезавантажувати `ALPHA-BGW-02` одразу після завантаження `ALPHA-BGW-01`? Ні, зачекайте завершення `delay-restore` і повернення потоків.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У якому порядку мають зійтися протоколи та таймери при виході з подвійної відмови BGW і що слугує фінальним шлюзом?',
          a: 'B1-B2: Спершу піднімаються фізичні лінки й андерлей, потім синхронізуються iBGP/eBGP EVPN, і наостанок `delay-restore` відкриває трафік. Деталі Senior: Відновлення йде в 4 етапи: (1) фізичні/LACP лінки + `fabric-tracking`/`dci-tracking` `Up`, (2) досяжність `Lo0`/`Lo1`/`Lo100` в андерлеї, (3) повне завантаження iBGP (`ALPHA-SPINE`) і eBGP (`ISN-RS`) EVPN, і (4) завершення `delay-restore`. Уточнення: Що буде, якщо Етап 4 спрацює раніше за Етап 3? BGW привабить VXLAN і втратить пакети через порожній FIB.',
          difficulty: 'Senior'
        },
        {
          q: 'Після 2-годинного розриву DCI між DC-ALPHA і DC-BETA active-active БД скаржаться на флапи/блокування MAC при зʼєднанні. Чому?',
          a: 'B1-B2: Обидва ЦОД незалежно активували однаковий VIP/MAC під час розʼєднання, тому зʼєднання виглядає як петля переміщення MAC. Деталі Senior: Автоматичний failover у `DC-BETA` підняв активний вузол із тим самим MAC/IP, що й у `DC-ALPHA`. Після відновлення EVPN обидва сайти шлють конфліктні Type-2, запускаючи `duplicate-detection` NX-OS. Уточнення: Як зʼясувати новіше розташування? Перевірити атрибут `sequence` у MAC Mobility в `show bgp l2vpn evpn`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Izolacja od fabryki, awaria pojedynczego BGW oraz sekwencja odtwarzania po pełnej izolacji obu BGW',
      designBrief:
        'Przeanalizuj utratę pojedynczego chassis BGW, całkowitą izolację jednego BGW od fabryki oraz podwójną izolację DC-ALPHA, definiując ścisłą kolejność odtwarzania wykluczającą przedwczesny blackholing.',
      overview:
        'Odporna eksploatacja Multi-Site wymaga rozróżnienia trzech poziomów eskalacji awarii: (1) **izolacji od fabryki** na `ALPHA-BGW-01` (wszystkie łącza do Spine down, DCI nadal up), (2) **całkowitej utraty węzła** `ALPHA-BGW-01` (zasilanie/supervisor) oraz (3) **podwójnej izolacji ośrodka** (oba `ALPHA-BGW-01` i `ALPHA-BGW-02` tracą DCI lub fabrykę, odcinając `DC-ALPHA` od `DC-BETA`). Podczas gdy awaria jednego BGW przenosi 100% ruchu na `ALPHA-BGW-02`, **podwójna izolacja** dzieli ośrodki — dlatego ścisła **sekwencja odtwarzania** (IGP -> iBGP EVPN -> eBGP EVPN -> koniec `delay-restore` -> stabilizacja DF) jest kluczowa po powrocie łączności.',
      keyConcepts: [
        {
          term: 'Całkowita awaria jednego BGW vs izolacja wyłącznie od fabryki',
          detail: 'Przy utracie zasilania `ALPHA-BGW-01` padają zarówno łącza fabryczne, jak i DCI; `ALPHA-SPINE-01/02` oraz `ISN-RS-01/02` usuwają węzeł, a `ALPHA-BGW-02` przejmuje 100% ruchu `Lo100` (`10.100.100.1`) i DF BUM. Przy samej izolacji od fabryki `evpn multisite fabric-tracking` wymusza identyczne wycofanie.'
        },
        {
          term: 'Zachowanie przy podwójnej izolacji BGW (odcięte DC-ALPHA)',
          detail: 'Jeśli oba `ALPHA-BGW-01` i `ALPHA-BGW-02` utracą DCI (lub fabrykę), `DC-ALPHA` nadal działa bez zakłóceń **wewnętrznie** (`10.10.100.0/24` żyje w DC-ALPHA), podobnie jak `DC-BETA` u siebie. Rozciągnięte klastry tracą jednak komunikację między lokalizacjami i ryzykują split-brain bez witnessa w 3. ośrodku.'
        },
        {
          term: 'Deterministyczna kolejność odtwarzania po podwójnej izolacji',
          detail: 'Po przywróceniu łączności najpierw zbiega underlay IGP/BGP (`Lo0`, `Lo1`, `Lo100`), następnie synchronizują się iBGP EVPN z `ALPHA-SPINE-01/02` oraz eBGP EVPN z `ISN-RS-01/02`. Multi-Site `delay-restore` (180–300 s) wstrzymuje aktywację NVE Multi-Site do pełnego nasycenia obu płaszczyzn.'
        },
        {
          term: 'Kontrolowane odciążenie (drain) vs nagła awaria',
          detail: 'Podczas planowych aktualizacji NX-OS odciążenie BGW przez BGP `graceful-shutdown` (lub GIR, zależnie od platformy/wydania) płynnie przesuwa ruch przed restartem. Przy nagłym padzie krótkotrwała przerwa BUM trwa do zakończenia reelekcji DF.'
        }
      ],
      architectureDetails: [
        {
          title: 'Oś czasu podwójnej izolacji BGW i uporządkowanego odtwarzania',
          detail: 'Kolejność bramek odtwarzania:\n```\n  Phase 0 (Isolated):   DC-ALPHA internal OK | DC-BETA internal OK | Inter-Site unreachable\n  Phase 1 (Physical):   DCI / Fabric links UP -> IGP & Underlay BGP restore Lo0/Lo1/Lo100 routes\n  Phase 2 (BGP EVPN):   iBGP (Spines) + eBGP (ISN-RS) Established -> Type-2/3/5 tables populate\n  Phase 3 (Hold Gate):  Multi-Site delay-restore counts down -> prevents premature VIP attraction\n  Phase 4 (Cut-In):     delay-restore expires -> Lo100 active -> DF elected -> ECMP balanced\n```'
        },
        {
          title: 'Ryzyko nieaktualnych MAC/IP i rozciągniętych klastrów po odtworzeniu',
          detail: 'W trakcie długiej izolacji obu BGW automatyka HA mogła uruchomić obciążenie w `DC-BETA`, podczas gdy oryginał działał w `DC-ALPHA`, co w Fazie 4 ujawnia konflikty IP/MAC. Weryfikuj `show l2route evpn mac-ip all` i numery sekwencji `mobility sequence` w `show bgp l2vpn evpn`, aby wygrała najnowsza lokalizacja.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie restartuj jednocześnie `ALPHA-BGW-01` i `ALPHA-BGW-02` i nie obniżaj `delay-restore` do skrajnych wartości (np. `0` lub `10` s) w dużych fabrykach EVPN z dziesiątkami tysięcy tras. Timer krótszy niż czas pobrania tablicy BGP EVPN wywołuje blackholing natychmiast po starcie BGW.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Dla prac planowych aktywuj `system mode maintenance` (GIR) albo zastosuj BGP `route-map` (`AS-Path` prepend + `MED` + `graceful-shutdown`) na `ALPHA-BGW-01`, potwierdź zerowy ruch na DCI (`show interface Eth1/51-52 | include rate`) i dopiero wtedy restartuj. W razie błędu po aktualizacji pozostaw `ALPHA-BGW-01` odizolowany lub przywróć obraz / `checkpoint pre-bgw-maint`.'
        }
      ],
      cliTitles: [
        'Płynne odciążenie ALPHA-BGW-01 przed planową konserwacją (Simulated evidence)',
        'Audyt uporządkowanego odtwarzania po awarii na ALPHA-BGW-01/02 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Po restarcie lub powrocie z izolacji `show ip ospf neighbors`, `show nve multisite fabric-links`, `show nve multisite dci-links` i `show bgp l2vpn evpn summary` osiągają stan `Up`/`Established` *zanim* wygaśnie licznik `Delay-restore` w `show nve interface nve1 detail`.',
      troubleshooting: [
        {
          symptom: 'Po odtworzeniu obu BGW ruch ginie na 30–60 sekund zaraz po wygaśnięciu `delay-restore`',
          causes: [
            'Wartość `delay-restore time` została obniżona zbyt agresywnie (np. 30 s), podczas gdy `ISN-RS-01/02` potrzebują więcej czasu na przesłanie 50 000+ tras EVPN.',
            'VIP `Lo100` stał się aktywny przed zakończeniem programowania zdalnych wpisów Type-2/Type-5 w układzie ASIC `ALPHA-BGW-01`.'
          ],
          resolution: [
            'Przywróć `delay-restore time 180` (lub domyślne `300`) pod `evpn multisite border-gateway 100`.',
            'Zmierz rzeczywisty czas pełnej zbieżności BGP EVPN w teście laboratoryjnym przed skracaniem `delay-restore`.'
          ]
        },
        {
          symptom: 'Po długotrwałym split-brain obu BGW w DC-ALPHA i DC-BETA pojawiają się alarmy duplikatów IP/MAC',
          causes: [
            'Podczas izolacji automatyka HA uruchomiła ten sam IP/MAC VM w `DC-BETA`, podczas gdy oryginalna VM pozostała aktywna w `DC-ALPHA`.',
            'Ponowne połączenie wyzwala skoki numerów sekwencyjnych mobilności MAC i zamrożenie przez detekcję duplikatów NX-OS.'
          ],
          resolution: [
            'Sprawdź `show l2route evpn mac-ip all` i `show bgp l2vpn evpn` pod kątem flag `duplicate` oraz skoków sekwencji.',
            'Wyłącz lub odizoluj przestarzały duplikat obciążenia, a następnie wyczyść zamrożony stan duplikatu.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Podwójna izolacja BGW i weryfikacja uporządkowanego odtwarzania',
        objectives: [
          'Potwierdzić, że ruch wewnętrzny w DC-ALPHA działa w 100% po odcięciu obu BGW od DC-BETA',
          'Prześledzić 4-fazową listę kontrolną odtwarzania po przywróceniu łączy DCI'
        ],
        steps: [
          'Potwierdź działanie ping między `ALPHA-LEAF-01` i `ALPHA-LEAF-02` przy wyłączonych łączach DCI na obu `ALPHA-BGW-01` i `ALPHA-BGW-02`.',
          'Przywróć DCI najpierw na `ALPHA-BGW-02`, prześledź Fazy 1–4 (`OSPF -> BGP EVPN -> delay-restore -> VIP active`) i potwierdź ping między lokalizacjami.',
          'Przywróć `ALPHA-BGW-01` jako drugi i sprawdź bezprzerwowy powrót równoważenia ECMP.'
        ]
      },
      interviewQA: [
        {
          q: 'Jeśli oba ALPHA-BGW-01 i ALPHA-BGW-02 jednocześnie utracą całą łączność DCI, co dzieje się z serwerami komunikującymi się wewnątrz DC-ALPHA?',
          a: 'B1-B2: Komunikacja wewnątrz DC-ALPHA działa nadal całkowicie normalnie bez żadnej przerwy. Szczegóły Senior: Ponieważ Multi-Site izoluje lokalny IGP, Route Reflector oraz wewnętrzne tunele VTEP od płaszczyzny DCI, ruch East-West między `ALPHA-LEAF-01` a `ALPHA-LEAF-02` w ogóle nie dotyka BGW. Przestają działać wyłącznie przepływy do `DC-BETA`. Pytanie uzupełniające: Jakie ryzyko pozostaje dla rozciągniętych aplikacji? Split-brain klastra bez witnessa w 3. lokalizacji.',
          difficulty: 'Foundation'
        },
        {
          q: 'Podczas planowej aktualizacji ALPHA-BGW-01 dlaczego musisz zweryfikować stan DF i BGP na `ALPHA-BGW-02` PRZED odciążeniem ALPHA-BGW-01?',
          a: 'B1-B2: Jeśli `ALPHA-BGW-02` miał już ukrytą usterkę, wyłączenie `ALPHA-BGW-01` spowoduje całkowitą awarię DCI całego ośrodka. Szczegóły Senior: Zawsze wykonaj audyt przedoperacyjny (`show nve multisite fabric-links`, `dci-links`, `show bgp l2vpn evpn summary`, `show nve vni`) najpierw na partnerze `ALPHA-BGW-02`. Potwierdzenie zdrowych łączy i pełnych tablic gwarantuje bezprzerwowe przełączenie. Pytanie uzupełniające: Czy można restartować `ALPHA-BGW-02` od razu po starcie `ALPHA-BGW-01`? Nie — zaczekaj na wygaśnięcie `delay-restore` i powrót ruchu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jakiej dokładnej kolejności muszą zbiec protokoły i timery podczas powrotu z podwójnej awarii BGW i co stanowi końcową bramkę?',
          a: 'B1-B2: Najpierw wstają łącza fizyczne i routing underlay, potem synchronizują się trasy iBGP/eBGP EVPN, a na końcu `delay-restore` wpuszcza ruch. Szczegóły Senior: Odtwarzanie przebiega w 4 etapach: (1) łącza fizyczne/LACP + `fabric-tracking`/`dci-tracking` `Up`, (2) osiągalność `Lo0`/`Lo1`/`Lo100` w underlay, (3) pełne pobranie tablic iBGP (`ALPHA-SPINE`) i eBGP (`ISN-RS`) EVPN oraz (4) wygaśnięcie `delay-restore`. Pytanie uzupełniające: Co się stanie, jeśli Etap 4 nastąpi przed Etapem 3? Wracający BGW przyciągnie VXLAN i odrzuci pakiety przez pusty FIB.',
          difficulty: 'Senior'
        },
        {
          q: 'Po 2-godzinnym rozłączeniu DCI między DC-ALPHA a DC-BETA bazy active-active zgłaszają po połączeniu flapping/blokadę MAC. Dlaczego?',
          a: 'B1-B2: Oba centra danych niezależnie uruchomiły ten sam VIP/MAC w trakcie izolacji, więc połączenie wygląda jak pętla migracji MAC. Szczegóły Senior: Automatyczny failover w `DC-BETA` podniósł aktywny węzeł z tym samym MAC/IP, który pozostał online w `DC-ALPHA`. Po odbudowie EVPN oba ośrodki rozgłaszają sprzeczne Type-2, wyzwalając `duplicate-detection` w NX-OS. Pytanie uzupełniające: Jak ustalić nowszą lokalizację? Sprawdzić atrybut `sequence` w MAC Mobility w `show bgp l2vpn evpn`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 10. ms5d2c-bgw-partial-reachability-asymmetry
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-partial-reachability-asymmetry',
    {
      title: 'Часткова досяжність, односпрямовані збої DCI та асиметричне пересилання через BGW',
      designBrief:
        'Діагностуйте часткову досяжність — коли обидві площини відстеження BGW показують Up, але окремі префікси, VNI чи односпрямовані шляхи DCI відмовляють — і розрізняйте нормальну та патологічну асиметрію.',
      overview:
        'У багатовузловій фабриці Anycast **звичайна асиметрія ECMP** (вихідний пакет іде через `ALPHA-BGW-01`, а відповідь повертається через `ALPHA-BGW-02`) є абсолютно нормальною для stateless VXLAN. Проте **патологічна часткова досяжність** — односпрямований розрив волокна на `Eth1/51`, асиметричний ACL в ISN, що блокує UDP/4789 в одному напрямку, або відсутній L2VNI/L3VNI лише на одному BGW при активному `dci-tracking` — тихо руйнує додатки. Для виявлення таких дефектів потрібні BFD, UDLD, звірка паритету VNI та наскрізне тестування data plane.',
      keyConcepts: [
        {
          term: 'Безпечна Anycast-асиметрія проти патологічної асиметрії',
          detail: 'У справному EuroForge `ALPHA-LEAF-01` може хешувати запит на `ALPHA-BGW-01`, а `BETA-BGW-02` поверне відповідь через `ALPHA-BGW-02`. Оскільки BGW — stateless інкапсулятори VXLAN, це працює штатно. Проблема виникає лише тоді, коли **один** BGW не має VNI, маршруту повернення або має односпрямований лінк DCI.'
        },
        {
          term: 'Односпрямовані збої лінків DCI (Rx OK / Tx Dead)',
          detail: 'При розриві однієї жили волокна між `ALPHA-BGW-01` і трансивером/DWDM ISN без апаратного сигналу несправності один бік може бачити порт `Up`. **BFD** (`bfd interval 250 min_rx 250 multiplier 3`) та **UDLD** (для прямого волокна) швидко виявляють односпрямовану втрату.'
        },
        {
          term: 'Часткова досяжність по VNI (відсутній L2VNI/L3VNI на одному BGW)',
          detail: 'Якщо `ALPHA-BGW-01` має `vni 30101`, а на `ALPHA-BGW-02` забули `vn-segment 30101` (чи `vrf context EF_PROD`), то `Lo100` VIP однаково притягує половину потоків VNI `30101` на `ALPHA-BGW-02`, де вони губляться, поки VNI `30100` працює ідеально.'
        },
        {
          term: 'Розходження Control Plane та Data Plane і обмеження',
          detail: 'eBGP EVPN працює через `ISN-RS-01/02` (TCP/179), а тунелі VXLAN ідуть напряму `10.100.100.1 <-> 10.200.100.1` по UDP/4789. Якщо проміжний ACL в ISN ріже UDP/4789 на одному зі шляхів ECMP, BGP лишається `Established`, поки 50% потоків даних падають.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розходження Control Plane (ISN-RS) та Data Plane (UDP/4789)',
          detail: 'Схема асиметричного розходження:\n```\n  Control Plane: ALPHA-BGW-01 <---(TCP/179 via ISN-RS-01/02)---> BETA-BGW-01  [ESTABLISHED]\n  Data Plane:    ALPHA-BGW-01 ===(UDP/4789 Path 1: OK)=========> BETA-BGW-01  [FORWARD OK]\n                 ALPHA-BGW-01 <==(UDP/4789 Path 2: ACL/UDLD X)== BETA-BGW-01  [RETURN BLACKHOLE]\n  * Symptom: Ping/TCP SYN leaves via BGW-01/Path-1; SYN-ACK hashes onto broken Path-2 -> Silent timeout\n```'
        },
        {
          title: 'Виявлення, відновлення та важливість симетрії конфігурації',
          detail: 'Виявляйте розбіжність VNI через порівняння `show nve vni` між `ALPHA-BGW-01` і `ALPHA-BGW-02`, а розходження data plane — через `ping <remote-VIP> source loopback100 df-bit` і `show bfd neighbors`. Зауваження: без BFD чи UDLD односпрямовані оптичні збої через DWDM-мультиплексори поводяться непередбачувано.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не додавайте новий L2VNI або L3VNI на `ALPHA-BGW-01`, не розгорнувши ідентичні `vn-segment`, `member vni`, `vrf context` та Route-Target на `ALPHA-BGW-02` (і `BETA-BGW-01/02`) **до** підключення хостів. Спільний Anycast VIP `10.100.100.1` миттєво перетворює неповну конфігурацію на 50% втрат.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'При виявленні асиметрії VNI або односпрямованого збою DCI під час впровадження або (а) тимчасово виведіть неконсистентний BGW (`ALPHA-BGW-02`) / пошкоджений порт (`Eth1/51`), або (б) відкотіть часткове додавання VNI через `checkpoint pre-vni-stretch` до повної синхронізації обох BGW.'
        }
      ],
      cliTitles: [
        'Аудит симетрії VNI та VRF на парі BGW (Simulated evidence)',
        'Виявлення односпрямованих збоїв DCI та розходження шляхів UDP/4789 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Порівняння `show nve vni` між `ALPHA-BGW-01` та `ALPHA-BGW-02` миттєво знаходить пропущений `30101` чи `50100`, а `show bfd neighbors` і `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` підтверджують двонаправлений data plane.',
      comparisonTable: {
        title: 'Безпечна Anycast-асиметрія проти патологічної часткової досяжності',
        headers: ['Патерн', 'Вигляд у Control Plane', 'Результат у Data Plane', 'Першопричина та виправлення'],
        rows: [
          ['Вихід через BGW-01, повернення через BGW-02', 'Обидва BGW Up і синхронізовані', '100% справно (stateless VXLAN)', 'Нормальний Anycast ECMP; втручання не потрібне'],
          ['VNI 30101 відсутній лише на BGW-02', 'BGP Estab; VNI 30100 OK', '50% випадкових втрат у VNI 30101', 'Симетрично налаштувати VNI/VRF на BGW-02'],
          ['Односпрямоване волокно на Eth1/51', 'BGP тримається через Eth1/52', '50% односпрямованих втрат', 'Увімкнути BFD + UDLD; вимкнути пошкоджений порт'],
          ['ISN ACL ріже UDP/4789 на Path-2', 'eBGP TCP/179 100% Established', 'TCP SYN іде, дані VXLAN падають', 'Дозволити UDP/4789 і MTU 9216 на всіх шляхах ISN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VLAN 100 працює між майданчиками, але VLAN 101 відмовляє для ~50% віддалених хостів',
          causes: [
            'На `ALPHA-BGW-02` відсутній `member vni 30101` під `interface nve1` (або `vn-segment 30101` на `vlan 101`).',
            'Через Anycast `10.100.100.1` `BETA-BGW-01` хешує половину потоків VNI `30101` на `ALPHA-BGW-02`, який їх відкидає.'
          ],
          resolution: [
            'Звірте `show nve vni` між `ALPHA-BGW-01` та `ALPHA-BGW-02`.',
            'Налаштуйте `vlan 101 vn-segment 30101`, `evpn vni 30101 l2` і `member vni 30101` під `nve1` на `ALPHA-BGW-02`.'
          ]
        },
        {
          symptom: 'Traceroute з DC-ALPHA до DC-BETA проходить по одному шляху ISN, а VXLAN-додатки періодично зависають',
          causes: [
            'Проміжний фаєрвол/маршрутизатор ISN на одному зі шляхів ECMP пропускає ICMP/TCP/179, але блокує UDP/4789 або великі кадри.',
            'eBGP EVPN через `ISN-RS-01/02` лишається `Established`, маскуючи частковий blackhole data plane.'
          ],
          resolution: [
            'Перевірте `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` та захоплення `ethanalyzer` на `BETA-BGW-01` для UDP/4789.',
            'Аудитуйте ACL і CoPP на всіх транзитних шляхах ISN для дозволу UDP/4789 і MTU 9216.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявлення асиметрії VNI та односпрямованих чорних дір',
        objectives: [
          'Довести, що пропуск одного L2VNI на `ALPHA-BGW-02` ламає ~50% трафіку під Anycast VIP',
          'Перевірити, як `BFD` і звірка `show nve vni` викривають приховані часткові збої'
        ],
        steps: [
          'Виконайте `show nve vni` на `ALPHA-BGW-01` та `ALPHA-BGW-02` і підтвердьте 100% паритет VNI.',
          'У лабораторії тимчасово приберіть `member vni 30101` на `ALPHA-BGW-02`, перевірте звʼязок із `DC-BETA` і зафіксуйте часткові втрати при робочому VNI `30100`.',
          'Поверніть `member vni 30101` і підтвердьте проходження `show bfd neighbors` + `ping 10.200.100.1 source loopback100 df-bit packet-size 1600`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи є асиметричне пересилання — вихід через ALPHA-BGW-01 і повернення через ALPHA-BGW-02 — проблемою в Anycast EVPN Multi-Site?',
          a: 'B1-B2: Ні, звичайна Anycast-асиметрія є нормою й працює без збоїв, бо BGW не тримають таблиць стану TCP-сесій. Деталі Senior: Anycast BGW ділять `Lo100` (`10.100.100.1`) на незалежних вузлах; локальні Leaf хешують вихідний трафік, а віддалені BGW — зворотний. Доки обидва BGW мають ідентичні VNI, VRF і лінки, асиметрія безпечна. Уточнення: Коли асиметрія все ж ламає трафік? Коли на шляху стоять stateful-фаєрволи або один BGW не має VNI/маршруту.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як `ALPHA-BGW-02` може зламати 50% трафіку VNI 30101, тоді як VNI 30100 і всі сесії BGP виглядають на 100% здоровими?',
          a: 'B1-B2: Якщо VNI 30101 налаштували на `ALPHA-BGW-01`, але забули на `ALPHA-BGW-02`, половина пакетів на спільний VIP буде відкинута. Деталі Senior: `BETA-BGW-01` вивчає VNI `30101` із Next-Hop `10.100.100.1`. Оскільки `ALPHA-BGW-02` також оголошує `10.100.100.1/32`, половина потоків VNI `30101` потрапляє на `ALPHA-BGW-02`, який дропає невідомий VNI. Уточнення: Яка команда виявляє це миттєво? Звірка `show nve vni` між усіма BGW сайту.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому BGP EVPN може лишатися `Established` із ISN-RS-01/02 навіть тоді, коли односпрямований лінк DCI ламає передачу даних VXLAN?',
          a: 'B1-B2: Бо BGP працює поверх TCP/179 через Route Server іншим шляхом, ніж прямі VXLAN-пакети між BGW. Деталі Senior: eBGP EVPN піриться через multihop між `Lo0` і `ISN-RS-01/02`, а VXLAN UDP/4789 тече напряму `10.100.100.1 <-> 10.200.100.1` через ECMP в ISN. Односпрямоване волокно чи фільтр UDP/4789 на одному шляху лишають TCP/179 `Established`. Уточнення: Як швидко виявити односпрямований збій DCI? BFD на L3-сусідствах DCI (та UDLD на оптиці).',
          difficulty: 'Senior'
        },
        {
          q: 'Який архітектурний контроль запобігає розбіжності VNI між Anycast BGW у промислових фабриках EuroForge?',
          a: 'B1-B2: Автоматизовані шаблони (наприклад, NDFC або CI/CD-валідація) гарантують синхронне створення ідентичних VNI та VRF на всіх BGW майданчика. Деталі Senior: Ручний CLI легко залишає один BGW без нового L2VNI, створюючи тихий blackhole на Anycast VIP. Декларативне розгортання через NDFC Multi-Site або автоперевірки паритету `show nve vni` + синтетичні `ping df-bit` прибирають людську помилку. Уточнення: Що вписати в кожен ручний SOP? Попарне порівняння `show nve vni` і `show vrf`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Częściowa osiągalność, jednokierunkowe awarie DCI i asymetryczne przekazywanie między BGW',
      designBrief:
        'Zdiagnozuj częściową osiągalność — gdy obie płaszczyzny śledzenia BGW pokazują Up, lecz wybrane prefiksy, VNI lub jednokierunkowe ścieżki DCI zawodzą — i odróżnij zdrową asymetrię od patologicznej.',
      overview:
        'W fabryce Anycast **zwykła asymetria ECMP** (ruch wychodzący przez `ALPHA-BGW-01`, powrotny przez `ALPHA-BGW-02`) jest całkowicie normalna dla bezstanowego VXLAN. Natomiast **patologiczna częściowa osiągalność** — jednokierunkowe przerwanie włókna na `Eth1/51`, asymetryczny ACL w ISN blokujący UDP/4789 w jedną stronę albo brak L2VNI/L3VNI tylko na jednym BGW przy aktywnym `dci-tracking` — po cichu paraliżuje aplikacje. Wykrywanie tych usterek wymaga BFD, UDLD, kontroli parytetu VNI i testów data plane.',
      keyConcepts: [
        {
          term: 'Zdrowa asymetria Anycast vs patologiczna asymetria',
          detail: 'W sprawnym EuroForge `ALPHA-LEAF-01` może wysłać zapytanie przez `ALPHA-BGW-01`, a `BETA-BGW-02` odeśle odpowiedź na `ALPHA-BGW-02`. Ponieważ BGW są bezstanowymi enkapsulatorami VXLAN, to działa natywnie. Problem pojawia się dopiero wtedy, gdy **jeden** BGW nie ma VNI, trasy powrotnej lub ma jednokierunkowe łącze DCI.'
        },
        {
          term: 'Jednokierunkowe awarie łączy DCI (Rx OK / Tx Dead)',
          detail: 'Przy pęknięciu jednej żyły światłowodu między `ALPHA-BGW-01` a transponderem DWDM/ISN bez sygnalizacji zaniku jedna strona może nadal widzieć port `Up`. **BFD** (`bfd interval 250 min_rx 250 multiplier 3`) oraz **UDLD** (na bezpośrednim włóknie) błyskawicznie wykrywają utratę dwukierunkowości.'
        },
        {
          term: 'Częściowa osiągalność per VNI (brak L2VNI/L3VNI na jednym BGW)',
          detail: 'Jeśli `ALPHA-BGW-01` ma `vni 30101`, ale na `ALPHA-BGW-02` pominięto `vn-segment 30101` (lub `vrf context EF_PROD`), to `Lo100` VIP nadal przyciąga połowę przepływów VNI `30101` na `ALPHA-BGW-02`, gdzie giną, podczas gdy VNI `30100` działa w 100%.'
        },
        {
          term: 'Rozbieżność Control Plane i Data Plane oraz ograniczenia',
          detail: 'eBGP EVPN działa przez `ISN-RS-01/02` (TCP/179), a tunele VXLAN biegną bezpośrednio `10.100.100.1 <-> 10.200.100.1` po UDP/4789. Jeśli filtr w ISN wytnie UDP/4789 na jednej ze ścieżek ECMP, BGP pozostaje `Established`, a 50% ruchu danych ginie.'
        }
      ],
      architectureDetails: [
        {
          title: 'Rozbieżność Control Plane (ISN-RS) i Data Plane (UDP/4789)',
          detail: 'Schemat asymetrycznej rozbieżności:\n```\n  Control Plane: ALPHA-BGW-01 <---(TCP/179 via ISN-RS-01/02)---> BETA-BGW-01  [ESTABLISHED]\n  Data Plane:    ALPHA-BGW-01 ===(UDP/4789 Path 1: OK)=========> BETA-BGW-01  [FORWARD OK]\n                 ALPHA-BGW-01 <==(UDP/4789 Path 2: ACL/UDLD X)== BETA-BGW-01  [RETURN BLACKHOLE]\n  * Symptom: Ping/TCP SYN leaves via BGW-01/Path-1; SYN-ACK hashes onto broken Path-2 -> Silent timeout\n```'
        },
        {
          title: 'Wykrywanie, odtwarzanie i rola symetrii konfiguracji',
          detail: 'Rozbieżności VNI wykrywa porównanie `show nve vni` między `ALPHA-BGW-01` a `ALPHA-BGW-02`, a rozbieżności data plane — `ping <remote-VIP> source loopback100 df-bit` oraz `show bfd neighbors`. Uwaga: bez BFD lub UDLD jednokierunkowe usterki optyczne za multiplekserami DWDM zachowują się nieprzewidywalnie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie dodawaj nowego L2VNI ani L3VNI na `ALPHA-BGW-01` bez wdrożenia identycznych `vn-segment`, `member vni`, `vrf context` i Route-Target na `ALPHA-BGW-02` (oraz `BETA-BGW-01/02`) **przed** podłączeniem hostów. Wspólny Anycast VIP `10.100.100.1` zamienia niepełną konfigurację w natychmiastowe 50% strat.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'W razie wykrycia asymetrii VNI lub jednokierunkowej usterki DCI podczas wdrożenia albo (a) tymczasowo odciąż niespójny BGW (`ALPHA-BGW-02`) / wyłącz uszkodzony port (`Eth1/51`), albo (b) wycofaj częściowe dodanie VNI przez `checkpoint pre-vni-stretch` do czasu pełnej synchronizacji obu BGW.'
        }
      ],
      cliTitles: [
        'Audyt symetrii VNI i VRF na parze BGW (Simulated evidence)',
        'Wykrywanie jednokierunkowych awarii DCI i rozbieżności ścieżek UDP/4789 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Porównanie `show nve vni` między `ALPHA-BGW-01` i `ALPHA-BGW-02` błyskawicznie wykrywa brakujący `30101` lub `50100`, a `show bfd neighbors` i `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` potwierdzają dwukierunkowy data plane.',
      comparisonTable: {
        title: 'Zdrowa asymetria Anycast vs patologiczna częściowa osiągalność',
        headers: ['Wzorzec', 'Obraz w Control Plane', 'Efekt w Data Plane', 'Przyczyna źródłowa i naprawa'],
        rows: [
          ['Wyjście przez BGW-01, powrót przez BGW-02', 'Oba BGW Up i zsynchronizowane', '100% sprawne (bezstanowy VXLAN)', 'Normalny Anycast ECMP; brak potrzeby zmian'],
          ['Brak VNI 30101 tylko na BGW-02', 'BGP Estab; VNI 30100 OK', '50% losowych strat w VNI 30101', 'Skonfiguruj VNI/VRF symetrycznie na BGW-02'],
          ['Jednokierunkowe włókno na Eth1/51', 'BGP utrzymuje się przez Eth1/52', '50% jednokierunkowych strat', 'Włącz BFD + UDLD; wyłącz uszkodzony port'],
          ['ISN ACL wycina UDP/4789 na Path-2', 'eBGP TCP/179 100% Established', 'TCP SYN przechodzi, dane VXLAN giną', 'Przepuść UDP/4789 i MTU 9216 na wszystkich ścieżkach ISN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VLAN 100 działa między lokalizacjami, ale VLAN 101 zawodzi dla ~50% zdalnych hostów',
          causes: [
            'Na `ALPHA-BGW-02` brakuje `member vni 30101` pod `interface nve1` (lub `vn-segment 30101` na `vlan 101`).',
            'Przez Anycast `10.100.100.1` węzeł `BETA-BGW-01` kieruje połowę ruchu VNI `30101` na `ALPHA-BGW-02`, który go odrzuca.'
          ],
          resolution: [
            'Porównaj `show nve vni` między `ALPHA-BGW-01` i `ALPHA-BGW-02`.',
            'Skonfiguruj `vlan 101 vn-segment 30101`, `evpn vni 30101 l2` i `member vni 30101` pod `nve1` na `ALPHA-BGW-02`.'
          ]
        },
        {
          symptom: 'Traceroute z DC-ALPHA do DC-BETA przechodzi jedną ścieżką ISN, a aplikacje VXLAN okresowo zrywają połączenia',
          causes: [
            'Pośredni firewall/router ISN na jednej ze ścieżek ECMP przepuszcza ICMP/TCP/179, lecz blokuje UDP/4789 lub duże pakiety.',
            'eBGP EVPN przez `ISN-RS-01/02` pozostaje `Established`, maskując częściowy blackhole data plane.'
          ],
          resolution: [
            'Wykonaj `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` oraz przechwyć ruch UDP/4789 przez `ethanalyzer` na `BETA-BGW-01`.',
            'Zweryfikuj ACL i CoPP na każdej ścieżce tranzytowej ISN pod kątem UDP/4789 i MTU 9216.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykrywanie asymetrii VNI i jednokierunkowych czarnych dziur',
        objectives: [
          'Udowodnić, że pominięcie jednego L2VNI na `ALPHA-BGW-02` psuje ~50% ruchu przy Anycast VIP',
          'Zweryfikować, jak `BFD` i kontrola parzystości `show nve vni` ujawniają ukryte usterki częściowe'
        ],
        steps: [
          'Wykonaj `show nve vni` na `ALPHA-BGW-01` i `ALPHA-BGW-02`, potwierdzając 100% zgodność VNI.',
          'W laboratorium usuń tymczasowo `member vni 30101` na `ALPHA-BGW-02`, przetestuj ruch z `DC-BETA` i zaobserwuj częściowe straty przy działającym VNI `30100`.',
          'Przywróć `member vni 30101` i potwierdź przejście `show bfd neighbors` + `ping 10.200.100.1 source loopback100 df-bit packet-size 1600`.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy asymetryczne przekazywanie — wyjście przez ALPHA-BGW-01 i powrót przez ALPHA-BGW-02 — jest problemem w Anycast EVPN Multi-Site?',
          a: 'B1-B2: Nie, zwykła asymetria Anycast jest normalna i działa bezbłędnie, ponieważ BGW nie przechowują stanowych tablic sesji TCP. Szczegóły Senior: Anycast BGW dzielą `Lo100` (`10.100.100.1`) między niezależnymi węzłami; lokalne Leafy hashują ruch wychodzący, a zdalne BGW — powrotny. Dopóki oba BGW mają identyczne VNI, VRF i łącza, asymetria jest nieszkodliwa. Pytanie uzupełniające: Kiedy asymetria jednak szkodzi? Gdy w ścieżce stoją stanowe firewalle lub jeden BGW nie ma VNI/trasy.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak `ALPHA-BGW-02` może popsuć 50% ruchu dla VNI 30101, gdy VNI 30100 i wszystkie sesje BGP wyglądają w 100% zdrowo?',
          a: 'B1-B2: Jeśli VNI 30101 skonfigurowano na `ALPHA-BGW-01`, ale zapomniano o nim na `ALPHA-BGW-02`, połowa pakietów na wspólny VIP zostanie odrzucona. Szczegóły Senior: `BETA-BGW-01` uczy się VNI `30101` z Next-Hop `10.100.100.1`. Ponieważ `ALPHA-BGW-02` też rozgłasza `10.100.100.1/32`, połowa strumieni VNI `30101` trafia na `ALPHA-BGW-02`, który odrzuca nieznany VNI. Pytanie uzupełniające: Jakie polecenie wykrywa to natychmiast? Porównanie `show nve vni` na wszystkich BGW w lokalizacji.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego BGP EVPN może pozostać `Established` z ISN-RS-01/02 nawet wtedy, gdy jednokierunkowe łącze DCI zrywa ruch danych VXLAN?',
          a: 'B1-B2: Ponieważ BGP działa po TCP/179 przez Route Serwery inną drogą niż bezpośrednie pakiety VXLAN między BGW. Szczegóły Senior: eBGP EVPN peeruje multihop między `Lo0` a `ISN-RS-01/02`, podczas gdy VXLAN UDP/4789 płynie bezpośrednio `10.100.100.1 <-> 10.200.100.1` przez ECMP w ISN. Jednokierunkowy światłowód lub filtr UDP/4789 na jednej ścieżce pozostawiają TCP/179 `Established`. Pytanie uzupełniające: Jak szybko wykryć jednokierunkową awarię DCI? Włączyć BFD na sąsiedztwach L3 DCI (oraz UDLD na łączach optycznych).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka kontrola architektoniczna zapobiega dryfowi konfiguracji VNI między Anycast BGW w produkcyjnych fabrykach EuroForge?',
          a: 'B1-B2: Zautomatyzowane szablony (np. NDFC lub walidacja CI/CD) gwarantują jednoczesne wdrożenie identycznych VNI i VRF na wszystkich BGW w ośrodku. Szczegóły Senior: Ręczny CLI łatwo pomija nowy L2VNI na jednym BGW, tworząc cichy blackhole na Anycast VIP. Deklaratywna automatyzacja NDFC Multi-Site oraz testy parytetu `show nve vni` + syntetyczne `ping df-bit` eliminują dryf. Pytanie uzupełniające: Co wpisać w każdy ręczny SOP zmiany? Porównanie `show nve vni` i `show vrf` parami między BGW.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 11. ms5d2c-bgw-misconfig-siteid-rt-nh
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-misconfig-siteid-rt-nh',
    {
      title: 'Помилки Site-ID, Route-Target, Underlay VIP і відсутнього PIP (BGP Established без придатних маршрутів)',
      designBrief:
        'Діагностуйте класичні збої «BGP Established без робочого пересилання EVPN»: колізії чи розбіжності site-id, невідповідність Route-Target між ASN, відсутні VIP/PIP в андерлеї та перезапис next-hop на ISN.',
      overview:
        'Найпідступніші помилки EVPN Multi-Site виникають, коли `show bgp l2vpn evpn summary` показує всі сесії `Established`, але міжмайданчиковий трафік не йде взагалі. Чотири типові помилки спричиняють стан «Established без придатних маршрутів»: (1) **колізія або розбіжність Site-ID** (однаковий `site-id 100` у `DC-ALPHA` і `DC-BETA` змушує BGW відкидати маршрути одне одного, а різний всередині сайту ламає DF), (2) **невідповідність Route-Target** (`route-target both auto` при різних ASN або забутий `evpn` у VRF), (3) **відсутня досяжність VIP/PIP в андерлеї** (`inaccessible` у BGP) і (4) **відсутній `next-hop-unchanged` на ISN-RS**.',
      keyConcepts: [
        {
          term: 'Колізія Site-ID (обидва сайти = 100) проти розбіжності всередині сайту (100 vs 101)',
          detail: 'Якщо `DC-ALPHA` і `DC-BETA` помилково мають однаковий `evpn multisite border-gateway 100`, захист від петель Multi-Site відкидає маршрути/BUM. Якщо ж `ALPHA-BGW-01` має `100`, а `ALPHA-BGW-02` — `101`, вони вважають один одного віддаленими сайтами й ламають координацію DF.'
        },
        {
          term: 'Невідповідність Route-Target і пропущене слово `evpn` на L3VNI VRF',
          detail: 'Якщо `DC-ALPHA` (`65100`) і `DC-BETA` (`65200`) використовують `route-target both auto`, експортовані RT різняться (`65100:VNI` проти `65200:VNI`), і маршрути відкидаються на імпорті. Так само пропуск `evpn` у `route-target both <RT> evpn` під `vrf context EF_PROD` блокує обмін Type-5 між майданчиками.'
        },
        {
          term: 'Відсутній VIP (Lo100) або PIP (Lo1) в RIB андерлею',
          detail: 'Сесії eBGP EVPN працюють через `Loopback0`, тому `summary` показує `Established`, навіть якщо `10.100.100.1/32` (VIP) або `10.100.1.201/32` (PIP при `dci-advertise-pip`) відсутні в глобальному RIB DCI. Віддалений BGW тримає NLRI як `(inaccessible)` і не інсталює у FIB.'
        },
        {
          term: 'Перезапис Next-Hop на ISN-RS і пропущений `send-community extended`',
          detail: 'Відсутність `next-hop-unchanged` на `ISN-RS-01/02` змінює EVPN Next-Hop на `10.99.0.11`, спрямовуючи VXLAN на Route Server без `nve1`. Пропуск `send-community extended` відрізає Route-Target і VXLAN encap-спільноти, через що BGW відкидає всі NLRI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дерево діагностики: BGP Established -> нульовий міжмайданчиковий трафік',
          detail: '4-крокова ізоляція першопричини:\n```\n  [BGP L2VPN EVPN Established, Zero Remote Routes Usable]\n     |-- 1. Route absent from `show bgp l2vpn evpn`? --> Check Route-Targets (auto across ASNs? missing `evpn`?)\n     |                                                  Check `send-community extended` on ISN-RS & BGWs\n     |-- 2. Route present, marked NOT best (`inaccessible`)? --> Check `show ip route <NH>` (missing VIP Lo100 or PIP Lo1!)\n     |-- 3. Route best, Next-Hop = 10.99.0.11 (ISN-RS)? --> Missing `next-hop-unchanged` on ISN-RS-01/02\n     |-- 4. Route/BUM dropped between sites? --> Check `show evpn multisite border-gateway` Site-ID uniqueness!\n```'
        },
        {
          title: 'Control Plane, Data Plane, відновлення та обмеження',
          detail: 'У всіх чотирьох випадках високорівневий моніторинг BGP бачить зелене `Established`, що затримує тріаж, якщо не перевіряти атрибути NLRI (`bestpath`, `next-hop`, `RT`, `Site-ID`). Обмеження: зміна `evpn multisite border-gateway <site-id>` на живому BGW скидає Multi-Site NVE і запускає повну ре-оригінацію — плануйте її у вікні змін.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змінюйте `evpn multisite border-gateway <site-id>` або Route-Target на активних BGW без відведення трафіку на партнера або погодженого вікна обслуговування. Зміна `site-id` розриває активні тунелі Multi-Site і скидає вибори DF на всіх L2VNI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Створіть `checkpoint pre-bgw-policy-fix` до правки RT, `next-hop-unchanged` чи експорту `Lo100`/`Lo1`. Застосовуйте `clear bgp l2vpn evpn <peer> soft in/out` замість жорсткого скидання сесії; у разі небажаного зникнення маршрутів відкочуйтеся через `rollback running-config checkpoint pre-bgw-policy-fix`.'
        }
      ],
      cliTitles: [
        'Інспекція недосяжних Next-Hop, втрачених Extended Communities і RT (Simulated evidence)',
        'Виправлення між-ASN RT, Extended Community та експорту VIP/PIP в андерлеї (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.100.51/32` переходить зі стану `(inaccessible)` або `10.99.0.11` у чинний `bestpath` через `10.100.100.1` (чи PIP `10.100.1.201`), а `show ip route vrf EF_PROD 10.10.100.51/32` інсталює маршрут у FIB `BETA-BGW-01`.',
      troubleshooting: [
        {
          symptom: 'show bgp l2vpn evpn summary показує Established на BETA-BGW-01, проте show bgp l2vpn evpn порожня для маршрутів DC-ALPHA',
          causes: [
            'Не збігаються Route-Target між сайтами (`65100:30100` проти `65200:30100` через `route-target both auto`) або забуто `send-community extended` на `ISN-RS-01`.',
            'На `ISN-RS-01` немає `retain route-target all` (оскільки RS не має локальних VRF/VNI, він відкидає всі EVPN-маршрути без цієї команди).'
          ],
          resolution: [
            'Додайте `retain route-target all` під `address-family l2vpn evpn` на `ISN-RS-01/02` та `send-community extended` на всіх EVPN-сусідах.',
            'Задайте узгоджені явні RT (наприклад, `65099:30100`, `65099:50100`) на BGW `DC-ALPHA` та `DC-BETA`.'
          ]
        },
        {
          symptom: 'Маршрути EVPN є в `show bgp l2vpn evpn` на BETA-BGW-01 із Next-Hop 10.100.1.201, але відсутні в `show ip route vrf EF_PROD`',
          causes: [
            'На `ALPHA-BGW-01` увімкнено `dci-advertise-pip` (Next-Hop `10.100.1.201`), але `10.100.1.201/32` відсутній у глобальному RIB `BETA-BGW-01`.',
            'BGP позначає шлях EVPN як `(inaccessible)` і не інсталює його у VRF `EF_PROD`.'
          ],
          resolution: [
            'Дозвольте `10.100.1.201/32` (і `.202/32`) у DCI IPv4 unicast prefix-list/IGP до `ISN-RS-01/02` та `DC-BETA`.',
            'Переконайтеся, що `show ip route 10.100.1.201/32` розвʼязується на `BETA-BGW-01`, після чого EVPN-маршрути одразу стають чинними.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика «BGP Established, нульовий трафік» шляхом інʼєкції помилок',
        objectives: [
          'Розпізнавати сигнатури `(inaccessible)`, перезапису Next-Hop на `ISN-RS` та відкидання RT у `show bgp l2vpn evpn`',
          'Перевірити дію `retain route-target all` і `send-community extended` на `ISN-RS-01`'
        ],
        steps: [
          'Зімітуйте вилучення `10.100.100.1/32` з експорту DCI IPv4 unicast і зафіксуйте `(inaccessible)` на `BETA-BGW-01` при `Established` у `summary`.',
          'Зімітуйте зняття `next-hop-unchanged` на `ISN-RS-01` і простежте підміну Next-Hop на `10.99.0.11`.',
          'Зімітуйте зняття `retain route-target all` на `ISN-RS-01` і підтвердьте відкидання EVPN NLRI на самому RS.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому `show bgp l2vpn evpn summary` лишається `Established`, навіть коли маршрут EVPN має недосяжний VIP або PIP next-hop?',
          a: 'B1-B2: Бо TCP-сесія BGP працює через `Loopback0`, яка може бути досяжною навіть тоді, коли `Lo100` VIP або `Lo1` PIP відсутні в маршрутизації. Деталі Senior: Піринг eBGP EVPN використовує `update-source loopback0`, тоді як EVPN NLRI несуть `Lo100` (`10.100.100.1`) чи `Lo1` (`10.100.1.201`) як Next-Hop. Якщо в андерлеї DCI забули оголосити VIP або PIP, BGP лишається `Established`, але позначає маршрути `(inaccessible)`. Уточнення: Яка команда це показує? `show bgp l2vpn evpn <prefix>`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому команда `retain route-target all` обовʼязкова на `ISN-RS-01/02` в архітектурі EVPN Multi-Site?',
          a: 'B1-B2: Бо Route Server не мають локально налаштованих VRF або VNI орендарів, тож BGP відкине всі маршрути EVPN без цієї команди. Деталі Senior: Типово BGP-спікер із `address-family l2vpn evpn` фільтрує вхідні маршрути, якщо їхній Route-Target не збігається з жодним локальним VRF чи L2VNI. Оскільки `ISN-RS-01/02` не містять VRF орендарів, без `retain route-target all` вони тихо дропають усі маршрути BGW. Уточнення: Які ще дві опції потрібні на `ISN-RS`? `next-hop-unchanged` і `send-community extended`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що зламається, якщо DC-ALPHA має `site-id 100` і DC-BETA помилково теж налаштує `evpn multisite border-gateway 100`?',
          a: 'B1-B2: Обидва дата-центри вирішать, що належать одному майданчику, через що відкидатимуть маршрути й ламатимуть BUM між собою. Деталі Senior: EVPN Multi-Site спирається на унікальні `site-id` на кожну фабрику (`100` проти `200`) для запобігання петлям, розділення сайтів і DF/split-horizon. Дублювання `site-id 100` зриває приймання віддалених маршрутів та ізоляцію BUM, а розбіжність всередині `DC-ALPHA` (`100` vs `101`) руйнує координацію DF. Уточнення: Чи можна змінити `site-id` без переривання? Ні, це скидає стан Multi-Site.',
          difficulty: 'Senior'
        },
        {
          q: 'Ви налаштували `vrf context EF_PROD` із `route-target both 65099:50100` на обох сайтах, але IP-префікси Type-5 усе одно не проходять через Multi-Site. Якого слова бракує?',
          a: 'B1-B2: Бракує ключового слова `evpn` (`route-target both 65099:50100 evpn`) під IPv4 address-family VRF. Деталі Senior: У NX-OS команда `route-target both 65099:50100` діє лише для класичного VPNv4, а не для EVPN Type-5. Без `evpn` BGP не додає `65099:50100` до ре-оригінованих маршрутів L3VNI Type-5 — локальний обмін може працювати через локальні авто-RT, а міжмайданчиковий імпорт Type-5 тихо падає. Уточнення: Як перевірити RT на Type-5? `show bgp l2vpn evpn <prefix>` (`Extended Community: RT:...`).',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Błędy Site-ID, Route-Target, Underlay VIP oraz brakującego PIP (BGP Established bez użytecznych tras)',
      designBrief:
        'Zdiagnozuj klasyczne awarie „BGP Established bez przekazywania EVPN”: kolizje lub rozbieżności site-id, niezgodność Route-Target między ASN, brakujące VIP/PIP w underlay oraz nadpisywanie next-hopa na ISN.',
      overview:
        'Najbardziej zwodnicze usterki EVPN Multi-Site występują wtedy, gdy `show bgp l2vpn evpn summary` wykazuje wszystkie sesje `Established`, a mimo to nie przechodzi żaden ruch międzylokalizacyjny. Cztery błędy konfiguracji powodują stan „Established bez użytecznych tras”: (1) **kolizja lub rozbieżność Site-ID** (ten sam `site-id 100` w `DC-ALPHA` i `DC-BETA` blokuje wymianę, a różny wewnątrz ośrodka psuje DF), (2) **niezgodność Route-Target** (`route-target both auto` przy różnych ASN lub pominięte słowo `evpn` w VRF), (3) **brak osiągalności VIP/PIP w underlay** (`inaccessible` w BGP) oraz (4) **brak `next-hop-unchanged` na ISN-RS**.',
      keyConcepts: [
        {
          term: 'Kolizja Site-ID (oba ośrodki = 100) vs rozbieżność wewnątrz ośrodka (100 vs 101)',
          detail: 'Jeśli `DC-ALPHA` i `DC-BETA` omyłkowo ustawią identyczny `evpn multisite border-gateway 100`, mechanizmy przeciw pętlom Multi-Site odrzucą zdalne trasy/BUM. Jeśli zaś `ALPHA-BGW-01` ma `100`, a `ALPHA-BGW-02` ma `101`, traktują się jak zdalne ośrodki i psują koordynację DF.'
        },
        {
          term: 'Niezgodność Route-Target i brak słowa kluczowego `evpn` w L3VNI VRF',
          detail: 'Gdy `DC-ALPHA` (`65100`) i `DC-BETA` (`65200`) używają `route-target both auto`, eksportowane RT są różne (`65100:VNI` vs `65200:VNI`) i trasy są odrzucane na imporcie. Podobnie pominięcie `evpn` w `route-target both <RT> evpn` pod `vrf context EF_PROD` blokuje wymianę Type-5 między ośrodkami.'
        },
        {
          term: 'Brakujący VIP (Lo100) lub PIP (Lo1) w RIB underlay',
          detail: 'Sesje eBGP EVPN działają po `Loopback0`, więc `summary` pokazuje `Established`, nawet jeśli `10.100.100.1/32` (VIP) lub `10.100.1.201/32` (PIP przy `dci-advertise-pip`) brakuje w globalnym RIB DCI. Zdalny BGW oznacza NLRI jako `(inaccessible)` i nie instaluje ich w FIB.'
        },
        {
          term: 'Nadpisanie Next-Hop na ISN-RS i brak `send-community extended`',
          detail: 'Brak `next-hop-unchanged` na `ISN-RS-01/02` nadpisuje EVPN Next-Hop adresem `10.99.0.11`, kierując ruch VXLAN na Route Server bez `nve1`. Brak `send-community extended` obcina Route-Target i społeczności enkapsulacji VXLAN, przez co BGW odrzuca wszystkie NLRI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Drzewo diagnostyczne: BGP Established -> zero ruchu między lokalizacjami',
          detail: '4-stopniowa izolacja przyczyny źródłowej:\n```\n  [BGP L2VPN EVPN Established, Zero Remote Routes Usable]\n     |-- 1. Route absent from `show bgp l2vpn evpn`? --> Check Route-Targets (auto across ASNs? missing `evpn`?)\n     |                                                  Check `send-community extended` on ISN-RS & BGWs\n     |-- 2. Route present, marked NOT best (`inaccessible`)? --> Check `show ip route <NH>` (missing VIP Lo100 or PIP Lo1!)\n     |-- 3. Route best, Next-Hop = 10.99.0.11 (ISN-RS)? --> Missing `next-hop-unchanged` on ISN-RS-01/02\n     |-- 4. Route/BUM dropped between sites? --> Check `show evpn multisite border-gateway` Site-ID uniqueness!\n```'
        },
        {
          title: 'Control Plane, Data Plane, odtwarzanie i ograniczenia',
          detail: 'We wszystkich czterech usterkach ogólny monitoring BGP widzi zielone `Established`, co opóźnia reakcję bez inspekcji atrybutów NLRI (`bestpath`, `next-hop`, `RT`, `Site-ID`). Ograniczenie: zmiana `evpn multisite border-gateway <site-id>` na żywym BGW zrywa stan Multi-Site NVE i wyzwala pełną re-oryginację — planuj ją w oknie serwisowym.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zmieniaj `evpn multisite border-gateway <site-id>` ani Route-Targetów na produkcyjnych BGW bez odciążenia ruchu na partnera lub zatwierdzonego okna zmian. Zmiana `site-id` zrywa aktywne tunele Multi-Site i resetuje wybory DF na wszystkich rozciągniętych L2VNI.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Utwórz `checkpoint pre-bgw-policy-fix` przed korektą RT, `next-hop-unchanged` czy eksportu `Lo100`/`Lo1`. Stosuj `clear bgp l2vpn evpn <peer> soft in/out` zamiast twardego resetu sesji; w razie niepożądanego zniknięcia tras wycofaj zmiany przez `rollback running-config checkpoint pre-bgw-policy-fix`.'
        }
      ],
      cliTitles: [
        'Inspekcja nieosiągalnych Next-Hopów, brakujących Extended Communities i RT (Simulated evidence)',
        'Korekta między-ASN RT, Extended Community oraz eksportu VIP/PIP w underlay (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.100.51/32` przechodzi ze stanu `(inaccessible)` lub `10.99.0.11` w poprawny `bestpath` przez `10.100.100.1` (lub PIP `10.100.1.201`), a `show ip route vrf EF_PROD 10.10.100.51/32` instaluje trasę w FIB `BETA-BGW-01`.',
      troubleshooting: [
        {
          symptom: 'show bgp l2vpn evpn summary pokazuje Established na BETA-BGW-01, ale show bgp l2vpn evpn jest puste dla tras z DC-ALPHA',
          causes: [
            'Niezgodne Route-Targety między ośrodkami (`65100:30100` vs `65200:30100` przez `route-target both auto`) lub pominięto `send-community extended` na `ISN-RS-01`.',
            'Brak `retain route-target all` na `ISN-RS-01` (ponieważ RS nie ma lokalnych VRF/VNI, odrzuca wszystkie trasy EVPN bez tej komendy).'
          ],
          resolution: [
            'Skonfiguruj `retain route-target all` pod `address-family l2vpn evpn` na `ISN-RS-01/02` oraz `send-community extended` na wszystkich sąsiadach EVPN.',
            'Skonfiguruj zgodne jawne RT (np. `65099:30100`, `65099:50100`) na BGW `DC-ALPHA` i `DC-BETA`.'
          ]
        },
        {
          symptom: 'Trasy EVPN widnieją w `show bgp l2vpn evpn` na BETA-BGW-01 z Next-Hop 10.100.1.201, ale brakuje ich w `show ip route vrf EF_PROD`',
          causes: [
            '`ALPHA-BGW-01` ma włączone `dci-advertise-pip` (Next-Hop `10.100.1.201`), ale `10.100.1.201/32` brakuje w globalnym RIB `BETA-BGW-01`.',
            'BGP oznacza ścieżkę EVPN jako `(inaccessible)` i nie instaluje jej w VRF `EF_PROD`.'
          ],
          resolution: [
            'Przepuść `10.100.1.201/32` (i `.202/32`) w prefix-liście/IGP IPv4 unicast DCI do `ISN-RS-01/02` i `DC-BETA`.',
            'Potwierdź, że `show ip route 10.100.1.201/32` rozwiązuje się na `BETA-BGW-01`, po czym trasy EVPN natychmiast staną się ważne.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Triage awarii „BGP Established, brak ruchu” przez wstrzykiwanie błędów',
        objectives: [
          'Rozpoznawać sygnatury `(inaccessible)`, nadpisania Next-Hop na `ISN-RS` i odrzucania RT w `show bgp l2vpn evpn`',
          'Zweryfikować działanie `retain route-target all` i `send-community extended` na `ISN-RS-01`'
        ],
        steps: [
          'Zasymuluj usunięcie `10.100.100.1/32` z rozgłoszeń DCI IPv4 unicast i zaobserwuj `(inaccessible)` na `BETA-BGW-01` przy stanie `Established` w `summary`.',
          'Zasymuluj usunięcie `next-hop-unchanged` na `ISN-RS-01` i zaobserwuj zmianę Next-Hop na `10.99.0.11`.',
          'Zasymuluj usunięcie `retain route-target all` na `ISN-RS-01` i potwierdź odrzucanie NLRI EVPN przez sam RS.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego `show bgp l2vpn evpn summary` pozostaje `Established` nawet wtedy, gdy trasa EVPN ma nieosiągalny VIP lub PIP next-hop?',
          a: 'B1-B2: Ponieważ sesja TCP BGP działa po `Loopback0`, który może być osiągalny nawet przy braku `Lo100` VIP lub `Lo1` PIP w routingu. Szczegóły Senior: Peerowanie eBGP EVPN używa `update-source loopback0`, natomiast NLRI EVPN niosą `Lo100` (`10.100.100.1`) lub `Lo1` (`10.100.1.201`) jako BGP Next-Hop. Jeśli w underlay DCI zabraknie rozgłoszenia VIP lub PIP, BGP pozostaje `Established`, oznaczając trasy jako `(inaccessible)`. Pytanie uzupełniające: Jakim poleceniem to wykryć? `show bgp l2vpn evpn <prefix>`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego polecenie `retain route-target all` jest obowiązkowe na `ISN-RS-01/02` w architekturze EVPN Multi-Site?',
          a: 'B1-B2: Ponieważ Route Serwery nie mają lokalnie skonfigurowanych VRF ani VNI najemców, więc BGP odrzuci wszystkie trasy EVPN bez tej komendy. Szczegóły Senior: Domyślnie węzeł BGP z `address-family l2vpn evpn` filtruje przychodzące trasy, jeśli ich Route-Target nie pasuje do żadnego lokalnego VRF lub L2VNI. Ponieważ `ISN-RS-01/02` nie mają VRF najemców, bez `retain route-target all` po cichu porzucają każdą trasę BGW. Pytanie uzupełniające: Jakie dwie inne opcje muszą mieć `ISN-RS`? `next-hop-unchanged` i `send-community extended`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się zepsuje, jeśli DC-ALPHA ma `site-id 100`, a DC-BETA omyłkowo też skonfiguruje `evpn multisite border-gateway 100`?',
          a: 'B1-B2: Oba centra danych uznają, że należą do jednej lokalizacji, przez co odrzucą swoje trasy i popsują ruch BUM między sobą. Szczegóły Senior: EVPN Multi-Site polega na unikalnych `site-id` per fabryka (`100` vs `200`) dla ochrony przed pętlami, separacji lokalizacji i DF/split-horizon. Zduplikowany `site-id 100` blokuje akceptację zdalnych tras i izolację BUM, a rozbieżność wewnątrz `DC-ALPHA` (`100` vs `101`) psuje koordynację DF. Pytanie uzupełniające: Czy `site-id` można zmienić bezprzerwowo? Nie, zmiana resetuje stan Multi-Site.',
          difficulty: 'Senior'
        },
        {
          q: 'Konfigurujesz `vrf context EF_PROD` z `route-target both 65099:50100` w obu ośrodkach, a mimo to prefiksy IP Type-5 nie wymieniają się przez Multi-Site. Jakiego słowa brakuje?',
          a: 'B1-B2: Brakuje słowa kluczowego `evpn` (`route-target both 65099:50100 evpn`) pod rodziną adresów IPv4 w VRF. Szczegóły Senior: W NX-OS `route-target both 65099:50100` dotyczy tylko klasycznego VPNv4, a nie EVPN Type-5. Bez `evpn` BGP nie dołącza `65099:50100` do re-oryginowanych tras L3VNI Type-5 — lokalny VRF może działać na lokalnych auto-RT, lecz import Type-5 między ośrodkami po cichu zawodzi. Pytanie uzupełniające: Jak sprawdzić dołączone RT na Type-5? `show bgp l2vpn evpn <prefix>` (`Extended Community: RT:...`).',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 12. ms5d2c-bgw-validation-recovery-playbook
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-bgw-validation-recovery-playbook',
    {
      title: 'Комплексна виробнича перевірка BGW (show nve interface nve1 detail, show nve multisite *) та умовні межі результатів',
      designBrief:
        'Зберіть єдиний плейбук виробничої верифікації й відновлення BGW, що поєднує перевірки NVE Multi-Site, link-tracking, EVPN NLRI, DF і data plane з явним фіксуванням умовних меж платформи, релізу й таймерів.',
      overview:
        'Готовність EVPN Multi-Site Border Gateway до промислової експлуатації вимагає доведення працездатності **чотирьох рівнів одночасно**: (1) **фізика й андерлей** (`fabric-links`, `dci-links`, BFD, MTU 9216, `Lo0`/`Lo1`/`Lo100` у RIB), (2) **стан NVE та Multi-Site** (`show nve interface nve1 detail`, `show evpn multisite border-gateway`, паритет `show nve vni` і DF), (3) **control plane EVPN** (`show bgp l2vpn evpn summary`, доступні Next-Hop, Type-2/3/5 + `l2route`) і (4) **data plane** (`ping df-bit` jumbo, тести VRF, лічильники UDP/4789/CloudSec). Принципово важливо не заявляти універсальних чисел збіжності без привʼязки до **релізу NX-OS 10.4(x), ASIC і профілю таймерів**.',
      keyConcepts: [
        {
          term: 'Рівні 1–2: перевірка NVE та Multi-Site Tracking',
          detail: 'Команди `show evpn multisite border-gateway`, `show nve interface nve1 detail`, `show nve multisite dci-links` і `show nve multisite fabric-links` мають виконуватися на **кожному** BGW (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`) із перевіркою `Site ID`, паритету `dci-advertise-pip` і відсутності завислого `delay-restore`.'
        },
        {
          term: 'Рівень 3: паритет VNI, DF та перевірка EVPN NLRI між BGW',
          detail: 'Звіряйте паритет `show nve vni` між парою BGW, єдиного `Multi-Site DF` у `show nve vni <vni> detail`, відсутність `(inaccessible)` у `show bgp l2vpn evpn` та наявність маршрутів у `show l2route evpn mac-ip all` і `show ip route vrf EF_PROD`.'
        },
        {
          term: 'Рівень 4: перевірка Data Plane та шифрування',
          detail: 'Статус `Established` у control plane не гарантує проходження трафіку. Підтверджуйте передачу через `ping <remote-VIP/PIP> source <local-VIP/PIP> df-bit packet-size 1600`, проби орендаря (`ping vrf EF_PROD`) та `show tunnel-encryption info global` / `policy` за наявності CloudSec.'
        },
        {
          term: 'Явні умовні межі результатів (Платформа / Реліз / Таймери)',
          detail: 'Фіксуйте залежності у кожному MOP: (а) **Платформа/ASIC** (N9300-EX/FX/FX2/FX3/GX/H1/H2R проти N9800 X9836DM-A у 10.4(3)F+) задає межі CloudSec, Dual-RD і масштабу; (б) **мінорний реліз NX-OS 10.4** визначає IPv6 Multi-Site underlay (10.4(3)F+) та Asymmetric VNI; (в) **таймери** (`delay-restore`, BFD, BGP Hold, `debounce`) визначають час перемикання.'
        }
      ],
      architectureDetails: [
        {
          title: '4-рівнева послідовність виробничого приймання BGW',
          detail: 'Ворота перевірки Runbook:\n```\n  [Gate 1: Underlay & Tracking]  --> fabric-links UP | dci-links UP | BFD UP | Lo0/Lo1/Lo100 in RIB | MTU 9216\n  [Gate 2: NVE & Multi-Site]     --> site-id match | PIP/VIP match | Delay-restore inactive | VNI parity 100%\n  [Gate 3: BGP EVPN & L2Route]   --> iBGP + eBGP Estab | Next-Hops accessible | 1 DF/VNI | L2Route + VRF RIB\n  [Gate 4: Data-Plane & Failover]--> DF-bit jumbo ping PASS | Single-BGW drain PASS | Recovery sequence PASS\n```'
        },
        {
          title: 'Матриця умовних меж та плейбук відновлення',
          detail: 'Ніколи не приймайте Multi-Site лише за статичними перевірками. Проводьте контрольований тест **drain одного BGW** (`ALPHA-BGW-01`) та **втрати одного DCI-лінка** під час введення в дію, фіксуючи фактичний час перемикання поряд із точними таймерами `delay-restore`, `bfd` і `bgp`. При інциденті дійте послідовно: ізолюйте підозрілий BGW -> стабілізуйте живий BGW -> усуньте корінь збою -> пройдіть Ворота 1–4 перед поверненням.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте руйнівні тренування відмови (`shutdown` усіх DCI-лінків або скидання BGP) поза погодженим вікном обслуговування й не закривайте зміну Multi-Site лише за виводом `show bgp l2vpn evpn summary` без `show nve multisite *`, звірки `show nve vni` і jumbo `df-bit` пінгів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Привʼязуйте кожен MOP змін Multi-Site до попереднього `checkpoint pre-ms-validation` на всіх чотирьох BGW (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`) та обох `ISN-RS-01/02`. Якщо будь-які Ворота 1–4 не пройдено, спершу ізолюйте змінений BGW, виконайте `rollback running-config checkpoint pre-ms-validation` і повторіть повну перевірку.'
        }
      ],
      cliTitles: [
        'Повний набір команд виробничої верифікації BGW (Simulated evidence)',
        'Аудит Data-Plane Jumbo, BFD та Multi-Site DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Усі чотири ворота перевірки проходять чисто — `show nve multisite fabric-links` та `dci-links` показують `Up`, `show nve interface nve1 detail` підтверджує `Multi-Site State: Up`, `show nve vni` збігається на 100% на `ALPHA-BGW-01/02`, `show bgp l2vpn evpn` не має `(inaccessible)`, а `df-bit` jumbo-пінги проходять без втрат.',
      comparisonTable: {
        title: 'Умовні межі результатів залежно від змінних NX-OS 10.4(x)',
        headers: ['Дизайнерський / операційний результат', 'Керівна змінна', 'Приклад умовної межі'],
        rows: [
          ['Шифрування DCI CloudSec', 'ASIC платформи + режим BGW + PIP', 'Потрібен Anycast BGW + `dci-advertise-pip` + сумісні -FX/-FX2/-FX3/-GX'],
          ['IPv6 Multi-Site Underlay', 'Мінорний реліз NX-OS 10.4 + режим BGW', 'Підтримка з 10.4(3)F+ на Anycast BGW (`/128` IPv6 only); без підтримки на vPC BGW multicast'],
          ['Час повернення BGW в роботу', '`delay-restore` + масштаб BGP', 'Типово 300 с (або налаштовано); значення менше за збіжність BGP EVPN викликає втрати'],
          ['Швидкість виявлення непрямого збою DCI', 'Таймери BFD + BGP Hold', '`dci-tracking` бачить лише локальний лінк; віддалені хопи покладаються на BFD (`interval * multiplier`)'],
          ['ECMP через DCI при PIP', 'BGP `maximum-paths` + Dual-RD', 'Потрібно `maximum-paths` >= кількості BGW + Dual-RD/окремі RD на `ISN-RS`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Перевірка після зміни пройшла `show bgp l2vpn evpn summary`, але при перемиканні продакшну міжмайданчикові додатки втрачають трафік',
          causes: [
            'Перевірили лише стан пірів BGP (`Gate 3 summary`) і пропустили `show nve multisite *`, звірку `show nve vni` між BGW та jumbo `df-bit` (`Gate 4`).',
            'Пропущений VNI на `ALPHA-BGW-02` або провайдерський ліміт MTU 1500 байт лишилися невидимими для keepalive TCP/179.'
          ],
          resolution: [
            'Зробіть обовʼязковими всі чотири ворота перевірки (`Gate 1`–`Gate 4`), включно зі звіркою `show nve vni` та `df-bit` jumbo-пінгами.',
            'Додайте наскрізну пробу в VRF орендаря (`ping vrf EF_PROD`) між майданчиками.'
          ]
        },
        {
          symptom: 'Після інциденту лінки `Eth1/51-52` піднялися, але BGW лишається виключеним із DCI-пересилання довше очікуваного',
          causes: [
            'Оператори очікували миттєвого повернення й не врахували активний `delay-restore` (типово 300 с) під `evpn multisite border-gateway`.',
            'Або один із лінків `fabric-tracking`/`dci-tracking` усе ще в Down, будучи єдиним відстежуваним портом.'
          ],
          resolution: [
            'Перевірте `show nve interface nve1 detail`, `show nve multisite fabric-links` та `show nve multisite dci-links`, щоб відрізнити штатний відлік `delay-restore` від активного збою.',
            'Не перезавантажуйте порти посеред відліку; дочекайтеся завершення `delay-restore` після підтвердження збіжності BGP EVPN.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання 4-етапного виробничого SOP верифікації EuroForge BGW',
        objectives: [
          'Виконати та інтерпретувати всі команди Воріт 1–4 на `ALPHA-BGW-01` і `ALPHA-BGW-02`',
          'Задокументувати умовні межі платформи, релізу та таймерів для акта приймання EuroForge'
        ],
        steps: [
          'Запустіть команди Воріт 1 і 2 (`show evpn multisite border-gateway`, `show nve interface nve1 detail`, `show nve multisite *`, `show nve vni`) на обох BGW DC-ALPHA й звірте результати.',
          'Запустіть команди Воріт 3 (`show bgp l2vpn evpn`, `show l2route evpn mac-ip all`, `show ip route vrf EF_PROD`), підтвердивши відсутність `(inaccessible)`.',
          'Запустіть Ворота 4 (`df-bit` jumbo ping + ping у VRF орендаря) та запишіть активні таймери `delay-restore` і BFD у runbook EuroForge.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому однієї команди `show bgp l2vpn evpn summary` ніколи не достатньо для визнання Border Gateway працездатним?',
          a: 'B1-B2: BGP може показувати `Established` навіть тоді, коли пакети VXLAN губляться через відсутні VNI, недосяжні VIP або ліміт MTU. Деталі Senior: `Established` підтверджує лише TCP/179 на `Lo0`, але не перевіряє досяжність `Lo100`/`Lo1` (`(inaccessible)`), стан `nve1` Multi-Site `Up`, паритет `show nve vni` між BGW, вибори DF чи проходження jumbo UDP/4789 (`df-bit` ping). Уточнення: Які чотири групи команд є мінімальним стандартом? `show nve interface nve1 detail`, `show nve multisite *`, `show bgp l2vpn evpn` і `ping df-bit`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яку критичну інформацію дає `show nve interface nve1 detail` на Multi-Site BGW, чого не видно в `show nve vni`?',
          a: 'B1-B2: Вона показує локальний PIP (`Lo1`), Multi-Site VIP (`Lo100`), операційний статус Multi-Site та активний зворотний відлік `delay-restore`. Деталі Senior: Тоді як `show nve vni` виводить статус окремих VNI та DF, `show nve interface nve1 detail` розкриває здоровʼя глобальних привʼязок NVE (`Source-Interface` проти `Multi-Site Border-Gateway Interface`), первинний/вторинний IP і стан `delay-restore` після відновлення трекінгу. Уточнення: Які команди пояснюють, *чому* Multi-Site впав? `show nve multisite dci-links` і `fabric-links`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як інженер рівня Senior має формулювати залежності платформи, релізу та таймерів у runbook перевірки Multi-Site?',
          a: 'B1-B2: Явно привʼязувати очікувані результати до конкретної моделі обладнання, релізу NX-OS і налаштованих таймерів замість обіцянок універсальної поведінки. Деталі Senior: Підтримка CloudSec, IPv6 Multi-Site underlay (10.4(3)F+), Anycast на N9800, поведінка Dual-RD і реальний час збіжності (`delay-restore`, BFD, BGP Hold) суттєво різняться між ASIC Nexus 9000 та релізами 10.4(x). Уточнення: Що буде, якщо скопіювати MOP для 9336C-FX2 CloudSec на пару vPC BGW? Валідація CloudSec провалиться.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час активного інциденту P1, коли звʼязок між DC-ALPHA та DC-BETA зникає уривчасто, опишіть ваш 3-хвилинний план локалізації та ізоляції BGW.',
          a: 'B1-B2: Спершу перевірте лінки трекінгу та стан NVE, далі next-hop BGP і паритет VNI, а потім jumbo data-plane тести для ізоляції проблемного BGW. Деталі Senior: (1) Виконайте `show nve multisite fabric-links/dci-links` і `show nve interface nve1 detail` на обох `ALPHA-BGW-01/02`, щоб виключити трекінг або `delay-restore`; (2) порівняйте `show nve vni` між парою та перевірте `show bgp l2vpn evpn` на `(inaccessible)` чи перезапис `ISN-RS`; (3) перевірте `show bfd neighbors`, `counters errors` і `ping <remote-VIP> source loopback100 df-bit packet-size 1600`, після чого виведіть несправний BGW на здорового партнера перед ремонтом. Уточнення: Як безпечно повернути BGW? Пройти Ворота 1–3 і дочекатися `delay-restore`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Kompleksowa weryfikacja produkcyjna BGW (show nve interface nve1 detail, show nve multisite *) i warunkowe granice wyników',
      designBrief:
        'Zbuduj produkcyjny playbook weryfikacji i odtwarzania BGW łączący kontrole NVE Multi-Site, link-tracking, EVPN NLRI, DF oraz data plane z jawnym określeniem granic warunkowych platformy, wydania i timerów.',
      overview:
        'Gotowość produkcyjna bram EVPN Multi-Site Border Gateway wymaga udowodnienia poprawności **czterech warstw jednocześnie**: (1) **fizyki i underlay** (`fabric-links`, `dci-links`, BFD, MTU 9216, `Lo0`/`Lo1`/`Lo100` w RIB), (2) **stanu NVE i Multi-Site** (`show nve interface nve1 detail`, `show evpn multisite border-gateway`, parytet `show nve vni` i DF), (3) **control plane EVPN** (`show bgp l2vpn evpn summary`, osiągalne Next-Hopy, Type-2/3/5 + `l2route`) oraz (4) **data plane** (`ping df-bit` jumbo, testy VRF, liczniki UDP/4789/CloudSec). Zasadnicze znaczenie ma niepodawanie uniwersalnych czasów zbieżności bez powiązania z **wydaniem NX-OS 10.4(x), układem ASIC i profilem timerów**.',
      keyConcepts: [
        {
          term: 'Warstwy 1–2: weryfikacja NVE i Multi-Site Tracking',
          detail: 'Polecenia `show evpn multisite border-gateway`, `show nve interface nve1 detail`, `show nve multisite dci-links` i `show nve multisite fabric-links` muszą być sprawdzone na **każdym** BGW (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`) wraz ze zgodnością `Site ID`, `dci-advertise-pip` i brakiem zablokowanego `delay-restore`.'
        },
        {
          term: 'Warstwa 3: parytet VNI, DF i kontrola EVPN NLRI między BGW',
          detail: 'Zweryfikuj identyczność `show nve vni` na parze BGW, pojedynczego `Multi-Site DF` w `show nve vni <vni> detail`, brak `(inaccessible)` w `show bgp l2vpn evpn` oraz wpisy w `show l2route evpn mac-ip all` i `show ip route vrf EF_PROD`.'
        },
        {
          term: 'Warstwa 4: weryfikacja Data Plane i szyfrowania',
          detail: 'Status `Established` w control plane nigdy nie gwarantuje przekazywania pakietów. Potwierdzaj ruch testem `ping <remote-VIP/PIP> source <local-VIP/PIP> df-bit packet-size 1600`, sondami VRF najemcy (`ping vrf EF_PROD`) oraz `show tunnel-encryption info global` / `policy` przy aktywnym CloudSec.'
        },
        {
          term: 'Jawne warunkowe granice wyników (Platforma / Wydanie / Timery)',
          detail: 'Dokumentuj zależności w każdym MOP: (a) **Platforma/ASIC** (N9300-EX/FX/FX2/FX3/GX/H1/H2R vs N9800 X9836DM-A w 10.4(3)F+) wyznacza obsługę CloudSec, Dual-RD i skalę; (b) **wydanie podrzędne NX-OS 10.4** określa IPv6 Multi-Site underlay (10.4(3)F+) i Asymmetric VNI; (c) **timery** (`delay-restore`, BFD, BGP Hold, `debounce`) wyznaczają czas przełączenia.'
        }
      ],
      architectureDetails: [
        {
          title: '4-warstwowa sekwencja odbioru produkcyjnego BGW',
          detail: 'Bramki odbioru Runbooka:\n```\n  [Gate 1: Underlay & Tracking]  --> fabric-links UP | dci-links UP | BFD UP | Lo0/Lo1/Lo100 in RIB | MTU 9216\n  [Gate 2: NVE & Multi-Site]     --> site-id match | PIP/VIP match | Delay-restore inactive | VNI parity 100%\n  [Gate 3: BGP EVPN & L2Route]   --> iBGP + eBGP Estab | Next-Hops accessible | 1 DF/VNI | L2Route + VRF RIB\n  [Gate 4: Data-Plane & Failover]--> DF-bit jumbo ping PASS | Single-BGW drain PASS | Recovery sequence PASS\n```'
        },
        {
          title: 'Macierz granic warunkowych i playbook odtwarzania',
          detail: 'Nigdy nie odbieraj Multi-Site wyłącznie na podstawie testów statycznych. Przeprowadź kontrolowany test **odciążenia jednego BGW** (`ALPHA-BGW-01`) oraz **utraty jednego łącza DCI** podczas uruchomienia, zapisując zmierzony czas failover obok dokładnych timerów `delay-restore`, `bfd` i `bgp`. Podczas awarii działaj kolejno: odizoluj podejrzany BGW -> ustabilizuj sprawny BGW -> usuń przyczynę -> zalicz Bramki 1–4 przed powrotem.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wykonuj destrukcyjnych testów awarii (`shutdown` wszystkich łączy DCI lub resetów BGP) poza zatwierdzonym oknem serwisowym i nie zamykaj wdrożenia Multi-Site wyłącznie na bazie `show bgp l2vpn evpn summary` bez `show nve multisite *`, porównania `show nve vni` oraz pingów jumbo `df-bit`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Powiąż każdy MOP zmian Multi-Site z wcześniejszym `checkpoint pre-ms-validation` na wszystkich czterech BGW (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`) i obu `ISN-RS-01/02`. Jeśli jakakolwiek z Bramek 1–4 zawiedzie, najpierw odizoluj zmieniany BGW, wykonaj `rollback running-config checkpoint pre-ms-validation` i powtórz pełną walidację Bramek 1–4.'
        }
      ],
      cliTitles: [
        'Kompletny zestaw poleceń produkcyjnej weryfikacji BGW (Simulated evidence)',
        'Audyt Data-Plane Jumbo, BFD oraz Multi-Site DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Wszystkie cztery bramki przechodzą czysto — `show nve multisite fabric-links` i `dci-links` pokazują `Up`, `show nve interface nve1 detail` potwierdza `Multi-Site State: Up`, `show nve vni` zgadza się w 100% na `ALPHA-BGW-01/02`, `show bgp l2vpn evpn` nie ma `(inaccessible)`, a pingi jumbo `df-bit` przechodzą bez strat.',
      comparisonTable: {
        title: 'Warunkowe granice wyników w zależności od zmiennych NX-OS 10.4(x)',
        headers: ['Wynik projektowy / operacyjny', 'Zmienna sterująca', 'Przykładowa granica warunkowa'],
        rows: [
          ['Szyfrowanie DCI CloudSec', 'ASIC platformy + tryb BGW + PIP', 'Wymaga Anycast BGW + `dci-advertise-pip` + zgodnych -FX/-FX2/-FX3/-GX'],
          ['IPv6 Multi-Site Underlay', 'Wydanie NX-OS 10.4 + tryb BGW', 'Wspierane od 10.4(3)F+ na Anycast BGW (tylko `/128` IPv6); brak wsparcia na vPC BGW multicast'],
          ['Czas powrotu BGW do pracy', '`delay-restore` + skala BGP', 'Domyślnie 300 s (lub dostrojony); wartość poniżej zbieżności BGP EVPN powoduje straty'],
          ['Szybkość wykrycia pośredniej awarii DCI', 'Timery BFD + BGP Hold', '`dci-tracking` widzi tylko lokalne łącze; zdalne skoki zależą od BFD (`interval * multiplier`)'],
          ['ECMP przez DCI przy PIP', 'BGP `maximum-paths` + Dual-RD', 'Wymaga `maximum-paths` >= liczbie BGW + Dual-RD/odrębnych RD na `ISN-RS`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Odbiór po zmianie zaliczył `show bgp l2vpn evpn summary`, ale po przełączeniu produkcji aplikacje między lokalizacjami tracą ruch',
          causes: [
            'Sprawdzono jedynie stan sąsiadów BGP (`Gate 3 summary`) i pominięto `show nve multisite *`, porównanie `show nve vni` między BGW oraz test jumbo `df-bit` (`Gate 4`).',
            'Brakujący VNI na `ALPHA-BGW-02` lub limit MTU 1500 B po stronie operatora pozostały niewidoczne dla keepalive TCP/179.'
          ],
          resolution: [
            'Wymagaj zaliczenia wszystkich czterech bramek weryfikacji (`Gate 1`–`Gate 4`), włącznie z porównaniem `show nve vni` i pingami jumbo `df-bit`.',
            'Dodaj test end-to-end w VRF najemcy (`ping vrf EF_PROD`) między obiema lokalizacjami.'
          ]
        },
        {
          symptom: 'Po incydencie łącza `Eth1/51-52` wstały, ale BGW pozostaje wyłączony z przekazywania DCI dłużej niż zakładano',
          causes: [
            'Operatorzy oczekiwali natychmiastowego powrotu, zapominając o aktywnym `delay-restore` (domyślnie 300 s) pod `evpn multisite border-gateway`.',
            'Lub jedno z łączy `fabric-tracking`/`dci-tracking` wciąż jest Down jako jedyne monitorowane łącze.'
          ],
          resolution: [
            'Sprawdź `show nve interface nve1 detail`, `show nve multisite fabric-links` i `show nve multisite dci-links`, aby odróżnić normalne odliczanie `delay-restore` od aktywnej awarii.',
            'Nie restartuj portów w trakcie odliczania; pozwól `delay-restore` wygasnąć po potwierdzeniu zbieżności BGP EVPN.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonanie 4-bramkowego produkcyjnego SOP walidacji EuroForge BGW',
        objectives: [
          'Uruchomić i zinterpretować wszystkie polecenia Bramek 1–4 na `ALPHA-BGW-01` i `ALPHA-BGW-02`',
          'Udokumentować warunkowe granice platformy, wydania i timerów dla protokołu odbioru EuroForge'
        ],
        steps: [
          'Uruchom polecenia Bramek 1 i 2 (`show evpn multisite border-gateway`, `show nve interface nve1 detail`, `show nve multisite *`, `show nve vni`) na obu BGW DC-ALPHA i porównaj wyniki.',
          'Uruchom polecenia Bramki 3 (`show bgp l2vpn evpn`, `show l2route evpn mac-ip all`, `show ip route vrf EF_PROD`), potwierdzając brak `(inaccessible)`.',
          'Wykonaj Bramkę 4 (jumbo ping `df-bit` + ping w VRF najemcy) i zapisz skonfigurowane timery `delay-restore` oraz BFD w runbooku EuroForge.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego samo `show bgp l2vpn evpn summary` nigdy nie wystarcza do uznania Border Gateway za w pełni sprawny?',
          a: 'B1-B2: BGP może pokazywać `Established` nawet wtedy, gdy pakiety VXLAN giną przez brakujące VNI, nieosiągalne VIP lub limit MTU. Szczegóły Senior: `Established` potwierdza tylko sesję TCP/179 na `Lo0`, ale nie weryfikuje osiągalności `Lo100`/`Lo1` (`(inaccessible)`), stanu `nve1` Multi-Site `Up`, parytetu `show nve vni` między BGW, wyboru DF ani przepuszczalności jumbo UDP/4789 (`df-bit` ping). Pytanie uzupełniające: Jakie cztery grupy poleceń tworzą minimalny standard? `show nve interface nve1 detail`, `show nve multisite *`, `show bgp l2vpn evpn` oraz `ping df-bit`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaką kluczową informację ujawnia `show nve interface nve1 detail` na Multi-Site BGW, której nie widać w `show nve vni`?',
          a: 'B1-B2: Pokazuje lokalny PIP (`Lo1`), Multi-Site VIP (`Lo100`), status operacyjny Multi-Site oraz aktywne odliczanie `delay-restore`. Szczegóły Senior: Podczas gdy `show nve vni` pokazuje stan pojedynczych VNI i DF, `show nve interface nve1 detail` ujawnia kondycję globalnych powiązań NVE (`Source-Interface` vs `Multi-Site Border-Gateway Interface`), podstawowy/wtórny IP oraz stan `delay-restore` po powrocie śledzenia. Pytanie uzupełniające: Które polecenia wyjaśniają, *dlaczego* Multi-Site spadł? `show nve multisite dci-links` oraz `fabric-links`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób starszy inżynier powinien ująć zależności platformy, wydania i timerów w runbooku weryfikacji Multi-Site?',
          a: 'B1-B2: Jawnie przypisywać oczekiwane wyniki do konkretnego modelu sprzętu, wydania NX-OS i skonfigurowanych timerów zamiast obiecywać uniwersalne zachowanie. Szczegóły Senior: Zgodność CloudSec, underlay IPv6 Multi-Site (10.4(3)F+), Anycast na N9800, domyślne Dual-RD i realne czasy zbieżności (`delay-restore`, BFD, BGP Hold) różnią się istotnie między układami ASIC Nexus 9000 a wydaniami 10.4(x). Pytanie uzupełniające: Co się stanie, jeśli skopiujesz MOP CloudSec z 9336C-FX2 wprost na parę vPC BGW? Walidacja CloudSec zakończy się błędem.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas aktywnej awarii P1, gdy łączność między DC-ALPHA a DC-BETA przerywa niestabilnie, opisz swój 3-minutowy plan izolacji i diagnozy BGW.',
          a: 'B1-B2: Najpierw sprawdź łącza śledzenia i stan NVE, potem next-hopy BGP i parytet VNI, a następnie testy jumbo data-plane w celu wskazania wadliwego BGW. Szczegóły Senior: (1) Uruchom `show nve multisite fabric-links/dci-links` i `show nve interface nve1 detail` na obu `ALPHA-BGW-01/02`, by wykluczyć śledzenie lub `delay-restore`; (2) porównaj `show nve vni` na parze i sprawdź `show bgp l2vpn evpn` pod kątem `(inaccessible)` lub nadpisania `ISN-RS`; (3) sprawdź `show bfd neighbors`, `counters errors` i `ping <remote-VIP> source loopback100 df-bit packet-size 1600`, po czym odciąż wadliwy BGW na sprawnego partnera przed naprawą. Pytanie uzupełniające: Jak bezpiecznie przywrócić BGW? Zaliczyć Bramki 1–3 i odczekać `delay-restore`.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
