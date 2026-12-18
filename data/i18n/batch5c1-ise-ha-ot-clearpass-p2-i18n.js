// Localized Batch 5C.1 Cisco ISE HA, Branch Survivability, OT NAC & ClearPass Migration (Topics 10-18)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE/ISE/AOS-CX syntax, daemon names, protocol attributes, and acronyms remain strictly in English.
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

  for (const vendorId of ['cisco']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // 10. ise-wan-outage-critical-auth-survivability
  // =========================================================================
  regTopic(
    'cisco',
    'ise-wan-outage-critical-auth-survivability',
    {
      title: 'Живучість філій під час збою WAN: IBNS 2.0 Critical Auth, розділення Voice/Data, C9800 FlexConnect та захист від шторму Thundering-Herd',
      designBrief:
        'Забезпечте багатогодинну роботу віддалених філій під час обриву WAN без блокування робочих місць і розриву активних сесій, реалізувавши шаблони IBNS 2.0 `AAA_DOWN` Voice/Data Critical, локальний резерв FlexConnect Local Auth та поетапне відновлення `aaa-available` без лавиноподібного шторму на PSN.',
      overview:
        'Коли філіальний офіс втрачає обидва канали WAN — або збій ЦОД ізолює центральні вузли ISE PSN — локальні комутатори та точки доступу мають продовжувати допускати працівників, VoIP-телефони й принтери зі збереженням меж безпеки. Наївні конфігурації Critical Auth ламаються у три типові способи: (1) поміщають IP-телефони до Critical Data VLAN замість збереження Voice VLAN (ключове слово `voice`), (2) скидають наявні автентифіковані сесії при спрацьовуванні таймерів `reauthentication` посеред збою та (3) налаштовують агресивний миттєвий `event aaa-available -> clear-session` одночасно на 2,000 комутаторах, що спричиняє **лавиноподібний RADIUS-шторм (thundering-herd)** і валить відновлені PSN.',
      keyConcepts: [
        {
          term: 'Розділення `CRITICAL_VOICE_TMPL` і `CRITICAL_DATA_TMPL` (збереження домену `Voice`)',
          detail:
            'На порту `multi-domain`, де одночасно підключені IP-телефон Cisco/Poly (домен `VOICE`) і ПК (домен `DATA`), спрацювання `AAA_DOWN` з єдиним `service-template` витісняє телефон із Voice VLAN — руйнуючи QoS для SIP/RTP та DHCP Option 150. В IBNS 2.0 додайте окремі перевірки `class-map` (`match authorization-status` / `voice` проти `data` або `authentication event server dead action authorize voice` + `vlan <DATA_VLAN>`), щоб телефони лишалися у `Voice VLAN`, а ПК потрапляли до `CRITICAL_DATA_VLAN` + `ACL_CRITICAL_DATA`.'
        },
        {
          term: 'Збереження чинних сесій під час `reauthentication` (`keep-alive` замість розриву)',
          detail:
            'Якщо корпоративний ноутбук автентифікувався 3 години тому (`SGT 10`, `VLAN 110`), а його 4-годинний таймер `reauthentication` спрацьовує під час обриву WAN, наївний обробник `authentication-failure` скидає порт у Critical Auth, змінюючи IP/VLAN і обриваючи локальні файли SMB. Налаштуйте `event authentication-failure` так, щоб розрізняти `existing session reauth` (без розриву; утримувати поточний стан `Authorized`, доки не відновиться `AAA_ALIVE` або не пройде `reauth`) і `нове підключення` (`CRITICAL_DATA_TMPL`).'
        },
        {
          term: 'Inaccessible Auth Bypass (IAB) проти IBNS 2.0 `AAA_DOWN`',
          detail:
            'Застарілий IBNS 1.0 покладався на поінтерфейсні команди `authentication event server dead action authorize vlan <X>` та `Inaccessible Auth Bypass` (`IAB`). Сучасний IBNS 2.0 централізує живучість усередині `policy-map type control subscriber`: `class AAA_DOWN` (`match result-type aaa-timeout`) акуратно активує правила `service-template` на всіх портах, тоді як `automate-tester` + `deadtime 5` запобігають 15-секундним тайм-аутам на кожен пристрій.'
        },
        {
          term: 'Catalyst 9800 FlexConnect Local Switching і режими живучості',
          detail:
            'Філіальні AP у режимі FlexConnect Local Switching зберігають локальний VLAN-трафік під час розриву WAN, але нові Wi-Fi клієнти не можуть дістатися центральних PSN через CAPWAP. Архітектори впроваджують або (a) **FlexConnect Local Auth** (AP виступає локальним автентифікатором PEAP/EAP-FAST/MAC під час втрати WAN — заувага: не перевіряє `EAP-TLS` через центральний AD CS OCSP без локального CA/кешу), або (b) **FlexConnect Survivability / Emergency PSK SSID**, заздалегідь підготовлений і вимкнений до обриву WAN (наявні `EAP-TLS` клієнти залишаються підключеними завдяки кешуванню `PMK`).'
        },
        {
          term: 'Запобігання Thundering-Herd при події `event aaa-available`',
          detail:
            'Коли великий регіональний вузол MPLS/SD-WAN відновлюється, 50 сайтів x 40 комутаторів = 2,000 NAD виявляють `ISE UP` протягом тих самих 5 секунд. Одночасний запуск `clear-session` на кожному порту надсилає `60,000+` паралельних запитів `EAP-TLS` на відновлені PSN. Помʼякшуйте це через `reauthenticate` з рандомізованими таймерами (`session-timeout` jitter), рознесені таймери `deadtime`/`automate-tester` або націлювання `aaa-available` ВИКЛЮЧНО на сесії з прапорцем `CRITICAL_AUTH` (`class CRITICAL_SESSION` замість `class always clear-session`).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: живучість має три чіткі фази: **До збою** (проактивний `automate-tester` + `deadtime 5` за секунди позначає недоступні PSN замість підвішування клієнтів), **Під час збою** (наявні автентифіковані порти залишаються без змін у своїх VLAN/SGT, новопідключені телефони отримують критичний доступ `Voice`, нові ПК потрапляють до `CRITICAL_DATA_TMPL` з обмеженим локальним ACL для локальних серверів/інтернету/DHCP/DNS при ізоляції чутливих діапазонів DC/PCI) та **Відновлення** (`aaa-available` очищає ЛИШЕ порти `CRITICAL_AUTH` із рознесеною реавтентифікацією, не чіпаючи здорові сесії).',
        'Передумови: визначте `CRITICAL_DATA_VLAN` (або залишайтеся на чинному access VLAN із `ACL_CRITICAL_DATA`, щоб збігалися наявні підмережі DHCP) та `Voice VLAN` на кожному філіальному комутаторі; налаштуйте `automate-tester username ise-health-probe probe-on` + `deadtime 5`; перевірте, що `ACL_CRITICAL_DATA` дозволяє DHCP/DNS/локальні принтери й вихідний SASE/Internet за потреби, блокуючи несанкціоновані адмін-підмережі; протестуйте в лабораторії блокуванням UDP/1812 на WAN-маршрутизаторі філії.',
        'Обмеження платформи: Catalyst 9300/9200 IBNS 2.0 зберігає локальні ACL із `service-template` в апаратному Security ACL TCAM — тримайте `ACL_CRITICAL_DATA` компактним (`< 25 ACE`). На AP Catalyst 9800 FlexConnect збереження кешу `PMK` утримує вже підключених роумінгових клієнтів WPA2/WPA3 під час коротких збоїв CAPWAP (`Standalone Mode`), тоді як нові входи FlexConnect `EAP-TLS` не завершаться без локального PSN у філії або резерву FlexConnect Local Auth.',
        'Попередження про операційний ризик: НІКОЛИ не налаштовуйте безумовне `class always -> clear-session` під `event aaa-available` на 2,000 комутаторах — окрім створення DDoS-шторму thundering-herd на PSN після відновлення WAN, це примусово перезавантажує порти користувачів, чиї сесії НІКОЛИ не переходили в Critical Auth, обриваючи живі дзвінки VoIP/Teams по всій компанії в мить відновлення ISE.',
        'Детермінований відкат: якщо щойно розгорнутий `service-template` Critical Auth блокує локальний трафік філії під час збою або ламає VoIP-телефони (`missing voice template`), протолкніть аварійне оновлення `service-template` з розширеним `ACL_CRITICAL_DATA` або поверніть `event authentication-failure` на `authorize` у `CRITICAL_VLAN` через позасмугове керування консоллю та виконайте `clear access-session`.'
      ],
      cliTitles: [
        'Catalyst 9300 IBNS 2.0: живучість філії (`Voice` + `Data` Critical Auth та безпечне відновлення)',
        'Верифікація Critical Auth і відновлення у філії + модельований вивід (Simulated Output)'
      ],
      expected:
        'Simulated evidence: `show aaa servers` показує обидва PSN у стані `DEAD`, уже автентифікований порт `Gi1/0/4` лишається незмінним у `SGT 10`, новий пристрій на `Gi1/0/5` активує `CRITICAL_DATA_TMPL` (`VLAN 110` + `ACL_CRITICAL_DATA`), а після відновлення WAN подія `aaa-available` очищає ЛИШЕ `IN_CRITICAL_DATA`, не розриваючи чинні сесії.',
      comparisonTable: {
        title: 'Механізми живучості філій під час втрати звʼязку WAN із центральним ISE',
        headers: ['Сценарій', 'Рекомендований дизайн', 'Поведінка під час збою', 'Поведінка при відновленні'],
        rows: [
          ['Наявний дротовий користувач 802.1X', 'Утримання авторизованого стану при `aaa-timeout`', 'Нуль переривань; лишається у призначених VLAN/SGT', 'Тихо відновлюється штатна періодична реавтентифікація'],
          ['Підключення нового дротового ПК', '`AAA_DOWN` -> `CRITICAL_DATA_TMPL`', 'Допуск у локальний VLAN + `ACL_CRITICAL_DATA`', '`IN_CRITICAL_DATA` запускає `clear-session`'],
          ['Підключення нового IP-телефона', '`CRITICAL_VOICE_TMPL` (`voice vlan`)', 'Телефон лишається у Voice VLAN із DSCP QoS', '`IN_CRITICAL_VOICE` чисто переавтентифікується у простої'],
          ['Філіальний Wi-Fi (FlexConnect)', 'Local Switching + `PMK` / Local Auth', 'Наявні клієнти роумять через PMK; опція local auth', 'AP безшовно повертається до WLC CAPWAP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після завершення 30-хвилинного збою WAN у філії 100% активних VoIP-дзвінків і ноутбуків у всіх 50 філіях одночасно обриваються на 60 секунд',
          causes: [
            'Обробник IBNS 2.0 `event aaa-available` виконав безумовне `10 class always -> clear-session`, розірвавши КОЖЕН здоровий автентифікований порт на 2,000 комутаторах і одночасно затопивши відновлені PSN.'
          ],
          resolution: [
            'Обмежте `event aaa-available` класами `class IN_CRITICAL_DATA` / `class IN_CRITICAL_VOICE` (`match activated-service-template ...`), щоб переавтентифікувалися ЛИШЕ вузли в Critical Auth, і рознесіть таймери `automate-tester` / `reauthentication`.'
          ]
        },
        {
          symptom:
            'Під час тестового обриву WAN новопідключений IP-телефон на філіальному порту потрапляє до Data VLAN (`110`) замість Voice VLAN (`210`)',
          causes: [
            '`CRITICAL_DATA_TMPL` спрацював без `CRITICAL_VOICE_TMPL` (`voice vlan`) або без окремого зіставлення домену під `AAA_DOWN`.'
          ],
          resolution: [
            'Налаштуйте явний `service-template CRITICAL_VOICE_TMPL` (`voice vlan`) разом із `CRITICAL_DATA_TMPL` і перевірте активність виявлення `voice vlan` через CDP/LLDP на порту доступу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому під час 4-годинного збою WAN політика Critical Auth філіального комутатора має обробляти кінцеві точки Voice інакше, ніж Data, і як це налаштувати в IBNS 2.0?',
          a: 'Потрапляння IP-телефона в `CRITICAL_DATA_VLAN` позбавляє його довіри Voice QoS, DHCP Option 150/TFTP-провіженінгу та досяжності Voice VRF. В IBNS 2.0 визначають окремий `service-template CRITICAL_VOICE_TMPL` (`voice vlan`) поряд із `CRITICAL_DATA_TMPL` (`vlan <data>` + `access-group`), щоб телефони зберігали ізоляцію Voice VLAN і QoS.',
          difficulty: 'Principal'
        },
        {
          q: 'Як запобігти відключенню вже автентифікованих користувачів у філії, коли їхній таймер реавтентифікації 802.1X спрацьовує за недоступності центральних ISE PSN?',
          a: 'Налаштуйте в IBNS 2.0 обробку `event authentication-failure` / `aaa-timeout` разом із безперервністю `authentication timer reauthenticate` + `server-dead` (або перевіряйте `match authorization-status unauthorized` перед застосуванням `CRITICAL_DATA_TMPL`), щоб уже авторизовані сесії зберігали активні VLAN/dACL/SGT замість скидання в Critical Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому налаштування `event aaa-available -> clear-session` на 2,000 комутаторах у 50 сайтах може спричинити вторинний крах ISE PSN у мить відновлення магістрального WAN-каналу?',
          a: 'Запуск `class always clear-session` скидає ЯК порти Critical Auth, ТАК і кожну вже здорову сесію одночасно на 2,000 комутаторах — генеруючи десятки тисяч паралельних рукостискань `EAP-TLS` (`Thundering Herd`), які вичерпують черги CPU PSN і викликають нові перемикання за `deadtime`. Обмежуйте `aaa-available` суворо правилом `match activated-service-template CRITICAL_*` та розносьте таймери.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте Catalyst 9800 FlexConnect Central Auth і FlexConnect Local Auth (локальний RADIUS/EAP на AP) при проєктуванні бездротової живучості філій під час обривів WAN.',
          a: 'FlexConnect Central Auth кешує PMK на AP, тож *наявні* клієнти в роумінгу залишаються онлайн при втраті WAN, тоді як *нові* Wi-Fi логіни не проходять до повернення CAPWAP. FlexConnect Local Auth дозволяє AP автентифікувати локальні списки PEAP/PSK/MAB автономно при втраті WAN — утримуючи нових користувачів онлайн ціною підтримки локальних правил на AP та втрати перевірок `EAP-TLS` CRL.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка розділеного Voice/Data Critical Auth та вибіркового відновлення `aaa-available`',
        objectives: [
          'Довести, що вже автентифіковані сесії переживають обрив WAN без скидання VLAN.',
          'Довести, що `IN_CRITICAL_DATA` при відновленні WAN очищає ЛИШЕ сесії Critical Auth.'
        ],
        steps: [
          'Штатно автентифікуйте PC-A на `Gi1/0/4`, після чого заблокуйте UDP/1812/1813 до всіх ISE PSN, доки `show aaa servers` не покаже `DEAD`.',
          'Переконайтеся, що PC-A лишається `Authorized` на `Gi1/0/4`, потім підключіть PC-B до `Gi1/0/5` і підтвердіть миттєву активацію `CRITICAL_DATA_TMPL`.',
          'Відновіть доступність UDP/1812 і переконайтеся, що `Gi1/0/5` очищається та переходить на 802.1X, тоді як `Gi1/0/4` зберігає безперервний час роботи сесії.'
        ]
      }
    },
    {
      title: 'Przetrwanie awarii WAN w oddziałach: IBNS 2.0 Critical Auth, podział Voice/Data, C9800 FlexConnect oraz odzyskiwanie bez burzy Thundering-Herd',
      designBrief:
        'Zapewnij wielogodzinne przetrwanie zdalnych oddziałów podczas awarii WAN bez blokowania stanowisk i zrywania aktywnych sesji, projektując szablony IBNS 2.0 `AAA_DOWN` Voice/Data Critical, awaryjny tryb FlexConnect Local Auth oraz rozłożone w czasie odzyskiwanie `aaa-available` zapobiegające burzom typu thundering-herd na węzłach PSN.',
      overview:
        'Gdy oddział traci oba łącza WAN — lub awaria Data Center izoluje centralne węzły ISE PSN — lokalne przełączniki i punkty dostępowe muszą nadal dopuszczać pracowników, telefony VoIP i drukarki, zachowując granice bezpieczeństwa. Naiwne konfiguracje Critical Auth zawodzą na trzy typowe sposoby: (1) wpychają telefony IP do Critical Data VLAN zamiast zachować Voice VLAN (słowo kluczowe `voice`), (2) zrywają istniejące uwierzytelnione sesje po wygaśnięciu timerów `reauthentication` w trakcie awarii oraz (3) konfigurują agresywne natychmiastowe `event aaa-available -> clear-session` na 2,000 przełącznikach jednocześnie, wywołując **lawinową burzę RADIUS (thundering-herd)**, która przeciąża podnoszące się PSN.',
      keyConcepts: [
        {
          term: 'Podział `CRITICAL_VOICE_TMPL` i `CRITICAL_DATA_TMPL` (ochrona domeny `Voice`)',
          detail:
            'Na porcie `multi-domain` obsługującym jednocześnie telefon IP Cisco/Poly (domena `VOICE`) oraz PC (domena `DATA`), dopasowanie `AAA_DOWN` pojedynczym `service-template` wypycha telefon z Voice VLAN — psując QoS dla SIP/RTP i DHCP Option 150. W IBNS 2.0 zastosuj oddzielne dopasowania `class-map` (`match authorization-status` / `voice` vs `data` lub `authentication event server dead action authorize voice` + `vlan <DATA_VLAN>`), aby telefony pozostały w `Voice VLAN`, a komputery trafiły do `CRITICAL_DATA_VLAN` + `ACL_CRITICAL_DATA`.'
        },
        {
          term: 'Zachowanie istniejących sesji podczas `reauthentication` (`keep-alive` zamiast rozłączenia)',
          detail:
            'Jeśli firmowy laptop uwierzytelnił się 3 godziny temu (`SGT 10`, `VLAN 110`), a jego 4-godzinny timer `reauthentication` wygaśnie w trakcie awarii WAN, naiwny handler `authentication-failure` resetuje port do Critical Auth (zmieniając IP/VLAN i zrywając otwarte pliki SMB). Skonfiguruj `event authentication-failure` tak, aby odróżnić `ponowne uwierzytelnienie istniejącej sesji` (BEZ rozłączenia; utrzymanie bieżącego stanu `Authorized` do powrotu `AAA_ALIVE` lub udanego `reauth`) od `nowego podłączenia` (`CRITICAL_DATA_TMPL`).'
        },
        {
          term: 'Inaccessible Auth Bypass (IAB) kontra IBNS 2.0 `AAA_DOWN`',
          detail:
            'Starszy IBNS 1.0 polegał na per-interfejsowych poleceniach `authentication event server dead action authorize vlan <X>` i `Inaccessible Auth Bypass` (`IAB`). Nowoczesny IBNS 2.0 centralizuje mechanizmy przetrwania wewnątrz `policy-map type control subscriber`: `class AAA_DOWN` (`match result-type aaa-timeout`) czysto aktywuje reguły `service-template` na wszystkich portach, a `automate-tester` + `deadtime 5` eliminują 15-sekundowe opóźnienia na każdym urządzeniu.'
        },
        {
          term: 'Catalyst 9800 FlexConnect Local Switching i tryby przetrwania',
          detail:
            'Oddziałowe AP działające w FlexConnect Local Switching utrzymują ruch lokalnych VLAN po utracie WAN, jednak nowi klienci Wi-Fi nie mogą dotrzeć przez CAPWAP do centralnych PSN. Architekci wdrażają albo (a) **FlexConnect Local Auth** (AP pełni rolę lokalnego uwierzytelniacza PEAP/EAP-FAST/MAC przy braku WAN — uwaga: bez lokalnego CA/cache nie zweryfikuje `EAP-TLS` w centralnym AD CS OCSP), albo (b) **FlexConnect Survivability / Emergency PSK SSID**, przygotowany z wyprzedzeniem i wyłączony do czasu awarii WAN (istniejący klienci `EAP-TLS` utrzymują łączność przez cache `PMK`).'
        },
        {
          term: 'Zapobieganie burzy Thundering-Herd przy zdarzeniu `event aaa-available`',
          detail:
            'Gdy główny regionalny hub MPLS/SD-WAN wraca do pracy, 50 lokalizacji x 40 przełączników = 2,000 NAD wykrywa `ISE UP` w ciągu tych samych 5 sekund. Jednoczesne uruchomienie `clear-session` na każdym porcie wysyła `60,000+` równoległych sesji `EAP-TLS` na wstające PSN. Zapobiegaj temu poprzez `reauthenticate` z rozproszonymi timerami (`session-timeout` jitter), zróżnicowane timery `deadtime`/`automate-tester` lub kierowanie `aaa-available` WYŁĄCZNIE do sesji oznaczonych jako `CRITICAL_AUTH` (`class CRITICAL_SESSION` zamiast `class always clear-session`).'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: mechanizm przetrwania dzieli się na trzy fazy: **Przed awarią** (proaktywny `automate-tester` + `deadtime 5` oznacza niedostępne PSN w kilka sekund zamiast zawieszania hostów), **Podczas awarii** (istniejące uwierzytelnione porty pozostają nietknięte w swoich VLAN/SGT, nowo podłączone telefony dostają dostęp krytyczny `Voice`, a nowe PC trafiają do `CRITICAL_DATA_TMPL` z ograniczoną lokalną ACL zezwalającą na serwery lokalne/Internet/DHCP/DNS przy izolacji wrażliwych podsieci DC/PCI) oraz **Odzyskiwanie** (`aaa-available` czyści WYŁĄCZNIE porty `CRITICAL_AUTH` z rozłożonym reauth, oszczędzając zdrowe sesje).',
        'Warunki wstępne: zdefiniuj `CRITICAL_DATA_VLAN` (lub pozostań na dotychczasowym access VLAN z `ACL_CRITICAL_DATA`, aby pasowały istniejące podsieci DHCP) oraz `Voice VLAN` na każdym przełączniku oddziałowym; skonfiguruj `automate-tester username ise-health-probe probe-on` + `deadtime 5`; upewnij się, że `ACL_CRITICAL_DATA` przepuszcza DHCP/DNS/drukarki lokalne i wyjście SASE/Internet, blokując nieautoryzowane podsieci admin; przetestuj w laboratorium blokując UDP/1812 na routerze WAN oddziału.',
        'Ograniczenia platformy: Catalyst 9300/9200 IBNS 2.0 przechowuje lokalne ACL z `service-template` w sprzętowym Security ACL TCAM — utrzymuj `ACL_CRITICAL_DATA` zwięzłą (`< 25 ACE`). Na AP Catalyst 9800 FlexConnect pamięć podręczna `PMK` utrzymuje już przełączających się w roamingu klientów WPA2/WPA3 podczas krótkich przerw CAPWAP (`Standalone Mode`), natomiast nowe logowania FlexConnect `EAP-TLS` nie powiodą się bez lokalnego PSN w oddziale lub awaryjnego FlexConnect Local Auth.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie konfiguruj bezwarunkowego `class always -> clear-session` pod `event aaa-available` na 2,000 przełącznikach — oprócz wywołania burzy DDoS typu thundering-herd na węzłach PSN po powrocie WAN, rozłącza to porty użytkowników, których sesje NIGDY nie weszły w Critical Auth, zrywając aktywne połączenia VoIP/Teams w całej firmie w chwili powrotu ISE.',
        'Deterministyczny rollback: jeśli nowo wdrożony `service-template` Critical Auth blokuje lokalny ruch oddziału podczas awarii lub psuje telefony VoIP (`missing voice template`), wypchnij awaryjną aktualizację `service-template` poszerzającą `ACL_CRITICAL_DATA` lub przywróć `event authentication-failure` na `authorize` w `CRITICAL_VLAN` przez zarządzanie out-of-band/konsolę i wykonaj `clear access-session`.'
      ],
      cliTitles: [
        'Catalyst 9300 IBNS 2.0: przetrwanie oddziału (`Voice` + `Data` Critical Auth i bezpieczne odzyskiwanie)',
        'Weryfikacja oddziałowego Critical Auth i odzyskiwania + symulowany wynik (Simulated Output)'
      ],
      expected:
        'Simulated evidence: `show aaa servers` wskazuje oba PSN jako `DEAD`, uwierzytelniony wcześniej port `Gi1/0/4` pozostaje nienaruszony w `SGT 10`, nowe urządzenie na `Gi1/0/5` aktywuje `CRITICAL_DATA_TMPL` (`VLAN 110` + `ACL_CRITICAL_DATA`), a po powrocie WAN zdarzenie `aaa-available` czyści WYŁĄCZNIE `IN_CRITICAL_DATA` bez rozłączania istniejących sesji.',
      comparisonTable: {
        title: 'Mechanizmy przetrwania oddziałów podczas utraty łącza WAN do centralnego ISE',
        headers: ['Scenariusz', 'Zalecany projekt', 'Zachowanie podczas awarii', 'Zachowanie po odzyskaniu'],
        rows: [
          ['Istniejący przewodowy użytkownik 802.1X', 'Utrzymanie stanu autoryzacji przy `aaa-timeout`', 'Zero przerw; pozostaje w przypisanych VLAN/SGT', 'Cicha kontynuacja okresowego reauth'],
          ['Podłączenie nowego przewodowego PC', '`AAA_DOWN` -> `CRITICAL_DATA_TMPL`', 'Dopuszczenie w lokalnym VLAN + `ACL_CRITICAL_DATA`', '`IN_CRITICAL_DATA` wyzwala `clear-session`'],
          ['Podłączenie nowego telefonu IP', '`CRITICAL_VOICE_TMPL` (`voice vlan`)', 'Telefon zostaje w Voice VLAN z DSCP QoS', '`IN_CRITICAL_VOICE` czysto odświeża auth w bezczynności'],
          ['Oddziałowe Wi-Fi (FlexConnect)', 'Local Switching + `PMK` / Local Auth', 'Istniejący klienci przechodzą po PMK; opcja local auth', 'AP płynnie wraca do WLC CAPWAP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po ustąpieniu 30-minutowej awarii WAN w oddziale 100% aktywnych rozmów VoIP oraz laptopów we wszystkich 50 oddziałach rozłącza się jednocześnie na 60 sekund',
          causes: [
            'Reguła IBNS 2.0 `event aaa-available` wykonała bezwarunkowe `10 class always -> clear-session`, zrywając KAŻDY zdrowy uwierzytelniony port na 2,000 przełącznikach i jednocześnie zalewając podnoszące się PSN.'
          ],
          resolution: [
            'Ogranicz `event aaa-available` do klas `class IN_CRITICAL_DATA` / `class IN_CRITICAL_VOICE` (`match activated-service-template ...`), aby ponownie uwierzytelniać WYŁĄCZNIE stacje w Critical Auth, oraz rozłóż timery `automate-tester` / `reauthentication`.'
          ]
        },
        {
          symptom:
            'Podczas testowego odcięcia WAN nowo podłączony telefon IP na porcie oddziałowym wpada do Data VLAN (`110`) zamiast Voice VLAN (`210`)',
          causes: [
            '`CRITICAL_DATA_TMPL` uruchomił się bez `CRITICAL_VOICE_TMPL` (`voice vlan`) lub bez jawnego rozróżnienia domeny pod `AAA_DOWN`.'
          ],
          resolution: [
            'Skonfiguruj jawny `service-template CRITICAL_VOICE_TMPL` (`voice vlan`) obok `CRITICAL_DATA_TMPL` oraz zweryfikuj aktywność wykrywania `voice vlan` przez CDP/LLDP na porcie dostępowym.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podczas 4-godzinnej awarii WAN polityka Critical Auth przełącznika oddziałowego musi traktować urządzenia Voice inaczej niż Data i jak skonfigurować to w IBNS 2.0?',
          a: 'Umieszczenie telefonu IP w `CRITICAL_DATA_VLAN` pozbawia go zaufania Voice QoS, opcji DHCP Option 150/TFTP oraz osiągalności Voice VRF. W IBNS 2.0 definiujesz osobny `service-template CRITICAL_VOICE_TMPL` (`voice vlan`) obok `CRITICAL_DATA_TMPL` (`vlan <data>` + `access-group`), dzięki czemu telefony zachowują izolację Voice VLAN i QoS.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zapobiec rozłączeniu już uwierzytelnionych użytkowników w oddziale, gdy ich timer reauthentication 802.1X wygaśnie przy nieosiągalnych centralnych ISE PSN?',
          a: 'Skonfiguruj obsługę `event authentication-failure` / `aaa-timeout` w IBNS 2.0 wraz z ciągłością `authentication timer reauthenticate` + `server-dead` (lub dopasuj `authorization-status unauthorized` przed nałożeniem `CRITICAL_DATA_TMPL`), zapewniając, że autoryzowane sesje utrzymują aktywne VLAN/dACL/SGT zamiast resetu do Critical Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ustawienie `event aaa-available -> clear-session` na 2,000 przełącznikach w 50 oddziałach może wywołać wtórną awarię ISE PSN dokładnie w chwili powrotu głównego łącza WAN?',
          a: 'Wywołanie `class always clear-session` resetuje ZARÓWNO porty Critical Auth, JAK i każdą zdrową sesję na 2,000 przełącznikach jednocześnie — generując dziesiątki tysięcy równoczesnych negocjacji `EAP-TLS` (`Thundering Herd`), które wysycają kolejki CPU PSN i powodują kolejne przełączenia `deadtime`. Ogranicz `aaa-available` ściśle do `match activated-service-template CRITICAL_*` i rozłóż timery.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj Catalyst 9800 FlexConnect Central Auth i FlexConnect Local Auth (lokalny RADIUS/EAP na AP) przy projektowaniu przetrwania sieci Wi-Fi oddziału podczas awarii WAN.',
          a: 'FlexConnect Central Auth buforuje klucze PMK na AP, dzięki czemu *istniejący* klienci w roamingu zostają online podczas utraty WAN, ale *nowe* logowania zawodzą do czasu powrotu CAPWAP. FlexConnect Local Auth pozwala AP uwierzytelniać lokalne listy PEAP/PSK/MAB autonomicznie podczas utraty WAN — utrzymując nowych użytkowników online kosztem utrzymania lokalnych reguł na AP i braku weryfikacji CRL dla `EAP-TLS`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja podziału Voice/Data Critical Auth oraz selektywnego odzyskiwania `aaa-available`',
        objectives: [
          'Udowodnić, że wcześniej uwierzytelnione sesje przetrwają odcięcie WAN bez resetu VLAN.',
          'Udowodnić, że `IN_CRITICAL_DATA` przy powrocie WAN czyści WYŁĄCZNIE sesje Critical Auth.'
        ],
        steps: [
          'Uwierzytelnij poprawnie PC-A na `Gi1/0/4`, następnie zablokuj UDP/1812/1813 do wszystkich ISE PSN, aż `show aaa servers` wskaże `DEAD`.',
          'Zweryfikuj, że PC-A pozostaje `Authorized` na `Gi1/0/4`, podłącz PC-B do `Gi1/0/5` i potwierdź natychmiastową aktywację `CRITICAL_DATA_TMPL`.',
          'Przywróć osiągalność UDP/1812 i sprawdź, czy `Gi1/0/5` zostaje wyczyszczony i awansuje przez 802.1X, podczas gdy `Gi1/0/4` zachowuje nieprzerwany czas trwania sesji.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. ise-scale-50sites-2000switches-blueprint
  // =========================================================================
  regTopic(
    'cisco',
    'ise-scale-50sites-2000switches-blueprint',
    {
      title: 'Еталон масштабу підприємства: сайзинг Cisco ISE 3.4 для 50 сайтів, 2,000 комутаторів і 100,000+ кінцевих пристроїв',
      designBrief:
        'Спроєктуйте з нуля розгортання Cisco ISE 3.4 на 50 сайтів і 2,000 комутаторів (`100,000+` хостів) із виділеним сайзингом вузлів PAN/MnT/PSN, регіональною привʼязкою PSN, розрахунком пікових APS/TPS, ієрархією `Network Device Group` та розподілом ліцензій `Essentials`/`Advantage`/`Premier`.',
      overview:
        'Масштабування Cisco ISE з дговузлового пілота до продуктивної мережі на 50 сайтів, 2,000 комутаторів і 100,000 пристроїв потребує суворого розділення персон, бюджетування пікових автентифікацій за секунду (APS) та ієрархічного керування Network Device Group (NDG). Суміщення PAN/MnT/PSN на двох вузлах "All-in-One" понад ~10,000–20,000 активних сесій створює критичну конкуренцію за ресурси, де дисковий IOPS MnT або запити Admin GUI деградують затримку живого `EAP-TLS`. Еталонна архітектура рівня Principal розділяє **2 виділені PAN**, **2 виділені MnT**, **6–8 виділених регіональних PSN** (`N+1` на хаб), **2 виділені вузли pxGrid**, регіональні групи спорідненості RADIUS та чітке узгодження ліцензій `Essentials`/`Advantage`/`Premier`.',
      keyConcepts: [
        {
          term: 'Виділене розділення персон (`2 PAN + 2 MnT + N Regional PSNs + 2 pxGrid`)',
          detail:
            'Для `100,000+` одночасних хостів на 2,000 NAD рекомендації Cisco ISE суворо вимагають виділених PAN (`Primary/Secondary`), виділених MnT (`Primary/Secondary` на високошвидкісних SSD/NVMe) і виділених регіональних PSN (`SNS-3655`/`SNS-3755` або Large VM `32 vCPU / 128 GB RAM`). Ізоляція персон гарантує, що сплески логування MnT не виснажують робочі потоки EAP на PSN, а сплески автентифікацій PSN не гальмують реплікацію Oracle DB на PAN.'
        },
        {
          term: 'Розрахунок сталого навантаження проти пікових сплесків (`APS` / `TPS`)',
          detail:
            'Стале навантаження для `100,000` хостів із таймером `reauth` `8 годин (28,800s)` становить лише `~3.5 APS` (`100,000 / 28,800`) — оманливо мало. Реальне планування ємності розраховують під **сплески перезмінки / відновлення живлення** (наприклад, 20,000 пристроїв підключаються за 10 хвилин = `~33–50 APS` + accounting + сканування posture). Сайзуйте PSN так, щоб нормальне завантаження лишалося `< 35%` (виживання `N+1` утримує пік `< 70%` при втраті одного PSN).'
        },
        {
          term: 'Регіональна привʼязка PSN та міжрегіональні резервні Server-Groups',
          detail:
            'Групування 50 сайтів у регіональні хаби (`EMEA-Hub`, `AMER-Hub`, `APAC-Hub`) призначає 40 комутаторам кожного сайту основну пару локальних PSN (`< 25 ms` RTT для мінімальної затримки `EAP-TLS`) плюс вторинні PSN резервного хабу (`DR`) у `aaa group server radius`. Регіональна привʼязка усуває трансокеанські штрафи `8-раундового` EAP-TLS (`8 * 150 ms = 1.2s`), зберігаючи глобальну відмовостійкість.'
        },
        {
          term: 'Ієрархічні `Network Device Groups` (`NDGs`) для 2,000 NAD',
          detail:
            'Ніколи не реєструйте 2,000 комутаторів пласким списком в ISE. Стандартизуйте дерева `NDG` (`Location#All Locations#Region#SiteCode#Building` + `Device Type#All Device Types#Campus-Switch#C9300` проти `OT-Switch#IE3400`). Тоді Policy Sets оперують чистими правилами без привʼязки до сайту (`Location == EMEA` -> `EMEA-AD`, `Device Type == OT-Switch` -> `OT-Monitor-Policy`), замість підтримки 2,000 крихких винятків за IP.'
        },
        {
          term: 'Рівні Smart Licensing ISE 3.4 (`Essentials`, `Advantage`, `Premier` і `Device Admin`)',
          detail:
            '`Essentials` покриває базові `802.1X`, `MAB`, `Guest`, базові правила `TACACS+` (`Device Admin` потребує окремої додаткової ліцензії на кожен PSN/вузол). `Advantage` відкриває **Profiling, BYOD, TrustSec SGTs, pxGrid** і базові MDM. `Premier` (раніше Apex) відкриває **Posture compliance та розширений MDM / Threat-Centric NAC**. Активні сесії динамічно споживають конкурентні ліцензії (`VM` + база `Node` + рівні кінцевих точок).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: архітектори рівня Principal будують топологію ISE для 50 сайтів навколо **ізоляції відмов і передбачуваної автоматизації шаблонів**. Кожен комутатор на 50 сайтах використовує ідентичний IBNS 2.0 `policy-map`, відрізняючись лише двома змінними сайту з NetBox/Ansible або Catalyst Center: `Primary_Regional_PSNs` та `Secondary_DR_PSNs`. Тим часом ISE Policy Sets зіставляють ієрархічні теги `NDG` (`Location`, `DeviceType`), тож підключення сайту №48 не потребує жодного нового рядка Authorization Policy — лише створення `NDG` сайту й реєстрації 40 Loopback-адрес комутаторів через ISE ERS/OpenAPI.',
        'Передумови: підтвердьте регіональний WAN RTT (`< 100 ms` між локальними комутаторами й локальними PSN, `< 300 ms` для реплікації БД PAN-to-PSN), переконайтеся у наявності локальних DNS/NTP/AD Domain Controllers у кожному регіоні, щоб локальні PSN не ходили через WAN до AD для перевірок `MSCHAPv2`/машин, зарезервуйте ресурси `SNS-3755` / VM (`CPU/RAM 100% reserved`, thick-provisioned NVMe SSD — жодної перепідписки гіпервізора ESXi) і заздалегідь створіть повне дерево `NDG` на PAN через API.',
        'Обмеження платформи: великі розгортання Cisco ISE 3.4 (`500K–2M` у базі активних пристроїв, `500K` одночасних сесій на кластерах `SNS-3795`) допускають сумарно до `50` PSN, суворо `2` PAN, `2` MnT і до `4` вузлів pxGrid. Ніколи не розгортайте VM ISE на повільних HDD або хостах із перепідпискою CPU — Oracle DB і кластерні heartbeat JGroups у ISE відключають вузли, коли `CPU Ready > 5%` або затримка диска `> 10 ms`.',
        'Попередження про операційний ризик: НІКОЛИ не встановлюйте `authentication timer reauthenticate` на агресивно малі інтервали кшталту `300s` (5 хвилин) для 100,000 хостів — це штучно генерує `333+` автентифікацій EAP-TLS/с постійно, спалюючи CPU PSN, заливаючи MnT журналами та викликаючи випадкові мікрозбої Wi-Fi. Тримайте `reauth` на рівні `14400s–28800s` (`4–8h`) і покладайтеся на `CoA` + `Link-Down` для динамічної зміни стану.',
        'Детермінований відкат: хвильове підключення 50 сайтів (`Pilot -> Regional Wave 1 -> Wave 2...`) гарантує, що помилка сайзингу PSN або проблема регіонального AD зачепить щонайбільше 1–2 сайти; утримуйте `aaa group server radius` із резервними PSN DR-хабу, щоб виведення перевантаженого регіонального PSN перенаправляло трафік безшовно в межах `deadtime 5`.'
      ],
      cliTitles: [
        'Стандартизований шаблон регіональної привʼязки PSN для 50 сайтів Catalyst (модель Ansible/NetBox Jinja2)',
        'Аудит ємності кластера, ієрархії NDG і запасу сесій + модельований вивід (Simulated Output)'
      ],
      expected:
        'Simulated evidence: кластеризація з виділеними персонами (`2 PAN + 2 MnT + 6 Regional PSNs + pxGrid/Witness`) утримує `104,200` одночасних хостів на `2,000` NAD при лише `3.6 APS` у сталому режимі (`7%` CPU) і `44 APS` у ранковому піку (`28%` CPU), зберігаючи повний запас відмовостійкості `N+1` у кожному регіоні.',
      comparisonTable: {
        title: 'Сайзинг персон ISE 3.4 і розподіл ліцензій для 50 сайтів',
        headers: ['Персона / рівень', 'Кількість і сайзинг (100K хостів)', 'Основне навантаження', 'Ключове правило ізоляції відмов'],
        rows: [
          ['PAN (`Primary` + `Secondary`)', '2x Dedicated Large (`SNS-3755` / 32vCPU)', 'Policy DB, GUI, ERS/OpenAPI, Internal CA', 'Ніколи не суміщати з високо-TPS PSN'],
          ['MnT (`Primary` + `Secondary`)', '2x Dedicated Large (`NVMe >= 500 IOPS`)', 'Active/Active Syslog, Live Logs, Reports', 'Зберігання БД `14–30d` + вивантаження в SIEM'],
          ['Regional PSNs (`EU`/`AMER`/`APAC`)', '6–8x Dedicated Large (`N+1` на хаб)', 'RADIUS, EAP-TLS/TEAP, CoA, Profiling, TACACS+', 'Прямий локальний AD + регіональна привʼязка NAD'],
          ['`Witness` + `pxGrid`', '2x Dedicated (`3-й` домен відмови)', 'Auto-Failover Quorum + контекст Cyber Vision/NGFW', 'Незалежний шлях маршрутизації до обох PAN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Щоранку о 08:30 AM у сайтах EMEA входи `EAP-TLS` тривають 8–12 секунд, а PSN фіксують періодичні втрати `RADIUS Request Timeout` попри 15% середнього добового CPU',
          causes: [
            'Короткі таймери `reauthentication` (`1800s`) у поєднанні з ранковим сплеском підключення ноутбуків до док-станцій перевантажили недостатньо сайзований регіональний PSN, АБО регіональні PSN не мали локального AD Domain Controller і ставали в чергу через високолатентний WAN.'
          ],
          resolution: [
            'Підніміть інтервали `reauthentication` комутаторів до `14400–28800s`, розгорніть локальні AD DC у кожному регіоні PSN та рівномірно розподіліть комутатори між 2+ регіональними PSN через `load-balance method least-outstanding batch-size 25`.'
          ]
        },
        {
          symptom:
            'Підключення 40 нових комутаторів на Сайті №32 помилково зіставляється з неправильним корпоративним рівнем політик і відкриває гостьові/необмежені порти',
          causes: [
            'Комутатори масово імпортували в ISE під корінь `Location#All Locations` замість відповідного `Region/Site/Role` `NDG`, через що правила локацій у `Policy Set` провалилися до дозвільного catch-all.'
          ],
          resolution: [
            'Забезпечте обовʼязкові атрибути `NDG` (`Location` + `DeviceType`) у скриптах онбордингу NetBox/Ansible ERS API та переконайтеся, що правила catch-all Policy Set за замовчуванням виконують Deny/Monitor, а не необмежений доступ.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому при масштабуванні Cisco ISE 3.4 до 2,000 комутаторів і 100,000 пристроїв у 50 сайтах необхідно розділяти виділені персони PAN, MnT і PSN замість розгортання двох надпотужних вузлів "All-in-One"?',
          a: 'На суміщених вузлах All-in-One інтенсивні записи журналів MnT в Oracle під час перезмінки чи шторму accounting напряму конкурують за дисковий I/O і CPU з потоками PSN EAP-TLS/CoA — різко піднімаючи затримку автентифікації та створюючи ризик тайм-аутів кластера. Виділені персони чітко ізолюють записи БД/GUI (PAN), IOPS журналів (MnT) і живу автентифікацію RADIUS/TACACS+ (PSN).',
          difficulty: 'Principal'
        },
        {
          q: 'Як розрахувати пікову кількість автентифікацій за секунду (APS) для парку зі 100,000 пристроїв під час ранкової перезмінки чи відновлення живлення, і як тюнінг інтервалу реавтентифікації вдвічі й більше знижує навантаження на PSN?',
          a: 'Сталий APS дорівнює `Endpoints / Reauth_Seconds` (`100,000 / 28,800s = 3.5 APS`), тоді як піковий сплеск моделює одночасні ранкові логіни (`20,000 пристроїв / 600s = 33 APS`, плюс 2–3x навантаження на accounting/posture). Збільшення коротких таймерів reauth (`3600s` -> `28800s`) скорочує фоновий CPU реавтентифікацій на `87.5%`, зберігаючи ємність PSN для реальних сплесків входу.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, які можливості потребують ліцензій Cisco ISE Essentials, Advantage або Premier на 50 сайтах — і що операційно ламається, коли спливає термін дії Advantage/Premier.',
          a: '`Essentials` надає базові 802.1X, MAB і Guest (`Device Admin` додає TACACS+). `Advantage` додає Endpoint Profiling, BYOD, TrustSec SGTs і pxGrid; `Premier` додає ISE Posture та перевірки відповідності зовнішніх MDM. Коли ліцензії `Advantage`/`Premier` втрачають відповідність або спливає eval після пільгового періоду, ISE блокує ліцензовані функції (оцінка `Profiling`/`Posture`/`SGT` відмовляє або застосовує блокування залежно від режиму примусу).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Network Device Groups (NDGs) в ISE мають дотримуватися суворої ієрархії Region -> Site -> DeviceType до підключення 2,000 комутаторів Catalyst?',
          a: 'Ієрархічні `NDGs` відвʼязують політику від окремих IP-адрес (`10.x.x.x`). Написання Policy Sets проти `Device Type == Campus-Switch` проти `OT-Switch` і `Location == EMEA` дозволяє додавати 40 комутаторів Сайту №49 через API простим тегуванням атрибутів `NDG` — без жодних правок у Policy Set чи крихких списків підмереж.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання регіональної привʼязки PSN, зіставлення політик `NDG` та розрахунку пікового APS',
        objectives: [
          'Перевірити впорядкування регіональних PSN (`EU-01`, `EU-02`, `DR-01`) із `least-outstanding` та `28800s` reauth.',
          'Перевірити зіставлення Policy Set за `NDG` `Location` + `DeviceType` без по-IP правил для комутаторів.'
        ],
        steps: [
          'Створіть ієрархічні `NDGs` (`Location#All#EMEA#Site14` і `DeviceType#All#Campus#C9300`) та привʼяжіть Loopback IP лабораторного комутатора.',
          'Застосуйте стандартизований шаблон `ISE_REGIONAL_GRP` і `authentication timer reauthenticate 28800` на лабораторному Catalyst.',
          'Підтвердьте в ISE Live Logs спрацювання Policy Set `EMEA-Campus` за тегами `NDG` та безшовне перемикання на `DR-01` при блокуванні основних регіональних PSN.'
        ]
      }
    },
    {
      title: 'Projekt skali korporacyjnej: wymiarowanie Cisco ISE 3.4 dla 50 lokalizacji, 2,000 przełączników i ponad 100,000 urządzeń końcowych',
      designBrief:
        'Zaprojektuj od podstaw wdrożenie Cisco ISE 3.4 dla 50 lokalizacji i 2,000 przełączników (`100,000+` hostów) z dedykowanym wymiarowaniem węzłów PAN/MnT/PSN, regionalną koligacją PSN, matematyką skoków APS/TPS, hierarchią `Network Device Group` oraz alokacją licencji `Essentials`/`Advantage`/`Premier`.',
      overview:
        'Skalowanie Cisco ISE z dwuwęzłowego pilotażu do sieci produkcyjnej obejmującej 50 lokalizacji, 2,000 przełączników i 100,000 urządzeń wymaga rygorystycznej separacji person, budżetowania szczytowej liczby uwierzytelnień na sekundę (APS) oraz hierarchicznego zarządzania Network Device Group (NDG). Kolokacja PAN/MnT/PSN na dwóch węzłach „All-in-One” powyżej ~10,000–20,000 aktywnych sesji tworzy zabójczą rywalizację o zasoby, gdzie IOPS dysku MnT lub zapytania Admin GUI degradują opóźnienia żywego `EAP-TLS`. Referencyjny projekt klasy Principal rozdziela **2 dedykowane PAN**, **2 dedykowane MnT**, **6–8 dedykowanych regionalnych PSN** (`N+1` na hub), **2 dedykowane węzły pxGrid**, regionalne grupy koligacji RADIUS oraz precyzyjne dopasowanie licencji `Essentials`/`Advantage`/`Premier`.',
      keyConcepts: [
        {
          term: 'Dedykowana separacja person (`2 PAN + 2 MnT + N Regional PSNs + 2 pxGrid`)',
          detail:
            'Powyżej `100,000+` jednoczesnych hostów na 2,000 NAD wytyczne Cisco ISE wymagają dedykowanych PAN (`Primary/Secondary`), dedykowanych MnT (`Primary/Secondary` na szybkich SSD/NVMe) oraz dedykowanych regionalnych PSN (`SNS-3655`/`SNS-3755` lub Large VM `32 vCPU / 128 GB RAM`). Rozdział person gwarantuje, że skoki logowania MnT nigdy nie zagłodzą wątków roboczych EAP na PSN, a skoki ruchu na PSN nie zablokują replikacji bazy Oracle na PAN.'
        },
        {
          term: 'Matematyka ruchu ciągłego kontra skoki szczytowe (`APS` / `TPS`)',
          detail:
            'Obciążenie ciągłe dla `100,000` urządzeń przy `8-godzinnym (28,800s)` timerze reauth wynosi zaledwie `~3.5 APS` (`100,000 / 28,800`) — zwodniczo nisko. Prawdziwe planowanie pojemności projektuje się pod **szczyty zmiany roboczej / powrotu zasilania** (np. 20,000 urządzeń łączących się w 10 minut = `~33–50 APS` + accounting + skany posture). Wymiaruj PSN tak, aby normalne zużycie pozostało `< 35%` (przetrwanie `N+1` utrzyma szczyt `< 70%` po awarii jednego PSN).'
        },
        {
          term: 'Regionalna koligacja PSN i międzyregionalne awaryjne Server-Groups',
          detail:
            'Grupowanie 50 lokalizacji w regionalne huby (`EMEA-Hub`, `AMER-Hub`, `APAC-Hub`) przydziela 40 przełącznikom każdej lokalizacji podstawową parę lokalnych PSN (`< 25 ms` RTT dla niskich opóźnień `EAP-TLS`) oraz zapasowe PSN z huba DR (`DR`) w `aaa group server radius`. Koligacja regionalna eliminuje transoceaniczne narzuty `8-rundowego` EAP-TLS (`8 * 150 ms = 1.2s`), zachowując globalną odporność.'
        },
        {
          term: 'Hierarchiczne `Network Device Groups` (`NDGs`) dla 2,000 NAD',
          detail:
            'Nigdy nie rejestruj 2,000 przełączników płasko w ISE. Standaryzuj drzewa `NDG` (`Location#All Locations#Region#SiteCode#Building` + `Device Type#All Device Types#Campus-Switch#C9300` vs `OT-Switch#IE3400`). Policy Sets stosują wówczas czyste reguły niezależne od lokalizacji (`Location == EMEA` -> `EMEA-AD`, `Device Type == OT-Switch` -> `OT-Monitor-Policy`), zamiast utrzymywać 2,000 kruchych wyjątków po IP.'
        },
        {
          term: 'Poziomy Smart Licensing w ISE 3.4 (`Essentials`, `Advantage`, `Premier` i `Device Admin`)',
          detail:
            '`Essentials` pokrywa podstawowe `802.1X`, `MAB`, `Guest` oraz podstawowe reguły `TACACS+` (`Device Admin` wymaga osobnej licencji dodatkowej na każdy PSN/węzeł). `Advantage` odblokowuje **Profiling, BYOD, TrustSec SGTs, pxGrid** i podstawowe MDM. `Premier` (dawniej Apex) odblokowuje **Posture compliance i zaawansowany MDM / Threat-Centric NAC**. Aktywne sesje zużywają licencje współbieżne dynamicznie (`VM` + baza `Node` + warstwy endpointów).'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: architekci Principal opierają topologię ISE dla 50 lokalizacji na **izolacji awarii i przewidywalnej automatyzacji szablonów**. Każdy przełącznik w 50 lokalizacjach współdzieli identyczny IBNS 2.0 `policy-map`, różniąc się jedynie dwiema zmiennymi wpychanymi z NetBox/Ansible lub Catalyst Center: `Primary_Regional_PSNs` i `Secondary_DR_PSNs`. Tymczasem ISE Policy Sets dopasowują hierarchiczne tagi `NDG` (`Location`, `DeviceType`), dzięki czemu wdrożenie lokalizacji nr 48 nie wymaga dodania ani jednego wiersza w Authorization Policy — jedynie utworzenia `NDG` lokalizacji i rejestracji 40 adresów Loopback przez ISE ERS/OpenAPI.',
        'Warunki wstępne: zweryfikuj regionalny WAN RTT (`< 100 ms` między lokalnymi przełącznikami a lokalnymi PSN, `< 300 ms` dla replikacji DB PAN-to-PSN), upewnij się, że w każdym regionie działają lokalne kontrolery DNS/NTP/AD Domain Controllers, aby lokalne PSN nie odpytywały AD przez WAN dla `MSCHAPv2`/komputerów, zarezerwuj zasoby `SNS-3755` / VM (`CPU/RAM 100% reserved`, dyski thick-provisioned NVMe SSD — zero nadsubskrypcji hypervisora ESXi) i wstępnie utwórz całe drzewo `NDG` w PAN przez API.',
        'Ograniczenia platformy: duże wdrożenia Cisco ISE 3.4 (`500K–2M` aktywnych urządzeń w DB, `500K` jednoczesnych sesji na klastrach `SNS-3795`) pozwalają łącznie na maksymalnie `50` PSN, ściśle `2` PAN, `2` MnT oraz do `4` węzłów pxGrid. Nigdy nie stawiaj maszyn VM ISE na wolnych dyskach HDD ani na hostach z przeładowanym CPU — baza Oracle oraz heartbeat klastra JGroups w ISE odłączają węzły, gdy `CPU Ready > 5%` lub opóźnienie dysku `> 10 ms`.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie ustawiaj `authentication timer reauthenticate` na agresywnie krótkie interwały jak `300s` (5 minut) na 100,000 urządzeń — wymusza to sztucznie `333+` uwierzytelnień EAP-TLS/s bez przerwy, wypalając CPU PSN, zalewając MnT logami i powodując losowe mikroprzerwy Wi-Fi. Utrzymuj `reauth` w zakresie `14400s–28800s` (`4–8h`), polegając na `CoA` + `Link-Down` dla dynamicznych zmian stanu.',
        'Deterministyczny rollback: wdrażanie 50 lokalizacji falami (`Pilot -> Regional Wave 1 -> Wave 2...`) sprawia, że błąd wymiarowania PSN lub problem regionalnego AD dotyka co najwyżej 1–2 lokalizacje; zachowaj w `aaa group server radius` zapasowe PSN z huba DR, aby usunięcie przeciążonego regionalnego PSN płynnie przeniosło ruch w czasie `deadtime 5`.'
      ],
      cliTitles: [
        'Standaryzowany szablon regionalnej koligacji PSN dla 50 lokalizacji Catalyst (model Ansible/NetBox Jinja2)',
        'Audyt pojemności klastra, hierarchii NDG i zapasu sesji + symulowany wynik (Simulated Output)'
      ],
      expected:
        'Simulated evidence: klaster z dedykowanymi personami (`2 PAN + 2 MnT + 6 Regional PSNs + pxGrid/Witness`) obsługuje `104,200` jednoczesnych urządzeń na `2,000` NAD przy zaledwie `3.6 APS` w ruchu ciągłym (`7%` CPU) oraz `44 APS` w porannym szczycie (`28%` CPU), zachowując pełny zapas niezawodności `N+1` w każdym regionie.',
      comparisonTable: {
        title: 'Wymiarowanie person ISE 3.4 oraz alokacja licencji dla 50 lokalizacji',
        headers: ['Persona / warstwa', 'Liczba i rozmiar (100K hostów)', 'Główne obciążenie', 'Kluczowa reguła izolacji awarii'],
        rows: [
          ['PAN (`Primary` + `Secondary`)', '2x Dedicated Large (`SNS-3755` / 32vCPU)', 'Policy DB, GUI, ERS/OpenAPI, Internal CA', 'Nigdy nie kolokować z PSN o wysokim TPS'],
          ['MnT (`Primary` + `Secondary`)', '2x Dedicated Large (`NVMe >= 500 IOPS`)', 'Active/Active Syslog, Live Logs, Reports', 'Retencja DB `14–30d` + zrzut do SIEM'],
          ['Regional PSNs (`EU`/`AMER`/`APAC`)', '6–8x Dedicated Large (`N+1` na hub)', 'RADIUS, EAP-TLS/TEAP, CoA, Profiling, TACACS+', 'Bezpośredni lokalny AD + regionalna koligacja NAD'],
          ['`Witness` + `pxGrid`', '2x Dedicated (`3.` domena awarii)', 'Auto-Failover Quorum + kontekst Cyber Vision/NGFW', 'Niezależna ścieżka routingu do obu PAN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Codziennie o 08:30 AM w oddziałach EMEA logowania `EAP-TLS` trwają 8–12 sekund, a PSN raportują okresowe błędy `RADIUS Request Timeout` mimo 15% średniego dobowego CPU',
          causes: [
            'Krótkie timery `reauthentication` (`1800s`) w połączeniu z poranną falą dokowania laptopów przeciążyły niedowymiarowany regionalny PSN LUB regionalne PSN nie miały lokalnego AD Domain Controller i kolejkowane były przez łącza WAN o dużym opóźnieniu.'
          ],
          resolution: [
            'Podnieś interwały `reauthentication` przełączników do `14400–28800s`, wdróż lokalne AD DC w każdym regionie PSN i rozłóż przełączniki równomiernie między 2+ regionalne PSN stosując `load-balance method least-outstanding batch-size 25`.'
          ]
        },
        {
          symptom:
            'Wdrożenie 40 nowych przełączników w Lokalizacji nr 32 omyłkowo trafia w złą firmową warstwę polityk i otwiera porty gościnne/bez ograniczeń',
          causes: [
            'Przełączniki zostały masowo zaimportowane do ISE pod korzeń `Location#All Locations` zamiast właściwego `Region/Site/Role` `NDG`, przez co reguły lokalizacyjne `Policy Set` przeszły do liberalnej reguły catch-all.'
          ],
          resolution: [
            'Wymuś obowiązkowe atrybuty `NDG` (`Location` + `DeviceType`) w skryptach onboardingowych NetBox/Ansible ERS API i upewnij się, że domyślne reguły catch-all w Policy Sets realizują Deny/Monitor zamiast otwartego dostępu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przy skalowaniu Cisco ISE 3.4 do 2,000 przełączników i 100,000 urządzeń w 50 lokalizacjach musisz rozdzielić dedykowane persony PAN, MnT i PSN zamiast wdrażać dwa przewymiarowane węzły „All-in-One”?',
          a: 'Na węzłach All-in-One ciężkie zapisy logów MnT do bazy Oracle podczas zmiany roboczej lub burzy accounting bezpośrednio rywalizują o I/O dysku i CPU z wątkami PSN EAP-TLS/CoA — podbijając opóźnienia logowania i grożąc timeoutami klastra. Dedykowane persony czysto izolują zapisy DB/GUI (PAN), IOPS logów (MnT) oraz uwierzytelnianie RADIUS/TACACS+ w czasie rzeczywistym (PSN).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak obliczyć szczytową liczbę uwierzytelnień na sekundę (APS) dla floty 100,000 urządzeń podczas porannej zmiany roboczej lub powrotu zasilania, i jak strojenie interwału reauthentication redukuje obciążenie PSN?',
          a: 'Ciągły APS równa się `Endpoints / Reauth_Seconds` (`100,000 / 28,800s = 3.5 APS`), natomiast szczytowy skok modeluje równoczesne poranne logowania (`20,000 urządzeń / 600s = 33 APS`, plus 2–3x narzutu accounting/posture). Zwiększenie krótkich timerów reauth (`3600s` -> `28800s`) ucina zużycie CPU na reauth w tle o `87.5%`, rezerwując zasoby PSN dla realnych skoków logowań.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, które funkcje wymagają licencji Cisco ISE Essentials, Advantage oraz Premier w 50 lokalizacjach — i co przestaje działać operacyjnie, gdy wygaśnie ewaluacja Advantage/Premier.',
          a: '`Essentials` zapewnia podstawowe 802.1X, MAB i Guest (`Device Admin` dodaje TACACS+). `Advantage` dodaje Endpoint Profiling, BYOD, TrustSec SGTs i pxGrid; `Premier` dodaje ISE Posture oraz bramy zgodności zewnętrznych MDM. Gdy licencje `Advantage`/`Premier` tracą zgodność lub wygasa okres eval po czasie karencji, ISE blokuje funkcje licencjonowane (ocena `Profiling`/`Posture`/`SGT` zawodzi lub wymusza blokady zależnie od trybu egzekwowania).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Network Device Groups (NDGs) w ISE powinny zachowywać ścisłą hierarchię Region -> Site -> DeviceType przed podłączeniem 2,000 przełączników Catalyst?',
          a: 'Hierarchiczne `NDGs` odsprzęgają politykę od pojedynczych adresów IP (`10.x.x.x`). Tworzenie Policy Sets w oparciu o `Device Type == Campus-Switch` vs `OT-Switch` i `Location == EMEA` pozwala dodać 40 przełączników Lokalizacji nr 49 przez API poprzez samo otagowanie atrybutów `NDG` — bez żadnej edycji Policy Set ani kruchych list podsieci.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Modelowanie regionalnej koligacji PSN, dopasowania polityk `NDG` oraz obliczeń szczytowego APS',
        objectives: [
          'Zweryfikować kolejność regionalnych PSN (`EU-01`, `EU-02`, `DR-01`) z `least-outstanding` oraz `28800s` reauth.',
          'Sprawdzić dopasowanie Policy Set po `NDG` `Location` + `DeviceType` bez reguł per adres IP przełącznika.'
        ],
        steps: [
          'Utwórz hierarchiczne `NDGs` (`Location#All#EMEA#Site14` i `DeviceType#All#Campus#C9300`) oraz przypisz Loopback IP przełącznika laboratoryjnego.',
          'Wdróż standardowy szablon `ISE_REGIONAL_GRP` i `authentication timer reauthenticate 28800` na przełączniku laboratoryjnym Catalyst.',
          'Potwierdź w ISE Live Logs dopasowanie Policy Set `EMEA-Campus` po tagach `NDG` oraz płynne przełączenie na `DR-01` po zablokowaniu głównych regionalnych PSN.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. ise-ot-manufacturing-ics-nac-safety
  // =========================================================================
  regTopic(
    'cisco',
    'ise-ot-manufacturing-ics-nac-safety',
    {
      title: 'Безпека OT-виробництва та ICS NAC: барʼєри рівнів Purdue 0–3.5, постійний Monitor/Low-Impact і Cyber Vision pxGrid',
      designBrief:
        'Безпечно розгортайте NAC на виробничих заводах (рівні Purdue 0–3.5) без ризику зупинки ліній ПЛК, заборонивши Closed Mode і `CoA-Port-Bounce`, застосувавши постійний Monitor/Low-Impact MAB + Fail-Open Critical Auth та інтегрувавши пасивну аналітику активів Cisco Cyber Vision через `pxGrid 2.0`.',
      overview:
        'Застосування стандартного корпоративного ІТ-режиму `Closed Mode` 802.1X до заводського цеху, де працюють детерміновані контури керування реального часу PROFINET IRT, EtherNet/IP CIP Safety або Modbus/TCP, є неминучою операційною катастрофою. Сторожові таймери вводу-виводу ПЛК спрацьовують за `10–100 ms` — тобто 2-секундний `CoA-Port-Bounce`, тайм-аут RADIUS під час перезмінки чи активний зонд профілювання Nessus/Nmap/SNMP здатні спричинити аварійну фізичну зупинку (E-stop) усієї конвеєрної лінії. Архітектори OT рівня Principal тримають порти цехів рівнів Purdue 1–2 у постійному **Monitor Mode** або **Low-Impact Mode** із **Fail-Open Critical Auth**, забороняють `CoA-Port-Bounce` і передають контекст пасивного DPI **Cisco Cyber Vision** до ISE через **pxGrid 2.0**, щоб виробництво отримувало повну видимість активів і безпечне керування шлюзами SGT/IDMZ без зупинок випуску продукції.',
      keyConcepts: [
        {
          term: 'Чому `Closed Mode` і `CoA-Port-Bounce` заборонені на рівнях Purdue 0–2',
          detail:
            'Промислові приводи, роботи та ПЛК безпеки обмінюються циклічними детермінованими кадрами кожні кілька мілісекунд. `access-session closed` блокує стартові кадри до відповіді RADIUS (якщо PSN затримається або технік замінить ідентичний резервний ПЛК без попередньої реєстрації його MAC, лінія відмовиться запускатися), тоді як `CoA-Port-Bounce` опускає фізичний лінк на ~2 секунди — зриваючи блокування безпеки та псуючи партії у виробництві.'
        },
        {
          term: 'Постійний Monitor Mode проти Low-Impact Mode у цехах OT',
          detail:
            'На відмовостійких цехових комутаторах рівнів 1–2 (`Catalyst IE3300/IE3400` або заводських `C9300`) `Monitor Mode` (`access-session` `authentication open` + дозвільний профіль ISE) дає 100% живу видимість, MAB-профілювання та тегування SGT із НУЛЬОВИМ ризиком блокування гарячої заміни ПЛК. `Low-Impact Mode` (`authentication open` + явні pre-auth/post-auth `dACL`/`SGT`) пропускає локальний трафік ПЛК-до-I/O, блокуючи несанкціоновані ІТ-протоколи (`RDP`, `SMB`, `Internet`) із цеху.'
        },
        {
          term: 'Пасивний DPI Cisco Cyber Vision + інтеграція `pxGrid 2.0`',
          detail:
            'Активні зонди SNMP/Nmap виводять із ладу чутливі застарілі RTU і частотні перетворювачі VFD. Натомість пасивні промислові сенсори (вбудовані в `Catalyst IE3400`/`IC3000` або на дзеркалах SPAN) пасивно розбирають промислові протоколи (`S7comm`, `CIP`, `Modbus`, `OPC UA`) і транслюють виробника, модель, прошивку, кошик/слот і вразливості до ISE через **pxGrid 2.0** (`Asset Visibility`) — досягаючи точної класифікації без жодного інжектованого пакета в мережу ПЛК.'
        },
        {
          term: 'Промислова демілітаризована зона Purdue Level 3.5 (`IDMZ`) і Fail-Open виживання',
          detail:
            'Оскільки корпоративні ISE PSN розташовані вище рівня 3.5/4 (`IT/IDMZ`), будь-який розрив WAN чи міжмережевого екрана IT ізолює заводські комутатори від ISE. Усі OT-порти комутаторів ПОВИННІ забезпечувати `Fail-Open` (`authentication open` + `AAA_DOWN`, що активує `OT_PRODUCTION_VLAN` без скидання активних портів), щоб фізичне виробництво ніколи не залежало від доступності IT WAN або AD.'
        },
        {
          term: 'Спільне управління змінами IT-OT та попередньо авторизовані пули ЗІП',
          detail:
            'Кожне впровадження OT NAC вимагає письмового погодження від інженерів АСУ ТП / заводу: документованих інвентаризацій активів, перевірених глобальних і виняткових налаштувань ISE Profiler `No-Port-Bounce`, заздалегідь підготовлених процесів обходу/grace для нічної заміни ПЛК о 03:00 ранку та тестування виключно у планові вікна зупинки ліній.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: OT NAC рівня Principal ставить **Безпеку людей та Доступність на перше місце, а Цілісність/Стримування — на друге**, що є протилежністю офісного кампусу. Замість блокування невідомих MAC на цеховому порту (`Closed Mode`), розгортайте **Low-Impact / Monitor Mode** у звʼязці з **Cisco Cyber Vision pxGrid** для призначення `SGT` (`SGT_PLC`, `SGT_HMI`, `SGT_HISTORIAN`) та суворого контролю міжзонових потоків у **шлюзах IDMZ NGFW рівня 3.5** (лише Historian/Jump Host спілкується з IDMZ у рівні 3/2, жоден офісний ноутбук рівня 4 не допускається безпосередньо до ПЛК рівня 1).',
        'Передумови: вимкніть активні зонди профілювання ISE SNMP/HTTP/Nmap у бік OT VLAN/комутаторів (покладайтеся суворо на пасивний `Device Sensor` + `Cyber Vision pxGrid 2.0`); переконайтеся, що `Profiler CoA Type` в ISE встановлений у `No CoA` або `Reauth` (НІКОЛИ `Port Bounce`) для всіх OT NDG; підтвердьте, що заводські порти `IE3300/IE3400` або `C9300` працюють із `authentication open` + `Fail-Open Critical Auth`; отримайте формальний дозвіл Controls Engineering перед застосуванням шаблонів портів під час запланованої зупинки лінії.',
        'Обмеження платформи: Cisco `Catalyst IE3400` підтримує нативне розміщення пасивного сенсора Cisco Cyber Vision на `IOx` безпосередньо всередині захищеного комутатора без зовнішніх аплаєнсів SPAN, тоді як `IE3200/IE3300` або застарілі комутатори дзеркалюють трафік (`RSPAN`/SPAN) на зовнішній сенсор. Врахуйте, що апаратні таблиці TCAM (`ACL`/`SGACL`) у `IE3x00` менші, ніж у `C9300X` — тримайте OT `dACL`/`SGACL` лаконічними, а глибоку інспекцію L7 промислових протоколів (`Modbus function-code`, `OPC UA`) виносьте на NGFW рівня IDMZ/цеху.',
        'Попередження про операційний ризик: НІКОЛИ не запускайте автоматизований карантин ISE `ANC Quarantine` (`CoA-Terminate` або `CoA-Port-Bounce`) за тригерами EDR/SIEM проти OT-портів рівнів Purdue 0–2. Хибне спрацювання SOC, що відключить порт ПЛК безпеки котла чи роботизованого зварювального контролера, створює тяжкі ризики для фізичної безпеки та фінансових збитків. Карантинні тригери на OT-портах ПОВИННІ проходити через погоджені людьми процедури OT-інцидентів або блокувати виключно на північно-південному шлюзі IDMZ.',
        'Детермінований відкат: оскільки `authentication open` за замовчуванням ніколи не блокує трафік Layer-2, відкат помилкового OT `dACL` чи `SGACL` потребує лише видалення `ACS ACL` / перемикання профілю авторизації ISE OT назад на `Permit_IP` (`Monitor Mode`) і надсилання неінвазивного `CoA-Reauth` (або зняття `service-policy` з порту у безпечному простої) — без жодного скидання лінку.'
      ],
      cliTitles: [
        'Catalyst IE3400 / C9300: безпечний шаблон Low-Impact NAC для OT-цеху (Zero Bounce, Fail-Open)',
        'Видимість OT-активів через Cyber Vision pxGrid і перевірка безпечного відкритого режиму + модельований вивід (Simulated Output)'
      ],
      expected:
        'Simulated evidence: `show access-session` підтверджує `Open Access: ENABLED` (`mab Authc Success` без закритого блокування), тоді як збагачення ISE `pxGrid 2.0` від Cisco Cyber Vision визначає `Rockwell 1756-L83E ControlLogix` (`FW 34.011`, `EtherNet/IP CIP`) та призначає `SGT 35 (OT_PLC_CELL)` із прапорцем `NO_PORT_BOUNCE`.',
      comparisonTable: {
        title: 'Корпоративний ІТ NAC проти захисних барʼєрів промислового OT ICS NAC',
        headers: ['Вимір контролю', 'Корпоративний ІТ-кампус (`C9300`)', 'Виробничий цех OT (`IE3400`/`C9300`)'],
        rows: [
          ['Режим порту IBNS 2.0', '`access-session closed` (Closed Mode)', '`authentication open` (Monitor / Low-Impact)'],
          ['Телеметрія профілювання', 'Активні DHCP + HTTP + SNMP + Radius', 'Пасивний `Device Sensor` + Cyber Vision `pxGrid 2.0`'],
          ['Дія примусу CoA', '`CoA-Reauth` / `CoA-Port-Bounce` / `ANC`', 'Суворий `No-Port-Bounce`; стримування на IDMZ Firewall'],
          ['Резерв при збої WAN / ISE', 'Critical Auth VLAN / обмежений ACL', 'Миттєвий Fail-Open у виробничий OT VLAN (`0` втрат)'],
          ['Заміна апаратного ЗІП', 'Користувач входить (`EAP-TLS` / заявка `MAB`)', 'НІКОЛИ не повинна блокувати аварійну заміну ПЛК о 3-й ночі']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ремонтник замінює несправний ПЛК Siemens/Rockwell о 02:00 ночі новим заводським резервом, і конвеєрна лінія відмовляється спілкуватися з цеховим HMI',
          causes: [
            'OT-порт комутатора випадково налаштували в `Closed Mode` (`no authentication open`) або суворому `Port-Security` (`maximum 1`), заблокувавши незареєстровану MAC-адресу нового ПЛК.'
          ],
          resolution: [
            'Переведіть усі порти ПЛК рівнів 1–2 у `authentication open` (Low-Impact/Monitor Mode) з профілем `Unknown_OT_Grace` та пасивною видимістю Cyber Vision, щоб легітимна заміна обладнання миттєво відновлювала виробництво з одночасним сповіщенням OT SOC.'
          ]
        },
        {
          symptom:
            'ISE Profiler показує десятки заводських контролерів, що постійно стрибають між `Unknown` та `Siemens-PLC`, тоді як критичний VFD фіксує скидання watchdog',
          causes: [
            'Активні зонди `SNMP Query` або `NetBIOS/HTTP` профілювання ISE залишилися ввімкненими на глобальному PSN Profiler і активно сканували чутливі OT-контролери.'
          ],
          resolution: [
            'Вимкніть активне зондування `SNMP`/`Nmap`/`NetBIOS` проти OT-підмереж (`Administration > System > Settings > Profiling` або виділений пасивний OT-профіль PSN) і отримуйте атрибути активів виключно через пасивний Cyber Vision `pxGrid 2.0` та `LLDP` Device Sensor комутатора.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому архітектори OT-безпеки рівня Principal утримують Monitor Mode або Low-Impact Mode назавжди на портах ПЛК рівнів Purdue 1–2 замість міграції всього заводу в IBNS 2.0 Closed Mode?',
          a: 'Безперервність заводу та фізична безпека мають абсолютний пріоритет над пре-адмісійним блокуванням у контурах керування рівнів 1–2. `Closed Mode` затримує стартові кадри під час тайм-аутів RADIUS і блокує аварійну заміну резервного ПЛК о 03:00 ночі, чий MAC ще не внесено до бази — спричиняючи багатогодинний простій виробництва. Постійний `authentication open` (Monitor/Low-Impact) гарантує фізичну безпеку, водночас забезпечуючи видимість Cyber Vision, призначення SGT і фільтрацію на шлюзі IDMZ.',
          difficulty: 'Principal'
        },
        {
          q: 'Як інтеграція Cisco Cyber Vision із ISE через pxGrid 2.0 усуває прогалину видимості промислових контролерів без ризику аварії ПЛК від активних сканів SNMP чи Nmap?',
          a: 'Сенсори Cyber Vision працюють пасивно на IOx-контейнерах `IE3400` або дзеркалах SPAN, декодуючи промислові кадри (`PROFINET`, `CIP`, `Modbus`, `S7comm`) без жодного вихідного пакета опитування в бік ПЛК. Система публікує точного виробника, модель, прошивку та серійний номер в ISE через `pxGrid 2.0`, забезпечуючи високу достовірність профілювання і безпечну класифікацію SGT.',
          difficulty: 'Principal'
        },
        {
          q: 'Як циклічні сторожові таймери PROFINET IRT / EtherNet/IP CIP Safety реагують на 2-секундний скид лінку NAC або запізніле застосування dACL CoA на живій виробничій лінії?',
          a: 'Детерміновані промислові протоколи працюють із циклічними інтервалами RPI/watchdog `1–32 ms` (`3x` пропущених цикли = відмова). `2-секундний` `CoA-Port-Bounce` втрачає тисячі циклічних кадрів — миттєво зриваючи блокування безпеки, зупиняючи приводи та запускаючи жорсткий машинний E-stop із потребою ручного перекалібрування лінії.',
          difficulty: 'Senior'
        },
        {
          q: 'Які обовʼязкові передумови безпеки та документи погодження ІТ-безпека мережі має отримати від OT Controls Engineering перед впровадженням навіть Monitor-Mode MAB на заводському комутаторі?',
          a: 'IT повинна отримати: (1) перевірену інженерами АСУ ТП інвентаризацію активів і регламент заміни ЗІП, (2) письмове підтвердження вимкнення активного профілювання (`SNMP`/`Nmap`) та `CoA-Port-Bounce` на OT NDG, (3) верифіковані тести Fail-Open Critical Auth і (4) схвалене вікно змін, привʼязане суворо до планової зупинки заводу, а не до активних змін.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання безпечного OT Low-Impact шаблону порту та пасивного збагачення активів',
        objectives: [
          'Переконатися, що `authentication open` зберігає безперервну L2/L3-звʼязність під час імітації заміни резервного ПЛК за MAC.',
          'Спостерігати, як пасивний `Device Sensor` + атрибути `pxGrid` призначають `SGT` без запуску `CoA-Port-Bounce`.'
        ],
        steps: [
          'Застосуйте `PM_OT_SAFE_OPEN` (`authentication open` + `OT_FAIL_OPEN_TMPL`) на лабораторному порту `IE3400`/`C9300`.',
          'Підключіть тестовий PLC-A, підтвердьте `mab Authc Success` і `Open Access: ENABLED`, потім замініть на незареєстрований MAC тестового PLC-B і переконайтеся в миттєвій звʼязності без блокування Closed-Mode.',
          'Заблокуйте всі ISE PSN і перевірте, що активний трафік PLC-A не втрачає жодного кадру, а нові підключення за `AAA_DOWN` одразу потрапляють до VLAN 250.'
        ]
      }
    },
    {
      title: 'Bezpieczeństwo NAC w produkcji OT i ICS: bariery Purdue Levels 0–3.5, stały tryb Monitor/Low-Impact oraz Cyber Vision pxGrid',
      designBrief:
        'Wdrażaj bezpiecznie NAC w zakładach produkcyjnych (Poziomy Purdue 0–3.5) bez ryzyka zatrzymania linii PLC poprzez zakaz Closed Mode i `CoA-Port-Bounce`, stały tryb Monitor/Low-Impact MAB + Fail-Open Critical Auth oraz zasilanie ISE pasywną telemetrią Cisco Cyber Vision przez `pxGrid 2.0`.',
      overview:
        'Nałożenie standardowego korporacyjnego trybu IT `Closed Mode` 802.1X na halę produkcyjną pracującą na deterministycznych pętlach czasu rzeczywistego PROFINET IRT, EtherNet/IP CIP Safety czy Modbus/TCP jest gotową katastrofą operacyjną. Watchdogi I/O sterowników PLC wyzwalają się w `10–100 ms` — co oznacza, że 2-sekundowy `CoA-Port-Bounce`, timeout RADIUS na zmianie roboczej albo aktywna sonda profilowania Nessus/Nmap/SNMP potrafią wywołać awaryjne zatrzymanie fizyczne (E-stop) całej linii montażowej. Architekci OT klasy Principal utrzymują porty komórek Purdue Poziomu 1–2 na stałe w **Monitor Mode** lub **Low-Impact Mode** z **Fail-Open Critical Auth**, zakazują `CoA-Port-Bounce` i dostarczają pasywny kontekst DPI z **Cisco Cyber Vision** do ISE przez **pxGrid 2.0**, dzięki czemu działy produkcji uzyskują pełną widoczność zasobów oraz bezpieczną kontrolę SGT/IDMZ bez wstrzymywania produkcji.',
      keyConcepts: [
        {
          term: 'Dlaczego `Closed Mode` i `CoA-Port-Bounce` są zakazane na Poziomach Purdue 0–2',
          detail:
            'Przemysłowe napędy, roboty i PLC bezpieczeństwa wymieniają cykliczne ramki deterministyczne co kilka milisekund. `access-session closed` blokuje ramki rozruchowe do czasu odpowiedzi RADIUS (gdy PSN opóźni odpowiedź lub technik wymieni identyczny zapasowy PLC bez wcześniejszej rejestracji jego MAC, linia odmawia startu), natomiast `CoA-Port-Bounce` zrywa fizyczny link na ~2 sekundy — wyzwalając blokady bezpieczeństwa i niszcząc partie produkcyjne w toku.'
        },
        {
          term: 'Stały Monitor Mode kontra Low-Impact Mode w komórkach OT',
          detail:
            'Na przełącznikach komórek wysokiej dostępności Poziomu 1–2 (`Catalyst IE3300/IE3400` lub zakładowych `C9300`) `Monitor Mode` (`access-session` `authentication open` + permisywny profil ISE) daje 100% widoczności na żywo, profilowanie MAB i tagowanie SGT przy ZEROWYM ryzyku zablokowania wymiany zapasowego PLC na gorąco. `Low-Impact Mode` (`authentication open` + jawne `dACL`/`SGT` pre-auth/post-auth) dopuszcza lokalny ruch PLC-do-I/O w komórce, blokując jednocześnie nieautoryzowane protokoły IT (`RDP`, `SMB`, `Internet`) na wyjściu z komórki.'
        },
        {
          term: 'Pasywny DPI Cisco Cyber Vision + integracja `pxGrid 2.0`',
          detail:
            'Aktywne sondy SNMP/Nmap zawieszają wrażliwe starsze sterowniki RTU i falowniki VFD. Zamiast nich pasywne sensory przemysłowe (osadzone w `Catalyst IE3400`/`IC3000` lub na portach lustrzanych SPAN) dekodują pasywnie protokoły przemysłowe (`S7comm`, `CIP`, `Modbus`, `OPC UA`) i przesyłają producenta, model, firmware, rack/slot oraz podatności do ISE przez **pxGrid 2.0** (`Asset Visibility`) — osiągając precyzyjną klasyfikację bez wstrzykiwania ani jednego pakietu w sieć PLC.'
        },
        {
          term: 'Strefa przemysłowa Purdue Level 3.5 (`IDMZ`) i przetrwanie Fail-Open',
          detail:
            'Ponieważ korporacyjne ISE PSN znajdują się powyżej Poziomu 3.5/4 (`IT/IDMZ`), każda przerwa WAN lub zapory IT izoluje przełączniki halowe od ISE. Wszystkie porty przełączników OT MUSZĄ realizować `Fail-Open` (`authentication open` + `AAA_DOWN` aktywujący `OT_PRODUCTION_VLAN` bez przerywania aktywnych portów), aby fizyczna produkcja nigdy nie zależała od dostępności IT WAN czy AD.'
        },
        {
          term: 'Wspólne zarządzanie zmianą IT-OT i wstępnie autoryzowane pule części zamiennych',
          detail:
            'Każde wdrożenie OT NAC wymaga pisemnego zatwierdzenia przez Dział Utrzymania Ruchu / Automatyki Przemysłowej: udokumentowanego rejestru zasobów, zweryfikowanych globalnych i wyjątkowych ustawień ISE Profiler `No-Port-Bounce`, przygotowanych procedur obejścia/grace dla nocnych wymian PLC o 3:00 nad ranem oraz testów wyłącznie w zaplanowanych oknach postoju linii.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: projekt OT NAC klasy Principal stawia **Bezpieczeństwo ludzi i Dostępność przed Integralnością/Izolacją** — odwrotnie niż w biurowym kampusie. Zamiast blokowania nieznanych MAC na porcie komórki (`Closed Mode`), wdróż **Low-Impact / Monitor Mode** w połączeniu z **Cisco Cyber Vision pxGrid** do przypisywania `SGT` (`SGT_PLC`, `SGT_HMI`, `SGT_HISTORIAN`) i egzekwowania ścisłych kanałów na **zaporach IDMZ NGFW Poziomu 3.5** (tylko Historian/Jump Host rozmawia z IDMZ w głąb Poziomu 3/2, zero laptopów biurowych Poziomu 4 łączących się bezpośrednio z PLC Poziomu 1).',
        'Warunki wstępne: wyłącz aktywne sondy profilujące ISE SNMP/HTTP/Nmap w stronę podsieci/przełączników OT (opieraj się wyłącznie na pasywnym `Device Sensor` + `Cyber Vision pxGrid 2.0`); zweryfikuj, że `Profiler CoA Type` w ISE ustawiono jako `No CoA` lub `Reauth` (NIGDY `Port Bounce`) dla wszystkich OT NDG; potwierdź, że porty `IE3300/IE3400` lub `C9300` używają `authentication open` + `Fail-Open Critical Auth`; uzyskaj formalną akceptację Controls Engineering przed nałożeniem szablonów portów podczas zaplanowanego przestoju linii.',
        'Ograniczenia platformy: Cisco `Catalyst IE3400` obsługuje natywne hostowanie pasywnego sensora Cisco Cyber Vision w `IOx` bezpośrednio wewnątrz przemysłowego przełącznika bez zewnętrznych sond SPAN, natomiast `IE3200/IE3300` lub starsze przełączniki kierują kopię ruchu (`RSPAN`/SPAN) do zewnętrznego sensora. Pamiętaj, że sprzętowe tabele TCAM (`ACL`/`SGACL`) w `IE3x00` są mniejsze niż w `C9300X` — utrzymuj OT `dACL`/`SGACL` zwięzłe, a głęboką inspekcję L7 protokołów przemysłowych (`Modbus function-code`, `OPC UA`) przenoś na NGFW w IDMZ/komórce.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie uruchamiaj automatycznej kwarantanny ISE `ANC Quarantine` (`CoA-Terminate` lub `CoA-Port-Bounce`) wyzwalanej alertami EDR/SIEM na portach OT Poziomów Purdue 0–2. Fałszywy alarm SOC wyłączający port sterownika bezpieczeństwa kotła lub robota spawalniczego stwarza poważne zagrożenie bezpieczeństwa fizycznego i ogromne straty finansowe. Wyzwalacze kwarantanny dla portów OT MUSZĄ przechodzić przez zatwierdzoną przez człowieka ścieżkę incydentów OT lub blokować ruch wyłącznie na styku IDMZ.',
        'Deterministyczny rollback: ponieważ `authentication open` domyślnie nigdy nie blokuje ruchu Layer-2, wycofanie błędnego OT `dACL` lub `SGACL` wymaga jedynie usunięcia `ACS ACL` / przełączenia profilu autoryzacji ISE OT na `Permit_IP` (`Monitor Mode`) oraz wysłania bezinwazyjnego `CoA-Reauth` (lub zdjęcia `service-policy` z portu w bezpiecznej przerwie) — bez zrywania linku.'
      ],
      cliTitles: [
        'Catalyst IE3400 / C9300: bezpieczny szablon Low-Impact NAC dla komórki OT (Zero Bounce, Fail-Open)',
        'Widoczność zasobów OT przez Cyber Vision pxGrid i weryfikacja bezpiecznego trybu otwartego + symulowany wynik (Simulated Output)'
      ],
      expected:
        'Simulated evidence: `show access-session` potwierdza `Open Access: ENABLED` (`mab Authc Success` bez blokowania w trybie zamkniętym), natomiast wzbogacenie ISE `pxGrid 2.0` z Cisco Cyber Vision rozpoznaje `Rockwell 1756-L83E ControlLogix` (`FW 34.011`, `EtherNet/IP CIP`) i nadaje `SGT 35 (OT_PLC_CELL)` z flagą `NO_PORT_BOUNCE`.',
      comparisonTable: {
        title: 'Korporacyjny IT NAC kontra bariery ochronne przemysłowego OT ICS NAC',
        headers: ['Wymiar kontroli', 'Korporacyjny kampus IT (`C9300`)', 'Komórka produkcyjna OT (`IE3400`/`C9300`)'],
        rows: [
          ['Tryb portu IBNS 2.0', '`access-session closed` (Closed Mode)', '`authentication open` (Monitor / Low-Impact)'],
          ['Telemetria profilowania', 'Aktywne DHCP + HTTP + SNMP + Radius', 'Pasywny `Device Sensor` + Cyber Vision `pxGrid 2.0`'],
          ['Akcja egzekwowania CoA', '`CoA-Reauth` / `CoA-Port-Bounce` / `ANC`', 'Ścisłe `No-Port-Bounce`; izolacja na IDMZ Firewall'],
          ['Rezerwa przy awarii WAN / ISE', 'Critical Auth VLAN / ograniczony ACL', 'Natychmiastowy Fail-Open do produkcyjnego OT VLAN (`0` strat)'],
          ['Wymiana części zamiennej', 'Logowanie użytkownika (`EAP-TLS` / zgłoszenie `MAB`)', 'NIGDY nie może zablokować awaryjnej wymiany PLC o 3 w nocy']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Technik utrzymania ruchu wymienia uszkodzony sterownik PLC Siemens/Rockwell o 02:00 w nocy na fabrycznie nowy zapas i linia montażowa nie może skomunikować się z panelem HMI komórki',
          causes: [
            'Port OT na przełączniku został omyłkowo skonfigurowany w `Closed Mode` (`no authentication open`) lub ścisłym `Port-Security` (`maximum 1`), blokując niezarejestrowany adres MAC nowego PLC.'
          ],
          resolution: [
            'Przenieś wszystkie porty PLC Poziomów 1–2 na `authentication open` (Low-Impact/Monitor Mode) z regułą `Unknown_OT_Grace` i pasywną widocznością Cyber Vision, aby legalne wymiany sprzętu natychmiast wznawiały produkcję przy jednoczesnym alercie dla OT SOC.'
          ]
        },
        {
          symptom:
            'ISE Profiler wykazuje dziesiątki zakładowych sterowników przełączających się w kółko między `Unknown` a `Siemens-PLC`, podczas gdy krytyczny falownik VFD loguje resety watchdoga',
          causes: [
            'Aktywne sondy `SNMP Query` lub `NetBIOS/HTTP` profilowania ISE pozostały włączone globalnie na PSN Profiler i aktywnie skanowały wrażliwe kontrolery OT.'
          ],
          resolution: [
            'Wyłącz aktywne sondowanie `SNMP`/`Nmap`/`NetBIOS` w kierunku podsieci OT (`Administration > System > Settings > Profiling` lub dedykowany pasywny profil PSN tylko dla OT) i pobieraj atrybuty urządzeń wyłącznie przez pasywny Cyber Vision `pxGrid 2.0` oraz `LLDP` Device Sensor.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architekci bezpieczeństwa OT klasy Principal utrzymują na stałe Monitor Mode lub Low-Impact Mode na portach PLC Poziomów Purdue 1–2 zamiast migrować cały zakład do IBNS 2.0 Closed Mode?',
          a: 'Ciągłość pracy zakładu oraz bezpieczeństwo fizyczne są nadrzędne wobec blokowania przed dostępem w pętlach sterowania Poziomów 1–2. `Closed Mode` opóźnia ramki startowe podczas timeoutów RADIUS i blokuje awaryjne wymiany zapasowych PLC o 3:00 nad ranem, których adresy MAC nie widnieją jeszcze w bazie — powodując wielogodzinne przestoje produkcji. Stałe `authentication open` (Monitor/Low-Impact) chroni bezpieczeństwo fizyczne, zapewniając widoczność Cyber Vision, tagi SGT i izolację na bramie IDMZ.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak integracja Cisco Cyber Vision z ISE przez pxGrid 2.0 wypełnia lukę widoczności sterowników przemysłowych bez ryzyka zawieszenia PLC przez aktywne skany SNMP lub Nmap?',
          a: 'Sensory Cyber Vision pracują pasywnie na `IE3400` IOx lub portach lustrzanych SPAN, dekodując ramki przemysłowe (`PROFINET`, `CIP`, `Modbus`, `S7comm`) bez wysyłania ani jednego pakietu sondującego w stronę PLC. Publikują dokładne dane producenta, modelu, firmware i numeru seryjnego do ISE przez `pxGrid 2.0`, bezpiecznie zapewniając precyzyjne profilowanie i klasyfikację SGT.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak cykliczne timery watchdog PROFINET IRT / EtherNet/IP CIP Safety reagują na 2-sekundowe zerwanie linku NAC lub opóźnione nałożenie dACL CoA na aktywnej linii produkcyjnej?',
          a: 'Deterministyczne protokoły przemysłowe pracują z cyklicznymi interwałami RPI/watchdog `1–32 ms` (`3x` utracone cykle = błąd). `2-sekundowy` `CoA-Port-Bounce` gubi tysiące ramek cyklicznych — natychmiast wyzwalając blokady bezpieczeństwa, zatrzymując napędy i inicjując twarde zatrzymanie awaryjne maszyny wymagające ręcznego bazowania linii.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie formalne warunki bezpieczeństwa i dokumenty akceptacji musi uzyskać dział IT Network Security od OT Controls Engineering przed wdrożeniem nawet Monitor-Mode MAB na przełączniku zakładowym?',
          a: 'IT musi uzyskać: (1) zweryfikowaną przez automatyków inwentaryzację zasobów i procedurę wymiany części zapasowych, (2) pisemne potwierdzenie wyłączenia aktywnego profilowania (`SNMP`/`Nmap`) oraz `CoA-Port-Bounce` na OT NDG, (3) potwierdzone testy Fail-Open Critical Auth oraz (4) zgodę na okno zmian powiązane ściśle z zaplanowanym postojem konserwacyjnym zakładu zamiast zmian produkcyjnych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przećwiczenie bezpiecznego szablonu portu OT Low-Impact oraz pasywnego wzbogacania zasobów',
        objectives: [
          'Zweryfikować, że `authentication open` utrzymuje ciągłą łączność L2/L3 podczas symulowanej wymiany adresu MAC zapasowego PLC.',
          'Zaobserwować pasywny `Device Sensor` + atrybuty `pxGrid` nadające `SGT` bez wyzwalania `CoA-Port-Bounce`.'
        ],
        steps: [
          'Nałóż `PM_OT_SAFE_OPEN` (`authentication open` + `OT_FAIL_OPEN_TMPL`) na laboratoryjny port `IE3400`/`C9300`.',
          'Podłącz testowy PLC-A, potwierdź `mab Authc Success` oraz `Open Access: ENABLED`, a następnie podmień na niezarejestrowany MAC testowego PLC-B i potwierdź natychmiastową łączność bez blokady Closed-Mode.',
          'Zablokuj wszystkie ISE PSN i sprawdź, że aktywny ruch PLC-A nie traci żadnej ramki, a nowe połączenia przez `AAA_DOWN` trafiają od razu do VLAN 250.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. ise-ot-non8021x-scada-plc-hardening
  // =========================================================================
  regTopic(
    'cisco',
    'ise-ot-non8021x-scada-plc-hardening',
    {
      title: 'Посилення OT-пристроїв без 802.1X (SCADA, ПЛК, HMI, ЧПК): відстеження статичних IP, антиспуфінг MAB і контроль шлюзів',
      designBrief:
        'Захистіть автономні SCADA/ПЛК/ЧПК без підтримки 802.1X, поєднавши відстеження статичних IP через `SISF` ARP/GARP, винятки з `Endpoint Purge`, блокування вільних розеток, статичні привʼязки `IPSG` + `DAI` та мікросегментацію шлюзів TrustSec/NGFW.',
      overview:
        'Понад 85% виробничих OT-активів — ПЛК, контролери ЧПК, шлюзи BMS, маніпулятори та застарілі HMI на Windows Embedded — не мають саплікантів 802.1X і налаштовані зі **статичними IPv4-адресами** без жодного DHCP-трафіку. Оскільки сам по собі MAB перевіряє лише відкритий MAC, надрукований прямо на шильдику корпусу, наївний MAB залишає заводські цехи вразливими до елементарної підміни MAC у вільній розетці. Ба більше, ПЛК зі статичними IP не надсилають пакетів DHCP Option 55/60 — засліплюючи стандартні DHCP-профайлери ISE й наражаючи обладнання на випадкове видалення агресивними правилами `Endpoint Purge`, коли сезонна лінія вимкнена на тижні. Захист OT без 802.1X потребує багаторівневого стека: пасивного профілювання `SISF` + Cyber Vision, винятків `Endpoint Purge`, фізичного блокування портів, статичного `IPSG`/`DAI` та вузьких політик шлюзів `dACL`/`SGT`.',
      keyConcepts: [
        {
          term: 'Профілювання статичних IP OT без DHCP (`SISF` ARP/GARP + `LLDP` + `pxGrid`)',
          detail:
            'Оскільки ПЛК зі статичними IP ніколи не надсилають DHCP Discover/Request, зонди `DHCP` в ISE залишаються порожніми. Увімкнення `device-tracking policy` на Catalyst (`security-level glean` + `tracking enable` для ARP/GARP) навчає комутатор статичної IP-адреси ПЛК і експортує її в RADIUS `Accounting-Interim` (`Framed-IP-Address`), тоді як `LLDP` Device Sensor + Cyber Vision `pxGrid 2.0` забезпечують детерміновану ідентифікацію виробника й моделі.'
        },
        {
          term: 'Винятки ISE `Endpoint Purge` для сезонного та резервного обладнання',
          detail:
            'Типові завдання ISE Endpoint Purge видаляють неактивні записи MAB через 30 днів (`Days Elapsed > 30`). Якщо резервна пакувальна машина або сезонний верстат ЧПК простоюють вимкненими 45 днів під час переналагодження цеху, очищення їхніх MAC із `OT_Verified_PLCs` спричинить негайну відмову при старті. Виключіть статичні OT `Endpoint Identity Groups` (`OT_Verified_PLCs`, `OT_SCADA_HMIs`) з автоматичного очищення за неактивністю.'
        },
        {
          term: 'Заходи проти спуфінгу: вимкнення вільних портів і привʼязка до порту (`Profile-Locked`)',
          detail:
            'Оскільки MAB автентифікує будь-який пристрій, що клонував дозволений MAC, фізично вимикайте кожен незадіяний порт комутатора (`shutdown` + мертвий `switchport access vlan 999`) у заводських шафах, замикайте дверцята шаф і поєднуйте політики ISE MAB із `Calling-Station-Id` + `NAS-IP-Address` + `NAS-Port-Id` (`Port-Locking` через Endpoint Custom Attributes або статичні привʼязки на комутаторі), щоб MAC ПЛК, увімкнений у коридорну розетку, миттєво отримував відмову.'
        },
        {
          term: 'Статичні `IP Source Guard` (`IPSG`) і `DAI` (`arp access-list`) для статичних ПЛК',
          detail:
            'Там, де `DHCP Snooping` не може побудувати динамічні привʼязки для ПЛК зі статичними IP, налаштуйте явні `ip source binding <MAC> vlan <VID> <IP> interface <IF>` (`ip verify source`) у парі з `arp access-list` (`ip arp inspection filter ... vlan ...`) або статичними привʼязками `SISF` — унеможливлюючи підміну IP SCADA Historian чи шлюзу зловмисником зі сторонньої розетки.'
        },
        {
          term: 'Мікросегментація шлюзів (`SGT` / `dACL` + промисловий NGFW)',
          detail:
            'Навіть якщо зловмисник скомпрометує порт камери або HMI, вузьке примусове обмеження `dACL` чи TrustSec `SGACL` обмежує `SGT_PLC` виключно до `SGT_HMI` (`TCP/44818 CIP`, `TCP/502 Modbus`, `TCP/102 S7`) та `SGT_ENG_JUMP`, блокуючи горизонтальний рух `RDP`/`SMB`/`SSH` між цехами та скеровуючи міжзоновий трафік крізь інспекцію NGFW рівня 3.5 IDMZ.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: архітектори OT рівня Principal на зауваження «MAB слабкий, бо MAC підробляється» відповідають **ешелонованими компенсуючими контролями**. Замість надання широкого доступу до підмережі лише за MAB поєднуються чотири незалежні барʼєри: (1) **Фізична та портова привʼязка** (вільні порти вимкнені; MAC ПЛК дозволений ЛИШЕ на призначених `Switch/Port` через кастомний атрибут ISE або статичну привʼязку), (2) **Захист від спуфінгу L2/L3** (статичні привʼязки `IPSG` + `DAI`), (3) **Поведінкове профілювання** (Cyber Vision миттєво сигналізує, якщо MAC ПЛК раптом генерує HTTP/SMB/SSH!) та (4) **Найменші привілеї шлюзів** (`dACL`/`SGACL`, що дозволяють лише порти SCADA/інженерії).',
        'Передумови: задокументуйте таблиці статичних IP/MAC/Switch-Port у NetBox або OT CMDB перед створенням записів `ip source binding` / `arp access-list`; переконайтеся, що `SISF device-tracking` підключено ДО активації IP-залежних `dACL`; виключіть усі OT-групи ідентичностей зі стандартних 30-денних правил `Endpoint Purge`; і перевірте, що `arp access-list` НІКОЛИ не застосовується з прапорцем `static` на змішаних VLAN із DHCP+static без додавання DHCP-оренд до білого списку.',
        'Обмеження платформи: Catalyst 9300 і `IE3400` підтримують `ip source binding` (`IPSG`) та `arp access-list` (`DAI`), проте ручне супроводження тисяч поінтерфейсних привʼязок погано масштабується без автоматизації Ansible/NetBox; крім того, `ip arp inspection filter <acl> vlan <X> static` повністю пропускає перевірку таблиці DHCP Snooping у VLAN `<X>` — завжди опускайте ключове слово `static` на змішаних VLAN, щоб коректно перевірялися і статичні записи ACL, і привʼязки DHCP snooping.',
        'Попередження про операційний ризик: НІКОЛИ не застосовуйте обмежувальний `dACL` або статичну привʼязку `IPSG`/`DAI` до робочого ПЛК під час активного виробництва — одна одруківка в `MAC`, `IP` ПЛК чи IP призначення `HMI server` миттєво зупинить циклічний обмін I/O і покладе завод. Спочатку відпрацьовуйте у режимі `Monitor/Log` (аудит `dACL` / базова лінія Cyber Vision), а впроваджуйте під час планового простою.',
        'Детермінований відкат: тримайте передзмінні конфігурації комутаторів у `flash:pre-ot-sec.cfg`; для миттєвого зняття блокуючих статичних `IPSG`, `DAI` або `dACL` на зупиненому порту ПЛК виконайте `no ip verify source`, приберіть `ip arp inspection filter` або перемкніть OT-профіль ISE назад на `Permit_IP` (`Monitor Mode`) та надішліть `CoA-Reauth` (ніколи не `Port-Bounce`).'
      ],
      cliTitles: [
        'Catalyst IE3400 / C9300: посилений порт ПЛК зі статичним IP (`SISF`, статичні `IPSG`/`DAI` і блокування вільних портів)',
        'Верифікація статичних привʼязок OT, відстеження `SISF` та шлюзових `dACL`/`SGT` + модельований вивід (Simulated Output)'
      ],
      expected:
        'Simulated evidence: `show ip source binding` підтверджує блокування IPSG типу `infinite static` для `001d.9c44.2108 -> 10.80.250.14` на `Gi1/0/6`, тоді як `show access-session` відображає `single-host` MAB авторизацію з привʼязкою `SGT 35 (OT_PLC_CELL)` і `DACL_PLC_CONDUIT`, що пропускає виключно `TCP/44818` до діапазону SCADA/HMI цеху.',
      comparisonTable: {
        title: 'Ешелонований захист OT-пристроїв без 802.1X зі статичними IP',
        headers: ['Вектор загрози', 'Чому наївний MAB не спрацьовує', 'Рівень посиленого контролю'],
        rows: [
          ['Зловмисник вмикає сторонній ноутбук у вільну розетку', 'Незайнятий порт може дозволяти MAB/VLAN', 'Вільні порти в `shutdown` + мертвий `VLAN 999` + замкнені шафи'],
          ['Клонування MAC ПЛК на сторонній пристрій', 'MAB перевіряє лише відкритий MAC', 'Привʼязка ISE `NAS-IP`+`NAS-Port` + тривога протоколів Cyber Vision'],
          ['Підміна IP SCADA Historian або шлюзу', 'MAB не інспектує пакети L3/ARP', '`SISF` + статичний `IPSG` (`ip source binding`) + `DAI` (`arp access-list`)'],
          ['Горизонтальний шифрувальник (`SMB`/`RDP`) у цеху', 'Плаский VLAN дозволяє всіх сусідів L2/L3', 'Вузький `dACL` / TrustSec `SGACL`, що пропускає лише CIP/Modbus до HMI'],
          ['Статичний ПЛК відсутній у DHCP-профілюванні', 'Пакети DHCP Option 55/60 не надсилаються', '`SISF` ARP glean + `LLDP` + Cyber Vision `pxGrid` + виняток Purge']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після додавання `ip arp inspection filter ACL_OT_STATIC_ARP vlan 250 static` для трьох ПЛК зі статичними IP усі операторські HMI на DHCP у VLAN 250 втрачають ARP-звʼязність',
          causes: [
            'Ключове слово `static` наказує Dynamic ARP Inspection відкидати кожен ARP-пакет у VLAN 250, якого немає в `ACL_OT_STATIC_ARP`, повністю ігноруючи таблицю привʼязок DHCP Snooping.'
          ],
          resolution: [
            'Приберіть ключове слово `static` (`ip arp inspection filter ACL_OT_STATIC_ARP vlan 250`), щоб Catalyst DAI спершу перевіряв `ACL_OT_STATIC_ARP`, а далі штатно звертався до бази DHCP Snooping для HMI на DHCP.'
          ]
        },
        {
          symptom:
            'Резервна пакувальна машина, вимкнена на 6 тижнів, не проходить авторизацію MAB `OT_Verified_PLCs` при запуску на виробничу зміну',
          causes: [
            'Глобальна політика `Endpoint Purge Policy` в ISE видалила неактивний MAC-запис після 30 днів нульової активності RADIUS.'
          ],
          resolution: [
            'Відновіть пристрій у групі `OT_Verified_PLCs`, змініть правила `Endpoint Purge` в ISE для виключення груп `OT_*` (умова `Endpoint Identity Group NOT EQUALS OT_Verified_PLCs`) та документуйте MAC резервних OT-пристроїв у CMDB/NetBox.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому стандартне DHCP-профілювання ISE залишає ПЛК і верстати ЧПК зі статичними IP у статусі Unknown, і які сигнали Catalyst та пасивної телеметрії замінюють DHCP?',
          a: 'Контролери зі статичними IP ніколи не надсилають `DHCP Discover` чи теги виробника `Option 55/60`. Заміна DHCP потребує ввімкнення `SISF device-tracking` на Catalyst (`security-level glean`), щоб ARP/GARP розкривав IP ПЛК у RADIUS Accounting, `Device Sensor` для системних описів `LLDP` і пасивного промислового DPI (`Cisco Cyber Vision` через `pxGrid 2.0`), що декодує сигнатури `CIP`/`PROFINET`/`Modbus`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як спроєктувати правила ISE Endpoint Purge Policies так, щоб рідко вмикані резервні промислові контролери чи сезонні стенди не видалялися з груп MAB?',
          a: 'Ніколи не застосовуйте загальне правило `ElapsedDays > 30 -> Purge` до всіх кінцевих точок. Явно виключайте статичні OT Identity Groups (`OT_Verified_PLCs`, `OT_SCADA_HMIs`, `OT_CNC`) із розкладів очищення — або обмежуйте очищення суворо групами `GuestEndpoints`, змінними станціями `Profiled` та рандомізованими MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли SCADA-ПЛК зі статичним IP, автентифікований через MAB, відключають і підміняють інженерним ноутбуком зловмисника, що клонував його MAC, які контролі Catalyst SISF, статичні DAI/IPSG та шлюзи SGT/NGFW обмежують масштаб ураження?',
          a: 'По-перше, `IPSG` (`ip source binding`) і `DAI` (`arp access-list`) заблокують ноутбук при виборі будь-якого іншого IP окрім точного IP ПЛК; по-друге, `DACL_PLC_CONDUIT` / `SGT 35` обмежує трафік виключно до SCADA HMI на промислових портах (`TCP/44818`/`502`), блокуючи інтернет, SSH, SMB і корпоративну мережу; по-третє, Cyber Vision зафіксує аномальні відбитки OS/TLS/HTTP із цього MAC і миттєво сповістить SOC.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому застосування шлюзових правил dACL або TrustSec SGACL (лише ПЛК <-> SCADA HMI) стійкіше проти горизонтального шифрувальника в OT, ніж розміщення всіх заводських активів в одному пласкому VLAN?',
          a: 'У пласкому VLAN один заражений Windows HMI або ноутбук підрядника може сканувати й шифрувати кожен сусідній ПЛК і інженерну станцію напряму на Layer 2 (`SMB`/`RDP`/`DCOM`). Примусові `dACL` або `cts role-based enforcement vlan-list` SGACL блокують несанкціоновані протоколи peer-to-peer прямо на ASIC комутатора — локалізуючи поширення всередині єдиного скомпрометованого вузла.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Застосування статичних `IPSG`/`DAI` та шлюзового `dACL` без порушення роботи змішаних DHCP HMI',
        objectives: [
          'Перевірити, що `ip arp inspection filter` без `static` захищає водночас статичні ПЛК і DHCP HMI.',
          'Спостерігати, як `DACL_PLC_CONDUIT` відкидає горизонтальний SSH/SMB, пропускаючи `TCP/44818` до HMI.'
        ],
        steps: [
          'Налаштуйте `ip source binding` та `ACL_OT_STATIC_ARP` для тестового ПЛК `10.80.250.14` поряд із клієнтом DHCP у VLAN 250.',
          'Перевірте, що `ip arp inspection filter ACL_OT_STATIC_ARP vlan 250` (без `static`) чисто пропускає обидва пристрої; спробуйте підмінити інший IP із порту ПЛК і переконайтеся, що `IPSG` відкидає кадри.',
          'Застосуйте `DACL_PLC_CONDUIT` через ISE MAB і підтвердьте проходження `TCP/44818` до тестового HMI при зростанні лічильників відкидання горизонтального `SMB` (`445`) / `SSH` (`22`).'
        ]
      }
    },
    {
      title: 'Wzmacnianie urządzeń OT bez 802.1X (SCADA, PLC, HMI, CNC): śledzenie statycznych IP, ochrona przed spoofingiem MAB oraz egzekwowanie kanałów',
      designBrief:
        'Zabezpiecz bezgłowe urządzenia SCADA/PLC/CNC nieobsługujące 802.1X poprzez połączenie śledzenia statycznych IP w `SISF` ARP/GARP, wyłączeń w `Endpoint Purge`, blokady nieużywanych gniazd, statycznych wpisów `IPSG` + `DAI` oraz mikrosegmentacji kanałów w TrustSec/NGFW.',
      overview:
        'Ponad 85% zasobów OT w przemyśle — sterowniki PLC, kontrolery CNC, bramki BMS, ramiona robotów i starsze panele HMI oparte na Windows Embedded — nie posiada suplikantów 802.1X i korzysta ze **statycznych adresów IPv4** bez żadnego ruchu DHCP. Ponieważ sam MAB weryfikuje jedynie jawny adres MAC nadrukowany wprost na tabliczce znamionowej obudowy, naiwny MAB wystawia hale fabryczne na banalny spoofing MAC na zapasowych gniazdach ściennych. Co więcej, statyczne PLC nigdy nie wysyłają pakietów DHCP Option 55/60 — oślepiając domyślne sondy DHCP w ISE i narażając sezonowo wyłączane maszyny na przypadkowe skasowanie przez agresywne reguły `Endpoint Purge`. Wzmacnianie OT bez 802.1X wymaga wielowarstwowego stosu: pasywnego profilowania `SISF` + Cyber Vision, wykluczeń w `Endpoint Purge`, fizycznej blokady portów, statycznego `IPSG`/`DAI` oraz wąskich reguł kanałów `dACL`/`SGT`.',
      keyConcepts: [
        {
          term: 'Profilowanie statycznych IP OT bez DHCP (`SISF` ARP/GARP + `LLDP` + `pxGrid`)',
          detail:
            'Ponieważ statyczne PLC nigdy nie wysyłają pakietów DHCP Discover/Request, sondy `DHCP` w ISE pozostają puste. Włączenie `device-tracking policy` na Catalyst (`security-level glean` + `tracking enable` dla ARP/GARP) uczy przełącznik statycznego IP sterownika i eksportuje go w RADIUS `Accounting-Interim` (`Framed-IP-Address`), podczas gdy `LLDP` Device Sensor + Cyber Vision `pxGrid 2.0` dostarczają deterministyczną identyfikację producenta i modelu.'
        },
        {
          term: 'Wyłączenia w ISE `Endpoint Purge` dla maszyn sezonowych i rezerwowych',
          detail:
            'Domyślne zadania ISE Endpoint Purge kasują nieaktywne wpisy MAB po 30 dniach (`Days Elapsed > 30`). Jeśli rezerwowa maszyna pakująca lub sezonowe CNC stoją wyłączone przez 45 dni w trakcie przezbrajania linii, usunięcie ich adresów MAC z `OT_Verified_PLCs` powoduje natychmiastową awarię przy starcie. Wyklucz statyczne grupy `Endpoint Identity Groups` OT (`OT_Verified_PLCs`, `OT_SCADA_HMIs`) z automatycznego usuwania po okresie bezczynności.'
        },
        {
          term: 'Kontrola anty-spoofingowa: wyłączanie nieużywanych portów i mapowanie portów `Profile-Locked`',
          detail:
            'Ponieważ MAB uwierzytelnia każde urządzenie klonujące poprawny MAC, fizycznie wyłącz każdy nieużywany port przełącznika (`shutdown` + martwy `switchport access vlan 999`) w szafach zakładowych, zamykaj drzwi szaf na klucz i łącz polityki ISE MAB z `Calling-Station-Id` + `NAS-IP-Address` + `NAS-Port-Id` (`Port-Locking` przez Endpoint Custom Attributes lub statyczne powiązania na przełączniku), aby MAC sterownika PLC wpięty w gniazdo na korytarzu został natychmiast odrzucony.'
        },
        {
          term: 'Statyczny `IP Source Guard` (`IPSG`) i statyczny `DAI` (`arp access-list`) dla statycznych PLC',
          detail:
            'Tam, gdzie `DHCP Snooping` nie zbuduje dynamicznych wiązań dla statycznych PLC, skonfiguruj jawne `ip source binding <MAC> vlan <VID> <IP> interface <IF>` (`ip verify source`) w parze z `arp access-list` (`ip arp inspection filter ... vlan ...`) lub statycznymi wpisami `SISF` — uniemożliwiając atakującemu z przejętego gniazda podszycie się pod IP serwera SCADA Historian lub bramy domyślnej.'
        },
        {
          term: 'Mikrosegmentacja kanałów (`SGT` / `dACL` + przemysłowy NGFW)',
          detail:
            'Nawet jeśli napastnik skompromituje port kamery lub HMI, wąskie reguły `dACL` lub TrustSec `SGACL` ograniczają `SGT_PLC` ściśle do `SGT_HMI` (`TCP/44818 CIP`, `TCP/502 Modbus`, `TCP/102 S7`) oraz `SGT_ENG_JUMP`, blokując ruch boczny `RDP`/`SMB`/`SSH` między komórkami i wymuszając inspekcję ruchu międzystrefowego przez NGFW w Purdue Poziomie 3.5 IDMZ.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: architekci OT klasy Principal na zarzut „MAB jest słaby, bo adres MAC można podrobić” odpowiadają **warstwowymi mechanizmami kompensującymi**. Zamiast zezwalać samym MAB na szeroki dostęp do podsieci, łączą cztery niezależne bramki: (1) **Wiązanie fizyczne i portowe** (nieużywane porty wyłączone; MAC sterownika dozwolony TYLKO na przydzielonym `Switch/Port` przez niestandardowy atrybut ISE lub wiązanie statyczne), (2) **Obrona przed spoofingiem L2/L3** (statyczne wpisy `IPSG` + `DAI`), (3) **Profilowanie behawioralne** (Cyber Vision alarmuje natychmiast, gdy MAC sterownika nagle nadaje HTTP/SMB/SSH!) oraz (4) **Kanały najmniejszych uprawnień** (`dACL`/`SGACL` przepuszczające wyłącznie porty SCADA/inżynierskie).',
        'Warunki wstępne: udokumentuj tabele statycznych par IP/MAC/Switch-Port w NetBox lub OT CMDB przed utworzeniem wpisów `ip source binding` / `arp access-list`; upewnij się, że `SISF device-tracking` jest przypięty PRZED aktywacją zależnych od IP `dACL`; wyklucz wszystkie grupy tożsamości OT z domyślnych 30-dniowych reguł `Endpoint Purge`; i zweryfikuj, że `arp access-list` NIGDY nie jest nakładany z flagą `static` na mieszanych sieciach VLAN DHCP+static bez ujęcia dzierżaw DHCP.',
        'Ograniczenia platformy: Catalyst 9300 oraz `IE3400` wspierają `ip source binding` (`IPSG`) i `arp access-list` (`DAI`), jednak ręczne utrzymywanie tysięcy per-portowych wpisów CLI słabo się skaluje bez automatyzacji Ansible/NetBox; ponadto `ip arp inspection filter <acl> vlan <X> static` całkowicie pomija sprawdzanie tabeli DHCP Snooping w VLAN `<X>` — zawsze pomijaj słowo `static` na mieszanych VLAN, aby poprawnie weryfikować zarówno statyczne wpisy ACL, jak i wpisy DHCP snooping.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie nakładaj restrykcyjnego `dACL` ani statycznego wiązania `IPSG`/`DAI` na działający produkcyjnie PLC podczas aktywnej zmiany — jedna literówka w `MAC`, `IP` sterownika lub adresie `HMI server` natychmiast zrywa cykliczną wymianę I/O i zatrzymuje fabrykę. Najpierw wdróż tryb `Monitor/Log` (audyt `dACL` / linia bazowa Cyber Vision), a egzekwowanie uruchom podczas planowanego przestoju.',
        'Deterministyczny rollback: przechowuj konfiguracje przełączników sprzed zmiany w `flash:pre-ot-sec.cfg`; aby błyskawicznie cofnąć blokujący statyczny `IPSG`, `DAI` lub `dACL` na zatrzymanym porcie PLC, wykonaj `no ip verify source`, usuń `ip arp inspection filter` albo przełącz profil ISE OT z powrotem na `Permit_IP` (`Monitor Mode`) i wyślij `CoA-Reauth` (nigdy `Port-Bounce`).'
      ],
      cliTitles: [
        'Catalyst IE3400 / C9300: wzmocniony port PLC ze statycznym IP (`SISF`, statyczne `IPSG`/`DAI` i blokada nieużywanych portów)',
        'Weryfikacja statycznych wiązań OT, śledzenia `SISF` i kanałów `dACL`/`SGT` + symulowany wynik (Simulated Output)'
      ],
      expected:
        'Simulated evidence: `show ip source binding` potwierdza blokadę IPSG `infinite static` dla `001d.9c44.2108 -> 10.80.250.14` na `Gi1/0/6`, podczas gdy `show access-session` wykazuje autoryzację `single-host` MAB wiążącą `SGT 35 (OT_PLC_CELL)` oraz `DACL_PLC_CONDUIT` dopuszczający wyłącznie `TCP/44818` do zakresu SCADA/HMI komórki.',
      comparisonTable: {
        title: 'Wielowarstwowa obrona w głąb dla statycznych urządzeń OT bez 802.1X',
        headers: ['Wektor zagrożenia', 'Dlaczego naiwny MAB zawodzi', 'Warstwowa kontrola wzmacniająca'],
        rows: [
          ['Atakujący podłącza obcy laptop do wolnego gniazda', 'Nieużywany port może zezwalać na MAB/VLAN', 'Nieużywane porty w `shutdown` + martwy `VLAN 999` + zamknięte szafy'],
          ['Sklonowanie MAC z PLC na obce urządzenie', 'MAB sprawdza jedynie jawny adres MAC', 'Blokada lokalizacji ISE `NAS-IP`+`NAS-Port` + alert protokołowy Cyber Vision'],
          ['Podszycie się pod IP SCADA Historian lub bramy', 'MAB nie analizuje pakietów L3/ARP', '`SISF` + statyczny `IPSG` (`ip source binding`) + `DAI` (`arp access-list`)'],
          ['Ransomware boczny (`SMB`/`RDP`) w komórce', 'Płaski VLAN dopuszcza wszystkich sąsiadów L2/L3', 'Wąski `dACL` / TrustSec `SGACL` przepuszczający tylko CIP/Modbus do HMI'],
          ['Statyczny PLC niewidoczny w profilowaniu DHCP', 'Brak pakietów DHCP Option 55/60', '`SISF` ARP glean + `LLDP` + Cyber Vision `pxGrid` + wyłączenie z Purge']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po dodaniu `ip arp inspection filter ACL_OT_STATIC_ARP vlan 250 static` dla trzech statycznych PLC wszystkie operatorskie panele HMI korzystające z DHCP w VLAN 250 tracą łączność ARP',
          causes: [
            'Słowo kluczowe `static` nakazuje Dynamic ARP Inspection odrzucać każdy pakiet ARP w VLAN 250 niewymieniony w `ACL_OT_STATIC_ARP`, całkowicie omijając tabelę wiązań DHCP Snooping.'
          ],
          resolution: [
            'Usuń słowo kluczowe `static` (`ip arp inspection filter ACL_OT_STATIC_ARP vlan 250`), aby Catalyst DAI sprawdzał najpierw `ACL_OT_STATIC_ARP`, a następnie płynnie sięgał do bazy DHCP Snooping dla paneli HMI na DHCP.'
          ]
        },
        {
          symptom:
            'Rezerwowa maszyna pakująca wyłączona na 6 tygodni nie przechodzi autoryzacji MAB `OT_Verified_PLCs` po ponownym włączeniu do cyklu produkcyjnego',
          causes: [
            'Globalna reguła `Endpoint Purge Policy` w ISE usunęła nieaktywny wpis MAC po 30 dniach zerowej aktywności RADIUS.'
          ],
          resolution: [
            'Przywróć urządzenie do `OT_Verified_PLCs`, zmodyfikuj reguły `Endpoint Purge` w ISE tak, aby wykluczały grupy tożsamości `OT_*` (warunek `Endpoint Identity Group NOT EQUALS OT_Verified_PLCs`), i dokumentuj adresy MAC rezerwowego sprzętu OT w CMDB/NetBox.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego standardowe profilowanie sondami DHCP w ISE pozostawia sterowniki PLC i maszyny CNC o statycznych IP jako Unknown i jakie sygnały Catalyst oraz telemetrii pasywnej zastępują DHCP?',
          a: 'Sterowniki ze statycznym IP nigdy nie wysyłają `DHCP Discover` ani tagów producenta `Option 55/60`. Zastąpienie DHCP wymaga włączenia na Catalyst `SISF device-tracking` (`security-level glean`), aby ARP/GARP ujawnił IP sterownika w RADIUS Accounting, użycia `Device Sensor` dla opisów systemowych `LLDP` oraz pasywnego przemysłowego DPI (`Cisco Cyber Vision` przez `pxGrid 2.0`) dekodującego sygnatury `CIP`/`PROFINET`/`Modbus`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zaprojektować zasady ISE Endpoint Purge Policies, aby rzadko uruchamiane zapasowe sterowniki przemysłowe lub sezonowe stanowiska testowe nie znikały z grup tożsamości MAB?',
          a: 'Nigdy nie stosuj ślepej reguły `ElapsedDays > 30 -> Purge` dla wszystkich endpointów. Jawnie wyklucz statyczne grupy OT Identity Groups (`OT_Verified_PLCs`, `OT_SCADA_HMIs`, `OT_CNC`) z harmonogramów czyszczenia — albo ogranicz czyszczenie wyłącznie do `GuestEndpoints`, zmiennych stacji `Profiled` i losowych adresów MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy sterownik SCADA PLC ze statycznym IP uwierzytelniany przez MAB zostanie odpięty i zastąpiony wrogim laptopem inżynierskim podszywającym się pod jego MAC, które mechanizmy Catalyst SISF, statycznego DAI/IPSG oraz kanałów SGT/NGFW ograniczają pole rażenia?',
          a: 'Po pierwsze, `IPSG` (`ip source binding`) i `DAI` (`arp access-list`) zablokują laptopa przy próbie użycia jakiegokolwiek IP innego niż dokładny adres PLC; po drugie, `DACL_PLC_CONDUIT` / `SGT 35` ogranicza ruch wyłącznie do SCADA HMI na portach przemysłowych (`TCP/44818`/`502`), blokując Internet, SSH, SMB i sieć biurową; po trzecie, Cyber Vision wykryje anomalne odciski OS/TLS/HTTP z tego MAC i natychmiast zaalarmuje SOC.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego egzekwowanie reguł kanałowych dACL lub TrustSec SGACL (wyłącznie PLC <-> SCADA HMI) jest bardziej odporne na boczny ransomware w OT niż umieszczenie wszystkich zasobów zakładu w jednym płaskim VLAN?',
          a: 'W płaskim VLAN jeden zainfekowany Windows HMI lub laptop podwykonawcy może skanować i szyfrować każdy sąsiedni PLC i stację inżynierską bezpośrednio w Layer 2 (`SMB`/`RDP`/`DCOM`). Wdrożenie `dACL` lub `cts role-based enforcement vlan-list` SGACL blokuje nieuprawnione protokoły peer-to-peer bezpośrednio na układzie ASIC przełącznika — zamykając rozprzestrzenianie wewnątrz jednego skompromitowanego urządzenia.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Egzekwowanie statycznych `IPSG`/`DAI` i kanałowego `dACL` bez zakłócania mieszanych HMI na DHCP',
        objectives: [
          'Zweryfikować, że `ip arp inspection filter` bez `static` chroni jednocześnie statyczne PLC i HMI na DHCP.',
          'Zaobserwować, jak `DACL_PLC_CONDUIT` odrzuca ruch boczny SSH/SMB, przepuszczając `TCP/44818` do HMI.'
        ],
        steps: [
          'Skonfiguruj `ip source binding` oraz `ACL_OT_STATIC_ARP` dla testowego PLC `10.80.250.14` obok klienta DHCP w VLAN 250.',
          'Zweryfikuj, że `ip arp inspection filter ACL_OT_STATIC_ARP vlan 250` (z pominięciem `static`) przepuszcza oba urządzenia poprawnie; przetestuj spoofing innego IP z portu PLC i potwierdź odrzucanie ramek przez `IPSG`.',
          'Nałóż `DACL_PLC_CONDUIT` przez ISE MAB i potwierdź, że ruch `TCP/44818` do testowego HMI przechodzi, podczas gdy liczniki odrzuceń bocznego `SMB` (`445`) / `SSH` (`22`) rosną.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. ise-port-security-vs-8021x-mab
  // =========================================================================
  regTopic(
    'cisco',
    'ise-port-security-vs-8021x-mab',
    {
      title: 'Port-Security комутатора проти IBNS 2.0 802.1X/MAB: обмеження співіснування, конфлікти Host-Mode і матриця вибору для портів доступу',
      designBrief:
        'Усуньте конфлікти блокування портів на Catalyst 9300, розуміючи апаратні та CLI-обмеження IOS-XE між `switchport port-security` і динамічними `802.1X`/`MAB`, порівнюючи режими хостів IBNS 2.0 (`single-host`, `multi-domain`, `multi-auth`, `multi-host`) і точно добираючи конфігурацію для кожного класу портів.',
      overview:
        'Інженери, які переводять кампуси із застарілого посилення Layer-2 на Cisco ISE, часто намагаються накласти `switchport port-security` поверх портів IBNS 2.0 `802.1X`/`MAB` (`access-session`), що викликає відмови CLI IOS-XE, хаотичні блокування MAC-таблиць або тихі поломки Voice VLAN. У Catalyst 9000 IOS-XE **IBNS 2.0 (`access-session host-mode`) уже реалізує допуск за кожним MAC, ліміти кількості хостів і реакцію на порушення** — тож дублюючий `port-security` конфліктує щоразу, коли активні динамічні VLAN, `multi-auth` або `authentication open`. Розуміння того, коли режими хостів IBNS 2.0 замінюють `port-security`, як `multi-domain` захищає робочі місця «Телефон + ПК» від некерованих міні-комутаторів і коли автономний `port-security` (`violation restrict` + `aging`) досі доречний в ізольованих шафах, рятує від болісних простоїв робочих місць.',
      keyConcepts: [
        {
          term: 'Конфлікт співіснування в IOS-XE (`port-security` проти динамічних `802.1X`/`MAB`)',
          detail:
            'Catalyst 9000 IOS-XE обмежує поєднання `switchport port-security` із динамічними функціями IBNS 2.0: динамічне призначення RADIUS VLAN, `authentication open` (Monitor/Low-Impact) і `multi-auth` / `multi-domain` конфліктують з обліком MAC у `port-security` або прямо відхиляються парсером IOS-XE (`%Port-security cannot be configured with 802.1X/MAB dynamic mode`). Спроба поєднати обидва механізми призводить до зависання старих sticky MAC після відключення користувача або блокування штатних переміщень IP-телефона й ПК.'
        },
        {
          term: 'Режими хостів IBNS 2.0 (`single-host`, `multi-domain`, `multi-auth`, `multi-host`)',
          detail:
            '`single-host` допускає суворо 1 MAC сумарно (`принтер`/`ПЛК`). `multi-domain` допускає суворо 1 MAC у домені `VOICE` + 1 MAC у домені `DATA` (ідеально для робочих столів «VoIP-телефон + ПК» — блокує міні-комутатори). `multi-auth` автентифікує кілька окремих MAC у `DATA` (`гіпервізори`/`VMware`/`багатохостові хаби`) плюс 1 `VOICE` MAC. `multi-host` (АНТИПАТЕРН) автентифікує ПЕРШИЙ MAC і мовчки пропускає будь-які наступні сторонні пристрої без автентифікації.'
        },
        {
          term: 'Поведінка міні-комутаторів і каскадів у режимі `multi-domain` проти `multi-auth`',
          detail:
            'На порту `multi-domain` (`access-session host-mode multi-domain`), якщо працівник підключає 5-портовий настільний міні-комутатор за своїм IP-телефоном і вмикає два ноутбуки, 1-й ноутбук автентифікується у `DATA`, а 2-й провокує **порушення безпеки** (`restrict` / `replace` / `shutdown` через дію порушення `access-session`), не допускаючи несанкціоновані пристрої без потреби в `port-security`.'
        },
        {
          term: 'Коли автономний `switchport port-security` лишається кращим рішенням',
          detail:
            'В ізольованих військових/OT-анклавах або віддалених шафах без ЖОДНОЇ звʼязності з RADIUS/ISE (де `802.1X`/`MAB` не можуть працювати), `switchport port-security` із `maximum 2` (1 Data + 1 Voice), `aging time 15 type inactivity`, `violation restrict` (ніколи `protect` — немає трапів Syslog/SNMP — і рідко `shutdown` на VoIP-столах) та `sticky` (лише для статичного закріпленого обладнання, НІКОЛИ для гарячих робочих місць) забезпечує легковагове L2-обмеження MAC.'
        },
        {
          term: 'Зміна MAC на док-станціях і hot-desk (`violation replace` проти `restrict`)',
          detail:
            'Працівники, які відключають ноутбук A й миттєво підключають ноутбук B через інший USB-C хаб до очищення CAM/сесії, можуть спровокувати короткочасне порушення `single-host`. Використання IBNS 2.0 `access-session` (`multi-domain` + `violation replace` або `restrict` зі швидким очищенням по link-down) дозволяє уникнути стійких заявок у helpdesk через `err-disabled`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: інженери рівня Principal формулюють чітке правило: **Використовуйте IBNS 2.0 `access-session` на всіх керованих NAC комутаторах; залишайте `switchport port-security` суворо для портів без NAC / в ізольованих мережах.** Чому? IBNS 2.0 нативно керує лімітами MAC (`single-host`, `multi-domain`, `multi-auth`), розділенням доменів (`DATA` проти `VOICE`), динамічними `dACL`/`SGT` та обробкою порушень — уникаючи конфліктів sticky-CAM `port-security` у Monitor Mode, динамічних VLAN та змінних робочих місцях.',
        'Передумови: перед увімкненням `multi-domain` у корпоративних кабінетах переконайтеся, що IP-телефони чисто узгоджують `Voice VLAN` через CDP/LLDP-MED, щоб телефон потрапив у домен `VOICE`, а не зайняв єдиний слот `DATA`; перевірте, що порти VM/док-станцій, яким потрібно >1 DATA MAC, використовують `multi-auth` з обмеженням `max-hosts` (наприклад, `4`); проведіть аудит наявних конфігурацій для видалення залишкових рядків `switchport port-security` перед накочуванням шаблонів IBNS 2.0.',
        'Обмеження платформи: Catalyst 9300/9200 підтримує до 32+ автентифікованих сесій на порт у режимі `multi-auth` (в межах загального ліміту сесій/TCAM комутатора ~2K–32K залежно від платформи/ліцензії). Памʼятайте, що `port-security aging type inactivity` потребує припинення юнікаст-трафіку для застарівання, а записи `sticky`, збережені через `write memory`, назавжди привʼязують hot-desk порт до вчорашнього ноутбука.',
        'Попередження про операційний ризик: НІКОЛИ не розгортайте `access-session host-mode multi-host` у продуктивному середовищі. У режимі `multi-host` варто одному IP-телефону чи принтеру пройти MAB, як БУДЬ-ЯКИЙ зловмисник, що підключиться за цим портом або поставить розгалужувач, повністю обходить `802.1X` і `MAB`, оскільки комутатор припиняє перевіряти наступні MAC-адреси на інтерфейсі.',
        'Детермінований відкат: якщо порт видає `%PM-4-ERR_DISABLE: psecure-violation` або відхиляє `authentication open` в IBNS 2.0 через залишковий `port-security`, очистьте `no switchport port-security` (та `no switchport port-security mac-address sticky ...`), виконайте `shutdown`/`no shutdown` при `err-disabled` і підтвердьте чистий допуск у `show access-session interface <if> details`.'
      ],
      cliTitles: [
        'Варіант A (порт робочого місця з IBNS 2.0 NAC) проти Варіанту B (ізольований Port-Security без NAC)',
        'Перевірка співіснування Host-Mode та Port-Security + модельований вивід (Simulated Output)'
      ],
      expected:
        'Simulated evidence: `show access-session` на `Gi1/0/10` підтверджує, що `multi-domain` незалежно допускає `VOICE` (`001b.54aa.1001`, VLAN 210) і `DATA` (`a4bb.6d22.9004`, VLAN 110, SGT 10), блокуючи зайві MAC за міні-комутатором без `port-security`; `Gi1/0/22` демонструє автономний `Port-Security` (`Restrict`, `15m Inactivity`) для шаф без NAC.',
      comparisonTable: {
        title: 'Матриця вибору режиму допуску MAC на портах доступу (`Port-Security` проти IBNS 2.0)',
        headers: ['Профіль порту / сценарій', 'Рекомендований режим', 'Ключове налаштування', 'Обґрунтування вибору'],
        rows: [
          ['Корпоративний стіл (Телефон + 1 ПК)', 'IBNS 2.0 `multi-domain`', '`1 VOICE + 1 DATA` (`closed`)', 'Ізолює Телефон/ПК та блокує міні-комутатори'],
          ['Одиночний ПЛК / Принтер без користувача (NAC)', 'IBNS 2.0 `single-host`', '`1 MAC` сумарно (`MAB`)', 'Найчистіший допуск 1:1 із SGT/dACL від ISE'],
          ['Гіпервізор / багатохостовий хаб (NAC)', 'IBNS 2.0 `multi-auth`', 'Кілька `DATA` MAC, кожен автентифікований', 'Кожна VM/пристрій отримує окремий dACL/SGT'],
          ['Ізольована шафа (нуль ISE)', '`switchport port-security`', '`maximum 2`, `aging 15`, `restrict`', 'L2-захист без інфраструктури RADIUS'],
          ['БУДЬ-ЯКИЙ продуктивний порт (`multi-host`)', 'НІКОЛИ НЕ ВЖИВАТИ', 'Пропускає перевірку після 1-го MAC', 'Критична вразливість неавтентифікованого підключення']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Налаштування `dot1x` / `access-session` на наявному порту Catalyst 9300 завершується помилкою `%Port-security is enabled on the interface` або блокує користувачів після заміни док-станції',
          causes: [
            'На порту залишилися застарілий `switchport port-security` (та збережені записи `sticky` MAC) поряд із новим динамічним шаблоном IBNS 2.0.'
          ],
          resolution: [
            'Видаліть `switchport port-security` та всі рядки `switchport port-security mac-address sticky` з усіх керованих NAC інтерфейсів перед застосуванням шаблонів IBNS 2.0 `multi-domain` / `single-host`.'
          ]
        },
        {
          symptom:
            'На порту `multi-domain` підключений IP-телефон Cisco працює, проте підʼєднаний за телефоном корпоративний ноутбук не отримує доступу',
          causes: [
            'На порту не спрацював CDP/LLDP (або була відсутня `switchport voice vlan`), через що телефон потрапив у домен `DATA` замість `VOICE` і зайняв єдиний слот `DATA`.'
          ],
          resolution: [
            'Перевірте `lldp run` і `cdp enable` глобально та на інтерфейсі, перевірте наявність `switchport voice vlan 210` і підтвердьте, що `show access-session` показує телефон у `Domain: VOICE`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco рекомендує використовувати режими хостів IBNS 2.0 (single-host, multi-domain, multi-auth) замість поєднання switchport port-security з динамічним призначенням VLAN 802.1X/MAB на портах Catalyst 9300?',
          a: 'IOS-XE забороняє або провокує конфлікти при поєднанні `port-security` з динамічними RADIUS VLAN, `authentication open` і обліком `multi-domain`/`multi-auth`. Режими хостів IBNS 2.0 вже відстежують ліміти за кожним MAC, розмежовують `DATA` і `VOICE` та обробляють порушення в межах єдиного автомата станів `access-session`.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте multi-host, multi-domain і multi-auth в IBNS 2.0 — яка вразливість безпеки виникає негайно, якщо інженер обере multi-host для офісного кабінету з VoIP-телефоном і ПК?',
          a: '`multi-host` автентифікує лише ПЕРШИЙ MAC на порту та далі пропускає необмежену кількість неавтентифікованих MAC — тож щойно IP-телефон пройде MAB, будь-хто зможе підключити за телефоном некерований комутатор або сторонній ноутбук без жодних перевірок 802.1X/MAB. `multi-domain` обмежує 1 `VOICE` + 1 `DATA` MAC, а `multi-auth` примушує кожен додатковий `DATA` MAC автентифікуватися окремо.',
          difficulty: 'Senior'
        },
        {
          q: 'За яких конкретних корпоративних або OT-умов архітектор має розгортати класичний switchport port-security (violation restrict + inactivity aging) замість ISE MAB?',
          a: 'Використовуйте `switchport port-security` в ізольованих промислових анклавах, віддалених постах охорони або на лабораторних стендах без жодної L3-звʼязності до RADIUS/ISE (де `AAA` фізично не може працювати), поєднуючи `violation restrict` (syslog/SNMP-сповіщення без переведення поточного трафіку в err-disable) та старіння `inactivity` для чистої ротації змін.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається на порту IBNS 2.0 multi-domain, коли працівник підключає некерований 5-портовий настільний міні-комутатор за своїм робочим IP-телефоном?',
          a: 'IP-телефон займає єдиний слот домену `VOICE`, а перший ноутбук — єдиний слот домену `DATA`. Коли до міні-комутатора підключається другий ноутбук, IOS-XE блокує його MAC як порушення `multi-domain` (`restrict`/`replace` залежно від політики), залишаючи IP-телефон і перший ноутбук у роботі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ізоляції Voice+Data у `multi-domain` та усунення конфліктів `port-security`',
        objectives: [
          'Переконатися, що `multi-domain` пропускає один `VOICE` MAC + один `DATA` MAC і відхиляє другий `DATA` MAC.',
          'Спостерігати поведінку IOS-XE при конфлікті застарілого `port-security` з динамічними режимами IBNS 2.0.'
        ],
        steps: [
          'Застосуйте `access-session host-mode multi-domain` із `switchport voice vlan 210` на `Gi1/0/10` і підтвердьте чисту авторизацію Телефона + ПК у `show access-session details`.',
          'Зімітуйте появу 2-го `DATA` MAC за тестовим портом і переконайтеся, що IOS-XE блокує зайвий MAC без переведення VoIP-телефона в err-disable.',
          'Протестуйте автономний порт `port-security` без NAC (`violation restrict`, `aging 15 inactivity`) на `Gi1/0/22` і перевірте зростання `Security Violation Count` при інʼєкції несанкціонованого MAC.'
        ]
      }
    },
    {
      title: 'Port-Security przełącznika kontra IBNS 2.0 802.1X/MAB: limity współistnienia, konflikty Host-Mode i macierz wyboru dla portów dostępowych',
      designBrief:
        'Wyeliminuj konflikty blokowania portów na Catalyst 9300, rozumiejąc ograniczenia sprzętowe i CLI IOS-XE między `switchport port-security` a dynamicznym `802.1X`/`MAB`, porównując tryby hostów IBNS 2.0 (`single-host`, `multi-domain`, `multi-auth`, `multi-host`) i precyzyjnie dobierając tryb do klasy portu.',
      overview:
        'Inżynierowie przechodzący w kampusach ze starszego wzmacniania Layer-2 na Cisco ISE często próbują nakładać `switchport port-security` na porty IBNS 2.0 `802.1X`/`MAB` (`access-session`), co wywołuje błędy CLI IOS-XE, nieprzewidywalne blokady tablicy MAC lub ciche awarie Voice VLAN. Na przełącznikach Catalyst 9000 IOS-XE **IBNS 2.0 (`access-session host-mode`) natywnie realizuje dopuszczanie per MAC, limity liczby hostów oraz reakcje na naruszenia** — dlatego nadmiarowe `port-security` wchodzi w konflikt zawsze, gdy działają dynamiczne VLAN, `multi-auth` lub `authentication open`. Wiedza, kiedy tryby hostów IBNS 2.0 zastępują `port-security`, jak `multi-domain` chroni biurka Telefon + PC przed niezarządzanymi mini-switchami oraz kiedy autonomiczny `port-security` (`violation restrict` + `aging`) wciąż sprawdza się w izolowanych szafach, oszczędza bolesnych przestojów stanowisk.',
      keyConcepts: [
        {
          term: 'Konflikt współistnienia w IOS-XE (`port-security` kontra dynamiczne `802.1X`/`MAB`)',
          detail:
            'Catalyst 9000 IOS-XE ogranicza łączenie `switchport port-security` z funkcjami dynamicznymi IBNS 2.0: dynamiczne przydzielanie VLAN przez RADIUS, `authentication open` (Monitor/Low-Impact) oraz `multi-auth` / `multi-domain` kolidują z rozliczaniem MAC w `port-security` lub są wprost odrzucane przez parser IOS-XE (`%Port-security cannot be configured with 802.1X/MAB dynamic mode`). Próba utrzymania obu naraz powoduje przetrwanie starych wpisów sticky MAC po odpięciu użytkownika albo blokuje prawidłowe przenoszenie zestawu telefon IP + PC.'
        },
        {
          term: 'Tryby hostów IBNS 2.0 (`single-host`, `multi-domain`, `multi-auth`, `multi-host`)',
          detail:
            '`single-host` dopuszcza ściśle 1 MAC łącznie (`drukarka`/`PLC`). `multi-domain` dopuszcza ściśle 1 MAC w domenie `VOICE` + 1 MAC w domenie `DATA` (idealny dla biurek Telefon VoIP + PC — blokuje mini-switche!). `multi-auth` uwierzytelnia wiele pojedynczych adresów MAC w `DATA` (`hypervisory`/`VMware`/`wielostanowiskowe huby`) plus 1 MAC `VOICE`. `multi-host` (ANTYWZORZEC!) uwierzytelnia PIERWSZY MAC i po cichu przepuszcza każde kolejne obce urządzenie bez uwierzytelniania.'
        },
        {
          term: 'Zachowanie mini-switchy i połączeń szeregowych w `multi-domain` kontra `multi-auth`',
          detail:
            'Na porcie `multi-domain` (`access-session host-mode multi-domain`), jeśli pracownik podepnie 5-portowy biurkowy mini-switch za telefonem IP i włączy dwa laptopy, pierwszy laptop uwierzytelni się w `DATA`, natomiast drugi wywoła **naruszenie bezpieczeństwa** (`restrict` / `replace` / `shutdown` przez akcję naruszenia `access-session`), blokując nieuprawnione urządzenia bez użycia `port-security`.'
        },
        {
          term: 'Kiedy autonomiczny `switchport port-security` pozostaje lepszym wyborem',
          detail:
            'W odseparowanych enklawach wojskowych/OT lub mikroszafach bez ŻADNEJ łączności z RADIUS/ISE (gdzie `802.1X`/`MAB` nie mogą działać), `switchport port-security` z `maximum 2` (1 Data + 1 Voice), `aging time 15 type inactivity`, `violation restrict` (nigdy `protect` — brak pułapek Syslog/SNMP — i rzadko `shutdown` na biurkach VoIP) oraz `sticky` (wyłącznie dla nieruchomych maszyn stacjonarnych, NIGDY dla hot-desków) zapewnia lekkie ograniczenie MAC w warstwie L2.'
        },
        {
          term: 'Rotacja MAC w stacjach dokujących i hot-desk (`violation replace` kontra `restrict`)',
          detail:
            'Pracownicy odłączający laptopa A i natychmiast podłączający laptopa B przez inny hub USB-C przed wygaśnięciem CAM/sesji potrafią wywołać krótkie naruszenie `single-host`. Zastosowanie IBNS 2.0 `access-session` (`multi-domain` + `violation replace` lub `restrict` z szybkim czyszczeniem przy link-down) zapobiega stałym zgłoszeniom helpdesk o stanach `err-disabled`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: inżynierowie Principal formułują prostą zasadę: **Stosuj IBNS 2.0 `access-session` na wszystkich przełącznikach zarządzanych przez NAC; rezerwuj `switchport port-security` wyłącznie dla portów bez NAC / w sieciach izolowanych.** Dlaczego? IBNS 2.0 natywnie realizuje limity MAC (`single-host`, `multi-domain`, `multi-auth`), separację domen (`DATA` vs `VOICE`), dynamiczne `dACL`/`SGT` i obsługę naruszeń w jednym mechanizmie — unikając konfliktów sticky-CAM `port-security` przy Monitor Mode, dynamicznych VLAN i rotacji stanowisk.',
        'Warunki wstępne: przed włączeniem `multi-domain` w boksach biurowych potwierdź, że telefony IP czysto negocjują `Voice VLAN` przez CDP/LLDP-MED, aby trafiały do domeny `VOICE` zamiast zajmować jedyne miejsce `DATA`; upewnij się, że porty dla VM/stacji dokujących potrzebujące >1 DATA MAC używają `multi-auth` z limitem `max-hosts` (np. `4`); dokonaj audytu istniejących konfiguracji, usuwając resztki `switchport port-security` przed wypchnięciem szablonów IBNS 2.0.',
        'Ograniczenia platformy: Catalyst 9300/9200 obsługuje ponad 32 uwierzytelnione sesje na port w trybie `multi-auth` (w granicach całkowitego limitu sesji/TCAM przełącznika ~2K–32K zależnie od modelu i licencji). Pamiętaj, że `port-security aging type inactivity` wymaga ustania ruchu unicast, aby wpis wygasł, a wpisy `sticky` zapisane przez `write memory` trwale zamrażają port hot-desk do wczorajszego laptopa.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie wdrażaj `access-session host-mode multi-host` w środowisku produkcyjnym! W trybie `multi-host`, gdy tylko pojedynczy telefon IP lub drukarka przejdzie MAB, KAŻDY atakujący podłączający się obok lub przez rozgałęźnik omija `802.1X` i `MAB` w całości, bo przełącznik przestaje odpytywać kolejne adresy MAC na interfejsie.',
        'Deterministyczny rollback: jeśli port zgłasza `%PM-4-ERR_DISABLE: psecure-violation` lub odrzuca `authentication open` w IBNS 2.0 z powodu pozostałości `port-security`, usuń `no switchport port-security` (oraz `no switchport port-security mac-address sticky ...`), wykonaj `shutdown`/`no shutdown` w razie `err-disabled` i zweryfikuj czyste dopuszczenie przez `show access-session interface <if> details`.'
      ],
      cliTitles: [
        'Opcja A (port biurkowy z IBNS 2.0 NAC) kontra Opcja B (odizolowany Port-Security bez NAC)',
        'Weryfikacja współistnienia Host-Mode i Port-Security + symulowany wynik (Simulated Output)'
      ],
      expected:
        'Simulated evidence: `show access-session` na `Gi1/0/10` potwierdza, że `multi-domain` niezależnie dopuszcza `VOICE` (`001b.54aa.1001`, VLAN 210) oraz `DATA` (`a4bb.6d22.9004`, VLAN 110, SGT 10), blokując dodatkowe adresy MAC z mini-switcha bez `port-security`; `Gi1/0/22` prezentuje samodzielny `Port-Security` (`Restrict`, `15m Inactivity`) dla szaf bez NAC.',
      comparisonTable: {
        title: 'Macierz doboru kontroli dopuszczania MAC na portach dostępowych (`Port-Security` kontra IBNS 2.0)',
        headers: ['Profil portu / przypadek użycia', 'Zalecany tryb', 'Kluczowe ustawienie', 'Uzasadnienie wyboru'],
        rows: [
          ['Biurko firmowe (Telefon + 1 PC)', 'IBNS 2.0 `multi-domain`', '`1 VOICE + 1 DATA` (`closed`)', 'Izoluje Telefon/PC i blokuje mini-switche'],
          ['Pojedynczy bezgłowy PLC / Drukarka (NAC)', 'IBNS 2.0 `single-host`', '`1 MAC` łącznie (`MAB`)', 'Najczystsze dopuszczenie 1:1 z SGT/dACL z ISE'],
          ['Hypervisor / Hub wielostanowiskowy (NAC)', 'IBNS 2.0 `multi-auth`', 'Wiele `DATA` MAC, każdy uwierzytelniony', 'Każda VM/urządzenie dostaje własny dACL/SGT'],
          ['Odizolowana szafa (zero ISE)', '`switchport port-security`', '`maximum 2`, `aging 15`, `restrict`', 'Ochrona L2 bez infrastruktury RADIUS'],
          ['DOWOLNY port produkcyjny (`multi-host`)', 'NIGDY NIE STOSOWAĆ', 'Omija uwierzytelnianie po 1. MAC', 'Krytyczna luka nieautoryzowanego podpięcia na gapę']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Konfiguracja `dot1x` / `access-session` na istniejącym porcie Catalyst 9300 kończy się komunikatem `%Port-security is enabled on the interface` lub blokuje użytkowników po zmianie stacji dokującej',
          causes: [
            'Starsze polecenie `switchport port-security` (wraz z zapisanymi wpisami `sticky` MAC) pozostało na porcie obok nowego dynamicznego szablonu IBNS 2.0.'
          ],
          resolution: [
            'Usuń `switchport port-security` oraz wszystkie wiersze `switchport port-security mac-address sticky` ze wszystkich interfejsów zarządzanych przez NAC przed nałożeniem szablonów IBNS 2.0 `multi-domain` / `single-host`.'
          ]
        },
        {
          symptom:
            'Na porcie `multi-domain` podłączony telefon IP Cisco działa poprawnie, lecz podpięty za nim laptop firmowy nie uzyskuje dostępu',
          causes: [
            'Na porcie zawiódł protokół CDP/LLDP (lub zabrakło `switchport voice vlan`), przez co telefon trafił do domeny `DATA` zamiast `VOICE` i zajął jedyne miejsce `DATA`.'
          ],
          resolution: [
            'Sprawdź `lldp run` i `cdp enable` globalnie oraz na interfejsie, zweryfikuj wpis `switchport voice vlan 210` i potwierdź, że `show access-session` wykazuje telefon w `Domain: VOICE`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco zaleca tryby hostów IBNS 2.0 (single-host, multi-domain, multi-auth) zamiast łączenia switchport port-security z dynamicznym przydziałem VLAN 802.1X/MAB na portach Catalyst 9300?',
          a: 'IOS-XE blokuje lub powoduje konflikty przy łączeniu `port-security` z dynamicznymi RADIUS VLAN, `authentication open` oraz rozliczaniem `multi-domain`/`multi-auth`. Tryby hostów IBNS 2.0 już śledzą limity per MAC, egzekwują rozdział `DATA` vs `VOICE` i obsługują naruszenia w jednej maszynie stanów `access-session`.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj multi-host, multi-domain i multi-auth w IBNS 2.0 — jaka luka bezpieczeństwa otwiera się natychmiast, gdy inżynier wybierze multi-host dla boksu biurowego z telefonem VoIP i komputerem?',
          a: '`multi-host` uwierzytelnia wyłącznie PIERWSZY MAC na porcie i dopuszcza nieograniczoną liczbę nieuwierzytelnionych MAC później — więc gdy telefon IP przejdzie MAB, każdy może podłączyć za nim niezarządzany switch lub obcy laptop bez żadnych sprawdzeń 802.1X/MAB. `multi-domain` wymusza 1 `VOICE` + 1 `DATA` MAC, podczas gdy `multi-auth` wymaga oddzielnego uwierzytelnienia każdego kolejnego `DATA` MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'W jakich konkretnych warunkach korporacyjnych lub OT architekt powinien wdrożyć klasyczny switchport port-security (violation restrict + inactivity aging) zamiast ISE MAB?',
          a: 'Stosuj `switchport port-security` w odseparowanych enklawach przemysłowych, zdalnych portierniach lub na stołach laboratoryjnych pozbawionych łączności L3 do RADIUS/ISE (gdzie `AAA` nie może działać), łącząc `violation restrict` (alert syslog/SNMP bez wprowadzania aktywnego ruchu w err-disable) i wygaszanie `inactivity` dla sprawnej rotacji zmianowej.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się na porcie IBNS 2.0 multi-domain, gdy pracownik podłączy niezarządzany 5-portowy biurkowy mini-switch za telefonem IP na swoim biurku?',
          a: 'Telefon IP zajmuje jedyne miejsce w domenie `VOICE`, a pierwszy laptop zajmuje jedyne miejsce w domenie `DATA`. Gdy drugi laptop połączy się z mini-switchem, IOS-XE blokuje jego adres MAC jako naruszenie `multi-domain` (`restrict`/`replace` zależnie od polityki), utrzymując pracę telefonu IP oraz pierwszego laptopa.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja izolacji Voice+Data w `multi-domain` oraz usunięcie konfliktów `port-security`',
        objectives: [
          'Potwierdzić, że `multi-domain` dopuszcza jeden `VOICE` MAC + jeden `DATA` MAC i odrzuca drugi `DATA` MAC.',
          'Zaobserwować zachowanie IOS-XE przy konflikcie starszego `port-security` z dynamicznymi trybami IBNS 2.0.'
        ],
        steps: [
          'Skonfiguruj `access-session host-mode multi-domain` z `switchport voice vlan 210` na `Gi1/0/10` i potwierdź poprawne uwierzytelnienie Telefonu + PC w `show access-session details`.',
          'Zasymuluj 2. adres `DATA` MAC za portem testowym i sprawdź, czy IOS-XE blokuje dodatkowy MAC bez wprowadzania telefonu VoIP w stan err-disable.',
          'Przetestuj samodzielny port `port-security` bez NAC (`violation restrict`, `aging 15 inactivity`) na `Gi1/0/22` i zweryfikuj wzrost `Security Violation Count` po wstrzyknięciu nieuprawnionego MAC.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. ise-nac-cutover-zero-surprise-playbook
  // =========================================================================
  regTopic(
    'cisco',
    'ise-nac-cutover-zero-surprise-playbook',
    {
      title: 'Плейбук безстресового переходу на 802.1X NAC: ворота Monitor -> Low-Impact -> Closed, черговість хвиль і миттєвий відкат',
      designBrief:
        'Розгортайте 802.1X/MAB на 50 сайтах і 2,000 комутаторах без позапланових простоїв, дотримуючись кількісних воріт переходу Monitor -> Low-Impact -> Closed, попередньої підготовки саплікантів EAP-TLS та модульних інтерфейсних шаблонів IBNS 2.0 із відкатом за 30 секунд.',
      overview:
        'Більшість корпоративних проєктів NAC гальмують або відкочуються назавжди через те, що команди вмикають `access-session closed` у робочих шафах до виправлення сертифікатів саплікантів, підмереж PXE-образів та інвентаризації мережевих принтерів. Плейбук безстресового переходу проводить 50 сайтів через чотири детерміновані етапи: **Stage 0** (попереднє розгортання профілів `EAP-TLS`/`TEAP` через Intune/GPO та реєстрація NAD), **Stage 1: Monitor Mode** (`authentication open` із логуванням 100% видимості без жодних блокувань), **Stage 2: Low-Impact Mode** (застосування `ACL_PREAUTH_LOW_IMPACT` + динамічних `dACL`/`SGT` зі збереженням pre-auth DHCP/DNS/AD/PXE) і **Stage 3: Closed Mode** (`access-session closed` суворо в кваліфікованих ІТ-шафах, із залишенням OT/спеціальних портів у Low-Impact/Monitor). Модульні профілі IOS-XE `source template` дозволяють операторам відкотити проблемний поверх менш ніж за 30 секунд.',
      keyConcepts: [
        {
          term: 'Stage 0: Попередня підготовка саплікантів і PKI, доки мережа пасивна',
          detail:
            'Перед перемиканням бодай одного порту в Closed Mode розповсюдьте машинні/користувацькі сертифікати `EAP-TLS` або `TEAP` через AD CS/Intune SCEP і ввімкніть дротовий сервіс 802.1X (`dot3svc`) через GPO/MDM, поки комутатори працюють у Monitor Mode. Кінцеві точки тихо автентифікуються у фоні, виявляючи биті сертифікати, відсутні Root CA чи конфлікти Credential Guard із нульовим впливом на користувачів.'
        },
        {
          term: 'Stage 1 (`Monitor Mode`): кількісні критерії воріт виходу',
          detail:
            'Утримуйте Monitor Mode активним `14–30` днів на хвилю, доки звіти ISE MnT не підтвердять: (1) `> 99.5%` активних пристроїв відповідають детермінованому профілю `EAP-TLS`/`TEAP` або відомому `MAB`, (2) невідомі / `Auth Failed` MAC розібрані до `0` критичних бізнес-активів, (3) `Critical Auth` (`AAA_DOWN`) перевірено блокуванням UDP/1812 на пілотному комутаторі та (4) GPO `dot3svc` охоплює 100% корпоративних ноутбуків.'
        },
        {
          term: 'Stage 2 (`Low-Impact Mode`): pre-auth порятунок для PXE / WoL / GPO',
          detail:
            'Прямий стрибок із Monitor Mode (без ACL) у Closed Mode регулярно ламає **розгортання ОС через PXE** (мережева карта завантажується до Windows `dot3svc`), **Wake-on-LAN** та **оновлення GPO/AD до входу користувача**. Low-Impact Mode зберігає `authentication open` разом із суворим `ACL_PREAUTH_LOW_IMPACT` (дозволяє DHCP, DNS, AD/PKI та сервери завантаження PXE/SCCM, блокуючи загальний корпоративний доступ, доки `802.1X`/`MAB` не застосує повний post-auth `dACL`/`SGT`).'
        },
        {
          term: 'Stage 3 (`Closed Mode`): вибірковий примус і класи портів-винятків',
          detail:
            'Переводьте кваліфіковані офісні шафи в `access-session closed` (`no authentication open`) після 7–14 днів стабільної роботи в Low-Impact Mode без позапланових звернень до helpdesk. Навмисно лишайте AV у конференц-залах, стенди PXE-клонування та виробничі OT-шафи в Low-Impact або Monitor Mode — ніколи сліпо не навʼязуйте `Closed Mode` несумісному обладнанню.'
        },
        {
          term: 'Архітектура IOS-XE `source template` для відкату за 30 секунд',
          detail:
            'Замість редагування 48 портів поодинці під час переходу або відкату привʼяжіть кожен порт доступу до `source template TMPL_NAC_PORT` (що посилається на `PM_MONITOR`, `PM_LOW_IMPACT` або `PM_CLOSED`). Оновлення одного блоку шаблону (`authentication open` + `PM_MONITOR`) через Ansible/Catalyst Center повертає всю будівлю менш ніж за 30 секунд зі збереженням журналювання 802.1X.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: архітектори рівня Principal розділяють **Прогресію розгортання** (`Monitor -> Low-Impact -> Closed`) і **Радіус ураження хвиль** (`Wave 0 ІТ-лабораторія -> Wave 1 Пілотний офіс -> Wave 2 Регіональні офіси -> Wave 3 HQ/Керівництво -> Wave 4 OT Low-Impact`). Критично важливо: Monitor Mode — це НЕ «вимкнений NAC», адже він запускає ідентичний продуктивний конвеєр оцінки `802.1X` + `MAB` + `RADIUS` + `dACL/SGT` і пише реальні Live Logs, надаючи команді криміналістично точну картину ночі переходу ДО того, як примус відкине бодай один пакет.',
        'Передумови: перевірте поведінку catch-all в ISE `Authorization Policy` (`у Monitor Mode catch-all повертає Permit_Access`; перед Low-Impact/Closed створіть явні правила для кожного перевіреного профілю), протестуйте `Pre-Auth ACL` проти серверів PXE/SCCM/DHCP/DNS/CRL, переконайтеся, що службу Windows Wired AutoConfig (`dot3svc`) встановлено в Automatic через GPO, та зніміть базові знімки `show access-session` у кожній шафі перед зміною шаблонів.',
        'Обмеження платформи: оновлення `source template` на Catalyst 9300/9200 поширюються на привʼязані інтерфейси миттєво, проте перемикання з `authentication open` на `closed` на активних портах може вимагати `clear access-session` (або рознесеної реавтентифікації), якщо потрібно негайно переоцінити наявні неавтентифіковані сесії; стежте за лімітами TCAM, якщо `ACL_PREAUTH_LOW_IMPACT` розростається через великі `object-groups` на 48 портах.',
        'Попередження про операційний ризик: НІКОЛИ не суміщайте перехід у `Closed Mode` одночасно з оновленням IOS-XE, перенумерацією VLAN чи заміною комутаторів. Багатофакторні перемикання приховують першопричину («ноутбук не в мережі через spanning-tree, DHCP snooping, прострочений SCEP-сертифікат чи IBNS 2.0?») і подвоюють час відновлення MTTR.',
        'Детермінований відкат: якщо перехід Wave-2 у Closed Mode викликає сплеск дзвінків у helpdesk `> 1%` або блокує критичний відділ, миттєво перемкніть шаблон сайту назад на `TMPL_MONITOR` (`authentication open` + `PM_MONITOR`) через Ansible/Catalyst Center (`< 30s`), підтвердьте відновлення доступу та спокійно розберіть журнали `Authentication Failed` у ISE MnT без тиску простою.'
      ],
      cliTitles: [
        'Catalyst 9300: багаторазові інтерфейсні шаблони (`Monitor` -> `Low-Impact` -> `Closed`)',
        'Команди передворотного аудиту й верифікація хвильового відкату + модельований вивід (Simulated Output)'
      ],
      expected:
        'Simulated evidence: передворотний аудит `show access-session` підтверджує `341` сесію `EAP-TLS/TEAP` + `69` профільованих `MAB` (`99.51%` класифіковано) та виявляє `2` некласифіковані AV-пристрої переговорних кімнат до переходу в Low-Impact Mode; заміна `source template` демонструє детермінований відкат за `< 30s`.',
      comparisonTable: {
        title: '4-етапна матриця безстресового розгортання NAC',
        headers: ['Етап', 'Режим порту', 'Політика трафіку', 'Кількісні ворота для переходу далі'],
        rows: [
          ['Stage 0: Pre-Stage', 'Звичайний порт (`no dot1x`)', 'Без фільтрації', '`100%` PKI/GPO `dot3svc` розгорнуто; NAD в ISE'],
          ['Stage 1: Monitor', '`authentication open`', 'Пропускає все; логує 802.1X/MAB', '`>= 99.5%` пристроїв розпізнано; перевірено `Critical Auth`'],
          ['Stage 2: Low-Impact', '`open` + `ACL_PREAUTH_LOW_IMPACT`', 'Pre-auth DNS/DHCP/AD/PXE; post-auth `dACL`', '`7–14d` стабільної роботи з `0` бізнес-блокувань ACL'],
          ['Stage 3: Closed', '`access-session closed`', 'Лише `EAPOL` до успіху Auth', 'ІТ-офіси в примусі; OT/PXE лишаються на Stage 1/2']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після переведення поверху з Monitor Mode у Closed Mode ІТ-підтримка не може завантажити нові ноутбуки через PXE для розгортання образу ОС',
          causes: [
            '`Closed Mode` (`access-session closed`) відкидає всі не-EAPOL кадри (`DHCP`/`TFTP`) на етапі BIOS/UEFI мережевої карти ще до старту Windows `dot3svc`.'
          ],
          resolution: [
            'Залиште виділені порти ІТ-стендів розгортання у шаблоні `TMPL_NAC_LOW_IMPACT` (дозволивши DHCP/TFTP/PXE в `ACL_PREAUTH_LOW_IMPACT`) або застосуйте `MAB` + `PXE_Imaging` dACL на портах стенду.'
          ]
        },
        {
          symptom:
            'Журнали Monitor Mode показують, що 40% корпоративних ноутбуків Windows потрапляють на `MAB` замість `802.1X`, попри те що Intune/AD CS розгорнули валідні машинні сертифікати',
          causes: [
            'Служба Windows `Wired AutoConfig (dot3svc)` лишалася зупиненою (за замовчуванням `Manual` у Windows), через що ноутбуки ніколи не надсилали `EAPOL-Start`.'
          ],
          resolution: [
            'Розгорніть профіль GPO / Intune Endpoint Security, що переводить тип запуску `Wired AutoConfig (dot3svc)` у `Automatic` разом із параметрами дротового 802.1X `EAP-TLS`/`TEAP`, ще під час перебування в Stage 1 Monitor Mode.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому попереднє розгортання профілів сапліканта EAP-TLS через Intune/GPO та перевірка сертифікатів, поки комутатори ще перебувають у Monitor Mode, є критичними до перемикання бодай одного порту в Low-Impact чи Closed Mode?',
          a: 'Monitor Mode дозволяє кожному ноутбуку виконувати реальну автентифікацію `802.1X` (`EAP-TLS`/`TEAP`) проти ISE без блокування трафіку при збоях — миттєво виявляючи зупинені служби `dot3svc`, збої `PEAP` із Credential Guard, прострочені сертифікати чи тайм-аути OCSP у MnT Live Logs, поки користувачі безперешкодно працюють.',
          difficulty: 'Senior'
        },
        {
          q: 'Яким чином структурування конфігурацій Catalyst 9300 за допомогою багаторазових source-templates IBNS 2.0 (Monitor проти Low-Impact проти Closed) скорочує час відкату при переході з 30 хвилин до менш ніж 30 секунд?',
          a: 'Привʼязка інтерфейсів доступу через `source template TMPL_NAC_*` відокремлює попортову топологію (`descriptions`, `shutdown`) від профілю NAC. Під час інциденту заміна єдиного блоку шаблону або переключення `source template` на діапазоні інтерфейсів миттєво відкочує всі 48+ портів одночасно за `< 30 seconds` без втрати телеметрії `802.1X`.',
          difficulty: 'Principal'
        },
        {
          q: 'Які кількісні критерії виходу (exit gates) мають бути підтверджені у звітах ISE MnT перед наданням дозволу пілотній будівлі Wave-1 на перехід із Monitor Mode у Low-Impact Mode?',
          a: 'Вимагайте: (1) `>= 99.5%` активних пристроїв успішно зіставлені з `802.1X` або перевіреними правилами `MAB`, (2) нуль некласифікованих критичних бізнес-серверів/принтерів, (3) службу `dot3svc` активною на `100%` керованих ноутбуків Windows і (4) живу лабораторну/пілотну перевірку резерву `AAA_DOWN` Critical Auth.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому перехід напряму з Monitor Mode (без ACL) у Closed Mode регулярно ламає PXE-клонування, Wake-on-LAN та дологонові оновлення GPO, якщо спершу не перевірити Low-Impact або machine-auth правила?',
          a: '`Closed Mode` відкидає будь-який не-EAPOL пакет (`DHCP`, `TFTP`, `WoL`, `LDAP`), доки не автентифікується саплікант 802.1X. Прошивка PXE до старту ОС не має сапліканта 802.1X, а user-only 802.1X пропускає дологоновий GPO/machine auth, якщо спершу не валідувати `Low-Impact Mode` (`ACL_PREAUTH_LOW_IMPACT`) або ланцюжок `TEAP` machine+user.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання переходу Monitor -> Low-Impact -> Closed і 30-секундного відкату шаблону',
        objectives: [
          'Переконатися, що `Monitor` логує реальні результати `EAP-TLS` та `MAB` без відкидання ненастроєних пристроїв.',
          'Перевірити pre-auth ізоляцію `Low-Impact` і виконати відкат до `TMPL_NAC_MONITOR` за `< 30s`.'
        ],
        steps: [
          'Привʼяжіть `source template TMPL_NAC_MONITOR` до `Gi1/0/1-12` і перевірте, що незареєстрований тестовий хост передає трафік із логуванням `MAB Failed` в ISE.',
          'Підвищте `Gi1/0/1-12` до `TMPL_NAC_LOW_IMPACT`, перевірте збереження доступу незареєстрованих клієнтів до DHCP/DNS/AD через `ACL_PREAUTH_LOW_IMPACT` при блокуванні корпоративних сервісів, потім перейдіть на `TMPL_NAC_CLOSED`.',
          'Зімітуйте відкат за зверненням helpdesk, перемкнувши назад на `TMPL_NAC_MONITOR`, і підтвердьте повне відновлення трафіку за лічені секунди.'
        ]
      }
    },
    {
      title: 'Playbook bezawaryjnego przełączenia 802.1X NAC: bramki Monitor -> Low-Impact -> Closed, sekwencjonowanie fal i natychmiastowy rollback',
      designBrief:
        'Wdróż 802.1X/MAB w 50 lokalizacjach i na 2,000 przełącznikach bez nieplanowanych przestojów poprzez ilościowe bramki wyjścia Monitor -> Low-Impact -> Closed, wstępne przygotowanie suplikantów EAP-TLS oraz modularne szablony interfejsów IBNS 2.0 z 30-sekundowym rollbackiem.',
      overview:
        'Większość korporacyjnych projektów NAC grzęźnie lub jest wycofywana na stałe, ponieważ zespoły wpychają `access-session closed` do szaf produkcyjnych przed uporządkowaniem certyfikatów suplikantów, podsieci obrazowania PXE i inwentaryzacji bezgłowych drukarek. Playbook bezawaryjnego przełączenia prowadzi 50 lokalizacji przez cztery deterministyczne etapy: **Stage 0** (wstępne wdrożenie profili `EAP-TLS`/`TEAP` przez Intune/GPO i rejestracja NAD), **Stage 1: Monitor Mode** (`authentication open` rejestrujący 100% widoczności bez żadnych odrzuceń), **Stage 2: Low-Impact Mode** (egzekwowanie `ACL_PREAUTH_LOW_IMPACT` + dynamicznych `dACL`/`SGT` przy zachowaniu pre-auth DHCP/DNS/AD/PXE) oraz **Stage 3: Closed Mode** (`access-session closed` wyłącznie w zakwalifikowanych szafach IT, z utrzymaniem portów OT/specjalnych w Low-Impact/Monitor). Modularne profile IOS-XE `source template` pozwalają operatorom cofnąć problematyczne piętro w mniej niż 30 sekund.',
      keyConcepts: [
        {
          term: 'Stage 0: Wstępne przygotowanie suplikantów i PKI przy pasywnej sieci',
          detail:
            'Przed przestawieniem choćby jednego portu w Closed Mode rozprowadź certyfikaty maszynowe/użytkownika `EAP-TLS` lub `TEAP` przez AD CS/Intune SCEP oraz włącz usługę przewodową 802.1X (`dot3svc`) przez GPO/MDM, gdy przełączniki działają w Monitor Mode. Punkty końcowe uwierzytelniają się po cichu w tle, ujawniając uszkodzone certyfikaty, brakujące Root CA czy konflikty Credential Guard bez żadnego wpływu na użytkowników.'
        },
        {
          term: 'Stage 1 (`Monitor Mode`): ilościowe kryteria bramek wyjścia',
          detail:
            'Utrzymuj Monitor Mode przez `14–30` dni na falę, aż raporty ISE MnT potwierdzą: (1) `> 99.5%` aktywnych urządzeń pasuje do deterministycznego profilu `EAP-TLS`/`TEAP` lub znanego `MAB`, (2) nieznane / `Auth Failed` MAC zostały wyjaśnione do `0` krytycznych zasobów biznesowych, (3) `Critical Auth` (`AAA_DOWN`) zweryfikowano blokując UDP/1812 na przełączniku pilotażowym oraz (4) wdrożenie GPO `dot3svc` pokrywa 100% laptopów firmowych.'
        },
        {
          term: 'Stage 2 (`Low-Impact Mode`): ratunek pre-auth dla PXE / WoL / GPO',
          detail:
            'Przeskok prosto z Monitor Mode (bez ACL) do Closed Mode rutynowo psuje **obrazowanie systemu PXE** (karta sieciowa startuje przed Windows `dot3svc`), **Wake-on-LAN** oraz **aktualizacje GPO/AD przed logowaniem**. Low-Impact Mode utrzymuje `authentication open` w parze ze ścisłym `ACL_PREAUTH_LOW_IMPACT` (przepuszczającym DHCP, DNS, AD/PKI oraz serwery rozruchowe PXE/SCCM przy blokowaniu ogólnego dostępu firmowego, dopóki `802.1X`/`MAB` nie nałoży pełnego post-auth `dACL`/`SGT`).'
        },
        {
          term: 'Stage 3 (`Closed Mode`): selektywne egzekwowanie i klasy portów wyjątkowych',
          detail:
            'Przełączaj zakwalifikowane szafy biurowe na `access-session closed` (`no authentication open`) po 7–14 dniach stabilnej obserwacji w Low-Impact Mode z zerem nieplanowanych zgłoszeń helpdesk. Świadomie utrzymuj sprzęt AV sal konferencyjnych, stanowiska PXE oraz szafy produkcyjne OT w Low-Impact lub Monitor Mode — nigdy nie wymuszaj ślepo `Closed Mode` na niekompatybilnym sprzęcie.'
        },
        {
          term: 'Architektura IOS-XE `source template` dla 30-sekundowego rollbacku',
          detail:
            'Zamiast edytować 48 portów pojedynczo podczas przełączenia lub wycofania, przypnij każdy port dostępowy do `source template TMPL_NAC_PORT` (odwołującego się do `PM_MONITOR`, `PM_LOW_IMPACT` lub `PM_CLOSED`). Aktualizacja jednego bloku szablonu (`authentication open` + `PM_MONITOR`) przez Ansible/Catalyst Center cofa cały budynek w `< 30 sekund`, zachowując logowanie 802.1X.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: architekci klasy Principal rozdzielają **Progresję wdrożenia** (`Monitor -> Low-Impact -> Closed`) od **Promienia rażenia fal** (`Wave 0 Laboratorium IT -> Wave 1 Biuro pilotażowe -> Wave 2 Biura regionalne -> Wave 3 Centrala/Zarząd -> Wave 4 OT Low-Impact`). Kluczowe spostrzeżenie: Monitor Mode NIE jest „wyłączeniem NAC” — wykonuje identyczny produkcyjny potok ewaluacji `802.1X` + `MAB` + `RADIUS` + `dACL/SGT` i zapisuje prawdziwe Live Logs, dając zespołowi dokładny dowód tego, co wydarzy się w noc przełączenia, ZANIM egzekwowanie odrzuci pierwszy pakiet.',
        'Warunki wstępne: zweryfikuj zachowanie reguły catch-all w ISE `Authorization Policy` (`w Monitor Mode catch-all zwraca Permit_Access`; przed Low-Impact/Closed utwórz jawne reguły dla każdego zweryfikowanego profilu), przetestuj `Pre-Auth ACL` wobec serwerów PXE/SCCM/DHCP/DNS/CRL, upewnij się, że Windows Wired AutoConfig (`dot3svc`) ustawiono na Automatic przez GPO, i zapisz migawki bazowe `show access-session` dla każdej szafy przed zmianą szablonów.',
        'Ograniczenia platformy: aktualizacje `source template` na Catalyst 9300/9200 rozpropagowują się na powiązane interfejsy natychmiast, jednak przełączenie z `authentication open` na `closed` na aktywnych portach może wymagać `clear access-session` (lub rozłożonego w czasie reauth), jeśli chcesz natychmiast ponownie ocenić trwające nieuwierzytelnione sesje; pilnuj limitów TCAM, gdy `ACL_PREAUTH_LOW_IMPACT` rośnie przez obszerne `object-groups` na 48 portach.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie łącz przełączenia w `Closed Mode` z aktualizacją IOS-XE, przenumerowaniem VLAN lub wymianą przełączników! Wielozmienne wdrożenia zamazują przyczynę źródłową („czy laptop nie działa przez spanning-tree, DHCP snooping, wygasły certyfikat SCEP czy IBNS 2.0?”) i podwajają czas przywracania MTTR.',
        'Deterministyczny rollback: jeśli przełączenie Wave-2 na Closed Mode wywoła skok zgłoszeń helpdesk `> 1%` albo zablokuje kluczowy dział, natychmiast przestaw szablon lokalizacji z powrotem na `TMPL_MONITOR` (`authentication open` + `PM_MONITOR`) przez Ansible/Catalyst Center (`< 30s`), potwierdź powrót dostępu i przeanalizuj logi `Authentication Failed` w ISE MnT na spokojnie bez presji przestoju.'
      ],
      cliTitles: [
        'Catalyst 9300: reużywalne szablony interfejsów (`Monitor` -> `Low-Impact` -> `Closed`)',
        'Polecenia audytu przed bramką oraz weryfikacja falowego rollbacku + symulowany wynik (Simulated Output)'
      ],
      expected:
        'Simulated evidence: audyt przed bramką `show access-session` potwierdza `341` sesji `EAP-TLS/TEAP` + `69` sprofilowanych `MAB` (`99.51%` sklasyfikowanych), ujawniając `2` niesklasyfikowane urządzenia AV sal konferencyjnych przed przejściem do Low-Impact Mode; podmiana `source template` demonstruje deterministyczny rollback poniżej `30s`.',
      comparisonTable: {
        title: '4-etapowa macierz bezawaryjnego wdrożenia NAC',
        headers: ['Etap', 'Tryb konfiguracji portu', 'Polityka ruchu', 'Ilościowa bramka wyjścia do przejścia dalej'],
        rows: [
          ['Stage 0: Pre-Stage', 'Standardowy port (`no dot1x`)', 'Bez filtrowania', '`100%` PKI/GPO `dot3svc` wypchnięte; NAD w ISE'],
          ['Stage 1: Monitor', '`authentication open`', 'Przepuszcza wszystko; loguje 802.1X/MAB', '`>= 99.5%` urządzeń dopasowanych; sprawdzono `Critical Auth`'],
          ['Stage 2: Low-Impact', '`open` + `ACL_PREAUTH_LOW_IMPACT`', 'Pre-auth DNS/DHCP/AD/PXE; post-auth `dACL`', '`7–14d` obserwacji z `0` blokad biznesowych ACL'],
          ['Stage 3: Closed', '`access-session closed`', 'Tylko `EAPOL` do udanego Auth', 'Biura IT egzekwowane; OT/PXE zostają na Stage 1/2']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po awansowaniu piętra z Monitor Mode do Closed Mode zespół IT helpdesk nie może uruchomić nowych laptopów przez PXE do wgrania obrazu systemu',
          causes: [
            '`Closed Mode` (`access-session closed`) odrzuca wszystkie ramki inne niż EAPOL (`DHCP`/`TFTP`) na etapie BIOS/UEFI karty sieciowej, zanim Windows uruchomi `dot3svc`.'
          ],
          resolution: [
            'Utrzymuj dedykowane porty stanowisk instalacji IT w szablonie `TMPL_NAC_LOW_IMPACT` (przepuszczającym DHCP/TFTP/PXE wewnątrz `ACL_PREAUTH_LOW_IMPACT`) lub zastosuj `MAB` + `PXE_Imaging` dACL na portach obrazowania.'
          ]
        },
        {
          symptom:
            'Logi Monitor Mode pokazują, że 40% firmowych laptopów Windows trafia w `MAB` zamiast `802.1X`, mimo że Intune/AD CS wdrożyły poprawne certyfikaty maszynowe',
          causes: [
            'Usługa Windows `Wired AutoConfig (dot3svc)` pozostała zatrzymana (domyślnie `Manual` w Windows!), więc laptopy nigdy nie wysyłały `EAPOL-Start`.'
          ],
          resolution: [
            'Wypchnij profil GPO / Intune Endpoint Security ustawiający typ uruchamiania `Wired AutoConfig (dot3svc)` na `Automatic` wraz z ustawieniami przewodowego 802.1X `EAP-TLS`/`TEAP` jeszcze w trakcie Stage 1 Monitor Mode.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wstępne wdrożenie profili suplikanta EAP-TLS przez Intune/GPO i walidacja certyfikatów, gdy przełączniki są jeszcze w Monitor Mode, są niezbędne przed przełączeniem choćby jednego portu w Low-Impact lub Closed Mode?',
          a: 'Monitor Mode pozwala każdemu laptopowi wykonać realne uwierzytelnianie `802.1X` (`EAP-TLS`/`TEAP`) wobec ISE bez zrywania ruchu w razie błędu — natychmiast ujawniając zatrzymane usługi `dot3svc`, awarie `PEAP` z Credential Guard, wygasłe certyfikaty lub timeouty OCSP w MnT Live Logs przy zachowaniu ciągłości pracy użytkowników.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób organizacja konfiguracji Catalyst 9300 w oparciu o reużywalne szablony source-template IBNS 2.0 (Monitor vs Low-Impact vs Closed) skraca czas rollbacku przy przełączeniu z 30 minut do poniżej 30 sekund?',
          a: 'Powiązanie interfejsów dostępowych przez `source template TMPL_NAC_*` oddziela topologię per port (`descriptions`, `shutdown`) od trybu NAC. W razie awarii podmiana pojedynczego bloku szablonu lub zmiana `source template` na zakresie interfejsów cofa wszystkie 48+ portów jednocześnie w `< 30 sekund` bez utraty telemetrii `802.1X`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie ilościowe kryteria wyjścia muszą przejść w raportach ISE MnT, zanim pilotażowy budynek Wave-1 otrzyma zgodę na przejście z Monitor Mode do Low-Impact Mode?',
          a: 'Wymagaj: (1) `>= 99.5%` aktywnych urządzeń skutecznie dopasowanych do reguł `802.1X` lub zweryfikowanego `MAB`, (2) zera niesklasyfikowanych krytycznych serwerów/drukarek biznesowych, (3) aktywnej usługi `dot3svc` na `100%` zarządzanych laptopów Windows oraz (4) przeprowadzonego na żywo w laboratorium/pilotażu testu przełączenia awaryjnego `AAA_DOWN` Critical Auth.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przejście bezpośrednio z Monitor Mode (bez ACL) do Closed Mode rutynowo psuje obrazowanie PXE, Wake-on-LAN i aktualizacje GPO przed logowaniem, jeśli wcześniej nie zweryfikowano trybu Low-Impact lub reguł machine-auth?',
          a: '`Closed Mode` odrzuca każdy pakiet inny niż EAPOL (`DHCP`, `TFTP`, `WoL`, `LDAP`), dopóki suplikant 802.1X nie przejdzie uwierzytelniania. Firmware PXE przed uruchomieniem systemu nie posiada suplikanta 802.1X, a uwierzytelnianie samego użytkownika pomija GPO/machine auth przed logowaniem, jeśli najpierw nie przetestuje się `Low-Impact Mode` (`ACL_PREAUTH_LOW_IMPACT`) lub łańcucha `TEAP` machine+user.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przeprowadzenie progresji Monitor -> Low-Impact -> Closed oraz 30-sekundowego rollbacku szablonu',
        objectives: [
          'Zweryfikować, że `Monitor` loguje rzeczywiste wyniki `EAP-TLS` i `MAB` bez odrzucania nieskonfigurowanych urządzeń.',
          'Sprawdzić izolację pre-auth `Low-Impact` oraz wykonać rollback do `TMPL_NAC_MONITOR` w `< 30s`.'
        ],
        steps: [
          'Powiąż `source template TMPL_NAC_MONITOR` z `Gi1/0/1-12` i potwierdź, że niezarejestrowany host testowy przesyła ruch, logując `MAB Failed` w ISE.',
          'Awansuj `Gi1/0/1-12` do `TMPL_NAC_LOW_IMPACT`, sprawdź, czy niezarejestrowani klienci zachowują łączność z DHCP/DNS/AD przez `ACL_PREAUTH_LOW_IMPACT` przy blokadzie aplikacji firmowych, po czym przejdź na `TMPL_NAC_CLOSED`.',
          'Zasymuluj rollback na zgłoszenie helpdesku wracając do `TMPL_NAC_MONITOR` i potwierdź pełne przywrócenie ruchu w kilka sekund.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. ise-vs-clearpass-policy-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'ise-vs-clearpass-policy-architecture',
    {
      title: 'Глибоке порівняння рушіїв політик: Cisco ISE 3.4 Policy Sets проти конвеєра сервісів HPE Aruba ClearPass 6.12',
      designBrief:
        'Порівняйте внутрішні конвеєри оцінки політик Cisco ISE 3.4 (`Policy Sets -> AuthC -> AuthZ -> dACL/SGT`) і HPE Aruba ClearPass 6.12 (`Services -> Role Mapping -> Evaluate-All Enforcement -> DUR`), а також бази Endpoint DB, моделі вузлів HA та вирішальні фактори для RFP.',
      overview:
        'Архітектори підприємств регулярно оцінюють або паралельно експлуатують **Cisco ISE 3.4** і **HPE Aruba ClearPass Policy Manager (CPPM 6.12)**. Хоча зовні обидві платформи спілкуються стандартними `RADIUS` (`RFC 2865`, `RadSec` `RFC 6614`) і `TACACS+` (`RFC 8907`, чия обфускація тіла MD5 XOR та відкритий 12-байтовий заголовок вимагають IPsec/ізольованих менеджмент-каналів або `RFC 9887` TLS 1.3), їхні внутрішні конвеєри оцінки політик докорінно різняться: Cisco ISE звʼязує `Policy Sets` -> `Authentication Policy` до першого збігу (`Identity Source Sequences`) -> `Authorization Policy`, що повертає складені `Authorization Profiles` (`dACLs`, `TrustSec SGTs`), тоді як ClearPass розділяє **Authentication**, **Role Mapping** (множинне тегування `Tips:Role`) і **Enforcement Policy** (`First Applicable` проти `Evaluate All`, що повертає кілька стеків Enforcement Profiles одночасно, як-от `VLAN + DUR + Context Action`). Розуміння цих архітектурних відмінностей запобігає хибним припущенням у RFP та проваленим перенесенням політик.',
      keyConcepts: [
        {
          term: 'ISE `Policy Sets` (`AuthC` + `AuthZ`) проти 4-етапного конвеєра ClearPass Service',
          detail:
            'ISE обирає один `Policy Set` (за `NDG`, `Protocol`, `SSID`), виконує `Authentication Policy` (`Identity Source Sequence`: AD, Internal, Cert Auth Profile), а потім обчислює `Authorization Policy` (`Local Exceptions` + `Global Exceptions` + `Standard Rules`) для вибору `Authorization Profile`. ClearPass зіставляє `Service`, виконує `Authentication` (Method + Source), запускає **Role Mapping** (призначаючи довільні внутрішні теги `[Tips:Role]`) і наприкінці запускає **Enforcement Policy**, повертаючи один або кілька `Enforcement Profiles`.'
        },
        {
          term: 'Мультипрофільне стекування `Evaluate All` у ClearPass проти єдиного Authorization Profile в ISE',
          detail:
            'Політики ClearPass Enforcement можуть працювати в режимі `Evaluate All`, дозволяючи єдиному входу модульно запустити Rule 1 (`Assign VLAN 110`), Rule 2 (`Push Aruba DUR`) ТА Rule 3 (`Trigger CrowdStrike/Webhook HTTP Action`). Стандартна авторизація ISE зупиняється на першому збіжному правилі (якщо не налаштувати складений режим `Multiple Matched Rules`), вимагаючи пакувати всі атрибути (`VLAN + dACL + SGT + Session-Timeout`) в один `Authorization Profile`.'
        },
        {
          term: 'Матриця TrustSec `SGT` проти Aruba Downloadable User Roles (`DUR`) та `Filter-Id`',
          detail:
            'ISE примусово впроваджує мікросегментацію нативно через 16-бітні `SGTs` (`CMD` / `VXLAN-GPO` / `SXP`) та глобальні матриці `SGACL` на Cisco Catalyst/SD-Access/FTD. ClearPass забезпечує мультивендорні ролі через **Downloadable User Roles (`DUR`)**, які комутатори AOS-CX завантажують по HTTPS (`Role -> Class -> Policy`), VSA `Aruba-User-Role` для шлюзів AOS-10 або стандартні VSA `Filter-Id` / `dACL` для комутаторів Cisco/Juniper.'
        },
        {
          term: 'Сховища контексту пристроїв (`ISE Profiler + Identity Groups` проти `CPPM Endpoints DB + Insight`)',
          detail:
            'ISE відстежує пристрої в `Endpoint Identity Groups`, збагачуваних зондами PSN Profiler (`Certainty Factor`) і `pxGrid 2.0`. ClearPass підтримує єдину SQL-таблицю `Endpoints` із довільними JSON-атрибутами (`Category`, `OS Family`, `Device Name`, прапорці `Conflict`) плюс аналітику `ClearPass Insight` і двонаправлені REST-інтеграції `Extension Store` (ServiceNow, CrowdStrike, Intune).'
        },
        {
          term: 'Топологія кластерів та переломні точки ліцензування',
          detail:
            'ISE розділяє ролі **PAN/MnT/PSN/pxGrid** (потужно на масштабі 500K+, але потребує окремої ліцензії `Device Admin` для TACACS+ і рівнів `Advantage`/`Premier` для Profiling/SGT/Posture). ClearPass розгортає однорідні аплаєнси **Publisher + Subscriber** (Publisher володіє записами в БД та UI політик; Subscribers виконують ідентичні сервіси auth/guest/TACACS+ із ліцензуванням `Access` + `OnGuard`/`Onboard`, де TACACS+ уже вбудований у базові рівні Access).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: жодна платформа не є універсально «кращою» — вони оптимізовані під протилежні операційні топології. Обирайте **Cisco ISE 3.4**, коли підприємство стандартизується на Cisco Catalyst 9000, Catalyst 9800, SD-Access (`LISP/VXLAN-GPO`) або мікросегментації Firepower/SGT — де нативні `TrustSec SGTs`, `IBNS 2.0 dACLs` і `Cisco Cyber Vision pxGrid` дають неперевершену вертикальну інтеграцію. Обирайте **Aruba ClearPass 6.12** для **мультивендорних гетерогенних кампусів** (Aruba AOS-CX + Cisco Catalyst + Juniper EX) або коли організації потрібен вбудований TACACS+ без доплат Device Admin, модульний примус `Evaluate All` і портативність ролей `DUR`.',
        'Передумови: перед оцінюванням RFP або проєктуванням двовендорного середовища проінвентаризуйте кожного вендора комутаторів/AP (`Cisco`, `Aruba`, `Juniper`, `Extreme`), зафіксуйте обовʼязкові примітиви примусу (`SGT` проти `DUR` проти `VLAN`/`ACL`), перевірте потребу в ліцензуванні `TACACS+` device admin на PSN та проведіть аудит наявних інтеграцій SIEM/MDM/EDR (`pxGrid 2.0` проти `ClearPass Extensions`).',
        'Обмеження платформи: кластери ClearPass чисто масштабуються однорідними Subscribers до ~20+ вузлів (Publisher — єдиний майстер запису, авто-резервний standby Publisher потребує ретельного кворуму/fencing БД), тоді як кластери ISE масштабуються до 50 PSN (`500K–2M` хостів) за рахунок чіткого поділу персон. Водночас ISE вимагає строкових підписок `Advantage`/`Premier` для функцій, які ClearPass включає в безстрокові/Access пакети, але ClearPass не має нативного інлайнового `TrustSec` керування матрицями `CMD`.',
        'Попередження про операційний ризик: НІКОЛИ не переносьте модульну політику ClearPass `Evaluate All` сліпо в ISE без розгортання всіх перетинних комбінацій. У ClearPass 4 незалежні правила Role Mapping + Enforcement динамічно поєднуються (`Corp + Compliant + Contractor + BuildingA`); у стандартній First-Match авторизації ISE розміщення загального правила вище за специфічну складену умову тихо затіняє глибші атрибути.',
        'Детермінований відкат: під час трансляції політик або паралельної оцінки рушіїв утримуйте `aaa group server radius` на комутаторах із детермінованими профілями відмови (резерв `Monitor Mode` у пілотних шафах) і експортуйте повні XML/JSON резервні копії політик як з ISE (`Backup`), так і з ClearPass (`Service Export XML`) до правки робочого порядку правил.'
      ],
      cliTitles: [
        'Еквівалентність атрибутів примусу RADIUS: ISE (`dACL`+`SGT`) проти ClearPass (`DUR`+`VSA`)',
        'Команди інспекції живих сесій на різних платформах + модельований вивід (Simulated Output)'
      ],
      expected:
        'Simulated evidence: зіставлення живого виводу Catalyst 9300 (`Cisco-AVPair` `dACL` + `SGT 10`) та AOS-CX (`HPE-CPPM-Role` `DUR`, завантаженої через HTTPS) підтверджує ідентичний паритет авторизації користувача/пристрою, виражений через нативний примітив ASIC кожного вендора.',
      comparisonTable: {
        title: 'Внутрішня архітектура Cisco ISE 3.4 проти HPE Aruba ClearPass 6.12',
        headers: ['Архітектурна вісь', 'Cisco ISE 3.4', 'HPE Aruba ClearPass (CPPM 6.12)'],
        rows: [
          ['Структура конвеєра політик', '`Policy Set` -> `AuthC` -> `AuthZ` (First-Match за замовч.)', '`Service` -> `Auth` -> `Role Mapping` -> `Enforcement` (`Evaluate All`)'],
          ['Примітив примусу на комутаторі', 'Інлайнові `dACL`, `TrustSec SGT`/`SGACL`, `VLAN`', '`DUR` (HTTPS-завантаження AOS-CX), `Aruba-User-Role`, `Filter-Id`/`VLAN`'],
          ['Модель персон кластера', 'Виділені `PAN` (2), `MnT` (2), `PSN` (до 50), `pxGrid`', 'Однорідні `Publisher` + `Subscribers` + `Insight`'],
          ['TACACS+ Device Admin', 'Потребує додаткової ліцензії `Device Admin`', 'Сервіс TACACS+ вбудовано у стандартну ліцензію Access'],
          ['Відповідність екосистемі', 'Найглибша всередині Cisco Catalyst/SD-Access/FTD', 'Найсильніша вендор-нейтральна екосистема шаблонів/Extension']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після конвертації політики ClearPass `Evaluate All` у правила авторизації Cisco ISE автентифіковані ноутбуки чисто отримують VLAN 110, але мовчки не отримують свій обмежувальний `dACL` або `SGT`',
          causes: [
            'Інженер створив два окремі правила авторизації в ISE (перше призначає VLAN 110, друге нижче призначає `dACL`/`SGT`), і стандартна оцінка First-Match в ISE зупинилася на Правилі 1.'
          ],
          resolution: [
            'Обʼєднайте VLAN, `dACL` і `SGT` всередині єдиного складеного ISE `Authorization Profile`, який повертається відповідним правилом Authorization (або перегляньте порядок специфічності правил зверху вниз).'
          ]
        },
        {
          symptom:
            'ClearPass автентифікує порт комутатора AOS-CX через `EAP-TLS` (`Access Tracker: Accept`), проте комутатор відкидає трафік із помилкою `Role Download Failed`',
          causes: [
            'AOS-CX не зміг встановити HTTPS-зʼєднання (`TCP/443`) назад до ClearPass Publisher/Subscriber із налаштованими обліковими даними/сертифікатом довіри для завантаження `Downloadable User Role` (`DUR`).'
          ],
          resolution: [
            'Перевірте `show port-access role clearpass` на AOS-CX, перевірте довіру HTTPS-сертифікату ClearPass (`crypto pki` / `EST`) і облікові дані завантаження `DUR` на комутаторі, та переконайтеся, що TCP/443 дозволено від IP керування комутатора до ClearPass.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим мультипрофільна Enforcement Policy (`Evaluate All`) у ClearPass архітектурно відрізняється від моделі оцінки авторизації Policy Set у Cisco ISE?',
          a: 'ClearPass `Evaluate All` дозволяє кільком незалежним правилам Enforcement спрацьовувати для однієї сесії одночасно — чисто комбінуючи профіль VLAN, Downloadable User Role (`DUR`) і зовнішнє оновлення контексту REST/SIEM. ISE `Authorization Policy` за замовчуванням працює за принципом First-Match, вимагаючи від архітектора або пакувати всі атрибути (`VLAN + dACL + SGT`) в один `Authorization Profile`, або ретельно впорядковувати складені правила від найвужчого до загального.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте, як Endpoint Identity Groups + Profiler Attributes у Cisco ISE відстежують стан і приналежність пристрою порівняно з Endpoints Repository + Role Mapping тегами у ClearPass.',
          a: 'ISE класифікує пристрої в ієрархічні `Endpoint Identity Groups` (`Profiled`, `RegisteredDevices`, `OT_PLCs`) за правилами `Certainty Factor` профайлера та оцінює їх безпосередньо в `AuthZ`. ClearPass зберігає довільні пари ключ/значення в єдиному SQL-сховищі `Endpoints` і динамічно транслює їх під час виконання у внутрішні теги `[Tips:Role]` через `Role Mapping` перед етапом Enforcement.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ClearPass масштабує TACACS+ і RADIUS у мультивендорних мережах із меншою кількістю ліцензійних надбудов, тоді як Cisco ISE переважає всередині однорідних фабрик TrustSec / SD-Access?',
          a: 'ClearPass містить `TACACS+` Device Admin і вендор-нейтральні словники `DUR`/RADIUS безпосередньо у базовій архітектурі Access, зменшуючи тертя в змішаних мережах Aruba/Cisco/Juniper. Cisco ISE ліцензує окремі рівні `Device Admin` та `Advantage`/`Premier`, зате розкриває нативні `TrustSec SGT` (`CMD`/`VXLAN-GPO`/`SXP`), `SD-Access` та `Cyber Vision pxGrid` прямо на ASIC Cisco.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час архітектурного оцінювання RFP між Cisco ISE 3.4 і Aruba ClearPass 6.12 які конкретні вимоги навантажень (SGT/SD-Access проти мультивендорних DUR/TACACS+ ліцензій) порушують функціональний паритет?',
          a: 'Паритет схиляється на користь **Cisco ISE**, якщо замовнику потрібне нативне інлайнове поширення `TrustSec SGT` (`0x8909` CMD / `SD-Access`), синхронізація OT-активів `Cisco Cyber Vision pxGrid` або нативний примус SGT на `FTD`. Паритет схиляється на користь **Aruba ClearPass**, якщо кампус поєднує `AOS-CX` (`DUR`) + `AOS-10` + комутатори `Cisco`/`Juniper` із масштабним `TACACS+` та мультивендорними розширеннями SIEM/ServiceNow при жорсткому бюджеті CAPEX/OPEX.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відображення двоатрибутної політики ClearPass в еквівалентний ISE Policy Set',
        objectives: [
          'Конвертувати модульну політику ClearPass `Role Mapping + Evaluate All` у детермінований First-Match ISE `Policy Set`.',
          'Порівняти RADIUS VSA у `Access-Accept`, що формуються для Catalyst і AOS-CX.'
        ],
        steps: [
          'Візьміть приклад політики ClearPass, що повертає `VLAN 110` + `DUR` + `Reauth 28800` двома правилами, і простежте, що станеться при наївному копіюванні як два окремі правила ISE.',
          'Побудуйте консолідований ISE `Authorization Profile`, що поєднує `VLAN 110`, `DACL_CORP`, `SGT 10` та `Session-Timeout 28800`.',
          'Звірте модельовані корисні навантаження RADIUS Access-Accept з очікуваними результатами як Catalyst `show access-session`, так і ClearPass Access Tracker.'
        ]
      }
    },
    {
      title: 'Dogłębne porównanie silników polityk: Cisco ISE 3.4 Policy Sets kontra potok usług HPE Aruba ClearPass 6.12',
      designBrief:
        'Zestaw wewnętrzne potoki ewaluacji polityk Cisco ISE 3.4 (`Policy Sets -> AuthC -> AuthZ -> dACL/SGT`) i HPE Aruba ClearPass 6.12 (`Services -> Role Mapping -> Evaluate-All Enforcement -> DUR`), wraz z bazami Endpoint DB, modelami węzłów HA oraz punktami przełomowymi RFP.',
      overview:
        'Architekci korporacyjni regularnie porównują lub współbieżnie utrzymują **Cisco ISE 3.4** i **HPE Aruba ClearPass Policy Manager (CPPM 6.12)**. Choć na zewnątrz obie platformy używają standardów `RADIUS` (`RFC 2865`, `RadSec` `RFC 6614`) i `TACACS+` (`RFC 8907`, którego obfuskacja ciała MD5 XOR oraz jawny 12-bajtowy nagłówek wymagają tuneli IPsec/zaufanych kanałów OOB lub `RFC 9887` TLS 1.3), ich wewnętrzne potoki przetwarzania polityk różnią się fundamentalnie: Cisco ISE łączy `Policy Sets` -> `Authentication Policy` typu first-match (`Identity Source Sequences`) -> `Authorization Policy` zwracającą złożone `Authorization Profiles` (`dACLs`, `TrustSec SGTs`), podczas gdy ClearPass izoluje **Authentication**, **Role Mapping** (wielodopasowaniowe tagowanie `Tips:Role`) oraz **Enforcement Policy** (`First Applicable` kontra `Evaluate All` zwracające wiele ułożonych warstwowo Enforcement Profiles, takich jak `VLAN + DUR + Context Action`). Zrozumienie tych różnic architektonicznych zapobiega błędnym założeniom RFP i nieudanym migracjom polityk.',
      keyConcepts: [
        {
          term: 'ISE `Policy Sets` (`AuthC` + `AuthZ`) kontra 4-etapowy potok Service w ClearPass',
          detail:
            'ISE dopasowuje jeden `Policy Set` (po `NDG`, `Protocol`, `SSID`), realizuje `Authentication Policy` (`Identity Source Sequence`: AD, Internal, Cert Auth Profile), a następnie ocenia `Authorization Policy` (`Local Exceptions` + `Global Exceptions` + `Standard Rules`), wybierając `Authorization Profile`. ClearPass dopasowuje `Service`, wykonuje `Authentication` (Method + Source), uruchamia **Role Mapping** (przypisujący dowolne wewnętrzne tagi `[Tips:Role]`), a na koniec uruchamia **Enforcement Policy**, zwracając jeden lub wiele `Enforcement Profiles`.'
        },
        {
          term: 'Wieloprofilowe stosowanie `Evaluate All` w ClearPass kontra pojedynczy Authorization Profile w ISE',
          detail:
            'Polityki ClearPass Enforcement mogą pracować w trybie `Evaluate All`, pozwalając jednemu logowaniu modularnie uruchomić Rule 1 (`Assign VLAN 110`), Rule 2 (`Push Aruba DUR`) ORAZ Rule 3 (`Trigger CrowdStrike/Webhook HTTP Action`). Standardowa autoryzacja ISE zatrzymuje się na pierwszej pasującej regule (o ile nie skonfiguruje się trybu `Multiple Matched Rules`), wymagając spakowania wszystkich atrybutów (`VLAN + dACL + SGT + Session-Timeout`) do jednego `Authorization Profile`.'
        },
        {
          term: 'Macierz TrustSec `SGT` kontra Aruba Downloadable User Roles (`DUR`) i `Filter-Id`',
          detail:
            'ISE egzekwuje mikrosegmentację natywnie za pomocą 16-bitowych `SGTs` (`CMD` / `VXLAN-GPO` / `SXP`) i globalnych macierzy `SGACL` na Cisco Catalyst/SD-Access/FTD. ClearPass egzekwuje role wielowendorowe przez **Downloadable User Roles (`DUR`)** pobierane przez HTTPS przez przełączniki AOS-CX (`Role -> Class -> Policy`), VSA `Aruba-User-Role` dla bram AOS-10 lub standardowe VSA `Filter-Id` / `dACL` dla przełączników Cisco/Juniper.'
        },
        {
          term: 'Repozytoria kontekstu urządzeń (`ISE Profiler + Identity Groups` kontra `CPPM Endpoints DB + Insight`)',
          detail:
            'ISE śledzi urządzenia w `Endpoint Identity Groups` wzbogacanych sondami PSN Profiler (`Certainty Factor`) i `pxGrid 2.0`. ClearPass utrzymuje jednolitą tabelę SQL `Endpoints` z dowolnymi atrybutami JSON (`Category`, `OS Family`, `Device Name`, flagi `Conflict`) oraz analitykę `ClearPass Insight` i dwukierunkowe integracje REST `Extension Store` (ServiceNow, CrowdStrike, Intune).'
        },
        {
          term: 'Topologia klastra i punkty przełomowe licencjonowania',
          detail:
            'ISE rozdziela role **PAN/MnT/PSN/pxGrid** (wydajne w skali 500K+, ale wymaga osobnej licencji `Device Admin` dla TACACS+ oraz pakietów `Advantage`/`Premier` dla Profiling/SGT/Posture). ClearPass wdraża jednorodne węzły **Publisher + Subscriber** (Publisher posiada zapisy DB i interfejs polityk; Subscribers wykonują identyczne usługi auth/guest/TACACS+ w licencjonowaniu `Access` + `OnGuard`/`Onboard`, gdzie TACACS+ jest wbudowany w podstawowe warstwy Access).'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: żadna z platform nie jest uniwersalnie „lepsza” — optymalizują przeciwne topologie operacyjne. Wybierz **Cisco ISE 3.4**, gdy przedsiębiorstwo standaryzuje się na Cisco Catalyst 9000, Catalyst 9800, SD-Access (`LISP/VXLAN-GPO`) lub mikrosegmentacji Firepower/SGT — gdzie natywne `TrustSec SGTs`, `IBNS 2.0 dACLs` i `Cisco Cyber Vision pxGrid` dają niezrównaną integrację pionową. Wybierz **Aruba ClearPass 6.12** do **wielowendorowych heterogenicznych kampusów** (Aruba AOS-CX + Cisco Catalyst + Juniper EX) albo gdy organizacja chce wbudowanego TACACS+ bez dopłat Device Admin, modularnego `Evaluate All` i przenośności ról `DUR`.',
        'Warunki wstępne: przed oceną RFP lub zaprojektowaniem środowiska dwusilnikowego zinwentaryzuj każdego dostawcę przełączników/AP (`Cisco`, `Aruba`, `Juniper`, `Extreme`), wylistuj wymagane prymitywy egzekwowania (`SGT` vs `DUR` vs `VLAN`/`ACL`), sprawdź zapotrzebowanie na licencje `TACACS+` device admin na węzłach PSN i zweryfikuj istniejące integracje SIEM/MDM/EDR (`pxGrid 2.0` vs `ClearPass Extensions`).',
        'Ograniczenia platformy: klastry ClearPass skalują się czysto jednorodnymi węzłami Subscribers do ~20+ maszyn (Publisher to pojedynczy mistrz zapisu; automatyczne przełączenie na standby Publisher wymaga starannego quorum/fencingu DB), natomiast klastry ISE skalują się do 50 PSN (`500K–2M` hostów) dzięki ścisłej separacji person. Z drugiej strony ISE wymaga subskrypcji `Advantage`/`Premier` dla funkcji zawartych w wieczystych/Access pakietach ClearPass, podczas gdy ClearPass nie ma natywnego zarządzania macierzami inline `TrustSec` `CMD`.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie przenoś ślepo modularnej polityki ClearPass `Evaluate All` do ISE bez rozpisania nakładających się kombinacji! W ClearPass 4 niezależne reguły Role Mapping + Enforcement łączą się dynamicznie (`Corp + Compliant + Contractor + BuildingA`); w domyślnej ewaluacji First-Match w ISE umieszczenie ogólnej reguły nad bardziej szczegółowym warunkiem złożonym po cichu przesłania głębsze atrybuty.',
        'Deterministyczny rollback: podczas translacji polityk lub testów porównawczych utrzymuj na przełącznikach `aaa group server radius` z deterministycznymi profilami zapasowymi (tryb `Monitor Mode` na szafach pilotażowych) oraz wyeksportuj pełne kopie zapasowe XML/JSON polityk zarówno z ISE (`Backup`), jak i ClearPass (`Service Export XML`) przed edycją kolejności reguł produkcyjnych.'
      ],
      cliTitles: [
        'Równoważność atrybutów egzekwowania RADIUS: ISE (`dACL`+`SGT`) kontra ClearPass (`DUR`+`VSA`)',
        'Polecenia inspekcji aktywnych sesji na obu platformach + symulowany wynik (Simulated Output)'
      ],
      expected:
        'Simulated evidence: zestawienie żywego wyniku z Catalyst 9300 (`Cisco-AVPair` `dACL` + `SGT 10`) oraz AOS-CX (`HPE-CPPM-Role` `DUR` pobrana przez HTTPS) potwierdza identyczny parytet autoryzacji użytkownika/urządzenia wyrażony natywnym prymitywem ASIC każdego dostawcy.',
      comparisonTable: {
        title: 'Wewnętrzna architektura Cisco ISE 3.4 kontra HPE Aruba ClearPass 6.12',
        headers: ['Oś architektoniczna', 'Cisco ISE 3.4', 'HPE Aruba ClearPass (CPPM 6.12)'],
        rows: [
          ['Struktura potoku polityk', '`Policy Set` -> `AuthC` -> `AuthZ` (domyślnie First-Match)', '`Service` -> `Auth` -> `Role Mapping` -> `Enforcement` (`Evaluate All`)'],
          ['Prymityw egzekwowania na przełączniku', 'Wewnętrzne `dACL`, `TrustSec SGT`/`SGACL`, `VLAN`', '`DUR` (pobieranie HTTPS AOS-CX), `Aruba-User-Role`, `Filter-Id`/`VLAN`'],
          ['Model person klastra', 'Dedykowane `PAN` (2), `MnT` (2), `PSN` (do 50), `pxGrid`', 'Jednorodne `Publisher` + `Subscribers` + `Insight`'],
          ['TACACS+ Device Admin', 'Wymaga osobnej licencji dodatkowej `Device Admin`', 'Usługa TACACS+ wbudowana w standardową licencję Access'],
          ['Dopasowanie do ekosystemu', 'Najgłębsze w środowiskach Cisco Catalyst/SD-Access/FTD', 'Najsilniejszy ekosystem szablonów/Extension niezależny od dostawcy']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po przeniesieniu polityki ClearPass `Evaluate All` na reguły autoryzacji Cisco ISE uwierzytelnione laptopy poprawnie dostają VLAN 110, lecz po cichu pomijane są ich restrykcyjne `dACL` lub `SGT`',
          causes: [
            'Inżynier utworzył dwie osobne reguły autoryzacji ISE (jedną nadającą VLAN 110, drugą niżej nadającą `dACL`/`SGT`), a domyślna ocena First-Match w ISE zatrzymała się na Regule 1.'
          ],
          resolution: [
            'Połącz VLAN, `dACL` i `SGT` wewnątrz jednego złożonego ISE `Authorization Profile` zwracanego przez dopasowaną regułę Authorization (lub jawnie uporządkuj reguły od najbardziej szczegółowej w dół).'
          ]
        },
        {
          symptom:
            'ClearPass uwierzytelnia port przełącznika AOS-CX przez `EAP-TLS` (`Access Tracker: Accept`), jednak przełącznik odrzuca ruch z komunikatem `Role Download Failed`',
          causes: [
            'AOS-CX nie mógł zestawić połączenia HTTPS (`TCP/443`) z powrotem do ClearPass Publisher/Subscriber przy użyciu skonfigurowanych poświadczeń/certyfikatu zaufania, aby pobrać `Downloadable User Role` (`DUR`).'
          ],
          resolution: [
            'Sprawdź `show port-access role clearpass` na AOS-CX, zweryfikuj zaufanie do certyfikatu HTTPS ClearPass (`crypto pki` / `EST`) i dane logowania pobierania `DUR` na przełączniku oraz potwierdź dopuszczenie TCP/443 z IP zarządzania przełącznika do ClearPass.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym wieloprofilowa polityka Enforcement Policy (`Evaluate All`) w ClearPass różni się architektonicznie od modelu oceny autoryzacji Policy Set w Cisco ISE?',
          a: 'ClearPass `Evaluate All` pozwala wielu niezależnym regułom Enforcement zadziałać jednocześnie w jednej sesji — czysto łącząc profil VLAN, Downloadable User Role (`DUR`) i zewnętrzną aktualizację kontekstu REST/SIEM. ISE `Authorization Policy` domyślnie działa w trybie First-Match, wymagając spakowania wszystkich atrybutów (`VLAN + dACL + SGT`) w jeden `Authorization Profile` lub starannego uporządkowania reguł złożonych od najwęższych do ogólnych.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj sposób, w jaki Endpoint Identity Groups + Profiler Attributes w Cisco ISE śledzą stan i przynależność urządzenia względem Endpoints Repository + tagów Role Mapping w ClearPass.',
          a: 'ISE kategoryzuje urządzenia w hierarchiczne `Endpoint Identity Groups` (`Profiled`, `RegisteredDevices`, `OT_PLCs`) z użyciem reguł `Certainty Factor` profilera i ocenia je wprost w `AuthZ`. ClearPass przechowuje dowolne pary klucz/wartość w jednym repozytorium SQL `Endpoints` i dynamicznie tłumaczy je w czasie rzeczywistym na wewnętrzne tagi `[Tips:Role]` przez `Role Mapping` przed etapem Enforcement.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ClearPass skaluje TACACS+ i RADIUS w środowiskach wielowendorowych przy mniejszej liczbie dodatków licencyjnych, podczas gdy Cisco ISE przoduje w jednorodnych sieciach TrustSec / SD-Access?',
          a: 'ClearPass łączy `TACACS+` Device Admin oraz niezależne od dostawcy słowniki `DUR`/RADIUS bezpośrednio w rdzeniu architektury Access, obniżając próg wdrożenia w mieszanych sieciach Aruba/Cisco/Juniper. Cisco ISE wymaga osobnych warstw `Device Admin` i `Advantage`/`Premier`, lecz odblokowuje natywne `TrustSec SGT` (`CMD`/`VXLAN-GPO`/`SXP`), `SD-Access` oraz `Cyber Vision pxGrid` na układach ASIC Cisco.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas oceny architektonicznej RFP między Cisco ISE 3.4 a Aruba ClearPass 6.12 jakie konkretne wymagania obciążeń (SGT/SD-Access kontra wielowendorowe DUR/licencjonowanie TACACS+) przesądzają o utracie równowagi funkcjonalnej?',
          a: 'Przewagę zyskuje **Cisco ISE**, jeśli klient wymaga natywnego propagowania inline `TrustSec SGT` (`0x8909` CMD / `SD-Access`), synchronizacji zasobów OT `Cisco Cyber Vision pxGrid` lub natywnego egzekwowania SGT na `FTD`. Przewagę zyskuje **Aruba ClearPass**, jeśli kampus miesza `AOS-CX` (`DUR`) + `AOS-10` + przełączniki `Cisco`/`Juniper` przy rozbudowanym `TACACS+` i integracjach SIEM/ServiceNow pod ścisłym reżimem CAPEX/OPEX.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odwzorowanie dwuatrybutowej polityki ClearPass na równoważny ISE Policy Set',
        objectives: [
          'Przekształcić modularną politykę ClearPass `Role Mapping + Evaluate All` w deterministyczny First-Match ISE `Policy Set`.',
          'Porównać atrybuty RADIUS VSA w `Access-Accept` generowane dla Catalyst oraz AOS-CX.'
        ],
        steps: [
          'Weź przykładową politykę ClearPass zwracającą `VLAN 110` + `DUR` + `Reauth 28800` w dwóch regułach i prześledź efekt naiwnego skopiowania jako dwie oddzielne reguły w ISE.',
          'Zbuduj skonsolidowany ISE `Authorization Profile` łączący `VLAN 110`, `DACL_CORP`, `SGT 10` i `Session-Timeout 28800`.',
          'Zweryfikuj symulowane pakiety RADIUS Access-Accept z oczekiwaniami zarówno dla Catalyst `show access-session`, jak i ClearPass Access Tracker.'
        ]
      }
    }
  );

  // =========================================================================
  // 17. ise-clearpass-migration-multivendor-lan
  // =========================================================================
  regTopic(
    'cisco',
    'ise-clearpass-migration-multivendor-lan',
    {
      title: 'Двонаправлена міграція та співіснування NAC: Cisco ISE <-> Aruba ClearPass у мультивендорних LAN',
      designBrief:
        'Виконуйте міграції без простоїв між Cisco ISE та Aruba ClearPass у мультивендорних LAN, відокремивши переключення NAC від заміни комутаторів, зберігши сертифікати EAP-TLS через узгоджений PKI/SAN, підтримуючи співіснування `dynamic-author` обох NAC і транслюючи `dACLs`/`SGTs` <-> `DURs`/`Filter-Id`.',
      overview:
        'Злиття компаній та оновлення обладнання регулярно змушують мігрувати тисячі пристроїв між **Cisco ISE** і **HPE Aruba ClearPass** у змішаних LAN на базі Cisco Catalyst, Aruba AOS-CX та Juniper EX. Спроба «Великого вибуху» за вихідні — одночасно замінити комутатори І перенести платформу NAC — накладає площини відмов, доки розбір несправностей не стане неможливим. Міграція без простоїв відокремлює **переключення політик NAC** від **оновлення заліза комутаторів**, зберігає наявні сертифікати `EAP-TLS` кожного пристрою шляхом імпорту ідентичного ланцюжка довіри Enterprise Root/Sub-CA та відповідних правил видобування `SAN`/`UPN` на цільовому NAC, перекладає Cisco `dACLs`/`SGTs` у ClearPass `DURs` або вендор-нейтральні `Filter-Id` ACL і проводить співіснування двох NAC сайт за сайтом.',
      keyConcepts: [
        {
          term: 'Відокремлення міграції платформи NAC від оновлення заліза комутаторів',
          detail:
            'Мігруйте покомутаторно або побудинково у дві ізольовані фази робіт: спершу переключіть `aaa group server radius` наявних комутаторів Catalyst з ISE -> ClearPass (або навпаки), поки фізичні кабелі й VLAN лишаються замороженими; тижнями пізніше чисто оновіть залізо доступу вже на перевіреному цільовому NAC. Якщо щось піде не так у ніч переключення, повернення одного рядка `aaa group` відновлює старий NAC за 30 секунд.'
        },
        {
          term: 'Збереження сертифікатів `EAP-TLS` без перевипуску (`CA Chain` + `SAN`/`UPN`)',
          detail:
            'Пристрої НІКОЛИ не потребуватимуть нових клієнтських сертифікатів, якщо в ніч переходу виконуються три правила PKI: (1) як ISE (`Trusted Certificates`), так і ClearPass (`Certificate Trust List`) довіряють точно тим самим Enterprise Root + Issuing Sub-CA + шляхам `CRL`/`OCSP`; (2) обидва серверні сертифікати `RADIUS` NAC довірені клієнтами (видані тим самим Enterprise CA АБО внесені до списку Trusted RADIUS Server Names у GPO/Intune); і (3) обидві платформи витягують ідентичне поле `SAN` (`UPN` / `DNS` / `GUID`) для запиту до AD/Entra.'
        },
        {
          term: 'Трансляція ISE `dACLs` і `SGTs` <-> ClearPass `DURs` і `Filter-Id`',
          detail:
            'ClearPass не може нативно видавати пропрієтарні Cisco `TrustSec SGTs` (без ручних обхідних AVPair), а ISE не може нативно генерувати HTTPS-пакети AOS-CX `DUR`. Під час мультивендорних міграцій стандартизуйте примус на **Dynamic VLANs + локально підготовлених `Filter-Id` ACL** (або перекладіть ISE `dACLs` -> ClearPass `Cisco-AVPair = ip:inacl#...` для комутаторів Catalyst і `DUR` для комутаторів AOS-CX) до перемикання `RADIUS` server-groups.'
        },
        {
          term: 'Побудинкове співіснування двох NAC (`dynamic-author` та спільна синхронізація `Endpoints`)',
          detail:
            'Протягом 6-місячного переходу по сайтах і ISE, і ClearPass працюють паралельно: утримуйте ОБИДВА списки IP платформ усередині `aaa server radius dynamic-author` під час вікон переходу, щоб CoA ніколи не губився на межі міграції, синхронізуйте переліки відомих пристроїв `MAB` через нічний скрипт Python/REST API (`ISE ERS` <-> `ClearPass REST API`) та моніторте обидві панелі, щоб helpdesk знав власника кожної будівлі.'
        },
        {
          term: 'Узгодження словників профілювання і CoA (`Device Sensor` проти `IP Helper`)',
          detail:
            'Комутатори Cisco живлять профілювання ISE через TLV-атрибути `device-sensor` у RADIUS accounting, тоді як ClearPass часто покладається на пересилання DHCP `ip helper-address` (`UDP/67`) + SNMP + атрибути `Cisco-AVPair` RADIUS. Увімкніть `ip helper-address <ClearPass-IP>` на SVI (або перевірте, що ClearPass розбирає атрибути обліку `device-sensor`) ДО перемикання будівель, щоб принтери/камери не провалилися в `Unknown`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: прихована причина №1 збоїв під час переходу ISE <-> ClearPass — це **Привʼязка клієнтським саплікантом імені серверного сертифіката RADIUS**! Windows GPO (`Validate server certificate` -> `Connect to these servers: ise-psn*.corp.example`) або Wi-Fi профілі Intune часто жорстко фіксують FQDN старих сертифікатів ISE PSN. Перед переключенням хоча б одного комутатора на ClearPass (або ISE) переконайтеся, що `EAP`-сертифікат нового NAC містить `SAN` під закріплений доменний шаблон (або оновіть `Trusted Server Names` у GPO/Intune за 30 днів наперед, щоб ноутбуки довіряли і `*.ise.corp.example`, і `*.cppm.corp.example`).',
        'Передумови: експортуйте й синхронізуйте групи ідентичності `MAB` (`printers`, `cameras`, `OT`) через REST API між вихідним і цільовим NAC; імпортуйте повний ланцюжок Enterprise Root + Sub-CA з ідентичними налаштуваннями `OCSP`/`CRL` на цільовий NAC; додайте IP серверів цільового NAC до `aaa server radius dynamic-author` і фаєрволів (`UDP 1812/1813/1700`, `TCP 443` для DUR); проведіть 2-тижневу обкатку пілотної будівлі в Monitor Mode на новому NAC.',
        'Обмеження платформи: коли ClearPass автентифікує комутатор Cisco Catalyst 9300 за допомогою завантажуваних ACL `Cisco-AVPair` (`ip:inacl#1=...`), памʼятайте, що ClearPass передає рядки ACE поштучно всередині RADIUS `Access-Accept` (на відміну від попередньо завантажуваного шаблону `ACS:CiscoSecure-Defined-ACL` в ISE) — дуже довгі списки `inacl` ризикують впертися у 4096-байтний ліміт пакета RADIUS, якщо не використовувати локально розміщені на комутаторі `Filter-Id` ACL.',
        'Попередження про операційний ризик: НІКОЛИ не переключайте портали `Guest CWA` або DNS-імена `RADIUS` VIP (`guest.corp.example`) тієї самої ночі, що й корпоративні дротові комутатори `802.1X`, без попереднього дренування наявних сесій `GuestEndpoints` — старий комутатор, націлений на ISE, не зможе обробити `CoA` від ClearPass (і навпаки), залишаючи активних гостей застряглими до завершення таймера сесії.',
        'Детермінований відкат: тримайте застарілий NAC (`ISE` або `ClearPass`) повністю робочим і ліцензованим упродовж усіх хвиль міграції; на комутаторах Catalyst збережіть обидві групи `ISE_PROD_GRP` і `CPPM_PROD_GRP` у конфігурації IOS-XE, щоб повернення проблемної будівлі вимагало ЛИШЕ переключення посилань `aaa authentication/authorization` group назад (`< 30 seconds`) та очищення завислих сесій.'
      ],
      cliTitles: [
        'Catalyst 9300: шаблон співіснування двох NAC і 1-рядкового переключення/відкату',
        'Верифікація мультивендорного доступу після переключення + модельований вивід (Simulated Output)'
      ],
      expected:
        'Simulated evidence: попередня підготовка `ISE_PROD_GRP` і `CPPM_PROD_GRP` зі спільними записами `dynamic-author` дозволяє `C9300-BLDG8` чисто перемкнутися на `CPPM-SUB-01` (`10.200.60.21`) — автентифікуючи наявні `EAP-TLS` ноутбуки (`99.7%` успіху) зі збереженими сертифікатами AD CS і застосовуючи `Filter-Id = ACL_CORP_DATA`.',
      comparisonTable: {
        title: 'Довідник трансляції політик і атрибутів ISE <-> ClearPass',
        headers: ['Вихідний примітив (ISE)', 'Цільовий еквівалент (ClearPass)', 'Застереження при міграції'],
        rows: [
          ['`dACL` (`CiscoSecure-Defined-ACL`)', '`Filter-Id` (локальний ACL) або `ip:inacl#` VSA', '`ip:inacl#` впирається в ліміт 4KB RADIUS при великих ACL; `Filter-Id` масштабується чисто'],
          ['`TrustSec SGT` (`cts:security-group-tag`)', 'AOS-CX `DUR` (`HPE-CPPM-Role`) або VLAN+ACL', 'Немає нативної матриці `CMD 0x8909` SGT у ClearPass; перепроєктуйте у VLAN/VRF/DUR'],
          ['`Certificate Auth Profile` (`SAN` UPN)', 'Метод автентифікації `EAP-TLS` + `Certificate` Trust', 'Звірте ідентичне поле `SAN`/`CN` і суворість `OCSP`/`CRL`'],
          ['`Device Sensor` (TLV `RADIUS Acct`)', '`ip helper-address` DHCP + SNMP + RADIUS', 'Додайте `ip helper-address <CPPM>` на SVI до переключення профілювання']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Одразу після переключення комутаторів Будівлі 5 із ISE на ClearPass 100% корпоративних ноутбуків Windows не проходять `EAP-TLS` із помилкою `"RADIUS Server Certificate Not Trusted"`, попри те що новий сертифікат ClearPass підписано тим самим Enterprise CA',
          causes: [
            'GPO Windows Wired/Wireless 802.1X містив явний список `Connect to these servers` (`ise-psn01.corp.example;ise-psn02.corp.example`), відхиляючи нове імʼя хоста SAN `cppm01.corp.example` від ClearPass.'
          ],
          resolution: [
            'Оновіть список `Trusted Server Names` у GPO/Intune (`*.corp.example` або додайте `cppm*.corp.example` поряд із `ise-psn*.corp.example`) ДО перемикання комутаторів, або видайте міграційний SAN, що відповідає схваленому wildcard/FQDN.'
          ]
        },
        {
          symptom:
            'IP-камери та контролери перепусток чисто проходять MAB на ClearPass після переключення, але потрапляють у `Default_Quarantine` замість `Camera_VLAN`',
          causes: [
            'На SVI комутаторів не вистачало `ip helper-address` для пересилання DHCP Option 55/60 до ClearPass, АБО експортовані з ISE записи MAB Endpoint не мали відповідних тегів `Endpoint Category` у ClearPass.'
          ],
          resolution: [
            'Синхронізуйте перевірені MAC-адреси MAB та ролі пристроїв через API до репозиторію `Endpoints` ClearPass перед переходом і налаштуйте `ip helper-address <CPPM_VIP>` на SVI доступу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як структурувати хвилі по-сайтового переключення RADIUS server-group і спільні ланцюжки довіри PKI при відокремленні міграції NAC (ISE <-> ClearPass) від заміни заліза комутаторів?',
          a: 'Спочатку мігруйте політику NAC, доки обладнання й VLAN комутаторів заморожені: заздалегідь підготуйте як `ISE_PROD_GRP`, так і `CPPM_PROD_GRP` на наявних комутаторах, внесіть обидві платформи до `dynamic-author`, вирівняйте PKI Trust Lists, щоб клієнти приймали обидва серверні сертифікати, і переключайте будівлі одну за одною зміною лише привʼязки `aaa group` — зберігаючи 30-секундний однорядковий відкат до будь-якої майбутньої заміни комутаторів.',
          difficulty: 'Principal'
        },
        {
          q: 'Які поля видобування сертифіката X.509 (SAN UPN проти CN, EKU та політики CRL/OCSP responder) мають збігатися один-в-один між ISE Certificate Authentication Profiles і методами автентифікації ClearPass, щоб уникнути масових відмов 802.1X у ніч переходу?',
          a: 'Перевірте чотири точні паритети: (1) повний Root + Issuing Sub-CA встановлено в обох сховищах довіри, (2) ідентичне видобування субʼєкта (`SAN:PrincipalName` / `SAN:DNS` проти `CN`), що відповідає пошуку облікових записів в AD/Entra, (3) однакова обробка `EKU` (`Client Authentication`) та (4) узгоджена строгість `OCSP`/`CRL` (soft-fail проти strict) плюс вирівнювання GPO `Trusted RADIUS Server Name`.',
          difficulty: 'Principal'
        },
        {
          q: 'При міграції кампуса Catalyst 9300 із Cisco ISE на Aruba ClearPass чому TrustSec SGT і Cisco dACL потребують явної трансляції до перемикання цільових серверів RADIUS?',
          a: 'ClearPass нативно не керує матрицями Cisco TrustSec `SGACL` чи пропрієтарним протоколом завантаження `ACS:CiscoSecure-Defined-ACL` `dACL` в ISE. До переходу замініть `SGTs` і `dACLs` стандартними `Filter-Id` ACL, заздалегідь розміщеними на комутаторах Catalyst, динамічними VLAN або компактними `ip:inacl#` VSA (а пізніше `DUR` при міграції комутаторів на AOS-CX).',
          difficulty: 'Senior'
        },
        {
          q: 'Під час 6-місячного вікна побудинкового співіснування, коли половина будівель працює на ISE, а половина на ClearPass, як запобігти збоям CoA та розсинхронізації даних профілювання пристроїв?',
          a: 'Утримуйте всі активні IP ISE PSN і ClearPass Subscriber одночасно довіреними в `aaa server radius dynamic-author` на перехідних комутаторах, додайте копії `ip helper-address` у бік ClearPass паралельно з ISE `Device Sensor` та налаштуйте автоматичну нічну синхронізацію через REST API для підтримання узгодженості баз ідентичності `MAB` на обох платформах.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання переходу комутатора Dual-NAC без перевипуску сертифікатів і 30-секундний відкат',
        objectives: [
          'Переконатися, що пристрої `EAP-TLS` чисто автентифікуються як через `ISE_PROD_GRP`, так і через `CPPM_PROD_GRP` із одним спільним Enterprise CA.',
          'Відпрацювати атомарне 1-рядкове переключення `aaa` server-group та аварійний відкат.'
        ],
        steps: [
          'Налаштуйте обидві групи `ISE_PROD_GRP` і `CPPM_PROD_GRP` та обидва записи `dynamic-author` на лабораторному Catalyst 9300; переконайтеся, що GPO/тестовий саплікант довіряє обом серверним іменам RADIUS.',
          'Автентифікуйте тестовий ноутбук через `EAP-TLS` на ISE, потім перемкніть `aaa authentication/authorization/accounting` на `CPPM_PROD_GRP` і виконайте `clear access-session`.',
          'Підтвердьте безшовну переавтентифікацію (застосовано `Filter-Id`) без зміни сертифіката на ноутбуці, після чого виконайте 30-секундний відкат назад на `ISE_PROD_GRP`.'
        ]
      }
    },
    {
      title: 'Dwukierunkowa migracja i współistnienie NAC: Cisco ISE <-> Aruba ClearPass w wielowendorowych sieciach LAN',
      designBrief:
        'Realizuj bezprzestojowe migracje między Cisco ISE a Aruba ClearPass w wielowendorowych sieciach LAN poprzez oddzielenie przełączenia NAC od wymiany przełączników, zachowanie certyfikatów EAP-TLS przez zgodne PKI/SAN, utrzymanie współistnienia `dynamic-author` obu NAC oraz tłumaczenie `dACLs`/`SGTs` <-> `DURs`/`Filter-Id`.',
      overview:
        'Fuzje oraz wymiany sprzętu często wymuszają migrację tysięcy urządzeń między **Cisco ISE** a **HPE Aruba ClearPass** w mieszanych sieciach LAN złożonych z Cisco Catalyst, Aruba AOS-CX i Juniper EX. Próba weekendowego „Big Bangu” — jednoczesnej wymiany przełączników ORAZ migracji platformy NAC — nakłada płaszczyzny awarii, uniemożliwiając sprawną diagnostykę. Migracja bez przestojów oddziela **przełączenie polityki NAC** od **wymiany sprzętu przełączników**, zachowuje istniejące certyfikaty `EAP-TLS` każdego punktu końcowego przez zaimportowanie identycznego łańcucha zaufania Enterprise Root/Sub-CA i pasujących reguł ekstrakcji `SAN`/`UPN` na docelowym NAC, tłumaczy Cisco `dACLs`/`SGTs` na ClearPass `DURs` lub niezależne od dostawcy listy ACL `Filter-Id` oraz prowadzi współistnienie dwóch systemów NAC lokalizacja po lokalizacji.',
      keyConcepts: [
        {
          term: 'Rozdzielenie migracji platformy NAC od wymiany sprzętu przełączników',
          detail:
            'Migruj przełącznik po przełączniku lub budynek po budynku w dwóch odizolowanych etapach prac: najpierw przepnij `aaa group server radius` istniejących przełączników Catalyst z ISE -> ClearPass (lub odwrotnie), pozostawiając okablowanie i VLAN zamrożone; tygodnie później wymień sprzęt brzegowy w oparciu o zweryfikowany już docelowy NAC. Jeśli cokolwiek zawiedzie w noc przełączenia, cofnięcie jednego wiersza `aaa group` przywraca poprzedni NAC w 30 sekund.'
        },
        {
          term: 'Zachowanie certyfikatów `EAP-TLS` bez ponownego wystawiania (`CA Chain` + `SAN`/`UPN`)',
          detail:
            'Punkty końcowe NIGDY nie będą potrzebowały nowych certyfikatów klienckich, jeśli w noc przełączenia spełnione są trzy reguły PKI: (1) zarówno ISE (`Trusted Certificates`), jak i ClearPass (`Certificate Trust List`) ufają dokładnie tym samym Enterprise Root + Issuing Sub-CA + ścieżkom `CRL`/`OCSP`; (2) oba serwerowe certyfikaty `RADIUS` NAC są zaufane przez klientów (wystawione przez to samo Enterprise CA LUB wpisane na listę Trusted RADIUS Server Names w GPO/Intune); oraz (3) obie platformy odczytują identyczne pole `SAN` (`UPN` / `DNS` / `GUID`) do odpytania AD/Entra.'
        },
        {
          term: 'Tłumaczenie ISE `dACLs` i `SGTs` <-> ClearPass `DURs` i `Filter-Id`',
          detail:
            'ClearPass nie potrafi natywnie rozsyłać własnościowych Cisco `TrustSec SGTs` (bez ręcznych obejść AVPair), a ISE nie generuje natywnie ładunków HTTPS AOS-CX `DUR`. Podczas migracji wielowendorowych ustandaryzuj egzekwowanie na **Dynamic VLANs + lokalnie przygotowanych ACL `Filter-Id`** (lub przetłumacz ISE `dACLs` -> ClearPass `Cisco-AVPair = ip:inacl#...` dla Catalyst i `DUR` dla AOS-CX) przed zmianą grup serwerów `RADIUS`.'
        },
        {
          term: 'Współistnienie dwóch NAC lokalizacja po lokalizacji (`dynamic-author` i synchronizacja `Endpoints`)',
          detail:
            'Podczas 6-miesięcznego okresu przejściowego oba systemy ISE i ClearPass pracują równolegle: utrzymuj OBA adresy IP platform w `aaa server radius dynamic-author` podczas okien przełączania, aby CoA nigdy nie przepadł w trakcie migracji, synchronizuj listy znanych urządzeń `MAB` nocnym skryptem Python/REST API (`ISE ERS` <-> `ClearPass REST API`) i monitoruj oba panele, aby helpdesk wiedział, który system obsługuje dany budynek.'
        },
        {
          term: 'Uzgodnienie słowników profilowania i CoA (`Device Sensor` kontra `IP Helper`)',
          detail:
            'Przełączniki Cisco zasilają profilowanie ISE atrybutami TLV `device-sensor` w RADIUS accounting, podczas gdy ClearPass często opiera się na przekazywaniu DHCP `ip helper-address` (`UDP/67`) + SNMP + atrybutach `Cisco-AVPair` RADIUS. Włącz `ip helper-address <ClearPass-IP>` na interfejsach SVI (lub zweryfikuj parsowanie atrybutów `device-sensor` przez ClearPass) PRZED przełączeniem budynków, aby drukarki i kamery nie spadły do `Unknown`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: ukrytą przyczyną nr 1 awarii podczas przejścia ISE <-> ClearPass jest **przypięcie nazwy certyfikatu serwera RADIUS po stronie suplikanta**! Windows GPO (`Validate server certificate` -> `Connect to these servers: ise-psn*.corp.example`) lub profile Wi-Fi Intune często przypinają dokładną nazwę FQDN starych certyfikatów ISE PSN. Przed przełączeniem choćby jednego przełącznika na ClearPass (lub ISE) dopilnuj, aby certyfikat `EAP` nowego NAC zawierał `SAN` zgodny z przypiętym wzorcem domeny (lub zaktualizuj listę `Trusted Server Names` w GPO/Intune z 30-dniowym wyprzedzeniem, aby laptopy ufały zarówno `*.ise.corp.example`, jak i `*.cppm.corp.example`).',
        'Warunki wstępne: wyeksportuj i zsynchronizuj grupy tożsamości `MAB` (`printers`, `cameras`, `OT`) przez REST API między źródłowym a docelowym NAC; zaimportuj kompletny łańcuch Enterprise Root + Sub-CA z identycznymi ustawieniami `OCSP`/`CRL` na docelowy NAC; dopisz adresy IP docelowego NAC do `aaa server radius dynamic-author` oraz na zaporach (`UDP 1812/1813/1700`, `TCP 443` dla DUR); przeprowadź 2-tygodniowy okres próbny w budynku pilotażowym w Monitor Mode na nowym NAC.',
        'Ograniczenia platformy: gdy ClearPass uwierzytelnia przełącznik Cisco Catalyst 9300 przy użyciu pobieranych list ACL `Cisco-AVPair` (`ip:inacl#1=...`), pamiętaj, że ClearPass wysyła wpisy ACE linia po linii wewnątrz pakietu RADIUS `Access-Accept` (w przeciwieństwie do pobieranego szablonu `ACS:CiscoSecure-Defined-ACL` w ISE) — bardzo długie listy `inacl` mogą przekroczyć limit 4096 bajtów pakietu RADIUS, jeśli nie zastosuje się lokalnych ACL `Filter-Id` na przełączniku Catalyst.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie przełączaj portali `Guest CWA` ani rekordów DNS VIP `RADIUS` (`guest.corp.example`) tej samej nocy co firmowych przełączników przewodowych `802.1X` bez opróżnienia trwających sesji `GuestEndpoints` — stary przełącznik kierujący ruch do ISE nie obsłuży `CoA` wysłanego z ClearPass (i odwrotnie), pozostawiając aktywnych gości zablokowanych aż do wygaśnięcia sesji.',
        'Deterministyczny rollback: utrzymuj poprzedni NAC (`ISE` lub `ClearPass`) w pełni sprawny i licencjonowany przez wszystkie fale migracji; na przełącznikach Catalyst zachowaj zarówno `ISE_PROD_GRP`, jak i `CPPM_PROD_GRP` zdefiniowane w konfiguracji IOS-XE, aby wycofanie problematycznego budynku wymagało WYŁĄCZNIE przestawienia odwołania grupy `aaa authentication/authorization` z powrotem (`< 30 sekund`) i wyczyszczenia zawieszonych sesji.'
      ],
      cliTitles: [
        'Catalyst 9300: szablon współistnienia dwóch NAC oraz jednowierszowego przełączenia/rollbacku',
        'Weryfikacja wielowendorowego dostępu po przełączeniu + symulowany wynik (Simulated Output)'
      ],
      expected:
        'Simulated evidence: wcześniejsze przygotowanie `ISE_PROD_GRP` i `CPPM_PROD_GRP` ze wspólnymi wpisami `dynamic-author` pozwala `C9300-BLDG8` czysto przełączyć się na `CPPM-SUB-01` (`10.200.60.21`) — uwierzytelniając istniejące laptopy `EAP-TLS` (`99.7%` skuteczności) z zachowanymi certyfikatami AD CS i egzekwując `Filter-Id = ACL_CORP_DATA`.',
      comparisonTable: {
        title: 'Przewodnik translacji polityk i atrybutów ISE <-> ClearPass',
        headers: ['Prymityw źródłowy (ISE)', 'Odpowiednik docelowy (ClearPass)', 'Zastrzeżenie migracyjne'],
        rows: [
          ['`dACL` (`CiscoSecure-Defined-ACL`)', '`Filter-Id` (lokalny ACL) lub `ip:inacl#` VSA', '`ip:inacl#` uderza w limit 4KB RADIUS przy dużych ACL; `Filter-Id` skaluje się czysto'],
          ['`TrustSec SGT` (`cts:security-group-tag`)', 'AOS-CX `DUR` (`HPE-CPPM-Role`) lub VLAN+ACL', 'Brak natywnej macierzy `CMD 0x8909` SGT w ClearPass; przebuduj na VLAN/VRF/DUR'],
          ['`Certificate Auth Profile` (`SAN` UPN)', 'Metoda uwierzytelniania `EAP-TLS` + `Certificate` Trust', 'Zweryfikuj identyczne pole `SAN`/`CN` i restrykcyjność `OCSP`/`CRL`'],
          ['`Device Sensor` (TLV `RADIUS Acct`)', '`ip helper-address` DHCP + SNMP + RADIUS', 'Dodaj `ip helper-address <CPPM>` na SVI przed przełączeniem profilowania']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Natychmiast po przełączeniu przełączników Budynku 5 z ISE na ClearPass 100% firmowych laptopów Windows odrzuca `EAP-TLS` z komunikatem `"RADIUS Server Certificate Not Trusted"`, mimo że nowy certyfikat ClearPass wystawiło to samo Enterprise CA',
          causes: [
            'Polityka GPO Windows Wired/Wireless 802.1X zawierała jawną listę `Connect to these servers` (`ise-psn01.corp.example;ise-psn02.corp.example`), odrzucając nową nazwę SAN `cppm01.corp.example` prezentowaną przez ClearPass.'
          ],
          resolution: [
            'Zaktualizuj listę `Trusted Server Names` w GPO/Intune (`*.corp.example` lub dopisz `cppm*.corp.example` obok `ise-psn*.corp.example`) PRZED przełączeniem przełączników albo wystaw migracyjny SAN pasujący do zatwierdzonej nazwy wildcard/FQDN.'
          ]
        },
        {
          symptom:
            'Kamery IP i kontrolery kontroli dostępu przechodzą MAB w ClearPass po przełączeniu, lecz trafiają do `Default_Quarantine` zamiast `Camera_VLAN`',
          causes: [
            'Na interfejsach SVI przełączników brakowało `ip helper-address` przekazującego DHCP Option 55/60 do ClearPass LUB wyeksportowane z ISE rekordy MAB Endpoint nie posiadały dopasowanych tagów `Endpoint Category` w ClearPass.'
          ],
          resolution: [
            'Zsynchronizuj zweryfikowane adresy MAC MAB oraz role urządzeń przez API do repozytorium `Endpoints` w ClearPass przed migracją i skonfiguruj `ip helper-address <CPPM_VIP>` na SVI dostępowych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak zaplanować fale przełączania grup serwerów RADIUS lokalizacja po lokalizacji i wspólne łańcuchy zaufania PKI przy rozdzieleniu migracji NAC (ISE <-> ClearPass) od wymiany sprzętu przełączników?',
          a: 'Najpierw zmigruj politykę NAC, gdy sprzęt i VLAN przełączników są zamrożone: przygotuj z wyprzedzeniem zarówno `ISE_PROD_GRP`, jak i `CPPM_PROD_GRP` na istniejących przełącznikach, wpisz obie platformy do `dynamic-author`, uzgodnij PKI Trust Lists dla obu certyfikatów serwerowych i przełączaj budynki pojedynczo, zmieniając tylko dowiązanie `aaa group` — zachowując 30-sekundowy jednowierszowy rollback przed późniejszą wymianą przełączników.',
          difficulty: 'Principal'
        },
        {
          q: 'Które pola ekstrakcji certyfikatów X.509 (SAN UPN vs CN, EKU oraz polityki respondera CRL/OCSP) muszą zgadzać się identycznie między ISE Certificate Authentication Profiles a metodami uwierzytelniania ClearPass, aby uniknąć masowej awarii 802.1X w noc przełączenia?',
          a: 'Zweryfikuj cztery ścisłe parytety: (1) pełny łańcuch Root + Issuing Sub-CA zainstalowany w obu magazynach zaufania, (2) identyczna ekstrakcja podmiotu (`SAN:PrincipalName` / `SAN:DNS` vs `CN`) zgodna z wyszukiwaniem w AD/Entra, (3) identyczna obsługa `EKU` (`Client Authentication`) oraz (4) spójna polityka `OCSP`/`CRL` (soft-fail vs strict) wraz z wyrównaniem GPO `Trusted RADIUS Server Name`.',
          difficulty: 'Principal'
        },
        {
          q: 'Podczas migracji kampusu Catalyst 9300 z Cisco ISE do Aruba ClearPass dlaczego TrustSec SGT oraz Cisco dACL wymagają jawnego przetłumaczenia przed zmianą docelowych serwerów RADIUS?',
          a: 'ClearPass nie zarządza natywnie macierzami Cisco TrustSec `SGACL` ani własnościowym protokołem pobierania `ACS:CiscoSecure-Defined-ACL` `dACL` z ISE. Przed przełączeniem zastąp `SGTs` i `dACLs` standardowymi listami ACL `Filter-Id` wgranymi wcześniej na przełączniki Catalyst, dynamicznymi VLAN lub zwięzłymi VSA `ip:inacl#` (a docelowo `DUR` po migracji przełączników na AOS-CX).',
          difficulty: 'Senior'
        },
        {
          q: 'W trakcie 6-miesięcznego okna współistnienia lokalizacji, gdy połowa budynków działa na ISE, a połowa na ClearPass, jak zapobiec błędom CoA i rozjazdowi danych profilowania urządzeń?',
          a: 'Utrzymuj wszystkie aktywne IP węzłów ISE PSN i ClearPass Subscriber jednocześnie zaufane pod `aaa server radius dynamic-author` na migrujących przełącznikach, dodaj kopie `ip helper-address` kierowane do ClearPass obok ISE `Device Sensor` oraz zaplanuj automatyczną nocną synchronizację przez REST API utrzymującą spójność baz urządzeń `MAB` na obu platformach.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przeprowadzenie przełączenia Dual-NAC na przełączniku bez wymiany certyfikatów i 30-sekundowy rollback',
        objectives: [
          'Zweryfikować, że urządzenia `EAP-TLS` uwierzytelniają się poprawnie zarówno wobec `ISE_PROD_GRP`, jak i `CPPM_PROD_GRP` na jednym wspólnym Enterprise CA.',
          'Przećwiczyć atomowe 1-wierszowe przełączenie grupy `aaa` oraz awaryjny rollback.'
        ],
        steps: [
          'Przygotuj wstępnie `ISE_PROD_GRP` i `CPPM_PROD_GRP` oraz oba wpisy `dynamic-author` na laboratoryjnym Catalyst 9300; potwierdź, że GPO/suplikant testowy ufa obu nazwom serwerów RADIUS.',
          'Uwierzytelnij testowy laptop przez `EAP-TLS` w ISE, następnie przełącz `aaa authentication/authorization/accounting` na `CPPM_PROD_GRP` i wykonaj `clear access-session`.',
          'Potwierdź płynne ponowne uwierzytelnienie (nałożony `Filter-Id`) bez ruszania certyfikatu na laptopie, po czym wykonaj 30-sekundowy rollback z powrotem na `ISE_PROD_GRP`.'
        ]
      }
    }
  );

  // =========================================================================
  // 18. ise-nac-post-cutover-slo-operations
  // =========================================================================
  regTopic(
    'cisco',
    'ise-nac-post-cutover-slo-operations',
    {
      title: 'Операційна експлуатація та управління SLO після переходу NAC: SLI затримки автентифікації, швидкість спалювання Dead-PSN, термін дії сертифікатів і Runbooks',
      designBrief:
        'Керуйте інфраструктурою Cisco ISE 3.4 на 50 сайтів / 2,000 комутаторів із дисципліною SRE: визначте SLI затримок автентифікації, раннє попередження про сплив сертифікатів (`< 45 days`), нічні аудити дрейфу на аварійні обходи `open`, ворота заморожування хвиль за Error-Budget і детерміновані Runbooks рівнів L1–L3.',
      overview:
        'Завершення розгортання `Closed Mode` на 50-й хвилі — це День 1 довготривалої експлуатації NAC, а не фінішна стрічка. Без чітких Service Level Objectives (SLOs) і автоматизованих перевірок дрейфу корпоративні інсталяції ISE непомітно деградують за 6–12 місяців: звернення в helpdesk залишають десятки портів назавжди в обході `authentication open`, непомічені сертифікати `EAP` або `Portal` наближаються до прострочення, розбіжність годинників AD ламає машинну автентифікацію, а розділи `/opt` на MnT підповзають до 90%. Керування 2,000-комутаторною платформою NAC через вимірювані **SLI** (`p95 тривалість завершення EAP-TLS`, `частка відмов відомих хостів`, `хвилини Dead-PSN`), **ворота змін Error-Budget** та **автоматичні нічні аудити дрейфу конфігурації** зберігає NAC надійним рік за роком.',
      keyConcepts: [
        {
          term: 'Змістовні SLI для NAC (`p95 Auth Latency`, `Non-Rogue Auth Fail %`, `Dead-PSN Ratio`)',
          detail:
            'Моніторинг самого лише «порт UDP/1812 відкритий» пропускає часткові деградації (brownouts), коли затримка AD або гальмування OCSP розтягують вхід `EAP-TLS` до `4.5 seconds` — зриваючи тайм-аути саплікантів. Відстежуйте три еталонні SLI через ISE MnT/SIEM + телеметрію комутаторів: (1) `p95 EAP-TLS Auth Latency < 400 ms`, (2) `MAB Latency < 150 ms` і (3) `Known-Endpoint Auth Failure Rate < 0.5%` (відфільтровуючи незареєстровані сторонні MAC, щоб зовнішній шум не маскував реальні збої AD/PKI).'
        },
        {
          term: 'Управління терміном дії сертифікатів ISE (`Admin`, `EAP`, `Portal`, `pxGrid`, `RadSec`)',
          detail:
            'Один-єдиний прострочений сертифікат `EAP Authentication` чи `Portal` на одному PSN миттєво спричиняє регіональний блекаут, щойно ноутбуки відхиляють TLS-рукостискання. Налаштуйте автоматичні System Alarms в ISE + зовнішні перевірки OpenSSL/REST API з попередженнями за **60, 45 і 30 днів до спливу** для КОЖНОГО сертифіката PSN/PAN/pxGrid І шаблонів Microsoft AD CS/Intune SCEP.'
        },
        {
          term: 'Нічний аудит дрейфу конфігурації NAC на 2,000 комутаторах',
          detail:
            'Під час нічних аварійних інцидентів інженери часто вводять `authentication open` або `no access-session closed` на робочому порту і забувають повернути назад. Запускайте автоматичний нічний аудит у режимі читання (Netmiko/Scrapli/RESTCONF), що позначає: (1) порти доступу без `PM_CAMPUS_IBNS2` або залишені в `open` без схваленого тегу винятку OT/AV, (2) `show aaa dead-clients > 0`, (3) відсутні `CRITICAL_DATA_TMPL` / `aaa-available` і (4) сплески `CoA NAK`.'
        },
        {
          term: 'Керування багатохвильовими впровадженнями та оновленнями ISE через Error-Budget',
          detail:
            'Привʼяжіть швидкість змін NAC безпосередньо до 30-денного SLO Error Budget (наприклад, `99.95%` доступності = `~21.6 minutes` бюджету деградованої автентифікації на місяць). Якщо патч PSN, збій Intune Graph чи проблема PKI спалили `> 50%` місячного бюджету помилок, автоматично заморозьте наступні хвилі переходу в Closed Mode до завершення Root Cause Analysis (`RCA`) та відновлення стабільності.'
        },
        {
          term: 'Детермінований Runbook тріажу для рівнів Tier-1 / Tier-2 / Tier-3',
          detail:
            'Забезпечте першу й другу лінії підтримки переглядом MnT Live Logs лише на читання та 4-кроковим деревом рішень (Перевір `AuthC Success` -> Перевір `Cert/OCSP` -> Перевір `MDM/Posture` -> Перевір `CoA ACK`), унеможливлюючи передчасні пересмикування портів (`shut`/`no shut`) і передаючи на L3 NetSec суворо `AAA_DOWN`, збої `Certificate`/`AD` чи аномалії кластера `PSN`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: архітектори рівня Principal експлуатують NAC як сервіс автентифікації Tier-0 нарівні з DNS та Active Directory — бо **якщо падає ISE, робочі місця зупиняються**. Визначення чітких кількісних SLO переводить експлуатацію від реактивного гасіння пожеж («Wi-Fi гальмує у 4-му корпусі») до проактивного раннього виявлення (сповіщення, коли `EAP-TLS p95` виростає з `160 ms` до `650 ms` після перезавантаження AD DC, або виявлення сертифіката `EAP` за 45 днів до завершення).',
        'Передумови: централізуйте syslog ISE в SIEM/Prometheus (`ise_auth_latency_ms`, `ise_auth_fail_reason`, `ise_mnt_disk_pct`), увімкніть SNMP/gNMI алерти комутаторів для `aaaDeadServer` і аномалій `portSecurity/dot1x`, створіть ролі TACACS+ лише на читання для автоматичних колекторів відповідності та опублікуйте чітку матрицю ескалації L1/L2/L3 із заздалегідь затвердженими повноваженнями відкату.',
        'Обмеження платформи: Cisco ISE 3.4 генерує системні тривоги про сплив сертифікатів (`за замовч. 90/60/30 днів`), заповнення диска та затримку синхронізації вузлів — переконайтеся, що налаштовано пересилання через SMTP/SIEM, аби тривоги ніколи не лежали непрочитаними лише на банері ISE Admin GUI. Уникайте агресивного високочастотного опитування SNMP/SSH одразу на 2,000 комутаторах; розносьте перевірки дрейфу регіональними пакетами (`100 комутаторів/пакет`).',
        'Попередження про операційний ризик: НІКОЛИ не оновлюйте сертифікат `EAP Authentication` або `RadSec` на PSN безпосередньо в робочі години без попереднього дренування чи перевірки відмовостійкості `least-outstanding`/`deadtime` — заміна сертифіката `EAP` перезапускає службу ISE Application Server (перезапуск `ise` триває ~5–10 хв) на цьому PSN! Завжди виводьте й оновлюйте PSN по одному вузлу в узгоджені вікна обслуговування.',
        'Детермінований відкат: якщо оновлення PSN ISE, хотфікс чи ротація сертифіката порушує бюджет помилок/затримок SLO на першому вузлі (`Canary PSN`), вилучіть IP цього PSN із регіональних `aaa group server radius` комутаторів (або позначте офлайн на балансувальнику ADC), відновіть його передзмінний снапшот/сертифікат і зупиніть наступні хвилі PSN до усунення першопричини.'
      ],
      cliTitles: [
        'Автоматизовані команди нічного аудиту дрейфу комутаторів і перевірки телеметрії SLO після переходу',
        'Модельований звіт здоровʼя SLO парку після переходу й аудиту дрейфу (Simulated Output)'
      ],
      expected:
        'Simulated evidence: нічна телеметрія на `2,000` комутаторах підтверджує `EAP-TLS p95 = 210 ms` (`SLO < 400 ms`), `Known Auth Fail = 0.14%`, `0` недоступних PSN, мінімальний залишок чинності сертифікатів `112 days` та автоматично створює заявки на два реальні регресійні дрейфи (обхід `authentication open` на `Gi1/0/19` і відсутній запис DR PSN).',
      comparisonTable: {
        title: 'Операційні SLI корпоративного NAC, пороги та плейбуки реагування',
        headers: ['Метрика SLI', 'Продуктивна ціль SLO', 'Попередження спалювання (Burn Alert)', 'Основна автоматична / інженерна дія'],
        rows: [
          ['Затримка `EAP-TLS` p95 Auth', '`< 400 ms`', '`> 600 ms` протягом 10 хв', 'Перевірити CPU регіонального PSN, RTT до AD DC і затримку OCSP'],
          ['% відмов Auth відомих хостів', '`< 0.5%` (30d)', '`> 1.5%` протягом 5 хв', 'Перевірити недавні пуші сертифікатів GPO/Intune, CRL або правки правил ISE'],
          ['Події PSN `DEAD` (`show aaa`)', '`0` позапланових мертвих PSN', '`>= 1` комутатор позначає PSN `DEAD`', 'Перевірити `show application status ise` на PSN, шлях UDP/1812 або дренувати PSN'],
          ['Залишок днів сертифікатів ISE', '`>= 45 days` усі сертифікати', '`< 45 days` (`Admin`/`EAP`/`Portal`)', 'Запланувати повузлове оновлення сертифіката + перезапуск служби `ise`'],
          ['Несанкціонований дрейф `open` порту', '`0` нетегованих ІТ-портів', '`>= 1` порт змінено', 'Відкрити тікет ITSM; перевірити причину або повернути `TMPL_NAC_CLOSED`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Helpdesk фіксує періодичні 5–10-секундні затримки підключення настільних ПК щоранку в офісах EMEA, хоча дашборди ISE показують `100% PSN Green`',
          causes: [
            'Базові перевірки доступності в ISE GUI контролюють лише життєздатність процесів, маскуючи зростання затримки `EAP-TLS` p95 зі `180 ms` до `3,800 ms` через проблемний OCSP responder або віддалений AD Domain Controller.'
          ],
          resolution: [
            'Налаштуйте алерти безпосередньо на гістограми часу обробки `EAP-TLS` у MnT/SIEM (`p95 > 400 ms`) і розмежуйте, чи затримка виникає в запитах AD DC (`Authentication Latency`), чи в зовнішніх перевірках OCSP/MDM.'
          ]
        },
        {
          symptom:
            'Після неанонсованого технічного вікна у вихідні `C9300-BLDG4-SW2` перестає блокувати неавторизовані ноутбуки на робочому порту `Gi1/0/19`',
          causes: [
            'Черговий інженер тимчасово обійшов Closed Mode через `authentication open` під час нічного перенесення принтера і забув повернути шаблон.'
          ],
          resolution: [
            'Запускайте щонічні автоматизовані аудити дрейфу `running-config`, звіряючи кожен не-OT/не-AV інтерфейс із `TMPL_NAC_CLOSED`, з автоматичним відкриттям тікетів на несанкціонований дрейф `authentication open` протягом 24 годин.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому простий «RADIUS Ping / Port 1812 Up» є поганим SLI для здоровʼя корпоративного NAC порівняно з вимірюванням p95 часу завершення EAP-TLS і Non-Rogue Auth Failure Rate?',
          a: 'Порт 1812 залишається відкритим навіть тоді, коли тайм-аут OCSP, зависання AD DC чи обмеження частоти Graph API розтягують багатоходове рукостискання `EAP-TLS` понад тайм-аути сапліканта Windows/macOS (`3–5 seconds`). Вимірювання `p95` затримки завершення та `Known-Endpoint Auth Failure Rate` (без урахування випадкових чужих пристроїв) виявляє деградацію ще до масового блокування робочих місць.',
          difficulty: 'Principal'
        },
        {
          q: 'Як моніторити й запобігати тихим збоям через закінчення терміну дії сертифікатів Cisco ISE EAP Authentication або Portal у розподілених кластерах PSN?',
          a: 'Налаштуйте автоматичні ISE System Alarms (`90/60/30` днів), пересилайте їх до SIEM/PagerDuty (ніколи не лишайте тривоги лише всередині ISE GUI!) та доповніть зовнішнім TLS-зондом (`openssl s_client` / REST API check), що перевіряє дати сертифікатів `Portal :8443/:443`, `Admin`, `EAP`, `pxGrid` і здоровʼя `OCSP`/`CRL` на кожному вузлі.',
          difficulty: 'Senior'
        },
        {
          q: 'Які перевірки дрейфу конфігурації мають виконуватися щоночі на 2,000 комутаторах Catalyst, щоб виявляти аварійні обходи, які послабили примус NAC під час інцидентів helpdesk?',
          a: 'Нічні колектори лише на читання перевіряють: (1) нуль ІТ-портів доступу, залишених у `authentication open` або `no access-session` без затвердженого винятку CMDB/опису, (2) узгодженість `PM_CAMPUS_IBNS2` + `CRITICAL_DATA_TMPL` + `aaa-available`, (3) `show aaa dead-clients == 0` і (4) ідентичні списки IP PSN у `dynamic-author`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як політика Error-Budget визначає, чи може програма NAC на 50 сайтів переходити до впровадження Closed-Mode Wave-5, чи має поставити хвилю на паузу для стабілізації?',
          a: 'Визначте місячний SLO для NAC (`99.95%` доступності = `~21.6 min` бюджету відмов). Якщо попередня хвиля, збій PKI чи патч PSN спожили `> 50%` цього місячного бюджету, управління Error-Budget автоматично заморожує всі нові переходи в `Closed Mode`, доки інженерія не завершить RCA і не відновить запас стабільності.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова перевірки SLO після переходу NAC та Runbook виявлення дрейфу',
        objectives: [
          'Зібрати метрики `show aaa servers`, `show aaa dead-clients` і `show access-session` у верифікований базовий профіль.',
          'Виявити й усунути навмисний дрейф порту в режим `authentication open`.'
        ],
        steps: [
          'Виконайте `show aaa servers`, `show aaa dead-clients` і `show access-session` на лабораторних комутаторах та зафіксуйте затримку `p95` автентифікації у звітах ISE MnT.',
          'Тимчасово внесіть `authentication open` на лабораторний порт у Closed-Mode (`Gi1/0/19`) без тегу винятку і перевірте, що ваш скрипт/диф аудиту фіксує регресію безпеки.',
          'Відновіть `TMPL_NAC_CLOSED`, переконайтеся, що `show aaa dead-clients` показує нуль, і задокументуйте чекліст ескалації Tier-1/Tier-2/Tier-3.'
        ]
      }
    },
    {
      title: 'Operacje i zarządzanie SLO po wdrożeniu NAC: SLI opóźnień uwierzytelniania, wskaźnik zużycia Dead-PSN, wygasanie certyfikatów i Runbooki',
      designBrief:
        'Utrzymuj środowisko Cisco ISE 3.4 dla 50 lokalizacji / 2,000 przełączników z dyscypliną SRE, definiując SLI opóźnień uwierzytelniania, wczesne ostrzeganie o wygasaniu certyfikatów (`< 45 days`), nocne audyty dryfu dla awaryjnych obejść `open`, bramki zamrażania fal na bazie Error-Budget oraz deterministyczne procedury L1–L3.',
      overview:
        'Ukończenie wdrożenia `Closed Mode` w 50. lokalizacji to Dzień 1 długoterminowej eksploatacji NAC — a nie linia mety. Bez jawnych Service Level Objectives (SLOs) i zautomatyzowanych kontroli dryfu korporacyjne wdrożenia ISE po cichu niszczeją w ciągu 6–12 miesięcy: zgłoszenia helpdesk zostawiają dziesiątki portów trwale w obejściu `authentication open`, niezauważone certyfikaty `EAP` lub `Portal` zbliżają się do wygaśnięcia, rozjazd zegarów AD psuje uwierzytelnianie maszyn, a partycje `/opt` na MnT dobijają do 90%. Zarządzanie platformą NAC na 2,000 przełącznikach poprzez mierzalne **SLI** (`p95 czasu ukończenia EAP-TLS`, `odsetek błędów znanych urządzeń`, `minuty Dead-PSN`), **bramki zmian oparte o Error-Budget** oraz **automatyczne nocne audyty dryfu konfiguracji** utrzymuje NAC niezawodnym przez lata.',
      keyConcepts: [
        {
          term: 'Miarodajne wskaźniki SLI dla NAC (`p95 Auth Latency`, `Non-Rogue Auth Fail %`, `Dead-PSN Ratio`)',
          detail:
            'Monitorowanie wyłącznie „czy port UDP/1812 odpowiada” przeoczy częściowe degradacje (brownouts), gdy opóźnienie AD lub zacięcie OCSP wydłużają logowanie `EAP-TLS` do `4.5 seconds` — wyzwalając timeouty suplikantów. Śledź trzy kluczowe SLI poprzez ISE MnT/SIEM + telemetrię przełączników: (1) `p95 EAP-TLS Auth Latency < 400 ms`, (2) `MAB Latency < 150 ms` oraz (3) `Known-Endpoint Auth Failure Rate < 0.5%` (odfiltrowując niezarejestrowane obce adresy MAC, aby zewnętrzny szum nie maskował realnych błędów AD/PKI).'
        },
        {
          term: 'Zarządzanie wygasaniem certyfikatów ISE (`Admin`, `EAP`, `Portal`, `pxGrid`, `RadSec`)',
          detail:
            'Pojedynczy wygasły certyfikat `EAP Authentication` lub `Portal` na jednym PSN wywołuje natychmiastową awarię regionalną, gdy laptopy odrzucają negocjację TLS. Skonfiguruj automatyczne System Alarms w ISE + zewnętrzne sondy OpenSSL/REST API alarmujące na **60, 45 i 30 dni przed wygaśnięciem** dla KAŻDEGO certyfikatu PSN/PAN/pxGrid ORAZ szablonów Microsoft AD CS/Intune SCEP.'
        },
        {
          term: 'Nocny audyt dryfu konfiguracji NAC na 2,000 przełącznikach',
          detail:
            'Podczas nocnych awarii inżynierowie często wpisują `authentication open` lub `no access-session closed` na działającym porcie i zapominają to cofnąć. Uruchamiaj automatyczny nocny audyt tylko do odczytu (Netmiko/Scrapli/RESTCONF), oznaczający: (1) porty dostępowe bez `PM_CAMPUS_IBNS2` lub zostawione w `open` bez zatwierdzonego tagu wyjątku OT/AV, (2) `show aaa dead-clients > 0`, (3) brakujące `CRITICAL_DATA_TMPL` / `aaa-available` oraz (4) skoki `CoA NAK`.'
        },
        {
          term: 'Zarządzanie falami wdrożeń i aktualizacjami ISE poprzez Error-Budget',
          detail:
            'Powiąż tempo zmian NAC bezpośrednio z 30-dniowym budżetem błędów SLO (np. dostępność `99.95%` = `~21.6 minutes` budżetu zdegradowanego uwierzytelniania miesięcznie). Jeśli poprawka PSN, awaria Intune Graph lub incydent PKI zużyje `> 50%` miesięcznego budżetu błędów, automatycznie zamroź kolejne fale przejścia w Closed Mode do czasu ukończenia Root Cause Analysis (`RCA`) i odzyskania stabilności.'
        },
        {
          term: 'Deterministyczny Runbook triażu dla poziomów Tier-1 / Tier-2 / Tier-3',
          detail:
            'Wyposaż L1/L2 Service Desk w dostęp tylko do odczytu do MnT Live Logs oraz 4-stopniowe drzewo decyzyjne (Sprawdź `AuthC Success` -> Sprawdź `Cert/OCSP` -> Sprawdź `MDM/Posture` -> Sprawdź `CoA ACK`), zapobiegając przedwczesnym restartom portów (`shut`/`no shut`) i kierując na L3 NetSec wyłącznie `AAA_DOWN`, błędy `Certificate`/`AD` lub anomalie klastra `PSN`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: architekci klasy Principal prowadzą NAC jak usługę uwierzytelniania Tier-0 na równi z DNS i Active Directory — ponieważ **gdy pada ISE, biurka przestają pracować**. Zdefiniowanie jasnych ilościowych SLO przenosi operacje z reaktywnego gaszenia pożarów („Wi-Fi wolno działa w Budynku 4”) w proaktywne wczesne ostrzeganie (alert, gdy `EAP-TLS p95` rośnie ze `160 ms` do `650 ms` po restarcie AD DC, lub wykrycie certyfikatu `EAP` na 45 dni przed wygaśnięciem).',
        'Warunki wstępne: scentralizuj syslog ISE w SIEM/Prometheus (`ise_auth_latency_ms`, `ise_auth_fail_reason`, `ise_mnt_disk_pct`), włącz alerty SNMP/gNMI na przełącznikach dla `aaaDeadServer` oraz anomalii `portSecurity/dot1x`, utwórz uprawnienia TACACS+ tylko do odczytu dla zautomatyzowanych kolektorów zgodności i opublikuj przejrzystą macierz eskalacji L1/L2/L3 ze wstępnie zatwierdzonym prawem do rollbacku.',
        'Ograniczenia platformy: Cisco ISE 3.4 generuje alarmy systemowe o wygasaniu certyfikatów (`domyślnie 90/60/30 dni`), zajętości dysku oraz opóźnieniu synchronizacji węzłów — upewnij się, że włączono przekazywanie SMTP/SIEM, aby alerty nigdy nie zalegały nieprzeczytane wyłącznie na banerze ISE Admin GUI! Unikaj agresywnego częstego odpytywania SNMP/SSH na 2,000 przełącznikach naraz; rozłóż audyty dryfu na partie regionalne (`100 przełączników/partia`).',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie wymieniaj certyfikatu `EAP Authentication` ani `RadSec` na PSN bezpośrednio w godzinach produkcyjnych bez wcześniejszego odciążenia ruchu lub weryfikacji przełączenia `least-outstanding`/`deadtime` — podmiana certyfikatu `EAP` restartuje usługę ISE Application Server (restart `ise` trwa ~5–10 min) na tym PSN! Zawsze opróżniaj i aktualizuj PSN po jednym węźle w zaplanowanych oknach serwisowych.',
        'Deterministyczny rollback: jeśli aktualizacja PSN ISE, poprawka lub rotacja certyfikatu przekroczy dopuszczalne tempo spalania budżetu opóźnień/błędów SLO na pierwszym węźle (`Canary PSN`), usuń adres IP tego PSN z regionalnych konfiguracji `aaa group server radius` na przełącznikach (lub oznacz go jako offline na ADC), przywróć jego migawkę/certyfikat sprzed zmiany i wstrzymaj kolejne fale PSN do czasu usunięcia przyczyny.'
      ],
      cliTitles: [
        'Zautomatyzowane polecenia nocnego audytu dryfu przełączników i kontroli telemetrii SLO po wdrożeniu',
        'Symulowany raport zdrowia SLO floty po wdrożeniu i audytu dryfu (Simulated Output)'
      ],
      expected:
        'Simulated evidence: nocna telemetria z `2,000` przełączników potwierdza `EAP-TLS p95 = 210 ms` (`SLO < 400 ms`), `Known Auth Fail = 0.14%`, `0` niedostępnych PSN, minimalną ważność certyfikatów `112 days` oraz automatycznie otwiera zgłoszenia na dwa rzeczywiste regresyjne dryfy (obejście `authentication open` na `Gi1/0/19` oraz brakujący wpis DR PSN).',
      comparisonTable: {
        title: 'Operacyjne wskaźniki SLI korporacyjnego NAC, progi i procedury naprawcze',
        headers: ['Metryka SLI', 'Produkcyjny cel SLO', 'Alert wypalania budżetu', 'Główna akcja automatyczna / ludzka'],
        rows: [
          ['Opóźnienie `EAP-TLS` p95 Auth', '`< 400 ms`', '`> 600 ms` przez 10 min', 'Sprawdź CPU regionalnego PSN, RTT do AD DC i opóźnienie OCSP'],
          ['% błędów Auth znanych hostów', '`< 0.5%` (30d)', '`> 1.5%` przez 5 min', 'Sprawdź niedawne wdrożenia certyfikatów GPO/Intune, CRL lub zmiany reguł ISE'],
          ['Zdarzenia PSN `DEAD` (`show aaa`)', '`0` nieplanowanych martwych PSN', '`>= 1` przełącznik oznacza PSN `DEAD`', 'Sprawdź `show application status ise` na PSN, ścieżkę UDP/1812 lub zdrenuj PSN'],
          ['Pozostałe dni ważności certyfikatów ISE', '`>= 45 days` wszystkie certyfikaty', '`< 45 days` (`Admin`/`EAP`/`Portal`)', 'Zaplanuj krokową wymianę certyfikatu per węzeł + restart usługi `ise`'],
          ['Nieuprawniony dryf portu `open`', '`0` nieoznaczonych portów IT', '`>= 1` port zmodyfikowany', 'Otwórz ticket ITSM; zweryfikuj powód lub przywróć `TMPL_NAC_CLOSED`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Helpdesk zgłasza okresowe 5–10-sekundowe opóźnienia podłączania stacji roboczych codziennie rano w biurach EMEA, mimo że panele ISE świecą jako `100% PSN Green`',
          causes: [
            'Podstawowe kontrole w ISE GUI weryfikują wyłącznie działanie procesu, maskując wzrost opóźnienia `EAP-TLS` p95 ze `180 ms` do `3,800 ms` wywołany wadliwym responderem OCSP lub odległym AD Domain Controller.'
          ],
          resolution: [
            'Alarmuj bezpośrednio na histogramach opóźnień przetwarzania `EAP-TLS` w MnT/SIEM (`p95 > 400 ms`) i rozdziel, czy opóźnienie pochodzi z zapytania AD DC (`Authentication Latency`), czy z zewnętrznych zapytań OCSP/MDM.'
          ]
        },
        {
          symptom:
            'Po niezapowiedzianych pracach serwisowych w weekend `C9300-BLDG4-SW2` przestaje blokować nieuprawnione laptopy na biurowym porcie `Gi1/0/19`',
          causes: [
            'Inżynier dyżurny tymczasowo obszedł Closed Mode poleceniem `authentication open` podczas nocnego przenoszenia drukarki i nigdy tego nie wycofał.'
          ],
          resolution: [
            'Uruchamiaj zautomatyzowane nocne audyty dryfu `running-config` porównujące każdy interfejs inny niż OT/AV z `TMPL_NAC_CLOSED`, z automatycznym zakładaniem zgłoszeń dla nieautoryzowanych regresji `authentication open` w ciągu 24 godzin.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego surowy „RADIUS Ping / Port 1812 Up” jest słabym wskaźnikiem SLI dla zdrowia korporacyjnego NAC w porównaniu z pomiarem p95 czasu ukończenia EAP-TLS i Non-Rogue Auth Failure Rate?',
          a: 'Port 1812 pozostaje otwarty nawet wtedy, gdy timeout OCSP, zacięcie AD DC lub limitowanie Graph API rozciągają wieloetapową negocjację `EAP-TLS` poza limity timeoutu suplikanta Windows/macOS (`3–5 seconds`). Pomiar opóźnienia ukończenia `p95` oraz `Known-Endpoint Auth Failure Rate` (z wyłączeniem losowych obcych urządzeń) wychwytuje degradację zanim stanowiska ulegną blokadzie.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak monitorować i zapobiegać cichym awariom spowodowanym wygaśnięciem certyfikatów Cisco ISE EAP Authentication lub Portal w rozproszonych klastrach PSN?',
          a: 'Skonfiguruj automatyczne ISE System Alarms (`90/60/30` dni), przekieruj je do SIEM/PagerDuty (nigdy nie zostawiaj alertów wyłącznie w ISE GUI!) oraz uzupełnij zewnętrzną sondą TLS (`openssl s_client` / kontrola REST API) weryfikującą daty ważności certyfikatów `Portal :8443/:443`, `Admin`, `EAP`, `pxGrid` oraz kondycję `OCSP`/`CRL` na każdym węźle.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kontrole dryfu konfiguracji powinny działać co noc na 2,000 przełącznikach Catalyst, aby wychwytywać awaryjne obejścia osłabiające egzekwowanie NAC po incydentach helpdesk?',
          a: 'Nocne kolektory tylko do odczytu weryfikują: (1) zero portów dostępowych IT zostawionych w `authentication open` lub `no access-session` bez zatwierdzonego wyjątku w CMDB/opisie, (2) spójność `PM_CAMPUS_IBNS2` + `CRITICAL_DATA_TMPL` + `aaa-available`, (3) `show aaa dead-clients == 0` oraz (4) zgodność list IP PSN w `dynamic-author`.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób polityka Error-Budget decyduje o tym, czy program NAC na 50 lokalizacji może przejść do fali Wave-5 Closed-Mode, czy musi zostać wstrzymany w celu stabilizacji?',
          a: 'Zdefiniuj miesięczne SLO dla NAC (dostępność `99.95%` = `~21.6 min` budżetu awarii). Jeśli poprzednia fala, usterka PKI lub aktualizacja PSN zużyła `> 50%` tego miesięcznego budżetu, reguła Error-Budget automatycznie zamraża wszystkie nowe awanse do `Closed Mode`, dopóki zespół inżynierski nie zakończy RCA i nie odbuduje zapasu stabilności.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbudowanie kontroli SLO po wdrożeniu NAC oraz Runbooka wykrywania dryfu',
        objectives: [
          'Zebrać metryki `show aaa servers`, `show aaa dead-clients` i `show access-session` do weryfikowalnej linii bazowej.',
          'Wykryć i naprawić celowo wprowadzony dryf portu do `authentication open`.'
        ],
        steps: [
          'Wykonaj `show aaa servers`, `show aaa dead-clients` oraz `show access-session` na przełącznikach laboratoryjnych i zanotuj opóźnienie `p95` auth w raportach ISE MnT.',
          'Tymczasowo wstrzyknij `authentication open` na laboratoryjny port Closed-Mode (`Gi1/0/19`) bez tagu wyjątku i potwierdź, że twój skrypt/diff audytu oznacza regresję bezpieczeństwa.',
          'Przywróć `TMPL_NAC_CLOSED`, zweryfikuj, że `show aaa dead-clients` wskazuje zero, i udokumentuj listę kontrolną eskalacji Tier-1/Tier-2/Tier-3.'
        ]
      }
    }
  );
})();
