// Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module D Localization (12 Topics)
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
    ensureVendor('uk', vendorId).categories[id] ??= ukCat;
    ensureVendor('pl', vendorId).categories[id] ??= plCat;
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
    'nexus-dc-masterclass',
    {
      name: 'Cisco Nexus, NX-OS і майстер-клас дата-центрів рівня Expert',
      summary:
        'Мережі дата-центрів рівня Senior/Principal, платформи Cisco Nexus 9000 Cloud Scale, адміністрування NX-OS, комутація Layer 2, майстер-клас vPC, маршрутизація Layer 3 underlay, фізична оптика та операційний життєвий цикл.'
    },
    {
      name: 'Cisco Nexus, NX-OS i mistrzowski kurs Data Center poziomu Expert',
      summary:
        'Sieci centrów danych poziomu Senior/Principal, platformy Cisco Nexus 9000 Cloud Scale, administracja NX-OS, przełączanie Layer 2, mistrzowski kurs vPC, routing Layer 3 underlay, optyka fizyczna oraz operacje cyklu życia.'
    }
  );

  regSub(
    'cisco',
    'nexus-l2-switching',
    {
      name: 'Комутація Layer 2 у дата-центрі, інженерія STP та LACP',
      summary:
        'Архітектура VLAN в NX-OS і відображення vn-segment, порти доступу серверів і сховищ, транкінг IEEE 802.1Q, діагностика розбіжностей PVID/allowed-VLAN, Bridge Assurance, масштаб Rapid PVST+ проти MST, детермінований STP root/guard, стани LACP Actor/Partner, поляризація хешування port-channel, переміщення MAC/storm-control та міжрівнева ізоляція збоїв L2.'
    },
    {
      name: 'Przełączanie Layer 2 w Data Center, inżynieria STP i LACP',
      summary:
        'Architektura VLAN w NX-OS i mapowanie vn-segment, porty dostępowe serwerów i pamięci masowej, trunking IEEE 802.1Q, diagnostyka niezgodności PVID/allowed-VLAN, Bridge Assurance, skalowanie Rapid PVST+ vs MST, deterministyczny root STP/guard, stany LACP Actor/Partner, polaryzacja haszowania port-channel, migracja MAC/storm-control oraz wielowarstwowa izolacja awarii L2.'
    }
  );

  // =========================================================================
  // 1. nx5d2a-l2-vlan-arch-states
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-vlan-arch-states',
    {
      title: 'Архітектура VLAN та операційні стани в NX-OS',
      designBrief:
        'Проєктуйте детерміновані широкомовні домени Layer 2 на комутаторах Cisco Nexus 9000 з використанням життєвих циклів VLAN в NX-OS, зарезервованих внутрішніх діапазонів та привʼязок VXLAN vn-segment без прихованих втрат кадрів.',
      overview:
        'У **Cisco NX-OS** створення, активація та апаратний розподіл VLAN суттєво відрізняються від звичних параметрів кампусного IOS-XE. NX-OS зберігає визначення VLAN безпосередньо в `running-config` замість застарілої бази `vlan.dat`, застосовує суворий операційний контроль `state active` проти `state suspend`, резервує внутрішній блок VLAN (типово `3968–4094`) для маршрутизованих субiнтерфейсів і системних функцій та підтримує **VXLAN** бриджинг через явні привʼязки `vn-segment <vni>` усередині VLAN.',
      keyConcepts: [
        {
          term: 'Операційні стани: active проти suspend і shutdown',
          detail: 'У NX-OS `state suspend` залишає VLAN у конфігурації бази, але вимикає пересилання Layer 2 для цього VLAN на всьому комутаторі, тоді як `shutdown` у межах `vlan <id>` деактивує локальний бриджинг L2 і повʼязаний SVI. Під час налаштування обовʼязково перевіряйте `no state suspend` та `no shutdown`, оскільки призупинені VLAN присутні в `show running-config`, але відкидають усі кадри в апаратурі.'
        },
        {
          term: 'Зарезервоване виділення внутрішніх VLAN',
          detail: 'NX-OS резервує 128 суміжних VLAN (типово `3968–4094` на Nexus 9000) для внутрішніх маршрутизованих портів Layer 3, субiнтерфейсів port-channel і діагностики. Якщо підприємство переносить наявні VLAN ID з діапазону `3968–4047` на листи Nexus, блок внутрішніх VLAN потрібно перенести командою `system vlan <start-vlan> reserve` до створення конфліктних користувацьких VLAN.'
        },
        {
          term: 'Відображення VLAN у VNI через vn-segment',
          detail: 'Коли для фабрик VXLAN активовано `feature vn-segment-vlan-based`, кожен клієнтський VLAN зіставляється 1:1 із 24-бітним ідентифікатором **VXLAN Network Identifier (VNI)** через `vn-segment <vni>` у секції `vlan <id>`. Відокремлення локальних VLAN ID на стійці від загальнофабричних VNI розвʼязує локальні теги 802.1Q і сегментацію overlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Збереження конфігурації VLAN в NX-OS',
          detail: 'На відміну від старих комутаторів Catalyst, що залежали від `vlan.dat` і VTP-синхронізації, Nexus 9000 у виробничих ЦОД працюють у режимі VTP `off` або `transparent` і зберігають усі VLAN, імена та привʼязки `vn-segment` безпосередньо в `startup-config`. Кожен Leaf-комутатор потребує явного налаштування VLAN через Ansible, Terraform, NDFC або узгоджені шаблони.'
        },
        {
          title: 'Апаратне пересилання та залежність SVI',
          detail: 'Інтерфейс SVI (`interface Vlan<id>`) в NX-OS лишається в стані `line protocol down (Autostate)`, доки сам VLAN не перейде у стан `active` і хоча б один порт пересилання (access, trunk або vPC peer-link з цим VLAN) не стане `up/up` у стані STP forwarding. Створення SVI до створення самого `vlan <id>` спричиняє тихий збій доступності шлюзу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте резервування `system vlan` і вимоги `feature vn-segment-vlan-based` перед виділенням VLAN вище `3967`. Операційний ризик: виконання `state suspend` або `shutdown` на живому виробничому VLAN миттєво блокує весь трафік хостів і SVI у цьому широкомовному домені на локальному Nexus, а переміщення `system vlan` reserve вимагає перезавантаження або чистого перезведення портів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть знімок `checkpoint pre-vlan-chg` і базовий вивід `show vlan brief` перед зміною станів VLAN або привʼязок `vn-segment`. Якщо звʼязність хостів погіршиться, поверніть попередній активний стан командами `no shutdown` / `state active` у секції `vlan <id>` або виконайте `rollback running-config checkpoint pre-vlan-chg`.'
        }
      ],
      cliTitles: [
        'Створення VLAN в NX-OS, привʼязка VXLAN vn-segment і перевірка внутрішнього резерву (Simulated evidence)',
        'Перевірка операційного стану VLAN та внутрішнього розподілу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vlan brief` показує VLAN `110` і `120` зі статусом `active` і призначеними портами; `show system internal vlan info` підтверджує відсутність перетину з внутрішніми VLAN (`3968–4094`), а `show interface Vlan110 brief` звітує `up/up`, щойно принаймні один активний порт пересилає VLAN `110`.',
      comparisonTable: {
        title: 'Операційні стани VLAN в NX-OS та їхній вплив на поведінку',
        headers: ['Стан / команда NX-OS', 'Статус у show vlan brief', 'Бриджинг L2', 'Стан SVI L3', 'Основний сценарій'],
        rows: [
          ['state active + no shutdown', 'active', 'Пересилання на активних портах STP', 'Up (якщо є активний порт у VLAN)', 'Звичайний виробничий бриджинг і маршрутизація'],
          ['state suspend', 'suspend', 'Вимкнено на всьому комутаторі', 'Down', 'Тимчасова ізоляція L2 зі збереженням конфігу'],
          ['shutdown (під vlan)', 'act/lshut', 'Вимкнено локально', 'Down (Autostate)', 'Сервісний дренаж локального VLAN і SVI'],
          ['VLAN відсутній у базі', 'Не відображається', 'Кадри відкидаються на вході', 'Admin/Line down', 'Помилка конфігурації транка або порту доступу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно налаштована NIC сервера не може досягти шлюзу за замовчуванням на Vlan110 попри статус порту up/up',
          causes: [
            'VLAN 110 призначено на інтерфейс до глобального створення `vlan 110`, або `vlan 110` залишився в стані `state suspend` / `shutdown`.',
            'VXLAN `vn-segment 10110` налаштовано без `feature vn-segment-vlan-based` або NVE peer-привʼязки, що порушує програмування списку flood в апаратурі.'
          ],
          resolution: [
            'Виконайте `show vlan id 110` і переконайтеся, що статус показує `active`, а не `suspend` чи `act/lshut`.',
            'Налаштуйте `vlan 110` зі `state active` і `no shutdown`, потім підтвердьте перехід `show interface Vlan110` у `up/up`.'
          ]
        },
        {
          symptom: 'NX-OS відхиляє створення успадкованого VLAN 3990 під час міграції з кампусу на Nexus',
          causes: [
            'VLAN 3990 потрапляє у типовий зарезервований блок внутрішніх VLAN Nexus 9000 (`3968–4094`) для маршрутизованих інтерфейсів L3.',
            'Наявні маршрутизовані субiнтерфейси чи порти вже займають динамічні внутрішні VLAN ID з цього діапазону.'
          ],
          resolution: [
            'Перевірте `show vlan internal usage`, щоб побачити виділені внутрішні VLAN.',
            'Або перенумеруйте мігрований VLAN поза `3968–4094`, або перенесіть блок командою `system vlan <new-base> reserve` у заплановане вікно перезавантаження.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому операційна різниця між `state suspend` і `shutdown` усередині визначення VLAN в NX-OS?',
          a: 'B1-B2: Обидві команди зупиняють трафік у VLAN, але `state suspend` позначає VLAN призупиненим у базі L2, а `shutdown` адміністративно вимикає локальний екземпляр VLAN. Деталі Senior: У `show vlan brief` команда `state suspend` показує `suspend` і зупиняє L2 комутацію на комутаторі, тоді як `shutdown` відображає `act/lshut` (active/local shutdown) і зберігає сам VLAN активним концептуально, але блокує локальне пересилання та переводить SVI у down через Autostate.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Nexus 9000 за замовчуванням відхиляє створення VLAN 4000 і як безпечно це вирішити?',
          a: 'B1-B2: Nexus за замовчуванням резервує верхні 128 VLAN ID для внутрішніх маршрутизованих портів. Деталі Senior: NX-OS використовує VLAN `3968–4094` внутрішньо для L3-портів (`no switchport`) і субiнтерфейсів port-channel. Конфлікт усувають або перенумерацією старого VLAN, або зсувом блока через `system vlan <start> reserve`, враховуючи, що зміна резерву зачіпає живі внутрішні привʼязки й потребує чистого вікна обслуговування.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `vn-segment` співвідноситься зі звичайним IEEE 802.1Q VLAN на листі Nexus 9000?',
          a: 'B1-B2: VLAN ID лишається локальним для портів стійки, тоді як `vn-segment` задає загальнофабричний ідентифікатор VXLAN. Деталі Senior: Із `feature vn-segment-vlan-based` 12-бітний 802.1Q VLAN (`1–4094`) класифікує локальні кадри на access/trunk портах, а `vn-segment <vni>` зіставляє цей міст-домен із 24-бітним VXLAN VNI (`1–16777214`) для інкапсуляції до underlay Spine.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому SVI в NX-OS може залишатися в `down` навіть після `no shutdown` на `interface Vlan110`?',
          a: 'B1-B2: Механізм Autostate в NX-OS тримає SVI у down, доки відповідний VLAN не існуватиме й не матиме хоча б одного активного порту пересилання. Деталі Senior: На відміну від loopback-інтерфейсів, SVI вимагає, щоб `vlan 110` був створений, перебував у `state active` / `no shutdown` і мав принаймні один порт `up/up` (access, trunk або vPC peer-link) у стані STP forwarding (якщо не задано `no autostate`).',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Переходи станів VLAN в NX-OS та аудит зарезервованого діапазону',
        objectives: [
          'Перевірити вплив `state active`, `state suspend` і `shutdown` на L2-бриджинг і стан SVI Autostate',
          'Перевірити синтаксис привʼязки `vn-segment` і межі внутрішнього резерву VLAN на Nexus 9300'
        ],
        steps: [
          'Створіть VLAN `110` і `120` з іменами та `vn-segment` ID `10110` і `10120`, перевіривши `show vlan brief`.',
          'Увімкніть `state suspend` на VLAN `120`, зафіксуйте зміну статусу в `show vlan id 120` і `show interface Vlan120`, потім поверніть `state active`.',
          'Перегляньте `show system internal vlan info` і задокументуйте точну команду, потрібну в разі вимоги VLAN `4000` для зовнішньої міграції.'
        ]
      }
    },
    {
      title: 'Architektura VLAN i stany operacyjne w NX-OS',
      designBrief:
        'Projektuj deterministyczne domeny rozgłoszeniowe Layer 2 na przełącznikach Cisco Nexus 9000 z użyciem cyklu życia VLAN w NX-OS, zarezerwowanych zakresów wewnętrznych i mapowań VXLAN vn-segment bez cichej utraty ramek.',
      overview:
        'W **Cisco NX-OS** tworzenie, aktywacja i sprzętowa alokacja VLAN znacznie różnią się od domyślnych zachowań kampusowego IOS-XE. NX-OS przechowuje definicje VLAN bezpośrednio w `running-config` zamiast w przestarzałej bazie `vlan.dat`, wymusza rygorystyczną kontrolę operacyjną `state active` vs `state suspend`, rezerwuje wewnętrzny blok VLAN (domyślnie `3968–4094`) na potrzeby trasowanych podinterfejsów i funkcji sprzętowych oraz wspiera mostkowanie **VXLAN** poprzez jawne powiązania `vn-segment <vni>` wewnątrz VLAN.',
      keyConcepts: [
        {
          term: 'Stany operacyjne: active vs suspend i shutdown',
          detail: 'W NX-OS `state suspend` zachowuje VLAN w bazie konfiguracji, ale wyłącza przekazywanie Layer 2 dla tego VLAN na całym przełączniku, natomiast `shutdown` w sekcji `vlan <id>` dezaktywuje lokalne mostkowanie L2 i powiązany SVI. Podczas wdrożeń należy bezwzględnie weryfikować `no state suspend` oraz `no shutdown`, ponieważ zawieszone VLAN widnieją w `show running-config`, lecz odrzucają wszystkie ramki sprzętowo.'
        },
        {
          term: 'Zarezerwowana alokacja wewnętrznych VLAN',
          detail: 'NX-OS rezerwuje 128 ciągłych VLAN (domyślnie `3968–4094` na Nexus 9000) dla wewnętrznych portów trasowanych Layer 3, podinterfejsów port-channel i diagnostyki. Jeśli organizacja migruje istniejące VLAN ID z zakresu `3968–4047` na liście Nexus, blok wewnętrzny trzeba przesunąć poleceniem `system vlan <start-vlan> reserve` przed utworzeniem kolidujących VLAN użytkowników.'
        },
        {
          term: 'Mapowanie VLAN na VNI przez vn-segment',
          detail: 'Gdy w fabrykach VXLAN włączone jest `feature vn-segment-vlan-based`, każdy VLAN kliencki mapuje się 1:1 na 24-bitowy identyfikator **VXLAN Network Identifier (VNI)** za pomocą `vn-segment <vni>` w sekcji `vlan <id>`. Oddzielenie lokalnych VLAN ID w szafie od ogólnofabrycznych VNI uniezależnia lokalne tagi 802.1Q od segmentacji overlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Trwałość konfiguracji VLAN w NX-OS',
          detail: 'W przeciwieństwie do starszych przełączników Catalyst zależnych od `vlan.dat` i synchronizacji VTP, Nexus 9000 w produkcyjnych centrach danych działają w trybie VTP `off` lub `transparent` i przechowują wszystkie VLAN, nazwy oraz powiązania `vn-segment` w `startup-config`. Każdy przełącznik Leaf wymaga jawnego wdrożenia VLAN przez Ansible, Terraform, NDFC lub spójne szablony.'
        },
        {
          title: 'Przekazywanie sprzętowe i zależność SVI',
          detail: 'Interfejs SVI (`interface Vlan<id>`) w NX-OS pozostaje w stanie `line protocol down (Autostate)`, dopóki VLAN nie jest w stanie `active` oraz co najmniej jeden port przekazujący (access, trunk lub vPC peer-link przenoszący ten VLAN) nie osiągnie `up/up` w stanie STP forwarding. Utworzenie SVI przed utworzeniem `vlan <id>` powoduje cichą utratę osiągalności bramy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: sprawdź rezerwację `system vlan` oraz wymagania `feature vn-segment-vlan-based` przed alokacją VLAN powyżej `3967`. Ryzyko operacyjne: wydanie `state suspend` lub `shutdown` na działającym produkcyjnym VLAN natychmiast blokuje cały ruch hostów i SVI w tej domenie rozgłoszeniowej na lokalnym przełączniku Nexus, a zmiana `system vlan` reserve wymaga restartu lub czystego przeładowania portów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wykonaj punkt kontrolny `checkpoint pre-vlan-chg` oraz zapisz bazowy wynik `show vlan brief` przed modyfikacją stanów VLAN lub mapowań `vn-segment`. W razie utraty łączności hostów przywróć poprzedni stan aktywny przez `no shutdown` / `state active` w sekcji `vlan <id>` lub wykonaj `rollback running-config checkpoint pre-vlan-chg`.'
        }
      ],
      cliTitles: [
        'Konfiguracja VLAN w NX-OS, mapowanie VXLAN vn-segment i weryfikacja rezerwy wewnętrznej (Simulated evidence)',
        'Weryfikacja operacyjnego stanu VLAN i alokacji wewnętrznej (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vlan brief` pokazuje VLAN `110` i `120` ze statusem `active` i przypisanymi portami; `show system internal vlan info` potwierdza brak kolizji z wewnętrznymi VLAN (`3968–4094`), a `show interface Vlan110 brief` raportuje `up/up`, gdy co najmniej jeden aktywny port przekazuje VLAN `110`.',
      comparisonTable: {
        title: 'Stany operacyjne VLAN w NX-OS i ich wpływ na ruch',
        headers: ['Stan / polecenie NX-OS', 'Status w show vlan brief', 'Mostkowanie L2', 'Stan SVI L3', 'Główne zastosowanie'],
        rows: [
          ['state active + no shutdown', 'active', 'Przekazywanie na aktywnych portach STP', 'Up (gdy istnieje aktywny port w VLAN)', 'Standardowe mostkowanie i routing produkcyjny'],
          ['state suspend', 'suspend', 'Wyłączone na całym przełączniku', 'Down', 'Tymczasowa izolacja L2 przy zachowaniu konfiguracji'],
          ['shutdown (pod vlan)', 'act/lshut', 'Wyłączone lokalnie', 'Down (Autostate)', 'Serwisowe wygaszenie lokalnego VLAN i SVI'],
          ['Brak VLAN w bazie', 'Brak na liście', 'Ramki odrzucane na wejściu', 'Admin/Line down', 'Błędnie skonfigurowany trunk lub port dostępowy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo skonfigurowana karta NIC serwera nie osiąga bramy domyślnej na Vlan110 mimo stanu portu up/up',
          causes: [
            'VLAN 110 przypisano do interfejsu przed globalnym utworzeniem `vlan 110`, lub `vlan 110` pozostał w stanie `state suspend` / `shutdown`.',
            'VXLAN `vn-segment 10110` skonfigurowano bez `feature vn-segment-vlan-based` lub mapowania NVE peer, co psuje programowanie listy flood sprzętowo.'
          ],
          resolution: [
            'Uruchom `show vlan id 110` i zweryfikuj, czy status brzmi `active` zamiast `suspend` lub `act/lshut`.',
            'Skonfiguruj `vlan 110` z `state active` oraz `no shutdown`, a następnie potwierdź przejście `show interface Vlan110` do `up/up`.'
          ]
        },
        {
          symptom: 'NX-OS odrzuca utworzenie migrowanego VLAN 3990 podczas przenoszenia sieci z kampusu na Nexus',
          causes: [
            'VLAN 3990 wpada w domyślny zarezerwowany blok wewnętrznych VLAN Nexus 9000 (`3968–4094`) używany przez interfejsy trasowane L3.',
            'Istniejące podinterfejsy trasowane lub porty zajmują już dynamiczne wewnętrzne VLAN ID w tym zakresie.'
          ],
          resolution: [
            'Sprawdź `show vlan internal usage`, aby zidentyfikować przydzielone wewnętrzne VLAN.',
            'Przenumeruj migrowany VLAN poza zakres `3968–4094` albo uruchom `system vlan <new-base> reserve` podczas zaplanowanego okna restartu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica operacyjna między `state suspend` a `shutdown` wewnątrz definicji VLAN w NX-OS?',
          a: 'B1-B2: Oba polecenia zatrzymują ruch w VLAN, lecz `state suspend` oznacza VLAN jako zawieszony w bazie L2, podczas gdy `shutdown` administracyjnie wyłącza lokalną instancję VLAN. Szczegóły Senior: W `show vlan brief` opcja `state suspend` pokazuje `suspend` i wstrzymuje przełączanie L2 na przełączniku, natomiast `shutdown` wyświetla `act/lshut` (active/local shutdown), utrzymując definicję aktywną koncepcyjnie, ale blokując lokalne przekazywanie i sprowadzając SVI do down przez Autostate.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Nexus 9000 domyślnie odrzuca utworzenie VLAN 4000 i jak rozwiązać ten problem bezpiecznie?',
          a: 'B1-B2: Nexus domyślnie rezerwuje górne 128 identyfikatorów VLAN na wewnętrzne porty trasowane. Szczegóły Senior: NX-OS wykorzystuje VLAN `3968–4094` wewnętrznie dla interfejsów L3 (`no switchport`) i podinterfejsów port-channel. Konflikt rozwiązuje się przez przenumerowanie starszego VLAN albo przesunięcie bloku poleceniem `system vlan <start> reserve`, pamiętając że zmiana rezerwy wpływa na aktywne alokacje wewnętrzne i wymaga okna serwisowego.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `vn-segment` ma się do klasycznego IEEE 802.1Q VLAN na przełączniku Nexus 9000 Leaf?',
          a: 'B1-B2: VLAN ID pozostaje lokalny dla portów szafy, podczas gdy `vn-segment` nadaje identyfikator VXLAN dla całego fabricu. Szczegóły Senior: Przy włączonym `feature vn-segment-vlan-based` 12-bitowy VLAN 802.1Q (`1–4094`) klasyfikuje lokalne ramki access/trunk na przełączniku Leaf, a `vn-segment <vni>` mapuje tę domenę mostkową na 24-bitowy VXLAN VNI (`1–16777214`) enkapsulowany w kierunku underlay Spine.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego SVI w NX-OS może pozostać w stanie `down` nawet po wykonaniu `no shutdown` na `interface Vlan110`?',
          a: 'B1-B2: Mechanizm NX-OS Autostate utrzymuje SVI w stanie down, dopóki VLAN nie istnieje i nie ma choć jednego aktywnego portu przekazującego. Szczegóły Senior: W przeciwieństwie do interfejsów loopback, SVI wymaga, aby `vlan 110` istniał, był w `state active` / `no shutdown` oraz przypisano go do przynajmniej jednego portu `up/up` (access, trunk lub vPC peer-link) w stanie STP forwarding (o ile nie ustawiono `no autostate`).',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przejścia stanów VLAN w NX-OS i audyt zakresu zarezerwowanego',
        objectives: [
          'Zweryfikować wpływ `state active`, `state suspend` i `shutdown` na mostkowanie L2 oraz stan SVI Autostate',
          'Sprawdzić składnię powiązania `vn-segment` oraz granice wewnętrznej rezerwy VLAN na Nexus 9300'
        ],
        steps: [
          'Utwórz VLAN `110` i `120` z nazwami oraz identyfikatorami `vn-segment` `10110` i `10120`, weryfikując `show vlan brief`.',
          'Przełącz `state suspend` na VLAN `120`, zanotuj zmianę statusu w `show vlan id 120` i `show interface Vlan120`, a potem przywróć `state active`.',
          'Sprawdź `show system internal vlan info` i udokumentuj dokładne polecenie wymagane w razie potrzeby użycia VLAN `4000` przy migracji zewnętrznej.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. nx5d2a-l2-access-port-design
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-access-port-design',
    {
      title: 'Проєктування портів доступу, серверних NIC та двопідключених сховищ',
      designBrief:
        'Стандартизуйте крайові інтерфейси доступу Nexus 9000 для серверів bare-metal, масивів iSCSI/NAS та контролерів керування за допомогою STP edge hardening, jumbo MTU 9216 та апаратного storm-control.',
      overview:
        'Порти доступу дата-центру, що підключають фізичні обчислювальні вузли, інтерфейси позасмугового керування BMC/iLO та двопідключені масиви зберігання NAS/iSCSI, не можуть покладатися на типові кампусні налаштування. На **Cisco Nexus 9000** залишення серверного порту в типовому режимі STP `normal` затримує пересилання на 30 секунд під час завантаження PXE чи перемикання NIC, відсутність `mtu 9216` тихо відкидає jumbo-кадри сховища, а необмежений широкомовний/груповий трафік загрожує перевантаженням буферів фабрики під час штормів драйвера NIC.',
      keyConcepts: [
        {
          term: 'Миттєвий перехід STP Edge і відновлення PXE/NIC',
          detail: 'Налаштування `spanning-tree port type edge` (аналог PortFast у NX-OS) переводить серверні та дискові лінки безпосередньо у STP forwarding без 30-секундної затримки Listening/Learning. Це запобігає таймаутам DHCP/PXE та паузам перемикання шляхів iSCSI під час перезавантаження серверів чи зміни активного драйвера NIC.'
        },
        {
          term: 'Інженерія Jumbo Frame MTU 9216',
          detail: 'Платформи Cisco Nexus 9000 Cloud Scale підтримують системний jumbo MTU (`system jumbomtu 9216` типово в NX-OS) і попортову конфігурацію `mtu 9216`. Кожен хоп у L2-шляху iSCSI, NFS або vMotion — NIC сервера, порт доступу, port-channel і vPC peer-link — повинен мати узгоджений `mtu 9216` (або >=9000 наскрізно), щоб уникнути тихих втрат jumbo-кадрів.'
        },
        {
          term: 'Апаратний Storm-Control і двопідключені сховища',
          detail: 'Апаратні `storm-control broadcast level` і `storm-control multicast level` захищають спільні буфери комутатора від несправних NIC чи петель у віртуальних комутаторах. Для двопідключених контролерів сховищ з активним/резервним MPIO через два ToR-комутатори без LACP порти доступу несуть окремі L3/iSCSI VLAN на Fabric A та Fabric B замість мостування підмереж сховища між листами.'
        }
      ],
      architectureDetails: [
        {
          title: 'Особливості швидкості, FEC та breakout в NX-OS',
          detail: 'Сучасні серверні лінки 25G SFP28 на Nexus 9300-FX3/GX2 вимагають чіткого узгодження **Forward Error Correction (FEC)** (`fec rs-fec` проти `fec cl91` чи `auto`) із серверними адаптерами ConnectX/E810 на кабелях DAC або оптиці SR. Розбіжність FEC залишає фізичний порт у стані `sfpAbsent` чи `linkFlapErrDisabled` ще до запуску Layer 2.'
        },
        {
          title: 'Виділені порти сховищ проти конвергентних портів доступу',
          detail: 'Корпоративні проєкти iSCSI/NVMe-TCP ізолюють трафік зберігання в окремі немаршрутизовані VLAN (розділені Fabric A і Fabric B) на одиночних access-портах, усуваючи залежність шляхів зберігання від збіжності STP. Конвергентні порти гіпервізорів натомість використовують транки з жорсткою фільтрацією VLAN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте підтримку `mtu 9216` на серверних NIC, vSwitch і висхідних vPC peer-link перед активацією jumbo-кадрів для сховищ та впевніться, що кінцевий пристрій не виконує бриджинг, перш ніж застосовувати `spanning-tree port type edge`. Операційний ризик: увімкнення `spanning-tree port type edge` разом із BPDU Filter на порту до прихованого комутатора чи помилкового vSwitch миттєво створює петлю L2.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Застосовуйте стандартизовані профілі інтерфейсів за ролями та створюйте `checkpoint pre-access-std` до змін. Якщо NIC сервера не піднімає лінк або втрачає пакети після зміни jumbo MTU чи storm-control, відкотіть окремий порт командою `default interface Ethernet1/12` із поверненням базового профілю або виконайте `rollback running-config checkpoint pre-access-std`.'
        }
      ],
      cliTitles: [
        'Захищений профіль порту доступу Nexus 9300 для bare-metal і сховища iSCSI (Simulated evidence)',
        'Перевірка лінка порту доступу, MTU, FEC та storm-control (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/12` підтверджує `connected`, `MTU 9216 bytes` і узгоджений `FEC`; `show spanning-tree interface Ethernet1/12 detail` показує `Port Type: Edge` і активний `Bpdu guard`; `show interface Ethernet1/12 counters storm-control` підтверджує нуль відкинутих широкомовних/групових пакетів під штатним навантаженням.',
      comparisonTable: {
        title: 'Профілі портів доступу серверів і сховищ на Nexus 9000',
        headers: ['Роль порту', 'Режим switchport', 'Тип порту STP', 'MTU', 'Storm-Control і примітки'],
        rows: [
          ['NIC Bare-Metal / iSCSI сховища', 'access (один VLAN)', 'edge + bpduguard', '9216', 'Broadcast 1%, Multicast 2%; ізольовані Fabric A/B'],
          ['OOB BMC / iDRAC / iLO', 'access (MGMT VLAN)', 'edge + bpduguard', '1500', '1G мідь/SFP; суворий ACL на management SVI'],
          ['Невідомий / тестовий порт у стійці', 'типово shutdown', 'normal', '1500', 'Без edge-оптимізації до підтвердження ролі пристрою']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ініціатор iSCSI підключається на 1G/25G і відповідає на ICMP 1472 байт, але монтування сховища зависає під I/O',
          causes: [
            'NIC сервера налаштовано під jumbo-кадри 9000 байт, тоді як порт доступу Nexus лишився на типовому `mtu 1500` (або навпаки на проміжному транку/peer-link).',
            'Асиметричний Path MTU спричиняє тихе відкидання великих L2-кадрів на вхідному буфері без генерації ICMP Fragmentation Needed.'
          ],
          resolution: [
            'Перевірте `show interface Ethernet1/12 | include MTU`, щоб на кожному L2-порту шляху зберігання було `MTU 9216 bytes`.',
            'Перевірте наскрізну передачу jumbo із сервера (`ping -M do -s 8972 10.130.0.20` у Linux) після вирівнювання `mtu 9216` на Nexus.'
          ]
        },
        {
          symptom: 'Серверний порт 25G SFP28 лишається в down/notconnect після пачування попри нормальні рівні оптичної потужності',
          causes: [
            'Невідповідність Forward Error Correction між Nexus 9300 (`rs-fec` проти `fc-fec` / `off`) та прошивкою NIC сервера.',
            'Довжина мідного DAC-кабелю або непідтримуваний сторонній трансивер відхиляються без дозволеного режиму оптики.'
          ],
          resolution: [
            'Перегляньте `show interface Ethernet1/12 transceiver details` та `show interface Ethernet1/12 capabilities`.',
            'Явно задайте `fec rs-fec` або `fec off` відповідно до специфікації серверної NIC на лінках 25G/100G.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому збій `mtu 9216` на L2-шляху iSCSI часто виглядає як випадкові зависання додатків, а не чітка помилка ICMP?',
          a: 'B1-B2: Комутатори Layer 2 тихо відкидають завеликі кадри замість того, щоб повертати серверу повідомлення ICMP "Fragmentation Needed". Деталі Senior: Дрібні контрольні пакети (ARP, TCP SYN, короткі ping) уміщуються в 1500 байт і проходять успішно, створюючи ілюзію звʼязку, тоді як запити читання/запису сховища 4–64 КБ перевищують ліміт інтерфейсу 1500 байт і губляться на вході. Завжди тестуйте L2 jumbo-шляхи пінгом із прапорцем DF (`-M do -s 8972`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому архітектори сховищ часто віддають перевагу роздільним access-фабрикам (Fabric A / Fabric B) замість транків LACP для двопідключених масивів iSCSI?',
          a: 'B1-B2: Окремі ізольовані VLAN дозволяють багатошляховості сховища (MPIO) самостійно керувати відмовостійкістю без залежності від стану STP або LACP між комутаторами. Деталі Senior: У двофабричному iSCSI NIC1 підключається до Leaf A у VLAN 130, а NIC2 — до Leaf B у VLAN 131 із незалежними підмережами. Це виключає перетин peer-link, усуває звʼязку збіжності STP/LACP і дає чітке перемикання через хостовий MPIO.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається під час завантаження bare-metal через PXE, якщо на порту доступу Nexus немає `spanning-tree port type edge`?',
          a: 'B1-B2: Порт простоює в STP Listening і Learning 30 секунд, доки клієнт DHCP/PXE сервера не завершиться з таймаутом. Деталі Senior: Коли сервер вмикається або переініціалізує драйвер NIC, фізичний лінк блимає. Без `spanning-tree port type edge` RPVST+/MST відпрацьовує подвійний Forward Delay (30 с) перед пропуском кадрів, через що обриваються запити DHCPDISCOVER і PXE TFTP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому відсоткові пороги `storm-control` на порту Nexus 25G мають відрізнятися від порту керування 1G?',
          a: 'B1-B2: Один відсоток від 25 Гбіт/с — це 250 Мбіт/с широкомовного трафіку, що непорівнянно з 10 Мбіт/с на порту 1G. Деталі Senior: Відсотковий storm-control масштабується лінійно до швидкості лінка. Ліміт `1.00%` broadcast на 100G або 25G порту досі пропускає сотні мегабіт BUM-трафіку до черг CPU/control-plane, якщо його не знизити (наприклад, `0.20%`–`0.50%`) і не поєднати з CoPP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Стандартизація захищеного порту доступу сервера та сховища',
        objectives: [
          'Налаштувати інтерфейс доступу NX-OS із `spanning-tree port type edge`, `bpduguard`, `mtu 9216` і `storm-control`',
          'Перевірити статус STP edge та узгодженість MTU вздовж L2-шляху'
        ],
        steps: [
          'Створіть VLAN `130` (`ISCSI_FABRIC_A`) і застосуйте захищений профіль доступу на `Ethernet1/12`.',
          'Виконайте `show interface Ethernet1/12` та `show spanning-tree interface Ethernet1/12 detail`, щоб підтвердити миттєвий режим edge і jumbo MTU.',
          'Проаналізуйте `show interface Ethernet1/12 counters storm-control` і задокументуйте безпечні пороги для інтерфейсів 25G проти 1G.'
        ]
      }
    },
    {
      title: 'Projektowanie portów dostępowych, kart serwerowych i macierzy dual-homed',
      designBrief:
        'Standaryzuj brzegowe interfejsy dostępowe Nexus 9000 dla serwerów bare-metal, macierzy iSCSI/NAS i modułów zarządzania poprzez utwardzanie STP edge, jumbo MTU 9216 oraz sprzętowy storm-control.',
      overview:
        'Porty dostępowe centrum danych podłączające serwery fizyczne, interfejsy OOB BMC/iLO oraz macierze pamięci masowej NAS/iSCSI nie mogą polegać na domyślnych ustawieniach kampusowych. Na **Cisco Nexus 9000** pozostawienie portu serwerowego w domyślnym trybie STP `normal` opóźnia przekazywanie o 30 sekund podczas startu PXE lub przełączenia NIC, brak `mtu 9216` po cichu odrzuca ramki jumbo storage, a brak limitów ruchu rozgłoszeniowego grozi wysyceniem buforów fabryki przy awarii sterownika NIC.',
      keyConcepts: [
        {
          term: 'Natychmiastowe przejście STP Edge i start PXE/NIC',
          detail: 'Konfiguracja `spanning-tree port type edge` (odpowiednik PortFast w NX-OS) przenosi łącza serwerowe i storage bezpośrednio do stanu STP forwarding bez 30-sekundowego opóźnienia Listening/Learning. Zapobiega to limitom czasu DHCP/PXE i przestojom ścieżek iSCSI podczas restartów serwerów lub przełączania aktywnej karty NIC.'
        },
        {
          term: 'Inżynieria ramek Jumbo MTU 9216',
          detail: 'Platformy Cisco Nexus 9000 Cloud Scale wymuszają systemowe jumbo MTU (`system jumbomtu 9216` domyślnie w NX-OS) oraz per-interfejsowe `mtu 9216`. Każdy skok na ścieżce L2 iSCSI, NFS lub vMotion — karta NIC serwera, port dostępowy, port-channel i vPC peer-link — musi posiadać spójne `mtu 9216` (lub >=9000 end-to-end), aby zapobiec cichej utracie ramek jumbo.'
        },
        {
          term: 'Sprzętowy Storm-Control i macierze dual-homed',
          detail: 'Sprzętowe `storm-control broadcast level` i `storm-control multicast level` chronią współdzielone bufory przełącznika Leaf przed uszkodzonymi kartami NIC lub pętlami w przełącznikach wirtualnych. W macierzach dual-homed wykorzystujących MPIO bez LACP przez dwa przełączniki ToR porty dostępowe przenoszą niezależne VLAN L3/iSCSI dla Fabric A i Fabric B zamiast mostkować podsieci storage między przełącznikami.'
        }
      ],
      architectureDetails: [
        {
          title: 'Prędkość, FEC i breakout w NX-OS',
          detail: 'Nowoczesne łącza serwerowe 25G SFP28 na Nexus 9300-FX3/GX2 wymagają jawnego dopasowania **Forward Error Correction (FEC)** (`fec rs-fec` vs `fec cl91` vs `auto`) do serwerowych kart ConnectX/E810 przy kablach DAC lub optyce SR. Niezgodność FEC zatrzymuje port fizyczny w stanie `sfpAbsent` lub `linkFlapErrDisabled` przed uruchomieniem warstwy 2.'
        },
        {
          title: 'Dedykowane porty storage vs konwergentne porty dostępowe',
          detail: 'Korporacyjne projekty iSCSI/NVMe-TCP izolują ruch pamięci masowej w dedykowanych, nietrasowanych VLAN (rozdzielone Fabric A i Fabric B) na pojedynczych portach access, eliminując wpływ zbieżności STP na ścieżki dyskowe. Konwergentne porty hiperwizorów stosują natomiast trunki ze ścisłym przycinaniem VLAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: upewnij się, że karty NIC, vSwitche i nadrzędne łącza vPC peer-link obsługują `mtu 9216` przed włączeniem ramek jumbo dla macierzy oraz zweryfikuj, czy urządzenie końcowe nie mostkuje ruchu przed ustawieniem `spanning-tree port type edge`. Ryzyko operacyjne: włączenie `spanning-tree port type edge` z BPDU Filter na porcie podłączonym do ukrytego przełącznika lub błędnego vSwitcha natychmiast tworzy pętlę L2.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Stosuj ustandaryzowane profile interfejsów według ról i zapisz `checkpoint pre-access-std` przed zmianami. Jeśli karta NIC serwera nie zestawi łącza lub traci pakiety po zmianie jumbo MTU lub storm-control, wycofaj pojedynczy interfejs poleceniem `default interface Ethernet1/12` i przywróć konfigurację bazową lub wykonaj `rollback running-config checkpoint pre-access-std`.'
        }
      ],
      cliTitles: [
        'Utwardzony profil portu dostępowego Nexus 9300 dla serwera bare-metal i macierzy iSCSI (Simulated evidence)',
        'Weryfikacja łącza portu dostępowego, MTU, FEC i storm-control (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/12` potwierdza `connected`, `MTU 9216 bytes` oraz zgodny `FEC`; `show spanning-tree interface Ethernet1/12 detail` pokazuje `Port Type: Edge` i aktywny `Bpdu guard`; `show interface Ethernet1/12 counters storm-control` potwierdza zero odrzuconych pakietów broadcast/multicast pod normalnym obciążeniem.',
      comparisonTable: {
        title: 'Profile portów dostępowych serwerów i storage na Nexus 9000',
        headers: ['Rola portu', 'Tryb switchport', 'Typ portu STP', 'MTU', 'Storm-Control i uwagi'],
        rows: [
          ['NIC Bare-Metal / macierz iSCSI', 'access (pojedynczy VLAN)', 'edge + bpduguard', '9216', 'Broadcast 1%, Multicast 2%; odseparowane Fabric A/B'],
          ['OOB BMC / iDRAC / iLO', 'access (MGMT VLAN)', 'edge + bpduguard', '1500', '1G miedź/SFP; ścisły ACL na SVI zarządzającym'],
          ['Nieznany / port testowy', 'domyślnie shutdown', 'normal', '1500', 'Bez optymalizacji edge przed potwierdzeniem roli']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inicjator iSCSI łączy się na 1G/25G i odpowiada na ICMP 1472 bajtów, ale montowanie wolumenu zawiesza się pod obciążeniem I/O',
          causes: [
            'Karta NIC serwera używa ramek jumbo 9000 bajtów, podczas gdy port dostępowy Nexus ma domyślne `mtu 1500` (lub odwrotnie na pośrednim trunku/peer-linku).',
            'Asymetryczne Path MTU powoduje ciche odrzucanie dużych ramek L2 w buforze wejściowym bez komunikatów ICMP Fragmentation Needed.'
          ],
          resolution: [
            'Sprawdź `show interface Ethernet1/12 | include MTU`, aby każdy port L2 na ścieżce storage miał `MTU 9216 bytes`.',
            'Przetestuj przesyłanie jumbo z serwera (`ping -M do -s 8972 10.130.0.20` w systemie Linux) po wyrównaniu `mtu 9216` na Nexusie.'
          ]
        },
        {
          symptom: 'Port serwerowy 25G SFP28 pozostaje down/notconnect po podłączeniu mimo prawidłowego poziomu mocy optycznej',
          causes: [
            'Niezgodność Forward Error Correction między Nexus 9300 (`rs-fec` vs `fc-fec` / `off`) a firmware karty NIC serwera.',
            'Długość miedzianego kabla DAC lub nieobsługiwany moduł optyczny firm trzecich odrzucony bez dopuszczonego trybu.'
          ],
          resolution: [
            'Sprawdź `show interface Ethernet1/12 transceiver details` oraz `show interface Ethernet1/12 capabilities`.',
            'Dopasuj jawnie `fec rs-fec` lub `fec off` zgodnie ze specyfikacją karty NIC serwera na łączach 25G/100G.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego błąd `mtu 9216` na ścieżce L2 iSCSI wygląda często jak losowe zawieszanie aplikacji zamiast błędu ICMP?',
          a: 'B1-B2: Przełączniki warstwy 2 po cichu odrzucają zbyt duże ramki zamiast wysyłać do serwera komunikaty ICMP „Fragmentation Needed”. Szczegóły Senior: Małe pakiety sterujące (ARP, TCP SYN, małe pingi) mieszczą się w 1500 bajtach i przechodzą poprawnie, dając złudzenie łączności, natomiast operacje odczytu/zapisu 4–64 KB przekraczają limit 1500 bajtów i znikają na wejściu. Zawsze testuj ścieżki jumbo L2 pingiem z flagą DF (`-M do -s 8972`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego architekci pamięci masowej często wybierają osobne fabryki dostępowe (Fabric A / Fabric B) zamiast trunków LACP dla macierzy iSCSI dual-homed?',
          a: 'B1-B2: Osobne odizolowane VLAN pozwalają mechanizmowi MPIO macierzy zarządzać przełączaniem ścieżek bez zależności od stanu STP czy LACP między przełącznikami. Szczegóły Senior: W projektach dwufabrycznych iSCSI NIC1 łączy się z Leaf A w VLAN 130, a NIC2 z Leaf B w VLAN 131 w niezależnych podsieciach. Eliminuje to przechodzenie przez peer-link, usuwa sprzężenie zbieżności STP/LACP i zapewnia deterministyczny failover przez MPIO hosta.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się podczas rozruchu bare-metal PXE, jeśli na porcie dostępowym Nexus brakuje `spanning-tree port type edge`?',
          a: 'B1-B2: Port czeka w stanach STP Listening i Learning przez 30 sekund, w trakcie których klient DHCP/PXE serwera przekracza limit czasu. Szczegóły Senior: Gdy serwer się uruchamia lub przeładowuje sterownik NIC, fizyczne łącze fluktuuje. Bez `spanning-tree port type edge` RPVST+/MST odlicza podwójne opóźnienie Forward Delay (30 s) przed przekazywaniem ramek, powodując błędy DHCPDISCOVER i PXE TFTP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego wartości procentowe `storm-control` na porcie Nexus 25G powinny różnić się od portu zarządzania 1G?',
          a: 'B1-B2: Jeden procent z 25 Gb/s to 250 Mb/s ruchu rozgłoszeniowego, co jest wartością ogromną wobec 10 Mb/s na porcie 1G. Szczegóły Senior: Procentowy storm-control skaluje się liniowo z przepustowością łącza. Limit `1.00%` broadcast na porcie 100G lub 25G nadal wpuszcza setki megabitów ruchu BUM w kierunku kolejek CPU/control-plane, jeśli nie zostanie obniżony (np. `0.20%`–`0.50%`) i powiązany z CoPP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Standaryzacja utwardzonego portu dostępowego serwera i macierzy',
        objectives: [
          'Skonfigurować interfejs dostępowy NX-OS z `spanning-tree port type edge`, `bpduguard`, `mtu 9216` i `storm-control`',
          'Zweryfikować status STP edge oraz spójność MTU na całej ścieżce L2'
        ],
        steps: [
          'Utwórz VLAN `130` (`ISCSI_FABRIC_A`) i zastosuj utwardzony profil dostępowy na `Ethernet1/12`.',
          'Uruchom `show interface Ethernet1/12` oraz `show spanning-tree interface Ethernet1/12 detail`, potwierdzając natychmiastowy tryb edge i jumbo MTU.',
          'Sprawdź `show interface Ethernet1/12 counters storm-control` i udokumentuj bezpieczne progi dla interfejsów 25G vs 1G.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. nx5d2a-l2-8021q-trunking
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-8021q-trunking',
    {
      title: 'Транкінг IEEE 802.1Q, фільтрація та узгодженість VLAN',
      designBrief:
        'Налаштовуйте фільтровані транки IEEE 802.1Q на комутаторах Nexus 9000 для кластерів VMware ESXi та пар HA-міжмережевих екранів, запобігаючи випадковому перезапису VLAN через суворі операції `add`/`remove`.',
      overview:
        'У дата-центрах Nexus транки **IEEE 802.1Q** переносять безліч сегментованих робочих навантажень до вузлів гіпервізорів (VMware ESXi/NSX, Linux KVM), блейд-шасі та кластерів міжмережевих екранів active/standby. На відміну від застарілих кампусних комутаторів із типовим `allowed vlan 1-4094` і VTP pruning, експлуатація Nexus 9000 вимагає явного **ручного відсікання VLAN**, окремого незайнятого native VLAN і суворого синтаксису `switchport trunk allowed vlan add/remove`, щоб не стерти робочі VLAN під час змін.',
      keyConcepts: [
        {
          term: 'Явне ручне обрізання VLAN проти `allowed vlan 1-4094`',
          detail: 'Кожен дозволений на транку VLAN створює логічний порт STP (`VLAN × port`) і отримує BUM-флудинг. Скорочення списку транка лише до потрібних кластеру ESXi чи міжмережевому екрану VLAN знижує навантаження на CPU STP, зменшує радіус BUM-шторму та втримує Nexus 9000 у межах лімітів логічних портів STP.'
        },
        {
          term: 'Безпечні інкрементні правки: `add` та `remove`',
          detail: 'Виконання `switchport trunk allowed vlan 210` без ключового слова `add` **перезаписує** увесь чинний перелік дозволених VLAN на інтерфейсі чи port-channel, спричиняючи миттєвий збій для решти VLAN на транку. Старші інженери вимагають використання `switchport trunk allowed vlan add <id>` та `remove <id>` в усіх шаблонах змін.'
        },
        {
          term: 'Профілі транків для гіпервізорів і кластерів фаєрволів',
          detail: 'Вузлам ESXi потрібен `spanning-tree port type edge trunk` (PortFast trunk), оскільки vSwitch гіпервізора не бере участі у STP, тоді як нижчестоящі L2-комутатори або прозорі міжмережеві екрани, що пропускають BPDU, мають залишатися на `port type normal` (або `network` між Nexus із Bridge Assurance).'
        }
      ],
      architectureDetails: [
        {
          title: 'Обрізання VLAN і узгодженість vPC Type-1',
          detail: 'Під час подачі транка на двопідключений вузол ESXi чи пару фаєрволів через **vPC** список `allowed vlan` є параметром узгодженості vPC: якщо Peer 1 дозволяє VLAN `210`, а Peer 2 його не містить, vPC призупиняє VLAN `210` (або сам порт-член залежно від налаштувань graceful consistency). Обидва вузли Nexus повинні мати ідентичні фільтровані списки.'
        },
        {
          title: 'Відсутність DTP і явний режим транка',
          detail: 'NX-OS **не** підтримує протокол Cisco Dynamic Trunking Protocol (DTP). Кожен транковий інтерфейс потрібно явно задавати через `switchport mode trunk`. Також в NX-OS відсутня команда `switchport trunk encapsulation dot1q`, бо Nexus 9000 підтримує виключно IEEE 802.1Q (ISL не підтримується).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте `show interface <intf> trunk` на обох вузлах vPC перед редагуванням списків транка і переконайтеся, що `vlan <id>` уже перебуває в стані `active`. Операційний ризик: пропуск `add` у `switchport trunk allowed vlan <id>` миттєво вилучає всі попередні виробничі VLAN на транку (включно з VMware vMotion, vSAN чи субiнтерфейсами фаєрвола).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть `show running-config interface <intf>` і створіть `checkpoint pre-trunk-edit` перед зміною списків дозволених VLAN. Якщо через випадковий перезапис виникне збій, негайно застосуйте збережений рядок `switchport trunk allowed vlan ...` або виконайте `rollback running-config checkpoint pre-trunk-edit`.'
        }
      ],
      cliTitles: [
        'Фільтрований транк IEEE 802.1Q для хоста VMware ESXi в NX-OS (Simulated evidence)',
        'Безпечне інкрементне додавання VLAN та перевірка стану транка (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/15 trunk` відображає `200,210,220,230` у полях `Vlans allowed on trunk` і `Vlans in spanning tree forwarding state and not pruned`, із `Native vlan 999` та без випадкового видалення наявних VLAN.',
      comparisonTable: {
        title: 'Поведінка транкінгу: Catalyst IOS-XE проти Nexus NX-OS',
        headers: ['Параметр транка', 'Catalyst 9000 (IOS-XE)', 'Nexus 9000 (NX-OS)'],
        rows: [
          ['Команда інкапсуляції', '`switchport trunk encap dot1q` (legacy) / вбудовано', 'Лише 802.1Q; команда інкапсуляції не потрібна'],
          ['Узгодження DTP', 'Підтримується (`dynamic desirable/auto`)', 'Не підтримується; потрібне явне `switchport mode trunk`'],
          ['Команда edge trunk', '`spanning-tree portfast trunk`', '`spanning-tree port type edge trunk`'],
          ['Типові дозволені VLAN', '1–4094', '1–4094 (у продакшені обрізати вручну)'],
          ['Динамічне обрізання', 'VTP Pruning (кампус)', 'Ручне обрізання + перевірки сумісності VXLAN/vPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі наявні VM на хості ESXi втрачають звʼязок одразу після додавання нового VLAN до транкового порту',
          causes: [
            'Інженер виконав `switchport trunk allowed vlan 230` замість `switchport trunk allowed vlan add 230`, затерши попередній перелік VLAN.',
            'Зміну застосовано лише на одному vPC-листі або без фіксації попереднього списку дозволених VLAN.'
          ],
          resolution: [
            'Перегляньте `show accounting log` або резервну копію до змін, щоб відновити точний перелік `allowed vlan`.',
            'Поверніть усі потрібні VLAN (`switchport trunk allowed vlan 200,210,220,230`) на обох vPC-вузлах і перевірте `show interface <intf> trunk`.'
          ]
        },
        {
          symptom: 'Новий VLAN 230 додано до `allowed vlan` на транку Ethernet1/15, але VM у portgroup 230 не передають трафік',
          causes: [
            'VLAN 230 дозволено на інтерфейсі транка, проте сам `vlan 230` не створений або перебуває у стані `suspend` у базі VLAN комутатора.',
            'Висхідний vPC peer-link або інтерфейс транка фаєрвола не отримав `add 230`.'
          ],
          resolution: [
            'Виконайте `show interface Ethernet1/15 trunk` і порівняйте `Vlans allowed` із `Vlans allowed and active in management domain` та `Vlans in spanning tree forwarding state`.',
            'Створіть `vlan 230` (`state active`) локально й додайте `230` на всі висхідні транки та vPC peer-link.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `switchport trunk allowed vlan <id>` без слова `add` є однією з найнебезпечніших помилок CLI в NX-OS?',
          a: 'B1-B2: Пропуск `add` замінює весь список дозволених VLAN на транку замість того, щоб додати один новий VLAN. Деталі Senior: На транку, який несе десятки портгруп гіпервізора чи субiнтерфейсів фаєрвола, команда `switchport trunk allowed vlan 230` миттєво видаляє всі інші VLAN із таблиць пересилання апаратури — викликаючи одночасний збій усіх підключених сервісів.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У чому різниця між трьома секціями виводу `show interface <intf> trunk` в NX-OS?',
          a: 'B1-B2: Вони розрізняють те, що налаштовано на порту, що фактично існує на комутаторі та що активно пересилає STP. Деталі Senior: Секція 1 (`Vlans allowed on trunk`) показує CLI-фільтр; секція 2 (`Vlans allowed and active`) перетинає CLI-список із наявними не-призупиненими VLAN у базі комутатора; секція 3 (`Vlans in spanning tree forwarding state and not pruned`) підтверджує активне L2-пересилання після перевірок STP і vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому NX-OS застосовує `spanning-tree port type edge trunk` для транків VMware ESXi, але НЕ для кластерів фаєрволів, які пропускають BPDU?',
          a: 'B1-B2: vSwitch в ESXi не запускають Spanning Tree, тоді як прозорі фаєрволи або комутатори можуть пересилати BPDU. Деталі Senior: Стандартні та розподілені vSwitch ESXi ніколи не генерують BPDU і покладаються на безпетльову привʼязку аплінків, тому `edge trunk` прибирає 30-секундну затримку при піднятті лінка. Якщо ж прозорий фаєрвол перешле BPDU у порт `edge trunk` із `bpduguard`, порт миттєво перейде в err-disabled.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи підтримує Nexus 9000 протокол DTP (`switchport mode dynamic desirable`) і як це впливає на зʼєднання Catalyst із Nexus?',
          a: 'B1-B2: NX-OS не підтримує DTP, тому транки треба задавати статично з обох боків. Деталі Senior: Оскільки Nexus 9000 повністю вимикає DTP, залишення підключеного порту Catalyst у режимі `dynamic auto` або `dynamic desirable` призведе до режиму access замість транка. Завжди явно прописуйте `switchport mode trunk` і `switchport nonegotiate` на стороні Catalyst.',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування фільтрованого транка 802.1Q та інкрементного розширення VLAN',
        objectives: [
          'Налаштувати фільтрований 802.1Q транк із нетиповим native VLAN `999` і `port type edge trunk`',
          'Переконатися, що `allowed vlan add` зберігає наявні активні VLAN без переривання пересилання'
        ],
        steps: [
          'Створіть VLAN `200`, `210`, `220` і `999` (`NATIVE_UNUSED`) у стані `active`.',
          'Налаштуйте `Ethernet1/15` як `switchport mode trunk` із native VLAN `999` і дозволеними VLAN `200,210,220`.',
          'Додайте VLAN `230` командою `switchport trunk allowed vlan add 230` та перевірте через `show interface Ethernet1/15 trunk`, що всі чотири VLAN відображаються та пересилаються.'
        ]
      }
    },
    {
      title: 'Trunking IEEE 802.1Q, przycinanie VLAN i spójność konfiguracji',
      designBrief:
        'Projektuj przycięte trunki IEEE 802.1Q na przełącznikach Nexus 9000 dla klastrów VMware ESXi i par firewalli HA, zapobiegając przypadkowemu nadpisaniu VLAN poprzez rygorystyczne operacje `add`/`remove`.',
      overview:
        'W centrach danych Nexus trunki **IEEE 802.1Q** przenoszą wiele odseparowanych obciążeń do hostów hiperwizorów (VMware ESXi/NSX, Linux KVM), obudów blade oraz klastrów firewalli active/standby. W przeciwieństwie do starszych przełączników kampusowych z domyślnym `allowed vlan 1-4094` i VTP pruning, operacje na Nexus 9000 wymagają jawnego **ręcznego przycinania VLAN**, higieny nieużywanego native VLAN oraz ścisłej składni `switchport trunk allowed vlan add/remove`, aby nie wykasować produkcyjnych VLAN przy zmianie.',
      keyConcepts: [
        {
          term: 'Jawne ręczne przycinanie vs `allowed vlan 1-4094`',
          detail: 'Każdy VLAN dopuszczony na trunku tworzy logiczny port STP (`VLAN × port`) i otrzymuje ruch rozgłoszeniowy BUM. Przycięcie trunków wyłącznie do VLAN potrzebnych danemu klastrowi ESXi lub firewallowi redukuje obciążenie CPU STP, zmniejsza zasięg BUM i utrzymuje Nexus 9000 w limitach skalowania logicznych portów STP.'
        },
        {
          term: 'Bezpieczne edycje przyrostowe: `add` i `remove`',
          detail: 'Wykonanie `switchport trunk allowed vlan 210` bez słowa kluczowego `add` **nadpisuje** całą dotychczasową listę dozwolonych VLAN na interfejsie lub port-channelu, powodując natychmiastową awarię wszystkich pozostałych VLAN na trunku. Starsi inżynierowie wymuszają używanie `switchport trunk allowed vlan add <id>` i `remove <id>` we wszystkich szablonach zmian.'
        },
        {
          term: 'Profile trunków hiperwizorów i klastrów firewalli',
          detail: 'Hosty ESXi wymagają `spanning-tree port type edge trunk` (PortFast trunk), ponieważ vSwitche hiperwizorów nie uczestniczą w STP, natomiast przełączniki L2 poniżej lub przezroczyste firewalle przepuszczające BPDU muszą pozostać w trybie `port type normal` (lub `network` między Nexusami z Bridge Assurance).'
        }
      ],
      architectureDetails: [
        {
          title: 'Przycinanie VLAN i spójność vPC Type-1',
          detail: 'Przy podłączaniu trunków do hosta ESXi dual-homed lub pary firewalli przez **vPC**, lista `allowed vlan` jest parametrem spójności vPC: jeśli Peer 1 dopuszcza VLAN `210`, a Peer 2 go pomija, vPC zawiesza VLAN `210` (lub cały port członkowski zależnie od ustawień graceful consistency). Oba przełączniki Nexus muszą otrzymać identyczne przycięte listy VLAN.'
        },
        {
          title: 'Brak DTP i jawny tryb trunka',
          detail: 'NX-OS **nie** obsługuje protokołu Cisco Dynamic Trunking Protocol (DTP). Każdy interfejs trunkowy musi być jawnie skonfigurowany przez `switchport mode trunk`. NX-OS pomija również polecenie `switchport trunk encapsulation dot1q`, ponieważ Nexus 9000 obsługuje wyłącznie IEEE 802.1Q (ISL nie jest wspierany).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: sprawdź `show interface <intf> trunk` na obu węzłach vPC przed edycją list VLAN na trunku i upewnij się, że `vlan <id>` istnieje już w stanie `active`. Ryzyko operacyjne: pominięcie `add` w `switchport trunk allowed vlan <id>` natychmiast usuwa wszystkie pozostałe produkcyjne VLAN na tym trunku (w tym VMware vMotion, vSAN czy podinterfejsy firewalla).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `show running-config interface <intf>` oraz utwórz `checkpoint pre-trunk-edit` przed modyfikacją list dozwolonych VLAN. Jeśli dojdzie do awarii z powodu przypadkowego nadpisania, natychmiast przywróć zapisaną linię `switchport trunk allowed vlan ...` lub wykonaj `rollback running-config checkpoint pre-trunk-edit`.'
        }
      ],
      cliTitles: [
        'Przycięty trunk IEEE 802.1Q dla hosta VMware ESXi w NX-OS (Simulated evidence)',
        'Bezpieczne przyrostowe dodanie VLAN i weryfikacja stanu trunka (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/15 trunk` wyświetla `200,210,220,230` w sekcjach `Vlans allowed on trunk` oraz `Vlans in spanning tree forwarding state and not pruned`, z `Native vlan 999` i bez przypadkowego usunięcia istniejących VLAN.',
      comparisonTable: {
        title: 'Zachowanie trunkingu: Catalyst IOS-XE vs Nexus NX-OS',
        headers: ['Atrybut trunka', 'Catalyst 9000 (IOS-XE)', 'Nexus 9000 (NX-OS)'],
        rows: [
          ['Polecenie enkapsulacji', '`switchport trunk encap dot1q` (legacy) / natywnie', 'Wyłącznie 802.1Q; polecenie enkapsulacji zbędne'],
          ['Negocjacja DTP', 'Obsługiwana (`dynamic desirable/auto`)', 'Nieobsługiwana; wymagane jawne `switchport mode trunk`'],
          ['Polecenie edge trunk', '`spanning-tree portfast trunk`', '`spanning-tree port type edge trunk`'],
          ['Domyślne dozwolone VLAN', '1–4094', '1–4094 (należy przycinać ręcznie na produkcji)'],
          ['Dynamiczne przycinanie', 'VTP Pruning (kampus)', 'Ręczne przycinanie + kontrola spójności VXLAN/vPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie maszyny VM na hoście ESXi tracą łączność natychmiast po dodaniu nowego VLAN do portu trunk',
          causes: [
            'Inżynier wykonał `switchport trunk allowed vlan 230` zamiast `switchport trunk allowed vlan add 230`, nadpisując poprzednią listę.',
            'Zmiana została wdrożona tylko na jednym przełączniku vPC lub bez zapisania wcześniejszej listy dozwolonych VLAN.'
          ],
          resolution: [
            'Sprawdź `show accounting log` lub kopię zapasową sprzed zmiany, aby odtworzyć dokładną poprzednią listę `allowed vlan`.',
            'Przywróć wszystkie wymagane VLAN (`switchport trunk allowed vlan 200,210,220,230`) na obu węzłach vPC i zweryfikuj `show interface <intf> trunk`.'
          ]
        },
        {
          symptom: 'Nowy VLAN 230 został dodany do `allowed vlan` na trunku Ethernet1/15, ale maszyny VM w portgroup 230 nie przesyłają ruchu',
          causes: [
            'VLAN 230 jest dozwolony na interfejsie trunk, ale `vlan 230` nie istnieje lub jest w stanie `suspend` w bazie VLAN przełącznika.',
            'Nadrzędny vPC peer-link lub interfejs trunkowy firewalla pominięto przy dodawaniu `add 230`.'
          ],
          resolution: [
            'Wykonaj `show interface Ethernet1/15 trunk` i porównaj `Vlans allowed` z `Vlans allowed and active in management domain` oraz `Vlans in spanning tree forwarding state`.',
            'Utwórz `vlan 230` (`state active`) lokalnie i dodaj `230` na wszystkich nadrzędnych trunkach oraz vPC peer-linkach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `switchport trunk allowed vlan <id>` bez `add` jest jedną z najgroźniejszych pomyłek CLI w operacjach NX-OS?',
          a: 'B1-B2: Pominięcie `add` zastępuje całą listę dozwolonych VLAN na trunku zamiast dopisać jeden nowy VLAN. Szczegóły Senior: Na trunku obsługującym dziesiątki grup portów hiperwizora lub podinterfejsów firewalla wydanie `switchport trunk allowed vlan 230` natychmiast usuwa wszystkie pozostałe VLAN z tablic przekazywania sprzętu, powodując natychmiastową awarię wielu VLAN jednocześnie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaka jest różnica między trzema sekcjami pokazywanymi przez `show interface <intf> trunk` w NX-OS?',
          a: 'B1-B2: Rozróżniają one to, co skonfigurowano na porcie, co faktycznie istnieje na przełączniku i co STP aktywnie przekazuje. Szczegóły Senior: Sekcja 1 (`Vlans allowed on trunk`) pokazuje filtr CLI; sekcja 2 (`Vlans allowed and active`) wyznacza część wspólną listy CLI z istniejącymi niezawieszonymi VLAN w bazie przełącznika; sekcja 3 (`Vlans in spanning tree forwarding state and not pruned`) potwierdza aktywne przekazywanie L2 po STP i vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego NX-OS stosuje `spanning-tree port type edge trunk` dla trunków VMware ESXi, ale NIE dla klastrów firewalli przepuszczających BPDU?',
          a: 'B1-B2: vSwitche ESXi nie uruchamiają Spanning Tree, natomiast przezroczyste firewalle lub przełączniki mogą przekazywać BPDU. Szczegóły Senior: Standardowe i rozproszone vSwitche ESXi nigdy nie generują BPDU i bazują na bezpętlowym przypięciu uplinków, więc `edge trunk` usuwa 30-sekundowe opóźnienie przy starcie łącza. Jeśli jednak przezroczysty firewall przekaże BPDU do portu `edge trunk` z `bpduguard`, port natychmiast przejdzie w err-disabled.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy Nexus 9000 obsługuje DTP (`switchport mode dynamic desirable`) i jak wpływa to na łącza Catalyst–Nexus?',
          a: 'B1-B2: NX-OS nie obsługuje DTP, dlatego trunki muszą być wymuszone statycznie po obu stronach. Szczegóły Senior: Ponieważ Nexus 9000 całkowicie wyłącza DTP, pozostawienie podłączonego portu Catalyst w trybie `dynamic auto` lub `dynamic desirable` skutkuje trybem access zamiast trunka. Zawsze ustawiaj jawnie `switchport mode trunk` oraz `switchport nonegotiate` po stronie Catalyst.',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja przyciętego trunka 802.1Q i przyrostowe dodawanie VLAN',
        objectives: [
          'Skonfigurować przycięty trunk 802.1Q z niestandardowym native VLAN `999` i `port type edge trunk`',
          'Zweryfikować, że `allowed vlan add` zachowuje istniejące aktywne VLAN bez przerywania przekazywania'
        ],
        steps: [
          'Utwórz VLAN `200`, `210`, `220` i `999` (`NATIVE_UNUSED`) w stanie `active`.',
          'Skonfiguruj `Ethernet1/15` jako `switchport mode trunk` z native VLAN `999` i dozwolonymi VLAN `200,210,220`.',
          'Dodaj VLAN `230` poleceniem `switchport trunk allowed vlan add 230` i potwierdź przez `show interface Ethernet1/15 trunk`, że wszystkie cztery VLAN są obecne i przekazują ruch.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. nx5d2a-l2-native-allowed-mismatch
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-native-allowed-mismatch',
    {
      title: 'Розбіжності Native VLAN і Allowed VLAN: невідповідність PVID і захист від VLAN Hopping',
      designBrief:
        'Діагностуйте й усувайте розбіжності PVID native VLAN, асиметричне блокування allowed VLAN (blackholing) та вектори атак VLAN hopping із подвійним тегуванням на транках NX-OS і зʼєднаннях vPC.',
      overview:
        'Розбіжність **native VLAN** або **асиметричний перелік allowed VLAN** на транку 802.1Q породжує підступні відмови — від блокування портів STP **PVID_Inconsistent** до тихого одностороннього blackholing та ризиків безпеки Layer 2. Хоча **CDP** попереджає про невідповідність native VLAN, якщо він увімкнений, протоколи **Rapid PVST+**, **MST** і **vPC** виконують суворі дії на площині керування, коли нетеговані BPDU або списки VLAN розходяться на лінку.',
      keyConcepts: [
        {
          term: 'Нетеговані кадри та блокування STP PVID_Inconsistent',
          detail: 'Транк 802.1Q передає кадри `native vlan` без тегу 802.1Q. Коли Switch A використовує native VLAN `1`, а Switch B — `999`, нетеговані кадри перетікають із VLAN `1` у VLAN `999`. У Rapid PVST+ по-VLAN BPDU несуть TLV ідентифікатора VLAN відправника; виявлення розбіжності переводить обидва конфліктні VLAN у стан **PVID_Inconsistent** (`BLK`).'
        },
        {
          term: 'Тихий blackholing через асиметрію Allowed VLAN',
          detail: 'Якщо Switch A дозволяє VLAN `210` на транку, а Switch B пропускає `210`, попередження CDP не зʼявляється, оскільки native VLAN збігаються. Проте кадри VLAN `210`, надіслані з Switch A, тихо відкидаються на вході Switch B — спричиняючи асиметричну маршрутизацію або односторонній blackholing ARP у домені L2.'
        },
        {
          term: 'Захист від VLAN Hopping (`dot1q tag native`)',
          detail: 'Атака VLAN hopping із подвійним тегуванням використовує транк, чий native VLAN збігається з access VLAN зловмисника, дозволяючи зняти зовнішній тег на першому транковому хопі. Захист комутаторів ЦОД виділеним порожнім native VLAN (`999`), вимкненням зайвих портів і глобальним `vlan dot1q tag native` прибирає неоднозначність нетегованих кадрів на міжкомутаторних транках.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка Rapid PVST+ проти MST при розбіжності Native VLAN',
          detail: 'У **Rapid PVST+** BPDU VLAN 1 ідуть нетегованими, а решта VLAN — тегованими; фірмовий PVID TLV Cisco виявляє розбіжність native VLAN і блокує конфліктні VLAN (`PVID_Inc`). В **MST** стандартні BPDU IEEE 802.1Q ідуть нетегованими в IST (`vlan 1`/native) без по-VLAN PVID TLV — через що MST може продовжити пересилання попри невідповідність native VLAN, створюючи небезпечне протікання трафіку.'
        },
        {
          title: 'Взаємодія з нетегованими портгрупами гіпервізора',
          detail: 'Під час підключення хостів VMware ESXi або Linux KVM, якщо гіпервізор очікує трафік керування чи PXE без тегу (VLAN 0 у vSwitch), а транк Nexus має `native vlan 999`, кадри керування потрапляють у blackhole VLAN `999`. Або явно тегуйте портгрупу VMkernel (`VLAN 10`), або тимчасово узгоджуйте `native vlan` транка з VLAN розгортання PXE лише на час інсталяції.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте native VLAN, підтримку `vlan dot1q tag native` на суміжних комутаторах/фаєрволах і тегування VMkernel гіпервізорів перед глобальним увімкненням тегування native VLAN. Операційний ризик: глобальна активація `vlan dot1q tag native` на Nexus 9000 змінює **всі** 802.1Q транки пристрою одночасно і миттєво ламає нетеговані процеси керування або PXE/LLDP, що залежать від нетегованих native-кадрів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевіряйте вирівнювання native VLAN спершу на одному некритичному транку і створіть `checkpoint pre-native-align`. Якщо після зміни `switchport trunk native vlan` або `vlan dot1q tag native` виникне втрата CDP/STP чи доступу керування хоста, поверніть попередній параметр (`no vlan dot1q tag native` або колишній `native vlan <id>`) чи виконайте `rollback running-config checkpoint pre-native-align`.'
        }
      ],
      cliTitles: [
        'Посилення Native VLAN і глобальне Dot1q-тегування на Nexus 9300 (Simulated evidence)',
        'Виявлення блокувань STP PVID_Inconsistent і невідповідностей CDP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree inconsistentports` повертає порожній вивід (нуль блокувань `PVID_Inc`), `show logging logfile` не містить попереджень `CDP-4-NATIVE_VLAN_MISMATCH`, а `show interface Ethernet1/48 trunk` підтверджує ідентичні набори native та allowed VLAN на обох кінцях.',
      troubleshooting: [
        {
          symptom: 'Порт Ethernet1/48 показує блокування VLAN 1 та VLAN 999 зі статусом `*PVID_Inc` у `show spanning-tree`',
          causes: [
            'Один бік транка використовує типовий `native vlan 1`, тоді як вузол Nexus налаштовано на `switchport trunk native vlan 999`.',
            'Один бік увімкнув `vlan dot1q tag native`, а сусід досі надсилає нетеговані native-кадри.'
          ],
          resolution: [
            'Виконайте `show spanning-tree inconsistentports` та `show cdp neighbors Ethernet1/48 detail`, щоб побачити анонсований сусідом native VLAN.',
            'Симетрично вирівняйте `switchport trunk native vlan 999` і стан `vlan dot1q tag native` з обох боків; STP автоматично зніме `PVID_Inc` після отримання узгоджених BPDU.'
          ]
        },
        {
          symptom: 'VM у VLAN 210 на Leaf-A не можуть отримати ARP для шлюзу на Leaf-B попри статус транка up/up без блокувань STP',
          causes: [
            'VLAN 210 дозволено на транку/аплінку Leaf-A, але пропущено у списку `allowed vlan` на інтерфейсі віддаленого комутатора.',
            'Оскільки native VLAN збігаються, CDP мовчить, тоді як теговані кадри VLAN 210 відкидаються на вході Leaf-B.'
          ],
          resolution: [
            'Порівняйте вивід `show interface <trunk> trunk` на обох кінцях кожного міжкомутаторного лінка.',
            'Виконайте `switchport trunk allowed vlan add 210` на відсутньому боці та перевірте двостороннє вивчення MAC через `show mac address-table vlan 210`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому невідповідність allowed VLAN зазвичай важче помітити, ніж розбіжність native VLAN?',
          a: 'B1-B2: Розбіжність native VLAN викликає гучні попередження CDP і блокування STP PVID, тоді як невідповідність allowed VLAN відмовляє тихо. Деталі Senior: Коли Switch A дозволяє VLAN 210, а Switch B його не має, перевірки CDP і native VLAN проходять без помилок. Switch A передає теговані кадри VLAN 210 у дріт, а Switch B мовчки відкидає їх в апаратному фільтрі вхідного порту — створюючи односторонній ARP чи blackholing без жодних syslog-тривог.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `spanning-tree` по-різному реагує на невідповідність native VLAN у Rapid PVST+ проти MST?',
          a: 'B1-B2: Rapid PVST+ виявляє розбіжність і блокує відповідні VLAN, тоді як MST може продовжити пересилання і перемішати трафік між VLAN. Деталі Senior: Cisco Rapid PVST+ вкладає ідентифікатор вихідного VLAN у теговані BPDU, даючи змогу приймачу виявити конфлікт і перевести обидва native VLAN у стан блокування `*PVID_Inc`. Стандартний IEEE 802.1s MST надсилає нетеговані IST BPDU без по-VLAN PVID-тегів, тому часто не блокує таку помилку.',
          difficulty: 'Principal'
        },
        {
          q: 'Як виділений порожній native VLAN (`999`) або `vlan dot1q tag native` зупиняють VLAN hopping із подвійним тегуванням?',
          a: 'B1-B2: Вони не дають зловмиснику на порту доступу збігтися з нетегованим native VLAN транка. Деталі Senior: Подвійне тегування спрацьовує лише тоді, коли перший транк знімає зовнішній тег, що збігається з його native VLAN. Призначення ізольованого native VLAN (`999`) без access-портів — або примусове тегування навіть native-кадрів через `vlan dot1q tag native` — унеможливлює зняття зовнішнього тегу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому перед увімкненням `vlan dot1q tag native` на Nexus 9000 із підключеними серверами ESXi потрібна ретельна перевірка?',
          a: 'B1-B2: Ця команда змінює поведінку глобально для всіх транків комутатора й може зламати хости, які очікують нетегованих пакетів. Деталі Senior: Оскільки `vlan dot1q tag native` є глобальною командою NX-OS, будь-який сервер ESXi, блейд-шасі чи точка доступу, що покладаються на нетеговані PXE/керуючі кадри у native VLAN транка, втратять звʼязок, якщо їхню портгрупу не перевести на явне тегування або access-порт.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявлення розбіжності Native VLAN та аудит Dot1q Native Tagging',
        objectives: [
          'Простежити поведінку блокування Rapid PVST+ `PVID_Inc` у разі розбіжності native VLAN',
          'Перевірити усунення протікання нетегованих кадрів через виділений native VLAN `999` і `vlan dot1q tag native`'
        ],
        steps: [
          'Налаштуйте `vlan 999` (`NATIVE_BLACKHOLE`) і встановіть `switchport trunk native vlan 999` на міжкомутаторному транку.',
          'Перевірте `show spanning-tree inconsistentports` і `show logging logfile` під час тестового моделювання розбіжності native VLAN у лабораторії.',
          'Симетрично увімкніть `vlan dot1q tag native` на обох лабораторних комутаторах і підтвердьте усунення ризику нетегованого VLAN hopping.'
        ]
      }
    },
    {
      title: 'Niezgodności Native VLAN i Allowed VLAN: błędy PVID i ochrona przed VLAN Hopping',
      designBrief:
        'Diagnozuj i eliminuj niezgodności PVID native VLAN, asymetryczny blackholing listy allowed-VLAN oraz wektory VLAN hopping typu double-tagging na trunkach NX-OS i połączeniach vPC.',
      overview:
        'Niezgodność **native VLAN** lub **asymetryczna lista allowed VLAN** na trunku 802.1Q wywołuje podstępne awarie — od blokad portów STP **PVID_Inconsistent** po cichy jednokierunkowy blackholing i zagrożenia bezpieczeństwa warstwy 2. Choć **CDP** ostrzega o niezgodności native VLAN, gdy jest włączony, protokoły **Rapid PVST+**, **MST** i **vPC** podejmują surowe akcje na płaszczyźnie sterowania przy rozbieżnościach nietagowanych BPDU lub list VLAN.',
      keyConcepts: [
        {
          term: 'Ramki nietagowane i blokowanie STP PVID_Inconsistent',
          detail: 'Trunk 802.1Q przesyła ramki należące do `native vlan` bez znacznika 802.1Q. Gdy Switch A używa native VLAN `1`, a Switch B `999`, nietagowane ramki wyciekają z VLAN `1` do VLAN `999`. W Rapid PVST+ per-VLAN BPDU niosą pole TLV z numerem VLAN nadawcy; wykrycie rozbieżności umieszcza oba konfliktowe VLAN w stanie **PVID_Inconsistent** (`BLK`).'
        },
        {
          term: 'Cichy blackholing z powodu asymetrii Allowed VLAN',
          detail: 'Jeśli Switch A dopuszcza VLAN `210` na trunku, a Switch B pomija `210`, alarm CDP nie pojawia się, ponieważ native VLAN są zgodne. Ramki VLAN `210` wysłane przez Switch A są jednak po cichu odrzucane na wejściu Switch B — powodując asymetryczny routing lub jednostronny blackholing ARP w domenie L2.'
        },
        {
          term: 'Mitygacja VLAN Hopping (`dot1q tag native`)',
          detail: 'Atak VLAN hopping przez podwójne tagowanie wykorzystuje trunk, którego native VLAN pokrywa się z access VLAN atakującego, umożliwiając zdjęcie zewnętrznego tagu na pierwszym przeskoku trunkowym. Zabezpieczenie przełączników DC przez wydzielony nieużywany native VLAN (`999`), wyłączenie zbędnych portów oraz globalne `vlan dot1q tag native` eliminuje niejednoznaczność ramek nietagowanych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie Rapid PVST+ vs MST przy niezgodności Native VLAN',
          detail: 'W **Rapid PVST+** pakiety BPDU dla VLAN 1 są nietagowane, a dla innych VLAN tagowane; autorski PVID TLV firmy Cisco wykrywa niezgodność i blokuje konfliktowe VLAN (`PVID_Inc`). W **MST** standardowe BPDU IEEE 802.1Q są wysyłane bez tagu na IST (`vlan 1`/native) bez per-VLAN PVID TLV — dlatego MST może nadal przekazywać ruch mimo rozbieżności native VLAN, powodując groźny wyciek ruchu.'
        },
        {
          title: 'Interakcja z nietagowanymi grupami portów hiperwizora',
          detail: 'Podczas podłączania hostów VMware ESXi lub Linux KVM, jeśli hiperwizor oczekuje ruchu zarządzania lub PXE bez tagu (VLAN 0 w vSwitch), a trunk Nexus używa `native vlan 999`, ramki zarządzające trafią do czarnej dziury VLAN `999`. Należy albo otagować grupę portów VMkernel (`VLAN 10`), albo celowo dopasować `native vlan` trunka wyłącznie na czas rozruchu PXE.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: zweryfikuj native VLAN, obsługę `vlan dot1q tag native` na sąsiednich przełącznikach/firewallach oraz tagowanie VMkernel hiperwizorów przed globalnym wymuszeniem tagowania native VLAN. Ryzyko operacyjne: włączenie `vlan dot1q tag native` globalnie na Nexus 9000 zmienia **wszystkie** trunki 802.1Q jednocześnie i natychmiast zrywa nietagowane zarządzanie lub procesy PXE/LLDP zależne od nietagowanych ramek native.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przetestuj wyrównanie native VLAN najpierw na jednym niekrytycznym trunku i wykonaj `checkpoint pre-native-align`. Jeśli po zmianie `switchport trunk native vlan` lub `vlan dot1q tag native` zniknie CDP/STP lub łączność zarządzająca hosta, przywróć poprzednie ustawienie (`no vlan dot1q tag native` lub wcześniejszy `native vlan <id>`) albo uruchom `rollback running-config checkpoint pre-native-align`.'
        }
      ],
      cliTitles: [
        'Utwardzanie Native VLAN i globalne tagowanie Dot1q na Nexus 9300 (Simulated evidence)',
        'Wykrywanie blokad STP PVID_Inconsistent i niezgodności CDP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree inconsistentports` zwraca pusty wynik (zero blokad `PVID_Inc`), `show logging logfile` nie zawiera alertów `CDP-4-NATIVE_VLAN_MISMATCH`, a `show interface Ethernet1/48 trunk` potwierdza identyczne zbiory native oraz allowed VLAN po obu stronach.',
      troubleshooting: [
        {
          symptom: 'Port Ethernet1/48 pokazuje VLAN 1 i VLAN 999 zablokowane jako `*PVID_Inc` w `show spanning-tree`',
          causes: [
            'Jedna strona trunka używa domyślnego `native vlan 1`, podczas gdy sąsiedni Nexus ma skonfigurowany `switchport trunk native vlan 999`.',
            'Jedna strona włączyła `vlan dot1q tag native`, a sąsiad nadal wysyła nietagowane ramki native.'
          ],
          resolution: [
            'Uruchom `show spanning-tree inconsistentports` oraz `show cdp neighbors Ethernet1/48 detail`, aby odczytać rozgłaszany przez sąsiada native VLAN.',
            'Wyrównaj symetrycznie `switchport trunk native vlan 999` i stan `vlan dot1q tag native` po obu stronach; STP automatycznie usunie `PVID_Inc` po nadejściu spójnych BPDU.'
          ]
        },
        {
          symptom: 'Maszyny VM w VLAN 210 na Leaf-A nie otrzymują ARP dla bramy na Leaf-B mimo stanu trunka up/up i braku blokad STP',
          causes: [
            'VLAN 210 widnieje na liście `allowed vlan` na trunku/uplinku Leaf-A, ale pominięto go w `allowed vlan` na interfejsie zdalnego przełącznika.',
            'Ponieważ native VLAN jest zgodny, CDP milczy, a tagowane ramki VLAN 210 są odrzucane na wejściu Leaf-B.'
          ],
          resolution: [
            'Porównaj wynik `show interface <trunk> trunk` po obu stronach każdego łącza międzyprzełącznikowego.',
            'Wykonaj `switchport trunk allowed vlan add 210` po brakującej stronie i zweryfikuj dwukierunkowe uczenie MAC przez `show mac address-table vlan 210`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego niezgodność allowed VLAN jest często trudniejsza do zauważenia niż niezgodność native VLAN?',
          a: 'B1-B2: Niezgodność native VLAN wywołuje głośne ostrzeżenia CDP i blokadę STP PVID, podczas gdy niezgodność allowed VLAN zawodzi po cichu. Szczegóły Senior: Gdy Switch A dopuszcza VLAN 210, a Switch B go pomija, testy CDP i native VLAN przechodzą bez błędu. Switch A wysyła tagowane ramki VLAN 210, a Switch B po cichu je odrzuca w sprzętowym filtrze wejściowym — skutkując jednostronnym ARP lub blackholingiem bez alarmów syslog.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `spanning-tree` reaguje inaczej na niezgodność native VLAN w Rapid PVST+ w porównaniu z MST?',
          a: 'B1-B2: Rapid PVST+ wykrywa niezgodność i blokuje dotknięte VLAN, natomiast MST może nadal przekazywać ruch i mieszać pakiety między VLAN. Szczegóły Senior: Cisco Rapid PVST+ osadza źródłowy VLAN ID w tagowanych BPDU, pozwalając odbiorcy wykryć konflikt i przełączyć oba native VLAN w stan blokady `*PVID_Inc`. Standardowy IEEE 802.1s MST wysyła nietagowane IST BPDU bez per-VLAN tagów PVID, więc często nie blokuje takiej rozbieżności.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób nieużywany native VLAN `999` lub `vlan dot1q tag native` blokuje atak VLAN hopping z podwójnym tagowaniem?',
          a: 'B1-B2: Uniemożliwia atakującemu na porcie dostępowym dopasowanie się do nietagowanego native VLAN trunka. Szczegóły Senior: Podwójne tagowanie działa wyłącznie wtedy, gdy pierwszy przeskok trunkowy zdejmuje zewnętrzny tag pasujący do jego native VLAN. Użycie odizolowanego native VLAN (`999`) bez portów access — lub wymuszenie tagowania wszystkich ramek przez `vlan dot1q tag native` — przerywa etap zdjęcia tagu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego włączenie `vlan dot1q tag native` na Nexus 9000 wymaga dokładnej kontroli przy podłączonych serwerach ESXi?',
          a: 'B1-B2: Zmienia zachowanie globalnie dla wszystkich trunków na przełączniku, co może zerwać łączność hostów oczekujących pakietów bez tagu. Szczegóły Senior: Ponieważ `vlan dot1q tag native` działa globalnie w NX-OS, każdy serwer ESXi, obudowa blade czy starsze urządzenie korzystające z nietagowanego PXE lub ruchu zarządzającego na native VLAN straci łączność, dopóki jego grupa portów nie otrzyma jawnego tagowania lub portu access.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykrywanie niezgodności Native VLAN i audyt Dot1q Native Tagging',
        objectives: [
          'Zaobserwować zachowanie blokady Rapid PVST+ `PVID_Inc` przy rozbieżności native VLAN',
          'Zweryfikować eliminację wycieku ramek nietagowanych przez dedykowany native VLAN `999` oraz `vlan dot1q tag native`'
        ],
        steps: [
          'Skonfiguruj `vlan 999` (`NATIVE_BLACKHOLE`) i ustaw `switchport trunk native vlan 999` na trunku międzyprzełącznikowym.',
          'Sprawdź `show spanning-tree inconsistentports` i `show logging logfile` podczas testowego zasymulowania niezgodności native VLAN w laboratorium.',
          'Włącz symetrycznie `vlan dot1q tag native` na obu przełącznikach laboratoryjnych i potwierdź wyeliminowanie ryzyka nietagowanego VLAN hopping.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. nx5d2a-l2-stp-dc-environments
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-stp-dc-environments',
    {
      title: 'Spanning Tree у дата-центрах: Edge, Network і Bridge Assurance',
      designBrief:
        'Усвідомлено застосовуйте типи портів Spanning Tree в NX-OS (`edge`, `network`, `normal`) у топологіях Nexus 9000, уникаючи небажаного блокування Bridge Assurance на суміжному обладнанні не-Nexus.',
      overview:
        'Навіть у сучасних фабриках Spine-Leaf на базі Layer 3 VXLAN EVPN чи пар vPC протокол **Spanning Tree (STP)** лишається активним усередині локальних L2-доменів стійки як останній запобіжник від помилкової комутації кабелів або хибних мостів гіпервізорів. На відміну від IOS-XE, **Cisco NX-OS** вводить три явні класифікації портів STP — `edge`, `network` і `normal`, де функція **Bridge Assurance** безпосередньо привʼязана до `port type network` для виявлення односторонніх збоїв лінка.',
      keyConcepts: [
        {
          term: 'Три типи портів STP в NX-OS (`edge`, `network`, `normal`)',
          detail: '`edge` (`edge trunk` для транків) пропускає фази Listening/Learning на портах до хостів; `network` вмикає **Bridge Assurance** суто на міжкомутаторних лінках, де обидва боки передають BPDU щоінтервально; `normal` працює за стандартною машиною станів RPVST+/MST без Bridge Assurance.'
        },
        {
          term: 'Механіка Bridge Assurance і захист від односторонніх збоїв',
          detail: 'Коли активний `spanning-tree port type network` (глобально через `spanning-tree port type network default` або на інтерфейсі), обидва боки **зобовʼязані** безперервно надсилати й приймати BPDU — навіть на портах Blocking/Alternate. Якщо лінк перестає отримувати BPDU через обрив RX-волокна або зависання ПЗ, Bridge Assurance переводить порт у `BA_Inc` (`BLK`), не допускаючи утворення петлі.'
        },
        {
          term: 'Застереження щодо сумісності Bridge Assurance',
          detail: 'Bridge Assurance — це міжкомутаторна функція Cisco Nexus/IOS-XE, яка потребує **симетричної конфігурації** на обох кінцях. Якщо увімкнути `port type network` на порту Nexus до стороннього комутатора, фаєрвола чи не-BA сусіда, який припиняє слати BPDU на не-designated портах, порт Nexus заблокує трафік у стані `BA_Inc`.'
        }
      ],
      architectureDetails: [
        {
          title: 'vPC Peer-Link і типова активація Bridge Assurance',
          detail: 'На Nexus 9000 інтерфейс **vPC peer-link** автоматично працює з `spanning-tree port type network` (Bridge Assurance увімкнений), і його не варто вимикати, якщо це прямо не вимагається інструкцією Cisco TAC для специфічних міграцій. Натомість порти vPC до серверів чи нижчестоящих комутаторів використовують `edge` або `normal`, але не `network` без підтримки Bridge Assurance знизу.'
        },
        {
          title: 'Глобальний дефолт проти явного попортового задання типу',
          detail: 'Глобальне ввімкнення `spanning-tree port type network default` автоматично захищає міжкомутаторні зʼєднання, але перетворює кожен неналаштований порт на пастку Bridge Assurance, щойно інженер підключить сервер чи сторонній пристрій без `spanning-tree port type edge`. Більшість виробничих мереж Nexus тримають `normal` глобально й задають `port type network` явно на vPC peer-link і транках Nexus-to-Nexus.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: переконайтеся, що віддалений комутатор підтримує і вмикає Cisco Bridge Assurance (`spanning-tree port type network`), перш ніж задавати `port type network` на міжкомутаторному транку. Операційний ризик: глобальний `spanning-tree port type network default` або `port type network` на порту до Catalyst зі звичайним RPVST+ чи до ESXi миттєво спричиняє блокування `BA_Inc` і відключає сервіси.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть знімок `checkpoint pre-stp-porttype` і перевірте `show spanning-tree inconsistentports` перед зміною глобальних чи попортових типів STP. Якщо `BA_Inc` несподівано заблокує аплінк, негайно виконайте `spanning-tree port type normal` на інтерфейсі (або `no spanning-tree port type network default` глобально) чи запустіть `rollback running-config checkpoint pre-stp-porttype`.'
        }
      ],
      cliTitles: [
        'Явне налаштування типів портів STP в NX-OS (vPC Peer-Link проти Downlink) (Simulated evidence)',
        'Аудит стану Bridge Assurance і невідповідностей портів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree interface port-channel10 detail` підтверджує `Port Type: Network` і активний `Bridge Assurance` у стані `FWD`, `Ethernet1/20` звітує `Port Type: Normal`, а `show spanning-tree inconsistentports` не містить жодного запису `BA_Inc`.',
      comparisonTable: {
        title: 'Матриця типів портів Spanning Tree і Bridge Assurance в NX-OS',
        headers: ['Тип порту STP', 'Bridge Assurance', 'Миттєве пересилання', 'Цільове підключення', 'Наслідок хибного застосування'],
        rows: [
          ['`edge` / `edge trunk`', 'Вимкнено', 'Так (пропускає Listening/Learning)', 'Сервери, ESXi, NIC сховищ', 'Петля при підключенні L2-моста без BPDU Guard'],
          ['`network`', 'Увімкнено (обидва боки шлють BPDU)', 'Ні (стандартне RSTP/MST)', 'vPC peer-link, транки Nexus-to-Nexus', 'Блокується в `BA_Inc`, якщо сусід не шле BPDU'],
          ['`normal`', 'Вимкнено', 'Ні (стандартне RSTP/MST)', 'Catalyst, сторонні комутатори, L2-фаєрволи', 'Повільніше підняття лінка на портах bare-metal']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Транк до стороннього комутатора доступу чи фаєрвола переходить у блокування `*BA_Inc` одразу після перемикання',
          causes: [
            'Увімкнено глобальний `spanning-tree port type network default`, або `spanning-tree port type network` скопіювали на порт до не-Nexus пристрою.',
            'Віддалений вузол не підтримує Bridge Assurance і припиняє надсилати BPDU в режимі Alternate/Blocking або прозорого моста.'
          ],
          resolution: [
            'Підтвердьте `*BA_Inc` через `show spanning-tree inconsistentports` та `show spanning-tree interface <intf> detail`.',
            'Перемкніть інтерфейс на `spanning-tree port type normal` (або `edge trunk` для кінцевих хостів без STP) і перевірте миттєвий вихід із `BA_Inc`.'
          ]
        },
        {
          symptom: 'Bridge Assurance спричиняє періодичні коливання `BA_Inc` на оптичному транку Nexus-to-Nexus під час піків трафіку',
          causes: [
            'Агресивний CoPP або деградація RX-оптики втрачає вхідні STP Hello BPDU протягом 3× Hello інтервалів (6 секунд).',
            'Низький рівень RX на одній оптичній жилі SFP викликає односторонню втрату BPDU.'
          ],
          resolution: [
            'Перевірте `show interface <intf> transceiver details` на оптичну потужність RX та `show policy-map interface control-plane` на дропи класу STP.',
            'Замініть пошкоджений оптичний патч/трансивер; Bridge Assurance навмисно заблокував порт, щоб запобігти односторонній петлі STP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим Bridge Assurance (`spanning-tree port type network`) відрізняється від звичайної поведінки BPDU у RSTP/Rapid PVST+?',
          a: 'B1-B2: У стандартному RSTP BPDU надсилають лише designated-порти, тоді як при Bridge Assurance BPDU постійно передаються з обох кінців лінка. Деталі Senior: На звичайному RSTP-лінку порт у Blocking/Alternate лише слухає BPDU; у разі односторонньої відмови чи зависання сусіда Loop Guard захищає сторону приймача, але Bridge Assurance робить кожен `network`-порт — включно з Root і Alternate — активним відправником BPDU. Втрата BPDU в будь-якому напрямку переводить порт у `BA_Inc`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому багато старших інженерів Nexus уникають глобальної команди `spanning-tree port type network default` на листах ToR?',
          a: 'B1-B2: Глобальний режим `network` змушує кожен новий порт до фаєрвола, сховища чи стороннього комутатора блокуватися, доки хтось його явно не перевизначить. Деталі Senior: Із глобальним `port type network default` усі порти вимагають двостороннього обміну Bridge Assurance BPDU. Забутий порт до Linux-моста чи стороннього ToR мовчки падає в `BA_Inc`. Тримання `normal` глобально з ручним призначенням `network` для vPC peer-link і Nexus-транків усуває непередбачувані простої.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо підключити хост ESXi до порту Nexus із параметром `spanning-tree port type network`?',
          a: 'B1-B2: Порт заблокує трафік у стані `BA_Inc`, оскільки vSwitch ESXi ніколи не надсилає STP BPDU. Деталі Senior: vSwitch у ESXi не запускає STP і генерує нуль BPDU. Порт Nexus не дочекається BPDU від Bridge Assurance, перейде в `BA_Inc` (`BLK`) і повністю ізолює аплінк гіпервізора, доки режим не змінять на `spanning-tree port type edge trunk`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чи варто вимикати Bridge Assurance на vPC peer-link, щоб уникнути хибних спрацювань?',
          a: 'B1-B2: Ні — Cisco вимагає Bridge Assurance на vPC peer-link як ключовий захист від односторонніх збоїв між двома вузлами пари. Деталі Senior: Оскільки vPC peer-link передає синхронізацію і трафік orphan-портів між двома шасі Nexus, одностороння відмова лінка може розщепити пересилання STP. NX-OS автоматично вмикає `port type network` на peer-link і вимагає його збереження.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розмежування типів портів STP і перевірка Bridge Assurance',
        objectives: [
          'Перевірити роботу Bridge Assurance на `port type network` між Nexus проти `port type normal` на гетерогенному лінку',
          'Відпрацювати діагностику та чисте зняття невідповідності `BA_Inc`'
        ],
        steps: [
          'Перегляньте `show spanning-tree summary` та підтвердьте глобальний типовий тип порту STP.',
          'Налаштуйте `port-channel10` з `spanning-tree port type network` і `Ethernet1/20` з `spanning-tree port type normal`.',
          'Перевірте `show spanning-tree interface <intf> detail` та `show spanning-tree inconsistentports`, щоб переконатися у відсутності збоїв `BA_Inc`.'
        ]
      }
    },
    {
      title: 'Spanning Tree w Data Center: tryby Edge, Network i Bridge Assurance',
      designBrief:
        'Świadomie stosuj typy portów Spanning Tree w NX-OS (`edge`, `network`, `normal`) w topologiach Nexus 9000, unikając niezamierzonych blokad Bridge Assurance wobec urządzeń innych producentów.',
      overview:
        'Nawet w nowoczesnych fabrikach Spine-Leaf opartych na Layer 3 VXLAN EVPN lub parach vPC protokół **Spanning Tree (STP)** pozostaje aktywny wewnątrz lokalnych domen L2 szafy jako ostatnia linia obrony przed błędami okablowania i mostkami wirtualnymi. W przeciwieństwie do IOS-XE, **Cisco NX-OS** wprowadza trzy jawne klasyfikacje portów STP — `edge`, `network` i `normal`, gdzie funkcja **Bridge Assurance** jest bezpośrednio powiązana z `port type network` w celu wykrywania jednokierunkowych awarii łączy.',
      keyConcepts: [
        {
          term: 'Trzy typy portów STP w NX-OS (`edge`, `network`, `normal`)',
          detail: '`edge` (`edge trunk` dla trunków) omija fazy Listening/Learning na portach hostowych; `network` włącza **Bridge Assurance** wyłącznie na łączach między przełącznikami, gdzie obie strony wysyłają BPDU co interwał Hello; `normal` działa według standardowego automatu RPVST+/MST bez Bridge Assurance.'
        },
        {
          term: 'Mechanika Bridge Assurance i ochrona przed awarią jednokierunkową',
          detail: 'Gdy aktywny jest `spanning-tree port type network` (globalnie przez `spanning-tree port type network default` lub per interfejs), obie strony **muszą** stale wysyłać i odbierać BPDU — nawet na portach Blocking/Alternate. Jeśli łącze przestanie odbierać BPDU z powodu awarii włókna RX lub zawieszenia oprogramowania, Bridge Assurance przenosi port do `BA_Inc` (`BLK`), zapobiegając pętli.'
        },
        {
          term: 'Ograniczenie interoperacyjności Bridge Assurance',
          detail: 'Bridge Assurance to mechanizm międzyprzełącznikowy Cisco Nexus/IOS-XE wymagający **symetrycznej konfiguracji** po obu stronach. Włączenie `port type network` na porcie Nexus skierowanym do przełącznika innego producenta, firewalla lub sąsiada bez BA, który przestaje wysyłać BPDU na portach nie-desygnowanych, powoduje zablokowanie ruchu w stanie `BA_Inc`.'
        }
      ],
      architectureDetails: [
        {
          title: 'vPC Peer-Link i domyślne działanie Bridge Assurance',
          detail: 'Na Nexus 9000 łącze **vPC peer-link** automatycznie działa w trybie `spanning-tree port type network` (z włączonym Bridge Assurance) i nie powinno być z niego zwalniane, chyba że zaleci to Cisco TAC przy specyficznych migracjach. Porty członkowskie vPC do serwerów lub przełączników podrzędnych używają `edge` albo `normal`, nigdy `network` bez wyraźnej obsługi Bridge Assurance po drugiej stronie.'
        },
        {
          title: 'Ustawienie globalne vs jawne przypisanie per port',
          detail: 'Włączenie `spanning-tree port type network default` globalnie chroni łącza między przełącznikami automatycznie, lecz zmienia każdy nieskonfigurowany port w pułapkę Bridge Assurance przy podłączeniu serwera lub urządzenia obcego bez `spanning-tree port type edge`. Większość produkcyjnych wdrożeń Nexus utrzymuje `normal` jako domyślny globalny tryb i stosuje `port type network` jawnie na vPC peer-link oraz trunkach Nexus–Nexus.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: upewnij się, że zdalny przełącznik obsługuje i włącza Cisco Bridge Assurance (`spanning-tree port type network`) przed ustawieniem `port type network` na dowolnym trunku. Ryzyko operacyjne: globalny `spanning-tree port type network default` lub `port type network` na porcie do Catalysta ze standardowym RPVST+ bądź do hosta ESXi natychmiast wywołuje blokadę `BA_Inc` i odcina obciążenia.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-stp-porttype` i zweryfikuj `show spanning-tree inconsistentports` przed zmianą globalnych lub portowych typów STP. Jeśli `BA_Inc` niespodziewanie zablokuje uplink, natychmiast ustaw `spanning-tree port type normal` na tym interfejsie (lub `no spanning-tree port type network default` globalnie) albo uruchom `rollback running-config checkpoint pre-stp-porttype`.'
        }
      ],
      cliTitles: [
        'Jawna konfiguracja typów portów STP w NX-OS (vPC Peer-Link vs Downlink) (Simulated evidence)',
        'Audyt stanu Bridge Assurance i niespójności portów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree interface port-channel10 detail` potwierdza `Port Type: Network` oraz aktywne `Bridge Assurance` w stanie `FWD`, `Ethernet1/20` raportuje `Port Type: Normal`, a `show spanning-tree inconsistentports` wykazuje zero wpisów `BA_Inc`.',
      comparisonTable: {
        title: 'Macierz typów portów Spanning Tree i Bridge Assurance w NX-OS',
        headers: ['Typ portu STP', 'Bridge Assurance', 'Natychmiastowe przekazywanie', 'Docelowe połączenie', 'Skutek błędnego użycia'],
        rows: [
          ['`edge` / `edge trunk`', 'Wyłączone', 'Tak (omija Listening/Learning)', 'Serwery, hosty ESXi, NIC storage', 'Pętla przy podłączeniu mostu L2 bez BPDU Guard'],
          ['`network`', 'Włączone (obie strony ślą BPDU)', 'Nie (standardowe RSTP/MST)', 'vPC peer-link, trunki Nexus–Nexus', 'Blokada w `BA_Inc`, jeśli sąsiad nie wysyła BPDU'],
          ['`normal`', 'Wyłączone', 'Nie (standardowe RSTP/MST)', 'Starszy Catalyst, obce przełączniki, firewalle L2', 'Wolniejsze podnoszenie łącza na serwerach bare-metal']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trunk do przełącznika dostępowego innego producenta lub firewalla wpada w blokadę `*BA_Inc` tuż po przełączeniu',
          causes: [
            'Włączono globalny `spanning-tree port type network default` albo skopiowano `spanning-tree port type network` na interfejs nie-Nexus.',
            'Zdalny partner nie obsługuje Bridge Assurance i przestaje wysyłać BPDU w stanie Alternate/Blocking lub w trybie transparentnym.'
          ],
          resolution: [
            'Potwierdź `*BA_Inc` za pomocą `show spanning-tree inconsistentports` oraz `show spanning-tree interface <intf> detail`.',
            'Zmień interfejs na `spanning-tree port type normal` (lub `edge trunk` dla hosta bez STP) i zweryfikuj natychmiastowe wyjście z `BA_Inc`.'
          ]
        },
        {
          symptom: 'Bridge Assurance wywołuje okresowe wahania `BA_Inc` na światłowodowym trunku Nexus–Nexus przy dużym obciążeniu',
          causes: [
            'Zbyt restrykcyjne CoPP lub degradacja optyki RX gubi przychodzące pakiety STP Hello BPDU przez 3× interwał Hello (6 sekund).',
            'Spadek mocy optycznej RX na jednym włóknie SFP powoduje jednokierunkową utratę BPDU.'
          ],
          resolution: [
            'Sprawdź `show interface <intf> transceiver details` pod kątem mocy RX oraz `show policy-map interface control-plane` pod kątem odrzuceń klasy STP.',
            'Wymień uszkodzony patchcord lub wkładkę SFP; Bridge Assurance celowo zablokował port, aby zapobiec jednokierunkowej pętli STP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym Bridge Assurance (`spanning-tree port type network`) różni się od standardowego zachowania BPDU w RSTP/Rapid PVST+?',
          a: 'B1-B2: W zwykłym RSTP pakiety BPDU wysyłają tylko porty desygnowane, podczas gdy w Bridge Assurance oba końce łącza wysyłają BPDU nieprzerwanie. Szczegóły Senior: Na zwykłym łączu RSTP port Blocking/Alternate jedynie nasłuchuje BPDU; przy awarii jednokierunkowej lub zawieszeniu partnera Loop Guard chroni stronę nasłuchującą, natomiast Bridge Assurance czyni każdy port `network` — w tym Root i Alternate — aktywnym nadawcą BPDU. Brak BPDU z którejkolwiek strony wprowadza port w `BA_Inc`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wielu starszych inżynierów Nexus unika globalnego `spanning-tree port type network default` na przełącznikach ToR?',
          a: 'B1-B2: Ustawienie `network` jako domyślne powoduje blokadę każdego portu podłączonego do firewalla, macierzy lub obcego przełącznika, jeśli ktoś nie nadpisze typu portu. Szczegóły Senior: Przy globalnym `port type network default` każdy interfejs wymaga dwukierunkowych BPDU Bridge Assurance. Zapomniany port do mostu Linux lub obcego ToR po cichu wpada w `BA_Inc`. Utrzymanie `normal` jako wartości domyślnej z jawnym `network` na vPC peer-link i trunkach Nexus zapobiega niespodziewanym awariom.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie po podłączeniu hosta ESXi do portu Nexus skonfigurowanego jako `spanning-tree port type network`?',
          a: 'B1-B2: Port zablokuje ruch w stanie `BA_Inc`, ponieważ vSwitch ESXi nigdy nie wysyła pakietów STP BPDU. Szczegóły Senior: vSwitche ESXi nie uruchamiają STP i generują zero BPDU. Port Nexus po przekroczeniu czasu oczekiwania na BPDU Bridge Assurance przechodzi w `BA_Inc` (`BLK`), całkowicie izolując uplink hiperwizora do czasu zmiany na `spanning-tree port type edge trunk`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czy należy wyłączać Bridge Assurance na vPC peer-link, aby uniknąć fałszywych alarmów?',
          a: 'B1-B2: Nie — Cisco wymaga Bridge Assurance na vPC peer-link jako podstawowego zabezpieczenia przed jednokierunkowymi awariami między dwoma przełącznikami pary. Szczegóły Senior: Ponieważ vPC peer-link przenosi synchronizację i ruch portów orphan między dwoma chassis Nexus, jednokierunkowa usterka łącza mogłaby rozdzielić przekazywanie STP. NX-OS automatycznie włącza `port type network` na peer-linku i zakłada jego stałą aktywność.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozróżnianie typów portów STP i weryfikacja Bridge Assurance',
        objectives: [
          'Zweryfikować działanie Bridge Assurance na `port type network` między Nexusami vs `port type normal` na łączu heterogenicznym',
          'Przećwiczyć diagnozowanie i czyste usuwanie niespójności `BA_Inc`'
        ],
        steps: [
          'Sprawdź `show spanning-tree summary` i potwierdź globalny domyślny typ portu STP.',
          'Skonfiguruj `port-channel10` z `spanning-tree port type network` oraz `Ethernet1/20` z `spanning-tree port type normal`.',
          'Zweryfikuj `show spanning-tree interface <intf> detail` i `show spanning-tree inconsistentports`, potwierdzając brak błędów `BA_Inc`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. nx5d2a-l2-rpvst-vs-mst
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-rpvst-vs-mst',
    {
      title: 'Rapid PVST+ проти MST: операційні нюанси на Nexus 9000',
      designBrief:
        'Обирайте та безпечно мігруйте між Rapid PVST+ і IEEE 802.1s MST на комутаторах Nexus 9000, оцінюючи ліміти логічних портів STP, синхронізацію MD5-дайджесту регіону MST і сумісність із Catalyst.',
      overview:
        'Комутатори Cisco Nexus 9000 підтримують **Rapid PVST+** (типово) та **Multiple Spanning Tree (MST, IEEE 802.1s)**. Якщо Rapid PVST+ дає просте по-VLAN розміщення кореня для малих і середніх L2-подів, то масштабування сотень VLAN на десятках транкових портів швидко впирається в ліміти **логічних портів STP** NX-OS (`активні VLAN × транкові порти`). Перехід на MST згортає сотні VLAN у 1–3 екземпляри spanning-tree, але потребує суворої ідентичності параметрів регіону (`name`, `revision`, таблиця `vlan-to-instance`), щоб уникнути розщеплення меж.',
      keyConcepts: [
        {
          term: 'Математика масштабу логічних портів STP (`VLAN × Транки`)',
          detail: 'Кожен VLAN, дозволений на транковому порту, створює один логічний порт STP у процесі `stp` NX-OS. Наприклад, 300 активних VLAN на 40 транкових портах дорівнюють `12 000` логічних портів — наближаючись або перевищуючи рекомендовані ліміти rapid-pvst для платформи (залежать від релізу Nexus 9300/9500 NX-OS, зазвичай ~10 000–16 000 логічних портів під RPVST+ проти значно більшого покриття VLAN в MST).'
        },
        {
          term: 'Синхронізація дайджесту регіону MST (MD5)',
          detail: 'Два комутатори належать до одного **регіону MST** лише тоді, коли три атрибути збігаються побайтово: `name`, номер `revision` і повна таблиця відображення `vlan-to-instance` (узагальнена у вигляді MD5-дайджесту конфігурації в MST BPDU). Будь-яка розбіжність розділяє комутатори на окремі регіони, які взаємодіють лише через **Common and Internal Spanning Tree (CIST / Instance 0)**.'
        },
        {
          term: 'Межа Rapid PVST+ / MST та сумісність із Catalyst',
          detail: 'Під час зʼєднання пода Nexus MST зі старим доменом Catalyst Rapid PVST+ межовий комутатор MST імітує RPVST+ BPDU для кожного VLAN на межовому порту. Критично важливо, щоб пріоритет кореня MST IST (Instance 0) був суворо кращим (або детермінованим) відносно **всіх** по-VLAN пріоритетів RPVST+ на межі — інакше симуляція PVST спричинить блокування `PVST_Sim_Inc`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому необрізані транки виснажують CPU Rapid PVST+',
          detail: 'Навіть за мінімального трафіку Rapid PVST+ генерує й обробляє окремий BPDU кожні 2 секунди на кожен активний VLAN на кожному транку. Залишення `allowed vlan 1-4094` на 48 транках із 500 VLAN утворює 24 000 логічних портів і 12 000 BPDU/с — призводячи до дропів CoPP, повільної збіжності та попереджень масштабу STP у syslog.'
        },
        {
          title: 'Балансування навантаження між екземплярами MST проти простоти',
          detail: 'MST дозволяє розносити парні/непарні VLAN між `instance 1` і `instance 2` на подвійних аплінках або відображати всі виробничі VLAN в один екземпляр усередині vPC/Clos пода, де LACP/vPC уже розподіляє трафік по лінках. У парах vPC використання одного екземпляра MST разом із IST часто забезпечує максимальну операційну передбачуваність.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте кількість логічних портів у `show spanning-tree summary` на кожному комутаторі та впевніться, що ідентичні `name`, `revision` і відображення `instance` зафіксовані в шаблонах автоматизації перед переходом на `spanning-tree mode mst`. Операційний ризик: зміна `spanning-tree mode` між `rapid-pvst` і `mst` — чи редагування таблиць `vlan-to-instance` на живому вузлі — одночасно перераховує все дерево L2 і викликає короткочасне очищення MAC та простій перезбіжності.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Виконуйте міграцію на MST у планове вікно обслуговування після збереження `checkpoint pre-mst-mig`. Спершу перевіряйте сумісність `PVST_Sim` на межі; якщо межові порти блокуються у `PVST_Sim_Inc` або виникають петлі, поверніть `spanning-tree mode rapid-pvst` по поду або виконайте `rollback running-config checkpoint pre-mst-mig`.'
        }
      ],
      cliTitles: [
        'Конфігурація регіону MST на Nexus 9300 і перевірка масштабу логічних портів (Simulated evidence)',
        'Перевірка дайджесту MST, кількості логічних портів і PVST Simulation (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree mst configuration` показує ідентичні `Name [DC1_CORE_REGION]`, `Revision 10` і 16-байтний MD5 `Configuration Digest` на всіх комутаторах регіону; `show spanning-tree summary` фіксує зменшену кількість логічних портів і нуль невідповідностей `PVST_Sim_Inc`.',
      comparisonTable: {
        title: 'Rapid PVST+ проти MST на Cisco Nexus 9000',
        headers: ['Інженерний фактор', 'Rapid PVST+ (типово)', 'MST (IEEE 802.1s)'],
        rows: [
          ['Кількість екземплярів STP', '1 на кожен активний VLAN', '1 IST (0) + до 64 налаштованих MSTI'],
          ['Масштабування control-plane', 'Обмежене добутком `VLAN × Транки`', 'Масштабує тисячі VLAN у кількох екземплярах'],
          ['Гранулярність кореня per-VLAN', 'Повне налаштування кореня на VLAN', 'Групування за екземпляром MST (`instance 1 vlan ...`)'],
          ['Чутливість конфігурації', 'Низька (дайджест регіону не потрібен)', 'Висока (name + revision + уся карта VLAN мають збігатися)'],
          ['Сумісність із Catalyst', 'Нативна взаємодія 1:1 per-VLAN', 'Потребує PVST Simulation і суворих правил кореня IST']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Межовий транк між подом Nexus MST і ядром Catalyst Rapid PVST+ блокується у стані `*PVST_Sim_Inc`',
          causes: [
            'Певний не-IST VLAN на боці Catalyst RPVST+ має нижчий (кращий) пріоритет моста, ніж корінь IST (Instance 0) регіону MST, або навпаки, що порушує PVST Simulation.',
            'Межовий порт MST не може узгодити суперечливі по-VLAN кореневі шляхи всередині RPVST+ BPDU.'
          ],
          resolution: [
            'Виконайте `show spanning-tree inconsistentports` і `show spanning-tree interface <intf> detail`, щоб визначити VLAN, який спричинив `PVST_Sim_Inc`.',
            'Зробіть так, щоб IST регіону MST (`mst 0`) однозначно був коренем для всіх VLAN (наприклад, `spanning-tree mst 0 priority 4096` проти вищих значень на Catalyst, або навпаки віддайте корінь Catalyst для всіх VLAN включно з VLAN 1).'
          ]
        },
        {
          symptom: 'Два сусідні комутатори Nexus у одній стійці не балансують екземпляри MST і відкочуються лише до IST (Instance 0)',
          causes: [
            'Номер `revision` MST або один діапазон VLAN в `instance 1 vlan ...` відрізняється на один VLAN між Leaf-1 і Leaf-2.',
            'Різні MD5-дайджести конфігурації змушують NX-OS вважати Leaf-1 і Leaf-2 окремими регіонами MST.'
          ],
          resolution: [
            'Порівняйте шістнадцятковий рядок Digest у `show spanning-tree mst configuration` на обох комутаторах.',
            'Ідентично синхронізуйте `name`, `revision` і кожне відображення `instance` на обох листах до збігу дайджестів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як обчислити споживання логічних портів STP на Nexus 9000 під Rapid PVST+ і чому це критично?',
          a: 'B1-B2: Помножте кількість активних VLAN на число транкових портів, які їх несуть; перевищення лімітів платформи загрожує перевантаженням CPU STP та нестабільністю. Деталі Senior: У Rapid PVST+ кожен активний VLAN на кожному транковому інтерфейсі створює окрему машину станів STP (`logical port`). Дозвіл 400 VLAN на 48 портах дає 19 200 логічних портів і ~9 600 BPDU/с — вимагаючи обрізання транків або переходу на MST.',
          difficulty: 'Senior'
        },
        {
          q: 'Які саме три параметри визначають, чи належать два комутатори Nexus до одного регіону MST?',
          a: 'B1-B2: Імʼя регіону, номер ревізії та повна таблиця зіставлення VLAN з екземплярами. Деталі Senior: Комутатори не передають у BPDU всю таблицю VLAN-to-instance; натомість вони хешують ці три атрибути у 16-байтний MD5 **Configuration Digest**. Навіть за однакових `name` і `revision` пропуск одного VLAN в `instance 1` змінює дайджест і розриває межу регіону.',
          difficulty: 'Senior'
        },
        {
          q: 'Що викликає помилку `PVST_Sim_Inc` на межі між подом MST і комутатором Rapid PVST+?',
          a: 'B1-B2: Сторона RPVST+ має неузгоджене розміщення кореневого моста для різних VLAN порівняно з коренем MST IST. Деталі Senior: Межовий комутатор MST розсилає однакову інформацію про корінь у всіх симульованих RPVST+ VLAN. Якщо зовнішній RPVST+ комутатор претендує на корінь для VLAN 10, поступаючись MST IST у VLAN 1, PVST Simulation виявляє суперечливі погляди на корінь і блокує порт у `PVST_Sim_Inc`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому додавання одного VLAN до наявного екземпляра MST перериває трафік, якщо виконати це необережно в продакшені?',
          a: 'B1-B2: Зміна карти VLAN MST змінює дайджест регіону й запускає перерахунок STP у всьому регіоні. Деталі Senior: Оновлення `instance 1 vlan add 250` миттєво змінює MD5-дайджест на редагованому комутаторі, доки решта сусідів ще не отримали правку. Доки всі комутатори регіону не матимуть ідентичних `revision` і карти, редагований вузол тимчасово випадає на межу регіону та спричиняє TCN-скидання MAC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит логічних портів Rapid PVST+ і перевірка дайджесту регіону MST',
        objectives: [
          'Розрахувати споживання логічних портів STP на необрізаному проти обрізаного листа Rapid PVST+ Nexus',
          'Налаштувати ідентичний регіон MST (`name`, `revision`, `instances`) і перевірити збіг MD5-дайджесту'
        ],
        steps: [
          'Виконайте `show spanning-tree summary` до міграції, щоб зафіксувати загальну кількість логічних портів Rapid PVST+.',
          'Налаштуйте `spanning-tree mode mst` з `name DC1_CORE_REGION`, `revision 10` і двома екземплярами (`100-199`, `200-299`) на двох лабораторних комутаторах.',
          'Переконайтеся, що `show spanning-tree mst configuration` показує абсолютно однаковий Configuration Digest на обох комутаторах.'
        ]
      }
    },
    {
      title: 'Rapid PVST+ vs MST: aspekty operacyjne na Nexus 9000',
      designBrief:
        'Dobieraj i bezpiecznie migruj między Rapid PVST+ a IEEE 802.1s MST na przełącznikach Nexus 9000, oceniając limity logicznych portów STP, synchronizację skrótu MD5 regionu MST oraz interoperacyjność z Catalyst.',
      overview:
        'Przełączniki Cisco Nexus 9000 obsługują **Rapid PVST+** (domyślnie) oraz **Multiple Spanning Tree (MST, IEEE 802.1s)**. Podczas gdy Rapid PVST+ zapewnia proste per-VLAN umieszczanie korzenia w małych i średnich podach L2, skalowanie setek VLAN na dziesiątkach trunków szybko wyczerpuje limity **logicznych portów STP** w NX-OS (`aktywne VLAN × porty trunkowe`). Migracja do MST zwija setki VLAN w 1–3 instancje spanning-tree, wymaga jednak ścisłej zgodności parametrów regionu (`name`, `revision`, mapa `vlan-to-instance`), aby uniknąć podziału na osobne regiony.',
      keyConcepts: [
        {
          term: 'Matematyka skali logicznych portów STP (`VLAN × Trunki`)',
          detail: 'Każdy VLAN dopuszczony na porcie trunkowym tworzy jeden logiczny port STP w procesie `stp` systemu NX-OS. Przykładowo 300 aktywnych VLAN na 40 portach trunkowych daje `12 000` logicznych portów — zbliżając się lub przekraczając zalecane limity rapid-pvst platformy (zależne od wersji Nexus 9300/9500 NX-OS, typowo ~10 000–16 000 logicznych portów przy RPVST+ wobec znacznie większego pokrycia VLAN w MST).'
        },
        {
          term: 'Synchronizacja skrótu regionu MST (MD5)',
          detail: 'Dwa przełączniki należą do tego samego **regionu MST** wyłącznie wtedy, gdy trzy atrybuty zgadzają się co do bajtu: `name`, numer `revision` oraz pełna tabela mapowania `vlan-to-instance` (skrócona do skrótu MD5 konfiguracji w MST BPDU). Dowolna rozbieżność dzieli przełączniki na osobne regiony komunikujące się jedynie przez **Common and Internal Spanning Tree (CIST / Instance 0)**.'
        },
        {
          term: 'Granica Rapid PVST+ / MST i interoperacyjność z Catalyst',
          detail: 'Podczas łączenia podu Nexus MST ze starszą domeną Catalyst Rapid PVST+ przełącznik brzegowy MST symuluje pakiety RPVST+ BPDU dla każdego VLAN na porcie granicznym. Krytyczne jest, aby priorytet korzenia MST IST (Instance 0) był jednoznacznie lepszy (lub deterministyczny) względem **wszystkich** per-VLAN priorytetów RPVST+ na granicy — w przeciwnym razie symulacja PVST wywoła blokadę `PVST_Sim_Inc`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego nieprzycięte trunki wysycają CPU Rapid PVST+',
          detail: 'Nawet przy niewielkim ruchu Rapid PVST+ generuje i przetwarza osobny pakiet BPDU co 2 sekundy dla każdego aktywnego VLAN na każdym trunku. Pozostawienie `allowed vlan 1-4094` na 48 trunkach przy 500 VLAN tworzy 24 000 logicznych portów i 12 000 BPDU/s — prowadząc do odrzuceń CoPP, wolnej zbieżności oraz ostrzeżeń skali STP w syslogu.'
        },
        {
          title: 'Rozkład obciążenia na wiele instancji MST vs prostota',
          detail: 'MST umożliwia podział parzystych/nieparzystych VLAN między `instance 1` i `instance 2` na podwójnych uplinkach albo zmapowanie wszystkich VLAN produkcyjnych do jednej instancji w podzie vPC/Clos, gdzie LACP/vPC już rozkłada ruch po łączach. W parach vPC użycie pojedynczej instancji MST obok IST zapewnia najwyższą przewidywalność operacyjną.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: sprawdź liczbę logicznych portów w `show spanning-tree summary` na każdym przełączniku i upewnij się, że identyczne `name`, `revision` oraz mapowania `instance` znajdują się w szablonach automatyzacji przed przełączeniem na `spanning-tree mode mst`. Ryzyko operacyjne: zmiana `spanning-tree mode` między `rapid-pvst` a `mst` — lub modyfikacja tabel `vlan-to-instance` na żywym przełączniku — przelicza całe drzewo L2 jednocześnie i powoduje krótkie czyszczenie MAC oraz przerwę na czas konwergencji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przeprowadzaj przełączenia MST w zaplanowanym oknie serwisowym po zapisaniu `checkpoint pre-mst-mig`. Najpierw zweryfikuj zgodność `PVST_Sim` na granicy; jeśli porty graniczne utkną w `PVST_Sim_Inc` lub wystąpią pętle, przywróć `spanning-tree mode rapid-pvst` w podzie lub wykonaj `rollback running-config checkpoint pre-mst-mig`.'
        }
      ],
      cliTitles: [
        'Konfiguracja regionu MST na Nexus 9300 i audyt skali logicznych portów (Simulated evidence)',
        'Weryfikacja skrótu MST, liczby logicznych portów oraz symulacji PVST (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree mst configuration` zwraca identyczne `Name [DC1_CORE_REGION]`, `Revision 10` i 16-bajtowy skrót MD5 `Configuration Digest` na wszystkich przełącznikach regionu; `show spanning-tree summary` wykazuje zmniejszoną liczbę logicznych portów i zero niespójności `PVST_Sim_Inc`.',
      comparisonTable: {
        title: 'Rapid PVST+ vs MST na Cisco Nexus 9000',
        headers: ['Czynnik inżynierski', 'Rapid PVST+ (domyślnie)', 'MST (IEEE 802.1s)'],
        rows: [
          ['Instancje STP', '1 na każdy aktywny VLAN', '1 IST (0) + do 64 skonfigurowanych MSTI'],
          ['Skalowanie control-plane', 'Ograniczone iloczynem `VLAN × Trunki`', 'Skaluje tysiące VLAN na kilku instancjach'],
          ['Granularność korzenia per-VLAN', 'Pełne strojenie korzenia per VLAN', 'Grupowanie w instancjach MST (`instance 1 vlan ...`)'],
          ['Wrażliwość konfiguracji', 'Niska (brak skrótu regionu)', 'Wysoka (name + revision + cała mapa VLAN muszą się zgadzać)'],
          ['Interoperacyjność z Catalyst', 'Natywna 1:1 per-VLAN', 'Wymaga PVST Simulation i ścisłych reguł priorytetu IST']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trunk graniczny między podem Nexus MST a rdzeniem Catalyst Rapid PVST+ wchodzi w blokadę `*PVST_Sim_Inc`',
          causes: [
            'Jeden z VLAN poza IST po stronie Catalyst RPVST+ ma niższy (lepszy) priorytet mostka niż korzeń IST (Instance 0) regionu MST lub odwrotnie, łamiąc spójność PVST Simulation.',
            'Port graniczny MST nie może uzgodnić sprzecznych ścieżek do korzenia wewnątrz per-VLAN pakietów RPVST+ BPDU.'
          ],
          resolution: [
            'Uruchom `show spanning-tree inconsistentports` oraz `show spanning-tree interface <intf> detail`, aby wskazać VLAN wywołujący `PVST_Sim_Inc`.',
            'Zapewnij, by IST regionu MST (`mst 0`) był jednoznacznie korzeniem dla wszystkich VLAN (np. `spanning-tree mst 0 priority 4096` wobec wyższych priorytetów na Catalyst, lub oddaj korzeń Catalystowi dla wszystkich VLAN wraz z VLAN 1).'
          ]
        },
        {
          symptom: 'Dwa sąsiednie przełączniki Nexus w jednej szafie nie rozkładają ruchu między instancjami MST i cofają się wyłącznie do IST (Instance 0)',
          causes: [
            'Numer `revision` MST lub pojedynczy zakres VLAN w `instance 1 vlan ...` różni się o jeden VLAN między Leaf-1 i Leaf-2.',
            'Różne skróty MD5 konfiguracji powodują, że NX-OS traktuje Leaf-1 i Leaf-2 jako osobne regiony MST.'
          ],
          resolution: [
            'Porównaj ciąg szesnastkowy Digest z `show spanning-tree mst configuration` na obu przełącznikach.',
            'Zsynchronizuj identycznie `name`, `revision` oraz każde mapowanie `instance` na obu przełącznikach Leaf aż do zgodności skrótów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak oblicza się zużycie logicznych portów STP na Nexus 9000 z Rapid PVST+ i dlaczego ma to znaczenie?',
          a: 'B1-B2: Pomnóż liczbę aktywnych VLAN przez liczbę portów trunkowych, które je przenoszą; przekroczenie limitów platformy grozi przeciążeniem CPU STP i niestabilnością. Szczegóły Senior: W Rapid PVST+ każdy aktywny VLAN na każdym interfejsie trunkowym tworzy osobny automat stanów STP (`logical port`). Dopuszczenie 400 VLAN na 48 portach daje 19 200 logicznych portów i ~9 600 BPDU/s — co wymaga przycinania trunków lub przejścia na MST.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie dokładnie trzy elementy decydują o tym, czy dwa przełączniki Nexus należą do tego samego regionu MST?',
          a: 'B1-B2: Nazwa regionu, numer rewizji oraz pełna tabela mapowania VLAN na instancje. Szczegóły Senior: Przełączniki nie wymieniają w BPDU całej tabeli VLAN-to-instance; zamiast tego wyliczają z tych trzech atrybutów 16-bajtowy skrót MD5 **Configuration Digest**. Nawet przy identycznych `name` i `revision` pominięcie jednego VLAN w `instance 1` zmienia skrót i rozdziela regiony.',
          difficulty: 'Senior'
        },
        {
          q: 'Co wywołuje błąd `PVST_Sim_Inc` na granicy między podem MST a przełącznikiem Rapid PVST+?',
          a: 'B1-B2: Strona RPVST+ ma niespójne rozmieszczenie korzenia między różnymi VLAN względem korzenia IST w MST. Szczegóły Senior: Przełącznik graniczny MST wysyła identyczną informację o korzeniu we wszystkich symulowanych VLAN RPVST+. Jeśli zewnętrzny przełącznik RPVST+ rości sobie prawo do roli korzenia dla VLAN 10, jednocześnie uznając MST IST dla VLAN 1, PVST Simulation wykrywa sprzeczne przekonania i blokuje port jako `PVST_Sim_Inc`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego dodanie jednego VLAN do istniejącej instancji MST zakłóca ruch, jeśli zostanie wykonane nieostrożnie na produkcji?',
          a: 'B1-B2: Zmiana mapy VLAN MST zmienia skrót regionu i wymusza przeliczenie STP w całym regionie. Szczegóły Senior: Aktualizacja `instance 1 vlan add 250` zmienia skrót MD5 na edytowanym przełączniku, zanim pozostali sąsiedzi otrzymają zmianę. Dopóki wszystkie przełączniki w regionie nie mają identycznej `revision` i mapy, edytowany węzeł chwilowo wypada na granicę regionu i wywołuje czyszczenie MAC przez TCN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt logicznych portów Rapid PVST+ i weryfikacja skrótu regionu MST',
        objectives: [
          'Obliczyć zużycie logicznych portów STP na nieprzyciętym vs przyciętym przełączniku Nexus z Rapid PVST+',
          'Skonfigurować identyczny region MST (`name`, `revision`, `instances`) i zweryfikować zgodność skrótu MD5'
        ],
        steps: [
          'Uruchom `show spanning-tree summary` przed migracją, aby zapisać łączną liczbę logicznych portów Rapid PVST+.',
          'Skonfiguruj `spanning-tree mode mst` z `name DC1_CORE_REGION`, `revision 10` oraz dwiema instancjami (`100-199`, `200-299`) na dwóch przełącznikach laboratoryjnych.',
          'Sprawdź, czy `show spanning-tree mst configuration` pokazuje dokładnie taki sam Configuration Digest na obu przełącznikach.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. nx5d2a-l2-stp-root-topology-ctrl
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-stp-root-topology-ctrl',
    {
      title: 'Розміщення кореня STP, керування топологією та Root Guard',
      designBrief:
        'Забезпечуйте детерміновані дерева пересилання Layer 2, узгоджені з активними шлюзами HSRP/VRRP, за допомогою явних пріоритетів основного/резервного кореня та межового `spanning-tree guard root`.',
      overview:
        'Залишати вибори кореневого моста Spanning Tree типовому пріоритету `32768` + найменшій базовій MAC-адресі — класичний операційний ризик Layer 2: старіший комутатор доступу чи щойно доданий лист із меншим MAC може перехопити роль **STP Root Bridge**, протягуючи трафік через вузькі аплінки доступу або створюючи асиметричні шляхи повз **активний шлюз FHRP (HSRP/VRRP)**. Детерміноване розміщення кореня задає явні `priority 4096` / `8192` на вузлах ядра й закриває межі доступу/клієнтів за допомогою **Root Guard**.',
      keyConcepts: [
        {
          term: 'Детермінований пріоритет (`4096` / `8192`) проти макроса `root primary`',
          detail: 'У Cisco NX-OS команда `spanning-tree vlan <range> root primary` — це одноразовий макрос, який перевіряє поточний пріоритет кореня й виставляє нижче значення (часто `24576` або `current - 4096`) на момент налаштування. Старші інженери натомість задають явні числові пріоритети (`priority 4096` на Primary Core/vPC Primary, `priority 8192` на Secondary Core), щоб пріоритети залишалися незмінними незалежно від порядку перезавантажень.'
        },
        {
          term: 'Узгодження кореня STP з активним шлюзом HSRP/VRRP',
          detail: 'У класичних L2-топологіях розподілу й ядра (без anycast gateway) утримання STP Root Bridge на **тому самому комутаторі**, що й активний маршрутизатор HSRP/VRRP, не дає хостам двічі перетинати міжкомутаторний лінк — спершу в бік кореня STP, а потім через транк до активного L3-шлюзу.'
        },
        {
          term: 'Застосування Root Guard (`spanning-tree guard root`)',
          detail: 'Налаштований на інтерфейсах до нижчестоящих стійок доступу, партнерських подів чи клієнтських стиків, **Root Guard** відстежує кращі BPDU (із меншим Bridge ID). Якщо неавторизований комутатор заявить нижчий пріоритет, Root Guard миттєво переведе цей порт (або екземпляр VLAN) у стан **`ROOT_Inc`** (`BLK`) замість втрати контролю над коренем.'
        }
      ],
      architectureDetails: [
        {
          title: 'vPC Peer-Switch та однакові пріоритети кореня',
          detail: 'У парі Nexus **vPC**, що виконує роль L2-кореня, увімкнення `peer-switch` під `vpc domain <id>` дозволяє обом вузлам Peer 1 і Peer 2 анонсувати **абсолютно однаковий віртуальний STP Bridge ID**, використовуючи `spanning-tree vlan 1-3967 priority 4096` на обох комутаторах. Без `peer-switch` один вузол має пріоритет `4096`, а другий `8192`, що спричиняє перезбіжність STP при перезавантаженні основного вузла.'
        },
        {
          title: 'Вибір вартості шляху (`short` проти `long`) для 25G/100G',
          detail: 'Застарілі 16-бітні `short` вартості шляху стискають лінки 10G, 25G, 40G і 100G у дрібні нерозрізнювані значення (`2` або `1`), через що STP вважає лінк 10G рівноцінним лінку 100G. Налаштування `spanning-tree pathcost method long` (32-бітні значення: 10G=`2000`, 25G=`800`, 100G=`200`) зберігає коректний вибір Root Port за пропускною здатністю.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте поточні Root Bridge ID (`show spanning-tree root`) і активні стани FHRP по всіх VLAN перед зниженням пріоритетів чи переходом на `pathcost method long`. Операційний ризик: застосування `spanning-tree guard root` на **аплінку** в бік справжнього кореневого моста миттєво переводить цей аплінк у `ROOT_Inc` і ізолює стійку; так само зміна `pathcost method long` без узгодження із сусідами може несподівано перемкнути root-порти.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Створіть `checkpoint pre-stp-root` і збережіть вивід `show spanning-tree root` перед зміною пріоритетів або Root Guard. Якщо `ROOT_Inc` заблокує потрібний комутатор або вибір шляху зміниться небажано, негайно виконайте `no spanning-tree guard root` на заблокованому порту чи запустіть `rollback running-config checkpoint pre-stp-root`.'
        }
      ],
      cliTitles: [
        'Детермінований пріоритет кореня STP, метод вартості long і Root Guard (Simulated evidence)',
        'Перевірка розміщення кореня STP та стану ROOT_Inc (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree root` підтверджує, що комутатор ядра утримує `Priority 4096` як корінь для VLAN `100–299` синхронно з активним шлюзом HSRP, `show spanning-tree interface Ethernet1/30 detail` показує `Root guard is enabled`, а `show spanning-tree inconsistentports` не містить блокувань `ROOT_Inc`.',
      troubleshooting: [
        {
          symptom: 'Транк до нижчестоящого клієнтського чи лабораторного комутатора одразу блокується з `ROOT_Inc` після підключення до Ethernet1/30',
          causes: [
            'Підключений нижній комутатор має `spanning-tree vlan 110 priority 0` або `4096` (рівний/кращий за ядро) і надсилає кращі BPDU.',
            'Root Guard на `Ethernet1/30` перехопив кращий BPDU і перевів відповідні VLAN у `ROOT_Inc` (`BLK`).'
          ],
          resolution: [
            'Виконайте `show spanning-tree inconsistentports` та `show logging logfile | include ROOTGUARD`, щоб визначити точний VLAN і чужий Bridge ID.',
            'Підвищте пріоритет нижнього комутатора до `32768` (або `61440`); `ROOT_Inc` зніметься автоматично, щойно припиняться кращі BPDU.'
          ]
        },
        {
          symptom: 'Резервний лінк 10G обирається як STP Root Port замість основного транка 100G до spine/ядра',
          causes: [
            'Комутатори працюють зі стандартною 16-бітною вартістю `short`, де 10G (`2`) і 100G (`1` або `2` залежно від port-channel) погано розрізняють швидкості 25G/40G/100G.',
            'Ручне перевизначення `spanning-tree cost` на лінку 100G або неузгоджена вартість port-channel.'
          ],
          resolution: [
            'Перевірте `show spanning-tree vlan 110` на поля `Cost` і `Pathcost method`.',
            'Стандартизуйте `spanning-tree pathcost method long` на всіх комутаторах L2-домену у вікно обслуговування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому промислові дата-центри віддають перевагу явному `priority 4096` / `8192` замість `spanning-tree vlan X root primary`?',
          a: 'B1-B2: `root primary` — це лише одноразовий макрос CLI, який вибирає пріоритет відносно того, хто був коренем на момент введення команди, тоді як явні пріоритети фіксовані та передбачувані. Деталі Senior: Якщо інший комутатор мав пріоритет `20480` під час запуску `root primary`, NX-OS поставить `16384`; згодом новий комутатор із шаблоном `12288` тихо перехопить роль кореня. Явні `4096` (основний) і `8192` (резервний) в IaC-шаблонах стабільні попри перезавантаження й заміни.',
          difficulty: 'Senior'
        },
        {
          q: 'Де слід розміщувати `spanning-tree guard root` і що станеться, якщо помилково увімкнути його на аплінку?',
          a: 'B1-B2: Root Guard ставлять на нижніх/межових транках до некореневих комутаторів, але ніколи на аплінках у бік реального кореня. Деталі Senior: Коли `guard root` отримує кращий BPDU на аплінку, що веде до легітимного кореневого моста, він блокує цей аплінк у стані `ROOT_Inc` — ізолюючи комутатор від ядра до моменту вимкнення функції.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `spanning-tree pathcost method long` важливий у сучасних мережах Nexus 9000 на 25G/100G?',
          a: 'B1-B2: Старі 16-бітні short-вартості не дозволяють точно розрізняти сучасні швидкості 10G, 25G, 40G і 100G. Деталі Senior: Короткі вартості насичуються на значеннях `2` або `1` для 10G+, змушуючи STP вирішувати рівність за номерами портів замість пропускної здатності. Перехід на 32-бітні `long` вартості (`2000` для 10G, `800` для 25G, `200` для 100G) повертає коректний вибір Root Port за швидкістю.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `peer-switch` під `vpc domain` взаємодіє з пріоритетами кореня STP на парі Nexus vPC?',
          a: 'B1-B2: `peer-switch` дозволяє обом вузлам vPC виступати як єдиний логічний корінь STP, щоб трафік не ходив зайвий раз через peer-link. Деталі Senior: Із увімкненим `peer-switch` обидва вузли vPC повинні мати **ідентичний** пріоритет STP (`4096`) і анонсувати спільний системний MAC vPC як Root Bridge ID — це усуває збої TCN/перевиборів кореня під час перезавантаження основного вузла vPC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Детерміноване розміщення кореня STP і застосування Root Guard',
        objectives: [
          'Налаштувати явні первинний (`4096`) і вторинний (`8192`) пріоритети STP замість типового `32768`',
          'Переконатися, що `spanning-tree guard root` ізолює кращі BPDU у `ROOT_Inc` і відновлюється після їх зникнення'
        ],
        steps: [
          'Задайте `spanning-tree pathcost method long` та `spanning-tree vlan 100-299 priority 4096` на Core-1 (`8192` на Core-2).',
          'Застосуйте `spanning-tree guard root` на нижньому транку `Ethernet1/30`.',
          'Перевірте `show spanning-tree root` (Core-1 є Root Bridge) і підтвердьте чистоту `show spanning-tree inconsistentports`.'
        ]
      }
    },
    {
      title: 'Umieszczanie korzenia STP, kontrola topologii i Root Guard',
      designBrief:
        'Zapewnij deterministyczne drzewa przekazywania Layer 2 spójne z aktywnymi bramami HSRP/VRRP poprzez jawne priorytety korzenia głównego/zapasowego oraz brzegowe `spanning-tree guard root`.',
      overview:
        'Pozostawienie wyboru korzenia Spanning Tree domyślnemu priorytetowi `32768` + najniższemu bazowemu adresowi MAC to klasyczne zagrożenie operacyjne warstwy 2: starszy przełącznik dostępowy lub nowo dodany Leaf o niższym MAC może przejąć rolę **STP Root Bridge**, przeciągając ruch przez wąskie uplinki lub tworząc asymetryczne ścieżki z dala od **aktywnej bramy FHRP (HSRP/VRRP)**. Deterministyczne umieszczanie korzenia ustawia jawne `priority 4096` / `8192` w rdzeniu i zabezpiecza granice przez **Root Guard**.',
      keyConcepts: [
        {
          term: 'Deterministyczny priorytet (`4096` / `8192`) vs makro `root primary`',
          detail: 'W Cisco NX-OS `spanning-tree vlan <range> root primary` jest jednorazowym makrem sprawdzającym bieżący priorytet korzenia i ustawiającym niższą wartość (często `24576` lub `current - 4096`) w momencie wpisania. Starsi inżynierowie konfigurują jawne liczby (`priority 4096` na Primary Core/vPC Primary, `priority 8192` na Secondary Core), aby priorytety pozostały stałe niezależnie od kolejności restartów.'
        },
        {
          term: 'Spójność korzenia STP z aktywną bramą HSRP/VRRP',
          detail: 'W klasycznych topologiach L2 dystrybucji i rdzenia (bez anycast gateway) utrzymanie STP Root Bridge na **tym samym przełączniku**, który pełni rolę aktywnego routera HSRP/VRRP, zapobiega dwukrotnemu przechodzeniu ruchu hostów przez łącze międzyprzełącznikowe — najpierw do korzenia STP, a potem przez trunk do aktywnej bramy L3.'
        },
        {
          term: 'Egzekwowanie Root Guard (`spanning-tree guard root`)',
          detail: 'Konfigurowany per interfejs na portach prowadzących do podrzędnych szaf dostępowych, podów partnerskich lub styków klienckich, **Root Guard** nasłuchuje lepszych BPDU (o niższym Bridge ID). Jeśli nieautoryzowany przełącznik ogłosi niższy priorytet, Root Guard natychmiast przenosi ten interfejs (lub instancję VLAN) w stan **`ROOT_Inc`** (`BLK`) zamiast oddawać kontrolę nad korzeniem.'
        }
      ],
      architectureDetails: [
        {
          title: 'vPC Peer-Switch i identyczne priorytety korzenia',
          detail: 'W parze Nexus **vPC** działającej jako korzeń L2 włączenie `peer-switch` pod `vpc domain <id>` pozwala obu węzłom Peer 1 i Peer 2 rozgłaszać **dokładnie ten sam wirtualny STP Bridge ID** przy użyciu `spanning-tree vlan 1-3967 priority 4096` na obu przełącznikach. Bez `peer-switch` jeden węzeł ma priorytet `4096`, a drugi `8192`, co wywołuje wahania zbieżności STP podczas restartu węzła głównego.'
        },
        {
          title: 'Dobór kosztu ścieżki (`short` vs `long`) dla 25G/100G',
          detail: 'Starsze 16-bitowe koszty `short` ściskają łącza 10G, 25G, 40G i 100G do małych nierozróżnialnych wartości (`2` lub `1`), przez co STP traktuje uplink 10G na równi ze 100G. Ustawienie `spanning-tree pathcost method long` (32-bitowe wartości: 10G=`2000`, 25G=`800`, 100G=`200`) zachowuje właściwe rozstrzyganie Root Port według przepustowości.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: sprawdź aktualne identyfikatory korzenia (`show spanning-tree root`) oraz aktywne stany FHRP we wszystkich VLAN przed obniżeniem priorytetów lub zmianą na `pathcost method long`. Ryzyko operacyjne: ustawienie `spanning-tree guard root` na **uplinku** w stronę prawdziwego korzenia natychmiast blokuje ten uplink jako `ROOT_Inc` i odcina szafę; podobnie zmiana `pathcost method long` bez synchronizacji z sąsiadami może niespodziewanie przesunąć porty Root.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Utwórz `checkpoint pre-stp-root` oraz zapisz wynik `show spanning-tree root` przed zmianami priorytetów lub Root Guard. Jeśli `ROOT_Inc` odetnie podrzędny przełącznik lub zmieni ścieżki w niepożądany sposób, natychmiast wykonaj `no spanning-tree guard root` na zablokowanym porcie albo uruchom `rollback running-config checkpoint pre-stp-root`.'
        }
      ],
      cliTitles: [
        'Deterministyczny priorytet korzenia STP, koszt long oraz Root Guard (Simulated evidence)',
        'Weryfikacja położenia korzenia STP i stanu ROOT_Inc (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree root` potwierdza, że przełącznik rdzeniowy utrzymuje `Priority 4096` jako korzeń dla VLAN `100–299` zgodnie z aktywną bramą HSRP, `show spanning-tree interface Ethernet1/30 detail` wykazuje `Root guard is enabled`, a `show spanning-tree inconsistentports` nie wykazuje blokad `ROOT_Inc`.',
      troubleshooting: [
        {
          symptom: 'Trunk do podrzędnego przełącznika klienckiego lub laboratoryjnego blokuje się natychmiast jako `ROOT_Inc` po podpięciu do Ethernet1/30',
          causes: [
            'Podłączony przełącznik podrzędny ma skonfigurowane `spanning-tree vlan 110 priority 0` lub `4096` (równy/lepszy niż rdzeń) i wysyła lepsze BPDU.',
            'Root Guard na `Ethernet1/30` przechwycił lepsze BPDU i przeniósł dotknięte VLAN w stan `ROOT_Inc` (`BLK`).'
          ],
          resolution: [
            'Sprawdź `show spanning-tree inconsistentports` oraz `show logging logfile | include ROOTGUARD`, aby wskazać konkretny VLAN i obcy Bridge ID.',
            'Podnieś priorytet przełącznika podrzędnego do `32768` (lub `61440`); `ROOT_Inc` ustąpi automatycznie po ustaniu lepszych BPDU.'
          ]
        },
        {
          symptom: 'Zapasowe łącze 10G zostaje wybrane jako STP Root Port zamiast głównego trunka 100G do spine/rdzenia',
          causes: [
            'Przełączniki działają na domyślnych 16-bitowych kosztach `short`, gdzie 10G (`2`) i 100G (`1` lub `2` zależnie od port-channel) nie odróżniają dobrze prędkości 25G/40G/100G.',
            'Ręczne nadpisanie `spanning-tree cost` na łączu 100G lub niespójny koszt wiązki port-channel.'
          ],
          resolution: [
            'Sprawdź `show spanning-tree vlan 110` pod kątem pól `Cost` i `Pathcost method`.',
            'Ustandaryzuj `spanning-tree pathcost method long` na wszystkich przełącznikach domeny L2 w oknie serwisowym.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego produkcyjne centra danych wolą jawne `priority 4096` / `8192` od `spanning-tree vlan X root primary`?',
          a: 'B1-B2: `root primary` to tylko jednorazowe makro CLI dobierające priorytet względem aktualnego korzenia w chwili wpisania, natomiast jawne priorytety są stałe i przewidywalne. Szczegóły Senior: Jeśli podczas użycia `root primary` inny przełącznik miał priorytet `20480`, NX-OS ustawi `16384`; później nowy przełącznik z szablonu z `12288` po cichu przejmie rolę korzenia. Jawne `4096` (główny) i `8192` (zapasowy) w szablonach IaC pozostają niezmienne po restartach i wymianach sprzętu.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdzie należy umieszczać `spanning-tree guard root` i co się stanie, jeśli inżynier omyłkowo włączy go na uplinku?',
          a: 'B1-B2: Root Guard należy stosować na trunkach podrzędnych/granicznych do przełączników spoza rdzenia, nigdy na uplinkach w stronę prawdziwego korzenia. Szczegóły Senior: Gdy `guard root` odbierze lepsze BPDU na uplinku prowadzącym do prawowitego korzenia, zablokuje ten uplink jako `ROOT_Inc` — odcinając przełącznik od rdzenia do momentu usunięcia funkcji.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `spanning-tree pathcost method long` ma znaczenie w nowoczesnych sieciach Nexus 9000 25G/100G?',
          a: 'B1-B2: Starsze 16-bitowe koszty short nie potrafią precyzyjnie rozróżnić nowoczesnych prędkości 10G, 25G, 40G i 100G. Szczegóły Senior: Krótkie koszty wysycają się na `2` lub `1` dla 10G+, przez co STP rozstrzyga remisy numerem portu zamiast realną przepustowością łącza. Przełączenie na 32-bitowe koszty `long` (`2000` dla 10G, `800` dla 25G, `200` dla 100G) przywraca wybór Root Port zgodny z pasmem.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `peer-switch` pod `vpc domain` współdziała z priorytetami korzenia STP na parze Nexus vPC?',
          a: 'B1-B2: `peer-switch` pozwala obu węzłom vPC pełnić wspólnie rolę jednego logicznego korzenia STP, aby ruch nie odbijał się zbędnie przez peer-link. Szczegóły Senior: Przy włączonym `peer-switch` oba przełączniki vPC muszą mieć **identyczny** priorytet STP (`4096`) i rozgłaszać wspólny systemowy MAC vPC jako Root Bridge ID — eliminując zakłócenia TCN i reelekcje korzenia podczas restartu głównego węzła vPC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Deterministyczne umieszczanie korzenia STP i egzekwowanie Root Guard',
        objectives: [
          'Skonfigurować jawne priorytety główne (`4096`) i zapasowe (`8192`) STP zamiast domyślnych `32768`',
          'Zweryfikować, że `spanning-tree guard root` izoluje lepsze BPDU w `ROOT_Inc` i automatycznie wraca po ich ustąpieniu'
        ],
        steps: [
          'Ustaw `spanning-tree pathcost method long` oraz `spanning-tree vlan 100-299 priority 4096` na Core-1 (`8192` na Core-2).',
          'Zastosuj `spanning-tree guard root` na podrzędnym trunku `Ethernet1/30`.',
          'Potwierdź w `show spanning-tree root`, że Core-1 jest Root Bridge, oraz zweryfikuj brak błędów w `show spanning-tree inconsistentports`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. nx5d2a-l2-edge-bpdu-loop-guards
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-edge-bpdu-loop-guards',
    {
      title: 'Порти Edge, BPDU Guard, BPDU Filter і запобігання петлям',
      designBrief:
        'Захищайте крайові та міжкомутаторні порти Nexus 9000 від випадкових петель, сторонніх комутаторів і односторонньої втрати BPDU за допомогою BPDU Guard, Loop Guard і контрольованого відновлення errdisable — уникаючи небезпечної помилки з попортовим BPDU Filter.',
      overview:
        'Навіть короткочасна петля пересилання Layer 2 на інтерфейсах Nexus 25G/100G здатна переповнити буфери листа й виснажити CPU площини керування за мілісекунди. **BPDU Guard**, **Loop Guard** і **BPDU Filter** виконують принципово різні операційні завдання: BPDU Guard вимикає (`errdisable`) edge-порти при отриманні будь-якого BPDU, Loop Guard блокує не-designated порти між комутаторами при зникненні очікуваних BPDU на односторонніх лінках, а **поінтерфейсний BPDU Filter** сліпо пригнічує BPDU — створюючи високий ризик петлі в разі помилкового застосування.',
      keyConcepts: [
        {
          term: 'BPDU Guard (`bpduguard enable`) проти Edge-портів',
          detail: 'Кожен порт `spanning-tree port type edge` (або `edge trunk`) пропускає Listening/Learning STP. Поєднання edge-портів із **BPDU Guard** (глобально через `spanning-tree port type edge bpduguard default` або попортово) гарантує, що в разі підключення стороннього комутатора чи петлі двох портів у стійці перший же отриманий BPDU миттєво переведе порт у **`err-disabled`**.'
        },
        {
          term: 'Loop Guard (`guard loop`) проти Bridge Assurance',
          detail: 'На міжкомутаторних лінках `port type normal` (наприклад, до комутатора Catalyst або не-Nexus партнера без Bridge Assurance) **Loop Guard** захищає порти Alternate і Root. Якщо BPDU перестануть надходити через односторонню відмову волокна або зависання CPU сусіда, Loop Guard переведе порт у **`LOOP_Inc`** (`BLK`) замість того, щоб після закінчення `MaxAge` відкрити його як Designated Forwarding.'
        },
        {
          term: 'Небезпека глобального проти попортового BPDU Filter',
          detail: 'Глобальна команда `spanning-tree port type edge bpdufilter default` змушує edge-порти надіслати кілька початкових BPDU та тихо повернутися до звичайного STP у разі отримання BPDU. Натомість **`spanning-tree bpdufilter enable` на інтерфейсі** безумовно пригнічує **і надсилання, і прийом** BPDU — фактично вимикаючи STP на цьому порту та допускаючи непомічені петлі.'
        }
      ],
      architectureDetails: [
        {
          title: 'Правила взаємовиключення захистів в NX-OS',
          detail: 'Root Guard і Loop Guard не можуть одночасно працювати на одному інтерфейсі (`guard root` проти `guard loop`), а BPDU Guard ніколи не слід ставити на міжкомутаторних транках, які легітимно обмінюються BPDU. Чисті шаблони Nexus застосовують `bpduguard` суто до хостових портів `edge`/`edge trunk`, а `guard loop` (або `port type network`) — суто до міжкомутаторних транків.'
        },
        {
          title: 'Контрольоване налаштування `errdisable recovery`',
          detail: 'Коли BPDU Guard переводить порт у `err-disabled`, ручне відновлення `shutdown` / `no shutdown` запобігає повторенню петлі. Якщо вмикаєте авто-відновлення (`errdisable recovery cause bpduguard` з `errdisable recovery interval 300`), задавайте інтервал >= 300 секунд і налаштуйте сповіщення syslog/SNMP, щоб команда експлуатації перевіряла фізичний порт, а не маскувала постійну петлю.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте роль кожного порту (`edge` проти міжкомутаторного `normal`) до застосування глобальних `bpduguard default` чи `loopguard default`, та забороніть інтерфейсний `bpdufilter enable` у стандартних шаблонах змін. Операційний ризик: встановлення `bpdufilter enable` на інтерфейсі повністю вимикає виявлення петель на цьому лінку; навпаки, глобальний `bpduguard default` при легітимних L2-комутаторах на помилкових `edge`-портах вимкне робочі аплінки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-stp-guards` і перевірте `show interface status err-disabled` до ввімкнення глобальних захистів STP. Якщо легітимний транк перейде в `err-disabled` через `bpduguard` або зависне в `LOOP_Inc`, негайно виконайте `no spanning-tree port type edge` + `spanning-tree port type normal`, а потім `shutdown` / `no shutdown` на інтерфейсі, чи виконайте `rollback running-config checkpoint pre-stp-guards`.'
        }
      ],
      cliTitles: [
        'Глобальна політика STP Edge BPDU Guard, Loop Guard і Errdisable в NX-OS (Simulated evidence)',
        'Діагностика спрацювань BPDU Guard Errdisable та Loop Guard (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree summary` підтверджує активність глобальних `Bpdu Guard` і `Loop Guard` без інтерфейсного `bpdufilter enable`, `show interface status err-disabled` фіксує відсутність небажаних вимкнень, а `show errdisable recovery` підтверджує таймер `300` секунд для `bpduguard`.',
      comparisonTable: {
        title: 'Механізми запобігання петлям і несанкціонованим комутаторам STP в NX-OS',
        headers: ['Функція', 'Область дії', 'Умова спрацювання', 'Дія', 'Основне застосування'],
        rows: [
          ['BPDU Guard', 'Глобально (`edge bpduguard default`) або Edge-порт', 'Отримання будь-якого BPDU на Edge-порту', 'Переводить порт у `err-disabled`', 'Сервери, ESXi, сховища, користувацькі порти'],
          ['BPDU Filter (Інтерфейс)', 'На інтерфейсі (`bpdufilter enable`)', 'Активний завжди', 'Відкидає вхідні й вихідні BPDU', 'Уникати в ЦОД; лише виняткові спецвипадки'],
          ['BPDU Filter (Глобально)', '`edge bpdufilter default`', 'Отримання BPDU на Edge-порту', 'Повертає порт у звичайний STP', 'Опційне заглушення хостів (у парі з guard)'],
          ['Loop Guard', 'Глобально (`loopguard default`) або міжкомутаторний порт', 'Припинення BPDU на Root/Alternate порту', 'Блокує порт у `LOOP_Inc`', 'Міжкомутаторні транки `normal` без BA'],
          ['Bridge Assurance', 'Глобально (`network default`) або `port type network`', 'Припинення BPDU на БУДЬ-ЯКОМУ `network` порту', 'Блокує порт у `BA_Inc`', 'vPC peer-link і транки Nexus-to-Nexus']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно спачований серверний порт миттєво переходить у `err-disabled` із причиною `BPDU Guard` у `show interface status`',
          causes: [
            'Патч-корд помилково підключено до іншого порту комутатора або до сервера з некерованим Linux/Docker-мостом, що пересилає STP BPDU.',
            'Порт висхідного комутатора помилково марковано як серверний і налаштовано з `spanning-tree port type edge` + `bpduguard`.'
          ],
          resolution: [
            'Перевірте фізичне підключення через `show cdp neighbors` / `show lldp neighbors` і перегляньте `show logging logfile | include BPDU_GUARD`.',
            'Якщо підключено легітимний комутатор, змініть тип порту на `normal` (приберіть `edge`); якщо це сервер чи петля — виправте міст/кабель і зробіть `shutdown` / `no shutdown`.'
          ]
        },
        {
          symptom: 'Резервний транковий аплінк поза vPC входить у стан блокування `*LOOP_Inc`, хоча фізичний лінк лишається up/up',
          causes: [
            'Віддалений комутатор припинив надсилати BPDU через високе навантаження CPU, дропи CoPP або односторонній збій оптики.',
            'Loop Guard перехопив відсутність BPDU після закінчення `MaxAge` і не дав порту Alternate хибно стати Designated Forwarding.'
          ],
          resolution: [
            'Перевірте `show spanning-tree inconsistentports` і `show interface <intf> transceiver details` на втрату сигналу RX або помилки CRC.',
            'Відновіть двосторонній потік BPDU, усунувши проблему віддаленого вузла чи волокна; Loop Guard зніме `*LOOP_Inc` автоматично після поновлення валідних BPDU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інтерфейсний `spanning-tree bpdufilter enable` небезпечний порівняно з глобальним `spanning-tree port type edge bpdufilter default`?',
          a: 'B1-B2: Інтерфейсний BPDU Filter повністю осліплює STP, відкидаючи всі вхідні й вихідні BPDU, тоді як глобальний edge BPDU Filter повертається до звичайного STP при отриманні BPDU. Деталі Senior: Попортовий `bpdufilter enable` змушує комутатор безумовно ігнорувати і не слати BPDU — якщо два порти випадково замкнути патч-кордом або підключити до іншого комутатора, тихо утвориться повний широкомовний шторм. Глобальний `edge bpdufilter default` у разі виявлення BPDU знімає статус Edge й запускає стандартний STP.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли потрібен Loop Guard (`guard loop`), якщо Nexus 9000 уже має Bridge Assurance (`port type network`)?',
          a: 'B1-B2: Loop Guard захищає лінки до не-Nexus комутаторів або фаєрволів, які не підтримують Cisco Bridge Assurance. Деталі Senior: Bridge Assurance вимагає, щоб обидва кінці лінка постійно надсилали BPDU, тому працює лише на `port type network` між сумісними пристроями Nexus/IOS-XE. На лінках `port type normal` до сторонніх комутаторів саме Loop Guard захищає Root і Alternate порти від односторонньої втрати BPDU.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо підключити до порту з `bpduguard enable` хост ESXi зі звичайним vSwitch проти вкладеного віртуального лабораторного моста?',
          a: 'B1-B2: Звичайний vSwitch ESXi ніколи не шле BPDU, тому порт працюватиме штатно, а вкладений віртуальний міст, що шле BPDU, миттєво вимкне порт у err-disabled. Деталі Senior: Стандартні vSwitch і vDS в ESXi не формують петель без STP; проте якщо інженер увімкне STP всередині вкладеної VM KVM/EVE-NG/Linux-bridge на цьому транку, вихідні BPDU вдарять у лист Nexus і миттєво активують `BPDU Guard`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому інтервал `errdisable recovery interval` для `bpduguard` варто виставляти обережно (наприклад, 300 с) замість агресивних 30 с?',
          a: 'B1-B2: Надто швидке відновлення на неусуненій фізичній петлі створює повторювані 30-секундні спалахи широкомовного шторму. Деталі Senior: Хоча `errdisable recovery` автоматично повертає сервіс після короткочасних помилок комутації, постійна петля чи сторонній міст щоразу знову викликатимуть шторми. Таймер 300 секунд разом із тривогами syslog/телеметрії дає NOC чи автоматизації час ізолювати несправність без циклічних мікрозбоїв.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка Edge BPDU Guard, Loop Guard та Errdisable Recovery',
        objectives: [
          'Безпечно активувати глобальні `edge bpduguard default` і `loopguard default` в NX-OS',
          'Перевірити інспекцію причин `errdisable` та аудит таймера відновлення'
        ],
        steps: [
          'Налаштуйте `spanning-tree port type edge bpduguard default`, `spanning-tree loopguard default` і `errdisable recovery cause bpduguard` (`interval 300`).',
          'Перевірте, що `show spanning-tree summary` і `show errdisable recovery` відображають заданий захист.',
          'Задокументуйте, чому `spanning-tree bpdufilter enable` на інтерфейсі заборонено в стандартних шаблонах edge-портів.'
        ]
      }
    },
    {
      title: 'Porty Edge, BPDU Guard, BPDU Filter i zapobieganie pętlom',
      designBrief:
        'Chroń porty brzegowe i międzyprzełącznikowe Nexus 9000 przed przypadkowymi pętlami, obcymi przełącznikami i jednokierunkową utratą BPDU za pomocą BPDU Guard, Loop Guard oraz kontrolowanego odzyskiwania errdisable — unikając groźnego błędu z per-interfejsowym BPDU Filter.',
      overview:
        'Nawet krótkotrwała pętla przekazywania Layer 2 na interfejsach Nexus 25G/100G może wysycić bufory przełącznika Leaf i przeciążyć CPU płaszczyzny sterowania w ciągu milisekund. **BPDU Guard**, **Loop Guard** oraz **BPDU Filter** pełnią zupełnie różne role operacyjne: BPDU Guard wyłącza (`errdisable`) porty edge po odebraniu dowolnego BPDU, Loop Guard blokuje nie-desygnowane porty między przełącznikami po zaniku oczekiwanych BPDU na łączach jednokierunkowych, a **per-interfejsowy BPDU Filter** ślepo tłumi BPDU — tworząc poważne ryzyko pętli przy błędnym użyciu.',
      keyConcepts: [
        {
          term: 'BPDU Guard (`bpduguard enable`) vs porty Edge',
          detail: 'Każdy port `spanning-tree port type edge` (lub `edge trunk`) omija fazy Listening/Learning STP. Połączenie portów edge z **BPDU Guard** (globalnie przez `spanning-tree port type edge bpduguard default` lub per interfejs) sprawia, że po podpięciu nieautoryzowanego przełącznika lub spięciu dwóch portów w szafie pierwszy odebrany BPDU natychmiast wprowadza port w **`err-disabled`**.'
        },
        {
          term: 'Loop Guard (`guard loop`) vs Bridge Assurance',
          detail: 'Na łączach międzyprzełącznikowych `port type normal` (np. do przełącznika Catalyst lub partnera bez Bridge Assurance) **Loop Guard** chroni porty Alternate i Root. Jeśli BPDU przestaną docierać z powodu jednokierunkowego uszkodzenia światłowodu lub zawieszenia CPU sąsiada, Loop Guard przełączy port w **`LOOP_Inc`** (`BLK`), zamiast po wygaśnięciu `MaxAge` otworzyć go jako Designated Forwarding.'
        },
        {
          term: 'Zagrożenie globalnego vs per-interfejsowego BPDU Filter',
          detail: 'Globalne `spanning-tree port type edge bpdufilter default` powoduje, że porty edge wysyłają kilka początkowych BPDU i po cichu wracają do normalnego STP w razie otrzymania BPDU. Natomiast **`spanning-tree bpdufilter enable` na interfejsie** bezwarunkowo tłumi **zarówno wysyłanie, jak i odbieranie** BPDU — faktycznie wyłączając STP na tym porcie i umożliwiając niewykryte pętle.'
        }
      ],
      architectureDetails: [
        {
          title: 'Reguły wzajemnego wykluczania zabezpieczeń w NX-OS',
          detail: 'Root Guard i Loop Guard nie mogą działać jednocześnie na tym samym interfejsie (`guard root` vs `guard loop`), a BPDU Guard nigdy nie powinien trafiać na trunki międzyprzełącznikowe legalnie wymieniające BPDU. Czyste szablony Nexus stosują `bpduguard` wyłącznie na portach hostowych `edge`/`edge trunk`, zaś `guard loop` (lub `port type network`) wyłącznie na trunkach między przełącznikami.'
        },
        {
          title: 'Kontrolowane strojenie `errdisable recovery`',
          detail: 'Gdy BPDU Guard wyłączy port w stan `err-disabled`, ręczne `shutdown` / `no shutdown` zapobiega cyklicznemu odradzaniu się pętli. Jeśli włączono automatyczne odzyskiwanie (`errdisable recovery cause bpduguard` z `errdisable recovery interval 300`), ustaw interwał >= 300 sekund i powiąż go z alertami syslog/SNMP, aby zespół operacyjny sprawdził okablowanie zamiast maskować trwałą pętlę.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: zweryfikuj rolę każdego portu (`edge` vs międzyprzełącznikowy `normal`) przed włączeniem globalnych `bpduguard default` lub `loopguard default` i zakaż per-interfejsowego `bpdufilter enable` w standardowych szablonach zmian. Ryzyko operacyjne: ustawienie `bpdufilter enable` bezpośrednio na interfejsie wyłącza wykrywanie pętli na tym łączu; z kolei globalny `bpduguard default`, gdy prawdziwe przełączniki L2 wiszą na błędnych portach `edge`, wyłączy produkcyjne uplinki.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-stp-guards` i sprawdź `show interface status err-disabled` przed włączeniem globalnych zabezpieczeń STP. Jeśli prawidłowy trunk przejdzie w `err-disabled` przez `bpduguard` lub utknie w `LOOP_Inc`, natychmiast wykonaj `no spanning-tree port type edge` + `spanning-tree port type normal`, następnie `shutdown` / `no shutdown` na interfejsie lub uruchom `rollback running-config checkpoint pre-stp-guards`.'
        }
      ],
      cliTitles: [
        'Globalna polityka STP Edge BPDU Guard, Loop Guard i Errdisable w NX-OS (Simulated evidence)',
        'Diagnostyka zadziałania BPDU Guard Errdisable i Loop Guard (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree summary` potwierdza aktywność globalnych `Bpdu Guard` i `Loop Guard` bez per-interfejsowego `bpdufilter enable`, `show interface status err-disabled` wykazuje zero niepożądanych wyłączeń, a `show errdisable recovery` potwierdza zegar `300` sekund dla `bpduguard`.',
      comparisonTable: {
        title: 'Mechanizmy zapobiegania pętlom i nieautoryzowanym przełącznikom STP w NX-OS',
        headers: ['Funkcja', 'Zakres konfiguracji', 'Warunek wyzwolenia', 'Podjęta akcja', 'Główne zastosowanie'],
        rows: [
          ['BPDU Guard', 'Globalnie (`edge bpduguard default`) lub port Edge', 'Odebranie dowolnego BPDU na porcie Edge', 'Przełącza port w `err-disabled`', 'Serwery, ESXi, storage, porty końcowe'],
          ['BPDU Filter (Interfejs)', 'Per interfejs (`bpdufilter enable`)', 'Zawsze aktywny', 'Odrzuca przychodzące i wychodzące BPDU', 'Unikać w DC; wyłącznie wyjątkowe przypadki'],
          ['BPDU Filter (Globalnie)', '`edge bpdufilter default`', 'Odebranie BPDU na porcie Edge', 'Cofa port do zwykłego STP', 'Opcjonalne wyciszenie hostów (w parze z guard)'],
          ['Loop Guard', 'Globalnie (`loopguard default`) lub port międzyprzełącznikowy', 'Zanik BPDU na porcie Root/Alternate', 'Blokuje port jako `LOOP_Inc`', 'Trunki `normal` między przełącznikami bez BA'],
          ['Bridge Assurance', 'Globalnie (`network default`) lub `port type network`', 'Zanik BPDU na DOWOLNYM porcie `network`', 'Blokuje port jako `BA_Inc`', 'vPC peer-link i trunki Nexus–Nexus']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo spatchowany port serwerowy natychmiast przechodzi w `err-disabled` z powodem `BPDU Guard` w `show interface status`',
          causes: [
            'Kabel krosowy podłączono przypadkowo do innego portu przełącznika lub serwera z niezarządzanym mostkiem Linux/Docker przesyłającym BPDU.',
            'Port nadrzędnego przełącznika błędnie oznaczono jako port serwerowy i skonfigurowano z `spanning-tree port type edge` + `bpduguard`.'
          ],
          resolution: [
            'Zweryfikuj połączenia fizyczne przez `show cdp neighbors` / `show lldp neighbors` oraz sprawdź `show logging logfile | include BPDU_GUARD`.',
            'Jeśli podłączono legalny przełącznik, zmień typ portu na `normal` (usuń `edge`); jeśli to serwer lub pętla — napraw mostek/okablowanie i wykonaj `shutdown` / `no shutdown`.'
          ]
        },
        {
          symptom: 'Zapasowy uplink trunkowy spoza vPC wchodzi w blokadę `*LOOP_Inc`, mimo że fizyczne łącze jest up/up',
          causes: [
            'Zdalny przełącznik przestał wysyłać BPDU z powodu wysokiego CPU, odrzuceń CoPP lub jednokierunkowej usterki światłowodu.',
            'Loop Guard przechwycił brak BPDU po upływie `MaxAge` i zapobiegł fałszywemu przejściu portu Alternate w Designated Forwarding.'
          ],
          resolution: [
            'Sprawdź `show spanning-tree inconsistentports` i `show interface <intf> transceiver details` pod kątem zaniku RX lub błędów CRC.',
            'Przywróć dwukierunkowy przepływ BPDU, naprawiając zdalny przełącznik lub tor optyczny; Loop Guard automatycznie usunie `*LOOP_Inc` po powrocie poprawnych BPDU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego per-interfejsowy `spanning-tree bpdufilter enable` jest groźny w porównaniu z globalnym `spanning-tree port type edge bpdufilter default`?',
          a: 'B1-B2: Interfejsowy BPDU Filter całkowicie oślepia STP, odrzucając wszystkie przychodzące i wychodzące BPDU, podczas gdy globalny edge BPDU Filter wraca do normalnego STP po odebraniu BPDU. Szczegóły Senior: Per-interfejsowy `bpdufilter enable` wymusza bezwarunkowe ignorowanie i niewysyłanie BPDU — spięcie dwóch portów lub podłączenie przełącznika po cichu tworzy pełną burzę rozgłoszeniową. Globalny `edge bpdufilter default` po usłyszeniu BPDU zdejmuje status Edge i uruchamia standardowy STP.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy stosuje się Loop Guard (`guard loop`), skoro Nexus 9000 ma już Bridge Assurance (`port type network`)?',
          a: 'B1-B2: Loop Guard zabezpiecza łącza do przełączników innych producentów lub firewalli nieobsługujących Cisco Bridge Assurance. Szczegóły Senior: Bridge Assurance wymaga ciągłego wysyłania BPDU z obu końców łącza, działa więc tylko na `port type network` między kompatybilnymi urządzeniami Nexus/IOS-XE. Na łączach `port type normal` do urządzeń obcych to właśnie Loop Guard chroni porty Root i Alternate przed jednokierunkową utratą BPDU.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie po podpięciu do portu z `bpduguard enable` hosta ESXi ze zwykłym vSwitchem vs zagnieżdżonego wirtualnego mostka laboratoryjnego?',
          a: 'B1-B2: Normalny vSwitch ESXi nigdy nie wysyła BPDU, więc port działa bez przeszkód, natomiast zagnieżdżony mostek wirtualny wysyłający BPDU natychmiast wyłączy port w err-disabled. Szczegóły Senior: Standardowe vSwitche i vDS w ESXi unikają pętli wewnętrznie bez STP; jeśli jednak inżynier włączy STP wewnątrz zagnieżdżonej VM KVM/EVE-NG/Linux-bridge na tym trunku, wychodzące BPDU trafią w Leaf Nexus i wyzwolą natychmiastowy `BPDU Guard`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `errdisable recovery interval` dla `bpduguard` należy ustawiać ostrożnie (np. 300 s) zamiast agresywnych 30 s?',
          a: 'B1-B2: Zbyt szybkie podnoszenie portu przy nierozwiązanej pętli fizycznej wywołuje powtarzające się co 30 sekund burze rozgłoszeniowe. Szczegóły Senior: Choć `errdisable recovery` automatycznie przywraca usługę po chwilowych błędach przepięć, trwała pętla lub obcy most będzie odnawiać burzę w każdym cyklu. Zegar 300-sekundowy w parze z alertami syslog/telemetrii daje NOC lub automatyzacji czas na izolację awarii bez cyklicznych mikroprzerw.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja Edge BPDU Guard, Loop Guard i Errdisable Recovery',
        objectives: [
          'Bezpiecznie włączyć globalne `edge bpduguard default` oraz `loopguard default` w NX-OS',
          'Zweryfikować inspekcję wyłączeń `errdisable` i audyt zegara odzyskiwania'
        ],
        steps: [
          'Skonfiguruj `spanning-tree port type edge bpduguard default`, `spanning-tree loopguard default` oraz `errdisable recovery cause bpduguard` (`interval 300`).',
          'Sprawdź, czy `show spanning-tree summary` i `show errdisable recovery` odzwierciedlają skonfigurowaną ochronę.',
          'Udokumentuj, dlaczego `spanning-tree bpdufilter enable` na interfejsie jest zakazane w standardowych szablonach portów edge.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. nx5d2a-l2-lacp-port-channel
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-lacp-port-channel',
    {
      title: 'Узгодження LACP і формування Port-Channel в NX-OS',
      designBrief:
        'Проєктуйте відмовостійкі агрегації IEEE 802.3ad/802.1AX LACP на комутаторах Nexus 9000, розшифровуючи прапорці Actor/Partner, сумісність режимів, стани Individual (`I`) проти Suspended (`s`) і поведінку `suspend-individual` під час PXE.',
      overview:
        'У фабриках дата-центрів **Link Aggregation Control Protocol (LACP, IEEE 802.1AX)** замінює статичні групи `mode on`, щоб виявляти перехресне підключення кабелів, односторонні обриви та розбіжності сусідів ще до початку пересилання кадрів. В **Cisco NX-OS** необхідно явно увімкнути `feature lacp`, члени наслідують налаштування від батьківського `port-channel`, а інженери повинні впевнено читати прапорці **Actor/Partner**, стани `(P)` bundled, `(s)` suspended, `(I)` **Individual** і знати, коли для PXE/kickstart серверів потрібне `no lacp suspend-individual`.',
      keyConcepts: [
        {
          term: 'Режими LACP (`active`, `passive`, `on`) і пастки несумісності',
          detail: '`active` ініціює узгодження LACPDU; `passive` лише відповідає на запити; `on` вимикає LACP і примусово формує статичний EtherChannel. Поєднання `passive` + `passive` ніколи не збере групу, а `active` + `on` залишає сторону LACP призупиненою — тому потрібно задавати `channel-group <id> mode active` і на комутаторі, і в bonding сервера (`802.3ad`).'
        },
        {
          term: 'Прапорці LACPDU Actor/Partner (`SA`, `FA`, `CD`, `DEF`)',
          detail: 'У `show lacp internal` і `show lacp neighbor` кожен порт-член відстежує System ID, Key і прапорці Activity/Synchronization/Collecting/Distributing (`0x3d` / `0x3f` у нормі) для **Actor** (локального) та **Partner** (віддаленого). Якщо Partner System ID відрізняється між двома членами групи (окрім vPC), NX-OS призупиняє чужий порт `(s)`, запобігаючи split-brain петлі.'
        },
        {
          term: 'Individual (`I`) проти Suspended (`s`) та `no lacp suspend-individual`',
          detail: 'Типово NX-OS вмикає **`lacp suspend-individual`** на port-channel: якщо сервер не надсилає LACPDU (наприклад, на етапі BIOS/PXE до завантаження драйвера NIC ОС), NX-OS призупиняє порт `(s)`, не даючи йому пересилати самостійно. Додавання `no lacp suspend-individual` дозволяє одному порту перейти в автономний режим **Individual (`I`)** під час PXE — і плавно повернутися у `(P)`, щойно ОС запустить LACP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Частота LACP (`fast` 1с проти `normal` 30с) та Min-Links',
          detail: 'NX-OS підтримує `lacp rate fast` (1-секундний інтервал LACPDU, 3-секундний таймаут) на фізичних портах-членах проти типового `normal` (30 с інтервал, 90 с таймаут). Поєднання `lacp rate fast` на лінках до Linux/VMware/комутаторів прискорює виявлення програмних зависань NIC при живому носії, а `lacp min-links 2` опускає частково деградований port-channel нижче заданої ємності.'
        },
        {
          title: 'Наслідування налаштувань Port-Channel (застереження `force`)',
          detail: 'В NX-OS зміни транка/VLAN/MTU/STP слід застосовувати на `interface port-channel<id>`, щоб усі члени лишалися синхронними. Використання `channel-group <id> force mode active` копіює профіль port-channel на порт із іншими налаштуваннями під час підключення, але розбіжність швидкості/дуплексу/FEC все одно не дасть зібрати групу (`hot-standby` або `down`).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте активацію `feature lacp` (`show feature | include lacp`), вирівняйте швидкість/дуплекс/MTU/FEC на всіх членах і зʼясуйте потребу PXE-завантаження перед вимкненням `lacp suspend-individual`. Операційний ризик: застосування `no lacp suspend-individual` на **багатопортовій серверній групі**, де ОС узагалі не запускає LACP або помилково налаштована на `mode=0` (round-robin), створює два незалежні шляхи пересилання без захисту від петель або призводить до дублювання/втрати пакетів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть `checkpoint pre-lacp-chg` і вивід `show port-channel summary` перед зміною `lacp suspend-individual`, `lacp min-links` або режимів LACP. Якщо сервер втратить PXE чи синхронізацію групи під час розгортання, негайно поверніть `lacp suspend-individual` (або попередній режим на членах) чи виконайте `rollback running-config checkpoint pre-lacp-chg`.'
        }
      ],
      cliTitles: [
        'Активний LACP Port-Channel на Nexus 9300 із підтримкою PXE Individual (Simulated evidence)',
        'Аудит стану групи LACP, прапорців Actor/Partner і лічильників (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel summary` показує `Po20(SU)` (`S`=Layer 2, `U`=in use) із членами `Eth1/17(P)` та `Eth1/18(P)`; `show lacp neighbors` підтверджує однаковий Partner System ID і прапорці `Sync/Collecting/Distributing` на обох лінках, а `show lacp counters` стабільно нарощує Rx/Tx LACPDU.',
      comparisonTable: {
        title: 'Стани членів Port-Channel в NX-OS та їх діагностичне значення',
        headers: ['Прапорець у `show port-channel summary`', 'Назва стану', 'Статус пересилання', 'Першопричина / значення'],
        rows: [
          ['`(P)`', 'Up in port-channel', 'Пересилає у групі', 'Справна синхронізація Actor/Partner LACP і збіг параметрів порту'],
          ['`(I)`', 'Individual (автономний)', 'Пересилає як окремий порт', 'Задано `no lacp suspend-individual`, а сусід не шле LACPDU (наприклад, PXE)'],
          ['`(s)`', 'Suspended', 'Заблоковано (не пересилає)', 'Типове `lacp suspend-individual` без LACPDU сусіда або розбіжність партнера'],
          ['`(H)`', 'Hot-standby', 'Резерв (не пересилає)', 'Перевищує ліміт `lacp max-bundle` (наприклад, 9-й член чи пара active-standby)'],
          ['`(D)`', 'Down', 'Лінк неактивний', 'Фізичний лінк у down, відсутній SFP або admin shutdown']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Port-channel Po20 лишається в `(SD)`, а обидва члени показують `(s)` suspended під час підключення нового Linux-сервера',
          causes: [
            'Сервер перебуває на етапі інсталяції BIOS/PXE і не надсилає LACPDU, тоді як NX-OS тримає типовий `lacp suspend-individual`.',
            'У Linux налаштовано `bond0` у режимі `active-backup` (`mode=1`) або `balance-rr` (`mode=0`) замість `802.3ad` (`mode=4`).'
          ],
          resolution: [
            'Перевірте `show lacp counters interface port-channel20`, щоб підтвердити `LACPDU Rx: 0`.',
            'Для LACP-хостів із PXE налаштуйте `no lacp suspend-individual` на `port-channel20` (вимкнувши вторинний порт на час інсталяції за потреби) або переведіть Linux bond у `802.3ad` (`mode=4`).'
          ]
        },
        {
          symptom: 'Один член `Eth1/18` показує `(s)` suspended, тоді як `Eth1/17` перебуває в `(P)` у тій самій групі LACP',
          causes: [
            '`Eth1/18` помилково спачовано в інший сусідній комутатор або в інший Partner System Key/порт NIC поза потрібним bond хоста.',
            'Розбіжність швидкості/FEC або `allowed vlan` між `Eth1/18` і `port-channel20`.'
          ],
          resolution: [
            'Виконайте `show lacp neighbors interface port-channel20` і порівняйте Partner System ID та Partner Port Key між `Eth1/17` і `Eth1/18`.',
            'Запустіть `show port-channel compatibility-parameters` та `show cdp/lldp neighbors`, щоб виправити крос-пачування або вирівняти параметри інтерфейсу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому NX-OS за замовчуванням застосовує `lacp suspend-individual` на port-channel і коли потрібно налаштувати `no lacp suspend-individual`?',
          a: 'B1-B2: Призупинення портів без відповіді захищає від часткових петель і втрат пакетів при збої LACP, а `no lacp suspend-individual` потрібне для PXE-завантаження серверів до старту LACP-драйвера ОС. Деталі Senior: Із типовим `lacp suspend-individual` лінк без вхідних LACPDU переходить у `(s)` suspended. Під час встановлення ОС через PXE/kickstart прошивка NIC не розмовляє LACP — `no lacp suspend-individual` переводить порт у режим `(I)` Individual для DHCP/TFTP, а після запуску `802.3ad` в Linux/ESXi автоматично обʼєднує у `(P)`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо Switch A налаштовано як `channel-group 20 mode active`, а Switch B — як `channel-group 20 mode on`?',
          a: 'B1-B2: Група не збереться, оскільки `mode on` не надсилає жодного LACPDU, тоді як `active` чекає на узгодження LACP. Деталі Senior: Switch A чекатиме на LACPDU і переведе свої порти в `(s)` suspended (або `(I)` Individual за `no lacp suspend-individual`, що призведе до розщеплення пересилання!). Switch B примусово підніме порти у `mode on`, викликаючи асиметричний blackholing або петлі. Обидва боки мають узгоджено використовувати LACP (`active`/`passive`) або статику (`on`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як у `show lacp neighbors` довести, що порт-член підключено до не того сервера або комутатора?',
          a: 'B1-B2: Перевірте MAC-адресу Partner System ID — усі лінки в одній групі повинні звітувати абсолютно однаковий MAC партнера. Деталі Senior: Кожен LACP-сусід анонсує свій System ID шасі/NIC (`System ID` + пріоритет) та Operational Key. Якщо `Eth1/17` показує Partner System ID `0050.56xx.1111`, а `Eth1/18` — `0050.56xx.2222`, то `Eth1/18` фізично увімкнений в інший хост/комутатор, і NX-OS призупиняє його для захисту від петель.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `lacp rate fast` (1-секундний інтервал) в NX-OS задається на фізичних інтерфейсах-членах, а не на `interface port-channel`?',
          a: 'B1-B2: Таймери передачі LACP PDU є попортовими фізичними налаштуваннями протоколу, тому NX-OS задає `lacp rate fast` на Ethernet-членах. Деталі Senior: Параметр `lacp rate fast` просить сусіда надсилати LACPDU щосекунди (3-секундний таймаут) замість 30 секунд (90-секундний таймаут), виявляючи тихі програмні зависання LACP на гіпервізорі чи ОС у 30 разів швидше без очікування зникнення фізичної оптики.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Узгодження LACP, інспекція прапорців Partner і режим PXE Individual',
        objectives: [
          'Налаштувати `active` LACP port-channel із `lacp rate fast` і проаналізувати прапорці Actor/Partner',
          'Простежити операційну відмінність між `(s)` suspended і `(I)` individual при відсутності Rx LACPDU'
        ],
        steps: [
          'Увімкніть `feature lacp` і налаштуйте `port-channel20` з `Ethernet1/17-18` у режимі `mode active`.',
          'Перевірте `show port-channel summary` (`(P)`) і Partner System ID у `show lacp neighbors interface port-channel20`.',
          'Перегляньте поведінку `no lacp suspend-individual` і поясніть, як `lacp min-links 1` проти `2` змінює реакцію на частковий збій.'
        ]
      }
    },
    {
      title: 'Negocjacja LACP i formowanie Port-Channel w NX-OS',
      designBrief:
        'Projektuj odporne agregacje IEEE 802.3ad/802.1AX LACP na przełącznikach Nexus 9000, dekodując flagi Actor/Partner, zgodność trybów, stany Individual (`I`) vs Suspended (`s`) oraz zachowanie `suspend-individual` podczas PXE.',
      overview:
        'W fabrikach centrów danych **Link Aggregation Control Protocol (LACP, IEEE 802.1AX)** zastępuje statyczne wiązki `mode on`, aby wykrywać krzyżowe okablowanie, awarie jednokierunkowe i niezgodności sąsiadów przed rozpoczęciem przekazywania ramek. W **Cisco NX-OS** należy jawnie włączyć `feature lacp`, porty składowe dziedziczą ustawienia z nadrzędnego `port-channel`, a inżynierowie muszą biegle odczytywać flagi **Actor/Partner**, stany `(P)` bundled, `(s)` suspended, `(I)` **Individual** i wiedzieć, kiedy do instalacji PXE/kickstart potrzebne jest `no lacp suspend-individual`.',
      keyConcepts: [
        {
          term: 'Tryby LACP (`active`, `passive`, `on`) i pułapki niezgodności',
          detail: '`active` inicjuje negocjację LACPDU; `passive` odpowiada wyłącznie na zaczepki; `on` całkowicie wyłącza LACP i wymusza statyczny EtherChannel. Połączenie `passive` + `passive` nigdy nie zestawi wiązki, a `active` + `on` pozostawia stronę LACP zawieszoną — należy stosować `channel-group <id> mode active` po stronie przełącznika i bondingu serwera (`802.3ad`).'
        },
        {
          term: 'Flagi LACPDU Actor/Partner (`SA`, `FA`, `CD`, `DEF`)',
          detail: 'W `show lacp internal` oraz `show lacp neighbor` każdy port składowy śledzi System ID, Key i flagi Activity/Synchronization/Collecting/Distributing (`0x3d` / `0x3f` w normie) dla **Actor** (lokalnego) oraz **Partner** (zdalnego). Jeśli Partner System ID różni się między dwoma portami wiązki (poza vPC), NX-OS zawiesza niezgodny port `(s)`, zapobiegając pętli split-brain.'
        },
        {
          term: 'Individual (`I`) vs Suspended (`s`) i `no lacp suspend-individual`',
          detail: 'Domyślnie NX-OS włącza **`lacp suspend-individual`** na port-channelach: jeśli serwer nie wysyła LACPDU (np. w fazie BIOS/PXE przed startem sterownika NIC systemu), NX-OS zawiesza port `(s)` zamiast pozwalać mu działać samodzielnie. Dodanie `no lacp suspend-individual` wpuszcza jeden port w tryb **Individual (`I`)** podczas rozruchu PXE — a po starcie LACP w systemie płynnie przenosi go do `(P)`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Szybkość LACP (`fast` 1 s vs `normal` 30 s) i Min-Links',
          detail: 'NX-OS obsługuje `lacp rate fast` (1-sekundowy interwał LACPDU, 3-sekundowy timeout) na fizycznych interfejsach członkowskich wobec domyślnego `normal` (interwał 30 s, timeout 90 s). Użycie `lacp rate fast` na łączach do Linux/VMware/przełączników przyspiesza wykrycie programowego zawieszenia NIC przy aktywnej optyce, natomiast `lacp min-links 2` zamyka wiązkę przy spadku pojemności poniżej progu.'
        },
        {
          title: 'Dziedziczenie konfiguracji Port-Channel (uwaga o `force`)',
          detail: 'W NX-OS zmiany trunka/VLAN/MTU/STP należy wprowadzać na `interface port-channel<id>`, aby wszystkie porty członkowskie były spójne. Użycie `channel-group <id> force mode active` kopiuje profil port-channel na niedopasowany port podczas wdrożenia, choć niezgodność prędkości/dupleksu/FEC nadal blokuje wiązkę (`hot-standby` lub `down`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: sprawdź aktywację `feature lacp` (`show feature | include lacp`), dopasuj prędkość/dupleks/MTU/FEC na wszystkich portach i potwierdź wymagania PXE przed wyłączeniem `lacp suspend-individual`. Ryzyko operacyjne: ustawienie `no lacp suspend-individual` na **wieloportowej wiązce serwerowej**, gdzie OS nigdy nie uruchamia LACP lub używa `mode=0` (round-robin), tworzy dwie niezależne ścieżki przekazywania bez ochrony przed pętlą lub gubi/duplikuje pakiety.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-lacp-chg` oraz wynik `show port-channel summary` przed modyfikacją `lacp suspend-individual`, `lacp min-links` lub trybów LACP. Jeśli serwer utraci PXE lub synchronizację wiązki podczas wdrażania, natychmiast przywróć `lacp suspend-individual` (lub poprzedni tryb na portach) albo wykonaj `rollback running-config checkpoint pre-lacp-chg`.'
        }
      ],
      cliTitles: [
        'Aktywny LACP Port-Channel na Nexus 9300 ze wsparciem PXE Individual (Simulated evidence)',
        'Audyt stanu wiązki LACP, flag Actor/Partner i liczników (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel summary` wykazuje `Po20(SU)` (`S`=Layer 2, `U`=in use) z członkami `Eth1/17(P)` i `Eth1/18(P)`; `show lacp neighbors` potwierdza identyczny Partner System ID i flagi `Sync/Collecting/Distributing` na obu łączach, a `show lacp counters` równo zlicza pakiety Rx/Tx LACPDU.',
      comparisonTable: {
        title: 'Stany portów członkowskich Port-Channel w NX-OS i ich znaczenie',
        headers: ['Flaga w `show port-channel summary`', 'Nazwa stanu', 'Status przekazywania', 'Przyczyna / znaczenie'],
        rows: [
          ['`(P)`', 'Up in port-channel', 'Przekazuje w wiązce', 'Poprawna synchronizacja Actor/Partner LACP i zgodne parametry portu'],
          ['`(I)`', 'Individual (samodzielny)', 'Przekazuje jako pojedynczy port', 'Ustawiono `no lacp suspend-individual`, a partner nie wysyła LACPDU (np. PXE)'],
          ['`(s)`', 'Suspended', 'Zablokowany (brak ruchu)', 'Domyślne `lacp suspend-individual` bez LACPDU lub niezgodny partner'],
          ['`(H)`', 'Hot-standby', 'Rezerwowy (nie przekazuje)', 'Przekroczony limit `lacp max-bundle` (np. 9. port lub para active-standby)'],
          ['`(D)`', 'Down', 'Łącze nieaktywne', 'Awaria warstwy fizycznej, brak SFP lub shutdown administracyjny']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Port-channel Po20 pozostaje w `(SD)`, a oba porty pokazują `(s)` suspended podczas podłączania nowego serwera Linux',
          causes: [
            'Serwer znajduje się w fazie instalacji BIOS/PXE i nie wysyła LACPDU, podczas gdy NX-OS wymusza domyślne `lacp suspend-individual`.',
            'System Linux ma skonfigurowany `bond0` w trybie `active-backup` (`mode=1`) lub `balance-rr` (`mode=0`) zamiast `802.3ad` (`mode=4`).'
          ],
          resolution: [
            'Sprawdź `show lacp counters interface port-channel20`, aby potwierdzić `LACPDU Rx: 0`.',
            'Dla hostów LACP z rozruchem PXE ustaw `no lacp suspend-individual` na `port-channel20` (w razie potrzeby zamykając drugi port na czas instalacji) albo przełącz bonding Linux na `802.3ad` (`mode=4`).'
          ]
        },
        {
          symptom: 'Jeden członek `Eth1/18` ma stan `(s)` suspended, podczas gdy `Eth1/17` jest `(P)` w tej samej wiązce LACP',
          causes: [
            '`Eth1/18` został błędnie podpięty do innego przełącznika lub innego Partner System Key/portu NIC spoza docelowego bondingu.',
            'Niezgodność prędkości/FEC lub `allowed vlan` między `Eth1/18` a `port-channel20`.'
          ],
          resolution: [
            'Uruchom `show lacp neighbors interface port-channel20` i porównaj Partner System ID oraz Partner Port Key między `Eth1/17` a `Eth1/18`.',
            'Wykonaj `show port-channel compatibility-parameters` oraz `show cdp/lldp neighbors`, aby poprawić okablowanie lub wyrównać parametry portu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NX-OS domyślnie włącza `lacp suspend-individual` na port-channelach i kiedy należy użyć `no lacp suspend-individual`?',
          a: 'B1-B2: Zawieszanie nieodpowiadających portów chroni przed częściowymi pętlami i utratą pakietów przy awarii LACP, natomiast `no lacp suspend-individual` jest potrzebne do rozruchu PXE serwerów przed startem sterownika LACP systemu. Szczegóły Senior: Z domyślnym `lacp suspend-individual` łącze bez przychodzących LACPDU przechodzi w `(s)` suspended. Podczas instalacji bare-metal PXE/kickstart firmware NIC nie obsługuje LACP — `no lacp suspend-individual` dopuszcza jeden port w tryb `(I)` Individual dla DHCP/TFTP, a po uruchomieniu `802.3ad` w Linux/ESXi łączy go w `(P)`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli Switch A ma `channel-group 20 mode active`, a Switch B `channel-group 20 mode on`?',
          a: 'B1-B2: Wiązka nie powstanie, ponieważ `mode on` wysyła zero LACPDU, podczas gdy `active` oczekuje negocjacji LACP. Szczegóły Senior: Switch A czeka na LACPDU i przełącza swoje porty w `(s)` suspended (lub `(I)` Individual przy `no lacp suspend-individual`, powodując rozszczepione przekazywanie!). Switch B wymusza podniesienie portów w `mode on`, co prowadzi do asymetrycznego blackholingu lub pętli. Obie strony muszą zgodnie używać LACP (`active`/`passive`) albo trybu statycznego (`on`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak w `show lacp neighbors` udowodnić, że port członkowski jest podpięty do niewłaściwego serwera lub przełącznika?',
          a: 'B1-B2: Sprawdź adres MAC w polu Partner System ID — wszystkie łącza w jednej wiązce muszą raportować dokładnie ten sam MAC partnera. Szczegóły Senior: Każdy sąsiad LACP rozgłasza swój System ID obudowy/NIC (`System ID` + priorytet) oraz Operational Key. Jeśli `Eth1/17` pokazuje Partner System ID `0050.56xx.1111`, a `Eth1/18` wskazuje `0050.56xx.2222`, to `Eth1/18` jest podpięty do innego urządzenia i NX-OS zawiesza go w celu ochrony przed pętlą.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `lacp rate fast` (interwał 1 s) w NX-OS konfiguruje się na fizycznych interfejsach członkowskich zamiast na `interface port-channel`?',
          a: 'B1-B2: Czasy wysyłania LACP PDU są ustawieniami fizycznego protokołu per łącze, dlatego NX-OS konfiguruje `lacp rate fast` na portach Ethernet. Szczegóły Senior: Ustawienie `lacp rate fast` nakazuje partnerowi wysyłać LACPDU co 1 sekundę (timeout 3 s) zamiast co 30 sekund (timeout 90 s), wykrywając ciche zawieszenia LACP po stronie systemu lub hiperwizora 30× szybciej bez czekania na zanik nośnej optycznej.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Negocjacja LACP, inspekcja flag Partner i tryb PXE Individual',
        objectives: [
          'Skonfigurować aktywny port-channel LACP z `lacp rate fast` i zanalizować flagi Actor/Partner',
          'Zaobserwować różnicę operacyjną między `(s)` suspended a `(I)` individual przy braku Rx LACPDU'
        ],
        steps: [
          'Włącz `feature lacp` i skonfiguruj `port-channel20` z `Ethernet1/17-18` w trybie `mode active`.',
          'Sprawdź `show port-channel summary` (`(P)`) oraz Partner System ID w `show lacp neighbors interface port-channel20`.',
          'Przeanalizuj działanie `no lacp suspend-individual` i opisz, jak `lacp min-links 1` vs `2` zmienia reakcję na częściową awarię.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. nx5d2a-l2-port-channel-hashing
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-port-channel-hashing',
    {
      title: 'Хешування Port-Channel, поляризація та розподіл трафіку',
      designBrief:
        'Усувайте вузькі місця потоків-слонів і міжрівневу поляризацію лінків на port-channel Nexus 9000 за допомогою тюнінгу L2/L3/L4 `port-channel load-balance` та узгодження політик bonding в Linux/VMware.',
      overview:
        'Port-channel LACP 2×25G ніколи не дає одному TCP-потоку 50 Гбіт/с — він детерміновано розподіляє **потоки** між фізичними лінками через безстановний апаратний хеш за полями заголовка пакета. На **Cisco Nexus 9000** невдалий вибір полів хешування (наприклад, `source-dest-mac` за шлюзом маршрутизатора) або однакові початкові значення хешу на послідовних рівнях комутаторів спричиняють **поляризацію лінків**, перевантажуючи один лінк 25G на 100%, тоді як сусідній простоює.',
      keyConcepts: [
        {
          term: 'Безстановне попотокове хешування та послідовність пакетів',
          detail: 'Хешування port-channel обчислює детермінований індекс за кортежами заголовків (MAC, IP, порти L4, а також `rotate`/seed у Cloud Scale ASIC), щоб кожен пакет одного потоку йшов **тим самим фізичним лінком**, зберігаючи порядок сегментів TCP. Одиничні важкі потоки реплікації сховища чи бекапу лишаються обмеженими швидкістю одного члена групи.'
        },
        {
          term: 'Кортежі хешу L2 проти L3/L4 (`src-dst ip-l4port`)',
          detail: 'Хешування лише за `source-dest-mac` зливає **весь** маршрутизований трафік через SVI чи інтерфейс фаєрвола на один фізичний лінк, оскільки всі маршрутизовані пакети мають однакову пару MAC-адрес шлюзу. Увімкнення `port-channel load-balance src-dst ip-l4port` (типово в багатьох сучасних релізах NX-OS, перевіряйте за платформою) додає IP-адреси та порти TCP/UDP для рівномірного розподілу.'
        },
        {
          term: 'Поляризація хешу в каскадних рівнях і хостовий bonding',
          detail: 'Якщо комутатори Tier 1 і Tier 2 обчислюють абсолютно однакову функцію хешу за тими самими полями, Tier 1 відправляє лише «парні» потоки лінком A на Tier 2, де ідентичний хеш Tier 2 кладе всі ці потоки на один аплінк — залишаючи половину групи порожньою. Аналогічно в Linux `xmit_hash_policy=layer3+4` та VMware `Route based on IP hash` / LACP `src-dst-ip-tcp-udp-port` мають симетрично узгоджуватися з Nexus.'
        }
      ],
      architectureDetails: [
        {
          title: 'Узгодження режимів bonding у VMware ESXi та Linux',
          detail: 'Linux `mode=1` (`active-backup`) використовує лише одну NIC одночасно без LACP на комутаторі (`port-channel` не створюється); `mode=4` (`802.3ad`) вимагає LACP на Nexus із `xmit_hash_policy=layer3+4`. У VMware vSphere стандартний vSwitch `Route based on originating virtual port` працює на незалежних портах без LACP, тоді як `Route based on IP hash` або vDS LACP потребують узгодженого port-channel/vPC на Nexus.'
        },
        {
          title: 'Перевірка точного вибору лінка в апаратурі NX-OS',
          detail: 'NX-OS надає команду `show port-channel load-balance forwarding-path interface port-channel <id> ...`, щоб запитати **реальний розрахунок хешу в ASIC** для тестового кортежу src/dst MAC, IP і порту L4 ще до появи живого трафіку — це дає архітекторам змогу довести розподіл по портах-членах.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте `show port-channel load-balance` і наявність інкапсульованих заголовків VXLAN/GRE (`include-l4port` / `symmetric` / `resilient`) до зміни глобального режиму хешування. Операційний ризик: перемикання глобального `port-channel load-balance` на живому Nexus 9000 миттєво перерозподіляє активні потоки на інші фізичні лінки, спричиняючи короткочасне порушення порядку TCP-пакетів під час переходу.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зафіксуйте базові `show port-channel load-balance`, перекіс лічильників `show interface counters` і знімок `checkpoint pre-hash-tune` до зміни алгоритмів хешування. Якщо поляризація посилиться або виникне перекіс внутрішніх потоків VXLAN, негайно поверніть попередню команду `port-channel load-balance src-dst ...` або виконайте `rollback running-config checkpoint pre-hash-tune`.'
        }
      ],
      cliTitles: [
        'Симетричне L3/L4-хешування та усунення поляризації на Nexus 9300 (Simulated evidence)',
        'Перевірка глобальної політики хешування, перекосу лінків і шляху ASIC для потоку (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel load-balance` показує `Non-IP: src-dst mac` і `IPv4: src-dst ip-l4port`, `show port-channel traffic` підтверджує збалансований відсоток Tx/Rx на `Eth1/17` і `Eth1/18` на різних 5-tuple потоках, а `forwarding-path` детерміновано розкладає тестові потоки на різні порти-члени.',
      comparisonTable: {
        title: 'Вимоги режимів NIC Teaming / Bonding хостів до Port-Channel Nexus 9000',
        headers: ['Режим Bonding / Teaming хоста', 'Конфігурація комутатора Nexus', 'Охоплення хешу / розподілу', 'Ключове застереження'],
        rows: [
          ['Linux `mode=4` (`802.3ad`)', 'LACP `mode active` + vPC/Port-Channel', 'L2/L3/L4 (рекомендовано `layer3+4`)', 'Типовий Linux `layer2` ігнорує IP/порти за шлюзом'],
          ['Linux `mode=1` (`active-backup`)', 'Незалежні порти (БЕЗ port-channel)', 'Лише активна NIC (резерв failover)', 'Привʼязка `mode=1` у port-channel ламає Rx/Tx'],
          ['VMware vDS LACP (Enhanced)', 'LACP `mode active` + vPC/Port-Channel', 'Налаштовується до L3/L4 5-tuple', 'Усі аплінки LAG мусять мати однакову швидкість/VLAN'],
          ['VMware Standard vSwitch `Orig Port`', 'Незалежні порти (БЕЗ port-channel)', 'Статична привʼязка VM до vmnic', 'Простіша експлуатація; vPC не потрібен, 1 VM обмежена 1 NIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Port-channel Po20 показує завантаження Tx 92% на Ethernet1/17 і лише 4% на Ethernet1/18 за сотень клієнтських сесій',
          causes: [
            'Глобальний хеш налаштований на `src-dst mac`, тоді як усі потоки проходять через один маршрутизатор SVI чи MAC фаєрвола.',
            'Усі потоки мають однакові L3/L4 кортежі (наприклад, єдиний інкапсульований тунель GRE/IPsec або один TCP-сокет NFSv3).'
          ],
          resolution: [
            'Виконайте `show port-channel load-balance` і `show port-channel traffic` для підтвердження режиму хешування та перекосу байтів по членах.',
            'Перемкніть глобальний хеш на `port-channel load-balance src-dst ip-l4port` (або увімкніть багатопотокові NFSv4.1 nconnect / SMB Multichannel для одиничних потоків-слонів).'
          ]
        },
        {
          symptom: '50% втрат пакетів і періодичний MAC flapping, коли Linux-сервер працює в `mode=1` (`active-backup`) на активному/статичному port-channel',
          causes: [
            'Комутатор очікує, що обидва лінки статичного `mode on` port-channel приймають/передають захешований зворотний трафік, а Linux `mode=1` відкидає кадри на пасивному slave-інтерфейсі.',
            'Змішання комутаторного `mode on` із хостовим `active-backup` створює односторонній blackholing повернення.'
          ],
          resolution: [
            'Видаліть `channel-group` на обох портах комутатора для Linux `mode=1` (`active-backup`), залишивши незалежні access/trunk порти.',
            'Або переведіть Linux bonding у `mode=4` (`802.3ad`, `xmit_hash_policy=layer3+4`) під Nexus LACP `mode active`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому зміна `port-channel load-balance` із `src-dst mac` на `src-dst ip-l4port` усуває перекіс за шлюзом за замовчуванням?',
          a: 'B1-B2: Трафік через маршрутизатор чи фаєрвол має однакову MAC-адресу шлюзу, тому MAC-хешування кладе всі потоки на один лінк. Деталі Senior: Між серверною стійкою та висхідним SVI маршрутизатора або фаєрвола тисячі клієнтських сесій використовують одну й ту саму пару source/destination MAC. Додавання кортежів L3 IP та L4 TCP/UDP портів (`src-dst ip-l4port`) повертає ентропію між усіма лінками групи.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке поляризація хешу port-channel і як Nexus 9000 усуває її між двома каскадними рівнями комутаторів L2?',
          a: 'B1-B2: Поляризація виникає, коли два послідовні комутатори рахують однаковий хеш, через що другий комутатор зливає всі вхідні потоки в половину своїх аплінків. Деталі Senior: Коли Switch A направляє на Link 1 лише «парні» результати хешу, Switch B отримує на вхід лише парні хеші; якщо Switch B застосовує ідентичну формулу та seed, усі потоки падають в одну вихідну корзину Switch B. Комутатори Nexus Cloud Scale застосовують різні зсуви хешу (`rotate`) або відмінні вагові коефіцієнти, щоб розірвати кореляцію.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому НІКОЛИ не можна налаштовувати port-channel (`mode on`) на комутаторі проти Linux `mode=1` (`active-backup`)?',
          a: 'B1-B2: Комутатор захешує частину зворотних пакетів на резервну NIC Linux, яка відкине весь вхідний трафік на пасивному інтерфейсі. Деталі Senior: У Linux `mode=1` активна лише одна NIC, тоді як резервна ігнорує вхідні кадри. Якщо Nexus працює в статичному `mode on` port-channel, половина зворотних потоків хешується на пасивний slave і тихо губиться. Для `mode=1` потрібні незалежні порти, або ж `mode=4` + `channel-group mode active`.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо LACP port-channel 2×25G несе один потік реплікації сховища на 25 Гбіт/с, чому неможливо отримати 50 Гбіт/с на цьому одному сокеті?',
          a: 'B1-B2: LACP хешує за потоками, щоб усі пакети одного TCP-сокета йшли одним кабелем і не приходили не по порядку. Деталі Senior: Апаратне хешування EtherChannel навмисно привʼязує один 5-tuple потік до одного вихідного лінка задля збереження порядку пакетів. Масштабування понад 25 Гбіт/с потребує кількох паралельних TCP-сокетів (як-от SMB Multichannel, NFS `nconnect` або сесії iSCSI MPIO) чи переходу на лінки 100G.',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка хешування ASIC Port-Channel і боротьба з поляризацією',
        objectives: [
          'Перевірити глобальні налаштування `port-channel load-balance` і протестувати вибір шляху в ASIC для різних 5-tuple потоків',
          'Звірити правильне поєднання режимів тимінгу Linux/VMware з топологіями port-channel Nexus'
        ],
        steps: [
          'Перевірте `show port-channel load-balance` на Nexus 9300 і налаштуйте `src-dst ip-l4port`.',
          'Запустіть `show port-channel load-balance forwarding-path interface port-channel20 ...` із 4 різними `l4-src-port` і переконайтеся, що лінки чергуються.',
          'Порівняйте `show port-channel traffic` і задокументуйте, чому один TCP-потік iperf займає лише один порт-член.'
        ]
      }
    },
    {
      title: 'Haszowanie Port-Channel, polaryzacja i rozkład ruchu',
      designBrief:
        'Eliminuj wąskie gardła przepływów typu elephant i wielowarstwową polaryzację łączy na port-channelach Nexus 9000 poprzez strojenie L2/L3/L4 `port-channel load-balance` i dopasowanie trybów bondingu Linux/VMware.',
      overview:
        'Port-channel LACP 2×25G nigdy nie zapewni pojedynczemu przepływowi TCP 50 Gb/s — rozkłada on deterministycznie **przepływy** pomiędzy łącza składowe za pomocą bezstanowego sprzętowego skrótu pól nagłówka. Na **Cisco Nexus 9000** słaby dobór pól haszujących (np. `source-dest-mac` za bramą routera) lub identyczne ziarno skrótu na kolejnych warstwach przełączników wywołuje **polaryzację łączy**, wysycając jeden port 25G w 100%, podczas gdy drugi pozostaje bezczynny.',
      keyConcepts: [
        {
          term: 'Bezstanowe haszowanie per przepływ i kolejność pakietów',
          detail: 'Haszowanie port-channel oblicza deterministyczny indeks modulo z krotek nagłówka (MAC, IP, porty L4 oraz `rotate`/ziarno w Cloud Scale ASIC), aby każdy pakiet danego przepływu trafiał na **to samo łącze fizyczne**, zachowując kolejność segmentów TCP. Pojedyncze ciężkie przepływy replikacji storage lub backupu pozostają ograniczone przepustowością jednego łącza.'
        },
        {
          term: 'Krotki hasza L2 vs L3/L4 (`src-dst ip-l4port`)',
          detail: 'Haszowanie wyłącznie po `source-dest-mac` kieruje **cały** ruch trasowany przez SVI lub interfejs firewalla na jedno łącze składowe, ponieważ wszystkie pakiety trasowane współdzielą tę samą parę MAC bramy. Włączenie `port-channel load-balance src-dst ip-l4port` (domyślne w wielu nowszych wydaniach NX-OS, zweryfikuj per platforma) włącza adresy IP i porty TCP/UDP dla równego rozkładu.'
        },
        {
          term: 'Polaryzacja skrótu w warstwach kaskadowych i bonding hosta',
          detail: 'Jeśli przełączniki Tier 1 i Tier 2 wyliczają identyczną funkcję skrótu z tych samych pól, Tier 1 wysyła wyłącznie parzyste skróty łączem A do Tier 2, gdzie identyczny skrót Tier 2 mapuje je wszystkie na jeden uplink — głodząc połowę wiązki. Podobnie w Linux `xmit_hash_policy=layer3+4` oraz VMware `Route based on IP hash` / LACP `src-dst-ip-tcp-udp-port` muszą odpowiadać konfiguracji Nexusa.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dopasowanie trybów bondingu VMware ESXi i Linux',
          detail: 'Linux `mode=1` (`active-backup`) korzysta naraz tylko z jednej karty NIC bez LACP na przełączniku (bez `port-channel`); `mode=4` (`802.3ad`) wymaga LACP na Nexusie z `xmit_hash_policy=layer3+4`. W VMware vSphere standardowy vSwitch `Route based on originating virtual port` działa na osobnych portach bez LACP, natomiast `Route based on IP hash` lub vDS LACP wymagają dopasowanego port-channelu/vPC na Nexusie.'
        },
        {
          title: 'Testowanie dokładnego wyboru łącza w sprzęcie NX-OS',
          detail: 'NX-OS udostępnia polecenie `show port-channel load-balance forwarding-path interface port-channel <id> ...` do zapytania **rzeczywistego obliczenia skrótu w ASIC** dla syntetycznej krotki src/dst MAC, IP i portu L4 zanim ruch pojawi się w sieci — pozwalając architektom dowieść dywersyfikacji na portach składowych.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: sprawdź `show port-channel load-balance` oraz obecność nagłówków VXLAN/GRE (`include-l4port` / `symmetric` / `resilient`) przed zmianą globalnego trybu haszowania. Ryzyko operacyjne: zmiana globalnego `port-channel load-balance` na produkcyjnym Nexus 9000 chwilowo przemapowuje aktywne przepływy na inne łącza fizyczne, powodując krótkotrwałe zaburzenie kolejności pakietów TCP w trakcie przełączenia.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz bazowe `show port-channel load-balance`, rozkład liczników `show interface counters` oraz `checkpoint pre-hash-tune` przed zmianą algorytmów haszowania. Jeśli polaryzacja się pogorszy lub wystąpi asymetria przepływów wewnętrznych VXLAN, natychmiast przywróć poprzednie polecenie `port-channel load-balance src-dst ...` albo uruchom `rollback running-config checkpoint pre-hash-tune`.'
        }
      ],
      cliTitles: [
        'Symetryczne haszowanie L3/L4 i unikanie polaryzacji na Nexus 9300 (Simulated evidence)',
        'Weryfikacja globalnej polityki haszowania, obciążenia łączy i ścieżki ASIC dla przepływu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel load-balance` raportuje `Non-IP: src-dst mac` oraz `IPv4: src-dst ip-l4port`, `show port-channel traffic` potwierdza zrównoważony procent Tx/Rx na `Eth1/17` i `Eth1/18` dla zróżnicowanych przepływów 5-tuple, a `forwarding-path` deterministycznie kieruje przepływy testowe na różne porty składowe.',
      comparisonTable: {
        title: 'Wymagania trybów NIC Teaming / Bonding hosta wobec Port-Channel Nexus 9000',
        headers: ['Tryb Bonding / Teaming hosta', 'Konfiguracja przełącznika Nexus', 'Zakres skrótu / rozkładu', 'Kluczowe zastrzeżenie'],
        rows: [
          ['Linux `mode=4` (`802.3ad`)', 'LACP `mode active` + vPC/Port-Channel', 'L2/L3/L4 (zalecane `layer3+4`)', 'Domyślny Linux `layer2` ignoruje IP/porty za bramą'],
          ['Linux `mode=1` (`active-backup`)', 'Niezależne porty (BEZ port-channel)', 'Tylko aktywna NIC (zapas failover)', 'Podpięcie `mode=1` pod port-channel psuje Rx/Tx'],
          ['VMware vDS LACP (Enhanced)', 'LACP `mode active` + vPC/Port-Channel', 'Konfigurowalne do L3/L4 5-tuple', 'Wszystkie uplinki LAG muszą mieć tę samą prędkość/VLAN'],
          ['VMware Standard vSwitch `Orig Port`', 'Niezależne porty (BEZ port-channel)', 'Statyczne przypięcie VM do vmnic', 'Prostsza obsługa; bez vPC, 1 VM ograniczona do 1 NIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Port-channel Po20 wykazuje 92% obciążenia Tx na Ethernet1/17 i zaledwie 4% na Ethernet1/18 przy setkach sesji klienckich',
          causes: [
            'Globalny skrót ustawiono na `src-dst mac`, podczas gdy wszystkie przepływy przechodzą przez jedno SVI routera lub MAC firewalla.',
            'Wszystkie przepływy dzielą te same krotki L3/L4 (np. jeden enkapsulowany tunel GRE/IPsec lub jedno gniazdo TCP NFSv3).'
          ],
          resolution: [
            'Uruchom `show port-channel load-balance` oraz `show port-channel traffic`, aby potwierdzić tryb haszowania i rozbieżność bajtów.',
            'Zmień globalny skrót na `port-channel load-balance src-dst ip-l4port` (lub włącz wielosesyjne NFSv4.1 nconnect / SMB Multichannel dla pojedynczych przepływów typu elephant).'
          ]
        },
        {
          symptom: '50% utraty pakietów i okresowy MAC flapping, gdy serwer Linux działa w `mode=1` (`active-backup`) na aktywnym/statycznym port-channelu',
          causes: [
            'Przełącznik oczekuje, że oba łącza w statycznym `mode on` port-channelu odbierają/wysyłają zhaszowany ruch powrotny, a Linux `mode=1` odrzuca ramki na pasywnym interfejsie slave.',
            'Połączenie `mode on` na przełączniku z `active-backup` na hoście powoduje jednostronny blackholing ruchu powrotnego.'
          ],
          resolution: [
            'Usuń `channel-group` z obu portów przełącznika przy użyciu Linux `mode=1` (`active-backup`), zostawiając niezależne porty access/trunk.',
            'Alternatywnie przełącz bonding Linux na `mode=4` (`802.3ad`, `xmit_hash_policy=layer3+4`) zgodnie z Nexus LACP `mode active`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zmiana `port-channel load-balance` z `src-dst mac` na `src-dst ip-l4port` usuwa asymetrię obciążenia za bramą domyślną?',
          a: 'B1-B2: Ruch przechodzący przez router lub firewall używa tego samego adresu MAC bramy, więc haszowanie po MAC wrzuca wszystkie przepływy na jedno łącze. Szczegóły Senior: Między szafą serwerową a nadrzędnym SVI routera lub firewalla tysiące sesji klienckich współdzielą identyczną parę źródłowego i docelowego MAC. Uwzględnienie krotek L3 IP oraz portów L4 TCP/UDP (`src-dst ip-l4port`) przywraca entropię między wszystkimi portami wiązki.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest polaryzacja haszowania port-channel i jak Nexus 9000 ogranicza ją między dwiema kaskadowymi warstwami przełączników L2?',
          a: 'B1-B2: Polaryzacja zachodzi, gdy dwa kolejne przełączniki stosują identyczną matematykę skrótu, przez co drugi przełącznik kieruje wszystkie przychodzące przepływy na połowę uplinków. Szczegóły Senior: Gdy Switch A kieruje na Link 1 wyłącznie parzyste wyniki skrótu, Switch B otrzymuje na tym porcie wyłącznie parzyste skróty; jeśli Switch B liczy tę samą funkcję z tym samym ziarnem, wszystkie przepływy trafiają w ten sam koszyk wyjściowy Switch B. Przełączniki Nexus Cloud Scale stosują różne przesunięcia skrótu (`rotate`) lub wagi krotek w celu zerwania korelacji.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego NIGDY nie wolno konfigurować port-channelu (`mode on`) wobec bondingu Linux `mode=1` (`active-backup`)?',
          a: 'B1-B2: Przełącznik skieruje część pakietów powrotnych na zapasową kartę NIC Linuxa, która odrzuca cały ruch przychodzący na pasywnym interfejsie. Szczegóły Senior: W trybie Linux `mode=1` tylko jedna karta NIC jest aktywna, a zapasowa ignoruje ramki wejściowe. Gdy Nexus działa w statycznym `mode on` port-channel, połowa przepływów powrotnych trafia na pasywny slave i znika po cichu. Dla `mode=1` używaj niezależnych portów lub przejdź na `mode=4` + `channel-group mode active`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli LACP port-channel 2×25G przenosi pojedynczy strumień replikacji storage 25 Gb/s, dlaczego nie osiągnie 50 Gb/s na tym jednym gnieździe?',
          a: 'B1-B2: LACP haszuje per przepływ, więc wszystkie pakiety pojedynczego gniazda TCP pozostają na jednym kablu, aby uniknąć zmiany kolejności. Szczegóły Senior: Sprzętowe haszowanie EtherChannel celowo przypisuje jedną krotkę 5-tuple do jednego łącza wyjściowego, gwarantując sekwencyjne dostarczanie pakietów. Przekroczenie 25 Gb/s wymaga wielu równoległych gniazd TCP (np. SMB Multichannel, NFS `nconnect` lub sesje iSCSI MPIO) albo przejścia na łącza 100G.',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja haszowania ASIC Port-Channel i mitygacja polaryzacji',
        objectives: [
          'Sprawdzić globalne ustawienia `port-channel load-balance` oraz przetestować wybór ścieżki ASIC dla różnych przepływów 5-tuple',
          'Zweryfikować poprawne parowanie trybów teamingu Linux/VMware z topologiami port-channel Nexus'
        ],
        steps: [
          'Sprawdź `show port-channel load-balance` na Nexus 9300 i skonfiguruj `src-dst ip-l4port`.',
          'Uruchom `show port-channel load-balance forwarding-path interface port-channel20 ...` z 4 różnymi `l4-src-port`, potwierdzając naprzemienne użycie łączy.',
          'Porównaj `show port-channel traffic` i udokumentuj, dlaczego pojedynczy strumień TCP iperf wykorzystuje tylko jeden port członkowski.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. nx5d2a-l2-mac-learning-movement
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-mac-learning-movement',
    {
      title: 'Вивчення MAC, старіння, переміщення та флудинг в NX-OS',
      designBrief:
        'Діагностуйте флапи таблиці MAC Layer 2, асиметричні розбіжності таймерів ARP/MAC, шторми невідомого юнікасту (unknown-unicast flooding) і апаратні ліміти навчання MAC на комутаторах Cisco Nexus 9000.',
      overview:
        'Кожен міст Layer 2 пересилає кадри на основі своєї апаратної **таблиці MAC-адрес (CAM/L2FM)**. На **Cisco Nexus 9000** розуміння того, як процес `l2fm` вивчає адреси, тримає їх (типово `1800` секунд проти `300` секунд у Catalyst!), виявляє швидке **переміщення MAC** і обробляє **unknown unicast**, **broadcast** та **multicast (BUM)** флудинг, є критично важливим — особливо тому, що довший 30-хвилинний таймер MAC у NX-OS при розбіжності з ARP може спричиняти неочікуваний **юнікастний флудинг**.',
      keyConcepts: [
        {
          term: 'Старіння MAC (1800с в NX-OS) проти асиметрії таймауту ARP',
          detail: 'У Cisco NX-OS типово діє **`mac address-table aging-time 1800`** секунд (30 хвилин), тоді як в IOS/IOS-XE — 300 с, а типовий `ip arp timeout` в NX-OS становить `1500` секунд (25 хвилин). Якщо ARP-кеш зовнішнього маршрутизатора (`14400с` типово на IOS-XE) переживає старіння MAC на Nexus (`1800с`) при асиметричній маршрутизації, маршрутизатор не повторює ARP і шле юнікастні пакети на витертий MAC — викликаючи постійний **unknown unicast flooding** на весь VLAN.'
        },
        {
          term: 'Виявлення переміщення MAC (`L2FM-4-L2FM_MAC_MOVE`)',
          detail: 'Коли та сама вихідна MAC-адреса зʼявляється на двох різних інтерфейсах за мілісекунди, NX-OS логує `%L2FM-4-L2FM_MAC_MOVE`. Легітимні поодинокі переміщення трапляються під час VMware vMotion чи перемикання фаєрвола active-standby (через gratuitous ARP); часте циклічне перескакування між двома портами вказує на **петлю бриджингу**, помилковий режим VMware `Route based on IP hash` без port-channel або дублікати віртуальних MAC.'
        },
        {
          term: 'Unknown Unicast Flooding та захист Storm-Control',
          detail: 'Отримавши кадр із невідомою адресою призначення unicast, комутатор розсилає його на всі активні порти цього VLAN. Окрім `storm-control broadcast` і `multicast`, NX-OS підтримує `storm-control unicast level` на портах доступу та телеметрію `mac address-table notification mac-move` для вчасного виявлення прихованих петель чи юнікастного флудингу до переповнення буферів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Синхронізація апаратної таблиці L2FM у vPC та автономних комутаторах',
          detail: 'На автономних комутаторах Nexus вивчення MAC відбувається в конвеєрах Cloud Scale ASIC і асинхронно оновлює програмну таблицю `l2fm`. У парах vPC служба `cfs` (Cisco Fabric Services) розсилає оновлення MAC через vPC peer-link, щоб обидва вузли однаково знали локальні й віддалені адреси; узгодження `arp timeout` <= `mac aging-time` запобігає флудингу до мовчазних хостів.'
        },
        {
          title: 'Port-Security на MAC проти локалізації петель переміщення',
          detail: 'На відміну від кампусних портів із 802.1X/MAB та `max-mac 1`, транки гіпервізорів у ЦОД містять десятки й сотні динамічних MAC віртуальних машин. Замість жорстких лімітів `port-security maximum`, що ламають vMotion, інженери ЦОД покладаються на `mac address-table notification mac-move`, STP BPDU Guard і пороги `storm-control`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: перевірте таймаути ARP на висхідних маршрутизаторах (`show ip arp` / `ip arp timeout`) і профілі мовчазних вузлів (балансувальники навантаження, резервні NIC), перш ніж зменшувати `mac address-table aging-time` нижче `1800` секунд. Операційний ризик: занадто жорсткий `storm-control unicast` на транку під час асиметричного флудингу або тісний `port-security` на порту гіпервізора відкине легітимний виробничий трафік VM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-mac-tuning` і збережіть базовий `show mac address-table count` перед корекцією старіння MAC або політик storm-control. У разі небажаного юнікастного флудингу чи хибних дропів поверніть `mac address-table aging-time 1800` (типово) або вилучіть зайві обмеження storm-control, чи виконайте `rollback running-config checkpoint pre-mac-tuning`.'
        }
      ],
      cliTitles: [
        'Узгодження старіння MAC, сповіщення Mac-Move і Storm Control в NX-OS (Simulated evidence)',
        'Аудит таблиці MAC, логів Mac-Move і лічильників флудингу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table count` показує динамічні записи MAC у межах ємності апаратури, `show mac address-table notification mac-move` увімкнено (`Notifications enabled: TRUE`), а `show logging logfile` не містить циклічних флапів `L2FM_MAC_MOVE`.',
      troubleshooting: [
        {
          symptom: 'Безперервні попередження `%L2FM-4-L2FM_MAC_MOVE` у syslog щосекунди між Ethernet1/15 і Ethernet1/16',
          causes: [
            'Підключений хост ESXi використовує `Route based on IP hash` або Linux `balance-alb`/`balance-rr` на двох необʼєднаних портах (`Eth1/15` та `Eth1/16` без port-channel).',
            'Невиявлена петля L2 нижче (наприклад, некерований комутатор або віртуальний міст у гостьовій VM, що зʼєднує два аплінки).'
          ],
          resolution: [
            'Виконайте `show mac address-table address <mac>` і `show logging logfile | include L2FM_MAC_MOVE`, щоб визначити OUI проблемної MAC-адреси й точні порти.',
            'Налаштуйте LACP `channel-group`, якщо хост використовує агрегацію, або переведіть ESXi на `Route based on originating virtual port` / негайно вимкніть зациклений порт.'
          ]
        },
        {
          symptom: 'Усі хости у VLAN 200 отримують тривалий потік юнікаст-трафіку, призначеного для мовчазного резервного сервера',
          causes: [
            'Висхідний маршрутизатор чи фаєрвол тримає довгий запис ARP (`14400с` типово на IOS-XE) для резервного сервера, тоді як Nexus витер запис MAC через `1800с`.',
            'Оскільки маршрутизатор не повторює ARP, кожен вхідний пакет до цього MAC стає unknown unicast і заливає весь VLAN 200.'
          ],
          resolution: [
            'Переконайтеся, що `show mac address-table address <server-mac>` порожній на Nexus, тоді як `show ip arp <server-ip>` досі кешований на шлюзі L3.',
            'Вирівняйте `ip arp timeout` на L3 SVI/шлюзі суворо меншим за `mac address-table aging-time` (наприклад, `1500с` проти `1800с` або `300с` проти `600с`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco рекомендує тримати `ip arp timeout` на L3-шлюзі коротшим, ніж `mac address-table aging-time` на Layer 2?',
          a: 'B1-B2: Якщо комутатор забуде MAC-адресу раніше, ніж маршрутизатор забуде ARP-відповідність IP-to-MAC, маршрутизатор слатиме пакети, які комутатор змушений флудити на всі порти VLAN. Деталі Senior: На IOS-XE типовий ARP timeout становить 4 години (`14400` с) при старінні MAC `300` с; на NX-OS старіння MAC збільшено до `1800` с, а ARP timeout становить `1500` с саме для уникнення цієї пастки. Коли мовчазний резервний пристрій простоює 30 хвилин, ARP <= MAC змушує шлюз оновити ARP і CAM замість юнікастного флудингу.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка найпоширеніша причина частих флапів `L2FM_MAC_MOVE` на двох портах доступу чи транках до одного гіпервізора?',
          a: 'B1-B2: Гіпервізор балансує свої MAC-адреси або передає кадри через два порти, які комутатор вважає різними необʼєднаними інтерфейсами. Деталі Senior: Типові причини — увімкнення VMware `Route based on IP hash` чи Linux `mode=0`/`mode=6` (`balance-alb`) без LACP/статичного port-channel на Nexus або мостування двох NIC усередині гостьової VM. Комутатор бачить постійне перестрибування одного source MAC між `Eth1/15` і `Eth1/16`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в NX-OS типовий час старіння MAC дорівнює `1800` секунд замість `300` секунд, як на Catalyst?',
          a: 'B1-B2: У дата-центрах поширений асиметричний трафік і резервні вузли, які потребують довшого утримання в CAM для уникнення флудингу невідомого юнікасту. Деталі Senior: У кластерах серверів та HA-парах фаєрволів пасивні вузли або зворотні шляхи можуть мовчати хвилинами; 1800 секунд (30 хвилин) у парі з 1500-секундним ARP-таймаутом NX-OS різко зменшують флудинг без вичерпання великих апаратних таблиць MAC Nexus 9000.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як допомагає `storm-control unicast` у ЦОД і чому його поріг має бути вищим, ніж для `broadcast`?',
          a: 'B1-B2: `storm-control unicast` обмежує шторми unknown-unicast флудингу, але оскільки легітимні сплески флудингу можуть бути більшими, йому потрібен запас у відсотках. Деталі Senior: В NX-OS `storm-control unicast` діє саме на **unknown unicast** (DLF) кадри, а не на відомий юнікаст. Налаштування `broadcast` близько `0.5%–1%` і `unicast` близько `5%` захищає буфери листа при асиметричному флудингу або переповненні таблиці MAC без шкоди для звичайного трафіку.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Узгодження старіння MAC, телеметрія Mac-Move та аудит флудингу',
        objectives: [
          'Увімкнути `mac address-table notification mac-move` та перевірити динамічні лічильники MAC в NX-OS',
          'Перевірити узгодження `ip arp timeout` і `mac address-table aging-time` для запобігання асиметричному флудингу'
        ],
        steps: [
          'Перевірте типовий `show mac address-table aging-time` (`1800` с) і ввімкніть `mac address-table notification mac-move`.',
          'Перевірте `ip arp timeout 1500` на `interface Vlan200` і задокументуйте, що станеться, якщо зовнішній маршрутизатор має ARP timeout `14400` с.',
          'Перегляньте `show mac address-table count` та `show interface counters storm-control`.'
        ]
      }
    },
    {
      title: 'Uczenie MAC, starzenie, migracja i zalewanie w NX-OS',
      designBrief:
        'Diagnozuj niestabilność tablicy MAC Layer 2, asymetryczne rozbieżności zegarów ARP/MAC, burze zalewania unknown-unicast oraz sprzętowe limity uczenia MAC na przełącznikach Cisco Nexus 9000.',
      overview:
        'Każdy most Layer 2 przekazuje ramki na podstawie sprzętowej **tablicy adresów MAC (CAM/L2FM)**. Na **Cisco Nexus 9000** zrozumienie, jak proces `l2fm` uczy się adresów, przetrzymuje je (domyślnie `1800` sekund wobec `300` sekund w Catalyst!), wykrywa szybkie **przenoszenie MAC** i obsługuje zalewanie **unknown unicast**, **broadcast** oraz **multicast (BUM)**, jest kluczowe — szczególnie dlatego, że dłuższy 30-minutowy zegar MAC w NX-OS przy rozbieżności z ARP wywołuje niespodziewane **zalewanie unicastowe**.',
      keyConcepts: [
        {
          term: 'Starzenie MAC (1800 s w NX-OS) vs asymetria limitu ARP',
          detail: 'Cisco NX-OS domyślnie stosuje **`mac address-table aging-time 1800`** sekund (30 minut), podczas gdy IOS/IOS-XE używa 300 s, a domyślny `ip arp timeout` w NX-OS to `1500` sekund (25 minut). Jeśli bufor ARP nadrzędnego routera (`14400 s` domyślnie w IOS-XE) przeżyje wygaśnięcie wpisu MAC na Nexusie (`1800 s`) przy asymetrycznym routingu, router pomija ARP i wysyła pakiety na zapomniany MAC — wywołując ciągłe **zalewanie unknown unicast** w całym VLAN.'
        },
        {
          term: 'Wykrywanie migracji MAC (`L2FM-4-L2FM_MAC_MOVE`)',
          detail: 'Gdy ten sam źródłowy adres MAC pojawia się na dwóch różnych interfejsach w odstępie milisekund, NX-OS loguje `%L2FM-4-L2FM_MAC_MOVE`. Pojedyncze uprawnione migracje zdarzają się przy VMware vMotion lub przełączeniu firewalla active-standby (przez gratuitous ARP); szybkie cykliczne przeskoki między dwoma portami sygnalizują **pętlę mostkowania**, błędny tryb VMware `Route based on IP hash` bez port-channelu lub duplikaty wirtualnych MAC.'
        },
        {
          term: 'Zalewanie Unknown Unicast i ochrona Storm-Control',
          detail: 'Gdy przełącznik odbierze ramkę dla nieznanego docelowego adresu MAC unicast, rozsyła ją na wszystkie aktywne porty w tym VLAN. Poza `storm-control broadcast` i `multicast`, NX-OS wspiera `storm-control unicast level` na portach dostępowych oraz telemetrię `mac address-table notification mac-move` do wykrywania ukrytych pętli lub zalewania przed wysyceniem buforów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Synchronizacja sprzętowej tablicy L2FM w vPC i pojedynczych przełącznikach',
          detail: 'W autonomicznych przełącznikach Nexus uczenie MAC odbywa się w potokach sprzętowych Cloud Scale ASIC i asynchronicznie aktualizuje programową tablicę `l2fm`. W parach vPC usługa `cfs` (Cisco Fabric Services) rozsyła aktualizacje MAC przez vPC peer-link, aby oba węzły spójnie znały lokalne i zdalne MAC; dopasowanie `arp timeout` <= `mac aging-time` zapobiega zalewaniu wobec cichych hostów.'
        },
        {
          title: 'Port-Security na MAC vs łagodzenie pętli migracji',
          detail: 'W przeciwieństwie do kampusowych portów 802.1X/MAB z `max-mac 1`, trunki hiperwizorów w DC obsługują dziesiątki lub setki dynamicznych MAC maszyn VM. Zamiast sztywnych limitów `port-security maximum` psujących vMotion, inżynierowie DC polegają na `mac address-table notification mac-move`, STP BPDU Guard oraz progach `storm-control`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: sprawdź czasy wygasania ARP na nadrzędnych routerach (`show ip arp` / `ip arp timeout`) i obciążenia z cichymi hostami (load balancery, pasywne karty NIC) przed obniżeniem `mac address-table aging-time` poniżej `1800` sekund. Ryzyko operacyjne: zbyt agresywny `storm-control unicast` na trunku podczas asymetrycznego zalewania lub ciasny `port-security` na porcie hiperwizora odrzuci prawidłowy ruch produkcyjny VM.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wykonaj `checkpoint pre-mac-tuning` i zapisz bazowy `show mac address-table count` przed zmianą zegarów MAC lub polityk storm-control. Jeśli pojawi się zalewanie unicastowe lub fałszywe odrzucenia, przywróć `mac address-table aging-time 1800` (domyślne) albo usuń restrykcyjny wpis storm-control, lub uruchom `rollback running-config checkpoint pre-mac-tuning`.'
        }
      ],
      cliTitles: [
        'Wyrównanie starzenia MAC, powiadomienia Mac-Move i Storm Control w NX-OS (Simulated evidence)',
        'Audyt tablicy MAC, logów Mac-Move i liczników zalewania (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table count` pokazuje dynamiczne wpisy MAC w granicach pojemności sprzętowej, `show mac address-table notification mac-move` jest włączone (`Notifications enabled: TRUE`), a `show logging logfile` nie wykazuje ciągłych oscylacji `L2FM_MAC_MOVE`.',
      troubleshooting: [
        {
          symptom: 'Ciągłe ostrzeżenia `%L2FM-4-L2FM_MAC_MOVE` w syslogu skaczące co sekundę między Ethernet1/15 a Ethernet1/16',
          causes: [
            'Podłączony host ESXi używa `Route based on IP hash` lub Linux `balance-alb`/`balance-rr` na dwóch niespiętych portach (`Eth1/15` i `Eth1/16` bez port-channelu).',
            'Niewykryta pętla L2 poniżej (np. niezarządzalny przełącznik lub błędny wirtualny most w VM łączący dwa uplinki).'
          ],
          resolution: [
            'Uruchom `show mac address-table address <mac>` oraz `show logging logfile | include L2FM_MAC_MOVE`, aby zidentyfikować OUI skaczącego MAC i dokładne porty.',
            'Skonfiguruj LACP `channel-group`, jeśli host zamierza używać agregacji, albo przełącz ESXi na `Route based on originating virtual port` / natychmiast wyłącz zapętlony port.'
          ]
        },
        {
          symptom: 'Wszystkie hosty w VLAN 200 otrzymują ciągłe serie ruchu unicast kierowanego do cichego zapasowego serwera',
          causes: [
            'Nadrzędny router lub firewall przetrzymuje długi wpis ARP (`14400 s` domyślnie w IOS-XE) dla serwera standby, podczas gdy Nexus usunął wpis MAC po `1800 s`.',
            'Ponieważ router nie ponawia ARP, każdy przychodzący pakiet do tego MAC staje się ruchem unknown unicast i zalewa cały VLAN 200.'
          ],
          resolution: [
            'Zweryfikuj brak `show mac address-table address <server-mac>` na Nexusie, podczas gdy `show ip arp <server-ip>` wciąż widnieje na bramie L3.',
            'Ustaw `ip arp timeout` na SVI/bramie L3 poniżej `mac address-table aging-time` (np. `1500 s` vs `1800 s` lub `300 s` vs `600 s`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco zaleca utrzymanie `ip arp timeout` na bramie L3 krótszego niż `mac address-table aging-time` w warstwie 2?',
          a: 'B1-B2: Jeśli przełącznik zapomni adres MAC szybciej niż router zapomni odwzorowanie IP-na-MAC w ARP, router wyśle pakiety, które przełącznik musi rozesłać na wszystkie porty w VLAN. Szczegóły Senior: W IOS-XE domyślny ARP timeout wynosi 4 godziny (`14400` s) przy starzeniu MAC `300` s; w NX-OS starzenie MAC wynosi `1800` s, a ARP timeout `1500` s właśnie po to, by uniknąć tej pułapki. Gdy zapasowe urządzenie milczy przez 30 minut, ARP <= MAC zmusza bramę do odnowienia ARP i CAM zamiast zalewania.',
          difficulty: 'Senior'
        },
        {
          q: 'Co jest najczęstszą przyczyną gwałtownych skoków `L2FM_MAC_MOVE` na dwóch portach dostępowych lub trunkach do jednego hiperwizora?',
          a: 'B1-B2: Hiperwizor równoważy ruch swoich adresów MAC lub wysyła ramki przez dwa porty, które przełącznik traktuje jako osobne niezależne interfejsy. Szczegóły Senior: Klasyczne przyczyny to ustawienie VMware `Route based on IP hash` lub Linux `mode=0`/`mode=6` (`balance-alb`) bez LACP/statycznego port-channelu na Nexusie albo zmostkowanie dwóch kart NIC wewnątrz gościnnej VM. Przełącznik obserwuje wtedy ciągłe przeskakiwanie tego samego źródłowego MAC między `Eth1/15` a `Eth1/16`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego NX-OS ustawia domyślne starzenie MAC na `1800` sekund zamiast `300` sekund jak w Catalyst?',
          a: 'B1-B2: Centra danych mają ruch asymetryczny i urządzenia zapasowe wymagające dłuższego utrzymania wpisów CAM, by uniknąć zalewania unknown unicast. Szczegóły Senior: W klastrach serwerów i parach firewalli HA węzły zapasowe lub ścieżki powrotne potrafią milczeć przez wiele minut; 1800 sekund (30 minut) w połączeniu z 1500-sekundowym ARP timeoutem NX-OS znacząco redukuje zalewanie bez wyczerpywania pojemnych tablic MAC Nexus 9000.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak `storm-control unicast` pomaga w centrum danych i dlaczego jego próg powinien być wyższy niż dla `broadcast`?',
          a: 'B1-B2: `storm-control unicast` ogranicza burze zalewania unknown-unicast, ale ponieważ chwilowe fale zalewania mogą być uprawnione, potrzebuje większego zapasu procentowego. Szczegóły Senior: W NX-OS `storm-control unicast` dotyczy wyłącznie ruchu **unknown unicast** (DLF), a nie znanego ruchu unicast. Ustawienie `broadcast` na ok. `0.5%–1%` i `unicast` na ok. `5%` chroni bufory przełącznika Leaf przy asymetrycznym zalewaniu lub przepełnieniu tablicy MAC bez odrzucania normalnego ruchu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wyrównanie starzenia MAC, telemetria Mac-Move i audyt zalewania',
        objectives: [
          'Włączyć `mac address-table notification mac-move` i sprawdzić dynamiczne liczniki MAC w NX-OS',
          'Zweryfikować dopasowanie `ip arp timeout` vs `mac address-table aging-time`, aby zapobiec asymetrycznemu zalewaniu'
        ],
        steps: [
          'Sprawdź domyślne `show mac address-table aging-time` (`1800` s) i włącz `mac address-table notification mac-move`.',
          'Zweryfikuj `ip arp timeout 1500` na `interface Vlan200` i opisz skutek, gdyby zewnętrzny router miał ARP timeout `14400` s.',
          'Sprawdź `show mac address-table count` oraz `show interface counters storm-control`.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. nx5d2a-l2-tshoot-isolation
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l2-tshoot-isolation',
    {
      title: 'Ізоляція збоїв Layer 2 та міжрівневий пошук несправностей',
      designBrief:
        'Систематично локалізуйте багаторівневі збої в дата-центрі між фізичними трансиверами, групами LACP, станами STP, таблицями CAM/ARP, vSwitch гіпервізорів та HA-фаєрволами за допомогою детермінованих доказів NX-OS.',
      overview:
        'Коли команда додатків повідомляє, що «VLAN не працює» між VM, кластером фаєрволів і листом Nexus 9000, навмання шукати проблему в різних підрозділах — марна трата годин. Головні інженери ЦОД виконують **детермінований конвеєр ізоляції знизу вгору**: фізична оптика/FEC і лічильники помилок -> стан LACP/port-channel -> узгодженість 802.1Q VLAN/транка -> стан порту STP (`FWD` проти `BLK`/`*Inc`) -> таблиці MAC/ARP/SVI -> захоплення контрольної площини `ethanalyzer` і поведінка віртуальних MAC гіпервізора/фаєрвола.',
      keyConcepts: [
        {
          term: '6-рівневий конвеєр ізоляції NX-OS знизу вгору',
          detail: 'Ніколи не переходьте до ACL чи BGP, не перевіривши примітиви L1–L2: (1) `show interface` / `transceiver` / `err-disabled`; (2) `show port-channel summary` і `lacp neighbors`; (3) `show vlan id` (`active`!) та `show interface trunk`; (4) `show spanning-tree vlan <id>` і `inconsistentports`; (5) `show mac address-table` та `show ip arp`; (6) захоплення пакетів control-plane через `ethanalyzer`.'
        },
        {
          term: 'Віртуальні MAC і GARP при перемиканні HA-кластерів фаєрволів',
          detail: 'Пари фаєрволів active/standby (Palo Alto, FortiGate, ASA/FTD) ділять плаваючий **віртуальний MAC (vMAC)** або надсилають **Gratuitous ARP (GARP)** під час перемикання. Якщо лист Nexus проігнорує GARP чи триматиме старе розташування MAC на відмовленому порту через помилку port-channel або стан LACP `(s)`, трафік продовжить іти в чорну діру мертвого вузла.'
        },
        {
          term: 'Захоплення контрольної площини в NX-OS за допомогою `ethanalyzer`',
          detail: 'Вбудований в NX-OS **`ethanalyzer local interface inband`** перехоплює пакети, що доходять до CPU Nexus (ARP, LACP, STP BPDU, CDP/LLDP, HSRP), без потреби зовнішнього SPAN. Памʼятайте критичну відмінність: `ethanalyzer` бачить **трафік площини керування / CPU punt**, а не транзитні кадри даних, які комутуються в апаратному ASIC (для них потрібен SPAN/ERSPAN).'
        }
      ],
      architectureDetails: [
        {
          title: 'Доведення межі між vSwitch гіпервізора і фізичним комутатором',
          detail: 'Довести, чи відбувається втрата всередині ESXi/KVM, чи на комутаторі Nexus, можна перевіркою вхідного/вихідного `show mac address-table dynamic vlan <id>` і `show interface <intf> counters detailed`. Якщо вихідний MAC VM вивчено на листі Nexus і відповіді ARP ідуть на аплінк ESXi, несправність лежить у тегуванні портгрупи гіпервізора чи локальному фаєрволі гостьової ОС.'
        },
        {
          title: 'Перевірка апаратного пересилання (`system internal l2fwder`)',
          detail: 'У рідкісних випадках розсинхронізації ПЗ і ASIC програмний `show mac address-table` (`l2fm`) і апаратні таблиці можуть розійтися. Порівняння `show mac address-table` із `show system internal l2fwder mac` (та перевірка `show hardware internal errors`) розмежовує програмний стан відображення від реальних таблиць пересилання Cloud Scale.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова: завжди спершу виконуйте діагностичні команди лише для читання (`show ...`, обмежений `ethanalyzer ... limit-captured-frames 50`), перш ніж очищати таблиці MAC/ARP чи пересмикувати порти. Операційний ризик: запуск необмеженого `ethanalyzer` без `limit-captured-frames` або глобальне очищення `mac address-table dynamic` у пік навантаження навантажує CPU Nexus і провокує тимчасовий загальнофабричний шторм невідомого юнікасту.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Створіть `checkpoint pre-tshoot-fix` перед внесенням будь-яких виправлень (зміною `allowed vlan`, `port type` чи LACP `suspend-individual`). Перевіряйте наскрізний ARP, вивчення MAC і двосторонній ping після кожної одиничної зміни, щоб у разі погіршення миттєво відкотитися через `rollback running-config checkpoint pre-tshoot-fix`.'
        }
      ],
      cliTitles: [
        'Послідовність покрокової L1/L2-діагностики знизу вгору на Nexus 9300 (Simulated evidence)',
        'Обмежене захоплення контрольної площини (ARP/LACP/STP) через Ethanlyzer (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): 6-рівневий ланцюжок тріажу чітко локалізує збійний рівень — підтверджуючи `Po21(SU)` із членами `(P)`, активний VLAN `240`, стан STP `FWD`, а обмежений `ethanalyzer` показує, чи надходять ARP-запити/відповіді та LACPDU до площини керування Nexus.',
      comparisonTable: {
        title: 'Матриця міжрівневої локалізації збоїв L2 (Симптом -> Доказ)',
        headers: ['Спостережуваний симптом', 'Підозрюваний рівень', 'Головна команда перевірки NX-OS', 'Підтверджувальна ознака збою'],
        rows: [
          ['Порт `notconnect` або флапи CRC', 'L1 Оптика / FEC', '`show interface transceiver details` / `counters errors`', 'Низький RX dBm, розбіжність `FEC`, зростання `FCS-Err`'],
          ['Часткова група або `Po` у down', 'LACP / Port-Channel', '`show port-channel summary` / `show lacp neighbors`', 'Член у `(s)`, `(I)` або різний Partner Sys-ID'],
          ['Лінк up, трафіку у VLAN немає', 'База VLAN / Транк', '`show vlan id <x>` / `show interface <p> trunk`', 'VLAN у `suspend` або відсутній в `allowed vlan`'],
          ['Блокування після зміни топології', 'STP / Guard', '`show spanning-tree inconsistentports` / `status err-disabled`', '`*BA_Inc`, `*ROOT_Inc`, `*PVID_Inc` або `BPDU Guard`'],
          ['Односторонні дропи чи завислий failover FW', 'MAC / ARP / Гіпервізор', '`show mac address-table` / `ethanalyzer`', 'MAC відсутній/флапає або GARP не дійшов до листа']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік до VIP кластера фаєрволів зникає на 15 хвилин після HA failover, хоча лінки Nexus лишаються up/up',
          causes: [
            'Резервний фаєрвол став Active без надсилання Gratuitous ARP (або GARP загубився через ACL/хеш/призупинений порт), залишивши старе положення MAC у CAM Nexus.',
            'Порт резервного фаєрвола простояв у STP Listening/Learning (`port type normal` замість `edge`) під час перемикання лінка.'
          ],
          resolution: [
            'Перевірте `show mac address-table address <fw-vmac>`, щоб побачити, на якому порту Nexus тримає vMAC фаєрвола, і відстежте через `ethanalyzer ... "arp"` під час failover.',
            'Переконайтеся, що інтерфейси не-бриджованого L3 HA-фаєрвола мають `spanning-tree port type edge trunk` і GARP безперешкодно доходить до обох портів vPC/листа.'
          ]
        },
        {
          symptom: 'Інженер запускає `ethanalyzer`, щоб відстежити ICMP ping у L2 VLAN на Nexus 9300, і бачить нуль ICMP-пакетів попри успішний ping',
          causes: [
            'Транзитний ICMP-трафік між двома VM у VLAN 240 повністю пересилається в апаратному конвеєрі Cloud Scale ASIC і ніколи не потрапляє до CPU NX-OS.',
            '`ethanalyzer local interface inband` перехоплює виключно пакети площини керування, адресовані або спрямовані (punted) на CPU супервізора.'
          ],
          resolution: [
            'Використовуйте `ethanalyzer` виключно для відлагодження ARP, STP, LACP, CDP, HSRP та BGP/OSPF.',
            'Для інспекції апаратно комутованого транзитного трафіку L2/L3 налаштуйте локальну `monitor session` (SPAN) або ERSPAN до аналізатора пакетів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `ethanalyzer local interface inband` на Nexus 9000 показує ARP і STP BPDU, але не бачить HTTP-трафік між VM?',
          a: 'B1-B2: `ethanalyzer` бачить лише пакети, що передаються на CPU комутатора, тоді як звичайний трафік VM пересилається напряму апаратним ASIC. Деталі Senior: На комутаторах Cloud Scale `inband` підключається до черги CPU punt (ARP, LACP, STP, CDP, маршрутизація, glean/TTL-expired). Транзитні кадри, оброблені в ASIC, не торкаються CPU; для їх аналізу потрібно налаштувати SPAN або ERSPAN `monitor session`.',
          difficulty: 'Senior'
        },
        {
          q: 'У якому порядку слід діагностувати збій, коли дві VM у одному VLAN не пінгують одна одну через два листи Nexus?',
          a: 'B1-B2: Рухайтеся суворо знизу вгору: фізичні лінки/оптика, стан LACP, членство VLAN/транка, стан пересилання STP і лише потім таблиці MAC/ARP. Деталі Senior: Спершу перевірте `show interface status` і помилки/оптику; далі `show port-channel summary` (`(P)`, не `(s)` чи `(D)`); далі `show vlan id` (`active`) і `show interface trunk` (`allowed` + `forwarding`); потім `show spanning-tree vlan` / `inconsistentports`; і нарешті `show mac address-table` на обох листах та peer-link, щоб знайти, де губиться MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Як перемикання active/standby фаєрвола може викрити помилку `port type normal` на листі Nexus?',
          a: 'B1-B2: Якщо під час failover фаєрвол пересмикує інтерфейс, а порт Nexus не має `edge`, STP блокує порт на 30 секунд саме тоді, коли новий активний фаєрвол шле GARP. Деталі Senior: Коли HA-фаєрвол (у маршрутизованому режимі без бриджингу) блимає лінком або шле GARP на порту без `spanning-tree port type edge`, 30-секундна затримка Listening/Learning відкидає GARP перемикання, і комутатори продовжують слати трафік на мертвий вузол до старіння MAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Як довести команді віртуалізації, що проблема звʼязності VM криється всередині ESXi, а не на листі Nexus 9000?',
          a: 'B1-B2: Покажіть, що порт Nexus у up, LACP зібраний, VLAN дозволений і пересилається STP, а також перевірте, чи приходить MAC-адреса VM на вхідний порт листа. Деталі Senior: Наведіть `show port-channel summary` (`(P)`), `show interface trunk` (VLAN у forwarding), `show mac address-table dynamic interface po21` (чи був узагалі вивчений MAC VM на вході) та `ethanalyzer`, який фіксує вихідні ARP-запити в бік ESXi без жодної ARP-відповіді від vSwitch.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План міжрівневого тріажу L2 та межі застосування Ethanlyzer',
        objectives: [
          'Пройти 6-рівневий чекліст діагностики NX-OS для ізоляції симульованого збою між шарами VLAN, Trunk, STP, LACP і CAM',
          'Відпрацювати безпечне фільтрування `ethanalyzer` для ARP/LACP/STP без перевантаження CPU'
        ],
        steps: [
          'Виконайте 6-крокову послідовність перевірок лише для читання на багато-VLAN LACP транку з VLAN `240`.',
          'Запустіть обмежений фільтр `ethanalyzer local interface inband` для `arp or ether proto 0x8809` (`limit-captured-frames 25`) і розберіть кадри Actor/Partner або ARP.',
          'Задокументуйте, чому інспекція транзитного трафіку між VM вимагає SPAN/ERSPAN замість `ethanalyzer`.'
        ]
      }
    },
    {
      title: 'Izolacja awarii Layer 2 i wielowarstwowa diagnostyka problemów',
      designBrief:
        'Systematycznie izoluj wielowarstwowe awarie w centrum danych między transceiverami fizycznymi, wiązkami LACP, stanami STP, tablicami CAM/ARP, vSwitchami hiperwizorów i firewallami HA przy użyciu deterministycznych dowodów NX-OS.',
      overview:
        'Gdy zespół aplikacji zgłasza, że „VLAN nie działa” między maszyną VM, klastrem firewalli i przełącznikiem Nexus 9000 Leaf, zgadywanie między zespołami marnuje godziny. Główni inżynierowie centrów danych realizują **deterministyczny potok izolacji od dołu do góry**: optyka fizyczna/FEC i liczniki błędów -> stan LACP/port-channel -> spójność 802.1Q VLAN/trunk -> stan portu STP (`FWD` vs `BLK`/`*Inc`) -> tablice MAC/ARP/SVI -> przechwytywanie control-plane przez `ethanalyzer` i zachowanie wirtualnych MAC hiperwizora/firewalla.',
      keyConcepts: [
        {
          term: '6-warstwowy potok izolacji NX-OS od dołu do góry',
          detail: 'Nigdy nie przechodź do ACL lub BGP przed weryfikacją prymitywów L1–L2: (1) `show interface` / `transceiver` / `err-disabled`; (2) `show port-channel summary` i `lacp neighbors`; (3) `show vlan id` (`active`!) oraz `show interface trunk`; (4) `show spanning-tree vlan <id>` i `inconsistentports`; (5) `show mac address-table` i `show ip arp`; (6) zrzut control-plane za pomocą `ethanalyzer`.'
        },
        {
          term: 'Wirtualne adresy MAC i GARP klastrów firewalli HA',
          detail: 'Pary firewalli active/standby (Palo Alto, FortiGate, ASA/FTD) współdzielą pływający **wirtualny MAC (vMAC)** lub wysyłają **Gratuitous ARP (GARP)** po przełączeniu. Jeśli Leaf Nexus pominie GARP albo utrzyma stary adres MAC na niedziałającym porcie z powodu błędu port-channel lub zawieszonego LACP `(s)`, ruch nadal wpada w czarną dziurę martwego węzła.'
        },
        {
          term: 'Przechwytywanie płaszczyzny sterowania przez `ethanalyzer` w NX-OS',
          detail: 'Wbudowany w NX-OS **`ethanalyzer local interface inband`** przechwytuje pakiety docierające do CPU Nexusa (ARP, LACP, STP BPDU, CDP/LLDP, HSRP) bez zewnętrznego SPAN. Pamiętaj o kluczowej różnicy: `ethanalyzer` widzi **ruch płaszczyzny sterowania / kierowany do CPU**, a nie tranzytowe ramki danych przełączane sprzętowo w ASIC (te wymagają SPAN/ERSPAN).'
        }
      ],
      architectureDetails: [
        {
          title: 'Dowód granicy między vSwitchem hiperwizora a przełącznikiem fizycznym',
          detail: 'Ustalenie, czy pakiety giną wewnątrz ESXi/KVM, czy na przełączniku Nexus, opiera się na sprawdzeniu `show mac address-table dynamic vlan <id>` oraz `show interface <intf> counters detailed`. Jeśli źródłowy MAC maszyny VM jest nauczony na Nexusie i odpowiedzi ARP wychodzą w stronę uplinku ESXi, usterka leży w tagowaniu grupy portów hiperwizora lub zaporze systemu gościa.'
        },
        {
          title: 'Weryfikacja przekazywania sprzętowego (`system internal l2fwder`)',
          detail: 'W rzadkich przypadkach rozsynchronizowania oprogramowania z ASIC programowe `show mac address-table` (`l2fm`) i tablice sprzętowe mogą się rozjechać. Porównanie `show mac address-table` z `show system internal l2fwder mac` (oraz sprawdzenie `show hardware internal errors`) oddziela stan wyświetlany w warstwie programowej od rzeczywistych tablic Cloud Scale.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny: zawsze wykonuj najpierw polecenia diagnostyczne tylko do odczytu (`show ...`, ograniczony `ethanalyzer ... limit-captured-frames 50`) przed czyszczeniem tablic MAC/ARP lub restartowaniem portów. Ryzyko operacyjne: uruchomienie nieograniczonego `ethanalyzer` bez `limit-captured-frames` lub globalne wyczyszczenie `mac address-table dynamic` w szczycie obciążenia obciąża CPU Nexusa i wywołuje przejściową burzę zalewania unknown-unicast.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-tshoot-fix` przed wprowadzeniem jakichkolwiek poprawek (np. edycji `allowed vlan`, `port type` lub LACP `suspend-individual`). Weryfikuj ARP, uczenie MAC i dwukierunkowy ping po każdej pojedynczej zmianie, aby móc natychmiast wycofać ją poleceniem `rollback running-config checkpoint pre-tshoot-fix` w razie pogorszenia.'
        }
      ],
      cliTitles: [
        'Sekwencja oddolnej diagnostyki L1/L2 na Nexus 9300 (Simulated evidence)',
        'Ograniczone przechwytywanie control-plane (ARP/LACP/STP) przez Ethanlyzer (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): 6-warstwowa sekwencja triażu precyzyjnie izoluje uszkodzoną warstwę — potwierdzając `Po21(SU)` z portami `(P)`, aktywny VLAN `240`, stan STP `FWD`, a ograniczony `ethanalyzer` wykazuje, czy zapytania/odpowiedzi ARP i LACPDU docierają do płaszczyzny sterowania Nexus.',
      comparisonTable: {
        title: 'Macierz wielowarstwowej izolacji awarii L2 (Objaw -> Dowód)',
        headers: ['Obserwowany objaw', 'Podejrzana warstwa', 'Podstawowe polecenie NX-OS', 'Potwierdzający podpis usterki'],
        rows: [
          ['Port `notconnect` lub wahania CRC', 'L1 Optyka / FEC', '`show interface transceiver details` / `counters errors`', 'Niski RX dBm, niezgodność `FEC`, rosnące `FCS-Err`'],
          ['Częściowa wiązka lub `Po` down', 'LACP / Port-Channel', '`show port-channel summary` / `show lacp neighbors`', 'Członek w `(s)`, `(I)` lub inny Partner Sys-ID'],
          ['Łącze up, brak ruchu w VLAN', 'Baza VLAN / Trunk', '`show vlan id <x>` / `show interface <p> trunk`', 'VLAN `suspend` lub pominięty w `allowed vlan`'],
          ['Blokada po zmianie topologii', 'STP / Guard', '`show spanning-tree inconsistentports` / `status err-disabled`', '`*BA_Inc`, `*ROOT_Inc`, `*PVID_Inc` lub `BPDU Guard`'],
          ['Jednokierunkowe straty lub wiszący failover FW', 'MAC / ARP / Hiperwizor', '`show mac address-table` / `ethanalyzer`', 'Brak/skakanie MAC albo GARP nie dotarł do Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch do VIP klastra firewalli zanika na 15 minut po failover HA, mimo że łącza Nexus są up/up',
          causes: [
            'Zapasowy firewall stał się aktywny bez wysłania Gratuitous ARP (lub GARP odpadł na ACL/haszu/zawieszonym porcie), zostawiając stary MAC w pamięci CAM Nexusa.',
            'Port zapasowego firewalla tkwił w STP Listening/Learning (`port type normal` zamiast `edge`) podczas zmiany stanu łącza.'
          ],
          resolution: [
            'Sprawdź `show mac address-table address <fw-vmac>`, aby zobaczyć, na którym porcie Nexus trzyma vMAC firewalla, i obserwuj `ethanalyzer ... "arp"` podczas przełączenia.',
            'Upewnij się, że interfejsy nietransparentnego firewalla L3 HA mają `spanning-tree port type edge trunk` oraz że GARP dociera na oba porty vPC/Leaf.'
          ]
        },
        {
          symptom: 'Inżynier uruchamia `ethanalyzer` do śledzenia pingu ICMP w VLAN L2 na Nexus 9300 i widzi zero pakietów ICMP mimo działającego pingu',
          causes: [
            'Ruch tranzytowy ICMP między dwiema maszynami VM w VLAN 240 jest w całości obsługiwany sprzętowo w Cloud Scale ASIC i nigdy nie trafia do CPU NX-OS.',
            '`ethanalyzer local interface inband` przechwytuje wyłącznie pakiety płaszczyzny sterowania kierowane lub zrzucane (punt) do CPU kontrolera.'
          ],
          resolution: [
            'Używaj `ethanalyzer` wyłącznie do diagnostyki ARP, STP, LACP, CDP, HSRP oraz BGP/OSPF.',
            'Do analizy sprzętowo przełączanego ruchu tranzytowego L2/L3 skonfiguruj lokalną sesję `monitor session` (SPAN) lub ERSPAN do analizatora pakietów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `ethanalyzer local interface inband` na Nexus 9000 pokazuje ARP i STP BPDU, ale pomija ruch HTTP między maszynami VM?',
          a: 'B1-B2: `ethanalyzer` widzi wyłącznie pakiety trafiające do CPU przełącznika, podczas gdy zwykły ruch VM przekazuje bezpośrednio sprzętowy ASIC. Szczegóły Senior: Na przełącznikach Cloud Scale `inband` podłącza się do kolejki punt CPU (ARP, LACP, STP, CDP, routing, pakiety glean/TTL-expired). Ramki tranzytowe obsługiwane w ASIC omijają CPU; ich podgląd wymaga konfiguracji sesji SPAN lub ERSPAN `monitor session`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jakiej kolejności diagnozować awarię, gdy dwie maszyny VM w tym samym VLAN nie mogą się spingować przez dwa przełączniki Nexus Leaf?',
          a: 'B1-B2: Postępuj ściśle od dołu do góry: łącza fizyczne/optyka, stan LACP, przynależność VLAN/trunk, stan przekazywania STP i na końcu tablice MAC/ARP. Szczegóły Senior: Najpierw zweryfikuj `show interface status` i błędy/optykę; następnie `show port-channel summary` (`(P)`, nie `(s)` ani `(D)`); dalej `show vlan id` (`active`) i `show interface trunk` (`allowed` + `forwarding`); potem `show spanning-tree vlan` / `inconsistentports`; na końcu prześledź `show mac address-table` na obu przełącznikach Leaf i peer-linku, aby wskazać miejsce zaniku MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak przełączenie firewalla active/standby może obnażyć błąd `port type normal` na przełączniku Nexus Leaf?',
          a: 'B1-B2: Jeśli firewall podczas failover zresetuje interfejs, a port Nexusa nie ma `edge`, STP blokuje port na 30 sekund dokładnie wtedy, gdy nowy aktywny firewall wysyła GARP. Szczegóły Senior: Gdy firewall HA (pracujący w trybie routingu L3 bez mostkowania) przełączy stan łącza lub wyśle GARP na porcie bez `spanning-tree port type edge`, 30-sekundowe opóźnienie Listening/Learning odrzuca GARP przełączenia i przełączniki kierują ruch na martwy węzeł aż do wygaśnięcia MAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak udowodnić zespołowi wirtualizacji, że problem z łącznością VM leży wewnątrz ESXi, a nie na przełączniku Nexus 9000 Leaf?',
          a: 'B1-B2: Pokaż, że port Nexusa jest up, LACP zestawiony, VLAN dozwolony i przekazujący w STP, oraz sprawdź, czy adres MAC maszyny VM w ogóle dociera do portu przełącznika. Szczegóły Senior: Przedstaw `show port-channel summary` (`(P)`), `show interface trunk` (VLAN w forwarding), `show mac address-table dynamic interface po21` (czy MAC VM został w ogóle nauczony na wejściu) oraz `ethanalyzer` potwierdzający wychodzące zapytania ARP w stronę ESXi przy braku odpowiedzi ARP z vSwitcha.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Scenariusz wielowarstwowego triażu L2 i granice narzędzia Ethanlyzer',
        objectives: [
          'Przejść 6-warstwową listę kontrolną diagnostyki NX-OS w celu izolacji symulowanej awarii między warstwami VLAN, Trunk, STP, LACP i CAM',
          'Przećwiczyć bezpieczne filtrowanie `ethanalyzer` dla ARP/LACP/STP bez przeciążenia CPU'
        ],
        steps: [
          'Wykonaj 6-etapową sekwencję sprawdzeń tylko do odczytu na wielo-VLAN trunku LACP przenoszącym VLAN `240`.',
          'Uruchom ograniczony filtr `ethanalyzer local interface inband` dla `arp or ether proto 0x8809` (`limit-captured-frames 25`) i zidentyfikuj ramki Actor/Partner lub ARP.',
          'Udokumentuj, dlaczego inspekcja tranzytowego ruchu między VM wymaga SPAN/ERSPAN zamiast `ethanalyzer`.'
        ]
      }
    }
  );
})();
