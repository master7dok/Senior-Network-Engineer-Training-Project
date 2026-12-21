// Batch 5D.2C EVPN Multi-Site, DCI & Nexus Dashboard (NDFC) Masterclass — Module C Localization (12 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, REST endpoints, protocol names, IP addresses, and acronyms in English.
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
      name: 'EVPN Multi-Site, DCI та Nexus Dashboard (NDFC): майстер-клас',
      summary:
        'Архітектура EVPN Multi-Site рівня Principal, Data Center Interconnect (DCI) та автоматизація життєвого циклу фабрик на Cisco Nexus Dashboard / NDFC у багатофабричних корпоративних середовищах.'
    },
    {
      name: 'EVPN Multi-Site, DCI i Nexus Dashboard (NDFC): kurs mistrzowski',
      summary:
        'Architektura EVPN Multi-Site poziomu Principal, Data Center Interconnect (DCI) oraz automatyzacja cyklu życia fabryk w Cisco Nexus Dashboard / NDFC w środowiskach wielofabrycznych.'
    }
  );

  regSub(
    'cisco',
    'ms-nexus-dashboard-ndfc',
    {
      name: 'Cisco Nexus Dashboard & NDFC',
      summary:
        'Архітектурна еволюція від DCNM до NDFC 12.x на ND 3.x та уніфікованого Nexus Dashboard 4.1+, 3-вузлова кластеризація та ліцензування, ієрархія MSD-EUROFORGE, brownfield проти greenfield, шаблони політик, шість операційних станів, узгодження дрейфу, керування образами, уніфіковані резервні копії, REST/GitOps та відновлення після інцидентів контролера.'
    },
    {
      name: 'Cisco Nexus Dashboard & NDFC',
      summary:
        'Ewolucja architektury od DCNM do NDFC 12.x na ND 3.x i zunifikowanego Nexus Dashboard 4.1+, klastrowanie 3-węzłowe i licencjonowanie, hierarchia MSD-EUROFORGE, brownfield vs greenfield, szablony polityk, sześć stanów operacyjnych, uzgadnianie dryfu, zarządzanie obrazami, zunifikowane kopie zapasowe, REST/GitOps oraz odzyskiwanie po incydentach kontrolera.'
    }
  );

  // =========================================================================
  // 1. ms5d2c-ndfc-lineage-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-lineage-architecture',
    {
      title: 'Еволюція та архітектура: застарілий DCNM -> NDFC 12.x на ND 3.x -> уніфікований Nexus Dashboard 4.1+',
      designBrief:
        'Простежте еволюцію контролера фабрик ЦОД Cisco від монолітного DCNM 11.x до контейнеризованого NDFC 12.x на базі Nexus Dashboard 3.x та уніфікованої платформи Nexus Dashboard 4.1+, зіставивши зміни в UI, резервному копіюванні й термінології L4-L7 сервісів.',
      overview:
        'Розуміння автоматизації ЦОД Cisco потребує розрізнення трьох архітектурних епох. Застарілий **Cisco DCNM (Data Center Network Manager)** працював як монолітний OVA/ISO пристрій до версії 11.5(x) з окремими базами LAN/SAN та ручною парою HA. Починаючи з **NDFC 12.x** (12.0/12.1), Cisco перебудувала DCNM у мікросервіси поверх **Cisco Nexus Dashboard (ND 2.x/3.x)** поруч із окремими застосунками Nexus Dashboard Insights (NDI) та Nexus Dashboard Orchestrator (NDO). Із виходом **Cisco Nexus Dashboard 4.1+** окремі життєві цикли застосунків обʼєднано в **єдиний уніфікований продукт** під версіонуванням ND: функції Fabric Controller, Insights та Orchestrator працюють нативно в одному інтерфейсі, з одним пакетом оновлення та однією уніфікованою резервною копією.',
      keyConcepts: [
        {
          term: 'Епоха 1 (DCNM 11.x) проти Епохи 2 (NDFC 12.x на ND 3.x)',
          detail: 'DCNM 11.x поєднував ОС, PostgreSQL/Elasticsearch і стан фабрики в парі active/standby. NDFC 12.x відокремив кластерну платформу (Kubernetes/мікросервіси ND 3.x) від сервісу контролера фабрик, забезпечивши 3-вузловий кворум HA та спільний SSO з NDI/NDO.'
        },
        {
          term: 'Епоха 3: уніфіковане версіонування Cisco Nexus Dashboard 4.1+',
          detail: 'У ND 4.1+ окремі пакети застосунків NDFC 12.x/3.x (`.aci`/`.nap`) та незалежні номери версій замінено на єдину модель функціональних персон **Nexus Dashboard 4.1.x**, що усуває проблеми матриць сумісності між застосунками.'
        },
        {
          term: 'Зміна термінології: Sites -> Fabrics та L4-L7 сервіси',
          detail: 'У ND 3.2 та 4.x навігацію стандартизовано навколо фабричних операцій: розділ **Sites** еволюціонував у **Fabrics** (`Manage > Fabrics`) для NX-OS доменів, а конструкції L4-L7 **Service appliance / route peering / service policy** перейменовано на **Service cluster / service function / service insertion**.'
        },
        {
          term: 'Обсяг уніфікованої резервної копії (Platform + Services)',
          detail: 'Ранні версії ND 2.x/3.0 вимагали окремого копіювання платформи та бази NDFC. Пізні релізи ND 3.x та уніфікований ND 4.1+ консолідують ідентичність кластера, сертифікати й стан вбудованого контролера фабрик в один **уніфікований бекап**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Прогресія триетапної архітектури контролера',
          detail:
            'Еволюція еталонного середовища EuroForge (`ND-CLUSTER-01` -> `MSD-EUROFORGE`):\n```\nEra 1: DCNM 11.x        -> Monolithic Active/Standby VM; separate LAN/SAN/PM\nEra 2: ND 3.x + NDFC 12 -> 3-Node ND Platform hosting NDFC + NDI + NDO apps\nEra 3: ND 4.1+ Unified  -> Single ND 4.1.x software image; native Fabric Controller,\n                           Telemetry & Multi-Cluster; unified backup; Fabrics & Service clusters\n```'
        },
        {
          title: 'Принцип розділення Control Plane та Data Plane',
          detail:
            'У всіх трьох епохах ND/NDFC залишається **позасмуговою площиною керування та оркестрації намірів**, а не транзитним BGP/EVPN Route Reflector чи пересилачем трафіку. Активна інкапсуляція VXLAN і сесії MP-BGP EVPN між комутаторами `FAB-ALPHA`, `FAB-BETA` та `FAB-GAMMA` продовжують пересилати пакети під час перезавантаження `ND-CLUSTER-01`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перед міграцією з DCNM 11.x або оновленням ND 3.x + NDFC 12.x до уніфікованого ND 4.1+ перевірте сумісність покоління вузлів (фізичні ND-NODE-G4/G5 або ресурси віртуальної OVA) та переконайтеся у відсутності незафіксованих станів `Pending` чи `Out-of-Sync` у `MSD-EUROFORGE`. Оновлення з нерозгорнутими змінами може призвести до розбіжності метаданих шаблонів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди експортуйте перевірений передоновлювальний **Unified Backup** на зовнішній SCP/SFTP-сервер і робіть знімки віртуальних вузлів ND лише після коректного вимкнення кластера (ніколи не робіть гарячих знімків etcd-кластера). У разі збою відновлюйте вихідні вузли з передоновлювального уніфікованого бекапу замість змішаних версій.'
        }
      ],
      cliTitles: [
        'Перевірка платформи кластера ND, сервісних персон і узгодженості версій (Simulated evidence)',
        'Ілюстративний read-only запит інвентарю фабрик через API-родину NDFC/ND (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acs health` звітує про справність 3/3 вузлів кластера та кворуму, а запит інвентарю повертає `MSD-EUROFORGE` і дочірні фабрики `FAB-ALPHA`, `FAB-BETA`, `FAB-GAMMA` без змін на комутаторах.',
      comparisonTable: {
        title: 'Еволюція контролера ЦОД Cisco: DCNM 11.x проти NDFC 12.x (ND 3.x) проти уніфікованого ND 4.1+',
        headers: ['Критерій', 'Застарілий DCNM 11.x', 'NDFC 12.x на ND 3.x', 'Уніфікований Nexus Dashboard 4.1+'],
        rows: [
          ['Пакування та ОС', 'Монолітний OVA/ISO пристрій', 'Окремий застосунок NDFC на K8s-кластері ND 3.x', 'Єдиний образ ND 4.1.x та модель персон'],
          ['Висока доступність', '2-вузлова пара Active/Standby VM', '3-вузловий кворум-кластер ND (+ опц. резерв)', '3-вузловий кворум-кластер ND (on-prem, VM, AWS)'],
          ['Навігація та терміни', 'Lan/Fabric Builder, Service Appliance/Policy', 'ND Sites -> NDFC Fabrics; Service Nodes', 'Уніфіковані Fabrics (`Manage > Fabrics`), Service Cluster / Insertion'],
          ['Архітектура бекапу', 'Окремий бекап DCNM (`appmgr backup`)', 'Платформа + застосунки (обʼєднано в пізніх 3.x)', 'Обовʼязковий єдиний бекап платформи та сервісів'],
          ['Модель оновлення', 'Міграція на нову OVA або inline DCNM', '2 кроки: платформа ND, потім застосунок NDFC', 'Єдиний цикл оновлення уніфікованого ND']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Команда експлуатації шукає в UI ND 4.1+ вкладку встановлення окремого застосунку NDFC або старе меню L4-L7 Service Appliance',
          causes: [
            'Інженери, звиклі до ND 2.x/3.x, шукають завантаження пакетів `.aci`/`.nap` в App Store.',
            'Операційні інструкції досі використовують старі назви (`Sites`, `Service Appliance`, `Route Peering`) замість уніфікованих `Fabrics` і `Service Cluster / Service Insertion`.'
          ],
          resolution: [
            'Перевірте версію ND (`ND 4.1+`) та увімкніть функції Fabric Controller безпосередньо серед персон/сервісів платформи.',
            'Оновіть інструкції EuroForge відповідно до `Manage > Fabrics` та `Services > Service Clusters`.'
          ]
        },
        {
          symptom: 'Попередня перевірка міграції зі старого DCNM 11.x на ND-CLUSTER-01 завершується помилкою',
          causes: [
            'Вихідна фабрика DCNM містить непідтримувані кастомні freeform-шаблони або комутатори із застарілими релізами NX-OS.',
            'У базі DCNM перед експортом лишилися невирішені пристрої у стані `Out-of-Sync`.'
          ],
          resolution: [
            'Узгодьте всі комутатори `Out-of-Sync` та оновіть образи NX-OS до сумісного базового рівня перед міграцією.',
            'Перевірте експортований бекап DCNM утилітами готовності перед імпортом у `MSD-EUROFORGE`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим архітектурна роль Cisco NDFC 12.x на Nexus Dashboard 3.x відрізняється від застарілого DCNM 11.x?',
          a: 'B1-B2: DCNM був автономним пристроєм active/standby, тоді як NDFC працює як мікросервіси на 3-вузловому кластері Nexus Dashboard. Деталі Senior: DCNM 11.x обʼєднував платформу та бази фабрик у парі VM. NDFC 12.x відокремив кластерний Kubernetes-рантайм (ND 3.x) від сервісу контролера фабрик, забезпечивши кворум із 3 вузлів, спільний SSO та сумісність із NDI. Уточнення: Чи входить NDFC у data plane VXLAN? Ні, це виключно позасмугова площина керування та намірів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яку головну архітектурну зміну запровадила Cisco в Nexus Dashboard 4.1+ щодо NDFC, NDI та NDO?',
          a: 'B1-B2: ND 4.1+ обʼєднав Nexus Dashboard та його застосунки в один уніфікований програмний продукт замість окремих пакетів. Деталі Senior: Замість двоетапного оновлення ND 3.x і подальшого окремого оновлення NDFC 12.x, NDI та NDO з перевіркою матриць сумісності, ND 4.1+ інтегрує контролер фабрик, телеметрію й мульти-сайтову оркестрацію під єдиним версіонуванням, одним UI та уніфікованим бекапом. Уточнення: Як змінилася L4-L7 термінологія? Service appliance, route peering і service policy перетворилися на service cluster, service function та service insertion.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо ND-CLUSTER-01 втратить усі три вузли одночасно, що станеться з активним трафіком BGP EVPN між FAB-ALPHA та FAB-BETA?',
          a: 'B1-B2: Наявний трафік data plane та сесії BGP EVPN продовжать працювати, бо комутатори пересилають пакети незалежно. Деталі Senior: Андерлей OSPF/IS-IS, сесії MP-BGP EVPN і апаратні таблиці VXLAN NVE працюють безпосередньо в ASIC Nexus 9000 та NX-OS. Призупиняються лише оркестрація з контролера, POAP, опитування compliance і збір телеметрії до відновлення кворуму ND. Уточнення: Які операції все ж не працюватимуть під час збою ND? Підключення нових комутаторів через POAP та автоматичне усунення дрейфу.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час аудиту чому слід відхилити пропозицію робити гарячі VMware vSphere снапшоти віртуальних вузлів ND-CLUSTER-01 перед оновленням?',
          a: 'B1-B2: Живі снапшоти 3-вузлового кластера можуть пошкодити кворум і базу etcd під час відновлення. Деталі Senior: ND спирається на розподілений консенсус etcd і репліковані сховища стану між трьома вузлами. Несинхронізовані гарячі снапшоти створюють розбіжність журналів та split-brain при відкаті. Cisco вимагає використовувати вбудований експорт Unified Backup (або повне вимкнення кластера перед офлайн-снапшотом). Уточнення: Що охоплює уніфікований бекап у ND 3.2/4.1+? Налаштування платформи, сертифікати та стан інтегрованого контролера фабрик.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зіставлення еволюції та термінології контролерів EuroForge',
        objectives: [
          'Порівняти архітектурні шари DCNM 11.x, NDFC 12.x на ND 3.x та ND 4.1+',
          'Перекласти застарілі терміни Sites і L4-L7 у номенклатуру ND 3.2/4.1+'
        ],
        steps: [
          'Задокументуйте VIP керування `ND-CLUSTER-01` (`10.250.10.10`) та IP вузлів (`.11`, `.12`, `.13`) у мережах Management і Data.',
          'Складіть таблицю відповідності `Sites` -> `Fabrics`, `Service Appliance / Route Peering / Service Policy` -> `Service Cluster / Service Function / Service Insertion`.',
          'Визначте, які компоненти `FAB-ALPHA` продовжують роботу при повній зупинці `ND-CLUSTER-01`.'
        ]
      }
    },
    {
      title: 'Ewolucja i architektura: starszy DCNM -> NDFC 12.x na ND 3.x -> zunifikowany Nexus Dashboard 4.1+',
      designBrief:
        'Prześledź ewolucję kontrolera fabryk DC Cisco od monolitycznego DCNM 11.x do kontenerowego NDFC 12.x na platformie Nexus Dashboard 3.x oraz zunifikowanego Nexus Dashboard 4.1+, mapując zmiany w UI, kopiach zapasowych i nazewnictwie usług L4-L7.',
      overview:
        'Zrozumienie automatyzacji centrów danych Cisco wymaga rozróżnienia trzech epok architektonicznych. Starszy **Cisco DCNM (Data Center Network Manager)** działał jako monolityczne urządzenie OVA/ISO do wydania 11.5(x) z osobnymi bazami LAN/SAN oraz ręczną parą HA. Wraz z **NDFC 12.x** (od 12.0/12.1) Cisco przebudowało DCNM na mikroserwisy uruchamiane jako aplikacja na platformie **Cisco Nexus Dashboard (ND 2.x/3.x)** obok osobnych aplikacji Nexus Dashboard Insights (NDI) i Nexus Dashboard Orchestrator (NDO). Począwszy od **Cisco Nexus Dashboard 4.1+**, oddzielne cykle życia aplikacji zostały połączone w **jeden zunifikowany produkt** pod wspólną wersją ND: funkcje Fabric Controller, Insights i Orchestrator działają natywnie w jednym interfejsie, jednym pakiecie aktualizacji i jednej zunifikowanej kopii zapasowej.',
      keyConcepts: [
        {
          term: 'Epoka 1 (DCNM 11.x) vs Epoka 2 (NDFC 12.x na ND 3.x)',
          detail: 'DCNM 11.x łączył system OS, PostgreSQL/Elasticsearch oraz stan fabryki w parze active/standby. NDFC 12.x oddzielił klaster platformy (Kubernetes/mikroserwisy ND 3.x) od usługi kontrolera fabryk, wprowadzając 3-węzłowe kworum HA oraz wspólne SSO z NDI/NDO.'
        },
        {
          term: 'Epoka 3: zunifikowane wersjonowanie Cisco Nexus Dashboard 4.1+',
          detail: 'W ND 4.1+ osobne paczki aplikacji NDFC 12.x/3.x (`.aci`/`.nap`) i niezależne numery wersji zostały zastąpione jednolitym modelem person **Nexus Dashboard 4.1.x**, eliminującym tarcia związane z macierzami zgodności między aplikacjami.'
        },
        {
          term: 'Zmiana nazewnictwa: Sites -> Fabrics oraz usługi L4-L7',
          detail: 'W ND 3.2 i 4.x nawigację ujednolicono wokół operacji na fabrykach: sekcja **Sites** przeszła w **Fabrics** (`Manage > Fabrics`) dla domen NX-OS, a pojęcia L4-L7 **Service appliance / route peering / service policy** zmieniono na **Service cluster / service function / service insertion**.'
        },
        {
          term: 'Zakres zunifikowanej kopii zapasowej (Platform + Services)',
          detail: 'Starsze wydania ND 2.x/3.0 wymagały koordynowania osobnych kopii platformy oraz bazy NDFC. Późniejsze wersje ND 3.x i zunifikowany ND 4.1+ scalają tożsamość klastra, certyfikaty oraz stan wbudowanego kontrolera fabryk w jedno **zunifikowane archiwum kopii**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Progresja trzyetapowej architektury kontrolera',
          detail:
            'Ewolucja referencyjnego środowiska EuroForge (`ND-CLUSTER-01` -> `MSD-EUROFORGE`):\n```\nEra 1: DCNM 11.x        -> Monolithic Active/Standby VM; separate LAN/SAN/PM\nEra 2: ND 3.x + NDFC 12 -> 3-Node ND Platform hosting NDFC + NDI + NDO apps\nEra 3: ND 4.1+ Unified  -> Single ND 4.1.x software image; native Fabric Controller,\n                           Telemetry & Multi-Cluster; unified backup; Fabrics & Service clusters\n```'
        },
        {
          title: 'Zasada rozdziału Control Plane od Data Plane',
          detail:
            'We wszystkich trzech epokach ND/NDFC pozostaje **pozaścieżkową płaszczyzną zarządzania i orkiestracji intencji**, a nie tranzytowym Route Reflectorem BGP/EVPN ani elementem przekazującym pakiety. Istniejąca enkapsulacja VXLAN i sesje MP-BGP EVPN między przełącznikami `FAB-ALPHA`, `FAB-BETA` i `FAB-GAMMA` nadal przesyłają ruch podczas restartu `ND-CLUSTER-01`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed migracją z DCNM 11.x lub aktualizacją ND 3.x + NDFC 12.x do zunifikowanego ND 4.1+ zweryfikuj zgodność generacji sprzętu węzłów (np. fizyczne ND-NODE-G4/G5 lub wymiary OVA) oraz brak niezatwierdzonych zmian `Pending` czy `Out-of-Sync` w `MSD-EUROFORGE`. Aktualizacja z niewdrożoną intencją może rozsynchronizować metadane szablonów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze wyeksportuj zweryfikowany **Unified Backup** na zewnętrzny serwer SCP/SFTP przed aktualizacją, a migawki maszyn wirtualnych ND wykonuj wyłącznie po czystym zamknięciu klastra w trybie serwisowym (nigdy na gorąco przy działającym etcd). W razie awarii przywracaj węzły z kopii Unified Backup zamiast uruchamiać mieszane wersje.'
        }
      ],
      cliTitles: [
        'Weryfikacja platformy klastra ND, person usług oraz spójności wersji (Simulated evidence)',
        'Ilustracyjne zapytanie read-only o inwentarz fabryk przez rodzinę API NDFC/ND (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acs health` potwierdza sprawność 3/3 węzłów i kworum klastra, a zapytanie inwentarza zwraca `MSD-EUROFORGE` wraz z fabrykami podrzędnymi `FAB-ALPHA`, `FAB-BETA` i `FAB-GAMMA` bez ingerencji w przełączniki.',
      comparisonTable: {
        title: 'Ewolucja kontrolera DC Cisco: DCNM 11.x vs NDFC 12.x (ND 3.x) vs zunifikowany ND 4.1+',
        headers: ['Wymiar', 'Starszy DCNM 11.x', 'NDFC 12.x na ND 3.x', 'Zunifikowany Nexus Dashboard 4.1+'],
        rows: [
          ['Pakietowanie i OS', 'Monolityczne urządzenie OVA/ISO', 'Osobna aplikacja NDFC na klastrze K8s ND 3.x', 'Jeden obraz ND 4.1.x i model person'],
          ['Wysoka dostępność', '2-węzłowa para VM Active/Standby', '3-węzłowy klaster kworum ND (+ opcj. zapas)', '3-węzłowy klaster kworum ND (on-prem, VM, AWS)'],
          ['Nawigacja i pojęcia', 'Lan/Fabric Builder, Service Appliance/Policy', 'ND Sites -> NDFC Fabrics; Service Nodes', 'Zunifikowane Fabrics (`Manage > Fabrics`), Service Cluster / Insertion'],
          ['Architektura kopii', 'Osobny backup DCNM (`appmgr backup`)', 'Platforma + aplikacje (scalone w późnym 3.x)', 'Obowiązkowy jeden backup platformy i usług'],
          ['Model aktualizacji', 'Migracja na nową OVA lub inline DCNM', '2 etapy: aktualizacja ND, potem aplikacji NDFC', 'Jeden zunifikowany cykl aktualizacji ND']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zespół operacyjny szuka w UI ND 4.1+ karty instalacji osobnej aplikacji NDFC lub starego menu L4-L7 Service Appliance',
          causes: [
            'Administratorzy przyzwyczajeni do ND 2.x/3.x szukają wgrywania paczek `.aci`/`.nap` w App Store.',
            'Procedury nadal odwołują się do starszych nazw (`Sites`, `Service Appliance`, `Route Peering`) zamiast `Fabrics` i `Service Cluster / Service Insertion`.'
          ],
          resolution: [
            'Zweryfikuj wersję ND (`ND 4.1+`) i włącz funkcje Fabric Controller bezpośrednio w ramach person/usług platformy.',
            'Zaktualizuj runbooki EuroForge pod kątem ścieżek `Manage > Fabrics` oraz `Services > Service Clusters`.'
          ]
        },
        {
          symptom: 'Test wstępny migracji ze starszego DCNM 11.x do ND-CLUSTER-01 kończy się błędem',
          causes: [
            'Źródłowa fabryka DCNM zawiera nieobsługiwane własne szablony freeform lub przełączniki ze starymi wersjami NX-OS.',
            'W bazie DCNM pozostały nierozwiązane przełączniki w stanie `Out-of-Sync` przed eksportem.'
          ],
          resolution: [
            'Uzgodnij wszystkie przełączniki `Out-of-Sync` i podnieś NX-OS do obsługiwanej macierzy przed migracją.',
            'Zweryfikuj wyeksportowaną kopię DCNM narzędziami oceny gotowości przed importem do `MSD-EUROFORGE`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym rola architektoniczna Cisco NDFC 12.x na Nexus Dashboard 3.x różni się od starszego DCNM 11.x?',
          a: 'B1-B2: DCNM był samodzielnym urządzeniem active/standby, natomiast NDFC działa jako zestaw mikroserwisów na 3-węzłowym klastrze Nexus Dashboard. Szczegóły Senior: DCNM 11.x łączył platformę oraz bazy fabryk w dwuwęzłowej parze VM. NDFC 12.x oddzielił klastrowy runtime Kubernetes (ND 3.x) od usługi kontrolera fabryk, zapewniając 3-węzłowe kworum HA, wspólne SSO i współdzieloną telemetrię z NDI. Pytanie uzupełniające: Czy NDFC leży w ścieżce danych VXLAN? Nie, jest wyłącznie pozaścieżkową płaszczyzną zarządzania i intencji.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaką zasadniczą zmianę architektoniczną wprowadziło Cisco w Nexus Dashboard 4.1+ dla NDFC, NDI i NDO?',
          a: 'B1-B2: ND 4.1+ połączył platformę Nexus Dashboard i jej aplikacje w jeden zunifikowany produkt zamiast oddzielnych paczek aplikacji. Szczegóły Senior: Zamiast aktualizować ND 3.x, a potem osobno NDFC 12.x, NDI i NDO z weryfikacją macierzy kompatybilności, ND 4.1+ osadza kontroler fabryk, telemetrię i orkiestrację multi-site bezpośrednio pod wspólnym wersjonowaniem ND, z jednym UI i zunifikowaną kopią zapasową. Pytanie uzupełniające: Jak zmieniły się nazwy usług L4-L7? Service appliance, route peering i service policy przeszły w service cluster, service function oraz service insertion.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jeśli ND-CLUSTER-01 straci jednocześnie wszystkie trzy węzły, co stanie się z aktywnym ruchem BGP EVPN między FAB-ALPHA i FAB-BETA?',
          a: 'B1-B2: Istniejący ruch data plane i sesje BGP EVPN działają dalej, ponieważ przełączniki przekazują pakiety samodzielnie. Szczegóły Senior: Underlay OSPF/IS-IS, sesje MP-BGP EVPN oraz sprzętowe tablice VXLAN NVE działają całkowicie w układach ASIC Nexus 9000 i NX-OS. Zatrzymuje się jedynie orkiestracja zmian z kontrolera, POAP, sprawdzanie zgodności i zbieranie telemetrii do czasu odzyskania kworum ND. Pytanie uzupełniające: Jakie procesy przestaną działać podczas dłuższej awarii ND? Włączanie nowych przełączników przez POAP oraz automatyczne leczenie dryfu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego podczas audytu należy odrzucić pomysł wykonywania migawek VMware vSphere na żywo dla węzłów ND-CLUSTER-01 przed aktualizacją?',
          a: 'B1-B2: Migawki działającego na żywo 3-węzłowego klastra mogą uszkodzić kworum oraz bazę etcd podczas przywracania. Szczegóły Senior: ND wykorzystuje rozproszony konsensus etcd i replikowane bazy stanu pomiędzy trzema węzłami. Niesynchroniczne migawki na żywo powodują rozbieżność dzienników i split-brain po cofnięciu. Cisco wymaga eksportu natywnej kopii Unified Backup (lub czystego wyłączenia całego klastra przed migawką offline). Pytanie uzupełniające: Co obejmuje zunifikowana kopia w ND 3.2/4.1+? Zarówno konfigurację i certyfikaty platformy ND, jak i stan zintegrowanego kontrolera fabryk.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie linii rozwojowej i terminologii kontrolerów EuroForge',
        objectives: [
          'Zestawić warstwy architektoniczne DCNM 11.x, NDFC 12.x na ND 3.x oraz ND 4.1+',
          'Przetłumaczyć starsze pojęcia Sites i L4-L7 na terminologię ND 3.2/4.1+'
        ],
        steps: [
          'Udokumentuj VIP zarządzający `ND-CLUSTER-01` (`10.250.10.10`) oraz adresy węzłów (`.11`, `.12`, `.13`) w sieciach Management i Data.',
          'Przygotuj tabelę mapującą `Sites` -> `Fabrics` oraz `Service Appliance / Route Peering / Service Policy` -> `Service Cluster / Service Function / Service Insertion`.',
          'Wskaż elementy `FAB-ALPHA`, które działają nieprzerwanie podczas całkowitej niedostępności `ND-CLUSTER-01`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. ms5d2c-ndfc-cluster-mgmt-licensing
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-cluster-mgmt-licensing',
    {
      title: 'Розгортання 3-вузлового кластера ND, висока доступність, досяжність керування та рівні ліцензування',
      designBrief:
        'Спроєктуйте відмовостійкий 3-вузловий кластер Nexus Dashboard (ND-CLUSTER-01) із чітким розділенням мереж Management і Data, пулом Persistent IP, межами кворуму та відповідністю ліцензій NX-OS Essentials/Advantage/Premier.',
      overview:
        'Промислове розгортання **Cisco Nexus Dashboard** потребує щонайменше **трьох основних вузлів** (`ND-NODE-1`, `ND-NODE-2`, `ND-NODE-3`) для формування кворуму Kubernetes/etcd. Кожен вузол розділяє трафік **Management Network** (UI/REST API, VIP, зовнішня автентифікація) та **Data (Fabric) Network** (міжвузлова синхронізація, телеметрія, виявлення комутаторів і Persistent IP). Розуміння меж відмови кворуму (витримує втрату 1 із 3 вузлів, втрачає кворум запису при падінні 2) і ліцензійних рівнів **DCN Essentials / Advantage / Premier** запобігає прихованим блокуванням онбордингу.',
      keyConcepts: [
        {
          term: 'Розділення мереж Management Network і Data Network',
          detail: 'Кожен вузол ND має два окремі інтерфейси: **Management** (`10.250.10.0/24` у `ND-CLUSTER-01`) обслуговує GUI/REST/SSH адміністраторів і NTP/DNS/TACACS+, а **Data** (`10.250.20.0/24`) — внутрішній East-West кластерний трафік, звʼязок із `mgmt0`/inband комутаторів, NXAPI/SSH та телеметрію.'
        },
        {
          term: 'Кворум 3 вузлів та пул Persistent Service IP',
          detail: 'Кластер із 3 вузлів витримує **відмову 1 вузла** (`N/2 + 1 = 2`). Cisco також вимагає пул **Persistent IP** (наприклад, `10.250.30.10-19`) для кінцевих точок POAP/DHCP/syslog/EPL і BGP-пірингу колекторів, які плавають між вузлами при перемиканні подів.'
        },
        {
          term: 'Позасмуговий `mgmt0` проти In-Band досяжності комутаторів',
          detail: 'ND/NDFC зазвичай виявляє та конфігурує комутатори через OOB `mgmt0` із мережі Data, тоді як потокова телеметрія (gRPC) і POAP часто використовують in-band досяжність або виділений VRF. Блокування NXAPI (`443`), SSH (`22`), SNMP (`161`) чи syslog (`514`) порушує роботу.'
        },
        {
          term: 'Smart Licensing та розмежування функцій DCN',
          detail: 'Керовані ND/NDFC фабрики NX-OS споживають ліцензії **Cisco Data Center Networking (DCN) Essentials, Advantage або Premier**. Оркестрація Multi-Site, розширена телеметрія та автоматизація EVPN потребують рівнів Advantage або Premier у CSSM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Двомережева адресація EuroForge ND-CLUSTER-01',
          detail:
            'Схема 3-вузлового кластера EuroForge:\n```\n  [Operators / GitOps] ---> Management VIP: 10.250.10.10/24\n                              |\n     +------------------------+------------------------+\n     |                        |                        |\n[ND-NODE-1]              [ND-NODE-2]              [ND-NODE-3]\nMgmt: 10.250.10.11       Mgmt: 10.250.10.12       Mgmt: 10.250.10.13\nData: 10.250.20.11       Data: 10.250.20.12       Data: 10.250.20.13\n     |                        |                        |\n     +---- Data / Fabric Network (10.250.20.0/24) -----+\n           Persistent IPs: 10.250.30.10-19 (POAP, Syslog, Collectors)\n           Latency budget <= 50ms RTT between nodes (prefer <10ms LAN)\n```'
        },
        {
          title: 'Форм-фактори кластера та обмеження затримки',
          detail:
            'Вузлами можуть бути фізичні UCS (`ND-NODE-G4`/`G5`), віртуальні OVA (vND) або хмарні інстанси (AWS у ND 4.1+). Міжвузлові лінки повинні мати низьку затримку (вимоги Cisco — у межах суворого порогу RTT, зазвичай `< 50 мс`, ідеально `< 10 мс` у локальному кампусі) та точну синхронізацію NTP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не розміщуйте інтерфейси Management і Data в одній підмережі, що перетинається, і не виділяйте Persistent IP з активного пулу DHCP. Перетин підмереж викликає асиметричну маршрутизацію Linux (`rp_filter`), періодичні флапи `Unreachable` і зависання подів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час початкового розгортання тримайте вузли в ізольованих VLAN доки `acs health` не підтвердить 3/3 `Ready` і пінг Persistent IP з `mgmt0` VRF `FAB-ALPHA`. Якщо один вузол вийде з ладу пізніше, не перебудовуйте весь кластер — замініть лише пошкоджений вузол за штатною процедурою заміни вузла, доки кворум із 2 вузлів залишається онлайн.'
        },
        { term: 'Детермінований відкат (Rollback)', title: 'Детермінований відкат (Rollback)', detail: 'Відкат (rollback): зберігайте перевірений зовнішній бекап кластера Nexus Dashboard для чистого відновлення без впливу на пересилання даних комутаторів.' }
      ],
      cliTitles: [
        'Перевірка кворуму ND-CLUSTER-01, розділення інтерфейсів і Persistent IP (Simulated evidence)',
        'Перевірка досяжності з комутатора FAB-ALPHA Leaf та готовності Smart Licensing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acs config show` підтверджує розділені мережі Management (`10.250.10.0/24`) і Data (`10.250.20.0/24`) із 3 вузлами та пулом `10.250.30.10-19`, а `FAB-ALPHA-L1` підтверджує досяжність `vrf management`, активний `nxapi` і ліцензії DCN.',
      comparisonTable: {
        title: 'Матриця розгортання та відмовостійкості кластера ND',
        headers: ['Топологія кластера', 'Активні вузли', 'Стійкість до відмов', 'Придатність для продакшену'],
        rows: [
          ['Одновузловий лабораторний ND (vND)', '1 вузол', '0 втрат (повний простій при перезавантаженні)', 'Лише лабораторія / PoC; непридатний для прод'],
          ['3-вузловий основний кластер (стандарт)', '3 вузли (кворум 2/3)', 'Витримує втрату 1 вузла без простою', 'Стандарт EuroForge (`ND-CLUSTER-01`)'],
          ['3 основних + 1 резервний (Standby)', '3 активних + 1 теплий резерв', 'Швидка заміна при незворотній відмові 1 вузла', 'Великі enterprise / критична HA'],
          ['Втрата 2 вузлів у 3-вузловому кластері', '1 вцілілий вузол (< кворуму)', 'Втрачено кворум запису / API', 'Data plane комутаторів працює; контролер на паузі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ND-CLUSTER-01 показує робочий Management VIP, але виявлення FAB-ALPHA падає за таймаутом NXAPI',
          causes: [
            'Міжмережевий екран між мережею Data (`10.250.20.0/24`) та `mgmt0` комутаторів блокує TCP/443 (NXAPI) або TCP/22 (SSH).',
            'Підмережі Management і Data випадково потрапили в один L2/L3 сегмент із перетином, активувавши дропи Linux `rp_filter`.'
          ],
          resolution: [
            'Перевірте двосторонню досяжність із кожного Data IP (`10.250.20.11-13`) і Persistent IP до `mgmt0` на TCP/22, TCP/443, UDP/161.',
            'Забезпечте сувору ізоляцію VLAN і підмереж між Management (`10.250.10.0/24`) і Data (`10.250.20.0/24`).'
          ]
        },
        {
          symptom: 'ND-NODE-2 переходить у NotReady після міграції ESXi, а запис у фабрики повертає помилки',
          causes: [
            'Розсинхронізація NTP або затримки сховища порушили пульси etcd на `ND-NODE-2`.',
            'Паралельне обслуговування іншого вузла зменшило кластер нижче кворуму 2/3.'
          ],
          resolution: [
            'НЕ перезавантажуйте здорові вузли одночасно; перевірте NTP і MTU/затримку мережі Data на `ND-NODE-2`.',
            'Спочатку поверніть `ND-NODE-2` у кворум (або виконайте процедуру заміни одного вузла), перш ніж чіпати `ND-NODE-1`/`3`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому промисловий кластер Cisco Nexus Dashboard вимагає мінімум три основні вузли замість двох?',
          a: 'B1-B2: Три вузли забезпечують непарний кворум консенсусу, щоб один вузол міг вийти з ладу без split-brain. Деталі Senior: ND використовує etcd і розподілені сховища Kubernetes із кворумом `floor(N/2) + 1`. У 2-вузловому кластері кворум дорівнює 2 (втрата одного блокує записи), тоді як 3-вузловий зберігає кворум при 2 живих вузлах. Уточнення: Що станеться при відмові 2 із 3 вузлів? Останній вузол втрачає кворум запису, і зміни через контролер зупиняються.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому функціональна різниця між мережею Management, мережею Data та пулом Persistent IP у Nexus Dashboard?',
          a: 'B1-B2: Management обслуговує GUI/API адміністраторів, Data — синхронізацію кластера та звʼязок із комутаторами, а Persistent IP переміщуються між вузлами для сервісів. Деталі Senior: Розділення трафіку керування (`10.250.10.0/24`) і потоку телеметрії/NXAPI (`10.250.20.0/24`) захищає GUI від перевантаження. Persistent IP (`10.250.30.x`) закріплюють сервіси POAP DHCP/HTTP та syslog при міграції подів. Уточнення: Чому підмережі Management і Data не можна перетинати? Перетин маршрутів провокує асиметричні дропи `rp_filter` у Linux.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як ліцензії NX-OS DCN Essentials, Advantage і Premier обмежують можливості автоматизації NDFC / ND?',
          a: 'B1-B2: Базове керування фабрикою працює з Essentials, тоді як EVPN Multi-Site і поглиблена телеметрія вимагають вищих рівнів. Деталі Senior: Essentials покриває базовий NX-OS і просте підключення VXLAN, Advantage відкриває повну автоматизацію VXLAN BGP EVPN і Multi-Site/DCI для `MSD-EUROFORGE`, а Premier додає глибоку аналітику Nexus Dashboard Insights. Невідповідність у CSSM блокує частину процесів або дає попередження комплаєнсу. Уточнення: Чи треба перевіряти ліцензії до brownfield-імпорту? Так, особливо для Border Gateway перед підключенням до MSD.',
          difficulty: 'Senior'
        },
        {
          q: 'Архітектор пропонує розмістити ND-NODE-1 у ДЦ1 (FAB-ALPHA), ND-NODE-2 у ДЦ2 (FAB-BETA) і ND-NODE-3 у ДЦ3 (FAB-GAMMA) через WAN із затримкою 35 мс. Які ризики ви назвете?',
          a: 'B1-B2: Розтягування кластера etcd на три WAN-майданчики загрожує нестабільністю кворуму та split-brain при джиттері лінків. Деталі Senior: Навіть коли номінальний RTT ще в межах технічного ліміту, втрати пакетів WAN, асиметричні файрволи або перевантаження DCI спричиняють часті перевибори лідера etcd і зрив синхронізації подів одразу для всіх трьох фабрик. Правильний дизайн — тримати 3-вузловий кластер в одному низькозатримковому майданчику, а DR забезпечувати через резервні бекапи або федерацію. Уточнення: Як безпечно захищати стан контролера між ДЦ? Регулярний експорт Unified Backup на віддалене сховище іншого ДЦ.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит ємності та досяжності ND-CLUSTER-01',
        objectives: [
          'Перевірити ізоляцію підмереж Management/Data і розмір пулу Persistent IP',
          'Перевірити матрицю портів між мережею Data і NX-OS mgmt0'
        ],
        steps: [
          'Складіть схему підмереж `ND-CLUSTER-01` Management (`10.250.10.0/24`), Data (`10.250.20.0/24`) і Persistent IP (`10.250.30.10-19`) без перетинів.',
          'Опишіть усі необхідні дозволи файрвола від Data/Persistent IP до комутаторів `FAB-ALPHA` (SSH 22, NXAPI 443, SNMP 161/162, POAP 67/68, HTTP/SCP, Syslog 514, gRPC).',
          'Простежте поведінку API запису `ND-CLUSTER-01` при відмові 1 вузла проти одночасної відмови 2 вузлів.'
        ]
      }
    },
    {
      title: 'Wdrożenie 3-węzłowego klastra ND, wysoka dostępność, osiągalność zarządzania i poziomy licencjonowania',
      designBrief:
        'Zaprojektuj odporny 3-węzłowy klaster Nexus Dashboard (ND-CLUSTER-01) z ścisłą separacją sieci Management i Data, pulą Persistent IP, granicami kworum oraz dopasowaniem licencji NX-OS Essentials/Advantage/Premier.',
      overview:
        'Produkcyjne wdrożenie **Cisco Nexus Dashboard** wymaga co najmniej **trzech węzłów głównych** (`ND-NODE-1`, `ND-NODE-2`, `ND-NODE-3`) tworzących klaster kworum Kubernetes/etcd. Każdy węzeł rozdziela ruch **Management Network** (UI/REST API, VIP, uwierzytelnianie zewnętrzne) od **Data (Fabric) Network** (synchronizacja międzywęzłowa, telemetria, wykrywanie przełączników i Persistent IP). Zrozumienie zachowania kworum przy awariach (przetrwanie utraty 1 z 3 węzłów, utrata kworum zapisu przy awarii 2) oraz dopasowanie licencji **DCN Essentials / Advantage / Premier** zapobiega cichym blokadom wdrożeń.',
      keyConcepts: [
        {
          term: 'Separacja sieci Management Network i Data Network',
          detail: 'Każdy węzeł ND korzysta z dwóch odrębnych interfejsów: sieć **Management** (`10.250.10.0/24` w `ND-CLUSTER-01`) obsługuje GUI/REST/SSH i NTP/DNS/TACACS+, natomiast sieć **Data** (`10.250.20.0/24`) przenosi ruch klastrowy East-West, komunikację z `mgmt0`/inband przełączników, NXAPI/SSH oraz telemetrię.'
        },
        {
          term: 'Kworum 3 węzłów i pula Persistent Service IP',
          detail: 'Klaster 3-węzłowy toleruje **awarię 1 węzła** (`N/2 + 1 = 2`). Cisco wymaga także puli **Persistent IP** (np. `10.250.30.10-19`) dla punktów końcowych POAP/DHCP/syslog/EPL oraz sesji BGP kolektorów migrujących czysto między węzłami podczas przełączania podów.'
        },
        {
          term: 'OOB `mgmt0` vs osiągalność In-Band przełączników',
          detail: 'ND/NDFC zazwyczaj wykrywa i konfiguruje przełączniki przez OOB `mgmt0` z sieci Data, podczas gdy telemetria strumieniowa (gRPC) i POAP często preferują łączność in-band lub dedykowany VRF. Zapory blokujące NXAPI (`443`), SSH (`22`), SNMP (`161`) lub syslog (`514`) przerywają wykrywanie.'
        },
        {
          term: 'Smart Licensing i warstwowe funkcje DCN',
          detail: 'Fabryki NX-OS zarządzane przez ND/NDFC zużywają licencje **Cisco Data Center Networking (DCN) Essentials, Advantage lub Premier**. Orkiestracja Multi-Site, zaawansowana telemetria oraz pełna automatyzacja VXLAN EVPN wymagają poziomów Advantage lub Premier w CSSM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dwusieciowa adresacja EuroForge ND-CLUSTER-01',
          detail:
            'Schemat 3-węzłowego klastra EuroForge:\n```\n  [Operators / GitOps] ---> Management VIP: 10.250.10.10/24\n                              |\n     +------------------------+------------------------+\n     |                        |                        |\n[ND-NODE-1]              [ND-NODE-2]              [ND-NODE-3]\nMgmt: 10.250.10.11       Mgmt: 10.250.10.12       Mgmt: 10.250.10.13\nData: 10.250.20.11       Data: 10.250.20.12       Data: 10.250.20.13\n     |                        |                        |\n     +---- Data / Fabric Network (10.250.20.0/24) -----+\n           Persistent IPs: 10.250.30.10-19 (POAP, Syslog, Collectors)\n           Latency budget <= 50ms RTT between nodes (prefer <10ms LAN)\n```'
        },
        {
          title: 'Formaty klastra i limity opóźnień',
          detail:
            'Węzłami mogą być fizyczne serwery UCS (`ND-NODE-G4`/`G5`), maszyny wirtualne OVA (vND) lub instancje chmurowe (AWS w ND 4.1+). Węzły klastra muszą mieć niskie opóźnienia L2/L3 (wytyczne Cisco stawiają ścisłe limity RTT, typowo `< 50 ms`, najlepiej `< 10 ms` w jednym kampusie) oraz zsynchronizowany czas NTP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie umieszczaj interfejsów Management i Data w nakładających się podsieciach IP ani nie przydzielaj Persistent IP z aktywnego zakresu DHCP. Nakładające się podsieci wywołują w Linuksie asymetryczne odrzucenia pakietów (`rp_filter`), okresowe stany `Unreachable` i blokadę gotowości podów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Podczas uruchamiania klastra utrzymuj węzły w izolowanych sieciach VLAN, aż `acs health` potwierdzi 3/3 `Ready`, a Persistent IP odpowiedzą na ping z `mgmt0` VRF `FAB-ALPHA`. W razie awarii pojedynczego węzła nie przebudowuj całego klastra — wymień tylko uszkodzony węzeł procedurą node-replace przy działającym kworum 2 węzłów.'
        },
        { term: 'Deterministyczne wycofanie (Rollback)', title: 'Deterministyczne wycofanie (Rollback)', detail: 'Wycofanie (rollback): utrzymuj zweryfikowaną zewnętrzną kopię zapasową klastra Nexus Dashboard do czystego odtworzenia bez wpływu na przekazywanie pakietów.' }
      ],
      cliTitles: [
        'Weryfikacja kworum ND-CLUSTER-01, separacji interfejsów i Persistent IP (Simulated evidence)',
        'Sprawdzenie osiągalności oraz gotowości Smart Licensing na przełączniku FAB-ALPHA Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acs config show` potwierdza rozdzielne sieci Management (`10.250.10.0/24`) i Data (`10.250.20.0/24`) z 3 węzłami oraz pulą `10.250.30.10-19`, natomiast `FAB-ALPHA-L1` potwierdza osiągalność `vrf management`, aktywny `nxapi` i uprawnienia DCN.',
      comparisonTable: {
        title: 'Macierz wdrożeń i odporności klastra ND na awarie',
        headers: ['Topologia klastra', 'Aktywne węzły', 'Tolerancja awarii', 'Przydatność produkcyjna'],
        rows: [
          ['Pojedynczy węzeł lab ND (vND)', '1 węzeł', '0 utrat (pełny przestój przy restarcie)', 'Wyłącznie lab / PoC; zakaz na produkcji'],
          ['3-węzłowy klaster główny (standard)', '3 węzły (kworum 2/3)', 'Przetrwa awarię 1 węzła bez przestoju', 'Standard EuroForge (`ND-CLUSTER-01`)'],
          ['3 główne + 1 węzeł Standby', '3 aktywne + 1 ciepły zapas', 'Szybka podmiana przy trwałej awarii 1 węzła', 'Duże środowiska / krytyczne HA'],
          ['Utrata 2 węzłów w klastrze 3-węzłowym', '1 działający węzeł (< kworum)', 'Utrata kworum zapisu i API', 'Data plane fabryki działa; kontroler wstrzymany']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ND-CLUSTER-01 ma aktywny Management VIP, lecz wykrywanie FAB-ALPHA kończy się przekroczeniem czasu NXAPI',
          causes: [
            'Zapora między siecią Data (`10.250.20.0/24`) a `mgmt0` przełączników odrzuca ruch TCP/443 (NXAPI) lub TCP/22 (SSH).',
            'Podsieci Management i Data skonfigurowano na nakładających się VLAN-ach L2/L3, co aktywowało odrzucenia `rp_filter`.'
          ],
          resolution: [
            'Zweryfikuj dwukierunkową osiągalność z każdego adresu Data (`10.250.20.11-13`) i Persistent IP do `mgmt0` na portach TCP/22, TCP/443, UDP/161.',
            'Wymuś ścisłą izolację VLAN i podsieci pomiędzy Management (`10.250.10.0/24`) a Data (`10.250.20.0/24`).'
          ]
        },
        {
          symptom: 'ND-NODE-2 przechodzi w stan NotReady po migracji na ESXi, a zapisy fabryk zwracają błędy',
          causes: [
            'Dryf zegara NTP lub opóźnienia pamięci masowej zakłóciły komunikację heartbeat etcd na `ND-NODE-2`.',
            'Jednoczesne prace serwisowe na drugim węźle obniżyły liczbę węzłów poniżej kworum 2/3.'
          ],
          resolution: [
            'NIE restartuj jednocześnie pozostałych zdrowych węzłów; sprawdź synchronizację NTP oraz MTU/opóźnienia sieci Data na `ND-NODE-2`.',
            'Przywróć najpierw kworum `ND-NODE-2` (lub wykonaj procedurę wymiany pojedynczego węzła), zanim tkniesz `ND-NODE-1`/`3`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego produkcyjny klaster Cisco Nexus Dashboard wymaga co najmniej trzech węzłów głównych zamiast dwóch?',
          a: 'B1-B2: Trzy węzły zapewniają nieparzyste kworum konsensusu, dzięki czemu jeden węzeł może ulec awarii bez split-brain. Szczegóły Senior: ND korzysta z etcd i rozproszonych baz Kubernetes wymagających `floor(N/2) + 1` węzłów dla kworum zapisu. Klaster 2-węzłowy ma kworum 2 (awaria jednego blokuje zapis), natomiast 3-węzłowy zachowuje kworum przy 2 działających węzłach. Pytanie uzupełniające: Co się dzieje przy utracie 2 z 3 węzłów? Ostatni węzeł traci kworum zapisu i modyfikacje z kontrolera zostają wstrzymane.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica funkcjonalna między siecią Management, siecią Data oraz pulą Persistent IP w Nexus Dashboard?',
          a: 'B1-B2: Management obsługuje dostęp GUI/API administratorów, Data obsługuje synchronizację klastra i komunikację z przełącznikami, a Persistent IP pływają między węzłami dla usług. Szczegóły Senior: Oddzielenie ruchu administracyjnego (`10.250.10.0/24`) od strumieni telemetrii i NXAPI (`10.250.20.0/24`) chroni GUI przed wysyceniem. Persistent IP (`10.250.30.x`) utrzymują stałe adresy serwerów POAP DHCP/HTTP i syslog podczas migracji podów. Pytanie uzupełniające: Dlaczego podsieci Management i Data nie mogą się nakładać? Powoduje to asymetryczne odrzucanie pakietów przez linuksowy `rp_filter`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób poziomy licencji NX-OS DCN Essentials, Advantage i Premier ograniczają funkcje automatyzacji NDFC / ND?',
          a: 'B1-B2: Podstawowe zarządzanie fabryką działa w Essentials, natomiast EVPN Multi-Site i zaawansowana analityka wymagają wyższych poziomów. Szczegóły Senior: Essentials pokrywa podstawowe przełączanie NX-OS i prosty onboarding VXLAN, Advantage odblokowuje pełną automatyzację VXLAN BGP EVPN oraz orkiestrację Multi-Site/DCI dla `MSD-EUROFORGE`, a Premier dodaje głęboką telemetrię Nexus Dashboard Insights. Brak zgodności w CSSM ogranicza funkcje lub generuje alarmy. Pytanie uzupełniające: Czy należy sprawdzić licencje przed importem brownfield? Tak, szczególnie dla Border Gateway przed dołączeniem do MSD.',
          difficulty: 'Senior'
        },
        {
          q: 'Architekt proponuje rozmieszczenie ND-NODE-1 w DC1 (FAB-ALPHA), ND-NODE-2 w DC2 (FAB-BETA) i ND-NODE-3 w DC3 (FAB-GAMMA) przez łącze WAN o RTT 35 ms. Jakie ryzyka wskażesz?',
          a: 'B1-B2: Rozciąganie klastra etcd między trzema lokalizacjami WAN grozi niestabilnością kworum i split-brain podczas wahań łącza. Szczegóły Senior: Nawet jeśli średni RTT mieści się w dopuszczalnym limicie, utrata pakietów WAN, asymetryczne reguły zapór czy zatory DCI wywołują częste elekcje lidera etcd i zrywają synchronizację podów dla wszystkich trzech fabryk jednocześnie. Bezpieczniejszą praktyką jest trzymanie 3-węzłowego klastra w jednym kampusie o niskim opóźnieniu oraz eksport kopii do DR między lokalizacjami. Pytanie uzupełniające: Jak chronić stan kontrolera między DC? Regularny eksport Unified Backup do zdalnego magazynu w drugim DC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt wymiarowania i osiągalności ND-CLUSTER-01',
        objectives: [
          'Zweryfikować separację podsieci Management/Data oraz rozmiar puli Persistent IP',
          'Zweryfikować macierz portów zapory między siecią Data a NX-OS mgmt0'
        ],
        steps: [
          'Rozrysuj podsieci `ND-CLUSTER-01` Management (`10.250.10.0/24`), Data (`10.250.20.0/24`) i Persistent IP (`10.250.30.10-19`) bez nakładania.',
          'Wypisz wszystkie wymagane reguły zapory z Data/Persistent IP do przełączników `FAB-ALPHA` (SSH 22, NXAPI 443, SNMP 161/162, POAP 67/68, HTTP/SCP, Syslog 514, gRPC).',
          'Prześledź zachowanie zapytań zapisu API `ND-CLUSTER-01` przy awarii 1 węzła względem jednoczesnej awarii 2 węzłów.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. ms5d2c-ndfc-fabric-onboarding-msd
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-fabric-onboarding-msd',
    {
      title: 'Підключення фабрик, Multi-Site Domain (MSD-EUROFORGE) та ієрархія дочірніх фабрик',
      designBrief:
        'Побудуйте батьківсько-дочірню ієрархію фабрик у ND/NDFC на базі Multi-Site Domain MSD-EUROFORGE, координуючи глобальні Site ID, Anycast BGW VIP Loopback100, пули VNI/VLAN і зовнішні фабрики Inter-Site Network (ISN).',
      overview:
        'У ND/NDFC великі корпорації не розтягують один гігантський IGP/EVPN-домен між географічно віддаленими ЦОД. Натомість інженери розгортають незалежні дочірні фабрики **Data Center VXLAN EVPN** (`Easy_Fabric`) — `FAB-ALPHA` (ASN `65101`), `FAB-BETA` (ASN `65102`) і `FAB-GAMMA` (ASN `65103`) — і приєднують їх до батьківського **Multi-Site Domain (`MSD-EUROFORGE`)**. Батьківський MSD виступає єдиним авторитетним брокером політик для спільних VRF, L2/L3 VNI, Site ID і сесій Border Gateway (`BGW`), зберігаючи незалежність локального IGP та ізоляцію відмов кожної фабрики.',
      keyConcepts: [
        {
          term: 'Батьківський MSD (`VXLAN_EVPN_MSD`) проти дочірніх фабрик',
          detail: 'У `MSD-EUROFORGE` міжсайтові VRF і мережі створюються на **рівні батьківського MSD** і вибірково розширюються на дочірні фабрики (`FAB-ALPHA`, `FAB-BETA`, `FAB-GAMMA`). Локальні VRF можуть лишатися всередині одного майданчика без витоку на Border Gateway.'
        },
        {
          term: 'Авторитетне успадкування параметрів та унікальність Site ID',
          detail: 'Кожна дочірня фабрика мусить мати унікальний **Site ID** (`101`, `102`, `103`), власний BGP ASN (`65101`, `65102`, `65103`), неперетинні Loopback0 (`10.101.255.0/24`, `10.102.255.0/24`, `10.103.255.0/24`) та VTEP Loopback1. MSD забезпечує унікальність Anycast BGW VIP (`Loopback100`).'
        },
        {
          term: 'Зовнішня фабрика (`External_Fabric`) для ядра ISN',
          detail: 'Маршрутизатори **Inter-Site Network (ISN)** між BGW фабрик `FAB-ALPHA`, `FAB-BETA` і `FAB-GAMMA` зазвичай моделюються в ND/NDFC як `External_Fabric`, щоб автоматизувати eBGP-лінків андерлею BGW-до-ISN і контролювати наскрізну топологію.'
        },
        {
          term: 'Direct-to-MSD проти Overlay-on-External DCI',
          detail: 'MSD підтримує прямий піринг BGW-до-BGW або **Multi-Site over ISN** (`Multi-Site Overlay` eBGP між Loopback0/BGW VIP поверх L3 ISN з jumbo MTU >= 9216 для переінкапсуляції VXLAN-to-VXLAN).'
        }
      ],
      architectureDetails: [
        {
          title: 'Батьківсько-дочірня ієрархія EuroForge MSD',
          detail:
            'Ієрархія `MSD-EUROFORGE` (`ND-CLUSTER-01`):\n```\n               [ MSD-EUROFORGE (Parent VXLAN_EVPN_MSD) ]\n          Shared Tenant VRFs, Extended L2/L3 VNIs, BGW Policy\n          /                      |                      \\\n         v                       v                       v\n  [FAB-ALPHA]               [FAB-BETA]              [FAB-GAMMA]\n  ASN: 65101 / Site: 101    ASN: 65102 / Site: 102  ASN: 65103 / Site: 103\n  Lo100 VIP: 10.101.254.254 Lo100 VIP: 10.102.254.254 Lo100 VIP: 10.103.254.254\n         \\                       |                       /\n          +--------> [ ISN-CORE (External_Fabric) ] <----+\n```'
        },
        {
          title: 'Правило власності VRF/Network в MSD',
          detail:
            'Після приєднання дочірньої фабрики до `MSD-EUROFORGE` спільні мульти-сайтові VRF і мережі **повинні** створюватися та редагуватися на рівні батьківського MSD, а не локально окремо в `FAB-ALPHA` і `FAB-BETA`. Ідентичні локальні VRF без власності MSD викликають колізії L3VNI/Route-Target та відхилення імпорту.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не приєднуйте робочу дочірню фабрику до `MSD-EUROFORGE`, якщо її BGP ASN, Site ID чи пули Loopback перетинаються з наявним учасником, або до перевірки jumbo MTU (`>= 9216`) в ISN. Конфлікт пулів призводить до помилок перерахунку MSD або дублювання маршрутів Anycast BGW VIP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Підключайте дочірні фабрики по одній (спершу `FAB-ALPHA`, перевірте перегляд `Recalculate` до `Deploy`), зробіть бекап конфігурації фабрики в NDFC перед приєднанням `FAB-BETA`, і за потреби відʼєднайте нову фабрику від `MSD-EUROFORGE` та відновіть попередній знімок.'
        }
      ],
      cliTitles: [
        'Перевірка згенерованої MSD конфігурації Multi-Site BGW на FAB-ALPHA-BGW1 (Simulated evidence)',
        'Перевірка міжсайтового пірингу EVPN L2VPN Multi-Site між FAB-ALPHA та FAB-BETA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `FAB-ALPHA-BGW1` демонструє `evpn multisite border-gateway 101` на `loopback100` (`10.101.254.254/32`), активні `dci-links` і `fabric-links`, а також сесії `l2vpn evpn` eBGP у стані `Established` до `FAB-BETA` (`65102`) і `FAB-GAMMA` (`65103`).',
      comparisonTable: {
        title: 'Ієрархія та розподіл адресації мультифабрики EuroForge',
        headers: ['Обʼєкт фабрики', 'Тип шаблону NDFC', 'BGP ASN / Site ID', 'Underlay Lo0 / BGW VIP Lo100'],
        rows: [
          ['`MSD-EUROFORGE`', 'VXLAN EVPN Multi-Site (`VXLAN_EVPN_MSD`)', 'Батьківський брокер (без власного ASN)', 'Володіє спільними VRF, VNI, політиками BGW'],
          ['`FAB-ALPHA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65101` / Site `101`', '`10.101.255.0/24` / VIP `10.101.254.254`'],
          ['`FAB-BETA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65102` / Site `102`', '`10.102.255.0/24` / VIP `10.102.254.254`'],
          ['`FAB-GAMMA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65103` / Site `103`', '`10.103.255.0/24` / VIP `10.103.254.254`'],
          ['`ISN-CORE`', 'External Connectivity (`External_Fabric`)', 'ASN `65100` (ядро ISN)', 'Андерлей BGW і jumbo MTU >= 9216']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Приєднання дочірньої фабрики до MSD-EUROFORGE зривається під час майстра MSD',
          causes: [
            'Дочірня фабрика (`FAB-GAMMA`) має дубльований Site ID або перетин пулу Loopback/VTEP із `FAB-BETA`.',
            'У двох дочірніх фабриках незалежно створено VRF або Network з однаковим іменем і суперечливими параметрами.'
          ],
          resolution: [
            'Призначте унікальний Site ID (`103`) та неперетинні підмережі Loopback/VTEP до приєднання до MSD.',
            'Узгодьте чи видаліть локальні дублікати VRF, щоб єдиним власником став `MSD-EUROFORGE`.'
          ]
        },
        {
          symptom: 'Сесії eBGP EVPN між BGW FAB-ALPHA та FAB-BETA у стані Established, але міжсайтовий VXLAN-трафік губить великі пакети',
          causes: [
            'Один із хопів у `ISN-CORE` не підтримує jumbo MTU (`>= 9216`), відкидаючи інкапсульовані VXLAN-кадри 1500B+ із DF-бітом.',
            'На `FAB-ALPHA-BGW1` інтерфейсу `nve1` бракує `multisite border-gateway interface loopback100` або відстеження `dci-links`.'
          ],
          resolution: [
            'Перевірте наскрізний MTU командою `ping <remote-bgw-lo0> df-bit packet-size 9000` і підніміть MTU по всьому ISN.',
            'Виконайте `Recalculate` у `MSD-EUROFORGE` і переконайтеся, що `show nve multisite dci-links` / `fabric-links` мають стан `Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому NDFC використовує батьківську фабрику MSD над дочірніми Easy_Fabric замість керування однією величезною фабрикою між ДЦ?',
          a: 'B1-B2: Батьківський MSD ізолює локальні домени відмов IGP та Route Reflector у кожному ДЦ, централізуючи лише міжсайтові політики VRF/VNI. Деталі Senior: Кожна дочірня фабрика (`FAB-ALPHA`, `FAB-BETA`) має власний IGP-андерлей, ASN і локальний EVPN control plane, тому коливання в ДЦ1 не руйнує ДЦ2. `MSD-EUROFORGE` координує лише міжсайтові розширення, Site ID та сесії BGW EVPN. Уточнення: Де створювати спільні міжсайтові VRF? Завжди на рівні батьківського MSD, а не в окремих дочірніх фабриках.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яку функцію виконує Loopback100 (Anycast BGW VIP), згенерований NDFC на Border Gateway усередині дочірньої фабрики?',
          a: 'B1-B2: Loopback100 — це спільний мульти-сайтовий VTEP IP усіх BGW одного майданчика, щоб віддалені сайти балансували трафік між ними. Деталі Senior: BGW у `FAB-BETA` інкапсулюють VXLAN-фрейми на VIP `FAB-ALPHA` (`10.101.254.254/32`) замість індивідуальних Loopback1, забезпечуючи ECMP між `BGW1` і `BGW2` та швидке перемикання без повторного вивчення MAC. Уточнення: Чому всі BGW однієї фабрики мають мати однаковий Site ID? Щоб їхні EVPN-маршрути мали ідентичний ідентифікатор походження сайту і не утворювали петель.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Навіщо моделювати Inter-Site Network (ISN), що зʼєднує FAB-ALPHA, FAB-BETA та FAB-GAMMA, як External_Fabric у ND/NDFC?',
          a: 'B1-B2: Представлення ISN як External_Fabric дає змогу автоматизувати чи моніторити граничні лінки BGW-до-ядра та BGP-піринг. Деталі Senior: Маршрутизатори ISN зазвичай не є VXLAN-комутаторами (це WAN/core пристрої поза шаблонами Leaf-Spine). `External_Fabric` описує зовнішній ASN (`65100`), автоматизує інтерфейси `dci-tracking` на BGW і дає наскрізну візуалізацію топології. Уточнення: Що буде при хибній класифікації `dci-links` як `fabric-links`? Ізоляція та відпрацювання відмов BGW спрацюють некоректно.',
          difficulty: 'Senior'
        },
        {
          q: 'Молодший інженер вручну створив VRF `CORP-APP` локально в FAB-ALPHA та в FAB-BETA з різними L3VNI до підключення обох до MSD-EUROFORGE. Що зламається і як виправити?',
          a: 'B1-B2: Конфліктні локальні визначення VRF спричиняють колізії політик MSD та блокують міжсайтове розширення. Деталі Senior: MSD вимагає узгодженої власності VRF/L3VNI з батьківського домену. Незалежні локальні VRF зривають перевірку імпорту або розривають узгодженість Route-Target між BGW. Виправлення: зняти резервні копії, узгодити атрибути VRF/VNI (або перенести навантаження на VRF під керуванням MSD), виконати `Recalculate` та перевірити превʼю перед розгортанням. Уточнення: Який екран показує статус розгортання MSD VRF по фабриках? Матриця вкладень VRF у MSD.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування ієрархії фабрик MSD-EUROFORGE',
        objectives: [
          'Розмежувати зони власності батьківського MSD і дочірніх фабрик',
          'Перевірити Site ID BGW, Loopback100 та стани відстеження лінків ISN'
        ],
        steps: [
          'Задайте налаштування `MSD-EUROFORGE` і приєднайте `FAB-ALPHA` (Site 101, AS 65101) та `FAB-BETA` (Site 102, AS 65102).',
          'Переконайтеся, що створення спільного VRF `TENANT-PROD` на рівні `MSD-EUROFORGE` чисто поширює політику L3VNI на обидві дочірні фабрики.',
          'Розберіть вивід `show nve multisite dci-links` та наслідки втрати всіх `dci-links` за таймера `delay-restore time 300`.'
        ]
      }
    },
    {
      title: 'Onboarding fabryk, Multi-Site Domain (MSD-EUROFORGE) i hierarchia fabryk podrzędnych',
      designBrief:
        'Zaprojektuj hierarchię nadrzędno-podrzędną fabryk w ND/NDFC z domeną Multi-Site Domain MSD-EUROFORGE, koordynując globalne Site ID, Anycast BGW VIP Loopback100, pule VNI/VLAN oraz zewnętrzną fabrykę Inter-Site Network (ISN).',
      overview:
        'W ND/NDFC duże przedsiębiorstwa nie rozciągają jednej ogromnej domeny IGP/EVPN między rozproszonymi geograficznie centrami danych. Zamiast tego wdraża się niezależne fabryki podrzędne **Data Center VXLAN EVPN** (`Easy_Fabric`) — `FAB-ALPHA` (ASN `65101`), `FAB-BETA` (ASN `65102`) i `FAB-GAMMA` (ASN `65103`) — oraz dołącza je jako członków nadrzędnej domeny **Multi-Site Domain (`MSD-EUROFORGE`)**. Nadrzędne MSD pełni rolę autorytatywnego brokera polityk dla współdzielonych VRF, L2/L3 VNI, Site ID i sesji Border Gateway (`BGW`), podczas gdy każda fabryka zachowuje własny underlay IGP i izolację awarii.',
      keyConcepts: [
        {
          term: 'Nadrzędne MSD (`VXLAN_EVPN_MSD`) vs fabryki podrzędne',
          detail: 'W `MSD-EUROFORGE` międzyośrodkowe VRF i sieci definiuje się na **poziomie nadrzędnego MSD** i wybiórczo rozszerza na wybrane fabryki (`FAB-ALPHA`, `FAB-BETA`, `FAB-GAMMA`). Lokalne VRF mogą pozostać w jednej fabryce bez propagacji na BGW.'
        },
        {
          term: 'Dziedziczenie parametrów i unikalność Site ID',
          detail: 'Każda fabryka podrzędna wymaga unikalnego **Site ID** (`101`, `102`, `103`), odrębnego BGP ASN (`65101`, `65102`, `65103`), rozłącznych pul Loopback0 (`10.101.255.0/24`, `10.102.255.0/24`, `10.103.255.0/24`) i VTEP Loopback1. MSD wymusza unikalność Anycast BGW VIP (`Loopback100`).'
        },
        {
          term: 'Fabryka zewnętrzna (`External_Fabric`) dla rdzenia ISN',
          detail: 'Routery **Inter-Site Network (ISN)** łączące bramy BGW fabryk `FAB-ALPHA`, `FAB-BETA` i `FAB-GAMMA` modeluje się w ND/NDFC jako `External_Fabric`, co pozwala automatyzować łącza underlay eBGP BGW-ISN i monitorować topologię.'
        },
        {
          term: 'Direct-to-MSD vs Overlay-on-External DCI',
          detail: 'MSD obsługuje bezpośredni peering BGW-BGW lub **Multi-Site over ISN** (`Multi-Site Overlay` eBGP pomiędzy Loopback0/BGW VIP przez warstwę L3 ISN z obsługą jumbo MTU >= 9216 dla reenkapsulacji VXLAN-to-VXLAN).'
        }
      ],
      architectureDetails: [
        {
          title: 'Hierarchia nadrzędno-podrzędna EuroForge MSD',
          detail:
            'Hierarchia `MSD-EUROFORGE` (`ND-CLUSTER-01`):\n```\n               [ MSD-EUROFORGE (Parent VXLAN_EVPN_MSD) ]\n          Shared Tenant VRFs, Extended L2/L3 VNIs, BGW Policy\n          /                      |                      \\\n         v                       v                       v\n  [FAB-ALPHA]               [FAB-BETA]              [FAB-GAMMA]\n  ASN: 65101 / Site: 101    ASN: 65102 / Site: 102  ASN: 65103 / Site: 103\n  Lo100 VIP: 10.101.254.254 Lo100 VIP: 10.102.254.254 Lo100 VIP: 10.103.254.254\n         \\                       |                       /\n          +--------> [ ISN-CORE (External_Fabric) ] <----+\n```'
        },
        {
          title: 'Zasada własności VRF/Network w MSD',
          detail:
            'Po dołączeniu fabryki podrzędnej do `MSD-EUROFORGE` współdzielone VRF i sieci multi-site **muszą** być tworzone oraz edytowane na poziomie nadrzędnego MSD — nigdy niezależnie w `FAB-ALPHA` i `FAB-BETA`. Lokalne VRF o identycznych nazwach bez własności MSD powodują kolizje L3VNI/Route-Target i odrzucenie importu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie dołączaj produkcyjnej fabryki podrzędnej do `MSD-EUROFORGE`, jeśli jej lokalny BGP ASN, Site ID lub pule Loopback nakładają się na istniejącego członka, ani przed sprawdzeniem jumbo MTU (`>= 9216`) w całym ISN. Nakładające się pule wywołują błędy przeliczenia MSD lub duplikację Anycast BGW VIP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Dołączaj fabryki podrzędne pojedynczo (najpierw `FAB-ALPHA`, weryfikuj podgląd `Recalculate` przed `Deploy`), wykonaj kopię zapasową konfiguracji fabryki w NDFC przed dołączeniem `FAB-BETA`, a w razie niepożądanych zmian BGW odłącz nową fabrykę od `MSD-EUROFORGE` i przywróć poprzednią migawkę.'
        }
      ],
      cliTitles: [
        'Weryfikacja wygenerowanej przez MSD konfiguracji Multi-Site BGW na FAB-ALPHA-BGW1 (Simulated evidence)',
        'Sprawdzenie międzyośrodkowych sesji EVPN L2VPN Multi-Site między FAB-ALPHA i FAB-BETA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `FAB-ALPHA-BGW1` wykazuje `evpn multisite border-gateway 101` powiązane z `loopback100` (`10.101.254.254/32`), aktywne `dci-links` i `fabric-links` oraz sesje eBGP `l2vpn evpn` w stanie `Established` do `FAB-BETA` (`65102`) i `FAB-GAMMA` (`65103`).',
      comparisonTable: {
        title: 'Hierarchia i alokacja adresacji wielofabrycznej EuroForge',
        headers: ['Obiekt fabryki', 'Typ szablonu NDFC', 'BGP ASN / Site ID', 'Underlay Lo0 / BGW VIP Lo100'],
        rows: [
          ['`MSD-EUROFORGE`', 'VXLAN EVPN Multi-Site (`VXLAN_EVPN_MSD`)', 'Broker nadrzędny (bez własnego ASN)', 'Właściciel wspólnych VRF, VNI, polityk BGW'],
          ['`FAB-ALPHA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65101` / Site `101`', '`10.101.255.0/24` / VIP `10.101.254.254`'],
          ['`FAB-BETA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65102` / Site `102`', '`10.102.255.0/24` / VIP `10.102.254.254`'],
          ['`FAB-GAMMA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65103` / Site `103`', '`10.103.255.0/24` / VIP `10.103.254.254`'],
          ['`ISN-CORE`', 'External Connectivity (`External_Fabric`)', 'ASN `65100` (rdzeń ISN)', 'Przenosi underlay BGW i jumbo MTU >= 9216']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dołączenie fabryki podrzędnej do MSD-EUROFORGE kończy się błędem w kreatorze MSD',
          causes: [
            'Fabryka podrzędna (`FAB-GAMMA`) ma zduplikowany Site ID lub nakładającą się pulę IP Loopback/VTEP z `FAB-BETA`.',
            'VRF lub Network o tej samej nazwie istnieje już niezależnie w dwóch fabrykach podrzędnych ze sprzecznymi parametrami.'
          ],
          resolution: [
            'Przypisz unikalny Site ID (`103`) i rozłączne podsieci Loopback/VTEP przed powiązaniem z MSD.',
            'Ujednolić lub usuń lokalne duplikaty VRF, aby `MSD-EUROFORGE` przejęło wyłączną własność.'
          ]
        },
        {
          symptom: 'Sesje eBGP EVPN między BGW FAB-ALPHA i FAB-BETA działają, lecz ruch VXLAN między ośrodkami gubi duże ramki',
          causes: [
            'Jeden ze skoków w `ISN-CORE` nie ma jumbo MTU (`>= 9216`), cicho odrzucając ramki VXLAN 1500B+ z bitem DF.',
            'Interfejsowi `nve1` na `FAB-ALPHA-BGW1` brakuje `multisite border-gateway interface loopback100` lub śledzenia `dci-links`.'
          ],
          resolution: [
            'Sprawdź MTU od końca do końca poleceniem `ping <remote-bgw-lo0> df-bit packet-size 9000` i podnieś MTU na całym ISN.',
            'Uruchom `Recalculate` w `MSD-EUROFORGE` i zweryfikuj stan `Up` w `show nve multisite dci-links` / `fabric-links`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NDFC stosuje nadrzędną fabrykę MSD nad podrzędnymi Easy_Fabric zamiast zarządzać jedną ogromną fabryką między centrami danych?',
          a: 'B1-B2: Nadrzędne MSD izoluje lokalne domeny awarii IGP i Route Reflectorów w każdym ośrodku, centralizując tylko politykę VRF/VNI między lokalizacjami. Szczegóły Senior: Każda fabryka podrzędna (`FAB-ALPHA`, `FAB-BETA`) prowadzi własny underlay IGP, numer AS i lokalny control plane EVPN, dzięki czemu niestabilność w DC1 nie destabilizuje DC2. `MSD-EUROFORGE` koordynuje wyłącznie rozszerzenia międzyośrodkowe, Site ID oraz sesje BGW EVPN. Pytanie uzupełniające: Gdzie tworzyć współdzielone VRF multi-site? Zawsze na poziomie nadrzędnego MSD.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaką funkcję pełni Loopback100 (Anycast BGW VIP) generowany przez NDFC na bramach Border Gateway w fabryce podrzędnej?',
          a: 'B1-B2: Loopback100 to współdzielony adres VTEP multi-site wszystkich BGW w ośrodku, umożliwiający równoważenie obciążenia ze zdalnych lokalizacji. Szczegóły Senior: BGW w `FAB-BETA` enkapsulują ramki VXLAN w kierunku VIP `FAB-ALPHA` (`10.101.254.254/32`) zamiast indywidualnych Loopback1, co daje ECMP między `BGW1` i `BGW2` oraz szybkie przełączenie bez ponownej nauki MAC. Pytanie uzupełniające: Dlaczego wszystkie BGW jednej fabryki muszą mieć ten sam Site ID? Aby ich trasy EVPN miały identyczne pochodzenie ośrodka i nie tworzyły pętli.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego sieć Inter-Site Network (ISN) łączącą FAB-ALPHA, FAB-BETA i FAB-GAMMA warto zamodelować jako External_Fabric w ND/NDFC?',
          a: 'B1-B2: Modelowanie ISN jako External_Fabric pozwala NDFC automatyzować lub monitorować łącza brzegowe BGW-rdzeń oraz peering BGP. Szczegóły Senior: Routery ISN to często urządzenia WAN/rdzeniowe spoza szablonów Leaf-Spine VXLAN. `External_Fabric` odwzorowuje zewnętrzny ASN (`65100`), automatyzuje interfejsy `dci-tracking` na BGW i zapewnia pełną widoczność topologii. Pytanie uzupełniające: Co grozi przy błędnym oznaczeniu `dci-links` jako `fabric-links`? Izolacja i przełączanie awaryjne BGW zadziałają błędnie.',
          difficulty: 'Senior'
        },
        {
          q: 'Młodszy inżynier ręcznie utworzył VRF `CORP-APP` lokalnie w FAB-ALPHA oraz FAB-BETA z różnymi L3VNI przed podpięciem obu do MSD-EUROFORGE. Co przestanie działać i jak to naprawić?',
          a: 'B1-B2: Sprzeczne lokalne definicje VRF powodują kolizje polityk MSD i odrzucenie rozszerzenia międzyośrodkowego. Szczegóły Senior: MSD wymaga spójnego VRF/L3VNI zarządzanego z domeny nadrzędnej. Niezależne lokalne VRF powodują odrzucenie wdrożenia lub rozjechanie Route-Target na BGW. Naprawa polega na wykonaniu kopii konfiguracji, ujednoliceniu VRF pod własnością MSD, uruchomieniu `Recalculate` i weryfikacji podglądu przed wdrożeniem. Pytanie uzupełniające: Który widok NDFC pokazuje status wdrożenia VRF w MSD? Macierz powiązań VRF dla fabryk podrzędnych.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie hierarchii fabryk MSD-EUROFORGE',
        objectives: [
          'Rozgraniczyć własność obiektów między nadrzędnym MSD i fabrykami podrzędnymi',
          'Zweryfikować Site ID BGW, Loopback100 oraz stany śledzenia łączy ISN'
        ],
        steps: [
          'Zdefiniuj ustawienia `MSD-EUROFORGE` i dołącz `FAB-ALPHA` (Site 101, AS 65101) oraz `FAB-BETA` (Site 102, AS 65102).',
          'Potwierdź, że utworzenie współdzielonego VRF `TENANT-PROD` na poziomie `MSD-EUROFORGE` czysto propaguje politykę L3VNI do obu fabryk.',
          'Przeanalizuj wynik `show nve multisite dci-links` oraz zachowanie przy utracie wszystkich `dci-links` z timerem `delay-restore time 300`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. ms5d2c-ndfc-brownfield-vs-greenfield
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-brownfield-vs-greenfield',
    {
      title: 'Зелене поле (Greenfield) проти Brownfield-виявлення та ризики імпорту через Seed-Switch',
      designBrief:
        'Порівняйте Day-0 автоматизацію POAP для чистих фабрик із brownfield-імпортом чинних NX-OS фабрик, детально розберіть обхід сусідів CDP/LLDP від seed-комутатора, зіставлення шаблонів і небезпеку передчасного Recalculate and Deploy.',
      overview:
        'Онбординг комутаторів у Nexus Dashboard / NDFC іде одним із двох принципово різних шляхів: **Greenfield** (нові чисті комутатори через POAP або Day-0 bootstrap, де NDFC володіє кожним рядком конфігурації) або **Brownfield** (перехоплення керування вже робочою фабрикою без переривання трафіку). Brownfield-імпорт — одна з найризикованіших операцій у роботі з контролером: якщо параметри фабрики в NDFC не збігаються з реальним андерлеєм/оверлеєм (OSPF area, BGP ASN, NVE Loopback ID, Anycast GW MAC), натискання **Deploy** до аудиту **Pending Config** може видалити робочий CLI або скинути BGP/NVE.',
      keyConcepts: [
        {
          term: 'Режим Greenfield (`Deploy` і володіння POAP)',
          detail: 'У режимі Greenfield комутатори стартують після `write erase` з базовим `mgmt0` або повним **POAP (Power-On Auto Provisioning)**. NDFC детерміністично генерує 100% андерлею, оверлею, vPC та портів хостів із шаблонів.'
        },
        {
          term: 'Виявлення через Seed-Switch CDP/LLDP і `Preserve Config = true`',
          detail: 'Під час Brownfield-імпорту оператор задає IP **Seed-комутатора** (наприклад, `FAB-ALPHA-S1`), облікові дані та глибину хопів (`Preserve Config = true`). NDFC обходить сусідів CDP/LLDP, додає пристрої й розбирає `show running-config` крізь шаблони фабрики.'
        },
        {
          term: 'Розбір намірів проти нерозпізнаного CLI -> Freeform-політики',
          detail: 'Рядки, що відповідають шаблонам NDFC (BGP, OSPF, VRF, Network, vPC), перетворюються на структуровані обʼєкти наміру. Нестандартні налаштування (особливі QoS, ACL) потрапляють у **Freeform** або позначаються на видалення при конфлікті параметрів.'
        },
        {
          term: 'Ніколи не натискайте "Recalculate and Deploy" наосліп при Brownfield-імпорті',
          detail: 'Одразу після імпорту комутатори часто світяться `Out-of-Sync` або `Pending` через бажання NDFC нормалізувати описи чи дрібні параметри. Інженер **зобовʼязаний** спершу прочитати **Pending Config** / **Side-by-Side Diff** рядок за рядком.'
        }
      ],
      architectureDetails: [
        {
          title: 'Автомат станів Greenfield проти Brownfield-імпорту',
          detail:
            'Ворота безпечного Brownfield-імпорту (прийняття `FAB-BETA`):\n```\n[1. Freeze CLI changes] -> [2. Match Fabric Settings to Running Config (ASN/OSPF/VTEP/GW-MAC)]\n   -> [3. Seed Discovery (Preserve Config = YES, Max Hops = 2)]\n   -> [4. Assign Switch Roles (Leaf/Spine/BGW)] -> [5. Recalculate Config ONLY (NO DEPLOY!)]\n   -> [6. Inspect Pending Diff / Negate "no ..." deletions via Freeform] -> [7. Staged Deploy]\n```'
        },
        {
          title: 'Критичні параметри узгодження Brownfield',
          detail:
            'Перед імпортом `FAB-BETA` необхідно заздалегідь узгодити параметри шаблону фабрики з реальним NX-OS: протокол андерлею (`OSPF`/`IS-IS`), область/тег процесу, BGP ASN (`65102`), Anycast Gateway MAC (`fabric forwarding anycast-gateway-mac`), VTEP `Loopback1`, джерело `NVE` та VRF peer-keepalive у `vPC`. Розбіжності породжують руйнівні команди `no ...`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не імпортуйте робочу фабрику з `Preserve Config = false` (це зітре конфігурацію) і не запускайте `Deploy Config` одразу після виявлення, не перевіривши кожен рядок `no ...` у `Pending Config`. Помилковий Anycast Gateway MAC чи ID Loopback змусить NDFC видалити та перестворити `interface nve1`, поклавши всі тунелі VXLAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'До початку brownfield-імпорту `FAB-BETA` зніміть `checkpoint pre-ndfc-import` і зовнішній бекап `show running-config` на кожному комутаторі, заморозьте ручні зміни CLI й працюйте лише через `Recalculate` без `Deploy`. Якщо розгортання зашкодило, виконайте `rollback running-config checkpoint pre-ndfc-import` через OOB консоль/SSH.'
        }
      ],
      cliTitles: [
        'Передімпортний аудит на робочому комутаторі перед Brownfield-виявленням (Simulated evidence)',
        'Імітація інспекції Pending-Config Diff, що виявляє небезпечне видалення (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): передімпортний аудит фіксує `checkpoint pre-ndfc-import` і точні значення Anycast GW MAC / BGP ASN / OSPF / NVE, а інспекція `Pending Config` вчасно зупиняє руйнівний рядок `no fabric forwarding anycast-gateway-mac` до запису на `FAB-BETA-L1`.',
      comparisonTable: {
        title: 'Greenfield POAP проти Brownfield-імпорту через Seed-Switch',
        headers: ['Операційний критерій', 'Greenfield (POAP / Bootstrap)', 'Brownfield (чинна робоча фабрика)'],
        rows: [
          ['Початковий стан комутатора', '`write erase` / заводські налаштування', 'Робочий трафік, активний running-config'],
          ['Механізм виявлення', 'POAP DHCP + скрипт -> ND Persistent IP', 'Seed IP + обхід сусідів CDP/LLDP (`Preserve Config=true`)'],
          ['Узгодження параметрів', 'NDFC сам задає пули IP, ASN, MAC із Day 0', 'Інженер мусить підігнати налаштування NDFC під робочу мережу'],
          ['Нерозпізнаний CLI', 'Відсутній (100% із шаблонів)', 'Переноситься у Freeform або позначається до видалення (`no ...`)'],
          ['Головний ризик простою', 'Недоступність POAP DHCP або образу', 'Передчасний `Deploy`, що стирає живі BGP, NVE або GW MAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виявлення через Seed-Switch імпортує Spine-1 і Spine-2, але пропускає половину Leaf-комутаторів у FAB-BETA',
          causes: [
            '`Max Hops` виставлено в `0` або `1`, або на P2P-лінках Spine-Leaf вимкнено CDP/LLDP.',
            'Частина адрес `mgmt0` Leaf-комутаторів недоступна з мережі Data ND (`10.250.20.0/24`) або має інші облікові дані.'
          ],
          resolution: [
            'Перевірте `feature lldp` / `cdp enable` на аплінках Spine-Leaf і встановіть `Max Hops` >= `2`.',
            'Підтвердьте доступність кожного `mgmt0` із Data IP `ND-CLUSTER-01` за єдиними обліковими даними SSH/NXAPI.'
          ]
        },
        {
          symptom: 'Після brownfield-імпорту та Recalculate 18 Leaf-комутаторів показують у Pending Config видалення кастомних QoS/CoPP',
          causes: [
            'Користувацькі налаштування CoPP/QoS не зіставилися зі стандартним шаблоном NDFC і не були обгорнуті у Freeform.',
            'Базові налаштування `CoPP` або `PM` у фабриці відрізняються від робочої конфігурації.'
          ],
          resolution: [
            'НЕ натискайте Deploy; перенесіть позначені нестандартні блоки у `switch_freeform` або власний шаблон політики.',
            'Повторіть `Recalculate` (без Deploy), доки в `Pending Config` не зникнуть усі небажані `no ...`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому принципова різниця між Greenfield POAP і Brownfield-виявленням у Nexus Dashboard / NDFC?',
          a: 'B1-B2: Greenfield будує чисті фабричні комутатори з шаблонів, а Brownfield переймає вже робочі комутатори зі збереженням конфігурації. Деталі Senior: Greenfield через POAP завантажує чистий baseline (`Easy_Fabric`), тоді як Brownfield підключається до seed-комутатора, обходить сусідів CDP/LLDP із `Preserve Config = true` та розбирає робочий CLI у наміри NDFC й Freeform. Уточнення: Де вищий ризик живого простою? У Brownfield, якщо налаштування фабрики не збігаються з реальним CLI до першого Deploy.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому не можна наосліп натискати "Recalculate and Deploy" одразу після імпорту brownfield-фабрики?',
          a: 'B1-B2: NDFC може згенерувати команди `no`, що зітруть робочі налаштування BGP, NVE або Anycast Gateway за невідповідності шаблонів. Деталі Senior: Під час перерахунку NDFC порівнює шаблонний вивід із розібраним running-config. Будь-яка різниця в Anycast GW MAC, області OSPF, джерелі NVE чи нерозібраних ACL перетворюється на руйнівні `no ...` у `Pending Config`. Оператор спершу інспектує diff. Уточнення: Як зберегти легітимний нестандартний CLI? Через `switch_freeform` або `interface_freeform`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Під час brownfield-імпорту FAB-BETA контролер бачить Spine-1, але не виявляє Leaf-1..Leaf-8. Які три перевірки локалізують причину?',
          a: 'B1-B2: Перевірте протоколи виявлення сусідів (CDP/LLDP), кількість хопів і досяжність ND до `mgmt0` кожного Leaf. Деталі Senior: Переконайтеся, що (1) на лінках Spine-Leaf увімкнено CDP/LLDP і `Max Hops >= 2`, (2) Data/Management IP кластера ND досягають кожного `mgmt0` по SSH/NXAPI (`TCP 22/443`), і (3) паролі/SNMP збігаються на всіх пристроях, а не лише на seed-вузлі. Уточнення: Що робити, якщо Leaf доступні лише in-band? Налаштувати виявлення через in-band інтерфейс/VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Ваша команда має перевести 40-лістову brownfield EVPN-фабрику під керування NDFC із нульовою толерантністю до втрати пакетів. Опишіть покроковий регламент до стану In-Sync.',
          a: 'B1-B2: Заморозьте зміни CLI, зробіть checkpoint на комутаторах, вирівняйте параметри фабрики, виконайте виявлення з Preserve Config, перевірте Pending diff і розгортайте поетапно. Деталі Senior: (1) Введіть заморозку ручних правок і зробіть `checkpoint` на всіх 40 комутаторах; (2) зберіть точні ASN, OSPF/IS-IS, Loopback ID та Anycast GW MAC у Fabric Settings; (3) запустіть виявлення з `Preserve Config=true` і призначте ролі; (4) виконайте лише `Recalculate` та приберіть усі `no ...` через налаштування або Freeform; (5) спершу протестуйте `Deploy` на некритичній парі Leaf і перевірте BGP/NVE перед рештою. Уточнення: Як відкотитися, якщо один Leaf втратить NXAPI чи трафік? `rollback running-config checkpoint` через OOB консоль.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Чекліст безпечного Brownfield-імпорту для FAB-BETA',
        objectives: [
          'Зняти обовʼязкові параметри узгодження фабрики до seed-виявлення',
          'Продемонструвати безпечний розбір diff лише після Recalculate'
        ],
        steps: [
          'Виконайте передімпортний аудит на умовному `FAB-BETA-L1`, щоб зафіксувати Anycast GW MAC, BGP ASN, тег OSPF та джерело NVE.',
          'Пройдіть виявлення з `Preserve Config = true`, призначте ролі Spine/Leaf/BGW і виконайте ТІЛЬКИ `Recalculate`.',
          'Знайдіть небезпечний рядок `no ...` у `Pending Config` і усуньте його виправленням Fabric Settings без натискання Deploy.'
        ]
      }
    },
    {
      title: 'Greenfield vs Brownfield Discovery oraz ryzyka bezpiecznego importu przez Seed-Switch',
      designBrief:
        'Porównaj automatyzację Day-0 POAP w środowiskach greenfield z odkrywaniem brownfield istniejących fabryk NX-OS, omawiając przeszukiwanie sąsiadów CDP/LLDP od przełącznika seed, dopasowanie szablonów oraz ryzyko przedwczesnego Recalculate and Deploy.',
      overview:
        'Wdrażanie przełączników do Nexus Dashboard / NDFC przebiega jedną z dwóch zasadniczo odmiennych ścieżek: **Greenfield** (fabrycznie czyste przełączniki uruchamiane przez POAP lub bootstrap Day-0, gdzie NDFC kontroluje każdą linię konfiguracji) albo **Brownfield** (przejęcie działającej produkcyjnie fabryki NX-OS bez przerywania przekazywania ruchu). Import brownfield jest jedną z najbardziej ryzykownych operacji kontrolera: jeśli ustawienia fabryki w NDFC nie pokrywają się z działającym underlay/overlay (obszar OSPF, BGP ASN, NVE Loopback ID, Anycast GW MAC), kliknięcie **Deploy** przed audytem **Pending Config** może skasować działający CLI lub zresetować sesje BGP/NVE.',
      keyConcepts: [
        {
          term: 'Tryb Greenfield (`Deploy` i własność POAP)',
          detail: 'W trybie Greenfield przełączniki startują po `write erase` z minimalną konfiguracją `mgmt0` lub pełnym **POAP (Power-On Auto Provisioning)**. NDFC deterministycznie generuje 100% warstw underlay, overlay, vPC oraz portów hostów z szablonów.'
        },
        {
          term: 'Odkrywanie Seed-Switch CDP/LLDP i `Preserve Config = true`',
          detail: 'W imporcie Brownfield operator podaje adres IP **Seed-Switcha** (np. `FAB-ALPHA-S1`), dane logowania i liczbę skoków (`Preserve Config = true`). NDFC przechodzi po sąsiadach CDP/LLDP, importuje przełączniki i parsuje `show running-config` względem szablonów.'
        },
        {
          term: 'Parsowanie intencji vs nierozpoznany CLI -> polityki Freeform',
          detail: 'Sekcje zgodne z szablonami NDFC (BGP, OSPF, VRF, Network, vPC) stają się ustrukturyzowanymi obiektami intencji. Niestandardowe bloki (własne QoS, ACL) trafiają do polityk **Freeform** lub są oznaczane do usunięcia przy konflikcie ustawień.'
        },
        {
          term: 'Nigdy nie klikaj na ślepo "Recalculate and Deploy" po imporcie Brownfield',
          detail: 'Po odkryciu brownfield przełączniki często pokazują status `Out-of-Sync` lub `Pending` tylko dlatego, że NDFC chce ujednolicić opisy albo domyślne parametry. Operator **musi** najpierw przejrzeć wiersz po wierszu **Pending Config** / **Side-by-Side Diff**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Maszyna stanów Greenfield vs import Brownfield',
          detail:
            'Bramka bezpiecznego importu Brownfield (przejęcie `FAB-BETA`):\n```\n[1. Freeze CLI changes] -> [2. Match Fabric Settings to Running Config (ASN/OSPF/VTEP/GW-MAC)]\n   -> [3. Seed Discovery (Preserve Config = YES, Max Hops = 2)]\n   -> [4. Assign Switch Roles (Leaf/Spine/BGW)] -> [5. Recalculate Config ONLY (NO DEPLOY!)]\n   -> [6. Inspect Pending Diff / Negate "no ..." deletions via Freeform] -> [7. Staged Deploy]\n```'
        },
        {
          title: 'Krytyczne parametry dopasowania Brownfield',
          detail:
            'Przed importem `FAB-BETA` należy wstępnie dopasować ustawienia szablonu fabryki do żywej konfiguracji NX-OS: protokół underlay (`OSPF`/`IS-IS`), obszar/tag procesu, BGP ASN (`65102`), Anycast Gateway MAC (`fabric forwarding anycast-gateway-mac`), VTEP `Loopback1`, interfejs źródłowy `NVE` i VRF peer-keepalive dla `vPC`. Rozbieżności generują destrukcyjne negacje `no ...`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie importuj działającej fabryki z opcją `Preserve Config = false` (wymazuje konfigurację) i nie uruchamiaj `Deploy Config` natychmiast po odkryciu bez przejrzenia każdej linii `no ...` w `Pending Config`. Pojedyncza niezgodność Anycast GW MAC lub ID Loopback powoduje usunięcie i odtworzenie `interface nve1`, zrywając wszystkie tunele VXLAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed rozpoczęciem odkrywania brownfield na `FAB-BETA` wykonaj na każdym przełączniku `checkpoint pre-ndfc-import` oraz zewnętrzną kopię `show running-config`, zamroź ręczne zmiany CLI i działaj wyłącznie w trybie `Recalculate` bez `Deploy`. W razie niepożądanej zmiany wykonaj `rollback running-config checkpoint pre-ndfc-import` przez konsolę OOB/SSH.'
        }
      ],
      cliTitles: [
        'Audyt przedimportowy na przełączniku produkcyjnym przed odkrywaniem Brownfield (Simulated evidence)',
        'Symulowana inspekcja Pending-Config Diff wykrywająca niebezpieczną negację (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): audyt przedimportowy utrwala `checkpoint pre-ndfc-import` oraz dokładne wartości Anycast GW MAC / BGP ASN / OSPF / NVE, a inspekcja `Pending Config` wychwytuje destrukcyjną linię `no fabric forwarding anycast-gateway-mac` przed wysłaniem na `FAB-BETA-L1`.',
      comparisonTable: {
        title: 'Provisioning Greenfield POAP vs import Brownfield przez Seed-Switch',
        headers: ['Aspekt operacyjny', 'Greenfield (POAP / Bootstrap)', 'Brownfield (istniejąca fabryka produkcyjna)'],
        rows: [
          ['Stan początkowy przełącznika', '`write erase` / ustawienia fabryczne', 'Żywy ruch, aktywny running-config'],
          ['Mechanizm odkrywania', 'POAP DHCP + skrypt -> ND Persistent IP', 'Seed IP + przejście sąsiadów CDP/LLDP (`Preserve Config=true`)'],
          ['Dopasowanie parametrów', 'NDFC narzuca pule IP, ASN, MAC od dnia 0', 'Operator dopasowuje Fabric Settings NDFC do żywej sieci'],
          ['Nierozpoznany CLI', 'Brak (100% z szablonów)', 'Przechwytywany jako Freeform lub oznaczony do usunięcia (`no ...`)'],
          ['Główne ryzyko przestoju', 'Błąd osiągalności POAP DHCP lub obrazu', 'Przedwczesny `Deploy` kasujący żywe BGP, NVE lub GW MAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Odkrywanie przez Seed-Switch importuje Spine-1 i Spine-2, ale pomija połowę przełączników Leaf w FAB-BETA',
          causes: [
            'Parametr `Max Hops` ustawiono na `0` lub `1`, albo na łączach P2P Spine-Leaf wyłączono CDP/LLDP.',
            'Część adresów `mgmt0` przełączników Leaf jest nieosiągalna z sieci Data ND (`10.250.20.0/24`) lub ma inne poświadczenia.'
          ],
          resolution: [
            'Sprawdź `feature lldp` / `cdp enable` na łączach Spine-Leaf i zwiększ `Max Hops` do `2`.',
            'Potwierdź osiągalność każdego `mgmt0` z adresów Data `ND-CLUSTER-01` przy użyciu spójnych poświadczeń SSH/NXAPI.'
          ]
        },
        {
          symptom: 'Po imporcie brownfield i Recalculate 18 przełączników Leaf pokazuje w Pending Config usuwanie własnych bloków QoS/CoPP',
          causes: [
            'Własne konfiguracje CoPP/QoS nie zmapowały się na wbudowany szablon NDFC i nie zostały objęte polityką Freeform.',
            'Domyślne ustawienia `CoPP` lub `PM` na poziomie fabryki różnią się od konfiguracji na przełącznikach.'
          ],
          resolution: [
            'NIE klikaj Deploy; wydziel oflagowane niestandardowe sekcje i przypisz je przez `switch_freeform` lub własny szablon polityki.',
            'Ponów `Recalculate` (bez Deploy), aż `Pending Config` nie będzie zawierać żadnych niezamierzonych usunięć `no ...`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest zasadnicza różnica między wdrożeniem Greenfield POAP a odkrywaniem Brownfield w Nexus Dashboard / NDFC?',
          a: 'B1-B2: Greenfield buduje fabrycznie czyste przełączniki z szablonów, podczas gdy Brownfield przejmuje działające przełączniki z zachowaniem konfiguracji. Szczegóły Senior: Greenfield przez POAP ładuje czysty punkt startowy (`Easy_Fabric`), natomiast Brownfield łączy się z przełącznikiem seed, przechodzi po sąsiadach CDP/LLDP z `Preserve Config = true` i parsuje żywy CLI do intencji NDFC oraz polityk Freeform. Pytanie uzupełniające: Która ścieżka niesie wyższe ryzyko przestoju? Brownfield, jeśli ustawienia fabryki nie pasują do żywej konfiguracji przed Deploy.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego nie wolno klikać na ślepo "Recalculate and Deploy" bezpośrednio po zaimportowaniu fabryki brownfield?',
          a: 'B1-B2: NDFC może wygenerować polecenia `no`, które skasują działające ustawienia BGP, NVE lub Anycast Gateway przy niezgodności szablonów. Szczegóły Senior: Podczas przeliczania NDFC zestawia wyjście szablonów z sparsowanym running-config. Każda niezgodność Anycast GW MAC, obszaru OSPF, interfejsu źródłowego NVE czy niesparsowanych ACL zamienia się w destrukcyjne `no ...` w `Pending Config`. Operator musi najpierw przejrzeć diff. Pytanie uzupełniające: Jak zachować słuszny niestandardowy CLI? W politykach `switch_freeform` lub `interface_freeform`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podczas odkrywania brownfield w FAB-BETA kontroler wykrywa Spine-1 przez jego mgmt0, ale pomija Leaf-1..Leaf-8. Jakie trzy kontrole wskazują przyczynę?',
          a: 'B1-B2: Sprawdź protokoły odkrywania sąsiadów (CDP/LLDP), liczbę skoków oraz osiągalność ND do mgmt0 każdego przełącznika Leaf. Szczegóły Senior: Zweryfikuj, czy (1) CDP lub LLDP działa na łączach Spine-Leaf przy `Max Hops >= 2`, (2) adresy Data/Management klastra ND docierają do każdego `mgmt0` po SSH/NXAPI (`TCP 22/443`), oraz (3) poświadczenia/SNMP pasują na wszystkich przełącznikach, nie tylko na seed. Pytanie uzupełniające: Co jeśli przełączniki Leaf mają wyłącznie dostęp in-band? Skonfiguruj odkrywanie przez interfejs/VRF in-band.',
          difficulty: 'Senior'
        },
        {
          q: 'Twój zespół musi objąć kontrolą NDFC 40-leafową fabrykę brownfield EVPN przy zerowej tolerancji na utratę pakietów. Opisz bezpieczny proces do stanu In-Sync.',
          a: 'B1-B2: Zamróź zmiany CLI, wykonaj checkpoint na przełącznikach, dopasuj parametry fabryki, odkryj z Preserve Config, przeanalizuj Pending diff i wdrażaj etapami. Szczegóły Senior: (1) Wprowadź blokadę ręcznych zmian CLI i wykonaj `checkpoint` na wszystkich 40 przełącznikach; (2) zbierz dokładne ASN, OSPF/IS-IS, Loopback ID i Anycast GW MAC w Fabric Settings; (3) uruchom odkrywanie z `Preserve Config=true` i przypisz role; (4) wykonaj wyłącznie `Recalculate` i usuń wszystkie `no ...` przez korektę ustawień lub Freeform; (5) przetestuj `Deploy` na jednej niekrytycznej parze Leaf, potwierdź stabilność BGP/NVE i wdróż resztę partiami. Pytanie uzupełniające: Jak cofnąć błąd na pojedynczym Leaf przy utracie NXAPI? `rollback running-config checkpoint` przez konsolę OOB.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Lista kontrolna bezpiecznego odkrywania Brownfield dla FAB-BETA',
        objectives: [
          'Wydobyć obowiązkowe parametry dopasowania fabryki przed odkrywaniem seed',
          'Zademonstrować bezpieczną analizę różnic wyłącznie po Recalculate'
        ],
        steps: [
          'Uruchom polecenia audytu przedimportowego na symulowanym `FAB-BETA-L1`, aby odczytać Anycast GW MAC, BGP ASN, tag OSPF i źródło NVE.',
          'Przejdź proces odkrywania z `Preserve Config = true`, przypisz role Spine/Leaf/BGW i uruchom WYŁĄCZNIE `Recalculate`.',
          'Zidentyfikuj niebezpieczną linię `no ...` w podglądzie `Pending Config` i rozwiąż ją korektą Fabric Settings bez wdrażania.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. ms5d2c-ndfc-inventory-roles-policies
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-inventory-roles-policies',
    {
      title: 'Життєвий цикл інвентарю, ролі комутаторів (Leaf/Spine/Border Gateway), налаштування фабрики та Policy Objects',
      designBrief:
        'Розберіть, як ролі комутаторів визначають вибір шаблонів і персони BGP/IGP в NDFC, керуйте глобальними налаштуваннями фабрики проти попристроєвих Policy Objects та контролюйте переходи життєвого циклу інвентарю без небажаного перегенерації ролей.',
      overview:
        'У Nexus Dashboard / NDFC **Роль (Role)** комутатора — це не просто мітка в інтерфейсі, а головний селектор, що визначає, який набір шаблонів NX-OS NDFC розгорне під час **Recalculate**. Призначення **Leaf**, **Spine**, **Border**, **Border Spine** або **Border Gateway (`BGW`)** автоматично керує роллю EVPN Route Reflector, створенням `interface nve1` та Anycast Gateway, виділенням `Loopback100` і пірингом eBGP Multi-Site. Поверх ролей NDFC накладає **Fabric Settings** (глобальні параметри), **Links** і **Policy Objects** (PTP, CoPP, SNMP, syslog, Freeform), утворюючи детерміновану ієрархію.',
      keyConcepts: [
        {
          term: 'Ролі комутаторів як селектори шаблонів персони',
          detail: 'Призначення **Spine** активує шаблони Route Reflector (`route-reflector-client`) і вимикає VTEP `nve1`/Anycast GW; **Leaf** вмикає `nve1`, `Loopback1` та вкладення VRF/Network; **Border Gateway** додає `evpn multisite border-gateway` і відстеження `Loopback100` DCI.'
        },
        {
          term: 'Border проти Border Gateway та Border Spine',
          detail: '**Border** (`Border Leaf`) термінує зовнішні L3Out/VRF-lite піринги в межах однієї фабрики; **Border Gateway (`BGW`)** термінує тунелі VXLAN EVPN Multi-Site DCI через `MSD-EUROFORGE`; **Border Spine** поєднує ролі Spine RR і Border у компактних 2-рівневих топологіях.'
        },
        {
          term: 'Ієрархія Fabric Settings проти Policy Objects',
          detail: 'Fabric Settings задають глобальні стандарти (андерлей IGP, BGP ASN, пули VNI/VLAN, BFD, vPC), тоді як **Policy Objects** (вкладка `Policies`) привʼязують багаторазові шаблони до окремих комутаторів або інтерфейсів для точкових винятків (наприклад, окремі таймери BGP на `FAB-ALPHA-BGW1`).'
        },
        {
          term: 'Стани життєвого циклу інвентарю (Managed / Monitor / Maintenance)',
          detail: 'Комутатори проходять етапи **Discovered -> Managed** (повний запис конфігурації), **Monitor** (лише читання телеметрії та інвентарю без змін CLI) або **Maintenance Mode** (GIR / Graceful Insertion and Removal для відведення трафіку перед сервісом).'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця інстанціації функцій NDFC за ролями',
          detail:
            'Топологія ролей EuroForge (`FAB-ALPHA`):\n```\n  [Spine-1 / Spine-2] (Role: Spine) -> OSPF P2P + iBGP EVPN Route Reflector (No NVE1)\n         |         |\n  +------+---------+------+\n  |                       |\n[Leaf-1 / Leaf-2]      [BGW-1 / BGW-2]\n(Role: Leaf)           (Role: Border Gateway)\n- NVE1 (Lo1 VTEP)      - NVE1 (Lo1 VTEP) + Multi-Site Lo100 VIP\n- Anycast SVI + vPC    - eBGP EVPN DCI + dci/fabric-link tracking\n```'
        },
        {
          title: 'Пріоритет політик та вирішення конфліктів',
          detail:
            'Кожен Policy Object має числовий **Priority** та унікальний підпис шаблону. При формуванні наміру нижчі пріоритети рендеряться раніше, а конфлікти дублікатів шаблонів на тому самому інтерфейсі блокують валідацію до усунення перекриття.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не змінюйте роль уже розгорнутого комутатора в продакшені (наприклад, `Border` на `Border Gateway` або `Leaf` на `Spine`) без попереднього перегляду `Recalculate`. Зміна ролі за один раз переписує базові секції BGP Route Reflector, `nve1` і `evpn multisite`, що здатне скинути всі оверлейні сесії.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Переведіть цільовий комутатор у **Maintenance Mode** (`System Mode: Maintenance` через GIR в NDFC), щоб BGP `graceful-shutdown` / OSPF `max-metric` плавно відвели трафік до правки ролі чи ключових Policy Objects. Збережіть `checkpoint` і попередню роль для миттєвого відкату.'
        }
      ],
      cliTitles: [
        'Порівняння згенерованих намірів Spine (RR) проти Leaf (VTEP) у FAB-ALPHA (Simulated evidence)',
        'Перевірка стану відведення трафіку Maintenance Mode (GIR) перед зміною політик на FAB-ALPHA-L2 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `FAB-ALPHA-S1` (`Spine`) рендерить `route-reflector-client` без `nve1`, `FAB-ALPHA-L1` (`Leaf`) рендерить `interface nve1` із `loopback1`, а `FAB-ALPHA-L2` підтверджує `System Mode: Maintenance` до ризикованої правки політик.',
      comparisonTable: {
        title: 'Ролі комутаторів NDFC та згенеровані обовʼязки Control/Data Plane',
        headers: ['Роль у NDFC', 'Андерлей і роль BGP RR', 'Оверлей VTEP (`nve1`)', 'Multi-Site / зовнішній піринг'],
        rows: [
          ['`Spine`', 'P2P андерлей + EVPN Route Reflector', 'Вимкнено (без VTEP / SVI)', 'Відсутній (якщо не `Border Spine`)'],
          ['`Leaf`', 'P2P андерлей + клієнт RR', 'Активний (`Loopback1` + Anycast SVI)', 'Серверний доступ + vPC'],
          ['`Border`', 'Андерлей + клієнт RR', 'Активний (`Loopback1`)', 'Локальний L3Out / VRF-lite зовнішній піринг'],
          ['`Border Gateway (BGW)`', 'Андерлей + клієнт RR', 'Активний (`Loopback1` + `Loopback100` VIP)', 'eBGP EVPN Multi-Site DCI у `MSD-EUROFORGE`'],
          ['`Monitor` (режим інвентарю)', 'Лише читання / телеметрія', 'Не змінюється NDFC', 'Автоматичний запис конфігурацій вимкнено']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно доданий FAB-GAMMA-S1 не піднімає сесії EVPN RR із FAB-GAMMA-L1 після Recalculate',
          causes: [
            'Для `FAB-GAMMA-S1` в інвентарі залишилася роль за замовчуванням `Leaf` замість `Spine` перед генерацією.',
            'Відсутня досяжність Loopback0 або невідповідність кількості Route Reflector у Fabric Settings заблокувала шаблон RR.'
          ],
          resolution: [
            'Змініть роль `FAB-GAMMA-S1` на `Spine`, перевірте `route-reflector-client` у превʼю `Recalculate` та розгорніть.',
            'Перевірте `show bgp l2vpn evpn summary` на `FAB-GAMMA-S1`, щоб переконатися в підключенні всіх Leaf як клієнтів RR.'
          ]
        },
        {
          symptom: 'Розгортання кастомного BGP Policy Object на FAB-ALPHA-BGW1 падає на валідації config-preview',
          causes: [
            'На `FAB-ALPHA-BGW1` уже існує інший Policy Object із тим самим ключем сутності (`router bgp` сусід).',
            'Змінні шаблону посилаються на інтерфейс чи VRF, які ще не створені в базі фабрики.'
          ],
          resolution: [
            'Знайдіть у `Policies` для `FAB-ALPHA-BGW1` дублікат шаблону/ключа та видаліть або обʼєднайте застарілий обʼєкт.',
            'Повторно виконайте `Recalculate` для перевірки чистого синтезу CLI перед деплоєм.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому зміна ролі комутатора з Leaf на Spine у NDFC настільки радикально переписує його конфігурацію?',
          a: 'B1-B2: Роль комутатора обирає набір шаблонів NDFC, за якими формується конфігурація пристрою. Деталі Senior: Встановлення ролі `Spine` змушує NDFC створювати шаблони iBGP `route-reflector-client` та видаляти `nve1`/Anycast-шлюзи, тоді як `Leaf` інстанціює `nve1`, `Loopback1` і вкладення VRF/Network. Уточнення: Що обовʼязково робити після зміни ролі? Виконати `Recalculate` та прочитати `Pending Config` до будь-якого `Deploy`.',
          difficulty: 'Foundation'
        },
        {
          q: 'У яких випадках ви навмисно переведете знайдений комутатор у режим Monitor замість Managed у ND/NDFC?',
          a: 'B1-B2: Режим Monitor дає змогу ND збирати інвентар, топологію та комплаєнс без запису змін CLI на пристрій. Деталі Senior: Використовуйте `Monitor` для старих маршрутизаторів ядра, суміжних пристроїв чи поетапних brownfield-міграцій, де команда ще не передає контролеру права запису. Уточнення: Чи відображатиметься `Monitor`-комутатор на карті топології `ISN-CORE`? Так, для візуалізації та кореляції сусідів без автоматичного пушу.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як Policy Objects і пріоритети вирішують конфлікти, коли Fabric Settings і окремі політики націлені на той самий комутатор?',
          a: 'B1-B2: Fabric Settings задають базові наміри, а Policy Objects додають чи уточнюють попристроєві/портові блоки за пріоритетом. Деталі Senior: NDFC веде таблицю політик для кожного комутатора та інтерфейсу з іменами шаблонів, ключами сутностей і пріоритетами. Конфліктні політики на одну сутність блокують генерацію до видалення дубліката перед `Recalculate`. Уточнення: Який тип політики приймає довільний нетиповий CLI? `switch_freeform` або `interface_freeform`.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть, як режим обслуговування NDFC (GIR) зменшує втрати трафіку порівняно зі звичайним `shutdown` аплінків перед рефакторингом політик.',
          a: 'B1-B2: Maintenance Mode плавно відводить маршрутизацію через BGP graceful-shutdown та OSPF max-metric до вимкнення лінків. Деталі Senior: Різке вимкнення портів змушує партнерів чекати на BFD/IGP/BGP таймери або провокує мікропетлі під час перебудови ECMP. Режим GIR (`system mode maintenance`) завчасно підіймає вартість OSPF (`max-metric`) і додає спільноту BGP `graceful-shutdown`, щоб сусіди переключили потоки без втрат до ізоляції вузла. Уточнення: Яка передумова потрібна на сусідніх комутаторах? Підтримка спільноти `GRACEFUL_SHUTDOWN` (`65535:0`) або OSPF max-metric.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Призначення ролей та сценарій обслуговування GIR на FAB-ALPHA',
        objectives: [
          'Розрізнити згенерований CLI для ролей Spine, Leaf і BGW',
          'Продемонструвати безпечні переходи Monitor проти Maintenance Mode'
        ],
        steps: [
          'Порівняйте шаблони, які NDFC генерує для Nexus 9300/9500 у ролі `Spine`, `Leaf` і `Border Gateway`.',
          'Визначте сценарії переведення вузла в режим `Monitor` (спільний маршрутизатор ядра) проти `Managed`.',
          'Простежте стани GIR (`Normal -> Maintenance -> Normal`) перед заміною лінійної карти або зміною політик BGW.'
        ]
      }
    },
    {
      title: 'Cykl życia inwentarza, role przełączników (Leaf/Spine/Border Gateway), ustawienia fabryki i Policy Objects',
      designBrief:
        'Przeanalizuj, jak role przełączników decydują o doborze szablonów oraz person BGP/IGP w NDFC, zarządzaj ustawieniami globalnymi fabryki względem Policy Objects i kontroluj stany inwentarza bez niezamierzonego przeliczenia ról.',
      overview:
        'W Nexus Dashboard / NDFC **Rola (Role)** przełącznika nie jest zwykłą etykietą w interfejsie — to główny selektor decydujący o zestawie szablonów NX-OS instancjonowanych podczas **Recalculate**. Przypisanie **Leaf**, **Spine**, **Border**, **Border Spine** lub **Border Gateway (`BGW`)** automatycznie steruje rolą EVPN Route Reflector, tworzeniem `interface nve1` i Anycast Gateway, alokacją `Loopback100` oraz peeringiem eBGP Multi-Site. Ponad rolami NDFC nakłada **Fabric Settings** (domyślne parametry globalne), **Links** oraz **Policy Objects** (PTP, CoPP, SNMP, syslog, Freeform), tworząc deterministyczną hierarchię dziedziczenia.',
      keyConcepts: [
        {
          term: 'Role przełączników jako selektory szablonów persony',
          detail: 'Ustawienie roli **Spine** aktywuje szablony Route Reflector (`route-reflector-client`) i wyłącza VTEP `nve1`/Anycast GW; **Leaf** włącza `nve1`, `Loopback1` i powiązania VRF/Network; **Border Gateway** dodaje `evpn multisite border-gateway` oraz śledzenie `Loopback100` DCI.'
        },
        {
          term: 'Border vs Border Gateway vs Border Spine',
          detail: '**Border** (`Border Leaf`) kończy zewnętrzne peeringi L3Out/VRF-lite w obrębie jednej fabryki; **Border Gateway (`BGW`)** terminuje tunele VXLAN EVPN Multi-Site DCI przez `MSD-EUROFORGE`; **Border Spine** łączy funkcje Spine RR oraz Border w mniejszych topologiach dwuwarstwowych.'
        },
        {
          term: 'Hierarchia Fabric Settings vs Policy Objects',
          detail: 'Fabric Settings definiują standardy globalne (IGP underlay, BGP ASN, pule VNI/VLAN, BFD, vPC), natomiast **Policy Objects** (karta `Policies`) przypinają wielokrotnego użytku szablony do konkretnych przełączników lub interfejsów dla kontrolowanych wyjątków (np. własne timery BGP na `FAB-ALPHA-BGW1`).'
        },
        {
          term: 'Stany cyklu życia inwentarza (Managed / Monitor / Maintenance)',
          detail: 'Przełączniki przechodzą przez stany **Discovered -> Managed** (pełny zapis konfiguracji), **Monitor** (tylko odczyt telemetrii i inwentarza bez zapisów CLI) lub **Maintenance Mode** (GIR / Graceful Insertion and Removal drenujący ruch BGP/OSPF przed serwisem).'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz instancjonowania funkcji NDFC według ról',
          detail:
            'Topologia ról EuroForge (`FAB-ALPHA`):\n```\n  [Spine-1 / Spine-2] (Role: Spine) -> OSPF P2P + iBGP EVPN Route Reflector (No NVE1)\n         |         |\n  +------+---------+------+\n  |                       |\n[Leaf-1 / Leaf-2]      [BGW-1 / BGW-2]\n(Role: Leaf)           (Role: Border Gateway)\n- NVE1 (Lo1 VTEP)      - NVE1 (Lo1 VTEP) + Multi-Site Lo100 VIP\n- Anycast SVI + vPC    - eBGP EVPN DCI + dci/fabric-link tracking\n```'
        },
        {
          title: 'Priorytety polityk i rozwiązywanie konfliktów',
          detail:
            'Każdy Policy Object posiada liczbowy **Priority** i unikalną sygnaturę szablonu. Podczas generowania intencji niższe priorytety renderują się wcześniej, a sprzeczne polityki wskazujące tę samą encję na interfejsie blokują walidację aż do usunięcia konfliktu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zmieniaj roli wdrożonego produkcyjnie przełącznika (np. z `Border` na `Border Gateway` lub z `Leaf` na `Spine`) bez wcześniejszego podglądu `Recalculate`. Zmiana roli przepisuje w jednym kroku kluczowe sekcje BGP Route Reflector, `nve1` oraz `evpn multisite`, co może zerwać wszystkie sesje overlay.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przełącz docelowe urządzenie w **Maintenance Mode** (`System Mode: Maintenance` przez procedurę GIR NDFC), aby `graceful-shutdown` BGP / `max-metric` OSPF płynnie odprowadziły ruch przed zmianą roli lub Policy Objects. Zachowaj `checkpoint` NX-OS i zapis poprzedniej roli do natychmiastowego wycofania.'
        }
      ],
      cliTitles: [
        'Porównanie wygenerowanych intencji Spine (RR) vs Leaf (VTEP) w FAB-ALPHA (Simulated evidence)',
        'Weryfikacja drenażu Maintenance Mode (GIR) przed zmianą polityk na FAB-ALPHA-L2 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `FAB-ALPHA-S1` (`Spine`) renderuje `route-reflector-client` bez `nve1`, `FAB-ALPHA-L1` (`Leaf`) renderuje `interface nve1` na `loopback1`, a `FAB-ALPHA-L2` potwierdza `System Mode: Maintenance` przed ryzykowną zmianą polityk.',
      comparisonTable: {
        title: 'Role przełączników NDFC i generowane zadania Control/Data Plane',
        headers: ['Rola w NDFC', 'Underlay i rola BGP RR', 'Overlay VTEP (`nve1`)', 'Multi-Site / peering zewnętrzny'],
        rows: [
          ['`Spine`', 'P2P underlay + EVPN Route Reflector', 'Wyłączony (brak VTEP / SVI)', 'Brak (chyba że `Border Spine`)'],
          ['`Leaf`', 'P2P underlay + klient RR', 'Aktywny (`Loopback1` + Anycast SVI)', 'Krawędź serwerowa + vPC'],
          ['`Border`', 'Underlay + klient RR', 'Aktywny (`Loopback1`)', 'Lokalny L3Out / VRF-lite peering zewnętrzny'],
          ['`Border Gateway (BGW)`', 'Underlay + klient RR', 'Aktywny (`Loopback1` + `Loopback100` VIP)', 'eBGP EVPN Multi-Site DCI w `MSD-EUROFORGE`'],
          ['`Monitor` (tryb inwentarza)', 'Tylko odczyt / telemetria', 'Niezmieniany przez NDFC', 'Brak automatycznego wypychania konfiguracji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo dodany FAB-GAMMA-S1 nie zestawia sesji EVPN RR z FAB-GAMMA-L1 po Recalculate',
          causes: [
            'Rola `FAB-GAMMA-S1` pozostała ustawiona jako domyślna `Leaf` zamiast `Spine` przed generowaniem konfiguracji.',
            'Brak osiągalności Loopback0 lub niezgodność liczby Route Reflectorów w Fabric Settings zablokowała szablon RR.'
          ],
          resolution: [
            'Zmień rolę `FAB-GAMMA-S1` na `Spine`, sprawdź podgląd `Recalculate` pod kątem `route-reflector-client` i wdróż.',
            'Zweryfikuj `show bgp l2vpn evpn summary` na `FAB-GAMMA-S1`, czy wszystkie przełączniki Leaf są klientami RR.'
          ]
        },
        {
          symptom: 'Wdrożenie własnego BGP Policy Object na FAB-ALPHA-BGW1 kończy się błędem walidacji config-preview',
          causes: [
            'Na `FAB-ALPHA-BGW1` istnieje już kolidujący Policy Object o tym samym kluczu encji (np. sąsiad `router bgp`).',
            'Zmienne szablonu odwołują się do interfejsu lub VRF jeszcze nieutworzonych w bazie fabryki.'
          ],
          resolution: [
            'Przeszukaj `Policies` dla `FAB-ALPHA-BGW1` pod kątem zduplikowanych szablonów/kluczy i usuń starszy obiekt.',
            'Ponów `Recalculate`, aby potwierdzić czystą syntezę CLI przed wdrożeniem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zmiana roli przełącznika z Leaf na Spine w NDFC tak gruntownie przepisuje jego konfigurację?',
          a: 'B1-B2: Rola przełącznika wybiera zestaw szablonów NDFC, z którego budowana jest konfiguracja urządzenia. Szczegóły Senior: Ustawienie roli `Spine` nakazuje NDFC wygenerować szablony iBGP `route-reflector-client` oraz usunąć konstrukcje VTEP `nve1`/Anycast GW, natomiast `Leaf` tworzy `nve1`, `Loopback1` i powiązania VRF/Network. Pytanie uzupełniające: Co trzeba zawsze zrobić po zmianie roli? Uruchomić `Recalculate` i sprawdzić `Pending Config` przed kliknięciem `Deploy`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Kiedy celowo ustawisz wykryty przełącznik w tryb Monitor zamiast Managed w ND/NDFC?',
          a: 'B1-B2: Tryb Monitor pozwala ND zbierać inwentarz, topologię i zgodność bez wysyłania zmian CLI na urządzenie. Szczegóły Senior: Tryb `Monitor` stosuje się dla starszych routerów rdzeniowych, urządzeń sąsiednich lub etapowych migracji brownfield, gdzie zespół nie przekazuje jeszcze kontrolerowi uprawnień zapisu. Pytanie uzupełniające: Czy przełącznik w trybie `Monitor` pojawi się na mapie topologii `ISN-CORE`? Tak, dla widoczności i korelacji sąsiadów bez automatycznego wypychania konfiguracji.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób Policy Objects i priorytety rozwiązują konflikty, gdy zarówno Fabric Settings, jak i polityki per-switch dotyczą tego samego urządzenia?',
          a: 'B1-B2: Fabric Settings generują bazową intencję, a Policy Objects dodają lub nadpisują sekcje dla konkretnego przełącznika/interfejsu według priorytetu. Szczegóły Senior: NDFC utrzymuje tabelę polityk z nazwami szablonów, kluczami encji i wagami priorytetów. Sprzeczne polityki wskazujące tę samą encję blokują generowanie, dopóki nakładający się obiekt nie zostanie usunięty przed `Recalculate`. Pytanie uzupełniające: Jaki typ polityki przechowuje własny nietypowy CLI? `switch_freeform` lub `interface_freeform`.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij, jak tryb Maintenance Mode (GIR) w NDFC ogranicza utratę pakietów w porównaniu ze zwykłym `shutdown` łączy uplink przed zmianą polityk.',
          a: 'B1-B2: Maintenance Mode łagodnie odprowadza ruch przez BGP graceful-shutdown oraz OSPF max-metric przed wyłączeniem interfejsów. Szczegóły Senior: Nagłe zamknięcie portów zmusza sąsiadów do czekania na timery BFD/IGP/BGP lub tworzy mikropętle przy przeliczaniu ECMP. Tryb GIR (`system mode maintenance`) wstrzykuje wysoki koszt OSPF (`max-metric`) i społeczność BGP `graceful-shutdown`, aby węzły zdalne czysto przełączyły trasy przed izolacją. Pytanie uzupełniające: Jaki warunek muszą spełniać sąsiedzi? Obsługiwać społeczność `GRACEFUL_SHUTDOWN` (`65535:0`) lub OSPF max-metric.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przypisywanie ról i proces serwisowy GIR w FAB-ALPHA',
        objectives: [
          'Rozróżnić wygenerowany CLI dla ról Spine, Leaf i BGW',
          'Zademonstrować bezpieczne przejścia między Monitor a Maintenance Mode'
        ],
        steps: [
          'Porównaj różnice szablonów generowanych przez NDFC dla Nexus 9300/9500 w roli `Spine`, `Leaf` i `Border Gateway`.',
          'Wskaż sytuacje, w których należy ustawić przełącznik w trybie `Monitor` (wspólny router rdzeniowy) zamiast `Managed`.',
          'Prześledź stany GIR (`Normal -> Maintenance -> Normal`) przed wymianą karty liniowej lub modyfikacją polityk BGW.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. ms5d2c-ndfc-vrf-network-attachments
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-vrf-network-attachments',
    {
      title: 'Визначення клієнтських VRF і мереж, Freeform-політики, профілі та привʼязки до інтерфейсів',
      designBrief:
        'Опануйте мультитенантне провізіонування top-down у ND/NDFC: відокремлення логічних VRF/L3VNI і Network/L2VNI від привʼязок до Leaf-комутаторів, портових VLAN-транків та контрольованих Freeform-політик.',
      overview:
        'NDFC використовує модель намірів **top-down**, що чітко розмежовує, **що** являє собою сервіс тенанта та **де** він інстанціюється. Інженер спершу створює логічний **VRF** (наприклад, `EURO-PROD`, L3VNI `50001`) і дочірні **Networks** (`NET-APP-110`, L2VNI `30110`, VLAN `110`, Anycast Gateway `10.110.0.1/24`) у `MSD-EUROFORGE` або дочірній фабриці. На комутатори нічого не записується, доки обʼєкти не **привʼязано (Attached)** до конкретних Leaf/BGW та портів (`Ethernet1/1-20`, `port-channel10`). Таке ліниве розгортання економить ресурси TCAM/MAC/VLAN на ASIC.',
      keyConcepts: [
        {
          term: 'Логічне визначення проти привʼязки до комутатора/інтерфейсу',
          detail: 'Створення VRF або Network у NDFC записує лише намір у базу контролера. Конфігурація NX-OS (`vrf context`, `vlan`, `vn-segment`, `interface Vlan`, `member vni`) генерується **виключно** на комутаторах із явним **Attach**.'
        },
        {
          term: 'Розширення VRF і профілі Network',
          detail: 'Шаблони VRF налаштовують RD/RT (`auto`), L3VNI VLAN/SVI і BGP EVPN VRF-контекст; шаблони Network — L2VNI, Anycast Gateway (`fabric forwarding mode anycast-gateway`) та DHCP-relay/`suppress-arp`. Додаткові **Extension Templates** додають локальний OSPF/BGP/PBR.'
        },
        {
          term: 'Портова привʼязка та симетрія vPC/Orphan-портів',
          detail: 'Привʼязка Network до `FAB-ALPHA-L1` `Ethernet1/10` автоматично додає `switchport trunk allowed vlan add 110`. Для парних vPC Leaf-комутаторів NDFC координує симетричний деплой на обох вузлах, уникаючи блокувань Type-1.'
        },
        {
          term: 'Політики Freeform (`switch_freeform` / `interface_freeform`)',
          detail: 'Коли потрібні команди поза стандартними шаблонами (`storm-control`, `netflow`, `ip verify source`), **Freeform** вбудовує точний CLI в намір NDFC, щоб `Configuration Compliance` сприймав ці рядки як легітимні.'
        }
      ],
      architectureDetails: [
        {
          title: 'Потік привʼязки Top-Down та економія TCAM',
          detail:
            'Модель Top-Down у EuroForge (`MSD-EUROFORGE` -> `FAB-ALPHA`):\n```\n[1. Define VRF: EURO-PROD (L3VNI 50001)]\n       |\n       +--> [2. Define Network: NET-APP-110 (L2VNI 30110, VLAN 110, 10.110.0.1/24)]\n                 |\n                 +--> Attach to FAB-ALPHA-L1 + L2 (Eth1/10, Po11) -> CLI Generated\n                 +--> NOT attached to FAB-ALPHA-L3               -> Zero VLAN/VNI TCAM used!\n```'
        },
        {
          title: 'Автоматичне розширення Multi-Site Border Gateway',
          detail:
            'Коли Network або VRF із `MSD-EUROFORGE` привʼязані щонайменше до одного Leaf у `FAB-ALPHA` та одного Leaf у `FAB-BETA`, NDFC автоматично позначає відповідні **Border Gateway** дочірніх фабрик для розширення (`multisite ingress-replication` / транзит L3VNI).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не відʼєднуйте (Detach) робочий VRF чи Network від Leaf-комутатора й не видаляйте Freeform-блок, не переконавшись у відсутності активних хостів/маршрутів на його портах. Detach миттєво змушує NDFC видалити `interface Vlan<id>`, `vn-segment` та `allowed vlan`, перериваючи трафік тенанта.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перш ніж масово змінювати спільні VRF/Network `EURO-PROD` у `MSD-EUROFORGE`, привʼяжіть нові тестові VLAN на один неробочий Leaf і перегляньте `Pending Config`. За помилкового перезапису порт-ченелу поверніть попередню привʼязку Network у NDFC або застосуйте попередній NX-OS `checkpoint`.'
        },
        { term: 'Детермінований відкат (Rollback)', title: 'Детермінований відкат (Rollback)', detail: 'Відкат (rollback): спочатку зніміть тестове приєднання мережі/VRF у NDFC або відновіть локальний стан через `rollback running-config checkpoint` на проблемному комутаторі.' }
      ],
      cliTitles: [
        'Інспекція згенерованого Top-Down CLI для VRF, L2VNI Network та привʼязки порту (Simulated evidence)',
        'Ілюстративний REST-запит привʼязки Network через родину API NDFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): NDFC формує `vlan 110` (`vn-segment 30110`), `vrf context EURO-PROD` (`vni 50001`), Anycast Gateway `Vlan110`, привʼязки `nve1` і оновлення транка `Ethernet1/10` лише на привʼязаному `FAB-ALPHA-L1`.',
      comparisonTable: {
        title: 'Конструкції Top-Down провізіонування NDFC та зони відповідальності',
        headers: ['Конструкція', 'Масштаб дії', 'Що генерується в CLI/ASIC', 'Ключовий запобіжник'],
        rows: [
          ['Визначення VRF (`EURO-PROD`)', 'MSD або дочірня фабрика', '`vrf context`, L3VNI VLAN/SVI, BGP VRF', 'Унікальна назва VRF і L3VNI в MSD'],
          ['Визначення Network (`NET-APP-110`)', 'MSD або дочірня фабрика', 'L2VNI `vn-segment`, Anycast SVI, `nve1`', 'Неперетинний VLAN/підмережа шлюзу'],
          ['Привʼязка до комутатора/порту', 'Обрані Leaf/BGW + порти', 'Записує VRF/Network CLI + `allowed vlan`', 'Вільні Leaf не витрачають TCAM'],
          ['Політика Freeform (`switch`/`int`)', 'Один комутатор або порт', 'Точний кастомний CLI під наглядом compliance', 'Не дублювати керовані NDFC рядки BGP/NVE'],
          ['Профіль розширення VRF/Network', 'Гачок на привʼязку', 'Кастомний OSPF/BGP/PBR на Leaf/Border', 'Перевірити шаблон перед масовим MSD-деплоєм']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Network NET-APP-110 створено в MSD-EUROFORGE і розгорнуто, але хости на FAB-ALPHA-L1 Eth1/10 не пінгують Anycast Gateway',
          causes: [
            'Network привʼязано до комутатора `FAB-ALPHA-L1`, але забуто вказати `Ethernet1/10` у полі `Switch Ports`.',
            'Батьківський VRF `EURO-PROD` не був розгорнутий або `interface_freeform` перезаписав `switchport trunk allowed vlan 100` без ключового слова `add`.'
          ],
          resolution: [
            'Відредагуйте привʼязку Network на `FAB-ALPHA-L1`, явно додайте `Ethernet1/10` і перевірте `Pending Config` на `switchport trunk allowed vlan add 110`.',
            'Перевірте інтерфейсні Freeform-блоки на неадитивні команди `switchport trunk allowed vlan`.'
          ]
        },
        {
          symptom: 'Симетрична пара vPC Leaf FAB-ALPHA-L1/L2 блокує VLAN 110 через vPC Type-1 після часткового Attach',
          causes: [
            'Network `NET-APP-110` привʼязали лише до `FAB-ALPHA-L1` без дзеркального партнера `FAB-ALPHA-L2`, порушивши узгодженість VLAN/VNI на peer-link.'
          ],
          resolution: [
            'Привʼяжіть `NET-APP-110` симетрично до обох `FAB-ALPHA-L1` і `FAB-ALPHA-L2` (включно з vPC port-channel) і розгорніть.',
            'Підтвердьте `show vpc consistency-parameters global` та стан `up` для `vlan 110` на обох вузлах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому NDFC відокремлює створення VRF/Network від привʼязки до комутатора й інтерфейсу замість запису кожного VLAN на кожен Leaf?',
          a: 'B1-B2: Лінива привʼязка розгортає VLAN та VNI лише на тих Leaf, де реально є підключені навантаження, заощаджуючи TCAM і масштаб control plane. Деталі Senior: Оголошення 2 000 мереж у базі не споживає апаратних таблиць VLAN, SVI чи VNI, доки привʼязка не закріпить мережу за конкретним Leaf і портом. Це береже ASIC-ресурси й обмежує поширення BUM/EVPN. Уточнення: Що відбувається при привʼязці Network без попереднього Attach батьківського VRF? NDFC автоматично додає привʼязку батьківського VRF на цей Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яке призначення Freeform-політик (`switch_freeform` та `interface_freeform`) в NDFC і якого антипатерну слід уникати?',
          a: 'B1-B2: Freeform зберігає кастомний CLI, якого немає в формах GUI, щоб Compliance не вважав його дрейфом; уникайте дублювання команд, якими керує сам NDFC. Деталі Senior: Freeform додає дослівні рядки NX-OS (QoS, NetFlow, storm-control) у **Intended Config** контролера. Розміщення всередині Freeform команд BGP EVPN чи `vn-segment` створює тіньовий намір і конфлікт із шаблонами. Уточнення: Що станеться, якщо у Freeform trunk-команді забути слово `add`? Вона перетре керовані NDFC VLAN-и і спричинить вічний `Out-of-Sync`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як NDFC обробляє привʼязки для vPC-пари при розгортанні Network на dual-homed серверний port-channel?',
          a: 'B1-B2: NDFC повинен привʼязати Network і VLAN до обох комутаторів vPC-пари, щоб пройшли перевірки сумісності vPC. Деталі Senior: Коли Leaf-комутатори обʼєднано у vPC в `Easy_Fabric`, NDFC відображає пару разом і координує запис `vlan`, `vn-segment`, `interface Vlan` і транків `port-channel` на обидва вузли. Привʼязка лише до одного вузла викликає невідповідність vPC Type-1 та блокує VLAN. Уточнення: Чи має `suppress-arp` бути ідентичним на обох vPC VTEP? Так, обовʼязково на обох.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер привʼязав Network NET-APP-110 в MSD-EUROFORGE до одного Leaf у FAB-ALPHA та одного Leaf у FAB-BETA. Як NDFC автоматизує Border Gateway без ручного Attach на BGW?',
          a: 'B1-B2: MSD відстежує, у яких дочірніх фабриках є активні привʼязки Network/VRF, і сам налаштовує BGW цих фабрик. Деталі Senior: Виявивши привʼязки `NET-APP-110` у >=2 дочірніх фабриках, `MSD-EUROFORGE` під час `Recalculate & Deploy` автоматично додає L2VNI/L3VNI та `multisite ingress-replication` на `FAB-ALPHA-BGW1/2` і `FAB-BETA-BGW1/2`. Якщо мережа лише в одній фабриці, BGW іншої лишаються чистими. Уточнення: Яка команда на BGW підтверджує успішне розширення? `show nve vni` зі станом `MS-IR` / active.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Мультитенантний онбординг Top-Down у MSD-EUROFORGE',
        objectives: [
          'Створити VRF EURO-PROD і Network NET-APP-110 без впливу на непривʼязані Leaf',
          'Перевірити симетричну привʼязку vPC-портів і співіснування з Freeform'
        ],
        steps: [
          'Визначте `EURO-PROD` (L3VNI `50001`) та `NET-APP-110` (L2VNI `30110`, VLAN `110`) у `MSD-EUROFORGE` і переконайтеся у нульовій генерації CLI до привʼязки.',
          'Привʼяжіть `NET-APP-110` до vPC `port-channel11` на `FAB-ALPHA-L1`/`L2` і перевірте `Pending Config` лише на цій парі.',
          'Додайте `interface_freeform` `storm-control broadcast level 5.00` на `Ethernet1/10` та підтвердьте статус `In-Sync`.'
        ]
      }
    },
    {
      title: 'Definicje VRF i Network dla najemców, polityki Freeform, profile i powiązania interfejsów',
      designBrief:
        'Opanuj wielodostępne wdrażanie top-down w ND/NDFC: oddzielenie logicznych definicji VRF/L3VNI i Network/L2VNI od powiązań z przełącznikami Leaf, wiązania VLAN na portach oraz kontrolowanego stosowania Freeform.',
      overview:
        'NDFC stosuje **model intencji top-down**, wyraźnie oddzielając **czym** jest usługa najemcy od tego, **gdzie** zostaje uruchomiona. Inżynier definiuje najpierw logiczny **VRF** (np. `EURO-PROD`, L3VNI `50001`) oraz podrzędne **Networks** (`NET-APP-110`, L2VNI `30110`, VLAN `110`, Anycast Gateway `10.110.0.1/24`) w `MSD-EUROFORGE` lub fabryce podrzędnej. Żaden przełącznik nie otrzymuje konfiguracji, dopóki obiekty nie zostaną **powiązane (Attached)** z konkretnymi przełącznikami Leaf/BGW i interfejsami (`Ethernet1/1-20`, `port-channel10`). Taki model oszczędza zasoby TCAM/MAC/VLAN układów ASIC.',
      keyConcepts: [
        {
          term: 'Definicja logiczna vs powiązanie z przełącznikiem/interfejsem',
          detail: 'Utworzenie VRF lub Network w NDFC zapisuje jedynie intencję w bazie kontrolera. CLI NX-OS (`vrf context`, `vlan`, `vn-segment`, `interface Vlan`, `member vni`) generowane jest **wyłącznie** na przełącznikach z jawnym **Attach**.'
        },
        {
          term: 'Rozszerzenia VRF i profile Network',
          detail: 'Szablony VRF konfigurują RD/RT (`auto`), L3VNI VLAN/SVI oraz kontekst BGP EVPN VRF; szablony Network konfigurują L2VNI, Anycast Gateway (`fabric forwarding mode anycast-gateway`) oraz DHCP-relay/`suppress-arp`. Opcjonalne **Extension Templates** wstrzykują lokalny OSPF/BGP/PBR.'
        },
        {
          term: 'Powiązanie z portem oraz symetria par vPC / portów orphan',
          detail: 'Powiązanie Network z `FAB-ALPHA-L1` `Ethernet1/10` automatycznie dopisuje `switchport trunk allowed vlan add 110`. Dla par vPC NDFC koordynuje symetryczne wdrożenie na obu przełącznikach, unikając zawieszeń Type-1.'
        },
        {
          term: 'Polityki Freeform (`switch_freeform` / `interface_freeform`)',
          detail: 'Gdy potrzebne są opcje NX-OS spoza standardowych szablonów (`storm-control`, `netflow`, `ip verify source`), **Freeform** osadza dosłowny CLI w intencji NDFC, aby `Configuration Compliance` uznawał te linie za zamierzone.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ powiązań Top-Down i ochrona TCAM',
          detail:
            'Model Top-Down w EuroForge (`MSD-EUROFORGE` -> `FAB-ALPHA`):\n```\n[1. Define VRF: EURO-PROD (L3VNI 50001)]\n       |\n       +--> [2. Define Network: NET-APP-110 (L2VNI 30110, VLAN 110, 10.110.0.1/24)]\n                 |\n                 +--> Attach to FAB-ALPHA-L1 + L2 (Eth1/10, Po11) -> CLI Generated\n                 +--> NOT attached to FAB-ALPHA-L3               -> Zero VLAN/VNI TCAM used!\n```'
        },
        {
          title: 'Automatyczne rozszerzenie na bramy Multi-Site Border Gateway',
          detail:
            'Gdy Network lub VRF z `MSD-EUROFORGE` zostanie powiązany z co najmniej jednym Leaf w `FAB-ALPHA` oraz jednym w `FAB-BETA`, NDFC automatycznie oznacza odpowiednie **Border Gateway** obu fabryk do rozszerzenia (`multisite ingress-replication` / tranzyt L3VNI).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie odłączaj (Detach) działającego VRF lub Network od przełącznika Leaf ani nie usuwaj sekcji Freeform bez upewnienia się, że na portach nie ma aktywnych hostów/tras. Detach powoduje natychmiastowe usunięcie `interface Vlan<id>`, `vn-segment` i `allowed vlan`, przerywając ruch najemcy.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed masową modyfikacją współdzielonego VRF/Network `EURO-PROD` w `MSD-EUROFORGE` przetestuj powiązanie na pojedynczym nieprodukcyjnym Leaf i przejrzyj `Pending Config`. W razie niepożądanej zmiany trunków na port-channelu przywróć poprzednie powiązanie w NDFC lub użyj wcześniejszego `checkpoint` NX-OS.'
        },
        { term: 'Deterministyczne wycofanie (Rollback)', title: 'Deterministyczne wycofanie (Rollback)', detail: 'Wycofanie (rollback): odepnij testowe przypisanie sieci/VRF w podglądzie NDFC lub cofnij zmiany na przełączniku przez `rollback running-config checkpoint`.' }
      ],
      cliTitles: [
        'Inspekcja wygenerowanego Top-Down CLI dla VRF, L2VNI Network i powiązania portu (Simulated evidence)',
        'Ilustracyjne wywołanie REST powiązania Network przez rodzinę API NDFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): NDFC generuje `vlan 110` (`vn-segment 30110`), `vrf context EURO-PROD` (`vni 50001`), Anycast Gateway `Vlan110`, wpisy `nve1` oraz aktualizację trunka `Ethernet1/10` wyłącznie na powiązanym `FAB-ALPHA-L1`.',
      comparisonTable: {
        title: 'Konstrukcje wdrożeniowe Top-Down NDFC i zakres odpowiedzialności',
        headers: ['Konstrukcja', 'Zakres', 'Generowane CLI / zasoby sprzętowe', 'Główne zabezpieczenie'],
        rows: [
          ['Definicja VRF (`EURO-PROD`)', 'MSD lub fabryka podrzędna', '`vrf context`, L3VNI VLAN/SVI, BGP VRF', 'Unikalna nazwa VRF i L3VNI w MSD'],
          ['Definicja Network (`NET-APP-110`)', 'MSD lub fabryka podrzędna', 'L2VNI `vn-segment`, Anycast SVI, `nve1`', 'Rozłączny VLAN i podsieć bramy w VRF'],
          ['Powiązanie z przełącznikiem/portem', 'Wybrane Leaf/BGW + porty', 'Nakłada VRF/Network CLI + `allowed vlan`', 'Nieużywane Leaf nie zużywają TCAM'],
          ['Polityka Freeform (`switch`/`int`)', 'Pojedynczy switch lub port', 'Dosłowny własny CLI objęty compliance', 'Nie powielać linii BGP/NVE zarządzanych przez NDFC'],
          ['Profil rozszerzenia VRF/Network', 'Punkt wpięcia na Attach', 'Własny OSPF/BGP/PBR na Leaf/Border', 'Przetestować składnię przed rolloutem MSD']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Network NET-APP-110 zdefiniowano w MSD-EUROFORGE i wdrożono, ale hosty na FAB-ALPHA-L1 Eth1/10 nie osiągają Anycast Gateway',
          causes: [
            'Network powiązano z przełącznikiem `FAB-ALPHA-L1`, pomijając wybór `Ethernet1/10` w polu `Switch Ports`.',
            'Nadrzędny VRF `EURO-PROD` nie został wdrożony albo `interface_freeform` nadpisał `switchport trunk allowed vlan 100` bez słowa `add`.'
          ],
          resolution: [
            'Edytuj powiązanie Network na `FAB-ALPHA-L1`, wskaż jawnie `Ethernet1/10` i sprawdź `Pending Config` pod kątem `switchport trunk allowed vlan add 110`.',
            'Przeszukaj bloki Freeform interfejsu pod kątem nieaddytywnych poleceń `switchport trunk allowed vlan`.'
          ]
        },
        {
          symptom: 'Symetryczna para vPC Leaf FAB-ALPHA-L1/L2 zawiesza VLAN 110 błędem vPC Type-1 po częściowym Attach',
          causes: [
            'Network `NET-APP-110` powiązano tylko z `FAB-ALPHA-L1` zamiast z oboma partnerami vPC, tworząc asymetrię VLAN/VNI na peer-linku.'
          ],
          resolution: [
            'Powiąż `NET-APP-110` symetrycznie z oboma `FAB-ALPHA-L1` i `FAB-ALPHA-L2` (wraz z port-channel vPC) i wykonaj deploy.',
            'Sprawdź `show vpc consistency-parameters global` oraz stan `up` dla `vlan 110` na obu przełącznikach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NDFC oddziela tworzenie VRF/Network od powiązania z przełącznikiem i portem zamiast rozsyłać każdy VLAN na wszystkie Leaf?',
          a: 'B1-B2: Leniwe powiązanie wdraża sieci VLAN i VNI tylko na tych przełącznikach Leaf, które faktycznie obsługują dane obciążenia, oszczędzając TCAM i skalę control plane. Szczegóły Senior: Zdefiniowanie 2 000 sieci nie zużywa sprzętowych tablic VLAN, SVI ani VNI, dopóki Attach nie przypisze sieci do konkretnego Leaf i portu. Chroni to zasoby ASIC oraz ogranicza zasięg BUM/EVPN. Pytanie uzupełniające: Co dzieje się przy Attach sieci bez wcześniejszego Attach nadrzędnego VRF? NDFC automatycznie dołącza nadrzędny VRF na tym Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest rola polityk Freeform (`switch_freeform` i `interface_freeform`) w NDFC i jakiego antywzorca należy unikać?',
          a: 'B1-B2: Freeform przechowuje własny CLI spoza formularzy GUI, aby Compliance nie oznaczał go jako dryf; należy unikać umieszczania tam komend zarządzanych przez NDFC. Szczegóły Senior: Freeform włącza dosłowne polecenia NX-OS (QoS, NetFlow, storm-control) do **Intended Config** kontrolera. Wpisanie tam sąsiadów BGP EVPN lub `vn-segment` tworzy sprzeczną intencję wobec szablonów top-down. Pytanie uzupełniające: Co się stanie, jeśli komenda trunk we Freeform pominie słowo `add`? Nadpisze VLAN-y zarządzane przez NDFC i wywoła ciągły `Out-of-Sync`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak NDFC obsługuje powiązania w parze vPC przy wdrażaniu sieci Network na dwuhomowany port-channel serwerowy?',
          a: 'B1-B2: NDFC musi powiązać Network i VLAN z oboma przełącznikami pary vPC, aby przeszły testy spójności vPC. Szczegóły Senior: Gdy przełączniki Leaf tworzą domenę vPC w `Easy_Fabric`, NDFC grupuje je w tabeli powiązań i koordynuje wdrożenie `vlan`, `vn-segment`, `interface Vlan` oraz trunków `port-channel` na obu węzłach. Powiązanie tylko z jednym z nich wywołuje niezgodność vPC Type-1 i zawiesza VLAN. Pytanie uzupełniające: Czy `suppress-arp` musi być identyczne na obu VTEP vPC? Tak, identycznie po obu stronach.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier powiązał sieć NET-APP-110 w MSD-EUROFORGE z jednym Leaf w FAB-ALPHA i jednym w FAB-BETA. Jak NDFC automatyzuje bramy Border Gateway bez ręcznego Attach na BGW?',
          a: 'B1-B2: MSD śledzi, w których fabrykach podrzędnych istnieją aktywne powiązania danej sieci/VRF, i automatycznie konfiguruje odpowiednie BGW. Szczegóły Senior: Gdy `MSD-EUROFORGE` wykryje powiązania `NET-APP-110` w >=2 fabrykach podrzędnych, podczas `Recalculate & Deploy` automatycznie dopisuje L2VNI/L3VNI oraz `multisite ingress-replication` na `FAB-ALPHA-BGW1/2` i `FAB-BETA-BGW1/2`. Jeśli sieć działa tylko w jednej fabryce, BGW drugiej pozostają puste. Pytanie uzupełniające: Które polecenie na BGW potwierdza aktywne rozszerzenie? `show nve vni` ze stanem `MS-IR` / active.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Onboarding wielodostępny Top-Down w MSD-EUROFORGE',
        objectives: [
          'Utworzyć VRF EURO-PROD i Network NET-APP-110 bez wpływu na niepowiązane Leaf',
          'Zweryfikować symetryczne powiązanie vPC oraz współistnienie z Freeform'
        ],
        steps: [
          'Zdefiniuj `EURO-PROD` (L3VNI `50001`) oraz `NET-APP-110` (L2VNI `30110`, VLAN `110`) w `MSD-EUROFORGE` i potwierdź brak generowanego CLI przed powiązaniem.',
          'Powiąż `NET-APP-110` z vPC `port-channel11` na `FAB-ALPHA-L1`/`L2` i sprawdź `Pending Config` wyłącznie na tej parze.',
          'Dodaj `interface_freeform` `storm-control broadcast level 5.00` na `Ethernet1/10` i potwierdź stan `In-Sync`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. ms5d2c-ndfc-templates-config-gen
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-templates-config-gen',
    {
      title: 'Генерація Intent-to-CLI: шаблони POAP/PTP, Recalculate Config, Deployment Preview та Pending Changes',
      designBrief:
        'Розкрийте конвеєр компіляції шаблонів NDFC — від Python/Jython шаблонів і скриптів POAP до Recalculate Config, оцінки Side-by-Side Diff і поетапного розгортання Pending Changes.',
      overview:
        'Будь-яка зміна в Nexus Dashboard / NDFC проходить через детермінований **конвеєр компіляції Intent-to-CLI**. Замість миттєвого надсилання імперативних команд при натисканні кнопок NDFC накопичує структуровані обʼєкти намірів (Fabric Settings, ролі, POAP DHCP/bootstrap, PTP/телеметрія, VRF, Network) і виконує **Recalculate Config**, обчислюючи через шаблони повний **Intended Config**. Лише після цього рушій Compliance порівнює Intended та Running, формуючи впорядковану дельту **Pending Config** для перевірки інженером перед розгортанням.',
      keyConcepts: [
        {
          term: 'Параметризовані шаблони політик (System проти Custom)',
          detail: 'NDFC формує CLI через версіоновані шаблони (`Easy_Fabric`, `POAP`, `base_ptp` / `ptp_interface`, `int_trunk_host`, `bgp_neighbor`). Власні шаблони мають дотримуватися заголовків (`##template properties`, `##template variables`, `##template content`) та ідемпотентних ключів.'
        },
        {
          term: 'POAP та Day-0 Bootstrap-шаблони',
          detail: 'Під час **POAP (Power-On Auto Provisioning)** порожній Nexus запитує DHCP на `mgmt0`/in-band, завантажує Python POAP-скрипт і образ NX-OS із Persistent IP ND (`10.250.30.10`), застосовує Day-0 шаблон і зʼявляється в NDFC у стані `Pending`.'
        },
        {
          term: 'Чітке розмежування Recalculate Config та Deploy Config',
          detail: '**Recalculate Config** — це суто внутрішнє обчислення в `ND-CLUSTER-01`, яке формує Intended Config і оновлює статуси `Pending` / `Out-of-Sync` **без жодного запиту на комутатори**. **Deploy Config** надсилає обчислену дельту по NXAPI/SSH.'
        },
        {
          term: 'Перегляд Pending Changes та Side-by-Side Diff',
          detail: 'Перед записом **Deployment Preview** показує точні додавання (`+`) та видалення (`-` / `no ...`) для кожного комутатора, дозволяючи ревʼю перед вікном змін і вибірковий деплой по одному пристрою.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр компіляції Intent-to-CLI в NDFC',
          detail:
            'Конвеєр компіляції та попереднього перегляду:\n```\n[Intent DB: Fabric + Role + Policies + VRF/Net + Freeform]\n                       |\n                       v  (1. "Recalculate Config" — Zero switch impact)\n[Template Compiler] -> [Intended Config per Switch]\n                       |\n                       v  (2. Diff against cached/polled Running Config)\n[Pending Config Delta] -> [Operator Reviews Preview / Side-by-Side Diff]\n                       |\n                       v  (3. "Deploy Config" — Staged NXAPI/SSH push)\n[Switch Running Config Updated] -> [Status: In-Sync]\n```'
        },
        {
          title: 'Точність шаблонів PTP і синхронізації часу на Spine-Leaf',
          detail:
            'Для фінансових або медіа-фабрик (`IPFM`) EuroForge увімкнення **PTP (IEEE 1588)** у Fabric Settings автоматично додає `feature ptp`, `ptp source` Loopback та інтерфейсні політики граничного годинника на P2P-лінках Spine-Leaf під час `Recalculate`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не редагуйте вбудовані системні шаблони Cisco напряму і не запускайте **Deploy Config** без перевірки `Pending Config` після зміни глобального шаблону (CoPP, NTP, PTP, таймери BGP). Одна глобальна правка перераховується на десятки одночасних записів по всій `FAB-ALPHA`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Копіюйте стандартні шаблони з префіксом `cust_` перед модифікацією, тестуйте новий шаблон на одному канарейковому комутаторі у `FAB-GAMMA` та експортуйте бекап фабрики до масового `Deploy`. Якщо шаблон згенерував хибний CLI, поверніть параметр, запустіть `Recalculate`, перевірте зворотну дельту в `Deployment Preview` і розгорніть.'
        }
      ],
      cliTitles: [
        'Інспекція згенерованого CLI для POAP Bootstrap та PTP Boundary Clock на FAB-GAMMA-L1 (Simulated evidence)',
        'Ілюстративні виклики Config-Preview та вибіркового Deploy через родину API NDFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `FAB-GAMMA-L1` чисто переходить із Day-0 POAP до шаблонної конфігурації PTP і P2P-андерлею, тоді як `config-preview` дає змогу перевірити точні рядки дельти до виклику `config-deploy`.',
      comparisonTable: {
        title: 'Дії генерації та розгортання конфігурації в NDFC',
        headers: ['Дія контролера', 'Змінює CLI комутатора?', 'Оновлює Intended Config?', 'Основне призначення'],
        rows: [
          ['Збереження правки фабрики/політики', 'Ні', 'Ні (ставить намір у чергу)', 'Пакетування кількох правок до компіляції'],
          ['`Recalculate Config`', 'Ні', 'Так (перекомпілює шаблони)', 'Безпечний розрахунок дельти `Pending` / `Out-of-Sync`'],
          ['`Preview` / `Side-by-Side Diff`', 'Ні', 'Ні (читає готову дельту)', 'Обовʼязкова перевірка CAB / колегою до запису'],
          ['`Deploy Config` (по комутатору)', 'Так (обраний пристрій)', 'Бере актуальний Intended Config', 'Контрольоване поетапне вікно змін'],
          ['`Recalculate and Deploy`', 'Так (негайно)', 'Так (компіляція + запис)', 'Лише для перевірених низькоризикових правок']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий Nexus 9300 у FAB-GAMMA завершив перезавантаження POAP і зʼявився в інвентарі, але застряг у стані Pending',
          causes: [
            'POAP застосовує лише Day-0 керування й образ; повна фабрична персона потребує `Recalculate` + `Deploy`.',
            'Серійний номер комутатора не був заздалегідь привʼязаний до ролі/POAP-визначення з вільними IP із пулів андерлею.'
          ],
          resolution: [
            'Перевірте призначену роль (`Leaf`) та привʼязку серійного номера в інвентарі `FAB-GAMMA`.',
            'Виконайте `Recalculate Config`, перегляньте `Pending Config` і розгорніть до переходу в `In-Sync`.'
          ]
        },
        {
          symptom: 'Користувацький шаблон політики падає під час Recalculate Config із помилкою Python або відсутньої сутності',
          causes: [
            'У кастомному шаблоні пропущено обовʼязкові заголовки метаданих NDFC або використано неініціалізовану змінну.',
            'Дублікат ключа `CONF` зіткнувся із системним шаблоном на тому самому інтерфейсі.'
          ],
          resolution: [
            'Перевірте синтаксис у редакторі шаблонів NDFC і забезпечте унікальну назву `cust_` та ключі сутностей.',
            'Протестуйте компіляцію на одному лабораторному/канарейковому комутаторі перед масштабуванням на `FAB-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи надсилає кнопка "Recalculate Config" у Nexus Dashboard / NDFC зміни безпосередньо на комутатори?',
          a: 'B1-B2: Ні, Recalculate Config лише обчислює очікуваний CLI та оновлює дельти всередині контролера. Деталі Senior: `Recalculate` проганяє Fabric Settings, ролі та Policy Objects крізь рушій шаблонів, створює новий Intended Config і порівнює його з Running Config. Жоден пакет SSH чи NXAPI не торкається комутаторів до явного запуску `Deploy`. Уточнення: Чому розділення Recalculate і Deploy критичне? Воно гарантує перегляд точного diff `Pending Config` перед змінами в мережі.',
          difficulty: 'Foundation'
        },
        {
          q: 'Опишіть, як POAP підключає абсолютно новий комутатор Nexus 9000 до ND-CLUSTER-01 без ручного консольного налаштування.',
          a: 'B1-B2: Порожній комутатор отримує IP і Python-скрипт по DHCP від ND, встановлює ОС і базову конфігурацію та реєструється в NDFC для фінального розгортання. Деталі Senior: При завантаженні без startup-config POAP розсилає DHCP на `mgmt0`/in-band, отримує адресу й сервер файлів (Persistent IP `10.250.30.10`), завантажує образ NX-OS та POAP-скрипт за серійним номером, налаштовує `mgmt0` і зʼявляється в NDFC зі статусом `Pending`. Уточнення: Що буде при блокуванні DHCP option 66/67 чи Persistent IP? POAP циклічно повторюватиме спроби до виправлення мережі.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому NDFC рекомендує клонувати вбудовані шаблони (`cust_*`) замість прямого редагування стандартних шаблонів Cisco?',
          a: 'B1-B2: Системні шаблони перезаписуються при оновленні ND/NDFC і спільно використовуються різними фабриками. Деталі Senior: Пряме редагування вбудованих шаблонів руйнує підтримку TAC, затирається апдейтами та непомітно змінює поведінку інших фабрик. Клонування з префіксом `cust_` ізолює область впливу. Уточнення: Що слід перевіряти після кожного оновлення ND? Порівняти `cust_*` шаблони з оновленими базовими шаблонами на предмет змін синтаксису NX-OS.',
          difficulty: 'Senior'
        },
        {
          q: 'Молодший інженер увімкнув "Auto Deploy" на робочій фабриці одразу після редагування глобальних таймерів NTP та BGP у Fabric Settings. Яку небезпеку це несе?',
          a: 'B1-B2: Глобальні налаштування перераховуються одразу для всіх комутаторів, викликаючи одночасний неперевірений запис на всі Leaf і Spine. Деталі Senior: Без ручних воріт Recalculate -> Preview -> Staged Deploy будь-яка описка миттєво потрапляє на кожен пристрій фабрики одночасно — ризикуючи скинути таймери BGP або CoPP усюди разом. Вимикайте сліпий auto-deploy на продакшені й розгортайте хвилями. Уточнення: Як оцінити радіус ураження до запуску Deploy? Переглянути `config-preview` щодо кількості пристроїв та змінених рядків.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування Intent-to-CLI та Pending Preview у FAB-GAMMA',
        objectives: [
          'Безпечно відокремити Recalculate Config від Deploy Config',
          'Провести аудит POAP та PTP блоків у Pending Config'
        ],
        steps: [
          'Увімкніть глобальний `PTP` у Fabric Settings для `FAB-GAMMA` без натискання Deploy.',
          'Запустіть `Recalculate Config` і перевірте `Pending Config` на `FAB-GAMMA-L1` і `FAB-GAMMA-S1` на відсутність небажаних видалень.',
          'Розгорніть зміни вибірково на першу пару пристроїв і переконайтеся в переході до `In-Sync`.'
        ]
      }
    },
    {
      title: 'Generowanie Intent-to-CLI: szablony POAP/PTP, Recalculate Config, podgląd wdrożenia i Pending Changes',
      designBrief:
        'Zdemistyfikuj potok kompilacji szablonów NDFC — od szablonów Python/Jython oraz skryptów POAP po Recalculate Config, analizę Side-by-Side Diff i etapowe wdrażanie Pending Changes.',
      overview:
        'Każda zmiana w Nexus Dashboard / NDFC przechodzi przez deterministyczny **potok kompilacji Intent-to-CLI**. Zamiast wysyłać imperatywne polecenia przy każdym kliknięciu, NDFC gromadzi ustrukturyzowane obiekty intencji (Fabric Settings, role, POAP DHCP/bootstrap, PTP/telemetria, VRF, Network) i uruchamia **Recalculate Config**, kompilując szablony do kompletnego **Intended Config**. Dopiero wtedy silnik Compliance porównuje stan Intended z Running, budując uporządkowaną deltę **Pending Config** do zatwierdzenia przed wdrożeniem.',
      keyConcepts: [
        {
          term: 'Sparametryzowane szablony polityk (System vs Custom)',
          detail: 'NDFC generuje CLI przy użyciu wersjonowanych szablonów (`Easy_Fabric`, `POAP`, `base_ptp` / `ptp_interface`, `int_trunk_host`, `bgp_neighbor`). Własne szablony muszą zachować nagłówki (`##template properties`, `##template variables`, `##template content`) oraz idempotentne klucze encji.'
        },
        {
          term: 'POAP i szablony startowe Day-0 Bootstrap',
          detail: 'Podczas **POAP (Power-On Auto Provisioning)** fabrycznie czysty przełącznik pobiera przez DHCP adres oraz skrypt Python POAP i obraz NX-OS z Persistent IP ND (`10.250.30.10`), wgrywa konfigurację Day-0 i pojawia się w NDFC w stanie `Pending`.'
        },
        {
          term: 'Ścisły podział między Recalculate Config a Deploy Config',
          detail: '**Recalculate Config** to czysta operacja obliczeniowa wewnątrz `ND-CLUSTER-01` — wylicza Intended Config i aktualizuje statusy `Pending` / `Out-of-Sync` **bez żadnego ruchu na przełącznikach**. Dopiero **Deploy Config** wypycha deltę przez NXAPI/SSH.'
        },
        {
          term: 'Podgląd Pending Changes i Side-by-Side Diff',
          detail: 'Przed zapisem **Deployment Preview** prezentuje dokładne dodania (`+`) i usunięcia (`-` / `no ...`) dla każdego przełącznika, umożliwiając przegląd przed oknem serwisowym i selektywne wdrażanie per urządzenie.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok kompilacji Intent-to-CLI w NDFC',
          detail:
            'Potok kompilacji i podglądu zmian:\n```\n[Intent DB: Fabric + Role + Policies + VRF/Net + Freeform]\n                       |\n                       v  (1. "Recalculate Config" — Zero switch impact)\n[Template Compiler] -> [Intended Config per Switch]\n                       |\n                       v  (2. Diff against cached/polled Running Config)\n[Pending Config Delta] -> [Operator Reviews Preview / Side-by-Side Diff]\n                       |\n                       v  (3. "Deploy Config" — Staged NXAPI/SSH push)\n[Switch Running Config Updated] -> [Status: In-Sync]\n```'
        },
        {
          title: 'Precyzja szablonów PTP i czasu na Spine-Leaf',
          detail:
            'W fabrykach finansowych lub medialnych (`IPFM`) EuroForge włączenie **PTP (IEEE 1588)** w Fabric Settings automatycznie wstrzykuje `feature ptp`, `ptp source` Loopback oraz polityki zegara brzegowego na łączach P2P Spine-Leaf podczas `Recalculate`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie edytuj bezpośrednio wbudowanych szablonów systemowych Cisco ani nie klikaj **Deploy Config** bez inspekcji `Pending Config` po modyfikacji globalnego szablonu (CoPP, NTP, PTP, timery BGP). Pojedyncze ustawienie globalne przelicza się na dziesiątki równoczesnych zmian w całej `FAB-ALPHA`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Klonuj domyślne szablony z prefiksem `cust_` przed modyfikacją, testuj nowe szablony na pojedynczym przełączniku kanarkowym w `FAB-GAMMA` i archiwizuj kopię fabryki przed masowym `Deploy`. Jeśli szablon wygeneruje błędny CLI, cofnij parametr, uruchom `Recalculate`, sprawdź odwrotną deltę w `Deployment Preview` i wdróż.'
        }
      ],
      cliTitles: [
        'Inspekcja wygenerowanego CLI dla POAP Bootstrap oraz PTP Boundary Clock na FAB-GAMMA-L1 (Simulated evidence)',
        'Ilustracyjne wywołania Config-Preview i selektywnego Deploy przez rodzinę API NDFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `FAB-GAMMA-L1` przechodzi płynnie od POAP bootstrap do szablonowej konfiguracji PTP i underlay P2P, a `config-preview` pozwala zweryfikować dokładne delty przed wykonaniem `config-deploy`.',
      comparisonTable: {
        title: 'Operacje generowania i wdrażania konfiguracji w NDFC',
        headers: ['Akcja kontrolera', 'Modyfikuje CLI przełącznika?', 'Aktualizuje Intended Config?', 'Główne zastosowanie'],
        rows: [
          ['Zapis edycji fabryki/polityki', 'Nie', 'Nie (kolejkuje zmianę intencji)', 'Grupowanie wielu zmian przed kompilacją'],
          ['`Recalculate Config`', 'Nie', 'Tak (przelicza szablony)', 'Bezpieczne wyliczenie delty `Pending` / `Out-of-Sync`'],
          ['`Preview` / `Side-by-Side Diff`', 'Nie', 'Nie (odczytuje gotową deltę)', 'Obowiązkowy przegląd CAB / peer review przed zapisem'],
          ['`Deploy Config` (per switch)', 'Tak (wybrane urządzenie)', 'Używa aktualnego Intended Config', 'Kontrolowane etapowe okno zmian'],
          ['`Recalculate and Deploy`', 'Tak (natychmiast)', 'Tak (kompiluje + wypycha)', 'Wyłącznie dla sprawdzonych zmian niskiego ryzyka']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy Nexus 9300 w FAB-GAMMA ukończył restart POAP i pojawił się w inwentarzu, ale utknął w stanie Pending',
          causes: [
            'POAP wgrywa tylko bazę Day-0 i obraz; pełna persona fabryczna wymaga `Recalculate` + `Deploy`.',
            'Numer seryjny przełącznika nie był wstępnie zmapowany do roli/POAP z przydziałem adresów z puli underlay.'
          ],
          resolution: [
            'Potwierdź przypisaną rolę (`Leaf`) oraz mapowanie numeru seryjnego w inwentarzu `FAB-GAMMA`.',
            'Uruchom `Recalculate Config`, przejrzyj `Pending Config` i wykonaj deploy do przejścia w stan `In-Sync`.'
          ]
        },
        {
          symptom: 'Własny szablon polityki zawodzi podczas Recalculate Config z błędem składni Pythona lub brakującej encji',
          causes: [
            'Własny szablon pominął wymagane nagłówki metadanych NDFC lub odwołał się do niezainicjowanej zmiennej.',
            'Zduplikowany klucz encji `CONF` wszedł w kolizję z szablonem systemowym na tym samym interfejsie.'
          ],
          resolution: [
            'Zweryfikuj składnię w edytorze szablonów NDFC oraz zapewnij unikalną nazwę `cust_` i klucze encji.',
            'Przetestuj kompilację na pojedynczym przełączniku labowym/kanarkowym przed przypisaniem w całej `FAB-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy kliknięcie "Recalculate Config" w Nexus Dashboard / NDFC natychmiast wysyła zmiany konfiguracji na przełączniki?',
          a: 'B1-B2: Nie, Recalculate Config wylicza wyłącznie oczekiwaną konfigurację i aktualizuje delty w bazie kontrolera. Szczegóły Senior: `Recalculate` przetwarza Fabric Settings, role i Policy Objects przez silnik szablonów, generuje nowy Intended Config i porównuje go z Running Config. Żadne sesje SSH ani NXAPI nie dotykają przełączników aż do ręcznego `Deploy`. Pytanie uzupełniające: Dlaczego rozdzielenie Recalculate i Deploy jest kluczowe? Pozwala na przegląd dokładnego diffu `Pending Config` przed zapisem w sieci.',
          difficulty: 'Foundation'
        },
        {
          q: 'Prześledź, jak POAP wdraża fabrycznie nowy przełącznik Nexus 9000 do ND-CLUSTER-01 bez ręcznej konfiguracji konsolowej.',
          a: 'B1-B2: Czysty przełącznik pobiera po DHCP adres IP i skrypt Python z ND, instaluje obraz oraz konfigurację bazową i dołącza do NDFC do pełnego wdrożenia. Szczegóły Senior: Przy starcie bez startup-config POAP wysyła żądanie DHCP na `mgmt0`/in-band, otrzymuje adres i wskazanie serwera (Persistent IP `10.250.30.10`), pobiera obraz NX-OS oraz skrypt POAP po numerze seryjnym, ustawia `mgmt0` i rejestruje się w NDFC w stanie `Pending`. Pytanie uzupełniające: Co się stanie przy zablokowanym DHCP option 66/67 lub Persistent IP? POAP powtarza próby w pętli aż do naprawy sieci.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego NDFC zaleca duplikowanie szablonów wbudowanych (`cust_*`) zamiast bezpośredniego edytowania domyślnych szablonów Cisco?',
          a: 'B1-B2: Wbudowane szablony mogą zostać nadpisane podczas aktualizacji ND/NDFC i są współdzielone między fabrykami. Szczegóły Senior: Bezpośrednia edycja szablonów systemowych łamie spójność wsparcia TAC, znika przy aktualizacjach i po cichu zmienia inne fabryki. Kopia `cust_` izoluje zakres zmian. Pytanie uzupełniające: Co należy zrobić po każdej aktualizacji ND przy własnych szablonach? Porównać `cust_*` z nowymi szablonami bazowymi pod kątem zmian składni NX-OS.',
          difficulty: 'Senior'
        },
        {
          q: 'Młodszy inżynier włączył "Auto Deploy" na fabryce produkcyjnej tuż po zmianie globalnych timerów NTP i BGP w Fabric Settings. Jakie zagrożenie to stwarza?',
          a: 'B1-B2: Globalne ustawienia przeliczają się na każdy przełącznik naraz, powodując równoczesne niezweryfikowane wdrożenie na wszystkie Leaf i Spine. Szczegóły Senior: Bez bramki Recalculate -> Preview -> Staged Deploy pojedyncza literówka trafia jednocześnie na całą fabrykę — mogąc zresetować timery BGP lub CoPP wszędzie naraz. Wyłączaj ślepy auto-deploy na produkcji i wdrażaj falami kanarkowymi. Pytanie uzupełniające: Jak sprawdzić zasięg zmian przed puszczeniem Deploy? Sprawdzić liczbę urządzeń i diff w `config-preview`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie Intent-to-CLI i Pending Preview w FAB-GAMMA',
        objectives: [
          'Bezpiecznie oddzielić Recalculate Config od Deploy Config',
          'Przeprowadzić audyt sekcji POAP i PTP w Pending Config'
        ],
        steps: [
          'Włącz globalnie `PTP` w Fabric Settings dla `FAB-GAMMA` bez klikania Deploy.',
          'Uruchom `Recalculate Config` i sprawdź `Pending Config` na `FAB-GAMMA-L1` oraz `FAB-GAMMA-S1` pod kątem braku niepożądanych usunięć.',
          'Wykonaj selektywny deploy na pierwszej parze przełączników i potwierdź przejście do `In-Sync`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. ms5d2c-ndfc-six-states-compliance
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-six-states-compliance',
    {
      title: 'Шість операційних станів: Intended проти Generated проти Deployed проти Running проти Operational проти Compliance',
      designBrief:
        'Розрізняйте всі шість площин істинності в керованих контролером фабриках EVPN — Intended, Generated, Deployed, Running, Operational і Compliance — пояснюючи, чому зелений значок In-Sync ніколи не доводить передавання пакетів.',
      overview:
        'Одна з найглибших пасток експлуатації SDN-контролерів — сприймати зелений статус **In-Sync** як доказ здоровʼя мережі. Насправді Nexus Dashboard / NDFC оперує **шістьма різними площинами стану**: (1) **Intended** (бажана модель у БД), (2) **Generated** (відрендерений шаблонний CLI), (3) **Deployed** (остання порція CLI, яку надіслав NDFC), (4) **Running** (реальний `running-config` на комутаторі), (5) **Operational** (живий стан ASIC/BGP/OSPF/NVE) та (6) **Compliance** (вердикт контролера при порівнянні Intended і Running). Майстерність полягає в точному віднесенні симптому до своєї площини.',
      keyConcepts: [
        {
          term: '1. Intended проти 2. Generated стану',
          detail: '**Intended** — це абстрактна модель у базі `ND-CLUSTER-01` (наприклад, `NET-APP-110` на `FAB-ALPHA-L1`). **Generated** — конкретний текст NX-OS, що зʼявляється лише після запуску **Recalculate Config**.'
        },
        {
          term: '3. Deployed проти 4. Running стану',
          detail: '**Deployed** — те, що NDFC вважає останнім успішним пушем. **Running** — фактичний `show running-config` в памʼяті комутатора, який розходиться з Deployed після ручних правок по SSH або часткових помилок NXAPI.'
        },
        {
          term: '5. Operational стан (жива істина пересилання)',
          detail: '**Operational** — це живий data plane і протоколи (`show bgp l2vpn evpn`, `show nve peers`, `show interface status`, DOM трансиверів, ECMP FIB). Комутатор може бути 100% `In-Sync` у конфігурації й водночас **мертвим операційно** через брудну оптику, хибний ASN сусіда чи блокування MTU.'
        },
        {
          term: '6. Compliance стан (`In-Sync` / `Out-of-Sync` / `Pending`)',
          detail: '**Compliance** (`CC` рушій) перевіряє виключно збіг **Intended/Generated** із **Running** (кешованим або перечитаним через `Resync`). Він сліпий до фізичних лінків, стану BGP `Idle` чи дропів пакетів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Діаграма шести площин істинності',
          detail:
            'Модель розділення шести станів:\n```\n[1. INTENDED]   (DB Model: VRF, Net, Role)  -- edited in UI/API\n      |  Recalculate Config\n      v\n[2. GENERATED]  (Rendered Template CLI)    <--+  [6. COMPLIANCE]\n      |  Deploy Config                        |-- diffs [2] vs [4]\n      v                                       |   (In-Sync / Out-of-Sync / Pending)\n[3. DEPLOYED]   (Last NDFC Push Record)       |\n      |  OOB CLI / Partial Failure drift      |\n      v                                       |\n[4. RUNNING]    (Switch show running-config) <-+\n      |  Optics, BGP, OSPF, ASIC FIB\n      v\n[5. OPERATIONAL](Packet Forwarding & Protocols) <-- ONLY plane proving traffic flows!\n```'
        },
        {
          title: 'Чому кешований Running-стан обманює після ручних правок',
          detail:
            'Якщо інженер відредагував `FAB-ALPHA-L1` напряму через SSH, а syslog/опитування CC ще не спрацювало, кешований знімок Running у NDFC досі збігається з Intended — показуючи хибнозелений **In-Sync**, попри те що **Running** уже відхилився!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не закривайте вікно змін лише тому, що NDFC показав **Config Status: In-Sync**. Комутатор із бездоганним `In-Sync` може мати впалі сесії BGP EVPN, заблоковані порти vPC або чорні діри VXLAN через несправність сусіда чи середовища передачі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Запровадьте двоступеневі ворота перевірки: (Рівень 1) підтвердьте **Compliance = In-Sync** після `Deploy`, і (Рівень 2) перевірте **Operational State** (`show bgp l2vpn evpn summary`, `show nve peers`, синтетичний пінг/BFD). Якщо Рівень 2 впав за зеленого Рівня 1 — не тисніть знову `Recalculate & Deploy`, а відкотіть зміну в NDFC (або `checkpoint`).'
        }
      ],
      cliTitles: [
        'Аудит Running проти Operational істинності на In-Sync Leaf-комутаторі (Simulated evidence)',
        'Запуск Resync на вимогу та інспекція статусу Compliance через родину API NDFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `FAB-ALPHA-L1` показує `ccStatus: "In-Sync"` у Compliance (Площина 6), проте `show nve peers` (Площина 5 Operational) виявляє `Down` VTEP-партнера — доводячи обовʼязковість операційної перевірки.',
      comparisonTable: {
        title: 'Шість операційних станів фабрики під керуванням NDFC',
        headers: ['Площина стану', 'Де зберігається', 'Чим оновлюється', 'Як виглядає збій'],
        rows: [
          ['1. Intended', 'БД `ND-CLUSTER-01`', 'Правки VRF, Network, Role у UI/API', 'Оператор задав хибну підмережу чи VNI'],
          ['2. Generated', 'Рушій шаблонів NDFC', '`Recalculate Config`', 'Помилка шаблону або несподіваний `no ...` diff'],
          ['3. Deployed', 'Історія задач NDFC', 'Задача `Deploy Config`', 'Часткова помилка запису / таймаут NXAPI'],
          ['4. Running', 'RAM комутатора (`running-config`)', 'Деплой NDFC або ручний SSH/CLI', 'Позасмугова правка (`Out-of-Sync`)'],
          ['5. Operational', 'Протоколи NX-OS і ASIC FIB', 'Оптика, OSPF, BGP, NVE, ARP', 'Зелений `In-Sync` у UI при втраті пакетів'],
          ['6. Compliance', 'Рушій CC NDFC', 'Періодичний або ручний `Resync`', '`Pending`, `Out-of-Sync` або застарілий `In-Sync`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Дашборд NDFC показує FAB-ALPHA 100% зеленим In-Sync, але сервери у VLAN 110 не досягають FAB-BETA',
          causes: [
            'Config Compliance порівнює лише Площину 2 (Generated) з Площиною 4 (Running), не перевіряючи Площину 5 (Operational) BGP EVPN чи MTU.',
            'Проміжний лінк `ISN-CORE` відкидає jumbo-пакети VXLAN або сесія eBGP на BGW застрягла в `Active`.'
          ],
          resolution: [
            'Перевірте операційну Площину 5 на BGW і Leaf: `show bgp l2vpn evpn summary`, `show nve peers`, `show nve multisite dci-links` і DF-пінг 9000B.',
            'Зіставте телеметрію Nexus Dashboard Insights / Assurance із конфігураційним станом NDFC.'
          ]
        },
        {
          symptom: 'Інженер змінив опис сусіда BGP через SSH 10 хвилин тому, але NDFC досі показує In-Sync',
          causes: [
            'Рушій Compliance спирається на періодичне опитування або syslog-тригери; якщо syslog на Persistent IP заблоковано, кеш Running застарів.'
          ],
          resolution: [
            'Запустіть `Resync` / `Recalculate` у NDFC для примусового зчитування `show running-config` та фіксації `Out-of-Sync`.',
            'Відновіть доставку syslog (`logging server 10.250.30.10 ...`) із `mgmt0` на Persistent IP ND для миттєвого виявлення дрейфу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому фабрика може показувати 100% "In-Sync" у NDFC Compliance, тоді як клієнтський VXLAN-трафік повністю лежить?',
          a: 'B1-B2: Config Compliance перевіряє лише збіг running-config комутатора із шаблонами контролера, а не живий стан BGP, NVE чи фізичних лінків. Деталі Senior: `In-Sync` порівнює Площину 2 (`Generated`) із Площиною 4 (`Running`). Якщо обірвалося волокно, файрвол ISN ріже UDP 4789 або віддалений BGW має інший ASN, локальний комутатор лишається `In-Sync`, поки Площина 5 (`Operational` NVE/EVPN) не працює. Уточнення: Який компонент ND відстежує операційні аномалії поруч із NDFC? Nexus Dashboard Insights / уніфікована телеметрія Assurance.',
          difficulty: 'Foundation'
        },
        {
          q: 'Поясніть точну різницю між статусами "Pending" та "Out-of-Sync" у NDFC Compliance.',
          a: 'B1-B2: Pending означає, що наміри в контролері змінилися і чекають розгортання; Out-of-Sync означає, що живий конфіг комутатора розійшовся з очікуваним. Деталі Senior: `Pending` виникає згори донизу після правок Fabric Settings, Attach мережі чи `Recalculate` без `Deploy`. `Out-of-Sync` сигналізує про розбіжність знизу вгору (ручний SSH CLI, частковий збій деплою або нерозібраний brownfield). Уточнення: Що зробить `Deploy` на комутаторі `Out-of-Sync` без попереднього аудиту? Перезапише ручну правку.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як NDFC виявляє позасмугову правку через SSH миттєво, не чекаючи планового опитування комплаєнсу?',
          a: 'B1-B2: NDFC приймає від NX-OS повідомлення syslog про зміну конфігурації на свій Persistent IP і запускає швидку перевірку. Деталі Senior: За коректної конфігурації комутатори шлють `%VSHD-5-VSHD_SYSLOG_CONFIG_I` на Persistent IP (`10.250.30.10`), що змушує Compliance Engine негайно перечитати `running-config` і перевести статус у `Out-of-Sync` за лічені хвилини. Уточнення: Чому Compliance може показувати хибний `In-Sync` після ручної правки? Syslog заблокований ACL/VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'На розборі інциденту зʼясувалося, що історія задач показувала "Deployed: Success", але у Площині 4 Running бракує останніх 10 рядків VRF. Як Deployed може розійтися з Running?',
          a: 'B1-B2: Часткові відмови NXAPI/CLI, перезавантаження без `copy run start` або подальший ручний відкат спричиняють розбіжність між Deployed та Running. Деталі Senior: (1) Комутатор прийняв початок пакета команд і відхилив кінець (наприклад, вичерпано TCAM) при успішному статусі частини задачі, (2) комутатор перезавантажився до `copy running-config startup-config`, повернувшись до старого NVRAM, або (3) хтось відкотив `checkpoint` із консолі. Завжди поєднуйте `Deploy` із `Resync`, `Save Config` і Площиною 5. Уточнення: Яка функція NDFC синхронізує NVRAM? `Save Config` (`copy run start`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит усіх шести станів у FAB-ALPHA',
        objectives: [
          'Розрізнити Intended, Generated, Deployed, Running, Operational та Compliance',
          'Довести, що In-Sync не дорівнює операційній доступності'
        ],
        steps: [
          'Змініть опис Network у `MSD-EUROFORGE` без перерахунку: визначте, який стан змінився (`Intended`), а які лишилися незмінними.',
          'Запустіть `Recalculate Config`: зафіксуйте оновлення `Generated` і перехід `Compliance` у `Pending` при незмінному `Running`.',
          'Зімітуйте SSH-правку на `FAB-ALPHA-L2` із заблокованим syslog, виконайте `Resync` та зіставте `Compliance` із перевіркою `show nve peers`.'
        ]
      }
    },
    {
      title: 'Sześć stanów operacyjnych: Intended vs Generated vs Deployed vs Running vs Operational vs Compliance',
      designBrief:
        'Rozróżnij wszystkie sześć płaszczyzn prawdy w fabrykach EVPN zarządzanych przez kontroler — Intended, Generated, Deployed, Running, Operational i Compliance — wyjaśniając, dlaczego zielony status In-Sync nigdy nie dowodzi działania ruchu.',
      overview:
        'Jedną z największych pułapek w pracy z kontrolerami SDN jest traktowanie zielonej etykiety **In-Sync** jako gwarancji zdrowia sieci. W rzeczywistości Nexus Dashboard / NDFC zarządza **sześcioma odrębnymi płaszczyznami stanu**: (1) **Intended** (model intencji w bazie), (2) **Generated** (skompilowany przez szablony CLI), (3) **Deployed** (ostatnia paczka wysłana przez NDFC), (4) **Running** (rzeczywisty `running-config` w pamięci przełącznika), (5) **Operational** (żywy stan ASIC/BGP/OSPF/NVE) oraz (6) **Compliance** (werdykt porównania Intended i Running). Skuteczna diagnostyka wymaga przypisania objawu do właściwej płaszczyzny.',
      keyConcepts: [
        {
          term: '1. Intended vs 2. Generated',
          detail: '**Intended** to abstrakcyjny model w bazie `ND-CLUSTER-01` (np. `NET-APP-110` przypięte do `FAB-ALPHA-L1`). **Generated** to konkretny tekst NX-OS powstający dopiero po uruchomieniu **Recalculate Config**.'
        },
        {
          term: '3. Deployed vs 4. Running',
          detail: '**Deployed** to zapis tego, co NDFC ostatnio wypchnął. **Running** to prawdziwy `show running-config` w pamięci przełącznika — rozjeżdża się z Deployed po ręcznych zmianach przez SSH lub częściowych błędach NXAPI.'
        },
        {
          term: '5. Operational (żywa prawda przekazywania ruchu)',
          detail: '**Operational** to rzeczywiste działanie protokołów i data plane (`show bgp l2vpn evpn`, `show nve peers`, `show interface status`, DOM optyki, ECMP FIB). Przełącznik może być w 100% `In-Sync` konfiguracyjnie, a jednocześnie **martwy operacyjnie** z powodu brudnego światłowodu, złego ASN sąsiada lub blokady MTU.'
        },
        {
          term: '6. Compliance (`In-Sync` / `Out-of-Sync` / `Pending`)',
          detail: '**Compliance** (silnik `CC`) bada wyłącznie zgodność **Intended/Generated** z **Running** (buforowanym lub odświeżonym przez `Resync`). Jest ślepy na warstwę fizyczną, sesje BGP `Idle` czy gubienie pakietów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Diagram sześciu płaszczyzn prawdy',
          detail:
            'Model separacji sześciu stanów:\n```\n[1. INTENDED]   (DB Model: VRF, Net, Role)  -- edited in UI/API\n      |  Recalculate Config\n      v\n[2. GENERATED]  (Rendered Template CLI)    <--+  [6. COMPLIANCE]\n      |  Deploy Config                        |-- diffs [2] vs [4]\n      v                                       |   (In-Sync / Out-of-Sync / Pending)\n[3. DEPLOYED]   (Last NDFC Push Record)       |\n      |  OOB CLI / Partial Failure drift      |\n      v                                       |\n[4. RUNNING]    (Switch show running-config) <-+\n      |  Optics, BGP, OSPF, ASIC FIB\n      v\n[5. OPERATIONAL](Packet Forwarding & Protocols) <-- ONLY plane proving traffic flows!\n```'
        },
        {
          title: 'Dlaczego buforowany stan Running myli po ręcznych zmianach OOB',
          detail:
            'Jeśli administrator zmodyfikuje `FAB-ALPHA-L1` bezpośrednio przez SSH, a syslog/cykl CC jeszcze nie odświeżył bufora, kopia Running w NDFC nadal odpowiada Intended — wyświetlając fałszywie zielony **In-Sync**, mimo że **Running** już zdryfował!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zamykaj okna zmian wyłącznie na podstawie statusu **Config Status: In-Sync** w NDFC. Przełącznik z idealnym `In-Sync` nadal może mieć zerwane sesje BGP EVPN, zawieszone porty vPC lub czarną dziurę VXLAN wynikającą z błędu zdalnego węzła czy warstwy fizycznej.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Stosuj dwuetapową bramkę powdrożeniową: (Etap 1) potwierdź **Compliance = In-Sync** po `Deploy`, oraz (Etap 2) zweryfikuj **Operational State** (`show bgp l2vpn evpn summary`, `show nve peers`, syntetyczny ping/BFD). Gdy Etap 2 zawiedzie przy zielonym Etapie 1, nie klikaj ponownie `Recalculate & Deploy` — cofnij zmianę w NDFC (lub `checkpoint`).'
        }
      ],
      cliTitles: [
        'Audyt Running vs Operational na przełączniku Leaf ze statusem In-Sync (Simulated evidence)',
        'Wymuszenie Resync na żądanie i odczyt szczegółów Compliance przez rodzinę API NDFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `FAB-ALPHA-L1` zgłasza `ccStatus: "In-Sync"` w Compliance (Płaszczyzna 6), lecz `show nve peers` (Płaszczyzna 5 Operational) ujawnia partnera VTEP w stanie `Down` — dowodząc konieczności weryfikacji operacyjnej.',
      comparisonTable: {
        title: 'Sześć stanów operacyjnych fabryki zarządzanej przez NDFC',
        headers: ['Płaszczyzna stanu', 'Gdzie istnieje', 'Przez co aktualizowana', 'Jak wygląda awaria'],
        rows: [
          ['1. Intended', 'Baza `ND-CLUSTER-01`', 'Edycje VRF, Network, Role w UI/API', 'Błędna podsieć lub VNI wpisane przez operatora'],
          ['2. Generated', 'Silnik szablonów NDFC', '`Recalculate Config`', 'Błąd szablonu lub nieoczekiwany diff `no ...`'],
          ['3. Deployed', 'Historia zadań NDFC', 'Zadanie `Deploy Config`', 'Częściowy błąd zapisu / timeout NXAPI'],
          ['4. Running', 'RAM przełącznika (`running-config`)', 'Deploy NDFC lub ręczny SSH/CLI', 'Ręczna zmiana OOB (`Out-of-Sync`)'],
          ['5. Operational', 'Protokoły NX-OS i ASIC FIB', 'Optyka, OSPF, BGP, NVE, ARP', 'Zielony `In-Sync` w UI przy utracie pakietów'],
          ['6. Compliance', 'Silnik CC NDFC', 'Okresowy lub ręczny `Resync`', '`Pending`, `Out-of-Sync` lub nieświeży `In-Sync`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Panel NDFC pokazuje FAB-ALPHA w 100% na zielono In-Sync, a mimo to hosty w VLAN 110 nie osiągają FAB-BETA',
          causes: [
            'Config Compliance porównuje tylko Płaszczyznę 2 (Generated) z Płaszczyzną 4 (Running), pomijając Płaszczyznę 5 (Operational) BGP EVPN i MTU.',
            'Pośrednie łącze `ISN-CORE` odrzuca ramki jumbo VXLAN lub sesja eBGP na BGW utknęła w stanie `Active`.'
          ],
          resolution: [
            'Sprawdź Płaszczyznę 5 bezpośrednio na BGW i Leaf: `show bgp l2vpn evpn summary`, `show nve peers`, `show nve multisite dci-links` i ping DF 9000B.',
            'Skoreluj telemetrię Nexus Dashboard Insights / Assurance ze stanem zgodności NDFC.'
          ]
        },
        {
          symptom: 'Inżynier zmienił opis sąsiada BGP przez SSH 10 minut temu, lecz NDFC wciąż pokazuje In-Sync',
          causes: [
            'Silnik Compliance polega na okresowym odpytywaniu lub komunikatach syslog; jeśli syslog na Persistent IP jest zablokowany, bufor Running jest nieaktualny.'
          ],
          resolution: [
            'Uruchom `Resync` / `Recalculate` w NDFC, aby wymusić pobranie `show running-config` i wykrycie `Out-of-Sync`.',
            'Przywróć wysyłkę syslog (`logging server 10.250.30.10 ...`) z `mgmt0` na Persistent IP ND dla natychmiastowej detekcji dryfu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego fabryka może pokazywać 100% "In-Sync" w NDFC Compliance, podczas gdy ruch VXLAN najemców całkowicie stoi?',
          a: 'B1-B2: Config Compliance weryfikuje wyłącznie zgodność running-config z szablonami kontrolera, nie sprawdza żywego stanu BGP, NVE ani łączy fizycznych. Szczegóły Senior: `In-Sync` zestawia Płaszczyznę 2 (`Generated`) z Płaszczyzną 4 (`Running`). Gdy pęknie światłowód, zapora ISN zablokuje UDP 4789 lub zdalny BGW ma błędny ASN, lokalny przełącznik nadal ma dokładną konfigurację (`In-Sync`), podczas gdy Płaszczyzna 5 (`Operational` NVE/EVPN) leży. Pytanie uzupełniające: Która funkcja ND monitoruje anomalie operacyjne obok NDFC? Nexus Dashboard Insights / zunifikowana telemetria Assurance.',
          difficulty: 'Foundation'
        },
        {
          q: 'Wyjaśnij dokładną różnicę między statusami "Pending" i "Out-of-Sync" w NDFC Compliance.',
          a: 'B1-B2: Pending oznacza zmianę intencji w kontrolerze oczekującą na wdrożenie; Out-of-Sync oznacza, że żywa konfiguracja przełącznika odbiegła od oczekiwań kontrolera. Szczegóły Senior: `Pending` pojawia się odgórnie po edycji Fabric Settings, powiązaniu sieci lub `Recalculate` bez `Deploy`. `Out-of-Sync` sygnalizuje rozjazd oddolny (ręczna edycja SSH, przerwany deploy lub niesparsowany brownfield). Pytanie uzupełniające: Co się stanie po kliknięciu `Deploy` na `Out-of-Sync` bez analizy? NDFC nadpisze ręczną zmianę.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób NDFC wykrywa pozaścieżkową edycję SSH natychmiast zamiast czekać na cykliczne odpytywanie zgodności?',
          a: 'B1-B2: NDFC nasłuchuje komunikatów syslog o zmianie konfiguracji NX-OS kierowanych na jego Persistent IP i uruchamia szybkie sprawdzenie. Szczegóły Senior: Przy poprawnej konfiguracji przełączniki wysyłają syslog (`%VSHD-5-VSHD_SYSLOG_CONFIG_I`) na Persistent IP (`10.250.30.10`), co zmusza Compliance Engine do natychmiastowego pobrania `running-config` i zmiany statusu na `Out-of-Sync` w kilka minut. Pytanie uzupełniające: Dlaczego Compliance może pokazywać fałszywy `In-Sync` po edycji OOB? Przez blokadę syslog na ACL/VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas analizy po awarii okazuje się, że historia zadań pokazywała "Deployed: Success", lecz w Płaszczyźnie 4 Running brakowało ostatnich 10 linii VRF. Jak Deployed może rozminąć się z Running?',
          a: 'B1-B2: Częściowe błędy wykonania NXAPI/CLI, restart bez `copy run start` lub późniejsza zmiana ręczna mogą rozdzielić Deployed od Running. Szczegóły Senior: (1) Przełącznik przyjął początek paczki i odrzucił końcowe linie (np. wyczerpanie TCAM) przy częściowo pozytywnym raporcie, (2) przełącznik zrestartował się przed zapisem `copy running-config startup-config`, wracając do starego NVRAM, albo (3) inny operator cofnął `checkpoint` z konsoli. Zawsze łącz `Deploy` z `Resync`, `Save Config` i testem Płaszczyzny 5. Pytanie uzupełniające: Która akcja NDFC utrwala NVRAM? `Save Config` (`copy run start`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt wszystkich sześciu stanów w FAB-ALPHA',
        objectives: [
          'Rozróżnić stany Intended, Generated, Deployed, Running, Operational i Compliance',
          'Udowodnić, że In-Sync nie jest równoznaczne z osiągalnością operacyjną'
        ],
        steps: [
          'Zmień opis sieci Network w `MSD-EUROFORGE` bez przeliczania: wskaż, który stan się zmienił (`Intended`), a które pozostały bez zmian.',
          'Uruchom `Recalculate Config`: zaobserwuj aktualizację `Generated` i przejście `Compliance` do `Pending` przy nienaruszonym `Running`.',
          'Zasymuluj zmianę SSH na `FAB-ALPHA-L2` przy zablokowanym syslogu, wymuś `Resync` i porównaj `Compliance` z weryfikacją `show nve peers`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. ms5d2c-ndfc-config-drift-reconcile
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-config-drift-reconcile',
    {
      title: 'Виявлення дрейфу конфігурації, сортування Out-of-Sync та розбіжність між контролером і пристроєм',
      designBrief:
        'Системно розбирайте дрейф конфігурації Out-of-Sync — вирішуючи, коли перезаписати комутатор наміром контролера, а коли прийняти чинні аварійні CLI-правки в Policy Objects чи Freeform NDFC без втрати трафіку.',
      overview:
        'У промислових ЦОД дрейф конфігурації неминучий: черговий інженер о 02:00 заходить на `FAB-ALPHA-L2` через SSH під час інциденту, щоб вимкнути флапаючий порт, підправити BGP route-map або додати тимчасовий ACL. Уранці Nexus Dashboard / NDFC позначає `FAB-ALPHA-L2` як **Out-of-Sync**. Сліпе натискання **Deploy** для повернення `In-Sync` здатне скасувати критичне помʼякшення — знову відкривши петлю або поклавши BGP. Досвідчені інженери інспектують **Side-by-Side Diff** та узгоджують зміни в правильному напрямку.',
      keyConcepts: [
        {
          term: 'Два напрямки узгодження: перезапис комутатора проти прийняття в намір',
          detail: 'Коли `Intended != Running`, є два шляхи: (1) **Навʼязати намір контролера** (`Deploy` повертає комутатор до моделі NDFC) або (2) **Прийняти зміну пристрою** (оновити Network/Policy/Freeform в NDFC під чинний аварійний CLI й виконати `Recalculate`).'
        },
        {
          term: 'Side-by-Side Diff та майбутні заперечення (`no ...`)',
          detail: 'Compliance Diff NDFC розділяє **Missing on Switch** (рядки на додавання) і **Extra on Switch** (рядки, які NDFC видалить через `no ...`). Увага до `Extra on Switch` рятує живі ACL, піри BGP чи статичні маршрути.'
        },
        {
          term: 'Операційна розбіжність намір-проти-рантайму',
          detail: 'Не кожен дрейф є текстом CLI. Якщо порт має `no shutdown` в Intended/Running, але переведений у **err-disable** через BPDU Guard чи `link-flap`, або префікс відфільтрований сусідом, Compliance лишається `In-Sync` при зламаному рантаймі.'
        },
        {
          term: 'Запобіжники змін (RBAC і вікна заморозки)',
          detail: 'Мінімізація дрейфу потребує поєднання ND RBAC + TACACS+ обліку команд, щоб аварійні SSH-сесії фіксувалися номером інциденту, а плановий аудит комплаєнсу миттєво підсвічував позасмугові правки.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця рішень при тріажі Out-of-Sync',
          detail:
            'Процес узгодження дрейфу EuroForge:\n```\n[Out-of-Sync Alert on FAB-ALPHA-L2]\n         |\n         v  (Run Resync + Open Side-by-Side Diff)\n[Inspect Extra / Missing CLI Lines]\n    |                                   |\n    v (Unauthorized / Obsolete edit)    v (Valid Emergency Incident Fix)\n[Confirm Zero Impact of Negation]   [Update NDFC Policy / Interface / Freeform]\n    |                                   |\n    v                                   v\n[Deploy from NDFC -> In-Sync]       [Recalculate -> Zero Diff -> In-Sync]\n```'
        },
        {
          title: 'Усунення фантомного дрейфу від нормалізації синтаксису',
          detail:
            'Інколи NX-OS зберігає команду в канонічному скороченому або розгорнутому вигляді (чи іншому порядку підкоманд), що текстово не збігається з кастомним шаблоном і викликає вічний `Out-of-Sync` навіть одразу після `Deploy`. Виправте синтаксис у шаблоні/Freeform замість нескінченних деплоїв.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не затверджуйте загальнофабричний `Deploy All`, якщо сторонні комутатори перебувають у `Out-of-Sync` після давніших аварійних втручань. Глобальний деплой одночасно розгорне ваш новий VRF **і** непомітно відкотить критичне обмеження іншої команди на `FAB-ALPHA-L2`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед узгодженням будь-якого `Out-of-Sync` комутатора збережіть поточний `show running-config` і створіть `checkpoint pre-drift-reconcile`. Узгоджуйте по одному пристрою; якщо перезапис збурює BGP або порти, негайно виконайте `rollback running-config checkpoint pre-drift-reconcile` і перенесіть аварійне правило в NDFC.'
        }
      ],
      cliTitles: [
        'Перевірка журналу обліку SSH та порівняння з checkpoint NDFC на FAB-ALPHA-L2 (Simulated evidence)',
        'Прийняття чинного аварійного помʼякшення в NDFC без переривання трафіку (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show accounting log` виявляє аварійний `Ethernet1/14 shutdown` о `02:14`, а вибір `Admin State = Disabled` у політиці інтерфейсу NDFC повертає `FAB-ALPHA-L2` із `Out-of-Sync` до `In-Sync` без жодного запису CLI.',
      comparisonTable: {
        title: 'Сценарії дрейфу та правильні дії з узгодження',
        headers: ['Причина дрейфу', 'Ознака Diff у NDFC', 'Безпечне усунення', 'Ризик сліпого Deploy'],
        rows: [
          ['Аварійний `shutdown` порту по SSH', 'NDFC хоче `no shutdown`', 'Вимкнути порт у NDFC -> `Recalculate`', 'Знову ввімкне збійну карту / петлю'],
          ['Залишений тестовий `debug` або ACL', 'Зайві рядки ACL на комутаторі', 'Перевірити невикористання -> `Deploy`', 'Низький ризик після перевірки'],
          ['Ручна правка BGP `route-map` для зсуву трафіку', 'NDFC хоче `no route-map` / стару мапу', 'Перенести в NDFC Policy/Freeform', 'Різко поверне трафік на деградований лінк'],
          ['Фантомна розбіжність синтаксису шаблону', 'Ті самі рядки знову `Pending`', 'Узгодити шаблон/Freeform із каноном NX-OS', 'Постійні хибні тривоги `Out-of-Sync`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'FAB-BETA-BGW1 постійно залишається у стані Out-of-Sync одразу після кожного успішного Deploy Config',
          causes: [
            '`switch_freeform` або власний шаблон містить скорочений синтаксис, зайві пробіли чи форму, яку NX-OS автоматично переписує у running-config.',
            'Сторонній скрипт (cron/Ansible поза NDFC) продовжує перезаписувати банер або SNMP після кожного пушу NDFC.'
          ],
          resolution: [
            'Порівняйте точні символи `Generated` і `Running` у `Side-by-Side Diff` та виправте Freeform/шаблон під канонічний вивід NX-OS.',
            'Перевірте `show accounting log` на `FAB-BETA-BGW1` для виявлення сторонніх скриптів автоматизації.'
          ]
        },
        {
          symptom: 'Розгортання нового VLAN на FAB-ALPHA-L1 зривається через сторонній дрейф Out-of-Sync на Ethernet1/20',
          causes: [
            'Попристроєвий `Deploy` намагається застосувати всі накопичені відмінності на `FAB-ALPHA-L1` і натикається на помилку синтаксису на дрейфуючому порту.'
          ],
          resolution: [
            'Перегляньте `Pending Config` для `FAB-ALPHA-L1`, спершу розберіть дрейф `Ethernet1/20` (прийміть або очистіть), виконайте `Recalculate`, а потім розгортайте VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому полягає небезпека усунення кожного сповіщення "Out-of-Sync" негайним натисканням "Deploy"?',
          a: 'B1-B2: Сліпий Deploy перезаписує ручні зміни, серед яких можуть бути чинні аварійні фікси інцидентів. Деталі Senior: Чергові інженери часто гасять інциденти через SSH (вимикають штормовий порт, коригують BGP local-pref, додають захисний ACL). Пуш намірів без читання `Side-by-Side Diff` стирає ці запобіжники й повертає аварію. Уточнення: Що перевіряти перед будь-яким узгодженням? `Side-by-Side Diff` і `show accounting log` на комутаторі.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як повернути комутатор у стан "In-Sync", якщо позасмугова правка була навмисною і має лишитися в роботі?',
          a: 'B1-B2: Оновіть відповідне налаштування, політику або Freeform в NDFC під робочий CLI й запустіть Recalculate. Деталі Senior: Замість перезапису комутатора змініть top-down обʼєкт контролера (статус порту, таймер VRF або `switch_freeform`/`interface_freeform`), потім запустіть `Recalculate Config`. Оскільки `Generated` збігається з `Running`, дельта зникає і статус стає `In-Sync` без жодної зміни на пристрої. Уточнення: Що робити, якщо фікс потрібен на багатьох комутаторах? Створити спільний Policy Object.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому комутатор може лишатися в "Out-of-Sync" одразу після успішного деплою і як прибрати такий хибнопозитивний цикл?',
          a: 'B1-B2: Якщо шаблон або Freeform генерує неканонічний CLI, який NX-OS переформатовує в running-config, NDFC бачить постійну текстову різницю. Деталі Senior: NX-OS нормалізує команди (розкриває скорочення, змінює порядок підкоманд або приховує значення за замовчуванням). Зіставте `Generated` і `Running` у `Side-by-Side Diff`, запишіть у шаблон/Freeform канонічний формат NX-OS і переконайтеся, що `Recalculate` дає нульовий diff. Уточнення: Чи може сторонній Ansible-скрипт давати такий самий ефект? Так — перевіряйте `show accounting log`.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час критичної зміни в MSD-EUROFORGE потрібно розгорнути новий VRF у FAB-ALPHA, але FAB-ALPHA-BGW1 має сторонній дрейф BGP із попереднього вікна. Як діяти безпечно?',
          a: 'B1-B2: Не розгортайте на BGW із дрейфом наосліп; спершу вивчіть diff BGW, узгодьте дрейф із власником зміни та переконайтеся у чистоті preview перед пушем нового VRF. Деталі Senior: Оскільки `Deploy Config` застосовує всі очікувані відмінності комутатора разом, сліпий пуш зітре дрейфуючу політику BGP на Border Gateway. Виконайте `Recalculate` і `config-preview`, зʼясуйте походження правки BGP у `show accounting log`, прийміть її в NDFC або заплануйте прибирання, перевірте, що в `Pending Config` лишився лише новий VRF, і розгортайте. Уточнення: Що страхує `FAB-ALPHA-BGW1`? Попередній `checkpoint` і позасмугова консоль.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Узгодження дрейфу Out-of-Sync без повторного інциденту',
        objectives: [
          'Використати журнал обліку та Side-by-Side Diff для класифікації дрейфу',
          'Продемонструвати безконтактне прийняття змін у намір NDFC'
        ],
        steps: [
          'Зімітуйте аварійний SSH `shutdown` на `FAB-ALPHA-L2` `Ethernet1/14` і запустіть `Resync` у NDFC до появи `Out-of-Sync`.',
          'Перегляньте `Pending Config` (де NDFC готує `no shutdown`) й оцініть ризик сліпого розгортання.',
          'Перемкніть політику інтерфейсу в NDFC на `disabled` (`shutdown`), виконайте `Recalculate` і підтвердьте `In-Sync` без пушу CLI.'
        ]
      }
    },
    {
      title: 'Wykrywanie dryfu konfiguracji, triaż Out-of-Sync i rozbieżność operacyjna kontroler vs urządzenie',
      designBrief:
        'Systematycznie diagnozuj dryf konfiguracji Out-of-Sync — decydując, kiedy nadpisać przełącznik intencją kontrolera, a kiedy przejąć słuszne poprawki awaryjne do Policy Objects lub Freeform NDFC bez przerywania ruchu.',
      overview:
        'W produkcyjnych centrach danych dryf konfiguracji jest nieunikniony: dyżurny inżynier loguje się o 02:00 przez SSH na `FAB-ALPHA-L2` w trakcie awarii, aby wyłączyć niestabilny port, skorygować BGP route-map lub dodać tymczasowy ACL. Rano Nexus Dashboard / NDFC oznacza `FAB-ALPHA-L2` jako **Out-of-Sync**. Ślepe kliknięcie **Deploy** w celu odzyskania `In-Sync` może cofnąć krytyczne obejście — otwierając z powrotem pętlę lub zrywając sesję BGP. Doświadczeni inżynierowie najpierw analizują **Side-by-Side Diff** i uzgadniają stan we właściwym kierunku.',
      keyConcepts: [
        {
          term: 'Dwa kierunki uzgadniania: nadpisanie przełącznika vs przejęcie do intencji',
          detail: 'Gdy `Intended != Running`, istnieją dwie drogi: (1) **Wymuszenie intencji kontrolera** (`Deploy` przywraca przełącznik do modelu NDFC) albo (2) **Przejęcie zmiany z urządzenia** (aktualizacja obiektu Network/Policy/Freeform w NDFC pod działający CLI awaryjny i uruchomienie `Recalculate`).'
        },
        {
          term: 'Side-by-Side Diff i oczekujące negacje (`no ...`)',
          detail: 'Compliance Diff w NDFC rozdziela **Missing on Switch** (linie do dodania) oraz **Extra on Switch** (linie, które NDFC usunie przez `no ...`). Dokładna analiza `Extra on Switch` chroni aktywne ACL, sąsiadów BGP i trasy statyczne.'
        },
        {
          term: 'Operacyjna rozbieżność intencja vs runtime',
          detail: 'Nie każdy dryf ma postać tekstu CLI. Jeśli interfejs ma `no shutdown` w Intended/Running, ale jest w stanie **err-disable** po zadziałaniu BPDU Guard lub `link-flap`, albo prefiks jest wycinany przez sąsiada, Compliance pozostaje `In-Sync` mimo awarii runtime.'
        },
        {
          term: 'Zabezpieczenia przed dryfem (RBAC i okna zamrożenia)',
          detail: 'Ograniczanie dryfu wymaga połączenia ND RBAC z rozliczaniem komend TACACS+, aby awaryjne sesje SSH zawierały numer incydentu, a cykliczne audyty zgodności natychmiast ujawniały ręczne zmiany.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz decyzji podczas triażu Out-of-Sync',
          detail:
            'Przepływ uzgadniania dryfu EuroForge:\n```\n[Out-of-Sync Alert on FAB-ALPHA-L2]\n         |\n         v  (Run Resync + Open Side-by-Side Diff)\n[Inspect Extra / Missing CLI Lines]\n    |                                   |\n    v (Unauthorized / Obsolete edit)    v (Valid Emergency Incident Fix)\n[Confirm Zero Impact of Negation]   [Update NDFC Policy / Interface / Freeform]\n    |                                   |\n    v                                   v\n[Deploy from NDFC -> In-Sync]       [Recalculate -> Zero Diff -> In-Sync]\n```'
        },
        {
          title: 'Eliminacja pozornego dryfu z normalizacji składni',
          detail:
            'Czasem NX-OS zapisuje polecenie w kanonicznej formie skróconej lub rozwiniętej (bądź w innej kolejności podkomend), co nie pasuje znak w znak do własnego szablonu, wywołując wieczny `Out-of-Sync` tuż po `Deploy`. Popraw składnię w szablonie/Freeform zamiast powtarzać wdrożenia.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zatwierdzaj zbiorczego `Deploy All`, gdy niepowiązane przełączniki mają status `Out-of-Sync` po wcześniejszych interwencjach awaryjnych. Globalny deploy wdroży Twój nowy VRF **oraz** po cichu cofnie krytyczne obejście innego zespołu na `FAB-ALPHA-L2`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed uzgodnieniem jakiegokolwiek przełącznika `Out-of-Sync` zarchiwizuj bieżący `show running-config` i utwórz `checkpoint pre-drift-reconcile`. Uzgadniaj po jednym przełączniku; jeśli nadpisanie wywoła niestabilność BGP/portów, natychmiast użyj `rollback running-config checkpoint pre-drift-reconcile` i przenieś zmianę do NDFC.'
        }
      ],
      cliTitles: [
        'Sprawdzenie logów rozliczeniowych SSH i różnic względem checkpointu NDFC na FAB-ALPHA-L2 (Simulated evidence)',
        'Przejęcie słusznej poprawki awaryjnej w NDFC bez zrywania ruchu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show accounting log` wskazuje awaryjny `Ethernet1/14 shutdown` z `02:14`, a ustawienie `Admin State = Disabled` w polityce portu NDFC przywraca `FAB-ALPHA-L2` z `Out-of-Sync` do `In-Sync` bez wypychania CLI.',
      comparisonTable: {
        title: 'Scenariusze dryfu i właściwe działania uzgadniające',
        headers: ['Przyczyna dryfu', 'Sygnatura Diff w NDFC', 'Bezpieczna naprawa', 'Ryzyko ślepego Deploy'],
        rows: [
          ['Awaryjny `shutdown` portu przez SSH', 'NDFC chce `no shutdown`', 'Ustawić port `disabled` w NDFC -> `Recalculate`', 'Ponownie włączy wadliwy NIC / pętlę'],
          ['Pozostawiony roboczy `debug` lub ACL', 'Dodatkowe linie ACL na przełączniku', 'Zweryfikować nieużywanie -> `Deploy`', 'Niskie ryzyko po weryfikacji'],
          ['Ręczna zmiana BGP `route-map` przesuwająca ruch', 'NDFC chce `no route-map` / starą mapę', 'Przenieść do NDFC Policy/Freeform', 'Gwałtownie zrzuci ruch na zdegradowane łącze'],
          ['Pozorna niezgodność składni szablonu', 'Te same linie wracają jako `Pending`', 'Dopasować szablon/Freeform do kanonu NX-OS', 'Ciągłe fałszywe alarmy `Out-of-Sync`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'FAB-BETA-BGW1 stale pozostaje w stanie Out-of-Sync tuż po każdym udanym Deploy Config',
          causes: [
            '`switch_freeform` lub własny szablon zawiera skrót, spacje końcowe lub formę, którą NX-OS automatycznie przepisuje w running-config.',
            'Zewnętrzny skrypt (cron/Ansible poza NDFC) regularnie nadpisuje baner lub SNMP po każdym wdrożeniu NDFC.'
          ],
          resolution: [
            'Porównaj dokładne znaki `Generated` i `Running` w `Side-by-Side Diff` oraz popraw Freeform/szablon na kanoniczną składnię NX-OS.',
            'Sprawdź `show accounting log` na `FAB-BETA-BGW1`, aby wykryć konkurencyjne skrypty automatyzacji.'
          ]
        },
        {
          symptom: 'Wdrożenie nowego VLAN na FAB-ALPHA-L1 kończy się błędem z powodu niezwiązanego dryfu Out-of-Sync na Ethernet1/20',
          causes: [
            'Wdrożenie dla całego przełącznika próbuje narzucić wszystkie oczekujące różnice na `FAB-ALPHA-L1` i natrafia na błąd składni na zdryfowanym porcie.'
          ],
          resolution: [
            'Przejrzyj `Pending Config` dla `FAB-ALPHA-L1`, najpierw rozwiąż dryf `Ethernet1/20` (przejmij lub wyczyść), uruchom `Recalculate`, a potem wdróż VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie zagrożenie niesie rozwiązywanie każdego alarmu "Out-of-Sync" natychmiastowym kliknięciem "Deploy"?',
          a: 'B1-B2: Ślepy Deploy nadpisuje ręczne zmiany na przełączniku, które mogą być słusznymi poprawkami awaryjnymi z czasu incydentu. Szczegóły Senior: Inżynierowie dyżurni często gaszą pożary przez SSH (wyłączają port z burzą, korygują BGP local-pref, dodają ochronny ACL). Wypchnięcie intencji bez przeczytania `Side-by-Side Diff` usuwa te zabezpieczenia i odtwarza pierwotną awarię. Pytanie uzupełniające: Co należy sprawdzić przed każdym uzgodnieniem? `Side-by-Side Diff` oraz `show accounting log` na przełączniku.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak przywrócić przełącznik do stanu "In-Sync", gdy zmiana OOB była celowa i musi pozostać aktywna?',
          a: 'B1-B2: Zaktualizuj odpowiednie ustawienie, politykę lub blok Freeform w NDFC pod działający CLI i uruchom Recalculate. Szczegóły Senior: Zamiast nadpisywać przełącznik, zmodyfikuj obiekt top-down w kontrolerze (stan portu, timer VRF lub `switch_freeform`/`interface_freeform`), a następnie uruchom `Recalculate Config`. Ponieważ `Generated` zrówna się z `Running`, delta spada do zera i status przechodzi na `In-Sync` bez żadnej ingerencji w ruch. Pytanie uzupełniające: Co gdy poprawka dotyczy wielu przełączników? Użyć wspólnego Policy Object.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego przełącznik może pozostać w stanie "Out-of-Sync" tuż po udanym wdrożeniu i jak wyeliminować tę pętlę fałszywych alarmów?',
          a: 'B1-B2: Gdy szablon lub Freeform emituje niekanoniczny CLI, który NX-OS przepisuje w running-config, NDFC widzi trwałą różnicę tekstową. Szczegóły Senior: NX-OS normalizuje część poleceń (rozwija skróty, zmienia kolejność podkomend lub ukrywa wartości domyślne). Zestaw `Generated` i `Running` w `Side-by-Side Diff`, zapisz w szablonie/Freeform dokładny format kanoniczny NX-OS i upewnij się, że `Recalculate` daje pusty diff. Pytanie uzupełniające: Czy zewnętrzny skrypt Ansible wywoła ten sam objaw? Tak — sprawdź `show accounting log`.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas ważnej zmiany w MSD-EUROFORGE musisz wdrożyć nowy VRF w FAB-ALPHA, lecz FAB-ALPHA-BGW1 ma niezwiązany dryf BGP z wcześniejszych prac. Jak postąpić bezpiecznie?',
          a: 'B1-B2: Nie wdrażaj na zdryfowanym BGW na ślepo; najpierw sprawdź diff BGW, uzgodnij dryf z jego autorem i potwierdź czysty podgląd przed puszczeniem nowego VRF. Szczegóły Senior: Ponieważ `Deploy Config` aplikuje wszystkie zaległe różnice przełącznika naraz, natychmiastowy push nadpisze zdryfowaną politykę BGP na Border Gateway. Uruchom `Recalculate` i `config-preview`, ustal autora zmian BGP przez `show accounting log`, przejmij je do NDFC lub zaplanuj usunięcie, potwierdź że `Pending Config` zawiera wyłącznie nowy VRF i dopiero wdróż etapami. Pytanie uzupełniające: Co zabezpiecza `FAB-ALPHA-BGW1`? Wcześniejszy `checkpoint` i konsola OOB.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Uzgadnianie dryfu Out-of-Sync bez ponownego otwarcia incydentu',
        objectives: [
          'Wykorzystać logi rozliczeniowe i Side-by-Side Diff do klasyfikacji dryfu',
          'Zademonstrować bezinwazyjne przejęcie zmiany do intencji NDFC'
        ],
        steps: [
          'Zasymuluj awaryjny `shutdown` przez SSH na `FAB-ALPHA-L2` `Ethernet1/14` i uruchom `Resync` w NDFC, obserwując `Out-of-Sync`.',
          'Przejrzyj diff `Pending Config` (gdzie NDFC szykuje `no shutdown`) i oceń skutki ślepego wdrożenia.',
          'Zmień politykę interfejsu w NDFC na `disabled` (`shutdown`), uruchom `Recalculate` i potwierdź `In-Sync` przy zerowym zapisie CLI.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. ms5d2c-ndfc-image-mgmt-backups
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-image-mgmt-backups',
    {
      title: 'Керування образами (IM), послідовність оновлення через контролер та уніфікований бекап/відновлення кластера ND',
      designBrief:
        'Оркеструйте детерміновані оновлення NX-OS через NDFC Image Management (EPLD, ISSU проти переривчастого, черговість Spine -> шахова vPC-хвиля -> BGW) та захищайте ND-CLUSTER-01 через Unified Backup & Restore.',
      overview:
        'Nexus Dashboard / NDFC централізує два окремі життєві цикли, які не можна змішувати: (1) **Життєвий цикл ПЗ комутаторів** через **Image Management (IM)** — завантаження `.bin` / EPLD на `bootflash:`, перевірку сумісності ISSU та послідовне оновлення Spine, пар vPC Leaf і Border Gateway; та (2) **Життєвий цикл контролера** через **Unified Backup & Restore** — збереження всього стану платформи `ND-CLUSTER-01` і бази Fabric Controller у зашифрований зовнішній архів перед оновленням ND або аварійним відновленням.',
      keyConcepts: [
        {
          term: 'Політики образів: Stage проти Validate та Install',
          detail: 'NDFC **Image Management** розділяє завантаження образу, **Stage** (копіювання `.bin` / EPLD на `bootflash:` і перевірка MD5/SHA256 та вільного місця), **Validate** (`show install all impact`) та **Install**, виключаючи нічні збої через переповнений `bootflash:`.'
        },
        {
          term: 'Послідовність оновлення фабрики (Spines -> vPC Leaves по черзі -> BGWs)',
          detail: 'У надлишковій фабриці (`FAB-ALPHA`) оновлюйте **по одному Spine** (зберігаючи ECMP), далі **vPC Leaf Peer A** (дочекайтеся відновлення peer-link і BGP) перед **vPC Leaf Peer B**, і чергуйте **BGW1 перед BGW2**, щоб Multi-Site DCI не втрачав обидва шлюзи.'
        },
        {
          term: 'ISSU (без розриву) проти переривчастого оновлення та EPLD',
          detail: 'NX-OS підтримує безперервне **ISSU** лише на суворо перевірених шляхах переходу й платформах Nexus 9000; великі стрибки версій або оновлення **EPLD (FPGA/CPLD)** є переривчастими й потребують відведення трафіку через GIR або vPC-партнера.'
        },
        {
          term: 'Уніфікований бекап і відновлення ND (пізній ND 3.x / ND 4.1+)',
          detail: 'Пізній ND 3.x та уніфікований ND 4.1+ використовують єдиний **Unified Backup** (сертифікати, RBAC, кластер, бази фабрик/VRF/шаблонів, історія конфігів), зашифрований парольною фразою та збережений на зовнішньому SCP/SFTP/HTTPS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Хвильова послідовність оновлення EuroForge',
          detail:
            'Хвилі поетапного оновлення `FAB-ALPHA`:\n```\nWave 0: Pre-check (Unified ND Backup + NX-OS checkpoints + bootflash free space)\nWave 1: Stage NX-OS image to all switches + run Validate (show install all impact)\nWave 2: Spine-1 -> verify OSPF/BGP EVPN UP -> Spine-2\nWave 3: All vPC Primary Leaves (Peer-A) + BGW-1 -> verify vPC & Multi-Site UP\nWave 4: All vPC Secondary Leaves (Peer-B) + BGW-2 -> verify In-Sync & Operational\n```'
        },
        {
          title: 'Межі та передумови відновлення Unified Backup',
          detail:
            'Unified Backup від `ND-CLUSTER-01` має відновлюватися на кластер **тієї самої точної версії ПЗ ND** (із відповідною мережевою топологією IP/VIP). Парольну фразу шифрування необхідно зберігати в корпоративному сейфі окремо від архіву.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не включайте обидва комутатори однієї пари vPC (`FAB-ALPHA-L1` і `FAB-ALPHA-L2`) або обидва Border Gateway (`BGW-1` і `BGW-2`) в одну хвилю оновлення та не припускайте підтримку ISSU без перевірки виводу `Validate` (`install all impact`). Непідтримуваний шлях ISSU непомітно переходить у холодний перезапуск.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Залишайте попередній перевірений `.bin` образ на `bootflash:` (перевірте місце під два образи) разом із `checkpoint` і `copy run start`. Якщо вузол завалив перевірку після Хвилі 2/3, зупиніть наступні хвилі, завантажте старий образ (`boot nxos bootflash:<old.bin>`) і відновіть `ND-CLUSTER-01` з передоновлювального Unified Backup за пошкодження контролера.'
        }
      ],
      cliTitles: [
        'Перевірка Staging образу, bootflash та оцінка ISSU на FAB-ALPHA-L1 (Simulated evidence)',
        'Перевірка конфігурації та статусу Unified Backup на ND-CLUSTER-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show install all impact` підтверджує статус ISSU і вільне місце `bootflash:` перед Хвилею 2, а перевірка бекапів `ND-CLUSTER-01` фіксує свіжий зовнішній архів `Unified(Platform+Services)` до початку робіт.',
      comparisonTable: {
        title: 'Порівняння операцій життєвого циклу комутаторів і контролера',
        headers: ['Операція життєвого циклу', 'Механізм', 'Вплив на трафік', 'Обовʼязкова передумова'],
        rows: [
          ['NDFC Image `Stage`', 'SCP/HTTP копіювання на `bootflash:`', 'Нульовий (фоновий трансфер)', 'Місце на `bootflash:` + контрольна сума'],
          ['NDFC `Validate`', '`show install all impact`', 'Нульовий (суха перевірка)', 'Перевірити прапор ISSU проти Disruptive'],
          ['Оновлення NX-OS `ISSU`', 'Стан-зберігаючий перезапуск control plane', 'Мінімальний/безрозривний (підтримувані шляхи)', 'Сувора матриця ISSU Cisco + рознесення vPC'],
          ['Переривчастий NX-OS / `EPLD`', 'Холодне перезавантаження шасі/модуля', 'Повний простій вузла під час буту', 'Відвести через GIR / чергувати Peer-A і Peer-B'],
          ['ND Unified Backup', 'Знімок платформи + сервісів', 'Нульовий (лише control plane)', 'Зовнішній SCP + фраза шифрування в сейфі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Staging в NDFC Image Management падає на 6 Leaf-комутаторах у FAB-BETA через таймаут SCP або брак місця',
          causes: [
            'Старі образи NX-OS, core-дампи або захоплення пакетів забили `bootflash:` нижче необхідних ~2.5-3.5 ГБ.',
            'Протокол передачі (SCP/HTTP з Persistent IP ND) заблокований файрволом `mgmt0` або ACL у `vrf management`.'
          ],
          resolution: [
            'Видаліть зайві старі `.bin` (лишивши поточний активний і цільовий) та давні tech-support із `bootflash:`.',
            'Перевірте SCP/HTTPS-доступність із `vrf management` `FAB-BETA` до Persistent IP `ND-CLUSTER-01` (`10.250.30.10`).'
          ]
        },
        {
          symptom: 'Відновлення Unified Backup на резервний ND-CLUSTER-01 зривається під час валідації',
          causes: [
            'Цільовий новий кластер має іншу версію ПЗ ND, ніж та, що створила архів.',
            'Невірно введена парольна фраза шифрування або мережева топологія Management/Data не збігається з оригіналом.'
          ],
          resolution: [
            'Розгорніть заміну кластера на **точній тій самій версії ND**, яка зафіксована в метаданих бекапу, до імпорту.',
            'Візьміть перевірену фразу із сейфа й узгодьте IP/VIP параметри з вимогами відновлення.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо NDFC Image Management розділяє "Stage", "Validate" та "Install" на окремі фази?',
          a: 'B1-B2: Розділення Stage і Validate дає змогу завантажити образи та виявити брак місця чи обмеження ISSU вдень без жодного ризику для трафіку. Деталі Senior: Пересилання 2+ ГБ образів по повільних WAN `mgmt0` під час нічного вікна зʼїдає години й загрожує зривом контрольної суми. Попередній Stage + `show install all impact` гарантує готовність файлів і точну оцінку впливу ще до початку змін. Уточнення: Що станеться, якщо під час Stage закінчиться місце на `bootflash:`? Трансфер безпечно перерветься без перезавантаження вузла.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якою має бути правильна послідовність оновлення Spine, пар vPC Leaf і Border Gateway у FAB-ALPHA?',
          a: 'B1-B2: Оновлюйте по одному Spine, потім чергуйте vPC Peer-A перед Peer-B, і розносьте BGW-1 перед BGW-2. Деталі Senior: Ніколи не перезавантажуйте обидва Spine чи обидва vPC-партнери одночасно. Після кожного вузла дочекайтеся повної стабілізації OSPF/BGP EVPN і vPC peer-link (`delay restore`), а між `BGW-1` і `BGW-2` перевірте відновлення `dci-links` і таймера `delay-restore`. Уточнення: Навіщо потрібен `delay-restore time 300` на BGW? Щоб форвардинг після ребута зачекав повної збіжності BGP EVPN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як змінилася архітектура резервного копіювання ND між ранніми ND 2.x/3.0 та пізніми ND 3.x / уніфікованим ND 4.1+?',
          a: 'B1-B2: Раніше потрібно було робити окремі бекапи платформи ND і застосунку NDFC, а в пізньому ND 3.x та ND 4.1+ діє один Unified Backup для всього. Деталі Senior: Окремі архіви створювали ризик розбіжності версій під час аварійного відновлення. Unified Backup обʼєднує сертифікати, RBAC, конфігурацію платформи та базу інтегрованого контролера фабрик в один зашифрований архів. Уточнення: Де категорично не можна зберігати цей бекап єдиним примірником? На локальному диску самого кластера ND — завжди копіюйте на зовнішній SCP/SFTP.',
          difficulty: 'Senior'
        },
        {
          q: 'Ви намагаєтеся відновити Unified Backup від ND-CLUSTER-01 (версія ND 3.2) одразу на щойно розгорнутий кластер ND 4.1.1 після аварії ДЦ. Чому це не спрацює і яка правильна процедура DR?',
          a: 'B1-B2: Unified Backup ND вимагає відновлення на кластер із точно тією самою версією ND, що створила архів. Деталі Senior: Схеми БД, структура etcd і метадані сервісів змінюються між ND 3.x та 4.1+. Прямий імпорт бекапу 3.2 у 4.1.1 завалить валідацію версій. Правильний DR-порядок: розгорніть новий кластер **точно на версії ND 3.2**, відновіть Unified Backup, переконайтеся в підключенні фабрик, і лише *потім* виконайте штатне оновлення з 3.2 до 4.1.1. Уточнення: Який секрет має бути заархівований поруч із кожним бекапом? Парольна фраза шифрування бекапу.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План хвильового оновлення та перевірка Unified Backup',
        objectives: [
          'Скласти таблицю хвиль оновлення FAB-ALPHA без одночасної втрати резерву',
          'Перевірити критерії ISSU та передумови відновлення Unified Backup'
        ],
        steps: [
          'Сплануйте 4-хвильовий графік оновлення `FAB-ALPHA` (2 Spine, 4 Leaf у 2 vPC-парах, 2 BGW), гарантуючи відсутність паралельного ребута партнерів.',
          'Розберіть імітований вивід `show install all impact` та поясніть, що змінюється при включенні оновлення EPLD.',
          'Зафіксуйте обовʼязкові вимоги до відновлення Unified Backup для `ND-CLUSTER-01` (точна версія ND, зовнішній SCP, окреме зберігання фрази).'
        ]
      }
    },
    {
      title: 'Zarządzanie obrazami (IM), sekwencjonowanie aktualizacji przez kontroler i zunifikowany backup/odtwarzanie klastra ND',
      designBrief:
        'Orkiestruj deterministyczne aktualizacje przełączników NX-OS przez NDFC Image Management (EPLD, ISSU vs przerywane, kolejność Spine -> naprzemienne fale vPC -> BGW) oraz chroń ND-CLUSTER-01 przez Unified Backup & Restore.',
      overview:
        'Nexus Dashboard / NDFC centralizuje dwie odrębne płaszczyzny cyklu życia, których nie wolno mylić: (1) **Cykl życia oprogramowania przełączników** przez **Image Management (IM)** — transfer `.bin` / EPLD na `bootflash:`, kontrolę zgodności ISSU i etapowe aktualizacje Spine, par vPC Leaf oraz Border Gateway; oraz (2) **Cykl życia kontrolera** przez **Unified Backup & Restore** — zabezpieczenie całej platformy `ND-CLUSTER-01` i bazy Fabric Controller w zaszyfrowanym archiwum poza klastrem przed każdą aktualizacją ND lub odtwarzaniem po awarii.',
      keyConcepts: [
        {
          term: 'Polityki obrazów: Stage vs Validate i Install',
          detail: 'NDFC **Image Management** rozdziela przesłanie obrazu, **Stage** (kopiowanie `.bin` / EPLD na `bootflash:`, kontrola sumy MD5/SHA256 i wolnego miejsca), **Validate** (`show install all impact`) i **Install**, eliminując nocne błędy z powodu pełnego `bootflash:`.'
        },
        {
          term: 'Sekwencjonowanie aktualizacji fabryki (Spine -> vPC Leaf naprzemiennie -> BGW)',
          detail: 'W redundantnej fabryce (`FAB-ALPHA`) aktualizuj **po jednym Spine** (zachowując ECMP), następnie **vPC Leaf Peer A** (poczekaj na odtworzenie peer-linku i BGP) przed **vPC Leaf Peer B**, oraz rozdzielaj **BGW1 przed BGW2**, aby Multi-Site DCI nie straciło obu bram.'
        },
        {
          term: 'ISSU (bezprzerwowe) vs aktualizacje przerywane i EPLD',
          detail: 'NX-OS wspiera bezprzerwowe **ISSU** wyłącznie na ściśle walidowanych ścieżkach przejścia i platformach Nexus 9000; większe skoki wersji lub aktualizacje **EPLD (FPGA/CPLD)** są przerywane i wymagają drenażu ruchu przez GIR lub przełączenie pary vPC.'
        },
        {
          term: 'Zunifikowany backup i odtwarzanie ND (późne ND 3.x / ND 4.1+)',
          detail: 'Późne wydania ND 3.x i zunifikowany ND 4.1+ wymuszają jeden **Unified Backup** (certyfikaty, RBAC, klaster, baza fabryk/VRF/szablonów, historia konfiguracji) zaszyfrowany hasłem i eksportowany na zewnętrzny serwer SCP/SFTP/HTTPS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencja fal aktualizacji EuroForge',
          detail:
            'Kolejność fal aktualizacji `FAB-ALPHA`:\n```\nWave 0: Pre-check (Unified ND Backup + NX-OS checkpoints + bootflash free space)\nWave 1: Stage NX-OS image to all switches + run Validate (show install all impact)\nWave 2: Spine-1 -> verify OSPF/BGP EVPN UP -> Spine-2\nWave 3: All vPC Primary Leaves (Peer-A) + BGW-1 -> verify vPC & Multi-Site UP\nWave 4: All vPC Secondary Leaves (Peer-B) + BGW-2 -> verify In-Sync & Operational\n```'
        },
        {
          title: 'Granice i wymagania przywracania Unified Backup',
          detail:
            'Unified Backup z `ND-CLUSTER-01` musi być przywracany na klaster działający w **dokładnie tej samej wersji oprogramowania ND** (z pasującą topologią adresów IP/VIP). Hasło szyfrujące należy przechowywać w korporacyjnym sejfie oddzielnie od pliku archiwum.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie łącz obu węzłów tej samej pary vPC (`FAB-ALPHA-L1` i `FAB-ALPHA-L2`) ani obu bram Border Gateway (`BGW-1` i `BGW-2`) w jednej fali aktualizacji i nie zakładaj bezprzerwowego ISSU bez sprawdzenia wyniku `Validate` (`install all impact`). Nieobsługiwana ścieżka ISSU cicho spada do pełnego restartu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zachowaj poprzedni sprawdzony obraz `.bin` na `bootflash:` (zweryfikuj miejsce na dwa obrazy) obok `checkpoint` i `copy run start`. Gdy przełącznik nie przejdzie testów po Fali 2/3, natychmiast wstrzymaj kolejne fale, uruchom poprzedni obraz (`boot nxos bootflash:<old.bin>`) i przywróć `ND-CLUSTER-01` z Unified Backup w razie uszkodzenia kontrolera.'
        }
      ],
      cliTitles: [
        'Sprawdzenie Staging obrazu, miejsca bootflash oraz wpływu ISSU na FAB-ALPHA-L1 (Simulated evidence)',
        'Inspekcja konfiguracji i statusu Unified Backup na ND-CLUSTER-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show install all impact` weryfikuje status ISSU oraz wolne miejsce `bootflash:` przed Falą 2, a sprawdzenie kopii `ND-CLUSTER-01` potwierdza świeże archiwum `Unified(Platform+Services)` poza klastrem przed oknem prac.',
      comparisonTable: {
        title: 'Porównanie operacji cyklu życia przełączników i kontrolera',
        headers: ['Operacja cyklu życia', 'Mechanizm', 'Wpływ na ruch', 'Obowiązkowa kontrola wstępna'],
        rows: [
          ['NDFC Image `Stage`', 'Transfer SCP/HTTP na `bootflash:`', 'Zerowy (kopia w tle)', 'Miejsce na `bootflash:` + suma MD5'],
          ['NDFC `Validate`', '`show install all impact`', 'Zerowy (próba na sucho)', 'Sprawdzić flagę ISSU vs Disruptive'],
          ['Aktualizacja NX-OS `ISSU`', 'Przeładowanie control plane ze stanem', 'Minimalny/bezprzerwowy (obsługiwane ścieżki)', 'Ścisła macierz ISSU Cisco + podział vPC'],
          ['Przerywany NX-OS / `EPLD`', 'Zimny restart obudowy/modułu', 'Pełny przestój węzła podczas startu', 'Drenaż przez GIR / naprzemiennie Peer-A i Peer-B'],
          ['ND Unified Backup', 'Migawka platformy + usług', 'Zerowy (tylko control plane)', 'Zewnętrzny SCP + hasło w sejfie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Staging NDFC Image Management kończy się błędem na 6 przełącznikach Leaf w FAB-BETA z powodu timeoutu SCP lub braku miejsca',
          causes: [
            'Stare obrazy NX-OS, zrzuty core lub pliki pcap zapełniły `bootflash:` poniżej wymaganych ~2.5-3.5 GB.',
            'Protokół transferu (SCP/HTTP z Persistent IP ND) jest blokowany przez zaporę `mgmt0` lub ACL w `vrf management`.'
          ],
          resolution: [
            'Usuń zbędne stare `.bin` (zostawiając obecny i docelowy) oraz stare archiwa tech-support z `bootflash:`.',
            'Zweryfikuj łączność SCP/HTTPS z `vrf management` `FAB-BETA` do Persistent IP `ND-CLUSTER-01` (`10.250.30.10`).'
          ]
        },
        {
          symptom: 'Przywracanie Unified Backup na zapasowy klaster ND-CLUSTER-01 kończy się błędem podczas walidacji',
          causes: [
            'Docelowy klaster zastępczy działa na innej wersji oprogramowania ND niż ta, która utworzyła kopię.',
            'Błędnie wpisano hasło szyfrujące lub topologia sieci Management/Data nie odpowiada pierwotnemu klastrowi.'
          ],
          resolution: [
            'Postaw nowy klaster w **dokładnie tej samej wersji ND**, którą zapisano w metadanych kopii przed importem.',
            'Pobierz zweryfikowane hasło z sejfu i uzgodnij parametry IP/VIP z wymaganiami odtwarzania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NDFC Image Management rozdziela "Stage", "Validate" i "Install" na osobne etapy?',
          a: 'B1-B2: Rozdzielenie Stage i Validate pozwala przesłać obrazy i wykryć brak miejsca lub ograniczenia ISSU w dzień bez ingerencji w ruch. Szczegóły Senior: Przesyłanie obrazów 2+ GB po wolnych łączach `mgmt0` w trakcie nocnego okna marnuje godziny i grozi błędem sumy kontrolnej. Wcześniejszy Stage + `show install all impact` gwarantuje obecność plików na `bootflash:` i potwierdza tryb ISSU przed oknem zmian. Pytanie uzupełniające: Co się dzieje przy braku miejsca na `bootflash:` podczas Stage? Transfer przerywa się czysto bez restartu urządzenia.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest prawidłowa kolejność aktualizacji Spine, par vPC Leaf oraz Border Gateway w FAB-ALPHA?',
          a: 'B1-B2: Aktualizuj po jednym Spine, następnie naprzemiennie vPC Peer-A przed Peer-B oraz BGW-1 przed BGW-2. Szczegóły Senior: Nigdy nie restartuj jednocześnie obu Spine ani obu partnerów vPC. Po każdym węźle odczekaj na pełne odtworzenie OSPF/BGP EVPN i vPC peer-linku (`delay restore`), a między `BGW-1` i `BGW-2` potwierdź powrót `dci-links` i timera `delay-restore`. Pytanie uzupełniające: Po co stosuje się `delay-restore time 300` na BGW? Aby po restarcie ruch poczekał na pełną konwergencję BGP EVPN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak zmieniła się architektura kopii zapasowych ND między wczesnym ND 2.x/3.0 a późnym ND 3.x / zunifikowanym ND 4.1+?',
          a: 'B1-B2: Wcześniejsze wersje wymagały osobnych kopii platformy ND i aplikacji NDFC, podczas gdy późny ND 3.x i ND 4.1+ używają jednego Unified Backup obejmującego całość. Szczegóły Senior: Koordynacja osobnych kopii stwarzała ryzyko niezgodności wersji podczas odtwarzania awaryjnego. Unified Backup zbiera certyfikaty, RBAC, konfigurację platformy oraz bazę wbudowanego kontrolera fabryk w jedno zaszyfrowane archiwum. Pytanie uzupełniające: Gdzie nigdy nie wolno trzymać kopii jako jedynej lokalizacji? Na lokalnym dysku samego klastra ND — zawsze eksportuj na zewnętrzny SCP/SFTP.',
          difficulty: 'Senior'
        },
        {
          q: 'Próbujesz przywrócić Unified Backup z ND-CLUSTER-01 (ND 3.2) bezpośrednio na świeżo postawiony klaster ND 4.1.1 po awarii centrum danych. Dlaczego to nie zadziała i jaka jest poprawna procedura DR?',
          a: 'B1-B2: Unified Backup ND wymaga odtworzenia na klaster w dokładnie tej samej wersji ND, która utworzyła kopię. Szczegóły Senior: Schematy bazy, układ etcd i metadane usług zmieniają się między ND 3.x a 4.1+. Bezpośredni import kopii 3.2 do 4.1.1 zostanie odrzucony przy walidacji wersji. Poprawny proces DR polega na wdrożeniu nowego klastra **dokładnie w wersji ND 3.2**, przywróceniu Unified Backup, sprawdzeniu łączności z fabrykami i dopiero *potem* wykonaniu standardowej aktualizacji z 3.2 do 4.1.1. Pytanie uzupełniające: Jaki sekret musi być zarchiwizowany obok każdej kopii? Hasło szyfrowania backupu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan fal aktualizacji i weryfikacja Unified Backup',
        objectives: [
          'Zaprojektować harmonogram aktualizacji FAB-ALPHA bez równoczesnej utraty redundancji',
          'Zweryfikować wymagania ISSU oraz odtwarzania Unified Backup'
        ],
        steps: [
          'Ułóż 4-falowy plan aktualizacji `FAB-ALPHA` (2 Spine, 4 Leaf w 2 parach vPC, 2 BGW), wykluczając jednoczesny restart par.',
          'Przeanalizuj symulowany wynik `show install all impact` i wskaż, co zmienia włączenie aktualizacji EPLD.',
          'Spisz wymagania wstępne odtworzenia Unified Backup dla `ND-CLUSTER-01` (zgodna wersja ND, zewnętrzny SCP, osobne przechowywanie hasła).'
        ]
      }
    }
  );

  // =========================================================================
  // 11. ms5d2c-ndfc-api-workflow-automation
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-api-workflow-automation',
    {
      title: 'Робочий процес REST API NDFC/ND: токен-автентифікація, асинхронні задачі, часткові відмови, ідемпотентність і GitOps/Ansible',
      designBrief:
        'Побудуйте надійні конвеєри GitOps і Ansible (`cisco.dcnm`) поверх REST API Nexus Dashboard / NDFC — із правильною обробкою Bearer-токенів/API-ключів, опитуванням асинхронних задач, часткових відмов комутаторів та ідемпотентністю.',
      overview:
        'Автоматизація Nexus Dashboard / NDFC через Python, Terraform чи колекцію Ansible **`cisco.dcnm`** вимагає розуміння, що API контролера є **збереженими за станом (stateful), багатоетапними й частково асинхронними**. Розгортання VRF або Network включає: (1) автентифікацію на ND (`Bearer` токен / API-ключ), (2) ідемпотентний запис намірів (`GET` перед `POST`/`PUT`), (3) сухий прогін `Recalculate` / `config-preview` у CI, (4) запуск `deploy` із опитуванням асинхронного статусу, та (5) обробку **часткових відмов**, коли 19 Leaf успішні, а 1 зазнав збою.',
      keyConcepts: [
        {
          term: 'Автентифікація ND та життєвий цикл токена (`login` / API Keys)',
          detail: 'Клієнти автентифікуються на точці ND (`https://<nd-cluster>/login` або через RBAC API-ключі в новіших релізах) для отримання `jwttoken` / `Bearer` токена і звертаються до `/appcenter/cisco/ndfc/api/v1/...` (точні заголовки залежать від версії ND 3.x vs 4.1+).'
        },
        {
          term: 'Перевірені родини шляхів проти версіозалежних обгорток',
          detail: 'Базові маршрути NDFC LAN-фабрики слідують `/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/...` і `/top-down/fabrics/...`. Завжди звіряйте точні схеми JSON на живому OpenAPI/Swagger кластера або порталі DevNet.'
        },
        {
          term: 'Ідемпотентність та патерн Read-Before-Write',
          detail: 'Повторний `POST .../networks` без перевірки існування дає `409`/`400`. Ідемпотентні пайплайни (`cisco.dcnm` або Python) спершу роблять `GET`, порівнюють атрибути (VLAN, VNI, шлюз), оновлюють лише за наявності дельти й пропускають `deploy` за порожнього `Pending`.'
        },
        {
          term: 'Асинхронний деплой і відновлення після часткових збоїв',
          detail: 'Запит `deploy` на 24 комутатори може повернути `HTTP 200/202` про старт задачі, тоді як 1 комутатор впаде через блокування NXAPI або синтаксис. Пайплайн мусить перевіряти статус кожного пристрою (`In-Sync` проти `Failed`/`Out-of-Sync`).'
        }
      ],
      architectureDetails: [
        {
          title: 'GitOps CI/CD конвеєр для ND-CLUSTER-01',
          detail:
            'Ідемпотентний цикл Pull-Request і розгортання:\n```\n[Git PR: networks.yml] -> [CI Stage 1: GET existing VRF/Net & diff]\n                       -> [CI Stage 2: POST/PUT intent -> config-preview (Dry Run)]\n                       -> [CAB / PR Approval: Inspect exact CLI diff per switch]\n                       -> [CD Stage 3: POST deploy -> Poll per-switch CC status]\n                       -> [Gate: Fail pipeline if ANY switch != In-Sync]\n```'
        },
        {
          title: 'Безпечне використання колекції Ansible `cisco.dcnm`',
          detail:
            'Офіційна колекція **`cisco.dcnm`** (`dcnm_vrf`, `dcnm_network`, `dcnm_interface`, `dcnm_policy`) реалізує стани `merged`, `replaced`, `overridden`, `deleted` і `query`. У brownfield-фабриках заборонено використовувати `state: overridden`, доки 100% старих обʼєктів не описані в Git.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не зберігайте захардкоджені паролі в скриптах CI, не запускайте `state: overridden` без сухого прогону (`check_mode`) на `FAB-ALPHA`, і не довіряйте коду `HTTP 200` без попристроєвої перевірки комплаєнсу. Неконтрольований `overridden` здатний видалити сотні активних привʼязок за секунди.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Тримайте YAML-описи VRF/Network у Git із тегованими релізами, знімайте передоновлювальний бекап у NDFC і відокремлюйте запис наміру від деплою (`deploy: false` на Етапі 1 із переглядом `config-preview`). При частковому збої зупиніть подальші фабрики, відкотіть Git-коміт і виконайте повторну ідемпотентну синхронізацію.'
        }
      ],
      cliTitles: [
        'Ілюстративний ідемпотентний сценарій Python/cURL: Auth, GET-перевірка, Preview і Deploy-ворота (Simulated evidence)',
        'Безпечне завдання Ansible cisco.dcnm із режимом merged і воротами check-mode (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): REST-сценарій автентифікується секретами зі сховища, робить ідемпотентний `GET` і сухий `config-preview` до пушу, а завдання Ansible `cisco.dcnm` безпечно застосовує `state: merged` і `deploy: false`.',
      comparisonTable: {
        title: 'Семантика станів Ansible cisco.dcnm і REST API',
        headers: ['Режим / патерн', 'Поведінка щодо наявних обʼєктів', 'Рівень ризику', 'Рекомендоване застосування'],
        rows: [
          ['`state: query` / `GET`', 'Лише читання', 'Відсутній', 'CI-перевірка дрейфу та аудит'],
          ['`state: merged` + `deploy: false`', 'Додає/оновлює перелічене; ставить намір у чергу', 'Низький', 'Перевірка PR + ревʼю `config-preview`'],
          ['`state: merged` + `deploy: true`', 'Додає/оновлює + розгортає перелічене', 'Середній', 'Затверджений CD-деплой після preview'],
          ['`state: replaced`', 'Повністю замінює атрибути перелічених обʼєктів', 'Середньо-високий', 'Суворий контроль схеми VRF/Network'],
          ['`state: overridden`', 'Видаляє ВСІ неперелічені обʼєкти в області!', 'Критичний', 'Заборонено в brownfield; лише чистий Git greenfield']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CI/CD плейбук Ansible падає посеред виконання з помилкою HTTP 401 Unauthorized через 25 хвилин роботи',
          causes: [
            'Час життя `jwttoken` сесії ND вичерпався під час тривалого циклу по кількох фабриках без оновлення токена.',
            'Балансування або перемикання VIP зачепило cookie-автентифікацію замість stateless Bearer/API-ключа.'
          ],
          resolution: [
            'Використовуйте RBAC **API Keys** ND (де підтримується в ND 3.x/4.1+) або оновлюйте `Bearer` токен перед кожною фазою деплою.',
            'Узгодьте таймаути токенів у налаштуваннях ND RBAC із тривалістю пайплайну.'
          ]
        },
        {
          symptom: 'API-виклик deploy повернув HTTP 200 OK, проте 2 із 20 комутаторів FAB-ALPHA не отримали нову конфігурацію Network',
          causes: [
            'NDFC прийняв асинхронну задачу (`200/202`), але 2 Leaf отримали блокування NXAPI чи конфлікт `Out-of-Sync` під час запису.',
            'Скрипт перевірив лише HTTP-код відповіді замість опитування статусу кожного комутатора.'
          ],
          resolution: [
            'Опитуйте статус кожного пристрою через `config-preview` / compliance-ендпоінти, доки всі цільові серійні номери не покажуть `In-Sync`.',
            'Усуньте блокування на 2 комутаторах і запустіть повторний деплой лише для них.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому перевірки лише HTTP 200/202 у відповідь на виклик deploy NDFC недостатньо в промисловій автоматизації?',
          a: 'B1-B2: Код HTTP 200/202 підтверджує лише прийняття задачі контролером, а не успішне застосування CLI на всіх комутаторах. Деталі Senior: Деплой фабрики — це асинхронне розсилання на десятки пристроїв. Один комутатор може відхилити зміни через брак TCAM, блокування NXAPI або недосяжність `mgmt0`, поки інші пройдуть успішно. Конвеєр мусить опитувати статус комплаєнсу кожного пристрою до досягнення `In-Sync`. Уточнення: Який статус лишиться на проблемному вузлі? `Out-of-Sync` або `Pending`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка експлуатаційна різниця між `state: merged` та `state: overridden` у колекції Ansible `cisco.dcnm`?',
          a: 'B1-B2: `merged` додає чи оновлює лише те, що описане у вашому YAML, тоді як `overridden` видаляє з фабрики все, чого немає у вашому YAML. Деталі Senior: Запуск `state: overridden` у фабриці з ручними чи успадкованими brownfield VRF/Network накаже Ansible видалити всі немодельовані обʼєкти, спричинивши масштабну аварію. За замовчуванням використовуйте `merged` із `deploy: false` та перевіркою `config-preview`. Уточнення: Коли допустимий `overridden`? Лише коли 100% наміру фабрики керується виключно через Git.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як забезпечити ідемпотентність власних Python-скриптів під час роботи з REST API NDFC?',
          a: 'B1-B2: Завжди спершу опитуйте поточний стан через GET, порівнюйте з бажаними параметрами й надсилайте PUT/POST/deploy лише за наявності різниці. Деталі Senior: Повторні `POST` падають із дублікатами ресурсів (`409`/`400`), а зайві `deploy` навантажують NXAPI. Реалізуйте цикл read-diff-write за ключами `vrfName`/`networkName`/`serialNumber` і перевіряйте `config-preview` до виклику `config-deploy`. Уточнення: Навіщо звіряти OpenAPI для конкретної версії ND? Заголовки обгорток і автентифікація (JWT проти API-ключів) еволюціонують між ND 3.x та 4.1+.',
          difficulty: 'Senior'
        },
        {
          q: 'Спроєктуйте безпечний механізм відкату в GitOps CI/CD, якщо автоматизований пайплайн NDFC пройшов на 15 комутаторах FAB-ALPHA і впав на 3 комутаторах Border/Leaf.',
          a: 'B1-B2: Зупиніть наступні фабрики, відкотіть зміну наміру в Git і повторно розгорніть попередній стан для відновлення єдності на всіх 18 пристроях. Деталі Senior: Фабрика опинилася в розщепленому стані. Негайно заблокуйте подальші етапи (`FAB-BETA`), зʼясуйте причину на 3 вузлах (тимчасовий таймаут `mgmt0` чи системний дефект TCAM/синтаксису). За системної помилки поверніть Git PR до попереднього коміту, запустіть `state: merged` + `config-preview`, переконайтеся у зворотному diff для 15 комутаторів і виконайте відкатний деплой. Уточнення: Що захищає базу контролера перед великими релізами? Автоматизований Unified Backup до старту пайплайна.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування ідемпотентних воріт GitOps для MSD-EUROFORGE',
        objectives: [
          'Реалізувати ідемпотентність GET-before-PUT і перевірку config-preview',
          'Порівняти ризики merged проти overridden у cisco.dcnm'
        ],
        steps: [
          'Опишіть двоетапний конвеєр, де Етап 1 запускає `dcnm_network` зі `state: merged` + `deploy: false` і додає вивід `config-preview` до Pull Request.',
          'Зімітуйте часткову відмову 1 із 4 Leaf при `HTTP 200` від deploy і пропишіть логіку опитування статусів для її виявлення.',
          'Зафіксуйте, чому `state: overridden` заборонено на brownfield `FAB-BETA` до повного перенесення всіх обʼєктів у Git.'
        ]
      }
    },
    {
      title: 'Przepływ REST API NDFC/ND: uwierzytelnianie tokenem, zadania asynchroniczne, częściowe awarie, idempotentność i GitOps/Ansible',
      designBrief:
        'Zbuduj niezawodne potoki GitOps i Ansible (`cisco.dcnm`) wobec REST API Nexus Dashboard / NDFC — obsługując tokeny Bearer/klucze API, odpytywanie zadań asynchronicznych, częściowe awarie przełączników oraz idempotentny CRUD.',
      overview:
        'Automatyzacja Nexus Dashboard / NDFC poprzez Pythona, Terraform lub kolekcję Ansible **`cisco.dcnm`** wymaga zrozumienia, że interfejsy API kontrolera są **stanowe, wieloetapowe i częściowo asynchroniczne**. Wdrożenie VRF lub sieci obejmuje: (1) uwierzytelnienie w ND (token `Bearer` / klucz API), (2) idempotentną aktualizację intencji (`GET` przed `POST`/`PUT`), (3) próbny `Recalculate` / `config-preview` w CI, (4) zlecenie `deploy` z odpytywaniem statusu, oraz (5) obsługę **częściowych awarii**, gdy 19 przełączników Leaf przejdzie poprawnie, a 1 zawiedzie.',
      keyConcepts: [
        {
          term: 'Uwierzytelnianie ND i cykl życia tokenu (`login` / API Keys)',
          detail: 'Klienci logują się do punktu końcowego ND (`https://<nd-cluster>/login` lub przez klucze API RBAC w nowszych wersjach), aby uzyskać `jwttoken` / token `Bearer` i kierować zapytania pod `/appcenter/cisco/ndfc/api/v1/...` (szczegóły nagłówków zależą od wydania ND 3.x vs 4.1+).'
        },
        {
          term: 'Zweryfikowane rodziny ścieżek vs wrappery zależne od wersji',
          detail: 'Rdzeniowe ścieżki NDFC LAN-fabric mają postać `/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/...` oraz `/top-down/fabrics/...`. Zawsze weryfikuj dokładne schematy JSON w lokalnym Swagger/OpenAPI klastra lub na portalu DevNet.'
        },
        {
          term: 'Idempotentność i wzorzec Read-Before-Write',
          detail: 'Dwukrotne wywołanie `POST .../networks` bez sprawdzenia istnienia zwraca `409`/`400`. Idempotentne potoki (`cisco.dcnm` lub Python) wykonują najpierw `GET`, porównują atrybuty (VLAN, VNI, brama), aktualizują tylko różnice i pomijają `deploy` przy pustym `Pending`.'
        },
        {
          term: 'Asynchroniczny deploy i obsługa częściowych awarii',
          detail: 'Wywołanie `deploy` dla 24 przełączników może zwrócić `HTTP 200/202` przyjęcia zadania, podczas gdy jeden przełącznik zawiedzie w trakcie wypychania z powodu blokady NXAPI lub składni. Potok musi sprawdzać status per przełącznik (`In-Sync` vs `Failed`/`Out-of-Sync`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok GitOps CI/CD dla ND-CLUSTER-01',
          detail:
            'Idempotentny przepływ Pull-Request i wdrożenia:\n```\n[Git PR: networks.yml] -> [CI Stage 1: GET existing VRF/Net & diff]\n                       -> [CI Stage 2: POST/PUT intent -> config-preview (Dry Run)]\n                       -> [CAB / PR Approval: Inspect exact CLI diff per switch]\n                       -> [CD Stage 3: POST deploy -> Poll per-switch CC status]\n                       -> [Gate: Fail pipeline if ANY switch != In-Sync]\n```'
        },
        {
          title: 'Bezpieczne stosowanie kolekcji Ansible `cisco.dcnm`',
          detail:
            'Oficjalna kolekcja **`cisco.dcnm`** (`dcnm_vrf`, `dcnm_network`, `dcnm_interface`, `dcnm_policy`) udostępnia stany `merged`, `replaced`, `overridden`, `deleted` i `query`. W fabrykach brownfield zakazane jest użycie `state: overridden`, dopóki 100% starszych obiektów nie zostanie opisane w Gicie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zapisuj haseł na stałe w skryptach CI, nie uruchamiaj `state: overridden` bez próbnego `check_mode` na `FAB-ALPHA` i nie ufaj samemu kodowi `HTTP 200` bez kontroli statusu każdego przełącznika. Niekontrolowane `overridden` może w kilka sekund usunąć setki aktywnych powiązań.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przechowuj definicje YAML VRF/Network w Gicie z tagowanymi wydaniami, wykonuj kopię zapasową fabryki/Unified Backup przed większymi zmianami i rozdzielaj aktualizację intencji od wdrożenia (`deploy: false` w Etapie 1 + kontrola `config-preview`). Przy częściowej awarii wstrzymaj kolejne etapy, cofnij commit w Gicie i zsynchronizuj ponownie.'
        }
      ],
      cliTitles: [
        'Ilustracyjny idempotentny przepływ Python/cURL: Auth, sprawdzenie GET, Preview i bramka Deploy (Simulated evidence)',
        'Bezpieczne zadanie Ansible cisco.dcnm ze stanem merged i bramką check-mode (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przepływ REST uwierzytelnia się sekretami z sejfu, wykonuje idempotentny `GET` oraz `config-preview` przed zapisem, a zadanie Ansible `cisco.dcnm` bezpiecznie korzysta z `state: merged` i `deploy: false`.',
      comparisonTable: {
        title: 'Semantyka stanów Ansible cisco.dcnm i REST API',
        headers: ['Tryb / wzorzec', 'Zachowanie wobec istniejących obiektów', 'Poziom ryzyka', 'Zalecane użycie produkcyjne'],
        rows: [
          ['`state: query` / `GET`', 'Tylko odczyt', 'Brak', 'Kontrola dryfu CI i audyt wstępny'],
          ['`state: merged` + `deploy: false`', 'Tworzy/aktualizuje wskazane; kolejkuje intencję', 'Niski', 'Walidacja PR + przegląd `config-preview`'],
          ['`state: merged` + `deploy: true`', 'Tworzy/aktualizuje + wdraża wskazane', 'Średni', 'Zatwierdzony deploy CD po podglądzie'],
          ['`state: replaced`', 'Zastępuje atrybuty wskazanych obiektów', 'Średnio-wysoki', 'Ścisłe egzekwowanie schematu VRF/Network'],
          ['`state: overridden`', 'Usuwa WSZYSTKIE niewskazane obiekty w zakresie!', 'Krytyczny', 'Zakazane w brownfield; tylko czysty Git greenfield']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Playbook Ansible w CI/CD przerywa się w połowie z błędem HTTP 401 Unauthorized po 25 minutach działania',
          causes: [
            'Token sesji `jwttoken` wygasł w trakcie długiej pętli wdrożeń wielofabrycznych bez logiki odświeżania.',
            'Przełączenie load-balancera/VIP zerwało sesję cookie zamiast bezstanowego uwierzytelniania Bearer/API-key.'
          ],
          resolution: [
            'Stosuj **klucze API** RBAC ND (gdzie dostępne w ND 3.x/4.1+) lub odświeżaj token `Bearer` przed każdym etapem wdrożenia.',
            'Dopasuj czas życia tokenów w ustawieniach ND RBAC do czasu trwania potoku.'
          ]
        },
        {
          symptom: 'Wywołanie deploy API zwróciło HTTP 200 OK, lecz 2 z 20 przełączników FAB-ALPHA nie otrzymały nowej sieci Network',
          causes: [
            'NDFC przyjął zadanie asynchroniczne (`200/202`), po czym 2 przełączniki Leaf trafiły na blokadę NXAPI lub konflikt `Out-of-Sync`.',
            'Skrypt sprawdzał jedynie kod HTTP odpowiedzi zamiast odpytywać status zgodności per przełącznik.'
          ],
          resolution: [
            'Odpytuj status każdego urządzenia przez `config-preview` / punkty zgodności, aż wszystkie docelowe numery seryjne osiągną `In-Sync`.',
            'Usuń blokadę na 2 przełącznikach i ponów wdrożenie wyłącznie dla nich.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego sprawdzenie samego HTTP 200/202 po wywołaniu deploy w NDFC jest niewystarczające w automatyzacji produkcyjnej?',
          a: 'B1-B2: Kod HTTP 200/202 potwierdza tylko przyjęcie zlecenia przez NDFC, nie gwarantuje poprawnego wdrożenia CLI na wszystkich przełącznikach. Szczegóły Senior: Wdrożenie w fabryce to asynchroniczna dystrybucja do dziesiątek urządzeń. Pojedynczy przełącznik może odrzucić konfigurację przez brak TCAM, blokadę NXAPI czy chwilową niedostępność `mgmt0`, gdy inne przejdą. Potok musi odpytywać status każdego przełącznika do osiągnięcia `In-Sync`. Pytanie uzupełniające: Jaki status pozostanie na uszkodzonym węźle? `Out-of-Sync` lub `Pending`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest praktyczna różnica między `state: merged` a `state: overridden` w kolekcji Ansible `cisco.dcnm`?',
          a: 'B1-B2: `merged` dopisuje lub aktualizuje tylko pozycje z pliku YAML, podczas gdy `overridden` usuwa z fabryki wszystko, czego nie ma w YAML. Szczegóły Senior: Uruchomienie `state: overridden` w fabryce posiadającej ręczne lub starsze obiekty brownfield nakazuje Ansible skasować wszystkie nieopisane VRF/Network — wywołując masową awarię. Domyślnie używaj `merged` z `deploy: false` i bramką `config-preview`. Pytanie uzupełniające: Kiedy `overridden` jest dopuszczalne? Tylko gdy 100% intencji fabryki jest utrzymywane wyłącznie w Gicie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak zapewnić idempotentność własnych skryptów Pythona wywołujących REST API NDFC?',
          a: 'B1-B2: Zawsze najpierw odczytaj aktualny stan przez GET, porównaj z pożądanym i wysyłaj PUT/POST/deploy tylko przy realnej różnicy. Szczegóły Senior: Powtarzane `POST` kończą się błędami duplikatu (`409`/`400`), a zbędne `deploy` obciążają NXAPI. Zaimplementuj pętlę read-diff-write po kluczach `vrfName`/`networkName`/`serialNumber` i sprawdzaj `config-preview` przed `config-deploy`. Pytanie uzupełniające: Dlaczego należy weryfikować OpenAPI dla danej wersji ND? Struktura wrapperów i metody auth (JWT vs klucze API) zmieniają się między ND 3.x a 4.1+.',
          difficulty: 'Senior'
        },
        {
          q: 'Zaprojektuj bezpieczny mechanizm wycofania w GitOps CI/CD, gdy automatyczny potok NDFC powiedzie się na 15 przełącznikach FAB-ALPHA i zawiedzie na 3 przełącznikach Border/Leaf.',
          a: 'B1-B2: Wstrzymaj kolejne fabryki, cofnij zmianę intencji w Gicie i ponownie wdróż poprzedni stan, aby przywrócić spójność na wszystkich 18 urządzeniach. Szczegóły Senior: Fabryka znajduje się w stanie rozszczepionym. Natychmiast zatrzymaj dalsze etapy (`FAB-BETA`), sprawdź przyczynę na 3 węzłach (chwilowy timeout `mgmt0` vs błąd systemowy TCAM/składni). Przy błędzie systemowym wycofaj PR w Gicie, uruchom `state: merged` + `config-preview`, zweryfikuj odwrotny diff na 15 przełącznikach i wykonaj wycofanie. Pytanie uzupełniające: Co zabezpiecza bazę kontrolera przed dużymi zmianami? Automatyczny Unified Backup przed startem potoku.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie idempotentnej bramki GitOps dla MSD-EUROFORGE',
        objectives: [
          'Zaimplementować idempotentność GET-before-PUT oraz bramkę config-preview',
          'Porównać ryzyko trybów merged vs overridden w cisco.dcnm'
        ],
        steps: [
          'Rozpisz dwuetapowy potok, w którym Etap 1 wywołuje `dcnm_network` ze `state: merged` + `deploy: false` i dołącza wynik `config-preview` do Pull Requesta.',
          'Zasymuluj częściową awarię 1 z 4 przełączników Leaf przy odpowiedzi `HTTP 200` z deploy i napisz logikę odpytywania statusu do jej wykrycia.',
          'Udokumentuj, dlaczego `state: overridden` jest zabronione na brownfield `FAB-BETA` do czasu pełnego przeniesienia obiektów do Gita.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. ms5d2c-ndfc-incidents-and-failure-cases
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ndfc-incidents-and-failure-cases',
    {
      title: 'Інциденти контролера (зелений UI при зламаному Data Plane, застарілий інвентар, частковий деплой, недоступність контролера)',
      designBrief:
        'Діагностуйте та усувайте чотири критичні архетипи інцидентів Nexus Dashboard / NDFC — зелений UI при втраті пакетів, застарілий інвентар після RMA, частковий деплой на парі вузлів і повну недоступність ND-CLUSTER-01.',
      overview:
        'На рівні Principal інженерне володіння контролером перевіряється тоді, коли інструменти суперечать реальності. В експлуатації ND/NDFC домінують чотири сценарії ескалацій: (1) **Зелений UI при зламаному Data Plane** (Compliance показує `In-Sync`, поки пакети VXLAN тихо зникають), (2) **Застарілий інвентар після RMA** (заміна шасі ламає привʼязку за серійним номером), (3) **Частковий деплой** (оновлено половину vPC-пари чи один сайт MSD) і (4) **Повна недоступність контролера** (`ND-CLUSTER-01` втрачає кворум під час P1-інциденту).',
      keyConcepts: [
        {
          term: 'Інцидент 1: Зелений UI (`In-Sync`) проти зламаного Data Plane',
          detail: 'Config Compliance перевіряє лише текст Intended проти Running. Приховані відмови data plane — дропи MTU в ISN, вичерпаний TCAM, BGP `Idle` чи невідповідність Route-Target — лишають NDFC зеленим. Негайно переходьте до операційної діагностики NX-OS (`show bgp l2vpn evpn`, `show nve peers`, `ethanalyzer`).'
        },
        {
          term: 'Інцидент 2: Застарілий інвентар та узгодження апаратного RMA',
          detail: 'NDFC привʼязує комутатор за **серійним номером шасі** та IP керування. Фізична заміна згорілого Nexus 9300 без штатного сценарію **RMA Replacement** залишає осиротілі серійні номери, завислі статуси `Unreachable` та втрачені привʼязки vPC/POAP.'
        },
        {
          term: 'Інцидент 3: Частковий деплой із асиметричним станом vPC / MSD',
          detail: 'Якщо `Deploy` застосував VLAN 110 на `FAB-ALPHA-L1`, але впав на `FAB-ALPHA-L2`, vPC блокує VLAN 110 або чорнодірить зворотний трафік. Аналогічно розгортання лише в `FAB-ALPHA` без `FAB-BETA` ламає міжсайтовий звʼязок у `MSD-EUROFORGE`.'
        },
        {
          term: 'Інцидент 4: Недоступність контролера під час активного інциденту мережі',
          detail: 'Коли `ND-CLUSTER-01` лежить (втрачено 2 із 3 вузлів), **чинний EVPN-трафік працює далі**. Якщо аварійну правку на комутаторі не можна відкладати, задокументуйте кожен введений рядок CLI для чистого прийняття через `Resync` після повернення кворуму.'
        }
      ],
      architectureDetails: [
        {
          title: 'Довідник реагування на чотири архетипи інцидентів контролера',
          detail:
            'Дерево рішень EuroForge для інцидентів:\n```\n[Symptom] -> UI Green / Traffic Down  -> Pivot to Plane 5 (NVE/BGP/MTU/ASIC)\n          -> RMA / Stale Inventory    -> Use NDFC RMA workflow (Serial swap)\n          -> Partial vPC/MSD Deploy   -> Freeze, fix blocked peer, re-sync pair\n          -> ND-CLUSTER-01 Down       -> Do NOT panic-reboot all 3 nodes!\n                                         Check etcd/quorum; log any emergency CLI\n```'
        },
        {
          title: 'Збереження намірів через штатний процес RMA',
          detail:
            'Вбудована дія **RMA** (`Actions > RMA`) переносить наявну роль несправного комутатора, заміну POAP, Policy Objects та сотні привʼязок VRF/Network на новий серійний номер шасі — без ручного повторного налаштування кожного VLAN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Під час часткового збою `ND-CLUSTER-01` ніколи не видаляйте й не перевідкривайте всю фабрику заради очищення завислого статусу, і не видаляйте комутатор із інвентарю до збереження його привʼязок. Видалення живого обʼєкта фабрики знищує накопичену модель намірів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед внесенням аварійного CLI за недоступного `ND-CLUSTER-01` зніміть `checkpoint emergency-pre-fix` і зафіксуйте всі команди в інциденті. Коли кворум `ND-CLUSTER-01` відновиться, виконайте `Resync` **до** будь-якого `Deploy`, перегляньте `Side-by-Side Diff` та або прийміть фікс в NDFC, або планово відкотіть його.'
        }
      ],
      cliTitles: [
        'Аварійний операційний тріаж, коли UI показує In-Sync, але Data Plane не працює (Simulated evidence)',
        'Задокументована аварійна правка на комутаторі під час простою ND-CLUSTER-01 для чистого Resync (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): jumbo DF-пінг (`9000B`) викриває падіння MTU в `ISN-CORE`, невидиме для зеленого Compliance UI NDFC, а `checkpoint pre-p1-nd-offline` і зафіксований у тікеті CLI забезпечують безпечний `Resync` після повернення `ND-CLUSTER-01`.',
      comparisonTable: {
        title: 'Архетипи інцидентів контролера NDFC/ND та порядок відновлення',
        headers: ['Архетип інциденту', 'Хибна ознака / пастка', 'Головна діагностика', 'Безпечне відновлення'],
        rows: [
          ['Зелений UI, зламаний Data Plane', 'Зелений значок `In-Sync`', 'Перевірити `show nve peers`, EVPN RIB, DF-bit MTU', 'Виправити фізику/ISN/протокол; конфіг не чіпати'],
          ['Застарілий інвентар / RMA', '`Unreachable` / збіг серійника', 'Звірити `show inventory` із базою NDFC', 'Виконати штатну заміну `RMA` в NDFC'],
          ['Частковий мульти-деплой', 'Задача частково ок; VLAN у vPC висить', 'Перевірити логи деплою по вузлах і `show vpc`', 'Розблокувати партнера і додеплоїти або відкотити пару'],
          ['Контролер недоступний', 'UI/API лежать (`< 2/3` кворуму)', 'Переконатися, що data plane працює; `acs health`', 'Відновити кластер ND; логувати аварійний CLI для Resync']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після апаратної заміни шасі FAB-ALPHA-L3 новий комутатор завантажився зі старим IP, але NDFC блокує пуш',
          causes: [
            'Запис інвентарю NDFC досі привʼязаний до старого серійного номера (`FDO000001L3`), відхиляючи нове шасі (`FDO000009L3`).',
            'Замість штатного процесу `RMA` інженер вручну залив старий startup-config.'
          ],
          resolution: [
            'Запустіть вбудовану процедуру `RMA` у NDFC (старий серійник -> новий серійник), щоб перенести всі привʼязки VRF/Network і політики.',
            'Виконайте `Recalculate` + `Preview` і розгорніть до переходу заміненого шасі у стан `In-Sync`.'
          ]
        },
        {
          symptom: 'Мережа NET-APP-110 розгорнулася на FAB-ALPHA-L1, але впала на vPC-партнері FAB-ALPHA-L2, заблокувавши port-channel11 VLAN 110',
          causes: [
            'На `FAB-ALPHA-L2` виникло блокування NXAPI або короткий обрив `mgmt0` посеред деплою, спричинивши асиметрію vPC Type-1.'
          ],
          resolution: [
            'Перевірте досяжність `mgmt0` та очистіть завислі сесії конфігурації (`show configuration session summary`) на `FAB-ALPHA-L2`.',
            'Повторіть `Deploy` спеціально для `FAB-ALPHA-L2` (або відкотіть `L1`, якщо `L2` апаратно непрацездатний) і перевірте `show vpc consistency-parameters global`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли ND-CLUSTER-01 втрачає всі три вузли під час збою, що відбувається з чинним трафіком VXLAN EVPN у FAB-ALPHA та FAB-BETA?',
          a: 'B1-B2: Активний трафік продовжує працювати штатно, бо ND/NDFC — позасмугова площина керування, а не учасник data чи BGP control plane. Деталі Senior: Апаратна інкапсуляція VTEP, Spine iBGP Route Reflector, андерлей OSPF/IS-IS та міжсайтові eBGP-сесії BGW автономно функціонують на комутаторах NX-OS. На паузу стають лише нові розгортання, POAP, опитування комплаєнсу і збір телеметрії. Уточнення: Чи варто при перезавантаженні 2 вузлів одразу перевстановлювати ND з нуля? Ні — спершу відновіть наявні вузли, щоб повернути кворум без втрати недавніх змін бази.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому потрібно використовувати вбудований процес заміни RMA у NDFC замість видалення несправного Leaf з інвентарю і повторного виявлення нового?',
          a: 'B1-B2: Видалення комутатора знищує в NDFC усі його привʼязки VRF, Network, портів і Freeform-політик. Деталі Senior: NDFC привʼязує граф намірів (кожну VLAN-привʼязку, пару vPC, персональні політики) до серійного номера шасі. Штатний процес `RMA` безшовно переносить увесь цей граф зі старого серійного номера на новий, щоб одним `Deploy` відновити точну персону пристрою. Уточнення: Що трапиться при ручному заливанні бекапу без RMA в NDFC? Контролер заблокує пуш через невідповідність серійника.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Опишіть, як частковий збій деплою на vPC-парі Leaf створює чорну діру в data plane та як його локалізувати.',
          a: 'B1-B2: Оновлення лише одного vPC-партнера новим VLAN/Network викликає помилку vPC Type-1 і блокує VLAN на port-channel. Деталі Senior: Якщо `Deploy` додав `NET-APP-110` на `FAB-ALPHA-L1`, але впав на `FAB-ALPHA-L2`, `L1` оголошує й приймає VLAN 110, тоді як `L2` його не має — перевірка сумісності vPC блокує VLAN на портах або губить збалансований трафік. Перевірте логи помилок `L2`, зніміть блокування NXAPI та додеплойте `L2` (або відкотіть `L1`). Уточнення: Яка команда підтверджує відновлення симетрії vPC? `show vpc consistency-parameters global` та `show vpc brief`.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час P1-інциденту, коли ND-CLUSTER-01 повністю недоступний, ви мусите застосувати аварійну зміну BGP route-map через SSH на FAB-BETA-BGW1. Опишіть дії до, під час і після повернення ND.',
          a: 'B1-B2: Спершу зніміть checkpoint, занотуйте кожну аварійну команду CLI, а після відновлення ND виконайте Resync і прийміть правку в NDFC перед будь-яким деплоєм. Деталі Senior: (1) Створіть `checkpoint pre-p1-nd-offline` на `FAB-BETA-BGW1`; (2) застосуйте мінімальний фікс BGP і вставте точний CLI у тікет P1; (3) щойно `ND-CLUSTER-01` поверне кворум, заморозьте деплой у `FAB-BETA` і запустіть `Resync`, щоб NDFC коректно зафіксував `Out-of-Sync`; (4) перенесіть постійний фікс у Policy Object/`Recalculate` або контрольовано відкотіть його після стабілізації. Уточнення: Що станеться, якщо сусідня команда натисне `Deploy` до оновлення наміру? NDFC зітре ваш аварійний BGP-фікс.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Симуляція чотирьох сценаріїв інцидентів контролера',
        objectives: [
          'Спростувати хибну тезу «зелений UI = справна мережа»',
          'Відпрацювати безпечні інструкції RMA, часткового деплою та роботи за офлайн-ND'
        ],
        steps: [
          'Маючи зелений `In-Sync` у `MSD-EUROFORGE` за відсутності міжсайтового звʼязку, перелічіть 5 NX-OS команд Площини 5 для розмежування втрати MTU в ISN і збою BGP EVPN.',
          'Пройдіть кроки заміни `RMA` для `FAB-ALPHA-L3` і поясніть, чому видалення комутатора з інвентарю створює зайву роботу.',
          'Відпрацюйте протокол журналювання аварійного CLI під час простою `ND-CLUSTER-01` для безконфліктного `Resync` після відновлення кворуму.'
        ]
      }
    },
    {
      title: 'Incydenty kontrolera (zielone UI vs zepsute Data Plane, nieświeży inwentarz, częściowy deploy, niedostępność kontrolera)',
      designBrief:
        'Diagnozuj i usuwaj cztery krytyczne archetypy incydentów Nexus Dashboard / NDFC — zielone UI przy gubieniu pakietów, nieświeży inwentarz po RMA, częściowe wdrożenie pary węzłów oraz całkowitą niedostępność ND-CLUSTER-01.',
      overview:
        'Na poziomie Principal biegłość w obsłudze kontrolera sprawdza się wtedy, gdy narzędzia przeczą rzeczywistości. W eskalacjach ND/NDFC dominują cztery scenariusze: (1) **Zielone UI przy zepsutym Data Plane** (Compliance zgłasza `In-Sync`, podczas gdy pakiety VXLAN cicho giną), (2) **Nieświeży inwentarz / niezgodność numeru seryjnego RMA** (wymiana obudowy psuje zapis w bazie NDFC), (3) **Częściowy deploy** (zaktualizowana połowa pary vPC lub jeden ośrodek MSD) oraz (4) **Niedostępność kontrolera** (`ND-CLUSTER-01` traci kworum podczas incydentu P1).',
      keyConcepts: [
        {
          term: 'Incydent 1: Zielone UI (`In-Sync`) vs zepsute Data Plane',
          detail: 'Config Compliance porównuje wyłącznie tekst Intended z Running. Ciche awarie data plane — dropy MTU w ISN, brak TCAM, BGP `Idle` czy niezgodny Route-Target — zostawiają zielony status NDFC. Natychmiast przejdź do diagnostyki operacyjnej NX-OS (`show bgp l2vpn evpn`, `show nve peers`, `ethanalyzer`).'
        },
        {
          term: 'Incydent 2: Nieświeży inwentarz i uzgadnianie sprzętowego RMA',
          detail: 'NDFC identyfikuje przełącznik po **numerze seryjnym obudowy** i adresie zarządzania. Wymiana uszkodzonego Nexus 9300 bez procedury **RMA Replacement** zostawia osierocone numery seryjne, zawieszone statusy `Unreachable` oraz zerwane powiązania vPC/POAP.'
        },
        {
          term: 'Incydent 3: Częściowy deploy tworzący asymetrię vPC / MSD',
          detail: 'Gdy `Deploy` wgra VLAN 110 na `FAB-ALPHA-L1`, ale zawiedzie na `FAB-ALPHA-L2`, vPC zawiesza VLAN 110 lub gubi ruch powrotny. Podobnie wdrożenie tylko w `FAB-ALPHA` bez `FAB-BETA` łamie łączność międzyośrodkową w `MSD-EUROFORGE`.'
        },
        {
          term: 'Incydent 4: Niedostępność kontrolera w trakcie żywego incydentu sieciowego',
          detail: 'Gdy `ND-CLUSTER-01` nie działa (utrata 2 z 3 węzłów), **istniejący ruch EVPN nadal płynie**. Jeśli poprawka awaryjna na przełączniku nie może czekać na naprawę ND, zapisz każdy wpisany wiersz CLI, aby czysto przejąć go przez `Resync` po odzyskaniu kworum.'
        }
      ],
      architectureDetails: [
        {
          title: 'Podręcznik reagowania na cztery archetypy incydentów kontrolera',
          detail:
            'Drzewo decyzyjne incydentów EuroForge:\n```\n[Symptom] -> UI Green / Traffic Down  -> Pivot to Plane 5 (NVE/BGP/MTU/ASIC)\n          -> RMA / Stale Inventory    -> Use NDFC RMA workflow (Serial swap)\n          -> Partial vPC/MSD Deploy   -> Freeze, fix blocked peer, re-sync pair\n          -> ND-CLUSTER-01 Down       -> Do NOT panic-reboot all 3 nodes!\n                                         Check etcd/quorum; log any emergency CLI\n```'
        },
        {
          title: 'Zachowanie intencji przez wbudowany proces RMA',
          detail:
            'Wbudowana akcja **RMA** (`Actions > RMA`) przenosi istniejącą rolę uszkodzonego przełącznika, zamianę POAP, Policy Objects i setki powiązań VRF/Network na nowy numer seryjny obudowy — bez ręcznego odtwarzania każdego VLAN-u.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Podczas częściowej awarii `ND-CLUSTER-01` nigdy nie usuwaj ani nie odkrywaj ponownie całej fabryki w celu wyczyszczenia zawieszonego statusu i nie kasuj przełącznika z inwentarza przed zabezpieczeniem jego powiązań. Usunięcie działającego obiektu fabryki niszczy zapisaną historię intencji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed wprowadzeniem awaryjnego CLI przy niedostępnym `ND-CLUSTER-01` utwórz `checkpoint emergency-pre-fix` i zanotuj wszystkie polecenia w zgłoszeniu. Po odzyskaniu kworum `ND-CLUSTER-01` wykonaj `Resync` **przed** każdym `Deploy`, sprawdź `Side-by-Side Diff` i albo włącz poprawkę do NDFC, albo bezpiecznie ją wycofaj.'
        }
      ],
      cliTitles: [
        'Awaryjny triaż operacyjny, gdy UI pokazuje In-Sync, a Data Plane nie działa (Simulated evidence)',
        'Udokumentowana poprawka awaryjna na przełączniku podczas przestoju ND-CLUSTER-01 pod czysty Resync (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): jumbo ping DF (`9000B`) ujawnia cięcie MTU w `ISN-CORE` niewidoczne w zielonym UI Compliance NDFC, natomiast `checkpoint pre-p1-nd-offline` oraz zapisany w zgłoszeniu CLI umożliwiają bezkolizyjny `Resync` po powrocie `ND-CLUSTER-01`.',
      comparisonTable: {
        title: 'Archetypy incydentów kontrolera NDFC/ND i ścieżki odzyskiwania',
        headers: ['Archetyp incydentu', 'Fałszywy objaw / pułapka', 'Główna akcja diagnostyczna', 'Bezpieczna ścieżka naprawy'],
        rows: [
          ['Zielone UI, zepsute Data Plane', 'Zielona etykieta `In-Sync`', 'Sprawdzić `show nve peers`, EVPN RIB, DF-bit MTU', 'Naprawić fizykę/ISN/protokół; nie ruszać konfiguracji'],
          ['Nieświeży inwentarz / RMA', '`Unreachable` / zły numer seryjny', 'Porównać `show inventory` z bazą NDFC', 'Użyć procedury wymiany `RMA` w NDFC'],
          ['Częściowy deploy wielowęzłowy', 'Zadanie częściowo OK; VLAN w vPC stoi', 'Sprawdzić logi deploy per switch i `show vpc`', 'Odblokować partnera i dokończyć lub cofnąć parę'],
          ['Kontroler niedostępny', 'UI/API nie działa (`< 2/3` kworum)', 'Potwierdzić działanie data plane; `acs health`', 'Odzyskać klaster ND; logować awaryjny CLI do Resync']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po sprzętowej wymianie RMA przełącznika FAB-ALPHA-L3 nowa obudowa uruchomiła się ze starym IP, lecz NDFC blokuje push',
          causes: [
            'Wpis w inwentarzu NDFC jest nadal powiązany ze starym numerem seryjnym (`FDO000001L3`), odrzucając nową obudowę (`FDO000009L3`).',
            'Zamiast procedury `RMA` w NDFC wgrano ręcznie stary plik startup-config.'
          ],
          resolution: [
            'Uruchom wbudowany proces `RMA` w NDFC mapujący stary numer seryjny -> nowy, aby przenieść wszystkie powiązania VRF/Network i polityki.',
            'Wykonaj `Recalculate` + `Preview` i wdróż zmiany do uzyskania stanu `In-Sync` na wymienionym urządzeniu.'
          ]
        },
        {
          symptom: 'Sieć NET-APP-110 wdrożyła się na FAB-ALPHA-L1, lecz zawiodła na partnerze vPC FAB-ALPHA-L2, zawieszając port-channel11 VLAN 110',
          causes: [
            'Na `FAB-ALPHA-L2` wystąpiła blokada NXAPI lub chwilowy zanik `mgmt0` w trakcie wdrożenia, tworząc asymetrię vPC Type-1.'
          ],
          resolution: [
            'Zweryfikuj osiągalność `mgmt0` i wyczyść zawieszone sesje konfiguracji (`show configuration session summary`) na `FAB-ALPHA-L2`.',
            'Ponów `Deploy` specjalnie dla `FAB-ALPHA-L2` (lub cofnij `L1`, jeśli `L2` jest uszkodzony sprzętowo) i sprawdź `show vpc consistency-parameters global`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy ND-CLUSTER-01 straci wszystkie trzy węzły podczas awarii, co dzieje się z bieżącym ruchem VXLAN EVPN w FAB-ALPHA i FAB-BETA?',
          a: 'B1-B2: Istniejący ruch przekazywany jest normalnie, ponieważ ND/NDFC to pozaścieżkowa płaszczyzna zarządzania, a nie element ścieżki danych ani BGP. Szczegóły Senior: Sprzętowa enkapsulacja VTEP, Route Reflectory iBGP na Spine, underlay OSPF/IS-IS oraz międzyośrodkowe sesje eBGP BGW działają autonomicznie na przełącznikach NX-OS. Zatrzymują się tylko nowe wdrożenia, POAP, sprawdzanie zgodności i zbieranie telemetrii. Pytanie uzupełniające: Czy po restarcie 2 węzłów należy od razu stawiać ND od zera? Nie — najpierw odzyskaj istniejące węzły, aby przywrócić kworum bez utraty najnowszych danych.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego warto użyć wbudowanego procesu wymiany RMA w NDFC zamiast usuwania uszkodzonego przełącznika Leaf z inwentarza i ponownego odkrywania nowego?',
          a: 'B1-B2: Usunięcie przełącznika kasuje w NDFC wszystkie jego powiązania VRF, Network, portów oraz polityki Freeform. Szczegóły Senior: NDFC kotwiczy graf intencji (każde powiązanie VLAN/port, parę vPC, indywidualne polityki) na numerze seryjnym obudowy. Proces `RMA` płynnie przenosi cały ten graf ze starego numeru seryjnego na nowy, dzięki czemu jedno `Deploy` odtwarza dokładną konfigurację urządzenia. Pytanie uzupełniające: Co się stanie po ręcznym wgraniu kopii bez RMA w NDFC? Kontroler zablokuje push przez niezgodność numeru seryjnego.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Opisz, w jaki sposób częściowa awaria wdrożenia na parze vPC Leaf tworzy czarną dziurę w data plane i jak ją zdiagnozować.',
          a: 'B1-B2: Zaktualizowanie tylko jednego partnera vPC o nowy VLAN/Network powoduje błąd vPC Type-1 i zawieszenie VLAN na port-channelu. Szczegóły Senior: Jeśli `Deploy` dodał `NET-APP-110` na `FAB-ALPHA-L1`, ale zawiódł na `FAB-ALPHA-L2`, `L1` rozgłasza i przyjmuje VLAN 110, gdy `L2` go nie ma — kontrola spójności vPC zawiesza VLAN na portach lub gubi zhaszowany ruch powrotny. Sprawdź logi błędów na `L2`, odblokuj NXAPI i dokończ deploy `L2` (lub cofnij `L1`). Pytanie uzupełniające: Które polecenie potwierdza powrót symetrii vPC? `show vpc consistency-parameters global` i `show vpc brief`.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas incydentu P1, gdy ND-CLUSTER-01 jest całkowicie niedostępny, musisz pilnie wprowadzić poprawkę BGP route-map przez SSH na FAB-BETA-BGW1. Opisz kroki przed, w trakcie i po powrocie ND.',
          a: 'B1-B2: Najpierw wykonaj checkpoint, zapisz każdą awaryjną komendę CLI, a po odzyskaniu ND uruchom Resync i przejmij poprawkę do NDFC przed jakimkolwiek wdrożeniem. Szczegóły Senior: (1) Utwórz `checkpoint pre-p1-nd-offline` na `FAB-BETA-BGW1`; (2) wdróż minimalną poprawkę BGP i wklej dokładny CLI do zgłoszenia P1; (3) po odzyskaniu kworum przez `ND-CLUSTER-01` natychmiast zamróź wdrożenia w `FAB-BETA` i uruchom `Resync`, aby NDFC poprawnie wykrył `Out-of-Sync`; (4) zakoduj trwałą zmianę w Policy Object/`Recalculate` lub wycofaj ją bezpiecznie po stabilizacji. Pytanie uzupełniające: Co się stanie, jeśli inny zespół kliknie `Deploy` przed aktualizacją intencji? NDFC skasuje Twoją poprawkę BGP P1.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja czterech scenariuszy incydentów kontrolera',
        objectives: [
          'Obalić mit „zielone UI = zdrowa sieć”',
          'Przećwiczyć bezpieczne procedury RMA, częściowego deployu oraz pracy przy offline-ND'
        ],
        steps: [
          'Mając zielony status `In-Sync` w `MSD-EUROFORGE` przy braku łączności międzyośrodkowej, wymień 5 komend NX-OS Płaszczyzny 5 odróżniających cięcie MTU w ISN od awarii BGP EVPN.',
          'Prześledź etapy wymiany `RMA` dla `FAB-ALPHA-L3` i wyjaśnij, dlaczego usunięcie przełącznika z inwentarza generuje zbędną pracę.',
          'Przećwicz protokół logowania awaryjnego CLI podczas awarii `ND-CLUSTER-01`, aby `Resync` przebiegł bezkonfliktowo po odzyskaniu kworum.'
        ]
      }
    }
  );

})();
