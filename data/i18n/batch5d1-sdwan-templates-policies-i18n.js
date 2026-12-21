// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Subcategory: Configuration Groups, Templates & Centralized/Localized Policies (15 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, backticked identifiers, protocol names, RFCs, IP addresses & acronyms in English.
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
    'sdwan-templates-policies',
    {
      name: 'Configuration Groups, шаблони та централізовані й локальні політики',
      summary:
        'UX 2.0 Configuration Groups і Feature Profiles, міграція застарілих шаблонів, гігієна CSV, CLI Add-On, централізовані Control/Data Policy, списки політик, локальні route-maps, PBR/NAT, Cflowd і безпечний відкат.'
    },
    {
      name: 'Configuration Groups, szablony oraz polityki centralne i lokalne',
      summary:
        'UX 2.0 Configuration Groups i Feature Profiles, migracja starszych szablonów, higiena CSV, CLI Add-On, centralne Control/Data Policy, listy polityk, lokalne route-maps, PBR/NAT, Cflowd i bezpieczne wycofanie zmian.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-cfg-groups-feature-profiles
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cfg-groups-feature-profiles',
    {
      title: 'Архітектура Configuration Groups і Feature Profiles (UX 2.0) порівняно з попередніми шаблонами',
      designBrief:
        'Спроєктуйте модульні Configuration Groups у Cisco Catalyst SD-WAN Manager UX 2.0 з повторно використовуваними Feature Profiles (System, Transport, Service, Policy Object, CLI) та порівняйте масштабованість керування життєвим циклом із попередніми Feature/Device Templates.',
      overview:
        'Починаючи з Catalyst SD-WAN Manager 20.12+, **UX 2.0 Configuration Groups** замінюють жорсткі застарілі **Device Templates** модульною ієрархією на базі API, побудованою на **Feature Profiles** (System, Transport & Management, Service, Policy Object, Embedded Security та CLI). На відміну від попередніх шаблонів, які змушували команди клонувати цілі Device Templates через незначні відмінності інтерфейсів, Configuration Groups відокремлюють **набір функцій** від **значень змінних для конкретного сайту** і дозволяють незалежно використовувати профілі повторно між майданчиками.',
      keyConcepts: [
        {
          term: 'Модульні Feature Profiles проти монолітних Device Templates',
          detail:
            'У UX 2.0 один **System Profile** (NTP, SNMP, AAA, Banner) можна одночасно підключити до 10 різних Configuration Groups. Оновлення сервера NTP у цьому єдиному System Profile автоматично готує зміну для всіх пов’язаних груп — на відміну від застарілих шаблонів, де дублювання Device Templates лише множило розбіжності.'
        },
        {
          term: 'Топологія з покроковим процесом та архітектура Parcel',
          detail:
            'Кожен Feature Profile містить гранульовані об’єкти **parcels** (JSON-об’єкти, що коректно передаються через REST API `/v1/feature-profile/...`). Додавання опціонального VPN або підінтерфейсу більше не вимагає клонування всього сімейства шаблонів за умови грамотного проєктування із заповнювачами змінних або окремими Service Profiles.'
        },
        {
          term: 'Відповідність принципу API-First IaC (Terraform / Ansible)',
          detail:
            'Configuration Groups побудовані навколо **RESTful JSON-схем**, а не застарілих текстових блоків Feature Templates. Це суттєво спрощує конвеєри GitOps, автоматизоване порівняння змін перед комітом та усунення розбіжностей у CI/CD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Проєктування меж повторно використовуваних профілів',
          detail:
            'Розділяйте Feature Profiles за **частотою змін і зоною відповідальності**: Global System Profile (стандарти NOC/SecOps), Regional Transport Profile (моделі кольорів ISP/MPLS), Site-Type Service Profile (Small Branch / Large Campus / Hub) та Policy Object Profile (префікси/SLA/зони).'
        },
        {
          title: 'Обмеження UX 2.0 порівняно із застарілими Feature Templates',
          detail:
            'Перевіряйте паритет функцій для конкретного релізу (наприклад, специфічні старі модулі serial/voice або нестандартні блоки CLI), перш ніж переводити 100% маршрутизаторів на Configuration Groups. UX 2.0 підтримує виділений **CLI Profile** як тимчасовий резервний механізм для параметрів без підтримки в GUI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Один маршрутизатор SD-WAN Edge може керуватися **або** застарілим Device Template, **або** Configuration Group — ніколи обома одночасно. Оновлення спільного Feature Profile впливає на **кожну** Configuration Group, що посилається на нього, під час наступного розгортання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди перевіряйте **Change Validation / Config Diff** перед кожним розгортанням Configuration Group. Використовуйте **Config Group Versioning** у Manager або автоматизований експорт JSON через REST API у Git, щоб чисто відкотити невдале оновлення профілю.'
        }
      ],
      cliTitles: [
        'Перевірка згенерованої конфігурації UX 2.0 та синхронізації NETCONF (Simulated evidence)',
        'Структура REST API для UX 2.0 Configuration Group (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `GET /dataservice/v1/config-group` повертає модульні посилання на профілі з незалежними життєвими циклами; `show sdwan system status` підтверджує `vManaged: true` і синхронізований стан транзакції NETCONF.',
      troubleshooting: [
        {
          symptom: 'Незначна зміна спільного System Feature Profile несподівано готує правки для 400 непов’язаних маршрутизаторів філій',
          causes: [
            'На спільний профіль посилаються кілька Configuration Groups без розділення середовищ (Prod проти Pilot/Lab).'
          ],
          resolution: [
            'Підтримуйте окремі версії `PILOT` і `PROD` спільних Feature Profiles, перевіряйте зміни спочатку на пілотних майданчиках, а потім переносьте їх до груп `PROD`.'
          ]
        },
        {
          symptom: 'Розгортання завершується помилкою валідації транзакції NETCONF на IOS-XE Edge',
          causes: [
            'Невідповідність змінної, відсутність залежного parcel інтерфейсу/VRF або непідтримуваний синтаксис релізу IOS-XE для parcel у UX 2.0.'
          ],
          resolution: [
            'Перегляньте точний **Config Diff** і рядок помилки NETCONF у журналах завдань Manager; перевірте версію IOS-XE Edge за матрицею сумісності Manager 20.x.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування модульної ієрархії профілів UX 2.0',
        objectives: [
          'Розкласти підприємство з 3 архетипів (Branch, Campus, Hub) на повторно використовувані Feature Profiles',
          'Визначити права власності на контроль змін для кожного профілю'
        ],
        steps: [
          'Перелічіть точні Feature Profiles (`System`, `Transport`, `Service`, `Policy Object`) для Small Branch, Dual-WAN Branch і Dual-Edge DC Hub.',
          'Визначте, які профілі є глобально спільними, які — регіональними, а які — специфічними для архетипу.',
          'Задокументуйте робочий процес просування Pilot -> Wave 1 -> Prod із використанням версіонування Config Group.'
        ]
      },
      interviewQA: [
        {
          q: 'Яке найбільше експлуатаційне покращення дають UX 2.0 Configuration Groups порівняно із застарілими Device Templates?',
          a: 'B1-B2: Можна чисто повторно використовувати окремі будівельні блоки для різних типів маршрутизаторів замість клонування цілих шаблонів. Деталі Senior: Feature Profiles та JSON parcels відокремлюють спільні глобальні стандарти (System/AAA/SNMP) від транспортних і сервісних схем конкретних майданчиків та нативно поєднуються з автоматизацією REST API/GitOps — усуваючи розростання шаблонів.'
        },
        {
          q: 'Чому архітектори повинні розділяти Feature Profiles `PILOT` і `PROD` навіть усередині Configuration Groups?',
          a: 'B1-B2: Щоб тестування зміни випадково не застосувалося одночасно на всі робочі філії. Деталі Senior: Оскільки спільний Feature Profile поширює оновлення на кожну пов’язану Configuration Group під час розгортання, ізоляція середовищ (`PILOT` проти `PROD`) запобігає одночасному ураженню промислових вузлів агрегації через помилку в глобальному System або Policy Object профілі.'
        },
        {
          q: 'Чи може Catalyst SD-WAN Edge одночасно використовувати застарілий Device Template і UX 2.0 Configuration Group?',
          a: 'B1-B2: Ні, кожен маршрутизатор може керуватися лише однією моделлю одночасно. Деталі Senior: Manager забезпечує ексклюзивне володіння на рівні UUID пристрою. Під час поетапної міграції можна використовувати застарілі шаблони на старих майданчиках і Configuration Groups на нових у межах тієї самої фабрики, але ніколи не можна поєднувати обидва на одному Edge.'
        },
        {
          q: 'Що робити, якщо потрібний параметр IOS-XE відсутній у графічних parcels UX 2.0?',
          a: 'B1-B2: Його можна тимчасово винести в CLI Profile, доки не з’явиться нативна підтримка. Деталі Senior: Розглядайте CLI Profile як контрольований виняток з обліком у тікетах і коментарями в коді; після кожного оновлення Manager/IOS-XE переглядайте такі винятки, щоб повернути їх у нативні parcels для повної валідації та безпеки API-схеми.'
        }
      ]
    },
    {
      title: 'Architektura Configuration Groups i Feature Profiles (UX 2.0) na tle starszych szablonów',
      designBrief:
        'Zaprojektuj modułowe Configuration Groups w Cisco Catalyst SD-WAN Manager UX 2.0 z wielokrotnie używanymi Feature Profiles (System, Transport, Service, Policy Object, CLI) i porównaj skalowalność zarządzania cyklem życia ze starszymi Feature/Device Templates.',
      overview:
        'Począwszy od Catalyst SD-WAN Manager 20.12+, **UX 2.0 Configuration Groups** zastępują sztywne starsze **Device Templates** modułową hierarchią zorientowaną na API, opartą na **Feature Profiles** (System, Transport & Management, Service, Policy Object, Embedded Security oraz CLI). W przeciwieństwie do starszych szablonów — które zmuszały zespoły do klonowania całych Device Templates przy drobnych różnicach interfejsów — Configuration Groups rozdzielają **zestaw dostępnych funkcji** od **wartości zmiennych dla konkretnej lokalizacji** i umożliwiają niezależne ponowne użycie profili między oddziałami.',
      keyConcepts: [
        {
          term: 'Modułowe Feature Profiles kontra monolityczne Device Templates',
          detail:
            'W UX 2.0 jeden **System Profile** (NTP, SNMP, AAA, Banner) może być jednocześnie współdzielony przez 10 różnych Configuration Groups. Aktualizacja serwera NTP w tym jednym System Profile automatycznie przygotowuje zmianę dla każdej powiązanej grupy — w przeciwieństwie do starszych szablonów, gdzie duplikowanie Device Templates zwielokrotniało rozbieżności.'
        },
        {
          term: 'Topologia prowadzona procesem i architektura Parcel',
          detail:
            'Każdy Feature Profile zawiera granularne obiekty **parcels** (obiekty oparte na JSON, obsługiwane przejrzyście przez REST API `/v1/feature-profile/...`). Dodanie opcjonalnego VPN lub podinterfejsu nie wymaga już klonowania całej rodziny szablonów przy czystym projekcie z symbolami zmiennych lub osobnymi Service Profiles.'
        },
        {
          term: 'Zgodność z podejściem API-First IaC (Terraform / Ansible)',
          detail:
            'Configuration Groups zaprojektowano wokół **schematów RESTful JSON** zamiast starszych ciągów tekstowych Feature Templates. Zasadniczo upraszcza to potoki GitOps, automatyczne sprawdzanie różnic przed zatwierdzeniem oraz eliminowanie dryfu w CI/CD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Projektowanie granic profili wielokrotnego użytku',
          detail:
            'Dziel Feature Profiles według **tempa zmian i odpowiedzialności zespołów**: Global System Profile (standardy NOC/SecOps), Regional Transport Profile (modele kolorów ISP/MPLS), Site-Type Service Profile (Small Branch / Large Campus / Hub) oraz Policy Object Profile (prefiksy/SLA/strefy).'
        },
        {
          title: 'Ograniczenia UX 2.0 względem starszych Feature Templates',
          detail:
            'Zweryfikuj parytet funkcji dla docelowej wersji oprogramowania (np. niszowe starsze moduły serial/voice lub niestandardowe bloki CLI) przed przeniesieniem 100% routerów na Configuration Groups. UX 2.0 udostępnia dedykowany **CLI Profile** jako tymczasowe wyjście awaryjne dla nieobsługiwanych opcji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Pojedynczy router SD-WAN Edge może być zarządzany **albo** przez starszy Device Template, **albo** przez Configuration Group — nigdy przez oba naraz. Aktualizacja współdzielonego Feature Profile wpływa na **każdą** Configuration Group, która się do niego odwołuje przy kolejnym wdrożeniu.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przed każdym wdrożeniem Configuration Group sprawdzaj **Change Validation / Config Diff**. Wykorzystuj mechanizm **Config Group Versioning** w Manager lub automatyczny eksport JSON przez REST API do Git, aby czysto wycofać błędną aktualizację profilu.'
        }
      ],
      cliTitles: [
        'Inspekcja wygenerowanej konfiguracji UX 2.0 i synchronizacji NETCONF (Simulated evidence)',
        'Struktura REST API dla UX 2.0 Configuration Group (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `GET /dataservice/v1/config-group` zwraca modułowe odwołania do profili o niezależnych cyklach życia; `show sdwan system status` potwierdza `vManaged: true` oraz zsynchronizowany stan transakcji NETCONF.',
      troubleshooting: [
        {
          symptom: 'Drobna zmiana we współdzielonym System Feature Profile nieoczekiwanie przygotowuje edycje na 400 niepowiązanych routerach oddziałowych',
          causes: [
            'Do współdzielonego profilu odwołuje się wiele Configuration Groups bez separacji środowisk (Prod vs Pilot/Lab).'
          ],
          resolution: [
            'Utrzymuj osobne wersje `PILOT` i `PROD` współdzielonych Feature Profiles, waliduj zmiany najpierw w lokalizacjach pilotażowych, a następnie promuj je do grup `PROD`.'
          ]
        },
        {
          symptom: 'Wdrożenie kończy się błędem walidacji transakcji NETCONF na routerze IOS-XE Edge',
          causes: [
            'Niezgodność zmiennej, brakujący zależny parcel interfejsu/VRF lub nieobsługiwana składnia wersji IOS-XE dla danego parcel w UX 2.0.'
          ],
          resolution: [
            'Sprawdź dokładny **Config Diff** oraz wiersz błędu NETCONF w logach zadań Manager; zweryfikuj wersję IOS-XE Edge w macierzy zgodności Manager 20.x.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie modułowej hierarchii profili UX 2.0',
        objectives: [
          'Rozłożyć przedsiębiorstwo z 3 archetypów (Branch, Campus, Hub) na wielokrotnie używane Feature Profiles',
          'Określić odpowiedzialność kontroli zmian dla każdego profilu'
        ],
        steps: [
          'Wypisz dokładne Feature Profiles (`System`, `Transport`, `Service`, `Policy Object`) dla Small Branch, Dual-WAN Branch i Dual-Edge DC Hub.',
          'Wskaż, które profile są współdzielone globalnie, które regionalnie, a które przypisane do archetypu.',
          'Udokumentuj przepływ promocji Pilot -> Wave 1 -> Prod z użyciem wersjonowania Config Group.'
        ]
      },
      interviewQA: [
        {
          q: 'Jakie jest największe usprawnienie operacyjne UX 2.0 Configuration Groups względem starszych Device Templates?',
          a: 'B1-B2: Można czysto wykorzystywać ponownie gotowe klocki na różnych typach routerów zamiast klonować całe szablony. Szczegóły Senior: Feature Profiles i JSON parcels oddzielają wspólne standardy globalne (System/AAA/SNMP) od projektów transportowych i usługowych konkretnych lokalizacji oraz natywnie współpracują z automatyzacją REST API/GitOps — eliminując rozrost szablonów.'
        },
        {
          q: 'Dlaczego architekci powinni rozdzielać Feature Profiles `PILOT` i `PROD` nawet wewnątrz Configuration Groups?',
          a: 'B1-B2: Aby testowanie zmiany nie wypchnęło jej przypadkowo naraz do wszystkich działających oddziałów. Szczegóły Senior: Ponieważ współdzielony Feature Profile propaguje aktualizacje do każdej powiązanej Configuration Group podczas wdrożenia, izolacja środowisk (`PILOT` vs `PROD`) zapobiega jednoczesnemu uderzeniu błędu w globalnym System lub Policy Object w produkcyjne koncentratory.'
        },
        {
          q: 'Czy Catalyst SD-WAN Edge może korzystać ze starszego Device Template i UX 2.0 Configuration Group jednocześnie?',
          a: 'B1-B2: Nie, każdy router może być zarządzany tylko jednym modelem naraz. Szczegóły Senior: Manager wymusza wyłączną własność na poziomie UUID urządzenia. Podczas etapowej migracji można stosować starsze szablony w starych lokalizacjach i Configuration Groups w nowych w obrębie tego samego fabricu, ale nigdy nie wolno łączyć obu na tym samym Edge.'
        },
        {
          q: 'Co zrobić, gdy potrzebny parametr IOS-XE nie jest jeszcze dostępny w graficznych parcels UX 2.0?',
          a: 'B1-B2: Można go tymczasowo umieścić w CLI Profile, dopóki nie pojawi się natywna obsługa. Szczegóły Senior: Traktuj CLI Profile jako kontrolowany wyjątek z ewidencją w zgłoszeniach i komentarzami w kodzie; po każdej aktualizacji Manager/IOS-XE weryfikuj wyjątki, aby przenieść je z powrotem do natywnych parcels dla pełnej walidacji i bezpieczeństwa schematu API.'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-cfg-legacy-templates-mig
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cfg-legacy-templates-mig',
    {
      title: 'Перехід від Feature/Device Templates до Configuration Groups — стратегія та приховані ризики',
      designBrief:
        'Сплануйте поетапну міграцію хвилями без простою з попередніх Cisco vManage Feature/Device Templates до UX 2.0 Configuration Groups, урахувавши неочікувані результати Config Diff, перенесення CLI Add-On та відкат.',
      overview:
        'Наявні розгортання SD-WAN часто керують сотнями Edge за допомогою застарілих **Feature/Device Templates**. Перехід до **UX 2.0 Configuration Groups** **не** є одномоментною заміною: Catalyst SD-WAN Manager надає вбудовані процеси конвертації та міграції, однак відмінності у **типових значеннях, порядку parcel та зіставленні CLI Add-On** можуть викликати неочікувані дифи NETCONF або коливання інтерфейсів, якщо розгортати їх наосліп на робочих маршрутизаторах.',
      keyConcepts: [
        {
          term: 'Мета нульового впливу на трафік: порожній порівняльний Diff',
          detail:
            'Золоте правило міграції шаблонів у Configuration Group — переконатися, що **Configuration Diff** між робочою конфігурацією старого Device Template та цільовою конфігурацією Configuration Group є **косметичним і без впливу на сервіси** (без скидання WAN-інтерфейсу, розриву OMP/BGP чи перезапису IP у VPN).'
        },
        {
          term: 'Порядок міграції хвилями',
          detail:
            'Виконуйте міграцію у суворому порядку за рівнем ризику: **(1) Lab/Virtual Edges** -> **(2) один некритичний пілотний офіс** -> **(3) хвиля з 5–10 типових філій** -> **(4) складні кампуси та Dual-WAN** -> **(5) DC/Regional Hubs останніми** у вікна обслуговування.'
        },
        {
          term: 'Паритет застарілих політик і Localized Policy',
          detail:
            'Застарілі шаблони посилаються на класичні Policy Lists та Localized Policies, тоді як UX 2.0 використовує **Policy Object Profiles** і **Topology/Application/Security Profiles**. Завжди перевіряйте кожен route-map, prefix-list, ACL та клас SLA перед перемиканням.'
        }
      ],
      architectureDetails: [
        {
          title: 'Типові підводні камені міграції',
          detail:
            'Звертайте увагу на: (1) неявні типові значення MTU/bandwidth, що відрізняються від застарілих шаблонів, (2) фрагменти `CLI Add-On`, які не проходять суворі перевірки порядку в UX 2.0, (3) розбіжність імен змінних, що зриває масовий імпорт CSV, і (4) відсутні номери послідовностей `vrf` / `subinterface`.'
        },
        {
          title: 'Резервна базова копія перед міграцією',
          detail:
            'Експортуйте **повні файли змінних пристроїв у CSV**, JSON-описи застарілих шаблонів і знімки `show running-config` з кожного Edge перед міграцією хвилі. Зберігайте знімки у версіонованому Git або захищеному сховищі резервних копій.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Переконайтеся, що версії Manager і Edge IOS-XE коректно підтримують цільовий інструмент міграції Configuration Group. Ніколи не мігруйте **обидва вузли пари Hub Edge одночасно** — завжди залишайте резервний концентратор на перевіреному шаблоні, доки основний не пройде валідацію.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо застосування Configuration Group спричиняє неочікуваний diff або падіння тунелю, **не редагуйте CLI вручну** — повторно прив’яжіть Edge до його вихідного застарілого Device Template зі збереженим знімком змінних CSV. Manager атомарно відновить попередню робочу конфігурацію.'
        }
      ],
      cliTitles: [
        'Базовий знімок до та після міграції (Simulated evidence)',
        'Порівняння робочої конфігурації з резервною копією (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show archive config differences` показує нуль неочікуваних видалень чи скидань у секціях `interface Tunnel`, `router bgp`, `router ospf` та `sdwan omp`; усі керівні з’єднання й сеанси BFD залишаються у стані `UP`.',
      troubleshooting: [
        {
          symptom: 'Config Diff показує видалення та повторне створення WAN-інтерфейсу GigabitEthernet або Tunnel під час міграції',
          causes: [
            'Невідповідність іменування підінтерфейсу, порядку encapsulation dot1q або прив’язки змінних color/IP у новому Transport Profile.'
          ],
          resolution: [
            'Негайно скасуйте застосування — НЕ натискайте Deploy. Виправте прив’язку parcel у Transport Profile, доки Config Diff не припинить видаляти активні рядки WAN.'
          ]
        },
        {
          symptom: 'Розгортання зупиняється, бо старі назви стовпців CSV не зіставляються з новою схемою Configuration Group',
          causes: [
            'UX 2.0 автоматично генерує імена змінних JSON parcel, які відрізняються від застарілих `//site_id` або користувацьких заголовків CSV.'
          ],
          resolution: [
            'Завантажте свіжий порожній шаблон CSV із цільової Configuration Group і підготуйте детерміноване перетворення стовпців скриптом із перевіркою в Python перед завантаженням.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Контрольна точка Config Diff та готовності до відкату перед міграцією',
        objectives: [
          'Спроєктувати графік міграції з 5 хвиль',
          'Скласти контрольний список go/no-go для Config Diff перед схваленням змін у робочому середовищі'
        ],
        steps: [
          'Впорядкуйте 5 хвиль міграції (Lab -> Pilot -> Small Branch -> Campus -> Dual-Edge Hubs) із часом витримки та критеріями переходу.',
          'Перелічіть 6 обов’язкових ознак diff для негайної зупинки ("STOP immediately", наприклад `no interface Tunnel`, `no router bgp`, `no ip route`).',
          'Задокументуйте точний SLA відкату та процедуру відновлення зі знімка CSV.'
        ]
      },
      interviewQA: [
        {
          q: 'Яка найважливіша перевірка перед натисканням Deploy під час міграції робочого маршрутизатора на Configuration Group?',
          a: 'B1-B2: Перевірити різницю конфігурацій, щоб переконатися, що нічого критичного не буде видалено чи перезапущено. Деталі Senior: Необхідно підтвердити відсутність ненавмисних змін WAN-інтерфейсів, визначень Tunnel/TLOC, сусідів OMP/BGP/OSPF та VRF. Будь-який деструктивний diff свідчить про помилку зіставлення parcel або змінних — зупиніться до розгортання.'
        },
        {
          q: 'Чому DC Hubs завжди слід мігрувати в останній хвилі?',
          a: 'B1-B2: Тому що помилка на концентраторі одразу впливає на всі підключені філії. Деталі Senior: Концентратори агрегують транзит площин керування й даних, взаємний перерозподіл маршрутів і симетрію міжмережевих екранів зі збереженням стану. Попередня перевірка паритету UX 2.0 на лабораторії, пілоті та філіях усуває помилки шаблонів перед роботою з вузлами великого радіусу впливу.'
        },
        {
          q: 'Як чисто виконати відкат, якщо після перемикання на мігрованому Edge виникла неочікувана поведінка?',
          a: 'B1-B2: Повторно прив’язати маршрутизатор до старого Device Template зі збереженими резервними значеннями. Деталі Senior: Manager підтримує атомарне повторне приєднання до збереженого застарілого Device Template разом з експортованим знімком змінних CSV. Ніколи не латайте конфігурацію вручну через CLI, бо це породжує розщеплення станів.'
        },
        {
          q: 'Яка додаткова обережність потрібна щодо застарілих шаблонів `CLI Add-On` під час міграції?',
          a: 'B1-B2: Старі користувацькі команди CLI можуть конфліктувати з новою структурою або порядком команд. Деталі Senior: Перевірте кожен рядок у CLI Add-On, щоб з’ясувати, чи існує він уже як нативний parcel UX 2.0 (уникаючи дублікатів), і протестуйте решту команд у лабораторній Config Group для перевірки коректного порядку коміту NETCONF.'
        }
      ]
    },
    {
      title: 'Przejście z Feature/Device Templates do Configuration Groups — strategia i pułapki',
      designBrief:
        'Zaplanuj migrację falami bez przestoju ze starszych Cisco vManage Feature/Device Templates do UX 2.0 Configuration Groups, uwzględniając niespodziewane wyniki Config Diff, przeniesienie CLI Add-On i wycofanie zmian.',
      overview:
        'Istniejące wdrożenia brownfield SD-WAN często zarządzają setkami urządzeń Edge za pomocą starszych **Feature/Device Templates**. Migracja do **UX 2.0 Configuration Groups** **nie** jest jednorazową podmianą: Catalyst SD-WAN Manager zapewnia wbudowane mechanizmy konwersji i migracji, jednak różnice w **domyślnych wartościach, kolejności parcel i mapowaniu CLI Add-On** mogą wywołać niespodziewane różnice NETCONF lub wahania interfejsów przy bezkrytycznym wdrożeniu na routerach produkcyjnych.',
      keyConcepts: [
        {
          term: 'Cel zerowego wpływu na ruch: pusty diff porównawczy',
          detail:
            'Złotą zasadą migracji z szablonów do Configuration Group jest potwierdzenie, że **Configuration Diff** między działającą konfiguracją starego Device Template a docelową Configuration Group ma charakter **kosmetyczny/bez wpływu** (brak resetu interfejsu WAN, zerwania OMP/BGP ani nadpisania IP w VPN).'
        },
        {
          term: 'Kolejność migracji falami',
          detail:
            'Migruj w ścisłej kolejności ryzyka: **(1) Lab/Virtual Edges** -> **(2) pojedynczy niekrytyczny oddział pilotażowy** -> **(3) fala 5–10 typowych oddziałów** -> **(4) złożone kampusy i Dual-WAN** -> **(5) koncentratory DC/regionalne na końcu** w oknach serwisowych.'
        },
        {
          term: 'Parytet starszych polityk i Localized Policy',
          detail:
            'Starsze szablony odwołują się do klasycznych Policy Lists i Localized Policies, podczas gdy UX 2.0 używa **Policy Object Profiles** oraz **Topology/Application/Security Profiles**. Przed przełączeniem zawsze zweryfikuj każdy route-map, prefix-list, ACL i klasę SLA.'
        }
      ],
      architectureDetails: [
        {
          title: 'Typowe pułapki migracyjne',
          detail:
            'Zwracaj uwagę na: (1) niejawne domyślne wartości MTU/bandwidth różniące się od starszych szablonów, (2) starsze fragmenty `CLI Add-On` nieprzechodzące ścisłej kontroli kolejności w UX 2.0, (3) rozbieżność nazw zmiennych psującą masowy import CSV oraz (4) brakujące numery sekwencji `vrf` / `subinterface`.'
        },
        {
          title: 'Kopia bazowa przed migracją',
          detail:
            'Wyeksportuj **pełne pliki CSV ze zmiennymi urządzeń**, definicje JSON starszych szablonów oraz migawki `show running-config` z każdego Edge przed migracją fali. Przechowuj migawki w wersjonowanym repozytorium Git lub bezpiecznym magazynie kopii zapasowych.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Potwierdź, że wersje Manager i Edge IOS-XE poprawnie obsługują docelowe narzędzie migracji Configuration Group. Nigdy nie migruj **pary koncentratorów Hub Edge jednocześnie** — zawsze pozostawiaj zapasowy koncentrator na sprawdzonym szablonie, dopóki główny nie przejdzie walidacji.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Jeśli wdrożenie Configuration Group wprowadzi niespodziewany diff lub zerwie tunel, **nie edytuj CLI ręcznie** — ponownie przypisz Edge do pierwotnego starszego Device Template z użyciem zapisanej migawki zmiennych CSV. Manager atomowo przywróci poprzednią działającą konfigurację.'
        }
      ],
      cliTitles: [
        'Migawka bazowa przed migracją i po migracji (Simulated evidence)',
        'Porównanie działającej konfiguracji z kopią zapasową (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show archive config differences` wykazuje zero niespodziewanych usunięć ani resetów w blokach `interface Tunnel`, `router bgp`, `router ospf` oraz `sdwan omp`; wszystkie połączenia sterujące i sesje BFD pozostają w stanie `UP`.',
      troubleshooting: [
        {
          symptom: 'Config Diff pokazuje usunięcie i ponowne utworzenie interfejsu WAN GigabitEthernet lub Tunnel podczas migracji',
          causes: [
            'Niezgodność nazewnictwa podinterfejsu, kolejności encapsulation dot1q lub powiązania zmiennych color/IP w nowym Transport Profile.'
          ],
          resolution: [
            'Natychmiast przerwij wypychanie — NIE klikaj Deploy. Popraw powiązanie parcel w Transport Profile, aż Config Diff przestanie usuwać jakiekolwiek aktywne wiersze WAN.'
          ]
        },
        {
          symptom: 'Wdrożenie zatrzymuje się, ponieważ starsze nazwy kolumn CSV nie mapują się na nowy schemat Configuration Group',
          causes: [
            'UX 2.0 automatycznie generuje nazwy zmiennych JSON parcel różniące się od starszych nagłówków `//site_id` lub niestandardowych kolumn CSV.'
          ],
          resolution: [
            'Pobierz świeży pusty szablon CSV z docelowej Configuration Group i oskryptuj deterministyczne mapowanie kolumn zweryfikowane w Pythonie przed wysłaniem pliku.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Bramka Config Diff i gotowości do wycofania przed migracją',
        objectives: [
          'Zaprojektować harmonogram migracji w 5 falach',
          'Utworzyć listę kontrolną go/no-go dla Config Diff przed zatwierdzaniem zmian produkcyjnych'
        ],
        steps: [
          'Ułóż kolejność 5 fal migracji (Lab -> Pilot -> Small Branch -> Campus -> Dual-Edge Hubs) z czasami wygrzewania i kryteriami wyjścia.',
          'Wypisz 6 obowiązkowych sygnatur diff nakazujących natychmiastowe zatrzymanie ("STOP immediately", np. `no interface Tunnel`, `no router bgp`, `no ip route`).',
          'Udokumentuj dokładny SLA wycofania oraz procedurę odtworzenia ze migawki CSV.'
        ]
      },
      interviewQA: [
        {
          q: 'Jakie jest najważniejsze sprawdzenie przed kliknięciem Deploy podczas migracji działającego routera na Configuration Group?',
          a: 'B1-B2: Przeczytanie różnic konfiguracji, aby potwierdzić, że nic krytycznego nie zostanie usunięte ani zrestartowane. Szczegóły Senior: Musisz potwierdzić brak niezamierzonych zmian w interfejsach WAN, definicjach Tunnel/TLOC, sąsiadach OMP/BGP/OSPF i VRF. Każdy destrukcyjny diff oznacza błąd mapowania parcel lub zmiennych — zatrzymaj proces przed wdrożeniem.'
        },
        {
          q: 'Dlaczego koncentratory DC Hubs powinny być zawsze migrowane w ostatniej fali?',
          a: 'B1-B2: Ponieważ błąd na koncentratorze natychmiast wpływa na wszystkie podłączone oddziały. Szczegóły Senior: Koncentratory agregują tranzyt płaszczyzny sterowania i danych, wzajemną redystrybucję oraz symetrię zapór stanowych. Wcześniejsza weryfikacja parytetu UX 2.0 na laboratorium, pilocie i oddziałach eliminuje błędy narzędzia i szablonów przed pracami na węzłach o dużym zasięgu awarii.'
        },
        {
          q: 'Jak czysto wycofać zmianę, jeśli zmigrowany Edge wykazuje nieoczekiwane zachowanie po przełączeniu?',
          a: 'B1-B2: Ponownie przypiąć router do starego Device Template z użyciem zapisanych wartości zapasowych. Szczegóły Senior: Manager wspiera atomowe ponowne podpięcie do zachowanego starszego Device Template wraz z wyeksportowaną migawką zmiennych CSV. Nigdy nie łataj konfiguracji ręcznie przez CLI, ponieważ powoduje to rozjazd stanów.'
        },
        {
          q: 'Jaką dodatkową ostrożność należy zachować wobec starszych szablonów `CLI Add-On` podczas migracji?',
          a: 'B1-B2: Stare niestandardowe polecenia CLI mogą kolidować z nowym układem lub kolejnością komend. Szczegóły Senior: Zweryfikuj każdy wiersz w CLI Add-On, sprawdzając, czy istnieje już jako natywny parcel UX 2.0 (aby uniknąć duplikatów), i przetestuj pozostałe komendy w laboratoryjnej Config Group, potwierdzając poprawną kolejność zatwierdzania NETCONF.'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-cfg-variables-csv-hygiene
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cfg-variables-csv-hygiene',
    {
      title: 'Контроль змінних шаблону, масове підключення через CSV й перевірка відмінностей до застосування змін',
      designBrief:
        'Запровадьте суворі правила найменування, перевірки коректності й контроль масового підключення через CSV з версіонуванням у Git, щоб усунути непомітні помилки копіювання та вставлення на сотнях Catalyst SD-WAN Edge.',
      overview:
        'У мережах із 200+ філій ручне введення параметрів у GUI для кожного пристрою швидко стає неприйнятним — інженери покладаються на **масовий імпорт змінних із CSV** у Device Templates або UX 2.0 Configuration Groups. Проте одна помилка автоформатування Excel (видалення початкових нулів, перетворення `10.1.2.0` на текст або зсув рядка) може призначити дублікати **System IP**, хибні **Site ID** або невідповідні **шлюзи VLAN**. Сувора система іменування змінних, перевірка схеми та **перевірка diff перед комітом** запобігають масовим відмовам.',
      keyConcepts: [
        {
          term: 'Детермінована конвенція іменування змінних',
          detail:
            'Уникайте нечітких автоматично згенерованих імен на кшталт `ip_addr_1`. Використовуйте структуровані назви, що кодують **VPN, роль та атрибут**: наприклад `sys_ip`, `site_id`, `vpn0_ge000_inet_ip`, `vpn10_vlan100_gw_ip`, `vpn10_bgp_peer_ip`. Зрозумілі імена різко зменшують кількість помилок зіставлення CSV під час аудитів і передавання змін.'
        },
        {
          term: 'Небезпеки Excel і дисципліна чистого UTF-8 CSV',
          detail:
            'Microsoft Excel непомітно видаляє початкові нулі, перетворює великі числа на експоненційний запис (`1E+12`) і додає символи CRLF/BOM, що ламають парсери Manager або API-імпортери. Редагуйте масові CSV через **VS Code, Python `csv` або генератори YAML-у-CSV**, але ніколи не зберігайте безпосередньо з Excel.'
        },
        {
          term: 'Змінні окремого пристрою проти глобальних значень',
          detail:
            'Параметризуйте лише ті значення, що реально відрізняються між майданчиками (IP-адреси, Site ID, System IP, hostname, IP сусіда BGP). Закріплюйте корпоративні стандарти (сервери NTP, IP syslog, множники BFD, політики SNMP RO/v3, MTU) як **Global**, щоб філії не могли відхилятися від стандарту.'
        }
      ],
      architectureDetails: [
        {
          title: 'Правила автоматизованого попереднього лінтера CSV',
          detail:
            'Перед завантаженням будь-якого CSV у Manager програмно перевіряйте: (1) унікальність `csv-deviceId` / `sys_ip` / `site_id`, (2) коректний синтаксис IPv4 CIDR і входження до підмережі, (3) відсутність пробілів у кінці чи порожніх обов’язкових комірок, (4) однакову кількість заголовків у кожному рядку.'
        },
        {
          title: 'Поетапне пакетне розгортання',
          detail:
            'Ніколи не запускайте оновлення CSV на 300 рядків одним суцільним пакетом. Діліть його на **хвилі по 10–25 маршрутизаторів** з автоматичними перевірками стану (`control connections`, `BFD`, `OMP route count`) між хвилями.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зміна змінної **System IP** або **Site ID** на робочому маршрутизаторі примусово викликає **розрив і перебудову площини керування та TLOC** (перерву в роботі!). Блокуйте ці змінні як незмінні на етапі рев’ю змін після Day-0 введення в експлуатацію.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Фіксуйте кожен схвалений знімок CSV у Git (`templates/prod/wave-YYYYMMDD.csv`). Відкат невдалого масового редагування означає повторний імпорт попереднього коміту CSV з Git після перевірки diff.'
        }
      ],
      cliTitles: [
        'Чистий заголовок масового CSV і приклад синтетичного рядка (Simulated evidence)',
        'Перевірка коректності ідентичності після застосування (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): кожен завантажений рядок CSV проходить перевірку унікальності (`sys_ip`, `site_id`, `csv-deviceId`); `show sdwan system status` відповідає запланованій ідентичності філії без дублікатів System IP чи скидань керівних з’єднань.',
      troubleshooting: [
        {
          symptom: 'Manager відхиляє завантаження CSV із помилкою "Invalid column header" або несподіваного кодування',
          causes: [
            'Табличний редактор вставив UTF-8 BOM (`\\xef\\xbb\\xbf`), типографські лапки або перейменував стовпець заголовка.'
          ],
          resolution: [
            'Перезбережіть CSV як чистий UTF-8 без BOM через VS Code або Python та звірте заголовки безпосередньо зі свіжозавантаженим шаблоном CSV.'
          ]
        },
        {
          symptom: 'Дві філії непомітно перехоплюють керівні з’єднання одна в одної після масового імпорту CSV',
          causes: [
            'Помилка копіювання та вставлення рядка призначила **однаковий `sys_ip`** двом різним фізичним UUID пристроїв.'
          ],
          resolution: [
            'Негайно перевірте CSV на дублікати значень `sys_ip`; виправте `sys_ip` на помилковій філії та чисто переприв’яжіть шаблон (очікуйте коротку перебудову площини керування на виправленому Edge).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Попередній лінтер CSV та проєктування таксономії змінних',
        objectives: [
          'Розробити сувору схему іменування для 10 змінних шаблону',
          'Визначити 5 автоматизованих перевірок валідації для масового підключення через CSV'
        ],
        steps: [
          'Перейменуйте 10 безладних автозгенерованих змінних за детермінованою конвенцією `<vpn>_<iface>_<role>_<attr>`.',
          'Створіть 3-рядковий синтетичний CSV із використанням діапазонів RFC 1918 / RFC 5737 і навмисно внесіть 1 дублікат `sys_ip` та 1 некоректний CIDR.',
          'Напишіть точні правила валідації, які перехоплюють обидві помилки до завантаження в Manager.'
        ]
      },
      interviewQA: [
        {
          q: 'Які дві змінні найнебезпечніше випадково продублювати під час масового завантаження CSV?',
          a: 'B1-B2: System IP маршрутизатора та його ідентифікатор пристрою/hostname, а іноді й Site ID. Деталі Senior: Дублікат `sys_ip` руйнує ідентичність в оверлеї та спричиняє колізії сеансів vBond/vSmart/BFD на обох майданчиках. Дублікат `site_id` вимикає прямі тунелі IPsec між двома філіями, оскільки TLOC в одному сайті вважають, що мають пряму досяжність через LAN.'
        },
        {
          q: 'Чому інженери повинні уникати редагування масових CSV SD-WAN у Microsoft Excel?',
          a: 'B1-B2: Excel може непомітно змінити форматування і пошкодити файл. Деталі Senior: Excel видаляє початкові нулі, перетворює поля на наукову нотацію, додає UTF-8 BOM або типографські лапки та змінює переноси рядків — спричиняючи тихі помилки імпорту або пошкоджені змінні.'
        },
        {
          q: 'Що варто фіксувати глобально, а що параметризувати як змінні окремих пристроїв?',
          a: 'B1-B2: Змінними мають бути лише унікальні для сайту параметри; стандарти компанії залишаються фіксованими. Деталі Senior: Параметризуйте IP-адреси, Site ID, System IP, hostname та адреси сусідів. Залишайте NTP, AAA, SNMP, CoPP, таймери BFD і журналювання глобальними, щоб запобігти дрейфу конфігурації та звузити площу помилок у CSV.'
        },
        {
          q: 'Як GitOps перетворює підключення через CSV на безпечний відтворюваний процес?',
          a: 'B1-B2: Кожна зміна перевіряється автоматично перед завантаженням і може бути чисто скасована. Деталі Senior: Зберігання еталонних YAML/CSV у Git забезпечує перехресне рев’ю через Pull Request, автоматичний CI-лінтинг (унікальність, математика CIDR, відсутні поля), аудиторський слід і миттєвий відкат до перевіреного коміту.'
        }
      ]
    },
    {
      title: 'Kontrola zmiennych szablonu, masowe przyłączanie przez CSV i weryfikacja różnic przed zatwierdzeniem',
      designBrief:
        'Wprowadź ścisłe zasady nazewnictwa, kontrole poprawności i nadzór nad masowym przyłączaniem przez CSV z wersjonowaniem w Git, aby wyeliminować niezauważalne błędy kopiowania i wklejania na setkach Catalyst SD-WAN Edge.',
      overview:
        'Przy ponad 200 oddziałach ręczne wpisywanie danych w GUI dla każdego urządzenia szybko zawodzi — inżynierowie polegają na **masowym imporcie zmiennych CSV** do Device Templates lub UX 2.0 Configuration Groups. Jednak pojedynczy błąd autoformatowania Excela (usunięcie zer wiodących, zamiana `10.1.2.0` na tekst lub przesunięcie wiersza) może przypisać zduplikowane **System IP**, błędne **Site ID** lub niedopasowane **bramy VLAN**. Rygorystyczne nazewnictwo zmiennych, walidacja schematu i **bramka diff przed zatwierdzeniem** zapobiegają masowym awariom.',
      keyConcepts: [
        {
          term: 'Deterministyczna konwencja nazewnictwa zmiennych',
          detail:
            'Unikaj niejasnych automatycznie generowanych nazw takich jak `ip_addr_1`. Stosuj ustrukturyzowane nazwy kodujące **VPN, rolę i atrybut**: np. `sys_ip`, `site_id`, `vpn0_ge000_inet_ip`, `vpn10_vlan100_gw_ip`, `vpn10_bgp_peer_ip`. Przejrzyste nazwy gwałtownie ograniczają błędy mapowania CSV podczas audytów i przekazywania prac.'
        },
        {
          term: 'Pułapki Excela i dyscyplina czystego UTF-8 CSV',
          detail:
            'Microsoft Excel po cichu usuwa zera wiodące, zamienia długie liczby na zapis naukowy (`1E+12`) i wstawia znaki CRLF/BOM psujące parsery Manager lub importery API. Edytuj masowe pliki CSV przez **VS Code, Python `csv` lub generatory YAML-do-CSV**, nigdy bezpośrednio z Excela.'
        },
        {
          term: 'Zmienne konkretnego urządzenia kontra wartości globalne',
          detail:
            'Parametryzuj wyłącznie wartości faktycznie zmienne między lokalizacjami (adresy IP, Site ID, System IP, hostname, IP sąsiada BGP). Standardy firmowe (serwery NTP, IP syslog, mnożniki BFD, polityki SNMP RO/v3, MTU) ustawiaj na sztywno jako **Global**, aby oddziały nie mogły od nich odbiegać.'
        }
      ],
      architectureDetails: [
        {
          title: 'Reguły automatycznego wstępnego lintera CSV',
          detail:
            'Przed wysłaniem jakiegokolwiek CSV do Manager weryfikuj programowo: (1) unikalność `csv-deviceId` / `sys_ip` / `site_id`, (2) poprawną składnię IPv4 CIDR i przynależność do podsieci, (3) brak spacji końcowych i pustych wymaganych komórek oraz (4) zgodną liczbę kolumn w każdym wierszu.'
        },
        {
          title: 'Etapowe wdrażanie w partiach',
          detail:
            'Nigdy nie wypychaj aktualizacji CSV na 300 wierszy w jednej ślepej partii. Podziel wdrożenie na **fale po 10–25 routerów** z automatycznymi kontrolami stanu (`control connections`, `BFD`, `OMP route count`) między falami.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zmiana zmiennej **System IP** lub **Site ID** na działającym routerze wymusza **rozłączenie i odbudowę płaszczyzny sterowania oraz TLOC** (przerwa w działaniu!). Zablokuj te zmienne jako niezmienne w procesie przeglądu zmian po wdrożeniu Day-0.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zatwierdzaj każdą zaakceptowaną migawkę CSV w Git (`templates/prod/wave-YYYYMMDD.csv`). Wycofanie błędnej masowej edycji polega na ponownym zaimportowaniu poprzedniego commita CSV z Git po sprawdzeniu diff.'
        }
      ],
      cliTitles: [
        'Czysty nagłówek masowego CSV i przykład wiersza syntetycznego (Simulated evidence)',
        'Weryfikacja spójności tożsamości po wdrożeniu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): każdy wysłany wiersz CSV przechodzi kontrolę unikalności (`sys_ip`, `site_id`, `csv-deviceId`); `show sdwan system status` odpowiada zaplanowanej tożsamości oddziału bez duplikatów System IP ani resetów połączeń sterujących.',
      troubleshooting: [
        {
          symptom: 'Manager odrzuca wysłany plik CSV z komunikatem "Invalid column header" lub nieoczekiwanym błędem kodowania',
          causes: [
            'Edytor arkuszy wstawił UTF-8 BOM (`\\xef\\xbb\\xbf`), cudzysłowy drukarskie lub zmienił nazwę kolumny nagłówka.'
          ],
          resolution: [
            'Zapisz ponownie CSV jako czysty UTF-8 bez BOM w VS Code lub Pythonie i porównaj nagłówki bezpośrednio ze świeżo pobranym szablonem CSV.'
          ]
        },
        {
          symptom: 'Dwa oddziały po cichu przejmują nawzajem swoje połączenia sterujące po masowym imporcie CSV',
          causes: [
            'Błąd kopiowania i wklejania wiersza przypisał **ten sam `sys_ip`** do dwóch różnych fizycznych UUID urządzeń.'
          ],
          resolution: [
            'Natychmiast przeszukaj CSV pod kątem zduplikowanych wartości `sys_ip`; popraw `sys_ip` błędnego oddziału i czysto przypnij szablon ponownie (spodziewana krótka odbudowa płaszczyzny sterowania na poprawionym Edge).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wstępny linter CSV i projektowanie taksonomii zmiennych',
        objectives: [
          'Zaprojektować ścisły schemat nazewnictwa dla 10 zmiennych szablonu',
          'Zdefiniować 5 automatycznych asercji walidacyjnych dla masowego przyłączania przez CSV'
        ],
        steps: [
          'Przemianuj 10 nieuporządkowanych automatycznie wygenerowanych zmiennych na deterministyczną konwencję `<vpn>_<iface>_<role>_<attr>`.',
          'Zbuduj 3-wierszowy syntetyczny CSV z użyciem zakresów RFC 1918 / RFC 5737 i celowo wstrzyknij 1 duplikat `sys_ip` oraz 1 błędny CIDR.',
          'Napisz dokładne reguły walidacji wykrywające oba błędy przed wysłaniem do Manager.'
        ]
      },
      interviewQA: [
        {
          q: 'Które dwie zmienne są najgroźniejsze przy przypadkowym zduplikowaniu w masowym pliku CSV?',
          a: 'B1-B2: System IP routera oraz jego ID urządzenia/hostname, a czasem także Site ID. Szczegóły Senior: Zduplikowany `sys_ip` niszczy tożsamość nakładki i wywołuje kolizje sesji vBond/vSmart/BFD w obu lokalizacjach. Zduplikowany `site_id` wyłącza bezpośrednie tunele IPsec między dwoma oddziałami, ponieważ TLOC w tym samym site zakładają bezpośrednią osiągalność LAN.'
        },
        {
          q: 'Dlaczego inżynierowie powinni unikać edytowania masowych plików CSV SD-WAN w Microsoft Excel?',
          a: 'B1-B2: Excel potrafi po cichu zmienić formatowanie i uszkodzić plik. Szczegóły Senior: Excel usuwa zera wiodące, konwertuje pola do notacji naukowej, wstrzykuje UTF-8 BOM lub cudzysłowy drukarskie i zmienia znaki końca wiersza — powodując ciche błędy importu lub uszkodzenie zmiennych.'
        },
        {
          q: 'Co należy ustawiać globalnie na sztywno, a co parametryzować jako zmienne konkretnych urządzeń?',
          a: 'B1-B2: Zmiennymi powinny być wyłącznie parametry unikalne dla lokalizacji; standardy firmy pozostają stałe. Szczegóły Senior: Parametryzuj adresy IP, Site ID, System IP, hostname oraz adresy sąsiadów. Pozostaw NTP, AAA, SNMP, CoPP, timery BFD i logowanie jako globalne, aby zapobiec dryfowi konfiguracji i zmniejszyć powierzchnię błędów CSV.'
        },
        {
          q: 'W jaki sposób GitOps zamienia przyłączanie przez CSV w bezpieczny i powtarzalny proces?',
          a: 'B1-B2: Każda zmiana jest automatycznie sprawdzana przed wysłaniem i może zostać czysto wycofana. Szczegóły Senior: Przechowywanie źródłowych YAML/CSV w Git umożliwia przegląd koleżeński przez Pull Request, automatyczny linting CI (unikalność, matematyka CIDR, brakujące pola), ścieżkę audytu i natychmiastowe wycofanie do sprawdzonego commita.'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-cfg-cli-addon-risks
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cfg-cli-addon-risks',
    {
      title: 'CLI Add-On Templates — безпечне застосування, ризики розбіжностей і запобіжні заходи',
      designBrief:
        'Визначте суворі правила керування Cisco Catalyst SD-WAN CLI Add-On Templates / CLI Profiles, щоб запобігти прихованим розбіжностям, конфліктам шаблонів і збоям оновлення IOS-XE.',
      overview:
        '**CLI Add-On Template** (або **CLI Profile** у UX 2.0) додає сирі команди IOS-XE у **кінець** транзакції конфігурації, сформованої Manager. Хоча він незамінний для найновіших функцій IOS-XE, вузькоспеціалізованих параметрів QoS/voice або тимчасових обхідних рішень TAC, неконтрольовані CLI Add-On створюють **тіньову конфігурацію** — невидиму для нативних diff у Manager, схильну до дублікатів чи конфліктів секцій і вразливу під час оновлень IOS-XE.',
      keyConcepts: [
        {
          term: 'Порядок злиття та ризик «останній запис перемагає»',
          detail:
            'Команди CLI Add-On виконуються **після** стандартних feature templates/parcels у межах тієї самої транзакції NETCONF. Якщо CLI Add-On зачіпає інтерфейс, `router bgp` або секцію `sdwan omp`, які вже керуються нативно, він може **непомітно перезаписати налаштування або провалити валідацію** під час наступних оновлень у Manager.'
        },
        {
          term: 'Обґрунтовані сценарії проти антипатернів',
          detail:
            'Безпечно: щойно випущені функції IOS-XE без підтримки в GUI, специфічне апаратне налаштування платформи (наприклад, скрипти PoE/стільникового модему) або обмежені в часі обхідні рішення для багів TAC. Антипатерн: перенесення цілих VRF, сусідів BGP, статичних маршрутів або ACL безпеки у CLI Add-On, коли нативні шаблони вже їх підтримують.'
        },
        {
          term: 'Крихкість під час оновлень і застарілий синтаксис',
          detail:
            'Нативні шаблони Manager автоматично транслюють схеми між версіями IOS-XE. Сирі рядки CLI Add-On цього **не роблять** — застаріла команда IOS-XE 17.9, залишена в CLI Add-On, зірве розгортання для всієї філії після оновлення до 17.15.'
        }
      ],
      architectureDetails: [
        {
          title: 'Обов’язкове документування та тег строку дії',
          detail:
            'Кожен CLI Add-On має містити заголовок-коментар із зазначенням: **Власник, Ticket/TAC SR #, причина відсутності нативного шаблону, перевірена версія IOS-XE та дата перегляду/виведення з експлуатації**. Переглядайте щоквартально для прибирання застарілих обходів.'
        },
        {
          title: 'Ніколи не дублюйте керовані об’єкти',
          detail:
            'Ніколи не змішуйте нативне керування через GUI та CLI Add-On для **одного й того самого підблоку** (наприклад, налаштування `ip route vrf 10` одночасно в GUI і в CLI Add-On). Дубльовані оголошення породжують заплутані помилки конфлікту NETCONF або фантомні видалення.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Тестуйте кожен CLI Add-On на **віртуальному або лабораторному Edge з точною цільовою версією IOS-XE**, перш ніж прив’язувати його до робочих шаблонів. Уникайте деструктивних команд `no ...`, якщо вони не обмежені дуже вузько.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Коли прибираєте CLI Add-On із шаблону, пам’ятайте, що **деякі нетипові команди IOS-XE залишаються в конфігурації**, якщо їх явно не скасувати або не замінити нативною конфігурацією — завжди перевіряйте **Config Diff** перед видаленням.'
        }
      ],
      cliTitles: [
        'Формат належно керованого фрагмента CLI Add-On (Simulated evidence)',
        'Аудит впливу CLI Add-On у робочій конфігурації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): робоча конфігурація відображає точні обмежені рядки без конфліктів із нативними шаблонами Interface/BGP/OMP; Config Diff показує чисту адитивну поведінку.',
      troubleshooting: [
        {
          symptom: 'Застосування шаблону падає з помилкою "invalid input detected" на 50 маршрутизаторах одразу після оновлення IOS-XE',
          causes: [
            'Сирий CLI Add-On містить застарілий або змінений синтаксис команди IOS-XE з попереднього релізу.'
          ],
          resolution: [
            'Перевірте CLI Add-On рядок за рядком на одному оновленому лабораторному Edge, видаліть або оновіть застарілий синтаксис і перенесіть будь-яку вже підтримувану команду до нативного шаблону.'
          ]
        },
        {
          symptom: 'Видалення CLI Add-On у Manager не прибирає чисто його ефект під час роботи маршрутизатора',
          causes: [
            'Поведінка merge/replace у NETCONF або залишковий стан, створений одноразовими командами (наприклад, налаштування crypto/license/archive).'
          ],
          resolution: [
            'Перегляньте **Config Diff** перед застосуванням видалення; за потреби розгорніть тимчасове скасування `no <command>` або заплануйте чисте перезавантаження у вікні обслуговування.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит CLI Add-On і план переходу на нативні шаблони',
        objectives: [
          'Класифікувати 5 зразків фрагментів CLI як Keep / Convert to Native / Delete',
          'Скласти стандарт заголовка керування для схвалених винятків'
        ],
        steps: [
          'Для 5 фрагментів (`router bgp`, `logging buffered`, `snmp-server`, `TAC bug workaround`, `ip route vrf 10`) віднесіть кожен до Native або Approved CLI Add-On.',
          'Підготуйте обов’язковий 5-польний коментар-заголовок, потрібний для кожного Pull Request, що додає CLI Add-On.',
          'Визначте щоквартальний контрольний список для виведення застарілих CLI Add-On.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому головні архітектори розглядають шаблони CLI Add-On як тимчасовий технічний борг?',
          a: 'B1-B2: Тому що сирі команди важче відстежувати і вони можуть зламатися при оновленні ПЗ маршрутизатора. Деталі Senior: Нативні шаблони/parcels забезпечують валідацію схеми, адаптацію між версіями та прозорий Config Diff. Сирі CLI Add-On обходять ці запобіжники, провокують дубльовані або конфліктні блоки й ламаються непомітно або критично під час оновлень IOS-XE.'
        },
        {
          q: 'Коли CLI Add-On справді виправданий у робочому середовищі?',
          a: 'B1-B2: Лише тоді, коли графічний шаблон дійсно не підтримує потрібний параметр або виправлення бага вендора. Деталі Senior: Схвалені випадки включають прогалини функцій у день виходу релізу IOS-XE, специфічне апаратне налаштування платформи та обмежені у часі обхідні рішення для багів TAC — кожен із зазначенням власника, тікета, перевіреної версії та щоквартального перегляду строку дії.'
        },
        {
          q: 'Що відбувається, якщо CLI Add-On змінює інтерфейс або сусіда BGP, уже визначеного в нативному feature template?',
          a: 'B1-B2: Він може перезаписати параметр шаблону або спричинити помилки розгортання. Деталі Senior: Оскільки CLI Add-On застосовуються після нативних шаблонів у транзакції NETCONF, перетин визначень породжує несподіванки за принципом «останній запис перемагає» або жорсткі відхилення валідації під час майбутніх змін шаблонів.'
        },
        {
          q: 'Який запобіжний крок завжди має передувати видаленню CLI Add-On із робочого Edge?',
          a: 'B1-B2: Попередньо переглянути точний diff і спершу перевірити на лабораторному маршрутизаторі, щоб нічого не зависло й не впало. Деталі Senior: Перевірте семантику видалення NETCONF на відповідному лабораторному вузлі IOS-XE, огляньте Config Diff на наявність несподіваних супутніх видалень і розгорніть спершу на один пілотний майданчик перед масовим прибиранням.'
        }
      ]
    },
    {
      title: 'CLI Add-On Templates — bezpieczne zastosowania, ryzyko rozbieżności i zabezpieczenia',
      designBrief:
        'Ustal ścisłe zasady zarządzania Cisco Catalyst SD-WAN CLI Add-On Templates / CLI Profiles, aby zapobiec ukrytym rozbieżnościom, konfliktom szablonów i awariom aktualizacji IOS-XE.',
      overview:
        '**CLI Add-On Template** (lub **CLI Profile** w UX 2.0) wstrzykuje surowe polecenia IOS-XE na **końcu** transakcji konfiguracji generowanej przez Manager. Choć jest nieoceniony przy zupełnie nowych funkcjach IOS-XE, niszowych parametrach QoS/voice czy tymczasowych obejściach TAC, niekontrolowane CLI Add-On tworzą **konfigurację w cieniu** — niewidoczną w natywnych porównaniach Manager, podatną na duplikaty i konflikty bloków oraz kruchą podczas aktualizacji IOS-XE.',
      keyConcepts: [
        {
          term: 'Kolejność scalania i ryzyko „ostatni zapis wygrywa”',
          detail:
            'Polecenia CLI Add-On wykonują się **po** standardowych feature templates/parcels w obrębie tej samej transakcji NETCONF. Jeśli CLI Add-On dotyka interfejsu, `router bgp` lub bloku `sdwan omp` zarządzanego już natywnie, może **po cichu nadpisać ustawienie lub spowodować błąd walidacji** przy przyszłych aktualizacjach w Manager.'
        },
        {
          term: 'Uzasadnione przypadki użycia kontra antywzorce',
          detail:
            'Bezpieczne: świeżo wydane funkcje IOS-XE bez parytetu w GUI, specyficzne strojenie sprzętowe platformy (np. skrypty PoE/modemu komórkowego) lub ograniczone czasowo obejścia błędów TAC. Antywzorzec: umieszczanie całych VRF, sąsiadów BGP, tras statycznych czy ACL bezpieczeństwa w CLI Add-On, gdy natywne szablony już je obsługują.'
        },
        {
          term: 'Kruchość przy aktualizacjach i wycofywanie składni',
          detail:
            'Natywne szablony Manager automatycznie tłumaczą schematy między wersjami IOS-XE. Surowe wiersze CLI Add-On **nie** robią tego — przestarzałe polecenie IOS-XE 17.9 pozostawione w CLI Add-On zablokuje wdrożenie w całym oddziale po aktualizacji do 17.15.'
        }
      ],
      architectureDetails: [
        {
          title: 'Obowiązkowa dokumentacja i znacznik wygaśnięcia',
          detail:
            'Każdy CLI Add-On musi zawierać nagłówek komentarza podający: **Właściciela, Ticket/TAC SR #, powód braku natywnego szablonu, przetestowaną wersję IOS-XE oraz datę przeglądu/wycofania**. Przeglądaj kwartalnie, aby usuwać nieaktualne obejścia.'
        },
        {
          title: 'Nigdy nie duplikuj zarządzanych obiektów',
          detail:
            'Nigdy nie mieszaj natywnego zarządzania GUI i zarządzania przez CLI Add-On dla **tego samego podbloku** (np. konfigurowania `ip route vrf 10` jednocześnie w GUI i CLI Add-On). Zduplikowane deklaracje wywołują mylące błędy konfliktów NETCONF lub widmowe usunięcia.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przetestuj każdy CLI Add-On na **wirtualnym/laboratoryjnym Edge z dokładnie docelową wersją IOS-XE** przed przypięciem go do szablonów produkcyjnych. Unikaj destrukcyjnych poleceń `no ...`, chyba że mają bardzo wąski zakres.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Podczas usuwania CLI Add-On z szablonu pamiętaj, że **niektóre niestandardowe polecenia IOS-XE pozostają trwałe**, jeśli nie zostaną jawnie zanegowane lub zastąpione natywną konfiguracją — zawsze sprawdzaj **Config Diff** przed wypchnięciem usunięcia.'
        }
      ],
      cliTitles: [
        'Format dobrze zarządzanego fragmentu CLI Add-On (Simulated evidence)',
        'Audyt wpływu CLI Add-On w działającej konfiguracji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): działająca konfiguracja odzwierciedla dokładnie wyznaczone wiersze bez konfliktów z natywnymi szablonami Interface/BGP/OMP; Config Diff pokazuje czyste zachowanie addytywne.',
      troubleshooting: [
        {
          symptom: 'Wdrożenie szablonu kończy się błędem "invalid input detected" na 50 routerach zaraz po aktualizacji IOS-XE',
          causes: [
            'Surowy CLI Add-On zawiera przestarzałą lub zmienioną składnię polecenia IOS-XE ze starszej wersji.'
          ],
          resolution: [
            'Przetestuj CLI Add-On wiersz po wierszu na jednym zaktualizowanym laboratoryjnym Edge, usuń/zaktualizuj przestarzałą składnię i przenieś każde polecenie obsługiwane już natywnie do standardowego szablonu.'
          ]
        },
        {
          symptom: 'Usunięcie CLI Add-On z Manager nie usuwa czysto jego efektu działania na routerze',
          causes: [
            'Zachowanie merge/replace w NETCONF lub stan szczątkowy utworzony przez polecenia jednorazowe (np. ustawienia crypto/license/archive).'
          ],
          resolution: [
            'Sprawdź **Config Diff** przed wypchnięciem usunięcia; w razie potrzeby wdróż tymczasowe odwrócenie `no <command>` lub zaplanuj czysty restart w oknie serwisowym.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt CLI Add-On i plan przejścia na natywne szablony',
        objectives: [
          'Sklasyfikować 5 przykładowych fragmentów CLI jako Keep / Convert to Native / Delete',
          'Napisać standard nagłówka nadzoru dla zatwierdzonych wyjątków'
        ],
        steps: [
          'Mając 5 fragmentów (`router bgp`, `logging buffered`, `snmp-server`, `TAC bug workaround`, `ip route vrf 10`), przypisz każdy do Native albo Approved CLI Add-On.',
          'Przygotuj obowiązkowy 5-polowy komentarz nagłówkowy wymagany przy każdym Pull Request dodającym CLI Add-On.',
          'Zdefiniuj kwartalną listę kontrolną wycofywania przestarzałych CLI Add-On.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego główni architekci traktują szablony CLI Add-On jako tymczasowy dług technologiczny?',
          a: 'B1-B2: Ponieważ surowe polecenia trudniej śledzić i mogą przestać działać po aktualizacji oprogramowania routera. Szczegóły Senior: Natywne szablony/parcels wymuszają walidację schematu, adaptację między wersjami i przejrzysty Config Diff. Surowe CLI Add-On omijają te zabezpieczenia, sprzyjają duplikatom i konfliktom bloków oraz zawodzą po cichu lub głośno przy aktualizacjach IOS-XE.'
        },
        {
          q: 'Kiedy CLI Add-On jest rzeczywiście uzasadniony na produkcji?',
          a: 'B1-B2: Tylko wtedy, gdy szablon graficzny naprawdę nie obsługuje potrzebnego parametru lub poprawki błędu producenta. Szczegóły Senior: Zatwierdzone przypadki obejmują luki funkcjonalne w dniu premiery wersji IOS-XE, specyficzne strojenie sprzętowe platformy i ograniczone czasowo obejścia błędów TAC — każde oznaczone właścicielem, zgłoszeniem, przetestowaną wersją i kwartalnym przeglądem wygaszenia.'
        },
        {
          q: 'Co się stanie, jeśli CLI Add-On zmodyfikuje interfejs lub sąsiada BGP zdefiniowanego już w natywnym feature template?',
          a: 'B1-B2: Może nadpisać ustawienie szablonu lub spowodować błędy wdrożenia. Szczegóły Senior: Ponieważ CLI Add-On scalają się po szablonach natywnych w transakcji NETCONF, nakładające się definicje wywołują niespodzianki typu „ostatni zapis wygrywa” albo twarde odrzucenia walidacji podczas przyszłych edycji szablonów.'
        },
        {
          q: 'Jakie zabezpieczenie powinno zawsze poprzedzać usunięcie CLI Add-On z produkcyjnego Edge?',
          a: 'B1-B2: Podejrzenie dokładnego diffu i wcześniejsze przetestowanie na routerze laboratoryjnym, aby nic nie utknęło ani nie spadło. Szczegóły Senior: Zweryfikuj semantykę usuwania NETCONF na dopasowanym węźle laboratoryjnym IOS-XE, sprawdź Config Diff pod kątem nieoczekiwanych usunięć sąsiednich bloków i wdróż najpierw w jednej lokalizacji pilotażowej przed usunięciem w całej flocie.'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-pol-central-vs-local
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-central-vs-local',
    {
      title: 'Централізовані й локальні політики — місце виконання на Controller або Edge',
      designBrief:
        'Визначте точну межу виконання централізованих політик Catalyst SD-WAN (площина керування vSmart і поширені на вузли політики площини даних) та локальних політик (маршрутизація на боці сервісів Edge, ACL, QoS).',
      overview:
        'Одна з найпоширеніших помилок на іспитах і в архітектурі SD-WAN — плутати, **де політика налаштовується**, із тим, **де вона фактично виконується**. У Cisco Catalyst SD-WAN: **Centralized Control Policy** працює на **vSmart** (керуючи маршрутами OMP та TLOC у всій фабриці); **Centralized Data Policy та AAR** створюються в Manager/vSmart і **поширюються на WAN Edge** для виконання на рівні пакетів; **Localized Policies** (route-maps, ACL, QoS, policing) прив’язуються до Device Templates/Config Groups і **ніколи не зачіпають vSmart**.',
      keyConcepts: [
        {
          term: 'Centralized Control Policy (виконується на vSmart)',
          detail:
            'Керує **оновленнями маршрутизації OMP** (`vroutes` і `TLOCs`), що надходять на vSmart або виходять із нього. Використовується для топології Hub-and-Spoke, регіональної повнозв’язної мережі, обміну між VPN екстрамережі, ланцюжків сервісів і закріплення пріоритету TLOC. **Нульове навантаження на CPU WAN Edge на кожний пакет.**'
        },
        {
          term: 'Centralized Data Policy / AAR (поширюється з vSmart, виконується на Edge)',
          detail:
            'Налаштовується централізовано в єдиному пакеті політик і передається через OMP/NETCONF до цільових Edge зі списку `site-list`. Перевіряє **пакети даних в апаратному прискорювачі/CEF** для PBR, спрямування DIA NAT, маркування DSCP, policing, Cflowd та перемикання SLA у App-Aware Routing.'
        },
        {
          term: 'Localized Control & Data Policy (безпосередньо на Edge через Manager)',
          detail:
            'Керує **поведінкою поза оверлеєм SD-WAN на боці сервісів**: route-maps для BGP/OSPF/EIGRP, prefix-lists, налаштуванням AS-path, інтерфейсними IPv4/IPv6 ACL, чергами QoS class-maps і локальним дзеркалюванням. Передається виключно через Device Template / Configuration Group і працює, навіть якщо vSmart тимчасово недоступний.'
        }
      ],
      architectureDetails: [
        {
          title: 'Обмеження на одну активну Centralized Policy',
          detail:
            'На vSmart у будь-який момент часу може бути **активною лише ОДНА Centralized Policy** (що містить кілька підполітик `control-policy`, `data-policy`, `app-route-policy` та `cflowd-template`, прив’язаних до різних `site-list`). Ставтеся до неї як до ретельно модульованої головної політики міжмережевого екрана.'
        },
        {
          title: 'Незалежність зон відмови',
          detail:
            'Оскільки **Localized Policies** зберігаються безпосередньо в робочій конфігурації Edge, вони діють необмежено довго, навіть якщо всі vSmart повністю відмовлять. Centralized Control Policies припиняють оновлюватися при падінні всіх vSmart (хоча кешовані маршрути OMP залишаються активними протягом таймера graceful restart).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не розгортайте перетинну фільтрацію маршрутів одночасно в Localized Policy **та** Centralized Control Policy без чіткого розмежування відповідальності — діагностика двічі відфільтрованих префіксів між RIB на Edge та OMP на vSmart подвоює час відновлення (MTTR).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди **клонуйте** поточну активну Centralized Policy перед редагуванням (`Active-v12` -> `Staging-v13`). Якщо активація порушує трафік, повторно активуйте `Active-v12` в один клік без пошуку ручних команд скасування в CLI.'
        }
      ],
      cliTitles: [
        'Перевірка централізованих і локальних політик на Edge (Simulated evidence)',
        'Перевірка Centralized Control Policy на vSmart (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на Edge команда `show sdwan policy from-vsmart` показує активні централізовані Data/AAR-політики (ніколи не Control Policy), тоді як `show policy from-vmanage` на vSmart показує активну Centralized Control Policy, що модифікує оновлення OMP.',
      troubleshooting: [
        {
          symptom: 'Інженер створює нову Centralized Control Policy та натискає Save, але маршрути OMP не змінюються',
          causes: [
            'Політику збережено в Manager, але не **активовано** на vSmart, або їй бракує прив’язки `apply-policy site-list ... control-policy ... in/out`.'
          ],
          resolution: [
            'Перевірте, що статус політики в Manager дорівнює `Active`, і переконайтеся, що `show policy from-vmanage` на vSmart перелічує точну прив’язку `site-list`.'
          ]
        },
        {
          symptom: 'Локальний BGP route-map блокує префікс, який Centralized Policy на vSmart очікує спрямувати',
          causes: [
            'Префікс був відкинутий локально на Edge ще до потрапляння в локальну RIB або таблицю анонсів OMP.'
          ],
          resolution: [
            'Простежте зону відповідальності знизу вгору: (1) локальний route-map/RIB на Edge -> (2) вихідний OMP на Edge -> (3) політика керування `from-vmanage` на vSmart -> (4) вхідний OMP на віддаленому Edge.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця розміщення політик (vSmart проти Edge)',
        objectives: [
          'Зіставити 8 реальних корпоративних вимог із точним типом політики та вузлом виконання'
        ],
        steps: [
          'Класифікуйте: (a) топологія Hub-and-Spoke, (b) черги QoS, (c) M365 DIA NAT, (d) додавання BGP `AS_PATH` prepend, (e) перемикання App SLA, (f) обмін між VRF екстрамережі, (g) інтерфейсний ACL, (h) експорт Cflowd.',
          'Для кожної вимоги зафіксуйте: сімейство політики, вузол виконання, напрямок (`in`/`out`/`from-service`/`from-tunnel`) і команду перевірки в CLI.'
        ]
      },
      interviewQA: [
        {
          q: 'Де фактично виконується Centralized Control Policy — на WAN Edge чи на vSmart?',
          a: 'B1-B2: Вона виконується на контролері vSmart, а не на маршрутизаторах філій. Деталі Senior: vSmart оцінює централізовані політики керування на вході/виході щодо анонсів маршрутів OMP і TLOC, змінюючи те, які префікси/TLOC поширюються до Edge — це звільняє CPU маршрутизаторів філій від складної фільтрації топології.'
        },
        {
          q: 'Чим Centralized Data Policy відрізняється за місцем виконання від Centralized Control Policy?',
          a: 'B1-B2: Політики даних перевіряють реальні пакети трафіку на маршрутизаторі філії, хоча ви налаштовуєте їх централізовано. Деталі Senior: Manager передає централізовану політику даних на vSmart, який розсилає її через OMP цільовим Edge зі списку `site-list`. Потім кожен Edge застосовує правила до кожного пакета в апаратному прискорювачі/CEF (`from-service`, `from-tunnel`, `all`).'
        },
        {
          q: 'Скільки Centralized Policies можуть бути активними на vSmart одночасно?',
          a: 'B1-B2: Лише один активний пакет політики одночасно. Деталі Senior: Цей єдиний активний головний пакет прив’язує кілька модульних підполітик (`control-policy`, `data-policy`, `app-route-policy`) до різних `site-list` та `vpn-list`. Завжди клонуйте активний пакет перед редагуванням, щоб відкат був миттєвим.'
        },
        {
          q: 'Який тип політики продовжує модифікувати маршрути BGP на боці сервісів, навіть якщо всі контролери vSmart недоступні?',
          a: 'B1-B2: Localized Control Policy, тому що вона зберігається безпосередньо на маршрутизаторі Edge. Деталі Senior: Локальні політики (route-maps, prefix-lists, ACL, QoS) доставляються через Device Templates/Configuration Groups безпосередньо в робочу конфігурацію IOS-XE без жодної залежності від vSmart під час роботи.'
        }
      ]
    },
    {
      title: 'Polityki centralne i lokalne — miejsce wykonania na Controller lub Edge',
      designBrief:
        'Ustal dokładną granicę wykonywania centralnych polityk Catalyst SD-WAN (płaszczyzna sterowania vSmart i rozsyłane do węzłów polityki płaszczyzny danych) oraz lokalnych polityk (routing po stronie usług Edge, ACL, QoS).',
      overview:
        'Jednym z najczęstszych błędów egzaminacyjnych i projektowych w SD-WAN jest mylenie **miejsca konfiguracji polityki** z **miejscem jej faktycznego wykonania**. W Cisco Catalyst SD-WAN: **Centralized Control Policy** działa na **vSmart** (modyfikując trasy OMP i TLOC w całym fabricu); **Centralized Data Policy oraz AAR** są tworzone na Manager/vSmart i **wypychane do WAN Edge** do wykonania na poziomie pakietów; **Localized Policies** (route-maps, ACL, QoS, policing) są przypisane do Device Templates/Config Groups i **nigdy nie trafiają na vSmart**.',
      keyConcepts: [
        {
          term: 'Centralized Control Policy (wykonywana na vSmart)',
          detail:
            'Modyfikuje **aktualizacje routingu OMP** (`vroutes` i `TLOCs`) przychodzące do vSmart lub z niego wychodzące. Służy do topologii Hub-and-Spoke, regionalnej pełnej siatki, przecieków między VPN ekstranetu, łańcuchów usług i przypinania preferencji TLOC. **Zero obciążenia CPU na WAN Edge na pojedynczy pakiet.**'
        },
        {
          term: 'Centralized Data Policy / AAR (wypychana przez vSmart, wykonywana na Edge)',
          detail:
            'Tworzona centralnie w jednym pakiecie polityk i dystrybuowana przez OMP/NETCONF do docelowych urządzeń Edge z `site-list`. Ocenia **pakiety danych sprzętowo/w CEF** na potrzeby PBR, kierowania DIA NAT, oznaczania DSCP, policing, Cflowd oraz przełączania SLA w App-Aware Routing.'
        },
        {
          term: 'Localized Control & Data Policy (bezpośrednio na Edge przez Manager)',
          detail:
            'Steruje **zachowaniem poza nakładką SD-WAN po stronie usług**: route-maps dla BGP/OSPF/EIGRP, prefix-lists, strojeniem AS-path, interfejsowymi IPv4/IPv6 ACL, kolejkowaniem QoS class-maps i lokalnym mirroringiem. Wypychana wyłącznie przez Device Template / Configuration Group — działa nawet przy chwilowej niedostępności vSmart.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ograniczenie jednej aktywnej Centralized Policy',
          detail:
            'Na vSmart w danej chwili może być **aktywna tylko JEDNA Centralized Policy** (zawierająca wiele podpolityk `control-policy`, `data-policy`, `app-route-policy` i `cflowd-template` przypisanych do różnych `site-list`). Traktuj ją jak starannie zmodularyzowaną główną politykę zapory.'
        },
        {
          title: 'Niezależność domen awarii',
          detail:
            'Ponieważ **Localized Policies** rezydują bezpośrednio w działającej konfiguracji Edge, utrzymują się bezterminowo nawet przy całkowitej awarii wszystkich vSmart. Centralized Control Policies przestają się aktualizować przy niedostępności wszystkich vSmart (choć buforowane trasy OMP pozostają aktywne w czasie działania timera graceful restart).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wdrażaj nakładającego się filtrowania tras zarówno w Localized Policy, **jak i** w Centralized Control Policy bez udokumentowania odpowiedzialności — diagnostyka dwukrotnie odfiltrowanych prefiksów między RIB na Edge a OMP na vSmart podwaja czas naprawy (MTTR).'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zawsze **klonuj** bieżącą aktywną Centralized Policy przed edycją (`Active-v12` -> `Staging-v13`). Jeśli aktywacja zakłóci ruch, reaktywuj `Active-v12` jednym kliknięciem bez szukania ręcznego cofania w CLI.'
        }
      ],
      cliTitles: [
        'Inspekcja polityk centralnych i lokalnych na urządzeniu Edge (Simulated evidence)',
        'Inspekcja Centralized Control Policy na vSmart (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na Edge `show sdwan policy from-vsmart` wyświetla aktywne centralne polityki Data/AAR (nigdy Control Policy), natomiast `show policy from-vmanage` na vSmart wyświetla aktywną Centralized Control Policy modyfikującą aktualizacje OMP.',
      troubleshooting: [
        {
          symptom: 'Inżynier tworzy nową Centralized Control Policy i klika Save, ale trasy OMP nigdy się nie zmieniają',
          causes: [
            'Polityka została zapisana w Manager, ale nigdy nie została **aktywowana** na vSmart albo brakuje jej powiązania `apply-policy site-list ... control-policy ... in/out`.'
          ],
          resolution: [
            'Zweryfikuj w Manager, czy status polityki to `Active`, i potwierdź, że `show policy from-vmanage` na vSmart wymienia dokładne powiązanie `site-list`.'
          ]
        },
        {
          symptom: 'Lokalna mapa tras BGP blokuje prefiks, którym Centralized Policy na vSmart powinna sterować',
          causes: [
            'Prefiks został odrzucony lokalnie na Edge zanim w ogóle trafił do lokalnej RIB lub tabeli rozgłoszeń OMP.'
          ],
          resolution: [
            'Prześledź odpowiedzialność od dołu do góry: (1) lokalny route-map/RIB na Edge -> (2) wychodzący OMP na Edge -> (3) polityka sterowania `from-vmanage` na vSmart -> (4) przychodzący OMP na zdalnym Edge.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz rozmieszczenia polityk (vSmart vs Edge)',
        objectives: [
          'Przyporządkować 8 rzeczywistych wymagań korporacyjnych do właściwego typu polityki i węzła wykonania'
        ],
        steps: [
          'Sklasyfikuj: (a) topologia Hub-and-Spoke, (b) kolejkowanie QoS, (c) M365 DIA NAT, (d) BGP `AS_PATH` prepend, (e) przełączanie App SLA, (f) przeciek VRF ekstranetu, (g) interfejsowy ACL, (h) eksport Cflowd.',
          'Dla każdego punktu zapisz: rodzinę polityki, węzeł wykonania, kierunek (`in`/`out`/`from-service`/`from-tunnel`) oraz polecenie weryfikacyjne CLI.'
        ]
      },
      interviewQA: [
        {
          q: 'Gdzie faktycznie działa Centralized Control Policy — na WAN Edge czy na vSmart?',
          a: 'B1-B2: Działa na kontrolerze vSmart, a nie na routerach oddziałowych. Szczegóły Senior: vSmart ocenia centralne polityki sterowania na wejściu i wyjściu względem rozgłoszeń tras OMP i TLOC, zmieniając prefiksy i TLOC dystrybuowane do Edge — odciążając CPU routerów oddziałowych od złożonego filtrowania topologii.'
        },
        {
          q: 'Czym Centralized Data Policy różni się miejscem wykonania od Centralized Control Policy?',
          a: 'B1-B2: Polityki danych sprawdzają faktyczne pakiety ruchu na routerze oddziałowym, mimo że tworzy się je centralnie. Szczegóły Senior: Manager przekazuje centralną politykę danych do vSmart, który rozsyła ją przez OMP do docelowych Edge z `site-list`. Następnie każdy Edge stosuje reguły dla każdego pakietu sprzętowo/w CEF (`from-service`, `from-tunnel`, `all`).'
        },
        {
          q: 'Ile Centralized Policies może być aktywnych jednocześnie na vSmart?',
          a: 'B1-B2: Tylko jeden aktywny pakiet polityki naraz. Szczegóły Senior: Ten pojedynczy aktywny pakiet główny wiąże wiele modularnych podpolityk (`control-policy`, `data-policy`, `app-route-policy`) z różnymi `site-list` i `vpn-list`. Zawsze klonuj aktywny pakiet przed edycją, aby wycofanie było natychmiastowe.'
        },
        {
          q: 'Który typ polityki nadal modyfikuje trasy BGP po stronie usług, nawet jeśli wszystkie kontrolery vSmart są nieosiągalne?',
          a: 'B1-B2: Localized Control Policy, ponieważ rezyduje bezpośrednio na routerze Edge. Szczegóły Senior: Polityki lokalne (route-maps, prefix-lists, ACL, QoS) są dostarczane przez Device Templates/Configuration Groups bezpośrednio do działającej konfiguracji IOS-XE bez żadnej zależności od vSmart w czasie pracy.'
        }
      ]
    }
  );

  // =========================================================================
  // 6. sdwan5d1-pol-lists-taxonomy
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-lists-taxonomy',
    {
      title: 'Архітектура списків політик — Site, VPN, Prefix, TLOC, Color, App і SLA-Class',
      designBrief:
        'Стандартизуйте повторно використовувані списки політик Catalyst SD-WAN (Site, VPN, Prefix, TLOC, Color, App, SLA-Class) за допомогою чіткої класифікації назв, неперетинних діапазонів і безпечного контролю масштабу впливу оновлень списків.',
      overview:
        'Кожна централізована політика Catalyst SD-WAN настільки зручна в супроводі, наскільки впорядковані її **Policy Lists**. Замість вбудовування сирих Site ID або підмереж IP у десятки послідовностей, архітектори будують **чисту багаторазову таксономію списків**: `site-list`, `vpn-list`, `prefix-list` (`data-prefix-list` проти `prefix-list`), `tloc-list`, `color-list`, `app-list` та `sla-class`. Оскільки редагування одного списку **негайно оновлює кожну активну політику, що посилається на нього**, дисципліна ведення списків критично важлива.',
      keyConcepts: [
        {
          term: 'Відмінність `prefix-list` і `data-prefix-list`',
          detail:
            'У Catalyst SD-WAN **`prefix-list`** використовується виключно в **Control Policies** (зіставлення маршрутів OMP), тоді як **`data-prefix-list`** застосовується виключно в **Data Policies та AAR** (зіставлення IP-адрес джерела/призначення пакетів). Їх не можна взаємозамінювати між типами політик.'
        },
        {
          term: 'Проєктування числових діапазонів `site-list`',
          detail:
            'Зарезервуйте структуровані числові блоки Site ID ще до Day 1: наприклад, `1–99` DC/Regional Hubs, `100–999` філії Північної Америки, `1000–1999` філії EMEA, `2000–2999` філії APAC, `9000–9099` Lab/Pilot. Чисті діапазони перетворюють визначення `site-list` на лаконічні однорядкові записи (`site-id 1000-1999`).'
        },
        {
          term: 'Розмір і реалістичність `sla-class`',
          detail:
            'Визначайте реалістичні класи SLA, прив’язані до фізики застосунку (наприклад, `SLA-VOICE`: затримка 150ms, втрати 1%, джитер 30ms; `SLA-ERP`: затримка 200ms, втрати 2%). Надмірно жорсткі пороги (наприклад, 5ms затримки на широкосмуговому каналі) спричиняють постійне коливання тунелів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Точність трійки параметрів TLOC-List',
          detail:
            'Запис `tloc-list` вимагає точної трійки: **System IP + Color + Encapsulation (`ipsec`/`gre`)**. Помилка в кольорі (наприклад, `biz-internet` замість `public-internet`) призводить до непомітного неспрацювання всієї послідовності.'
        },
        {
          title: 'Гігієна неперетинних Site-List',
          detail:
            'У Manager один `site-id` ніколи не повинен випадково належати двом конфліктним `site-list`, прив’язаним до одного напрямку політики (наприклад, одночасно `SITES-SPOKE` і `SITES-HUB`). Manager відхиляє перетинні прив’язки `apply-policy` для одного напрямку/типу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зміна `site-list`, `vpn-list` або `sla-class`, на які вже посилається **активна** Centralized Policy, застосовує оновлення **негайно** після підтвердження. Спочатку тестуйте правки на клонованій політиці або лабораторному `site-list`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Експортуйте JSON списків політик через REST API (`/dataservice/template/policy/list/...`) у Git перед масовими змінами, щоб видалені записи можна було відновити дослівно.'
        }
      ],
      cliTitles: [
        'Стандартизована корпоративна таксономія списків політик (Simulated evidence)',
        'Перевірка розпізнаних списків політик на vSmart (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): усі списки політик дотримуються узгоджених префіксів (`SITES-`, `VPN-`, `DPL-`, `PL-`, `TL-`, `CL-`, `SLA-`) без перетину блоків `site-id` у прив’язках політик концентраторів і філій.',
      troubleshooting: [
        {
          symptom: 'Manager відхиляє активацію політики з повідомленням "Overlapping site-list"',
          causes: [
            'Дві різні політики керування або даних одного напрямку застосовано до `site-list`, які обидва містять той самий `site-id` (наприклад, сайт `150`).'
          ],
          resolution: [
            'Проведіть аудит діапазонів `site-list`, розділіть перетинні ID на взаємно виключні списки та збережіть одного чіткого власника на напрямок.'
          ]
        },
        {
          symptom: 'Послідовність Data Policy не нарощує лічильник спрацювань, хоча IP трафіку збігається',
          causes: [
            'Плутанина з `prefix-list` площини керування або помилковий ID `vpn-list`, прив’язаний до Data Policy.',
            'Описка в трійці TLOC (`public-internet` замість `biz-internet`) у `tloc-list`.'
          ],
          resolution: [
            'Перевірте, що `data-prefix-list` містить точну підмережу, і переконайтеся, що 3-компонентний запис кожного елемента `tloc-list` збігається з `show sdwan control local-properties`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Схема глобальної таксономії Site-ID і списків політик',
        objectives: [
          'Побудувати схему Site ID без перетинів для підприємства у 3 регіонах',
          'Визначити стандартизовані префікси назв для всіх 7 типів списків'
        ],
        steps: [
          'Розподіліть діапазони Site ID для Hubs (3 регіони), Branches (3 регіони), сайтів Cloud OnRamp та Lab/Pilot.',
          'Складіть зразкові визначення YAML/CLI для `site-list`, `vpn-list`, `prefix-list`, `data-prefix-list`, `tloc-list`, `color-list` та `sla-class`.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому різниця між `prefix-list` і `data-prefix-list` у Catalyst SD-WAN?',
          a: 'B1-B2: Один призначений для зіставлення маршрутів, а інший — для зіставлення живих пакетів трафіку. Деталі Senior: `prefix-list` працює в Centralized Control Policies (зіставляючи анонсовані маршрути OMP на vSmart), тоді як `data-prefix-list` працює в Data Policies та AAR (зіставляючи IP джерела/призначення пакетів на WAN Edge).'
        },
        {
          q: 'Які три значення однозначно ідентифікують запис `tloc-list`?',
          a: 'B1-B2: System IP маршрутизатора, колір WAN і тип тунелю. Деталі Senior: Кожна трійка TLOC має вигляд `<system-ip> <color> <encap>` (де `encap` — `ipsec` або `gre`). Помилка бодай в одному полі не дає послідовності політики нічого зіставити.'
        },
        {
          q: 'Чому числове планування Site ID економить величезні зусилля надалі?',
          a: 'B1-B2: Воно дає змогу чисто групувати сотні філій за допомогою числових діапазонів. Деталі Senior: Резервування суміжних діапазонів (наприклад, `1–99` Hubs, `100–999` NA, `1000–1999` EMEA) робить `site-list` лаконічними (`1000-1999`), запобігає випадковим помилкам перетину та автоматизує регіональне таргетування політик.'
        },
        {
          q: 'Що відбувається негайно, коли ви редагуєте `sla-class`, уже прив’язаний до активної політики AAR?',
          a: 'B1-B2: Зміна одразу передається на всі активні майданчики, які використовують цей клас SLA. Деталі Senior: Оскільки активні політики посилаються на об’єкти списків у реальному часі, зміна затримки в `SLA-VOICE` зі `150ms` на `30ms` може миттєво викликати перемикання тунелів по всій фабриці в кожній філії, якщо не підготувати спершу новий клонований SLA-об’єкт.'
        }
      ]
    },
    {
      title: 'Architektura list polityk — Site, VPN, Prefix, TLOC, Color, App i SLA-Class',
      designBrief:
        'Ustandaryzuj wielokrotnie używane listy polityk Catalyst SD-WAN (Site, VPN, Prefix, TLOC, Color, App, SLA-Class) przez przejrzystą klasyfikację nazw, rozłączne zakresy i bezpieczną kontrolę zasięgu zmian przy aktualizacji list.',
      overview:
        'Każda centralna polityka Catalyst SD-WAN jest na tyle łatwa w utrzymaniu, na ile uporządkowane są jej **Policy Lists**. Zamiast wpisywać surowe Site ID czy podsieci IP w dziesiątkach sekwencji, architekci tworzą **czystą taksonomię list wielokrotnego użytku**: `site-list`, `vpn-list`, `prefix-list` (`data-prefix-list` vs `prefix-list`), `tloc-list`, `color-list`, `app-list` i `sla-class`. Ponieważ edycja pojedynczej listy **natychmiast aktualizuje każdą aktywną politykę odwołującą się do niej**, dyscyplina zarządzania listami ma kluczowe znaczenie.',
      keyConcepts: [
        {
          term: 'Rozróżnienie `prefix-list` i `data-prefix-list`',
          detail:
            'W Catalyst SD-WAN **`prefix-list`** jest używana wyłącznie w **Control Policies** (dopasowanie tras OMP), natomiast **`data-prefix-list`** wyłącznie w **Data Policies i AAR** (dopasowanie źródłowych/docelowych adresów IP pakietów). Nie można ich zamieniać między typami polityk.'
        },
        {
          term: 'Projektowanie zakresów liczbowych `site-list`',
          detail:
            'Zarezerwuj ustrukturyzowane bloki liczbowe Site ID jeszcze przed Day 1: np. `1–99` DC/Regional Hubs, `100–999` oddziały Ameryki Północnej, `1000–1999` oddziały EMEA, `2000–2999` oddziały APAC, `9000–9099` Lab/Pilot. Przejrzyste zakresy zamieniają definicje `site-list` w zwięzłe jednolinijkowce (`site-id 1000-1999`).'
        },
        {
          term: 'Wymiarowanie i realizm `sla-class`',
          detail:
            'Definiuj realistyczne klasy SLA powiązane z fizyką aplikacji (np. `SLA-VOICE`: opóźnienie 150ms, straty 1%, jitter 30ms; `SLA-ERP`: opóźnienie 200ms, straty 2%). Zbyt agresywne progi (np. 5ms opóźnienia na łączu szerokopasmowym) wywołują ciągłe przełączanie tuneli.'
        }
      ],
      architectureDetails: [
        {
          title: 'Precyzja trójki TLOC-List',
          detail:
            'Wpis `tloc-list` wymaga dokładnej trójki: **System IP + Color + Encapsulation (`ipsec`/`gre`)**. Pomyłka w kolorze (np. `biz-internet` zamiast `public-internet`) sprawia, że cała sekwencja po cichu przestaje dopasowywać ruch.'
        },
        {
          title: 'Higiena rozłącznych Site-List',
          detail:
            'W Manager pojedynczy `site-id` nie może przypadkowo należeć do dwóch kolidujących `site-list` przypisanych do tego samego kierunku polityki (np. jednocześnie `SITES-SPOKE` i `SITES-HUB`). Manager odrzuca nakładające się przypisania `apply-policy` w tym samym kierunku/typie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Modyfikacja `site-list`, `vpn-list` lub `sla-class`, do której odwołuje się już **aktywna** Centralized Policy, wypycha aktualizację **natychmiast** po zatwierdzeniu. Testuj edycje najpierw na sklonowanej polityce lub laboratoryjnej `site-list`.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Eksportuj listy polityk jako JSON przez REST API (`/dataservice/template/policy/list/...`) do Git przed masowymi zmianami, aby usunięte wpisy można było odtworzyć co do znaku.'
        }
      ],
      cliTitles: [
        'Ustandaryzowana firmowa taksonomia list polityk (Simulated evidence)',
        'Weryfikacja rozwiązanych list polityk na vSmart (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): wszystkie listy polityk stosują spójne prefiksy (`SITES-`, `VPN-`, `DPL-`, `PL-`, `TL-`, `CL-`, `SLA-`) bez nakładających się bloków `site-id` w przypisaniach polityk koncentratorów i oddziałów.',
      troubleshooting: [
        {
          symptom: 'Manager odrzuca aktywację polityki z komunikatem "Overlapping site-list"',
          causes: [
            'Dwie różne polityki sterowania lub danych tego samego kierunku zostały przypisane do `site-list`, które obie zawierają ten sam `site-id` (np. lokalizację `150`).'
          ],
          resolution: [
            'Przeprowadź audyt zakresów `site-list`, podziel nakładające się ID na rozłączne listy i utrzymuj jednego wyraźnego właściciela na kierunek.'
          ]
        },
        {
          symptom: 'Sekwencja Data Policy nigdy nie zwiększa licznika trafień, mimo że IP ruchu pasuje',
          causes: [
            'Pomyłka z `prefix-list` płaszczyzny sterowania lub błędny ID `vpn-list` przypisany do Data Policy.',
            'Literówka w trójce TLOC (`public-internet` vs `biz-internet`) w `tloc-list`.'
          ],
          resolution: [
            'Zweryfikuj, czy `data-prefix-list` zawiera dokładną podsieć i potwierdź, że trójka każdego wpisu `tloc-list` zgadza się z `show sdwan control local-properties`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt globalnej taksonomii Site-ID i list polityk',
        objectives: [
          'Zbudować rozłączny schemat Site ID dla przedsiębiorstwa w 3 regionach',
          'Zdefiniować ustandaryzowane prefiksy nazw dla wszystkich 7 typów list'
        ],
        steps: [
          'Przydziel zakresy Site ID dla Hubs (3 regiony), Branches (3 regiony), lokalizacji Cloud OnRamp oraz Lab/Pilot.',
          'Przygotuj przykładowe definicje YAML/CLI dla `site-list`, `vpn-list`, `prefix-list`, `data-prefix-list`, `tloc-list`, `color-list` i `sla-class`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica między `prefix-list` a `data-prefix-list` w Catalyst SD-WAN?',
          a: 'B1-B2: Jedna służy do dopasowywania tras, a druga do dopasowywania pakietów bieżącego ruchu. Szczegóły Senior: `prefix-list` działa wewnątrz Centralized Control Policies (dopasowując rozgłaszane trasy OMP na vSmart), natomiast `data-prefix-list` działa wewnątrz Data Policies i AAR (dopasowując źródłowe/docelowe IP pakietów na WAN Edge).'
        },
        {
          q: 'Jakie trzy wartości jednoznacznie identyfikują wpis `tloc-list`?',
          a: 'B1-B2: System IP routera, kolor WAN i typ tunelu. Szczegóły Senior: Każda trójka TLOC ma postać `<system-ip> <color> <encap>` (gdzie `encap` to `ipsec` lub `gre`). Błąd choćby w jednym polu uniemożliwia dopasowanie czegokolwiek przez sekwencję polityki.'
        },
        {
          q: 'Dlaczego liczbowe planowanie Site ID oszczędza ogrom nakładu pracy w przyszłości?',
          a: 'B1-B2: Pozwala czysto grupować setki oddziałów przy użyciu zakresów liczbowych. Szczegóły Senior: Rezerwowanie ciągłych zakresów (np. `1–99` Hubs, `100–999` NA, `1000–1999` EMEA) utrzymuje zwięzłość `site-list` (`1000-1999`), zapobiega przypadkowym błędom nakładania się i automatyzuje regionalne kierowanie polityk.'
        },
        {
          q: 'Co dzieje się natychmiast po edycji `sla-class`, która jest już przypięta do aktywnej polityki AAR?',
          a: 'B1-B2: Zmiana zostaje od razu wypchnięta do wszystkich działających lokalizacji używających tej klasy SLA. Szczegóły Senior: Ponieważ aktywne polityki odwołują się do obiektów list na żywo, zmiana opóźnienia `SLA-VOICE` ze `150ms` na `30ms` może natychmiast wywołać przełączenie tuneli w całym fabricu w każdym oddziale, o ile nie przygotuje się zmiany najpierw w sklonowanym obiekcie SLA.'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-pol-ctrl-hub-spoke
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-ctrl-hub-spoke',
    {
      title: 'Централізована політика керування — фільтрація топології Hub-and-Spoke й ізоляція філій',
      designBrief:
        'Створіть на vSmart чітку централізовану політику керування Hub-and-Spoke, що блокує прямі тунелі та маршрути між філіями й спрямовує весь міжфілійний трафік через два взаєморезервовані концентратори ЦОД.',
      overview:
        'Типово Cisco Catalyst SD-WAN формує **повнозв’язну (full-mesh)** оверлейну мережу, де кожна філія вивчає TLOC та маршрути OMP усіх інших філій. Заради суворої **відповідності вимогам безпеки, інспекції IPS, економії CPU малопотужних маршрутизаторів філій або великого масштабу (1000+ сайтів)** архітектори переводять фабрику на **Hub-and-Spoke** через **Centralized Control Policy** на vSmart — фільтруючи TLOC філій і переписуючи наступний вузол маршрутів філій на **TLOC концентратора** (або анонсуючи лише сумарні чи типові маршрути від концентратора).',
      keyConcepts: [
        {
          term: 'Напрямок: `out` до `site-list SPOKES`',
          detail:
            'Застосовуйте фільтрацію топології Hub-and-Spoke у напрямку **`out`** до `site-list SITES-SPOKES` на vSmart. Це зберігає видимість маршрутів і TLOC кожної філії для **концентраторів** (і vSmart), але видаляє TLOC інших філій перед надсиланням оновлень до кожної окремої філії.'
        },
        {
          term: 'Два стилі реалізації: фільтрація TLOC проти переписування наступного вузла',
          detail:
            'Стиль A **(відкидання Route+TLOC з маршрутом `0.0.0.0/0` або сумаризацією від Hub)**: найкраще масштабується — філії зберігають лише маршрути Hub і ніколи не будують тунелів IPsec/BFD між філіями. Стиль B **(переписування `tloc-list` на TLOC концентраторів)**: зберігає конкретні префікси філій у RIB філій, але примушує пересилати трафік через Hub.'
        },
        {
          term: 'Перевага зменшення кількості тунелів',
          detail:
            'Повнозв’язна мережа з 1000 філій створює до ~500 000 пар тунелів між філіями. Перехід на Hub-and-Spoke скорочує кількість сеансів BFD/IPsec на філії до **2–4 тунелів на філію** (лише до резервованих концентраторів), суттєво стабілізуючи бюджетне обладнання філій.'
        }
      ],
      architectureDetails: [
        {
          title: 'Обробка винятків для прямого зв’язку між філіями',
          detail:
            'Ніколи не додавайте десятки ситуативних винятків у сувору політику Hub-and-Spoke. Якщо VoIP або відео потребують прямого медіапотоку між філіями, переведіть ці філії до **Regional Mesh** або виділеної топології для окремого `vpn-list`.'
        },
        {
          title: 'Увага на `default-action reject` проти `accept`',
          detail:
            'Завжди додавайте явні послідовності, що дозволяють **TLOC концентраторів і префікси концентраторів**, перед `default-action reject`. Необережний `reject` без дозволу на TLOC концентраторів миттєво ізолює кожну філію.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Розрахуйте пропускну здатність DC Hub, канали WAN та місткість сеансів IPsec під **пропускання 100% міжфілійного трафіку через концентратор**, перш ніж вмикати Hub-and-Spoke. Недостатньо потужні концентратори миттєво стають вузьким місцем за затримкою.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Спершу прив’яжіть політику Hub-and-Spoke до пілотного `site-list` із 2–3 філій. Перевірте, що `show sdwan bfd sessions` прибирає пари між філіями, а ping між філіями проходить через Hub; миттєвий відкат виконується клонуванням або повторною активацією попередньої політики.'
        }
      ],
      cliTitles: [
        'Політика керування Hub-and-Spoke на vSmart (фільтрація TLOC і маршрутів) (Simulated evidence)',
        'Перевірка побудови тунелів філією виключно до концентраторів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на будь-якому Edge філії команди `show sdwan bfd sessions` та `show sdwan omp tlocs` показують **лише System IP концентраторів** (`10.255.0.1`, `10.255.0.2`); міжфілійний трафік чисто проходить через Hub.',
      troubleshooting: [
        {
          symptom: 'Філії втрачають увесь зв’язок із DC Hub одразу після активації `CP-HUB-AND-SPOKE`',
          causes: [
            'Пропущено послідовність 20 (`match tloc site-list SITES-HUBS`), через що `default-action reject` відфільтрував також TLOC концентраторів!'
          ],
          resolution: [
            'Негайно повторно активуйте попередню Centralized Policy для відновлення сервісу, додайте явну послідовність `match tloc site-list SITES-HUBS -> accept` і повторіть перевірку на пілотних сайтах.'
          ]
        },
        {
          symptom: 'Трафік між філіями все одно будує прямі тунелі IPsec попри увімкнений Hub-and-Spoke',
          causes: [
            'Політику випадково застосовано **`in`** на концентраторах замість **`out`** на `SITES-SPOKES`, або Site ID однієї з філій відсутній у `SITES-SPOKES`.'
          ],
          resolution: [
            'Перевірте `apply-policy site-list SITES-SPOKES control-policy ... out` на vSmart і переконайтеся, що Site ID кожної філії входить до `SITES-SPOKES`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація політики керування Hub-and-Spoke',
        objectives: [
          'Скласти безпечну політику Hub-and-Spoke із `default-action reject`',
          'Перевірити ізоляцію TLOC філій і досяжність Hub'
        ],
        steps: [
          'Напишіть `CP-HUB-AND-SPOKE`, що дозволяє маршрути Hub і TLOC Hub (обидва у `vpn 10`) із `default-action reject`.',
          'Перевірте, що саме ламається при видаленні послідовності 20 (`match tloc`).',
          'Простежте шлях ping від Branch 101 до Branch 102 командою `traceroute vrf 10`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому потрібні ОБИДВІ послідовності — `match route` І `match tloc` — при створенні політики Hub-and-Spoke із `default-action reject`?',
          a: 'B1-B2: Тому що маршрути вказують філії, де розташовані мережі, а TLOC визначають, із якими маршрутизаторами дозволено будувати тунелі. Деталі Senior: В OMP маршрути рекурсивно розпізнаються через TLOC. Якщо дозволити маршрути Hub, але дати `default-action reject` відкинути TLOC концентраторів, маршрути стануть невизначеними, і філія миттєво втратить усі тунелі до Hub.'
        },
        {
          q: 'Як Hub-and-Spoke допомагає малопотужним маршрутизаторам філій у масштабі 1000+ майданчиків?',
          a: 'B1-B2: Він різко зменшує кількість тунелів VPN, які кожна невелика філія мусить тримати відкритими. Деталі Senior: Повнозв’язна сітка масштабується як O(N²) за кількістю пар тунелів оверлею. Hub-and-Spoke обмежує стан IPsec/BFD філії лише 2–4 TLOC концентраторів, зберігаючи CPU, пам’ять і стабільність DTLS/BFD.'
        },
        {
          q: 'Коли варто використовувати `action accept` із переписуванням Hub TLOC, а коли — відкидати маршрути філій і анонсувати лише Hub `0.0.0.0/0`?',
          a: 'B1-B2: Сумаризація або типовий маршрут Hub роблять таблиці маршрутизації філій мінімальними; переписування залишає окремі маршрути філій видимими. Деталі Senior: Типовий або сумарний маршрут дає найчистіше масштабування й найменший обсяг оновлень OMP. Використовуйте переписування next-hop TLOC лише тоді, коли філіям справді потрібна видимість префіксів кожної філії за умови проходження через Hub.'
        },
        {
          q: 'Який головний ризик для продуктивності при переведенні повнозв’язної фабрики в Hub-and-Spoke?',
          a: 'B1-B2: Кожен дзвінок або передавання файлів між філіями тепер іде через центр обробки даних, що додає затримку й навантаження. Деталі Senior: Переконайтеся, що пропускна здатність WAN концентратора, продуктивність шифрування та місткість міжмережевого екрана розраховані на піковий міжфілійний трафік; розглядайте Regional Mesh, коли критична регіональна затримка.'
        }
      ]
    },
    {
      title: 'Centralna polityka sterowania — filtrowanie topologii Hub-and-Spoke i izolacja oddziałów',
      designBrief:
        'Utwórz na vSmart przejrzystą centralną politykę sterowania Hub-and-Spoke, która blokuje bezpośrednie tunele i trasy między oddziałami oraz kieruje cały ruch międzyoddziałowy przez dwa wzajemnie redundantne koncentratory DC.',
      overview:
        'Domyślnie Cisco Catalyst SD-WAN buduje nakładkę w **pełnej siatce (full-mesh)**, w której każdy oddział uczy się TLOC i tras OMP każdego innego oddziału. Ze względu na ścisłą **zgodność z wymogami bezpieczeństwa, inspekcję IPS, słabsze routery w oddziałach lub dużą skalę (1000+ lokalizacji)** architekci przekształcają fabric w **Hub-and-Spoke** poprzez **Centralized Control Policy** na vSmart — filtrując TLOC oddziałów i przepisując następny skok tras oddziałów na **TLOC koncentratora** (lub rozgłaszając tylko trasy sumaryczne/domyślne z koncentratora).',
      keyConcepts: [
        {
          term: 'Kierunek: `out` do `site-list SPOKES`',
          detail:
            'Stosuj filtrowanie topologii Hub-and-Spoke w kierunku **`out`** do `site-list SITES-SPOKES` na vSmart. Pozwala to zachować widoczność tras i TLOC każdego oddziału dla **koncentratorów** (i vSmart), jednocześnie usuwając TLOC innych oddziałów przed wysłaniem aktualizacji do oddziału.'
        },
        {
          term: 'Dwa style implementacji: filtracja TLOC kontra przepisanie następnego skoku',
          detail:
            'Styl A **(odrzucenie Route+TLOC z trasą `0.0.0.0/0` lub sumaryczną z Hub)**: najczystsza skala — oddziały przechowują wyłącznie trasy Hub i nigdy nie budują tuneli IPsec/BFD między oddziałami. Styl B **(przepisanie `tloc-list` na TLOC koncentratorów)**: zachowuje konkretne prefiksy oddziałów w ich RIB, wymuszając jednocześnie przekazywanie przez Hub.'
        },
        {
          term: 'Korzyść ze zmniejszenia liczby tuneli',
          detail:
            'Pełna siatka dla 1000 oddziałów generuje do ~500 000 par tuneli między oddziałami. Przejście na Hub-and-Spoke redukuje sesje BFD/IPsec w oddziale do **2–4 tuneli na oddział** (tylko do redundantnych koncentratorów), radykalnie stabilizując budżetowy sprzęt oddziałowy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Obsługa wyjątków dla bezpośredniego ruchu między oddziałami',
          detail:
            'Nigdy nie dodawaj dziesiątek doraźnych wyjątków do ścisłej polityki Hub-and-Spoke. Jeśli ruch VoIP lub wideo wymaga bezpośredniego połączenia między oddziałami, przenieś te oddziały do **Regional Mesh** lub dedykowanej topologii dla osobnej `vpn-list`.'
        },
        {
          title: 'Uwaga na `default-action reject` kontra `accept`',
          detail:
            'Zawsze umieszczaj jawną sekwencję zezwalającą na **TLOC koncentratorów i prefiksy koncentratorów** przed `default-action reject`. Nieostrożne `reject` bez zezwolenia na TLOC koncentratorów natychmiast odetnie każdy oddział.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zwymiaruj przepustowość DC Hub, pasmo WAN i pojemność sesji IPsec pod kątem **przepuszczania 100% ruchu międzyoddziałowego przez koncentrator** przed wymuszeniem Hub-and-Spoke. Niedowymiarowane koncentratory natychmiast stają się wąskim gardłem opóźnień.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przypnij politykę Hub-and-Spoke początkowo do pilotażowej `site-list` obejmującej 2–3 oddziały. Sprawdź, czy `show sdwan bfd sessions` usuwa pary między oddziałami, a ping między oddziałami przechodzi przez Hub; natychmiastowe wycofanie polega na sklonowaniu lub reaktywacji poprzedniej polityki.'
        }
      ],
      cliTitles: [
        'Polityka sterowania Hub-and-Spoke na vSmart (filtracja TLOC i tras) (Simulated evidence)',
        'Weryfikacja budowania przez oddział tuneli wyłącznie do koncentratorów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na dowolnym urządzeniu Edge oddziału polecenia `show sdwan bfd sessions` i `show sdwan omp tlocs` wyświetlają **wyłącznie System IP koncentratorów** (`10.255.0.1`, `10.255.0.2`); ruch międzyoddziałowy przechodzi czysto przez Hub.',
      troubleshooting: [
        {
          symptom: 'Oddziały tracą całą łączność z DC Hub natychmiast po aktywacji `CP-HUB-AND-SPOKE`',
          causes: [
            'Pominięto sekwencję 20 (`match tloc site-list SITES-HUBS`), wskutek czego `default-action reject` odfiltrował także TLOC koncentratorów!'
          ],
          resolution: [
            'Natychmiast reaktywuj poprzednią Centralized Policy, aby przywrócić usługę, dodaj jawną sekwencję `match tloc site-list SITES-HUBS -> accept` i przetestuj ponownie w lokalizacjach pilotażowych.'
          ]
        },
        {
          symptom: 'Ruch między oddziałami nadal tworzy bezpośrednie tunele IPsec mimo włączonego Hub-and-Spoke',
          causes: [
            'Polityka została przypadkowo przypięta **`in`** na koncentratorach zamiast **`out`** na `SITES-SPOKES` lub brakuje Site ID jednego oddziału w `SITES-SPOKES`.'
          ],
          resolution: [
            'Zweryfikuj `apply-policy site-list SITES-SPOKES control-policy ... out` na vSmart i upewnij się, że Site ID każdego oddziału znajduje się w `SITES-SPOKES`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja polityki sterowania Hub-and-Spoke',
        objectives: [
          'Napisać bezpieczną politykę Hub-and-Spoke z `default-action reject`',
          'Zweryfikować izolację TLOC oddziałów i osiągalność Hub'
        ],
        steps: [
          'Napisz `CP-HUB-AND-SPOKE` zezwalającą na trasy Hub i TLOC Hub (oba w `vpn 10`) z `default-action reject`.',
          'Potwierdź, co przestaje działać po usunięciu sekwencji 20 (`match tloc`).',
          'Prześledź trasę pinga z Branch 101 do Branch 102 za pomocą `traceroute vrf 10`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego przy tworzeniu polityki Hub-and-Spoke z `default-action reject` potrzebne są ZARÓWNO `match route`, JAK I `match tloc`?',
          a: 'B1-B2: Ponieważ trasy informują oddział, gdzie znajdują się sieci, a TLOC określają, z którymi routerami wolno budować tunele. Szczegóły Senior: W OMP trasy są rozwiązywane rekurencyjnie do TLOC. Jeśli zezwolisz na trasy Hub, lecz pozwolisz `default-action reject` odrzucić TLOC koncentratorów, trasy staną się nierozwiązywalne i oddział natychmiast straci wszystkie tunele do Hub.'
        },
        {
          q: 'W jaki sposób Hub-and-Spoke pomaga słabszym routerom oddziałowym w skali ponad 1000 lokalizacji?',
          a: 'B1-B2: Gwałtownie zmniejsza liczbę tuneli VPN, które każdy mały oddział musi utrzymywać otwarte. Szczegóły Senior: Pełna siatka skaluje się jak O(N²) par tuneli nakładki. Hub-and-Spoke ogranicza stan IPsec/BFD oddziału jedynie do 2–4 TLOC koncentratorów, oszczędzając CPU, pamięć i stabilizując DTLS/BFD.'
        },
        {
          q: 'Kiedy warto użyć `action accept` z przepisaniem Hub TLOC, a kiedy odrzucić trasy oddziałów i rozgłaszać tylko Hub `0.0.0.0/0`?',
          a: 'B1-B2: Sumaryzacja lub domyślna trasa Hub utrzymuje malutkie tablice routingu w oddziałach; przepisywanie zachowuje widoczność poszczególnych tras oddziałów. Szczegóły Senior: Trasa domyślna lub sumaryczna zapewnia najczystszą skalowalność i najmniejszy narzut aktualizacji OMP. Przepisanie next-hop TLOC stosuj tylko wtedy, gdy oddziały naprawdę muszą widzieć prefiksy innych oddziałów przy przejściu przez Hub.'
        },
        {
          q: 'Jakie jest główne ryzyko wydajnościowe przy przełączaniu fabricu z pełnej siatki na Hub-and-Spoke?',
          a: 'B1-B2: Każde połączenie głosowe lub transfer pliku między oddziałami przechodzi teraz przez centrum danych, zwiększając opóźnienie i obciążenie. Szczegóły Senior: Upewnij się, że pasmo WAN koncentratora, wydajność szyfrowania i pojemność zapory są zwymiarowane pod szczytowy ruch międzyoddziałowy; rozważ Regional Mesh tam, gdzie liczy się opóźnienie regionalne.'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-pol-ctrl-regional-mesh
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-ctrl-regional-mesh',
    {
      title: 'Централізована політика керування — регіональна повнозв’язна мережа й міжрегіональний транзит через концентратор',
      designBrief:
        'Спроєктуйте багаторегіональну топологію Catalyst SD-WAN із прямими повнозв’язними з’єднаннями в межах кожного регіону (NA, EMEA, APAC) і примусовим спрямуванням міжрегіонального трафіку через резервовані регіональні концентратори.',
      overview:
        'Глобальні підприємства рідко обирають чистий **full-mesh** (надто багато міжконтинентальних тунелів BFD через нестабільний широкосмуговий доступ) або чистий **Hub-and-Spoke** (зайва затримка від петлі через центр усередині однієї країни). Оптимальним балансом є **Regional Full-Mesh з міжрегіональним транзитом через Hub**: філії в EMEA будують пряму повнозв’язну сітку між собою та з концентраторами EMEA, тоді як трафік із EMEA до APAC прямує за маршрутом **EMEA Hub -> APAC Hub** надійними магістральними або приватними каналами.',
      keyConcepts: [
        {
          term: 'Поєднання `site-list` і `tloc-list` у межах регіону',
          detail:
            'Створіть по одній політиці керування на кожен регіон (наприклад, `CP-REGION-EMEA`, застосовану `out` до `SITES-EMEA-BRANCH`). Дозвольте **(1)** маршрути та TLOC від `SITES-EMEA-*` напряму, **(2)** дозвольте префікси віддаленого регіону з **переписуванням їхнього наступного вузла TLOC** на `TL-EMEA-HUBS`, і **(3)** відхиліть прямі TLOC філій віддалених регіонів.'
        },
        {
          term: 'Міжрегіональний повнозв’язний рівень між концентраторами (Hub-to-Hub)',
          detail:
            'Самі регіональні концентратори отримують **повнозв’язну досяжність до всіх інших регіональних концентраторів** (`CP-REGIONAL-HUBS`), утворюючи високопродуктивну глобальну транзитну магістраль без розкриття TLOC філій на весь світ.'
        },
        {
          term: 'Виграш у масштабуванні BFD та IPsec',
          detail:
            'У фабриці з 3 регіонів × 200 філій (600 сайтів) чистий full-mesh будує ~180 000 пар тунелів між філіями; Regional Mesh скорочує кількість тунелів на **~67%**, зберігаючи низьку внутрішньорегіональну затримку для голосу та відео.'
        }
      ],
      architectureDetails: [
        {
          title: 'Симетричний паритет міжрегіональних політик',
          detail:
            'Обидва регіони мають застосовувати **дзеркально симетричні політики**. Якщо EMEA переписує маршрути APAC на концентратори EMEA, то APAC так само повинен переписувати маршрути EMEA на концентратори APAC — інакше зворотні пакети намагатимуться оминути магістраль або непомітно губитимуться.'
        },
        {
          title: 'Резервування двох концентраторів усередині кожного регіону',
          detail:
            'Додавайте **обидва** TLOC — основного та резервного регіональних концентраторів — до `TL-EMEA-HUBS` (через `set tloc-list` або різні значення preference), щоб відмова одного регіонального Hub чисто перемикала міжрегіональний транзит на його регіонального партнера.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Переконайтеся, що кожен магістральний канал Hub-to-Hub (наприклад, MPLS/ExpressRoute/Direct Connect) **не відфільтрований** власною політикою концентратора. Якщо концентраторам бракує прямих TLOC Hub-to-Hub, міжрегіональний транзит повністю зупиняється.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Активуйте `CP-REGION-EMEA` спершу на одній пілотній філії в кожному регіоні. Виконайте міжрегіональний `traceroute vrf 10` (підтверджуючи шлях `Spoke-EMEA -> Hub-EMEA -> Hub-APAC -> Spoke-APAC`), перш ніж розгортати на весь регіональний `site-list`.'
        }
      ],
      cliTitles: [
        'Політика регіональної сітки EMEA та міжрегіонального транзиту через Hub (Simulated evidence)',
        'Перевірка прямого регіонального й закріпленого за Hub міжрегіонального шляху (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): внутрішньорегіональний маршрут EMEA `10.110.10.0/24` розпізнається безпосередньо на TLOC сусідньої філії EMEA; міжрегіональний маршрут APAC `10.210.10.0/24` розпізнається на `TL-EMEA-HUBS` без жодного прямого тунелю BFD до філій APAC на філії EMEA.',
      troubleshooting: [
        {
          symptom: 'Філія EMEA нормально досягає сайтів EMEA, але втрачає весь трафік до філій APAC',
          causes: [
            'Послідовність 20 переписує маршрути APAC на `TL-EMEA-HUBS`, але TLOC із `TL-EMEA-HUBS` були відкинуті або Hub-EMEA не має маршруту/тунелю до Hub-APAC.'
          ],
          resolution: [
            'Переконайтеся, що послідовність 30 включає `SITES-EMEA-ALL` (який містить EMEA Hubs), і перевірте в `show sdwan bfd sessions` на Hub-EMEA, що сеанс до Hub-APAC у стані UP.'
          ]
        },
        {
          symptom: 'Асиметрична міжрегіональна затримка (EMEA->APAC іде через Hubs, APAC->EMEA іде напряму)',
          causes: [
            'Дзеркальну політику `CP-REGION-APAC` не було активовано для `SITES-APAC-BRANCH`.'
          ],
          resolution: [
            'Активуйте симетричну політику керування APAC і перевірте, що переходи `traceroute` в обох напрямках збігаються з парами регіональних концентраторів.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: 2-регіональна сітка із симетричним міжрегіональним транзитом через Hub',
        objectives: [
          'Скласти симетричні політики `CP-REGION-EMEA` та `CP-REGION-APAC`',
          'Перевірити зменшення кількості тунелів порівняно з чистим full-mesh'
        ],
        steps: [
          'Обчисліть загальну кількість пар тунелів BFD для 2 регіонів × 50 філій у Full-Mesh проти Regional Mesh (+2 концентратори на регіон).',
          'Напишіть обидві політики `CP-REGION-EMEA` і `CP-REGION-APAC` із `set tloc-list`, що вказує на локальні регіональні Hubs.',
          'Простежте прямий і зворотний шляхи пакетів між `EMEA-BR10` та `APAC-BR20`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому глобальні підприємства обирають Regional Mesh замість чистого Full-Mesh і чистого Hub-and-Spoke?',
          a: 'B1-B2: Він залишає локальний трафік швидким і прямим, а далекомагістральний трафік безпечно спрямовує через великі регіональні концентратори. Деталі Senior: Regional Mesh різко зменшує кількість міжконтинентальних тунелів BFD/IPsec, утримує мінімальну затримку VoIP/відео всередині регіону та спрямовує міжконтинентальний трафік продуманими магістралями Hub-to-Hub.'
        },
        {
          q: 'Чому в `CP-REGION-EMEA` правило `set tloc-list TL-EMEA-HUBS` чисто спрацьовує для маршрутів APAC?',
          a: 'B1-B2: Воно вказує філіям EMEA надсилати будь-який трафік до APAC на концентратор EMEA замість спроб дістатися APAC напряму. Деталі Senior: vSmart переписує атрибут наступного вузла TLOC у маршруті OMP перед експортом до філій EMEA, примушуючи міжрегіональний транзит іти через Hub при збереженні видимості конкретних префіксів APAC.'
        },
        {
          q: 'Що станеться, якщо забути розгорнути дзеркальну політику в APAC?',
          a: 'B1-B2: В один бік трафік іде через концентратори, а в зворотний намагається йти напряму, що сповільнює або ламає застосунки. Деталі Senior: Асиметрична міжрегіональна маршрутизація обходить магістральний QoS і інспекцію міжмережевих екранів у зворотному напрямку та ускладнює діагностику; завжди розгортайте регіональні політики симетрично.'
        },
        {
          q: 'Скільки активних записів `apply-policy` для control-policy існує в 3-регіональній сітці?',
          a: 'B1-B2: Одна вихідна політика на групу філій кожного регіону плюс доступ між концентраторами. Деталі Senior: Три неперетинні прив’язки `site-list` філій (`EMEA`, `NA`, `APAC`) усередині єдиного активного пакета Centralized Policy, тоді як концентратори зберігають повну міжрегіональну досяжність.'
        }
      ]
    },
    {
      title: 'Centralna polityka sterowania — regionalna pełna siatka i tranzyt międzyregionalny przez koncentrator',
      designBrief:
        'Zaprojektuj wieloregionalną topologię Catalyst SD-WAN z bezpośrednią pełną siatką połączeń w każdym regionie (NA, EMEA, APAC) i wymuszonym kierowaniem ruchu międzyregionalnego przez redundantne koncentratory regionalne.',
      overview:
        'Globalne przedsiębiorstwa rzadko chcą czystej **pełnej siatki** (zbyt wiele międzykontynentalnych tuneli BFD na niestabilnym łączu szerokopasmowym) lub czystego **Hub-and-Spoke** (niepotrzebne opóźnienie przez objazd w obrębie jednego kraju). Złotym środkiem jest **Regional Full-Mesh z tranzytem międzyregionalnym przez Hub**: oddziały w EMEA łączą się bezpośrednio w pełnej siatce ze sobą i koncentratorami EMEA, natomiast ruch z EMEA do APAC przechodzi trasą **EMEA Hub -> APAC Hub** po niezawodnych łączach szkieletowych lub prywatnych.',
      keyConcepts: [
        {
          term: 'Parowanie `site-list` i `tloc-list` w obrębie regionu',
          detail:
            'Utwórz po jednej polityce sterowania na region (np. `CP-REGION-EMEA` przypiętą `out` do `SITES-EMEA-BRANCH`). Zezwól **(1)** na trasy i TLOC z `SITES-EMEA-*` bezpośrednio, **(2)** przepuść prefiksy z odległych regionów, **przepisując ich następny skok TLOC** na `TL-EMEA-HUBS`, oraz **(3)** odrzuć bezpośrednie TLOC oddziałów ze zdalnych regionów.'
        },
        {
          term: 'Międzyregionalna pełna siatka między koncentratorami (Hub-to-Hub)',
          detail:
            'Same koncentratory regionalne otrzymują **osiągalność w pełnej siatce do wszystkich pozostałych koncentratorów regionalnych** (`CP-REGIONAL-HUBS`), tworząc wysokowydajny globalny szkielet tranzytowy bez ujawniania TLOC oddziałów globalnie.'
        },
        {
          term: 'Zysk ze skalowania BFD i IPsec',
          detail:
            'W fabricu złożonym z 3 regionów × 200 oddziałów (600 lokalizacji) czysta pełna siatka buduje ~180 000 par oddział–oddział; Regional Mesh redukuje tunele o **~67%**, zachowując niskie opóźnienia wewnątrz regionu dla głosu i wideo.'
        }
      ],
      architectureDetails: [
        {
          title: 'Symetryczny parytet polityk międzyregionalnych',
          detail:
            'Oba regiony muszą stosować **lustrzanie symetryczne polityki**. Jeśli EMEA przepisuje trasy APAC na koncentratory EMEA, to APAC musi analogicznie przepisywać trasy EMEA na koncentratory APAC — w przeciwnym razie pakiety powrotne mogą próbować ominąć szkielet lub po cichu ginąć.'
        },
        {
          title: 'Redundancja dwóch koncentratorów wewnątrz każdego regionu',
          detail:
            'Uwzględnij **oba** TLOC — głównego i zapasowego koncentratora regionalnego — w `TL-EMEA-HUBS` (poprzez `set tloc-list` lub różne wartości preferencji), aby awaria pojedynczego Hub regionalnego czysto przełączyła tranzyt międzyregionalny na jego regionalnego partnera.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zweryfikuj, czy każde łącze szkieletowe Hub-to-Hub (np. MPLS/ExpressRoute/Direct Connect) **nie jest odfiltrowane** przez własną politykę koncentratora. Jeśli koncentratory nie mają bezpośrednich TLOC Hub-to-Hub, tranzyt międzyregionalny całkowicie przestaje działać.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Aktywuj `CP-REGION-EMEA` najpierw w jednym oddziale pilotażowym na region. Wykonaj międzyregionalny `traceroute vrf 10` (potwierdzając trasę `Spoke-EMEA -> Hub-EMEA -> Hub-APAC -> Spoke-APAC`), zanim wdrożysz politykę na pełną regionalną `site-list`.'
        }
      ],
      cliTitles: [
        'Polityka regionalnej siatki EMEA i tranzytu międzyregionalnego przez Hub (Simulated evidence)',
        'Weryfikacja bezpośredniej ścieżki regionalnej i kierowanej przez Hub ścieżki międzyregionalnej (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): wewnątrzregionalna trasa EMEA `10.110.10.0/24` rozwiązuje się bezpośrednio na TLOC sąsiedniego oddziału EMEA; międzyregionalna trasa APAC `10.210.10.0/24` rozwiązuje się na `TL-EMEA-HUBS` bez ani jednego bezpośredniego tunelu BFD do oddziałów APAC na oddziale EMEA.',
      troubleshooting: [
        {
          symptom: 'Oddział EMEA osiąga lokalizacje EMEA bez problemu, ale odrzuca cały ruch do oddziałów APAC',
          causes: [
            'Sekwencja 20 przepisuje trasy APAC na `TL-EMEA-HUBS`, ale TLOC z `TL-EMEA-HUBS` zostały odrzucone albo Hub-EMEA nie ma trasy/tunelu do Hub-APAC.'
          ],
          resolution: [
            'Potwierdź, że sekwencja 30 obejmuje `SITES-EMEA-ALL` (zawierającą koncentratory EMEA), i sprawdź w `show sdwan bfd sessions` na Hub-EMEA, czy sesja do Hub-APAC jest w stanie UP.'
          ]
        },
        {
          symptom: 'Asymetryczne opóźnienie międzyregionalne (EMEA->APAC idzie przez Hubs, APAC->EMEA idzie bezpośrednio)',
          causes: [
            'Lustrzana polityka `CP-REGION-APAC` nie została aktywowana dla `SITES-APAC-BRANCH`.'
          ],
          resolution: [
            'Aktywuj symetryczną politykę sterowania APAC i zweryfikuj, czy przeskoki `traceroute` w obu kierunkach odpowiadają parom koncentratorów regionalnych.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Siatka 2-regionalna z symetrycznym tranzytem międzyregionalnym przez Hub',
        objectives: [
          'Napisać symetryczne polityki `CP-REGION-EMEA` i `CP-REGION-APAC`',
          'Zweryfikować redukcję liczby tuneli względem czystej pełnej siatki'
        ],
        steps: [
          'Oblicz łączną liczbę par tuneli BFD dla 2 regionów × 50 oddziałów w Full-Mesh kontra Regional Mesh (+2 koncentratory na region).',
          'Napisz obie polityki `CP-REGION-EMEA` oraz `CP-REGION-APAC` z `set tloc-list` wskazującym lokalne koncentratory regionalne.',
          'Prześledź ścieżkę pakietów tam i z powrotem między `EMEA-BR10` a `APAC-BR20`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego globalne przedsiębiorstwa wybierają Regional Mesh zamiast zarówno czystego Full-Mesh, jak i czystego Hub-and-Spoke?',
          a: 'B1-B2: Ponieważ ruch lokalny pozostaje szybki i bezpośredni, a ruch dalekiego zasięgu bezpiecznie przechodzi przez duże koncentratory regionalne. Szczegóły Senior: Regional Mesh radykalnie redukuje międzykontynentalny stan tuneli BFD/IPsec, utrzymuje minimalne opóźnienia VoIP/wideo wewnątrz regionu i kieruje ruch międzykontynentalny przez zaprojektowane magistrale Hub-to-Hub.'
        },
        {
          q: 'Dlaczego w `CP-REGION-EMEA` reguła `set tloc-list TL-EMEA-HUBS` czysto obsługuje trasy APAC?',
          a: 'B1-B2: Nakazuje oddziałom EMEA wysyłać wszelki ruch do APAC przez koncentrator EMEA zamiast próbować łączyć się z APAC bezpośrednio. Szczegóły Senior: vSmart przepisuje atrybut następnego skoku TLOC w trasie OMP przed eksportem do oddziałów EMEA, wymuszając tranzyt międzyregionalny przez Hub przy zachowaniu widoczności konkretnych prefiksów APAC.'
        },
        {
          q: 'Co się stanie, jeśli zapomnisz wdrożyć lustrzaną politykę w APAC?',
          a: 'B1-B2: W jedną stronę ruch pójdzie przez koncentratory, a w drugą spróbuje iść bezpośrednio, powodując spowolnienie lub awarie aplikacji. Szczegóły Senior: Asymetryczny routing międzyregionalny omija szkieletowy QoS i inspekcję zapory w kierunku powrotnym oraz utrudnia diagnostykę; zawsze wdrażaj polityki regionalne symetrycznie.'
        },
        {
          q: 'Ile aktywnych wpisów `apply-policy` dla control-policy istnieje w siatce 3-regionalnej?',
          a: 'B1-B2: Jedna polityka wychodząca na grupę oddziałów w każdym regionie plus dostęp między koncentratorami. Szczegóły Senior: Trzy rozłączne powiązania `site-list` oddziałów (`EMEA`, `NA`, `APAC`) wewnątrz jednego aktywnego pakietu Centralized Policy, przy zachowaniu pełnej osiągalności międzyregionalnej przez koncentratory.'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-pol-ctrl-extranet-svc
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-ctrl-extranet-svc',
    {
      title: 'Централізована політика керування — VPN екстрамережі, ланцюжки сервісів і включення міжмережевого екрана',
      designBrief:
        'Спроєктуйте на vSmart динамічні ланцюжки сервісів SD-WAN (`set service fw`) для прозорого включення міжмережевих екранів зі збереженням стану, IPS або балансувальників між філіями й VPN ЦОД або партнерської екстрамережі.',
      overview:
        'У традиційних мережах WAN спрямування трафіку філій через централізований міжмережевий екран вимагало крихких обхідних рішень PBR, додаткових тунелів GRE або виділених транзитних VLAN на кожному маршрутизаторі. Cisco Catalyst SD-WAN автоматизує **Service Chaining** безпосередньо в **площині керування OMP**: DC Hub Edge анонсує **Service Route** (`service FW vpn 10 tloc ...`) в OMP, а Centralized Control Policy на vSmart встановлює `set service fw vpn 10` для цільових префіксів — динамічно спрямовуючи відповідний трафік через міжмережевий екран з автоматичним аварійним перемиканням.',
      keyConcepts: [
        {
          term: 'Анонсування маршруту сервісу OMP (OMP Service Route)',
          detail:
            'На DC Hub Edge, підключеному до міжмережевого екрана (наприклад, `10.10.200.1`), команда `sdwan omp service fw` (або `service netsvc1`–`netsvc5`) анонсує доступність міжмережевого екрана, його **TLOC** і стан справності до vSmart. Якщо міжмережевий екран перестає відповідати на відстеження або BFD, Edge автоматично відкликає сервісний маршрут.'
        },
        {
          term: 'Дія `set service` на vSmart проти `export-to`',
          detail:
            'Використовуйте **`set service fw`**, коли пакети залишаються всередині **того самого VPN** (наприклад, інспекція трафіку філія–філія або філія–ЦОД). Поєднуйте з **`export-to`** або термінуйте кілька VPN на окремих інтерфейсах міжмережевого екрана під час переходу між різними VPN (екстрамережа).'
        },
        {
          term: 'Вимога двосторонньої симетрії',
          detail:
            'Ланцюжки сервісів із міжмережевим екраном зі збереженням стану **мають застосовуватися симетрично**: трафік Branch-A -> Branch-B **і** Branch-B -> Branch-A повинні обидва мати `set service fw`. Застосування `set service` лише в одному напрямку миттєво спричиняє відкидання пакетів через розрив стану TCP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Уникнення петель ланцюжків сервісів на Hub',
          detail:
            'Ніколи не застосовуйте `set service fw` у напрямку **`out` до самого Hub Edge** для трафіку, що вже виходить із міжмережевого екрана в бік LAN ЦОД! Обмежуйте політику керування виключно **`SITES-SPOKES`** (або межами `from-service`), щоб пакети, які повертаються з міжмережевого екрана, пересилалися безпосередньо до місця призначення.'
        },
        {
          title: 'Резервований ланцюжок із двома міжмережевими екранами',
          detail:
            'Підключайте **два** Hub Edge (або два вузли міжмережевих екранів), які анонсують однаковий тип `service fw` із **TLOC preference** (Active/Standby) або ECMP (синхронізований кластер). Перевіряйте, що обидва маршрути `service fw` відображаються в `show sdwan omp services` на vSmart.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Завжди підтверджуйте, що міжмережевий екран дозволяє трафік **hairpin / через той самий інтерфейс** (або використовує окремі внутрішній і зовнішній підінтерфейси) відповідно до вашого проєкту `svc`. Неправильно налаштовані правила зон на міжмережевому екрані непомітно відкидають пакети ланцюжка, тоді як в OMP усе виглядає повністю зеленим.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Спочатку прив’яжіть `CP-SVC-CHAIN-FW` до одного пілотного `vpn-list` (наприклад, VPN 20 IoT/Test) і перевірте журнали сеансів зі збереженням стану на міжмережевому екрані. Відкат виконується повторною активацією попередньої Centralized Policy на vSmart — жодних змін кабелів на міжмережевому екрані не потрібно.'
        }
      ],
      cliTitles: [
        'Анонс сервісу на Hub + політика Service Chaining на vSmart (Simulated evidence)',
        'Перевірка сервісних маршрутів OMP і префіксів у ланцюжку (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp services` показує сервіс `fw` зі статусом `C,I,R`, що вказує на `TL-HUB-FW-PAIR`; `show sdwan omp routes vpn 10 10.10.100.0/24 detail` відображає прикріплену мітку `service fw`, яка спрямовує трафік через міжмережевий екран.',
      troubleshooting: [
        {
          symptom: 'Філії надсилають пакети до міжмережевого екрана на Hub, але зворотний трафік не завершує встановлення TCP',
          causes: [
            'Політику ланцюжка сервісів застосовано лише з одного боку (наприклад, тільки Branch->DC без DC->Branch), що спричиняє асиметричне відкидання на міжмережевому екрані зі збереженням стану.'
          ],
          resolution: [
            'Перевірте, що і пряма, і зворотна послідовності маршрутів збігаються з міткою сервісу міжмережевого екрана, та перегляньте журнали сеансів на міжмережевому екрані щодо асиметричних відкидань SYN/ACK.'
          ]
        },
        {
          symptom: 'Трафік непомітно втрачається, коли міжмережевий екран зависає, хоча інтерфейс Hub Edge залишається у стані UP',
          causes: [
            'Сервісному маршруту на Hub бракує відстеження IP SLA / BFD щодо наступного вузла міжмережевого екрана `10.10.200.1`.'
          ],
          resolution: [
            'Прив’яжіть `track` / перевірку працездатності BFD до сервісного інтерфейсу міжмережевого екрана, щоб OMP негайно відкликав сервісний маршрут `fw` у разі відмови пристрою.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєкт симетричного ланцюжка сервісів із двома Hub і міжмережевими екранами',
        objectives: [
          'Зобразити потік сервісних маршрутів OMP `service fw` для трафіку філія–ЦОД та філія–філія',
          'Спроєктувати відстеження відкликання при відмові'
        ],
        steps: [
          'Накресліть Branch-A, Branch-B, Hub-Edge-1/2 та FW-1/2 у VPN 10, показавши, де мітка OMP `fw` прикріплюється і де знімається.',
          'Складіть `CP-SVC-CHAIN-FW`, обмежену виключно `SITES-BRANCH-ALL out` із використанням `TL-HUB-FW-PAIR`.',
          'Задокументуйте поведінку трафіку, коли `FW-1` зависає (відстеження відкликання -> `FW-2`).'
        ]
      },
      interviewQA: [
        {
          q: 'Чим SD-WAN OMP Service Chaining відрізняється від традиційного PBR на маршрутизаторах для включення міжмережевого екрана?',
          a: 'B1-B2: Він автоматично спрямовує трафік через міжмережевий екран засобами площини керування маршрутизацією й забезпечує перемикання при відмові без громіздких ручних ACL. Деталі Senior: Hub Edge анонсує доступність міжмережевого екрана як сервісний маршрут OMP (`service fw`). vSmart динамічно додає цей сервісний атрибут до відповідних префіксів — усуваючи покрокові правила PBR та забезпечуючи автоматичне відкликання при відмові міжмережевого екрана.'
        },
        {
          q: 'Чому `set service fw` ніколи не можна застосовувати до власних маршрутів Hub Edge після міжмережевого екрана?',
          a: 'B1-B2: Інакше трафік, що виходить із міжмережевого екрана, може зациклитися і знову повернутися в нього. Деталі Senior: Обмеження `CP-SVC-CHAIN-FW` областю `SITES-BRANCH-ALL out` гарантує, що лише віддалені філії переписують наступний вузол на TLOC міжмережевого екрана, запобігаючи петлям на самому Hub Edge.'
        },
        {
          q: 'Що відбувається, якщо ввімкнути ланцюжок сервісів лише в одному напрямку трафіку через міжмережевий екран зі збереженням стану?',
          a: 'B1-B2: З’єднання розриваються, бо міжмережевий екран бачить лише половину обміну. Деталі Senior: Асиметричні зворотні пакети оминають таблицю сеансів міжмережевого екрана, що викликає відкидання або скидання зворотних пакетів ACK. Завжди включайте обидва напрямки симетрично через той самий активний міжмережевий екран (або синхронізовану пару HA).'
        },
        {
          q: 'Яка команда CLI підтверджує, що vSmart і Edge вивчили анонсований сервіс міжмережевого екрана?',
          a: 'B1-B2: `show sdwan omp services` показує зареєстровані сервіси міжмережевого екрана та їхній статус. Деталі Senior: Поєднуйте `show sdwan omp services` (перевіряючи статус `C,I,R` і TLOC) із `show sdwan omp routes vpn 10 <prefix> detail`, щоб переконатися, що цільовий префікс справді має мітку `service fw`.'
        }
      ]
    },
    {
      title: 'Centralna polityka sterowania — VPN ekstranetu, łańcuchy usług i włączenie zapory',
      designBrief:
        'Zaprojektuj na vSmart dynamiczne łańcuchy usług SD-WAN (`set service fw`) do przezroczystego włączania zapór stanowych, IPS lub mechanizmów równoważenia obciążenia między oddziałami a VPN centrum danych lub ekstranetu partnera.',
      overview:
        'W tradycyjnych sieciach WAN wymuszenie przejścia ruchu oddziałowego przez centralną zaporę wymagało kruchych obejść PBR, dodatkowych tuneli GRE lub dedykowanych VLAN-ów tranzytowych na każdym routerze. Cisco Catalyst SD-WAN automatyzuje **Service Chaining** bezpośrednio w **płaszczyźnie sterowania OMP**: DC Hub Edge rozgłasza **Service Route** (`service FW vpn 10 tloc ...`) do OMP, a Centralized Control Policy na vSmart ustawia `set service fw vpn 10` dla docelowych prefiksów — dynamicznie kierując pasujący ruch przez zaporę z automatycznym przełączaniem awaryjnym.',
      keyConcepts: [
        {
          term: 'Rozgłaszanie trasy usługi OMP (OMP Service Route)',
          detail:
            'Na DC Hub Edge podłączonym do zapory (np. `10.10.200.1`) konfiguracja `sdwan omp service fw` (lub `service netsvc1`–`netsvc5`) rozgłasza osiągalność zapory, jej **TLOC** i stan działania do vSmart. Gdy zapora przestaje odpowiadać na śledzenie/BFD, Edge automatycznie wycofuje trasę usługi.'
        },
        {
          term: 'Akcja `set service` na vSmart kontra `export-to`',
          detail:
            'Używaj **`set service fw`**, gdy pakiety pozostają w obrębie **tego samego VPN** (np. inspekcja oddział–oddział lub oddział–DC). Łącz z **`export-to`** lub zakańczaj wiele VPN na osobnych interfejsach zapory przy przejściu między różnymi VPN (ekstranet).'
        },
        {
          term: 'Wymóg dwukierunkowej symetrii',
          detail:
            'Łańcuchy usług z zaporą stanową **muszą być stosowane symetrycznie**: ruch Branch-A -> Branch-B **oraz** Branch-B -> Branch-A muszą oba mieć `set service fw`. Użycie `set service` tylko w jednym kierunku natychmiast powoduje odrzucenia stanowe TCP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Unikanie pętli łańcucha usług na koncentratorze',
          detail:
            'Nigdy nie stosuj `set service fw` w kierunku **`out` do samego Hub Edge** dla ruchu opuszczającego już zaporę w stronę LAN centrum danych! Ograniczaj politykę sterowania ściśle do **`SITES-SPOKES`** (lub granic `from-service`), aby pakiety wracające z zapory były kierowane bezpośrednio do celu.'
        },
        {
          title: 'Redundantny łańcuch z dwiema zaporami',
          detail:
            'Podłącz **dwa** Hub Edge (lub dwa węzły zapór) rozgłaszające ten sam typ `service fw` z **TLOC preference** (Active/Standby) lub ECMP (zsynchronizowany klaster). Zweryfikuj, czy obie trasy `service fw` widnieją w `show sdwan omp services` na vSmart.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zawsze potwierdzaj, że zapora zezwala na ruch **hairpin / przez ten sam interfejs** (lub używa osobnych podinterfejsów inside/outside) zgodnie z projektem `svc`. Błędnie skonfigurowane reguły stref na zaporze po cichu odrzucają pakiety łańcucha, podczas gdy w OMP wszystko świeci na zielono.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przypnij `CP-SVC-CHAIN-FW` najpierw do pojedynczej pilotażowej `vpn-list` (np. VPN 20 IoT/Test) i zweryfikuj logi sesji stanowych na zaporze. Wycofanie odbywa się przez reaktywację poprzedniej Centralized Policy na vSmart — bez żadnych zmian okablowania zapory.'
        }
      ],
      cliTitles: [
        'Rozgłaszanie usługi na Hub + polityka Service Chaining na vSmart (Simulated evidence)',
        'Weryfikacja tras usług OMP i prefiksów w łańcuchu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp services` pokazuje usługę `fw` ze statusem `C,I,R` wskazującą na `TL-HUB-FW-PAIR`; `show sdwan omp routes vpn 10 10.10.100.0/24 detail` wyświetla dołączoną etykietę `service fw` kierującą ruch przez zaporę.',
      troubleshooting: [
        {
          symptom: 'Oddziały wysyłają pakiety do zapory na Hub, ale ruch powrotny nigdy nie kończy uzgadniania TCP',
          causes: [
            'Polityka łańcucha usług została zastosowana tylko po jednej stronie (np. tylko Branch->DC bez DC->Branch), powodując asymetryczne odrzucenie na zaporze stanowej.'
          ],
          resolution: [
            'Zweryfikuj, czy zarówno sekwencja w przód, jak i powrotna dopasowują etykietę usługi zapory, oraz sprawdź logi sesji na zaporze pod kątem asymetrycznych odrzuceń SYN/ACK.'
          ]
        },
        {
          symptom: 'Ruch wpada w czarną dziurę, gdy zapora zawiesza się mimo aktywnego interfejsu na Hub Edge',
          causes: [
            'Trasie usługi na Hub brakuje śledzenia IP SLA / BFD względem następnego skoku zapory `10.10.200.1`.'
          ],
          resolution: [
            'Powiąż `track` / monitorowanie BFD z interfejsem usługi zapory, aby OMP natychmiast wycofał trasę usługi `fw` po awarii urządzenia.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt symetrycznego łańcucha usług z dwoma Hub i zaporami',
        objectives: [
          'Rozrysować przepływ tras OMP `service fw` dla ruchu oddział–DC oraz oddział–oddział',
          'Zaprojektować śledzenie wycofania w razie awarii'
        ],
        steps: [
          'Narysuj Branch-A, Branch-B, Hub-Edge-1/2 oraz FW-1/2 w VPN 10, pokazując miejsce dołączania i zdejmowania etykiety OMP `fw`.',
          'Napisz `CP-SVC-CHAIN-FW` ograniczoną ściśle do `SITES-BRANCH-ALL out` z użyciem `TL-HUB-FW-PAIR`.',
          'Udokumentuj zachowanie ruchu po zawieszeniu się `FW-1` (śledzenie wycofania -> `FW-2`).'
        ]
      },
      interviewQA: [
        {
          q: 'Czym SD-WAN OMP Service Chaining różni się od tradycyjnego PBR na routerach przy włączaniu zapory?',
          a: 'B1-B2: Automatycznie kieruje ruch przez zaporę z poziomu płaszczyzny sterowania routingiem i obsługuje przełączanie awaryjne bez kłopotliwych ręcznych ACL. Szczegóły Senior: Hub Edge rozgłasza osiągalność zapory jako trasę usługi OMP (`service fw`). vSmart dynamicznie dołącza ten atrybut usługi do pasujących prefiksów — eliminując reguły PBR skok po skoku i zapewniając automatyczne wycofanie po awarii zapory.'
        },
        {
          q: 'Dlaczego `set service fw` nie wolno nigdy stosować w stronę własnych tras Hub Edge wychodzących za zaporą?',
          a: 'B1-B2: W przeciwnym razie ruch opuszczający zaporę mógłby zostać wysłany z powrotem do zapory w nieskończonej pętli. Szczegóły Senior: Ograniczenie `CP-SVC-CHAIN-FW` do `SITES-BRANCH-ALL out` zapewnia, że wyłącznie zdalne oddziały przepisują następny skok na TLOC zapory, zapobiegając pętlom na samym Hub Edge.'
        },
        {
          q: 'Co się stanie, jeśli włączysz łańcuch usług tylko w jednym kierunku ruchu przez zaporę stanową?',
          a: 'B1-B2: Połączenia przestają działać, ponieważ zapora widzi tylko połowę konwersacji. Szczegóły Senior: Asymetryczne pakiety powrotne omijają tablicę sesji zapory, wywołując odrzucenia lub resety zwrotnych pakietów ACK. Zawsze włączaj oba kierunki symetrycznie przez tę samą aktywną zaporę (lub zsynchronizowaną parę HA).'
        },
        {
          q: 'Które polecenie CLI potwierdza, że vSmart i Edge nauczyły się rozgłoszonej usługi zapory?',
          a: 'B1-B2: `show sdwan omp services` pokazuje zarejestrowane usługi zapory i ich status. Szczegóły Senior: Połącz `show sdwan omp services` (weryfikując status `C,I,R` i TLOC) z `show sdwan omp routes vpn 10 <prefix> detail`, aby potwierdzić, że docelowy prefiks rzeczywiście niesie etykietę `service fw`.'
        }
      ]
    }
  );

  // =========================================================================
  // 10. sdwan5d1-pol-ctrl-tloc-pinning
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-ctrl-tloc-pinning',
    {
      title: 'Централізована політика керування — спрямування вхідного трафіку через пріоритет TLOC і фільтрацію',
      designBrief:
        'За допомогою пріоритету TLOC у централізованій політиці керування vSmart, пріоритету маршруту OMP та зіставлення `originator` забезпечте передбачуваний вибір вхідного каналу WAN у мережах із двома концентраторами й кількома операторами.',
      overview:
        'У Cisco Catalyst SD-WAN алгоритм **вибору найкращого шляху OMP** оцінює **вищий Route Preference** (типово `0`) і **вищий TLOC Preference** (типово `0`) **раніше**, ніж переходить до ECMP чи кількості тунелів. Змінюючи TLOC або Route Preference на **vSmart** (не торкаючись конфігурацій філій), архітектори можуть закріпити вхідний трафік із 500 філій на основному каналі **MPLS**, надати перевагу **Hub-1 над Hub-2** у межах регіону або миттєво вивести маршрутизатор на обслуговування.',
      keyConcepts: [
        {
          term: 'Порядок вибору найкращого шляху OMP (правила Preference)',
          detail:
            'Ключові критерії розв’язання нічиїх на Edge/vSmart: **(1)** Active/Valid TLOC, **(2)** **Administrative Distance** (локальна RIB перемагає без політики), **(3)** **Вищий OMP Route Preference** (типово 0), **(4)** **Вищий TLOC Preference** (типово 0), **(5)** Origin Type (`connected > static > eBGP > OSPF intra/inter > OSPF ext > EIGRP > iBGP`), **(6)** Originator IP (найменший). Для обох полів Preference перемагає більше значення!'
        },
        {
          term: 'Радіус впливу Route Preference проти TLOC Preference',
          detail:
            '**`set tloc-action` / `tloc preference`** впливає на **кожен маршрут**, що використовує цей канал WAN або Edge (ідеально для Primary/Standby DC Hubs). **`set preference`** у послідовності `match route` впливає **лише на зіставлені префікси** (ідеально для спрямування однієї підмережі ERP до Hub-1 зі збереженням голосу на Hub-2).'
        },
        {
          term: 'Локальний `preference` проти централізованого `control-policy`',
          detail:
            'Інженери можуть задавати `tloc-preference` локально на інтерфейсі чи в конфігурації OMP на Hub Edge **або** централізовано на vSmart. Віддавайте перевагу **централізованим політикам vSmart**, коли різним регіонам філій потрібні **різні** пріоритети концентраторів (наприклад, EMEA надає перевагу Франкфурту, NA — Далласу).'
        }
      ],
      architectureDetails: [
        {
          title: 'Закріплення Active/Standby Hub для кожного регіону',
          detail:
            'Через `apply-policy site-list SITES-EMEA out` встановіть `preference 200` на маршрутах концентратора у Франкфурті та `preference 100` на маршрутах концентратора в Далласі. Для `site-list SITES-NA out` інвертуйте значення. Жодних локальних змін на жодному з концентраторів не потрібно.'
        },
        {
          title: 'Збереження резервних шляхів (`send-path-limit`)',
          detail:
            'Переконайтеся, що vSmart анонсує філіям **обидва** шляхи — основний (`200`) і резервний (`100`) (`send-path-limit >= 4`) — оскільки типово vSmart **надсилає лише найкращі шляхи**, тож переконайтеся, що `send-backup-paths` увімкнено, якщо покладаєтеся на резервні шляхи з нижчим пріоритетом для миттєвого локального перемикання!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не використовуйте закріплення `preference` так, щоб ненавмисно перекрити **активну політику App-Aware Routing (AAR)** — пам’ятайте, що OMP **Route/TLOC Preference** визначає, який **наступний вузол Edge** буде обрано, тоді як **AAR** вирішує, який **справний тунель за кольором/SLA** понесе потік до цього Edge.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Задавайте значення preference із чітким кроком (`300`, `200`, `100`, `50`), щоб аварійні перевизначення можна було вставити без перенумерації. Клонуйте активну політику перед зміною пріоритетів, аби відкат виконувався в один клік.'
        }
      ],
      cliTitles: [
        'Закріплення вхідного TLOC і Route Preference на vSmart (Simulated evidence)',
        'Підтвердження OMP Preference та наявності резервного шляху (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.100.0/24 detail` показує Hub-1 (`10.255.0.1`) із `preference 200` і статусом `C,I,R` (встановлений) та Hub-2 (`10.255.0.2`) із `preference 100`, збереженим як резервний.',
      troubleshooting: [
        {
          symptom: 'Філія нормально використовує Hub-1, але при відмові Hub-1 переходить на Hub-2 кілька секунд',
          causes: [
            'На vSmart вимкнено `send-backup-paths`, тому vSmart анонсував лише єдиний маршрут із найвищим пріоритетом (`200`), доки Hub-1 не відкликав його.'
          ],
          resolution: [
            'Увімкніть `send-backup-paths` у секції `omp` на vSmart, щоб резервні шляхи заздалегідь перебували у таблицях філій для перемикання за частки секунди.'
          ]
        },
        {
          symptom: 'Вищий `tloc preference` на кольорі MPLS здається проігнорованим для певних префіксів філії',
          causes: [
            'На іншому Hub/originator встановлено вищий **Route Preference** (який оцінюється *раніше* за TLOC preference), або PBR із Data Policy перекриває CEF.'
          ],
          resolution: [
            'Перегляньте `show sdwan omp routes vpn 10 <prefix> detail`, щоб спершу перевірити Route Preference, потім TLOC Preference, і виконайте `show sdwan policy data-policy-filter`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Багаторегіональне закріплення вхідного пріоритету',
        objectives: [
          'Закріпити філії NA за Hub-1 (`200`), а філії EMEA за Hub-2 (`200`) через політику vSmart',
          'Перевірити порядок критеріїв розв’язання нічиїх OMP'
        ],
        steps: [
          'Напишіть два блоки `control-policy` (`CP-NA-PREF`, `CP-EMEA-PREF`), використовуючи зіставлення `originator` та `preference 200/100`.',
          'Перевірте, який Hub переможе, якщо Hub-1 має Route Preference `100` + TLOC Preference `500`, а Hub-2 має Route Preference `200` + TLOC Preference `100`.',
          'Підтвердьте, чому на vSmart має бути ввімкнено `send-backup-paths`.'
        ]
      },
      interviewQA: [
        {
          q: 'Під час вибору найкращого шляху OMP перемагає БІЛЬШЕ чи МЕНШЕ значення preference?',
          a: 'B1-B2: Перемагає більше — так само, як BGP Local Preference. Деталі Senior: Обидва параметри — OMP **Route Preference** (типово 0) і **TLOC Preference** (типово 0) — надають перевагу **більшому** числовому значенню, і Route Preference оцінюється *раніше* за TLOC Preference.'
        },
        {
          q: 'Коли варто віддати перевагу централізованій політиці пріоритетів на vSmart замість локального задання `tloc-preference` на Hub Edge?',
          a: 'B1-B2: Щоразу, коли різним регіонам потрібно надавати перевагу різним концентраторам. Деталі Senior: Локальний `tloc-preference` анонсує однаковий пріоритет усім. Централізована політика vSmart, застосована `out` для кожного регіонального `site-list`, дозволяє EMEA обирати Hub-EMEA, а NA — Hub-NA без змін у конфігураціях Hub.'
        },
        {
          q: 'У чому різниця області дії між `set preference` у `match route` і `match tloc`?',
          a: 'B1-B2: Route preference впливає на конкретні підмережі; TLOC preference впливає на весь трафік, що прямує до цього маршрутизатора чи каналу. Деталі Senior: Використовуйте `match tloc` для відведення трафіку з усього маршрутизатора або вибору основного/резервного Hub; використовуйте `match route` для інженерії окремих префіксів (наприклад, закріплення однієї підмережі ERP за конкретним ЦОД).'
        },
        {
          q: 'Чому `send-backup-paths` важливий при розгортанні пріоритетів Active/Standby Hub?',
          a: 'B1-B2: Щоб філії вже знали резервний концентратор до того, як основний відмовить. Деталі Senior: Без `send-backup-paths` vSmart приховує резервні шляхи з нижчим пріоритетом, доки основний не буде відкликано. Його увімкнення тримає резервні маршрути готовими для швидкого перемикання після відмови BFD.'
        }
      ]
    },
    {
      title: 'Centralna polityka sterowania — kierowanie ruchem przychodzącym przez preferencję TLOC i filtrację',
      designBrief:
        'Za pomocą preferencji TLOC w centralnej polityce sterowania vSmart, preferencji trasy OMP i dopasowania `originator` zapewnij przewidywalny wybór przychodzącego łącza WAN w sieciach z dwoma koncentratorami i wieloma operatorami.',
      overview:
        'W Cisco Catalyst SD-WAN **wybór najlepszej trasy OMP** ocenia **wyższą wartość Route Preference** (domyślnie `0`) oraz **wyższą wartość TLOC Preference** (domyślnie `0`) **zanim** przejdzie do ECMP lub liczby tuneli. Modyfikując preferencję TLOC lub trasy na **vSmart** (bez dotykania konfiguracji oddziałów), architekci mogą przypiąć ruch przychodzący z 500 oddziałów do głównego łącza **MPLS**, preferować **Hub-1 nad Hub-2** w danym regionie albo natychmiast odprowadzić ruch z routera przed pracami serwisowymi.',
      keyConcepts: [
        {
          term: 'Kolejność wyboru najlepszej trasy OMP (reguły Preference)',
          detail:
            'Kluczowe kryteria rozstrzygające na Edge/vSmart: **(1)** Active/Valid TLOC, **(2)** **Administrative Distance** (lokalna RIB wygrywa bez polityki), **(3)** **Wyższa OMP Route Preference** (domyślnie 0), **(4)** **Wyższa TLOC Preference** (domyślnie 0), **(5)** Origin Type (`connected > static > eBGP > OSPF intra/inter > OSPF ext > EIGRP > iBGP`), **(6)** Originator IP (najniższe). Dla obu pól Preference wygrywa wyższa wartość!'
        },
        {
          term: 'Zasięg rażenia Route Preference kontra TLOC Preference',
          detail:
            '**`set tloc-action` / `tloc preference`** wpływa na **każdą trasę** korzystającą z tego łącza WAN lub Edge (idealne dla Primary/Standby DC Hubs). **`set preference`** w sekwencji `match route` dotyczy **wyłącznie dopasowanych prefiksów** (idealne do skierowania jednej podsieci ERP na Hub-1 przy pozostawieniu głosu na Hub-2).'
        },
        {
          term: 'Lokalna `preference` kontra centralna `control-policy`',
          detail:
            'Inżynierowie mogą ustawiać `tloc-preference` lokalnie na interfejsie lub w konfiguracji OMP na Hub Edge **albo** centralnie na vSmart. Wybieraj **centralne polityki vSmart**, gdy różne regiony oddziałów muszą mieć **różne** preferencje koncentratorów (np. EMEA preferuje Frankfurt, NA preferuje Dallas).'
        }
      ],
      architectureDetails: [
        {
          title: 'Przypinanie Active/Standby Hub według regionu',
          detail:
            'Przez `apply-policy site-list SITES-EMEA out` ustaw `preference 200` dla tras koncentratora we Frankfurcie i `preference 100` dla tras koncentratora w Dallas. Dla `site-list SITES-NA out` odwróć te wartości. Żadne lokalne zmiany na koncentratorach nie są potrzebne.'
        },
        {
          title: 'Zachowanie ścieżek zapasowych (`send-path-limit`)',
          detail:
            'Upewnij się, że vSmart rozgłasza oddziałom **obie** ścieżki — główną (`200`) i zapasową (`100`) (`send-path-limit >= 4`) — pamiętaj, że domyślnie vSmart **wysyła tylko najlepsze ścieżki**, więc potwierdź włączenie `send-backup-paths`, gdy polegasz na zapasowych ścieżkach o niższej preferencji dla natychmiastowego przełączania lokalnego!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie używaj przypinania `preference` tak, aby przypadkowo nadpisać **aktywną politykę App-Aware Routing (AAR)** — pamiętaj, że OMP **Route/TLOC Preference** decyduje o wyborze **węzła następnego skoku Edge**, natomiast **AAR** decyduje, który **zdrowy tunel według koloru/SLA** przeniesie przepływ do tego Edge.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Planuj wartości preference w równych krokach (`300`, `200`, `100`, `50`), aby awaryjne nadpisania można było wstawić bez przenumerowywania. Sklonuj aktywną politykę przed zmianą preferencji, aby wycofanie trwało jedno kliknięcie.'
        }
      ],
      cliTitles: [
        'Przypinanie przychodzącej preferencji TLOC i trasy na vSmart (Simulated evidence)',
        'Potwierdzenie preferencji OMP oraz obecności ścieżki zapasowej (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.100.0/24 detail` wskazuje Hub-1 (`10.255.0.1`) z `preference 200` oznaczony jako `C,I,R` (zainstalowany) oraz Hub-2 (`10.255.0.2`) z `preference 100` zachowany jako ścieżka zapasowa.',
      troubleshooting: [
        {
          symptom: 'Oddział korzysta z Hub-1 poprawnie, ale po awarii Hub-1 przełącza się na Hub-2 dopiero po kilku sekundach',
          causes: [
            'Na vSmart wyłączono `send-backup-paths`, więc vSmart rozgłaszał wyłącznie pojedynczą trasę o najwyższej preferencji (`200`), dopóki Hub-1 jej nie wycofał.'
          ],
          resolution: [
            'Włącz `send-backup-paths` w sekcji `omp` na vSmart, aby ścieżki zapasowe pozostawały wstępnie zainstalowane w oddziałach dla przełączania w ułamku sekundy.'
          ]
        },
        {
          symptom: 'Wyższa `tloc preference` na kolorze MPLS wydaje się ignorowana dla części prefiksów oddziału',
          causes: [
            'Wyższa **Route Preference** (oceniana *przed* TLOC preference) jest ustawiona na innym Hub/originatorze albo PBR z Data Policy nadpisuje CEF.'
          ],
          resolution: [
            'Sprawdź `show sdwan omp routes vpn 10 <prefix> detail`, aby zweryfikować najpierw Route Preference, następnie TLOC Preference, a potem `show sdwan policy data-policy-filter`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wieloregionalne przypinanie preferencji ruchu przychodzącego',
        objectives: [
          'Przypiąć oddziały NA do Hub-1 (`200`), a oddziały EMEA do Hub-2 (`200`) przez politykę vSmart',
          'Zweryfikować kolejność kryteriów rozstrzygających OMP'
        ],
        steps: [
          'Napisz dwa bloki `control-policy` (`CP-NA-PREF`, `CP-EMEA-PREF`), wykorzystując dopasowanie `originator` oraz `preference 200/100`.',
          'Sprawdź, który Hub wygra, jeśli Hub-1 ma Route Preference `100` + TLOC Preference `500`, a Hub-2 ma Route Preference `200` + TLOC Preference `100`.',
          'Potwierdź, dlaczego na vSmart należy włączyć `send-backup-paths`.'
        ]
      },
      interviewQA: [
        {
          q: 'W wyborze najlepszej trasy OMP wygrywa WYŻSZA czy NIŻSZA preferencja?',
          a: 'B1-B2: Wygrywa wyższa — dokładnie tak jak BGP Local Preference. Szczegóły Senior: Zarówno OMP **Route Preference** (domyślnie 0), jak i **TLOC Preference** (domyślnie 0) preferują **wyższą** wartość liczbową, a Route Preference oceniana jest *przed* TLOC Preference.'
        },
        {
          q: 'Kiedy należy wybrać centralną politykę preferencji na vSmart zamiast lokalnego ustawienia `tloc-preference` na Hub Edge?',
          a: 'B1-B2: Zawsze wtedy, gdy różne regiony muszą preferować różne koncentratory. Szczegóły Senior: Lokalny `tloc-preference` rozgłasza tę samą preferencję do wszystkich. Centralna polityka vSmart przypięta `out` dla każdej regionalnej `site-list` pozwala EMEA preferować Hub-EMEA, a NA preferować Hub-NA bez dotykania konfiguracji Hub.'
        },
        {
          q: 'Jaka jest różnica zasięgu między `set preference` w `match route` a w `match tloc`?',
          a: 'B1-B2: Route preference dotyczy konkretnych podsieci; TLOC preference dotyczy całego ruchu kierowanego do tego routera lub łącza. Szczegóły Senior: Używaj `match tloc` do odprowadzania ruchu z całego routera lub wyboru głównego/zapasowego Hub; używaj `match route` do inżynierii pojedynczych prefiksów (np. przypięcia jednej podsieci ERP do wybranego DC).'
        },
        {
          q: 'Dlaczego `send-backup-paths` ma znaczenie przy wdrażaniu preferencji Active/Standby Hub?',
          a: 'B1-B2: Aby oddziały znały zapasowy koncentrator jeszcze przed awarią głównego. Szczegóły Senior: Bez `send-backup-paths` vSmart tłumi ścieżki zapasowe o niższej preferencji aż do wycofania głównej. Włączenie tej opcji utrzymuje trasy zapasowe w gotowości do szybkiego przełączenia po awarii BFD.'
        }
      ]
    }
  );

  // =========================================================================
  // 11. sdwan5d1-pol-data-order-eval
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-data-order-eval',
    {
      title: 'Порядок оцінювання централізованої політики даних — зіставлення послідовностей, from-service і from-tunnel',
      designBrief:
        'Усуньте непомітні пропуски політик даних, опанувавши порядок оцінювання послідовностей, точне значення явної дії `default-action` та напрямки руху пакетів для `from-service`, `from-tunnel` і `all`.',
      overview:
        '**Centralized Data Policy** оцінює пакети зверху вниз у суворому числовому **порядку послідовностей** (`10`, `20`, `30`, ...) за принципом **перший збіг перемагає** — і переходить до **неявної дії `default-action drop`**, якщо ви забудете написати `default-action accept`! Не менш критичним є напрямок прив’язки: **`from-service`** перевіряє пакети, що надходять із LAN у бік WAN, **`from-tunnel`** перевіряє пакети, що прибувають із оверлейного тунелю в бік локальної LAN, а **`all`** перевіряє обидва напрямки.',
      keyConcepts: [
        {
          term: 'Перший збіг перемагає та інтервали між номерами послідовностей',
          detail:
            'Завжди нумеруйте послідовності з кроком **10** (`10`, `20`, `30`), щоб аварійні правила обходу (`5`, `15`) можна було чисто вставити пізніше без перенумерації. Щойно пакет відповідає критеріям `match` певної послідовності, оцінювання політики **негайно зупиняється** й виконується `action` цієї послідовності.'
        },
        {
          term: '`from-service` проти `from-tunnel` і `all`',
          detail:
            '**`from-service`**: пакети, що надходять на інтерфейс сервісного VPN (наприклад, ноутбук користувача прямує в WAN/DIA/Cloud). **`from-tunnel`**: пакети, що прибувають з оверлейного тунелю IPsec/GRE у напрямку локальної LAN (ідеально для вхідного маркування QoS, Cflowd або фільтрації drop). **`all`**: перевіряє обидва напрямки (потребує подвійної обережності для NAT/PBR!).'
        },
        {
          term: 'Фатальна типова дія: `default-action drop`!',
          detail:
            'На відміну від route-maps в IOS-XE або деяких інших блоків політик, відсутність **`default-action accept`** наприкінці Centralized Data Policy **відкидає кожен незіставлений пакет у цьому VPN** тієї ж миті, коли політика активується!'
        }
      ],
      architectureDetails: [
        {
          title: 'Принцип «найспецифічніший збіг — спочатку»',
          detail:
            'Розміщуйте вузькі правила для хостів або застосунків (наприклад, `app office365`, `source-ip 10.10.10.5/32`) під меншими номерами послідовностей (`10`, `20`), а широкі правила підмереж чи загального перехоплення (`source-ip 0.0.0.0/0` -> count/accept) унизу (`900+`).'
        },
        {
          title: 'Особливість першого пакета для застосунків (NBAR2/DPI)',
          detail:
            'Зіставлення на основі застосунків (`app-list`) потребує **1–3 пакетів** (або кешу TLS SNI/DNS), перш ніж DPI класифікує потік. Розміщуйте правила L3/L4 вище або використовуйте лічильники `count`, щоб чітко перевіряти спрацювання DPI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не ставте `nat use-vpn 0` або `set next-hop` для напрямку **`all`** без перевірки поведінки зворотного трафіку — прив’язка PBR/NAT до **`from-tunnel`** може помилково викинути вхідний трафік оверлею просто в локального ISP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди додавайте дію **`count`** до нових послідовностей Data Policy під час пілотного тестування, щоб `show sdwan policy data-policy-filter` підтвердив точні лічильники спрацювань, перш ніж переводити правила з `accept` на `drop` чи `nat`.'
        }
      ],
      cliTitles: [
        'Впорядкована Data Policy з явними лічильниками та Default Accept (Simulated evidence)',
        'Перевірка лічильників спрацювань Data Policy на Edge у реальному часі (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan policy data-policy-filter` відображає `DP-CORP-ORDERED`, прив’язану `from-service`, із зростаючими лічильниками `CNT-M365-DIA` та ненульовим `default-action accept`, який зберігає всі інші потоки VPN 10.',
      troubleshooting: [
        {
          symptom: 'Увесь корпоративний трафік у VPN 10 припиняється одразу після активації нової Data Policy',
          causes: [
            'Відсутня дія **`default-action accept`** наприкінці Data Policy (неявне відкидання!).'
          ],
          resolution: [
            'Негайно повторно активуйте попередню Centralized Policy; перевіряйте, що кожна `data-policy` явно завершується `default-action accept` (якщо не планувалася навмисна політика deny-by-default).'
          ]
        },
        {
          symptom: 'Лічильник послідовності 20 (`CNT-M365-DIA`) залишається на нулі навіть під час активної роботи з M365',
          causes: [
            'Послідовність 10 надто широко зіставила ту саму адресу джерела (принцип першого збігу затінив послідовність 20).',
            'Політику прив’язано як `from-tunnel` замість `from-service`.'
          ],
          resolution: [
            'Спочатку перевірте лічильник спрацювань послідовності 10, переконайтеся, що напрямок дорівнює `from-service`, і підтвердьте ввімкнення видимості NBAR2/DPI на інтерфейсі сервісного VPN.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налагодження затіненої й хибно спрямованої Data Policy',
        objectives: [
          'Виправити неробочу `data-policy` без `default-action accept`, прив’язану до `from-tunnel`',
          'Перевірити порядок послідовностей і розміщення лічильників'
        ],
        steps: [
          'Маючи 3-послідовну політику, де послідовність 10 зіставляє `0.0.0.0/0`, послідовність 20 зіставляє `office365`, а напрямок — `from-tunnel`, знайдіть усі 3 помилки.',
          'Перепишіть політику чисто з `from-service`, порядком від конкретного до загального, діями `count` і `default-action accept`.'
        ]
      },
      interviewQA: [
        {
          q: 'Яка помилка №1 призводить до збоїв, коли інженери пишуть Centralized Data Policy з нуля?',
          a: 'B1-B2: Забути дозволити звичайний незіставлений трафік наприкінці, через що випадково блокується все. Деталі Senior: Centralized Data Policies типово використовують **`default-action drop`**, якщо не налаштовано явної дії за замовчуванням. Завжди перевіряйте наявність `default-action accept` перед активацією.'
        },
        {
          q: 'У чому різниця між `from-service`, `from-tunnel` та `all` при застосуванні Data Policy?',
          a: 'B1-B2: `from-service` перевіряє трафік, що виходить з офісу у WAN; `from-tunnel` перевіряє трафік, що прибуває з WAN в офіс. Деталі Senior: Для DIA NAT і вихідного PBR майже завжди прив’язуйте **`from-service`**. Застосування PBR/NAT до **`all`** оцінює також вхідні пакети з тунелю і може зламати зворотні маршрути.'
        },
        {
          q: 'Чому послідовності завжди варто нумерувати з кроком 10 (`10, 20, 30`) замість `1, 2, 3`?',
          a: 'B1-B2: Щоб пізніше мати місце для швидкого вставлення виправлення чи винятку посередині. Деталі Senior: Оскільки оцінювання суворо відбувається за принципом першого збігу, числові проміжки дозволяють вставляти точкові обхідні послідовності (`15`) без перенумерації та дестабілізації аудиторських записів у робочому середовищі.'
        },
        {
          q: 'Навіщо додавати дію `count` до кожної нової послідовності Data Policy під час пілотного запуску?',
          a: 'B1-B2: Щоб реальними цифрами довести, що правило справді перехоплює очікуваний трафік. Деталі Senior: `show sdwan policy data-policy-filter` у реальному часі показує лічильники пакетів/байтів для кожної послідовності, підтверджуючи логіку зіставлення перед увімкненням руйнівних дій, як-от `drop`, `nat` чи `set next-hop`.'
        }
      ]
    },
    {
      title: 'Kolejność oceny centralnej polityki danych — dopasowanie sekwencji, from-service i from-tunnel',
      designBrief:
        'Wyeliminuj niezauważone pominięcia polityk danych, poznając kolejność oceny sekwencji, dokładne znaczenie jawnej akcji `default-action` i kierunki ruchu pakietów dla `from-service`, `from-tunnel` i `all`.',
      overview:
        '**Centralized Data Policy** ocenia pakiety z góry na dół w ścisłej kolejności **numerów sekwencji** (`10`, `20`, `30`, ...) na zasadzie **pierwsze dopasowanie wygrywa** — i kończy się **niejawną akcją `default-action drop`**, jeśli zapomnisz dopisać `default-action accept`! Równie kluczowy jest kierunek przypisania: **`from-service`** bada pakiety nadchodzące z LAN w stronę WAN, **`from-tunnel`** bada pakiety przybywające z tunelu nakładki w stronę lokalnego LAN, a **`all`** bada oba kierunki.',
      keyConcepts: [
        {
          term: 'Pierwsze dopasowanie wygrywa i odstępy numeracji sekwencji',
          detail:
            'Zawsze numeruj sekwencje z krokiem co **10** (`10`, `20`, `30`), aby awaryjne reguły obejścia (`5`, `15`) dało się później czysto wstawić bez przenumerowywania. Gdy tylko pakiet spełni kryteria `match` sekwencji, ocena polityki **natychmiast się zatrzymuje** i wykonuje `action` tej sekwencji.'
        },
        {
          term: '`from-service` kontra `from-tunnel` i `all`',
          detail:
            '**`from-service`**: pakiety napływające na interfejs usługowego VPN (np. laptop użytkownika kierujący się do WAN/DIA/Cloud). **`from-tunnel`**: pakiety przychodzące z tunelu IPsec/GRE nakładki w stronę lokalnego LAN (idealne do przychodzącego oznaczania QoS, Cflowd lub odrzucania). **`all`**: ocenia oba kierunki (wymaga podwójnej ostrożności przy NAT/PBR!).'
        },
        {
          term: 'Zabójcza wartość domyślna: `default-action drop`!',
          detail:
            'W przeciwieństwie do IOS-XE route-maps czy niektórych innych bloków polityk, pominięcie **`default-action accept`** na końcu Centralized Data Policy **odrzuca każdy niedopasowany pakiet w tym VPN** w chwili aktywacji polityki!'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasada „najbardziej szczegółowe dopasowanie najpierw”',
          detail:
            'Umieszczaj wąskie reguły dla hostów lub aplikacji (np. `app office365`, `source-ip 10.10.10.5/32`) pod niższymi numerami sekwencji (`10`, `20`), a szerokie reguły podsieci lub przechwytujące (`source-ip 0.0.0.0/0` -> count/accept) na końcu (`900+`).'
        },
        {
          title: 'Zastrzeżenie pierwszego pakietu dla aplikacji (NBAR2/DPI)',
          detail:
            'Dopasowania świadome aplikacji (`app-list`) wymagają **1–3 pakietów** (lub bufora TLS SNI/DNS), zanim DPI sklasyfikuje przepływ. Umieszczaj reguły L3/L4 wyżej albo stosuj liczniki `count`, aby czysto zweryfikować trafienia DPI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie umieszczaj `nat use-vpn 0` ani `set next-hop` dla kierunku **`all`** bez sprawdzenia zachowania ruchu powrotnego — przypisanie PBR/NAT do **`from-tunnel`** może błędnie wypchnąć przychodzący ruch z nakładki wprost przez lokalnego ISP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zawsze dodawaj akcję **`count`** do nowych sekwencji Data Policy podczas testów pilotażowych, aby `show sdwan policy data-policy-filter` potwierdziło dokładne liczniki trafień przed przestawieniem reguł z `accept` na `drop` lub `nat`.'
        }
      ],
      cliTitles: [
        'Uporządkowana Data Policy z jawnymi licznikami i Default Accept (Simulated evidence)',
        'Sprawdzanie liczników trafień Data Policy na żywo na Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan policy data-policy-filter` wyświetla `DP-CORP-ORDERED` przypiętą jako `from-service` z rosnącymi licznikami na `CNT-M365-DIA` i niezerową `default-action accept` chroniącą pozostałe przepływy VPN 10.',
      troubleshooting: [
        {
          symptom: 'Cały ruch firmowy w VPN 10 zamiera natychmiast po aktywacji nowej Data Policy',
          causes: [
            'Brakuje **`default-action accept`** na końcu Data Policy (niejawne odrzucenie!).'
          ],
          resolution: [
            'Natychmiast reaktywuj poprzednią Centralized Policy; weryfikuj, czy każda `data-policy` jawnie kończy się `default-action accept` (chyba że zamierzono model deny-by-default).'
          ]
        },
        {
          symptom: 'Licznik sekwencji 20 (`CNT-M365-DIA`) pozostaje na zerze nawet podczas aktywnego korzystania z M365',
          causes: [
            'Sekwencja 10 dopasowała ten sam źródłowy adres IP zbyt szeroko (zasada pierwszego dopasowania przysłoniła sekwencję 20).',
            'Politykę przypięto jako `from-tunnel` zamiast `from-service`.'
          ],
          resolution: [
            'Sprawdź najpierw licznik trafień sekwencji 10, upewnij się, że kierunek to `from-service`, i potwierdź włączenie widoczności NBAR2/DPI na interfejsie usługowego VPN.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Debugowanie przysłoniętej i błędnie ukierunkowanej Data Policy',
        objectives: [
          'Naprawić uszkodzoną `data-policy` bez `default-action accept` i przypisaną do `from-tunnel`',
          'Zweryfikować kolejność sekwencji i rozmieszczenie liczników'
        ],
        steps: [
          'Mając 3-sekwencyjną politykę, gdzie sekwencja 10 dopasowuje `0.0.0.0/0`, sekwencja 20 dopasowuje `office365`, a kierunek to `from-tunnel`, wskaż wszystkie 3 błędy.',
          'Przepisz politykę czysto z `from-service`, kolejnością od najbardziej szczegółowej, akcjami `count` i `default-action accept`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki jest błąd nr 1 powodujący awarie, gdy inżynierowie piszą Centralized Data Policy od zera?',
          a: 'B1-B2: Zapomnienie o zezwoleniu na normalny niedopasowany ruch na samym końcu, co przypadkowo blokuje wszystko. Szczegóły Senior: Centralized Data Policies domyślnie stosują **`default-action drop`**, gdy nie skonfiguruje się jawnej akcji domyślnej. Zawsze sprawdzaj obecność `default-action accept` przed aktywacją.'
        },
        {
          q: 'Jaka jest różnica między `from-service`, `from-tunnel` i `all` przy przypisywaniu Data Policy?',
          a: 'B1-B2: `from-service` sprawdza ruch wychodzący z biura do WAN; `from-tunnel` sprawdza ruch przychodzący z WAN do biura. Szczegóły Senior: Dla DIA NAT i wychodzącego PBR niemal zawsze przypinaj **`from-service`**. Przypisanie PBR/NAT do **`all`** ocenia też pakiety przychodzące z tunelu i może zepsuć ścieżki powrotne.'
        },
        {
          q: 'Dlaczego sekwencje należy zawsze numerować co 10 (`10, 20, 30`) zamiast `1, 2, 3`?',
          a: 'B1-B2: Aby mieć później miejsce na szybkie wstawienie poprawki lub wyjątku w środku. Szczegóły Senior: Ponieważ ocena działa ściśle według pierwszego dopasowania, luki liczbowe umożliwiają wstawianie precyzyjnych sekwencji obejścia (`15`) bez przenumerowywania i destabilizowania ścieżek audytu na produkcji.'
        },
        {
          q: 'Dlaczego warto dodawać akcję `count` do każdej nowej sekwencji Data Policy w trakcie pilotażu?',
          a: 'B1-B2: Aby twardymi liczbami udowodnić, że reguła faktycznie przechwytuje oczekiwany ruch. Szczegóły Senior: `show sdwan policy data-policy-filter` prezentuje na żywo liczniki bajtów i pakietów dla każdej sekwencji, potwierdzając logikę dopasowania przed włączeniem destrukcyjnych akcji takich jak `drop`, `nat` czy `set next-hop`.'
        }
      ]
    }
  );

  // =========================================================================
  // 12. sdwan5d1-pol-data-pbr-nat
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-data-pbr-nat',
    {
      title: 'Централізована політика даних — маршрутизація за політиками (PBR), вибір наступного вузла та пряме спрямування до NAT',
      designBrief:
        'Спрямовуйте критичні потоки незалежно від RIB за допомогою PBR у централізованій політиці даних (`set next-hop`, `set local-tloc-list`, `set tloc-list`) та NAT прямого доступу до інтернету чи хмари (`nat use-vpn 0`) із безпечним аварійним перемиканням.',
      overview:
        'Коли стандартна маршрутизація (OMP/BGP/OSPF) не може виразити тонкий намір — наприклад, **«надсилати ERP-трафік із підмережі A лише через колір MPLS, спрямувати гостьовий Wi-Fi одразу в локальний NAT ISP або загорнути PCI-трафік на локальний пристрій інспекції `10.10.200.5`»** — **Centralized Data Policy PBR** перевизначає пересилання CEF для кожного зіставленого потоку без зміни глобальної таблиці маршрутизації.',
      keyConcepts: [
        {
          term: '`set local-tloc-list` проти `set tloc-list`',
          detail:
            '**`set local-tloc-list`** закріплює вихідний трафік **виключно за кольором WAN локального маршрутизатора** (наприклад, `mpls` або `biz-internet`). **`set tloc-list`** спрямовує трафік до **TLOC віддаленого маршрутизатора** (наприклад, IPsec TLOC Hub-1). Додавайте `restrict` лише тоді, коли перемикання на інший колір суворо заборонене (типово резервування дозволене).'
        },
        {
          term: '`set next-hop` (спрямування до локального пристрою)',
          detail:
            'Перенаправляє зіставлені пакети `from-service` безпосередньо на локальну IP-адресу LAN (наприклад, старий міжмережевий екран або оптимізатор WAN `10.10.200.5`) в обхід наступного вузла у RIB VPN. Завжди перевіряйте, що наступний вузол є суміжним на рівні L2 і досяжним у межах того самого VRF.'
        },
        {
          term: 'Прямий NAT (`nat use-vpn 0` + `nat fallback`)',
          detail:
            'Транслює приватні IP-адреси сервісного VPN в **IP-адресу інтерфейсу NAT у транспортному VPN 0** і виводить трафік локально в інтернет (минаючи оверлейний IPsec). Завжди додавайте **`nat fallback`** (якщо комплаєнс не забороняє транзит через Hub), щоб збій локального ISP безшовно перемикав трафік на `0.0.0.0/0` концентратора.'
        }
      ],
      architectureDetails: [
        {
          title: 'Data Policy PBR проти App-Aware Routing (AAR)',
          detail:
            '**PBR (`local-tloc`)** спрямовує трафік на основі *статичного наміру щодо кольору/шляху* (навіть якщо втрати пакетів зростають, доки не зникне весь канал, якщо не вказано `restrict`). **AAR** вимірює **живі втрати/затримку/джитер BFD** та динамічно перемикає кольори. Ніколи жорстко не закріплюйте той самий потік із `restrict`, якщо розраховуєте на перемикання AAR!'
        },
        {
          title: 'Балансування навантаження DIA на два ISP (`nat vpn 0`)',
          detail:
            'Коли на двох транспортних інтерфейсах увімкнено NAT (`public-internet` та `biz-internet`), `nat use-vpn 0` розподіляє потоки між обома ISP, якщо не обмежений `local-tloc-list`. Вебсеанси зі збереженням стану залишаються прив’язаними за хешем 5-кортежу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Переконайтеся, що на цільовому транспортному інтерфейсі VPN 0 увімкнено **NAT overload** (`ip nat inside source ... overload` через шаблон/parcel SD-WAN), перш ніж розгортати `nat use-vpn 0`. Відсутність NAT у VPN 0 призводить до непомітного відкидання пакетів із приватними адресами RFC 1918 на боці ISP!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди пілотуйте спрямування PBR/NAT на одному тестовому VLAN або `site-list` однієї філії з увімкненим `count`. Миттєвий відкат виконується видаленням послідовності або повторною активацією попередньої Centralized Policy.'
        }
      ],
      cliTitles: [
        'Data Policy із PBR Local-TLOC, Next-Hop та Direct NAT (Simulated evidence)',
        'Перевірка трансляцій NAT і збігів політики PBR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): лічильник `CNT-ERP-MPLS` зростає, поки потоки ERP виходять виключно через тунель `mpls`; `CNT-M365-DIA` зростає, а `show ip nat translations` відображає активні записи DIA NAT з VPN 10 у VPN 0.',
      troubleshooting: [
        {
          symptom: 'Пакети M365 збільшують лічильник `CNT-M365-DIA`, проте користувачі отримують тайм-аут при підключенні до Microsoft',
          causes: [
            'На транспортному інтерфейсі WAN у VPN 0 не ввімкнено NAT, через що до ISP надходять сирі приватні адреси RFC 1918.',
            'Міжмережевий екран ISP відкидає ненатлений або асиметричний трафік DIA.'
          ],
          resolution: [
            'Перевірте, що перемикач `ip nat` / DIA NAT увімкнено в шаблоні транспортного інтерфейсу VPN 0.',
            'Перегляньте `show ip nat translations` і Packet-Trace на наявність `DROP: NatFail`.'
          ]
        },
        {
          symptom: 'Трафік ERP не перемикається на `biz-internet`, коли `mpls` має 20% втрат пакетів (але ще UP)',
          causes: [
            'Послідовність 10 використовує жорсткий `local-tloc-list color mpls` (PBR), який перемикається лише тоді, коли BFD для `mpls` **повністю падає**, а не за високих втрат чи затримки.'
          ],
          resolution: [
            'Перенесіть логіку аварійного перемикання ERP до політики **App-Aware Routing (AAR)** із посиланням на `sla-class` (наприклад, втрати `2%`, затримка `150ms`) замість жорсткого закріплення PBR.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Поєднання PBR, AAR та DIA NAT без конфліктів політик',
        objectives: [
          'Чітко розмежувати жорстке закріплення каналу (PBR), перемикання за SLA (AAR) та локальний вихід (DIA NAT)'
        ],
        steps: [
          'Розподіліть 3 потоки: (a) реплікація резервних копій (лише `biz-internet` через PBR), (b) Voice/ERP (AAR `SLA-VOICE` з пріоритетом `mpls`), (c) M365 (`nat use-vpn 0` + `fallback`).',
          'Поясніть, чому поміщення Voice у `local-tloc-list color mpls restrict` звело б нанівець AAR під час деградації каналу.',
          'Перевірте очікувані лічильники та перевірки таблиці NAT.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому практична різниця між PBR із `local-tloc-list` і App-Aware Routing (AAR)?',
          a: 'B1-B2: PBR обирає фіксований канал, доки він працює; AAR стежить за якістю лінії й автоматично перемикається, якщо вона сповільнюється або губить пакети. Деталі Senior: `local-tloc-list` у Data Policy нав’язує жорстку перевагу шляху, ігноруючи погіршення SLA до повного падіння BFD (а з `restrict` не перемикається взагалі). AAR динамічно порівнює втрати/затримку/джитер BFD зі значеннями `sla-class`.'
        },
        {
          q: 'Що станеться, якщо застосувати `nat use-vpn 0` на філію, чий WAN-інтерфейс забули налаштувати з NAT?',
          a: 'B1-B2: Локальний інтернет-трафік непомітно зникає, бо приватні офісні IP не можуть ходити публічним інтернетом. Деталі Senior: Маршрутизатор перенаправляє зіставлені пакети VPN 10 через VPN 0 без трансляції вихідних адрес RFC 1918; вищий ISP одразу їх відкидає. Завжди спочатку перевіряйте стан NAT у VPN 0 і додавайте `nat fallback`.'
        },
        {
          q: 'Коли варто не вказувати `restrict` у дії `local-tloc-list`?',
          a: 'B1-B2: Майже завжди — якщо тільки політика компанії або закон суворо не забороняють певному трафіку торкатися резервного каналу. Деталі Senior: Відсутність `restrict` забезпечує вибір бажаного шляху зі збереженням автоматичного перемикання, якщо основний канал повністю відмовить. Використовуйте `restrict` лише для жорсткої комплаєнс- чи безпекової ізоляції.'
        },
        {
          q: 'Чому під час діагностики DIA варто перевіряти `show ip nat translations` разом із `show sdwan policy data-policy-filter`?',
          a: 'B1-B2: Лічильники доводять, що правило перехопило трафік, а таблиця NAT підтверджує, що трафік справді транслювався для інтернету. Деталі Senior: Співставлення обох команд відділяє помилки збігу політики (нульовий лічильник) від проблем виходу VPN 0 або вичерпання NAT (лічильник зростає, трансляції відсутні або є `NatFail`).'
        }
      ]
    },
    {
      title: 'Centralna polityka danych — routing oparty na politykach (PBR), wybór następnego skoku i kierowanie bezpośrednio do NAT',
      designBrief:
        'Kieruj krytycznymi przepływami niezależnie od RIB za pomocą PBR w centralnej polityce danych (`set next-hop`, `set local-tloc-list`, `set tloc-list`) i NAT bezpośredniego dostępu do internetu lub chmury (`nat use-vpn 0`) z bezpiecznym przełączaniem awaryjnym.',
      overview:
        'Gdy standardowy routing (OMP/BGP/OSPF) nie potrafi wyrazić precyzyjnej intencji — np. **„wysyłaj ruch ERP z podsieci A wyłącznie przez kolor MPLS, kieruj Guest Wi-Fi prosto do lokalnego NAT ISP albo przekieruj ruch PCI do lokalnego urządzenia inspekcji `10.10.200.5`”** — **Centralized Data Policy PBR** nadpisuje przekazywanie CEF dla dopasowanego przepływu bez modyfikowania globalnej tablicy routingu.',
      keyConcepts: [
        {
          term: '`set local-tloc-list` kontra `set tloc-list`',
          detail:
            '**`set local-tloc-list`** przypina ruch wychodzący **wyłącznie do koloru WAN lokalnego routera** (np. `mpls` lub `biz-internet`). **`set tloc-list`** kieruje ruch w stronę **TLOC zdalnego routera** (np. IPsec TLOC Hub-1). Stosuj `restrict` wyłącznie wtedy, gdy przełączenie na inny kolor jest bezwzględnie zabronione (domyślnie przełączenie zapasowe jest dozwolone).'
        },
        {
          term: '`set next-hop` (kierowanie do urządzenia lokalnego)',
          detail:
            'Przekierowuje dopasowane pakiety `from-service` bezpośrednio na lokalny adres IP LAN (np. starszą zaporę lub optymalizator WAN `10.10.200.5`), omijając następny skok z RIB tego VPN. Zawsze weryfikuj, czy następny skok znajduje się w tej samej domenie L2 i jest osiągalny w obrębie tego samego VRF.'
        },
        {
          term: 'Bezpośredni NAT (`nat use-vpn 0` + `nat fallback`)',
          detail:
            'Tłumaczy prywatne adresy IP usługowego VPN na **adres IP interfejsu NAT w transportowym VPN 0** i wypuszcza ruch lokalnie do internetu (z pominięciem nakładki IPsec). Zawsze dopisuj **`nat fallback`** (o ile wymogi zgodności nie zabraniają objazdu przez Hub), aby awaria lokalnego ISP płynnie przełączyła ruch na `0.0.0.0/0` koncentratora.'
        }
      ],
      architectureDetails: [
        {
          title: 'Data Policy PBR kontra App-Aware Routing (AAR)',
          detail:
            '**PBR (`local-tloc`)** kieruje ruch na podstawie *statycznej intencji koloru/ścieżki* (nawet przy rosnących stratach pakietów, dopóki łącze całkiem nie padnie, o ile pominięto `restrict`). **AAR** mierzy **bieżące straty/opóźnienia/jitter BFD** i dynamicznie zmienia kolory. Nigdy nie przypinaj tego samego przepływu sztywno z `restrict`, jeśli oczekujesz przełączania AAR!'
        },
        {
          title: 'Równoważenie obciążenia DIA na dwa ISP (`nat vpn 0`)',
          detail:
            'Przy dwóch interfejsach transportowych z włączonym NAT (`public-internet` i `biz-internet`) `nat use-vpn 0` rozkłada przepływy na obu ISP, o ile nie jest ograniczone przez `local-tloc-list`. Stanowe sesje webowe pozostają przypięte według skrótu 5-krotki.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zweryfikuj, czy **NAT overload** jest włączony na docelowym interfejsie transportowym VPN 0 (`ip nat inside source ... overload` przez szablon/parcel SD-WAN) przed wdrożeniem `nat use-vpn 0`. Brak NAT w VPN 0 powoduje ciche odrzucanie prywatnych źródeł RFC 1918 u operatora ISP!'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zawsze pilotażowo wdrażaj kierowanie PBR/NAT w jednej testowej sieci VLAN lub dla `site-list` pojedynczego oddziału z włączonym `count`. Natychmiastowe wycofanie polega na usunięciu sekwencji lub reaktywacji poprzedniej Centralized Policy.'
        }
      ],
      cliTitles: [
        'Data Policy z PBR Local-TLOC, Next-Hop i Direct NAT (Simulated evidence)',
        'Weryfikacja translacji NAT i dopasowania polityki PBR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): licznik `CNT-ERP-MPLS` rośnie, podczas gdy przepływy ERP wychodzą wyłącznie przez tunel `mpls`; `CNT-M365-DIA` rośnie, a `show ip nat translations` odzwierciedla aktywne wpisy DIA NAT z VPN 10 do VPN 0.',
      troubleshooting: [
        {
          symptom: 'Pakiety M365 podbijają licznik `CNT-M365-DIA`, ale sesje użytkowników do Microsoftu wygasają',
          causes: [
            'Na interfejsie transportowym WAN w VPN 0 nie włączono NAT, przez co do ISP trafiają surowe prywatne adresy RFC 1918.',
            'Zapora ISP odrzuca nieprzetłumaczony przez NAT lub asymetryczny ruch DIA.'
          ],
          resolution: [
            'Sprawdź, czy przełącznik `ip nat` / DIA NAT jest włączony w szablonie interfejsu transportowego VPN 0.',
            'Zweryfikuj `show ip nat translations` oraz Packet-Trace pod kątem komunikatu `DROP: NatFail`.'
          ]
        },
        {
          symptom: 'Ruch ERP nie przełącza się na `biz-internet`, gdy `mpls` ma 20% strat pakietów (nadal UP)',
          causes: [
            'Sekwencja 10 stosuje twarde `local-tloc-list color mpls` (PBR), które przełącza się dopiero wtedy, gdy BFD na `mpls` przejdzie **całkowicie w dół** — nie przy wysokich stratach lub opóźnieniu.'
          ],
          resolution: [
            'Przenieś logikę przełączania awaryjnego ERP do polityki **App-Aware Routing (AAR)** odwołującej się do `sla-class` (np. straty `2%`, opóźnienie `150ms`) zamiast twardego przypinania PBR.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Łączenie PBR, AAR i DIA NAT bez konfliktów polityk',
        objectives: [
          'Czysto rozdzielić twarde przypinanie łącza (PBR), przełączanie według SLA (AAR) i lokalne wyjście (DIA NAT)'
        ],
        steps: [
          'Przydziel 3 przepływy: (a) replikacja kopii zapasowych (tylko `biz-internet` przez PBR), (b) Voice/ERP (AAR `SLA-VOICE` preferujące `mpls`), (c) M365 (`nat use-vpn 0` + `fallback`).',
          'Wyjaśnij, dlaczego umieszczenie Voice w `local-tloc-list color mpls restrict` zniweczyłoby działanie AAR podczas degradacji łącza.',
          'Sprawdź oczekiwane liczniki oraz weryfikację tablicy NAT.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest praktyczna różnica między PBR z `local-tloc-list` a App-Aware Routing (AAR)?',
          a: 'B1-B2: PBR wybiera stałe łącze dopóki działa; AAR obserwuje jakość linii i przełącza się automatycznie, gdy ta zwalnia lub gubi pakiety. Szczegóły Senior: `local-tloc-list` w Data Policy wymusza twardą preferencję ścieżki, ignorując degradację SLA aż do całkowitego upadku BFD (a z `restrict` nie przełącza się nigdy). AAR dynamicznie porównuje straty/opóźnienia/jitter BFD ze wzorcem `sla-class`.'
        },
        {
          q: 'Co się stanie, jeśli `nat use-vpn 0` zostanie wypchnięte do oddziału, w którym zapomniano włączyć NAT na interfejsie WAN?',
          a: 'B1-B2: Lokalny ruch internetowy po cichu przestaje działać, ponieważ prywatne adresy biurowe nie mogą przechodzić przez publiczny internet. Szczegóły Senior: Router kieruje dopasowane pakiety VPN 10 na wyjście VPN 0 bez translacji adresów źródłowych RFC 1918; operator ISP natychmiast je odrzuca. Zawsze najpierw sprawdzaj stan NAT w VPN 0 i dodawaj `nat fallback`.'
        },
        {
          q: 'Kiedy należy pominąć `restrict` w akcji `local-tloc-list`?',
          a: 'B1-B2: Prawie zawsze — chyba że przepisy lub polityka firmy bezwzględnie zabraniają danemu ruchowi korzystać z łącza zapasowego. Szczegóły Senior: Brak `restrict` zapewnia preferowany wybór ścieżki przy zachowaniu automatycznego przełączenia awaryjnego, gdy główne łącze padnie całkowicie. Stosuj `restrict` tylko do twardej izolacji zgodnościowej lub bezpieczeństwa.'
        },
        {
          q: 'Dlaczego podczas diagnostyki DIA warto sprawdzać `show ip nat translations` razem z `show sdwan policy data-policy-filter`?',
          a: 'B1-B2: Liczniki dowodzą, że reguła dopasowała ruch, natomiast tablica NAT dowodzi, że ruch faktycznie został przetłumaczony dla internetu. Szczegóły Senior: Korelacja obu poleceń oddziela błędy dopasowania polityki (zerowy licznik) od błędów wyjścia VPN 0 lub wyczerpania NAT (rosnący licznik, brak translacji lub `NatFail`).'
        }
      ]
    }
  );

  // =========================================================================
  // 13. sdwan5d1-pol-data-cflowd-mirror
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-data-cflowd-mirror',
    {
      title: 'Централізована політика даних — видимість застосунків, експорт cflowd і дзеркалювання пакетів',
      designBrief:
        'Розгорніть масштабовану телеметрію NetFlow/IPFIX (`cflowd`, RFC 7011) і вибіркове дзеркалювання пакетів на Catalyst SD-WAN Edge без перевантаження каналів WAN або CPU маршрутизатора.',
      overview:
        'Планування місткості, виявлення аномалій та діагностика SaaS залежать від **видимості на рівні потоків**. Cisco Catalyst SD-WAN використовує **cflowd** (IPFIX v10, RFC 7011), керований через **Centralized Data Policy** + **`cflowd-template`**, для експорту деталізованих записів потоків (включно з **ідентифікаторами застосунків NBAR2**, DSCP, VPN ID і кольором TLOC) до зовнішніх колекторів (наприклад, Stealthwatch/SNA, Kentik, SolarWinds) або Catalyst SD-WAN Analytics.',
      keyConcepts: [
        {
          term: 'Налаштування таймерів і колектора `cflowd-template`',
          detail:
            'Налаштовуйте **`flow-active-timeout`** (зазвичай `60s` для активних довготривалих потоків), **`flow-inactive-timeout`** (`15s`) та **`sampling-interval`** (наприклад, `1` для малих філій або `100`–`1000` на концентраторах 10G), щоб збалансувати точність розслідувань із навантаженням на приймач і канал WAN.'
        },
        {
          term: 'Вибіркове ввімкнення `cflowd` через Data Policy',
          detail:
            'Вмикайте `cflowd` всередині послідовності Centralized Data Policy (`action accept -> cflowd`), обмеженої цільовими `vpn-list` та `site-list`. Це зосереджує обсяг експорту на бізнес-критичних VPN замість шумних службових або діагностичних проб.'
        },
        {
          term: 'Цільове дзеркалювання пакетів (ERSPAN / Data Policy `mirror`)',
          detail:
            'Для глибокої пакетної діагностики (наприклад, збоїв MOS у VoIP або скидань TLS) тимчасово використовуйте **ERSPAN** або локалізовану/централізовану політику **`mirror`**, націлену на один хост `/32` — ніколи не дзеркалюйте весь транк 10G через WAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шлях експорту та досяжність у VPN',
          detail:
            'Явно визначте, який **VPN** (`vpn 10` або `vpn 0`) та який **вихідний інтерфейс** доставляють UDP-пакети IPFIX (`2055`/`4739`) до IP колектора. Переконайтеся, що міжмережеві екрани перед колектором дозволяють вхідний UDP-експорт з усіх підмереж філій.'
        },
        {
          title: 'Семплінг на концентраторі та захист CPU',
          detail:
            'На високошвидкісних DC Hubs (>1 Gbps) експорт `cflowd` 1:1 без вибірки може створити величезний обсяг UDP-трафіку й перевантажити ліцензування колектора. Використовуйте **детерміновану вибірку** (`1:100` або `1:500`) на концентраторах, залишаючи `1:1` на низькошвидкісних філіях.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Завжди підтверджуйте, що NBAR2 / **DPI** увімкнено на цільових філіях, перш ніж очікувати назв застосунків у записах `cflowd`. Без DPI колектори отримують лише кортежі L3/L4 (IP + порт).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо колектор зазнає перенасичення UDP або зростає навантаження на CPU філії, видаліть дію `cflowd` або від’єднайте `cflowd-template` від Centralized Policy; експорт потоків зупиняється миттєво без переривання пересилання трафіку.'
        }
      ],
      cliTitles: [
        'Шаблон cflowd IPFIX і прив’язка до Data Policy (Simulated evidence)',
        'Перевірка експортера cflowd і живого кешу потоків (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan app-fwd cflowd collector` повідомляє, що `10.99.20.50:4739` досяжний у межах VPN 10, `exported-packets` зростає, а `dropped-packets: 0`.',
      troubleshooting: [
        {
          symptom: 'Колектор отримує записи потоків лише з IP/портом, із нулем назв застосунків NBAR2',
          causes: [
            'Видимість застосунків / DPI вимкнено в Centralized Policy філії або в конфігурації App-Route/App-Discovery.'
          ],
          resolution: [
            'Увімкніть DPI/Application Visibility для цільового `site-list` і перевірте, що `show sdwan policy data-policy-filter` і статистика DPI показують активну класифікацію.'
          ]
        },
        {
          symptom: '`show sdwan app-fwd cflowd statistics` показує нуль експортованих пакетів на `10.99.20.50`',
          causes: [
            'Відсутня прив’язка `cflowd-template` у секції `apply-policy`, вказано помилковий VPN ID (`vpn 10` замість `vpn 0`) або міжмережевий екран блокує UDP `4739`.'
          ],
          resolution: [
            'Перевірте, що `cflowd-template` прив’язано до точного `site-list`, перевірте досяжність (`ping vrf 10 10.99.20.50`) і дозвольте UDP `4739` на проміжних міжмережевих екранах.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: План впровадження корпоративного cflowd IPFIX і розрахунку вибірки',
        objectives: [
          'Спроєктувати таймери `cflowd-template` і коефіцієнти вибірки для філій проти DC Hubs',
          'Перевірити порти міжмережевого екрана для колектора та вибір VPN'
        ],
        steps: [
          'Напишіть `cflowd-template`, що надсилає IPFIX UDP 4739 на `10.99.20.50` у VPN 10 з активним/неактивним тайм-аутами `60/15`.',
          'Визначте коефіцієнти вибірки для: Small Branch (50 Mbps), Campus (500 Mbps) та Dual-Edge DC Hub (10 Gbps).',
          'Перелічіть 3 команди перевірки, які доводять відсутність відкинутих пакетів експорту.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо встановлювати `flow-active-timeout 60` замість того, щоб залишати дуже довгий тайм-аут для cflowd?',
          a: 'B1-B2: Щоб панелі моніторингу бачили тривалі великі передавання файлів щохвилини, а не чекали до їх завершення. Деталі Senior: Active timeout періодично скидає довготривалі TCP-потоки (резервні копії, відео, синхронізацію БД) у записи IPFIX кожні 60 с, запобігаючи викривленим сплескам і затримці виявлення аномалій.'
        },
        {
          q: 'Чому швидкісні DC Hubs використовують вибірку потоків (`1:100`+), тоді як малі філії часто використовують `1:1`?',
          a: 'B1-B2: Щоб навантажені концентратори не переповнювали сервер моніторингу та не витрачали зайву смугу пропускання. Деталі Senior: Невибірковий IPFIX на багатогігабітному трафіку концентратора різко збільшує обсяг UDP-експорту, навантаження на CPU і витрати на ліцензування EPS колектора. Семплінг зберігає точні тренди топ-генераторів трафіку за частку навантаження.'
        },
        {
          q: 'Яка додаткова вимога гарантує, що `cflowd` експортує назви застосунків (наприклад, `office365`, `zoom`), а не просто порт 443?',
          a: 'B1-B2: На маршрутизаторі має бути ввімкнено Deep Packet Inspection (DPI / NBAR2). Деталі Senior: Усі шифровані вебзастосунки використовують TCP 443; NBAR2/DPI перевіряє TLS SNI та сигнатури потоків, щоб додати поле ідентифікатора застосунку до експортованих записів IPFIX.'
        },
        {
          q: 'Який найбезпечніший спосіб використовувати дзеркалювання пакетів у робочому середовищі без шкоди для WAN?',
          a: 'B1-B2: Захоплювати трафік лише одного конкретного пристрою короткий час і одразу вимикати. Деталі Senior: Обмежуйте ACL дзеркалювання однією адресою хоста `/32`, експортуйте на локальний колектор LAN (не через перевантажені канали WAN) і видаляйте послідовність дзеркалювання одразу після збереження `.pcap`.'
        }
      ]
    },
    {
      title: 'Centralna polityka danych — widoczność aplikacji, eksport cflowd i kopiowanie pakietów',
      designBrief:
        'Wdróż skalowalną telemetrię NetFlow/IPFIX (`cflowd`, RFC 7011) i selektywne kopiowanie pakietów na Catalyst SD-WAN Edge bez przeciążania łączy WAN lub CPU routera.',
      overview:
        'Planowanie pojemności, wykrywanie anomalii i diagnostyka SaaS zależą od **widoczności na poziomie przepływów**. Cisco Catalyst SD-WAN wykorzystuje **cflowd** (IPFIX v10, RFC 7011) sterowany przez **Centralized Data Policy** + **`cflowd-template`** do eksportu bogatych rekordów przepływów (w tym **identyfikatorów aplikacji NBAR2**, DSCP, VPN ID i koloru TLOC) do zewnętrznych kolektorów (np. Stealthwatch/SNA, Kentik, SolarWinds) lub Catalyst SD-WAN Analytics.',
      keyConcepts: [
        {
          term: 'Strojenie timerów i kolektora `cflowd-template`',
          detail:
            'Skonfiguruj **`flow-active-timeout`** (zwykle `60s` dla długotrwałych aktywnych przepływów), **`flow-inactive-timeout`** (`15s`) i **`sampling-interval`** (np. `1` dla małych oddziałów lub `100`–`1000` na koncentratorach 10G), aby zrównoważyć szczegółowość analizy z obciążeniem kolektora i eksportem przez WAN.'
        },
        {
          term: 'Selektywne włączanie `cflowd` przez Data Policy',
          detail:
            'Włącz `cflowd` wewnątrz sekwencji Centralized Data Policy (`action accept -> cflowd`) ograniczonej do docelowych `vpn-list` i `site-list`. Skupia to wolumen eksportu na krytycznych biznesowo VPN zamiast głośnego ruchu zarządzania czy sond kontrolnych.'
        },
        {
          term: 'Celowane kopiowanie pakietów (ERSPAN / Data Policy `mirror`)',
          detail:
            'Na potrzeby głębokiej analizy pakietów (np. zakłóceń VoIP MOS lub resetów TLS) stosuj tymczasowo **ERSPAN** lub lokalną/centralną politykę **`mirror`** wycelowaną w pojedynczego hosta `/32` — nigdy nie duplikuj całego łącza 10G przez WAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ścieżka eksportu i osiągalność w VPN',
          detail:
            'Jawnie określ, który **VPN** (`vpn 10` lub `vpn 0`) oraz **interfejs źródłowy** przenosi pakiety UDP IPFIX (`2055`/`4739`) do adresu IP kolektora. Potwierdź, że zapory przed kolektorem zezwalają na przychodzący eksport UDP ze wszystkich podsieci oddziałowych.'
        },
        {
          title: 'Próbkowanie na koncentratorze i ochrona CPU',
          detail:
            'Na szybkich koncentratorach DC (>1 Gbps) niepróbkowany eksport `cflowd` 1:1 potrafi wygenerować ogromny ruch UDP i przeciążyć licencje kolektora. Stosuj **próbkowanie deterministyczne** (`1:100` lub `1:500`) na koncentratorach, utrzymując `1:1` w oddziałach o małym paśmie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zawsze potwierdź, że NBAR2 / **DPI** jest włączone w docelowych oddziałach przed oczekiwaniem nazw aplikacji w rekordach `cflowd`. Bez DPI kolektory otrzymują jedynie krotki L3/L4 (IP + port).'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Jeśli kolektor doświadcza nasycenia UDP lub rośnie zużycie CPU w oddziale, usuń akcję `cflowd` albo odepnij `cflowd-template` z Centralized Policy; eksport przepływów zatrzymuje się natychmiast bez przerywania przekazywania ruchu.'
        }
      ],
      cliTitles: [
        'Szablon cflowd IPFIX i przypisanie do Data Policy (Simulated evidence)',
        'Weryfikacja eksportera cflowd i bieżącej pamięci przepływów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan app-fwd cflowd collector` zgłasza osiągalność `10.99.20.50:4739` w VPN 10 przy rosnącym `exported-packets` i `dropped-packets: 0`.',
      troubleshooting: [
        {
          symptom: 'Kolektor odbiera rekordy przepływów zawierające wyłącznie IP/Port, bez nazw aplikacji NBAR2',
          causes: [
            'Widoczność aplikacji / DPI jest wyłączona w oddziałowej Centralized Policy lub konfiguracji App-Route/App-Discovery.'
          ],
          resolution: [
            'Włącz DPI/Application Visibility dla docelowej `site-list` i sprawdź, czy `show sdwan policy data-policy-filter` oraz statystyki DPI pokazują aktywną klasyfikację.'
          ]
        },
        {
          symptom: '`show sdwan app-fwd cflowd statistics` wykazuje zero wyeksportowanych pakietów do `10.99.20.50`',
          causes: [
            'Brak przypisania `cflowd-template` w sekcji `apply-policy`, błędny VPN ID (`vpn 10` zamiast `vpn 0`) lub zapora blokująca UDP `4739`.'
          ],
          resolution: [
            'Zweryfikuj, czy `cflowd-template` jest przypięty do właściwej `site-list`, sprawdź osiągalność (`ping vrf 10 10.99.20.50`) i zezwól na UDP `4739` na zaporach pośrednich.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan wdrożenia firmowego cflowd IPFIX i doboru próbkowania',
        objectives: [
          'Zaprojektować timery `cflowd-template` i współczynniki próbkowania dla oddziałów i DC Hubs',
          'Zweryfikować porty zapory kolektora oraz dobór VPN'
        ],
        steps: [
          'Napisz `cflowd-template` wysyłający IPFIX UDP 4739 do `10.99.20.50` w VPN 10 z aktywnym/nieaktywnym limitem czasu `60/15`.',
          'Określ współczynniki próbkowania dla: Small Branch (50 Mbps), Campus (500 Mbps) i Dual-Edge DC Hub (10 Gbps).',
          'Wypisz 3 polecenia weryfikacyjne potwierdzające brak odrzucanych pakietów eksportu.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego ustawia się `flow-active-timeout 60` zamiast zostawiać bardzo długi limit czasu w cflowd?',
          a: 'B1-B2: Aby panele monitorowania widziały duże trwające transfery plików co minutę, zamiast czekać aż się zakończą. Szczegóły Senior: Active timeout cyklicznie zrzuca długie przepływy TCP (kopie zapasowe, wideo, synchronizacje baz) do rekordów IPFIX co 60 s, zapobiegając sztucznym skokom na wykresach i opóźnieniu wykrywania anomalii.'
        },
        {
          q: 'Dlaczego szybkie DC Hubs stosują próbkowanie przepływów (`1:100`+), podczas gdy małe oddziały często używają `1:1`?',
          a: 'B1-B2: Aby obciążone koncentratory nie zalały serwera monitoringu i nie marnowały pasma. Szczegóły Senior: Niepróbkowany IPFIX przy wielogigabitowej przepustowości koncentratora gwałtownie zwiększa wolumen eksportu UDP, narzut CPU i koszty licencji EPS kolektora. Próbkowanie zachowuje wiarygodne trendy największych nadawców przy ułamku obciążenia.'
        },
        {
          q: 'Jaki dodatkowy warunek gwarantuje, że `cflowd` eksportuje nazwy aplikacji (np. `office365`, `zoom`) zamiast samego portu 443?',
          a: 'B1-B2: Na routerze musi być włączona głęboka inspekcja pakietów (DPI / NBAR2). Szczegóły Senior: Szyfrowane aplikacje webowe współdzielą port TCP 443; NBAR2/DPI analizuje TLS SNI i sygnatury przepływów, aby dopisać pole ID aplikacji wewnątrz eksportowanych rekordów IPFIX.'
        },
        {
          q: 'Jaki jest najbezpieczniejszy sposób korzystania z kopiowania pakietów na produkcji bez szkody dla WAN?',
          a: 'B1-B2: Przechwytywać krótko ruch tylko jednego konkretnego urządzenia, a potem od razu wyłączyć funkcję. Szczegóły Senior: Ograniczaj ACL kopiowania do pojedynczego adresu hosta `/32`, eksportuj do lokalnego kolektora w LAN (nie przez przeciążone łącza WAN) i usuń sekwencję mirroringu natychmiast po zapisaniu `.pcap`.'
        }
      ]
    }
  );

  // =========================================================================
  // 14. sdwan5d1-pol-local-ctrl-bgp-ospf
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-local-ctrl-bgp-ospf',
    {
      title: 'Локальна політика керування — карти маршрутів, списки префіксів і налаштування AS-Path на боці сервісів',
      designBrief:
        'Створіть впорядковані локальні політики керування (route-maps, prefix-lists, списки AS-path), прив’язані через Device Templates/Configuration Groups, для налаштування сусідства BGP, OSPF і EIGRP на боці сервісів незалежно від vSmart.',
      overview:
        'Тоді як Centralized Control Policies керують **оверлеєм SD-WAN (OMP на vSmart)**, **Localized Control Policies** керують **локальними протоколами маршрутизації на боці сервісів кожного Edge (BGP, OSPF, EIGRP)**. Створені в **Configuration -> Policies -> Localized Policy** (або Policy Objects у UX 2.0) і прив’язані безпосередньо до **Device Template / Configuration Group**, вони транслюються безпосередньо в нативні секції IOS-XE `route-map`, `ip prefix-list` та `ip as-path access-list`.',
      keyConcepts: [
        {
          term: 'Детермінована фільтрація префіксів до потрапляння в OMP',
          detail:
            'Ніколи не передавайте сирі префікси ЦОД або кампусу наосліп в OMP. Використовуйте вхідний **prefix-list** усередині локального route-map, щоб приймати лише коректні корпоративні сумаризації RFC 1918 (наприклад, `10.10.0.0/16 le 24`) і відхиляти шум із `/32` хостів або несанкціоновані витоки `0.0.0.0/0`.'
        },
        {
          term: 'Вихідний `AS_PATH` prepend і MED',
          detail:
            'На резервних DC Edge або запасних стиках MPLS використовуйте локальні вихідні route-maps для встановлення більшого **MED** (`200`) і **`as-path prepend`** (`65100 65100`), детерміновано спрямовуючи вхідний трафік із ЦОД до філій на основний Edge.'
        },
        {
          term: 'Неявний deny і дисципліна послідовностей',
          detail:
            'Обидві конструкції IOS-XE — `route-map` та `ip prefix-list` — завершуються **неявним `deny any`**. Завжди додавайте явну фінальну послідовність `permit` лише тоді, коли свідомо пропускаєте решту префіксів — інакше легітимні маршрути LAN непомітно зникнуть.'
        }
      ],
      architectureDetails: [
        {
          title: 'Тегування та нормалізація спільнот BGP',
          detail:
            'Стандартизуйте **BGP communities** (наприклад, `65100:100` DC-Primary, `65100:200` DC-Standby, `65100:999` Local-No-Export) і **теги маршрутів** (`65500` OMP-originated) усередині Localized Control Policies, щоб вищі комутатори ядра ЦОД ухвалювали чисті рішення політик без крихкого жорсткого вписування IP-префіксів.'
        },
        {
          title: 'Нульова залежність від vSmart під час відмов',
          detail:
            'Localized Control Policies зберігаються безпосередньо в робочій конфігурації IOS-XE. Навіть якщо всі контролери vSmart недоступні, локальна фільтрація маршрутів BGP/OSPF і додавання `AS_PATH` залишаються на 100% активними.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Редагування локального route-map, прив’язаного до активного сусіда BGP, запускає зміни політики **під час наступного оновлення/розгортання маршрутів** (або soft-reset). Завжди переглядайте **Config Diff** і за потреби безпечно виконуйте `clear ip bgp ... soft out/in`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Клонуйте Localized Policy перед редагуванням і зберігайте посилання на попередню версію в історії Git/Manager. Відкат Device Template/Configuration Group атомарно відновлює точні попередні route-maps IOS-XE.'
        }
      ],
      cliTitles: [
        'Локальний Route-Map для вхідного/вихідного BGP на боці сервісів (Simulated evidence)',
        'Перевірка лічильників збігів локального Route-Map (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show route-map RM-DC-IN` показує зростання `Policy routing matches` для коректних сумаризацій ЦОД `10.10.0.0/16 le 24`; `RM-DC-OUT` маркує вихідні сумаризації філій параметрами `metric 50`, `community 65100:100` і `tag 65500`.',
      troubleshooting: [
        {
          symptom: 'Сусід BGP у стані Established, але після розгортання `RM-DC-IN` на вхід приймається нуль префіксів',
          causes: [
            'Неявний `deny` наприкінці `PL-DC-VALID-IN` або `RM-DC-IN` відхиляє підмережі з маскою `/25`–`/32` поза межами `le 24`.'
          ],
          resolution: [
            'Перегляньте лічильники збігів у `show ip prefix-list detail PL-DC-VALID-IN` і скоригуйте обмеження довжини префікса (`le 24` -> `le 26`, якщо потрібно).'
          ]
        },
        {
          symptom: 'Ядро ЦОД ігнорує вихідний `AS_PATH` prepend, налаштований на резервному Edge',
          causes: [
            'Ядро ЦОД перевизначає вибір шляху вищим **`local-preference`** або **Weight**, які переважають довжину `AS_PATH` у найкращому шляху BGP.'
          ],
          resolution: [
            'Пам’ятайте порядок BGP: `Weight > Local-Pref > AS-Path > Origin > MED`. Узгодьте вхідний `local-preference` на ядрі ЦОД із проєктом резервування SD-WAN.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Стандарт локального Route-Map і Community для ЦОД із двома Edge',
        objectives: [
          'Написати вхідні/вихідні prefix-lists + route-maps для основного та резервного DC Edge',
          'Перевірити взаємодію з вибором найкращого шляху BGP'
        ],
        steps: [
          'Напишіть `RM-DC-IN`, `RM-DC-OUT-PRIMARY` (MED 50, community `65100:100`) і `RM-DC-OUT-STANDBY` (MED 200, prepend ×2, community `65100:200`).',
          'Перевірте лічильники спрацювань prefix-list і задокументуйте, чому `0.0.0.0/0 le 32` явно заборонено на вході.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому фундаментальна різниця між Centralized Control Policy та Localized Control Policy?',
          a: 'B1-B2: Centralized керує оверлеєм SD-WAN (OMP на vSmart); Localized керує власними протоколами LAN-маршрутизації на маршрутизаторі (BGP/OSPF/EIGRP). Деталі Senior: Localized Control Policies компілюються безпосередньо в секції IOS-XE `route-map`/`prefix-list` через шаблони/Config Groups і працюють із нульовою залежністю від vSmart під час експлуатації.'
        },
        {
          q: 'Чому інженери віддають перевагу BGP communities у локальних route-maps замість величезних статичних prefix-lists?',
          a: 'B1-B2: Communities працюють як прості мітки, тому не потрібно постійно оновлювати списки IP всюди. Деталі Senior: Тегування маршрутів один раз у місці походження (`65100:100` основний, `65100:200` резервний) відокремлює політики ядра ЦОД від постійних змін IP-адресації та спрощує симетрію на двох граничних вузлах.'
        },
        {
          q: 'Чому `as-path prepend` на резервному Edge може не відвести вхідний трафік ядра ЦОД?',
          a: 'B1-B2: Тому що ядро ЦОД може мати сильніше правило пріоритету, яке ігнорує довжину AS-path. Деталі Senior: У виборі найкращого шляху BGP параметри `Weight` і `LOCAL_PREF` оцінюються *раніше* за `AS_PATH`. Переконайтеся, що ядро ЦОД не встановлює вищий `local-preference` для резервного сусіда.'
        },
        {
          q: 'Що відбувається з легітимними префіксами, якщо забути явну фінальну послідовність permit у route-map?',
          a: 'B1-B2: Вони непомітно відкидаються. Деталі Senior: Кожен `route-map` і `prefix-list` в IOS-XE завершується неявним `deny`. Завжди перевіряйте лічильники спрацювань за допомогою `show route-map` та `show ip prefix-list detail` одразу після розгортання.'
        }
      ]
    },
    {
      title: 'Lokalna polityka sterowania — mapy tras, listy prefiksów i strojenie AS-Path po stronie usług',
      designBrief:
        'Utwórz przejrzyste lokalne polityki sterowania (route-maps, prefix-lists, listy AS-path), przypisane przez Device Templates/Configuration Groups, aby dostrajać sąsiedztwa BGP, OSPF i EIGRP po stronie usług niezależnie od vSmart.',
      overview:
        'Podczas gdy Centralized Control Policies zarządzają **nakładką SD-WAN (OMP na vSmart)**, **Localized Control Policies** zarządzają **lokalnymi protokołami routingu po stronie usług każdego Edge (BGP, OSPF, EIGRP)**. Tworzone w **Configuration -> Policies -> Localized Policy** (lub Policy Objects w UX 2.0) i przypisywane bezpośrednio do **Device Template / Configuration Group**, kompilują się wprost do natywnych bloków IOS-XE `route-map`, `ip prefix-list` oraz `ip as-path access-list`.',
      keyConcepts: [
        {
          term: 'Deterministyczne filtrowanie prefiksów przed wejściem do OMP',
          detail:
            'Nigdy nie wpuszczaj surowych prefiksów DC lub kampusu na ślepo do OMP. Użyj przychodzącej **prefix-list** wewnątrz lokalnej route-map, aby akceptować wyłącznie prawidłowe firmowe sumaryzacje RFC 1918 (np. `10.10.0.0/16 le 24`) i odrzucać szum hostów `/32` lub nieautoryzowane przecieki `0.0.0.0/0`.'
        },
        {
          term: 'Wychodzące `AS_PATH` Prepending i MED',
          detail:
            'Na zapasowych DC Edge lub zapasowych stykach MPLS używaj lokalnych wychodzących route-maps do ustawiania wyższego **MED** (`200`) oraz **`as-path prepend`** (`65100 65100`), deterministycznie kierując ruch przychodzący z DC do oddziałów przez główny Edge.'
        },
        {
          term: 'Niejawne deny i dyscyplina sekwencji',
          detail:
            'Zarówno `route-map`, jak i `ip prefix-list` w IOS-XE kończą się **niejawnym `deny any`**. Zawsze dodawaj jawną końcową sekwencję `permit` tylko wtedy, gdy świadomie przepuszczasz pozostałe prefiksy — w przeciwnym razie legalne trasy LAN znikną po cichu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Tagowanie i normalizacja społeczności BGP',
          detail:
            'Ustandaryzuj **BGP communities** (np. `65100:100` DC-Primary, `65100:200` DC-Standby, `65100:999` Local-No-Export) oraz **tagi tras** (`65500` OMP-originated) w Localized Control Policies, aby nadrzędne rdzenie DC podejmowały czyste decyzje polityk bez kruchego wpisywania prefiksów IP na sztywno.'
        },
        {
          title: 'Zerowa zależność od vSmart podczas awarii',
          detail:
            'Localized Control Policies rezydują bezpośrednio w działającej konfiguracji IOS-XE. Nawet gdy wszystkie kontrolery vSmart są nieosiągalne, lokalne filtrowanie tras BGP/OSPF i wydłużanie `AS_PATH` pozostają w 100% aktywne.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Edycja lokalnej route-map przypiętej do aktywnego sąsiada BGP wyzwala zmiany polityki **przy kolejnym odświeżeniu tras/wypchnięciu** (lub miękkim resecie). Zawsze sprawdzaj **Config Diff** i w razie potrzeby wykonuj bezpiecznie `clear ip bgp ... soft out/in`.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Sklonuj Localized Policy przed edycją i zachowaj poprzednią wersję w historii Git/Manager. Przywrócenie Device Template/Configuration Group atomowo odtwarza poprzednie route-maps IOS-XE.'
        }
      ],
      cliTitles: [
        'Lokalna Route-Map dla przychodzącego/wychodzącego BGP po stronie usług (Simulated evidence)',
        'Weryfikacja liczników dopasowań lokalnej Route-Map (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show route-map RM-DC-IN` wyświetla rosnące `Policy routing matches` dla prawidłowych sumaryzacji DC `10.10.0.0/16 le 24`; `RM-DC-OUT` oznacza wychodzące sumaryzacje oddziałowe wartościami `metric 50`, `community 65100:100` i `tag 65500`.',
      troubleshooting: [
        {
          symptom: 'Sąsiad BGP jest w stanie Established, ale po wdrożeniu `RM-DC-IN` na wejściu przyjmowanych jest zero prefiksów',
          causes: [
            'Niejawne `deny` na końcu `PL-DC-VALID-IN` lub `RM-DC-IN` odrzuca podsieci o maskach `/25`–`/32` wykraczające poza `le 24`.'
          ],
          resolution: [
            'Sprawdź liczniki trafień w `show ip prefix-list detail PL-DC-VALID-IN` i dostosuj granice długości prefiksów (`le 24` -> `le 26`, jeśli wymagane).'
          ]
        },
        {
          symptom: 'Rdzeń DC ignoruje wychodzący `AS_PATH` prepend skonfigurowany na zapasowym Edge',
          causes: [
            'Rdzeń DC nadpisuje wybór ścieżki wyższym **`local-preference`** lub **Weight**, które wygrywają z długością `AS_PATH` w wyborze najlepszej trasy BGP.'
          ],
          resolution: [
            'Pamiętaj o kolejności BGP: `Weight > Local-Pref > AS-Path > Origin > MED`. Uzgodnij przychodzące `local-preference` na rdzeniu DC z projektem zapasowym SD-WAN.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Standard lokalnej Route-Map i Community dla DC z dwoma Edge',
        objectives: [
          'Napisać przychodzące/wychodzące prefix-lists + route-maps dla głównego i zapasowego DC Edge',
          'Zweryfikować interakcję z wyborem najlepszej trasy BGP'
        ],
        steps: [
          'Napisz `RM-DC-IN`, `RM-DC-OUT-PRIMARY` (MED 50, community `65100:100`) i `RM-DC-OUT-STANDBY` (MED 200, prepend ×2, community `65100:200`).',
          'Sprawdź liczniki trafień prefix-list i udokumentuj, dlaczego `0.0.0.0/0 le 32` jest jawnie odrzucane na wejściu.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest fundamentalna różnica między Centralized Control Policy a Localized Control Policy?',
          a: 'B1-B2: Centralized steruje nakładką SD-WAN (OMP na vSmart); Localized steruje własnymi protokołami routingu LAN na routerze (BGP/OSPF/EIGRP). Szczegóły Senior: Localized Control Policies kompilują się bezpośrednio do bloków IOS-XE `route-map`/`prefix-list` przez szablony/Config Groups i działają przy zerowej zależności od vSmart w czasie pracy.'
        },
        {
          q: 'Dlaczego inżynierowie preferują społeczności BGP w lokalnych route-maps zamiast ogromnych statycznych prefix-lists?',
          a: 'B1-B2: Społeczności działają jak proste etykiety, więc nie trzeba ciągle aktualizować list IP wszędzie. Szczegóły Senior: Oznaczanie tras raz u źródła (`65100:100` główna, `65100:200` zapasowa) uniezależnia polityki rdzenia DC od zmian adresacji IP i upraszcza symetrię na parze węzłów brzegowych.'
        },
        {
          q: 'Dlaczego `as-path prepend` na zapasowym Edge może nie odciągnąć przychodzącego ruchu z rdzenia DC?',
          a: 'B1-B2: Ponieważ rdzeń DC może mieć silniejszą regułę preferencji, która ignoruje długość AS-path. Szczegóły Senior: W wyborze najlepszej trasy BGP `Weight` i `LOCAL_PREF` są oceniane *przed* `AS_PATH`. Zweryfikuj, czy rdzeń DC nie nadaje wyższego `local-preference` zapasowemu sąsiadowi.'
        },
        {
          q: 'Co dzieje się z legalnymi prefiksami, jeśli zapomnisz jawnej końcowej sekwencji permit w route-map?',
          a: 'B1-B2: Zostają po cichu odrzucone. Szczegóły Senior: Każda `route-map` i `prefix-list` w IOS-XE kończy się niejawnym `deny`. Zawsze kontroluj liczniki trafień za pomocą `show route-map` i `show ip prefix-list detail` natychmiast po wdrożeniu.'
        }
      ]
    }
  );

  // =========================================================================
  // 15. sdwan5d1-pol-tshoot-commit-rollback
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-pol-tshoot-commit-rollback',
    {
      title: 'Відкат активації політики, блокування транзакцій і перевірка без застосування змін (show sdwan policy)',
      designBrief:
        'Запровадьте передбачувану процедуру зміни політик із порівнянням у Manager Preview/Dry-Run, створенням копії версії перед редагуванням, блокуваннями транзакцій IOS-XE і швидким відкатом із перевіркою через `show sdwan policy`.',
      overview:
        'Навіть математично бездоганна політика SD-WAN може спричинити глобальний збій, якщо активувати її одразу в робочому середовищі без **попереднього dry-run перегляду**, **обмеження пілотним `site-list`** і **готовності до миттєвого відкату**. Catalyst SD-WAN надає вбудовані запобіжники: **клонування та версіонування політик**, **Config Preview (згенерованого CLI)**, **автоматичний відкат NETCONF `confirm-timeout`**, якщо зникає керівний зв’язок, та глибоку діагностику під час роботи через **`show sdwan policy`**.',
      keyConcepts: [
        {
          term: 'Патерн версіонування «клонуй перед редагуванням»',
          detail:
            'Ніколи не редагуйте **активну** Centralized Policy безпосередньо на місці. Завжди виконуйте **Copy -> Rename** (`POL-GLOBAL-v24` -> `POL-GLOBAL-v25-CHG1234`), вносьте правки у неактивну копію, переглядайте згенерований CLI політики й активуйте лише у затверджене вікно. Відкат = повторна активація `POL-GLOBAL-v24`.'
        },
        {
          term: 'Блокування транзакції NETCONF і автоматичний відкат',
          detail:
            'Якщо розгортання Device Template або Configuration Group випадково розриває керівне з’єднання DTLS/TLS від Edge до **vSmart/Manager**, **таймер відкату Edge** (наприклад, типово 5 хвилин) **автоматично повертає** всю зафіксовану транзакцію до останньої робочої конфігурації — запобігаючи ізоляції віддалених майданчиків.'
        },
        {
          term: 'Попередній Dry-Run перегляд згенерованої політики до активації',
          detail:
            'На вкладці **Preview** у Manager перевірте точний згенерований CLI `policy` (`control-policy`, `data-policy`, `app-route-policy`, `apply-policy`) рядок за рядком перед натисканням Activate. Перехоплюйте відсутній `default-action accept`, хибний `site-list` або переплутані напрямки (`in` проти `out`) **до того**, як vSmart скомпілює політику.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поетапний процес активації «спершу пілот»',
          detail:
            'Завжди дотримуйтеся 4-етапного процесу змін: **(1)** клонувати активну політику; **(2)** прив’язати нову підполітику виключно до `SITES-PILOT` (1–2 філії); **(3)** перевірити `show sdwan policy from-vsmart` + `data-policy-filter` + реальну перевірку застосунку; **(4)** поширити на регіональні або глобальні `site-list`.'
        },
        {
          title: 'Одночасне блокування адміністраторів і керування змінами',
          detail:
            'Manager блокує активні об’єкти політик під час розгортання, щоб двоє інженерів не змогли застосувати конфліктні зміни одночасно. Координуйте активації глобальних централізованих політик через одного відповідального виконавця на вікно обслуговування.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вимикайте й не скорочуйте агресивно **таймер відкату шаблону** на стільникових чи супутникових філіях із високою затримкою — повільне перепідключення площини керування може викликати хибні автоматичні відкати під час звичайних змін шаблонів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зафіксуйте точну **назву попередньої Active Policy** та **позначку часу** у тікеті зміни **до** натискання Activate. Якщо KPI погіршуються (`коливання BFD`, `падіння кількості маршрутів OMP`, `сплеск звернень у підтримку`), негайно повторно активуйте попередню версію й підтвердьте повернення через `show policy from-vmanage` на vSmart.'
        }
      ],
      cliTitles: [
        'Набір команд аудиту політик на Edge і vSmart під час роботи (Simulated evidence)',
        'Безпечна перевірка після аварійного відкату (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): базовий стан до зміни збігається з виводом `show sdwan policy from-vsmart`, `show sdwan omp summary` і `show sdwan control connections` після відкату, підтверджуючи атомарне повернення політики без залишкових застарілих правил.',
      troubleshooting: [
        {
          symptom: 'Віддалена стільникова філія сама відкочує застосування шаблону через 5 хвилин після статусу "In Progress" у Manager',
          causes: [
            'Нова конфігурація тимчасово розірвала керівне з’єднання DTLS/TLS до Manager/vSmart, запустивши **таймер авто-відкату Edge**.'
          ],
          resolution: [
            'Перегляньте застосований Config Diff на наявність змін WAN IP, кольору, міжмережевого екрана або маршрутних політик, які порушують досяжність площини керування до vBond/vSmart/Manager.'
          ]
        },
        {
          symptom: 'Manager відхиляє активацію політики з повідомленням "Policy is locked / task already running"',
          causes: [
            'Завдання застосування шаблону або активації централізованої політики іншого адміністратора ще триває на vSmart.'
          ],
          resolution: [
            'Дочекайтеся завершення активного завдання в **Administration -> Tasks** (НЕ переривайте примусово справні завдання), узгодьте черговість змін і повторіть спробу.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Безпечна активація політики, Dry-Run і тренування 60-секундного відкату',
        objectives: [
          'Виконати стандартну процедуру clone -> preview -> pilot -> rollback',
          'Звірити лічильники до та після змін на Edge і vSmart'
        ],
        steps: [
          'Напишіть 6-крокову інструкцію до тікета змін, що охоплює: зняття базових показників, клонування Active Policy, перевірки CLI Preview, тест на пілотному `site-list`, просування і критерії запуску відкату.',
          'Додайте точні команди перевірки `show sdwan policy`, `show policy from-vmanage` та `show sdwan omp summary`.',
          'Визначте 3 кількісні тригери відкату (наприклад, >10% втрати маршрутів OMP, падіння сеансів BFD, розрив керівного з’єднання).'
        ]
      },
      interviewQA: [
        {
          q: 'Чому НІКОЛИ не слід редагувати Active Centralized Policy безпосередньо в робочому середовищі?',
          a: 'B1-B2: Бо якщо щось піде не так, у вас не залишиться чистої незміненої копії, на яку можна миттєво перемкнутися назад. Деталі Senior: Клонування (`POL-v24` -> `POL-v25`) зберігає точну незмінну резервну версію. Якщо активація спричиняє неочікувані втрати, повторна активація `POL-v24` виконує чистий атомарний відкат на vSmart за лічені секунди.'
        },
        {
          q: 'Як механізм авто-відкату Edge рятує віддалені філії від повної втрати керування?',
          a: 'B1-B2: Якщо нове налаштування відрізає маршрутизатор від контролера, він автоматично скасовує зміну через кілька хвилин. Деталі Senior: Коли Manager фіксує конфігурацію через NETCONF із `confirm-timeout`, Edge має підтвердити зв’язок керування з Manager/vSmart у межах цього таймера; інакше IOS-XE автоматично повертає всю транзакцію до попередньої робочої конфігурації.'
        },
        {
          q: 'Які дві команди CLI дають найшвидше підтвердження того, яка саме централізована політика працює просто зараз?',
          a: 'B1-B2: `show policy from-vmanage` на контролері та `show sdwan policy from-vsmart` на маршрутизаторі філії. Деталі Senior: Разом вони перевіряють обидва кінці розповсюдження: vSmart підтверджує, що саме Manager передав для Control/Data/AAR, а Edge підтверджує точну Data/AAR/Cflowd-політику, активну в апаратному пересиланні.'
        },
        {
          q: 'Які базові числові показники завжди потрібно зафіксувати перед активацією великої централізованої політики?',
          a: 'B1-B2: Скільки маршрутів, тунелів і з’єднань були справними до початку робіт. Деталі Senior: Зафіксуйте `show sdwan omp summary` (отримані/надіслані маршрути й TLOC), кількість `show sdwan bfd sessions` і стан `show sdwan control connections`. Порівняння чисел після зміни та після відкату миттєво виявляє приховану надмірну фільтрацію.'
        }
      ]
    },
    {
      title: 'Wycofanie aktywacji polityki, blokada transakcji i weryfikacja próbna (show sdwan policy)',
      designBrief:
        'Wprowadź przewidywalną procedurę zmian polityk z porównaniem w Manager Preview/Dry-Run, tworzeniem kopii wersji przed edycją, blokadami transakcji IOS-XE i szybkim wycofaniem zmian weryfikowanym przez `show sdwan policy`.',
      overview:
        'Nawet matematycznie idealna polityka SD-WAN może wywołać globalną awarię, jeśli zostanie aktywowana bezpośrednio na produkcji bez **podglądu dry-run**, **ograniczenia do pilotażowej `site-list`** i **gotowości do natychmiastowego wycofania**. Catalyst SD-WAN zapewnia wbudowane zabezpieczenia: **klonowanie i wersjonowanie polityk**, **Config Preview (wyrenderowanego CLI)**, **automatyczne wycofanie NETCONF `confirm-timeout`** w razie utraty łączności zarządzającej oraz głęboką inspekcję w czasie rzeczywistym przez **`show sdwan policy`**.',
      keyConcepts: [
        {
          term: 'Wzorzec wersjonowania „klonuj przed edycją”',
          detail:
            'Nigdy nie edytuj **aktywnej** Centralized Policy bezpośrednio w miejscu. Zawsze wykonuj **Copy -> Rename** (`POL-GLOBAL-v24` -> `POL-GLOBAL-v25-CHG1234`), wprowadzaj zmiany w nieaktywnej kopii, podejrzyj wygenerowane CLI polityki i aktywuj dopiero w zatwierdzonym oknie. Wycofanie = reaktywacja `POL-GLOBAL-v24`.'
        },
        {
          term: 'Blokada transakcji NETCONF i automatyczne wycofanie',
          detail:
            'Jeśli wypchnięcie Device Template lub Configuration Group przypadkowo zerwie połączenie sterujące DTLS/TLS z Edge do **vSmart/Manager**, **timer wycofania na Edge** (np. domyślnie 5 minut) **automatycznie cofa** całą zatwierdzoną transakcję do ostatniej działającej konfiguracji — zapobiegając odcięciu zdalnych lokalizacji.'
        },
        {
          term: 'Podgląd Dry-Run wyrenderowanej polityki przed aktywacją',
          detail:
            'W zakładce **Preview** w Manager przejrzyj dokładne wyrenderowane CLI `policy` (`control-policy`, `data-policy`, `app-route-policy`, `apply-policy`) wiersz po wierszu przed kliknięciem Activate. Wyłapuj brakujące `default-action accept`, błędną `site-list` czy odwrócone kierunki (`in` vs `out`), **zanim** vSmart skompiluje politykę.'
        }
      ],
      architectureDetails: [
        {
          title: 'Etapowy proces aktywacji „najpierw pilot”',
          detail:
            'Zawsze stosuj 4-etapowy proces zmian: **(1)** sklonuj aktywną politykę; **(2)** przypnij nową podpolitykę wyłącznie do `SITES-PILOT` (1–2 oddziały); **(3)** sprawdź `show sdwan policy from-vsmart` + `data-policy-filter` + rzeczywisty test aplikacji; **(4)** promuj do regionalnych lub globalnych `site-list`.'
        },
        {
          title: 'Współbieżna blokada administratorów i nadzór nad zmianami',
          detail:
            'Manager blokuje aktywne obiekty polityk podczas wdrażania, aby dwóch inżynierów nie wypchnęło kolidujących zatwierdzeń jednocześnie. Koordynuj globalne aktywacje polityk centralnych przez jednego właściciela zmiany na okno serwisowe.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wyłączaj ani nie skracaj agresywnie **timera wycofania szablonu** w oddziałach satelitarnych lub komórkowych o wysokim opóźnieniu — powolne ponowne nawiązanie połączenia sterującego może wywołać fałszywe automatyczne wycofanie podczas normalnych zatwierdzeń szablonów.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zapisz dokładną **nazwę poprzedniej Active Policy** i **znacznik czasu** w zgłoszeniu zmiany **przed** kliknięciem Activate. Jeśli wskaźniki KPI ulegną pogorszeniu (`wahania BFD`, `spadek liczby tras OMP`, `fala zgłoszeń do helpdesku`), natychmiast reaktywuj poprzednią wersję i potwierdź powrót przez `show policy from-vmanage` na vSmart.'
        }
      ],
      cliTitles: [
        'Zestaw poleceń audytu polityk w czasie pracy na Edge i vSmart (Simulated evidence)',
        'Bezpieczna weryfikacja po awaryjnym wycofaniu zmian (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): stan bazowy sprzed zmiany zgadza się z wynikami `show sdwan policy from-vsmart`, `show sdwan omp summary` oraz `show sdwan control connections` po wycofaniu, potwierdzając atomowe cofnięcie polityki bez pozostałych nieaktualnych reguł.',
      troubleshooting: [
        {
          symptom: 'Zdalny oddział komórkowy sam cofa wdrożenie szablonu 5 minut po komunikacie Manager "In Progress"',
          causes: [
            'Nowa konfiguracja tymczasowo zerwała połączenie sterujące DTLS/TLS do Manager/vSmart, uruchamiając **timer automatycznego wycofania na Edge**.'
          ],
          resolution: [
            'Przejrzyj wypchnięty Config Diff pod kątem zmian WAN IP, koloru, zapory lub polityk routingu naruszających osiągalność płaszczyzny sterowania do vBond/vSmart/Manager.'
          ]
        },
        {
          symptom: 'Manager odrzuca aktywację polityki komunikatem "Policy is locked / task already running"',
          causes: [
            'Zadanie wypchnięcia szablonu lub aktywacji polityki centralnej innego administratora nadal trwa na vSmart.'
          ],
          resolution: [
            'Poczekaj na zakończenie aktywnego zadania w **Administration -> Tasks** (NIE przerywaj siłowo zdrowych zadań), skoordynuj własność zmiany i ponów próbę.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Bezpieczna aktywacja polityki, Dry-Run i ćwiczenie 60-sekundowego wycofania',
        objectives: [
          'Wykonać procedurę SOP clone -> preview -> pilot -> rollback',
          'Zweryfikować liczniki bazowe przed i po na Edge oraz vSmart'
        ],
        steps: [
          'Napisz 6-krokowy podręcznik operacyjny do zgłoszenia zmiany obejmujący: zebranie stanu bazowego, klonowanie Active Policy, kontrolę CLI Preview, test na pilotażowej `site-list`, promocję i kryteria uruchomienia wycofania.',
          'Uwzględnij dokładne polecenia weryfikacyjne `show sdwan policy`, `show policy from-vmanage` i `show sdwan omp summary`.',
          'Określ 3 ilościowe wyzwalacze wycofania (np. spadek tras OMP >10%, spadek liczby sesji BFD, rozłączenie połączenia sterującego).'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego NIGDY nie wolno edytować Active Centralized Policy bezpośrednio na produkcji?',
          a: 'B1-B2: Ponieważ jeśli coś pójdzie źle, nie masz czystej nienaruszonej kopii, na którą można natychmiast przełączyć się z powrotem. Szczegóły Senior: Klonowanie (`POL-v24` -> `POL-v25`) zachowuje dokładną niezmienną wersję zapasową. Gdy aktywacja wywoła nieoczekiwane straty, reaktywacja `POL-v24` wykonuje czyste atomowe wycofanie na vSmart w kilka sekund.'
        },
        {
          q: 'W jaki sposób mechanizm automatycznego wycofania Edge ratuje zdalne oddziały przed odcięciem od zarządzania?',
          a: 'B1-B2: Jeśli nowe ustawienie odetnie router od kontrolera, router sam cofa zmianę po kilku minutach. Szczegóły Senior: Gdy Manager zatwierdza konfigurację przez NETCONF z `confirm-timeout`, Edge musi potwierdzić łączność sterującą z Manager/vSmart w czasie tego timera; w przeciwnym razie IOS-XE automatycznie przywraca całą transakcję do poprzedniej działającej konfiguracji.'
        },
        {
          q: 'Które dwa polecenia CLI dają najszybszy dowód, jaka polityka centralna faktycznie działa w tej chwili?',
          a: 'B1-B2: `show policy from-vmanage` na kontrolerze oraz `show sdwan policy from-vsmart` na routerze oddziałowym. Szczegóły Senior: Razem weryfikują oba końce dystrybucji: vSmart potwierdza, co dokładnie Manager wypchnął dla Control/Data/AAR, podczas gdy Edge potwierdza dokładną politykę Data/AAR/Cflowd aktywną sprzętowo.'
        },
        {
          q: 'Jakie liczby bazowe przed zmianą powinieneś zawsze zapisać przed aktywacją dużej polityki centralnej?',
          a: 'B1-B2: Ile tras, tuneli i połączeń było zdrowych przed rozpoczęciem prac. Szczegóły Senior: Zapisz `show sdwan omp summary` (odebrane/wysłane trasy i TLOC), liczbę `show sdwan bfd sessions` oraz status `show sdwan control connections`. Porównanie liczb po zmianie i po wycofaniu natychmiast wychwytuje ciche nadmierne filtrowanie.'
        }
      ]
    }
  );
})();
