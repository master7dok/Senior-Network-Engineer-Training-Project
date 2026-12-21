// Batch 5D.3 Cisco ACI Expert Masterclass — Module D Localization (15 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, APIC MO names, object identifiers, protocol names, IP addresses, and acronyms in English.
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
    ensureVendor('uk', vendorId).categories[id] ??= ukCat;
    ensureVendor('pl', vendorId).categories[id] ??= plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] ??= ukSub;
    ensureVendor('pl', vendorId).subcategories[id] ??= plSub;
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
        'Професійна архітектура Cisco Application Centric Infrastructure (ACI), обʼєктна модель APIC 6.0(x), просування leaf-spine iVXLAN, control plane COOP/IS-IS/MP-BGP, мікросегментація тенантів, маршрутизація L3Out, інтеграція VMM, Multi-Pod/Multi-Site NDO та інженерія міграції з Catalyst на ACI.'
    },
    {
      name: 'Cisco ACI: kurs mistrzowski poziomu Expert',
      summary:
        'Produkcyjna architektura Cisco Application Centric Infrastructure (ACI), model obiektowy APIC 6.0(x), przekazywanie leaf-spine iVXLAN, płaszczyzna sterowania COOP/IS-IS/MP-BGP, mikrosegmentacja dzierżawców, trasowanie L3Out, integracja VMM, Multi-Pod/Multi-Site NDO oraz inżynieria migracji z Catalyst do ACI.'
    }
  );

  regSub(
    'cisco',
    'aci-tenants-vrf-bd-epg',
    {
      name: 'D. Тенанти, VRF, Bridge Domain та EPG',
      summary:
        'Логічна модель політик тенантів ACI в APIC 6.0(x): продакшн-тенанти проти системних common/mgmt/infra, режими VRF (enforced проти unenforced), прапорці L2/L3 Bridge Domain, області дії fvSubnet (private/public/shared), Application Profiles, класифікація EPG проти інкапсуляції VLAN, Endpoint Security Groups (fvESg), опрацьовані проєкти multi-BD/3-tier/shared-services/OT-ізоляції та усунення несправностей залежностей MIT.'
    },
    {
      name: 'D. Dzierżawcy (Tenants), VRF, Bridge Domains i EPG',
      summary:
        'Logiczny model polityk dzierżawców ACI w APIC 6.0(x): dzierżawcy produkcyjni vs wbudowani common/mgmt/infra, tryby VRF (enforced vs unenforced), flagi L2/L3 Bridge Domain, zakresy fvSubnet (private/public/shared), Application Profiles, klasyfikacja EPG vs enkapsulacja VLAN, Endpoint Security Groups (fvESg), projekty multi-BD/3-tier/shared-services/izolacji OT oraz diagnostyka zależności MIT.'
    }
  );

  // =========================================================================
  // 1. aci5d3-ten-tenant-architecture-common-mgmt-infra
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-tenant-architecture-common-mgmt-infra',
    {
      title: 'Архітектура тенантів (TEN-PRODUCTION, TEN-DEVELOPMENT, TEN-SHARED) і вбудовані тенанти common, mgmt, infra',
      designBrief:
        'Структуруйте логічну мульти-тенантну ізоляцію EuroForge між користувацькими тенантами (TEN-PRODUCTION, TEN-DEVELOPMENT, TEN-SHARED), чітко розмежувавши вбудовані системні тенанти common, mgmt та infra в APIC 6.0(x).',
      overview:
        'У Cisco ACI **Tenant (`fvTenant`)** є логічним контейнером верхнього рівня для політик, маршрутизації (`fvCtx`), L2-комутації (`fvBD`), безпеки застосунків (`fvAp` / `fvAEPg`), L3Out та доменів безпеки RBAC. EuroForge розділяє навантаження між окремими користувацькими тенантами — `TEN-PRODUCTION`, `TEN-DEVELOPMENT` і `TEN-SHARED` — поруч із трьома вбудованими системними тенантами кластера APIC: **`common`**, **`mgmt`** та **`infra`**. Використання `common` як сховища для продакшн-VRF або розміщення користувацьких хостів в `infra` руйнує межі вибухового радіусу (blast-radius) і створює небезпечні операційні ризики.',
      keyConcepts: [
        {
          term: 'Користувацькі тенанти (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`)',
          detail: 'Користувацькі тенанти ізолюють таблиці маршрутизації, області дії контрактів і адміністративні домени RBAC. Обʼєкти всередині `TEN-PRODUCTION` невидимі для `TEN-DEVELOPMENT`, якщо їх явно не експортовано через Contract Interface (`vzBrCPIf`) і контракт із `scope: global`.'
        },
        {
          term: 'Вбудований тенант `common` (глобальна видимість і ризик blast-radius)',
          detail: 'Обʼєкти, створені в `common` (контракти, фільтри, L3Out або спільний `default` VRF), автоматично видимі для всіх тенантів. EuroForge дозволяє тримати в `common` лише базові фільтри або строго керовані спільні контракти, уникаючи продакшн-BD.'
        },
        {
          term: 'Вбудований тенант `mgmt` (площина керування `oob` проти `inb`)',
          detail: 'Містить вузлові EPG керування `oob` (`10.250.0.11/.12/.13/24`) та `inb` (`mgmtOoB`, `mgmtInB`), а також контракти доступу SSH, HTTPS, SNMP і syslog до APIC, spine та leaf-комутаторів.'
        },
        {
          term: 'Вбудований тенант `infra` (захист андерлею `overlay-1`)',
          detail: 'Володіє фабричним пулом TEP (`10.0.0.0/16`), Infra VLAN (`3967`), VRF `overlay-1`, каналами керування OpFlex між APIC і leaf та сервісами VXLAN/AVE. Ніколи не розміщуйте робочі навантаження чи користувацькі VRF у `infra`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ієрархія тенантів EuroForge та межі вбудованих тенантів',
          detail:
            'Логічна ізоляція APIC MIT (`uni/tn-*`):\n```\n                         [APIC MIT Root: uni]\n     +-------------------+-------------------+-------------------+\n     |                   |                   |                   |\n[Built-In: common]  [Built-In: mgmt]    [Built-In: infra]   [User Tenants]\n - Global filters    - oob EPG (10.250)  - overlay-1 VRF     - TEN-PRODUCTION\n - Shared templates  - inb EPG           - TEP 10.0.0.0/16   - TEN-DEVELOPMENT\n * Visible to ALL    * Node mgmt only    - Infra VLAN 3967     - TEN-SHARED\n```'
        },
        {
          title: 'Порядок розвʼязання обʼєктів: користувацький тенант проти `common`',
          detail: 'Коли `EPG-WEB` у `TEN-PRODUCTION` шукає BD, VRF або контракт за назвою, APIC спершу перевіряє `TEN-PRODUCTION`, а за відсутності локального обʼєкта звертається до `common`. Таке резервування зручне для базових фільтрів (`common:default`), але створює небезпечну неоднозначність, якщо в обох тенантах випадково створено обʼєкти з однаковими іменами.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: узгодьте домени безпеки RBAC (`securityDomain`) та стандарти іменування (`TEN-*`, `VRF-*`, `BD-*`) перед створенням тенантів на `APIC-ALPHA-01`. Операційний ризик: привʼязка `BD-WEB-101` до VRF `common:default` обʼєднує маршрутизацію з іншими тенантами, що покладаються на `common:default`, порушуючи ізоляцію `VRF-PROD`; помилкове редагування `infra` або `mgmt` може відрізати керування фабрикою.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: створіть резервну копію `configExportP` перед змінами в `common` або `mgmt`. Якщо зміна фільтра `mgmt` OOB чи контракту в `common` перерве адміністративний доступ, відновіть знімок через серійну консоль `APIC-ALPHA-01` (`acidiag` / `configRollbackP`) або поверніть збережений JSON-піддерев `fvTenant`.'
        }
      ],
      cliTitles: [
        'Перевірка користувацьких та вбудованих тенантів common/mgmt/infra через moquery (Simulated evidence)',
        'Перевірка ізоляції infra overlay-1 VRF та TEN-PRODUCTION на Leaf Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvTenant` повертає `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`, `common`, `mgmt` та `infra`; на `Node 111` команда `show vrf` чітко ізолює `TEN-PRODUCTION:VRF-PROD` від `overlay-1` (`infra`) та `common:default`.',
      comparisonTable: {
        title: 'Вбудовані тенанти ACI проти користувацьких тенантів EuroForge',
        headers: ['Тенант (`fvTenant`)', 'Основне призначення', 'Видимість / Область дії', 'Правило проєктування у продакшні'],
        rows: [
          ['`common`', 'Спільні фільтри, шаблони, опційний спільний L3Out', 'Видимий усім користувацьким тенантам', 'Тримати мінімальним; не розміщувати продакшн-BD `VRF-PROD`'],
          ['`mgmt`', 'Керування OOB (`10.250.0.0/24`) та In-Band вузлами', 'Лише площина керування фабрикою', 'Привʼязати явні OOB/InB контракти; ізолювати від трафіку застосунків'],
          ['`infra`', 'Фабричний TEP (`10.0.0.0/16`), Infra VLAN (`3967`), `overlay-1`', 'Внутрішній control/data plane фабрики', 'Ніколи не розгортати користувацькі EPG або підмережі застосунків в `infra`'],
          ['`TEN-PRODUCTION`', 'EuroForge ERP, Web, App, DB та WAN L3Out', 'Приватний для `TEN-PRODUCTION` + RBAC', 'Виділений `VRF-PROD` (`enforced`) із явними контрактами'],
          ['`TEN-SHARED`', 'Централізований DNS (`10.90.0.53`) і AD (`10.90.0.88`)', 'Експортує лише `global` контракти', 'Явний експорт consumer/provider без транзитної маршрутизації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий BD-TEMP-199 у TEN-DEVELOPMENT несподівано маршрутизується напряму до серверів у TEN-TEST без спільного контракту',
          causes: [
            'Посилання `fvRsCtx` на `BD-TEMP-199` залишилося за замовчуванням або вказує на `common:default` замість `TEN-DEVELOPMENT:VRF-DEV`.',
            'Оскільки `common:default` видимий усім тенантам, обидва тенанти ненавмисно помістили BD в один спільний VRF.'
          ],
          resolution: [
            'Виконайте `moquery -d uni/tn-TEN-DEVELOPMENT/BD-BD-TEMP-199/rsctx`, щоб перевірити `tDn`.',
            'Перенаправте `fvRsCtx` із `common/ctx-default` на `VRF-DEV` (увага: це спричинить коротке перепрограмування BD/EPG на задіяних leaf).'
          ]
        },
        {
          symptom: 'Доступ до APIC GUI та SSH на OOB IP комутатора ALPHA-LEAF-101 зникає після правки політики керування',
          causes: [
            'Контракт `oob` під `tn-mgmt/epg-default` (`mgmtOoB`) видалив TCP/22 або TCP/443 чи виключив підмережу керування `10.250.0.0/24`.',
            'Політика OOB IP вузла (`mgmtNodeGrp`) була відвʼязана від `Node 111`.'
          ],
          resolution: [
            'Підключіться через консоль CIMC/KVM до APIC і перевірте `moquery -c mgmtOoB` та `moquery -c vzBrCP -f \'vz.BrCP.dn*"tn-mgmt"\'`.',
            'Відновіть записи фільтра `mgmt` (`TCP/22`, `TCP/443`, `ICMP`) або виконайте відкат до попереднього знімка APIC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco ACI надає три вбудовані тенанти (common, mgmt, infra) поруч із користувацькими тенантами на кшталт TEN-PRODUCTION?',
          a: 'B1-B2: Вбудовані тенанти відокремлюють глобальні шаблони (`common`), керування комутаторами/APIC (`mgmt`) та внутрішнє оверлейне тунелювання фабрики (`infra`) від прикладних тенантів підрозділів. Деталі Senior: У `DC-ALPHA` `infra` володіє `overlay-1` і пулом `10.0.0.0/16`, `mgmt` захищає OOB-доступ `10.250.0.11..13`, а `common` зберігає загальнодоступні фільтри, поки `TEN-PRODUCTION` і `TEN-DEVELOPMENT` зберігають жорстку ізоляцію RBAC і маршрутизації. Уточнення: Що ламається при створенні прикладних BD у `common`? Усі тенанти отримують до них видимість, послаблюючи RBAC і ризикуючи випадковим злиттям у `common:default` VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому полягає операційна небезпека залишення Bridge Domain привʼязаним до VRF `common:default` під час швидкого розгортання?',
          a: 'B1-B2: Будь-який BD у будь-якому тенанті, залишений на `common:default`, потрапляє в одну й ту саму таблицю маршрутизації, руйнуючи мультитенантну ізоляцію. Деталі Senior: Оскільки APIC розвʼязує відсутні імена VRF через `common`, дві команди, що створили BD у `TEN-DEVELOPMENT` і `TEN-PRODUCTION` без явної привʼязки `fvRsCtx` до `VRF-DEV` чи `VRF-PROD`, розділять спільний VNID `common:default`. Уточнення: Як запобігти цьому в масштабі? Автоматизований аудит імен і CI-валідація Terraform/Ansible, яка відхиляє `tn-common/ctx-default`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чи варто EuroForge розміщувати спільні DNS (10.90.0.53) і AD (10.90.0.88) у тенанті `common`, чи в окремому тенанті `TEN-SHARED`?',
          a: 'B1-B2: Технічно працюють обидва підходи, але окремий `TEN-SHARED` забезпечує суворіший RBAC, чистіші домени відмов і явний експорт контрактів порівняно з `common`. Деталі Senior: Розміщення `BD-SHARED-DNS-AD` у `TEN-SHARED` (`VRF-SHARED`) гарантує, що адміністратори `TEN-DEVELOPMENT` не зможуть бачити чи змінювати базові BD без явного експортованого інтерфейсу контракту `vzBrCPIf` (`CON-SHARED-DNS-AD`). Тенант `common` прийнятний лише тоді, коли права запису туди суворо заблоковані. Уточнення: Який `scope` контракту потрібен під час експорту з `TEN-SHARED`? `global`.',
          difficulty: 'Senior'
        },
        {
          q: 'Аудитор стверджує, що оскільки `TEN-PRODUCTION` і `TEN-DEVELOPMENT` працюють на одних і тих самих фізичних leaf-комутаторах (Node 111..114), справжня L3-ізоляція неможлива. Захистіть архітектуру ACI.',
          a: 'B1-B2: ACI забезпечує апаратне розділення VRF для кожного тенанта на кожному leaf ASIC за допомогою окремих VXLAN VNID і областей zoning, навіть на спільних комутаторах. Деталі Senior: На `ALPHA-LEAF-101` (`Node 111`) `VRF-PROD` і `VRF-DEV` компілюються в окремі апаратні таблиці маршрутизації (`vrf`) з унікальними `scope` VNID (`show vrf`) та ізольованим TCAM `zoning-rule`; пакети в iVXLAN переносять VNID VRF і `sclass` крізь spine, унеможливлюючи крос-VRF маршрутизацію без явного route leaking і `global`-контрактів. Уточнення: Які спільні ресурси все ж впливають на обидва тенанти на одному leaf? Пропускна здатність фізичних портів, ємність таблиць TCAM/EPM і control-plane CoPP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит меж користувацьких і системних тенантів в EuroForge APIC 6.0(x)',
        objectives: [
          'Перевірити обʼєкти `fvTenant`, `fvCtx` та `mgmtOoB` у `TEN-PRODUCTION`, `common`, `mgmt` і `infra`.',
          'Переконатися, що жоден продакшн-BD не посилається на `common:default`.'
        ],
        steps: [
          'Виконайте `moquery -c fvTenant` та `moquery -c fvRsCtx` на `APIC-ALPHA-01` для зіставлення кожного BD з його точним DN VRF.',
          'Перевірте призначення OOB IP у `tn-mgmt` (`10.250.0.11/.12/.13`) та відокремлення `overlay-1` (`infra`) на `Node 111`.'
        ]
      }
    },
    {
      title: 'Architektura dzierżawców (TEN-PRODUCTION, TEN-DEVELOPMENT, TEN-SHARED) oraz wbudowane dzierżawcy common, mgmt, infra',
      designBrief:
        'Zaprojektuj logiczną izolację multi-tenant EuroForge między dzierżawcami użytkowników (TEN-PRODUCTION, TEN-DEVELOPMENT, TEN-SHARED), precyzyjnie wydzielając wbudowane dzierżawcy systemowe common, mgmt i infra w APIC 6.0(x).',
      overview:
        'W Cisco ACI **Tenant (`fvTenant`)** stanowi najwyższego poziomu logiczny kontener dla polityk, trasowania (`fvCtx`), przełączania L2 (`fvBD`), bezpieczeństwa aplikacji (`fvAp` / `fvAEPg`), połączeń L3Out oraz domen bezpieczeństwa RBAC. EuroForge rozdziela obciążenia na dedykowanych dzierżawców użytkowników — `TEN-PRODUCTION`, `TEN-DEVELOPMENT` i `TEN-SHARED` — obok trzech wbudowanych dzierżawców systemowych tworzonych automatycznie w każdym klastrze APIC: **`common`**, **`mgmt`** oraz **`infra`**. Wykorzystywanie `common` jako zbiorczego miejsca dla produkcyjnych VRF lub umieszczanie punktów końcowych w `infra` narusza granice promienia rażenia (blast-radius) i rodzi poważne ryzyko operacyjne.',
      keyConcepts: [
        {
          term: 'Dzierżawcy użytkowników (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`)',
          detail: 'Dzierżawcy użytkowników izolują tablice trasowania, zakresy kontraktów oraz administracyjne domeny RBAC. Obiekty w `TEN-PRODUCTION` są niewidoczne dla `TEN-DEVELOPMENT`, chyba że zostaną jawnie wyeksportowane przez Contract Interface (`vzBrCPIf`) i kontrakt `global`.'
        },
        {
          term: 'Wbudowany dzierżawca `common` (widoczność globalna i ryzyko blast-radius)',
          detail: 'Obiekty utworzone w `common` (kontrakty, filtry, L3Out lub współdzielony `default` VRF) są automatycznie widoczne dla wszystkich dzierżawców. EuroForge dopuszcza w `common` wyłącznie bazowe filtry lub ściśle zarządzane kontrakty współdzielone, bez produkcyjnych BD.'
        },
        {
          term: 'Wbudowany dzierżawca `mgmt` (płaszczyzna zarządzania `oob` vs `inb`)',
          detail: 'Przechowuje grupy EPG zarządzania węzłami `oob` (`10.250.0.11/.12/.13/24`) i `inb` (`mgmtOoB`, `mgmtInB`) oraz kontrakty regulujące dostęp SSH, HTTPS, SNMP i syslog do APIC, spine i przełączników leaf.'
        },
        {
          term: 'Wbudowany dzierżawca `infra` (ochrona warstwy underlay `overlay-1`)',
          detail: 'Zarządza pulą TEP fabryki (`10.0.0.0/16`), Infra VLAN (`3967`), VRF `overlay-1`, kanałami sterowania OpFlex między APIC a leaf oraz usługami VXLAN/AVE. Nigdy nie umieszczaj obciążeń aplikacyjnych ani VRF użytkowników w `infra`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Hierarchia dzierżawców EuroForge oraz granice dzierżawców wbudowanych',
          detail:
            'Logiczna izolacja APIC MIT (`uni/tn-*`):\n```\n                         [APIC MIT Root: uni]\n     +-------------------+-------------------+-------------------+\n     |                   |                   |                   |\n[Built-In: common]  [Built-In: mgmt]    [Built-In: infra]   [User Tenants]\n - Global filters    - oob EPG (10.250)  - overlay-1 VRF     - TEN-PRODUCTION\n - Shared templates  - inb EPG           - TEP 10.0.0.0/16   - TEN-DEVELOPMENT\n * Visible to ALL    * Node mgmt only    - Infra VLAN 3967     - TEN-SHARED\n```'
        },
        {
          title: 'Kolejność rozwiązywania obiektów: dzierżawca użytkownika vs `common`',
          detail: 'Gdy `EPG-WEB` w `TEN-PRODUCTION` rozwiązuje nazwę BD, VRF lub kontraktu, APIC najpierw sprawdza `TEN-PRODUCTION`, a przy braku lokalnego dopasowania sięga do `common`. Ten mechanizm ułatwia współdzielenie filtrów (`common:default`), ale wprowadza groźną dwuznaczność, jeśli identyczne nazwy VRF lub BD powstaną w obu miejscach.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź domeny bezpieczeństwa RBAC (`securityDomain`) i konwencje nazewnicze (`TEN-*`, `VRF-*`, `BD-*`) przed utworzeniem dzierżawców na `APIC-ALPHA-01`. Ryzyko operacyjne: podpięcie `BD-WEB-101` do VRF `common:default` łączy jego trasowanie z innymi dzierżawcami korzystającymi z `common:default`, obchodząc izolację `VRF-PROD`; błędna edycja `infra` lub `mgmt` może odciąć zarządzanie fabryką.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: wykonaj migawkę `configExportP` przed modyfikacjami w `common` lub `mgmt`. Jeśli zmiana filtra `mgmt` OOB lub kontraktu w `common` odetnie dostęp administracyjny, przywróć migawkę z konsoli szeregowej `APIC-ALPHA-01` (`acidiag` / `configRollbackP`) lub wgraj poprzedni podzbiór JSON `fvTenant`.'
        }
      ],
      cliTitles: [
        'Inspekcja dzierżawców użytkowników i wbudowanych common/mgmt/infra przez moquery (Simulated evidence)',
        'Weryfikacja izolacji infra overlay-1 VRF i TEN-PRODUCTION na Leaf Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvTenant` zwraca `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`, `common`, `mgmt` oraz `infra`; na `Node 111` polecenie `show vrf` wyraźnie izoluje `TEN-PRODUCTION:VRF-PROD` od `overlay-1` (`infra`) i `common:default`.',
      comparisonTable: {
        title: 'Wbudowani dzierżawcy ACI vs dzierżawcy użytkowników EuroForge',
        headers: ['Dzierżawca (`fvTenant`)', 'Główne przeznaczenie', 'Widoczność / Zakres', 'Zasada projektowa w produkcji'],
        rows: [
          ['`common`', 'Filtry wielokrotnego użytku, szablony, opcjonalny L3Out', 'Widoczny dla wszystkich dzierżawców', 'Minimalizować; nigdy nie hostować tu produkcyjnych BD `VRF-PROD`'],
          ['`mgmt`', 'Zarządzanie OOB (`10.250.0.0/24`) i In-Band węzłami', 'Wyłącznie płaszczyzna zarządzania', 'Powiązać jawne kontrakty OOB/InB; izolować od ruchu aplikacji'],
          ['`infra`', 'Pula TEP (`10.0.0.0/16`), Infra VLAN (`3967`), `overlay-1`', 'Wewnętrzny control/data plane fabryki', 'Nigdy nie wdrażać EPG użytkowników ani podsieci aplikacji w `infra`'],
          ['`TEN-PRODUCTION`', 'EuroForge ERP, Web, App, DB i WAN L3Out', 'Prywatny dla `TEN-PRODUCTION` + RBAC', 'Dedykowany `VRF-PROD` (`enforced`) z jawnymi kontraktami'],
          ['`TEN-SHARED`', 'Centralny DNS (`10.90.0.53`) i AD (`10.90.0.88`)', 'Eksportuje wyłącznie kontrakty `global`', 'Jawny eksport consumer/provider bez tranzytowego mostkowania']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy BD-TEMP-199 w TEN-DEVELOPMENT niespodziewanie trasuje bezpośrednio do serwerów w TEN-TEST bez żadnego kontraktu współdzielonego',
          causes: [
            'Relacja `fvRsCtx` dla `BD-TEMP-199` pozostała domyślna lub wskazuje na `common:default` zamiast `TEN-DEVELOPMENT:VRF-DEV`.',
            'Ponieważ `common:default` jest widoczny dla wszystkich dzierżawców, oba dzierżawcy przypadkowo umieściły BD w tym samym VRF.'
          ],
          resolution: [
            'Uruchom `moquery -d uni/tn-TEN-DEVELOPMENT/BD-BD-TEMP-199/rsctx`, aby sprawdzić `tDn`.',
            'Przekieruj `fvRsCtx` z `common/ctx-default` na `VRF-DEV` (uwaga: wywoła krótkie przeprogramowanie BD/EPG na powiązanych leafach).'
          ]
        },
        {
          symptom: 'Dostęp do APIC GUI i SSH na adres OOB ALPHA-LEAF-101 przestaje działać po edycji polityki zarządzania',
          causes: [
            'Kontrakt `oob` w `tn-mgmt/epg-default` (`mgmtOoB`) usunął TCP/22 lub TCP/443 albo odciął zewnętrzną podsieć OOB `10.250.0.0/24`.',
            'Polityka IP zarządzania węzła (`mgmtNodeGrp`) została odpięta od `Node 111`.'
          ],
          resolution: [
            'Połącz się przez konsolę CIMC/KVM do APIC i sprawdź `moquery -c mgmtOoB` oraz `moquery -c vzBrCP -f \'vz.BrCP.dn*"tn-mgmt"\'`.',
            'Przywróć reguły filtra `mgmt` (`TCP/22`, `TCP/443`, `ICMP`) lub wycofaj konfigurację do migawki sprzed zmiany.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco ACI dostarcza trzech wbudowanych dzierżawców (common, mgmt, infra) obok dzierżawców użytkowników takich jak TEN-PRODUCTION?',
          a: 'B1-B2: Wbudowani dzierżawcy oddzielają szablony globalne (`common`), zarządzanie przełącznikami/APIC (`mgmt`) i wewnętrzne tunelowanie overlay fabryki (`infra`) od dzierżawców aplikacyjnych jednostek biznesowych. Szczegóły Senior: W `DC-ALPHA` `infra` posiada `overlay-1` i pulę `10.0.0.0/16`, `mgmt` zabezpiecza dostęp OOB `10.250.0.11..13`, a `common` przechowuje wspólne filtry, podczas gdy `TEN-PRODUCTION` i `TEN-DEVELOPMENT` zachowują ścisłą izolację RBAC i trasowania. Pytanie uzupełniające: Co się psuje po umieszczeniu produkcyjnych BD w `common`? Każdy dzierżawca zyskuje do nich widoczność, osłabiając RBAC i grożąc przypadkowym połączeniem w `common:default` VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie ryzyko operacyjne wiąże się z pozostawieniem Bridge Domain powiązanego z VRF `common:default` przy szybkim wdrażaniu?',
          a: 'B1-B2: Każdy BD w dowolnym dzierżawcy podpięty do `common:default` trafia do dokładnie tej samej tablicy trasowania, łamiąc izolację multi-tenant. Szczegóły Senior: Ponieważ APIC rozwiązuje brakujące nazwy VRF względem `common`, dwa zespoły tworzące BD w `TEN-DEVELOPMENT` i `TEN-PRODUCTION` bez jawnego przypisania `fvRsCtx` do `VRF-DEV` lub `VRF-PROD` współdzielą ten sam VNID `common:default`. Pytanie uzupełniające: Jak temu zapobiegać w skali? Wymusić audyty nazewnictwa i walidację CI Terraform/Ansible odrzucającą `tn-common/ctx-default`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czy EuroForge powinno umieścić współdzielone usługi DNS (10.90.0.53) i AD (10.90.0.88) w dzierżawcy `common`, czy w dedykowanym `TEN-SHARED`?',
          a: 'B1-B2: Technicznie działają oba warianty, ale dedykowany `TEN-SHARED` zapewnia ostrzejszy RBAC, czystsze domeny awarii i jawny eksport kontraktów w porównaniu z `common`. Szczegóły Senior: Umieszczenie `BD-SHARED-DNS-AD` w `TEN-SHARED` (`VRF-SHARED`) gwarantuje, że administratorzy `TEN-DEVELOPMENT` nie zobaczą ani nie zmodyfikują kluczowych BD bez jawnie wyeksportowanego interfejsu kontraktu `vzBrCPIf` (`CON-SHARED-DNS-AD`). `common` jest akceptowalne tylko przy rygorystycznej blokadzie zapisu do `common`. Pytanie uzupełniające: Jaki `scope` kontraktu jest wymagany przy eksporcie z `TEN-SHARED`? `global`.',
          difficulty: 'Senior'
        },
        {
          q: 'Audytor twierdzi, że skoro `TEN-PRODUCTION` i `TEN-DEVELOPMENT` współdzielą fizyczne przełączniki leaf (Node 111..114), prawdziwa izolacja L3 jest niemożliwa. Obroń wielodostępność ACI.',
          a: 'B1-B2: ACI wymusza sprzętową separację VRF per dzierżawca na każdym leaf ASIC za pomocą osobnych VNID VXLAN i zakresów zoning, nawet na współdzielonych przełącznikach. Szczegóły Senior: Na `ALPHA-LEAF-101` (`Node 111`) `VRF-PROD` i `VRF-DEV` kompilują się do odrębnych sprzętowych tablic trasowania (`vrf`) z unikalnymi `scope` VNID (`show vrf`) i izolowanym TCAM `zoning-rule`; pakiety w iVXLAN przenoszą VNID VRF oraz `sclass` przez spine, uniemożliwiając ruch między VRF bez jawnego wycieku tras i kontraktów `global`. Pytanie uzupełniające: Jaki współdzielony zasób nadal oddziałuje na oba dzierżawcy na tym samym leafie? Pasmo portów fizycznych, pojemność tablic TCAM/EPM i CoPP płaszczyzny sterowania.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt granic dzierżawców użytkowników i systemowych w EuroForge APIC 6.0(x)',
        objectives: [
          'Zweryfikować obiekty `fvTenant`, `fvCtx` i `mgmtOoB` w `TEN-PRODUCTION`, `common`, `mgmt` oraz `infra`.',
          'Potwierdzić, że żaden produkcyjny BD nie rozwiązuje się do `common:default`.'
        ],
        steps: [
          'Uruchom `moquery -c fvTenant` i `moquery -c fvRsCtx` na `APIC-ALPHA-01`, mapując każdy BD do dokładnego DN jego VRF.',
          'Sprawdź przydziały OOB IP w `tn-mgmt` (`10.250.0.11/.12/.13`) oraz separację `overlay-1` (`infra`) na `Node 111`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-ten-vrf-context-isolation-enforced
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-vrf-context-isolation-enforced',
    {
      title: 'VRF (fvCtx): L3-домени маршрутизації, Policy Control Enforcement (enforced проти unenforced), ізоляція VRF та межі витоку маршрутів',
      designBrief:
        'Спроєктуйте L3-ізоляцію маршрутизації fvCtx у EuroForge DC-ALPHA, порівнявши режими контролю політик enforced та unenforced, напрям застосування ingress/egress, Preferred Group, vzAny і межі VRF leaking.',
      overview:
        '**VRF (`fvCtx`)** — історично відомий як Context або Private Network — визначає незалежний домен L3-маршрутизації всередині тенанта Cisco ACI, дозволяючи перекриття адрес RFC 1918 між ізольованими тенантами (`VRF-PROD` і `VRF-DEV`). Окрім розділення маршрутизації, `fvCtx` керує **тим, як застосовується політика безпеки** до всіх привʼязаних Bridge Domain через **`pcEnfPref` (`enforced` проти `unenforced`)** та **`pcEnfDir` (`ingress` проти `egress`)**. Розуміння взаємодії `fvCtx` із **Preferred Group**, **`vzAny`** і між-VRF route leaking критично важливе для запобігання тихим блокуванням трафіку або обходам захисту.',
      keyConcepts: [
        {
          term: 'Policy Control Enforcement Preference (`pcEnfPref`: `enforced` проти `unenforced`)',
          detail: 'У режимі **`enforced`** (стандарт EuroForge `VRF-PROD`) увесь між-EPG трафік заборонено без явного контракту `vzBrCP`. У режимі **`unenforced`** контракти ігноруються й усі EPG всередині VRF спілкуються вільно — доцільно лише під час тимчасової VLAN-центричної міграції.'
        },
        {
          term: 'Policy Control Enforcement Direction (`pcEnfDir`: `ingress` проти `egress`)',
          detail: 'Визначає, чи виконує leaf-комутатор пошук `zoning-rule` у TCAM на вхідному leaf (якщо `pcTag` призначення відомий), чи на вихідному leaf (зменшує споживання TCAM на вході для L3Out/спільних сервісів). Комутатори CloudScale EX/FX/GX ефективно підтримують `ingress`.'
        },
        {
          term: 'Preferred Group (`prefGrMemb`: `include` / `exclude`)',
          detail: 'Коли ввімкнено на `fvCtx`, EPG із позначкою `Include` вільно обмінюються трафіком без контрактів, тоді як `Excluded` EPG (наприклад, `EPG-DB`) все одно вимагають явних контрактів — забезпечуючи гібридний міст міграції без вимкнення `enforced`.'
        },
        {
          term: '`vzAny` (привʼязка контракту до всіх EPG у VRF)',
          detail: 'Представляє сукупність усіх EPG всередині одного `fvCtx` (включно із зовнішніми EPG L3Out!). Привʼязка `vzAny` як споживача `CON-SHARED-DNS-AD` суттєво економить TCAM, але призначення `vzAny` одночасно споживачем і постачальником `permit-any` перетворює `enforced` на повний дозвіл.'
        }
      ],
      architectureDetails: [
        {
          title: 'Режими примусового контролю VRF та архітектура області TCAM Zoning',
          detail:
            'EuroForge `VRF-PROD` (`pcEnfPref: enforced`) проти `Preferred Group` проти `unenforced`:\n```\n[VRF-PROD: fvCtx VNID/Scope = 2818049]\n  |-- Mode: ENFORCED (Default Deny) --> Only explicit vzBrCP rules in TCAM\n  |     EPG-WEB --(CON-WEB-TO-APP: 8443)--> EPG-APP --(CON-APP-TO-DB: 5432)--> EPG-DB\n  |     (vzAny consumer -> CON-SHARED-DNS-AD -> EPG-SHARED-DNS-AD in VRF-SHARED)\n  |\n  |-- Mode: ENFORCED + Preferred Group --> Included EPGs permit all; EPG-DB Excluded\n  |-- Mode: UNENFORCED ------------------> TCAM zoning-rule bypassed (Permit All intra-VRF)\n```'
        },
        {
          title: 'Вимоги до меж витоку маршрутів між VRF (VRF Leaking)',
          detail: 'Маршрути НІКОЛИ не потрапляють автоматично між `VRF-PROD` і `VRF-SHARED` чи `VRF-DEV`. Перетин межі VRF вимагає трьох умов одночасно: (1) контракту `global` (або `tenant` в одному тенанті), що звʼязує постачальника та споживача; (2) області `shared` (`Shared between VRFs`) на `fvSubnet` постачальника; (3) області `shared` на `fvSubnet` споживача для зворотного маршруту.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: інвентаризуйте всі активні потоки east-west і привʼязки `vzAny` перед перемиканням `pcEnfPref` або `pcEnfDir` у `VRF-PROD`. Операційний ризик: зміна `pcEnfDir` (`ingress` <-> `egress`) викликає коротке перепрограмування TCAM на leaf-вузлах; переведення `pcEnfPref` із `unenforced` на `enforced` без контрактів миттєво блокує ERP; `permit-any` на `vzAny` непомітно відкриває `EXTEPG-CORP-WAN`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед увімкненням `enforced` у `VRF-PROD` зробіть знімок `uni/tn-TEN-PRODUCTION/ctx-VRF-PROD`. У разі збою після переходу на `pcEnfPref=enforced` поверніть `pcEnfPref` в `unenforced` (або активуйте `Preferred Group` і включіть туди уражені EPG) через GUI/REST APIC, відновивши роботу за секунди.'
        }
      ],
      cliTitles: [
        'Перевірка Policy Control Enforcement, напряму та Preferred Group у VRF на APIC (Simulated evidence)',
        'Перевірка апаратного VNID Scope VRF і правил TCAM Zoning на ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` показує `VRF-PROD` із `pcEnfPref: enforced`, `pcEnfDir: ingress` та `vzAny`, що споживає `CON-SHARED-DNS-AD`; на `Node 111` команда `show zoning-rule scope 2818049` відображає явні правила `permit` і неявні `deny` для `VRF-PROD`.',
      comparisonTable: {
        title: 'Порівняння режимів контролю та групування VRF в ACI',
        headers: ['Механізм VRF', 'Поведінка між EPG за замовчуванням', 'Споживання TCAM', 'Рекомендований сценарій у EuroForge'],
        rows: [
          ['`pcEnfPref: enforced`', 'Заборона всього без контракту', 'Помірне (на пару EPG)', 'Постійний режим zero-trust для `VRF-PROD` і `VRF-OT`'],
          ['`pcEnfPref: unenforced`', 'Дозвіл усього всередині VRF', 'Мінімальне (обхід правил)', 'Лише коротке вікно L2/L3 міграції'],
          ['`Preferred Group` (`enforced`)', 'Дозвіл серед `Include`; заборона `Exclude`', 'Низьке для `Include` EPG', 'Поетапне переключення з Catalyst із захистом `EPG-DB`'],
          ['`vzAny` Consumer/Provider', 'Застосовує контракт до всіх EPG + ExtEPG у VRF', 'Дуже низьке (1 правило замість N)', 'Споживання `CON-SHARED-DNS-AD` у межах `VRF-PROD`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Контракти між EPG-APP і EPG-DB у VRF-PROD здаються проігнорованими — несанкціоновані порти на кшталт TCP/22 проходять',
          causes: [
            '`pcEnfPref` на `VRF-PROD` досі встановлений в `unenforced` після початкового тестування.',
            'Обидва `EPG-APP` та `EPG-DB` додані в `Preferred Group` (`prefGrMemb: include`) або на `VRF-PROD` діє контракт `vzAny` permit-any.'
          ],
          resolution: [
            'Перевірте `moquery -c fvCtx -f \'fv.Ctx.name=="VRF-PROD"\'` на наявність `pcEnfPref` і привʼязок `vzAny`.',
            'Установіть `pcEnfPref=enforced`, переведіть `EPG-DB` у `Exclude` з Preferred Group і перевірте `show zoning-rule scope <vnid>`.'
          ]
        },
        {
          symptom: 'Після додавання vzAny споживача до CON-SHARED-DNS-AD у VRF-PROD зовнішні WAN-хости через L3OUT-WAN-BGP також можуть запитувати внутрішній DNS',
          causes: [
            '`vzAny` охоплює **кожен** EPG усередині `VRF-PROD`, включно з `EXTEPG-CORP-WAN` під `L3OUT-WAN-BGP`.'
          ],
          resolution: [
            'Не привʼязуйте `vzAny` до чутливих спільних сервісів, якщо в тому самому VRF є `EXTEPG-CORP-WAN`, який має бути обмежений.',
            'Привʼяжіть `CON-SHARED-DNS-AD` вибірково до внутрішніх EPG (`EPG-WEB`, `EPG-APP`, `EPG-DB`) або ізолюйте зовнішній трафік.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між `pcEnfPref: enforced` і `pcEnfPref: unenforced` на обʼєкті Cisco ACI fvCtx?',
          a: 'B1-B2: `enforced` активує білосписочну модель безпеки ACI (між-EPG трафік блокується без контракту), тоді як `unenforced` вимикає перевірку контрактів усередині VRF, дозволяючи вільний обмін. Деталі Senior: У `VRF-PROD` (`enforced`) leaf TCAM програмує явні правила `permit` для `CON-WEB-TO-APP` і `CON-APP-TO-DB` та неявні `deny` у межах `scope` VNID. Режим `unenforced` пропускає zoning-rule усередині VRF — корисно тимчасово під час міграції, але небезпечно в продакшні. Уточнення: Чи дозволяє `unenforced` трафік між різними VRF без контрактів? Ні, різні VRF залишаються повністю ізольованими на L3.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка прихована пастка існує при використанні `vzAny` як споживача чи постачальника контракту у VRF, що також містить L3Out?',
          a: 'B1-B2: `vzAny` включає кожен EPG у VRF — зокрема й зовнішні EPG (`l3extInstP`) L3Out, що може випадково надати зовнішнім WAN-користувачам доступ до внутрішніх або спільних сервісів. Деталі Senior: У `TEN-PRODUCTION` `VRF-PROD` містить і EPG `AP-ERP-3TIER`, і `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`). Привʼязка `vzAny` як споживача `CON-SHARED-DNS-AD` або постачальника широкого контракту керування відкриває ці цілі маршрутам із `EXTEPG-CORP-WAN`. Уточнення: Як безпечно зберегти економію TCAM від `vzAny`? Винести недовірений L3Out у периметровий VRF або привʼязувати контракти поіменно до внутрішніх EPG/ESG.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим Preferred Group відрізняється від режиму VRF unenforced під час міграції brownfield?',
          a: 'B1-B2: `unenforced` вимикає перевірку контрактів для всього VRF, тоді як Preferred Group залишає VRF у стані `enforced` і дозволяє вільно спілкуватися лише обраним EPG, зберігаючи захист контрактів для критичних груп. Деталі Senior: У `VRF-PROD` увімкнення Preferred Group дозволяє мігрованим EPG (`Include`) підтримувати вільний обмін east-west під час переключення, поки `EPG-DB` та `EXTEPG-CORP-WAN` залишаються в `Exclude`, зберігаючи `CON-APP-TO-DB` (`TCP/5432`) і `CON-WAN-TO-WEB` (`TCP/443`) у TCAM. Уточнення: Що відбувається між двома `Exclude` EPG? Вони залишаються заблокованими без контракту.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли варто обрати напрям контролю політик `egress` (`pcEnfDir`) замість `ingress` на VRF і які компроміси виникають?',
          a: 'B1-B2: `ingress` застосовує контракти на вхідному leaf для раннього відкидання зайвого трафіку, тоді як `egress` застосовує на вихідному leaf, зменшуючи дублювання TCAM, коли VRF споживає багато зовнішніх чи спільних підмереж. Деталі Senior: У режимі `ingress` вхідний leaf застосовує правило лише за наявності вивченого `pcTag` призначення; інакше перевірка все одно переноситься на вихідний leaf (окрім L3Out/спільних сервісів, де `egress` дозволяє не програмувати величезні таблиці зовнішніх префіксів на кожному leaf). Перемикання `pcEnfDir` викликає коротке перепрограмування політик на всіх залучених leaf. Уточнення: Яке покоління ASIC зняло старі обмеження `ingress` TCAM першого покоління? Комутатори CloudScale EX/FX/FX3/GX.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння VRF Enforced, Preferred Group та vzAny у VRF-PROD',
        objectives: [
          'Дослідити атрибути `fvCtx` (`pcEnfPref`, `pcEnfDir`, `scope` VNID) і зіставити їх із `show zoning-rule` на `Node 111`.',
          'Перевірити, як `vzAny` охоплює зовнішні EPG L3Out усередині того ж VRF.'
        ],
        steps: [
          'Виконайте запит `moquery -c fvCtx` для `VRF-PROD` і зафіксуйте апаратний `scope` VNID.',
          'Порівняйте `show zoning-rule scope <vnid>` на `Node 111` у режимах `enforced` і `Preferred Group` для оцінки кількості правил TCAM.'
        ]
      }
    },
    {
      title: 'VRF (fvCtx): Domeny trasowania L3, wymuszanie polityk (enforced vs unenforced), izolacja VRF i granice wycieku tras',
      designBrief:
        'Zaprojektuj izolację trasowania L3 fvCtx w EuroForge DC-ALPHA, porównując tryby enforced i unenforced, kierunek egzekwowania ingress/egress, Preferred Group, vzAny oraz granice wycieku tras między VRF.',
      overview:
        '**VRF (`fvCtx`)** — historycznie nazywany Context lub Private Network — definiuje niezależną domenę trasowania L3 wewnątrz dzierżawcy Cisco ACI, umożliwiając nakładanie się adresacji RFC 1918 między izolowanymi dzierżawcami (`VRF-PROD` i `VRF-DEV`). Oprócz separacji trasowania `fvCtx` steruje **sposobem egzekwowania polityki bezpieczeństwa** dla wszystkich podpiętych Bridge Domain za pomocą **`pcEnfPref` (`enforced` vs `unenforced`)** oraz **`pcEnfDir` (`ingress` vs `egress`)**. Zrozumienie relacji `fvCtx` z **Preferred Group**, **`vzAny`** i wyciekiem tras między VRF zapobiega cichym blokadom ruchu oraz lukom bezpieczeństwa.',
      keyConcepts: [
        {
          term: 'Preferencja egzekwowania polityki (`pcEnfPref`: `enforced` vs `unenforced`)',
          detail: 'W trybie **`enforced`** (standard EuroForge `VRF-PROD`) cały ruch między EPG jest blokowany bez jawnego kontraktu `vzBrCP`. W trybie **`unenforced`** kontrakty są ignorowane i wszystkie EPG w VRF komunikują się swobodnie — wyłącznie na potrzeby krótkiej migracji VLAN-centrycznej.'
        },
        {
          term: 'Kierunek egzekwowania polityki (`pcEnfDir`: `ingress` vs `egress`)',
          detail: 'Określa, czy przełącznik leaf wykonuje wyszukiwanie `zoning-rule` w TCAM na leafie wejściowym (gdy `pcTag` celu jest znany), czy wyjściowym (ogranicza zużycie TCAM na wejściu dla L3Out/usług wspólnych). Układy CloudScale EX/FX/GX efektywnie wspierają `ingress`.'
        },
        {
          term: 'Preferred Group (`prefGrMemb`: `include` / `exclude`)',
          detail: 'Po włączeniu w `fvCtx` grupy EPG oznaczone jako `Include` rozmawiają ze sobą bez kontraktów, podczas gdy grupy `Excluded` (np. `EPG-DB`) nadal wymagają jawnych kontraktów — tworząc hybrydowy pomost migracyjny bez wyłączania `enforced`.'
        },
        {
          term: '`vzAny` (powiązanie kontraktu dla wszystkich EPG w VRF)',
          detail: 'Reprezentuje zbiór wszystkich EPG w jednym `fvCtx` (wliczając zewnętrzne EPG L3Out!). Podpięcie `vzAny` jako konsumenta `CON-SHARED-DNS-AD` mocno oszczędza TCAM, ale użycie `vzAny` jako konsumenta i dostawcy `permit-any` zmienia `enforced` w zezwolenie na wszystko.'
        }
      ],
      architectureDetails: [
        {
          title: 'Tryby egzekwowania VRF oraz architektura zakresu TCAM Zoning',
          detail:
            'EuroForge `VRF-PROD` (`pcEnfPref: enforced`) vs `Preferred Group` vs `unenforced`:\n```\n[VRF-PROD: fvCtx VNID/Scope = 2818049]\n  |-- Mode: ENFORCED (Default Deny) --> Only explicit vzBrCP rules in TCAM\n  |     EPG-WEB --(CON-WEB-TO-APP: 8443)--> EPG-APP --(CON-APP-TO-DB: 5432)--> EPG-DB\n  |     (vzAny consumer -> CON-SHARED-DNS-AD -> EPG-SHARED-DNS-AD in VRF-SHARED)\n  |\n  |-- Mode: ENFORCED + Preferred Group --> Included EPGs permit all; EPG-DB Excluded\n  |-- Mode: UNENFORCED ------------------> TCAM zoning-rule bypassed (Permit All intra-VRF)\n```'
        },
        {
          title: 'Warunki brzegowe wycieku tras między VRF (VRF Leaking)',
          detail: 'Trasy NIGDY nie wyciekają automatycznie między `VRF-PROD` a `VRF-SHARED` czy `VRF-DEV`. Przekroczenie granicy VRF wymaga spełnienia trzech warunków jednocześnie: (1) kontraktu `global` (lub `tenant` w jednym dzierżawcy) łączącego dostawcę i konsumenta, (2) zakresu `shared` (`Shared between VRFs`) na `fvSubnet` dostawcy oraz (3) zakresu `shared` na `fvSubnet` konsumenta dla trasy powrotnej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zinwentaryzuj wszystkie aktywne przepływy east-west i powiązania `vzAny` przed zmianą `pcEnfPref` lub `pcEnfDir` w `VRF-PROD`. Ryzyko operacyjne: przełączenie `pcEnfDir` (`ingress` <-> `egress`) wywołuje krótkie przeprogramowanie TCAM na leafach; zmiana `pcEnfPref` z `unenforced` na `enforced` bez kontraktów natychmiast odcina ERP; reguła `permit-any` na `vzAny` po cichu eksponuje `EXTEPG-CORP-WAN`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: wykonaj migawkę `uni/tn-TEN-PRODUCTION/ctx-VRF-PROD` przed wymuszeniem polityki. W razie awarii aplikacji po ustawieniu `pcEnfPref=enforced` przywróć `pcEnfPref` na `unenforced` (lub włącz `Preferred Group` i dodaj zagrożone EPG) przez GUI/REST APIC, przywracając ruch w kilka sekund.'
        }
      ],
      cliTitles: [
        'Inspekcja Policy Control Enforcement, kierunku i Preferred Group w VRF na APIC (Simulated evidence)',
        'Weryfikacja sprzętowego VNID Scope VRF oraz reguł TCAM Zoning na ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` pokazuje `VRF-PROD` z `pcEnfPref: enforced`, `pcEnfDir: ingress` oraz `vzAny` konsumującym `CON-SHARED-DNS-AD`; na `Node 111` `show zoning-rule scope 2818049` wyświetla jawne reguły `permit` oraz domyślne `deny` dla `VRF-PROD`.',
      comparisonTable: {
        title: 'Porównanie opcji egzekwowania i grupowania VRF w ACI',
        headers: ['Mechanizm VRF', 'Domyślne zachowanie między EPG', 'Zużycie TCAM', 'Zalecany przypadek w EuroForge'],
        rows: [
          ['`pcEnfPref: enforced`', 'Blokada wszystkiego bez kontraktu', 'Umiarkowane (per para EPG)', 'Docelowy model zero-trust dla `VRF-PROD` i `VRF-OT`'],
          ['`pcEnfPref: unenforced`', 'Zezwolenie na wszystko w VRF', 'Minimalne (pominięte)', 'Wyłącznie krótkie okno migracji L2/L3'],
          ['`Preferred Group` (`enforced`)', 'Zezwolenie między `Include`; blokada `Exclude`', 'Niskie dla `Include` EPG', 'Etapowe przejście z Catalyst z ochroną `EPG-DB`'],
          ['`vzAny` Consumer/Provider', 'Stosuje kontrakt do wszystkich EPG + ExtEPG w VRF', 'Bardzo niskie (1 reguła vs N)', 'Konsumpcja `CON-SHARED-DNS-AD` w obrębie `VRF-PROD`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kontrakty między EPG-APP a EPG-DB w VRF-PROD wydają się ignorowane — nieautoryzowane porty jak TCP/22 działają',
          causes: [
            'Atrybut `pcEnfPref` w `VRF-PROD` nadal ma wartość `unenforced` z początkowej konfiguracji labowej.',
            'Obie grupy `EPG-APP` i `EPG-DB` umieszczono w `Preferred Group` (`prefGrMemb: include`) albo istnieje kontrakt `vzAny` permit-any.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvCtx -f \'fv.Ctx.name=="VRF-PROD"\'` pod kątem `pcEnfPref` i powiązań `vzAny`.',
            'Ustaw `pcEnfPref=enforced`, wyklucz `EPG-DB` z Preferred Group (`Exclude`) i potwierdź w `show zoning-rule scope <vnid>`.'
          ]
        },
        {
          symptom: 'Po dodaniu konsumenta vzAny do CON-SHARED-DNS-AD w VRF-PROD hosty WAN z L3OUT-WAN-BGP również mogą odpytywać wewnętrzny DNS',
          causes: [
            '`vzAny` obejmuje **każdy** EPG wewnątrz `VRF-PROD`, w tym zewnętrzny `EXTEPG-CORP-WAN` z `L3OUT-WAN-BGP`.'
          ],
          resolution: [
            'Nie podpinaj `vzAny` do wrażliwych usług wspólnych, jeśli w tym samym VRF znajduje się `EXTEPG-CORP-WAN`, który ma być ograniczony.',
            'Podepnij `CON-SHARED-DNS-AD` selektywnie do wewnętrznych EPG (`EPG-WEB`, `EPG-APP`, `EPG-DB`) lub wydziel ruch zewnętrzny.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między `pcEnfPref: enforced` a `pcEnfPref: unenforced` w obiekcie Cisco ACI fvCtx?',
          a: 'B1-B2: `enforced` włącza model białej listy ACI (ruch między EPG jest blokowany bez kontraktu), natomiast `unenforced` wyłącza egzekwowanie kontraktów wewnątrz VRF, zezwalając na pełną komunikację. Szczegóły Senior: W `VRF-PROD` (`enforced`) TCAM przełącznika leaf programuje jawne reguły `permit` dla `CON-WEB-TO-APP` i `CON-APP-TO-DB` oraz domyślne `deny` w zakresie `scope` VNID. Tryb `unenforced` pomija zoning-rule dla ruchu wewnątrz VRF — użyteczny chwilowo w migracji, ale niebezpieczny w produkcji. Pytanie uzupełniające: Czy `unenforced` przepuszcza ruch między różnymi VRF bez kontraktów? Nie, różne VRF pozostają całkowicie odizolowane w warstwie L3.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka ukryta pułapka wiąże się z użyciem `vzAny` jako konsumenta lub dostawcy kontraktu w VRF posiadającym L3Out?',
          a: 'B1-B2: `vzAny` obejmuje wszystkie EPG w VRF — łącznie z zewnętrznymi EPG (`l3extInstP`) z L3Out, co może przypadkowo udostępnić usługi wewnętrzne użytkownikom WAN. Szczegóły Senior: W `TEN-PRODUCTION` `VRF-PROD` zawiera zarówno EPG `AP-ERP-3TIER`, jak i `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`). Podpięcie `vzAny` jako konsumenta `CON-SHARED-DNS-AD` lub dostawcy szerokiego kontraktu zarządzania wystawia te zasoby na trasy z `EXTEPG-CORP-WAN`. Pytanie uzupełniające: Jak bezpiecznie zachować oszczędność TCAM z `vzAny`? Przenieść niezaufany L3Out do osobnego VRF brzegowego albo wiązać kontrakty per wewnętrzny EPG/ESG.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym Preferred Group różni się od trybu VRF unenforced podczas migracji brownfield?',
          a: 'B1-B2: `unenforced` wyłącza kontrolę kontraktów dla całego VRF, podczas gdy Preferred Group utrzymuje VRF w trybie `enforced` i pozwala rozmawiać swobodnie tylko wybranym EPG, chroniąc grupy wrażliwe kontraktami. Szczegóły Senior: W `VRF-PROD` włączenie Preferred Group pozwala migrowanym EPG (`Include`) zachować pełny ruch east-west na czas przełączenia, gdy `EPG-DB` i `EXTEPG-CORP-WAN` pozostają w `Exclude`, utrzymując egzekwowanie `CON-APP-TO-DB` (`TCP/5432`) i `CON-WAN-TO-WEB` (`TCP/443`) w TCAM. Pytanie uzupełniające: Co dzieje się między dwoma EPG w `Exclude`? Pozostają zablokowane bez kontraktu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy wybrać kierunek egzekwowania polityki `egress` (`pcEnfDir`) zamiast `ingress` na VRF i jakie są kompromisy?',
          a: 'B1-B2: `ingress` egzekwuje kontrakty na leafie źródłowym, by odrzucać zbędny ruch jak najwcześniej, a `egress` na docelowym, ograniczając duplikację TCAM przy wielu podsieciach zewnętrznych lub współdzielonych. Szczegóły Senior: W trybie `ingress` leaf wejściowy egzekwuje regułę tylko wtedy, gdy zna docelowy `pcTag`; w przeciwnym razie sprawdzanie przechodzi na leaf wyjściowy (poza L3Out/usługami wspólnymi, gdzie `egress` oszczędza programowanie wielkich tablic prefiksów zewnętrznych na każdym leafie). Zmiana `pcEnfDir` powoduje krótkie przeprogramowanie polityk na wszystkich leafach. Pytanie uzupełniające: Która generacja ASIC zniosła dawne limity `ingress` TCAM pierwszej generacji? Przełączniki CloudScale EX/FX/FX3/GX.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie zachowania VRF Enforced, Preferred Group i vzAny w VRF-PROD',
        objectives: [
          'Zbadać atrybuty `fvCtx` (`pcEnfPref`, `pcEnfDir`, `scope` VNID) i powiązać je z `show zoning-rule` na `Node 111`.',
          'Zweryfikować, że `vzAny` obejmuje także zewnętrzne EPG L3Out wewnątrz tego samego VRF.'
        ],
        steps: [
          'Odpytaj `VRF-PROD` przez `moquery -c fvCtx` i zanotuj sprzętowy `scope` VNID.',
          'Porównaj `show zoning-rule scope <vnid>` na `Node 111` w trybach `enforced` i `Preferred Group`, analizując liczbę wpisów TCAM.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-ten-bridge-domain-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-bridge-domain-architecture',
    {
      title: 'Bridge Domains (fvBD) проти традиційних VLAN: область L2-флудингу/широкомовлення та кілька EPG в одному BD',
      designBrief:
        'Розмежуйте Bridge Domain (fvBD) у Cisco ACI та традиційні VLAN Catalyst у EuroForge DC-ALPHA, зіставивши реплікацію BUM через GIPo, привʼязку до VRF та спільне L2-використання кількома EPG.',
      overview:
        'Однією з найпоширеніших помилок при переході з Catalyst IOS-XE на Cisco ACI є ототожнення **Bridge Domain (`fvBD`)** із традиційним **VLAN**. В ACI Bridge Domain — це **загальнофабричний контейнер широкомовного домену Layer 2** зі власним **24-бітним VXLAN VNID** та **мультикаст-групою GIPo (`225.0.0.0/15`)**, привʼязаний **рівно до одного VRF (`fvRsCtx`)**. Bridge Domain може містити нуль, одну або кілька IP-підмереж (`fvSubnet`) та обслуговувати один або кілька EPG (`fvAEPg`), тоді як 802.1Q VLAN на порту leaf є лише локальним ідентифікатором інкапсуляції.',
      keyConcepts: [
        {
          term: 'Bridge Domain як L2-контейнер широкомовлення / VNID (не VLAN)',
          detail: 'У `TEN-PRODUCTION` обʼєкт `BD-WEB-101` отримує унікальний фабричний BD VNID (`16xxx`). Кожен leaf, на якому розгорнуто `EPG-WEB`, відображає локальну інкапсуляцію порту (`vlan-101` або `vlan-2101`) у цей єдиний VNID `BD-WEB-101`.'
        },
        {
          term: 'Суворе співвідношення `1 BD : 1 VRF` (`fvRsCtx`)',
          detail: 'Кожен `fvBD` має асоціюватися рівно з одним `fvCtx` (`VRF-PROD`). Один BD не може належати двом VRF, проте один VRF (`VRF-PROD`) зазвичай містить десятки BD (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`, `BD-ERP-104`).'
        },
        {
          term: 'Мультикаст-група GIPo для реплікації BUM (`bcastP`)',
          detail: 'APIC призначає кожному BD адресу Group IP Outer (GIPo) із `225.0.0.0/15` в андерлеї IS-IS. Широкомовний, невідомий юнікаст (якщо flood) і мультикаст трафік (BUM) реплікуються лише до тих leaf, де присутній цей BD.'
        },
        {
          term: 'Кілька EPG в одному Bridge Domain (`N EPG : 1 BD`)',
          detail: 'Два EPG (`EPG-WEB-A` та `EPG-WEB-B`), привʼязані до `BD-WEB-101`, поділяють спільний широкомовний домен L2 та Anycast Gateway `10.101.1.1/24`, але залишаються ізольованими для L2/L3-юнікасту за `VRF-PROD` (`enforced`) без контракту.'
        }
      ],
      architectureDetails: [
        {
          title: 'Внутрішнє просування Bridge Domain і відображення кількох EPG',
          detail:
            'Топологія BD-to-EPG у EuroForge `TEN-PRODUCTION` (`VRF-PROD`):\n```\n[VRF-PROD (fvCtx)] <--- fvRsCtx --- [BD-WEB-101 (fvBD, VNID 16001, GIPo 225.1.10.1)]\n                                        |-- fvSubnet: 10.101.1.1/24 (Anycast GW)\n                                        |-- EPG-WEB-STATIC (encap vlan-101 on Node 113)\n                                        |-- EPG-WEB-VMM    (encap vlan-1101 on Node 111)\n                                        * Shared L2 Broadcast; Contract Needed Between EPGs!\n```'
        },
        {
          title: 'Режими Multi-Destination Flooding (`bd-flood` проти `encap-flood` та `drop`)',
          detail: 'За замовчуванням `multiDstPktAct` має значення `bd-flood`, тобто BUM-трафік затоплює всі EPG/інкапсуляції всередині BD. Параметр `encap-flood` обмежує флудинг лише в межах одного вхідного VLAN інкапсуляції, а `drop` повністю вимикає реплікацію multi-destination.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте цільовий VRF (`VRF-PROD`), шлюз підмережі та відсутність петель STP/L2 на зовнішніх комутаторах перед обʼєднанням кількох портів в один `fvBD`. Операційний ризик: обʼєднання двох зовнішніх VLAN Catalyst в один `fvBD` без `MCP` створює L2-петлю між leaf; зміна `fvRsCtx` на активному BD скидає всі кінцеві точки та апаратний VNID.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: збережіть знімок `uni/tn-TEN-PRODUCTION/BD-BD-WEB-101` перед зміною `fvRsCtx` або `multiDstPktAct`. Якщо зовнішнє L2-зʼєднання спричинить широкомовний шторм або флапінг MAC, переведіть порт міграції в admin-down або поверніть `multiDstPktAct` у `bd-flood` і відновіть знімок BD.'
        }
      ],
      cliTitles: [
        'Перевірка VNID Bridge Domain, групи GIPo та звʼязку з VRF на APIC (Simulated evidence)',
        'Перевірка конкретного BD VLAN, VXLAN VNID і GIPo на Node 113 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvBD` показує `BD-WEB-101` із виділеним `seg` VNID, `bcastP` GIPo (`225.x.x.x`) та `fvRsCtx` на `VRF-PROD`; на `Node 113` `show vlan extended` відображає апаратний VLAN BD, привʼязаний до `EPG-WEB` (`vlan-101`).',
      comparisonTable: {
        title: 'Традиційний Catalyst VLAN проти Cisco ACI Bridge Domain (fvBD)',
        headers: ['Властивість', 'Традиційний Catalyst VLAN', 'Cisco ACI Bridge Domain (`fvBD`)'],
        rows: [
          ['Ідентифікатор L2', '12-бітний 802.1Q VLAN ID (1–4094)', '24-бітний VXLAN VNID (`seg`, до 16M сегментів)'],
          ['Підмережі на L2-домен', '1 основний SVI (+ опційні secondary IP)', '0, 1 або кілька `fvSubnet` Anycast Gateway'],
          ['Межа безпеки', 'Один VLAN = вільна L2-комутація', 'Кілька EPG в 1 BD вимагають контрактів при `enforced` VRF'],
          ['Реплікація BUM', 'Флудинг усіма активними транками STP', 'IS-IS GIPo мультикаст (`225.0.0.0/15`) лише до leaf із цим BD'],
          ['Тегування на порті', 'Глобальний VLAN ID має збігатися на всіх транках', 'Локальний для порту `encap` VLAN, відображений у VNID BD']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два EPG (EPG-WEB-A та EPG-WEB-B) ділять BD-WEB-101 (10.101.1.0/24); хости в обох групах отримують ARP для 10.101.1.1, але не пінгують одне одного',
          causes: [
            'Інженери помилково вважали, що спільний `BD-WEB-101` автоматично дозволяє L2-звʼязність усередині підмережі.',
            'За `VRF-PROD` (`enforced`) навіть юнікаст між різними EPG в одному BD блокується в leaf TCAM без контракту `vzBrCP`.'
          ],
          resolution: [
            'Перевірте значення `pcTag` для `EPG-WEB-A` та `EPG-WEB-B` через `moquery -c fvAEPg` і перегляньте `show zoning-rule` на `Node 113`.',
            'Додайте явний контракт між `EPG-WEB-A` і `EPG-WEB-B` (або обʼєднайте їх в один EPG, якщо мікросегментація не потрібна).'
          ]
        },
        {
          symptom: 'Широкомовний трафік застарілого сервера на Node 113 не доходить до мовчазного пристрою резервного копіювання на Node 114 у тому ж BD',
          causes: [
            'Параметр `multiDstPktAct` на Bridge Domain було змінено з `bd-flood` на `drop` або `encap-flood`, тоді як порти використовують різні інкапсуляції (`vlan-101` проти `vlan-2101`).',
            'Статична привʼязка шляху на `Node 114` має режим `On-Demand` без активного лінку/хоста.'
          ],
          resolution: [
            'Перевірте `multiDstPktAct` через `moquery -c fvBD` і поверніть `bd-flood`, якщо L2-флудинг між різними інкапсуляціями потрібен.',
            'Перевірте `show vlan extended` на `Node 114`, щоб переконатися у програмуванні BD та інкапсуляції EPG.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ACI Bridge Domain — це не те саме, що VLAN?',
          a: 'B1-B2: VLAN — це лише локальний тег 802.1Q на фізичному порту чи лінку, тоді як Bridge Domain — це загальнофабричний логічний широкомовний домен L2 на базі VXLAN VNID. Деталі Senior: У `DC-ALPHA` `BD-WEB-101` охоплює `Node 111..114` через єдиний VXLAN VNID і групу GIPo (`225.x.x.x`), поки `EPG-WEB` привʼязує `vlan-101` на `Node 113` і `vlan-1101` через VMM на `Node 111` до того самого `BD-WEB-101`. Уточнення: Чи може один BD містити кілька EPG та кілька IP-підмереж? Так — один BD підтримує багато EPG і `fvSubnet`, але належить лише одному VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо EPG-A та EPG-B привʼязані до BD-WEB-101, що в них є спільним, а що блокується в режимі enforced VRF?',
          a: 'B1-B2: Вони поділяють L2-домен широкомовлення/ARP та Anycast Gateway, але юнікаст-трафік між EPG-A та EPG-B все одно блокується без контракту. Деталі Senior: За стандартного `multiDstPktAct=bd-flood` ARP-запити й широкомовлення розходяться по всьому BD, але leaf призначає різні `pcTag`/`sclass` для `EPG-A` і `EPG-B`. При `VRF-PROD` (`enforced`) TCAM `zoning-rule` дропає L2/L3 юнікаст без `vzBrCP`. Уточнення: Як зупинити навіть широкомовний/BUM трафік між різними інкапсуляціями в одному BD? Змінити `multiDstPktAct` з `bd-flood` на `encap-flood`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як ACI реплікує широкомовний і мультикаст-трафік між leaf для Bridge Domain без затоплення всієї фабрики?',
          a: 'B1-B2: APIC виділяє кожному Bridge Domain унікальну мультикаст-групу GIPo в андерлеї, тому пакети BUM доставляються лише на ті leaf, де реально розгорнуто цей BD. Деталі Senior: У `DC-ALPHA` `IS-IS` будує дерево мультикасту через `ALPHA-SPINE-101/102` для адреси `bcastP` (`225.0.0.0/15`) кожного BD. Leaf-комутатори без EPG у `BD-WEB-101` не підписуються на його GIPo і не отримують його BUM-кадрів. Уточнення: Що змінюється в Multi-Pod чи Multi-Site? Multi-Pod розширює GIPo через IPN за допомогою PIM-Bidir, тоді як Multi-Site використовує ingress-реплікацію на тунелях spine-to-ISN при `intersiteBumTrafficAllow`.',
          difficulty: 'Senior'
        },
        {
          q: 'Архітектор застосунків просить привʼязати BD-SHARED-DMZ одночасно до VRF-PROD та VRF-DEV, щоб обидва VRF ділили одну L2-підмережу. Поясніть, чому це неможливо і яке рішення правильне.',
          a: 'B1-B2: Bridge Domain може належати лише одному VRF (`fvRsCtx`), бо маршрутизація та власність Anycast Gateway не можуть бути двозначними між двома таблицями. Деталі Senior: `fvBD` має одиничний звʼязок `fvRsCtx`; якби два VRF ділили один L2 BD, відповіді ARP і зворотна маршрутизація від `10.101.1.1` зруйнували б ізоляцію VRF. Натомість розмістіть `BD-SHARED-DMZ` в одному VRF (наприклад, `VRF-SHARED`) і використайте `shared` підмережі з `global`-контрактом (`CON-SHARED-*`) для витоку маршрутів між `VRF-SHARED`, `VRF-PROD` і `VRF-DEV`. Уточнення: Що робити, якщо справді потрібен спільний L2-вихід на зовнішній фаєрвол? Термінувати два окремі BD або VLAN-субінтерфейси на фаєрволі (`L3Out` або `PBR`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування VNID, груп GIPo та поведінки кількох EPG у Bridge Domain',
        objectives: [
          'Перевірити `seg` VNID, адресу `bcastP` GIPo та привʼязку `fvRsCtx` для `BD-WEB-101`.',
          'Підтвердити, чому два EPG в одному BD потребують контракту для юнікасту попри спільний домен ARP.'
        ],
        steps: [
          'Виконайте `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'` на `APIC-ALPHA-01` і зафіксуйте `seg` та `bcastP`.',
          'Перевірте `show zoning-rule` на `Node 111` для двох EPG в одному BD у режимі `VRF-PROD` (`enforced`), щоб побачити відмову TCAM без контракту.'
        ]
      }
    },
    {
      title: 'Bridge Domains (fvBD) vs tradycyjne VLAN: zakres rozgłaszania L2 i wiele EPG w jednym BD',
      designBrief:
        'Odróżnij Bridge Domains (fvBD) w Cisco ACI od tradycyjnych VLAN Catalyst w EuroForge DC-ALPHA, mapując replikację BUM przez GIPo, powiązanie z VRF oraz współdzielenie L2 przez wiele EPG.',
      overview:
        'Jednym z najczęstszych błędów przy przejściu z Catalyst IOS-XE na Cisco ACI jest utożsamianie **Bridge Domain (`fvBD`)** z tradycyjnym **VLAN**. W ACI Bridge Domain jest **ogólnofabrycznym kontenerem domeny rozgłoszeniowej Layer 2** wspieranym przez własny **24-bitowy VXLAN VNID** oraz **grupę multicast GIPo (`225.0.0.0/15`)**, powiązanym z **dokładnie jednym VRF (`fvRsCtx`)**. Bridge Domain może zawierać zero, jedną lub wiele podsieci IP (`fvSubnet`) i obsługiwać jeden lub wiele EPG (`fvAEPg`), podczas gdy tag 802.1Q VLAN na porcie leafa jest wyłącznie lokalnym identyfikatorem enkapsulacji.',
      keyConcepts: [
        {
          term: 'Bridge Domain jako kontener rozgłoszeniowy L2 / VNID (nie VLAN)',
          detail: 'W `TEN-PRODUCTION` obiekt `BD-WEB-101` otrzymuje unikalny w całej fabryce BD VNID (`16xxx`). Każdy leaf z wdrożonym `EPG-WEB` mapuje swoją lokalną enkapsulację portu (`vlan-101` lub `vlan-2101`) na ten sam VNID `BD-WEB-101`.'
        },
        {
          term: 'Ścisła relacja `1 BD : 1 VRF` (`fvRsCtx`)',
          detail: 'Każdy `fvBD` musi łączyć się dokładnie z jednym `fvCtx` (`VRF-PROD`). Pojedynczy BD nie może rozciągać się na dwa VRF, natomiast jeden VRF (`VRF-PROD`) zazwyczaj utrzymuje dziesiątki BD (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`, `BD-ERP-104`).'
        },
        {
          term: 'Grupa multicast GIPo dla replikacji BUM (`bcastP`)',
          detail: 'APIC przypisuje każdemu BD adres Group IP Outer (GIPo) z zakresu `225.0.0.0/15` w warstwie underlay IS-IS. Ruch Broadcast, Unknown Unicast (w trybie flood) i Multicast (BUM) jest replikowany wyłącznie do leafów hostujących ten BD.'
        },
        {
          term: 'Wiele EPG współdzielących jeden Bridge Domain (`N EPG : 1 BD`)',
          detail: 'Dwa EPG (`EPG-WEB-A` i `EPG-WEB-B`) podpięte do `BD-WEB-101` dzielą wspólną domenę rozgłoszeniową L2 oraz bramę Anycast Gateway `10.101.1.1/24`, lecz ruch unicast L2/L3 między nimi pozostaje zablokowany w `VRF-PROD` (`enforced`) bez kontraktu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wewnętrzne przekazywanie Bridge Domain i mapowanie wielu EPG',
          detail:
            'Topologia BD-to-EPG w EuroForge `TEN-PRODUCTION` (`VRF-PROD`):\n```\n[VRF-PROD (fvCtx)] <--- fvRsCtx --- [BD-WEB-101 (fvBD, VNID 16001, GIPo 225.1.10.1)]\n                                        |-- fvSubnet: 10.101.1.1/24 (Anycast GW)\n                                        |-- EPG-WEB-STATIC (encap vlan-101 on Node 113)\n                                        |-- EPG-WEB-VMM    (encap vlan-1101 on Node 111)\n                                        * Shared L2 Broadcast; Contract Needed Between EPGs!\n```'
        },
        {
          title: 'Tryby Multi-Destination Flooding (`bd-flood` vs `encap-flood` i `drop`)',
          detail: 'Domyślnie `multiDstPktAct` ma wartość `bd-flood`, więc ruch BUM zalewa wszystkie EPG/enkapsulacje wewnątrz BD. Ustawienie `encap-flood` ogranicza zalewanie wyłącznie do tego samego wejściowego VLAN enkapsulacji, a `drop` całkowicie wyłącza rozsyłanie multi-destination.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj docelowy VRF (`VRF-PROD`), adresację bramy oraz brak pętli STP/L2 na przełącznikach zewnętrznych przed podłączeniem wielu portów do jednego `fvBD`. Ryzyko operacyjne: zmostkowanie dwóch zewnętrznych VLAN Catalyst w jednym `fvBD` bez `MCP` tworzy pętlę L2 między leafami; zmiana `fvRsCtx` na aktywnym BD resetuje wszystkie punkty końcowe i sprzętowy VNID.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: utwórz migawkę `uni/tn-TEN-PRODUCTION/BD-BD-WEB-101` przed zmianą `fvRsCtx` lub `multiDstPktAct`. Jeśli zewnętrzne mostkowanie L2 wywoła burzę rozgłoszeniową lub niestabilność MAC, wyłącz administracyjnie nowo dodany port migracyjny albo przywróć `multiDstPktAct` na `bd-flood` i wgraj migawkę BD.'
        }
      ],
      cliTitles: [
        'Inspekcja VNID Bridge Domain, grupy GIPo i powiązania VRF na APIC (Simulated evidence)',
        'Weryfikacja konkretnego BD VLAN, VXLAN VNID i GIPo na Node 113 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvBD` pokazuje `BD-WEB-101` z przydzielonym `seg` VNID, `bcastP` GIPo (`225.x.x.x`) oraz `fvRsCtx` wskazującym na `VRF-PROD`; na `Node 113` `show vlan extended` wyświetla sprzętowy VLAN BD powiązany z `EPG-WEB` (`vlan-101`).',
      comparisonTable: {
        title: 'Tradycyjny Catalyst VLAN vs Cisco ACI Bridge Domain (fvBD)',
        headers: ['Właściwość', 'Tradycyjny Catalyst VLAN', 'Cisco ACI Bridge Domain (`fvBD`)'],
        rows: [
          ['Identyfikator L2', '12-bitowy 802.1Q VLAN ID (1–4094)', '24-bitowy VXLAN VNID (`seg`, do 16M segmentów)'],
          ['Podsieci w domenie L2', '1 główny SVI (+ opcjonalne secondary IP)', '0, 1 lub wiele `fvSubnet` Anycast Gateway'],
          ['Granica bezpieczeństwa', 'Ten sam VLAN = swobodne przełączanie L2', 'Wiele EPG w 1 BD nadal wymaga kontraktów w `enforced` VRF'],
          ['Replikacja BUM', 'Rozsyłane po wszystkich aktywnych trunkach STP', 'IS-IS GIPo multicast (`225.0.0.0/15`) tylko do leafów z danym BD'],
          ['Tagowanie na porcie', 'Globalny VLAN ID musi zgadzać się na trunkach', 'Lokalny dla portu `encap` VLAN mapowany na VNID BD']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa EPG (EPG-WEB-A i EPG-WEB-B) współdzielą BD-WEB-101 (10.101.1.0/24); hosty w obu grupach rozwiązują ARP dla 10.101.1.1, ale nie pingują się nawzajem',
          causes: [
            'Inżynierowie założyli, że wspólny `BD-WEB-101` automatycznie zezwala na łączność L2 wewnątrz podsieci.',
            'W trybie `VRF-PROD` (`enforced`) nawet ruch unicast między EPG w tym samym BD jest odrzucany w TCAM bez kontraktu `vzBrCP`.'
          ],
          resolution: [
            'Sprawdź wartości `pcTag` dla `EPG-WEB-A` i `EPG-WEB-B` przez `moquery -c fvAEPg` oraz przeanalizuj `show zoning-rule` na `Node 113`.',
            'Dodaj jawny kontrakt między `EPG-WEB-A` i `EPG-WEB-B` (lub scal je w jeden EPG, jeśli mikrosegmentacja nie jest wymagana).'
          ]
        },
        {
          symptom: 'Ruch rozgłoszeniowy ze starszego serwera na Node 113 nie dociera do cichego urządzenia backupowego na Node 114 w tym samym BD',
          causes: [
            'Atrybut `multiDstPktAct` na Bridge Domain zmieniono z `bd-flood` na `drop` lub `encap-flood`, podczas gdy porty używają różnych enkapsulacji (`vlan-101` vs `vlan-2101`).',
            'Statyczne powiązanie ścieżki na `Node 114` używa trybu `On-Demand` bez aktywnego łącza/punktu końcowego.'
          ],
          resolution: [
            'Sprawdź `multiDstPktAct` przez `moquery -c fvBD` i przywróć `bd-flood`, jeśli zalewanie L2 między różnymi enkapsulacjami jest celowe.',
            'Zweryfikuj `show vlan extended` na `Node 114`, aby upewnić się, że BD oraz enkapsulacja EPG są zaprogramowane sprzętowo.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ACI Bridge Domain nie jest tym samym co VLAN?',
          a: 'B1-B2: VLAN jest jedynie lokalnym tagiem 802.1Q na porcie lub kablu, natomiast Bridge Domain to ogólnofabryczna logiczna domena rozgłoszeniowa L2 oparta na VXLAN VNID. Szczegóły Senior: W `DC-ALPHA` `BD-WEB-101` rozciąga się na `Node 111..114` przy użyciu jednego VXLAN VNID i grupy GIPo (`225.x.x.x`), podczas gdy `EPG-WEB` mapuje `vlan-101` na `Node 113` oraz `vlan-1101` przez VMM na `Node 111` do dokładnie tego samego `BD-WEB-101`. Pytanie uzupełniające: Czy jeden BD może zawierać wiele EPG i wiele podsieci IP? Tak — jeden BD obsługuje wiele EPG oraz `fvSubnet`, ale należy tylko do jednego VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli EPG-A i EPG-B są podpięte do BD-WEB-101, co jest współdzielone, a co blokowane w trybie enforced VRF?',
          a: 'B1-B2: Współdzielą one domenę rozgłoszeniową/ARP oraz bramę Anycast Gateway, ale ruch unicast między EPG-A i EPG-B nadal wymaga kontraktu. Szczegóły Senior: Przy domyślnym `multiDstPktAct=bd-flood` ramki rozgłoszeniowe i ARP zalewają cały BD, lecz przełącznik leaf przydziela różne wartości `pcTag`/`sclass` dla `EPG-A` i `EPG-B`. Gdy `VRF-PROD` jest `enforced`, TCAM `zoning-rule` blokuje unicast L2/L3 bez reguły `vzBrCP`. Pytanie uzupełniające: Jak zatrzymać nawet zalewanie rozgłoszeniowe/BUM między różnymi enkapsulacjami w jednym BD? Zmienić `multiDstPktAct` z `bd-flood` na `encap-flood`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób ACI replikuje ruch rozgłoszeniowy i multicast między leafami dla Bridge Domain bez zalewania całej fabryki?',
          a: 'B1-B2: APIC przydziela każdemu Bridge Domain unikalną grupę multicast GIPo w warstwie underlay, dzięki czemu ramki BUM trafiają tylko do leafów, na których ten BD jest faktycznie wdrożony. Szczegóły Senior: W `DC-ALPHA` protokół `IS-IS` buduje drzewo multicast przez `ALPHA-SPINE-101/102` dla adresu `bcastP` (`225.0.0.0/15`) każdego BD. Przełączniki leaf bez żadnych EPG w `BD-WEB-101` nie dołączają do jego grupy GIPo i nie otrzymują jego ramek BUM. Pytanie uzupełniające: Co zmienia się w Multi-Pod lub Multi-Site? Multi-Pod rozszerza GIPo przez IPN za pomocą PIM-Bidir, a Multi-Site używa replikacji wejściowej na tunelach spine-to-ISN po włączeniu `intersiteBumTrafficAllow`.',
          difficulty: 'Senior'
        },
        {
          q: 'Architekt aplikacji prosi o podpięcie BD-SHARED-DMZ jednocześnie do VRF-PROD i VRF-DEV, aby oba VRF dzieliły jedną podsieć L2. Wyjaśnij, dlaczego to niemożliwe i co zastosować.',
          a: 'B1-B2: Bridge Domain może być podpięty tylko do jednego VRF (`fvRsCtx`), ponieważ trasowanie i własność bramy Anycast Gateway nie mogą być niejednoznaczne między dwiema tablicami. Szczegóły Senior: `fvBD` ma pojedynczą relację `fvRsCtx`; gdyby dwa VRF dzieliły jeden L2 BD, odpowiedzi ARP i trasowanie powrotne z `10.101.1.1` złamałyby izolację VRF. Zamiast tego umieść `BD-SHARED-DMZ` w jednym VRF (np. `VRF-SHARED`) i użyj zakresów `shared` na podsieciach z kontraktem `global` (`CON-SHARED-*`) do wycieku tras między `VRF-SHARED`, `VRF-PROD` i `VRF-DEV`. Pytanie uzupełniające: Co zrobić, jeśli naprawdę wymagane jest współdzielone L2 do zewnętrznej zapory? Zakończyć dwa osobne BD lub podinterfejsy VLAN na zaporze (`L3Out` lub `PBR`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie VNID Bridge Domain, grup GIPo i zachowania wielu EPG',
        objectives: [
          'Zweryfikować `seg` VNID, adres `bcastP` GIPo oraz powiązanie `fvRsCtx` dla `BD-WEB-101`.',
          'Udowodnić, dlaczego dwa EPG w jednym BD wymagają kontraktu dla ruchu unicast mimo wspólnej domeny ARP.'
        ],
        steps: [
          'Odpytaj `BD-WEB-101` za pomocą `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'` na `APIC-ALPHA-01` i zapisz `seg` oraz `bcastP`.',
          'Sprawdź `show zoning-rule` na `Node 111` dla dwóch EPG współdzielących jeden BD w `VRF-PROD` (`enforced`), aby potwierdzić blokadę TCAM bez kontraktu.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-ten-bd-unicast-routing-unk-ucast
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-bd-unicast-routing-unk-ucast',
    {
      title: 'Налаштування BD: Unicast Routing, L2 Unknown Unicast (Hardware Proxy проти Flood), Unknown Multicast (Flood проти Optimized) та Anycast GW MAC',
      designBrief:
        'Налаштуйте параметри просування Bridge Domain (unicastRoute, unkMacUcastAct, unkMcastAct, Anycast GW MAC) для робочих навантажень EuroForge DC-ALPHA, запобігаючи втратам тихих хостів і колізіям MAC.',
      overview:
        'Чотири ключові прапорці Bridge Domain (`fvBD`) визначають, чи працює ACI як **масштабована L3-оптимізована фабрика**, чи як **традиційний L2-комутатор із флудингом**: **`unicastRoute`**, **`L2 Unknown Unicast (unkMacUcastAct)`**, **`L3 Unknown Multicast (unkMcastAct)`** і **`Custom/Anycast Gateway MAC (mac)`**. Неправильне налаштування цих параметрів є основною причиною втрати пакетів тихих хостів (кластерні VIP/NLB), відсутності вивчення IP у таблиці кінцевих точок (`EPM`) та небажаних зовнішніх L2-петель.',
      keyConcepts: [
        {
          term: '`Unicast Routing` (`unicastRoute`: `yes` проти `no`)',
          detail: 'При `yes` (типово на `BD-WEB-101`..`BD-ERP-104`) ACI створює всюдисущий Anycast Gateway SVI на leaf і вивчає **MAC + IP** в EPM/COOP. Значення `no` переводить BD у режим **L2-only** (шлюз на зовнішньому маршрутизаторі/фаєрволі), вимикаючи SVI-маршрутизацію та вивчення IP.'
        },
        {
          term: '`L2 Unknown Unicast` (`unkMacUcastAct`: `proxy` проти `flood`)',
          detail: 'У режимі **`Hardware Proxy` (`proxy`)** leaf пересилає пакети на невідомі MAC до проксі Spine COOP (`0x...`) замість флудингу, суттєво знижуючи шум. Для **тихих хостів** або пасивних VIP фаєрвола вмикайте **`Flood` (`flood`)**, щоб leaf зміг їх знайти.'
        },
        {
          term: '`L3 Unknown Multicast` (`unkMcastAct`: `flood` проти `opt-flood`)',
          detail: '`flood` надсилає невідомий мультикаст усім leaf у BD через GIPo, тоді як **`opt-flood` (Optimized Flood)** використовує IGMP/MLD snooping та дерева мультикасту spine для доставки лише до зацікавлених отримувачів і mrouter-портів.'
        },
        {
          term: 'Типовий фабричний Anycast Gateway MAC (`00:22:BD:F8:19:FF`) проти кастомного BD MAC',
          detail: 'Кожен маршрутизований BD за замовчуванням використовує спільний віртуальний MAC **`00:22:BD:F8:19:FF`** на всіх leaf. Перевизначайте `mac` BD *лише* тоді, коли два окремі BD зʼєднані через зовнішній L2-комутатор/прозорий фаєрвол або ПЗ відхиляє однакові MAC на субінтерфейсах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шлях просування Hardware Proxy проти Flood для невідомого L2 Unicast',
          detail:
            'Шлях Data-Plane усередині EuroForge `BD-WEB-101` (`Node 113` -> `Node 114`):\n```\n[Hardware Proxy Mode: unkMacUcastAct = proxy]\n  Leaf 113 (MAC miss) --iVXLAN--> [Spine COOP Proxy] --COOP Hit--> [Leaf 114]\n  * If MAC absent in COOP -> DROPPED at Spine! (Silent host unreachable!)\n\n[Flood Mode: unkMacUcastAct = flood]\n  Leaf 113 (MAC miss) --GIPo Multicast 225.x.x.x--> [All Leaves in BD-WEB-101]\n  * Reaches silent host on Leaf 114; reply populates EPM + COOP.\n```'
        },
        {
          title: 'Чому `unicastRoute=no` вимикає вивчення IP-адрес кінцевих точок',
          detail: 'У L2-only BD (`unicastRoute=no`) ACI очікує, що шлюзом за замовчуванням володіє зовнішній маршрутизатор (`FW-ALPHA-HA` або SVI Catalyst). Тому ACI вимикає ARP gleaning і припиняє запис IP у таблицю EPM leaf — покладаючись суто на MAC-комутацію (IP-селектори uSeg/ESG у такому BD не працюватимуть).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: зʼясуйте наявність тихих вузлів (інтерфейси СГД, NLB, пасивні VIP) та зовнішніх L2-перемичок між BD перед вибором `proxy`/`flood` або зміною `mac`. Операційний ризик: зміна `mac` (Anycast Gateway MAC) на живому `BD-WEB-101` змушує всі підключені сервери оновити ARP; до завершення ARP-таймауту або GARP весь маршрутизований трафік через `10.101.1.1` падає.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: збережіть JSON-атрибути `BD-WEB-101` перед зміною `unicastRoute`, `unkMacUcastAct` чи `mac`. Якщо `proxy` блокує тихий VIP, негайно перемкніть його назад на `flood` + `arpFlood=yes`; якщо кастомний `mac` зупинив сервери, поверніть `00:22:BD:F8:19:FF` та ініціюйте пінг/GARP.'
        }
      ],
      cliTitles: [
        'Аудит Unicast Routing, Unknown Unicast/Multicast та Anycast MAC у BD на APIC (Simulated evidence)',
        'Перевірка програмування Anycast Gateway SVI і MAC на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `BD-WEB-101`..`BD-ERP-104` із `unicastRoute: yes`, `unkMacUcastAct: proxy`, `unkMcastAct: flood` (або `opt-flood`) і `mac: 00:22:BD:F8:19:FF`; на `Node 111` `show interface vlan` показує активний Anycast SVI з `0022.bdf8.19ff`.',
      comparisonTable: {
        title: 'Матриця впливу прапорців просування Bridge Domain',
        headers: ['Параметр BD', 'Типове / Продакшн значення', 'Альтернатива', 'Коли змінювати типове значення'],
        rows: [
          ['`unicastRoute`', '`yes` (L3 SVI + вивчення IP)', '`no` (L2-only BD)', 'Зовнішній фаєрвол/маршрутизатор тримає шлюз під час L2-міграції'],
          ['`unkMacUcastAct`', '`proxy` (пошук через Spine COOP)', '`flood` (BD GIPo флудинг)', 'Тихі хости, кластери NLB або пасивні HA VIP без вихідного трафіку'],
          ['`unkMcastAct`', '`flood` (стандартний BD флудинг)', '`opt-flood` (IGMP snooping)', 'Інтенсивний мультикаст/відеопотоки лише до активних підписників'],
          ['`mac` (Gateway MAC)', '`00:22:BD:F8:19:FF`', 'Унікальний кастомний MAC на BD', 'Два BD зʼєднані зовні по L2 або ПЗ відхиляє однакові vMAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Пасивний інтерфейс моніторингу СГД у BD-ERP-104 не відповідає на ARP/ICMP, доки адміністратор не пінгане назовні з консолі СГД',
          causes: [
            '`BD-ERP-104` працює з `unkMacUcastAct: proxy` та `arpFlood: no`.',
            'Через відсутність вихідного трафіку MAC пристрою зістарився в Leaf EPM і Spine COOP, тому Spine proxy відкидає запити.'
          ],
          resolution: [
            'Змініть `unkMacUcastAct` на `BD-ERP-104` з `proxy` на `flood` і ввімкніть `arpFlood: yes` (або додайте статичний `fvIp`).',
            'Перевірте `show endpoint` на leaf після відповіді ARP.'
          ]
        },
        {
          symptom: 'Після міграції L2-only VLAN із Catalyst в ACI з unicastRoute=no IP-правила uSeg EPG та L3-контракти не класифікують хости',
          causes: [
            'При `unicastRoute=no` ACI пригнічує вивчення IP у EPM (`show endpoint` відображає лише MAC з IP `0.0.0.0`).',
            'IP-селектори uSeg/ESG та L3-політики залежать від привʼязки IP-до-pcTag.'
          ],
          resolution: [
            'Перевірте можливість перенесення шлюзу в ACI (`unicastRoute=yes` + `fvSubnet`) або використовуйте виключно MAC/VLAN-EPG політики при `unicastRoute=no`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що саме робить `L2 Unknown Unicast = Hardware Proxy` у data plane ACI і коли його потрібно змінювати на `Flood`?',
          a: 'B1-B2: `Hardware Proxy` надсилає кадри з невідомим MAC призначення на Spine замість флудингу по всіх leaf, заощаджуючи смугу, тоді як `Flood` розсилає їх по BD для виявлення тихих хостів. Деталі Senior: На `ALPHA-LEAF-101` промах у локальній таблиці MAC інкапсулює пакет на Anycast TEP Spine COOP (`proxy`). Якщо пасивний прилад нічого не передавав і зник із COOP (`900s`), Spine дропне пакет. Увімкнення `unkMacUcastAct=flood` реплікує кадр через GIPo (`225.x.x.x`) на всі leaf із цим BD. Уточнення: Який супутній параметр BD зазвичай теж вмикають разом із `flood` для тихих хостів? `ARP Flooding = yes`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається з таблицею EPM і шлюзами Anycast Gateway, якщо зняти прапорець `Unicast Routing` (`unicastRoute=no`) на Bridge Domain?',
          a: 'B1-B2: Вимкнення `Unicast Routing` перетворює BD на суто L2-домен — ACI видаляє Anycast Gateway SVI і припиняє вивчати IP-адреси хостів. Деталі Senior: За `unicastRoute=no` шлюзи `fvSubnet` не програмуються як SVI на leaf-комутаторах, а `show endpoint` показує лише MAC-адреси без IP. Цей режим потрібен для L2-розширення під час міграції, коли шлюз ще на Catalyst чи фаєрволі. Уточнення: Чому IP-базовані uSeg EPG та ESG не працюють на L2-only BD? Бо ACI не зіставляє IP-селектори без вивчення IP в EPM.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому всі маршрутизовані Bridge Domain в ACI за замовчуванням мають однаковий Anycast Gateway MAC (`00:22:BD:F8:19:FF`) і коли це спричиняє збій?',
          a: 'B1-B2: Оскільки кожен BD є окремим L2-доменом, спільний віртуальний MAC заощаджує ресурси MAC-таблиць і забезпечує єдину маршрутизацію Anycast на всіх leaf. Деталі Senior: Збій виникає лише тоді, коли два різні BD випадково зʼєднані зовні (через помилковий транк Catalyst або прозорий L2-прилад), або коли спеціалізоване кластерне ПЗ відхиляє однаковий MAC шлюзу на двох VLAN-субінтерфейсах — тоді призначення унікального `mac` на BD вирішує конфлікт. Уточнення: Що станеться одразу після зміни `mac` на живому BD? Підключені сервери зберігатимуть старий запис ARP до завершення таймауту, якщо не надіслати GARP.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте `Flood` та `Optimized Flood` (`opt-flood`) для L3 Unknown Multicast (`unkMcastAct`) у фабриці ЦОД.',
          a: 'B1-B2: `Flood` розсилає невідомий мультикаст на всі leaf у BD, тоді як `Optimized Flood` використовує IGMP/PIM snooping для доставки лише на leaf з активними отримувачами або мультикаст-маршрутизаторами. Деталі Senior: У `DC-ALPHA` звичайні сервіси `BD-WEB-101` стабільно працюють з `flood` (або `opt-flood`), але високопродуктивні потоки телеметрії/відео виграють від `opt-flood` + IGMP Snooping Policy, що береже пропускну здатність. Врахуйте, що `opt-flood` вимагає коректних IGMP Join від отримувачів. Уточнення: Яка політика BD працює в парі з `opt-flood`? `IGMP Snooping Policy` (`igmpSnoopPol`), привʼязана до BD.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка Hardware Proxy, Anycast MAC та стану Unicast Routing',
        objectives: [
          'Порівняти `BD-WEB-101` (`unicastRoute=yes`, `proxy`) з L2-only BD (`unicastRoute=no`, `flood`).',
          'Перевірити наявність SVI з `00:22:BD:F8:19:FF` на `Node 111` та `Node 113`.'
        ],
        steps: [
          'Виконайте запит атрибутів `BD-WEB-101` через `moquery -c fvBD` на `APIC-ALPHA-01`.',
          'Запустіть `show interface vlan` і `show endpoint` на `Node 111`, щоб переконатися у вивченні IP+MAC при `unicastRoute=yes`.'
        ]
      }
    },
    {
      title: 'Ustawienia BD: Unicast Routing, L2 Unknown Unicast (Hardware Proxy vs Flood), Unknown Multicast (Flood vs Optimized) i Anycast GW MAC',
      designBrief:
        'Dobierz flagi przekazywania Bridge Domain (unicastRoute, unkMacUcastAct, unkMcastAct, Anycast GW MAC) dla obciążeń EuroForge DC-ALPHA, zapobiegając utracie cichych hostów i kolizjom adresów MAC.',
      overview:
        'Cztery główne flagi Bridge Domain (`fvBD`) decydują o tym, czy ACI działa jak **skalowalna fabryka zoptymalizowana pod L3**, czy jak **tradycyjny przełącznik L2 z zalewaniem**: **`unicastRoute`**, **`L2 Unknown Unicast (unkMacUcastAct)`**, **`L3 Unknown Multicast (unkMcastAct)`** oraz **`Custom/Anycast Gateway MAC (mac)`**. Błędna konfiguracja tych opcji jest najczęstszą przyczyną gubienia pakietów cichych hostów (klastry VIP/NLB), braku nauki IP w tablicy punktów końcowych (`EPM`) oraz niezamierzonych zewnętrznych pętli L2.',
      keyConcepts: [
        {
          term: '`Unicast Routing` (`unicastRoute`: `yes` vs `no`)',
          detail: 'Gdy `yes` (domyślnie dla `BD-WEB-101`..`BD-ERP-104`), ACI programuje rozproszony SVI Anycast Gateway na leafach i uczy się **MAC + IP** w EPM/COOP. Ustawienie `no` zmienia BD w tryb **L2-only** (brama na zewnętrznym routerze/zaporze), wyłączając trasowanie SVI i naukę IP.'
        },
        {
          term: '`L2 Unknown Unicast` (`unkMacUcastAct`: `proxy` vs `flood`)',
          detail: 'W trybie **`Hardware Proxy` (`proxy`)** leaf kieruje nieznane docelowe MAC do proxy Spine COOP (`0x...`) zamiast zalewania całego BD, mocno redukując szum. Dla **cichych hostów** lub pasywnych VIP zapór ustaw **`Flood` (`flood`)**, aby leaf mógł je odnaleźć.'
        },
        {
          term: '`L3 Unknown Multicast` (`unkMcastAct`: `flood` vs `opt-flood`)',
          detail: '`flood` rozsyła nieznany multicast do wszystkich leafów w BD przez GIPo, natomiast **`opt-flood` (Optimized Flood)** używa IGMP/MLD snooping oraz drzew multicast spine do dostarczania ruchu wyłącznie do zainteresowanych odbiorców i routerów mrouter.'
        },
        {
          term: 'Domyślny Anycast Gateway MAC (`00:22:BD:F8:19:FF`) vs własny MAC BD',
          detail: 'Każdy trasowany BD domyślnie używa wspólnego wirtualnego adresu MAC **`00:22:BD:F8:19:FF`** na wszystkich leafach. Nadpisuj `mac` BD *wyłącznie*, gdy dwa osobne BD są zmostkowane zewnętrznie przez przełącznik L2/przezroczystą zaporę lub aplikacja odrzuca identyczne MAC bramy na różnych podinterfejsach.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ścieżka przekazywania Hardware Proxy vs Flood dla nieznanego L2 Unicast',
          detail:
            'Ścieżka Data-Plane wewnątrz EuroForge `BD-WEB-101` (`Node 113` -> `Node 114`):\n```\n[Hardware Proxy Mode: unkMacUcastAct = proxy]\n  Leaf 113 (MAC miss) --iVXLAN--> [Spine COOP Proxy] --COOP Hit--> [Leaf 114]\n  * If MAC absent in COOP -> DROPPED at Spine! (Silent host unreachable!)\n\n[Flood Mode: unkMacUcastAct = flood]\n  Leaf 113 (MAC miss) --GIPo Multicast 225.x.x.x--> [All Leaves in BD-WEB-101]\n  * Reaches silent host on Leaf 114; reply populates EPM + COOP.\n```'
        },
        {
          title: 'Dlaczego `unicastRoute=no` wyłącza naukę adresów IP punktów końcowych',
          detail: 'W trybie L2-only (`unicastRoute=no`) ACI zakłada, że bramą domyślną zarządza zewnętrzny router (`FW-ALPHA-HA` lub SVI Catalyst). Dlatego ACI wyłącza ARP gleaning i przestaje zapisywać adresy IP w tablicy EPM leafa — polegając wyłącznie na przekazywaniu MAC (selektory IP dla uSeg/ESG nie zadziałają na BD L2-only).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj obecność cichych hostów (interfejsy macierzy, NLB, pasywne VIP) oraz zewnętrznych połączeń L2 między BD przed wyborem `proxy`/`flood` lub zmianą `mac`. Ryzyko operacyjne: zmiana `mac` (Anycast Gateway MAC) na działającym `BD-WEB-101` wymusza odświeżenie ARP na wszystkich serwerach; do czasu wygaśnięcia ARP lub GARP cały ruch trasowany przez `10.101.1.1` ulega przerwaniu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz atrybuty JSON `BD-WEB-101` przed zmianą `unicastRoute`, `unkMacUcastAct` lub `mac`. Jeśli tryb `proxy` zablokuje cichy VIP, natychmiast przywróć `flood` + `arpFlood=yes`; jeśli własny `mac` zatrzyma ruch serwerów, przywróć `00:22:BD:F8:19:FF` i wymuś ping/GARP do bramy.'
        }
      ],
      cliTitles: [
        'Audyt Unicast Routing, Unknown Unicast/Multicast i Anycast MAC na BD w APIC (Simulated evidence)',
        'Weryfikacja programowania SVI Anycast Gateway i MAC na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza dla `BD-WEB-101`..`BD-ERP-104` parametry `unicastRoute: yes`, `unkMacUcastAct: proxy`, `unkMcastAct: flood` (lub `opt-flood`) oraz `mac: 00:22:BD:F8:19:FF`; na `Node 111` `show interface vlan` wykazuje aktywny SVI Anycast z `0022.bdf8.19ff`.',
      comparisonTable: {
        title: 'Macierz wpływu flag przekazywania Bridge Domain',
        headers: ['Parametr BD', 'Wartość domyślna / produkcyjna', 'Wartość alternatywna', 'Kiedy zmieniać wartość domyślną'],
        rows: [
          ['`unicastRoute`', '`yes` (L3 SVI + nauka IP)', '`no` (L2-only BD)', 'Zewnętrzna zapora/router utrzymuje bramę podczas migracji L2'],
          ['`unkMacUcastAct`', '`proxy` (zapytanie Spine COOP)', '`flood` (zalewanie GIPo BD)', 'Ciche hosty, klastry NLB lub pasywne HA VIP bez ruchu wychodzącego'],
          ['`unkMcastAct`', '`flood` (standardowe zalewanie BD)', '`opt-flood` (IGMP snooping)', 'Intensywny multicast/wideo dostarczany tylko aktywnym odbiorcom'],
          ['`mac` (Gateway MAC)', '`00:22:BD:F8:19:FF`', 'Unikalny własny MAC na BD', 'Dwa BD spięte zewnętrznie w L2 lub aplikacja odrzucająca powielony vMAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pasywny interfejs monitorujący macierzy w BD-ERP-104 nie odpowiada na ARP/ICMP, dopóki administrator nie wyśle pingu na zewnątrz z konsoli macierzy',
          causes: [
            '`BD-ERP-104` używa `unkMacUcastAct: proxy` oraz `arpFlood: no`.',
            'Ponieważ cichy host nie wysyłał pakietów, jego MAC wygasł w Leaf EPM i Spine COOP, przez co Spine proxy odrzuca nieznane próby unicast.'
          ],
          resolution: [
            'Zmień `unkMacUcastAct` na `BD-ERP-104` z `proxy` na `flood` oraz włącz `arpFlood: yes` (lub dodaj statyczny `fvIp`).',
            'Sprawdź `show endpoint` na leafie natychmiast po odpowiedzi ARP.'
          ]
        },
        {
          symptom: 'Po migracji L2-only VLAN z Catalyst do ACI z unicastRoute=no reguły uSeg EPG oparte na IP i kontrakty L3 nie klasyfikują punktów końcowych',
          causes: [
            'Przy `unicastRoute=no` ACI wstrzymuje naukę IP w EPM (`show endpoint` pokazuje wyłącznie MAC z IP `0.0.0.0`).',
            'Selektory IP uSeg/ESG oraz trasowane kontrakty wymagają mapowania IP-do-pcTag.'
          ],
          resolution: [
            'Zweryfikuj przeniesienie bramy do ACI (`unicastRoute=yes` + `fvSubnet`) lub utrzymaj polityki oparte wyłącznie na MAC/VLAN-EPG przy `unicastRoute=no`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dokładnie robi `L2 Unknown Unicast = Hardware Proxy` w płaszczyźnie danych ACI i kiedy należy zmienić je na `Flood`?',
          a: 'B1-B2: `Hardware Proxy` kieruje ramki dla nieznanych adresów MAC do przełączników Spine zamiast zalewać wszystkie leafy, oszczędzając pasmo, natomiast `Flood` rozgłasza je w całym BD, by ciche hosty mogły odpowiedzieć. Szczegóły Senior: Na `ALPHA-LEAF-101` brak wpisu MAC w lokalnym EPM enkapsuluje ramkę do Anycast TEP Spine COOP (`proxy`). Jeśli cichy host nigdy nie nadawał i wygasł w COOP (`900s`), Spine odrzuca pakiet. Włączenie `unkMacUcastAct=flood` replikuje ramkę przez grupę GIPo (`225.x.x.x`) do każdego leafa z tym BD. Pytanie uzupełniające: Jakie pokrewne ustawienie BD zazwyczaj włącza się razem z `flood` dla cichych hostów? `ARP Flooding = yes`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co dzieje się z nauką w tablicy EPM i bramami Anycast Gateway po odznaczeniu `Unicast Routing` (`unicastRoute=no`) na Bridge Domain?',
          a: 'B1-B2: Wyłączenie `Unicast Routing` zamienia BD w czystą domenę L2 — ACI usuwa SVI Anycast Gateway i przestaje uczyć się adresów IP punktów końcowych. Szczegóły Senior: Przy `unicastRoute=no` bramy `fvSubnet` nie są programowane jako rozproszone SVI na leafach, a `show endpoint` wyświetla wyłącznie adresy MAC bez IP. Tryb ten służy do migracji z rozszerzeniem L2, gdy bramą zarządza zewnętrzny Catalyst lub zapora. Pytanie uzupełniające: Dlaczego uSeg EPG i ESG oparte na IP zawodzą na BD L2-only? Ponieważ ACI nie dopasuje selektorów IP bez nauki IP w EPM.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego wszystkie trasowane Bridge Domain w ACI domyślnie korzystają z identycznego Anycast Gateway MAC (`00:22:BD:F8:19:FF`) i kiedy powoduje to awarię?',
          a: 'B1-B2: Ponieważ każdy BD to osobna domena L2, współdzielenie jednego wirtualnego MAC oszczędza zasoby tablic MAC i umożliwia spójny routing Anycast na każdym leafie. Szczegóły Senior: Awarie występują wyłącznie wtedy, gdy dwa różne BD zostaną przypadkowo zmostkowane zewnętrznie (np. błędny trunk Catalyst lub przezroczyste urządzenie L2) albo specjalistyczny klaster odrzuca ten sam MAC bramy na dwóch podinterfejsach VLAN — wtedy własny `mac` na BD rozwiązuje kolizję. Pytanie uzupełniające: Co dzieje się natychmiast po zmianie `mac` na działającym BD? Podłączone serwery utrzymują stary wpis ARP do wygaśnięcia czasu życia, jeśli nie wymusi się GARP.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj `Flood` vs `Optimized Flood` (`opt-flood`) dla L3 Unknown Multicast (`unkMcastAct`) w fabryce centrum danych.',
          a: 'B1-B2: `Flood` wysyła nieznany multicast do wszystkich leafów w BD, natomiast `Optimized Flood` wykorzystuje IGMP/PIM snooping do kierowania ruchu wyłącznie tam, gdzie są aktywni słuchacze lub routery multicast. Szczegóły Senior: W `DC-ALPHA` typowe podsieci jak `BD-WEB-101` dobrze działają z `flood` (lub `opt-flood`), ale strumienie wideo/telemetrii o dużym wolumenie zyskują na `opt-flood` + IGMP Snooping Policy, odciążając niezaangażowane leafy z replikacji GIPo. Pamiętaj, że `opt-flood` wymaga poprawnych zgłoszeń IGMP Join. Pytanie uzupełniające: Jaka polityka BD współpracuje z `opt-flood`? `IGMP Snooping Policy` (`igmpSnoopPol`) podpięta do BD.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Inspekcja Hardware Proxy, Anycast MAC i stanu Unicast Routing',
        objectives: [
          'Porównać `BD-WEB-101` (`unicastRoute=yes`, `proxy`) z BD L2-only (`unicastRoute=no`, `flood`).',
          'Zaobserwować obecność SVI `00:22:BD:F8:19:FF` na `Node 111` i `Node 113`.'
        ],
        steps: [
          'Odpytaj atrybuty `BD-WEB-101` przez `moquery -c fvBD` na `APIC-ALPHA-01`.',
          'Uruchom `show interface vlan` i `show endpoint` na `Node 111`, aby potwierdzić naukę IP+MAC przy `unicastRoute=yes`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-ten-arp-flooding-garp-ep-retention
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-arp-flooding-garp-ep-retention',
    {
      title: 'ARP Flooding, GARP Based EP Move Detection, Limit IP Learning to Subnet та End Point Retention Policy (fvEpRetPol)',
      designBrief:
        'Налаштуйте ARP Flooding, виявлення переміщень за GARP, обмеження вивчення IP підмережею та таймери End Point Retention (fvEpRetPol) у EuroForge, щоб уникнути підміни IP, втрат при vMotion і зникнення тихих VIP.',
      overview:
        'Окрім базової маршрутизації, чотири налаштування Bridge Domain визначають, **як ACI вивчає, відстежує, зістарює та очищає стан IP/MAC кінцевих точок**: **`ARP Flooding` (`arpFlood`)**, **`GARP Based EP Move Detection` (`epMoveDetectMode`)**, **`Limit IP Learning to Subnet` (`limitIpLearnToSubnet`)** і **`End Point Retention Policy` (`fvEpRetPol`)**. Помилки в цих параметрах спричиняють приховані інциденти: зникнення вторинних VIP із EPM, тривалі втрати трафіку під час VMware vMotion або збій ARP для тихих приладів.',
      keyConcepts: [
        {
          term: '`ARP Flooding` (`arpFlood`: `no` проти `yes`)',
          detail: 'За `arpFlood=no` (пригнічення ARP, типово при `unicastRoute=yes`) вхідний leaf перехоплює ARP-запит, знаходить цільовий IP у COOP/EPM і доставляє ARP юнікастом напряму до leaf призначення. Для тихих хостів, Microsoft NLB або L2-only BD вмикайте `arpFlood=yes`.'
        },
        {
          term: '`GARP Based EP Move Detection` (`epMoveDetectMode`: `garp`)',
          detail: 'Під час VMware vMotion або перемикання HA-кластера переміщений хост надсилає Gratuitous ARP (GARP). Опція `garp` на `BD-APP-102` змушує leaf миттєво оновити EPM та надіслати **COOP bounce**, усуваючи багатосекундні втрати пакетів.'
        },
        {
          term: '`Limit IP Learning to Subnet` (`limitIpLearnToSubnet`: `yes`)',
          detail: 'Дозволяє leaf вивчати IP кінцевих точок у EPM **лише в межах оголошеного `fvSubnet`** цього BD (або EPG). Критичний захист від сміттєвих IP (`169.254.x.x`, Docker `172.17.0.0/16`, підроблених VIP), але блокує незадекларований вторинний VIP!'
        },
        {
          term: 'Таймери `End Point Retention Policy` (`fvEpRetPol`)',
          detail: 'Керують строком зберігання неактивних записів EPM: **`localEpAgeIntvl`** (типово `900s`), **`remoteEpAgeIntvl`** (типово `300s`), **`bounceAgeIntvl`** (типово `630s`), **`holdIntvl`** (`1800s` штраф при частому флапінгу) і **`moveFreq`** (поріг виявлення Rogue EP).'
        }
      ],
      architectureDetails: [
        {
          title: 'Механізм переміщення за GARP і тимчасового запису Bounce під час vMotion',
          detail:
            'VMware vMotion у EuroForge (`BD-APP-102`, `Node 111` -> `Node 112`):\n```\n[VM moves ESXi host: Node 111 --> Node 112]\n  1. VM emits GARP (epMoveDetectMode = garp enabled on BD-APP-102)\n  2. Node 112 learns (MAC, IP) locally -> registers new TEP in [Spine COOP]\n  3. Spine COOP sends Delete/Bounce update to Node 111\n  4. Node 111 installs temporary Bounce entry (bounceAgeIntvl 630s) -> forwards in-flight packets to Node 112!\n```'
        },
        {
          title: 'Як `limitIpLearnToSubnet` захищає COOP і блокує підміну IP',
          detail: 'Без `limitIpLearnToSubnet=yes` сервер із локальним мостом Docker (`172.17.0.1`) або зловмисний хост, що надсилає GARP для `10.103.1.50` всередині `BD-WEB-101` (`10.101.1.0/24`), може забруднити таблицю EPM і COOP. За `limitIpLearnToSubnet=yes` (типово в APIC 5.x/6.x) позапідмережні IP ігноруються на вході.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: задокументуйте всі основні та вторинні VIP/keepalived підмережі на `BD-WEB-101`..`BD-ERP-104` перед увімкненням `limitIpLearnToSubnet=yes`. Операційний ризик: занадто малі таймери `fvEpRetPol` (наприклад, `localEpAgeIntvl=60s`) викликають постійний ARP gleaning і навантаження COOP; занадто жорсткий `moveFreq` на балансувальниках може хибно спрацювати як Rogue EP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: збережіть базові параметри `fvBD` та `fvEpRetPol` перед коригуванням таймерів. Якщо `limitIpLearnToSubnet=yes` заблокує легітимний незадекларований VIP, додайте відсутній `fvSubnet` (`no-default-gateway`, якщо шлюз зовнішній) або тимчасово перемкніть `limitIpLearnToSubnet=no` на час аудиту.'
        }
      ],
      cliTitles: [
        'Перевірка ARP Flooding, GARP Move Detection, Limit IP to Subnet та Retention Policy на APIC (Simulated evidence)',
        'Перевірка вивчення кінцевих точок, записів Bounce і дропів Subnet-Limit на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує для `BD-APP-102` `epMoveDetectMode: garp`, `limitIpLearnToSubnet: yes` і таймери `fvEpRetPol` (`900/300/630`); `show endpoint ip 10.102.1.25 detail` на `Node 111` показує активний локальний/віддалений запис без помилок `bounce`.',
      comparisonTable: {
        title: 'Керування вивченням кінцевих точок та ARP у Bridge Domain',
        headers: ['Параметр / MO', 'Типово (APIC 6.0)', 'Рекомендовано для EuroForge', 'Операційний ефект'],
        rows: [
          ['`arpFlood`', '`no` (при маршрутизації)', '`no` (Prod BD) / `yes` (VIP/HA/L2)', 'Пригнічує ARP через COOP або флудить через GIPo'],
          ['`epMoveDetectMode`', 'Не задано (за даними)', '`garp` на VMM і HA BD (`BD-APP-102`)', 'Миттєве оновлення EPM і COOP при GARP від vMotion/HA'],
          ['`limitIpLearnToSubnet`', '`yes`', '`yes` на всіх маршрутизованих BD', 'Ігнорує нелегітимні/APIPA/контейнерні IP поза `fvSubnet`'],
          ['`fvEpRetPol` (`local/remote/bounce`)', '`900s / 300s / 630s`', 'Залишати типовим без потреби в тихих хостах', 'Балансує масштаб EPM і доступність тихих вузлів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VIP кластера Linux Pacemaker/Keepalived (10.101.2.50) перемикається в BD-WEB-101 (10.101.1.1/24), але ACI не вивчає 10.101.2.50 у show endpoint',
          causes: [
            '`limitIpLearnToSubnet` увімкнений (`yes`) на `BD-WEB-101`, а підмережа `10.101.2.0/24` не додана як `fvSubnet` у `BD-WEB-101`.',
            'Через невідповідність `10.101.1.0/24` таблиця EPM leaf відкидає вивчення IP для VIP.'
          ],
          resolution: [
            'Перевірте `show system internal epm counters` на лічильники дропів поза підмережею.',
            'Додайте `10.101.2.1/24` (або `fvSubnet` із `no-default-gateway`) в `BD-WEB-101` та увімкніть `epMoveDetectMode=garp` + `arpFlood=yes` для HA VIP.'
          ]
        },
        {
          symptom: 'Після vMotion ВМ ERP-застосунку з Node 111 на Node 112 вхідні клієнтські підключення зависають на 15–30 секунд',
          causes: [
            '`epMoveDetectMode` на `BD-APP-102` не встановлено в `garp`, тому кадри RARP/GARP при vMotion не оновили Spine COOP одразу.',
            'Віддалені leaf продовжували слати трафік на `Node 111`, доки ВМ не надіслала вихідний пакет.'
          ],
          resolution: [
            'Установіть `epMoveDetectMode: garp` на `BD-APP-102` і переконайтеся, що `VCENTER-ALPHA-01` DVS надсилає notify-switches/GARP при vMotion.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як налаштування `ARP Flooding` (`arpFlood=no` проти `yes`) змінює проходження ARP-запитів фабрикою ACI?',
          a: 'B1-B2: За `arpFlood=no` вхідний leaf пригнічує широкомовний флудинг і надсилає ARP юнікастом напряму до цільового leaf через знання Spine COOP; за `arpFlood=yes` ARP-запити розсилаються через мультикаст GIPo по всьому BD. Деталі Senior: У `BD-WEB-101` (`arpFlood=no`), якщо `10.101.1.20` є в COOP на `Node 114`, `Node 113` доставляє ARP напряму на `Node 114`. Якщо ж `10.101.1.20` — тихий хост, відсутній у COOP, `arpFlood=no` призведе до glean/відмови замість флудингу — тому тихі вузли потребують `arpFlood=yes`. Уточнення: Чи працює `arpFlood=no` при `unicastRoute=no`? Ні — пригнічення ARP вимагає вивчення IP (`unicastRoute=yes`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`) одночасно є важливим механізмом безпеки й частою причиною збоїв VIP?',
          a: 'B1-B2: Воно блокує вивчення нелегітимних, підроблених або контейнерних IP поза підмережею BD, але також ігнорує справжні вторинні IP, якщо їх забули додати в `fvSubnet`. Деталі Senior: Без `limitIpLearnToSubnet=yes` сервер із Docker (`172.17.0.1`) чи APIPA (`169.254.x.x`) забруднює EPM і Spine COOP — або може підмінити IP іншого BD у тому ж VRF (`10.103.1.50`). Проте якщо EuroForge розгорне незадекларований VIP `10.101.2.50` у `BD-WEB-101`, leaf проігнорує його до додавання `fvSubnet`. Уточнення: Який прапорець `fvSubnet` не створює зайвий Anycast SVI IP, коли потрібне лише вивчення IP? `no-default-gateway` (`ctrl: no-default-gateway`).',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть роль `GARP Based EP Move Detection` і записів bounce у Spine COOP під час ESXi vMotion.',
          a: 'B1-B2: Увімкнення GARP move detection змушує ACI миттєво оновити розташування кінцевої точки після Gratuitous ARP від ESXi, не чекаючи звичайного трафіку. Деталі Senior: Коли ВМ ERP мігрує з `Node 111` на `Node 112` у `BD-APP-102`, ESXi генерує GARP/RARP. При `epMoveDetectMode=garp` `Node 112` негайно оновлює локальний EPM і Spine COOP, а COOP інструктує `Node 111` створити тимчасовий **bounce-запис** (`bounceAgeIntvl`, типово `630s`), щоб пакети в польоті до `Node 111` перенаправлялися на `Node 112` без втрат. Уточнення: Що станеться, якщо петля на зовнішньому сервері постійно слатиме GARP із двох портів? Контроль Rogue Endpoint (`epLoopProtectP`) зафіксує перевищення `moveFreq` і заблокує порт.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `fvEpRetPol` має окремі таймери `localEpAgeIntvl` (900s) і `remoteEpAgeIntvl` (300s) та чому не можна виставляти 30 секунд для обох?',
          a: 'B1-B2: Локальні кінцеві точки безпосередньо підключені й утримуються довше (900s), а віддалені з інших leaf старіють швидше (300s) для економії памʼяті; значення 30s спричинить шквал ARP/COOP оновлень. Деталі Senior: На `Node 111` локальні EP запускають апаратний ARP gleaning на ~75% від `localEpAgeIntvl` (`~675s`), підтримуючи активні хости, тоді як віддалені EP з iVXLAN зникають через `300s` простою, звільняючи таблиці XR без втрати запису в COOP (`900s`). Агресивні 30s перевантажать черги CPU ARP-glean по всьому `DC-ALPHA`. Уточнення: Як перевірити таймери віку кінцевої точки на leaf? `show system internal epm endpoint ip <ip>`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка виявлення переміщень GARP, обмеження IP підмережею та таймерів fvEpRetPol',
        objectives: [
          'Перевірити `epMoveDetectMode`, `arpFlood`, `limitIpLearnToSubnet` та `fvEpRetPol` на `BD-APP-102`.',
          'Простежити `show endpoint detail` і `show system internal epm counters` на `Node 111`.'
        ],
        steps: [
          'Виконайте запит `BD-APP-102` та `fvEpRetPol` через `moquery` на `APIC-ALPHA-01`.',
          'Перевірте `show endpoint vrf TEN-PRODUCTION:VRF-PROD` і `show system internal epm counters` на `Node 111` на відсутність дропів поза підмережею.'
        ]
      }
    },
    {
      title: 'ARP Flooding, GARP Based EP Move Detection, Limit IP Learning to Subnet i End Point Retention Policy (fvEpRetPol)',
      designBrief:
        'Skonfiguruj ARP Flooding, wykrywanie migracji GARP, ograniczanie nauki IP do podsieci oraz timery End Point Retention (fvEpRetPol) w EuroForge, by wyeliminować spoofing IP, przerwy przy vMotion i utratę cichych VIP.',
      overview:
        'Poza podstawowym trasowaniem cztery kontrolki Bridge Domain zarządzają **tym, jak ACI uczy się, śledzi, postarza i oczyszcza stan IP/MAC punktów końcowych**: **`ARP Flooding` (`arpFlood`)**, **`GARP Based EP Move Detection` (`epMoveDetectMode`)**, **`Limit IP Learning to Subnet` (`limitIpLearnToSubnet`)** oraz **`End Point Retention Policy` (`fvEpRetPol`)**. Błędna konfiguracja tych parametrów powoduje podstępne awarie produkcyjne: znikanie drugorzędnych adresów VIP z EPM, wielosekundowe przerwy przy VMware vMotion lub brak odpowiedzi ARP dla cichych urządzeń.',
      keyConcepts: [
        {
          term: '`ARP Flooding` (`arpFlood`: `no` vs `yes`)',
          detail: 'Gdy `arpFlood=no` (tłumienie ARP, domyślnie przy `unicastRoute=yes`), leaf wejściowy przechwytuje zapytanie ARP, sprawdza docelowe IP w COOP/EPM i wysyła ARP jako unicast wprost do leafa docelowego. Dla cichych hostów, Microsoft NLB lub BD L2-only włącz `arpFlood=yes`.'
        },
        {
          term: '`GARP Based EP Move Detection` (`epMoveDetectMode`: `garp`)',
          detail: 'Podczas VMware vMotion lub przełączenia klastra HA przeniesiony host wysyła ramkę Gratuitous ARP (GARP). Włączenie `garp` na `BD-APP-102` zmusza leafy do natychmiastowej aktualizacji EPM i wysłania **COOP bounce**, eliminując wielosekundowe czarne dziury.'
        },
        {
          term: '`Limit IP Learning to Subnet` (`limitIpLearnToSubnet`: `yes`)',
          detail: 'Nakazuje leafom uczyć się IP w EPM **wyłącznie wtedy, gdy adres należy do `fvSubnet`** w tym BD (lub EPG). Kluczowa ochrona przed błędnymi adresami (`169.254.x.x`, Docker `172.17.0.0/16`, fałszywe VIP) — lecz odrzuca nieudokumentowany wtórny VIP!'
        },
        {
          term: 'Timery `End Point Retention Policy` (`fvEpRetPol`)',
          detail: 'Sterują czasem życia nieaktywnych wpisów EPM: **`localEpAgeIntvl`** (domyślnie `900s`), **`remoteEpAgeIntvl`** (domyślnie `300s`), **`bounceAgeIntvl`** (domyślnie `630s`), **`holdIntvl`** (`1800s` karencji przy niestabilności) i **`moveFreq`** (próg wykrywania Rogue EP).'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ migracji GARP oraz tymczasowego wpisu Bounce przy vMotion',
          detail:
            'VMware vMotion w EuroForge (`BD-APP-102`, `Node 111` -> `Node 112`):\n```\n[VM moves ESXi host: Node 111 --> Node 112]\n  1. VM emits GARP (epMoveDetectMode = garp enabled on BD-APP-102)\n  2. Node 112 learns (MAC, IP) locally -> registers new TEP in [Spine COOP]\n  3. Spine COOP sends Delete/Bounce update to Node 111\n  4. Node 111 installs temporary Bounce entry (bounceAgeIntvl 630s) -> forwards in-flight packets to Node 112!\n```'
        },
        {
          title: 'Jak `limitIpLearnToSubnet` chroni COOP i blokuje przejęcia IP',
          detail: 'Bez `limitIpLearnToSubnet=yes` mostek kontenerowy (`172.17.0.1`) lub złośliwy serwer wysyłający GARP dla `10.103.1.50` wewnątrz `BD-WEB-101` (`10.101.1.0/24`) może wstrzyknąć obce adresy IP do EPM i Spine COOP. Przy `limitIpLearnToSubnet=yes` (domyślne w APIC 5.x/6.x) adresy spoza podsieci są ignorowane.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: udokumentuj wszystkie główne i wtórne podsieci VIP/keepalived w `BD-WEB-101`..`BD-ERP-104` przed włączeniem `limitIpLearnToSubnet=yes`. Ryzyko operacyjne: zbyt krótkie timery `fvEpRetPol` (np. `localEpAgeIntvl=60s`) wywołują ciągły ARP gleaning i obciążenie COOP; zbyt niski próg `moveFreq` na klastrach równoważenia obciążenia może fałszywie wyzwolić blokadę Rogue EP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz domyślne ustawienia `fvBD` i `fvEpRetPol` przed korektą timerów. Jeśli `limitIpLearnToSubnet=yes` zablokuje uprawniony, lecz niezgłoszony VIP, dodaj brakujący `fvSubnet` (`no-default-gateway`, gdy brama jest zewnętrzna) lub tymczasowo przełącz `limitIpLearnToSubnet=no` na czas audytu.'
        }
      ],
      cliTitles: [
        'Inspekcja ARP Flooding, GARP Move Detection, Limit IP to Subnet i Retention Policy na APIC (Simulated evidence)',
        'Weryfikacja nauki punktów końcowych, wpisów Bounce i odrzuceń Subnet-Limit na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza dla `BD-APP-102` flagi `epMoveDetectMode: garp`, `limitIpLearnToSubnet: yes` i timery `fvEpRetPol` (`900/300/630`); `show endpoint ip 10.102.1.25 detail` na `Node 111` wykazuje aktywny wpis bez błędów `bounce`.',
      comparisonTable: {
        title: 'Mechanizmy nauki punktów końcowych i ARP w Bridge Domain',
        headers: ['Parametr / MO', 'Domyślnie (APIC 6.0)', 'Zalecenie dla EuroForge', 'Efekt operacyjny'],
        rows: [
          ['`arpFlood`', '`no` (przy trasowaniu)', '`no` (Prod BD) / `yes` (VIP/HA/L2)', 'Tłumi ARP przez COOP lub zalewa przez GIPo'],
          ['`epMoveDetectMode`', 'Nieustawione (ruch danych)', '`garp` na VMM i HA BD (`BD-APP-102`)', 'Natychmiastowa aktualizacja EPM i COOP po GARP z vMotion/HA'],
          ['`limitIpLearnToSubnet`', '`yes`', '`yes` na wszystkich trasowanych BD', 'Ignoruje błędne/APIPA/kontenerowe IP spoza `fvSubnet`'],
          ['`fvEpRetPol` (`local/remote/bounce`)', '`900s / 300s / 630s`', 'Utrzymać domyślne poza cichymi hostami', 'Równoważy skalę EPM z dostępnością cichych urządzeń']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VIP klastra Linux Pacemaker/Keepalived (10.101.2.50) przełącza się wewnątrz BD-WEB-101 (10.101.1.1/24), ale ACI nie uczy się 10.101.2.50 w show endpoint',
          causes: [
            'Opcja `limitIpLearnToSubnet` ma wartość `yes` na `BD-WEB-101`, a podsieć `10.101.2.0/24` nigdy nie została dodana jako `fvSubnet` w `BD-WEB-101`.',
            'Ponieważ `10.101.2.50` wykracza poza `10.101.1.0/24`, leaf EPM odrzuca naukę IP dla tego VIP.'
          ],
          resolution: [
            'Sprawdź `show system internal epm counters` pod kątem odrzuceń spoza podsieci.',
            'Dodaj `10.101.2.1/24` (lub `fvSubnet` z `no-default-gateway`) do `BD-WEB-101` oraz włącz `epMoveDetectMode=garp` + `arpFlood=yes` dla HA VIP.'
          ]
        },
        {
          symptom: 'Po vMotion maszyny wirtualnej ERP z Node 111 na Node 112 przychodzące połączenia klientów zawieszają się na 15–30 sekund',
          causes: [
            '`epMoveDetectMode` nie zostało ustawione na `garp` w `BD-APP-102`, więc ramki RARP/GARP z vMotion nie zaktualizowały od razu Spine COOP.',
            'Zdalne leafy wysyłały ruch do `Node 111`, dopóki VM nie nadała pakietu wychodzącego.'
          ],
          resolution: [
            'Ustaw `epMoveDetectMode: garp` na `BD-APP-102` i upewnij się, że DVS w `VCENTER-ALPHA-01` wysyła notify-switches/GARP podczas vMotion.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak ustawienie `ARP Flooding` (`arpFlood=no` vs `yes`) zmienia sposób przechodzenia zapytań ARP przez fabrykę ACI?',
          a: 'B1-B2: Przy `arpFlood=no` leaf wejściowy tłumi zalewanie i wysyła ARP jako unicast wprost do leafa docelowego dzięki wiedzy Spine COOP; przy `arpFlood=yes` zapytania ARP rozsyłają się multicastem GIPo po całym BD. Szczegóły Senior: W `BD-WEB-101` (`arpFlood=no`), jeśli `10.101.1.20` widnieje w COOP na `Node 114`, `Node 113` dostarcza ARP bezpośrednio do `Node 114`. Jeśli jednak `10.101.1.20` jest cichym hostem nieobecnym w COOP, `arpFlood=no` kończy się gleanem/odrzuceniem — stąd ciche hosty wymagają `arpFlood=yes`. Pytanie uzupełniające: Czy `arpFlood=no` działa przy `unicastRoute=no`? Nie — tłumienie ARP wymaga nauki IP (`unicastRoute=yes`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`) jest jednocześnie ważnym zabezpieczeniem i częstą przyczyną awarii cichych VIP?',
          a: 'B1-B2: Powstrzymuje leafy przed nauką obcych, sfałszowanych lub kontenerowych IP spoza podsieci BD, ale ignoruje też uprawnione wtórne IP, jeśli zapomni się zadeklarować ich `fvSubnet`. Szczegóły Senior: Bez `limitIpLearnToSubnet=yes` host z Dockerem (`172.17.0.1`) czy APIPA (`169.254.x.x`) zaśmieca EPM i Spine COOP — albo podszywa się pod IP innego BD w tym samym VRF (`10.103.1.50`). Jeśli jednak EuroForge wdroży niezgłoszony VIP `10.101.2.50` w `BD-WEB-101`, `limitIpLearnToSubnet=yes` zablokuje jego naukę do czasu dodania `fvSubnet`. Pytanie uzupełniające: Jaka flaga `fvSubnet` zapobiega tworzeniu niechcianego adresu SVI bramy, gdy chodzi wyłącznie o naukę IP? `no-default-gateway` (`ctrl: no-default-gateway`).',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij rolę `GARP Based EP Move Detection` oraz wpisów bounce w Spine COOP podczas ESXi vMotion.',
          a: 'B1-B2: Włączenie wykrywania migracji przez GARP sprawia, że ACI aktualizuje lokalizację punktu końcowego natychmiast po wysłaniu Gratuitous ARP przez ESXi, zamiast czekać na zwykły ruch. Szczegóły Senior: Gdy VM ERP przenosi się z `Node 111` na `Node 112` w `BD-APP-102`, ESXi generuje GARP/RARP. Przy `epMoveDetectMode=garp` `Node 112` od razu uaktualnia lokalny EPM i Spine COOP, a COOP instruuje `Node 111`, by zainstalował tymczasowy **wpis bounce** (`bounceAgeIntvl`, domyślnie `630s`), przekierowując pakiety w locie z `Node 111` na `Node 112` bez utraty danych. Pytanie uzupełniające: Co się stanie, gdy pętla na serwerze zacznie wysyłać ciągłe GARP z dwóch portów? Mechanizm Rogue Endpoint Control (`epLoopProtectP`) wykryje przekroczenie `moveFreq` i odizoluje port.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `fvEpRetPol` rozdziela timery `localEpAgeIntvl` (900s) i `remoteEpAgeIntvl` (300s) oraz dlaczego nie wolno ustawiać 30 sekund dla obu?',
          a: 'B1-B2: Lokalne punkty końcowe są podłączone bezpośrednio i utrzymywane dłużej (900s), podczas gdy zdalne z innych leafów wygasają szybciej (300s), oszczędzając sprzętowe tablice; ustawienie 30s wywoła burzę ARP/COOP. Szczegóły Senior: Na `Node 111` lokalne EP wyzwalają sprzętowy ARP gleaning przy ok. 75% `localEpAgeIntvl` (`~675s`), podtrzymując aktywne hosty, natomiast zdalne EP z ruchu iVXLAN znikają po `300s` bezczynności, zwalniając tablice XR bez kasowania wpisu w COOP (`900s`). Agresywne 30s przeciążyłoby kolejki CPU ARP-glean w całym `DC-ALPHA`. Pytanie uzupełniające: Jak sprawdzić czas życia punktu końcowego na leafie? Poleceniem `show system internal epm endpoint ip <ip>`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja wykrywania migracji GARP, ograniczania IP do podsieci i timerów fvEpRetPol',
        objectives: [
          'Sprawdzić `epMoveDetectMode`, `arpFlood`, `limitIpLearnToSubnet` i `fvEpRetPol` na `BD-APP-102`.',
          'Prześledzić `show endpoint detail` oraz `show system internal epm counters` na `Node 111`.'
        ],
        steps: [
          'Odpytaj `BD-APP-102` i `fvEpRetPol` za pomocą `moquery` na `APIC-ALPHA-01`.',
          'Zweryfikuj `show endpoint vrf TEN-PRODUCTION:VRF-PROD` oraz `show system internal epm counters` na `Node 111`, upewniając się co do braku odrzuceń spoza podsieci.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-ten-subnet-scope-private-public-shared
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-subnet-scope-private-public-shared',
    {
      title: 'Області дії підмереж BD (fvSubnet): Private to VRF, Advertised Externally (Public), Shared between VRFs та чому самої підмережі недостатньо для звʼязності',
      designBrief:
        'Опануйте області дії fvSubnet (private, public, shared) у Bridge Domain та EPG EuroForge, пояснивши, чому самий лише прапорець підмережі ніколи не створює анонсу L3Out чи між-VRF звʼязності без контрактів і L3Out.',
      overview:
        'У Cisco ACI додавання IP-шлюзу **`fvSubnet`** (наприклад, `10.101.1.1/24` у `BD-WEB-101`) програмує Anycast SVI всередині його VRF, **а три прапорці видимості — `private`, `public` (`Advertised Externally`) і `shared` (`Shared between VRFs`) — керують тим, куди цей префікс може анонсуватися**. Критично важливо: **налаштування `public` або `shared` на `fvSubnet` САМЕ ПО СОБІ НІКОЛИ не дає звʼязності**: `public` вимагає привʼязки L3Out (`fvRsBDToOut`) та контракту до `EXTEPG`, а `shared` потребує контракту `global`/`tenant` і симетричного прапорця `shared` у партнерському VRF!',
      keyConcepts: [
        {
          term: '`Private to VRF` (`scope: private`)',
          detail: 'Область дії за замовчуванням (`BD-APP-102` `10.102.1.1/24`, `BD-DB-103` `10.103.1.1/24`). Підмережа маршрутизується лише всередині `VRF-PROD`; Border Leaf (`ALPHA-BL-105/106`) ніколи не анонсують її у `L3OUT-WAN-BGP`, а інші VRF не можуть її імпортувати.'
        },
        {
          term: '`Advertised Externally` (`scope: public`)',
          detail: 'Позначає префікс як придатний для експорту через L3Out (`BD-WEB-101` `10.101.1.1/24` -> `L3OUT-WAN-BGP`). **Передумова:** BD також має посилатися на L3Out через **`fvRsBDToOut`** (Associated L3Outs), І повинен існувати контракт EPG <-> External EPG!'
        },
        {
          term: '`Shared between VRFs` (`scope: shared`)',
          detail: 'Дозволяє між-VRF route leaking (`BD-SHARED-DNS-AD` `10.90.0.1/24` -> `VRF-PROD` і `VRF-DEV`). **Правило симетрії:** прапорець `shared` обовʼязковий як на `fvSubnet` постачальника, так і на `fvSubnet` BD/EPG споживача (разом із контрактом `global`/`tenant`).'
        },
        {
          term: 'Підмережа BD проти підмережі EPG (`fvSubnet` під `fvAEPg`)',
          detail: 'Хоча основні шлюзи зазвичай розміщують у `fvBD`, розміщення більш специфічного `fvSubnet` під `fvAEPg` (із `shared` чи `public`) дозволяє передавати в інший VRF або L3Out лише `/32` чи `/28` частину спільного BD без розкриття всієї підмережі BD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця областей дії fvSubnet: умови доступу Private, Public та Shared',
          detail:
            'Умови оголошення префіксів у EuroForge `TEN-PRODUCTION` і `TEN-SHARED`:\n```\n[BD-DB-103: 10.103.1.1/24]  scope=private  --> Stays inside VRF-PROD ONLY\n\n[BD-WEB-101: 10.101.1.1/24] scope=public   + [fvRsBDToOut -> L3OUT-WAN-BGP]\n                                            + [CON-WAN-TO-WEB (EXTEPG <-> EPG-WEB)]\n                                            --> Advertised to WAN-RTR-01/02 (AS 65500)\n\n[BD-SHARED-DNS-AD: 10.90.0.1/24] scope=shared,public\n  + [Consumer BD/EPG 10.101.1.1/24 scope=shared] + [CON-SHARED-DNS-AD (global)]\n  --> Symmetrically leaked between VRF-SHARED and VRF-PROD!\n```'
        },
        {
          title: 'Чому `public` + `fvRsBDToOut` без контракту все одно блокує зовнішній трафік',
          detail: 'Навіть якщо `BD-WEB-101` має `scope=public` і привʼязаний `fvRsBDToOut` до `L3OUT-WAN-BGP`, ACI пригнічує експорт або блокує обмін, якщо жоден контракт не зʼєднує `EPG-WEB` і `EXTEPG-CORP-WAN`. Крім того, TCAM `VRF-PROD` (`enforced`) дропає пакети між `pcTag` `EPG-WEB` і `EXTEPG-CORP-WAN` без `CON-WAN-TO-WEB` (`TCP/443`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: узгодьте плани сумаризації IP, route-map експорту BGP (`default-export`) і потреби route leaking перед зміною `scope` у `fvSubnet`. Операційний ризик: увімкнення `scope=public` + `fvRsBDToOut` на `BD-DB-103` відкриває префікси БД у `WAN-RTR-01/02`; увімкнення `scope=shared` на підмережах, що перекриваються (`10.201.1.0/24` у двох тенантах), створює конфлікт маршрутів і втрату трафіку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зафіксуйте стан `fvSubnet` та `fvRsBDToOut` перед зміною анонсів. Якщо `10.103.1.0/24` випадково витік у WAN BGP, видаліть `public` із `fvSubnet` (або відвʼяжіть `fvRsBDToOut` від BD), щоб негайно відкликати префікс із Border Leaf `ALPHA-BL-105/106`.'
        }
      ],
      cliTitles: [
        'Перевірка областей дії підмереж BD та привʼязаних L3Out (fvRsBDToOut) на APIC (Simulated evidence)',
        'Перевірка витоку маршрутів і BGP-анонсу L3Out на Border Leaf Node 115 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvSubnet` показує `BD-WEB-101` (`10.101.1.1/24`, `scope: public,shared`), `BD-APP-102` (`scope: private`) і `fvRsBDToOut` на `L3OUT-WAN-BGP`; на `Node 115` `show ip route` підтверджує витік `10.90.0.0/24` у `VRF-PROD` та експорт `10.101.1.0/24` у BGP.',
      comparisonTable: {
        title: 'Прапорці області дії ACI fvSubnet та обовʼязкові супутні обʼєкти',
        headers: ['Область `fvSubnet`', 'Видимість маршрутизації', 'Обовʼязкові супутні обʼєкти', 'Приклад EuroForge'],
        rows: [
          ['`private`', 'Лише локальний `fvCtx`', 'BD -> VRF (`fvRsCtx`), внутрішньо-VRF контракт', '`BD-APP-102` (`10.102.1.1/24`), `BD-DB-103` (`10.103.1.1/24`)'],
          ['`public`', 'Локальний `fvCtx` + експорт L3Out', '`fvRsBDToOut` + route-map експорту L3Out + контракт `EXTEPG`', '`BD-WEB-101` (`10.101.1.1/24`) -> `L3OUT-WAN-BGP`'],
          ['`shared`', 'Витік у VRF, зʼєднані контрактом', 'Контракт `global`/`tenant` + `shared` на `fvSubnet` споживача', '`BD-SHARED-DNS-AD` (`10.90.0.1/24`) <-> `VRF-PROD`'],
          ['`public,shared`', 'І експорт у L3Out, і витік між VRF', '`fvRsBDToOut` + контракт `global` + `shared` споживача', '`BD-SHARED-DNS-AD` доступний із Prod, Dev і WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Підмережа BD-WEB-101 (10.101.1.1/24) позначена як Advertised Externally (public), але WAN-RTR-01 не отримує 10.101.1.0/24 по BGP',
          causes: [
            'У `BD-WEB-101` відсутня асоціація `fvRsBDToOut` із `L3OUT-WAN-BGP`.',
            'Немає контракту між EPG у `BD-WEB-101` (`EPG-WEB`) та `EXTEPG-CORP-WAN`, або `L3OUT-WAN-BGP` не має route-map `default-export`, що пропускає `10.101.1.0/24`.'
          ],
          resolution: [
            'Перевірте `moquery -c fvRsBDToOut` на `BD-WEB-101` і переконайтеся, що `tnL3extOutName=="L3OUT-WAN-BGP"`.',
            'Перевірте привʼязку `CON-WAN-TO-WEB` між `EPG-WEB` і `EXTEPG-CORP-WAN`, а потім виконайте `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` на `Node 115`.'
          ]
        },
        {
          symptom: 'VRF-PROD отримує 10.90.0.0/24 від VRF-SHARED, але відповіді DNS від 10.90.0.53 не повертаються до EPG-APP (10.102.1.0/24)',
          causes: [
            '`BD-SHARED-DNS-AD` `10.90.0.1/24` має `scope=shared`, тому `VRF-PROD` вивчив `10.90.0.0/24`, **але** `BD-APP-102` `10.102.1.1/24` лишився зі `scope=private`.',
            'Через відсутність `shared` на `10.102.1.1/24` VRF `VRF-SHARED` не імпортує зворотний маршрут до `10.102.1.0/24`.'
          ],
          resolution: [
            'Додайте `shared` до `fvSubnet` `BD-APP-102` (або створіть `shared` `fvSubnet` під `EPG-APP`) і перевірте появу `10.102.1.0/24` у `show ip route vrf TEN-SHARED:VRF-SHARED`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо позначити підмережу Bridge Domain як `Advertised Externally` (`public`), чому вона все одно може не зʼявитися на WAN-маршрутизаторах?',
          a: 'B1-B2: Позначка `public` лише робить підмережу придатною для експорту — ACI все одно вимагає привʼязки BD до L3Out (`fvRsBDToOut`) та активного контракту із зовнішнім EPG. Деталі Senior: У `TEN-PRODUCTION` `BD-WEB-101` (`10.101.1.1/24`, `scope=public`) повинен посилатися на `L3OUT-WAN-BGP` через `fvRsBDToOut`, `CON-WAN-TO-WEB` має зʼєднувати `EPG-WEB` з `EXTEPG-CORP-WAN`, а експортна політика BGP на `ALPHA-BL-105/106` (`Node 115/116`) повинна дозволяти префікс. Уточнення: Яка команда на Border Leaf `Node 115` підтверджує потрапляння префікса в BGP? `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому між-VRF route leaking не працює, коли `Shared between VRFs` позначено лише на підмережі BD Shared Services?',
          a: 'B1-B2: Витік маршрутів в ACI двосторонній — прапорець `shared` повинен бути встановлений як на підмережі постачальника, так і на підмережі споживача разом із контрактом `global` чи `tenant`. Деталі Senior: `shared` на `BD-SHARED-DNS-AD` (`10.90.0.1/24`) доставляє `10.90.0.0/24` у `VRF-PROD` через `CON-SHARED-DNS-AD` (`global`), але якщо `BD-APP-102` (`10.102.1.1/24`) залишається `private`, `VRF-SHARED` не отримує маршруту назад до `10.102.1.0/24` і дропає відповіді DNS. Уточнення: Як передати лише `EPG-APP`, не розкриваючи інші EPG в тому самому BD? Розмістити `shared` `fvSubnet` безпосередньо під `EPG-APP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли інженеру варто налаштовувати `fvSubnet` під EPG (`fvAEPg`), а не під Bridge Domain (`fvBD`)?',
          a: 'B1-B2: Розміщення підмережі під EPG корисне тоді, коли кілька EPG ділять один Bridge Domain, а витік у інший VRF чи експорт у L3Out потрібен лише для IP-діапазону одного EPG. Деталі Senior: Хоча основний шлюз SVI зазвичай живе в `fvBD`, `fvSubnet` під `fvAEPg` дозволяє точково застосувати `shared` або `public` для підмножини хостів — або забезпечити `limitIpLearnToSubnet` на рівні EPG — без розкриття сусідніх EPG того самого BD. Уточнення: Чи може `fvSubnet` під `fvAEPg` також працювати шлюзом за замовчуванням? Так, якщо задати IP шлюзу, хоча для спільних шлюзів стандартом є рівень BD.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер хоче, щоб `BD-DB-103` (10.103.1.1/24) був доступний лише з `VRF-PROD` і ніколи з `L3OUT-WAN-BGP`. Які налаштування області дії та контрактів це гарантують?',
          a: 'B1-B2: Залиште `BD-DB-103` `fvSubnet` у режимі `Private to VRF`, не додавайте `fvRsBDToOut` до `L3OUT-WAN-BGP` і ніколи не привʼязуйте `EXTEPG-CORP-WAN` чи `vzAny` до `EPG-DB`. Деталі Senior: Три незалежні рівні захисту охороняють `10.103.1.0/24`: (1) `scope=private` забороняє Border Leaf `Node 115/116` редистрибуцію `10.103.1.0/24` у BGP; (2) відсутність `fvRsBDToOut` відʼєднує BD від експорту L3Out; (3) `VRF-PROD` (`enforced`) дропає `EXTEPG-CORP-WAN` `pcTag` -> `EPG-DB` `pcTag` у TCAM. Уточнення: Що ще варто перевірити в L3Out? Переконатися, що `EXTEPG-CORP-WAN` не поєднує безконтрольний `0.0.0.0/0` із `vzAny`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка областей Private, Public і Shared fvSubnet між VRF-PROD та VRF-SHARED',
        objectives: [
          'Довести, що сам прапорець `public` не анонсує префікс BD без `fvRsBDToOut` і контракту External EPG.',
          'Спостерігати симетричне встановлення маршрутів `shared` у `VRF-PROD` та `VRF-SHARED`.'
        ],
        steps: [
          'Перевірте `fvSubnet` і `fvRsBDToOut` на `BD-WEB-101` та `BD-APP-102` за допомогою `moquery`.',
          'Перегляньте `show ip route vrf TEN-PRODUCTION:VRF-PROD` і `show ip route vrf TEN-SHARED:VRF-SHARED` на `Node 115`.'
        ]
      }
    },
    {
      title: 'Zakresy podsieci BD (fvSubnet): Private to VRF, Advertised Externally (Public), Shared between VRFs i dlaczego sama podsieć != osiągalność',
      designBrief:
        'Opanuj zakresy fvSubnet (private, public, shared) na Bridge Domain i EPG w EuroForge, wyjaśniając dlaczego sam zakres podsieci nigdy nie daje rozgłaszania L3Out ani łączności między VRF bez kontraktów i powiązań L3Out.',
      overview:
        'W Cisco ACI dodanie bramy IP **`fvSubnet`** (np. `10.101.1.1/24` na `BD-WEB-101`) programuje rozproszony SVI Anycast wewnątrz jego VRF, **natomiast trzy flagi widoczności — `private`, `public` (`Advertised Externally`) i `shared` (`Shared between VRFs`) — określają, dokąd ten prefiks może być rozgłaszany**. Kluczowa zasada: **ustawienie `public` lub `shared` na `fvSubnet` NIGDY samo nie tworzy łączności**: `public` wymaga powiązania z L3Out (`fvRsBDToOut`) i kontraktu do `EXTEPG`, a `shared` wymaga kontraktu `global`/`tenant` oraz pasującej flagi `shared` po stronie partnerskiego VRF!',
      keyConcepts: [
        {
          term: '`Private to VRF` (`scope: private`)',
          detail: 'Zakres domyślny (`BD-APP-102` `10.102.1.1/24`, `BD-DB-103` `10.103.1.1/24`). Podsieć trasuje się wyłącznie w `VRF-PROD`; Border Leafy (`ALPHA-BL-105/106`) nigdy nie wyeksportują jej do `L3OUT-WAN-BGP`, a inne VRF nie mogą jej zaimportować.'
        },
        {
          term: '`Advertised Externally` (`scope: public`)',
          detail: 'Oznacza prefiks jako kwalifikujący się do eksportu przez L3Out (`BD-WEB-101` `10.101.1.1/24` -> `L3OUT-WAN-BGP`). **Warunek:** BD musi ponadto linkować do L3Out przez **`fvRsBDToOut`** (Associated L3Outs) ORAZ musi istnieć kontrakt EPG <-> External EPG!'
        },
        {
          term: '`Shared between VRFs` (`scope: shared`)',
          detail: 'Umożliwia wyciek tras między VRF (`BD-SHARED-DNS-AD` `10.90.0.1/24` -> `VRF-PROD` i `VRF-DEV`). **Zasada symetrii:** zarówno `fvSubnet` dostawcy, jak i `fvSubnet` BD/EPG konsumenta muszą mieć flagę `shared` (obok kontraktu `global`/`tenant`).'
        },
        {
          term: 'Podsieć BD vs podsieć EPG (`fvSubnet` pod `fvAEPg`)',
          detail: 'Choć główne bramy umieszcza się na `fvBD`, umieszczenie bardziej szczegółowego `fvSubnet` bezpośrednio pod `fvAEPg` (z `shared` lub `public`) pozwala wyeksportować tylko wycinek `/32` lub `/28` ze współdzielonego BD bez wystawiania całej podsieci BD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz zakresów fvSubnet: bramki wymagań Private vs Public vs Shared',
          detail:
            'Bramki rozgłaszania w EuroForge `TEN-PRODUCTION` i `TEN-SHARED`:\n```\n[BD-DB-103: 10.103.1.1/24]  scope=private  --> Stays inside VRF-PROD ONLY\n\n[BD-WEB-101: 10.101.1.1/24] scope=public   + [fvRsBDToOut -> L3OUT-WAN-BGP]\n                                            + [CON-WAN-TO-WEB (EXTEPG <-> EPG-WEB)]\n                                            --> Advertised to WAN-RTR-01/02 (AS 65500)\n\n[BD-SHARED-DNS-AD: 10.90.0.1/24] scope=shared,public\n  + [Consumer BD/EPG 10.101.1.1/24 scope=shared] + [CON-SHARED-DNS-AD (global)]\n  --> Symmetrically leaked between VRF-SHARED and VRF-PROD!\n```'
        },
        {
          title: 'Dlaczego `public` + `fvRsBDToOut` bez kontraktu nadal blokuje ruch zewnętrzny',
          detail: 'Nawet jeśli `BD-WEB-101` ustawia `scope=public` i wskazuje `fvRsBDToOut` na `L3OUT-WAN-BGP`, ACI tłumi eksport lub blokuje komunikację przy braku kontraktu między `EPG-WEB` a `EXTEPG-CORP-WAN`. Co więcej, TCAM `VRF-PROD` (`enforced`) odrzuca pakiety między `pcTag` `EPG-WEB` a `EXTEPG-CORP-WAN` do czasu podpięcia `CON-WAN-TO-WEB` (`TCP/443`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź plany sumaryzacji IP, mapy eksportu BGP (`default-export`) i wymagania wycieku tras przed zmianą `scope` w `fvSubnet`. Ryzyko operacyjne: ustawienie `scope=public` + `fvRsBDToOut` na `BD-DB-103` wystawia podsieci baz danych do `WAN-RTR-01/02`; włączenie `scope=shared` na nakładających się prefiksach RFC 1918 (`10.201.1.0/24` w dwóch dzierżawcach) wywołuje konflikty trasowania.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz stan `fvSubnet` i `fvRsBDToOut` przed modyfikacją rozgłaszania. Jeśli `10.103.1.0/24` nieoczekiwanie wycieknie do WAN BGP, usuń `public` z `fvSubnet` (lub odepnij `fvRsBDToOut` na BD), by natychmiast wycofać prefiks z Border Leafów `ALPHA-BL-105/106`.'
        }
      ],
      cliTitles: [
        'Inspekcja zakresów podsieci BD i powiązanych L3Out (fvRsBDToOut) na APIC (Simulated evidence)',
        'Weryfikacja wycieku tras i rozgłaszania BGP L3Out na Border Leaf Node 115 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvSubnet` wyświetla `BD-WEB-101` (`10.101.1.1/24`, `scope: public,shared`), `BD-APP-102` (`scope: private`) oraz `fvRsBDToOut` do `L3OUT-WAN-BGP`; na `Node 115` `show ip route` potwierdza obecność `10.90.0.0/24` w `VRF-PROD` i eksport `10.101.1.0/24` w BGP.',
      comparisonTable: {
        title: 'Flagi zakresu ACI fvSubnet oraz wymagane obiekty towarzyszące',
        headers: ['Zakres `fvSubnet`', 'Widoczność trasowania', 'Wymagane obiekty towarzyszące', 'Przykład EuroForge'],
        rows: [
          ['`private`', 'Tylko lokalny `fvCtx`', 'BD -> VRF (`fvRsCtx`), kontrakt wewnątrz VRF', '`BD-APP-102` (`10.102.1.1/24`), `BD-DB-103` (`10.103.1.1/24`)'],
          ['`public`', 'Lokalny `fvCtx` + eksport L3Out', '`fvRsBDToOut` + mapa eksportu L3Out + kontrakt `EXTEPG`', '`BD-WEB-101` (`10.101.1.1/24`) -> `L3OUT-WAN-BGP`'],
          ['`shared`', 'Wyciek do VRF połączonych kontraktem', 'Kontrakt `global`/`tenant` + `shared` na `fvSubnet` konsumenta', '`BD-SHARED-DNS-AD` (`10.90.0.1/24`) <-> `VRF-PROD`'],
          ['`public,shared`', 'Zarówno eksport L3Out, jak i wyciek VRF', '`fvRsBDToOut` + kontrakt `global` + `shared` konsumenta', '`BD-SHARED-DNS-AD` osiągalny z Prod, Dev i WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podsieć BD-WEB-101 (10.101.1.1/24) ma flagę Advertised Externally (public), lecz WAN-RTR-01 nigdy nie otrzymuje 10.101.1.0/24 przez BGP',
          causes: [
            'Na `BD-WEB-101` brakuje powiązania `fvRsBDToOut` z `L3OUT-WAN-BGP`.',
            'Brakuje kontraktu między EPG w `BD-WEB-101` (`EPG-WEB`) a `EXTEPG-CORP-WAN`, albo `L3OUT-WAN-BGP` nie ma mapy `default-export` dla `10.101.1.0/24`.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvRsBDToOut` na `BD-WEB-101` i upewnij się, że `tnL3extOutName=="L3OUT-WAN-BGP"`.',
            'Zweryfikuj powiązanie `CON-WAN-TO-WEB` między `EPG-WEB` a `EXTEPG-CORP-WAN`, a następnie wykonaj `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` na `Node 115`.'
          ]
        },
        {
          symptom: 'VRF-PROD widzi 10.90.0.0/24 z VRF-SHARED, ale odpowiedzi DNS z 10.90.0.53 nie wracają do EPG-APP (10.102.1.0/24)',
          causes: [
            '`BD-SHARED-DNS-AD` `10.90.0.1/24` ma `scope=shared`, więc `VRF-PROD` poznał `10.90.0.0/24`, **ale** `BD-APP-102` `10.102.1.1/24` pozostał ze `scope=private`.',
            'Ponieważ `10.102.1.1/24` nie ma flagi `shared`, `VRF-SHARED` nie instaluje trasy powrotnej dla `10.102.1.0/24`.'
          ],
          resolution: [
            'Dodaj `shared` do `fvSubnet` `BD-APP-102` (lub zdefiniuj `shared` `fvSubnet` pod `EPG-APP`) i sprawdź `10.102.1.0/24` w `show ip route vrf TEN-SHARED:VRF-SHARED`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli oznaczysz podsieć Bridge Domain jako `Advertised Externally` (`public`), dlaczego mimo to może nie pojawić się na routerach WAN?',
          a: 'B1-B2: Oznaczenie `public` czyni prefiks jedynie kandydatem do eksportu — ACI wymaga jeszcze powiązania BD z L3Out (`fvRsBDToOut`) oraz aktywnego kontraktu z External EPG. Szczegóły Senior: W `TEN-PRODUCTION` `BD-WEB-101` (`10.101.1.1/24`, `scope=public`) musi wskazywać `L3OUT-WAN-BGP` przez `fvRsBDToOut`, `CON-WAN-TO-WEB` musi łączyć `EPG-WEB` z `EXTEPG-CORP-WAN`, a polityka eksportu BGP na `ALPHA-BL-105/106` (`Node 115/116`) musi zezwalać na ten prefiks. Pytanie uzupełniające: Jakim poleceniem na Border Leaf `Node 115` potwierdzisz wejście prefiksu do BGP? `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego wyciek tras między VRF zawodzi, gdy tylko podsieć BD Shared Services ma flagę `Shared between VRFs`?',
          a: 'B1-B2: Wyciek tras w ACI jest dwukierunkowy — zarówno podsieć dostawcy, jak i podsieć konsumenta muszą mieć flagę `shared` wraz z kontraktem `global` lub `tenant`. Szczegóły Senior: Flaga `shared` na `BD-SHARED-DNS-AD` (`10.90.0.1/24`) dostarcza `10.90.0.0/24` do `VRF-PROD` przez `CON-SHARED-DNS-AD` (`global`), ale jeśli `BD-APP-102` (`10.102.1.1/24`) pozostaje `private`, `VRF-SHARED` nie ma trasy powrotnej do `10.102.1.0/24` i gubi odpowiedzi DNS. Pytanie uzupełniające: Jak udostępnić tylko `EPG-APP` bez eksponowania pozostałych EPG w tym samym BD? Umieścić `shared` `fvSubnet` bezpośrednio pod `EPG-APP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy inżynier powinien skonfigurować `fvSubnet` pod EPG (`fvAEPg`) zamiast pod Bridge Domain (`fvBD`)?',
          a: 'B1-B2: Umieszczenie podsieci pod EPG sprawdza się, gdy wiele EPG współdzieli jeden Bridge Domain, a wyciek do innego VRF lub rozgłaszanie na L3Out ma dotyczyć wyłącznie zakresu IP jednego EPG. Szczegóły Senior: Główna brama SVI zazwyczaj znajduje się w `fvBD`, lecz `fvSubnet` pod `fvAEPg` umożliwia precyzyjny wyciek `shared` lub `public` dla podzbioru punktów końcowych — albo wymuszenie `limitIpLearnToSubnet` per EPG — bez wystawiania sąsiednich EPG w tym BD. Pytanie uzupełniające: Czy `fvSubnet` pod `fvAEPg` może też pełnić rolę bramy domyślnej? Tak, jeśli poda się IP bramy, choć dla wspólnych bram standardem jest poziom BD.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier chce, aby `BD-DB-103` (10.103.1.1/24) był osiągalny wyłącznie z `VRF-PROD` i nigdy z `L3OUT-WAN-BGP`. Które ustawienia zakresu i kontraktów to gwarantują?',
          a: 'B1-B2: Pozostaw `BD-DB-103` `fvSubnet` w trybie `Private to VRF`, nie dodawaj `fvRsBDToOut` do `L3OUT-WAN-BGP` i nigdy nie podpinaj kontraktów `EXTEPG-CORP-WAN` ani `vzAny` do `EPG-DB`. Szczegóły Senior: Trzy niezależne warstwy chronią `10.103.1.0/24`: (1) `scope=private` blokuje redystrybucję `10.103.1.0/24` do BGP na `Node 115/116`; (2) brak `fvRsBDToOut` odcina BD od eksportu L3Out; (3) `VRF-PROD` (`enforced`) odrzuca ruch `EXTEPG-CORP-WAN` `pcTag` -> `EPG-DB` `pcTag` w TCAM. Pytanie uzupełniające: Co jeszcze warto skontrolować na L3Out? Upewnić się, że `EXTEPG-CORP-WAN` nie łączy nieostrożnego `0.0.0.0/0` z `vzAny`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja zakresów Private, Public i Shared fvSubnet między VRF-PROD i VRF-SHARED',
        objectives: [
          'Potwierdzić, że sama flaga `public` nie rozgłasza prefiksu BD bez `fvRsBDToOut` i kontraktu External EPG.',
          'Zaobserwować symetryczną instalację tras `shared` w `VRF-PROD` oraz `VRF-SHARED`.'
        ],
        steps: [
          'Sprawdź `fvSubnet` i `fvRsBDToOut` na `BD-WEB-101` oraz `BD-APP-102` przez `moquery`.',
          'Zweryfikuj `show ip route vrf TEN-PRODUCTION:VRF-PROD` i `show ip route vrf TEN-SHARED:VRF-SHARED` na `Node 115`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-ten-application-profile-epg-classification
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-application-profile-epg-classification',
    {
      title: 'Application Profiles (fvAp) і класифікація EPG (fvAEPg): Static Path Binding проти Dynamic VMM та IP/uSeg EPG',
      designBrief:
        'Класифікуйте робочі навантаження EuroForge у Application Profiles (fvAp) та Endpoint Groups (fvAEPg) через статичні привʼязки портів/vPC, динамічні порт-групи VMware VMM і атрибутивні мікросегментовані (uSeg) EPG.',
      overview:
        '**Application Profile (`fvAp`)** — наприклад, `AP-ERP-3TIER`, `AP-DEV-SANDBOX` або `AP-CORE-SERVICES` у EuroForge — є логічною папкою для **Endpoint Groups (`fvAEPg`)**, які складають застосунок (`EPG-WEB`, `EPG-APP`, `EPG-DB`). Оскільки `fvAEPg` є базовою ідентичністю політики з апаратним **`pcTag` (`sclass`)**, кінцеві точки класифікуються в EPG одним із трьох механізмів: **Static Path Binding (`fvRsPathAtt`)**, **Dynamic VMM Domain Integration (`fvRsDomAtt` -> `VMM-DOM-VMWARE`)** або **Attribute-Based Microsegmented (`uSeg`) EPG (`fvCrtrn`)**.',
      keyConcepts: [
        {
          term: 'Application Profile (`fvAp`) як контейнер політик (не межа просування)',
          detail: '`fvAp` візуально та адміністративно групує повʼязані EPG (`AP-ERP-3TIER`). Сам по собі **`fvAp` не створює жодної межі безпеки чи маршрутизації**: два EPG в одному `fvAp` усе одно потребують контрактів при `enforced` VRF.'
        },
        {
          term: 'Статична привʼязка шляху (`fvRsPathAtt`: `regular`, `native`, `untagged`)',
          detail: 'Використовується для фізичних серверів, СГД і статичних транків (`EPG-DB` на `Node 111/112` `IPG-VPC-SRV-LACP` `encap vlan-103`, `mode: regular` тегований; `untagged` для access; `native` для 802.1Q native). Потребує привʼязки `PHYS-DOM-PROD` у `fvRsDomAtt`.'
        },
        {
          term: 'Динамічна класифікація VMM (`fvRsDomAtt` -> `VMM-DOM-VMWARE`)',
          detail: 'APIC підключається до `VCENTER-ALPHA-01` (`10.250.10.20`), створює порт-групу DVS (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`), виділяє динамічний VLAN (`1100-1199` із `VP-VMM-DYN`) та автоматично розгортає його на vPC `Node 111/112`.'
        },
        {
          term: 'Мікросегментовані (`uSeg`) EPG (`isAttrBasedEPg: true`, `fvCrtrn`)',
          detail: 'Відбирає хости всередині наявного Base EPG/BD за **IP-адресою/підмережею, MAC або атрибутами VMware** (імʼя ВМ, ОС, тег vNIC) і динамічно перекласифіковує їх в окремий `pcTag`/`sclass` без зміни VLAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Три механізми класифікації EPG у EuroForge DC-ALPHA',
          detail:
            'Вхідна класифікація пакетів у `pcTag` (`sclass`) всередині `AP-ERP-3TIER`:\n```\n1. Static Bare-Metal  : Node 111/112 Po1 (vlan-103) ----> [EPG-DB: pcTag 16386]\n2. Dynamic VMM ESXi   : vCenter PortGroup (vlan-1104) --> [EPG-APP: pcTag 16385]\n3. Attribute uSeg EPG : Base BD-WEB-101 + (IP/VM-Tag) --> [uSeg-WEB-DMZ: pcTag 16390]\n   (All three enforce policies uniformly in Leaf TCAM via sclass/pcTag!)\n```'
        },
        {
          title: 'Deployment та Resolution Immediacy на `fvRsPathAtt` і `fvRsDomAtt`',
          detail: 'Статичні шляхи використовують `instrImedcy` (`immediate` проти `lazy` On-Demand). VMM-домени мають **Resolution Immediacy** (`pre-provision` / `immediate` / `on-demand`) та **Deployment Immediacy** (`immediate` проти `on-demand`): `immediate` пушить політику одразу після виявлення ESXi через CDP/LLDP, а `on-demand` чекає увімкнення ВМ.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте асоціацію Domain (`fvRsDomAtt`), режим виділення пулу VLAN (`static` для фізичних серверів проти `dynamic` для VMM) та `unicastRoute=yes` для IP-uSeg перед привʼязкою EPG. Операційний ризик: призначення `mode=untagged` на транковий порт або двох EPG на один `vlan-101` викликає помилку `F0467` чи невірну класифікацію; перекриття правил `fvCrtrn` між двома uSeg EPG створює колізію `pcTag`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: експортуйте JSON `AP-ERP-3TIER` перед зміною `fvRsPathAtt` або додаванням правил `uSeg` `fvCrtrn`. Якщо невідповідність `untagged`/`regular` чи селектор uSeg перериває трафік, видаліть проблемний дочірній MO `fvRsPathAtt` / `fvCrtrn` або відновіть піддерево `fvAp`.'
        }
      ],
      cliTitles: [
        'Перевірка привʼязок класифікації EPG (Static Path, VMM Domain та uSeg Criteria) на APIC (Simulated evidence)',
        'Перевірка апаратного pcTag (sclass), режиму VLAN та VMM/статичних хостів на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` повертає `EPG-DB` (`isAttrBasedEPg: false`, `fvRsPathAtt` `encap: vlan-103`, `mode: regular`) і `EPG-APP` (`fvRsDomAtt` на `VMM-DOM-VMWARE`); `Node 111` `show system internal epm endpoint` підтверджує вивчені хости з відповідним `sclass` (`pcTag`).',
      comparisonTable: {
        title: 'Порівняння механізмів класифікації EPG в ACI',
        headers: ['Тип класифікації', 'Ключ зіставлення', 'Вимога до Domain і Pool', 'Оптимальне застосування в EuroForge'],
        rows: [
          ['Static Path (`fvRsPathAtt`)', 'Leaf/vPC + `encap vlan-X` (`regular`/`untagged`/`native`)', '`PHYS-DOM-PROD` + `VP-PHYS-STATIC`', 'Фізичні БД (`EPG-DB`), Linux bare-metal, СГД'],
          ['Dynamic VMM (`vmmDomP`)', 'Динамічний VLAN DVS PortGroup (`1100-1199`)', '`VMM-DOM-VMWARE` + `VP-VMM-DYN`', 'ВМ ESXi під керуванням `VCENTER-ALPHA-01` (`EPG-APP`)'],
          ['Attribute uSeg (`fvCrtrn`)', 'IP/MAC або імʼя/ОС/тег ВМ у Base BD', 'Той самий BD, що й Base EPG; `unicastRoute=yes` для IP', 'Внутрішньопідмережевий карантин або гранулярний поділ ВМ']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Фізичний сервер на Node 113 Eth1/5 надсилає нетеговані кадри, але show endpoint не показує жодного MAC у EPG-WEB (vlan-101)',
          causes: [
            '`fvRsPathAtt` на `EPG-WEB` було налаштовано як `mode: regular` (802.1Q tagged) замість `mode: untagged` (access) або `native` (802.1p).',
            'Нетеговані вхідні кадри відкидаються, коли на `Eth1/5` запрограмовано лише тегований режим `regular`.'
          ],
          resolution: [
            'Перевірте атрибут `mode` через `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.dn*"EPG-WEB"\'` та узгодьте його з NIC сервера (`untagged` проти `regular`).'
          ]
        },
        {
          symptom: 'IP-базований uSeg EPG у BD-APP-102 не перекласифіковує ВМ 10.102.1.40 із Base EPG',
          causes: [
            'Base EPG і uSeg EPG не привʼязані до одного й того самого Bridge Domain (`BD-APP-102`), або `unicastRoute` на `BD-APP-102` вимкнений (`no`).',
            'Префікс `fvIpAttr` (`10.102.1.40/32`) у `fvCrtrn` пропущений або перетинається з іншим uSeg-правилом.'
          ],
          resolution: [
            'Переконайтеся, що і Base EPG, і uSeg EPG вказують на `BD-APP-102` (`unicastRoute: yes`), і перевірте оновлення `sclass` у `show system internal epm endpoint ip 10.102.1.40`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи дозволяє розміщення двох EPG в одному Application Profile (`fvAp`) їм автоматично спілкуватися між собою?',
          a: 'B1-B2: Ні — Application Profile є суто адміністративною папкою в тенанті; EPG в одному `fvAp` усе одно потребують контрактів при `enforced` VRF. Деталі Senior: У `AP-ERP-3TIER` групи `EPG-WEB`, `EPG-APP` і `EPG-DB` обʼєднані в один `fvAp` для зручності керування, але `VRF-PROD` (`enforced`) ізолює їх у leaf TCAM до привʼязки `CON-WEB-TO-APP` і `CON-APP-TO-DB`. Уточнення: Чи може EPG з `AP-ERP-3TIER` споживати контракт EPG з іншого `fvAp`? Так — контракти вільно діють між різними Application Profile.',
          difficulty: 'Foundation'
        },
        {
          q: 'Поясніть різницю між режимами `regular` (trunk), `native` (802.1p) та `untagged` (access) у статичній привʼязці EPG (`fvRsPathAtt`).',
          a: 'B1-B2: `regular` очікує теговані пакети 802.1Q, `untagged` робить порт access-портом для одного нетегованого EPG, а `native` допускає один нетегований native VLAN поруч із тегованими транками. Деталі Senior: На `Node 111/112` `IPG-VPC-SRV-LACP` група `EPG-DB` (`vlan-103`, `regular`) очікує 802.1Q-тегування Linux. На `Node 113` `Eth1/5`, якщо одиночний NIC не тегує трафік, `untagged` знімає теги на виході й класифікує вхід у `vlan-101`. Не можна одночасно призначити два `untagged`/`native` EPG на один порт. Уточнення: Яка помилка виникне при спробі повісити `untagged` і `native` на один інтерфейс? Конфлікт шляху/інкапсуляції (`F0467` / `invalid-path`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як домен VMM в ACI (`VMM-DOM-VMWARE`) класифікує ВМ ESXi без ручного додавання статичних VLAN на кожен leaf-порт?',
          a: 'B1-B2: APIC інтегрується з vCenter для створення порт-груп Distributed Switch із динамічним пулом VLAN, а потім автоматично розгортає ці VLAN на ті порти leaf, де через LLDP/CDP виявлено хости ESXi. Деталі Senior: Коли `EPG-APP` привʼязується до `VMM-DOM-VMWARE`, APIC створює порт-групу `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` у `VCENTER-ALPHA-01`, бере VLAN із `VP-VMM-DYN` (`1100-1199`) і через `AEP-VMWARE-ESX` програмує його на `Node 111/112` `Eth1/20-21` згідно з Resolution/Deployment Immediacy. Уточнення: Що ламає динамічне програмування leaf, якщо на vSwitch або `IPG-VPC-ESX-LACP` вимкнено LLDP/CDP? Leaf не зможуть визначити аплінки ESXi, зупиняючи VMM-розгортання `Immediate`/`On-Demand`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли варто обрати uSeg EPG (`fvCrtrn`), а коли Endpoint Security Group (`fvESg`) в APIC 6.0 для мікросегментації?',
          a: 'B1-B2: uSeg EPG розділяє навантаження всередині одного Bridge Domain за IP/MAC/VM-атрибутами, тоді як ESG охоплює кілька Bridge Domain по всьому VRF. Деталі Senior: Обирайте uSeg, коли вже маєте EPG-орієнтовану архітектуру (`TEN-PRODUCTION`) і хочете ізолювати окрему ВМ чи IP у `BD-APP-102` без переходу на контракти ESG — памʼятаючи про спільний BD із Base EPG та `unicastRoute=yes`. Обирайте `fvESg` у нових інсталяціях APIC `5.2+/6.0`, що відокремлюють зони безпеки від L2 BD. Уточнення: Чи може uSeg EPG відбирати ВМ за гостьовою ОС або тегом у VMware? Так — через критерії `fvVmAttr` у домені VMM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння Static Path, VMM Dynamic та uSeg EPG класифікації',
        objectives: [
          'Перевірити `fvRsPathAtt` (`regular`/`untagged`), `fvRsDomAtt` (`VMM-DOM-VMWARE`) та критерії `fvCrtrn` у `AP-ERP-3TIER`.',
          'Зіставити `pcTag` (`sclass`) на `APIC-ALPHA-01` із записами EPM на `Node 111`.'
        ],
        steps: [
          'Виконайте `moquery -c fvAEPg` для `EPG-WEB`, `EPG-APP` та `EPG-DB`, зафіксувавши їхні `pcTag`.',
          'Запустіть `show vlan extended` і `show system internal epm endpoint` на `Node 111`, щоб простежити перехід `encap` -> `sclass`.'
        ]
      }
    },
    {
      title: 'Application Profiles (fvAp) i klasyfikacja EPG (fvAEPg): Static Path Binding vs Dynamic VMM vs IP/uSeg EPG',
      designBrief:
        'Klasyfikuj obciążenia EuroForge w Application Profiles (fvAp) i Endpoint Groups (fvAEPg) przy użyciu statycznych powiązań portów/vPC, dynamicznych grup portów VMware VMM oraz atrybutowych mikrosegmentowanych (uSeg) EPG.',
      overview:
        '**Application Profile (`fvAp`)** — taki jak `AP-ERP-3TIER`, `AP-DEV-SANDBOX` czy `AP-CORE-SERVICES` w EuroForge — to logiczny folder grupujący **Endpoint Groups (`fvAEPg`)** tworzące aplikację (`EPG-WEB`, `EPG-APP`, `EPG-DB`). Ponieważ `fvAEPg` jest podstawową tożsamością polityki mapowaną na sprzętowy **`pcTag` (`sclass`)**, punkty końcowe klasyfikuje się do EPG jednym z trzech mechanizmów: **Static Path Binding (`fvRsPathAtt`)**, **Dynamic VMM Domain Integration (`fvRsDomAtt` -> `VMM-DOM-VMWARE`)** lub **Attribute-Based Microsegmented (`uSeg`) EPG (`fvCrtrn`)**.',
      keyConcepts: [
        {
          term: 'Application Profile (`fvAp`) jako kontener polityk (nie granica przekazywania)',
          detail: '`fvAp` porządkuje powiązane EPG wizualnie i administracyjnie (`AP-ERP-3TIER`). Sam **`fvAp` nie wprowadza żadnych granic trasowania ani bezpieczeństwa**: dwa EPG w tym samym `fvAp` nadal wymagają kontraktów przy `enforced` VRF.'
        },
        {
          term: 'Statyczne powiązanie ścieżki (`fvRsPathAtt`: `regular`, `native`, `untagged`)',
          detail: 'Stosowane dla serwerów bare-metal, macierzy i trunków (`EPG-DB` na `Node 111/112` `IPG-VPC-SRV-LACP` `encap vlan-103`, `mode: regular` tagowany; `untagged` dla access; `native` dla 802.1Q native). Wymaga powiązania `PHYS-DOM-PROD` w `fvRsDomAtt`.'
        },
        {
          term: 'Dynamiczna klasyfikacja VMM (`fvRsDomAtt` -> `VMM-DOM-VMWARE`)',
          detail: 'APIC łączy się z `VCENTER-ALPHA-01` (`10.250.10.20`), tworzy grupę portów DVS (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`), przydziela dynamiczny VLAN (`1100-1199` z `VP-VMM-DYN`) i automatycznie wdraża go na vPC `Node 111/112`.'
        },
        {
          term: 'Mikrosegmentowane (`uSeg`) EPG (`isAttrBasedEPg: true`, `fvCrtrn`)',
          detail: 'Dopasowuje punkty końcowe wewnątrz istniejącego Base EPG/BD po **adresie IP/podsieci, MAC lub atrybutach VMware** (nazwa VM, system gościa, tag vNIC) i dynamicznie przeklasyfikowuje je do osobnego `pcTag`/`sclass` bez zmiany VLAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Trzy mechanizmy klasyfikacji EPG w EuroForge DC-ALPHA',
          detail:
            'Klasyfikacja pakietów wejściowych do `pcTag` (`sclass`) wewnątrz `AP-ERP-3TIER`:\n```\n1. Static Bare-Metal  : Node 111/112 Po1 (vlan-103) ----> [EPG-DB: pcTag 16386]\n2. Dynamic VMM ESXi   : vCenter PortGroup (vlan-1104) --> [EPG-APP: pcTag 16385]\n3. Attribute uSeg EPG : Base BD-WEB-101 + (IP/VM-Tag) --> [uSeg-WEB-DMZ: pcTag 16390]\n   (All three enforce policies uniformly in Leaf TCAM via sclass/pcTag!)\n```'
        },
        {
          title: 'Deployment i Resolution Immediacy na `fvRsPathAtt` oraz `fvRsDomAtt`',
          detail: 'Ścieżki statyczne używają `instrImedcy` (`immediate` vs `lazy` On-Demand). Domeny VMM oferują **Resolution Immediacy** (`pre-provision` / `immediate` / `on-demand`) i **Deployment Immediacy** (`immediate` vs `on-demand`): `immediate` wgrywa politykę po wykryciu ESXi przez CDP/LLDP, natomiast `on-demand` czeka na uruchomienie VM w danej grupie portów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj powiązanie z Domain (`fvRsDomAtt`), tryb puli VLAN (`static` dla bare-metal vs `dynamic` dla VMM) oraz `unicastRoute=yes` dla IP-uSeg przed podpięciem EPG. Ryzyko operacyjne: ustawienie `mode=untagged` na porcie trunkowym lub przypisanie dwóch EPG do tego samego `vlan-101` na jednym porcie wywołuje błąd `F0467` lub błędną klasyfikację; nakładające się kryteria `fvCrtrn` w uSeg powodują kolizje `pcTag`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: wyeksportuj JSON `AP-ERP-3TIER` przed zmianą `fvRsPathAtt` lub dodaniem reguł `uSeg` `fvCrtrn`. Jeśli niezgodność `untagged`/`regular` lub selektor uSeg zakłóci ruch, usuń wadliwy obiekt potomny `fvRsPathAtt` / `fvCrtrn` lub przywróć poddrzewo `fvAp`.'
        }
      ],
      cliTitles: [
        'Inspekcja powiązań klasyfikacji EPG (Static Path, VMM Domain i uSeg Criteria) na APIC (Simulated evidence)',
        'Weryfikacja sprzętowego pcTag (sclass), trybu VLAN i punktów końcowych VMM/statycznych na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` zwraca `EPG-DB` (`isAttrBasedEPg: false`, `fvRsPathAtt` `encap: vlan-103`, `mode: regular`) oraz `EPG-APP` (`fvRsDomAtt` do `VMM-DOM-VMWARE`); na `Node 111` `show system internal epm endpoint` potwierdza hosty oznaczone przydzielonym `sclass` (`pcTag`).',
      comparisonTable: {
        title: 'Porównanie mechanizmów klasyfikacji EPG w ACI',
        headers: ['Typ klasyfikacji', 'Główny klucz dopasowania', 'Wymagania Domain i Pool', 'Najlepsze użycie w EuroForge'],
        rows: [
          ['Static Path (`fvRsPathAtt`)', 'Leaf/vPC + `encap vlan-X` (`regular`/`untagged`/`native`)', '`PHYS-DOM-PROD` + `VP-PHYS-STATIC`', 'Fizyczne bazy (`EPG-DB`), serwery Linux bare-metal, macierze'],
          ['Dynamic VMM (`vmmDomP`)', 'Dynamiczny VLAN DVS PortGroup (`1100-1199`)', '`VMM-DOM-VMWARE` + `VP-VMM-DYN`', 'VM ESXi zarządzane przez `VCENTER-ALPHA-01` (`EPG-APP`)'],
          ['Attribute uSeg (`fvCrtrn`)', 'IP/MAC lub nazwa/OS/tag VM w Base BD', 'Ten sam BD co Base EPG; `unicastRoute=yes` dla IP', 'Kwarantanna wewnątrz podsieci lub podział warstw VM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer bare-metal na Node 113 Eth1/5 wysyła nietagowane ramki, lecz show endpoint wykazuje zero adresów MAC w EPG-WEB (vlan-101)',
          causes: [
            '`fvRsPathAtt` na `EPG-WEB` skonfigurowano jako `mode: regular` (tagowane 802.1Q) zamiast `mode: untagged` (access) lub `native` (802.1p).',
            'Nietagowane ramki wejściowe są odrzucane, gdy na `Eth1/5` zaprogramowano wyłącznie tagowany tryb `regular`.'
          ],
          resolution: [
            'Sprawdź atrybut `mode` przez `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.dn*"EPG-WEB"\'` i dopasuj go do konfiguracji karty NIC serwera (`untagged` vs `regular`).'
          ]
        },
        {
          symptom: 'Oparty na IP uSeg EPG wewnątrz BD-APP-102 nie przeklasyfikowuje VM 10.102.1.40 z Base EPG',
          causes: [
            'Base EPG i uSeg EPG nie dzielą tego samego Bridge Domain (`BD-APP-102`) albo `unicastRoute` na `BD-APP-102` ma wartość `no`.',
            'Prefiks `fvIpAttr` (`10.102.1.40/32`) w `fvCrtrn` brakuje lub koliduje z inną regułą uSeg.'
          ],
          resolution: [
            'Potwierdź, że oba EPG wskazują `BD-APP-102` (`unicastRoute: yes`), a następnie sprawdź aktualizację `sclass` w `show system internal epm endpoint ip 10.102.1.40`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy umieszczenie dwóch EPG w tym samym Application Profile (`fvAp`) automatycznie pozwala im na komunikację?',
          a: 'B1-B2: Nie — Application Profile jest wyłącznie folderem administracyjnym w dzierżawcy; EPG w tym samym `fvAp` nadal wymagają kontraktów w trybie `enforced` VRF. Szczegóły Senior: W `AP-ERP-3TIER` grupy `EPG-WEB`, `EPG-APP` i `EPG-DB` dzielą jeden `fvAp` dla przejrzystości operacyjnej, ale `VRF-PROD` (`enforced`) izoluje je w TCAM do czasu przypięcia `CON-WEB-TO-APP` i `CON-APP-TO-DB`. Pytanie uzupełniające: Czy EPG w `AP-ERP-3TIER` może konsumować kontrakt z innego `fvAp`? Tak — kontrakty działają swobodnie między profilami.',
          difficulty: 'Foundation'
        },
        {
          q: 'Wyjaśnij różnicę między trybami `regular` (trunk), `native` (802.1p) i `untagged` (access) na statycznym powiązaniu ścieżki EPG (`fvRsPathAtt`).',
          a: 'B1-B2: `regular` oczekuje ramek tagowanych 802.1Q, `untagged` zmienia port w port access dla jednego nietagowanego EPG, a `native` dopuszcza jeden nietagowany VLAN natywny obok tagowanych trunków. Szczegóły Senior: Na `Node 111/112` `IPG-VPC-SRV-LACP` grupa `EPG-DB` (`vlan-103`, `regular`) wymaga tagowania 802.1Q po stronie Linuxa. Na `Node 113` `Eth1/5`, jeśli serwer wysyła ramki bez tagu, tryb `untagged` zdejmuje tagi na wyjściu i klasyfikuje ruch wejściowy do `vlan-101`. Nie wolno przypisać dwóch `untagged`/`native` EPG do jednego portu. Pytanie uzupełniające: Jaki błąd pojawi się przy próbie dodania `untagged` i `native` jednocześnie? Kolizja ścieżki/enkapsulacji (`F0467` / `invalid-path`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak domena VMM w ACI (`VMM-DOM-VMWARE`) klasyfikuje VM ESXi bez ręcznego przypisywania statycznych VLAN na każdym porcie leaf?',
          a: 'B1-B2: APIC integruje się z vCenter, tworząc grupy portów Distributed Switch wspierane dynamiczną pulą VLAN, po czym automatycznie wdraża te VLAN na portach leaf, gdzie przez LLDP/CDP wykryto hosty ESXi. Szczegóły Senior: Gdy `EPG-APP` łączy się z `VMM-DOM-VMWARE`, APIC zakłada grupę `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` na `VCENTER-ALPHA-01`, pobiera VLAN z `VP-VMM-DYN` (`1100-1199`) i przez `AEP-VMWARE-ESX` programuje go na `Node 111/112` `Eth1/20-21` według Resolution/Deployment Immediacy. Pytanie uzupełniające: Co zatrzymuje dynamiczne programowanie leafa przy wyłączonym LLDP/CDP na vSwitchu lub `IPG-VPC-ESX-LACP`? Leafy nie wykryją portów z ESXi, blokując wdrożenie `Immediate`/`On-Demand`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy wybrać uSeg EPG (`fvCrtrn`), a kiedy Endpoint Security Group (`fvESg`) w APIC 6.0 do mikrosegmentacji?',
          a: 'B1-B2: uSeg EPG dzieli obciążenia wewnątrz jednego Bridge Domain według atrybutów IP/MAC/VM, podczas gdy ESG rozciąga się na wiele Bridge Domain w całym VRF. Szczegóły Senior: Użyj uSeg, gdy masz już architekturę opartą na EPG (`TEN-PRODUCTION`) i chcesz odizolować pojedynczą VM lub IP wewnątrz `BD-APP-102` bez migracji na kontrakty ESG — pamiętając o wspólnym BD z Base EPG oraz wymogu `unicastRoute=yes`. Wybierz `fvESg` dla nowych wdrożeń APIC `5.2+/6.0`, które oddzielają strefy bezpieczeństwa od warstw L2 BD. Pytanie uzupełniające: Czy uSeg EPG może dopasowywać VM po systemie gościa lub tagu VMware? Tak — przez kryteria `fvVmAttr` w domenie VMM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie klasyfikacji Static Path, VMM Dynamic i uSeg EPG',
        objectives: [
          'Zbadać `fvRsPathAtt` (`regular`/`untagged`), `fvRsDomAtt` (`VMM-DOM-VMWARE`) oraz kryteria `fvCrtrn` w `AP-ERP-3TIER`.',
          'Powiązać wartości `pcTag` (`sclass`) na `APIC-ALPHA-01` z wpisami EPM na `Node 111`.'
        ],
        steps: [
          'Wykonaj `moquery -c fvAEPg` dla `EPG-WEB`, `EPG-APP` i `EPG-DB`, notując ich `pcTag`.',
          'Uruchom `show vlan extended` i `show system internal epm endpoint` na `Node 111`, śledząc mapowanie `encap` -> `sclass`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-ten-epg-vs-vlan-encap-myth
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-epg-vs-vlan-encap-myth',
    {
      title: 'Чому EPG != VLAN та інкапсуляція != повна межа політики (локальні для leaf/порту VLAN проти глобальних)',
      designBrief:
        'Спростуйте міф «EPG дорівнює VLAN» у EuroForge DC-ALPHA, довівши, як локальні для leaf Platform-Independent VLAN, Port-Local VLAN Scope та апаратна класифікація sclass/pcTag відокремлюють інкапсуляцію від меж безпеки.',
      overview:
        'Стійкою помилкою інженерів, які переходять із Catalyst 9500, є трактування **EPG = VLAN** і припущення, ніби тег 802.1Q VLAN задає межу безпеки фабрики. У Cisco ACI **802.1Q VLAN ID (`encap`) — це лише вхідна мітка класифікації на кабелі**, яка транслюється на leaf у **внутрішній Platform-Independent (`PI`) VLAN**, **VNID Bridge Domain** і **безпековий `sclass` (`pcTag`)**. Один EPG (`EPG-WEB`) може одночасно використовувати `vlan-101` на `Node 113` і `vlan-2101` на `Node 114` — тоді як **Per-Port VLAN Scope (`l2IfPol: port-local`)** дозволяє двом портам одного leaf повторно використовувати `vlan-101` у *зовсім різних* EPG.',
      keyConcepts: [
        {
          term: 'Інкапсуляція (`encap`) лише як вхідна мітка',
          detail: 'Коли пакет із тегом `vlan-101` надходить на `Node 113 Eth1/5`, leaf відображає `(Порт, vlan-101)` -> `EPG-WEB` (`pcTag/sclass`) + `BD-WEB-101` (`VNID`). Усередині фабрики iVXLAN тег 802.1Q знімається й замінюється на VXLAN `VNID` + `sclass`.'
        },
        {
          term: 'Глобальна проти портової області VLAN (`l2IfPol`: `vlanScope`)',
          detail: 'Типово (`Global` на рівні leaf) `vlan-101` на комутаторі вказує лише на один EPG/BD на всіх його портах. Увімкнення **`Port Local`** (`l2IfPol: port-local`) в IPG дозволяє `Eth1/5` привʼязати `vlan-101` -> `EPG-A`, а `Eth1/6` — `vlan-101` -> `EPG-B` на *тому самому leaf*.'
        },
        {
          term: 'Один EPG із різними VLAN ID на різних leaf-комутаторах',
          detail: 'Оскільки `EPG-WEB` привʼязується по шляхах (`fvRsPathAtt`), `Node 113` може використовувати `vlan-101`, а `Node 114` — `vlan-2101` (чи VMM `vlan-1101`) у межах одного `EPG-WEB` і `BD-WEB-101` із прозорою трансляцією тегів на виході.'
        },
        {
          term: 'Чому інкапсуляція сама по собі != повна межа політики',
          detail: 'Два сервери у `vlan-101` всередині `EPG-WEB` вільно спілкуються без `Intra-EPG Isolation` чи `uSeg`/`ESG`; водночас сервери з `vlan-101` на `Node 113` і `vlan-1101` на `Node 111` у `EPG-WEB` поділяють один спільний периметр політики.'
        }
      ],
      architectureDetails: [
        {
          title: 'Трансляція інкапсуляції кабелю -> PI/PD VLAN -> фабричний iVXLAN sclass',
          detail:
            'Багатоінкапсуляційна трансляція `EPG-WEB` у EuroForge `DC-ALPHA`:\n```\n[Server A: vlan-101] ---> [Node 113 Eth1/5] --(PI VLAN 15, sclass 16384)--> iVXLAN (VNID 16001, sclass 16384)\n                                                                                  |\n[Server B: vlan-2101] <-- [Node 114 Eth1/6] <--(PI VLAN 22, sclass 16384)---------+ [ALPHA-SPINE-101]\n* Same EPG-WEB, same BD-WEB-101, DIFFERENT wire VLANs!\n```'
        },
        {
          title: 'Проєктні обмеження та апаратні нюанси Per-Port VLAN (`port-local`)',
          detail: 'Увімкнення `vlanScope: port-local` через `L2 Interface Policy` ізолює трансляцію `(порт, vlan)` на рівні інтерфейсу — корисно для колокації чи перекриття клієнтських VLAN 100 на одному leaf. Проте `port-local` має збігатися на обох пірах vPC (`Node 111/112`), споживає додаткові записи `PI VLAN` на leaf і обмежує деякі оптимізації.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте ємність PI VLAN у `show vlan extended` (~4096 локальних PI VLAN на leaf) та ідентичність `l2IfPol` на парі vPC перед увімкненням `port-local`. Операційний ризик: підключення двох портів зовнішнього некерованого L2-комутатора до `Node 113` (`vlan-101`) та `Node 114` (`vlan-2101`) в одному BD обʼєднує обидва зовнішні VLAN в один широкомовний домен і загрожує петлями без MCP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: збережіть JSON `l2IfPol` і `fvRsPathAtt` перед зміною `vlanScope` на `port-local` або обʼєднанням різних VLAN в один EPG. У разі колізії інкапсуляції (`F0467`) чи петлі L2 видаліть нову привʼязку `fvRsPathAtt` і поверніть `l2IfPol` у режим `global`.'
        }
      ],
      cliTitles: [
        'Перевірка Global проти Port-Local L2 Interface Policy та різних encap у EPG на APIC (Simulated evidence)',
        'Перевірка відображення wire encap -> внутрішній PI VLAN -> EPG sclass на Node 113 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c l2IfPol` показує `vlanScope: global` (або `port-local`), а `fvRsPathAtt` у `EPG-WEB` містить різні інкапсуляції; на `Node 113` `show vlan extended` відображає `vlan-101` у локальний PI VLAN і `TEN-PRODUCTION:AP-ERP-3TIER:EPG-WEB`.',
      comparisonTable: {
        title: 'Global проти Port-Local VLAN Scope та реальність EPG vs VLAN',
        headers: ['Вимір', 'Global Leaf VLAN Scope (Типово)', 'Port-Local VLAN Scope (`port-local`)'],
        rows: [
          ['Той самий VLAN ID на 2 портах одного leaf', 'Мусить належати ТОМУ САМОМУ EPG', 'Може належати РІЗНИМ EPG/BD'],
          ['Апаратне споживання PI VLAN', '1 PI VLAN на всі порти з `vlan-X`', '1 PI VLAN на кожну пару `(порт, vlan-X)`'],
          ['Вимога до пари vPC', 'Стандарт у `IPG-VPC-SRV-LACP`', 'Має бути ідентичним на обох IPG пари vPC'],
          ['Основне застосування', 'Типовий корпоративний `TEN-PRODUCTION`', 'Перекриття старих/клієнтських VLAN ID на спільних leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Привʼязка vlan-101 до другого EPG (EPG-TEST) на Node 113 Eth1/8 викликає fault F0467 (encap-already-in-use), бо Eth1/5 уже використовує vlan-101 для EPG-WEB',
          causes: [
            'Обидва інтерфейси `Eth1/5` і `Eth1/8` використовують типовий `Global` VLAN Scope (`l2IfPol: vlanScope=global`), який дозволяє `vlan-101` належати лише одному EPG на комутаторі.'
          ],
          resolution: [
            'Виділіть окремий VLAN (`vlan-109`) із `VP-PHYS-STATIC` для `EPG-TEST` АБО застосуйте `port-local` `l2IfPol` в IPG для `Eth1/8` (і `Eth1/5`, якщо обидва мають перевикористовувати `vlan-101` у різних EPG).'
          ]
        },
        {
          symptom: 'Інженери очікують, що зміна інкапсуляції EPG із vlan-101 на vlan-2101 на Node 114 ізолює сервери Node 114 від Node 113 (vlan-101)',
          causes: [
            'Обидва порти `Node 113 (vlan-101)` і `Node 114 (vlan-2101)` лишаються в одному `EPG-WEB` і `BD-WEB-101`, тому ACI прозоро транслює теги між ними.'
          ],
          resolution: [
            'Для ізоляції серверів на рівні політик створюйте окремі EPG (або вмикайте `Intra-EPG Isolation` / `uSeg` / `ESG`) замість простої зміни тегу VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому твердження «ACI EPG — це просто перейменований VLAN» технічно хибне?',
          a: 'B1-B2: VLAN — це лише локальний тег 802.1Q на інтерфейсі, тоді як EPG — загальнофабрична група безпеки, яка може мати різні VLAN (або VMM і IP-атрибути) на різних leaf. Деталі Senior: На `Node 113` `EPG-WEB` може використовувати `vlan-101`, на `Node 114` — `vlan-2101`, а через `VCENTER-ALPHA-01` — динамічний `vlan-1101`; APIC знімає зовнішній VLAN на вході, передає через VNID `BD-WEB-101` і `sclass` (`pcTag`) `EPG-WEB`, і підставляє цільовий VLAN на виході. Уточнення: Що робити, якщо на leaf закінчилися глобальні `vlan-101` для різних клієнтів? Увімкнути `Port Local` VLAN scope у `l2IfPol`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли Cisco ACI дозволяє одному й тому самому VLAN ID (наприклад, vlan-101) належати двом різним EPG на одному leaf-комутаторі?',
          a: 'B1-B2: Лише тоді, коли Interface Policy Group використовує L2 Interface Policy (`l2IfPol`) із режимом `Port Local` VLAN Scope замість типового `Global`. Деталі Senior: За типового `Global` `vlan-101` відображається в один внутрішній PI VLAN на leaf (`F0467` забороняє другий EPG з `vlan-101`). Увімкнення `vlanScope: port-local` виділяє окремі PI VLAN на кожну пару `(порт, encap)`, дозволяючи `Eth1/5` і `Eth1/6` на `Node 113` обслуговувати різні EPG (за симетричного налаштування пірів vPC). Уточнення: Який апаратний ресурс потрібно контролювати при активному `port-local`? Локальний ліміт `PI VLAN` на leaf (~4096 мінус системні VLAN).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому сама по собі інкапсуляція VLAN не є повною межею політики безпеки всередині EPG?',
          a: 'B1-B2: Бо трафік із різних портів і VLAN, класифікований в один EPG, отримує однаковий `sclass` і вільно проходить без контрактів, доки не ввімкнено `Intra-EPG` ізоляцію. Деталі Senior: Всередині `EPG-WEB` хости на `Node 113 (vlan-101)` і `Node 114 (vlan-2101)` мають спільний `pcTag` і обмінюються L2/L3-юнікастом без перешкод. Справжня мікросегментація потребує окремих EPG із контрактами, `Intra-EPG Isolation`, `uSeg` або ESG. Уточнення: Якщо ввімкнути `Intra-EPG Isolation` на `EPG-WEB`, чи зможуть веб-сервери звертатися до `EPG-APP`? Так — блокується лише внутрішній трафік усередині `EPG-WEB`, а контракти між EPG (`CON-WEB-TO-APP`) працюють.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Інженер запитує: «Якщо leaf-комутатор має обмеження ~4096 внутрішніх PI VLAN, як ACI обіцяє 16 мільйонів сегментів?» Поясніть.',
          a: 'B1-B2: Ліміт 4096 стосується лише локальних фізичних інкапсуляцій на одному конкретному leaf, тоді як по всій фабриці spine-leaf ACI використовує 24-бітні VXLAN VNID (до 16 мільйонів сегментів). Деталі Senior: Кожен leaf локально транслює лише ті інкапсуляції EPG, які реально розгорнуті на *цьому leaf* (через `On-Demand` або статичні привʼязки), передаючи глобальний 24-бітний BD VNID і 16-бітний `sclass` у заголовках iVXLAN крізь `ALPHA-SPINE-101/102`. Уточнення: Що станеться, якщо привʼязати 4000 статичних EPG до *одного* leaf? Цей leaf вичерпає локальну таблицю ~4K VLAN/BD.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка локальної трансляції PI VLAN і розділення Port-Local Encap',
        objectives: [
          'Простежити трансляцію `encap vlan-101` у локальний PI VLAN на leaf та фабричний iVXLAN `VNID` + `sclass`.',
          'Перевірити, як `l2IfPol` `port-local` перевизначає глобальну унікальність VLAN на leaf.'
        ],
        steps: [
          'Виконайте `show vlan extended` на `Node 113` та `Node 114` для порівняння локальних PI VLAN ID для `EPG-WEB`.',
          'Перевірте `l2IfPol` `vlanScope` через `moquery` на `APIC-ALPHA-01` і проаналізуйте поведінку `F0467` при повторному використанні encap у `global`.'
        ]
      }
    },
    {
      title: 'Dlaczego EPG != VLAN, a enkapsulacja != pełna granica polityki (lokalne dla leafa/portu VLAN vs globalne)',
      designBrief:
        'Obal mit „EPG równa się VLAN” w EuroForge DC-ALPHA, udowadniając jak lokalne dla leafa Platform-Independent VLAN, Port-Local VLAN Scope oraz klasyfikacja sclass/pcTag oddzielają enkapsulację od granic bezpieczeństwa.',
      overview:
        'Utrwalonym błędem inżynierów migrujących z Catalyst 9500 jest traktowanie **EPG = VLAN** i zakładanie, że tag 802.1Q wyznacza granicę bezpieczeństwa fabryki. W Cisco ACI **802.1Q VLAN ID (`encap`) jest wyłącznie etykietą klasyfikacji wejściowej na przewodzie**, tłumaczoną na leafie na **wewnętrzny Platform-Independent (`PI`) VLAN**, **VNID Bridge Domain** oraz **identyfikator bezpieczeństwa `sclass` (`pcTag`)**. Jeden EPG (`EPG-WEB`) może jednocześnie używać `vlan-101` na `Node 113` i `vlan-2101` na `Node 114` — a odwrotnie, **Per-Port VLAN Scope (`l2IfPol: port-local`)** pozwala dwóm portom tego samego leafa użyć tego samego `vlan-101` w *zupełnie innych* EPG.',
      keyConcepts: [
        {
          term: 'Enkapsulacja (`encap`) wyłącznie jako etykieta wejściowa',
          detail: 'Gdy pakiet z tagiem `vlan-101` wpada na `Node 113 Eth1/5`, leaf mapuje `(Port, vlan-101)` -> `EPG-WEB` (`pcTag/sclass`) + `BD-WEB-101` (`VNID`). Wewnątrz fabryki iVXLAN tag 802.1Q jest zdejmowany i zastępowany przez VXLAN `VNID` + `sclass`.'
        },
        {
          term: 'Globalny vs portowy zakres VLAN (`l2IfPol`: `vlanScope`)',
          detail: 'Domyślnie (`Global` na leafie) `vlan-101` na przełączniku wskazuje jeden EPG/BD na wszystkich jego portach. Ustawienie **`Port Local`** (`l2IfPol: port-local`) w IPG pozwala, by `Eth1/5` mapował `vlan-101` -> `EPG-A`, a `Eth1/6` `vlan-101` -> `EPG-B` na *tym samym leafie*.'
        },
        {
          term: 'Jeden EPG z różnymi VLAN ID na różnych przełącznikach leaf',
          detail: 'Ponieważ `EPG-WEB` wiąże się per ścieżka (`fvRsPathAtt`), `Node 113` może używać `vlan-101`, a `Node 114` `vlan-2101` (lub VMM `vlan-1101`) w tym samym `EPG-WEB` i `BD-WEB-101`, z płynną translacją tagów przy wyjściu.'
        },
        {
          term: 'Dlaczego sama enkapsulacja != pełna granica polityki',
          detail: 'Dwa serwery w `vlan-101` wewnątrz `EPG-WEB` rozmawiają swobodnie bez `Intra-EPG Isolation` czy `uSeg`/`ESG`; z kolei serwery z `vlan-101` na `Node 113` i `vlan-1101` na `Node 111` w `EPG-WEB` dzielą dokładnie tę samą granicę polityki.'
        }
      ],
      architectureDetails: [
        {
          title: 'Translacja Wire Encap -> Leaf PI/PD VLAN -> Fabryczny iVXLAN sclass',
          detail:
            'Wielo-enkapsulacyjna translacja `EPG-WEB` w EuroForge `DC-ALPHA`:\n```\n[Server A: vlan-101] ---> [Node 113 Eth1/5] --(PI VLAN 15, sclass 16384)--> iVXLAN (VNID 16001, sclass 16384)\n                                                                                  |\n[Server B: vlan-2101] <-- [Node 114 Eth1/6] <--(PI VLAN 22, sclass 16384)---------+ [ALPHA-SPINE-101]\n* Same EPG-WEB, same BD-WEB-101, DIFFERENT wire VLANs!\n```'
        },
        {
          title: 'Ograniczenia projektowe i sprzętowe Per-Port VLAN (`port-local`)',
          detail: 'Włączenie `vlanScope: port-local` przez `L2 Interface Policy` izoluje translację `(port, vlan)` na poziomie interfejsu — przydatne przy kolokacji lub nakładających się VLAN 100 klientów na jednym leafie. Wymaga jednak identycznej konfiguracji na obu parach vPC (`Node 111/112`), zużywa dodatkowe wpisy `PI VLAN` i ogranicza część optymalizacji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj pojemność PI VLAN przez `show vlan extended` (~4096 lokalnych PI VLAN na leaf) oraz spójność `l2IfPol` na parach vPC przed włączeniem `port-local`. Ryzyko operacyjne: wpięcie dwóch portów niezarządzanego przełącznika L2 do `Node 113` (`vlan-101`) i `Node 114` (`vlan-2101`) w tym samym BD mostkuje oba zewnętrzne VLANy i grozi pętlą bez MCP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz JSON `l2IfPol` i `fvRsPathAtt` przed zmianą `vlanScope` na `port-local` lub łączeniem różnych VLAN w jednym EPG. W przypadku kolizji enkapsulacji (`F0467`) lub pętli L2 usuń nowe powiązanie `fvRsPathAtt` i przywróć `l2IfPol` do zakresu `global`.'
        }
      ],
      cliTitles: [
        'Inspekcja Global vs Port-Local L2 Interface Policy i wielu encap w EPG na APIC (Simulated evidence)',
        'Weryfikacja mapowania wire encap -> wewnętrzny PI VLAN -> EPG sclass na Node 113 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c l2IfPol` pokazuje `vlanScope: global` (lub `port-local`), a `fvRsPathAtt` dla `EPG-WEB` zawiera różne enkapsulacje; na `Node 113` `show vlan extended` mapuje `vlan-101` na lokalny PI VLAN i `TEN-PRODUCTION:AP-ERP-3TIER:EPG-WEB`.',
      comparisonTable: {
        title: 'Zakres VLAN Global vs Port-Local oraz rzeczywistość EPG vs VLAN',
        headers: ['Wymiar', 'Global Leaf VLAN Scope (Domyślnie)', 'Port-Local VLAN Scope (`port-local`)'],
        rows: [
          ['Ten sam VLAN ID na 2 portach tego samego leafa', 'Musi należeć do TEGO SAMEGO EPG', 'Może należeć do RÓŻNYCH EPG/BD'],
          ['Zużycie sprzętowych PI VLAN', '1 PI VLAN współdzielony dla wszystkich portów `vlan-X`', '1 PI VLAN zużywany per para `(port, vlan-X)`'],
          ['Wymóg pary vPC', 'Standard w `IPG-VPC-SRV-LACP`', 'Musi być identyczny na obu IPG pary vPC'],
          ['Główne zastosowanie', 'Standardowy korporacyjny `TEN-PRODUCTION`', 'Nakładające się VLAN ID klientów na współdzielonych leafach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Powiązanie vlan-101 z drugim EPG (EPG-TEST) na Node 113 Eth1/8 zgłasza błąd F0467 (encap-already-in-use), gdy Eth1/5 już używa vlan-101 w EPG-WEB',
          causes: [
            'Oba porty `Eth1/5` i `Eth1/8` korzystają z domyślnego `Global` VLAN Scope (`l2IfPol: vlanScope=global`), który pozwala przypisać `vlan-101` tylko do jednego EPG na leafie.'
          ],
          resolution: [
            'Przydziel osobny VLAN (`vlan-109`) z `VP-PHYS-STATIC` do `EPG-TEST` ALBO zastosuj `port-local` `l2IfPol` w IPG dla `Eth1/8` (oraz `Eth1/5`, jeśli oba mają używać `vlan-101` w różnych EPG).'
          ]
        },
        {
          symptom: 'Inżynierowie oczekują, że zmiana encap EPG z vlan-101 na vlan-2101 na Node 114 odizoluje serwery na Node 114 od Node 113 (vlan-101)',
          causes: [
            'Oba porty `Node 113 (vlan-101)` i `Node 114 (vlan-2101)` nadal znajdują się w tym samym `EPG-WEB` i `BD-WEB-101`, więc ACI tłumaczy tagi przezroczyście.'
          ],
          resolution: [
            'Aby odizolować serwery na poziomie polityki, utwórz osobne EPG (lub włącz `Intra-EPG Isolation` / `uSeg` / `ESG`), zamiast zmieniać same tagi VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego stwierdzenie „ACI EPG to po prostu przemianowany VLAN” jest technicznie fałszywe?',
          a: 'B1-B2: VLAN to wyłącznie lokalny tag 802.1Q na interfejsie, natomiast EPG jest ogólnofabryczną grupą bezpieczeństwa mogącą używać różnych VLAN — a nawet atrybutów VMM czy IP — na różnych leafach. Szczegóły Senior: Na `Node 113` `EPG-WEB` może używać `vlan-101`, na `Node 114` `vlan-2101`, a na `VCENTER-ALPHA-01` dynamicznego `vlan-1101`; APIC zdejmuje tag na wejściu, przekazuje ruch przez VNID `BD-WEB-101` i `sclass` (`pcTag`) `EPG-WEB`, a na wyjściu nakłada docelowy tag. Pytanie uzupełniające: Co zrobić, gdy na leafie kończą się globalne `vlan-101` dla różnych klientów? Włączyć `Port Local` VLAN scope w `l2IfPol`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Kiedy Cisco ACI pozwala, aby dokładnie ten sam VLAN ID (np. vlan-101) należał do dwóch różnych EPG na tym samym przełączniku leaf?',
          a: 'B1-B2: Wyłącznie wtedy, gdy Interface Policy Group używa L2 Interface Policy (`l2IfPol`) z ustawieniem `Port Local` VLAN Scope zamiast domyślnego `Global`. Szczegóły Senior: Przy domyślnym `Global` `vlan-101` mapuje się na jeden wewnętrzny PI VLAN per leaf (`F0467` blokuje drugi EPG z `vlan-101`). Włączenie `vlanScope: port-local` przydziela osobne PI VLAN dla pary `(interfejs, encap)`, pozwalając `Eth1/5` i `Eth1/6` na `Node 113` obsługiwać różne EPG (przy zachowaniu symetrii na parach vPC). Pytanie uzupełniające: Jaki limit sprzętowy należy monitorować przy intensywnym `port-local`? Wyczerpanie lokalnych `PI VLAN` na leafie (~4096 minus VLANy systemowe).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego sama enkapsulacja VLAN nie stanowi pełnej granicy polityki bezpieczeństwa wewnątrz EPG?',
          a: 'B1-B2: Ponieważ ruch z różnych portów i VLAN zmapowany do tego samego EPG otrzymuje identyczny `sclass` i przechodzi swobodnie bez kontraktów, jeśli nie włączono izolacji `Intra-EPG`. Szczegóły Senior: Wewnątrz `EPG-WEB` hosty na `Node 113 (vlan-101)` i `Node 114 (vlan-2101)` współdzielą tożsamość `pcTag` i wymieniają ruch unicast L2/L3 bez przeszkód. Prawdziwa mikrosegmentacja wymaga osobnych EPG z kontraktami, `Intra-EPG Isolation`, `uSeg` lub ESG APIC `6.0`. Pytanie uzupełniające: Jeśli włączysz `Intra-EPG Isolation` na `EPG-WEB`, czy serwery web nadal sięgną do `EPG-APP`? Tak — blokowany jest wyłącznie ruch wewnątrz `EPG-WEB`, a kontrakty między EPG (`CON-WEB-TO-APP`) działają normalnie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Inżynier starszych sieci pyta: „Skoro przełącznik leaf ma limit ~4096 wewnętrznych PI VLAN, jak ACI twierdzi, że wspiera 16 milionów segmentów?”',
          a: 'B1-B2: Limit 4096 dotyczy wyłącznie lokalnych enkapsulacji fizycznych na jednym leafie, natomiast w całej fabryce spine-leaf ACI stosuje 24-bitowe VXLAN VNID (do 16 milionów segmentów). Szczegóły Senior: Każdy leaf lokalnie tłumaczy aktywne enkapsulacje portowe na `PI/PD` VLAN wyłącznie dla EPG wdrożonych na *tym konkretnym leafie* (`On-Demand` lub ścieżki statyczne), przenosząc globalny 24-bitowy BD VNID oraz 16-bitowy `sclass` w nagłówkach iVXLAN przez `ALPHA-SPINE-101/102`. Pytanie uzupełniające: Co się stanie, jeśli wdrożysz 4000 statycznych EPG na *jednym* leafie? Ten konkretny leaf wyczerpie lokalną tablicę ~4K VLAN/BD.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dowód lokalnej translacji PI VLAN i separacji Port-Local Encap',
        objectives: [
          'Prześledzić translację `encap vlan-101` na lokalny PI VLAN na leafie oraz fabryczny iVXLAN `VNID` + `sclass`.',
          'Sprawdzić, jak `l2IfPol` `port-local` omija globalną unikalność VLAN per leaf.'
        ],
        steps: [
          'Uruchom `show vlan extended` na `Node 113` i `Node 114`, porównując lokalne PI VLAN ID dla `EPG-WEB`.',
          'Odpytaj `l2IfPol` `vlanScope` przez `moquery` na `APIC-ALPHA-01` i zaobserwuj zachowanie `F0467` przy powieleniu encap w trybie `global`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-ten-esg-endpoint-security-groups
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-esg-endpoint-security-groups',
    {
      title: 'Endpoint Security Groups (fvESg, APIC 5.x/6.x): відокремлення безпеки від BD, класифікація IP/Tag/Selector та обмеження релізів',
      designBrief:
        'Спроєктуйте Endpoint Security Groups (fvESg) в APIC 5.2(x)/6.0(x) для відокремлення зон безпеки EuroForge від Bridge Domain через VRF-селектори IP, Tag та EPG з урахуванням обмежень сумісності релізів.',
      overview:
        'Традиційно в Cisco ACI кожен **`fvAEPg`** жорстко поєднував **просування** (один `fvBD`) із **безпекою** (один `pcTag` + контракти) — тому сервери з різних підмереж (`BD-APP-102` і `BD-ERP-104`) не могли належати одній групі безпеки. Починаючи з APIC `5.0(1)` і з розвитком у `5.2(x)/6.0(x)`, **Endpoint Security Groups (`fvESg`)** знімають це обмеження: **EPG + BD відповідають за L2/L3-просування**, а **ESG привʼязуються напряму до VRF (`fvCtx`)** і групують хости з *кількох Bridge Domain* через **селектори IP, Tag і EPG/L3Out** із дотриманням матриць релізів.',
      keyConcepts: [
        {
          term: 'Безпека на рівні VRF (`fvESg` -> `fvCtx`) проти EPG на рівні BD (`fvAEPg` -> `fvBD`)',
          detail: 'ESG привʼязується до `VRF-PROD` (`fvRsScope`), а не до одного BD. Тому єдина `ESG-ERP-APP-TIER` може обʼєднати навантаження з `BD-APP-102` (`10.102.1.0/24`) та `BD-ERP-104` (`10.104.1.0/24`) під одним `pcTag` і спільними контрактами.'
        },
        {
          term: 'Селектори ESG (`fvEPSelector`, `fvTagSelector`, `fvEPgSelector`)',
          detail: 'Кінцеві точки динамічно отримують `pcTag` ESG за трьома сімействами селекторів: **IP/Subnet Selectors** (`10.102.1.50/32` або `/24`), **Tag Selectors** (теги ВМ vCenter або статичні теги політик) та **EPG Selectors** (обгортання класичних `fvAEPg` під час міграції).'
        },
        {
          term: 'Просування все одно вимагає EPG та Bridge Domain',
          detail: 'ESG **ніколи** не привʼязуються безпосередньо до VLAN, фізичних портів або порт-груп VMM. Хости все одно входять у фабрику через базовий EPG (`EPG-APP` на `BD-APP-102`) з `unicastRoute=yes`, щоб EPM вивчав IP і теги для ESG.'
        },
        {
          term: 'Обмеження `DOC_RELEASE_DEPENDENT` (сумісність EPG-to-ESG та ASIC CloudScale)',
          detail: 'В APIC `5.x/6.0(x)` **прямі контракти між стандартним EPG та ESG в одному VRF здебільшого не підтримуються** (усі групи у VRF мають перейти на ESG, або взаємодіяти через межі L3Out/VRF залежно від матриці 6.0(x)); потрібні leaf CloudScale EX/FX/FX3/GX.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура відокремленого просування (BD/EPG) і безпеки (VRF/ESG)',
          detail:
            'EuroForge `TEN-PRODUCTION` (`VRF-PROD`) за моделі ESG у APIC 6.0(x):\n```\n[FORWARDING PLANE: BD + EPG]                  [SECURITY PLANE: VRF-PROD + fvESg]\n  BD-APP-102 (10.102.1.1/24) -> EPG-APP ---+---> [ESG-ERP-MIDDLEWARE] (IP/Tag Selector)\n  BD-ERP-104 (10.104.1.1/24) -> EPG-ERP ---+           |\n                                                (CON-ESG-APP-TO-DB: TCP/5432)\n  BD-DB-103  (10.103.1.1/24) -> EPG-DB  -------> [ESG-ERP-DATA] (EPG Selector)\n```'
        },
        {
          title: 'Пріоритет селекторів та ізоляція Intra-ESG (`pcEnfDir` / `prefGrMemb`)',
          detail: 'Коли хост підпадає під селектор ESG, його `sclass` на leaf змінюється з `pcTag` базового EPG на `pcTag` ESG (пріоритет: IP > MAC/Tag > EPG). ESG підтримують **Intra-ESG Isolation** (`intraEsgIsolation`) і **Preferred Group** так само, як EPG.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте версію APIC (`5.2(x)`/`6.0(x)`), апаратні leaf CloudScale (`N9K-C93180YC-FX3` у `DC-ALPHA`), `unicastRoute=yes` на всіх BD і матрицю сумісності ESG Cisco APIC `6.0(x)` (`DOC_RELEASE_DEPENDENT`). Операційний ризик: переведення одного `EPG-APP` в ESG без одночасного переведення `EPG-WEB` і `EPG-DB` розриває `CON-WEB-TO-APP` і `CON-APP-TO-DB`, оскільки прямі контракти EPG-до-ESG в одному VRF обмежені!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: створіть знімок `configExportP` перед додаванням `fvEPgSelector` чи `fvEPSelector` у `TEN-PRODUCTION`. Якщо хости втратять звʼязність після перекласифікації ESG, видаліть дочірні обʼєкти селектора `fvESg` (це одразу поверне `pcTag` базового EPG) або відкотіть знімок APIC.'
        }
      ],
      cliTitles: [
        'Перевірка Endpoint Security Groups (fvESg), Scope та Selectors в APIC 6.0(x) (Simulated evidence)',
        'Перевірка перекласифікованого ESG sclass (pcTag) та апаратних Zoning Rules на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvESg` перелічує `ESG-ERP-MIDDLEWARE` з областю `VRF-PROD` і записами `fvEPSelector`/`fvTagSelector`; `Node 111` `show system internal epm endpoint` підтверджує спільний ESG `sclass` (`pcTag`) для хостів із `10.102.1.0/24` та `10.104.1.0/24`.',
      comparisonTable: {
        title: 'Порівняння класичного EPG (fvAEPg), uSeg EPG та Endpoint Security Group (fvESg)',
        headers: ['Можливість', 'Стандартний EPG (`fvAEPg`)', 'uSeg EPG (`fvCrtrn`)', 'Endpoint Security Group (`fvESg`)'],
        rows: [
          ['Батьківська область політики', '1 Bridge Domain (`fvBD`)', '1 Bridge Domain (як у Base EPG)', '1 VRF (`fvCtx`) крізь БУДЬ-ЯКІ BD у VRF'],
          ['Привʼязка VLAN / порту', 'Пряма (`fvRsPathAtt` / `vmmDomP`)', 'Успадковує BD/порти Base EPG', 'Відсутня — покладається на EPG просування'],
          ['Критерії класифікації', 'Порт + VLAN / VMM PortGroup', 'IP / MAC / атрибути ВМ в 1 BD', 'IP-підмережі, теги VMM/політик, цілі EPG'],
          ['Вимоги релізу та апаратури', 'Усі релізи APIC і комутатори', 'Для повного IP/VM потрібні CloudScale/Gen2+', 'APIC `5.0+` (`DOC_RELEASE_DEPENDENT`); CloudScale EX/FX/GX']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після створення ESG-ERP-APP і вибору EPG-APP через fvEPgSelector EPG-APP втрачає звʼязок із EPG-WEB (який досі є стандартним EPG)',
          causes: [
            'В APIC `5.x/6.0(x)` після перекласифікації хостів `EPG-APP` в `ESG-ERP-APP` прямі контракти між стандартним `fvAEPg` (`EPG-WEB`) та `fvESg` (`ESG-ERP-APP`) у `VRF-PROD` не підтримуються.',
            'Старий контракт `CON-WEB-TO-APP` на `EPG-APP` більше не діє для нового ESG `pcTag`.'
          ],
          resolution: [
            'Обгорніть `EPG-WEB` в `ESG-ERP-WEB` (а `EPG-DB` в `ESG-ERP-DB`) у `VRF-PROD` і привʼяжіть контракти (`CON-WEB-TO-APP`, `CON-APP-TO-DB`) між ESG — або видаліть `fvEPgSelector`, доки всі рівні не мігрують разом.'
          ]
        },
        {
          symptom: 'IP-селектор ESG (10.102.1.50/32) не перекласифіковує сервер із базового EPG просування',
          causes: [
            'Bridge Domain просування (`BD-APP-102`) має `unicastRoute=no`, тому leaf EPM не вивчає IP-адреси.',
            '`fvRsScope` на ESG вказує на неправильний VRF (`VRF-DEV` замість `VRF-PROD`).'
          ],
          resolution: [
            'Перевірте `fvRsScope` на `fvESg` (має вказувати на `VRF-PROD`) і переконайтеся, що `BD-APP-102` має `unicastRoute=yes` для заповнення `show endpoint ip 10.102.1.50`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яке ключове архітектурне обмеження класичних EPG вирішують Endpoint Security Groups (fvESg)?',
          a: 'B1-B2: Звичайні EPG привʼязують політику безпеки до одного Bridge Domain, тоді як ESG привʼязуються до VRF і дозволяють одній зоні безпеки охоплювати кілька Bridge Domain і підмереж. Деталі Senior: У `TEN-PRODUCTION`, якщо сервери застосунків рознесені між `BD-APP-102` (`10.102.1.0/24`) і `BD-ERP-104` (`10.104.1.0/24`), стандартні EPG змушують дублювати контракти. Із `fvESg` (`APIC 5.2+/6.0`) обидва BD залишаються на рівні L2/L3 просування, а `ESG-ERP-MIDDLEWARE` обʼєднує обидві підмережі під одним `pcTag` через селектори IP або тегів. Уточнення: Чи може ESG працювати взагалі без базового EPG або BD? Ні — трафік усе одно входить у фабрику через EPG/BD просування.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Про яке критичне обмеження міграції (`DOC_RELEASE_DEPENDENT`) слід попередити команду перед упровадженням ESG у наявний EPG-VRF?',
          a: 'B1-B2: В APIC `5.x/6.0(x)` зазвичай не можна змішувати прямі контракти між стандартними EPG та ESG в одному VRF, тому міграція одного рівня зламає його контракти з немігрованими EPG. Деталі Senior: Щойно `EPG-APP` потрапляє під селектор `ESG-ERP-APP`, його хости отримують ESG `pcTag`, що розриває `CON-WEB-TO-APP` із `EPG-WEB` (`fvAEPg`). Архітектори повинні планувати одночасну міграцію VRF (обгортання `EPG-WEB`, `EPG-APP`, `EPG-DB` у ESG через `fvEPgSelector`) та звіряти матрицю сумісності релізу APIC `6.0(x)` (лише CloudScale leaf). Уточнення: Чи працюють External EPG L3Out із ESG? Так — APIC `5.2+/6.0` підтримує контракти ESG-до-L3Out відповідно до нотаток релізу.',
          difficulty: 'Senior'
        },
        {
          q: 'Як працюють Tag Selectors у ESG із VMware vCenter (`VCENTER-ALPHA-01`) порівняно зі статичними IP-селекторами?',
          a: 'B1-B2: Tag Selectors автоматично додають ВМ до ESG за тегами vCenter або тегами політик, усуваючи крихкі ручні списки IP при масштабуванні чи DHCP. Деталі Senior: Із `VMM-DOM-VMWARE` APIC синхронізує теги/атрибути VMware у правила `fvTagSelector`, миттєво класифікуючи нові ВМ у `ESG-ERP-APP` незалежно від того, в якому BD вони опинилися — поки `fvEPSelector` обслуговує фізичні сервери в `BD-DB-103`. Уточнення: Який селектор перемагає, якщо хост збігається і з IP-селектором, і з Tag-селектором? IP-селектор має вищий пріоритет за MAC/Tag та EPG-селектори.',
          difficulty: 'Senior'
        },
        {
          q: 'Для нової фабрики APIC 6.0(x) на комутаторах N9K-FX3 ви оберете схему 1:1 BD/EPG чи відокремлені Forwarding-EPG + ESG? Обґрунтуйте.',
          a: 'B1-B2: Відокремлені Forwarding-EPG + ESG переважають для нового проєкту на APIC 6.0(x), бо мережева команда керує VLAN/підмережами незалежно від зон безпеки на рівні VRF. Деталі Senior: На `N9K-C93180YC-FX3` (`APIC 6.0(x)`) розділення просування (`BD-APP-102`/`BD-ERP-104`) і безпеки (`fvESg`) запобігає вибуховому росту контрактів для багатопідмережних застосунків, дає хмарний zero-trust за тегами й гармонійно інтегрується з `NDO 4.x` Multi-Site — за умови повного переходу VRF `VRF-PROD` на ESG та перевірки сумісності L3Out/PBR. Уточнення: Коли краще залишитись на класичних `fvAEPg`? На апаратурі першого покоління або в legacy-VRF із тісними EPG Service Graph.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування VRF-орієнтованих Endpoint Security Groups (fvESg) крізь кілька Bridge Domain',
        objectives: [
          'Простежити привʼязку `fvESg` до `VRF-PROD`, поки EPG просування лишаються на `BD-APP-102` і `BD-ERP-104`.',
          'Перевірити призначення ESG `pcTag` і вимогу узгодженості ESG-контрактів у VRF.'
        ],
        steps: [
          'Виконайте запит `fvESg`, `fvRsScope` і `fvEPSelector` через `moquery` на `APIC-ALPHA-01`.',
          'Порівняйте значення `sclass` у `show system internal epm endpoint` на `Node 111` до та після спрацювання селектора ESG.'
        ]
      }
    },
    {
      title: 'Endpoint Security Groups (fvESg, APIC 5.x/6.x): oddzielenie bezpieczeństwa od BD, klasyfikacja IP/Tag/Selector i zastrzeżenia wydań',
      designBrief:
        'Zaprojektuj Endpoint Security Groups (fvESg) w APIC 5.2(x)/6.0(x), aby oddzielić strefy bezpieczeństwa EuroForge od Bridge Domain za pomocą selektorów IP, Tag i EPG na poziomie VRF z zachowaniem ograniczeń kompatybilności wydań.',
      overview:
        'Historycznie w Cisco ACI każdy **`fvAEPg`** łączył **przekazywanie** (jeden `fvBD`) z **bezpieczeństwem** (jeden `pcTag` + kontrakty) — serwery w różnych podsieciach (`BD-APP-102` i `BD-ERP-104`) nie mogły należeć do jednej grupy bezpieczeństwa. Wprowadzone w APIC `5.0(1)` i rozwinięte w `5.2(x)/6.0(x)` grupy **Endpoint Security Groups (`fvESg`)** znoszą to sprzężenie: **EPG + BD obsługują L2/L3**, natomiast **ESG podpinają się wprost pod VRF (`fvCtx`)** i klasyfikują punkty końcowe z *wielu Bridge Domain* przez **selektory IP, Tag i EPG/L3Out** przy ścisłych wymogach sprzętowo-wersyjnych.',
      keyConcepts: [
        {
          term: 'Bezpieczeństwo w skali VRF (`fvESg` -> `fvCtx`) vs EPG w skali BD (`fvAEPg` -> `fvBD`)',
          detail: 'ESG łączy się z `VRF-PROD` (`fvRsScope`), a nie z pojedynczym BD. Jedna grupa `ESG-ERP-APP-TIER` może więc objąć obciążenia z `BD-APP-102` (`10.102.1.0/24`) i `BD-ERP-104` (`10.104.1.0/24`) wspólnym `pcTag` i zestawem kontraktów.'
        },
        {
          term: 'Selektory ESG (`fvEPSelector`, `fvTagSelector`, `fvEPgSelector`)',
          detail: 'Punkty końcowe dynamicznie dziedziczą `pcTag` grupy ESG przez trzy rodziny selektorów: **IP/Subnet Selectors** (`10.102.1.50/32` lub `/24`), **Tag Selectors** (tagi VM vCenter lub statyczne tagi polityk) i **EPG Selectors** (obejmujące klasyczne `fvAEPg` podczas migracji).'
        },
        {
          term: 'Przekazywanie nadal wymaga EPG i Bridge Domain',
          detail: 'Grupy ESG **nigdy** nie wiążą się bezpośrednio z VLAN, portami fizycznymi ani grupami portów VMM. Punkty końcowe nadal wchodzą do fabryki przez EPG przekazywania (`EPG-APP` na `BD-APP-102`) z `unicastRoute=yes`, aby EPM uczył się IP i tagów.'
        },
        {
          term: 'Zastrzeżenia `DOC_RELEASE_DEPENDENT` (limity EPG-do-ESG i sprzęt CloudScale)',
          detail: 'W APIC `5.x/6.0(x)` **bezpośrednie kontrakty między standardowym EPG a ESG w tym samym VRF są co do zasady niewspierane** (wszystkie grupy w VRF powinny przejść na ESG lub komunikować się przez granice L3Out/VRF wg macierzy 6.0(x)); wymagane są leafy CloudScale EX/FX/FX3/GX.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura rozdzielonego przekazywania (BD/EPG) i bezpieczeństwa (VRF/ESG)',
          detail:
            'EuroForge `TEN-PRODUCTION` (`VRF-PROD`) w modelu ESG APIC 6.0(x):\n```\n[FORWARDING PLANE: BD + EPG]                  [SECURITY PLANE: VRF-PROD + fvESg]\n  BD-APP-102 (10.102.1.1/24) -> EPG-APP ---+---> [ESG-ERP-MIDDLEWARE] (IP/Tag Selector)\n  BD-ERP-104 (10.104.1.1/24) -> EPG-ERP ---+           |\n                                                (CON-ESG-APP-TO-DB: TCP/5432)\n  BD-DB-103  (10.103.1.1/24) -> EPG-DB  -------> [ESG-ERP-DATA] (EPG Selector)\n```'
        },
        {
          title: 'Pierwszeństwo selektorów oraz izolacja Intra-ESG (`pcEnfDir` / `prefGrMemb`)',
          detail: 'Gdy punkt końcowy dopasuje selektor ESG, jego `sclass` na leafie zmienia się z `pcTag` EPG przekazywania na `pcTag` ESG (kolejność pierwszeństwa: IP > MAC/Tag > EPG). ESG obsługują **Intra-ESG Isolation** (`intraEsgIsolation`) oraz **Preferred Group** analogicznie do EPG.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź wersję APIC (`5.2(x)`/`6.0(x)`), sprzęt CloudScale (`N9K-C93180YC-FX3` w `DC-ALPHA`), `unicastRoute=yes` na wszystkich BD oraz macierz kompatybilności ESG Cisco APIC `6.0(x)` (`DOC_RELEASE_DEPENDENT`). Ryzyko operacyjne: przeniesienie samego `EPG-APP` do ESG bez migracji `EPG-WEB` i `EPG-DB` zrywa `CON-WEB-TO-APP` i `CON-APP-TO-DB` z powodu ograniczeń kontraktów EPG-do-ESG w tym samym VRF!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: utwórz migawkę `configExportP` przed podpięciem `fvEPgSelector` lub `fvEPSelector` w `TEN-PRODUCTION`. W razie utraty łączności po przeklasyfikowaniu ESG usuń obiekty potomne selektorów `fvESg` (co natychmiast przywraca `pcTag` bazowego EPG) lub przywróć migawkę APIC.'
        }
      ],
      cliTitles: [
        'Inspekcja Endpoint Security Groups (fvESg), Scope i Selectors w APIC 6.0(x) (Simulated evidence)',
        'Weryfikacja przeklasyfikowanego ESG sclass (pcTag) i sprzętowych reguł Zoning na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvESg` wymienia `ESG-ERP-MIDDLEWARE` przypisane do `VRF-PROD` z wpisami `fvEPSelector`/`fvTagSelector`; na `Node 111` `show system internal epm endpoint` potwierdza wspólny ESG `sclass` (`pcTag`) dla hostów z `10.102.1.0/24` i `10.104.1.0/24`.',
      comparisonTable: {
        title: 'Porównanie standardowego EPG (fvAEPg), uSeg EPG i Endpoint Security Group (fvESg)',
        headers: ['Cecha', 'Standardowy EPG (`fvAEPg`)', 'uSeg EPG (`fvCrtrn`)', 'Endpoint Security Group (`fvESg`)'],
        rows: [
          ['Zakres polityki nadrzędnej', '1 Bridge Domain (`fvBD`)', '1 Bridge Domain (jak Base EPG)', '1 VRF (`fvCtx`) przez DOWOLNE BD w VRF'],
          ['Powiązanie VLAN / portu', 'Bezpośrednie (`fvRsPathAtt` / `vmmDomP`)', 'Dziedziczy BD/porty z Base EPG', 'Brak — używa EPG przekazywania dla L2'],
          ['Kryteria klasyfikacji', 'Port + VLAN / VMM PortGroup', 'IP / MAC / atrybuty VM w 1 BD', 'Podsieci IP, tagi VMM/polityk, całe EPG'],
          ['Wymagania wydania i sprzętu', 'Wszystkie wydania APIC i switche', 'Pełne IP/VM wymaga CloudScale/Gen2+', 'APIC `5.0+` (`DOC_RELEASE_DEPENDENT`); CloudScale EX/FX/GX']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po utworzeniu ESG-ERP-APP i wybraniu EPG-APP przez fvEPgSelector grupa EPG-APP traci łączność z EPG-WEB (nadal będącym standardowym EPG)',
          causes: [
            'W APIC `5.x/6.0(x)` po przeklasyfikowaniu punktów końcowych `EPG-APP` do `ESG-ERP-APP` bezpośrednie kontrakty między standardowym `fvAEPg` (`EPG-WEB`) a `fvESg` (`ESG-ERP-APP`) w `VRF-PROD` nie są obsługiwane.',
            'Dotychczasowy kontrakt `CON-WEB-TO-APP` na `EPG-APP` przestaje obowiązywać dla nowego `pcTag` ESG.'
          ],
          resolution: [
            'Obejmij `EPG-WEB` w `ESG-ERP-WEB` (a `EPG-DB` w `ESG-ERP-DB`) w `VRF-PROD` i podepnij kontrakty (`CON-WEB-TO-APP`, `CON-APP-TO-DB`) między ESG — albo wycofaj `fvEPgSelector` do czasu wspólnej migracji wszystkich warstw.'
          ]
        },
        {
          symptom: 'Selektor IP ESG (10.102.1.50/32) nie przeklasyfikowuje serwera z jego bazowego EPG przekazywania',
          causes: [
            'Bridge Domain przekazywania (`BD-APP-102`) ma `unicastRoute=no`, przez co leaf EPM nie uczy się adresów IP.',
            'Relacja `fvRsScope` na ESG wskazuje błędny VRF (`VRF-DEV` zamiast `VRF-PROD`).'
          ],
          resolution: [
            'Zweryfikuj `fvRsScope` na `fvESg` pod kątem `VRF-PROD` i upewnij się, że `BD-APP-102` ma `unicastRoute=yes`, aby wypełnić `show endpoint ip 10.102.1.50`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie główne ograniczenie architektoniczne EPG rozwiązują Endpoint Security Groups (fvESg)?',
          a: 'B1-B2: Standardowe EPG wiążą politykę bezpieczeństwa z jednym Bridge Domain, natomiast ESG podpinają się do VRF, dzięki czemu jedna strefa bezpieczeństwa może obejmować wiele Bridge Domain i podsieci. Szczegóły Senior: W `TEN-PRODUCTION`, gdy serwery aplikacji znajdują się w `BD-APP-102` (`10.102.1.0/24`) i `BD-ERP-104` (`10.104.1.0/24`), zwykłe EPG wymuszają duplikowanie kontraktów. Z `fvESg` (`APIC 5.2+/6.0`) oba BD obsługują L2/L3 przez lekkie EPG przekazywania, a `ESG-ERP-MIDDLEWARE` łączy obie podsieci pod jednym `pcTag` dzięki selektorom IP lub tagów. Pytanie uzupełniające: Czy ESG może działać całkowicie bez EPG przekazywania i BD? Nie — punkty końcowe nadal wchodzą do ACI przez EPG/BD.',
          difficulty: 'Intermediate'
        },
        {
          q: 'O jakim krytycznym zastrzeżeniu migracyjnym (`DOC_RELEASE_DEPENDENT`) musisz uprzedzić zespół przed wdrożeniem ESG w istniejącym VRF opartym na EPG?',
          a: 'B1-B2: W APIC `5.x/6.0(x)` co do zasady nie można mieszać bezpośrednich kontraktów między standardowymi EPG a ESG w tym samym VRF, więc migracja jednej warstwy zrywa jej kontrakty z niemigrowanymi EPG. Szczegóły Senior: Gdy `EPG-APP` zostanie objęty przez `ESG-ERP-APP`, jego hosty otrzymują `pcTag` ESG, unieważniając `CON-WEB-TO-APP` względem `EPG-WEB` (`fvAEPg`). Trzeba zaplanować skoordynowaną migrację VRF (`EPG-WEB`, `EPG-APP`, `EPG-DB` do ESG przez `fvEPgSelector`) i zweryfikować macierz kompatybilności APIC `6.0(x)` (wymagany sprzęt CloudScale). Pytanie uzupełniające: Czy L3Out External EPG współpracują z ESG? Tak — APIC `5.2+/6.0` wspiera kontrakty ESG-do-L3Out zależnie od szczegółów wydania.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak działają Tag Selectors ESG z VMware vCenter (`VCENTER-ALPHA-01`) w porównaniu do statycznych selektorów IP?',
          a: 'B1-B2: Tag Selectors automatycznie przydzielają VM do ESG na podstawie tagów vCenter lub statycznych tagów polityki, eliminując kruche ręczne listy IP przy skalowaniu czy zmianach DHCP. Szczegóły Senior: Przy `VMM-DOM-VMWARE` APIC synchronizuje atrybuty/tagi VMware do reguł `fvTagSelector`, natychmiast klasyfikując nowe VM w `ESG-ERP-APP` niezależnie od ich BD czy podsieci — podczas gdy `fvEPSelector` obsługuje serwery fizyczne w `BD-DB-103`. Pytanie uzupełniające: Który selektor wygrywa przy dopasowaniu zarówno selektora IP, jak i Tag? Selektor IP ma wyższy priorytet niż selektory MAC/Tag oraz EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Dla nowej fabryki APIC 6.0(x) na przełącznikach N9K-FX3 wybrałbyś 1:1 BD/EPG czy rozdzielone Forwarding-EPG + ESG? Uzasadnij.',
          a: 'B1-B2: Rozdzielone Forwarding-EPG + ESG sprawdza się lepiej w nowym projekcie APIC 6.0(x), bo zespół sieciowy zarządza VLAN/podsieciami niezależnie od stref bezpieczeństwa na poziomie VRF. Szczegóły Senior: Na `N9K-C93180YC-FX3` (`APIC 6.0(x)`) oddzielenie przekazywania (`BD-APP-102`/`BD-ERP-104`) od bezpieczeństwa (`fvESg`) zapobiega eksplozji kontraktów przy aplikacjach wielopodsieciowych, wspiera chmurowy zero-trust oparty na tagach i dobrze współgra z `NDO 4.x` Multi-Site — pod warunkiem przejścia całego `VRF-PROD` na ESG i weryfikacji kompatybilności L3Out/PBR. Pytanie uzupełniające: Kiedy pozostać przy klasycznych `fvAEPg`? Na sprzęcie pierwszej generacji lub w istniejących VRF z rozbudowanymi Service Graph EPG.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie Endpoint Security Groups (fvESg) na poziomie VRF dla wielu Bridge Domain',
        objectives: [
          'Zaobserwować powiązanie `fvESg` z `VRF-PROD`, gdy EPG przekazywania pozostają na `BD-APP-102` i `BD-ERP-104`.',
          'Zweryfikować przydział `pcTag` ESG oraz wymóg spójności kontraktów ESG w obrębie VRF.'
        ],
        steps: [
          'Sprawdź obiekty `fvESg`, `fvRsScope` i `fvEPSelector` przez `moquery` na `APIC-ALPHA-01`.',
          'Porównaj wartości `sclass` w `show system internal epm endpoint` na `Node 111` przed i po dopasowaniu selektora ESG.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-ten-multiple-bds-epgs-design
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-multiple-bds-epgs-design',
    {
      title: 'Опрацьований проєкт: кілька EPG в одному BD проти окремого BD на кожен EPG і топології Multi-BD VRF',
      designBrief:
        'Порівняйте архітектури 1:1 EPG-на-BD та N:1 Multi-EPG-на-BD у EuroForge VRF-PROD, оцінивши радіус L2 BUM-флудингу, економію підмереж, поведінку контрактів TCAM усередині BD та масштабування VRF.',
      overview:
        'Кожен архітектор ACI стикається з базовою дилемою всередині VRF: **виділити кожному EPG власний Bridge Domain (`1 EPG : 1 BD`)** чи **розмістити кілька EPG в одному Bridge Domain (`N EPG : 1 BD`)**? У EuroForge `TEN-PRODUCTION` проєкт `AP-ERP-3TIER` застосовує `1:1` (`BD-WEB-101`->`EPG-WEB`, `BD-APP-102`->`EPG-APP`, `BD-DB-103`->`EPG-DB`) для максимальної L2/L3-ізоляції, тоді як міграція плоских `/24` підмереж без зміни IP часто вимагає `N:1`. Обидва шаблони мають суттєві операційні наслідки.',
      keyConcepts: [
        {
          term: 'Шаблон `1 EPG : 1 BD` (максимальна ізоляція й чисті параметри)',
          detail: 'Кожен рівень має власний широкомовний домен L2, незалежне налаштування `arpFlood` / `unkMacUcastAct` / `fvEpRetPol` і чітке розділення `fvSubnet` `private`/`public` — без спільного домену відмов BUM.'
        },
        {
          term: 'Шаблон `N EPG : 1 BD` (збереження підмережі без переадресації IP)',
          detail: 'Кілька EPG (`EPG-LEGACY-APP`, `EPG-LEGACY-DB`) посилаються на один BD (`BD-LEGACY-105`, `10.105.1.1/24`). Хости зберігають чинні IP і шлюз, а `VRF-PROD` (`enforced`) контролює обмін між `EPG-LEGACY-APP` та `EPG-LEGACY-DB` контрактами.'
        },
        {
          term: 'Спільне широкомовлення L2 і компроміс `multiDstPktAct` у `N:1`',
          detail: 'У `N:1` ARP і broadcast розходяться по всіх EPG у BD, якщо не ввімкнено `multiDstPktAct=encap-flood` — тобто широкомовний шторм чи чужий DHCP-сервер в `EPG-LEGACY-APP` зачіпає `EPG-LEGACY-DB` на L2.'
        },
        {
          term: 'Масштабування Multi-BD VRF та гігієна контрактів',
          detail: 'Один `fvCtx` (`VRF-PROD`) легко обслуговує сотні BD на комутаторах CloudScale, тому `1:1` дає максимальну прозорість, а `N:1` лише економить IP. Ніколи не обʼєднуйте неспоріднені зони безпеки в один BD лише заради економії префікса `/24`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура 1:1 виділеного BD проти N:1 спільного BD для кількох EPG',
          detail:
            'Порівняння всередині `TEN-PRODUCTION` (`VRF-PROD`):\n```\nOPTION A (1:1 Isolation - ERP Standard)          OPTION B (N:1 Shared Subnet - Legacy Migration)\n[BD-APP-102] (10.102.1.1/24)                     [BD-LEGACY-105] (10.105.1.1/24)\n   +-- EPG-APP (ARP suppress, proxy)                |-- EPG-LEGACY-APP (vlan-105)\n[BD-DB-103]  (10.103.1.1/24)                        +-- EPG-LEGACY-DB  (vlan-106)\n   +-- EPG-DB  (Isolated L2 + Private)              * Shared ARP/BUM domain; contract enforces unicast!\n```'
        },
        {
          title: 'Реальність примусового виконання L2-юнікаст контрактів усередині одного BD',
          detail: 'Частий сюрприз у проєктах `N:1`: попри те, що `10.105.1.10` (`EPG-LEGACY-APP`) і `10.105.1.20` (`EPG-LEGACY-DB`) знаходяться в одній `/24` підмережі й отримують MAC одне одного через ARP, **leaf TCAM усе одно блокує L2-юнікаст між ними** за `VRF-PROD` (`enforced`), доки не буде привʼязаний контракт!'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: оцініть гнучкість IP-адресації, потребу в не-IP L2-протоколах (наприклад, кластерний heartbeat) і ризик ARP-штормів перед вибором `N:1`. Операційний ризик: подальше винесення EPG із `BD-LEGACY-105` у новий `BD-DB-106` вимагає зміни IP або перенесення всієї підмережі; у `N:1` прапорець `public` на BD відкриває *всі* EPG цього BD у `L3OUT-WAN-BGP`, якщо не використати точковий `/32` `fvSubnet` на EPG.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: створіть знімок `BD-LEGACY-105` та його EPG перед поділом монолітного VLAN на `N:1` EPG. Якщо несподіване блокування всередині BD зупинить `EPG-LEGACY-DB`, тимчасово додайте обидва EPG у `Preferred Group` або звʼяжіть тимчасовим контрактом `CON-LEGACY-TEMP`.'
        }
      ],
      cliTitles: [
        'Аудит відповідності Multi-EPG-to-BD та областей підмереж BD у VRF-PROD на APIC (Simulated evidence)',
        'Перевірка правил Zoning між EPG в одному BD і Sclass на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvRsBd` показує `1:1` BD (`BD-WEB-101`..`BD-DB-103`) і приклади `N:1` (`BD-LEGACY-105`, на який посилаються `EPG-LEGACY-APP` і `EPG-LEGACY-DB`); `Node 111` `show zoning-rule` підтверджує роздільний `pcTag`-контроль усередині спільного BD.',
      comparisonTable: {
        title: 'Порівняння архітектур 1:1 EPG-на-BD та N:1 Multi-EPG-на-BD',
        headers: ['Фактор проєктування', '`1 EPG : 1 BD` (Стандарт EuroForge)', '`N EPG : 1 BD` (Спільна підмережа)'],
        rows: [
          ['Гнучкість IP-підмереж', 'Окрема `/24` на рівень (`10.101`, `10.102`, `10.103`)', 'Зберігає наявну плоску `/24` без переадресації'],
          ['Домен L2 broadcast / штормів', 'Ізольований для кожного EPG', 'Спільний для всіх EPG у BD (окрім `encap-flood`)'],
          ['Гранулярність `public` для L3Out', 'Чистий `scope=public` на рівні BD (`BD-WEB-101`)', 'Вимагає `fvSubnet` на EPG для ізоляції префіксів'],
          ['Тюнінг BD (`arpFlood`/`proxy`)', 'Незалежний для кожного рівня', 'Однаковий для всіх EPG усередині BD']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два сервери в одній підмережі (10.105.1.10 в EPG-LEGACY-APP і 10.105.1.20 в EPG-LEGACY-DB у межах BD-LEGACY-105) отримують MAC через ARP, але ping не працює',
          causes: [
            'ARP-широкомовлення проходить, бо обидва EPG ділять `BD-LEGACY-105` (`bd-flood`), створюючи ілюзію L2-звʼязності.',
            'Юнікаст-пакети ICMP між `pcTag` `EPG-LEGACY-APP` та `EPG-LEGACY-DB` блокуються в `VRF-PROD` (`enforced`) без контракту.'
          ],
          resolution: [
            'Привʼяжіть контракт `vzBrCP` (із потрібними портами та ICMP за потреби) між `EPG-LEGACY-APP` і `EPG-LEGACY-DB`.',
            'Перевірте `show zoning-rule scope <vnid>` на `Node 111`.'
          ]
        },
        {
          symptom: 'Увімкнення arpFlood=yes на спільному N:1 BD для одного старого VIP спричиняє зайвий широкомовний шум на сучасних Linux-серверах у сусідньому EPG',
          causes: [
            'Параметри просування BD (`arpFlood`, `unkMacUcastAct`, `fvEpRetPol`) діють на **весь** Bridge Domain, а не на окремий EPG.'
          ],
          resolution: [
            'Перенесіть кластер із тихим VIP в окремий виділений BD (`1:1`) у планове вікно обслуговування, щоб сучасні рівні повернулися на `arpFlood=no` і `proxy`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли доцільно проєктувати 1 BD на EPG, а коли — кілька EPG в одному BD?',
          a: 'B1-B2: Обирайте 1 BD на EPG завжди, коли можна виділити окремі IP-підмережі для чистої ізоляції, і кілька EPG в 1 BD лише при міграції старих систем без зміни IP. Деталі Senior: У `TEN-PRODUCTION` схема `1:1` (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`) дозволяє незалежно керувати `public`/`private`, `arpFlood` та `unkMacUcastAct` із мінімальним радіусом відмови. `N:1` доречна для brownfield-сегментації `/24`, де застосунок і БД ділять один шлюз. Уточнення: Чи витрачає `1:1` зайві ресурси VRF? Ні — `VRF-PROD` без проблем обслуговує сотні BD.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо два EPG ділять один Bridge Domain і підмережу, чому ARP може проходити, а ICMP ping і TCP — блокуватися?',
          a: 'B1-B2: Тому що ARP-широкомовлення розходиться по всьому спільному Bridge Domain за замовчуванням (`bd-flood`), тоді як юнікаст між різними EPG блокується правилами контрактів VRF. Деталі Senior: За `multiDstPktAct=bd-flood` хост `10.105.1.10` отримує відповідь ARP від `10.105.1.20` у кеш ARP. Однак наступний юнікаст-пакет ICMP/TCP потрапляє під `sclass(EPG-A) -> sclass(EPG-B)` у TCAM на `Node 111` і відкидається при `VRF-PROD` (`enforced`) до додавання контракту. Уточнення: Як зупинити навіть ARP-флудинг між двома EPG в одному BD? Перемкнути `multiDstPktAct` на `encap-flood` (за умови різних encap VLAN).',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбудеться, якщо позначити підмережу BD як `public`, коли цей BD ділять три EPG, а вихід у WAN потрібен лише одному з них?',
          a: 'B1-B2: Позначка `public` на BD анонсує весь префікс через L3Out, але контракти все одно обмежують, який саме EPG зможе спілкуватися з `EXTEPG-CORP-WAN`. Деталі Senior: Навіть коли `10.105.1.0/24` передано на `WAN-RTR-01`, трафік пройде лише до EPG із контрактом до `EXTEPG-CORP-WAN`, поки сусідні EPG заблоковані в TCAM. Якщо ж потрібна сувора маршрутна ізоляція (анонсувати лише `/32` або `/28`), перенесіть `fvSubnet` на конкретний `fvAEPg` або розділіть BD `1:1`. Уточнення: Який ризик лишається при спільному префіксі? Зовнішній фаєрвол/WAN бачить єдиний агрегат `/24` і не розрізняє рівні за IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Команда пропонує помістити 50 неповʼязаних застосунків в один гігантський `/16` Bridge Domain із 50 EPG «для спрощення IP-адресації». Чому ви відхилите цей проєкт?',
          a: 'B1-B2: Поміщення 50 застосунків в один Bridge Domain створює гігантський домен широкомовних збоїв L2 і унеможливлює індивідуальне налаштування BD та точну маршрутизацію L3Out. Деталі Senior: Виникають чотири ризики: (1) будь-яка L2-петля, шторм GARP чи чужий DHCP вдарять по всіх 50 застосунках через одну групу GIPo; (2) усі 50 систем примусово ділять спільні `arpFlood`, `proxy` і `fvEpRetPol`; (3) втрачається точність `public` L3Out та `shared` витоку маршрутів; (4) ускладнюється майбутня Multi-Site міграція. Уточнення: Яка сучасна альтернатива спрощує зони безпеки при чистих `/24` BD? Окремі `1:1` BD разом із VRF-орієнтованими `fvESg` в APIC `6.0`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка топологій 1:1 та N:1 BD-to-EPG у VRF-PROD',
        objectives: [
          'Переконатися, що `N:1` зберігає IP-адресацію, але вимагає контрактів TCAM для L2-юнікасту.',
          'Оцінити переваги `1:1` для незалежного налаштування `arpFlood` і `public`/`private`.'
        ],
        steps: [
          'Простежте посилання `fvRsBd` для `BD-WEB-101` (`1:1`) і спільного BD через `moquery`.',
          'Перегляньте `show zoning-rule` на `Node 111`, щоб підтвердити контроль між EPG усередині одного BD.'
        ]
      }
    },
    {
      title: 'Projekt praktyczny: wiele EPG w jednym BD vs osobny BD na każdy EPG i topologie Multi-BD VRF',
      designBrief:
        'Porównaj architektury 1:1 EPG-na-BD oraz N:1 Multi-EPG-na-BD w EuroForge VRF-PROD, oceniając zasięg zalewania L2 BUM, oszczędność podsieci, zachowanie kontraktów TCAM wewnątrz BD oraz skalowanie Multi-BD VRF.',
      overview:
        'Każdy architekt ACI staje przed fundamentalnym wyborem wewnątrz VRF: **czy każdy EPG powinien mieć własny dedykowany Bridge Domain (`1 EPG : 1 BD`)**, czy też **wiele EPG powinno współdzielić jeden Bridge Domain (`N EPG : 1 BD`)**? W EuroForge `TEN-PRODUCTION` projekt `AP-ERP-3TIER` stosuje `1:1` (`BD-WEB-101`->`EPG-WEB`, `BD-APP-102`->`EPG-APP`, `BD-DB-103`->`EPG-DB`) dla pełnej izolacji L2/L3, podczas gdy migracja płaskich podsieci `/24` bez re-IPowania często wymusza `N:1`. Oba wzorce niosą wyraźne konsekwencje operacyjne.',
      keyConcepts: [
        {
          term: 'Wzorzec `1 EPG : 1 BD` (maksymalna izolacja i czyste ustawienia)',
          detail: 'Każda warstwa posiada własną domenę rozgłoszeniową L2, niezależne parametry `arpFlood` / `unkMacUcastAct` / `fvEpRetPol` oraz klarowny zakres `fvSubnet` `private`/`public` — bez wspólnej domeny awarii BUM.'
        },
        {
          term: 'Wzorzec `N EPG : 1 BD` (ochrona adresacji IP bez re-IPowania)',
          detail: 'Wiele EPG (`EPG-LEGACY-APP`, `EPG-LEGACY-DB`) wskazuje jeden BD (`BD-LEGACY-105`, `10.105.1.1/24`). Hosty zachowują obecne adresy IP i bramę, a `VRF-PROD` (`enforced`) nadal wymusza kontrakty między `EPG-LEGACY-APP` i `EPG-LEGACY-DB`.'
        },
        {
          term: 'Współdzielone rozgłaszanie L2 i kompromis `multiDstPktAct` w `N:1`',
          detail: 'W modelu `N:1` ARP i broadcast rozsyłają się na wszystkie EPG w BD, chyba że włączono `multiDstPktAct=encap-flood` — więc burza rozgłoszeniowa lub obcy serwer DHCP w `EPG-LEGACY-APP` nadal wpływa na `EPG-LEGACY-DB` w L2.'
        },
        {
          term: 'Skalowanie Multi-BD VRF i higiena kontraktów',
          detail: 'Pojedynczy `fvCtx` (`VRF-PROD`) bez problemu skaluje się do setek BD na przełącznikach CloudScale, więc `1:1` maksymalizuje czytelność, a `N:1` jedynie oszczędza IP. Nigdy nie łącz niepowiązanych stref bezpieczeństwa w jednym BD tylko po to, by zaoszczędzić prefiks `/24`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura 1:1 dedykowanego BD vs N:1 współdzielonego BD dla wielu EPG',
          detail:
            'Porównanie wewnątrz `TEN-PRODUCTION` (`VRF-PROD`):\n```\nOPTION A (1:1 Isolation - ERP Standard)          OPTION B (N:1 Shared Subnet - Legacy Migration)\n[BD-APP-102] (10.102.1.1/24)                     [BD-LEGACY-105] (10.105.1.1/24)\n   +-- EPG-APP (ARP suppress, proxy)                |-- EPG-LEGACY-APP (vlan-105)\n[BD-DB-103]  (10.103.1.1/24)                        +-- EPG-LEGACY-DB  (vlan-106)\n   +-- EPG-DB  (Isolated L2 + Private)              * Shared ARP/BUM domain; contract enforces unicast!\n```'
        },
        {
          title: 'Rzeczywistość egzekwowania kontraktów unicast L2 wewnątrz jednego BD',
          detail: 'Częste zaskoczenie w projektach `N:1`: mimo że `10.105.1.10` (`EPG-LEGACY-APP`) i `10.105.1.20` (`EPG-LEGACY-DB`) leżą w tej samej podsieci `/24` i rozwiązują swoje adresy MAC przez ARP, **TCAM przełącznika leaf nadal odrzuca ruch unicast L2 między nimi** przy `VRF-PROD` (`enforced`), dopóki kontrakt nie połączy obu EPG!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: oceń elastyczność adresacji IP, zapotrzebowanie na protokoły L2 bez IP (np. heartbeat klastra) oraz ryzyko burz ARP przed wyborem `N:1`. Ryzyko operacyjne: późniejsze przeniesienie EPG z `BD-LEGACY-105` do osobnego `BD-DB-106` wymaga zmiany IP lub migracji całej podsieci; w `N:1` ustawienie `public` na wspólnym BD wystawia *wszystkie* EPG w tym BD do `L3OUT-WAN-BGP`, chyba że użyje się `fvSubnet` `/32` per EPG.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: utwórz migawkę `BD-LEGACY-105` oraz jego EPG przed podziałem monolitycznego VLAN na `N:1` EPG. Jeśli nieoczekiwana blokada wewnątrz BD zatrzyma `EPG-LEGACY-DB`, tymczasowo umieść oba EPG w `Preferred Group` lub podepnij tymczasowy kontrakt `CON-LEGACY-TEMP`.'
        }
      ],
      cliTitles: [
        'Audyt mapowania Multi-EPG-to-BD i zakresów podsieci BD w VRF-PROD na APIC (Simulated evidence)',
        'Weryfikacja reguł Zoning między EPG w tym samym BD i Sclass na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvRsBd` pokazuje `1:1` BD (`BD-WEB-101`..`BD-DB-103`) obok przypadków `N:1` (`BD-LEGACY-105` wskazywanego przez `EPG-LEGACY-APP` i `EPG-LEGACY-DB`); na `Node 111` `show zoning-rule` potwierdza rozdzielne egzekwowanie `pcTag` w obrębie wspólnego BD.',
      comparisonTable: {
        title: 'Architektura 1:1 EPG-na-BD vs N:1 Multi-EPG-na-BD',
        headers: ['Czynnik projektowy', '`1 EPG : 1 BD` (Standard EuroForge)', '`N EPG : 1 BD` (Wspólna podsieć)'],
        rows: [
          ['Elastyczność podsieci IP', 'Dedykowane `/24` per warstwa (`10.101`, `10.102`, `10.103`)', 'Zachowuje istniejące płaskie `/24` bez re-IPowania'],
          ['Domena L2 broadcast / burz', 'Izolowana dla każdego EPG', 'Wspólna dla wszystkich EPG w BD (poza `encap-flood`)'],
          ['Precyzja `public` dla L3Out', 'Czysty `scope=public` na poziomie BD (`BD-WEB-101`)', 'Wymaga `fvSubnet` pod EPG, by nie wystawiać sąsiednich EPG'],
          ['Strojenie BD (`arpFlood`/`proxy`)', 'Niezależne dla każdej warstwy', 'Wymuszone identycznie dla wszystkich EPG w tym BD']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa serwery w tej samej podsieci (10.105.1.10 w EPG-LEGACY-APP i 10.105.1.20 w EPG-LEGACY-DB wewnątrz BD-LEGACY-105) rozwiązują swoje MAC przez ARP, lecz ping nie działa',
          causes: [
            'Rozgłaszanie ARP przechodzi, ponieważ oba EPG dzielą `BD-LEGACY-105` (`bd-flood`), tworząc złudzenie pełnej łączności L2.',
            'Ruch unicast ICMP między `pcTag` `EPG-LEGACY-APP` i `EPG-LEGACY-DB` jest blokowany przez `VRF-PROD` (`enforced`) bez kontraktu.'
          ],
          resolution: [
            'Podepnij jawny kontrakt `vzBrCP` (obejmujący wymagane porty oraz ICMP w razie potrzeby) między `EPG-LEGACY-APP` i `EPG-LEGACY-DB`.',
            'Sprawdź `show zoning-rule scope <vnid>` na `Node 111`.'
          ]
        },
        {
          symptom: 'Włączenie arpFlood=yes na wspólnym N:1 BD dla jednego starszego VIP powoduje duży szum rozgłoszeniowy na nowoczesnych serwerach Linux w sąsiednim EPG',
          causes: [
            'Ustawienia przekazywania BD (`arpFlood`, `unkMacUcastAct`, `fvEpRetPol`) obowiązują dla **całego** Bridge Domain, a nie per EPG.'
          ],
          resolution: [
            'Wydziel obciążenie z cichym VIP do osobnego dedykowanego BD (`1:1`) podczas kolejnego okna serwisowego, aby nowoczesne warstwy mogły wrócić do `arpFlood=no` i `proxy`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy należy zaprojektować 1 BD na EPG, a kiedy wiele EPG wewnątrz jednego BD?',
          a: 'B1-B2: Stosuj 1 BD na EPG zawsze, gdy możesz wydzielić osobne podsieci IP dla czystej izolacji, a wiele EPG w 1 BD wyłącznie przy migracji starszych systemów bez możliwości zmiany IP. Szczegóły Senior: W `TEN-PRODUCTION` model `1:1` (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`) pozwala każdej warstwie niezależnie dobierać `public`/`private`, `arpFlood` i `unkMacUcastAct` przy minimalnym zasięgu awarii L2. `N:1` jest zarezerwowane dla segmentacji brownfield `/24`, gdzie aplikacja i baza dzielą jedną bramę. Pytanie uzupełniające: Czy `1:1` zużywa nadmiarowe zasoby VRF? Nie — `VRF-PROD` bez trudu obsługuje setki BD.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Skoro dwa EPG współdzielą jeden Bridge Domain i podsieć, dlaczego ARP działa, a ping ICMP i TCP zawodzą?',
          a: 'B1-B2: Ponieważ rozgłoszenia ARP zalewają cały wspólny Bridge Domain domyślnie (`bd-flood`), podczas gdy ruch unicast między różnymi EPG jest blokowany przez reguły kontraktów VRF. Szczegóły Senior: Przy `multiDstPktAct=bd-flood` host `10.105.1.10` otrzymuje odpowiedź ARP z `10.105.1.20` do swojej tablicy ARP. Kolejna ramka unicast ICMP/TCP trafia jednak w TCAM na `Node 111` jako `sclass(EPG-A) -> sclass(EPG-B)` i zostaje odrzucona w `VRF-PROD` (`enforced`) do momentu podpięcia kontraktu. Pytanie uzupełniające: Jak zablokować nawet zalewanie ARP między dwoma EPG w jednym BD? Zmienić `multiDstPktAct` na `encap-flood` (przy różnych VLAN enkapsulacji).',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli oznaczysz podsieć Bridge Domain jako `public`, gdy BD dzielą trzy EPG, a tylko jeden ma być osiągalny z sieci WAN?',
          a: 'B1-B2: Oznaczenie podsieci BD jako `public` rozgłasza cały prefiks przez L3Out, choć kontrakty nadal regulują, który EPG może rozmawiać z `EXTEPG-CORP-WAN`. Szczegóły Senior: Nawet po ogłoszeniu `10.105.1.0/24` do `WAN-RTR-01`, ruch dostanie wyłącznie EPG posiadający kontrakt z `EXTEPG-CORP-WAN`, podczas gdy sąsiednie EPG w tym BD pozostaną zablokowane w TCAM. Jeśli wymagana jest ścisła izolacja tras (np. wyciek `/32` lub `/28` jednego EPG), przenieś `fvSubnet` pod konkretny `fvAEPg` lub rozdziel na `1:1` BD. Pytanie uzupełniające: Jakie ryzyko pozostaje przy wspólnym `/24`? Zewnętrzna zapora widzi jeden zagregowany prefiks i nie rozróżnia warstw po IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół chce umieścić 50 niepowiązanych aplikacji w jednym wielkim `/16` Bridge Domain z 50 EPG dla „uproszczenia zarządzania IP”. Dlaczego odrzucisz ten projekt?',
          a: 'B1-B2: Umieszczenie 50 aplikacji w jednym Bridge Domain tworzy ogromną domenę awarii rozgłoszeniowych L2 i uniemożliwia indywidualne strojenie BD oraz czysty routing L3Out. Szczegóły Senior: Pojawiają się cztery problemy: (1) każda pętla L2, burza GARP czy obcy DHCP uderza we wszystkie 50 aplikacji przez jedną grupę GIPo; (2) wszystkie 50 aplikacji musi dzielić identyczne `arpFlood`, `proxy` i `fvEpRetPol`; (3) rozgłaszanie `public` na L3Out i wyciek `shared` tracą precyzję podsieci; (4) późniejsza migracja do Multi-Site staje się trudna. Pytanie uzupełniające: Jaka nowoczesna alternatywa upraszcza strefy bezpieczeństwa przy czystych `/24` BD? Osobne `1:1` BD w połączeniu z `fvESg` w APIC `6.0`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ocena topologii 1:1 oraz N:1 BD-to-EPG w VRF-PROD',
        objectives: [
          'Potwierdzić, że `N:1` zachowuje adresację IP przy jednoczesnym egzekwowaniu kontraktów L2 unicast w TCAM.',
          'Zweryfikować korzyści `1:1` dla niezależnych ustawień `arpFlood` i `public`/`private`.'
        ],
        steps: [
          'Prześledź relacje `fvRsBd` dla `BD-WEB-101` (`1:1`) oraz współdzielonego BD przez `moquery`.',
          'Sprawdź `show zoning-rule` na `Node 111`, aby potwierdzić egzekwowanie między EPG w obrębie jednego BD.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. aci5d3-ten-worked-vlan-centric-vs-app-centric
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-worked-vlan-centric-vs-app-centric',
    {
      title: 'Опрацьований приклад міграції: традиційна VLAN-центрична міграція Catalyst (1 BD + 1 EPG на VLAN) проти Application-Centric сегментації',
      designBrief:
        'Виконайте безперебійну двоетапну міграцію EuroForge із Catalyst на ACI: Етап 1 VLAN-центричний (1 VLAN = 1 BD = 1 EPG із L2-розширенням і Preferred Group) та Етап 2 Application-Centric сегментація.',
      overview:
        'Спроба одномоментного переходу з VLAN Catalyst 9500 безпосередньо до жорсткої мікросегментації zero-trust в ACI за одне вікно обслуговування майже завжди призводить до збоїв через недокументовані порти застосунків. Перевірена практика EuroForge використовує **двоетапну міграцію**: **Етап 1 (Network-/VLAN-Centric)** відображає `1 старий VLAN = 1 BD = 1 EPG` (`BD-ERP-104` + `EPG-ERP-104`) із `unicastRoute=no` (поки HSRP лишається на Catalyst) і `Preferred Group`/`unenforced` VRF, а далі переносить шлюзи в ACI; **Етап 2 (Application-Centric)** розбиває навантаження на `EPG-WEB`, `EPG-APP`, `EPG-DB` (або `fvESg`) і переводить `VRF-PROD` в `enforced`.',
      keyConcepts: [
        {
          term: 'Етап 1: Network-Centric (`1 VLAN = 1 BD = 1 EPG`)',
          detail: 'Дзеркально відтворює VLAN `104` Catalyst (`BD-ERP-104` + `EPG-ERP-104`, `encap vlan-104`), залишаючи `arpFlood=yes` та `unkMacUcastAct=flood` через vPC L2-транк (`IPG-VPC-SRV-LACP` з увімкненим `MCP`) до Catalyst 9500.'
        },
        {
          term: 'Поетапне перенесення шлюзу (`unicastRoute=no` -> `yes` + Shutdown SVI на Catalyst)',
          detail: 'Під час перенесення серверів на Етапі 1 `BD-ERP-104` працює з `unicastRoute=no`, щоб HSRP `10.104.1.1` на Catalyst залишався активним. Після перенесення серверів на `ALPHA-LEAF-101..104` вимкніть `interface Vlan104` на Catalyst, додайте `10.104.1.1/24` до `BD-ERP-104` і ввімкніть `unicastRoute=yes` + `L3OUT-WAN-BGP`.'
        },
        {
          term: 'Етап 2: Application-Centric рефакторинг (`EPG-WEB` / `APP` / `DB` або `fvESg`)',
          detail: 'Після стабілізації маршрутизації в ACI зберіть телеметрію потоків, розділіть навантаження на функціональні EPG (`AP-ERP-3TIER`) або ESG, переведіть `VRF-PROD` із `Preferred Group` у суворий `enforced` і оптимізуйте BD (`arpFlood=no`, `unkMacUcastAct=proxy`).'
        },
        {
          term: 'Чому пропуск Етапу 1 ламає продакшн',
          detail: 'Застарілі SVI Catalyst рідко мають повний перелік потоків east-west (`TCP/8443`, `5432`, RPC, агенти моніторингу). Відокремлення фізичного перенесення L2/L3 (Етап 1) від посилення політик безпеки (Етап 2) ізолює домени ризиків.'
        }
      ],
      architectureDetails: [
        {
          title: 'Хронологія двоетапної міграції Catalyst 9500 у EuroForge ACI',
          detail:
            'Процедура переключення у `DC-ALPHA` (`VLAN 104` -> `AP-ERP-3TIER`):\n```\nPHASE 1 (VLAN-Centric):                        PHASE 2 (App-Centric):\n[Catalyst 9500 HSRP: 10.104.1.1]               [Catalyst Decommissioned]\n   | vPC L2 Trunk (MCP On, vlan-104)              |\n[BD-ERP-104 (unicastRoute=no -> yes)]          [VRF-PROD: Enforced + Exclude PrefGrp]\n   +-- EPG-ERP-104 (flood, PrefGrp Include)       |-- EPG-WEB (CON-WEB-TO-APP: 8443)\n   * Zero ACL risk while moving cables!           |-- EPG-APP (CON-APP-TO-DB: 5432)\n                                                  +-- EPG-DB  (arpFlood=no, proxy)\n```'
        },
        {
          title: 'Захист від петель L2-розширення і STP TCN на Етапі 1',
          detail: 'Поки `BD-ERP-104` зʼєднаний через vPC із Catalyst 9500, leaf ACI не запускають STP — вони флудять BPDU Catalyst крізь BD через GIPo та очищають MAC при TCN Catalyst (`STP TCN`). Завжди вмикайте **`MCP` (`Miscabling Protocol`)** і тримайте **лише один логічний vPC** на VLAN між ACI та Catalyst.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте відсутність конфліктів VLAN у `VP-PHYS-STATIC`, пріоритет кореня STP на Catalyst (`priority 4096`) і стан `unicastRoute=no`, поки HSRP Catalyst активний. Операційний ризик: увімкнення `unicastRoute=yes` з `10.104.1.1/24` на `BD-ERP-104` *до* вимкнення Catalyst `interface Vlan104` створює **дублікат IP шлюзу** між Catalyst та ACI Anycast із важкою асиметрією і флапінгом ARP!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: під час переключення шлюзу залишайте конфігурацію Catalyst `interface Vlan104` незмінною (лише в `shutdown`). Якщо маршрутизація через ACI L3Out дасть збій після увімкнення `BD-ERP-104` `unicastRoute=yes`, вимкніть `unicastRoute` на `BD-ERP-104` і виконайте `no shutdown` на Catalyst `interface Vlan104` для повернення за 30 секунд.'
        }
      ],
      cliTitles: [
        'Перевірка стану міграційного L2-only BD та захисту MCP на APIC/Leaf на Етапі 1 (Simulated evidence)',
        'Перевірка переключення шлюзу та контрактів Enforced на Node 111 на Етапі 2 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): перевірка Етапу 1 підтверджує `BD-ERP-104` із `unicastRoute: no`, `arpFlood: yes`, `unkMacUcastAct: flood` і вивченням MAC через vPC-транк Catalyst; перевірка Етапу 2 підтверджує активний `10.104.1.1/24` Anycast Gateway на `Node 111` та `show zoning-rule` для `8443` і `5432`.',
      comparisonTable: {
        title: 'Етап 1 VLAN-Centric міграції проти Етапу 2 Application-Centric',
        headers: ['Атрибут', 'Етап 1: VLAN-Centric переключення', 'Етап 2: App-Centric цільовий стан'],
        rows: [
          ['Співвідношення BD : EPG', '`1 VLAN = 1 BD = 1 EPG` (`BD-ERP-104`)', 'Багаторівневе (`EPG-WEB`/`APP`/`DB` або `fvESg`)'],
          ['`unicastRoute` і шлюз', '`no` під час L2-переносу -> `yes` при зрізі SVI', '`yes` (розподілений Anycast Gateway на всіх leaf)'],
          ['`arpFlood` і `unkMacUcastAct`', '`yes` / `flood` (повторює поведінку Catalyst)', '`no` / `proxy` (крім тихих VIP, де потрібен flood)'],
          ['Політика VRF / контрактів', '`Preferred Group` (`Include`) або `unenforced`', '`VRF-PROD: enforced`, явний білий список `vzBrCP`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Одразу після додавання 10.104.1.1/24 до BD-ERP-104 під час міграції половина серверів на Catalyst втрачає звʼязок із WAN',
          causes: [
            'Catalyst `interface Vlan104` (`10.104.1.1/24`) не було вимкнено перед активацією `unicastRoute=yes` на `BD-ERP-104`, що створило split-brain дубльованого шлюзу.',
            'Або `BD-ERP-104` `10.104.1.1/24` ще не був позначений `public` + привʼязаний до `L3OUT-WAN-BGP`, тому leaf перехоплювали трафік `0.0.0.0/0` без зворотного маршруту.'
          ],
          resolution: [
            'Заздалегідь підготуйте `BD-ERP-104` `fvRsBDToOut -> L3OUT-WAN-BGP` і контракти `EXTEPG` *до* переключення шлюзу.',
            'Вимкніть HSRP SVI на Catalyst безпосередньо перед увімкненням `unicastRoute=yes` на `BD-ERP-104`.'
          ]
        },
        {
          symptom: 'Сервери, що досі підключені до Catalyst 9500, зазнають 2-секундних втрат пакетів при кожному флапі порту на Catalyst на Етапі 1',
          causes: [
            'Catalyst надсилає STP TCN через vPC-транк у `BD-ERP-104`; leaf ACI очищають MAC коректно лише тоді, коли BPDU проходять крізь BD (`bd-flood`).',
            'Якщо `multiDstPktAct` було виставлено в `drop` або `encap-flood`, BPDU Catalyst не проходять через ACI.'
          ],
          resolution: [
            'Переконайтеся, що `multiDstPktAct` має значення `bd-flood` на `BD-ERP-104`, а `IPG-VPC-SRV-LACP` не має BPDU Filter/Guard на міжкомутаторному транку Catalyst.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому досвідчені архітектори ACI рекомендують спершу VLAN-центричну міграцію (1 BD + 1 EPG на VLAN), а не миттєву мікросегментацію в ніч переключення?',
          a: 'B1-B2: Прямий перехід до жорстких EPG і контрактів під час фізичного перенесення серверів змішує ризик маршрутизації з недокументованими блокуваннями портів, ускладнюючи діагностику. Деталі Senior: У `DC-ALPHA` Етап 1 (`1 VLAN = 1 BD = 1 EPG`, `Preferred Group`, `arpFlood=yes`) ізолює перекомутацію і перенесення SVI (`Catalyst 9500` -> `BD-ERP-104`) від політик безпеки. Після стабілізації `L3OUT-WAN-BGP` Етап 2 спокійно впроваджує `EPG-WEB`/`APP`/`DB` або `fvESg`. Уточнення: Як довго Етап 1 може залишатися в `unenforced`/`Preferred Group`? Лише як обмежене вікно міграції з плановою датою переходу до Етапу 2.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яким має бути `unicastRoute` на Bridge Domain під час L2-розширення з Catalyst 9500 на Етапі 1 і що зламається, якщо ввімкнути його завчасно?',
          a: 'B1-B2: Тримайте `unicastRoute=no`, поки Catalyst HSRP утримує шлюз; передчасне увімкнення з тією самою IP-адресою шлюзу створить конфлікт ARP і чорні діри маршрутизації. Деталі Senior: Якщо `unicastRoute=yes` та `10.104.1.1/24` активні на `BD-ERP-104` одночасно з живим Catalyst `interface Vlan104`, сервери отримуватимуть суперечливі MAC для `10.104.1.1` (HSRP проти ACI Anycast `00:22:BD:F8:19:FF`), руйнуючи симетрію потоків. Вимкніть Catalyst SVI і лише потім активуйте `unicastRoute=yes`. Уточнення: Що дає прапорець `ctrl: no-default-gateway` на `fvSubnet`? ACI вивчає IP без відповідей ARP за `10.104.1.1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ACI обробляє STP BPDU від старого комутатора Catalyst, підключеного до Bridge Domain під час міграції?',
          a: 'B1-B2: Leaf-комутатори ACI не беруть участі у виборах Spanning Tree; натомість вони флудять вхідні BPDU Catalyst крізь Bridge Domain, щоб зовнішні комутатори виявляли петлі. Деталі Senior: Коли `Catalyst 9500` надсилає BPDU у `BD-ERP-104` (`multiDstPktAct=bd-flood`), `ALPHA-LEAF-101` інкапсулює їх у GIPo (`225.x.x.x`) на інші leaf із `BD-ERP-104`, дозволяючи зовнішнім комутаторам бачити BPDU одне одного, тоді як `MCP` в ACI захищає від внутрішніх петель. Уточнення: Чому НЕ МОЖНА вмикати `BPDU Guard` на IPG до транка Catalyst? Порт миттєво піде в `err-disable` після першого BPDU.',
          difficulty: 'Senior'
        },
        {
          q: 'Після завершення Етапу 2 на `BD-ERP-104` які три параметри Bridge Domain слід посилити порівняно з налаштуваннями Етапу 1?',
          a: 'B1-B2: Вимкніть `ARP Flooding` (`arpFlood=no`), перемкніть `L2 Unknown Unicast` із `Flood` на `Hardware Proxy` (`proxy`) та ввімкніть `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`). Деталі Senior: Етап 1 імітує поведінку звичайного комутатора (`arpFlood=yes`, `unkMacUcastAct=flood`), щоб не губити тихі хости під час міграції. У цільовому Етапі 2 перехід на `arpFlood=no`, `unkMacUcastAct=proxy`, `epMoveDetectMode=garp` і `limitIpLearnToSubnet=yes` оптимізує COOP, знижує BUM-шум і блокує підміну позапідмережних IP. Уточнення: Коли `arpFlood=yes` + `flood` залишають навіть на Етапі 2? Для тихих приладів або кластерів Microsoft NLB.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання поетапного переключення з Етапу 1 VLAN-Centric на Етап 2 App-Centric',
        objectives: [
          'Перевірити L2-режим `unicastRoute=no` проти переходу на Anycast Gateway `unicastRoute=yes`.',
          'Перевести `EPG-ERP-104` із `Preferred Group` на суворі контракти `enforced`.'
        ],
        steps: [
          'Порівняйте прапорці `BD-ERP-104` (`unicastRoute`, `arpFlood`, `unkMacUcastAct`) через `moquery` на Етапі 1 та Етапі 2.',
          'Перевірте `show ip interface brief` і `show endpoint` на `Node 111` після перенесення SVI.'
        ]
      }
    },
    {
      title: 'Przykład migracji: tradycyjna migracja VLAN-centryczna Catalyst (1 BD + 1 EPG per VLAN) vs segmentacja Application-Centric',
      designBrief:
        'Przeprowadź bezprzerwową dwuetapową migrację EuroForge z Catalyst do ACI: Etap 1 VLAN-centryczny (1 VLAN = 1 BD = 1 EPG z rozszerzeniem L2 i Preferred Group) oraz Etap 2 segmentacji Application-Centric.',
      overview:
        'Próba gwałtownego przeskoku z sieci VLAN Catalyst 9500 bezpośrednio do restrykcyjnej mikrosegmentacji zero-trust ACI w jednym oknie serwisowym niemal zawsze kończy się awarią z powodu nieudokumentowanych portów aplikacji. Sprawdzona praktyka EuroForge stosuje **migrację dwuetapową**: **Etap 1 (Network-/VLAN-Centric)** mapuje `1 stary VLAN = 1 BD = 1 EPG` (`BD-ERP-104` + `EPG-ERP-104`) przy `unicastRoute=no` (gdy Catalyst utrzymuje HSRP) i `Preferred Group`/`unenforced` VRF, a następnie przenosi bramy do ACI; **Etap 2 (Application-Centric)** dzieli obciążenia na `EPG-WEB`, `EPG-APP`, `EPG-DB` (lub `fvESg`) i blokuje `VRF-PROD` do `enforced`.',
      keyConcepts: [
        {
          term: 'Etap 1: Network-Centric (`1 VLAN = 1 BD = 1 EPG`)',
          detail: 'Odzwierciedla VLAN `104` Catalyst (`BD-ERP-104` + `EPG-ERP-104`, `encap vlan-104`), zachowując początkowo `arpFlood=yes` i `unkMacUcastAct=flood` przez trunk L2 vPC (`IPG-VPC-SRV-LACP` z włączonym `MCP`) do Catalyst 9500.'
        },
        {
          term: 'Etapowe przejęcie bramy (`unicastRoute=no` -> `yes` + wyłączenie SVI Catalyst)',
          detail: 'Podczas przenoszenia serwerów w Etapie 1 `BD-ERP-104` ma `unicastRoute=no`, aby HSRP `10.104.1.1` na Catalyst pozostało aktywne. Po migracji serwerów na `ALPHA-LEAF-101..104` wyłącz `interface Vlan104` na Catalyst, dodaj `10.104.1.1/24` na `BD-ERP-104` i włącz `unicastRoute=yes` + `L3OUT-WAN-BGP`.'
        },
        {
          term: 'Etap 2: Refaktoryzacja Application-Centric (`EPG-WEB` / `APP` / `DB` lub `fvESg`)',
          detail: 'Po ustabilizowaniu trasowania w ACI zbierz telemetrię przepływów, wydziel obciążenia na funkcjonalne EPG (`AP-ERP-3TIER`) lub ESG, przełącz `VRF-PROD` z `Preferred Group` na ścisłe `enforced` oraz zoptymalizuj flagi BD (`arpFlood=no`, `unkMacUcastAct=proxy`).'
        },
        {
          term: 'Dlaczego pominięcie Etapu 1 zawodzi w produkcji',
          detail: 'Stare interfejsy SVI Catalyst rzadko posiadają pełną inwentaryzację ruchu east-west (`TCP/8443`, `5432`, RPC, agenci monitoringu). Oddzielenie migracji L2/L3 (Etap 1) od zacieśniania polityk bezpieczeństwa (Etap 2) czysto izoluje domeny ryzyka.'
        }
      ],
      architectureDetails: [
        {
          title: 'Harmonogram dwuetapowej migracji Catalyst 9500 do EuroForge ACI',
          detail:
            'Procedura przełączenia w `DC-ALPHA` (`VLAN 104` -> `AP-ERP-3TIER`):\n```\nPHASE 1 (VLAN-Centric):                        PHASE 2 (App-Centric):\n[Catalyst 9500 HSRP: 10.104.1.1]               [Catalyst Decommissioned]\n   | vPC L2 Trunk (MCP On, vlan-104)              |\n[BD-ERP-104 (unicastRoute=no -> yes)]          [VRF-PROD: Enforced + Exclude PrefGrp]\n   +-- EPG-ERP-104 (flood, PrefGrp Include)       |-- EPG-WEB (CON-WEB-TO-APP: 8443)\n   * Zero ACL risk while moving cables!           |-- EPG-APP (CON-APP-TO-DB: 5432)\n                                                  +-- EPG-DB  (arpFlood=no, proxy)\n```'
        },
        {
          title: 'Zabezpieczenia przed pętlami L2 i STP TCN w Etapie 1',
          detail: 'Gdy `BD-ERP-104` łączy się przez vPC z Catalyst 9500, leafy ACI nie uruchamiają STP — zalewają ramki BPDU Catalyst przez BD za pomocą GIPo i odświeżają tablice MAC po STP TCN. Zawsze włączaj **`MCP` (`Miscabling Protocol`)** i utrzymuj **tylko jeden logiczny port-channel vPC** dla danego VLAN między ACI a Catalyst.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj brak kolizji VLAN w `VP-PHYS-STATIC`, priorytet korzenia STP na Catalyst (`priority 4096`) i `unicastRoute=no`, dopóki HSRP Catalyst jest aktywne. Ryzyko operacyjne: włączenie `unicastRoute=yes` z `10.104.1.1/24` na `BD-ERP-104` *przed* wyłączeniem `interface Vlan104` na Catalyst tworzy **zduplikowany adres IP bramy** między Catalyst a ACI Anycast, powodując asymetrię tras i niestabilność ARP!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: podczas przełączania bramy zachowaj konfigurację `interface Vlan104` na Catalyst (jedynie w stanie `shutdown`). Jeśli po włączeniu `BD-ERP-104` `unicastRoute=yes` zawiedzie trasowanie L3Out, wyłącz `unicastRoute` na `BD-ERP-104` i wykonaj `no shutdown` na `interface Vlan104` Catalyst, przywracając pracę w poniżej 30 sekund.'
        }
      ],
      cliTitles: [
        'Weryfikacja stanu migracyjnego BD L2-only i ochrony MCP na APIC/Leaf w Etapie 1 (Simulated evidence)',
        'Weryfikacja przejęcia bramy i kontraktów Enforced na Node 111 w Etapie 2 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): test Etapu 1 potwierdza `BD-ERP-104` z `unicastRoute: no`, `arpFlood: yes`, `unkMacUcastAct: flood` i nauką MAC przez trunk vPC Catalyst; test Etapu 2 potwierdza aktywny `10.104.1.1/24` Anycast Gateway na `Node 111` oraz `show zoning-rule` wymuszający `8443` i `5432`.',
      comparisonTable: {
        title: 'Etap 1 migracji VLAN-Centric vs Etap 2 stanu docelowego App-Centric',
        headers: ['Atrybut', 'Etap 1: Przełączenie VLAN-Centric', 'Etap 2: Stan docelowy App-Centric'],
        rows: [
          ['Stosunek BD : EPG', '`1 VLAN = 1 BD = 1 EPG` (`BD-ERP-104`)', 'Warstwowy (`EPG-WEB`/`APP`/`DB` lub `fvESg`)'],
          ['`unicastRoute` i brama', '`no` przy przenoszeniu L2 -> `yes` przy cięciu SVI', '`yes` (rozproszona brama Anycast Gateway na wszystkich leafach)'],
          ['`arpFlood` i `unkMacUcastAct`', '`yes` / `flood` (naśladuje zalewanie Catalyst)', '`no` / `proxy` (poza cichymi VIP wymagającymi flood)'],
          ['Postawa VRF / kontraktów', '`Preferred Group` (`Include`) lub `unenforced`', '`VRF-PROD: enforced`, jawna biała lista `vzBrCP`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Natychmiast po dodaniu 10.104.1.1/24 do BD-ERP-104 podczas migracji połowa serwerów na Catalyst traci łączność z siecią WAN',
          causes: [
            'Interfejs Catalyst `Vlan104` (`10.104.1.1/24`) nie został wyłączony przed aktywacją `unicastRoute=yes` na `BD-ERP-104`, co stworzyło konflikt split-brain bramy.',
            'Albo `BD-ERP-104` `10.104.1.1/24` nie miał jeszcze flagi `public` + powiązania z `L3OUT-WAN-BGP`, więc leafy przejęły ruch `0.0.0.0/0` bez trasy powrotnej.'
          ],
          resolution: [
            'Przygotuj wcześniej `BD-ERP-104` `fvRsBDToOut -> L3OUT-WAN-BGP` i kontrakty `EXTEPG` *przed* przejęciem bramy.',
            'Wyłącz HSRP SVI na Catalyst bezpośrednio przed włączeniem `unicastRoute=yes` na `BD-ERP-104`.'
          ]
        },
        {
          symptom: 'Serwery nadal podpięte do Catalyst 9500 doświadczają 2-sekundowych przerw przy każdym wahnięciu portu na Catalyst w Etapie 1',
          causes: [
            'Catalyst wysyła ramki STP TCN przez trunk vPC do `BD-ERP-104`; leafy ACI odświeżają MAC poprawnie tylko wtedy, gdy BPDU przechodzą przez BD (`bd-flood`).',
            'Jeśli `multiDstPktAct` ustawiono na `drop` lub `encap-flood`, ramki BPDU Catalyst nie przechodzą przez ACI.'
          ],
          resolution: [
            'Upewnij się, że `multiDstPktAct` ma wartość `bd-flood` na `BD-ERP-104`, a `IPG-VPC-SRV-LACP` nie włącza BPDU Filter/Guard na trunku między przełącznikami.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego doświadczeni architekci ACI zalecają w Etapie 1 migrację VLAN-centryczną (1 BD + 1 EPG per VLAN), zamiast bezpośredniego przejścia na mikrosegmentację w noc migracji?',
          a: 'B1-B2: Przejście wprost na ścisłe EPG i kontrakty podczas fizycznego przepinania serwerów miesza ryzyko trasowania z awariami z powodu nieudokumentowanych portów, utrudniając diagnozę. Szczegóły Senior: W `DC-ALPHA` Etap 1 (`1 VLAN = 1 BD = 1 EPG`, `Preferred Group`, `arpFlood=yes`) izoluje okablowanie i przejęcie bram SVI (`Catalyst 9500` -> `BD-ERP-104`) od egzekwowania bezpieczeństwa. Po ustabilizowaniu `L3OUT-WAN-BGP` Etap 2 spokojnie wdraża `EPG-WEB`/`APP`/`DB` lub `fvESg`. Pytanie uzupełniające: Jak długo Etap 1 może zostać w `unenforced` lub `Preferred Group`? Wyłącznie jako ograniczone okno migracyjne z zaplanowaną datą zamknięcia w Etapie 2.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak powinna być ustawiona flaga `unicastRoute` na Bridge Domain podczas rozszerzenia L2 z Catalyst 9500 w Etapie 1 i co się zepsuje, jeśli włączysz ją za wcześnie?',
          a: 'B1-B2: Utrzymuj `unicastRoute=no`, dopóki Catalyst HSRP obsługuje bramę domyślną; wcześniejsze włączenie z tym samym adresem IP tworzy duplikat bramy i czarne dziury trasowania. Szczegóły Senior: Gdy `unicastRoute=yes` i `10.104.1.1/24` są aktywne na `BD-ERP-104` równolegle z włączonym `interface Vlan104` na Catalyst, serwery rozwiązują ARP dla `10.104.1.1` niespójnie między Catalyst a ACI Anycast (`00:22:BD:F8:19:FF`). Zawsze wyłącz najpierw SVI na Catalyst i dopiero przełącz `unicastRoute=yes`. Pytanie uzupełniające: Co daje flaga `ctrl: no-default-gateway` na `fvSubnet`? ACI uczy się adresów IP bez odpowiadania na ARP dla `10.104.1.1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ACI obsługuje ramki STP BPDU ze starego przełącznika Catalyst podłączonego do Bridge Domain podczas migracji?',
          a: 'B1-B2: Przełączniki leaf ACI nie uczestniczą w elekcjach Spanning Tree; zamiast tego zalewają przychodzące ramki BPDU Catalyst po całym Bridge Domain, aby zewnętrzne przełączniki nadal wykrywały pętle. Szczegóły Senior: Gdy `Catalyst 9500` wysyła BPDU do `BD-ERP-104` (`multiDstPktAct=bd-flood`), `ALPHA-LEAF-101` enkapsuluje je w multicast GIPo (`225.x.x.x`) do pozostałych leafów z `BD-ERP-104`, umożliwiając Catalystom wzajemne widzenie BPDU, podczas gdy `MCP` w ACI chroni przed wewnętrznymi pętlami. Pytanie uzupełniające: Dlaczego NIGDY nie wolno włączać `BPDU Guard` na IPG do trunka Catalyst? Port natychmiast przejdzie w stan `err-disable` przy pierwszym BPDU.',
          difficulty: 'Senior'
        },
        {
          q: 'Po zakończeniu Etapu 2 na `BD-ERP-104`, które trzy domyślne parametry Bridge Domain należy utwardzić względem ustawień Etapu 1?',
          a: 'B1-B2: Wyłącz `ARP Flooding` (`arpFlood=no`), zmień `L2 Unknown Unicast` z `Flood` na `Hardware Proxy` (`proxy`) oraz włącz `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`). Szczegóły Senior: Etap 1 naśladuje zalewanie tradycyjnego przełącznika (`arpFlood=yes`, `unkMacUcastAct=flood`), by nie gubić cichych hostów podczas przenosin. W docelowym Etapie 2 przejście na `arpFlood=no`, `unkMacUcastAct=proxy`, `epMoveDetectMode=garp` i `limitIpLearnToSubnet=yes` optymalizuje Spine COOP, ogranicza szum BUM i blokuje podszywanie IP spoza podsieci. Pytanie uzupełniające: Kiedy `arpFlood=yes` + `flood` powinny zostać nawet w Etapie 2? Dla cichych urządzeń lub klastrów Microsoft NLB.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przeprowadzenie etapowego przejścia z Etapu 1 VLAN-Centric do Etapu 2 App-Centric',
        objectives: [
          'Zweryfikować tryb mostu L2 `unicastRoute=no` vs przejęcie bramy Anycast Gateway `unicastRoute=yes`.',
          'Przenieść `EPG-ERP-104` z `Preferred Group` do restrykcyjnych kontraktów `enforced`.'
        ],
        steps: [
          'Porównaj flagi `BD-ERP-104` (`unicastRoute`, `arpFlood`, `unkMacUcastAct`) przez `moquery` w Etapie 1 oraz Etapie 2.',
          'Sprawdź `show ip interface brief` i `show endpoint` na `Node 111` po przełączeniu SVI.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. aci5d3-ten-worked-3tier-erp-web-app-db
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-worked-3tier-erp-web-app-db',
    {
      title: 'Опрацьований проєкт: трирівневий AP-ERP-3TIER у EuroForge (EPG-WEB, EPG-APP, EPG-DB) із розділенням BD-підмереж і політик',
      designBrief:
        'Побудуйте повну трирівневу архітектуру EuroForge TEN-PRODUCTION (EPG-WEB, EPG-APP, EPG-DB), поєднавши різні типи підключення (static access, VMM, vPC), ізоляцію підмереж BD та спрямовані stateful-контракти.',
      overview:
        'Поєднуючи всі примітиви Tenant, VRF, Bridge Domain та EPG, флагманський застосунок EuroForge **`AP-ERP-3TIER`** у **`TEN-PRODUCTION` (`VRF-PROD`)** демонструє промислову трирівневу мікросегментацію. **`EPG-WEB`** (`BD-WEB-101`, `10.101.1.1/24`, `public`) приймає зовнішній HTTPS від `EXTEPG-CORP-WAN` (`TCP/443`); **`EPG-APP`** (`BD-APP-102`, `10.102.1.1/24`, `private`, `VMM-DOM-VMWARE`) отримує `TCP/8443` від `EPG-WEB`; а **`EPG-DB`** (`BD-DB-103`, `10.103.1.1/24`, `private`, фізичний `Node 111/112` vPC `vlan-103`) приймає лише `TCP/5432` від `EPG-APP` — без жодного бічного обходу.',
      keyConcepts: [
        {
          term: 'Окрема експозиція BD та підмереж на кожному рівні (`public` проти `private`)',
          detail: 'Лише `BD-WEB-101` (`10.101.1.1/24`) має `scope=public` + `fvRsBDToOut -> L3OUT-WAN-BGP`. `BD-APP-102` (`10.102.1.1/24`) та `BD-DB-103` (`10.103.1.1/24`) залишаються суворо `private` (або `shared` лише для відповідей `CON-SHARED-DNS-AD`), ховаючи app/DB від WAN.'
        },
        {
          term: 'Незалежність від різнорідних підключень між рівнями',
          detail: '`EPG-WEB` підключено через одиночний порт `Node 113 Eth1/5` (`vlan-101`), `EPG-APP` — динамічно через `VMM-DOM-VMWARE` (`vlan 1100-1199`), а `EPG-DB` — через LACP vPC `Node 111/112` (`IPG-VPC-SRV-LACP`, `vlan-103`). Контракти застосовуються однаково незалежно від типу підключення.'
        },
        {
          term: 'Спрямованість Consumer/Provider і прапорці Stateful TCP-фільтра',
          detail: 'У `CON-WEB-TO-APP` (`EPG-WEB` consumer -> `EPG-APP` provider, `TCP/8443`) увімкнення **`applyBothDirections: yes`** зі **Stateful (`stateful: yes`)** дозволяє `EPG-WEB` -> `8443` і зворотні пакети `8443` -> ephemeral із прапорцем `ACK`, але блокує ініціацію нових сесій від `EPG-APP` до `EPG-WEB`.'
        },
        {
          term: 'Запобігання горизонтальному переміщенню (`EPG-WEB` -X-> `EPG-DB`)',
          detail: 'Оскільки `VRF-PROD` працює в `enforced` і між `EPG-WEB` та `EPG-DB` немає контракту, скомпрометований веб-сервер у `10.101.1.0/24` не може дістатися до PostgreSQL (`10.103.1.0/24:5432`) напряму — трафік відкидається в leaf TCAM на швидкості порту.'
        }
      ],
      architectureDetails: [
        {
          title: 'Повна схема просування та контрактів EuroForge AP-ERP-3TIER',
          detail:
            'EuroForge `TEN-PRODUCTION` (`VRF-PROD`: `pcEnfPref=enforced`):\n```\n[EXTEPG-CORP-WAN] --CON-WAN-TO-WEB (TCP/443)--> [EPG-WEB: BD-WEB-101, 10.101.1.1/24, PUBLIC]\n                                                         |\n                                           CON-WEB-TO-APP (TCP/8443, context)\n                                                         v\n[VCENTER-ALPHA-01 VMM] ------------------------> [EPG-APP: BD-APP-102, 10.102.1.1/24, PRIVATE]\n                                                         |\n                                           CON-APP-TO-DB (TCP/5432, context)\n                                                         v\n[Node 111/112 vPC Po1] -----------------------> [EPG-DB:  BD-DB-103,  10.103.1.1/24, PRIVATE]\n  (All 3 tiers consume CON-SHARED-DNS-AD [global] -> TEN-SHARED 10.90.0.53/88)\n```'
        },
        {
          title: 'Область дії контрактів (`context` проти `global`) та обсяг правил TCAM',
          detail: '`CON-WEB-TO-APP` і `CON-APP-TO-DB` використовують `scope: context` (у межах VRF), бо всі три рівні знаходяться в `VRF-PROD`, тримаючи TCAM чисто в межах VNID `2818049`. Лише `CON-SHARED-DNS-AD` (що виходить у `TEN-SHARED:VRF-SHARED`) використовує `scope: global`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте асоціації Domain (`PHYS-DOM-PROD` і `VMM-DOM-VMWARE`), `CON-WEB-TO-APP` (`TCP/8443`), `CON-APP-TO-DB` (`TCP/5432`) та `CON-SHARED-DNS-AD` перед запуском `AP-ERP-3TIER`. Операційний ризик: відсутність `stateful: yes` (або зворотного фільтра `established`) в односторонньому `vzSubj` дропає зворотні SYN-ACK; випадковий перевід `BD-DB-103` у `public` + `fvRsBDToOut` розкриє префікс БД на WAN-маршрутизаторах.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: збережіть JSON `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER` і контрактів `vzBrCP` перед посиленням фільтрів. Якщо stateful-фільтр заблокує запити `EPG-APP` <-> `EPG-DB`, поверніть `vzSubj` до попереднього двостороннього знімка або тимчасово зніміть `stateful` на час перевірки `elam` / `zoning-rule`.'
        }
      ],
      cliTitles: [
        'Перевірка EPG, привʼязок BD та контрактів AP-ERP-3TIER на APIC (Simulated evidence)',
        'Перевірка апаратних правил TCAM і кінцевих точок на ALPHA-LEAF-101 Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `EPG-WEB` (`fvRsCons: CON-WEB-TO-APP`, `fvRsProv: CON-WAN-TO-WEB`), `EPG-APP` (`fvRsProv: CON-WEB-TO-APP`, `fvRsCons: CON-APP-TO-DB`) і `EPG-DB` (`fvRsProv: CON-APP-TO-DB`); `Node 111` `show zoning-rule` показує `permit` для `8443`, `5432`, `443` і нуль правил `EPG-WEB` <-> `EPG-DB`.',
      comparisonTable: {
        title: 'Матриця архітектури EuroForge AP-ERP-3TIER',
        headers: ['EPG рівня', 'Bridge Domain і підмережа', 'Тип підключення', 'Споживані / Надавані контракти'],
        rows: [
          ['`EPG-WEB`', '`BD-WEB-101` (`10.101.1.1/24`, `public`)', 'Static `Node 113 Eth1/5` (`vlan-101`)', 'Надає `CON-WAN-TO-WEB` (`443`); Споживає `CON-WEB-TO-APP` (`8443`)'],
          ['`EPG-APP`', '`BD-APP-102` (`10.102.1.1/24`, `private`)', 'Dynamic `VMM-DOM-VMWARE` (`1100-1199`)', 'Надає `CON-WEB-TO-APP` (`8443`); Споживає `CON-APP-TO-DB` (`5432`)'],
          ['`EPG-DB`', '`BD-DB-103` (`10.103.1.1/24`, `private`)', 'Static vPC `Node 111/112` (`vlan-103`)', 'Лише надає `CON-APP-TO-DB` (`5432`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EPG-APP надсилає TCP SYN на порт 5432 до EPG-DB і EPG-DB відповідає SYN-ACK, але EPG-APP ніколи не отримує SYN-ACK',
          causes: [
            'Субʼєкт `CON-APP-TO-DB` (`vzSubj`) мав `revFltPorts: no` без зворотного фільтра `established` ACK, що дозволяє `5432 -> any` назад до `EPG-APP`.',
            'Або на записі фільтра було пропущено `stateful: yes` за вимкненого `applyBothDirections`.'
          ],
          resolution: [
            'Перегляньте `show zoning-rule scope 2818049` на `Node 111` і `Node 112` в обох напрямках (`EPG-APP -> EPG-DB` та `EPG-DB -> EPG-APP`).',
            'Увімкніть `Reverse Filter Ports` (`revFltPorts: yes`) із `stateful: yes` (`established`) на `CON-APP-TO-DB`, щоб `EPG-DB` міг відповідати без права ініціювати нові сесії до `EPG-APP`.'
          ]
        },
        {
          symptom: 'EPG-WEB не може звʼязатися з EPG-APP попри коректний CON-WEB-TO-APP; Node 113 бачить хости EPG-WEB, а Node 111 показує нуль хостів EPG-APP',
          causes: [
            '`EPG-APP` використовує `VMM-DOM-VMWARE` із `Deployment Immediacy: On-Demand`, і аплінки ESXi на `Node 111/112` не пройшли LLDP або не привʼязали порт-групу vCenter.',
            'Без жодної активної кінцевої точки `pcTag` `EPG-APP` та `BD-APP-102` не розгортаються на leaf.'
          ],
          resolution: [
            'Перевірте `moquery -c fvRsDomAtt -f \'fv.RsDomAtt.dn*"EPG-APP"\'` та `show lldp neighbors` на `Node 111/112` `Eth1/20-21` у бік ESXi.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в EuroForge AP-ERP-3TIER групи EPG-WEB, EPG-APP та EPG-DB розміщені кожна у своєму Bridge Domain (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`)?',
          a: 'B1-B2: Окремі Bridge Domain дають кожному рівню власну підмережу, L2-ізоляцію широкомовлення та незалежний контроль зовнішньої видимості (`public` для Web проти `private` для App і DB). Деталі Senior: `BD-WEB-101` (`10.101.1.1/24`) має `scope=public` і `fvRsBDToOut -> L3OUT-WAN-BGP` для вхідного HTTPS (`TCP/443`), а `BD-APP-102` і `BD-DB-103` лишаються суворо `private` у `VRF-PROD`. Також `EPG-APP` використовує динамічний VMM із `epMoveDetectMode=garp` для vMotion, тоді як `EPG-DB` працює на статичних vPC без VMM. Уточнення: Чи додають окремі BD зайві хопи маршрутизації? Ні — кожен задіяний leaf тримає Anycast Gateway усіх розгорнутих BD і маршрутизує на швидкості лінії.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як налаштувати `CON-APP-TO-DB` (`TCP/5432`), щоб `EPG-APP` міг звертатися до PostgreSQL в `EPG-DB`, але скомпрометований сервер БД не міг ініціювати зʼєднання назад до `EPG-APP`?',
          a: 'B1-B2: Застосуйте спрямований субʼєкт контракту з `Reverse Filter Ports` та фільтром `Stateful` TCP (`established`), щоб `EPG-DB` міг надсилати лише TCP-відповіді в межах сесій, відкритих з `EPG-APP`. Деталі Senior: У `CON-APP-TO-DB` `EPG-APP` є Consumer, а `EPG-DB` — Provider. За `Apply Both Directions: No`, `Reverse Filter Ports: Yes` і `Stateful: Yes` на фільтрі `TCP/5432` у TCAM створюються два правила: `EPG-APP -> EPG-DB dst-port 5432` (будь-які TCP-прапорці) та `EPG-DB -> EPG-APP src-port 5432` (лише `ACK`/`RST` `established` — блокуючи `SYN` із `EPG-DB`). Уточнення: Як поводяться UDP або ICMP? UDP є stateless, тому зворотне правило пропускає відповідну пару портів без прапорця `established`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `EPG-WEB` (статичний сервер на Node 113) без перешкод взаємодіє з `EPG-APP` (динамічний VMware VMM на Node 111/112) без жодних спеціальних шлюзів чи трансляторів?',
          a: 'B1-B2: Бо ACI нормалізує кожен вхідний пакет у VNID Bridge Domain та `sclass` (`pcTag`) EPG на межі leaf, тому контракти діють однаково для фізичних і віртуальних хостів. Деталі Senior: На `Node 113` `Eth1/5` `vlan-101` класифікує пакет в `EPG-WEB` (`sclass` A) + `BD-WEB-101`; на `Node 111/112` динамічний `vlan-1102` `VMM-DOM-VMWARE` класифікує в `EPG-APP` (`sclass` B) + `BD-APP-102`. `Node 113` локально маршрутизує `10.101.1.x -> 10.102.1.y` між Anycast SVI й додає VNID `VRF-PROD` + `sclass` A в iVXLAN до `Node 111`. Уточнення: Який leaf виконує перевірку `CON-WEB-TO-APP` при `pcEnfDir=ingress`? `Node 113`, якщо `10.102.1.y` уже відомий локально, інакше `Node 111`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Аудитор бачить, що `BD-DB-103` (`10.103.1.1/24`) є `private`, і запитує: «Якщо ми передамо `10.103.1.0/24` у `TEN-SHARED` для відповідей DNS/AD — чи не відкриє це `EPG-DB` у `L3OUT-WAN-BGP`?»',
          a: 'B1-B2: Ні — прапорець `Shared between VRFs` передає маршрути лише тим VRF, які зʼєднані явним контрактом `global`, і НЕ робить підмережу `Advertised Externally` (`public`) для WAN L3Out. Деталі Senior: Навіть коли `BD-DB-103` додає `scope: shared` для `CON-SHARED-DNS-AD` (`global`, `UDP/TCP 53, TCP 389/636`), `10.103.1.0/24` потрапляє виключно в `VRF-SHARED` для відповідей DNS/AD; вона лишається відсутньою в `L3OUT-WAN-BGP` (немає `fvRsBDToOut`, немає `public`) і недосяжною з `TEN-DEVELOPMENT` (`VRF-DEV`). Уточнення: Що буде, якщо `TEN-SHARED` має свій L3Out і помилково поставить `public,shared`? У WAN підуть лише префікси `TEN-SHARED` із `public`, якщо route-map L3Out явно не пропускає витік.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка трирівневої політики та TCAM-програмування EuroForge ERP',
        objectives: [
          'Простежити контракти `EPG-WEB` -> `EPG-APP` (`TCP/8443`) і `EPG-APP` -> `EPG-DB` (`TCP/5432`) зі stateful зворотними фільтрами.',
          'Підтвердити в апаратному TCAM `VRF-PROD`, що `EPG-WEB` не може напряму звертатися до `EPG-DB`.'
        ],
        steps: [
          'Перевірте `fvRsCons`, `fvRsProv` і `vzSubj` у `AP-ERP-3TIER` через `moquery`.',
          'Проаналізуйте `show zoning-rule scope 2818049` на `Node 111` і `Node 113` для перевірки точних пар `sclass`.'
        ]
      }
    },
    {
      title: 'Projekt praktyczny: trójwarstwowy AP-ERP-3TIER w EuroForge (EPG-WEB, EPG-APP, EPG-DB) z separacją podsieci BD i polityk',
      designBrief:
        'Zbuduj kompletną trójwarstwową architekturę EuroForge TEN-PRODUCTION (EPG-WEB, EPG-APP, EPG-DB) łączącą różne typy podłączeń (static access, VMM, vPC), izolację podsieci BD i kierunkowe kontrakty stateful.',
      overview:
        'Łącząc wszystkie elementy Tenant, VRF, Bridge Domain i EPG, flagowa aplikacja EuroForge **`AP-ERP-3TIER`** w **`TEN-PRODUCTION` (`VRF-PROD`)** demonstruje produkcyjną mikrosegmentację trójwarstwową. **`EPG-WEB`** (`BD-WEB-101`, `10.101.1.1/24`, `public`) przyjmuje zewnętrzny HTTPS z `EXTEPG-CORP-WAN` (`TCP/443`); **`EPG-APP`** (`BD-APP-102`, `10.102.1.1/24`, `private`, `VMM-DOM-VMWARE`) odbiera `TCP/8443` od `EPG-WEB`; natomiast **`EPG-DB`** (`BD-DB-103`, `10.103.1.1/24`, `private`, fizyczne `Node 111/112` vPC `vlan-103`) dopuszcza wyłącznie `TCP/5432` z `EPG-APP` — bez możliwości ruchu bocznego.',
      keyConcepts: [
        {
          term: 'Warstwowa ekspozycja BD i podsieci (`public` vs `private`)',
          detail: 'Wyłącznie `BD-WEB-101` (`10.101.1.1/24`) ustawia `scope=public` + `fvRsBDToOut -> L3OUT-WAN-BGP`. `BD-APP-102` (`10.102.1.1/24`) i `BD-DB-103` (`10.103.1.1/24`) pozostają ściśle `private` (lub `shared` wyłącznie dla zwrotu `CON-SHARED-DNS-AD`), izolując app/DB od trasowania WAN.'
        },
        {
          term: 'Niezależność kontraktów od typu podłączenia w warstwach',
          detail: '`EPG-WEB` wiąże się przez pojedynczy port `Node 113 Eth1/5` (`vlan-101`), `EPG-APP` dynamicznie przez `VMM-DOM-VMWARE` (`vlan 1100-1199`), a `EPG-DB` przez LACP vPC `Node 111/112` (`IPG-VPC-SRV-LACP`, `vlan-103`). Kontrakty działają jednolicie niezależnie od sposobu podłączenia.'
        },
        {
          term: 'Kierunkowość Consumer/Provider i flagi filtrów Stateful TCP',
          detail: 'W `CON-WEB-TO-APP` (`EPG-WEB` consumer -> `EPG-APP` provider, `TCP/8443`) włączenie **`applyBothDirections: yes`** z opcją **Stateful (`stateful: yes`)** zezwala na `EPG-WEB` -> `8443` i powrót `8443` -> ephemeral z flagą `ACK`, blokując inicjowanie nowych sesji przez `EPG-APP` do `EPG-WEB`.'
        },
        {
          term: 'Ochrona przed ruchem bocznym Zero-Trust (`EPG-WEB` -X-> `EPG-DB`)',
          detail: 'Ponieważ `VRF-PROD` działa w trybie `enforced` i brakuje kontraktu między `EPG-WEB` a `EPG-DB`, skompromitowany serwer WWW w `10.101.1.0/24` nie sięgnie bezpośrednio do PostgreSQL (`10.103.1.0/24:5432`) — ruch odrzuca sprzętowy TCAM z pełną prędkością portu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kompletny projekt przekazywania i kontraktów EuroForge AP-ERP-3TIER',
          detail:
            'EuroForge `TEN-PRODUCTION` (`VRF-PROD`: `pcEnfPref=enforced`):\n```\n[EXTEPG-CORP-WAN] --CON-WAN-TO-WEB (TCP/443)--> [EPG-WEB: BD-WEB-101, 10.101.1.1/24, PUBLIC]\n                                                         |\n                                           CON-WEB-TO-APP (TCP/8443, context)\n                                                         v\n[VCENTER-ALPHA-01 VMM] ------------------------> [EPG-APP: BD-APP-102, 10.102.1.1/24, PRIVATE]\n                                                         |\n                                           CON-APP-TO-DB (TCP/5432, context)\n                                                         v\n[Node 111/112 vPC Po1] -----------------------> [EPG-DB:  BD-DB-103,  10.103.1.1/24, PRIVATE]\n  (All 3 tiers consume CON-SHARED-DNS-AD [global] -> TEN-SHARED 10.90.0.53/88)\n```'
        },
        {
          title: 'Zakres kontraktu (`context` vs `global`) oraz ślad reguł TCAM',
          detail: '`CON-WEB-TO-APP` i `CON-APP-TO-DB` używają `scope: context` (lokalnego dla VRF), gdyż wszystkie trzy warstwy leżą w `VRF-PROD`, utrzymując reguły TCAM wyłącznie w obrębie VNID `2818049`. Jedynie `CON-SHARED-DNS-AD` (przekraczający granicę do `TEN-SHARED:VRF-SHARED`) ma `scope: global`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj powiązania Domain (`PHYS-DOM-PROD` i `VMM-DOM-VMWARE`), `CON-WEB-TO-APP` (`TCP/8443`), `CON-APP-TO-DB` (`TCP/5432`) oraz `CON-SHARED-DNS-AD` przed uruchomieniem produkcyjnym `AP-ERP-3TIER`. Ryzyko operacyjne: pominięcie `stateful: yes` (lub zwrotnego filtra `established`) na jednokierunkowym `vzSubj` blokuje powrotne SYN-ACK; przypadkowe ustawienie `BD-DB-103` jako `public` + `fvRsBDToOut` wystawia podsieć DB do routerów WAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz JSON `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER` i kontraktów `vzBrCP` przed zaostrzeniem filtrów. Jeśli filtr stateful przerwie zapytania `EPG-APP` <-> `EPG-DB`, przywróć `vzSubj` do dwukierunkowej migawki sprzed zmiany lub tymczasowo wyłącz `stateful` na czas analizy `elam` / `zoning-rule`.'
        }
      ],
      cliTitles: [
        'Inspekcja EPG, powiązań BD i kontraktów AP-ERP-3TIER na APIC (Simulated evidence)',
        'Weryfikacja sprzętowych reguł TCAM i punktów końcowych na ALPHA-LEAF-101 Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `EPG-WEB` (`fvRsCons: CON-WEB-TO-APP`, `fvRsProv: CON-WAN-TO-WEB`), `EPG-APP` (`fvRsProv: CON-WEB-TO-APP`, `fvRsCons: CON-APP-TO-DB`) i `EPG-DB` (`fvRsProv: CON-APP-TO-DB`); `Node 111` `show zoning-rule` wyświetla wpisy `permit` dla `8443`, `5432`, `443` przy braku reguł `EPG-WEB` <-> `EPG-DB`.',
      comparisonTable: {
        title: 'Macierz architektury EuroForge AP-ERP-3TIER',
        headers: ['EPG warstwy', 'Bridge Domain i podsieć', 'Typ podłączenia', 'Konsumowane / Dostarczane kontrakty'],
        rows: [
          ['`EPG-WEB`', '`BD-WEB-101` (`10.101.1.1/24`, `public`)', 'Statyczny `Node 113 Eth1/5` (`vlan-101`)', 'Dostarcza `CON-WAN-TO-WEB` (`443`); Konsumuje `CON-WEB-TO-APP` (`8443`)'],
          ['`EPG-APP`', '`BD-APP-102` (`10.102.1.1/24`, `private`)', 'Dynamiczny `VMM-DOM-VMWARE` (`1100-1199`)', 'Dostarcza `CON-WEB-TO-APP` (`8443`); Konsumuje `CON-APP-TO-DB` (`5432`)'],
          ['`EPG-DB`', '`BD-DB-103` (`10.103.1.1/24`, `private`)', 'Statyczny vPC `Node 111/112` (`vlan-103`)', 'Wyłącznie dostarcza `CON-APP-TO-DB` (`5432`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EPG-APP wysyła TCP SYN na port 5432 do EPG-DB i EPG-DB odpowiada SYN-ACK, ale EPG-APP nigdy nie otrzymuje SYN-ACK',
          causes: [
            'Podmiot `CON-APP-TO-DB` (`vzSubj`) miał `revFltPorts: no` bez zwrotnego filtra `established` ACK zezwalającego na `5432 -> any` z powrotem do `EPG-APP`.',
            'Albo pominięto `stateful: yes` na wpisie filtra przy wyłączonym `applyBothDirections`.'
          ],
          resolution: [
            'Sprawdź `show zoning-rule scope 2818049` na `Node 111` i `Node 112` dla obu kierunków (`EPG-APP -> EPG-DB` i `EPG-DB -> EPG-APP`).',
            'Włącz `Reverse Filter Ports` (`revFltPorts: yes`) ze `stateful: yes` (`established`) na `CON-APP-TO-DB`, umożliwiając odpowiedzi z `EPG-DB` bez otwierania inicjacji sesji z `EPG-DB` do `EPG-APP`.'
          ]
        },
        {
          symptom: 'EPG-WEB nie łączy się z EPG-APP mimo poprawnego CON-WEB-TO-APP; Node 113 widzi hosty EPG-WEB, a Node 111 wykazuje zero hostów EPG-APP',
          causes: [
            '`EPG-APP` używa `VMM-DOM-VMWARE` z `Deployment Immediacy: On-Demand`, a uplinki ESXi na `Node 111/112` nie przeszły odkrywania LLDP lub przypięcia port-groupy vCenter.',
            'Bez aktywnego punktu końcowego `pcTag` `EPG-APP` i `BD-APP-102` nie są wdrażane na leafach.'
          ],
          resolution: [
            'Zweryfikuj `moquery -c fvRsDomAtt -f \'fv.RsDomAtt.dn*"EPG-APP"\'` oraz `show lldp neighbors` na `Node 111/112` `Eth1/20-21` w stronę ESXi.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w EuroForge AP-ERP-3TIER grupy EPG-WEB, EPG-APP i EPG-DB mają każda własny Bridge Domain (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`)?',
          a: 'B1-B2: Osobne Bridge Domain dają każdej warstwie własną podsieć, izolację rozgłoszeniową L2 oraz niezależną kontrolę ekspozycji zewnętrznej (`public` dla Web vs `private` dla App i DB). Szczegóły Senior: `BD-WEB-101` (`10.101.1.1/24`) ma `scope=public` i `fvRsBDToOut -> L3OUT-WAN-BGP` dla przychodzącego HTTPS (`TCP/443`), podczas gdy `BD-APP-102` i `BD-DB-103` pozostają ściśle `private` w `VRF-PROD`. Ponadto `EPG-APP` korzysta z dynamicznego VMM z `epMoveDetectMode=garp` dla vMotion, a `EPG-DB` ze statycznych vPC bez narzutu VMM. Pytanie uzupełniające: Czy osobne BD dodają dodatkowe skoki trasowania? Nie — każdy leaf z wdrożonymi EPG utrzymuje bramy Anycast Gateway i trasuje z pełną prędkością łącza.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak skonfigurować `CON-APP-TO-DB` (`TCP/5432`), aby `EPG-APP` mógł odpytywać PostgreSQL w `EPG-DB`, ale skompromitowany serwer DB nie mógł nawiązywać połączeń zwrotnych do `EPG-APP`?',
          a: 'B1-B2: Użyj kierunkowego podmiotu kontraktu z `Reverse Filter Ports` i filtrem `Stateful` TCP (`established`), dzięki czemu `EPG-DB` wyśle wyłącznie odpowiedzi TCP dla sesji otwartych przez `EPG-APP`. Szczegóły Senior: W `CON-APP-TO-DB` `EPG-APP` jest Consumerem, a `EPG-DB` Providerem. Ustawienie `Apply Both Directions: No`, `Reverse Filter Ports: Yes` oraz `Stateful: Yes` na filtrze `TCP/5432` programuje w TCAM dwie reguły: `EPG-APP -> EPG-DB dst-port 5432` (dowolne flagi TCP) i `EPG-DB -> EPG-APP src-port 5432` (tylko flagi `ACK`/`RST` `established` — blokując `SYN` z `EPG-DB`). Pytanie uzupełniające: Jak zachowują się UDP lub ICMP? UDP jest bezstanowe, więc reguła powrotna przepuszcza pasującą parę portów bez flag `established`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `EPG-WEB` (statyczny serwer na Node 113) komunikuje się bezproblemowo z `EPG-APP` (dynamiczny VMware VMM na Node 111/112) bez żadnych specjalnych bram czy translatorów?',
          a: 'B1-B2: Ponieważ ACI normalizuje każdy przychodzący pakiet do VNID Bridge Domain i `sclass` (`pcTag`) EPG na brzegu leafa, więc kontrakty działają identycznie dla hostów fizycznych i wirtualnych. Szczegóły Senior: Na `Node 113` `Eth1/5` `vlan-101` klasyfikuje ruch do `EPG-WEB` (`sclass` A) + `BD-WEB-101`; na `Node 111/112` dynamiczny `vlan-1102` `VMM-DOM-VMWARE` klasyfikuje do `EPG-APP` (`sclass` B) + `BD-APP-102`. `Node 113` trasuje `10.101.1.x -> 10.102.1.y` lokalnie między SVI Anycast i umieszcza VNID `VRF-PROD` + `sclass` A w iVXLAN w stronę `Node 111`. Pytanie uzupełniające: Który leaf egzekwuje `CON-WEB-TO-APP` przy `pcEnfDir=ingress`? `Node 113`, jeśli `10.102.1.y` jest już znany lokalnie, w przeciwnym razie `Node 111`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Audytor widzi, że `BD-DB-103` (`10.103.1.1/24`) jest `private` i pyta: „Jeśli zrobimy wyciek `10.103.1.0/24` do `TEN-SHARED` dla odpowiedzi DNS/AD — czy to nie wystawi `EPG-DB` na `L3OUT-WAN-BGP`?”',
          a: 'B1-B2: Nie — oznaczenie podsieci jako `Shared between VRFs` przekazuje trasy wyłącznie do VRF powiązanych jawnym kontraktem `global` i NIE czyni jej `Advertised Externally` (`public`) w L3Out WAN. Szczegóły Senior: Nawet gdy `BD-DB-103` doda `scope: shared` dla `CON-SHARED-DNS-AD` (`global`, `UDP/TCP 53, TCP 389/636`), `10.103.1.0/24` trafia wyłącznie do `VRF-SHARED` dla tras powrotnych DNS/AD; nadal nie występuje w `L3OUT-WAN-BGP` (brak `fvRsBDToOut`, brak `public`) i jest odcięta od `TEN-DEVELOPMENT` (`VRF-DEV`). Pytanie uzupełniające: Co jeśli `TEN-SHARED` ma własny L3Out i przypadkiem ustawi `public,shared`? Do WAN wyjdą tylko prefiksy `TEN-SHARED` z `public`, chyba że route-map L3Out jawnie dopuści trasy z wycieku.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja trójwarstwowej polityki i programowania TCAM EuroForge ERP',
        objectives: [
          'Prześledzić kontrakty `EPG-WEB` -> `EPG-APP` (`TCP/8443`) oraz `EPG-APP` -> `EPG-DB` (`TCP/5432`) ze stanowymi filtrami zwrotnymi.',
          'Potwierdzić w sprzętowym TCAM `VRF-PROD`, że `EPG-WEB` nie sięga bezpośrednio do `EPG-DB`.'
        ],
        steps: [
          'Odpytaj `fvRsCons`, `fvRsProv` i `vzSubj` w `AP-ERP-3TIER` przez `moquery`.',
          'Zweryfikuj `show zoning-rule scope 2818049` na `Node 111` i `Node 113`, potwierdzając dokładne pary `sclass`.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. aci5d3-ten-worked-shared-services-dns-ad
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-worked-shared-services-dns-ad',
    {
      title: 'Опрацьований Shared Services: TEN-SHARED / common DNS (10.90.0.53) та AD (10.90.0.88), доступні для Prod, Dev та промислових тенантів',
      designBrief:
        'Реалізуйте міжтенантні спільні сервіси (Shared Services) у EuroForge DC-ALPHA так, щоб Prod, Dev і промисловий OT-тенант споживали DNS (10.90.0.53) та AD (10.90.0.88) у TEN-SHARED без транзитної маршрутизації.',
      overview:
        'Корпоративні фабрики потребують централізованих базових сервісів — зокрема **DNS (`10.90.0.53`)** та **Active Directory (`10.90.0.88`)** EuroForge у **`TEN-SHARED` (`VRF-SHARED`, `BD-SHARED-DNS-AD` `10.90.0.1/24`, `EPG-SHARED-DNS-AD`)** — доступних із **`TEN-PRODUCTION` (`VRF-PROD`)**, **`TEN-DEVELOPMENT` (`VRF-DEV`)** і **`TEN-OT-MONITORING` (`VRF-OT`)** при збереженні 100% ізоляції споживачів між собою. Це потребує точної узгодженості **експорту `global`-контракту (`vzBrCPIf`)**, **симетричних `shared` `fvSubnet`** і **нетранзитного VRF route leaking**.',
      keyConcepts: [
        {
          term: 'Експорт із боку постачальника (`vzBrCP` `scope: global` + `vzBrCPIf` Contract Interface)',
          detail: '`CON-SHARED-DNS-AD` (`UDP/53`, `TCP/53`, `TCP/389`, `TCP/636`) створюється в `TEN-SHARED` зі `scope: global`, надається `EPG-SHARED-DNS-AD` і експортується до `TEN-PRODUCTION`, `TEN-DEVELOPMENT` і `TEN-OT-MONITORING` як **Contract Interface (`vzBrCPIf`)**.'
        },
        {
          term: 'Правило симетричної області `shared` підмереж (обидва боки обовʼязкові!)',
          detail: 'Постачальник `BD-SHARED-DNS-AD` (`10.90.0.1/24`) вмикає `scope: shared` (і `public` за потреби WAN), **А також** кожен BD/EPG споживача (`BD-WEB-101`, `BD-DEV-201`, `BD-OT-301`) мусить мати `scope: shared` на своєму `fvSubnet`, щоб `VRF-SHARED` отримав зворотні маршрути!'
        },
        {
          term: 'Гарантія нетранзитного витоку маршрутів між VRF',
          detail: 'Витік `10.90.0.0/24` у `VRF-PROD` та `VRF-DEV` створює топологію «зірка»: `VRF-SHARED` вивчає `10.101.1.0/24` і `10.201.1.0/24`, **але `VRF-PROD` НІКОЛИ не вивчає `10.201.1.0/24`**, унеможливлюючи транзит між Prod і Dev.'
        },
        {
          term: 'Керування `TEN-SHARED` проти тенанта `common`',
          detail: 'Розміщення спільних сервісів у `TEN-SHARED` замість `common` забезпечує явний контроль експорту `vzBrCPIf` та RBAC-ізоляцію, щоб адміністратор `TEN-DEVELOPMENT` не міг бачити чи змінювати `BD-SHARED-DNS-AD`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Зіркоподібний міжтенантний витік маршрутів Shared Services EuroForge',
          detail:
            'Симетричні `shared` підмережі + експортований `vzBrCPIf` (`CON-SHARED-DNS-AD`):\n```\n[TEN-PRODUCTION: VRF-PROD]               [TEN-SHARED: VRF-SHARED]                [TEN-DEVELOPMENT: VRF-DEV]\n BD-WEB-101: 10.101.1.1/24 (shared)      BD-SHARED-DNS-AD: 10.90.0.1/24 (shared) BD-DEV-201: 10.201.1.1/24 (shared)\n   |                                       |-- 10.90.0.53 (DNS)                    |\n   +-- Consumes vzBrCPIf (global) -------->|-- 10.90.0.88 (AD) <--- Consumes vzBrCPIf+\n\n* VRF-PROD RIB  : 10.101.1.0/24 + leaked 10.90.0.0/24 (NO VRF-DEV!)\n* VRF-SHARED RIB: 10.90.0.0/24 + leaked 10.101.1.0/24 + leaked 10.201.1.0/24\n```'
        },
        {
          title: 'Трансляція `sclass` для Shared Services у TCAM (`global` проти `context` `pcTag`)',
          detail: 'Оскільки `EPG-SHARED-DNS-AD` надає `global` контракт між VRF, APIC призначає йому **унікальний загальнофабричний `pcTag` (діапазон `< 16384`)** замість VRF-локального `pcTag` (`>= 16384`), гарантуючи однозначність `zoning-rule` у `VRF-PROD`, `VRF-DEV` та `VRF-SHARED`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся у відсутності перекриття IP-простору між `VRF-PROD`, `VRF-DEV`, `VRF-OT` і `VRF-SHARED` перед увімкненням `scope=shared` на `fvSubnet`. Операційний ризик: якщо `TEN-DEVELOPMENT` повторно використає `10.101.1.0/24` (перекриття з `TEN-PRODUCTION`), витік обох у `VRF-SHARED` спричинить колізію маршрутів; забутий `scope: global` на `CON-SHARED-DNS-AD` заблокує трафік попри наявні маршрути.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зафіксуйте JSON `TEN-SHARED` та споживацьких `fvRsConsIf` / `fvSubnet` перед налаштуванням між-VRF витоку. У разі колізії IP у `VRF-SHARED` негайно відвʼяжіть `fvRsConsIf` у проблемного тенанта (`TEN-DEVELOPMENT`) або приберіть `shared` із його `fvSubnet`.'
        }
      ],
      cliTitles: [
        'Перевірка експортованого Contract Interface (vzBrCPIf), привʼязок споживачів і глобального pcTag на APIC (Simulated evidence)',
        'Перевірка нетранзитних маршрутів витоку між VRF і спільних Zoning Rules на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `CON-SHARED-DNS-AD` (`scope: global`), експортований через `vzBrCPIf` і споживаний через `fvRsConsIf`; `Node 111` `show ip route` підтверджує `10.90.0.0/24` у `VRF-PROD`, `10.101.1.0/24` + `10.201.1.0/24` у `VRF-SHARED` і ВІДСУТНІСТЬ `10.101` у `VRF-DEV`.',
      comparisonTable: {
        title: 'Моделі Shared Services: експорт із TEN-SHARED проти тенанта common',
        headers: ['Критерій', 'Виділений `TEN-SHARED` + `vzBrCPIf` (EuroForge)', 'Розміщення сервісів у тенанті `common`'],
        rows: [
          ['Необхідний scope контракту', '`global` (`vzBrCP` -> `vzBrCPIf` -> `fvRsConsIf`)', '`tenant` (у тому ж VRF) або `global` (між VRF)'],
          ['RBAC та ізоляція змін', 'Сувора — споживачі не бачать/не редагують `TEN-SHARED`', 'Слабша без жорсткого блокування запису в `common`'],
          ['Симетрія витоку маршрутів', 'Обидва `fvSubnet` (постачальника і споживача) мають `shared`', 'Усе одно вимагає `shared` при перетині VRF'],
          ['Ризик транзитної маршрутизації', 'Нульовий — лише зіркоподібні RIB VRF', 'Високий при помилковій привʼязці до `common:default` VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервери TEN-PRODUCTION у BD-WEB-101 бачать 10.90.0.0/24 у таблиці VRF-PROD, але DNS-запити до 10.90.0.53 зависають за таймаутом',
          causes: [
            '`fvSubnet` `BD-WEB-101` (`10.101.1.1/24`) має `scope: public` БЕЗ `shared` — тому `VRF-SHARED` не має зворотного маршруту до `10.101.1.0/24`.',
            'Або `CON-SHARED-DNS-AD` залишився зі `scope: context` замість `scope: global`.'
          ],
          resolution: [
            'Переконайтеся, що `BD-WEB-101` `fvSubnet` має `scope: public,shared` і перевірте появу `10.101.1.0/24` у `show ip route vrf TEN-SHARED:VRF-SHARED` на `Node 111`.',
            'Перевірте, що `scope` контракту `CON-SHARED-DNS-AD` дорівнює `global`.'
          ]
        },
        {
          symptom: 'Після підключення TEN-DEVELOPMENT (10.201.1.0/24) до CON-SHARED-DNS-AD зникає звʼязок для нового тестового BD, який випадково повторив 10.101.1.0/24',
          causes: [
            'Два споживацькі VRF (`VRF-PROD` і `VRF-DEV`) передали ідентичну підмережу `10.101.1.0/24` у `VRF-SHARED`, спричинивши конфлікт маршрутів і асиметричне повернення.'
          ],
          resolution: [
            'Ніколи не передавайте підмережі RFC 1918, що перекриваються, у спільний VRF; змініть IP у `TEN-DEVELOPMENT` на унікальний `10.201.1.0/24` (або використовуйте NAT на зовнішньому фаєрволі).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які чотири точні елементи конфігурації обовʼязкові для роботи між-VRF / міжтенантного Shared Services route leaking у Cisco ACI?',
          a: 'B1-B2: Потрібні (1) контракт зі `scope: global`, експортований через Contract Interface, (2) привʼязані EPG постачальника і споживача, (3) `shared` на підмережі постачальника та (4) `shared` на підмережі споживача. Деталі Senior: У `DC-ALPHA` `CON-SHARED-DNS-AD` у `TEN-SHARED` має `scope: global` і експортується через `vzBrCPIf`; `BD-SHARED-DNS-AD` (`10.90.0.1/24`) має `shared`; а `BD-WEB-101` (`10.101.1.1/24`) має `public,shared`, поки `EPG-WEB` підключається через `fvRsConsIf`. Пропуск будь-якого елемента ламає маршрутизацію або TCAM. Уточнення: Що буде без `shared` на BD споживача? `VRF-PROD` вивчить `10.90.0.0/24`, але `VRF-SHARED` відкине відповідь.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо і `VRF-PROD` (10.101.1.0/24), і `VRF-DEV` (10.201.1.0/24) передають свої маршрути в `VRF-SHARED`, чи може `VRF-DEV` маршрутизуватися крізь `VRF-SHARED` для атаки на `VRF-PROD`?',
          a: 'B1-B2: Ні — між-VRF route leaking в ACI є нетранзитним, тому `VRF-DEV` вивчає лише `10.90.0.0/24` від `VRF-SHARED` і ніколи не отримує маршрутів `VRF-PROD`. Деталі Senior: На `Node 111` `VRF-SHARED` інсталює `10.101.1.0/24` і `10.201.1.0/24` у свій RIB суто для відповідей від `EPG-SHARED-DNS-AD`, тоді як `VRF-DEV` і `VRF-PROD` імпортують лише `10.90.0.0/24`. Навіть підроблений пакет із `VRF-DEV` до `10.101.1.10` не має маршруту в `VRF-DEV` і блокується в `enforced` TCAM. Уточнення: Що робити, якщо скомпрометують сам DNS-сервер у `TEN-SHARED`? Посилення хоста плюс жорсткі вихідні контракти на `EPG-SHARED-DNS-AD`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому APIC призначає `pcTag` нижче 16384 для `EPG-SHARED-DNS-AD`, коли той надає `global`-контракт?',
          a: 'B1-B2: Глобальні контракти перетинають кілька VRF, тому EPG-постачальнику потрібен унікальний для всієї фабрики `pcTag` (`< 16384`) замість VRF-локального `pcTag` (`>= 16384`), який може збігатися в різних VRF. Деталі Senior: Зазвичай незалежні `VRF-PROD` і `VRF-DEV` можуть безпечно використовувати однаковий локальний `pcTag` `16385`, бо таблиці `zoning-rule` розділені за VNID VRF. Коли `EPG-SHARED-DNS-AD` експортує `CON-SHARED-DNS-AD` (`global`), TCAM у `VRF-PROD` і `VRF-DEV` повинен однозначно посилатися на нього — тому APIC виділяє йому ID із глобального пулу `pcTag` (`16–16383`). Уточнення: Чи обмежує розмір глобального пулу кількість спільних постачальників? Так — резервуйте `global`-контракти лише для справжніх між-VRF сервісів.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Що відбувається, якщо `TEN-DEVELOPMENT` і `TEN-PRODUCTION` використовують однакові IP-адреси (`10.50.1.0/24`) та обом потрібен DNS у `TEN-SHARED` (`10.90.0.53`)?',
          a: 'B1-B2: Прямий між-VRF route leaking в ACI не може розрізнити ідентичні підмережі в `VRF-SHARED`, тому тенантам із перекриттям IP потрібен NAT або окремі DNS-вузли. Деталі Senior: Передача `10.50.1.0/24` одночасно з `VRF-PROD` і `VRF-DEV` у `VRF-SHARED` створює конфлікт маршрутів у `VRF-SHARED`. Правильні архітектурні рішення: (1) неперекривні блоки RFC 1918 (`10.101.x` проти `10.201.x`), (2) маршрутизація через зовнішній NAT-фаєрвол (`L3Out` / PBR) або (3) локальний DNS-форвардер усередині тенанта з перекриттям. Уточнення: Чи виконує апаратура leaf ACI нативний source NAT для перекриття VRF? Ні — CloudScale ACI leaf не підтримують загальний stateful NAT.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Впровадження нетранзитного між-VRF Shared DNS і AD у EuroForge',
        objectives: [
          'Експортувати `CON-SHARED-DNS-AD` (`global`) через `vzBrCPIf` із `TEN-SHARED` до `TEN-PRODUCTION` і `TEN-DEVELOPMENT`.',
          'Довести, що `VRF-PROD` і `VRF-DEV` досягають `10.90.0.53`/`.88` без отримання маршрутів одне до одного.'
        ],
        steps: [
          'Виконайте запит `vzBrCP`, `vzBrCPIf` і `fvRsConsIf` через `moquery` на `APIC-ALPHA-01`.',
          'Перевірте `show ip route` у `VRF-PROD`, `VRF-DEV` та `VRF-SHARED` на `Node 111`.'
        ]
      }
    },
    {
      title: 'Praktyczny Shared Services: TEN-SHARED / common DNS (10.90.0.53) i AD (10.90.0.88) osiągalne z Prod, Dev oraz dzierżawców przemysłowych',
      designBrief:
        'Wdróż między-dzierżawowe / między-VRF usługi wspólne (Shared Services) w EuroForge DC-ALPHA tak, aby Prod, Dev i przemysłowy dzierżawca OT korzystały z DNS (10.90.0.53) oraz AD (10.90.0.88) w TEN-SHARED bez trasowania tranzytowego.',
      overview:
        'Fabryki korporacyjne wymagają centralnych usług bazowych — w EuroForge są to **DNS (`10.90.0.53`)** i **Active Directory (`10.90.0.88`)** w **`TEN-SHARED` (`VRF-SHARED`, `BD-SHARED-DNS-AD` `10.90.0.1/24`, `EPG-SHARED-DNS-AD`)** — osiągalnych z **`TEN-PRODUCTION` (`VRF-PROD`)**, **`TEN-DEVELOPMENT` (`VRF-DEV`)** oraz **`TEN-OT-MONITORING` (`VRF-OT`)** przy zachowaniu 100% izolacji konsumentów między sobą. Wymaga to ścisłej koordynacji **eksportu kontraktu `global` (`vzBrCPIf`)**, **symetrycznych zakresów `shared` na `fvSubnet`** oraz **nietranzytowego wycieku tras VRF**.',
      keyConcepts: [
        {
          term: 'Eksport po stronie dostawcy (`vzBrCP` `scope: global` + `vzBrCPIf` Contract Interface)',
          detail: '`CON-SHARED-DNS-AD` (`UDP/53`, `TCP/53`, `TCP/389`, `TCP/636`) powstaje w `TEN-SHARED` ze `scope: global`, jest dostarczany przez `EPG-SHARED-DNS-AD` i eksportowany do `TEN-PRODUCTION`, `TEN-DEVELOPMENT` oraz `TEN-OT-MONITORING` jako **Contract Interface (`vzBrCPIf`)**.'
        },
        {
          term: 'Zasada symetrycznego zakresu `shared` na podsieciach (wymagane obie strony!)',
          detail: 'Dostawca `BD-SHARED-DNS-AD` (`10.90.0.1/24`) ustawia `scope: shared` (oraz `public` dla ruchu WAN), **ORAZ** każdy BD/EPG konsumenta (`BD-WEB-101`, `BD-DEV-201`, `BD-OT-301`) musi również posiadać `scope: shared` na swoim `fvSubnet`, aby `VRF-SHARED` otrzymał trasy powrotne!'
        },
        {
          term: 'Gwarancja nietranzytowego wycieku tras między VRF',
          detail: 'Wyciek `10.90.0.0/24` do `VRF-PROD` i `VRF-DEV` tworzy topologię gwiazdy (hub-and-spoke): `VRF-SHARED` poznaje `10.101.1.0/24` i `10.201.1.0/24`, **ale `VRF-PROD` NIGDY nie poznaje `10.201.1.0/24`**, wykluczając trasowanie tranzytowe między Prod a Dev.'
        },
        {
          term: 'Ład korporacyjny: `TEN-SHARED` vs dzierżawca `common`',
          detail: 'Utrzymywanie usług wspólnych w `TEN-SHARED` zamiast w `common` wymusza jawny eksport `vzBrCPIf` oraz separację RBAC, dzięki czemu administrator `TEN-DEVELOPMENT` nie podejrzy ani nie zmodyfikuje `BD-SHARED-DNS-AD`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Między-dzierżawowy wyciek tras Shared Services w modelu gwiaździstym EuroForge',
          detail:
            'Symetryczne podsieci `shared` + wyeksportowany `vzBrCPIf` (`CON-SHARED-DNS-AD`):\n```\n[TEN-PRODUCTION: VRF-PROD]               [TEN-SHARED: VRF-SHARED]                [TEN-DEVELOPMENT: VRF-DEV]\n BD-WEB-101: 10.101.1.1/24 (shared)      BD-SHARED-DNS-AD: 10.90.0.1/24 (shared) BD-DEV-201: 10.201.1.1/24 (shared)\n   |                                       |-- 10.90.0.53 (DNS)                    |\n   +-- Consumes vzBrCPIf (global) -------->|-- 10.90.0.88 (AD) <--- Consumes vzBrCPIf+\n\n* VRF-PROD RIB  : 10.101.1.0/24 + leaked 10.90.0.0/24 (NO VRF-DEV!)\n* VRF-SHARED RIB: 10.90.0.0/24 + leaked 10.101.1.0/24 + leaked 10.201.1.0/24\n```'
        },
        {
          title: 'Translacja `sclass` dla usług wspólnych w TCAM (`global` vs `context` `pcTag`)',
          detail: 'Ponieważ `EPG-SHARED-DNS-AD` dostarcza kontrakt `global` między VRF, APIC przydziela mu **unikalny w całej fabryce `pcTag` (pula `< 16384`)** zamiast lokalnego `pcTag` VRF (`>= 16384`), gwarantując jednoznaczność wpisów `zoning-rule` w `VRF-PROD`, `VRF-DEV` i `VRF-SHARED`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź brak nakładania się adresacji IP między `VRF-PROD`, `VRF-DEV`, `VRF-OT` i `VRF-SHARED` przed włączeniem `scope=shared` na `fvSubnet`. Ryzyko operacyjne: jeśli `TEN-DEVELOPMENT` powieli `10.101.1.0/24` (kolizja z `TEN-PRODUCTION`), wyciek obu do `VRF-SHARED` wywoła konflikt tras i czarną dziurę; pominięcie `scope: global` na `CON-SHARED-DNS-AD` blokuje ruch mimo widocznych tras.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz JSON `TEN-SHARED` oraz konsumenckich `fvRsConsIf` / `fvSubnet` przed włączeniem wycieku między VRF. W przypadku nakładania się IP lub konfliktu tras w `VRF-SHARED` natychmiast odepnij `fvRsConsIf` problematycznego dzierżawcy (`TEN-DEVELOPMENT`) lub usuń `shared` z jego `fvSubnet`.'
        }
      ],
      cliTitles: [
        'Inspekcja eksportowanego Contract Interface (vzBrCPIf), powiązań konsumentów i globalnego pcTag na APIC (Simulated evidence)',
        'Weryfikacja nietranzytowych tras wycieku między VRF i wspólnych Zoning Rules na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `CON-SHARED-DNS-AD` (`scope: global`) wyeksportowany przez `vzBrCPIf` i konsumowany przez `fvRsConsIf`; na `Node 111` `show ip route` potwierdza `10.90.0.0/24` w `VRF-PROD`, `10.101.1.0/24` + `10.201.1.0/24` w `VRF-SHARED` oraz BRAK `10.101` w `VRF-DEV`.',
      comparisonTable: {
        title: 'Modele Shared Services: eksport z TEN-SHARED vs umieszczenie w common',
        headers: ['Kryterium', 'Dedykowany `TEN-SHARED` + `vzBrCPIf` (EuroForge)', 'Hostowanie usług wewnątrz dzierżawcy `common`'],
        rows: [
          ['Wymagany scope kontraktu', '`global` (`vzBrCP` -> `vzBrCPIf` -> `fvRsConsIf`)', '`tenant` (w tym samym VRF) lub `global` (między VRF)'],
          ['RBAC i izolacja zmian', 'Ścisła — konsumenci nie widzą/nie edytują `TEN-SHARED`', 'Słabsza bez rygorystycznej blokady zapisu w `common`'],
          ['Symetria wycieku tras', 'Oba `fvSubnet` (dostawcy i konsumenta) muszą mieć `shared`', 'Nadal wymaga `shared` przy przekraczaniu VRF'],
          ['Ryzyko trasowania tranzytowego', 'Zerowe — wyłącznie gwiaździste tablice VRF RIB', 'Wysokie przy przypadkowym podpięciu pod `common:default` VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwery TEN-PRODUCTION w BD-WEB-101 widzą 10.90.0.0/24 w tablicy VRF-PROD, lecz zapytania DNS do 10.90.0.53 przekraczają czas oczekiwania',
          causes: [
            '`fvSubnet` `BD-WEB-101` (`10.101.1.1/24`) ma `scope: public` BEZ `shared` — więc `VRF-SHARED` nie posiada trasy powrotnej do `10.101.1.0/24`.',
            'Lub `CON-SHARED-DNS-AD` pozostał w domyślnym `scope: context` zamiast `scope: global`.'
          ],
          resolution: [
            'Sprawdź, czy `BD-WEB-101` `fvSubnet` ustawia `scope: public,shared` i zweryfikuj obecność `10.101.1.0/24` w `show ip route vrf TEN-SHARED:VRF-SHARED` na `Node 111`.',
            'Upewnij się, że `scope` kontraktu `CON-SHARED-DNS-AD` ma wartość `global`.'
          ]
        },
        {
          symptom: 'Po dodaniu TEN-DEVELOPMENT (10.201.1.0/24) do CON-SHARED-DNS-AD zanika łączność dla nowego BD testowego, który przypadkowo powielił 10.101.1.0/24',
          causes: [
            'Dwa VRF konsumentów (`VRF-PROD` i `VRF-DEV`) przekazały identyczną nakładającą się podsieć `10.101.1.0/24` do `VRF-SHARED`, powodując konflikt tras i asymetryczny powrót.'
          ],
          resolution: [
            'Nigdy nie kieruj nakładających się podsieci RFC 1918 do wspólnego VRF; zmień adresację w `TEN-DEVELOPMENT` na unikalną `10.201.1.0/24` (lub użyj NAT na zewnętrznej zaporze).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie cztery dokładne elementy konfiguracji są obowiązkowe, aby między-VRF / między-dzierżawowy wyciek tras Shared Services działał w Cisco ACI?',
          a: 'B1-B2: Wymagane są: (1) kontrakt ze `scope: global` wyeksportowany przez Contract Interface, (2) podpięte EPG dostawcy i konsumenta, (3) flaga `shared` na podsieci dostawcy oraz (4) flaga `shared` na podsieci konsumenta. Szczegóły Senior: W `DC-ALPHA` `CON-SHARED-DNS-AD` w `TEN-SHARED` ma `scope: global` i eksportuje się przez `vzBrCPIf`; `BD-SHARED-DNS-AD` (`10.90.0.1/24`) ma `shared`; a `BD-WEB-101` (`10.101.1.1/24`) ustawia `public,shared`, podczas gdy `EPG-WEB` konsumuje interfejs przez `fvRsConsIf`. Brak któregokolwiek z tych czterech elementów wywołuje cichą awarię trasy lub TCAM. Pytanie uzupełniające: Co się stanie bez `shared` na BD konsumenta? `VRF-PROD` pozna `10.90.0.0/24`, lecz `VRF-SHARED` odrzuci ruch powrotny.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli zarówno `VRF-PROD` (10.101.1.0/24), jak i `VRF-DEV` (10.201.1.0/24) przekazują trasy do `VRF-SHARED`, czy `VRF-DEV` może trasować przez `VRF-SHARED`, by zaatakować `VRF-PROD`?',
          a: 'B1-B2: Nie — wyciek tras między VRF w ACI jest nietranzytowy, więc `VRF-DEV` poznaje wyłącznie `10.90.0.0/24` z `VRF-SHARED` i nigdy nie poznaje tras `VRF-PROD`. Szczegóły Senior: Na `Node 111` `VRF-SHARED` instaluje `10.101.1.0/24` i `10.201.1.0/24` w swoim RIB wyłącznie dla ruchu zwrotnego z `EPG-SHARED-DNS-AD`, natomiast `VRF-DEV` i `VRF-PROD` importują tylko `10.90.0.0/24`. Nawet sfałszowany pakiet z `VRF-DEV` do `10.101.1.10` nie ma trasy w `VRF-DEV` i jest blokowany w `enforced` TCAM. Pytanie uzupełniające: Co w razie przejęcia samego serwera DNS w `TEN-SHARED`? Utwardzenie hosta oraz ścisłe kontrakty wychodzące na `EPG-SHARED-DNS-AD`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego APIC przydziela `pcTag` poniżej 16384 dla `EPG-SHARED-DNS-AD`, gdy dostarcza on kontrakt `global`?',
          a: 'B1-B2: Kontrakty globalne przekraczają granice wielu VRF, dlatego EPG dostawcy potrzebuje unikalnego w całej fabryce `pcTag` (`< 16384`) zamiast lokalnego `pcTag` VRF (`>= 16384`), który mógłby kolidować między VRF. Szczegóły Senior: Zwykle niezależne `VRF-PROD` i `VRF-DEV` mogą bezpiecznie używać tego samego lokalnego `pcTag` `16385`, bo tablice `zoning-rule` są izolowane przez VNID VRF. Gdy `EPG-SHARED-DNS-AD` eksportuje `CON-SHARED-DNS-AD` (`global`), TCAM w `VRF-PROD` i `VRF-DEV` musi wskazywać go jednoznacznie — stąd APIC promuje go do puli globalnej `pcTag` (`16–16383`). Pytanie uzupełniające: Czy rozmiar puli globalnych `pcTag` ogranicza liczbę dostawców usług wspólnych? Tak — rezerwuj kontrakty `global` wyłącznie dla prawdziwych usług między-VRF.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Co się stanie, jeśli `TEN-DEVELOPMENT` i `TEN-PRODUCTION` używają nakładającej się adresacji IP (`10.50.1.0/24`) i oba potrzebują DNS w `TEN-SHARED` (`10.90.0.53`)?',
          a: 'B1-B2: Bezpośredni wyciek tras między VRF w ACI nie rozróżnia identycznych podsieci w `VRF-SHARED`, więc dzierżawcy o nakładających się adresach muszą użyć NAT lub osobnych instancji DNS. Szczegóły Senior: Przekazanie `10.50.1.0/24` z obu `VRF-PROD` i `VRF-DEV` do `VRF-SHARED` powoduje konflikt tras w `VRF-SHARED`. Czyste rozwiązania architektoniczne to: (1) przydział rozłącznych bloków RFC 1918 (`10.101.x` vs `10.201.x`), (2) kierowanie usług wspólnych przez zewnętrzną zaporę NAT (`L3Out` / PBR) lub (3) lokalny forwarder DNS wewnątrz nakładającego się dzierżawcy. Pytanie uzupełniające: Czy sprzętowe leafy ACI wykonują natywny source NAT dla nakładających się VRF? Nie — przełączniki CloudScale ACI nie realizują ogólnego stanowego NAT.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie nietranzytowego między-VRF Shared DNS i AD w EuroForge',
        objectives: [
          'Wyeksportować `CON-SHARED-DNS-AD` (`global`) przez `vzBrCPIf` z `TEN-SHARED` do `TEN-PRODUCTION` i `TEN-DEVELOPMENT`.',
          'Udowodnić, że `VRF-PROD` i `VRF-DEV` osiągają `10.90.0.53`/`.88` bez uzyskiwania tras do siebie nawzajem.'
        ],
        steps: [
          'Odpytaj `vzBrCP`, `vzBrCPIf` i `fvRsConsIf` przez `moquery` na `APIC-ALPHA-01`.',
          'Sprawdź `show ip route` w `VRF-PROD`, `VRF-DEV` oraz `VRF-SHARED` na `Node 111`.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. aci5d3-ten-worked-dev-prod-ot-isolation
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-worked-dev-prod-ot-isolation',
    {
      title: 'Опрацьований корпоративний multi-tenant проєкт: ізоляція Prod, Dev та промислового OT-моніторингу EuroForge і типові пастки політик',
      designBrief:
        'Спроєктуйте жорстку мультитенантну ізоляцію між TEN-PRODUCTION, TEN-DEVELOPMENT та промисловим TEN-OT-MONITORING у EuroForge, нейтралізуючи типові пастки ACI на кшталт перехоплення pcTag через 0.0.0.0/0 External Subnet і широкого vzAny.',
      overview:
        'Фабрика `DC-ALPHA` у EuroForge обслуговує три чутливі зони безпеки на спільному обладнанні Nexus 9000 CloudScale: **`TEN-PRODUCTION` (`VRF-PROD`)**, **`TEN-DEVELOPMENT` (`VRF-DEV`)** і **промисловий OT-моніторинг (`TEN-OT-MONITORING`, `VRF-OT`, `BD-OT-301` `10.30.1.1/24`, `EPG-OT-COLLECTOR`)**, що збирає телеметрію з 48 виробничих майданчиків. Ізоляція має гарантувати **нульову звʼязність Dev-to-Prod або Dev-to-OT**, суворо дозований односторонній експорт телеметрії OT в ERP та захист від класичних пасток ACI — **`0.0.0.0/0` у `l3extSubnetP`**, **випадкового спільного `common` VRF** і **необмеженого `vzAny`**.',
      keyConcepts: [
        {
          term: 'Проєкт радіусу ураження «Три тенанти / Три VRF»',
          detail: 'Окремі `fvTenant` + `fvCtx` (`VRF-PROD`, `VRF-DEV`, `VRF-OT`) гарантують незалежні апаратні таблиці маршрутизації, окремі домени RBAC та нульовий спільний стан L2/L3 навіть на спільних вузлах `Node 111..114`.'
        },
        {
          term: 'Пастка класифікації `0.0.0.0/0` External Subnet (`l3extSubnetP`)',
          detail: 'Позначка `0.0.0.0/0` із `External Subnets for External EPG` (`import-security`) в `EXTEPG-CORP-WAN` безпечна *лише* для локального VRF; поєднання її з `shared-security` або перекриття префіксів через **Longest Prefix Match (`LPM`)** перехоплює `pcTag` внутрішнього трафіку!'
        },
        {
          term: 'Контрольований односторонній експорт телеметрії OT (`VRF-OT` -> `VRF-PROD`)',
          detail: 'Замість обʼєднання `VRF-OT` і `VRF-PROD` вузол `EPG-OT-COLLECTOR` (`/32` `shared` `fvSubnet` `10.30.1.50/32` під EPG) надсилає односторонній `TCP/9092` (Kafka/телеметрія) за `global`-контрактом `CON-OT-TO-ERP` (`stateful: yes`) в `EPG-APP` без розкриття цехових підмереж.'
        },
        {
          term: 'Дотримання RBAC Security Domains (`aaaDomain`)',
          detail: 'Привʼязуйте `TEN-DEVELOPMENT` до `SEC-DOM-DEV`, а `TEN-OT-MONITORING` до `SEC-DOM-OT`, щоб інженери Dev не могли переглядати або змінювати обʼєкти `VRF-PROD`, `VRF-OT` чи `TEN-SHARED`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Топологія ізоляції Prod, Dev та промислового OT-моніторингу EuroForge',
          detail:
            'Запобіжники Multi-Tenant у `DC-ALPHA` (`Pod 1`):\n```\n[TEN-DEVELOPMENT]          [TEN-PRODUCTION]                 [TEN-OT-MONITORING]\n VRF-DEV (Enforced)         VRF-PROD (Enforced)              VRF-OT (Enforced)\n BD-DEV-201 (10.201.1/24)   BD-ERP-104 (10.104.1/24)         BD-OT-301 (10.30.1/24)\n   |                          ^   |                            |\n   X (ZERO Path/Contract!)    |   +-- CON-SHARED-DNS-AD -------+--> [TEN-SHARED: 10.90.0.53/88]\n                              |                                |\n                              +--- CON-OT-TO-ERP (TCP/9092) ---+ (Per-EPG /32 shared only!)\n```'
        },
        {
          title: 'Чому `0.0.0.0/0` `import-security` у Shared Services ламає класифікацію',
          detail: 'В апаратурі ACI пакети з L3Out (`L3OUT-WAN-BGP`) класифікуються у `pcTag` External EPG за **Longest Prefix Match (`LPM`)**. Якщо `EXTEPG-CORP-WAN` має `0.0.0.0/0` із `import-security` + `shared-security` у спільному сервісі або при пропущеному `shared` на внутрішньому BD, внутрішній трафік помилково класифікується як `EXTEPG` `0.0.0.0/0`!'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте RBAC-призначення `aaaDomain`, переконайтеся у відсутності перекриття підмереж у `VRF-PROD` (`10.101..104`), `VRF-DEV` (`10.201`), `VRF-OT` (`10.30`) і `VRF-SHARED` (`10.90`), а `EXTEPG-CORP-WAN` обмежте точними блоками WAN (`172.16.0.0/12`). Операційний ризик: додавання `shared-security` до `0.0.0.0/0` на L3Out або `vzAny` у `VRF-OT` миттєво руйнує сегментацію OT за моделлю Пердью.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: збережіть JSON-експорти `TEN-OT-MONITORING` і `L3OUT-WAN-BGP` `l3extInstP` перед правкою `CON-OT-TO-ERP` чи `l3extSubnetP`. У разі збою телеметрії OT або перехоплення WAN-класифікації негайно відвʼяжіть `CON-OT-TO-ERP` (`fvRsConsIf`) або звузьте `l3extSubnetP` до попередніх префіксів.'
        }
      ],
      cliTitles: [
        'Аудит ізоляції Multi-Tenant VRF, доменів RBAC і L3Out External Subnets на APIC (Simulated evidence)',
        'Перевірка суворого розділення маршрутів і Zoning між VRF-DEV, VRF-PROD і VRF-OT на Node 115 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує окремі домени безпеки `aaaDomainRef` на тенант, `enforced` VRF для Prod/Dev/OT і точний префікс `172.16.0.0/12` у `l3extSubnet`; `Node 115` `show ip route` показує нуль маршрутів `VRF-PROD` у `VRF-DEV` і лише `/32` хост телеметрії `10.30.1.50/32` для `CON-OT-TO-ERP`.',
      comparisonTable: {
        title: 'Типові пастки multi-tenant ізоляції та запобіжники EuroForge',
        headers: ['Пастка політики', 'Механізм збою / порушення безпеки', 'Запобіжник EuroForge'],
        rows: [
          ['Резерв `common:default` VRF', 'BD Dev і Prod випадково потрапляють в один VRF', 'Обовʼязковий явний `fvRsCtx` на `VRF-DEV`/`VRF-PROD`/`VRF-OT`'],
          ['`0.0.0.0/0` `shared-security` L3Out', 'LPM перекласифіковує внутрішній трафік як `EXTEPG`', 'Ніколи не ставити `shared-security` на `0.0.0.0/0`; лише точні префікси'],
          ['`vzAny` + L3Out в одному VRF', 'Зовнішній WAN EPG успадковує внутрішні контракти `vzAny`', 'Привʼязувати `CON-OT-TO-ERP` / `CON-SHARED-DNS-AD` поіменно до EPG'],
          ['Широкий `shared` на рівні OT BD', 'Розкриває всю `/24` мережу OT у IT VRF', 'Привʼязувати `shared` `/32` `fvSubnet` лише під `EPG-OT-COLLECTOR`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після додавання 0.0.0.0/0 (import-security, shared-security) на EXTEPG-CORP-WAN внутрішні потоки Shared Services несподівано потрапляють під правила WAN',
          causes: [
            'У класифікації спільних L3Out префікс `0.0.0.0/0` із `shared-security` перехоплює будь-який трафік без більш конкретного `shared` LPM-запису у цільовому VRF, підміняючи джерело `pcTag` на `EXTEPG-CORP-WAN`.'
          ],
          resolution: [
            'Приберіть `shared-security` із `0.0.0.0/0` під `EXTEPG-CORP-WAN`; залишайте `0.0.0.0/0` лише для локального `import-security` або перелічіть точні зовнішні префікси.'
          ]
        },
        {
          symptom: 'Розробник TEN-DEVELOPMENT бачить підмережі BD TEN-PRODUCTION в APIC GUI попри окремі VRF',
          causes: [
            'Обліковий запис/група розробника в AAA були призначені до домену безпеки `all` замість `SEC-DOM-DEV` (лише `TEN-DEVELOPMENT`).'
          ],
          resolution: [
            'Перевірте `moquery -c aaaDomainRef` та обмежте роль розробника виключно доменом `SEC-DOM-DEV` (`TEN-DEVELOPMENT`) без видимості `TEN-PRODUCTION` і `TEN-OT-MONITORING`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `0.0.0.0/0` під зовнішнім EPG L3Out (`l3extInstP`) може викликати несподівані блокування або перехоплення політик у поєднанні з Shared Services?',
          a: 'B1-B2: ACI класифікує L3Out-трафік за Longest Prefix Match (`LPM`), тому `0.0.0.0/0` із `shared-security` може випадково охопити внутрішні або крос-VRF префікси без більш точного правила й присвоїти їм `pcTag` зовнішнього EPG. Деталі Senior: Коли `EXTEPG-CORP-WAN` має одночасно `import-security` та `shared-security` на `0.0.0.0/0`, будь-який пакет у спільному VRF без точного `/24` `shared` запису потрапляє у `pcTag` `EXTEPG-CORP-WAN`, ламаючи `CON-SHARED-DNS-AD` або ізоляцію `VRF-OT`. Завжди обмежуйте `shared-security` точними префіксами WAN (`172.16.0.0/12`). Уточнення: Який прапорець `l3extSubnet` керує імпортом маршрутів, а який — класифікацією `pcTag`? `import-rtctrl` керує маршрутами BGP/OSPF, а `import-security` — класифікацією `pcTag`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як дозволити EuroForge `TEN-OT-MONITORING` (`VRF-OT`) надсилати телеметрію Kafka до `TEN-PRODUCTION` (`EPG-APP`) без розкриття всієї виробничої ОТ-мережі?',
          a: 'B1-B2: Передайте через route leaking лише `/32` IP виділеного OT-колектора через EPG-рівень `fvSubnet` (`shared`) та односторонній stateful `global`-контракт (`TCP/9092`), залишивши решту `BD-OT-301` `private`. Деталі Senior: Залишаючи `BD-OT-301` (`10.30.1.1/24`) `private` і розміщуючи `10.30.1.50/32` (`shared`) безпосередньо під `EPG-OT-COLLECTOR`, ми гарантуємо, що `VRF-PROD` вивчить лише `10.30.1.50/32`, а `CON-OT-TO-ERP` (`stateful: yes`) дозволить лише `EPG-OT-COLLECTOR` -> `EPG-APP` на `TCP/9092`. Уточнення: Чи варто у `VRF-OT` використовувати `vzAny`? Ніколи — лише явні контракти на конкретні EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому на додаток до розділення VRF між `TEN-DEVELOPMENT` і `TEN-PRODUCTION` потрібне розділення RBAC Security Domains (`aaaDomain`)?',
          a: 'B1-B2: VRF ізолюють маршрутизацію data plane в апаратурі комутаторів, тоді як RBAC Security Domains ізолюють доступ до перегляду й редагування обʼєктів тенантів у control plane APIC. Деталі Senior: Без розмежування `aaaDomain` (`SEC-DOM-DEV` проти `SEC-DOM-PROD`) адміністратор Dev у домені `all` міг би створити `global`-контракт чи змінити `common`, проклавши міст до `VRF-PROD`. Привʼязка `TEN-DEVELOPMENT` виключно до `SEC-DOM-DEV` обмежує Dev-інженерів межами `VRF-DEV` і `BD-DEV-201`. Уточнення: До яких вбудованих тенантів Dev-адміни ніколи не повинні мати прав запису? `common`, `mgmt` та `infra`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Менеджер пропонує обʼєднати `TEN-PRODUCTION`, `TEN-DEVELOPMENT` та `TEN-OT-MONITORING` в один тенант із трьома VRF для «зменшення кількості обʼєктів». Оцініть компроміси.',
          a: 'B1-B2: Три VRF в одному тенанті зберігають L3-ізоляцію data plane, але втрачають чіткі межі RBAC рівня тенанта, чистий аудит та ізоляцію контрактів `tenant`-scope. Деталі Senior: Хоча `VRF-PROD`, `VRF-DEV` і `VRF-OT` лишаться розділеними в leaf TCAM, єдиний `fvTenant` ділить адміністративне дерево, підвищує ризик помилкового вибору `fvRsCtx` у GUI та змішує промисловий аудит OT із тестовими змінами Dev. Окремі `fvTenant` дають чітку організаційну, життєциклову та регуляторну ізоляцію за мінімальних витрат MIT. Уточнення: Коли кілька VRF в одному тенанті виправдані? Коли один підрозділ керує кількома зонами безпеки (`VRF-CORP` + `VRF-DMZ` у `TEN-PRODUCTION`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит мультитенантної ізоляції Prod/Dev/OT та пасток External Subnet',
        objectives: [
          'Перевірити неперекривні таблиці RIB у `VRF-PROD`, `VRF-DEV` та `VRF-OT`.',
          'Замінити антипатерни `0.0.0.0/0` `shared-security` і `vzAny` на точковий витік `/32` під EPG та явні контракти.'
        ],
        steps: [
          'Виконайте запит `l3extSubnet`, `aaaDomainRef` та `fvCtx` через `moquery` на `APIC-ALPHA-01`.',
          'Перевірте `show ip route` в усіх трьох VRF на `Node 115`, підтвердивши відсутність небажаного витоку.'
        ]
      }
    },
    {
      title: 'Projekt korporacyjny multi-tenant: izolacja Prod vs Dev vs przemysłowego monitoringu OT w EuroForge i pułapki polityk',
      designBrief:
        'Zaprojektuj ścisłą separację multi-tenant między TEN-PRODUCTION, TEN-DEVELOPMENT i przemysłowym TEN-OT-MONITORING w EuroForge, eliminując typowe pułapki ACI jak przejęcie pcTag przez 0.0.0.0/0 External Subnet czy szerokie vzAny.',
      overview:
        'Fabryka `DC-ALPHA` w EuroForge utrzymuje trzy wrażliwe strefy bezpieczeństwa na współdzielonym sprzęcie Nexus 9000 CloudScale: **`TEN-PRODUCTION` (`VRF-PROD`)**, **`TEN-DEVELOPMENT` (`VRF-DEV`)** oraz **przemysłowy monitoring OT (`TEN-OT-MONITORING`, `VRF-OT`, `BD-OT-301` `10.30.1.1/24`, `EPG-OT-COLLECTOR`)** zbierający telemetrię z 48 zakładów produkcyjnych. Izolacja musi gwarantować **zero łączności Dev-do-Prod ani Dev-do-OT**, ściśle limitowany jednokierunkowy eksport telemetrii OT do ERP i odporność na klasyczne pułapki ACI — **`0.0.0.0/0` w `l3extSubnetP`**, **przypadkowy wspólny `common` VRF** oraz **nieograniczone `vzAny`**.',
      keyConcepts: [
        {
          term: 'Projekt promienia rażenia „Trzech dzierżawców / Trzech VRF”',
          detail: 'Osobne `fvTenant` + `fvCtx` (`VRF-PROD`, `VRF-DEV`, `VRF-OT`) gwarantują odrębne sprzętowe tablice trasowania, oddzielne domeny RBAC i zero współdzielonego stanu L2/L3 nawet na wspólnych przełącznikach `Node 111..114`.'
        },
        {
          term: 'Pułapka klasyfikacji `0.0.0.0/0` External Subnet (`l3extSubnetP`)',
          detail: 'Oznaczenie `0.0.0.0/0` flagą `External Subnets for External EPG` (`import-security`) w `EXTEPG-CORP-WAN` jest bezpieczne *tylko* lokalnie w VRF; połączenie z `shared-security` lub nakładanie się prefiksów przez **Longest Prefix Match (`LPM`)** przejmuje `pcTag` ruchu wewnętrznego!'
        },
        {
          term: 'Kontrolowany jednokierunkowy eksport telemetrii OT (`VRF-OT` -> `VRF-PROD`)',
          detail: 'Zamiast łączyć `VRF-OT` i `VRF-PROD`, `EPG-OT-COLLECTOR` (`/32` `shared` `fvSubnet` `10.30.1.50/32` pod EPG) wysyła jednokierunkowo `TCP/9092` (Kafka/telemetria) kontraktem `global` `CON-OT-TO-ERP` (`stateful: yes`) do `EPG-APP` bez wystawiania podsieci hal produkcyjnych.'
        },
        {
          term: 'Egzekwowanie RBAC Security Domains (`aaaDomain`)',
          detail: 'Przypisz `TEN-DEVELOPMENT` do `SEC-DOM-DEV`, a `TEN-OT-MONITORING` do `SEC-DOM-OT`, aby inżynierowie Dev nie mogli podglądać ani modyfikować obiektów `VRF-PROD`, `VRF-OT` czy `TEN-SHARED`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Topologia izolacji Prod, Dev oraz przemysłowego monitoringu OT EuroForge',
          detail:
            'Zabezpieczenia Multi-Tenant w `DC-ALPHA` (`Pod 1`):\n```\n[TEN-DEVELOPMENT]          [TEN-PRODUCTION]                 [TEN-OT-MONITORING]\n VRF-DEV (Enforced)         VRF-PROD (Enforced)              VRF-OT (Enforced)\n BD-DEV-201 (10.201.1/24)   BD-ERP-104 (10.104.1/24)         BD-OT-301 (10.30.1/24)\n   |                          ^   |                            |\n   X (ZERO Path/Contract!)    |   +-- CON-SHARED-DNS-AD -------+--> [TEN-SHARED: 10.90.0.53/88]\n                              |                                |\n                              +--- CON-OT-TO-ERP (TCP/9092) ---+ (Per-EPG /32 shared only!)\n```'
        },
        {
          title: 'Dlaczego `0.0.0.0/0` `import-security` w Shared Services psuje klasyfikację',
          detail: 'W sprzęcie ACI pakiety z L3Out (`L3OUT-WAN-BGP`) klasyfikują się do `pcTag` External EPG przez **Longest Prefix Match (`LPM`)**. Gdy `EXTEPG-CORP-WAN` ma `0.0.0.0/0` z `import-security` + `shared-security` w usłudze wspólnej lub brakuje `shared` na wewnętrznym BD, ruch wewnętrzny może zostać błędnie sklasyfikowany jako `EXTEPG` `0.0.0.0/0`!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj przypisania RBAC `aaaDomain`, potwierdź rozłączność podsieci w `VRF-PROD` (`10.101..104`), `VRF-DEV` (`10.201`), `VRF-OT` (`10.30`) i `VRF-SHARED` (`10.90`) oraz ogranicz `EXTEPG-CORP-WAN` do dokładnych bloków WAN (`172.16.0.0/12`). Ryzyko operacyjne: dodanie `shared-security` do `0.0.0.0/0` na L3Out lub użycie `vzAny` w `VRF-OT` natychmiast narusza segmentację OT modelu Purdue.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: utwórz eksport JSON `TEN-OT-MONITORING` i `L3OUT-WAN-BGP` `l3extInstP` przed modyfikacją `CON-OT-TO-ERP` lub `l3extSubnetP`. W razie błędu telemetrii OT lub przejęcia klasyfikacji WAN natychmiast odepnij `CON-OT-TO-ERP` (`fvRsConsIf`) albo zawęź `l3extSubnetP` do poprzednich prefiksów.'
        }
      ],
      cliTitles: [
        'Audyt izolacji Multi-Tenant VRF, domen RBAC i L3Out External Subnets na APIC (Simulated evidence)',
        'Weryfikacja ścisłej separacji tras i Zoning między VRF-DEV, VRF-PROD i VRF-OT na Node 115 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` wykazuje osobne domeny bezpieczeństwa `aaaDomainRef` per dzierżawca, `enforced` VRF dla Prod/Dev/OT oraz dokładny prefiks `172.16.0.0/12` w `l3extSubnet`; na `Node 115` `show ip route` potwierdza zero tras `VRF-PROD` w `VRF-DEV` i jedynie `/32` host telemetrii `10.30.1.50/32` dla `CON-OT-TO-ERP`.',
      comparisonTable: {
        title: 'Typowe pułapki izolacji multi-tenant i zabezpieczenia EuroForge',
        headers: ['Pułapka polityki', 'Mechanizm awarii / naruszenia bezpieczeństwa', 'Zabezpieczenie EuroForge'],
        rows: [
          ['Domyślny VRF `common:default`', 'BD Dev i Prod przypadkowo trafiają do jednego VRF', 'Obowiązkowy jawny `fvRsCtx` na `VRF-DEV`/`VRF-PROD`/`VRF-OT`'],
          ['`0.0.0.0/0` `shared-security` L3Out', 'LPM przeklasyfikowuje ruch wewnętrzny jako `EXTEPG`', 'Nigdy nie ustawiać `shared-security` na `0.0.0.0/0`; tylko dokładne prefiksy'],
          ['`vzAny` + L3Out w tym samym VRF', 'Zewnętrzny WAN EPG dziedziczy wewnętrzne kontrakty `vzAny`', 'Przypisywać `CON-OT-TO-ERP` / `CON-SHARED-DNS-AD` per EPG, nie `vzAny`'],
          ['Szerokie `shared` na poziomie OT BD', 'Wystawia całą sieć `/24` OT do IT VRF', 'Umieszczać `shared` `/32` `fvSubnet` wyłącznie pod `EPG-OT-COLLECTOR`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po dodaniu 0.0.0.0/0 (import-security, shared-security) na EXTEPG-CORP-WAN wewnętrzne przepływy Shared Services nieoczekiwanie trafiają na reguły WAN',
          causes: [
            'W klasyfikacji wspólnych L3Out prefiks `0.0.0.0/0` z `shared-security` dopasowuje każdy ruch pozbawiony bardziej szczegółowego wpisu `shared` LPM w docelowym VRF, podmieniając źródłowy `pcTag` na `EXTEPG-CORP-WAN`.'
          ],
          resolution: [
            'Usuń `shared-security` z `0.0.0.0/0` pod `EXTEPG-CORP-WAN`; pozostaw `0.0.0.0/0` wyłącznie dla lokalnego `import-security` lub wymień dokładne zewnętrzne prefiksy.'
          ]
        },
        {
          symptom: 'Programista TEN-DEVELOPMENT widzi podsieci BD TEN-PRODUCTION w APIC GUI mimo oddzielnych VRF',
          causes: [
            'Konto lub grupa AAA programisty została przypisana do domeny bezpieczeństwa `all` zamiast `SEC-DOM-DEV` (wyłącznie `TEN-DEVELOPMENT`).'
          ],
          resolution: [
            'Sprawdź `moquery -c aaaDomainRef` i ogranicz rolę programisty wyłącznie do `SEC-DOM-DEV` (`TEN-DEVELOPMENT`) bez widoczności `TEN-PRODUCTION` i `TEN-OT-MONITORING`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `0.0.0.0/0` pod zewnętrznym EPG L3Out (`l3extInstP`) może wywołać nieoczekiwane blokady lub przejęcia polityki w połączeniu z Shared Services?',
          a: 'B1-B2: ACI klasyfikuje ruch L3Out według Longest Prefix Match (`LPM`), więc `0.0.0.0/0` z `shared-security` może przypadkowo objąć prefiksy wewnętrzne lub między-VRF bez dokładniejszej reguły i nadać im `pcTag` zewnętrznego EPG. Szczegóły Senior: Gdy `EXTEPG-CORP-WAN` ma jednocześnie `import-security` i `shared-security` na `0.0.0.0/0`, każdy pakiet we wspólnym VRF niepokryty dokładnym wpisem `/24` `shared` wpada w `pcTag` `EXTEPG-CORP-WAN`, psując `CON-SHARED-DNS-AD` lub izolację `VRF-OT`. Zawsze ograniczaj `shared-security` do konkretnych bloków WAN (`172.16.0.0/12`). Pytanie uzupełniające: Która flaga `l3extSubnet` steruje importem tras, a która klasyfikacją `pcTag`? `import-rtctrl` kontroluje import BGP/OSPF, a `import-security` klasyfikację `pcTag`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak pozwolić EuroForge `TEN-OT-MONITORING` (`VRF-OT`) na wysyłkę telemetrii Kafka do `TEN-PRODUCTION` (`EPG-APP`) bez wystawiania całej przemysłowej sieci OT?',
          a: 'B1-B2: Przekaż przez wyciek tras wyłącznie `/32` IP dedykowanego kolektora OT za pomocą `fvSubnet` (`shared`) na poziomie EPG oraz jednokierunkowego stanowego kontraktu `global` (`TCP/9092`), zostawiając resztę `BD-OT-301` jako `private`. Szczegóły Senior: Utrzymując `BD-OT-301` (`10.30.1.1/24`) w trybie `private` i umieszczając `10.30.1.50/32` (`shared`) wprost pod `EPG-OT-COLLECTOR`, gwarantujemy, że `VRF-PROD` pozna tylko `10.30.1.50/32`, a `CON-OT-TO-ERP` (`stateful: yes`) dopuści wyłącznie ruch `EPG-OT-COLLECTOR` -> `EPG-APP` na `TCP/9092`. Pytanie uzupełniające: Czy w `VRF-OT` należy używać `vzAny`? Nigdy — wyłącznie jawne kontrakty na konkretne EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego oprócz separacji VRF między `TEN-DEVELOPMENT` a `TEN-PRODUCTION` konieczne jest rozdzielenie RBAC Security Domains (`aaaDomain`)?',
          a: 'B1-B2: VRF izolują trasowanie płaszczyzny danych w sprzęcie przełączników, natomiast RBAC Security Domains izolują uprawnienia do podglądu i edycji obiektów dzierżawców w płaszczyźnie sterowania APIC. Szczegóły Senior: Bez rozgraniczenia `aaaDomain` (`SEC-DOM-DEV` vs `SEC-DOM-PROD`) administrator Dev w domenie `all` mógłby utworzyć kontrakt `global` lub zmodyfikować `common`, tworząc pomost do `VRF-PROD`. Powiązanie `TEN-DEVELOPMENT` wyłącznie z `SEC-DOM-DEV` zamyka inżynierów Dev w obrębie `VRF-DEV` i `BD-DEV-201`. Pytanie uzupełniające: Do których wbudowanych dzierżawców admini Dev nigdy nie powinni mieć praw zapisu? `common`, `mgmt` i `infra`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Menedżer proponuje połączenie `TEN-PRODUCTION`, `TEN-DEVELOPMENT` i `TEN-OT-MONITORING` w jednego dzierżawcę z trzema VRF, aby „zmniejszyć liczbę obiektów”. Oceń kompromisy.',
          a: 'B1-B2: Trzy VRF w jednym dzierżawcy zachowują izolację L3 w płaszczyźnie danych, ale tracą czyste granice RBAC poziomu dzierżawcy, przejrzystość audytów oraz izolację kontraktów `tenant`-scope. Szczegóły Senior: Choć `VRF-PROD`, `VRF-DEV` i `VRF-OT` pozostaną odseparowane w TCAM leafów, wspólny `fvTenant` dzieli drzewo administracyjne, zwiększa ryzyko pomyłkowego wyboru `fvRsCtx` w GUI i miesza przemysłowe audyty OT z eksperymentami Dev. Osobne `fvTenant` zapewniają klarowną izolację organizacyjną i zgodnościową przy pomijalnym koszcie w MIT. Pytanie uzupełniające: Kiedy wiele VRF w jednym dzierżawcy ma sens? Gdy jedna jednostka biznesowa zarządza wieloma strefami (`VRF-CORP` + `VRF-DMZ` w `TEN-PRODUCTION`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt wielodostępnej izolacji Prod/Dev/OT i pułapek External Subnet',
        objectives: [
          'Zweryfikować rozłączne tablice RIB w `VRF-PROD`, `VRF-DEV` oraz `VRF-OT`.',
          'Zastąpić antywzorce `0.0.0.0/0` `shared-security` i `vzAny` precyzyjnym wyciekiem `/32` pod EPG oraz jawnymi kontraktami.'
        ],
        steps: [
          'Odpytaj `l3extSubnet`, `aaaDomainRef` i `fvCtx` przez `moquery` na `APIC-ALPHA-01`.',
          'Sprawdź `show ip route` we wszystkich trzech VRF na `Node 115`, potwierdzając brak niepożądanego wycieku.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. aci5d3-ten-object-dependency-troubleshooting
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ten-object-dependency-troubleshooting',
    {
      title: 'Діагностика пропущених підмереж, хибних звʼязків BD->VRF, дропів limitIpLearnToSubnet і неправильно налаштованих Shared Scopes',
      designBrief:
        'Діагностуйте та усувайте збої залежностей Tenant/VRF/BD/EPG у EuroForge DC-ALPHA за допомогою системного аналізу APIC moquery, faultInst, таблиць Leaf EPM, RIB та TCAM zoning-rule.',
      overview:
        'Навіть коли ланцюжок Fabric Access Policy (`SWP` -> `IPG` -> `AEP` -> `Domain` -> `VLAN Pool`) на 100% справний і порти в стані `up/up`, помилки обʼєктів рівня тенанта непомітно блокують продакшн-трафік: **BD привʼязаний до хибного VRF (`fvRsCtx`)**, **відсутня `fvSubnet` або `unicastRoute=no`**, **`limitIpLearnToSubnet=yes` відкидає легітимні вторинні VIP**, **одностороння область `shared`** чи **відсутній `fvRsBDToOut`**. Системна перевірка від APIC до ASIC скорочує час усунення збоїв із годин до хвилин.',
      keyConcepts: [
        {
          term: 'Крок 1 — Перевірка ланцюжка обʼєктів `fvAEPg` -> `fvBD` -> `fvCtx` (`moquery`)',
          detail: 'Переконайтеся, що `fvRsBd` вказує на потрібний BD (`BD-WEB-101`), а `fvRsCtx` — на правильний VRF (`VRF-PROD` — ніколи `common:default`!). Хибний `fvRsCtx` компілює BD у чужий апаратний VNID VRF.'
        },
        {
          term: 'Крок 2 — Перевірка `fvSubnet`, `unicastRoute` і `limitIpLearnToSubnet`',
          detail: 'Перегляньте `moquery -c fvSubnet` і `show ip interface brief vrf <tenant>:<vrf>` на leaf. Якщо MAC хоста є (`show endpoint`), а IP відсутній, перевірте `limitIpLearnToSubnet` (`show system internal epm counters`) або `unicastRoute`.'
        },
        {
          term: 'Крок 3 — Перевірка `fvRsBDToOut` і симетричних областей `shared`',
          detail: 'Зовнішній доступ вимагає `scope: public` + `fvRsBDToOut` + контракт `EXTEPG`; між-VRF звʼязність вимагає `global`-контракту + `shared` з **обох** боків — перевіряється через `show ip route vrf ...` на Border Leaf.'
        },
        {
          term: 'Крок 4 — Перевірка апаратного `zoning-rule` і лічильників дропів (`ELAM` / `actrl`)',
          detail: 'Коли маршрути й кінцеві точки коректні, `show zoning-rule scope <vrf-vnid>` та `show system internal policy-mgr stats` виявляють неявні дропи TCAM (`deny` через невідповідність `pcTag` чи відсутність контракту).'
        }
      ],
      architectureDetails: [
        {
          title: 'Системне дерево рішень діагностики від тенанта до Leaf ASIC',
          detail:
            'Порядок перевірки APIC + Nexus 9000 Leaf у EuroForge:\n```\n[Symptom: No Reachability (Port is UP, VLAN in show vlan extended)]\n  |-> 1. EPG->BD->VRF?   : moquery fvRsBd & fvRsCtx (Check != common:default!)\n  |-> 2. Gateway / IP?   : show ip int brief vrf ... & show endpoint ip <IP>\n  |     (MAC only, no IP -> check unicastRoute=yes or limitIpLearnToSubnet drop!)\n  |-> 3. Route / Leak?   : show ip route vrf <VRF> (Check public+fvRsBDToOut or both-sides shared)\n  |-> 4. TCAM Permit?    : show zoning-rule scope <VRF-VNID> (Verify src/dst pcTag + port)\n```'
        },
        {
          title: 'Зіставлення кодів `faultInst` із «тихими» логічними помилками',
          detail: 'На відміну від зламаних Access Policy (які піднімають явні помилки `F0467`/`F0469`), низка тенантних помилок — як-от `fvRsCtx` на `common:default`, пропуск `shared` на споживачі або ігнорування VIP через `limitIpLearnToSubnet` — **не генерують ЖОДНОГО fault на APIC**, бо синтаксично коректні! Саме тому leaf CLI є незамінним.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: завжди спершу виконуйте безпечну діагностику лише для читання (`moquery`, `show endpoint`, `show ip route`, `show zoning-rule`) перед редагуванням `fvRsCtx`, `fvSubnet` чи `limitIpLearnToSubnet` у продакшні. Операційний ризик: зміна `fvRsCtx` на активному BD скидає всі кінцеві точки, змінює VNID/GIPo і спричиняє переривання сервісу; глобальне вимкнення `limitIpLearnToSubnet` відкриває EPM для засмічення нелегітимними IP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: експортуйте JSON `fvBD` / `fvAEPg` / `vzBrCP` перед внесенням виправлень. Якщо додавання `shared` чи зміна `fvRsCtx` викличуть небажану перебудову маршрутів на `ALPHA-BL-105/106`, негайно відправте збережений JSON назад на APIC для відновлення вихідного стану.'
        }
      ],
      cliTitles: [
        'Повний аудит залежностей тенанта та помилок faultInst на APIC через moquery (Simulated evidence)',
        'Діагностика EPM, маршрутів VRF і TCAM Zoning на Leaf Node 111 / 115 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує коректний `fvRsCtx -> VRF-PROD`, області `fvSubnet`, `fvRsBDToOut -> L3OUT-WAN-BGP` і нуль `faultInst`; вивід на `Node 111`/`115` підтверджує вивчення IP+MAC без дропів ліміту підмережі, наявні маршрути VRF і відповідні `permit` правила `zoning-rule`.',
      comparisonTable: {
        title: 'Симптоми помилок обʼєктів тенанта проти першопричини й команди перевірки',
        headers: ['Симптом', 'Найімовірніша помилка в тенанті', 'Вирішальна команда перевірки'],
        rows: [
          ['MAC вивчено, IP відсутній в EPM', '`unicastRoute=no` АБО дроп `limitIpLearnToSubnet=yes`', '`show system internal epm counters` / `moquery -c fvBD`'],
          ['Немає SVI на leaf; немає маршрутизації між BD', 'Хибний `fvRsCtx` (`common:default`) або немає `fvSubnet`', '`moquery -c fvRsCtx` + `show ip int brief vrf ...`'],
          ['Префікс public BD відсутній у WAN BGP', 'Відсутній `fvRsBDToOut` або контракт `EXTEPG`', '`moquery -c fvRsBDToOut` + `show bgp ipv4 unicast vrf ...`'],
          ['Витік маршруту видно у VRF A, відповіді падають у VRF B', 'Односторонній `shared` на `fvSubnet`', '`show ip route vrf ...` в ОБОХ VRF'],
          ['Маршрути й EP валідні, але пакети губляться', 'Відсутній/однобічний `vzBrCP` або `enforced` deny', '`show zoning-rule scope <vrf-vnid>` на leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий BD-ANALYTICS-108 не маршрутизується до BD-APP-102 всередині TEN-PRODUCTION попри валідний контракт між їхніми EPG',
          causes: [
            'Звʼязок `fvRsCtx` у `BD-ANALYTICS-108` залишився вказаним на `common:default` замість `TEN-PRODUCTION:VRF-PROD`.',
            'Оскільки обидва BD опинилися в різних VRF без `global` + `shared` витоку, `VRF-PROD` не має маршруту до `BD-ANALYTICS-108`.'
          ],
          resolution: [
            'Виконайте `moquery -d uni/tn-TEN-PRODUCTION/BD-BD-ANALYTICS-108/rsctx` і переведіть `tnFvCtxName` на `VRF-PROD` у планове вікно.',
            'Переконайтеся, що `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` відображає SVI `BD-ANALYTICS-108`.'
          ]
        },
        {
          symptom: 'VIP бази даних 10.103.5.50 у BD-DB-103 відповідає на ARP локально на Node 111, але віддалені leaf не можуть до нього маршрутизуватися',
          causes: [
            'На `BD-DB-103` було оголошено лише `10.103.1.1/24` як `fvSubnet`, а `limitIpLearnToSubnet: yes` заблокував вивчення `10.103.5.50` в EPM `Node 111` та реєстрацію у Spine COOP.'
          ],
          resolution: [
            'Підтвердьте лічильники дропів поза підмережею через `show system internal epm counters` на `Node 111`, а потім додайте `10.103.5.1/24` (або `no-default-gateway`) до `fvSubnet` під `BD-DB-103`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому серйозна помилка в тенанті (на кшталт хибного `fvRsCtx` чи одностороннього `shared` subnet) може повністю зупинити трафік при 100% здоровʼї й нулі fault-ів на APIC?',
          a: 'B1-B2: Fault-и APIC повідомляють про розірвані посилання чи апаратні збої, а не про помилки логічного задуму — привʼязка BD до `common:default` або пропуск `shared` в одному VRF синтаксично валідні, тому APIC не піднімає тривоги. Деталі Senior: APIC перевіряє цілісність схеми MIT, тоді як маршрутні помилки (`BD-ANALYTICS-108` у `common:default` замість `VRF-PROD`) або тихі дропи EPM (`limitIpLearnToSubnet=yes` на `10.103.5.50`) видно лише при зіставленні `moquery` із командами на leaf: `show ip route`, `show endpoint` і `show system internal epm counters`. Уточнення: Як виявляти такі «тихі» помилки до впровадження? Автоматичні CI/CD перевірки `fvRsCtx`, `fvSubnet` та `fvRsBDToOut` перед деплоєм.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо `show endpoint` на Node 111 показує MAC-адресу сервера в BD-WEB-101, чому може бути відсутня його IP-адреса?',
          a: 'B1-B2: Або на Bridge Domain вимкнено `Unicast Routing` (`unicastRoute=no`), або `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`) відкинув IP, бо він виходить за межі `fvSubnet` цього BD. Деталі Senior: Спершу перевірте `unicastRoute` у `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'`. Якщо `unicastRoute=yes`, перевірте `show system internal epm counters` на `Node 111` щодо лічильників `out-of-subnet` і звірте IP хоста з `fvSubnet` (`10.101.1.0/24`). Тихі хости без вихідного ARP/IP також показують лише MAC до першого ARP/пакета. Уточнення: Чи зможе хост із самим MAC пінгувати Anycast Gateway? Так, щойно надішле ARP/IP у межах оголошеного `fvSubnet` (при `unicastRoute=yes`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Опишіть ваш 60-секундний алгоритм діагностики, коли `EPG-WEB` (10.101.1.10 на Node 113) не може дістатися до `EPG-DB` (10.103.1.20 на Node 111) на щойно доданому порту.',
          a: 'B1-B2: Послідовно перевірте чотири рівні: (1) привʼязку Access/EPG (`show vlan extended`), (2) вивчення EPM IP/MAC (`show endpoint`), (3) маршрутизацію VRF (`show ip route` і `fvRsCtx`) та (4) TCAM-контракти (`show zoning-rule`). Деталі Senior: На `Node 113` і `Node 111` виконайте `show endpoint ip 10.101.1.10` та `10.103.1.20`, щоб підтвердити коректні `sclass` і VNID `VRF-PROD`; перевірте `show ip route vrf TEN-PRODUCTION:VRF-PROD` на наявність обох `/24`; і виконайте `show zoning-rule scope <vrf-vnid>` за їхніми `pcTag`, знайшовши точний рівень відмови менш ніж за хвилину. Уточнення: Який інструмент підтвердить апаратний дроп TCAM на вхідному leaf ASIC? `ELAM` (`elam assistant`) на вхідному CloudScale leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться в робочій мережі, якщо змінити `fvRsCtx` (привʼязку до VRF) на живому Bridge Domain із продакшн-трафіком?',
          a: 'B1-B2: Перенаправлення Bridge Domain в інший VRF скидає його кінцеві точки, перепрограмує апаратні VNID/SVI на всіх задіяних leaf і спричиняє коротке переривання трафіку. Деталі Senior: Зміна `fvRsCtx` переносить `BD-WEB-101` з усіма його `fvSubnet` і EPG з одного апаратного VRF `scope` в інший — видаляючи старі Anycast SVI, записи Spine COOP, `zoning-rule` TCAM і експорт L3Out (`fvRsBDToOut`) перед створенням у новому VRF. Завжди виконуйте це у вікно обслуговування після знімка `configExportP`. Уточнення: Чи можна запобігти випадковій зміні в IaC? Так — позначати `fvRsCtx` як незмінний параметр у Terraform/Ansible.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Наскрізна діагностика та виправлення залежностей обʼєктів тенанта',
        objectives: [
          'Системно знаходити тихі логічні помилки тенанта, які не створюють fault-ів APIC.',
          'Зіставляти логічні залежності `moquery` з `show endpoint`, `show ip route` та `show zoning-rule` на `Node 111`/`115`.'
        ],
        steps: [
          'Проведіть аудит `fvRsCtx`, `fvSubnet` і `fvRsBDToOut` у `TEN-PRODUCTION` за допомогою `moquery`.',
          'Перевірте `show system internal epm counters`, `show ip route` і `show zoning-rule` на `Node 111` і `Node 115`.'
        ]
      }
    },
    {
      title: 'Diagnostyka brakujących podsieci, błędnych powiązań BD->VRF, odrzuceń limitIpLearnToSubnet i źle zrozumianych zakresów Shared',
      designBrief:
        'Diagnozuj i usuwaj awarie zależności Tenant/VRF/BD/EPG w EuroForge DC-ALPHA przy użyciu systematycznego przeglądu APIC moquery, faultInst, tablic Leaf EPM, RIB oraz TCAM zoning-rule.',
      overview:
        'Nawet gdy łańcuch Fabric Access Policy (`SWP` -> `IPG` -> `AEP` -> `Domain` -> `VLAN Pool`) działa w 100%, a porty są `up/up`, pomyłki w obiektach dzierżawcy po cichu zatrzymują ruch produkcyjny: **BD podpięty pod błędny VRF (`fvRsCtx`)**, **brak `fvSubnet` lub `unicastRoute=no`**, **`limitIpLearnToSubnet=yes` odrzucający prawidłowe wtórne VIP**, **jednostronny zakres `shared`** czy **brakujący `fvRsBDToOut`**. Systematyczna analiza od APIC do ASIC skraca czas naprawy z godzin do minut.',
      keyConcepts: [
        {
          term: 'Krok 1 — Weryfikacja łańcucha obiektów `fvAEPg` -> `fvBD` -> `fvCtx` (`moquery`)',
          detail: 'Potwierdź, że `fvRsBd` wskazuje właściwy BD (`BD-WEB-101`), a `fvRsCtx` właściwy VRF (`VRF-PROD` — nigdy `common:default`!). Błędny `fvRsCtx` kompiluje BD do obcego sprzętowego VNID VRF.'
        },
        {
          term: 'Krok 2 — Weryfikacja obecności `fvSubnet`, `unicastRoute` i `limitIpLearnToSubnet`',
          detail: 'Sprawdź `moquery -c fvSubnet` oraz `show ip interface brief vrf <tenant>:<vrf>` na leafie. Jeśli MAC hosta istnieje (`show endpoint`), ale brakuje IP, zweryfikuj `limitIpLearnToSubnet` (`show system internal epm counters`) lub `unicastRoute`.'
        },
        {
          term: 'Krok 3 — Weryfikacja `fvRsBDToOut` oraz symetrii zakresów `shared`',
          detail: 'Łączność zewnętrzna wymaga `scope: public` + `fvRsBDToOut` + kontraktu `EXTEPG`; łączność między VRF wymaga kontraktu `global` + `shared` po **obu** stronach — weryfikuj przez `show ip route vrf ...` na Border Leafach.'
        },
        {
          term: 'Krok 4 — Weryfikacja sprzętowych `zoning-rule` i liczników odrzuceń (`ELAM` / `actrl`)',
          detail: 'Gdy trasy i punkty końcowe wyglądają poprawnie, `show zoning-rule scope <vrf-vnid>` i `show system internal policy-mgr stats` ujawniają domyślne odrzucenia TCAM (`deny` z powodu niezgodności `pcTag` lub braku kontraktu).'
        }
      ],
      architectureDetails: [
        {
          title: 'Systematyczne drzewo decyzyjne diagnostyki od dzierżawcy do Leaf ASIC',
          detail:
            'Przepływ diagnostyczny APIC + Nexus 9000 Leaf w EuroForge:\n```\n[Symptom: No Reachability (Port is UP, VLAN in show vlan extended)]\n  |-> 1. EPG->BD->VRF?   : moquery fvRsBd & fvRsCtx (Check != common:default!)\n  |-> 2. Gateway / IP?   : show ip int brief vrf ... & show endpoint ip <IP>\n  |     (MAC only, no IP -> check unicastRoute=yes or limitIpLearnToSubnet drop!)\n  |-> 3. Route / Leak?   : show ip route vrf <VRF> (Check public+fvRsBDToOut or both-sides shared)\n  |-> 4. TCAM Permit?    : show zoning-rule scope <VRF-VNID> (Verify src/dst pcTag + port)\n```'
        },
        {
          title: 'Korelacja kodów `faultInst` z „cichymi” błędami logicznymi',
          detail: 'W przeciwieństwie do uszkodzonych Access Policy (zgłaszających czytelne błędy `F0467`/`F0469`), wiele pomyłek na poziomie dzierżawcy — jak wskazanie `fvRsCtx` na `common:default`, brak `shared` u konsumenta czy odrzucenie VIP przez `limitIpLearnToSubnet` — **generuje ZERO alarmów na APIC**, gdyż składniowo jest poprawne! Dlatego CLI leafa jest niezbędne.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zawsze wykonuj bezinwazyjną diagnostykę tylko do odczytu (`moquery`, `show endpoint`, `show ip route`, `show zoning-rule`) przed zmianą `fvRsCtx`, `fvSubnet` czy `limitIpLearnToSubnet` na produkcji. Ryzyko operacyjne: zmiana `fvRsCtx` na działającym BD resetuje punkty końcowe, zmienia VNID/GIPo i powoduje chwilową przerwę; wyłączenie `limitIpLearnToSubnet` otwiera EPM na obce adresy IP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: wyeksportuj JSON `fvBD` / `fvAEPg` / `vzBrCP` przed wdrożeniem poprawki. Jeśli dodanie flagi `shared` lub zmiana `fvRsCtx` wywoła nieoczekiwane przeliczenie tras na `ALPHA-BL-105/106`, natychmiast wgraj poprzedni JSON z powrotem do APIC.'
        }
      ],
      cliTitles: [
        'Pełny audyt zależności dzierżawcy i błędów faultInst na APIC przez moquery (Simulated evidence)',
        'Diagnostyka EPM, tablic tras VRF i TCAM Zoning na Leaf Node 111 / 115 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza nieprzerwany `fvRsCtx -> VRF-PROD`, zakresy `fvSubnet`, `fvRsBDToOut -> L3OUT-WAN-BGP` i zero `faultInst`; wyniki na `Node 111`/`115` weryfikują naukę IP+MAC bez odrzuceń limitu podsieci, oczekiwane trasy VRF oraz pasujące reguły `permit` w `zoning-rule`.',
      comparisonTable: {
        title: 'Objawy błędów obiektów dzierżawcy vs przyczyna źródłowa i komenda weryfikacyjna',
        headers: ['Obserwowany objaw', 'Najczęstszy błąd konfiguracji dzierżawcy', 'Rozstrzygająca komenda weryfikacyjna'],
        rows: [
          ['MAC poznany, brak IP w EPM', '`unicastRoute=no` LUB odrzucenie `limitIpLearnToSubnet=yes`', '`show system internal epm counters` / `moquery -c fvBD`'],
          ['Brak SVI na leafie; brak trasowania między BD', 'Błędny `fvRsCtx` (`common:default`) lub brak `fvSubnet`', '`moquery -c fvRsCtx` + `show ip int brief vrf ...`'],
          ['Prefiks public BD nieobecny w WAN BGP', 'Brak `fvRsBDToOut` lub brak kontraktu `EXTEPG`', '`moquery -c fvRsBDToOut` + `show bgp ipv4 unicast vrf ...`'],
          ['Trasa z wycieku widoczna w VRF A, odpowiedzi giną w VRF B', 'Jednostronna flaga `shared` na `fvSubnet`', '`show ip route vrf ...` w OBU VRF'],
          ['Trasy i EP poprawne, pakiety nadal giną', 'Brak/jednokierunkowy `vzBrCP` lub `enforced` deny', '`show zoning-rule scope <vrf-vnid>` na leafie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo wdrożony BD-ANALYTICS-108 nie trasuje do BD-APP-102 w TEN-PRODUCTION mimo poprawnego kontraktu między ich EPG',
          causes: [
            'Relacja `fvRsCtx` dla `BD-ANALYTICS-108` pozostała ustawiona na `common:default` zamiast `TEN-PRODUCTION:VRF-PROD`.',
            'Ponieważ oba BD znajdują się w różnych VRF bez wycieku `global` + `shared`, `VRF-PROD` nie ma trasy do `BD-ANALYTICS-108`.'
          ],
          resolution: [
            'Uruchom `moquery -d uni/tn-TEN-PRODUCTION/BD-BD-ANALYTICS-108/rsctx` i przełącz `tnFvCtxName` na `VRF-PROD` w oknie serwisowym.',
            'Potwierdź, że `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` wyświetla SVI `BD-ANALYTICS-108`.'
          ]
        },
        {
          symptom: 'VIP bazy danych 10.103.5.50 wewnątrz BD-DB-103 odpowiada na ARP lokalnie na Node 111, ale zdalne leafy nie mogą do niego trasować',
          causes: [
            'Na `BD-DB-103` zadeklarowano wyłącznie `10.103.1.1/24` jako `fvSubnet`, a `limitIpLearnToSubnet: yes` zablokował naukę `10.103.5.50` w EPM `Node 111` i rejestrację w Spine COOP.'
          ],
          resolution: [
            'Potwierdź odrzucenia spoza podsieci przez `show system internal epm counters` na `Node 111`, a następnie dodaj `10.103.5.1/24` (lub `no-default-gateway`) jako `fvSubnet` pod `BD-DB-103`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego poważny błąd konfiguracji dzierżawcy (jak błędny `fvRsCtx` lub jednostronny `shared` subnet) może zatrzymać ruch produkcyjny przy 100% zdrowia i zerowej liczbie błędów w APIC?',
          a: 'B1-B2: Błędy APIC zgłaszają przerwane referencje lub usterki sprzętowe, a nie pomyłki intencji logicznej — wskazanie `common:default` lub pominięcie `shared` w jednym VRF jest poprawne składniowo, więc APIC nie podnosi alarmu. Szczegóły Senior: APIC waliduje spójność schematu MIT, podczas gdy rozbieżności trasowania (`BD-ANALYTICS-108` w `common:default` zamiast `VRF-PROD`) lub ciche odrzucenia EPM (`limitIpLearnToSubnet=yes` ignorujące `10.103.5.50`) ujawniają się dopiero przy zestawieniu `moquery` z poleceniami leafa: `show ip route`, `show endpoint` i `show system internal epm counters`. Pytanie uzupełniające: Jak wyłapywać takie ciche błędy przed wdrożeniem? Automatycznymi testami CI/CD sprawdzającymi `fvRsCtx`, zakresy `fvSubnet` i `fvRsBDToOut`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli `show endpoint` na Node 111 wyświetla adres MAC serwera w BD-WEB-101, dlaczego może brakować jego adresu IP?',
          a: 'B1-B2: Albo na Bridge Domain wyłączono `Unicast Routing` (`unicastRoute=no`), albo `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`) odrzucił IP, bo leży poza `fvSubnet` tego BD. Szczegóły Senior: Najpierw sprawdź `unicastRoute` przez `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'`. Gdy `unicastRoute=yes`, zweryfikuj `show system internal epm counters` na `Node 111` pod kątem liczników `out-of-subnet` i porównaj IP hosta z `fvSubnet` (`10.101.1.0/24`). Ciche hosty bez wysłanego ARP/IP również pokazują wyłącznie MAC do pierwszego pakietu. Pytanie uzupełniające: Czy host z samym wpisem MAC spinguje Anycast Gateway? Tak, natychmiast po wysłaniu ARP/IP w ramach zadeklarowanego `fvSubnet` (przy `unicastRoute=yes`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Przedstaw swój 60-sekundowy schemat diagnostyki, gdy `EPG-WEB` (10.101.1.10 na Node 113) nie osiąga `EPG-DB` (10.103.1.20 na Node 111) na świeżo dodanym porcie.',
          a: 'B1-B2: Sprawdź kolejno cztery warstwy: (1) powiązanie Access/EPG (`show vlan extended`), (2) naukę EPM IP/MAC (`show endpoint`), (3) trasowanie VRF (`show ip route` i `fvRsCtx`) oraz (4) kontrakty TCAM (`show zoning-rule`). Szczegóły Senior: Na `Node 113` i `Node 111` uruchom `show endpoint ip 10.101.1.10` i `10.103.1.20`, potwierdzając poprawne `sclass` i VNID `VRF-PROD`; sprawdź obie podsieci `/24` w `show ip route vrf TEN-PRODUCTION:VRF-PROD`; następnie odpytaj `show zoning-rule scope <vrf-vnid>` po ich `pcTag`, namierzając dokładną warstwę blokady w minutę. Pytanie uzupełniające: Jakie narzędzie potwierdzi sprzętowe odrzucenie TCAM w wejściowym układzie ASIC leafa? `ELAM` (`elam assistant`) na wejściowym przełączniku CloudScale.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się operacyjnie po zmianie `fvRsCtx` (powiązania z VRF) na działającym Bridge Domain przenoszącym ruch produkcyjny?',
          a: 'B1-B2: Przekierowanie Bridge Domain do innego VRF czyści jego punkty końcowe, przeprogramowuje sprzętowe powiązania VNID/SVI na leafach i powoduje krótką przerwę w ruchu. Szczegóły Senior: Zmiana `fvRsCtx` przenosi `BD-WEB-101` wraz ze wszystkimi `fvSubnet` i EPG z jednego sprzętowego `scope` VRF do drugiego — usuwając stare SVI Anycast, wpisy Spine COOP, reguły `zoning-rule` TCAM oraz eksport L3Out (`fvRsBDToOut`) przed odtworzeniem ich w nowym VRF. Zawsze planuj okno serwisowe i migawkę `configExportP`. Pytanie uzupełniające: Czy można zapobiec przypadkowej zmianie w IaC? Tak — traktując `fvRsCtx` jako parametr niezmienny (immutable) w Terraform/Ansible.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kompleksowa diagnostyka i naprawa zależności obiektów dzierżawcy',
        objectives: [
          'Systematycznie wykrywać ciche błędy logiczne dzierżawcy niewywołujące alarmów APIC.',
          'Korelować zależności `moquery` z `show endpoint`, `show ip route` oraz `show zoning-rule` na `Node 111`/`115`.'
        ],
        steps: [
          'Przeprowadź audyt `fvRsCtx`, `fvSubnet` i `fvRsBDToOut` w `TEN-PRODUCTION` za pomocą `moquery`.',
          'Sprawdź `show system internal epm counters`, `show ip route` oraz `show zoning-rule` na `Node 111` i `Node 115`.'
        ]
      }
    }
  );
})();
