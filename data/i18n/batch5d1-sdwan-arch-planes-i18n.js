// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Module 1 Localization (13 Topics: sdwan-arch-planes)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, JSON keys, protocol names, RFCs, IP addresses & acronyms in English.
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
    'sdwan-expert-masterclass',
    {
      name: 'Cisco Catalyst SD-WAN: експертний майстер-клас',
      summary:
        'Архітектура Cisco Catalyst SD-WAN (20.12+/17.12+) рівня Senior/Principal: розмежування 4 площин, підбір платформ, моделі розміщення, PKI, автоматизоване підключення, проходження NAT/STUN, матриці міжмережевих екранів і глибока діагностика площини керування.'
    },
    {
      name: 'Cisco Catalyst SD-WAN: kurs mistrzowski eksperta',
      summary:
        'Architektura Cisco Catalyst SD-WAN (20.12+/17.12+) na poziomie Senior/Principal: separacja 4 płaszczyzn, dobór platform, modele hostingu, PKI, automatyczne przyłączanie, przechodzenie przez NAT/STUN, macierze zapór oraz zaawansowana diagnostyka płaszczyzny sterowania.'
    }
  );

  regSub(
    'cisco',
    'sdwan-arch-planes',
    {
      name: 'Архітектура SD-WAN, площини керування, платформи та типові проєкти',
      summary:
        'Еволюція корпоративних WAN, внутрішня будова Manager/Controller/Validator, домени відмов 4 площин, моделі розміщення, cEdge проти vEdge, підбір Catalyst 8200/8300/8500/8000V, термінологія 20.12+, проєкт виробничої мережі на 50 майданчиків і мультивендорні компроміси.'
    },
    {
      name: 'Architektura SD-WAN, płaszczyzny sterowania, platformy i projekty wzorcowe',
      summary:
        'Ewolucja korporacyjnych sieci WAN, budowa wewnętrzna Manager/Controller/Validator, domeny awarii 4 płaszczyzn, modele hostingu, cEdge vs vEdge, dobór Catalyst 8200/8300/8500/8000V, terminologia 20.12+, projekt sieci produkcyjnej dla 50 lokalizacji oraz kompromisy multivendor.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-arch-evolution-vs-mpls
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-evolution-vs-mpls',
    {
      title: 'Еволюція корпоративної WAN від MPLS/DMVPN до Cisco Catalyst SD-WAN',
      designBrief:
        'Порівняйте традиційний MPLS, DMVPN Phase-3 та Cisco Catalyst SD-WAN за незалежністю від транспорту, життєвим циклом криптографічних засобів, масштабом маршрутизації, спрямуванням трафіку застосунків і сукупною вартістю володіння з урахуванням експлуатації.',
      overview:
        'Традиційні мережі **MPLS** жорстко прив’язують корпоративну маршрутизацію та гарантії SLA до єдиного оператора, тоді як **DMVPN** додає гнучкість шифрованого оверлею поверх широкосмугового доступу ціною ручного налаштування NHRP, ротації PSK/PKI для IKEv2/IPsec і жорстких покрокових політик маршрутизації. **Cisco Catalyst SD-WAN** розділяє площини керування, адміністрування, оркестрації та даних — розглядаючи MPLS, DIA broadband і 5G/LTE як взаємозамінні underlay-транспорти під централізованим PKI, автоматизованою ротацією ключів IPsec і маршрутизацією **Application-Aware Routing (AAR)** на основі SLA.',
      keyConcepts: [
        {
          term: 'Незалежність від транспорту та використання Active/Active',
          detail:
            'У застарілих схемах MPLS + резервний broadband дорогі резервні канали простоюють за плаваючими статичними маршрутами або BGP local-preference. Catalyst SD-WAN об’єднує всі транспорти одночасно в єдину **фабрику TLOC**, використовуючи вимірювання втрат, затримки та джитера через BFD для кожного тунелю, щоб динамічно спрямовувати критичний трафік активними каналами.'
        },
        {
          term: 'Централізована політика проти розбіжностей CLI',
          detail:
            'DMVPN потребує налаштування PBR, PfRv3 та ACL на кожному периферійному маршрутизаторі, що спричиняє дрейф конфігурацій на сотнях пристроїв. Catalyst SD-WAN компілює бізнес-логіку (топологію, сегментацію VPN, QoS, AAR) централізовано в Manager і доставляє узгоджені **політики OMP** через Controllers без втручання в таблиці маршрутизації underlay.'
        },
        {
          term: 'Зміщення операційних ризиків',
          detail:
            'Міграція з MPLS знижує вартість Mbps і прискорює запуск майданчиків, але переносить відповідальність за **коливання SLA інтернет-провайдерів, MTU/фрагментацію, доступність PKI контролерів та інтеграцію стека безпеки** (DIA/SASE) на команду мережевої інженерії підприємства.'
        }
      ],
      architectureDetails: [
        {
          title: 'Масштаб площини керування та збіжність маршрутизації',
          detail:
            'Маршрутизатори MPLS CE підтримують сусідство BGP лише з PE оператора; концентратори DMVPN термінують NHRP та сусідство IGP/BGP від кожного spoke-вузла. Catalyst SD-WAN виносить поширення маршрутів оверлею на резервовані **Controllers (vSmart)** під керуванням **OMP** (керівні тунелі TCP/UDP), відокремлюючи кількість філій від повнозв’язних сусідств маршрутизації та підтримуючи ієрархічні топології hub-and-spoke або часткову сітку.'
        },
        {
          title: 'Життєвий цикл криптографічних ключів',
          detail:
            'Застарілий DMVPN часто страждає від статичних попередньо спільних ключів або ручних вікон оновлення ключів IKEv2. Catalyst SD-WAN автентифікує кожен граничний вузол за сертифікатами X.509 на площині керування й автоматично обмінюється **ключами площини даних IPsec ESP через OMP** — усуваючи шторми попарних узгоджень IKEv1/IKEv2 у повнозв’язних оверлеях.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Пряма заміна MPLS на публічний Інтернет DIA передбачає, що ваші SaaS-сервіси та концентратори ЦОД здатні витримати накладні витрати шифрованого IPsec (зазвичай 50–80 байтів залежно від NAT-T/шифру) та регіональну затримку пірингу ISP. Ніколи не вимикайте канали MPLS на чутливих до затримки заводах до проведення **30-денного базового моніторингу BFD-телеметрії обох транспортів**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Розгортайте Catalyst SD-WAN як **overlay-міст позаду наявних маршрутизаторів MPLS CE або ядра** за допомогою сервісного стику BGP/OSPF із використанням AS-Path prepending або пріоритету метрики маршруту. Залишайте маршрутизацію MPLS активною з вищим адміністративним пріоритетом під час пілотних хвиль, щоб відкат вимагав лише перемикання одного route-map чи метрики на комутаторі ядра майданчика.'
        }
      ],
      cliTitles: [
        'Перевірка стану застарілого DMVPN проти оверлею Catalyst SD-WAN (Simulated evidence)',
        'Перевірка міграції співіснування — сервісний BGP проти OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control connections` показує тунелі DTLS/TLS у стані `up` до Manager і Controllers, `show sdwan bfd sessions` підтверджує активні тунелі даних IPsec на обох кольорах `mpls` та `biz-internet` без ручного налаштування IKEv2 PSK, а префікси сервісного BGP містять чіткі теги запобігання петлям під час співіснування з MPLS.',
      comparisonTable: {
        title: 'Застарілий MPLS проти DMVPN Phase-3 проти Cisco Catalyst SD-WAN',
        headers: ['Критерій', 'Застарілий MPLS L3VPN', 'DMVPN Phase-3 (IOS-XE)', 'Cisco Catalyst SD-WAN'],
        rows: [
          ['Залежність від транспорту', 'SLA магістралі одного оператора', 'Будь-який IP-транспорт', 'Будь-який IP-транспорт (active/active TLOC)'],
          ['Обмін криптоключами', 'Без шифрування (якщо без GETVPN)', 'IKEv2/IPsec для кожної пари тунелів', 'Автоматичний обмін ключами IPsec через OMP'],
          ['Керування SLA застосунків', 'Лише статичні черги QoS', 'PfRv3 (складний, крихкий)', 'Централізований AAR + BFD на кожен тунель'],
          ['Масштаб сегментації', 'VRF під керуванням оператора', 'VRF-Lite / ручний GRE', 'Наскрізні VPN/VRF у межах OMP'],
          ['Модель експлуатації', 'CLI + звернення до оператора', 'CLI-шаблони на кожному маршрутизаторі', 'Централізований Manager API + політики']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Майданчик із двома транспортами залишається закріпленим на MPLS навіть під час пікового перевантаження, а канал DIA broadband простоює',
          causes: [
            'Пороги SLA у політиці AAR занадто жорсткі для RTT/джитера broadband, через що відбувається повернення до типового транспорту.',
            'Відсутній дозвіл NAT-T/UDP 12346-12426 на локальному міжмережевому екрані broadband, що блокує встановлення тунелю BFD.'
          ],
          resolution: [
            'Перевірте `show sdwan app-route sla-class` та 24-годинну історію затримки/втрат BFD у Manager перед посиленням порогів SLA.',
            'Переконайтеся, що `show sdwan bfd sessions` показує `up` для кольору `biz-internet`; усуньте блокування NAT/ACL вище за течією перед перенесенням продуктивного трафіку.'
          ]
        },
        {
          symptom: 'Асиметрична маршрутизація та обриви TCP під час пілотної міграції з MPLS на SD-WAN',
          causes: [
            'Старий MPLS CE та новий cEdge одночасно анонсують одну й ту саму підмережу філії в ядро LAN без узгодженого тегування маршрутів або пріоритету.',
            'Один напрямок проходить через міжмережевий екран зі збереженням стану на старому концентраторі, тоді як зворотний трафік іде напряму через SD-WAN.'
          ],
          resolution: [
            'Забезпечте єдиний активний вихід для кожного майданчика/VRF через BGP Local-Pref/MED або вартість OSPF разом із тегами перерозподілу.',
            'Виконайте двосторонній traceroute від хоста LAN філії до сервера застосунків у ЦОД усередині VRF 10 і підтвердьте симетричність шляху до видалення старих маршрутів.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця готовності до міграції архітектури WAN',
        objectives: [
          'Зіставити витрати на транспорт, накладні витрати шифрування та розриви SLA для філії при переході з MPLS на гібридний SD-WAN MPLS+DIA',
          'Спроєктувати шлях відкату без простоїв за допомогою сервісних метрик BGP'
        ],
        steps: [
          'Інвентаризуйте 3 типові майданчики (HQ, Завод, Малий офіс) із пропускною здатністю, часткою SaaS і толерантністю до затримки.',
          'Розрахуйте накладні витрати IPsec ESP + NAT-T на каналі DIA з MTU 1500 байтів і задокументуйте ефективний TCP MSS (консервативна база `1360` байтів).',
          'Опишіть точні критерії route-map/tag, що дають змогу миттєво повернутися на старий MPLS CE, якщо втрати BFD на DIA перевищують 2% протягом 5 хвилин.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Catalyst SD-WAN масштабує IPsec-оверлеї краще за повнозв’язний DMVPN?',
          a: 'B1-B2: SD-WAN уникає встановлення окремих асоціацій безпеки IKE для кожної пари філій. Деталі Senior: у DMVPN N вузлів потребують попарних узгоджень IKEv2 і складного стану NHRP на концентраторі. Catalyst SD-WAN відокремлює автентифікацію від пересилання даних: граничні вузли тримають постійні керівні тунелі DTLS/TLS лише до резервованих Controllers, а ключі IPsec SA і TLOC передаються в оновленнях OMP — усуваючи шторми попарних узгоджень IKE.',
          difficulty: 'Senior'
        },
        {
          q: 'Які приховані операційні витрати застають підприємства зненацька під час міграції з MPLS на SD-WAN із переважанням DIA?',
          a: 'B1-B2: Діагностика маршрутизації ISP та збоїв широкосмугових каналів стає завданням внутрішньої команди замість одного оператора MPLS. Деталі Senior: мультиканальний DIA привносить змінний піринг, асиметричну затримку на транзитних ділянках, CGNAT і жорсткіші вимоги до безпеки локального виходу SaaS/SSE. Без автоматизованої телеметрії BFD, базових профілів DIA і продуманого захисту локального прориву MTTR різко зростає порівняно з керованим MPLS.',
          difficulty: 'Principal'
        },
        {
          q: 'Як запобігти петлям маршрутизації на майданчику, де паралельно працюють старий MPLS і Catalyst SD-WAN?',
          a: 'B1-B2: Тегуйте маршрути під час перерозподілу між OMP і BGP/OSPF, щоб вони не могли повернутися назад у початковий протокол. Деталі Senior: встановіть окремі теги маршрутів або спільноти на сервісному стику, налаштуйте BGP Local-Preference/AS-Path prepending чи OMP preference для пріоритету лише однієї площини на префікс і застосуйте prefix-list фільтри як на MPLS CE, так і на cEdge під час хвиль міграції з подвійним підключенням.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли збереження виділеного каналу MPLS є виправданим поруч із широкосмуговим SD-WAN?',
          a: 'B1-B2: Для критично важливих об’єктів, таких як заводи, лікарні або торгові зали, яким потрібні гарантований низький джитер і операторський SLA. Деталі Senior: широкосмуговий Інтернет дає дешеву ємність для масового трафіку й SaaS, але не гарантує контрактом втрату пакетів чи наскрізну затримку між автономними системами. Гібридний дизайн MPLS + DIA резервує MPLS для голосу, телеметрії OT/MES та ERP, спрямовуючи хмарний і об’ємний трафік у DIA через AAR.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Ewolucja firmowej WAN od MPLS/DMVPN do Cisco Catalyst SD-WAN',
      designBrief:
        'Porównaj tradycyjny MPLS, DMVPN Phase-3 i Cisco Catalyst SD-WAN pod względem niezależności od transportu, cyklu życia mechanizmów kryptograficznych, skali routingu, kierowania ruchem aplikacji i całkowitego kosztu posiadania z uwzględnieniem eksploatacji.',
      overview:
        'Tradycyjne sieci **MPLS** ściśle wiążą routing korporacyjny i gwarancje SLA z jednym operatorem, natomiast **DMVPN** dodaje elastyczność szyfrowanej sieci overlay na łączach szerokopasmowych kosztem ręcznej konfiguracji NHRP, rotacji PSK/PKI dla IKEv2/IPsec oraz sztywnych polityk routingu krok po kroku. **Cisco Catalyst SD-WAN** rozdziela płaszczyzny sterowania, zarządzania, orkiestracji i danych — traktując MPLS, łącza DIA i 5G/LTE jako wymienne warstwy transportowe underlay pod centralnym PKI, automatyczną rotacją kluczy IPsec i sterowaniem **Application-Aware Routing (AAR)** opartym na SLA.',
      keyConcepts: [
        {
          term: 'Niezależność od transportu i wykorzystanie Active/Active',
          detail:
            'W starszych projektach MPLS + łącze zapasowe drogie łącza rezerwowe pozostają bezczynne za pływającymi trasami statycznymi lub BGP local-preference. Catalyst SD-WAN spina wszystkie transporty jednocześnie w jednolity **fabric TLOC**, wykorzystując sondowanie strat, opóźnienia i jittera BFD dla każdego tunelu, aby dynamicznie kierować ruch krytyczny aktywnymi łączami.'
        },
        {
          term: 'Centralna polityka kontra dryf CLI',
          detail:
            'DMVPN wymaga dostrajania PBR, PfRv3 i ACL na każdym urządzeniu brzegowym, co prowadzi do rozbieżności konfiguracji na setkach routerów. Catalyst SD-WAN kompiluje intencje biznesowe (topologię, segmentację VPN, QoS, AAR) centralnie w Manager i rozsyła spójne **polityki OMP** przez Controllers bez ingerencji w tablice routingu underlay.'
        },
        {
          term: 'Przesunięcie ryzyka operacyjnego',
          detail:
            'Migracja z MPLS obniża koszt za Mbps i przyspiesza uruchamianie lokalizacji, ale przenosi odpowiedzialność za **zmienność SLA operatorów ISP, MTU/fragmentację, dostępność PKI kontrolerów oraz integrację stosu bezpieczeństwa** (DIA/SASE) na zespół inżynierii sieci przedsiębiorstwa.'
        }
      ],
      architectureDetails: [
        {
          title: 'Skala płaszczyzny sterowania i zbieżność routingu',
          detail:
            'Routery MPLS CE utrzymują sąsiedztwa BGP tylko z PE operatora; koncentratory DMVPN terminują NHRP oraz relacje IGP/BGP od każdego węzła spoke. Catalyst SD-WAN przenosi dystrybucję tras overlay na redundantne **Controllers (vSmart)** z protokołem **OMP** (tunele sterujące TCP/UDP), oddzielając liczbę oddziałów od sąsiedztw routingu w pełnej siatce i obsługując hierarchiczne topologie hub-and-spoke lub częściową siatkę.'
        },
        {
          title: 'Cykl życia kluczy kryptograficznych',
          detail:
            'Starszy DMVPN często opiera się na statycznych kluczach wstępnych lub ręcznych oknach odnawiania kluczy IKEv2. Catalyst SD-WAN uwierzytelnia każdy brzeg za pomocą certyfikatów urządzeń X.509 w płaszczyźnie sterowania i automatycznie wymienia **klucze płaszczyzny danych IPsec ESP przez OMP** — eliminując burze negocjacji IKEv1/IKEv2 dla każdej pary w sieciach full-mesh.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Bezpośrednie zastąpienie MPLS łączem Internet DIA zakłada, że usługi SaaS i koncentratory DC udźwigną narzut szyfrowanego IPsec (zwykle 50–80 bajtów zależnie od NAT-T/szyfru) oraz regionalne opóźnienia peeringu ISP. Nigdy nie wyłączaj łączy MPLS w zakładach wrażliwych na opóźnienia przed wykonaniem **30-dniowego pomiaru bazowego telemetrii BFD na obu transportach**.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdróż Catalyst SD-WAN jako **most overlay za istniejącymi routerami MPLS CE lub rdzeniem** przez styk usługowy BGP/OSPF z użyciem AS-Path prepending lub preferencji metryki trasy. Utrzymaj stary routing MPLS z wyższym priorytetem administracyjnym podczas fal pilotażowych, aby wycofanie wymagało wyłącznie zmiany jednej mapy tras lub metryki na przełączniku rdzeniowym lokalizacji.'
        }
      ],
      cliTitles: [
        'Sprawdzenie stanu starszego DMVPN vs overlay Catalyst SD-WAN (Simulated evidence)',
        'Sprawdzenie migracji współistnienia — BGP po stronie usług vs OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control connections` wykazuje tunele DTLS/TLS w stanie `up` do Manager i Controllers, `show sdwan bfd sessions` potwierdza aktywne tunele danych IPsec na obu kolorach `mpls` i `biz-internet` bez ręcznej konfiguracji IKEv2 PSK, a prefiksy BGP po stronie usług mają wyraźne znaczniki zapobiegania pętlom podczas współistnienia z MPLS.',
      comparisonTable: {
        title: 'Tradycyjny MPLS vs DMVPN Phase-3 vs Cisco Catalyst SD-WAN',
        headers: ['Wymiar', 'Tradycyjny MPLS L3VPN', 'DMVPN Phase-3 (IOS-XE)', 'Cisco Catalyst SD-WAN'],
        rows: [
          ['Zależność od transportu', 'SLA szkieletu jednego operatora', 'Dowolny transport IP', 'Dowolny transport IP (active/active TLOC)'],
          ['Wymiana kluczy krypto', 'Nieszyfrowany (chyba że GETVPN)', 'IKEv2/IPsec na parę tuneli', 'Automatyczna wymiana kluczy IPsec przez OMP'],
          ['Sterowanie SLA aplikacji', 'Tylko statyczne kolejki QoS', 'PfRv3 (złożony, wrażliwy)', 'Centralny AAR + BFD dla każdego tunelu'],
          ['Skala segmentacji', 'VRF zarządzane przez operatora', 'VRF-Lite / ręczny GRE', 'End-to-end VPN/VRF przenoszone w OMP'],
          ['Model operacyjny', 'CLI + zgłoszenia do operatora', 'Szablony CLI na każdym routerze', 'Centralny Manager API + Polityki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Lokalizacja z dwoma transportami pozostaje przypięta do MPLS nawet przy szczytowym wysyceniu, podczas gdy łącze DIA pozostaje bezczynne',
          causes: [
            'Progi SLA w polityce AAR są zbyt restrykcyjne dla RTT/jittera łącza szerokopasmowego, co powoduje powrót do domyślnego transportu.',
            'Brak reguły zezwalającej na NAT-T/UDP 12346-12426 na lokalnej zaporze łącza DIA uniemożliwia zestawienie tunelu BFD.'
          ],
          resolution: [
            'Zweryfikuj `show sdwan app-route sla-class` oraz 24-godzinną historię opóźnień/strat BFD w Manager przed zaostrzeniem progów SLA.',
            'Potwierdź, że `show sdwan bfd sessions` wykazuje stan `up` dla koloru `biz-internet`; usuń blokady NAT/ACL przed przeniesieniem ruchu produkcyjnego.'
          ]
        },
        {
          symptom: 'Asymetryczny routing i zrywanie sesji TCP podczas pilotażowej migracji z MPLS do SD-WAN',
          causes: [
            'Stary MPLS CE i nowy cEdge jednocześnie rozgłaszają tę samą podsieć oddziału do rdzenia LAN bez spójnego tagowania tras lub preferencji.',
            'Jeden kierunek przechodzi przez zaporę stanową na starym koncentratorze, a ruch powrotny wraca bezpośrednio przez SD-WAN.'
          ],
          resolution: [
            'Wymuś jedno aktywne wyjście dla lokalizacji/VRF za pomocą BGP Local-Pref/MED lub kosztu OSPF w parze z tagami redystrybucji.',
            'Uruchom dwukierunkowy traceroute z hosta LAN oddziału do serwera aplikacji w DC wewnątrz VRF 10 i potwierdź symetrię ścieżki przed usunięciem starych tras.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz gotowości migracji architektury WAN',
        objectives: [
          'Odwzorować koszty transportu, narzut szyfrowania i luki SLA dla oddziału przechodzącego z MPLS na hybrydowy SD-WAN MPLS+DIA',
          'Zaprojektować bezprzerwowy plan wycofania z wykorzystaniem metryk BGP po stronie usług'
        ],
        steps: [
          'Zinwentaryzuj 3 reprezentatywne lokalizacje (HQ, Fabryka, Małe Biuro) z przepustowością, udziałem SaaS i tolerancją na opóźnienia.',
          'Oblicz narzut IPsec ESP + NAT-T na łączu DIA o MTU 1500 bajtów i udokumentuj efektywny TCP MSS (konserwatywna baza `1360` bajtów).',
          'Zapisz dokładne kryteria route-map/tag umożliwiające natychmiastowy powrót na stary MPLS CE, jeśli straty BFD na DIA przekroczą 2% przez 5 minut.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Catalyst SD-WAN skaluje nakładki IPsec lepiej niż pełna siatka DMVPN?',
          a: 'B1-B2: SD-WAN unika zestawiania oddzielnych powiązań bezpieczeństwa IKE dla każdej pary oddziałów. Szczegóły Senior: w DMVPN N węzłów wymaga parami negocjacji IKEv2 i złożonego stanu NHRP na koncentratorze. Catalyst SD-WAN oddziela uwierzytelnianie od przekazywania danych: urządzenia brzegowe utrzymują trwałe tunele sterujące DTLS/TLS tylko do redundantnych Controllers, a klucze IPsec SA i TLOC są wymieniane w aktualizacjach OMP — eliminując burze negocjacji IKE.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki ukryty koszt operacyjny zaskakuje przedsiębiorstwa przy migracji z MPLS do SD-WAN opartego głównie na DIA?',
          a: 'B1-B2: Diagnostyka routingu ISP i awarii łącz szerokopasmowych staje się zadaniem zespołu wewnętrznego zamiast jednego operatora MPLS. Szczegóły Senior: wielooperatorski DIA wprowadza zmienny peering, asymetryczne opóźnienia tranzytowe, CGNAT oraz wyższe wymagania bezpieczeństwa dla lokalnego wyjścia SaaS/SSE. Bez automatycznej telemetrii BFD, bazowych pomiarów DIA i projektu ochrony wyjścia lokalnego MTTR gwałtownie rośnie w porównaniu z zarządzanym MPLS.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zapobiegać pętlom routingu w lokalizacji, gdzie równolegle działają stary MPLS i Catalyst SD-WAN?',
          a: 'B1-B2: Taguj trasy przy redystrybucji między OMP a BGP/OSPF, aby nie mogły wrócić do protokołu źródłowego. Szczegóły Senior: ustaw odrębne tagi tras lub społeczności na styku usługowym, dostosuj BGP Local-Preference/AS-Path prepending albo OMP preference tak, by tylko jedna płaszczyzna była preferowana dla prefiksu, oraz zastosuj filtry prefix-list zarówno na MPLS CE, jak i na cEdge podczas fal migracji z podwójnym podłączeniem.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy utrzymanie dedykowanego łącza MPLS jest uzasadnione obok szerokopasmowego SD-WAN?',
          a: 'B1-B2: Dla lokalizacji o znaczeniu krytycznym, takich jak fabryki, szpitale czy parkiety giełdowe wymagające gwarantowanego niskiego jittera i SLA operatora. Szczegóły Senior: Internet szerokopasmowy zapewnia tanią pojemność dla ruchu masowego i SaaS, ale nie gwarantuje umownie strat pakietów ani opóźnień end-to-end między systemami autonomicznymi. Projekt hybrydowy MPLS + DIA rezerwuje MPLS dla głosu, telemetrii OT/MES i ERP, kierując ruch chmurowy i masowy do DIA przez AAR.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-arch-manager-vmanage
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-manager-vmanage',
    {
      title: 'Catalyst SD-WAN Manager (vManage) — окреме середовище й кластер, HA, API та межі площин',
      designBrief:
        'Спроєктуйте Catalyst SD-WAN Manager (раніше vManage) з високою доступністю, кворумом кластера, автоматизацією через REST API, розмежуванням ролей RBAC і суворою ізоляцією площини адміністрування.',
      overview:
        '**Cisco Catalyst SD-WAN Manager** (раніше vManage) — це єдина консоль площини адміністрування для підключення пристроїв, груп конфігурацій/шаблонів, створення політик, керування життєвим циклом сертифікатів, моніторингу та автоматизації через REST API. Принципово важливо, що Manager **не** перебуває на шляху передавання пакетів чи відбиття маршрутів OMP: у разі тимчасової недоступності всіх вузлів Manager наявні Controllers і граничні маршрутизатори WAN продовжують безперебійно передавати трафік користувачів.',
      keyConcepts: [
        {
          term: 'Окремий вузол проти кластера з 3 або 6 вузлів',
          detail:
            'Одиночний вузол Manager є єдиною точкою відмови для конфігурування й телеметрії. Продуктивні корпоративні кластери розгортаються у складі **щонайменше 3 вузлів** (непарний кворум для графової БД Neo4j, шини Kafka та статистики Elasticsearch) із горизонтальним масштабуванням до 6+ вузлів для тисяч граничних маршрутизаторів WAN.'
        },
        {
          term: 'Кворум і захист від split-brain',
          detail:
            'Оскільки кластери Manager спираються на розподілені сховища стану, затримка між вузлами має суворо утримуватися нижче **100 ms RTT** (в ідеалі <10–20 ms у межах одного регіону чи суміжних AZ). Втрата двох вузлів у кластері з 3 вузлів руйнує кворум запису — площина даних залишається працездатною, але розгортання конфігурацій зупиняється до відновлення кворуму.'
        },
        {
          term: 'REST API та поверхня автоматизації',
          detail:
            'Manager надає версіоновані HTTPS REST API (`/dataservice/*`), захищені через `JSESSIONID` + `X-XSRF-TOKEN` (або токенну автентифікацію). Продуктивна автоматизація має застосовувати **сервісні облікові записи API з мінімальними привілеями**, перевірку сертифікатів TLS (ніколи не вимикаючи валідацію TLS) і токени лише для читання для систем збору метрик.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розділення внутрішніх баз даних і сервісів',
          detail:
            'Manager розділяє стан між спеціалізованими рушіями: **Configuration DB** (граф Neo4j для шаблонів, пристроїв і політик), **Statistics DB** (Elasticsearch/OpenSearch для DPI, BFD та інтерфейсної телеметрії) і **Messaging Bus** (Kafka). Надмірний збір DPI без налаштування строків зберігання може вичерпати дискові IOPS і погіршити чутливість вебінтерфейсу кластера.'
        },
        {
          title: 'Керівні з’єднання з граничними вузлами й Controllers',
          detail:
            'Кожен граничний пристрій підтримує **одне постійне керівне з’єднання DTLS/TLS** із Manager (передусім для застосування конфігурацій NETCONF/YANG, оновлення ПЗ та аварійних сповіщень). У кластері граничні вузли розподіляються між вузлами Manager, тоді як Controllers підключаються до всіх активних вузлів Manager.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не оновлюйте **вузли кластера Manager не по черзі** і не спрямовуйте міжвузловий трафік кластера через високозатримні канали WAN (>100 ms). Пошкодження баз даних через split-brain вимагає відновлення з перевірених резервних копій config-db та повторної синхронізації інвентарю пристроїв.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед кожним оновленням ПЗ або масштабним розгортанням Configuration Group створюйте автоматизовану **резервну копію бази даних конфігурації (`request nms configuration-db backup`)**, а також знімки ВМ (лише для окремого вузла або синхронізовані холодні знімки всього кластера). Спочатку тестуйте зміни API на тестовому орендарі або через попередній перегляд шаблону (dry-run).'
        }
      ],
      cliTitles: [
        'Перевірка стану кластера та сервісів Manager (Simulated evidence)',
        'Аудит резервної копії Manager і керівних з’єднань граничних вузлів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show cluster-status` показує 3 учасники кластера в стані `READY/ACTIVE` із синхронізованими ролями Configuration DB і Messaging Server, а `show control connections` підтверджує активні з’єднання з Controllers, Validator і граничними маршрутизаторами WAN.',
      troubleshooting: [
        {
          symptom: 'Інтерфейс Manager працює повільно або видає "503 Service Unavailable", хоча трафік філій передається нормально',
          causes: [
            'Використання диска Statistics DB (Elasticsearch/OpenSearch) перевищило 85–90%, що увімкнуло блокування індексів у режимі лише для читання.',
            'Вузол кластера втратив кворум або міжвузловий інтерфейс VPN 0/приватної мережі зазнав втрат пакетів.'
          ],
          resolution: [
            'Виконайте `show disk` і `request nms statistics-db status`; очистьте старі індекси DPI/потоків або розширте виділений том статистики.',
            'Перевірте міжвузловий RTT і `show cluster-status` на всіх 3 вузлах; відновіть пошкоджений учасник кластера до розгортання шаблонів.'
          ]
        },
        {
          symptom: 'Застосування конфігурації завершується збоєм через блокування NETCONF або тайм-аут прив’язки шаблону на одному cEdge',
          causes: [
            'Завислий керівний тунель між Manager і граничним вузлом коливається за асиметричним NAT або в чорній дірі MTU.',
            'Оператор залишив відкритою інтерактивну сесію редагування CLI на cEdge (`config-transaction`).'
          ],
          resolution: [
            'Переконайтеся, що `show sdwan control connections` на cEdge показує Manager у стані `up` без недавніх скидань.',
            'Скиньте завислу сесію NETCONF або перервіть незавершену `config-transaction` на граничному вузлі, після чого повторно застосуйте шаблон/Configuration Group.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєкт кластера Manager із 3 вузлів і матриця відмов',
        objectives: [
          'Розподілити IP-план кластера з 3 вузлів (міжвузловий кластер проти транспорту VPN 0 проти OOB VPN 512)',
          'Задокументувати точний вплив при відмові 1 вузла та 2 вузлів'
        ],
        steps: [
          'Призначте приватні адреси RFC 1918 для міжвузлового трафіку кластера (`10.250.10.11-13/24`) окремо від публічної доступності керування VPN 0 (`203.0.113.11-13/28` із діапазону документації) та OOB VPN 512 (`192.168.100.11-13/24`).',
          'Перевірте бюджет RTT (<100 ms, ціль <20 ms) і дозволи міжмережевого екрана для реплікації Kafka, Neo4j та HTTPS у кластері.',
          'Побудуйте таблицю режимів відмов, що показує вплив на пересилання, запис через API та процедуру відновлення при втраті 1 вузла проти 2 вузлів.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи призводить повна відмова Manager (vManage) до зупинки живого корпоративного трафіку між філіями WAN?',
          a: 'B1-B2: Ні, філії продовжують передавати користувацький трафік, адже Manager є лише площиною адміністрування. Деталі Senior: IPsec-тунелі площини даних і таблиці маршрутів OMP працюють незалежно на граничних вузлах WAN і Controllers (vSmart). Під час простою Manager втрачаються конфігурування, видимість у GUI/API та збір телеметрії — лише збої площин керування/даних або прострочені сертифікати впливають на пересилання.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому продуктивним кластерам Catalyst SD-WAN Manager потрібно 3 вузли замість 2?',
          a: 'B1-B2: Два вузли не можуть безпечно визначити, хто правий, якщо зв’язок між ними розірветься. Деталі Senior: розподілені сховища на кшталт Neo4j/Kafka потребують непарного кворуму (`N/2 + 1`). Кластер із 2 вузлів не має арбітра й ризикує пошкодженням даних через split-brain; 3 вузли витримують повну відмову 1 вузла зі збереженням кворуму більшості для запису.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відокремлює внутрішній трафік кластера Manager від керівного трафіку VPN 0 у захищених архітектурах?',
          a: 'B1-B2: Внутрішня синхронізація баз даних використовує виділену приватну мережу, тоді як граничні вузли WAN взаємодіють через VPN 0. Деталі Senior: ізоляція реплікації БД кластера (Neo4j/Kafka/Stats) у немаршрутизованому приватному інтерфейсі не дає сплескам трафіку WAN чи помилкам публічних ACL порушити кворум, зменшує поверхню атаки й зберігає детерміновану затримку.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка практика безпеки є обов’язковою при виклику REST API `/dataservice` Manager із Python-конвеєрів?',
          a: 'B1-B2: Завжди перевіряйте сертифікати TLS і використовуйте облікові записи RBAC із мінімальними привілеями замість прав адміністратора. Деталі Senior: ніколи не вимикайте перевірку сертифікатів TLS у скриптах, зберігайте облікові дані API у сховищі секретів, коректно оновлюйте cookie `JSESSIONID` і заголовок `X-XSRF-TOKEN` та розділяйте ролі моніторингу лише для читання й ролі автоматизації змін із правом запису.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Catalyst SD-WAN Manager (vManage) — środowisko jednego klienta a klaster, HA, API i granice płaszczyzn',
      designBrief:
        'Zaprojektuj Catalyst SD-WAN Manager (dawniej vManage) z wysoką dostępnością, kworum klastra, automatyzacją przez REST API, rozdziałem ról RBAC i ścisłą izolacją płaszczyzny zarządzania.',
      overview:
        '**Cisco Catalyst SD-WAN Manager** (dawniej vManage) to centralna konsola płaszczyzny zarządzania do przyłączania urządzeń, grup konfiguracji/szablonów, tworzenia polityk, cyklu życia certyfikatów, monitoringu oraz automatyzacji przez REST API. Co kluczowe, Manager **nie** znajduje się w ścieżce przekazywania pakietów ani refleksji tras OMP: nawet w razie tymczasowej niedostępności wszystkich węzłów Manager istniejące Controllers i węzły brzegowe WAN nadal płynnie przekazują ruch użytkowników.',
      keyConcepts: [
        {
          term: 'Węzeł pojedynczy a klaster 3- lub 6-węzłowy',
          detail:
            'Pojedynczy węzeł Manager stanowi pojedynczy punkt awarii dla provisioningu i telemetrii. Produkcyjne klastry korporacyjne wdraża się w układzie **minimum 3 węzłów** (nieparzyste kworum dla grafowej bazy Neo4j, szyny Kafka i statystyk Elasticsearch), skalując horyzontalnie do 6+ węzłów dla tysięcy brzegów WAN.'
        },
        {
          term: 'Kworum i ochrona przed split-brain',
          detail:
            'Ponieważ klastry Manager opierają się na rozproszonych magazynach stanu, opóźnienie między węzłami musi ściśle pozostawać poniżej **100 ms RTT** (idealnie <10–20 ms w jednym regionie lub sąsiednich AZ). Utrata dwóch węzłów w klastrze 3-węzłowym zrywa kworum zapisu — płaszczyzna danych działa nadal, lecz wypychanie konfiguracji zostaje wstrzymane do odzyskania kworum.'
        },
        {
          term: 'REST API i powierzchnia automatyzacji',
          detail:
            'Manager udostępnia wersjonowane interfejsy HTTPS REST API (`/dataservice/*`) zabezpieczone za pomocą `JSESSIONID` + `X-XSRF-TOKEN` (lub uwierzytelniania tokenowego). Automatyzacja produkcyjna powinna wymuszać **konta serwisowe API o najmniejszych uprawnieniach**, weryfikację certyfikatu TLS (nigdy nie wyłączając walidacji TLS) oraz tokeny tylko do odczytu dla systemów zbierania metryk.'
        }
      ],
      architectureDetails: [
        {
          title: 'Separacja wewnętrznych baz danych i usług',
          detail:
            'Manager rozdziela stan między wyspecjalizowane silniki: **Configuration DB** (graf Neo4j przechowujący szablony, urządzenia, polityki), **Statistics DB** (Elasticsearch/OpenSearch dla metryk DPI, BFD, interfejsów) oraz **Messaging Bus** (Kafka). Nadmiarowe zbieranie DPI bez strojenia retencji może wyczerpać IOPS dysków i obniżyć responsywność interfejsu klastra.'
        },
        {
          title: 'Połączenia sterujące z urządzeniami brzegowymi i Controllers',
          detail:
            'Każde urządzenie brzegowe utrzymuje **jedno stałe połączenie sterujące DTLS/TLS** z Manager (głównie do wypychania konfiguracji NETCONF/YANG, aktualizacji oprogramowania i alarmów). W klastrze węzły brzegowe rozkładają się pomiędzy instancje Manager, natomiast Controllers łączą się ze wszystkimi aktywnymi węzłami Manager.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie aktualizuj **węzłów klastra Manager w niewłaściwej kolejności** ani nie puszczaj ruchu międzywęzłowego klastra przez łącza WAN o wysokim opóźnieniu (>100 ms). Uszkodzenie bazy wskutek split-brain wymaga odbudowy ze zweryfikowanych kopii config-db i ponownej synchronizacji inwentarza urządzeń.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed każdą aktualizacją oprogramowania lub dużym wdrożeniem Configuration Group wykonaj automatyczną **kopię zapasową bazy konfiguracji (`request nms configuration-db backup`)** oraz migawki VM (tylko dla węzła pojedynczego lub zsynchronizowane zimne migawki całego klastra). Najpierw testuj zmiany API na dzierżawcy testowym lub podglądzie dry-run.'
        }
      ],
      cliTitles: [
        'Weryfikacja kondycji klastra i usług Manager (Simulated evidence)',
        'Audyt kopii zapasowej Manager i połączeń sterujących brzegów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show cluster-status` wyświetla 3 członków klastra w stanie `READY/ACTIVE` ze zsynchronizowanymi rolami Configuration DB i Messaging Server, natomiast `show control connections` potwierdza aktywne połączenia z Controllers, Validator oraz brzegami WAN.',
      troubleshooting: [
        {
          symptom: 'Interfejs Manager zwalnia lub zwraca „503 Service Unavailable”, podczas gdy ruch oddziałów płynie normalnie',
          causes: [
            'Zajętość dysku Statistics DB (Elasticsearch/OpenSearch) przekroczyła 85–90%, co wyzwoliło blokady indeksów w trybie tylko do odczytu.',
            'Węzeł klastra utracił kworum lub interfejs międzywęzłowy VPN 0/prywatny odnotował straty pakietów.'
          ],
          resolution: [
            'Uruchom `show disk` i `request nms statistics-db status`; usuń stare indeksy DPI/przepływów lub powiększ dedykowany wolumen statystyk.',
            'Zweryfikuj RTT między węzłami oraz `show cluster-status` na wszystkich 3 węzłach; przywróć zdegradowany węzeł przed wypychaniem szablonów.'
          ]
        },
        {
          symptom: 'Wypychanie konfiguracji kończy się błędem blokady NETCONF lub przekroczeniem czasu przypięcia szablonu na pojedynczym cEdge',
          causes: [
            'Zawieszony tunel sterujący między Manager a brzegiem niestabilnie przełącza się za asymetrycznym NAT lub czarną dziurą MTU.',
            'Operator pozostawił otwartą interaktywną sesję edycji CLI na cEdge (`config-transaction`).'
          ],
          resolution: [
            'Potwierdź, że `show sdwan control connections` na cEdge pokazuje Manager w stanie `up` bez niedawnych resetów.',
            'Wyczyść zawieszoną sesję NETCONF lub przerwij starą `config-transaction` na brzegu, a następnie ponownie wypchnij szablon/grupę konfiguracji.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt klastra 3-węzłowego Manager i macierz awarii',
        objectives: [
          'Rozplanować adresację IP klastra 3-węzłowego (klaster wewnętrzny vs transport VPN 0 vs OOB VPN 512)',
          'Udokumentować dokładny wpływ awarii 1 węzła oraz 2 węzłów'
        ],
        steps: [
          'Przydziel prywatne adresy RFC 1918 dla ruchu międzywęzłowego klastra (`10.250.10.11-13/24`) oddzielnie od publicznej osiągalności sterowania VPN 0 (`203.0.113.11-13/28` zakres dokumentacyjny) oraz OOB VPN 512 (`192.168.100.11-13/24`).',
          'Zweryfikuj budżet RTT (<100 ms, cel <20 ms) oraz reguły zapory dla replikacji Kafka, Neo4j i HTTPS w klastrze.',
          'Zbuduj tabelę trybów awarii pokazującą wpływ na przekazywanie ruchu, zapis przez API i procedurę odzyskiwania przy utracie 1 węzła vs 2 węzłów.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy pełna awaria Manager (vManage) przerywa bieżący ruch korporacyjny w oddziałach WAN?',
          a: 'B1-B2: Nie, oddziały dalej przekazują ruch użytkowników, ponieważ Manager pełni wyłącznie funkcję płaszczyzny zarządzania. Szczegóły Senior: tunele IPsec płaszczyzny danych i tablice tras OMP działają niezależnie na brzegach WAN i Controllers (vSmart). Podczas awarii Manager tracisz provisioning, widoczność GUI/API i automatyczną telemetrię — tylko awarie płaszczyzny sterowania/danych lub wygasłe certyfikaty wpływają na przekazywanie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego produkcyjne klastry Catalyst SD-WAN Manager wymagają 3 węzłów zamiast 2?',
          a: 'B1-B2: Dwa węzły nie potrafią bezpiecznie rozstrzygnąć, który ma rację, jeśli łącze między nimi się zerwie. Szczegóły Senior: rozproszone bazy takie jak Neo4j/Kafka wymagają nieparzystego kworum (`N/2 + 1`). Klaster 2-węzłowy nie ma rozstrzygającego głosu i grozi uszkodzeniem split-brain; 3 węzły tolerują pełną awarię 1 węzła przy zachowaniu większościowego kworum zapisu.',
          difficulty: 'Senior'
        },
        {
          q: 'Co oddziela ruch wewnętrzny klastra Manager od ruchu sterującego VPN 0 w projektach utwardzonych?',
          a: 'B1-B2: Wewnętrzna synchronizacja baz danych korzysta z dedykowanej sieci prywatnej, podczas gdy brzegi WAN komunikują się przez VPN 0. Szczegóły Senior: odizolowanie replikacji DB klastra (Neo4j/Kafka/Stats) na nierutowalnym interfejsie prywatnym chroni kworum przed skokami ruchu WAN i błędami publicznych ACL, ogranicza powierzchnię ataku i utrzymuje deterministyczne opóźnienie.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka praktyka bezpieczeństwa jest obowiązkowa przy wywoływaniu REST API `/dataservice` w potokach Pythona?',
          a: 'B1-B2: Zawsze weryfikuj certyfikaty TLS i używaj kont RBAC o najmniejszych uprawnieniach zamiast poświadczeń administratora. Szczegóły Senior: nigdy nie wyłączaj weryfikacji certyfikatów TLS w skryptach, przechowuj sekrety API w sejfie haseł, poprawnie odnawiaj cookie `JSESSIONID` oraz nagłówek `X-XSRF-TOKEN`, a role monitoringu tylko do odczytu oddziel od ról automatyzacji zmian z prawem zapisu.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-arch-controller-vsmart
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-controller-vsmart',
    {
      title: 'Catalyst SD-WAN Controller (vSmart) — відбиття маршрутів OMP, застосування політик і масштабування',
      designBrief:
        'Спроєктуйте резервовані пари Catalyst SD-WAN Controller (vSmart) для відбиття маршрутів Overlay Management Protocol (OMP), застосування централізованих політик, розподілу ключів IPsec і підтримки масштабних мереж філій.',
      overview:
        '**Cisco Catalyst SD-WAN Controller** (раніше vSmart) — це централізована **площина керування**, архітектурно подібна до BGP Route Reflector у поєднанні з компілятором політик і брокером ключів IPsec. Він не пропускає жодного користувацького трафіку площини даних; натомість кожен граничний маршрутизатор WAN встановлює постійні **керівні тунелі DTLS/TLS** щонайменше до двох Controllers для обміну маршрутами OMP, TLOC, сервісними маршрутами та шифрованими ключами площини даних.',
      keyConcepts: [
        {
          term: 'Відбиття маршрутів OMP без повної сітки',
          detail:
            'Замість прямого сусідства кожного граничного вузла з усіма іншими кожен вузол надсилає свої локальні сервісні маршрути та TLOC один раз через OMP своїм Controllers. Controllers виконують вибір найкращого шляху (типово надсилаючи до 4 шляхів ECMP) і відбивають дозволені маршрути вниз — скорочуючи сусідство площини керування з `O(N^2)` до `O(N)`.'
        },
        {
          term: 'Централізована точка застосування політик',
          detail:
            'Усі **Centralized Control Policies** (hub-and-spoke, регіональна сітка, VPN extranet, фільтрація TLOC) і **Centralized Data Policies** (що доставляються на граничні вузли через OMP) обчислюються й застосовуються через Controllers. Політики керування змінюють анонсовані маршрути ще *до* потрапляння на граничні вузли.'
        },
        {
          term: 'Брокер ключів площини даних IPsec',
          detail:
            'Граничні вузли WAN локально генерують ключі шифрування IPsec ESP і анонсують їх усередині **атрибутів TLOC** у OMP через шифрований канал керування DTLS/TLS. Controllers відбивають ці ключі авторизованим вузлам — повністю усуваючи узгодження IKEv1/IKEv2 через WAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Резервування Active-Active і Graceful Restart',
          detail:
            'Розгортайте Controllers **парними резервованими групами** (мінімум 2 на регіон/фабрику, масштабуючи до 4–8+ для великих мереж). Кожен граничний вузол підключається до `max-control-connections` Controllers одночасно. Якщо *всі* Controllers відмовляють одночасно, **OMP Graceful Restart** дає граничним вузлам змогу продовжувати пересилання за кешованими маршрутами й ключами протягом налаштованого таймера (типово 12 годин) під час спроб відновити зв’язок.'
        },
        {
          title: 'Узгодженість політик між парами Controllers',
          detail:
            'Усі Controllers в одному домені політик **повинні** отримувати ідентичні централізовані політики від Manager. Якщо один Controller має застарілу або відсутню прив’язку політики, філії отримують суперечливу картину маршрутизації залежно від того, який Controller виграє розв’язання нічиїх OMP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не розміщуйте Controllers безпосередньо на шляху трафіку даних користувачів і не допускайте надмірної підписки (oversubscription) vCPU/RAM на гіпервізорах із Controllers. Вичерпання пам’яті під час масового коливання WAN здатне затримати перерахунок маршрутів OMP і спричинити непомітну зупинку збіжності політик на тисячах майданчиків.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед активацією нової централізованої політики керування спершу протестуйте її на **обмеженому site-list** або лабораторній парі Controllers. Зберігайте попередню активну політику в Manager, щоб відкат полягав у єдиній деактивації/повторній активації з відновленням попереднього стану OMP за лічені секунди.'
        }
      ],
      cliTitles: [
        'Перевірка сусідств OMP і масштабу Controller (Simulated evidence)',
        'Перевірка впливу централізованої політики на вихідні маршрути граничних вузлів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show omp summary` показує коректну кількість маршрутів і TLOC відповідно до масштабу парку, усі сусіди мають статус `up` у `show omp peers`, а `show policy from-vmanage` збігається за версією централізованих політик керування й даних на кожному Controller у парі.',
      troubleshooting: [
        {
          symptom: 'У філіях спостерігається розщеплена маршрутизація: половина майданчиків іде до концентратора ЦОД напряму, а інша половина зациклюється або втрачає пакети',
          causes: [
            'Централізована політика коректно доставлена на Controller-1, але зазнала збою або залишилася застарілою на Controller-2.',
            'Граничні вузли в різних Controller Groups мають неузгоджені значення `send-path-limit` або OMP preference.'
          ],
          resolution: [
            'Порівняйте `show policy from-vmanage` на кожному вузлі Controller у домені.',
            'Повторно активуйте централізовану політику з Manager для однакової компіляції та перевірте ідентичність `show omp routes advertised` на обох Controllers.'
          ]
        },
        {
          symptom: 'Високий сплеск CPU на Controllers після регіонального збою ISP, що одночасно зачепив 200 філій',
          causes: [
            'Швидкий шторм відкликання й повторного анонсування TLOC/OMP за агресивних таймерів BFD/hold.',
            'Недостатньо виділені vCPU/RAM або «галасливий сусід» на хості ESXi/KVM, де працює ВМ Controller.'
          ],
          resolution: [
            'Зарезервуйте виділені vCPU/RAM із нульовим oversubscription на гіпервізорах із Controllers.',
            'Перевірте таймери OMP Graceful Restart і розподіліть філії по Controller Groups для зменшення зони ураження кожного Controller.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка політик Controller і стійкість Graceful Restart',
        objectives: [
          'Простежити маршрут OMP від вхідного cEdge через Controller до вихідного cEdge',
          'Перевірити неперервність пересилання під час імітованої ізоляції Controller'
        ],
        steps: [
          'Перевірте `show sdwan omp routes vpn 10` на Branch-A і зафіксуйте отриманий `FROM PEER` System IP контролера та атрибути `TLOC`.',
          'Простежте відповідний маршрут на Controller-1 командами `show omp routes received` і `show omp routes advertised`.',
          'Задокументуйте таймер OMP Graceful Restart (`show sdwan omp summary`) і підтвердьте тривалість роботи кешованих тунелів даних при недоступності обох Controllers.'
        ]
      },
      interviewQA: [
        {
          q: 'Чим Catalyst SD-WAN Controller (vSmart) архітектурно подібний до BGP Route Reflector?',
          a: 'B1-B2: Він збирає маршрути від кожної філії та поширює їх далі, щоб філіям не доводилося будувати сусідство одна з одною. Деталі Senior: подібно до BGP RR, Controller термінує керівні сесії від усіх граничних вузлів у зірці `O(N)`, виконує вибір найкращого шляху/ECMP (типово 4 шляхи), застосовує централізовану політику маршрутизації та відбиває схвалені маршрути OMP + TLOC + ключі IPsec, не перебуваючи на шляху пересилання даних.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з живим трафіком філій, якщо обидва Controllers стають повністю недоступними?',
          a: 'B1-B2: Наявний трафік продовжує працювати годинами завдяки кешованим маршрутам і Graceful Restart. Деталі Senior: граничні вузли переходять у режим **OMP Graceful Restart** (типово 12 годин), зберігаючи вивчені маршрути OMP, TLOC і IPsec SA активними під час повторних спроб підключення DTLS/TLS. Нові зміни топології, підключення нових філій і ротація ключів призупиняються до повернення бодай одного Controller.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому граничні вузли Catalyst SD-WAN не потребують узгодження IKEv1/IKEv2 для побудови тунелів даних IPsec?',
          a: 'B1-B2: Ключі шифрування безпечно передаються всередині OMP через Controller. Деталі Senior: оскільки кожен граничний вузол уже має автентифікований взаємно шифрований керівний тунель DTLS/TLS до своїх Controllers, вузли локально генерують симетричні ключі IPsec і поширюють їх як атрибути анонсів TLOC в OMP — уникаючи проблем масштабування попарних IKE SA.',
          difficulty: 'Principal'
        },
        {
          q: 'Який ризик виникає, якщо два Controllers в одному регіоні мають прикріплені різні централізовані політики?',
          a: 'B1-B2: Філії можуть отримувати суперечливі маршрути залежно від того, який Controller вони використовують. Деталі Senior: вибір найкращого шляху OMP і застосування політики відбуваються на кожному Controller окремо. Розходження політик між Controllers порушує детерміноване спрямування hub-and-spoke, спричиняє асиметричні шляхи через міжмережеві екрани зі станом або непомітно відкидає префікси VPN extranet на частині майданчиків.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Catalyst SD-WAN Controller (vSmart) — refleksja tras OMP, stosowanie polityk i skalowanie',
      designBrief:
        'Zaprojektuj redundantne pary Catalyst SD-WAN Controller (vSmart) do refleksji tras Overlay Management Protocol (OMP), stosowania centralnych polityk, dystrybucji kluczy IPsec i obsługi rozległych sieci oddziałów.',
      overview:
        '**Cisco Catalyst SD-WAN Controller** (dawniej vSmart) to scentralizowana **płaszczyzna sterowania** — architektonicznie zbliżona do BGP Route Reflector połączonego z kompilatorem polityk i brokerem kluczy IPsec. Nie obsługuje ruchu danych użytkowników; zamiast tego każdy brzeg WAN utrzymuje stałe **tunele sterujące DTLS/TLS** z co najmniej dwoma Controllers w celu wymiany tras OMP, TLOC, tras usługowych oraz zaszyfrowanych kluczy płaszczyzny danych.',
      keyConcepts: [
        {
          term: 'Refleksja tras OMP bez pełnej siatki',
          detail:
            'Zamiast zestawiania sąsiedztw każdego brzegu z każdym innym, każdy węzeł brzegowy wysyła swoje lokalne trasy usługowe i TLOC raz przez OMP do swoich Controllers. Controllers wyliczają najlepsze ścieżki (domyślnie wysyłając do 4 ścieżek ECMP) i odbijają zatwierdzone trasy w dół — redukując sąsiedztwa płaszczyzny sterowania z `O(N^2)` do `O(N)`.'
        },
        {
          term: 'Centralny punkt egzekwowania polityk',
          detail:
            'Wszystkie **Centralized Control Policies** (hub-and-spoke, siatka regionalna, VPN extranet, filtrowanie TLOC) oraz **Centralized Data Policies** (dostarczane na brzegi przez OMP) są ewaluowane i egzekwowane przez Controllers. Polityki sterowania modyfikują rozgłaszane trasy jeszcze *zanim* trafią do routerów brzegowych.'
        },
        {
          term: 'Broker kluczy płaszczyzny danych IPsec',
          detail:
            'Brzegi WAN lokalnie generują klucze szyfrowania IPsec ESP i rozgłaszają je wewnątrz **atrybutów TLOC** w OMP przez zaszyfrowany kanał sterujący DTLS/TLS. Controllers odbijają te klucze do uprawnionych partnerów — eliminując negocjacje IKEv1/IKEv2 w sieci WAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Redundancja Active-Active i Graceful Restart',
          detail:
            'Wdrażaj Controllers w **parzystych parach redundantnych** (minimum 2 na region/fabric, skalując do 4–8+ dla dużych wdrożeń). Każdy brzeg łączy się z `max-control-connections` Controllers równocześnie. Jeśli *wszystkie* Controllers ulegną awarii jednocześnie, **OMP Graceful Restart** pozwala brzegom dalej przekazywać ruch na bazie zapamiętanych tras i kluczy przez konfigurowalny czas (domyślnie 12 godzin) podczas prób odnowienia łączności.'
        },
        {
          title: 'Spójność polityk pomiędzy parami Controllers',
          detail:
            'Wszystkie Controllers w tej samej domenie polityk **muszą** otrzymywać identyczne polityki centralne z Manager. Jeśli jeden Controller ma nieaktualną lub brakującą politykę, oddziały dostają niespójny obraz routingu zależnie od tego, który Controller wygra kryteria rozstrzygające OMP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie umieszczaj Controllers w ścieżce ruchu danych użytkowników ani nie nadsubskrybuj vCPU/RAM na hypervisorach utrzymujących Controllers. Wyczerpanie pamięci podczas masowego przełączania WAN może opóźnić przeliczanie tras OMP i wywołać ciche zatrzymanie zbieżności polityk w tysiącach lokalizacji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed aktywacją nowej centralnej polityki sterowania przetestuj ją na **zawężonej liście site-list** lub parze laboratoryjnej Controllers. Zachowaj nazwę poprzedniej aktywnej polityki w Manager, aby wycofanie sprowadzało się do pojedynczej dezaktywacji/ponownej aktywacji przywracającej poprzedni stan OMP w kilka sekund.'
        }
      ],
      cliTitles: [
        'Sprawdzenie sąsiedztw OMP i skali Controller (Simulated evidence)',
        'Weryfikacja wpływu centralnej polityki na trasy wychodzące brzegu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show omp summary` raportuje prawidłową liczbę tras i TLOC odpowiadającą skali floty, wszyscy partnerzy mają stan `up` w `show omp peers`, a `show policy from-vmanage` wskazuje zgodną wersję centralnych polityk sterowania i danych na każdym Controller w parze.',
      troubleshooting: [
        {
          symptom: 'Oddziały wykazują rozbieżny routing: połowa lokalizacji sięga do koncentratora DC bezpośrednio, a połowa zapętla się lub gubi ruch',
          causes: [
            'Centralna polityka wypchnęła się poprawnie na Controller-1, ale nie powiodła się lub pozostała nieaktualna na Controller-2.',
            'Brzegi w różnych Controller Groups mają niespójne wartości `send-path-limit` lub preferencji OMP.'
          ],
          resolution: [
            'Porównaj `show policy from-vmanage` na każdym węźle Controller w domenie.',
            'Aktywuj ponownie politykę centralną z Manager, aby wymusić identyczną kompilację, i sprawdź zgodność `show omp routes advertised` na obu Controllers.'
          ]
        },
        {
          symptom: 'Wysoki skok CPU na Controllers po regionalnej awarii ISP dotykającej jednocześnie 200 oddziałów',
          causes: [
            'Gwałtowna burza wycofań i ponownych rozgłoszeń TLOC/OMP przy agresywnych timerach BFD/hold.',
            'Niewystarczające zasoby vCPU/RAM lub „głośny sąsiad” na hoście ESXi/KVM utrzymującym VM Controller.'
          ],
          resolution: [
            'Zarezerwuj dedykowane vCPU/RAM z zerową nadsubskrypcją na hypervisorach utrzymujących Controllers.',
            'Zweryfikuj timery OMP Graceful Restart i rozłóż oddziały między Controller Groups, aby zmniejszyć promień rażenia pojedynczego Controller.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja polityk Controller i odporność Graceful Restart',
        objectives: [
          'Prześledzić trasę OMP od wejściowego cEdge przez Controller do wyjściowego cEdge',
          'Zweryfikować ciągłość przekazywania podczas symulowanej izolacji Controller'
        ],
        steps: [
          'Sprawdź `show sdwan omp routes vpn 10` na Branch-A i zapisz odebrany `FROM PEER` System IP kontrolera oraz atrybuty `TLOC`.',
          'Prześledź pasującą trasę na Controller-1 poleceniami `show omp routes received` oraz `show omp routes advertised`.',
          'Udokumentuj timer OMP Graceful Restart (`show sdwan omp summary`) i potwierdź czas przetrwania buforowanych tuneli danych przy nieosiągalności obu Controllers.'
        ]
      },
      interviewQA: [
        {
          q: 'Pod jakim względem Catalyst SD-WAN Controller (vSmart) przypomina architektonicznie BGP Route Reflector?',
          a: 'B1-B2: Zbiera trasy z każdego oddziału i rozsyła je dalej, dzięki czemu oddziały nie muszą zestawiać sąsiedztw między sobą. Szczegóły Senior: podobnie jak BGP RR, Controller terminuje sesje sterujące ze wszystkich brzegów w topologii gwiazdy `O(N)`, wykonuje wybór najlepszej ścieżki/ECMP (domyślnie 4 ścieżki), egzekwuje centralną politykę routingu i odbija zatwierdzone trasy OMP + TLOC + klucze IPsec bez udziału w ścieżce przekazywania danych.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z bieżącym ruchem oddziałów, jeśli oba Controllers staną się całkowicie nieosiągalne?',
          a: 'B1-B2: Istniejący ruch płynie dalej przez wiele godzin dzięki zapisanym trasom i mechanizmowi Graceful Restart. Szczegóły Senior: brzegi przechodzą w **OMP Graceful Restart** (domyślnie 12 godzin), utrzymując aktywne nauczone trasy OMP, TLOC i IPsec SA przy ponawianiu połączeń DTLS/TLS. Nowe zmiany topologii, przyłączanie nowych oddziałów i rotacja kluczy wstrzymują się do powrotu co najmniej jednego Controller.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego brzegi Catalyst SD-WAN nie potrzebują negocjacji IKEv1/IKEv2 do zestawiania tuneli danych IPsec?',
          a: 'B1-B2: Klucze szyfrowania są bezpiecznie wymieniane wewnątrz OMP przez Controller. Szczegóły Senior: ponieważ każdy brzeg ma już uwierzytelniony, wzajemnie szyfrowany tunel sterujący DTLS/TLS do swoich Controllers, węzły lokalnie generują symetryczne klucze IPsec i rozgłaszają je jako atrybuty ogłoszeń TLOC w OMP — unikając problemów skali parami zestawianych IKE SA.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie ryzyko powstaje, gdy dwa Controllers w tym samym regionie mają przypięte różne polityki centralne?',
          a: 'B1-B2: Oddziały mogą otrzymywać sprzeczne trasy w zależności od tego, z którego Controller korzystają. Szczegóły Senior: wybór najlepszej ścieżki OMP i egzekwowanie polityk odbywają się na każdym Controller niezależnie. Rozbieżność polityk między Controllers psuje deterministyczne kierowanie hub-and-spoke, wywołuje asymetryczne ścieżki przez zapory stanowe lub po cichu odrzuca prefiksy VPN extranet w części lokalizacji.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-arch-validator-vbond
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-validator-vbond',
    {
      title: 'Catalyst SD-WAN Validator (vBond) — оркестрація, проходження NAT, STUN і планування публічних IP',
      designBrief:
        'Спроєктуйте площину оркестрації Catalyst SD-WAN Validator (раніше vBond), забезпечивши доступність публічних IP, коректне виявлення NAT через STUN і передавання керування під час підключення за принципом нульової довіри.',
      overview:
        '**Cisco Catalyst SD-WAN Validator** (раніше vBond) — це площина оркестрації та **єдина початкова точка входу** для кожного граничного вузла WAN, що приєднується до фабрики. Він автентифікує пристрої за синхронізованим із Manager списком дозволених серійних номерів, виконує роль **сервера STUN** для визначення публічної IP:порту кожного вузла за NAT і роздає IP-адреси доступних Managers та Controllers — після чого граничні вузли підтримують лише мінімальне/тимчасове з’єднання оркестрації, доки не знадобиться повторна реєстрація.',
      keyConcepts: [
        {
          term: 'Єдиний компонент, якому потрібен публічний IP (прямо або через 1:1 Static NAT)',
          detail:
            'У фабриках із виходом в Інтернет Validator **повинен** мати публічно доступну IP-адресу (або перебувати за суворим 1:1 статичним NAT із переадресацією UDP 12346 та **без PAT**). Граничні вузли знаходять Validator через FQDN DNS (наприклад, `vbond.enterprise.example`), що дає змогу змінювати IP Controller/Manager без редагування конфігурацій філій.'
        },
        {
          term: 'Вбудований STUN і виявлення NAT',
          detail:
            'Коли граничний вузол підключається до Validator через DTLS (UDP 12346), Validator перевіряє спостережувану IP:порт джерела пакета та порівнює її з приватною IP:портом, переданою всередині корисного навантаження. Будь-яка невідповідність позначає вузол як такий, що перебуває за NAT, і запускає анонс `public-ip:public-port` усередині TLOC.'
        },
        {
          term: 'Контролер білого списку та `vbond <ip> local`',
          detail:
            'Validator **не** зберігає користувацьких маршрутів чи шаблонів конфігурацій. Він звіряє **Organization Name**, ланцюжок сертифікатів і серійний номер шасі зі списком дозволених номерів від Manager. Локальним Validator із двома NIC за 1:1 NAT потрібне ключове слово `local`, щоб коректно прив’язатися всередині DMZ.'
        }
      ],
      architectureDetails: [
        {
          title: 'Послідовність передавання площини керування',
          detail:
            'Крок 1: граничний вузол розв’язує FQDN Validator через DNS і відкриває DTLS UDP 12346. Крок 2: взаємна сертифікатна автентифікація + збіг Org Name + перевірка білого списку серійних номерів. Крок 3: Validator повертає списки публічних/приватних IP Manager та Controller і виконує виявлення STUN. Крок 4: граничний вузол знімає постійну залежність від Validator (підтримуючи мінімальний keepalive/перепідключення) і будує постійні сесії DTLS/TLS до Manager та Controllers.'
        },
        {
          title: 'HA з кількома Validator і доступність через приватний MPLS',
          detail:
            'Завжди розгортайте **щонайменше два Validator** в окремих доменах відмови (AZ/ЦОД) за єдиним FQDN із кількома A-записами DNS. Якщо граничні вузли підключаються через **приватний MPLS** без виходу в Інтернет, анонсуйте доступність Validator у MPLS або розгорніть приватні/гібридні Validator, доступні через обидва транспорти.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не розміщуйте Validator за **Symmetric NAT або PAT**, де порти джерела UDP змінюються для кожного адресата, і не жорстко задавайте сирі IP Validator у конфігураціях Day-0, якщо доступний FQDN. Symmetric NAT позбавляє Validator здатності анонсувати передбачуваний публічний порт для Controllers і віддалених вузлів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час міграції або заміни IP Validator спершу **додайте** нову IP-адресу Validator до A-запису DNS (тримайте низький TTL 60–300с), перевірте синхронізацію списку дозволених серійних номерів із Manager і дочекайтеся чистої реєстрації граничних вузлів перед виведенням та видаленням старої IP із DNS.'
        }
      ],
      cliTitles: [
        'Перевірка локальних властивостей Validator і дозволених серійних номерів (Simulated evidence)',
        'Шаблон конфігурації подвійного 1:1 NAT на VPN 0 Validator (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show orchestrator valid-vedges` перелічує авторизовані пари шасі/серійного номера зі статусом `valid`, `show orchestrator local-properties` показує узгоджений `organization-name` та дійсні кореневі/пристроєві сертифікати, а граничні вузли коректно проходять виявлення STUN.',
      troubleshooting: [
        {
          symptom: 'Нові граничні вузли WAN одразу зазнають збою налаштування керування з помилкою `vbond-unreachable` або тайм-аутом `STUN`',
          causes: [
            'Міжмережевий екран вище за течією виконує PAT замість статичного 1:1 NAT або блокує вхідний UDP 12346 до Validator.',
            'DNS на граничному вузлі не може розв’язати FQDN Validator або екран блокує UDP/53.'
          ],
          resolution: [
            'Перевірте `nslookup vbond.enterprise.example` із VPN 0 граничного вузла й підтвердьте отримання дійсних публічних IP Validator.',
            'Перевірте таблиці трансляції міжмережевого екрана на наявність суворого 1:1 static NAT на UDP 12346 без трансляції портів або інспекції ALG.'
          ]
        },
        {
          symptom: 'Validator відхиляє легітимний маршрутизатор філії з помилкою `CRTP` / `boardid` / `serial not valid`',
          causes: [
            'Список серійних номерів завантажено в Manager, але ніколи не синхронізовано з Validator.',
            'Розбіжність рядка `organization-name` (чутливого до регістру!) між конфігурацією Day-0 вузла та полем OU/O сертифіката Validator.'
          ],
          resolution: [
            'Переконайтеся, що `show orchestrator valid-vedges` на Validator містить точний chassis ID і серійний номер; виконайте `Send to Controllers` у Manager.',
            'Звірте `organization-name` символ за символом між Manager, Controllers, Validator та граничним маршрутизатором.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит проходження NAT через Validator і перемикання DNS',
        objectives: [
          'Розрізнити прив’язки публічної та приватної IP Validator за міжмережевим екраном 1:1 DMZ',
          'Перевірити поведінку відмовостійкого перемикання DNS A-запису з кількома IP'
        ],
        steps: [
          'Накресліть схему DMZ із Validator (`10.250.0.11/24`), трансльованим 1:1 у публічну IP `203.0.113.10` (діапазон документації RFC 5737) із дозволеним UDP 12346.',
          'Простежте IP:порт джерела в заголовку пакета проти IP:порту в корисному навантаженні для маршрутизатора філії за екраном PAT при підключенні до Validator.',
          'Складіть чек-лист перемикання DNS (TTL=60с) для заміни Validator-1 без переривання реєстрацій наявних граничних вузлів.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Validator (vBond) повинен мати публічну IP або 1:1 static NAT, тоді як Manager і Controllers іноді можуть залишатися приватними?',
          a: 'B1-B2: Validator — це перші двері, у які стукає кожен граничний вузол, тому він має бути доступним на передбачуваному порту. Деталі Senior: Validator виконує виявлення STUN і повідомляє вузлам адреси Managers та Controllers. Якщо Validator стоїть за PAT, трансляція портів UDP ламає симетричне виявлення вузлів. У гібридних проєктах після забезпечення публічної доступності Validator вузли Manager/Controllers можуть мати приватні IP, якщо доступні через приватний MPLS/VPN або власний 1:1 static NAT.',
          difficulty: 'Senior'
        },
        {
          q: 'Які саме перевірки безпеки виконує Validator перед тим, як познайомити граничний вузол із Controllers?',
          a: 'B1-B2: Він перевіряє сертифікат пристрою, Organization Name і список дозволених серійних номерів. Деталі Senior: Validator примусово виконує взаємну автентифікацію за сертифікатами DTLS, підписаними довіреним Root CA, перевіряє точний регістрочутливий збіг `organization-name` у subject сертифіката та звіряє chassis ID і серійний номер зі списком `valid-vedges`, синхронізованим із Manager.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ключове слово `local` змінює поведінку Validator у команді `vbond <ip> local`?',
          a: 'B1-B2: Воно вказує маршрутизатору Validator, що він *сам є* Validator, а не просто посилається на нього. Деталі Senior: кожен вузол SD-WAN має вказівник `vbond`. Зазначення `vbond <ip> local` активує роль оркестратора на цьому інтерфейсі, щоб він слухав реєстрації STUN/DTLS від граничних вузлів WAN, Managers і Controllers.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому використання FQDN для Validator значно краще за налаштування сирих IP-адрес на маршрутизаторах філій?',
          a: 'B1-B2: FQDN дозволяє додавати, переносити або замінювати Validator у DNS без редагування сотень філій. Деталі Senior: жорстко задані IP вимагають ручних змін шаблонів і конфігурацій початкового запуску під час міграції ЦОД або зміни IP у хмарі. Використання FQDN із кількома A-записами забезпечує автоматичне резервування й чисту міграцію життєвого циклу між регіонами.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Catalyst SD-WAN Validator (vBond) — orkiestracja, przechodzenie przez NAT, STUN i planowanie publicznych IP',
      designBrief:
        'Zaprojektuj płaszczyznę orkiestracji Catalyst SD-WAN Validator (dawniej vBond), zapewniając osiągalność publicznych IP, poprawne wykrywanie NAT przez STUN i przekazanie sterowania podczas przyłączania zgodnie z zasadą zerowego zaufania.',
      overview:
        '**Cisco Catalyst SD-WAN Validator** (dawniej vBond) to płaszczyzna orkiestracji oraz **jedyny początkowy punkt wejścia** dla każdego węzła brzegowego WAN dołączającego do fabricu. Uwierzytelnia urządzenia względem zsynchronizowanej z Manager listy dozwolonych numerów seryjnych, działa jako **serwer STUN** ujawniający publiczny adres IP:port każdego brzegu za NAT oraz rozsyła adresy IP dostępnych serwerów Manager i Controller — po czym brzegi utrzymują jedynie minimalne/przejściowe połączenie orkiestracji do czasu ewentualnej ponownej rejestracji.',
      keyConcepts: [
        {
          term: 'Jedyny element wymagający publicznego IP (bezpośrednio lub 1:1 Static NAT)',
          detail:
            'W środowiskach z dostępem do Internetu Validator **musi** posiadać publicznie osiągalny adres IP (lub znajdować się za ścisłym statycznym NAT 1:1 z przekierowaniem UDP 12346 i **bez PAT**). Brzegi odnajdują Validator przez nazwę FQDN w DNS (np. `vbond.enterprise.example`), co pozwala zmieniać adresy IP Controller/Manager bez modyfikowania konfiguracji oddziałów.'
        },
        {
          term: 'Wbudowany STUN i wykrywanie NAT',
          detail:
            'Gdy brzeg łączy się z Validator przez DTLS (UDP 12346), Validator odczytuje źródłowy adres IP:port pakietu i porównuje go z prywatnym IP:portem zgłoszonym wewnątrz ładunku. Każda rozbieżność oznacza obecność NAT i uruchamia rozgłaszanie `public-ip:public-port` wewnątrz TLOC.'
        },
        {
          term: 'Strażnik białej listy i `vbond <ip> local`',
          detail:
            'Validator **nie** przechowuje tras użytkowników ani szablonów konfiguracji. Weryfikuje **Organization Name**, łańcuch certyfikatów i numer seryjny chassis względem białej listy wysłanej przez Manager. Lokalne instancje Validator z dwoma NIC za NAT 1:1 wymagają słowa kluczowego `local`, aby prawidłowo powiązać usługę wewnątrz strefy DMZ.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencja przekazania płaszczyzny sterowania',
          detail:
            'Krok 1: brzeg rozwiązuje FQDN Validator przez DNS i otwiera DTLS UDP 12346. Krok 2: wzajemne uwierzytelnianie certyfikatem + zgodność Org Name + weryfikacja białej listy numerów seryjnych. Krok 3: Validator zwraca listy publicznych/prywatnych IP Manager i Controller oraz wykonuje wykrywanie STUN. Krok 4: brzeg zwalnia trwałą zależność od Validator (utrzymując minimalny keepalive/ponowne łączenie) i zestawia stałe sesje DTLS/TLS do Manager i Controllers.'
        },
        {
          title: 'HA wielu Validator i osiągalność w prywatnym MPLS',
          detail:
            'Zawsze wdrażaj **co najmniej dwa serwery Validator** w odrębnych domenach awarii (AZ/DC) pod jedną nazwą FQDN z wieloma rekordami A w DNS. Jeśli brzegi łączą się przez **prywatny MPLS** bez wyjścia do Internetu, rozgłaszaj osiągalność Validator w MPLS albo wdróż prywatne/hybrydowe Validator osiągalne przez oba transporty.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie umieszczaj Validator za **Symmetric NAT lub PAT**, gdzie źródłowe porty UDP zmieniają się dla każdego celu, i nie wpisuj na sztywno surowych IP Validator w konfiguracji Day-0, gdy dostępny jest FQDN. Symmetric NAT uniemożliwia Validator rozgłaszanie przewidywalnego portu publicznego do Controllers i zdalnych brzegów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Podczas migracji lub wymiany IP Validator najpierw **dodaj** nowy adres IP Validator do rekordu A DNS (utrzymaj niski TTL 60–300s), potwierdź synchronizację białej listy numerów seryjnych z Manager i zaczekaj na poprawną rejestrację brzegów przed wygaszeniem i usunięciem starego IP z DNS.'
        }
      ],
      cliTitles: [
        'Weryfikacja właściwości lokalnych Validator i dozwolonych numerów seryjnych (Simulated evidence)',
        'Wzorzec konfiguracji podwójnego NAT 1:1 na VPN 0 Validator (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show orchestrator valid-vedges` wymienia uprawnione pary chassis/numer seryjny ze statusem `valid`, `show orchestrator local-properties` wykazuje zgodny `organization-name` oraz ważne certyfikaty główne/urządzeń, a brzegi bezbłędnie kończą wykrywanie STUN.',
      troubleshooting: [
        {
          symptom: 'Nowe brzegi WAN natychmiast kończą zestawianie sterowania błędem `vbond-unreachable` lub przekroczeniem czasu `STUN`',
          causes: [
            'Zapora nadrzędna wykonuje PAT zamiast statycznego NAT 1:1 lub blokuje ruch przychodzący UDP 12346 do Validator.',
            'DNS brzegu nie rozwiązuje FQDN Validator albo zapora blokuje UDP/53.'
          ],
          resolution: [
            'Sprawdź `nslookup vbond.enterprise.example` z VPN 0 brzegu i potwierdź zwrócenie prawidłowych publicznych IP Validator.',
            'Zweryfikuj tablice translacji zapory pod kątem ścisłego statycznego NAT 1:1 na UDP 12346 bez translacji portów ani inspekcji ALG.'
          ]
        },
        {
          symptom: 'Validator odrzuca prawidłowy router oddziału błędem `CRTP` / `boardid` / `serial not valid`',
          causes: [
            'Lista numerów seryjnych została wgrana do Manager, lecz nigdy nie została zsynchronizowana z Validator.',
            'Niezgodny ciąg `organization-name` (wielkość liter ma znaczenie!) między konfiguracją Day-0 brzegu a polem OU/O certyfikatu Validator.'
          ],
          resolution: [
            'Upewnij się, że `show orchestrator valid-vedges` na Validator zawiera dokładny chassis ID i numer seryjny; uruchom `Send to Controllers` w Manager.',
            'Porównaj `organization-name` znak po znaku na Manager, Controllers, Validator i routerze brzegowym.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt przechodzenia przez NAT na Validator i przełączania DNS',
        objectives: [
          'Rozróżnić powiązania publicznego i prywatnego IP Validator za zaporą DMZ 1:1',
          'Zweryfikować zachowanie przełączania awaryjnego rekordu A DNS z wieloma adresami IP'
        ],
        steps: [
          'Narysuj schemat DMZ pokazujący Validator (`10.250.0.11/24`) zmapowany 1:1 na publiczne IP `203.0.113.10` (zakres dokumentacyjny RFC 5737) z dozwolonym UDP 12346.',
          'Prześledź źródłowy IP:port w nagłówku pakietu względem IP:portu w ładunku dla routera oddziału za zaporą PAT łączącego się z Validator.',
          'Przygotuj listę kontrolną przełączenia DNS (TTL=60s) w celu wymiany Validator-1 bez przerywania istniejących rejestracji brzegów.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Validator (vBond) musi mieć publiczne IP lub statyczny NAT 1:1, podczas gdy Manager i Controllers mogą czasem pozostać prywatne?',
          a: 'B1-B2: Validator jest pierwszym punktem kontaktu każdego brzegu i musi być osiągalny na przewidywalnym porcie. Szczegóły Senior: Validator wykonuje wykrywanie STUN i wskazuje brzegom lokalizację serwerów Manager oraz Controller. Jeśli Validator znajduje się za PAT, translacja portów UDP psuje symetryczne wykrywanie partnerów. W projektach hybrydowych po zapewnieniu publicznej osiągalności Validator serwery Manager/Controllers mogą używać prywatnych IP, jeśli są osiągalne przez prywatny MPLS/VPN lub własny statyczny NAT 1:1.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie dokładnie kontrole bezpieczeństwa wykonuje Validator przed skierowaniem brzegu do Controllers?',
          a: 'B1-B2: Sprawdza certyfikat urządzenia, Organization Name oraz listę dozwolonych numerów seryjnych. Szczegóły Senior: Validator wymusza wzajemne uwierzytelnianie certyfikatem DTLS podpisanym przez zaufany Root CA, weryfikuje dokładną zgodność wielkości liter `organization-name` w polu subject certyfikatu oraz sprawdza chassis ID i numer seryjny na białej liście `valid-vedges` zsynchronizowanej z Manager.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak słowo kluczowe `local` zmienia zachowanie Validator w poleceniu `vbond <ip> local`?',
          a: 'B1-B2: Informuje router Validator, że to on *sam jest* serwerem Validator, a nie tylko wskazuje na inny węzeł. Szczegóły Senior: każdy węzeł SD-WAN posiada wskaźnik `vbond`. Ustawienie `vbond <ip> local` aktywuje rolę demona orkiestracji na tym interfejsie, dzięki czemu nasłuchuje on rejestracji STUN/DTLS od brzegów WAN, Manager i Controllers.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego używanie FQDN dla Validator jest zdecydowanie preferowane względem wpisywania surowych adresów IP na routerach oddziałów?',
          a: 'B1-B2: FQDN pozwala dodawać, przenosić lub wymieniać serwery Validator w DNS bez zmian na setkach oddziałów. Szczegóły Senior: surowe adresy IP wymuszają ręczną edycję szablonów i plików rozruchowych podczas migracji DC lub zmiany adresacji w chmurze. Użycie FQDN z wieloma rekordami A zapewnia bezobsługowe przełączanie awaryjne i czyste migracje między regionami.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-arch-plane-separation
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-plane-separation',
    {
      title: 'Чотири площини та зони відмов адміністрування, керування, даних і оркестрації',
      designBrief:
        'Розкладіть Cisco Catalyst SD-WAN на чотири незалежні архітектурні площини — адміністрування, оркестрації, керування та даних. Зіставте протоколи, масштаби наслідків і матриці стійкості до відмов.',
      overview:
        'Визначальною перевагою **Cisco Catalyst SD-WAN** є суворе **розділення на 4 площини**. На відміну від монолітних маршрутизаторів, де зависання інтерфейсу адміністрування, помилки площини керування та пересилання пакетів мають спільну долю, SD-WAN ізолює **оркестрацію (Validator)**, **адміністрування (Manager)**, **керування (Controller)** і **дані (WAN Edge)** — тому інженери можуть *точно* спрогнозувати, що продовжить працювати, а що деградує під час збою будь-якої окремої площини.',
      keyConcepts: [
        {
          term: 'Ієрархія живучості',
          detail:
            'Площина даних (граничні маршрутизатори WAN, що пересилають користувацькі пакети IPsec) переживає **відмову Manager необмежено довго**, **відмову Validator необмежено довго** (для вже підключених вузлів) і **відмову Controller до завершення таймера OMP Graceful Restart** (типово 12 годин). Лише фізична втрата граничного вузла, збій underlay або прострочені сертифікати миттєво зупиняють трафік.'
        },
        {
          term: 'Зіставлення протоколів і транспортів',
          detail:
            'Оркестрація, керування й адміністрування працюють поверх **DTLS (UDP 12346–12426)** або **TLS (TCP 23456–23536)** за допомогою NETCONF, OMP і STUN. Площина даних працює поверх **IPsec ESP (UDP 4500/12346–12426)** або GRE із зондуванням живості **BFD** усередині кожного тунелю.'
        },
        {
          term: 'Чіткі межі безпеки',
          detail:
            'Компрометація одного граничного вузла філії **не** надає доступу до бази даних Manager і не дозволяє вузлу підробляти маршрути для неавторизованих VPN за умови застосування централізованих політик і сертифікатів нульової довіри. Керівний трафік ніколи не проходить усередині користувацьких VRF/VPN — він термінується суворо у **VPN 0** (транспорт) або позасмуговому **VPN 512**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ризики зв’язаності доменів відмов',
          detail:
            'Логічне розділення площин втрачає сенс, якщо архітектори **фізично розміщують** Manager, Controllers і Validators на *одному* гіпервізорі, *одному* PDU живлення, *одній* підмережі ЦОД або *одному* каналі ISP. Завжди розподіляйте резервовані пари між різними Availability Zones, хостами й ланцюгами живлення/мережі.'
        },
        {
          title: 'VPN 0 проти VPN 512 проти сервісних VPN',
          detail:
            '**VPN 0** переносить транспорт underlay та тунелі керування/даних. **VPN 512** призначений суворо для позасмугового адміністрування (SSH/SNMP/syslog/API) і ніколи не бере участі в OMP. **VPN 1–511 та 513–65527** ізолюють корпоративні, OT і гостьові VRF площини даних.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            '**Спільне завершення строку дії сертифіката** (Root CA або сертифіката Controller) є головною подією, що одночасно б’є по *кількох* площинах — блокуючи автентифікацію Validator, оновлення OMP на Controller і застосування конфігурацій із Manager в одну хвилю. Ставтеся до моніторингу PKI як до контролю доступності рівня Tier-0.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час діагностики чи зміни меж площин ізолюйте *одну площину за раз*: спершу перевірте доступність underlay у VPN 0, далі оркестрацію/STUN, потім керування/OMP і насамкінець дані/BFD/IPsec. Ніколи не перезапускайте всі площини й не скидайте всі керівні з’єднання наосліп на продуктивному концентраторі.'
        }
      ],
      cliTitles: [
        'Знімок стану 4 площин на маршрутизаторі cEdge (Simulated evidence)',
        'Перевірка ізоляції VPN 0 / VPN 512 / сервісних VPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): вивід чітко відображає всі чотири площини: Validator (`vbond`), Manager (`vmanage`), два Controllers (`vsmart`), сусідів OMP у стані `up` та активні тунелі BFD IPsec на транспортах VPN 0 із суворим відокремленням від VPN 512 і сервісних VPN.',
      comparisonTable: {
        title: 'Матриця впливу відмов 4 площин Catalyst SD-WAN',
        headers: ['Площина', 'Основний компонент', 'Протокол керування', 'Вплив при відмові (наявні вузли)', 'Вплив на нові філії'],
        rows: [
          ['Адміністрування', 'Manager (vManage)', 'NETCONF / HTTPS', 'Без впливу на пересилання; немає GUI/API/змін', 'Неможливо підключити або надіслати шаблони'],
          ['Оркестрація', 'Validator (vBond)', 'DTLS / STUN', 'Мінімальний (пересилання триває)', 'Заблоковано приєднання до фабрики'],
          ['Керування', 'Controller (vSmart)', 'OMP поверх DTLS/TLS', 'Виживає до таймера Graceful Restart (12h)', 'Неможливо вивчити маршрути чи ключі IPsec'],
          ['Даних', 'WAN Edge (cEdge/vEdge)', 'IPsec ESP + BFD', 'Миттєва втрата трафіку локального майданчика/концентратора', 'Н/З (кінцевий пристрій)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженери повідомляють, що «SD-WAN ліг», бо інтерфейс Manager GUI недоступний, хоча філії передають трафік',
          causes: [
            'Змішування відмови площини адміністрування з відмовою площини даних.',
            'Відсутність позасмугового моніторингу, що відрізняє синтетичні перевірки користувачів від статусу Manager UI.'
          ],
          resolution: [
            'Перевірте живе пересилання за допомогою ICMP/прикладних тестів у сервісних VPN і перегляньте `show sdwan bfd summary` безпосередньо через SSH/VPN 512.',
            'Спокійно відновіть кворум кластера Manager без перезавантаження справних Controllers чи граничних вузлів WAN.'
          ]
        },
        {
          symptom: 'Площина керування до Controllers у стані UP, але два майданчики не можуть обмінюватися пакетами даних користувачів',
          causes: [
            'Проміжний міжмережевий екран блокує порти UDP площини даних IPsec, тоді як керівний порт DTLS пройшов.',
            'Чорна діра MTU відкидає інкапсульовані пакети ESP розміром 1500 байтів, поки малі керівні пакети OMP проходять.'
          ],
          resolution: [
            'Перевірте `show sdwan bfd sessions` на наявність тунелів `down` і перегляньте лічильники втрат у `show sdwan tunnel statistics`.',
            'Протестуйте пінги ICMP із прапорцем DF у VPN 0 (`ping 198.51.100.1 size 1472 df-bit`) і дозвольте порти IPsec NAT-T/UDP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання відмов 4 площин та аудит радіуса ураження',
        objectives: [
          'Зіставити кожен компонент і порт із точною площиною SD-WAN',
          'Перевірити відсутність прихованих залежностей у топології з двома ЦОД'
        ],
        steps: [
          'Накресліть 4-рівневу архітектурну схему, розділивши Manager, Validator, Controller і WAN Edge між двома Availability Zones ЦОД.',
          'Позначте спільні точки відмови (кластер гіпервізорів, кореневий сертифікат CA, DNS-сервер, NTP-сервер, канал ISP).',
          'Складіть 4-кроковий ранбук тріажу, упорядкувавши перевірки відновлення від впливу на площину даних до інтерфейсу площини адміністрування.'
        ]
      },
      interviewQA: [
        {
          q: 'Якщо о 2:00 ночі одночасно відмовлять Manager, Validator та обидва Controllers, що станеться з активними дзвінками філій і трафіком ERP?',
          a: 'B1-B2: Активний трафік тимчасово продовжить працювати завдяки кешованим маршрутам і ключам шифрування на граничних вузлах WAN. Деталі Senior: пересилання даних зберігається до завершення таймера OMP Graceful Restart (типово 12 годин) або доки філія не перезавантажиться чи не втратить сесію IPsec underlay. Нові майданчики не зможуть приєднатися, оновлення маршрутів не поширюватимуться, а політики не можна буде застосувати до відновлення площин керування/оркестрації.',
          difficulty: 'Principal'
        },
        {
          q: 'Як добре спроєктована логічно 4-площинна мережа SD-WAN все одно може відмовити вся одразу?',
          a: 'B1-B2: Через спільну базову інфраструктуру, таку як один гіпервізор, один ISP або прострочений сертифікат Root CA. Деталі Senior: відмови спільного режиму порушують фізичну диверсифікацію — розміщення всіх контролерів на одному кластері vCenter/PDU, залежність від єдиної зони DNS без резервної або одночасне завершення строку дії корпоративного Root/Controller сертифіката руйнують кілька площин разом.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Catalyst SD-WAN резервує VPN 0 і VPN 512 замість змішування керівного й користувацького трафіку в одному VRF?',
          a: 'B1-B2: Щоб тримати underlay, позасмугове адміністрування та дані користувачів суворо ізольованими. Деталі Senior: VPN 0 ізолює транспорти WAN і кінцеві точки шифрованих тунелів, VPN 512 тримає SSH/SNMP/syslog поза OMP і доступом з Інтернету, а сервісні VPN (1–511, 513+) переносять сегментований корпоративний трафік без перетікання, якщо це явно не дозволено політикою.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому керівні з’єднання OMP можуть залишатися у стані `UP`, тоді як тунелі BFD площини даних перебувають у `DOWN`?',
          a: 'B1-B2: Площини керування та даних можуть іти різними шляхами або використовувати різні порти й розміри пакетів. Деталі Senior: керівні тунелі термінуються на Controllers (часто TCP 23456 або DTLS UDP 12346), тоді як тунелі даних працюють між граничними вузлами через IPsec ESP поверх UDP 12346–12426 / 4500. Міжмережевий екран, що блокує прямий UDP між філіями, невідповідність NAT або чорна діра MTU зупинять тунелі даних BFD, залишивши керівні з’єднання справними.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Cztery płaszczyzny i domeny awarii zarządzania, sterowania, danych i orkiestracji',
      designBrief:
        'Podziel Cisco Catalyst SD-WAN na cztery niezależne płaszczyzny architektury — zarządzania, orkiestracji, sterowania i danych. Przypisz do nich protokoły, zasięg skutków i macierze odporności na awarie.',
      overview:
        'Kluczową zaletą **Cisco Catalyst SD-WAN** jest ścisła **separacja 4 płaszczyzn**. W przeciwieństwie do monolitycznych routerów, gdzie zawieszenie UI zarządzania, błędy płaszczyzny sterowania i przekazywanie pakietów dzielą wspólny los, SD-WAN izoluje **orkiestrację (Validator)**, **zarządzanie (Manager)**, **sterowanie (Controller)** i **dane (WAN Edge)** — dzięki czemu inżynierowie mogą *precyzyjnie* przewidzieć, co działa dalej, a co ulega degradacji przy awarii dowolnej pojedynczej płaszczyzny.',
      keyConcepts: [
        {
          term: 'Hierarchia przeżywalności',
          detail:
            'Płaszczyzna danych (brzegi WAN przekazujące pakiety IPsec użytkowników) przetrwa **awarię Manager bezterminowo**, **awarię Validator bezterminowo** (dla już połączonych węzłów) oraz **awarię Controller do wygaśnięcia timera OMP Graceful Restart** (domyślnie 12 godzin). Jedynie utrata sprzętu brzegu, awaria underlay lub wygasłe certyfikaty natychmiast zatrzymują ruch.'
        },
        {
          term: 'Mapowanie protokołów i transportu',
          detail:
            'Orkiestracja, sterowanie i zarządzanie działają przez **DTLS (UDP 12346–12426)** lub **TLS (TCP 23456–23536)** z wykorzystaniem NETCONF, OMP i STUN. Płaszczyzna danych działa w oparciu o **IPsec ESP (UDP 4500/12346–12426)** lub GRE z sondowaniem żywotności **BFD** wewnątrz każdego tunelu.'
        },
        {
          term: 'Wyraźne granice bezpieczeństwa',
          detail:
            'Przejęcie pojedynczego brzegu oddziału **nie** daje dostępu do bazy danych Manager ani nie pozwala brzegowi fałszować tras dla nieuprawnionych VPN przy wdrożonych politykach centralnych i certyfikatach zero-trust. Ruch sterujący nigdy nie przechodzi przez VRF/VPN użytkowników — kończy się wyłącznie w **VPN 0** (transport) lub pozapasmowym **VPN 512**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ryzyko sprzężenia domen awarii',
          detail:
            'Logiczny podział płaszczyzn zawodzi, jeśli architekci **fizycznie kolokują** Manager, Controllers i Validators na *tym samym* pojedynczym hypervisorze, *tym samym* zasilaniu PDU, *tej samej* podsieci DC lub *tym samym* łączu ISP. Zawsze rozkładaj pary redundantne pomiędzy odrębne Availability Zones, hosty i tory zasilania/sieci.'
        },
        {
          title: 'VPN 0 vs VPN 512 vs Service VPN',
          detail:
            '**VPN 0** przenosi transport underlay oraz tunele sterowania/danych. **VPN 512** służy wyłącznie do zarządzania pozapasmowego (SSH/SNMP/syslog/API) i nigdy nie uczestniczy w OMP. **VPN 1–511 i 513–65527** izolują korporacyjne, OT i gościnne VRF płaszczyzny danych.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            '**Wspólne wygaśnięcie certyfikatu** (Root CA lub certyfikatu Controller) to najczęstsze zdarzenie uderzające w *wiele* płaszczyzn naraz — blokujące uwierzytelnianie Validator, odświeżanie OMP w Controller i wypychanie konfiguracji z Manager w jednej fali. Traktuj monitoring PKI jako mechanizm dostępności klasy Tier-0.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Podczas diagnostyki lub zmiany granic płaszczyzn izoluj *jedną płaszczyznę naraz*: najpierw zweryfikuj osiągalność underlay w VPN 0, potem orkiestrację/STUN, następnie sterowanie/OMP, a na końcu dane/BFD/IPsec. Nigdy nie restartuj wszystkich płaszczyzn ani nie czyść na ślepo wszystkich połączeń sterujących na produkcyjnym koncentratorze.'
        }
      ],
      cliTitles: [
        'Migawka kondycji 4 płaszczyzn na routerze cEdge (Simulated evidence)',
        'Weryfikacja izolacji VPN 0 / VPN 512 / Service VPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): wynik jednoznacznie odwzorowuje wszystkie cztery płaszczyzny: Validator (`vbond`), Manager (`vmanage`), dwa Controllers (`vsmart`), sąsiadów OMP w stanie `up` oraz aktywne tunele BFD IPsec na transportach VPN 0 przy ścisłym odseparowaniu od VPN 512 i Service VPN.',
      comparisonTable: {
        title: 'Macierz skutków awarii 4 płaszczyzn Catalyst SD-WAN',
        headers: ['Płaszczyzna', 'Główny komponent', 'Protokół sterowania', 'Skutek awarii (istniejące brzegi)', 'Wpływ na nowe oddziały'],
        rows: [
          ['Zarządzania', 'Manager (vManage)', 'NETCONF / HTTPS', 'Brak wpływu na przekazywanie; brak GUI/API/zmian', 'Brak możliwości przyłączenia i wysłania szablonów'],
          ['Orkiestracji', 'Validator (vBond)', 'DTLS / STUN', 'Minimalny (przekazywanie trwa)', 'Zablokowane dołączanie do fabricu'],
          ['Sterowania', 'Controller (vSmart)', 'OMP przez DTLS/TLS', 'Przetrwa do wygaśnięcia Graceful Restart (12h)', 'Brak nauki tras i kluczy IPsec'],
          ['Danych', 'WAN Edge (cEdge/vEdge)', 'IPsec ESP + BFD', 'Natychmiastowa przerwa ruchu lokalnego oddziału/koncentratora', 'Nd. (urządzenie końcowe)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynierowie zgłaszają „awarię SD-WAN”, bo GUI Manager jest nieosiągalne, mimo że oddziały przekazują ruch',
          causes: [
            'Mylenie awarii płaszczyzny zarządzania z awarią płaszczyzny danych.',
            'Brak monitoringu pozapasmowego odróżniającego syntetyczne sondy użytkowników od statusu UI Manager.'
          ],
          resolution: [
            'Zweryfikuj bieżące przekazywanie za pomocą sond ICMP/aplikacyjnych w Service VPN i sprawdź `show sdwan bfd summary` bezpośrednio przez SSH/VPN 512.',
            'Spokojnie przywróć kworum klastra Manager bez restartowania zdrowych Controllers ani brzegów WAN.'
          ]
        },
        {
          symptom: 'Płaszczyzna sterowania do Controllers jest UP, lecz dwie lokalizacje nie mogą wymieniać pakietów danych użytkowników',
          causes: [
            'Zapora pośrednia blokuje porty UDP płaszczyzny danych IPsec, podczas gdy port sterujący DTLS przeszedł.',
            'Czarna dziura MTU odrzuca enkapsulowane pakiety ESP o rozmiarze 1500 bajtów, gdy małe pakiety sterujące OMP przechodzą.'
          ],
          resolution: [
            'Sprawdź `show sdwan bfd sessions` pod kątem tuneli `down` oraz liczniki odrzuceń w `show sdwan tunnel statistics`.',
            'Przetestuj pingi ICMP z flagą DF przez VPN 0 (`ping 198.51.100.1 size 1472 df-bit`) i zezwól na porty IPsec NAT-T/UDP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja awarii 4 płaszczyzn i audyt promienia rażenia',
        objectives: [
          'Przyporządkować każdy komponent i port do właściwej płaszczyzny SD-WAN',
          'Zweryfikować brak ukrytych sprzężeń w topologii z dwoma DC'
        ],
        steps: [
          'Narysuj 4-warstwowy schemat architektury rozdzielający Manager, Validator, Controller i WAN Edge pomiędzy dwie Availability Zones DC.',
          'Zaznacz wspólne punkty awarii (klaster hypervisorów, certyfikat główny CA, serwer DNS, serwer NTP, łącze ISP).',
          'Napisz 4-etapowy runbook triażu porządkujący kroki odzyskiwania od wpływu na płaszczyznę danych do UI płaszczyzny zarządzania.'
        ]
      },
      interviewQA: [
        {
          q: 'Jeśli o 2:00 w nocy utracisz jednocześnie Manager, Validator i oba Controllers, co stanie się z aktywnymi połączeniami oddziałów i ruchem ERP?',
          a: 'B1-B2: Aktywny ruch działa tymczasowo dalej dzięki zapisanym trasom i kluczom szyfrowania na brzegach WAN. Szczegóły Senior: przekazywanie danych utrzymuje się do wygaśnięcia timera OMP Graceful Restart (domyślnie 12 godzin) albo do restartu oddziału lub utraty sesji IPsec underlay. Nowe lokalizacje nie mogą dołączyć, aktualizacje tras nie rozchodzą się, a polityk nie można wypchnąć do powrotu płaszczyzny sterowania/orkiestracji.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak dobrze zaprojektowany logicznie 4-płaszczyznowy SD-WAN może mimo wszystko ulec awarii jednocześnie w całości?',
          a: 'B1-B2: Poprzez wspólną infrastrukturę pod spodem, jak jeden hypervisor, jeden ISP albo wygasły certyfikat Root CA. Szczegóły Senior: awarie wspólnego trybu naruszają dywersyfikację fizyczną — uruchomienie wszystkich kontrolerów na jednym klastrze vCenter/PDU, oparcie się na jednej strefie DNS bez zapasowej lub jednoczesne wygaśnięcie korporacyjnego certyfikatu Root/Controller załamują wiele płaszczyzn naraz.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Catalyst SD-WAN rezerwuje VPN 0 i VPN 512 zamiast mieszać ruch sterujący i użytkowników w jednym VRF?',
          a: 'B1-B2: Aby utrzymać underlay, zarządzanie pozapasmowe i dane użytkowników w ścisłej izolacji. Szczegóły Senior: VPN 0 izoluje transporty WAN i punkty końcowe szyfrowanych tuneli, VPN 512 trzyma SSH/SNMP/syslog z dala od OMP i Internetu, a Service VPN (1–511, 513+) przenoszą segmentowany ruch korporacyjny bez przecieków, chyba że jawnie zezwala na to polityka.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego połączenia sterujące OMP mogą pozostawać w stanie `UP`, podczas gdy tunele BFD płaszczyzny danych są `DOWN`?',
          a: 'B1-B2: Płaszczyzny sterowania i danych mogą iść różnymi ścieżkami albo używać innych portów i rozmiarów pakietów. Szczegóły Senior: tunele sterujące kończą się na Controllers (często TCP 23456 lub DTLS UDP 12346), natomiast tunele danych działają między brzegami przez IPsec ESP na UDP 12346–12426 / 4500. Zapora blokująca bezpośredni UDP między oddziałami, niezgodność NAT lub czarna dziura MTU zabiją tunele danych BFD przy zachowaniu sprawnych połączeń sterujących.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 6. sdwan5d1-arch-hosting-models
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-hosting-models',
    {
      title: 'Моделі розміщення — Cisco Cloud, власне керування AWS/Azure, ізольована локальна мережа та MSP',
      designBrief:
        'Оцініть розміщення контролерів у хмарі Cisco, на IaaS AWS/Azure під керуванням замовника, в ізольованому локальному ЦОД і в багатоклієнтському середовищі MSP за відповідністю вимогам безпеки, суверенітетом даних, оновленнями та вартістю.',
      overview:
        'Перед розгортанням бодай одного граничного маршрутизатора WAN архітектори мають визначити, **де саме розташовуються площини адміністрування, оркестрації та керування**. Cisco підтримує чотири основні моделі розміщення — **Cisco-Hosted Cloud** (найпоширеніша), **Customer-Managed Public Cloud (AWS/Azure)**, **On-Premises / Air-Gapped Data Center** та **MSP Multi-Tenant** — кожна з яких балансує операційне навантаження, суверенітет даних, контроль оновлень і сувору мережеву ізоляцію.',
      keyConcepts: [
        {
          term: 'Cisco-Hosted Cloud (SaaS-керування)',
          detail:
            'Cisco експлуатує Manager, Controllers та Validators у регіонах AWS/Azure/FedRAMP із автоматизованою високою доступністю, резервним копіюванням і патчингом. Замовники отримують найшвидший старт і мінімальне операційне навантаження, зберігаючи контроль над вікнами оновлень і списками дозволів міжмережевих екранів.'
        },
        {
          term: 'Обмеження локального й ізольованого (Air-Gapped) розміщення',
          detail:
            'Оборонний сектор, банківська сфера, середовища OT/SCADA та суверенні хмари часто забороняють розміщення контролерів у публічній хмарі. Локальні розгортання потребують **виділених гіпервізорів, PKI на базі Enterprise Root CA, ручного PnP/початкового запуску (без хмари Cisco ZTP), ручної підготовки оновлень і незалежних майданчиків DR**.'
        },
        {
          term: 'IaaS AWS/Azure під керуванням замовника',
          detail:
            'Підприємства розгортають офіційні образи AMI/VHD контролерів Catalyst SD-WAN у власних хмарних підписках — отримуючи повний контроль над VPC peering, ключами шифрування, приватними каналами й вікнами змін, водночас самостійно відповідаючи за патчі ОС, резервні знімки та автоматизацію HA.'
        }
      ],
      architectureDetails: [
        {
          title: 'Компроміси регуляторної відповідності та суверенітету',
          detail:
            'Перевіряйте регуляторні вимоги на ранньому етапі: вимоги щодо резидентності даних GDPR, FedRAMP High, HIPAA або національні правила ізоляції енергетичних/залізничних OT-мереж визначають, чи дозволені метадані телеметрії Cisco Cloud, чи обов’язковим є **розміщення з прив’язкою до регіону або локально в ЦОД**.'
        },
        {
          title: 'Відповідальність за оновлення та життєвий цикл',
          detail:
            'У Cisco Cloud компанія Cisco супроводжує базову інфраструктуру й координує оновлення контролерів через запити на порталі. У моделях On-Prem/Customer-Cloud замовник самостійно виконує **сувору послідовність оновлень**: Validator → Manager → Controllers → WAN Edges, а також масштабування ресурсів гіпервізора/ВМ.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи **не** розгортайте локальні контролери в одному центрі обробки даних без резервного майданчика/AZ для DR. Втрата контролерів єдиного ЦОД позбавляє мережу можливості відновлення площини керування й застосування шаблонів саме під час аварійної події.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Розглядайте зміну моделі розміщення (наприклад, перехід із On-Prem на Cisco Cloud) як **проєкт заміни контролерів**: розгорніть нові хмарні контролери із синхронізованими списками серійних номерів та ланцюжками довіри PKI, додайте нові записи у FQDN Validator, мігруйте пілотні майданчики поступово та зберігайте старі контролери в режимі очікування лише для читання протягом 14 днів після переключення.'
        }
      ],
      cliTitles: [
        'Перевірка доступності хмарного або локального розміщення (Simulated evidence)',
        'Перевірка ланцюжка довіри в ізольованому локальному середовищі (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): DNS коректно розв’язує FQDN Validator у межах VPN 0, публічні/приватні IP контролерів відповідають обраній моделі розміщення, а ланцюжок сертифікатів Root CA проходить локальну перевірку навіть без доступу до публічного ZTP в Інтернеті в ізольованих середовищах.',
      comparisonTable: {
        title: 'Порівняння моделей розміщення контролерів Catalyst SD-WAN',
        headers: ['Критерій', 'Cisco-Hosted Cloud', 'AWS/Azure замовника', 'On-Prem / Air-Gapped', 'MSP Multi-Tenant'],
        rows: [
          ['Інфраструктурні й операційні витрати', 'Низькі (керує Cisco)', 'Середньо-високі (IaaS замовника)', 'Високі (обладнання + DR + PKI)', 'Низькі (керує MSP)'],
          ['Готовність до Air-Gapped / OT', 'Ні', 'Ні (крім приватного регіону)', 'Так (повна ізоляція)', 'Зазвичай ні'],
          ['Контроль оновлень', 'За графіком через Cisco', 'Повний контроль замовника', 'Повний контроль замовника', 'Вікно MSP'],
          ['Типовий PKI', 'Cisco Automated CA', 'Auto або Enterprise CA', 'Enterprise CA обов’язковий', 'Спільний/виділений CA'],
          ['Відповідальність за DR', 'SLA Cisco multi-AZ', 'IaC/multi-AZ замовника', 'Резервний ЦОД замовника', 'SLA провайдера MSP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Граничні вузли в ізольованій локальній мережі не завершують підключення й постійно фіксують HTTPS-запити до `ztp.cisco.com`',
          causes: [
            'cEdge із заводськими налаштуваннями намагається виконати Cisco PnP/ZTP через Інтернет, коли не надано локальний файл початкового запуску Day-0.',
            'Сертифікат Enterprise Root CA не було додано до пакета початкового запуску.'
          ],
          resolution: [
            'Надайте явний ручний/USB файл запуску `ciscosdwan.cfg`, що містить локальний IP/FQDN Validator, Org Name та Enterprise Root CA.',
            'Вимкніть невикористовуване хмарне виявлення PnP після підтвердження справності локального запуску.'
          ]
        },
        {
          symptom: 'Контролери в AWS під керуванням замовника втрачають синхронізацію кластера після оновлення VPC Security Group',
          causes: [
            'Вхідні правила між приватними підмережами кластера Manager випадково заблокували порти Kafka/Neo4j.',
            'Прив’язка Elastic IP/NAT змінилася після зупинки/запуску інстансу без статичного закріплення.'
          ],
          resolution: [
            'Перевірте AWS Security Groups / Azure NSG на наявність двосторонніх дозволів між приватними підмережами кластера.',
            'Закріпіть статичні Elastic IP на інтерфейсах ENI VPN 0 Validator/Controller і перевірте `show cluster-status`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця вибору моделі розміщення',
        objectives: [
          'Оцінити Cisco Cloud, AWS/Azure та On-Premises за критеріями відповідності, затримки та розміру команди',
          'Задокументувати точні залежності DR і PKI для ізольованого заводського майданчика'
        ],
        steps: [
          'Визначте 5 вагових коефіцієнтів: Суверенітет даних (30%), Можливості операційної команди (25%), Контроль оновлень (20%), Стійкість DR (15%), TCO (10%).',
          'Оцініть два сценарії: (A) глобальна роздрібна компанія з пріоритетом SaaS; (B) ізольована OT-мережа національної оборони/енергетики.',
          'Складіть перелік обов’язкових ручних передумов при виборі On-Premises Air-Gapped замість Cisco Cloud.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому більшість комерційних підприємств обирають Cisco-Hosted Cloud замість запуску контролерів локально?',
          a: 'B1-B2: Це позбавляє потреби купувати сервери, супроводжувати VMware HA та вручну виконувати резервне копіювання й оновлення контролерів. Деталі Senior: Cisco Cloud надає SLA відмовостійкості multi-AZ, автоматизовані процеси PKI, інтегроване підключення Cisco PnP/ZTP і нижчі операційні витрати — дозволяючи мережевим архітекторам зосередитися на політиках оверлею, сегментації та переключенні майданчиків замість життєвого циклу ВМ.',
          difficulty: 'Senior'
        },
        {
          q: 'Що змушує організацію обирати ізольоване локальне розміщення (On-Premises Air-Gapped) попри вищу операційну вартість?',
          a: 'B1-B2: Суворі регуляторні, оборонні вимоги або правила безпеки OT, що забороняють зовнішні хмарні підключення. Деталі Senior: середовища із жорсткими вимогами суверенітету даних, фізичною ізоляцією від Інтернету (енергомережі, секретні лабораторії) або обов’язковим внутрішнім CA не можуть використовувати `ztp.cisco.com` чи площини метаданих Cisco Cloud. Вони обмінюють зручність на повний фізичний, криптографічний і життєвий контроль.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка одна помилка руйнує аварійне відновлення в локальному розгортанні Catalyst SD-WAN?',
          a: 'B1-B2: Розміщення всіх контролерів в одному центрі обробки даних без резервного майданчика. Деталі Senior: хоча активні тунелі даних тимчасово виживають на кешованому стані, втрата єдиного ЦОД із Manager/Validator/Controllers унеможливлює будь-яке відновлення, підключення замінних маршрутизаторів чи зміну політик під час аварії. Завжди розносьте кластерні або резервні вузли Validator/Controller/Manager між двома географічно відокремленими доменами відмови.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли IaaS AWS/Azure під керуванням замовника має перевагу як над Cisco Cloud, так і над On-Premises?',
          a: 'B1-B2: Коли компанія вже має зрілу хмарну інфраструктуру й хоче повністю контролювати безпеку VPC, ключі та графік оновлень. Деталі Senior: зрілі хмарні організації із суворими політиками InfoSec щодо керування ключами, приватними магістралями DirectConnect/ExpressRoute та конвеєрами Terraform/IaC можуть розміщувати контролери у власному середовищі, уникаючи циклів оновлення локального обладнання ЦОД.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Modele hostingu — Cisco Cloud, samodzielnie zarządzane AWS/Azure, izolowane środowisko lokalne i MSP',
      designBrief:
        'Oceń hosting kontrolerów w chmurze Cisco, w IaaS AWS/Azure zarządzanym przez klienta, w izolowanym lokalnym DC i w środowisku wielu klientów MSP pod kątem zgodności z wymogami bezpieczeństwa, suwerenności danych, aktualizacji i kosztów.',
      overview:
        'Przed wdrożeniem choćby jednego routera brzegowego WAN architekci muszą zdecydować, **gdzie działają płaszczyzny zarządzania, orkiestracji i sterowania**. Cisco wspiera cztery główne modele hostingu — **Cisco-Hosted Cloud** (najczęstszy), **Customer-Managed Public Cloud (AWS/Azure)**, **On-Premises / Air-Gapped Data Center** oraz **MSP Multi-Tenant** — z których każdy równoważy nakład operacyjny, suwerenność danych, kontrolę aktualizacji i ścisłą izolację sieciową.',
      keyConcepts: [
        {
          term: 'Cisco-Hosted Cloud (sterowanie SaaS)',
          detail:
            'Cisco utrzymuje serwery Manager, Controllers i Validators w regionach AWS/Azure/FedRAMP z automatycznym HA, kopiami zapasowymi i łataniem systemu. Klienci zyskują najszybsze wdrożenie i niski narzut operacyjny, zachowując kontrolę nad oknami aktualizacji i listami dozwolonych adresów na zaporach.'
        },
        {
          term: 'Ograniczenia środowisk lokalnych i izolowanych (Air-Gapped)',
          detail:
            'Sektor obronny, bankowość, sieci OT/SCADA i chmury suwerenne często zabraniają hostingu kontrolerów w chmurze publicznej. Wdrożenia lokalne wymagają **dedykowanych hypervisorów, PKI opartego na Enterprise Root CA, ręcznego PnP/rozruchu (bez chmury Cisco ZTP), ręcznego przygotowania aktualizacji i niezależnych ośrodków DR**.'
        },
        {
          term: 'IaaS AWS/Azure zarządzane przez klienta',
          detail:
            'Przedsiębiorstwa uruchamiają oficjalne obrazy AMI/VHD kontrolerów Catalyst SD-WAN we własnych subskrypcjach chmurowych — uzyskując pełną kontrolę nad peeringiem VPC, kluczami szyfrowania, łączami prywatnymi i oknami zmian, ale samodzielnie odpowiadając za łatanie OS, migawki i automatyzację HA.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kompromisy zgodności regulacyjnej i suwerenności',
          detail:
            'Weryfikuj wymogi regulacyjne na wczesnym etapie: przepisy rezydencji danych GDPR, FedRAMP High, HIPAA czy krajowe reguły izolacji energetycznych/kolejowych sieci OT przesądzają, czy metadane telemetrii Cisco Cloud są dopuszczalne, czy obowiązkowy jest **hosting przypięty do regionu albo lokalny w DC**.'
        },
        {
          title: 'Własność aktualizacji i cyklu życia',
          detail:
            'W Cisco Cloud to Cisco zarządza warstwą infrastruktury i koordynuje aktualizacje kontrolerów przez zgłoszenia w portalu. W modelach On-Prem/Customer-Cloud klient samodzielnie pilnuje **ścisłej kolejności aktualizacji**: Validator → Manager → Controllers → WAN Edges oraz skalowania zasobów hypervisora/VM.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy **nie** wdrażaj lokalnych kontrolerów w jednym centrum danych bez zapasowego hosta/AZ dla DR. Utrata kontrolerów jedynego DC pozbawia sieć możliwości odzyskiwania płaszczyzny sterowania i wypychania szablonów dokładnie w momencie poważnej awarii.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Traktuj zmianę modelu hostingu (np. migrację z On-Prem do Cisco Cloud) jako **projekt wymiany kontrolerów**: wdróż nowe kontrolery w chmurze ze zsynchronizowanymi listami numerów seryjnych i łańcuchami zaufania PKI, dodaj nowe wpisy w FQDN Validator, migruj oddziały pilotażowe etapami i utrzymaj stare kontrolery w gotowości tylko do odczytu przez 14 dni po przełączeniu.'
        }
      ],
      cliTitles: [
        'Weryfikacja osiągalności hostingu chmurowego i lokalnego (Simulated evidence)',
        'Sprawdzenie łańcucha zaufania w izolowanym środowisku lokalnym (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): DNS poprawnie rozwiązuje FQDN Validator wewnątrz VPN 0, publiczne/prywatne adresy IP kontrolerów odpowiadają wybranemu modelowi hostingu, a łańcuch certyfikatów Root CA waliduje się lokalnie nawet przy zerowym dostępie do publicznego ZTP w Internecie w środowiskach izolowanych.',
      comparisonTable: {
        title: 'Porównanie modeli hostingu kontrolerów Catalyst SD-WAN',
        headers: ['Kryterium', 'Cisco-Hosted Cloud', 'AWS/Azure klienta', 'On-Prem / Air-Gapped', 'MSP Multi-Tenant'],
        rows: [
          ['Nakład na infrastrukturę i operacje', 'Niski (zarządza Cisco)', 'Średnio-wysoki (IaaS klienta)', 'Wysoki (sprzęt + DR + PKI)', 'Niski (zarządza MSP)'],
          ['Gotowość Air-Gapped / OT', 'Nie', 'Nie (chyba że region prywatny)', 'Tak (pełna izolacja)', 'Zazwyczaj nie'],
          ['Kontrola aktualizacji', 'Harmonogram przez Cisco', 'Pełna kontrola klienta', 'Pełna kontrola klienta', 'Okno serwisowe MSP'],
          ['Domyślne PKI', 'Cisco Automated CA', 'Auto lub Enterprise CA', 'Enterprise CA obowiązkowe', 'Współdzielone/dedykowane CA'],
          ['Odpowiedzialność za DR', 'SLA Cisco multi-AZ', 'IaC/multi-AZ klienta', 'Zapasowe DC klienta', 'SLA dostawcy MSP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Brzegi w izolowanej sieci lokalnej nie kończą przyłączania i logują ciągłe zapytania HTTPS do `ztp.cisco.com`',
          causes: [
            'cEdge z ustawieniami fabrycznymi próbuje uruchomić Cisco PnP/ZTP przez Internet, gdy nie dostarczono lokalnego pliku rozruchowego Day-0.',
            'Certyfikat Enterprise Root CA został pominięty w pakiecie rozruchowym.'
          ],
          resolution: [
            'Dostarcz jawny plik rozruchowy `ciscosdwan.cfg` ręcznie lub przez USB z lokalnym IP/FQDN Validator, Org Name oraz Enterprise Root CA.',
            'Wyłącz nieużywane wykrywanie chmurowe PnP po potwierdzeniu poprawnego rozruchu lokalnego.'
          ]
        },
        {
          symptom: 'Kontrolery w AWS zarządzanym przez klienta tracą synchronizację klastra po aktualizacji VPC Security Group',
          causes: [
            'Reguły przychodzące między prywatnymi podsieciami klastra Manager przypadkowo zablokowały porty Kafka/Neo4j.',
            'Powiązanie Elastic IP/NAT zmieniło się po zatrzymaniu/uruchomieniu instancji bez statycznego przypięcia.'
          ],
          resolution: [
            'Zweryfikuj AWS Security Groups / Azure NSG pod kątem dwukierunkowych zezwoleń między prywatnymi podsieciami klastra.',
            'Przypnij statyczne Elastic IP do interfejsów ENI VPN 0 serwerów Validator/Controller i sprawdź `show cluster-status`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz decyzyjna wyboru modelu hostingu',
        objectives: [
          'Ocenić Cisco Cloud, AWS/Azure oraz On-Premises według kryteriów zgodności, opóźnień i wielkości zespołu',
          'Udokumentować dokładne zależności DR i PKI dla izolowanej lokalizacji fabrycznej'
        ],
        steps: [
          'Zdefiniuj 5 wag decyzyjnych: Suwerenność danych (30%), Wydolność zespołu operacyjnego (25%), Kontrola aktualizacji (20%), Odporność DR (15%), TCO (10%).',
          'Oceń dwa scenariusze: (A) globalna sieć handlowa nastawiona na SaaS; (B) izolowana sieć OT sektora obronnego/energetycznego.',
          'Wypisz obowiązkowe wymagania ręczne przy wyborze On-Premises Air-Gapped zamiast Cisco Cloud.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego większość firm komercyjnych wybiera Cisco-Hosted Cloud zamiast utrzymywania kontrolerów lokalnie?',
          a: 'B1-B2: Eliminuje to zakup serwerów, utrzymanie VMware HA oraz rutynowe kopie zapasowe i łatanie kontrolerów. Szczegóły Senior: Cisco Cloud zapewnia odporność SLA multi-AZ, zautomatyzowane przepływy PKI, zintegrowane przyłączanie Cisco PnP/ZTP i niższy narzut operacyjny — pozwalając architektom sieci skupić się na politykach overlay, segmentacji i przełączeniach lokalizacji zamiast cyklu życia maszyn wirtualnych.',
          difficulty: 'Senior'
        },
        {
          q: 'Co zmusza organizację do wyboru izolowanego hostingu lokalnego (On-Premises Air-Gapped) mimo wyższych kosztów operacyjnych?',
          a: 'B1-B2: Rygorystyczne przepisy regulacyjne, obronne lub zasady bezpieczeństwa OT zakazujące połączeń z zewnętrzną chmurą. Szczegóły Senior: środowiska objęte ścisłą suwerennością danych, fizyczną separacją od Internetu (sieci energetyczne, laboratoria niejawne) czy nakazem własnego wewnętrznego CA nie mogą korzystać z `ztp.cisco.com` ani płaszczyzn metadanych Cisco Cloud. Zamieniają wygodę na pełną kontrolę fizyczną, kryptograficzną i cyklu aktualizacji.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki pojedynczy błąd niweczy odzyskiwanie po awarii we wdrożeniu lokalnym Catalyst SD-WAN?',
          a: 'B1-B2: Umieszczenie wszystkich kontrolerów w jednym centrum danych bez ośrodka zapasowego. Szczegóły Senior: choć aktywne tunele danych tymczasowo przetrwają na zapisanym stanie, utrata jedynego DC utrzymującego Manager/Validator/Controllers uniemożliwia jakiekolwiek odzyskiwanie, przyłączenie zapasowego routera czy zmianę polityki podczas awarii. Zawsze rozdzielaj węzły klastrowe lub zapasowe Validator/Controller/Manager między dwie geograficznie odrębne domeny awarii.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy IaaS AWS/Azure zarządzany przez klienta ma przewagę zarówno nad Cisco Cloud, jak i On-Premises?',
          a: 'B1-B2: Gdy firma ma już dojrzałą infrastrukturę chmurową i chce pełnej kontroli nad bezpieczeństwem VPC, kluczami oraz harmonogramem aktualizacji. Szczegóły Senior: dojrzałe chmurowo przedsiębiorstwa o ścisłych politykach InfoSec zarządzania kluczami, prywatnych szkieletach DirectConnect/ExpressRoute i potokach Terraform/IaC mogą utrzymywać kontrolery we własnej dzierżawie, unikając cykli wymiany sprzętu w lokalnym DC.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-arch-cedge-vs-vedge
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-cedge-vs-vedge',
    {
      title: 'cEdge (IOS-XE SD-WAN) і попередня платформа vEdge — архітектура, міграція й відмінності функцій',
      designBrief:
        'Порівняйте архітектури Cisco IOS-XE SD-WAN (cEdge) і попередньої Viptela OS (vEdge), охопивши механізми обробки пакетів, синтаксис CLI, відповідність функцій, міграцію обладнання наприкінці життєвого циклу (EoL) і роботу у двох режимах.',
      overview:
        'Попередні пристрої **vEdge** працювали під керуванням Viptela OS (мережевий стек на базі Linux) і сформували ранні розгортання Cisco SD-WAN, тоді як сучасні маршрутизатори **cEdge** (Catalyst 8200/8300/8500/8000V, ISR/ASR) працюють на **IOS-XE SD-WAN (Controller Mode)**. Сьогодні обладнання vEdge перебуває на етапі завершення життєвого циклу (EoL), тож cEdge є стратегічною корпоративною платформою — вона поєднує гнучкість оверлею SD-WAN із зрілим апаратним пересиланням IOS-XE QFP, TrustSec/MACsec, голосом/DSP і вбудованим AppQoE.',
      keyConcepts: [
        {
          term: 'IOS-XE Controller Mode проти Autonomous Mode',
          detail:
            'Кожна платформа Catalyst 8000 постачається з єдиним уніфікованим образом IOS-XE, здатним завантажуватися в **Autonomous Mode** (класичний CLI маршрутизатора) або **Controller Mode** (оверлей `sdwan` під керуванням Manager). Перемикання режимів потребує очищення/перезавантаження та відповідного ліцензування DNA.'
        },
        {
          term: 'Зміна синтаксису CLI та команд `show`',
          detail:
            'На vEdge команди розташовані на кореневому рівні (`show omp peers`, `show control connections`). На cEdge IOS-XE операційні команди SD-WAN мають префікс **`show sdwan`** (наприклад, `show sdwan omp peers`, `show sdwan control connections`), тоді як underlay та маршрутизація використовують звичний синтаксис IOS-XE (`show ip route vrf 10`).'
        },
        {
          term: 'Переваги відповідності функцій та апаратного забезпечення',
          detail:
            'cEdge додає корпоративні можливості IOS-XE, яких бракувало vEdge: апаратне **прискорення криптографії QFP**, **Umbrella/Sig**, **Snort IPS/UTD**, **SSL/TLS proxy**, **AppQoE/DRE**, **MACsec** та інтегровані **шлюзи SRST/голосу** — водночас Configuration Groups у Manager спрощують щоденну стандартизацію.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розділення демонів і шляху пакета на cEdge',
          detail:
            'На cEdge процес **IOSd** виконує класичну маршрутизацію (BGP/OSPF/VRF), тоді як **керівні демони SD-WAN** (`vdaemon`, `ompd`, `ftmd`) обслуговують керівні тунелі DTLS/TLS та OMP. Пересилання в площині даних виконується на **QFP/ESP** (Quantum Flow Processor) або **DPDK/vPath** (на C8000V) для детермінованої багатогігабітної пропускної здатності IPsec.'
        },
        {
          title: 'Блокування конфігурації та шаблони функцій',
          detail:
            'На відміну від vEdge, де локальні редагування CLI могли співіснувати з частковими шаблонами, cEdge у Controller Mode застосовує **суворе володіння конфігурацією через NETCONF/YANG**: зміни з Manager перезаписують конфліктні рядки CLI, якщо вони не виконуються в режимі діагностики лише для читання або через дозволені CLI-шаблони.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Під час міграції з vEdge на cEdge ретельно звіряйте **шифри шифрування, MTU, таймери BGP та паритет ZBFW/політик даних**. Деякі старі параметри CLI vEdge по-іншому відображаються всередині Feature Templates або Configuration Groups IOS-XE, що може призвести до непомітного дрейфу NAT/QoS при сліпому перенесенні.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Мігруйте майданчики через **паралельну підготовку**: залиште старий vEdge підключеним до резервних портів комутатора LAN/WAN із гіршою метрикою BGP/AS-Path prepend, поки прогріваєте замінний cEdge. Перемикніть пріоритет на ядрі майданчика у 15-хвилинному вікні та тримайте старий vEdge увімкненим 48 годин для миттєвого фізичного відкату.'
        }
      ],
      cliTitles: [
        'Порівняння операційних команд: vEdge проти cEdge (Simulated evidence)',
        'Перевірка режиму Controller Mode та стану апаратної платформи cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` підтверджує режим `Controller-Managed` на cEdge, команди `show sdwan` повертають ідентичні поля телеметрії керування/OMP/BFD, як на попередньому vEdge, а завантаження CPU й пам’яті control-processor залишається в нормі.',
      troubleshooting: [
        {
          symptom: 'Оператор вводить `show omp peers` на cEdge й отримує `% Invalid input detected`',
          causes: [
            'Звичка до синтаксису CLI vEdge без ключового слова `sdwan` на IOS-XE.',
            'Маршрутизатор випадково завантажився в Autonomous Mode замість Controller Mode.'
          ],
          resolution: [
            'Додавайте префікс `show sdwan` до операційних команд SD-WAN (`show sdwan omp peers`).',
            'Перевірте `show version | include Mode`; якщо це Autonomous Mode, виконуйте `controller-mode enable` лише у планове вікно обслуговування (стирає конфігурацію!).'
          ]
        },
        {
          symptom: 'Після міграції cEdge скидає дзвінки VoIP/SIP, які бездоганно працювали на заміненому vEdge',
          causes: [
            'Поведінка інспекції NAT/SIP або ZBFW ALG у IOS-XE відрізняється від типових параметрів Viptela OS.',
            'Шаблон політики чергування QoS не збігається з номінальною швидкістю фізичного інтерфейсу чи шейпером.'
          ],
          resolution: [
            'Порівняйте активні налаштування ZBFW/SIP-інспекції та шейпера QoS на cEdge зі старою конфігурацією vEdge.',
            'Вимкніть небажаний SIP ALG, якщо медіа/сигналізація термінується на внутрішніх SBC, і перевірте відкидання вихідного policy-map через `show policy-map interface`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит відповідності при міграції з vEdge на cEdge',
        objectives: [
          'Перекласти фрагмент конфігурації попереднього vEdge в еквіваленти шаблонів IOS-XE cEdge',
          'Перевірити нульовий простій при заміні з двома маршрутизаторами через пріоритет BGP'
        ],
        steps: [
          'Перелічіть 6 операційних CLI-команд, префікс яких змінюється між vEdge і cEdge (`control`, `omp`, `bfd`, `app-route`, `certificate`, `tunnel`).',
          'Задокументуйте різницю поведінки завантаження між Autonomous Mode і Controller Mode на Catalyst 8300.',
          'Складіть чек-лист переключення/відкату для заміни маршрутизатора філії vEdge1000 на Catalyst 8200-1N-4T.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому полягає принципова архітектурна різниця між попереднім vEdge і Catalyst cEdge?',
          a: 'B1-B2: vEdge працює на Viptela OS, тоді як cEdge працює на Cisco IOS-XE у режимі Controller Mode на обладнанні Catalyst/ISR/ASR. Деталі Senior: cEdge об’єднує керівні демони SD-WAN (`vdaemon`, `ompd`, `ftmd`) із маршрутизацією IOS-XE (IOSd) і апаратним пересиланням QFP, відкриваючи доступ до корпоративних сервісів на кшталт Snort IPS, SSL proxy, AppQoE/DRE, MACsec та інтегрованої телефонії на єдиному універсальному образі ПЗ.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається операційно при запуску `controller-mode enable` на маршрутизаторі IOS-XE в Autonomous Mode?',
          a: 'B1-B2: Це перемикає маршрутизатор у режим SD-WAN і стирає його локальну початкову конфігурацію. Деталі Senior: перехід між Autonomous і Controller Mode ініціює перезавантаження, ініціалізує сховище даних SD-WAN YANG/NETCONF та очікує підключення через PnP/ZTP або файл початкового запуску `ciscosdwan.cfg` — тож завжди зберігайте резервну копію конфігурації та плануйте вікно обслуговування.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженери часто стикаються з неочікуваними нюансами під час заміни обладнання vEdge на cEdge?',
          a: 'B1-B2: Деякі типові параметри CLI для міжмережевих екранів, NAT і QoS поводяться по-різному у Viptela OS та IOS-XE. Деталі Senior: хоча OMP і маршрутизація оверлею залишаються сумісними у змішаних фабриках vEdge/cEdge, IOS-XE відрізняється іменуванням інтерфейсів, одиницями шейпінгу/смуги пропускання QoS, типовими налаштуваннями інспекції ZBFW/SIP і мапінгом змінних шаблонів — що вимагає перевірки на пілотному майданчику перед масовим тиражуванням.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи можуть старі vEdge і сучасні cEdge співіснувати в одній фабриці Catalyst SD-WAN під час багаторічної міграції?',
          a: 'B1-B2: Так, вони безперешкодно взаємодіють через ті самі Controllers і фабрику OMP. Деталі Senior: обидві платформи використовують однакові протоколи керування DTLS/TLS, атрибути OMP і фреймінг площини даних IPsec за умови, що версії ПЗ перебувають у межах офіційної матриці сумісності Cisco (наприклад, Controllers 20.9/20.12 обслуговують змішані 17.9/17.12 cEdge та підтримувані релізи vEdge).',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'cEdge (IOS-XE SD-WAN) a starsza platforma vEdge — architektura, migracja i różnice funkcjonalne',
      designBrief:
        'Porównaj architektury Cisco IOS-XE SD-WAN (cEdge) i starszego systemu Viptela OS (vEdge), uwzględniając mechanizmy przetwarzania pakietów, składnię CLI, zgodność funkcji, migrację sprzętu u kresu cyklu życia (EoL) i pracę w dwóch trybach.',
      overview:
        'Starsze urządzenia **vEdge** pracowały na systemie Viptela OS (stos sieciowy oparty na Linuksie) i tworzyły wczesne wdrożenia Cisco SD-WAN, natomiast współczesne routery **cEdge** (Catalyst 8200/8300/8500/8000V, ISR/ASR) działają pod kontrolą **IOS-XE SD-WAN (Controller Mode)**. Obecnie sprzęt vEdge osiąga koniec cyklu życia (EoL), czyniąc cEdge strategiczną platformą korporacyjną — łączącą zwinność nakładki SD-WAN z dojrzałym sprzętowym przekazywaniem IOS-XE QFP, TrustSec/MACsec, głosem/DSP i natywnym AppQoE.',
      keyConcepts: [
        {
          term: 'IOS-XE Controller Mode a Autonomous Mode',
          detail:
            'Każda platforma Catalyst 8000 jest dostarczana z jednym zunifikowanym obrazem IOS-XE zdolnym do uruchomienia w **Autonomous Mode** (klasyczny CLI routera) lub **Controller Mode** (nakładka `sdwan` zarządzana przez Manager). Zmiana trybu wymaga wyczyszczenia konfiguracji, restartu i właściwego licencjonowania DNA.'
        },
        {
          term: 'Zmiana składni CLI i poleceń `show`',
          detail:
            'Na vEdge polecenia znajdują się na poziomie głównym (`show omp peers`, `show control connections`). Na cEdge IOS-XE polecenia operacyjne SD-WAN poprzedza się prefiksem **`show sdwan`** (np. `show sdwan omp peers`, `show sdwan control connections`), podczas gdy underlay i routing korzystają ze znanych komend IOS-XE (`show ip route vrf 10`).'
        },
        {
          term: 'Przewagi funkcjonalne i sprzętowe',
          detail:
            'cEdge wnosi funkcje korporacyjne IOS-XE nieobecne w vEdge: sprzętową **akcelerację krypto QFP**, **Umbrella/Sig**, **Snort IPS/UTD**, **SSL/TLS proxy**, **AppQoE/DRE**, **MACsec** oraz zintegrowane **bramki SRST/głosowe** — przy jednoczesnym uproszczeniu codziennej standaryzacji przez Configuration Groups w Manager.'
        }
      ],
      architectureDetails: [
        {
          title: 'Podział demonów i ścieżki pakietów na cEdge',
          detail:
            'Na cEdge proces **IOSd** obsługuje tradycyjny routing (BGP/OSPF/VRF), natomiast **demony sterujące SD-WAN** (`vdaemon`, `ompd`, `ftmd`) obsługują tunele sterujące DTLS/TLS i OMP. Przekazywanie płaszczyzny danych odbywa się w układzie **QFP/ESP** (Quantum Flow Processor) lub **DPDK/vPath** (na C8000V), zapewniając deterministyczną wielogigabitową przepustowość IPsec.'
        },
        {
          title: 'Blokowanie konfiguracji i szablony funkcji',
          detail:
            'W przeciwieństwie do vEdge, gdzie lokalne poprawki CLI mogły współistnieć z częściowymi szablonami, cEdge w Controller Mode stosuje **ścisłą własność konfiguracji NETCONF/YANG**: zmiany wypychane z Manager nadpisują kolidujące wiersze CLI, o ile nie są wykonywane w trybie diagnostyki tylko do odczytu lub autoryzowanych szablonach CLI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Podczas migracji z vEdge na cEdge dokładnie sprawdź **szyfry, MTU, timery BGP oraz parytet ZBFW/polityk danych**. Niektóre starsze parametry CLI vEdge mapują się inaczej w Feature Templates lub Configuration Groups IOS-XE, powodując subtelny dryf NAT/QoS przy ślepym przepisaniu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Migruj lokalizacje poprzez **równoległe przygotowanie (parallel staging)**: pozostaw stary vEdge okablowany do zapasowych portów przełącznika LAN/WAN z gorszą metryką BGP/AS-Path prepend, wygrzewając zastępczy cEdge. Przełącz preferencję w rdzeniu lokalizacji w 15-minutowym oknie i zostaw stary vEdge pod napięciem przez 48 godzin na potrzeby natychmiastowego fizycznego wycofania.'
        }
      ],
      cliTitles: [
        'Porównanie poleceń operacyjnych: vEdge vs cEdge (Simulated evidence)',
        'Weryfikacja trybu Controller Mode i stanu sprzętowego cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` potwierdza tryb `Controller-Managed` na cEdge, polecenia `show sdwan` zwracają identyczne pola telemetrii sterowania/OMP/BFD jak starszy vEdge, a obciążenie CPU i pamięci control-processor pozostaje w normie.',
      troubleshooting: [
        {
          symptom: 'Operator wpisuje `show omp peers` na cEdge i otrzymuje błąd `% Invalid input detected`',
          causes: [
            'Przyzwyczajenie do składni CLI vEdge bez słowa kluczowego `sdwan` na IOS-XE.',
            'Router przypadkowo uruchomił się w Autonomous Mode zamiast Controller Mode.'
          ],
          resolution: [
            'Poprzedzaj operacyjne polecenia SD-WAN prefiksem `show sdwan` (`show sdwan omp peers`).',
            'Sprawdź `show version | include Mode`; jeśli jest Autonomous, uruchom `controller-mode enable` wyłącznie w zaplanowanym oknie serwisowym (czyści konfigurację!).'
          ]
        },
        {
          symptom: 'Zmigrowany cEdge zrywa połączenia VoIP/SIP, które działały poprawnie na zastąpionym vEdge',
          causes: [
            'Domyślne zachowanie inspekcji NAT/SIP lub ZBFW ALG w IOS-XE różni się od Viptela OS.',
            'Szablon polityki kolejkowania QoS nie został odwzorowany identycznie do przepustowości interfejsu fizycznego lub shapera.'
          ],
          resolution: [
            'Porównaj aktywną konfigurację inspekcji ZBFW/SIP oraz shapera QoS na cEdge ze starą konfiguracją vEdge.',
            'Wyłącz niepożądany SIP ALG, jeśli media/sygnalizacja kończą się na wewnętrznych SBC, i zweryfikuj odrzucenia wyjściowego policy-map przez `show policy-map interface`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt parytetu migracji z vEdge do cEdge',
        objectives: [
          'Przetłumaczyć fragment konfiguracji starszego vEdge na odpowiedniki szablonów IOS-XE cEdge',
          'Zweryfikować zerową przerwę podczas podmiany dwóch routerów sterowanej metryką BGP'
        ],
        steps: [
          'Wypisz 6 operacyjnych poleceń CLI, których prefiks zmienia się między vEdge a cEdge (`control`, `omp`, `bfd`, `app-route`, `certificate`, `tunnel`).',
          'Udokumentuj różnicę zachowania rozruchowego między Autonomous Mode a Controller Mode na Catalyst 8300.',
          'Przygotuj listę kontrolną przełączenia i wycofania dla wymiany oddziałowego vEdge1000 na Catalyst 8200-1N-4T.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest zasadnicza różnica architektoniczna między starszym vEdge a Catalyst cEdge?',
          a: 'B1-B2: vEdge działa na Viptela OS, podczas gdy cEdge pracuje na Cisco IOS-XE w trybie Controller Mode na sprzęcie Catalyst/ISR/ASR. Szczegóły Senior: cEdge łączy demony sterujące SD-WAN (`vdaemon`, `ompd`, `ftmd`) z routingiem IOS-XE (IOSd) oraz sprzętowym przekazywaniem QFP, udostępniając natywne usługi korporacyjne jak Snort IPS, SSL proxy, AppQoE/DRE, MACsec i zintegrowany głos na jednym uniwersalnym obrazie oprogramowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się operacyjnie po wpisaniu `controller-mode enable` na routerze IOS-XE w Autonomous Mode?',
          a: 'B1-B2: Przełącza router w tryb SD-WAN i kasuje lokalną konfigurację startową. Szczegóły Senior: przejście między Autonomous a Controller Mode wymusza restart, inicjalizuje magazyn danych SD-WAN YANG/NETCONF i oczekuje na przyłączenie przez PnP/ZTP lub plik rozruchowy `ciscosdwan.cfg` — dlatego zawsze rób kopię konfiguracji i planuj okno serwisowe.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynierowie często napotykają subtelne niespodzianki podczas wymiany sprzętu vEdge na cEdge?',
          a: 'B1-B2: Część domyślnych ustawień CLI zapór, NAT i QoS zachowuje się inaczej w Viptela OS niż w IOS-XE. Szczegóły Senior: chociaż OMP i routing overlay pozostają interoperacyjne w mieszanych fabricach vEdge/cEdge, IOS-XE różni się nazewnictwem interfejsów, jednostkami shapingu/pasma QoS, domyślną inspekcją ZBFW/SIP oraz mapowaniem zmiennych szablonów — co wymaga walidacji na lokalizacji pilotażowej przed masowym wdrożeniem.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy starsze vEdge i współczesne cEdge mogą współistnieć w tym samym fabricu Catalyst SD-WAN podczas wieloletniej migracji?',
          a: 'B1-B2: Tak, komunikują się płynnie przez te same Controllers i fabric OMP. Szczegóły Senior: obie platformy dzielą identyczne protokoły sterujące DTLS/TLS, atrybuty OMP i ramkowanie płaszczyzny danych IPsec, o ile wersje oprogramowania mieszczą się we wspieranej macierzy zgodności Cisco (np. Controllers 20.9/20.12 obsługujące mieszane 17.9/17.12 cEdge i wspierane wydania vEdge).',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-arch-platform-c8200-c8300
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-platform-c8200-c8300',
    {
      title: 'Вибір Catalyst 8200 і 8300 для філій — пропускна здатність IPsec, AppQoE, пам’ять і ліцензії',
      designBrief:
        'Точно доберіть граничні платформи Catalyst 8200, 8200L і 8300 для філій за пропускною здатністю шифрованого трафіку SD-WAN із профілем IMIX, обмеженнями RAM для AppQoE/UTD, можливостями розширення NIM/SM та рівнями DNA Advantage/Premier.',
      overview:
        'Паспортні показники «пропускної здатності CEF» суттєво завищують реальну ємність філії, щойно ви вмикаєте **шифрування IPsec, профіль пакетів IMIX, NAT, Zone-Based Firewall (ZBFW), Snort IPS (UTD) та SSL proxy**. Грамотний підбір **Catalyst 8200 / 8200L / 8300** поєднує *двонаправлену шифровану пропускну здатність SD-WAN*, *вимоги до DRAM для інтегрованої безпеки/AppQoE*, *щільність інтерфейсів (1G проти 10G SFP+)* і *рівні ліцензування DNA (Essentials/Advantage/Premier)*.',
      keyConcepts: [
        {
          term: 'Сімейства C8200L проти C8200-1N-4T проти C8300',
          detail:
            '**C8200L** підходить для компактних мікрофілій (~500 Mbps–1 Gbps, без запасу під контейнери UTD/AppQoE за повного навантаження). **C8200-1N-4T** обслуговує малі й середні філії (цільовий 1 Gbps SD-WAN, 1 слот NIM, 4 порти 1G). **C8300** (1RU/2RU, варіанти 1N/2N/SM) живить великі філії та малі регіональні концентратори завдяки **10G SFP+**, потужнішій криптографії QFP і сховищу для контейнерів.'
        },
        {
          term: 'Підбір DRAM і SSD для Security/AppQoE',
          detail:
            'Чиста маршрутизація SD-WAN працює на 8 GB DRAM. Увімкнення **UTD (Snort IPS), URL-фільтрації, SSL Proxy або AppQoE (TCP Optimization/DRE)** вимагає **16–32 GB DRAM** та модуля M.2 SSD/NVMe для розміщення контейнерів IOx і кешу DRE без вичерпання пам’яті площини керування.'
        },
        {
          term: 'Ліцензування смуги пропускання та рівні підписок',
          detail:
            'Ліцензії Cisco Catalyst SD-WAN поєднують **рівень смуги пропускання** (T0–T4 / обмеження швидкості) та **рівень функцій**: **DNA Essentials** (базовий оверлей/безпека), **DNA Advantage** (необмежені VPN, AAR, Cloud OnRamp, AppQoE) і **DNA Premier** (додає пакети Umbrella SIG/розширеного захисту).'
        }
      ],
      architectureDetails: [
        {
          title: 'Двонаправлена IMIX проти однонаправленої пропускної здатності',
          detail:
            'У специфікаціях часто наводять показники **1400-байтового однонаправленого** або нешифрованого трафіку. Реальні філії генерують **IMIX** (суміш кадрів 64/594/1518 байтів) із повнодуплексним шифрованим потоком. Завжди закладайте **щонайменше 30–40% запасу** понад піковий виміряний шифрований трафік — особливо при одночасній роботі ZBFW + DPI + IPS.'
        },
        {
          title: 'Резервні блоки живлення та різноманіття інтерфейсів',
          detail:
            'C8200-1N-4T має один фіксований блок живлення (що вимагає пари маршрутизаторів для апаратної HA на критичних об’єктах). Шасі C8300 підтримують **два змінні блоки живлення**, що робить їх обов’язковими для флагманських офісів, лікарень і заводів із резервованими лініями PDU.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не розгортайте **SSL Proxy + Snort IPS** на C8200L із 8 GB RAM в очікуванні повної швидкості 1 Gbps. Увімкнення глибокої інспекції пакетів без достатньої DRAM/vCPU спричиняє різке падіння пропускної здатності (часто >60%) і ризик завершення контейнерів безпеки IOx механізмом Linux OOM killer.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо філія досягає меж криптографії QFP або DRAM після активації політик безпеки, **негайно відокремте важку інспекцію**: спрямуйте масовий довірений SaaS напряму на хмарний SSE/Umbrella, коректно вимкніть локальний контейнер SSL Proxy/UTD через шаблон функцій і заплануйте впорядковану заміну обладнання на C8300.'
        }
      ],
      cliTitles: [
        'Аудит запасу апаратних ресурсів і криптонавантаження філії (Simulated evidence)',
        'Перевірка контейнерів AppQoE / IOx і рівня ліцензії (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): утилізація datapath QFP залишається нижчою за 70% у години пік, `show memory statistics` показує достатній запас вільної пам’яті Processor та IOx, а `show license summary` відображає авторизований рівень DNA Advantage/Premier відповідно до розгорнутих функцій.',
      troubleshooting: [
        {
          symptom: 'Філія на каналі DIA 1 Gbps впирається приблизно в 300 Mbps із високою затримкою після ввімкнення UTD/IPS',
          causes: [
            'Обладнання підбирали за нешифрованим показником CEF 1400B, а не за шифрованим профілем IMIX + інспекцією IPS/SSL.',
            'Насичення QFP CPU викликає tail-drop і повторні передавання TCP.'
          ],
          resolution: [
            'Перевірте `show platform hardware qfp active datapath utilization` під час навантажувального тесту.',
            'Винесіть важку інспекцію TLS/IPS у хмарний SSE (Umbrella/Zscaler) або оновіть платформу з C8200L/C8200 на C8300 із належним запасом криптографії.'
          ]
        },
        {
          symptom: 'Сервіс AppQoE / DRE не запускається на граничному cEdge філії',
          causes: [
            'Відсутній модуль накопичувача SSD/NVMe, потрібний для кешування DRE.',
            'Платформа має лише 8 GB DRAM замість мінімальних 16–32 GB для контейнерів AppQoE.'
          ],
          resolution: [
            'Виконайте `show app-hosting list` та `dir harddisk:` / `show platform resources`, щоб перевірити наявність SSD і вільної RAM.',
            'Встановіть підтримуване розширення M.2 SSD/RAM або вимкніть AppQoE на недостатньо потужному обладнанні мікрофілії.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Робоча книга підбору платформ філій (3 рівні майданчиків)',
        objectives: [
          'Обрати між C8200L, C8200 та C8300 за шифрованою пропускною здатністю IMIX і навантаженням стека безпеки',
          'Перевірити вимоги до DRAM, SSD, PSU та рівня ліцензії DNA'
        ],
        steps: [
          'Доберіть обладнання для Майданчика 1 (мала торгова точка, 150 Mbps DIA+LTE, без локального IPS, вихід через SSE).',
          'Доберіть обладнання для Майданчика 2 (середній офіс, 500 Mbps dual-DIA, ZBFW + Snort IPS + AppQoE).',
          'Доберіть обладнання для Майданчика 3 (флагманський завод, 2 Gbps MPLS+DIA, dual-PSU HA, стик 10G SFP+ до комутатора ядра).'
        ]
      },
      interviewQA: [
        {
          q: 'Чому архітекторам ніколи не слід підбирати маршрутизатори Catalyst 8200/8300 за заголовним показником «CEF throughput»?',
          a: 'B1-B2: Заголовні цифри CEF вимірюються на нешифрованих великих пакетах без жодних увімкнених функцій безпеки. Деталі Senior: продуктивний SD-WAN виконує шифрування IPsec ESP, NAT, DPI, шейпінг QoS і часто ZBFW/IPS на меншому розподілі пакетів IMIX. Реальна шифрована пропускна здатність буває на 40–70% нижчою за нешифрований CEF — завжди орієнтуйтеся на офіційні бенчмарки Cisco SD-WAN IPsec IMIX плюс 30–40% запасу на зростання.',
          difficulty: 'Senior'
        },
        {
          q: 'Які апаратні компоненти потрібно оновити перед увімкненням AppQoE або UTD (Snort IPS) на Catalyst 8300?',
          a: 'B1-B2: Зазвичай потрібні додаткова DRAM (16–32 GB) і модуль сховища SSD. Деталі Senior: UTD/IPS та AppQoE працюють усередині сервісних контейнерів IOx, які вимагають виділеного резерву пам’яті та постійного дискового кешу (особливо для оптимізації TCP DRE). Спроба запуску на базовому шасі з 8 GB без SSD або блокує активацію, або дестабілізує пам’ять площини керування.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли варто обрати Catalyst 8300 замість Catalyst 8200, навіть якщо смуга пропускання становить лише 400 Mbps?',
          a: 'B1-B2: Коли потрібні резервовані блоки живлення, порти 10G SFP+ або потужні локальні модулі безпеки чи телефонії. Деталі Senior: C8200-1N-4T має один PSU та обмежену щільність NIM. Виробничі майданчики, клініки й флагманські офіси, що потребують резервування живлення від двох PDU, високошвидкісних аплінків SFP+ до ядра або голосових/обчислювальних модулів SM, вимагають C8300.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відрізняє ліцензію DNA Essentials від DNA Advantage у Catalyst SD-WAN?',
          a: 'B1-B2: Essentials покриває базову зв’язність SD-WAN, тоді як Advantage відкриває розширену маршрутизацію, необмежену кількість VPN та хмарну оптимізацію. Деталі Senior: DNA Advantage додає необмежені сегментовані VPN/VRF, Application-Aware Routing (AAR), Cloud OnRamp, AppQoE та глибшу аналітику — можливості, потрібні майже кожному середньому й великому підприємству поза простими тунелями «точка-точка».',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Dobór Catalyst 8200 i 8300 dla oddziałów — przepustowość IPsec, AppQoE, pamięć i licencje',
      designBrief:
        'Dobierz precyzyjnie platformy brzegowe Catalyst 8200, 8200L i 8300 dla oddziałów według przepustowości szyfrowanego ruchu SD-WAN o profilu IMIX, limitów RAM dla AppQoE/UTD, możliwości rozbudowy NIM/SM i poziomów DNA Advantage/Premier.',
      overview:
        'Katalogowe wartości „przepustowości CEF” drastycznie zawyżają rzeczywistą wydajność oddziału po włączeniu **szyfrowania IPsec, rozmiaru pakietów IMIX, NAT, Zone-Based Firewall (ZBFW), Snort IPS (UTD) oraz SSL proxy**. Właściwy dobór **Catalyst 8200 / 8200L / 8300** łączy *dwukierunkową szyfrowaną przepustowość SD-WAN*, *wymagania DRAM dla zintegrowanego bezpieczeństwa/AppQoE*, *gęstość interfejsów (1G vs 10G SFP+)* oraz *poziomy licencji DNA (Essentials/Advantage/Premier)*.',
      keyConcepts: [
        {
          term: 'Rodziny C8200L vs C8200-1N-4T vs C8300',
          detail:
            '**C8200L** pasuje do lekkich mikrooddziałów (klasa ~500 Mbps–1 Gbps, bez zapasu na kontenery UTD/AppQoE pod pełnym obciążeniem). **C8200-1N-4T** obsługuje małe/średnie oddziały (cel 1 Gbps SD-WAN, 1 slot NIM, 4x1G). **C8300** (1RU/2RU, warianty 1N/2N/SM) zasila duże oddziały i małe koncentratory regionalne dzięki **10G SFP+**, mocniejszemu szyfrowaniu QFP i pamięci masowej na kontenery.'
        },
        {
          term: 'Dobór DRAM i SSD dla Security/AppQoE',
          detail:
            'Samy routing SD-WAN działa w 8 GB DRAM. Włączenie **UTD (Snort IPS), filtrowania URL, SSL Proxy lub AppQoE (TCP Optimization/DRE)** wymaga **16–32 GB DRAM** oraz modułu M.2 SSD/NVMe na kontenery IOx i cache DRE bez wyczerpania pamięci płaszczyzny sterowania.'
        },
        {
          term: 'Licencjonowanie pasma i poziomy subskrypcji',
          detail:
            'Licencje Cisco Catalyst SD-WAN łączą **poziom przepustowości** (T0–T4 / limity pasma) z **poziomem funkcji**: **DNA Essentials** (podstawowy overlay/bezpieczeństwo), **DNA Advantage** (nielimitowane VPN, AAR, Cloud OnRamp, AppQoE) oraz **DNA Premier** (dodaje pakiety Umbrella SIG/zaawansowanej ochrony).'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepustowość dwukierunkowa IMIX a jednokierunkowa',
          detail:
            'Karty katalogowe często podają wartości dla **1400-bajtowego ruchu jednokierunkowego** lub nieszyfrowanego. Rzeczywiste oddziały generują **IMIX** (mieszankę ramek 64/594/1518 bajtów) w pełnym dupleksie szyfrowanym. Zawsze wymiaruj z **co najmniej 30–40% zapasem** ponad szczytowy zmierzony ruch szyfrowany — zwłaszcza przy jednoczesnym ZBFW + DPI + IPS.'
        },
        {
          title: 'Redundantne zasilacze i dywersyfikacja interfejsów',
          detail:
            'C8200-1N-4T ma pojedynczy niewymienny zasilacz (wymagając pary routerów do sprzętowego HA w lokalizacjach krytycznych). Obudowy C8300 obsługują **dwa zasilacze wymienialne w pracy**, co czyni je obowiązkowymi dla flagowych biur, szpitali i fabryk wymagających redundancji dwóch szyn PDU.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wdrażaj **SSL Proxy + Snort IPS** na C8200L z 8 GB RAM, oczekując pełnego 1 Gbps. Włączenie głębokiej inspekcji pakietów bez odpowiedniej ilości DRAM/vCPU powoduje gwałtowne załamanie przepustowości (często spadek >60%) i ryzyko zabicia kontenerów bezpieczeństwa IOx przez Linux OOM killer.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli oddział osiąga limity krypto QFP lub DRAM po włączeniu polityk bezpieczeństwa, **natychmiast rozdziel ciężką inspekcję**: skieruj masowy zaufany ruch SaaS bezpośrednio do chmurowego SSE/Umbrella, wyłącz lokalny kontener SSL Proxy/UTD przez szablon funkcji i zaplanuj uporządkowaną wymianę sprzętu na C8300.'
        }
      ],
      cliTitles: [
        'Audyt zapasu zasobów sprzętowych i obciążenia krypto oddziału (Simulated evidence)',
        'Weryfikacja kontenerów AppQoE / IOx i poziomu licencji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): wykorzystanie datapath QFP utrzymuje się poniżej 70% w godzinach szczytu, `show memory statistics` wskazuje odpowiedni zapas wolnej pamięci Processor i IOx, a `show license summary` pokazuje autoryzowany poziom DNA Advantage/Premier zgodny z wdrożonymi funkcjami.',
      troubleshooting: [
        {
          symptom: 'Oddział na łączu DIA 1 Gbps osiąga maksymalnie ok. 300 Mbps przy wysokim opóźnieniu po włączeniu UTD/IPS',
          causes: [
            'Sprzęt dobrano na podstawie nieszyfrowanej/1400B wartości katalogowej zamiast szyfrowanej wydajności IMIX + inspekcji IPS/SSL.',
            'Wysycenie QFP CPU powoduje odrzucenia tail-drop i retransmisje TCP.'
          ],
          resolution: [
            'Sprawdź `show platform hardware qfp active datapath utilization` podczas testu obciążeniowego.',
            'Przenieś ciężką inspekcję TLS/IPS do chmurowego SSE (Umbrella/Zscaler) lub wymień platformę z C8200L/C8200 na C8300 z odpowiednim zapasem kryptograficznym.'
          ]
        },
        {
          symptom: 'Usługa AppQoE / DRE nie uruchamia się na brzegowym cEdge oddziału',
          causes: [
            'Brak modułu pamięci SSD/NVMe wymaganego do buforowania DRE.',
            'Platforma ma tylko 8 GB DRAM zamiast minimalnych 16–32 GB dla kontenerów AppQoE.'
          ],
          resolution: [
            'Uruchom `show app-hosting list` oraz `dir harddisk:` / `show platform resources`, aby sprawdzić obecność SSD i wolny RAM.',
            'Zainstaluj wspierane rozszerzenie M.2 SSD/RAM lub wyłącz AppQoE na zbyt słabym sprzęcie mikrooddziału.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Arkusz doboru platform oddziałowych (3 klasy lokalizacji)',
        objectives: [
          'Wybrać C8200L vs C8200 vs C8300 na podstawie szyfrowanej przepustowości IMIX i obciążenia stosu bezpieczeństwa',
          'Zweryfikować wymagania DRAM, SSD, PSU i poziomu licencji DNA'
        ],
        steps: [
          'Dobierz sprzęt dla Lokalizacji 1 (mały punkt handlowy, 150 Mbps DIA+LTE, bez lokalnego IPS, wyjście SSE).',
          'Dobierz sprzęt dla Lokalizacji 2 (średnie biuro, 500 Mbps dual-DIA, ZBFW + Snort IPS + AppQoE).',
          'Dobierz sprzęt dla Lokalizacji 3 (flagowa fabryka, 2 Gbps MPLS+DIA, dual-PSU HA, styk 10G SFP+ do przełącznika rdzeniowego).'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego architekci nigdy nie powinni dobierać routerów Catalyst 8200/8300 na podstawie nagłówkowej wartości „CEF throughput”?',
          a: 'B1-B2: Nagłówkowe liczby CEF mierzy się na nieszyfrowanych dużych pakietach bez żadnych włączonych funkcji bezpieczeństwa. Szczegóły Senior: produkcyjny SD-WAN wykonuje szyfrowanie IPsec ESP, NAT, DPI, shaping QoS i często ZBFW/IPS dla mniejszych rozkładów pakietów IMIX. Rzeczywista przepustowość szyfrowana bywa o 40–70% niższa od jawnego CEF — zawsze wymiaruj według oficjalnych benchmarków Cisco SD-WAN IPsec IMIX plus 30–40% zapasu na wzrost.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie komponenty sprzętowe należy rozbudować przed włączeniem AppQoE lub UTD (Snort IPS) na Catalyst 8300?',
          a: 'B1-B2: Zazwyczaj potrzebujesz dodatkowego DRAM (16–32 GB) oraz modułu pamięci SSD. Szczegóły Senior: UTD/IPS i AppQoE działają w kontenerach usługowych IOx wymagających dedykowanej rezerwacji pamięci i trwałego cache dyskowego (szczególnie dla optymalizacji TCP DRE). Próba uruchomienia na bazowym chassis 8 GB bez SSD blokuje aktywację albo destabilizuje pamięć płaszczyzny sterowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy wybrać Catalyst 8300 zamiast Catalyst 8200, nawet jeśli pasmo wynosi tylko 400 Mbps?',
          a: 'B1-B2: Gdy potrzebujesz redundantnych zasilaczy, portów 10G SFP+ lub rozbudowanych lokalnych modułów bezpieczeństwa czy głosu. Szczegóły Senior: C8200-1N-4T ma pojedynczy zasilacz i ograniczoną liczbę slotów NIM. Zakłady produkcyjne, kliniki i flagowe biura wymagające redundancji dwóch PDU, szybkich uplinków SFP+ do rdzenia lub modułów głosowych/obliczeniowych SM wymagają C8300.',
          difficulty: 'Senior'
        },
        {
          q: 'Co odróżnia licencję DNA Essentials od DNA Advantage w Catalyst SD-WAN?',
          a: 'B1-B2: Essentials zapewnia podstawową łączność SD-WAN, natomiast Advantage odblokowuje zaawansowany routing, nielimitowane VPN i optymalizację chmurową. Szczegóły Senior: DNA Advantage dodaje nielimitowane segmentowane VPN/VRF, Application-Aware Routing (AAR), Cloud OnRamp, AppQoE i bogatszą analitykę — funkcje wymagane przez niemal każde średnie i duże przedsiębiorstwo poza prostymi tunelami punkt-punkt.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-arch-platform-c8500-hub
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-platform-c8500-hub',
    {
      title: 'Архітектура вузла агрегації та периметра ЦОД на Catalyst 8500 і 8500L — ресурси QFP, ліміти тунелів і резервування',
      designBrief:
        'Спроєктуйте масштабні концентратори SD-WAN у ЦОД і регіонах на платформах Catalyst 8500 / 8500L, узгодивши обмеження шифрування QFP, граничну кількість тунелів IPsec, ECMP, сусідство BGP і резервування концентраторів.',
      overview:
        'У регіональних ЦОД і вузлах агрегації Інтернету маршрутизатори класу філій швидко вичерпують **ліміти кількості тунелів IPsec, сесій BFD та ємність ASIC-криптографії QFP**. Серія **Cisco Catalyst 8500** (на ASIC QFP 3-го покоління з портами 40G/100G) та **8500L** (альтернатива агрегації з програмною криптографією) забезпечують десятки гігабітів шифрованої агрегації оверлею — слугуючи відмовостійким хребтом між тисячами філій SD-WAN і фабриками ядра ЦОД.',
      keyConcepts: [
        {
          term: 'Catalyst 8500 (ASIC QFP) проти 8500L (x86/програмний)',
          detail:
            '**C8500-12X / C8500-20X6C** використовує спеціалізовані **апаратні ASIC QFP** для надвисокої детермінованої криптографії IPsec, високого PPS і лінійної агрегації 40G/100G. **C8500L-8S4X** побудований на багатоядерній архітектурі x86 за нижчою ціною — оптимальний для помірних концентраторів ЦОД (~10–20 Gbps) без вартості 100G ASIC.'
        },
        {
          term: 'Межа тунелів IPsec і сесій BFD',
          detail:
            'Кожна філія з двома транспортами (MPLS + DIA) будує **від 2 до 4 тунелів BFD/IPsec** до *кожного* маршрутизатора Hub! Мережа на 500 майданчиків із двома транспортами миттєво створює **1 000–2 000 тунелів BFD на один Hub** — тож точний розрахунок масштабу тунелів і тюнінг таймерів BFD (`1000ms x 7` замість агресивних `100ms`!) є критичними для запобігання сплескам CPU на концентраторі.'
        },
        {
          term: 'Парна топологія та горизонтальне масштабування концентраторів',
          detail:
            'Завжди розгортайте концентратори **парами active/active** у кожному ЦОД із незалежними аплінками WAN і сервісними сусідствами BGP. Понад ~4 000–6 000 тунелів на пару концентраторів масштабуйтеся горизонтально через додавання **пар регіональних концентраторів**, а не витискаючи одну пару за межі криптографії/керування.'
        }
      ],
      architectureDetails: [
        {
          title: 'Проєктування транспортних кольорів і TLOC концентратора',
          detail:
            'Ретельно узгоджуйте транспортні кольори концентратора зі spoke-вузлами (наприклад, `mpls` із `restrict` у приватному MPLS; `biz-internet` у DIA), щоб філії **не** витрачали тунелі на перехресні спроби з’єднання приватного MPLS із публічними DIA-інтерфейсами концентратора — це миттєво скорочує кількість тунелів на концентраторі на 50%.'
        },
        {
          title: 'Інтеграція з ядром на боці сервісів і запобігання петлям',
          detail:
            'Подвійні концентратори, що встановлюють сусідство BGP/OSPF із комутаторами ядра ЦОД у кількох VRF, повинні мати **узгоджені Site ID** (однаковий `site-id` запобігає зайвому проходженню трафіку через WAN-тунель між двома концентраторами, даючи змогу маршрутизувати всередині ЦОД) і **SoO / теги маршрутів** для усунення петель перерозподілу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Не встановлюйте агресивні субсекундні таймери BFD (`300ms x 3`) на концентраторі, що термінує >1 500 тунелів, якщо це явно не підтверджено в матрицях масштабування Cisco. Один мікровсплеск або подія ISSU запускає каскадний шторм коливань BFD, який насичує керуючий CPU в усьому регіоні.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Для оновлень концентраторів ЦОД чи заміни обладнання QFP **плавно виведіть один концентратор із роботи**, знизивши OMP preference або додавши AS-Path prepend / зміну TLOC preference централізованою політикою перед перезавантаженням. Перевірте через утилізацію QFP і лічильники потоків, що трафік чисто перейшов на Hub-2, перш ніж торкатися Hub-1.'
        }
      ],
      cliTitles: [
        'Перевірка масштабу концентратора ЦОД, кількості тунелів і QFP (Simulated evidence)',
        'Перевірка плавного виведення концентратора — сервісний BGP і TLOC Preference (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd summary` підтверджує кількість активних сесій відповідно до розрахунку для подвійного транспорту філій, `show platform hardware qfp active feature ipsec datapath drops` показує нуль відкидань, а Hub-1 та Hub-2 збалансовано несуть трафік ECMP.',
      troubleshooting: [
        {
          symptom: 'Концентратор ЦОД періодично скидає тунелі BFD на випадкових філіях під час ранкового піку входу користувачів',
          causes: [
            'Забагато філій використовують агресивні таймери BFD (`1000ms x 3`), спричиняючи піки переривань/CPU на концентраторі.',
            'Необмежені кольори (`without restrict`) створюють небажані перехресні тунелі між інтерфейсами MPLS і DIA.'
          ],
          resolution: [
            'Послабте множник BFD у бік концентратора (наприклад, `1000ms x 7` на DIA, `1000ms x 5` на MPLS) через централізований або функціональний шаблон.',
            'Застосуйте ключове слово `restrict` на приватних TLOC `mpls` та впровадьте політику топології hub-and-spoke для усунення зайвих тунелів між філіями.'
          ]
        },
        {
          symptom: 'Філії загинають трафік ЦОД через Hub-1 до Hub-2 поверх WAN замість комутації всередині LAN ЦОД',
          causes: [
            'Між Hub-1 і Hub-2 налаштовано різні `site-id`, що змушує SD-WAN вважати їх окремими майданчиками.'
          ],
          resolution: [
            'Призначте **абсолютно однаковий `site-id`** резервованій парі концентраторів в одному ЦОД, щоб граничні вузли розпізнавали їх як спільно розташовані й пригнічували WAN-тунелювання всередині ЦОД.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок ємності регіонального концентратора та математики тунелів',
        objectives: [
          'Обчислити точну кількість тунелів IPsec/BFD для фабрики на 600 філій із двома транспортами',
          'Порівняти критерії вибору C8500-12X проти C8500L-8S4X'
        ],
        steps: [
          'Розрахуйте сумарну кількість тунелів на один маршрутизатор концентратора для 600 майданчиків із 2 транспортами на кожному (з `restrict` на приватному MPLS і без нього).',
          'Обчисліть пікове криптографічне навантаження PPS за середнього розміру пакета 500 байтів і сумарної пропускної здатності концентратора 15 Gbps.',
          'Задокументуйте послідовність виведення BGP/TLOC для оновлення Hub-1 із нульовою втратою пакетів на всіх 600 філіях.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому пара концентраторів Catalyst 8500 у ЦОД вимагає призначення абсолютно однакового `site-id` обом маршрутизаторам?',
          a: 'B1-B2: Це не дає двом маршрутизаторам будувати непотрібні оверлейні тунелі один до одного через WAN. Деталі Senior: коли два граничні вузли мають спільний `site-id`, SD-WAN розуміє, що вони розташовані в одному кампусі/ЦОД, і пропускає встановлення тунелів даних DTLS/IPsec між ними — спрямовуючи внутрішній трафік ЦОД нативно через комутатори ядра LAN замість витрачання крипторесурсів QFP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як відсутність ключового слова `restrict` на приватних TLOC `mpls` шкодить масштабуванню тунелів концентратора?',
          a: 'B1-B2: Філії намагаються побудувати зайві тунелі з MPLS на публічні інтернет-інтерфейси, які ніколи не зможуть з’єднатися. Деталі Senior: без `restrict` кожен TLOC намагається встановити сесії BFD/IPsec із кожним віддаленим кольором. На концентраторі з двома транспортами це подвоює марне зондування BFD, породжує безперервні аварії `down` і витрачає стан таблиць керування/тунелів.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка практична різниця між Catalyst 8500 (12X/20X6C) і Catalyst 8500L (8S4X)?',
          a: 'B1-B2: Модель 8500 використовує спеціалізовані апаратні ASIC для величезної шифрованої швидкості, тоді як 8500L працює на дешевших процесорах x86. Деталі Senior: ASIC QFP 3-го покоління у C8500 забезпечують детерміновану пропускну здатність IPsec із високим PPS та агрегацію 40G/100G для великих глобальних концентраторів. C8500L ефективно обслуговує помірну агрегацію ЦОД за нижчою ціною без спеціалізованого кремнію ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому архітектори послаблюють таймери BFD на високомасштабних концентраторах ЦОД замість використання 100ms скрізь?',
          a: 'B1-B2: Агресивні таймери на тисячах тунелів можуть перевантажити CPU концентратора й викликати хибні аварії. Деталі Senior: за 2 000+ тунелів субсекундний BFD створює величезне постійне навантаження PPS і перетворює мікроперевантаження на масові коливання тунелів. Налаштування таймерів (наприклад, `1000ms x 5–7`) врівноважує швидке перемикання зі стабільністю керування всієї фабрики.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Architektura koncentratora i brzegu DC na Catalyst 8500 i 8500L — zasoby QFP, limity tuneli i redundancja',
      designBrief:
        'Zaprojektuj duże koncentratory SD-WAN w centrach danych i regionach na platformach Catalyst 8500 / 8500L, uwzględniając limity szyfrowania QFP, maksymalną liczbę tuneli IPsec, ECMP, sąsiedztwo BGP i redundancję koncentratorów.',
      overview:
        'W regionalnych centrach danych i węzłach agregacji Internetu routery klasy oddziałowej szybko wyczerpują **limity liczby tuneli IPsec, sesji BFD i wydajność układów ASIC krypto QFP**. Seria **Cisco Catalyst 8500** (z układami QFP 3. generacji i portami 40G/100G) oraz **8500L** (alternatywa z szyfrowaniem programowym) dostarczają dziesiątki gigabitów szyfrowanej agregacji overlay — stanowiąc odporny szkielet między tysiącami oddziałów SD-WAN a rdzeniem DC.',
      keyConcepts: [
        {
          term: 'Catalyst 8500 (ASIC QFP) vs 8500L (x86/programowy)',
          detail:
            '**C8500-12X / C8500-20X6C** wykorzystuje dedykowane **sprzętowe układy ASIC QFP** do bardzo wydajnej, deterministycznej kryptografii IPsec, wysokiego PPS i agregacji liniowej 40G/100G. **C8500L-8S4X** bazuje na wielordzeniowej architekturze x86 w niższej cenie — idealnej dla umiarkowanych koncentratorów DC (~10–20 Gbps) bez kosztu układów ASIC 100G.'
        },
        {
          term: 'Limity tuneli IPsec i sesji BFD',
          detail:
            'Każdy oddział z dwoma transportami (MPLS + DIA) zestawia **od 2 do 4 tuneli BFD/IPsec** do *każdego* routera Hub! Wdrożenie 500 lokalizacji z dwoma transportami natychmiast generuje **1 000–2 000 tuneli BFD na Hub** — co sprawia, że skalowanie tuneli i strojenie timerów BFD (`1000ms x 7` zamiast agresywnego `100ms`!) są kluczowe dla uniknięcia skoków CPU koncentratora.'
        },
        {
          term: 'Topologia par i skalowanie horyzontalne koncentratorów',
          detail:
            'Zawsze wdrażaj koncentratory w **parach active/active** na DC z niezależnymi uplinkami WAN i sąsiedztwami BGP po stronie usług. Powyżej ~4 000–6 000 tuneli na parę koncentratorów skaluj horyzontalnie, dodając **pary koncentratorów regionalnych**, zamiast dopychać jedną parę do limitów krypto/sterowania.'
        }
      ],
      architectureDetails: [
        {
          title: 'Projekt kolorów transportowych i TLOC koncentratora',
          detail:
            'Starannie dopasowuj kolory transportowe koncentratora do oddziałów (np. `mpls` z `restrict` na prywatnym MPLS; `biz-internet` na DIA), aby oddziały **nie** marnowały tuneli na krzyżowe próby łączenia prywatnego MPLS bezpośrednio z publicznymi interfejsami DIA koncentratora — zmniejszając liczbę tuneli na koncentratorze od razu o 50%.'
        },
        {
          title: 'Integracja z rdzeniem po stronie usług i zapobieganie pętlom',
          detail:
            'Podwójne koncentratory zestawiające BGP/OSPF z przełącznikami rdzeniowymi DC w wielu VRF muszą stosować **spójne Site ID** (jednakowe `site-id` zapobiega zbędnemu zawracaniu ruchu przez tunel WAN między koncentratorami, umożliwiając routing wewnątrz DC) oraz **SoO / tagi tras** eliminujące pętle redystrybucji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nie ustawiaj agresywnych subsekundowych timerów BFD (`300ms x 3`) na koncentratorze terminującym >1 500 tuneli, o ile nie zostało to wyraźnie potwierdzone w macierzach skalowania Cisco. Jeden mikro-zator lub zdarzenie ISSU wywołuje kaskadową burzę przełączeń BFD wysycającą CPU sterowania w całym regionie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przy aktualizacjach koncentratora DC lub wymianie sprzętu QFP **płynnie opróżnij jeden koncentrator**, obniżając OMP preference albo dodając AS-Path prepend / zmianę TLOC preference przez centralną politykę przed restartem. Potwierdź w wykorzystaniu QFP i licznikach przepływów, że ruch płynnie przeszedł na Hub-2, zanim dotkniesz Hub-1.'
        }
      ],
      cliTitles: [
        'Weryfikacja skali koncentratora DC, liczby tuneli i QFP (Simulated evidence)',
        'Sprawdzenie płynnego opróżniania koncentratora — BGP po stronie usług i TLOC Preference (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd summary` potwierdza liczbę aktywnych sesji zgodną z kalkulacją dla podwójnego transportu oddziałów, `show platform hardware qfp active feature ipsec datapath drops` wykazuje zero odrzuceń, a Hub-1 i Hub-2 przenoszą zrównoważony ruch ECMP.',
      troubleshooting: [
        {
          symptom: 'Koncentrator DC okresowo zrywa tunele BFD w losowych oddziałach podczas porannego szczytu logowań',
          causes: [
            'Zbyt wiele oddziałów używa agresywnych timerów BFD (`1000ms x 3`), powodując skoki przerwań/CPU koncentratora.',
            'Nieograniczone kolory tworzą niepożądane tunele krzyżowe między interfejsami MPLS i DIA.'
          ],
          resolution: [
            'Poluzuj mnożnik BFD od strony koncentratora (np. `1000ms x 7` na DIA, `1000ms x 5` na MPLS) przez szablon centralny lub funkcji.',
            'Zastosuj słowo kluczowe `restrict` na prywatnych TLOC `mpls` i wymuś politykę topologii hub-and-spoke, aby wyeliminować zbędne tunele między oddziałami.'
          ]
        },
        {
          symptom: 'Oddziały kierują ruch DC okrężnie przez Hub-1 do Hub-2 przez WAN zamiast przełączać go wewnątrz LAN DC',
          causes: [
            'Niezgodne `site-id` skonfigurowane między Hub-1 i Hub-2, co myli SD-WAN, traktując je jako oddzielne lokalizacje.'
          ],
          resolution: [
            'Przypisz **dokładnie ten sam `site-id`** parze redundantnych koncentratorów w tym samym DC, aby brzegi rozpoznawały je jako współlokowane i tłumiły tunelowanie WAN wewnątrz DC.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kalkulacja pojemności koncentratora regionalnego i matematyka tuneli',
        objectives: [
          'Obliczyć dokładną liczbę tuneli IPsec/BFD dla fabricu 600 oddziałów z dwoma transportami',
          'Porównać kryteria wyboru C8500-12X vs C8500L-8S4X'
        ],
        steps: [
          'Oblicz łączną liczbę tuneli na router koncentratora dla 600 lokalizacji z 2 transportami każda (z `restrict` na prywatnym MPLS i bez niego).',
          'Oblicz szczytowe obciążenie krypto PPS przy założeniu średniego pakietu 500 bajtów i łącznej przepustowości koncentratora 15 Gbps.',
          'Udokumentuj sekwencję opróżniania BGP/TLOC w celu aktualizacji Hub-1 z zerową utratą pakietów we wszystkich 600 oddziałach.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego routery koncentratora Catalyst 8500 w parze DC wymagają przypisania dokładnie tego samego `site-id` obu urządzeniom?',
          a: 'B1-B2: Powstrzymuje to oba routery przed budowaniem bezużytecznych tuneli overlay do siebie nawzajem przez WAN. Szczegóły Senior: gdy dwa brzegi współdzielą ten sam `site-id`, SD-WAN wie, że znajdują się w jednym kampusie/DC i pomija zestawianie tuneli danych DTLS/IPsec między nimi — kierując ruch wewnątrz DC natywnie przez przełączniki rdzeniowe LAN zamiast zużywania krypto QFP.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób pominięcie słowa kluczowego `restrict` na prywatnych TLOC `mpls` szkodzi skali tuneli koncentratora?',
          a: 'B1-B2: Oddziały próbują budować nadmiarowe tunele z MPLS do publicznych interfejsów internetowych, które nigdy nie mogą się połączyć. Szczegóły Senior: bez `restrict` każdy TLOC próbuje zestawić sesje BFD/IPsec z każdym zdalnym kolorem. W koncentratorze z dwoma transportami podwaja to jałowe sondowanie BFD, generuje nieustanne alarmy `down` i marnuje stan tablic sterowania/tuneli.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest praktyczna różnica między Catalyst 8500 (12X/20X6C) a Catalyst 8500L (8S4X)?',
          a: 'B1-B2: Model 8500 korzysta z dedykowanych sprzętowych układów ASIC dla ogromnej prędkości szyfrowania, podczas gdy 8500L używa tańszych procesorów x86. Szczegóły Senior: układy ASIC QFP 3. generacji w C8500 zapewniają deterministyczną przepustowość IPsec o wysokim PPS i agregację 40G/100G dla dużych globalnych koncentratorów. C8500L efektywnie obsługuje umiarkowaną agregację DC przy niższym koszcie bez dedykowanego krzemu ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego architekci luzują timery BFD na wysokoskalowych koncentratorach DC zamiast uruchamiać timery 100ms wszędzie?',
          a: 'B1-B2: Agresywne timery na tysiącach tuneli mogą przeciążyć CPU koncentratora i wywołać fałszywe awarie. Szczegóły Senior: przy 2 000+ tuneli subsekundowy BFD generuje ogromne ciągłe przetwarzanie PPS i wzmacnia mikro-przeciążenia w masowe przełączenia tuneli. Strojenie timerów (np. `1000ms x 5–7`) równoważy szybkie przełączanie ze stabilnością sterowania całego fabricu.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 10. sdwan5d1-arch-platform-c8000v-cloud
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-platform-c8000v-cloud',
    {
      title: 'Віртуальний вузол Catalyst 8000V — розгортання на ESXi/KVM/AWS/Azure, SR-IOV і вибір ресурсів',
      designBrief:
        'Розгорніть і налаштуйте віртуальні граничні вузли SD-WAN Cisco Catalyst 8000V на ESXi, KVM, AWS Transit Gateway/Cloud OnRamp та Azure Virtual WAN, оптимізувавши пропускну здатність за допомогою SR-IOV/DPDK.',
      overview:
        '**Cisco Catalyst 8000V** розширює оверлей SD-WAN у **публічні хмари (AWS, Azure, GCP)** і на **локальні гіпервізори (VMware ESXi, KVM)** як програмно-визначений маршрутизатор IOS-XE. Оскільки в нього немає фізичних ASIC QFP, досягнення передбачуваної багатогігабітної пропускної здатності IPsec залежить від **прив’язки vCPU, нульової надмірної підписки CPU, вирівнювання NUMA, прокидання NIC SR-IOV / DPDK і правильного вибору сімейства хмарних інстансів**.',
      keyConcepts: [
        {
          term: 'Продуктивність гіпервізора: vmxnet3 проти SR-IOV',
          detail:
            'Стандартні емульовані vNIC (`vmxnet3`/`virtio`) передають пакети через віртуальний комутатор гіпервізора, створюючи вузькі місця перемикання контексту понад ~1–2 Gbps. **SR-IOV** (і **ENA/Accelerated Networking** в AWS/Azure) оминає комутатор гіпервізора напряму до фізичних черг VF для пересилання пакетів на швидкості, близькій до лінійної.'
        },
        {
          term: 'Обчислювальний профіль і поділ ядер керування/даних',
          detail:
            'Catalyst 8000V виділяє ядра внутрішньо: щонайменше 1 ядро для **площини керування (IOSd/SD-WAN)** і решту ядер для **площини даних (DPDK/програмний QFP)**. Використовуйте **4, 8 або 16 vCPU** відповідно до точних шаблонів специфікації Cisco (профіль `throughput`) зі 100% резервуванням CPU/RAM.'
        },
        {
          term: 'Інтеграція з публічними хмарами (AWS і Azure)',
          detail:
            'В AWS/Azure розгортайте резервовані пари C8000V у **двох Availability Zones** за допомогою **Cloud OnRamp for Multi-Cloud** або Transit Gateway Connect/vWAN — уникаючи відмов єдиної AZ та усуваючи ручне написання скриптів для таблиць маршрутизації.'
        }
      ],
      architectureDetails: [
        {
          title: 'Вибір інстансів AWS/Azure і Jumbo MTU',
          detail:
            'Обирайте оптимізовані під обчислення інстанси з підтримкою апаратних крипторозширень **AES-NI** та Enhanced Networking (наприклад, AWS `c5n`/`c6in`, Azure `F8s_v2`/`D8s_v5`). Пам’ятайте, що інкапсуляція AWS Transit Gateway / VPC обмежує MTU шляху — перевіряйте **обмеження TCP MSS** (зазвичай `1360` або `1350`) на кожному хмарному тунельному інтерфейсі.'
        },
        {
          title: 'Початковий запуск віртуальних вузлів через cloud-init',
          detail:
            'Віртуальні інстанси C8000V не мають фізичних апаратних мікросхем TPM SUDI; вони автентифікуються за допомогою **віртуальних програмних токенів (OTP)**, що передаються через **`cloud-init` / user-data** (`ciscosdwan_cloud_init.cfg`), згенерований Manager — роблячи автоматизоване розгортання Terraform/IaC чистим і відтворюваним.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не виконуйте живу міграцію (vMotion) високопродуктивного C8000V із **SR-IOV**, і ніколи не розміщуйте C8000V на **перевантаженому хості ESXi** поруч із «галасливими» ВМ баз даних. Сплески очікування CPU-ready одразу перетворюються на втрати BFD і хибні події падіння майданчика.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Оскільки C8000V — це ефемерне ПЗ, підтримуйте **еталонні шаблони IaC (Terraform/ARM/CloudFormation)** і незмінні версії образів. Щоб відкотити невдалу зміну хмарного маршрутизатора, розгорніть паралельно нову пару C8000V, прикріпіть попередню стабільну Configuration Group, перемикніть цілі маршрутів VPC/TGW і видаліть стару пару.'
        }
      ],
      cliTitles: [
        'Перевірка віртуальної платформи Catalyst 8000V і пропускної здатності (Simulated evidence)',
        'Перевірка хмарного MTU та обмеження MSS на віртуальному тунелі (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show platform hardware throughput level` показує ліцензований рівень криптографічної пропускної здатності (наприклад, 2.5G/5G/10G), мапінг NIC підтверджує прискорені адаптери ENA/SR-IOV, а `ip tcp adjust-mss` запобігає зависанням через хмарну фрагментацію.',
      troubleshooting: [
        {
          symptom: 'C8000V в AWS без проблем пропускає малі пінги ICMP, але передавання вебтрафіку TLS/HTTPS зависає через хмарний концентратор',
          causes: [
            'Відсутнє обмеження TCP MSS поверх багаторівневої інкапсуляції IPsec + AWS TGW/GRE.',
            'AWS Security Group або NACL відкидає ICMP «Fragmentation Needed» (чорна діра PMTUD).'
          ],
          resolution: [
            'Застосуйте `ip tcp adjust-mss 1350` на тунельних/сервісних інтерфейсах C8000V (консервативна база для хмарних оверлеїв).',
            'Дозвольте ICMP Type 3 Code 4 (Fragmentation Needed) у VPC Security Groups і перевірте розмір пакетів пінгом із прапорцем DF.'
          ]
        },
        {
          symptom: 'Локальний ESXi C8000V періодично втрачає тунелі BFD попри низьке середнє завантаження CPU ВМ',
          causes: [
            'Надмірна підписка CPU хоста ESXi спричиняє високий джитер планування `%RDY` (CPU Ready).',
            'Увімкнено memory ballooning на хості VMware, оскільки резервування RAM не зафіксовано на 100%.'
          ],
          resolution: [
            'Встановіть **100% резервування CPU та RAM** для ВМ C8000V і прив’яжіть vCPU в межах одного вузла NUMA.',
            'Перевірте метрики `%RDY` в ESXi `esxtop`; цільове значення `<1–2%` для завдань пересилання SD-WAN у реальному часі.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Архітектурний план хмарного вузла C8000V Multi-AZ в AWS/Azure',
        objectives: [
          'Спроєктувати хмарний концентратор C8000V у двох AZ з ENA/Accelerated Networking',
          'Задокументувати поля початкового запуску `cloud-init` і значення обмеження MSS'
        ],
        steps: [
          'Розплануйте підмережі VPC/VNet: Transport (публічна/NAT), Service (приватний піринг TGW/hub) і Management.',
          'Оберіть розмір інстансу (`c6in.2xlarge` або еквівалент `F8s_v2`) із 8 vCPU, 16 GB RAM та криптоприскоренням AES-NI.',
          'Перелічіть обов’язкові поля всередині `ciscosdwan_cloud_init.cfg` (System IP, Site ID, Org Name, Validator FQDN, токен OTP).'
        ]
      },
      interviewQA: [
        {
          q: 'Чому віртуальні машини Catalyst 8000V вимагають 100% резервування CPU та RAM на ESXi або KVM?',
          a: 'B1-B2: Оскільки спільне використання CPU або пам’яті спричиняє раптові паузи, що порушують пересилання пакетів у реальному часі й підтримання BFD. Деталі Senior: навіть короткі затримки планувальника гіпервізора (`%RDY > 5%`) гальмують опитування пакетів DPDK і таймери BFD, запускаючи хибні коливання тунелів і джитер голосу в усьому хмарному регіоні.',
          difficulty: 'Senior'
        },
        {
          q: 'Як SR-IOV підвищує пропускну здатність порівняно зі стандартним NIC віртуального комутатора на C8000V?',
          a: 'B1-B2: Він дає змогу ВМ маршрутизатора звертатися напряму до фізичної мережевої карти в обхід програмного комутатора гіпервізора. Деталі Senior: оминання vSwitch різко знижує накладні витрати CPU та затримку переривань — забезпечуючи багатогігабітне шифроване пересилання за високого PPS — ціною втрати стандартної живої міграції vMotion.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим автентифікація віртуального C8000V відрізняється від фізичних маршрутизаторів Catalyst 8200/8300?',
          a: 'B1-B2: Віртуальні маршрутизатори не мають фізичного чипа безпеки, тому використовують одноразовий токен, згенерований Manager. Деталі Senior: фізичні пристрої постачаються із заводськими мікросхемами **SUDI/TPM**, що містять сертифікат ідентичності X.509. Віртуальні інстанси C8000V завантажують Chassis UUID + **одноразовий пароль (OTP)** через `cloud-init` для автентифікації у Validator, отримують підписаний сертифікат від Manager/CA та фіксують свою ідентичність.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому обмеження TCP MSS ще критичніше для розгортань C8000V в AWS/Azure, ніж на простих каналах філій?',
          a: 'B1-B2: Хмарні мережі додають додаткові рівні тунелювання, що зменшують розмір пакета, а хмарні екрани часто блокують підказки фрагментації. Деталі Senior: поєднання SD-WAN IPsec ESP + NAT-T + інкапсуляції AWS TGW/GRE або Azure vWAN залишає менше доступного MTU для корисного навантаження. Налаштування `ip tcp adjust-mss` (наприклад, `1350` байтів) запобігає непомітним зависанням TLS/HTTPS через чорні діри PMTUD.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Wirtualny węzeł brzegowy Catalyst 8000V — wdrażanie na ESXi/KVM/AWS/Azure, SR-IOV i dobór zasobów',
      designBrief:
        'Wdróż i dostrój wirtualne węzły brzegowe SD-WAN Cisco Catalyst 8000V na ESXi, KVM, AWS Transit Gateway/Cloud OnRamp i Azure Virtual WAN, optymalizując przepustowość za pomocą SR-IOV/DPDK.',
      overview:
        '**Cisco Catalyst 8000V** rozszerza nakładkę SD-WAN na **chmury publiczne (AWS, Azure, GCP)** oraz **lokalne hypervisory (VMware ESXi, KVM)** jako programowo definiowany router IOS-XE. Ponieważ nie posiada fizycznych układów ASIC QFP, osiągnięcie przewidywalnej wielogigabitowej przepustowości IPsec zależy od **przypięcia vCPU, zerowej nadsubskrypcji CPU, wyrównania NUMA, przekazywania NIC SR-IOV / DPDK i właściwego doboru rodziny instancji chmurowych**.',
      keyConcepts: [
        {
          term: 'Wydajność hypervisora: vmxnet3 vs SR-IOV',
          detail:
            'Standardowe emulowane vNIC (`vmxnet3`/`virtio`) przepuszczają pakiety przez wirtualny przełącznik hypervisora, tworząc wąskie gardła przełączania kontekstu powyżej ~1–2 Gbps. **SR-IOV** (oraz **ENA/Accelerated Networking** w AWS/Azure) omija przełącznik hypervisora bezpośrednio do fizycznych kolejek VF, zapewniając przekazywanie zbliżone do prędkości łącza.'
        },
        {
          term: 'Profil obliczeniowy i podział rdzeni sterowania/danych',
          detail:
            'Catalyst 8000V alokuje rdzenie wewnętrznie: co najmniej 1 rdzeń dla **płaszczyzny sterowania (IOSd/SD-WAN)** oraz pozostałe rdzenie dla **płaszczyzny danych (DPDK/programowy QFP)**. Stosuj **4, 8 lub 16 vCPU** zgodnie z dokładnymi szablonami dokumentacji Cisco (profil `throughput`) ze 100% rezerwacją CPU/RAM.'
        },
        {
          term: 'Integracja z chmurami publicznymi (AWS i Azure)',
          detail:
            'W AWS/Azure wdrażaj redundantne pary C8000V w **dwóch Availability Zones** przy użyciu **Cloud OnRamp for Multi-Cloud** albo Transit Gateway Connect/vWAN — unikając awarii pojedynczej AZ i eliminując ręczne skryptowanie tablic routingu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dobór instancji AWS/Azure i Jumbo MTU',
          detail:
            'Wybieraj instancje zoptymalizowane obliczeniowo wspierające sprzętowe instrukcje krypto **AES-NI** oraz Enhanced Networking (np. AWS `c5n`/`c6in`, Azure `F8s_v2`/`D8s_v5`). Pamiętaj, że enkapsulacja AWS Transit Gateway / VPC ogranicza MTU ścieżki — zweryfikuj **ograniczanie TCP MSS** (zwykle `1360` lub `1350`) na każdym chmurowym interfejsie tunelowym.'
        },
        {
          title: 'Rozruch wirtualnych brzegów przez cloud-init',
          detail:
            'Wirtualne instancje C8000V nie mają fizycznych układów TPM SUDI; uwierzytelniają się za pomocą **wirtualnych tokenów programowych (OTP)** dostarczanych przez **`cloud-init` / user-data** (`ciscosdwan_cloud_init.cfg`) wygenerowany przez Manager — co czyni automatyczny provisioning Terraform/IaC czystym i powtarzalnym.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wykonuj migracji na żywo (vMotion) wysokowydajnego C8000V z **SR-IOV** ani nie umieszczaj C8000V na **przeładowanym hoście ESXi** obok „głośnych” maszyn bazodanowych. Skoki oczekiwania CPU-ready natychmiast przekładają się na utratę pakietów BFD i fałszywe zdarzenia awarii lokalizacji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Ponieważ C8000V jest oprogramowaniem efemerycznym, utrzymuj **wzorcowe szablony IaC (Terraform/ARM/CloudFormation)** oraz niezmienne wersje obrazów. Aby wycofać nieudaną zmianę chmurowego routera, uruchom równolegle nową parę C8000V, przypnij poprzednią stabilną Configuration Group, przełącz cele tras VPC/TGW i usuń starą parę.'
        }
      ],
      cliTitles: [
        'Sprawdzenie platformy wirtualnej Catalyst 8000V i przepustowości (Simulated evidence)',
        'Weryfikacja chmurowego MTU i ograniczania MSS na wirtualnym tunelu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show platform hardware throughput level` wyświetla licencjonowany poziom przepustowości krypto (np. 2.5G/5G/10G), mapowania NIC potwierdzają przyspieszone karty ENA/SR-IOV, a `ip tcp adjust-mss` zapobiega zacięciom spowodowanym fragmentacją chmurową.',
      troubleshooting: [
        {
          symptom: 'C8000V w AWS poprawnie przepuszcza małe pingi ICMP, lecz transfery webowe TLS/HTTPS zawieszają się przez koncentrator chmurowy',
          causes: [
            'Brak ograniczania TCP MSS przy wielowarstwowej enkapsulacji IPsec + AWS TGW/GRE.',
            'AWS Security Group lub NACL odrzuca komunikaty ICMP „Fragmentation Needed” (czarna dziura PMTUD).'
          ],
          resolution: [
            'Zastosuj `ip tcp adjust-mss 1350` na interfejsach tunelowych/usługowych C8000V (konserwatywna baza dla chmurowych nakładek).',
            'Zezwól na ICMP Type 3 Code 4 (Fragmentation Needed) w VPC Security Groups i sprawdź rozmiar pakietów pingiem z flagą DF.'
          ]
        },
        {
          symptom: 'Lokalny C8000V na ESXi sporadycznie zrywa tunele BFD mimo niskiego średniego użycia CPU maszyny wirtualnej',
          causes: [
            'Nadsubskrypcja CPU hosta ESXi powodująca wysoki jitter szeregowania `%RDY` (CPU Ready).',
            'Włączony memory ballooning na hoście VMware z powodu braku 100% rezerwacji RAM.'
          ],
          resolution: [
            'Ustaw **100% rezerwacji CPU i RAM** na VM C8000V i przypnij vCPU w obrębie jednego węzła NUMA.',
            'Przeanalizuj metryki `%RDY` w ESXi `esxtop`; celuj w `<1–2%` dla zadań przekazywania SD-WAN czasu rzeczywistego.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt chmurowego brzegu Multi-AZ C8000V w AWS/Azure',
        objectives: [
          'Zaprojektować dwustrefowy (dual-AZ) koncentrator chmurowy C8000V z ENA/Accelerated Networking',
          'Udokumentować pola rozruchowe `cloud-init` i wartości ograniczania MSS'
        ],
        steps: [
          'Rozplanuj podsieci VPC/VNet: Transport (publiczna/NAT), Service (prywatny peering TGW/hub) i Management.',
          'Dobierz rozmiar instancji (`c6in.2xlarge` lub odpowiednik `F8s_v2`) z 8 vCPU, 16 GB RAM i kryptoakceleracją AES-NI.',
          'Wypisz obowiązkowe pola w `ciscosdwan_cloud_init.cfg` (System IP, Site ID, Org Name, Validator FQDN, token OTP).'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego maszyny wirtualne Catalyst 8000V wymagają 100% rezerwacji CPU i RAM na ESXi lub KVM?',
          a: 'B1-B2: Ponieważ współdzielenie CPU lub pamięci wywołuje nagłe pauzy zakłócające przekazywanie pakietów w czasie rzeczywistym i pakiety BFD. Szczegóły Senior: nawet krótkie opóźnienia planisty hypervisora (`%RDY > 5%`) wstrzymują odpytywanie pakietów DPDK i timery BFD, wywołując fałszywe przełączenia tuneli i jitter głosu w całym regionie chmurowym.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób SR-IOV poprawia przepustowość w porównaniu ze standardowym NIC przełącznika wirtualnego na C8000V?',
          a: 'B1-B2: Pozwala maszynie wirtualnej routera komunikować się bezpośrednio z fizyczną kartą sieciową zamiast przez programowy przełącznik hypervisora. Szczegóły Senior: ominięcie vSwitch drastycznie redukuje narzut CPU i opóźnienie przerwań — umożliwiając wielogigabitowe szyfrowane przekazywanie przy wysokim PPS — kosztem utraty standardowej migracji na żywo vMotion.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym uwierzytelnianie wirtualnego C8000V różni się od fizycznych routerów Catalyst 8200/8300?',
          a: 'B1-B2: Wirtualne routery nie mają fizycznego układu bezpieczeństwa, więc używają jednorazowego tokenu wygenerowanego przez Manager. Szczegóły Senior: fizyczne urządzenia mają fabrycznie wgrane układy **SUDI/TPM** z certyfikatem tożsamości X.509. Wirtualne instancje C8000V ładują Chassis UUID + **jednorazowe hasło (OTP)** przez `cloud-init`, aby uwierzytelnić się w Validator, otrzymać podpisany certyfikat z Manager/CA i zablokować tożsamość.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ograniczanie TCP MSS jest jeszcze bardziej krytyczne we wdrożeniach C8000V w AWS/Azure niż na zwykłych łączach oddziałowych?',
          a: 'B1-B2: Sieci chmurowe dokładają kolejne warstwy tunelowania zmniejszające rozmiar pakietu, a zapory chmurowe często blokują komunikaty o fragmentacji. Szczegóły Senior: połączenie SD-WAN IPsec ESP + NAT-T + enkapsulacji AWS TGW/GRE lub Azure vWAN pozostawia mniej miejsca na MTU ładunku. Ustawienie `ip tcp adjust-mss` (np. `1350` bajtów) zapobiega cichym zacięciom TLS/HTTPS przez czarne dziury PMTUD.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 11. sdwan5d1-arch-modern-vs-legacy-terms
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-modern-vs-legacy-terms',
    {
      title: 'Термінологія Cisco Catalyst SD-WAN 20.12+/17.12+ і попередні назви Viptela',
      designBrief:
        'Точно зіставте попередні назви Viptela (vManage, vSmart, vBond, vEdge, Feature Templates) із сучасною термінологією Cisco Catalyst SD-WAN 20.12+/17.12+ (Manager, Controller, Validator, Configuration Groups), зберігаючи вміння правильно читати CLI/API.',
      overview:
        'Починаючи з **Catalyst SD-WAN 20.12 / IOS-XE 17.12**, Cisco уніфікувала брендування під назвою **Catalyst SD-WAN** і переробила інтерфейс керування (**UX 2.0**). Старші архітектори мають вільно володіти обома словниками — адже сучасна документація GUI вживає **Manager / Controller / Validator / Configuration Groups**, тоді як вивід CLI, кінцеві точки API та старіші матеріали досі показують `vmanage`, `vsmart`, `vbond` і `vedge`.',
      keyConcepts: [
        {
          term: 'Таблиця відповідності ребрендингу компонентів',
          detail:
            '**vManage** → **Catalyst SD-WAN Manager**; **vSmart** → **Catalyst SD-WAN Controller**; **vBond** → **Catalyst SD-WAN Validator**; **vEdge/cEdge** → **WAN Edge**; **vAnalytics** → **Catalyst SD-WAN Analytics**; **vManage Portal** → **Catalyst SD-WAN Portal**.'
        },
        {
          term: 'Feature/Device Templates проти Configuration Groups (UX 2.0)',
          detail:
            'Попередні **Device + Feature Templates** вимагали клонування жорстких помайданчикових шаблонів із плоскими CSV-таблицями змінних. **Configuration Groups + Feature Profiles** (Transport, Service, System, Policy Object) надають модульні, багаторазово використовувані JSON-блоки, зручні для API та масштабованої щоденної експлуатації (Day-2).'
        },
        {
          term: 'Чому старі рядки зберігаються в CLI та API',
          detail:
            'Cisco навмисно зберегла базові ідентифікатори протоколу (`peer-type vsmart`, `vmanage`, `vbond`, `/dataservice/*`), щоб захистити зворотну сумісність наявної Python-автоматизації, моніторингу SNMP та експлуатаційних скриптів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Переклад між архітектурними слайдами та живим CLI',
          detail:
            'Під час аудиту ранбуків або співбесід очікуйте змішаного формулювання: схема CVD показує **Validator**, тоді як `show sdwan control connections` виводить **`vbond`**. Не витрачайте хвилини під час інциденту на пошук `show sdwan validator` — завжди перевіряйте синтаксис CLI на реальній гілці IOS-XE.'
        },
        {
          title: 'Шлях міграції: від Templates до Configuration Groups',
          detail:
            'Cisco підтримує поступову міграцію попередніх Device Templates на **Configuration Groups** по окремих майданчиках. Уникайте змішування старих шаблонів і Configuration Groups на одному архетипі маршрутизатора; спершу стандартизуйте нові майданчики (greenfield) на Configuration Groups (20.12+/20.15+).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Не перейменовуйте наявні ключі API, скрипти чи SNMP-пастки в очікуванні зникнення токенів `vsmart`/`vmanage`/`vbond`. Поломка регулярних виразів парсерів під час оновлення версії осліплює систему сповіщень NOC щодо коливань площини керування.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте експортовану **резервну копію еталонного шаблону** перед переведенням пілотного майданчика з Device Templates на Configuration Groups. Якщо мапінг змінних профілю дає неочікувані розбіжності конфігурації, перевірте порівняння у Config Preview до застосування та тримайте знімки для відкату в Manager.'
        }
      ],
      cliTitles: [
        'Старі рядки всередині сучасного виводу CLI IOS-XE 17.12+ (Simulated evidence)',
        'Аудит методу керування конфігурацією — CLI проти Template проти Config Group (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): навіть у сучасних випусках 17.12+/20.12+ операційний вивід CLI зберігає токени `vmanage`, `vsmart`, `vbond` та `vedge` у полях `PEER-TYPE` і `personality` для зворотної сумісності скриптів.',
      comparisonTable: {
        title: 'Попередня термінологія Viptela проти сучасної Catalyst SD-WAN 20.12+',
        headers: ['Попередній термін Viptela', 'Сучасна назва Catalyst SD-WAN', 'Токен CLI / API, що лишився'],
        rows: [
          ['vManage', 'Catalyst SD-WAN Manager', '`vmanage` / `/dataservice/*`'],
          ['vSmart', 'Catalyst SD-WAN Controller', '`vsmart`'],
          ['vBond', 'Catalyst SD-WAN Validator', '`vbond` / `orchestrator`'],
          ['vEdge / cEdge', 'Catalyst SD-WAN Edge (WAN Edge)', '`vedge`'],
          ['Device + Feature Templates', 'Configuration Groups + Feature Profiles', '`config-group`'],
          ['vAnalytics', 'Catalyst SD-WAN Analytics', '`analytics`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Молодший інженер не може знайти «vSmart» або «Device Templates» у щойно оновленому інтерфейсі Manager 20.12+',
          causes: [
            'Документація або навчальний курс посилаються на старі назви Viptela до ребрендингу, тоді як стенд працює на UX 2.0 Catalyst SD-WAN.'
          ],
          resolution: [
            'Надайте перехресну довідкову таблицю, що зіставляє старі терміни із сучасними шляхами меню UX 2.0 (`Configuration > Configuration Groups` / `Workflows`).'
          ]
        },
        {
          symptom: 'Застосування конфігурації зазнає збою під час пілотного переходу з Template на Config Group',
          causes: [
            'Неприв’язана змінна конкретного майданчика (наприклад, пароль сусіда BGP або IP loopback) залишилася порожньою в новому Feature Profile.'
          ],
          resolution: [
            'Завжди перевіряйте **Config Diff Preview** перед розгортанням Configuration Group; переконайтеся, що кожен заповнювач змінної коректно розв’язується до прив’язки до продуктивних граничних вузлів.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перехресне зіставлення термінології та мапінг профілів UX 2.0',
        objectives: [
          'Перевести наявні Feature Templates у модульні Feature Profiles UX 2.0',
          'Перевірити, що наявні скрипти CLI/API переживають ребрендинг 20.12+'
        ],
        steps: [
          'Візьміть наявний Device Template філії (System, Banner, VPN 0, VPN 10, VPN 512, Security) і призначте кожну частину до відповідного типу сучасного Feature Profile.',
          'Перевірте гіпотетичний скрипт моніторингу, що парсить `show sdwan control connections`, і підтвердьте відсутність збоїв через ребрендинг.',
          'Задокументуйте обидві назви — сучасну й попередню — у ранбуку ескалації вашої команди для швидшої міжкомандної взаємодії.'
        ]
      },
      interviewQA: [
        {
          q: 'Які сучасні назви у Catalyst SD-WAN 20.12+ мають vManage, vSmart та vBond?',
          a: 'B1-B2: Manager, Controller і Validator. Деталі Senior: Cisco перейменувала vManage → **Catalyst SD-WAN Manager**, vSmart → **Catalyst SD-WAN Controller** і vBond → **Catalyst SD-WAN Validator** для уніфікації портфеля — водночас зберігши токени `vmanage`/`vsmart`/`vbond` у виводі CLI та REST API задля зворотної сумісності.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо Cisco запровадила Configuration Groups та Feature Profiles у UX 2.0 на заміну Device Templates?',
          a: 'B1-B2: Попередні Device Templates ставали громіздкими й жорсткими, коли підприємство мало сотні дещо відмінних майданчиків. Деталі Senior: Configuration Groups використовують модульні багаторазові Feature Profiles на базі JSON (System, Transport, Service, Policy Object) із чистішими API, меншою кількістю дубльованих шаблонів і керованими робочими процесами — прискорюючи автоматизацію й зменшуючи розростання змінних.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи ламає оновлення до Catalyst SD-WAN 20.12+ скрипти автоматизації, що шукають через grep `vsmart` або `vbond`?',
          a: 'B1-B2: Загалом ні, оскільки базові рядки CLI та API зберегли свої попередні імена. Деталі Senior: Cisco зберегла токени на кшталт `peer-type vsmart`, `vbond`, `vmanage` і `vedge` у виводах `show sdwan` та JSON-відповідях `/dataservice/*` — проте перед оновленням продуктивного середовища завжди слід проганяти регресійне тестування автоматизації на тестовому Manager.',
          difficulty: 'Senior'
        },
        {
          q: 'Як архітектор має безпечно переводити наявний парк із Device Templates на Configuration Groups?',
          a: 'B1-B2: Поступово на пілотних майданчиках із ретельною перевіркою config diff перед кожним застосуванням. Деталі Senior: побудуйте еквівалентні Feature Profiles відповідно до поточних продуктивних шаблонів, виконайте вбудовану міграцію та перегляд різниці спершу на одній некритичній філії, перевірте паритет маршрутизації/QoS/безпеки й розгортайте хвилями, зберігаючи експортовані резервні копії старих шаблонів.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Terminologia Cisco Catalyst SD-WAN 20.12+/17.12+ a dawne nazwy Viptela',
      designBrief:
        'Precyzyjnie powiąż dawne nazwy Viptela (vManage, vSmart, vBond, vEdge, Feature Templates) ze współczesnym słownictwem Cisco Catalyst SD-WAN 20.12+/17.12+ (Manager, Controller, Validator, Configuration Groups), zachowując umiejętność poprawnej interpretacji CLI/API.',
      overview:
        'Począwszy od **Catalyst SD-WAN 20.12 / IOS-XE 17.12**, Cisco ujednoliciło nazewnictwo pod marką **Catalyst SD-WAN** i przebudowało interfejs zarządzania (**UX 2.0**). Starsi architekci muszą płynnie posługiwać się obydwoma słownikami — ponieważ nowoczesna dokumentacja GUI mówi **Manager / Controller / Validator / Configuration Groups**, podczas gdy wyniki CLI, punkty końcowe API oraz starsze materiały certyfikacyjne wciąż wyświetlają `vmanage`, `vsmart`, `vbond` i `vedge`.',
      keyConcepts: [
        {
          term: 'Mapa zmian nazw komponentów',
          detail:
            '**vManage** → **Catalyst SD-WAN Manager**; **vSmart** → **Catalyst SD-WAN Controller**; **vBond** → **Catalyst SD-WAN Validator**; **vEdge/cEdge** → **WAN Edge**; **vAnalytics** → **Catalyst SD-WAN Analytics**; **vManage Portal** → **Catalyst SD-WAN Portal**.'
        },
        {
          term: 'Feature/Device Templates a Configuration Groups (UX 2.0)',
          detail:
            'Dawne **Device + Feature Templates** wymagały klonowania sztywnych szablonów per lokalizacja z płaskimi arkuszami zmiennych CSV. **Configuration Groups + Feature Profiles** (Transport, Service, System, Policy Object) dostarczają modularne, wielokrotnego użytku bloki JSON przyjazne dla API i skalowalnej eksploatacji Day-2.'
        },
        {
          term: 'Dlaczego dawne ciągi znaków przetrwały w CLI i API',
          detail:
            'Cisco celowo zachowało bazowe identyfikatory protokołów (`peer-type vsmart`, `vmanage`, `vbond`, `/dataservice/*`), aby chronić wsteczną kompatybilność istniejącej automatyzacji w Pythonie, monitoringu SNMP oraz skryptów operacyjnych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Tłumaczenie między slajdami architektury a żywym CLI',
          detail:
            'Podczas audytu runbooków lub rozmów rekrutacyjnych spodziewaj się mieszanego słownictwa: diagram CVD wskazuje **Validator**, podczas gdy `show sdwan control connections` wypisuje **`vbond`**. Nie trać minut podczas awarii na szukanie `show sdwan validator` — zawsze weryfikuj składnię CLI na docelowej linii IOS-XE.'
        },
        {
          title: 'Ścieżka migracji: od Templates do Configuration Groups',
          detail:
            'Cisco wspiera stopniową migrację dawnych Device Templates do **Configuration Groups** per lokalizacja. Unikaj mieszania starych szablonów i Configuration Groups na tym samym typie routera; w pierwszej kolejności standaryzuj nowe lokalizacje (greenfield) na Configuration Groups (20.12+/20.15+).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nie zmieniaj nazw istniejących kluczy API, skryptów ani pułapek SNMP w oczekiwaniu, że tokeny `vsmart`/`vmanage`/`vbond` znikną. Uszkodzenie wyrażeń regularnych parserów podczas aktualizacji wersji oślepia system alarmowania NOC dla niestabilności płaszczyzny sterowania.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zachowaj wyeksportowaną **wzorcową kopię zapasową szablonu** przed konwersją lokalizacji pilotażowej z Device Templates do Configuration Groups. Jeśli mapowanie zmiennych profilu wywoła nieoczekiwane różnice w konfiguracji, sprawdź podgląd porównania w Config Preview przed zatwierdzeniem i zachowaj migawki wycofania w Manager.'
        }
      ],
      cliTitles: [
        'Dawne ciągi znaków wewnątrz nowoczesnego wyjścia CLI IOS-XE 17.12+ (Simulated evidence)',
        'Audyt metody zarządzania konfiguracją — CLI vs Template vs Config Group (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): nawet w nowoczesnych wydaniach 17.12+/20.12+ wyniki operacyjne CLI zachowują tokeny `vmanage`, `vsmart`, `vbond` i `vedge` w polach `PEER-TYPE` oraz `personality` dla wstecznej zgodności skryptów.',
      comparisonTable: {
        title: 'Dawne słownictwo Viptela a współczesna terminologia Catalyst SD-WAN 20.12+',
        headers: ['Dawny termin Viptela', 'Współczesna nazwa Catalyst SD-WAN', 'Token CLI / API nadal używany'],
        rows: [
          ['vManage', 'Catalyst SD-WAN Manager', '`vmanage` / `/dataservice/*`'],
          ['vSmart', 'Catalyst SD-WAN Controller', '`vsmart`'],
          ['vBond', 'Catalyst SD-WAN Validator', '`vbond` / `orchestrator`'],
          ['vEdge / cEdge', 'Catalyst SD-WAN Edge (WAN Edge)', '`vedge`'],
          ['Device + Feature Templates', 'Configuration Groups + Feature Profiles', '`config-group`'],
          ['vAnalytics', 'Catalyst SD-WAN Analytics', '`analytics`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Młodszy inżynier nie może znaleźć „vSmart” ani „Device Templates” w świeżo zaktualizowanym UI Manager 20.12+',
          causes: [
            'Dokumentacja lub szkolenie odwołuje się do nazw Viptela sprzed rebrandingu, podczas gdy laboratorium działa na UX 2.0 Catalyst SD-WAN.'
          ],
          resolution: [
            'Udostępnij tabelę mapowania łączącą dawne nazwy ze współczesnymi ścieżkami menu UX 2.0 (`Configuration > Configuration Groups` / `Workflows`).'
          ]
        },
        {
          symptom: 'Wypychanie konfiguracji kończy się błędem podczas pilotażowej konwersji z Template na Config Group',
          causes: [
            'Niezmapowana zmienna specyficzna dla lokalizacji (np. hasło sąsiada BGP lub IP loopback) pozostała pusta w nowym Feature Profile.'
          ],
          resolution: [
            'Zawsze sprawdzaj **Config Diff Preview** przed wdrożeniem Configuration Group; potwierdź, że każdy symbol zmiennej rozwiązuje się poprawnie przed przypięciem do brzegów produkcyjnych.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Tabela mapowania terminologii i profili UX 2.0',
        objectives: [
          'Przełożyć dawne Feature Templates na modularne Feature Profiles UX 2.0',
          'Zweryfikować, że istniejące skrypty CLI/API przetrwają rebranding 20.12+'
        ],
        steps: [
          'Weź istniejący oddziałowy Device Template (System, Banner, VPN 0, VPN 10, VPN 512, Security) i przypisz każdy element do współczesnego typu Feature Profile.',
          'Przeprowadź audyt przykładowego skryptu monitorującego parsującego `show sdwan control connections` i potwierdź brak błędów po zmianie nazw.',
          'Udokumentuj obie nazwy — współczesną i dawną — w runbooku eskalacji zespołu w celu sprawniejszej komunikacji międzyzespołowej.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak brzmią współczesne nazwy w Catalyst SD-WAN 20.12+ dla vManage, vSmart i vBond?',
          a: 'B1-B2: Manager, Controller i Validator. Szczegóły Senior: Cisco zmieniło nazwy vManage → **Catalyst SD-WAN Manager**, vSmart → **Catalyst SD-WAN Controller** oraz vBond → **Catalyst SD-WAN Validator** dla ujednolicenia portfolio — zachowując jednocześnie tokeny `vmanage`/`vsmart`/`vbond` w wynikach CLI i REST API dla wstecznej zgodności.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Cisco wprowadziło Configuration Groups i Feature Profiles w UX 2.0 w miejsce Device Templates?',
          a: 'B1-B2: Dawne Device Templates stawały się sztywne i trudne w utrzymaniu, gdy firma miała setki nieco różniących się oddziałów. Szczegóły Senior: Configuration Groups wykorzystują modularne, wielokrotnego użytku Feature Profiles oparte na JSON (System, Transport, Service, Policy Object) z czystszymi API, mniejszą liczbą duplikatów szablonów i prowadzonymi przepływami — przyspieszając automatyzację i redukując rozrost zmiennych.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy aktualizacja do Catalyst SD-WAN 20.12+ psuje skrypty automatyzacji wyszukujące `vsmart` lub `vbond`?',
          a: 'B1-B2: Zasadniczo nie, ponieważ bazowe ciągi CLI i API zachowały dawne nazwy. Szczegóły Senior: Cisco utrzymało tokeny takie jak `peer-type vsmart`, `vbond`, `vmanage` i `vedge` w wyjściach `show sdwan` oraz ładunkach JSON `/dataservice/*` — niemniej zawsze należy przetestować regresyjnie automatyzację na testowym Manager przed aktualizacją produkcji.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak architekt powinien bezpiecznie migrować istniejącą flotę z Device Templates do Configuration Groups?',
          a: 'B1-B2: Stopniowo na lokalizacjach pilotażowych, uważnie sprawdzając różnice konfiguracji przed każdym wdrożeniem. Szczegóły Senior: zbuduj równoważne Feature Profiles odpowiadające bieżącym szablonom produkcyjnym, uruchom wbudowaną migrację i podgląd różnic najpierw na jednym niekrytycznym oddziale, zweryfikuj parytet routingu/QoS/bezpieczeństwa i wdrażaj falami, zachowując wyeksportowane kopie dawnych szablonów.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 12. sdwan5d1-arch-design-50site-mfg
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-design-50site-mfg',
    {
      title: 'Проєкт міжнародної виробничої WAN на 50 майданчиків — вузли агрегації, заводи, офіси та межі OT',
      designBrief:
        'Розробіть наскрізний проєкт міжнародної виробничої SD-WAN на 50 майданчиків із 2 концентраторами в ЦОД, 8 заводами, 40 корпоративними офісами, гібридним транспортом MPLS+DIA та суворою сегментацією IT/OT.',
      overview:
        'На реальних співбесідах рівня **Principal Architect** рідко ставлять ізольовані питання про CLI — вас просять **спроєктувати цілу корпоративну WAN**. Цей типовий проєкт об’єднує **2 концентратори в ЦОД** (основний EU + резервний NA/EU DR), **8 високодоступних виробничих заводів** (цілодобові MES/ERP + ізольовані комірки OT/ICS) і **40 корпоративних офісів** (вихід DIA з переважанням SaaS) в єдину фабрику Cisco Catalyst SD-WAN із детермінованим перемиканням і суворою сегментацією VPN за моделлю Пердью.',
      keyConcepts: [
        {
          term: 'Архетипи майданчиків і рівні обладнання',
          detail:
            '**2 концентратори ЦОД**: подвійні пари Catalyst 8500-12X (однаковий `site-id` на ЦОД, аплінки 10G/40G, dual PSU). **8 заводів**: подвійні пари Catalyst 8300 (`mpls` + `biz-internet` + опційний резерв 5G, dual PSU, HA). **40 офісів**: одинарні або подвійні Catalyst 8200-1N-4T (подвійний ISP DIA `biz-internet` + локальний вихід SaaS/SSE).'
        },
        {
          term: 'Макросегментація VPN (IT проти OT)',
          detail:
            '**VPN 10** = корпоративний IT (ERP, AD, голос), **VPN 20** = виробничий OT/MES (обмежений авторизованими jump/MES-серверами через концентратор — **нуль прямого виходу в Інтернет**!), **VPN 30** = гостьовий Wi-Fi (лише локальний NAT DIA, нуль доступу до ЦОД), **VPN 512** = позасмугове керування OOB.'
        },
        {
          term: 'Топологія та політика регіонального спрямування',
          detail:
            '**VPN 10 (Corp)**: hub-and-spoke до регіонального ЦОД для ERP, опційний прямий spoke-to-spoke для VoIP/UC. **VPN 20 (OT)**: суворо **лише hub-and-spoke** із централізованим включенням міжмережевого екрана на концентраторах ЦОД у ланцюжок сервісів (нуль горизонтальної маршрутизації завод-завод). **VPN 30 (Guest)**: прямий локальний вихід DIA без потрапляння в тунелі оверлею.'
        }
      ],
      architectureDetails: [
        {
          title: 'Узгодження класів AAR і QoS',
          detail:
            'Застосуйте 4-класовий QoS (EF Voice, AF41 MES/OT Telemetry, AF21 ERP/Business, Best-Effort Bulk). Налаштуйте AAR так, щоб **OT/MES та Voice** надавали перевагу `mpls` (SLA: <30ms RTT, <1% втрат, <10ms джитера) з автоматичним перемиканням на `biz-internet` лише за порушення SLA каналом MPLS — захищаючи виробничі лінії від сплесків у публічному Інтернеті.'
        },
        {
          title: 'Межа DMZ і проміжного хоста IT/OT',
          detail:
            'SD-WAN **VPN 20** переносить шифровану телеметрію OT суворо від заводських міжмережевих екранів Industrial DMZ (рівень Purdue 3.5) до ядра OT у ЦОД — ніколи безпосередньо до комутаторів PLC/SCADA рівнів 1–2. Забезпечуйте **перевірку Zero Trust** між VPN 10 (Corp) і VPN 20 (OT) на міжмережевому екрані зі станом у ЦОД.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не допускайте спільних таблиць маршрутизації чи пулів NAT між **гостьовим (VPN 30)** або **корпоративним виходом в Інтернет** та **OT (VPN 20)**, і не тестуйте зміни політик AAR під час пікових виробничих змін заводів. Один помилковий витік маршрутів extranet миттєво порушує відповідність вимогам OT.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Розгортайте у **3 хвилі**: Хвиля 0 (концентратори ЦОД + лабораторний завод), Хвиля 1 (5 корпоративних офісів), Хвиля 2 (решта офісів + 1 пілотний завод), Хвиля 3 (решта 7 заводів під час планових зупинок вихідного дня). Зберігайте старий MPLS CE активним у резерві сервісного BGP на кожному заводі протягом 30 днів.'
        }
      ],
      cliTitles: [
        'Підсумок топології з двома маршрутизаторами заводу та розділення VPN (Simulated evidence)',
        'Перевірка однакового Site-ID концентратора ЦОД і політики вставки сервісів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): заводські cEdge підтримують ізольовані VRF (`10`, `20`, `30`, `512`), VPN 20 отримує виключно префікси OT від концентратора через вставку сервісу міжмережевого екрана ЦОД, а AAR утримує VoIP/MES на MPLS, доки SLA не деградує.',
      comparisonTable: {
        title: 'Проєкт виробничої мережі на 50 майданчиків — підсумок архетипів',
        headers: ['Архетип', 'Кількість', 'Платформа', 'Транспорти', 'Перенесені VPN'],
        rows: [
          ['Концентратори ЦОД', '2 пари (4)', 'C8500-12X', 'MPLS + DIA (10G/40G)', '10, 20, 512'],
          ['Заводи (24×7)', '8 пар (16)', 'C8300-2N2S-4T2X', 'MPLS + DIA + 5G', '10, 20, 30, 512'],
          ['Корпоративні офіси', '40 майданчиків', 'C8200-1N-4T', 'Dual DIA (локальний вихід)', '10, 30, 512']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Корпоративний ноутбук в Office-12 може пінгувати сервер MES на Plant-03 напряму, оминаючи міжмережевий екран ЦОД',
          causes: [
            'Централізована політика керування випадково передала префікси VPN 10 у VPN 20 або пропустила вставку міжмережевого екрана в ланцюжок сервісів на концентраторі ЦОД.',
            'Локальний маршрутизатор заводу налаштований із небажаним обміном маршрутами між VRF.'
          ],
          resolution: [
            'Перевірте `show sdwan omp routes vpn 20` на Plant-03, щоб переконатися в наявності лише префіксів концентратора ЦОД.',
            'Виправте централізовану політику керування, прибравши прямий між-VPN витік і примусово ввімкнувши вставку міжмережевого екрана ЦОД у ланцюжок сервісів.'
          ]
        },
        {
          symptom: 'Виробничий сканер MES на заводі скидає сесії при короткочасному коливанні MPLS під час робіт оператора',
          causes: [
            'Інтервал або множник зондування AAR спрацював занадто повільно, або канал DIA ISP не мав достатнього MTU, що викликало втрату пакетів після перемикання.'
          ],
          resolution: [
            'Перевірте час перемикання у планове вікно обслуговування (`show sdwan bfd history`).',
            'Переконайтеся, що `biz-internet` має ідентичне обмеження MSS (`1360` байтів) і політику QoS, як і `mpls`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Накреслити й захистити проєкт виробничої WAN на 50 майданчиків',
        objectives: [
          'Виділити детерміновані Site ID та System IP для всіх 50 майданчиків',
          'Визначити топологію, AAR та межі міжмережевого екрана IT/OT'
        ],
        steps: [
          'Створіть чітку схему нумерації: концентратори ЦОД (`site-id 100, 200`), заводи (`1001–1008`), офіси (`2001–2040`).',
          'Обчисліть загальну кількість тунелів IPsec/BFD для Hub DC-1, що термінує 8 заводів із двома маршрутизаторами + 40 офісів.',
          'Підготуйте 3-слайдове резюме ризиків для керівництва: ізоляція IT/OT, план переключення хвилями Wave 0–3 і критерії відкату на MPLS.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому в цьому проєкті корпоративні офіси отримують подвійний DIA, а виробничі заводи зберігають MPLS + DIA?',
          a: 'B1-B2: Офіси переважно користуються хмарним SaaS, де достатньо недорогого Інтернету, тоді як заводам потрібні контрактні показники SLA оператора й низький джитер для виробничих ліній. Деталі Senior: гібридний MPLS + DIA надає заводам детерміновані операторські SLA для чутливої до затримки телеметрії MES/OT/ERP плюс високошвидкісний резерв Інтернету — запобігаючи дорогому простою виробництва через проблеми публічного пірингу ISP.',
          difficulty: 'Principal'
        },
        {
          q: 'Як Catalyst SD-WAN забезпечує суворе розділення IT/OT на всіх 8 заводах і 2 центрах обробки даних?',
          a: 'B1-B2: Окремі VPN тримають трафік IT, OT та гостьовий трафік повністю ізольованими наскрізь. Деталі Senior: VPN 20 (OT/MES) проходить виключно між заводськими екранами IDMZ рівня Purdue 3.5 і концентраторами ЦОД у топології hub-and-spoke без жодного прямого виходу в Інтернет. Будь-який необхідний доступ IT до OT повинен проходити через міжмережевий екран ЦОД зі збереженням стану через явну вставку в ланцюжок сервісів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому корпоративний гостьовий Wi-Fi (VPN 30) має виходити в Інтернет локально на кожному майданчику замість зворотної маршрутизації через SD-WAN?',
          a: 'B1-B2: Пересилання гостьового трафіку назад до ЦОД марнує дорогу смугу пропускання концентратора й підвищує ризик безпеки. Деталі Senior: локальний вихід NAT DIA тримає недовірені гостьові пристрої повністю поза шифрованою фабрикою оверлею, знижує навантаження на QFP/тунелі концентратора та усуває зайву затримку зворотного маршруту.',
          difficulty: 'Senior'
        },
        {
          q: 'Як би ви розподілили етапи впровадження цього проєкту на 50 майданчиків, щоб мінімізувати ризик простою виробництва?',
          a: 'B1-B2: Спершу концентратори та офіси, а заводи залишити на планові вікна обслуговування у вихідні. Деталі Senior: Хвиля 0 перевіряє концентратори ЦОД і лабораторний завод; Хвилі 1–2 відпрацьовують операційні ранбуки на корпоративних офісах; Хвиля 3 мігрує заводи по одному за резервними старими маршрутизаторами MPLS CE під час планових зупинок із задокументованими тригерами відкату.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Projekt międzynarodowej WAN dla 50 lokalizacji produkcyjnych — koncentratory, fabryki, biura i granice OT',
      designBrief:
        'Opracuj kompletny projekt międzynarodowej produkcyjnej SD-WAN dla 50 lokalizacji z 2 koncentratorami w DC, 8 zakładami, 40 biurami firmowymi, transportem hybrydowym MPLS+DIA i ścisłą segmentacją IT/OT.',
      overview:
        'Na rzeczywistych rozmowach na poziom **Principal Architect** rzadko padają oderwane pytania o CLI — proszą o **zaprojektowanie całej firmowej sieci WAN**. Ten wzorcowy projekt łączy **2 koncentratory Data Center** (główny EU + zapasowy NA/EU DR), **8 wysokodostępnych zakładów produkcyjnych** (24×7 MES/ERP + izolowane komórki OT/ICS) i **40 biur firmowych** (lokalne wyjście DIA z przewagą SaaS) w jeden spójny fabric Cisco Catalyst SD-WAN z deterministycznym przełączaniem awaryjnym i ścisłą segmentacją VPN zgodną z modelem Purdue.',
      keyConcepts: [
        {
          term: 'Archetypy lokalizacji i klasy sprzętu',
          detail:
            '**2 koncentratory DC**: podwójne pary Catalyst 8500-12X (ten sam `site-id` na DC, uplinki 10G/40G, dual PSU). **8 fabryk**: podwójne pary Catalyst 8300 (`mpls` + `biz-internet` + opcjonalny zapas 5G, dual PSU, HA). **40 biur**: pojedyncze lub podwójne Catalyst 8200-1N-4T (podwójny ISP DIA `biz-internet` + lokalne wyjście SaaS/SSE).'
        },
        {
          term: 'Makrosegmentacja VPN (IT vs OT)',
          detail:
            '**VPN 10** = korporacyjne IT (ERP, AD, głos), **VPN 20** = produkcyjne OT/MES (ograniczone do autoryzowanych serwerów jump/MES przez koncentrator — **zero bezpośredniego wyjścia do Internetu**!), **VPN 30** = gościnne Wi-Fi (tylko lokalny NAT DIA, brak dostępu do DC), **VPN 512** = zarządzanie pozapasmowe OOB.'
        },
        {
          term: 'Topologia i polityka kierowania regionalnego',
          detail:
            '**VPN 10 (Corp)**: hub-and-spoke do regionalnego DC dla ERP, opcjonalny bezpośredni spoke-to-spoke dla VoIP/UC. **VPN 20 (OT)**: ściśle **wyłącznie hub-and-spoke** ze scentralizowanym wpięciem zapory w DC w łańcuch usług (zero routingu wschód-zachód między fabrykami). **VPN 30 (Guest)**: bezpośrednie lokalne wyjście DIA zablokowane przed wejściem do tuneli overlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dopasowanie klas AAR i QoS',
          detail:
            'Zastosuj 4-klasowy QoS (EF Voice, AF41 MES/OT Telemetry, AF21 ERP/Business, Best-Effort Bulk). Skonfiguruj AAR tak, aby **OT/MES i Voice** preferowały `mpls` (SLA: <30ms RTT, <1% strat, <10ms jittera) z automatycznym przełączeniem na `biz-internet` dopiero przy naruszeniu SLA przez MPLS — chroniąc linie produkcyjne przed skokami w publicznym Internecie.'
        },
        {
          title: 'Granica DMZ i hosta przesiadkowego IT/OT',
          detail:
            'SD-WAN **VPN 20** przenosi szyfrowaną telemetrię OT wyłącznie z fabrycznych zapór Industrial DMZ (poziom Purdue 3.5) do rdzenia OT w DC — nigdy bezpośrednio na surowe przełączniki PLC/SCADA poziomów 1–2. Utrzymuj **inspekcję Zero Trust** między VPN 10 (Corp) i VPN 20 (OT) na zaporze stanowej w DC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie pozwól, aby **ruch gościnny (VPN 30)** lub **korporacyjne wyjście internetowe** współdzieliły tablice routingu albo pule NAT z **OT (VPN 20)**, i nie testuj zmian polityk AAR w godzinach szczytowych zmian produkcyjnych. Jeden błędny przeciek tras extranet natychmiast łamie zgodność OT.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdrażaj w **3 falach**: Fala 0 (koncentratory DC + fabryka laboratoryjna), Fala 1 (5 biur firmowych), Fala 2 (pozostałe biura + 1 fabryka pilotażowa), Fala 3 (pozostałe 7 fabryk podczas planowanych weekendowych przestojów). Utrzymuj stary MPLS CE aktywny w rezerwie BGP po stronie usług w każdej fabryce przez 30 dni.'
        }
      ],
      cliTitles: [
        'Podsumowanie topologii dwóch routerów fabryki i separacji VPN (Simulated evidence)',
        'Weryfikacja wspólnego Site-ID koncentratora DC i polityki wstawiania usług (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): fabryczne cEdge utrzymują izolowane VRF (`10`, `20`, `30`, `512`), VPN 20 odbiera wyłącznie prefiksy OT z koncentratora przez wstawienie usługi zapory DC, a AAR utrzymuje VoIP/MES na MPLS, dopóki SLA nie ulegnie degradacji.',
      comparisonTable: {
        title: 'Projekt sieci produkcyjnej dla 50 lokalizacji — podsumowanie archetypów',
        headers: ['Archetyp', 'Liczba', 'Platforma', 'Transporty', 'Przenoszone VPN'],
        rows: [
          ['Koncentratory DC', '2 pary (4)', 'C8500-12X', 'MPLS + DIA (10G/40G)', '10, 20, 512'],
          ['Fabryki (24×7)', '8 par (16)', 'C8300-2N2S-4T2X', 'MPLS + DIA + 5G', '10, 20, 30, 512'],
          ['Biura firmowe', '40 lokalizacji', 'C8200-1N-4T', 'Dual DIA (wyjście lokalne)', '10, 30, 512']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Firmowy laptop w Office-12 może pingować serwer MES w Plant-03 bezpośrednio, omijając zaporę DC',
          causes: [
            'Centralna polityka sterowania przypadkowo przepuściła prefiksy VPN 10 do VPN 20 lub pominęła wstawienie zapory w łańcuchu usług na koncentratorze DC.',
            'Lokalny router fabryki skonfigurowany z niezamierzonym przeciekiem tras między VRF.'
          ],
          resolution: [
            'Zweryfikuj `show sdwan omp routes vpn 20` na Plant-03, aby upewnić się, że pojawiają się wyłącznie prefiksy koncentratora DC.',
            'Popraw centralną politykę sterowania, blokując bezpośredni przeciek między VPN i wymuszając wstawienie zapory DC w łańcuchu usług.'
          ]
        },
        {
          symptom: 'Fabryczny skaner produkcyjny MES zrywa sesje podczas chwilowego przełączenia MPLS w trakcie prac operatora',
          causes: [
            'Interwał lub mnożnik sondowania AAR zadziałał zbyt wolno albo łącze DIA ISP miało zbyt niskie MTU powodujące odrzucenia pakietów po przełączeniu.'
          ],
          resolution: [
            'Zweryfikuj czas przełączenia w zaplanowanym oknie serwisowym (`show sdwan bfd history`).',
            'Potwierdź, że `biz-internet` posiada identyczne ograniczanie MSS (`1360` bajtów) i politykę QoS jak `mpls`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozrysuj i obroń projekt WAN dla 50 lokalizacji produkcyjnych',
        objectives: [
          'Przydzielić deterministyczne Site ID i System IP dla wszystkich 50 lokalizacji',
          'Zdefiniować topologię, AAR oraz granice zapory IT/OT'
        ],
        steps: [
          'Utwórz przejrzysty schemat numeracji: koncentratory DC (`site-id 100, 200`), fabryki (`1001–1008`), biura (`2001–2040`).',
          'Oblicz łączną liczbę tuneli IPsec/BFD dla Hub DC-1 terminującego 8 fabryk z dwoma routerami + 40 biur.',
          'Przygotuj 3-slajdowe podsumowanie ryzyk dla zarządu obejmujące izolację IT/OT, plan przełączeń Falami 0–3 oraz kryteria wycofania na MPLS.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego w tym projekcie biura firmowe dostają podwójny DIA, podczas gdy zakłady produkcyjne zachowują MPLS + DIA?',
          a: 'B1-B2: Biura korzystają głównie z chmurowego SaaS, gdzie wystarczy niedrogi Internet, natomiast fabryki potrzebują umownych celów SLA operatora i niskiego jittera dla linii produkcyjnych. Szczegóły Senior: hybryda MPLS + DIA zapewnia fabrykom deterministyczne SLA operatora dla wrażliwej na opóźnienia telemetrii MES/OT/ERP oraz wysokoprzepustowe przełączenie awaryjne przez Internet — unikając kosztownych przestojów produkcji wskutek problemów publicznego peeringu ISP.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób Catalyst SD-WAN egzekwuje ścisłą separację IT/OT we wszystkich 8 fabrykach i 2 centrach danych?',
          a: 'B1-B2: Oddzielne VPN utrzymują ruch IT, OT i gościnny całkowicie odizolowany od końca do końca. Szczegóły Senior: VPN 20 (OT/MES) biegnie wyłącznie między fabrycznymi zaporami IDMZ poziomu Purdue 3.5 a koncentratorami DC w topologii hub-and-spoke bez żadnego bezpośredniego wyjścia do Internetu. Każdy wymagany dostęp IT do OT musi przechodzić przez zaporę stanową DC za pomocą jawnego wstawiania w łańcuch usług.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego firmowe Wi-Fi dla gości (VPN 30) powinno wychodzić lokalnie w każdej lokalizacji zamiast wracać przez SD-WAN do DC?',
          a: 'B1-B2: Wysyłanie ruchu gości z powrotem do DC marnuje drogie pasmo koncentratora i zwiększa ryzyko bezpieczeństwa. Szczegóły Senior: lokalne wyjście NAT DIA utrzymuje niezaufane urządzenia gości całkowicie poza szyfrowanym fabriciem overlay, zmniejsza obciążenie QFP/tuneli koncentratora i eliminuje zbędne opóźnienie powrotne.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak rozplanowałbyś wdrożenie tego projektu 50 lokalizacji, aby zminimalizować ryzyko przestoju produkcji?',
          a: 'B1-B2: Zacznij od koncentratorów i biur, a fabryki zostaw na planowane weekendowe okna serwisowe. Szczegóły Senior: Fala 0 waliduje koncentratory DC i fabrykę laboratoryjną; Fale 1–2 sprawdzają runbooki operacyjne w biurach firmowych; Fala 3 migruje fabryki pojedynczo za zapasowymi starymi routerami MPLS CE podczas planowanych przestojów z udokumentowanymi wyzwalaczami wycofania.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 13. sdwan5d1-arch-multivendor-comparison
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-arch-multivendor-comparison',
    {
      title: 'Експертне порівняння компромісів Catalyst SD-WAN, FortiGate SD-WAN, Aruba EdgeConnect і Versa',
      designBrief:
        'Як провідний архітектор, неупереджено й незалежно від постачальників порівняйте Cisco Catalyst SD-WAN, Fortinet Secure SD-WAN, HPE Aruba EdgeConnect і Versa SASE за можливостями маршрутизації, інтеграцією захисту, ліцензуванням і TCO.',
      overview:
        'Від архітекторів рівня Principal очікують рекомендації **найкращого інструмента для бізнесу**, а не сліпого просування одного бренду. **Cisco Catalyst SD-WAN** домінує у складних маршрутизованих корпоративних фабриках і заміні MPLS; **FortiGate Secure SD-WAN** лідирує за співвідношенням ціна/якість для консолідованого NGFW+SD-WAN; **Aruba EdgeConnect** виділяється WAN-оптимізацією та простотою First-Packet iQ; а **Versa** переважає у багатоклієнтських рішеннях MSP і єдиних стеках SASE.',
      keyConcepts: [
        {
          term: 'Сильна ніша Cisco Catalyst SD-WAN',
          detail:
            'Глибока точність маршрутизації BGP/OSPF/VRF, високомасштабне апаратне забезпечення QFP для концентраторів (C8500), зріле розділення 4 площин і безшовна корпоративна інтеграція з Cisco Catalyst LAN (SD-Access), Umbrella/SSE та ThousandEyes.'
        },
        {
          term: 'Сильна ніша FortiGate Secure SD-WAN',
          detail:
            'Неперевершене **співвідношення ціна/продуктивність для філійного NGFW + SD-WAN в одному пристрої** (ASIC NP7/SP5), динамічний IPsec ADVPN 2.0 між філіями та відсутність окремої ліцензії за SD-WAN — хоча складні централізовані оверлеї маршрутизації вимагають суворішої дисципліни FortiManager.'
        },
        {
          term: 'Компроміси Aruba EdgeConnect і Versa',
          detail:
            '**Aruba EdgeConnect** (раніше Silver Peak) пропонує найкращу у класі WAN-оптимізацію (Boost/FEC), інтуїтивний UX Orchestrator і керування застосунками First-Packet iQ — ціною слабшого вбудованого L7-захисту. **Versa** забезпечує глибоку телеком-орієнтовану багатоклієнтність та єдиний стек SASE, популярний серед MSP і глобальних операторів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порівняння ліцензування та прихованого TCO',
          detail:
            'Cisco розділяє обладнання, рівень підписки DNA (Essentials/Advantage/Premier) та опційні модулі безпеки — часто найвищий початковий TCO, який пом’якшують знижки EA. Fortinet включає SD-WAN безкоштовно в пристрої FortiGate (оплата за FortiGuard UTM/FortiManager/FortiAnalyzer). Завжди моделюйте **5-річне продовження + витрати на персонал експлуатації**.'
        },
        {
          title: 'Діагностика та зрілість NOC',
          detail:
            'Великі підприємства з командами рівня CCNP/CCIE швидко опановують Catalyst SD-WAN завдяки знайомим примітивам маршрутизації IOS-XE. Компактні команди середнього бізнесу/ритейлу з фокусом на безпеку часто швидше експлуатують FortiGate SD-WAN із меншою кількістю коробок на шафу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Не намагайтеся нативно поєднувати пропрієтарні оверлеї між Cisco OMP, Fortinet ADVPN і тунелями Aruba — вони **не** взаємодіють на площині керування. Мультивендорні переходи вимагають **чистих L3-стиків у ЦОД/хмарі (BGP/VRF)** між ізольованими доменами.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Проведіть **обмежену в часі 4-тижневу оцінку PoC** на ваших 3 найскладніших реальних сценаріях (наприклад, перемикання при деградації подвійного транспорту, між-VRF BGP leak, безпека локального виходу SaaS), перш ніж підписувати 3–5-річну угоду Enterprise Agreement.'
        }
      ],
      cliTitles: [
        'Вендор-нейтральні перевірки перемикання під час PoC (Simulated evidence)',
        'Перевірка межі стику Cisco OMP проти BGP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): обидві платформи демонструють зондування стану шляху на основі SLA; при поєднанні різних SD-WAN островів під час M&A чи міграції чисте сусідство eBGP VRF на транзитному маршрутизаторі ЦОД/хмари чітко ізолює пропрієтарні площини керування.',
      comparisonTable: {
        title: 'Порівняння платформ SD-WAN від архітектора рівня Senior',
        headers: ['Критерій', 'Cisco Catalyst SD-WAN', 'Fortinet Secure SD-WAN', 'HPE Aruba EdgeConnect', 'Versa Networks'],
        rows: [
          ['Ключова перевага', 'Корпоративний роутинг + масштаб', 'Інтегрований NGFW + TCO', 'WAN Opt + простота UX', 'MSP multi-tenancy / SASE'],
          ['Площина керування', 'OMP + Controllers (vSmart)', 'ADVPN + BGP/iBGP RR', 'Orchestrator + IPsec mesh', 'MP-BGP + Controller'],
          ['Вбудована безпека L7', 'Добра (UTD/AppQoE) + SSE', 'Найкращий ASIC NGFW', 'Помірна (партнер SSE)', 'Сильний єдиний стек SASE'],
          ['Ліцензія SD-WAN', 'DNA Essentials/Adv/Prem', 'У комплекті FortiGate OS', 'Підписка за смугою', 'Підписка / MSP'],
          ['Ідеальна сфера', 'Глобальне складне підприємство', 'Ритейл / компактний SecOps', 'Cloud-first / чутливі до затримки', 'Оператори / MSP / SASE']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інтеграція після M&A вимагає з’єднати придбану компанію на FortiGate SD-WAN із головним офісом на Cisco Catalyst SD-WAN',
          causes: [
            'Команди помилково намагаються термінувати Cisco OMP безпосередньо на пристроях FortiGate.'
          ],
          resolution: [
            'Побудуйте **міжфабричний транзитний стик BGP** на спільному маршрутизаторі ЦОД або AWS/Azure за допомогою стандартних сусідств eBGP поверх IPsec/VRF-Lite із явним фільтруванням маршрутів і запобіганням петлям через SoO/теги.'
          ]
        },
        {
          symptom: 'Виконавчий RFP зайшов у глухий кут, бо постачальники називають непорівнянні цифри пропускної здатності',
          causes: [
            'Кожен вендор наводить цифри для нешифрованого трафіку, IMIX або із розвантаженням SSL за різних стеків безпеки.'
          ],
          resolution: [
            'Стандартизуйте єдиний тестовий профіль RFP: *двонаправлена шифрована пропускна здатність IMIX з активними IPS + URL-фільтрацією + QoS за CPU <70%*, виміряна під час живого PoC.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Об’єктивна оцінювальна картка RFP для 4 постачальників',
        objectives: [
          'Побудувати зважену матрицю оцінювання без прихильності до конкретного вендора',
          'Спроєктувати межу стику BGP після M&A між двома різними постачальниками SD-WAN'
        ],
        steps: [
          'Визначте 6 зважених критеріїв: Глибина маршрутизації/VRF, Інтегрована безпека, Операційний UX, HA/Масштаб, Multi-Tenancy, 5-річний TCO.',
          'Реалістично оцініть Cisco, Fortinet, Aruba і Versa для мережі роздрібної торгівлі з 300 магазинів та IT-командою з 3 осіб.',
          'Накресліть точний транзитний стик eBGP, що з’єднує філіальний острів FortiGate із концентратором ЦОД Catalyst SD-WAN.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли Principal Architect чесно порекомендує FortiGate SD-WAN замість Cisco Catalyst SD-WAN?',
          a: 'B1-B2: Коли компанії потрібен міжмережевий екран і SD-WAN в одному доступному пристрої під керуванням компактної команди безпеки. Деталі Senior: роздрібні мережі чи підприємства середнього масштабу із сотнями малих філій часто отримують суттєво нижчий 5-річний TCO та менше пристроїв у шафі від FortiGate ASIC NGFW + вбудованого SD-WAN/ADVPN — за умови, що їм не потрібна екстремальна складність маршрутизації IOS-XE або вони не прив’язані до наявних контрактів Cisco EA.',
          difficulty: 'Principal'
        },
        {
          q: 'Що дає Cisco Catalyst SD-WAN вирішальну перевагу на дуже великих глобальних підприємствах?',
          a: 'B1-B2: Величезна гнучкість маршрутизації, масштаб виділеної 4-площинної архітектури та тісна інтеграція з кампусними й хмарними інструментами Cisco. Деталі Senior: підприємства, що замінюють складні глобальні магістралі MPLS на 1 000+ майданчиків із багато-VRF політиками BGP/OSPF, концентраторами QFP 100G (C8500), спостережливістю ThousandEyes та інтеграцією Catalyst Center/ISE, виграють від глибини маршрутизації й широти лінійки обладнання Cisco.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи можна напряму встановити сусідство Cisco OMP із тунелями Fortinet ADVPN або Aruba EdgeConnect?',
          a: 'B1-B2: Ні, площина керування SD-WAN кожного постачальника є пропрієтарною. Деталі Senior: під час міграцій або інтеграцій M&A з’єднуйте окремі острови через **нейтральні межі L3** — стандартний eBGP поверх VRF-Lite або IPsec у спільних ЦОД чи хмарних транзитних концентраторах, ніколи не намагаючись змішувати пропрієтарні протоколи керування.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка головна відмінна риса Aruba EdgeConnect порівняно з Cisco та Fortinet?',
          a: 'B1-B2: Дуже просте керування та потужні вбудовані функції WAN-оптимізації. Деталі Senior: EdgeConnect (раніше Silver Peak) вирізняється інтуїтивними оверлеями на основі намірів в Orchestrator, розпізнаванням застосунків First-Packet iQ, корекцією помилок Forward Error Correction (FEC) та оптимізацією WAN Boost — що робить його ідеальним для чутливих до затримки застосунків поверх каналів broadband із втратами.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Eksperckie porównanie kompromisów Catalyst SD-WAN, FortiGate SD-WAN, Aruba EdgeConnect i Versa',
      designBrief:
        'Jako główny architekt przygotuj bezstronne, niezależne od dostawców porównanie Cisco Catalyst SD-WAN, Fortinet Secure SD-WAN, HPE Aruba EdgeConnect i Versa SASE pod względem możliwości routingu, integracji zabezpieczeń, licencjonowania i TCO.',
      overview:
        'Od architektów poziomu Principal oczekuje się rekomendacji **właściwego narzędzia dla biznesu**, a nie ślepego forsowania jednego logo. **Cisco Catalyst SD-WAN** dominuje w rozbudowanych routingowo fabricach korporacyjnych i przy zastępowaniu MPLS; **FortiGate Secure SD-WAN** przoduje w opłacalności skonsolidowanego NGFW+SD-WAN; **Aruba EdgeConnect** błyszczy optymalizacją WAN i prostotą First-Packet iQ; a **Versa** wyróżnia się wielodzierżawczością MSP i jednolitymi stosami SASE.',
      keyConcepts: [
        {
          term: 'Mocna strona Cisco Catalyst SD-WAN',
          detail:
            'Głęboka precyzja routingu BGP/OSPF/VRF, wysokoskalowy sprzęt QFP dla koncentratorów (C8500), dojrzały podział na 4 płaszczyzny oraz spójna integracja korporacyjna z Cisco Catalyst LAN (SD-Access), Umbrella/SSE i ThousandEyes.'
        },
        {
          term: 'Mocna strona FortiGate Secure SD-WAN',
          detail:
            'Bezkonkurencyjny **stosunek ceny do wydajności dla oddziałowego NGFW + SD-WAN w jednym urządzeniu** (układy ASIC NP7/SP5), dynamiczny IPsec ADVPN 2.0 między oddziałami i brak osobnej opłaty licencyjnej za SD-WAN — choć złożone centralne nakładki routingowe wymagają ściślejszej dyscypliny FortiManager.'
        },
        {
          term: 'Kompromisy Aruba EdgeConnect i Versa',
          detail:
            '**Aruba EdgeConnect** (dawniej Silver Peak) oferuje najlepszą w klasie optymalizację WAN (Boost/FEC), intuicyjny UX Orchestrator i sterowanie aplikacjami First-Packet iQ — kosztem lżejszego wbudowanego bezpieczeństwa L7. **Versa** dostarcza głęboką wielodzierżawczość klasy telco i jednovendorowe SASE, preferowane przez MSP i globalnych operatorów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Porównanie licencjonowania i ukrytego TCO',
          detail:
            'Cisco rozdziela sprzęt, poziom subskrypcji DNA (Essentials/Advantage/Premier) oraz opcjonalne dodatki bezpieczeństwa — często dając najwyższe początkowe TCO, łagodzone rabatami EA. Fortinet włącza SD-WAN bezpłatnie w urządzenia FortiGate (płatne są FortiGuard UTM/FortiManager/FortiAnalyzer). Zawsze modeluj **5-letnie odnowienia + koszt zespołu operacyjnego**.'
        },
        {
          title: 'Diagnostyka i dojrzałość NOC',
          detail:
            'Duże przedsiębiorstwa z zespołami CCNP/CCIE błyskawicznie adaptują Catalyst SD-WAN dzięki znanym prymitywom routingu IOS-XE. Średnie sieci handlowe i oddziałowe ze szczupłymi zespołami skupionymi na bezpieczeństwie często szybciej operują na FortiGate SD-WAN przy mniejszej liczbie urządzeń na szafę.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nie próbuj natywnie łączyć własnościowych nakładek między Cisco OMP, Fortinet ADVPN i tunelami Aruba — **nie** współpracują one ze sobą w płaszczyźnie sterowania. Przejścia wielodostawcowe wymagają **czystych styków L3 w DC/chmurze (BGP/VRF)** między odseparowanymi wyspami.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przeprowadź **ograniczoną czasowo 4-tygodniową ocenę PoC** testującą 3 najtrudniejsze rzeczywiste przypadki (np. przełączenie przy degradacji dwóch transportów, przeciek BGP między VRF, bezpieczeństwo lokalnego wyjścia SaaS), zanim podpiszesz 3–5-letnią umowę Enterprise Agreement.'
        }
      ],
      cliTitles: [
        'Niezależne od dostawcy testy przełączania awaryjnego w PoC (Simulated evidence)',
        'Sprawdzenie granicy styku Cisco OMP vs BGP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): obie platformy wykazują sondowanie kondycji ścieżki oparte na SLA; przy łączeniu odmiennych wysp SD-WAN podczas fuzji M&A lub migracji czysty peering eBGP VRF na routerze tranzytowym DC/chmury wyraźnie izoluje własnościowe płaszczyzny sterowania.',
      comparisonTable: {
        title: 'Porównanie platform SD-WAN oczami Senior Architekta',
        headers: ['Wymiar', 'Cisco Catalyst SD-WAN', 'Fortinet Secure SD-WAN', 'HPE Aruba EdgeConnect', 'Versa Networks'],
        rows: [
          ['Główna siła', 'Routing korporacyjny + skala', 'Zintegrowany NGFW + TCO', 'Optymalizacja WAN + prosty UX', 'Wielodzierżawczość MSP / SASE'],
          ['Płaszczyzna sterowania', 'OMP + Controllers (vSmart)', 'ADVPN + BGP/iBGP RR', 'Orchestrator + siatka IPsec', 'MP-BGP + Controller'],
          ['Natywne bezpieczeństwo L7', 'Dobre (UTD/AppQoE) + SSE', 'Najlepszy w klasie ASIC NGFW', 'Umiarkowane (partner SSE)', 'Mocny pojedynczy stos SASE'],
          ['Licencja SD-WAN', 'DNA Essentials/Adv/Prem', 'W cenie FortiGate OS', 'Subskrypcja pasma', 'Subskrypcja / MSP'],
          ['Idealne dopasowanie', 'Globalne złożone korporacje', 'Handel / szczupły SecOps', 'Cloud-first / wrażliwe na opóźnienia', 'Operatorzy / MSP / SASE']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Integracja po fuzji M&A wymaga połączenia przejętej firmy na FortiGate SD-WAN z centralą na Cisco Catalyst SD-WAN',
          causes: [
            'Zespoły błędnie próbują terminować Cisco OMP bezpośrednio na urządzeniach FortiGate.'
          ],
          resolution: [
            'Zbuduj **międzyfabricowy styk tranzytowy BGP** na wspólnym routerze DC lub AWS/Azure za pomocą standardowych sąsiedztw eBGP przez IPsec/VRF-Lite z jawnym filtrowaniem tras i zapobieganiem pętlom przez SoO/tagi.'
          ]
        },
        {
          symptom: 'Przetarg RFP grzęźnie, ponieważ dostawcy podają nieporównywalne wartości przepustowości',
          causes: [
            'Każdy dostawca podaje wyniki dla ruchu nieszyfrowanego, IMIX lub z odciążeniem SSL przy różnych stosach bezpieczeństwa.'
          ],
          resolution: [
            'Ustandaryzuj jeden profil testowy RFP: *dwukierunkowa szyfrowana przepustowość IMIX z aktywnym IPS + filtrowaniem URL + QoS przy CPU <70%*, zmierzona podczas testu PoC na żywo.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obiektywna karta oceny RFP dla 4 dostawców',
        objectives: [
          'Zbudować ważoną macierz oceny wolną od stronniczości wobec dostawcy',
          'Zaprojektować granicę styku BGP po M&A między dwoma różnymi dostawcami SD-WAN'
        ],
        steps: [
          'Zdefiniuj 6 ważonych kryteriów: Głębia routingu/VRF, Zintegrowane bezpieczeństwo, Operacyjny UX, HA/Skala, Wielodzierżawczość, 5-letnie TCO.',
          'Oceń realistycznie Cisco, Fortinet, Aruba i Versa dla sieci handlowej 300 sklepów z 3-osobowym zespołem IT.',
          'Rozrysuj dokładny styk tranzytowy eBGP łączący oddziałową wyspę FortiGate z koncentratorem DC Catalyst SD-WAN.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy Principal Architect szczerze zarekomenduje FortiGate SD-WAN zamiast Cisco Catalyst SD-WAN?',
          a: 'B1-B2: Gdy firma chce mieć zaporę i SD-WAN w jednym przystępnym cenowo urządzeniu zarządzanym przez mały zespół bezpieczeństwa. Szczegóły Senior: sieci handlowe lub średnie przedsiębiorstwa z setkami małych oddziałów często zyskują znacznie niższe 5-letnie TCO i mniej urządzeń w szafie dzięki FortiGate ASIC NGFW + wbudowanemu SD-WAN/ADVPN — pod warunkiem, że nie potrzebują skrajnej złożoności routingu IOS-XE ani nie mają już kontraktów Cisco EA.',
          difficulty: 'Principal'
        },
        {
          q: 'Co daje Cisco Catalyst SD-WAN decydującą przewagę w bardzo dużych globalnych przedsiębiorstwach?',
          a: 'B1-B2: Ogromna elastyczność routingu, skala dedykowanej architektury 4 płaszczyzn oraz ścisła integracja z narzędziami kampusowymi i chmurowymi Cisco. Szczegóły Senior: przedsiębiorstwa zastępujące złożone globalne szkielety MPLS na 1 000+ lokalizacji z wielo-VRF politykami BGP/OSPF, koncentratorami QFP 100G (C8500), obserwowalnością ThousandEyes oraz integracją Catalyst Center/ISE korzystają z głębi routingu i szerokości oferty sprzętowej Cisco.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy można bezpośrednio zestawić sąsiedztwo Cisco OMP z tunelami Fortinet ADVPN lub Aruba EdgeConnect?',
          a: 'B1-B2: Nie, płaszczyzna sterowania SD-WAN każdego dostawcy jest własnościowa. Szczegóły Senior: podczas migracji lub integracji M&A łącz oddzielne wyspy przez **neutralne granice L3** — standardowy eBGP na VRF-Lite lub IPsec we wspólnych DC albo chmurowych koncentratorach tranzytowych, nigdy nie próbując mieszać własnościowych protokołów sterowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Co najbardziej wyróżnia Aruba EdgeConnect na tle Cisco i Fortinet?',
          a: 'B1-B2: Bardzo proste zarządzanie i rozbudowane wbudowane funkcje optymalizacji WAN. Szczegóły Senior: EdgeConnect (dawniej Silver Peak) wyróżnia się intuicyjnymi nakładkami opartymi na intencjach w Orchestrator, rozpoznawaniem aplikacji First-Packet iQ, korekcją błędów Forward Error Correction (FEC) oraz optymalizacją WAN Boost — co czyni go idealnym dla aplikacji wrażliwych na opóźnienia na łączach szerokopasmowych ze stratami.',
          difficulty: 'Senior'
        }
      ]
    }
  );
})();
