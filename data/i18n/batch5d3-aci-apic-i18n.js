// Batch 5D.3 Cisco ACI Expert Masterclass — Module B: APIC and Management Localization (12 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= / ||= and regCat/regSub/regTopic.
// Preserves all CLI commands, MO class names, protocol names, IP addresses, DNs, and identifiers in English.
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
    ensureVendor('uk', vendorId).categories[id] ||= ukCat;
    ensureVendor('pl', vendorId).categories[id] ||= plCat;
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
    'aci-expert-masterclass',
    {
      name: 'Cisco ACI: майстер-клас рівня Expert',
      summary:
        'Архітектурне проєктування фабрики Cisco Application Centric Infrastructure (ACI), управління кластером APIC, програмованість MIT/REST, оркестрація Multi-Pod/Multi-Site NDO, маршрутизація L3Out, інтеграція VMM, сервісні графи PBR та траблшутинг фабрики на Cisco Nexus 9000 ACI Mode (APIC 6.0(x)).'
    },
    {
      name: 'Cisco ACI: kurs mistrzowski poziomu Expert',
      summary:
        'Architektoniczna inżynieria fabryki Cisco Application Centric Infrastructure (ACI), zarządzanie klastrem APIC, programowalność MIT/REST, orkiestracja Multi-Pod/Multi-Site NDO, trasowanie L3Out, integracja VMM, grafy usług PBR oraz zaawansowane diagnozowanie fabryki na Cisco Nexus 9000 ACI Mode (APIC 6.0(x)).'
    }
  );

  regSub(
    'cisco',
    'aci-apic-management',
    {
      name: 'B. APIC та управління фабрикою',
      summary:
        'Кворум і шардинг кластера APIC, виявлення вузлів фабрики та fnvread, контракти управління OOB і In-Band, зовнішній AAA та домени безпеки RBAC, PKI-довіра і сертифікати, резервні копії, знімки та межі відкату, життєвий цикл faultInst і healthInst, ієрархія MIT/MO/DN/RN, базові MO-класи, Visore/moquery та інженерія REST API.'
    },
    {
      name: 'B. APIC i zarządzanie fabryką',
      summary:
        'Kworum i sharding klastra APIC, odkrywanie węzłów fabryki oraz fnvread, kontrakty zarządzania OOB i In-Band, zewnętrzny AAA i domeny bezpieczeństwa RBAC, zaufanie PKI i certyfikaty, kopie zapasowe, migawki i granice wycofania, cykl życia faultInst i healthInst, hierarchia MIT/MO/DN/RN, kluczowe klasy MO, Visore/moquery oraz inżynieria REST API.'
    }
  );

  // =========================================================================
  // 1. aci5d3-apic-cluster-architecture-quorum
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-cluster-architecture-quorum',
    {
      title: 'Архітектура кластера APIC, кворум із 3 вузлів, шардинг даних та розрахунок ресурсів',
      designBrief:
        'Спроєктуйте відмовостійкий 3-вузловий кластер APIC (APIC-ALPHA-01/02/03) для EuroForge DC-ALPHA Pod 1 із чіткою семантикою кворуму, 3-реплічним шардингом даних, правилами розміщення standby-контролерів та межами автономної роботи data plane.',
      overview:
        '**Application Policy Infrastructure Controller (APIC)** — це розподілений масштабований рушій політик і телеметрії, який ніколи не є єдиною точкою вузького місця і ніколи не стоїть на шляху комутації пакетів. У EuroForge **DC-ALPHA (`Pod 1`)** контролери **APIC-ALPHA-01/02/03** утворюють **3-вузловий кластер кворуму** (`clusterSize: 3`), який розбиває Management Information Tree (MIT) на **32 логічні шарди**, кожен із **3 репліками** (`1 лідер + 2 підлеглі` на шард). Оскільки ACI відокремлює повноваження політик від апаратного просування, втрата кворуму APIC заморожує зміни через GUI/REST, тоді як leaf і spine продовжують пересилати трафік (**headless operation**).',
      keyConcepts: [
        {
          term: 'Непарний кворум і запобігання Split-Brain',
          detail: 'Кворум запису вимагає `floor(N/2) + 1` здорових активних контролерів (`2 з 3` у 3-вузловому кластері, `3 з 5` у 5-вузловому). Якщо в `APIC-ALPHA-01/02/03` ізольованим лишається лише 1 вузол (`меншість`), він переходить у режим **read-only**, щоб не допустити суперечливих комітів (`split-brain`).'
        },
        {
          term: 'Розподілений шардинг даних і модель 3 реплік',
          detail: 'Кожен сервіс APIC (`policyelem`, `topomgr`, `eventmgr`, `observer`) зберігає свою частину MIT у хешованих шардах між вузлами (`acidiag rvread`). Кожен шард утримує три репліки в кластері від 3 вузлів, тож відмова одного APIC зберігає повну доступність даних.'
        },
        {
          term: 'Автономне виживання Data Plane проти заморожування Control Plane',
          detail: 'Якщо одночасно відключаються два з трьох APIC EuroForge, кворум втрачається: записи GUI/REST зупиняються, виявлення нових вузлів паузиться, але чинні EPG, контракти, тунелі VXLAN, IS-IS underlay і таблиці COOP на `ALPHA-LEAF-101..104` продовжують просувати пакети.'
        },
        {
          term: 'Масштабування кластера, апаратні рівні APIC-M4/L4 та Standby-вузли',
          detail: 'Вибір `APIC-M4` або `APIC-L4` (чи віртуального APIC у `6.0(x)`) залежить від кількості leaf/spine, ендпоінтів і політик. Розширення з 3 до 5 вузлів витримує одночасну відмову 2 вузлів, тоді як **standby APIC** синхронізується поза кворумом для швидкої ручної заміни.'
        }
      ],
      architectureDetails: [
        {
          title: 'Топологія 3-вузлового кворуму APIC та підключення до двох Leaf у EuroForge',
          detail:
            'Підключення кластера та розподіл шардів у EuroForge DC-ALPHA:\n```\n  APIC-ALPHA-01 (10.250.0.11)    APIC-ALPHA-02 (10.250.0.12)    APIC-ALPHA-03 (10.250.0.13)\n     |  [VIC Active/Backup]         |  [VIC Active/Backup]         |  [VIC Active/Backup]\n  +--+--+                        +--+--+                        +--+--+\n  |Leaf1|  Leaf2                 |Leaf3|  Leaf4                 |Leaf1|  Leaf2\n  | 111 |  112                   | 113 |  114                   | 111 |  112\n  +-----+--+---+-----------------+-----+--+---+-----------------+-----+--+\n                 Infra VLAN 3967 / TEP Pool 10.0.0.0/16 (APIC Intra-Cluster Sync)\n```\nКожен APIC підʼєднується двома портами VIC у режимі active/backup (без LACP/vPC) до двох різних leaf-комутаторів, щоб перезавантаження одного leaf не ізолювало контролер.'
        },
        {
          title: 'Внутрішньокластерний обмін через TEP проти OOB-менеджменту',
          detail:
            'Консенсус кластера APIC, реплікація шардів і розгортання політик `policyelem` проходять через **Infra VLAN (`3967`)** за адресами TEP із `10.0.0.0/16`, а не через мережу OOB `10.250.0.0/24`. Тому помилка в Infra VLAN `3967` чи втрата фабричних лінків руйнує кластер, навіть якщо OOB-пінги проходять.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: підтвердьте однакові версії ПЗ APIC на `APIC-ALPHA-01/02/03`, симетричну звʼязність MTU/Infra VLAN `3967` на `ALPHA-LEAF-101..104` та унікальні `chassisId` перед приєднанням вузла заміни. Операційний ризик: 2-вузловий кластер не підтримується для продакшен-кворуму, а підключення APIC до одного leaf створює єдину точку відмови.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед виведенням чи заміною учасника APIC перевірте `acidiag avread` (`clusterSize=3`, `operSize=3`) і `acidiag rvread`. Якщо новий або оновлений контролер спричинив розбіжність шардів (`diverged`), переведіть `infraWiNode` `adminSt` у `out-of-service` для проблемного вузла й переконайтеся, що 2 вцілілі вузли тримають кворум `2/3`, перед очищенням і переінсталяцією збійного контролера.'
        }
      ],
      cliTitles: [
        'Перевірка складу кластера APIC, операційного розміру та Chassis ID (Simulated evidence)',
        'Перевірка шардів рівня даних APIC, лідерів та збіжності реплік (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` показує `clusterSize=3`, `operSize=3`, `active=YES` на `APIC-ALPHA-01/02/03` із TEP-адресами з `10.0.0.0/16` і здоровʼям `255` (`fully-fit`), а `acidiag rvread` підтверджує збалансованих лідерів (`L`) та збіжні репліки (`R`) без прапорців `diverged`.',
      comparisonTable: {
        title: 'Топології кластера APIC та стійкість кворуму до відмов',
        headers: ['Розмір кластера', 'Потрібний кворум запису', 'Допустимі одночасні відмови', 'Архітектурна рекомендація EuroForge'],
        rows: [
          ['1 вузол (Лаб / PoC)', '1 з 1', '0 (повна втрата control plane при збої)', 'Заборонено в продакшені; лише для пісочниці'],
          ['3 вузли (Стандартний прод)', '2 з 3', '1 відмова контролера без втрати read/write', 'Базовий стандарт для DC-ALPHA (APIC-ALPHA-01/02/03)'],
          ['4 вузли (3 активні + 1 Standby)', '2 з 3 активних', '1 активна відмова; ручна/скриптована заміна на standby', 'Коли потрібен гарячий резерв без вартості 5 вузлів'],
          ['5 вузлів (Великий масштаб)', '3 з 5', '2 відмови контролерів із збереженням кворуму', 'Лише для великого масштабу leaf/ендпоінтів або Multi-Pod']
        ]
      },
      troubleshooting: [
        {
          symptom: 'APIC GUI показує «Cluster is in read-only mode», а POST-запити REST API повертають HTTP 400/503 після робіт на APIC-ALPHA-02',
          causes: [
            'На рівні даних доступний лише 1 із 3 вузлів APIC (`operSize=1` проти `clusterSize=3`), тому кластер втратив кворум запису 2 з 3.',
            'APIC-ALPHA-03 втратив звʼязність через Infra VLAN `3967` через флеп аплинка leaf під час вимкнення APIC-ALPHA-02.'
          ],
          resolution: [
            'Виконайте `acidiag avread` на кожному доступному APIC через OOB/CIMC-консоль, щоб визначити вузли зі статусом `active=NO` або `inoperable`.',
            'Відновіть фабричні лінки leaf чи Infra VLAN `3967` щонайменше для двох контролерів, щоб `operSize` досяг `2` і шарди `policymgr` обрали лідерів.'
          ]
        },
        {
          symptom: 'Перезавантаження одного leaf-комутатора відключає APIC-ALPHA-01 від кластера попри два порти VIC',
          causes: [
            'Обидва порти VIC `APIC-ALPHA-01` підключені до одного leaf (`Node 111`) замість двох різних (`Node 111` і `Node 112`).',
            'Або інженер налаштував LACP port-channel у бік APIC замість вбудованого режиму active/backup.'
          ],
          resolution: [
            'Переключіть один порт VIC `APIC-ALPHA-01` на `Node 112` і залиште нативне групування active/backup (без vPC/LACP на leaf у бік APIC).',
            'Підтвердьте сусідство LLDP від `APIC-ALPHA-01` до обох `Node 111` і `Node 112` через `show lldp neighbors`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що відбувається з активним трафіком застосунків у EuroForge DC-ALPHA, якщо всі три контролери APIC одночасно вийдуть з ладу?',
          a: 'B1-B2: Чинний трафік продовжує проходити нормально, оскільки APIC не бере участі в пересиланні пакетів, хоча адміністратори не можуть вносити зміни конфігурації. Деталі Senior: У ACI `ALPHA-LEAF-101..104` та `ALPHA-SPINE-101/102` локально утримують IS-IS underlay, базу COOP та апаратний TCAM/policy CAM. Під час відмови APIC (**headless mode**) чинні контракти EPG, маршрутизація VXLAN і BGP-сесії L3Out продовжують працювати. Проте нові коміти політик, інтеграція VMM та виявлення нових комутаторів зупиняються до відновлення кворуму `2 з 3`. Уточнення: Чи працює вивчення ендпоінтів у headless-режимі? Локальне data-plane вивчення MAC/IP та оновлення COOP на спайнах тривають, хоча відображення в UI/API APIC стає застарілим до синхронізації.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Cisco забороняє налаштовувати LACP/vPC між контролером APIC і двома leaf-комутаторами?',
          a: 'B1-B2: APIC використовує вбудований NIC teaming active/backup замість LACP, щоб виявити й приєднатися до фабрики ще до появи будь-яких політик на leaf. Деталі Senior: Під час початкового завантаження фабрики порти leaf не мають жодної політики LACP; APIC покладається на LLDP поверх Infra VLAN `3967` через два незалежні інтерфейси VIC (`active/backup`), щоб отримати TEP IP по DHCP від безпосередньо підключеного leaf. Налаштування vPC/LACP ламає виявлення контролера. Уточнення: Що відбувається при відмові активного порту VIC? APIC перемикає звʼязок на резервний порт VIC на другому leaf без переговорів LACP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть взаємодію шардингу даних APIC та кворуму при відмові 1 з 3 контролерів проти відмови 2 з 3.',
          a: 'B1-B2: При 1 збійному вузлі (2 з 3 активні) кластер утримує кворум запису і працює повністю; при 2 збійних (1 з 3) єдиний вузол переходить у read-only. Деталі Senior: Кожен сервіс APIC розбиває MIT на `32` шарди (по `3` репліки). При втраті 1 вузла для кожного шарда лишається `2 з 3` репліки, що забезпечує вибори лідера і кворум (`floor(3/2) + 1 = 2`). При втраті 2 вузлів єдиний вузол має лише 1 репліку (`< 2`), тож відмовляє у записах, запобігаючи split-brain. Уточнення: Як відновитися при фізичній втраті двох шасі APIC? Замінити несправні вузли й приєднати з тими самими Fabric Name/TEP/Infra VLAN або виконати процедуру відновлення TAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Архітектор пропонує розмістити 2 вузли APIC у DC-ALPHA і 1 вузол APIC у DC-BETA через один WAN-лінк Multi-Pod. Захистіть або розкритикуйте це рішення.',
          a: 'B1-B2: Така 3-вузлова схема працює лише за дотримання лімітів затримки та Infra VLAN, проте розрив WAN ізолює APIC у DC-BETA. Деталі Senior: 3-вузловий кластер між двома Pod (`2` у Pod 1, `1` у Pod 2) підтримується в Multi-Pod, якщо затримка RTT між APIC не перевищує межу Cisco (типово `<= 50 мс`) і IPN передає Infra VLAN/TEP. Проте при відмові IPN `DC-ALPHA` зберігає кворум `2/3` (read/write), а ізольований APIC у `DC-BETA` падає в `1/3` (read-only), залишаючи `DC-BETA` без можливості редагування політик. Не плутайте це з Multi-Site, де кожен майданчик має власний кластер APIC під керуванням NDO. Уточнення: Чому не поставити всього 2 APIC для економії? Кластер із 2 вузлів має кворум `2`, тобто втрата будь-якого вузла блокує запис.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит 3-вузлового кворуму APIC та здоровʼя шардів через acidiag і moquery',
        objectives: [
          'Перевірити `clusterSize=3`, `operSize=3` та збіжність реплік шардів на `APIC-ALPHA-01/02/03`.',
          'Зіставити обʼєкти `infraWiNode` з фізичними TEP-адресами й перевірити active/backup VIC.'
        ],
        steps: [
          'Виконайте `acidiag avread` та занотуйте `clusterSize`, `operSize`, `chassisId` і `health` для всіх трьох контролерів.',
          'Запустіть `moquery -c infraWiNode` для зіставлення ID контролерів (`1`, `2`, `3`) із їхніми `addr` у `10.0.0.0/16` та `adminSt`.',
          'Виконайте `acidiag rvread policymgr` і підтвердьте наявність одного лідера й синхронізованих реплік без стану `diverged`.'
        ]
      }
    },
    {
      title: 'Architektura klastra APIC, kworum 3-węzłowe, sharding danych i dobór pojemności',
      designBrief:
        'Zaprojektuj odporny na awarie 3-węzłowy klaster APIC (APIC-ALPHA-01/02/03) dla EuroForge DC-ALPHA Pod 1 z rygorystyczną semantyką kworum, 3-replikowym shardingiem danych, zasadami umieszczania kontrolerów standby i granicami przetrwania płaszczyzny danych.',
      overview:
        '**Application Policy Infrastructure Controller (APIC)** jest rozproszonym, skalowanym wszerz silnikiem polityk i telemetrii — nigdy pojedynczym wąskim gardłem ani elementem ścieżki przekazywania pakietów. W środowisku EuroForge **DC-ALPHA (`Pod 1`)** kontrolery **APIC-ALPHA-01/02/03** tworzą **3-węzłowy klaster kworum** (`clusterSize: 3`), dzielący Management Information Tree (MIT) na **32 logiczne shardy**, z których każdy posiada **3 repliki** (`1 lider + 2 repliki podrzędne`). Ponieważ ACI oddziela autorytet polityk od sprzętowego przekazywania ramek, utrata kworum APIC zamraża zapisy GUI/REST, podczas gdy przełączniki leaf i spine dalej przesyłają ruch (**headless operation**).',
      keyConcepts: [
        {
          term: 'Nieparzyste kworum i zapobieganie Split-Brain',
          detail: 'Kworum zapisu wymaga `floor(N/2) + 1` zdrowych aktywnych kontrolerów (`2 z 3` w klastrze 3-węzłowym, `3 z 5` w 5-węzłowym). Jeśli w `APIC-ALPHA-01/02/03` pozostanie odizolowany tylko 1 węzeł (`mniejszość`), przechodzi on w tryb **read-only**, aby wykluczyć sprzeczne zapisy (`split-brain`).'
        },
        {
          term: 'Rozproszony sharding danych i model 3 replik',
          detail: 'Każda usługa APIC (`policyelem`, `topomgr`, `eventmgr`, `observer`) przechowuje swoją część MIT w shardingowanej bazie rozłożonej na węzły klastra (`acidiag rvread`). Trzy repliki na shard zapewniają pełną dostępność danych przy awarii jednego APIC.'
        },
        {
          term: 'Przetrwanie Data Plane vs zamrożenie Control Plane',
          detail: 'Jednoczesna awaria dwóch z trzech APIC w EuroForge odbiera kworum: zapisy GUI/REST i rejestracja nowych węzłów zostają wstrzymane, jednak aktywne EPG, kontrakty, tunele VXLAN, underlay IS-IS i wpisy COOP na `ALPHA-LEAF-101..104` nadal przekazują ruch.'
        },
        {
          term: 'Dobór rozmiaru klastra, klasy APIC-M4/L4 i węzły Standby',
          detail: 'Wymiarowanie (`APIC-M4`, `APIC-L4` lub wirtualny APIC w `6.0(x)`) zależy od liczby przełączników, endpointów i polityk. Rozbudowa z 3 do 5 węzłów toleruje jednoczesną awarię 2 węzłów, podczas gdy **standby APIC** replikuje stan poza kworum w gotowości do ręcznej podmiany.'
        }
      ],
      architectureDetails: [
        {
          title: 'Topologia 3-węzłowego kworum APIC i podwójne podpięcie do Leaf w EuroForge',
          detail:
            'Podłączenie klastra i rozkład shardów w EuroForge DC-ALPHA:\n```\n  APIC-ALPHA-01 (10.250.0.11)    APIC-ALPHA-02 (10.250.0.12)    APIC-ALPHA-03 (10.250.0.13)\n     |  [VIC Active/Backup]         |  [VIC Active/Backup]         |  [VIC Active/Backup]\n  +--+--+                        +--+--+                        +--+--+\n  |Leaf1|  Leaf2                 |Leaf3|  Leaf4                 |Leaf1|  Leaf2\n  | 111 |  112                   | 113 |  114                   | 111 |  112\n  +-----+--+---+-----------------+-----+--+---+-----------------+-----+--+\n                 Infra VLAN 3967 / TEP Pool 10.0.0.0/16 (APIC Intra-Cluster Sync)\n```\nKażdy APIC łączy się dwoma portami VIC w trybie active/backup (nigdy LACP/vPC) z dwoma różnymi przełącznikami leaf, aby restart jednego leaf nie odciął kontrolera.'
        },
        {
          title: 'Komunikacja wewnątrzklastrowa po TEP vs zarządzanie OOB',
          detail:
            'Konsensus klastra APIC, replikacja shardów oraz wypychanie polityk `policyelem` biegną przez **Infra VLAN (`3967`)** na adresach TEP z puli `10.0.0.0/16`, a nie przez sieć OOB `10.250.0.0/24`. Błąd w Infra VLAN `3967` lub utrata łączy fabryki zrywa klaster mimo działającego OOB.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź identyczne wersje oprogramowania APIC na `APIC-ALPHA-01/02/03`, symetryczną dostępność MTU/Infra VLAN `3967` na `ALPHA-LEAF-101..104` oraz unikalne `chassisId` przed dołączeniem węzła zastępczego. Ryzyko operacyjne: klaster 2-węzłowy nie zapewnia produkcyjnego kworum, a podpięcie obu portów APIC do jednego leaf tworzy pojedynczy punkt awarii.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przed wyłączeniem lub wymianą członka APIC potwierdź w `acidiag avread` stan `clusterSize=3`, `operSize=3` oraz zbieżność `acidiag rvread`. Jeśli nowo dołączony lub zaktualizowany kontroler wywoła rozbieżność shardów (`diverged`), ustaw `infraWiNode` `adminSt` na `out-of-service` dla wadliwego węzła i upewnij się, że 2 pozostałe utrzymują kworum `2/3` przed wyczyszczeniem i ponownym wgraniem obrazu.'
        }
      ],
      cliTitles: [
        'Inspekcja członkostwa klastra APIC, rozmiaru operacyjnego i Chassis ID (Simulated evidence)',
        'Inspekcja shardów warstwy danych APIC, liderów i zbieżności replik (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` raportuje `clusterSize=3`, `operSize=3`, `active=YES` dla `APIC-ALPHA-01/02/03` z adresami TEP z `10.0.0.0/16` oraz zdrowiem `255` (`fully-fit`), natomiast `acidiag rvread` potwierdza zrównoważonych liderów (`L`) i zbieżne repliki (`R`) bez flag `diverged`.',
      comparisonTable: {
        title: 'Topologie klastra APIC i tolerancja kworum na awarie',
        headers: ['Rozmiar klastra', 'Wymagane kworum zapisu', 'Tolerowane jednoczesne awarie', 'Wytyczna architektoniczna EuroForge'],
        rows: [
          ['1 węzeł (Lab / PoC)', '1 z 1', '0 (pełna utrata control plane przy awarii)', 'Nigdy w produkcji; wyłącznie lab/sandbox'],
          ['3 węzły (Standard prod)', '2 z 3', '1 awaria kontrolera bez utraty read/write', 'Baza produkcyjna dla DC-ALPHA (APIC-ALPHA-01/02/03)'],
          ['4 węzły (3 aktywne + 1 Standby)', '2 z 3 aktywnych', '1 awaria aktywna; ręczna/skryptowa aktywacja standby', 'Gdy wymagana jest rezerwa bez kosztu 5 węzłów'],
          ['5 węzłów (Duża skala)', '3 z 5', '2 awarie kontrolerów z zachowaniem kworum', 'Tylko dla bardzo dużej skali leaf/endpointów lub Multi-Pod']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GUI APIC wyświetla „Cluster is in read-only mode”, a żądania POST REST API kończą się błędem HTTP 400/503 po pracach na APIC-ALPHA-02',
          causes: [
            'W warstwie danych osiągalny jest tylko 1 z 3 węzłów APIC (`operSize=1` vs `clusterSize=3`), więc klaster utracił kworum zapisu 2 z 3.',
            'APIC-ALPHA-03 utracił łączność w Infra VLAN `3967` z powodu wahnięcia łącza leaf w czasie wyłączenia APIC-ALPHA-02.'
          ],
          resolution: [
            'Uruchom `acidiag avread` na każdym osiągalnym APIC przez konsolę OOB/CIMC, aby zidentyfikować kontrolery ze statusem `active=NO` lub `inoperable`.',
            'Przywróć łącza fabryki leaf lub dostępność Infra VLAN `3967` co najmniej dla dwóch kontrolerów, aby `operSize` osiągnął `2` i shardy `policymgr` wybrały liderów.'
          ]
        },
        {
          symptom: 'Restart pojedynczego przełącznika leaf odcina APIC-ALPHA-01 od klastra mimo dwóch portów VIC',
          causes: [
            'Oba porty VIC `APIC-ALPHA-01` zostały okablowane do tego samego leaf (`Node 111`) zamiast do dwóch różnych (`Node 111` i `Node 112`).',
            'Lub skonfigurowano port-channel LACP w stronę APIC zamiast natywnego trybu active/backup.'
          ],
          resolution: [
            'Przepnij jeden port VIC `APIC-ALPHA-01` do `Node 112` i zachowaj natywny bonding active/backup (bez vPC/LACP na portach leaf do APIC).',
            'Potwierdź sąsiedztwo LLDP z `APIC-ALPHA-01` do obu `Node 111` i `Node 112` poleceniem `show lldp neighbors`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dzieje się z bieżącym ruchem aplikacyjnym w EuroForge DC-ALPHA, jeśli wszystkie trzy kontrolery APIC ulegną jednoczesnej awarii?',
          a: 'B1-B2: Istniejący ruch płynie dalej normalnie, ponieważ APIC nie leży w ścieżce przekazywania pakietów, choć administratorzy nie mogą wprowadzać zmian konfiguracji. Szczegóły Senior: W ACI `ALPHA-LEAF-101..104` oraz `ALPHA-SPINE-101/102` utrzymują lokalnie underlay IS-IS, bazę endpointów COOP oraz sprzętowy TCAM/policy CAM. Podczas awarii APIC (**headless mode**) aktywne kontrakty EPG, trasowanie VXLAN i sesje BGP L3Out działają dalej. Zatrzymują się natomiast zapisy polityk, automatyzacja VMM oraz rejestracja nowych węzłów do czasu przywrócenia kworum `2 z 3`. Pytanie uzupełniające: Czy nauka nowych endpointów nadal działa w trybie headless? Lokalne uczenie MAC/IP w płaszczyźnie danych i aktualizacje COOP na spine działają dalej, choć widok UI/API APIC bywa nieaktualny do czasu synchronizacji.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Cisco zabrania konfigurowania LACP/vPC między kontrolerem APIC a dwoma przełącznikami leaf?',
          a: 'B1-B2: APIC korzysta z wbudowanego NIC teamingu active/backup zamiast LACP, aby móc odkryć i dołączyć do fabryki przed wgraniem jakichkolwiek polityk na leaf. Szczegóły Senior: Podczas początkowego rozruchu porty leaf nie mają jeszcze skonfigurowanych port-channeli LACP; APIC polega na LLDP w Infra VLAN `3967` na dwóch niezależnych interfejsach VIC (`active/backup`), aby uzyskać adres TEP przez DHCP z podłączonego leaf. Konfiguracja vPC/LACP przerywa odkrywanie kontrolera. Pytanie uzupełniające: Co się dzieje po awarii aktywnego łącza VIC? APIC przełącza się na zapasowy port VIC podpięty do drugiego leaf bez negocjacji LACP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij interakcję shardingu danych APIC i kworum przy awarii 1 z 3 kontrolerów wobec awarii 2 z 3.',
          a: 'B1-B2: Przy awarii 1 węzła (2 z 3 działają) klaster zachowuje kworum zapisu i działa w pełni; przy awarii 2 węzłów (1 z 3) ocalały węzeł przechodzi w read-only. Szczegóły Senior: Każda usługa APIC dzieli swój stan MIT na `32` shardy (po `3` repliki). Gdy padnie 1 węzeł, dla każdego sharda pozostają `2 z 3` repliki, co umożliwia wybór lidera i kworum (`floor(3/2) + 1 = 2`). Gdy padną 2 węzły, samotny węzeł ma tylko 1 replikę (`< 2`), więc blokuje zapisy, zapobiegając split-brain. Pytanie uzupełniające: Jak odzyskać klaster po trwałej awarii dwóch kontrolerów? Wymienić wadliwe jednostki i wdrożyć je z tymi samymi parametrami Fabric Name/TEP/Infra VLAN lub zastosować procedurę odzyskiwania TAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Architekt proponuje wdrożenie 2 węzłów APIC w DC-ALPHA i 1 węzła APIC w DC-BETA przez pojedyncze łącze WAN Multi-Pod. Obroń lub skrytykuj ten projekt.',
          a: 'B1-B2: Taki 3-węzłowy klaster działa tylko przy zachowaniu limitów opóźnień i reguł Infra VLAN, ale awaria WAN odizoluje APIC w DC-BETA. Szczegóły Senior: Klaster rozpięty na dwa Pody (`2` w Pod 1, `1` w Pod 2) jest poprawny w Multi-Pod, jeśli RTT między APIC mieści się w limicie Cisco (typowo `<= 50 ms`) i IPN przenosi Infra VLAN/TEP. Jednak przy awarii IPN `DC-ALPHA` zachowuje kworum `2/3` (read/write), podczas gdy odizolowany APIC w `DC-BETA` spada do `1/3` (read-only), blokując zmiany polityk w `DC-BETA`. Nie wolno mylić tego z Multi-Site, gdzie każdy ośrodek ma niezależny klaster APIC pod kontrolą NDO. Pytanie uzupełniające: Dlaczego nie użyć tylko 2 APIC dla oszczędności? Klaster 2-węzłowy ma kworum `2`, więc utrata jednego węzła blokuje zapisy.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt 3-węzłowego kworum APIC i stanu shardów przez acidiag i moquery',
        objectives: [
          'Zweryfikować `clusterSize=3`, `operSize=3` oraz zbieżność replik shardów w `APIC-ALPHA-01/02/03`.',
          'Powiązać obiekty `infraWiNode` z adresami TEP i sprawdzić połączenia active/backup VIC.'
        ],
        steps: [
          'Wykonaj `acidiag avread` i zanotuj `clusterSize`, `operSize`, `chassisId` oraz `health` dla wszystkich trzech kontrolerów.',
          'Uruchom `moquery -c infraWiNode`, aby powiązać identyfikatory węzłów (`1`, `2`, `3`) z adresami `addr` w `10.0.0.0/16` i `adminSt`.',
          'Wykonaj `acidiag rvread policymgr` i potwierdź jednego lidera oraz zsynchronizowane repliki bez flag `diverged`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-apic-controller-discovery-node-reg
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-controller-discovery-node-reg',
    {
      title: 'Формування кластера APIC, реєстрація вузлів фабрики (Node ID, Pod ID) та acidiag fnvread',
      designBrief:
        'Оркеструйте детерміноване zero-touch розгортання фабрики ACI в EuroForge DC-ALPHA (Pod 1), послідовно реєструючи leaf Node 111..116 і spine Node 101..102 через LLDP, виділення TEP по DHCP та перевірку acidiag fnvread.',
      overview:
        'Розгортання фабрики Cisco ACI замінює ручне покрокове CLI-налаштування комутаторів детермінованим каскадом виявлення **LLDP + DHCP + Infra VLAN**. Починаючи з `APIC-ALPHA-01` (який виступає початковим DHCP-сервером і коренем кластера), виявлення поширюється крок за кроком: безпосередньо підключені початкові leaf (`Node 111/112`) отримують **TEP IP** з `10.0.0.0/16` через **Infra VLAN `3967`**, реєструються в таблиці Fabric Membership із точним **Pod ID (`1`)** та **Node ID (`111..116`)**, завантажують політики й передають естафету `ALPHA-SPINE-101/102` і решті leaf (`Node 113..116`). Авторитетний стан Fabric Node Vector (`FNV`) перевіряється через **`acidiag fnvread`** та MO **`fabricNode`**.',
      keyConcepts: [
        {
          term: 'Незмінні параметри ініціалізації (Fabric Name, TEP Pool, Infra VLAN, GIPo)',
          detail: 'Під час налаштування APIC-ALPHA-01 чотири параметри фіксуються на весь життєвий цикл фабрики: **Fabric Name**, **TEP Pool** (`10.0.0.0/16`), **Infra VLAN** (`3967`) та **GIPo Pool** (`225.0.0.0/15`). Зміна будь-якого з них пізніше вимагає повного очищення фабрики (`setup-clean-config.sh`).'
        },
        {
          term: 'Покроковий каскад LLDP та DHCP через Infra VLAN 3967',
          detail: 'Комутатори в режимі ACI завантажуються без конфігурації з увімкненим LLDP. Коли незареєстрований leaf підʼєднується до активного комутатора чи APIC, він передає LLDP TLV із серійним номером, отримує Infra VLAN `3967` + DHCP relay і бере `/32` TEP IP із пулу APIC.'
        },
        {
          term: 'Pod ID, Node ID та реєстрація у Fabric Membership',
          detail: 'Адміністратор призначає кожному виявленому серійному номеру **Pod ID** (`1` для `DC-ALPHA`), **Node ID** (`101–102` для spine, `111–114` для leaf, `115–116` для border leaf; діапазон комутаторів `101–4000`) та **Node Name**. Після реєстрації APIC перевіряє сертифікат і переводить вузол у статус `active`.'
        },
        {
          term: 'acidiag fnvread та життєвий цикл стану fabricNode',
          detail: '`acidiag fnvread` виводить живий Fabric Node Vector усіх APIC і комутаторів: `ID`, `Pod ID`, `Name`, `Serial Number`, `IP Address` (TEP), `Role` (`leaf`/`spine`) та `State` (`active`, `discovering`, `inactive`, `decommissioned`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Послідовний покроковий потік виявлення фабрики ACI',
          detail:
            'Послідовність виявлення в DC-ALPHA:\n```\n[1] APIC-ALPHA-01 Setup (TEP 10.0.0.1, Infra VLAN 3967, GIPo 225.0.0.0/15)\n       |\n       v  (LLDP + DHCP Discover on Infra VLAN 3967)\n[2] Seed Leaf ALPHA-LEAF-101 (Node 111) -> Registered -> Receives TEP 10.0.0.64/32\n       |\n       v  (Leaf 111 relays DHCP / LLDP upstream)\n[3] Spines ALPHA-SPINE-101/102 (Node 101/102) -> Registered -> TEP 10.0.0.65-66\n       |\n       v  (Spines relay downstream to remaining leaves)\n[4] Leaves 112..116 + APIC-ALPHA-02/03 join cluster -> Full IS-IS + COOP convergence\n```'
        },
        {
          title: 'Ризик колізії Infra VLAN 3967 із зовнішніми комутаторами',
          detail:
            'Оскільки ACI резервує Infra VLAN `3967` усередині фабричних аплинків і портів APIC, зовнішні комутатори чи VMware vSwitch на портах доступу не повинні передавати `VLAN 3967`, окрім спеціальних сценаріїв AVS/AVE або Multi-Pod. У EuroForge VLAN доступу обмежені діапазонами `101–120` та `1100–1199`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: переконайтеся, що `Infra VLAN 3967` не перетинається зі статичними пулами (`VP-PHYS-STATIC` `101–120`, `VP-L3OUT-STATIC` `3901–3910`), `TEP Pool 10.0.0.0/16` не перекриває корпоративні підмережі, а образи BIOS/ACI сумісні. Операційний ризик: реєстрація з хибним **Pod ID**, дублікатом **Node ID** або помилкою в Infra VLAN на `APIC-ALPHA-02/03` залишає вузли в стані `discovering`/`inactive`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: якщо leaf або spine зареєстровано з хибним Node ID (`наприклад, 199 замість 113`) чи Pod ID, не намагайтеся редагувати Node ID «на місці». Декомісіонуйте вузол (`Remove From Controller`), очистіть комутатор (`setup-clean-config.sh` + перезавантаження), дочекайтеся очищення запису в `acidiag fnvread` і повторно зареєструйте серійний номер із правильним Node ID.'
        }
      ],
      cliTitles: [
        'Перевірка реєстрації Fabric Node Vector (FNV) та призначень TEP через acidiag fnvread (Simulated evidence)',
        'Перевірка оренди DHCP TEP та сусідства LLDP на початковому leaf Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag fnvread` показує `Node 101/102` (`spine`, `Pod 1`), `Node 111..114` (`leaf`, `Pod 1`) та `Node 115/116` (`leaf`, `Pod 1`) у статусі `active` із `/32` TEP IP з `10.0.0.0/16`; `moquery -c dhcpLease` підтверджує активні оренди DHCP для кожного серійного номера.',
      comparisonTable: {
        title: 'Стани виявлення фабрики ACI та типові причини',
        headers: ['Стан fnvread / Fabric Membership', 'Операційне значення', 'Первинна діагностика', 'Дія з усунення'],
        rows: [
          ['undiscovered (відсутній у списку)', 'Leaf/Spine ще не завершив обмін LLDP + DHCP', 'Перевірте оптику SFP/QSFP і LLDP на сусідньому leaf/spine', 'Переконайтеся, що порти підняті й оптика сумісна'],
          ['discovering / inactive (TEP видано)', 'Комутатор отримав TEP IP, але не зареєстрований або має іншу версію/сертифікат', 'Перевірте чергу Fabric Membership та політику прошивки APIC', 'Затвердьте Node ID/Pod ID або вирівняйте версію ПЗ'],
          ['active (in-service)', 'Вузол зареєстрований, IS-IS/COOP працюють, отримує політики', 'Перевірте `acidiag fnvread` і `show isis adjacency`', 'Готовий до розгортання політик тенантів та доступу'],
          ['decommissioned / unsupported', 'Вузол виведено з фабрики або непідтримуване апаратне забезпечення', 'Перевірте `fabricNode` `fabricSt` і матрицю сумісності', 'Очистіть комутатор перед повторною реєстрацією або замініть PID']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-LEAF-103 (Node 113) не зʼявляється в списку очікування Fabric Membership після підключення аплинків до ALPHA-SPINE-101/102',
          causes: [
            'Спайни `Node 101/102` ще не зареєстровані в `Pod 1`, тому не можуть ретранслювати DHCP через Infra VLAN `3967` для нижніх leaf.',
            'Або `Node 113` раніше працював у лабораторній фабриці й зберіг стару конфігурацію на bootflash.'
          ],
          resolution: [
            'Спершу підтвердьте, що `acidiag fnvread` показує `Node 101` і `Node 102` у стані `active`.',
            'Підключіться консоллю до `Node 113`, перевірте `show lldp neighbors`, і за наявності залишкової конфігурації виконайте `setup-clean-config.sh` та `reload`.'
          ]
        },
        {
          symptom: 'APIC-ALPHA-02 не приєднується до кластера через помилку «Cluster configuration mismatch» щодо APIC-ALPHA-01',
          causes: [
            'Під час майстра налаштування `APIC-ALPHA-02` введено інший `Infra VLAN` (наприклад, `3966` замість `3967`), `Fabric Name` або `TEP Pool`.',
            'Або `APIC-ALPHA-02` підключено до незареєстрованого leaf, який не має звʼязності до `APIC-ALPHA-01`.'
          ],
          resolution: [
            'Підключіть `APIC-ALPHA-02` до вже активних leaf (`Node 111/112` або `113/114`) з ідентичними `Fabric Name`, `TEP Pool 10.0.0.0/16` та `Infra VLAN 3967`.',
            'Перезапустіть ініціалізацію на `APIC-ALPHA-02` з точними параметрами кластера (в APIC `6.0(2)+` Simplified Cluster Bringup GUI поширює їх автоматично).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть точну послідовність подій, коли новий leaf-комутатор (`ALPHA-LEAF-104`, Node 114) підключають до `ALPHA-SPINE-101/102` і вмикають живлення.',
          a: 'B1-B2: Новий leaf використовує LLDP і DHCP в Infra VLAN для отримання TEP IP від APIC, зʼявляється у Fabric Membership для підтвердження й завантажує політики. Деталі Senior: (1) `Node 114` завантажується в режимі ACI й надсилає кадри LLDP із моделлю та серійним номером; (2) Активні `ALPHA-SPINE-101/102` розпізнають сусіда ACI й ретранслюють DHCP Discover через `Infra VLAN 3967` на кластер APIC; (3) APIC виділяє `/32` TEP IP із `10.0.0.0/16` (`dhcpLease`) і додає серійний номер у Fabric Membership; (4) Після призначення `Pod 1`, `Node ID 114` та імені `ALPHA-LEAF-104` APIC перевіряє сертифікат, піднімає TLS/OpFlex, оновлює `acidiag fnvread` до `active` і передає базові політики. Уточнення: Чому Node ID 1–100 пропускають для комутаторів? Node ID `1–31` зарезервовані для контролерів APIC, а комутатори рекомендовано починати зі `101+`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому не можна безболісно змінити пул TEP (`10.0.0.0/16`) або Infra VLAN (`3967`), коли DC-ALPHA вже працює в продакшені?',
          a: 'B1-B2: Усі контролери, спайни, ліфи та внутрішні тунелі завʼязані на пул TEP і Infra VLAN, тому їх зміна потребує повної перебудови фабрики. Деталі Senior: Пул TEP і Infra VLAN забезпечують маршрутизацію IS-IS underlay, внутрішньокластерну реплікацію APIC, адресацію VXLAN VTEP та інфра-інкапсуляції VMM. Зміна будь-якого з них робить недійсними всі `dhcpLease`, розриває кворум APIC і вимагає повного очищення контролерів і комутаторів (`setup-clean-config.sh`). Уточнення: Що слід перевірити перед вибором пулу TEP? Відсутність перетину з корпоративними маршрутами, підмережами L3Out та майбутніми пулами Multi-Pod/Multi-Site (`10.1.0.0/16`, `10.2.0.0/16`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чим `acidiag fnvread` відрізняється від `moquery -c fabricNode` і коли інженери перевіряють обидві команди?',
          a: 'B1-B2: `acidiag fnvread` показує низькорівневу локальну таблицю Fabric Node Vector, а `moquery -c fabricNode` запитує обʼєктну базу APIC. Деталі Senior: `acidiag fnvread` перевіряє розподілений вектор вузлів фабрики — це критично при збоях синхронізації шардів APIC або під час RMA, коли застарілий запис зависає у FNV після видалення в UI. `moquery -c fabricNode` показує обʼєкт MIT (`dn`, `role`, `fabricSt`, `adSt`, `serial`, `version`). Зіставлення обох команд виявляє розбіжність між наміром MIT та розподіленим станом FNV. Уточнення: Який стан показує `fnvread` під час оновлення прошивки нового комутатора? Вузли проходять через `discovering` / `inactive` до завершення оновлення та перезавантаження.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час розширення DC-ALPHA інженер підключає новий leaf, заводська версія ACI якого значно старіша за APIC 6.0(x) і не проходить автовиявлення. Як організувати безпечне підключення?',
          a: 'B1-B2: Спершу перевірте матрицю сумісності й налаштуйте Firmware Group або попередньо оновіть образ комутатора до підключення, якщо розрив версій завеликий. Деталі Senior: APIC автоматично оновлює нові комутатори лише в межах підтримуваних шляхів міграції з Cisco ACI Compatibility Matrix. Якщо заводський leaf має застарілий образ 4.x/5.x поза прямим переходом на `6.0(x)`, попередньо завантажте цільовий образ через USB/консоль (`bootflash:`) або проміжний стенд до підʼєднання до продакшену `ALPHA-SPINE-101/102`, а також завчасно привʼяжіть новий Node ID до цільової Switch Firmware Group. Уточнення: Як перевірити відповідність прошивок після реєстрації? Перегляньте `fabricNode` `version` або `show version` на вузлах з `acidiag fnvread`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження покрокового виявлення фабрики та перевірка fnvread у DC-ALPHA',
        objectives: [
          'Простежити LLDP, Infra VLAN `3967` і DHCP TEP від `APIC-ALPHA-01` через `Node 111` до `ALPHA-SPINE-101`.',
          'Перевірити стан `acidiag fnvread` та MO `fabricNode` для leaf і spine `Pod 1`.'
        ],
        steps: [
          'Виконайте `acidiag fnvread` і перевірте, що кожен вузол `DC-ALPHA` (`101-102`, `111-116`) відповідає канонічному `Pod ID = 1` та інвентарному імені.',
          'Перевірте `moquery -c dhcpLease`, щоб підтвердити привʼязку TEP-оренд із `10.0.0.0/16` до серійних номерів комутаторів.',
          'Запитайте `moquery -c fabricNode -f \'fabric.Node.id=="111"\'` і підтвердьте `fabricSt: active` та `adSt: on`.'
        ]
      }
    },
    {
      title: 'Formowanie klastra APIC, rejestracja węzłów fabryki (Node ID, Pod ID) oraz acidiag fnvread',
      designBrief:
        'Zorkiestruj deterministyczne uruchomienie zero-touch fabryki ACI w EuroForge DC-ALPHA (Pod 1), rejestrując kolejno przełączniki leaf Node 111..116 oraz spine Node 101..102 poprzez LLDP, przydział TEP przez DHCP i weryfikację acidiag fnvread.',
      overview:
        'Uruchamianie fabryki Cisco ACI zastępuje ręczne klepanie konfiguracji CLI na pojedynczych przełącznikach deterministyczną kaskadą odkrywania **LLDP + DHCP + Infra VLAN**. Począwszy od `APIC-ALPHA-01` (który pełni rolę początkowego serwera DHCP i zalążka klastra), odkrywanie postępuje skok po skoku: bezpośrednio podłączone przełączniki początkowe leaf (`Node 111/112`) pobierają **adres TEP** z `10.0.0.0/16` przez **Infra VLAN `3967`**, otrzymują w tabeli Fabric Membership jawny **Pod ID (`1`)** i **Node ID (`111..116`)**, pobierają polityki i przekazują odkrywanie w górę do `ALPHA-SPINE-101/102` oraz dalej do kolejnych leaf (`Node 113..116`). Autorytatywny stan Fabric Node Vector (`FNV`) weryfikuje się przez **`acidiag fnvread`** i obiekt **`fabricNode`**.',
      keyConcepts: [
        {
          term: 'Niezmienne parametry startowe (Fabric Name, TEP Pool, Infra VLAN, GIPo)',
          detail: 'Podczas konfiguracji APIC-ALPHA-01 cztery parametry zostają zablokowane na cały okres życia fabryki: **Fabric Name**, **TEP Pool** (`10.0.0.0/16`), **Infra VLAN** (`3967`) oraz **GIPo Pool** (`225.0.0.0/15`). Późniejsza zmiana wymaga destrukcyjnego czyszczenia całej fabryki (`setup-clean-config.sh`).'
        },
        {
          term: 'Skokowa kaskada LLDP i DHCP w Infra VLAN 3967',
          detail: 'Przełączniki w trybie ACI uruchamiają się bez konfiguracji z aktywnym LLDP. Gdy niezarejestrowany leaf łączy się z aktywnym węzłem lub APIC, wysyła ramkę LLDP z numerem seryjnym, otrzymuje Infra VLAN `3967` + relay DHCP i pobiera adres `/32` TEP z puli APIC.'
        },
        {
          term: 'Pod ID, Node ID i rejestracja Fabric Membership',
          detail: 'Administrator przypisuje wykrytemu numerowi seryjnemu **Pod ID** (`1` dla `DC-ALPHA`), **Node ID** (`101–102` dla spine, `111–114` dla leaf, `115–116` dla border leaf; zakres przełączników `101–4000`) oraz **Node Name**. Po rejestracji APIC sprawdza certyfikat i przełącza węzeł w stan `active`.'
        },
        {
          term: 'acidiag fnvread i cykl życia stanu fabricNode',
          detail: '`acidiag fnvread` wyświetla bieżącą tablicę Fabric Node Vector dla wszystkich APIC i przełączników: `ID`, `Pod ID`, `Name`, `Serial Number`, `IP Address` (TEP), `Role` (`leaf`/`spine`) oraz `State` (`active`, `discovering`, `inactive`, `decommissioned`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencyjny przepływ odkrywania fabryki ACI skok po skoku',
          detail:
            'Sekwencja odkrywania DC-ALPHA:\n```\n[1] APIC-ALPHA-01 Setup (TEP 10.0.0.1, Infra VLAN 3967, GIPo 225.0.0.0/15)\n       |\n       v  (LLDP + DHCP Discover on Infra VLAN 3967)\n[2] Seed Leaf ALPHA-LEAF-101 (Node 111) -> Registered -> Receives TEP 10.0.0.64/32\n       |\n       v  (Leaf 111 relays DHCP / LLDP upstream)\n[3] Spines ALPHA-SPINE-101/102 (Node 101/102) -> Registered -> TEP 10.0.0.65-66\n       |\n       v  (Spines relay downstream to remaining leaves)\n[4] Leaves 112..116 + APIC-ALPHA-02/03 join cluster -> Full IS-IS + COOP convergence\n```'
        },
        {
          title: 'Ryzyko kolizji Infra VLAN 3967 z zewnętrznymi przełącznikami',
          detail:
            'Ponieważ ACI rezerwuje Infra VLAN `3967` wewnętrznie na łączach fabryki i portach APIC, zewnętrzne przełączniki lub VMware vSwitch na portach dostępowych nie mogą przenosić `VLAN 3967`, o ile nie wdrożono specjalnych scenariuszy AVS/AVE lub Multi-Pod. W EuroForge sieci dostępowe mieszczą się w `101–120` oraz `1100–1199`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź, że `Infra VLAN 3967` nie koliduje z pulami statycznymi (`VP-PHYS-STATIC` `101–120`, `VP-L3OUT-STATIC` `3901–3910`), `TEP Pool 10.0.0.0/16` nie pokrywa się z podsieciami firmowymi, a wersje BIOS/ACI są zgodne. Ryzyko operacyjne: rejestracja z błędnym **Pod ID**, duplikatem **Node ID** lub literówką w Infra VLAN na `APIC-ALPHA-02/03` zatrzymuje węzły w stanie `discovering`/`inactive`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: jeśli leaf lub spine został zarejestrowany z błędnym Node ID (`np. 199 zamiast 113`) lub Pod ID, nie edytuj Node ID w locie. Wyrejestruj węzeł (`Remove From Controller`), wyczyść przełącznik (`setup-clean-config.sh` + restart), poczekaj aż `acidiag fnvread` usunie stary wpis i zarejestruj numer seryjny ponownie z właściwym Node ID.'
        }
      ],
      cliTitles: [
        'Weryfikacja rejestracji Fabric Node Vector (FNV) i przydziałów TEP przez acidiag fnvread (Simulated evidence)',
        'Inspekcja dzierżaw DHCP TEP i sąsiedztwa LLDP na początkowym leaf Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag fnvread` zwraca `Node 101/102` (`spine`, `Pod 1`), `Node 111..114` (`leaf`, `Pod 1`) oraz `Node 115/116` (`leaf`, `Pod 1`) w stanie `active` z adresami `/32` TEP z `10.0.0.0/16`; `moquery -c dhcpLease` potwierdza aktywne dzierżawy DHCP przypisane do numerów seryjnych przełączników.',
      comparisonTable: {
        title: 'Stany odkrywania fabryki ACI i główne przyczyny',
        headers: ['Stan fnvread / Fabric Membership', 'Znaczenie operacyjne', 'Pierwszy krok diagnostyczny', 'Działanie naprawcze'],
        rows: [
          ['undiscovered (brak na liście)', 'Leaf/Spine nie ukończył jeszcze wymiany LLDP + DHCP', 'Sprawdź optykę SFP/QSFP i LLDP na sąsiednim leaf/spine', 'Upewnij się, że porty są podniesione i wkładki wspierane'],
          ['discovering / inactive (TEP przydzielony)', 'Przełącznik pobrał TEP IP, lecz brakuje rejestracji lub zgodności certyfikatu/wersji', 'Sprawdź kolejkę Fabric Membership oraz politykę firmware APIC', 'Zatwierdź Node ID/Pod ID lub wyrównaj wersję oprogramowania'],
          ['active (in-service)', 'Węzeł zarejestrowany, IS-IS/COOP działają, odbiera polityki', 'Zweryfikuj `acidiag fnvread` oraz `show isis adjacency`', 'Gotowy do wdrażania polityk dzierżawców i dostępu'],
          ['decommissioned / unsupported', 'Węzeł wycofany z fabryki lub nieobsługiwany model sprzętowy', 'Sprawdź `fabricNode` `fabricSt` oraz macierz zgodności sprzętowej', 'Wyczyść przełącznik przed ponowną rejestracją lub wymień PID']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-LEAF-103 (Node 113) nie pojawia się na liście oczekujących Fabric Membership po podpięciu uplinków do ALPHA-SPINE-101/102',
          causes: [
            'Przełączniki spine `Node 101/102` nie zostały jeszcze zarejestrowane w `Pod 1`, więc nie mogą pełnić roli DHCP relay w Infra VLAN `3967` dla niższych leaf.',
            'Lub `Node 113` pracował wcześniej w fabryce testowej i nadal ma starą konfigurację na bootflash.'
          ],
          resolution: [
            'Najpierw sprawdź, czy `acidiag fnvread` pokazuje `Node 101` i `Node 102` w stanie `active`.',
            'Zaloguj się przez konsolę do `Node 113`, zweryfikuj `show lldp neighbors`, a jeśli obecna jest stara konfiguracja, uruchom `setup-clean-config.sh` i wykonaj `reload`.'
          ]
        },
        {
          symptom: 'APIC-ALPHA-02 nie dołącza do klastra z błędem „Cluster configuration mismatch” względem APIC-ALPHA-01',
          causes: [
            'W kreatorze konfiguracji `APIC-ALPHA-02` podano inny `Infra VLAN` (np. `3966` zamiast `3967`), `Fabric Name` lub `TEP Pool`.',
            'Lub `APIC-ALPHA-02` podłączono do niezarejestrowanego leaf bez łączności do `APIC-ALPHA-01` w `Infra VLAN 3967`.'
          ],
          resolution: [
            'Podłącz `APIC-ALPHA-02` do aktywnych leaf (`Node 111/112` lub `113/114`) z identycznymi wartościami `Fabric Name`, `TEP Pool 10.0.0.0/16` i `Infra VLAN 3967`.',
            'Ponów konfigurację początkową na `APIC-ALPHA-02` z dokładnymi parametrami klastra (w APIC `6.0(2)+` kreator Simplified Cluster Bringup rozsyła je automatycznie).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz dokładną sekwencję zdarzeń, gdy nowy przełącznik leaf (`ALPHA-LEAF-104`, Node 114) jest podłączany do `ALPHA-SPINE-101/102` i uruchamiany.',
          a: 'B1-B2: Nowy leaf używa LLDP i DHCP w Infra VLAN do pobrania adresu TEP od APIC, pojawia się w Fabric Membership do zatwierdzenia, a następnie pobiera polityki. Szczegóły Senior: (1) `Node 114` startuje w trybie ACI i rozsyła ramki LLDP z modelem oraz numerem seryjnym; (2) Aktywne `ALPHA-SPINE-101/102` rozpoznają sąsiada ACI i przekazują DHCP Discover przez `Infra VLAN 3967` do klastra APIC; (3) APIC przydziela `/32` TEP IP z `10.0.0.0/16` (`dhcpLease`) i umieszcza numer seryjny w kolejce Fabric Membership; (4) Po nadaniu `Pod 1`, `Node ID 114` i nazwy `ALPHA-LEAF-104` APIC weryfikuje certyfikat sprzętowy, nawiązuje TLS/OpFlex, ustawia `active` w `acidiag fnvread` i wypycha polityki bazowe. Pytanie uzupełniające: Dlaczego Node ID 1–100 są pomijane dla przełączników? Node ID `1–31` są zarezerwowane dla kontrolerów APIC, a numerację przełączników zaleca się zaczynać od `101+`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego po wdrożeniu produkcyjnym DC-ALPHA nie można bezinwazyjnie zmienić puli TEP (`10.0.0.0/16`) ani Infra VLAN (`3967`)?',
          a: 'B1-B2: Każdy kontroler, spine, leaf i wewnętrzne tunele zależą od puli TEP i Infra VLAN, więc zmiana wymaga odbudowy całej fabryki. Szczegóły Senior: Pula TEP i Infra VLAN obsługują trasowanie underlay IS-IS, replikację wewnątrzklastrową APIC, adresację VTEP VXLAN oraz enkapsulacje infrastrukturalne VMM. Zmiana któregokolwiek parametru unieważnia wszystkie dzierżawy `dhcpLease`, zrywa kworum APIC i wymusza czyszczenie kontrolerów oraz przełączników (`setup-clean-config.sh`). Pytanie uzupełniające: Co należy sprawdzić przed doborem puli TEP w nowym wdrożeniu? Brak nakładania się z adresacją korporacyjną, podsieciami L3Out i przyszłymi pulami Multi-Pod/Multi-Site (`10.1.0.0/16`, `10.2.0.0/16`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czym `acidiag fnvread` różni się od `moquery -c fabricNode` i kiedy inżynierowie sprawdzają oba polecenia?',
          a: 'B1-B2: `acidiag fnvread` pokazuje niskopoziomową lokalną tablicę Fabric Node Vector, natomiast `moquery -c fabricNode` odpytuje bazę obiektów APIC. Szczegóły Senior: `acidiag fnvread` sprawdza rozproszony wektor węzłów fabryki — niezbędne przy problemach synchronizacji warstwy danych APIC lub podczas RMA, gdy nieaktualny wpis zalega w FNV mimo usunięcia z GUI. `moquery -c fabricNode` prezentuje obiekt MIT (`dn`, `role`, `fabricSt`, `adSt`, `serial`, `version`). Porównanie obu ujawnia rozbieżności między intencją MIT a rozproszonym stanem FNV. Pytanie uzupełniające: Jaki stan widać w `fnvread` podczas automatycznej aktualizacji firmware przełącznika? Węzły przechodzą przez `discovering` / `inactive` do czasu zakończenia aktualizacji i restartu.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas rozbudowy DC-ALPHA inżynier podłącza nowy leaf z fabrycznym obrazem ACI znacznie starszym niż APIC 6.0(x), przez co automatyczne odkrywanie nie dochodzi do skutku. Jak zaprojektować bezpieczne wdrożenie?',
          a: 'B1-B2: Najpierw sprawdź macierz zgodności i skonfiguruj grupę firmware lub wgraj obraz przełącznika ręcznie przed okablowaniem, jeśli różnica wersji jest zbyt duża. Szczegóły Senior: APIC automatycznie aktualizuje nowo odkryte przełączniki tylko w granicach ścieżek uaktualnień z Cisco ACI Compatibility Matrix. Jeśli dostarczony leaf ma bardzo stary obraz 4.x/5.x spoza bezpośredniego wsparcia `6.0(x)`, wgraj docelowy obraz ACI przez USB/konsolę (`bootflash:`) lub w środowisku przejściowym przed podpięciem do produkcyjnych `ALPHA-SPINE-101/102`, a nowy Node ID przypisz z wyprzedzeniem do docelowej grupy Switch Firmware Group. Pytanie uzupełniające: Jak potwierdzić spójność wersji po rejestracji? Sprawdzić `fabricNode` `version` lub `show version` dla członków `acidiag fnvread`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie skokowego odkrywania fabryki i weryfikacja fnvread w DC-ALPHA',
        objectives: [
          'Prześledzić LLDP, Infra VLAN `3967` i przydział DHCP TEP od `APIC-ALPHA-01` przez `Node 111` do `ALPHA-SPINE-101`.',
          'Zweryfikować stan `acidiag fnvread` oraz obiektów `fabricNode` dla leaf i spine w `Pod 1`.'
        ],
        steps: [
          'Uruchom `acidiag fnvread` i sprawdź, czy każdy węzeł `DC-ALPHA` (`101-102`, `111-116`) ma poprawny `Pod ID = 1` oraz nazwę z inwentarza.',
          'Zbadaj `moquery -c dhcpLease`, aby potwierdzić powiązanie dzierżaw TEP z `10.0.0.0/16` z numerami seryjnymi przełączników.',
          'Wykonaj `moquery -c fabricNode -f \'fabric.Node.id=="111"\'` i potwierdź `fabricSt: active` oraz `adSt: on`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-apic-oob-vs-inband-mgmt
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-oob-vs-inband-mgmt',
    {
      title: 'Управління Out-of-Band (mgmt:oob) проти In-Band (mgmt:inb), контракти та ізоляція досяжності',
      designBrief:
        'Спроєктуйте ізольовані площини управління Out-of-Band (10.250.0.11/.12/.13/24) та опціонального In-Band усередині системного тенанта mgmt із явними контрактами vzBrCP, розділенням VRF і детермінованим пріоритетом виходу.',
      overview:
        'Кожен APIC, spine і leaf у EuroForge `DC-ALPHA` використовує дві окремі площини управління у вбудованому **тенанті `mgmt`**: **Out-of-Band (`mgmt:oob`, `mgmtOoB`)** через виділений порт `mgmt0` і **In-Band (`mgmt:inb`, `mgmtInB`)** через передні порти даних у **VRF `inb`** із виділеним Bridge Domain та управлінським EPG. На відміну від автономного NX-OS, де `mgmt0` відкритий за замовчуванням, ACI застосовує **модель білих списків zero-trust** навіть для управління: зовнішній доступ до HTTPS, SSH, SNMP, NTP, Syslog та TACACS+ вимагає явних **контрактів OOB або In-Band** та налаштування **Management Connectivity Preference**.',
      keyConcepts: [
        {
          term: 'Вбудовані VRF тенанта mgmt (oob проти inb)',
          detail: 'Тенант `mgmt` містить два окремі VRF: `oob` (ізольований до фізичних портів `mgmt0`, ніколи не маршрутизується через ASIC даних leaf) та `inb` (маршрутизується через VXLAN-фабрику через Bridge Domain `inb` і L3Out або статичний шлюз).'
        },
        {
          term: 'Статична адресація mgmtRsOoBStNode проти mgmtRsInBStNode',
          detail: 'Статичні IP управління привʼязуються до вузлів (`topology/pod-1/node-111`) через `mgmtRsOoBStNode` (`10.250.0.x/24`, GW `10.250.0.1`) у `mgmtOoB` та `mgmtRsInBStNode` у `mgmtInB`. OOB-адреси APIC (`10.250.0.11/.12/.13`) живуть на інтерфейсі `oobmgmt`.'
        },
        {
          term: 'Явні контракти управління (ooBContract / inBContract)',
          detail: 'Саме призначення OOB IP **не** відкриває SSH, HTTPS, NTP чи TACACS+. Потрібно привʼязати **Out-of-Band Contract** (`vzOOBBrCP`) між зовнішнім профілем (`mgmtExtMgmtEntity`) та EPG `default` у `mgmtOoB`, або стандартний `vzBrCP` для `mgmtInB`.'
        },
        {
          term: 'Пріоритет підключення управління (OOB проти In-Band)',
          detail: 'Ініційовані фабрикою сервіси (DNS, NTP, Syslog, SNMP-пастки, TACACS+/RADIUS) орієнтуються на **Connectivity Preference** (`oob` або `inband`) для вибору вихідного інтерфейсу. Якщо вибрано `inband` без робочого шлюзу `inb`, зовнішній AAA та NTP тихо падають.'
        }
      ],
      architectureDetails: [
        {
          title: 'Схема ізоляції OOB та In-Band у тенанті mgmt EuroForge',
          detail:
            'Розділення площин управління в EuroForge DC-ALPHA:\n```\n  OOB Mgmt Switch (10.250.0.1/24) <=== [mgmt0 physical ports] ===> APIC-01..03 (.11-.13)\n       (Tenant mgmt / VRF oob)                                      Leaves 111..116 / Spines\n       Contract: CON-OOB-MGMT (HTTPS 443, SSH 22, TACACS 49, NTP 123)\n\n  [Optional Data-Plane Mgmt]     <=== [Front-panel Data Ports] ===> In-Band EPG (VRF inb)\n       (Tenant mgmt / VRF inb)    Requires BD + Encap VLAN + L3Out / External GW\n```'
        },
        {
          title: 'Чому OOB-контракти відрізняються від звичайних тенантних контрактів',
          detail:
            'У площині даних політики `vzBrCP` програмуються в ASIC policy CAM. На порту `mgmt0` трафік оминає комутаційний ASIC і потрапляє на CPU-фільтри (`iptables`/CoPP), які формує **Out-of-Band Contract** (`vzOOBBrCP`) у `uni/tn-mgmt`. Відсутність фільтра `UDP/123` або `TCP/49` блокує NTP і TACACS+ на рівні CPU вузла.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: підтвердьте, що `10.250.0.0/24` не перетинається з підмережами тенантів чи пулом TEP (`10.0.0.0/16`), а OOB-контракт дозволяє `HTTPS (443)`, `SSH (22)` та `ICMP` із підмережі адміністратора перед звуженням `0.0.0.0/0`. Операційний ризик: видалення або помилкове звуження активного OOB-контракту миттєво блокує GUI/SSH до `APIC-ALPHA-01/02/03`, вимагаючи відновлення через консоль **CIMC KVM**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зробіть знімок `configSnapshot` перед редагуванням контрактів `uni/tn-mgmt` або перемиканням **Connectivity Preference**. Якщо доступ до GUI/REST зник, підключіться через CIMC vKVM консоль до `APIC-ALPHA-01`, перевірте `moquery -c vzOOBBrCP` або запустіть відкат до попереднього знімка.'
        }
      ],
      cliTitles: [
        'Перевірка статичних привʼязок OOB та In-Band у тенанті mgmt (Simulated evidence)',
        'Перевірка активних OOB-фільтрів та стану IP/маршрутів mgmt0 на leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c mgmtRsOoBStNode` повертає статичні привʼязки `10.250.0.0/24` (`gw=10.250.0.1`) для `APIC-ALPHA-01/02/03`, `Node 101/102` і `Node 111..116`; `moquery -c mgmtConnectivityPrefs` показує `interfacePref: ooband`, а `vzOOBBrCP` дозволяє `TCP/443`, `TCP/22`, `TCP/49` і `UDP/123`.',
      comparisonTable: {
        title: 'Порівняння площин управління Out-of-Band (mgmt:oob) та In-Band (mgmt:inb)',
        headers: ['Критерій', 'Out-of-Band (mgmt:oob)', 'In-Band (mgmt:inb)'],
        rows: [
          ['Фізичний інтерфейс і VRF', 'Виділений порт `mgmt0`; VRF `mgmt:oob`', 'Передні порти фабрики leaf; VRF `mgmt:inb`'],
          ['Незалежність від відмов', 'Переживає повну відмову data plane leaf/spine', 'Залежить від VXLAN-фабрики та здоровʼя BD/L3Out'],
          ['Обʼєктна модель контрактів', 'Out-of-Band Contract (`vzOOBBrCP`) + External Mgmt Profile', 'Стандартний контракт (`vzBrCP`) між `mgmtInB` EPG та L3Out'],
          ['Роль у EuroForge', 'Обовʼязкова основна площина (`10.250.0.11/.12/.13/24`) для APIC, NDO, AAA', 'Опціональна вторинна площина для телеметрії за наявності L3Out']
        ]
      },
      troubleshooting: [
        {
          symptom: 'OOB-комутатор бачить ARP MAC-адреси APIC-ALPHA-01 на 10.250.0.11, але підключення HTTPS (443) і SSH (22) падають за таймаутом',
          causes: [
            'Статичну IP `mgmtRsOoBStNode` налаштовано, але до `mgmtOoB` та `mgmtExtMgmtEntity` не привʼязано контракт `vzOOBBrCP` для підмережі адміністратора.',
            'Або OOB-фільтр дозволяє лише `TCP/443`, опускаючи `TCP/22` чи двонапрямні правила.'
          ],
          resolution: [
            'Підключіться через CIMC KVM консоль APIC і перевірте `moquery -c vzOOBBrCP` та `moquery -c mgmtInstP`.',
            'Додайте OOB-контракт із дозволом `TCP/443`, `TCP/22` та `ICMP` із підмережі бастіону EuroForge.'
          ]
        },
        {
          symptom: 'Синхронізація NTP та вхід через TACACS+ не працюють на всіх leaf попри робочий OOB-шлюз 10.250.0.1',
          causes: [
            '`mgmtConnectivityPrefs` перемкнули на `inband`, хоча `mgmt:inb` не має робочого шлюзу або L3Out.',
            'Або OOB-контракт дозволяє лише вхідний `TCP/443`, пропускаючи `UDP/123` (NTP) і `TCP/49` (TACACS+).'
          ],
          resolution: [
            'Перевірте `moquery -c mgmtConnectivityPrefs` і встановіть `interfacePref: ooband`, якщо окремий шлях `inb` не проєктовано.',
            'Додайте `UDP/123` і `TCP/49` у фільтри `vzOOBBrCP` та перевірте `show ntp peers` на leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженер може бачити ARP чи пінг до OOB IP контролера APIC (`10.250.0.11`), але отримувати блокування HTTPS і SSH?',
          a: 'B1-B2: ACI примусово застосовує контракти білого списку навіть для Out-of-Band управління, тож IP без OOB-контракту блокує прикладні порти. Деталі Senior: У `uni/tn-mgmt` обʼєкт `mgmtRsOoBStNode` задає IP/шлюз, тоді як **Out-of-Band Contracts** (`vzOOBBrCP`), надані EPG `mgmtOoB` і спожиті `mgmtExtMgmtEntity`, формують CPU-фільтри управління. Без явних записів фільтрів для `TCP/443`, `TCP/22` або `ICMP` пакети відкидаються. Уточнення: Як відновитися при випадковому видаленні OOB-контракту? Через апаратну консоль CIMC KVM/SOL або через In-Band, якщо він попередньо налаштований.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яке архітектурне призначення `mgmtConnectivityPrefs` (`Connectivity Preference`) і що ламається при його помилковій зміні?',
          a: 'B1-B2: Вона визначає, чи використовуватиме фабрика Out-of-Band чи In-Band для вихідних сервісів на кшталт NTP, DNS і TACACS+. Деталі Senior: Коли на `Node 111..116` існують одночасно `mgmtOoB` і `mgmtInB`, сервіси управління потребують детермінованої таблиці маршрутизації (`oob` чи `inb`). Перемикання `interfacePref` на `inband` без активного `inb` BD та L3Out руйнує NTP, Syslog, SNMP-пастки й зовнішній AAA, навіть якщо `mgmt0` відповідає на SSH. Уточнення: Чи можуть окремі сервіси перевизначити глобальний вибір? Так, окремі політики (наприклад, AAA чи Syslog) дають змогу явно обрати `epgDn` (`oob` або `inb`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Порівняйте шлях трафіку In-Band управління (`mgmt:inb`) зі шляхом Out-of-Band (`mgmt:oob`).',
          a: 'B1-B2: OOB іде через окремі кабелі `mgmt0` у виділений OOB-комутатор, тоді як In-Band маршрутизується через VXLAN-фабрику ACI через BD і L3Out. Деталі Senior: `mgmt:oob` оминає передні ASIC комутаторів і працює навіть при повному збої data plane (`10.250.0.0/24`). `mgmt:inb` потребує Bridge Domain `inb`, інкапсуляції VLAN, `mgmtRsInBStNode`, L3Out у VRF `inb` і стандартних `vzBrCP` контрактів — це дає високу пропускну здатність для телеметрії, але створює спільну долю з аплинками фабрики. Уточнення: Що станеться з `mgmt:inb` на APIC при падінні Infra VLAN `3967`? Оскільки In-Band пакети APIC проходять через його VIC-порти, втрата звʼязку з leaf перериває `mgmt:inb`.',
          difficulty: 'Senior'
        },
        {
          q: 'Спроєктуйте відмовостійку архітектуру управління для EuroForge DC-ALPHA, яка задовольнить аудит zero-trust і забезпечить аварійне відновлення.',
          a: 'B1-B2: Утримуйте OOB в ізольованому VRF управління (`10.250.0.0/24`) із жорсткими OOB-контрактами для бастіону та поєднайте з консольним доступом CIMC. Деталі Senior: Застосуйте чотири контролі: (1) Виділені OOB-комутатори (`10.250.0.0/24`, GW `10.250.0.1`) для `APIC-ALPHA-01/02/03` та всіх `mgmt0`; (2) Заміна `0.0.0.0/0` у `mgmtExtMgmtEntity` на конкретні CIDR бастіону, `NDO-CLUSTER-01` (`10.250.0.50`), ISE/TACACS+ і NTP у `vzOOBBrCP`; (3) `mgmtConnectivityPrefs` = `ooband`; (4) Окрема підмережа для апаратних портів CIMC BMC, щоб помилковий OOB-контракт ніколи не блокував консоль. Уточнення: Через яку площину `NDO-CLUSTER-01` має керувати APIC у EuroForge? Через виділену OOB-мережу `10.250.0.0/24`, щоб зміни фабрики не розривали оркестрацію.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит привʼязок OOB, контрактів та пріоритету управління в тенанті mgmt',
        objectives: [
          'Перевірити обʼєкти `mgmtRsOoBStNode` і `vzOOBBrCP` у `uni/tn-mgmt` для EuroForge `DC-ALPHA`.',
          'Підтвердити, що `mgmtConnectivityPrefs` узгоджує вихідний управлінський трафік зі шлюзом `10.250.0.1`.'
        ],
        steps: [
          'Виконайте `moquery -c mgmtRsOoBStNode` і перевірте привʼязку `topology/pod-1/node-1..3` та `node-111..116` до `10.250.0.0/24` із `gw=10.250.0.1`.',
          'Запустіть `moquery -c vzOOBBrCP` для перевірки явних фільтрів `443`, `22`, `49` і `123`.',
          'Переконайтеся, що `moquery -c mgmtConnectivityPrefs` показує `interfacePref: ooband`.'
        ]
      }
    },
    {
      title: 'Zarządzanie Out-of-Band (mgmt:oob) vs In-Band (mgmt:inb), kontrakty i izolacja osiągalności',
      designBrief:
        'Zaprojektuj odizolowane płaszczyzny zarządzania Out-of-Band (10.250.0.11/.12/.13/24) oraz opcjonalnego In-Band w systemowym dzierżawcy mgmt z jawnymi kontraktami vzBrCP, separacją VRF i deterministyczną preferencją wyjścia.',
      overview:
        'Każdy APIC, spine i leaf w EuroForge `DC-ALPHA` uczestniczy w dwóch odrębnych płaszczyznach zarządzania wbudowanego **dzierżawcy `mgmt`**: **Out-of-Band (`mgmt:oob`, `mgmtOoB`)** przez dedykowany port `mgmt0` oraz **In-Band (`mgmt:inb`, `mgmtInB`)** przez przednie porty danych w **VRF `inb`** z dedykowanym Bridge Domain i EPG zarządzania. W przeciwieństwie do klasycznego NX-OS, gdzie `mgmt0` jest otwarty domyślnie, ACI wymusza **model białej listy zero-trust** również na płaszczyźnie zarządzania: ruch HTTPS, SSH, SNMP, NTP, Syslog i TACACS+ wymaga jawnych **kontraktów OOB lub In-Band** oraz konfiguracji **Management Connectivity Preference**.',
      keyConcepts: [
        {
          term: 'Wbudowane VRF dzierżawcy mgmt (oob vs inb)',
          detail: 'Dzierżawca `mgmt` zawiera dwa osobne VRF: `oob` (ograniczony do fizycznych portów `mgmt0`, nigdy nieprzekazywany przez ASIC danych leaf) oraz `inb` (trasowany przez fabrykę VXLAN przez Bridge Domain `inb` i L3Out lub statyczną bramę).'
        },
        {
          term: 'Statyczne adresowanie mgmtRsOoBStNode vs mgmtRsInBStNode',
          detail: 'Statyczne adresy IP zarządzania wiąże się z węzłami (`topology/pod-1/node-111`) za pomocą `mgmtRsOoBStNode` (`10.250.0.x/24`, GW `10.250.0.1`) w `mgmtOoB` oraz `mgmtRsInBStNode` w `mgmtInB`. Adresy OOB APIC (`10.250.0.11/.12/.13`) rezydują na interfejsie `oobmgmt`.'
        },
        {
          term: 'Jawne kontrakty zarządzania (ooBContract / inBContract)',
          detail: 'Samo przypisanie IP OOB **nie** otwiera SSH, HTTPS, NTP ani TACACS+. Należy podpiąć **Out-of-Band Contract** (`vzOOBBrCP`) między zewnętrznym profilem (`mgmtExtMgmtEntity`) a EPG `default` w `mgmtOoB`, lub standardowy `vzBrCP` dla `mgmtInB`.'
        },
        {
          term: 'Preferencja łączności zarządzania (OOB vs In-Band)',
          detail: 'Usługi inicjowane przez fabrykę (DNS, NTP, Syslog, pułapki SNMP, TACACS+/RADIUS) sprawdzają **Connectivity Preference** (`oob` lub `inband`), aby wybrać interfejs wyjściowy. Wybranie `inband` bez sprawnej bramy `inb` po cichu przerywa AAA i NTP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Plan izolacji OOB vs In-Band w dzierżawcy mgmt EuroForge',
          detail:
            'Separacja płaszczyzn zarządzania w EuroForge DC-ALPHA:\n```\n  OOB Mgmt Switch (10.250.0.1/24) <=== [mgmt0 physical ports] ===> APIC-01..03 (.11-.13)\n       (Tenant mgmt / VRF oob)                                      Leaves 111..116 / Spines\n       Contract: CON-OOB-MGMT (HTTPS 443, SSH 22, TACACS 49, NTP 123)\n\n  [Optional Data-Plane Mgmt]     <=== [Front-panel Data Ports] ===> In-Band EPG (VRF inb)\n       (Tenant mgmt / VRF inb)    Requires BD + Encap VLAN + L3Out / External GW\n```'
        },
        {
          title: 'Dlaczego kontrakty OOB różnią się od standardowych kontraktów dzierżawcy',
          detail:
            'W płaszczyźnie danych polityki `vzBrCP` trafiają do sprzętowego policy CAM w ASIC. Na porcie `mgmt0` ruch omija ASIC przełączający i trafia na filtry CPU (`iptables`/CoPP) zaprogramowane przez **Out-of-Band Contract** (`vzOOBBrCP`) w `uni/tn-mgmt`. Brak reguły `UDP/123` lub `TCP/49` zrzuca NTP i TACACS+ na CPU węzła.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: upewnij się, że `10.250.0.0/24` nie koliduje z podsieciami dzierżawców ani pulą TEP (`10.0.0.0/16`), a kontrakt OOB zezwala na `HTTPS (443)`, `SSH (22)` i `ICMP` z podsieci hosta skokowego przed zawężeniem `0.0.0.0/0`. Ryzyko operacyjne: usunięcie lub zbytnie zawężenie aktywnego kontraktu OOB natychmiast odcina GUI/SSH do `APIC-ALPHA-01/02/03`, wymuszając odzyskiwanie przez konsolę **CIMC KVM**.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przed edycją kontraktów `uni/tn-mgmt` lub przełączeniem **Connectivity Preference** wykonaj migawkę `configSnapshot`. Jeśli dostęp GUI/REST zniknie, połącz się przez konsolę CIMC vKVM do `APIC-ALPHA-01`, sprawdź `moquery -c vzOOBBrCP` albo wycofaj konfigurację do poprzedniej migawki.'
        }
      ],
      cliTitles: [
        'Weryfikacja statycznych powiązań OOB i In-Band w dzierżawcy mgmt (Simulated evidence)',
        'Sprawdzenie aktywnych filtrów OOB oraz stanu IP/tras mgmt0 na przełączniku leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c mgmtRsOoBStNode` zwraca statyczne przypisania `10.250.0.0/24` (`gw=10.250.0.1`) dla `APIC-ALPHA-01/02/03`, `Node 101/102` i `Node 111..116`; `moquery -c mgmtConnectivityPrefs` potwierdza `interfacePref: ooband`, a `vzOOBBrCP` dopuszcza `TCP/443`, `TCP/22`, `TCP/49` i `UDP/123`.',
      comparisonTable: {
        title: 'Porównanie płaszczyzn zarządzania Out-of-Band (mgmt:oob) i In-Band (mgmt:inb)',
        headers: ['Atrybut', 'Out-of-Band (mgmt:oob)', 'In-Band (mgmt:inb)'],
        rows: [
          ['Interfejs fizyczny i VRF', 'Dedykowany port `mgmt0`; VRF `mgmt:oob`', 'Przednie porty fabryki leaf; VRF `mgmt:inb`'],
          ['Niezależność od awarii', 'Przetrwa całkowitą awarię płaszczyzny danych leaf/spine', 'Zależy od kondycji fabryki VXLAN oraz BD/L3Out'],
          ['Model obiektów kontraktów', 'Out-of-Band Contract (`vzOOBBrCP`) + External Mgmt Profile', 'Standardowy kontrakt (`vzBrCP`) między `mgmtInB` EPG a L3Out'],
          ['Rola w EuroForge', 'Obowiązkowa główna płaszczyzna (`10.250.0.11/.12/.13/24`) dla APIC, NDO i AAA', 'Opcjonalna płaszczyzna dodatkowa do telemetrii przy istniejącym L3Out']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik OOB widzi wpis ARP dla APIC-ALPHA-01 na 10.250.0.11, lecz sesje HTTPS (443) i SSH (22) przekraczają limit czasu',
          causes: [
            'Skonfigurowano statyczne IP `mgmtRsOoBStNode`, ale nie powiązano kontraktu `vzOOBBrCP` między `mgmtOoB` a `mgmtExtMgmtEntity` dla podsieci administratora.',
            'Lub filtr OOB dopuszcza tylko `TCP/443`, pomijając `TCP/22` albo ruch powrotny.'
          ],
          resolution: [
            'Połącz się przez konsolę CIMC KVM do APIC i sprawdź `moquery -c vzOOBBrCP` oraz `moquery -c mgmtInstP`.',
            'Podepnij kontrakt OOB zezwalający na `TCP/443`, `TCP/22` i `ICMP` z podsieci bastionu EuroForge.'
          ]
        },
        {
          symptom: 'Synchronizacja NTP i logowania TACACS+ przestają działać na wszystkich leaf mimo sprawnej bramy OOB 10.250.0.1',
          causes: [
            '`mgmtConnectivityPrefs` przełączono na `inband`, mimo że `mgmt:inb` nie posiada działającej bramy domyślnej ani L3Out.',
            'Lub kontrakt OOB przepuszcza tylko przychodzący `TCP/443`, blokując wychodzące `UDP/123` (NTP) i `TCP/49` (TACACS+).'
          ],
          resolution: [
            'Sprawdź `moquery -c mgmtConnectivityPrefs` i ustaw `interfacePref: ooband`, jeśli ścieżka `inb` nie jest celowo wdrożona.',
            'Dodaj `UDP/123` i `TCP/49` do filtrów `vzOOBBrCP` oraz sprawdź `show ntp peers` na leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynier widzi ARP lub ping do adresu OOB APIC (`10.250.0.11`), a mimo to połączenia HTTPS i SSH są blokowane?',
          a: 'B1-B2: ACI wymusza kontrakty białej listy nawet w zarządzaniu Out-of-Band, więc samo przypisanie IP bez kontraktu OOB blokuje porty aplikacyjne. Szczegóły Senior: W `uni/tn-mgmt` obiekt `mgmtRsOoBStNode` ustawia adres IP i bramę, natomiast **Out-of-Band Contracts** (`vzOOBBrCP`), dostarczane przez `mgmtOoB` i konsumowane przez `mgmtExtMgmtEntity`, programują filtry CPU zarządzania. Bez jawnych filtrów dla `TCP/443`, `TCP/22` lub `ICMP` pakiety są zrzucane. Pytanie uzupełniające: Jak odzyskać dostęp po przypadkowym usunięciu kontraktu OOB? Przez sprzętową konsolę CIMC KVM/SOL lub przez In-Band, jeśli był wcześniej skonfigurowany.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaką rolę pełni `mgmtConnectivityPrefs` (`Connectivity Preference`) i co psuje jego błędna konfiguracja?',
          a: 'B1-B2: Określa, czy fabryka ma używać Out-of-Band czy In-Band dla usług inicjowanych przez węzły, takich jak NTP, DNS i TACACS+. Szczegóły Senior: Gdy na `Node 111..116` istnieją równocześnie adresy `mgmtOoB` i `mgmtInB`, demony zarządzające potrzebują jednoznacznego interfejsu źródłowego (`oob` vs `inb`). Ustawienie `interfacePref` na `inband` bez działającego BD `inb` i L3Out psuje NTP, Syslog, SNMP i zewnętrzne AAA, mimo że `mgmt0` odpowiada na przychodzące SSH. Pytanie uzupełniające: Czy wybrane usługi mogą nadpisać preferencję globalną? Tak, niektóre polityki (np. grupy AAA lub Syslog) pozwalają jawnie wskazać `epgDn` (`oob` lub `inb`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Porównaj sposób działania zarządzania In-Band (`mgmt:inb`) z Out-of-Band (`mgmt:oob`).',
          a: 'B1-B2: OOB korzysta z dedykowanych kabli `mgmt0` do osobnego przełącznika OOB, podczas gdy In-Band trasuje pakiety zarządzania przez fabrykę VXLAN ACI przez BD i L3Out. Szczegóły Senior: `mgmt:oob` omija przednie układy ASIC przełączników i działa nawet podczas awarii płaszczyzny danych (`10.250.0.0/24`). `mgmt:inb` wymaga Bridge Domain `inb`, enkapsulacji VLAN, `mgmtRsInBStNode`, L3Out w VRF `inb` oraz zwykłych kontraktów `vzBrCP` — zapewnia wyższą przepustowość dla telemetrii kosztem współdzielenia losu z łączami fabryki. Pytanie uzupełniające: Co się dzieje z `mgmt:inb` na APIC przy awarii Infra VLAN `3967`? Ruch In-Band APIC przechodzi przez porty VIC, więc utrata łączności z leaf zrywa `mgmt:inb`.',
          difficulty: 'Senior'
        },
        {
          q: 'Zaprojektuj odporną architekturę zarządzania dla EuroForge DC-ALPHA, spełniającą wymogi audytu zero-trust i awaryjnego odzyskiwania.',
          a: 'B1-B2: Utrzymuj OOB w odizolowanym VRF (`10.250.0.0/24`) z rygorystycznymi kontraktami OOB dla hostów skokowych i połącz je z dostępem konsolowym CIMC. Szczegóły Senior: Wdróż cztery mechanizmy: (1) Dedykowane przełączniki OOB (`10.250.0.0/24`, GW `10.250.0.1`) dla `APIC-ALPHA-01/02/03` i portów `mgmt0`; (2) Zastąp `0.0.0.0/0` w `mgmtExtMgmtEntity` ścisłymi prefiksami bastionu, `NDO-CLUSTER-01` (`10.250.0.50`), ISE/TACACS+ i NTP w `vzOOBBrCP`; (3) Ustaw `mgmtConnectivityPrefs` na `ooband`; (4) Wydziel osobną podsieć dla portów BMC CIMC, aby błędny kontrakt OOB nigdy nie odciął konsoli ratunkowej. Pytanie uzupełniające: Przez którą płaszczyznę `NDO-CLUSTER-01` powinien łączyć się z APIC w EuroForge? Przez dedykowaną sieć OOB `10.250.0.0/24`, aby zmiany w fabryce nie zrywały orkiestracji.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt powiązań OOB, kontraktów oraz preferencji łączności w dzierżawcy mgmt',
        objectives: [
          'Sprawdzić obiekty `mgmtRsOoBStNode` i `vzOOBBrCP` w `uni/tn-mgmt` dla EuroForge `DC-ALPHA`.',
          'Potwierdzić zgodność `mgmtConnectivityPrefs` z bramą wyjściową OOB `10.250.0.1`.'
        ],
        steps: [
          'Uruchom `moquery -c mgmtRsOoBStNode` i zweryfikuj przypisania `topology/pod-1/node-1..3` oraz `node-111..116` do `10.250.0.0/24` z `gw=10.250.0.1`.',
          'Wykonaj `moquery -c vzOOBBrCP`, aby potwierdzić jawne filtry dla portów `443`, `22`, `49` i `123`.',
          'Zweryfikuj, że `moquery -c mgmtConnectivityPrefs` zwraca `interfacePref: ooband`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-apic-aaa-tacacs-radius-rbac
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-aaa-tacacs-radius-rbac',
    {
      title: 'Зовнішній AAA (TACACS+ / RADIUS), локальний Fallback, Security Domains, права RBAC та Login Domains',
      designBrief:
        'Забезпечте централізований доступ адміністраторів через ISE/TACACS+ та RADIUS на APIC-ALPHA-01/02/03 із Login Domains, доменами безпеки Security Domains (aaaDomain) між TEN-PRODUCTION і TEN-DEVELOPMENT, ролями RBAC та надійним локальним fallback.',
      overview:
        'Cisco ACI забезпечує гранульоване мультитенантне управління, відокремлюючи **автентифікацію** (хто ви — через **Login Domains** та **`aaaTacacsPlusProvider` / `aaaRadiusProvider`**) від **авторизації** (яку частину MIT вам дозволено змінювати — через **Security Domains `aaaDomain`** та **ролі RBAC**). Зовнішній AAA використовує атрибути Cisco (`cisco-av-pair=shell:domains=...`) від ISE для відображення операторів у `TEN-PRODUCTION`, `TEN-DEVELOPMENT` або `all` із масками `read`/`write`. Важливо розуміти межі **резервування (`fallback` проти `DefaultAuth`)** та застереження безпеки **TACACS+ RFC 8907** (12-байтний заголовок у відкритому вигляді та MD5 XOR-обфускація тіла замість шифрування TLS — що потребує ізольованої OOB-мережі або **RFC 9887 TLS 1.3**, де підтримується).',
      keyConcepts: [
        {
          term: 'Login Domains (aaaLoginDomain), DefaultAuth та Fallback',
          detail: '`aaaLoginDomain` привʼязує область автентифікації (`tacacs`, `radius`, `ldap`, `saml`, `local`) і групу провайдерів до префікса входу (`apic#<domain>\\user`). Коли зовнішні сервери доступні й повертають **Access-Reject**, APIC відхиляє вхід і **не** переходить на локальні паролі; локальний **Fallback** спрацьовує лише при недосяжності зовнішнього AAA або явному `apic#fallback\\admin`.'
        },
        {
          term: 'Розмежування через Security Domains (aaaDomain)',
          detail: 'Кожен тенант (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) і блок доступу фабрики може мати тег `aaaDomain`. Вбудовані домени — `all` і `infra`. Користувач із правами лише на `DOM-DEV` бачить і редагує `TEN-DEVELOPMENT`, не маючи доступу до `TEN-PRODUCTION`.'
        },
        {
          term: 'Ролі RBAC, права Read/Write та Cisco AV-Pairs',
          detail: 'Відповідь TACACS+/RADIUS несе `shell:domains=<domain>/<write-roles>/<read-roles>` (наприклад, `shell:domains=DOM-PROD/tenant-admin/`). Без коректного відображення домену й ролі в AV-парі ISE пропустить перевірку пароля, але APIC відхилить сесію через брак привілеїв.'
        },
        {
          term: 'TACACS+ (RFC 8907) проти RADIUS та досяжність через Management EPG',
          detail: 'Класичний TACACS+ (`TCP/49`, RFC 8907) залишає 12-байтний заголовок відкритим і застосовує MD5 XOR-обфускацію замість сучасного TLS-шифрування (рішення — RFC 9887 TLS 1.3 або ізольована OOB-мережа). Обидва `aaaTacacsPlusProvider` і `aaaRadiusProvider` вимагають вибору **Management EPG** (`epgDn`, `oob-default`) і правил `vzOOBBrCP`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр зовнішнього AAA та RBAC у Cisco ACI',
          detail:
            'Потік автентифікації й авторизації:\n```\n  Operator Login (apic#ISE-TACACS\\netops) OR API aaaLogin\n         |\n         v\n  [1] aaaLoginDomain -> Provider Group (aaaTacacsPlusProvider via mgmt:oob)\n         |--- Reachable & Valid   --> Parse cisco-av-pair (shell:domains=...)\n         |--- Reachable & Reject  --> DENY IMMEDIATELY (No local fallback!)\n         |--- Unreachable/Timeout --> Consult Fallback Domain (apic#fallback\\admin)\n         v\n  [2] Map aaaDomain (e.g., DOM-PROD -> TEN-PRODUCTION) + RBAC Role (write/read)\n         v\n  [3] MIT Access Check on every GUI click / REST POST / moquery\n```'
        },
        {
          title: 'Життєвий цикл веб-токенів проти RADIUS CoA',
          detail:
            'На відміну від комутаторів доступу 802.1X із RADIUS CoA (RFC 5176), сесії управління APIC перевіряються під час входу (`aaaLogin`) й отримують обмежений у часі криптографічний токен (`pkiWebTokenData` `webtokenTimeoutSeconds`) з оновленням `aaaRefresh`. Відкликання облікового запису в ISE блокує нові входи й оновлення токена, тоді як активний токен діє до завершення таймера чи `aaaLogout`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте, що `vzOOBBrCP` дозволяє `TCP/49` (TACACS+) або `UDP/1812-1813` (RADIUS) до ISE, спільні ключі збігаються, а обліковий запис `apic#fallback\\admin` перевірено в окремому вікні. Операційний ризик: переведення `DefaultAuth` на хибно налаштований TACACS+ без робочого `fallback` блокує всіх адміністраторів при втраті ISE.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: завжди тримайте перевірений локальний обліковий запис `apic#fallback\\admin` і відкриту другу SSH/GUI сесію під час тестування змін `aaaLoginDomain`. Якщо зовнішній AAA повертає хибні AV-пари або не відповідає, увійдіть через `apic#fallback\\admin` (або консоль CIMC) і поверніть `DefaultAuth` на `local`.'
        }
      ],
      cliTitles: [
        'Перевірка Login Domains, Security Domains та провайдерів TACACS+/RADIUS в APIC (Simulated evidence)',
        'Перевірка політики таймауту веб-токена та журналу входів/змін AAA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c aaaLoginDomain` виводить `DefaultAuth` (`realm=tacacs`) та `fallback` (`realm=local`); `moquery -c aaaDomain` містить `all`, `infra`, `DOM-PROD` і `DOM-DEV`; `aaaTacacsPlusProvider` привʼязаний до `uni/tn-mgmt/mgmtp-default/oob-default` на порту `49`, а `aaaSessionLR` фіксує домени входу.',
      comparisonTable: {
        title: 'Зовнішні протоколи AAA та механізми авторизації в Cisco APIC',
        headers: ['Механізм', 'Транспорт і застереження безпеки', 'Відображення авторизації / прав', 'Сценарій застосування в EuroForge'],
        rows: [
          ['TACACS+ (`aaaTacacsPlusProvider`)', 'TCP/49; RFC 8907 використовує 12-байтний відкритий заголовок і MD5 XOR-обфускацію (потрібен ізольований OOB або RFC 9887 TLS 1.3)', 'Cisco AV-Pair `shell:domains` + облік команд', 'Пріоритет для адміністрування APIC/комутаторів через ISE'],
          ['RADIUS (`aaaRadiusProvider`)', 'UDP/1812-1813 (або RadSec/TLS); шифрує атрибут User-Password через MD5 authenticator', 'Vendor-Specific Attribute (`Cisco-AVPair`) `shell:domains`', 'Стандартизований вхід без детального обліку CLI-команд'],
          ['Локальний Fallback (`fallback` domain)', 'Внутрішня шифрована база APIC, реплікована на 3 вузли', 'Локальні `aaaUser` -> `aaaUserDomain` -> `aaaUserRole`', 'Аварійний доступ через `apic#fallback\\\\admin` при відмові ISE'],
          ['Security Domain (`aaaDomain`)', 'Тег піддерева MIT на тенантах (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`)', 'Обмежує радіус дій read/write для кожної команди', 'Ізолює DevOps (`TEN-DEVELOPMENT`) від продакшену (`TEN-PRODUCTION`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Журнал ISE показує «Authentication Passed», але APIC GUI відхиляє вхід із повідомленням «Authorization failed / No privileges»',
          causes: [
            'Профіль авторизації ISE не повернув `cisco-av-pair` (`shell:domains=...`) або містить помилку в регістрі назви Security Domain / ролі (`DOM-PROD` проти `dom-prod`).',
            'Або домен `aaaDomain` `DOM-PROD` не створено на APIC у розділі `Admin -> AAA -> Security Domains`.'
          ],
          resolution: [
            'Виконайте `moquery -c aaaDomain` та `moquery -c aaaRole` на APIC для перевірки точних назв доменів і ролей із урахуванням регістру.',
            'Виправте профіль ISE на `shell:domains=DOM-PROD/tenant-admin/` (або `all/admin/`) і повторіть перевірку входу.'
          ]
        },
        {
          symptom: 'Адміністратор намагається увійти з локальним аварійним паролем, поки сервер TACACS+ доступний, і отримує відмову',
          causes: [
            'Оскільки TACACS+ доступний і повернув `FAIL` (Access-Reject), APIC суворо забороняє автоматичний перехід на локальний fallback.',
            'Оператор не вказав префікс `apic#fallback\\admin` у полі імені користувача.'
          ],
          resolution: [
            'Виконайте вхід із явним префіксом `apic#fallback\\<local-user>` у GUI/SSH або `aaaLogin.json` (`"name": "apic#fallback\\\\admin"`).',
            'Перевірте в `Admin -> AAA -> Authentication`, що домен `fallback` активний.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як ACI розділяє автентифікацію та авторизацію за допомогою `aaaLoginDomain` і `aaaDomain`?',
          a: 'B1-B2: `aaaLoginDomain` визначає сервер перевірки пароля (TACACS+, RADIUS, Local), а `aaaDomain` — до яких тенантів і обʼєктів фабрики користувач має доступ. Деталі Senior: Під час входу на `APIC-ALPHA-01` вибраний `aaaLoginDomain` (`DefaultAuth` або `apic#<domain>\\user`) скеровує запит на ISE (`aaaTacacsPlusProvider` через `mgmt:oob`). ISE повертає `cisco-av-pair` (`shell:domains=<domain>/<write>/<read>`), який APIC зіставляє з доменами безпеки `aaaDomain` (`all`, `infra`, `DOM-PROD`, `DOM-DEV`) і ролями RBAC. Уточнення: Що побачить користувач із правами лише на `DOM-DEV`, відкривши `TEN-PRODUCTION`? Обʼєкти `TEN-PRODUCTION` будуть приховані або заблоковані відповідно до меж домену безпеки.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому локальний fallback НЕ спрацьовує, коли інженер помиляється в паролі TACACS+ за працюючого ISE?',
          a: 'B1-B2: Fallback активується лише тоді, коли зовнішні сервери AAA недосяжні або перевищили таймаут, а не коли сервер відкинув невірний пароль. Деталі Senior: Дозвіл fallback при `Access-Reject` дав би змогу обходити централізовану MFA та політики блокування через перебір локальних паролів. APIC переходить у fallback автоматично лише після таймауту всіх провайдерів у групі, або при явному виборі домену входу `apic#fallback\\admin`. Уточнення: Як REST-скрипт може викликати локальний домен fallback? Передавши `"name": "apic#fallback\\\\admin"` у JSON-тілі `aaaLogin`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яке застереження безпеки стосується класичного TACACS+ (`RFC 8907`) між APIC та ISE і як EuroForge має його помʼякшити?',
          a: 'B1-B2: Класичний TACACS+ лише обфускує тіло пакета через MD5 XOR і лишає 12-байтний заголовок відкритим, тому потребує захищеного OOB-каналу або TLS 1.3. Деталі Senior: За RFC 8907 TACACS+ не забезпечує сучасного AEAD-шифрування (12-байтний заголовок у відкритому вигляді + MD5 XOR на тілі). У EuroForge слід ізолювати `aaaTacacsPlusProvider` у виділеній OOB-мережі (`10.250.0.0/24` через `mgmt:oob` EPG) зі стійкими ключами та жорсткими списками `vzOOBBrCP`, або впровадити TACACS+ over TLS 1.3 (`RFC 9887`) на сумісних платформах. Уточнення: Чи шифрує RADIUS увесь пакет? Ні — класичний RADIUS шифрує лише `User-Password` (та атрибут 69 `Tunnel-Password`) через MD5, якщо не загорнутий у RadSec (TLS).',
          difficulty: 'Senior'
        },
        {
          q: 'Команда DevOps вимагає права запису для розгортання EPG у `TEN-DEVELOPMENT` (`VRF-DEV`), але відділ безпеки забороняє їм змінювати `TEN-PRODUCTION` чи `L3OUT-WAN-BGP`. Спроєктуйте модель RBAC.',
          a: 'B1-B2: Призначте `TEN-DEVELOPMENT` окремий Security Domain (`DOM-DEV`) і надайте групі DevOps у ISE роль `tenant-admin` виключно в межах `DOM-DEV`. Деталі Senior: Створіть `aaaDomain` `DOM-DEV` і привʼяжіть його до `TEN-DEVELOPMENT` (тоді як `TEN-PRODUCTION`, `TEN-SHARED` і політики доступу фабрики лишаються в `DOM-PROD` та `infra`). На ISE налаштуйте повернення `shell:domains=DOM-DEV/tenant-admin/`. Підтвердьте, що токени DevOps не можуть змінювати `TEN-PRODUCTION` і `L3OUT-WAN-BGP`, та контролюйте всі зміни через `aaaModLR`. Уточнення: Що робити, якщо DevOps потрібно споживати `CON-SHARED-DNS-AD` із `TEN-SHARED`? Надайте експортований контракт або права лише читання без доступу до редагування `TEN-SHARED`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка Login Domains, ізоляції Security Domains та AV-Pair у AAA',
        objectives: [
          'Перевірити розмежування `aaaDomain` між `TEN-PRODUCTION` і `TEN-DEVELOPMENT`.',
          'Перевірити досяжність `aaaTacacsPlusProvider` через `epgDn` та шлях `apic#fallback\\admin`.'
        ],
        steps: [
          'Запитайте `moquery -c aaaLoginDomain` і `moquery -c aaaTacacsPlusProvider`, перевіривши `DefaultAuth`, `fallback` та привʼязку до `mgmt:oob`.',
          'Перевірте `moquery -c aaaDomain`, підтвердивши різні теги `aaaDomainRef` на `TEN-PRODUCTION` і `TEN-DEVELOPMENT`.',
          'Перегляньте `aaaSessionLR` і `aaaModLR`, щоб звірити користувача, домен входу й аудит змін.'
        ]
      }
    },
    {
      title: 'Zewnętrzny AAA (TACACS+ / RADIUS), lokalny Fallback, Security Domains, role RBAC i Login Domains',
      designBrief:
        'Wdróż scentralizowany dostęp administracyjny ISE/TACACS+ oraz RADIUS na APIC-ALPHA-01/02/03 z domenami logowania, domenami bezpieczeństwa Security Domains (aaaDomain) izolującymi TEN-PRODUCTION od TEN-DEVELOPMENT, rolami RBAC i niezawodnym odzyskiwaniem fallback.',
      overview:
        'Cisco ACI zapewnia szczegółowe wielodzierżawne zarządzanie poprzez rozdzielenie **uwierzytelniania** (kim jesteś — poprzez **Login Domains** oraz **`aaaTacacsPlusProvider` / `aaaRadiusProvider`**) od **autoryzacji** (jaką część MIT wolno Ci zmieniać — poprzez **Security Domains `aaaDomain`** i **role RBAC**). Zewnętrzne AAA wykorzystuje atrybuty Cisco (`cisco-av-pair=shell:domains=...`) zwracane przez ISE do mapowania operatorów na `TEN-PRODUCTION`, `TEN-DEVELOPMENT` lub `all` z uprawnieniami `read`/`write`. Kluczowe jest rozróżnienie działania **`fallback` vs `DefaultAuth`** oraz świadomość ograniczeń **TACACS+ RFC 8907** (12-bajtowy nagłówek otwartym tekstem i obfuskacja MD5 XOR zamiast szyfrowania TLS — wymagające odizolowanej sieci OOB lub **RFC 9887 TLS 1.3**, gdy jest obsługiwane).',
      keyConcepts: [
        {
          term: 'Login Domains (aaaLoginDomain), DefaultAuth i Fallback',
          detail: '`aaaLoginDomain` wiąże domenę uwierzytelniania (`tacacs`, `radius`, `ldap`, `saml`, `local`) oraz grupę dostawców z prefiksem logowania (`apic#<domain>\\user`). Gdy zewnętrzne serwery odpowiadają **Access-Reject**, APIC odrzuca logowanie i **nie** przechodzi do haseł lokalnych; lokalny **Fallback** działa tylko przy braku odpowiedzi serwerów lub jawnym użyciu `apic#fallback\\admin`.'
        },
        {
          term: 'Partycjonowanie przez Security Domains (aaaDomain)',
          detail: 'Każdy dzierżawca (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) i blok polityk dostępu może otrzymać znacznik `aaaDomain`. Domyślne domeny to `all` oraz `infra`. Użytkownik przypisany wyłącznie do `DOM-DEV` zarządza `TEN-DEVELOPMENT`, nie widząc ani nie mogąc modyfikować `TEN-PRODUCTION`.'
        },
        {
          term: 'Role RBAC, uprawnienia Read/Write i Cisco AV-Pairs',
          detail: 'Odpowiedź TACACS+/RADIUS przekazuje `shell:domains=<domain>/<write-roles>/<read-roles>` (np. `shell:domains=DOM-PROD/tenant-admin/`). Bez poprawnego mapowania w odpowiedzi AAA uwierzytelnienie w ISE powiedzie się, lecz APIC odrzuci sesję z powodu braku uprawnień.'
        },
        {
          term: 'TACACS+ (RFC 8907) vs RADIUS i osiągalność przez Management EPG',
          detail: 'Klasyczny TACACS+ (`TCP/49`, RFC 8907) pozostawia 12-bajtowy nagłówek niezaszyfrowany i stosuje obfuskację MD5 XOR zamiast pełnego szyfrowania TLS (rozwiązanego w RFC 9887 TLS 1.3 lub izolacji OOB). Zarówno `aaaTacacsPlusProvider`, jak i `aaaRadiusProvider` wymagają wskazania **Management EPG** (`epgDn`, `oob-default`) oraz reguł `vzOOBBrCP`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok rozwiązywania zewnętrznego AAA i RBAC w ACI',
          detail:
            'Przepływ uwierzytelniania i autoryzacji:\n```\n  Operator Login (apic#ISE-TACACS\\netops) OR API aaaLogin\n         |\n         v\n  [1] aaaLoginDomain -> Provider Group (aaaTacacsPlusProvider via mgmt:oob)\n         |--- Reachable & Valid   --> Parse cisco-av-pair (shell:domains=...)\n         |--- Reachable & Reject  --> DENY IMMEDIATELY (No local fallback!)\n         |--- Unreachable/Timeout --> Consult Fallback Domain (apic#fallback\\admin)\n         v\n  [2] Map aaaDomain (e.g., DOM-PROD -> TEN-PRODUCTION) + RBAC Role (write/read)\n         v\n  [3] MIT Access Check on every GUI click / REST POST / moquery\n```'
        },
        {
          title: 'Cykl życia tokenu WWW vs RADIUS CoA',
          detail:
            'W odróżnieniu od przełączników dostępowych 802.1X z RADIUS CoA (RFC 5176), sesje zarządzania APIC są uwierzytelniane przy logowaniu (`aaaLogin`) i otrzymują ograniczony czasowo token kryptograficzny (`pkiWebTokenData` `webtokenTimeoutSeconds`) odświeżany przez `aaaRefresh`. Cofnięcie konta w ISE blokuje nowe logowania i odświeżenia tokenu, natomiast bieżący token wygasa po czasie życia lub `aaaLogout`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź, że `vzOOBBrCP` przepuszcza `TCP/49` (TACACS+) lub `UDP/1812-1813` (RADIUS) do ISE, klucze współdzielone są zgodne, a konto `apic#fallback\\admin` zostało przetestowane w osobnej sesji przed zmianą `DefaultAuth`. Ryzyko operacyjne: przełączenie `DefaultAuth` na błędnie skonfigurowany TACACS+ bez sprawnego `fallback` odcina wszystkich administratorów w razie niedostępności ISE.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zawsze utrzymuj sprawdzone lokalne konto `apic#fallback\\admin` oraz otwartą drugą sesję SSH/GUI podczas testowania zmian `aaaLoginDomain`. Jeśli zewnętrzny AAA zwraca błędne AV-pairs lub przekracza czas odpowiedzi, zaloguj się przez `apic#fallback\\admin` (lub konsolę CIMC) i przywróć `DefaultAuth` na `local`.'
        }
      ],
      cliTitles: [
        'Inspekcja Login Domains, Security Domains oraz dostawców TACACS+/RADIUS w APIC (Simulated evidence)',
        'Sprawdzenie polityki wygasania tokenu WWW i dziennika logowań/zmian AAA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c aaaLoginDomain` wykazuje `DefaultAuth` (`realm=tacacs`) obok `fallback` (`realm=local`); `moquery -c aaaDomain` zwraca `all`, `infra`, `DOM-PROD` i `DOM-DEV`; `aaaTacacsPlusProvider` wiąże `uni/tn-mgmt/mgmtp-default/oob-default` na porcie `49`, a `aaaSessionLR` rejestruje domeny logowania.',
      comparisonTable: {
        title: 'Protokoły zewnętrznego AAA i mechanizmy autoryzacji w Cisco APIC',
        headers: ['Mechanizm', 'Transport i zastrzeżenia bezpieczeństwa', 'Mapowanie autoryzacji / uprawnień', 'Zalecane użycie w EuroForge'],
        rows: [
          ['TACACS+ (`aaaTacacsPlusProvider`)', 'TCP/49; RFC 8907 używa 12-bajtowego otwartego nagłówka i obfuskacji MD5 XOR (wymaga izolacji OOB lub RFC 9887 TLS 1.3)', 'Cisco AV-Pair `shell:domains` + rozliczanie poleceń', 'Preferowany dla dostępu adminów APIC/przełączników z ISE'],
          ['RADIUS (`aaaRadiusProvider`)', 'UDP/1812-1813 (lub RadSec/TLS); szyfruje atrybut User-Password przez MD5 authenticator', 'Vendor-Specific Attribute (`Cisco-AVPair`) `shell:domains`', 'Ujednolicona autoryzacja bez szczegółowego audytu CLI'],
          ['Lokalny Fallback (`fallback` domain)', 'Wewnętrzna szyfrowana baza APIC replikowana na 3 węzły', 'Jawne `aaaUser` -> `aaaUserDomain` -> `aaaUserRole`', 'Dostęp awaryjny przez `apic#fallback\\\\admin` przy awarii ISE'],
          ['Security Domain (`aaaDomain`)', 'Znacznik poddrzewa MIT na dzierżawcach (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`)', 'Ogranicza zasięg read/write dla danego zespołu', 'Izoluje DevOps (`TEN-DEVELOPMENT`) od produkcji (`TEN-PRODUCTION`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Logi ISE pokazują „Authentication Passed”, ale GUI APIC odrzuca logowanie błędem „Authorization failed / No privileges”',
          causes: [
            'Profil autoryzacji ISE nie zwrócił `cisco-av-pair` (`shell:domains=...`) lub zawiera literówkę wielkości liter w nazwie Security Domain / roli (`DOM-PROD` vs `dom-prod`).',
            'Lub obiekt `aaaDomain` `DOM-PROD` istnieje w ISE, lecz nigdy nie został utworzony w `Admin -> AAA -> Security Domains` na APIC.'
          ],
          resolution: [
            'Uruchom `moquery -c aaaDomain` i `moquery -c aaaRole` na APIC, aby potwierdzić dokładne nazwy domen i ról.',
            'Popraw profil ISE na `shell:domains=DOM-PROD/tenant-admin/` (lub `all/admin/`) i ponów logowanie.'
          ]
        },
        {
          symptom: 'Administrator próbuje zalogować się awaryjnym kontem lokalnym, gdy serwer TACACS+ działa, i logowanie kończy się błędem',
          causes: [
            'Ponieważ TACACS+ jest osiągalny i zwrócił `FAIL` (Access-Reject), APIC blokuje automatyczne przełączenie na lokalną bazę użytkowników.',
            'Operator nie podał prefiksu `apic#fallback\\admin` w polu nazwy użytkownika.'
          ],
          resolution: [
            'Zaloguj się jawnie wpisując `apic#fallback\\<local-user>` w GUI/SSH lub w `aaaLogin.json` (`"name": "apic#fallback\\\\admin"`).',
            'Sprawdź w `Admin -> AAA -> Authentication`, czy domena logowania `fallback` jest włączona.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób ACI rozdziela uwierzytelnianie od autoryzacji za pomocą `aaaLoginDomain` i `aaaDomain`?',
          a: 'B1-B2: `aaaLoginDomain` wskazuje serwer weryfikujący hasło (TACACS+, RADIUS, Local), a `aaaDomain` określa, do których dzierżawców i obiektów fabryki użytkownik ma dostęp. Szczegóły Senior: Podczas logowania do `APIC-ALPHA-01` wybrana `aaaLoginDomain` (`DefaultAuth` lub `apic#<domain>\\user`) kieruje poświadczenia do ISE (`aaaTacacsPlusProvider` przez `mgmt:oob`). ISE zwraca `cisco-av-pair` (`shell:domains=<domain>/<write>/<read>`), które APIC mapuje na domeny bezpieczeństwa `aaaDomain` (`all`, `infra`, `DOM-PROD`, `DOM-DEV`) i role RBAC. Pytanie uzupełniające: Co zobaczy użytkownik z prawem zapisu wyłącznie w `DOM-DEV`, gdy otworzy `TEN-PRODUCTION`? Obiekty `TEN-PRODUCTION` są ukryte lub zablokowane zgodnie z granicą domeny bezpieczeństwa.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego lokalny fallback NIE uruchamia się, gdy inżynier wpisze błędne hasło TACACS+ przy działającym serwerze ISE?',
          a: 'B1-B2: Fallback aktywuje się wyłącznie wtedy, gdy zewnętrzne serwery AAA są nieosiągalne lub przekroczą limit czasu, a nie gdy serwer odrzuci niepoprawne hasło. Szczegóły Senior: Dopuszczenie fallbacku przy `Access-Reject` pozwoliłoby obejść centralne MFA i blokady kont przez odgadywanie haseł lokalnych. APIC uruchamia fallback automatycznie tylko po braku odpowiedzi ze wszystkich dostawców w grupie albo po jawnym podaniu `apic#fallback\\admin`. Pytanie uzupełniające: Jak skrypt REST wywołuje domenę fallback? Przekazując `"name": "apic#fallback\\\\admin"` w ciele JSON `aaaLogin`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jakie zastrzeżenie bezpieczeństwa dotyczy klasycznego TACACS+ (`RFC 8907`) między APIC a ISE i jak EuroForge powinno je ograniczyć?',
          a: 'B1-B2: Klasyczny TACACS+ jedynie zaciemnia treść pakietu przez MD5 XOR i pozostawia 12-bajtowy nagłówek jawnym tekstem, więc wymaga chronionej ścieżki OOB lub TLS 1.3. Szczegóły Senior: Zgodnie z RFC 8907 TACACS+ nie oferuje nowoczesnego szyfrowania AEAD (12-bajtowy nagłówek jawny + maska MD5 XOR na ciele). W EuroForge izolujemy `aaaTacacsPlusProvider` wyłącznie w dedykowanej sieci OOB (`10.250.0.0/24` przez `mgmt:oob` EPG) z silnymi kluczami i listami `vzOOBBrCP`, lub stosujemy TACACS+ over TLS 1.3 (`RFC 9887`) na wspieranych platformach. Pytanie uzupełniające: Czy RADIUS szyfruje cały pakiet? Nie — standardowy RADIUS szyfruje jedynie `User-Password` (oraz atrybut 69 `Tunnel-Password`) przez MD5, chyba że jest otoczony w RadSec (TLS).',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół DevOps żąda prawa zapisu do wdrażania EPG w `TEN-DEVELOPMENT` (`VRF-DEV`), ale dział bezpieczeństwa zabrania mu zmian w `TEN-PRODUCTION` i `L3OUT-WAN-BGP`. Zaprojektuj model RBAC.',
          a: 'B1-B2: Oznacz `TEN-DEVELOPMENT` dedykowaną domeną bezpieczeństwa (`DOM-DEV`) i przypisz grupie DevOps w ISE rolę `tenant-admin` wyłącznie w obrębie `DOM-DEV`. Szczegóły Senior: Utwórz `aaaDomain` `DOM-DEV` i powiąż ją z `TEN-DEVELOPMENT` (podczas gdy `TEN-PRODUCTION`, `TEN-SHARED` i polityki dostępu fabryki pozostają w `DOM-PROD` i `infra`). W ISE skonfiguruj `shell:domains=DOM-DEV/tenant-admin/`. Zweryfikuj, że tokeny DevOps nie mogą modyfikować `TEN-PRODUCTION` ani `L3OUT-WAN-BGP`, i monitoruj zapisy przez `aaaModLR`. Pytanie uzupełniające: Co zrobić, jeśli DevOps musi konsumować `CON-SHARED-DNS-AD` z `TEN-SHARED`? Udostępnij wyeksportowany kontrakt lub dostęp tylko do odczytu bez prawa edycji `TEN-SHARED`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja Login Domains, izolacji Security Domains i AV-Pair w AAA',
        objectives: [
          'Zweryfikować podział `aaaDomain` między `TEN-PRODUCTION` i `TEN-DEVELOPMENT`.',
          'Sprawdzić osiągalność `aaaTacacsPlusProvider` przez `epgDn` oraz ścieżkę awaryjną `apic#fallback\\admin`.'
        ],
        steps: [
          'Odpytaj `moquery -c aaaLoginDomain` oraz `moquery -c aaaTacacsPlusProvider`, potwierdzając `DefaultAuth`, `fallback` i powiązanie z `mgmt:oob`.',
          'Sprawdź `moquery -c aaaDomain`, aby potwierdzić odrębne znaczniki `aaaDomainRef` dla `TEN-PRODUCTION` i `TEN-DEVELOPMENT`.',
          'Przejrzyj `aaaSessionLR` i `aaaModLR`, porównując tożsamość użytkownika, domenę logowania oraz dziennik zmian.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-apic-certificates-apic-leaf-trust
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-certificates-apic-leaf-trust',
    {
      title: 'Сертифікати CA APIC, апаратні сертифікати вузлів фабрики, зовнішні HTTPS/REST-сертифікати та ризики закінчення терміну дії',
      designBrief:
        'Керуйте двома площинами довіри PKI в EuroForge DC-ALPHA: внутрішніми апаратними X.509 сертифікатами виробника Cisco для вузлів фабрики проти зовнішніх сертифікатів HTTPS/REST від корпоративного CA (pkiTP / pkiKeyRing), запобігаючи збоям через закінчення терміну дії.',
      overview:
        'Cisco ACI покладається на **дві повністю окремі площини PKI** під `pkiEp`: (1) **Внутрішня довіра фабрики**, де APIC та комутатори Nexus 9000 перевіряють одне одного за **апаратними сертифікатами виробника Cisco** (зашитими у чип **ACT2/SUDI**) та внутрішніми сертифікатами ідентичності для TLS/OpFlex; і (2) **Зовнішня довіра HTTPS/REST**, керована через **Trust Points (`pkiTP`)** і **Key Rings (`pkiKeyRing`)** для браузерів, `NDO-CLUSTER-01` (`10.250.0.50`) та клієнтів REST. Змішування цих площин або прострочення будь-якого із сертифікатів викликає збої автоматизації або блокує реєстрацію вузлів.',
      keyConcepts: [
        {
          term: 'Апаратні сертифікати виробника (ACT2/SUDI) проти внутрішнього Fabric CA',
          detail: 'Кожен фізичний APIC і комутатор Nexus 9000 ACI несе заводський сертифікат Cisco, привʼязаний до серійного номера. Під час виявлення (`acidiag fnvread`) APIC перевіряє цей сертифікат за ланцюжками Cisco Root/Sub-CA перед допуском вузла й видачею робочих сертифікатів.'
        },
        {
          term: 'Зовнішні Trust Points (pkiTP) і Key Rings (pkiKeyRing) для HTTPS / REST API',
          detail: 'За замовчуванням APIC обслуговує HTTPS (`TCP/443`) самопідписаним `default` keyring (`uni/userext/pkiext/keyring-default`). У продакшені корпоративний CA завантажується в `pkiTP`, CSR генерується у власному `pkiKeyRing`, підписаний сертифікат (із SAN для `APIC-ALPHA-01/02/03`) привʼязується до `commHttps`.'
        },
        {
          term: 'Закінчення терміну дії фабричних сертифікатів та старе обладнання',
          detail: 'Історично на застарілих апаратних/програмних релізах Cisco Nexus 9000/APIC виникали відмови TLS через завершення 10-річного терміну заводських сертифікатів або застарівання SHA-1. APIC `5.2(x)` / `6.0(x)` містять оновлені пакети CA та засоби діагностики.'
        },
        {
          term: 'Валідація ланцюжка сертифікатів у NDO та REST-клієнтах',
          detail: '`NDO-CLUSTER-01` (`10.250.0.50`) та Python/Ansible конвеєри перевіряють сертифікати `commHttps` за корпоративним CA. Заміна `pkiKeyRing` без повного проміжного ланцюжка в `pkiTP` або без SAN для `10.250.0.11..13` зриває синхронізацію NDO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Подвійні площини PKI під pkiEp у Cisco ACI',
          detail:
            'Архітектура внутрішніх та зовнішніх сертифікатів ACI:\n```\n  [Plane 1: Internal Fabric Trust] (Managed by APIC / Hardware ACT2)\n    APIC-ALPHA-01..03 <== TLS / OpFlex (Infra VLAN 3967) ==> Leaves 111..116 & Spines 101-102\n    *Uses Cisco Mfg Cert + APIC Internal CA (Do NOT overwrite with Enterprise Web Cert)*\n\n  [Plane 2: External HTTPS / REST Trust] (Managed via pkiTP + pkiKeyRing -> commHttps)\n    Browser / NDO-CLUSTER-01 (10.250.0.50) / Python REST --HTTPS 443--> APIC OOB (10.250.0.11..13)\n    *Uses Enterprise PKI KeyRing (SANs: FQDNs + 10.250.0.11/.12/.13) + Intermediate/Root pkiTP*\n```'
        },
        {
          title: 'Оновлення сертифіката без перезапуску кластера',
          detail:
            'Під час оновлення зовнішнього сертифіката HTTPS у APIC `6.0(x)` створіть новий `pkiKeyRing` із повним ланцюжком **Root + Intermediate CA** у `pkiTP`, після чого атомарно перемкніть посилання `keyRing` у `commHttps`. Оскільки `commHttps` передається веб-проксі `nginx` усіх трьох APIC, новий сертифікат застосовується без перезавантаження контролерів.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте синхронізацію `NTP` на `APIC-ALPHA-01/02/03` і комутаторах (розбіжність часу ламає `NotBefore`/`NotAfter`), наявність SAN для всіх трьох FQDN та OOB IP APIC, і перевірте ланцюжок через `openssl verify`. Операційний ризик: привʼязка пошкодженого `pkiKeyRing` до `commHttps` може зупинити процес `nginx` на всіх APIC одночасно, заблокувавши GUI та REST.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: ніколи не перезаписуйте вбудований keyring `default`. Привʼязуйте до `commHttps` нову назву (`KR-EUROFORGE-2026`). Якщо браузери, `NDO-CLUSTER-01` чи `nginx` відмовляють після перемикання `commHttps`, увійдіть на `APIC-ALPHA-01` через SSH або консоль CIMC й миттєво поверніть `commHttps` на `default`.'
        }
      ],
      cliTitles: [
        'Перевірка зовнішніх Trust Points, Key Rings та активної привʼязки HTTPS (Simulated evidence)',
        'Перевірка стану внутрішніх сертифікатів вузлів фабрики та локального ланцюжка HTTPS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c commHttps` показує `keyRing` на `KR-EUROFORGE-2026` (`adminSt: enabled`), `pkiTP` утримує валідний ланцюжок Enterprise Root/Intermediate CA, `pkiFabricNodeSSLCertificate` підтверджує чинні сертифікати на `Node 101..116`, а `openssl s_client` підтверджує актуальні дати `NotAfter`.',
      comparisonTable: {
        title: 'Площини PKI-сертифікатів ACI та радіус ураження при збої',
        headers: ['Площина сертифікатів', 'Класи MIT', 'Хто кого перевіряє', 'Наслідки прострочення / пошкодження'],
        rows: [
          ['Зовнішній веб-сертифікат HTTPS / REST', '`pkiTP`, `pkiKeyRing`, `commHttps`', 'Браузери, NDO, Ansible/Python -> APIC `nginx`', 'Збій TLS для GUI/REST/NDO; data plane комутаторів не зачіпається'],
          ['Апаратний сертифікат виробника (ACT2/SUDI)', '`pkiFabricNodeSSLCertificate`', 'APIC <-> Новий Spine/Leaf при виявленні', 'Блокує виявлення нових вузлів / RMA або генерує критичні помилки'],
          ['Внутрішній сертифікат фабрики / OpFlex', '`pkiEp` внутрішній fabric CA', 'APIC <-> Активний `policyelem` та OpFlex на Leaf/Spine', 'Зупиняє передачу політик і телеметрію до відновлення довіри'],
          ['Зовнішній TLS для AAA / LDAP / Syslog', '`pkiTP` у політиках LDAP/RADIUS/Syslog', 'APIC -> Корпоративні сервери LDAPS / RadSec', 'Ламає шифрований LDAPS/зовнішній auth; локальний fallback працює']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NDO-CLUSTER-01 (10.250.0.50) та Python-скрипти REST не проходять перевірку TLS після встановлення нового сертифіката Enterprise CA на APIC',
          causes: [
            '`pkiTP`, повʼязаний із `KR-EUROFORGE-2026`, містить лише Root CA без проміжного Intermediate CA, що ламає побудову ланцюжка для небраузерних клієнтів.',
            'Або поле SAN у сертифікаті містить лише `apic.euroforge.local` і пропускає `10.250.0.11/.12/.13`.'
          ],
          resolution: [
            'Виконайте `openssl s_client -connect 10.250.0.11:443 -showcerts` для перевірки повного ланцюжка та SAN.',
            'Створіть повний `pkiTP` (Root + Intermediate PEM), привʼяжіть до нового `pkiKeyRing` і перепризначте `commHttps`.'
          ]
        },
        {
          symptom: 'APIC піднімає major fault щодо перевірки сертифіката вузла фабрики після заміни RMA-комутатора',
          causes: [
            'Розбіжність годинника NTP на APIC або новому leaf виводить поточний час за межі вікна `NotBefore`/`NotAfter` сертифіката.',
            'Або старий комутатор із запасу має прострочений заводський сертифікат, що вимагає оновлення APIC `6.0(x)` чи заміни за RMA.'
          ],
          resolution: [
            'Перевірте `show clock` і `show ntp peers` на `APIC-ALPHA-01/02/03` та комутаторах; відновіть NTP через `mgmt:oob`.',
            'Запитайте `moquery -c pkiFabricNodeSSLCertificate` і звірте Cisco Field Notices для відповідного серійного номера/PID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між `pkiTP` та `pkiKeyRing` під час налаштування сертифіката Enterprise CA для HTTPS-доступу APIC?',
          a: 'B1-B2: `pkiTP` зберігає довірені кореневі/проміжні сертифікати CA, а `pkiKeyRing` — приватний ключ APIC, CSR і підписаний серверний сертифікат. Деталі Senior: У `uni/userext/pkiext` ви спершу завантажуєте PEM корпоративного Root/Intermediate CA у `pkiTP` (Trust Point). Потім створюєте `pkiKeyRing`, привʼязаний до цього `pkiTP`, генеруєте CSR, імпортуєте підписаний сертифікат і перемикаєте `commHttps` (`uni/fabric/comm-default/https`) на новий `pkiKeyRing`. Уточнення: Чи варто перезаписувати стандартний keyring `default`? Ні — лишайте `default` недоторканим для миттєвого відкату.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому всі три APIC (`APIC-ALPHA-01/02/03`) презентують один зовнішній сертифікат `commHttps` і як слід формувати SAN?',
          a: 'B1-B2: `commHttps` — це загальнофабрична політика на весь кластер, тому сертифікат повинен охоплювати FQDN та IP кожного контролера. Деталі Senior: Оскільки `commHttps` призначає один `pkiKeyRing` для всіх 3 APIC, кожен із `APIC-ALPHA-01`, `02`, `03` віддає цей сертифікат на порту `443`. Отже, розширення Subject Alternative Name (`SAN`) у CSR має містити всі три FQDN контролерів, псевдонім VIP/DNS і всі три OOB IP (`10.250.0.11`, `.12`, `.13`), щоб `NDO-CLUSTER-01` і браузери проходили перевірку імені хоста на будь-якому вузлі. Уточнення: Що буде без Intermediate CA у `pkiTP`? Браузери іноді кешують проміжні сертифікати, а Python `requests` і NDO падають із помилкою SSL.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як розбіжність часу NTP призводить до раптових збоїв PKI одночасно для зовнішнього HTTPS і внутрішнього виявлення комутаторів?',
          a: 'B1-B2: Сертифікати X.509 мають жорсткі часові межі дії, тож збитий системний годинник робить валідні сертифікати «простроченими» або «ще не чинними». Деталі Senior: Якщо `APIC-ALPHA-01` стартує зі збитим апаратним годинником через відмову NTP на `mgmt:oob`, перевірка TLS проти апаратних сертифікатів Cisco (`pkiFabricNodeSSLCertificate`) або нових веб-сертифікатів провалюється за `NotBefore`/`NotAfter`. У ACI комутатори синхронізують час через APIC/oob, тому справний NTP по `mgmt:oob` є обовʼязковою передумовою стабільності PKI. Уточнення: Які перевірки підтверджують синхронізацію часу до імпорту сертифіката? `show clock`, `show ntp peers` та `moquery -c datetimePol`.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер випадково завантажив пошкоджену пару ключ/сертифікат у чинний keyring `commHttps`, що зупинило GUI APIC на всіх 3 контролерах. Як відновити доступ без стирання фабрики?',
          a: 'B1-B2: Підключіться по SSH або консолі CIMC до APIC і перемкніть `commHttps` назад на незмінений keyring `default`. Деталі Senior: Пересилання трафіку на `ALPHA-LEAF-101..104` абсолютно не страждає від зупинки `nginx` HTTPS. Увійдіть на `APIC-ALPHA-01` через SSH (якщо SSH працює) або апаратну консоль CIMC KVM, перевірте `moquery -c commHttps` і через локальний REST/CLI оновіть `keyRing="default"`. За кілька секунд `policyelem` відновить `nginx` на всіх 3 контролерах. Уточнення: Як запобігти цьому організаційно? Завжди розгортайте нові сертифікати на новому імені `pkiKeyRing`, перевіряйте `openssl verify` і робіть знімок до редагування `commHttps`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит двох площин PKI (commHttps KeyRing проти сертифікатів вузлів фабрики)',
        objectives: [
          'Перевірити `pkiTP`, `pkiKeyRing` та `commHttps`, не змінюючи вбудований keyring `default`.',
          'Перевірити стан `pkiFabricNodeSSLCertificate` і зовнішній ланцюжок TLS через `openssl`.'
        ],
        steps: [
          'Виконайте `moquery -c pkiTP` і `moquery -c pkiKeyRing`, щоб перевірити ланцюжки довіри та статус keyring.',
          'Виконайте `moquery -c commHttps` для перевірки активного keyring і дозволених версій TLS (`TLSv1.2`/`TLSv1.3`).',
          'Перевірте `pkiFabricNodeSSLCertificate` для `Node 101..116` і запустіть `openssl s_client` до `10.250.0.11:443` для контролю SAN і дат закінчення.'
        ]
      }
    },
    {
      title: 'Certyfikaty CA APIC, certyfikaty sprzętowe węzłów fabryki, certyfikaty HTTPS/REST i ryzyko wygaśnięcia',
      designBrief:
        'Zarządzaj dwoma płaszczyznami zaufania PKI w EuroForge DC-ALPHA: wewnętrznymi certyfikatami sprzętowymi X.509 producenta Cisco dla węzłów fabryki vs zewnętrznymi certyfikatami HTTPS/REST z korporacyjnego CA (pkiTP / pkiKeyRing), ograniczając ryzyko awarii z wygaśnięcia.',
      overview:
        'Cisco ACI opiera się na **dwóch całkowicie odrębnych płaszczyznach PKI** w ramach `pkiEp`: (1) **Wewnętrznym zaufaniu fabryki**, gdzie APIC oraz przełączniki Nexus 9000 uwierzytelniają się przy użyciu **sprzętowych certyfikatów producenta Cisco** (wypalonych w układzie **ACT2/SUDI**) i wewnętrznych certyfikatów tożsamości dla TLS/OpFlex; oraz (2) **Zewnętrznym zaufaniu HTTPS/REST**, zarządzanym przez **Trust Points (`pkiTP`)** i **Key Rings (`pkiKeyRing`)** prezentowanych przeglądarkom, `NDO-CLUSTER-01` (`10.250.0.50`) i skryptom REST. Pomylenie tych płaszczyzn lub wygaśnięcie certyfikatu powoduje awarie automatyzacji albo blokadę rejestracji przełączników.',
      keyConcepts: [
        {
          term: 'Sprzętowe certyfikaty producenta (ACT2/SUDI) vs wewnętrzne Fabric CA',
          detail: 'Każdy fizyczny APIC i przełącznik Nexus 9000 ACI ma fabryczny certyfikat Cisco powiązany z numerem seryjnym. Podczas odkrywania (`acidiag fnvread`) APIC weryfikuje go względem łańcuchów Cisco Root/Sub-CA przed przyjęciem węzła i wydaniem certyfikatów operacyjnych.'
        },
        {
          term: 'Zewnętrzne Trust Points (pkiTP) i Key Rings (pkiKeyRing) dla HTTPS / REST API',
          detail: 'Domyślnie APIC serwuje HTTPS (`TCP/443`) samopodpisanym keyringiem `default` (`uni/userext/pkiext/keyring-default`). W środowiskach produkcyjnych wgrywa się łańcuch CA do `pkiTP`, generuje CSR we własnym `pkiKeyRing`, importuje podpisany certyfikat (z SAN dla `APIC-ALPHA-01/02/03`) i przypina go do `commHttps`.'
        },
        {
          term: 'Wygaśnięcie certyfikatów fabryki i starszy sprzęt',
          detail: 'Historycznie starsze generacje sprzętu/firmware Nexus 9000/APIC doświadczały błędów TLS po upływie 10-letnich certyfikatów fabrycznych lub wycofaniu SHA-1. Wydania APIC `5.2(x)` / `6.0(x)` zawierają zaktualizowane pakiety CA oraz diagnostykę.'
        },
        {
          term: 'Weryfikacja łańcucha certyfikatów przez NDO i klientów REST',
          detail: '`NDO-CLUSTER-01` (`10.250.0.50`) oraz potoki Python/Ansible sprawdzają certyfikaty `commHttps` względem korporacyjnego CA. Podmiana `pkiKeyRing` bez pełnego łańcucha CA pośredniego w `pkiTP` lub bez SAN dla `10.250.0.11..13` zrywa synchronizację NDO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dwie płaszczyzny PKI pod pkiEp w Cisco ACI',
          detail:
            'Architektura wewnętrznych i zewnętrznych certyfikatów ACI:\n```\n  [Plane 1: Internal Fabric Trust] (Managed by APIC / Hardware ACT2)\n    APIC-ALPHA-01..03 <== TLS / OpFlex (Infra VLAN 3967) ==> Leaves 111..116 & Spines 101-102\n    *Uses Cisco Mfg Cert + APIC Internal CA (Do NOT overwrite with Enterprise Web Cert)*\n\n  [Plane 2: External HTTPS / REST Trust] (Managed via pkiTP + pkiKeyRing -> commHttps)\n    Browser / NDO-CLUSTER-01 (10.250.0.50) / Python REST --HTTPS 443--> APIC OOB (10.250.0.11..13)\n    *Uses Enterprise PKI KeyRing (SANs: FQDNs + 10.250.0.11/.12/.13) + Intermediate/Root pkiTP*\n```'
        },
        {
          title: 'Odnowienie certyfikatu bez restartu klastra',
          detail:
            'Podczas wymiany zewnętrznego certyfikatu HTTPS w APIC `6.0(x)` utwórz nowy `pkiKeyRing` z pełnym łańcuchem **Root + Intermediate CA** w `pkiTP`, a następnie atomowo zmień referencję `keyRing` w `commHttps`. Ponieważ `commHttps` trafia do serwerów `nginx` wszystkich trzech APIC, nowy certyfikat zaczyna działać bez restartu kontrolerów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź synchronizację `NTP` na `APIC-ALPHA-01/02/03` i przełącznikach (rozjazd zegara psuje weryfikację `NotBefore`/`NotAfter`), upewnij się, że CSR zawiera SAN dla wszystkich trzech FQDN i IP OOB oraz zweryfikuj łańcuch przez `openssl verify`. Ryzyko operacyjne: przypięcie uszkodzonego `pkiKeyRing` do `commHttps` może wyłączyć proces `nginx` na wszystkich APIC naraz, blokując GUI i REST.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: nigdy nie nadpisuj wbudowanego keyringu `default`. Przypinaj do `commHttps` nowy nazwany keyring (`KR-EUROFORGE-2026`). Jeśli przeglądarki, `NDO-CLUSTER-01` lub `nginx` przestaną nawiązywać sesje TLS, zaloguj się na `APIC-ALPHA-01` przez SSH lub konsolę CIMC i natychmiast przywróć `commHttps` na `default`.'
        }
      ],
      cliTitles: [
        'Inspekcja zewnętrznych Trust Points, Key Rings i aktywnego powiązania HTTPS (Simulated evidence)',
        'Weryfikacja wewnętrznych certyfikatów węzłów fabryki oraz lokalnego łańcucha HTTPS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c commHttps` wskazuje `keyRing` ustawiony na `KR-EUROFORGE-2026` (`adminSt: enabled`), `pkiTP` zawiera kompletny łańcuch Enterprise Root/Intermediate CA, `pkiFabricNodeSSLCertificate` potwierdza ważne certyfikaty na `Node 101..116`, a `openssl s_client` potwierdza aktualne daty `NotAfter`.',
      comparisonTable: {
        title: 'Płaszczyzny certyfikatów PKI w ACI i promień rażenia awarii',
        headers: ['Płaszczyzna certyfikatów', 'Klasy MIT', 'Kto kogo weryfikuje', 'Skutek wygaśnięcia / uszkodzenia'],
        rows: [
          ['Zewnętrzny certyfikat HTTPS / REST', '`pkiTP`, `pkiKeyRing`, `commHttps`', 'Przeglądarki, NDO, Ansible/Python -> APIC `nginx`', 'Błędy TLS w GUI/REST/NDO; płaszczyzna danych przełączników działa bez zmian'],
          ['Sprzętowy certyfikat producenta (ACT2/SUDI)', '`pkiFabricNodeSSLCertificate`', 'APIC <-> Nowo odkrywany sprzęt Spine/Leaf', 'Blokuje odkrywanie nowych węzłów / RMA lub zgłasza błędy certyfikatu'],
          ['Wewnętrzny certyfikat fabryki / OpFlex', '`pkiEp` wewnętrzne fabric CA', 'APIC <-> Aktywny `policyelem` i OpFlex na Leaf/Spine', 'Wstrzymuje wypychanie polityk i telemetrię do czasu odbudowy zaufania'],
          ['Zewnętrzny TLS dla AAA / LDAP / Syslog', '`pkiTP` wskazany w politykach LDAP/RADIUS/Syslog', 'APIC -> Serwery korporacyjne LDAPS / RadSec', 'Przerywa szyfrowane LDAPS/zewnętrzne auth; lokalny fallback działa']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NDO-CLUSTER-01 (10.250.0.50) i skrypty REST w Pythonie odrzucają weryfikację TLS po instalacji nowego certyfikatu Enterprise CA na APIC',
          causes: [
            '`pkiTP` przypisany do `KR-EUROFORGE-2026` zawiera wyłącznie Root CA bez certyfikatu Intermediate CA, co psuje budowę łańcucha w klientach nieprzeglądarkowych.',
            'Lub rozszerzenie SAN w certyfikacie wymienia tylko `apic.euroforge.local` z pominięciem `10.250.0.11/.12/.13`.'
          ],
          resolution: [
            'Sprawdź `openssl s_client -connect 10.250.0.11:443 -showcerts`, aby zweryfikować pełny łańcuch pośredni i wpisy SAN.',
            'Utwórz kompletny `pkiTP` (Root + Intermediate PEM), przypisz go do nowego `pkiKeyRing` i przełącz `commHttps`.'
          ]
        },
        {
          symptom: 'APIC zgłasza major fault walidacji certyfikatu węzła fabryki po wymianie RMA przełącznika leaf',
          causes: [
            'Rozjazd zegara NTP na APIC lub nowym leaf sprawia, że bieżący czas wykracza poza okno `NotBefore`/`NotAfter` certyfikatu.',
            'Lub starszy przełącznik z magazynu ma wygasły certyfikat fabryczny wymagający aktualizacji APIC `6.0(x)` albo wymiany RMA.'
          ],
          resolution: [
            'Sprawdź `show clock` i `show ntp peers` na `APIC-ALPHA-01/02/03` oraz przełącznikach; napraw NTP przez `mgmt:oob`.',
            'Odpytaj `moquery -c pkiFabricNodeSSLCertificate` i sprawdź komunikaty Cisco Field Notices dla tego numeru seryjnego/PID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między `pkiTP` a `pkiKeyRing` podczas konfigurowania certyfikatu Enterprise CA dla dostępu HTTPS do APIC?',
          a: 'B1-B2: `pkiTP` przechowuje zaufane certyfikaty urzędów CA, natomiast `pkiKeyRing` zawiera klucz prywatny APIC, CSR oraz podpisany certyfikat serwera. Szczegóły Senior: W `uni/userext/pkiext` najpierw wgrywasz PEM korporacyjnego Root/Intermediate CA do `pkiTP` (Trust Point). Następnie tworzysz `pkiKeyRing` wskazujący ten `pkiTP`, generujesz CSR, importujesz podpisany certyfikat i przełączasz `commHttps` (`uni/fabric/comm-default/https`) na nowy `pkiKeyRing`. Pytanie uzupełniające: Czy należy nadpisywać wbudowany keyring `default`? Nigdy — zachowaj `default` nietknięty jako natychmiastowy cel wycofania.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego wszystkie trzy APIC (`APIC-ALPHA-01/02/03`) muszą posługiwać się tym samym zewnętrznym certyfikatem `commHttps` i jak zbudować SAN?',
          a: 'B1-B2: `commHttps` jest polityką ogólnofabryczną wypychaną na każdy kontroler, więc certyfikat musi obejmować nazwy FQDN i adresy IP wszystkich APIC. Szczegóły Senior: Ponieważ `commHttps` wiąże jeden `pkiKeyRing` w całym 3-węzłowym klastrze, `APIC-ALPHA-01`, `02` i `03` prezentują identyczny certyfikat na porcie `443`. Z tego powodu rozszerzenie Subject Alternative Name (`SAN`) musi zawierać wszystkie FQDN kontrolerów, alias VIP/DNS oraz wszystkie trzy adresy OOB (`10.250.0.11`, `.12`, `.13`), aby `NDO-CLUSTER-01` i przeglądarki przechodziły weryfikację nazwy niezależnie od kontrolera. Pytanie uzupełniające: Co się stanie przy braku Intermediate CA w `pkiTP`? Przeglądarki mogą korzystać z pamięci podręcznej, lecz Python `requests` i NDO odrzucą połączenie SSL.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób dryf zegara NTP wywołuje nagłe awarie PKI jednocześnie dla zewnętrznego HTTPS i wewnętrznego odkrywania węzłów?',
          a: 'B1-B2: Certyfikaty X.509 mają sztywne znaczniki czasu ważności, więc błędny zegar systemowy sprawia, że poprawne certyfikaty wyglądają na wygasłe lub jeszcze nieważne. Szczegóły Senior: Jeśli `APIC-ALPHA-01` uruchomi się z rozjechanym zegarem z powodu awarii NTP przez `mgmt:oob`, walidacja TLS zarówno wobec fabrycznych certyfikatów Cisco (`pkiFabricNodeSSLCertificate`), jak i certyfikatów firmowych kończy się błędem `NotBefore`/`NotAfter`. W ACI przełączniki synchronizują czas przez APIC/oob, dlatego sprawne NTP po `mgmt:oob` jest warunkiem stabilności PKI. Pytanie uzupełniające: Jakie polecenia potwierdzają synchronizację zegara przed wgraniem certyfikatu? `show clock`, `show ntp peers` oraz `moquery -c datetimePol`.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier przypadkowo wgrał uszkodzoną parę klucz/certyfikat do aktywnego keyringu `commHttps`, powodując awarię GUI APIC na wszystkich 3 kontrolerach. Jak przywrócić dostęp bez czyszczenia fabryki?',
          a: 'B1-B2: Połącz się przez SSH lub konsolę CIMC do APIC i przełącz `commHttps` z powrotem na nietknięty keyring `default`. Szczegóły Senior: Płaszczyzna danych na `ALPHA-LEAF-101..104` w ogóle nie cierpi z powodu zatrzymania `nginx` HTTPS. Zaloguj się do `APIC-ALPHA-01` przez SSH (jeśli działa) lub sprzętową konsolę CIMC KVM, sprawdź `moquery -c commHttps` i przez lokalny REST/CLI ustaw `keyRing="default"`. W ciągu kilku sekund `policyelem` przywraca `nginx` na wszystkich 3 APIC. Pytanie uzupełniające: Jak zapobiegać takim sytuacjom w procesie zmian? Zawsze wdrażaj nowe certyfikaty pod nową nazwą `pkiKeyRing`, weryfikuj `openssl verify` i twórz migawkę przed edycją `commHttps`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt dwóch płaszczyzn PKI (commHttps KeyRing vs certyfikaty węzłów fabryki)',
        objectives: [
          'Zweryfikować `pkiTP`, `pkiKeyRing` i `commHttps` bez modyfikowania domyślnego keyringu `default`.',
          'Sprawdzić stan `pkiFabricNodeSSLCertificate` oraz zewnętrzny łańcuch TLS przez `openssl`.'
        ],
        steps: [
          'Wykonaj `moquery -c pkiTP` i `moquery -c pkiKeyRing`, aby zweryfikować łańcuchy zaufania i statusy keyringów.',
          'Wykonaj `moquery -c commHttps`, aby sprawdzić aktywny keyring i włączone wersje TLS (`TLSv1.2`/`TLSv1.3`).',
          'Zweryfikuj `pkiFabricNodeSSLCertificate` dla `Node 101..116` oraz użyj `openssl s_client` wobec `10.250.0.11:443`, sprawdzając SAN i daty wygaśnięcia.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-apic-config-export-import-snapshots
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-config-export-import-snapshots',
    {
      title: 'Політики експорту конфігурації, резервні копії JSON/XML, ключі шифрування та знімки перед змінами',
      designBrief:
        'Стандартизуйте планове та передзмінне резервне копіювання EuroForge за допомогою configExportP, ключів шифрування AES, віддалених SCP/SFTP-сховищ, локальних архівів configSnapshot та режимів імпорту JSON/XML.',
      overview:
        'Резервне копіювання Cisco ACI докорінно відрізняється від копіювання `running-config` на автономному NX-OS: єдиного текстового файлу не існує. Натомість APIC експортує **піддерево конфігураційних обʼєктів MIT** (`uni`, `fabric`, `infra`) у вигляді стисненого архіву **JSON** або **XML** через політики **`configExportP`**, зберігаючи локально **`configSnapshot`** або відправляючи архів на віддалений сервер через **SCP/SFTP**. Правильне налаштування **ключа шифрування AES**, вибір **глобального чи тенантного експорту** та розуміння **режимів імпорту (`atomic` проти `best-effort`, `merge` проти `replace`)** визначають успіх аварійного відновлення.',
      keyConcepts: [
        {
          term: 'Глобальний експорт проти тенантного (configExportP)',
          detail: 'Глобальний `configExportP` на рівні `uni` охоплює тенантів, політики доступу фабрики, AAA та системні параметри, виключаючи динамічні операційні обʼєкти (`fvCEp`, `faultInst`). Тенантний експорт зберігає лише один тенант (`TEN-PRODUCTION`) для точкового відновлення.'
        },
        {
          term: 'Глобальний пароль шифрування AES (pkiExportEncryptionKey)',
          detail: 'ACI зберігає чутливі секрети (ключі TACACS+/RADIUS, паролі BGP MD5, SNMPv3, приватні ключі `pkiKeyRing`) у зашифрованому вигляді. Щоб коректно експортувати й відновити їх на іншому кластері, необхідно задати **Global AES Passphrase** і зберегти його у сховищі секретів.'
        },
        {
          term: 'Локальні знімки (configSnapshot) проти зовнішніх SCP/SFTP-архівів',
          detail: 'Кожен запуск `configExportP` створює локальний **`configSnapshot`** на кластері APIC (обмежений лімітом зберігання) та за потреби вивантажує `.tar.gz` на віддалений SCP/SFTP-сервер через `mgmt:oob`. Покладатися лише на локальні знімки небезпечно при повному збої сховища APIC.'
        },
        {
          term: 'Механіка імпорту (atomic проти best-effort, merge проти replace)',
          detail: '`configImportP` підтримує **Merge** (додає/оновлює обʼєкти без видалення інших) проти **Replace** (приводить цільову область у повну відповідність до копії), а також **Atomic** (відхиляє весь імпорт при будь-якій помилці) проти **Best-Effort**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дворівневий конвеєр резервного копіювання та DR у EuroForge',
          detail:
            'Архітектура бекапу ACI:\n```\n  [Pre-Change Manual Trigger] ---> configExportP (Snapshot=True, JSON, AES Key)\n                                      |\n                                      +--> Local APIC configSnapshot (Fast Diff & Rollback)\n                                      +--> Remote SFTP Backup Vault via mgmt:oob (10.250.0.x)\n\n  [Nightly Scheduled Cron]    ---> trigSchedP (02:00 UTC) -> configExportP -> Remote SFTP\n  *Note: Exports capture config MOs ONLY (uni/fabric/infra); runtime fvCEp/counters excluded.*\n```'
        },
        {
          title: 'Вибір формату JSON проти XML та взаємодія з NDO',
          detail:
            'APIC `configExportP` підтримує `json` та `xml`. EuroForge стандартизує **JSON** для нативної інтеграції з Git, Python і CI/CD. У Multi-Site під керуванням `NDO-CLUSTER-01` (`10.250.0.50`) памʼятайте, що NDO утримує власну базу MongoDB: відновлення старого знімка APIC без узгодження з NDO спричинить розсинхронізацію схем.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: налаштуйте й збережіть у сховищі **Global AES Passphrase**, перевірте дозвіл `TCP/22` (SCP/SFTP) у `vzOOBBrCP` з `APIC-ALPHA-01/02/03` та вільний простір `/data` на APIC. Операційний ризик: запуск `configImportP` у режимі **`replace`** на продакшені видаляє всі тенанти й політики, створені після дати копії, а імпорт без ключа AES обнуляє паролі й приватні ключі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: завжди створюйте іменований знімок (`pre-chg-<ticket-id>`) безпосередньо перед вікном змін і перевіряйте доставку `.tar.gz` на віддалений SFTP. Тестуйте відновлення спершу на стенді або в межах одного тенанта (`merge` + `atomic`) перед застосуванням `replace` у продакшені.'
        }
      ],
      cliTitles: [
        'Перевірка політик експорту, розкладів та локальних знімків конфігурації (Simulated evidence)',
        'Перевірка політик імпорту, статусу завдань та налаштування шифрування AES (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c configExportP` показує `SCHED-NIGHTLY-JSON` (`format: json`, `snapshot: no`, SFTP через `mgmt:oob`) та `MANUAL-PRECHG` (`snapshot: yes`); `moquery -c configSnapshot` містить знімки `pre-chg-*`, а `pkiExportEncryptionKey` підтверджує `configureStatus: configured`.',
      comparisonTable: {
        title: 'Режими експорту та імпорту конфігурації ACI',
        headers: ['Режим / Опція', 'Область і поведінка', 'Головна перевага', 'Операційний ризик'],
        rows: [
          ['Локальний `configSnapshot` (`snapshot=true`)', 'Зберігається на кластері APIC; дає GUI/API diff та відкат', 'Швидкий diff і відкат за хвилини', 'Споживає диск APIC; губиться при втраті всього кластера'],
          ['Віддалений `configExportP` (SFTP/SCP)', 'Стиснутий JSON/XML `.tar.gz` через `mgmt:oob`', 'Переживає повну втрату кластера APIC і дає DR', 'Потребує `TCP/22` в OOB-контракті та валідного сервера'],
          ['Імпорт: `atomic` + `merge`', 'Додає/оновлює MO; скасовує все при будь-якій помилці', 'Найбезпечніший спосіб повернути видалений EPG/тенант', 'Не видаляє зайві обʼєкти, додані після бекапу'],
          ['Імпорт: `replace` (Global)', 'Приводить всю цільову область до стану архіву', 'Точна відбудова фабрики на момент часу', 'Видаляє всі політики/тенанти, створені після зняття копії']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Плановий бекап configExportP падає з помилкою «Remote path unreachable» або помилкою SFTP-автентифікації',
          causes: [
            'Контракт OOB `vzOOBBrCP` або міжмережевий екран блокує вихідний `TCP/22` від `10.250.0.11/.12/.13` до сервера SFTP.',
            'Або `configExportP` вказує на недосяжний In-Band EPG замість `mgmt:oob` (чи змінилися ключі/облікові дані SFTP).'
          ],
          resolution: [
            'Перевірте `moquery -c fileRemotePath`, щоб переконатися, що `epgDn` вказує на `uni/tn-mgmt/mgmtp-default/oob-default`.',
            'Дозвольте `TCP/22` у `vzOOBBrCP` до SFTP-сервера та виконайте ручний запуск експорту з перевіркою `configJobCont`.'
          ]
        },
        {
          symptom: 'Після відновлення глобальної копії на новий кластер APIC не працюють входи TACACS+, BGP MD5 та HTTPS-сертифікати',
          causes: [
            'Глобальна парольна фраза шифрування AES (`pkiExportEncryptionKey`) не була задана до експорту або не введена ідентично перед `configImportP`.',
            'Без відповідного ключа AES APIC не може розшифрувати приватні ключі й спільні секрети.'
          ],
          resolution: [
            'Налаштуйте точну фразу AES зі сховища на цільовому APIC **до** запуску `configImportP`.',
            'Якщо початковий бекап знімався без AES, вручну перевведіть секрети TACACS+, BGP MD5 та імпортуйте сертифікати `pkiKeyRing`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що саме входить до резервної копії APIC `configExportP`, а що навмисно виключається?',
          a: 'B1-B2: Копія зберігає всі налаштовані користувачем політики (тенанти, EPG, контракти, access-політики, AAA), але виключає живий операційний стан. Деталі Senior: APIC експортує декларативне піддерево конфігурації (`fvTenant`, `infra`, `fabric`, `aaa`, `mgmt`, `pki`) у JSON чи XML. Динамічні операційні MO — такі як таблиці вивчених ендпоінтів (`fvCEp`), поточні помилки (`faultInst`), лічильники інтерфейсів і маршрутні таблиці — не зберігаються, бо комутатори вивчають їх заново з мережі. Уточнення: Як відновлюються `fvCEp` після імпорту? Щойно політики завантажено й вузли активні, ендпоінти перевивчаються через GARP/ARP/трафік.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому глобальна парольна фраза шифрування AES (`pkiExportEncryptionKey`) критична перед зняттям першої продакшен-копії?',
          a: 'B1-B2: Без неї паролі, приватні ключі та спільні секрети всередині бекапу не зможуть бути розшифровані під час відновлення. Деталі Senior: APIC шифрує чутливі поля (ключі TACACS+/RADIUS, паролі BGP, SNMPv3, приватні ключі `pkiKeyRing`) майстер-ключем кластера. Встановлення фрази AES дає змогу безпечно розшифрувати ці секрети на **іншому** кластері APIC під час аварійного відновлення; без неї секретні поля при імпорті відхиляються або лишаються порожніми. Уточнення: Чи можна тримати пароль AES у тій самій папці SFTP, що й бекап? Ні — зберігайте його в окремому сховищі секретів.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли під час `configImportP` варто обирати `merge` + `atomic`, а коли — `replace`?',
          a: 'B1-B2: Використовуйте `merge` + `atomic` для безпечного відновлення видаленого тенанта чи політики без впливу на інших, а `replace` — лише для повної відбудови на момент часу. Деталі Senior: `merge` + `atomic` працює за принципом «усе або нічого», додаючи/оновлюючи обʼєкти з архіву без видалення пізніших змін у сусідніх тенантах — ідеально при випадковому видаленні `EPG-APP` у `TEN-PRODUCTION`. Режим `replace` видаляє все в цільовій області, чого немає в архіві. Уточнення: Як перевірити ризикований `configImportP` до продакшену? Протестувати на віртуальному/тестовому APIC або обмежити область імпорту одним тенантом.',
          difficulty: 'Senior'
        },
        {
          q: 'EuroForge використовує `NDO-CLUSTER-01` (`10.250.0.50`) для оркестрації DC-ALPHA та DR-GAMMA. Чому самого відновлення старого знімка APIC недостатньо після серйозної помилки?',
          a: 'B1-B2: Тому що NDO зберігає авторитетний стан Multi-Site схем і перезапише або розійдеться з відновленим локально APIC. Деталі Senior: Коли `NDO-CLUSTER-01` керує розтягнутими схемами (`TEN-PRODUCTION`), він відстежує версії шаблонів. Локальний імпорт/відкат старого знімка APIC у `DC-ALPHA` спричинить дрейф схеми, поки NDO не перезапише його або не заблокує наступний деплой. Завжди резервуйте і NDO, і APIC, а обʼєкти під керуванням NDO відкочуйте через версії шаблонів NDO. Уточнення: Які обʼєкти живуть лише в APIC, а не в NDO? Політики фізичного доступу (`SWP`, `IFP`, `IPG`, `AEP`), AAA, PKI та OOB-менеджмент.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запуск захищених AES знімків перед змінами та перевірка завдань експорту',
        objectives: [
          'Переконатися, що `pkiExportEncryptionKey` налаштовано до виконання `configExportP`.',
          'Перевірити `configSnapshot` і `configJobCont` для підтвердження локального знімка та вивантаження на SFTP.'
        ],
        steps: [
          'Запитайте `moquery -c pkiExportEncryptionKey` і перевірте активність надійного AES-шифрування.',
          'Перегляньте `moquery -c configExportP` і `moquery -c fileRemotePath` для перевірки формату JSON та шляху `mgmt:oob`.',
          'Виконайте `moquery -c configSnapshot` і переконайтеся в наявності найсвіжішого знімка перед змінами.'
        ]
      }
    },
    {
      title: 'Polityki eksportu konfiguracji, kopie zapasowe JSON/XML, klucze szyfrowania i migawki przed zmianą',
      designBrief:
        'Standaryzuj zaplanowane i przedzmianowe kopie zapasowe EuroForge za pomocą configExportP, kluczy szyfrowania AES, zdalnych repozytoriów SCP/SFTP, lokalnych migawek configSnapshot oraz trybów importu JSON/XML.',
      overview:
        'Wykonywanie kopii zapasowych w Cisco ACI różni się zasadniczo od kopiowania `running-config` na klasycznych przełącznikach NX-OS: nie ma tu jednego płaskiego pliku tekstowego. APIC eksportuje **poddrzewo konfiguracyjne MIT** (`uni`, `fabric`, `infra`) jako skompresowane archiwum **JSON** lub **XML** sterowane politykami **`configExportP`**, odkładane lokalnie jako **`configSnapshot`** lub wysyłane poza klaster przez **SCP/SFTP**. Właściwe skonfigurowanie **klucza szyfrowania AES**, zakresu eksportu oraz **trybów importu (`atomic` vs `best-effort`, `merge` vs `replace`)** decyduje o powodzeniu odtwarzania awaryjnego.',
      keyConcepts: [
        {
          term: 'Eksport globalny vs w zakresie dzierżawcy (configExportP)',
          detail: 'Globalny `configExportP` zakotwiczony w `uni` zapisuje dzierżawców, polityki dostępu fabryki, AAA i ustawienia systemowe — z pominięciem dynamicznych obiektów operacyjnych (`fvCEp`, `faultInst`). Eksport w zakresie dzierżawcy obejmuje tylko jednego dzierżawcę (`TEN-PRODUCTION`).'
        },
        {
          term: 'Globalne hasło szyfrowania AES (pkiExportEncryptionKey)',
          detail: 'ACI przechowuje wrażliwe sekrety (klucze TACACS+/RADIUS, hasła BGP MD5, SNMPv3, klucze prywatne `pkiKeyRing`) w formie zaszyfrowanej. Aby móc je wyeksportować i odszyfrować na innym klastrze, należy ustawić **Global AES Passphrase** i zapisać go w sejfie haseł.'
        },
        {
          term: 'Lokalne migawki (configSnapshot) vs zdalne archiwa SCP/SFTP',
          detail: 'Każde uruchomienie `configExportP` tworzy lokalny **`configSnapshot`** na klastrze APIC (ograniczony limitem retencji) oraz opcjonalnie wysyła paczkę `.tar.gz` na serwer SCP/SFTP przez `mgmt:oob`. Poleganie wyłącznie na lokalnych migawkach nie chroni przed awarią przestrzeni dyskowej całego klastra.'
        },
        {
          term: 'Mechanika importu (atomic vs best-effort, merge vs replace)',
          detail: '`configImportP` obsługuje **Merge** (dodaje/aktualizuje obiekty bez kasowania pozostałych) vs **Replace** (nadpisuje cały zakres docelowy do stanu kopii), oraz **Atomic** (przerywa cały import przy jakimkolwiek błędzie walidacji) vs **Best-Effort**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dwupoziomowy potok kopii zapasowych i DR w EuroForge',
          detail:
            'Architektura backupu ACI:\n```\n  [Pre-Change Manual Trigger] ---> configExportP (Snapshot=True, JSON, AES Key)\n                                      |\n                                      +--> Local APIC configSnapshot (Fast Diff & Rollback)\n                                      +--> Remote SFTP Backup Vault via mgmt:oob (10.250.0.x)\n\n  [Nightly Scheduled Cron]    ---> trigSchedP (02:00 UTC) -> configExportP -> Remote SFTP\n  *Note: Exports capture config MOs ONLY (uni/fabric/infra); runtime fvCEp/counters excluded.*\n```'
        },
        {
          title: 'Wybór JSON vs XML oraz współdziałanie z NDO',
          detail:
            'APIC `configExportP` wspiera serializację `json` i `xml`. EuroForge standaryzuje **JSON** ze względu na integrację z Git, Pythonem i CI/CD. W środowisku Multi-Site zarządzanym przez `NDO-CLUSTER-01` (`10.250.0.50`) pamiętaj, że NDO przechowuje własny stan w MongoDB: odtworzenie starej migawki APIC bez uzgodnienia z NDO wywoła rozjazd schematów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: skonfiguruj i zabezpiecz **Global AES Passphrase** przed pierwszym eksportem, upewnij się, że `vzOOBBrCP` dopuszcza ruch wychodzący `TCP/22` (SCP/SFTP) z `APIC-ALPHA-01/02/03` oraz sprawdź wolne miejsce w `/data`. Ryzyko operacyjne: uruchomienie `configImportP` w trybie **`replace`** na produkcji usuwa wszystkich dzierżawców i polityki utworzone po dacie kopii, a import bez klucza AES czyści sekrety AAA/BGP/PKI.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zawsze wykonuj nazwaną migawkę przedzmianową (`pre-chg-<ticket-id>`) tuż przed oknem prac i potwierdź zapisanie pliku `.tar.gz` na zewnętrznym serwerze SFTP. Odtwarzanie testuj najpierw w laboratorium lub w trybie `merge` + `atomic` dla pojedynczego dzierżawcy przed użyciem `replace` w produkcji.'
        }
      ],
      cliTitles: [
        'Inspekcja polityk eksportu, harmonogramów i lokalnych migawek konfiguracji (Simulated evidence)',
        'Sprawdzenie polityk importu, statusu zadań i konfiguracji szyfrowania AES (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c configExportP` pokazuje `SCHED-NIGHTLY-JSON` (`format: json`, `snapshot: no`, SFTP przez `mgmt:oob`) oraz `MANUAL-PRECHG` (`snapshot: yes`); `moquery -c configSnapshot` wymienia migawki `pre-chg-*`, a `pkiExportEncryptionKey` potwierdza `configureStatus: configured`.',
      comparisonTable: {
        title: 'Tryby eksportu i importu konfiguracji w ACI',
        headers: ['Tryb / Opcja', 'Zakres i zachowanie', 'Główna zaleta', 'Ryzyko operacyjne'],
        rows: [
          ['Lokalny `configSnapshot` (`snapshot=true`)', 'Przechowywany na klastrze APIC; pozwala na diff GUI/API i wycofanie', 'Błyskawiczny diff i wycofanie w minutę', 'Zużywa przestrzeń APIC; ginie przy utracie całego klastra'],
          ['Zdalny `configExportP` (SFTP/SCP)', 'Skompresowany JSON/XML `.tar.gz` wysyłany przez `mgmt:oob`', 'Przetrwa pełną awarię klastra APIC i umożliwia DR', 'Wymaga `TCP/22` w kontrakcie OOB i sprawnego serwera docelowego'],
          ['Import: `atomic` + `merge`', 'Dodaje/aktualizuje obiekty; wycofuje całość przy dowolnym błędzie', 'Najbezpieczniejszy sposób przywrócenia usuniętego EPG/dzierżawcy', 'Nie usuwa nadmiarowych obiektów dodanych po kopii'],
          ['Import: `replace` (Global)', 'Ujednolica cały zakres docelowy dokładnie ze stanem kopii', 'Pełne odtworzenie fabryki do punktu w czasie', 'Kasuje wszystkie polityki/dzierżawców utworzonych po wykonaniu kopii']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zaplanowana kopia configExportP kończy się błędem „Remote path unreachable” lub błędem uwierzytelniania SFTP',
          causes: [
            'Kontrakt OOB `vzOOBBrCP` lub zapora pośrednia blokuje wychodzący port `TCP/22` z `10.250.0.11/.12/.13` do serwera SFTP.',
            'Lub `configExportP` wskazuje nieosiągalny In-Band EPG zamiast `mgmt:oob` (albo zmieniły się klucze/poświadczenia SFTP).'
          ],
          resolution: [
            'Sprawdź `moquery -c fileRemotePath`, aby potwierdzić `epgDn` wskazujący `uni/tn-mgmt/mgmtp-default/oob-default`.',
            'Otwórz `TCP/22` w `vzOOBBrCP` do serwera SFTP i uruchom ręczny eksport, kontrolując status w `configJobCont`.'
          ]
        },
        {
          symptom: 'Po odtworzeniu globalnej kopii na odbudowanym klastrze APIC przestają działać logowania TACACS+, BGP MD5 oraz certyfikaty HTTPS',
          causes: [
            'Globalne hasło szyfrowania AES (`pkiExportEncryptionKey`) nie zostało ustawione przed eksportem lub nie wpisano go identycznie przed `configImportP`.',
            'Bez pasującego klucza AES APIC nie potrafi odszyfrować kluczy prywatnych i współdzielonych haseł.'
          ],
          resolution: [
            'Ustaw na docelowym APIC dokładnie to samo hasło AES z sejfu **przed** rozpoczęciem `configImportP`.',
            'Jeśli pierwotny eksport powstał bez szyfrowania AES, ręcznie uzupełnij hasła TACACS+, BGP MD5 oraz zaimportuj certyfikaty `pkiKeyRing`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co wchodzi w skład kopii zapasowej APIC `configExportP`, a co jest z niej celowo wykluczone?',
          a: 'B1-B2: Kopia zawiera wszystkie skonfigurowane przez administratora polityki (dzierżawców, EPG, kontrakty, polityki dostępu, AAA), pomija natomiast bieżący stan operacyjny. Szczegóły Senior: APIC eksportuje deklaratywne poddrzewo konfiguracji (`fvTenant`, `infra`, `fabric`, `aaa`, `mgmt`, `pki`) w JSON lub XML. Dynamiczne obiekty operacyjne — takie jak tablice endpointów (`fvCEp`), aktywne błędy (`faultInst`), liczniki interfejsów i tablice trasowania — nie są eksportowane, ponieważ przełączniki odbudowują je dynamicznie z sieci. Pytanie uzupełniające: Jak odtwarzają się obiekty `fvCEp` po imporcie? Gdy polityki trafią na aktywne przełączniki, endpointy są ponownie wykrywane przez GARP/ARP i ruch danych.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego globalne hasło szyfrowania eksportu AES (`pkiExportEncryptionKey`) jest kluczowe przed wykonaniem pierwszej produkcyjnej kopii zapasowej?',
          a: 'B1-B2: Bez niego hasła, klucze prywatne i tajne klucze współdzielone w kopii nie będą mogły zostać odszyfrowane podczas odtwarzania. Szczegóły Senior: APIC szyfruje poufne atrybuty (klucze TACACS+/RADIUS, hasła BGP, SNMPv3, klucze prywatne `pkiKeyRing`) kluczem głównym klastra. Ustawienie jawnego hasła eksportu AES pozwala bezpiecznie rozpakować te sekrety na **innym** klastrze zapasowym APIC w scenariuszu DR; brak pasującego hasła powoduje odrzucenie lub wyczyszczenie poświadczeń. Pytanie uzupełniające: Czy hasło AES można trzymać na tym samym udziale SFTP co kopię zapasową? Nigdy — przechowuj hasło AES w osobnym korporacyjnym sejfie sekretów.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy podczas `configImportP` wybrać `merge` + `atomic`, a kiedy `replace`?',
          a: 'B1-B2: Wybierz `merge` + `atomic` do bezpiecznego odtworzenia usuniętego dzierżawcy lub polityki bez ruszania pozostałych, a `replace` zachowaj na pełną odbudowę do punktu w czasie. Szczegóły Senior: `merge` + `atomic` działa transakcyjnie (wszystko albo nic), dodając i aktualizując obiekty z kopii przy zachowaniu nowszych zmian w innych dzierżawcach — idealne przy usunięciu `EPG-APP` w `TEN-PRODUCTION`. Tryb `replace` kasuje wszelkie obiekty w zakresie importu nieobecne w archiwum. Pytanie uzupełniające: Jak zweryfikować ryzykowny `configImportP` przed użyciem na produkcji? Przetestuj na wirtualnym APIC lub ogranicz eksport/import wyłącznie do wybranego dzierżawcy.',
          difficulty: 'Senior'
        },
        {
          q: 'EuroForge używa `NDO-CLUSTER-01` (`10.250.0.50`) do orkiestracji DC-ALPHA i DR-GAMMA. Dlaczego samo przywrócenie starej migawki APIC po poważnym błędzie nie wystarcza?',
          a: 'B1-B2: Ponieważ NDO przechowuje nadrzędny stan schematów Multi-Site i nadpisze albo wejdzie w konflikt z lokalnie odtworzonym APIC. Szczegóły Senior: Gdy `NDO-CLUSTER-01` zarządza rozciągniętymi schematami (`TEN-PRODUCTION`), śledzi wersje szablonów. Przywrócenie starej migawki bezpośrednio na APIC w `DC-ALPHA` tworzy dryf schematu, dopóki NDO nie nadpisze obiektów przy kolejnym wdrożeniu lub nie zgłosi błędu walidacji. Zawsze twórz kopie zarówno NDO, jak i APIC, a obiekty zarządzane przez NDO cofaj przez wersjonowanie szablonów NDO. Pytanie uzupełniające: Które obiekty istnieją wyłącznie na APIC zamiast w NDO? Polityki dostępu fizycznego (`SWP`, `IFP`, `IPG`, `AEP`), AAA, PKI i zarządzanie OOB.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Tworzenie chronionych AES migawek przed zmianą i weryfikacja zadań eksportu',
        objectives: [
          'Potwierdzić konfigurację `pkiExportEncryptionKey` przed uruchomieniem `configExportP`.',
          'Zweryfikować `configSnapshot` oraz `configJobCont` pod kątem lokalnej migawki i wysyłki SFTP.'
        ],
        steps: [
          'Odpytaj `moquery -c pkiExportEncryptionKey` i sprawdź aktywność silnego szyfrowania AES.',
          'Sprawdź `moquery -c configExportP` i `moquery -c fileRemotePath`, potwierdzając format JSON oraz ścieżkę `mgmt:oob`.',
          'Wykonaj `moquery -c configSnapshot`, aby potwierdzić obecność najnowszej migawki przedzmianowej.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-apic-rollback-limitations-atomic
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-rollback-limitations-atomic',
    {
      title: 'Механіка відкату конфігурації, Snapshot Diff та чому Rollback не може скасувати фізичні чи зовнішні збої',
      designBrief:
        'Виконуйте порівняння знімків configRollbackP та атомарний відкат у EuroForge DC-ALPHA безпечно, дотримуючись меж щодо динамічного стану обладнання, розривів BGP/OSPF, перебудови VMM DVS та фізичних помилок оптики чи кабелів.',
      overview:
        'Механізм **Configuration Rollback (`configRollbackP`)** в APIC дозволяє порівняти поточний MIT зі збереженим **`configSnapshot`** і атомарно повернути декларативні політики (`fvTenant`, `vzBrCP`, `infra`). Проте сприймати відкат APIC як «миттєву кнопку скасування» для будь-якої аварії — небезпечна ілюзія. Відкат відновлює лише **конфігураційні обʼєкти MIT на APIC**: він **не може** миттєво підняти розірвані сесії `L3OUT-WAN-BGP`, повернути видалені порт-групи DVS у `VCENTER-ALPHA-01` без короткого розриву vNIC, відкотити оновлення прошивки чи виправити фізичну оптику — а широкий глобальний відкат здатен затерти паралельні правки колег.',
      keyConcepts: [
        {
          term: 'Обовʼязковий Snapshot Diff перед відкатом',
          detail: 'Перед запуском `configRollbackP` інженер виконує **Snapshot Comparison (`Compare`)** між живим MIT та передзмінним `configSnapshot`. Diff показує кожен обʼєкт, що буде **створений**, **змінений** або **видалений**, виявляючи сторонні правки інших команд до застосування змін.'
        },
        {
          term: 'Тенантні проти глобальних меж відкату',
          detail: '**Тенантний відкат** обмежує `configRollbackP` одним піддеревом (`uni/tn-TEN-PRODUCTION`), не зачіпаючи `TEN-DEVELOPMENT` чи політики доступу. **Глобальний відкат** торкається всього `uni` й може випадково видалити паралельні правки AAA чи сусідніх тенантів.'
        },
        {
          term: 'Тимчасове перерозгортання та збіжність control plane при поверненні',
          detail: 'Якщо помилкова правка видалила `EPG-APP` чи `L3OUT-WAN-BGP`, відкат заново створює MO — через що leaf-комутатори наново програмують VLAN, TCAM `zoning-rule` та піднімають `AS 65100 <-> 65500` BGP із `WAN-RTR-01/02`. Це супроводжується коротким вікном збіжності, а не безшовною роботою.'
        },
        {
          term: 'Що відкат APIC не здатен скасувати',
          detail: 'Rollback не виправить вимкнений SFP/обрив волокна, не поверне стару прошивку комутатора/EPLD, не відновить видалені чи відʼєднані vNIC у `VCENTER-ALPHA-01`, не змінить незмінні параметри ініціалізації (TEP/Infra VLAN) і не узгодить стан із `NDO-CLUSTER-01`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Робочий процес Snapshot Diff та точкового відкату APIC',
          detail:
            'Контрольоване рішення про відкат:\n```\n  Fault / Regression Detected after Change\n       |\n       v\n  [1] Compare Live MIT vs configSnapshot (pre-chg-ticket)\n       |--- Diff shows ONLY target change? --> Proceed with Scoped Rollback\n       |--- Diff shows parallel team edits? -> STOP: Cherry-pick via REST/GUI\n       v\n  [2] Execute Scoped configRollbackP (Tenant / Policy Subtree)\n       v\n  [3] Re-verify Data Plane (BGP L3Out, VMM PortGroups, Hardware TCAM, Endpoints)\n```'
        },
        {
          title: 'Чому відкат видаленого L3Out чи VMM-домену все одно дає простій',
          detail:
            'Видалення `VMM-DOM-VMWARE` чи `BD-WEB-101` негайно прибирає порт-групи DVS у `VCENTER-ALPHA-01` і очищає записи `fvCEp` / `urib` на `Node 111..116`. Відкат відтворює MO політики, але vNIC віртуальних машин можуть лишатися відʼєднаними від нових порт-груп до перепривʼязки у vCenter, а BGP з `WAN-RTR-01/02` має заново пройти таймери тримання.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: завжди спочатку запускайте **Snapshot Diff**, перевіряйте в `aaaModLR`, чи не було паралельних комітів інших інженерів або `NDO-CLUSTER-01`, та знімайте поточний знімок «зламаного стану» перед відкатом. Операційний ризик: глобальний відкат без diff під час інциденту часто знищує паралельні аварійні виправлення та нові `fvAEPg` інших команд.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: надавайте перевагу **точковому поверненню** (відновлення лише зміненого `vzBrCP` чи `fvBD` через збережений JSON або тенантний `configRollbackP`) замість глобального відкату. Після статусу `success` у `configJobCont` перевірте `show bgp ipv4 unicast summary`, `show zoning-rule` і стан DVS у `VCENTER-ALPHA-01`.'
        }
      ],
      cliTitles: [
        'Перевірка політик відкату, знімків та результатів виконання завдань (Simulated evidence)',
        'Перевірка журналу аудиту aaaModLR та відновлення апаратних таблиць leaf після відкату (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c configRollbackP` підтверджує завершення `adminSt: triggered` на `uni/tn-TEN-PRODUCTION`, `configJobCont` повертає `status: success`, `aaaModLR` фіксує відновлені MO з привʼязкою до користувача, а `show bgp ipv4 unicast summary` показує перехід пірів `WAN-RTR-01/02` у стан `Established`.',
      comparisonTable: {
        title: 'Точкове повернення MO проти тенантного та глобального відкату',
        headers: ['Метод відновлення', 'Радіус впливу', 'Вплив на паралельні правки', 'Рекомендований сценарій у EuroForge'],
        rows: [
          ['Точкове повернення JSON/GUI', 'Окремий MO / піддерево (`CON-WEB-TO-APP`)', 'Повністю зберігає всю паралельну роботу', 'Помилка в окремому контракті, фільтрі або привʼязці порту'],
          ['Тенантний `configRollbackP`', 'Один тенант (`TEN-PRODUCTION`)', 'Зберігає інші тенанти й access-політики', 'Складна регресія кількох BD/EPG в одному тенанті'],
          ['Глобальний `configRollbackP`', 'Усе дерево конфігурації `uni`', 'Перезаписує ВСІ зміни після знімка по всій фабриці', 'Крайній захід при масштабному пошкодженні (лише після Snapshot Diff)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після відкату випадкового видалення VMM-DOM-VMWARE APIC показує домен активним, але ВМ у EPG-APP не мають мережі',
          causes: [
            'Відкат повторно створив `vmmDomP` на APIC і нову порт-групу DVS, але vCenter втратив попередній ключ `moref` під час видалення.',
            'vNIC віртуальних машин у `VCENTER-ALPHA-01` тепер вказують на видалену порт-групу (`Invalid Backing`).'
          ],
          resolution: [
            'Перевірте вкладку мережі у `VCENTER-ALPHA-01` і наявність нової порт-групи `EPG-APP`.',
            'Перепривʼяжіть vNIC уражених ВМ до новоствореної порт-групи `AP-ERP-3TIER|EPG-APP` (вручну або через PowerCLI) і перевірте появу `fvCEp` на `Node 111/112`.'
          ]
        },
        {
          symptom: 'Глобальний відкат зависає або завершується помилкою валідації залежностей посеред виконання',
          causes: [
            'Фізичний leaf (`Node 114`) тимчасово недоступний, або зовнішній L3Out/сервісний граф посилається на змінену access-політику поза областю відкату.',
            'Або конфлікт системних незмінних MO заблокував транзакцію `atomic`.'
          ],
          resolution: [
            'Перевірте `moquery -c configJobCont` та `moquery -c faultInst` на точний проблемний DN і текст валідації.',
            'Звузьте область відкату до конкретного тенанта або усуньте конфліктне дочірнє посилання перед повторним запуском.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженер завжди повинен переглядати Snapshot Diff перед виконанням `configRollbackP` у багатоадміністраторній фабриці ACI?',
          a: 'B1-B2: Snapshot Diff показує все, що змінилося з моменту знімка, запобігаючи випадковому стиранню валідної роботи колег. Деталі Senior: У робочому середовищі між вашим знімком і рішенням про відкат інші оператори або `NDO-CLUSTER-01` можуть додати нові EPG чи OOB-контракти. Глобальний `configRollbackP` без diff поверне все дерево `uni` назад у часі, мовчки видаливши їхні зміни. Перегляд diff дає змогу звузити відкат до одного тенанта або точково виправити збійні MO. Уточнення: Чи варто робити знімок *перед* самим відкатом? Так — фіксація зламаного стану зберігає докази й шлях уперед, якщо відкат погіршить ситуацію.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо інженер видалив `L3OUT-WAN-BGP` і через 30 секунд запустив відкат APIC, чому відновлення не є безшовним?',
          a: 'B1-B2: Видалення L3Out розриває апаратні сесії BGP і маршрутизацію, тому відкат мусить будувати сусідства з нуля. Деталі Senior: Відкат відновлює MO `l3extOut` у MIT, що змушує `policyelem` на `ALPHA-BL-105/106` (`Node 115/116`) наново створити SVI/підінтерфейси та ініціювати TCP/179 eBGP (`AS 65100 <-> 65500`) із `WAN-RTR-01/02`. Таймери BGP, ARP і розповсюдження COOP/MP-BGP створюють скінченний час збіжності. Уточнення: Що буде, якщо `WAN-RTR-01` використовує dampening флепів BGP? Швидке видалення-та-повернення може запустити таймери утримання на зовнішньому маршрутизаторі.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Назвіть чотири реальні операційні сценарії, де `configRollbackP` не здатен відновити сервіс.',
          a: 'B1-B2: Відкат виправляє лише базу конфігурацій APIC — він не може полагодити фізичні кабелі, апаратні збої, даунгрейд прошивок чи видалення на зовнішніх системах. Деталі Senior: Конкретно: (1) Фізичні/оптичні збої (відсутність сигналу SFP, пошкоджене волокно, `err-disabled` на сусіді), (2) Застосовані оновлення прошивки/EPLD на bootflash комутаторів, (3) Зовнішня втрата стану (відʼєднані vNIC у `VCENTER-ALPHA-01` після видалення DVS або перезапис із `NDO-CLUSTER-01`), і (4) Незмінні параметри ініціалізації (TEP pool, Infra VLAN, Fabric Name). Уточнення: Як відкочувати невдале оновлення прошивки? Через керовані політики Firmware Downgrade на APIC/комутаторах, а не через знімки конфігурації.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час критичного збою в `TEN-PRODUCTION` молодший інженер пропонує запустити глобальний `configRollbackP` на вчорашній нічний бекап. Оцініть радіус впливу й запропонуйте безпечнішу альтернативу.',
          a: 'B1-B2: Глобальний відкат на вчорашній бекап ризикує знищити 24 години валідних змін у всіх тенантах, схемах NDO та політиках управління. Деталі Senior: Учорашній знімок відкотить нові розгортання в `TEN-DEVELOPMENT`, додані `mgmtRsOoBStNode`, оновлені сертифікати `pkiKeyRing` та шаблони `NDO-CLUSTER-01`, створивши каскад вторинних аварій. Натомість: (1) Перегляньте `aaaModLR` за останні 2 години, щоб знайти точну зміну (`user`, `dn`, `txId`), (2) Виконайте Snapshot Diff з останнім передзмінним знімком, і (3) Застосуйте точковий JSON-відкат або обмежений `TEN-PRODUCTION` rollback узгоджено з NDO. Уточнення: Що робити, якщо `aaaModLR` показує, що зміну вніс `NDO-CLUSTER-01`? Виправте шаблон безпосередньо в NDO, щоб не допустити розбіжності.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння Snapshot Diff і тенантний відкат без впливу на сусідні тенанти',
        objectives: [
          'Порівняти передзмінний `configSnapshot` із живим MIT для перегляду точних змін MO.',
          'Виконати обмежений відкат лише для `TEN-DEVELOPMENT`, довівши незмінність `TEN-PRODUCTION`.'
        ],
        steps: [
          'Зніміть базовий знімок (`pre-lab-diff`) та перевірте його в `moquery -c configSnapshot`.',
          'Внесіть тестову зміну контракту в `TEN-DEVELOPMENT` і окрему зміну опису в `TEN-PRODUCTION` для імітації паралельної роботи.',
          'Запустіть Snapshot Diff, зафіксуйте обидві зміни, а потім виконайте тенантний `configRollbackP` лише на `TEN-DEVELOPMENT` і перевірте збереження правки в `TEN-PRODUCTION`.'
        ]
      }
    },
    {
      title: 'Mechanika wycofania konfiguracji, Snapshot Diff oraz dlaczego Rollback nie cofa awarii fizycznych i zewnętrznych',
      designBrief:
        'Przeprowadzaj porównania migawek configRollbackP i atomowe wycofania w EuroForge DC-ALPHA w sposób bezpieczny, respektując granice dynamicznego stanu sprzętu, zerwanych sesji BGP/OSPF, zmian DVS w VMM oraz fizycznych usterek optyki i okablowania.',
      overview:
        'Mechanizm **Configuration Rollback (`configRollbackP`)** w APIC pozwala porównać bieżące drzewo MIT z zapisanym obiektem **`configSnapshot`** i atomowo przywrócić deklaratywne polityki (`fvTenant`, `vzBrCP`, `infra`). Traktowanie rollbacku APIC jako „przycisku natychmiastowego cofnięcia każdej awarii” jest jednak niebezpiecznym błędem. Rollback przywraca wyłącznie **obiekty konfiguracyjne MIT na APIC**; **nie potrafi** bezprzerwowo przywrócić zerwanych sesji `L3OUT-WAN-BGP`, odtworzyć usuniętych grup portów DVS w `VCENTER-ALPHA-01` bez chwilowego rozłączenia vNIC, cofnąć aktualizacji firmware ani naprawić przerwanej optyki — a szeroki rollback globalny może skasować równoległe zmiany innych zespołów.',
      keyConcepts: [
        {
          term: 'Obowiązkowy Snapshot Diff przed wycofaniem',
          detail: 'Przed wywołaniem `configRollbackP` inżynier uruchamia **Snapshot Comparison (`Compare`)** między żywym MIT a przedzmianowym `configSnapshot`. Diff wylicza każdy obiekt do **utworzenia**, **modyfikacji** lub **usunięcia**, ujawniając zmiany wprowadzone równolegle przez innych operatorów.'
        },
        {
          term: 'Granice wycofania w zakresie dzierżawcy vs globalnego',
          detail: '**Rollback dzierżawcy** ogranicza `configRollbackP` do jednego poddrzewa (`uni/tn-TEN-PRODUCTION`), nie ruszając `TEN-DEVELOPMENT` ani polityk dostępu. **Rollback globalny** obejmuje całe `uni` i może skasować równoległe poprawki AAA lub sąsiednich dzierżawców.'
        },
        {
          term: 'Przejściowe przeładowanie polityk i konwergencja control plane przy cofnięciu',
          detail: 'Gdy błędna zmiana usunęła `EPG-APP` lub `L3OUT-WAN-BGP`, rollback odtwarza MO — co zmusza przełączniki leaf do ponownego zaprogramowania VLAN-ów, wpisów TCAM `zoning-rule` oraz zestawienia sesji `AS 65100 <-> 65500` BGP z `WAN-RTR-01/02`. Oznacza to krótki czas konwergencji zamiast bezprzerwowej ciągłości.'
        },
        {
          term: 'Czego rollback APIC nie jest w stanie cofnąć',
          detail: 'Rollback nie naprawi uszkodzonego SFP ani światłowodu, nie cofnie aktualizacji firmware/EPLD na przełącznikach, nie przywróci utraconych powiązań vNIC w `VCENTER-ALPHA-01`, nie zmieni niezmiennych parametrów startowych (TEP/Infra VLAN) ani nie zsynchronizuje automatycznie `NDO-CLUSTER-01`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ pracy Snapshot Diff i zawężonego wycofania APIC',
          detail:
            'Kontrolowana bramka decyzji o wycofaniu:\n```\n  Fault / Regression Detected after Change\n       |\n       v\n  [1] Compare Live MIT vs configSnapshot (pre-chg-ticket)\n       |--- Diff shows ONLY target change? --> Proceed with Scoped Rollback\n       |--- Diff shows parallel team edits? -> STOP: Cherry-pick via REST/GUI\n       v\n  [2] Execute Scoped configRollbackP (Tenant / Policy Subtree)\n       v\n  [3] Re-verify Data Plane (BGP L3Out, VMM PortGroups, Hardware TCAM, Endpoints)\n```'
        },
        {
          title: 'Dlaczego wycofanie usuniętego L3Out lub domeny VMM nadal powoduje przerwę',
          detail:
            'Usunięcie `VMM-DOM-VMWARE` lub `BD-WEB-101` natychmiast wysyła polecenie usunięcia grup portów DVS do `VCENTER-ALPHA-01` i czyści wpisy `fvCEp` / `urib` na `Node 111..116`. Rollback odtwarza obiekty polityki, ale karty vNIC maszyn wirtualnych mogą pozostać odłączone od nowo utworzonych grup DVS do czasu ponownego podpięcia w vCenter, a sesje BGP z `WAN-RTR-01/02` muszą ponownie przejść negocjację.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zawsze najpierw wykonaj **Snapshot Diff**, sprawdź w `aaaModLR` czy inni inżynierowie albo `NDO-CLUSTER-01` nie wprowadzili zmian po migawce oraz zapisz świeżą migawkę „zepsutego stanu” przed cofnięciem. Ryzyko operacyjne: niezweryfikowany **Rollback Globalny** podczas incydentu często usuwa równoległe poprawki ratunkowe i nowe `fvAEPg` innych zespołów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: preferuj **chirurgiczne przywrócenie** (odtworzenie konkretnego `vzBrCP` lub `fvBD` z zapisanego JSON albo `configRollbackP` ograniczonego do dzierżawcy) zamiast wycofania globalnego. Po statusie `success` w `configJobCont` sprawdź `show bgp ipv4 unicast summary`, `show zoning-rule` i stan DVS w `VCENTER-ALPHA-01`.'
        }
      ],
      cliTitles: [
        'Inspekcja polityk wycofania, migawek i statusów wykonania zadań rollback (Simulated evidence)',
        'Weryfikacja dziennika audytu aaaModLR i odbudowy tablic sprzętowych leaf po wycofaniu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c configRollbackP` potwierdza ukończenie `adminSt: triggered` dla `uni/tn-TEN-PRODUCTION`, `configJobCont` zwraca `status: success`, `aaaModLR` loguje przywrócone MO z przypisaniem użytkownika, a `show bgp ipv4 unicast summary` potwierdza powrót sąsiadów `WAN-RTR-01/02` do stanu `Established`.',
      comparisonTable: {
        title: 'Chirurgiczne cofnięcie MO vs rollback dzierżawcy vs rollback globalny',
        headers: ['Metoda odzyskiwania', 'Promień rażenia', 'Wpływ na równoległe zmiany', 'Zalecane zastosowanie w EuroForge'],
        rows: [
          ['Chirurgiczny JSON/GUI Revert', 'Pojedynczy MO / poddrzewo (`CON-WEB-TO-APP`)', 'Zachowuje wszystkie równoległe prace', 'Drobny błąd kontraktu, filtra lub przypięcia portu EPG'],
          ['`configRollbackP` dla dzierżawcy', 'Jeden dzierżawca (`TEN-PRODUCTION`)', 'Nie narusza innych dzierżawców ani polityk dostępu', 'Złożona regresja wielu BD/EPG w jednym dzierżawcy'],
          ['Globalny `configRollbackP`', 'Całe drzewo konfiguracji `uni`', 'Nadpisuje WSZYSTKIE zmiany po migawce w całej fabryce', 'Ostateczność przy korupcji całej fabryki (tylko po Snapshot Diff)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wycofaniu przypadkowego usunięcia VMM-DOM-VMWARE APIC raportuje domenę jako aktywną, lecz VM w EPG-APP pozostają odcięte od sieci',
          causes: [
            'Rollback odtworzył MO `vmmDomP` na APIC i utworzył nową grupę portów DVS, lecz vCenter utracił pierwotny identyfikator `moref` podczas usunięcia.',
            'Karty vNIC w `VCENTER-ALPHA-01` wskazują na osieroconą/usuniętą grupę portów (`Invalid Backing`).'
          ],
          resolution: [
            'Sprawdź widok sieci w `VCENTER-ALPHA-01` i obecność nowej grupy portów `EPG-APP`.',
            'Ponownie podepnij karty vNIC dotkniętych VM do nowo utworzonej grupy portów `AP-ERP-3TIER|EPG-APP` (ręcznie lub przez PowerCLI) i potwierdź naukę `fvCEp` na `Node 111/112`.'
          ]
        },
        {
          symptom: 'Globalny rollback zawiesza się lub kończy błędem walidacji zależności w trakcie wykonania',
          causes: [
            'Fizyczny leaf (`Node 114`) jest chwilowo niedostępny lub zewnętrzny L3Out/graf usług odwołuje się do zmienionej polityki dostępu spoza celu wycofania.',
            'Lub konflikt niemodyfikowalnego obiektu systemowego zablokował transakcję `atomic`.'
          ],
          resolution: [
            'Sprawdź `moquery -c configJobCont` i `moquery -c faultInst`, aby ustalić dokładny DN i komunikat walidacji.',
            'Zawęź zakres wycofania do wybranego dzierżawcy albo ręcznie usuń konfliktujące odwołanie przed ponowieniem operacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynier zawsze musi przejrzeć Snapshot Diff przed uruchomieniem `configRollbackP` w fabryce obsługiwanej przez wielu administratorów?',
          a: 'B1-B2: Snapshot Diff pokazuje dokładnie wszystko, co zmieniło się od wykonania migawki, chroniąc przed przypadkowym skasowaniem poprawnej pracy innych osób. Szczegóły Senior: W aktywnej fabryce między wykonaniem migawki a decyzją o wycofaniu inni operatorzy lub `NDO-CLUSTER-01` mogą wdrożyć nowe EPG lub kontrakty OOB. Globalny `configRollbackP` bez diffu cofa całe drzewo `uni` w czasie, po cichu kasując ich zmiany. Przejrzenie diffu pozwala zawęzić rollback do jednego dzierżawcy lub cofnąć tylko wadliwe MO. Pytanie uzupełniające: Czy warto wykonać migawkę *przed* samym rollbackiem? Tak — zapisanie bieżącego stanu zachowuje ślad audytowy i drogę powrotu, gdyby rollback pogorszył sytuację.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli inżynier usunął `L3OUT-WAN-BGP` i po 30 sekundach uruchomił rollback APIC, dlaczego przywrócenie ruchu nie jest bezprzerwowe?',
          a: 'B1-B2: Usunięcie L3Out zrywa sprzętowe sesje BGP i tablice trasowania, więc rollback musi odbudować sąsiedztwa od zera. Szczegóły Senior: Rollback przywraca MO `l3extOut` w MIT, co wymusza na `policyelem` w `ALPHA-BL-105/106` (`Node 115/116`) ponowne zaprogramowanie SVI/podinterfejsów oraz nawiązanie TCP/179 eBGP (`AS 65100 <-> 65500`) z `WAN-RTR-01/02`. Timery BGP, ARP oraz dystrybucja COOP/MP-BGP powodują mierzalny czas ponownej zbieżności. Pytanie uzupełniające: Co się stanie, jeśli `WAN-RTR-01` ma włączone tłumienie wahań BGP? Szybkie usunięcie i wycofanie może wyzwolić zdalne timery wyciszenia sąsiada.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wymień cztery rzeczywiste scenariusze operacyjne, w których `configRollbackP` nie przywróci działania usługi.',
          a: 'B1-B2: Rollback naprawia wyłącznie bazę konfiguracji APIC — nie naprawi fizycznych kabli, usterek sprzętowych, degradacji firmware ani usunięć w systemach zewnętrznych. Szczegóły Senior: Konkretnie: (1) Usterki fizyczne/optyczne (zanik mocy SFP, uszkodzone włókno, `err-disabled` na porcie partnera), (2) Wgrane aktualizacje firmware/EPLD na bootflash przełączników, (3) Utrata stanu zewnętrznego (odpięte vNIC w `VCENTER-ALPHA-01` po skasowaniu DVS lub nadpisanie przez `NDO-CLUSTER-01`), oraz (4) Niezmienne parametry startowe (pula TEP, Infra VLAN, Fabric Name). Pytanie uzupełniające: Jak cofnąć nieudaną aktualizację firmware? Przez polityki Firmware Downgrade na APIC/przełącznikach — nigdy przez migawki konfiguracji.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas poważnej awarii w `TEN-PRODUCTION` młodszy inżynier proponuje wykonanie globalnego `configRollbackP` do wczorajszej nocnej kopii zapasowej. Oceń promień rażenia i zaproponuj bezpieczniejszą alternatywę.',
          a: 'B1-B2: Cofnięcie całej fabryki do wczorajszej kopii grozi skasowaniem 24 godzin poprawnych zmian we wszystkich dzierżawcach, schematach NDO i politykach zarządzania. Szczegóły Senior: Wczorajsza migawka globalna cofnęłaby wdrożenia w `TEN-DEVELOPMENT`, nowe wpisy `mgmtRsOoBStNode`, odnowione certyfikaty `pkiKeyRing` oraz szablony `NDO-CLUSTER-01`, wywołując kolejne awarie. Zamiast tego: (1) Przeszukaj `aaaModLR` z ostatnich 2 godzin, aby namierzyć konkretną zmianę (`user`, `dn`, `txId`), (2) Wykonaj Snapshot Diff z ostatnią migawką przedzmianową, i (3) Zastosuj chirurgiczne cofnięcie JSON albo rollback ograniczony do `TEN-PRODUCTION` w uzgodnieniu z NDO. Pytanie uzupełniające: Co jeśli `aaaModLR` pokazuje, że zmianę wysłał `NDO-CLUSTER-01`? Napraw problem bezpośrednio z poziomu NDO, aby utrzymać spójność.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonanie Snapshot Diff i wycofania w zakresie jednego dzierżawcy bez wpływu na sąsiadów',
        objectives: [
          'Porównać przedzmianowy `configSnapshot` z bieżącym MIT w celu inspekcji dokładnych delt MO.',
          'Wykonać zawężony rollback wyłącznie dla `TEN-DEVELOPMENT`, potwierdzając nienaruszalność `TEN-PRODUCTION`.'
        ],
        steps: [
          'Wykonaj bazową migawkę (`pre-lab-diff`) i sprawdź ją w `moquery -c configSnapshot`.',
          'Wprowadź testową zmianę kontraktu w `TEN-DEVELOPMENT` oraz osobną edycję opisu w `TEN-PRODUCTION`, symulując równoległą pracę.',
          'Uruchom Snapshot Diff, zaobserwuj obie zmiany, a następnie wykonaj `configRollbackP` wyłącznie na `TEN-DEVELOPMENT` i potwierdź zachowanie edycji w `TEN-PRODUCTION`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-apic-faults-events-audit-health
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-faults-events-audit-health',
    {
      title: 'Життєвий цикл Faults (raised/soaking/retaining), події (Events), журнали аудиту (aaaModLR) та зважування Health Score',
      designBrief:
        'Діагностуйте аномалії в EuroForge DC-ALPHA за допомогою скінченного автомата помилок ACI (faultInst), незмінних журналів подій і аудиту (aaaModLR) та ієрархічного поширення індексів здоровʼя (healthInst).',
      overview:
        'Cisco ACI замінює сирий пошук у текстових syslog обʼєктно-привʼязаною телеметрією безпосередньо всередині MIT. **Помилки (`faultInst`)** — це стани з власним життєвим циклом, привʼязані до конкретного зламаного MO (`eth`, `fvAEPg`, `l3extOut`), які проходять через таймери **`soaking`**, **`raised`**, **`clearing`** та **`retaining`** для фільтрації короткочасного шуму. **Події (`eventRecord`)** та **журнали аудиту (`aaaModLR`)** ведуть незмінну історію переходів стану і кожної мутації GUI/REST/CLI (`user`, `txId`, `changeSet`). Нарешті, **`healthInst`** агрегує зважені штрафи від помилок угору до тенантів і Pod.',
      keyConcepts: [
        {
          term: 'Стани життєвого циклу Fault (soaking -> raised -> clearing -> retaining)',
          detail: 'При виникненні умови помилка спершу перебуває у **`soaking`** (очікування таймера згладжування), перш ніж перейти в **`raised`** (`ack=no`, знижує health score). Після усунення причини вона переходить у **`clearing`** і далі в **`retaining`** (видима з `severity=cleared` протягом вікна збереження до автовидалення).'
        },
        {
          term: 'Fault Delegate проти прямих Faults та вагове оцінювання серйозності',
          detail: 'Кожен `faultInst` має `code` (наприклад, `F0467` помилка шляху/VLAN, `F1543` падіння BGP), `severity` (`critical`, `major`, `minor`, `warning`, `cleared`), `lc` та `cause`. Помилки штрафують **`healthInst`** (`cur` `0–100`) власного MO й поширюються вгору через **`faultDelegate`** до `fvAp`, `fvTenant`, `fabricPod`.'
        },
        {
          term: 'Незмінний журнал аудиту (aaaModLR) проти журналу подій (eventRecord)',
          detail: '`aaaModLR` фіксує **хто змінив конфігурацію** (`user`, `trig` REST/GUI/CLI, `affected` DN, `changeSet` старе/нове значення, `txId`, `created`). `eventRecord` протоколює **операційні події** (up/down порту, міграція ендпоінта, зміна стану BGP), які не завжди є помилками або правками.'
        },
        {
          term: 'Агрегація Health Score та чому 100 != доказ проходження трафіку',
          detail: 'Оцінка `healthInst` `100` на `TEN-PRODUCTION` означає лише відсутність непідтверджених зважених помилок на відстежуваних MO — вона **не** доводить, що контракти створені правильно або зовнішній фаєрвол пропускає потік. Одиничний `minor` fault на резервному аплинку трохи знижує бал (`95`) без зупинки сервісу.'
        }
      ],
      architectureDetails: [
        {
          title: 'Скінченний автомат життєвого циклу Fault та поширення Health Score вгору',
          detail:
            'Життєвий цикл помилок та агрегація здоровʼя:\n```\n  Condition Occurs --> [SOAKING] --(persists)--> [RAISED] (Impacts healthInst)\n                          |                         |\n                     (clears fast)             (resolved)\n                          v                         v\n                    [No Raise]                 [CLEARING] --> [RETAINING] --> [Purged]\n\n  Child MO (eth1/10 down) -> faultInst -> healthInst(cur=60)\n         \\---> Aggregates upward ---> EPG-DB -> AP-ERP-3TIER -> TEN-PRODUCTION\n```'
        },
        {
          title: 'Підтвердження помилок (`ack=yes`) та гігієна пригнічення',
          detail:
            'Підтвердження `faultInst` (`ack: yes`) позначає інцидент як опрацьований черговим і прибирає його з панелі непідтверджених тривог — але **ack ніколи не усуває першопричину**. Досвідчені інженери поєднують `faultSummary` з аналізом `aaaModLR`, а не масово приховують помилки.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: налаштуйте експорт `Syslog` / `SNMP` / `Call-Home` через `mgmt:oob` (`vzOOBBrCP`), щоб `faultRecord` і `aaaModLR` надходили назовні до циклічного перезапису локальних буферів. Операційний ризик: агресивне обнулення таймера `soaking` або надмірне роздування вікна `retaining` перевантажує процеси `observer`/`eventmgr` APIC та створює шквал помилкових тривог.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: якщо зміна викликала нові помилки `raised` (`F0467` помилка розгортання VLAN/домену або `F1543` падіння L3Out), звірте `aaaModLR` за часом `created` та `txId`, знайдіть конкретне редагування MO, відкотіть його й підтвердьте перехід `faultInst` у `retaining`/`cleared` та повернення `healthInst` до `100`.'
        }
      ],
      cliTitles: [
        'Запит активних помилок faultInst та перегляд журналу помилок через moquery (Simulated evidence)',
        'Кореляція останніх змін конфігурації (aaaModLR) та оцінок здоровʼя тенанта (healthInst) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c faultInst` повертає активні помилки з `dn`, `code`, `lc` (`raised` чи `retaining`) і `descr`; `aaaModLR` показує `user`, `affected` DN та `changeSet` останніх комітів; `healthInst` відображає `cur` і `prev` для `TEN-PRODUCTION` (`cur: 100` за відсутності активних помилок).',
      comparisonTable: {
        title: 'Класи записів телеметрії ACI: faultInst проти faultRecord, eventRecord і aaaModLR',
        headers: ['Клас MO', 'Природа запису', 'Життєвий цикл / Змінність', 'Головне питання траблшутингу, на яке відповідає'],
        rows: [
          ['`faultInst`', 'Поточний активний/утримуваний стан помилки', 'Змінний автомат (`soaking` -> `raised` -> `retaining` -> видалення)', 'Що саме зараз зламано на цьому конкретному MO?'],
          ['`faultRecord`', 'Історичний журнал переходів помилок', 'Незмінний кільцевий буфер (`created`)', 'Чи виникала й зникала ця помилка 2 години тому?'],
          ['`eventRecord`', 'Журнал операційних подій зміни стану', 'Незмінний кільцевий буфер (непомилкові події)', 'Коли відбувся флеп лінку `eth1/10` чи міграція ендпоінта?'],
          ['`aaaModLR`', 'Журнал аудиту адміністративних змін', 'Незмінний аудит-лог (`user`, `txId`, `changeSet`)', 'Хто, коли й як змінив `CON-WEB-TO-APP` або `BD-WEB-101`?']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Оцінка здоровʼя TEN-PRODUCTION падає зі 100 до 75 одразу після привʼязки EPG-DB до Node 111/112 Eth1/10, а трафік не йде',
          causes: [
            'APIC підняв `F0467` (`configuration-failed: invalid-vlan` або `missing-domain`) на статичній привʼязці `EPG-DB`, бо `vlan-103` відсутній у `VP-PHYS-STATIC` або `PHYS-DOM-PROD` не привʼязано до `EPG-DB`.',
            'Помилка перейшла в `raised` одразу при деплої й оштрафувала `healthInst` на `EPG-DB` та `TEN-PRODUCTION`.'
          ],
          resolution: [
            'Виконайте `moquery -c faultInst -f \'fault.Inst.dn*"EPG-DB"\'`, щоб прочитати точний `descr` і відсутню залежність.',
            'Привʼяжіть `PHYS-DOM-PROD` до `EPG-DB` (і перевірте `vlan-103` у `VP-PHYS-STATIC`), після чого переконайтеся, що `faultInst` очистився, а `healthInst` повернувся до `100`.'
          ]
        },
        {
          symptom: 'Користувачі фіксують збій о 03:15 UTC, але о 08:00 UTC команда `show faults` показує нуль активних помилок',
          causes: [
            'Помилка усунулася раніше й минула таймер `retaining`, після чого живий MO `faultInst` було автоматично видалено.',
            'Розслідування потребує звернення до незмінних історичних журналів (`faultRecord`, `eventRecord`, `aaaModLR`) або зовнішнього Syslog.'
          ],
          resolution: [
            'Запитайте `moquery -c aaaModLR -x order-by="aaaModLR.created|desc"` та `moquery -c faultRecord` навколо `03:15 UTC`.',
            'Налаштуйте безперервне потокове передавання `aaaModLR` і `eventRecord` у центральний SIEM EuroForge через `mgmt:oob`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть чотири стани життєвого циклу `faultInst` у Cisco ACI (`soaking`, `raised`, `clearing`, `retaining`).',
          a: 'B1-B2: Помилки чекають у `soaking`, щоб відфільтрувати миттєві збої, переходять у `raised` при тривалій проблемі, у `clearing` після виправлення і лишаються в `retaining` перед видаленням. Деталі Senior: При появі умови APIC запускає таймер згладжування (`soaking`). Якщо збій триває, `lc` стає `raised`, штрафуючи `healthInst`. Після усунення `lc` переходить у `clearing`, а далі в `retaining` (`severity=cleared`) на період утримання, щоб оператори бачили недавно закриті проблеми перед збиранням сміття. Уточнення: Де видно помилку після завершення `retaining`? В історичному журналі `faultRecord` (до перезапису буфера) або у зовнішньому Syslog.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як `aaaModLR`, `eventRecord` і `faultInst` доповнюють одне одного під час розслідування інциденту?',
          a: 'B1-B2: `aaaModLR` показує, хто змінював конфігурацію, `eventRecord` — мережеві події, а `faultInst` — активні зламані стани. Деталі Senior: Якщо `EPG-WEB` втратив звʼязок о `14:05`, `faultInst` вказує на активний `F0467` чи падіння лінку; `eventRecord` протоколює операційні події на кшталт втрати носія на `eth1/5` або переміщення MAC; `aaaModLR` показує, чи редагував адміністратор або REST-скрипт `CON-WEB-TO-APP` (`user`, `trig`, `changeSet`, `txId`) о `14:04`. Уточнення: Чи може оператор видалити записи `aaaModLR` через REST API? Ні — записи аудиту `aaaModLR` є незмінними обʼєктами лише для читання.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому оцінка `healthInst` `100` для `TEN-PRODUCTION` НЕ гарантує наскрізну доступність застосунку?',
          a: 'B1-B2: Індекс здоровʼя `100` лише означає відсутність зафіксованих APIC помилок на обʼєктах, але не перевіряє відсутні контракти, зовнішні фаєрволи чи сервери. Деталі Senior: Якщо інженер забув привʼязати `CON-WEB-TO-APP` між `EPG-WEB` та `EPG-APP` або вказав неправильну маску в `BD-WEB-101`, APIC не бачить синтаксичної чи апаратної помилки, тож `healthInst` лишається `100`, поки leaf TCAM відкидає кожен пакет (`implicit deny`). Зовнішні дропи на `FW-ALPHA-HA` також невидимі для `healthInst`. Уточнення: Чим перевірити реальне проходження трафіку при `healthInst=100`? Командою `show zoning-rule` на leaf, лічильниками контрактів, `fvCEp`, Atomic Counters та ELAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Аудитор запитує, як EuroForge доводить відсутність несанкціонованих змін у `TEN-PRODUCTION` за 30-денний період, якщо локальні кільцеві буфери APIC перезаписують старі записи `aaaModLR`.',
          a: 'B1-B2: Оскільки локальні буфери APIC мають обмежений розмір, відповідність вимогам аудиту забезпечується потоковою передачею `aaaModLR` та `eventRecord` у реальному часі на зовнішній SIEM/Syslog. Деталі Senior: APIC утримує `aaaModLR`, `eventRecord` і `faultRecord` в обмежених кільцевих буферах; висока активність (наприклад, динамічні VMM/Kubernetes або часті CI/CD коміти) може витіснити старі записи за кілька днів. Тому EuroForge налаштовує політики моніторингу APIC (`syslogGroup`) через `mgmt:oob` (`10.250.0.0/24`) для безперервного надсилання `audit`, `events` і `faults` у незмінний SIEM, поєднуючи їх із командуванням TACACS+ на ISE. Уточнення: Який порт у `vzOOBBrCP` потрібен для Syslog? Зазвичай `UDP/514` або `TCP/6514` (TLS syslog).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кореляція життєвого циклу faultInst, журналу аудиту aaaModLR та оцінок healthInst',
        objectives: [
          'Простежити перехід `faultInst` із `raised` у `retaining` після усунення відсутньої привʼязки Domain.',
          'Знайти точні поля `user`, `txId` та `changeSet` всередині `aaaModLR`.'
        ],
        steps: [
          'Запитайте `moquery -c healthInst -f \'health.Inst.dn*"TEN-PRODUCTION"\'` для фіксації базового `cur=100`.',
          'Перегляньте `moquery -c faultInst -f \'fault.Inst.severity!="cleared"\'` і визначте активні `code` та `lc`.',
          'Виконайте `moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=10`, зіставивши зміни з часовими мітками і `faultRecord`.'
        ]
      }
    },
    {
      title: 'Cykl życia błędów (raised/soaking/retaining), zdarzenia (Events), logi audytu (aaaModLR) i wagi Health Score',
      designBrief:
        'Diagnozuj anomalie w EuroForge DC-ALPHA przy użyciu automatu stanów błędów ACI (faultInst), niezmiennych logów zdarzeń i audytu (aaaModLR) oraz hierarchicznej propagacji wskaźników kondycji (healthInst).',
      overview:
        'Cisco ACI zastępuje surowe przeszukiwanie tekstowego sysloga modelem telemetrii osadzonej bezpośrednio w drzewie MIT. **Błędy (`faultInst`)** to stanowe obiekty powiązane z dokładnie tym MO, który zawiódł (`eth`, `fvAEPg`, `l3extOut`), przechodzące przez timery **`soaking`**, **`raised`**, **`clearing`** oraz **`retaining`** w celu tłumienia chwilowych zakłóceń. **Zdarzenia (`eventRecord`)** i **logi audytu (`aaaModLR`)** tworzą niezmienną historię przejść stanów oraz każdej mutacji GUI/REST/CLI (`user`, `txId`, `changeSet`). Natomiast **`healthInst`** agreguje ważone kary w górę hierarchii do dzierżawców i Podów.',
      keyConcepts: [
        {
          term: 'Stany cyklu życia Fault (soaking -> raised -> clearing -> retaining)',
          detail: 'Gdy wystąpi warunek błędu, obiekt trafia najpierw w **`soaking`** (odczekanie timera wygładzania), zanim przejdzie w **`raised`** (`ack=no`, obniża health score). Po naprawie przechodzi przez **`clearing`** do **`retaining`** (widoczny z `severity=cleared` przez okno retencji przed usunięciem).'
        },
        {
          term: 'Fault Delegate vs błędy bezpośrednie oraz wagi ważności',
          detail: 'Każdy `faultInst` niesie `code` (np. `F0467` błąd ścieżki/VLAN, `F1543` zerwanie BGP), `severity` (`critical`, `major`, `minor`, `warning`, `cleared`), `lc` i `cause`. Błędy obniżają **`healthInst`** (`cur` `0–100`) właściciela i propagują w górę przez **`faultDelegate`** do `fvAp`, `fvTenant` i `fabricPod`.'
        },
        {
          term: 'Niezmienny dziennik audytu (aaaModLR) vs dziennik zdarzeń (eventRecord)',
          detail: '`aaaModLR` zapisuje **kto zmienił konfigurację** (`user`, `trig` REST/GUI/CLI, `affected` DN, `changeSet` stara/nowa wartość, `txId`, `created`). `eventRecord` rejestruje **zdarzenia operacyjne** (podniesienie/opadnięcie portu, migracja endpointu, zmiana stanu BGP), które nie zawsze są błędami ani edycjami.'
        },
        {
          term: 'Agregacja Health Score i dlaczego 100 != dowód przepływu pakietów',
          detail: 'Wynik `healthInst` równy `100` dla `TEN-PRODUCTION` oznacza jedynie brak niepotwierdzonych ważonych błędów na śledzonych MO — **nie** dowodzi istnienia kontraktów ani przepuszczania ruchu przez zaporę zewnętrzną. Pojedynczy błąd `minor` na zapasowym łączu lekko obniża wynik (`95`) bez przerwy w ruchu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Automat stanów cyklu życia Fault i propagacja Health Score w górę',
          detail:
            'Cykl życia błędów i agregacja kondycji:\n```\n  Condition Occurs --> [SOAKING] --(persists)--> [RAISED] (Impacts healthInst)\n                          |                         |\n                     (clears fast)             (resolved)\n                          v                         v\n                    [No Raise]                 [CLEARING] --> [RETAINING] --> [Purged]\n\n  Child MO (eth1/10 down) -> faultInst -> healthInst(cur=60)\n         \\---> Aggregates upward ---> EPG-DB -> AP-ERP-3TIER -> TEN-PRODUCTION\n```'
        },
        {
          title: 'Potwierdzanie błędów (`ack=yes`) i higiena zarządzania alarmami',
          detail:
            'Potwierdzenie `faultInst` (`ack: yes`) oznacza incydent jako przejrzany przez operatora i ukrywa go na liście niepotwierdzonych — lecz **ack nigdy nie usuwa przyczyny źródłowej**. Doświadczeni inżynierowie korelują `faultSummary` z `aaaModLR`, zamiast masowo wyciszać alarmy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: skonfiguruj eksport `Syslog` / `SNMP` / `Call-Home` przez `mgmt:oob` (`vzOOBBrCP`), aby rekordy `faultRecord` i `aaaModLR` opuszczały klaster przed nadpisaniem lokalnych buforów pierścieniowych. Ryzyko operacyjne: agresywne skracanie `soaking` do zera lub wydłużanie `retaining` na dużych fabrykach przeciąża procesy `observer`/`eventmgr` APIC i wywołuje zalew fałszywych alarmów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: jeśli zmiana wyzwoli nowe błędy `raised` (`F0467` błąd wdrożenia VLAN/domeny lub `F1543` zerwanie L3Out), skoreluj `aaaModLR` po znaczniku `created` i `txId`, aby namierzyć dokładną edycję MO, cofnij ją i potwierdź przejście `faultInst` do `retaining`/`cleared` oraz powrót `healthInst` do `100`.'
        }
      ],
      cliTitles: [
        'Odpytanie aktywnych błędów faultInst i przegląd rejestru błędów przez moquery (Simulated evidence)',
        'Korelacja ostatnich zmian konfiguracji (aaaModLR) oraz ocen kondycji dzierżawcy (healthInst) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c faultInst` zwraca aktywne błędy z `dn`, `code`, `lc` (`raised` vs `retaining`) i `descr`; `aaaModLR` ujawnia dokładnego `user`, `affected` DN oraz `changeSet` ostatnich zapisów; `healthInst` prezentuje wartości `cur` i `prev` dla `TEN-PRODUCTION` (`cur: 100` przy braku aktywnych błędów).',
      comparisonTable: {
        title: 'Klasy rekordów telemetrii ACI: faultInst vs faultRecord vs eventRecord vs aaaModLR',
        headers: ['Klasa MO', 'Charakter wpisu', 'Cykl życia / Zmienność', 'Główne pytanie diagnostyczne, na które odpowiada'],
        rows: [
          ['`faultInst`', 'Bieżący aktywny/zatrzymany stan błędu', 'Zmienny automat (`soaking` -> `raised` -> `retaining` -> usunięcie)', 'Co dokładnie jest teraz uszkodzone na tym konkretnym MO?'],
          ['`faultRecord`', 'Historyczny dziennik zmian stanu błędów', 'Niezmienny bufor pierścieniowy (`created`)', 'Czy ten błąd pojawił się i zniknął 2 godziny temu?'],
          ['`eventRecord`', 'Dziennik zdarzeń operacyjnych zmiany stanu', 'Niezmienny bufor pierścieniowy (zdarzenia niebędące błędami)', 'Kiedy nastąpiło wahnięcie portu `eth1/10` lub przeniesienie endpointu?'],
          ['`aaaModLR`', 'Dziennik audytu zmian administracyjnych', 'Niezmienny log audytowy (`user`, `txId`, `changeSet`)', 'Kto, kiedy i jak zmienił `CON-WEB-TO-APP` lub `BD-WEB-101`?']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ocena kondycji TEN-PRODUCTION spada ze 100 do 75 natychmiast po przypięciu EPG-DB do Node 111/112 Eth1/10, a ruch nie przechodzi',
          causes: [
            'APIC podniósł błąd `F0467` (`configuration-failed: invalid-vlan` lub `missing-domain`) na statycznym przypięciu `EPG-DB`, ponieważ `vlan-103` brakuje w `VP-PHYS-STATIC` albo `PHYS-DOM-PROD` nie jest powiązana z `EPG-DB`.',
            'Błąd przeszedł w stan `raised` w chwili wdrożenia polityki i obniżył `healthInst` dla `EPG-DB` oraz `TEN-PRODUCTION`.'
          ],
          resolution: [
            'Uruchom `moquery -c faultInst -f \'fault.Inst.dn*"EPG-DB"\'`, aby odczytać dokładny `descr` i brakującą zależność.',
            'Powiąż `PHYS-DOM-PROD` z `EPG-DB` (oraz sprawdź `vlan-103` w `VP-PHYS-STATIC`), a następnie potwierdź wyczyszczenie `faultInst` i powrót `healthInst` do `100`.'
          ]
        },
        {
          symptom: 'Zespół zgłasza awarię o 03:15 UTC, lecz o 08:00 UTC polecenie `show faults` wykazuje zero aktywnych błędów',
          causes: [
            'Błąd ustąpił wcześniej i upłynął jego timer `retaining`, przez co żywy obiekt `faultInst` został automatycznie usunięty.',
            'Analiza wymaga sięgnięcia do niezmiennych logów historycznych (`faultRecord`, `eventRecord`, `aaaModLR`) lub zewnętrznego Sysloga.'
          ],
          resolution: [
            'Odpytaj `moquery -c aaaModLR -x order-by="aaaModLR.created|desc"` oraz `moquery -c faultRecord` z okolic `03:15 UTC`.',
            'Skonfiguruj ciągłe strumieniowanie `aaaModLR` i `eventRecord` do centralnego SIEM EuroForge przez `mgmt:oob`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij cztery stany cyklu życia `faultInst` w Cisco ACI (`soaking`, `raised`, `clearing`, `retaining`).',
          a: 'B1-B2: Błędy czekają w `soaking`, aby odsiać chwilowe zakłócenia, przechodzą w `raised` gdy usterka trwa, w `clearing` po naprawie i zostają w `retaining` przed usunięciem. Szczegóły Senior: Po pojawieniu się warunku APIC uruchamia timer wygładzania (`soaking`). Jeśli problem się utrzymuje, `lc` staje się `raised`, obniżając `healthInst`. Po usunięciu przyczyny `lc` przechodzi w `clearing`, a potem `retaining` (`severity=cleared`) przez okres retencji, aby operatorzy widzieli niedawno wygasłe błędy przed ich usunięciem. Pytanie uzupełniające: Gdzie błąd pozostaje widoczny po wygaśnięciu `retaining`? W historycznym logu `faultRecord` (do nadpisania bufora) lub w zewnętrznych archiwach Syslog.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób `aaaModLR`, `eventRecord` i `faultInst` uzupełniają się podczas analizy przyczyny źródłowej?',
          a: 'B1-B2: `aaaModLR` pokazuje, kto zmienił konfigurację, `eventRecord` — zdarzenia sieciowe, a `faultInst` — bieżące stany uszkodzeń. Szczegóły Senior: Jeśli `EPG-WEB` traci łączność o `14:05`, `faultInst` wskazuje aktywny błąd `F0467` lub opadnięty port; `eventRecord` rejestruje zdarzenia operacyjne takie jak zanik nośnika na `eth1/5` albo ruch MAC; `aaaModLR` ujawnia, czy operator lub skrypt REST zmodyfikował `CON-WEB-TO-APP` (`user`, `trig`, `changeSet`, `txId`) o `14:04`. Pytanie uzupełniające: Czy operator może skasować wpisy `aaaModLR` przez REST API? Nie — logi audytu `aaaModLR` są niezmiennymi obiektami tylko do odczytu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego wynik `healthInst` równy `100` dla `TEN-PRODUCTION` NIE gwarantuje osiągalności aplikacji end-to-end?',
          a: 'B1-B2: Wynik kondycji `100` dowodzi jedynie braku zgłoszonych błędów APIC na skonfigurowanych obiektach — nie weryfikuje brakujących kontraktów, zewnętrznych zapór ani usług na serwerze. Szczegóły Senior: Jeśli inżynier zapomni podpiąć `CON-WEB-TO-APP` między `EPG-WEB` a `EPG-APP` albo wpisze złą maskę w `BD-WEB-101`, APIC nie wykrywa błędu składniowego ani sprzętowego, więc `healthInst` pozostaje na `100`, podczas gdy TCAM na leaf zrzuca każdy pakiet (`implicit deny`). Zewnętrzne zrzuty na `FW-ALPHA-HA` są równie niewidoczne dla `healthInst`. Pytanie uzupełniające: Jakie narzędzia sprawdzają faktyczne przekazywanie ruchu przy `healthInst=100`? Polecenie `show zoning-rule` na leaf, liczniki kontraktów, `fvCEp`, Atomic Counters i ELAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Audytor pyta, w jaki sposób EuroForge udowodni brak nieautoryzowanych zmian w `TEN-PRODUCTION` w okresie 30 dni, skoro lokalne bufory pierścieniowe APIC nadpisują starsze wpisy `aaaModLR`.',
          a: 'B1-B2: Ponieważ lokalne bufory APIC mają ograniczoną pojemność, zgodność audytową zapewnia strumieniowanie `aaaModLR` i `eventRecord` w czasie rzeczywistym na zewnętrzny SIEM/Syslog. Szczegóły Senior: APIC przechowuje `aaaModLR`, `eventRecord` i `faultRecord` w buforach o stałym rozmiarze; duży ruch (np. VMM/Kubernetes lub częste wdrożenia CI/CD) potrafi nadpisać starsze rekordy w ciągu kilku dni. Dlatego EuroForge konfiguruje polityki monitoringu APIC (`syslogGroup`) przez `mgmt:oob` (`10.250.0.0/24`), aby w czasie rzeczywistym wysyłać `audit`, `events` i `faults` do niezmiennego SIEM, łącząc je z logami poleceń TACACS+ z ISE. Pytanie uzupełniające: Jaki port w `vzOOBBrCP` trzeba otworzyć dla Sysloga? Zazwyczaj `UDP/514` lub `TCP/6514` (TLS syslog).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Korelacja cyklu życia faultInst, dziennika audytu aaaModLR oraz ocen healthInst',
        objectives: [
          'Zaobserwować przejście `faultInst` ze stanu `raised` do `retaining` po naprawieniu brakującego powiązania Domain.',
          'Odszukać dokładne pola `user`, `txId` i `changeSet` w `aaaModLR`.'
        ],
        steps: [
          'Odpytaj `moquery -c healthInst -f \'health.Inst.dn*"TEN-PRODUCTION"\'`, aby zapisać bazową wartość `cur=100`.',
          'Sprawdź `moquery -c faultInst -f \'fault.Inst.severity!="cleared"\'` i zanotuj aktywne `code` oraz `lc`.',
          'Wykonaj `moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=10`, korelując zmiany ze znacznikami czasu i `faultRecord`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-apic-mit-mo-dn-rn-tree
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-mit-mo-dn-rn-tree',
    {
      title: 'Дерево інформації управління ACI (MIT): керовані обʼєкти, dn, rn, звʼязок батько-дитина та успадкування класів',
      designBrief:
        'Опануйте структурну граматику ACI Management Information Tree (MIT) у EuroForge DC-ALPHA: повні шляхи Distinguished Names (dn), відносні імена Relative Names (rn), правила каскадного видалення та успадкування package:Class.',
      overview:
        'Кожен фізичний порт, тенант, EPG, помилка і таблиця маршрутизації в Cisco ACI представлені як **керований обʼєкт (Managed Object, MO)** всередині єдиного ієрархічного дерева **Management Information Tree (MIT)** із коренем **`topRoot` (`/` або `uni` для простору політик)**. На відміну від плоских CLI-конфігів, кожен MO має однозначний **Distinguished Name (`dn`)**, складений із послідовності батьківських **Relative Names (`rn`)**. Розуміння **вкладеності (containment)**, **каскадного видалення**, **обʼєктів звʼязку (`Rs*` / `Rt*`)** та **успадкування класів** є фундаментом для безпомилкових REST-запитів та фільтрів `moquery`.',
      keyConcepts: [
        {
          term: 'Distinguished Name (dn) проти Relative Name (rn)',
          detail: 'Кожен MO має локальне **`rn`**, що поєднує префікс і ключ іменування (`tn-TEN-PRODUCTION`, `ap-AP-ERP-3TIER`, `epg-EPG-WEB`). Конкатенація всіх `rn` через `/` формує глобально унікальний **`dn`**: `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`.'
        },
        {
          term: 'Ієрархія батько-дитина та ризик каскадного видалення',
          detail: 'У MIT дочірні обʼєкти живуть виключно всередині батьківського контейнера (`fvSubnet` у `fvBD`; `fvAEPg` у `fvAp`). Видалення батьківського MO (`fvTenant` `uni/tn-TEN-PRODUCTION`) **атомарно каскадом видаляє** всі VRF, BD, Application Profile, EPG та L3Out під ним.'
        },
        {
          term: 'Обʼєкти звʼязку (fvRs* прямі проти fvRt* зворотних)',
          detail: 'Оскільки дерево не дозволяє одному обʼєкту мати двох батьків, ACI звʼязує гілки через **Relationship MOs**: прямі посилання (`Rs*`, наприклад `fvRsBd` в `EPG-WEB` -> `BD-WEB-101`) конфігуруються адміністратором, а зворотні (`Rt*`, наприклад `fvRtBd` під `BD-WEB-101`) генеруються системою лише для читання.'
        },
        {
          term: 'Іменування Package:Class та абстрактні базові класи',
          detail: 'Кожен клас MO записується в CamelCase `<package><Class>` (`fvTenant`, `vzBrCP`) та `package.Class` у фільтрах (`fv.Tenant`, `fv.AEPg`). Абстрактні суперкласи (`fvEPg`, `namingNamedObject`) дозволяють одним запитом охопити кілька конкретних підкласів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Діаграма вкладеності дерева MIT та міжгілкових звʼязків у EuroForge',
          detail:
            'Структура дерева MIT в `uni` (`TEN-PRODUCTION`):\n```\n  uni\n   +-- tn-TEN-PRODUCTION                      (fvTenant)\n        |-- ctx-VRF-PROD                      (fvCtx)\n        |-- BD-BD-WEB-101                     (fvBD)\n        |    |-- subnet-[10.101.1.1/24]       (fvSubnet)\n        |    +-- rsctx                        (fvRsCtx -> tnFvCtxName="VRF-PROD")\n        +-- ap-AP-ERP-3TIER                   (fvAp)\n             +-- epg-EPG-WEB                  (fvAEPg)\n                  |-- rsbd                    (fvRsBd  -> tnFvBDName="BD-WEB-101")\n                  |-- rsprov-CON-WAN-TO-WEB   (fvRsProv -> tnVzBrCPName="CON-WAN-TO-WEB")\n                  +-- rscons-CON-WEB-TO-APP   (fvRsCons -> tnVzBrCPName="CON-WEB-TO-APP")\n```'
        },
        {
          title: 'Простір політик (uni) проти операційного дерева топології (topology)',
          detail:
            'MIT розділяється на дві великі гілки: **`uni`** (налаштований користувачем логічний намір політик: тенанти, access-політики, AAA, VMM) та **`topology/pod-1/node-111/sys`** (апаратний та операційний стан на фізичних комутаторах: `topSystem`, `eqptCh`, `l3Inst`, `vlanCktEp`, `ethpmPhysIf`). Політики `uni` компілюються APIC у конкретні правила для `topology/pod-1/node-*`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: завжди перевіряйте точний синтаксис `dn` і `rn` (особливо ключі в квадратних дужках на кшталт `subnet-[10.101.1.1/24]` або `rspathAtt-[topology/pod-1/paths-111/pathep-[eth1/5]]`) через Visore чи `moquery -d <dn>` перед `DELETE`/`POST`. Операційний ризик: надсилання `DELETE` на батьківський `dn` високого рівня (`uni/tn-TEN-PRODUCTION`) запускає миттєве **каскадне видалення** всіх робочих навантажень тенанта.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед зміною чи видаленням піддерева MIT експортуйте цільовий `dn` із `rsp-subtree=full` (або зніміть `configSnapshot`). У разі помилкового видалення заново надішліть експортований JSON (`merge` + `atomic`) або виконайте тенантний `configRollbackP`.'
        }
      ],
      cliTitles: [
        'Перевірка вкладеності батько-дитина та Distinguished Names у TEN-PRODUCTION (Simulated evidence)',
        'Порівняння операційного дерева топології вузла (topSystem і fabricNode) з деревом політик (uni) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -d uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB -x rsp-subtree=children` повертає `fvAEPg` разом із дочірніми `fvRsBd` (`tnFvBDName: BD-WEB-101`), `fvRsCons`, `fvRsProv` і `fvRsDomAtt`; `moquery -c topSystem` виводить операційні DN вузлів (`topology/pod-1/node-111/sys`, TEP `10.0.0.0/16`, `state: in-service`).',
      comparisonTable: {
        title: 'Структурні елементи MIT: конфігураційні обʼєкти, звʼязки та операційні дерева',
        headers: ['Елемент MIT', 'Приклад DN / Класу', 'Доступний для редагування?', 'Поведінка життєвого циклу'],
        rows: [
          ['Контейнерний Policy MO', '`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101` (`fvBD`)', 'Так (GUI / REST / CLI)', 'При видаленні каскадом видаляє всі дочірні `fvSubnet` і `fvRsCtx`'],
          ['Прямий звʼязок (`Rs*`)', '`.../epg-EPG-WEB/rsbd` (`fvRsBd`)', 'Так (привʼязує EPG до BD)', 'Визначає `tDn`; піднімає fault за відсутності цілі'],
          ['Зворотний звʼязок (`Rt*`)', '`.../BD-BD-WEB-101/rtbd-[...]` (`fvRtBd`)', 'Ні (системний read-only)', 'Автоматичний зворотний покажчик усіх EPG, що використовують BD'],
          ['Операційний System MO', '`topology/pod-1/node-111/sys` (`topSystem`)', 'Ні (телеметрія runtime)', 'Динамічно заповнюється leaf/spine комутаторами в `Pod 1`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'REST API або Ansible повертає «Invalid DN» чи «Rn cannot be empty» під час створення статичного шляху або підмережі',
          causes: [
            'Значення ключів, що містять косі риски `/` (наприклад, `10.101.1.1/24` у `fvSubnet` або `topology/pod-1/paths-111/pathep-[eth1/5]`), вимагають квадратних дужок `[...]` усередині `rn`/`dn`.',
            'Без дужок парсер розбиває рядок за `/` та ламає глибину дерева MIT.'
          ],
          resolution: [
            'Візьміть CIDR або DN-ключі у квадратні дужки: `subnet-[10.101.1.1/24]` та `rspathAtt-[topology/pod-1/paths-111/pathep-[eth1/5]]`.',
            'Перегляньте наявний валідний обʼєкт у `Visore` або `moquery`, щоб скопіювати точний формат `dn` / `rn`.'
          ]
        },
        {
          symptom: 'EPG-WEB показує помилку невирішеного посилання, хоча BD-WEB-101 існує в іншому тенанті',
          causes: [
            '`fvRsBd` у `TEN-PRODUCTION` шукає `tnFvBDName="BD-WEB-101"` спершу локально, потім у `common` — він не може самовільно посилатися на сусідній тенант на кшталт `TEN-SHARED`.',
            'Або в `tnFvBDName` допущено помилку написання чи зайвий пробіл.'
          ],
          resolution: [
            'Виконайте `moquery -c fvRsBd -f \'fv.RsBd.dn*"EPG-WEB"\'` та перевірте `state` (`formed` чи `missing-target`) і `tDn`.',
            'Узгодьте точне `name` обʼєкта `fvBD` всередині `TEN-PRODUCTION` (або `common`) і дочекайтеся `state: formed`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть взаємозвʼязок між `rn`, `dn` обʼєкта та каскадним видаленням у MIT.',
          a: 'B1-B2: `rn` — локальне імʼя обʼєкта під його батьком, `dn` — повний шлях від кореня, а видалення будь-якого батька автоматично видаляє всіх нащадків під ним. Деталі Senior: У MIT `EPG-WEB` має `rn: epg-EPG-WEB` всередині `ap-AP-ERP-3TIER` у `tn-TEN-PRODUCTION` під `uni`, утворюючи унікальний `dn: uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`. Через сувору вкладеність HTTP `DELETE` на `uni/tn-TEN-PRODUCTION` атомарно знищить усі `fvCtx`, `fvBD`, `fvAp`, `fvAEPg` та `l3extOut` цього тенанта. Уточнення: Як безпечно видалити один EPG, не чіпаючи Application Profile? Націлити запит на точний дочірній `dn` (`.../ap-AP-ERP-3TIER/epg-EPG-WEB`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Як працюють обʼєкти звʼязку `fvRs*` і `fvRt*` під час привʼязки EPG до Bridge Domain?',
          a: 'B1-B2: `fvRsBd` — редагований прямий звʼязок на EPG до Bridge Domain, тоді як `fvRtBd` — зворотний звʼязок лише для читання на BD, що показує, які EPG його використовують. Деталі Senior: Під `fvAEPg` ви створюєте `fvRsBd` із `tnFvBDName="BD-WEB-101"`. APIC знаходить `tDn` (`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`), встановлює `state="formed"` і автоматично створює дочірній read-only `fvRtBd` під `BD-WEB-101`. Прямий POST або DELETE на `fvRt*` відхиляється системою. Уточнення: Що станеться, якщо створити `fvRsBd` раніше за `BD-WEB-101`? `fvRsBd` перебуватиме в стані `missing-target`, доки не зʼявиться `BD-WEB-101`, після чого автоматично стане `formed`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому Cisco ACI використовує квадратні дужки `[...]` у деяких DN, наприклад `subnet-[10.101.1.1/24]` або `rspathAtt-[...]`?',
          a: 'B1-B2: Квадратні дужки екранують скісні риски `/` усередині ключа обʼєкта, щоб парсер MIT не сприймав їх як розділювачі рівнів дерева. Деталі Senior: Оскільки `/` розмежовує батька й дитину в кожному `dn`, будь-яке іменування зі `/` (префікс CIDR `10.101.1.1/24` або цільовий DN `topology/pod-1/paths-111/pathep-[eth1/5]`) без дужок розбило б шлях на зайві сегменти. Конструкція `[...]` наказує маршрутизатору MIT/REST трактувати вміст як єдиний ключ `rn`. Уточнення: Що поверне REST API, якщо прибрати дужки під час запиту `fvSubnet`? HTTP 400 (`Invalid DN`) або порожню відповідь `imdata: []`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як успадкування класів у MIT допомагає архітектору провести аудит усіх споживачів політик або ендпоінтів у великій мультитенантній фабриці?',
          a: 'B1-B2: Запит абстрактного батьківського класу дає змогу отримати всі конкретні підкласи за один виклик API без переліку кожного імені класу. Деталі Senior: У схемі MIM конкретні класи успадковуються від абстрактних суперкласів (`fvAEPg` і `l3extInstP` успадковують поведінку під `fvEPg`; `namingNamedObject`/`polObj` утворюють базові рівні). Запит `/api/class/fvEPg.json` або інспекція звʼязків `vzBrCP` дає скриптам аудиту змогу знайти всі EPG і ExtEPG, що споживають `CON-SHARED-DNS-AD` в усіх тенантах за один пагінований запит. Уточнення: Чи можна створювати обʼєкти через абстрактний суперклас? Ні — REST POST мусить інстанціювати лише конкретні класи (`fvAEPg`, `l3extInstP`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Навігація вкладеністю MIT, DN, RN та прямими/зворотними звʼязками',
        objectives: [
          'Простежити повні шляхи `dn` від `uni` до `fvSubnet` і `fvRsBd`.',
          'Розрізнити записувані обʼєкти `fvRs*` від системних покажчиків лише для читання `fvRt*`.'
        ],
        steps: [
          'Виконайте `moquery -d uni/tn-TEN-PRODUCTION/BD-BD-WEB-101 -x rsp-subtree=children` і перелічіть усі дочірні `rn` (`fvSubnet`, `fvRsCtx`, `fvRtBd`).',
          'Простежте, як `fvRsBd` на `EPG-WEB` вказує вперед (`tDn`) на `BD-WEB-101`, а `fvRtBd` на `BD-WEB-101` — назад на `EPG-WEB`.',
          'Запитайте `moquery -c topSystem`, щоб порівняти операційне піддерево `topology/pod-1/node-*` із `uni`.'
        ]
      }
    },
    {
      title: 'Drzewo informacji zarządzania ACI (MIT): obiekty zarządzane, dn, rn, relacja rodzic-dziecko i dziedziczenie klas',
      designBrief:
        'Opanuj gramatykę strukturalną ACI Management Information Tree (MIT) w EuroForge DC-ALPHA: pełne ścieżki Distinguished Names (dn), nazwy względne Relative Names (rn), reguły kaskadowego usuwania oraz dziedziczenie package:Class.',
      overview:
        'Każdy port fizyczny, dzierżawca, EPG, błąd i tablica trasowania w Cisco ACI jest reprezentowany jako **obiekt zarządzany (Managed Object, MO)** w jednym hierarchicznym drzewie **Management Information Tree (MIT)** zakorzenionym w **`topRoot` (`/` lub `uni` dla przestrzeni polityk)**. W odróżnieniu od płaskich konfiguracji CLI każdy MO posiada jednoznaczną nazwę **Distinguished Name (`dn`)** powstającą ze złożenia nazw względnych przodków **Relative Names (`rn`)**. Znajomość **zawierania rodzic-dziecko**, **kaskadowego usuwania**, **obiektów relacji (`Rs*` / `Rt*`)** i **dziedziczenia klas** jest warunkiem bezbłędnych zapytań REST i `moquery`.',
      keyConcepts: [
        {
          term: 'Distinguished Name (dn) vs Relative Name (rn)',
          detail: 'Każdy MO ma lokalny **`rn`** łączący prefiks i klucz nazewniczy (`tn-TEN-PRODUCTION`, `ap-AP-ERP-3TIER`, `epg-EPG-WEB`). Połączenie wszystkich `rn` znakiem `/` daje globalnie unikalny **`dn`**: `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`.'
        },
        {
          term: 'Zawieranie rodzic-dziecko i ryzyko kaskadowego usuwania',
          detail: 'W MIT dzieci żyją ściśle wewnątrz kontenera rodzica (`fvSubnet` w `fvBD`; `fvAEPg` w `fvAp`). Usunięcie obiektu nadrzędnego (`fvTenant` `uni/tn-TEN-PRODUCTION`) **atomowo usuwa kaskadowo** wszystkie podrzędne VRF, BD, Application Profile, EPG oraz L3Out.'
        },
        {
          term: 'Obiekty relacji (fvRs* w przód vs fvRt* wstecz)',
          detail: 'Ponieważ drzewo nie pozwala na dwóch rodziców jednego obiektu, ACI łączy gałęzie przez **Relationship MOs**: odnośniki w przód (`Rs*`, np. `fvRsBd` w `EPG-WEB` -> `BD-WEB-101`) konfiguruje administrator, zaś wskaźniki wstecz (`Rt*`, np. `fvRtBd` pod `BD-WEB-101`) generuje system jako tylko do odczytu.'
        },
        {
          term: 'Nazewnictwo Package:Class i abstrakcyjne klasy bazowe',
          detail: 'Każda klasa MO używa zapisu CamelCase `<package><Class>` (`fvTenant`, `vzBrCP`) oraz `package.Class` w filtrach (`fv.Tenant`, `fv.AEPg`). Nadklasy abstrakcyjne (`fvEPg`, `namingNamedObject`) pozwalają jednym zapytaniem pobrać wiele klas pochodnych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Diagram zawierania drzewa MIT i relacji między gałęziami w EuroForge',
          detail:
            'Struktura drzewa MIT w `uni` (`TEN-PRODUCTION`):\n```\n  uni\n   +-- tn-TEN-PRODUCTION                      (fvTenant)\n        |-- ctx-VRF-PROD                      (fvCtx)\n        |-- BD-BD-WEB-101                     (fvBD)\n        |    |-- subnet-[10.101.1.1/24]       (fvSubnet)\n        |    +-- rsctx                        (fvRsCtx -> tnFvCtxName="VRF-PROD")\n        +-- ap-AP-ERP-3TIER                   (fvAp)\n             +-- epg-EPG-WEB                  (fvAEPg)\n                  |-- rsbd                    (fvRsBd  -> tnFvBDName="BD-WEB-101")\n                  |-- rsprov-CON-WAN-TO-WEB   (fvRsProv -> tnVzBrCPName="CON-WAN-TO-WEB")\n                  +-- rscons-CON-WEB-TO-APP   (fvRsCons -> tnVzBrCPName="CON-WEB-TO-APP")\n```'
        },
        {
          title: 'Uniwersum polityk (uni) vs operacyjne drzewo topologii (topology)',
          detail:
            'MIT dzieli się na dwie główne gałęzie: **`uni`** (konfigurowana przez administratora intencja polityk: dzierżawcy, polityki dostępu, AAA, VMM) oraz **`topology/pod-1/node-111/sys`** (stan sprzętowy i operacyjny na fizycznych przełącznikach: `topSystem`, `eqptCh`, `l3Inst`, `vlanCktEp`, `ethpmPhysIf`). Intencja z `uni` jest kompilowana przez APIC na `topology/pod-1/node-*`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zawsze weryfikuj dokładną składnię `dn` i `rn` (zwłaszcza klucze w nawiasach kwadratowych jak `subnet-[10.101.1.1/24]` czy `rspathAtt-[topology/pod-1/paths-111/pathep-[eth1/5]]`) w Visore lub `moquery -d <dn>` przed wysłaniem `DELETE`/`POST`. Ryzyko operacyjne: wysłanie `DELETE` na wysoko położony `dn` rodzica (`uni/tn-TEN-PRODUCTION`) powoduje natychmiastowe **kaskadowe usunięcie** wszystkich zasobów dzierżawcy.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przed modyfikacją lub usunięciem poddrzewa MIT wyeksportuj docelowy `dn` z `rsp-subtree=full` (albo utwórz `configSnapshot`). W razie przypadkowego skasowania wyślij ponownie wyeksportowany JSON (`merge` + `atomic`) lub uruchom `configRollbackP` dla danego dzierżawcy.'
        }
      ],
      cliTitles: [
        'Inspekcja zawierania rodzic-dziecko oraz Distinguished Names w TEN-PRODUCTION (Simulated evidence)',
        'Porównanie operacyjnego drzewa topologii węzła (topSystem i fabricNode) z drzewem polityk (uni) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -d uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB -x rsp-subtree=children` zwraca `fvAEPg` wraz z dziećmi `fvRsBd` (`tnFvBDName: BD-WEB-101`), `fvRsCons`, `fvRsProv` i `fvRsDomAtt`; `moquery -c topSystem` wyświetla operacyjne DN węzłów (`topology/pod-1/node-111/sys`, TEP `10.0.0.0/16`, `state: in-service`).',
      comparisonTable: {
        title: 'Elementy strukturalne MIT: obiekty polityk, relacje i drzewa operacyjne',
        headers: ['Element MIT', 'Przykładowy DN / Klasa', 'Edytowalny przez admina?', 'Zachowanie cyklu życia'],
        rows: [
          ['Obiekt kontenerowy polityk', '`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101` (`fvBD`)', 'Tak (GUI / REST / CLI)', 'Usunięcie kaskadowo kasuje wszystkie dzieci `fvSubnet` i `fvRsCtx`'],
          ['Relacja w przód (`Rs*`)', '`.../epg-EPG-WEB/rsbd` (`fvRsBd`)', 'Tak (wiąże EPG z BD)', 'Rozwiązuje `tDn`; zgłasza błąd przy braku obiektu docelowego'],
          ['Relacja wstecz (`Rt*`)', '`.../BD-BD-WEB-101/rtbd-[...]` (`fvRtBd`)', 'Nie (systemowy read-only)', 'Automatyczny wskaźnik zwrotny pokazujący wszystkie EPG korzystające z BD'],
          ['Operacyjny System MO', '`topology/pod-1/node-111/sys` (`topSystem`)', 'Nie (telemetria runtime)', 'Wypełniany dynamicznie przez przełączniki leaf/spine w `Pod 1`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'REST API lub Ansible zgłasza błąd „Invalid DN” albo „Rn cannot be empty” przy tworzeniu ścieżki statycznej lub podsieci',
          causes: [
            'Wartości kluczy zawierające ukośniki `/` (np. `10.101.1.1/24` w `fvSubnet` lub `topology/pod-1/paths-111/pathep-[eth1/5]`) wymagają nawiasów kwadratowych `[...]` w `rn`/`dn`.',
            'Pominięcie nawiasów dzieli ścieżkę na znaku `/` i psuje głębokość drzewa MIT.'
          ],
          resolution: [
            'Obejmij klucze CIDR lub DN nawiasami kwadratowymi: `subnet-[10.101.1.1/24]` oraz `rspathAtt-[topology/pod-1/paths-111/pathep-[eth1/5]]`.',
            'Podejrzyj istniejący poprawny obiekt w `Visore` lub `moquery`, aby skopiować dokładny format `dn` / `rn`.'
          ]
        },
        {
          symptom: 'EPG-WEB zgłasza błąd nierozwiązanej referencji mimo istnienia BD-WEB-101 w innym dzierżawcy',
          causes: [
            '`fvRsBd` wewnątrz `TEN-PRODUCTION` szuka `tnFvBDName="BD-WEB-101"` najpierw lokalnie, a potem w `common` — nie może samoczynnie sięgnąć do równoległego dzierżawcy takiego jak `TEN-SHARED`.',
            'Lub wartość `tnFvBDName` zawiera literówkę albo nadmiarową spację.'
          ],
          resolution: [
            'Uruchom `moquery -c fvRsBd -f \'fv.RsBd.dn*"EPG-WEB"\'` i sprawdź `state` (`formed` vs `missing-target`) oraz `tDn`.',
            'Dopasuj dokładną nazwę `fvBD` w `TEN-PRODUCTION` (lub `common`) i potwierdź przejście `state` na `formed`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij zależność między `rn`, `dn` obiektu MO a kaskadowym usuwaniem w drzewie MIT.',
          a: 'B1-B2: `rn` to lokalna nazwa obiektu pod jego rodzicem, `dn` to pełna ścieżka od korzenia, a usunięcie dowolnego rodzica automatycznie kasuje wszystkie obiekty pod nim. Szczegóły Senior: W MIT `EPG-WEB` ma `rn: epg-EPG-WEB` w `ap-AP-ERP-3TIER` w `tn-TEN-PRODUCTION` pod `uni`, tworząc unikalny `dn: uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`. Z uwagi na ścisłe zawieranie żądanie HTTP `DELETE` na `uni/tn-TEN-PRODUCTION` atomowo usuwa wszystkie `fvCtx`, `fvBD`, `fvAp`, `fvAEPg` i `l3extOut` w tym dzierżawcy. Pytanie uzupełniające: Jak bezpiecznie usunąć jeden EPG bez naruszania Application Profile? Skieruj wywołanie na dokładny `dn` dziecka (`.../ap-AP-ERP-3TIER/epg-EPG-WEB`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak działają obiekty relacji `fvRs*` i `fvRt*` podczas wiązania EPG z Bridge Domain?',
          a: 'B1-B2: `fvRsBd` to edytowalny odnośnik na EPG wskazujący Bridge Domain, natomiast `fvRtBd` to wskaźnik zwrotny tylko do odczytu na BD pokazujący, które EPG z niego korzystają. Szczegóły Senior: Pod `fvAEPg` konfigurujesz `fvRsBd` z `tnFvBDName="BD-WEB-101"`. APIC rozwiązuje `tDn` (`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`), ustawia `state="formed"` i automatycznie tworzy podrzędny `fvRtBd` tylko do odczytu pod `BD-WEB-101`. Próba bezpośredniego POST lub DELETE na `fvRt*` jest odrzucana. Pytanie uzupełniające: Co się stanie, jeśli utworzysz `fvRsBd` przed utworzeniem `BD-WEB-101`? `fvRsBd` pozostaje w stanie `missing-target` do chwili powstania `BD-WEB-101`, po czym samoczynnie przechodzi w `formed`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego Cisco ACI stosuje nawiasy kwadratowe `[...]` w niektórych DN, takich jak `subnet-[10.101.1.1/24]` lub `rspathAtt-[...]`?',
          a: 'B1-B2: Nawiasy kwadratowe chronią ukośniki `/` wewnątrz klucza obiektu, aby parser MIT nie traktował ich jako separatorów ścieżki drzewa. Szczegóły Senior: Ponieważ `/` oddziela rodzica od dziecka w każdym `dn`, każda właściwość kluczowa zawierająca `/` (prefiks CIDR `10.101.1.1/24` albo docelowy DN `topology/pod-1/paths-111/pathep-[eth1/5]`) rozbiłaby tokenizację bez nawiasów. Zapis `[...]` nakazuje routerowi MIT/REST traktować całą zawartość jako pojedynczy klucz `rn`. Pytanie uzupełniające: Co zwróci REST API przy pominięciu nawiasów podczas odpytywania `fvSubnet`? Błąd HTTP 400 (`Invalid DN`) lub pustą tablicę `imdata: []`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób dziedziczenie klas w MIT pomaga architektowi w audycie wszystkich konsumentów polityk lub endpointów w rozległej fabryce wielodzierżawnej?',
          a: 'B1-B2: Odpytanie abstrakcyjnej klasy nadrzędnej pozwala pobrać wszystkie konkretne klasy pochodne jednym wywołaniem API bez znajomości każdej nazwy podklasy. Szczegóły Senior: W schemacie MIM konkretne klasy dziedziczą po abstrakcyjnych nadklasach (`fvAEPg` i `l3extInstP` dziedziczą zachowania pod `fvEPg`; `namingNamedObject`/`polObj` stanowią bazę drzewa). Odpytanie `/api/class/fvEPg.json` lub relacji `vzBrCP` umożliwia skryptom audytowym wylistowanie wszystkich EPG i ExtEPG konsumujących `CON-SHARED-DNS-AD` we wszystkich dzierżawcach jednym stronicowanym zapytaniem. Pytanie uzupełniające: Czy można tworzyć obiekty przez klasę abstrakcyjną? Nie — żądania REST POST muszą tworzyć wyłącznie konkretne klasy (`fvAEPg`, `l3extInstP`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Nawigacja po zawieraniu MIT, DN, RN oraz relacjach w przód i wstecz',
        objectives: [
          'Prześledzić pełne ścieżki `dn` od `uni` aż po `fvSubnet` i `fvRsBd`.',
          'Odróżnić zapisywalne obiekty `fvRs*` od systemowych wskaźników tylko do odczytu `fvRt*`.'
        ],
        steps: [
          'Wykonaj `moquery -d uni/tn-TEN-PRODUCTION/BD-BD-WEB-101 -x rsp-subtree=children` i wylistuj wszystkie podrzędne `rn` (`fvSubnet`, `fvRsCtx`, `fvRtBd`).',
          'Zaobserwuj, jak `fvRsBd` na `EPG-WEB` wskazuje w przód (`tDn`) na `BD-WEB-101`, a `fvRtBd` na `BD-WEB-101` wskazuje wstecz na `EPG-WEB`.',
          'Odpytaj `moquery -c topSystem`, aby zestawić operacyjne poddrzewo `topology/pod-1/node-*` z `uni`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-apic-core-mo-classes-hierarchy
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-core-mo-classes-hierarchy',
    {
      title: 'Ключові MO-класи з урахуванням релізу (fvTenant, fvCtx, fvBD, fvAp, fvAEPg, vzBrCP, vzSubj, vzFilter, vzEntry, l3extOut) та Config проти Operational MOs',
      designBrief:
        'Побудуйте повну логічну модель EuroForge TEN-PRODUCTION на базі десяти базових класів MO в ACI та чітко розмежуйте записувані конфігураційні MO від операційних MO, що генеруються обладнанням.',
      overview:
        'Щоденна інженерія, траблшутинг і автоматизація REST у Cisco ACI спираються на десять базових класів MIT: **`fvTenant`**, **`fvCtx`** (VRF), **`fvBD`** (Bridge Domain), **`fvAp`** (Application Profile), **`fvAEPg`** (Application EPG), **`vzBrCP`** (Contract), **`vzSubj`** (Contract Subject), **`vzFilter`** (Filter), **`vzEntry`** (Filter Entry) та **`l3extOut`** (L3Out). Усі вони є **конфігураційними MO** у `uni`, які APIC компілює для комутаторів Nexus 9000 — де виникають відповідні **операційні MO** (`fvCEp`, `l3Inst`, `actrlRule`, `vlanCktEp`). Знання їхньої ієрархії та межі між конфігурацією та операційним станом усуває помилки автоматизації.',
      keyConcepts: [
        {
          term: 'Ядро мережі тенанта (fvTenant -> fvCtx -> fvBD -> fvSubnet)',
          detail: '`fvTenant` (`TEN-PRODUCTION`) містить VRF (`fvCtx`: `VRF-PROD`, `pcEnfPref="enforced"`) і Bridge Domains (`fvBD`: `BD-WEB-101`, `unicastRoute="yes"`, `unkMacUcastAct="proxy"`, `arpFlood="no"`). Шлюзи (`10.101.1.1/24`, `scope="public"`) створюються як **`fvSubnet`** усередині `fvBD`, привʼязаного до `fvCtx` через `fvRsCtx`.'
        },
        {
          term: 'Прикладне групування політик (fvAp -> fvAEPg)',
          detail: '`fvAp` (`AP-ERP-3TIER`) обʼєднує `fvAEPg` (`EPG-WEB`, `EPG-APP`, `EPG-DB`). Кожен `fvAEPg` привʼязується до одного `fvBD` (`fvRsBd`), доменів (`fvRsDomAtt`), статичних портів (`fvRsPathAtt`) і надає/споживає контракти (`fvRsProv` / `fvRsCons`).'
        },
        {
          term: 'Ланцюжок політик контрактів (vzBrCP -> vzSubj -> vzFilter -> vzEntry)',
          detail: 'Політики безпеки живуть у `vzBrCP` (`CON-WEB-TO-APP`, `scope="context"`), який містить `vzSubj` (`revFltPorts="yes"` для зворотного трафіку). `vzSubj` посилається на `vzFilter` через `vzRsSubjFiltAtt`, а правила L2–L4 задаються у **`vzEntry`** (`etherT="ip"`, `prot="tcp"`, `dFromPort="8443"`).'
        },
        {
          term: 'Зовнішня маршрутизація (l3extOut) та Config проти Operational MOs',
          detail: '`l3extOut` (`L3OUT-WAN-BGP` у `TEN-PRODUCTION`) описує зовнішнє L3-зʼєднання (`l3extRsEctx` -> `VRF-PROD`, `l3extInstP` -> `EXTEPG-CORP-WAN`). Натомість **`fvCEp`**, **`actrlRule`** і **`fabricNode`** є **операційними MO**, що заповнюються фабрикою й не створюються вручну.'
        }
      ],
      architectureDetails: [
        {
          title: 'Канонічна ієрархія базових MO у EuroForge TEN-PRODUCTION',
          detail:
            'Повна звʼязка базових MO (`TEN-PRODUCTION`):\n```\n  fvTenant (TEN-PRODUCTION)\n   |-- fvCtx (VRF-PROD) [enforced]\n   |-- fvBD (BD-WEB-101) --fvRsCtx--> VRF-PROD\n   |    +-- fvSubnet (10.101.1.1/24, scope=public)\n   |-- fvAp (AP-ERP-3TIER)\n   |    |-- fvAEPg (EPG-WEB) --fvRsBd--> BD-WEB-101 | --fvRsCons--> CON-WEB-TO-APP\n   |    +-- fvAEPg (EPG-APP) --fvRsBd--> BD-APP-102 | --fvRsProv--> CON-WEB-TO-APP\n   |-- vzBrCP (CON-WEB-TO-APP) -> vzSubj -> vzRsSubjFiltAtt -> vzFilter -> vzEntry (TCP/8443)\n   +-- l3extOut (L3OUT-WAN-BGP) --l3extRsEctx--> VRF-PROD -> l3extInstP (EXTEPG-CORP-WAN)\n```'
        },
        {
          title: 'Застереження щодо моделі політик за релізом (APIC 6.0(x) ESG проти EPG)',
          detail:
            'У APIC `5.x`/`6.0(x)` зʼявилися **Endpoint Security Groups (`fvESg`)**, що відокремлюють безпеку від Bridge Domain через IP/тег-селектори. Проте діють **обмеження сумісності ESG-to-EPG та на рівні VRF залежно від релізу** — тому EuroForge `TEN-PRODUCTION` стандартизовано на класичних `fvAEPg` + `vzBrCP`. Завжди звіряйте MIM Reference `6.0(x)` перед поєднанням `fvESg` із `fvAEPg` або `l3extInstP`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте режим `fvCtx` (`enforced` проти `unenforced`), scope контракту (`context`, `tenant`, `application-profile`, `global`) та `scope="public"` на `fvSubnet` `BD-WEB-101` перед розгортанням. Операційний ризик: залишений статус `private` на `BD-WEB-101` блокує анонс у `L3OUT-WAN-BGP`, а випадковий перевод `VRF-PROD` в `unenforced` миттєво вимикає всі контракти у VRF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зробіть `configSnapshot` для `TEN-PRODUCTION` перед зміною `fvCtx` `pcEnfPref`, прапорців `fvBD` (`unkMacUcastAct`, `unicastRoute`) чи фільтрів `vzBrCP`. У разі збою відкотіть відповідний `vzEntry`/`fvSubnet` MO і підтвердьте відновлення правил у `actrlRule` / `show zoning-rule` на `Node 111..116`.'
        }
      ],
      cliTitles: [
        'Перевірка базових MO тенанта, VRF, Bridge Domain, EPG та контрактів у TEN-PRODUCTION (Simulated evidence)',
        'Перевірка ланцюжка фільтрів контрактів (vzBrCP/vzSubj/vzEntry), L3Out та операційних ендпоінтів (fvCEp) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` повертає `fvCtx` `VRF-PROD` (`pcEnfPref: enforced`), `fvBD` `BD-WEB-101` (`unicastRoute: yes`, `unkMacUcastAct: proxy`), `fvAEPg` `EPG-WEB` з призначеним `pcTag`, `vzEntry` (`TCP/8443` і `TCP/5432`), `l3extOut` `L3OUT-WAN-BGP` та операційні `fvCEp` із живими MAC/IP.',
      comparisonTable: {
        title: 'Базові класи керованих обʼєктів ACI: конфігураційні проти операційних',
        headers: ['Клас MO', 'Роль у EuroForge ACI', 'Конфігураційний чи Операційний?', 'Ключовий звʼязок батько / дитина'],
        rows: [
          ['`fvTenant` / `fvCtx` / `fvBD`', 'Ізоляція тенанта, маршрутизація VRF, L2/шлюз домену', 'Конфігураційний (`uni/tn-*`)', '`fvBD` містить `fvSubnet` і вказує на `fvCtx` через `fvRsCtx`'],
          ['`fvAp` / `fvAEPg`', 'Групування застосунку та зона безпеки (`pcTag`)', 'Конфігураційний (`uni/tn-*/ap-*`)', '`fvAEPg` посилається на `fvBD` (`fvRsBd`) і контракти (`fvRsProv`/`fvRsCons`)'],
          ['`vzBrCP` / `vzSubj` / `vzFilter` / `vzEntry`', 'Контракт білого списку та L2–L4 правила фільтрів', 'Конфігураційний (`uni/tn-*/brc-*`, `flt-*`)', '`vzBrCP` -> `vzSubj` -> `vzRsSubjFiltAtt` -> `vzFilter` -> `vzEntry`'],
          ['`l3extOut`', 'Зовнішній маршрутизований домен (BGP/OSPF/Static L3Out)', 'Конфігураційний (`uni/tn-*/out-*`)', 'Привʼязаний до `fvCtx` (`l3extRsEctx`) і містить `l3extInstP`'],
          ['`fvCEp` / `actrlRule`', 'Вивчені MAC/IP ендпоінти та апаратні правила TCAM', 'Операційний (лише читання)', '`fvCEp` під `fvAEPg`; `actrlRule` на leaf `sys/actrl`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EPG-WEB та EPG-APP створені в AP-ERP-3TIER із привʼязаним CON-WEB-TO-APP, але трафік TCP/8443 дропається',
          causes: [
            '`CON-WEB-TO-APP` має `scope="application-profile"` замість `context`, АБО у `vzSubj` вимкнено `revFltPorts="yes"` (`stateful` зворотні порти), АБО EPG привʼязані до різних VRF без `global` scope.',
            'Або у `vzEntry` вказано `dFromPort="8443"`, але пропущено `etherT="ip"` і `prot="tcp"`.'
          ],
          resolution: [
            'Перевірте `moquery -c vzBrCP`, `vzSubj` та `vzEntry` для `CON-WEB-TO-APP`, підтвердивши `scope="context"`, `revFltPorts="yes"`, `etherT="ip"`, `prot="tcp"`, `dFromPort="8443"`.',
            'Перевірте `show zoning-rule` на `Node 111/112` для пари `pcTag` `EPG-WEB` <-> `EPG-APP`, щоб підтвердити двонапрямні правила в TCAM.'
          ]
        },
        {
          symptom: 'Python-скрипт автоматизації отримує HTTP 400 «Cannot modify read-only MO» при спробі записати тестовий ендпоінт напряму у fvCEp',
          causes: [
            '`fvCEp` є **операційним** MO, який заповнює виключно механізм вивчення ендпоінтів на комутаторах (`EPM` -> `COOP` -> APIC), і не записується через REST-конфігурацію.',
            'Аналогічно `actrlRule`, `faultInst` та `healthInst` не можна створювати користувацькими POST-запитами.'
          ],
          resolution: [
            'Приберіть `fvCEp` із декларативних конфігурацій; налаштовуйте `fvAEPg` + статичні шляхи (`fvRsPathAtt`) або VMM-домени.',
            'Звіряйтеся з Cisco APIC MIM Reference (`apicMimPicker`) щодо типу класу (`Config` проти `Operational`) перед написанням скриптів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Простежте точний ланцюжок вкладеності від `fvTenant` до `vzEntry` та `fvSubnet` у Cisco ACI.',
          a: 'B1-B2: `fvSubnet` міститься всередині `fvBD` під `fvTenant`, тоді як `vzEntry` живе у `vzFilter`, на який посилається `vzSubj` у `vzBrCP` під `fvTenant`. Деталі Senior: Під `uni/tn-TEN-PRODUCTION` мережевий блок поділяється на `fvCtx` (`VRF-PROD`) і `fvBD` (`BD-WEB-101` із `fvSubnet` `10.101.1.1/24` і `fvRsCtx`). Блок політик містить `fvAp` (`AP-ERP-3TIER` -> `fvAEPg` `EPG-WEB`) та `vzBrCP` (`CON-WEB-TO-APP` -> `vzSubj` -> `vzRsSubjFiltAtt` -> `vzFilter` -> `vzEntry` `TCP/8443`). Зверніть увагу, що `vzFilter` є сусідом `vzBrCP` безпосередньо під `fvTenant` (`flt-<name>`), а `vzSubj` лише посилається на нього. Уточнення: Чому `vzFilter` можна перевикористовувати в різних контрактах? Бо розміщення під `fvTenant` (чи `common`) дає змогу багатьом `vzBrCP` посилатися на один спільний фільтр.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `BD-WEB-101` вимагає `fvSubnet` `scope="public"`, тоді як `BD-DB-103` використовує `scope="private"` у EuroForge `TEN-PRODUCTION`?',
          a: 'B1-B2: Прапорець `public` дозволяє анонсувати підмережу Bridge Domain назовні через L3Out `L3OUT-WAN-BGP`, тоді як `private` тримає її суворо всередині VRF. Деталі Senior: Встановлення `scope="public"` (`Advertised Externally`) на `fvSubnet` у `BD-WEB-101` (`10.101.1.1/24`) дозволяє `ALPHA-BL-105/106` експортувати цей префікс по eBGP `L3OUT-WAN-BGP` за наявності контракту або привʼязки BD до L3Out. Тим часом `BD-DB-103` (`10.103.1.1/24`) лишається `private`, щоб префікси БД ніколи не витікали у корпоративний WAN. Уточнення: Що вмикає третій прапорець `shared` (`Shared Between VRFs`)? Між-VRF витік маршрутів у парі з контрактом `global` або `tenant` (як у `TEN-SHARED`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'У чому різниця між Configuration MO та Operational MO у MIT і як це впливає на бекап та автоматизацію?',
          a: 'B1-B2: Конфігураційні MO зберігають намір адміністратора, редагуються й потрапляють у бекапи, тоді як операційні MO лише читаються та заповнюються станом фабрики. Деталі Senior: Класи `fvTenant`, `fvCtx`, `fvBD`, `fvAEPg`, `vzBrCP` і `l3extOut` є конфігураційними MO у `uni` — APIC зберігає, бекапить (`configExportP`) і передає їх на комутатори. Класи `fvCEp`, `faultInst`, `healthInst`, `topSystem` і `actrlRule` є операційними: вони виключаються з бекапів і відхиляють запити REST `POST`/`DELETE`. Уточнення: Як очистити застарілу IP у `fvCEp`? Очистити ендпоінт на leaf (`clear system internal epm endpoint ...`), а не видаляти `fvCEp` через REST.',
          difficulty: 'Senior'
        },
        {
          q: 'Керівник інженерії просить перевести `TEN-PRODUCTION` із класичних `fvAEPg` на `fvESg` (Endpoint Security Groups) у APIC 6.0(x). Які перевірки релізу та сумісності потрібно виконати насамперед?',
          a: 'B1-B2: Перевірте матрицю обмежень ESG у APIC 6.0(x) щодо L3Out, контрактів і VMM до міграції, бо ESG не поєднуються довільно з кожною старою конструкцією EPG. Деталі Senior: Хоча `fvESg` спрощують класифікацію через відокремлення груп безпеки від BD (селектори IP/MAC/тегів у `fvCtx`), Cisco APIC `6.0(x)` фіксує явні **залежні від релізу обмеження** (взаємодія на рівні VRF, shared services, нюанси Service Graph PBR, границі EPG-to-ESG). Проведіть пілот у `TEN-DEVELOPMENT` (`VRF-DEV`), звірте примітки до релізу `6.0(x)` для апаратної платформи (`EX/FX3/GX`) і не змішуйте хаотично `fvAEPg` та `fvESg` у `VRF-PROD`. Уточнення: Де розміщуються `fvESg` у MIT? Всередині `fvAp` під `fvTenant`, але з привʼязкою до `fvCtx` (`fvRsScope`) замість `fvBD`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження TEN-PRODUCTION крізь базові конфігураційні та операційні MO',
        objectives: [
          'Опитати всі десять базових конфігураційних класів (`fvTenant` .. `l3extOut`) для `TEN-PRODUCTION`.',
          'Перевірити компіляцію `fvAEPg` `pcTag` у локальні операційні `actrlRule` і `fvCEp` на leaf.'
        ],
        steps: [
          'Запитайте `uni/tn-TEN-PRODUCTION` (із фільтрами по класах) для побудови мапи `VRF-PROD`, `BD-WEB-101`, `EPG-WEB`, `CON-WEB-TO-APP` і `L3OUT-WAN-BGP`.',
          'Звірте значення `pcTag` для `EPG-WEB` і `EPG-APP` з `show zoning-rule` / `actrlRule` на `Node 111`.',
          'Переконайтеся, що `fvCEp` під `EPG-WEB` відображають динамічно вивчені MAC/IP хостів.'
        ]
      }
    },
    {
      title: 'Kluczowe klasy MO z uwzględnieniem wydania (fvTenant, fvCtx, fvBD, fvAp, fvAEPg, vzBrCP, vzSubj, vzFilter, vzEntry, l3extOut) oraz Config vs Operational MOs',
      designBrief:
        'Zamapuj kompletną architekturę logiczną EuroForge TEN-PRODUCTION na dziesięć bazowych klas obiektów zarządzanych w ACI oraz ściśle odróżnij zapisywalne obiekty konfiguracyjne od obiektów operacyjnych generowanych przez sprzęt.',
      overview:
        'Codzienna inżynieria, diagnostyka i automatyzacja REST w Cisco ACI opierają się na dziesięciu fundamentalnych klasach MIT: **`fvTenant`**, **`fvCtx`** (VRF), **`fvBD`** (Bridge Domain), **`fvAp`** (Application Profile), **`fvAEPg`** (Application EPG), **`vzBrCP`** (Contract), **`vzSubj`** (Contract Subject), **`vzFilter`** (Filter), **`vzEntry`** (Filter Entry) oraz **`l3extOut`** (L3Out). Wszystkie one są **konfiguracyjnymi MO** w `uni`, które APIC kompiluje na przełączniki Nexus 9000 — gdzie powstają powiązane **operacyjne MO** (`fvCEp`, `l3Inst`, `actrlRule`, `vlanCktEp`). Znajomość ich hierarchii i granicy config-vs-operational zapobiega błędom automatyzacji.',
      keyConcepts: [
        {
          term: 'Rdzeń sieciowy dzierżawcy (fvTenant -> fvCtx -> fvBD -> fvSubnet)',
          detail: '`fvTenant` (`TEN-PRODUCTION`) zawiera VRF (`fvCtx`: `VRF-PROD`, `pcEnfPref="enforced"`) oraz Bridge Domains (`fvBD`: `BD-WEB-101`, `unicastRoute="yes"`, `unkMacUcastAct="proxy"`, `arpFlood="no"`). Bramy (`10.101.1.1/24`, `scope="public"`) żyją jako **`fvSubnet`** wewnątrz `fvBD`, podpiętego do `fvCtx` przez `fvRsCtx`.'
        },
        {
          term: 'Aplikacyjne grupowanie polityk (fvAp -> fvAEPg)',
          detail: '`fvAp` (`AP-ERP-3TIER`) grupuje `fvAEPg` (`EPG-WEB`, `EPG-APP`, `EPG-DB`). Każdy `fvAEPg` wiąże się z jednym `fvBD` (`fvRsBd`), domenami (`fvRsDomAtt`), portami statycznymi (`fvRsPathAtt`) oraz dostarcza/konsumuje kontrakty (`fvRsProv` / `fvRsCons`).'
        },
        {
          term: 'Łańcuch polityk kontraktów (vzBrCP -> vzSubj -> vzFilter -> vzEntry)',
          detail: 'Polityki bezpieczeństwa rezydują w `vzBrCP` (`CON-WEB-TO-APP`, `scope="context"`), który zawiera `vzSubj` (`revFltPorts="yes"` dla ruchu powrotnego). `vzSubj` wskazuje na `vzFilter` przez `vzRsSubjFiltAtt`, a reguły L2–L4 definiuje **`vzEntry`** (`etherT="ip"`, `prot="tcp"`, `dFromPort="8443"`).'
        },
        {
          term: 'Trasowanie zewnętrzne (l3extOut) oraz Config vs Operational MOs',
          detail: '`l3extOut` (`L3OUT-WAN-BGP` w `TEN-PRODUCTION`) definiuje zewnętrzne trasowanie L3 (`l3extRsEctx` -> `VRF-PROD`, `l3extInstP` -> `EXTEPG-CORP-WAN`). Natomiast **`fvCEp`**, **`actrlRule`** i **`fabricNode`** są **operacyjnymi MO** zapisywanymi przez fabrykę, nigdy ręcznie przez użytkownika.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kanoniczna hierarchia podstawowych klas MO w EuroForge TEN-PRODUCTION',
          detail:
            'Pełne okablowanie podstawowych MO (`TEN-PRODUCTION`):\n```\n  fvTenant (TEN-PRODUCTION)\n   |-- fvCtx (VRF-PROD) [enforced]\n   |-- fvBD (BD-WEB-101) --fvRsCtx--> VRF-PROD\n   |    +-- fvSubnet (10.101.1.1/24, scope=public)\n   |-- fvAp (AP-ERP-3TIER)\n   |    |-- fvAEPg (EPG-WEB) --fvRsBd--> BD-WEB-101 | --fvRsCons--> CON-WEB-TO-APP\n   |    +-- fvAEPg (EPG-APP) --fvRsBd--> BD-APP-102 | --fvRsProv--> CON-WEB-TO-APP\n   |-- vzBrCP (CON-WEB-TO-APP) -> vzSubj -> vzRsSubjFiltAtt -> vzFilter -> vzEntry (TCP/8443)\n   +-- l3extOut (L3OUT-WAN-BGP) --l3extRsEctx--> VRF-PROD -> l3extInstP (EXTEPG-CORP-WAN)\n```'
        },
        {
          title: 'Uwagi o modelu polityk zależnym od wydania (APIC 6.0(x) ESG vs EPG)',
          detail:
            'W APIC `5.x`/`6.0(x)` wprowadzono **Endpoint Security Groups (`fvESg`)** oddzielające bezpieczeństwo od Bridge Domain przez selektory IP/tagów. Obowiązują jednak **zależne od wydania ograniczenia zgodności ESG-to-EPG i na poziomie VRF** — dlatego EuroForge `TEN-PRODUCTION` standaryzuje się na klasycznych `fvAEPg` + `vzBrCP`. Przed łączeniem `fvESg` z `fvAEPg` lub `l3extInstP` zawsze zweryfikuj dokumentację MIM dla `6.0(x)`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj tryb egzekwowania `fvCtx` (`enforced` vs `unenforced`), zasięg kontraktu (`context`, `tenant`, `application-profile`, `global`) oraz `scope="public"` na `fvSubnet` `BD-WEB-101` przed wdrożeniem. Ryzyko operacyjne: pozostawienie `private` na `BD-WEB-101` blokuje rozgłaszanie do `L3OUT-WAN-BGP`, a przypadkowe przełączenie `VRF-PROD` na `unenforced` natychmiast wyłącza kontrolę wszystkich kontraktów w VRF.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przed zmianą `fvCtx` `pcEnfPref`, flag `fvBD` (`unkMacUcastAct`, `unicastRoute`) lub filtrów `vzBrCP` utwórz `configSnapshot` dla `TEN-PRODUCTION`. W razie regresji przywróć zmodyfikowany `vzEntry`/`fvSubnet` i potwierdź przeprogramowanie reguł `actrlRule` / `show zoning-rule` na `Node 111..116`.'
        }
      ],
      cliTitles: [
        'Inspekcja podstawowych MO dzierżawcy, VRF, Bridge Domain, EPG i kontraktów w TEN-PRODUCTION (Simulated evidence)',
        'Sprawdzenie łańcucha filtrów kontraktów (vzBrCP/vzSubj/vzEntry), L3Out i operacyjnych endpointów (fvCEp) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` zwraca `fvCtx` `VRF-PROD` (`pcEnfPref: enforced`), `fvBD` `BD-WEB-101` (`unicastRoute: yes`, `unkMacUcastAct: proxy`), `fvAEPg` `EPG-WEB` z przypisanym `pcTag`, `vzEntry` (`TCP/8443` i `TCP/5432`), `l3extOut` `L3OUT-WAN-BGP` oraz operacyjne wpisy `fvCEp` z żywymi adresami MAC/IP.',
      comparisonTable: {
        title: 'Kluczowe klasy obiektów zarządzanych ACI: konfiguracyjne vs operacyjne',
        headers: ['Klasa MO', 'Rola w EuroForge ACI', 'Konfiguracyjna czy Operacyjna?', 'Główna relacja rodzic / dziecko'],
        rows: [
          ['`fvTenant` / `fvCtx` / `fvBD`', 'Izolacja dzierżawcy, trasowanie VRF, domena L2/bramy', 'Konfiguracyjna (`uni/tn-*`)', '`fvBD` zawiera `fvSubnet` i łączy się z `fvCtx` przez `fvRsCtx`'],
          ['`fvAp` / `fvAEPg`', 'Grupowanie aplikacji i strefa bezpieczeństwa (`pcTag`)', 'Konfiguracyjna (`uni/tn-*/ap-*`)', '`fvAEPg` łączy się z `fvBD` (`fvRsBd`) i kontraktami (`fvRsProv`/`fvRsCons`)'],
          ['`vzBrCP` / `vzSubj` / `vzFilter` / `vzEntry`', 'Kontrakt białej listy oraz reguły filtrów L2–L4', 'Konfiguracyjna (`uni/tn-*/brc-*`, `flt-*`)', '`vzBrCP` -> `vzSubj` -> `vzRsSubjFiltAtt` -> `vzFilter` -> `vzEntry`'],
          ['`l3extOut`', 'Zewnętrzna domena trasowana (BGP/OSPF/Static L3Out)', 'Konfiguracyjna (`uni/tn-*/out-*`)', 'Łączy się z `fvCtx` (`l3extRsEctx`) i zawiera `l3extInstP`'],
          ['`fvCEp` / `actrlRule`', 'Nauczone endpointy MAC/IP oraz reguły sprzętowe TCAM', 'Operacyjna (tylko odczyt)', '`fvCEp` pod `fvAEPg`; `actrlRule` na leaf `sys/actrl`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EPG-WEB i EPG-APP istnieją w AP-ERP-3TIER z podpiętym CON-WEB-TO-APP, ale ruch TCP/8443 jest zrzucany',
          causes: [
            '`CON-WEB-TO-APP` ma `scope="application-profile"` zamiast `context`, LUB `vzSubj` pomija `revFltPorts="yes"` (`stateful` ruch powrotny), LUB EPG należą do różnych VRF bez `global` scope.',
            'Albo `vzEntry` podaje `dFromPort="8443"`, lecz pomija `etherT="ip"` oraz `prot="tcp"`.'
          ],
          resolution: [
            'Sprawdź `moquery -c vzBrCP`, `vzSubj` i `vzEntry` dla `CON-WEB-TO-APP`, potwierdzając `scope="context"`, `revFltPorts="yes"`, `etherT="ip"`, `prot="tcp"`, `dFromPort="8443"`.',
            'Zweryfikuj `show zoning-rule` na `Node 111/112` dla pary `pcTag` `EPG-WEB` <-> `EPG-APP`, aby potwierdzić dwukierunkowe reguły TCAM.'
          ]
        },
        {
          symptom: 'Skrypt automatyzacji w Pythonie otrzymuje HTTP 400 „Cannot modify read-only MO” przy próbie bezpośredniego POST testowego endpointu do fvCEp',
          causes: [
            '`fvCEp` jest **operacyjnym** obiektem MO wypełnianym wyłącznie przez naukę endpointów na przełącznikach leaf (`EPM` -> `COOP` -> APIC) i nie przyjmuje zapisów konfiguracyjnych REST.',
            'Podobnie `actrlRule`, `faultInst` i `healthInst` nie mogą być tworzone ręcznie przez użytkownika.'
          ],
          resolution: [
            'Usuń `fvCEp` z deklaratywnych szablonów konfiguracji; konfiguruj `fvAEPg` + ścieżki statyczne (`fvRsPathAtt`) lub domeny VMM.',
            'Przed pisaniem skryptów sprawdzaj typ klasy (`Config` vs `Operational`) w Cisco APIC MIM Reference (`apicMimPicker`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź dokładny łańcuch zawierania od `fvTenant` aż po `vzEntry` oraz `fvSubnet` w Cisco ACI.',
          a: 'B1-B2: `fvSubnet` mieszka wewnątrz `fvBD` pod `fvTenant`, natomiast `vzEntry` znajduje się w `vzFilter` wskazywanym przez `vzSubj` wewnątrz `vzBrCP` pod `fvTenant`. Szczegóły Senior: Pod `uni/tn-TEN-PRODUCTION` sieć dzieli się na `fvCtx` (`VRF-PROD`) i `fvBD` (`BD-WEB-101` zawierający `fvSubnet` `10.101.1.1/24` oraz `fvRsCtx`). Polityka zawiera `fvAp` (`AP-ERP-3TIER` -> `fvAEPg` `EPG-WEB`) i `vzBrCP` (`CON-WEB-TO-APP` -> `vzSubj` -> `vzRsSubjFiltAtt` -> `vzFilter` -> `vzEntry` `TCP/8443`). Warto podkreślić, że `vzFilter` jest sąsiadem `vzBrCP` bezpośrednio pod `fvTenant` (`flt-<name>`), a `vzSubj` tylko się do niego odwołuje. Pytanie uzupełniające: Dlaczego `vzFilter` jest wielokrotnego użytku? Umieszczenie pod `fvTenant` (lub `common`) pozwala wielu kontraktom `vzBrCP` korzystać ze wspólnego filtra.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `BD-WEB-101` wymaga `fvSubnet` `scope="public"`, podczas gdy `BD-DB-103` używa `scope="private"` w EuroForge `TEN-PRODUCTION`?',
          a: 'B1-B2: `public` zezwala na rozgłaszanie podsieci Bridge Domain na zewnątrz przez L3Out `L3OUT-WAN-BGP`, natomiast `private` ogranicza ją ściśle do wnętrza VRF. Szczegóły Senior: Ustawienie `scope="public"` (`Advertised Externally`) na `fvSubnet` w `BD-WEB-101` (`10.101.1.1/24`) pozwala `ALPHA-BL-105/106` wyeksportować prefiks po eBGP `L3OUT-WAN-BGP` (przy obecności kontraktu lub powiązania BD z L3Out). Z kolei `BD-DB-103` (`10.103.1.1/24`) pozostaje `private`, aby adresy baz danych nigdy nie wyciekły do WAN. Pytanie uzupełniające: Co uruchamia trzecia flaga podsieci, `shared` (`Shared Between VRFs`)? Przeciek tras między VRF w parze z kontraktem `global` lub `tenant` (jak w `TEN-SHARED`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaka jest różnica między Configuration MO a Operational MO w drzewie MIT i jak wpływa na kopie zapasowe oraz automatyzację?',
          a: 'B1-B2: Konfiguracyjne MO przechowują intencję administratora, podlegają edycji i kopiom zapasowym, natomiast operacyjne MO są tworzone przez fabrykę wyłącznie do odczytu. Szczegóły Senior: Klasy takie jak `fvTenant`, `fvCtx`, `fvBD`, `fvAEPg`, `vzBrCP` i `l3extOut` to obiekty konfiguracyjne w `uni` — APIC je utrwala, backupuje (`configExportP`) i wypycha na przełączniki. Klasy `fvCEp`, `faultInst`, `healthInst`, `topSystem` oraz `actrlRule` są operacyjne: nie trafiają do backupu i odrzucają zapisy REST `POST`/`DELETE`. Pytanie uzupełniające: Jak wyczyścić nieaktualny wpis IP w `fvCEp`? Wyczyścić endpoint na leaf (`clear system internal epm endpoint ...`), a nie kasować `fvCEp` przez REST.',
          difficulty: 'Senior'
        },
        {
          q: 'Lider zespołu prosi o migrację `TEN-PRODUCTION` z klasycznych `fvAEPg` na `fvESg` (Endpoint Security Groups) w APIC 6.0(x). Jakie sprawdzenia wydania i architektury musisz wykonać najpierw?',
          a: 'B1-B2: Sprawdź ograniczenia zgodności ESG w APIC 6.0(x) względem L3Out, kontraktów i VMM przed migracją, ponieważ ESG nie łączą się dowolnie z każdą starszą konstrukcją EPG. Szczegóły Senior: Choć `fvESg` upraszczają klasyfikację dzięki odseparowaniu grup bezpieczeństwa od Bridge Domain (selektory IP/MAC/tagów w `fvCtx`), Cisco APIC `6.0(x)` dokumentuje konkretne **ograniczenia zależne od wydania** (reguły na poziomie VRF, shared services, zastrzeżenia Service Graph PBR, granice EPG-to-ESG). Przeprowadź pilotaż w `TEN-DEVELOPMENT` (`VRF-DEV`), sprawdź release notes `6.0(x)` dla używanego sprzętu (`EX/FX3/GX`) i unikaj doraźnego mieszania `fvAEPg` z `fvESg` w `VRF-PROD`. Pytanie uzupełniające: Gdzie w MIT umieszczane są `fvESg`? Wewnątrz `fvAp` pod `fvTenant`, lecz z dowiązaniem do `fvCtx` (`fvRsScope`) zamiast `fvBD`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Prześledzenie TEN-PRODUCTION przez bazowe MO konfiguracyjne i operacyjne na leaf',
        objectives: [
          'Odpytać wszystkie dziesięć bazowych klas konfiguracyjnych (`fvTenant` .. `l3extOut`) dla `TEN-PRODUCTION`.',
          'Zweryfikować kompilację `fvAEPg` `pcTag` do lokalnych obiektów operacyjnych `actrlRule` i `fvCEp`.'
        ],
        steps: [
          'Odpytaj `uni/tn-TEN-PRODUCTION` (z filtrami klasowymi), mapując `VRF-PROD`, `BD-WEB-101`, `EPG-WEB`, `CON-WEB-TO-APP` i `L3OUT-WAN-BGP`.',
          'Porównaj wartości `pcTag` dla `EPG-WEB` i `EPG-APP` z wynikiem `show zoning-rule` / `actrlRule` na `Node 111`.',
          'Potwierdź, że wpisy `fvCEp` pod `EPG-WEB` odzwierciedlają dynamicznie nauczone adresy MAC/IP.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. aci5d3-apic-gui-to-api-visore
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-gui-to-api-visore',
    {
      title: 'Перехід від обʼєктів APIC GUI до браузера обʼєктів Visore та CLI-перевірки через moquery',
      designBrief:
        'Побудуйте місток між діями в APIC GUI та програмною інженерією ACI за допомогою API Inspector, вбудованого браузера Visore (/visore.html) і точних фільтрів moquery на APIC та leaf.',
      overview:
        'Кожен клік у Cisco APIC GUI — це буквально REST API виклик до MIT, тож сам GUI є найшвидшим помічником для автоматизації та глибокої діагностики. Поєднуючи **API Inspector** (перехоплення живих `GET`/`POST` транзакцій GUI), **`Visore`** (`https://<apic-ip>/visore.html`, вбудований браузер MIT лише для читання) та **`moquery`** в оболонках APIC і комутаторів, досвідчений інженер перетворює будь-який екран `TEN-PRODUCTION` на точні класи MO, `dn` і фільтри властивостей.',
      keyConcepts: [
        {
          term: 'API Inspector (перехоплення GUI-у-REST у реальному часі)',
          detail: 'Увімкнення **Show API Inspector** у меню користувача APIC відкриває вікно трасування всіх URI (`GET` / `POST`), методів HTTP і точних JSON-пакетів при натисканні **Submit**. Очищений від метаданих JSON готовий до негайної автоматизації.'
        },
        {
          term: 'Браузер керованих обʼєктів Visore (/visore.html)',
          detail: '`Visore` (`https://10.250.0.11/visore.html`) надає інтерактивний переглядач усього MIT у межах вашої сесії APIC. Можна шукати за **Class** (`fvAEPg`, `faultInst`) чи **DN**, фільтрувати властивості (`name=="EPG-WEB"`), переходити до **Children (`>`)** чи **Parent (`<`)** і бачити сирий JSON/XML.'
        },
        {
          term: 'Синтаксис CLI moquery (-c Class, -d DN, -f Filter, -x Query Args)',
          detail: '`moquery` виконує REST-запити з SSH-оболонки (`APIC-ALPHA-01` або leaf/spine): `-c <class>` шукає за класом, `-d <dn>` — за точним DN, `-f` задає фільтр із крапковою нотацією (`\'fv.AEPg.name=="EPG-WEB"\'`), а `-x` передає параметри на кшталт `rsp-subtree=children`.'
        },
        {
          term: 'Межа між moquery на кластері APIC і локальним moquery на комутаторі',
          detail: '`moquery` на **APIC** опитує розподілений кластерний MIT (`uni` + агрегована `topology`). `moquery` на **Leaf** (`Node 111`) опитує лише локальний `policyelem` і стан ASIC (`actrlRule`, `epmMacEp`, `ethpmPhysIf`) — критично для перевірки фактичної компіляції політики на комутаторі.'
        }
      ],
      architectureDetails: [
        {
          title: 'Робочий цикл EuroForge: GUI -> API Inspector -> Visore -> moquery',
          detail:
            'Чотирикроковий цикл зворотного інжинірингу обʼєктів:\n```\n  [1] APIC GUI Screen (e.g. Create CON-WEB-TO-APP) + API Inspector ON\n         |\n         v  Captures exact POST URI & JSON payload\n  [2] Visore (/visore.html) -> Verify Class/Properties/Children (< Parent / > Children)\n         |\n         v  Confirm exact MO relationships & operational state\n  [3] APIC moquery (-c / -d / -f) -> Scriptable CLI verification\n         |\n         v  Cross-check switch hardware compilation\n  [4] Leaf Node 111 moquery / show commands -> Confirm ASIC programming\n```'
        },
        {
          title: 'Точність операторів фільтрації moquery (==, !=, *, !*)',
          detail:
            '`moquery -f` вимагає крапкову нотацію MIM (`fv.AEPg.name`, а НЕ `fvAEPg.name`!) в одинарних лапках: `==` (точний збіг), `!=` (не дорівнює), `*` (підрядок/шаблон, наприклад `fv.AEPg.dn*"TEN-PRODUCTION"`) і `!*` (не містить). Пропуск крапки після пакета (`fv.`) — найчастіша помилка синтаксису `moquery`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: враховуйте видимість RBAC Security Domain (`Visore` та `moquery` показують лише MO, доступні вашому `aaaDomain`) і обмежуйте широкі запити фільтрами `-f` чи `page-size`. Операційний ризик: невідфільтрований `moquery -c fvCEp` або `actrlRule` із `-x rsp-subtree=full` на великих фабриках навантажує CPU `nginx`/сервісів APIC і призводить до таймаутів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: самі інструменти `API Inspector`, `Visore` та `moquery` є безпечними для читання. Проте перед повторним надсиланням захопленого **API Inspector** JSON-тіла через `POST` у продакшен приберіть службові поля (`modTs`), перевірте `dn` і зробіть передзмінний `configSnapshot`.'
        }
      ],
      cliTitles: [
        'Трансляція екранів GUI у фільтровані запити moquery на APIC-ALPHA-01 (Simulated evidence)',
        'Перевірка компіляції політик APIC безпосередньо в локальному MIT на Leaf Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvAEPg -f \'fv.AEPg.dn*"TEN-PRODUCTION"\'` повертає `EPG-WEB`, `EPG-APP`, `EPG-DB` та `EPG-ERP-MFG` із їхніми `pcTag` і `scope`; `moquery -c actrlRule` на `Node 111` підтверджує скомпільовані правила для `VRF-PROD`, а `icurl` віддає чистий JSON від локального REST API.',
      comparisonTable: {
        title: 'Інструменти інспекції ACI: GUI проти API Inspector, Visore і moquery',
        headers: ['Інструмент', 'Інтерфейс доступу', 'Головна перевага', 'Обмеження / Застереження'],
        rows: [
          ['APIC GUI', 'HTTPS веб-браузер', 'Візуальна топологія, майстри, дерева залежностей', 'Приховує сирі імена класів MO та `rn`/`dn`'],
          ['API Inspector', 'Оверлей у меню користувача GUI', 'Фіксує точні живі JSON/XML `POST` запити при submit', 'Захоплює шум фонових `GET` без фільтрації/паузи'],
          ['Visore (`/visore.html`)', 'HTTPS браузер (`/visore.html`)', 'Інтерактивна навігація parent/child MIT і сирий JSON/XML', 'Суворо для читання; не може вносити зміни'],
          ['`moquery` (APIC / Leaf)', 'SSH CLI (`APIC` або `Leaf`)', 'Швидкі фільтровані запити та перевірка локального ASIC MIT', 'Вимагає крапковий запис `package.Class.prop` у `-f`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Команда moquery -c fvAEPg -f \'fvAEPg.name=="EPG-WEB"\' завершується помилкою синтаксису або невідомої властивості',
          causes: [
            'У фільтрі `-f` пропущено крапку між назвою пакета і класу (`fvAEPg.name` замість `fv.AEPg.name`).',
            'Або вираз не обгорнуто в одинарні лапки, через що Bash обрізав внутрішні подвійні лапки.'
          ],
          resolution: [
            'Використовуйте точну нотацію `package.Class.property` в одинарних лапках: `moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-WEB"\'`.',
            'Звірте точні назви полів через `moquery -c fvAEPg` на одному обʼєкті або у `Visore`.'
          ]
        },
        {
          symptom: 'Visore показує існування EPG-WEB у MIT APIC, але на Node 111 відсутні VLAN або zoning-rule для EPG-WEB',
          causes: [
            '`EPG-WEB` існує в `uni`, але не має валідного `fvRsDomAtt` (привʼязки Domain) або `fvRsPathAtt` / VMM на `Node 111` — тому APIC не розгорнув `policyelem` на `Node 111` (або розгортання заблоковано помилкою `F0467`).',
            'Перевірка лише `Visore` на APIC не показує локальний стан комутатора.'
          ],
          resolution: [
            'Перегляньте дочірні `fvRsDomAtt` і `fvRsPathAtt` у `EPG-WEB` через `Visore` та `faultInst` на помилки деплою.',
            'Підключіться по SSH до `Node 111` і перевірте `moquery -c vlanCktEp` та `show vlan extended` після виправлення домену/шляху.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як швидко дізнатися точний JSON-пакет і клас MO, щоб автоматизувати дію, яку ви вмієте робити лише в APIC GUI?',
          a: 'B1-B2: Увімкніть **API Inspector** в APIC GUI перед натисканням Submit — він покаже точний URL REST і JSON-тіло від браузера. Деталі Senior: API Inspector фіксує всі транзакції `GET` і `POST` у реальному часі. Поставте журнал на паузу одразу після підтвердження дії в GUI (наприклад, створення `BD-WEB-101`), скопіюйте JSON, приберіть службові поля на кшталт `status` чи міток часу і звірте повʼязані `fvRs*` у `Visore` (`/visore.html`). Уточнення: Що варто видалити з перехопленого JSON перед збереженням у Git? Сесійні cookie, `modTs` і тимчасові паролі.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому різниця між виконанням `moquery` на `APIC-ALPHA-01` і виконанням `moquery` на leaf `Node 111`?',
          a: 'B1-B2: На APIC ви опитуєте кластерну базу політик, а на leaf — лише те, що реально скомпільовано й працює на цьому комутаторі. Деталі Senior: `moquery` на APIC читає розподілений MIT контролера (`uni/tn-TEN-PRODUCTION`, кластерні `faultInst`, `fabricNode`). `moquery` на leaf перевіряє локальний `policyelem` і апаратно-операційний стан (`actrlRule` у TCAM, `epmMacEp` локальних ендпоінтів, `vlanCktEp` виділених PI VLAN). Зіставлення APIC і Leaf миттєво виявляє, чи це невідправлена політика APIC, чи збій на самому комутаторі. Уточнення: Чи працює `moquery` на spine? Так — на спайнах локальний MIT містить `coopEp`, `isisAdjacency` та `topSystem`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `moquery -c fvAEPg -f \'fvAEPg.name=="EPG-WEB"\'` видає помилку, і який синтаксис правильний?',
          a: 'B1-B2: Фільтри `moquery` вимагають крапку між назвою пакета та класу (`fv.AEPg.name`), на відміну від параметра `-c` (`fvAEPg`). Деталі Senior: У схемі MIM `fvAEPg` належить до пакета `fv` і класу `AEPg`. Тоді як `-c` приймає злитий CamelCase (`fvAEPg`), парсер виразу `-f` вимагає `package.Class.property` (`\'fv.AEPg.name=="EPG-WEB"\'`), а одинарні лапки навколо всього аргументу `-f` не дають Bash зрізати подвійні лапки. Уточнення: Як шукати частковий збіг у `-f`? За допомогою оператора `*`, наприклад `\'fv.AEPg.dn*"TEN-PRODUCTION"\'`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому необережне використання `Visore` та `moquery` може нашкодити великому 100-leaf продакшен-кластеру APIC?',
          a: 'B1-B2: Нефільтровані запити на масивні класи з `rsp-subtree=full` змушують APIC серіалізувати величезні дерева, спричиняючи навантаження на CPU і таймаути. Деталі Senior: Виконання `moquery -c fvCEp -x rsp-subtree=full` чи запит `faultRecord`/`aaaModLR` без `query-target-filter` або `page-size` витягує десятки тисяч MO крізь шарди через `nginx`/`policymgr`. Правильна практика — звуження через `-d <dn>`, жорсткі фільтри `-f`, `rsp-subtree=children` замість `full` і пагінація (`page=0 page-size=50`). Уточнення: Якою утилітою робити швидкі локальні JSON-запити безпосередньо на APIC? `icurl` до `http://127.0.0.1:7777/api/...` (за доступності локального loopback-інтерфейсу).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зворотне проєктування змін GUI через API Inspector, Visore та moquery',
        objectives: [
          'Перехопити валідний JSON-пакет створення `vzFilter`/`vzEntry` за допомогою API Inspector.',
          'Обійти звʼязки батько/дитина у `Visore` й підтвердити запитами `moquery`.'
        ],
        steps: [
          'Увімкніть **API Inspector** в APIC GUI, створіть тестовий фільтр у `TEN-DEVELOPMENT` і перегляньте перехоплений `POST` URI та JSON.',
          'Відкрийте `https://10.250.0.11/visore.html`, знайдіть клас `vzFilter`, перейдіть до дочірнього `vzEntry` (`>`) та звірте імена полів.',
          'Виконайте `moquery -c vzFilter -f \'vz.Filter.dn*"TEN-DEVELOPMENT"\' -x rsp-subtree=children` і порівняйте з Visore.'
        ]
      }
    },
    {
      title: 'Przejście z obiektów APIC GUI do przeglądarki Visore i weryfikacji CLI przez moquery',
      designBrief:
        'Połącz pracę w APIC GUI z inżynierią programistyczną ACI, wykorzystując API Inspector, wbudowaną przeglądarkę obiektów Visore (/visore.html) oraz precyzyjne filtry moquery na APIC i przełącznikach leaf.',
      overview:
        'Każde kliknięcie w Cisco APIC GUI jest dosłownie wywołaniem REST API na drzewie MIT — dzięki czemu samo GUI jest najszybszym nauczycielem automatyzacji i diagnostyki. Łącząc **API Inspector** (przechwytywanie na żywo transakcji `GET`/`POST` z GUI), **`Visore`** (`https://<apic-ip>/visore.html`, wbudowaną przeglądarkę MIT tylko do odczytu) oraz **`moquery`** w powłoce APIC i przełączników, starszy inżynier przekłada dowolny ekran `TEN-PRODUCTION` na dokładne klasy MO, `dn` i filtry.',
      keyConcepts: [
        {
          term: 'API Inspector (inżynieria wsteczna GUI-do-REST na żywo)',
          detail: 'Włączenie **Show API Inspector** w menu użytkownika APIC otwiera okno rejestrujące każdy adres URI (`GET` / `POST`), metodę HTTP i dokładny ładunek JSON generowany przy kliknięciu **Submit**. Po oczyszczeniu z metadanych JSON jest gotowy do automatyzacji.'
        },
        {
          term: 'Przeglądarka obiektów zarządzanych Visore (/visore.html)',
          detail: '`Visore` (`https://10.250.0.11/visore.html`) udostępnia interaktywną eksplorację całego MIT w ramach sesji APIC. Umożliwia wyszukiwanie po **Class** (`fvAEPg`, `faultInst`) lub **DN**, filtrowanie (`name=="EPG-WEB"`), przechodzenie do **Children (`>`)** lub **Parent (`<`)** oraz podgląd surowego JSON/XML.'
        },
        {
          term: 'Składnia CLI moquery (-c Class, -d DN, -f Filter, -x Query Args)',
          detail: '`moquery` opakowuje zapytania REST w sesji SSH (`APIC-ALPHA-01` lub leaf/spine): `-c <class>` szuka po klasie, `-d <dn>` po dokładnym DN, `-f` stosuje filtr w notacji kropkowej (`\'fv.AEPg.name=="EPG-WEB"\'`), a `-x` przekazuje parametry takie jak `rsp-subtree=children`.'
        },
        {
          term: 'Granica między moquery na klastrze APIC a lokalnym moquery na leaf',
          detail: '`moquery` na **APIC** odpytuje rozproszony klaster MIT (`uni` + zagregowana `topology`). `moquery` na **Leaf** (`Node 111`) odpytuje wyłącznie lokalny `policyelem` i stan sprzętowy (`actrlRule`, `epmMacEp`, `ethpmPhysIf`) — niezbędne, by sprawdzić faktyczną kompilację polityki na przełączniku.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ pracy EuroForge: GUI -> API Inspector -> Visore -> moquery',
          detail:
            'Czteroetapowa pętla inżynierii wstecznej obiektów:\n```\n  [1] APIC GUI Screen (e.g. Create CON-WEB-TO-APP) + API Inspector ON\n         |\n         v  Captures exact POST URI & JSON payload\n  [2] Visore (/visore.html) -> Verify Class/Properties/Children (< Parent / > Children)\n         |\n         v  Confirm exact MO relationships & operational state\n  [3] APIC moquery (-c / -d / -f) -> Scriptable CLI verification\n         |\n         v  Cross-check switch hardware compilation\n  [4] Leaf Node 111 moquery / show commands -> Confirm ASIC programming\n```'
        },
        {
          title: 'Precyzja operatorów filtrowania moquery (==, !=, *, !*)',
          detail:
            '`moquery -f` używa notacji kropkowej MIM (`fv.AEPg.name`, a NIE `fvAEPg.name`!) w pojedynczych cudzysłowach: `==` (dokładne dopasowanie), `!=` (różne od), `*` (dopasowanie podciągu, np. `fv.AEPg.dn*"TEN-PRODUCTION"`) oraz `!*` (nie zawiera). Pominięcie kropki po nazwie pakietu (`fv.`) to najczęstszy błąd składniowy `moquery`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: respektuj widoczność RBAC Security Domain (`Visore` i `moquery` pokazują tylko MO dostępne dla Twojego `aaaDomain`) i ograniczaj szerokie zapytania filtrami `-f` lub `page-size`. Ryzyko operacyjne: niefiltrowany `moquery -c fvCEp` lub `actrlRule` z `-x rsp-subtree=full` w dużych fabrykach obciąża CPU `nginx`/usług APIC i powoduje timeouty.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: same narzędzia `API Inspector`, `Visore` i `moquery` działają w trybie tylko do odczytu i nie modyfikują MIT. Przed ponownym wysłaniem przechwyconego przez **API Inspector** ładunku JSON metodą `POST` w produkcji usuń pola tylko do odczytu (`modTs`), zweryfikuj ścieżki `dn` i wykonaj migawkę `configSnapshot`.'
        }
      ],
      cliTitles: [
        'Tłumaczenie widoków GUI na filtrowane zapytania moquery na APIC-ALPHA-01 (Simulated evidence)',
        'Weryfikacja kompilacji polityk APIC bezpośrednio w lokalnym MIT na Leaf Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvAEPg -f \'fv.AEPg.dn*"TEN-PRODUCTION"\'` zwraca `EPG-WEB`, `EPG-APP`, `EPG-DB` i `EPG-ERP-MFG` z przypisanymi `pcTag` i `scope`; `moquery -c actrlRule` na `Node 111` potwierdza skompilowane reguły dla `VRF-PROD`, a `icurl` zwraca czysty JSON z lokalnego endpointu REST.',
      comparisonTable: {
        title: 'Narzędzia inspekcji ACI: GUI vs API Inspector vs Visore vs moquery',
        headers: ['Narzędzie', 'Interfejs dostępu', 'Główna zaleta', 'Ograniczenie / Zastrzeżenie'],
        rows: [
          ['APIC GUI', 'Przeglądarka HTTPS', 'Wizualna topologia, kreatory, drzewa zależności', 'Ukrywa surowe nazwy klas MO oraz `rn`/`dn`'],
          ['API Inspector', 'Nakładka z menu użytkownika GUI', 'Przechwytuje dokładne żądania `POST` JSON/XML przy zapisie', 'Rejestruje szum odpytywań `GET` bez pauzy/filtrowania'],
          ['Visore (`/visore.html`)', 'Przeglądarka HTTPS (`/visore.html`)', 'Interaktywna nawigacja parent/child MIT i surowy JSON/XML', 'Wyłącznie do odczytu; nie pozwala wysyłać zmian'],
          ['`moquery` (APIC / Leaf)', 'SSH CLI (`APIC` lub `Leaf`)', 'Szybkie filtrowane zapytania i inspekcja lokalnego MIT ASIC', 'Wymaga notacji kropkowej `package.Class.prop` w `-f`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Polecenie moquery -c fvAEPg -f \'fvAEPg.name=="EPG-WEB"\' kończy się błędem składni lub nieznanej właściwości',
          causes: [
            'W filtrze `-f` pominięto kropkę oddzielającą pakiet i klasę (`fvAEPg.name` zamiast `fv.AEPg.name`).',
            'Lub wyrażenie nie zostało ujęte w pojedyncze cudzysłowy, przez co Bash usunął wewnętrzne cudzysłowy.'
          ],
          resolution: [
            'Użyj dokładnej notacji `package.Class.property` w pojedynczych cudzysłowach: `moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-WEB"\'`.',
            'Zweryfikuj nazwy atrybutów przez `moquery -c fvAEPg` na przykładowym obiekcie albo w `Visore`.'
          ]
        },
        {
          symptom: 'Visore pokazuje EPG-WEB w MIT na APIC, lecz Node 111 nie ma przydzielonego VLAN ani zoning-rule dla EPG-WEB',
          causes: [
            '`EPG-WEB` istnieje w `uni`, ale brakuje mu poprawnego `fvRsDomAtt` (powiązania Domain) lub `fvRsPathAtt` / VMM kierującego na `Node 111` — więc APIC nie wypchnął `policyelem` na `Node 111` (lub wdrożenie zablokował błąd `F0467`).',
            'Sprawdzanie samego `Visore` na APIC nie ujawnia lokalnego stanu przełącznika.'
          ],
          resolution: [
            'Sprawdź podrzędne `fvRsDomAtt` i `fvRsPathAtt` w `EPG-WEB` w `Visore` oraz `faultInst` pod kątem błędów wdrożenia.',
            'Zaloguj się przez SSH na `Node 111` i potwierdź `moquery -c vlanCktEp` oraz `show vlan extended` po naprawieniu domeny/ścieżki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak szybko poznać dokładny ładunek JSON i klasę MO potrzebną do zautomatyzowania operacji, którą umiesz wykonać tylko w APIC GUI?',
          a: 'B1-B2: Włącz **API Inspector** w APIC GUI przed kliknięciem Submit — pokaże on dokładny URL REST oraz treść JSON wysłaną przez przeglądarkę. Szczegóły Senior: API Inspector przechwytuje każdą transakcję `GET` i `POST` w czasie rzeczywistym. Wstrzymaj log natychmiast po zatwierdzeniu akcji w GUI (np. utworzenia `BD-WEB-101`), skopiuj JSON, usuń pola wykonawcze takie jak `status` czy znaczniki czasu i sprawdź powiązane dzieci `fvRs*` w `Visore` (`/visore.html`). Pytanie uzupełniające: Co należy usunąć z przechwyconego JSON przed zapisaniem w Git? Ciasteczka sesji, `modTs` oraz zahardkodowane hasła.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica między uruchomieniem `moquery` na `APIC-ALPHA-01` a uruchomieniem `moquery` na przełączniku leaf `Node 111`?',
          a: 'B1-B2: Na APIC odpytujesz klastrową bazę polityk, natomiast na leaf sprawdzasz wyłącznie to, co faktycznie zostało skompilowane i działa na tym przełączniku. Szczegóły Senior: `moquery` na APIC czyta rozproszony MIT kontrolera (`uni/tn-TEN-PRODUCTION`, klastrowe `faultInst`, `fabricNode`). `moquery` na leaf bada lokalny `policyelem` i stan sprzętowo-protokołowy (`actrlRule` w TCAM, `epmMacEp` lokalnej tablicy endpointów, `vlanCktEp` przydzielonych PI VLAN). Porównanie obu natychmiast wskazuje, czy problemem jest brak wysyłki polityki z APIC, czy usterka na przełączniku. Pytanie uzupełniające: Czy `moquery` działa również na spine? Tak — przełączniki spine udostępniają lokalnie `coopEp`, `isisAdjacency` i `topSystem`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `moquery -c fvAEPg -f \'fvAEPg.name=="EPG-WEB"\'` kończy się błędem i jaka jest poprawna składnia filtra?',
          a: 'B1-B2: Filtry `moquery` wymagają kropki między nazwą pakietu i klasy (`fv.AEPg.name`), w przeciwieństwie do parametru `-c` (`fvAEPg`). Szczegóły Senior: W schemacie MIM klasa `fvAEPg` należy do pakietu `fv` i klasy `AEPg`. O ile `-c` przyjmuje złączony zapis CamelCase (`fvAEPg`), parser filtra `-f` wymaga `package.Class.property` (`\'fv.AEPg.name=="EPG-WEB"\'`), a pojedyncze cudzysłowy wokół całego warunku `-f` chronią wewnętrzne cudzysłowy przed powłoką Bash. Pytanie uzupełniające: Jak dopasować fragment tekstu w `-f`? Użyj operatora `*`, np. `\'fv.AEPg.dn*"TEN-PRODUCTION"\'`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nieostrożne używanie `Visore` i `moquery` na obciążonym 100-przełącznikowym klastrze APIC bywa niebezpieczne?',
          a: 'B1-B2: Niefiltrowane zapytania o ogromne klasy z `rsp-subtree=full` zmuszają APIC do serializacji wielkich drzew, obciążając CPU i wywołując timeouty. Szczegóły Senior: Uruchomienie `moquery -c fvCEp -x rsp-subtree=full` albo odpytanie `faultRecord`/`aaaModLR` bez `query-target-filter` czy `page-size` pobiera dziesiątki tysięcy obiektów z rozproszonych shardów przez `nginx`/`policymgr`. Dobra praktyka to zawężanie przez `-d <dn>`, precyzyjne filtry `-f`, `rsp-subtree=children` zamiast `full` oraz stronicowanie (`page=0 page-size=50`). Pytanie uzupełniające: Jakiego narzędzia użyć lokalnie na APIC do szybkich zapytań JSON? `icurl` pod `http://127.0.0.1:7777/api/...` (gdy lokalny interfejs loopback jest dostępny).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Inżynieria wsteczna zmian GUI przy użyciu API Inspector, Visore i moquery',
        objectives: [
          'Przechwycić poprawny ładunek JSON tworzenia `vzFilter`/`vzEntry` za pomocą API Inspector.',
          'Przemierzyć relacje rodzic/dziecko w `Visore` i potwierdzić zapytaniami `moquery`.'
        ],
        steps: [
          'Włącz **API Inspector** w APIC GUI, utwórz testowy filtr w `TEN-DEVELOPMENT` i przeanalizuj przechwycony URI `POST` oraz treść JSON.',
          'Otwórz `https://10.250.0.11/visore.html`, wyszukaj klasę `vzFilter`, przejdź do dziecka `vzEntry` (`>`) i sprawdź dokładne nazwy pól.',
          'Uruchom `moquery -c vzFilter -f \'vz.Filter.dn*"TEN-DEVELOPMENT"\' -x rsp-subtree=children` i porównaj z Visore.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. aci5d3-apic-rest-api-fundamentals
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-apic-rest-api-fundamentals',
    {
      title: 'APIC REST API (aaaLogin, JSON/XML-пакети, rsp-subtree, query-target-filter, пагінація та межі ідемпотентності)',
      designBrief:
        'Побудуйте надійну автоматизацію APIC 6.0(x) REST API для EuroForge DC-ALPHA: керування токенами aaaLogin/aaaRefresh, маршрутизація за суфіксом .json/.xml, фільтрація query-target/rsp-subtree, пагінація та межі ідемпотентності й видалення.',
      overview:
        'Cisco APIC відкриває весь MIT через **декларативний REST API** з підтримкою **JSON** і **XML**, де GUI, Ansible `cisco.aci`, Terraform і `NDO-CLUSTER-01` працюють як REST-клієнти. Кожна сесія автентифікується через **`POST /api/aaaLogin.json`** (отримуючи `APIC-cookie` з оновленням через `aaaRefresh`), обирає формат виключно за **суфіксом URI (`.json` або `.xml`)** замість заголовків `Accept`, і обмежує відповіді параметрами **`query-target`**, **`rsp-subtree`**, **`query-target-filter`** та **`page`/`page-size`**. Критично розрізняти **атомарну ідемпотентність `POST`** і **ризики каскадного видалення**.',
      keyConcepts: [
        {
          term: 'Токени сесії aaaLogin, aaaRefresh та ліміти частоти/таймауту',
          detail: 'Запит `POST /api/aaaLogin.json` із `{"aaaUser":{"attributes":{"name":"...","pwd":"..."}}}` повертає криптографічний `token` (`Set-Cookie: APIC-cookie=...`) на час `refreshTimeoutSeconds` (`pkiWebTokenData`). Довгі скрипти викликають `GET /api/aaaRefresh.json` до завершення терміну замість повторних `aaaLogin` на кожній ітерації.'
        },
        {
          term: 'Серіалізація за суфіксом URI (.json / .xml) та /api/mo проти /api/class',
          detail: 'Рушій REST APIC обирає формат виключно за розширенням URI (`.json` або `.xml`), ігноруючи HTTP `Accept`. Запити адресують або **`/api/mo/<dn>.json`** (один конкретний DN), або **`/api/class/<class>.json`** (усі екземпляри класу MO, наприклад `/api/class/fvAEPg.json`).'
        },
        {
          term: 'Модифікатори запитів (query-target, rsp-subtree, query-target-filter, order-by, page)',
          detail: '`query-target=self|children|subtree` задає глибину вибірки; `rsp-subtree=no|children|full` — глибину вкладених дітей у відповіді; `query-target-filter` фільтрує на сервері; `order-by=...&page=0&page-size=100` запобігає вичерпанню памʼяті на великих таблицях `aaaModLR`/`fvCEp`.'
        },
        {
          term: 'Ідемпотентність POST та межі видалення дітей (status="deleted")',
          detail: 'Надсилання `POST` піддерева (`status="created,modified"` або без `status`) є **ідемпотентним і атомарним**: повторний `POST` для `fvBD` не чіпає сусідніх непереданих дітей. Видалення потребує `DELETE /api/mo/<dn>.json` або явного `"status": "deleted"` на цільовому дочірньому MO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Життєвий цикл запиту APIC REST API та конвеєр фільтрації',
          detail:
            'Програмний робочий потік REST:\n```\n  [1] POST /api/aaaLogin.json ---> Receive APIC-cookie token (+ aaaRefresh loop)\n         |\n  [2] Read / Audit: GET /api/mo/uni/tn-TEN-PRODUCTION.json?\n         query-target=subtree&target-subtree-class=fvAEPg&rsp-subtree=children\n         |\n  [3] Mutate (Atomic & Idempotent): POST /api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER.json\n         Body: {"fvAEPg":{"attributes":{"name":"EPG-WEB"},"children":[...]}}\n         |\n  [4] Cleanup: POST /api/aaaLogout.json (prevents stale session accumulation)\n```'
        },
        {
          title: 'Чому важливий POST на вузький батьківський DN замість кореня uni',
          detail:
            'Хоча `POST /api/mo/uni.json` із повним вкладеним `fvTenant` працює, націлювання `POST` на найвужчий батьківський DN (`/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB.json`) підвищує читабельність, зменшує ризик помилкового `status="deleted"` і коректно проходить перевірки `aaaDomain` для вузьких ролей (`DOM-DEV`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевіряйте сертифікати HTTPS за корпоративним CA `pkiTP`, використовуйте виділений обліковий запис RBAC і завжди завершуйте сесію `aaaLogout`. Операційний ризик: скрипт, що викликає `aaaLogin` на кожен запит (сотні входів за хвилину), перевантажує TACACS+ на ISE та ліміти сесій `nginx`, а `status="deleted"` на рівні `fvTenant` чи `fvAp` миттєво видаляє всі вкладені обʼєкти.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед тим як CI/CD конвеєр змінює `TEN-PRODUCTION`, виконайте `GET /api/mo/<target-dn>.json?rsp-subtree=full` (або запустіть `configExportP` snapshot) і збережіть передзмінний JSON у CI/CD-артефакт. Якщо валідація провалюється, надішліть `POST` зі збереженого JSON (або `status="deleted"` для нових обʼєктів) і перевірте чистоту `healthInst`/`faultInst`.'
        }
      ],
      cliTitles: [
        'Автентифікація (aaaLogin), фільтрований запит EPG із пагінацією через curl (Simulated evidence)',
        'Ідемпотентний JSON POST для привʼязки EPG до контракту та чистий вихід із сесії (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `aaaLogin.json` повертає HTTP `200` з `token` і `refreshTimeoutSeconds`; фільтрований `fvAEPg.json` повертає пагіновані JSON-обʼєкти лише для `TEN-PRODUCTION` із дочірніми привʼязками; ідемпотентний `POST` повертає HTTP `200` (`"imdata": []`) без зміни сусідніх обʼєктів; `aaaLogout.json` закриває сесію.',
      comparisonTable: {
        title: 'Параметри запитів APIC REST та семантика транзакцій',
        headers: ['Конструкція / Параметр REST', 'Поведінка та допустимі значення', 'Вплив на продуктивність / стан APIC', 'Типова помилка в продакшені'],
        rows: [
          ['Розширення URI (`.json` / `.xml`)', 'Обирає парсер і серіалізатор JSON або XML', 'Обовʼязково в кожному `/api/` URI', 'Покладання на `Accept: application/json` без `.json`'],
          ['`query-target`', '`self` (типово), `children`, `subtree`', 'Визначає область оцінюваних обʼєктів', 'Плутання `query-target=children` із `rsp-subtree=children`'],
          ['`rsp-subtree`', '`no` (типово), `children`, `full`', 'Керує вкладеністю дітей у відповіді JSON', '`rsp-subtree=full` на `uni` викликає величезні відповіді й таймаути'],
          ['`query-target-filter`', '`eq()`, `ne()`, `wcard()`, `and()`, `or()`', 'Фільтрація на боці сервера до серіалізації', 'Пропуск лапок навколо рядків або помилковий префікс поля'],
          ['`page` і `page-size`', 'Індекс сторінки з 0 + макс. рядків (`page-size`)', 'Запобігає переповненню памʼяті на `aaaModLR`/`fvCEp`', 'Використання `page-size` без детермінованого `order-by`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Python-скрипт отримує XML замість JSON попри заголовок Accept: application/json',
          causes: [
            'URI запиту закінчувався на `.xml` (або не мав `.json`), а APIC ігнорує заголовки `Accept` / `Content-Type` при виборі формату.',
            'Також запит без розширення перед `?` відхиляється HTTP 404/400.'
          ],
          resolution: [
            'Переконайтеся, що кожен URI явно закінчується на `.json` перед знаком `?` (`/api/class/fvBD.json?query-target=self`).',
            'Перевіряйте HTTP-код і читайте `imdata[0].error.attributes.text` при відповіді HTTP `400`.'
          ]
        },
        {
          symptom: 'Пагінований REST-запит до aaaModLR або fvCEp пропускає або дублює записи між page=0 і page=1',
          causes: [
            'Запит передав `page=0&page-size=100` без явного `order-by=`, тому паралельні зміни чи переміщення в шардах змінили порядок рядків між запитами.',
            'Або `totalCount` змінився під час циклу без стабільного сортування.'
          ],
          resolution: [
            'Завжди поєднуйте `page` і `page-size` із явним параметром `order-by` (наприклад, `order-by=aaaModLR.created|desc`).',
            'У APIC `5.1+`/`6.0(x)` для журналів (`aaaModLR`, `eventRecord`, `faultRecord`) додатково звужуйте вибірку діапазоном часу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco APIC вимагає `.json` або `.xml` у самому URL REST, навіть якщо передано `Content-Type: application/json`?',
          a: 'B1-B2: Маршрутизатор REST APIC визначає формат серіалізації виключно за розширенням `.json` чи `.xml` у шляху URL, ігноруючи HTTP-заголовки. Деталі Senior: Кожен ендпоінт `/api/mo/...` або `/api/class/...` аналізує суфікс безпосередньо перед параметрами запиту (`?`). Відсутність розширення повертає `404`/`400`, а невідповідність суфікса `.xml` і JSON-тіла спричиняє помилку парсингу. Уточнення: У чому різниця між `/api/mo/` та `/api/class/`? `/api/mo/<dn>.json` адресує один точний Distinguished Name у MIT, тоді як `/api/class/<class>.json` запитує всі екземпляри класу у фабриці.',
          difficulty: 'Foundation'
        },
        {
          q: 'Порівняйте `query-target=children` і `rsp-subtree=children` при запиті `uni/tn-TEN-PRODUCTION.json`.',
          a: 'B1-B2: `query-target=children` повертає самих прямих нащадків плоским списком, тоді як `rsp-subtree=children` повертає батьківський `fvTenant` із вкладеними всередину прямими дітьми. Деталі Senior: Типово (`query-target=self&rsp-subtree=no`) `GET /api/mo/uni/tn-TEN-PRODUCTION.json` віддає лише атрибути `fvTenant`. `query-target=children` зміщує вибірку на рівень нижче й повертає `[fvCtx, fvBD, fvAp, ...]` у `imdata`. `rsp-subtree=children` лишає `fvTenant` у корені й додає вкладений масив `children: [...]`. Поєднання `query-target=subtree&target-subtree-class=fvAEPg&rsp-subtree=children` повертає всі EPG тенанта з їхніми `fvRsBd`/`fvRsCons`. Уточнення: Що буде при `rsp-subtree=full` на `uni.json`? APIC спробує вивантажити все дерево конфігурацій одним HTTP-запитом, ризикуючи таймаутом.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чи є REST `POST` до наявного `fvAEPg` ідемпотентним, і як скрипт автоматизації може випадково спричинити збій через `POST`?',
          a: 'B1-B2: Повторний `POST` тих самих атрибутів або додавання дочірнього MO є ідемпотентним, але передача `status="deleted"` на батьківському рівні чи конфліктні поля здатні видалити або перепривʼязати живу конфігурацію. Деталі Senior: Якщо надіслати `EPG-WEB` із дочірнім `fvRsCons` без `status`, APIC створить відсутнє, оновить змінені поля і не зачепить інші чинні привʼязки (`fvRsPathAtt`, `fvRsDomAtt`). Аварії трапляються, коли скрипт: (1) ставить `"status": "deleted"` на рівні всього `fvAEPg` чи `fvTenant`, (2) перезаписує `tnFvBDName` у `fvRsBd`, переводячи EPG в інший BD, або (3) змінює спільний `vzEntry`, що впливає на інші контракти. Уточнення: Чи має APIC прапорець dry-run на `POST`? APIC валідує схему атомарно всередині транзакції `POST`, але перевірка diff перед комітом вимагає порівняння зі знімком або тестового середовища.',
          difficulty: 'Senior'
        },
        {
          q: 'Ваш CI/CD конвеєр виконує 500 послідовних REST-оновлень на APIC під час кожного релізу й починає падати з HTTP 403/503 та перевантаженням ISE TACACS+. Знайдіть архітектурну помилку й виправте її.',
          a: 'B1-B2: Виклик `aaaLogin` для кожного окремого запиту перевантажує ISE й таблиці сесій APIC; скрипти мають логінитися один раз, оновлювати токен через `aaaRefresh`, групувати зміни в пакетні `POST` і виконувати `aaaLogout`. Деталі Senior: Збій зумовлений трьома прорахунками: (1) 500 входів за прогін перевантажують кеш сесій `APIC-ALPHA-01..03` і черги `TCP/49` TACACS+ на ISE замість одного `aaaLogin.json` з `aaaRefresh.json`; (2) 500 дрібних `POST` замість обʼєднання повʼязаних обʼєктів в одне атомарне піддерево `fvTenant`/`fvAp` створюють надмірне навантаження транзакцій і записів `aaaModLR`; (3) Відсутність `aaaLogout.json` лишає висячі сесії до таймауту. Виправте це контекстним менеджером сесії (`login -> batch atomic POSTs -> logout`) та експоненційною затримкою при `429`/`503`. Уточнення: Чому в межах одного завдання не варто перестрибувати між різними IP APIC? Токен сесії привʼязаний до контролера/сесії входу, тож закріплення за одним активним APIC із фейловером уникає зайвої повторної автентифікації.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Пагіновані фільтровані запити та ідемпотентні JSON-мутації через APIC REST API',
        objectives: [
          'Автентифікуватися через `aaaLogin.json`, перевірити `refreshTimeoutSeconds` і коректно вийти через `aaaLogout.json`.',
          'Порівняти `query-target` і `rsp-subtree`, застосувати `query-target-filter` + `order-by` + `page-size` і перевірити ідемпотентність `POST`.'
        ],
        steps: [
          'Виконайте `POST /api/aaaLogin.json` та огляньте `token`, `refreshTimeoutSeconds` і `APIC-cookie`.',
          'Запустіть `GET /api/class/fvAEPg.json` із `query-target-filter=wcard(fvAEPg.dn,"TEN-DEVELOPMENT")`, `rsp-subtree=children`, `order-by=fvAEPg.name|asc`, `page=0&page-size=25`.',
          'Надішліть ідемпотентний `POST` для створення тестового `vzFilter`/`vzEntry` у `TEN-DEVELOPMENT` двічі поспіль, перевірте HTTP `200`, видаліть його через `"status": "deleted"` і закрийте сесію `aaaLogout.json`.'
        ]
      }
    },
    {
      title: 'APIC REST API (aaaLogin, ładunki JSON/XML, rsp-subtree, query-target-filter, stronicowanie i granice idempotentności)',
      designBrief:
        'Zbuduj niezawodną automatyzację APIC 6.0(x) REST API dla EuroForge DC-ALPHA: zarządzanie tokenami aaaLogin/aaaRefresh, routing po rozszerzeniu .json/.xml, zawężanie query-target/rsp-subtree, stronicowanie oraz granice idempotentności i kasowania.',
      overview:
        'Cisco APIC udostępnia całe drzewo MIT natywnie przez HTTPS jako **deklaratywne REST API** z obsługą **JSON** i **XML** — gdzie GUI, Ansible `cisco.aci`, Terraform i `NDO-CLUSTER-01` działają jako klienci REST. Każda sesja uwierzytelnia się przez **`POST /api/aaaLogin.json`** (uzyskując `APIC-cookie` odświeżane przez `aaaRefresh`), wybiera format wyłącznie po **rozszerzeniu URI (`.json` lub `.xml`)** zamiast nagłówków `Accept`, i zawęża odpowiedzi parametrami **`query-target`**, **`rsp-subtree`**, **`query-target-filter`** oraz **`page`/`page-size`**. Kluczowe jest rozróżnienie **atomowej idempotentności `POST`** od **ryzyk kaskadowego usuwania**.',
      keyConcepts: [
        {
          term: 'Tokeny sesji aaaLogin, aaaRefresh oraz limity częstotliwości i czasu życia',
          detail: 'Wysłanie `POST /api/aaaLogin.json` z `{"aaaUser":{"attributes":{"name":"...","pwd":"..."}}}` zwraca kryptograficzny `token` (`Set-Cookie: APIC-cookie=...`) ważny przez `refreshTimeoutSeconds` (`pkiWebTokenData`). Dłuższe skrypty wywołują `GET /api/aaaRefresh.json` przed wygaśnięciem zamiast spamować `aaaLogin` w każdej iteracji.'
        },
        {
          term: 'Serializacja po rozszerzeniu URI (.json / .xml) oraz /api/mo vs /api/class',
          detail: 'Silnik REST APIC wybiera format wyłącznie na podstawie rozszerzenia URI (`.json` lub `.xml`), ignorując nagłówki HTTP `Accept`. Żądania kieruje się do **`/api/mo/<dn>.json`** (pojedynczy DN) albo **`/api/class/<class>.json`** (wszystkie instancje klasy MO, np. `/api/class/fvAEPg.json`).'
        },
        {
          term: 'Modyfikatory zapytań (query-target, rsp-subtree, query-target-filter, order-by, page)',
          detail: '`query-target=self|children|subtree` steruje zakresem przeszukiwanych obiektów; `rsp-subtree=no|children|full` — głębokością zagnieżdżonych dzieci w odpowiedzi; `query-target-filter` filtruje po stronie serwera; `order-by=...&page=0&page-size=100` chroni pamięć przy dużych tabelach `aaaModLR`/`fvCEp`.'
        },
        {
          term: 'Idempotentność POST i granice usuwania dzieci (status="deleted")',
          detail: 'Wysłanie poddrzewa przez `POST` (`status="created,modified"` lub brak `status`) jest **idempotentne i atomowe**: ponowny `POST` dla `fvBD` pozostawia niezmienione inne dzieci. Usunięcie wymaga `DELETE /api/mo/<dn>.json` albo jawnego `"status": "deleted"` na docelowym obiekcie podrzędnym.'
        }
      ],
      architectureDetails: [
        {
          title: 'Cykl życia żądania APIC REST API i potok filtrowania zapytań',
          detail:
            'Programistyczny przepływ pracy REST:\n```\n  [1] POST /api/aaaLogin.json ---> Receive APIC-cookie token (+ aaaRefresh loop)\n         |\n  [2] Read / Audit: GET /api/mo/uni/tn-TEN-PRODUCTION.json?\n         query-target=subtree&target-subtree-class=fvAEPg&rsp-subtree=children\n         |\n  [3] Mutate (Atomic & Idempotent): POST /api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER.json\n         Body: {"fvAEPg":{"attributes":{"name":"EPG-WEB"},"children":[...]}}\n         |\n  [4] Cleanup: POST /api/aaaLogout.json (prevents stale session accumulation)\n```'
        },
        {
          title: 'Dlaczego POST na wąski DN rodzica jest lepszy niż na korzeń uni',
          detail:
            'Choć `POST /api/mo/uni.json` z pełnym zagnieżdżonym drzewem `fvTenant` działa poprawnie, kierowanie `POST` na najwęższy DN rodzica (`/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB.json`) poprawia czytelność, ogranicza skutki błędnego `status="deleted"` i precyzyjnie przechodzi kontrolę `aaaDomain` dla ról takich jak `DOM-DEV`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: weryfikuj certyfikaty HTTPS względem korporacyjnego CA `pkiTP`, używaj dedykowanego konta RBAC i zawsze wywołuj `aaaLogout` po zakończeniu skryptu. Ryzyko operacyjne: skrypt wywołujący `aaaLogin` przy każdym żądaniu (setki logowań na minutę) przeciąża TACACS+ na ISE i limity sesji `nginx`, a `"status": "deleted"` na poziomie `fvTenant` lub `fvAp` natychmiast kasuje całe poddrzewo.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zanim potok CI/CD zmodyfikuje `TEN-PRODUCTION`, wykonaj `GET /api/mo/<target-dn>.json?rsp-subtree=full` (lub utwórz migawkę `configExportP`) i zapisz przedzmianowy JSON jako artefakt w CI/CD. W razie błędu walidacji wyślij ponownie zapisany JSON metodą `POST` (lub `"status": "deleted"` na nowych obiektach) i sprawdź czystość `healthInst`/`faultInst`.'
        }
      ],
      cliTitles: [
        'Uwierzytelnienie (aaaLogin), filtrowane zapytanie EPG ze stronicowaniem przez curl (Simulated evidence)',
        'Idempotentny JSON POST wiążący EPG z kontraktem oraz czyste wylogowanie sesji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `aaaLogin.json` zwraca HTTP `200` z `token` i `refreshTimeoutSeconds`; filtrowane zapytanie `fvAEPg.json` zwraca stronicowane obiekty JSON wyłącznie dla `TEN-PRODUCTION` z powiązaniami podrzędnymi; idempotentny `POST` zwraca HTTP `200` (`"imdata": []`) bez naruszania sąsiednich obiektów; `aaaLogout.json` zamyka sesję.',
      comparisonTable: {
        title: 'Parametry zapytań APIC REST i semantyka transakcyjna',
        headers: ['Konstrukcja / Parametr REST', 'Zachowanie i dopuszczalne wartości', 'Wpływ na wydajność / stan APIC', 'Typowy błąd produkcyjny'],
        rows: [
          ['Rozszerzenie URI (`.json` / `.xml`)', 'Wybiera parser i serializator JSON lub XML', 'Obowiązkowe w każdym URI `/api/`', 'Poleganie na `Accept: application/json` bez `.json`'],
          ['`query-target`', '`self` (domyślnie), `children`, `subtree`', 'Określa zakres ocenianych obiektów', 'Mylenie `query-target=children` z `rsp-subtree=children`'],
          ['`rsp-subtree`', '`no` (domyślnie), `children`, `full`', 'Określa głębokość zagnieżdżonych dzieci w JSON', 'Użycie `rsp-subtree=full` na `uni` wywołuje ogromne odpowiedzi i timeouty'],
          ['`query-target-filter`', '`eq()`, `ne()`, `wcard()`, `and()`, `or()`', 'Filtrowanie po stronie serwera przed serializacją', 'Brak cudzysłowów wokół tekstów lub błędny prefiks właściwości'],
          ['`page` i `page-size`', 'Indeks strony od 0 + maks. wierszy (`page-size`)', 'Chroni przed przepełnieniem pamięci na `aaaModLR`/`fvCEp`', 'Użycie `page-size` bez deterministycznego `order-by`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skrypt w Pythonie otrzymuje XML zamiast JSON mimo ustawienia nagłówka Accept: application/json',
          causes: [
            'Adres URI kończył się na `.xml` (lub nie miał `.json`), a APIC ignoruje nagłówki HTTP `Accept` / `Content-Type` przy wyborze formatu.',
            'Ponadto wywołanie bez rozszerzenia przed `?` kończy się błędem HTTP 404/400.'
          ],
          resolution: [
            'Upewnij się, że każdy URI kończy się jawnie na `.json` przed znakiem `?` (`/api/class/fvBD.json?query-target=self`).',
            'Sprawdzaj kod statusu HTTP i czytaj `imdata[0].error.attributes.text` przy błędach HTTP `400`.'
          ]
        },
        {
          symptom: 'Stronicowane zapytanie REST do aaaModLR lub fvCEp pomija albo duplikuje rekordy między page=0 i page=1',
          causes: [
            'Żądanie przekazało `page=0&page-size=100` bez jawnej klauzuli `order-by=`, przez co równoległe zapisy lub kolejność shardów zmieniały układ wierszy między stronami.',
            'Lub `totalCount` zmienił się w trakcie pętli bez stabilnego sortowania.'
          ],
          resolution: [
            'Zawsze łącz `page` i `page-size` z jawnym parametrem `order-by` (np. `order-by=aaaModLR.created|desc`).',
            'W APIC `5.1+`/`6.0(x)` dla zapytań o logi (`aaaModLR`, `eventRecord`, `faultRecord`) zawężaj wynik dodatkowo zakresem czasu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco APIC wymaga `.json` lub `.xml` bezpośrednio w adresie URL REST, nawet gdy podano `Content-Type: application/json`?',
          a: 'B1-B2: Router REST APIC wybiera format danych wyłącznie na podstawie rozszerzenia `.json` lub `.xml` w ścieżce URL, ignorując nagłówki HTTP. Szczegóły Senior: Każdy endpoint `/api/mo/...` albo `/api/class/...` parsuje rozszerzenie bezpośrednio przed parametrami zapytania (`?`). Brak rozszerzenia zwraca `404` lub `400`, a mieszanie sufiksu `.xml` z treścią JSON powoduje błędy parsowania. Pytanie uzupełniające: Jaka jest różnica między `/api/mo/` a `/api/class/`? `/api/mo/<dn>.json` adresuje jeden konkretny Distinguished Name w MIT, podczas gdy `/api/class/<class>.json` odpytuje wszystkie instancje danej klasy w fabryce.',
          difficulty: 'Foundation'
        },
        {
          q: 'Porównaj `query-target=children` oraz `rsp-subtree=children` przy odpytywaniu `uni/tn-TEN-PRODUCTION.json`.',
          a: 'B1-B2: `query-target=children` zwraca bezpośrednio obiekty podrzędne jako płaską listę, natomiast `rsp-subtree=children` zwraca obiekt nadrzędny (`fvTenant`) z zagnieżdżonymi wewnątrz bezpośrednimi dziećmi. Szczegóły Senior: Domyślnie (`query-target=self&rsp-subtree=no`) `GET /api/mo/uni/tn-TEN-PRODUCTION.json` zwraca wyłącznie atrybuty `fvTenant`. Dodanie `query-target=children` przesuwa korzeń zapytania o poziom niżej, zwracając `[fvCtx, fvBD, fvAp, ...]` w `imdata`. `rsp-subtree=children` utrzymuje `fvTenant` na górze i zagnieżdża `children: [...]`. Kombinacja `query-target=subtree&target-subtree-class=fvAEPg&rsp-subtree=children` pobiera wszystkie EPG dzierżawcy wraz z ich powiązaniami `fvRsBd`/`fvRsCons`. Pytanie uzupełniające: Co się stanie przy `rsp-subtree=full` na `uni.json`? APIC spróbuje zrzucić całe drzewo konfiguracji w jednej odpowiedzi HTTP, grożąc timeoutem.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czy REST `POST` na istniejącym `fvAEPg` jest idempotentny i w jaki sposób skrypt automatyzacji może przypadkowo wywołać awarię przez `POST`?',
          a: 'B1-B2: Ponowne wysłanie `POST` z tymi samymi atrybutami lub dodaniem dziecka jest idempotentne, lecz podanie `status="deleted"` na rodzicu albo konfliktowych atrybutów może usunąć lub nadpisać aktywną konfigurację. Szczegóły Senior: Wysłanie `EPG-WEB` z podrzędnym `fvRsCons` bez `status` tworzy brakujące elementy, aktualizuje zmienione pola i nie narusza istniejących wiązań (`fvRsPathAtt`, `fvRsDomAtt`). Awarie następują, gdy skrypt: (1) wstawi `"status": "deleted"` na poziomie całego `fvAEPg` lub `fvTenant`, (2) nadpisze `tnFvBDName` w `fvRsBd`, przenosząc EPG do złego Bridge Domain, albo (3) zmieni współdzielony `vzEntry` używany przez inne kontrakty. Pytanie uzupełniające: Czy APIC ma flagę dry-run dla `POST`? APIC waliduje schemat atomowo w ramach pojedynczej transakcji `POST`, jednak podgląd różnic wymaga porównania z migawką lub fabryki testowej.',
          difficulty: 'Senior'
        },
        {
          q: 'Twój potok CI/CD wykonuje 500 sekwencyjnych aktualizacji REST na APIC przy każdym wdrożeniu i zaczyna zawodzić z błędami HTTP 403/503 oraz przeciążeniem ISE TACACS+. Zdiagnozuj błąd architektoniczny i napraw go.',
          a: 'B1-B2: Wywoływanie `aaaLogin` dla każdego pojedynczego żądania przeciąża ISE i tablice sesji APIC; skrypty muszą zalogować się raz, odnawiać token przez `aaaRefresh`, grupować obiekty w mniejszą liczbę `POST` i wylogować się przez `aaaLogout`. Szczegóły Senior: Problem wywołują trzy błędy projektowe: (1) 500 logowań na przebieg zalewa pamięć sesji `APIC-ALPHA-01..03` i kolejki `TCP/49` TACACS+ w ISE zamiast pojedynczego `aaaLogin.json` z `aaaRefresh.json`; (2) 500 drobnych `POST` zamiast grupowania powiązanych MO w jedno atomowe poddrzewo `fvTenant`/`fvAp` zwiększa narzut transakcyjny i szum w `aaaModLR`; (3) Brak `aaaLogout.json` zostawia wiszące sesje do wygaśnięcia. Napraw to menedżerem kontekstu sesji (`login -> batch atomic POSTs -> logout`) oraz wykładniczym wycofywaniem przy `429`/`503`. Pytanie uzupełniające: Dlaczego w jednym zadaniu nie warto przeskakiwać między różnymi adresami IP APIC? Token sesji jest powiązany z kontrolerem/sesją uwierzytelniania, więc trzymanie się jednego aktywnego APIC (z mechanizmem failover) unika zbędnego ponownego logowania.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonywanie stronicowanych zapytań filtrowanych i idempotentnych mutacji JSON przez APIC REST API',
        objectives: [
          'Uwierzytelnić się przez `aaaLogin.json`, sprawdzić `refreshTimeoutSeconds` i poprawnie wylogować przez `aaaLogout.json`.',
          'Porównać `query-target` z `rsp-subtree`, użyć `query-target-filter` + `order-by` + `page-size` oraz zweryfikować idempotentność `POST`.'
        ],
        steps: [
          'Wykonaj `POST /api/aaaLogin.json` i zbadaj `token`, `refreshTimeoutSeconds` oraz `APIC-cookie`.',
          'Uruchom `GET /api/class/fvAEPg.json` z `query-target-filter=wcard(fvAEPg.dn,"TEN-DEVELOPMENT")`, `rsp-subtree=children`, `order-by=fvAEPg.name|asc`, `page=0&page-size=25`.',
          'Wyślij dwukrotnie idempotentny `POST` tworzący testowy `vzFilter`/`vzEntry` w `TEN-DEVELOPMENT`, potwierdź HTTP `200`, usuń go przez `"status": "deleted"` i zamknij sesję `aaaLogout.json`.'
        ]
      }
    }
  );
})();
